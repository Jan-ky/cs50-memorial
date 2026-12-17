const fs=require('fs');
const r=f=>fs.readFileSync(f,'utf8');
let h=r('src.html');
const data=r('data1.js')+'\n'+r('data2.js');
const eng=r('engine.js').replace(/if \(typeof module[\s\S]*$/,'');
h=h.replace('/*DATA*/',()=>data).replace('/*ENGINE*/',()=>eng);
fs.writeFileSync('index.html',h);
console.log('index.html',(h.length/1024).toFixed(0),'KB');
