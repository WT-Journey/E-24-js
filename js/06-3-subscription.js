/*
* Напиши скрипт для перевірки підписки користувача при доступі  
* до контенту
*
* - є три типи передплати (підписки): free, pro та vip.
* - отримати доступ можуть лише користувачі pro або vip.
*/

const sub = 'pro';

const canAccessContent = sub === 'pro' || sub === 'vip';
console.log('Чи є доступ до контенту?', canAccessContent);