let Q=[];
function esc(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function safeUrl(u){try{const x=new URL(u);return x.protocol==="https:"?x.href:"#"}catch(e){return "#"}}
function valid(q){return q&&typeof q.who==="string"&&typeof q.claim==="string"&&typeof q.real==="boolean"&&typeof q.why==="string"&&typeof q.riz==="string"&&Array.isArray(q.src)&&q.src.length>0&&q.src.every(s=>Array.isArray(s)&&s.length===2)}
const app=document.getElementById("app");
let order=[],i=0,answers=[];
function shuffle(a){a=a.slice();for(let k=a.length-1;k>0;k--){const j=Math.floor(Math.random()*(k+1));[a[k],a[j]]=[a[j],a[k]]}return a}
function score(){return order.reduce((n,q,k)=>n+(answers[k]===q.real?1:0),0)}
function scrollUp(){window.scrollTo(0,0)}
function home(){
 app.innerHTML=`<section class="post home"><h2>Can you spot the fake?</h2>
 <p class="lead">Rizal fought the lies of his day with a pen. Today the lies come as shares and screenshots. Read each post, decide, then check the sources yourself.</p>
 <h3>How to play</h3>
 <ol class="steps"><li>Read the social media post.</li><li>Choose <strong>Real</strong> or <strong>Fake</strong>.</li><li>See the answer, then open the trusted sources to check it yourself.</li><li>Use <strong>Previous</strong> any time to review your earlier answers.</li></ol>
 <p class="meta">${Q.length} posts to check</p>
 <button class="next" id="go">Start</button></section>`;
 document.getElementById("go").onclick=start;
}
function start(){order=shuffle(Q);answers=[];i=0;render();scrollUp()}
function move(d){i+=d;render();scrollUp()}
function render(){
 const q=order[i],n=order.length,a=answers[i],done=a!==undefined,last=i===n-1,ok=a===q.real;
 const btn=(val,cls,label)=>`<button class="${cls}${done&&a===val?" picked":""}" data-a="${val?1:0}"${done?" disabled":""}${done&&a===val?' aria-pressed="true"':""}>${label}</button>`;
 const prev=i>0?`<button id="prev">&larr; Previous</button>`:"";
 const out=done?`<section class="res ${ok?"ok":"no"}" aria-live="polite">
 <div class="top"><span class="stamp ${q.real?"R":"F"}">${q.real?"REAL":"FAKE"}</span><span class="verdict">${ok?"Correct. You spotted it.":"Not quite. Here is why."}</span></div>
 <p>${esc(q.why)}</p><p class="rizal">${esc(q.riz)}</p>
 <h3>Trusted sources to check</h3>
 <ul class="src">${q.src.map(s=>`<li><a href="${esc(safeUrl(s[1]))}" target="_blank" rel="noopener noreferrer">${esc(s[0])}</a><span>${esc(s[1].replace(/^https?:\/\//,""))}</span></li>`).join("")}</ul>
 <div class="nav">${prev}<button class="next" id="nx">${last?"See my result":"Next post"}</button></div></section>`:(prev?`<div class="nav">${prev}</div>`:"");
 app.innerHTML=`<div class="bar"><i id="fill"></i></div>
 <div class="meta"><span>Post ${i+1} of ${n}</span><span>Score: ${score()}</span></div>
 <article class="post"><div class="who"><div class="av">${esc(q.who[0])}</div><span>${esc(q.who)} · shared this</span></div><p class="claim">${esc(q.claim)}</p></article>
 <p class="ask">${done?"You answered:":"Is this post real or fake?"}</p>
 <div class="btns">${btn(true,"br","Real")}${btn(false,"bf","Fake")}</div>
 <div id="out">${out}</div>`;
 document.getElementById("fill").style.width=(i/n*100)+"%";
 app.querySelectorAll(".btns button").forEach(b=>b.onclick=()=>{answers[i]=b.dataset.a==="1";render();const nx=document.getElementById("nx");if(nx)nx.focus()});
 const p=document.getElementById("prev");if(p)p.onclick=()=>move(-1);
 const nx=document.getElementById("nx");if(nx)nx.onclick=()=>last?finish():move(1);
}
function finish(){
 const n=order.length,s=score(),msg=s===n?"Sharp eyes. You are ready to defend the truth online.":s>=n-2?"Good instincts. A few more checks and nothing will slip by.":"Many people fall for these. Now you know what to look for.";
 app.innerHTML=`<section class="post end"><div class="bar"><i class="full"></i></div>
 <p class="meta">Your result</p><div class="score">${s} / ${n}</div><p class="verdict">${msg}</p>
 <h3>Be a modern propagandista</h3>
 <ul><li>Pause before you share. Ask who posted it and why.</li><li>Look for the original source, not a screenshot.</li><li>Search the claim on <a href="https://tsek.ph/" target="_blank" rel="noopener noreferrer">Tsek.ph</a> or <a href="https://verafiles.org/" target="_blank" rel="noopener noreferrer">Vera Files</a>.</li><li>Send the correction, with sources, to the person who shared it.</li></ul>
 <div class="nav"><button id="review">Review my answers</button><button class="next" id="again">Play again</button></div></section>`;
 document.getElementById("review").onclick=()=>{i=0;render();scrollUp()};
 document.getElementById("again").onclick=start;
 scrollUp();
}
const disc=document.getElementById("disc");
function showDisc(){if(disc&&typeof disc.showModal==="function"&&!disc.open)disc.showModal()}
if(disc){document.getElementById("disc-ok").onclick=()=>disc.close();disc.addEventListener("click",e=>{if(e.target===disc)disc.close()});
 const l=document.getElementById("show-disc");if(l)l.onclick=showDisc}
showDisc();
fetch("questions.json",{cache:"no-cache"}).then(r=>r.json()).then(d=>{Q=d.filter(valid);if(!Q.length)throw 0;home()}).catch(()=>{app.textContent="Could not load the questions. Please refresh."});
