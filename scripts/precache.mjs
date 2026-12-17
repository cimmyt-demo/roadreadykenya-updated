import {readdir,writeFile,readFile} from 'node:fs/promises'
import {createHash} from 'node:crypto'
import path from 'node:path'
async function files(dir){let all=[];for(const e of await readdir(dir,{withFileTypes:true})){let f=path.join(dir,e.name);if(e.isDirectory())all.push(...await files(f));else if(e.name!=='sw.js')all.push(f)}return all}
const paths=(await files('dist')).sort()
const hash=createHash('sha256')
for(const f of paths)hash.update(await readFile(f))
const cache='roadwise-'+hash.digest('hex').slice(0,12)
const assets=paths.map(f=>'./'+f.slice(5).split(path.sep).join('/'))
await writeFile('dist/sw.js',`const CACHE=${JSON.stringify(cache)}, FILES=${JSON.stringify(['./',...assets])};
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('roadwise-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{if(event.request.method!=='GET'||new URL(event.request.url).origin!==self.location.origin)return;event.respondWith((async()=>{const cache=await caches.open(CACHE);const cached=await cache.match(event.request);if(cached)return cached;try{return await fetch(event.request)}catch(e){if(event.request.mode==='navigate')return await cache.match('./index.html');throw e}})())});
`)
console.log('Precached '+assets.length+' local files in '+cache)
