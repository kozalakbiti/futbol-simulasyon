// ══════════════════════════════════════════════════════════
// 3D MAÇ ÖĞRETİCİSİ — ilk 3D maçta bir kez açılan 4 adımlı görsel rehber
//   MatchOverlay ilk açılışta (MATCH_TUTORIAL_KEY yoksa) gösterir ve maç akışını
//   duraklatır; üst bardaki "?" ve Oyun Rehberi'ndeki düğme ile tekrar açılır.
//   Yalnız görsel/metin: maç fiziğine, kilit an mantığına dokunmaz.
// ══════════════════════════════════════════════════════════
const MATCH_TUTORIAL_KEY="fcym_match_tutorial_seen";
function hasSeenMatchTutorial(){
  try{ return !!localStorage.getItem(MATCH_TUTORIAL_KEY); }catch(_){ return true; } // depolama yoksa rahatsız etme
}
function markMatchTutorialSeen(){
  try{ localStorage.setItem(MATCH_TUTORIAL_KEY,"1"); }catch(_){}
}

// Her adım: ikon, başlık, kısa madde listesi, ipucu, svg sahne anahtarı, vurgu rengi
const MATCH_TUTORIAL_STEPS=[
  {icon:"🏃",title:"Top Sürme & Koşu Yönü",col:"#2ecc71",scene:"drib",
    pts:["Topa sahip oyuncuya basılı tut, parmağını koşmak istediğin yönün TERSİNE çek.",
      "Yeşil ok koşu yönüdür; parmak ekrandayken oyuncu o yöne sürer, kaldırınca durur.",
      "Kaydırarak yön değiştir, rakibin yanından geçerek çalım at."],
    tip:"Açık oyunda geri çekiş asla şut değildir — güvenle sür."},
  {icon:"🎯",title:"Pas & Ara Pası",col:"#4da6ff",scene:"pass",
    pts:["PAS düğmesi → arkadaşların parlar; birine dokun = yerden pas.",
      "Arkadaşından boş alana sürükle → noktalı koşu rotası çizilir.",
      "Rotadaki boş alana dokun = koşunun önüne ara pası. LOB ile top rakiplerin üstünden gider."],
    tip:"Pas sınırı yok: her başarılı pas kilit anın süresini biraz uzatır."},
  {icon:"⚽",title:"Şut & Falso",col:"#ffd060",scene:"shot",
    pts:["ŞUT düğmesi → kamera topun arkasına iner (vuruş ekranı).",
      "Topun ORTASINA dokun = düz · SAĞ kenarı = sola kavis · SOL kenarı = sağa kavis.",
      "Altı = aşırtma, üstü = sert düşen vuruş. ~4 sn dokunmazsan düz vurulur.",
      "Duran topta (frikik/penaltı) sabit topa bas, geri çek (kırmızı ok = şiddet), bırak."],
    tip:"Yüksek OVR'li oyuncu daha isabetli ve sert vurur."},
  {icon:"🛡️",title:"Savunma & Pres (3 sn)",col:"#ff6b5b",scene:"press",
    pts:["Savunma anında savunmacından topla gelen rakibe ok çiz: kısa (yeşil) = ayakta müdahale, uzun (kırmızı) = kayarak.",
      "Topu kaptırırsan 3 saniyelik PRES penceresi açılır: topu alan rakibe dokun / basılı tut.",
      "Üst bardaki hız düğmeleri: 🎮 Yavaş = kilit anlar sende, ⚡ Hızlı = maçı anında bitir."],
    tip:"Arkadan kayarak müdahale faul riski taşır — açıyı iyi seç."},
];

