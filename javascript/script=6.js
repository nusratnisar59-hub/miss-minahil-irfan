// // q1
// // slice
// 1. slice(): index 0 se 2 tak copy karega, asal arr waisa hi rahega
// let arr = ["mon", "tues", "wed", "thurs", "fri", "sat", "sun"];
// let part = arr.slice(0, 3); // index 0, 1, 2

// console.log(part); // ["mon", "tues", "wed"]
// console.log(arr);  // ["mon", "tues", "wed", "thurs", "fri", "sat", "sun"] (unchanged)

// // q2
// // splice
// 2. splice(): index 1 par 0 delete karke "off-days" daalega, aur arr badal jayega
// let arr = ["mon", "tues", "wed", "thurs", "fri", "sat", "sun"];

// // Index 1 par 0 items delete, aur "off-days" add
// arr.splice(1, 0, "off-days");
// console.log(arr); // ["mon", "off-days", "tues", "wed", "thurs", "fri", "sat", "sun"]

// // Index 2 se 1 item delete (jo ab "tues" hai)
// arr.splice(2, 1);
// console.log(arr); // ["mon", "off-days", "wed", "thurs", "fri", "sat", "sun"]

// // q3
// // forloop
// let userCity = "isl";
// let cities = ["kara", "lhr", "isl", "multan"];

// for (let i = 0; i < cities.length; i++) {
//   if (userCity === cities[i]) {
//     console.log("City mil gaya: " + cities[i]);
//   }
// }

// // q=1
// let arr = ["mon", "tues", "wed", "thurs", "fri", "sat", "sun"];
// // console.log(arr.slice(0, 3));
// arr.splice(1, 0, "off-days");
// console.log(arr);

// q=2
// let userCity = prompt("enter your city"); // hyd
// let cities = ["kara", "lhr", "isl", "multan"];
// if (userCity === cities[0]) {
// }
// else if () {
// }

// q=3
// for (let i = 1; i < 5; i++) {
//   console.log(i); // 0 // 1 // 2 // 3 // 4
// }

// var num = +prompt("enter your fav num");//5
let arr = ["sun","mon", "tues", "wed"]
for(let i = 0; i < arr.length; i++){
    console.log(i, arr[i]);
}

// ### Is Code ka Kaam:

// * **`arr.length`**: Is array mein total `4` items hain[cite: 4], is liye loop `i = 0` se `i = 3` tak chalega (`0, 1, 2, 3`)[cite: 4].
// * **`console.log(arr[i])`**: Har chakkar mein array ka ek-ek item print karega[cite: 4]:
//   * `arr[0]` → `"sun"`[cite: 4]
//   * `arr[1]` → `"mon"`[cite: 4]
//   * `arr[2]` → `"tues"`[cite: 4]
//   * `arr[3]` → `"wed"`[cite: 4]

for(var i = 0; i <= 5; i++){
    console.log(i)
    break
    // if(i === 3){
    //     break;
    // }
}
// ```[cite: 5]

// // ### Is Code ka Kaam aur Output:
// // // * **`break` keyword**: Ye loop ko **foran wahin rok (khatam kar) deta hai**,