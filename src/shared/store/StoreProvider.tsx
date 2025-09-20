"use client";
import { useRef } from "react";
import { Provider } from "react-redux";
import { createAppStore, type AppStore } from "@/shared/store/registry";

interface StoreProviderProps {
  children: React.ReactNode;
}

export default function StoreProvider({ children }: StoreProviderProps) {
  const storeRef = useRef<AppStore | undefined>(undefined);

  if (!storeRef.current) {
    // Create store only once
    storeRef.current = createAppStore();

    // Log store state in development
    if (process.env.NODE_ENV === "development") {
      console.log(
        "🏪 Store initialized with domains:",
        Object.keys(storeRef.current.getState())
      );
    }
  }

  return <Provider store={storeRef.current}>{children}</Provider>;
}
