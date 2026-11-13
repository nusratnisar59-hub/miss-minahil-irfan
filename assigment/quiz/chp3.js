// Q1: Declare a variable called age & assign to it your age. Show your age in an alert box.
let age = 15;
alert("i am " + age + "year old");

// Q2: Declare & initialize a variable to keep track of how many times a visitor has visited a web page. Show his/her number of visits on your web page. For example: “You have visited this site N times”.
let visits = 14;
document.write("You have visited this site " + visits + " times");

// Q3: Declare a variable called birthYear & assign to it your birth year. Show the following message in your browser:
let birthYear = 1990;
document.write("My birth year is " + birthYear + "<br>");
document.write("Data type of my declared variable is " + typeof birthYear);

// Q4: A visitor visits an online clothing store [www.xyzClothing.com](https://www.xyzClothing.com). Write a script to store in variables the following information:
// a. Visitor’s name
let visitorName = "Nusrat";

// b. Product title
let productTitle = "T-shirt(s)";

// c. Quantity i.e. how many products a visitor wants to order
// Show the following message in your browser: “John Doe ordered 5 T-shirt(s) on XYZ Clothing store”.
let quantity = 5;

document.write(visitorName + " ordered " + quantity + " " + productTitle + " on XYZ Clothing store");