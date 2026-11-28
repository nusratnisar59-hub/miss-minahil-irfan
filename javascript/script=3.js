// chp=7
// --- Increment & Decrement Practice ---

let a = 2;
let b = 3;
console.log(++a + b-- - ++b + b++ - a--);
// 3 + 3 * 3 + 3 - 3
// 3 + 9 + 3 - 3
// 15 - 3
// 12

// let b = 5;
// let c = 9;
// let cb = ++c - ++b - (b++ * --c) + ++c - --b;
// // // 10 - 6 - (6 * 9) + 10 - 6
// // // 10 - 6 - 54 + 10 - 6
// // // 10 - 6 - 64 - 6
// // console.log(cb);

// // let a = 2;
// // let b = 4;
// // let ab = a++ * ++b - --a * --b;
// // console.log(ab); // Output: 2 / 6 / 12 / 4 / 22 / 0 / 7 / 6

// // let c = 7;
// // let d = 3;
// // let cd = c-- * (--d - d--) * c-- + ++c - --c;
// // 7 * (2 - 2) * 6 + 6 - 5
// // 7 * 0 * 6 + 6 - 5
// // 0 + 6 - 5
// // 1
// //console.log(cd); // Output: 42 / 45 / 13 / 18 / 51


// // --- Variables & Strings ---
 
// // console.log(xy); // Output: 88 / 87 / 64 / 81 / 71 / 53 / 68 / 112

// // let name = "minahil";
// // let fName = "Irfan";
// // let fullName = name + " " + fName;
// // console.log(name + " " + fName);   //" " name fname k dermiyan space den k liy hothe hn.
// // console.log(fullName + 2 + 2);
// // console.log(2 + 2 +  fullName);


// // --- User Input using Prompt ---

// // let data = prompt("enter your age");
// // console.log(data);

// // let num = +prompt("enter your fav num");
// // let age = +prompt("enter your age");

// // console.log(num + age);

// // let age =  prompt("enter your number" ," +92")
// // console.log(age);

// // var age = +prompt("enter your num");
// // console.log(age + 6)





// //IF statements
// // var num1 = +prompt("num1"); //2
// // var sign = prompt("enter function here") //*
// // var num2 = +prompt("num2"); //6
// // // console.log(num1 + "*" + num2)

// // if(sign === "*"){
// //     console.log(num1 * num2);
// // }

// // if(sign === "+"){
// //     console.log(num1 + num2);
// // }

// // if(sign === "-"){
// //     console.log(num1 - num2);
// // }

// // if(false){
// //     console.log("hello")
// // }

// // var num = +prompt("enter number");
// // if(num === 5) {
// //     console.log(true);
// // }
// // var num = prompt("enter number");
// // if(num === "5") {
// //     console.log(true);
// // }
// // var num = prompt("enter number");
// // if(num !== "5") {
// //     console.log(true);
// // }

// // var num = prompt("enter your fav num");
// // if(num != 5){
// //      console.log(true);
// // }

// // var age = prompt("enter your fav age");

// // if(age >= 20){
// //     console.log("you r allow");
// // }
// // else{
// //     console.log("you r not allow");
// // }

// // q=

// // var signals = prompt("enter traffic signals colors");

// // if(signals === "red"){
// //     console.log("you must stop");
// // }
// // else if(signals === "yellow"){
// //     console.log("ready to go");
// // }
// // else if(signals === "green"){
// //     console.log("now go");
// // }
// // else{
// //     console.log("please select traffic colors");
// // }


// // q=

// // var frontedSkils = prompt("please enter your frontend skills");
// // var backendSkils = prompt("please enter ur backend Skils");

// // if(frontedSkils === "react" || backendSkils === "mngodb"){
// //     console.log("you r hired");
// // }else{
// //     console.log("you r not hire");
// // }

// // q=

// var frontedSkils = prompt("please enter your frontend skills");
// var backendSkils = prompt("please enter ur backend Skils");

// if(frontedSkils === "react" && backendSkils === "mngodb"){
//     console.log("you r hired");
// }else{
//     console.log("you r not hire");
// }


// // q=
// var frontedSkils = prompt("please enter your frontend skills");

// if(frontedSkils === "react"){

// var backendSkils = prompt("please enter ur backend Skils");

//     if (backendSkils === "mngodb") {
//         console.log("you r hired");
//     }else{
//         console.log("you r not hire");
//     }

// }else{
//     console.log("please learn react")
// }