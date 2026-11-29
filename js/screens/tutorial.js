// ══════════════════════════════════════════════════════════
// ONBOARDING SCREEN — ilk başlangıç kurulum ekranı
// ══════════════════════════════════════════════════════════

// ══════════════════════════════════════════════════════════
// TUTORIAL / REHBER — onboarding sonrası oyun rehberi
// ══════════════════════════════════════════════════════════
// desc: kısa giriş · pts: madde listesi (güncel mekaniklerle senkron) · tip: ipucu
const TUTORIAL_STEPS=[
  {
    icon:"🏠",
    title:"Ana Sayfa — Lig Tablosu",
    desc:"Ana sayfada bulunduğun ligin puan tablosunu ve diğer ligleri görebilirsin. Sıralamana, form durumuna ve rakip güçlere buradan bakabilirsin.",
    tip:"💡 Sekmelere tıklayarak diğer Avrupa liglerini de takip edebilirsin.",
    highlight:"home",
    img:"📊"
  },
  {
    icon:"📅",
    title:"Fikstür — Maç Takvimi",
    desc:"Tüm maçlarını ay ay görebilirsin. Oynanan maçlar sonuçla, gelecek maçlar rakip gücüyle görünür.",
    tip:"💡 Ev maçlarında saha avantajın var! Deplasman maçlarına dikkat et.",
    highlight:"fikstur",
    img:"📅"
  },
  {
    icon:"🧠",
    title:"Taktik — Risk & Ödül",
    desc:"Her taktik seçeneğinin bir artısı ve bir eksisi var; hiçbiri bedava değil.",
    pts:[
      "Güçler, sahaya süreceğin ilk 11'den hesaplanır (mevki uyumu, sakatlık, moral dahil).",
      "Ör. yüksek pres top kazanır ama kondisyon yakar; ofansif hat gol getirir, arkada boşluk bırakır.",
      "Hatlar arası uyumsuzluk ceza getirir; teknik direktör tahmini kazanma oranını gerçekçi gösterir.",
    ],
    tip:"💡 Güçlü rakibe karşı riskli taktik, zayıf rakibe karşı dengeli oyun genelde daha güvenli.",
    highlight:"formasyon",
    img:"♟️"
  },
  {
    icon:"▶️",
    title:"Maç & 3D Kilit Anlar",
    desc:"Maç simülasyonunda skor; ilk 11 OVR farkı ve taktik etkisine göre şekillenir. Kilit anlarda kontrol sende.",
    pts:[
      "3D kilit anda pas/şut çizgisini parmağınla çek; çekiş uzunluğu güç, yan sapma falsodur.",
      "Oyuncunun OVR'si hızını, şut gücünü, falso sertliğini ve pas/şut isabetini belirler.",
      "Rakip kalecinin OVR'si refleksini ve uzanma mesafesini etkiler.",
      "Topu kaptırırsan birkaç saniye pres yapıp geri kazanabilirsin; arkadaşların ofsayt çizgisine dikkat eder.",
      "Hız seçeneklerinden ⚡ Hızlı ile maçı çabuk simüle edebilirsin.",
    ],
    tip:"💡 Yüksek OVR'li oyuncuyla şut çek; düşük OVR'de sapma artar.",
    highlight:"home",
    img:"⚽"
  },
  {
    icon:"👥",
    title:"Kadro Yönetimi",
    desc:"Kadro sekmesinde oyuncularını görebilir, transfer listesine koyabilir, formasyonunu ayarlayabilirsin. Kadro en fazla 32 oyuncu olabilir.",
    tip:"💡 Her pozisyon için en az 1-2 yedek bulundur. Sakatlanma ve kart cezası riskini göz önünde bulundur.",
    highlight:"kadro",
    img:"👥"
  },
  {
    icon:"🔄",
    title:"Transfer & Müzakere",
    desc:"Transfer penceresi Ağustos–Eylül ve Ocak'ta açılır. Pencere dışında imzalanan oyuncu, pencere açılınca kadroya katılır.",
    pts:[
      "Kabul olasılığı (ŞNS) kulüp itibarına, oyuncunun OVR/potansiyeline ve mevcut kulübüne göre değişir; düşük itibarla yıldız almak çok zordur.",
      "Bonservis, maaş ve sözleşme yılı sürgüleriyle teklifi yükselttikçe şans canlı olarak artar.",
      "Ajan karşı teklif yapabilir; birkaç tur pazarlık hakkın var.",
      "Serbest oyuncular bonservissiz gelir ve çok daha kolay ikna olur.",
      "Wonderkid'ler (genç, yüksek potansiyel) düşük/orta itibarlı kulüplere gitmek istemez.",
    ],
    tip:"💡 Serbest oyuncular bütçeyi korumanın en iyi yolu!",
    highlight:"transfer",
    img:"🔄"
  },
  {
    icon:"💰",
    title:"Bütçe & Finans",
    desc:"Finans, Yönetim & Mağaza bölümündedir (3D Kulüp Kampüsü → Yönetim binası). Transfer bütçesi, bonservis ödemelerinin yapıldığı kasadır; tüm ekranlarda aynı değer görünür.",
    pts:[
      "Bonservis kullanılabilir transfer bütçesini aşıyorsa teklif gönderilemez — bütçe transferle eksiye düşmez.",
      "Oyuncu satış geliri tamamen transfer bütçesine eklenir.",
      "Stadyum, yayın, sponsorluk ve kupa primleri gelir olarak bütçeye girer; maaşlar sezon başında kesilir.",
      "Bütçe iki sezon üst üste ekside kalırsa transfer yasağı ve itibar cezası gelir.",
    ],
    tip:"💡 Değeri düşük ama potansiyeli yüksek genç oyuncular al, geliştir, sat!",
    highlight:"finans",
    img:"💸"
  },
  {
    icon:"⭐",
    title:"İtibar Sistemi",
    desc:"Sıradan lig maçları, hazırlık maçları ve transferler itibarı DEĞİŞTİRMEZ (0 puan). Puan yalnızca şunlardan gelir:",
    pts:[
      "Derbi: galibiyet +2 · mağlubiyet −3 · beraberlik 0.",
      "Avrupa kupaları (ASK 1× · AL ½× · KL ⅓×): lig aşaması maçları (ASK ±2), eleme turu geçme/elenme (ASK ±4), çeyrek final +6, yarı final +12, şampiyonluk +24.",
      "Sezon sonu lig derecesi: 1. +8 · 2. +6 · 3. +4.",
      "Ulusal kupa finali: şampiyon +4 · finalist +2.",
      "Zorluk kademesi: 70+ itibarda kazanılan (+) puan yarıya iner; 85+ itibarda kaybedilen (−) puan 1.5× artar.",
    ],
    tip:"💡 1. Lig'de ilk 3'e gir ve Elit Lig'e yüksel! Oradan Avrupa kapıları açılır.",
    highlight:"home",
    img:"🏆"
  },
  {
    icon:"🇪🇺",
    title:"Avrupa Kupaları — Swiss Model",
    desc:"ASK, AL ve KL; her biri 36 takımlı tek bir lig aşamasıyla oynanır.",
    pts:[
      "Takımlar güçlerine göre torbalara ayrılır; her takım farklı rakiplerle oynar (ASK/AL 8, KL 6 maç).",
      "Lig aşamasında 1–8 doğrudan Son 16'ya, 9–24 Şubat'ta çift maçlı Play-Off'a gider; 25–36 elenir.",
      "Sonra Son 16, Çeyrek ve Yarı Final çift maç; final tek maçtır.",
      "Simülasyonda her kulüp gerçek ilk 11 gücüyle oynar; lig bonusu yoktur, Avrupa devleri ağırlığını koyar.",
    ],
    tip:"💡 Elit Lig'de 1–2. sıra ASK, 3–4. AL, 5. KL biletidir.",
    highlight:"home",
    img:"🏆"
  },
  {
    icon:"🏟️",
    title:"3D Kulüp Kampüsü",
    desc:"Merkez ekranındaki 3D kampüste bir binaya dokun; özet bilgi ve ilgili sayfaya kısayol açılır.",
    pts:[
      "🏟️ Stadyum: seyirci, taraftar mutluluğu; İlişkiler, Basın ve İtibar sekmeleri.",
      "🏢 Yönetim & Mağaza: taraftar güveni, transfer bütçesi; Finans sekmesi ve transfer.",
      "⚽ Antrenman Sahası: kadro, kondisyon, sonraki rakip; antrenman ve formasyon.",
      "🏃 Fitness & Kondisyon: yorgun oyuncular ve kondisyon antrenmanı.",
      "🏥 Sağlık Merkezi: sakat oyuncular ve iyileşme durumu.",
      "🌟 Altyapı Akademisi: genç oyuncular, en yüksek potansiyel.",
    ],
    tip:"💡 Stadyum (İlişkiler, Basın, İtibar) ve Yönetim (Finans, Mağaza) bölümlerine 3D Kulüp Kampüsü'ndeki binalardan girilir. Kampüsü döndürüp yakınlaştırabilirsin.",
    highlight:"merkez",
    img:"🏟️"
  },
  {
    icon:"💾",
    title:"Kaydet & Yükle",
    desc:"Oyununu kaydetmek için üst bardaki 'Kaydet' butonuna bas. Birden fazla kayıt slotu oluşturabilirsin. Yükleme için Kaydet butonunun yanındaki listeyi kullan.",
    tip:"💡 Önemli maçlardan önce mutlaka kaydet! Kayıtlar tarayıcı hafızasında saklanır — tarayıcı verilerini temizlersen kayıtlar silinir.",
    highlight:"home",
    img:"💾"
  },
];

