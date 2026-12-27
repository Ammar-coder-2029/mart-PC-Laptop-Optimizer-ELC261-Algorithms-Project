// ============================================================
// Smart PC & Laptop Optimizer (ELC261) — UI & Event Wiring
// ============================================================

let selectedLaptopId = null;

document.addEventListener("DOMContentLoaded", function () {
    startTypewriter();
    setupSectionObserver();
    setupOptimizerListeners();
    renderTeamCards();

    // Run an initial optimization immediately on load
    runOptimization();
});

// ============================================================
// 1. TYPEWRITER ANIMATION (HERO SECTION)
// ============================================================

function startTypewriter() {
    const target = document.getElementById("typewriter-text");
    if (!target) return;

    const phrases = [
        "> Dynamic Programming | 0/1 Knapsack",
        "> Group Knapsack | Optimal PC Build",
        "> Binary Search & Merge Sort | Laptop Ranking"
    ];

    let phraseIndex = 0;
    let charIndex = phrases[0].length;
    let isDeleting = true;

    function tick() {
        const current = phrases[phraseIndex];

        if (isDeleting) {
            charIndex--;
            target.textContent = current.substring(0, charIndex);
            if (charIndex <= 0) {
                isDeleting = false;
                phraseIndex = (phraseIndex + 1) % phrases.length;
                setTimeout(tick, 350);
                return;
            }
            setTimeout(tick, 24);
        } else {
            charIndex++;
            target.textContent = current.substring(0, charIndex);
            if (charIndex >= current.length) {
                isDeleting = true;
                setTimeout(tick, 1700);
                return;
            }
            setTimeout(tick, 45);
        }
    }

    setTimeout(tick, 1500);
}

// ============================================================
// 2. RIGHT-SIDE SCROLLER NAVBAR (INTERSECTION OBSERVER)
// ============================================================

function setupSectionObserver() {
    const navLinks = document.querySelectorAll("#side-nav .nav-card");
    const sections = document.querySelectorAll("main section[id]");
    if (!navLinks.length || !sections.length) return;

    const baseCardClass = "nav-card w-20 lg:w-24 py-2.5 px-2 rounded-xl border flex flex-col items-center gap-1.5 text-xs text-center transition-all duration-200 ";
    const activeCardClass = baseCardClass + "bg-lime-400 border-lime-300 text-black font-bold shadow-[0_0_24px_rgba(163,230,53,0.55)]";
    const inactiveCardClass = baseCardClass + "bg-neutral-950/95 border-white/15 text-zinc-400 hover:border-lime-400/50 hover:text-zinc-100";

    const activeDotClass = "nav-dot w-2.5 h-2.5 rounded-full bg-white border-2 border-black shadow-[0_0_8px_#ffffff]";
    const inactiveDotClass = "nav-dot w-2.5 h-2.5 rounded-full bg-lime-400 shadow-[0_0_8px_rgba(163,230,53,0.8)]";

    function setActiveNav(sectionId) {
        navLinks.forEach(function (link) {
            const dot = link.querySelector(".nav-dot");
            if (link.getAttribute("data-section") === sectionId) {
                link.className = activeCardClass;
                if (dot) dot.className = activeDotClass;
            } else {
                link.className = inactiveCardClass;
                if (dot) dot.className = inactiveDotClass;
            }
        });
    }

    const observer = new IntersectionObserver(
        function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    setActiveNav(entry.target.id);
                }
            });
        },
        {
            rootMargin: "-35% 0px -45% 0px",
            threshold: 0
        }
    );

    sections.forEach(function (sec) {
        observer.observe(sec);
    });

    // Ensure the last section highlights when scrolled all the way to the bottom
    window.addEventListener("scroll", function () {
        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24) {
            setActiveNav("team");
        }
    }, { passive: true });
}

// ============================================================
// 3. OPTIMIZER CONTROLS
// ============================================================

