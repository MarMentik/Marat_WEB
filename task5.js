// Задание 5. createCounter: счётчик на замыкании, у каждого свой count
function createCounter() {
    let count = 0;
    return function () {
        count += 1;
        console.log(count);
    };
}

const counter1 = createCounter();
counter1(); // 1
counter1(); // 2
counter1(); // 3

const counter2 = createCounter();
counter2(); // 1 — свой отдельный count
counter2(); // 2
counter1(); // 4 — первый продолжает свою последовательность
