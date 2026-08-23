# raSTATION — Stationery E-Commerce UI

An imaginary stationery store with a working shopping cart, built as a subject project.

## Overview
A multi-page e-commerce front-end for a stationery store ("raSTATION"), featuring 13 product categories, a functional cart system, and a customer feedback/login form with a customized welcome message. Built to practice multi-page site structure and client-side state management.

## Features
- 15 product category pages: pens, notebooks, crafts, crayons, highlighters, paints, paperweights, pouches, school supplies, office supplies, sketch pens, stationery holders, stickers, sticky notes
- Working "Add to Cart" functionality using localStorage — cart persists across pages
- Dedicated cart page with item removal and live subtotal/total calculation
- Login/feedback form with radio buttons, checkboxes, dropdown, and JS field validation
- Consistent site-wide navigation (home, cart, login) across every page
- All device size responsive website.

> **Note:** Homepage and category icons are stored locally. Individual product images are linked from external sources (Google Shopping, Amazon, etc.) for demo purposes and may occasionally not load if a source removes them.

## Tech Stack
- HTML, CSS, JavaScript (vanilla, no frameworks)
- Browser localStorage for cart persistence

## Live Demo
https://ragini205.github.io/rastation-ecommerce-ui/

## Screenshots
![homepage 1](images/image-1.png)
![homepage 2](images/image-2.png)

>Products
![Highlighters 1](images/image.png)
![highlighters 2](images/image-4.png)

>cart page
![cart page](images/image-5.png)

## How to Run
1. Clone or download this repo
2. Open `index.html` in your browser
(Or visit the live demo link above)

## What I Learned
Practiced structuring a multi-page e-commerce style site and implementing persistent client-side state using localStorage — the cart data survives page reloads and navigation between pages, which was my first time working with browser storage APIs.