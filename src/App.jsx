import { useState } from "react";

import {

  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,

  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,

  ResponsiveContainer, Legend,

} from "recharts";



// =====================================================

// 🎨 TROYA THEME

// =====================================================

const theme = {

  green: "#1a7a3c", greenLight: "#25a653", greenBright: "#2ecc71",

  greenDark: "#0f5c2c", greenGlow: "rgba(37,166,83,0.18)",

  bg: "#ffffff", bgCard: "#f5f7fa", bgCardHover: "#eef1f5",

  border: "rgba(37,166,83,0.15)", text: "#1a1a1a", textMuted: "#6b7280",

  red: "#e74c3c", orange: "#f39c12", yellow: "#f1c40f", white: "#ffffff",

};



const css = `

  @import url('https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;600;700;900&display=swap');

  * { margin:0; padding:0; box-sizing:border-box; }

  body { background:${theme.bg}; color:${theme.text}; font-family:'Roboto',sans-serif; overflow-x:hidden; }

  ::-webkit-scrollbar { width:6px; }

  ::-webkit-scrollbar-track { background:${theme.bg}; }

  ::-webkit-scrollbar-thumb { background:${theme.greenDark}; border-radius:3px; }

  @keyframes fadeIn { from{opacity:0;transform:translateY(18px)} to{opacity:1;transform:none} }

  @keyframes pulse { 0%,100%{box-shadow:0 0 0 0 rgba(37,166,83,0.4)} 50%{box-shadow:0 0 0 10px rgba(37,166,83,0)} }

  @keyframes spin { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }

  .fade-in { animation: fadeIn 0.5s ease forwards; }

  .fade-in-d1 { animation: fadeIn 0.5s 0.1s ease both; }

  .fade-in-d2 { animation: fadeIn 0.5s 0.2s ease both; }

  .fade-in-d3 { animation: fadeIn 0.5s 0.3s ease both; }

  .fade-in-d4 { animation: fadeIn 0.5s 0.4s ease both; }

  .card { background:${theme.bgCard}; border:1px solid ${theme.border}; border-radius:14px; padding:20px; transition:all 0.25s ease; box-shadow:0 1px 3px rgba(0,0,0,0.08); }

  .card:hover { border-color:rgba(37,166,83,0.35); background:${theme.bgCardHover}; box-shadow:0 2px 8px rgba(0,0,0,0.1); }

  .stat-card { background:linear-gradient(135deg,${theme.bgCard} 0%,#f0f3f8 100%); border:1px solid ${theme.border}; border-radius:16px; padding:22px; position:relative; overflow:hidden; transition:all 0.3s ease; box-shadow:0 1px 3px rgba(0,0,0,0.08); }

  .stat-card::before { content:''; position:absolute; top:0; right:0; width:80px; height:80px; background:radial-gradient(circle,rgba(37,166,83,0.08) 0%,transparent 70%); border-radius:50%; }

  .stat-card:hover { transform:translateY(-2px); border-color:${theme.greenLight}; box-shadow:0 4px 12px rgba(0,0,0,0.1); }

  .nav-item { display:flex; align-items:center; gap:10px; padding:10px 16px; border-radius:10px; cursor:pointer; transition:all 0.2s ease; color:${theme.textMuted}; font-size:13.5px; font-family:'Roboto',sans-serif; border:1px solid transparent; }

  .nav-item:hover { background:rgba(37,166,83,0.08); color:${theme.text}; }

  .nav-item.active { background:linear-gradient(135deg,${theme.greenDark},rgba(26,122,60,0.6)); color:#fff; border-color:${theme.border}; }

  .badge { display:inline-flex; align-items:center; justify-content:center; padding:3px 10px; border-radius:20px; font-size:11px; font-weight:600; }

  .badge-green { background:rgba(46,204,113,0.15); color:${theme.greenBright}; }

  .badge-red { background:rgba(231,76,60,0.15); color:${theme.red}; }

  .badge-orange { background:rgba(243,156,18,0.15); color:${theme.orange}; }

  .badge-yellow { background:rgba(241,196,15,0.15); color:${theme.yellow}; }

  .badge-blue { background:rgba(52,152,219,0.15); color:#3498db; }

  .btn-primary { background:linear-gradient(135deg,${theme.green},${theme.greenLight}); color:white; border:none; border-radius:10px; padding:10px 22px; font-size:13.5px; font-weight:600; cursor:pointer; transition:all 0.2s ease; font-family:'Roboto',sans-serif; box-shadow:0 2px 8px rgba(37,166,83,0.3); }

  .btn-primary:hover { transform:translateY(-1px); box-shadow:0 4px 20px rgba(37,166,83,0.4); }

  .table-row { transition:background 0.2s ease; }

  .table-row:hover { background:rgba(37,166,83,0.06) !important; }

  .login-bg { min-height:100vh; background:linear-gradient(135deg,#f5f7fa 0%,#ffffff 100%); display:flex; align-items:center; justify-content:center; }

  .login-card { background:#ffffff; border:1px solid rgba(37,166,83,0.2); border-radius:24px; padding:48px 44px; width:420px; box-shadow:0 10px 40px rgba(0,0,0,0.1),0 0 0 1px rgba(37,166,83,0.1); }

  .input-field { width:100%; background:rgba(255,255,255,1); border:1px solid rgba(37,166,83,0.2); border-radius:10px; padding:13px 16px; color:${theme.text}; font-size:14px; font-family:'Roboto',sans-serif; outline:none; transition:all 0.2s ease; }

  .input-field:focus { border-color:${theme.greenLight}; box-shadow:0 0 0 3px rgba(37,166,83,0.12); }

  .input-field::placeholder { color:${theme.textMuted}; }

  .scrollable { overflow-y:auto; height:calc(100vh - 64px); }

  .modal-overlay { position:fixed; inset:0; background:rgba(0,0,0,0.5); display:flex; align-items:center; justify-content:center; z-index:1000; }

  .modal-content { background:#fff; border-radius:16px; padding:32px; max-width:500px; width:90%; box-shadow:0 20px 60px rgba(0,0,0,0.3); }

  .chat-input-wrapper { display:flex; gap:10px; padding:14px; background:${theme.bgCard}; border-top:1px solid ${theme.border}; align-items:flex-end; }

  .chat-input-wrapper textarea { flex:1; border:1px solid ${theme.border}; border-radius:10px; padding:10px 14px; font-family:'Roboto',sans-serif; font-size:13px; resize:none; max-height:100px; background:white; color:${theme.text}; }

  .chat-input-wrapper textarea:focus { outline:none; border-color:${theme.greenLight}; }

`;



// =====================================================

// 📊 YENİLƏNMİŞ DATA

// =====================================================



// ── Filial Performans Datasları ──────────────────────

const branchData = [

  { name: "Yasamal",  martRevenue: 210000, revenue: 195000, target: 220000, perf: 89,  change: -7,  status: "Warning",  employees: 24, trafficDaily: 340 },

  { name: "Nizami",   martRevenue: 185000, revenue: 160000, target: 220000, perf: 73,  change: -14, status: "Critical", employees: 18, trafficDaily: 220 },

  { name: "Gənclik",  martRevenue: 240000, revenue: 248000, target: 230000, perf: 108, change: +3,  status: "Good",     employees: 16, trafficDaily: 280 },

  { name: "Xətai",    martRevenue: 170000, revenue: 168000, target: 210000, perf: 80,  change: -1,  status: "Warning",  employees: 26, trafficDaily: 320 },

  { name: "Sumqayıt", martRevenue: 150000, revenue: 182000, target: 170000, perf: 107, change: +21, status: "Good",     employees: 28, trafficDaily: 450 },

];



// ── Aylıq Maliyyə Göstəriciləri ─────────────────────

const monthlyFinancials = [

  { month: "Mart 2026", sales: 1240000, productCost: 820000, salary: 145000, rent: 52000, other: 38000, totalCost: 1055000, profit: 185000 },

  { month: "Aprel 2026", sales: 1370000, productCost: 910000, salary: 148000, rent: 52000, other: 41000, totalCost: 1151000, profit: 219000 },

];



// ── Gəlir Trendi (₼K = minlərlə) ────────────────────

const revenueChartData = [

  { month: "Yan",  revenue: 980,  target: 1000 },

  { month: "Fev",  revenue: 1050, target: 1050 },

  { month: "Mar",  revenue: 1240, target: 1150 },

  { month: "Apr",  revenue: 1370, target: 1200 },

];



// ── Məhsul Kateqoriyaları — Mart 2026 ───────────────

const productCategoriesMart = [

  { cat: "Süd məh.",  units: 24000, revenue: 180 },

  { cat: "İçkilər",   units: 31000, revenue: 210 },

  { cat: "Şirniyyat", units: 18500, revenue: 132 },

  { cat: "Ət məh.",   units: 12000, revenue: 260 },

  { cat: "M/Tərəvəz", units: 28000, revenue: 155 },

  { cat: "Gigiyena",  units: 9500,  revenue: 98  },

  { cat: "Digər",     units: 15000, revenue: 205 },

];



// ── Məhsul Kateqoriyaları — Aprel 2026 ──────────────

const productCategoriesAprel = [

  { cat: "Süd məh.",  units: 26000, revenue: 194 },

  { cat: "İçkilər",   units: 34000, revenue: 228 },

  { cat: "Şirniyyat", units: 19200, revenue: 139 },

  { cat: "Ət məh.",   units: 13500, revenue: 285 },

  { cat: "M/Tərəvəz", units: 30000, revenue: 168 },

  { cat: "Gigiyena",  units: 10300, revenue: 104 },

  { cat: "Digər",     units: 16000, revenue: 252 },

];



// ── İki ayın məlumatını birləşdiririk (forecast chart üçün) ──

const forecastByCategoryData = productCategoriesMart.map((m, i) => ({

  cat: m.cat,

  mart: m.revenue,

  aprel: productCategoriesAprel[i].revenue,

}));



// ── Filial üzrə Risk Datasları ───────────────────────

const branchRiskData = [

  { name: "Nizami",   issue: "42 refund əməliyyatı", risk: "Yüksək", riskLevel: 85, status: "Aktiv"      },

  { name: "Yasamal",  issue: "Stok fərqi 8%",         risk: "Orta",   riskLevel: 55, status: "Gözləmədə" },

  { name: "Xətai",    issue: "Kamera mismatch",        risk: "Yüksək", riskLevel: 78, status: "Aktiv"      },

  { name: "Gənclik",  issue: "Normal",                 risk: "Aşağı",  riskLevel: 15, status: "Gözləmədə" },

  { name: "Sumqayıt", issue: "Normal",                 risk: "Aşağı",  riskLevel: 10, status: "Gözləmədə" },

];



