// 1. Declare truthyOrFalsy as true
let truthyOrFalsy = true;

// 2. Check truthy value
console.log(Boolean(truthyOrFalsy)); // true

// 3. Change to non-empty string
truthyOrFalsy = "freeCodeCamp";
console.log(Boolean(truthyOrFalsy)); // true

// 4. Change to empty string (falsy)
truthyOrFalsy = "";
console.log(Boolean(truthyOrFalsy)); // false

// 5. Remove previous (simulated by moving forward)

// 6. Declare hasDeveloperJob
let hasDeveloperJob = true;

// 7. If statement
if (hasDeveloperJob) {
  console.log("Timmy is employed as a developer.");
}

// 8. Declare isTimmyAGamer
let isTimmyAGamer = false;

// 9. If statement (will not run)
if (isTimmyAGamer) {
  console.log("Timmy loves to play World of Warcraft.");
}

// 10 & 11. Declare timmyAge and check >= 16
let timmyAge = 18;

if (timmyAge >= 16) {
  console.log("Timmy is old enough to drive.");
} else {
  // 12. Else condition
  console.log("Timmy is not old enough to drive.");
}

// 13. Change age to less than 16
timmyAge = 15;

if (timmyAge >= 16) {
  console.log("Timmy is old enough to drive.");
} else {
  console.log("Timmy is not old enough to drive.");
}