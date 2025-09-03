// Task 1: Find Max & Min
function findMaxMin(arr) {
  let max = arr[0];
  let min = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) {
      max = arr[i];
    }
    if (arr[i] < min) {
      min = arr[i];
    }
  }
  let ans = "Max = " + max + ", Min = " + min;
  return ans;
}
alert("Task 1 → " + findMaxMin([3, 1, 5, 9, 2]));

// Task 2: Reverse Array
function reverseArray(arr) {
  let reversed = [];
  for (let i = arr.length - 1; i >= 0; i--) {
    reversed.push(arr[i]);
  }
  return reversed;
}
alert("Task 2 → " + reverseArray([1, 2, 3, 4]));

// Task 3: Palindrome Checker
function isPalindrome(str) {
  let reversed = "";
  for (let i = str.length - 1; i >= 0; i--) {
    reversed += str[i];
  }
  if (str === reversed) {
    return "Yes, Palindrome";
  } else {
    return "Not a Palindrome";
  }
}
alert("Task 3  madam: " + isPalindrome("madam"));
alert("Task 3  hello: " + isPalindrome("hello"));

// Task 4
function findDuplicates(arr) {
  let duplicates = [];
  for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[i] === arr[j] ) {
        duplicates.push(arr[i]);
      }
    }
  }
  return duplicates;
}
alert("Task 4 → " + findDuplicates([1, 2, 3, 1, 4, 2]));

// Task 5: Count Characters/
function countChars(str) {
  let counts = {};
  for (let i = 0; i < str.length; i++) {
    let char = str[i];
    if (counts[char]) {
      counts[char]++;
    } else {
      counts[char] = 1;
    }
  }
  return JSON.stringify(counts);
}
alert("Task 5 → " + countChars("apple"));

// Task 6: Fibonacci
function fibonacci(n) {
  if (n === 0) return 0;
  if (n === 1) return 1;
  let a = 0,
    b = 1,
    c;
  for (let i = 2; i <= n; i++) {
    c = a + b;
    a = b;
    b = c;
  }
  return b;
}
alert("Task 6 → Fibonacci(5) = " + fibonacci(5));

// Task 7: Anagram Checker
function areAnagrams(str1, str2) {
  let a = str1.split("").sort().join("");
  let b = str2.split("").sort().join("");
  if (a === b) {
    return "Yes, Anagrams";
  } else {
    return "Not Anagrams";
  }
}
alert("Task 7 → listen & silent: " + areAnagrams("listen", "silent"));
alert("Task 7 → hello & world: " + areAnagrams("hello", "world"));

// Task 8: Sum of Array
function sumArray(arr) {
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
  }
  return sum;
}
alert("Task 8 → " + sumArray([1, 2, 3, 4]));

// Task 9: Custom Sort (Bubble Sort)
function customSort(arr) {
  for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < arr.length - i - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        let temp = arr[j];
        arr[j] = arr[j + 1];
        arr[j + 1] = temp;
      }
    }
  }
  return arr;
}
alert("Task 9 → " + customSort([5, 2, 9, 1, 5, 6]));

// Task 10: Count Vowels
function countVowels(str) {
  let vowels = "aeiou";
  let count = 0;
  for (let i = 0; i < str.length; i++) {
    let char = str[i].toLowerCase();
    if (vowels.includes(char)) {
      count++;
    }
  }
  return count;
}
alert("Task 10 → " + countVowels("education"));

// Task 11: Prime Number Checker
function isPrime(num) {
  if (num <= 1) return false;
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) return false;
  }
  return true;
}
alert("Task 11 → 7: " + isPrime(7));
alert("Task 11 → 10: " + isPrime(10));

// Task 12: Merge Arrays
function mergeArrays(arr1, arr2) {
  let merged = [];
  for (let i = 0; i < arr1.length; i++) {
    merged.push(arr1[i]);
  }
  for (let i = 0; i < arr2.length; i++) {
    merged.push(arr2[i]);
  }
  return merged;
}
alert("Task 12 → " + mergeArrays([1, 2, 3], [4, 5, 6]));

// Task 13: Find Missing Number
function findMissingNumber(arr, n) {
  let expectedSum = (n * (n + 1)) / 2;
  let actualSum = 0;
  for (let i = 0; i < arr.length; i++) {
    actualSum += arr[i];
  }
  return expectedSum - actualSum;
}
alert("Task 13 → " + findMissingNumber([1, 2, 4, 5, 6], 6));

// Task 14: Remove Duplicates
function removeDuplicates(arr) {
  let unique = [];
  for (let i = 0; i < arr.length; i++) {
    if (!unique.includes(arr[i])) {
      unique.push(arr[i]);
    }
  }
  return unique;
}
alert("Task 14 → " + removeDuplicates([1, 2, 2, 3, 4, 4, 5]));
