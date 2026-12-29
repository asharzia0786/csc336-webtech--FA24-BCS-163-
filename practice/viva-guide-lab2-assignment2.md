# Lab 2 and Assignment 2 Viva Guide

This guide is written for a viva where the examiner can only see the website front-end, not the code. So you need to explain the page by looking at its structure, purpose, and design, not by saying “I used this class” or “I wrote this CSS rule”.

The important idea is this:

- Lab 2 is a simple learning page.
- Assignment 2 is a bigger e-commerce website.
- Both are static frontend projects: they show design and layout, but they do not do real backend work or cart processing.

---

## 1) What are these pages?

### Lab 2
This is a basic online store landing page. Its goal is to show:

- a top navigation bar
- a product section
- a short about section
- a footer

The overall idea is: “I am selling simple household goods at affordable prices.”

### Assignment 2
This is a more developed ecommerce website called Brandless. It has:

- a top promotional bar (“Free delivery on orders over Rs. 3,000”)
- a navigation bar with home/products/about
- a hero section with headline and button
- a grid of product cards
- an about section describing the brand
- a product detail page
- a footer

This looks more realistic because it has branding, product categories, and a product detail page.

---

## 2) What is the purpose of the website?

The purpose of both projects is to show an online product store in a clean, professional layout.

These pages are designed to:

- attract customers
- show products clearly
- explain the business
- make the site look responsive and modern
- use simple visual hierarchy

In simple words: it is a front-end shopping website, not a complete online store with database, login, or payment system.

---

## 3) Lab 2: what you should say in viva

### A. What is the page about?
Answer:

> This is a small online store page for everyday household products. The main focus is to display products clearly and make navigation easy on any screen size.

### B. What are the main sections?
There are mainly four sections:

1. Header / navigation bar
   - Brand name on the left
   - menu links in the center
   - cart on the right

2. Intro section
   - short text introducing the store
   - a big heading like “Quality items at affordable prices”
   - it creates the first impression

3. Product grid
   - multiple cards showing products
   - each card has an image, product name, price, and button

4. About section + footer
   - about tells the brand story
   - footer gives company name and year

### C. Why is the navigation bar important?
Because it helps users move around the page quickly.

A good viva answer:

> The navigation bar helps visitors find the store’s main sections without confusion. It creates a professional structure and is a common feature in ecommerce pages.

### D. Why are product cards used?
Because online shops need to display many products in a compact, organized way.

Each card usually contains:

- product image
- product name
- price
- call-to-action button

This helps the customer scan products quickly.

### E. What is responsive design?
This means the page adjusts according to screen size.

- On mobile: fewer products per row, menu collapses to hamburger
- On desktop: more products visible side by side

A good answer:

> Responsive design means the same website changes its layout to fit mobile, tablet, and desktop screens without looking broken.

### F. Why is the hamburger menu used?
On small screens, there is not enough space for a full nav bar. The menu icon reduces clutter and still gives access to the page links.

### G. Why are images important in these pages?
Images make the products look real and help customers understand what they are buying.

Good answer:

> Product images add visual appeal and make the shop look trustworthy. They help customers identify items quickly.

---

## 4) Assignment 2: what you should say in viva

### A. What is the page about?
Answer:

> This is a complete static ecommerce homepage for a household essentials brand. It is designed to look clean, modern, and trustworthy.

### B. What makes it different from Lab 2?
Compared to Lab 2, Assignment 2 is more detailed:

- it has a promotional top bar
- it has a large hero section with more visual weight
- it shows more products
- it uses a stronger brand style
- it includes a product detail page

### C. What is the top bar used for?
The top bar is a promotional strip. It gives a quick offer message like free delivery.

This is commonly used in ecommerce websites to grab attention quickly.

### D. What is the hero section?
The hero section is the large section at the top of the homepage.

It usually contains:

- short description
- headline
- CTA button like “Shop now”
- product image or bundle image

