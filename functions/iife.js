// Immediately Invoked Function Expressions (IIFE)


(function chai(){
    // named IIFE
    console.log(`DB CONNECTED`);
})();//this semicolon is important to end the execution of the first iife function so that we can write the second one


( (name) => {
    console.log(`DB CONNECTED TWO ${name}`);
} )('hitesh')

//above both are the IIFE function 

// we use IIFE when we want to imidiately run the function and want to avoid the global scope pollution