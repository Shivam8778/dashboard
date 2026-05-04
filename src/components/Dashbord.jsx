// ─── Dashboard.jsx ───
import { useState, useEffect, useRef } from "react";

import {
  LineController,
    BarController,
  Chart,
  BarElement,
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  Filler,
  Tooltip,
} from "chart.js";


Chart.register(

  LineController,
  BarElement, LineElement, PointElement,  BarController,
  CategoryScale, LinearScale, Filler, Tooltip
);

// ── Nav items data ──
const NAV_MAIN = [
  {
    page: "Dashboard",
    icon: (
      <svg viewBox="0 0 24 24">
        <rect x="3" y="3" width="7" height="7" rx="1"/>
        <rect x="14" y="3" width="7" height="7" rx="1"/>
        <rect x="3" y="14" width="7" height="7" rx="1"/>
        <rect x="14" y="14" width="7" height="7" rx="1"/>
      </svg>
    ),
  },
  {
    page: "Tables",
    icon: (
      <svg viewBox="0 0 24 24">
        <path d="M3 10h18M3 6h18M3 14h18M3 18h18"/>
      </svg>
    ),
  },
  {
    page: "Billing",
    icon: (
      <svg viewBox="0 0 24 24">
        <rect x="2" y="5" width="20" height="14" rx="2"/>
        <path d="M2 10h20"/>
      </svg>
    ),
  },
  {
    page: "Virtual Reality",
    icon: (
      <svg viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="4"/>
        <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>
      </svg>
    ),
  },
  {
    page: "RTL",
    icon: (
      <svg viewBox="0 0 24 24">
        <path d="M4 6h16M4 12h16M4 18h7"/>
      </svg>
    ),
  },
];

const NAV_ACCOUNT = [
  {
    page: "Notifications",
    icon: (
      <svg viewBox="0 0 24 24">
        <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
        <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
      </svg>
    ),
  },
  {
    page: "Account",
    icon: (
      <svg viewBox="0 0 24 24">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
        <circle cx="12" cy="7" r="4"/>
      </svg>
    ),
  },
  {
    page: "Profile",
    icon: (
      <svg viewBox="0 0 24 24">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
        <circle cx="12" cy="7" r="4"/>
      </svg>
    ),
  },
  {
    page: "Sign In",
    icon: (
      <svg viewBox="0 0 24 24">
        <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4M10 17l5-5-5-5M15 12H3"/>
      </svg>
    ),
  },
  {
    page: "Sign Up",
    icon: (
      <svg viewBox="0 0 24 24">
        <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
        <circle cx="8.5" cy="7" r="4"/>
        <path d="M20 8v6M23 11h-6"/>
      </svg>
    ),
  },
];

// ── Stat Cards data ──
const STATS = [
  {
    label: "Today's Money",
    value: "$53k",
    change: "+55%",
    note: "than last week",
    up: true,
    icon: (
      <svg viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="10"/>
        <path d="M12 6v6l4 2"/>
      </svg>
    ),
  },
  {
    label: "Today's Users",
    value: "2,300",
    change: "+3%",
    note: "than last month",
    up: true,
    icon: (
      <svg viewBox="0 0 24 24">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
        <circle cx="9" cy="7" r="4"/>
        <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
        <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
      </svg>
    ),
  },
  {
    label: "New Clients",
    value: "3,462",
    change: "-2%",
    note: "than yesterday",
    up: false,
    icon: (
      <svg viewBox="0 0 24 24">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
        <circle cx="12" cy="7" r="4"/>
      </svg>
    ),
  },
  {
    label: "Sales",
    value: "$103,430",
    change: "+5%",
    note: "than yesterday",
    up: true,
    icon: (
      <svg viewBox="0 0 24 24">
        <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
        <line x1="3" y1="6" x2="21" y2="6"/>
        <path d="M16 10a4 4 0 0 1-8 0"/>
      </svg>
    ),
  },
];

