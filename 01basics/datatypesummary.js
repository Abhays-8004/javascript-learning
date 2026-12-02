// in javascript there only two type of data types on the basis of the how the data get stored into the memory and access from the memory
// 1. primitive data types
// 2. non-primitive data types

// primitive data types are stored in the stack memory and non-primitive data types are stored in the heap memory

// primitive data types are immutable means once we create a primitive data type we can not change it but we can change the value of the variable 
// which is holding the primitive data type but we can not change the value of the primitive data type itself
// non-primitive data types are mutable means once we create a non-primitive data type we can change it and also we can change the value of
//  the variable which is holding the non-primitive data type

// primitive data types are passed by value means when we pass a primitive data type to a function it will create a copy of the value and 
// pass it to the function but non-primitive data types are passed by reference means when we pass a non-primitive data type to a function it will 
// pass the reference of the value to the function and any changes made to the value inside the function will be reflected outside the function 
// as well

// primitive data types are number, string, boolean, null, undefined, symbol and bigint
// non-primitive data types are object, array and function

// primitive data types are compared by value means when we compare two primitive data types it will compare the value of the two primitive data types 
// but non-primitive data types are compared by reference means when we compare two non-primitive data types 
// it will compare the reference of the two non-primitive data types and not the value of the two non-primitive data types

// and one more thing is that javascript is a dynamically typed language means we do not need to specify the data type of the variable while declaring it 
// and also we can change the data type of the variable at any time but in statically typed language 
// we need to specify the data type of the variable while declaring it and we can not change the data type of the variable at any time  
// Return type of variables in JavaScript
// 1) Primitive Datatypes
//        Number => number
//        String  => string
//        Boolean  => boolean
//        null  => object
//        undefined  =>  undefined
//        Symbol  =>  symbol
//        BigInt  =>  bigint

// 2) Non-primitive Datatypes
//        Arrays  =>  object
//        Function  =>  function(object function)
//        Object  =>  object   