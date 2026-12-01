
"use client";

import { useState } from "react";
import { useReleaseForm } from "@/components/ReleaseFormContext";
export default function ReleaseArtwork() {
  const [preview, setPreview] = useState<string | null>(null);
  const { setArtwork } = useReleaseForm();

  function handleImageUpload(
    event: React.ChangeEvent<HTMLInputElement>
  ) {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select an image file.");
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      alert("Image must be smaller than 10MB.");
      return;
    }

   const imageUrl = URL.createObjectURL(file);
setPreview(imageUrl);
setArtwork(file);
  }

  return (
    <section className="bg-[#111614] border border-[#263029] rounded-2xl p-6 md:p-8 mt-8">

      <h2 className="text-xl font-semibold mb-2">
        Release Artwork
      </h2>

      <p className="text-gray-400 text-sm mb-6">
        Upload the official cover artwork for your release.
      </p>

      <div className="grid md:grid-cols-2 gap-8 items-center">

        <div className="aspect-square max-w-sm w-full bg-[#080b0a] border-2 border-dashed border-[#39453c] rounded-xl flex items-center justify-center overflow-hidden">

          {preview ? (
            <img
              src={preview}
              alt="Release artwork preview"
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="text-center p-6">
              <div className="text-5xl mb-4">🎵</div>
              <p className="font-medium">
                Artwork Preview
              </p>
              <p className="text-gray-500 text-sm mt-2">
                Your cover will appear here.
              </p>
            </div>
          )}

        </div>

        <div>
          <label
            htmlFor="release-artwork"
            className="block cursor-pointer bg-[#b5e853] text-black font-semibold text-center rounded-lg p-4 hover:bg-[#c9f477] transition"
          >
            Upload Artwork
          </label>

          <input
            id="release-artwork"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleImageUpload}
            className="hidden"
          />

          <div className="mt-5 space-y-3 text-sm text-gray-400">
            <p>✓ Recommended size: 3000 × 3000 pixels</p>
            <p>✓ Format: JPG, PNG or WEBP</p>
            <p>✓ Maximum file size: 10MB</p>
            <p>✓ Square artwork (1:1)</p>
          </div>
        </div>

      </div>
    </section>
  );
}
