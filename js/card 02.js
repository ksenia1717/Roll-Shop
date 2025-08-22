const  cartWrapper = document.querySelector(".cart-wrapper")
window.addEventListener('click', function(event){
    // метод hasAttribute возвращает true или false
    if (event.target.hasAttribute('data-cart')){
        

        //получаем карточку на кнопку которой кликнули
        const card = event.target.closest(".card")

        
        
        //Собиарем данные с этой карточки
        // dataset.id метот возвращает значение атрибута когда оно выглялит так data-id="01"
        // getAttribute("src) возвращает значение любого атрибута  например (src="img/roll/philadelphia.jpg") (data-id="01")
        const productInfo = {
            id: card.dataset.id,
            imgSrc: card.querySelector(".product-img").getAttribute("src"),
            title: card.querySelector(".item-title").innerText,
            itemInBox: card.querySelector("[data-items-in-box]").innerText,
            weight: card.querySelector(".price__weight").innerText,
            price: card.querySelector(".price__currency").innerText,
            counter: card.querySelector("[data-counter]").innerText,
        }

  

        //Проверим есть ли уже такой товар в корзине
        //`[data-id="${productInfo.id}"]` оформление нужно чтобы id могло быть динамическим 
        // [] - скобки означают атрибут,
        // "${productInfo.id}" - дополнительные ковычки превращают число в строку

        // Ищем внутри корзины элемент с тем же id как и то по карточке которого мы тыкнули. Проще говоря ищем тот же самый элемент по которому тыкнули через id
        // Если такой элемент уже есть, в itemIncart запишется элемент html карточки, если такого нет, то null
        const itemInCart = cartWrapper.querySelector(`[data-id="${productInfo.id}"]`)


        //Если товар есть в корзине
        if (itemInCart){
            //Находим счетчик добавляемого элемента
            const counterElement = itemInCart.querySelector(".items__current");

            // Складываем щетчик элемента который уже был, с щетчиком элемента который добавляем
            counterElement.innerText =  parseInt(productInfo.counter) + parseInt(counterElement.innerText)
        } else{
                    //Собранные данные подставляем в шаблон
        const cardItemHtml = `<div class="cart-item" data-id="${productInfo.id}">
								<div class="cart-item__top">
									<div class="cart-item__img">
										<img src=${productInfo.imgSrc} alt="">
									</div>
									<div class="cart-item__desc">
										<div class="cart-item__title">${productInfo.title}</div>
										<div class="cart-item__weight">${productInfo.itemInBox} / ${productInfo.weight}.</div>

										<!-- cart-item__details -->
										<div class="cart-item__details">

											<div class="items items--small counter-wrapper">
												<div class="items__control" data-action="minus">-</div>
												<div class="items__current" data-counter="">${productInfo.counter}</div>
												<div class="items__control" data-action="plus">+</div>
											</div>

											<div class="price">
												<div class="price__currency">${productInfo.price}</div>
											</div>

										</div>
										<!-- // cart-item__details -->

									</div>
								</div>
							</div>`
        
        //Отображаем товар в корзине
        // insertAdjacentHTML - метод позволяющий вставлять кусок разметки html внутрь элемента
        // Первый аргумент куда именно мы добавим кусок разметки (beforebegin),(afterbegin ),(beforeend),(afterend ), второй собственно сама разметка
        //insertAdjacentElement - такой же метод за исключением того, что вставляет элемент html 
        cartWrapper.insertAdjacentHTML('beforeend', cardItemHtml);
        }
        
        card.querySelector("[data-counter]").innerText = "1"

        // Отображение статуса корзины пустая / полная
        toggleCartStatus()
        calcCartPriceAndDelivery()
    }
})