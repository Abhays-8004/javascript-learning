const user = {
    username: "hitesh",
    price: 999,

    welcomeMessage: function() {
        console.log(`${this.username} , welcome to website`); // here this   is refreing the current context 
        console.log(this);// this will print the current context which is the user object
    }

}

// user.welcomeMessage()
// user.username = "sam"
// user.welcomeMessage()

// console.log(this); here print the empty object {} because we are running code into the node but if we run in browser it will refer the window object

// function chai(){
//     let username = "hitesh"
//     console.log(this.username); here it will print undefined but if you only use this it will print so many things
// }

// chai()

// const chai = function () {
//     let username = "hitesh"
//     console.log(this.username); here it will print undefind and only this will print something
// }

const chai =  () => {
    let username = "hitesh"
    console.log(this.username); // here it will print {} and if i write this.username then it will print undegined
}


 chai()

// const addTwo = (num1, num2) => {
//     return num1 + num2
// }

// const addTwo = (num1, num2) =>  num1 + num2 // this is one line code so this is  implicit return ye man lega ki yhi return krna h 

// const addTwo = (num1, num2) => ( num1 + num2 ) // ye bilkul same h uper vale ki tarah

// const addTwo = (num1, num2) => ({username: "hitesh"})


// console.log(addTwo(3, 4))


// const myArray = [2, 5, 3, 7, 8]

// myArray.forEach()