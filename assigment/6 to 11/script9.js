// 1 Write a program to take “city” name as input from user. If user enters “Karachi”, welcome the user like this: “Welcome to city of lights”
let city = prompt("Enter city name:");

if (city.toLowerCase() === "karachi") {
  console.log("Welcome to city of lights");
}

//2 Write a program to take “gender” as input from user. If the user is male, give the message: Good Morning Sir. If the user is female, give the message: Good Morning Ma’am.
// let gender = prompt("Enter your gender (male/female):");

// if (gender.toLowerCase() === "male") {
//   console.log("Good Morning Sir");
// } else if (gender.toLowerCase() === "female") {
//   console.log("Good Morning Ma’am");
// } else {
//   console.log("Good Morning");
// }

// //3 Write a program to take input color of road traffic signal from the user & show the message according to this table:
// let signalColor = prompt("Enter traffic signal color (Red, Yellow, Green):");

// if (signalColor.toLowerCase() === "red") {
//   console.log("Must Stop");
// } else if (signalColor.toLowerCase() === "yellow") {
//   console.log("Ready to move");
// } else if (signalColor.toLowerCase() === "green") {
//   console.log("Move now");
// } else {
//   console.log("Invalid signal color");
// }

// // 4. Write a program to take input remaining fuel in car (in litres) from user. If the current fuel is less than 0.25litres, show the message “Please refill the fuel in your car”
// let fuel = Number(prompt("Enter remaining fuel in car (in litres):"));

// if (fuel < 0.25) {
//   console.log("Please refill the fuel in your car");
// }

// // 5. Run this script, & check whether alert message would be displayed or not. Record the outputs.
// // a.
//  var a = 4;
// if (++a === 5){
// alert("given condition for variable a is true");
// }
// // b.
//  var b = 82; 
// if (b++ === 83){ 
// alert("given condition for variable b is true"); 
// } 
// // c.
//  var c = 12; 
// if (c++ === 13){ 
// alert("condition 1 is true"); 
// } 
// if (c === 13){ 
// alert("condition 2 is true"); 
// } 
// if (++c < 14){ 
// alert("condition 3 is true"); 
// } 
// if(c === 14){ 
// alert("condition 4 is true"); 
// } 

// // d.
//  var materialCost = 20000; 
// var laborCost = 2000; 
// var totalCost = materialCost + laborCost; 
// if (totalCost === laborCost + materialCost){ 
// alert("The cost equals"); 
// } 
// // e. 
// if (true){ 
// alert("True"); 
// } 
// if (false){ 
// alert("False"); 
// } 
// f.
//  if("car" < "cat"){ 
// alert("car is smaller than cat"); 
// } 


// 6. Write a program to take input the marks obtained in three 
// subjects & total marks. Compute & show the resulting 
// percentage on your page. Take percentage & compute 
// grade as per following table: 

const sub1= Number(prompt("Enter marks obtained in subject 1"));
const sub2= Number(prompt("Enter marks obtained in subject 2"));
const sub3= Number(prompt("Enter marks obtained in subject 3"));
const totalMarks= Number(prompt("total marks"));

// 2. calculate marks & percentage
const marksObtained = sub1 + sub2 + sub3;
const percentage= (marksObtained / totalMarks) * 100;

let grade = "";
let remarks = "";

if(percentage >= 80) {
    grade= "A-one";
    remarks= "excellent";
}else if(percentage >= 70){
    grade = "A";
    remarks = "good";
}else if(percentage >= 60) {
    grade = "B";
    remarks = "ipmrove work";
}else {
    grade = "fail";
    remarks = "sorry";
}

// 7. Guess game: 
// Store a secret number (ranging from 1 to 10) in a variable. 
// Prompt user to guess the secret number. 
// a. If user guesses the same number, show “Bingo! Correct 
// answer”. 
// b. If the guessed number +1 is the secret number, show 
// “Close enough to the correct answer”.

// 1. Secret number store karna (1 se 10 ke darmiyan)
        let secretNumber = 7;

        // 2. User se prompt ke zariye guess lena (Number() mein convert karke)
        let userGuess = Number(prompt("Guess the secret number (between 1 and 10):"));

        // 3. Conditions check karna
        if (userGuess === secretNumber) {
            alert("Bingo! Correct answer");
        } else if (userGuess + 1 === secretNumber) {
            alert("Close enough to the correct answer");
        } else {
            alert("Wrong guess! Try again.");
        }


// 8. Write a program to check whether the given number is 
// divisible by 3. Show the message to the user if the number 
// is divisible by 3. 
        // 1. User se number input lena
        let num = Number(prompt("Enter a number to check if it is divisible by 3:"));

        // 2. Check karna ke number 3 se divisible hai ya nahi
        if (num % 3 === 0) {
            alert(num + " is divisible by 3.");
        } else {
            alert(num + " is not divisible by 3.");
        }

    //    9. Write a program that checks whether the given input is an 
// even number or an odd number.  

// 1. User se number input lena
        let num = Number(prompt("Enter a number to check if it is even or odd:"));

        // 2. Even ya odd check karna
        if (num % 2 === 0) {
            alert(num + " is an even number.");
        } else {
            alert(num + " is an odd number.");
        }

        // 10. Write a program that takes temperature as input and 
// shows a message based on following criteria 
// a. T > 40 then “It is too hot outside.” 
// b. T > 30 then “The Weather today is Normal.” 
// c. T > 20 then “Today’s Weather is cool.” 
// d. T > 10 then “OMG! Today’s weather is so Cool.” 

// 1. User se temperature input lena
        let T = Number(prompt("Enter the temperature:"));

        // 2. Criteria ke mutabiq condition check karna
        if (T > 40) {
            alert("It is too hot outside.");
        } else if (T > 30) {
            alert("The Weather today is Normal.");
        } else if (T > 20) {
            alert("Today’s Weather is cool.");
        } else if (T > 10) {
            alert("OMG! Today’s weather is so Cool.");
        } else {
            alert("It is freezing cold today!");
        }

//        11. Write a program to create a calculator for +,-,*, / & % using if statements. Take the following input:
// a. First number
// b. Second number
// c. Operation (+, -, *, /, %)
// Compute & show the calculated result to user.

        // 1. User se input lena
        let num1 = Number(prompt("Enter first number:"));
        let num2 = Number(prompt("Enter second number:"));
        let operation = prompt("Enter operation (+, -, *, /, %):");

        // 2. Operation ke mutabiq calculation karna
        if (operation === "+") {
            alert("Result: " + (num1 + num2));
        } else if (operation === "-") {
            alert("Result: " + (num1 - num2));
        } else if (operation === "*") {
            alert("Result: " + (num1 * num2));
        } else if (operation === "/") {
            if (num2 === 0) {
                alert("Cannot divide by zero!");
            } else {
                alert("Result: " + (num1 / num2));
            }
        } else if (operation === "%") {
            alert("Result: " + (num1 % num2));
        } else {
            alert("Invalid operation! Please enter +, -, *, /, or %.");
        }