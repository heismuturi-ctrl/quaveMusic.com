
"use client";

import { useReleaseForm } from "@/components/ReleaseFormContext";

const platforms = [
  { name: "Spotify", category: "Streaming" },
  { name: "Apple Music", category: "Streaming" },
  { name: "YouTube Music", category: "Streaming" },
  { name: "Amazon Music", category: "Streaming" },
  { name: "Deezer", category: "Streaming" },
  { name: "Tidal", category: "Streaming" },
  { name: "Audiomack", category: "Streaming" },
  { name: "Boomplay", category: "Streaming" },
  { name: "SoundCloud", category: "Streaming" },
  { name: "TikTok", category: "Social Media" },
  { name: "Instagram", category: "Social Media" },
  { name: "Facebook", category: "Social Media" },
];

export default function DistributionSettings() {
  const { release, setDistributionPlatforms } =
    useReleaseForm();

  const selected = release.distributionPlatforms;

  function togglePlatform(name: string) {
    const updated = selected.includes(name)
      ? selected.filter((item) => item !== name)
      : [...selected, name];

    setDistributionPlatforms(updated);
  }

  function toggleAll() {
    if (selected.length === platforms.length) {
      setDistributionPlatforms([]);
    } else {
      setDistributionPlatforms(
        platforms.map((platform) => platform.name)
      );
    }
  }

  return (
    <section className="bg-[#111614] border border-[#263029] rounded-2xl p-6 md:p-8 mt-8">

      <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
        <div>
          <h2 className="text-xl font-semibold">
            Distribution Settings
          </h2>
          <p className="text-gray-400 text-sm mt-2">
            Select where your music should be distributed.
          </p>
        </div>

        <span className="text-[#b5e853] text-sm">
          {selected.length} / {platforms.length} Selected
        </span>
      </div>

      <button
        type="button"
        onClick={toggleAll}
        className="text-sm text-[#b5e853] mb-6 hover:underline"
      >
        {selected.length === platforms.length
          ? "Deselect All"
          : "Select All"}
      </button>

      {["Streaming", "Social Media"].map((category) => (
        <div key={category} className="mb-8">
          <h3 className="text-sm font-semibold text-gray-300 mb-4">
            {category === "Streaming"
              ? "Streaming Platforms"
              : "Social Media Platforms"}
          </h3>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {platforms
              .filter((platform) => platform.category === category)
              .map((platform) => {
                const isSelected = selected.includes(platform.name);

                return (
                  <button
                    key={platform.name}
                    type="button"
                    onClick={() => togglePlatform(platform.name)}
                    aria-pressed={isSelected}
                    className={`rounded-xl border p-4 text-left transition ${
                      isSelected
                        ? "border-[#b5e853] bg-[#b5e853]/10"
                        : "border-[#303b33] bg-[#080b0a]"
                    }`}
                  >
                    <div className="flex justify-between items-center gap-2">
                      <span className="font-medium text-sm">
                        {platform.name}
                      </span>

                      <span className={
                        isSelected
                          ? "text-[#b5e853]"
                          : "text-gray-500"
                      }>
                        {isSelected ? "✓" : "+"}
                      </span>
                    </div>

                    <p className="text-xs text-gray-500 mt-2">
                      {isSelected ? "Selected" : "Not selected"}
                    </p>
                  </button>
                );
              })}
          </div>
        </div>
      ))}

      <div className="border-t border-[#263029] pt-5">
        <p className="text-sm text-gray-400">
          Your selections represent your preferred distribution
          destinations. Actual availability depends on distribution
          agreements and platform eligibility.
        </p>
      </div>

    </section>
  );
}
