//[data-action="minus"] - поиск по атрибуту
const btnMinus = document.querySelector('[data-action="minus"]');
const btnPlus = document.querySelector('[data-action="plus"]');
const counter = document.querySelector("[data-counter]")

// Клик на кнопку минус
btnMinus.addEventListener('click', function(){
    //Проверяем чтобы счетчик был больше 1
    if (parseInt(counter.innerHTML) > 1){
        counter.innerText = --counter.innerText
    }

    })

// Клик на кнопку плюс
btnPlus.addEventListener('click', function(){
    counter.innerText = ++counter.innerText
})

(123).toString()