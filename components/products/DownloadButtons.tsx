"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { api } from "@/lib/api";

export default function DownloadButtons() {
  const router = useRouter();
  const [session, setSession] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleDownload = async (osType: "windows" | "macos") => {
    if (!session) {
      router.push("/signin");
      return;
    }

    setLoading(true);
    setStatusMessage(null);
    try {
      // 1. Check if user is authorized to download (has active license)
      const urls = await api.get("/downloads/latest");
      
      // 2. Track the download in the database
      await api.post("/downloads/track", { os_type: osType });

      // 3. Trigger file download
      const downloadUrl = osType === "windows" ? urls.windows_url : urls.mac_url;
      window.open(downloadUrl, "_blank");
      setStatusMessage(`Downloading for ${osType === "windows" ? "Windows" : "macOS"}...`);
    } catch (err: any) {
      console.error(err);
      setStatusMessage(err.message || "Failed to download. Subscription required.");
      // Redirect to sign up/checkout in 3 seconds
      setTimeout(() => {
        const pricingSection = document.getElementById("pricing");
        if (pricingSection) {
          pricingSection.scrollIntoView({ behavior: "smooth" });
        }
      }, 2500);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-4 sm:flex-row">
        <button
          onClick={() => handleDownload("windows")}
          disabled={loading}
          className="brutal-btn brutal-btn-primary px-6 py-3 text-center text-sm disabled:opacity-50 min-w-[160px]"
        >
          {loading ? "Checking..." : "⬇ Windows (x64)"}
        </button>
        <button
          onClick={() => handleDownload("macos")}
          disabled={loading}
          className="brutal-btn brutal-btn-secondary px-6 py-3 text-center text-sm disabled:opacity-50 min-w-[160px]"
        >
          {loading ? "Checking..." : "⬇ macOS (Mac Beta)"}
        </button>
      </div>
      
      {statusMessage && (
        <p className="text-xs font-bold font-mono mt-2 text-zinc-500 bg-zinc-100 border border-zinc-200 rounded px-3 py-1.5 inline-block">
          {statusMessage}
        </p>
      )}
    </div>
  );
}
