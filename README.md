# Digital Business Card Generator

live site:

Responsive Device Mockup:

![Responsive Design Mockup](assets/images/responsive-devices-mockup.png)

A browser-based tool for creating and downloading digital business cards as PDFs. No signup, no install — just open and use.

---

## My Project Idea

This is the original project plan I submitted before starting development.

[View original PDF](assets/pdf/My Project Idea.pdf)

**Project description:**
A simple Digital Business Card Generator where the user types their details into a form and the card updates live on the screen. They can change colours and styles, and the preview changes instantly using JavaScript.

**One feature I planned to build:**
A live preview that updates as the user types (name, job title, colours).

**One thing I needed to research:**
How similar "business card generator" apps work, especially how they update the preview when the user changes the inputs.

**Planned features:**

1. **Live Card Preview** – the business card updates instantly as the user types.
2. **Style Customization** – users can change colors, fonts, and layout styles.
3. **Social Icons Toggle** – users can turn social icons on/off.

**Similar websites I looked at:**

1. **Canva Business Card Maker** – lets users design cards with live editing and style options.
2. **Adobe Express Card Creator** – simple online tool for creating personalized business cards.

**User groups + user stories from my plan:**

### Self-employed people

- As a self-employed person, I want to quickly generate a digital business card so that I can share my contact details with clients easily.
- As a self-employed person, I want to customise the colours and style of my card so that it matches my personal brand.

### Business professionals

- As a business professional, I want to generate a clean, modern digital business card so that I can share my contact details in a more elegant and professional way.
- As a business professional, I want to download or screenshot my digital card so that I can share it quickly during meetings or networking.

---

## Table of Contents

