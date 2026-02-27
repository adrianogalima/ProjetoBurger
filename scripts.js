const list = document.querySelector('ul')
const buttonShowAll = document.querySelector('.btn-show-all')
const buttonMapAll = document.querySelector('.btn-disc')
const buttonSumAll = document.querySelector('.btn-sum-all')
const buttonFilterVegan = document.querySelector('.btn-filter-vegan')

function formatterPrice(price) {
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    }).format(price)
}

function showAll(products) {

    let myLi = ''

    products.forEach((product) => {
        myLi += `
        <li>
            <img src="${product.src}">
            <p> ${product.name}</p>
            <p class="item-price">${formatterPrice(product.price)}</p>
    </li>
    `

    })

    list.innerHTML = myLi

}

function mapAllItems() {
    const newPrices = menuOptions.map((product) => ({
        ...product,
        price: product.price * 0.9,
    }))

    showAll(newPrices)

    console.log(newPrices)
}

function sumAllItems() {
    const totalPrice = menuOptions.reduce((acc, product) => acc + product.price, 0)

    list.innerHTML =
        `
        <li>
            <p>Valor total: ${formatterPrice(totalPrice)}</p>
    </li>
    `

}

function filterVeganItems() {
    const veganItems = menuOptions.filter((product) => product.vegan)

    showAll(veganItems)
}


    buttonShowAll.addEventListener('click', () => showAll(menuOptions))
    buttonMapAll.addEventListener('click', mapAllItems)
    buttonSumAll.addEventListener('click', sumAllItems)
    buttonFilterVegan.addEventListener('click', filterVeganItems)