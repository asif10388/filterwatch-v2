# Design System Strategy: The Focused Monolith

## 1. Overview & Creative North Star

The Creative North Star for this design system is **"The Silent Gallery."**

In a world of noisy notifications and cluttered dashboards, this system functions as a high-end, digital sanctuary for deep learning. We move away from the "app-like" density of traditional SaaS and toward a "Museum-Grade Editorial" experience.

To achieve this, we break the "template" look by utilizing **intentional asymmetry** and **tonal depth**. Rather than boxing content into rigid grids, we use the generous `spacing-16` (5.5rem) and `spacing-24` (8.5rem) scales to let elements breathe. We prioritize a "Nested Monolith" structure where content is layered rather than partitioned, creating a sense of calm, singular focus.

---

## 2. Colors & Surface Logic

Our palette is rooted in the deep shadows of `surface` (#0b1326). It is designed to recede, allowing the user’s cognitive load to drop.

### The "No-Line" Rule

**Explicit Instruction:** Designers are prohibited from using 1px solid borders for sectioning or containment. Boundaries must be defined solely through background color shifts. To separate a sidebar from a main feed, use `surface-container-low` against a `surface` background. If you feel the need for a line, you haven't used your spacing scale correctly.

### Surface Hierarchy & Nesting

Instead of a flat grid, treat the UI as stacked sheets of fine, semi-transparent material.

- **Base Layer:** `surface` (#0b1326) – The infinite void.
- **Sectioning:** `surface-container-low` (#131b2e) – Subtle grouping.
- **Interactive Cards:** `surface-container-highest` (#2d3449) – High importance elements that need to "pop."

### The "Glass & Gradient" Rule

To elevate the primary indigo (#c0c1ff) from a flat digital color to a premium signature:

- Use **Glassmorphism** for floating headers or navigation bars. Use `surface-container-lowest` at 70% opacity with a `backdrop-blur` of 20px.
- **Signature CTAs:** Apply a subtle linear gradient to `primary` buttons, transitioning from `primary` (#c0c1ff) to `primary_container` (#8083ff) at a 135-degree angle. This adds "soul" and a sense of physical light.

---

## 3. Typography: The Editorial Voice

We use **Inter** not as a utility font, but as an authoritative editorial tool.

- **Display Scale (`display-lg` 3.5rem):** Reserved for "Deep Work" states. Use with `primary` color and `tracking-tighter` to create a bold, modern impact.
- **Headline Scale (`headline-md` 1.75rem):** Use for course titles and module headers. These should always have generous `margin-bottom` (using `spacing-8` or `10`) to signal the start of a new thought.
- **Body Scale (`body-lg` 1rem):** The workhorse. We prioritize legibility by using a slightly increased line-height (1.6) to ensure the "distraction-free" promise is kept during long reading sessions.
- **Label Scale (`label-sm` 0.6875rem):** Use `on_surface_variant` (#c7c4d7) with `uppercase` styling and `letter-spacing: 0.05em` for a premium, technical feel on metadata.

---

## 4. Elevation & Depth

Hierarchy is achieved through **Tonal Layering** rather than structural lines.

### The Layering Principle

To create "lift" without clutter:

1. **Level 0:** `surface` (The background)
2. **Level 1:** `surface-container-low` (Content areas)
3. **Level 2:** `surface-container-highest` (Individual cards/interactive elements)

### Ambient Shadows

Shadows are a last resort. When used (e.g., for a floating modal), they must be **extra-diffused**:

- **Blur:** 40px - 60px.
- **Opacity:** 6% - 8%.
- **Color:** Use a tinted version of `surface_container_lowest` (#060e20) to ensure the shadow feels like a natural occlusion of light, not a gray smudge.

### The "Ghost Border" Fallback

If accessibility requires a container boundary, use the **Ghost Border**: The `outline-variant` (#464554) at **15% opacity**. It should be felt, not seen.

---

## 5. Components

### Buttons

- **Primary:** Gradient fill (`primary` to `primary_container`). Radius `xl` (1.5rem). No border.
- **Secondary:** Surface-only. Background: `surface-container-highest`. Text: `on_surface`.
- **Tertiary/Ghost:** No background. Text: `primary`. On hover, transition to `surface-container-low`.

### Cards & Lists

- **Forbid Dividers:** Never use a line to separate list items. Use `spacing-4` (1.4rem) of vertical white space or a subtle hover state shift to `surface-container-high`.
- **Radius:** All cards must use `radius-xl` (1.5rem) to maintain a soft, approachable "premium" feel.

### Input Fields

- **State:** Resting state uses `surface-container-highest`.
- **Focus:** Transition the "Ghost Border" from 15% to 100% opacity using the `primary` color. No heavy glow; just a sharp, intentional definition.

### Deep Work Timer (Specialty Component)

- A large-scale circular progress indicator using `tertiary` (#4ae176) with a soft outer glow (`drop-shadow`) to signify the "Active/Learning" state.

---

## 6. Do’s and Don’ts

### Do:

- **Embrace Negative Space:** If a screen feels "empty," it is working. Do not fill space with decorative elements.
- **Use Tonal Shifts:** Rely on the difference between `surface-dim` and `surface-bright` to guide the eye.
- **Align Asymmetrically:** Offset text blocks or images to create a high-end editorial rhythm.

### Don't:

- **Don't use 1px lines:** This is the quickest way to make the platform look like a generic template.
- **Don't use pure black:** Always use our `background` (#0b1326) to maintain the "Deep Navy" richness.
- **Don't crowd the margins:** Respect the `spacing-12` minimum for all outer page padding.
- **Don't use high-contrast shadows:** Avoid anything that looks like a traditional "drop shadow." If it looks like a 2010 web app, soften it.
