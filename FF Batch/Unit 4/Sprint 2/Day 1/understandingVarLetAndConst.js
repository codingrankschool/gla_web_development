/*
var/let/const
- above are used while declaring variable of any type in javascript.
*/

// var studentName = "Deepak"

// //So there are following problems with var keyword while creating varible using it.

// //Problem 1: global scope

// // for (var i = 0; i <= 10 ; i++) {
    
// // }

// // console.log(i);


// //Problem 2: global scope

// {

//     var studentAge = 45

// }

// console.log(studentAge)


// //Problem 3: Multiple same variable declaration.

// var city = "Noida"
// var city = "Delhi"

// console.log(city);

// //Problem 4: 

// console.log(myAddress);
// var myAddress = "Noida"

//Note: let and const solve all above problems, and they both having block scope

// for (let i = 0; i <= 10 ; i++) {
    
// }

// console.log(i); //Uncaught ReferenceError: i is not defined


{

    let studentAge = 45
    console.log(studentAge);

}

//console.log(studentAge) //Uncaught ReferenceError: studentAge is not defined


//let age = 45
//let age = 23 //Uncaught SyntaxError: Identifier 'age' has already been declared


// console.log(myName) //Uncaught ReferenceError: Cannot access 'myName' before initialization

// let myName = "Anand" 


let studentName = "Ayush Agrawal"
studentName = "Ayushi Jindal" //reassignment/updation


//const(constant): variable declared using const keyword is not changable

//const university = "GLA"
//university = "Parul" //Uncaught TypeError: Assignment to constant variable.


// const age = 45
// const age = 56 //Uncaught SyntaxError: Identifier 'age' has already been declared


const pinCode //Uncaught SyntaxError: Missing initializer in const declaration


//call by value and call by reference.









