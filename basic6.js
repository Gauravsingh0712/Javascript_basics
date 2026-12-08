//object is the collection of properties

let person = {
    firstName : "Gaurav",
    lastName : "Singh",
    age:24,
    fullName : function(){
        console.log(this.firstName + this.lastName);
    }
};

// ways to print properties of object
console.log(person)
console.log(person.lastName);
console.log(person["lastName"]);

person.firstName = "John";
console.log(person.firstName);

person.gender = "male"; // add a new property
console.log(person);
delete person.gender; // property deleted from the object
console.log(person); 
// way of accessing the value of specific property
console.log("gender" in person);

//object traversing
for(let key in person){
    console.log(person[key]);
}

person.fullName();