const theftAlerts = [

  { id: "T-001", date: "Aprel 2026", type: "Kassa Uyğunsuzluğu", loc: "Nizami",  status: "Aktiv"      },

  { id: "T-002", date: "Aprel 2026", type: "Stok Fərqi",          loc: "Yasamal", status: "Gözləmədə" },

  { id: "T-003", date: "Aprel 2026", type: "Kamera Uyğunsuzluğu", loc: "Xətai",   status: "Aktiv"      },

];



const theftTrend = [

  { day: "B.e", risk: 38, incidents: 2 },

  { day: "Ç.a", risk: 55, incidents: 4 },

  { day: "Ç",   risk: 45, incidents: 3 },

  { day: "C.a", risk: 72, incidents: 5 },

  { day: "C",   risk: 68, incidents: 5 },

  { day: "Ş",   risk: 60, incidents: 4 },

  { day: "B",   risk: 82, incidents: 7 },

];



const riskCategories = [

  { name: "Şübhəli Giriş",     value: 40 },

  { name: "Data İtkisi",        value: 10 },

  { name: "Cihaz Dəyişikliyi", value: 19 },

  { name: "Anomal Əməliyyat",   value: 31 },

];



// ── Revenue Forecast ─────────────────────────────────

const forecastData = [

  { month: "Yan",  actual: 980,  forecast: 1000 },

  { month: "Fev",  actual: 1050, forecast: 1050 },

  { month: "Mar",  actual: 1240, forecast: 1150 },

  { month: "Apr",  actual: 1370, forecast: 1200 },

  { month: "May",  actual: null, forecast: 1450 },

  { month: "İyun", actual: null, forecast: 1520 },

  { month: "İyul", actual: null, forecast: 1610 },

];



// ── Zərər Datasları ──────────────────────────────────

const lossData = [

  { id: "1234", product: "Red Bull",  cat: "Enerji içkisi",  loss: -1250, status: "Araşdırılır", reason: "Qiymət Səhvi",         details: "Satış sistemi xətası səbəbindən 500 ₼ zərər baş verdi" },

  { id: "1235", product: "Toyuq",     cat: "Ət məhsulları",  loss: -980,  status: "Araşdırılır", reason: "İstifadədan çıxmış",    details: "Ekspo məhsulu olaraq 3 ay ərzində satılmadı" },

  { id: "1236", product: "Pendir",    cat: "Süd məhsulları", loss: -450,  status: "Bloklanıb",   reason: "Bazar Dəyişikliyi",     details: "Mövsüm sonu endirimində satıldı" },

];



const lossCategories = [

  { name: "Qiymət Səhvi",              value: 40 },

  { name: "İstifadədan çıxmış Məhsul", value: 35 },

  { name: "Tədarük Zənciri",           value: 15 },

  { name: "Bazar Dəyişikliyi",         value: 10 },

];



const lossByCategory = [

  { cat: "Süd məh.", loss: 1250 },

  { cat: "Ət məh.",  loss: 800  },

  { cat: "Un məm.",  loss: 500  },

  { cat: "İçkilər",  loss: 350  },

  { cat: "Digər",    loss: 200  },

];



const COLORS = [theme.greenBright, theme.orange, theme.red, theme.yellow, "#9b59b6"];



// ── Price/Discount data ──────────────────────────────

const categoryProducts = {

  "Süd məhsulları": [

    { name: "Milla Süd 3.2% 1L",   current: 3.30, discounted: 2.80, stock: 410, daysLeft: 12, urgency: "Kritik"  },

    { name: "Pendir 500q",          current: 4.20, discounted: 3.50, stock: 180, daysLeft: 20, urgency: "Yüksək" },

    { name: "Kefir 1L",             current: 2.10, discounted: 1.75, stock: 290, daysLeft: 9,  urgency: "Kritik"  },

  ],

  "Un məmulatları": [

    { name: "Gülümoğlu Çörək 700q", current: 2.20, discounted: 1.85, stock: 290, daysLeft: 8,  urgency: "Kritik"  },

    { name: "Lavaş 5-li",           current: 1.80, discounted: 1.40, stock: 150, daysLeft: 6,  urgency: "Kritik"  },

    { name: "Makaron 400q",         current: 1.50, discounted: 1.20, stock: 320, daysLeft: 45, urgency: "Orta"    },

  ],

  "Ət məhsulları": [

    { name: "Toyuq bud 1kq",        current: 6.50, discounted: 5.20, stock: 95,  daysLeft: 5,  urgency: "Kritik"  },

    { name: "Kolbasa 300q",         current: 3.80, discounted: 3.10, stock: 140, daysLeft: 18, urgency: "Yüksək" },

    { name: "Bifşteks 500q",        current: 8.90, discounted: 7.50, stock: 60,  daysLeft: 7,  urgency: "Kritik"  },

  ],

  "İçkilər": [

    { name: "Coca-Cola 2L",         current: 1.88, discounted: 1.55, stock: 500, daysLeft: 20, urgency: "Yüksək" },

    { name: "Meyve şirəsi 1L",      current: 2.40, discounted: 1.90, stock: 210, daysLeft: 30, urgency: "Orta"    },

  ],

  "Təmizlik məhsulları": [

    { name: "Ariel Yuyucu Toz 9kq", current: 10.00, discounted: 8.50, stock: 320, daysLeft: 48, urgency: "Kritik"  },

    { name: "Fairy Maya 1L",        current: 4.50,  discounted: 3.80, stock: 215, daysLeft: 35, urgency: "Kritik"  },

  ],

  "Uşaq məhsulları": [

    { name: "Pampers Bezi L4",      current: 4.78, discounted: 4.10, stock: 180, daysLeft: 40, urgency: "Yüksək" },

    { name: "Uşaq şampunu 250ml",   current: 3.20, discounted: 2.60, stock: 95,  daysLeft: 55, urgency: "Orta"    },

  ],

  "Yağ və sous": [

    { name: "Zeytun Yağı 1L",       current: 6.40, discounted: 5.50, stock: 145, daysLeft: 55, urgency: "Orta"    },

    { name: "Günəbaxan Yağı 1L",    current: 3.10, discounted: 2.60, stock: 230, daysLeft: 40, urgency: "Yüksək" },

  ],

};



const catIcons = {

  "Süd məhsulları": "🥛", "Un məmulatları": "🍞", "Ət məhsulları": "🥩",

  "İçkilər": "🥤", "Təmizlik məhsulları": "🧴", "Uşaq məhsulları": "👶", "Yağ və sous": "🫙",

};



// =====================================================

// 🔐 MFA PAGE

// =====================================================

function MFAVerification({ onVerified, username }) {

  const [code, setCode] = useState("");

  const [error, setError] = useState("");

  const [loading, setLoading] = useState(false);



  const handleVerify = () => {

    if (!code || code.length !== 6) { setError("6 rəqəmli kod daxil edin."); return; }

    setLoading(true);

    setTimeout(() => {

      if (code === "123456") { onVerified(); }

      else { setError("Kod yanlışdır. Yenidən cəhd edin."); setLoading(false); setCode(""); }

    }, 900);

  };



  return (

    <div className="login-bg">

      <style>{css}</style>

      <div className="login-card fade-in">

        <div style={{ textAlign: "center", marginBottom: 32 }}>

          <div style={{ width: 72, height: 72, borderRadius: 18, margin: "0 auto 16px", background: `linear-gradient(135deg,${theme.green},${theme.greenBright})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 32, boxShadow: `0 8px 32px rgba(37,166,83,0.4)`, animation: "pulse 2.5s infinite" }}>🔐</div>

          <h1 style={{ fontFamily: "'Roboto',sans-serif", fontSize: 28, fontWeight: 700, color: theme.text, letterSpacing: "-0.5px" }}>Doğrulama Kodu</h1>

          <p style={{ color: theme.textMuted, fontSize: 13, marginTop: 8, fontWeight: 500 }}>{username} üçün 6 rəqəmli kodu daxil edin</p>

        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>

          <div>

            <label style={{ display: "block", marginBottom: 7, fontSize: 12.5, fontWeight: 600, color: theme.textMuted, letterSpacing: "0.5px", textTransform: "uppercase" }}>Doğrulama Kodu</label>

            <input className="input-field" type="text" placeholder="000000" maxLength="6" value={code}

              onChange={(e) => { setCode(e.target.value.replace(/\D/g, "")); setError(""); }}

              onKeyDown={(e) => e.key === "Enter" && handleVerify()}

              style={{ fontSize: 18, letterSpacing: "8px", textAlign: "center", fontWeight: 700 }} />

          </div>

          {error && <div style={{ background: "rgba(231,76,60,0.1)", border: "1px solid rgba(231,76,60,0.3)", borderRadius: 8, padding: "10px 14px", fontSize: 13, color: theme.red }}>{error}</div>}

          <button className="btn-primary" style={{ padding: "14px", fontSize: 15, marginTop: 8, width: "100%", borderRadius: 12 }} onClick={handleVerify} disabled={loading}>

            {loading ? <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}><span style={{ display: "inline-block", animation: "spin 0.8s linear infinite" }}>⟳</span>Doğrulanır...</span> : "Doğrula"}

          </button>

          <p style={{ fontSize: 12, color: theme.textMuted, textAlign: "center", marginTop: 6 }}>Demo: 123456 daxil edin</p>

        </div>

      </div>

    </div>

  );

}



// =====================================================

// 🔐 LOGIN PAGE

// =====================================================

function LoginPage({ onLogin }) {

  const [user, setUser] = useState("");

  const [pass, setPass] = useState("");

  const [error, setError] = useState("");

  const [loading, setLoading] = useState(false);

  const [showMFA, setShowMFA] = useState(false);



  const handleLogin = () => {

    if (!user || !pass) { setError("Bütün sahələri doldurun."); return; }

    setLoading(true);

    setTimeout(() => {

      if (user === "admin" && pass === "bravo123") { setShowMFA(true); setLoading(false); }

      else { setError("İstifadəçi adı və ya şifrə yanlışdır."); setLoading(false); }

    }, 900);

  };



  if (showMFA) return <MFAVerification onVerified={onLogin} username={user} />;



  return (

    <div className="login-bg">

      <style>{css}</style>

      <div className="login-card fade-in">

        <div style={{ textAlign: "center", marginBottom: 36 }}>

          <div style={{ width: 72, height: 72, borderRadius: 18, margin: "0 auto 16px", background: `linear-gradient(135deg,${theme.green},${theme.greenBright})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 32, boxShadow: `0 8px 32px rgba(37,166,83,0.4)`, animation: "pulse 2.5s infinite" }}>🛒</div>

          <h1 style={{ fontFamily: "'Roboto',sans-serif", fontSize: 28, fontWeight: 700, color: theme.text, letterSpacing: "-0.5px" }}>TROYA</h1>

          <p style={{ color: theme.textMuted, fontSize: 13, marginTop: 4, fontWeight: 500 }}>Analytics Dashboard</p>

        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>

          <div>

            <label style={{ display: "block", marginBottom: 7, fontSize: 12.5, fontWeight: 600, color: theme.textMuted, letterSpacing: "0.5px", textTransform: "uppercase" }}>İstifadəçi Adı</label>

            <input className="input-field" type="text" placeholder="admin" value={user} onChange={(e) => { setUser(e.target.value); setError(""); }} onKeyDown={(e) => e.key === "Enter" && handleLogin()} />

          </div>

          <div>

            <label style={{ display: "block", marginBottom: 7, fontSize: 12.5, fontWeight: 600, color: theme.textMuted, letterSpacing: "0.5px", textTransform: "uppercase" }}>Şifrə</label>

            <input className="input-field" type="password" placeholder="••••••••" value={pass} onChange={(e) => { setPass(e.target.value); setError(""); }} onKeyDown={(e) => e.key === "Enter" && handleLogin()} />

          </div>

          {error && <div style={{ background: "rgba(231,76,60,0.1)", border: "1px solid rgba(231,76,60,0.3)", borderRadius: 8, padding: "10px 14px", fontSize: 13, color: theme.red }}>{error}</div>}

          <button className="btn-primary" style={{ padding: "14px", fontSize: 15, marginTop: 8, width: "100%", borderRadius: 12 }} onClick={handleLogin} disabled={loading}>

            {loading ? <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}><span style={{ display: "inline-block", animation: "spin 0.8s linear infinite" }}>⟳</span>Giriş edilir...</span> : "Daxil Ol"}

          </button>

          <button style={{ background: "transparent", border: `1px solid ${theme.border}`, color: theme.textMuted, padding: "12px", borderRadius: 10, cursor: "pointer", fontSize: 13, fontWeight: 500, marginTop: 4, transition: "all 0.2s" }}

            onMouseEnter={(e) => (e.target.style.background = "rgba(37,166,83,0.05)")}

            onMouseLeave={(e) => (e.target.style.background = "transparent")}>

            🔑 Şifrəni Unutdum

          </button>

        </div>

      </div>

    </div>

  );

}



