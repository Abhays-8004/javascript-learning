class User{
    constructor(username){
        this.username = username;
    }

    logMe(){
        console.log(`username is ${this.username}`);
    }
    
}



class Teacher extends User{
    constructor(username,email,password){
        super(username);
        this.email = email;
        this.password = password;
        
    }

    addCourse(){
        console.log(`A new course wass added by ${this.username}`);
    }
}


const mytheacher = new Teacher("abhay","abhay.com","1234@#");

mytheacher.addCourse();
mytheacher.logMe();

console.log(chai instanceof User);