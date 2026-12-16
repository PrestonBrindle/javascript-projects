import {readFileSync} from 'node:fs';
import {test} from 'node:test';
import assert from 'node:assert/strict';
const html=readFileSync(new URL('./index.html',import.meta.url),'utf8');
const script=html.match(/<script>([\s\S]*?)<\/script>/)[1];
test('document structure and JavaScript syntax',()=>{
 assert.ok(html.startsWith('<!doctype html>'));
 assert.equal((html.match(/<h1\b/g)||[]).length,1);
 const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
 assert.equal(new Set(ids).size,ids.length);
 const refs=[...html.matchAll(/(?:aria-controls|aria-labelledby|aria-describedby|for)="([^"]+)"/g)].flatMap(m=>m[1].split(' '));
 for(const ref of refs)assert.ok(ids.includes(ref),'Missing ID: '+ref);
 assert.doesNotThrow(()=>new Function(script));
});
test('text analysis and timer formatting',()=>{
 const code=script.slice(script.indexOf('function analyze'),script.indexOf('function load'));
 const {analyze,timeLabel}=new Function(code+';return {analyze,timeLabel}')();
 assert.deepEqual(analyze(''),{words:0,characters:0,minutes:0});
 assert.deepEqual(analyze('hello world'),{words:2,characters:11,minutes:1});
 assert.equal(analyze('  a  b  ').words,2);
 assert.equal(analyze('😀').characters,1);
 assert.equal(timeLabel(60000),'01:00');
 assert.equal(timeLabel(1),'00:01');
 assert.equal(timeLabel(-5),'00:00');
});
