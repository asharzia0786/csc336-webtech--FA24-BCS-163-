# Assignment 2 Viva Guide

## What I made

I made a static e-commerce website called **Brandless Essentials**. It has two pages:

- `index.html` is the home page. It has the logo, navigation, cart icon, hero section, three benefits, eight product cards, a bundle banner, and footer.
- `product.html` is the detail page for Kitchen Towel Roll. It has a large product image, name, price, description, quantity selector, add-to-cart button, related products, and the same footer.

Static means the layout is complete but buttons do not save data or change the cart yet. JavaScript can be added in a later assignment.

## HTML basics used

HTML gives the page its structure. I used `header` for the top area, `main` for the central content, `section` for grouped content, `article` for each product card, and `footer` for the bottom area. These semantic elements make the page easier to read and more meaningful for screen readers.

An `a` element is a link. For example, clicking a product name or image opens `product.html`. A `button` looks like an action control, but it is intentionally not functional in this assignment.

`class` is a name attached to an element. CSS uses that name to style multiple elements in the same way. For example, every product uses the `product-card` class.

## CSS basics

CSS controls presentation: colours, spacing, fonts, sizes, and layout. A CSS rule has a selector, followed by properties inside curly brackets. Example: `.hero { padding: 70px 0; }` means that the element with class `hero` gets space inside it at the top and bottom.

`margin` is space outside an element. `padding` is space inside an element, between its content and edge. `border` draws an edge around an element.

I used CSS variables at the top of `styles.css`, such as `--ink` and `--cream`. A variable stores a colour once, so it is easy to reuse and keep both pages consistent.

## Bootstrap

Bootstrap is a CSS framework. I linked Bootstrap 5 from its CDN in both HTML files. It does real layout work in this project:

- `container` keeps content centred and gives it responsive side spacing.
- `row` creates a horizontal layout row.
- `col-lg-6` makes each hero item half width on large screens.
- `row-cols-1 row-cols-sm-2 row-cols-lg-4` creates 1, 2, or 4 product columns depending on screen width.
- `navbar`, `navbar-nav`, and `nav-item` provide the navigation structure and base styling.

The Bootstrap Icons CDN provides the bag, menu, truck, and arrow icons.

## Responsive design

Responsive design means one site changes shape to fit different screens. Bootstrap classes control the product grid: `row-cols-1` is one product per row by default, `row-cols-sm-2` becomes two columns from the small breakpoint, and `row-cols-lg-4` becomes four columns on large screens.

I also wrote a media query: `@media(max-width:767.98px)`. It applies only below about 768 pixels. On phones it hides the normal nav links, shows the hamburger icon, makes the hero image shorter, and keeps cards easy to read. The checkbox and label form a CSS-only toggle for the small-screen menu, so I did not write JavaScript.

At 375px the grid has one column. At approximately 768px Bootstrap shows two columns. At desktop it shows four columns.

## Images and visual choices

The reference site sells straightforward household essentials. I used large neutral product photographs, a cream background, dark charcoal text, and muted green accents to create the same calm, practical feeling while making an original page. `object-fit: cover` lets each image fill its image box without looking stretched.

## Questions I may be asked

**Why did you use Bootstrap and custom CSS together?** Bootstrap solves common responsive layout quickly. Custom CSS gives the site its own colours, typography, spacing, and visual personality.

**What is the difference between Grid and Flexbox here?** Bootstrap’s row and columns use Flexbox internally for the responsive layout. The product grid is controlled by Bootstrap’s responsive column classes. I also use Flexbox in small components such as the section heading and product price row.

**Why use `alt` text?** It describes images for screen-reader users and appears if an image cannot load.

**Why is the footer the same on both pages?** Repeated layout builds consistency and helps visitors find key links anywhere on the site.

**Why do the Add to Cart buttons not work?** The assignment specifically asks for static pages without JavaScript. They are visual controls ready for later functionality.
