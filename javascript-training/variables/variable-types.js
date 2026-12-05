//Variable : A variable is all about the name of name of the memory location where we are going to store the data. At a later point in time, this variable is going to act like a reference to access the data.

//In javascript, variables divided into two different categories.

//1.Local variable => The variable declared inside the block => It can be accessed inside the block.
//2.Global variable => The variable declared outside t=of the block => It can be accessed inside the blcok, outside of the block, throught the file.

let empName = "Bharath"; //Global 

{
    let empAge = 35; //local

    //Access the variable inside the block
    console.log(empName); //A global variable can be accessed inside the block
    console.log(empAge); // A local varibale can be accessed inside the block.
}

//Access the variable outside the block

console.log(empName); //A global variable can be accessed outside the block
console.log(empAge); // A local varibale cannot be accessed outside the block.