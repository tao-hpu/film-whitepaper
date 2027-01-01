import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'
import { strict as assert } from 'node:assert'
const meta=JSON.parse(readFileSync('src/clips.json','utf8'))
const plan=readFileSync('src/chapters.ts','utf8').split('\n').filter(s=>s.includes("status: 'live',"))
const lessons=plan.map(line=>line.match(/slug: '([^']+)'/)[1])
assert.ok(lessons.length>=10)
assert.equal(new Set(lessons).size,lessons.length)
const widgets=readFileSync('src/widgets/index.tsx','utf8').split('export const widgets:').pop()
for(const line of plan){
 const file=line.match(/file: '([^']+)'/)[1]
 const body=readFileSync('content/'+file,'utf8')
 const refs=[...body.matchAll(/data-widget="([^"]+)"/g)]
 assert.ok(body.length>500&&refs.length>0,file)
 for(const [,w] of refs) assert.ok(widgets.includes(w+':'),w)
 for(const [,slug] of body.matchAll(/\]\(\/ch\/([\w-]+)/g))assert.ok(lessons.includes(slug),slug)
}
const local=existsSync('public/clips')
if(process.env.FILM_REQUIRE_MEDIA==='1') assert.ok(local,'发布前需准备本地片例和剧照')
if(local){
 for(const num of [...plan.map(s=>s.match(/num: '([^']+)'/)[1]),'cover','strip']) assert.ok(statSync('public/stills/'+num+'.jpg').size>1000,num)
}
if(local) assert.deepEqual(readdirSync('public/clips').filter(f=>f.endsWith('.mp4')).sort(),Object.keys(meta).map(n=>n+'.mp4').sort())
for(const [name,m] of Object.entries(meta)){
 if(local) assert.ok(statSync('public/clips/'+name+'.mp4').size>1000,name)
 assert.ok(m.n>0&&typeof m.a==='boolean',name)
 if(name.startsWith('look-')) assert.equal(m.n,84)
}
console.log('已核对',lessons.length,'课与',Object.keys(meta).length,'段视频索引',local?'（本地片例）':'（站点片例）')
