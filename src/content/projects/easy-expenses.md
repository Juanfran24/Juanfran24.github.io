---
title: Easy Expenses
summary: See what’s in each account, where your money went and which bills are due next.
category: Mobile app
status: V2 in testing
order: 1
stack: [React Native, Expo, TypeScript, Firebase, TanStack Query]
image: ../../assets/easy-expenses.svg
imageAlt: "Illustration of a finance screen with an account balance and upcoming payments"
illustration: true
release: https://github.com/Juanfran24/easy_expenses/releases/tag/1.0.0
repository: https://github.com/Juanfran24/easy_expenses
---

**The problem:** An account balance doesn’t tell you how much you can spend before the next bill. Easy Expenses brings accounts, upcoming payments, budgets and savings goals together.

**Technical decision:** Firebase handles sign-in and storage. TanStack Query keeps remote data consistent across screens, and Zod validates it at runtime.
