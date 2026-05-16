"use client";

import React from "react";
import {
  HomeIcon,
  SearchIcon,
  ProfileIcon,
  StoreIcon,
  CartIcon,
} from "@/components/ui/Icons";

interface BottomNavProps {
  activeTab?: string;
}

const navItems = [
  { id: "home", Icon: HomeIcon, label: "Home" },
  { id: "browse", Icon: SearchIcon, label: "Browse" },
  { id: "profile", Icon: ProfileIcon, label: "Profile" },
  { id: "store", Icon: StoreIcon, label: "Store" },
  { id: "cart", Icon: CartIcon, label: "Cart" },
] as const;

export default function BottomNav({ activeTab = "home" }: BottomNavProps) {
  return (
    <nav
      className="flex items-center justify-between bg-[#111] w-full shrink-0"
      style={{ height: 68, paddingLeft: 40, paddingRight: 40, paddingBottom: 6 }}
      aria-label="Main navigation"
    >
      {navItems.map(({ id, Icon, label }) => {
        const isActive = id === activeTab;
        return (
          <button
            key={id}
            id={`nav-${id}`}
            className={`flex items-center justify-center border-0 cursor-pointer transition-all duration-200 ${
              isActive
                ? "bg-[#2a2a2a] rounded-full"
                : "bg-transparent hover:opacity-80"
            }`}
            style={
              isActive
                ? { width: 58, height: 33, padding: 0 }
                : { width: 28, height: 24, padding: 0 }
            }
            aria-label={label}
            aria-current={isActive ? "page" : undefined}
          >
            <Icon className={isActive ? "text-white" : "text-[#666]"} />
          </button>
        );
      })}
    </nav>
  );
}
