// Задание 2. pickPropArray: значения свойства prop из объектов, где оно есть
function pickPropArray(arr, prop) {
    return arr
        .filter(function (item) { return prop in item; })
        .map(function (item) { return item[prop]; });
}

const users = [
    { name: 'Ivan', age: 25 },
    { name: 'Anna', age: 30 },
    { name: 'Petr', age: 22 },
    { name: 'Olga', age: 28 },
    { age: 40 },
    { name: 'Egor', age: 35 },
];

console.log(pickPropArray(users, 'name')); // ['Ivan', 'Anna', 'Petr', 'Olga', 'Egor']
console.log(pickPropArray(users, 'age'));  // [25, 30, 22, 28, 40, 35]
console.log(pickPropArray(users, 'city')); // []
