const readline = require("readline");
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout});
rl.question("Enter first number: ", function(a) {
  rl.question("Enter second number: ", function(b) {
    rl.question("Enter operator (+, -, *, /): ", function(op) {
      let num1 = parseFloat(a);
      let num2 = parseFloat(b);
      let result;
         if (op === "+") {result = num1 + num2;}
         else if (op === "-") {result = num1 - num2;}
        else if (op === "*") {result = num1 * num2;}
         else if (op === "/") {
        if (num2 === 0) {console.log("Error: Cannot divide by zero.");rl.close();return;}result = num1 / num2;}
         else {console.log("Invalid operator.");rl.close();return;}
            console.log("Result: " + result);rl.close();});});});
