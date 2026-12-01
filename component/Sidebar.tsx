
const workspaceLinks = [
  "Dashboard",
  "My Releases",
  "Create Release",
  "Royalty Reports",
  "Promotion",
  "Artist Profile",
];

const accountLinks = [
  "Subscription",
  "Settings",
  "Help",
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <h2>quave<span>Music</span></h2>
        <p>ARTIST WORKSPACE</p>
      </div>

      <nav>
        <p className="sidebar-heading">WORKSPACE</p>

        {workspaceLinks.map((link) => (
          <a
            href="#"
            key={link}
            className={
              link === "Dashboard"
                ? "sidebar-link active"
                : "sidebar-link"
            }
          >
            {link}
          </a>
        ))}

        <p className="sidebar-heading">ACCOUNT</p>

        {accountLinks.map((link) => (
          <a
            href="#"
            key={link}
            className="sidebar-link"
          >
            {link}
          </a>
        ))}
      </nav>

      <div className="sidebar-footer">
        <p>quaveMusic.com</p>
        <span>Artist Platform</span>
      </div>
    </aside>
  );
}
