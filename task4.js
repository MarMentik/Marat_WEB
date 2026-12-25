// Задание 4. longestCommonPart: общая часть строк с конца, минимум 2 символа
// 'цветок', 'поток', 'хлопок' -> 'ок'; если совпало меньше двух символов -> ''
function longestCommonPart(strs) {
    if (!strs || strs.length === 0) {
        return '';
    }

    let result = '';
    for (let k = 0; ; k++) {
        const char = strs[0][strs[0].length - 1 - k];
        if (char === undefined) {
            break;
        }
        const same = strs.every(function (s) {
            return s[s.length - 1 - k] === char;
        });
        if (!same) {
            break;
        }
        result = char + result;
    }

    return result.length >= 2 ? result : '';
}

console.log(longestCommonPart(['цветок', 'поток', 'хлопок'])); // 'ок'
console.log(longestCommonPart(['собака', 'рука']));            // '' (совпала только 'а')
console.log(longestCommonPart(['привет', 'ответ', 'букет']));  // 'ет'
console.log(longestCommonPart([]));                            // ''
