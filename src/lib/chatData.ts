// Complete conversation script extracted from the Figma design (node 1249:3129)
// Each message appears one-by-one with a delay, and the chat auto-scrolls.

export interface ChatMessage {
  id: number;
  sender: "bot" | "user";
  /** Plain text or JSX-compatible segments */
  content: string;
  /** Rich content with bold segments for bot messages */
  richContent?: RichSegment[];
  /** Bullet list items (for bot messages with lists) */
  bullets?: string[];
  /** Secondary bullet list (e.g. "You'll receive:") */
  secondaryHeader?: string;
  secondaryBullets?: string[];
  /** Action chips / buttons inside the message bubble */
  actions?: ChatAction[];
  /** Sub-label like "Analyzing:..." with items */
  subLabel?: string;
  subItems?: string[];
  /** Attachment indicator */
  attachment?: string;
  /** Small thumbnail image */
  thumbnailUrl?: string;
  /** Delay in ms before this message appears (relative to previous) */
  delay: number;
}

export interface RichSegment {
  text: string;
  bold?: boolean;
}

export interface ChatAction {
  label: string;
  variant: "yellow" | "blue-outline";
  icon?: string;
}

export const conversationScript: ChatMessage[] = [
  // 0 — Bot welcome
  {
    id: 0,
    sender: "bot",
    content: "Hej!\nI'm your IKEA Care Assistant.\nHow can I help you today?",
    delay: 0,
  },
  // 1 — User
  {
    id: 1,
    sender: "user",
    content:
      "Hi, I need help with my IKEA cabinet. The door came loose this morning.",
    delay: 1800,
  },
  // 2 — Bot with Open Camera button
  {
    id: 2,
    sender: "bot",
    content:
      "I can help with that.\nCould you share the product name or upload a photo of the damaged area?",
    actions: [{ label: "Open Camera", variant: "yellow", icon: "camera" }],
    delay: 1400,
  },
  // 3 — User with attachment
  {
    id: 3,
    sender: "user",
    content: "I don't know the product name, but I've uploaded an image.",
    attachment: "Attachment Recieved",
    delay: 2000,
  },
  // 4 — Bot identifies product with image
  {
    id: 4,
    sender: "bot",
    content: "",
    richContent: [
      { text: "Thanks – I've identified the product as an" },
      { text: " IKEA BESTÅ storage cabinet", bold: true },
      {
        text: ".\nIt looks like the right-side hinge has detached from the frame.",
      },
      {
        text: "\n\nFrom the image, the damage appears moderate and likely repairable.",
      },
      { text: "\nWould you prefer:" },
    ],
    actions: [
      { label: "DIY repair guidance", variant: "yellow" },
      { label: "Professional repair assistance", variant: "yellow" },
    ],
    thumbnailUrl: "/assets/besta-cabinet.png",
    delay: 2200,
  },
  // 5 — User chooses professional
  {
    id: 5,
    sender: "user",
    content: "I'd rather get professional help.",
    delay: 1600,
  },
  // 6 — Bot analyzing
  {
    id: 6,
    sender: "bot",
    content: "Understood. I'll check the repair options available for your location.",
    subLabel: "Analyzing:",
    subItems: [
      "Product type...",
      "Damage severity..",
      "Spare part availability..",
      "Service coverage...",
      "Warranty eligibility..",
    ],
    delay: 1400,
  },
  // 7 — Bot good news
  {
    id: 7,
    sender: "bot",
    content: "",
    richContent: [
      { text: "Good news,\n" },
      {
        text: "The hinge component is replaceable, and your cabinet is still within partial warranty coverage.",
      },
      {
        text: "\nA compatible replacement hinge is available, and I can coordinate a technician visit to complete the repair.",
      },
      { text: "\nWould you like me to continue?" },
    ],
    delay: 3000,
  },
  // 8 — User yes
  {
    id: 8,
    sender: "user",
    content: "Yes , Please",
    delay: 1400,
  },
  // 9 — Bot checking + time slots
  {
    id: 9,
    sender: "bot",
    content: "",
    richContent: [
      {
        text: "Checking available repair partners near you...\nI found an available technician through Urban Company for:",
      },
      { text: "\n       Saturday, 2 PM - 5 PM", bold: true },
      { text: "\n       Sunday, 11 AM - 2 PM", bold: true },
      { text: "\nWhich slot works better for you?" },
    ],
    delay: 2000,
  },
  // 10 — User Saturday
  {
    id: 10,
    sender: "user",
    content: "Saturday works.",
    delay: 1200,
  },
  // 11 — Bot repair summary
  {
    id: 11,
    sender: "bot",
    content: "",
    richContent: [
      { text: "Perfect! I've reserved the Saturday\n" },
      { text: "2 PM - 5 PM", bold: true },
      { text: " slot." },
      { text: "\nHere's your repair summary:" },
    ],
    bullets: [
      "**Product:** IKEA BESTÅ Cabinet",
      "**Issue:** Detached hinge",
      "**Repair Type:** On-site hinge replacement",
      "**Spare Part:** Included",
      "**Estimated Cost:** ₹349",
      "**Warranty Support:** Partial coverage applied",
    ],
    secondaryHeader: "Would you like to confirm the booking?",
    delay: 2200,
  },
  // 12 — User confirm
  {
    id: 12,
    sender: "user",
    content: "Yes, confirm it.",
    delay: 1400,
  },
  // 13 — Bot scheduled
  {
    id: 13,
    sender: "bot",
    content: "",
    richContent: [
      {
        text: "Done your repair has been scheduled successfully.",
        bold: true,
      },
      { text: "\nI've:" },
    ],
    bullets: [
      "Shared the issue summary and uploaded images with the technician",
      "Reserved the replacement hinge",
      "Scheduled your repair appointment",
    ],
    secondaryHeader: "You'll receive:",
    secondaryBullets: [
      "Technician ETA updates",
      "Appointment reminders",
      "Repair status notifications",
    ],
    delay: 2000,
  },
  // 14 — User track
  {
    id: 14,
    sender: "user",
    content: "Can I track the repair?",
    delay: 1600,
  },
  // 15 — Bot tracking info
  {
    id: 15,
    sender: "bot",
    content: "",
    richContent: [
      { text: "Yes. Your technician is currently scheduled to arrive on " },
      { text: "Saturday", bold: true },
      { text: " between " },
      { text: "2 PM – 5 PM", bold: true },
      { text: "." },
      { text: "\nI'll notify you:" },
    ],
    bullets: [
      "when the technician is on the way.",
      "If there are delays",
      "And once the repair is completed.",
    ],
    delay: 1800,
  },
  // 16 — Bot technician on way (auto-follow-up)
  {
    id: 16,
    sender: "bot",
    content:
      "Your technician from Urban Company is on the way and expected to arrive in approximately 20 minutes.",
    delay: 2500,
  },
  // 17 — Bot repair completed
  {
    id: 17,
    sender: "bot",
    content: "",
    richContent: [
      {
        text: "Your repair has been marked as completed successfully.",
        bold: true,
      },
      {
        text: "\nThe hinge replacement has been installed and tested.",
      },
      {
        text: "\nWould you like to share feedback about your repair experience?",
      },
    ],
    delay: 3000,
  },
  // 18 — User thanks
  {
    id: 18,
    sender: "user",
    content: "Everything went smoothly. Thanks.",
    delay: 1800,
  },
  // 19 — Bot goodbye
  {
    id: 19,
    sender: "bot",
    content: "",
    richContent: [
      { text: "Glad I could help.", bold: true },
      {
        text: "\nIf you ever need support with your IKEA products again, I'll be here.",
      },
    ],
    delay: 1600,
  },
];
