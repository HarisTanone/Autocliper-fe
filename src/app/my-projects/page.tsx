"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Plus, Play, Download, Edit, Trash2, Grid3X3, List, ChevronLeft, ChevronRight } from "lucide-react";
import Navbar from "@/components/Navbar";

export default function MyProjectsPage() {
  const [viewMode, setViewMode] = useState("grid");

  const projects = [
    {
      id: 1,
      title: "The Future of AI in Video Editing",
      date: "Oct 26, 2023",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDtKHbkyDpwmSdrUX7NqmQ6SYnrDlwZKj81fjBITu8BKlQ9BHjxQhi-7CLFLQse5o0Q5yjoWaEkp1EYORABNHdanACjrakp2JgAMtowvWNk-b3OLbLQLQA-XacM1QHJm_4DWRzlPHe7TA0YX9DIPHcjYrkkUw7lGCUrem_reRfGDTBEdXN3wm_SFZvKzfLD42qMBHV7yHtyT9RI1UapntiCrVVRBi_GUI6UttVuwml9Nb0gnoGZqC3iEDREQrb9K91NlETSCSunhA"
    },
    {
      id: 2,
      title: "Podcast Highlights Reel - Ep. 42",
      date: "Oct 24, 2023",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAZ77aqtrjyzcbCBpAJgvggKhclVH2YGUHrryyCBYApN2YRaCm25exgd3zDkZs5QjODtvMQ-xfXk2ghhd-tgfYaAjvYnAfDbTsJA2hdo4VDrkG4WxodRwjBppaCTzwD7_47PVqfL42nkOE6Rdk9TgKTgF7ko73R46pxYJcIiZI29CzJE1f4Fc_E6CnTqxOMDDCFVY0w2lcEV6Q7W5MCHA6NGnolp6VUzQldsv9ieCLW3yDK1Q4vYnWWeFASU0ZoY0hWnZTpM196JQ"
    },
    {
      id: 3,
      title: "Unboxing the Newest Gadget",
      date: "Oct 22, 2023",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDJuXtqiIg6gXf-SUhZW5Y6engyzRGwmsvE_g6xR2lk_WDzSmrKtAtuDyqDYBTxVDGN1_yEA931AuqmYVVNiofoFPVGRvXalWWIs7rjLOl5v-iekK--KUurJSAIPZkM9XErm9YgaZU_vIsbKXeZSG8r-w8CyoY80FLUGc8gAcxOsvgMhOYAXX7JKrmtRL18k_lbZkoWbrg_MUvgt7MTUJzCxz3E9UY-CYKZXVDHeOreonLDgl5VHbw6PED-8di_0EVRBpFJKU7LYA"
    },
    {
      id: 4,
      title: "My Coding Workflow 2023",
      date: "Oct 20, 2023",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDu5yBUilN4ONtCYMKybFb5lvEc46FZIQWBvel_YGp7nOua32UbfV42NeEn2kBd9OROKk9es0DnYyi70bMEZdYnFEsTntuSTQcX3x4fGIf66zLge00DzDvldVz_gMFgVM-1dD7UOdb7F9ncHmzwyZr1GJt_qZn5_S9XGXnPJrAOGEPk-q6SiU9ue_Ogmb4ogQA13X4nPal7egE85gHFL3-dBeJBJHvxGo7_HEkhqkQHbwwsflnMZ8NAMdXrscoeCw6GPbFNfW7-vg"
    },
    {
      id: 5,
      title: "Travel Vlog: Mountain Adventures",
      date: "Oct 18, 2023",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBUa8nSiBjbpz1WCGJUbket2fk2k5d48u57bAkMBFXAGuD5dpHqxel3dt4IZLX2nGnCYUkM860LhNVgZSt7oZkrtA8BVUECgRbfhQEmb0FwSYOh5mKi6ehJbQwBdpzl-TBgt4MiBluc1uSpaWsjw2l6iyes-w1PO2NtP4LJXM7wpfaumnsGiRP5gvMwos34t0w0ewrVDvbWXsnUaA3jDSl-n6u-OICazMRn1a_O6dEFO1IIAXyRo3FgXetj0iepATcG5BqHTjU03Q"
    },
    {
      id: 6,
      title: "Marketing Campaign Results Q3",
      date: "Oct 15, 2023",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD1b73jQSKBWE14DP-Tmb9e-r2XIhJc2Rf_jFiOjk_1KOUJlNCHUFP_aWbYLgr0bt6mIuO1qYGh15mILcliuKt_mON_33AVNSbyVDNkqKZhsSzxPIeRUC2JTAfNInyTH4A8dlC6sCPRzwtb5zYtZf9Ou9wLGrhZ3WnwR5przV-V7chnwbjkuYM-0TArAWjiEmXxC6dQVkw6qeX0C5yAKo68ot1c27pL0SjB9cBkcM86MVUf9DJxPt_sx91U6-vpsZI3gH0oM3n-Gg"
    }
  ];

  return (
    <div className="min-h-screen bg-[#1a1f2e]">
      <Navbar />

      <main className="px-4 py-8 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Page Heading */}
          <div className="flex flex-wrap justify-between items-center gap-4 mb-8">
            <h1 className="text-white text-4xl font-black leading-tight min-w-72">My Projects</h1>
            <Button 
              onClick={() => window.location.href = '/dashboard'}
              className="flex items-center gap-2 bg-[#4285f4] hover:bg-[#4285f4]/90 text-white font-bold"
            >
              <Plus size={20} />
              Create New Project
            </Button>
          </div>

          {/* Toolbar */}
          <div className="flex flex-col sm:flex-row justify-between gap-4 py-3 border-y border-[#2a3441] mb-8">
            <div className="flex items-center gap-2 flex-grow bg-[#2a3441] rounded-lg border border-[#3a4553] px-3">
              <Search className="text-gray-400" size={20} />
              <Input
                className="w-full bg-transparent border-0 focus:ring-0 text-sm py-2 text-white placeholder-gray-400"
                placeholder="Search projects by title..."
                type="text"
              />
            </div>
            <div className="flex items-center gap-2">
              <select className="bg-[#2a3441] rounded-lg border border-[#3a4553] text-sm focus:ring-[#4285f4] focus:border-[#4285f4] text-white px-3 py-2">
                <option>Sort by: Date (Newest)</option>
                <option>Sort by: Date (Oldest)</option>
                <option>Sort by: Title (A-Z)</option>
              </select>
              <div className="flex items-center gap-1 p-1 bg-[#2a3441] rounded-lg">
                <button
                  onClick={() => setViewMode("grid")}
                  className={`p-1.5 rounded-md transition-colors ${
                    viewMode === "grid" ? "text-white bg-[#4285f4]" : "text-gray-400 hover:bg-[#3a4553]"
                  }`}
                >
                  <Grid3X3 size={20} />
                </button>
                <button
                  onClick={() => setViewMode("list")}
                  className={`p-1.5 rounded-md transition-colors ${
                    viewMode === "list" ? "text-white bg-[#4285f4]" : "text-gray-400 hover:bg-[#3a4553]"
                  }`}
                >
                  <List size={20} />
                </button>
              </div>
            </div>
          </div>

          {/* Projects Display */}
          {viewMode === "grid" ? (
            <div className="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-6 mb-8">
              {projects.map((project) => (
                <div
                  key={project.id}
                  className="group flex flex-col gap-3 rounded-xl bg-[#2a3441] shadow-sm border border-transparent hover:border-[#4285f4]/50 transition-all duration-300"
                >
                  <div className="relative w-full aspect-video">
                    <div
                      className="w-full h-full bg-center bg-no-repeat bg-cover rounded-t-xl"
                      style={{ backgroundImage: `url("${project.image}")` }}
                    />
                    <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2 rounded-t-xl">
                      <button className="size-10 flex items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-sm hover:bg-white/30">
                        <Play size={20} />
                      </button>
                      <button className="size-10 flex items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-sm hover:bg-white/30">
                        <Download size={20} />
                      </button>
                      <button className="size-10 flex items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-sm hover:bg-white/30">
                        <Edit size={20} />
                      </button>
                      <button className="size-10 flex items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-sm hover:bg-white/30">
                        <Trash2 size={20} />
                      </button>
                    </div>
                  </div>
                  <div className="p-4 pt-0">
                    <p className="text-white text-base font-bold leading-normal">{project.title}</p>
                    <p className="text-gray-400 text-sm font-normal leading-normal">Created on: {project.date}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-4 mb-8">
              {projects.map((project) => (
                <div
                  key={project.id}
                  className="group flex items-center gap-4 p-4 rounded-xl bg-[#2a3441] shadow-sm border border-transparent hover:border-[#4285f4]/50 transition-all duration-300"
                >
                  <div className="relative w-24 h-16 flex-shrink-0">
                    <div
                      className="w-full h-full bg-center bg-no-repeat bg-cover rounded-lg"
                      style={{ backgroundImage: `url("${project.image}")` }}
                    />
                  </div>
                  <div className="flex-grow">
                    <p className="text-white text-base font-bold leading-normal">{project.title}</p>
                    <p className="text-gray-400 text-sm font-normal leading-normal">Created on: {project.date}</p>
                  </div>
                  <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button className="size-8 flex items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-sm hover:bg-white/30">
                      <Play size={16} />
                    </button>
                    <button className="size-8 flex items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-sm hover:bg-white/30">
                      <Download size={16} />
                    </button>
                    <button className="size-8 flex items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-sm hover:bg-white/30">
                      <Edit size={16} />
                    </button>
                    <button className="size-8 flex items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-sm hover:bg-white/30">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Pagination */}
          <div className="flex items-center justify-center p-4">
            <button className="flex size-10 items-center justify-center text-gray-400 hover:text-white">
              <ChevronLeft size={20} />
            </button>
            <button className="text-sm font-bold flex size-10 items-center justify-center text-white rounded-full bg-[#4285f4]">1</button>
            <button className="text-sm font-normal flex size-10 items-center justify-center text-gray-300 rounded-full hover:bg-[#2a3441]">2</button>
            <button className="text-sm font-normal flex size-10 items-center justify-center text-gray-300 rounded-full hover:bg-[#2a3441]">3</button>
            <span className="text-sm font-normal flex size-10 items-center justify-center text-gray-400 rounded-full">...</span>
            <button className="text-sm font-normal flex size-10 items-center justify-center text-gray-300 rounded-full hover:bg-[#2a3441]">8</button>
            <button className="text-sm font-normal flex size-10 items-center justify-center text-gray-300 rounded-full hover:bg-[#2a3441]">9</button>
            <button className="text-sm font-normal flex size-10 items-center justify-center text-gray-300 rounded-full hover:bg-[#2a3441]">10</button>
            <button className="flex size-10 items-center justify-center text-gray-400 hover:text-white">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}