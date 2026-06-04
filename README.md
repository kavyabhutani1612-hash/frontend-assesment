# Frontend Technical Assessment

## Tech Stack

* Next.js
* TypeScript
* Zustand
* Material UI (MUI)
* DummyJSON API

---

## Features

### Authentication

* Admin login using DummyJSON API
* Zustand state management
* Token storage
* Protected routes

### Users Module

* Users list page
* Search functionality
* Responsive MUI cards
* Single user details page

### Products Module

* Products list page
* Search functionality
* Pagination
* Responsive MUI cards
* Single product details page

### State Management

* Zustand used for:

  * Authentication state
  * Users state
  * Products state

### Optimization

* useMemo used for filtering optimization
* React.memo used to prevent unnecessary re-renders
* API-side pagination implemented
* localStorage caching implemented

---

## Why Zustand?

Zustand was chosen because it is lightweight,
simple to use, supports async actions directly,
and is better suited than Redux for small to medium applications.

---

## Installation

```bash id="k6a8yt"
npm install
```

---

## Run Project

```bash id="g2n7wp"
npm run dev
```

---

## API Used

https://dummyjson.com/

---

## Folder Structure

```bash id="r4m1ke"
src/app/
  users/
  products/
  store/
  components/
```
