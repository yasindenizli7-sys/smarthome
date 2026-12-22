import {describe,expect,test} from 'bun:test';
import {climateStatus,heatingNow,hvacMode,roomTemperature,stepTarget,tileMode,valveText} from '../src/climate';
import {valveIssue} from '../src/types';
import {boilerHeating} from '../src/extras';
import {discover} from '../src/discover';
import type {Entity,Hass} from '../src/types';

const ac=(state:string,attributes:Record<string,any>={}):Entity=>({entity_id:'climate.bedroom',state,attributes:{hvac_modes:['off','heat','cool','heat_cool'],min_temp:16,max_temp:30,target_temp_step:0.5,...attributes}});

describe('climate tile', () => {
  test('offers Auto as heat_cool when the device has no auto mode', () => {
    expect(hvacMode(ac('off'),'auto')).toBe('heat_cool');
    expect(hvacMode(ac('off',{hvac_modes:['off','auto']}),'auto')).toBe('auto');
    expect(hvacMode(ac('off',{hvac_modes:['off','cool']}),'heat')).toBeUndefined();
    expect(tileMode('heat_cool')).toBe('auto');
  });
  test('steps the target inside the device range', () => {
    expect(stepTarget(ac('heat'),22,1)).toBe(22.5);
    expect(stepTarget(ac('heat'),30,1)).toBe(30);
    expect(stepTarget(ac('heat'),16,-1)).toBe(16);
    expect(stepTarget(ac('heat',{target_temp_step:1}),21,-1)).toBe(20);
  });
  test('says what it is doing', () => {
    expect(climateStatus(ac('heat',{hvac_action:'heating',temperature:22}))).toBe('Heizt auf 22°');
    expect(climateStatus(ac('cool',{hvac_action:'idle',temperature:24}))).toBe('Ruht');
    expect(climateStatus(ac('off'))).toBe('Aus');
    expect(climateStatus(ac('unavailable'))).toBe('Nicht verfügbar');
    expect(climateStatus(ac('auto',{hvac_action:'heating',temperature:18.5,preset_mode:'eco'}))).toBe('Eco · Heizt auf 18,5°');
    expect(climateStatus(ac('auto',{hvac_action:'idle',temperature:18.5,preset_mode:'eco'}))).toBe('Eco · Ruht');
    expect(climateStatus(ac('auto',{hvac_action:'idle',temperature:21,preset_mode:'Alternative 1'}))).toBe('Ruht');
    // Ohne hvac_action (Fußbodenheizung) entscheidet der Heiz-Sensor.
    expect(climateStatus(ac('heat_cool',{temperature:21}),true)).toBe('Heizt auf 21°');
    expect(climateStatus(ac('heat_cool',{temperature:21}),false)).toBe('Ruht');
    expect(climateStatus(ac('heat_cool',{temperature:21}))).toBe('Auto auf 21°');
    expect(climateStatus(ac('heat',{hvac_action:'idle',temperature:21}),true)).toBe('Ruht');
  });
});

function hass(states:Entity[],entities:Record<string,any>,devices:Record<string,any>={}):Hass{
  return {states:Object.fromEntries(states.map(s=>[s.entity_id,s])),entities,devices,areas:{bedroom:{area_id:'bedroom',name:'Bedroom'},kitchen:{area_id:'kitchen',name:'Kitchen'}},floors:{},callService:async()=>{}};
}

