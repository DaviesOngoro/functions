
// STRING MANIPULATION FUNCTIONS


// Reverse a String
function reverseString(str) {
    return str.split('').reverse().join('');
}

// Count Characters
function countCharacters(str) {
    return str.length;
}

// Capitalize Words
function capitalizeWords(sentence) {
    return sentence
        .split(' ')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
}


// ARRAY FUNCTIONS


// Find Maximum
function findMax(arr) {
    return Math.max(...arr);
}

// Find Minimum
function findMin(arr) {
    return Math.min(...arr);
}

// Sum of Array
function sumArray(arr) {
    return arr.reduce((acc, num) => acc + num, 0);
}

// Filter Array (condition function passed as parameter)
function filterArray(arr, conditionFn) {
    return arr.filter(conditionFn);
}


// MATHEMATICAL FUNCTIONS


// Factorial
function factorial(n) {
    if (n === 0 || n === 1) return 1;
    let result = 1;
    for (let i = 2; i <= n; i++) {
        result *= i;
    }
    return result;
}

// Prime Number Check
function isPrime(n) {
    if (n < 2) return false;
    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) return false;
    }
    return true;
}

// Fibonacci Sequence
function fibonacci(n) {
    if (n <= 0) return [];
    if (n === 1) return [0];
    let seq = [0, 1];
    while (seq.length < n) {
        seq.push(seq[seq.length - 1] + seq[seq.length - 2]);
    }
    return seq;
}

// EXAMPLES / TEST CALLS


// String Examples
console.log("Reverse 'hello':", reverseString("hello")); // olleh
console.log("Count Characters 'hello':", countCharacters("hello")); // 5
console.log("Capitalize Words 'hello world':", capitalizeWords("hello world")); // Hello World

// Array Examples
let numbers = [3, 7, 1, 9, 5];
console.log("Max:", findMax(numbers)); // 9
console.log("Min:", findMin(numbers)); // 1
console.log("Sum:", sumArray(numbers)); // 25
console.log("Filter >5:", filterArray(numbers, num => num > 5)); // [7, 9]

// Math Examples
console.log("Factorial 5:", factorial(5)); // 120
console.log("Is 7 prime?", isPrime(7)); // true
console.log("Is 8 prime?", isPrime(8)); // false
console.log("Fibonacci 7 terms:", fibonacci(7)); // [0,1,1,2,3,5,8]