function setupOptimizerListeners() {
    const budgetInput = document.getElementById("budget-input");
    const presetButtons = document.querySelectorAll(".preset-btn");
    const mobilityRadios = document.querySelectorAll('input[name="mobility"]');
    const categoryCheckboxes = document.querySelectorAll('input[name="category"]');

    function updatePresetHighlight(val) {
        presetButtons.forEach(function (btn) {
            const presetVal = Number(btn.getAttribute("data-preset"));
            if (presetVal === val) {
                btn.className = "preset-btn px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium border border-lime-400/70 bg-lime-400/15 text-lime-300 transition";
            } else {
                btn.className = "preset-btn px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium border border-zinc-700 bg-zinc-900/90 text-zinc-300 hover:border-lime-400/70 hover:text-lime-300 transition";
            }
        });
    }

    presetButtons.forEach(function (btn) {
        btn.addEventListener("click", function () {
            const val = Number(btn.getAttribute("data-preset"));
            budgetInput.value = val;
            updatePresetHighlight(val);
            runOptimization();
        });
    });

    budgetInput.addEventListener("input", function () {
        updatePresetHighlight(Number(budgetInput.value));
        runOptimization();
    });

    budgetInput.addEventListener("keydown", function (e) {
        if (e.key === "Enter") {
            runOptimization();
        }
    });

    mobilityRadios.forEach(function (radio) {
        radio.addEventListener("change", runOptimization);
    });

    categoryCheckboxes.forEach(function (cb) {
        cb.addEventListener("change", function () {
            selectedLaptopId = null;
            runOptimization();
        });
    });
}

function getSelectedFieldKeys() {
    const checked = document.querySelectorAll('input[name="category"]:checked');
    const keys = [];
    checked.forEach(function (cb) {
        keys.push(cb.value);
    });
    if (keys.length === 0) {
        return ["engineering"];
    }
    return keys;
}

function getCategoryLabel(keys) {
    const labels = [];
    for (let i = 0; i < keys.length; i++) {
        labels.push(FIELDS[keys[i]] || keys[i]);
    }
    return labels.join(" + ");
}

function formatEGP(amount) {
    return Number(amount).toLocaleString("en-US") + " EGP";
}

// ============================================================
// 4. CORE OPTIMIZATION EXECUTION & RENDERING
// ============================================================

function runOptimization() {
    const budgetInput = document.getElementById("budget-input");
    const budget = Math.max(0, Math.floor(Number(budgetInput.value) || 0));
    const mobility = document.querySelector('input[name="mobility"]:checked').value;
    const fieldKeys = getSelectedFieldKeys();
    const categoryLabel = getCategoryLabel(fieldKeys);

    if (mobility === "no") {
        renderPcBuildResult(budget, fieldKeys, categoryLabel);
    } else {
        renderMobileBundleResult(budget, fieldKeys, categoryLabel);
    }
}

const HORIZONTAL_ROW_CLASS =
    "flex flex-nowrap gap-4 overflow-x-auto pb-4 snap-x snap-mandatory [&::-webkit-scrollbar]:h-2 [&::-webkit-scrollbar-track]:bg-neutral-900 [&::-webkit-scrollbar-track]:rounded-full [&::-webkit-scrollbar-thumb]:bg-lime-400/80 [&::-webkit-scrollbar-thumb]:rounded-full hover:[&::-webkit-scrollbar-thumb]:bg-lime-400";

