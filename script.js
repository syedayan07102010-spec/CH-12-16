// ================== 1. Character Check ==================
var ch = prompt("Q1: Enter a character");
var code = ch.charCodeAt(0);

if (code >= 48 && code <= 57) {
  alert("Q1: It is a Number");
}
else if (code >= 65 && code <= 90) {
  alert("Q1: It is an Uppercase Letter");
}
else if (code >= 97 && code <= 122) {
  alert("Q1: It is a Lowercase Letter");
}
else {
  alert("Q1: Invalid input");
}

// ================== 2. Larger Number ==================
var num1 = parseInt(prompt("Q2: Enter first number"));
var num2 = parseInt(prompt("Q2: Enter second number"));

if (num1 > num2) {
  alert("Q2: " + num1 + " is larger");
}
else if (num2 > num1) {
  alert("Q2: " + num2 + " is larger");
}
else {
  alert("Q2: Both numbers are equal");
}

// ================== 3. Positive / Negative / Zero ==================
var num = parseInt(prompt("Q3: Enter a number"));

if (num > 0) {
  alert("Q3: Number is Positive");
}
else if (num < 0) {
  alert("Q3: Number is Negative");
}
else {
  alert("Q3: Number is Zero");
}

// ================== 4. Vowel Check ==================
var letter = prompt("Q4: Enter a character");

if (letter === "a" || letter === "e" || letter === "i" || letter === "o" || letter === "u" ||
    letter === "A" || letter === "E" || letter === "I" || letter === "O" || letter === "U") {
  alert("Q4: true (It is a vowel)");
}
else {
  alert("Q4: false (Not a vowel)");
}

// ================== 5. Password Validation ==================
var correctPassword = "abc123";
var userPassword = prompt("Q5: Enter your password");

if (userPassword === "") {
  alert("Q5: Please enter your password");
}
else if (userPassword === correctPassword) {
  alert("Q5: Correct! The password you entered matches the original password");
}
else {
  alert("Q5: Incorrect password");
}

// ================== 6. If Else Fix ==================
var greeting;
var hour = 13;

if (hour < 18) {
  greeting = "Good day";
}
else {
  greeting = "Good evening";
}

alert("Q6: " + greeting);

// ================== 7. Time Program ==================
var time = parseInt(prompt("Q7: Enter time in 24-hour format (e.g. 1900)"));

if (time >= 0 && time < 1200) {
  alert("Q7: Good Morning");
}
else if (time >= 1200 && time < 1700) {
  alert("Q7: Good Afternoon");
}
else if (time >= 1700 && time < 2100) {
  alert("Q7: Good Evening");
}
else if (time >= 2100 && time <= 2359) {
  alert("Q7: Good Night");
}
else {
  alert("Q7: Invalid Time");
}