// =====================================================

// 🤖 AI CHAT BOT

// =====================================================

function AIChat({ onClose }) {

  const [messages, setMessages] = useState([{ role: "bot", text: "Salam! Bu ay olan ziyanlar, filiallar və ya gəlir haqqında məlumat almaq istəyirsiniz?" }]);

  const [input, setInput] = useState("");

  const [loading, setLoading] = useState(false);



  const handleSend = () => {

    if (!input.trim()) return;

    setMessages((m) => [...m, { role: "user", text: input }]);

    setInput("");

    setLoading(true);

    setTimeout(() => {

      let response = "";

      const q = input.toLowerCase();

      if (q.includes("zəyan") || q.includes("ziyan") || q.includes("zərər")) {

        response = "📊 Bu ay zərər məlumatları:\n\n✓ Ümumi Zərər: ₼8,450\n✓ Zərərli Məhsullar: 17 əd\n✓ Ən böyük zərər: Red Bull (₼1,250)\n✓ Səbəb: Qiymət səhvləri\n\n💡 Tövsiyə: Satış sisteminizi yoxlayın.";

      } else if (q.includes("gəlir") || q.includes("satış")) {

        response = "💰 Gəlir məlumatları:\n\n✓ Mart 2026: ₼1,240,000\n✓ Aprel 2026: ₼1,370,000 (+10.5%)\n✓ Xalis Mənfəət (Apr): ₼219,000\n\n📈 May proqnozu: ₼1,450,000";

      } else if (q.includes("filial") || q.includes("branch")) {

        response = "📍 Filial məlumatları:\n\n🔴 Nizami: Kritik (73%)\n🟡 Yasamal: Warning (89%)\n🟡 Xətai: Warning (80%)\n✅ Gənclik: Yaxşı (108%)\n✅ Sumqayıt: Yaxşı (107%)";

      } else if (q.includes("salam") || q.includes("səlam")) {

        response = "👋 Salam! Mən TROYA AI asistanıyam. Zərər, gəlir, filiallar haqqında məlumat verə bilərəm.";

      } else {

        response = "🤖 " + input + " haqqında daha ətraflı məlumat üçün lütfən: zərər, gəlir, filiallar, satış kimi açar sözlər yazın.";

      }

      setMessages((m) => [...m, { role: "bot", text: response }]);

      setLoading(false);

    }, 800);

  };



  return (

    <div style={{ position: "fixed", bottom: 20, right: 20, width: 350, height: 500, background: "white", borderRadius: 16, boxShadow: "0 10px 40px rgba(0,0,0,0.2)", display: "flex", flexDirection: "column", zIndex: 999, border: `1px solid ${theme.border}` }}>

      <div style={{ padding: 16, background: `linear-gradient(135deg,${theme.green},${theme.greenLight})`, color: "white", borderRadius: "16px 16px 0 0", display: "flex", justifyContent: "space-between", alignItems: "center" }}>

        <span style={{ fontWeight: 600, fontSize: 14 }}>🤖 TROYA AI Asistanı</span>

        <button onClick={onClose} style={{ background: "rgba(255,255,255,0.2)", border: "none", color: "white", borderRadius: 4, padding: "4px 8px", cursor: "pointer", fontSize: 16 }}>×</button>

      </div>

      <div style={{ flex: 1, overflowY: "auto", padding: 14, display: "flex", flexDirection: "column", gap: 10 }}>

        {messages.map((m, i) => (

          <div key={i} style={{ display: "flex", justifyContent: m.role === "user" ? "flex-end" : "flex-start" }}>

            <div style={{ background: m.role === "user" ? theme.green : theme.bgCard, color: m.role === "user" ? "white" : theme.text, padding: "10px 14px", borderRadius: 12, maxWidth: "80%", fontSize: 13, lineHeight: 1.5, border: m.role === "user" ? "none" : `1px solid ${theme.border}`, whiteSpace: "pre-wrap" }}>{m.text}</div>

          </div>

        ))}

        {loading && <div style={{ fontSize: 13, color: theme.textMuted }}>⟳ Düşünülür...</div>}

      </div>

      <div className="chat-input-wrapper">

        <textarea value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && (e.preventDefault(), handleSend())} placeholder="Mesaj yazın..." style={{ fontWeight: 500 }} />

        <button onClick={handleSend} disabled={loading} style={{ background: theme.green, color: "white", border: "none", padding: "8px 14px", borderRadius: 8, cursor: "pointer", fontSize: 16 }}>📤</button>

      </div>

    </div>

  );

}



// =====================================================

// 🧭 SIDEBAR

// =====================================================

const navItems = [

  { id: "overview",  icon: "⊞",  label: "Dashboard" },

  { id: "branches",  icon: "📍", label: "Zəif Filiallar" },

  { id: "price",     icon: "🏷️", label: "Endirim / Az Satılan" },

  { id: "theft",     icon: "🛡",  label: "İtki Riski" },

  { id: "forecast",  icon: "📈", label: "Gəlir Proqnozu" },

  { id: "loss",      icon: "⚠️", label: "Zərərli Məhsullar" },

];



function Sidebar({ active, onNavigate, onLogout }) {

  const [showAI, setShowAI] = useState(false);



  return (

    <>

      <div style={{ width: 230, minHeight: "100vh", background: theme.bgCard, borderRight: `1px solid ${theme.border}`, display: "flex", flexDirection: "column", position: "fixed", left: 0, top: 0, bottom: 0, zIndex: 100, boxShadow: "0 2px 8px rgba(0,0,0,0.08)" }}>

        <div style={{ padding: "22px 20px 18px", borderBottom: `1px solid ${theme.border}`, display: "flex", alignItems: "center", gap: 12 }}>

          <div style={{ width: 38, height: 38, borderRadius: 10, background: `linear-gradient(135deg,${theme.green},${theme.greenBright})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0 }}>🛒</div>

          <div>

            <div style={{ fontFamily: "'Roboto',sans-serif", fontWeight: 700, fontSize: 17, color: theme.text, letterSpacing: "-0.3px" }}>TROYA</div>

            <div style={{ fontSize: 10, color: theme.textMuted, fontWeight: 500 }}>Analytics v2.0</div>

          </div>

        </div>

        <nav style={{ flex: 1, padding: "14px 12px", display: "flex", flexDirection: "column", gap: 3 }}>

          <div style={{ fontSize: 10.5, fontWeight: 700, color: theme.textMuted, letterSpacing: "1px", textTransform: "uppercase", padding: "8px 6px 4px" }}>Əsas Menyu</div>

          {navItems.map((item) => (

            <div key={item.id} className={`nav-item ${active === item.id ? "active" : ""}`} onClick={() => onNavigate(item.id)}>

              <span style={{ fontSize: 15 }}>{item.icon}</span>

              <span>{item.label}</span>

            </div>

          ))}

        </nav>

        <div style={{ padding: "14px 12px", borderTop: `1px solid ${theme.border}` }}>

          <button onClick={() => setShowAI(!showAI)} style={{ width: "100%", display: "flex", alignItems: "center", gap: 10, padding: "10px 14px", borderRadius: 10, cursor: "pointer", background: "rgba(26,122,60,0.08)", border: `1px solid ${theme.border}`, color: theme.green, fontSize: 13.5, fontWeight: 500, transition: "all 0.2s" }}

            onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(26,122,60,0.15)")}

            onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(26,122,60,0.08)")}>

            <span>🤖</span> AI Yardımcı

          </button>

        </div>

        <div style={{ padding: "8px 12px", borderTop: `1px solid ${theme.border}` }}>

          <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 14px", borderRadius: 10, cursor: "pointer", background: "rgba(231,76,60,0.06)", border: "1px solid rgba(231,76,60,0.15)", color: "#e74c3c", fontSize: 13.5, fontWeight: 500, transition: "all 0.2s" }} onClick={onLogout}

            onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(231,76,60,0.12)")}

            onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(231,76,60,0.06)")}>

            <span>🚪</span> Çıxış

          </div>

        </div>

      </div>

      {showAI && <AIChat onClose={() => setShowAI(false)} />}

    </>

  );

}



// =====================================================

// 🔝 TOP BAR

// =====================================================

function TopBar({ title, subtitle }) {

  const dateStr = new Date().toLocaleDateString("az-AZ", { day: "2-digit", month: "long", year: "numeric" });

  return (

    <div style={{ height: 64, background: theme.white, borderBottom: `1px solid ${theme.border}`, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 28px", position: "sticky", top: 0, zIndex: 50, boxShadow: "0 1px 3px rgba(0,0,0,0.08)" }}>

      <div>

        <h2 style={{ fontFamily: "'Roboto',sans-serif", fontWeight: 700, fontSize: 18, color: theme.text }}>{title}</h2>

        {subtitle && <p style={{ fontSize: 12, color: theme.textMuted, marginTop: 1 }}>{subtitle}</p>}

      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>

        <span style={{ fontSize: 12.5, color: theme.textMuted }}>📅 {dateStr}</span>

        <div style={{ width: 36, height: 36, borderRadius: "50%", background: `linear-gradient(135deg,${theme.green},${theme.greenBright})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, cursor: "pointer" }}>👤</div>

      </div>

    </div>

  );

}



