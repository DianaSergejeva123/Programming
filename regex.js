/**
 * РЕГУЛЯРНЫЕ ВЫРАЖЕНИЯ
 * REGULAR EXPRESSION or Reg Exp
 * 
 * RegExp = это последовательность символов,
 * которая определяет шаблон поиска.
 * 
 * Для чего используются?
 * 
 * 1. Проверка, соответствует ли строка шаблону (например, валидация email)
 * 2. Поиск подстроки в строке
 * 3. Замены найденных подстрок
 * 4. Извлечение информации из строки
 * 
 * ОСНОВНОЙ СИНТАКСИС
 * 
 * В JS регулярное выражение создается двумя способами
 * 1. Литеральный: const regex = /шаблон/влаг
 * этот способ используется чаще всего.
 * 
 * 2. Через конструктор: const regex = new RegExp("шаблон", "флаг")
 * 
 * ФЛАГИ
 * i (ignore case) - игнорировать регистр
 * g (global) - глобальный поиск, тоесть найти совпадения во всей строке
 * m (multiline) - многострочный режим
 * u (unicode) - включает поддержку unicode
 * s (dotAll) - позволяет символу "." соответствовать также и символам новой строки
 * 
 * ПРИМЕРЫ
 */

//1. Найти слово hello в строке
const regex1 = /hello/;
const str1 = "hello world";
console.log("Пример 1: ", regex1.test(str1));

//2. флаг i - игнорирование регистра
const regex = /hello/i;
const str2 = "Hello World";
console.log("Пример 2: ", regex.test(str2));

//3. Используем флаг g = для глобального поиска
const regex3 = /l/g;
const str3 = "hello World";
console.log("Пример 3: ", str3.match(regex3));

//4. Поиск символов
const regex4 = /[aeiou]/g;
const str4 = "Hello world";
console.log("Пример 4: ", str4.match(regex4));

//5. Диапазон символов
const regex5 = /[a-f]/g;
const str5 = "gfhafsdkgurkjeccnveioryrtijhfghj";
console.log("Пример 5: ", str5.match(regex5));

//6. Метасимвол \d (digit - цифра)
const regex6 = /\d/g;
const str6 = "My phone number is 123-456-7890";
console.log("Пример 6: ", str6.match(regex6));

//7. Метасимвол \w (word character)
//любая латинская буква, цифра или символ подчеркивания "_"
//это эквивалентно шаблону [a-zA-Z0-9_]
const regex7 = /\w/g;
const str7 = "user_id_123";
console.log("Пример 7: ", str7.match(regex7));

//8. Метасимвол \s (пробельный символ)
//найдет любой пробел, табуляцию, перенос строки
const regex8 = /\s/g;
const str8 = "hello\tworld\nnew line";
console.log("Пример 8: ", str8.match(regex8));

//9. Инвертированые метасимволы \D \W \S
const regex9 = /\D/g;
const str9 = "ID: 12345";
console.log("Пример 9: ", str9.match(regex9));

//10. КВАНТИФИКАТОРЫ (указание количества повторений)
//применяются к символу или группе, стоящей ПЕРЕД ними.
//квантификатор *
const regex10 = /go*/g;
const str10 = "g go goo gooooo ggg";
console.log("Пример 10: ", str10.match(regex10));

//11. Квантификатор ?
//colou?r - тщем "colo", затем "u" может быть, а может не быть, но потом "r"
const regex11 = /colou?r/;
console.log("Пример 11 (color): ", regex11.test("color"));
console.log("Пример 11 (colour): ", regex11.test("colour"));

//12. Квантификатор {n}
//{n - количество повторений}
//  /\d{3}/g - ищем ровно 3 цифры подряд
const regex12 = /\d{3}/g;
const str12 = "123 45 6789 123";
console.log("Пример 12: ", str12.match(regex12));

//13. Квантификатор {n,}
//{n,} - n или больше повторений
const regex13 = /\d{2,}/g;
const str13 = "1 12 123 1234";
console.log("Пример 13: ", str13.match(regex13));

//14. Квантификатор {n,m}
//{n,m} - от n до m
const regex14 = /\d{2,3}/g;
const str14 = "1 12 123 1234";
console.log("Пример 14: ", str14.match(regex14));

//ГРАНИЦЫ И ЯКОРЯ

//15. Якорь ^
//^ - начало строки. Этот шаблон должен находиться в начале
const regex15 = /^Hello/g;
const str15 = "Hello World!";
console.log("Пример 15: ", regex15.test(str15));

//16. Якорь $
//$ - конец строки. Шаблон должен находиться в самом конце
const regex16 = /World!$/g;
const str16 = "Hello World!";
console.log("Пример 16: ", regex16.test(str16));

//ГРУППИРОВКА И АЛЬТЕРНАТИВЫ

//17. Группировка ()
//() - группирует несколько символов в единое целое. Можно применять квнтификаторы
const regex17 = /(ha)/g;
const str17 = "hahahah ha hah";
console.log("Пример 17: ", str17.match(regex17));

//18. Альтернатива |  (или)
//работает как дизъюнкция
const regex18 = /cat|dog/g;
const str18 = "I like cats and dogs.";
console.log("Пример 18: ", str18.match(regex18));