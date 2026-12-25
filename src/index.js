'use strict';

const burger = document.getElementById('burger-checkbox');

document.querySelectorAll('form[data-demo-form]').forEach(function (form) {
    const status = form.querySelector('.form-status');
    form.addEventListener('submit', function (e) {
        e.preventDefault();
        let empty = false;
        form.querySelectorAll('input').forEach(function (input) {
            if (!input.value.trim()) empty = true;
        });
        if (empty) {
            status.textContent = 'Заполните все поля.';
            status.className = 'form-status err';
        } else {
            status.textContent = 'Спасибо! Мы свяжемся с вами.';
            status.className = 'form-status ok';
        }
    });
});

document.querySelectorAll('.menu a').forEach(function (link) {
    link.addEventListener('click', function () { burger.checked = false; });
});

const faqItems = document.querySelectorAll('.faq-item');
faqItems.forEach(function (item) {
    item.addEventListener('toggle', function () {
        if (!item.open) return;
        faqItems.forEach(function (other) {
            if (other !== item) other.open = false;
        });
    });
});

document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
        const id = link.getAttribute('href');
        if (id.length < 2) return;
        const target = document.querySelector(id);
        if (!target) return;
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
    });
});

const services = document.querySelectorAll('.services-list .label').length;
const industries = document.querySelectorAll('.industries-list li').length;
console.log('IT WEBSITE: ' + services + ' услуг, ' + industries + ' отраслей');
