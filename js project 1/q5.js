const readline = require('readline').createInterface({
  input: process.stdin,
  output: process.stdout});
readline.question("Enter a number: ", n => {
  let sum = 0;
  for (let i = 1; i <= parseInt(n); i++) {sum += i;}
  console.log("Sum from 1 to " + n + " is: " + sum);
  readline.close();});