// ── BarChart Component ──
function BarChartCanvas() {
  const canvasRef = useRef(null);
  const chartRef = useRef(null);

  useEffect(() => {
    if (chartRef.current) chartRef.current.destroy();
    const ctx = canvasRef.current.getContext("2d");
    chartRef.current = new Chart(ctx, {
      type: "bar",
      data: {
        labels: ["M","T","W","T","F","S","S"],
        datasets: [{
          data: [28000,18000,32000,22000,40000,36000,56000],
          backgroundColor: [
            "rgba(76,175,80,.3)","rgba(76,175,80,.3)","rgba(76,175,80,.5)",
            "rgba(76,175,80,.3)","rgba(76,175,80,.7)","rgba(76,175,80,.5)","rgba(76,175,80,1)",
          ],
          borderRadius: 5,
          borderSkipped: false,
        }],
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          x: { display: false },
          y: {
            display: true, max: 70000,
            ticks: { color: "#7b809a", font: { size: 9 }, callback: (v) => v/1000+"k" },
            grid: { color: "rgba(0,0,0,0.05)" },
            border: { display: false },
          },
        },
      },
    });
    return () => chartRef.current?.destroy();
  }, []);

  return <canvas ref={canvasRef} />;
}

// ── LineChart Component ──
function LineChartCanvas({ data, maxY }) {
  const canvasRef = useRef(null);
  const chartRef = useRef(null);

  useEffect(() => {
    if (chartRef.current) chartRef.current.destroy();
    const ctx = canvasRef.current.getContext("2d");
    const g = ctx.createLinearGradient(0, 0, 0, 140);
    g.addColorStop(0, "rgba(52,71,103,.18)");
    g.addColorStop(1, "rgba(52,71,103,0)");
    chartRef.current = new Chart(ctx, {
      type: "line",
      data: {
        labels: ["M","T","W","T","F","S","S"],
        datasets: [{
          data,
          borderColor: "#344767",
          borderWidth: 2.5,
          pointBackgroundColor: "#344767",
          pointRadius: 4,
          pointHoverRadius: 6,
          fill: true,
          backgroundColor: g,
          tension: 0.35,
        }],
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          x: { display: false },
          y: {
            display: true, max: maxY,
            ticks: { color: "#7b809a", font: { size: 9 } },
            grid: { color: "rgba(0,0,0,0.05)" },
            border: { display: false },
          },
        },
      },
    });
    return () => chartRef.current?.destroy();
  }, [data,maxY]);

  return <canvas ref={canvasRef} />;
}

const DAYS = ["M","T","W","T","F","S","S"];

