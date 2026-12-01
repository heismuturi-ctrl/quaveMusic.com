
"use client";

import { useState } from "react";

export default function ReleaseReview() {
  const [confirmed, setConfirmed] = useState(false);

  const reviewItems = [
    "Release information has been checked.",
    "Artwork has been uploaded.",
    "All audio tracks have been added.",
    "Release metadata has been checked.",
    "Distribution platforms have been selected.",
  ];

  return (
    <section className="bg-[#111614] border border-[#263029] rounded-2xl p-6 md:p-8 mt-8">

      <h2 className="text-xl font-semibold mb-2">
        Review Your Release
      </h2>

      <p className="text-gray-400 text-sm mb-8">
        Complete your final checks before submitting your release.
      </p>

      <div className="space-y-4">
        {reviewItems.map((item, index) => (
          <div
            key={index}
            className="flex items-center gap-3 bg-[#080b0a] border border-[#303b33] rounded-lg p-4"
          >
            <span className="text-[#b5e853]">✓</span>
            <span className="text-sm text-gray-300">
              {item}
            </span>
          </div>
        ))}
      </div>

      <div className="border-t border-[#263029] mt-8 pt-6">

        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={confirmed}
            onChange={(e) => setConfirmed(e.target.checked)}
            className="mt-1 accent-[#b5e853] w-4 h-4"
          />

          <span className="text-sm text-gray-300">
            I confirm that the information provided is accurate
            and that I have the necessary rights and permissions
            to distribute this music.
          </span>
        </label>

        <button
          type="button"
          disabled={!confirmed}
          className="w-full mt-8 bg-[#b5e853] text-black font-semibold p-4 rounded-lg disabled:opacity-30 disabled:cursor-not-allowed hover:bg-[#c9f477] transition"
        >
          Submit Release
        </button>

        <p className="text-xs text-gray-500 text-center mt-4">
          Submission functionality will be connected to the
          release management backend.
        </p>

      </div>

    </section>
  );
}
