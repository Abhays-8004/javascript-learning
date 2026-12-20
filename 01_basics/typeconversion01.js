//conversion in number

let score = "33" // if convert the sting into numbers so we get 33 in output 
let numvalue = Number(score);

let score1 = "33abs" //if we convert a string into numbers so we get NaN in output because it is not a valid number
let numvalue1 = Number(score1);
console.log(typeof numvalue1); // when we check the type it will give number but the value is NaN(not a number)

let score2 = null 
let numvalue2  = Number(score2)
console.log(typeof numvalue2);// type will be number 
console.log(numvalue2); // value will be 0

let score3 = undefined;
let numvalue3 = Number(score3);
console.log(typeof numvalue3); // type will be in number
console.log(numvalue3); // value will be in NaN in output


//conversion in boolean

let isLoggedIn =  -5;
let booleanValue = Boolean(isLoggedIn) // it will give true; and 0 will give false ,any no will give true and any string will give true except empty string will give false
console.log(booleanValue);

let  car = ""; // empty string will give false and any string will give true
let booleanCar = Boolean(car); // this will give false because of the empty string
console.log(booleanCar);


// string conversion

let value = 5;
let stringValue = String(value); // it will convert the number into string
console.log(typeof stringValue); // type will be string
console.log(stringValue); // value will be 5 in string format

let value1 = null;
let stringValue1 = String(value1); // it will convert the null into string
console.log(typeof stringValue1); // type will be string
console.log(stringValue1); // value will be null in string format

let value2 = undefined;
let stringValue2 = String(value2); // it will convert the undefined into string
console.log(typeof stringValue2); // type will be string
console.log(stringValue2); // value will be undefined in string format