let Q=[];
function esc(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function safeUrl(u){try{const x=new URL(u);return x.protocol==="https:"?x.href:"#"}catch(e){return "#"}}
function valid(q){return q&&typeof q.who==="string"&&typeof q.claim==="string"&&typeof q.real==="boolean"&&typeof q.why==="string"&&typeof q.riz==="string"&&Array.isArray(q.src)&&q.src.length>0&&q.src.every(s=>Array.isArray(s)&&s.length===2)}
const app=document.getElementById("app");
let order,i,score;
function shuffle(a){a=a.slice();for(let k=a.length-1;k>0;k--){const j=Math.floor(Math.random()*(k+1));[a[k],a[j]]=[a[j],a[k]]}return a}
function start(){order=shuffle(Q);i=0;score=0;show()}
function show(){
 const q=order[i],pct=(i/order.length)*100;
 app.innerHTML=`<div class="bar"><i id="fill"></i></div>
 <div class="meta"><span>Post ${i+1} of ${order.length}</span><span>Score: ${score}</span></div>
 <article class="post"><div class="who"><div class="av">${esc(q.who[0])}</div><span>${esc(q.who)} · shared this</span></div><p class="claim">${esc(q.claim)}</p></article>
 <p class="ask">Is this post real or fake?</p>
 <div class="btns"><button class="br" data-a="1">Real</button><button class="bf" data-a="0">Fake</button></div>
 <div id="out"></div>`;
 document.getElementById("fill").style.width=pct+"%";
 app.querySelectorAll(".btns button").forEach(b=>b.onclick=()=>answer(b.dataset.a==="1"));
}
function answer(guess){
 const q=order[i],ok=guess===q.real;if(ok)score++;
 app.querySelectorAll(".btns button").forEach(b=>b.disabled=true);
 const last=i===order.length-1;
 document.getElementById("out").innerHTML=`<section class="res ${ok?"ok":"no"}" aria-live="polite">
 <div class="top"><span class="stamp ${q.real?"R":"F"}">${q.real?"REAL":"FAKE"}</span><span class="verdict">${ok?"Correct. You spotted it.":"Not quite. Here is why."}</span></div>
 <p>${esc(q.why)}</p><p class="rizal">${esc(q.riz)}</p>
 <h3>Trusted sources to check</h3>
 <ul class="src">${q.src.map(s=>`<li><a href="${esc(safeUrl(s[1]))}" target="_blank" rel="noopener noreferrer">${esc(s[0])}</a><span>${esc(s[1].replace(/^https?:\/\//,""))}</span></li>`).join("")}</ul>
 <button class="next" id="nx">${last?"See my result":"Next post"}</button></section>`;
 const nx=document.getElementById("nx");nx.onclick=()=>{i++;last?finish():show()};nx.focus();
}
function finish(){
 const n=order.length,msg=score===n?"Sharp eyes. You are ready to defend the truth online.":score>=n-2?"Good instincts. A few more checks and nothing will slip by.":"Many people fall for these. Now you know what to look for.";
 app.innerHTML=`<section class="post end"><div class="bar"><i class="full"></i></div>
 <p class="meta">Your result</p><div class="score">${score} / ${n}</div><p class="verdict">${msg}</p>
 <h3>Be a modern propagandista</h3>
 <ul><li>Pause before you share. Ask who posted it and why.</li><li>Look for the original source, not a screenshot.</li><li>Search the claim on <a href="https://tsek.ph/" target="_blank" rel="noopener noreferrer">Tsek.ph</a> or <a href="https://verafiles.org/" target="_blank" rel="noopener noreferrer">Vera Files</a>.</li><li>Send the correction, with sources, to the person who shared it.</li></ul>
 <button class="next" id="again">Play again</button></section>`;
 document.getElementById("again").onclick=start;
}
fetch("questions.json",{cache:"no-cache"}).then(r=>r.json()).then(d=>{Q=d.filter(valid);if(!Q.length)throw 0;start()}).catch(()=>{app.textContent="Could not load the questions. Please refresh."});
