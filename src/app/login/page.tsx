"use client";

import { useRouter } from "next/navigation";
import { useApp } from "@/context/AppContext";
import Logo from "@/components/layout/Logo";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import { images } from "@/data/images";

export default function LoginPage() {
  const router = useRouter();
  const { setIsLoggedIn, userType } = useApp();

  const handleLogin = (e?: React.FormEvent) => {
    e?.preventDefault();
    setIsLoggedIn(true);
    router.push("/address-input");
  };

  return (
    <div className="min-h-screen flex">
      {/* Left - Image */}
      <div className="hidden lg:block lg:w-1/2 relative">
        <img
          src={images.architecture3}
          alt="Modern architecture"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-navy/70" />
        <div className="absolute inset-0 flex items-end p-12">
          <div className="text-white">
            <Logo dark className="mb-6" />
            <p className="text-xl font-light text-white/80 max-w-md leading-relaxed">
              &ldquo;Bricks &amp; Numbers saved us weeks of research and helped us identify a development opportunity we would have missed.&rdquo;
            </p>
            <p className="text-sm text-white/50 mt-4">&mdash; Ryan, Property Developer</p>
          </div>
        </div>
      </div>

      {/* Right - Form */}
      <div className="flex-1 flex items-center justify-center px-6 bg-gray-50">
        <div className="w-full max-w-md">
          <div className="lg:hidden mb-8"><Logo /></div>
          <h1 className="text-2xl font-bold text-navy mb-2">Welcome back</h1>
          <p className="text-gray-500 text-sm mb-8">
            Sign in to your {userType === "developer" ? "developer" : "landowner"} account
          </p>
          <form onSubmit={handleLogin} className="space-y-4">
            <Input label="Email" type="email" placeholder="name@example.com" defaultValue="demo@bricksandnumbers.com" />
            <Input label="Password" type="password" placeholder="••••••••" defaultValue="password123" />
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-gray-600 cursor-pointer">
                <input type="checkbox" defaultChecked className="rounded" />
                Remember me
              </label>
              <button type="button" className="text-maroon hover:underline cursor-pointer">Forgot password?</button>
            </div>
            <Button type="submit" className="w-full">Sign In</Button>
          </form>
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-200" /></div>
            <div className="relative flex justify-center text-xs uppercase"><span className="bg-gray-50 px-2 text-gray-400">Or continue with</span></div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Button variant="outline" onClick={() => handleLogin()} className="text-sm">
              <svg className="h-4 w-4" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
              Google
            </Button>
            <Button variant="outline" onClick={() => handleLogin()} className="text-sm">
              <svg className="h-4 w-4" fill="#0A66C2" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
              LinkedIn
            </Button>
          </div>
          <p className="text-center text-sm text-gray-500 mt-8">
            Don&apos;t have an account? <button onClick={() => handleLogin()} className="text-maroon font-semibold hover:underline cursor-pointer">Sign up free</button>
          </p>
        </div>
      </div>
    </div>
  );
}
