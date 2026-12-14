const dishesInBasket = {"dishes":[], "amounts":[]};

function init() {
    renderAllDishContainer();
    renderEmptyBasket();
}

function renderAllDishContainer() {
    for (let indexDish = 0; indexDish < allDishes.length; indexDish++) {

        const category = allDishes[indexDish].category;
        const name = allDishes[indexDish].name;
        const imageFilename = allDishes[indexDish].imageFilename;
        const description = allDishes[indexDish].description;
        const price = allDishes[indexDish].price.toFixed(2).toString().replace(".", ",") + " €";

        const dishContainerRef = document.getElementById('#Container' + category);
        dishContainerRef.innerHTML += templateDishContainer(indexDish, name, imageFilename, description, price);
    }
}

function renderBasket() {
    (dishesInBasket.dishes.length == 0) ? renderEmptyBasket() : renderFilledBasket();
}

function renderEmptyBasket() {
    document.getElementById('#ShoppingCart').classList.remove("dishes-added-to-basket");
    document.getElementById('#AmountDishes').classList.add("d-none");
    document.getElementById('#BasketAside').innerHTML = templateEmptyBasket();
    document.getElementById('#BasketDialog').innerHTML = templateEmptyBasket();
}

function renderFilledBasket() {
    renderShoppingCartIcon();
    renderBasketPosition('Aside');
    renderBasketPosition('Dialog');
}

function renderBasketPosition(position) {
    const basketRef = document.getElementById('#Basket' + position);
    let listRef = document.getElementById('#ContainerChoosenDishes' + position);
    const scrollPosition = listRef ? listRef.scrollTop : 0;

    if (!listRef) {
        basketRef.innerHTML = templateFilledBasket(position);
        listRef = document.getElementById('#ContainerChoosenDishes' + position);
    }

    renderDishesInBasket(position);
    listRef.scrollTop = scrollPosition;
}

function renderShoppingCartIcon() {
    const amountDishes = dishesInBasket.amounts.reduce((accumulator, currentValue) => accumulator + currentValue,);
    document.getElementById('#ShoppingCart').classList.add("dishes-added-to-basket");
    document.getElementById('#AmountDishes').classList.remove("d-none");
    document.getElementById('#AmountDishes').innerHTML = amountDishes;
}

function renderDishesInBasket(position) {
    let subtotal = 0;
    const choosenDishesRef = document.getElementById(`#ContainerChoosenDishes${position}`);
    choosenDishesRef.innerHTML = "";

    for (let indexBasket = 0; indexBasket < dishesInBasket.dishes.length; indexBasket++) {
        subtotal += renderSingleBasketDish(position, indexBasket, choosenDishesRef);
    }

    renderMoneyCalculation(position, subtotal);
}

function renderSingleBasketDish(position, indexBasket, choosenDishesRef) {
    const indexDish = dishesInBasket.dishes[indexBasket];
    const amount = dishesInBasket.amounts[indexBasket];
    const name = allDishes[indexDish].name;
    const basketPrice = amount * allDishes[indexDish].price;
    const formattedPrice = basketPrice.toFixed(2).replace(".", ",") + " €";

    choosenDishesRef.insertAdjacentHTML("beforeend", templateDishCartInBasket(position, indexDish, name, amount, formattedPrice));
    toggleDeleteIcon(position, indexDish, amount);
    return basketPrice;
}

function toggleDeleteIcon(position, indexDish, amount) {
    if (amount == 1) {
        document.getElementById(`#DeleteAll${indexDish}${position}`).style.visibility = "hidden";
    } else {
        document.getElementById(`#DeleteOne${indexDish}${position}`).innerHTML = `-`;
        document.getElementById(`#DeleteOne${indexDish}${position}`).classList.remove("btn-delete-one");
    }
}

function renderMoneyCalculation(position, subtotal) {
    const deliveryFee = 4.99;
    const total = (subtotal + deliveryFee).toFixed(2).toString().replace(".", ",") + " €";

    document.getElementById(`#Subtotal${position}`).innerHTML = subtotal.toFixed(2).toString().replace(".", ",") + " €";
    document.getElementById(`#DeliveryFee${position}`).innerHTML = deliveryFee.toFixed(2).toString().replace(".", ",") + " €";
    document.getElementById(`#Total${position}`).innerHTML = total;
    document.getElementById(`#BuyNow${position}`).innerHTML = `Buy now (${total})`
}

function addToBasket(indexDish) {
    if (!dishesInBasket.dishes.includes(indexDish)) {
        dishesInBasket.dishes.push(indexDish);
        dishesInBasket.amounts.push(1);
    } else {
        const i = dishesInBasket.dishes.indexOf(indexDish);
        dishesInBasket.amounts[i] += 1;
    }

    changeAddButton(indexDish);
    renderFilledBasket();
}

function deleteOneFromBasket(indexDish) {
    const i = dishesInBasket.dishes.indexOf(indexDish);

    if (dishesInBasket.amounts[i] == 1) {
        dishesInBasket.dishes.splice(i, 1);
        dishesInBasket.amounts.splice(i, 1);
    } else {
        dishesInBasket.amounts[i] -= 1;
    }
    
    changeAddButton(indexDish);
    renderBasket();
}

function deleteAllFromBasket(indexDish) {
    const i = dishesInBasket.dishes.indexOf(indexDish);

    dishesInBasket.dishes.splice(i, 1);
    dishesInBasket.amounts.splice(i, 1);

    changeAddButton(indexDish);
    renderBasket();
}

function deleteCompleteBasket() {
    for (let indexBasket = 0; indexBasket < dishesInBasket.dishes.length; indexBasket++) {
        const indexDish = dishesInBasket.dishes[indexBasket];
        const addButtonRef = document.getElementById(`#ButtonAddToBasket${indexDish}`);
        addButtonRef.innerHTML = `Add to basket`;
        addButtonRef.classList.remove("btn-added-to-basket");
    }

    dishesInBasket.dishes = [];
    dishesInBasket.amounts = [];
    renderEmptyBasket();
}

function changeAddButton(indexDish) {
    const addButtonRef = document.getElementById(`#ButtonAddToBasket${indexDish}`);
    if (dishesInBasket.dishes.includes(indexDish)) {
        const i = dishesInBasket.dishes.indexOf(indexDish);
        const amount = dishesInBasket.amounts[i];

        addButtonRef.innerHTML = `Added ${amount}`;
        addButtonRef.classList.add("btn-added-to-basket");
    } else {
        addButtonRef.innerHTML = `Add to basket`;
        addButtonRef.classList.remove("btn-added-to-basket");
    }
}

function showBasketOverlay() {
    document.getElementById('#BasketDialog').showModal();
    renderBasket();
}

function closeBasketOverlay() {
    document.getElementById('#BasketDialog').close();
}

function showConfirmationOverlay() {
    deleteCompleteBasket();
    closeBasketOverlay();
    document.getElementById('#ConfirmationDialog').showModal();
    document.getElementById('#ConfirmationDialog').innerHTML = templateConfirmationDialog();
    setTimeout(() => closeConfirmationOverlay(), 2000);
}

function closeConfirmationOverlay() {
    document.getElementById('#ConfirmationDialog').close();
}

