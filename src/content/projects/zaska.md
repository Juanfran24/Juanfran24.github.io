---
title: Zaska
summary: Decide who goes first, split into teams, or settle a choice with everyone around one phone.
category: Mobile app
status: Android v1.0
order: 3
stack: [React Native, Expo, TypeScript, Reanimated, Skia]
image: ../../assets/zaska-poster.png
imageAlt: Zaska on Android with four fingers on the screen, each marked by a colored ring, during the countdown to split into two teams.
video: /videos/zaska.mp4
release: https://github.com/Juanfran24/zaska/releases/latest/download/zaska.apk
releaseLabel: Download Android APK (v1.0)
repository: https://github.com/Juanfran24/zaska
---

Everyone puts a finger on the screen and Zaska picks one, forms teams, or sets the turn order. It also has a wheel, short straws, dice, and a coin. No sign-up and no backend. I built it with Claude Code and tested it on a Galaxy S23. The interface is in Spanish.

**Technical decision:** On the phone, graphics memory climbed to 465 MB while rolling dice, which the emulator never showed. A test build that drew each part separately traced it to the outline of the dice. Redrawing it as a convex polygon brought memory down to 50 MB.

[Read how I tracked it down (in Spanish)](https://github.com/Juanfran24/zaska#lecciones-aprendidas-465-mb-de-memoria-gráfica)
