
"use client";

import { useState, type ChangeEvent } from "react";

type Track = {
  id: number;
  title: string;
  featuredArtist: string;
  audioFile: File | null;
};

export default function ReleaseTracks() {
  const [tracks, setTracks] = useState<Track[]>([
    {
      id: 1,
      title: "",
      featuredArtist: "",
      audioFile: null,
    },
  ]);

  function addTrack() {
    setTracks((previous) => [
      ...previous,
      {
        id: Date.now(),
        title: "",
        featuredArtist: "",
        audioFile: null,
      },
    ]);
  }

  function removeTrack(id: number) {
    setTracks((previous) =>
      previous.filter((track) => track.id !== id)
    );
  }

  function updateTrack(
    id: number,
    field: "title" | "featuredArtist",
    value: string
  ) {
    setTracks((previous) =>
      previous.map((track) =>
        track.id === id
          ? { ...track, [field]: value }
          : track
      )
    );
  }

  function uploadAudio(
    id: number,
    event: ChangeEvent<HTMLInputElement>
  ) {
    const file = event.target.files?.[0];

    if (!file) return;

    if (file.type && !file.type.startsWith("audio/")) {
      alert("Please select a valid audio file.");
      event.target.value = "";
      return;
    }

    setTracks((previous) =>
      previous.map((track) =>
        track.id === id
          ? { ...track, audioFile: file }
          : track
      )
    );
  }

  function moveTrack(id: number, direction: number) {
    setTracks((previous) => {
      const currentIndex = previous.findIndex(
        (track) => track.id === id
      );

      const newIndex = currentIndex + direction;

      if (newIndex < 0 || newIndex >= previous.length) {
        return previous;
      }

      const updated = [...previous];

      [updated[currentIndex], updated[newIndex]] = [
        updated[newIndex],
        updated[currentIndex],
      ];

      return updated;
    });
  }

  return (
    <section className="bg-[#111614] border border-[#263029] rounded-2xl p-6 md:p-8 mt-8">

      <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
        <div>
          <h2 className="text-xl font-semibold">
            Track Management
          </h2>
          <p className="text-gray-400 text-sm mt-2">
            Add and organise the songs in your release.
          </p>
        </div>

        <span className="text-sm text-[#b5e853]">
          {tracks.length} Track(s)
        </span>
      </div>

      <div className="space-y-5">

        {tracks.map((track, index) => (
          <div
            key={track.id}
            className="bg-[#080b0a] border border-[#303b33] rounded-xl p-5"
          >
            <div className="flex justify-between items-center mb-5">
              <h3 className="font-semibold">
                Track {index + 1}
              </h3>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => moveTrack(track.id, -1)}
                  disabled={index === 0}
                  className="border border-[#39453c] rounded-lg px-3 py-1 disabled:opacity-30"
                  aria-label="Move track up"
                >
                  ↑
                </button>

                <button
                  type="button"
                  onClick={() => moveTrack(track.id, 1)}
                  disabled={index === tracks.length - 1}
                  className="border border-[#39453c] rounded-lg px-3 py-1 disabled:opacity-30"
                  aria-label="Move track down"
                >
                  ↓
                </button>

                {tracks.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeTrack(track.id)}
                    className="text-red-400 border border-red-900 rounded-lg px-3 py-1"
                  >
                    Remove
                  </button>
                )}
              </div>
            </div>

            <div className="space-y-4">

              <div>
                <label className="block text-sm mb-2">
                  Track Title
                </label>

                <input
                  type="text"
                  value={track.title}
                  onChange={(e) =>
                    updateTrack(
                      track.id,
                      "title",
                      e.target.value
                    )
                  }
                  placeholder="Enter track title"
                  className="w-full bg-[#111614] border border-[#303b33] rounded-lg p-3 outline-none focus:border-[#b5e853]"
                />
              </div>

              <div>
                <label className="block text-sm mb-2">
                  Featured Artist (Optional)
                </label>

                <input
                  type="text"
                  value={track.featuredArtist}
                  onChange={(e) =>
                    updateTrack(
                      track.id,
                      "featuredArtist",
                      e.target.value
                    )
                  }
                  placeholder="Enter featured artist"
                  className="w-full bg-[#111614] border border-[#303b33] rounded-lg p-3 outline-none focus:border-[#b5e853]"
                />
              </div>

              <div>
                <label className="block text-sm mb-2">
                  Audio File
                </label>

                <input
                  type="file"
                  accept="audio/*"
                  onChange={(e) =>
                    uploadAudio(track.id, e)
                  }
                  className="w-full text-sm text-gray-400 file:bg-[#b5e853] file:text-black file:font-semibold file:border-0 file:rounded-lg file:px-4 file:py-2 file:mr-3"
                />

                {track.audioFile && (
                  <p className="text-[#b5e853] text-sm mt-2">
                    ✓ {track.audioFile.name}
                  </p>
                )}
              </div>

            </div>
          </div>
        ))}

      </div>

      <button
        type="button"
        onClick={addTrack}
        className="mt-6 w-full border border-dashed border-[#b5e853] text-[#b5e853] rounded-lg p-4 hover:bg-[#b5e853]/10 transition"
      >
        + Add Another Track
      </button>

    </section>
  );
}
