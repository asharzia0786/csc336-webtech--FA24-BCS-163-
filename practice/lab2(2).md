# Lab 2 Viva Guide

## Purpose

This lab practices a responsive navigation bar and responsive product grid.

## Bootstrap grid

The product row uses `row-cols-1 row-cols-md-2 row-cols-lg-4`.

- `row-cols-1` shows one product on a phone.
- `row-cols-md-2` shows two products at tablet width.
- `row-cols-lg-4` shows four products at desktop width.

## Mobile navbar

Below 768px, the media query hides the links and displays the menu icon. The label is connected to a hidden checkbox. When it is selected, `.nav-toggle:checked ~ .nav-links` displays the links. No JavaScript is written.

## CSS basics

`margin` creates outside spacing. `padding` creates inside spacing. `@media` applies CSS only at a specified screen size. `object-fit: contain` keeps the SVG products inside their image boxes without stretching them.
