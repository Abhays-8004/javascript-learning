//into the comparison operators we use like > ,<,== ,>=,<= like that
console.log(5 > 3); // true
console.log(5 < 3); // false
console.log(5 >= 3); // true
console.log(5 <= 3); // false
console.log(5 == 3); // false
console.log(5 != 3); // true

//strict comparison operator
console.log(5 === 3); // false
console.log(5 !== 3); // true

//loose comparison operator
console.log(5 == "5"); // true because it will convert the string into number and then compare it with the number
console.log(5 != "5"); // false because it will convert the string into number and then compare it with the number      

console.log(null>0);// return false because null is not greater than 0 here conversion will not going to be done null will be null
console.log(null == 0);// return false because null is not equal to 0 here conversion will not going to be done null will be null
console.log(null>= 0);// return true because null get converted into 0 and then get compared 

console.log(undefined == 0);// this will be false
console.log(undefined > 0);// this will be false
console.log(undefined >= 0);// this will also be false