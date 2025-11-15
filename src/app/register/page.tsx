"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Eye, EyeOff } from "lucide-react";

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const passwordsMatch = password === confirmPassword;
  const showError = confirmPassword.length > 0 && !passwordsMatch;

  return (
    <div className="relative flex min-h-screen w-full flex-col items-center justify-center bg-[#1a1f2e] p-4">
      <div className="w-full max-w-md rounded-xl bg-[#2a3441] p-8 md:p-10 border border-[#3a4553]">
        <div className="mb-8 text-center">
          <div className="flex justify-center items-center gap-2 mb-4">
            <div className="w-8 h-8 bg-[#4285f4] rounded flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h1 className="text-xl font-bold text-white">AutoCut</h1>
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-white">
            Create Your Account
          </h2>
          <p className="text-gray-400 mt-2">
            Get started with automated video captions.
          </p>
        </div>

        <form className="space-y-6">
          <div>
            <Label className="text-white text-base font-medium leading-normal pb-2 block">
              Full Name
            </Label>
            <Input
              type="text"
              placeholder="Enter your full name"
              className="h-14 rounded-lg border-[#3a4553] bg-[#1a1f2e] text-white placeholder:text-gray-400 focus:border-[#4285f4] focus:ring-[#4285f4]/20"
            />
          </div>

          <div>
            <Label className="text-white text-base font-medium leading-normal pb-2 block">
              Email Address
            </Label>
            <Input
              type="email"
              placeholder="Enter your email address"
              className="h-14 rounded-lg border-[#3a4553] bg-[#1a1f2e] text-white placeholder:text-gray-400 focus:border-[#4285f4] focus:ring-[#4285f4]/20"
            />
          </div>

          <div>
            <Label className="text-white text-base font-medium leading-normal pb-2 block">
              Password
            </Label>
            <div className="relative">
              <Input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="h-14 rounded-lg border-[#3a4553] bg-[#1a1f2e] text-white placeholder:text-gray-400 focus:border-[#4285f4] focus:ring-[#4285f4]/20 pr-12"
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

          <div>
            <Label className="text-white text-base font-medium leading-normal pb-2 block">
              Confirm Password
            </Label>
            <div className="relative">
              <Input
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Confirm your password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className={`h-14 rounded-lg bg-[#1a1f2e] text-white placeholder:text-gray-400 pr-12 border ${
                  showError 
                    ? 'border-red-500 focus:border-red-500' 
                    : 'border-[#3a4553] focus:border-[#4285f4]'
                } focus:ring-[#4285f4]/20`}
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
              >
                {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
            {showError && (
              <p className="mt-2 text-sm text-red-400">Passwords do not match.</p>
            )}
          </div>

          <div>
            <Button 
              type="submit"
              className="w-full h-14 bg-[#4285f4] hover:bg-[#4285f4]/90 text-white font-bold"
            >
              Create Account
            </Button>
          </div>
        </form>

        <p className="mt-8 text-center text-sm text-gray-400">
          Already have an account?{" "}
          <a href="/" className="font-semibold leading-6 text-[#4285f4] hover:text-[#4285f4]/90">
            Log in
          </a>
        </p>

        <p className="mt-4 text-center text-xs text-gray-400">
          By creating an account, you agree to our{" "}
          <a href="#" className="underline hover:text-[#4285f4]">
            Terms of Service
          </a>
          .
        </p>
      </div>
    </div>
  );
}