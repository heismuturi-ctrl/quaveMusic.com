import DashboardHeader from '@/components/DashboardHeader';
import Sidebar from '@/components/Sidebar';
import StatCard from '@/components/StatCard';
import RecentReleases from '@/components/RecentReleases';
import AnalyticsChart from '@/components/AnalyticsChart';
export default function Home() {
  const stats = [
    { label: "Total Releases", value: "0", icon: "♫" },
    { label: "Live Releases", value: "0", icon: "◉" },
    { label: "Under Review", value: "0", icon: "◷" },
    { label: "Royalty Balance", value: "$0.00", icon: "$" },
  ];

  const steps = [
    "Complete your artist profile",
    "Verify your email address",
    "Choose your subscription",
    "Create your first release",
  ];

  return (
    <main className="dashboard">
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-icon">q</span>
          <span>quaveMusic<span className="brand-dot">.com</span></span>
        </div>

        <p className="menu-heading">WORKSPACE</p>
        <nav>
          <a className="nav-link active" href="#">▦ <span>Dashboard</span></a>
          <a className="nav-link" href="#">♫ <span>My Releases</span></a>
          <a className="nav-link" href="#">＋ <span>Create Release</span></a>
          <a className="nav-link" href="#">◉ <span>Royalty Reports</span></a>
          <a className="nav-link" href="#">↗ <span>Promotion</span></a>
          <a className="nav-link" href="#">♙ <span>Artist Profile</span></a>
        </nav>

        <p className="menu-heading account-heading">ACCOUNT</p>
        <nav>
          <a className="nav-link" href="#">◇ <span>Subscription</span></a>
          <a className="nav-link" href="#">⚙ <span>Settings</span></a>
          <a className="nav-link" href="#">? <span>Help & Support</span></a>
        </nav>

        <div className="sidebar-bottom">
          <div className="support-card">
            <div className="support-icon">✦</div>
            <strong>Need assistance?</strong>
            <p>Our support team is here to help.</p>
            <a href="mailto:quavemusic@gmail.com">Contact Support →</a>
          </div>
          <p className="copyright">© 2026 quaveMusic.com</p>
        </div>
      </aside>

      <section className="main-area">
        <header className="topbar">
          <div>
            <p className="breadcrumb">Workspace / Dashboard</p>
            <h2>Artist Dashboard</h2>
          </div>
          <div className="top-actions">
            <span className="status"><i /> Account setup</span>
            <div className="avatar">A</div>
          </div>
        </header>

        <div className="content">
          <section className="welcome">
            <div>
              <p className="eyebrow">YOUR MUSIC. YOUR WORLD.</p>
              <h1>Welcome to quaveMusic<span>.com</span></h1>
              <p className="welcome-text">
                Your independent music journey starts here. Manage releases,
                track royalties and grow your audience from one place.
              </p>
              <a className="primary-button" href="mailto:quavemusic@gmail.com">
                Get started <span>→</span>
              </a>
            </div>
            <div className="welcome-art">
              <div className="music-circle">♫</div>
              <div className="soundwave">▂ ▄ ▆ █ ▆ ▄ ▂ ▄ ▆ █</div>
              <p>INDEPENDENCE SOUNDS DIFFERENT.</p>
            </div>
          </section>

          <div className="section-title">
            <div>
              <h3>Overview</h3>
              <p>Your music activity at a glance</p>
            </div>
            <span className="period">All time⌄</span>
          </div>

          <section className="stats-grid">
            {stats.map((stat) => (
              <article className="stat-card" key={stat.label}>
                <div className="stat-top">
                  <span>{stat.label}</span>
                  <span className="stat-icon">{stat.icon}</span>
                </div>
                <strong>{stat.value}</strong>
                <p>Updates will appear here</p>
              </article>
            ))}
          </section>

          <section className="lower-grid">
            <article className="panel releases-panel">
              <div className="panel-heading">
                <div>
                  <h3>Recent Releases</h3>
                  <p>Keep track of your latest music</p>
                </div>
                <a href="#">View all →</a>
              </div>
              <div className="empty-state">
                <div className="empty-icon">♫</div>
                <h4>No releases yet</h4>
                <p>Your music releases will appear here once you submit them.</p>
                <a className="secondary-button" href="#">＋ Create your first release</a>
              </div>
            </article>

            <article className="panel checklist-panel">
              <div className="panel-heading">
                <div>
                  <h3>Getting Started</h3>
                  <p>Prepare your artist account</p>
                </div>
                <span className="progress">0/4</span>
              </div>
              <div className="progress-track"><span /></div>
              <div className="checklist">
                {steps.map((step) => (
                  <div className="check-item" key={step}>
                    <span className="check-circle" />
                    <span>{step}</span>
                  </div>
                ))}
              </div>
            </article>
          </section>

          <footer className="mobile-footer">
            © 2026 quaveMusic.com · All rights reserved.
          </footer>
        </div>
      </section>

      <style jsx>{`
        * { box-sizing: border-box; }
        .dashboard {
          min-height: 100vh;
          display: flex;
          background: #080b12;
          color: #f5f6fa;
          font-family: Arial, Helvetica, sans-serif;
        }
        .sidebar {
          width: 250px;
          min-height: 100vh;
          padding: 28px 18px;
          background: #0d111b;
          border-right: 1px solid #202635;
          display: flex;
          flex-direction: column;
          flex-shrink: 0;
        }
        .brand {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 19px;
          font-weight: 800;
          letter-spacing: -0.7px;
          margin: 0 0 48px 5px;
        }
        .brand-icon {
          width: 34px;
          height: 34px;
          display: grid;
          place-items: center;
          background: #a5f04b;
          color: #10150b;
          border-radius: 10px;
          font-size: 25px;
          font-weight: 900;
        }
        .brand-dot { color: #a5f04b; }
        .menu-heading {
          color: #737d91;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 1.5px;
          margin: 0 0 13px 10px;
        }
        nav { display: grid; gap: 6px; }
        .nav-link {
          text-decoration: none;
          color: #9da6b8;
          padding: 12px 13px;
          border-radius: 8px;
          display: flex;
          gap: 13px;
          align-items: center;
          font-size: 13px;
        }
        .nav-link.active {
          color: #b8f879;
          background: #1b2a18;
          font-weight: 700;
        }
        .account-heading { margin-top: 34px; }
        .sidebar-bottom { margin-top: auto; }
        .support-card {
          background: #151d2b;
          border: 1px solid #293448;
          border-radius: 12px;
          padding: 16px;
          margin-top: 35px;
        }
        .support-icon { color: #a5f04b; font-size: 22px; margin-bottom: 10px; }
        .support-card strong { font-size: 13px; }
        .support-card p { color: #929db0; font-size: 11px; line-height: 1.6; }
        .support-card a { color: #b8f879; font-size: 11px; text-decoration: none; }
        .copyright { color: #687286; font-size: 10px; margin: 22px 2px 0; }
        .main-area { flex: 1; min-width: 0; }
        .topbar {
          height: 85px;
          padding: 0 38px;
          border-bottom: 1px solid #202635;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .breadcrumb { color: #788397; font-size: 11px; margin: 0 0 5px; }
        .topbar h2 { font-size: 17px; margin: 0; }
        .top-actions { display: flex; align-items: center; gap: 18px; }
        .status {
          border: 1px solid #35402d;
          color: #b8d69a;
          border-radius: 20px;
          padding: 8px 12px;
          font-size: 11px;
        }
        .status i {
          display: inline-block;
          width: 6px;
          height: 6px;
          background: #a5f04b;
          border-radius: 50%;
          margin-right: 6px;
        }
        .avatar {
          width: 34px;
          height: 34px;
          display: grid;
          place-items: center;
          border-radius: 50%;
          background: #a5f04b;
          color: #10150b;
          font-weight: 800;
        }
        .content { max-width: 1450px; margin: auto; padding: 32px 38px; }
        .welcome {
          min-height: 225px;
          padding: 32px 38px;
          border: 1px solid #34402d;
          border-radius: 16px;
          background: linear-gradient(110deg, #19251a, #111a19 55%, #14202b);
          display: flex;
          justify-content: space-between;
          align-items: center;
          overflow: hidden;
        }
        .eyebrow { color: #a5f04b; font-size: 10px; letter-spacing: 2px; font-weight: 800; }
        .welcome h1 { font-size: clamp(22px, 3vw, 34px); margin: 13px 0; letter-spacing: -1px; }
        .welcome h1 span { color: #a5f04b; }
        .welcome-text { color: #a6b0bd; max-width: 570px; font-size: 13px; line-height: 1.7; }
        .primary-button, .secondary-button {
          display: inline-flex;
          align-items: center;
          gap: 18px;
          text-decoration: none;
          border-radius: 7px;
          padding: 12px 17px;
          font-size: 12px;
          font-weight: 700;
        }
        .primary-button { margin-top: 12px; background: #a5f04b; color: #11170c; }
        .welcome-art { text-align: center; min-width: 230px; color: #a5f04b; }
        .music-circle {
          width: 110px;
          height: 110px;
          border: 1px solid #617b48;
          border-radius: 50%;
          display: grid;
          place-items: center;
          font-size: 54px;
          margin: auto;
          box-shadow: 0 0 50px #a5f04b18;
        }
        .soundwave { font-size: 22px; letter-spacing: 3px; margin-top: 12px; }
        .welcome-art p { color: #8f9d8b; font-size: 8px; letter-spacing: 2px; }
        .section-title, .panel-heading {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .section-title { margin: 34px 0 17px; }
        .section-title h3, .panel-heading h3 { font-size: 16px; margin: 0 0 6px; }
        .section-title p, .panel-heading p { color: #8490a3; font-size: 11px; margin: 0; }
        .period {
          color: #b1bac9;
          border: 1px solid #293244;
          border-radius: 7px;
          padding: 9px 12px;
          font-size: 11px;
        }
        .stats-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 15px; }
        .stat-card, .panel {
          background: #101621;
          border: 1px solid #242e3e;
          border-radius: 12px;
        }
        .stat-card { padding: 18px; }
        .stat-top { display: flex; justify-content: space-between; align-items: center; color: #a3adbd; font-size: 11px; }
        .stat-icon { color: #a5f04b; font-size: 18px; }
        .stat-card strong { display: block; font-size: 27px; margin: 18px 0 7px; }
        .stat-card p { color: #758196; font-size: 10px; margin: 0; }
        .lower-grid { display: grid; grid-template-columns: 1.25fr 1fr; gap: 16px; margin-top: 22px; }
        .panel { padding: 21px; min-height: 280px; }
        .panel-heading a { color: #b8f879; text-decoration: none; font-size: 11px; }
        .progress {
          color: #b8f879;
          background: #1b2a18;
          padding: 6px 9px;
          border-radius: 20px;
          font-size: 10px;
        }
        .empty-state { text-align: center; padding: 25px 10px 10px; }
        .empty-icon {
          width: 48px;
          height: 48px;
          margin: auto;
          border-radius: 13px;
          display: grid;
          place-items: center;
          background: #1b2a18;
          color: #a5f04b;
          font-size: 24px;
        }
        .empty-state h4 { margin: 13px 0 7px; font-size: 13px; }
        .empty-state p { color: #8590a2; font-size: 11px; margin: 0 0 17px; }
        .secondary-button { border: 1px solid #465b35; color: #b8f879; padding: 10px 13px; }
        .progress-track { height: 5px; background: #293244; border-radius: 10px; margin: 22px 0; }
        .progress-track span { display: block; width: 0; height: 100%; background: #a5f04b; border-radius: 10px; }
        .checklist { display: grid; gap: 17px; }
        .check-item { display: flex; align-items: center; gap: 11px; color: #b1bac9; font-size: 11px; }
        .check-circle { width: 16px; height: 16px; border: 1px solid #536174; border-radius: 50%; }
        .mobile-footer { display: none; }
        @media (max-width: 1050px) {
          .sidebar { width: 215px; }
          .content { padding: 25px; }
          .stats-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 700px) {
          .sidebar { display: none; }
          .topbar { padding: 0 18px; }
          .content { padding: 18px; }
          .welcome { padding: 25px 20px; }
          .welcome-art { display: none; }
          .lower-grid { grid-template-columns: 1fr; }
          .stats-grid { gap: 10px; }
          .stat-card { padding: 14px; }
          .stat-card strong { font-size: 23px; }
          .mobile-footer { display: block; text-align: center; color: #687286; font-size: 10px; padding: 25px 0; }
        }
      `}</style>
    </main>
  );
}
