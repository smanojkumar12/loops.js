

// ALL LOOPS


console.log();
// 1️ for Loop
console.log("===== for Loop =====");
console.log();
for (let i = 1; i <= 5; i++) {
  console.log("for loop:", i);
}

// 2️ while Loop
console.log("\n===== while Loop =====");
console.log();
let i = 1;
while (i <= 5) {
  console.log("while loop:", i);
  i++;
}

// 3️ do...while Loop
console.log("\n===== do...while Loop =====");
console.log();
let j = 1;
do {
  console.log("do while loop:", j);
  j++;
} while (j <= 5);

// 4️ for...of Loop
console.log("\n===== for...of Loop =====");
console.log();
const fruits = ["apple", "banana", "mango"];
for (const fruit of fruits) {
  console.log("for...of loop:", fruit);
}

// 5️ for...in Loop
console.log("\n===== for...in Loop =====");
console.log();
const person = {
  name: "Manoj",
  age: 21,
  city: "Chennai",
};
for (const key in person) {
  console.log("for...in loop:", key, "=", person[key]);
}

// 6️ break Statement
console.log("\n===== break Statement =====");
console.log();
for (let k = 1; k <= 5; k++) {
  if (k === 3) {
    console.log("Loop stopped at k =", k);
    break;
  }
  console.log("break example:", k);
}

// 7️ continue Statement
console.log("\n===== continue Statement =====");
console.log();
for (let x = 1; x <= 5; x++) {
  if (x === 3) {
    console.log("Skipping number 3");
    continue;
  }
  console.log("continue example:", x);
}