function TutorialOverlay({onClose,clubName}){
  const [step,setStep]=useState(0);
  const cur=TUTORIAL_STEPS[step];
  const total=TUTORIAL_STEPS.length;
  const isLast=step===total-1;
  // Tema uyumlu yüksek kontrast renkler (Gündüz / Gece)
  const lt=isLightTheme();
  const T={
    title:lt?"#0b1220":"#f3f7ff",
    body:lt?"#1e293b":"#d6e2f5",
    step:lt?"#1d4ed8":"#7cc0ff",
    tipBg:lt?"rgba(22,163,74,.10)":"rgba(46,204,113,.10)",
    tipBrd:lt?"rgba(22,101,52,.35)":"rgba(46,204,113,.35)",
    tipTx:lt?"#14532d":"#9ff0bf",
    ptBg:lt?"rgba(15,23,42,.04)":"rgba(255,255,255,.04)",
    ptBrd:lt?"rgba(15,23,42,.12)":"rgba(255,255,255,.10)",
    bullet:lt?"#1d4ed8":"#4da6ff",
    skip:lt?"#e2e8f0":"#c8d6ec",
  };

  return(
    <div style={{
      position:"fixed",inset:0,zIndex:8000,
      background:"rgba(2,8,18,.88)",
      display:"flex",flexDirection:"column",
      alignItems:"center",justifyContent:"center",
      padding:16,backdropFilter:"blur(4px)"
    }}>
      {/* Kart */}
      <div style={{
        width:"100%",maxWidth:400,maxHeight:"calc(100vh - 80px)",display:"flex",flexDirection:"column",
        background:C.gradCard,
        border:"1px solid rgba(36,133,255,.3)",
        borderRadius:18,overflow:"hidden",
        boxShadow:"0 32px 80px rgba(0,0,0,.9),0 0 0 1px rgba(36,133,255,.1)"
      }}>
        {/* Üst şerit */}
        <div style={{
          height:4,background:"linear-gradient(90deg,#1a6ed8,#2ecc71)",
          width:`${((step+1)/total)*100}%`,transition:"width .4s ease"
        }}/>

        {/* Büyük icon alanı */}
        <div style={{
          padding:"20px 0 12px",textAlign:"center",flexShrink:0,
          background:"linear-gradient(180deg,rgba(36,133,255,.08) 0%,transparent 100%)"
        }}>
          <div style={{
            display:"inline-flex",alignItems:"center",justifyContent:"center",
            width:72,height:72,borderRadius:20,
            background:"rgba(36,133,255,.12)",
            border:"1px solid rgba(36,133,255,.25)",
            fontSize:"2.2rem",marginBottom:0,
            boxShadow:"0 8px 24px rgba(36,133,255,.2)"
          }}>{cur.img}</div>
        </div>

        {/* İçerik */}
        <div style={{padding:"0 24px 20px",overflowY:"auto",minHeight:0}}>
          {/* Adım sayacı */}
          <div style={{display:"flex",alignItems:"center",gap:6,marginBottom:10}}>
            <span style={{fontSize:".44rem",color:T.step,letterSpacing:2,textTransform:"uppercase",fontWeight:800}}>
              ADIM {step+1} / {total}
            </span>
            <span style={{fontSize:".7rem"}}>{cur.icon}</span>
          </div>

          <div style={{fontSize:".84rem",fontWeight:800,color:T.title,marginBottom:10,lineHeight:1.3}}>
            {cur.title}
          </div>

          <div style={{fontSize:".58rem",color:T.body,lineHeight:1.7,marginBottom:cur.pts?8:14,fontWeight:500}}>
            {cur.desc}
          </div>

          {/* Madde listesi (güncel mekanikler) */}
          {cur.pts&&(
            <div style={{background:T.ptBg,border:`1px solid ${T.ptBrd}`,borderRadius:8,padding:"8px 10px",marginBottom:12}}>
              {cur.pts.map((t,i)=>(
                <div key={i} style={{display:"flex",gap:6,fontSize:".52rem",color:T.body,lineHeight:1.55,marginBottom:i<cur.pts.length-1?5:0}}>
                  <span style={{color:T.bullet,fontWeight:900,flexShrink:0}}>•</span>
                  <span>{t}</span>
                </div>
              ))}
            </div>
          )}

          {/* İpucu */}
          <div style={{
            background:T.tipBg,
            border:`1px solid ${T.tipBrd}`,
            borderRadius:8,padding:"9px 12px",marginBottom:20
          }}>
            <div style={{fontSize:".54rem",color:T.tipTx,lineHeight:1.6,fontWeight:600}}>
              {cur.tip}
            </div>
          </div>

          {/* Dot göstergeler */}
          <div style={{display:"flex",justifyContent:"center",gap:5,marginBottom:18}}>
            {TUTORIAL_STEPS.map((_,i)=>(
              <div key={i} onClick={()=>setStep(i)} style={{
                width:i===step?20:6,height:6,borderRadius:3,
                background:i<step?"#30e070":i===step?"#4da6ff":C.brd,
                transition:"all .3s",cursor:"pointer"
              }}/>
            ))}
          </div>

          {/* Butonlar */}
          <div style={{display:"flex",gap:8}}>
            {step>0&&(
              <button onClick={()=>setStep(s=>s-1)} style={{
                flex:1,padding:"10px 0",borderRadius:10,
                border:`1px solid ${C.brd}`,
                background:C.surfaceHover,
                color:T.body,fontSize:".6rem",fontWeight:600,
                cursor:"pointer",fontFamily:"inherit"
              }}>← Geri</button>
            )}
            {!isLast?(
              <button onClick={()=>setStep(s=>s+1)} style={{
                flex:2,padding:"10px 0",borderRadius:10,border:"none",
                background:"linear-gradient(135deg,#1a6ed8,#2485ff)",
                color:"#fff",fontSize:".64rem",fontWeight:700,
                cursor:"pointer",fontFamily:"inherit",
                boxShadow:"0 4px 16px rgba(36,133,255,.35)"
              }}>İleri →</button>
            ):(
              <button onClick={onClose} style={{
                flex:2,padding:"10px 0",borderRadius:10,border:"none",
                background:"linear-gradient(135deg,#1a8449,#2ecc71)",
                color:"#fff",fontSize:".66rem",fontWeight:800,
                cursor:"pointer",fontFamily:"inherit",
                boxShadow:"0 4px 16px rgba(46,204,113,.35)"
              }}>🏆 Hadi Başlayalım!</button>
            )}
          </div>
        </div>
      </div>

      {/* Atla */}
      <button onClick={onClose} style={{
        marginTop:16,background:"none",border:"none",
        color:T.skip,fontSize:".52rem",fontWeight:600,
        cursor:"pointer",fontFamily:"inherit",letterSpacing:1
      }}>Rehberi Atla</button>
    </div>
  );
}
