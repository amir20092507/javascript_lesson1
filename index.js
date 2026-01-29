// ===== ОСНОВЫ =====
let name = "Amir";          // string
let age = 20;              // number
let isStudent = true;      // boolean

console.log("Имя:", name);
console.log("Возраст:", age);
console.log("Студент:", isStudent);

// ===== ЗАДАНИЯ =====

// 1
let userName = "";
console.log("1. Если имя пустое — Пусто");
if (userName.length === 0) {
    console.log("Пусто");
}

// 2
let num1 = 60;
console.log("2. Если число больше 50 — Большое");
if (num1 > 50) {
    console.log("Большое");
}

// 3
let num2 = -5;
console.log("3. Если число меньше 0 — Минус");
if (num2 < 0) {
    console.log("Минус");
}

// 4
let text1 = "hello";
console.log("4. Если длина строки > 3 — Ок");
if (text1.length > 3) {
    console.log("Ок");
}

// 5
let text2 = "hello world";
console.log("5. Если есть пробел — Есть пробел");
if (text2.includes(" ")) {
    console.log("Есть пробел");
}

// 6
let num3 = 8;
console.log("6. Если число чётное — Чёт");
if (num3 % 2 === 0) {
    console.log("Чёт");
}

// 7
let num4 = 7;
console.log("7. Если число нечётное — Нечёт");
if (num4 % 2 !== 0) {
    console.log("Нечёт");
}

// 8
let word = "banana";
console.log("8. Если начинается с b — B");
if (word.startsWith("b")) {
    console.log("B");
}

// 9
let question = "How are you?";
console.log("9. Если заканчивается на ? — Вопрос");
if (question.endsWith("?")) {
    console.log("Вопрос");
}

// 10
let email = "test@gmail.com";
console.log("10. Если есть @gmail — Gmail");
if (email.includes("@gmail")) {
    console.log("Gmail");
}
// 11
let age2 = 65;
console.log("11. Если возраст ≥ 60 — Пенсионер");
if (age2 >= 60) {
    console.log("Пенсионер");
}

// 12
let num5 = 100;
console.log("12. Если число равно 100 — Сотка");
if (num5 === 100) {
    console.log("Сотка");
}

// 13
let bigText = "HELLO";
console.log("13. Если строка в верхнем регистре — BIG");
if (bigText === bigText.toUpperCase()) {
    console.log("BIG");
}

// 14
let mix = "hello5";
console.log("14. Если строка содержит цифру — Есть цифра");
if (/\d/.test(mix)) {
    console.log("Есть цифра");
}

// 15
let five = "apple";
console.log("15. Если длина = 5 — Пять");
if (five.length === 5) {
    console.log("Пять");
}

// 16
let lowerWord = "hello";
console.log("16. Если все буквы маленькие — lower");
if (lowerWord === lowerWord.toLowerCase()) {
    console.log("lower");
}

// 17
let symbol = "*";
console.log("17. Если символ * — Звезда");
if (symbol === "*") {
    console.log("Звезда");
}

// 18
let ten = 40;
console.log("18. Если число делится на 10 — Кратно 10");
if (ten % 10 === 0) {
    console.log("Кратно 10");
}

// 19
let dot = "hello.txt";
console.log("19. Если строка содержит . — Точка");
if (dot.includes(".")) {
    console.log("Точка");
}

// 20
let firstSmall = "apple";
console.log("20. Если первая буква маленькая — Маленькая");
if (firstSmall[0] === firstSmall[0].toLowerCase()) {
    console.log("Маленькая");
}

// 21
let bigNum = 2000;
console.log("21. Если число больше 1000 — Очень большое");
if (bigNum > 1000) {
    console.log("Очень большое");
}

// 22
let a = 5;
let b = 10;
console.log("22. Если второе число больше — Второе");
if (b > a) {
    console.log("Второе");
}

// 23
let jsText = "I love js";
console.log("23. Если есть js — JS");
if (jsText.includes("js")) {
    console.log("JS");
}

