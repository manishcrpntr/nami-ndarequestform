# Design Guidelines: NDA Request Page

## Design Approach

**Selected Approach:** Material Design System (Utility-Focused)
- Single-purpose interaction page requiring clarity and simplicity
- Material UI component library specified by user
- Focus on minimal, centered card layout with subtle animations
- Clean, distraction-free experience

## Core Design Elements

### Typography
- **Primary Heading:** Material UI Typography variant "h5" (24px), medium weight for the NDA request question
- **Button Text:** Material UI Button component default (14px), medium weight, uppercase letter-spacing
- **Success Message:** Material UI Typography variant "h6" (20px), regular weight for thank you confirmation
- **Line Height:** 1.5 for readability
- **Text Alignment:** Center-aligned for all text elements

### Layout System

**Spacing Primitives:** Use Material UI spacing units (8px base)
- Primary spacing: `spacing(2)`, `spacing(3)`, `spacing(4)`, `spacing(6)`
- Card padding: `spacing(4)` to `spacing(6)` (32-48px)
- Element gaps: `spacing(3)` (24px) between text and button

**Container Structure:**
- Centered card layout with `max-width: 600px`
- Full viewport height centering using flexbox
- Card elevation: 3 (subtle shadow for depth)
- Border radius: 8px for card corners

### Component Library

**Core Components:**
1. **Container Card**
   - Material UI Card component
   - Centered horizontally and vertically on page
   - Subtle drop shadow (elevation 3)
   - Padding: 48px on desktop, 32px on mobile
   - Background: Use Nami Theme surface color

2. **Typography Components**
   - Question text with `{Opportunity}` placeholder styled distinctly (bold or colored)
   - Thank you message (hidden initially)
   
3. **Primary Button**
   - Material UI contained variant button
   - Full width on mobile, auto width on desktop (centered)
   - Height: 48px (comfortable touch target)
   - Nami Theme primary color
   - Rounded corners (4px)
   - Disabled state after first click (permanent)

4. **State Management Display**
   - Initial state: Question text + button visible
   - Success state: Thank you message visible
   - No transition back to initial state

### Animations

**Transition Specifications:**
- **Fade Out (Initial Content):** 
  - Duration: 400ms
  - Easing: Material UI's standard easing
  - Opacity: 1 to 0
  - Transform: Subtle translate up (8px)

- **Fade In (Success Message):**
  - Duration: 500ms
  - Easing: Material UI's standard easing
  - Opacity: 0 to 1
  - Delay: 200ms after fade out begins
  - Transform: Subtle translate down (8px) to neutral

**Animation Trigger:** Single button click only, no repeat

### Responsive Behavior

**Desktop (>960px):**
- Card width: 600px fixed
- Padding: 48px
- Button: Auto width, centered

**Tablet (600-960px):**
- Card width: 80% of viewport
- Padding: 40px
- Button: Auto width, centered

**Mobile (<600px):**
- Card width: 90% of viewport
- Padding: 32px
- Button: Full width

### Accessibility

- Button maintains focus ring using Material UI default states
- Semantic HTML with proper heading hierarchy
- ARIA labels for state transitions
- Sufficient color contrast (Material UI ensures WCAG AA compliance)
- Disabled button state clearly communicated visually

### Visual Hierarchy

1. **Primary Focus:** Question text with business name placeholder
2. **Secondary Action:** Request button (prominent but not overwhelming)
3. **Success Confirmation:** Thank you message (same visual weight as question)

### Design Constraints

- No navigation elements
- No footer or header
- Single card on clean background
- No additional interactive elements
- No ability to reset or re-trigger initial state
- Minimal color usage beyond Nami Theme palette