const fs=require('fs'),vm=require('vm');
const src=['data1.js','data2.js','engine.js'].map(f=>fs.readFileSync(f,'utf8')).join('\n')+'\n;this.out={T:[...T1,...T2],Engine};';
const ctx={module:undefined};vm.createContext(ctx);vm.runInContext(src,ctx);
const {T,Engine}=ctx.out;Engine.build(T);
const qs=["синтаксис с","синтаксис си","C","как написать цикл в C","циклды қалай жазамын","что такое указатель","көрсеткіш деген не","how does malloc work","как сравнить строки","жолдарды салыстыру","ошибка сегментации","как работает сортировка","условие в си","что такое переменная","как вывести число","массивтің ұзындығы","память утечка","хеш таблица что это","рекурсия деген не","как читать файл","what is big o","как объявить функцию","бөлшек сан","ввод числа"];
for(const q of qs){const r=Engine.search(q);console.log(q.padEnd(28)+' -> '+(r.length?r.slice(0,3).map(x=>x.t.id+(x.partial?'*':'')).join(', '):'(ЖОҚ)'));}
