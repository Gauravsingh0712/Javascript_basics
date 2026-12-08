//Functions
// var - global/functional level
// let - global and block level
// named function
var greet = "morning";

if(1==1){
    var greet = "afternoon" //this will change the value of greet. so let was introduced for block level
}

function sum(a,b){
    var greet = "evening";
    return a+b;
}

let result = sum(2,3);
console.log(result);

//unnamed functions => anyonymus function
let sumOfInteger = function(a,b){
    return a+b;
}
console.log(sumOfInteger);

let sumofNumber = (a,b)=>a+b;
console.log(sumofNumber(4,5));
