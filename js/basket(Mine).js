const cardWrapper = document.querySelector(".cart-wrapper")
const basketTitle = document.querySelector(".card-title")
const emptyBasketHtml = `<div data-cart-empty class="alert alert-secondary" role="alert">Корзина пуста</div>`;
const basketWrapper = document.querySelector("[data-basket]")


// if (!cardWrapper.children.length) {
//     basketTitle.insertAdjacentHTML('afterend', emptyBasketHtml)
//     console.log("basket")
// } 

window.addEventListener('click', function(event){

    const emptyBasket = basketWrapper.querySelector(`[data-cart-empty]`)
// Удаление таблички Корзина пуста если нажать на кнопку добавить
if (event.target.hasAttribute("data-cart") && emptyBasket) {
    document.querySelector("[data-cart-empty]").remove()
}


if (!cardWrapper.children.length && !emptyBasket) {
    basketTitle.insertAdjacentHTML('afterend', emptyBasketHtml)
} 
})

