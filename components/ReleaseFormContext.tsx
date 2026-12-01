
"use client";

import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from "react";

import type {
  ReleaseDraft,
  ReleaseMetadata,
  ReleaseTrack,
} from "@/types/release";

type ReleaseFormContextType = {
  release: ReleaseDraft;
  updateRelease: (updates: Partial<ReleaseDraft>) => void;
  updateMetadata: (updates: Partial<ReleaseMetadata>) => void;
  setArtwork: (file: File | null) => void;
  setTracks: (tracks: ReleaseTrack[]) => void;
  setDistributionPlatforms: (platforms: string[]) => void;
};

const ReleaseFormContext =
  createContext<ReleaseFormContextType | undefined>(undefined);

export function ReleaseFormProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [release, setRelease] = useState<ReleaseDraft>({
    title: "",
    artistName: "",
    releaseType: "Single",
    genre: "",
    description: "",
    artwork: null,

    tracks: [
      {
        id: 1,
        title: "",
        featuredArtist: "",
        audioFile: null,
      },
    ],

    metadata: {
      releaseDate: "",
      originalReleaseDate: "",
      language: "",
      genre: "",
      recordLabel: "",
      copyrightOwner: "",
      copyrightYear: "",
      productionCredits: "",
      explicitContent: false,
    },

    distributionPlatforms: [],
  });

  function updateRelease(updates: Partial<ReleaseDraft>) {
    setRelease((previous) => ({
      ...previous,
      ...updates,
    }));
  }

  function updateMetadata(updates: Partial<ReleaseMetadata>) {
    setRelease((previous) => ({
      ...previous,
      metadata: {
        ...previous.metadata,
        ...updates,
      },
    }));
  }

  function setArtwork(file: File | null) {
    updateRelease({ artwork: file });
  }

  function setTracks(tracks: ReleaseTrack[]) {
    updateRelease({ tracks });
  }

  function setDistributionPlatforms(platforms: string[]) {
    updateRelease({ distributionPlatforms: platforms });
  }

  return (
    <ReleaseFormContext.Provider
      value={{
        release,
        updateRelease,
        updateMetadata,
        setArtwork,
        setTracks,
        setDistributionPlatforms,
      }}
    >
      {children}
    </ReleaseFormContext.Provider>
  );
}

export function useReleaseForm() {
  const context = useContext(ReleaseFormContext);

  if (!context) {
    throw new Error(
      "useReleaseForm must be used inside ReleaseFormProvider"
    );
  }

  return context;
}
