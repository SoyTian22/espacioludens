// ESPACIO LUDENS — MASTER PLATFORM v5
// Registro · Galaxia · Roadmap · Chatbot IA · 16 Tests · 5 Cuestionarios
// Trabajo de Cristian Montiel — cristianmontiel2013@gmail.com
import { useState, useEffect, useRef, useCallback } from "react";
import { ArrowRight, ArrowLeft, Check, Star, Briefcase, TestTube, Megaphone, Settings, Flag, Download, Copy, Mail, X, ChevronRight, Sparkles, Zap, Globe, MessageCircle, Calendar, Search, BarChart2, Users, TrendingUp, Send, Bot, Layers, Lock, BookOpen, Map } from "lucide-react";

const FONT="https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=Plus+Jakarta+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&family=JetBrains+Mono:wght@400;500&display=swap";
const CSS=`
@import url('${FONT}');
*{box-sizing:border-box;margin:0;padding:0}html,body{height:100%;overflow-x:hidden}
::-webkit-scrollbar{width:4px}::-webkit-scrollbar-thumb{background:rgba(74,224,96,.3);border-radius:2px}
@keyframes fadeUp{from{opacity:0;transform:translateY(28px)}to{opacity:1;transform:translateY(0)}}
@keyframes fadeIn{from{opacity:0}to{opacity:1}}
@keyframes scaleIn{from{opacity:0;transform:scale(0.88)}to{opacity:1;transform:scale(1)}}
@keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
@keyframes ripple{from{transform:translate(-50%,-50%) scale(0);opacity:.7}to{transform:translate(-50%,-50%) scale(5);opacity:0}}
@keyframes gradShift{0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:0% 50%}}
@keyframes blink{0%,100%{opacity:1}50%{opacity:0}}
@keyframes aurora{0%,100%{transform:translate(0,0) scale(1)}50%{transform:translate(40px,-30px) scale(1.08)}}
@keyframes notifIn{from{transform:translateY(20px);opacity:0}to{transform:translateY(0);opacity:1}}
@keyframes spinSlow{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
@keyframes pulseDot{0%,100%{transform:scale(1);opacity:.7}50%{transform:scale(1.4);opacity:1}}
@keyframes slideChat{from{opacity:0;transform:translateY(20px) scale(.95)}to{opacity:1;transform:translateY(0) scale(1)}}
@keyframes welcomeText{0%{opacity:0;letter-spacing:0.5em;transform:scale(.8)}100%{opacity:1;letter-spacing:-0.02em;transform:scale(1)}}
@keyframes galaxySpin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
`;
const D={bg:"#04040A",bg2:"#080812",s1:"rgba(255,255,255,.034)",s2:"rgba(255,255,255,.06)",b1:"rgba(255,255,255,.07)",b2:"rgba(255,255,255,.14)",g:"#4AE060",gl:"#7CFF98",gd:"#2DB845",gxl:"rgba(74,224,96,.12)",o:"#FF6B35",ol:"#FF9060",oxl:"rgba(255,107,53,.12)",v:"#A78BFA",vl:"#C4B5FD",vxl:"rgba(167,139,250,.12)",b:"#60A5FA",bxl:"rgba(96,165,250,.12)",t:"#F5F2EE",t2:"#9A9590",t3:"#555",fD:"'Syne',system-ui,sans-serif",fB:"'Plus Jakarta Sans',system-ui,sans-serif",fM:"'JetBrains Mono',monospace"};
const CRISTIAN_EMAIL="cristianmontiel2013@gmail.com";
const WEB3FORMS_KEY="";
const AUTO_APPROVE=true;
const MAGUI={name:"Mag. Lic. Psic. Magdalena Pereira Layerle",shortName:"Magui",title:"Psicóloga Forense · Perito Judicial",email:"espacioludens@gmail.com",tel:"+598 99 994 668",city:"Montevideo, Uruguay",exp:20,pricePer:2850,priceSession:2872,fbFollowers:811,deg1:"Licenciatura en Psicología — UdelaR",deg2:"Maestría en Psicología Forense",areas:["Psicología Forense","Crítica de Informes Periciales","Clínica Psicológica","Formación y Academia","Evaluación Vocacional"],tests:16};
const CHATBOT_SYSTEM=`Sos el asistente de la plataforma Espacio Ludens. Ayudás a Magdalena Pereira Layerle, psicóloga forense de Montevideo, Uruguay. Respondés en español rioplatense, de forma clara y amable. La plataforma tiene: Dashboard (panel general), Sitio Web (preview + lanzamiento), LinkedIn (perfil + posts), WhatsApp (setup + mensajes automáticos), Agenda (Calendly + Mercado Pago), SEO, Tests Periciales (16 módulos), Cuestionarios (5 formularios) y Mi Reporte. Si no sabés algo específico decí que puede contactar a Cristian en ${CRISTIAN_EMAIL}. Siempre indicá en qué sección encontrar lo que busca.`;

function Aurora({color=D.g}){return <div style={{position:"fixed",inset:0,pointerEvents:"none",overflow:"hidden",zIndex:0}}><div style={{position:"absolute",width:"70vw",height:"70vw",maxWidth:"600px",maxHeight:"600px",borderRadius:"50%",background:`radial-gradient(circle,${color}0D,transparent 65%)`,filter:"blur(60px)",top:"-20%",left:"-10%",animation:"aurora 22s ease-in-out infinite"}}/><div style={{position:"absolute",width:"50vw",height:"50vw",maxWidth:"450px",maxHeight:"450px",borderRadius:"50%",background:`radial-gradient(circle,${D.o}09,transparent 65%)`,filter:"blur(70px)",bottom:"-15%",right:"-5%",animation:"aurora 28s 5s ease-in-out infinite"}}/><div style={{position:"absolute",inset:0,backgroundImage:`radial-gradient(circle,rgba(255,255,255,.03) 1px,transparent 1px)`,backgroundSize:"30px 30px",opacity:.4}}/></div>;}

function Btn({children,onClick,v="primary",sz="md",color=D.g,disabled=false,style={},full=false}){
  const ref=useRef(null);const[h,setH]=useState(false);const[p,setP]=useState(false);const[mag,setMag]=useState({x:0,y:0});const[rips,setRips]=useState([]);
  const onMM=e=>{if(!ref.current)return;const r=ref.current.getBoundingClientRect();const dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2);if(Math.sqrt(dx*dx+dy*dy)<80)setMag({x:dx*.28,y:dy*.28});};
  const addR=e=>{const r=ref.current.getBoundingClientRect();const id=Date.now();setRips(x=>[...x,{id,x:e.clientX-r.left,y:e.clientY-r.top}]);setTimeout(()=>setRips(x=>x.filter(r=>r.id!==id)),700);};
  const S={sm:{p:"8px 16px",fs:"13px",br:"9px"},md:{p:"12px 24px",fs:"14.5px",br:"12px"},lg:{p:"15px 34px",fs:"16px",br:"13px"},xl:{p:"19px 44px",fs:"18px",br:"16px"}};
  const V={primary:{background:`linear-gradient(135deg,${color}dd,${color})`,color:"#000",fontWeight:700,boxShadow:h?`0 0 0 1.5px ${color},0 8px 30px ${color}45,inset 0 1px 0 rgba(255,255,255,.2)`:`0 0 0 1px ${color}55,0 4px 18px ${color}28`},secondary:{background:D.s2,color:D.t,border:`1px solid ${h?D.b2:D.b1}`,boxShadow:h?"0 8px 24px rgba(0,0,0,.3)":"none"},ghost:{background:"transparent",color:D.t2,border:`1px solid ${h?D.b2:D.b1}`},glow:{background:`${color}16`,color,border:`1px solid ${color}${h?"70":"30"}`,boxShadow:h?`0 0 0 1px ${color}55,0 0 36px ${color}18`:"none"}};
  return <button ref={ref} disabled={disabled} onMouseMove={onMM} onMouseEnter={()=>setH(true)} onMouseLeave={()=>{setH(false);setP(false);setMag({x:0,y:0});}} onMouseDown={e=>{setP(true);addR(e);}} onMouseUp={()=>setP(false)} onClick={onClick} style={{position:"relative",overflow:"hidden",border:"none",cursor:disabled?"not-allowed":"pointer",fontFamily:D.fB,letterSpacing:"-.01em",opacity:disabled?.4:1,display:"inline-flex",alignItems:"center",gap:"7px",width:full?"100%":undefined,justifyContent:full?"center":undefined,...S[sz],...V[v],transform:`translate(${mag.x}px,${mag.y}px) scale(${p?.96:h?1.04:1})`,transition:"transform .28s cubic-bezier(.34,1.56,.64,1),box-shadow .25s",fontSize:S[sz].fs,padding:S[sz].p,borderRadius:S[sz].br,...style}}>
    {rips.map(r=><span key={r.id} style={{position:"absolute",left:r.x,top:r.y,width:"8px",height:"8px",borderRadius:"50%",background:"rgba(255,255,255,.5)",animation:"ripple .65s ease-out forwards",pointerEvents:"none"}}/>)}
    <span style={{position:"relative",zIndex:1,display:"flex",alignItems:"center",gap:"7px"}}>{children}</span>
  </button>;
}

function Card({children,style={},accent=null,tilt=false,onClick}){
  const ref=useRef(null);const[h,setH]=useState(false);const[t,setT]=useState({x:0,y:0,s:.5});
  const onMM=e=>{if(!tilt||!ref.current)return;const r=ref.current.getBoundingClientRect();const dx=(e.clientX-(r.left+r.width/2))/(r.width/2),dy=(e.clientY-(r.top+r.height/2))/(r.height/2);setT({x:-dy*7,y:dx*7,s:(dx+1)/2});};
  return <div ref={ref} onClick={onClick} onMouseMove={onMM} onMouseEnter={()=>setH(true)} onMouseLeave={()=>{setH(false);setT({x:0,y:0,s:.5});}}>
    <div style={{position:"relative",overflow:"hidden",background:h&&onClick?D.s2:D.s1,border:`1px solid ${h&&onClick?(accent?`${accent}45`:D.b2):D.b1}`,borderRadius:"18px",backdropFilter:"blur(20px)",transform:tilt?`perspective(900px) rotateX(${t.x}deg) rotateY(${t.y}deg) translateZ(${h?8:0}px)`:onClick&&h?"translateY(-3px)":"none",boxShadow:h&&onClick?(accent?`0 0 0 1px ${accent}35,0 24px 60px rgba(0,0,0,.5),0 0 60px ${accent}0F`:`0 0 0 1px ${D.b2},0 24px 60px rgba(0,0,0,.4)`):"0 2px 16px rgba(0,0,0,.25)",cursor:onClick?"pointer":"default",transition:"all .3s cubic-bezier(.16,1,.3,1)",...style}}>
      {tilt&&h&&<div style={{position:"absolute",inset:0,background:`radial-gradient(ellipse 55% 45% at ${t.s*100}% 35%,rgba(255,255,255,.07),transparent)`,pointerEvents:"none",borderRadius:"inherit"}}/>}
      {accent&&h&&<div style={{position:"absolute",top:0,left:"10%",right:"10%",height:"1px",background:`linear-gradient(90deg,transparent,${accent}bb,transparent)`}}/>}
      {accent&&<div style={{position:"absolute",inset:0,background:`radial-gradient(ellipse at 50% 0%,${accent}06,transparent 55%)`,pointerEvents:"none",borderRadius:"inherit"}}/>}
      {children}
    </div>
  </div>;
}

function Ring({pct,color,size=48}){const r=20,c=2*Math.PI*r,off=c*(1-pct/100);return <svg width={size} height={size} viewBox="0 0 44 44" style={{transform:"rotate(-90deg)"}}><circle cx="22" cy="22" r={r} fill="none" stroke="rgba(255,255,255,.07)" strokeWidth="2.5"/><circle cx="22" cy="22" r={r} fill="none" stroke={color} strokeWidth="2.5" strokeDasharray={c} strokeDashoffset={off} strokeLinecap="round" style={{transition:"stroke-dashoffset .8s cubic-bezier(.16,1,.3,1)",filter:`drop-shadow(0 0 4px ${color})`}}/></svg>;}
function Tag({children,color=D.g}){return <span style={{display:"inline-flex",alignItems:"center",padding:"3px 10px",borderRadius:"20px",background:`${color}16`,color,border:`1px solid ${color}28`,fontSize:"12px",fontWeight:600,fontFamily:D.fM,letterSpacing:".02em"}}>{children}</span>;}

