(()=>{
const q=id=>document.getElementById(id);
const buttons=Array.from(document.querySelectorAll("[data-situation]"));
const evidence={
 observed:{source:"20:37:55 UTC",scan:"111 eligible commands. No candidate and no unreadable record.",grade:"20:41:59 UTC",review:"The separate evaluator verified the batch. No model was reserved or called.",record:"20:43:53 UTC",imported:"The learner recorded the matching decision.",outcome:"The review is verifiable.",reason:"All three records agree. The system can confirm the review ran. With only 111 commands, the period is too small to support our error-rate comparison."},
 missing:{source:"Receipt missing",scan:"The batch still exists, but the record linking it to its scheduled run is missing.",grade:"Decision present",review:"A decision exists. It cannot establish how the scan started.",record:"Entry present",imported:"The history shows an import, without a complete chain.",outcome:"Withhold the claim of a scheduled review.",reason:"Two later stages cannot establish the missing first one. This is the type of gap we encountered on the earlier review of 219 commands.",bad:0},
 archive:{source:"Original recovered",scan:"The recovered receipt matches the fingerprint recorded at the time of the scan.",grade:"Decision matches",review:"The evaluator names the same batch and the matching scheduled run.",record:"Entry matches",imported:"The time and the recorded decision agree.",outcome:"The review can be verified again.",reason:"The original bytes and the earlier fingerprint agree. A summary written afterwards would not be enough. This demonstrates the principle used to recover the earlier review."},
 conflict:{source:"Receipt conflicts",scan:"An archived record and the live record give different accounts of the same event.",grade:"Decision present",review:"The evaluator recorded a result for one batch.",record:"Entry present",imported:"The recorded decision cannot resolve conflicting sources.",outcome:"Stop and resolve the conflict.",reason:"The verifier must not choose whichever record makes the review pass. Agreement on totals cannot settle a disagreement about identity.",bad:0},
 gap:{source:"Incomplete input",scan:"One source could not be read. The available portion contains no candidate.",grade:"Review required",review:"The evaluator cannot certify a complete empty batch.",record:"No clean finding",imported:"The learner must keep the missing evidence visible.",outcome:"An empty list is inconclusive here.",reason:"An unreadable source might contain an event. A complete review of a small population and an incomplete review are different situations.",bad:1}
};
const parts=[["source","scan"],["grade","review"],["record","imported"]];
function choose(which){
 const info=evidence[which];
 for(const b of buttons)b.setAttribute("aria-pressed",String(b.dataset.situation===which));
 q("mode").textContent=which==="observed"?"Recorded review · 12 December 2026":"Illustration · One condition changed";
 parts.forEach(([a,b],i)=>{
    q(a).textContent=info[a];q(b).textContent=info[b];q("stage"+i).classList.toggle("hold",info.bad===i);
 });
 q("decision").textContent=info.outcome;q("reason").textContent=info.reason;
}
for(const button of buttons)button.onclick=()=>choose(button.dataset.situation);
choose("observed");
})();
