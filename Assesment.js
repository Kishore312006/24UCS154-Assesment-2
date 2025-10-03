function sumOfArray(arr) {
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
  }
  return sum;
}

let input = [2, 5, 8, 10];
let result = sumOfArray(input);
console.log("Sum of array elements:", result);


function countOddEven(arr) {
  let oddCount = 0;
  let evenCount = 0;

  for (let num of arr) {
    if (num % 2 === 0) {
      evenCount++;
    } else {
      oddCount++;
    }
  }

  console.log("Odd:", oddCount);
  console.log("Even:", evenCount);
}

let arr = [1, 2, 3, 4, 5, 6];
countOddEven(arr); 



let str = "Hello world by java ";
let words = str.split(" ");
let result = "";

for (let i = 0; i < words.length; i++) {
  let word = words[i];
  let capitalized = word.charAt(0).toUpperCase() + word.slice(1);
  
  result += capitalized;
  if (i < words.length - 1) {
    result += " ";
  }
}

console.log(result);