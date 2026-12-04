# Frontend Mentor - Interactive rating component solution

This is a solution to the [Interactive rating component challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/interactive-rating-component-koxpeBUmI). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [Running it locally](#running-it-locally)
  - [Decisions the design left open](#decisions-the-design-left-open)
  - [What I learned](#what-i-learned)
  - [What tripped me up](#what-tripped-me-up)
  - [Accessibility checks](#accessibility-checks)
  - [Continued development](#continued-development)
  - [AI Collaboration](#ai-collaboration)
- [Author](#author)

## Overview

A support-feedback card: pick a score from 1 to 5, submit it, and the card turns into a thank-you message that repeats the score. Built as part of Frontend Mentor's Introduction to web accessibility path, so it was planned and checked against WCAG 2.2 AA.

### The challenge

Users should be able to:

- View the optimal layout for the app depending on their device's screen size
- See hover states for all interactive elements on the page
- Select and submit a number rating
- See the "Thank you" card state after submitting a rating

### Screenshot

![Rating card at desktop width with 4 selected](./screenshot.jpg)

<img src="./screenshot-mobile-thanks.jpg" alt="The thank-you state on a 375px phone: You selected 4 out of 5" width="375">

### Links

- Solution URL: [Interactive rating component on Frontend Mentor](https://www.frontendmentor.io/solutions/interactive-rating-with-native-radios-sass-and-typescript-wcag-aa-xwy3CvFa-o)
- Repository URL: [github.com/Avi-E-Koenig/interactive-rating-component](https://github.com/Avi-E-Koenig/interactive-rating-component)
- Live Site URL: [avi-e-koenig.github.io/interactive-rating-component](https://avi-e-koenig.github.io/interactive-rating-component/)

## My process

Colours, type, spacing and the option states (regular, hover, selected) come from the Figma file and its component sheet. Element positions were compared with the Figma frames at 375px and 1440px, in both states, and match within 2px.

### Built with

- Semantic HTML5: a `<form>` whose numbers are native radio buttons in a `<fieldset>`, a real submit `<button>`, and a thank-you `<section>` shown with `hidden`
- Sass (modules and tokens)
- TypeScript in strict mode, compiled to an ES module, with no framework
- Overpass from Google Fonts
- GitHub Actions to build and deploy to GitHub Pages

### Running it locally

The compiled CSS and JS go to `build/`, which the supplied `.gitignore` already ignores, so build them first. Browsers block ES modules on `file://`, so it needs a local server:

```bash
npm ci
npm run build
npm run serve
```

### Decisions the design left open

- **Submitting without a rating changes nothing on screen.** The design has no error state. A visually hidden `role="status"` line says "Please select a rating from 1 to 5." and focus moves to the first number.
- **A selected number stays white while hovered**, so the choice never disappears under the pointer.
- **Hover colours only apply on devices that can hover** (`@media (hover: hover)`), so a tap on a phone doesn't leave a number orange.
- **SUBMIT uses the bold, widely spaced style at every size.** Figma's desktop frame uses SemiBold with tight spacing, but the starter JPGs and Figma's mobile frame use bold with 1.87px spacing.
- **Added: a focus ring** in the design's orange, and a short colour transition when `prefers-reduced-motion` allows it.

### What I learned

**Native radios give the keyboard behaviour for free.** Tab reaches the group once, the arrow keys move and select, and Enter submits the form. The inputs are hidden visually but stay in the accessibility tree; the circles are their `<label>`s, styled from the input's state:

```scss
:checked + .rating__option {
  background-color: $white;
  color: $grey-900;
}
```

**The thank-you heading reads the score out.** After submit, focus moves to the "Thank you!" heading (`tabindex="-1"`). It has `aria-describedby` pointing at the "You selected 4 out of 5" pill, so a screen reader announces both together, even though the pill comes first on screen.

**One lookup helper instead of null checks.** `getElement()` throws if the markup is missing an element, so TypeScript knows every element exists and the handlers need no `!` or `?.`:

```ts
function getElement<T extends HTMLElement>(selector: string): T {
  const element = document.querySelector<T>(selector);
  if (!element) throw new Error(`Missing element: ${selector}`);
  return element;
}
```

### What tripped me up

- **Safari's focus ring disappeared.** WebKit stops matching `:focus-visible` on a radio once the arrow keys move the selection, so keyboard users lost the ring after the first move. The radios use `:focus` instead; the cost is that the ring also shows after a mouse click on a number.
- **The numbers overflowed with large text.** At 320px with the browser text size at 200%, the row was 22px wider than the card. Each circle now takes `max(2rem, min(42px, a fifth of the row minus the gaps))`, and the row wraps only if even 32px circles don't fit.
- **Text spacing inside the pill.** Making "You selected 4 out of 5" a grid to centre it split the text and the number into separate grid items, stacked. A fixed line height and padding give the same 32px pill.

### Accessibility checks

- Every text colour in the design passes WCAG AA; the lowest is 5.06:1 (dark text on the orange hover). The orange focus ring is 6.17:1 against the card.
- Keyboard only, in Chromium, Firefox and WebKit: Tab to the numbers, arrow keys to choose, Enter to submit, focus lands on "Thank you!".
- A sweep from 320px to 1920px, landscape phones, 200% and 400% zoom, and 200% text: no overflow or hidden controls.
- The circles never shrink below 32px, above the 24px minimum target size (WCAG 2.5.8).

### Continued development

- Test with a real screen reader (NVDA and VoiceOver), not only in scripted checks. The testing lesson in this path comes next.

### AI Collaboration

I used [Claude Code](https://claude.com/claude-code) as a pair programmer:

- I chose the stack and the calls the design left open. Claude read the values and states from the Figma file and drafted the markup, Sass, TypeScript and this README.
- Scripted checks compared the build with the Figma frames, ran the keyboard and mouse flows in three browser engines, and swept screen sizes, zoom and text size.

## Author

- Frontend Mentor - [@Avi-E-Koenig](https://www.frontendmentor.io/profile/Avi-E-Koenig)
- GitHub - [@Avi-E-Koenig](https://github.com/Avi-E-Koenig)
