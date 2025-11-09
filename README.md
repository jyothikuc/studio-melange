# Studio Melange - Architecture Firm Website

A modern, static website for an architecture firm built with Next.js 14, TypeScript, Tailwind CSS, and integrated with Strapi CMS for content management.

## ✨ Features

- **Horizontal Looping Scroll**: Immersive landing page with infinite horizontal scroll
- **Strapi CMS Integration**: Headless CMS for easy content management
- **Responsive Design**: Mobile-first approach with swipe gestures for mobile devices
- **Modern UI**: Sky Blue (#87CEEB) and Pearl White (#F8F9FA) color palette
- **Project Gallery**: Filterable project gallery with lightbox modals
- **Bottom Navigation**: Fixed bottom navigation for landing page
- **Smooth Animations**: Framer Motion for fluid transitions
- **Accessibility**: ARIA labels, keyboard navigation, and semantic HTML
- **Performance Optimized**: Static site generation for fast loading
- **TypeScript**: Full type safety throughout the application

## 🎨 Design Features

- **Typography**: Poppins font family
- **Icons**: Lucide React icons
- **Color Scheme**: Sky Blue and Pearl White as specified
- **Animations**: Lightweight transitions via Framer Motion

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm
- (Optional) Strapi CMS instance for content management

### Installation

1. Install dependencies:
```bash
npm install
```

2. (Optional) Set up Strapi CMS - see [STRAPI_SETUP.md](./STRAPI_SETUP.md) for detailed instructions

3. Create `.env.local` file (if using Strapi):
```env
NEXT_PUBLIC_STRAPI_URL=http://localhost:1337
NEXT_PUBLIC_STRAPI_API_TOKEN=
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Building for Production

To create a static export:

```bash
npm run build
```

This will generate an `out` directory with all static files ready for deployment.

## 📁 Project Structure

```
├── app/
│   ├── about/
│   │   └── page.tsx          # About/Philosophy page
│   ├── contact/
│   │   └── page.tsx          # Contact page with form
│   ├── projects/
│   │   └── page.tsx          # Projects gallery with filters
│   ├── globals.css           # Global styles with Poppins font
│   ├── layout.tsx            # Root layout
│   └── page.tsx              # Landing page with horizontal scroll
├── components/
│   ├── BottomNavigation.tsx  # Bottom navigation for landing page
│   ├── Footer.tsx            # Footer with social links
│   ├── Navigation.tsx        # Top navigation for other pages
│   └── ProjectModal.tsx     # Lightbox modal for project details
├── lib/
│   └── strapi.ts            # Strapi CMS integration utilities
├── next.config.js            # Next.js configuration (static export)
├── package.json              # Dependencies
├── tailwind.config.ts        # Tailwind CSS configuration
└── STRAPI_SETUP.md          # Strapi CMS setup guide
```

## 🎯 Pages Overview

### Landing Page (`/`)
- **Horizontal looping scroll** with 4 sections
- **Bottom-centered navigation** with smooth transitions
- **Navigation dots** and arrow controls
- **Mobile swipe gestures** for navigation
- **Auto-looping** when reaching the end

### Projects Page (`/projects`)
- **Category filters**: Architecture, Interiors, Retail
- **Grid layout** with project cards
- **Lightbox modal** for project details
- **Strapi CMS integration** for dynamic content
- **Loading states** and error handling

### About Page (`/about`)
- **Design philosophy** section
- **Core values** grid
- **Team introduction**
- **Timeline/milestones** section

### Contact Page (`/contact`)
- **Contact form** with validation
- **Contact information** display
- **Google Maps placeholder** (ready for integration)
- **Form submission** handling

## 🔌 Strapi CMS Integration

The website is configured to work with Strapi CMS for content management. See [STRAPI_SETUP.md](./STRAPI_SETUP.md) for:
- Strapi installation and setup
- Content type configuration
- API permissions
- CORS configuration
- Production deployment

**Note**: The app includes mock data that will be used if Strapi is not configured, so you can develop without a CMS initially.

## 🎨 Customization

### Colors
Update colors in `tailwind.config.ts`:
- Sky Blue: `#87CEEB`
- Pearl White: `#F8F9FA`

### Content
- Update company information in Footer and Contact components
- Replace placeholder images with actual project photos
- Modify landing page sections in `app/page.tsx`
- Customize project categories in `app/projects/page.tsx`

### Strapi Content Types
The app expects a `Project` content type with:
- `title` (Text)
- `subtitle` (Text)
- `description` (Long text)
- `category` (Enumeration: Architecture, Interiors, Retail)
- `location` (Text, optional)
- `year` (Text, optional)
- `type` (Text, optional)
- `images` (Media, multiple, optional)

## 📱 Responsive Design

- **Desktop**: Full-width layouts, bottom navigation for landing page
- **Tablet**: Adjusted grid layouts, optimized spacing
- **Mobile**: Stacked sections, swipe gestures, hamburger menu

## ♿ Accessibility

- Semantic HTML structure
- ARIA labels and roles
- Keyboard navigation support
- Focus indicators
- Alt text placeholders for images
- Proper heading hierarchy

## 🚀 Deployment

This static site can be deployed to:

- **Vercel** (recommended for Next.js) - Automatic deployments
- **Netlify** - Easy static hosting
- **GitHub Pages** - Free hosting for public repos
- **AWS S3 + CloudFront** - Scalable cloud hosting
- Any static hosting provider

### Vercel Deployment

1. Push your code to GitHub
2. Import project in Vercel
3. Add environment variables (if using Strapi)
4. Deploy!

## 🔧 Environment Variables

Create a `.env.local` file:

```env
# Strapi CMS Configuration
NEXT_PUBLIC_STRAPI_URL=http://localhost:1337
NEXT_PUBLIC_STRAPI_API_TOKEN=your-token-here
```

## 📊 Performance

The site is optimized for:
- Static site generation
- Image optimization (ready for Next.js Image component)
- Lazy loading
- Minimal JavaScript bundle
- Lighthouse score target: ≥ 90

## 🛠️ Tech Stack

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS
- **Framer Motion** - Animation library
- **Lucide React** - Icon library
- **Axios** - HTTP client for Strapi
- **Strapi** - Headless CMS (optional)

## 📝 License

This project is open source and available for use.

## 🤝 Contributing

Feel free to submit issues and enhancement requests!
