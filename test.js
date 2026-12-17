const fs=require('fs'),vm=require('vm');
const src=['data1.js','data2.js','engine.js'].map(f=>fs.readFileSync(f,'utf8')).join('\n')+'\n;this.out={WEEKS,T:[...T1,...T2],Engine};';
const ctx={module:undefined};vm.createContext(ctx);vm.runInContext(src,ctx);
const {T,Engine,WEEKS}=ctx.out;
Engine.build(T);
const ids=new Set(T.map(t=>t.id));let bad=0;
T.forEach(t=>t.rel.forEach(r=>{if(!ids.has(r)){console.log('BROKEN REL',t.id,r);bad++}}));
console.log('topics',T.length,'dup ids',T.length-ids.size,'bad rel',bad);
const tests=[["malloc","w5-malloc"],["binary search","w4-binary"],["pointer","w5-pointers"],["көрсеткіш","w5-pointers"],["бинарный поиск","w4-binary"],["екілік іздеу","w4-binary"],["указатель","w5-pointers"],["hash table","w6-hashtable"],["хеш кесте","w6-hashtable"],["рекурсия","w4-recursion"],["pointr","w5-pointers"],["mallok","w5-malloc"],["strcmp","w3-string-h"],["caesar","w3-caesar"],["цезарь","w3-caesar"],["segfault","w5-garbage"],["linked list","w6-linkedlist"],["байланысқан тізім","w6-linkedlist"],["bubble sort","w4-bubble"],["valgrind","w5-valgrind"],["argv","w3-argv"],["сортировка слиянием","w4-merge"],["қосарлы цикл","w2-mario"],["overflow","w2-overflow"],["big o","w4-bigo"],["free жад","w5-malloc"],["бинарлы ағаш","w6-trees"],["массивтер","w3-arrays"],["fopen","w5-files"],["swap","w5-swap"]];
let pass=0;
for(const [q,exp] of tests){const r=Engine.search(q);const rank=r.findIndex(x=>x.t.id===exp);const ok=rank>=0&&rank<3;if(ok)pass++;console.log((ok?'OK  ':'FAIL')+' '+q.padEnd(22)+' -> '+r.slice(0,3).map(x=>x.t.id).join(', ')+(ok?'':'   (expected '+exp+' rank '+rank+')'));}
console.log(pass+'/'+tests.length);
