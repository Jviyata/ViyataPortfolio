# UX Designer Portfolio - Design Guidelines

## Design Approach
**Hybrid Approach**: Drawing inspiration from **Dribbble portfolios** and **Linear's typography** while implementing custom star-themed elements. This portfolio demands visual distinction with professional restraint - creative without overwhelming the showcased work.

## Typography System
- **Headings**: Inter or SF Pro Display (700-800 weight)
- **Body**: Inter (400-500 weight)
- **Accent/Numbers**: Space Grotesk for project metrics
- **Sizes**: Hero: 4xl-6xl, Section Headers: 3xl-4xl, Project Titles: xl-2xl, Body: base-lg

## Layout & Spacing System
**Tailwind Units**: Primarily use 4, 6, 8, 12, 16, 20, 24, 32 for consistent rhythm
- Section padding: py-20 to py-32 (desktop), py-12 to py-16 (mobile)
- Card padding: p-6 to p-8
- Grid gaps: gap-6 to gap-8
- Container: max-w-7xl with px-6

## Core Layout Structure

**Hero Section** (80vh):
- Large portrait/work-in-action hero image with subtle star particle overlay
- Name and tagline overlay with blurred background buttons ("View Work", "Contact")
- Floating star accents (CSS/SVG) in corners

**Featured Projects Showcase**:
- Masonry grid layout (2 columns desktop, 1 mobile)
- Each project card: large preview image, title, role, tech tags, gradient border accent
- Alternating blue-cyan and gold gradient glows on hover
- Stagger animation on scroll reveal

**About/Skills Section**:
- Split layout: Left (portrait + bio), Right (skills constellation diagram)
- Skills displayed as connected nodes with star icons, categories color-coded

**Case Studies** (3-4 featured):
- Full-width alternating layouts (image left/right)
- Music Emotion Research: Blue-cyan gradient background treatment
- Resume project: Black-gold gradient treatment
- Each includes: problem, solution, impact metrics in cards

**Contact Section**:
- Centered layout with contact form and social links
- Star trail animation connecting form fields
- Subtle gradient background

## Component Library

**Navigation**:
- Fixed transparent navbar, blurs on scroll
- Logo left, links right, hamburger mobile
- Active state: gold underline accent

**Project Cards**:
- Aspect ratio 16:9 or 4:3 for thumbnails
- Glass-morphism effect (backdrop-blur)
- Gradient border (1px, animated rotation on hover)
- Tag pills with semi-transparent backgrounds

**Buttons**:
- Primary: Gradient background (blue-cyan or gold), white text
- Secondary: Transparent with gradient border
- Blur background when overlaying images

**Data Displays**:
- Metric cards: Large number, label, subtle icon
- Timeline component for project progression
- Tag system for technologies/skills

## Animation Strategy

**Framer Motion Implementations**:
- **Scroll-driven reveals**: Fade-up with slight scale (0.95 to 1) for sections
- **Stagger children**: Project grid items appear sequentially (0.1s delay)
- **Parallax**: Hero image subtle vertical movement
- **Star particles**: Slow floating animation (CSS keyframes)
- **Gradient shifts**: Smooth color transitions on hover states
- **Page transitions**: Smooth fade between sections

**Performance**: Limit simultaneous animations, use `will-change` sparingly, disable on mobile if needed

## Images

**Hero Image**: 
- Full-width portrait or environmental shot of designer at work
- Composition: Subject positioned right/left third for text overlay space
- Treatment: Slight vignette, star overlay graphic layer

**Project Thumbnails** (6-8 images):
- High-quality mockups or final designs
- Consistent aspect ratios within each project
- Music Emotion Research: Interface screenshots, data visualizations
- Resume project: Before/after designs, typography details

**About Section**:
- Professional portrait (headshot or casual workspace shot)
- Authentic, well-lit, aligns with brand personality

## Special Elements

**Star Theme Integration**:
- SVG star particles (12-20px) scattered throughout with CSS animations
- Constellation connecting lines between skill nodes
- Shooting star accent on scroll milestones
- Subtle star-shaped gradient blurs as background accents

**Gradient Specifications**:
- Blue-cyan: From #3B82F6 to #06B6D4 (45° angle)
- Black-gold: From #000000 to #F59E0B (135° angle)
- Applied to: borders, text highlights, button backgrounds, section dividers

**Grid System**: 12-column base, project grid uses 6-column spans with gaps, responsive breakpoints at md and lg