- [My Project Idea](#my-project-idea)
- [Plane 1 — Strategy](#plane-1--strategy)
- [Plane 2 — Scope](#plane-2--scope)
- [Plane 3 — Structure](#plane-3--structure)
- [Plane 4 — Skeleton](#plane-4--skeleton)
- [Plane 5 — Surface](#plane-5--surface)
- [User Stories](#user-stories)
- [Testing](#testing)
- [Deployment](#deployment)
- [Version History](#version-history)

---

## Plane 1 — Strategy

*Why does this project exist? Who is it for?*

Existing tools like Canva or Adobe Express require sign-up, subscriptions, or are too complex for someone who just needs a quick business card. I wanted to build something that works immediately in the browser, for free, with no account needed.

**Target users:**

| User | Need |
| --- | --- |
| Freelancers | Update card details quickly between projects |
| Entrepreneurs | Professional look without a design budget |
| Remote workers | Digital card for email signatures or LinkedIn |

**Goals:**

- Create a card in under 5 minutes
- No sign-up, no install, works offline after first load
- Export to PDF in one click
- 100% client-side — no data is ever sent to a server

---

## Plane 2 — Scope

*What does the app do? What is left out?*

**Features built:**

- Name, Company, Title, Phone, Email fields (Name/Phone/Email required)
- Logo upload with Top-Left / Top-Right position options
- Background: solid colour picker + 44-image gallery with modal
- Name typography: font family, colour, size (16–36px), weight
- Other content typography: independent controls (10–20px)
- Live preview updating in real time
- Step validation with specific error messages
- PDF export named after the user's name
- Responsive layout (desktop + mobile)

**Not included:**

| Feature | Why |
| --- | --- |
| User accounts / login | No backend, keeps it simple |
| Cloud save | Privacy-first, no server |
| QR code generation | Planned for v2 |
| Multiple card templates | Single layout for v1 |
| Dark mode | Future enhancement |

---

## Plane 3 — Structure

*How is the app organised?*

```text
Step 1: Your Information
  → Name, Company, Title, Phone, Email
  → Click Next (validates required fields)

Step 2: Customize Your Card
  → Logo upload + position (Top-Left / Top-Right)
  → Background colour or image (44 options in modal)
  → Name typography controls
  → Other content typography controls
  → Download PDF  /  Back to Step 1

Live Preview panel (always visible on the right)
```

**Navigation model:**

```text
[Step 1] → Next → [Step 2] → Download PDF → [PDF saved]
              ←  Back (all data preserved)
```

**Key interaction details:**

- Every input triggers an instant preview update
- Background modal uses a draft state — preview updates live, but only commits on OK; Cancel restores the previous background
- Back button returns to Step 1 with all form data and Step 2 settings preserved

---

## Plane 4 — Skeleton

*What does the user see and interact with?*

**Desktop layout (two-column):**

```text
 --------------------------------------------------------------------
|  Digital Business Card Generator                                  |
|  Enter your basic information to get started.      Step 1/2       |
|-------------------------------------------------------------   - -|
|                                                                   |
|  [LEFT COLUMN – FORM]              |[RIGHT COLUMN – LIVE PREVIEW] |
|                                    |                              |
|  Label: Name                       |   -------------------------- |
|  [______________________________]  |   |         Live Preview     |
|                                    |   |--------------------------|
|  Label: Company (optional)         |   |   Name                   |
|  [______________________________]  |   |   email@example.com      |
|                                    |   |   +36 00 000 0000        |
|  Label: Title (optional)           |   |------------------------- |
|  [______________________________]  |   ---------------------------|
|                                    |                              |
|  Label: Phone                      |                              |
|  [______________________________]  |                              |
|                                    |                              |
|  Label: Email                      |                              |
|  [______________________________]  |                              |
|                                                                   |
|-------------------------------------------------------------------|
```

**Responsive behaviour:**

| Breakpoint | Layout |
| --- | --- |
| > 980px | Two-column (form left, preview right) |
| ≤ 980px | Single column, preview stacked above form |
| ≤ 480px | Tighter spacing, larger touch targets |

---

## Plane 5 — Surface

*What does it look like?*

**Colour palette:**

| Token | Value | Usage |
| --- | --- | --- |
| `--accent` | `#00a86b` | Buttons, highlights |
| `--ink` | `#073b2b` | Primary text |
| `--surface` | `rgba(236, 255, 246, 0.84)` | Panel backgrounds (frosted) |
| `--border` | `rgba(8, 79, 53, 0.18)` | Input and panel borders |

**Page background:** Three-layer radial gradient in greens/mint — gives depth and makes the card preview stand out.

**Typography:**

- App UI: Space Grotesk (headings), Manrope (labels and body)
- User-selectable card fonts: Space Grotesk, Manrope, Playfair Display

**Buttons:** Green gradient with lift-on-hover (`translateY(-2px) scale(1.01)`), minimum 44px height for touch targets.

**Card preview styling:** Rounded corners (20px), box shadow, CSS `fadeInUp` entrance animation (0.45s).

**Accessibility decisions:**

| Decision | Implementation |
| --- | --- |
| Minimum touch target | 44px height on all buttons |
| High contrast | Green `#00a86b` on white — 4.8:1 ratio |
| Semantic HTML | `<form>`, `<label>`, `<input>`, `<button>` throughout |
| Custom validation | Error messages list exactly which fields are missing |
| Modal accessibility | `role="dialog"` and `aria-labelledby` on background modal |

---

## User Stories

| # | As a... | I want to... | So that... | Status |
| --- | --- | --- | --- | --- |
| US-01 | Freelancer | Enter my name, email, and phone | Clients can contact me after a meeting | ✅ |
| US-02 | Freelancer | Update my job title at any time | I always hand out accurate information | ✅ |
| US-03 | Freelancer | Download my card as a PDF | I can attach it to emails and proposals | ✅ |
| US-04 | Entrepreneur | Upload my company logo | My card reinforces my brand | ✅ |
| US-05 | Entrepreneur | Choose where the logo appears | It fits my layout preference | ✅ |
| US-06 | Entrepreneur | Pick a background image from a gallery | My card stands out visually | ✅ |
| US-07 | Sales professional | Use the app without signing up | I can generate a card before a networking event | ✅ |
| US-08 | Sales professional | See the card update as I type | I can spot mistakes before downloading | ✅ |
| US-09 | HR admin | Control Name and Other Content fonts separately | I can maintain a clear visual hierarchy | ✅ |
| US-10 | HR admin | Be warned if a required field is missing | The card is never incomplete | ✅ |
| US-11 | Remote worker | Use the app on my phone | I can create a card on the go | ✅ |
| US-12 | Career changer | Go back and edit details after customising | I can try different options without losing my design | ✅ |

---

## Testing

### Step 1 — Form Validation

| Test | Steps | Expected | Status |
| --- | --- | --- | --- |
| Required fields empty | Click Next with no data | Error lists all missing required fields | ✅ Pass |
| Name only filled | Enter name, click Next | Error lists Phone and Email | ✅ Pass |
| All required filled | Enter Name, Phone, Email | Step 2 shows, data preserved | ✅ Pass |
| Optional fields blank | Leave Company & Title blank | Form proceeds without error | ✅ Pass |

### Step 2 — Live Preview

| Test | Steps | Expected | Status |
| --- | --- | --- | --- |
| Name updates instantly | Type in Name | Preview updates on each keystroke | ✅ Pass |
| Title updates instantly | Type in Title | Preview updates on each keystroke | ✅ Pass |
| Email and Phone sync | Type in fields | Preview updates instantly | ✅ Pass |

### Logo Upload

| Test | Steps | Expected | Status |
| --- | --- | --- | --- |
| Upload logo | Select PNG/JPG file | Logo appears in preview, position controls show | ✅ Pass |
| Position left | Click Top-Left | Logo moves to top-left | ✅ Pass |
| Position right | Click Top-Right | Logo moves to top-right | ✅ Pass |
| Delete logo | Click Delete Logo | Logo disappears, controls hide | ✅ Pass |

### Background

| Test | Steps | Expected | Status |
| --- | --- | --- | --- |
| Colour picker | Choose a colour | Preview background changes instantly | ✅ Pass |
| Open modal | Click Choose Background Image | Modal shows 44 thumbnails | ✅ Pass |
| Select image | Click an image in modal | Preview updates live | ✅ Pass |
| OK button | Click OK | Modal closes, background applied | ✅ Pass |
| Cancel button | Click Cancel | Modal closes, previous background restored | ✅ Pass |

### Typography

| Test | Steps | Expected | Status |
| --- | --- | --- | --- |
| Name font family | Change dropdown | Preview name font changes | ✅ Pass |
| Name colour | Pick colour | Preview name colour changes | ✅ Pass |
| Name size slider | Drag slider (16–36px) | Preview name size changes smoothly | ✅ Pass |
| Name weight | Change dropdown | Preview name weight changes | ✅ Pass |
| Other content typography | Repeat above for Other Content block | Applies independently to title, company, etc. | ✅ Pass |

### PDF Export

| Test | Steps | Expected | Status |
| --- | --- | --- | --- |
| Generate PDF | Click Download PDF | File saves as `{Name}.pdf` | ✅ Pass |
| PDF format | Open downloaded PDF | 85×55mm landscape, all content visible | ✅ Pass |
| Logo in PDF | Card has logo, download | Logo at correct position in PDF | ✅ Pass |
| Background in PDF | Card has background, download | Background appears in PDF | ✅ Pass |

### Navigation & Data Persistence

| Test | Steps | Expected | Status |
| --- | --- | --- | --- |
| Back button | Step 2 → click Back | Returns to Step 1, all data preserved | ✅ Pass |
| Back then Next | Go back, check data, click Next again | Step 2 customizations still applied | ✅ Pass |

### Responsive Design

| Test | Device | Screen | Expected | Status |
| --- | --- | --- | --- | --- |
| Desktop | Windows | 1920×1080 | Two-column layout | ✅ Pass |
| Tablet | iPad | 768×1024 | Single-column, form above preview | ✅ Pass |
| Mobile | iPhone 12 | 375×667 | Single-column, all controls accessible | ✅ Pass |

### Browsers Tested

| Browser | Version | OS | Status |
| --- | --- | --- | --- |
| Chrome | Latest | Windows 10/11 | ✅ Pass |
| Firefox | Latest | Windows 10/11 | ✅ Pass |
| Edge | Latest | Windows 10/11 | ✅ Pass |
| Safari | Latest | macOS | ✅ Pass |

### Known Bugs & Fixes

| Bug | Symptom | Fix | Status |
| --- | --- | --- | --- |
| Unnecessary card page | Separate card.html confused users | Deleted card.html, card-page.js, card-page.css entirely | ✅ Fixed |
| LinkedIn link outdated | LinkedIn URL shown but unused by students | Removed LinkedIn (kept: Facebook, Instagram, TikTok, GitHub) | ✅ Fixed |
| Social links unreadable | Long URLs cut off with ellipsis | Changed to `line-clamp: 2`, `word-break: break-word`, font 0.56rem | ✅ Fixed |
| Delete buttons always visible | Delete button shown even with no upload | Added `hidden` class by default; shown only after file upload | ✅ Fixed |
| Inconsistent button styles | Mix of sizes and hover states | Added unified `.btn` class: 44px height, consistent padding and hover | ✅ Fixed |
| Wrong scroll on step change | After clicking Next, page lands at bottom of Step 2 | Added `requestAnimationFrame(() => step2.scrollIntoView({ behavior: "smooth" }))` | ✅ Fixed |

---

## Deployment

### GitHub Pages

1. Create a public GitHub repository
2. Push your code:

   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/business-card-generator.git
   git push -u origin main
   ```

3. Go to **Settings → Pages**, set source to `main` branch, click **Save**
4. Your site will be live at `https://YOUR_USERNAME.github.io/business-card-generator/`

### Run Locally

No build tools needed. Open `index.html` directly in a browser. For auto-reload during development, use the **Live Server** extension in VS Code.

**Required files:**

```text
index.html
script.js
assets/css/style.css
assets/images/card-background1.png … card-background44.png
```

---

## Version History

| Version | Date | Notes |
| --- | --- | --- |
| v1.0 | May 2026 | Initial release — two-step workflow, 44 backgrounds, PDF export, split typography controls |

---

*L5 Diploma Web Application Development — 2026*
*© Anaszázia Karalyos-Kecskés*
#   c a r d - m a k e r  
 