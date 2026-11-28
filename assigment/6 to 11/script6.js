// 1. Write a program to take a number in a variable, do the 
// required arithmetic to display the following result in your 
// browser: 

let a = 10;
console.log(a);

console.log(++a);
console.log(a);

console.log(a++);
console.log(a);

console.log(--a);
console.log(a);

console.log(a--);
console.log(a);

// 2. What will be the output in variables a, b & result after 
// execution of the following script: 
// var a = 2, b = 1; 
// var result = --a - --b + ++b + b--; 
// Explain the output at each stage: 

a = 2;
b = 1;

console.log(--a - --b + ++b + b--);
            //  --1 - 0  +  1  +  1
            //   1 + 1 +  1 
            //   3

//  3. Write a program that takes input a name from user & 
// greet the user. 
let userName = prompt("enter name");
console.log( userName );

// 4. Write a program to take input a number from user & 
// display it’s multiplication table on your browser. If user 
// does not enter a new number, multiplication table of 5 
// should be displayed by default.

let input = prompt("enter table");
let num = Number(input)||5;
for (let i=1; i<=10; i++){
console.log(`${num} * ${i} = ${num * i})`);
};

// 6. Take 
// a) Take three subjects name from user and store them in 3 
// different variables. 
// b) Total marks for each subject is 100, store it in another 
// variable. 
// c) Take obtained marks for first subject from user and 
// stored it in different variable.
// d) Take obtained marks for remaining 2 subjects from user 
// and store them in variables. 
// e) Now calculate total marks and percentage and show the 
// result in browser like this.(Hint: user table)

// a) 3 subjects ke naam
let sub1 = prompt("Enter first subject name:");
let sub2 = prompt("Enter second subject name:");
let sub3 = prompt("Enter third subject name:");

// b) Har subject ke total marks
let totalMarksPerSub = 100;

// c & d) Teeno subjects ke obtained marks
let obt1 = Number(prompt("Enter obtained marks for " + sub1 + ":"));
let obt2 = Number(prompt("Enter obtained marks for " + sub2 + ":"));
let obt3 = Number(prompt("Enter obtained marks for " + sub3 + ":"));

// Har subject ki percentage
let per1 = (obt1 / totalMarksPerSub) * 100;
let per2 = (obt2 / totalMarksPerSub) * 100;
let per3 = (obt3 / totalMarksPerSub) * 100;

// e) Grand Total aur Overall Percentage
let grandTotalMarks = totalMarksPerSub * 3;
let totalObtained = obt1 + obt2 + obt3;
let totalPercentage = (totalObtained / grandTotalMarks) * 100;

// Browser mein Table dikhana
document.write(`
  <table border="1" cellpadding="8" cellspacing="0">
    <tr>
      <th>Subject</th>
      <th>Total Marks</th>
      <th>Obtained Marks</th>
      <th>Percentage</th>
    </tr>
    <tr>
      <td>${sub1}</td>
      <td>${totalMarksPerSub}</td>
      <td>${obt1}</td>
      <td>${per1}%</td>
    </tr>
    <tr>
      <td>${sub2}</td>
      <td>${totalMarksPerSub}</td>
      <td>${obt2}</td>
      <td>${per2}%</td>
    </tr>
    <tr>
      <td>${sub3}</td>
      <td>${totalMarksPerSub}</td>
      <td>${obt3}</td>
      <td>${per3}%</td>
    </tr>
    <tr>
      <th>Total</th>
      <th>${grandTotalMarks}</th>
      <th>${totalObtained}</th>
      <th>${totalPercentage.toFixed(2)}%</th>
    </tr>
  </table>
`);