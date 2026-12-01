import test from 'node:test';import assert from 'node:assert/strict';import {sample,transform} from '../lib/pipeline.mjs';
test('default rules accept three records and reject three',()=>{const r=transform(sample);assert.equal(r.accepted.length,3);assert.equal(r.rejected.length,3);assert.equal(r.accepted.length+r.rejected.length,sample.length)});
test('incremental watermark only accepts later valid records',()=>{const r=transform(sample,{watermark:'2026-11-01'});assert.deepEqual(r.accepted.map(x=>x.id),[104])});
test('duplicate detection uses ID and date grain',()=>{assert.equal(transform([{id:1,name:'X',date:'2026-11-01'},{id:1,name:'X',date:'2026-11-02'}]).accepted.length,2)});
test('rules can be disabled; input stays unchanged',()=>{const before=JSON.stringify(sample);assert.equal(transform(sample,{dedup:false,validate:false}).accepted.length,6);assert.equal(JSON.stringify(sample),before)});
test('calendar validation rejects impossible dates',()=>{assert.equal(transform([{id:1,name:'X',date:'2026-02-30'}]).rejected.length,1)});