You can say:

> The hero section is the first visual focus area of the page. It tells the user what the brand sells and encourages them to browse products.

### E. What is the about section for?
It gives the brand identity and explains the purpose of the business.

A good answer:

> The about section tells visitors what the store stands for and why its products matter. It builds trust and gives the brand a story.

### F. What happens in the product detail page?
This page is for one selected product, such as Kitchen Towel Roll.

It includes:

- large product image
- product name
- price
- description
- list of features
- quantity selector
- add-to-cart button
- delivery information

This page is important because it simulates the actual product purchase experience.

### G. Why is the product detail page needed?
Because a customer wants more information before buying.

Answer:

> The detail page tells the user more about a product, gives its features, and helps them decide whether to buy it.

---

## 5) Detailed beginner-friendly explanation of the actual code

This section explains what each block is doing in the projects, especially in the CSS files and Bootstrap classes.

### 5.1 What the HTML is doing in Assignment 2

The file `assignment-2/index.html` is the homepage of a modern ecommerce landing page.

#### 1. Top promotional bar
```html
<div class="top-bar">Free delivery on orders over Rs. 3,000</div>
```
This is a small announcement strip placed at the top of the page. It immediately tells the visitor there is a discount or free delivery offer. In real ecommerce sites, this is used to attract attention and encourage shopping.

#### 2. Header and navigation
```html
<header>
  <nav class="navbar container">
    <a class="navbar-brand" href="index.html">BRANDLESS</a>
    <input class="nav-toggle" type="checkbox" id="nav-toggle">
    <label class="navbar-toggler" for="nav-toggle"><i class="bi bi-list"></i></label>
    <div class="nav-links">
      <a href="index.html">Home</a>
      <a href="#products">Products</a>
      <a href="#about">About</a>
    </div>
    <a class="cart" href="#cart"><i class="bi bi-cart3"></i> Cart (0)</a>
  </nav>
</header>
```
- `header` is the top area of the page.
- `nav` creates navigation links.
- `navbar-brand` is the site name/logo text.
- `nav-links` is the menu list.
- `cart` is the shopping cart indicator.
- `navbar-toggler` is the mobile menu icon (hamburger menu).

This creates a professional online-store header.

#### 3. Hero section
```html
<section class="hero">
  <div class="container row align-items-center">
    <div class="col-md-6">
      <p class="small-title">Everyday household essentials</p>
      <h1>Simple products for your home.</h1>
      <p>Affordable tissues, paper products and cleaning supplies for everyday use.</p>
      <a class="btn btn-dark" href="#products">Shop now</a>
    </div>
    <div class="col-md-6 hero-picture">
      <img src="assets/essentials-bundle.svg" alt="Brandless essentials bundle">
    </div>
  </div>
</section>
```
This is the main first impression section. It contains:
- a short label (`small-title`)
- a large headline (`h1`)
- a short description
- a button (`Shop now`)
- a product visual image

The purpose is to tell the visitor what the brand is about and push them to buy.

#### 4. Product grid
```html
<section class="container products" id="products">
  <div class="heading">
    <div>
      <p class="small-title">Shop</p>
      <h2>Featured products</h2>
    </div>
    <p>8 products available</p>
  </div>
  <div class="row row-cols-1 row-cols-sm-2 row-cols-lg-4 g-4">
```
This creates a product gallery. Each product is placed in a `col` and shown as a card. The page uses a responsive grid so products move nicely on mobile, tablet, and desktop screens.

#### 5. Product card structure
```html
<article class="product-card">
  <img src="assets/kitchen-towel.svg" alt="Kitchen Towel Roll">
  <h3>Kitchen Towel Roll</h3>
  <p>Rs. 550</p>
  <a href="product.html" class="btn btn-outline-dark btn-sm">View product</a>
</article>
```
Each card contains:
- product image
- name
- price
- action button

This is the standard ecommerce product block.