// =====================================================

// 📦 SHARED COMPONENTS

// =====================================================

function StatCard({ icon, label, value, sub, subColor }) {

  return (

    <div className="stat-card fade-in">

      <div style={{ fontSize: 26, marginBottom: 10 }}>{icon}</div>

      <div style={{ fontSize: 12, color: theme.textMuted, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: 6 }}>{label}</div>

      <div style={{ fontSize: 26, fontWeight: 700, fontFamily: "'Roboto',sans-serif", color: theme.text }}>{value}</div>

      {sub && <div style={{ fontSize: 12, color: subColor || theme.textMuted, marginTop: 5 }}>{sub}</div>}

    </div>

  );

}



function SectionTitle({ children }) {

  return (

    <h3 style={{ fontFamily: "'Roboto',sans-serif", fontSize: 15, fontWeight: 700, color: theme.text, marginBottom: 16, paddingBottom: 10, borderBottom: `1px solid ${theme.border}`, display: "flex", alignItems: "center", gap: 8 }}>

      {children}

    </h3>

  );

}



function StatusBadge({ status }) {

  const map = {

    Good: "badge-green", Warning: "badge-orange", Critical: "badge-red",

    Gözləmədə: "badge-yellow", Aktiv: "badge-red", Bloklanıb: "badge-red",

    Araşdırılır: "badge-orange", "Təsdiq Edildi": "badge-green",

    "Yüksək": "badge-red", "Orta": "badge-orange", "Aşağı": "badge-green",

    Improved: "badge-blue",

  };

  return <span className={`badge ${map[status] || "badge-yellow"}`}>{status}</span>;

}



// =====================================================

// 📊 PAGE 1 — OVERVIEW (YENİLƏNMİŞ DATA)

// =====================================================

function OverviewPage() {

  const apr = monthlyFinancials[1];

  const mar = monthlyFinancials[0];

  const revenueChange = (((apr.sales - mar.sales) / mar.sales) * 100).toFixed(1);

  const profitChange  = (((apr.profit - mar.profit) / mar.profit) * 100).toFixed(1);



  return (

    <div style={{ padding: 28, display: "flex", flexDirection: "column", gap: 22 }}>

      {/* ── Stat Kartlar ── */}

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16 }}>

        <StatCard icon="💰" label="Aylıq Satış (Apr)" value="₼1.37M" sub={`↑ ${revenueChange}% Martdan`} subColor={theme.greenBright} />

        <StatCard icon="📊" label="Xalis Mənfəət (Apr)" value="₼219K" sub={`↑ ${profitChange}% Martdan`} subColor={theme.greenBright} />

        <StatCard icon="📉" label="Ümumi Xərclər (Apr)" value="₼1.15M" sub="Məhsul + İşçi + İcarə" subColor={theme.orange} />

        <StatCard icon="⚠️" label="Zəif Filiallar" value="3" sub="Nizami Kritik" subColor={theme.red} />

      </div>



      {/* ── Aylıq Maliyyə Xülasəsi ── */}

      <div className="card fade-in-d1">

        <SectionTitle>📋 Aylıq Maliyyə Xülasəsi — Mart & Aprel 2026</SectionTitle>

        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>

          <thead>

            <tr style={{ borderBottom: `1px solid ${theme.border}` }}>

              {["Göstərici", "Mart 2026", "Aprel 2026", "Dəyişim"].map((h) => (

                <th key={h} style={{ textAlign: "left", padding: "9px 12px", color: theme.textMuted, fontWeight: 600, fontSize: 11.5, textTransform: "uppercase" }}>{h}</th>

              ))}

            </tr>

          </thead>

          <tbody>

            {[

              { label: "💰 Satış Gəliri",     mart: apr.sales,       aprel: mar.sales       , isMart: false },

              { label: "🛒 Məhsul Xərci",     mart: mar.productCost, aprel: apr.productCost , isNeg: true   },

              { label: "👥 İşçi Maaşı",       mart: mar.salary,      aprel: apr.salary      , isNeg: true   },

              { label: "🏢 İcarə + Kommunal", mart: mar.rent,        aprel: apr.rent        , isNeg: true   },

              { label: "📦 Digər Xərclər",    mart: mar.other,       aprel: apr.other       , isNeg: true   },

              { label: "📊 Ümumi Xərc",       mart: mar.totalCost,   aprel: apr.totalCost   , isNeg: true   },

              { label: "✅ Xalis Mənfəət",    mart: mar.profit,      aprel: apr.profit      , isProfit: true},

            ].map((row, i) => {

              const martVal  = i === 0 ? mar.sales       : row.mart;

              const aprelVal = i === 0 ? apr.sales       : row.aprel;

              const diff     = aprelVal - martVal;

              const pct      = ((diff / martVal) * 100).toFixed(1);

              const isUp     = diff > 0;

              const diffColor = row.isNeg

                ? (isUp ? theme.red : theme.greenBright)

                : (row.isProfit ? (isUp ? theme.greenBright : theme.red) : (isUp ? theme.greenBright : theme.red));

              return (

                <tr key={i} className="table-row" style={{ borderBottom: `1px solid rgba(37,166,83,0.08)`, background: row.isProfit ? "rgba(46,204,113,0.04)" : "transparent" }}>

                  <td style={{ padding: "11px 12px", fontWeight: row.isProfit ? 700 : 500, color: row.isProfit ? theme.greenBright : theme.text }}>{row.label}</td>

                  <td style={{ padding: "11px 12px", color: theme.textMuted }}>₼{martVal.toLocaleString()}</td>

                  <td style={{ padding: "11px 12px", fontWeight: 600, color: row.isProfit ? theme.greenBright : theme.text }}>₼{aprelVal.toLocaleString()}</td>

                  <td style={{ padding: "11px 12px", color: diffColor, fontWeight: 600, fontSize: 12 }}>

                    {isUp ? "↑" : "↓"} {Math.abs(pct)}%

                  </td>

                </tr>

              );

            })}

          </tbody>

        </table>

      </div>



      {/* ── Gəlir Trendi ── */}

      <div className="card fade-in-d2">

          <SectionTitle>📉 Gəlir Trendi (₼K)</SectionTitle>

          <ResponsiveContainer width="100%" height={220}>

            <LineChart data={revenueChartData}>

              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" />

              <XAxis dataKey="month" stroke={theme.textMuted} tick={{ fontSize: 11 }} />

              <YAxis stroke={theme.textMuted} tick={{ fontSize: 11 }} tickFormatter={(v) => `${v}K`} />

              <Tooltip contentStyle={{ background: theme.white, border: `1px solid ${theme.border}`, borderRadius: 8 }} formatter={(v) => `₼${v}K`} />

              <Line type="monotone" dataKey="revenue" stroke={theme.greenBright} strokeWidth={2.5} dot={{ r: 4, fill: theme.greenBright }} name="Gəlir" />

              <Line type="monotone" dataKey="target" stroke={theme.textMuted} strokeWidth={2} strokeDasharray="5 5" dot={false} name="Hədəf" />

            </LineChart>

          </ResponsiveContainer>

          <div style={{ marginTop: 12, padding: "10px 14px", background: "rgba(46,204,113,0.08)", borderRadius: 8, border: "1px solid rgba(46,204,113,0.2)", fontSize: 12, color: theme.greenBright }}>

            ✅ Aprel 2026-da ₼1.37M — Hədəfi aşdı

          </div>

      </div>

    </div>

  );

}



// =====================================================

// 📍 PAGE 2 — UNDERPERFORMING BRANCHES

// =====================================================

