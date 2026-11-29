// ══════════════════════════════════════════════════════════
// 2D SAHA YEDEĞİ — WebGL context alınamayan cihazlar için hafif HTML5 Canvas sahası
//   MatchOverlay'in canlı 3D anlık görüntüsünü (live3dRef: my/opp/ball/events, 0–100 saha
//   yüzdesi) okur; oyuncular ve top yumuşak geçişle çizilir, olaylar (gol/şut/kurtarış…)
//   halka efektiyle gösterilir. Maç akışını değiştirmez, yalnız çizer.
// ══════════════════════════════════════════════════════════
const PITCH2D_EV_COL={goal:"#ffd060",shot:"#ffffff",save:"#4da6ff",miss:"#c8d6ec",foul:"#ff6b5b",card:"#ffd060",
  corner:"#30e070",offside:"#f1c40f"};

function Pitch2DCanvas({getSnapshot,height=220,kit=null}){
  const wrapRef=useRef(null), cvRef=useRef(null);
  const getRef=useRef(getSnapshot); getRef.current=getSnapshot;
  const kitRef=useRef(kit); kitRef.current=kit;
  useEffect(()=>{
    const cv=cvRef.current, wrap=wrapRef.current; if(!cv||!wrap) return;
    const ctx=cv.getContext("2d"); if(!ctx) return;
    let raf=0, alive=true, W=0, H=0, last=performance.now();
    const pos={my:[],opp:[],ball:null};
    const fx=[]; const seen=new Set();
    const resize=()=>{
      const dpr=Math.min(window.devicePixelRatio||1,1.5);
      W=wrap.clientWidth||300; H=wrap.clientHeight||200;
      cv.width=Math.round(W*dpr); cv.height=Math.round(H*dpr);
      cv.style.width=W+"px"; cv.style.height=H+"px";
      ctx.setTransform(dpr,0,0,dpr,0,0);
    };
    resize();
    const ro=typeof ResizeObserver!=="undefined"?new ResizeObserver(resize):null;
    if(ro) ro.observe(wrap); else window.addEventListener("resize",resize);
    const ease=(arr,src,k)=>{
      (src||[]).forEach((p,i)=>{ if(!p) return; const q=arr[i]||(arr[i]={x:p.x,y:p.y});
        q.x+=(p.x-q.x)*k; q.y+=(p.y-q.y)*k; });
      arr.length=(src||[]).length;
    };
    const draw=(now)=>{
      if(!alive) return;
      raf=requestAnimationFrame(draw);
      const dt=Math.min(0.1,(now-last)/1000); last=now;
      if(document.hidden) return;
      let s=null; try{ s=getRef.current&&getRef.current(); }catch(_){}
      const k=1-Math.pow(0.002,dt);
      if(s){
        ease(pos.my,s.my,k); ease(pos.opp,s.opp,k);
        const b=s.ball; if(Array.isArray(b)){ if(!pos.ball) pos.ball={x:b[0],y:b[1]}; pos.ball.x+=(b[0]-pos.ball.x)*k*1.4; pos.ball.y+=(b[1]-pos.ball.y)*k*1.4; }
        (s.events||[]).forEach(e=>{ if(e&&e.id!=null&&!seen.has(e.id)){ seen.add(e.id); fx.push({x:e.x,y:e.y,type:e.type,t:0}); } });
        if(seen.size>200){ const keep=new Set((s.events||[]).map(e=>e&&e.id)); seen.forEach(id=>{ if(!keep.has(id)) seen.delete(id); }); }
      }
      // ── Saha ──
      const m=8, pw=W-m*2, ph=H-m*2, X=(x)=>m+x/100*pw, Y=(y)=>m+y/100*ph;
      ctx.fillStyle="#0c4a26"; ctx.fillRect(0,0,W,H);
      for(let i=0;i<10;i++){ if(i&1) continue; ctx.fillStyle="rgba(255,255,255,.035)"; ctx.fillRect(m+i*pw/10,m,pw/10,ph); }
      ctx.strokeStyle="rgba(255,255,255,.55)"; ctx.lineWidth=1.2;
      ctx.strokeRect(m,m,pw,ph);
      ctx.beginPath(); ctx.moveTo(X(50),m); ctx.lineTo(X(50),m+ph); ctx.stroke();
      ctx.beginPath(); ctx.arc(X(50),Y(50),Math.min(pw,ph)*0.13,0,Math.PI*2); ctx.stroke();
      [[0,1],[100,-1]].forEach(([x0,d])=>{
        ctx.strokeRect(Math.min(X(x0),X(x0+d*16)),Y(21),Math.abs(X(x0+d*16)-X(x0)),Y(79)-Y(21));
        ctx.strokeRect(Math.min(X(x0),X(x0+d*5.5)),Y(37),Math.abs(X(x0+d*5.5)-X(x0)),Y(63)-Y(37));
        ctx.fillStyle="rgba(255,255,255,.8)"; ctx.fillRect(d>0?X(x0)-4:X(x0),Y(44),4,Y(56)-Y(44));
      });
      // ── Olay efektleri ──
      for(let i=fx.length-1;i>=0;i--){
        const f=fx[i]; f.t+=dt; const life=f.type==="goal"?2.2:1.1;
        if(f.t>life||!Number.isFinite(f.x)){ fx.splice(i,1); continue; }
        const a=1-f.t/life, r=6+f.t*(f.type==="goal"?40:22);
        ctx.strokeStyle=PITCH2D_EV_COL[f.type]||"#ffffff"; ctx.globalAlpha=a; ctx.lineWidth=2.5;
        ctx.beginPath(); ctx.arc(X(f.x),Y(f.y),r,0,Math.PI*2); ctx.stroke(); ctx.globalAlpha=1;
        if(f.type==="goal"){ ctx.globalAlpha=a; ctx.fillStyle="#ffd060"; ctx.font="900 22px system-ui,sans-serif"; ctx.textAlign="center";
          ctx.fillText("GOL!",W/2,H/2+8); ctx.globalAlpha=1; }
      }
      // ── Oyuncular + top ──
      const kt=kitRef.current||{}, cMe=kt.me||"#2485ff", cOp=kt.opp||"#e74c3c";
      const dot=(p,c)=>{ ctx.fillStyle=c; ctx.beginPath(); ctx.arc(X(p.x),Y(p.y),5,0,Math.PI*2); ctx.fill();
        ctx.strokeStyle="rgba(255,255,255,.9)"; ctx.lineWidth=1.2; ctx.stroke(); };
      pos.opp.forEach(p=>p&&dot(p,cOp)); pos.my.forEach(p=>p&&dot(p,cMe));
      if(pos.ball){ const bx=X(pos.ball.x), by=Y(pos.ball.y);
        ctx.fillStyle="rgba(0,0,0,.35)"; ctx.beginPath(); ctx.ellipse(bx+1.5,by+2.5,4,2,0,0,Math.PI*2); ctx.fill();
        ctx.fillStyle="#ffffff"; ctx.beginPath(); ctx.arc(bx,by,3.6,0,Math.PI*2); ctx.fill();
        ctx.strokeStyle="#111"; ctx.lineWidth=0.8; ctx.stroke(); }
    };
    raf=requestAnimationFrame(draw);
    return()=>{ alive=false; cancelAnimationFrame(raf); if(ro) ro.disconnect(); else window.removeEventListener("resize",resize); };
  },[]);
  return(
    <div ref={wrapRef} style={{position:"relative",width:"100%",height,borderRadius:6,overflow:"hidden",
      border:"1px solid rgba(77,166,255,.25)",background:"#0c4a26"}}>
      <canvas ref={cvRef} style={{display:"block"}}/>
      <div style={{position:"absolute",right:6,bottom:5,fontSize:".42rem",fontWeight:700,color:"rgba(255,255,255,.7)",
        background:"rgba(0,0,0,.35)",padding:"2px 6px",borderRadius:4,pointerEvents:"none"}}>2D saha</div>
    </div>
  );
}
