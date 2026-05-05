// --- TASK 1: Refactor Array Logic (Using Filter) ---
console.log("--- Task 1: Array Filtering ---");

const numbers = [1, 2, 3, 4, 5, 6];

const getEvenNumbers = (arr) => arr.filter(num => num % 2 === 0);

console.log("Even Numbers:", getEvenNumbers(numbers));


// --- TASK 2: Optimize DOM Manipulation ---
console.log("\n--- Task 2: DOM Manipulation ---");

const list = document.getElementById("list");
let items = "";

for (let i = 1; i <= 100; i++) {
    items += `<li>Item ${i}</li>`;
}

list.innerHTML = items;
console.log("DOM updated once with 100 items.");


// --- TASK 3: Improve Nested Loop Performance (O(n)) ---
console.log("\n--- Task 3: Duplicate Search ---");

const data = [1, 2, 3, 4, 2, 5, 6, 3];

function findDuplicates(arr) {
    const seen = new Set();
    const duplicates = new Set();

    arr.forEach(item => {
        if (seen.has(item)) {
            duplicates.add(item);
        } else {
            seen.add(item);
        }
    });

    return [...duplicates];
}

console.log("Duplicates found:", findDuplicates(data));