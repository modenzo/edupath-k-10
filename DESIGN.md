# Design Brief

## Aesthetic Direction
Premium educational platform combining glassmorphism aesthetics with modern tech polish. Bold, vibrant accents (electric purple, cyan) balanced against sophisticated dark backgrounds. Designed for extended study sessions; dark mode is primary. Every interactive element signals intentionality through smooth state transitions.

## Purpose & Tone
K-10 education platform (K–Matric). Tone: professional yet inspiring, aspirational yet accessible. Visual language communicates premium quality without elitism. Glassmorphism signals transparency and openness in learning.

## Differentiation
Glassmorphism cards with gradient borders and glow-on-hover effects. Gradient-text CTAs. Animated entrance sequences. Dark mode optimized for readability and focus. Signature: semi-transparent cards with backdrop blur layered over gradient backgrounds.

## Color Palette

| Token             | OKLCH Value        | Light Use                          | Dark Use                          |
| :---------------- | :----------------- | :--------------------------------- | :-------------------------------- |
| **Primary**       | 0.62 0.28 283      | Electric purple, CTAs             | Vibrant purple, accents           |
| **Secondary**     | 0.45 0.2 270       | Deep indigo, supporting elements  | Lighter indigo, strong contrast   |
| **Accent**        | 0.65 0.25 200      | Bright cyan, highlights           | Cyan-glow, interactive states     |
| **Background**    | 0.98 0 / 0.12 0 0  | Off-white (light)                 | Deep navy (dark)                  |
| **Card**          | 0.99 0 / 0.16 0.01 280 | Clean white | Subtle tinted glass  |
| **Foreground**    | 0.12 / 0.95 0 0    | Dark text (light)                 | Cream text (dark)                 |
| **Muted**         | 0.92 / 0.25 0.01 280 | Light grey background | Dark slate       |
| **Border**        | 0.88 / 0.22 0.01 280 | Subtle divisions      | Low-opacity purple  |
| **Destructive**   | 0.55 0.25 28       | Red-orange warning states         | Bright red warnings               |

## Typography

| Layer      | Font            | Weight | Size       | Tracking | Use                                    |
| :--------- | :-------------- | :----: | :--------- | :------- | :------------------------------------- |
| **Display** | Space Grotesk  | 700    | 2rem–4rem  | tight    | Page titles, hero headlines            |
| **Heading** | Space Grotesk  | 600    | 1.5rem–2rem| normal   | Section headers, card titles           |
| **Body**   | Inter           | 400    | 1rem–1.125rem | normal | Body text, descriptions, metadata     |
| **Label**  | Inter           | 500    | 0.875rem   | 0.05em   | Form labels, badges, buttons           |
| **Mono**   | Geist Mono      | 400    | 0.875rem   | 0        | Code blocks, technical tokens         |

## Structural Zones

| Zone     | Treatment                                         | Background                | Border                  |
| :------- | :------------------------------------------------ | :------------------------ | :---------------------- |
| Header   | Glass effect, sticky, light backdrop blur         | `glass-dark` (dark mode)  | `border-b border-white/20` |
| Hero     | Gradient background, layered glass cards          | Gradient background       | No border               |
| Section  | Alternating: card (bg-card) & muted (bg-muted/30) | Varies per section        | No border               |
| Footer   | Glass footer, mirror of header                    | `glass-dark` (dark mode)  | `border-t border-white/20` |

## Component Patterns

- **Cards**: `.card-glass` — semi-transparent glass background, backdrop blur, gentle border, rounded-2xl
- **Buttons**: Gradient background (primary), smooth hover scale (105%), glow shadow on hover
- **Links**: Gradient text (`gradient-text`), underline on hover, smooth transition
- **Inputs**: Low-contrast border, subtle focus ring (primary color), glass-friendly
- **Badges**: Small rounded pill, muted background, uppercase label

## Motion & Animation

| Animation    | Duration | Easing                    | Trigger                              |
| :----------- | :------- | :------------------------ | :----------------------------------- |
| Fade-in      | 0.4s     | ease-out                  | Page load, section entry             |
| Slide-up     | 0.5s     | ease-out                  | Card reveal, lazy-load               |
| Slide-in     | 0.4s     | ease-out                  | Element reveal, list items           |
| Float        | 3s loop  | ease-in-out infinite      | Floating decoration elements         |
| Hover scale  | 0.2s     | cubic-bezier(0.4,0,0.2,1) | Button/card hover                    |
| Pulse-glow   | 2s loop  | ease-in-out infinite      | Active states, CTAs                  |

## Constraints & Guardrails

- **No garish gradients**: Reserve gradients for CTAs, hero sections, and accent text only
- **Glass opacity**: Semi-transparent cards maintain readability; minimum 85% foreground contrast
- **Dark mode primary**: 70% of designs optimize for dark mode; light mode available but understated
- **Motion choreography**: Framer Motion stagger delays (0.1s increments) for smooth orchestration
- **No rainbow**: Maximum 5 colors in active use (primary, secondary, accent, destructive, success)

## Signature Detail
Glassmorphism cards with 1px gradient borders and glow-on-hover effect (shadow-purple-500/20). CTA buttons feature animated gradient backgrounds. Page transitions fade-in with slide-up cascade. Every interaction signals intentionality through smooth, purposeful motion.
