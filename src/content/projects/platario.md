---
title: Platario
summary: See how much you have, where it went this month, and which bills are coming up.
category: Personal finance app
status: Preparing for Google Play
order: 1
stack: [React Native, Expo, TypeScript, Firebase, Kotlin]
image: ../../assets/platario-screens.png
imageAlt: Three Platario screens on Android with sample data, showing account balances, monthly budgets, and a spending report.
release: https://github.com/Juanfran24/platario/releases/tag/v2.0.0
releaseLabel: See what’s new in 2.0
repository: https://github.com/Juanfran24/platario
---

I co-developed the first Android version, Easy Expenses, in 2025. In 2026 I rebuilt it as Platario, working with AI agents. It now covers accounts, scheduled bills, budgets, savings goals, reports, and spaces shared with other people. It runs on Android; iOS is still untested.

**Technical decision:** Platario can suggest transactions from bank notifications without sending their text to a server. A [Kotlin module](https://github.com/Juanfran24/platario/tree/main/modules/bank-alerts) reads alerts only from the banks you choose, and the app processes them on the phone. Nothing is recorded until you confirm it.
