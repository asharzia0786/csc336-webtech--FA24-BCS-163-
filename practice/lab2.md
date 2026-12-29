# Lab 2 Viva Guide

## What this lab demonstrates

This lab is a focused practice of two responsive components: a navbar and a product grid. The page has a logo on the left, links in the centre, and a cart icon on the right. It has four placeholder product cards below.

## Navbar explanation

I used Bootstrap navbar classes such as `navbar`, `navbar-nav`, `nav-item`, and `nav-link` to create the navigation structure. The `container` class centres the navbar and keeps spacing comfortable on all screen sizes.

Below 768px, a CSS media query hides `.nav-content` and shows the hamburger label. The label is connected to a hidden checkbox. When the label is clicked, the checkbox becomes checked. This CSS rule then displays the links: `.nav-toggle:checked ~ .nav-content`. This makes the menu work without writing JavaScript.

## Grid explanation

The products sit inside a Bootstrap `row`. Each product is inside a `col`. The row has these classes:

`row-cols-1 row-cols-md-2 row-cols-lg-4`

`row-cols-1` means one card per row by default, which is the phone layout. `row-cols-md-2` means two cards per row from the medium Bootstrap breakpoint, which is the tablet layout. `row-cols-lg-4` means four cards per row at the large breakpoint, which is the desktop layout. `g-4` adds consistent gaps between cards.

## CSS words to know

`@media(max-width:767.98px)` is a media query. It applies its CSS rules only when the screen is narrower than 768 pixels.

`display: flex` arranges children in a flexible row or column. Bootstrap uses Flexbox internally for its rows, columns, and navbar.

`object-fit: cover` lets an image fill its fixed box while keeping its proportions. A small amount may be cropped, but the image is not squashed.

`margin` creates outside space, while `padding` creates inside space.

## Likely viva answers

**Why use Bootstrap?** It gives tested responsive layout classes, so the grid adapts with less custom code.

**What happens at each size?** Phone: one card and hamburger navigation. Tablet: two product cards per row. Desktop: four product cards per row.

**Is this JavaScript?** No JavaScript was written. The hamburger interaction uses an HTML checkbox and a CSS checked selector.

**What does responsive mean?** The same content rearranges so it remains usable on narrow and wide screens.