describe('climate discovery', () => {
  const states:Entity[]=[
    {entity_id:'climate.bedroom_ac',state:'heat',attributes:{friendly_name:'Bedroom AC',current_temperature:20.5}},
    {entity_id:'sensor.bedroom_ac_temperature',state:'21',attributes:{device_class:'temperature',unit_of_measurement:'°C'}},
    {entity_id:'sensor.bedroom_thermometer',state:'19.4',attributes:{device_class:'temperature',unit_of_measurement:'°C'}},
    {entity_id:'sensor.kitchen_humidity',state:'50',attributes:{device_class:'humidity',unit_of_measurement:'%'}},
  ];
  const h=hass(states,{
    'climate.bedroom_ac':{device_id:'ac',platform:'x'},'sensor.bedroom_ac_temperature':{device_id:'ac',platform:'x'},
    'sensor.bedroom_thermometer':{device_id:'th',platform:'y'},'sensor.kitchen_humidity':{area_id:'kitchen',platform:'y'},
  },{ac:{area_id:'bedroom'},th:{area_id:'bedroom'}});
  const found=discover(h);
  test('finds air conditioners by area, named without the room', () => {
    expect(found.climate).toEqual([{entity:'climate.bedroom_ac',name:'AC',room:'bedroom'}]);
    expect(found.rooms?.map(r=>r.id)).toEqual(['bedroom']);
  });
  test("prefers a room's own thermometer over the air conditioner's", () => {
    expect(found.temperatures).toEqual({bedroom:'sensor.bedroom_thermometer'});
    expect(roomTemperature(h,'bedroom',found.temperatures,found.climate)).toBe(19.4);
    expect(roomTemperature(h,'bedroom',{},found.climate)).toBe(20.5);
    expect(roomTemperature(h,'kitchen',found.temperatures,found.climate)).toBeUndefined();
  });
  test('weiß, ob gerade geheizt wird', () => {
    const hass=(state:string)=>({states:{'binary_sensor.fbh':{entity_id:'binary_sensor.fbh',state,attributes:{}}}} as unknown as Hass);
    const c={entity:'climate.bad',name:'FBH',room:'bad',heating:'binary_sensor.fbh'};
    expect(heatingNow(hass('on'),c)).toBe(true);
    expect(heatingNow(hass('off'),c)).toBe(false);
    expect(heatingNow(hass('830'),c)).toBe(true);
    expect(heatingNow(hass('3'),c)).toBe(false);
    expect(heatingNow(hass('unavailable'),c)).toBeUndefined();
    expect(heatingNow(hass('on'),{...c,heating:undefined})).toBeUndefined();
  });
  test('Boiler: Steckdosen-Leistung vor Cloud-Meldung', () => {
    expect(boilerHeating(1450,'off')).toBe(true);
    expect(boilerHeating(1.5,'on')).toBe(false);
    expect(boilerHeating(undefined,'on')).toBe(true);
    expect(boilerHeating(undefined,undefined)).toBe(false);
  });
});

describe('Ventil ohne Wert', () => {
  const ent = (state: string, attributes: Record<string, unknown> = {}) => ({ entity_id: 'sensor.v', state, attributes } as unknown as Entity);
  test('Homematic-IP-Warnsymbol heißt anlernen, sonst meldet es sich nicht', () => {
    expect(valveIssue(ent('unknown', { icon: 'mdi:alert' }))).toBe('Ventil anlernen');
    expect(valveIssue(ent('unavailable'))).toBe('Ventil meldet sich nicht');
    expect(valveIssue(ent('37', { icon: 'mdi:radiator' }))).toBeUndefined();
    expect(valveIssue(ent('0'))).toBeUndefined();
    expect(valveIssue(undefined)).toBeUndefined();
  });
  test('die Kachel zeigt die Störung statt nichts', () => {
    const hass = { states: { 'climate.k': ent('auto'), 'sensor.v': ent('unknown', { icon: 'mdi:alert' }), 'sensor.w': ent('38') }, callService: async () => undefined } as unknown as Hass;
    expect(valveText(hass, { entity: 'climate.k', name: 'Küche', room: 'kuche', valve: 'sensor.v' })).toBe(' · ⚠ Ventil anlernen');
    expect(valveText(hass, { entity: 'climate.k', name: 'Wohnzimmer', room: 'wz', valve: 'sensor.w' })).toBe(' · Ventil 38 %');
  });
});