#### 6. About section
```html
<section class="about" id="about">
  <div class="container">
    <h2>Why Brandless?</h2>
    <p>We offer useful household basics at fair prices. Our goal is to make everyday shopping simple.</p>
  </div>
</section>
```
This section builds trust and tells the brand story. It explains why the business is useful and why customers should trust it.

#### 7. Footer
```html
<footer><div class="container"><strong>BRANDLESS</strong><span>2026</span></div></footer>
```
The footer is the last section of the page. It commonly includes brand name, copyright, and social/contact information. Here it is simple and clean.

---

### 5.2 What the HTML is doing in Lab 2

The file `lab-2/index.html` is a simpler version of a store page.

#### 1. Header and nav
```html
<header>
  <nav class="navbar container">
    <a class="navbar-brand" href="index.html">SIMPLE STORE</a>
    <input class="nav-toggle" type="checkbox" id="nav-toggle">
    <label class="navbar-toggler" for="nav-toggle"><i class="bi bi-list"></i></label>
    <div class="nav-links"><a href="#products">Products</a><a href="#about">About</a><a href="#contact">Contact</a></div>
    <a class="cart" href="#cart"><i class="bi bi-cart3"></i> Cart (0)</a>
  </nav>
</header>
```
This page uses the same layout idea but more simply. It has the brand name, links, Cart button, and mobile menu.

#### 2. Intro section
```html
<section class="intro"><div class="container"><p>Products for everyday use</p><span>Quality items at affordable prices</span></div></section>
```
This gives the visitor the store’s theme and tagline.

#### 3. Product grid
```html
<section class="container products" id="products"><h2>Our products</h2><div class="row row-cols-1 row-cols-md-2 row-cols-lg-4 g-4">
```
This arranges 4 product cards in a grid. On smaller screens it becomes fewer items per row.

#### 4. Product card
```html
<article class="product-card">
  <img src="assets/paper-towel.svg" alt="Paper Towels">
  <h3>Paper Towels</h3>
  <p>Rs. 450</p>
  <button class="btn btn-outline-dark btn-sm">Add to cart</button>
</article>
```
This card has image, product name, price, and a purchase button. It is a simple product listing block.

#### 5. About section
```html
<section class="about" id="about">
  <div class="container">
    <h2>About Us</h2>
    <p>We offer useful household basics at fair prices. Our goal is to make everyday shopping simple.</p>
  </div>
</section>
```
This tells visitors who the business is and what value it offers.

---

### 5.3 Detailed explanation of CSS in Assignment 2 (`assignment-2/styles.css`)

This CSS file defines the design of the complete ecommerce homepage and product page.

#### a) Universal reset
```css
* {
  box-sizing: border-box;
}
```
`*` means every element on the page. `box-sizing: border-box;` tells the browser to include padding and border inside the set width/height. This prevents layout problems where content becomes wider than expected.

#### b) Body styling
```css
body {
  margin: 0;
  font-family: Arial, sans-serif;
  color: #222;
  background: #fff;
}
```
- `margin: 0` removes default browser spacing around the page.
- `font-family: Arial, sans-serif` gives a clean, readable text style.
- `color: #222` sets default text color to dark gray.
- `background: #fff` makes the page background white.

#### c) Top bar
```css
.top-bar {
  background: #33402f;
  color: #fff;
  text-align: center;
  padding: 10px;
  font-size: 13px;
}
```
- dark green background makes the offer stand out
- white text gives contrast
- `text-align: center` centers the offer text
- `padding` adds spacing
- `font-size: 13px` keeps it compact and neat

#### d) Header border
```css
header {
  border-bottom: 1px solid #ddd;
  background: #fff;
}
```
This adds a light line under the header and keeps the header white for a clean look.

#### e) Navbar layout
```css
.navbar {
  min-height: 70px;
  display: flex;
  align-items: center;
}
```
- `min-height: 70px` ensures the nav is tall enough
- `display: flex` makes the elements sit side by side
- `align-items: center` vertically centers all items in the navbar