// 24
let cssText = "style css";
console.log("24. Если есть css — CSS");
if (cssText.includes("css")) {
    console.log("CSS");
}

// 25
let htmlText = "html page";
console.log("25. Если есть html — HTML");
if (htmlText.includes("html")) {
    console.log("HTML");
}

// 26
let minusNum = -10;
console.log("26. Если число отрицательное — Минус");
if (minusNum < 0) {
    console.log("Минус");
}

// 27
let short = "a";
console.log("27. Если длина < 2 — Слишком коротко");
if (short.length < 2) {
    console.log("Слишком коротко");
}

// 28
let sameLetters = "level";
console.log("28. Если начинается и заканчивается одной буквой — Совпало");
if (sameLetters[0] === sameLetters[sameLetters.length - 1]) {
    console.log("Совпало");
}

// 29
let emotion = "Wow!";
console.log("29. Если есть ! — Эмоции");
if (emotion.includes("!")) {
    console.log("Эмоции");
}

// 30
let sevenNum = 7;
console.log("30. Если число равно 7 — Семь");
if (sevenNum === 7) {
    console.log("Семь");
}
// 31
let commaText = "Hello, world";
console.log("31. Если есть запятая — Запятая");
if (commaText.includes(",")) {
    console.log("Запятая");
}

// 32
let sixNum = 12;
console.log("32. Если число делится на 2 и 3 — 6");
if (sixNum % 2 === 0 && sixNum % 3 === 0) {
    console.log("6");
}

// 33
let hashText = "#hashtag";
console.log("33. Если есть # — Хеш");
if (hashText.includes("#")) {
    console.log("Хеш");
}

// 34
let longText = "Hello world!";
console.log("34. Если длина > 10 — Длинная");
if (longText.length > 10) {
    console.log("Длинная");
}

// 35
let smallNum = 3;
console.log("35. Если число < 5 — Маленькое");
if (smallNum < 5) {
    console.log("Маленькое");
}

// 36
let email2 = "user@example.com";
console.log("36. Если есть @ — Есть собака");
if (email2.includes("@")) {
    console.log("Есть собака");
}

// 37
let startsDigit = "1abc";
console.log("37. Если начинается с цифры — Цифра");
if (!isNaN(startsDigit[0])) {
    console.log("Цифра");
}

// 38
let endsDot = "hello.";
console.log("38. Если заканчивается на . — Точка в конце");
if (endsDot.endsWith(".")) {
    console.log("Точка в конце");
}

// 39
let one = 1;
console.log("39. Если число равно 1 — Один");
if (one === 1) {
    console.log("Один");
}

// 40
let two = 2;
console.log("40. Если число равно 2 — Два");
if (two === 2) {
    console.log("Два");
}

// 41
let three = 3;
console.log("41. Если число равно 3 — Три");
if (three === 3) {
    console.log("Три");
}

// 42
let evenText = "test";
console.log("42. Если длина строки чётная — Чётная");
if (evenText.length % 2 === 0) {
    console.log("Чётная");
}

// 43
let oddText = "hello";
console.log("43. Если длина строки нечётная — Нечётная");
if (oddText.length % 2 !== 0) {
    console.log("Нечётная");
}

// 44
let wordA = "apple";
console.log("44. Если слово содержит a — A");
if (wordA.includes("a")) {
    console.log("A");
}

// 45
let wordE = "hello";
console.log("45. Если слово содержит e — E");
if (wordE.includes("e")) {
    console.log("E");
}

// 46
let wordO = "orange";
console.log("46. Если слово содержит o — O");
if (wordO.includes("o")) {
    console.log("O");
}

// 47
let big500 = 600;
console.log("47. Если число больше 500 — 500+");
if (big500 > 500) {
    console.log("500+");
}

// 48
let percentText = "50%";
console.log("48. Если есть % — Процент");
if (percentText.includes("%")) {
    console.log("Процент");
}

// 49
let dollarText = "$100";
console.log("49. Если есть $ — Доллар");
if (dollarText.includes("$")) {
    console.log("Доллар");
}

