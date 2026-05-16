"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  BackArrowIcon,
  BellIcon,
  SendIcon,
  PlusIcon,
  AttachIcon,
  MicIcon,
  ArrowDiagonalIcon,
  FinalAttachIcon,
} from "@/components/ui/Icons";
import {
  conversationScript,
  type ChatMessage,
  type RichSegment,
} from "@/lib/chatData";

interface ChatScreenProps {
  onBack: () => void;
}

/* ─── Typing indicator (3 bouncing dots) ─── */
function TypingIndicator() {
  return (
    <div className="flex items-center gap-[5px] px-[40px] py-2">
      <div className="bg-[#222] border border-white/10 rounded-tl-lg rounded-tr-lg rounded-br-lg px-5 py-3 flex items-center gap-[6px]">
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="w-[6px] h-[6px] bg-[#0058A3] rounded-full"
            animate={{ y: [0, -6, 0], scale: [1, 1.2, 1] }}
            transition={{
              duration: 0.6,
              repeat: Infinity,
              delay: i * 0.12,
              ease: "circOut",
            }}
          />
        ))}
      </div>
    </div>
  );
}

/* ─── Render rich text segments with bold support ─── */
function RichText({ segments }: { segments: RichSegment[] }) {
  return (
    <>
      {segments.map((seg, i) => {
        const parts = seg.text.split("\n");
        return parts.map((part, j) => (
          <React.Fragment key={`${i}-${j}`}>
            {j > 0 && <br />}
            {seg.bold ? (
              <strong className="font-bold">{part}</strong>
            ) : (
              <span>{part}</span>
            )}
          </React.Fragment>
        ));
      })}
    </>
  );
}

/* ─── Format bullet text with **bold** markers ─── */
function BulletText({ text }: { text: string }) {
  const parts = text.split(/(\*\*.*?\*\*)/g);
  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith("**") && part.endsWith("**")) {
          return (
            <strong key={i} className="font-bold">
              {part.slice(2, -2)}
            </strong>
          );
        }
        return <span key={i}>{part}</span>;
      })}
    </>
  );
}

