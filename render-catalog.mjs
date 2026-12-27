import fs from 'node:fs'
import {spawnSync} from 'node:child_process'
const code=fs.readFileSync('dist/pump.js','utf8')
const T=await import('./dist/three.js')
for(const unit of [0,1,2,3]){
const render=new (Object.getPrototypeOf(async()=>{}).constructor)('T','unit','bytes',
 code.slice(code.indexOf('const scene'),code.indexOf('const canvas'))+
 'const r=null,canvas={getContext(){return {putImageData(){}}}},ImageData=class{constructor(data){this.data=data}};'+
 code.slice(code.indexOf('const yellow'),code.indexOf('function software')).replace("await (await fetch('./render.wasm')).arrayBuffer()","bytes")+
 'let displayed=0,view={clientWidth:740,clientHeight:500},labels=()=>{};'+code.slice(code.indexOf('function draw(fine)'),code.indexOf('function tick(time)'))+
 'draw(true);return [canvas.width,canvas.height,buffer.data]')
const [w,h,pix]=await render(T,unit,fs.readFileSync('dist/render.wasm'))
const result=spawnSync('ffmpeg',['-loglevel','error','-y','-f','rawvideo','-pix_fmt','rgba','-s',w+'x'+h,'-i','-','-frames:v','1','-vf','scale=720:-2','-quality','91','dist/unit'+unit+'.webp'],{input:pix})
console.log(unit,result.status,result.stderr.toString())
}
