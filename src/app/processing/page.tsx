"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { CheckCircle, Circle, Loader2, Bell, MessageCircle, X } from "lucide-react";
import Navbar from "@/components/Navbar";

export default function ProcessingPage() {
  const [progress, setProgress] = useState(45);
  const [currentStep, setCurrentStep] = useState(1);

  const steps = [
    { id: 0, title: "Downloading Video", status: "completed", description: "Completed" },
    { id: 1, title: "Analyzing Content", status: "in-progress", description: "Identifying key scenes and audio cues..." },
    { id: 2, title: "Auto-Cutting Clips", status: "pending", description: "Pending" },
    { id: 3, title: "Generating Captions", status: "pending", description: "Pending" },
    { id: 4, title: "Finalizing", status: "pending", description: "Pending" }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev < 100) {
          return prev + 1;
        } else if (prev === 100) {
          // Redirect to results after 2 seconds when complete
          setTimeout(() => {
            window.location.href = '/results';
          }, 2000);
        }
        return prev;
      });
    }, 100); // Faster progress for demo

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-[#1a1f2e] text-white">
      <Navbar />

      <main className="flex w-full flex-1 flex-col items-center px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex w-full max-w-4xl flex-col gap-8">
          {/* Page Heading */}
          <div className="text-center">
            <h1 className="text-4xl font-black text-white mb-8">
              Processing Your Video
            </h1>
          </div>

          {/* Video Info Section */}
          <div className="flex flex-col md:flex-row items-center gap-6 bg-[#2a3441] p-6 rounded-xl border border-[#3a4553]">
            <div className="w-full md:w-1/3">
              <div className="w-full aspect-video rounded-lg overflow-hidden">
                <img 
                  className="w-full h-full object-cover" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBOcP0sZAHwsIMn2ztRU0tE5MoIO4mMMkipJb8rTCsriWgR8t2uATmN3aVWKj1wKa-iaFxuXE2frnVqUQzlaJJ3EbvzdBei1CFuE0Q0JcBTLpACp7tLUNPcw0kFlC4eZY0n-tuo5r80BkNAYDoDrvcKKOU5Vhil2v18KwmtyKkim2fbg_UX_GeFEc8fcaxQ3W6W6mHV4FmKDxlkQKvrf5cNAMii-6vx-ljf7jNcwi4MBITbBhLImE9NrytYjrxByH2YMnXQ75uJtA"
                  alt="Video thumbnail"
                />
              </div>
            </div>
            <div className="w-full md:w-2/3 flex flex-col gap-4">
              <h2 className="text-2xl font-bold text-white">
                The Most Beautiful Scenery in the Alps - 4K Drone Footage
              </h2>
              <div className="flex flex-col gap-2">
                <div className="flex justify-between items-center">
                  <p className="text-white text-base font-medium">Overall Progress</p>
                  <p className="text-white text-sm font-bold">{progress}%</p>
                </div>
                <div className="rounded-full bg-[#3a4553] h-2.5">
                  <div 
                    className="h-2.5 rounded-full bg-[#4285f4] transition-all duration-500" 
                    style={{width: `${progress}%`}}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Stepped Progress Tracker */}
          <div className="flex flex-col gap-4">
            {steps.map((step, index) => (
              <div 
                key={step.id}
                className={`flex items-center gap-4 p-4 rounded-lg border ${
                  step.status === 'completed' 
                    ? 'bg-[#2a3441] border-[#3a4553]' 
                    : step.status === 'in-progress'
                    ? 'bg-[#4285f4]/20 border-[#4285f4]'
                    : 'bg-[#2a3441] border-[#3a4553] opacity-60'
                }`}
              >
                <div className={`flex items-center justify-center size-8 rounded-full ${
                  step.status === 'completed'
                    ? 'bg-green-500/20 text-green-400'
                    : step.status === 'in-progress'
                    ? 'bg-blue-500/20 text-blue-400'
                    : 'bg-gray-500/20 text-gray-400'
                }`}>
                  {step.status === 'completed' ? (
                    <CheckCircle size={18} />
                  ) : step.status === 'in-progress' ? (
                    <Loader2 size={18} className="animate-spin" />
                  ) : (
                    <Circle size={18} />
                  )}
                </div>
                <div className="flex-1">
                  <p className="font-bold text-white">{step.title}</p>
                  <p className="text-sm text-gray-400">{step.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex justify-center mt-10">
            <Button 
              onClick={() => window.location.href = '/dashboard'}
              className="flex items-center justify-center gap-2 rounded-lg bg-red-600/20 text-red-400 h-11 px-6 text-base font-bold transition-colors hover:bg-red-600/30"
            >
              <X size={20} />
              <span>Cancel Process</span>
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}