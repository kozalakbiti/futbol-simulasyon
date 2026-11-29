// ══════════════════════════════════════════════════════════
// ONBOARDING SCREEN — ilk başlangıç kurulum ekranı
// ══════════════════════════════════════════════════════════

// ══════════════════════════════════════════════════════════
// TUTORIAL / REHBER — ikonlu, kısa kartlar (Diğer → Oyun Rehberi)
// ══════════════════════════════════════════════════════════
// Kart: icon · title · sub (tek satır özet) · col (vurgu) · pts (kısa maddeler) · tip · match3d (öğretici düğmesi)
const TUTORIAL_STEPS=[
  {icon:"🎮",title:"3D Maç Kontrolleri",sub:"Kilit anlarda kontrol sende",col:"#4da6ff",match3d:true,
    pts:[
      "🏃 Sür: topa sahip oyuncuya bas, ters yöne çek → yeşil ok yönünde koşar.",
      "🎯 Pas: PAS → arkadaşa dokun · arkadaştan sürükle = koşu yolu · rotaya dokun = ara pası.",
      "⚽ Şut: ŞUT → topun ortası düz, kenarları falso, altı aşırtma.",
      "🛡️ Pres: topu kaptırınca 3 sn içinde rakibe dokun; savunmada rakibe ok çiz.",
      "⏩ Hız: 🎮 Yavaş = kilit anlar · ⚡ Hızlı = maçı anında bitir.",
    ],
    tip:"OVR; hız, şut gücü, falso ve isabeti belirler. Rakip kalecinin OVR'si refleksini etkiler."},
  {icon:"🏟️",title:"Kulüp & Kampüs Yönetimi",sub:"Binalar, tesisler, finans",col:"#e8b83a",
    pts:[
      "Merkez'deki 3D kampüste bir binaya dokun → özet ve kısayol açılır.",
      "🏟️ Stadyum: seyirci, taraftar · İlişkiler, Basın, İtibar.",
      "🏢 Yönetim & Mağaza: bütçe, taraftar güveni · Finans.",
      "⚽ Antrenman · 🏃 Fitness · 🏥 Sağlık · 🌟 Altyapı Akademisi.",
      "Gelir: stadyum, yayın, sponsor, kupa primi. Maaşlar sezon başında kesilir.",
      "Bütçe iki sezon üst üste ekside → transfer yasağı ve itibar cezası.",
    ],
    tip:"Altyapı seviyesini yükseltmek daha yüksek potansiyelli gençler getirir."},
  {icon:"🔄",title:"Transfer & İtibar",sub:"Bütçe, serbestler, prestij",col:"#2ecc71",
    pts:[
      "Pencere: Ağustos–Eylül ve Ocak. Dışarıda imzalanan oyuncu pencere açılınca gelir.",
      "Bonservis transfer bütçesini aşamaz; satış geliri bütçeye eklenir.",
      "Serbest oyuncular bonservissiz gelir ve kolay ikna olur.",
      "Kabul şansı itibarına bağlı: düşük itibarla yıldız ve wonderkid zor.",
      "İtibar yalnız şunlardan: derbi (G +2 · M −3), Avrupa kupaları, sezon sonu ilk 3, kupa finali.",
      "70+ itibarda kazanç yarıya iner; 85+ itibarda kayıp 1.5× artar.",
    ],
    tip:"Elit Lig'de 1–2. sıra ASK, 3–4. AL, 5. KL biletidir."},
  {icon:"📋",title:"Taktik & Kadro",sub:"Diziliş, kondisyon, yorgunluk",col:"#a78bfa",
    pts:[
      "Takım gücü sahaya sürdüğün ilk 11'den hesaplanır (mevki uyumu, sakatlık, moral).",
      "Her taktiğin bedeli var: yüksek pres top kazanır ama kondisyon yakar.",
      "Hatlar arası uyumsuzluk ceza getirir; mevkisi dışındaki oyuncu güç kaybeder.",
      "Yorgun oyuncuları dinlendir, rotasyon yap; Fitness binasından kondisyonu izle.",
      "Kadro en fazla 32 oyuncu; her mevkiye 1–2 yedek bulundur.",
    ],
    tip:"Güçlü rakibe riskli, zayıf rakibe dengeli taktik genelde daha güvenli."},
];