function renderPcBuildResult(budget, fieldKeys, categoryLabel) {
    const titleEl = document.getElementById("results-title");
    const badgeEl = document.getElementById("results-badge");
    const summaryEl = document.getElementById("results-summary");
    const bodyEl = document.getElementById("results-body");

    titleEl.textContent = "Optimal Setup \u2014 " + categoryLabel + " Build";
    badgeEl.textContent = "ELC261 \u2022 GROUP KNAPSACK";

    const result = solveGroupKnapsackTabulation(PC_CATEGORIES, budget, fieldKeys);

    if (result.selectedItems.length === 0) {
        let minCost = 0;
        for (let i = 0; i < PC_CATEGORIES.length; i++) {
            let cheapest = Infinity;
            for (let j = 0; j < PC_CATEGORIES[i].items.length; j++) {
                if (PC_CATEGORIES[i].items[j].price < cheapest) {
                    cheapest = PC_CATEGORIES[i].items[j].price;
                }
            }
            minCost += cheapest;
        }

        summaryEl.innerHTML =
            '<span>Total Cost: <strong class="text-zinc-400">0 EGP</strong></span>' +
            '<span>Remaining: <strong class="text-zinc-200">' + formatEGP(budget) + '</strong></span>' +
            '<span>Total Score: <strong class="text-zinc-400">0 pts</strong></span>';

        bodyEl.innerHTML =
            '<div class="rounded-xl border border-amber-500/40 bg-amber-500/10 p-6 text-center space-y-2">' +
                '<p class="text-amber-300 font-semibold text-base">Budget Too Low for a Complete PC Build</p>' +
                '<p class="text-zinc-300 text-sm">A complete PC requires 1 CPU, 1 GPU, 1 RAM, 1 Storage drive, 1 Motherboard, and 1 Cooling System. The minimum possible build costs <strong class="text-lime-400">' + formatEGP(minCost) + '</strong>. Please increase your budget or try one of the presets above.</p>' +
            '</div>';
        return;
    }

    const remaining = budget - result.totalCost;
    summaryEl.innerHTML =
        '<span>Total Cost: <strong class="text-lime-400">' + formatEGP(result.totalCost) + '</strong></span>' +
        '<span>Remaining: <strong class="text-zinc-100">' + formatEGP(remaining) + '</strong></span>' +
        '<span>Total Score: <strong class="text-lime-300">' + result.maxScore + ' pts</strong></span>';

    let cardsHtml = '<div class="' + HORIZONTAL_ROW_CLASS + '">';
    for (let i = 0; i < result.selectedItems.length; i++) {
        const entry = result.selectedItems[i];
        cardsHtml += buildHardwareCardHtml(entry.item, entry.categoryKey, entry.score, categoryLabel, "", false);
    }
    cardsHtml += "</div>";
    bodyEl.innerHTML = cardsHtml;
}

