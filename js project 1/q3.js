const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout});
rl.question("Enter first number: ", function(a) {
  rl.question("Enter second number: ", function(b) {
    rl.question("Enter third number: ", function(c) {
      let num1 = parseFloat(a);
      let num2 = parseFloat(b);
      let num3 = parseFloat(c);
        let largest;
      if (num1 >= num2 && num1 >= num3) { largest = num1;}
     else if (num2 >= num1 && num2 >= num3) {largest = num2;} 
    else {largest = num3;}
      console.log("The largest number is: " + largest);rl.close();});
  });
});
