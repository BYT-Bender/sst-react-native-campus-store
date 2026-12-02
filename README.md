# CampusStore - Assignments 1-5

## Overview

CampusStore is an Expo and React Native app for browsing everyday campus essentials. Its dark interface and blue accents create a cohesive visual identity for a student-focused mobile experience. A clear layout helps present campus information and category discovery in one place.

## A1 Home Screen

The home screen includes the CampusStore name, the tagline “Ready for your next class,” and the SST Campus location. A search field sits above a scrollable “Shop by Category” section with a short introduction.

The screen uses React Native components, `StyleSheet`, Flexbox, and safe area spacing to organize its content.

<img src="assets/screenshots/a1-home.jpeg" alt="CampusStore home screen" width="300" />

## A2 Interactive Categories

The home screen adds a controlled search field with a clear action and a search preview. Four campus categories appear as image cards, with each card showing a category image and name. Selecting a category displays its name and a short message in an alert.

<img src="assets/screenshots/a2-home.jpeg" alt="CampusStore home screen with interactive category cards" width="300" />
<img src="assets/screenshots/a2-alert.jpeg" alt="CampusStore Stationery category alert" width="300" />

## A3 Category Navigation

Home and Explore are available as tabs. Selecting a category opens a detail screen for that category, with its name and a message indicating that products are coming next. Invalid category IDs display a category-not-found message.

<img src="assets/screenshots/a3-category-detail.jpeg" alt="A3 Stationery category detail screen" width="300" />
<img src="assets/screenshots/a3-category-not-found.jpeg" alt="A3 category not found screen" width="300" />

## A4 Category Products

The category detail screen displays products associated with the selected category. Product cards show each item’s image, name, quantity, and price. Selecting ADD displays an alert for that product.

<img src="assets/screenshots/a4-stationery.jpeg" alt="A4 Stationery product list" width="300" />
<img src="assets/screenshots/a4-snack-break.jpeg" alt="A4 Snack Break product list" width="300" />
<img src="assets/screenshots/a4-study-gear.jpeg" alt="A4 Study Gear product list" width="300" />
<img src="assets/screenshots/a4-water-bottles.jpeg" alt="A4 Water Bottles product list" width="300" />
<img src="assets/screenshots/a4-stationery-add-alert.jpeg" alt="A4 Stationery screen with the A5 Grid Notebook cart alert" width="300" />

## A5 Product Catalog

Category products are displayed in a two-column `FlatList`. The list shows the selected category and product count, and each product card uses its product ID as a stable key. Categories with no products display an empty-catalog message, while invalid category IDs display a category-not-found message.

<img src="assets/screenshots/a5-product-catalog.jpeg" alt="A5 category product catalog displayed in a two-column list" width="300" />
