# Kilifi Web Studio - Next.js Website

A modern, high-converting website for Kilifi Web Studio built with Next.js 15, React, TypeScript, and Tailwind CSS.

## Features Implemented

### Core Features
- **Responsive Design**: Mobile-first approach that works beautifully on all devices
- **Modern Tech Stack**: Next.js 15 with App Router, React Server Components, TypeScript
- **Beautiful UI**: Custom coastal theme with ocean blues, teals, and coral accents
- **Smooth Animations**: Floating blobs, fade-in effects, and smooth transitions
- **SEO Optimized**: Proper meta tags, semantic HTML, and fast loading times

### Enhanced Features
- **Interactive Portfolio Filter**: Filter projects by category (restaurant, salon, tourism)
- **Animated Statistics Counter**: Numbers count up when scrolled into view
- **Thank You Modal**: Personalized modal that shows user's name after form submission
- **Collapsible FAQ**: Accordion-style FAQ section with smooth animations
- **Sticky Navigation**: Navigation bar with shadow effect on scroll
- **Mobile Menu**: Responsive hamburger menu for mobile devices

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui (Radix UI primitives)
- **Icons**: Lucide React
- **Fonts**: Newsreader (headings) & Figtree (body)
- **Analytics**: Vercel Analytics

## Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm, yarn, or pnpm package manager

### Installation

