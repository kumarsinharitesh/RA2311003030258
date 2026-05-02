"use client";

import { useState, useEffect } from "react";

export function useReadNotifications() {
  const [readIds, setReadIds] = useState<Set<string>>(new Set());

  useEffect(() => {
    try {
      const stored = localStorage.getItem("readNotifications");
      if (stored) {
        setReadIds(new Set(JSON.parse(stored)));
      }
    } catch (e) {
      console.error("Failed to load read notifications", e);
    }
  }, []);

  const markAsRead = (id: string) => {
    setReadIds((prev) => {
      const updated = new Set(prev);
      updated.add(id);
      try {
        localStorage.setItem("readNotifications", JSON.stringify(Array.from(updated)));
      } catch (e) {
        console.error("Failed to save read notifications", e);
      }
      return updated;
    });
  };

  const isRead = (id: string) => readIds.has(id);

  return { isRead, markAsRead };
}
