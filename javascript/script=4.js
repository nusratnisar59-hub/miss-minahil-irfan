// IF condition example

// agr === 18 ho tho print hoga iske ilawa nhi

let age = +prompt("enter your age");

if(age === 18){
    console.log("your are allow")
}

// !== 18 k ilawa kuch bhi ho tab hi print hoga

// if(age !== 18){
//     console.log("your are allow")
// }
// >= 18 se zayda ho

// if(age >= 18){
//     console.log("your are allow")
// }
// <= 18 se kam ho

// if (age <= 18) {
//     console.log("your are allow");
// } else {
//     console.log("you r not allow");
// }


// City-wise if-else if ladder example
// let city = prompt("enter your city");

// if (city === "karachi") {
//     console.log("wlecome to the city of lights");
// } 
// else if (city === "lahore") {
//     console.log("welcome to the city of garden");
// } 
// else if (city === "peshawar") {
//     console.log("welcome to the city of flowers");
// } 
// else if (city === "multan") {
//     console.log("welcome to the city of saints");
// } 
// else {
//     console.log("welcome to the " + city);
// }


// if else game code

// let traficLight = prompt("enter trafic signals colors");
// if (traficLight === "red"){
//     console.log("stop");
// }
// else if(traficLight === "yellow"){
//     console.log("start");
// }
// else if(traficLight === "green"){
//     console.log("go now");
// }
// else (traficLight === "blue"){
//     console.log("runing time");
// }


// video = 4
// var lights = prompt("traffic lights");

// if (lights === "red"){
//     alert("please must stop");
// }else if(lights === "yellow"){
//     alert("ready to go");
// }else if(lights === "green"){
//     alert("please go");
// }else{
//     alert("sorry i cant understand")
// }
 



// 11/19/26
// q=2
// var frontendSkils = prompt("please enter your frontend skills");
// var backendSkills = prompt("please enter your backend skills");

// if(frontendSkils === "html" && backendSkills === "node js"){
//     alert("you are hired");
// }else{
//     alert("you are not hired");
// }
// && is ka matlab hy k dono equal ho

// q=

if(frontendSkils === "html" || backendSkills === "node js"){
    alert("you are hired");
}else{
    alert("you are not hired");
}
// || dono me se koi bhi true ho tho true ho jayga
// 1. Basic if / else
let frontend = prompt("please enter your Frontend language");
let backend = prompt("please enter your backend language");

if (frontend === "reactjs") {
    console.log("your are hired");
} else {
    console.log("your are not hired");
}

// && Operator
if (frontend === "javascript" && backend === "nodejs") {
    console.log("your are hired");
} else {
    console.log("your are not hired");
}

// OR || Operator
if (frontend === "java" || backend === "nodejs") {
    console.log("your are hired");
} else {
    console.log("your are not hired");
}


// 2. toLowerCase() aur toUpperCase()
// let frontend = prompt("please enter your Frontend language");
// let backend = prompt("please enter your backend language");

console.log(frontend.toLowerCase());
console.log(frontend.toUpperCase());

if (frontend.toLocaleLowerCase() === "reactjs") {
    console.log("your are hired");
} else {
    console.log("your are not hired");
}

if (frontend.toUpperCase() === "REACTJS") {
    console.log("your are hired");
} else {
    console.log("your are not hired");
}


// // 3. Nested if / else
// let frontend = prompt("please enter your Frontend language");

// if (frontend === "reactjs") {
//     let backend = prompt("please enter your backend language");
//     if (backend === "nodejs") {
//         console.log("your are hired");
//     } else {
//         console.log("go first learn nodejs");
//     }
// } else {
//     console.log("your are not hired");
// }