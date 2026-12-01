
"use client";

export default function ReleaseMetadata() {
  return (
    <section className="bg-[#111614] border border-[#263029] rounded-2xl p-6 md:p-8 mt-8">

      <h2 className="text-xl font-semibold mb-2">
        Release Metadata
      </h2>

      <p className="text-gray-400 text-sm mb-8">
        Provide the official details for your music distribution.
      </p>

      <div className="grid md:grid-cols-2 gap-6">

        <div>
          <label className="block text-sm mb-2">
            Release Date
          </label>
          <input
            type="date"
            className="w-full bg-[#080b0a] border border-[#303b33] rounded-lg p-3 text-white"
          />
        </div>

        <div>
          <label className="block text-sm mb-2">
            Original Release Date
          </label>
          <input
            type="date"
            className="w-full bg-[#080b0a] border border-[#303b33] rounded-lg p-3 text-white"
          />
        </div>

        <div>
          <label className="block text-sm mb-2">
            Language
          </label>
          <select className="w-full bg-[#080b0a] border border-[#303b33] rounded-lg p-3 text-white">
            <option value="">Select language</option>
            <option>English</option>
            <option>Swahili</option>
            <option>French</option>
            <option>Spanish</option>
            <option>Arabic</option>
            <option>Other</option>
          </select>
        </div>

        <div>
          <label className="block text-sm mb-2">
            Primary Music Genre
          </label>
          <select className="w-full bg-[#080b0a] border border-[#303b33] rounded-lg p-3 text-white">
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
            Record Label
          </label>
          <input
            type="text"
            placeholder="Independent / Label name"
            className="w-full bg-[#080b0a] border border-[#303b33] rounded-lg p-3 text-white"
          />
        </div>

        <div>
          <label className="block text-sm mb-2">
            Copyright Owner
          </label>
          <input
            type="text"
            placeholder="Copyright owner name"
            className="w-full bg-[#080b0a] border border-[#303b33] rounded-lg p-3 text-white"
          />
        </div>

        <div>
          <label className="block text-sm mb-2">
            Copyright Year
          </label>
          <input
            type="number"
            placeholder="2026"
            min="1900"
            max="2100"
            className="w-full bg-[#080b0a] border border-[#303b33] rounded-lg p-3 text-white"
          />
        </div>

        <div>
          <label className="block text-sm mb-2">
            Production Credits
          </label>
          <input
            type="text"
            placeholder="Producer / Production team"
            className="w-full bg-[#080b0a] border border-[#303b33] rounded-lg p-3 text-white"
          />
        </div>

      </div>

      <div className="mt-8 border-t border-[#263029] pt-6">
        <h3 className="font-semibold mb-4">
          Content Declaration
        </h3>

        <label className="flex items-center gap-3 text-sm text-gray-300">
          <input
            type="checkbox"
            className="accent-[#b5e853] w-4 h-4"
          />
          This release contains explicit content.
        </label>

        <p className="text-gray-500 text-xs mt-3">
          Select this option if your release contains explicit language or content.
        </p>
      </div>

    </section>
  );
}
