# Beginner Add-to-Cart App Design

## Intent

Teach a beginner TypeScript and React Native by building a small two-screen add-to-cart app in short, explained lessons.

## Goals

- A Shop screen with a few example products, each with a price and an Add button.
- A Cart screen showing each added item, its quantity and the total price.
- Each tap on Add puts one more of that item in the cart.
- Explain each new concept and wait for the learner before the next lesson.

## Non-goals

- Removing items, checkout, payment, sign-in, a server, saved data or product images.
- New packages or architecture beyond what the two screens need.

## Approaches

- **React Context (chosen):** built into React; lets both screens read the same cart.
- **Zustand:** slightly less code, but an extra library to learn.

A one-screen version was considered earlier and replaced: the learner asked for two screens.

## Lessons

1. Cleanup, and what each remaining file does.
2. First screen: components and styles.
3. TypeScript types, using a product list.
4. State: making Add work.
5. A second screen and moving between them.
6. Sharing the cart with Context.

## Builder calls

- Expo Router stack: `src/app/index.tsx` (Shop) and `src/app/cart.tsx` (Cart).
- `View`, `Text`, `Pressable` and `StyleSheet` for the UI.
- Product data stays in the app; no backend.
