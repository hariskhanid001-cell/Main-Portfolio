const M=Motion.motion,{useScroll,useTransform,useSpring,useMotionValue,useAnimationFrame,AnimatePresence,MotionConfig,useReducedMotion}=Motion;
const {useState,useRef,useEffect,useContext,createContext}=React;
const html=htm.bind(React.createElement),EASE=[.16,1,.3,1],NAME="PREMIUMGFX";
const PAL=[["#7c3aed","#ec4899","#f97316"],["#06b6d4","#3b82f6","#a855f7"],["#22c55e","#eab308","#ef4444"],["#f43f5e","#8b5cf6","#0ea5e9"],["#f59e0b","#ec4899","#6366f1"],["#14b8a6","#84cc16","#f43f5e"]];
const Cur=createContext(()=>{});
const useHv=l=>{const s=useContext(Cur);return{onMouseEnter:()=>s(l),onMouseLeave:()=>s(null)}};

const V={"doc1": "Documentaries-1", "doc2": "Documentaries-2", "doc3": "Documentaries-3", "brand1": "Brand-1", "mo1": "Motion-1", "mo2": "Motion-2", "mo3": "Motion-3", "s_a1": "Shorts-a1", "s_a2": "Shorts-a2", "s_a3": "Shorts-a3", "s_b1": "Shorts-b1", "s_b2": "Shorts-b2", "s_b3": "Shorts-b3"};
const B=n=>"videos/"+n+".mp4",TOP=[V.doc1,V.mo1,V.brand1,V.doc2,V.mo2,V.doc3],BOT=[V.s_a1,V.s_b1,V.s_a2,V.s_b2,V.s_a3,V.s_b3];
function Vid({s,auto,thumb}){const r=useRef(),rm=useReducedMotion();
useEffect(()=>{if(!auto||rm)return;const o=new IntersectionObserver(([e])=>{const v=r.current;if(!v)return;e.isIntersecting?v.play().catch(()=>{}):v.pause()},{threshold:.3});o.observe(r.current);return()=>o.disconnect()},[]);
return html`<video ref=${r} src=${B(s)+"#t=0.1"} muted loop playsInline preload="metadata" class="h-full w-full object-cover" onMouseEnter=${e=>{if(!thumb&&!auto)e.currentTarget.play().catch(()=>{})}} onMouseLeave=${e=>{if(!auto)e.currentTarget.pause()}}></video>`}

function Cursor({label}){const x=useMotionValue(-200),y=useMotionValue(-200),sx=useSpring(x,{stiffness:300,damping:28}),sy=useSpring(y,{stiffness:300,damping:28});
useEffect(()=>{const m=e=>{x.set(e.clientX+16);y.set(e.clientY+16)};addEventListener("mousemove",m);return()=>removeEventListener("mousemove",m)},[]);
return html`<${M.div} class="cur fixed left-0 top-0 z-[100] pointer-events-none rounded-full bg-white text-[#26262b] text-[11px] font-extrabold px-4 py-2 tracking-widest" style=${{x:sx,y:sy}} animate=${{scale:label?1:0,opacity:label?1:0}} transition=${{type:"spring",stiffness:300,damping:22}}>${label||"VIEW"}<//>`}

function Mag({as="a",children,cls,glow,...p}){const x=useMotionValue(0),y=useMotionValue(0),sx=useSpring(x,{stiffness:200,damping:15}),sy=useSpring(y,{stiffness:200,damping:15}),C=M[as];
return html`<${C} ...${p} class="${cls} ${glow?"glow":""}" style=${{...p.style,x:sx,y:sy}} whileHover=${{scale:1.06}} whileTap=${{scale:.94}}
onMouseMove=${e=>{const r=e.currentTarget.getBoundingClientRect();x.set((e.clientX-r.left-r.width/2)*.35);y.set((e.clientY-r.top-r.height/2)*.35)}} onMouseLeave=${()=>{x.set(0);y.set(0)}}>${children}<//>`}