function RegisterGate({onComplete}){
  const[name,setName]=useState("");const[email,setEmail]=useState("");const[prof,setProf]=useState("");const[terms,setTerms]=useState(false);const[loading,setLoading]=useState(false);const[chars,setChars]=useState(0);
  const title="Plataforma Espacio Ludens";
  useEffect(()=>{const t=setInterval(()=>setChars(c=>c<title.length?c+1:c),50);return()=>clearInterval(t);},[]);
  const submit=async()=>{
    if(!name.trim()||!email.trim()||!terms)return;setLoading(true);
    const msg=`NUEVO REGISTRO\nNombre: ${name}\nEmail: ${email}\nProfesión: ${prof||"No especificado"}\nFecha: ${new Date().toLocaleString("es-UY")}`;
    if(WEB3FORMS_KEY){try{await fetch("https://api.web3forms.com/submit",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({access_key:WEB3FORMS_KEY,subject:`Nuevo registro Espacio Ludens: ${name}`,from_name:name,email,message:msg})});}catch(e){}}
    localStorage.setItem("el_user",JSON.stringify({name,email,prof,registeredAt:new Date().toISOString()}));
    if(AUTO_APPROVE){setTimeout(()=>onComplete({name,email}),2200);}
  };
  return <div style={{minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",padding:"32px",background:D.bg}}>
    <Aurora/>
    <div style={{maxWidth:"480px",width:"100%",position:"relative",zIndex:1,animation:"fadeUp .6s both"}}>
      <div style={{textAlign:"center",marginBottom:"36px"}}>
        <div style={{width:"80px",height:"80px",borderRadius:"24px",background:`linear-gradient(135deg,${D.gxl},${D.oxl})`,border:`1px solid rgba(74,224,96,.2)`,display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 18px",boxShadow:`0 0 80px rgba(74,224,96,.12)`,animation:"float 4s ease-in-out infinite"}}>
          <svg width="44" height="44" viewBox="0 0 40 40" fill="none"><path d="M 4 31 C 12 6, 28 6, 36 31" stroke={D.g} strokeWidth="1.5" strokeLinecap="round"/><circle cx="20" cy="25" r="3.5" fill={D.o}/></svg>
        </div>
        <span style={{fontFamily:D.fM,fontSize:"11px",letterSpacing:".28em",textTransform:"lowercase",color:D.gl,display:"block",marginBottom:"10px"}}>espacio ludens · plataforma profesional</span>
        <h1 style={{fontFamily:D.fD,fontSize:"30px",fontWeight:800,letterSpacing:"-.03em",background:`linear-gradient(135deg,${D.t},${D.gl} 50%,${D.ol})`,WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>
          {title.substring(0,chars)}<span style={{animation:"blink .7s infinite",fontFamily:D.fM,WebkitTextFillColor:D.gl}}>|</span>
        </h1>
      </div>
      <Card accent={D.g} style={{padding:"30px"}}>
        <div style={{fontFamily:D.fM,fontSize:"10.5px",letterSpacing:".2em",textTransform:"lowercase",color:D.gl,marginBottom:"18px"}}>🔒 acceso seguro · completá para continuar</div>
        <div style={{display:"flex",flexDirection:"column",gap:"12px",marginBottom:"16px"}}>
          {[["Tu nombre completo","text",name,setName,"Magdalena Pereira..."],["Tu email profesional","email",email,setEmail,"espacioludens@gmail.com"],["Rol o profesión","text",prof,setProf,"Psicóloga Forense"]].map(([lbl,type,val,setter,ph])=>(
            <div key={lbl}>
              <label style={{display:"block",fontFamily:D.fM,fontSize:"10px",letterSpacing:".12em",color:D.t3,marginBottom:"5px",textTransform:"lowercase"}}>{lbl}</label>
              <input type={type} value={val} onChange={e=>setter(e.target.value)} placeholder={ph} style={{width:"100%",padding:"11px 15px",background:D.s2,border:`1.5px solid ${D.b1}`,borderRadius:"10px",color:D.t,fontFamily:D.fB,fontSize:"15px",outline:"none",transition:"border-color .2s"}} onFocus={e=>{e.target.style.borderColor=D.g;}} onBlur={e=>{e.target.style.borderColor=D.b1;}}/>
            </div>
          ))}
        </div>
        <label style={{display:"flex",gap:"10px",alignItems:"flex-start",marginBottom:"18px",cursor:"pointer"}}>
          <div onClick={()=>setTerms(!terms)} style={{width:"20px",height:"20px",borderRadius:"6px",border:`1.5px solid ${terms?D.g:D.b2}`,background:terms?D.g:"transparent",flexShrink:0,marginTop:"1px",display:"flex",alignItems:"center",justifyContent:"center",transition:"all .2s"}}>{terms&&<Check size={12} color="#000" strokeWidth={3}/>}</div>
          <span style={{fontSize:"13px",color:D.t2,lineHeight:1.5}}>Acepto que mis datos de perfil se usen para personalizar el sistema. Entiendo que los datos de pacientes nunca se comparten.</span>
        </label>
        <Btn onClick={submit} disabled={loading||!name||!email||!terms} full color={D.g} sz="lg">
          {loading?<><div style={{width:"16px",height:"16px",borderRadius:"50%",border:`2px solid rgba(0,0,0,.2)`,borderTop:"2px solid #000",animation:"spinSlow .7s linear infinite"}}/>Procesando...</>:<><Lock size={15}/>Acceder a la plataforma</>}
        </Btn>
        {loading&&<div style={{marginTop:"14px",padding:"12px",background:D.gxl,border:`1px solid ${D.g}30`,borderRadius:"10px",fontSize:"13px",color:D.gl,textAlign:"center"}}>✓ Cristian recibió tu solicitud. Preparando tu espacio...</div>}
      </Card>
    </div>
  </div>;
}

function WelcomeAnim({user,onComplete}){
  const[ph,setPh]=useState(0);
  useEffect(()=>{const t1=setTimeout(()=>setPh(1),400);const t2=setTimeout(()=>setPh(2),1600);const t3=setTimeout(()=>setPh(3),2800);const t4=setTimeout(()=>onComplete(),4200);return()=>{clearTimeout(t1);clearTimeout(t2);clearTimeout(t3);clearTimeout(t4);};},[]);
  return <div style={{minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",background:D.bg,overflow:"hidden",position:"relative"}}>
    <Aurora color={D.g}/>
    {Array(50).fill(0).map((_,i)=><div key={i} style={{position:"fixed",width:Math.random()*3+1+"px",height:Math.random()*3+1+"px",borderRadius:"50%",background:i%3===0?D.g:i%3===1?D.o:D.v,left:Math.random()*100+"%",top:Math.random()*100+"%",opacity:Math.random()*.6+.1,animation:`pulseDot ${2+Math.random()*3}s ${Math.random()*2}s ease-in-out infinite`}}/>)}
    <div style={{textAlign:"center",position:"relative",zIndex:1}}>
      {ph>=1&&<div style={{animation:"scaleIn .6s cubic-bezier(.34,1.56,.64,1) both"}}><div style={{width:"100px",height:"100px",borderRadius:"28px",background:`linear-gradient(135deg,${D.gxl},${D.oxl})`,border:`1px solid rgba(74,224,96,.25)`,display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 30px",boxShadow:`0 0 0 1px rgba(74,224,96,.1),0 0 100px rgba(74,224,96,.2)`,animation:"float 3s ease-in-out infinite"}}><svg width="56" height="56" viewBox="0 0 40 40" fill="none"><path d="M 4 31 C 12 6, 28 6, 36 31" stroke={D.g} strokeWidth="1.5" strokeLinecap="round"/><circle cx="20" cy="25" r="4" fill={D.o}/></svg></div></div>}
      {ph>=2&&<div style={{animation:"welcomeText .8s cubic-bezier(.16,1,.3,1) both"}}><h1 style={{fontFamily:D.fD,fontSize:"clamp(42px,7vw,88px)",fontWeight:800,letterSpacing:"-.035em",background:`linear-gradient(135deg,${D.t} 0%,${D.gl} 50%,${D.ol} 100%)`,WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundSize:"200%",animation:"gradShift 3s ease infinite",lineHeight:1.02,marginBottom:"16px"}}>Bienvenida<br/><em style={{fontStyle:"italic"}}>{user?.name?.split(" ")[0]||"Magui"}</em></h1></div>}
      {ph>=3&&<p style={{fontFamily:D.fB,fontSize:"18px",color:D.t2,animation:"fadeUp .6s both",maxWidth:"420px",margin:"0 auto"}}>Tu plataforma está lista. Exploremos todo.</p>}
    </div>
  </div>;
}

function Galaxy({onNavigate,onRoadmap}){
  const planets=[{id:"dashboard",label:"Dashboard",color:D.g,angle:0,r:145,emoji:"📊"},{id:"website",label:"Sitio Web",color:"#60A5FA",angle:55,r:168,emoji:"🌐"},{id:"linkedin",label:"LinkedIn",color:"#5B9BD5",angle:115,r:152,emoji:"💼"},{id:"whatsapp",label:"WhatsApp",color:"#25D366",angle:170,r:172,emoji:"📱"},{id:"agenda",label:"Agenda",color:D.o,angle:225,r:158,emoji:"📅"},{id:"seo",label:"SEO",color:D.v,angle:280,r:165,emoji:"🔍"},{id:"tests",label:"Tests",color:"#2DD4BF",angle:330,r:148,emoji:"🧪"}];
  const[hov,setHov]=useState(null);const[rot,setRot]=useState(0);
  useEffect(()=>{const t=setInterval(()=>setRot(r=>(r+.06)%360),50);return()=>clearInterval(t);},[]);
  const toR=d=>d*Math.PI/180;const cx=280,cy=280;
  return <div style={{minHeight:"100vh",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",background:D.bg,padding:"80px 20px 40px",overflow:"hidden",position:"relative"}}>
    <Aurora color={D.g}/>
    {Array(70).fill(0).map((_,i)=><div key={i} style={{position:"fixed",width:Math.random()*2+.4+"px",height:Math.random()*2+.4+"px",borderRadius:"50%",background:"white",left:Math.random()*100+"%",top:Math.random()*100+"%",opacity:Math.random()*.35+.05,animation:`pulseDot ${3+Math.random()*4}s ${Math.random()*4}s ease-in-out infinite`}}/>)}
    <div style={{position:"relative",zIndex:1,textAlign:"center",width:"100%",maxWidth:"700px"}}>
      <span style={{fontFamily:D.fM,fontSize:"11px",letterSpacing:".28em",color:D.gl,display:"block",marginBottom:"12px",animation:"fadeUp .5s both",textTransform:"lowercase"}}>espacio ludens · universo de posibilidades</span>
      <h1 style={{fontFamily:D.fD,fontSize:"clamp(28px,4.5vw,52px)",fontWeight:800,letterSpacing:"-.03em",background:`linear-gradient(135deg,${D.t},${D.gl})`,WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",marginBottom:"6px",animation:"fadeUp .5s .07s both"}}>Tu universo digital</h1>
      <p style={{color:D.t2,fontSize:"15px",marginBottom:"28px",animation:"fadeUp .5s .14s both"}}>Tocá cada planeta para explorar. Todo está construido para vos.</p>
      <svg width="560" height="560" viewBox="0 0 560 560" style={{maxWidth:"90vw",filter:"drop-shadow(0 0 30px rgba(74,224,96,.06))",animation:"fadeIn .8s .3s both"}}>
        {[148,165,175].map(r=><circle key={r} cx={cx} cy={cy} r={r} fill="none" stroke="rgba(255,255,255,.04)" strokeWidth="1"/>)}
        {planets.map(p=>{const a=toR(p.angle+rot);const x=cx+p.r*Math.cos(a);const y=cy+p.r*Math.sin(a);return <line key={p.id} x1={cx} y1={cy} x2={x} y2={y} stroke={`${p.color}14`} strokeWidth="1"/>;})}
        {planets.map(p=>{const a=toR(p.angle+rot);const x=cx+p.r*Math.cos(a);const y=cy+p.r*Math.sin(a);const isH=hov===p.id;return <g key={p.id} style={{cursor:"pointer"}} onClick={()=>onNavigate(p.id)} onMouseEnter={()=>setHov(p.id)} onMouseLeave={()=>setHov(null)}>
          <circle cx={x} cy={y} r={isH?30:22} fill={`${p.color}20`} stroke={p.color} strokeWidth={isH?2:1} style={{filter:`drop-shadow(0 0 ${isH?16:8}px ${p.color})`,transition:"all .3s"}}/>
          <text x={x} y={y+4} textAnchor="middle" fontSize="14">{p.emoji}</text>
          {isH&&<text x={x} y={y+42} textAnchor="middle" fontFamily="'Syne',sans-serif" fontSize="11" fontWeight="700" fill={p.color}>{p.label}</text>}
        </g>;})}
        <g style={{cursor:"pointer"}} onClick={()=>onNavigate("dashboard")}>
          <circle cx={cx} cy={cy} r={46} fill={`${D.g}16`} stroke={D.g} strokeWidth="1.5" style={{filter:"drop-shadow(0 0 20px rgba(74,224,96,.4))"}}/>
          <text x={cx} y={cy-7} textAnchor="middle" fontFamily="'Syne',sans-serif" fontSize="10" fontWeight="700" fill={D.gl}>Espacio</text>
          <text x={cx} y={cy+8} textAnchor="middle" fontFamily="'Syne',sans-serif" fontSize="10" fontWeight="700" fill={D.gl}>Ludens</text>
        </g>
      </svg>
      {hov&&<div style={{position:"absolute",top:"50%",left:"50%",transform:"translate(-50%,-50%)",background:D.bg2,border:`1px solid rgba(255,255,255,.12)`,borderRadius:"12px",padding:"10px 16px",pointerEvents:"none",whiteSpace:"nowrap",animation:"fadeIn .2s both",zIndex:10}}><div style={{fontFamily:D.fD,fontSize:"15px",fontWeight:700}}>{planets.find(p=>p.id===hov)?.label}</div></div>}
      <div style={{display:"flex",gap:"10px",justifyContent:"center",marginTop:"28px",flexWrap:"wrap",animation:"fadeUp .5s .4s both"}}>
        <Btn onClick={()=>onNavigate("dashboard")} sz="lg"><Zap size={17}/>Explorar la plataforma</Btn>
        <Btn onClick={onRoadmap} v="ghost" sz="lg"><Map size={17}/>Ver el roadmap</Btn>
        <Btn onClick={()=>onNavigate("questionnaire")} v="glow" sz="lg" color={D.o}><Layers size={17}/>Cuestionarios</Btn>
      </div>
    </div>
  </div>;
}

function Roadmap({onNavigate,onBack}){
  const ms=[{id:"register",label:"✅ Registro",desc:"Acceso a la plataforma.",color:D.g,go:null},{id:"questionnaire",label:"📋 Cuestionarios",desc:"5 formularios que personalizan todo.",color:D.o,go:"questionnaire"},{id:"website",label:"🌐 Publicar sitio",desc:"15 min en Netlify, gratis.",color:"#60A5FA",go:"website"},{id:"linkedin",label:"💼 LinkedIn",desc:"Perfil + posts para abogados.",color:"#5B9BD5",go:"linkedin"},{id:"whatsapp",label:"📱 WhatsApp Business",desc:"Respuestas 24/7 automáticas.",color:"#25D366",go:"whatsapp"},{id:"agenda",label:"📅 Agenda + Cobros",desc:"Calendly + Mercado Pago.",color:D.o,go:"agenda"},{id:"seo",label:"🔍 SEO Google",desc:"Que te encuentren primero.",color:D.v,go:"seo"},{id:"growth",label:"📈 Crecimiento",desc:"Academia, newsletter, expansión.",color:D.gl,go:"questionnaire"}];
  const xs=[60,220,120,260,80,230,100,240];const ys=[60,150,250,340,430,520,610,700];
  return <div style={{minHeight:"100vh",background:D.bg,padding:"80px 20px 60px",overflowY:"auto",position:"relative"}}>
    <Aurora color={D.v}/>
    <div style={{maxWidth:"380px",margin:"0 auto",position:"relative",zIndex:1}}>
      <div style={{position:"sticky",top:"70px",zIndex:10,background:"rgba(4,4,10,.9)",backdropFilter:"blur(12px)",padding:"10px 0",marginBottom:"16px",display:"flex",alignItems:"center",gap:"12px"}}>
        <Btn onClick={onBack} v="ghost" sz="sm"><ArrowLeft size={13}/>volver</Btn>
        <span style={{fontFamily:D.fM,fontSize:"11px",letterSpacing:".2em",color:D.v,textTransform:"lowercase"}}>roadmap · tu camino</span>
      </div>
      <h2 style={{fontFamily:D.fD,fontSize:"32px",fontWeight:800,letterSpacing:"-.03em",background:`linear-gradient(135deg,${D.t},${D.v})`,WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",marginBottom:"6px"}}>Tu camino</h2>
      <p style={{color:D.t2,marginBottom:"28px",fontSize:"15px"}}>Cada paso te lleva al siguiente. Tocá para ir a la sección.</p>
      <div style={{position:"relative",height:"760px"}}>
        <svg style={{position:"absolute",inset:0,overflow:"visible"}} width="360" height="760">
          <path d={`M ${xs[0]+16} ${ys[0]} ${ms.map((_,i)=>`C ${xs[i]+80} ${ys[i]+50} ${xs[i+1]||xs[i]+80} ${(ys[i+1]||ys[i])+20} ${(xs[i+1]||xs[i])+16} ${ys[i+1]||ys[i]}`).join(" ")}`} fill="none" stroke={`${D.g}30`} strokeWidth="2" strokeDasharray="6 4"/>
          {ms.map((m,i)=><circle key={m.id} cx={xs[i]+16} cy={ys[i]} r="5" fill={m.color} style={{filter:`drop-shadow(0 0 6px ${m.color})`}}/>)}
        </svg>
        {ms.map((m,i)=>(
          <div key={m.id} style={{position:"absolute",left:xs[i]+38+"px",top:ys[i]-22+"px",cursor:m.go?"pointer":"default",transition:"all .2s"}} onClick={()=>m.go&&onNavigate(m.go)}>
            <div style={{fontFamily:D.fD,fontWeight:700,fontSize:"14px",color:m.color,marginBottom:"2px"}}>{m.label}</div>
            <div style={{fontSize:"12px",color:D.t3}}>{m.desc}</div>
            {m.go&&<div style={{fontSize:"11px",color:m.color,fontFamily:D.fM,marginTop:"3px"}}>→ ir a esta sección</div>}
          </div>
        ))}
      </div>
      <div style={{display:"flex",gap:"10px",justifyContent:"center",marginTop:"16px",flexWrap:"wrap"}}>
        <Btn onClick={()=>onNavigate("questionnaire")} sz="lg" color={D.o}><Layers size={16}/>Empezar</Btn>
        <Btn onClick={()=>onNavigate("dashboard")} v="ghost" sz="lg">Dashboard →</Btn>
      </div>
    </div>
  </div>;
}

function ChatBot(){
  const[open,setOpen]=useState(false);const[msgs,setMsgs]=useState([{role:"assistant",content:`¡Hola! 👋 Soy el asistente de Espacio Ludens.\n\nPodés preguntarme sobre:\n• Cómo usar cualquier sección\n• Tests periciales\n• Publicar el sitio web\n• Configurar WhatsApp\n• O cualquier otra duda`}]);
  const[input,setInput]=useState("");const[loading,setLoading]=useState(false);const ref=useRef(null);
  useEffect(()=>{if(ref.current)ref.current.scrollTop=ref.current.scrollHeight;},[msgs]);
  const QK=["¿Cómo publico el sitio?","¿Dónde configuro WhatsApp?","¿Cómo mando el reporte a Cristian?","¿Cómo uso el Rorschach?"];
  const send=async(text)=>{
    const msg=text||input.trim();if(!msg)return;setInput("");setLoading(true);
    const newMsgs=[...msgs,{role:"user",content:msg}];setMsgs(newMsgs);
    try{
      const r=await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({model:"claude-sonnet-4-6",max_tokens:400,system:CHATBOT_SYSTEM,messages:newMsgs.filter(m=>m.role!=="system")})});
      const d=await r.json();
      setMsgs([...newMsgs,{role:"assistant",content:d.content?.[0]?.text||"Disculpá, error temporal. Escribile a Cristian."}]);
    }catch(e){
      const FB={"sitio":"Para publicar el sitio andá a 'Sitio Web' en el menú. El plan más simple: Netlify Drop (arrastrás la carpeta, listo en 2 min, gratis). app.netlify.com/drop","whatsapp":"La sección 'WhatsApp' tiene todo: 6 pasos de setup + mensajes listos para copiar + flujos de conversación.","reporte":"Al terminar un cuestionario apretás 'Enviar a Cristian'. El sistema arma el reporte automáticamente.","rorschach":"El módulo 10 (Rorschach) está en 'Tests Periciales'. Se usa presencialmente. Codificás vos y el sistema calcula el Sumario Estructural solo.","test":"Los 16 módulos de tests están en 'Tests Periciales'. Tres son completos (Rorschach, Sacks, Integración). Los otros 13 son fichas de registro.","linkedin":"La sección 'LinkedIn' tiene el perfil completo listo para copiar + 3 posts ya redactados.","agenda":"En 'Agenda' está la configuración de Calendly + Mercado Pago paso a paso."};
      const key=Object.keys(FB).find(k=>msg.toLowerCase().includes(k));
      setMsgs([...newMsgs,{role:"assistant",content:key?FB[key]:`Para esa consulta escribile a Cristian: ${CRISTIAN_EMAIL}`}]);
    }
    setLoading(false);
  };
  return <>
    <div style={{position:"fixed",bottom:"24px",right:"24px",zIndex:200}}>
      <button onClick={()=>setOpen(!open)} style={{width:"56px",height:"56px",borderRadius:"50%",background:`linear-gradient(135deg,${D.g},${D.gd})`,border:"none",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",boxShadow:`0 0 0 1px ${D.g}60,0 8px 32px ${D.g}50`,transition:"all .3s",transform:`scale(${open?.9:1})`}}>
        {open?<X size={22} color="#000"/>:<Bot size={23} color="#000"/>}
      </button>
      {!open&&<div style={{position:"absolute",top:"-5px",right:"-3px",width:"13px",height:"13px",borderRadius:"50%",background:"#E85A5A",border:"2px solid #04040A",animation:"pulseDot 2s ease-in-out infinite"}}/>}
    </div>
    {open&&<div style={{position:"fixed",bottom:"92px",right:"24px",width:"320px",maxHeight:"480px",background:"rgba(8,8,18,.97)",border:`1px solid ${D.b2}`,borderRadius:"18px",display:"flex",flexDirection:"column",zIndex:199,boxShadow:"0 20px 80px rgba(0,0,0,.7)",animation:"slideChat .4s cubic-bezier(.34,1.56,.64,1) both",overflow:"hidden",backdropFilter:"blur(24px)"}}>
      <div style={{padding:"14px 16px",borderBottom:`1px solid ${D.b1}`,display:"flex",alignItems:"center",gap:"10px"}}>
        <div style={{width:"30px",height:"30px",borderRadius:"9px",background:`${D.g}18`,display:"flex",alignItems:"center",justifyContent:"center",border:`1px solid ${D.g}30`}}><Bot size={16} color={D.g}/></div>
        <div><div style={{fontFamily:D.fD,fontWeight:700,fontSize:"13.5px"}}>Asistente Espacio Ludens</div><div style={{fontFamily:D.fM,fontSize:"9.5px",color:D.g}}>● en línea</div></div>
      </div>
      <div ref={ref} style={{flex:1,overflow:"auto",padding:"12px",display:"flex",flexDirection:"column",gap:"9px"}}>
        {msgs.map((m,i)=><div key={i} style={{display:"flex",justifyContent:m.role==="user"?"flex-end":"flex-start"}}><div style={{maxWidth:"85%",padding:"9px 13px",borderRadius:m.role==="user"?"13px 13px 3px 13px":"13px 13px 13px 3px",background:m.role==="user"?`${D.g}cc`:D.s2,color:m.role==="user"?"#000":D.t,fontSize:"13px",lineHeight:1.55,fontFamily:D.fB,whiteSpace:"pre-line"}}>{m.content}</div></div>)}
        {loading&&<div style={{display:"flex",gap:"4px",padding:"9px 13px",background:D.s2,borderRadius:"13px 13px 13px 3px",width:"fit-content"}}>{[0,1,2].map(i=><div key={i} style={{width:"6px",height:"6px",borderRadius:"50%",background:D.g,animation:`pulseDot 1.2s ${i*.2}s ease-in-out infinite`}}/>)}</div>}
      </div>
      {msgs.length<=1&&<div style={{padding:"0 12px 8px",display:"flex",flexWrap:"wrap",gap:"5px"}}>{QK.map(q=><button key={q} onClick={()=>send(q)} style={{padding:"5px 9px",borderRadius:"18px",background:D.s2,border:`1px solid ${D.b1}`,color:D.t2,fontSize:"11px",cursor:"pointer",fontFamily:D.fB}}>{q}</button>)}</div>}
      <div style={{padding:"9px 12px",borderTop:`1px solid ${D.b1}`,display:"flex",gap:"7px"}}>
        <input value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>e.key==="Enter"&&!e.shiftKey&&(e.preventDefault(),send())} placeholder="Preguntame lo que quieras..." style={{flex:1,padding:"8px 12px",background:D.s2,border:`1px solid ${D.b1}`,borderRadius:"8px",color:D.t,fontFamily:D.fB,fontSize:"13px",outline:"none"}}/>
        <button onClick={()=>send()} style={{width:"34px",height:"34px",borderRadius:"8px",background:`${D.g}cc`,border:"none",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}><Send size={14} color="#000"/></button>
      </div>
    </div>}
  </>;
}

const NAVS=[{id:"dashboard",label:"Dashboard",Icon:BarChart2,color:D.g},{id:"website",label:"Sitio Web",Icon:Globe,color:"#60A5FA"},{id:"linkedin",label:"LinkedIn",Icon:Users,color:"#0A66C2"},{id:"whatsapp",label:"WhatsApp",Icon:MessageCircle,color:"#25D366"},{id:"agenda",label:"Agenda",Icon:Calendar,color:D.o},{id:"seo",label:"SEO",Icon:Search,color:D.v},{id:"tests",label:"Tests",Icon:TestTube,color:"#2DD4BF"},{id:"questionnaire",label:"Cuestionarios",Icon:Layers,color:"#F59E0B"},{id:"manual",label:"Manual",Icon:BookOpen,color:D.t2},{id:"report",label:"Reporte",Icon:Download,color:D.gl}];

function Sidebar({sec,setSec,onGalaxy,onRoadmap}){
  const[op,setOp]=useState(true);
  return <div style={{width:op?220:62,transition:"width .3s",background:"rgba(4,4,10,.95)",borderRight:`1px solid ${D.b1}`,position:"fixed",top:0,left:0,bottom:0,zIndex:50,display:"flex",flexDirection:"column",overflow:"hidden"}}>
    <div style={{padding:"18px 14px 12px",borderBottom:`1px solid ${D.b1}`,display:"flex",alignItems:"center",gap:"9px",cursor:"pointer"}} onClick={onGalaxy}>
      <svg width="30" height="30" viewBox="0 0 40 40" fill="none" style={{flexShrink:0}}><path d="M 4 31 C 12 6, 28 6, 36 31" stroke={D.g} strokeWidth="1.5" strokeLinecap="round"/><circle cx="20" cy="25" r="3.5" fill={D.o}/></svg>
      {op&&<div><div style={{fontFamily:D.fD,fontSize:"13.5px",fontWeight:700}}>espacio <span style={{color:D.o,fontStyle:"italic"}}>ludens</span></div><div style={{fontFamily:D.fM,fontSize:"9px",color:D.t3,marginTop:"1px",letterSpacing:".1em"}}>plataforma</div></div>}
    </div>
    <div style={{flex:1,overflowY:"auto",padding:"6px 0"}}>
      {NAVS.map(n=>{const Icon=n.Icon;const act=sec===n.id;return <div key={n.id} onClick={()=>setSec(n.id)} style={{display:"flex",alignItems:"center",gap:"9px",padding:"9px 14px",cursor:"pointer",background:act?`${n.color}14`:"transparent",borderLeft:act?`3px solid ${n.color}`:"3px solid transparent",transition:"all .2s"}} title={n.label}><Icon size={17} color={act?n.color:D.t3} style={{flexShrink:0}}/>{op&&<span style={{fontFamily:D.fB,fontSize:"13px",color:act?n.color:D.t2,fontWeight:act?600:400,whiteSpace:"nowrap"}}>{n.label}</span>}</div>;})}
    </div>
    <div style={{padding:"10px 14px",borderTop:`1px solid ${D.b1}`,display:"flex",flexDirection:"column",gap:"6px"}}>
      {op&&<div onClick={onRoadmap} style={{display:"flex",alignItems:"center",gap:"7px",cursor:"pointer",padding:"7px 9px",borderRadius:"7px",color:D.t3,fontSize:"12px"}}><Map size={14}/>Roadmap</div>}
      {op&&<div onClick={onGalaxy} style={{display:"flex",alignItems:"center",gap:"7px",cursor:"pointer",padding:"7px 9px",borderRadius:"7px",color:D.t3,fontSize:"12px"}}><Sparkles size={14}/>Galaxia</div>}
      <div onClick={()=>setOp(!op)} style={{cursor:"pointer",padding:"7px 9px",color:D.t3,fontSize:"13px"}}>{op?"←":"→"}</div>
    </div>
  </div>;
}

function DashSection({onNavigate,user}){
  const ac=[{icon:"🌐",t:"Publicar el sitio web",s:"15 min · Netlify Drop · gratis",p:"URGENTE",c:"#E85A5A",g:"website"},{icon:"💼",t:"Crear perfil LinkedIn",s:"1 hora · gratis · abogados te encuentran",p:"URGENTE",c:"#E85A5A",g:"linkedin"},{icon:"📱",t:"Configurar WhatsApp Business",s:"30 min · respuestas 24/7 automáticas",p:"ALTA",c:D.o,g:"whatsapp"},{icon:"🔍",t:"Alta en Google Business",s:"20 min · aparecer en búsquedas",p:"ALTA",c:D.o,g:"seo"},{icon:"📅",t:"Activar Agenda + Cobros",s:"Calendly + Mercado Pago",p:"MEDIA",c:D.g,g:"agenda"},{icon:"📋",t:"Completar cuestionarios",s:"Para personalizar todo el sistema",p:"IMPORTANTE",c:D.v,g:"questionnaire"}];
  return <div style={{padding:"90px 28px 48px",maxWidth:"980px"}}>
    <span style={{fontFamily:D.fM,fontSize:"11px",letterSpacing:".28em",color:D.gl,display:"block",marginBottom:"12px",textTransform:"lowercase"}}>bienvenida, {user?.name?.split(" ")[0]||"Magui"} · dashboard</span>
    <h1 style={{fontFamily:D.fD,fontSize:"clamp(26px,4vw,48px)",fontWeight:800,letterSpacing:"-.03em",background:`linear-gradient(135deg,${D.t},${D.gl})`,WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",marginBottom:"8px"}}>Tu panel de control</h1>
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(190px,1fr))",gap:"10px",marginBottom:"28px"}}>
      {[["Sitio web","🔴 Sin publicar","#E85A5A","website"],["LinkedIn","⚪ Sin perfil",D.t3,"linkedin"],["WhatsApp Biz","🟡 Sin automatizar",D.o,"whatsapp"],["SEO Google","🔴 Sin indexar","#E85A5A","seo"],["Agenda online","⚪ Sin sistema",D.t3,"agenda"],["Tests periciales","🟢 16 listos",D.g,"tests"]].map(([l,v,c,go])=>(
        <Card key={l} accent={c} tilt onClick={()=>onNavigate(go)} style={{padding:"16px",cursor:"pointer"}}>
          <div style={{fontFamily:D.fM,fontSize:"10px",color:D.t3,marginBottom:"4px",letterSpacing:".12em"}}>{l}</div>
          <div style={{fontFamily:D.fD,fontSize:"16px",fontWeight:700,color:c}}>{v}</div>
        </Card>
      ))}
    </div>
    <h2 style={{fontFamily:D.fD,fontSize:"20px",fontWeight:700,marginBottom:"12px"}}>Acciones <span style={{color:D.gl}}>urgentes</span></h2>
    <div style={{display:"flex",flexDirection:"column",gap:"9px",marginBottom:"24px"}}>
      {ac.map(a=><Card key={a.t} accent={a.c} style={{padding:"14px 18px",display:"flex",alignItems:"center",gap:"12px",cursor:"pointer"}} onClick={()=>onNavigate(a.g)}>
        <span style={{fontSize:"20px",flexShrink:0}}>{a.icon}</span>
        <div style={{flex:1}}><div style={{fontWeight:600,fontSize:"14px",marginBottom:"2px"}}>{a.t}</div><div style={{fontSize:"12px",color:D.t3}}>{a.s}</div></div>
        <Tag color={a.c}>{a.p}</Tag>
      </Card>)}
    </div>
    <Card style={{padding:"18px"}}>
      <div style={{fontFamily:D.fM,fontSize:"10px",color:D.gl,marginBottom:"10px",letterSpacing:".16em"}}>PERFIL VERIFICADO — MAGDALENA PEREIRA</div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(210px,1fr))",gap:"12px"}}>
        {[MAGUI.deg1,MAGUI.deg2,`${MAGUI.exp}+ años de experiencia`,"Montevideo, Uruguay",`$${MAGUI.pricePer.toLocaleString()} UYU/hora pericial`,`${MAGUI.fbFollowers} seguidores Facebook`,`${MAGUI.tests} tests en el sistema`].map(v=>(
          <div key={v} style={{fontSize:"13px",color:D.t2,display:"flex",gap:"7px"}}><Check size={12} color={D.g} style={{marginTop:"2px",flexShrink:0}}/>{v}</div>
        ))}
      </div>
    </Card>
  </div>;
}

function WebSection(){
  const[pg,setPg]=useState("home");
  const PAGES=["home","about","services","agenda","contact"];
  const PREVIEW={home:<div style={{fontFamily:"Georgia,serif",color:"#1A1816"}}><div style={{background:"#1A1816",padding:"10px 24px",display:"flex",justifyContent:"space-between",alignItems:"center"}}><div style={{color:"#F4EFE6",fontSize:"17px"}}>espacio <em style={{color:"#D37F55"}}>ludens</em></div><div style={{display:"flex",gap:"14px"}}>{["Quién soy","Servicios","Agenda","Contacto"].map(l=><span key={l} style={{color:"#EBEBEB",fontSize:"12px"}}>{l}</span>)}</div><button style={{background:"#577F3F",color:"white",border:"none",padding:"7px 14px",fontSize:"12px",cursor:"pointer",borderRadius:"3px"}}>Reservar hora</button></div><div style={{background:"linear-gradient(135deg,#1A1816,#2A2018)",padding:"48px 32px",color:"#F4EFE6",textAlign:"center"}}><div style={{fontSize:"11px",letterSpacing:"0.22em",color:"#D37F55",marginBottom:"14px",textTransform:"uppercase"}}>psicología forense · +20 años</div><h1 style={{fontFamily:"Georgia,serif",fontSize:"38px",fontWeight:"normal",marginBottom:"18px",lineHeight:1.1}}>Mag. Lic. Psic.<br/><span style={{color:"#D37F55"}}>Magdalena Pereira</span></h1><p style={{fontSize:"14px",color:"rgba(244,239,230,.75)",maxWidth:"400px",margin:"0 auto 24px",lineHeight:1.6}}>Psicóloga Forense en Montevideo. Pericias judiciales y evaluaciones psicológicas.</p><div style={{display:"flex",gap:"10px",justifyContent:"center"}}><button style={{background:"#577F3F",color:"white",border:"none",padding:"11px 22px",cursor:"pointer",fontSize:"13px"}}>Reservar consulta</button><button style={{background:"transparent",color:"#F4EFE6",border:"1px solid rgba(244,239,230,.3)",padding:"11px 22px",cursor:"pointer",fontSize:"13px"}}>Ver servicios</button></div></div><div style={{background:"#F4EFE6",padding:"20px 28px"}}><div style={{fontSize:"10px",letterSpacing:"0.18em",color:"#577F3F",marginBottom:"10px",textTransform:"uppercase"}}>áreas de trabajo</div><div style={{display:"flex",gap:"8px",flexWrap:"wrap"}}>{MAGUI.areas.map(a=><div key={a} style={{background:"white",border:"1px solid rgba(26,24,22,.12)",padding:"6px 14px",fontSize:"12px",color:"#3E3E3E"}}>{a}</div>)}</div></div></div>,services:<div style={{fontFamily:"Georgia,serif",padding:"24px 28px",background:"#F4EFE6",color:"#1A1816"}}><div style={{fontSize:"10px",letterSpacing:"0.18em",color:"#577F3F",marginBottom:"14px",textTransform:"uppercase"}}>servicios y honorarios</div><div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"12px"}}>{[{color:"#8B1F26",icon:"⚖️",name:"Peritaje Forense",price:`$${MAGUI.pricePer.toLocaleString()} UYU+IVA/hora`,desc:"Evaluación judicial."},{color:"#577F3F",icon:"📋",name:"Crítica de Informes",price:"Consultar",desc:"Revisión técnica de pericias."},{color:"#1E264C",icon:"🧠",name:"Clínica",price:`$${MAGUI.priceSession.toLocaleString()} UYU+IVA`,desc:"Evaluación y diagnóstico."},{color:"#7C5A3A",icon:"🎓",name:"Formación",price:"Consultar",desc:"Cursos especializados."}].map(s=><div key={s.name} style={{background:"white",border:"1px solid rgba(26,24,22,.1)",padding:"14px",borderLeft:`3px solid ${s.color}`}}><div style={{fontSize:"18px",marginBottom:"6px"}}>{s.icon}</div><div style={{fontSize:"13px",fontWeight:"600",marginBottom:"3px"}}>{s.name}</div><div style={{fontSize:"11px",color:s.color,fontWeight:600,marginBottom:"6px"}}>{s.price}</div><div style={{fontSize:"11px",color:"#5A5250",lineHeight:1.5}}>{s.desc}</div></div>)}</div></div>};
  return <div style={{padding:"90px 28px 60px"}}>
    <span style={{fontFamily:D.fM,fontSize:"11px",letterSpacing:".28em",color:"#60A5FA",display:"block",marginBottom:"12px",textTransform:"lowercase"}}>sitio web · preview y lanzamiento</span>
    <h2 style={{fontFamily:D.fD,fontSize:"clamp(24px,3.5vw,44px)",fontWeight:800,letterSpacing:"-.03em",marginBottom:"8px"}}>Tu <span style={{color:"#60A5FA"}}>sitio web</span>.</h2>
    <p style={{color:D.t2,marginBottom:"20px"}}>Preview de cómo quedaría. Listo para publicar en 15 minutos.</p>
    <div style={{background:"#1a1a2e",borderRadius:"12px",overflow:"hidden",border:`1px solid ${D.b2}`,boxShadow:"0 24px 80px rgba(0,0,0,.6)",marginBottom:"18px"}}>
      <div style={{background:"#0d0d1a",padding:"10px 16px",display:"flex",alignItems:"center",gap:"9px",borderBottom:`1px solid ${D.b1}`}}>
        <div style={{display:"flex",gap:"5px"}}>{["#FF5F57","#FFBD2E","#28C941"].map(c=><div key={c} style={{width:"10px",height:"10px",borderRadius:"50%",background:c}}/>)}</div>
        <div style={{flex:1,background:D.s2,borderRadius:"6px",padding:"4px 12px",fontFamily:D.fM,fontSize:"11px",color:D.t3,border:`1px solid ${D.b1}`}}>🔒 espacioludens.uy</div>
        <div style={{display:"flex",gap:"5px",flexWrap:"wrap"}}>{PAGES.map(p=><button key={p} onClick={()=>setPg(p)} style={{padding:"3px 8px",borderRadius:"4px",border:`1px solid ${pg===p?D.b3:D.b1}`,background:pg===p?D.s2:"transparent",color:pg===p?D.t:D.t3,fontFamily:D.fM,fontSize:"10px",cursor:"pointer",textTransform:"capitalize"}}>{p}</button>)}</div>
      </div>
      <div style={{minHeight:"320px",background:"#F4EFE6",overflow:"auto"}}>{PREVIEW[pg]||<div style={{display:"flex",alignItems:"center",justifyContent:"center",height:"320px",color:"#777",fontFamily:"Georgia,serif",flexDirection:"column",gap:"10px"}}><div style={{fontSize:"28px"}}>🎨</div><div>Preview de "{pg}" — disponible en el sitio completo</div></div>}</div>
    </div>
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"12px"}}>
      <Card style={{padding:"16px"}}>
        <div style={{fontFamily:D.fM,fontSize:"10px",color:"#60A5FA",marginBottom:"8px",letterSpacing:".16em"}}>🚀 PARA PUBLICAR</div>
        {[["1","Entrá a app.netlify.com/drop"],["2","Arrastrás la carpeta del sitio"],["3","Link público en 60 segundos"]].map(([n,t])=><div key={n} style={{display:"flex",gap:"9px",padding:"7px 0",borderBottom:`1px solid ${D.b1}`,fontSize:"13px",color:D.t2}}><div style={{width:"18px",height:"18px",borderRadius:"50%",background:"#60A5FA",color:"#000",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"10px",fontWeight:700,flexShrink:0}}>{n}</div>{t}</div>)}
      </Card>
      <Card style={{padding:"16px"}}>
        <div style={{fontFamily:D.fM,fontSize:"10px",color:D.g,marginBottom:"8px",letterSpacing:".16em"}}>✓ YA INCLUYE</div>
        {["Diseño Folklore palette","Servicios con precios reales","Agenda + cobros","Chat IA personalizado","Bilingüe ESP/ENG","Líneas de emergencia"].map(i=><div key={i} style={{fontSize:"12.5px",color:D.t2,padding:"4px 0",borderBottom:`1px solid ${D.b1}`,display:"flex",gap:"6px"}}><Check size={11} color={D.g}/>{i}</div>)}
      </Card>
    </div>
  </div>;
}

function LISection(){const posts=[{t:"¿Qué evalúa una pericia psicológica?",b:`Cuando se solicita una pericia psicológica en un caso judicial, muchos creen que el psicólogo va a "descubrir si la persona miente". No es así.\n\nLo que SÍ evalúa:\n✅ Estado mental al momento del hecho\n✅ Capacidad procesal\n✅ Daño psíquico\n✅ Competencias parentales\n\nLa psicología forense es apoyo a la justicia, con metodología validada y límites claros.\n\n#PsicologíaForense #PeritoJudicial #Uruguay`},{t:"Arancel CPU mayo 2026",b:`Para quienes trabajan con peritos en Uruguay:\n\nActualizamos aranceles CPU 2026:\n• Hora pericial: $${MAGUI.pricePer.toLocaleString()} UYU + IVA\n• Sesión clínica: $${MAGUI.priceSession.toLocaleString()} UYU + IVA\n\n¿Dudas sobre honorarios? Escribime.\n\n#ArancelCPU #PsicologíaForense #Uruguay`},{t:"Por qué el TOMM importa en pericias",b:`En 20 años de trabajo forense, uno de los cambios más importantes fue incorporar instrumentos que evalúan el esfuerzo del evaluado.\n\nEl TOMM detecta si la persona simula déficits cognitivos.\n\nClave cuando hay incentivos secundarios (indemnizaciones, beneficios legales).\n\n#Simulación #TOMM #PsicologíaForense`}];
return <div style={{padding:"90px 28px 60px"}}>
  <span style={{fontFamily:D.fM,fontSize:"11px",letterSpacing:".28em",color:"#5B9BD5",display:"block",marginBottom:"12px",textTransform:"lowercase"}}>linkedin · perfil y contenido</span>
  <h2 style={{fontFamily:D.fD,fontSize:"clamp(24px,3.5vw,44px)",fontWeight:800,letterSpacing:"-.03em",marginBottom:"24px"}}>Tu <span style={{color:"#5B9BD5"}}>LinkedIn</span>.</h2>
  {[{f:"Titular",v:"Psicóloga Forense | Perito Judicial | Evaluaciones Psicológicas | Montevideo, Uruguay"},{f:"Acerca de",v:`Mag. Lic. Psic. con más de 20 años en psicología forense y clínica en Uruguay.\n\nEspecialidades: Pericias · Rorschach/WAIS-IV/MMPI-2 · Crítica de informes · Formación.\n\nLic. Psicología (UdelaR) · Magíster en Psicología Forense\n\n${MAGUI.email}`},{f:"Skills",v:"Psicología Forense · Pericias Judiciales · WAIS-IV · MMPI-2 · Rorschach · Daño Psíquico"}].map(s=>(
    <Card key={s.f} style={{padding:"14px 18px",display:"flex",gap:"12px",alignItems:"flex-start",marginBottom:"10px"}}>
      <div style={{flexShrink:0,width:"80px",fontFamily:D.fM,fontSize:"10px",color:"#5B9BD5",letterSpacing:".1em"}}>{s.f}</div>
      <div style={{flex:1,fontSize:"13px",color:D.t2,lineHeight:1.65,whiteSpace:"pre-line"}}>{s.v}</div>
      <button onClick={()=>navigator.clipboard?.writeText(s.v)} style={{flexShrink:0,padding:"4px 9px",borderRadius:"6px",border:`1px solid ${D.b1}`,background:D.s2,color:D.t2,cursor:"pointer",fontSize:"11px",display:"flex",alignItems:"center",gap:"3px"}}><Copy size={10}/>Copiar</button>
    </Card>
  ))}
  <h3 style={{fontFamily:D.fD,fontSize:"18px",fontWeight:700,margin:"24px 0 12px"}}>3 posts listos para publicar</h3>
  {posts.map((p,i)=>(
    <Card key={p.t} accent="#5B9BD5" style={{padding:"18px",marginBottom:"12px"}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"10px"}}><Tag color="#5B9BD5">POST #{i+1}</Tag><button onClick={()=>navigator.clipboard?.writeText(p.b)} style={{padding:"5px 11px",borderRadius:"7px",border:`1px solid rgba(91,155,213,.3)`,background:"rgba(91,155,213,.1)",color:"#5B9BD5",cursor:"pointer",fontSize:"12px",display:"flex",alignItems:"center",gap:"3px"}}><Copy size={11}/>Copiar</button></div>
      <div style={{fontWeight:600,fontSize:"14px",marginBottom:"9px"}}>{p.t}</div>
      <div style={{background:D.s1,border:`1px solid ${D.b1}`,borderRadius:"9px",padding:"12px",fontSize:"12.5px",color:D.t2,lineHeight:1.7,whiteSpace:"pre-line",maxHeight:"140px",overflow:"auto"}}>{p.b}</div>
    </Card>
  ))}
</div>;}

function WASection(){const msgs=[{l:"Bienvenida",c:"#25D366",b:`Hola 👋 Gracias por escribir a *Espacio Ludens*.\n\nSoy Magdalena Pereira, psicóloga forense con más de 20 años de experiencia.\n\n¿En qué puedo ayudarte?\n1️⃣ Pericias judiciales\n2️⃣ Consulta clínica\n3️⃣ Formación\n4️⃣ Otra consulta`},{l:"Fuera de horario",c:"#60A5FA",b:`Gracias por escribir 🌙\n\nEstoy fuera del horario. L-V 9-18hs · Sáb 9-13hs\n\nTe respondo el próximo día hábil.\n\n📞 Emergencias: Línea Vida ASSE 0800 0767`},{l:"Precio pericias",c:"#E85A5A",b:`⚖️ *Pericias — Espacio Ludens*\n\nArancel CPU: $${MAGUI.pricePer.toLocaleString()} UYU/hora + IVA\n\nNecesito: Nº expediente (IUE) · Juzgado · Tipo de causa`},{l:"Turno clínico",c:D.g,b:`🧠 *Consulta Clínica*\n\nSesión: $${MAGUI.priceSession.toLocaleString()} UYU + IVA\n\n🏢 Presencial – Montevideo\n💻 Online – Videollamada\n\nPago: Mercado Pago / Transferencia`}];
return <div style={{padding:"90px 28px 60px"}}>
  <span style={{fontFamily:D.fM,fontSize:"11px",letterSpacing:".28em",color:"#25D366",display:"block",marginBottom:"12px",textTransform:"lowercase"}}>whatsapp business · automatización</span>
  <h2 style={{fontFamily:D.fD,fontSize:"clamp(24px,3.5vw,44px)",fontWeight:800,letterSpacing:"-.03em",marginBottom:"24px"}}>WhatsApp <span style={{color:"#25D366"}}>automático</span>.</h2>
  <Card style={{padding:"18px",marginBottom:"18px",background:"rgba(37,211,102,.05)",border:"1px solid rgba(37,211,102,.2)"}}>
    <div style={{fontFamily:D.fM,fontSize:"10px",color:"#25D366",marginBottom:"10px",letterSpacing:".16em"}}>SETUP 6 PASOS — 30 MINUTOS</div>
    {["Descargá WhatsApp Business (Play Store / App Store)","Registrá el número +598 99 994 668","Perfil: 'Espacio Ludens — Psicología Forense'","Horario: L-V 9-18hs · Sáb 9-13hs","Pegá los mensajes automáticos de abajo","Link 'Reservar hora' → Calendly"].map((s,i)=><div key={i} style={{display:"flex",gap:"9px",padding:"7px 0",borderBottom:`1px solid ${D.b1}`,fontSize:"13px",color:D.t2}}><div style={{width:"18px",height:"18px",borderRadius:"50%",background:"#25D366",color:"#000",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"10px",fontWeight:700,flexShrink:0}}>{i+1}</div>{s}</div>)}
  </Card>
  {msgs.map(m=><Card key={m.l} accent={m.c} style={{padding:"16px",marginBottom:"10px"}}>
    <div style={{display:"flex",justifyContent:"space-between",marginBottom:"9px"}}><Tag color={m.c}>{m.l}</Tag><button onClick={()=>navigator.clipboard?.writeText(m.b)} style={{padding:"5px 11px",borderRadius:"7px",border:`1px solid ${m.c}30`,background:`${m.c}10`,color:m.c,cursor:"pointer",fontSize:"12px",display:"flex",alignItems:"center",gap:"3px"}}><Copy size={11}/>Copiar</button></div>
    <div style={{background:D.s1,border:`1px solid ${D.b1}`,borderRadius:"9px",padding:"12px",fontSize:"12.5px",color:D.t2,lineHeight:1.7,whiteSpace:"pre-line"}}>{m.b}</div>
  </Card>)}
</div>;}

function AgSection(){return <div style={{padding:"90px 28px 60px"}}><span style={{fontFamily:D.fM,fontSize:"11px",letterSpacing:".28em",color:D.o,display:"block",marginBottom:"12px",textTransform:"lowercase"}}>agenda · cobros · automatización</span><h2 style={{fontFamily:D.fD,fontSize:"clamp(24px,3.5vw,44px)",fontWeight:800,letterSpacing:"-.03em",marginBottom:"24px"}}>Agenda <span style={{color:D.ol}}>con cobro automático</span>.</h2><div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))",gap:"12px",marginBottom:"24px"}}>{[{icon:"📅",title:"Calendly",sub:"Reservas 24/7 automáticas",pros:["Plan gratis disponible","Integra con Google Calendar","Link simple: calendly.com/X","Recordatorios por email"],price:"Gratis / $12 USD/mes pro",color:D.g},{icon:"💳",title:"Mercado Pago",sub:"El pago más usado en Uruguay",pros:["Tarjetas + débito nacionales","Sin costo inicial","Comisión ~3%","Cobro antes del turno"],price:"3% comisión",color:D.o}].map(s=><Card key={s.title} accent={s.color} tilt style={{padding:"20px"}}><div style={{fontSize:"28px",marginBottom:"10px"}}>{s.icon}</div><div style={{fontWeight:700,fontSize:"16px",marginBottom:"3px"}}>{s.title}</div><div style={{fontSize:"12.5px",color:D.t3,marginBottom:"10px"}}>{s.sub}</div>{s.pros.map(p=><div key={p} style={{fontSize:"12.5px",color:D.t2,display:"flex",gap:"6px",marginBottom:"5px"}}><Check size={11} color={s.color}/>{p}</div>)}<div style={{marginTop:"10px"}}><Tag color={s.color}>{s.price}</Tag></div></Card>)}</div><Card style={{padding:"18px"}}><div style={{fontFamily:D.fM,fontSize:"10px",color:D.o,marginBottom:"10px",letterSpacing:".16em"}}>FLUJO IDEAL</div><div style={{display:"flex",gap:"0",overflowX:"auto",padding:"6px 0"}}>{["Persona ve el sitio","'Reservar hora'","Calendly: elige fecha","Paga vía Mercado Pago","Email de confirmación","Calendar actualiza"].map((s,i)=><div key={s} style={{display:"flex",alignItems:"center",flexShrink:0}}><div style={{textAlign:"center",width:"90px"}}><div style={{width:"28px",height:"28px",borderRadius:"50%",background:D.o,color:"#000",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:D.fD,fontWeight:800,fontSize:"12px",margin:"0 auto 6px"}}>{i+1}</div><div style={{fontSize:"11px",color:D.t2,lineHeight:1.4}}>{s}</div></div>{i<5&&<div style={{width:"14px",height:"1px",background:`${D.o}40`,flexShrink:0,marginBottom:"14px"}}/>}</div>)}</div></Card></div>;}

function SeoSection(){const kws=[["psicologa forense montevideo","🟢 Alta"],["perito psicologo uruguay","🟢 Muy alta"],["evaluacion psicologica forense","🟢 Muy alta"],["critica de informes periciales","🟢 Excelente"],["perito judicial psicología","🟢 Alta"]];return <div style={{padding:"90px 28px 60px"}}><span style={{fontFamily:D.fM,fontSize:"11px",letterSpacing:".28em",color:D.v,display:"block",marginBottom:"12px",textTransform:"lowercase"}}>seo · visibilidad · google</span><h2 style={{fontFamily:D.fD,fontSize:"clamp(24px,3.5vw,44px)",fontWeight:800,letterSpacing:"-.03em",marginBottom:"24px"}}>Que Google te<br/><span style={{color:D.vl}}>encuentre primero</span>.</h2><Card style={{padding:"18px",marginBottom:"18px",background:D.vxl,border:`1px solid ${D.v}30`}}><div style={{fontFamily:D.fM,fontSize:"10px",color:D.v,marginBottom:"10px",letterSpacing:".16em"}}>DIAGNÓSTICO ACTUAL</div><div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:"12px",textAlign:"center"}}>{[["Sin indexar","Google"],["Sin sitio","Dominio"],["0","Backlinks"],["0","Keywords"]].map(([v,l])=><div key={l}><div style={{fontFamily:D.fD,fontSize:"22px",fontWeight:800,color:D.v}}>{v}</div><div style={{fontSize:"11px",color:D.t3,fontFamily:D.fM}}>{l}</div></div>)}</div></Card><table style={{width:"100%",borderCollapse:"collapse",marginBottom:"18px"}}><thead><tr style={{borderBottom:`1px solid ${D.b2}`}}>{["Keyword","Oportunidad"].map(h=><th key={h} style={{padding:"8px 12px",textAlign:"left",fontFamily:D.fM,fontSize:"10px",color:D.t3,letterSpacing:".12em"}}>{h}</th>)}</tr></thead><tbody>{kws.map(([k,o])=><tr key={k} style={{borderBottom:`1px solid ${D.b1}`}}><td style={{padding:"8px 12px",color:D.t,fontSize:"13.5px"}}>{k}</td><td style={{padding:"8px 12px",fontSize:"13px"}}>{o}</td></tr>)}</tbody></table><Card style={{padding:"16px"}}><div style={{fontFamily:D.fM,fontSize:"10px",color:D.v,marginBottom:"10px",letterSpacing:".16em"}}>PLAN 90 DÍAS</div>{[["Sem 1-2","Netlify + Google Search Console + Google Business Profile"],["Sem 3-4","3 artículos de blog (psicología forense)"],["Mes 2","LinkedIn 2 posts/semana → backlinks"],["Mes 3","Directorios: PsicólogosUY, TuPsicólogo"]].map(([t,d])=><div key={t} style={{display:"flex",gap:"9px",padding:"8px 0",borderBottom:`1px solid ${D.b1}`}}><Tag color={D.v}>{t}</Tag><span style={{fontSize:"12.5px",color:D.t2}}>{d}</span></div>)}</Card></div>;}

function TestsSection(){const[sel,setSel]=useState(null);const tests=[{n:"Rorschach",cat:"Proyectivo",tipo:"COMPLETO",c:D.o,desc:"Sistema Exner. Sumario estructural automático. PTI/DEPI/SCON. Presencial.",u:"Daño psíquico, estructura de personalidad, imputabilidad."},{n:"Frases de Sacks",cat:"Proyectivo verbal",tipo:"COMPLETO",c:D.g,desc:"60 frases · 15 actitudes. Modo dual perito/persona.",u:"Familia, daño psíquico, vocacional."},{n:"Integración de Oraciones",cat:"Instrumento propio",tipo:"COMPLETO",c:D.v,desc:"40 frases propias. 8 categorías. Orientado a vocacional.",u:"Orientación vocacional, educativa."},{n:"MMSE",cat:"Cognitivo",tipo:"FICHA",c:"#2DD4BF",desc:"Normas Butman 2001. Ajuste por edad y escolaridad.",u:"Capacidad cognitiva, causas civiles."},{n:"T@M",cat:"Memoria",tipo:"FICHA",c:"#2DD4BF",desc:"5 subescalas · 50 pts · corte 37. Más sensible que MMSE.",u:"Deterioro inicial, voluntad testamentaria."},{n:"Bender",cat:"Visomotor",tipo:"FICHA",c:D.g,desc:"12 indicadores Lacks (corte 5/6). Presencial.",u:"Screening neurológico."},{n:"Figura de Rey",cat:"Visomotor/Memoria",tipo:"FICHA",c:D.g,desc:"Copia y memoria · 36 pts. Tipos I-VII.",u:"Planificación visuoespacial, daño neuropsicológico."},{n:"WAIS-IV",cat:"Inteligencia",tipo:"FICHA",c:D.b,desc:"4 índices + CIT. Clasificación automática. Sin baremos.",u:"Imputabilidad, capacidad procesal."},{n:"TOMM",cat:"Simulación",tipo:"FICHA",c:"#E85A5A",desc:"2 ensayos + retención · corte 45. CLAVE en lo forense.",u:"Detección de simulación — FUNDAMENTAL."},{n:"CUIDA",cat:"Personalidad/Idoneidad",tipo:"FICHA",c:"#F59E0B",desc:"14 escalas + 3 factores + Sinceridad.",u:"Idoneidad parental — muy solicitada."},{n:"MMPI-2",cat:"Personalidad clínica",tipo:"FICHA",c:"#F59E0B",desc:"Escalas de validez primero. 10 escalas clínicas. T≥65.",u:"Psicopatología, daño psíquico."},{n:"STAI",cat:"Ansiedad",tipo:"FICHA",c:D.g,desc:"Estado + Rasgo · puntaje + percentil.",u:"Cuantificar ansiedad en víctimas."},{n:"TSCC",cat:"Trauma infantil",tipo:"FICHA",c:"#E85A5A",desc:"6 escalas + 2 de validez · T≥65 · NUNCA prueba abuso solo.",u:"Abuso/maltrato 8-16 años."},{n:"TQ",cat:"Trauma adultos",tipo:"FICHA",c:"#7C5A3A",desc:"Registro TEPT. Orientador diagnóstico.",u:"Daño psíquico, violencia doméstica."},{n:"Desiderativo",cat:"Proyectivo verbal",tipo:"CUALITATIVO",c:D.v,desc:"Catexias +/-. Sin puntaje. Disociaciones.",u:"Fortaleza yoica, defensas."},{n:"HTP",cat:"Proyectivo gráfico",tipo:"CUALITATIVO",c:"#7C5A3A",desc:"Casa·Árbol·Persona + interrogatorio.",u:"Autoimagen, vínculos familiares."}];
return <div style={{padding:"90px 28px 60px"}}><span style={{fontFamily:D.fM,fontSize:"11px",letterSpacing:".28em",color:"#2DD4BF",display:"block",marginBottom:"12px",textTransform:"lowercase"}}>tests periciales · 16 módulos</span><h2 style={{fontFamily:D.fD,fontSize:"clamp(24px,3.5vw,44px)",fontWeight:800,letterSpacing:"-.03em",marginBottom:"8px"}}>Los <span style={{color:"#2DD4BF"}}>16 tests</span>.</h2><p style={{color:D.t2,marginBottom:"22px"}}>Tocá cada tarjeta para ver los usos forenses.</p><div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(240px,1fr))",gap:"10px"}}>{tests.map((t,i)=><Card key={t.n} accent={t.c} tilt onClick={()=>setSel(sel===t.n?null:t.n)} style={{padding:"16px",animation:`fadeUp .3s ${i*.03}s both`}}><div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:"7px"}}><div><div style={{fontFamily:D.fM,fontSize:"10px",color:t.c,letterSpacing:".1em",marginBottom:"2px"}}>{t.cat}</div><div style={{fontWeight:700,fontSize:"14.5px"}}>{t.n}</div></div><Tag color={t.tipo==="COMPLETO"?D.g:t.tipo==="CUALITATIVO"?D.v:D.o}>{t.tipo}</Tag></div><div style={{fontSize:"12px",color:D.t2,lineHeight:1.55,marginBottom:"6px"}}>{t.desc}</div>{sel===t.n&&<div style={{background:`${t.c}10`,border:`1px solid ${t.c}25`,borderRadius:"7px",padding:"9px",animation:"fadeIn .3s both"}}><div style={{fontFamily:D.fM,fontSize:"10px",color:t.c,marginBottom:"3px",letterSpacing:".1em"}}>USOS</div><div style={{fontSize:"12px",color:D.t2}}>{t.u}</div></div>}</Card>)}</div></div>;}

const BQ=[
  {id:"lanzamiento",title:"Lanzamiento del Sitio",sub:"Decisiones para publicar ya",Icon:Globe,color:"#60A5FA",qs:[{id:"l1",t:"single",q:"¿Cuándo querés tener el sitio publicado?",opts:["Esta semana","Este mes","Cuando esté todo perfecto","Sin urgencia"]},{id:"l2",t:"multi",q:"¿Qué debe aparecer en la página de inicio?",opts:["Tu nombre y título","Foto profesional","Servicios con precios","Botón de agendar","Video de presentación","Testimonios"]},{id:"l3",t:"single",q:"¿Tenés foto profesional actual?",opts:["Sí, lista para usar","Tengo pero no ideal","Necesito sacarme una","No quiero poner foto"]},{id:"l4",t:"single",q:"¿Querés mostrar precios en el sitio?",opts:["Sí, claros y visibles","Solo el pericial","Solo 'consultar precio'","No mostrar precios"]},{id:"l5",t:"scale",q:"¿Qué tan urgente es tener el sitio online?",min:1,max:10,l0:"no es urgente",l1:"urgentísimo"},{id:"l6",t:"text",q:"¿Hay algo que definitivamente NO querés en el sitio?",ph:"Restricciones o preferencias fuertes."},{id:"l7",t:"single",q:"¿Ya tenés dominio propio?",opts:["Sí tengo dominio","No, voy a registrar uno","Con link de Netlify está bien"]},{id:"l8",t:"single",q:"¿Idioma principal del sitio?",opts:["Solo español","Español + inglés","Los dos prominentes"]}]},
  {id:"marca",title:"Identidad de Marca",sub:"Tu voz y tu diferencial",Icon:Star,color:D.o,qs:[{id:"m1",t:"text",q:"¿Cómo querés que te describan en tres palabras?",ph:"Las que mejor te representan."},{id:"m2",t:"single",q:"¿Cuál es el tono que va con vos?",opts:["Formal y técnico","Profesional pero cálido","Cercano y directo","Riguroso pero accesible"]},{id:"m3",t:"multi",q:"¿Con quién querés conectar principalmente?",opts:["Abogados y estudios","Juzgados directamente","Colegas psicólogos","Personas directamente","Academia"]},{id:"m4",t:"text",q:"Tu propuesta de valor en una sola frase.",ph:"La promesa de Espacio Ludens."},{id:"m5",t:"scale",q:"¿Cuán satisfecha estás con tu imagen online hoy?",min:1,max:10,l0:"muy insatisfecha",l1:"muy satisfecha"},{id:"m6",t:"text",q:"Tu historia en una línea. ¿Por qué hacés lo que hacés?",ph:"La versión honesta."},{id:"m7",t:"multi",q:"¿Qué cosas no van con tu marca?",opts:["El sensacionalismo","Lo superficial","Sin base ética","La masividad sin calidad"]},{id:"m8",t:"single",q:"¿Qué canal querés activar primero?",opts:["LinkedIn","Sitio web","Newsletter","YouTube"]}]},
  {id:"audiencia",title:"Tu Audiencia",sub:"A quién le hablás",Icon:Users,color:D.v,qs:[{id:"a1",t:"multi",q:"¿De quién recibís más consultas?",opts:["Abogados particulares","Estudios jurídicos","Defensa Pública","Fiscalía","Juzgados","Particulares"]},{id:"a2",t:"single",q:"¿Qué tipo de causa genera más trabajo?",opts:["Familia (tenencia, visitas)","Penal (daño psíquico)","Laboral","Civil (capacidad)","Violencia doméstica"]},{id:"a3",t:"scale",q:"¿Cuánto trabajo te cuesta conseguir nuevos casos?",min:1,max:10,l0:"llegan solos",l1:"me cuesta mucho"},{id:"a4",t:"multi",q:"¿Cuáles son tus fuentes de casos actuales?",opts:["Boca a boca","Colegio CPU","Google","Facebook","Colegas","Juzgados de oficio"]},{id:"a5",t:"single",q:"¿Cuántos casos activos tenés ahora?",opts:["Menos de 5","5-10","10-20","Más de 20"]},{id:"a6",t:"text",q:"¿Cómo es tu cliente ideal?",ph:"Sin filtros."},{id:"a7",t:"scale",q:"¿Cuánto volumen de trabajo querés el próximo año?",min:1,max:10,l0:"el mismo",l1:"el doble o más"},{id:"a8",t:"multi",q:"¿Qué tipos de casos preferirías recibir más?",opts:["Daño psíquico penal","Competencia parental","Capacidad civil","Segunda opinión","Formación/supervisión"]}]},
  {id:"operacion",title:"Operación y Flujo",sub:"Tu trabajo día a día",Icon:Settings,color:"#2DD4BF",qs:[{id:"op1",t:"single",q:"¿Cómo registrás tus casos activos?",opts:["Papel y cuaderno","Google Sheets / Excel","App específica","Nada estructurado"]},{id:"op2",t:"multi",q:"¿Qué partes del flujo te llevan más tiempo?",opts:["Leer el expediente","Coordinar fechas","Administrar tests","Corregir e interpretar","Redactar el informe","El cobro"]},{id:"op3",t:"scale",q:"¿Cuánto tiempo semanal en tareas administrativas?",min:1,max:10,l0:"menos de 1 hora",l1:"más de 8 horas"},{id:"op4",t:"single",q:"¿Cómo cobrás actualmente?",opts:["Transferencia bancaria","Efectivo","Mercado Pago","Via juzgado","Combinado"]},{id:"op5",t:"single",q:"¿Si automatizaras UNA cosa, cuál sería?",opts:["Estructura del informe","Cálculo de puntajes","Agenda y plazos","El cobro","Seguimiento de plazos"]},{id:"op6",t:"text",q:"¿Cuál es el cuello de botella más grande?",ph:"Lo que más te frena."},{id:"op7",t:"scale",q:"¿Qué tan organizada está tu carpeta de casos?",min:1,max:10,l0:"un caos",l1:"perfectamente organizada"},{id:"op8",t:"single",q:"¿Hacés supervisión de casos?",opts:["Sí, regularmente","A veces en casos complejos","Raramente","No tengo ese espacio"]}]},
  {id:"crecimiento",title:"Crecimiento",sub:"Hacia dónde va Espacio Ludens",Icon:TrendingUp,color:D.g,qs:[{id:"cr1",t:"single",q:"¿Qué querés que sea Espacio Ludens en 3 años?",opts:["Referente forense de Uruguay","Práctica de alta gama","Proyecto académico","Modelo con equipo"]},{id:"cr2",t:"scale",q:"¿Cuán clara tenés la dirección hoy?",min:1,max:10,l0:"muy difusa",l1:"muy clara"},{id:"cr3",t:"multi",q:"¿Qué iniciativas querías lanzar este año?",opts:["Ciclo de formación","Newsletter","Publicación académica","Columnas en medios","Taller para abogados","Supervisión grupal"]},{id:"cr4",t:"text",q:"¿Qué te frena más para crecer?",ph:"La respuesta honesta."},{id:"cr5",t:"scale",q:"¿Tiempo semanal disponible para crecimiento?",min:1,max:10,l0:"menos de 1 hora",l1:"más de 8 horas"},{id:"cr6",t:"multi",q:"¿En qué áreas querés formarte este año?",opts:["Neuropsicología forense","Instrumentos de validez","Trauma complejo","Evaluación de menores","Presentación oral"]},{id:"cr7",t:"scale",q:"En visibilidad, ¿dónde querés estar en 2 años?",min:1,max:10,l0:"bajo perfil",l1:"muy visible"},{id:"cr8",t:"text",q:"¿Qué le dirías a Cristian que es lo más urgente?",ph:"La cosa que cambiaría tu semana."}]}
];

function QuizSection({answers,setAnswers,completed,setCompleted}){
  const[cur,setCur]=useState(null);const[qi,setQi]=useState(0);const[vis,setVis]=useState(true);const[scr,setScr]=useState("menu");
  const quiz=BQ.find(q=>q.id===cur);const q=quiz?.qs[qi];const ans=(answers[cur]||{})[q?.id];const total=quiz?.qs.length||0;
  const go=useCallback((fwd)=>{setVis(false);setTimeout(()=>{if(fwd){if(qi<total-1)setQi(i=>i+1);else{setCompleted(p=>({...p,[cur]:true}));setScr("result");}}else{if(qi>0)setQi(i=>i-1);else setScr("menu");}setVis(true);},220);},[qi,total,cur,setCompleted]);
  useEffect(()=>{const h=e=>{if(e.key==="Enter"&&q?.t!=="text")go(true);if(e.key==="Backspace"&&q?.t!=="text"){e.preventDefault();go(false);}if((q?.t==="single"||q?.t==="multi")&&q?.opts){const i=e.key.toUpperCase().charCodeAt(0)-65;if(i>=0&&i<q.opts.length)pick(q.opts[i]);}};window.addEventListener("keydown",h);return()=>window.removeEventListener("keydown",h);},[q,ans,go]);
  const pick=(opt)=>{if(q.t==="single"){setAnswers(p=>({...p,[cur]:{...p[cur],[q.id]:opt}}));setTimeout(()=>go(true),380);}else{const c=ans||[];setAnswers(p=>({...p,[cur]:{...p[cur],[q.id]:c.includes(opt)?c.filter(x=>x!==opt):[...c,opt]}}));}};
  if(scr==="menu"){const doneN=Object.keys(completed).length;return <div style={{padding:"90px 28px 60px"}}><span style={{fontFamily:D.fM,fontSize:"11px",letterSpacing:".28em",color:"#F59E0B",display:"block",marginBottom:"12px",textTransform:"lowercase"}}>{doneN} de {BQ.length} completados</span><h2 style={{fontFamily:D.fD,fontSize:"clamp(24px,3.5vw,44px)",fontWeight:800,letterSpacing:"-.03em",marginBottom:"8px"}}>Contame más <span style={{color:"#F59E0B"}}>sobre vos</span>.</h2><p style={{color:D.t2,marginBottom:"24px"}}>Cada respuesta personaliza el sistema. Podés hacer los cuestionarios en cualquier orden.</p><div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(270px,1fr))",gap:"12px"}}>{BQ.map((q,i)=>{const done=!!completed[q.id];const Icon=q.Icon;const a=answers[q.id]||{};const pct=Math.round(Object.keys(a).filter(k=>{const v=a[k];return v&&(Array.isArray(v)?v.length>0:String(v).trim()!=="");}).length/q.qs.length*100);return <Card key={q.id} accent={q.color} tilt onClick={()=>{setCur(q.id);setQi(0);setScr("quiz");}} style={{padding:"22px",animation:`fadeUp .4s ${i*.07}s both`,position:"relative"}}>{done&&<div style={{position:"absolute",top:"13px",right:"14px",width:"22px",height:"22px",borderRadius:"50%",background:D.g,display:"flex",alignItems:"center",justifyContent:"center"}}><Check size={12} color="#000" strokeWidth={3}/></div>}<div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:"14px"}}><div style={{width:"42px",height:"42px",borderRadius:"12px",background:`${q.color}16`,border:`1px solid ${q.color}25`,display:"flex",alignItems:"center",justifyContent:"center"}}><Icon size={20} color={q.color}/></div><Ring pct={done?100:pct} color={q.color} size={44}/></div><div style={{fontFamily:D.fD,fontSize:"17px",fontWeight:700,marginBottom:"3px"}}>{q.title}</div><div style={{fontSize:"12.5px",color:D.t3,marginBottom:"10px"}}>{q.sub}</div><div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}><span style={{fontFamily:D.fM,fontSize:"11px",color:D.t3}}>{q.qs.length} preguntas</span><Tag color={q.color}>{done?"listo ✓":pct>0?`${pct}%`:"empezar →"}</Tag></div></Card>;})}
  </div></div>;}
  if(scr==="result"&&quiz){const a=answers[cur]||{};const filled=Object.keys(a).filter(k=>{const v=a[k];return v&&(Array.isArray(v)?v.length>0:String(v).trim()!=="");}).length;const next=BQ.find(q=>!completed[q.id]&&q.id!==cur);return <div style={{padding:"90px 28px 60px",maxWidth:"660px",margin:"0 auto"}}><div style={{width:"60px",height:"60px",borderRadius:"17px",background:`linear-gradient(135deg,${quiz.color}dd,${quiz.color})`,display:"flex",alignItems:"center",justifyContent:"center",marginBottom:"22px",boxShadow:`0 0 60px ${quiz.color}40`}}><Check size={26} color="#000" strokeWidth={3}/></div><h2 style={{fontFamily:D.fD,fontSize:"clamp(26px,4vw,44px)",fontWeight:800,marginBottom:"8px"}}>{quiz.title} · <span style={{color:quiz.color}}>listo.</span></h2><p style={{color:D.t2,marginBottom:"20px"}}>{filled} de {quiz.qs.length} respondidas.</p><Card style={{padding:"16px",marginBottom:"14px"}}>{quiz.qs.map(qi=>{const v=a[qi.id];if(!v||(Array.isArray(v)&&!v.length)||!String(v).trim())return null;return<div key={qi.id} style={{padding:"8px 0",borderBottom:`1px solid ${D.b1}`}}><div style={{fontSize:"11px",color:quiz.color,fontFamily:D.fM,marginBottom:"2px"}}>{qi.q.substring(0,55)}...</div><div style={{fontSize:"13.5px",color:D.t2}}>{Array.isArray(v)?v.join(" · "):String(v).substring(0,100)}</div></div>;})}
  </Card>{next&&<Card accent={next.color} onClick={()=>{setCur(next.id);setQi(0);setScr("quiz");}} style={{padding:"16px 20px",display:"flex",alignItems:"center",gap:"13px",marginBottom:"14px",cursor:"pointer"}}><div style={{width:"38px",height:"38px",borderRadius:"10px",background:`${next.color}16`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}><next.Icon size={19} color={next.color}/></div><div style={{flex:1}}><div style={{fontWeight:600,fontSize:"14.5px"}}>Siguiente: {next.title}</div><div style={{fontSize:"12px",color:D.t3}}>{next.sub}</div></div><ArrowRight size={17} color={next.color}/></Card>}<div style={{display:"flex",gap:"9px"}}><Btn onClick={()=>setScr("menu")}>ver todos los cuestionarios</Btn></div></div>;}
  if(!quiz||!q)return null;
  const color=quiz.color;
  return <div style={{padding:"80px 28px 48px",maxWidth:"680px",margin:"0 auto"}}><div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"22px"}}><Btn onClick={()=>go(false)} v="ghost" sz="sm" color={color}><ArrowLeft size={13}/>atrás</Btn><Ring pct={Math.round(qi/total*100)} color={color} size={40}/></div><div style={{display:"flex",gap:"4px",marginBottom:"24px"}}>{quiz.qs.map((_,i)=><div key={i} style={{height:"3px",flex:i===qi?3:1,borderRadius:"2px",background:i<qi?color:i===qi?color:D.b1,opacity:i===qi?1:.5,transition:"all .35s"}}/>)}</div>
  <div style={{opacity:vis?1:0,transform:vis?"none":"translateX(26px)",transition:"all .22s"}}>
    <div style={{fontFamily:D.fM,fontSize:"11px",letterSpacing:".2em",color,marginBottom:"16px",display:"flex",alignItems:"center",gap:"9px"}}><span style={{background:`${color}16`,border:`1px solid ${color}28`,padding:"3px 11px",borderRadius:"20px"}}>pregunta {qi+1} de {total}</span></div>
    <h2 style={{fontFamily:D.fD,fontSize:"clamp(21px,3.5vw,38px)",fontWeight:700,lineHeight:1.15,marginBottom:"22px",letterSpacing:"-.025em"}}>{q.q}</h2>
    {q.t==="single"&&<div style={{display:"flex",flexDirection:"column",gap:"8px"}}>{q.opts.map((o,i)=>{const sel=ans===o;return<div key={o} onClick={()=>pick(o)} style={{display:"flex",alignItems:"center",gap:"12px",padding:"12px 16px",borderRadius:"11px",border:`1.5px solid ${sel?color:D.b1}`,background:sel?`${color}12`:"rgba(255,255,255,.02)",cursor:"pointer",transform:sel?"translateX(6px)":"none",boxShadow:sel?`0 0 0 1px ${color}40`:"none",transition:"all .22s cubic-bezier(.34,1.56,.64,1)"}}><div style={{width:"24px",height:"24px",borderRadius:"50%",flexShrink:0,background:sel?color:D.s2,border:`1.5px solid ${sel?color:D.b2}`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:"10px",fontFamily:D.fM,color:sel?"#000":D.t3,transition:"all .2s"}}>{sel?<Check size={11} strokeWidth={3}/>:String.fromCharCode(65+i)}</div><span style={{fontSize:"14.5px",color:sel?D.t:D.t2,fontWeight:sel?600:400}}>{o}</span></div>;})}
    </div>}
    {q.t==="multi"&&<div><div style={{display:"flex",flexDirection:"column",gap:"8px"}}>{q.opts.map((o,i)=>{const sel=(ans||[]).includes(o);return<div key={o} onClick={()=>pick(o)} style={{display:"flex",alignItems:"center",gap:"12px",padding:"12px 16px",borderRadius:"11px",border:`1.5px solid ${sel?color:D.b1}`,background:sel?`${color}12`:"rgba(255,255,255,.02)",cursor:"pointer",boxShadow:sel?`0 0 0 1px ${color}40`:"none",transition:"all .22s"}}><div style={{width:"20px",height:"20px",borderRadius:"5px",flexShrink:0,background:sel?color:D.s2,border:`1.5px solid ${sel?color:D.b2}`,display:"flex",alignItems:"center",justifyContent:"center",transition:"all .2s"}}>{sel&&<Check size={10} color="#000" strokeWidth={3}/>}</div><span style={{fontSize:"14.5px",color:sel?D.t:D.t2,fontWeight:sel?600:400}}>{o}</span></div>;})}
    </div><p style={{fontFamily:D.fM,fontSize:"11px",color:D.t3,marginTop:"10px"}}>podés elegir varias</p></div>}
    {q.t==="scale"&&<div><div style={{display:"flex",gap:"7px",flexWrap:"wrap",marginBottom:"9px"}}>{Array.from({length:q.max-q.min+1}).map((_,i)=>{const n=q.min+i;const sel=ans===n;return<div key={n} onClick={()=>{setAnswers(p=>({...p,[cur]:{...p[cur],[q.id]:n}}));setTimeout(()=>go(true),360);}} style={{width:"46px",height:"46px",borderRadius:"11px",cursor:"pointer",border:`1.5px solid ${sel?color:D.b1}`,background:sel?`linear-gradient(135deg,${color}cc,${color}88)`:"rgba(255,255,255,.03)",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:D.fD,fontSize:"16px",fontWeight:700,color:sel?"#000":D.t3,transform:sel?"scale(1.12)":"scale(1)",boxShadow:sel?`0 0 0 1.5px ${color},0 0 22px ${color}40`:"none",transition:"all .22s cubic-bezier(.34,1.56,.64,1)"}}>{n}</div>;})}
    </div><div style={{display:"flex",justifyContent:"space-between",fontFamily:D.fM,fontSize:"11px",color:D.t3}}><span>{q.l0}</span><span>{q.l1}</span></div></div>}
    {q.t==="text"&&<textarea value={ans||""} onChange={e=>setAnswers(p=>({...p,[cur]:{...p[cur],[q.id]:e.target.value}}))} placeholder={q.ph||"Escribí acá."} rows={4} style={{width:"100%",background:"rgba(255,255,255,.03)",border:`1.5px solid ${D.b1}`,borderRadius:"13px",padding:"15px 18px",color:D.t,fontFamily:D.fB,fontSize:"15px",lineHeight:1.6,resize:"none",outline:"none"}} onFocus={e=>{e.target.style.borderColor=color;e.target.style.boxShadow=`0 0 0 3px ${color}14`;}} onBlur={e=>{e.target.style.borderColor=D.b1;e.target.style.boxShadow="none";}}/>}
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginTop:"26px"}}>
      <Btn onClick={()=>go(false)} v="ghost" sz="sm" color={color}><ArrowLeft size={13}/>anterior</Btn>
      <Btn onClick={()=>go(true)} v={qi===total-1?"primary":"glow"} sz="sm" color={color}>{qi===total-1?"finalizar ✓":"siguiente"}<ArrowRight size={13}/></Btn>
    </div>
  </div></div>;
}

function ManualSection(){const items=[{icon:"🔑",t:"Acceso",d:"Abrís el link en Chrome. La primera vez te registrás. Cristian recibe un aviso y se activa tu acceso."},{icon:"🌌",t:"Galaxia",d:"Al entrar ves la galaxia. Cada planeta es una sección. Tocás para ir directo o usás el menú lateral."},{icon:"🗺",t:"Roadmap",d:"Desde la galaxia podés ver el roadmap — el camino paso a paso para lanzar todo."},{icon:"📋",t:"Cuestionarios",d:"5 formularios. Completarlos es lo más importante: con tus respuestas Cristian personaliza todo."},{icon:"🧪",t:"Tests periciales",d:"16 módulos. Los datos de pacientes se guardan solo en TU computadora. Nunca salen a internet."},{icon:"📊",t:"Dashboard",d:"Tu panel. Muestra el estado de todo y las acciones urgentes ordenadas por impacto."},{icon:"💬",t:"Chat de ayuda",d:"Botón verde abajo a la derecha. Preguntale cualquier cosa sobre cómo usar la plataforma."},{icon:"📤",t:"Reporte a Cristian",d:"Cuando terminás cuestionarios, 'Enviar a Cristian' manda el reporte directamente a su email."},{icon:"💾",t:"Guardado automático",d:"Todo se guarda solo en tu navegador. Cerrás y cuando volvés, está todo donde lo dejaste."}];
return <div style={{padding:"90px 28px 60px"}}><span style={{fontFamily:D.fM,fontSize:"11px",letterSpacing:".28em",color:D.t2,display:"block",marginBottom:"12px",textTransform:"lowercase"}}>manual · cómo usar la plataforma</span><h2 style={{fontFamily:D.fD,fontSize:"clamp(24px,3.5vw,44px)",fontWeight:800,letterSpacing:"-.03em",marginBottom:"8px"}}>Manual <span style={{color:D.gl}}>rápido</span>.</h2><p style={{color:D.t2,marginBottom:"24px"}}>Nueve puntos. Todo lo que necesitás saber para usar la plataforma sola.</p><div style={{display:"flex",flexDirection:"column",gap:"9px"}}>{items.map((it,i)=><Card key={it.t} style={{padding:"14px 18px",display:"flex",gap:"13px",alignItems:"flex-start",animation:`fadeUp .3s ${i*.04}s both`}}><span style={{fontSize:"22px",flexShrink:0}}>{it.icon}</span><div><div style={{fontWeight:600,fontSize:"15px",marginBottom:"3px"}}>{it.t}</div><div style={{fontSize:"13px",color:D.t2,lineHeight:1.6}}>{it.d}</div></div></Card>)}</div></div>;}

function ReportSection({answers,completed}){
  const[copied,setCopied]=useState(false);
  const build=()=>{let t="=".repeat(48)+"\nESPACIO LUDENS — REPORTE COMPLETO\nMag. Lic. Psic. Magdalena Pereira Layerle\nTrabajo de Cristian Montiel\nFecha: "+new Date().toLocaleString("es-UY")+"\n"+"=".repeat(48)+"\n\nDAVERIFICADOS:\n• "+MAGUI.deg1+"\n• "+MAGUI.deg2+"\n• "+MAGUI.exp+"+ años · "+MAGUI.city+"\n• Arancel: $"+MAGUI.pricePer.toLocaleString()+" UYU/hora pericial + IVA\n• "+MAGUI.fbFollowers+" seguidores Facebook\n• "+MAGUI.tests+" tests en el sistema\n\n";BQ.forEach(quiz=>{const a=answers[quiz.id];if(!a||!Object.keys(a).length)return;t+="\n"+quiz.title.toUpperCase()+"\n"+"─".repeat(36)+"\n";quiz.qs.forEach(qi=>{const v=a[qi.id];if(!v||(Array.isArray(v)&&!v.length)||!String(v).trim())return;t+="\n"+qi.q+"\n→ "+(Array.isArray(v)?v.join(" | "):v)+"\n";});});return t;};
  const tQ=BQ.reduce((a,q)=>a+q.qs.length,0);const tA=BQ.reduce((a,q)=>{const a2=answers[q.id]||{};return a+Object.keys(a2).filter(k=>{const v=a2[k];return v&&(Array.isArray(v)?v.length>0:String(v).trim()!=="");}).length;},0);
  return <div style={{padding:"90px 28px 60px",maxWidth:"680px",margin:"0 auto"}}><span style={{fontFamily:D.fM,fontSize:"11px",letterSpacing:".28em",color:D.gl,display:"block",marginBottom:"12px",textTransform:"lowercase"}}>reporte · exportar para cristian</span><h2 style={{fontFamily:D.fD,fontSize:"clamp(28px,4vw,48px)",fontWeight:800,letterSpacing:"-.03em",marginBottom:"8px"}}>Tu <span style={{color:D.gl}}>reporte</span>.</h2><p style={{color:D.t2,marginBottom:"22px"}}>Listo para Cristian.</p><div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:"10px",marginBottom:"20px"}}>{[[Object.keys(completed).length,`de ${BQ.length} quizzes`],[tA,"respuestas"],[`${Math.round(tA/tQ*100)}%`,"progreso"]].map(([n,l])=><Card key={l} style={{padding:"14px",textAlign:"center"}}><div style={{fontFamily:D.fD,fontSize:"32px",fontWeight:800,background:`linear-gradient(135deg,${D.gl},${D.ol})`,WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>{n}</div><div style={{fontFamily:D.fM,fontSize:"10px",color:D.t3,marginTop:"4px"}}>{l}</div></Card>)}</div>
  <div style={{display:"flex",gap:"9px",marginBottom:"18px",flexWrap:"wrap"}}><Btn onClick={()=>{navigator.clipboard?.writeText(build()).then(()=>{setCopied(true);setTimeout(()=>setCopied(false),2000)});}}>{copied?<><Check size={13}/>copiado</>:<><Copy size={13}/>copiar</>}</Btn><Btn v="glow" onClick={()=>{const b=new Blob([build()],{type:"text/plain"});const u=URL.createObjectURL(b);const a=document.createElement("a");a.href=u;a.download=`reporte-espacio-ludens-${new Date().toISOString().slice(0,10)}.txt`;a.click();URL.revokeObjectURL(u);}}><Download size={13}/>descargar</Btn><Btn v="secondary" onClick={()=>{window.location.href=`mailto:${CRISTIAN_EMAIL}?subject=Reporte+Espacio+Ludens&body=${encodeURIComponent(build().substring(0,2000))}`}}><Mail size={13}/>email a Cristian</Btn></div>
  <Card style={{padding:"14px 18px",background:"rgba(139,32,32,.04)",borderColor:"rgba(139,32,32,.2)"}}><div style={{fontFamily:D.fM,fontSize:"10px",letterSpacing:".16em",textTransform:"uppercase",color:"#E85A5A",marginBottom:"5px"}}>privacidad</div><p style={{fontSize:"13.5px",color:D.t2,lineHeight:1.6}}>Solo contiene tu evaluación de marca y negocios. Nunca datos de pacientes. Solo se comparte con Cristian.</p></Card></div>;
}

function MainApp({user,onGalaxy,onRoadmap}){
  const[sec,setSec]=useState("dashboard");const[answers,setAnswers]=useState({});const[completed,setCompleted]=useState({});
  useEffect(()=>{try{const s=localStorage.getItem("el_state");if(s){const p=JSON.parse(s);setAnswers(p.a||{});setCompleted(p.c||{});};}catch(e){};},[]);
  useEffect(()=>{try{localStorage.setItem("el_state",JSON.stringify({a:answers,c:completed}));}catch(e){};},[answers,completed]);
  const curColor=NAVS.find(n=>n.id===sec)?.color||D.g;
  const render=()=>{switch(sec){case"dashboard":return <DashSection onNavigate={setSec} user={user}/>;case"website":return <WebSection/>;case"linkedin":return <LISection/>;case"whatsapp":return <WASection/>;case"agenda":return <AgSection/>;case"seo":return <SeoSection/>;case"tests":return <TestsSection/>;case"questionnaire":return <QuizSection answers={answers} setAnswers={setAnswers} completed={completed} setCompleted={setCompleted}/>;case"manual":return <ManualSection/>;case"report":return <ReportSection answers={answers} completed={completed}/>;default:return null;}};
  return <div style={{minHeight:"100vh",background:D.bg,display:"flex"}}>
    <Aurora color={curColor}/>
    <div style={{position:"fixed",top:0,left:0,right:0,height:"2px",background:"rgba(255,255,255,.04)",zIndex:100}}><div style={{height:"100%",width:"60%",background:`linear-gradient(90deg,${D.g},${curColor})`,transition:"width .7s",boxShadow:`0 0 14px ${curColor}`}}/></div>
    <Sidebar sec={sec} setSec={setSec} onGalaxy={onGalaxy} onRoadmap={onRoadmap}/>
    <div style={{flex:1,marginLeft:"62px",minHeight:"100vh",position:"relative",zIndex:1,overflowY:"auto"}} key={sec}><div style={{animation:"fadeIn .3s both"}}>{render()}</div></div>
    <ChatBot/>
  </div>;
}

export default function App(){
  const[phase,setPhase]=useState("loading");const[user,setUser]=useState(null);
  useEffect(()=>{const s=document.createElement("style");s.textContent=CSS;document.head.appendChild(s);try{const u=JSON.parse(localStorage.getItem("el_user"));if(u?.email){setUser(u);setPhase("galaxy");}else setPhase("register");}catch(e){setPhase("register");}return()=>document.head.removeChild(s);},[]);
  if(phase==="loading")return <div style={{minHeight:"100vh",background:D.bg,display:"flex",alignItems:"center",justifyContent:"center"}}><div style={{width:"36px",height:"36px",borderRadius:"50%",border:`2px solid rgba(255,255,255,.1)`,borderTop:`2px solid ${D.g}`,animation:"spinSlow .7s linear infinite"}}/></div>;
  if(phase==="register")return <RegisterGate onComplete={u=>{setUser(u);setPhase("welcome");}}/>;
  if(phase==="welcome")return <WelcomeAnim user={user} onComplete={()=>setPhase("galaxy")}/>;
  if(phase==="galaxy")return <Galaxy onNavigate={id=>{setPhase("app");}} onRoadmap={()=>setPhase("roadmap")}/>;
  if(phase==="roadmap")return <Roadmap onNavigate={id=>{setPhase("app");}} onBack={()=>setPhase("galaxy")}/>;
  return <MainApp user={user} onGalaxy={()=>setPhase("galaxy")} onRoadmap={()=>setPhase("roadmap")}/>;
}
