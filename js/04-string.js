/* 
* Довжина рядка, властивість length
*/

// const message = 'В цьому рядку 26 символів.';
// console.log(message.length);

/*
 * Конкатенація рядків
 */

const firstName = 'Chelsy';
const lastName = 'Emerald';
const fullName = firstName + ' ' + lastName;

/*
 * Cкрипт котрий виведе рядок у форматі:
 * «Гість X Y заселяється у Z номер Q»,
 * підставивши замість X Y Z Q значення змінних.
 */

const room = 716;
const type = 'VIP';

const welcomeMsg = 'Гість ' + firstName + ' ' + lastName +
    ' заселяється у ' + type + ' номер ' + room;

console.log(welcomeMsg);


/*
 * Шаблонні рядки (template strings)
 */

const quantity = 15;
const orderMsg = `Ви замовляєте ${quantity} холодильників.`;
// const orderMsg = `Ви замовляєте ${5+5} холодильників.`;
console.log(orderMsg);

/*
 * Повертаємося до складання рядка заселення до готелю
 */

const welcomeMsgs = `Гість ${firstName} ${lastName} заселяється у ${type} номер ${room}`;

console.log(welcomeMsgs);

/*
 * Нормалізація з методом toLowerCase()
 */

const brand = 'Samsung';
const inDb = 'samsung';

const normalizeBrand = brand.toLowerCase();
console.log(normalizeBrand);

// let brands = 'SamSUng';
// let brands = prompt('Введіть бренд');
// brands = brands.toLowerCase();
// console.log(brands);

let brands = 'SamSUng';
brands = brands[0] + brands.slice(1).toLowerCase();
// console.log(brands.slice(1).toLowerCase());
console.log(brands);

/*
 * Пошук у рядку з методом includes()
 */

const blacklistedWord1 = 'спам';
const blacklistedWord2 = 'розпродаж';

const string1 = 'Привіт, я принц Абдул, це не спам, пропоную тобі мільйон!';
const string2 = 'Найбільший РОЗПРОДАЖ цього тижня, не пропустіть!';
const string3 = 'Рекламна компанія #fatlivesmatter';

// console.log(string1.includes(blacklistedWord1));
// console.log(string1.includes(blacklistedWord2));

// console.log(string2.includes(blacklistedWord1));
// console.log(string2.includes(blacklistedWord2));

// const normalizedString2 = string2.toLowerCase();
// console.log(normalizedString2.includes(blacklistedWord2));

// console.log(string3.includes(blacklistedWord1));
// console.log(string3.includes(blacklistedWord2));
