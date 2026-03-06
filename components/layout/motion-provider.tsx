"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type PropsWithChildren
} from "react";
import { useReducedMotion } from "framer-motion";

interface MotionContextValue {
  reduceMotion: boolean;
  userReducedMotion: boolean;
  setUserReducedMotion: (value: boolean) => void;
}

const MotionContext = createContext<MotionContextValue | undefined>(undefined);
const STORAGE_KEY = "mabluza-reduce-motion";

export function MotionProvider({ children }: PropsWithChildren) {
  const prefersReducedMotion = useReducedMotion();
  const [userReducedMotion, setUserReducedMotion] = useState(() => {
    if (typeof window === "undefined") return false;
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return stored ? stored === "true" : false;
  });

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, String(userReducedMotion));
  }, [userReducedMotion]);

  const value = useMemo(
    () => ({
      reduceMotion: Boolean(prefersReducedMotion || userReducedMotion),
      userReducedMotion,
      setUserReducedMotion
    }),
    [prefersReducedMotion, userReducedMotion]
  );

  return <MotionContext.Provider value={value}>{children}</MotionContext.Provider>;
}

export function useMotionPreference() {
  const context = useContext(MotionContext);
  if (!context) {
    throw new Error("useMotionPreference must be used within MotionProvider");
  }
  return context;
}
