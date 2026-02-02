rl.question("Enter a number: ", (num) => {
  if (num % 2 === 0)
    console.log("Even Number");
  else
    console.log("Odd Number");
  rl.close();
});
