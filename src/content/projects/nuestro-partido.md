---
title: Nuestro Partido
summary: Fill open spots after cancellations without rebuilding a weekly football roster in chat.
category: Web app
status: Organizer sign-in
order: 2
stack: [Next.js, TypeScript, Supabase, PostgreSQL]
image: ../../assets/nuestro-partido-screens.png
imageAlt: Three Nuestro Partido screens on a phone with made-up players, showing an open match, the substitution log, and cash payments.
demo: https://proyecto-futbol-blue.vercel.app/
repository: https://github.com/Juanfran24/proyecto_futbol
---

I worked on roster management. While registration is open, a cancellation moves the next eligible player into the vacant spot. Players who chose substitute-only stay off the starting lineup.

**Technical decision:** A [PostgreSQL function](https://github.com/Juanfran24/proyecto_futbol/blob/main/supabase/migrations/202611130001_phase1.sql#L99-L115) locks the match row and reassigns spots in confirmation order, respecting player preferences and team limits.