function BranchesPage() {

  const weakBranches = branchData.filter((b) => b.perf < 100);



  return (

    <div style={{ padding: 28, display: "flex", flexDirection: "column", gap: 22 }}>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16 }}>

        <StatCard icon="🏪" label="Ümumi Filiallar" value="5" sub="Monitorinqdə" subColor={theme.greenBright} />

        <StatCard icon="🔴" label="Kritik Filiallar" value="1" sub="Nizami — 73%" subColor={theme.red} />

        <StatCard icon="🟡" label="Warning Filiallar" value="2" sub="Yasamal, Xətai" subColor={theme.orange} />

        <StatCard icon="✅" label="Yaxşı Filiallar" value="2" sub="Gənclik, Sumqayıt" subColor={theme.greenBright} />

      </div>



      <div style={{ display: "grid", gridTemplateColumns: "2.5fr 1.5fr", gap: 20 }}>

        <div className="card fade-in-d1">

          <SectionTitle>📊 Filialların Ətraflı Müqayisəsi — Mart & Aprel 2026</SectionTitle>

          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12.5 }}>

            <thead>

              <tr style={{ borderBottom: `1px solid ${theme.border}` }}>

                {["Filial", "Mart", "Aprel", "Hədəf", "Perf.", "Dəyişim", "İşçi", "Status"].map((h) => (

                  <th key={h} style={{ textAlign: "left", padding: "8px 8px", color: theme.textMuted, fontWeight: 600, fontSize: 11, textTransform: "uppercase" }}>{h}</th>

                ))}

              </tr>

            </thead>

            <tbody>

              {branchData.map((b, i) => (

                <tr key={i} className="table-row" style={{ borderBottom: `1px solid rgba(37,166,83,0.07)`, background: b.status === "Critical" ? "rgba(231,76,60,0.02)" : "transparent" }}>

                  <td style={{ padding: "10px 8px", fontWeight: 700 }}>📍 {b.name}</td>

                  <td style={{ padding: "10px 8px", color: theme.textMuted, fontSize: 11.5 }}>₼{(b.martRevenue / 1000).toFixed(0)}K</td>

                  <td style={{ padding: "10px 8px", fontWeight: 600 }}>₼{(b.revenue / 1000).toFixed(0)}K</td>

                  <td style={{ padding: "10px 8px", color: theme.textMuted, fontSize: 11.5 }}>₼{(b.target / 1000).toFixed(0)}K</td>

                  <td style={{ padding: "10px 8px", color: b.perf >= 100 ? theme.greenBright : b.perf >= 80 ? theme.orange : theme.red, fontWeight: 700 }}>{b.perf}%</td>

                  <td style={{ padding: "10px 8px", color: b.change > 0 ? theme.greenBright : theme.red, fontWeight: 600, fontSize: 12 }}>

                    {b.change > 0 ? "↑" : "↓"}{Math.abs(b.change)}%

                  </td>

                  <td style={{ padding: "10px 8px", fontSize: 11.5, color: theme.textMuted }}>{b.employees}</td>

                  <td style={{ padding: "10px 8px" }}><StatusBadge status={b.status} /></td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>



        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>

          <div className="card fade-in-d2">

            <SectionTitle>🤖 AI Təhlili</SectionTitle>

            {[

              { icon: "📉", title: "Nizami — Kritik",    desc: "Aprel: ₼160K — Hədəfdən 27% aşağı" },

              { icon: "⚠️", title: "Yasamal — Warning",  desc: "Aprel: ₼195K — Martdan ↓7%" },

              { icon: "⚠️", title: "Xətai — Warning",    desc: "Aprel: ₼168K — Hədəfdən 20% aşağı" },

              { icon: "✅", title: "Sumqayıt — Artım",   desc: "Aprel: ₼182K — Martdan ↑21%" },

            ].map((item, i) => (

              <div key={i} style={{ display: "flex", gap: 10, padding: "9px 0", borderBottom: i < 3 ? `1px solid ${theme.border}` : "none" }}>

                <span style={{ fontSize: 18 }}>{item.icon}</span>

                <div>

                  <div style={{ fontSize: 12.5, fontWeight: 600, color: theme.text }}>{item.title}</div>

                  <div style={{ fontSize: 11, color: theme.textMuted, marginTop: 1 }}>{item.desc}</div>

                </div>

              </div>

            ))}

          </div>



          <div className="card fade-in-d3">

            <SectionTitle>✅ Tövsiyələr</SectionTitle>

            {[

              { action: "Nizami — Endirimlər Artır",  impact: "Yüksək", color: theme.greenBright },

              { action: "Yasamal — Lokal Kampanya",   impact: "Orta",   color: theme.orange },

              { action: "Xətai — Heyət Yenidən",     impact: "Orta",   color: theme.orange },

            ].map((item, i) => (

              <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0", borderBottom: i < 2 ? `1px solid ${theme.border}` : "none" }}>

                <span style={{ fontSize: 12, color: theme.text }}>{item.action}</span>

                <span className="badge" style={{ background: `${item.color}18`, color: item.color, fontSize: 10.5 }}>{item.impact}</span>

              </div>

            ))}

          </div>

        </div>

      </div>



      {/* Filial Gəlir Müqayisə Çartı */}

      <div className="card fade-in-d4">

        <SectionTitle>📊 Mart vs Aprel Gəlir Müqayisəsi (₼K)</SectionTitle>

        <ResponsiveContainer width="100%" height={220}>

          <BarChart data={branchData.map(b => ({ name: b.name, mart: Math.round(b.martRevenue / 1000), aprel: Math.round(b.revenue / 1000), hədəf: Math.round(b.target / 1000) }))} barSize={28}>

            <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" />

            <XAxis dataKey="name" stroke={theme.textMuted} tick={{ fontSize: 11 }} />

            <YAxis stroke={theme.textMuted} tick={{ fontSize: 11 }} tickFormatter={(v) => `${v}K`} />

            <Tooltip contentStyle={{ background: theme.white, border: `1px solid ${theme.border}`, borderRadius: 8 }} formatter={(v) => `₼${v}K`} />

            <Legend />

            <Bar dataKey="mart"  fill={theme.textMuted}   name="Mart 2026"  radius={[3, 3, 0, 0]} opacity={0.6} />

            <Bar dataKey="aprel" fill={theme.greenBright} name="Aprel 2026" radius={[3, 3, 0, 0]} />

            <Bar dataKey="hədəf" fill={theme.orange}      name="Hədəf"      radius={[3, 3, 0, 0]} opacity={0.5} />

          </BarChart>

        </ResponsiveContainer>

      </div>

    </div>

  );

}



// =====================================================

// 💰 PAGE 3 — PRICE OPTIMIZATION

// =====================================================

function PricePage() {

  const [selectedCat, setSelectedCat] = useState(null);

  const [modalProduct, setModalProduct] = useState(null);

  const [appliedMap, setAppliedMap] = useState({});

  const [notification, setNotification] = useState(null);

  const [mBranch, setMBranch] = useState("");

  const [mEmail, setMEmail] = useState("");

  const [mError, setMError] = useState("");

  const [mSent, setMSent] = useState(false);



  const openModal = (p) => { setModalProduct(p); setMBranch(""); setMEmail(""); setMError(""); setMSent(false); };

  const closeModal = () => setModalProduct(null);

  const handleSend = () => {

    if (!mBranch) { setMError("Filial seçin."); return; }

    if (!mEmail)  { setMError("Email ünvanı daxil edin."); return; }

    const key = `${selectedCat}|${modalProduct.name}`;

    setAppliedMap(a => ({ ...a, [key]: true }));

    setMSent(true);

    setNotification({ name: modalProduct.name, email: mEmail, branch: mBranch });

    setTimeout(() => { setNotification(null); closeModal(); }, 2500);

  };

  const urgColor = (u) => u === "Kritik" ? theme.red : u === "Yüksək" ? theme.orange : theme.yellow;

  const cats = Object.keys(categoryProducts);



  return (

    <div style={{ padding: 28, display: "flex", flexDirection: "column", gap: 22 }}>

      {notification && (

        <div style={{ position: "fixed", top: 24, right: 24, zIndex: 2000, background: theme.green, color: "#fff", borderRadius: 12, padding: "14px 20px", boxShadow: "0 8px 32px rgba(0,0,0,0.2)", fontSize: 13, fontWeight: 500, display: "flex", alignItems: "center", gap: 10, animation: "fadeIn 0.3s ease" }}>

          ✅ Bildiriş göndərildi — <strong>{notification.email}</strong>

        </div>

      )}



      {!selectedCat && (

        <>

          <div style={{ fontSize: 14, color: theme.textMuted, marginBottom: 4 }}>Kateqoriya seçin — məhsulları görün və endirim tətbiq edin</div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16 }}>

            {cats.map(cat => {

              const products = categoryProducts[cat];

              const kritik   = products.filter(p => p.urgency === "Kritik").length;

              const applied  = products.filter(p => appliedMap[`${cat}|${p.name}`]).length;

              return (

                <div key={cat} className="stat-card" style={{ cursor: "pointer" }} onClick={() => setSelectedCat(cat)}>

                  <div style={{ fontSize: 30, marginBottom: 10 }}>{catIcons[cat]}</div>

                  <div style={{ fontSize: 13, fontWeight: 700, color: theme.text, marginBottom: 6 }}>{cat}</div>

                  <div style={{ fontSize: 11, color: theme.textMuted, marginBottom: 8 }}>{products.length} məhsul</div>

                  {kritik > 0 && <span className="badge badge-red" style={{ fontSize: 10 }}>🔴 {kritik} kritik</span>}

                  {applied > 0 && <span className="badge badge-green" style={{ fontSize: 10, marginLeft: 4 }}>✓ {applied} tətbiq</span>}

                  <div style={{ position: "absolute", bottom: 14, right: 16, fontSize: 18, color: theme.greenLight, opacity: 0.5 }}>›</div>

                </div>

              );

            })}

          </div>

        </>

      )}



      {selectedCat && (

        <>

          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>

            <button onClick={() => setSelectedCat(null)} style={{ background: "none", border: `1px solid ${theme.border}`, borderRadius: 8, padding: "6px 14px", cursor: "pointer", fontSize: 13, color: theme.textMuted, display: "flex", alignItems: "center", gap: 6 }}>← Geri</button>

            <span style={{ fontSize: 20 }}>{catIcons[selectedCat]}</span>

            <h3 style={{ fontSize: 16, fontWeight: 700, color: theme.text }}>{selectedCat}</h3>

          </div>

          <div className="card fade-in-d1">

            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>

              <thead>

                <tr style={{ borderBottom: `1px solid ${theme.border}` }}>

                  {["Məhsul", "Cari qiymət", "Endirimli", "Stok", "Son vaxt", "Təcililik", "Əməliyyat"].map(h => (

                    <th key={h} style={{ textAlign: "left", padding: "10px 12px", color: theme.textMuted, fontWeight: 600, fontSize: 11, textTransform: "uppercase" }}>{h}</th>

                  ))}

                </tr>

              </thead>

              <tbody>

                {categoryProducts[selectedCat].map((p, i) => {

                  const disc = Math.round((1 - p.discounted / p.current) * 100);

                  const key  = `${selectedCat}|${p.name}`;

                  const isApplied = appliedMap[key];

                  return (

                    <tr key={i} className="table-row" style={{ borderBottom: `1px solid rgba(37,166,83,0.07)`, opacity: isApplied ? 0.55 : 1 }}>

                      <td style={{ padding: "12px 12px", fontWeight: 600 }}>{p.name}</td>

                      <td style={{ padding: "12px 12px", textDecoration: isApplied ? "line-through" : "none", color: theme.textMuted }}>₼{p.current.toFixed(2)}</td>

                      <td style={{ padding: "12px 12px" }}>

                        <span style={{ color: theme.greenBright, fontWeight: 700 }}>₼{p.discounted.toFixed(2)}</span>

                        <span style={{ marginLeft: 6, fontSize: 10, background: "rgba(46,204,113,0.12)", color: theme.greenBright, padding: "2px 6px", borderRadius: 8 }}>-{disc}%</span>

                      </td>

                      <td style={{ padding: "12px 12px", color: theme.orange }}>{p.stock} əd</td>

                      <td style={{ padding: "12px 12px", color: p.daysLeft <= 10 ? theme.red : theme.orange, fontWeight: p.daysLeft <= 10 ? 700 : 400 }}>{p.daysLeft} gün</td>

                      <td style={{ padding: "12px 12px" }}><span className="badge" style={{ background: `${urgColor(p.urgency)}18`, color: urgColor(p.urgency), fontSize: 11 }}>{p.urgency}</span></td>

                      <td style={{ padding: "12px 12px" }}>

                        {isApplied ? <span style={{ color: theme.greenBright, fontWeight: 700, fontSize: 12 }}>✓ Tətbiq edildi</span>

                          : <button className="btn-primary" style={{ padding: "6px 14px", fontSize: 12 }} onClick={() => openModal(p)}>Endirim tətbiq et</button>}

                      </td>

                    </tr>

                  );

                })}

              </tbody>

            </table>

          </div>

        </>

      )}



      {modalProduct && (

        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000 }} onClick={closeModal}>

          <div style={{ background: "#fff", borderRadius: 16, padding: 28, width: 460, maxWidth: "90%", boxShadow: "0 20px 60px rgba(0,0,0,0.25)", border: `1px solid ${theme.border}` }} onClick={e => e.stopPropagation()}>

            {mSent ? (

              <div style={{ textAlign: "center", padding: "24px 0" }}>

                <div style={{ width: 60, height: 60, borderRadius: "50%", background: "rgba(46,204,113,0.15)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px", fontSize: 30 }}>✓</div>

                <h3 style={{ fontSize: 18, fontWeight: 700, color: theme.text, marginBottom: 8 }}>Bildiriş göndərildi!</h3>

                <p style={{ fontSize: 13, color: theme.textMuted, lineHeight: 1.6 }}><strong>{mEmail}</strong> ünvanına<br /><strong>{modalProduct.name}</strong> üçün endirim bildirişi göndərildi.</p>

              </div>

            ) : (

              <>

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>

                  <div>

                    <h3 style={{ fontSize: 16, fontWeight: 700, color: theme.text }}>Endirim tətbiq et</h3>

                    <p style={{ fontSize: 12, color: theme.textMuted, marginTop: 3 }}>Filial işçisinə bildiriş göndərin</p>

                  </div>

                  <button onClick={closeModal} style={{ background: "none", border: `1px solid ${theme.border}`, borderRadius: 8, width: 28, height: 28, cursor: "pointer", fontSize: 18, color: theme.textMuted, lineHeight: 1 }}>×</button>

                </div>

                <div style={{ background: theme.bgCard, borderRadius: 10, padding: "12px 16px", marginBottom: 16, display: "flex", justifyContent: "space-between", alignItems: "center" }}>

                  <div><div style={{ fontSize: 11, color: theme.textMuted, marginBottom: 3 }}>MƏHSUL</div><div style={{ fontSize: 14, fontWeight: 700 }}>{modalProduct.name}</div></div>

                  <div style={{ textAlign: "right" }}>

                    <div style={{ fontSize: 11, color: theme.textMuted, marginBottom: 3 }}>ENDİRİMLİ QİYMƏT</div>

                    <div><span style={{ textDecoration: "line-through", color: theme.textMuted, fontSize: 12, marginRight: 6 }}>₼{modalProduct.current.toFixed(2)}</span><span style={{ color: theme.greenBright, fontWeight: 700, fontSize: 16 }}>₼{modalProduct.discounted.toFixed(2)}</span></div>

                  </div>

                </div>

                <div style={{ marginBottom: 14 }}>

                  <label style={{ display: "block", fontSize: 12, color: theme.textMuted, marginBottom: 6, fontWeight: 600 }}>FİLİAL SEÇİN</label>

                  <select value={mBranch} onChange={e => { setMBranch(e.target.value); setMError(""); }} style={{ width: "100%", padding: "10px 12px", borderRadius: 8, border: `1px solid ${theme.border}`, fontSize: 13, background: "#fff", color: theme.text }}>

                    <option value="">— Filial seçin —</option>

                    {branchData.map(b => <option key={b.name} value={b.name}>{b.name} filialı</option>)}

                  </select>

                </div>

                <div style={{ marginBottom: 14 }}>

                  <label style={{ display: "block", fontSize: 12, color: theme.textMuted, marginBottom: 6, fontWeight: 600 }}>İŞÇİ EMAİLİ</label>

                  <input type="email" value={mEmail} onChange={e => { setMEmail(e.target.value); setMError(""); }} placeholder="ornek@troya.az" style={{ width: "100%", padding: "10px 12px", borderRadius: 8, border: `1px solid ${theme.border}`, fontSize: 13, outline: "none", color: theme.text }} />

                </div>

                {mError && <div style={{ background: "rgba(231,76,60,0.1)", border: "1px solid rgba(231,76,60,0.3)", borderRadius: 8, padding: "9px 14px", fontSize: 13, color: theme.red, marginBottom: 14 }}>{mError}</div>}

                <div style={{ background: "rgba(37,166,83,0.06)", border: `1px solid ${theme.border}`, borderRadius: 8, padding: "10px 14px", marginBottom: 18, fontSize: 12, color: theme.textMuted, lineHeight: 1.7 }}>

                  <div><strong style={{ color: theme.text }}>Kimə:</strong> {mEmail || "—"}</div>

                  <div><strong style={{ color: theme.text }}>Filial:</strong> {mBranch || "—"}</div>

                  <div><strong style={{ color: theme.text }}>Məhsul:</strong> {modalProduct.name} → <span style={{ color: theme.greenBright }}>₼{modalProduct.discounted.toFixed(2)}</span></div>

                </div>

                <div style={{ display: "flex", gap: 10 }}>

                  <button onClick={closeModal} style={{ flex: 1, padding: 11, borderRadius: 10, border: `1px solid ${theme.border}`, background: "transparent", cursor: "pointer", fontSize: 13, color: theme.text }}>Ləğv et</button>

                  <button className="btn-primary" style={{ flex: 1, padding: 11 }} onClick={handleSend}>📧 Bildiriş göndər</button>

                </div>

              </>

            )}

          </div>

        </div>

      )}

    </div>

  );

}



