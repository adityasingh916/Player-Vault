# 🎮 Player Vault - ASOS Storefront

## 🔰 Project Overview

Player Vault is a beginner-friendly front-end web application that simulates a modern e-commerce storefront. We use real data pulled live from the internet so users can browse real clothing, search for specific items, and add them to a shopping cart! 

This project was carefully built using extremely clean and simple logic, making it easy to explain to examiners during a viva exam. Instead of incredibly complex code, it demonstrates standard JavaScript loops, API connections, and the highly-organized "Separation of Concerns" file structure!

## 🔌 API Reference
**ASOS RapidAPI v2:** [https://rapidapi.com/apidojo/api/asos2/](https://rapidapi.com/apidojo/api/asos2/)
(We use the `products/v2/list` endpoint to fetch real clothing data like titles, prices, and images based on hardcoded category IDs).

## 💡 Key Features & Logic
To fulfill the project requirements while remaining easily explainable for beginners, the logic works as follows:

* **Separated Logic Files:** The code is cleanly divided into 4 specific JavaScript files (`data.js`, `cart.js`, `search.js`, and `ui.js`) that all share simple global variables exactly like a textbook example.
* **Basic Text Searching:** We find items by keyword using a standard `for` loop combined with `indexOf()` to instantly filter the clothing array.
* **Grid Rendering:** We use `innerHTML` to inject HTML strings, seamlessly painting the screen with products.
* **Shopping Cart Array:** We push specific clothing objects into a simple `myCart` array and use `Math.round()` in a basic loop to calculate the exact total price!

## 🛠️ Technologies Used
* HTML5
* CSS3 (Flexbox & CSS Grid)
* Vanilla JavaScript (Fetch API, standard logic loops, HTML injection)

## 🚀 How to Run
Simply clone or download this repository, open the `COding` folder, and launch the `index.html` file in any web browser! Your Javascript will automatically boot up those 4 files and make the connection!

---
*Prepared specifically to be simple, effective, and Viva-ready!*