function Words({t,d=0,v}){return t.split(" ").map((w,i)=>html`<span key=${i} class="inline-block overflow-hidden align-bottom pb-1 mr-[.25em]"><${M.span} class="inline-block" initial=${{y:"100%"}} ...${v?{whileInView:{y:0},viewport:{once:true}}:{animate:{y:0}}} transition=${{duration:1,ease:EASE,delay:d+i*.08}}>${w}<//></span>`)}

function Head({t,color="#fff"}){const r=useRef(),{scrollYProgress:p}=useScroll({target:r,offset:["start 0.9","start 0.4"]}),c=useTransform(p,[0,1],["inset(0 100% 0 0)","inset(0 0% 0 0)"]);
return html`<h2 ref=${r} class="d relative text-[16vw] md:text-[11vw]" style=${{color,"--c":color}}><span class="stroke block">${t}</span><${M.span} class="absolute inset-0 block" style=${{clipPath:c}} aria-hidden="true">${t}<//></h2>`}

function Nav(){return html`<nav class="fixed inset-x-0 top-0 z-50 flex items-center justify-between px-5 md:px-10 pb-4 text-white mix-blend-difference" style=${{paddingTop:"calc(env(safe-area-inset-top,0px) + 16px)"}}>
<span class="d text-xl">PGFX</span><div class="flex gap-4 md:gap-10">${["ABOUT","CLIENTS","PROJECTS","CONTACT"].map(l=>html`<a key=${l} href=${"#"+l.toLowerCase()} class="group relative text-[10px] md:text-xs font-extrabold tracking-widest">${l}<span class="absolute left-0 -bottom-1 h-0.5 w-full origin-left scale-x-0 bg-current transition-transform duration-300 group-hover:scale-x-100"></span></a>`)}</div></nav>`}

function Hero(){const rx=useMotionValue(0),ry=useMotionValue(0),sx=useSpring(rx,{stiffness:100,damping:15}),sy=useSpring(ry,{stiffness:100,damping:15});
useEffect(()=>{const m=e=>{ry.set((e.clientX/innerWidth-.5)*40);rx.set(-(e.clientY/innerHeight-.5)*40)};addEventListener("mousemove",m);return()=>removeEventListener("mousemove",m)},[]);
return html`<section class="min-h-screen flex flex-col justify-center px-5 md:px-10 pt-28 pb-12">
<h1 class="d text-[11.5vw] md:text-[12vw]"><div><${Words} t="HI, I'M"/></div><div><${Words} t=${NAME} d=${.25}/></div></h1>
<div class="mt-10 flex flex-col md:flex-row items-center justify-between gap-10">
<${M.p} class="max-w-[240px] text-xs font-extrabold leading-relaxed tracking-widest" initial=${{opacity:0,y:24}} animate=${{opacity:1,y:0}} transition=${{delay:1,duration:1,ease:EASE}}>VIDEO EDITOR & MOTION STORYTELLER. CUTTING FILMS, ADS AND CREATOR CONTENT THAT HOLD ATTENTION.<//>
<div style=${{perspective:800}}><${M.div} initial=${{scale:0}} animate=${{scale:1}} transition=${{type:"spring",stiffness:120,damping:14,delay:.6}} style=${{rotateX:sx,rotateY:sy}}>
<${M.div} animate=${{y:[-8,8,-8]}} transition=${{duration:4,repeat:Infinity,ease:"easeInOut"}} class="grid h-44 w-44 md:h-60 md:w-60 place-items-center rounded-[2rem] border-4 border-white text-6xl" style=${{background:"conic-gradient(from 200deg,#7c3aed,#ec4899,#f97316,#7c3aed)",boxShadow:"10px 10px 0 #A855F7"}}><span class="d text-white">▶</span><//><//></div>
<${Mag} href="#contact" glow cls="rounded-full px-8 py-4 text-xs font-extrabold tracking-widest" style=${{background:"linear-gradient(90deg,#A855F7,#ec4899)"}}>CONTACT ME<//></div></section>`}

