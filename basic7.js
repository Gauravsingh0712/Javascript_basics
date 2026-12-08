// classes
module.exports = class Person {
    age=27
    get location(){
        return "canada"
    }

    //constructor is the method which execute by default when object creation happened
    constructor(firstName,lastName){
        // by using this , firstName can be accessed in entire class block and not just contructor block
        this.firstName = firstName;
        this.lastName = lastName;
    }

    fullName(){
        console.log(this.firstName + this.lastName);
    }
}

// let person = new Person("Gaurav","Singh");

// console.log(person.age);
// console.log(person.location);
// console.log(person.lastName);
// person.fullName();