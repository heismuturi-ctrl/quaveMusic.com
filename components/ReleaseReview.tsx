
"use client";

import { useReleaseForm } from "@/components/ReleaseFormContext";

export default function ReleaseReview() {
  const { release } = useReleaseForm();

  const completedTracks = release.tracks.filter(
    (track) => track.title.trim() && track.audioFile
  );

  const checks = [
    {
      label: "Release title",
      complete: Boolean(release.title.trim()),
    },
    {
      label: "Artist name",
      complete: Boolean(release.artistName.trim()),
    },
    {
      label: "Release artwork",
      complete: Boolean(release.artwork),
    },
    {
      label: "At least one complete track",
      complete: completedTracks.length > 0,
    },
    {
      label: "Release date",
      complete: Boolean(release.metadata.releaseDate),
    },
    {
      label: "Language",
      complete: Boolean(release.metadata.language),
    },
    {
      label: "Distribution platforms",
      complete: release.distributionPlatforms.length > 0,
    },
  ];

  const completedChecks = checks.filter(
    (check) => check.complete
  ).length;

  const allComplete = completedChecks === checks.length;

  return (
    <section className="bg-[#111614] border border-[#263029] rounded-2xl p-6 md:p-8 mt-8">

      <h2 className="text-xl font-semibold mb-2">
        Review Your Release
      </h2>

      <p className="text-gray-400 text-sm mb-8">
        Review the information you've provided before submission.
      </p>

      <div className="bg-[#080b0a] border border-[#303b33] rounded-xl p-5 mb-6">
        <h3 className="font-semibold mb-4">
          Release Overview
        </h3>

        <div className="space-y-3 text-sm">
          <p>
            <span className="text-gray-400">Title: </span>
            {release.title || "Not provided"}
          </p>

          <p>
            <span className="text-gray-400">Artist: </span>
            {release.artistName || "Not provided"}
          </p>

          <p>
            <span className="text-gray-400">Type: </span>
            {release.releaseType}
          </p>

          <p>
            <span className="text-gray-400">Genre: </span>
            {release.genre || "Not provided"}
          </p>

          <p>
            <span className="text-gray-400">Release date: </span>
            {release.metadata.releaseDate || "Not provided"}
          </p>
        </div>
      </div>

      {release.artwork && (
        <div className="mb-6">
          <h3 className="font-semibold mb-3">
            Release Artwork
          </h3>

          <p className="text-sm text-gray-400">
            {release.artwork.name}
          </p>
        </div>
      )}

      <div className="bg-[#080b0a] border border-[#303b33] rounded-xl p-5 mb-6">
        <h3 className="font-semibold mb-4">
          Tracklist ({release.tracks.length})
        </h3>

        <div className="space-y-3">
          {release.tracks.map((track, index) => (
            <div
              key={track.id}
              className="flex justify-between gap-4 text-sm border-b border-[#263029] pb-3"
            >
              <div>
                <p>
                  {index + 1}. {track.title || "Untitled Track"}
                </p>

                {track.featuredArtist && (
                  <p className="text-gray-500 text-xs mt-1">
                    Featuring {track.featuredArtist}
                  </p>
                )}
              </div>

              <span className="text-gray-400 text-xs">
                {track.audioFile ? "Audio added" : "Missing audio"}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-[#080b0a] border border-[#303b33] rounded-xl p-5 mb-6">
        <h3 className="font-semibold mb-4">
          Distribution Destinations
        </h3>

        {release.distributionPlatforms.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {release.distributionPlatforms.map((platform) => (
              <span
                key={platform}
                className="text-xs bg-[#b5e853]/10 text-[#b5e853] border border-[#b5e853]/30 rounded-full px-3 py-2"
              >
                {platform}
              </span>
            ))}
          </div>
        ) : (
          <p className="text-sm text-gray-500">
            No platforms selected.
          </p>
        )}
      </div>

      <div className="border-t border-[#263029] pt-6">

        <div className="flex justify-between items-center mb-3">
          <h3 className="font-semibold">
            Completion Checklist
          </h3>

          <span className="text-sm text-[#b5e853]">
            {completedChecks}/{checks.length}
          </span>
        </div>

        <div className="w-full bg-[#263029] rounded-full h-2 mb-6">
          <div
            className="bg-[#b5e853] h-2 rounded-full transition-all"
            style={{
              width: `${(completedChecks / checks.length) * 100}%`,
            }}
          />
        </div>

        <div className="space-y-3">
          {checks.map((check) => (
            <div
              key={check.label}
              className="flex items-center justify-between text-sm"
            >
              <span className="text-gray-300">
                {check.label}
              </span>

              <span className={
                check.complete
                  ? "text-[#b5e853]"
                  : "text-red-400"
              }>
                {check.complete ? "Complete ✓" : "Missing"}
              </span>
            </div>
          ))}
        </div>

        <p className="text-gray-500 text-xs mt-6">
          Submission is not yet enabled. Permanent storage and
          server-side validation will be implemented next.
        </p>

        <button
          type="button"
          disabled={!allComplete}
          className="w-full mt-5 bg-[#b5e853] text-black font-semibold p-4 rounded-lg disabled:opacity-30 disabled:cursor-not-allowed"
        >
          Submit Release
        </button>

      </div>

    </section>
  );
}
