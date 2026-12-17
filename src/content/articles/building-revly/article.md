---
title: "Building Revly: From the First Frontend to Nine Delivery Platforms"
category: Engineering article
summary: How my role at Revly grew from building the first frontend to working on platform integrations, shared tooling, and the next version of the product.
techs: React, TanStack Query, Storybook, Turborepo, Claude Code
image: cover.png
status: published
publishedAt: 2026-12-17
---

In 2022, a CTO I’d worked with on a real estate project in Dubai recommended me for a frontend role at Revly. I joined part-time and was the only developer at the beginning. My job was to build the first version of a web app for restaurants that worked with delivery platforms.

By the time I started working on V2, Revly had grown from its first customer to more than 1,000 restaurants. I was contributing to the frontend, the backend, platform integrations, and the way we worked as an engineering team. My role grew because the problems we needed to solve changed.

## Building the first version

One of the features I remember from 2022 is a heatmap I built by hand. Drawing the grid was only part of the job. The point was to make a pattern easier to spot than it would be in the underlying data.

Other decisions were less visible. I introduced React Query to manage and cache data from the API, so components didn’t each have to handle fetching on their own. I also set up internationalization and built a notification system.

In 2023, Revly offered me a long-term contract. I kept building the frontend and became the informal frontend lead. It wasn’t a title change so much as a change in what I paid attention to. I still had my own features to deliver, but I was also reviewing code and thinking about whether the next developer could follow the same patterns.

## One form, several sets of rules

Revly helped restaurant operators do in one place what they would otherwise repeat across several delivery platforms. We supported nine: Deliveroo, Talabat, noon, Careem, Just Eat, Uber Eats, Keeta, Snoonu, and HungerStation.

The dynamic form brought the problem into focus. Its fields and options depended on the platforms selected. Supporting one platform meant understanding its rules. Supporting several at once meant working out where their options overlapped and what to do when their constraints conflicted. Adding a platform wasn’t just adding an entry to a dropdown; it could change what the form could offer for a given selection.

Even a smaller task like converting units raised a version of the same question: what can Revly present consistently, and where does it need to preserve a difference? I wanted the application to handle those differences where it could, without pretending all nine platforms worked the same way.

## From the back office to platform integrations

Around 2024, we launched an internal back office in a Turborepo monorepo for admins, developers, and customer success. It wasn’t another restaurant-facing product. It was software for the people operating and supporting Revly itself.

By 2025, I was contributing directly to the backend as well. I built features and contributed to integrations for Keeta, Uber Eats, and Just Eat, including crawling, scraping, and processing platform data. That changed how I approached a feature. Instead of starting with what an API already returned, I could work through what information was available upstream and what a restaurant operator needed to see or do with it.

## Keeping V2 and the back office consistent

I set up the design system as a shared internal package and used Storybook to document and explore its components. For V2, I put that system to work across the web app and the back office. The goal wasn’t just to make the two applications look alike at launch. It was to give them a common implementation so that changes to shared components didn’t have to be made twice.

I also assembled a set of reusable Claude Code skills for the V2 monorepo. Some were ready-made guides for Ant Design, Drizzle ORM, and Vercel’s React best practices. Others I wrote myself to capture how we structure APIs.

That distinction mattered. A ready-made skill can explain how to use Drizzle. It can’t tell you how the Revly team expects an API to be structured in this codebase. Writing those conventions down gave both the team and the coding assistant something concrete to refer to.

I got to see V1 go from a project I worked on part-time to a product that reached more than 1,000 restaurants. I won’t be there to see V2 grow from the inside in the same way. I’ll miss that. I saw how much the first version changed once restaurants started using it, and I would have liked to see what they made of the second. This time, I’ll be watching from the outside.

[Visit the Revly website](https://www.gorevly.com/)