const CL=["NORTHWIND","PULSE","KINOKO","ORBITAL","HALFTONE","VELVET"];
function Row({dir,list}){const x=useMotionValue(0),ref=useRef(),sp=useRef(1),tg=useRef(1),rm=useReducedMotion(),hv=useHv("PLAY REEL");
useAnimationFrame((t,dt)=>{sp.current+=(tg.current-sp.current)*Math.min(1,dt/200);if(rm||!ref.current)return;const w=ref.current.scrollWidth/2;let v=x.get()+dir*.06*dt*sp.current;if(v<=-w)v+=w;if(v>0)v-=w;x.set(v)});
return html`<div class="overflow-hidden py-3" onMouseEnter=${()=>tg.current=.12} onMouseLeave=${()=>tg.current=1}>
<${M.div} ref=${ref} class="flex w-max" style=${{x}}>${[...list,...list].map((s,k)=>html`<${M.div} key=${k} ...${hv} whileHover=${{scale:1.04,boxShadow:"0 0 0 2px #A855F7,0 0 36px 4px rgba(168,85,247,.6)"}} class="mr-4 aspect-video w-[240px] md:w-[320px] shrink-0 overflow-hidden rounded-2xl"><${Vid} s=${s}/><//>`)}<//></div>`}

function Clients(){return html`<section id="clients" class="py-20">
<${M.div} class="flex flex-wrap justify-center gap-x-10 gap-y-4 px-5 mb-14" initial="h" whileInView="s" viewport=${{once:true}} variants=${{s:{transition:{staggerChildren:.08}}}}>
${CL.map(c=>html`<${M.span} key=${c} class="d text-2xl brightness-75 transition hover:brightness-150" variants=${{h:{opacity:0,y:16},s:{opacity:1,y:0}}}>${c}<//>`)}<//>
<${Row} dir=${-1} list=${TOP}/><${Row} dir=${1} list=${BOT}/></section>`}

const WORDS="I edit for people who refuse to be skipped. Every cut is built around rhythm, tension and a payoff, from the first frame hook to the last beat of sound design. Fast, clean and a little bit loud.".split(" ");
function Word({w,i,p}){const n=WORDS.length,o=useTransform(p,[i/n*.8,i/n*.8+.15],[.2,1]);return html`<${M.span} style=${{opacity:o}} class="inline-block mr-[.28em]">${w}<//>`}
function Fl({p,off,r,cls,children}){const y=useTransform(p,[0,1],[off,-off]),rot=useTransform(p,[0,1],[-r,r]);
return html`<${M.div} style=${{y,rotate:rot}} class="absolute ${cls}"><${M.div} animate=${{y:[-10,10,-10]}} transition=${{duration:5+off/60,repeat:Infinity,ease:"easeInOut"}}>${children}<//><//>`}
function About(){const s=useRef(),q=useRef(),{scrollYProgress:p}=useScroll({target:s,offset:["start end","end start"]}),{scrollYProgress:q2}=useScroll({target:q,offset:["start 0.8","end 0.45"]});
return html`<section id="about" ref=${s} class="relative overflow-hidden px-5 md:px-10 py-28 md:py-40"><${Head} t="About me"/>
<p ref=${q} class="mx-auto mt-20 max-w-4xl text-center text-2xl md:text-5xl font-extrabold leading-tight">${WORDS.map((w,i)=>html`<${Word} key=${i} w=${w} i=${i} p=${q2}/>`)}</p>
<${Fl} p=${p} off=${160} r=${40} cls="top-[14%] right-[6%]"><div class="h-16 w-16 md:h-24 md:w-24 rounded-full" style=${{background:"radial-gradient(circle at 30% 30%,#fff,#A855F7 40%,#3b0764)"}}></div><//>
<${Fl} p=${p} off=${240} r=${25} cls="top-[42%] left-[3%]"><div class="grid h-16 w-16 md:h-24 md:w-24 place-items-center rounded-2xl border-2 border-white text-4xl md:text-6xl" style=${{background:"linear-gradient(135deg,#ec4899,#f97316)"}}>🎬</div><//>
<${Fl} p=${p} off=${120} r=${90} cls="bottom-[8%] right-[10%]"><span class="text-6xl md:text-8xl text-yellow-300" style=${{filter:"drop-shadow(5px 5px 0 #A855F7)"}}>★</span><//>
<${Fl} p=${p} off=${200} r=${-30} cls="bottom-[22%] left-[12%]"><div class="grid h-14 w-10 md:h-20 md:w-14 place-items-center rounded-lg bg-cyan-400 text-xl text-[#26262b] font-extrabold" style=${{boxShadow:"4px 4px 0 #fff"}}>▼</div><//></section>`}

const SV=[["Short-form edits",V.s_b3],["Commercials & brand films",V.brand1],["Motion graphics",V.mo2],["Fun Documentaries",V.doc2]];
function Services(){const[h,setH]=useState(-1),x=useMotionValue(0),y=useMotionValue(0),sx=useSpring(x,{stiffness:260,damping:26}),sy=useSpring(y,{stiffness:260,damping:26});
return html`<section id="services" class="relative px-5 md:px-10 py-28 text-[#26262b]" style=${{background:"#F4F4F6"}} onMouseMove=${e=>{x.set(e.clientX+24);y.set(e.clientY-60)}} onMouseLeave=${()=>setH(-1)}><${Head} t="Services" color="#26262b"/>
<div class="mt-16">${SV.map((s,i)=>html`<${M.div} key=${i} whileHover="h" class="relative cursor-pointer" onMouseEnter=${()=>setH(i)}>
<${M.div} class="h-px origin-left bg-[#26262b]" initial=${{scaleX:0}} whileInView=${{scaleX:1}} viewport=${{once:true}} transition=${{duration:1.1,ease:EASE,delay:i*.08}}/>
<div class="flex items-center gap-6 py-7 md:py-9"><${M.span} class="d text-xl md:text-3xl" variants=${{h:{color:"#A855F7"}}}>0${i+1}<//><${M.h3} class="d text-2xl md:text-5xl" variants=${{h:{x:16}}} transition=${{duration:.4,ease:EASE}}>${s[0]}<//></div><//>`)}
<div class="h-px bg-[#26262b]"></div></div>
<${M.div} class="pointer-events-none fixed left-0 top-0 z-40 hidden md:block h-28 w-48 overflow-hidden rounded-xl border-2 border-[#26262b]" style=${{x:sx,y:sy}} animate=${{opacity:h>=0?1:0,scale:h>=0?1:.6}}><${Vid} key=${h} s=${SV[Math.max(h,0)][1]} auto/><//></section>`}

const PR=[["Roblox","Roblox Documentaries",[V.doc1,V.doc2,V.doc3]],["Brand Ads","SaaS Commercials",[V.brand1,V.mo1,V.mo2]],["Shorts","Trending Shorts",[V.s_b1,V.s_a1,V.s_b2]]];
function Card({i,p,x,open}){const s=useTransform(p,[i/3,1],i<2?[1,.94]:[1,1]),dim=useTransform(p,[i/3,1],i<2?[0,.55]:[0,0]),hv=useHv("VIEW");
return html`<${M.div} class="sticky mb-[12vh] overflow-hidden rounded-3xl border border-white/15 bg-[#202024] p-4 md:p-8" style=${{top:90+i*30,scale:s,transformOrigin:"top center"}}>
<div class="mb-5 flex items-center justify-between gap-4"><div class="flex items-baseline gap-4"><span class="d text-3xl md:text-5xl" style=${{color:"#A855F7"}}>0${i+1}</span><div><p class="text-xs font-extrabold tracking-widest opacity-60">${x[0]}</p><h3 class="text-lg md:text-2xl font-extrabold">${x[1]}</h3></div></div>
<${Mag} as="button" cls="shrink-0 rounded-full bg-white px-5 py-3 text-[11px] font-extrabold tracking-widest text-[#26262b]" onClick=${()=>open(x,0)}>WATCH EDIT<//></div>
<div class="grid gap-3 md:grid-cols-3"><div class="cursor-pointer overflow-hidden rounded-2xl md:col-span-2 aspect-video" onClick=${()=>open(x,0)} ...${hv}><${M.div} class="h-full" whileHover=${{scale:1.03}} transition=${{duration:.5,ease:EASE}}><${Vid} s=${x[2][0]} auto/><//></div>
<div class="grid grid-cols-2 gap-3 md:grid-cols-1">${[1,2].map(k=>html`<div key=${k} class="cursor-pointer overflow-hidden rounded-2xl aspect-video" onClick=${()=>open(x,k)} ...${hv}><${M.div} class="h-full" whileHover=${{scale:1.03}} transition=${{duration:.5,ease:EASE}}><${Vid} s=${x[2][k]} auto/><//></div>`)}</div></div>
<${M.div} class="pointer-events-none absolute inset-0 bg-[#26262b]" style=${{opacity:dim}}/><//>`}
function Projects({open}){const r=useRef(),{scrollYProgress:p}=useScroll({target:r,offset:["start start","end end"]});
return html`<section id="projects" class="px-5 md:px-10 py-28"><${Head} t="Projects"/><div ref=${r} class="mt-14">${PR.map((x,i)=>html`<${Card} key=${i} i=${i} p=${p} x=${x} open=${open}/>`)}</div></section>`}

function Modal({v,close}){const[k,setK]=useState(0);
useEffect(()=>{if(v)setK(v.k)},[v]);
useEffect(()=>{const e=ev=>ev.key==="Escape"&&close();addEventListener("keydown",e);return()=>removeEventListener("keydown",e)},[]);
return html`<${AnimatePresence}>${v&&html`<${M.div} key="m" class="fixed inset-0 z-[90] grid place-items-center bg-[#161618]/70 p-4 backdrop-blur-xl" initial=${{opacity:0}} animate=${{opacity:1}} exit=${{opacity:0}} onClick=${close}>
<${M.div} class="w-full max-w-4xl overflow-hidden rounded-3xl border border-white/20 bg-[#202024]" initial=${{scale:.9,opacity:0,y:30}} animate=${{scale:1,opacity:1,y:0}} exit=${{scale:.92,opacity:0}} transition=${{duration:.5,ease:EASE}} onClick=${e=>e.stopPropagation()}>
<video key=${k} src=${B(v.x[2][k])} controls autoPlay playsInline class="max-h-[70vh] w-full bg-[#161618] object-contain"></video>
<div class="flex items-center gap-3 p-4"><div class="flex flex-1 gap-2 overflow-x-auto">${v.x[2].map((c,j)=>html`<button key=${j} aria-label=${"Clip "+(j+1)} class="h-12 w-20 shrink-0 overflow-hidden rounded-lg border-2 ${j===k?"border-[#A855F7]":"border-white/20"}" onClick=${()=>setK(j)}><${Vid} s=${c} thumb/></button>`)}</div>
<span class="hidden text-xs font-extrabold opacity-70 md:block">${v.x[1]}</span><button class="rounded-full border border-white/40 px-4 py-2 text-xs font-extrabold" onClick=${close}>CLOSE</button></div><//><//>`}<//>`}

const TS=[["Maya L.","Founder, Pulse","Turned raw footage into our best-performing ad of the year."],["Tom R.","Creator, 2M subs","Retention jumped 30% after the first edit. Unreal."],["Ines K.","Producer, Kinoko","Fast, sharp and always ahead of the deadline."],["Dev P.","CMO, Orbital","The launch recap felt like a movie trailer. We loved it."],["Sara W.","Brand lead, Halftone","Understood the brief in one call. Zero revisions."],["Jon B.","Director","Sound and cut working together. Rare talent."]];
function Testi(){return html`<section class="px-5 md:px-10 py-28"><h2 class="d text-5xl md:text-8xl">What Clients <br/>Are Saying <${M.span} class="inline-block" initial=${{scale:0,rotate:0}} whileInView=${{scale:1,rotate:[0,-18,18,-10,0]}} viewport=${{once:true}} transition=${{type:"spring",stiffness:150,damping:10,duration:1}}>😍<//></h2>
<div class="mt-14 grid gap-4 md:grid-cols-3">${TS.map((t,i)=>html`<${M.figure} key=${i} class="m-0 rounded-3xl border border-white/15 p-6" initial=${{opacity:0,y:60}} whileInView=${{opacity:1,y:0}} viewport=${{once:true}} transition=${{duration:.9,ease:EASE,delay:(i%3)*.1}} whileHover=${{y:-6,borderColor:"#A855F7",boxShadow:"0 0 30px rgba(168,85,247,.35)"}}>
<blockquote class="m-0 text-lg font-semibold leading-snug">“${t[2]}”</blockquote><figcaption class="mt-6 text-sm"><b>${t[0]}</b><br/><span class="opacity-60">${t[1]}</span></figcaption><//>`)}</div></section>`}

function Field({l,type="text",area}){const I=area?"textarea":"input";return html`<label class="group relative block"><span class="text-xs font-extrabold tracking-widest opacity-60">${l}</span><${I} type=${type} rows=${area?3:undefined} class="block w-full border-0 border-b border-[#26262b]/30 bg-transparent py-3 text-lg outline-none"/><span class="absolute bottom-0 left-0 h-[3px] w-full origin-center scale-x-0 bg-[#A855F7] transition-transform duration-500 group-focus-within:scale-x-100"></span></label>`}
const FC=["#A855F7","#ec4899","#f97316","#facc15","#22c55e","#06b6d4","#3b82f6","#A855F7","#ec4899","#f97316"];
function Contact(){const[sent,setSent]=useState(false);
return html`<section id="contact" class="px-5 md:px-10 pt-28 text-[#26262b]" style=${{background:"#F4F4F6"}}>
<div class="grid gap-14 md:grid-cols-2"><h2 class="d text-[13vw] md:text-[7vw]"><${Words} t="LET'S GET IN TOUCH" v/></h2>
<div class="space-y-8"><${Field} l="NAME"/><${Field} l="EMAIL" type="email"/><${Field} l="PROJECT" area/>
<${M.button} type="button" class="rounded-full bg-[#26262b] px-10 py-4 text-xs font-extrabold tracking-widest text-white" whileTap=${{scale:.88}} whileHover=${{scale:1.05}} transition=${{type:"spring",stiffness:400,damping:12}} onClick=${()=>setSent(true)}>${sent?"SENT — THANKS!":"SEND"}<//></div></div>
<${M.footer} class="mt-24 overflow-hidden rounded-t-[2rem] bg-[#202024] px-6 pt-10 text-white md:px-12" initial=${{y:100,opacity:0}} whileInView=${{y:0,opacity:1}} viewport=${{once:true,amount:.2}} transition=${{duration:1.1,ease:EASE}}>
<div class="flex flex-wrap justify-between gap-4 text-xs font-extrabold tracking-widest"><a href="mailto:hariskhan.id001@gmail.com" class="underline underline-offset-4 transition hover:text-[#A855F7]">hariskhan.id001@gmail.com</a><span>© 2026 PREMIUMGFX</span></div>
<div class="d mt-10 flex justify-between text-[11vw] leading-[.8] pb-2" aria-label="PREMIUMGFX">${"PREMIUMGFX".split("").map((c,i)=>html`<${M.span} key=${i} aria-hidden="true" style=${{color:FC[i]}} initial=${{y:60,opacity:0}} whileInView=${{y:0,opacity:1}} viewport=${{once:true}} transition=${{duration:.8,ease:EASE,delay:i*.06}}>${c}<//>`)}</div><//></section>`}

function App(){const[cur,setCur]=useState(null),[v,setV]=useState(null);
return html`<${MotionConfig} reducedMotion="user"><${Cur.Provider} value=${setCur}><${Cursor} label=${cur}/><${Nav}/><main><${Hero}/><${Clients}/><${About}/><${Services}/><${Projects} open=${(x,k)=>setV({x,k})}/><${Testi}/><${Contact}/></main><${Modal} v=${v} close=${()=>setV(null)}/><//><//>`}
ReactDOM.createRoot(document.getElementById("root")).render(html`<${App}/>`);
