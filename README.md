# 💻 Smart PC & Laptop Optimizer

A web-based recommendation engine developed for the **ELC261 Algorithms** course at **Badr University in Cairo (BUC)**. It helps users find the optimal custom PC build or laptop + accessories bundle for any given budget using classical algorithmic optimization techniques.

🔗 **Live Demo:** [Try it on GitHub Pages](https://ammar-coder-2029.github.io/smart-pc-optimizer/)

---

## 🚀 Core Algorithms Implemented

| Feature | Algorithm | Purpose |
| :--- | :--- | :--- |
| **Custom PC Builder** | **Group Knapsack (DP Tabulation)** | Selects the highest-performing component combination across hardware categories within budget. |
| **Laptop Accessories** | **0/1 Knapsack (DP Tabulation)** | Maximizes accessory bundle value without exceeding the remaining budget. |
| **Value Ranking** | **Merge Sort** | Sorts recommendations efficiently by performance-to-price ratio (`O(n log n)`). |
| **Budget Filtering** | **Binary Search** | Quickly filters affordable laptops within budget (`O(log n)`). |

---

## ⚙️ Engineering Highlights

* **Price Scaling Optimization:** Applied a scaling factor (`1 unit = 500 EGP`) to shrink the DP table dimensions, significantly improving execution speed and memory efficiency.
* **Algorithmic Comparison:** Includes a performance and optimality comparison evaluating **Dynamic Programming** against **Brute Force** and **Greedy** approaches.
* **Offline-Compatible & Modular:** Runs directly in the browser with zero backend dependencies.

---

## 📂 Project Structure

```text
smart-pc-optimizer/
├── index.html      # Main UI layout & Tailwind styling
├── data.js         # Hardware components, laptops, and accessories dataset
├── algorithms.js   # Core implementations (Group Knapsack, 0/1 Knapsack, Merge Sort, Binary Search)
└── app.js          # DOM manipulation, state management, and event handling
