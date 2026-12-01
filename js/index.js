// Show the result on the page and in the console.
var output = document.getElementById("output");
var menu = document.getElementById("challenge");

function print(answer) {
    console.log(answer);
    output.textContent = String(answer);
}

// Question names shown in the menu.
var names = [
    "1. Personalized Greeting", "2. Currency Converter", "3. Even or Odd Checker",
    "4. Time of Day Greeting", "5. Average Score Calculator", "6. Simple Calculator",
    "7. Multiplication Table", "8. Even Numbers Printer", "9. Factorial Calculator",
    "10. Smallest Integer Finder", "11. Value Swapper",
    "12. Movie Access Checker", "13. Largest Number Finder", "14. Salary Calculator",
    "15. BMI Calculator", "16. Shopping Cart Total", "17. ATM Simulator",
    "18. FizzBuzz", "19. Star Pattern Printer", "20. Sum of Digits"
];

for (let i = 0; i < names.length; i++) {
    var option = document.createElement("option");
    option.value = i + 1;
    option.textContent = names[i];
    menu.appendChild(option);
}

document.getElementById("run").addEventListener("click", function () {
    var question = Number(menu.value);

    switch (question) {
        // Question 1: Ask for a name and age, then estimate the birth year.
        case 1: {
            var name = prompt("What is your name?");
            var age = Number(prompt("How old are you?"));
            var birthYear = new Date().getFullYear() - age;
            print("Hello " + name + "! You are " + age + " years old and you were born around " + birthYear);
            break;
        }

        // Question 2: Convert Egyptian pounds to other currencies.
        case 2: {
            var egp = Number(prompt("Enter the amount in EGP:"));
            var usd = (egp / 47.22).toFixed(2);
            var eur = (egp / 54.35).toFixed(2);
            var gbp = (egp / 61.95).toFixed(2);
            print(egp + " EGP = $" + usd + " USD, €" + eur + " EUR, £" + gbp + " GBP");
            break;
        }

        // Question 3: Use the remainder to check if the number is even or odd.
        case 3: {
            var number = Number(prompt("Enter a number:"));
            if (number % 2 === 0) print(number + " is an even number");
            else print(number + " is an odd number");
            break;
        }

        // Question 4: Display a greeting based on the hour.
        case 4: {
            var hour = Number(prompt("Enter the hour (0 to 23):"));
            if (hour < 12) print("Good morning!");
            else if (hour < 18) print("Good afternoon!");
            else print("Good evening!");
            break;
        }

        // Question 5: Calculate the average of three scores and check pass or fail.
        case 5: {
            var score1 = Number(prompt("Enter the first score:"));
            var score2 = Number(prompt("Enter the second score:"));
            var score3 = Number(prompt("Enter the third score:"));
            var average = (score1 + score2 + score3) / 3;
            if (average >= 50) status = "Pass";
            print("Average: " + average.toFixed(2) + ", Status: " + status);
            break;
        }

        // Question 6: Use switch to choose the math operation.
        case 6: {
            var first = Number(prompt("Enter the first number:"));
            var operator = prompt("Enter an operator: +, -, *, or /");
            var second = Number(prompt("Enter the second number:"));
            let answer;
            switch (operator) {
                case "+": answer = first + second; break;
                case "-": answer = first - second; break;
                case "*": answer = first * second; break;
                case "/": answer = first / second; break;
                default: answer = "Invalid operator";
            }
            print(first + " " + operator + " " + second + " = " + answer);
            break;
        }

        // Question 7: Print the multiplication table from 1 to 10.
        case 7: {
            var number = Number(prompt("Enter a number:"));
            let table = "";
            for (let i = 1; i <= 10; i++) {
                table += number + " x " + i + " = " + (number * i);
                if (i < 10) table += "\n";
            }
            print(table);
            break;
        }

        // Question 8: Print the even numbers from 2 to 10.
        case 8: {
            let evens = "";
            for (let number = 2; number <= 10; number += 2) evens += number;
            print(evens);
            break;
        }

        // Question 9: Calculate 5 factorial.
        case 9: {
            let factorial = 1;
            for (let number = 5; number >= 1; number--) factorial *= number;
            print(factorial);
            break;
        }

        // Question 10: Find the smallest integer whose square is greater than 50.
        case 10: {
            let number = 1;
            while (number * number <= 50) number++;
            print(number);
            break;
        }

        // Question 11: Swap two numbers without using a third variable.
        case 11: {
            let num1 = Number(prompt("Enter the first number:"));
            let num2 = Number(prompt("Enter the second number:"));
            num1 = num1 + num2;
            num2 = num1 - num2;
            num1 = num1 - num2;
            print("After Swapping: num1=" + num1 + ", num2=" + num2);
            break;
        }

        // Question 12: Allow entry if the user is 18 or older, or has a ticket.
        case 12: {
            var age = Number(prompt("How old are you?"));
            var ticket = prompt("Do you have a ticket? Enter yes or no:");
            var canEnter = age >= 18 || ticket === "yes";
            print("Access granted: " + canEnter);
            break;
        }

        // Question 13: Compare three numbers to find the largest.
        case 13: {
            var a = Number(prompt("Enter the first number:"));
            var b = Number(prompt("Enter the second number:"));
            var c = Number(prompt("Enter the third number:"));
            let largest = a;
            if (b > largest) largest = b;
            if (c > largest) largest = c;
            print("Largest number is: " + largest);
            break;
        }

        // Question 14: Pay 1.5 times the hourly rate for hours over 40.
        case 14: {
            var hours = Number(prompt("How many hours did you work?"));
            var rate = Number(prompt("What is your hourly rate?"));
            let regular = hours * rate;
            let overtime = 0;
            if (hours > 40) {
                regular = 40 * rate;
                overtime = (hours - 40) * rate * 1.5;
            }
            print("Regular: $" + regular + ", Overtime: $" + overtime + ", Total: $" + (regular + overtime));
            break;
        }

        // Question 15: Calculate BMI and choose the matching category.
        case 15: {
            var weight = Number(prompt("Enter your weight in kilograms:"));
            var height = Number(prompt("Enter your height in meters:"));
            var bmi = weight / (height * height);
            let category = "Obese";
            if (bmi < 18.5) category = "Underweight";
            else if (bmi < 25) category = "Normal weight";
            else if (bmi < 30) category = "Overweight";
            print("BMI: " + bmi.toFixed(2) + " - " + category);
            break;
        }

        // Question 16: Add 10% tax and a 5% discount for amounts over $100.
        case 16: {
            var amount = Number(prompt("Enter the purchase amount:"));
            var tax = amount * 0.10;
            let discount = 0;
            if (amount > 100) discount = amount * 0.05;
            var finalPrice = amount + tax - discount;
            print("Subtotal: $" + amount + ", Tax: $" + tax + ", Discount: $" + discount + ", Final: $" + finalPrice);
            break;
        }

        // Question 17: Choose to check the balance, withdraw, or deposit.
        case 17: {
            var operation = prompt("Choose: 1 for balance, 2 to withdraw, 3 to deposit:");
            let balance = Number(prompt("Enter the current balance:"));
            if (operation === "1") print("Your balance is: $" + balance);
            else if (operation === "2") {
                var amount = Number(prompt("Enter the withdrawal amount:"));
                balance = balance - amount;
                print("Withdrew $" + amount + ". New balance: $" + balance);
            } else if (operation === "3") {
                var amount = Number(prompt("Enter the deposit amount:"));
                balance = balance + amount;
                print("Deposited $" + amount + ". New balance: $" + balance);
            } else print("Invalid operation");
            break;
        }

        // Question 18: Print Fizz, Buzz, or FizzBuzz based on divisibility.
        case 18: {
            let result = "";
            for (let number = 1; number <= 100; number++) {
                if (number % 3 === 0 && number % 5 === 0) result += "FizzBuzz";
                else if (number % 3 === 0) result += "Fizz";
                else if (number % 5 === 0) result += "Buzz";
                else result += number;
                if (number < 100) result += " ";
            }
            print(result);
            break;
        }

        // Question 19: Add one more star on each row.
        case 19: {
            var rows = Number(prompt("How many rows do you want?"));
            let pattern = "";
            for (let row = 1; row <= rows; row++) {
                for (let star = 1; star <= row; star++) pattern += "*";
                if (row < rows) pattern += "\n";
            }
            print(pattern);
            break;
        }

        // Question 20: Convert each digit to a number and add the digits.
        case 20: {
            var number = prompt("Enter a number:");
            let sum = 0;
            for (let i = 0; i < number.length; i++) sum += Number(number[i]);
            print("Sum of digits: " + sum);
            break;
        }
    }
});
