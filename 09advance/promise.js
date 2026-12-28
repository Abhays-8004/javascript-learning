const promiseOne = new Promise((resolve,reject)=>{
/// do an async task 
// db calls ,cryptofragraphy ,network
  setTimeout(function(){
    console.log('async task is completed');
    resolve();//this resolve is a method which has direct connection with the .then when we consume the promise

  },1000);
})

promiseOne.then(function(){
    console.log("promise is consumed");
})


 new Promise((resolve,reject)=>{
  setTimeout(function(){
    console.log('async task 2 is completed');
    resolve();

  },1000);
}).then(function(){
    console.log("promise 2 is consumed");
})

const promisetree = new Promise((resolve,reject)=>{
    setTimeout(()=>{
        resolve({username:"Abhay",email:"abhay.com"});
    },1000);
});

promisetree.then(function(user){
    console.log(user);
})


const promiseFour = new Promise(function(resolve, reject){
    setTimeout(function(){
        let error = true
        if (!error) {
            resolve({username: "hitesh", password: "123"})
        } else {
            reject('ERROR: Something went wrong')
        }
    }, 1000)
})

 promiseFour
 .then((user) => {
    console.log(user);
    return user.username
}).then((username) => {
    console.log(username);
}).catch(function(error){
    console.log(error);
}).finally(() => console.log("The promise is either resolved or rejected"))


const promiseFive = new Promise(function(resolve, reject){
    setTimeout(function(){
        let error = true
        if (!error) {
            resolve({username: "javascript", password: "123"})
        } else {
            reject('ERROR: JS went wrong')
        }
    }, 1000)
});

async function consumePromiseFive(){
    try {
        const response = await promiseFive
        console.log(response);
    } catch (error) {
        console.log(error);
    }
}

consumePromiseFive()

// async function getAllUsers(){
//     try {
//         const response = await fetch('https://jsonplaceholder.typicode.com/users')

//         const data = await response.json()
//         console.log(data);
//     } catch (error) {
//         console.log("E: ", error);
//     }
// }

//getAllUsers()

fetch('https://api.github.com/users/hiteshchoudhary')
.then((response) => {
    return response.json()
})
.then((data) => {
    console.log(data);
})
.catch((error) => console.log(error))

// promise.all
// yes this is also available, kuch reading aap b kro.