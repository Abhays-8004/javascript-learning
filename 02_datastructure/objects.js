// singleton created when we create an object using class and constuctor function. 
// It is a design pattern which is used to create a single instance of an object and 
// it is used when we want to create a single instance of an object and we want to share 
// that instance across the application.
// Object.create it is a method which is used to create a new object and
//  it takes an object as an argument and returns a new object which is linked to the prototype of 
// the object passed as an argument.

// object literals

const mySym = Symbol("key1") // this is symbol which is used to create a unique key for the object


const JsUser = {
    name: "Hitesh",
    "full name": "Hitesh Choudhary",    // you can use . to access the full name but it is not recommended because it is not a valid identifier 
    [mySym]: "mykey1", // this is how we can use symbol as a key in an object
    age: 18,
    location: "Jaipur",
    email: "hitesh@google.com",
    isLoggedIn: false,
    lastLoginDays: ["Monday", "Saturday"]
}

// console.log(JsUser.email)
// console.log(JsUser["email"])
// console.log(JsUser["full name"])
// console.log(JsUser[mySym])

JsUser.email = "hitesh@chatgpt.com"
// Object.freeze(JsUser) // this is how you freeze an object so that no one can modify it 
JsUser.email = "hitesh@microsoft.com"
// console.log(JsUser);

JsUser.greeting = function(){  /// this is how we can add a funtion in to an object
    console.log("Hello JS user");
}
JsUser.greetingTwo = function(){
    console.log(`Hello JS user, ${this.name}`); // this is a way to access the properties of the object inside the function using this keyword
}

console.log(JsUser.greeting());
console.log(JsUser.greetingTwo());
// output
//Hello JS user
// undefined
// Hello JS user, Hitesh
// undefined


console.log(JsUser);
// output
// {
//   name: 'Hitesh',
//   'full name': 'Hitesh Choudhary',
//   age: 18,
//   location: 'Jaipur',
//   email: 'hitesh@microsoft.com',
//   isLoggedIn: false,
//   lastLoginDays: [ 'Monday', 'Saturday' ],
//   greeting: [Function (anonymous)],
//   greetingTwo: [Function (anonymous)],
//   Symbol(key1): 'mykey1'
// }


const student = {
    name: "Abhay",
    age: 22,
    branch: "CSE",
    isGraduated: true
};

// Adding a property
student.city = "Unnao";

// Updating a property
student.age = 23;

// Deleting a property
delete student.branch;