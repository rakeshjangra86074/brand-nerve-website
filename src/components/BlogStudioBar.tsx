"use client";

import { useState } from "react";
import Link from "next/link";
import { ExternalLink, Maximize2, Minimize2, PenSquare, Settings2, X } from "lucide-react";

interface BlogStudioBarProps {
  isConfigured: boolean;
  postId?: string;
  postTitle?: string;
}

export function BlogStudioBar({
  isConfigured,
  postId,
  postTitle,
}: BlogStudioBarProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const studioUrl = postId
    ? `/studio/structure/post;${encodeURIComponent(postId)}`
    : "/studio/structure/post";
  const newPostUrl = "/studio/intent/create/template=post;type=post/";

  return (
    <>
      <div className="rounded-2xl border border-[var(--bn-gold-border)] bg-[var(--bn-card)]/90 p-4 shadow-sm backdrop-blur-sm sm:px-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--bn-gold-border)] bg-[var(--bn-gold-soft)] text-[var(--bn-gold)]">
              <Settings2 className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--bn-gold)]">
                Sanity Studio CMS
              </p>
              <p className="text-sm text-[var(--bn-text-secondary)]">
                {isConfigured
                  ? postTitle
                    ? `Edit "${postTitle}" or publish updates directly from Sanity Studio.`
                    : "Publish, edit, and optimize blog posts with real-time SSR updates."
                  : "Connect NEXT_PUBLIC_SANITY_PROJECT_ID in .env.local to activate live Sanity Studio."}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setDrawerOpen((prev) => !prev)}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[var(--bn-gold-border)] bg-[var(--bn-gold-soft)] px-4 py-2 text-xs font-bold text-[var(--bn-gold)] transition-all hover:bg-[var(--bn-gold)] hover:text-[#0A0A0A]"
            >
              <PenSquare className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {drawerOpen
                  ? "Hide Inline Studio"
                  : postId
                  ? "Edit in Inline Studio"
                  : "Open Inline Studio"}
              </span>
            </button>

            <Link
              href={postId ? studioUrl : newPostUrl}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--bn-border)] bg-[var(--bn-surface)] px-4 py-2 text-xs font-semibold text-[var(--bn-text)] transition-colors hover:border-[var(--bn-gold)] hover:text-[var(--bn-gold)]"
            >
              <span>{postId ? "Full-Screen Editor" : "Write New Post"}</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {drawerOpen && (
          <div className="mt-4 overflow-hidden rounded-xl border border-[var(--bn-border)] bg-[#101112]">
            <div className="flex items-center justify-between border-b border-white/10 bg-[#16171a] px-4 py-2.5 text-xs text-white/80">
              <span className="font-semibold">
                Embedded Sanity Studio — {postId ? "Editing Article" : "Blog CMS"}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setExpanded((prev) => !prev)}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-white/15 px-2.5 py-1 text-[11px] hover:border-[#D4AF37] hover:text-[#D4AF37]"
                >
                  {expanded ? (
                    <>
                      <Minimize2 className="h-3 w-3" />
                      <span>Compact</span>
                    </>
                  ) : (
                    <>
                      <Maximize2 className="h-3 w-3" />
                      <span>Expand</span>
                    </>
                  )}
                </button>
                <Link
                  href={studioUrl}
                  className="inline-flex items-center gap-1 rounded-md border border-white/15 px-2.5 py-1 text-[11px] hover:border-[#D4AF37] hover:text-[#D4AF37]"
                >
                  <span>Full Screen</span>
                  <ExternalLink className="h-3 w-3" />
                </Link>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close embedded Sanity Studio"
                  className="inline-flex cursor-pointer items-center justify-center rounded-md p-1 text-white/70 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
            <iframe
              src={studioUrl}
              title="Sanity Studio Blog Editor"
              className={`w-full border-0 transition-all duration-300 ${
                expanded ? "h-[82vh]" : "h-[600px]"
              }`}
            />
          </div>
        )}
      </div>
    </>
  );
}
