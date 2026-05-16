"use client";

import React, { useState, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import HomeScreen from "@/components/HomeScreen";
import ChatScreen from "@/components/chat/ChatScreen";
import type { AppScreen } from "@/types";

export default function Home() {
  const [currentScreen, setCurrentScreen] = useState<AppScreen>("home");

  const openChat = useCallback(() => setCurrentScreen("chat"), []);
  const goHome = useCallback(() => setCurrentScreen("home"), []);

  return (
    <main className="mobile-viewport">
      <AnimatePresence mode="wait" initial={false}>
        {currentScreen === "home" ? (
          <motion.div
            key="home"
            className="w-full h-full"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
          >
            <HomeScreen onOpenChat={openChat} />
          </motion.div>
        ) : (
          <motion.div
            key="chat"
            className="w-full h-full"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
          >
            <ChatScreen onBack={goHome} />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