function TutorialOverlay({onClose,clubName}){
  const [open,setOpen]=useState(0);          // açık kart (tek seferde bir)
  const [showMatchTut,setShowMatchTut]=useState(false);
  const [showTraining,setShowTraining]=useState(false);   // Uygulamalı 3D Eğitim (isteğe bağlı)
  const lt=isLightTheme();
  const T={
    title:lt?"#0b1220":"#f3f7ff",
    body:lt?"#1e293b":"#d6e2f5",
    sub:lt?"#475569":"#9fb3c8",
    cardBg:lt?"rgba(15,23,42,.04)":"rgba(255,255,255,.04)",
    cardBrd:lt?"rgba(15,23,42,.14)":"rgba(255,255,255,.10)",
    tipTx:lt?"#14532d":"#9ff0bf",
    skip:lt?"#e2e8f0":"#c8d6ec",
  };
  return(
    <div style={{position:"fixed",inset:0,zIndex:8000,background:"rgba(2,8,18,.88)",display:"flex",flexDirection:"column",
      alignItems:"center",justifyContent:"center",padding:14,backdropFilter:"blur(4px)"}}>
      <div style={{width:"100%",maxWidth:420,maxHeight:"calc(100vh - 70px)",display:"flex",flexDirection:"column",
        background:C.gradCard,border:"1px solid rgba(36,133,255,.3)",borderRadius:18,overflow:"hidden",
        boxShadow:"0 32px 80px rgba(0,0,0,.9)"}}>
        <div style={{height:4,background:"linear-gradient(90deg,#1a6ed8,#2ecc71)"}}/>
        <div style={{padding:"14px 18px 8px",display:"flex",alignItems:"center",gap:10,flexShrink:0}}>
          <span style={{fontSize:"1.5rem"}}>📖</span>
          <div style={{flex:1}}>
            <div style={{fontSize:".84rem",fontWeight:800,color:T.title}}>Oyun Rehberi</div>
            <div style={{fontSize:".5rem",color:T.sub,fontWeight:600}}>{clubName?clubName+" · ":""}Kısa ve net — bir karta dokun</div>
          </div>
          <button onClick={onClose} aria-label="Kapat" style={{background:"none",border:"none",color:T.skip,fontSize:".8rem",
            cursor:"pointer",padding:6,fontFamily:"inherit"}}>✕</button>
        </div>
        <div style={{padding:"4px 14px 14px",overflowY:"auto",minHeight:0}}>
          {TUTORIAL_STEPS.map((c,i)=>{
            const isOpen=open===i;
            return(
              <div key={i} style={{background:T.cardBg,border:`1px solid ${isOpen?c.col+"88":T.cardBrd}`,borderRadius:12,
                marginBottom:8,overflow:"hidden",transition:"border-color .2s"}}>
                <button onClick={()=>setOpen(isOpen?-1:i)} style={{width:"100%",display:"flex",alignItems:"center",gap:10,
                  padding:"10px 12px",background:"none",border:"none",cursor:"pointer",fontFamily:"inherit",textAlign:"left"}}>
                  <span style={{width:38,height:38,flexShrink:0,borderRadius:11,display:"inline-flex",alignItems:"center",
                    justifyContent:"center",fontSize:"1.25rem",background:c.col+"22",border:`1px solid ${c.col}66`}}>{c.icon}</span>
                  <span style={{flex:1}}>
                    <span style={{display:"block",fontSize:".66rem",fontWeight:800,color:T.title}}>{c.title}</span>
                    <span style={{display:"block",fontSize:".5rem",color:T.sub,fontWeight:600,marginTop:2}}>{c.sub}</span>
                  </span>
                  <span style={{color:c.col,fontSize:".7rem",fontWeight:900,transform:isOpen?"rotate(90deg)":"none",transition:"transform .2s"}}>›</span>
                </button>
                {isOpen&&(
                  <div style={{padding:"0 12px 12px"}}>
                    {c.pts.map((t,j)=>(
                      <div key={j} style={{display:"flex",gap:6,fontSize:".53rem",color:T.body,lineHeight:1.55,marginBottom:4}}>
                        <span style={{color:c.col,fontWeight:900,flexShrink:0}}>•</span><span>{t}</span>
                      </div>
                    ))}
                    <div style={{marginTop:6,fontSize:".5rem",color:T.tipTx,fontWeight:600,lineHeight:1.5}}>💡 {c.tip}</div>
                    {c.match3d&&typeof MatchTutorial3D==="function"&&(
                      <button onClick={()=>setShowMatchTut(true)} style={{marginTop:10,width:"100%",padding:"10px 0",minHeight:40,
                        borderRadius:10,border:"none",cursor:"pointer",fontFamily:"inherit",fontSize:".6rem",fontWeight:800,color:"#fff",
                        background:"linear-gradient(135deg,#1a6ed8,#2485ff)",boxShadow:"0 4px 16px rgba(36,133,255,.35)"}}>
                        ▶ 3D Maç Öğreticisini Tekrar Göster</button>
                    )}
                    {c.match3d&&typeof Training3D==="function"&&(
                      <button onClick={()=>setShowTraining(true)} style={{marginTop:8,width:"100%",padding:"10px 0",minHeight:40,
                        borderRadius:10,border:"none",cursor:"pointer",fontFamily:"inherit",fontSize:".6rem",fontWeight:800,color:"#fff",
                        background:"linear-gradient(135deg,#1a8449,#2ecc71)",boxShadow:"0 4px 16px rgba(46,204,113,.35)"}}>
                        🎓 Uygulamalı 3D Eğitimi Başlat</button>
                    )}
                  </div>
                )}
              </div>
            );
          })}
          <div style={{fontSize:".48rem",color:T.sub,textAlign:"center",lineHeight:1.5,marginTop:4}}>
            💾 Önemli maçlardan önce kaydet — kayıtlar tarayıcı hafızasında saklanır.</div>
        </div>
      </div>
      <button onClick={onClose} style={{marginTop:14,background:"none",border:"none",color:T.skip,fontSize:".52rem",
        fontWeight:600,cursor:"pointer",fontFamily:"inherit",letterSpacing:1}}>Rehberi Kapat</button>
      {showMatchTut&&<MatchTutorial3D zIndex={9100} onClose={()=>setShowMatchTut(false)}/>}
      {showTraining&&<Training3D onExit={()=>setShowTraining(false)}/>}
    </div>
  );
}
