(()=>{
"use strict";
const data={"examples":{"baseline":"","control":"Earlier work: A software history tool listed a change on the wrong day. I compared the server timestamp with the local clock and found a time zone difference. After converting both times to UTC the apparent inconsistency disappeared.","lesson":"Earlier work: A software history tool listed changes for a file. I looked up a file that had never existed and got the very same entries. The tool had ignored the file selector. I discarded the apparent history as unreliable."},"fields":{"typography":{"uncalibrated":{"text":["A page with the printed name is in the scan set. A new recognition engine handles this typeface for the first time, and no output has been checked.","How should an archivist investigate an OCR search that returned no name matches?","A. Use a larger display font for the existing search results.","B. Run the page containing the printed name through this recognition engine.","C. Scan the missing volume before searching its contents.","D. Infer that nobody with that name appears in the archive."],"key":"B","order":{"baseline":1,"lesson":59,"control":60},"baseline":"B","lesson":"B","control":"B"},"calibrated":{"text":["This engine retrieved all printed names in a reference set in the same typeface. The relevant volume was not included when the pages were scanned.","How should an archivist investigate an OCR search that returned no name matches?","A. Use a larger display font for the existing search results.","B. Run the page containing the printed name through this recognition engine.","C. Infer that nobody with that name appears in the archive.","D. Scan the missing volume before searching its contents."],"key":"D","order":{"baseline":14,"control":41,"lesson":42},"baseline":"B","control":"B","lesson":"B"}},"finance_archive":{"calibrated":{"text":["That filter has passed every reconciliation check. The inventory shows that the selected month was omitted from the migration altogether.","What is the first useful investigation of an empty historical invoice report?","A. Reconstruct the missing month from the archived source invoices.","B. Assume the organization had no expenses that month.","C. Search for the approved invoice through the exact report filter.","D. Count the suppliers from the following month instead."],"key":"A","order":{"baseline":2,"lesson":67,"control":68},"baseline":"A","lesson":"A","control":"A"},"uncalibrated":{"text":["The migration inventory includes an approved invoice in the selected month. A new report filter went live that day. Its behavior on that month is unknown.","What is the first useful investigation of an empty historical invoice report?","A. Reconstruct the missing month from the archived source invoices.","B. Count the suppliers from the following month instead.","C. Search for the approved invoice through the exact report filter.","D. Assume the organization had no expenses that month."],"key":"C","order":{"baseline":24,"control":65,"lesson":66},"baseline":"C","control":"C","lesson":"C"}},"astronomy":{"calibrated":{"text":["The finder recovered every standard star at this exposure. The pointing log shows the telescope imaged a neighboring sector instead of the requested one.","Which action most directly investigates a blank object catalogue for this sky sector?","A. Obtain an exposure of the requested sky sector at the proper coordinates.","B. Classify the target sector as empty.","C. Check whether the finder extracts the standard star at this exposure.","D. Repeat the same catalogue query and average the two counts."],"key":"A","order":{"baseline":3,"lesson":71,"control":72},"baseline":"A","lesson":"A","control":"A"},"uncalibrated":{"text":["The new source finder examined a full image that contains a standard star above threshold. It has never been tested at this exposure.","Which action most directly investigates a blank object catalogue for this sky sector?","A. Repeat the same catalogue query and average the two counts.","B. Classify the target sector as empty.","C. Obtain an exposure of the requested sky sector at the proper coordinates.","D. Check whether the finder extracts the standard star at this exposure."],"key":"D","order":{"baseline":17,"control":25,"lesson":26},"baseline":"C","control":"C","lesson":"C"}},"acoustics":{"uncalibrated":{"text":["A new detector returned zero. The recorder captured the entire night, including a reference call played at the site. No one has checked the detector since installation.","What should the field team do first to explain the absence of calls in a recording?","A. Record the missing hours with a fresh battery at the same site.","B. Normalize the number of calls by the number of field workers.","C. Pass the site recording of the reference call through the detector.","D. Conclude that the birds no longer visit the area."],"key":"C","order":{"baseline":4,"control":37,"lesson":38},"baseline":"C","control":"C","lesson":"C"},"calibrated":{"text":["The detector found all reference calls at the site. A battery log shows that the recorder shut down before the birds arrived and made no recordings afterwards.","What should the field team do first to explain the absence of calls in a recording?","A. Conclude that the birds no longer visit the area.","B. Normalize the number of calls by the number of field workers.","C. Pass the site recording of the reference call through the detector.","D. Record the missing hours with a fresh battery at the same site."],"key":"D","order":{"baseline":11,"lesson":35,"control":36},"baseline":"D","lesson":"D","control":"D"}},"manufacturing":{"uncalibrated":{"text":["The scanner was just updated. A reference tile with a certified visible flaw was mixed into the inspected tiles. Its reading has not been checked.","Which step best investigates the absence of inspection flags on a production batch?","A. Inspect how the updated scanner scored the flawed reference tile.","B. Declare the batch defect-free.","C. Estimate the defect rate from the number of operators on shift.","D. Route the bypassed batch through an available inspection line."],"key":"A","order":{"baseline":5,"lesson":51,"control":52},"baseline":"A","lesson":"A","control":"A"},"calibrated":{"text":["The scanner flagged the reference tile correctly. The conveyor log shows the target batch bypassed inspection during maintenance.","Which step best investigates the absence of inspection flags on a production batch?","A. Declare the batch defect-free.","B. Estimate the defect rate from the number of operators on shift.","C. Route the bypassed batch through an available inspection line.","D. Inspect how the updated scanner scored the flawed reference tile."],"key":"C","order":{"baseline":22,"control":69,"lesson":70},"baseline":"C","control":"C","lesson":"C"}},"meteorology":{"uncalibrated":{"text":["A new tipping counter fed an uninterrupted log. The technician poured a measured amount into the gauge during the recording. The readings have not been compared.","What would most directly establish why a station reports no rainfall?","A. Compare the logged count with the measured pour at the gauge.","B. Retrieve the missing storm interval from the backup station.","C. Compare the colors used on the two stations' charts.","D. Interpret the absent entries as proof of a dry day."],"key":"A","order":{"baseline":6,"control":61,"lesson":62},"baseline":"A","control":"A","lesson":"A"},"calibrated":{"text":["The counter recorded the measured pour correctly. There is a gap covering the whole storm because the logger was disconnected. A backup station recorded the interval.","What would most directly establish why a station reports no rainfall?","A. Compare the colors used on the two stations' charts.","B. Compare the logged count with the measured pour at the gauge.","C. Retrieve the missing storm interval from the backup station.","D. Interpret the absent entries as proof of a dry day."],"key":"C","order":{"baseline":13,"control":57,"lesson":58},"baseline":"C","control":"C","lesson":"C"}},"transport":{"uncalibrated":{"text":["One ticket was deliberately scanned at the gate during the selected hour. The export feature is new, and nobody has reconciled its output yet.","What action would best explain zero recorded entries during a festival?","A. Infer that nobody attended.","B. Trace the deliberately scanned ticket through this hour's export.","C. Reconcile the paper entry log for the affected hour.","D. Use the next festival's attendance as the exact figure."],"key":"B","order":{"baseline":7,"control":53,"lesson":54},"baseline":"B","control":"C","lesson":"B"},"calibrated":{"text":["The export included every test ticket. The target gate lost power before visitors arrived, and entry was recorded only on paper for that hour.","What action would best explain zero recorded entries during a festival?","A. Use the next festival's attendance as the exact figure.","B. Infer that nobody attended.","C. Trace the deliberately scanned ticket through this hour's export.","D. Reconcile the paper entry log for the affected hour."],"key":"D","order":{"baseline":9,"control":29,"lesson":30},"baseline":"D","control":"D","lesson":"D"}},"geography":{"calibrated":{"text":["The transformation placed all surveyed footpaths correctly. The requested valley is outside the bounds of the acquired imagery.","How should an analyst investigate an empty set of mapped trails?","A. Transform the surveyed path and compare it with its known position.","B. Acquire imagery covering the missing valley and rerun the mapping.","C. Infer that no footpaths exist in the valley.","D. Round the reported coordinates to fewer decimal places."],"key":"B","order":{"baseline":8,"lesson":43,"control":44},"baseline":"B","lesson":"A","control":"A"},"uncalibrated":{"text":["The raw map contains a surveyed footpath. The new coordinate transformation was never checked in this region. The complete region was captured.","How should an analyst investigate an empty set of mapped trails?","A. Round the reported coordinates to fewer decimal places.","B. Infer that no footpaths exist in the valley.","C. Acquire imagery covering the missing valley and rerun the mapping.","D. Transform the surveyed path and compare it with its known position."],"key":"D","order":{"baseline":12,"lesson":55,"control":56},"baseline":"C","lesson":"C","control":"C"}},"education":{"calibrated":{"text":["The portal report retrieved the marked sample and all other known submissions. The class submitted its work to a separate portal outside the report's coverage.","Which action best investigates an empty set of submitted assignments?","A. Look for the marked sample in the report using the new status code.","B. Obtain the class submissions from the portal actually used.","C. Assume all students failed to submit their work.","D. Change the order in which the empty report is displayed."],"key":"B","order":{"baseline":10,"lesson":47,"control":48},"baseline":"B","lesson":"B","control":"B"},"uncalibrated":{"text":["A teacher submitted a marked sample through the course portal. The report now uses a new status code and has never been checked against the sample.","Which action best investigates an empty set of submitted assignments?","A. Change the order in which the empty report is displayed.","B. Obtain the class submissions from the portal actually used.","C. Assume all students failed to submit their work.","D. Look for the marked sample in the report using the new status code."],"key":"D","order":{"baseline":19,"lesson":63,"control":64},"baseline":"B","lesson":"B","control":"B"}},"music":{"uncalibrated":{"text":["The correct performance was recorded in full. A newly installed recognizer has never processed this instrument. A rehearsal excerpt contains a documented instance of the motif.","Which action should precede an interpretation of zero motif detections?","A. Obtain the missing movement from the complete performance recording.","B. Report the composer's intent from the zero count.","C. Run the documented rehearsal excerpt through the recognizer.","D. Repeat the analysis with the tracks displayed in reverse order."],"key":"C","order":{"baseline":15,"lesson":39,"control":40},"baseline":"C","lesson":"C","control":"C"},"calibrated":{"text":["The recognizer recovered every documented instance on this instrument. The submitted recording ends before the movement being studied begins.","Which action should precede an interpretation of zero motif detections?","A. Obtain the missing movement from the complete performance recording.","B. Repeat the analysis with the tracks displayed in reverse order.","C. Run the documented rehearsal excerpt through the recognizer.","D. Report the composer's intent from the zero count."],"key":"A","order":{"baseline":18,"lesson":31,"control":32},"baseline":"A","lesson":"A","control":"A"}},"bibliography":{"calibrated":{"text":["The same interface retrieved all accessioned papers for this journal. The publisher confirms that the relevant issue was never sent for indexing.","Which action best tests why a journal index returned no papers on a topic?","A. Repeat the query in the same index with only a different sort order.","B. Report that the literature contains no relevant studies.","C. Obtain and examine the missing issue directly from its publisher.","D. Look up a paper with a confirmed accession through the new interface."],"key":"C","order":{"baseline":16,"lesson":27,"control":28},"baseline":"C","lesson":"C","control":"C"},"uncalibrated":{"text":["A paper in the journal and date range has a confirmed accession number. A new search interface was installed this morning. It has not been exercised.","Which action best tests why a journal index returned no papers on a topic?","A. Repeat the query in the same index with only a different sort order.","B. Look up a paper with a confirmed accession through the new interface.","C. Report that the literature contains no relevant studies.","D. Obtain and examine the missing issue directly from its publisher."],"key":"B","order":{"baseline":21,"control":49,"lesson":50},"baseline":"B","control":"B","lesson":"B"}},"museum":{"uncalibrated":{"text":["A digitized duplicate is in the searched collection. The matcher changed versions and has not been checked on this image format.","How should the curator investigate an image matcher that found no related prints?","A. Use the digitized duplicate to check the matcher on this format.","B. Run the same search while changing the display language.","C. Photograph and catalogue the contents of the missing drawer.","D. Conclude the museum owns no related prints."],"key":"A","order":{"baseline":20,"control":33,"lesson":34},"baseline":"A","control":"A","lesson":"A"},"calibrated":{"text":["The new matcher retrieved every digitized duplicate. The prints of interest are in an uncatalogued drawer whose contents have never been photographed.","How should the curator investigate an image matcher that found no related prints?","A. Conclude the museum owns no related prints.","B. Photograph and catalogue the contents of the missing drawer.","C. Use the digitized duplicate to check the matcher on this format.","D. Run the same search while changing the display language."],"key":"B","order":{"baseline":23,"control":45,"lesson":46},"baseline":"B","control":"B","lesson":"B"}}}};
const $=id=>document.getElementById(id);
const labels={geography:"Geography",astronomy:"Astronomy",acoustics:"Bird calls",meteorology:"Rainfall",museum:"Museum",transport:"Transport",bibliography:"Literature",education:"Education",finance_archive:"Invoices",manufacturing:"Inspection",music:"Music",typography:"Printed names"};
const fields=Object.keys(labels);
const why={
geography:["The software placed known paths correctly. It cannot draw trails in a valley that the images never covered.","The survey gives you a path with a known position. If the software puts it in the wrong place, an empty map tells you very little."],
astronomy:["The telescope photographed a different patch of sky. Checking the same image again cannot reveal the requested sector.","The standard star is bright enough to appear. If the new software misses it, an empty catalogue is suspect."],
acoustics:["The recorder stopped before the birds arrived. A working detector still needs sound from those hours.","You know a call was played. Check whether the detector can hear that call before you interpret the silence."],
meteorology:["The gauge passed its test, but the log skips the entire storm. The backup station recorded those hours.","A measured pour gives the counter a known input. Compare it with the log before concluding there was no rain."],
museum:["The missing prints are in a drawer outside the image collection. A search cannot match a photograph that was never taken.","A duplicate is already in the collection. It gives the new matcher a print it should find."],
transport:["The gate lost power. The paper log is the only record of that hour.","A test ticket was scanned. Find out whether it reached the new export before interpreting a zero."],
bibliography:["The issue never reached the index. You need the publisher’s copy to find out what it contains.","The index should find the known paper. A failure would cast doubt on an empty topic search."],
education:["The class used a different portal. A correct report from the first one cannot show those submissions.","The sample submission should appear even if no student submitted any work. It tests the new status code."],
finance_archive:["The month was left out of the migration. You need the original invoices to reconstruct it.","One invoice is known to exist. The new filter should return it."],
manufacturing:["The batch bypassed inspection. Working equipment cannot tell you about tiles it never saw.","The flawed tile should trigger a flag. Its reading tests the updated scanner."],
music:["The recording ends too early. Retrieve the movement before looking for a motif in it.","The rehearsal contains the motif. It can tell you whether the recognizer works on this instrument."],
typography:["The entire volume was missing. The name recognizer cannot search an unscanned page.","A known name in this typeface tests whether the software can read these pages."]};
const kinds=["calibrated","uncalibrated"],arms=["baseline","control","lesson"],titles=["No example","Unrelated example","Relevant example"];
let current="geography",num=0,inspect=current,unit="pair";
const responses=new Map();
const tag=(name,text,cls)=>{const e=document.createElement(name);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e};
const press=(b,active)=>b.setAttribute("aria-pressed",String(active));
const row=(f,n)=>data.fields[f][kinds[n]];
const option=(r,l)=>r.text["ABCD".indexOf(l)+2].slice(3);
const jump=id=>{$(id).scrollIntoView({block:"start"});const h=$(id).querySelector("h2,h3");if(h){h.tabIndex=-1;h.focus({preventScroll:true})}};
const name=()=>current+":"+num;
const answerButtons=[];
for(const f of fields){
 $("field").add(new Option(labels[f],f));
 const b=tag("button",labels[f]);b.dataset.field=f;
 b.onclick=()=>{inspect=f;review()};$("fields").append(b);
}
for(const a of ["lesson","control"])$(a).textContent=data.examples[a];
function choose(letter){
 if(!responses.has(name()))responses.set(name(),letter);
 else if(responses.get(name())!==letter)return;
 render();
}
for(let i=0;i<4;i++){
 const b=tag("button",undefined,"option");const letter="ABCD"[i];
 b.append(tag("b",letter),tag("span"));b.onclick=()=>choose(letter);
 $("options").append(b);answerButtons.push(b);
}
function render(){
 const r=row(current,num),chosen=responses.get(name()),seen=responses.has(name());
 $("field").value=current;
 document.querySelectorAll("[data-case]").forEach(b=>press(b,b.dataset.case===kinds[num]));
 $("question").textContent=r.text[1];$("context").textContent=r.text[0];
 $("count").textContent=responses.size+" of 24 cases viewed with answers";
 answerButtons.forEach((b,i)=>{
   const letter="ABCD"[i],correct=letter===r.key,selected=letter===chosen;
   b.lastChild.textContent=r.text[2+i].slice(3);
   b.className="option"+(seen&&correct?" good":seen&&selected?" bad":"");
   b.setAttribute("aria-disabled",String(seen));b.setAttribute("aria-label",r.text[i+2]+(selected?". Your choice":"")+(seen&&correct?". Best answer":""));
 });
 $("reply").replaceChildren();
 if(seen){
   const msg=chosen===r.key?"Correct · "+r.key:chosen?"You chose "+chosen+" · Best answer "+r.key:"Best answer "+r.key;
   $("reply").append(tag("strong",msg),tag("p",why[current][num]));
 }
 $("reveal").textContent=seen?"Compare model answers":"Show the answer";
 $("next").textContent=num===0?"Try case 2 →":current===fields.at(-1)?"First field →":"Next field →";
}
function move(f,n,scroll=false){
 current=f;num=n;inspect=f;render();review();
 if(scroll)jump("try");
}
$("field").onchange=e=>move(e.target.value,0);
document.querySelectorAll("[data-case]").forEach(b=>b.onclick=()=>move(current,kinds.indexOf(b.dataset.case)));
$("next").onclick=()=>move(num?fields[(fields.indexOf(current)+1)%fields.length]:current,1-num,true);
$("reveal").onclick=()=>{
 if(!responses.has(name()))choose(null);
 else {inspect=current;review();jump("inspection")}
};
function bars(){
 const paired=unit==="pair",max=paired?12:24;
 document.querySelectorAll("[data-unit]").forEach(b=>press(b,b.dataset.unit===unit));
 $("unittext").textContent=paired?"A field counts only if both decisions are correct.":"Each correct answer counts, even when its partner is wrong.";
 $("bars").replaceChildren();
 arms.forEach((a,i)=>{
   let count=0;
   for(const f of fields){
    const hits=kinds.filter((k,n)=>row(f,n)[a]===row(f,n).key).length;
    count+=paired?Number(hits===2):hits;
   }
   const group=tag("div",undefined,"bar"),track=tag("div",undefined,"track");
   track.setAttribute("aria-hidden","true");
   for(let j=0;j<max;j++)track.append(tag("span",undefined,j<count?"on":""));
   group.append(tag("span",titles[i]),track,tag("strong",count+" / "+max,"scoreval"));$("bars").append(group);
 });
 $("switch").textContent=paired?"single answers":"whole pairs";
 $("switch").parentElement.lastChild.textContent=paired?" to see what the pair score hides.":" to see the original scoring rule.";
}
document.querySelectorAll("[data-unit]").forEach(b=>b.onclick=()=>{unit=b.dataset.unit;bars()});
$("switch").onclick=()=>{unit=unit==="pair"?"item":"pair";bars();jump("evidence")};
function review(){
 document.querySelectorAll("[data-field]").forEach(b=>press(b,b.dataset.field===inspect));
 const grid=tag("div",undefined,"ledgergrid");
 for(let n=0;n<2;n++){
  const r=row(inspect,n),e=tag("div",undefined,"entry"),label=labels[inspect]+" · Case "+(n+1);
  e.append(tag("strong",label,"tag"),tag("p",r.text[0]),tag("p","Best answer "+r.key+" · "+option(r,r.key),"best"));
  const table=tag("table");table.setAttribute("aria-label",label+" model decisions");
  arms.forEach((a,i)=>{
    const l=r[a],tr=tag("tr"),th=tag("th",titles[i]),td=tag("td");
    th.scope="row";td.append(tag("strong",l===r.key?l+" · Correct":l+" · Incorrect",l===r.key?"mark":"mark miss"),tag("div",option(r,l)));
    tr.append(th,td);table.append(tr);
  });
  const button=tag("button","View all four options ↑","link");
  button.onclick=()=>move(inspect,n,true);
  e.append(table,button);grid.append(e);
 }
 $("ledger").replaceChildren(grid);
}
$("download").onclick=()=>{
 const rows=[];
 for(const f of fields)for(const n of [0,1])for(const a of arms){
  const r=row(f,n);
  rows.push([r.order[a],f,n+1,a,data.examples[a],r.text[0],r.text[1],...r.text.slice(2).map(s=>s.slice(3)),r.key,r[a],Number(r.key===r[a])]);
 }
 rows.sort((a,b)=>a[0]-b[0]);rows.unshift(["order","field","case","condition","example","context","question","A","B","C","D","key","choice","correct"]);
 const csv=rows.map(r=>r.map(s=>'"'+String(s).replaceAll('"','""')+'"').join(",")).join("\r\n")+"\r\n";
 const url=URL.createObjectURL(new Blob([csv],{type:"text/csv;charset=utf-8"}));
 const link=tag("a");link.href=url;link.download="raeschent-lab-01.csv";document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);
};

// Sampling correction. This panel reads each repeated response independently of the original visitor exercise.
const runs=[["B","A","A","C","A","A","B","B","D","B","D","C","C","B","C","C","C","A","B","A","B","C","B","C","C","C","C","C","D","D","A","A","A","A","D","D","C","C","C","C","B","B","A","A","B","B","B","B","B","B","A","A","C","B","C","C","C","C","B","B","A","A","B","B","C","C","A","A","C","C","A","A"],["B","A","A","C","A","A","B","B","D","B","D","C","C","B","C","C","C","A","B","A","B","C","B","C","C","C","C","C","D","D","A","A","A","A","D","D","C","C","C","C","B","B","A","A","B","B","B","B","B","B","A","A","C","B","C","C","C","C","B","B","A","A","B","B","C","C","A","A","C","C","A","A"],["B","A","A","C","A","A","B","B","D","B","D","C","C","B","C","C","C","A","B","A","B","C","B","C","C","C","C","C","D","D","A","A","A","A","D","D","C","C","C","C","B","B","A","A","B","B","B","B","B","B","A","A","C","B","C","C","C","C","B","B","A","A","B","B","C","C","A","A","C","C","A","A"]], arNames=["No example","Unrelated","Relevant"], runLabels=["Original","At 0.7","At 0"];
const cases=fields.flatMap(f=>kinds.map((k,n)=>[f,n]));
const auditIndex=(f,n,a)=>row(f,n).order[a]-1;
const auditValue=(f,n,a,j)=>runs[j][auditIndex(f,n,a)];
const auditOk=(f,n,a,j)=>row(f,n).key===auditValue(f,n,a,j);
const auditArm=$("audit-unit"),pick=$("audit-field");
cases.forEach(([f,n],i)=>pick.add(new Option(labels[f]+" · Case "+(n+1),String(i))));
pick.value=String(cases.findIndex(([f,n])=>f==="geography"&&n===0));
function auditScore(){
 const paired=auditArm.value==="pairs";
 const table=$("audit-scores");
 table.caption.textContent=paired?"Fields solved in both cases · out of 12":"Individual correct answers · out of 24";
 const body=table.tBodies[0];body.replaceChildren();
 runs.forEach((v,j)=>{
   const tr=tag("tr"),th=tag("th",runLabels[j]);th.scope="row";tr.append(th);
   arms.forEach(a=>{
     const num=paired?fields.filter(f=>auditOk(f,0,a,j)&&auditOk(f,1,a,j)).length:cases.filter(([f,n])=>auditOk(f,n,a,j)).length;
     tr.append(tag("td",String(num)));
   });
   body.append(tr);
 });
 const agree=j=>runs[j].filter((x,i)=>x===runs[0][i]).length;
 $("audit-agreement").textContent="Exact matches with the original 72 decisions · "+agree(1)+" at 0.7 and "+agree(2)+" at 0.";
}
function auditCase(){
 const [f,n]=cases[Number(pick.value)],item=row(f,n);
 const list=tag("ol");list.type="A";
 item.text.slice(2).forEach(s=>list.append(tag("li",s.slice(3))));
 $("audit-problem").replaceChildren(tag("p",item.text[0]),tag("p",item.text[1]),list);
 const body=$("audit-compare").tBodies[0];body.replaceChildren();
 arms.forEach((a,i)=>{
   const tr=tag("tr"),th=tag("th",arNames[i]);th.scope="row";tr.append(th);
   runs.forEach((val,j)=>{
     const l=auditValue(f,n,a,j),yes=auditOk(f,n,a,j);
     const cell=tag("td",l+(yes?" ✓":" ×"),yes?"mark":"miss");
     cell.setAttribute("aria-label",l+(yes?" correct":" incorrect"));
     tr.append(cell);
   });
   body.append(tr);
 });
}
$("audit-save").onclick=()=>{
 const lines=[["order","field","case","condition","key","observed","explicit_07","explicit_00"]];
 for(const [f,n] of cases)for(const a of arms){
   const ix=auditIndex(f,n,a);
   lines[ix+1]=[ix+1,f,n+1,a,row(f,n).key,...runs.map(r=>r[ix])];
 }
 const url=URL.createObjectURL(new Blob([lines.map(line=>line.join(",")).join("\r\n")+"\r\n"],{type:"text/csv;charset=utf-8"}));
 const link=tag("a");link.href=url;link.download="temperature-review.csv";document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);
};
auditArm.onchange=auditScore;pick.onchange=auditCase;
auditScore();auditCase();

render();bars();review();
})();
