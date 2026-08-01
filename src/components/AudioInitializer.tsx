"use client";

import { useEffect } from "react";
import { loadPlaylist } from "@/lib/backgroundAudio";

export default function AudioInitializer() {
  useEffect(() => {
    loadPlaylist();
  }, []);

  return null;
}