// =====================================================

// 🛡 PAGE 4 — THEFT RISK (FİLİAL ƏSASLI YENİ DATA)

// =====================================================

function TheftPage() {

  const [confirmedAlerts, setConfirmedAlerts] = useState({});



  const riskColor = (risk) => risk === "Yüksək" ? theme.red : risk === "Orta" ? theme.orange : theme.greenBright;



  return (

    <div style={{ padding: 28, display: "flex", flexDirection: "column", gap: 22 }}>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16 }}>

        <StatCard icon="🔴" label="Yüksək Risk Filiallar" value="2" sub="Nizami, Xətai" subColor={theme.red} />

        <StatCard icon="🟡" label="Orta Risk Filiallar" value="1" sub="Yasamal" subColor={theme.orange} />

        <StatCard icon="🚫" label="Aktiv Xəbərdarlıqlar" value="3" sub="Aprel 2026" subColor={theme.red} />

        <StatCard icon="📊" label="Risk Trendi" value="+12%" subColor={theme.red} sub="Həftəlik artım" />

      </div>



      {/* Filial üzrə Risk Cədvəli */}

      <div className="card fade-in-d1">

        <SectionTitle>📍 Filial üzrə Risk Statusu — Aprel 2026</SectionTitle>

        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>

          <thead>

            <tr style={{ borderBottom: `1px solid ${theme.border}` }}>

              {["Filial", "Şübhəli Əməliyyat / Vəziyyət", "Risk Səviyyəsi", "Risk Göstəricisi", "Status"].map(h => (

                <th key={h} style={{ textAlign: "left", padding: "9px 12px", color: theme.textMuted, fontWeight: 600, fontSize: 11, textTransform: "uppercase" }}>{h}</th>

              ))}

            </tr>

          </thead>

          <tbody>

            {branchRiskData.map((b, i) => (

              <tr key={i} className="table-row" style={{ borderBottom: `1px solid rgba(37,166,83,0.07)`, background: b.risk === "Yüksək" ? "rgba(231,76,60,0.02)" : "transparent" }}>

                <td style={{ padding: "12px 12px", fontWeight: 700 }}>📍 {b.name}</td>

                <td style={{ padding: "12px 12px", color: theme.text }}>{b.issue}</td>

                <td style={{ padding: "12px 12px" }}>

                  <span className="badge" style={{ background: `${riskColor(b.risk)}18`, color: riskColor(b.risk), fontSize: 11 }}>{b.risk}</span>

                </td>

                <td style={{ padding: "12px 12px" }}>

                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>

                    <div style={{ width: 80, height: 7, borderRadius: 4, background: "rgba(0,0,0,0.06)" }}>

                      <div style={{ width: `${b.riskLevel}%`, height: "100%", borderRadius: 4, background: riskColor(b.risk) }} />

                    </div>

                    <span style={{ fontSize: 12, fontWeight: 700, color: riskColor(b.risk) }}>{b.riskLevel}%</span>

                  </div>

                </td>

                <td style={{ padding: "12px 12px" }}><StatusBadge status={b.status} /></td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>



      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>

        <div className="card fade-in-d2">

          <SectionTitle>📉 Risk Trendi (Son 7 Gün)</SectionTitle>

          <ResponsiveContainer width="100%" height={200}>

            <AreaChart data={theftTrend}>

              <defs>

                <linearGradient id="riskGrad" x1="0" y1="0" x2="0" y2="1">

                  <stop offset="5%" stopColor={theme.red} stopOpacity={0.3} />

                  <stop offset="95%" stopColor={theme.red} stopOpacity={0} />

                </linearGradient>

              </defs>

              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" />

              <XAxis dataKey="day" stroke={theme.textMuted} tick={{ fontSize: 11 }} />

              <YAxis stroke={theme.textMuted} tick={{ fontSize: 11 }} />

              <Tooltip contentStyle={{ background: theme.white, border: `1px solid ${theme.border}`, borderRadius: 8 }} />

              <Area type="monotone" dataKey="risk" stroke={theme.red} strokeWidth={2.5} fill="url(#riskGrad)" name="Risk %" />

            </AreaChart>

          </ResponsiveContainer>

        </div>



        <div className="card fade-in-d3">

          <SectionTitle>🔵 Risk Kateqoriyaları</SectionTitle>

          <div style={{ display: "flex", justifyContent: "center" }}>

            <PieChart width={200} height={200}>

              <Pie data={riskCategories} cx={100} cy={100} innerRadius={55} outerRadius={90} dataKey="value" paddingAngle={2}>

                {riskCategories.map((_, i) => <Cell key={i} fill={[theme.red, theme.orange, theme.greenBright, theme.yellow][i]} />)}

              </Pie>

              <Tooltip contentStyle={{ background: theme.white, border: `1px solid ${theme.border}`, borderRadius: 8, fontSize: 12 }} />

            </PieChart>

          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 6, marginTop: 8 }}>

            {riskCategories.map((r, i) => (

              <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12 }}>

                <div style={{ width: 10, height: 10, borderRadius: 2, background: [theme.red, theme.orange, theme.greenBright, theme.yellow][i], flexShrink: 0 }} />

                <span style={{ color: theme.text }}>{r.name}</span>

                <span style={{ marginLeft: "auto", fontWeight: 600, color: theme.textMuted }}>{r.value}%</span>

              </div>

            ))}

          </div>

        </div>

      </div>



      <div className="card fade-in-d4">

        <SectionTitle>📋 Aktiv Xəbərdarlıqlar — Aprel 2026</SectionTitle>

        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>

          <thead>

            <tr style={{ borderBottom: `1px solid ${theme.border}` }}>

              {["ID", "Tarix", "Növ", "Filial", "Status", "Əməliyyat"].map(h => (

                <th key={h} style={{ textAlign: "left", padding: "8px 10px", color: theme.textMuted, fontWeight: 600, fontSize: 11, textTransform: "uppercase" }}>{h}</th>

              ))}

            </tr>

          </thead>

          <tbody>

            {theftAlerts.map((a, i) => (

              <tr key={i} className="table-row" style={{ borderBottom: `1px solid rgba(37,166,83,0.07)` }}>

                <td style={{ padding: "10px 10px", color: theme.textMuted }}>{a.id}</td>

                <td style={{ padding: "10px 10px" }}>{a.date}</td>

                <td style={{ padding: "10px 10px", fontWeight: 500 }}>{a.type}</td>

                <td style={{ padding: "10px 10px", color: theme.textMuted }}>📍 {a.loc}</td>

                <td style={{ padding: "10px 10px" }}>

                  {confirmedAlerts[i] ? <StatusBadge status="Təsdiq Edildi" /> : <StatusBadge status={a.status} />}

                </td>

                <td style={{ padding: "10px 10px" }}>

                  {confirmedAlerts[i] ? (

                    <span style={{ color: theme.greenBright, fontWeight: 600, fontSize: 12 }}>✓ Təsdiq Edildi</span>

                  ) : (

                    <button className="btn-primary" style={{ padding: "5px 14px", fontSize: 12 }} onClick={() => setConfirmedAlerts(c => ({ ...c, [i]: true }))}>Təsdiq Et</button>

                  )}

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>

  );

}



// =====================================================

// 📈 PAGE 5 — REVENUE FORECASTING (YENİLƏNMİŞ)

// =====================================================

function ForecastPage() {

  const [activeMonth, setActiveMonth] = useState("Aprel 2026");

  const catData = activeMonth === "Mart 2026" ? productCategoriesMart : productCategoriesAprel;



  return (

    <div style={{ padding: 28, display: "flex", flexDirection: "column", gap: 22 }}>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16 }}>

        <StatCard icon="📈" label="Aprel Gəliri" value="₼1.37M" sub="↑ 10.5% Martdan" subColor={theme.greenBright} />

        <StatCard icon="🔮" label="May Proqnozu" value="₼1.45M" sub="↑ 5.8% gözlənilir" subColor={theme.greenBright} />

        <StatCard icon="🎯" label="İyun Proqnozu" value="₼1.52M" sub="↑ 4.8% gözlənilir" subColor={theme.greenBright} />

        <StatCard icon="💡" label="İyul Proqnozu" value="₼1.61M" sub="↑ 5.9% gözlənilir" subColor={theme.orange} />

      </div>



      <div style={{ display: "grid", gridTemplateColumns: "3fr 2fr", gap: 20 }}>

        <div className="card fade-in-d1">

          <SectionTitle>📊 Gəlir Trendi + Proqnoz (₼K)</SectionTitle>

          <ResponsiveContainer width="100%" height={240}>

            <AreaChart data={forecastData}>

              <defs>

                <linearGradient id="actGrad" x1="0" y1="0" x2="0" y2="1">

                  <stop offset="5%" stopColor={theme.greenBright} stopOpacity={0.3} />

                  <stop offset="95%" stopColor={theme.greenBright} stopOpacity={0} />

                </linearGradient>

                <linearGradient id="forGrad" x1="0" y1="0" x2="0" y2="1">

                  <stop offset="5%" stopColor="#9b59b6" stopOpacity={0.3} />

                  <stop offset="95%" stopColor="#9b59b6" stopOpacity={0} />

                </linearGradient>

              </defs>

              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" />

              <XAxis dataKey="month" stroke={theme.textMuted} tick={{ fontSize: 11 }} />

              <YAxis stroke={theme.textMuted} tick={{ fontSize: 11 }} tickFormatter={(v) => `${v}K`} domain={[800, 1700]} />

              <Tooltip contentStyle={{ background: theme.white, border: `1px solid ${theme.border}`, borderRadius: 8 }} formatter={(v) => v ? `₼${v}K` : "—"} />

              <Legend />

              <Area type="monotone" dataKey="actual" stroke={theme.greenBright} strokeWidth={2.5} fill="url(#actGrad)" name="Faktiki Gəlir" connectNulls={false} />

              <Area type="monotone" dataKey="forecast" stroke="#9b59b6" strokeWidth={2} fill="url(#forGrad)" strokeDasharray="5 5" name="Proqnoz" />

            </AreaChart>

          </ResponsiveContainer>

          <div style={{ marginTop: 12, display: "flex", gap: 10 }}>

            <div style={{ flex: 1, padding: "10px 14px", background: "rgba(46,204,113,0.08)", borderRadius: 8, border: "1px solid rgba(46,204,113,0.2)", fontSize: 12, color: theme.greenBright }}>

              📈 May 2026: ₼1,450,000 proqnoz

            </div>

            <div style={{ flex: 1, padding: "10px 14px", background: "rgba(155,89,182,0.08)", borderRadius: 8, border: "1px solid rgba(155,89,182,0.2)", fontSize: 12, color: "#9b59b6" }}>

              🔮 İyul 2026: ₼1,610,000 hədəf

            </div>

          </div>

        </div>



        <div className="card fade-in-d2">

          <SectionTitle>📋 Aylıq Proqnoz Cədvəli</SectionTitle>

          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12.5 }}>

            <thead>

              <tr style={{ borderBottom: `1px solid ${theme.border}` }}>

                {["Ay", "Gəlir / Proqnoz", "Artım"].map(h => (

                  <th key={h} style={{ textAlign: "left", padding: "8px 10px", color: theme.textMuted, fontWeight: 600, fontSize: 11, textTransform: "uppercase" }}>{h}</th>

                ))}

              </tr>

            </thead>

            <tbody>

              {forecastData.map((d, i) => {

                const isActual = d.actual !== null;

                const val = isActual ? d.actual : d.forecast;

                const prev = i > 0 ? (forecastData[i - 1].actual || forecastData[i - 1].forecast) : null;

                const pct  = prev ? (((val - prev) / prev) * 100).toFixed(1) : null;

                return (

                  <tr key={i} className="table-row" style={{ borderBottom: `1px solid rgba(37,166,83,0.07)`, background: !isActual ? "rgba(155,89,182,0.03)" : "transparent" }}>

                    <td style={{ padding: "10px 10px", fontWeight: 600, color: isActual ? theme.text : "#9b59b6" }}>{d.month}</td>

                    <td style={{ padding: "10px 10px" }}>

                      <span style={{ fontWeight: 700, color: isActual ? theme.greenBright : "#9b59b6" }}>₼{val}K</span>

                      {!isActual && <span style={{ fontSize: 10, color: "#9b59b6", marginLeft: 4 }}>proqnoz</span>}

                    </td>

                    <td style={{ padding: "10px 10px", color: pct && parseFloat(pct) > 0 ? theme.greenBright : theme.red, fontWeight: 600, fontSize: 12 }}>

                      {pct ? `${parseFloat(pct) > 0 ? "↑" : "↓"} ${Math.abs(pct)}%` : "—"}

                    </td>

                  </tr>

                );

              })}

            </tbody>

          </table>

        </div>

      </div>



      {/* Kateqoriya üzrə satış müqayisəsi */}

      <div className="card fade-in-d3">

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16, paddingBottom: 10, borderBottom: `1px solid ${theme.border}` }}>

          <h3 style={{ fontFamily: "'Roboto',sans-serif", fontSize: 15, fontWeight: 700, color: theme.text, display: "flex", alignItems: "center", gap: 8 }}>📦 Kateqoriya üzrə Satış Müqayisəsi (₼K)</h3>

          <div style={{ display: "flex", gap: 8 }}>

            {["Mart 2026", "Aprel 2026"].map(m => (

              <button key={m} onClick={() => setActiveMonth(m)}

                style={{ padding: "6px 14px", borderRadius: 8, border: `1px solid ${theme.border}`, background: activeMonth === m ? theme.green : "transparent", color: activeMonth === m ? "#fff" : theme.textMuted, cursor: "pointer", fontSize: 12, fontWeight: 600, transition: "all 0.2s" }}>

                {m}

              </button>

            ))}

          </div>

        </div>

        <ResponsiveContainer width="100%" height={220}>

          <BarChart data={catData} barSize={32}>

            <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" />

            <XAxis dataKey="cat" stroke={theme.textMuted} tick={{ fontSize: 11 }} />

            <YAxis stroke={theme.textMuted} tick={{ fontSize: 11 }} tickFormatter={(v) => `${v}K`} />

            <Tooltip contentStyle={{ background: theme.white, border: `1px solid ${theme.border}`, borderRadius: 8 }} formatter={(v, n) => n === "revenue" ? `₼${v}K` : `${v.toLocaleString()} əd`} />

            <Legend />

            <Bar dataKey="revenue" name="Gəlir (₼K)" radius={[4, 4, 0, 0]}>

              {catData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}

            </Bar>

          </BarChart>

        </ResponsiveContainer>

        <div style={{ marginTop: 12, display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: 8 }}>

          {catData.map((c, i) => (

            <div key={i} style={{ textAlign: "center", padding: "8px 4px", background: theme.bgCard, borderRadius: 8, border: `1px solid ${theme.border}` }}>

              <div style={{ fontSize: 11, color: theme.textMuted, marginBottom: 2 }}>{c.cat}</div>

              <div style={{ fontSize: 13, fontWeight: 700, color: COLORS[i % COLORS.length] }}>₼{c.revenue}K</div>

              <div style={{ fontSize: 10, color: theme.textMuted }}>{c.units.toLocaleString()} əd</div>

            </div>

          ))}

        </div>

      </div>

    </div>

  );

}



