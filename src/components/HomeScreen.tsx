"use client";

import React from "react";
import { motion } from "framer-motion";
import { BellIcon, StarIcon, PauseIcon } from "@/components/ui/Icons";
import BottomNav from "@/components/ui/BottomNav";

interface HomeScreenProps {
  onOpenChat: () => void;
}

export default function HomeScreen({ onOpenChat }: HomeScreenProps) {
  return (
    <div className="relative flex flex-col w-full h-full bg-[#111] overflow-hidden">
      {/* ── Scrollable Content ── */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden chat-scroll">
        {/* ═══ BLACK HEADER — 151px ═══ */}
        <section className="relative bg-[#111] w-full" style={{ height: 151 }}>
          {/* Hej! */}
          <h1
            className="absolute left-[20px] top-[42px] text-white text-[54px] font-black leading-none tracking-[-1.08px]"
          >
            Hej!
          </h1>

          {/* Blue Star Button */}
          <motion.button
            id="ikea-care-button"
            onClick={onOpenChat}
            className="absolute flex items-center justify-center cursor-pointer border-0 outline-none bg-[#0058A3] rounded-full z-30"
            style={{ width: 40, height: 40, right: 90, top: 46 }}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            aria-label="Open IKEA Care Assistant"
          >
            <StarIcon className="text-white" />
          </motion.button>

          {/* Bell Icon */}
          <button
            id="notification-bell"
            className="absolute flex items-center justify-center bg-transparent border-0 cursor-pointer"
            style={{ width: 24, height: 24, right: 40, top: 54 }}
            aria-label="Notifications"
          >
            <BellIcon className="text-white" />
          </button>
        </section>

        {/* ═══ PINK BANNER — 91px ═══ */}
        <section
          className="relative bg-[#F40079] w-full flex items-center px-[40px]"
          style={{ height: 91, paddingLeft: 25, paddingRight: 25 }}
        >
          <p className="text-white text-[24px] leading-normal tracking-[0.48px]">
            Until 1<sup className="text-[15.48px] tracking-[0.32px]">st</sup>{" "}
            June 2026
          </p>

          {/* Pause / play circle */}
          <div
            className="absolute flex items-center justify-center"
            style={{ width: 42, height: 42, right: 40, top: "50%", transform: "translateY(-50%)" }}
          >
            <div className="w-full h-full rounded-full bg-black/35 flex items-center justify-center">
              <PauseIcon className="text-white w-5 h-5" />
            </div>
          </div>
        </section>

        {/* ═══ YELLOW OFFER SECTION — 424px ═══ */}
        <section
          className="relative bg-[#FFDB01] w-full"
          style={{ height: 424 }}
        >
          {/* Gradient from yellow to black */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "linear-gradient(180deg, rgba(255,219,1,0.75) 46.93%, #000 100%)",
            }}
          />

          <div className="relative z-10 px-[40px] pt-[11px]" style={{ paddingLeft: 25, paddingRight: 25 }}>

            {/* "New beginnings offer!" */}
            <h2
              className="text-black text-[40px] font-black leading-[1.13]"
              style={{ width: 214 }}
            >
              New beginnings offer!
            </h2>

            {/* Flat 15% off* block */}
            <div className="relative mt-[20px]">
              {/* "Flat" label */}
              <p className="text-black text-[20px] leading-[1.13]">
                Flat
              </p>
              {/* 15% */}
              <div className="flex items-baseline leading-none">
                <span className="text-black text-[128px] font-black tracking-[-19.2px]">
                  15
                </span>
                <span className="text-black text-[90px] font-bold tracking-[-13.5px]">
                  %
                </span>
              </div>
              {/* off* */}
              <p
                className="text-black text-[40px] font-black"
                style={{ marginLeft: 130, marginTop: -20 }}
              >
                off*
              </p>
            </div>

            {/* "on furnitue purchase of Rs.25,000 and above." */}
            <div className="text-black text-[20px] leading-[1.2] mt-3">
              <p>on furnitue purchase of</p>
              <p>
                <span className="font-black">Rs.25,000</span> and above.
              </p>
            </div>

            {/* "Shop now" */}
            <p className="text-white text-[20px] font-black leading-[1.2] mt-4">
              Shop now
            </p>
          </div>
        </section>

        {/* ═══ PRODUCT IMAGE CARDS — 140px ═══ */}
        <section className="relative flex w-full" style={{ height: 140 }}>
          {/* Left card (lamp/lantern) */}
          <div className="relative w-1/2 h-full overflow-hidden">
            <img
              src="/assets/product-card-left.png"
              alt="Lamp/Lantern product"
              className="w-full h-full object-cover"
            />
            {/* "New" badge */}
            <div
              className="absolute bg-[#FC6F2A] flex items-center justify-center"
              style={{ top: 13, left: 40, width: 42, height: 26 }}
            >
              <span className="text-black text-[14px] font-black tracking-[0.28px]">
                New
              </span>
            </div>
          </div>

          {/* Right card (bottle/vase) */}
          <div className="relative w-1/2 h-full overflow-hidden">
            <img
              src="/assets/product-card-right.png"
              alt="Bottle/Vase product"
              className="w-full h-full object-cover"
            />
          </div>
        </section>
      </div>

      {/* ═══ BOTTOM NAVIGATION — 68px ═══ */}
      <BottomNav activeTab="home" />
    </div>
  );
}