/* ─── Single message bubble ─── */
function MessageBubble({
  message,
  isWelcome,
}: {
  message: ChatMessage;
  isWelcome?: boolean;
}) {
  const isUser = message.sender === "user";

  // Welcome message has special layout with mascot
  if (isWelcome) {
    return (
      <div className="px-[40px] pt-8 pb-4 relative" style={{ paddingLeft: 25 }}>
        {/* The Text Container */}
        <div
          className="bg-[#222] border border-white/15 rounded-[8px] flex flex-col justify-center relative shadow-xl"
          style={{
            padding: "20px 20px 20px 105px",
            minHeight: 125,
            maxWidth: 320
          }}
        >
          {/* IKEA Mascot — Breaking out of the container */}
          <motion.div
            className="absolute left-[-15px] bottom-[-10px] z-20"
            style={{ width: 146, height: 133 }}
            initial={{ scale: 0.5, rotate: -10, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.2 }}
          >
            <img
              alt="IKEA Care Assistant"
              className="w-full h-full object-contain"
              src="/assets/mascot.png"
              style={{ filter: "drop-shadow(rgba(0, 0, 0, 0.4) 0px 15x 25px)" }}
            />
          </motion.div>
          <div className="flex flex-col gap-0.5 text-white relative z-10">
            <motion.h2
              className="text-[20px] font-black leading-tight tracking-[-0.96px]"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
            >
              Hej!
            </motion.h2>
            <motion.p
              className="text-[14.31px] leading-[1.3] font-regular tracking-[-0.15px] opacity-100"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
            >
              I'm your IKEA Care Assistant.
            </motion.p>
            <motion.p
              className="text-[14.31px] leading-[1.3] font-regular tracking-[-0.15px] opacity-100"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 }}
            >
              How can I help you today?
            </motion.p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`px-[40px] flex ${isUser ? "justify-end" : "justify-start"}`} style={{ paddingLeft: 25, paddingRight: 25 }}>
      <div
        className={`border border-solid text-[14.31px] leading-[1.25] tracking-[-0.157px] ${isUser
          ? "bg-[#FFDB01] border-white text-black rounded-tl-lg rounded-tr-lg rounded-bl-lg text-right"
          : "bg-[#222] border-white/15 text-white rounded-tl-lg rounded-tr-lg rounded-br-lg"
          }`}
        style={{
          padding: "20px",
          maxWidth: isUser ? 230 : 320,
        }}
      >
        <div className="flex flex-col gap-[12px]">
          <div className="relative overflow-hidden">
            {message.thumbnailUrl && (
              <div className="float-right ml-3 mb-1 w-[90px] h-[65px] rounded-sm overflow-hidden">
                <img
                  src={message.thumbnailUrl}
                  alt="Product identification"
                  className="w-full h-full object-contain"
                />
              </div>
            )}
            {/* Rich content */}
            {message.richContent ? (
              <p className="leading-[1.25]">
                <RichText segments={message.richContent} />
              </p>
            ) : (
              <p className="leading-[1.25] whitespace-pre-line">
                {message.content}
              </p>
            )}
          </div>

          {/* Sub-label (e.g. "Analyzing:") */}
          {message.subLabel && (
            <div className="text-[11px] text-white/60 tracking-[-0.12px] leading-[1.3] flex flex-col gap-1.5 mt-1">
              <p className="font-regular">{message.subLabel}</p>
              <motion.div 
                className="flex flex-col gap-1.5 ml-2"
                initial="hidden"
                animate="visible"
                variants={{
                  visible: { transition: { staggerChildren: 0.5, delayChildren: 0.3 } }
                }}
              >
                {message.subItems?.map((item, i) => (
                  <motion.div 
                    key={i} 
                    className="flex items-center gap-2"
                    variants={{
                      hidden: { opacity: 0, x: -4 },
                      visible: { opacity: 1, x: 0 }
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="w-[5.5px] h-[5.5px] rounded-full bg-[#FFDB01] shrink-0" />
                    <p>{item}</p>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          )}

          {/* Bullet list */}
          {message.bullets && (
            <ul className="list-disc list-inside space-y-2 mt-1 mb-1">
              {message.bullets.map((b, i) => (
                <li key={i} className="leading-[1.25]">
                  <span className="ml-[-4px]">
                    <BulletText text={b} />
                  </span>
                </li>
              ))}
            </ul>
          )}

          {/* Secondary header + bullets */}
          {message.secondaryHeader && (
            <div>
              <p className="leading-[1.25]">{message.secondaryHeader}</p>
              {message.secondaryBullets && (
                <ul className="list-disc list-inside space-y-2 mt-2">
                  {message.secondaryBullets.map((b, i) => (
                    <li key={i} className="leading-[1.25]">
                      <span className="ml-[-4px]">{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}

          {/* Attachment indicator */}
          {message.attachment && (
            <div className="flex items-center justify-end gap-1 text-[12px] text-black/50 tracking-[-0.132px]">
              <FinalAttachIcon className="opacity-50" />
              <span>{message.attachment}</span>
            </div>
          )}

          {/* Action buttons inside bubble */}
          {message.actions && (
            <motion.div
              className="flex flex-wrap gap-[10px]"
              initial="hidden"
              animate="visible"
              variants={{
                visible: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } }
              }}
            >
              {message.actions.map((action, i) => (
                <motion.button
                  key={i}
                  variants={{
                    hidden: { opacity: 0, y: 10 },
                    visible: { opacity: 1, y: 0 }
                  }}
                  whileHover={{ scale: 1.02, backgroundColor: action.variant === "yellow" ? "#FFE600" : "rgba(255,255,255,0.05)" }}
                  whileTap={{ scale: 0.98 }}
                  className={`text-[12px] tracking-[-0.132px] cursor-pointer border border-solid font-regular transition-colors ${action.variant === "yellow"
                    ? "bg-[#FFDB01] border-black text-black"
                    : "bg-transparent border-[#0058A3] text-[#DADADA]"
                    }`}
                  style={{ borderRadius: 0, paddingLeft: 13, paddingRight: 12, paddingTop: 6, paddingBottom: 6 }}
                >
                  {action.label}
                  {action.icon === "camera" && (
                    <ArrowDiagonalIcon className="ml-2 inline-block" />
                  )}
                </motion.button>
              ))}
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ═══ MAIN CHAT SCREEN ═══ */
export default function ChatScreen({ onBack }: ChatScreenProps) {
  const [inputValue, setInputValue] = useState("");
  const [visibleMessages, setVisibleMessages] = useState<ChatMessage[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [scriptIndex, setScriptIndex] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Smooth scroll to bottom
  const scrollToBottom = useCallback(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, []);

  // Show next message from the script
  const showNextMessage = useCallback(() => {
    if (scriptIndex >= conversationScript.length) return;

    const nextMsg = conversationScript[scriptIndex];

    // Show typing indicator for bot messages (except welcome)
    if (nextMsg.sender === "bot" && scriptIndex > 0) {
      setIsTyping(true);
      setTimeout(() => scrollToBottom(), 50);

      timerRef.current = setTimeout(() => {
        setIsTyping(false);
        setVisibleMessages((prev) => [...prev, nextMsg]);
        setScriptIndex((prev) => prev + 1);
        setTimeout(() => scrollToBottom(), 50);
      }, 800 + Math.random() * 600);
    } else {
      setVisibleMessages((prev) => [...prev, nextMsg]);
      setScriptIndex((prev) => prev + 1);
      setTimeout(() => scrollToBottom(), 50);
    }
  }, [scriptIndex, scrollToBottom]);

  // Auto-play conversation
  useEffect(() => {
    if (scriptIndex >= conversationScript.length) return;

    const nextMsg = conversationScript[scriptIndex];
    const delay = scriptIndex === 0 ? 400 : nextMsg.delay;

    timerRef.current = setTimeout(() => {
      showNextMessage();
    }, delay);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [scriptIndex, showNextMessage]);

  // Scroll when messages change
  useEffect(() => {
    const timer = setTimeout(() => scrollToBottom(), 100);
    return () => clearTimeout(timer);
  }, [visibleMessages, isTyping, scrollToBottom]);

  const quickActions = ["View fix steps", "Book technician", "Order spare part"];

  return (
    <div className="relative flex flex-col w-full h-full bg-[#111] overflow-hidden">
      {/* ═══ HEADER BAR ═══ */}
      <div
        className="relative flex items-center justify-between w-full px-[40px] shrink-0"
        style={{ paddingTop: 55, paddingBottom: 12, paddingLeft: 25, paddingRight: 25 }}
      >
        <motion.button
          id="chat-back-button"
          onClick={onBack}
          className="w-6 h-6 flex items-center justify-center bg-transparent border-0 cursor-pointer p-0"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          aria-label="Go back"
        >
          <BackArrowIcon className="text-white" />
        </motion.button>

        <button
          className="w-6 h-6 flex items-center justify-center bg-transparent border-0 cursor-pointer p-0"
          aria-label="Notifications"
        >
          <BellIcon className="text-white" />
        </button>
      </div>

      {/* ═══ SCROLLABLE CHAT AREA ═══ */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto overflow-x-hidden chat-scroll"
        style={{ scrollBehavior: "smooth" }}
      >
        <div className="flex flex-col gap-[12px] pb-3 pt-1">
          <AnimatePresence initial={false}>
            {visibleMessages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{
                  type: "spring",
                  stiffness: 260,
                  damping: 24,
                }}
              >
                <MessageBubble
                  message={msg}
                  isWelcome={msg.id === 0}
                />
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Typing indicator */}
          <AnimatePresence>
            {isTyping && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                transition={{ duration: 0.2 }}
              >
                <TypingIndicator />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* ═══ BOTTOM: CHIPS + INPUT ═══ */}
      <div className="shrink-0">
        {/* Quick Action Chips */}
        <div className="flex items-center gap-[10px] px-[40px] mb-2" style={{ paddingLeft: 25, paddingRight: 25 }}>
          {quickActions.map((action) => (
            <motion.button
              key={action}
              whileHover={{ scale: 1.05, borderColor: "#0078D4" }}
              whileTap={{ scale: 0.95 }}
              className="shrink-0 border border-[#0058A3] rounded-lg bg-transparent cursor-pointer flex items-center justify-center transition-colors"
              style={{ height: 36, paddingLeft: 14, paddingRight: 14 }}
            >
              <span className="text-[#DADADA] text-[12px] tracking-[-0.132px] whitespace-nowrap">
                {action}
              </span>
            </motion.button>
          ))}
        </div>

        {/* Input Bar */}
        <div
          className="flex items-center gap-[3px] px-[40px]"
          style={{ paddingBottom: 36, paddingTop: 6, paddingLeft: 25, paddingRight: 25 }}
        >
          <div
            className="flex-1 bg-black border border-white flex items-center"
            style={{
              height: 44,
              borderRadius: 13.505,
              paddingLeft: 14,
              paddingRight: 10,
              boxShadow: "0 0 4.344px rgba(0,0,0,0.25)",
            }}
          >
            <input
              id="chat-input"
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Type your message..."
              className="flex-1 bg-transparent border-0 outline-none text-white text-[14.31px] placeholder:text-[#A1A1A1]"
              aria-label="Type your message"
            />
            <div className="flex items-center gap-[8px] ml-2">
              <button
                className="shrink-0 bg-transparent border-0 cursor-pointer p-0 flex items-center justify-center"
                style={{ width: 18, height: 18 }}
                aria-label="Add"
              >
                <PlusIcon className="text-[#A1A1A1]" />
              </button>
              <button
                className="shrink-0 bg-transparent border-0 cursor-pointer p-0 flex items-center justify-center"
                style={{ width: 18, height: 18 }}
                aria-label="Attach"
              >
                <AttachIcon className="text-[#A1A1A1]" />
              </button>
              <button
                className="shrink-0 bg-transparent border-0 cursor-pointer p-0 flex items-center justify-center"
                style={{ width: 18, height: 18 }}
                aria-label="Voice"
              >
                <MicIcon className="text-[#A1A1A1]" />
              </button>
            </div>
          </div>

          <motion.button
            id="chat-send-button"
            className="bg-[#0058A3] flex items-center justify-center border-0 cursor-pointer shrink-0"
            style={{ width: 48, height: 44, borderRadius: 13.99 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            aria-label="Send"
          >
            <SendIcon className="text-white" />
          </motion.button>
        </div>
      </div>
    </div>
  );
}
