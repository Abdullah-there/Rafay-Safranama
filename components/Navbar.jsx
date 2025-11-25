"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Compass } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  SignInButton,
  SignUpButton,
  SignedIn,
  SignedOut,
  UserButton,
} from '@clerk/nextjs'

const Navbar = () => {
  const pathname = usePathname();

  const navItems = [
    { path: "/", label: "Home" },
    { path: "/Destinations", label: "Destinations" },
    { path: "/Profile", label: "Profile" },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border/40 bg-white backdrop-blur h-16">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="rounded-lg p-2 transition-transform group-hover:scale-105 bg-[#8B5E3C]">
              <Compass className="h-5 w-5 text-white" />
            </div>
            <span className="text-2xl font-bold text-[#8B5E3C]">
              Safarnama
            </span>
          </Link>

          {/* Nav Items */}
          <div className="flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.path}
                href={item.path}
                className={cn(
                  "px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200",
                  pathname === item.path
                    ? "bg-[#8B5E3C] text-white shadow-md"
                    : "text-[#8B5E3C] hover:text-white hover:bg-[#8B5E3C]"
                )}
              >
                {item.label}
              </Link>
            ))}
            <div className="mx-3"></div>
            <SignedOut>
              <SignInButton />
              <SignUpButton>
                <button className="bg-[#8B5E3C] text-ceramic-white rounded-full font-medium text-sm sm:text-base h-8 px-4 sm:px-5 cursor-pointer mx-4">
                  Sign Up
                </button>
              </SignUpButton>
            </SignedOut>
            <SignedIn>
              <UserButton />
            </SignedIn>
          </div>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;
