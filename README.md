# ShopMax - Premium E-Commerce HTML Template

<p align="center">
  <img src="https://img.shields.io/badge/Version-1.0.0-blue.svg" alt="Version">
  <img src="https://img.shields.io/badge/License-MIT-green.svg" alt="License">
  <img src="https://img.shields.io/badge/HTML5-CSS3-orange.svg" alt="Technologies">
</p>

> A modern, responsive e-commerce HTML template built with Bootstrap 5, featuring a professional design suitable for online stores of any size.

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Pages](#pages)
- [Customization](#customization)
- [Browser Support](#browser-support)
- [License](#license)

## ✨ Features

### 🎨 Design Features
- **Modern & Clean Design** - Professional e-commerce aesthetic
- **Fully Responsive** - Looks great on all devices (mobile, tablet, desktop)
- **RTL Support** - Right-to-left language support
- **Dark Mode Ready** - Pre-built dark theme support
- **Multiple Color Schemes** - 8 color options (blue, purple, green, red, orange, pink, teal, indigo)

### 🛒 E-Commerce Features
- Product Grid & List Views
- Shopping Cart (Offcanvas)
- Wishlist Functionality
- Product Quick View
- Category Filtering
- Price Range Filter
- Color & Size Filters
- Brand Filtering
- Top Rated Products Widget
- Product Badges (New, Sale, Hot)
- Breadcrumb Navigation

### ⚡ Technical Features
- **Lazy Loading** - Images load on demand for better performance
- **CSS Variables** - Easy customization via CSS custom properties
- **Modular Code** - Clean, organized CSS and JavaScript
- **Accessible** - ARIA labels and keyboard navigation
- **SEO Friendly** - Semantic HTML structure

## 🛠 Tech Stack

| Technology | Purpose |
|------------|---------|
| HTML5 | Semantic markup |
| CSS3 | Styling with variables |
| Bootstrap 5.3 | UI framework |
| JavaScript (ES6+) | Interactivity |
| Swiper JS | Carousels & sliders |
| Font Awesome 6 | Icons |
| Google Fonts | Typography (Inter, Poppins) |

## 📁 Project Structure

```
E-commerce-html-template/
├── assets/
│   ├── css/
│   │   ├── components.css     # Reusable component styles
│   │   ├── reset.css          # CSS reset/normalize
│   │   ├── styles.css         # Main template styles
│   │   ├── utilities.css      # Utility classes
│   │   └── variables.css      # CSS custom properties
│   ├── images/
│   │   ├── favicon.svg        # Site favicon
│   │   └── *.webp             # Product & banner images
│   └── js/
│       └── main.js            # Main JavaScript file
├── index.html                 # Home page
├── index-2.html              # Home page v2
├── index-3.html              # Home page v3
├── shop.html                 # Shop/Products page
├── product.html              # Product detail page
├── cart.html                 # Shopping cart
├── checkout.html             # Checkout page
├── blog-grid.html            # Blog grid
├── blog-single.html          # Blog single post
├── about.html                # About us
├── contact.html              # Contact page
├── faq.html                  # FAQ page
├── login.html                # Login page
├── register.html             # Registration page
├── 404.html                  # 404 error page
└── README.md                 # This file
```

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- A code editor (VS Code recommended)
- Live Server extension for local development

### Installation

1. **Clone or Download**
   ```bash
   git clone https://github.com/your-repo/E-commerce-html-template.git
   ```

2. **Open in Browser**
   - Double-click `index.html` to open directly
   - OR use a local server:
     ```bash
     # If you have Python installed
     python -m http.server 8000
     
     # If you have Node.js installed
     npx serve
     ```

3. **Start Development**
   - Edit HTML files to customize content
   - Modify CSS variables in `variables.css` to change colors
   - Add your own images to `assets/images/`

## 📄 Pages

| Page | Description |
|------|-------------|
| [`index.html`](index.html) | Main homepage with hero, featured products, and categories |
| [`shop.html`](shop.html) | Product listing with sidebar filters |
| [`product.html`](product.html) | Single product detail with gallery |
| [`cart.html`](cart.html) | Shopping cart view |
| [`checkout.html`](checkout.html) | Checkout process |
| [`blog-grid.html`](blog-grid.html) | Blog posts grid |
| [`about.html`](about.html) | About company |
| [`contact.html`](contact.html) | Contact form |
| [`faq.html`](faq.html) | Frequently asked questions |
| [`login.html`](login.html) | User login |
| [`register.html`](register.html) | New user registration |

## 🎨 Customization

### Changing Colors

Edit `assets/css/variables.css`:

```css
:root {
  /* Change primary color */
  --color-primary: #2563eb;
  --color-primary-light: #3b82f6;
  --color-primary-dark: #1d4ed8;
  
  /* Change text colors */
  --text-primary: #111827;
  --text-secondary: #4b5563;
}
```

### Using Color Schemes

Add `data-color-scheme` attribute to `<html>` tag:

```html
<html data-color-scheme="purple">
<html data-color-scheme="green">
<html data-color-scheme="red">
<html data-color-scheme="pink">
```

### Enabling Dark Mode

Add `data-theme="dark"` attribute to `<html>` tag:

```html
<html data-theme="dark">
```

## 🌐 Browser Support

| Browser | Supported Versions |
|---------|-------------------|
| Chrome | 90+ |
| Firefox | 88+ |
| Safari | 14+ |
| Edge | 90+ |
| Opera | 76+ |

## 📝 License

This template is for educational and personal use. Images are placeholder images from Unsplash and should be replaced with your own licensed images for production use.

---

<p align="center">Built with ❤️ by <a href="#">Dawood</a></p>
