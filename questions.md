# IKEA Care — Questions & Pointers

## Questions / Doubts

### Fonts
1. **IKEA Sans Font**: The Figma design uses `IKEA Sans` (Heavy, Bold, Regular weights). This is a proprietary IKEA font. Do you have the font files (.woff2/.ttf)? Currently using system font fallbacks (Noto Sans / Arial). If you have the actual font files, I can integrate them for pixel-perfect typography.

Answer: i have the font files locally 

### Assets & Images
2. **Product Images**: The home screen has two product image cards at the bottom (a lamp/lantern and a bottle/vase). Do you have these actual product images, or should I generate placeholder images?

Answer: use placeholders

3. **IKEA Mascot**: The chat screen features an IKEA mascot character (a person in IKEA uniform with a yellow hard hat). Do you have the actual mascot PNG/SVG asset? Currently I've built a simplified CSS-based representation. The original from Figma is a raster image. 

answer: i do have a png asset

### Navigation & Behavior
4. **Bottom Navigation Tabs**: Should the other tabs (Browse, Profile, Store, Cart) navigate to actual screens eventually, or remain inactive for now?

answer: no need
5. **Pause Button on Pink Banner**: What should the pause button do? Is it for pausing a carousel/slider of promotional banners?
answer: dont do anything with it.

6. **"Shop now" link**: Should this link to an actual IKEA product page, or remain a visual element for now?

answer: it should not link to the actual IKEA product page, leave it alone.

### Chat Functionality
7. **Quick Action Chips** ("View fix steps", "Book technician", "Order spare part"): Should clicking these trigger pre-defined conversation flows immediately, or just prefill the input field?

answer: no leave it 

8. **Message Sending**: When a user sends a message, should there be mock AI responses, or just display the user's message for now?

answer: there should be responses, what i will do is feed you the entire ui screem of the entire chat. 
i want you to make sure it becomes a proper conversation. 

9. **Image Upload Flow**: The input bar has a plus (+) and attachment icon. Should these open a file picker for image upload in this first iteration?

answer: leave it alone

### Design Clarifications
10. **Responsive Behavior**: The Figma designs are for iPhone 16/17 Pro (402x874). Should the web app always display as a phone-frame centered on desktop? Or should it fill the viewport on mobile?

answer: always diplay a phone sccreen, but make sure it is off the iphone 16 pro screen with dynamic island and notch. 

11. **Dark Mode / Light Mode**: The home screen is light-mode (white bg with colored sections) and chat is dark-mode (#111 bg). Is this the intended split — home=light, chat=dark?

answer: just use what you have now 

---

## Pointers from User

*(Add your notes here)*


---

## Implementation Status

- [x] Screen 1: Home Screen (Figma node 915:1970)
- [x] Screen 2: Chat Screen (Figma node 915:168)
- [x] Blue star button opens chat screen
- [x] Back arrow returns to home screen
- [x] Smooth page transitions (Framer Motion)
- [x] Bottom navigation bar
- [x] Quick action chips
- [x] Chat input bar with icons
- [ ] Actual product images (using placeholders)
- [ ] Actual IKEA mascot asset
- [ ] IKEA Sans font integration
