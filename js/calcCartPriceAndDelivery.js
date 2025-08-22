function calcCartPriceAndDelivery(){
    const cartWrapper = document.querySelector(".cart-wrapper")
    const totalPriceHTML = document.querySelector(".total-price")
    const deliveryCost = document.querySelector(".delivery-cost")
    const cartDelivery = document.querySelector("[data-cart-delivery]")


    // Превращаем HTML коллекцию, которую приводит cartWrapper.children в массив, чтобы можно было его обходить
    const cartWrapperArray = [...cartWrapper.children]


    //Обходим массив с помощью reduce, который приводит массив к одному числу
    totalPrice = cartWrapperArray.reduce((total, item) => 
        total + parseInt(item.querySelector("[data-counter]").innerText) * parseInt(item.querySelector(".price__currency").innerText)
    , 0)

    //Отображаем цен на странице
    totalPriceHTML.innerHTML = totalPrice

    //Бесплатная доставка если цена > 1000
    if (totalPrice > 0){
        cartDelivery.classList.remove("none")
    }

    if(totalPrice >= 1000){
        deliveryCost.classList.add("free")
        deliveryCost.innerText = "бесплатно"
        // deliveryCost.classList.remove("none")
    }else{
        deliveryCost.classList.remove("free")
        deliveryCost.innerText = "250 ₽"
    }



    //НЕ РАБОЧИЙ МЕТОД FOREACH
    // let productPrise = 0

    // cartWrapperArray.forEach(element => {
    //     const counter = element.querySelector("[data-counter]").innerText
    //     const price = element.querySelector(".price__currency").innerText

    //     productPrise += parseInt(counter) * parseInt(price)

    //     // console.log(parseInt(totalPrice.innerText) + productPrise)
    //     console.log(productPrise)
    // });






    
}