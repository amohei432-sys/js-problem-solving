
// 1
var name = "Ahmed";
var age = 20;
console.log("Hello " + name + "! You are " + age + " years old and you were born around " + (2026 - age));

var name = "Sara";
var age = 25;
console.log("Hello " + name + "! You are " + age + " years old and you were born around " + (2026 - age));

// 2
var egp = 1000;
console.log(egp + " EGP = $" + (egp / 47.22).toFixed(2) + " USD, €" + (egp / 54.35).toFixed(2) + " EUR, £" + (egp / 61.95).toFixed(2) + " GBP");

// 3
var num = 24;
if (num % 2 == 0) {
  console.log(num + " is an even number");
} else {
  console.log(num + " is an odd number");
}

// 4
var hour = 14;
if (hour <= 11) {
  console.log("Good morning!");
} else if (hour <= 17) {
  console.log("Good afternoon!");
} else {
  console.log("Good evening!");
}

// 5
var score1 = 60;
var score2 = 70;
var score3 = 55;
var avg = (score1 + score2 + score3) / 3;
var status = "Fail";
if (avg >= 50) {
  status = "Pass";
}
console.log("Average: " + avg.toFixed(2) + ", Status: " + status);

// 6
var num1 = 10;
var num2 = 5;
var op = "+";
var result;
switch (op) {
  case "+": result = num1 + num2; break;
  case "-": result = num1 - num2; break;
  case "*": result = num1 * num2; break;
  case "/": result = num1 / num2; break;
}
console.log(num1 + " " + op + " " + num2 + " = " + result);

// 7
var number = 7;
for (var i = 1; i <= 10; i++) {
  console.log(number + " x " + i + " = " + number * i);
}

// 8
for (var i = 2; i <= 10; i += 2) {
  console.log(i);
}

// 9
var factorial = 1;
for (var i = 1; i <= 5; i++) {
  factorial = factorial * i;
}
console.log(factorial);

// 10
var n = 1;
while (n * n <= 50) {
  n++;
}
console.log(n);

// 11
var num1 = 5;
var num2 = 10;
num1 = num1 + num2;
num2 = num1 - num2;
num1 = num1 - num2;
console.log("After Swapping: num1=" + num1 + ", num2=" + num2);

// 12
var age = 16;
var hasTicket = true;
console.log("Access granted: " + (age >= 18 || hasTicket));

// 13
var a = 45;
var b = 67;
var c = 23;
var largest;
if (a > b) {
  if (a > c) {
    largest = a;
  } else {
    largest = c;
  }
} else {
  if (b > c) {
    largest = b;
  } else {
    largest = c;
  }
}
console.log("Largest number is: " + largest);

// 14
var hours = 45;
var rate = 20;
var regular = hours * rate;
var overtime = 0;
if (hours > 40) {
  regular = 40 * rate;
  overtime = (hours - 40) * rate * 1.5;
}
console.log("Regular: $" + regular + ", Overtime: $" + overtime + ", Total: $" + (regular + overtime));

// 15
var weight = 70;
var height = 1.75;
var bmi = weight / (height * height);
var category;
if (bmi < 18.5) {
  category = "Underweight";
} else if (bmi < 25) {
  category = "Normal weight";
} else if (bmi < 30) {
  category = "Overweight";
} else {
  category = "Obese";
}
console.log("BMI: " + bmi.toFixed(2) + " - " + category);

// 16
var amount = 120;
var tax = amount * 0.1;
var discount = 0;
if (amount > 100) {
  discount = amount * 0.05;
}
var final = amount + tax - discount;
console.log("Subtotal: $" + amount + ", Tax: $" + tax + ", Discount: $" + discount + ", Final: $" + final);

// 17
var operation = 2; // 1:Balance 2:Withdraw 3:Deposit
var money = 100;
var balance = 500;
if (operation == 1) {
  console.log("Your balance is: $" + balance);
} else if (operation == 2) {
  balance = balance - money;
  console.log("Withdrew $" + money + ". New balance: $" + balance);
} else if (operation == 3) {
  balance = balance + money;
  console.log("Deposited $" + money + ". New balance: $" + balance);
}

// 18
for (var i = 1; i <= 100; i++) {
  if (i % 15 == 0) {
    console.log("FizzBuzz");
  } else if (i % 3 == 0) {
    console.log("Fizz");
  } else if (i % 5 == 0) {
    console.log("Buzz");
  } else {
    console.log(i);
  }
}

// 19
var rows = 5;
for (var i = 1; i <= rows; i++) {
  var line = "";
  for (var j = 1; j <= i; j++) {
    line += "*";
  }
  console.log(line);
}

// 20
var digits = "123";
var sum = 0;
for (var i = 0; i < digits.length; i++) {
  sum = sum + Number(digits[i]);
}
console.log("Sum of digits: " + sum);
