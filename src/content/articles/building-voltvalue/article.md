---
title: "Building VoltValue: Two Images and a Three-Day Deadline"
category: Engineering article
summary: How I turned a hard-to-export Figma animation into a simple browser effect and coordinated the launch of VoltValue’s marketing site.
techs: Next.js, TypeScript, Tailwind CSS, Framer Motion, Vercel
image: cover.png
status: published
publishedAt: 2026-12-18
---

VoltValue is a marketing site for a battery certification technology. The brief was straightforward: build the site from a Figma design and get it ready to launch in no more than three days. Most of the work was standard Next.js development. The part that took the most thought was getting an image to light up the way it did in the prototype.

## The prototype wasn’t an implementation spec

I had limited access to the Figma file and couldn’t use Dev Mode. That wasn’t much of an obstacle for the layout, but the animated artwork was harder to extract. The effect came from a static image layered over a background that changed during the animation. I could see what it was supposed to look like, but the available exports didn’t give me a clean set of layers I could animate independently in the browser.

Instead of trying to reproduce how the prototype was assembled, I focused on the two states a visitor actually sees: the artwork at low brightness and the same artwork lit up.

## Two exports, one fade

I brought the artwork into a Figma file I could edit and prepared two SVGs, one for each brightness state. In the desktop technology section, the first image establishes the layout and the second sits directly on top of it. Both use the same dimensions, so the artwork stays aligned. Framer Motion fades one layer out as the other fades in, then reverses the effect on a loop.

That was enough to bring back the pulse. The browser didn’t need to recreate the Figma layer effects or animate the background separately. The SVGs captured the look; the code only controlled the timing and opacity.

## Getting the site ready to launch

I handled the Vercel deployment and DNS configuration, coordinating the release with the project manager so the site and its domain would be ready together. I also took care of the basic SEO metadata, including a page title and description, even though it wasn’t in the original brief.

The three-day constraint helped me decide where to spend time. Most of the site didn’t need an unusual solution. The animation needed a different approach, but once I separated the visual states from the transition between them, it became one of the simpler pieces of code on the page.

[Visit the VoltValue website](https://voltvalue.fr/)