// =====================================================

// ⚠️ PAGE 6 — LOSS / DAMAGED PRODUCTS

// =====================================================

function LossPage() {

  const [selectedLoss, setSelectedLoss] = useState(null);



  return (

    <div style={{ padding: 28, display: "flex", flexDirection: "column", gap: 22 }}>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16 }}>

        <StatCard icon="📉" label="Ümumi Zərər Səviyyəsi" value="45%" sub="YÜKSƏK" subColor={theme.red} />

        <StatCard icon="🚨" label="Zərərli Məhsullar" value="17" sub="KRİTİK" subColor={theme.red} />

        <StatCard icon="🔔" label="Aktiv Xəbərdarlıqlar" value="17" sub="Bu həftə" subColor={theme.orange} />

        <StatCard icon="💸" label="Ümumi Zərər" value="₼-8,450" sub="Bu ay" subColor={theme.red} />

      </div>



      <div style={{ display: "grid", gridTemplateColumns: "3fr 2fr", gap: 20 }}>

        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>

          <div className="card fade-in-d1">

            <SectionTitle>📊 Məhsul Qrupları üzrə Zərər</SectionTitle>

            <ResponsiveContainer width="100%" height={180}>

              <BarChart data={lossByCategory} barSize={32}>

                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" />

                <XAxis dataKey="cat" stroke={theme.textMuted} tick={{ fontSize: 11 }} />

                <YAxis stroke={theme.textMuted} tick={{ fontSize: 11 }} />

                <Tooltip contentStyle={{ background: theme.white, border: `1px solid ${theme.border}`, borderRadius: 8 }} formatter={(v) => `-₼${v}`} />

                <Bar dataKey="loss" name="Zərər (₼)" radius={[4, 4, 0, 0]}>

                  {lossByCategory.map((_, i) => <Cell key={i} fill={[theme.red, "#c0392b", "#e74c3c", "#a93226", "#7b241c"][i]} />)}

                </Bar>

              </BarChart>

            </ResponsiveContainer>

          </div>



          <div className="card fade-in-d2">

            <SectionTitle>📋 Zərərli Məhsullar</SectionTitle>

            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>

              <thead>

                <tr style={{ borderBottom: `1px solid ${theme.border}` }}>

                  {["ID", "Məhsul", "Kateqoriya", "Zərər", "Status", "Əməliyyat"].map(h => (

                    <th key={h} style={{ textAlign: "left", padding: "8px 10px", color: theme.textMuted, fontWeight: 600, fontSize: 11, textTransform: "uppercase" }}>{h}</th>

                  ))}

                </tr>

              </thead>

              <tbody>

                {lossData.map((l, i) => (

                  <tr key={i} className="table-row" style={{ borderBottom: `1px solid rgba(37,166,83,0.07)` }}>

                    <td style={{ padding: "10px 10px", color: theme.textMuted }}>#{l.id}</td>

                    <td style={{ padding: "10px 10px", fontWeight: 500 }}>{l.product}</td>

                    <td style={{ padding: "10px 10px", color: theme.textMuted }}>{l.cat}</td>

                    <td style={{ padding: "10px 10px", color: theme.red, fontWeight: 700 }}>₼{Math.abs(l.loss).toLocaleString()}</td>

                    <td style={{ padding: "10px 10px" }}><StatusBadge status={l.status} /></td>

                    <td style={{ padding: "10px 10px" }}>

                      <button className="btn-primary" style={{ padding: "5px 14px", fontSize: 12 }} onClick={() => setSelectedLoss(l)}>Ətraflı</button>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        </div>



        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>

          <div className="card fade-in-d2">

            <SectionTitle>🥧 Zərər Kateqoriyaları</SectionTitle>

            <div style={{ display: "flex", justifyContent: "center" }}>

              <PieChart width={190} height={190}>

                <Pie data={lossCategories} cx={95} cy={95} innerRadius={52} outerRadius={88} dataKey="value" paddingAngle={2}>

                  {lossCategories.map((_, i) => <Cell key={i} fill={[theme.red, theme.orange, theme.greenBright, theme.yellow][i]} />)}

                </Pie>

                <Tooltip contentStyle={{ background: theme.white, border: `1px solid ${theme.border}`, borderRadius: 8, fontSize: 12 }} />

              </PieChart>

            </div>

          </div>



          <div className="card fade-in-d3">

            <SectionTitle>📉 Zərər Trendi</SectionTitle>

            <ResponsiveContainer width="100%" height={160}>

              <AreaChart data={[{ day: "B.e", loss: 35 }, { day: "Ç.a", loss: 42 }, { day: "Ç", loss: 38 }, { day: "C.a", loss: 55 }, { day: "C", loss: 48 }, { day: "Ş", loss: 62 }, { day: "B", loss: 70 }]}>

                <defs>

                  <linearGradient id="lossGrad" x1="0" y1="0" x2="0" y2="1">

                    <stop offset="5%" stopColor={theme.red} stopOpacity={0.3} />

                    <stop offset="95%" stopColor={theme.red} stopOpacity={0} />

                  </linearGradient>

                </defs>

                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" />

                <XAxis dataKey="day" stroke={theme.textMuted} tick={{ fontSize: 10 }} />

                <YAxis stroke={theme.textMuted} tick={{ fontSize: 10 }} />

                <Tooltip contentStyle={{ background: theme.white, border: `1px solid ${theme.border}`, borderRadius: 8, fontSize: 12 }} />

                <Area type="monotone" dataKey="loss" stroke={theme.red} strokeWidth={2} fill="url(#lossGrad)" name="Zərər %" />

              </AreaChart>

            </ResponsiveContainer>

          </div>

        </div>

      </div>



      {selectedLoss && (

        <div className="modal-overlay" onClick={() => setSelectedLoss(null)}>

          <div className="modal-content" onClick={(e) => e.stopPropagation()}>

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", marginBottom: 20 }}>

              <div>

                <h2 style={{ fontSize: 20, fontWeight: 700, color: theme.text, marginBottom: 4 }}>{selectedLoss.product}</h2>

                <p style={{ color: theme.textMuted, fontSize: 13 }}>ID: #{selectedLoss.id}</p>

              </div>

              <button onClick={() => setSelectedLoss(null)} style={{ background: "none", border: "none", fontSize: 24, cursor: "pointer", color: theme.textMuted }}>×</button>

            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 20 }}>

              {[{ label: "KATEQORIYA", val: selectedLoss.cat, color: theme.text }, { label: "ZƏRƏR MƏBLƏĞİ", val: `₼${Math.abs(selectedLoss.loss).toLocaleString()}`, color: theme.red }, { label: "STATUS", isStatus: true }, { label: "SƏBƏB", val: selectedLoss.reason, color: theme.text }].map((r, i) => (

                <div key={i} style={{ background: theme.bgCard, padding: 14, borderRadius: 12 }}>

                  <p style={{ color: theme.textMuted, fontSize: 12, marginBottom: 4 }}>{r.label}</p>

                  {r.isStatus ? <StatusBadge status={selectedLoss.status} /> : <p style={{ color: r.color, fontSize: 15, fontWeight: 600 }}>{r.val}</p>}

                </div>

              ))}

            </div>

            <div style={{ background: "rgba(231,76,60,0.08)", border: `1px solid rgba(231,76,60,0.2)`, borderRadius: 12, padding: 16, marginBottom: 20 }}>

              <p style={{ color: theme.textMuted, fontSize: 12, marginBottom: 8, fontWeight: 600 }}>📋 ƏTRAFL İ MƏLUMAT</p>

              <p style={{ color: theme.text, fontSize: 13.5, lineHeight: 1.6 }}>{selectedLoss.details}</p>

            </div>

            <div style={{ display: "flex", gap: 10 }}>

              <button className="btn-primary" style={{ flex: 1, padding: 12 }} onClick={() => setSelectedLoss(null)}>Araşdırmaya Başla</button>

              <button style={{ flex: 1, padding: 12, border: `1px solid ${theme.border}`, background: "transparent", borderRadius: 10, color: theme.text, fontWeight: 600, cursor: "pointer" }} onClick={() => setSelectedLoss(null)}>Bağla</button>

            </div>

          </div>

        </div>

      )}

    </div>

  );

}



