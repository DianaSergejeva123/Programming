// Логическое И (AND) - Конъюнкция &&
//Истинно (возвращает истину) только если оба условия истины

console.log(true && true); //true
console.log(true && false); //false
console.log(false && true); //false
console.log(false && false); //false

//Логическое умножение (результат может быть только 0 или 1)
/*
* 1 * 1 = 1
* 0 * 1 = 0
* 1 * 0 = 0
* 0 * 0 = 0
*/

let age = 25;
let hasDriversLicense = true;
//Человек может арендовать машину только если ему больше 18
//и у него есть права.
let canRentCar = age > 18 && hasDriversLicense;
console.log(`Может ли арендовать машину? Ответ: ${canRentCar}`);

//Логическое ИЛИ (OR - ||). Дизъюнкция.
//взвращает истину, если хотя бы одно условие истинно.
console.log("------Логическое ИЛИ. Дизъюнкция.------");
console.log("true || true: ", true || true);
console.log("true || false: ", true || false);
console.log("false || true: ", false || true);
console.log("false || false: ", false || false);

let hasBusTicket = false;
let hasTrianTicket = true;
//Человек может уехать из Йыхви, если у него есть билет
//на автобус или билет на поезд
let canLeave = hasBusTicket || hasTrianTicket;
console.log(`Может ли человек уехать? Ответ: ${canLeave}`);

/**
 * Логическое сложение ИЛИ
 * 1 + 1 = 1
 * 0 + 1 = 1
 * 1 + 0 = 1
 * 0 + 0 = 0
 */

//Логическое НЕ (NOT) операнд - "!"
//Инвертирует (иеняет на противоположное) логическое значение
console.log("-----Логическое НЕ (NOT)-----");
console.log("!true ", !true);
console.log("!false ", !false);

let isDoorOpen = false;
console.log(`Дверь закрыта? Ответ: ${!isDoorOpen}`);

//Доступ к закрытому разделу сайта
let isUserAutorized = true;
let accessLevel = "admin";
let hasPremium = false;

//Доступ разрешен, если пользователь авторизирован И он является админом
//или у него если Премиум-подписка

let isAccessGranted = isUserAutorized && (accessLevel === "admin" || hasPremium);
console.log(`Доступ разрешен? Ответ: ${isAccessGranted}`);

//Пример получения скидки в магазине
let purchaseAmount = 120;
let hasLoyaltyCard = true;
let dayOfWeek = "суббота";

//Скидка дается, если сумма покупки больше 100
//И у клиента есть скидочная карта ИЛИ сегодня выходной.
let hasDiscount = (purchaseAmount > 100 && hasLoyaltyCard) || (dayOfWeek === "суббота" || dayOfWeek === "воскресенье");

console.log(`Получу я скидку? Ответ: ${hasDiscount}`);

//Пример Зомби=апокалипсис
let hasWaepon = true;
let hasShelter = true;
let isFastRunner = true;

//Что бы пережить ночь, нужно иметь оружие (найти укрытие ИЛИ быстро бегать)
let iWillSurvive = hasWaepon && (hasShelter || isFastRunner);
console.log(`Есть ли у тебя шанс выжить? Ответ: ${iWillSurvive}`);

//Пример с драконом
let isKinghtBrave = true;
let hasMagicSword = false;
let isDragonSleep = true;

//Герой может забрать золото, если (он храбрый парень И у него есть  магический меч)
//ИЛИ если дракон просто спит
let canGetTreasury = isDragonSleep || (isKinghtBrave && hasMagicSword);
console.log(`Я получу сокровище дракона? Ответ: ${canGetTreasury}`);

let knowCode = true;
let hasCorrectCard = true;
let isLaserActive = true;

//Агент может войти в хранилище, если он знает код И у него правильная карта,
//И лазерная сетка НЕ активна

let canEnter = knowCode && (hasCorrectCard && !isLaserActive);
console.log(`Агент 007 может войти в хранилище? Ответ: ${canEnter}`);

//Пример - организация вечеринки в пятницу
let hasGoodMusic = true;
let hasEnoughDrinks = false;
let hasBoltDelivery = true;
let hasFriendsAvailable = true;
let isNaighborAngry = true;
let hasSoundProofing = true;

//Условия
//1. Должна быть хорошая музыка И (достаточно напитков или доступна доставка еды)
//2. И все друзья могут прийти
//3. И (сосед НЕ злится ИЛИ в квартире звукоизоляция)

let isFantasticParty = (hasGoodMusic && (!hasEnoughDrinks || hasBoltDelivery)) && hasFriendsAvailable && (!isNaighborAngry || hasSoundProofing);
console.log(`Вечеринке быть? Ответ: ${isFantasticParty}`);