1. **Clone or download the project**
   \`\`\`bash
   # If using the v0 CLI (recommended)
   npx shadcn@latest init
   
   # Or download the ZIP file from v0 and extract it
   \`\`\`

2. **Install dependencies**
   \`\`\`bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   \`\`\`

3. **Run the development server**
   \`\`\`bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   \`\`\`

4. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000)

   You should see the Kilifi Web Studio website running!

## Project Structure

\`\`\`
kilifi-web-studio/
├── app/
│   ├── layout.tsx          # Root layout with fonts and metadata
│   ├── page.tsx            # Home page (imports all sections)
│   └── globals.css         # Global styles and Tailwind config
├── components/
│   ├── ui/                 # shadcn/ui components (Button, Card, etc.)
│   ├── navbar.tsx          # Navigation bar with mobile menu
│   ├── hero.tsx            # Hero section with animated blobs
│   ├── trust-bar.tsx       # Location trust indicators
│   ├── services.tsx        # Services grid
│   ├── process.tsx         # 4-step process
│   ├── stats.tsx           # Animated statistics counter
│   ├── portfolio.tsx       # Portfolio with filtering
│   ├── testimonials.tsx    # Client testimonials
│   ├── pricing.tsx         # Pricing packages
│   ├── faq.tsx             # Collapsible FAQ
│   ├── cta-banner.tsx      # Call-to-action banner
│   ├── contact.tsx         # Contact form
│   ├── thank-you-modal.tsx # Success modal after form submission
│   └── footer.tsx          # Footer with social links
├── lib/
│   └── utils.ts            # Utility functions (cn helper)
└── public/                 # Static assets
\`\`\`

## Customization Guide

### 1. Update Contact Information

**Email Address** (components/contact.tsx):
\`\`\`tsx
<a href="mailto:queenlisa@example.com">
  queenlisa@example.com
</a>
\`\`\`

**WhatsApp Number** (components/contact.tsx):
\`\`\`tsx
<a href="https://wa.me/254700000000">
  <MessageCircle className="h-4 w-4" />
  Start Chat
</a>
\`\`\`

### 2. Update Social Media Links

Edit `components/footer.tsx`:
\`\`\`tsx
<Link href="https://github.com/yourusername" aria-label="GitHub">
<Link href="https://linkedin.com/in/yourusername" aria-label="LinkedIn">
<Link href="https://twitter.com/yourusername" aria-label="Twitter">
<Link href="https://instagram.com/yourusername" aria-label="Instagram">
\`\`\`

### 3. Customize Colors

The color scheme is defined in `app/globals.css`:
\`\`\`css
:root {
  --ocean-blue: 199 100% 36%;    /* Primary brand color */
  --sea-teal: 174 71% 51%;       /* Accent color */
  --gold-accent: 40 52% 40%;     /* Gold highlights */
  --coral: 0 86% 70%;            /* Coral accents */
  --sand: 45 56% 91%;            /* Light background */
  --cool-gray: 210 40% 96%;      /* Section backgrounds */
  --navy: 218 23% 17%;           /* Text color */
}
\`\`\`

### 4. Add Real Portfolio Projects

Edit `components/portfolio.tsx`:
\`\`\`tsx
const projects = [
  {
    id: 1,
    title: 'Your Project Name',
    description: 'Project description',
    image: '/path/to/your/image.jpg',
    tags: ['Next.js', 'TypeScript', 'Tailwind'],
    category: 'restaurant', // or 'salon', 'tourism'
  },
  // Add more projects...
]
\`\`\`

### 5. Update Testimonials

Edit `components/testimonials.tsx`:
\`\`\`tsx
const testimonials = [
  {
    name: 'Client Name',
    role: 'Business Owner, Location',
    content: 'Your testimonial text here...',
  },
  // Add more testimonials...
]
\`\`\`

## Building for Production

\`\`\`bash
npm run build
npm run start
\`\`\`

This creates an optimized production build and starts the production server.

## Deployment

### Deploy to Vercel (Recommended)

1. **Push to GitHub**
   \`\`\`bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin your-repo-url
   git push -u origin main
   \`\`\`

2. **Deploy on Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Click "Deploy"

Your site will be live in minutes with automatic HTTPS and global CDN!

### Alternative: Deploy to Netlify

1. Build the project: `npm run build`
2. Deploy the `.next` folder to Netlify
3. Configure build settings:
   - Build command: `npm run build`
   - Publish directory: `.next`

## Learning Resources

### Next.js Basics
- [Next.js Documentation](https://nextjs.org/docs) - Learn about Next.js features
- [Learn Next.js](https://nextjs.org/learn) - Interactive Next.js tutorial
- [Next.js Examples](https://github.com/vercel/next.js/tree/canary/examples) - Example projects

### React Fundamentals
- [React Documentation](https://react.dev/learn) - Official React tutorial
- [React Hooks](https://react.dev/reference/react) - Understanding useState, useEffect, etc.

### TypeScript
- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html) - TypeScript basics
- [TypeScript with React](https://react-typescript-cheatsheet.netlify.app/) - React + TypeScript guide

### Tailwind CSS
- [Tailwind Documentation](https://tailwindcss.com/docs) - Utility-first CSS framework
- [Tailwind UI Components](https://tailwindui.com/components) - Pre-built components

### Backend Integration (Next Steps)
- [Next.js API Routes](https://nextjs.org/docs/app/building-your-application/routing/route-handlers) - Creating backend endpoints
- [Server Actions](https://nextjs.org/docs/app/building-your-application/data-fetching/server-actions-and-mutations) - Form handling
- [Supabase with Next.js](https://supabase.com/docs/guides/getting-started/quickstarts/nextjs) - Database integration

## Next Steps for Backend Developer

### 1. Set Up Form Submission (Week 1)
Learn how to handle form submissions with Server Actions:

\`\`\`tsx
// app/actions.ts
'use server'

export async function submitContactForm(formData: FormData) {
  const name = formData.get('name')
  const email = formData.get('email')
  const message = formData.get('message')
  
  // Send email using Resend or SendGrid
  // Save to database using Supabase
  
  return { success: true }
}
\`\`\`

### 2. Add Database (Week 2-3)
- Sign up for [Supabase](https://supabase.com) (free tier)
- Create tables for projects, testimonials, contact submissions
- Use Supabase client to fetch/store data

### 3. Add Authentication (Week 4)
- Implement admin login for managing content
- Protect admin routes with middleware
- Create admin dashboard for content management

### 4. Email Integration (Week 5)
- Set up [Resend](https://resend.com) for transactional emails
- Send confirmation emails after form submission
- Set up email notifications for new inquiries

## Common Issues & Solutions

### Port Already in Use
\`\`\`bash
# Kill the process using port 3000
npx kill-port 3000

# Or use a different port
npm run dev -- -p 3001
\`\`\`

### Module Not Found Errors
\`\`\`bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
\`\`\`

### Build Errors
\`\`\`bash
# Check TypeScript errors
npm run build

# Fix any type errors shown in the output
\`\`\`

## Support

- **v0 Documentation**: [v0.dev/docs](https://v0.dev/docs)
- **Next.js Discord**: [nextjs.org/discord](https://nextjs.org/discord)
- **Vercel Support**: [vercel.com/help](https://vercel.com/help)

## License

This project is created for Kilifi Web Studio. Feel free to customize and use it for your business.

---

**Built with ❤️ using Next.js, React, and Tailwind CSS**
