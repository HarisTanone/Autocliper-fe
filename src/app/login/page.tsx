"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Eye, EyeOff, Scissors } from "lucide-react";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="min-h-screen bg-[#1a1f2e] flex">
      {/* Left Side - Branding */}
      <div className="hidden lg:flex lg:w-1/2 flex-col justify-center px-12 text-white">
        <div className="flex items-center gap-3 mb-8">
          <Scissors className="text-[#4285f4] text-4xl" size={32} />
          <h1 className="text-2xl font-bold">AutoCut</h1>
        </div>
        <h2 className="text-5xl font-black leading-tight mb-4">
          Effortless Video
          <br />
          Editing is Here.
        </h2>
        <p className="text-lg text-gray-400">
          Automatically cut silence and generate captions in
          <br />
          minutes, not hours.
        </p>
      </div>

      {/* Right Side - Login Form */}
      <div className="flex-1 flex items-center justify-center px-8">
        <div className="w-full max-w-md">
          {/* Mobile Header */}
          <div className="flex items-center gap-3 mb-8 lg:hidden justify-center">
            <Scissors className="text-[#4285f4] text-3xl" size={24} />
            <h1 className="text-xl font-bold text-white">AutoCut</h1>
          </div>

          <div className="text-center mb-8">
            <h2 className="text-4xl font-black text-white mb-2">Welcome Back</h2>
          </div>

          <form className="space-y-6">
            <div>
              <Label className="text-white text-base font-medium mb-2 block">Email</Label>
              <Input
                type="email"
                placeholder="Enter your email"
                className="h-14 bg-[#2a3441] border-[#3a4553] text-white placeholder:text-gray-400 focus:border-[#4285f4] focus:ring-[#4285f4]/20"
              />
            </div>

            <div>
              <Label className="text-white text-base font-medium mb-2 block">Password</Label>
              <div className="relative">
                <Input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  className="h-14 bg-[#2a3441] border-[#3a4553] text-white placeholder:text-gray-400 focus:border-[#4285f4] focus:ring-[#4285f4]/20 pr-12"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            <div className="text-right">
              <a href="#" className="text-[#4285f4] text-sm hover:underline">
                Forgot Password?
              </a>
            </div>

            <Button className="w-full h-14 bg-[#4285f4] hover:bg-[#4285f4]/90 text-white font-bold text-base">
              Log In
            </Button>

            <p className="text-center text-sm text-gray-400">
              Don't have an account?{" "}
              <a href="/register" className="text-[#4285f4] hover:underline font-semibold">
                Sign Up
              </a>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}