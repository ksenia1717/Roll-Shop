//ФУНКЦИЯ ПОЗВОЛЯЮЩАЯ НЕЗАВИСИМО РАБОТАТЬ ВСЕМ СЧЕТЧИКАМ------------------

    // Срабатывает если кликнуть в любом месте страницы
    window.addEventListener('click', function(event){
    //ПЕРЕМЕННЫЕ------
        let counter; // создаем переменную в глобальной области видимости, но объявлять ее будем позже
        // Переменные создаются только если кликнули по кнопке с атрибутом минус или плюс. Нужно чтобы не выскакивала постоянно ошибка
        if (event.target.dataset.action === "plus" || event.target.dataset.action === "minus"){
            // НАХОДИМ РОДИТЕЛЯ
            //event.target.closest(".counter-wrapper") - позволяет найти ближайшего родителя элемента event.target(по которому кликнули) с классом ".counter-wrapper" 
            const counterWrapper = event.target.closest(".counter-wrapper") // CLOSEST!!!!

            //counterWrapper  переменная с родителем

            //Объявляем переменную counter
            // Ищем внутри родителя элемент с атрибутом data-counter (Это числовое значение счетчика у нас)
            counter = counterWrapper.querySelector("[data-counter]")
        }
    //ПЕРЕМЕННЫЕ------



    // У элемента на который кликнули проверяем наличие данных атрибута data-action  Если оно равно "plus" выполняем действие

    // 1) event.target - возвращает весь элемент (<div class="items__control" data-action="plus">+</div>)
    // 2) event.target.dataset - возвращает данные ключ-значение {action: "plus"}
    // 3) event.target.dataset.action - возвращает значение "plus"
    if (event.target.dataset.action === "plus"){
        counter.innerText = ++counter.innerText

    }

    if (event.target.dataset.action === "minus"){

        if(parseInt(counter.innerText) > 1){

            counter.innerText = --counter.innerText

        // Когда товар находится в корзине, счетчик товара равен 1 и еще раз кликнули на кнопку - товар удаляется из корзины
        } else if (event.target.closest(".cart-wrapper") && parseInt(counter.innerText) === 1) {

            event.target.closest(".cart-item").remove();

            toggleCartStatus()

            //Пересчет цены внутренности корзины перед удалением
            calcCartPriceAndDelivery()

        }
    }

        // Проверяем клик на плюс или минус внутри корзины Для подсчета стоимости
    if (event.target.hasAttribute("data-action") && event.target.closest(".cart-wrapper")){
        
        calcCartPriceAndDelivery()
    }

    });


//ФУНКЦИЯ ПОЗВОЛЯЮЩАЯ НЕЗАВИСИМО РАБОТАТЬ ВСЕМ СЧЕТЧИКАМ------------------