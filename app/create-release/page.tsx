
"use client";

import { useState } from "react";
import ReleaseArtwork from "@/components/ReleaseArtwork";
import ReleaseTracks from "@/components/ReleaseTracks";
import ReleaseMetadata from "@/components/ReleaseMetadata";
import DistributionSettings from "@/components/DistributionSettings";
import ReleaseReview from "@/components/ReleaseReview";
import { ReleaseFormProvider } from "@/components/ReleaseFormContext";
export default function CreateReleasePage() {
  const [releaseType, setReleaseType] = useState("Single");

  return (
    <main className="min-h-screen bg-[#080b0a] text-white p-6 md:p-10">
      <div className="max-w-5xl mx-auto">

        <div className="mb-10">
          <p className="text-sm text-[#b5e853] mb-2">
            QUAVEMUSIC / RELEASES
          </p>
          <h1 className="text-3xl md:text-4xl font-bold">
            Create a Release
          </h1>
          <p className="text-gray-400 mt-2">
            Start your next music release journey.
          </p>
        </div>

        <div className="bg-[#111614] border border-[#263029] rounded-2xl p-6 md:p-8">

          <h2 className="text-xl font-semibold mb-2">
            Release Information
          </h2>
          <p className="text-gray-400 text-sm mb-8">
            Enter the basic information about your music.
          </p>

          <div className="space-y-6">

            <div>
              <label className="block text-sm mb-2">
                Release Title
              </label>
              <input
                type="text"
                placeholder="Enter your release title"
                className="w-full bg-[#080b0a] border border-[#303b33] rounded-lg p-3 outline-none focus:border-[#b5e853]"
              />
            </div>

            <div>
              <label className="block text-sm mb-2">
                Artist Name
              </label>
              <input
                type="text"
                placeholder="Enter artist name"
                className="w-full bg-[#080b0a] border border-[#303b33] rounded-lg p-3 outline-none focus:border-[#b5e853]"
              />
            </div>

            <div>
              <label className="block text-sm mb-3">
                Release Type
              </label>

              <div className="grid grid-cols-3 gap-3">
                {["Single", "EP", "Album"].map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setReleaseType(type)}
                    className={`p-3 rounded-lg border transition ${
                      releaseType === type
                        ? "bg-[#b5e853] text-black border-[#b5e853]"
                        : "bg-[#080b0a] border-[#303b33] text-white"
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm mb-2">
                Primary Genre
              </label>
              <select className="w-full bg-[#080b0a] border border-[#303b33] rounded-lg p-3">
                <option value="">Select genre</option>
                <option>Afrobeats</option>
                <option>Hip Hop</option>
                <option>Trap</option>
                <option>R&B</option>
                <option>Pop</option>
                <option>Gospel</option>
                <option>Electronic</option>
                <option>Other</option>
              </select>
            </div>

            <div>
              <label className="block text-sm mb-2">
                Release Description
              </label>
              <textarea
                rows={4}
                placeholder="Tell us about your release..."
                className="w-full bg-[#080b0a] border border-[#303b33] rounded-lg p-3 outline-none focus:border-[#b5e853]"
              />
            </div>

            <div className="pt-4 border-t border-[#263029]">
              <button
                type="button"
                className="w-full md:w-auto bg-[#b5e853] text-black font-semibold px-8 py-3 rounded-lg hover:bg-[#c9f477] transition"
              >
                Continue to Artwork →
              </button>
            </div>
<ReleaseArtwork />

<ReleaseTracks />

<ReleaseMetadata />

<DistributionSettings />

 <ReleaseReview />
            
          </div>
        </div>

      </div>
    </main>
  );
}
