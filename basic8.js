//inheritance is the main pillar of oops concept
// one class can acquire the properties, methods of another class.
// class whose properties are inherited are known as super class.
const Person = require("./basic7")
class Pet extends Person {
    get location(){
        return "london";
    }

    constructor(firstName,lastName){
        //call the parent contructor
        super(firstName,lastName)
    }
}

let pet = new Pet("sam","dog");
pet.fullName();
console.log(pet.location);