#### f) Brand text styling
```css
.navbar-brand {
  font-size: 24px;
  font-weight: bold;
  letter-spacing: 1px;
  color: #222;
  text-decoration: none;
}
```
- `font-size: 24px` makes the brand name prominent
- `font-weight: bold` gives bold emphasis
- `letter-spacing` creates a professional spaced-out look
- `text-decoration: none` removes underline from link

#### g) Navigation links
```css
.nav-links {
  display: flex;
  gap: 28px;
  margin: auto;
}
```
- `display: flex` arranges links horizontally
- `gap: 28px` adds space between each link
- `margin: auto` pushes the menu to the center of the navbar

```css
.nav-links a {
  color: #222;
  text-decoration: none;
  font-size: 15px;
}
```
This gives links a clean black color and removes the underline.

```css
.nav-links a:hover {
  color: #5e7556;
}
```
On hover, the text changes to green to show interactivity.

#### h) Cart link
```css
.cart {
  color: #222;
  text-decoration: none;
  font-size: 14px;
}
```
These styles keep the cart icon and text looking consistent with the rest of the header.

#### i) Hide mobile toggler by default
```css
.nav-toggle, .navbar-toggler {
  display: none;
}
```
This hides the mobile menu icon on larger screens because the normal menu is visible there.

#### j) Hero section styling
```css
.hero {
  background: #eef0e9;
  padding: 55px 0;
}
```
- light greenish background gives a calm, natural feel
- `padding` adds space on top and bottom

```css
.small-title {
  text-transform: uppercase;
  letter-spacing: 1px;
  font-size: 12px;
  color: #5e7556;
  font-weight: bold;
}
```
This makes the label look like a small category label. It is uppercase and branded green.

```css
.hero h1, .detail-page h1 {
  font-family: Georgia, serif;
  font-size: 48px;
  line-height: 1.1;
  margin: 12px 0 18px;
}
```
- `Georgia, serif` gives a more premium, elegant heading feel
- `font-size: 48px` makes it large
- `line-height: 1.1` keeps lines close and compact
- `margin` creates spacing around the heading

```css
.hero p:not(.small-title) {
  font-size: 17px;
  line-height: 1.6;
  max-width: 450px;
}
```
This styles the description paragraph in the hero section. It sets readable text size and a max width so the text does not stretch too wide.

#### k) Hero image container
```css
.hero-picture {
  text-align: center;
}
```
This centers the image.

```css
.hero-picture img {
  width: 100%;
  max-width: 390px;
  height: 250px;
  object-fit: contain;
}
```
- `width: 100%` makes it responsive
- `max-width: 390px` keeps it from becoming too large
- `height: 250px` fixes image area
- `object-fit: contain` keeps the whole image visible without cropping

#### l) Product section
```css
.products {
  padding-top: 55px;
  padding-bottom: 65px;
}
```
This creates spacing above and below the product list.

```css
.heading {
  display: flex;
  align-items: end;
  justify-content: space-between;
  margin-bottom: 28px;
}
```
- `display: flex` makes the heading and the product count sit next to each other
- `justify-content: space-between` pushes the two parts to opposite ends
- `align-items: end` aligns them at the bottom

```css
.heading h2, .about h2 {
  font-family: Georgia, serif;
  font-size: 34px;
  margin: 5px 0;
}
```
This creates the heading style used in the product section and about section.

#### m) Product cards
```css
.product-card {
  border: 1px solid #ddd;
  padding: 14px;
  height: 100%;
  background: #fff;
}
```
- `border` gives each card a subtle separation line
- `padding` adds inner spacing
- `height: 100%` ensures all cards in the same row match height
- `background: #fff` keeps the card white

```css
.product-card img {
  display: block;
  width: 100%;
  height: 190px;
  object-fit: contain;
  background: #f5f5f2;
  margin-bottom: 16px;
}
```
This ensures the product image fills the card nicely and keeps the same image container height.

