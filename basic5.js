// const Person = require("./basic7");
// let person = new Person("tim","John");
// person.fullName();

//strings
let day = "tuesday";
let subDay = day.slice(0,4); // (startIndex,endIndex)
console.log(subDay);
console.log(day[1]);

let splitDay = day.split("s");
console.log(splitDay); // splitted the string with a seperator
console.log(splitDay[1].trim()); // trim removes leading and trailing spaces.

//parseInt converts string to number
let date = "23";
let nextDate = "27";
let diff = parseInt(date) - parseInt(nextDate);
console.log(diff);
let stringDiff = diff.toString(); // convert back the diff to string
console.log(stringDiff);

let newQuote = day + " is funday";
console.log(newQuote);
newQuote.indexOf("day",5);

// write a logic to get "day" word count in newQuote