function renderMobileBundleResult(budget, fieldKeys, categoryLabel) {
    const titleEl = document.getElementById("results-title");
    const badgeEl = document.getElementById("results-badge");
    const summaryEl = document.getElementById("results-summary");
    const bodyEl = document.getElementById("results-body");

    titleEl.textContent = "Optimal Setup \u2014 " + categoryLabel + " Mobile Bundle";
    badgeEl.textContent = "ELC261 \u2022 0/1 KNAPSACK";

    // Step 1A: Sort laptops ascending by price via Merge Sort, then filter via Binary Search
    const sortedByPrice = mergeSort(LAPTOPS, function (a, b) {
        return a.price - b.price;
    });

    const cutoffIdx = binarySearchAffordableIndex(sortedByPrice, budget);
    if (cutoffIdx === -1) {
        const cheapestPrice = sortedByPrice.length ? sortedByPrice[0].price : 0;
        summaryEl.innerHTML =
            '<span>Total Cost: <strong class="text-zinc-400">0 EGP</strong></span>' +
            '<span>Remaining: <strong class="text-zinc-200">' + formatEGP(budget) + '</strong></span>' +
            '<span>Total Score: <strong class="text-zinc-400">0 pts</strong></span>';

        bodyEl.innerHTML =
            '<div class="rounded-xl border border-amber-500/40 bg-amber-500/10 p-6 text-center space-y-2">' +
                '<p class="text-amber-300 font-semibold text-base">No Laptops Found Within Budget</p>' +
                '<p class="text-zinc-300 text-sm">Binary Search checked laptops sorted by price and found none at or below <strong class="text-white">' + formatEGP(budget) + '</strong>. The most affordable laptop starts at <strong class="text-lime-400">' + formatEGP(cheapestPrice) + '</strong>.</p>' +
            '</div>';
        return;
    }

    const affordableLaptops = sortedByPrice.slice(0, cutoffIdx + 1);

    // Step 1B: Rank affordable laptops descending by Value-for-Money using Merge Sort
    const rankedLaptops = mergeSort(affordableLaptops, function (a, b) {
        const scoreA = getItemScore(a, fieldKeys);
        const scoreB = getItemScore(b, fieldKeys);
        const ratioA = scoreA / Math.max(1, a.price);
        const ratioB = scoreB / Math.max(1, b.price);
        if (ratioB !== ratioA) {
            return ratioB - ratioA;
        }
        return scoreB - scoreA;
    });

    // Auto-select top-ranked laptop if no valid laptop is currently selected
    let selectedLaptop = null;
    for (let i = 0; i < rankedLaptops.length; i++) {
        if (rankedLaptops[i].id === selectedLaptopId) {
            selectedLaptop = rankedLaptops[i];
            break;
        }
    }
    if (!selectedLaptop) {
        selectedLaptop = rankedLaptops[0];
        selectedLaptopId = selectedLaptop.id;
    }

    const laptopScore = getItemScore(selectedLaptop, fieldKeys);
    const remainingForAccessories = budget - selectedLaptop.price;

    // Step 2: Run Classic 0/1 Knapsack DP on remaining budget for Accessories
    const accResult = solve01KnapsackTabulation(ACCESSORIES, remainingForAccessories, fieldKeys);

    const totalCost = selectedLaptop.price + accResult.totalCost;
    const finalRemaining = budget - totalCost;
    const totalScore = laptopScore + accResult.maxScore;

    summaryEl.innerHTML =
        '<span>Total Cost: <strong class="text-lime-400">' + formatEGP(totalCost) + '</strong></span>' +
        '<span>Remaining: <strong class="text-zinc-100">' + formatEGP(finalRemaining) + '</strong></span>' +
        '<span>Total Score: <strong class="text-lime-300">' + totalScore + ' pts</strong></span>';

    // Step 1 HTML: Affordable Laptops
    let html =
        '<div class="min-w-0 space-y-3">' +
            '<div class="flex flex-wrap items-center justify-between gap-2">' +
                '<h3 class="text-sm font-semibold uppercase tracking-wider text-lime-400">Step 1: Affordable Laptops (Binary Search + Merge Sort by Value/Price)</h3>' +
                '<span class="text-xs text-zinc-400">' + rankedLaptops.length + ' affordable option(s)</span>' +
            '</div>' +
            '<div class="' + HORIZONTAL_ROW_CLASS + '">';

    for (let i = 0; i < rankedLaptops.length; i++) {
        const lap = rankedLaptops[i];
        const score = getItemScore(lap, fieldKeys);
        const isSelected = lap.id === selectedLaptop.id;
        const btnHtml =
            '<button type="button" data-laptop-id="' + lap.id + '" class="select-laptop-btn shrink-0 whitespace-nowrap px-3.5 py-1.5 rounded-lg text-xs font-semibold transition ' +
            (isSelected
                ? 'bg-lime-400 text-black shadow-[0_0_12px_rgba(163,230,53,0.5)]'
                : 'border border-lime-400/50 text-lime-300 hover:bg-lime-400/15') +
            '">' + (isSelected ? "Selected" : "Select Laptop") + "</button>";

        html += buildHardwareCardHtml(lap, "laptop", score, categoryLabel, btnHtml, isSelected);
    }

    html += "</div></div>";

    // Step 2 HTML: Optimal Accessories Bundle
    html +=
        '<div class="min-w-0 space-y-3 pt-2 border-t border-zinc-800/80">' +
            '<div class="flex flex-wrap items-center justify-between gap-2">' +
                '<h3 class="text-sm font-semibold uppercase tracking-wider text-lime-400">Step 2: Optimal Accessories Bundle (0/1 Knapsack DP)</h3>' +
                '<span class="text-xs text-zinc-400">Remaining budget for accessories: <strong class="text-zinc-200">' + formatEGP(remainingForAccessories) + '</strong></span>' +
            '</div>';

    if (accResult.selectedItems.length === 0) {
        html +=
            '<div class="rounded-xl border border-zinc-800 bg-zinc-950/70 p-4 text-xs sm:text-sm text-zinc-400">' +
                'No extra accessories fit inside the remaining <strong class="text-zinc-200">' + formatEGP(remainingForAccessories) + '</strong>. Try increasing your budget or choosing a more affordable laptop above.' +
            '</div>';
    } else {
        html += '<div class="' + HORIZONTAL_ROW_CLASS + '">';
        for (let i = 0; i < accResult.selectedItems.length; i++) {
            const entry = accResult.selectedItems[i];
            html += buildHardwareCardHtml(entry.item, "accessory", entry.score, categoryLabel, "", false);
        }
        html += "</div>";
    }

    html += "</div>";
    bodyEl.innerHTML = html;

    // Bind Select Laptop buttons
    const lapButtons = bodyEl.querySelectorAll(".select-laptop-btn");
    lapButtons.forEach(function (btn) {
        btn.addEventListener("click", function () {
            selectedLaptopId = btn.getAttribute("data-laptop-id");
            runOptimization();
        });
    });
}

