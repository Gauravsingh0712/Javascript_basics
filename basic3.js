// Arrays
// 3 ways to declare array in js
var marks = new Array(20,30,40,50,100);
var marks = Array(6);
var marks = [20,30,40,50,100];
console.log(marks);

let arrayElement = marks[2]; // index of array
console.log(arrayElement);
marks[2] = 60;
console.log(marks);
console.log(marks.length);

marks.push(64); // append one element in the array
marks.unshift(12); // this will add element at start of the array.
console.log(marks);

marks.pop(); // this will delete the last element of the array.
console.log(marks);

console.log(marks.indexOf(100)); //tells about the index of the element
console.log(marks.includes(120)); //tells whether the element is present of not

subarray = marks.slice(1,3);
console.log(subarray); // returns a section of array

// sum of the element of an array
let sum = 0;
for (let i = 0; i < marks.length; i++) {
    sum = sum + marks[i];
}
console.log(sum);

// reduce, filter and map function.

// here the reduce function accepts two argument 
// 1. callback function which runs for every element of the array
// 2. initial value for sum variable.
let total = marks.reduce((sum,mark) => sum+mark,0); 
console.log(total);

// goat is to print even number from an array
// one of the way is through for loop
var scores = [12,13,14,15,16];
var evenScores = [];

for(let i=0;i<=scores.length;i++){
    if(scores[i] % 2 == 0){
        evenScores.push(scores[i]);
    }
}
console.log(evenScores);

// another way is through filter method
// it return a new array after performing a filter operation on 
// every element of the original array.
let newScoreEvenFilter = scores.filter(score=>score%2==0);
console.log(newScoreEvenFilter); // [ 12, 14, 16 ]

// when to use reduce and filter
// 1. reduce - to be used when to accumulate something like sum
// 2. filter - when direct operations to be performed on the element of the array

// map function
let mappednewscore = newScoreEvenFilter.map(score=>score*3);
console.log(mappednewscore);

// map()    → change every item, return the array of same size
// filter() → select some items basically filter the array
// reduce() → calculate a final value, return like number or object

// combining all there functions

const result = scores
    .filter(score => score % 2 === 0) // [12, 14, 16]
    .map(score => score * 3)          // [36, 42, 48]
    .reduce((sum, score) => sum + score, 0); // 126

// sort method
let fruits = ["banana","mango","apple","papaya"];
fruits.sort(); // sort method is only for strings , for numbers it will give weird results
console.log(fruits);

var score1 = [12,3,18,14,11];
console.log(score1.sort()); // this will give wrong result as its only for strings, it will treat number as string only
console.log(score1.sort((a,b)=> a-b));