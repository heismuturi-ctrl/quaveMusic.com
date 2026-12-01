
export default function DashboardHeader() {
  return (
    <header className="dashboard-header">
      <div className="header-brand">
        <h2>quaveMusic</h2>
        <span>YOUR MUSIC. YOUR WORLD.</span>
      </div>

      <div className="header-actions">
        <button className="upload-button">
          + Upload Music
        </button>

        <div className="user-profile">
          <div className="profile-avatar">H</div>
          <span>Heis Muturi</span>
        </div>
      </div>
    </header>
  );
}