// Küçük animasyonlu saha çizimleri (SVG + CSS keyframes)
function MatchTutorialScene({scene,col}){
  const pitch=(
    <g>
      <rect x="0" y="0" width="240" height="130" rx="10" fill="#0f5a2e"/>
      {[0,1,2,3,4,5].map(i=><rect key={i} x={i*40} y="0" width="20" height="130" fill="rgba(255,255,255,.04)"/>)}
      <rect x="6" y="6" width="228" height="118" rx="4" fill="none" stroke="rgba(255,255,255,.45)" strokeWidth="1.2"/>
      <line x1="120" y1="6" x2="120" y2="124" stroke="rgba(255,255,255,.45)" strokeWidth="1.2"/>
      <circle cx="120" cy="65" r="16" fill="none" stroke="rgba(255,255,255,.45)" strokeWidth="1.2"/>
      <rect x="196" y="38" width="38" height="54" fill="none" stroke="rgba(255,255,255,.45)" strokeWidth="1.2"/>
      <rect x="232" y="52" width="6" height="26" fill="rgba(255,255,255,.75)"/>
    </g>
  );
  const me=(x,y,k)=><g key={k}><circle cx={x} cy={y} r="6" fill="#2485ff" stroke="#fff" strokeWidth="1.5"/></g>;
  const opp=(x,y,k)=><g key={k}><circle cx={x} cy={y} r="6" fill="#e74c3c" stroke="#fff" strokeWidth="1.5"/></g>;
  const finger=(cls)=><g className={cls}><circle r="9" fill="rgba(255,255,255,.25)" stroke="#fff" strokeWidth="1.5"/><circle r="3" fill="#fff"/></g>;
  let body=null;
  if(scene==="drib") body=(
    <g>
      {opp(150,58,"o1")}{opp(178,82,"o2")}
      <g className="mt-drib-run">{me(70,65,"m")}<circle cx="78" cy="69" r="3" fill="#fff"/></g>
      <g className="mt-drib-arrow"><line x1="70" y1="65" x2="108" y2="50" stroke="#2ecc71" strokeWidth="3" strokeLinecap="round"/>
        <polygon points="108,50 99,49 103,57" fill="#2ecc71"/></g>
      <g transform="translate(46,76)">{finger("mt-drib-finger")}</g>
    </g>);
  if(scene==="pass") body=(
    <g>
      {me(60,70,"a")}<circle cx="67" cy="72" r="3" fill="#fff" className="mt-pass-ball"/>
      <g className="mt-glow">{me(130,40,"b")}{me(140,98,"c")}</g>
      {opp(100,60,"o1")}{opp(170,70,"o2")}
      <path d="M140 98 Q170 110 196 90" fill="none" stroke="#fff" strokeWidth="2" strokeDasharray="4 4" className="mt-dash"/>
      <g transform="translate(130,40)">{finger("mt-tap")}</g>
    </g>);
  if(scene==="shot") body=(
    <g>
      <rect x="0" y="0" width="240" height="130" rx="10" fill="#0d3b22"/>
      <rect x="60" y="14" width="120" height="50" fill="none" stroke="#fff" strokeWidth="3"/>
      {[0,1,2,3,4,5,6,7].map(i=><line key={i} x1={60+i*17} y1="14" x2={60+i*17} y2="64" stroke="rgba(255,255,255,.18)"/>)}
      <circle cx="120" cy="56" r="7" fill="#ffd060" stroke="#fff"/>
      <path d="M120 112 Q60 70 158 26" fill="none" stroke={col} strokeWidth="2" strokeDasharray="3 4" className="mt-dash"/>
      <circle cx="120" cy="112" r="13" fill="#fff" stroke="#222" strokeWidth="1.5" className="mt-shot-ball"/>
      <circle cx="132" cy="112" r="2.5" fill={col}/>
      <g transform="translate(132,112)">{finger("mt-tap")}</g>
      <text x="200" y="118" fill="#fff" fontSize="9" fontWeight="700">sağ = ↶</text>
    </g>);
  if(scene==="press") body=(
    <g>
      {me(150,40,"a")}{me(176,92,"b")}
      <g className="mt-press-opp">{opp(110,65,"o")}<circle cx="117" cy="68" r="3" fill="#fff"/></g>
      <circle cx="110" cy="65" r="12" fill="none" stroke="#ff4d3d" strokeWidth="2" className="mt-ring"/>
      <line x1="150" y1="40" x2="118" y2="60" stroke="#2ecc71" strokeWidth="3" strokeLinecap="round" className="mt-drib-arrow"/>
      <g transform="translate(110,65)">{finger("mt-tap")}</g>
      <g transform="translate(24,22)">
        <circle r="13" fill="rgba(0,0,0,.45)" stroke="#ff6b5b" strokeWidth="2"/>
        <text x="0" y="4" fill="#fff" fontSize="11" fontWeight="800" textAnchor="middle" className="mt-count">3</text>
      </g>
    </g>);
  return(
    <svg viewBox="0 0 240 130" style={{width:"100%",height:"auto",display:"block",borderRadius:10}}>
      {scene!=="shot"&&pitch}{body}
    </svg>
  );
}

const MATCH_TUTORIAL_CSS=`
@keyframes mtFinger{0%,100%{transform:translate(0,0)}50%{transform:translate(-22px,12px)}}
@keyframes mtArrow{0%,100%{opacity:.35}50%{opacity:1}}
@keyframes mtRun{0%{transform:translate(0,0)}100%{transform:translate(34px,-14px)}}
@keyframes mtTap{0%,100%{transform:scale(1);opacity:.9}50%{transform:scale(.7);opacity:1}}
@keyframes mtGlow{0%,100%{opacity:.65}50%{opacity:1}}
@keyframes mtDash{to{stroke-dashoffset:-16}}
@keyframes mtBall{0%,100%{transform:translate(0,0)}60%{transform:translate(60px,-30px)}}
@keyframes mtRing{0%{r:8;opacity:1}100%{r:20;opacity:0}}
@keyframes mtIn{from{opacity:0;transform:translateY(12px) scale(.97)}to{opacity:1;transform:none}}
.mt-drib-finger{animation:mtFinger 1.8s ease-in-out infinite}
.mt-drib-arrow{animation:mtArrow 1.8s ease-in-out infinite}
.mt-drib-run{animation:mtRun 1.8s ease-in-out infinite alternate}
.mt-tap{animation:mtTap 1.1s ease-in-out infinite;transform-box:fill-box;transform-origin:center}
.mt-glow{animation:mtGlow 1.1s ease-in-out infinite}
.mt-dash{animation:mtDash .8s linear infinite}
.mt-pass-ball{animation:mtBall 2.2s ease-in-out infinite}
.mt-shot-ball{animation:mtTap 1.4s ease-in-out infinite;transform-box:fill-box;transform-origin:center}
.mt-ring{animation:mtRing 1s ease-out infinite}
.mt-press-opp{animation:mtTap 1s ease-in-out infinite;transform-box:fill-box;transform-origin:center}
.mt-card{animation:mtIn .3s ease}
`;

