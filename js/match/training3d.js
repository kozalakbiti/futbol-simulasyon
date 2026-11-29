// ══════════════════════════════════════════════════════════
// UYGULAMALI 3D MAÇ EĞİTİMİ (Antrenman) — isteğe bağlı, Oyun Rehberi'nden açılır
//   Mevcut 3D kilit an sahnesi (InteractiveMoment3D) puan/lig kaydı OLMADAN açılır.
//   Görev başarısı denetleyicinin salt okunur getState() çıktısından izlenir (onCtrl);
//   maç fiziğine / sonuç hesaplarına dokunulmaz, hiçbir sonuç maça ya da kayda yazılmaz.
//   Hedef işaretleri: sahnede parlayan halka (kendi mesh'i) + ekranda el ikonu (DOM).
// ══════════════════════════════════════════════════════════
const TRAINING3D_PLAYER={n:"Kaan Akdeniz",pos:"ST",ovr:80,spd:78,sht:80,pas:78,def:62,att:80};
const TRAINING3D_DEFENDER={n:"Emre Tunalı",pos:"CB",ovr:80,spd:72,sht:50,pas:66,def:82,att:50};
// Kurgusal antrenman kadrosu (yalnız saha etiketleri için)
const TRAINING3D_MATES=[["Mert Ilgaz","ST"],["Can Yamaçlı","LW"],["Arda Serin","RW"],["Barış Okyay","CAM"],
  ["Deniz Kılınç","CM"],["Onat Sarp","CB"],["Efe Duru","LB"],["Umut Ekin","RB"]].map(([n,pos])=>({n,pos,ovr:76}));

// Görevler: type = kilit an düzeni · check(s,ctx) = sahada başarı · resolveOk(res) = an bittiğinde başarı
const TRAINING3D_TASKS=[
  {key:"pass",icon:"🎯",title:"Pas & Ara Pası",type:"counter",col:"#4da6ff",
    say:"Önce paslaşalım! PAS düğmesine bas, sonra parlayan arkadaşına dokun. Boş alana dokunursan ara pası atarsın.",
    ok:"Harika pas! Top ayağında kaldı.",
    check:(s,c)=>s.passes>c.p0&&s.phase==="play"&&s.ctl!==c.ctl0},
  {key:"run",icon:"✏️",title:"Koşu Yolu & Ara Pası",type:"through",col:"#a78bfa",
    say:"Parlayan topsuz arkadaşından İLERİYE parmağını sürükle: noktalı koşu yolu çizilir. Sonra rotaya dokunup önüne ara pası at.",
    ok:"Mükemmel! Koşu yoluna isabetli ara pası.",
    check:(s,c)=>{ if(s.passes===c.p0) (s.runs||[]).forEach(r=>c.runSet.add(r.idx));
      return c.runSet.size>0&&s.passes>c.p0&&s.phase==="play"&&c.runSet.has(s.ctl); }},
  {key:"drib",icon:"🏃",title:"Top Sürme",type:"counter",col:"#2ecc71",
    say:"Topla oynayan oyuncuna basılı tut ve parmağını TERS yöne çek: yeşil ok yönünde sürer. Parlayan halkaya kadar topu sür!",
    ok:"Süper sürüş! Hedef bölgeye ulaştın.",
    check:(s,c)=>{ const a=s.home&&s.home[s.ctl]; return !!a&&s.passes===c.p0&&s.ctl===c.ctl0&&!s.outcome&&
      Math.hypot(a.x-c.tx,a.z-c.tz)<4; }},
  {key:"shot",icon:"⚽",title:"Şut & Falso",type:"longshot",col:"#ffd060",
    say:"Ceza sahası önündesin. ŞUT'a bas; vuruş ekranında topun KENARINA dokun, falso ver ve köşeye gol at!",
    ok:"GOL! Falsolu vuruş ağlarda.",
    resolveOk:(r)=>!!r.goalScored},
  {key:"press",icon:"🛡️",title:"Savunma & Pres (3 sn)",type:"tackle",col:"#ff6b5b",
    say:"Rakip hücumda! Savunmacından topla gelen rakibe ok çiz ve doğru anda bırak. Topu kaptırırsan 3 sn içinde rakibe dokunarak pres yap.",
    ok:"Top kazanıldı! Savunma tamam.",
    resolveOk:(r)=>!!r.success&&!r.goalConceded},
];