```css
.product-card h3 {
  font-size: 16px;
  margin: 0 0 10px;
}
```
This sets product name size and spacing.

```css
.product-card p {
  font-weight: bold;
  margin: 0 0 14px;
}
```
This makes the price bold and gives it spacing.

```css
.product-card button:disabled {
  cursor: not-allowed;
  opacity: .45;
}
```
This is used for disabled buttons, so they look faded and not clickable.

#### n) About section
```css
.about {
  background: #f1f2ec;
  padding: 45px 0;
}
```
A soft neutral background makes this section feel calm and brand-friendly.

```css
.about p {
  max-width: 600px;
  line-height: 1.6;
  margin-bottom: 0;
}
```
This keeps the paragraph readable and not too wide.

#### o) Footer
```css
footer {
  background: #222;
  color: #fff;
  padding: 25px 0;
}
```
This creates a dark footer that contrasts with the rest of the page.

```css
footer .container {
  display: flex;
  justify-content: space-between;
  font-size: 13px;
}
```
This arranges the footer items on left and right.

#### p) Product detail page styling
```css
.detail-page {
  padding-top: 40px;
  padding-bottom: 75px;
}
```
This adds vertical padding around the detail page.

```css
.back {
  display: inline-block;
  margin-bottom: 30px;
  color: #333;
}
```
The back link is displayed like a clickable button/link, with bottom spacing.

```css
.detail-image {
  background: #f5f5f2;
  padding: 30px;
}
```
This creates a soft background behind the product image.

```css
.detail-image img {
  width: 100%;
  height: 430px;
  object-fit: contain;
}
```
This ensures the selected product image is large and visible.

```css
.price {
  font-size: 23px;
  font-weight: bold;
}
```
This makes the product price prominent.

```css
.detail-page p, .detail-page li {
  line-height: 1.6;
}
```
This improves readability in the description and feature list.

```css
.detail-page select {
  max-width: 110px;
  margin: 7px 0 16px;
}
```
This keeps the quantity selector narrow and adds space around it.

```css
.detail-page label {
  font-weight: bold;
  font-size: 14px;
}
```
This makes the label appear as a heading for quantity.

```css
.add-button {
  display: block;
  width: 100%;
  padding: 12px;
}
```
The Add to Cart button fills the width and is easy to tap on mobile.

```css
.delivery {
  font-size: 14px;
  color: #596552;
  margin-top: 16px;
}
```
This gives the delivery message a greenish color and separates it visually.

#### q) Responsive design rules
```css
@media (max-width: 767.98px) {
  .navbar {
    flex-wrap: wrap;
  }

  .navbar-brand {
    margin-right: auto;
  }

  .navbar-toggler {
    display: block;
    border: 0;
    background: transparent;
    font-size: 25px;
    order: 2;
    margin-right: 15px;
  }

  .cart {
    order: 3;
  }

  .nav-links {
    display: none;
    order: 4;
    flex-basis: 100%;
    margin: 12px 0 15px;
    flex-direction: column;
    gap: 12px;
  }

  .nav-toggle:checked ~ .nav-links {
    display: flex;
  }

  .hero {
    padding: 40px 0;
  }

  .hero h1, .detail-page h1 {
    font-size: 37px;
  }

  .hero-picture {
    margin-top: 25px;
  }

  .products {
    padding-top: 40px;
  }

  .product-card img {
    height: 240px;
  }

  .heading {
    align-items: center;
  }

  .heading h2 {
    font-size: 29px;
  }

  .heading>p {
    display: none;
  }

  .detail-image img {
    height: 300px;
  }

  footer .container {
    flex-direction: column;
    gap: 8px;
  }
}
```
This media query runs only on screens under 767.98px. It changes the layout to make the page mobile-friendly.

