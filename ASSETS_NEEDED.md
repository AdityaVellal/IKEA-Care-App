# IKEA Care — Assets Needed

## How to Add Assets

Drop all asset files into:
```
ikea-care/public/assets/
```

Then reference them in code as `/assets/filename.png`.

---

## Required Assets

### 1. IKEA Care Mascot
| File | Description | Used In |
|------|-------------|---------|
| `mascot.png` | The IKEA helper character (yellow hard hat, blue uniform, pointing hand). Should be a transparent PNG, approx 200×212px or larger. | Chat welcome bubble |

### 2. Product / Repair Images
| File | Description | Used In |
|------|-------------|---------|
| `besta-cabinet.png` | IKEA BESTÅ cabinet thumbnail (the identified product photo). Approx 154×154px, square. | Bot message #4 (product identification) |

### 3. Home Screen — Product Card Images
| File | Description | Used In |
|------|-------------|---------|
| `product-card-left.jpg` | Left product card image (lamp/lantern product). 201×140px. | Home screen product cards |
| `product-card-right.jpg` | Right product card image (bottle/vase product). 201×140px. | Home screen product cards |

### 4. Fonts (Optional)
| File | Description | Used In |
|------|-------------|---------|
| `IKEASans-Regular.woff2` | IKEA Sans Regular font file | Global typography |
| `IKEASans-Bold.woff2` | IKEA Sans Bold font file | Headings, bold text |
| `IKEASans-Heavy.woff2` | IKEA Sans Heavy/Black font file | "Hej!", offer text |

> **Note:** If fonts are not provided, the app uses system fallbacks (`Noto Sans`, `Arial`, `sans-serif`) which look very close.

### 5. Icons (Already Implemented as Inline SVG)
These are **not needed** as files — they are already built as React SVG components in `src/components/ui/Icons.tsx`:
- ✅ Back arrow
- ✅ Bell / notification
- ✅ Star (IKEA Care button)
- ✅ Home, Search, Profile, Store, Cart (nav)
- ✅ Send, Plus, Attach, Mic (input bar)
- ✅ Pause (carousel)

---

## Folder Structure After Adding Assets
```
ikea-care/
├── public/
│   └── assets/
│       ├── mascot.png              ← IKEA helper character
│       ├── besta-cabinet.png       ← Product thumbnail
│       ├── product-card-left.jpg   ← Home screen left card
│       └── product-card-right.jpg  ← Home screen right card
├── src/
│   └── ...
```

## After Adding Assets
Let me know once the files are in `public/assets/` and I'll update the components to use them instead of the CSS placeholders.
