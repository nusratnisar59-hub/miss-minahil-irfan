//0  name ko index me use kya

// let name = prompt("enter your name");
// for (let i = 0; i < name.length; i++) {
//   console.log(name[i]);
// }

// 1. Reverse Loop se Har Letter Print Karna

// let name = prompt("enter your name");
// for (let i = name.length - 1; i >= 0; i--) {
//   console.log(name[i]);
// }
// // let name = "minahil";
// // console.log(name[2]);

// 2. Reverse Loop se Ulta Naam Variable Mein Store Karna
// let name = prompt("enter your name");
// let fullName = "";
// for (let i = name.length - 1; i >= 0; i--) {
//   fullName += name[i];
// }
// console.log(fullName);

// // 3. (=) Replace aur (+=) Append Operator
// let schol = "SIT";
// schol = "saylani";
// console.log(schol); // "saylani"

// schol = "SIT";
// schol += " saylani";
// console.log(schol); // "SIT saylani"

// // 4. Forward Loop se Seedha Naam Store Karna
// let name = prompt("enter your name")
// fullName = "";
// for (let i = 0; i < name.length; i++) {
//   fullName += name[i];
// }
// console.log(fullName);

// // 5. Palindrome Word Checker (if / else)
// let word = prompt("enter your palindrome word here");
// let reverse = "";

// for (let i = word.length - 1; i >= 0; i--) {
//   reverse += word[i];
// }

// if (word === reverse) {
//   console.log("IT's palindrome word");
// } else {
//   console.log("It's not palindrome word");
// }

// // 6. Nested for Loop
// for (let i = 0; i <= 5; i++) {
//   for (let j = 1; j <= 5; j++) {
//     console.log(i, j);
//   }
// }

// 7 agr pehla word capital kerna ho tho
// let name = prompt("enter your name");
// let fullName = "";

// if (name) {
//   for (let i = 0; i < name.length; i++) {
//     if (i === 0) {
//       fullName += name[i].toUpperCase();
//     } else {
//       fullName += name[i];
//     }
//   }
// }

// console.log(fullName);