- menu becomes stacked vertically
- cart and menu icon reorder properly
- hero section shrinks for small screens
- product cards adjust height
- footer stacks vertically

This is exactly how responsive design works in practice.

---

### 5.4 Detailed explanation of CSS in Lab 2 (`lab-2/styles.css`)

This file is simpler than Assignment 2, but the logic is the same.

#### a) Universal selector
```css
* {
  box-sizing: border-box;
}
```
This makes width calculations more predictable.

#### b) Body styling
```css
body {
  margin: 0;
  font-family: Arial, sans-serif;
  color: #222;
}
```
This removes default spacing and defines the page’s overall look.

#### c) Header and navigation
```css
header {
  border-bottom: 1px solid #ddd;
}
```
The header has a line under it to separate it from the rest of the content.

```css
.navbar {
  min-height: 70px;
  display: flex;
  align-items: center;
}
```
This creates a standard top navigation bar with centered items.

```css
.navbar-brand {
  color: #222;
  font-size: 22px;
  font-weight: bold;
  letter-spacing: 1px;
  text-decoration: none;
}
```
This sets the site branding style.

#### d) Nav links
```css
.nav-links {
  display: flex;
  gap: 26px;
  margin: auto;
}
```
This arranges the menu links horizontally with equal spacing.

```css
.nav-links a,
.cart {
  color: #222;
  font-size: 14px;
  text-decoration: none;
}
```
This styles both the links and the cart text consistently.

```css
.nav-links a:hover {
  color: #607756;
}
```
This changes the text to green on hover for interactivity.

#### e) Intro / headline section
```css
.intro {
  background: #eef0e9;
  padding: 60px 0;
}
```
The intro section is a calm light-green background with generous space on top and bottom.

```css
.intro p {
  color: #607756;
  font-size: 12px;
  font-weight: bold;
  letter-spacing: 1px;
  text-transform: uppercase;
}
```
This creates the small label above the heading.

```css
.intro h1,
.products h2,
.about h2 {
  font-family: Georgia, serif;
}
```
This uses a more premium serif font for headings.

```css
.intro h1 {
  font-size: 45px;
  margin: 10px 0 14px;
}
```
This creates the large headline.

#### f) Product cards
```css
.product-card {
  border: 1px solid #ddd;
  height: 100%;
  padding: 14px;
}
```
This gives each product card its border and spacing.

```css
.product-card img {
  background: #f5f5f2;
  display: block;
  height: 200px;
  margin-bottom: 15px;
  object-fit: contain;
  width: 100%;
}
```
This ensures each product image looks neat and consistent.

```css
.product-card h3 {
  font-size: 16px;
  margin: 0 0 10px;
}
```
This creates product title styling.

```css
.product-card p {
  font-weight: bold;
  margin-bottom: 14px;
}
```
This makes the product price bold.

#### g) About and footer
```css
.about {
  background: #f1f2ec;
  padding: 40px 0;
}
```
This gives the brand story section a soft neutral tone.

```css
footer {
  background: #222;
  color: #fff;
  font-size: 13px;
  padding: 24px 0;
}
```
This creates a dark footer with white text and compact size.

#### h) Mobile responsive rules
```css
@media (max-width: 767.98px) {
  .navbar {
    flex-wrap: wrap;
  }

  .navbar-brand {
    margin-right: auto;
  }

  .navbar-toggler {
    background: transparent;
    border: 0;
    display: block;
    font-size: 25px;
    margin-right: 15px;
    order: 2;
  }

  .cart {
    order: 3;
  }

  .nav-links {
    display: none;
    flex-basis: 100%;
    flex-direction: column;
    gap: 12px;
    margin: 12px 0 15px;
    order: 4;
  }

  .nav-toggle:checked ~ .nav-links {
    display: flex;
  }

  .intro {
    padding: 45px 0;
  }

  .intro h1 {
    font-size: 36px;
  }

  .product-card img {
    height: 260px;
  }
}
```
This makes the nav menu collapse and become vertical on mobile. It also makes headings smaller and images larger so they remain readable on a small screen.