// =====================================================

// 🏠 MAIN APP

// =====================================================

export default function App() {

  const [loggedIn, setLoggedIn] = useState(false);

  const [activePage, setActivePage] = useState("overview");



  const pageMap = {

    overview: { component: OverviewPage, title: "Dashboard", subtitle: "TROYA Supermarket — Mart & Aprel 2026 Məlumatları" },

    branches: { component: BranchesPage, title: "Zəif Filiallar", subtitle: "Filial performansına baxın və tədbirlər görün" },

    price:    { component: PricePage,    title: "Endirim & Az Satılan", subtitle: "Stokda yığılan məhsullara endirim tətbiq edin" },

    theft:    { component: TheftPage,    title: "İtki Riskinin Təyini", subtitle: "Filial üzrə real zamanlı izləmə — Aprel 2026" },

    forecast: { component: ForecastPage, title: "Gəlir Proqnozlaşdırılması", subtitle: "May–İyul 2026 proqnozu + Kateqoriya satışları" },

    loss:     { component: LossPage,     title: "Zərərli Məhsullar", subtitle: "Zərər səbəblərini araşdırın" },

  };



  if (!loggedIn) return <LoginPage onLogin={() => setLoggedIn(true)} />;



  const { component: PageComponent, title, subtitle } = pageMap[activePage];



  return (

    <div style={{ display: "flex", minHeight: "100vh", background: theme.bg }}>

      <style>{css}</style>

      <Sidebar active={activePage} onNavigate={setActivePage} onLogout={() => setLoggedIn(false)} />

      <div style={{ marginLeft: 230, flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>

        <TopBar title={title} subtitle={subtitle} />

        <div className="scrollable" key={activePage}>

          <PageComponent />

        </div>

      </div>

    </div>

  );

}
