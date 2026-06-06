# Selenium Practise App Test Plan

## Application Overview

Test plan for the Selenium Practise shopping site at https://rahulshettyacademy.com/seleniumPractise/#/. Covers home page load, search, cart actions, quantity controls, and navigation.

## Test Scenarios

### 1. Selenium Practise Functional Tests

**Seed:** `tests/seed.spec.ts`

#### 1.1. Home page loads and displays main UI elements

**File:** `specs/seleniumPractise.test.plan.md`

**Steps:**
  1. Open the browser and navigate to https://rahulshettyacademy.com/seleniumPractise/#/.
    - expect: The page title is "GreenKart - veg and fruits kart".
    - expect: The URL includes the home route #/.
    - expect: The search input is visible with placeholder "Search for Vegetables and Fruits".
    - expect: The header contains links for "Top Deals", "Flight Booking", and "Cart".
    - expect: The product grid contains items such as "Brocolli - 1 Kg", "Cauliflower - 1 Kg", and "Cucumber - 1 Kg".

#### 1.2. Search filters products by keyword

**File:** `specs/seleniumPractise.test.plan.md`

**Steps:**
  1. Type "bro" into the search field.
    - expect: The visible product list is filtered to show only "Brocolli - 1 Kg".
    - expect: Non-matching products are hidden from the product grid.
  2. Clear the search field.
    - expect: The full product list returns.
    - expect: All product cards are visible again.

#### 1.3. Search handles no-match input

**File:** `specs/seleniumPractise.test.plan.md`

**Steps:**
  1. Enter a search term that does not match any products, such as "xyz".
    - expect: No products are displayed in the product grid.
    - expect: The page remains stable and no unexpected products appear.

#### 1.4. Add a product to the cart and verify cart summary

**File:** `specs/seleniumPractise.test.plan.md`

**Steps:**
  1. From the home page, click the first product's "ADD TO CART" button.
    - expect: The cart count updates to 1 in the cart icon.
    - expect: The cart summary updates to show 1 item and the correct price, such as "Items:1 Price:120".
  2. Click the cart icon to open the cart preview.
    - expect: The cart preview displays the added product name, quantity, and price.
    - expect: The preview includes a checkout action such as "PROCEED TO CHECKOUT".

#### 1.5. Verify quantity controls enforce minimum value

**File:** `specs/seleniumPractise.test.plan.md`

**Steps:**
  1. Click the minus/decrement button when quantity is 1.
    - expect: The quantity remains at 1 and does not go below the minimum value.
  2. Click the plus/increment button.
    - expect: The quantity value increases by 1.

#### 1.6. Cart preview shows item details and checkout action

**File:** `specs/seleniumPractise.test.plan.md`

**Steps:**
  1. Click the cart icon to reveal the cart preview panel.
    - expect: The cart preview shows the product item and quantity.
    - expect: The cart preview contains a visible checkout action like "PROCEED TO CHECKOUT".

#### 1.7. Top Deals navigation opens the offers page

**File:** `specs/seleniumPractise.test.plan.md`

**Steps:**
  1. Click the "Top Deals" link in the header.
    - expect: The browser navigates to the offers route, such as https://rahulshettyacademy.com/seleniumPractise/#/offers.
    - expect: The offers page displays appropriate deal content or a deals header.
