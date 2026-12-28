function SetUsername(username){
    
    this.username = username
    console.log("called");
}

function createUser(username, email, password){
    // SetUsername(username) so this can not simply set the value in the username 
    // because it will set in his context tho vo hat jayega execution ke end main tho vha se kuch hold nhi kr payenge 
    // use ke liye hume call ka use krna padega aur usemain is function ke context ko pass krna hoga this ke through tub vo is 
    // function ke context main hold hoga aur set hoga
    SetUsername.call(this, username)
   
    this.email = email
    this.password = password
}

const chai = new createUser("chai", "chai@fb.com", "123")
console.log(chai);