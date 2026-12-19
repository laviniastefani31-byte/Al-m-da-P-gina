import test from 'node:test';
import assert from 'node:assert/strict';
import {esc,safeUrl,dueDate,monthsBetween,validateBirth,csv,paymentState,eventDay,toIso} from '../portal/core.js';
test('escapes user text and rejects dangerous URLs',()=>{assert.equal(esc('<img src=x onerror=alert(1)>'),'&lt;img src=x onerror=alert(1)&gt;');assert.equal(safeUrl('javascript:alert(1)'),'');assert.equal(safeUrl('https://example.com'),'https://example.com/')});
test('dia 15 mesmo em fins de semana',()=>assert.equal(dueDate('2027-05'),'2027-05-15'));
import {attendance} from '../portal/core.js';
test('alerta, revisão e ingresso',()=>{
 const books=[1,2,3,4].map(i=>({end_date:'2027-0'+i+'-10',id:String(i)}));
 const check=(n,since)=>attendance({id:'a',club_since:since},books.slice(0,n),[],'2027-06-01').level;
 assert.match(check(3),/alerta/);assert.match(check(4),/Revisar/);assert.match(check(4,'2027-03-01'),/Regular/);
});
test('billing begins in join month',()=>assert.deepEqual(monthsBetween('2026-11-01','2027-01'),['2026-11','2026-12','2027-01']));
test('date validation and timezone',()=>{assert.equal(validateBirth(2,29),true);assert.equal(validateBirth(2,30),false);assert.equal(validateBirth(4,31),false);assert.equal(eventDay('2027-01-02T01:00:00Z'),'2027-01-01');assert.equal(toIso('2027-01-01T20:00'),'2027-01-01T23:00:00.000Z')});
test('payment state and CSV safety',()=>{assert.equal(paymentState(null,'2027-01-15','2027-01-16'),'overdue');assert.equal(paymentState({status:'confirmed'},'2027-01-15','2027-02-01'),'confirmed');assert.ok(csv([['=1+2']]).includes("'=1+2"))});