function buildHardwareCardHtml(item, iconKey, score, categoryLabel, actionHtml, isHighlighted) {
    const borderClass = isHighlighted
        ? "border-lime-400/80 shadow-[0_0_18px_rgba(163,230,53,0.22)]"
        : "border-zinc-800 hover:border-lime-400/45";

    return (
        '<div class="shrink-0 w-[300px] sm:w-[360px] lg:w-[390px] snap-start rounded-xl border ' + borderClass + ' bg-neutral-950 p-5 sm:p-6 flex items-center gap-4 sm:gap-5 transition">' +
            '<div class="w-16 h-16 sm:w-20 sm:h-20 shrink-0 rounded-xl border border-lime-400/30 bg-gradient-to-br from-zinc-900 to-black flex items-center justify-center">' +
                getHardwareSvg(iconKey) +
            '</div>' +
            '<div class="min-w-0 flex-1 space-y-2">' +
                '<div class="flex items-start justify-between gap-2">' +
                    '<h4 class="text-white font-bold text-base sm:text-lg truncate">' + escapeHtml(item.name) + '</h4>' +
                    (actionHtml || "") +
                '</div>' +
                '<p class="text-zinc-400 text-xs sm:text-sm truncate">' + escapeHtml(item.specs) + '</p>' +
                '<div class="flex items-center gap-3 pt-1">' +
                    '<span class="text-lime-400 font-bold text-sm sm:text-base shrink-0">' + formatEGP(item.price) + '</span>' +
                    '<div class="flex-1 h-2.5 rounded-full bg-zinc-800 overflow-hidden">' +
                        '<div class="h-full rounded-full bg-lime-400 shadow-[0_0_8px_rgba(163,230,53,0.65)]" style="width:' + score + '%"></div>' +
                    '</div>' +
                    '<span class="text-xs sm:text-sm font-semibold text-zinc-200 shrink-0">' + score + '%</span>' +
                '</div>' +
                '<p class="text-xs text-zinc-500">Category: ' + escapeHtml(categoryLabel) + '</p>' +
            '</div>' +
        '</div>'
    );
}

// ============================================================
// 5. TEAM CARDS RENDERER
// ============================================================

function renderTeamCards() {
    const grid = document.getElementById("team-grid");
    if (!grid || typeof TEAM_MEMBERS === "undefined") return;

    let html = "";
    for (let i = 0; i < TEAM_MEMBERS.length; i++) {
        const m = TEAM_MEMBERS[i];
        const avatarContent = m.photo
            ? '<img src="' + escapeHtml(m.photo) + '" alt="' + escapeHtml(m.name) + '" class="w-full h-full object-cover rounded-full" />'
            : '<svg class="w-16 h-16 text-lime-400" viewBox="0 0 64 64" fill="currentColor">' +
                  '<circle cx="32" cy="23" r="11" />' +
                  '<path d="M14 54c0-10 8-17 18-17s18 7 18 17H14z" opacity="0.55" />' +
              '</svg>';

        html +=
            '<div class="bg-gradient-to-b from-neutral-950 to-black border border-lime-400/55 shadow-[0_0_28px_rgba(163,230,53,0.16)] rounded-2xl p-6 min-h-[300px] flex flex-col items-center text-center justify-between gap-5">' +
                '<div class="w-24 h-24 rounded-full border-2 border-lime-400 bg-zinc-950 shadow-[0_0_24px_rgba(163,230,53,0.4)] flex items-center justify-center overflow-hidden">' +
                    avatarContent +
                '</div>' +
                '<div class="space-y-3">' +
                    '<h3 class="text-base sm:text-lg font-bold text-white leading-snug">' + escapeHtml(m.name) + '</h3>' +
                    '<span class="inline-block px-3.5 py-1 rounded-full text-xs font-mono border border-lime-400/45 bg-lime-400/10 text-lime-300">ID: ' + escapeHtml(m.id) + '</span>' +
                '</div>' +
                '<div class="w-full pt-3.5 border-t border-zinc-800/80 flex items-center justify-between text-xs text-zinc-500 text-left">' +
                    '<span>Computer Engineering<br/>Department</span>' +
                    '<span class="text-lime-400/85">' + getTeamFooterIcon(m.icon) + '</span>' +
                '</div>' +
            '</div>';
    }

    grid.innerHTML = html;
}

