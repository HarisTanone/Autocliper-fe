"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Link, Play, Search } from "lucide-react";
import Navbar from "@/components/Navbar";

export default function DashboardPage() {
  const [selectedStyle, setSelectedStyle] = useState(0);
  const [fontSize, setFontSize] = useState(48);
  const [outlineThickness, setOutlineThickness] = useState(2);
  const [selectedFont, setSelectedFont] = useState("Space Grotesk");
  const [fontSearch, setFontSearch] = useState("");
  const [showFontSearch, setShowFontSearch] = useState(false);

  const popularFonts = [
    "Space Grotesk", "Inter", "Poppins", "Roboto", "Open Sans", "Lato", 
    "Montserrat", "Source Sans Pro", "Raleway", "Ubuntu", "Nunito", "Playfair Display"
  ];

  const filteredFonts = popularFonts.filter(font => 
    font.toLowerCase().includes(fontSearch.toLowerCase())
  );

  const styles = [
    { name: "Clean & Modern", color: "bg-gradient-to-br from-orange-200 to-orange-400" },
    { name: "Bold Impact", color: "bg-gray-800" },
    { name: "Meme Style", color: "bg-gradient-to-br from-green-400 to-green-600" },
    { name: "Retro Type", color: "bg-gradient-to-br from-yellow-200 to-yellow-400" },
    { name: "Minimalist", color: "bg-gray-200" },
    { name: "Neon Glow", color: "bg-gradient-to-br from-cyan-400 to-cyan-600" }
  ];

  return (
    <div className="min-h-screen bg-[#1a1f2e]">
      <Navbar />

      <main className="flex w-full flex-1 flex-col items-center px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex w-full max-w-7xl flex-col gap-8">
          {/* Page Heading */}
          <div className="flex flex-wrap justify-between gap-3 p-4">
            <div className="flex min-w-72 flex-col gap-2">
              <p className="text-4xl font-black leading-tight text-white">
                Create Engaging Captions Instantly
              </p>
              <p className="text-base font-normal leading-normal text-gray-400">
                Paste a YouTube URL to get started.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {/* Left Column */}
            <div className="flex flex-col gap-8">
              {/* URL Input */}
              <section>
                <h3 className="px-4 pb-2 pt-4 text-lg font-bold text-white">
                  1. Enter URL
                </h3>
                <div className="flex flex-wrap items-end gap-4 px-4 py-3">
                  <div className="flex w-full flex-col">
                    <Label className="pb-2 text-base font-medium text-gray-300">
                      YouTube Video URL
                    </Label>
                    <div className="relative flex w-full items-stretch">
                      <Input
                        placeholder="https://www.youtube.com/watch?v=..."
                        className="h-14 pr-12 border-[#3a4553] bg-[#2a3441] text-white placeholder:text-gray-400 focus:border-[#4285f4] focus:ring-[#4285f4]/20"
                      />
                      <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center">
                        <Link className="text-gray-400" size={20} />
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* Customization */}
              <section>
                <h3 className="px-4 pb-2 pt-4 text-lg font-bold text-white">
                  3. Customize (Optional)
                </h3>
                <div className="flex flex-col gap-6 rounded-xl border border-[#3a4553] bg-[#2a3441] p-6">
                  {/* Font Family */}
                  <div className="relative">
                    <Label className="block text-sm font-medium text-gray-300 mb-2">Font Family</Label>
                    <div className="relative">
                      <button
                        onClick={() => setShowFontSearch(!showFontSearch)}
                        className="w-full h-10 px-3 py-2 bg-[#1a1f2e] border border-[#3a4553] rounded-lg text-white text-left flex items-center justify-between hover:border-[#4285f4] focus:border-[#4285f4] focus:outline-none focus:ring-1 focus:ring-[#4285f4]/20"
                      >
                        <span>{selectedFont}</span>
                        <Search size={16} className="text-gray-400" />
                      </button>
                      
                      {showFontSearch && (
                        <div className="absolute top-full left-0 right-0 mt-1 bg-[#1a1f2e] border border-[#3a4553] rounded-lg shadow-lg z-10 max-h-48 overflow-hidden">
                          <div className="p-2 border-b border-[#3a4553]">
                            <Input
                              placeholder="Search fonts..."
                              value={fontSearch}
                              onChange={(e) => setFontSearch(e.target.value)}
                              className="h-8 bg-[#2a3441] border-[#3a4553] text-white placeholder:text-gray-400 focus:border-[#4285f4]"
                            />
                          </div>
                          <div className="max-h-32 overflow-y-auto">
                            {filteredFonts.map((font) => (
                              <button
                                key={font}
                                onClick={() => {
                                  setSelectedFont(font);
                                  setShowFontSearch(false);
                                  setFontSearch("");
                                }}
                                className="w-full px-3 py-2 text-left text-white hover:bg-[#2a3441] transition-colors text-sm"
                                style={{ fontFamily: font }}
                              >
                                {font}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Colors */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div>
                      <Label className="block text-sm font-medium text-gray-300">Font Color</Label>
                      <input type="color" defaultValue="#FFFFFF" className="mt-1 h-10 w-full cursor-pointer rounded-lg border-[#3a4553] bg-[#1a1f2e] p-1" />
                    </div>
                    <div>
                      <Label className="block text-sm font-medium text-gray-300">Outline</Label>
                      <input type="color" defaultValue="#000000" className="mt-1 h-10 w-full cursor-pointer rounded-lg border-[#3a4553] bg-[#1a1f2e] p-1" />
                    </div>
                    <div>
                      <Label className="block text-sm font-medium text-gray-300">Shadow</Label>
                      <input type="color" defaultValue="#000000" className="mt-1 h-10 w-full cursor-pointer rounded-lg border-[#3a4553] bg-[#1a1f2e] p-1" />
                    </div>
                  </div>

                  {/* Sliders */}
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <Label className="block text-sm font-medium text-gray-300">Font Size</Label>
                      <input
                        type="range"
                        min="16"
                        max="72"
                        value={fontSize}
                        onChange={(e) => setFontSize(Number(e.target.value))}
                        className="mt-2 h-2 w-full cursor-pointer appearance-none rounded-full bg-gray-600 accent-[#4285f4]"
                      />
                    </div>
                    <div>
                      <Label className="block text-sm font-medium text-gray-300">Outline Thickness</Label>
                      <input
                        type="range"
                        min="0"
                        max="10"
                        value={outlineThickness}
                        onChange={(e) => setOutlineThickness(Number(e.target.value))}
                        className="mt-2 h-2 w-full cursor-pointer appearance-none rounded-full bg-gray-600 accent-[#4285f4]"
                      />
                    </div>
                  </div>
                </div>
              </section>
            </div>

            {/* Right Column */}
            <div className="flex flex-col gap-8">
              {/* Video Preview */}
              <div className="relative w-full overflow-hidden rounded-xl aspect-video bg-black flex items-center justify-center">
                <img
                  className="absolute inset-0 h-full w-full object-cover opacity-50"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBCf4qqEKv7QF8PVmB5TJeR5i3Pe3dBxPOUsSJJ23X0ez75hWZIHYvVOOdGrvU9E5iN3EbdrJuZZKzG2BlbP4niOgjxnB7k2XxiY13ATcchBfRAFU5zOHoBb9puufsppK6R9JGHNFiN5hXOTUlu0WkfGxgFGSBnZ8CIqh6HSTsCR7xpKs80W569fYDschFLHMKVChXPi0MbCXTMmdP3j44zARi8pUdxU_wcQzu8kv28Z1VCvMoDMLK5MChU2elPfAp-u5HBgyx3SA"
                  alt="Video preview"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <button className="grid h-16 w-16 place-content-center rounded-full bg-white/20 text-white backdrop-blur-sm transition hover:bg-white/30">
                    <Play size={32} />
                  </button>
                </div>
                <div className="absolute bottom-1/4 left-1/2 -translate-x-1/2 transform text-center">
                  <p
                    className="text-4xl font-bold text-white"
                    style={{
                      textShadow: "2px 2px 0 #000, -2px -2px 0 #000, 2px -2px 0 #000, -2px 2px 0 #000, 2px 2px 5px rgba(0,0,0,0.5)"
                    }}
                  >
                    This is a caption preview
                  </p>
                </div>
              </div>

              {/* Style Presets */}
              <section>
                <h3 className="px-4 pb-2 pt-4 text-lg font-bold text-white">
                  2. Choose a Style
                </h3>
                <div className="grid grid-cols-2 gap-4 p-4 sm:grid-cols-3">
                  {styles.map((style, index) => (
                    <div
                      key={index}
                      onClick={() => setSelectedStyle(index)}
                      className={`group relative cursor-pointer overflow-hidden rounded-lg transition ${
                        selectedStyle === index
                          ? "ring-2 ring-[#4285f4]"
                          : "ring-1 ring-[#3a4553] hover:ring-2 hover:ring-[#4285f4]"
                      }`}
                    >
                      <div className={`h-32 w-full ${style.color} flex items-center justify-center`}>
                        {style.name === "Bold Impact" && (
                          <div className="text-white font-bold text-lg">BOLD<br/>FULL</div>
                        )}
                      </div>
                      <div className="absolute bottom-0 w-full p-2 text-center bg-black/60">
                        <p className="text-sm font-bold text-white">{style.name}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </div>

          {/* Final CTA */}
          <div className="mt-8 flex justify-center border-t border-[#2a3441] pt-8">
            <Button 
              onClick={() => window.location.href = '/processing'}
              className="min-w-64 max-w-sm h-14 px-8 bg-[#4285f4] text-white text-lg font-bold tracking-wide shadow-lg hover:bg-[#4285f4]/90"
            >
              Generate Video
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}