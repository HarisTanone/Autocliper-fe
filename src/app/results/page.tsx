"use client";

import { Button } from "@/components/ui/button";
import { Play, Copy, ChevronLeft, ChevronRight } from "lucide-react";
import Navbar from "@/components/Navbar";

export default function ResultsPage() {
  const clips = [
    {
      id: 1,
      title: "Unlocking the Secrets of Quantum Computing in 60 Seconds",
      caption: "Mind-blown by quantum computing! 🤯 #QuantumComputing #Tech #Science #FutureTech",
      bgColor: "bg-gradient-to-br from-orange-200 to-orange-400"
    },
    {
      id: 2,
      title: "Quantum Entanglement: Spooky Action at a Distance",
      caption: "Einstein called it \"spooky action at a distance\" for a reason! 👻 #QuantumEntanglement #Physics #MindBending",
      bgColor: "bg-gradient-to-br from-green-600 to-green-800"
    },
    {
      id: 3,
      title: "The Future is Quantum: What This Means For You",
      caption: "How will quantum computers change our lives? The future is now! 🚀 #FutureTech #Innovation #QuantumLeap",
      bgColor: "bg-gray-800"
    }
  ];

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <div className="min-h-screen bg-[#1a1f2e]">
      <Navbar />

      <main className="px-4 py-8 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Page Header */}
          <div className="mb-6 sm:mb-8">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white mb-2 sm:mb-4">
              Your Clips are Ready!
            </h1>
            <p className="text-gray-400 text-sm sm:text-base max-w-3xl">
              AI has generated several short clips from your video. Review them below, edit captions, and share directly to your social platforms.
            </p>
          </div>

          {/* Navigation Header */}
          <div className="flex justify-between items-center mb-6 sm:mb-8">
            <h2 className="text-xl sm:text-2xl font-bold text-white">
              Generated Clips
            </h2>
            <div className="flex items-center gap-2 sm:gap-3">
              <button className="flex size-8 sm:size-10 items-center justify-center rounded-full bg-[#2a3441] text-white hover:bg-[#3a4553] transition-colors">
                <ChevronLeft size={20} />
              </button>
              <button className="flex size-8 sm:size-10 items-center justify-center rounded-full bg-[#2a3441] text-white hover:bg-[#3a4553] transition-colors">
                <ChevronRight size={20} />
              </button>
            </div>
          </div>

          {/* Clips Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
            {clips.map((clip) => (
              <div key={clip.id} className="flex flex-col gap-3 sm:gap-4">
                {/* Video Preview */}
                <div className="relative w-full aspect-[9/16] rounded-xl overflow-hidden">
                  <div className={`absolute inset-0 ${clip.bgColor}`} />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <button className="flex items-center justify-center rounded-full size-12 sm:size-16 bg-black/50 text-white hover:bg-black/70 transition-colors">
                      <Play size={24} className="sm:w-8 sm:h-8" />
                    </button>
                  </div>
                  <div className="absolute bottom-2 sm:bottom-4 left-2 sm:left-4 right-2 sm:right-4 bg-black/60 backdrop-blur-sm p-2 sm:p-3 rounded-lg text-white text-center text-xs sm:text-sm">
                    <p>"{clip.title}"</p>
                  </div>
                </div>

                {/* Caption Section */}
                <div className="flex flex-col gap-2">
                  <div className="flex justify-between items-center">
                    <label className="text-gray-400 text-xs sm:text-sm font-bold">Recommended Caption</label>
                    <button 
                      onClick={() => copyToClipboard(clip.caption)}
                      className="flex items-center gap-1 sm:gap-1.5 text-xs sm:text-sm text-gray-400 hover:text-white transition-colors"
                    >
                      <Copy size={14} className="sm:w-4 sm:h-4" />
                      <span className="hidden sm:inline">Copy</span>
                    </button>
                  </div>
                  <div className="bg-[#2a3441] p-2 sm:p-3 rounded-lg">
                    <p className="text-white text-xs sm:text-sm">{clip.caption}</p>
                  </div>
                </div>

                {/* Share Section */}
                <div className="flex flex-col gap-2">
                  <label className="text-gray-400 text-xs sm:text-sm font-bold">Share to</label>
                  <div className="flex items-center gap-1.5 sm:gap-2">
                    {/* TikTok */}
                    <button className="flex size-8 sm:size-10 items-center justify-center rounded-lg bg-[#2a3441] text-white transition-colors hover:bg-[#3a4553]" title="Share to TikTok">
                      <svg className="h-4 w-4 sm:h-5 sm:w-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M20.93 9.423a6.405 6.405 0 0 1-5.698-4.321 6.55 6.55 0 0 1-1.397.168 6.492 6.492 0 0 1-4.993-4.832A6.447 6.447 0 0 0 3 6.69a6.406 6.406 0 0 1 5.753 4.298 6.55 6.55 0 0 1 1.396-.168 6.492 6.492 0 0 1 4.994 4.832 6.447 6.447 0 0 0 5.787-6.229Z" />
                      </svg>
                    </button>
                    {/* Instagram */}
                    <button className="flex size-8 sm:size-10 items-center justify-center rounded-lg bg-[#2a3441] text-white transition-colors hover:bg-[#3a4553]" title="Share to Instagram">
                      <svg className="h-4 w-4 sm:h-5 sm:w-5" fill="currentColor" viewBox="0 0 24 24">
                        <path clipRule="evenodd" d="M12 1.62c-3.26 0-3.67.01-4.95.07-1.28.06-2.17.25-2.93.55a4.7 4.7 0 0 0-1.7 1.7c-.3.76-.49 1.65-.55 2.93-.06 1.28-.07 1.69-.07 4.95s.01 3.67.07 4.95c.06 1.28.25 2.17.55 2.93a4.7 4.7 0 0 0 1.7 1.7c.76.3 1.65.49 2.93.55 1.28.06 1.69.07 4.95.07s3.67-.01 4.95-.07c1.28-.06 2.17-.25 2.93-.55a4.7 4.7 0 0 0 1.7-1.7c.3-.76.49-1.65.55-2.93.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.28-.25-2.17-.55-2.93a4.7 4.7 0 0 0-1.7-1.7c-.76-.3-1.65-.49-2.93-.55C15.67 1.63 15.26 1.62 12 1.62Zm0 1.8c3.21 0 3.59.01 4.85.07 1.17.05 1.8.24 2.18.38.48.17.82.39 1.15.71.32.33.54.67.71 1.15.15.38.33.99.38 2.18.06 1.26.07 1.64.07 4.85s-.01 3.59-.07 4.85c-.05 1.17-.24 1.8-.38 2.18-.17.48-.39.82-.71 1.15-.33.32-.67.54-1.15.71-.38.15-1.01.33-2.18.38-1.26.06-1.64.07-4.85.07s-3.59-.01-4.85-.07c-1.17-.05-1.8-.24-2.18-.38-.48-.17-.82-.39-1.15-.71-.32-.33-.54-.67-.71-1.15-.15-.38-.33-1.01-.38-2.18-.06-1.26-.07-1.64-.07-4.85s.01-3.59.07-4.85c.05-1.17.24-1.8.38-2.18.17-.48.39-.82.71-1.15.33-.32.67-.54 1.15-.71.38-.15 1.01.33 2.18.38 1.26-.06 1.64-.07 4.85-.07Zm0 3.82a4.76 4.76 0 1 0 0 9.52 4.76 4.76 0 0 0 0-9.52Zm0 7.72a2.96 2.96 0 1 1 0-5.92 2.96 2.96 0 0 1 0 5.92Zm5.16-8.6a1.12 1.12 0 1 0 0-2.24 1.12 1.12 0 0 0 0 2.24Z" fillRule="evenodd" />
                      </svg>
                    </button>
                    {/* YouTube */}
                    <button className="flex size-8 sm:size-10 items-center justify-center rounded-lg bg-[#2a3441] text-white transition-colors hover:bg-[#3a4553]" title="Share to YouTube Shorts">
                      <svg className="h-4 w-4 sm:h-5 sm:w-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M21.574 6.32a2.805 2.805 0 0 0-1.982-1.982C17.96 3.902 12 3.902 12 3.902s-5.96 0-7.592.436A2.805 2.805 0 0 0 2.426 6.32C1.99 7.953 1.99 12 1.99 12s0 4.047.436 5.68a2.805 2.805 0 0 0 1.982 1.982C6.04 20.098 12 20.098 12 20.098s5.96 0 7.592-.436a2.805 2.805 0 0 0 1.982-1.982C22.01 16.047 22.01 12 22.01 12s0-4.047-.436-5.68ZM9.728 15.422V8.578l6.39 3.422-6.39 3.422Z" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}