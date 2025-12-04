# StudyNest Design Guidelines

## Design Approach
**Reference-Based Approach**: Drawing inspiration from modern productivity apps like Notion, Linear, and modern study platforms with emphasis on glassmorphism aesthetics and premium feel.

## Core Design Principles
1. **Glassmorphism First**: Frosted glass effects with backdrop blur, transparency, and subtle borders
2. **Light & Premium**: Bright, airy interface with soft gradients and gentle shadows
3. **Smooth & Fluid**: Every interaction should feel buttery smooth with transitions
4. **Content-Rich**: No empty spaces - every section should feel purposeful and complete

## Typography
- **Primary Font**: 'Poppins' (Google Fonts) - modern, friendly, professional
- **Hierarchy**:
  - Hero: 3xl to 5xl, font-bold (48-56px)
  - Section Headers: 2xl to 3xl, font-semibold (30-36px)
  - Card Titles: lg to xl, font-medium (18-24px)
  - Body: base, font-normal (16px)
  - Small/Meta: sm, font-light (14px)

## Layout System
- **Spacing Units**: Use Tailwind units of 4, 6, 8, 12, 16, 20, 24 (p-4, gap-6, mt-8, etc.)
- **Container**: max-w-7xl with px-4 to px-8 responsive padding
- **Grid Layouts**: 2-3 columns on desktop, single column on mobile
- **Section Padding**: py-12 on mobile, py-20 on desktop

## Component Library

### Navigation
- **Top Navbar**: Horizontal with logo left, links center/right, auth buttons right
- **Logo**: Text-based "StudyNest" with modern styling (gradient text or simple bold)
- **Nav Links**: Smooth underline on hover, active state indicator
- **Mobile**: Hamburger menu with slide-in drawer

### Cards (Dashboard, Tools)
- **Style**: Glassmorphism with backdrop-blur-lg, bg-white/20, rounded-2xl
- **Border**: 1px border-white/30 for definition
- **Shadow**: Soft drop shadow (shadow-xl)
- **Padding**: p-6 to p-8
- **Hover**: Transform scale-105, increase shadow, smooth transition-all duration-300
- **Icons**: Use Heroicons via CDN, size-8 to size-12, placed top or left

### Buttons
- **Primary CTA**: Gradient background (purple/blue/pink tones), rounded-full, px-8 py-3, font-semibold
- **Buttons on Images**: backdrop-blur-md bg-white/30 border-white/50
- **Hover**: No custom hover for blurred buttons (system handles it)
- **Ghost Buttons**: Transparent with border, hover fills with subtle background

### Forms (Login, Register, Contact, Notes)
- **Input Fields**: backdrop-blur-md bg-white/10, rounded-xl, border border-white/30, px-4 py-3
- **Focus State**: border-purple-400, outline-none, ring-2 ring-purple-300
- **Labels**: text-sm font-medium, mb-2
- **Spacing**: gap-4 between fields

### Hero Section (Home Page)
- **Layout**: Full viewport height (min-h-screen), centered content
- **Background**: Soft gradient (purple → pink → blue) with abstract shapes/blobs
- **Image**: Modern abstract illustration or 3D elements showcasing study/productivity theme
- **Headline**: Large, bold, gradient text
- **CTA**: Prominent button below headline with shadow-2xl

### Dashboard Cards Grid
- **Layout**: grid-cols-1 md:grid-cols-2 lg:grid-cols-4, gap-6
- **Cards**: "My Notes", "Summarizer", "To-Do Tasks", "Study Timer"
- **Content**: Icon top, title, brief description, count/metric if applicable

## Images
- **Hero Image**: Yes - place abstract/modern productivity illustration on right side of hero or as background element
- **Dashboard Icons**: Use icon library (Heroicons), not images
- **Tool Cards**: Icons only
- **No photography** - keep it modern with illustrations/icons/gradients

## Animations
**Use sparingly but effectively:**
- Page transitions: Slide/fade between pages (300-500ms)
- Card hover: Scale transform (scale-105)
- Button hover: Subtle lift with shadow
- Form focus: Ring animation
- **Avoid**: Excessive parallax, continuous animations, distracting movements

## Page-Specific Guidelines

### Home Page
- Full-height hero with gradient background
- 3-4 feature highlight sections below hero
- Each section: icon + title + description in glassmorphism cards
- Final CTA section before footer

### Dashboard
- Welcome message with user name
- 4-card grid as main content
- Each card clickable/interactive
- Quick stats or recent activity section

### Notes Page
- Split layout: Editor on left (60%), saved notes list on right (40%)
- Editor: Large textarea with glassmorphism style
- Save button prominent
- Notes list: Scrollable with individual note cards

### Tools Page
- 3 main tool sections in cards
- Summarizer: Textarea input + button + output area
- Task Tracker: Add task form + list with checkboxes
- Quote Generator: Display area + "New Quote" button

### Contact Page
- Centered form (max-w-2xl)
- 3 fields stacked with generous spacing
- Decorative elements around form (abstract shapes)
- Footer with "Made with ❤️ by StudyNest"

### Login/Register
- Centered card on gradient background
- Form fields with icon prefixes
- Toggle link between login/register
- Error messages in red below fields

## Responsiveness
- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Stack columns on mobile, expand on desktop
- Reduce padding/font sizes on small screens
- Hamburger menu below md breakpoint