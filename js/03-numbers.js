/*
 * Парс числа з Number.parseInt() та Number.parseFloat()
 */

let elementWidth = '50px';
elementWidth = Number.parseInt(elementWidth);
console.log('elementWidth:', elementWidth);

let elementHight = '200.74px';
elementHight = Number.parseFloat(elementHight);
console.log('elementHight:', elementHight);