// console.log('1');
// console.log('2');
// console.log('3');
// console.log('4');
// console.log('5');

/*
 * Цикл for
 */

// for (ініціалізація; умова; пост - вираз){
//      тіло ціклу
// }


// for (let i = 0; i < 10; i+=1) {
//     console.log(i);

// }
// console.log('after loop');

/*
* i += 1; рівнозначно до запису i = i + 1; 
*/


// i++ ++i

// let a = 10;
// // const b = a++;
// const b = ++a;

// console.log('a:', a);
// console.log('b:', b);











/*
* Напиши скрипт, який підраховує загальну суму зарплат працівників.
 * Кількість працівників зберігається в змінній employees.
 * Зарплата кожного працівника це випадкове число від 500 до 5000
 * Записати суму в змінну totalSalary і вивести до консолі
 */

// 1 створити змінні
const employees = 15;
let totalSalary = 0;
const minSalary = 500;
const maxSalary = 5000;

// 2 перебрати працівників у циклі
for (let i = 1; i <= employees; i += 1){
    // 3 згенерувати  випадкову зп
    const salary = Math.round(Math.random() * (maxSalary - minSalary) + minSalary);

    console.log(`ЗП працівника номер ${i} - ${salary}`);
    // 4 додати до тоталу
    totalSalary += salary;
    // console.log('Загальна зарплата:', totalSalary);
}

// 5 логування
console.log('totalSalary:', totalSalary);