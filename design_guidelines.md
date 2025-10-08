# Design Guidelines: 성북구 대학생 미용실 예약 서비스

## Design Approach: Hybrid (Material Design + Korean Booking Platform Aesthetics)

**Justification**: Booking services require clarity and trust. Material Design provides excellent form patterns, while modern Korean service platforms (Naver Booking, Kakao Hairshop) inform the visual language for local user familiarity.

**Key Principles**:
- Clean, trustworthy interface for student users
- Form-first design with clear visual hierarchy
- Mobile-responsive (students primarily use mobile)
- Accessible and straightforward navigation

---

## Core Design Elements

### A. Color Palette

**Light Mode** (Primary):
- Primary: 220 90% 56% (Trust blue - booking actions)
- Secondary: 280 60% 60% (Soft purple - accents)
- Background: 0 0% 98%
- Surface: 0 0% 100%
- Text: 220 20% 20%
- Border: 220 20% 85%

**Dark Mode**:
- Primary: 220 85% 65%
- Secondary: 280 55% 70%
- Background: 220 15% 10%
- Surface: 220 15% 15%
- Text: 220 10% 95%
- Border: 220 15% 25%

### B. Typography

**Font Families**:
- Primary: 'Pretendard Variable', sans-serif (Korean optimization)
- Monospace: 'JetBrains Mono', monospace (admin tables)

**Scale**:
- Hero: text-5xl to text-6xl, font-bold
- Section Headers: text-3xl to text-4xl, font-semibold
- Form Labels: text-sm, font-medium, text-gray-700 dark:text-gray-300
- Body: text-base, font-normal
- Small Print: text-xs to text-sm

### C. Layout System

**Spacing Units**: Use Tailwind units of 3, 4, 6, 8, 12, 16
- Form field spacing: space-y-6
- Section padding: py-12 md:py-16
- Container margins: px-4 md:px-6 lg:px-8
- Component gaps: gap-4 to gap-8

**Grid Structure**:
- Landing page: Single column max-w-4xl mx-auto
- Form sections: Two-column on desktop (lg:grid-cols-2), single on mobile
- Admin dashboard: Full-width table with max-w-7xl

### D. Component Library

**Navigation**:
- Sticky header with logo and admin login link
- Mobile hamburger menu (if needed)
- Transparent header over hero, solid on scroll

**Landing Page Hero**:
- Full-width hero section (h-[500px] md:h-[600px])
- Background: Gradient overlay on beauty salon image
- Centered headline + subheadline + CTA button
- Smooth scroll to booking form

**Form Components**:

*예약 정보 Section*:
- White card with shadow (bg-white dark:bg-gray-800, shadow-lg, rounded-xl)
- Date picker: Calendar input with clear visual
- Time slots: Radio button grid (9:00-20:00, 30min intervals)
- Text inputs: Outlined style with floating labels
- All fields required with validation indicators

*요구사항 Section*:
- Matching card design to 예약 정보
- Combo boxes (Select elements): Custom styled dropdowns
  - 위치: Seongbuk-gu dong list
  - 가격: Price ranges
  - 미용사 성별: Gender options
  - 미용사 연령대: Age ranges
- Text area: Multi-line for 기타 요청사항
- Image upload: Drag-and-drop zone with preview

*Submit Button*:
- Primary color, full-width on mobile
- Large click target: py-4 px-8, text-lg
- Loading state with spinner
- Success feedback animation

**Admin Dashboard**:
- Login card: Centered, max-w-md, shadow-2xl
- Data table: Striped rows, hover states, responsive scroll
- Real-time indicator: Live badge showing connection status
- Action buttons: Edit/Delete with confirmation modals
- Export functionality: Download CSV button

### E. Animations

**Minimal Approach**:
- Form field focus: Border color transition (duration-200)
- Button hover: Subtle scale (scale-105, duration-150)
- Page transitions: Fade-in (opacity, duration-300)
- Success submission: Checkmark animation (duration-500)
- NO scroll-triggered animations
- NO complex parallax effects

---

## Images

**Hero Section**:
- Large hero background image (1920x1080)
- Image type: Modern beauty salon interior or stylish haircut in progress
- Overlay: Dark gradient (from-black/60 to-transparent)
- Position: Center-center, cover

**Form Section Icons** (Optional visual enhancement):
- Small icons next to form labels (24x24px)
- Use Heroicons library via CDN
- Examples: CalendarIcon, ClockIcon, UserIcon, ScissorsIcon

**No Other Images Required**: Form-focused design relies on clean UI, not imagery

---

## Layout-Specific Guidelines

**Landing Page Structure**:
1. Hero section with headline "성북구 대학생 전용 미용실 예약" + CTA
2. Trust indicators (간단한 예약, 학생 할인, 검증된 미용실)
3. Booking form in two-card layout (예약 정보 + 요구사항)
4. Footer with contact info and admin link

**Admin Page Structure**:
- Full-screen layout
- Top bar: Logout button, real-time status
- Main content: Data table with filters
- Responsive: Horizontal scroll on mobile for table

**Form Validation**:
- Inline error messages (text-red-500, text-sm)
- Success states (border-green-500)
- Required field asterisks (text-red-400)

---

## Accessibility & UX

- All form inputs have proper labels and ARIA attributes
- Keyboard navigation fully supported
- Focus indicators clearly visible (ring-2 ring-primary)
- Error messages descriptive and helpful
- Success confirmation modal after submission
- Loading states prevent double submissions
- Dark mode toggle in header (optional but recommended)