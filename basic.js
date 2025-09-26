//1. Объявление переменных

var oldStyleVar = "Это старая переменная";

let newStyleVar = "Это новая переменная";
newStyleVar = "Это новое значение переменной";

const constantVar = "Это константа";
//constantVar = "Попытка изменить константу";  
//2. Константу изменять нельзя
console.log(oldStyleVar);
console.log(newStyleVar);
console.log(constantVar);

//2. Типы данных

//простые (примитивные) типы данных
const stringType = 'Это строка'; //String
const numberType = 42; //Number
const booleanType = true; //Boolean
const nullType = null; //Null
let undefinedType; //Undefined (значение не присвоено)
const symbolType = Symbol("id"); //Symbol
const bigIntType = 9477577889982774665682994877784884576678389n; //BigInt (Очень большие числа)

//сложные типы данных
//массив
const arrayType = [1, "два", true, {name: "вложенный объект"}]; //Array

//объект (неупорядоченная коллекция пар "ключ-значение")
const objectType = {
    name: "Alex",
    age: 30,
    isStudent: false,
    "ключ с пробелами": "так тоже можно было"
};

console.log("-----типы данных-----");
console.log("stringType", stringType);
console.log("numberType", numberType);
console.log("booleanType", booleanType);
console.log("nullType", nullType);
console.log("unifinedType", undefinedType);
console.log("symbolType", symbolType);
console.log("bigIntType", bigIntType);
console.log("arrayType", arrayType);
console.log("objectType", objectType);
console.log("Доступ к свойству объект:", objectType.name); //Alex
console.log("Доступ к элементу массива:", arrayType[1]); //два

//3. Работа с масивами
const fruits = ["яблоко", "банан", "киви"];
console.log("-------работа с массивами-------");
console.log("Исходный массив:", fruits);

//добавление элемента в конец массива
fruits.push("апельсин");
console.log("После push:", fruits);

//удаление последнего элемента
const lastFruits = fruits.pop();
console.log("Удаленный элемент:", lastFruits);
console.log("После pop:", fruits);

//доступ к элементу по индексу (начиная с 0)
console.log("Первый элемент массива:", fruits[0]);

//длина массива
console.log("Длина массива :", fruits.length);

//условные операторы

const age = 20;
console.log("-------Условные опреаторы-------");

//if else
if (age < 18) {
    console.log("Вы несовершеннолетний");
} else {
    console.log("Вы совершеннолетний");
}

// if else if else
const score = 85;
if (score >= 90) {
    console.log("Отлично");
} else if (score >= 75) {
    console.log("Хорошо");
} else {
    console.log("Удовлетворительно");
}

//switch case (строгое сравнение)
const fruit = "Яблоко";
switch (fruit) {
    case "Банан":
        console.log("Это банан");
        break;
    case "Яблоко":
        console.log("Это яблоко");
        break;
    default:
        console.log("Неизвестный фрукт");
}

//циклы

console.log("--------циклы-------");

//цикл for (классический) i = i+2
for (let i = 0; i < 5; i++) {
    console.log("Интерация номер:", i);
}

//цикл while (пока условие истинно)
let count = 0;
while (count < 5) {
    console.log("Счетчик номеров:", count);
    count++;
}

//цикл do while (сначала выполнит, потоми проверит условие)
let doCount = 5;
do {
    console.log("do white счетчик номеров:", doCount);
    doCount++;
} while (doCount < 5); // выполнится один раз

//цикл по перебору массива
const colors = ["красный", "зеленый", "синий"];
for (let color of colors) {
    console.log("Цвет:", color);
}

//метод перебора массива forEach
colors.forEach((color, index) => {
    console.log(`Цвет ${index}: ${color}`);
});

// 6. Рекурсия

console.log("-------рекурсия--------");
//Рекурсия - функция, которая вызывает сама себя
//Пример: вычисление факториала числа
// 5! = 5 * 4 * 3 * 2 * 1 = 120
function factorial(n) {
    if (n == 0) { // базовый случай
        return 1;
    } else {
        return n * factorial(n - 1); // рекурсивный случай
    }
}

console.log("Факториал 5:", factorial(5));
