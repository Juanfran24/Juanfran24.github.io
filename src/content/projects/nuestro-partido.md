---
title: Nuestro Partido
summary: Organize weekly football matches, track minutes played and keep a record of cash payments.
category: Web app
status: Deployed
order: 2
stack: [Next.js, React, TypeScript, Supabase, PostgreSQL, PWA]
image: ../../assets/nuestro-partido.svg
imageAlt: "Illustration of a weekly match sign-up screen with time and attendance"
illustration: true
demo: https://proyecto-futbol-blue.vercel.app/
repository: https://github.com/Juanfran24/proyecto_futbol
---

**The problem:** A weekly match is hard to manage across chat messages. Players sign up through a link shared on WhatsApp, and the organizer can see who’s coming and record actual playing time and payments.

**Technical decision:** A browser-first PWA keeps installation optional. Next.js serves the experience and Supabase provides authentication and PostgreSQL storage.
