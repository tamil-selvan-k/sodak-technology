# SODAK Public Experience: Design and Interaction System

This document describes the public-site experience introduced in the interactive experience refresh. It is intended to keep new pages and interactions consistent without coupling the public site to the admin interface.

## Design intent

SODAK serves two closely related audiences:

- **Institutions and campus decision-makers** need to understand delivery, programme fit, the learning environment and how to start a conversation.
- **Students and learners** need to discover programmes, technology pathways, trainers, mentors and learning tools.

The public experience therefore follows a sequence:

1. Establish what SODAK does and provide a relevant first action.
2. Let visitors identify the institutional or learner path that matches their intent.
3. Explain programmes and learning pathways before asking for an enquiry.
4. Demonstrate the learning approach through a clearly labelled illustrative workbench.
5. Show evidence only when it exists in published CMS data.
6. Make the next step available in context through the shared enquiry panel.

The reference inspiration is Intellea's pacing and variety: course discovery, staged learning journeys, reversibly explored cards, a codebox/product demonstration, visual proof, a focused enquiry panel and a structured footer. SODAK translates those ideas into its own campus-first visual language; it does not reproduce the reference site's styling, layout or sales language.

## Visual tokens

Public styles are scoped under `.sodak-site` in `src/app/globals.css`. Keep new public styles in that scope.

| Token family | Purpose |
|---|---|
| Mist / sky / open white | The primary public surfaces; alternate gently to create pace without heavy colour blocks |
| Ink and muted slate | Readable headings and body copy, without near-black blue panels |
| Blue 700–500 | Actions, links, selected states and interactive accents |
| Blue 300–050 | Soft surfaces, focus support, tags and calm section backgrounds |
| Ink / muted / line | Body hierarchy, secondary copy and boundaries |
| Motion fast / motion / motion slow | Shared interaction timing |
| Ease | Shared deceleration curve for entry and hover behavior |
| Radius sm / md / lg / xl | Consistent control, card and panel geometry |

Use contrast and surface shifts for hierarchy before adding more borders, gradients or shadows. Not every section should be a card grid. Editorial copy, open layouts, photo compositions, dark demonstration surfaces and compact proof strips should retain distinct visual roles.

## Interaction components

| Component | Responsibility | Contract |
|---|---|---|
| `PublicExperienceProvider` | Owns the public enquiry panel state | Wraps the public layout once; manages focus, Escape, body scroll and focus restoration |
| `EnquiryAction` | Opens the shared enquiry panel | Use for contextual enquiry CTAs; set an appropriate contact role |
| `FloatButtons` | Direct call and WhatsApp access | Keep these actions compact; the floating robot/contact guide is intentionally hidden for now |
| `SodakHeroCarousel` | CMS-backed hero photography | Manual controls, pause on focus/hover, reduced-motion support |
| `SpotlightCarousel` | Existing image/coverflow carousel | Reused for gallery and institution imagery; pauses on interaction |
| `FlipPrinciples` | Four reversible explanation cards | Back content must add useful information; only the active face is exposed to assistive technology |
| `LearningWorkbench` | Demonstrates Learn / Practise / Review | Always label as illustrative; never imply it is a real logged-in student dashboard |
| `SodakStoryCarousel` | Published institution testimonial snippets | Render only when published testimonial text exists |
| `MentorCarousel` | Existing mentor discovery interaction | Pause on focus/hover; support reduced motion |
| `ScrollReveal` | Progressive section entrance | One-time reveal; disables movement for reduced-motion preference |
| `PageTransition` | Route transition | Short opacity/position transition; respects reduced motion |
| `ScrollToTop` | Scroll progress and return-to-top control | Appears after the visitor has moved down the page |

Prefer one meaningful interaction per section. Avoid automatic motion when a visitor is reading, typing or navigating a control.

## Motion and accessibility rules

- Respect `prefers-reduced-motion` for carousels, counters, reveals, page transitions and decorative loops.
- Pause auto-advancing carousels while hovered or focused. Provide explicit previous/next controls when there is more than one item.
- Use native buttons for actions and native links for navigation.
- Ensure keyboard focus remains visible. Do not use `display: none` on controls that must remain keyboard-operable.
- Dialogs must provide an accessible name, an Escape exit, focus containment/restoration and background scroll management.
- Decorative SVGs should be `aria-hidden`; meaningful images need useful alternative text.
- Keep motion short and intentional. Do not animate layout dimensions continuously or create competing simultaneous effects.
- Keep direct call/WhatsApp actions clear of key content and mobile safe-area insets. Do not reintroduce the floating guide unless it is requested.

## Content and data boundaries

The homepage reads the current CMS and services:

- Hero/about media from site settings and published gallery items.
- Programmes and technology stacks from their current services.
- Mentors from published mentor records.
- Institution profiles and engagements from institution records.
- Testimonial slides only from non-empty published engagement testimonial text.
- Statistics only when the configured values are positive and finite.

Do not insert fabricated learner counts, placement rates, partner lists, reviewer names, testimonials, course prices, seat counts or promises. If data is unavailable, omit the proof section or use a neutral explanatory empty state.

Platform labels must reflect the current product state. LMS is in development; CTF is in private beta. Change these labels only when the product status is confirmed by the team.

## Navigation and conversion

- Keep the shared navigation linked to existing public routes.
- Use `EnquiryAction` for a general enquiry CTA. Choose `TPO` for institution/programme requests, `Corporate` for corporate enquiries and `Other` for mentor/webinar/internship interest.
- Keep true navigation as a `Link`; do not turn every link into a modal.
- Keep actual job application flows separate from general enquiries.
- The full `/contact` page remains available for visitors who prefer a dedicated contact page.
- Institution cards must resolve to `/institutions/[slug]`.
- Legacy singular mentor routes must permanently redirect to their plural canonical equivalents.

## Change checklist

When adding or modifying public UX:

- Use the scoped `.sodak-site` tokens rather than global overrides.
- Verify desktop navigation and the nested mobile navigation.
- Verify CTA role selection, modal open/close, Escape, backdrop and keyboard focus.
- Verify every card destination exists and uses a canonical path.
- Verify no ungrounded proof or unavailable product capability is advertised.
- Test keyboard operation and a reduced-motion preference.
- Check narrow mobile widths for overflow, sticky-header offsets, modal height and floating controls.
- Run `pnpm lint`, `pnpm tsc --noEmit` and `pnpm build`.
- Use a deployed preview for real browser interaction and visual viewport checks before merge; CI compilation alone is not a substitute for that manual pass.


## Gentle visual rhythm update

- Display typography uses Manrope; interface and body copy use DM Sans.
- The page uses one shared container width, a consistent section rhythm and coordinated card gaps, padding, radius and shadow values.
- The dominant palette is open white, mist and soft sky blue. Medium blue is reserved for primary actions and links; deep navy is not used as a default section background.
- Mentor discovery appears directly after the hero proof and industry-perspective strip, keeping people visible near the start of the journey.
- Carousel motion is slower and decelerated. Scroll reveals use a shorter travel distance and respect reduced-motion preferences.
- The floating robot/contact guide is hidden. The direct phone and WhatsApp actions remain available.
