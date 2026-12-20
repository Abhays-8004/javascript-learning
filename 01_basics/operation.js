//some operaions
console.log(2 + 3); // addition
console.log(2 - 3); // subtraction
console.log(2 * 3); // multiplication
console.log(2 / 3); // division
console.log(2 % 3); // modulus
console.log(2 ** 3); // exponentiation

//increment and decrement operator
let a = 5;
console.log(a++); // this will return 5 because it will first return the value and then increment it by 1
console.log(++a); // this will return 7 because it will first increment the value by 1 and then return it

let b = 5;
console.log(b--); // this will return 5 because it will first return the value and then decrement it by 1
console.log(--b); // this will return 3 because it will first decrement the value by 1 and then return it           

let str = "abhinay";
console.log(str + " kumar"); // this will return abhinay kumar because it will concatenate the two strings  


console.log(2 + "3"); // this will return 23 because it will convert the number to string and then concatenate it with the string   
console.log("2" + 3); // this will return 23 because it will convert the number to string and then concatenate it with the string       
console.log("2" + "3"); // this will return 23 because it will concatenate the two strings  
console.log(2 + 3 + "4"); // this will return 54 because it will first add the two numbers and then convert the result to string and then concatenate it with the string    
console.log("2" + 3 + 4); // this will return 234 because it will first convert the number to string and then concatenate it with the string and then concatenate it with the number    


console.log(2-"3");//this will return -1
console.log(+true)// this will return 1 ,true is converted into 1 and if you write only true this will print true only but if you write +true this will convert true into 1 and print 1 
console.log(+false)// this will return 0 ,false is converted into 0 and if you write only false this will print false only but if you write +false this will convert false into 0 and print 0   
console.log(+"")// this will return 0 ,empty string is converted into 0 and if you write only empty string this will print empty string only but if you write +empty string this will convert empty string into 0 and print 0
