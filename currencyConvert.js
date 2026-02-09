import readline from "readline";
import https from "https";
import chalk from "chalk";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const apiKey = "c0cf71f51de01c76fc4a60b7";
const url = `https://v6.exchangerate-api.com/v6/c0cf71f51de01c76fc4a60b7/latest/USD`;

const convertCurrency = (amount, currency) => {
  return (amount * currency).toFixed(2);
};

https.get(url, (response) => {
  let data = "";
  response.on("data", (chunk) => {
    data += chunk;
  });

  response.on("end", () => {
    const rates = JSON.parse(data).conversion_rates;

    rl.question("Enter the amount USD: ", (amount) => {
      rl.question(
        "Enter the target currency(e.g., INR,EUR,NPR): ",
        (currency) => {
          const rate = rates[currency.toUpperCase()];
          if (rate) {
            console.log(
              chalk.blue.bgRed.bold(
                `${amount} USD is approximately ${convertCurrency(amount, rate)} ${currency}`,
              ),
            );
          } else {
            console.log(`Invalid Currency Code`);
          }
          rl.close();
        },
      );
    });
  });
});
