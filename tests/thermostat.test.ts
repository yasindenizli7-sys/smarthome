import {describe,expect,test} from 'bun:test';
import {arcPath,dialFraction,dialPoint,fractionAt,modeOptions,readingLabel,snapTarget,thermostatTitle} from '../src/thermostat';

const e=(modes:string[])=>({entity_id:'climate.x',state:'auto',attributes:{hvac_modes:modes}});

describe('Regler-Geometrie',()=>{
  test('Anteil im Bereich',()=>{expect(dialFraction(20,10,30)).toBe(.5);expect(dialFraction(5,10,30)).toBe(0);expect(dialFraction(40,10,30)).toBe(1);});
  test('Start unten links, Mitte oben, Ende unten rechts',()=>{
    const s=dialPoint(0,80),m=dialPoint(.5,80),z=dialPoint(1,80);
    expect(s.x).toBeLessThan(100);expect(s.y).toBeGreaterThan(100);
    expect(Math.round(m.x)).toBe(100);expect(Math.round(m.y)).toBe(20);
    expect(z.x).toBeGreaterThan(100);expect(z.y).toBeGreaterThan(100);
  });
  test('Punkt → Anteil, Lücke rastet ein',()=>{
    expect(fractionAt(0,-1)).toBeCloseTo(.5);
    expect(fractionAt(-1,1)).toBeCloseTo(0);
    expect(fractionAt(1,1)).toBeCloseTo(1);
    expect(fractionAt(-.2,1)).toBe(0);
    expect(fractionAt(.2,1)).toBe(1);
  });
  test('leerer Bogen ohne Länge',()=>{expect(arcPath(.3,.3,80)).toBe('');expect(arcPath(0,.9,80)).toContain(' 0 1 1 ');});
  test('Schritt und Grenzen',()=>{expect(snapTarget(20.26,10,25,.5)).toBe(20.5);expect(snapTarget(30,10,25,.5)).toBe(25);expect(snapTarget(20.4,5,35,1)).toBe(20);});
});

describe('Betriebsarten in Worten',()=>{
  test('Homematic IP: Wochenplan und Manuell',()=>{expect(modeOptions(e(['auto','heat'])).map(o=>o.label)).toEqual(['Wochenplan','Manuell']);});
  test('nur eine Art: An und Aus',()=>{expect(modeOptions(e(['off','heat_cool'])).map(o=>o.label)).toEqual(['An','Aus']);});
  test('Klimagerät',()=>{expect(modeOptions(e(['off','heat','cool','heat_cool'])).map(o=>o.label)).toEqual(['Heizen','Kühlen','Auto','Aus']);});
});

describe('Beschriftung',()=>{
  const c={entity:'climate.x',name:'Küche',room:'kuche',valve:'sensor.v'};
  test('Titel ohne Raumdoppel',()=>{expect(thermostatTitle(c,'Küche')).toBe('Heizkörper');expect(thermostatTitle({...c,name:'Fußbodenheizung',valve:undefined},'Bad')).toBe('Fußbodenheizung');});
  test('Fühler-Name',()=>{expect(readingLabel({...c,reading:'Boden'},20,26)).toBe('Boden');expect(readingLabel(c,20,26)).toBe('Fühler');expect(readingLabel(c,21.6,21.6)).toBe('');});
});
