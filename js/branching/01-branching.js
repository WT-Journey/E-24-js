/*
 * Оператор розгалуження if
 */

// if (5 > 30) {
//   //  тіло
//   console.log('if');
// }

// console.log('далі');

/*
 * Оператор розгалуження if...else
 */

// if (5>30) {
//   console.log('x > y'); 
// } else {
//     console.log('x < y');
// }

/*
 * Оператор розгалуження else...if
 */

// const salary = 5000;

// if (salary <= 500) {
//     console.log('Level 1');
// } else if (salary > 500 && salary <= 1500) {
//     console.log('Level 2');
// } else if (salary > 1500 && salary < 3000) {
//     console.log('Level 3');
// } else {
//     console.log('Level 4');
// }
// console.log('повідомлення після виконання if');

/*
 * Тернарний оператор
 */

const balance = 1000;
// let message;

// if (balance >= 0) {
//     message = 'Positive balance'
// } else {
//     message = 'Negative balance'
// }

// console.log(message);

// const messages = balance >= 0 ? 'Positive balance' : 'Negative balance';
// console.log(messages);

/*
 * Блокова область видимості змінних
 */

const b = 10;

if (true) {
    console.log(b);
    const a = 5;

    console.log(a);
}

console.log(a);