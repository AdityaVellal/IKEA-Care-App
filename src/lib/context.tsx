"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";
import { AppScreen, Message, AIState } from "@/types";

interface AppState {
  currentScreen: AppScreen;
  messages: Message[];
  aiState: AIState;
  setScreen: (screen: AppScreen) => void;
  addMessage: (message: Message) => void;
  setAiState: (state: AIState) => void;
}

const AppContext = createContext<AppState | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [currentScreen, setCurrentScreen] = useState<AppScreen>("home");
  const [messages, setMessages] = useState<Message[]>([]);
  const [aiState, setAiState] = useState<AIState>("idle");

  const setScreen = (screen: AppScreen) => setCurrentScreen(screen);

  const addMessage = (message: Message) =>
    setMessages((prev) => [...prev, message]);

  return (
    <AppContext.Provider
      value={{
        currentScreen,
        messages,
        aiState,
        setScreen,
        addMessage,
        setAiState,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within AppProvider");
  }
  return context;
}