---

### 5.5 What the Bootstrap classes are doing

Bootstrap is a free CSS framework that gives you ready-made layout and design classes. It is like a toolkit for building modern pages faster.

#### 1. `.container`
This creates a centered fixed-width layout. It keeps content from stretching all the way across the screen.

Example:
```html
<nav class="navbar container">
```
This means: “Put the nav content inside a centered width container.”

#### 2. `.row`
This creates a horizontal row for columns.

Example:
```html
<div class="container row align-items-center">
```
The content inside becomes a flex row.

#### 3. `.col`
This creates one column in a grid system.

Example:
```html
<div class="col">
  <article class="product-card"> ... </article>
</div>
```
Each product sits inside a grid column.

#### 4. `.col-md-6`
This means: “Use 6 out of 12 columns on medium screens and above.”

Example:
```html
<div class="col-md-6">
```
This creates a two-column hero layout on medium and larger screens.

#### 5. `.row-cols-1`, `.row-cols-sm-2`, `.row-cols-lg-4`
These decide how many product cards appear per row:
- `row-cols-1` = 1 column on small screens
- `row-cols-sm-2` = 2 columns on small+ screens
- `row-cols-lg-4` = 4 columns on large screens

This is why product cards arrange automatically in different screen sizes.

#### 6. `.g-4`
This adds gutter spacing between grid columns, like horizontal and vertical space between products.

#### 7. `.btn`
This is the base button class. It gives a button common styling, like padding and border radius.

#### 8. `.btn-dark`
A dark button with white text.

Example:
```html
<a class="btn btn-dark" href="#products">Shop now</a>
```
This looks like a strong primary action button.

#### 9. `.btn-outline-dark`
A bordered dark button with dark text. It looks lighter than a filled button.

Example:
```html
<a href="product.html" class="btn btn-outline-dark btn-sm">View product</a>
```
This is common for secondary actions like “View product”.

#### 10. `.btn-sm`
This makes the button smaller.

#### 11. `.align-items-center`
This vertically centers items inside a flex row.

Example:
```html
<div class="container row align-items-center">
```
It keeps the text and image aligned nicely in the hero section.

#### 12. `.justify-content-between`
This pushes items to the left and right ends of a flex container.

Example in custom CSS we used it manually, but Bootstrap also provides it for layouts.

#### 13. `.form-select`
This is Bootstrap’s styled select box for dropdowns.

Example:
```html
<select class="form-select" id="quantity">
```
It gives the quantity dropdown a consistent form appearance.

#### 14. `.bi bi-list`
This is not a Bootstrap layout class — it is from Bootstrap Icons. It adds the hamburger menu icon.

Example:
```html
<label class="navbar-toggler" for="nav-toggle"><i class="bi bi-list"></i></label>
```
This draws a menu icon for mobile navigation.

#### 15. `.text-center`
This centers text horizontally. It is often used in simple layouts, although not heavily used in these pages.

#### 16. `.d-flex`
This sets `display: flex` on an element.

Example in bootstrap usage:
```html
<div class="d-flex">
```
This is used to place items side by side quickly.

---

### 5.6 The most important idea to remember

- HTML creates structure.
- CSS makes it look beautiful.
- Bootstrap gives ready-made design classes.
- Custom CSS gives the unique brand style.
- Media queries make the page responsive on mobile.

In other words:

> HTML says what the page contains, CSS says how it looks, Bootstrap speeds up layout work, and media queries help it adapt to different screen sizes.

---

## 6) Responsive design: what viva may ask

### Q: What is responsive design?
Answer:

> Responsive design means the website adapts to different screen sizes such as phones, tablets, and desktops while keeping the layout readable and usable.

### Q: How do you know the page is responsive?
Because:

- the navigation changes on smaller screens
- product cards reduce in number per row on mobile
- the page still stays readable and centered
- images and blocks resize properly

### Q: Why do the layout changes on smaller screens?
Because mobile users have less space, so the design must become simpler and stacked vertically.

---

## 7) Important design choices in these pages

### Clean layout
A clean layout helps users focus on the products.

- enough spacing between sections
- simple typography
- balanced use of white and muted colors
- not too many distractions

### Neutral/soft colors
The pages use soft creams, green accents, and dark text to create a calm and trustworthy shopping environment.

This matches a household essentials brand because it feels practical and friendly.

### Product-first design
The focus is always on the product. The user sees the item name, image, and price first.

This is important in ecommerce because buying decisions are often made quickly by visual scanning.

### Consistency
The same branding style is used across both pages.

- same navigation
- same color palette
- same logo style
- same typography choices
- same footer

This consistency makes the site look professional.

---

## 8) Common viva questions and strong answers

### Q1: What is this website?
Answer:

> It is a static ecommerce website for household essentials. It displays products and gives the user a shopping-style layout.

### Q2: Why is it called a static website?
Answer:

> Because it is only for front-end design and display. There is no real backend, database, or online checkout logic.

### Q3: What is the purpose of the navbar?
Answer:

> It helps users move around the site quickly, and it gives the page a clear professional structure.

### Q4: Why are there product cards?
Answer:

> Product cards let the user see multiple items at a glance with image, name, and price information.

### Q5: Why use a hero section?
Answer:

> It creates the first impression and explains what the brand sells.

### Q6: Why is the site responsive?
Answer:

> So that it looks good on mobile phones, tablets, and desktops.

### Q7: Why are the buttons not functional?
Answer:

> In this assignment, the focus is on front-end design, not full functionality. It is a static layout made for learning and visual design.

### Q8: Why is the product detail page important?
Answer:

> It gives deeper product information and simulates the real shopping experience before purchase.

### Q9: What is the difference between Lab 2 and Assignment 2?
Answer:

> Lab 2 is a basic practice page, while Assignment 2 is a more complete ecommerce site with branding, a larger hero section, more product content, and a dedicated product detail page.

### Q10: Why do these pages use a simple color palette?
Answer:

> The colors are simple, neutral, and professional. They create trust and match the theme of home and household essentials.

---

## 9) Simple 30-second summary to memorize

### For Lab 2
> Lab 2 is a basic responsive product store page. It contains a navigation bar, product cards, an about section, and a footer. It teaches how to organize content and make the layout work on different screen sizes.

### For Assignment 2
> Assignment 2 is a more advanced ecommerce landing page for a household product brand. It has a promotional bar, hero section, product grid, branding, and a product detail page. It demonstrates modern front-end design and responsiveness.

---

## 10) Final viva strategy

When the viva begins, do not speak like a coder only. Speak like a designer and presenter.

Use language like:

- “This section helps users understand the brand.”
- “This layout makes the products easy to browse.”
- “The design is responsive so it works on mobile and desktop.”
- “The site uses a clean and consistent visual style.”
- “This page focuses on product presentation and user experience.”

That is enough for a viva examiner. They usually want to hear that you understand the purpose and design logic, not the exact code syntax.

---

## 11) Very short cheat sheet

- HTML = structure
- CSS = styling
- Bootstrap = ready-made layout framework
- Responsive = adjusts for screen size
- Nav bar = helps people move around
- Product cards = show products neatly
- Hero section = first big visual impression
- About section = tells brand story
- Footer = closing section with branding/footer info
- Static page = no real backend logic

---

If you memorize only 5 things, memorize these:

1. These are ecommerce-style front-end pages.
2. The pages are designed to show products clearly and professionally.
3. Bootstrap helps with responsive layout.
4. CSS creates the visual identity and spacing.
5. The design is user-focused, simple, and mobile-friendly.

This will be enough to answer most viva questions confidently.
