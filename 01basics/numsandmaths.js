const num = 1234
console.log(num);

const balance = new Number(1000);
console.log(balance);

console.log(balance.toString()); // this will convert the number to string
console.log(balance.toFixed(2)); // this will convert the number to string with 2 decimal places
console.log(balance.toExponential(2)); // this will convert the number to string in exponential form with 2 decimal places
console.log(balance.toPrecision(2)); // this will convert the number to string with 2 significant digits    
console.log(balance.valueOf()); // this will return the primitive value of the number
console.log(balance.toLocaleString()); // this will convert the number to string in local format
console.log(balance.toLocaleString('en-US', { style: 'currency', currency: 'USD' })); // this will convert the number to string in local format with currency
console.log(balance.toString().length); // this will return the length of the number in string format

//+++++++++++++++++++++++++++++++++++++++++++   MATHS =========================================================


// console.log(Math);
// console.log(Math.abs(-4));
// console.log(Math.round(4.6));
// console.log(Math.ceil(4.2));
// console.log(Math.floor(4.9));
// console.log(Math.min(4, 3, 6, 8));
// console.log(Math.max(4, 3, 6, 8));

console.log(Math.random());
console.log((Math.random()*10) + 1);
console.log(Math.floor(Math.random()*10) + 1);

const min = 10
const max = 20

console.log(Math.floor(Math.random() * (max - min + 1)) + min)