// const obj1 = new Object();
// const obj2 = new Object();// this is non litral way of creating an object using new keyword and Object constructor
// function
// this is a way to create a singalton object using new keyword and Object constructor function.
// but it is always not true for singalton it depends on the implementation of the object and how it is created.


console.log(obj1 === obj2); // false because both are different objects in memory and they are not equal to each other


class Database {
    constructor() {
        if (Database.instance) {
            return Database.instance;
        }

        Database.instance = this;
    }
}

const db1 = new Database();
const db2 = new Database(); // here we are creating singalton object because both db1 and db2 are pointing to the 
//same database instance in memory and they are equal to each other because of the implementation of 
// the class and how it is created.

console.log(db1 === db2); // true 


//================================================================================================================

// const tinderUser = new Object()
const tinderUser = {}// empty object

tinderUser.id = "123abc"
tinderUser.name = "Sammy"
tinderUser.isLoggedIn = false

// console.log(tinderUser);

const regularUser = {
    email: "some@gmail.com",
    fullname: {
        userfullname: {
            firstname: "hitesh",
            lastname: "choudhary"
        }
    }
}

// console.log(regularUser.fullname.userfullname.firstname);

const obj1 = {1: "a", 2: "b"}
const obj2 = {3: "a", 4: "b"}
const obj4 = {5: "a", 6: "b"}

// const obj3 = { obj1, obj2 }
// const obj3 = Object.assign({}, obj1, obj2, obj4)

const obj3 = {...obj1, ...obj2}// createing new object by merging obj1 and obj2 using spread operator
// console.log(obj3);


const users = [
    {
        id: 1,
        email: "h@gmail.com"
    },
    {
        id: 1,
        email: "h@gmail.com"
    },
    {
        id: 1,
        email: "h@gmail.com"
    },
]// this is how we get the data from the database and store it in an array of objects and we can access the data 
//using the index of the array and the key of the object like

users[1].email // this is how we access the vlaue
// console.log(tinderUser);

// console.log(Object.keys(tinderUser)); // return all keys in array form 
// console.log(Object.values(tinderUser));// return all the values in array form
// console.log(Object.entries(tinderUser))// return all the entries in array form

// console.log(tinderUser.hasOwnProperty('isLoggedIn'));// this is how we check that there is a property or not


const course = {
    coursename: "js in hindi",
    price: "999",
    courseInstructor: "hitesh"
}

// course.courseInstructor

const {courseInstructor: instructor} = course // this is how we can destructure the object and assign the value 
// of courseInstructor to instructor variable

// console.log(courseInstructor);
console.log(instructor);

// {
//     "name": "hitesh",
//     "coursename": "js in hindi",
//     "price": "free"
// }// json format of the data

[
    {},
    {},
    {}
]