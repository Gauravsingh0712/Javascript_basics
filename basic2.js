const flag = true;

// !flag - here constant value is not getting changes instead we are just reversing the value.
// so it will turn out to be false.

if (!flag) {
    console.log("condition satisfied");
} else {
    console.log("condition not satisfied");
}

// while loop

let i = 0;
while(i>8){
    i++;
    console.log(i);
}

// in do-while loop , loop always execute once before checking condition.
do {
i++
} while(i>10);
console.log(i);


// for loop
for (let k = 0; k <= 10; k++) {
    console.log(k);
}