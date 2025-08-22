// Функция которая проверяет статус корзины (Пустая она или полная) и исходя из этого выполняет определеннные действия
// Подключена к остальным файлам и срабатывает в двух случаях: Когда добавляется товар в корзину и когда удаляется товар
function toggleCartStatus (){
    const cartWrapper = document.querySelector(".cart-wrapper")
    const cartEmptyBadge = document.querySelector("[data-cart-empty]")
    const orderForm = document.getElementById("order-form")

    // Когда в корзине что-то есть 
    if(cartWrapper.children.length > 0){
    // скрыть бейдж
        cartEmptyBadge.classList.add("none")
        orderForm.classList.remove("none")
    
    //Когда в корзине ничего нет
    } else {
        console.log("empty");
        //показать Бейдж
        cartEmptyBadge.classList.remove("none")

        orderForm.classList.add("none")
    }
}