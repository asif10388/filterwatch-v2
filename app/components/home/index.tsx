import Header from "@/components/header";
import { ArrowRightIcon, BookmarkSimpleIcon } from "@phosphor-icons/react";
import { getYouTubeEmbedUrl } from "./utils";
import { useRevalidator } from "react-router";

type Video = {
  url: string;
  title: string;
  thumbnail?: string;
  description: string;
};

export function HomeComponent({ video }: { video: Video }) {
  const revalidator = useRevalidator();
  const busy = revalidator.state !== "idle";
  const embedUrl = getYouTubeEmbedUrl(video.url);

  return (
    <div className="bg-[#0B1326] font-sans">
      <Header />

      <main className="flex justify-center px-4 lg:px-32">
        <div className="flex w-full max-w-4xl flex-col items-center gap-0 py-10 sm:py-16 lg:py-24">
          {/* <div className="w-full flex justify-center pb-12">
            <button className="flex items-center gap-3 px-6 py-3 bg-[#131B2E] rounded-full hover:bg-[#1a2438] transition-colors">
              <span className="text-[#C7C4D7] text-[10px] font-semibold tracking-[2px] uppercase opacity-60">
                Focusing on
              </span>
              <span className="text-[#C0C1FF] text-base font-medium">Artificial Intelligence</span>
              <svg
                width="7"
                height="5"
                fill="none"
                viewBox="0 0 7 5"
                className="opacity-50"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M3.5 4.31667L0 0.816667L0.816667 0L3.5 2.68333L6.18333 0L7 0.816667L3.5 4.31667Z"
                  fill="#C7C4D7"
                />
              </svg>
            </button>
          </div> */}

          {/* Video player */}
          <div className="w-full rounded-2xl overflow-hidden bg-[#131B2E] shadow-[0_0_0_1px_rgba(70,69,84,0.10),0_40px_100px_0_rgba(0,0,0,0.50)] relative">
            <div className="relative aspect-video w-full">
              {embedUrl ? (
                <iframe
                  src={embedUrl}
                  allowFullScreen
                  title={video.title}
                  className="h-full w-full"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-[#0b1326] px-6 text-center text-sm text-[#C7C4D7]">
                  Invalid YouTube URL provided.
                </div>
              )}
            </div>

            {/* <div className="w-full h-1 bg-[#2D3449] relative">
              <div
                className="absolute left-0 top-0 h-full bg-[#4AE176]"
                style={{ width: "33.4%", boxShadow: "0 0 12px 0 rgba(74, 225, 118, 0.50)" }}
              />
            </div> */}
          </div>

          <div className="flex w-full flex-col items-start gap-8 pt-6 sm:pt-8 lg:flex-row lg:justify-between">
            <div className="flex max-w-lg flex-col gap-4">
              <span className="inline-flex self-start px-3 py-2 rounded-full bg-[#2D3449] text-[#C0C1FF] text-[11px] font-bold tracking-[1.1px] uppercase">
                AI &amp; Machine Learning
              </span>

              <h1 className="text-3xl font-extrabold leading-tight tracking-[-1px] text-[#DAE2FD] sm:text-4xl lg:text-5xl lg:leading-none lg:tracking-[-1.2px]">
                {video.title}
              </h1>

              {/* Description */}
              <p className="text-base leading-relaxed text-[#C7C4D7] opacity-80 sm:text-lg">
                {video.description.slice(0, 200)}...
              </p>
            </div>

            <div className="flex w-full shrink-0 flex-col gap-4 pt-2 sm:w-auto">
              <button
                disabled={busy}
                onClick={() => revalidator.revalidate()}
                className="flex w-full items-center justify-center gap-3 rounded-xl bg-linear-to-br from-[#C0C1FF] to-[#8083FF] px-6 py-4 text-base font-bold text-[#0D0096] shadow-[0_20px_25px_-5px_rgba(0,0,0,0.10),0_8px_10px_-6px_rgba(0,0,0,0.10)] transition-opacity hover:opacity-90 sm:w-auto sm:px-10 sm:py-5 sm:text-lg"
              >
                {busy ? "Loading..." : "Watch Another Video"}
                <ArrowRightIcon size={28} />
              </button>

              <button className="flex w-full items-center justify-center gap-3 rounded-xl bg-[#2D3449] px-6 py-4 text-base font-medium text-[#DAE2FD] transition-colors hover:bg-[#363f58] sm:w-auto sm:px-10">
                <BookmarkSimpleIcon size={28} />
                Save to Library
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
