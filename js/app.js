'use strict';

// 1. Запитай у користувача його вік і визначи, ким він є: дитиною (0-11), підлітком (12-17), дорослим (18_59) або пенсіонером (60 ...), передбач можливість введення невірних даних.
const determineAge = () => {
  let message;
  const userAge = parseInt(prompt('Type your age: '));

  if (isNaN(userAge) || userAge < 0 || userAge > 100) {
    message = 'Enter correct age';
  } else {
    switch (true) {
      case userAge > 0 && userAge < 12:
        message = 'You are child';
        break;
      case userAge > 11 && userAge < 18:
        message = 'You are teenager';
        break;
      case userAge > 17 && userAge < 60:
        message = 'You are adult';
        break;

      default:
        message = 'You are pensioner';
        break;
    }
  }

  return message;
};

// console.log(determineAge());

// 2. Запитай у користувача число від 0 до 9 і виведи йому спецсимвол, який розташований на цій клавіші (1 !, 2 @, 3 # і т. д).

const showSymbol = () => {
  let message;
  const symbols = ')!@#$%^&*(';
  const userNumber = parseInt(prompt('Enter number from 0 to 9: '));
  if (isNaN(userNumber) || userNumber < 0 || userNumber > 9) {
    message = 'Enter correct value';
  }
  return message ? message : symbols[userNumber];
};

// console.log(showSymbol());

// 3.Підрахуй суму всіх чисел в заданому користувачем діапазоні.

const sumRange = () => {
  let num1, num2;

  while (true) {
    num1 = parseFloat(prompt('Enter first number'));
    num2 = parseFloat(prompt('Enter second number'));

    if (!isNaN(num1) && !isNaN(num2)) {
      break;
    }
    alert('Enter correct value');
  }

  let sum = 0;
  const min = Math.min(num1, num2);
  const max = Math.max(num1, num2);

  for (let i = min; i <= max; i++) {
    sum += i;
  }

  return `The sum from ${min} to ${max} is ${sum}`;
};

// console.log(sumRange());

// 4. Запитай у користувача 2 числа і знайди найбільший спільний дільник.

const findGCD = () => {
  let num1, num2;

  while (true) {
    num1 = parseFloat(prompt('Enter first number'));
    num2 = parseFloat(prompt('Enter second number'));

    if (!isNaN(num1) && !isNaN(num2) && num1 > 0 && num2 > 0) {
      break;
    }
    alert(' Both numbers entered must be greater than 0. Enter correct values');
  }

  let x = num1;
  let y = num2;

  while (y !== 0) {
    const temp = y;
    y = x % y;
    x = temp;
  }
  alert(
    `The greatest common divisor of the numbers ${num1} and ${num2} is ${x}`
  );
};

// findGCD();

// 5. Запитай у користувача число і виведи всі дільники цього числа.

const getAllDivisors = () => {
  let num;

  while (true) {
    num = parseFloat(prompt('Type a number'));

    if (!isNaN(num) && num > 0) {
      break;
    }
    alert('Enter correct value');
  }

  const divisors = [];
  for (let i = 1; i <= num; i++) {
    if (num % i === 0) {
      divisors.push(i);
    }
  }
  return `${num} has such divisors: ${divisors.join(', ')}`;
};

// console.log(getAllDivisors());

// 6. Запитай у користувача п’ятирозрядне число і визначи, чи є воно паліндромом.

const isPalindrome = () => {
  let num;
  let numberIsPalindrome = true;

  while (true) {
    num = parseFloat(prompt('Type a five-digit number'));

    if (!isNaN(num) && (num + '').length === 5) {
      break;
    }
    alert('Enter correct value');
  }

  let string = num + '';
  let j = string.length - 1;

  for (let i = 0; i < string.length; i++) {
    if (string[i] !== string[j]) {
      numberIsPalindrome = false;
      break;
    }
    j--;
  }
  return `Number ${num} ${
    numberIsPalindrome ? 'is palindrome' : 'is not palindrome'
  }.`;
};
// console.log(isPalindrome());

// 7. Запитай у користувача суму покупки і виведи суму до оплати зі знижкою:
// від 200 до 300 - знижка буде 3%;
// від 300 до 500 - 5%;
// від 500 і вище - 7%.

const discount = () => {
  let totalPrice;
  let userDiscount;

  while (true) {
    totalPrice = +prompt('Enter total price');

    if (!isNaN(totalPrice) && totalPrice > 0) {
      break;
    }
    alert('Enter correct value');
  }

  switch (true) {
    case totalPrice >= 500:
      userDiscount = Math.round((totalPrice / 100) * 7);
      break;
    case totalPrice >= 300 && totalPrice < 500:
      userDiscount = Math.round((totalPrice / 100) * 5);
      break;
    case totalPrice >= 200 && totalPrice < 300:
      userDiscount = Math.round((totalPrice / 100) * 3);
      break;

    default:
      userDiscount = 0;
      break;
  }
  return `You spent ${totalPrice}$${
    userDiscount ? ` and your discount is ${userDiscount}$.` : '.'
  } `;
};

// console.log(discount());

// 8.Запитай у користувача 10 чисел і порахуй, скільки він ввів додатніх, від’ємних і нулів. При цьому також порахуй, скільки з них парних і непарних. Виведи статистику на екран. Враховуй, що достатньо однієї змінної (не 10) для введення чисел користувачем.

const getStatistic = () => {
  let number;
  let stats = {
    zeros: 0,
    positive: 0,
    negative: 0,
    odd: 0,
    even: 0
  };
  for (let i = 1; i < 3; i++) {
    number = +prompt(`Enter a number ${i}:`);
    if (isNaN(number)) {
      alert('Enter correct value');
      i--;
      continue;
    }

    switch (true) {
      case number === 0:
        stats.zeros++;
        break;
      case number > 0:
        stats.positive++;
        break;
      default:
        stats.negative++;
    }

    switch (true) {
      case Number.isInteger(number) && number % 2 === 0:
        stats.even++;
        break;
      case Number.isInteger(number) && number % 2 !== 0:
        stats.odd++;
        break;
    }
  }

  let message = '';
  for (const key in stats) {
    message += `${key}: ${stats[key]}\n`;
  }

  return message;
};

// console.log(getStatistic());

// 9. Зацикли відображення днів тижня таким чином: «День тижня. Хочеш побачити наступний день? » і так до тих пір, поки користувач натискає OK.

const showWeekDays = () => {
  const weekDays = [
    'Sunday',
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday'
  ];

  let i = new Date().getDay();
  while (true) {
    const showNext = confirm(`${weekDays[i]}. Do you want to see next day?`);
    i = (i + 1) % weekDays.length;
    if (!showNext) {
      break;
    }
  }
};

// showWeekDays();