// ── Main Dashboard Component ──
export default function Dashboard() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleNav = (page) => {
    setActivePage(page);
    setSidebarOpen(false);
  };

  const toggleSidebar = () => setSidebarOpen((v) => !v);
  const closeSidebar  = () => setSidebarOpen(false);

  useEffect(() => {
    const onResize = () => { if (window.innerWidth > 960) setSidebarOpen(false); };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <div className="layout">

      {/* Overlay */}
      <div
        className={`overlay${sidebarOpen ? " show" : ""}`}
        onClick={closeSidebar}
      />

      {/* ── SIDEBAR ── */}
      <aside className={`sidebar${sidebarOpen ? " open" : ""}`}>
        <div className="sidebar-brand">
          <div className="brand-icon">
            <svg viewBox="0 0 20 20">
              <rect x="2" y="2" width="7" height="7" rx="1.5"/>
              <rect x="11" y="2" width="7" height="7" rx="1.5"/>
              <rect x="2" y="11" width="7" height="7" rx="1.5"/>
              <rect x="11" y="11" width="7" height="7" rx="1.5"/>
            </svg>
          </div>
          <span className="brand-name">Creative Tim</span>
        </div>

        {/* Main nav */}
        {NAV_MAIN.map((item) => (
          <button
            key={item.page}
            className={`nav-item${activePage === item.page ? " active" : ""}`}
            onClick={() => handleNav(item.page)}
          >
            {item.icon}
            {item.page}
          </button>
        ))}

        <div className="nav-label">Account Pages</div>

        {/* Account nav */}
        {NAV_ACCOUNT.map((item) => (
          <button
            key={item.page}
            className={`nav-item${activePage === item.page ? " active" : ""}`}
            onClick={() => handleNav(item.page)}
          >
            {item.icon}
            {item.page}
          </button>
        ))}

        <div className="sidebar-footer">
          <button className="btn-docs">Documentation</button>
          <button className="btn-upgrade">Upgrade to pro</button>
          <div className="sidebar-settings">
            <svg viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="3"/>
              <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>
            </svg>
          </div>
        </div>
      </aside>

      {/* ── MAIN ── */}
      <div className="main">

        {/* Topbar */}
        <nav className="topbar">
          <div className="topbar-left">
            <button className="hamburger" onClick={toggleSidebar} aria-label="Menu">
              <span/><span/><span/>
            </button>
            <div className="breadcrumb">
              Pages / <b>{activePage}</b>
            </div>
          </div>
          <div className="topbar-right">
            <div className="search-box">
              <svg className="s-ico" viewBox="0 0 24 24">
                <circle cx="11" cy="11" r="8"/>
                <path d="m21 21-4.35-4.35"/>
              </svg>
              <input type="text" placeholder="Type here..." />
            </div>
            <div className="icon-btn">
              <svg viewBox="0 0 24 24">
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
                <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
              </svg>
              <span className="notif-dot"/>
            </div>
            <div className="icon-btn">
              <svg viewBox="0 0 24 24">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                <circle cx="12" cy="7" r="4"/>
              </svg>
            </div>
            <div className="icon-btn">
              <svg viewBox="0 0 24 24">
                <line x1="3" y1="12" x2="21" y2="12"/>
                <line x1="3" y1="6" x2="21" y2="6"/>
                <line x1="3" y1="18" x2="21" y2="18"/>
              </svg>
            </div>
          </div>
        </nav>

        {/* Content */}
        <div className="content">
          <h1 className="page-title">{activePage}</h1>
          <p className="page-sub">Check the sales, value and bounce rate by country.</p>

          {/* Stat Cards */}
          <div className="stats-grid">
            {STATS.map((s) => (
              <div className="stat-card" key={s.label}>
                <div className="stat-label">{s.label}</div>
                <div className="stat-value">{s.value}</div>
                <div className={`stat-chg ${s.up ? "up" : "dn"}`}>
                  {s.change} <em>{s.note}</em>
                </div>
                <div className="stat-icon">{s.icon}</div>
              </div>
            ))}
          </div>

          {/* Charts */}
          <div className="charts-grid">
            {/* Bar Chart */}
            <div className="chart-card">
              <div className="cc-title">Website Views</div>
              <div className="cc-sub">Last Campaign Performance</div>
              <div className="cc-sub2">✦ Campaign sent 2 days ago</div>
              <div className="chart-wrap">
                <BarChartCanvas />
              </div>
              <div className="days-label">
                {DAYS.map((d, i) => <span key={i}>{d}</span>)}
              </div>
            </div>

            {/* Line Chart 1 */}
            <div className="chart-card">
              <div className="cc-title">Daily Sales</div>
              <div className="cc-chg up">(+15%) increase in today sales.</div>
              <div className="chart-wrap">
                <LineChartCanvas data={[1500,2200,1800,2900,2100,3200,2700]} maxY={4200} />
              </div>
              <div className="days-label">
                {DAYS.map((d, i) => <span key={i}>{d}</span>)}
              </div>
            </div>

            {/* Line Chart 2 */}
            <div className="chart-card">
              <div className="cc-title">Completed Tasks</div>
              <div className="cc-sub">Last Campaign Performance</div>
              <div className="cc-sub2">✦ Campaign sent 2 days ago</div>
              <div className="chart-wrap">
                <LineChartCanvas data={[100,260,140,330,200,390,310]} maxY={450} />
              </div>
              <div className="days-label">
                {DAYS.map((d, i) => <span key={i}>{d}</span>)}
              </div>
            </div>
          </div>
        </div>

        <div className="footer">
          © 2021, made with ❤️ by{" "}
          <a href="/home">Creative Tim</a> for a better web.
        </div>
      </div>
    </div>
  );
}
