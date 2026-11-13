// Q1: Write a program that take two numbers & add them in a new variable. Show the result in
let num1 = 3;
let num2 = 5;
let sum = num1 + num2;
console.log("sum of" + num1 + "and" + num2 + "is" + sum);

// Q2: Repeat task 1 for subtraction, multiplication, division & modulus
let a = 10;
let b = 5;

let sub = a - b;
let mul = a * b;
let div = a / b;
let mod = a % b;

document.write("Subtraction of " + a + " and " + b + " is " + sub + "<br>");
document.write("Multiplication of " + a + " and " + b + " is " + mul + "<br>");
document.write("Division of " + a + " and " + b + " is " + div + "<br>");
document.write("Modulus of " + a + " and " + b + " is " + mod);

// Q3: Do the following using JS Mathematic Expressionsa. Declare a variable.b. Show the value of variable in your browser like “Value after variable declaration is: ??”.c. Initialize the variable with some number.d. Show the value of variable in your browser like “Initial value: 5”.e. Increment the variable.f. Show the value of variable in your browser like “Value after increment is: 6”.g. Add 7 to the variable.h. Show the value of variable in your browser like “Value after addition is: 13”.i. Decrement the variable.j. Show the value of variable in your browser like “Value after decrement is: 12”.k. Show the remainder after dividing the variable’s value by 3.
// l. Output : “The remainder is : 0”.
let myVar;
console.log("Value after variable declaration is " + myVar + "<br>");

myVar = 5;
console.log("Initial value: " + myVar + "<br>");

myVar++;
console.log("Value after increment is: " + myVar + "<br>");

myVar += 7; // myVar = myVar + 7
console.log("Value after addition is: " + myVar + "<br>");

myVar--;
console.log("Value after decrement is: " + myVar + "<br>");

let remainder = myVar % 3;
console.log("The remainder is : " + remainder);

// Q4: Cost of one movie ticket is 600 PKR. Write a script to store ticket price in a variable & calculate the cost of buying 5 tickets to a movie. Example output: Total cost to buy 5 tickets to a movie is 3000PKR(ایک مووی ٹکٹ کی قیمت 600 روپے ہے۔ 5 ٹکٹوں کی کل قیمت معلوم کرنے کے لیے اسکرپٹ لکھیں۔)Ans 4:
let ticketPrice = 600;
let totalCost = ticketPrice * 5;
console.log("Total cost to buy 5 tickets to a movie is " + totalCost + "PKR");

// Q5: Write a script to display multiplication table of any number in your browser
let num = 4;
console.log("Table of " + num);
console.log(num + " x 1 = " + (num * 1));
console.log(num + " x 2 = " + (num * 2));
console.log(num + " x 3 = " + (num * 3));
console.log(num + " x 4 = " + (num * 4));
console.log(num + " x 5 = " + (num * 5));
console.log(num + " x 6 = " + (num * 6));
console.log(num + " x 7 = " + (num * 7));
console.log(num + " x 8 = " + (num * 8));
console.log(num + " x 9 = " + (num * 9));
console.log(num + " x 10 = " + (num * 10));

// Q6: The Temperature Converter:
// a. Store a Celsius temperature into a variable.
// b. Convert it to Fahrenheit & output “NN°C is NN°F”.
// c. Now store a Fahrenheit temperature into a variable.
// -d. Convert it to Celsius & output “NN°F is NN°C
let celsius = 25;
let fahrenheitFromC = (celsius * 9/5) + 32;
console.log(celsius + "°C is " + fahrenheitFromC + "°F<br>");

let fahrenheit = 70;
let celsiusFromF = (fahrenheit - 32) * 5/9;
console.log(fahrenheit + "°F is " + celsiusFromF + "°C");