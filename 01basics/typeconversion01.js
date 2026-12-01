let score = "33" // if convert the sting into numbers so we get 33 in output 
let value = Number(score);

let score1 = "33abs" //if we convert a string into numbers so we get NaN in output because it is not a valid number
let value1 = Number(score1);
console.log(typeof value1); // when we check the type it will give number but the value is NaN(not a number)

let score2 = null 
let value2  = Number(score2)
console.log(typeof value2);// type will be number 
console.log(value2); // value will be 0

let score3 = undefined;
let value3 = Number(score3);
console.log(typeof value3); // type will be in number
console.log(value3); // value will be in NaN in output