// onClose(completed): "Anladım / Başla" → true, "Atla" → false (ikisi de bayrağı kaydeder)
function MatchTutorial3D({onClose,zIndex=9000}){
  const [step,setStep]=useState(0);
  const cur=MATCH_TUTORIAL_STEPS[step];
  const total=MATCH_TUTORIAL_STEPS.length;
  const isLast=step===total-1;
  const close=(done)=>{ markMatchTutorialSeen(); onClose&&onClose(done); };
  return(
    <div onClick={e=>e.stopPropagation()} style={{position:"fixed",inset:0,zIndex,background:"rgba(2,8,18,.82)",
      display:"flex",alignItems:"center",justifyContent:"center",padding:14,backdropFilter:"blur(3px)"}}>
      <style>{MATCH_TUTORIAL_CSS}</style>
      <div key={step} className="mt-card" style={{width:"100%",maxWidth:380,maxHeight:"calc(100vh - 40px)",overflowY:"auto",
        background:"linear-gradient(180deg,#10223f,#081325)",border:`1px solid ${cur.col}55`,borderRadius:16,
        boxShadow:`0 24px 60px rgba(0,0,0,.85),0 0 0 1px ${cur.col}22`}}>
        <div style={{height:4,background:cur.col,width:`${((step+1)/total)*100}%`,transition:"width .35s"}}/>
        <div style={{padding:"12px 16px 14px"}}>
          <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:8}}>
            <span style={{fontSize:".46rem",letterSpacing:2,fontWeight:800,color:cur.col,textTransform:"uppercase"}}>
              Maç Nasıl Oynanır? · {step+1}/{total}</span>
            <button onClick={()=>close(false)} style={{background:"none",border:"none",color:"#9fb3c8",cursor:"pointer",
              fontFamily:"inherit",fontSize:".52rem",fontWeight:700,padding:"4px 6px"}}>Atla ✕</button>
          </div>
          <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:10}}>
            <span style={{width:36,height:36,borderRadius:10,display:"inline-flex",alignItems:"center",justifyContent:"center",
              fontSize:"1.2rem",background:`${cur.col}22`,border:`1px solid ${cur.col}66`}}>{cur.icon}</span>
            <span style={{fontSize:".8rem",fontWeight:800,color:"#f3f7ff"}}>{cur.title}</span>
          </div>
          <div style={{border:"1px solid rgba(255,255,255,.12)",borderRadius:10,overflow:"hidden",marginBottom:10}}>
            <MatchTutorialScene scene={cur.scene} col={cur.col}/>
          </div>
          {cur.pts.map((t,i)=>(
            <div key={i} style={{display:"flex",gap:6,fontSize:".54rem",color:"#d6e2f5",lineHeight:1.55,marginBottom:5}}>
              <span style={{color:cur.col,fontWeight:900,flexShrink:0}}>›</span><span>{t}</span>
            </div>
          ))}
          <div style={{marginTop:6,padding:"7px 10px",borderRadius:8,background:"rgba(46,204,113,.1)",
            border:"1px solid rgba(46,204,113,.3)",fontSize:".5rem",color:"#9ff0bf",fontWeight:600,lineHeight:1.5}}>💡 {cur.tip}</div>
          <div style={{display:"flex",justifyContent:"center",gap:5,margin:"12px 0"}}>
            {MATCH_TUTORIAL_STEPS.map((s,i)=>(
              <div key={i} onClick={()=>setStep(i)} style={{width:i===step?18:6,height:6,borderRadius:3,cursor:"pointer",
                background:i===step?cur.col:i<step?"#30e070":"rgba(255,255,255,.2)",transition:"all .3s"}}/>
            ))}
          </div>
          <div style={{display:"flex",gap:8}}>
            {step>0&&<button onClick={()=>setStep(s=>s-1)} style={{flex:1,padding:"10px 0",minHeight:40,borderRadius:10,
              border:"1px solid rgba(255,255,255,.18)",background:"rgba(255,255,255,.05)",color:"#d6e2f5",
              fontSize:".58rem",fontWeight:600,cursor:"pointer",fontFamily:"inherit"}}>← Geri</button>}
            <button onClick={()=>isLast?close(true):setStep(s=>s+1)} style={{flex:2,padding:"10px 0",minHeight:40,borderRadius:10,
              border:"none",background:isLast?"linear-gradient(135deg,#1a8449,#2ecc71)":"linear-gradient(135deg,#1a6ed8,#2485ff)",
              color:"#fff",fontSize:".62rem",fontWeight:800,cursor:"pointer",fontFamily:"inherit"}}>
              {isLast?"✔ Anladım / Başla":"İleri →"}</button>
          </div>
        </div>
      </div>
    </div>
  );
}
