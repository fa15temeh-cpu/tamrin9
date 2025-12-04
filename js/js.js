//1
let arr = [1, 4, 7, 2, 9, 12];
let odds = [];

for (let i = 0; i < arr.length; i++) {
  if (arr[i] % 2 !== 0) {
    odds.push(arr[i]);
    arr.splice(i, 1);
    i--; 
  }
}

console.log("even array:", arr);
console.log("odds:", odds);


//2


let nums = [5, 0, 2, 0, 8, 1];

for (let i = 0; i < nums.length; i++) {
  if (nums[i] === 0) {
    nums.push(0);
    nums.splice(i, 1);
    i--;
  }
}

console.log(nums);


//3

let prices = [50, 1200, 300, 80, 1500, 500];

for (let i = 0; i < prices.length; i++) {
  if (prices[i] < 100) {
    prices.splice(i, 1);
    i--;
  } else if (prices[i] > 1000) {
    prices[i] = prices[i] * 0.8;
  }
}

let sum = 0;
for (let p of prices) sum += p;

console.log("final prices:", prices);
console.log("total:", sum);

//4
let a = [10, 20, 10, 30, 20, 40];
let temp = [];

while (a.length > 0) {
  temp.push(a.pop());
}

a = temp;

console.log(a);


//5
let arr2 = [10, 20, 10, 30, 20, 40];
let clean = [];

for (let i = 0; i < arr2.length; i++) {
  if (!clean.includes(arr2[i])) {
    clean.push(arr2[i]);
  }
}

console.log(clean);
