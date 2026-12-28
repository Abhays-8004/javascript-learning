function mulltiplyby5(num){
    return num*5;
}

mulltiplyby5.power = 2;

console.log(mulltiplyby5(5));
console.log(mulltiplyby5.power);//so you can say everything in js can perform as js so here we accessing the power property of that function
//so function is function because of the working but you can treate him as the object also so you have prototype of that also here it will give {}

console.log(mulltiplyby5.prototype);// by default kuch context set hota h prototype ka usi ko this bolte h use function ka
// so ye prototype has some properties of this function aur un properties ko access krne ke liye this keyword ka use krte h
//jese ki humne niche vale fuction main kiye h

function createUser(username,score){
    this.username = username;//here this is refrencing the current context of the function 

    this.score = score;
}

// hum be new protorype ke property be declare kr skte h like this 

createUser.prototype.increment = function(){
    this.score++;
}

createUser.prototype.printMe = function(){
console.log(`price is ${this.score}`);
}

const chai = new createUser("chai",25);
const tea = new createUser("tea",500);

chai.printMe();
tea.increment();
tea.printMe();

/*

Here's what happens behind the scenes when the new keyword is used:

A new object is created: The new keyword initiates the creation of a new JavaScript object.

A prototype is linked: The newly created object gets linked to the prototype property of the constructor function. This means that it has access to properties and methods defined on the constructor's prototype.

The constructor is called: The constructor function is called with the specified arguments and this is bound to the newly created object. If no explicit return value is specified from the constructor, JavaScript assumes this, the newly created object, to be the intended return value.

The new object is returned: After the constructor function has been called, if it doesn't return a non-primitive value (object, array, function, etc.), the newly created object is returned.

*/

