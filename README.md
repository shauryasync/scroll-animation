# Scroll-Driven Hero Section Animation

## Overview

This project is a scroll-based animated hero section built using **React, Tailwind CSS, GSAP, and ScrollTrigger**.
It demonstrates smooth entry animations and scroll-controlled transformations for a modern UI experience.

---

## Features

- Letter-by-letter headline animation on load
- Staggered statistics reveal
- Scroll-based animation using GSAP ScrollTrigger
- Pinned hero section for immersive scrolling
- Smooth transformations (translate, scale, rotate)
- Performance-optimized using `transform` properties

---

## Tech Stack

- React.js
- Tailwind CSS
- GSAP (GreenSock Animation Platform)
- ScrollTrigger Plugin

---

## How It Works

- Initial animations are handled using **GSAP timelines**
- Scroll-based animations are controlled using **ScrollTrigger with `scrub`**
- The hero section is **pinned** during scroll to create a controlled animation experience
- Animations use `transform` properties for better performance

---

## Installation

```bash
git clone https://github.com/shauryasync/scroll-animation
cd scroll-animation
npm install
npm run dev
```

---

## Key Concepts Used

- Scroll-based animation mapping
- GSAP timelines for sequencing
- React lifecycle handling with `useEffect`
- Animation cleanup using `gsap.context()`

---

## Author

- Shaurya
- Shivam
