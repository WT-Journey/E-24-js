/*
* Напиши скрипт який перевіряє входження числа
* у відрізок позначений х1 та х2
*
* - до х1
* - після х2
* - від х1 до х2
* - до х1 або після х2
*/

const x1 = 10;
const x2 = 30;
const number = 45;

console.log(`Число ${number} попадає у відрізок до ${x1}?`, number < x1);

console.log(`Число ${number} попадає у відрізок після ${x2}?`, number > x2);

const res = number > x1 && number < x2;
console.log(`Число ${number} попадає у відрізок від ${x1} до ${x2}?`, res);

// number > x1 && number < x2
// 1 15 > 10 && 15 < 30
// 2 true && true
// 3 true

const res2 = number < x1 || number > x2;

// 150 < 10 || 150 > 30
// false || true
// true

// 25 < 10 || 25 > 30
// false || false
// false

console.log(`Число ${number} попадає у відрізок до ${x1} або після ${x2}?`, res2);