// ============================================================
// 6. CLEAN SVG ICONS & ESCAPE HELPER
// ============================================================

function escapeHtml(str) {
    return String(str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

function getHardwareSvg(key) {
    if (key === "cpu") {
        return '<svg class="w-9 h-9 text-lime-400" fill="none" stroke="currentColor" stroke-width="1.6" viewBox="0 0 24 24"><rect x="7" y="7" width="10" height="10" rx="1.5"/><path d="M9 1v3m6-3v3M9 20v3m6-3v3M1 9h3m-3 6h3m16-6h3m-3 6h3"/></svg>';
    }
    if (key === "gpu") {
        return '<svg class="w-9 h-9 text-lime-400" fill="none" stroke="currentColor" stroke-width="1.6" viewBox="0 0 24 24"><rect x="2" y="6" width="20" height="11" rx="2"/><circle cx="8.5" cy="11.5" r="2.5"/><circle cx="15.5" cy="11.5" r="2.5"/><path d="M6 17v2m4-2v2"/></svg>';
    }
    if (key === "ram") {
        return '<svg class="w-9 h-9 text-lime-400" fill="none" stroke="currentColor" stroke-width="1.6" viewBox="0 0 24 24"><rect x="2" y="7" width="20" height="8" rx="1.5"/><path d="M6 15v3m4-3v3m4-3v3m4-3v3M6 10h2m4 0h2m4 0h1"/></svg>';
    }
    if (key === "storage") {
        return '<svg class="w-9 h-9 text-lime-400" fill="none" stroke="currentColor" stroke-width="1.6" viewBox="0 0 24 24"><rect x="3" y="6" width="18" height="12" rx="2"/><path d="M7 10h6m-6 4h3m7-2h.01"/></svg>';
    }
    if (key === "motherboard") {
        return '<svg class="w-9 h-9 text-lime-400" fill="none" stroke="currentColor" stroke-width="1.6" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><rect x="7" y="7" width="6" height="6" rx="1"/><path d="M16 7v4m0 3v3M7 16h6"/></svg>';
    }
    if (key === "cooling") {
        return '<svg class="w-9 h-9 text-lime-400" fill="none" stroke="currentColor" stroke-width="1.6" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="1.8"/><path d="M12 6v4.2M12 13.8V18M6 12h4.2M13.8 12H18"/></svg>';
    }
    if (key === "laptop") {
        return '<svg class="w-9 h-9 text-lime-400" fill="none" stroke="currentColor" stroke-width="1.6" viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="11" rx="1.5"/><path d="M2 18h20"/></svg>';
    }
    return '<svg class="w-9 h-9 text-lime-400" fill="none" stroke="currentColor" stroke-width="1.6" viewBox="0 0 24 24"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z"/><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5"/></svg>';
}

function getTeamFooterIcon(icon) {
    if (icon === "code") {
        return '<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/></svg>';
    }
    if (icon === "database") {
        return '<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.66 4.03 3 9 3s9-1.34 9-3V5"/><path d="M3 12c0 1.66 4.03 3 9 3s9-1.34 9-3"/></svg>';
    }
    if (icon === "chart") {
        return '<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 3v18h18M7 15l4-4 4 3 5-6"/></svg>';
    }
    return '<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>';
}