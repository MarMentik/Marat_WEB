// Задание 3. spinWords: переворачивает слова длиной 5 и больше букв
function spinWords(str) {
    return str
        .split(' ')
        .map(function (word) {
            return word.length >= 5
                ? word.split('').reverse().join('')
                : word;
        })
        .join(' ');
}

console.log(spinWords('Hey fellow warriors'));   // Hey wollef sroirraw
console.log(spinWords('This is a test'));        // This is a test
console.log(spinWords('Привет мир от Legacy'));  // тевирП мир от ycageL
