
let lengthInput = prompt("Enter password length (8 to 20):");
let length = parseInt(lengthInput);

if (isNaN(length) || length < 8) {
  alert("Password must be at least 8 characters.");
} else if (length > 20) {
  alert("Maximum 20 characters allowed.");
} else {
  const lowercase = "abcdefghijklmnopqrstuvwxyz".split("");
  const uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
  const numbers = "0123456789".split("");
  const symbols = ["!", "@", "#", "$", "%", "&", "*"];

  const groups = [lowercase, uppercase, numbers, symbols];
  let password = "";

  for (let i = 0; i < length; i++) {
    let randomGroupIndex = Math.floor(Math.random() * groups.length);
    let selectedGroup = groups[randomGroupIndex];

    let randomCharIndex = Math.floor(Math.random() * selectedGroup.length);
    password += selectedGroup[randomCharIndex];
  }

  alert(`Your password is: ${password} (Length: ${password.length})`);
}