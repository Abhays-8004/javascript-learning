//dates============================
let mydate = new Date();

// console.log(mydate.toDateString());
// console.log(mydate.toString())
// console.log(mydate.toISOString())
// console.log(mydate.toLocaleDateString())
// console.log(mydate.toLocaleString());

// let mynewdate = new Date();
// console.log(mynewdate);

// let mynewdate = new Date(2025,7,18);
// let mynewdate = new Date(2025,7,18,5,6);
// let mynewdate = new Date("2025-05-17");
let mynewdate = new Date("07-17-2026");
console.log(mynewdate.toLocaleString());

//===================================================================
//time
let mytimestamp = Date.now();

console.log(mytimestamp);

let myTimeStamp = Date.now()

// console.log(myTimeStamp);
// console.log(myCreatedDate.getTime());
// console.log(Math.floor(Date.now()/1000));

let newDate = new Date()
console.log(newDate);
console.log(newDate.getMonth() + 1);
console.log(newDate.getDay());

// `${newDate.getDay()} and the time `

newDate.toLocaleString('default', {
    weekday: "long",
    
})



