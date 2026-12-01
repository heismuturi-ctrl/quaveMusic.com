
const releases = [
  {
    title: "MZIKI",
    type: "Album",
    date: "Coming soon",
    status: "Draft",
  },
  {
    title: "BODY",
    type: "Single",
    date: "Released",
    status: "Published",
  },
];

export default function RecentReleases() {
  return (
    <section className="recent-releases">
      <div className="section-header">
        <div>
          <h2>Recent Releases</h2>
          <p>Your latest music projects</p>
        </div>

        <button>View All</button>
      </div>

      <div className="release-list">
        {releases.map((release) => (
          <div className="release-item" key={release.title}>
            <div className="release-artwork">
              {release.title.charAt(0)}
            </div>

            <div className="release-info">
              <h3>{release.title}</h3>
              <p>{release.type} · {release.date}</p>
            </div>

            <span
              className={`release-status ${
                release.status.toLowerCase()
              }`}
            >
              {release.status}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
