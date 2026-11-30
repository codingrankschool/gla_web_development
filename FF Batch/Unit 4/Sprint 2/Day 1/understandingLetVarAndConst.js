//Diffference Between var/let/const
//Why use var/let/const => to create variables

//There are following problems using var, therefore now onward we're not gonna use var anymore.

//Problem 1: global scope

// for (var i = 1; i <= 10; i++) {
    
// }

// console.log(i);

// //Problem 2: global scope

// {
//     var name = "Pragya"
// }

// console.log(name);

// //Problem 3: redeclaration problem

// var age = 45 //declaration with initialization
// var age = 56 


//Problem 4:
// console.log(isMarried);

// var isMarried = true




//let: block scope

// for (let i = 1; i <= 10; i++) {
    
// }

// console.log(i);


// {

//     let studentName = "Aradhya Tripathi"
//     console.log(studentName);

// }

// console.log(studentName);

// let age = 45
// //let age = 67 //Uncaught SyntaxError: Identifier 'age' has already been declared
// age = 67 //reassignment/updation

// console.log(age); //67

// //console.log(studentName); //Uncaught ReferenceError: Cannot access 'studentName' before initialization

// let studentName = "Pankaj"
// console.log(studentName);


//const: block scope
//Meaning of const: constant(variable whose value is unchangable)

// const university = "GLA"
// university = "Parul" //Uncaught TypeError: Assignment to constant variable.

// const age  //Uncaught SyntaxError: Missing initializer in const declaration
//Note: at the time declaration also provide value for const type variable well

const age = 45


//Assignment: call by value and call by reference.