// 50
let colonText = "Time: 12";
console.log("50. Если есть : — Двоеточие");
if (colonText.includes(":")) {
    console.log("Двоеточие");
}
// 51
let password = "qwerty1";
console.log("51. Если длина пароля ≥ 6 — Ок");
if (password.length >= 6) {
    console.log("Ок");
}

// 52
let password2 = "abc123";
console.log("52. Если пароль содержит цифру — Есть цифра");
if (/\d/.test(password2)) {
    console.log("Есть цифра");
}

// 53
let abText = "abcab";
console.log("53. Если строка содержит и a, и b — AB");
if (abText.includes("a") && abText.includes("b")) {
    console.log("AB");
}

// 54
let num0 = 120;
console.log("54. Если число оканчивается на 0 — Ноль в конце");
if (String(num0).endsWith("0")) {
    console.log("Ноль в конце");
}

// 55
let num5 = 25;
console.log("55. Если число оканчивается на 5 — Пять в конце");
if (String(num5).endsWith("5")) {
    console.log("Пять в конце");
}

// 56
let capText = "Hello";
console.log("56. Если строка начинается с заглавной — Ок");
if (capText[0] === capText[0].toUpperCase()) {
    console.log("Ок");
}

// 57
let emailCom = "user@mail.com";
console.log("57. Если email заканчивается на .com — COM");
if (emailCom.endsWith(".com")) {
    console.log("COM");
}

// 58
let between = 25;
console.log("58. Если число между 20 и 30 — Диапазон");
if (between >= 20 && between <= 30) {
    console.log("Диапазон");
}

// 59
let phrase3 = "one two three";
console.log("59. Если есть 2 пробела — Три слова");
if ((phrase3.match(/ /g) || []).length === 2) {
    console.log("Три слова");
}

// 60
let longWord2 = "password";
console.log("60. Если длина слова ≥ 8 — Длинное слово");
if (longWord2.length >= 8) {
    console.log("Длинное слово");
}

// 61
let n4 = 16;
console.log("61. Если число делится на 4 — 4");
if (n4 % 4 === 0) {
    console.log("4");
}

// 62
let oneWord = "hello";
console.log("62. Если нет пробелов — Одно слово");
if (!oneWord.includes(" ")) {
    console.log("Одно слово");
}

// 63
let squareNum = 11;
console.log("63. Если квадрат числа > 100 — Большой квадрат");
if (squareNum * squareNum > 100) {
    console.log("Большой квадрат");
}

// 64
let jsOnly = "javascript";
console.log("64. Если есть js и нет html — Только JS");
if (jsOnly.includes("js") && !jsOnly.includes("html")) {
    console.log("Только JS");
}

// 65
let sumDigits = "123";
let sumVal = Number(sumDigits[0]) + Number(sumDigits[1]) + Number(sumDigits[2]);
console.log("65. Если сумма цифр > 5 — Сумма");
if (sumVal > 5) {
    console.log("Сумма");
}

// 66
let textA = "aaabaaa";
console.log("66. Если больше 3 букв a — Много A");
if ((textA.match(/a/g) || []).length > 3) {
    console.log("Много A");
}

// 67
let sameStartEnd = "level";
console.log("67. Если первая и последняя буква одинаковы — Одинаковые");
if (sameStartEnd[0] === sameStartEnd[sameStartEnd.length - 1]) {
    console.log("Одинаковые");
}

// 68
let has123 = "abc123";
console.log("68. Если строка содержит 123 — Есть 123");
if (has123.includes("123")) {
    console.log("Есть 123");
}

// 69
let emoText = "Hi!?";
console.log("69. Если есть ! и ? — Эмоционально");
if (emoText.includes("!") && emoText.includes("?")) {
    console.log("Эмоционально");
}

// 70
let threeDigit = 555;
console.log("70. Если число трёхзначное — 3 цифры");
if (threeDigit >= 100 && threeDigit <= 999) {
    console.log("3 цифры");
}
