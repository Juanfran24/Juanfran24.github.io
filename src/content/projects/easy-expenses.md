---
title: Easy Expenses
summary: Review a month’s spending without resetting the date filter on every screen.
category: Mobile finance
status: V2 in testing
order: 1
stack: [React Native, Expo, TypeScript, Firebase]
release: https://github.com/Juanfran24/easy_expenses/releases/tag/1.0.0
releaseLabel: Download Android MVP (v1.0)
repository: https://github.com/Juanfran24/easy_expenses
---

I co-developed the Android MVP. For V2, I connected the month selector on Home to the transactions list. Select April, then open transactions: the monthly filter shows April instead of jumping back to the current month.

**Technical decision:** I stored the selected month once and used it to resolve the date range across screens. I added tests for month changes and the transaction filter.

[Review the V2 changes and tests](https://github.com/Juanfran24/easy_expenses/commit/9d9f91cc8107eac3f20e6d34e5d4d9f8767678f2)
