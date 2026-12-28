import React from "react";
import { HomeClient } from "@/components/home/HomeClient";
import { getCachedCMSContent } from "@/lib/supabase";

/**
 * Long ISR cache (30 days) — zero routine server re-renders.
 * Revalidated on-demand whenever admin saves/publishes via POST /api/admin/cms.
 */
export const revalidate = 2592000;

export default async function HomePage() {
  const cloudData = await getCachedCMSContent();

  return <HomeClient cloudData={cloudData} />;
}
