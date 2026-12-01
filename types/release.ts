
export type ReleaseType = "Single" | "EP" | "Album";

export type ReleaseTrack = {
  id: number;
  title: string;
  featuredArtist: string;
  audioFile: File | null;
};

export type ReleaseMetadata = {
  releaseDate: string;
  originalReleaseDate: string;
  language: string;
  genre: string;
  recordLabel: string;
  copyrightOwner: string;
  copyrightYear: string;
  productionCredits: string;
  explicitContent: boolean;
};

export type ReleaseDraft = {
  title: string;
  artistName: string;
  releaseType: ReleaseType;
  genre: string;
  description: string;

  artwork: File | null;

  tracks: ReleaseTrack[];

  metadata: ReleaseMetadata;

  distributionPlatforms: string[];
};
