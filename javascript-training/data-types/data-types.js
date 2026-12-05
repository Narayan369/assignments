//syntax to store the data in Javascript

//Syntax : Declaration Variable = Data;

//Based on the nature of the data, we can divide data types into two different categoried.

// Primitive data types (Immutable data types) (we can't change the original value.)
// Non primitive data types (Mutable data types) ( Original value can be changed)


//Immutable data types
//let a = 10;
//a+10;
//console.log(a);

//Mutable datatypes
// let empData = {
//     "name" : "Bharath",
//     "age" : 35
// }

// empData.empId = 1234;
// console.log(empData);

/*************************************************
 *********Prmitive data types*******************
 *************************************************/

// number => The data type that can store numbers with decimals or without decimals is called the number data type.
//Number must be stored without any quotations.

let num1 = 10;
let num2 = 10.5; //decimal number

console.log(num1);
console.log(typeof num1);
console.log(num2);
console.log(typeof num2);

//string => The data type that can store a colection of characters or text values
//String values must be stored with quotation: either single quotes, double quotes or backticks.

let firstName = "Sarth";
let lastName = 'Yadav';

console.log(firstName);
console.log(typeof firstName);
console.log(lastName);
console.log(typeof lastName);

//Backticks will be used to store the dynamic string

//normal string concatenation
console.log("Employee first name is " + firstName + ", and last name is " + lastName);

//dynamic string using backticks
console.log(`Employee first name is ${firstName}, and last name is ${lastName}`);

//boolean => Boolean data type represents the result of a condition in the form of true or false.
let result = 10 > 5;
console.log(result);
console.log(typeof result);

//undefined => `undefined` represents a variable that has been declared but not assigned to any value yet.
let empAge;
console.log(empAge);


//null = > `null` represnt a variable that has been declared and assigned to a `null` value intentionally.
let empSalary = 100000;
empSalary = null;
console.log(empSalary);


//Symbol : Symbol can help us to maintain a unique hidden identifier inside the object.
let countryOfOrigin = Symbol();
let productInfo = {
    "product": "Laptop",
    "productId": "13HJFJKH56",
    "price": 100000,
    [countryOfOrigin]: "China",
    "countryOfOrigin": "India"
}


//before Object
let employeeId = 1234;
let empName = "Bharath";
let visaStatus = false;

console.log(employeeId);
console.log(empName);
console.log(visaStatus);

//after object
let empData = {
    "id": 1234,
    "name": "Bharath",
    "visa": false
}

console.log(empData.id);
console.log(empData.name);
console.log(empData.visa);

console.log(empData);


//Array => Array data type can represent a collecction of vlaues stored together.

//before array
let fruit1 = "Apple";
let fruit2 = "Banana";
let fruit3 = "Orange";

let price1 = 100;
let price2 = 200;
let price3 = 150;

//after array
let fruits = ["Apple", "Banana", "Orange"];
let prices = [100, 200, 150];
let fruitAndPrices = ["Apple", 100, "Banana", 200, "Orange", 150];

console.log(fruitAndPrices[2]); //Banana
console.log(fruitAndPrices[3]); // 200

let fnp = [["Apple", 100], ["Banana", 200], ["Orange", 150]];
console.log(fnp[1][0]); //Banana
console.log(fnp[1][1]); // 200


// Function = > A function is nothing but a block of code or a collection of statements written together to complete a specific task.

//1. Identify the duplicate code and seperate the same  from the actual program.
//2. Copy the duplicate code and add it inside the block or curly braces
//3. Update unique name along with the keyword function to each and every block.

function launchBrowserAndLogin(browser){
    console.log(`Launch the ${browser} Browser`);
    console.log("Enter the URL: https://www.uat.icici.com/");
    console.log("Enter the username as 'Bharath' and password as 'Bharath@123'");
    console.log("Click on the login button");
}

function logoutAndCloseBrowser() {
    console.log("Logout from the application");
    console.log("Close the browser");

}

function getAccountBalance(){
    console.log("Navigate to account balance page");
    let accountBalance = 100000; //local variable
    return accountBalance;

}

//ES6 Datatypes (Set, Map, Date)

//Set=> set represents a collection of unique values.
//Map => Map represents a collection of key-value pairs.
//Date => Date represents a specific point in time.

//Set => Set represents a collection of unique values.
let empIds = new Set();
empIds.add(1234);
empIds.add(1235);
empIds.add(1236);
empIds.add(1234);

console.log(empIds);

//Map => Map represents a collection of key-value pairs.
let empDataMap = new Map();
empDataMap.set("id", 1234);
empDataMap.set("name", "Bharath");
empDataMap.set("visa", false);

console.log(empDataMap);

//Date => Date represents a specific point in time.
let currentDate = new Date();
console.log(currentDate);

//get current date.
let date = currentDate.getDate()
console.log(date);

//Get current Month.
let month = currentDate.getMonth() + 1; //Month are zero-based
console.log(month);

//Get current year.
let year = currentDate.getFullYear();
console.log(year);

//Get curent hours.
let hours = currentDate.getHours();
console.log(hours);

//Get current minutes.
let minutes = currentDate.getMinutes();
console.log(minutes);

//Get current seconds.
let seconds = currentDate.getSeconds();
console.log(seconds);