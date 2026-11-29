
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

type MasterCV = {
  filename: string;
  updated_at: string | null;
};

export default function MasterCVCard() {
  const router = useRouter();

  const [cv, setCv] = useState<MasterCV | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadCV() {
      try {
        const response = await fetch(
          `${API_BASE_URL}/api/cv/current`,
          { credentials: "include" }
        );

        if (response.status === 401) {
          router.push("/login");
          return;
        }

        if (response.status === 404) {
          setCv(null);
          return;
        }

        if (!response.ok) {
          throw new Error("Could not load Master CV.");
        }

        const data = await response.json();

        setCv({
          filename: data.filename,
          updated_at: data.updated_at,
        });
      } catch (error) {
        console.error("Master CV loading failed:", error);
      } finally {
        setLoading(false);
      }
    }

    loadCV();
  }, [router]);

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/50">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-slate-400">
          Master CV
        </span>

        {loading ? (
          <span className="text-xs text-slate-400">Loading...</span>
        ) : cv ? (
          <span className="rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-medium text-emerald-600">
            ✓ Synced
          </span>
        ) : (
          <span className="rounded-full bg-amber-50 px-3 py-1 text-[11px] font-medium text-amber-600">
            Not uploaded
          </span>
        )}
      </div>

      {loading ? (
        <p className="mt-5 text-sm text-slate-400">
          Checking your saved CV...
        </p>
      ) : cv ? (
        <>
          <div className="mt-5 flex items-start gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-indigo-50 text-xl text-indigo-600">
              ▧
            </div>

            <div className="min-w-0">
              <h2 className="truncate text-sm font-semibold text-slate-900">
                {cv.filename}
              </h2>

              <p className="mt-1 text-[11px] text-slate-400">
                {cv.updated_at
                  ? `Last updated ${new Date(cv.updated_at).toLocaleDateString()}`
                  : "Saved Master CV"}
              </p>
            </div>
          </div>

          <div className="mt-5">
            <Link
              href="/master-cv"
              className="flex h-10 items-center justify-center rounded-xl border border-slate-200 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              View / Update CV
            </Link>
          </div>
        </>
      ) : (
        <div className="mt-5">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-xl text-indigo-600">
            ▧
          </div>

          <h2 className="mt-4 text-sm font-semibold text-slate-900">
            No CV uploaded yet
          </h2>

          <p className="mt-2 text-xs text-slate-500">
            Upload your CV to start tailoring it for your target jobs.
          </p>

          <Link
            href="/profile-setup"
            className="mt-5 flex h-10 items-center justify-center rounded-xl bg-indigo-600 text-sm font-semibold text-white hover:bg-indigo-700"
          >
            Upload your CV
          </Link>
        </div>
      )}
    </section>
  );
}
