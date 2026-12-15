
const $=id=>document.getElementById(id);
const csv="case,set,excerpt,batch,reference,qwen_forward,qwen_reverse,gemma_forward,gemma_reverse\r\nE001,history,full,1,R,R,R,R,R\r\nE002,history,cut,6,C,C,C,C,C\r\nE003,history,cut,4,U,U,R,U,U\r\nE004,history,full,10,C,C,C,R,C\r\nE005,history,full,7,C,C,C,R,C\r\nE006,history,full,8,R,R,R,R,R\r\nE007,history,cut,6,C,C,C,C,C\r\nE008,history,cut,3,C,C,C,C,C\r\nE009,history,full,5,R,R,R,R,R\r\nE010,history,full,9,R,R,R,R,R\r\nE011,history,full,6,C,C,C,R,R\r\nE012,practice,full,10,C,C,C,C,C\r\nE013,history,cut,1,C,C,C,U,C\r\nE014,history,cut,3,C,C,C,C,C\r\nE015,history,cut,9,C,C,C,R,C\r\nE016,history,cut,5,R,R,R,R,R\r\nE017,history,full,7,R,R,R,R,R\r\nE018,history,cut,3,C,C,C,R,C\r\nE019,history,full,6,R,R,R,R,R\r\nE020,practice,full,6,C,C,C,C,C\r\nE021,history,cut,3,C,C,C,C,C\r\nE022,history,full,6,C,C,C,R,R\r\nE023,history,cut,4,C,C,C,R,U\r\nE024,history,cut,9,C,C,C,R,C\r\nE025,history,full,1,R,R,R,R,R\r\nE026,history,full,2,R,R,R,R,R\r\nE027,history,cut,5,C,C,C,C,C\r\nE028,history,cut,6,C,C,C,C,R\r\nE029,history,cut,7,C,C,C,C,C\r\nE030,history,full,4,C,C,C,R,R\r\nE031,history,cut,9,C,C,C,R,R\r\nE032,history,cut,7,C,C,C,C,C\r\nE033,history,cut,7,C,C,C,C,C\r\nE034,history,full,8,C,C,C,C,R\r\nE035,history,full,5,C,C,C,C,C\r\nE036,history,cut,7,C,C,C,C,C\r\nE037,history,full,10,C,C,C,R,C\r\nE038,history,cut,8,C,C,C,U,R\r\nE039,history,cut,6,C,C,C,C,C\r\nE040,history,cut,1,C,C,C,C,U\r\nE041,history,cut,2,C,C,C,C,C\r\nE042,history,cut,7,C,C,C,C,C\r\nE043,history,cut,2,C,C,C,U,R\r\nE044,history,cut,3,C,C,C,C,C\r\nE045,history,full,2,R,R,R,R,R\r\nE046,history,full,4,C,C,C,R,C\r\nE047,history,full,8,C,C,C,C,R\r\nE048,history,cut,1,C,C,C,C,U\r\nE049,history,full,4,C,C,C,C,C\r\nE050,history,cut,4,R,R,R,R,R\r\nE051,history,cut,1,U,C,C,C,C\r\nE052,history,full,5,C,C,C,C,C\r\nE053,history,cut,2,C,C,C,C,C\r\nE054,history,cut,1,C,C,C,C,U\r\nE055,history,cut,10,C,C,C,U,C\r\nE056,history,full,5,C,C,C,R,C\r\nE057,history,cut,3,U,U,C,C,C\r\nE058,history,cut,10,C,C,C,R,R\r\nE059,history,full,10,C,C,C,R,C\r\nE060,practice,full,8,R,R,R,R,R\r\nE061,history,cut,8,C,C,C,C,C\r\nE062,history,cut,2,C,C,C,C,C\r\nE063,history,cut,10,C,C,C,R,C\r\nE064,history,full,2,R,R,R,R,R\r\nE065,history,full,7,C,C,C,R,C\r\nE066,history,full,2,C,C,C,C,C\r\nE067,history,cut,7,C,C,C,C,C\r\nE068,history,cut,2,C,C,C,C,C\r\nE069,history,full,1,C,C,C,C,R\r\nE070,history,full,5,C,C,C,C,C\r\nE071,history,full,10,C,C,C,R,C\r\nE072,history,cut,4,C,C,C,C,C\r\nE073,history,full,1,R,R,R,R,R\r\nE074,history,full,6,C,C,C,R,R\r\nE075,history,full,3,C,C,C,R,R\r\nE076,history,full,10,C,C,C,R,C\r\nE077,history,cut,3,C,C,R,R,R\r\nE078,history,cut,3,C,C,C,C,C\r\nE079,history,cut,9,C,C,C,R,C\r\nE080,history,cut,9,C,C,C,R,C\r\nE081,history,cut,8,C,C,C,C,C\r\nE082,history,cut,5,C,C,C,C,C\r\nE083,history,full,3,C,C,C,R,C\r\nE084,history,full,4,R,R,R,R,R\r\nE085,history,full,5,R,R,R,R,R\r\nE086,practice,full,8,R,R,R,R,R\r\nE087,practice,cut,5,U,U,U,U,U\r\nE088,practice,full,8,R,R,R,R,R\r\nE089,history,full,9,R,R,R,R,R\r\nE090,history,cut,1,U,R,R,U,U\r\nE091,history,cut,4,U,U,R,U,U\r\nE092,history,full,7,C,C,C,R,C\r\nE093,history,cut,9,C,C,C,R,R\r\nE094,history,cut,9,C,C,C,C,C\r\nE095,history,cut,8,C,C,C,U,C\r\nE096,history,cut,4,C,C,C,R,C\r\nE097,history,cut,6,C,C,C,C,C\r\nE098,history,full,9,R,R,R,R,R\r\nE099,history,cut,2,C,C,C,U,C\r\nE100,history,full,10,R,R,R,R,R\r\n";
const [head,...lines]=csv.trim().split(/\r?\n/).map(x=>x.split(','));
const rows=lines.map(r=>Object.fromEntries(head.map((k,i)=>[k,r[i]])));
const historyRows=rows.filter(r=>r.set==='history');
const prompts=[
 ['A box on the shelf','The technician tested every indexed box with known documents. The box holding the letters has yet to be digitized.',['Retest the index with a known letter.','Arrange for the missing box to be digitized.','Conclude that the letters never existed.'],1,'The search tool cannot find material outside its collection. Digitization is the missing step.'],
 ['A newly replaced index','Every box was digitized. A curator can open a known letter directly. Nobody has tested the new index with it.',['Search the new index for that letter.','Digitize the same boxes again.','Report that no letters exist.'],0,'The known letter gives you a positive control. A miss would call the empty result into question.'],
 ['A catalogue without an inventory','The catalogue lists the letters. You have no evidence about which boxes were digitized or whether the search tool passed its checks.',['Blame the search tool.','Decide the box was never digitized.','Withhold the verdict and check the digitization inventory first.'],2,'Both explanations remain possible. The inventory can establish whether there is anything for the index to find.']
];
let choices=[];
function add(root,tag,text,cls=''){let e=document.createElement(tag);e.className=cls;e.textContent=text;root.appendChild(e);return e}
function showCase(focus){
 const box=$('case'),n=choices.length;box.replaceChildren();
 if(n<3){const a=prompts[n];add(box,'small','CASE '+String.fromCharCode(65+n)+' OF 3');add(box,'h3',a[0]);add(box,'p',a[1]);a[2].forEach((v,i)=>{const b=add(box,'button',v,'answer');b.onclick=()=>{choices.push(i);showCase(true)}})}
 else{add(box,'h3',choices.filter((c,i)=>c===prompts[i][3]).length+' of 3 decisions matched');prompts.forEach((v,i)=>{add(box,'strong',v[0]+' — '+(choices[i]===v[3]?'Matched':'Reconsider'));add(box,'p','You chose “'+v[2][choices[i]]+'” '+v[4])});add(box,'p','You saw the example. Your answers alone cannot show whether it helped. What comparison would you need?');add(box,'button','Try again','next').onclick=()=>{choices=[];showCase(true)}}
 if(focus){const h=box.querySelector('h3');h.tabIndex=-1;h.focus()}
}
function calc(){
 const value=$('rule').value;
 const rules={first:r=>true,twice:r=>r.qwen_forward===r.qwen_reverse,all:r=>new Set([r.qwen_forward,r.qwen_reverse,r.gemma_forward,r.gemma_reverse]).size===1,full:r=>r.excerpt==='full'};
 $('dots').replaceChildren();let total=0,bad=[];
 historyRows.forEach(r=>{let ok=r.qwen_forward!=='U'&&rules[value](r);let wrong=ok&&r.qwen_forward!==r.reference;if(ok)total++;if(wrong)bad.push(r.case);const d=add($('dots'),'span','','dot '+(wrong?'no':ok?'yes':''));d.title=r.case+' — '+(wrong?'Unsupported':ok?'Supported':'Deferred')});
 $('issued').textContent=total;$('held').textContent=94-total;$('errors').textContent=bad.length;
 $('legend').textContent='Each square is one event. Green shows '+(total-bad.length)+' supported decisions, red shows '+bad.length+' unsupported decisions and gray shows '+(94-total)+' deferrals.';
 $('feedback').textContent=(100*bad.length/total).toFixed(1)+'% of issued decisions conflicted with the reference key. '+(bad.length?'Check '+bad.join(' and ')+'.':'This rule withheld all 54 shortened excerpts. It still needs a fresh test.');
}
function compare(){
 const value=$('subset').value;
 const set=rows.filter(r=>r.set===value||(r.set==='history'&&[r.excerpt,r.reference].includes(value)));
 $('results').replaceChildren();
 for(const m of ['qwen','gemma']){
  const tr=add($('results'),'tr','');add(tr,'td',m==='qwen'?'Qwen 4':'Gemma 4');
  const a=m+'_forward',b=m+'_reverse';
  for(const test of [r=>r[a]===r.reference,r=>r[b]===r.reference,r=>r[a]===r[b],r=>r[a]===r[b]&&r[a]===r.reference])add(tr,'td',set.filter(test).length+'/'+set.length)
 }
 $('subdetail').textContent='First and reverse count matches to the key. Same twice counts repeat decisions, including repeated errors. There are '+set.length+' cases in this subset.';
}
historyRows.filter(r=>r.reference==='U').forEach(r=>{const tr=add($('cases'),'tr','',r.case==='E051'?'key':'');for(const v of [r.case,r.qwen_forward+' '+r.qwen_reverse,r.gemma_forward+' '+r.gemma_reverse])add(tr,'td',v)});
$('save').onclick=()=>{const a=document.createElement('a');const file=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));a.href=file;a.download='decisions.csv';a.click();setTimeout(()=>URL.revokeObjectURL(file),2000)};
$('rule').onchange=calc;$('subset').onchange=compare;calc();compare();showCase(false);
