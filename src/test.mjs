import {readFile,access} from 'node:fs/promises';
import assert from 'node:assert/strict';
import {pages} from './pages.mjs';
for(const p of pages){const h=await readFile('dist/'+p.file,'utf8');assert(h.includes('<h1>'),p.file);assert(h.includes('aria-current="page"'));assert(h.includes('name="description"'));for(const match of h.matchAll(/(?:href|src)="([^"]+)"/g)){const u=match[1];if(!/^(https?:|mailto:|tel:|#)/.test(u))await access('dist/'+u);}}
assert((await readFile('dist/product.html','utf8')).includes('SIMULATED DATA'));
assert((await readFile('dist/contact.html','utf8')).includes('office@pathvision.in'));
console.log('Static navigation, metadata, local assets and key disclosures passed.');
