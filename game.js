(() => {
  "use strict";
  const LEVELS = [
    {name:"Starter Channel",targets:[6,8,10],budget:18,mission:"Balance the three column sums to unlock the ledger.",tip:"Start with the left channel. Each bead has a value printed in the field guide; slide the right combination into place.",values:[[1,2,3,4,5],[1,2,3,4,5],[1,2,3,4,5]]},
    {name:"Split-Lane Delta",targets:[9,12,14],budget:23,mission:"A tighter split-lane challenge. Match all three targets before the ledger closes.",tip:"Plan each column before spending moves. You can slide any bead back to the left, but that also costs a move.",values:[[1,2,3,4,5],[1,2,3,4,5],[1,2,3,4,5]]}
  ];
  const $ = id => document.getElementById(id);
  const state = {level:0,active:[],moves:0,won:false,lost:false,sound:true};
  const board = $("abacus");
  const sumFor = c => state.active[c].reduce((sum,on,i)=>sum+(on?LEVELS[state.level].values[c][i]:0),0);
  const remaining = () => LEVELS[state.level].budget-state.moves;
  function beep(freq=440,duration=.07){if(!state.sound)return;try{const C=window.AudioContext||window.webkitAudioContext;if(!C)return;const ctx=new C(),o=ctx.createOscillator(),g=ctx.createGain();o.frequency.value=freq;o.type="sine";g.gain.setValueAtTime(.045,ctx.currentTime);g.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+duration);o.connect(g);g.connect(ctx.destination);o.start();o.stop(ctx.currentTime+duration);o.onended=()=>ctx.close()}catch(e){}}
  function renderBoard(){
    const level=LEVELS[state.level];board.innerHTML="";
    level.values.forEach((values,c)=>{
      const col=document.createElement("section");col.className="column";
      const head=document.createElement("div");head.className="column-head";
      const label=document.createElement("span");label.className="column-name";label.textContent="COLUMN 0"+(c+1);
      const sum=document.createElement("span");sum.className="sum";sum.id="sum-"+c;sum.textContent=sumFor(c);
      head.append(label,sum);col.append(head);
      const track=document.createElement("div");track.className="bead-track";
      values.forEach((value,i)=>{
        const bead=document.createElement("button");bead.type="button";bead.className="bead"+(state.active[c][i]?" active":"");bead.setAttribute("aria-label",`Column ${c+1}, bead value ${value}, ${state.active[c][i]?"active":"inactive"}`);bead.setAttribute("aria-pressed",String(state.active[c][i]));bead.title=`Value ${value} — click to slide`;
        bead.addEventListener("click",()=>toggle(c,i));track.append(bead);
      });col.append(track);
      const target=document.createElement("div");target.className="column-target";target.innerHTML="<span>TARGET SUM</span><b>"+level.targets[c]+"</b>";col.append(target);board.append(col);
    });
    renderStats();
  }
  function renderStats(){
    const level=LEVELS[state.level],left=remaining(),pct=Math.max(0,left/level.budget*100);
    $("moves-left").textContent=left;$("move-meter").style.width=pct+"%";$("move-meter").style.background=left<=5?"var(--red)":"var(--cyan)";
    $("move-hint").textContent=left<=5?"Careful — the ledger is nearly closed.":"Stay within the move budget.";
    $("target-list").innerHTML=level.targets.map((target,c)=>{const sum=sumFor(c),ok=sum===target;return `<div class="target-row"><span>Column 0${c+1}</span><b class="${ok?"ok":""}">${sum} / ${target} ${ok?"✓":""}</b></div>`}).join("");
    const balanced=level.targets.every((target,c)=>sumFor(c)===target);
    $("ledger-status").textContent=balanced?"BALANCED":"UNBALANCED";$("status-dot").classList.toggle("good",balanced);
    level.targets.forEach((target,c)=>{const el=$("sum-"+c);if(el)el.classList.toggle("matched",sumFor(c)===target)});
    $("next-button").disabled=!state.won||state.level===LEVELS.length-1;
  }
  function toggle(c,i){
    if(state.won||state.lost)return;
    if(remaining()<=0){finish(false);return}
    state.active[c][i]=!state.active[c][i];state.moves++;beep(state.active[c][i]?520:300);renderBoard();
    const level=LEVELS[state.level],balanced=level.targets.every((target,col)=>sumFor(col)===target);
    if(balanced){state.won=true;renderStats();$("feedback").textContent="All three channels match. The ledger is unlocked!";$("feedback").className="feedback success";finish(true)}
    else if(remaining()===0){$("feedback").textContent="Move budget exhausted. Reset and try a new route."; $("feedback").className="feedback warning";finish(false)}
    else{$("feedback").textContent="Bead moved. Keep balancing the column sums.";$("feedback").className="feedback"}
  }
  function finish(win){
    state.won=win;state.lost=!win;
    $("result-symbol").textContent=win?"✓":"↻";$("result-symbol").style.color=win?"var(--cyan)":"var(--red)";
    $("result-kicker").textContent=win?"LEDGER UNLOCKED":"FLOODGATE CLOSED";$("result-title").textContent=win?"Perfect balance.":"Not quite balanced.";
    $("result-copy").textContent=win?(state.level===0?"Starter channel restored. The split-lane delta is ready.":"Both delta channels are flowing. Mission complete!"):"Your move budget has run out. Reset the level and plan your bead moves.";
    $("result-action").textContent=win&&state.level===0?"Next level →":"Play again ↻";
    $("result-overlay").hidden=false;beep(win?740:180,.16);
  }
  function loadLevel(index){
    state.level=index;state.active=LEVELS[index].values.map(v=>v.map(()=>false));state.moves=0;state.won=false;state.lost=false;
    $("level-name").textContent=`Level ${index+1} · ${LEVELS[index].name}`;$("level-tag").textContent="0"+(index+1)+" / 02";$("mission-text").textContent=LEVELS[index].mission;$("tip-text").textContent=LEVELS[index].tip;
    $("feedback").textContent="Select beads to begin balancing.";$("feedback").className="feedback";$("result-overlay").hidden=true;
    document.querySelectorAll(".level-button").forEach((b,i)=>b.classList.toggle("selected",i===index));renderBoard();
  }
  $("reset-button").addEventListener("click",()=>{loadLevel(state.level);beep(350)});
  $("next-button").addEventListener("click",()=>{if(state.won&&state.level===0)loadLevel(1)});
  $("result-action").addEventListener("click",()=>{if(state.won&&state.level===0)loadLevel(1);else loadLevel(state.level)});
  document.querySelectorAll(".level-button").forEach(button=>button.addEventListener("click",()=>loadLevel(Number(button.dataset.level))));
  $("sound-toggle").addEventListener("click",()=>{state.sound=!state.sound;$("sound-toggle").textContent=state.sound?"♫ Sound":"♫ Muted";$("sound-toggle").setAttribute("aria-pressed",String(state.sound));if(state.sound)beep()});
  document.addEventListener("keydown",e=>{if(e.key==="Escape")$("result-overlay").hidden=true;if(e.key.toLowerCase()==="r")loadLevel(state.level)});
  loadLevel(0);
})();