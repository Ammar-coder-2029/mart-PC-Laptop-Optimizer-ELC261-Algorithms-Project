// ============================================================
// ELC261 — Design & Analysis of Algorithms
// Pure Algorithms Module (4 Core Syllabus Algorithms)
// Uses PRICE_UNIT = 500 from data.js to scale EGP prices.
// ============================================================

/**
 * Helper: Computes an item's average integer utility score
 * across the selected categories (defaults to "engineering").
 */
function getItemScore(item, fieldKeys) {
    let keys = fieldKeys;
    if (!keys || keys.length === 0) {
        keys = ["engineering"];
    }

    let total = 0;
    for (let i = 0; i < keys.length; i++) {
        const key = keys[i];
        total += item.scores && item.scores[key] ? item.scores[key] : 0;
    }
    return Math.round(total / keys.length);
}

/**
 * Helper: Scales a price in EGP into DP weight units (1 unit = 500 EGP).
 */
function toWeight(price) {
    return Math.floor(price / PRICE_UNIT);
}

// ============================================================
// 1. GROUP KNAPSACK — BOTTOM-UP DP TABULATION (PC BUILD)
// ============================================================

/**
 * Picks 1 optimal component from each PC category (CPU, GPU, RAM, Storage)
 * without exceeding the given budget.
 * Time Complexity:  O(n * W * k) where k = items per group
 * Space Complexity: O(n * W)
 */
function solveGroupKnapsackTabulation(categories, budget, fieldKeys) {
    const n = categories.length;
    const W = toWeight(budget);

    // dp[i][w] = max score using first i groups within capacity w (-1 = invalid)
    const dp = [];
    const choice = [];
    for (let i = 0; i <= n; i++) {
        dp[i] = new Array(W + 1).fill(-1);
        choice[i] = new Array(W + 1).fill(null);
    }

    // Base case: 0 groups yields score 0 for any capacity w
    for (let w = 0; w <= W; w++) {
        dp[0][w] = 0;
    }

    // Fill the DP table row by row (one row per component category)
    for (let i = 1; i <= n; i++) {
        const group = categories[i - 1];
        for (let w = 0; w <= W; w++) {
            for (let j = 0; j < group.items.length; j++) {
                const item = group.items[j];
                const weight = toWeight(item.price);
                const value = getItemScore(item, fieldKeys);

                if (weight <= w && dp[i - 1][w - weight] !== -1) {
                    const candidate = dp[i - 1][w - weight] + value;
                    if (candidate > dp[i][w]) {
                        dp[i][w] = candidate;
                        choice[i][w] = item;
                    }
                }
            }
        }
    }

    // No valid full PC build fits inside the budget
    if (dp[n][W] === -1) {
        return {
            maxScore: 0,
            totalCost: 0,
            selectedItems: []
        };
    }

    // Traceback from dp[n][W] to recover the chosen component from each group
    const selectedItems = [];
    let currW = W;
    let totalCost = 0;

    for (let i = n; i >= 1; i--) {
        const picked = choice[i][currW];
        const score = getItemScore(picked, fieldKeys);

        selectedItems.unshift({
            categoryKey: categories[i - 1].key,
            categoryTitle: categories[i - 1].title,
            shortLabel: categories[i - 1].shortLabel || categories[i - 1].key.toUpperCase(),
            item: picked,
            score: score
        });

        totalCost += picked.price;
        currW -= toWeight(picked.price);
    }

    return {
        maxScore: dp[n][W],
        totalCost: totalCost,
        selectedItems: selectedItems
    };
}

// ============================================================
// 2. CLASSIC 0/1 KNAPSACK — BOTTOM-UP DP TABULATION (ACCESSORIES)
// ============================================================

/**
 * Selects the optimal subset of accessories using remaining budget.
 * Time Complexity:  O(n * W)
 * Space Complexity: O(n * W)
 */
function solve01KnapsackTabulation(items, budget, fieldKeys) {
    const n = items.length;
    const W = toWeight(budget);

    // dp[i][w] = max score using first i accessories within capacity w
    const dp = [];
    for (let i = 0; i <= n; i++) {
        dp[i] = new Array(W + 1).fill(0);
    }

    // Fill the DP table: exclude vs include each accessory 
    for (let i = 1; i <= n; i++) {
        const item = items[i - 1];
        const weight = toWeight(item.price);
        const value = getItemScore(item, fieldKeys);

        for (let w = 0; w <= W; w++) {
            dp[i][w] = dp[i - 1][w];
            if (weight <= w) {
                const includeVal = dp[i - 1][w - weight] + value;
                if (includeVal > dp[i][w]) {
                    dp[i][w] = includeVal;
                }
            }
        }
    }

    // Traceback from dp[n][W] to collect the selected accessories
    const selectedItems = [];
    let currW = W;
    let totalCost = 0;

    for (let i = n; i >= 1; i--) {
        if (dp[i][currW] !== dp[i - 1][currW]) {
            const item = items[i - 1];
            const score = getItemScore(item, fieldKeys);

            selectedItems.unshift({
                item: item,
                score: score
            });

            totalCost += item.price;
            currW -= toWeight(item.price);
        }
    }

    return {
        maxScore: dp[n][W],
        totalCost: totalCost,
        selectedItems: selectedItems
    };
}

// ============================================================
// 3. BINARY SEARCH — AFFORDABLE LAPTOP CUTOFF
// ============================================================

/**
 * Finds the last index in a price-sorted array where price <= budget.
 * Returns -1 if no laptop fits within the budget.
 * Time Complexity: O(log n)
 */
function binarySearchAffordableIndex(sortedByPrice, budget) {
    let low = 0;
    let high = sortedByPrice.length - 1;
    let answer = -1;

    while (low <= high) {
        const mid = Math.floor((low + high) / 2);
        if (sortedByPrice[mid].price <= budget) {
            answer = mid;
            low = mid + 1;
        } else {
            high = mid - 1;
        }
    }

    return answer;
}

// ============================================================
// 4. MERGE SORT — DIVIDE & CONQUER RANKING
// ============================================================

/**
 * Standard Divide & Conquer Merge Sort using a custom comparator.
 * Time Complexity:  O(n log n)
 * Space Complexity: O(n)
 */
function mergeSort(arr, compareFn) {
    if (arr.length <= 1) {
        return arr.slice();
    }

    const mid = Math.floor(arr.length / 2);
    const left = mergeSort(arr.slice(0, mid), compareFn);
    const right = mergeSort(arr.slice(mid), compareFn);

    return mergeArrays(left, right, compareFn);
}

function mergeArrays(left, right, compareFn) {
    const merged = [];
    let i = 0;
    let j = 0;

    while (i < left.length && j < right.length) {
        if (compareFn(left[i], right[j]) <= 0) {
            merged.push(left[i]);
            i++;
        } else {
            merged.push(right[j]);
            j++;
        }
    }

    while (i < left.length) {
        merged.push(left[i]);
        i++;
    }
    while (j < right.length) {
        merged.push(right[j]);
        j++;
    }

    return merged;
}