function Training3D({onExit}){
  const [step,setStep]=useState(0);
  const [attempt,setAttempt]=useState(0);
  const [status,setStatus]=useState("play");   // play | ok | fail | done | error
  const [bubble,setBubble]=useState(TRAINING3D_TASKS[0].say);
  const task=TRAINING3D_TASKS[Math.min(step,TRAINING3D_TASKS.length-1)];
  const statusRef=useRef("play"); statusRef.current=status;
  const ctxRef=useRef(null);        // {ctrl,api,p0,ctl0,tx,tz,runSet,mi}
  const markRef=useRef(null);       // {cleanup}
  const handRef=useRef(null);
  const timersRef=useRef([]);
  // Tek WebGL context: eğitim açıkken kampüs renderer'ı bırakılır (three3d.js webgl3dMatchScene)
  React.useLayoutEffect(()=>{
    if(typeof webgl3dMatchScene!=="function") return;
    webgl3dMatchScene(1);
    return()=>webgl3dMatchScene(-1);
  },[]);
  const webgl=typeof hasWebGLSupport!=="function"||hasWebGLSupport();
  const later=(ms,fn)=>{ timersRef.current.push(setTimeout(fn,ms)); };
  useEffect(()=>()=>{ timersRef.current.forEach(clearTimeout); clearMark(); },[]);

  const clearMark=()=>{ const m=markRef.current; markRef.current=null; if(m) try{ m.cleanup(); }catch(_){} };

  // Görev geçti → kısa kutlama, sonraki göreve (son görevde "Eğitim Tamamlandı!")
  const pass=()=>{
    if(statusRef.current!=="play") return;
    statusRef.current="ok"; setStatus("ok"); setBubble("✅ "+task.ok);
    clearMark();
    later(1700,()=>{
      ctxRef.current=null;
      if(step>=TRAINING3D_TASKS.length-1){ setStatus("done"); return; }
      const n=step+1; setStep(n); setAttempt(a=>a+1); setStatus("play"); setBubble(TRAINING3D_TASKS[n].say);
    });
  };
  const retry=(msg)=>{
    if(statusRef.current!=="play") return;
    statusRef.current="fail"; setStatus("fail"); setBubble(msg||"Olmadı — bir daha deneyelim! 💪");
    clearMark();
    later(1500,()=>{ ctxRef.current=null; setAttempt(a=>a+1); setStatus("play"); setBubble(task.say); });
  };

  // Sahnede başarı takibi (salt okunur durum; görev 1–3)
  useEffect(()=>{
    if(status!=="play"||!task.check) return;
    const iv=setInterval(()=>{
      const c=ctxRef.current; if(!c||!c.ctrl||statusRef.current!=="play") return;
      let s=null; try{ s=c.ctrl.getState(); }catch(_){ return; }
      if(!s) return;
      if(task.check(s,c)) pass();
    },150);
    return()=>clearInterval(iv);
  },[status,step,attempt]);

  // Hedef: dünya koordinatı (her karede). null → işaret gizli
  const targetOf=(s,c)=>{
    if(!s||s.phase==="strike"||s.outcome) return null;
    const H=s.home||[];
    if(task.key==="drib") return {x:c.tx,z:c.tz};
    if(task.key==="press") return s.att?{x:s.att.x,z:s.att.z}:null;
    if(task.key==="shot") { const a=H[s.ctl]; return a?{x:a.x,z:a.z}:null; }
    if(c.mi<0||!H[c.mi]||s.ctl===c.mi) return null;
    return {x:H[c.mi].x,z:H[c.mi].z};
  };

  const onCtrl=(ctrl,api)=>{
    clearMark();
    let s=null; try{ s=ctrl.getState(); }catch(_){}
    if(!s) return;
    const H=s.home||[], a0=H[s.ctl]||{x:0,z:0};
    // Hedef arkadaş: pas → en yakın, koşu yolu → en ileri (topsuz, kaleci değil)
    let mi=-1, best=task.key==="run"?-1e9:1e9;
    H.forEach((m,i)=>{ if(i===s.ctl||m.kind==="gk") return;
      if(task.key==="run"){ if(m.x>best){ best=m.x; mi=i; } }
      else { const d=Math.hypot(m.x-a0.x,m.z-a0.z); if(d<best){ best=d; mi=i; } } });
    const c={ctrl,api,p0:s.passes,ctl0:s.ctl,runSet:new Set(),mi,
      tx:Math.min(a0.x+14,(s.L||52)-20),tz:a0.z};
    ctxRef.current=c;
    // Parlayan halka (kendi mesh'i) + el ikonu (DOM); kare başına tahsis yok
    try{
      const THREE=api.THREE;
      const geo=new THREE.RingGeometry(0.85,1.25,40); geo.rotateX(-Math.PI/2);
      const mat=new THREE.MeshBasicMaterial({color:new THREE.Color(task.col),transparent:true,opacity:0.85,depthWrite:false});
      const ring=new THREE.Mesh(geo,mat); ring.renderOrder=6; ring.visible=false; api.scene.add(ring);
      const v=new THREE.Vector3();
      const off=api.addFrameHook(()=>{
        let st=null; try{ st=ctrl.getState(); }catch(_){}
        const t=st&&statusRef.current==="play"?targetOf(st,c):null;
        const hand=handRef.current;
        if(!t){ ring.visible=false; if(hand) hand.style.opacity="0"; return; }
        const k=1+0.18*Math.sin(performance.now()/180);
        ring.visible=true; ring.position.set(t.x,0.07,t.z); ring.scale.set(k,1,k); mat.opacity=0.55+0.35*(k-0.82)/0.36;
        if(hand&&api.camera&&api.renderer){
          v.set(t.x,0.1,t.z).project(api.camera);
          const r=api.renderer.domElement.getBoundingClientRect();
          const sx=r.left+(v.x+1)/2*r.width, sy=r.top+(1-v.y)/2*r.height;
          const vis=v.z<1&&sx>=r.left&&sx<=r.right&&sy>=r.top&&sy<=r.bottom;
          hand.style.opacity=vis?"1":"0"; hand.style.transform=`translate(${Math.round(sx)}px,${Math.round(sy)}px)`;
        }
      });
      let done=false;
      const cleanup=()=>{ if(done) return; done=true; try{ off(); }catch(_){} try{ api.scene.remove(ring); }catch(_){}
        geo.dispose(); mat.dispose(); const h=handRef.current; if(h) h.style.opacity="0"; };
      if(api.addDisposeHook) api.addDisposeHook(cleanup);
      markRef.current={cleanup};
    }catch(e){ console.error("[Eğitim] hedef işareti",e); }
  };

  const onResolve=(res)=>{
    const c=ctxRef.current;
    if(statusRef.current!=="play") return;
    if(!c){ retry("3D sahne açılamadı — tekrar deneniyor…"); return; }   // otomatik (2D) sonuç sayılmaz
    if(task.resolveOk&&task.resolveOk(res||{})) pass();
    else retry(task.key==="shot"?"Kaleci kurtardı ya da top dışarıda — bir daha!":task.key==="press"?"Rakip geçti — zamanlamayı tuttur, tekrar!":null);
  };

  const moment=React.useMemo(()=>{
    const def=task.type==="tackle";
    return {type:task.type,min:0,player:def?TRAINING3D_DEFENDER:TRAINING3D_PLAYER,config:MOMENT_TYPES[task.type],resolved:false,training:true};
  },[step,attempt]);

  const total=TRAINING3D_TASKS.length;
  const W="min(98vw,560px)";
  return(
    <div style={{position:"fixed",inset:0,zIndex:9200,background:"#000"}}>
      {webgl&&status!=="done"&&(
        <InteractiveMoment3D key={step+"_"+attempt} moment={moment} mates={TRAINING3D_MATES} homeShare={0.74}
          kitColors={null} venue={null} myStr={78} oppStr={62} oppGkOvr={58}
          onResolve={onResolve} onCtrl={onCtrl}/>
      )}
      {/* Üst şerit: kilit an başlığının üstüne oturur */}
      <div style={{position:"fixed",top:8,left:"50%",transform:"translateX(-50%)",width:W,zIndex:600,
        display:"flex",alignItems:"center",gap:8,padding:"6px 10px",borderRadius:"10px 10px 0 0",
        background:"linear-gradient(90deg,#0b1d3a,#13305e)",borderBottom:`2px solid ${task.col}`,boxSizing:"border-box"}}>
        <span style={{fontSize:"1.2rem"}}>🎓</span>
        <div style={{flex:1,minWidth:0}}>
          <div style={{fontSize:".46rem",letterSpacing:2,color:"#9fb3c8",fontWeight:800}}>EĞİTİM · GÖREV {Math.min(step+1,total)}/{total}</div>
          <div style={{fontSize:".66rem",fontWeight:800,color:"#fff",whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>
            {task.icon} {task.title}</div>
        </div>
        <div style={{display:"flex",gap:3}}>
          {TRAINING3D_TASKS.map((t,i)=><span key={i} style={{width:7,height:7,borderRadius:4,
            background:i<step||(i===step&&(status==="ok"||status==="done"))?"#30e070":i===step?t.col:"rgba(255,255,255,.2)"}}/>)}
        </div>
        <button onClick={()=>onExit&&onExit(false)} style={{padding:"6px 9px",minHeight:32,borderRadius:7,cursor:"pointer",
          fontFamily:"inherit",fontSize:".5rem",fontWeight:800,color:"#fff",background:"rgba(231,76,60,.85)",
          border:"1px solid rgba(255,255,255,.25)",whiteSpace:"nowrap"}}>Eğitimden Çık ✕</button>
      </div>
      {/* Yardımcı antrenör konuşma balonu */}
      {status!=="done"&&(
        <div style={{position:"fixed",top:66,left:"50%",transform:"translateX(-50%)",width:`calc(${W} - 24px)`,zIndex:600,
          pointerEvents:"none",display:"flex",gap:8,alignItems:"flex-start"}}>
          <span style={{fontSize:"1.6rem",filter:"drop-shadow(0 2px 4px rgba(0,0,0,.6))"}}>🧑‍🏫</span>
          <div key={bubble} style={{flex:1,padding:"7px 10px",borderRadius:"4px 12px 12px 12px",fontSize:".54rem",lineHeight:1.5,
            fontWeight:700,color:status==="ok"?"#063":status==="fail"?"#7a1d12":"#0b1220",
            background:status==="ok"?"#c9f7d9":status==="fail"?"#ffd9d2":"rgba(255,255,255,.93)",
            boxShadow:"0 6px 18px rgba(0,0,0,.45)",animation:"fadeInUp .25s ease"}}>
            <div style={{fontSize:".42rem",letterSpacing:1.5,color:"#475569",marginBottom:2}}>YARDIMCI ANTRENÖR</div>
            {bubble}
          </div>
        </div>
      )}
      {/* El ikonu: hedefin ekran konumu (kare hook'u yazar) */}
      <div ref={handRef} style={{position:"fixed",left:-14,top:-4,zIndex:600,pointerEvents:"none",opacity:0,
        fontSize:"1.6rem",transition:"opacity .2s",filter:"drop-shadow(0 2px 3px rgba(0,0,0,.7))"}}>
        <style>{"@keyframes tr3dTap{0%,100%{transform:translateY(0) scale(1)}50%{transform:translateY(6px) scale(.88)}}"}</style>
        <span style={{display:"inline-block",animation:"tr3dTap .9s ease-in-out infinite"}}>👆</span>
      </div>
      {!webgl&&(
        <div style={{position:"fixed",inset:0,zIndex:610,display:"flex",alignItems:"center",justifyContent:"center",padding:20}}>
          <div style={{maxWidth:340,textAlign:"center",color:"#f5c26b",fontSize:".64rem",fontWeight:700,lineHeight:1.6}}>
            ⚠️ Bu cihazda 3D sahne açılamıyor, uygulamalı eğitim oynanamaz.<br/>"Maç Nasıl Oynanır?" görsel öğreticisini kullanabilirsin.
          </div>
        </div>
      )}
      {status==="done"&&(
        <div style={{position:"fixed",inset:0,zIndex:610,display:"flex",alignItems:"center",justifyContent:"center",padding:20,
          background:"radial-gradient(circle,rgba(46,204,113,.18),rgba(0,0,0,.92))"}}>
          <div style={{maxWidth:340,width:"100%",textAlign:"center",padding:"22px 18px",borderRadius:16,
            background:"linear-gradient(180deg,#10223f,#081325)",border:"1px solid rgba(46,204,113,.5)",animation:"fadeInUp .35s ease"}}>
            <div style={{fontSize:"2.6rem"}}>🏆</div>
            <div style={{fontSize:".95rem",fontWeight:900,color:"#fff",margin:"6px 0"}}>Eğitim Tamamlandı!</div>
            <div style={{fontSize:".56rem",color:"#d6e2f5",lineHeight:1.6,marginBottom:14}}>
              Pas, koşu yolu, top sürme, şut ve savunma görevlerinin hepsini başardın. Artık kilit anlar sende!</div>
            <button onClick={()=>onExit&&onExit(true)} style={{width:"100%",padding:"11px 0",minHeight:42,borderRadius:10,border:"none",
              cursor:"pointer",fontFamily:"inherit",fontSize:".64rem",fontWeight:800,color:"#fff",
              background:"linear-gradient(135deg,#1a8449,#2ecc71)"}}>✔ Rehbere Dön</button>
          </div>
        </div>
      )}
    </div>
  );
}
