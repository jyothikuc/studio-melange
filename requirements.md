# 🏛️ Architecture Firm Static Website — Requirements

## 📄 Overview
This project is a **static website** for an **architecture firm**, designed to showcase projects, design philosophy, and contact information in an elegant, modern layout.  

The website emphasizes:
- **Visual storytelling**
- **Smooth navigation**
- **Minimal, responsive design**  
using a **Sky Blue** and **Pearl White** color palette.

---

## 🎯 Core Objectives
- Build a **visually immersive landing page** with **horizontal looping scroll**.
- Provide **intuitive navigation** across devices.
- Present the firm’s **projects**, **philosophy**, and **contact information** clearly.
- Ensure **responsive design** across all screen sizes (desktop, tablet, mobile).

---

## 🧭 Site Structure

### 1. 🏠 Landing Page
**Scroll Behavior:**  
Horizontal scrolling in an **infinite loop** — when the user reaches the end, it automatically continues from the beginning.

**Layout & Features:**
- Full-screen, horizontally scrollable sections.
- Each section highlights the firm’s work or design ethos.
- Smooth transitions between sections.
- Optional **auto-scroll on idle** or **parallax effects**.

**Navigation:**
- Fixed navigation bar centered at the **bottom of the screen** with buttons:
- Smooth scrolling and transition animations on click.

---

### 2. 🏗️ Projects Page
**Scroll Behavior:** Standard vertical scrolling.  

**Categorization:**
Tabs or filters for:
- Architecture  
- Interiors  
- Retail  
- (Future categories can be added easily)

**Layout:**
- **Grid or masonry** gallery layout.
- Each project card includes:
- Thumbnail image  
- Project name  
- Short description  
- Optional details: `location`, `year`, `type`
- Clicking a project opens a **lightbox** or dedicated **project details modal/page**.

---

### 3. 🧠 About Us (Philosophy)
**Scroll Behavior:** Vertical.  

**Sections:**
- Firm overview & design philosophy.
- Team or founders’ introduction.
- Optional visual timeline or milestones.

**Design Style:**
- Text over subtle architectural imagery or clean white backgrounds.
- Balanced whitespace for readability.

---

### 4. ✉️ Contact Us
**Scroll Behavior:** Vertical.  

**Content:**
- Contact form with:
- Office address, email, and phone number.
- Optional embedded Google Map for location reference.

**Footer:**
- Social media links  
- Copyright  
- “Back to Top” navigation

## 📡 External Interface (Headless CMS Integration)

To allow **easy data updates without redeploying the site**, the website should support integration with an **external, secure, and free content management interface** (available in the market).

### Requirements:
- Must allow **adding or updating content** such as:
- Project **images**
- Project **title**
- Project **subtitle**
- Project **description**
- Should provide **public or token-secured REST or GraphQL APIs** that the site can fetch from.
- Should support **CORS** for frontend access.
- Data will be fetched and rendered dynamically on the **Projects** page and other relevant sections.

### Recommended CMS Options (Free & Secure):
- [🧱 Strapi Cloud (Free Tier)](https://strapi.io/)
- [🧩 Sanity.io](https://www.sanity.io/)
- [📦 Contentful (Free Community Plan)](https://www.contentful.com/)
- [⚡ Hygraph (GraphCMS)](https://hygraph.com/)
- [📘 Firebase Firestore](https://firebase.google.com/) *(for lightweight JSON-based data storage)*
---

## 🎨 Design & Branding

| Element | Specification |
|----------|----------------|
| **Primary Colors** | Sky Blue `#87CEEB` <br> Pearl White `#F8F9FA` |
| **Typography** | Sans-serif family — e.g. `Poppins`, `Lato`, or `Open Sans` |
| **Font Sizes** | Responsive scaling — `1rem` base, larger for headings |
| **Imagery** | High-quality visuals consistent in lighting and tone |
| **Icons** | Minimal outline icons (preferably `Lucide` or `Feather` icons) |

---

## 📱 Responsiveness
The entire site must adapt seamlessly to all devices.

**Desktop:**
- Full-width layouts.
- Bottom-centered navigation for landing page.

**Tablet:**
- Adjust grid and text for mid-sized screens.

**Mobile:**
- Stack sections vertically.
- Enable horizontal **swipe gestures** for landing page scroll.
- Simplified navigation bar or hamburger menu.

---

## ⚙️ Technical Requirements

| Feature | Details |
|----------|----------|
| **Type** | Static website built with `Next.js` |
| **Hosting** | Compatible with `Vercel` |
| **Animations** | Lightweight transitions via CSS or JS (`Framer Motion`, `GSAP`) |
| **Performance** | Image optimization, lazy loading, and caching |
| **Accessibility** | Proper alt tags, ARIA roles, and contrast compliance |
| **SEO** | Meta titles, descriptions, and clean URL structure |

**Performance Target:**  
- Lighthouse score ≥ **90** (Performance, Accessibility, SEO)

---