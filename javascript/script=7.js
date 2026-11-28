// // ineshlization i=0; conditaion i>0; updation i++
// // classwork
// for(let i=1; i<=5; i++){
//     console.log(i)//1
//     if(i === 3){
//         break;
//     }
// }

// for(let i=1; i<=5; i++){
//     console.log(i)//1
//     if(i === 3){
//         break;
//     }
// }

// let days = ["mon", "tues", "wed", "thur", "fri", "sat", "sun"];
// console.log(days[0]);
// console.log(days[1]);
// console.log(days[2]);
// console.log(days[3]);

// // bar bar console se acha hy loop chalao


// for(let i=0; i < days.length; i++){
//     //console.log(i)
//     //consol.log(days[i])
// }


// pehle + lagane ka matlab hai ke us text ko number mein tabdeel (convert) kar do.


// let favnum = +prompt("enter num");
// for(let i=1; i<=10; i++){
//     console.log(favnum + " * " + i + " = " + favnum*i)
// }

// let fav= +prompt("num");
// for(let i=1; i<=15; i++){
//     console.log(fav + " * ", + i + " = ", fav*i)
// }





// Homework

// 1
// let fav = +prompt("Number likhein:");
// for (let i = 1; i <= 15; i++) {
//   console.log(`${fav} * ${i} = ${fav * i}`);
// }


// 2
// let fav = +prompt("Number likhein:");
// for (let i = 15; i >= 1; i--) {
//   console.log(`${fav} * ${i} = ${fav * i}`);
// }

// 3

// let fav = +prompt("Kis number ka table chahiye?");
// let limit = +prompt("Kahan tak print karna hai?");

// for (let i = 1; i <= limit; i++) {
//   console.log(`${fav} * ${i} = ${fav * i}`);
// }


// 4


// let limit = +prompt("Kahan tak even numbers chahiye?");
// for (let i = 1; i <= limit; i++) {
//   if (i % 2 === 0) {
//     console.log(i);
//   }
// }



// let limit=[22, 43, 88, 90, 10, 67];
// for (let i = 0; i <= limit.length; i += 2) {
//   if (limit[i] % 2 !== 0) {
//     console.log("even", limit[i]);
//   }
// }


// 5


// let text = prompt("Kya likhna hai?");
// let count = +prompt("Kitni baar likhna hai?");

// for (let i = 1; i <= count; i++) {
//   console.log(`${i}: ${text}`);
// }


// 6

// let limit = +prompt("Kahan tak odd numbers chahiye?");

// for (let i = 1; i <= limit; i++) {
//   if (i % 2 !== 0) {
//     console.log(i);
//   }
// }

// 7

// let limit = +prompt("Kahan tak odd numbers chahiye?");

// for (let i = 1; i <= limit; i += 2) {
//   console.log(i);
// }



// video=4 class


// let palindromeword =prompt("enter ur palindromeword");

// // wow 2 3
// // index me 1 no kam hota ht or lenght me ek no zayda hota hy
// //  i = 0;,condation chali,  i < 5; cheak hoi i++; updation
// let arr = ["mon", "tues", "wed", "thur", "fri", "sat", "sun"];
// console.log(arr[1])
// //3 -1 = 2 -1
// let palindrome = "";
// for(let i = palindromeword.lenght -i; i > 0; i--){
//     console.log(palindromeword[i])

//     palindrome += palindrome[i];


//     if(palindrome === palindromeword){

//      console.log("it is a palindromeword", palindromeword)

//     }else{
//         ("it is not palindromeword")
//     }
// };


// for (let i=5; i>0; i--){
//     console.log(i);
// }



// //Nested loop

// let limit=[22, 43, 88, 90, 10, 67];
// for (let i = 0; i <= limit.length; i += 2) {
//   if (limit[i] % 2 === 0) {
//     console.log("even", limit[i]);
//   }
// }

let limit=[22, 43, 88, 90, 10, 67];
for (let i = 0; i <= limit.length; i += 2) {
  if (limit[i] % 2 !== 0) {
    console.log("even", limit[i]);
  }
}
