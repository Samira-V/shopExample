const data = [
    {
        id: 11,
        shopName: "Arsan",
        menu: [

            {
                category: 'سالاد ها',
                list: [
                    { id: "11.1", title: "اولویه", price: "100000", count: 1, disc: "خوشمزه ترین ماکارونی با محصولات با کیفیت", src: './images/olvie.jpg' },
                    { id: "11.2", title: " سالادفصل", price: "200000", count: 1, disc: "خوشمزه ترین ماکارونی با محصولات با کیفیت", src: './images/fasl.jpg' },
                    { id: "11.3", title: "سالادانار", price: "180000", count: 1, disc: "خوشمزه ترین ماکارونی با محصولات با کیفیت", src: './images/anar.jpg' },
                    { id: "11.4", title: " سالادشیزارزی", price: "250000", count: 1, disc: "خوشمزه ترین ماکارونی با محصولات با کیفیت", src: './images/shirazi.webp' },
                    { id: "11.5", title: "ماست خیار ", price: "220000", count: 1, disc: "خوشمزه ترین ماکارونی با محصولات با کیفیت", src: './images/food-1.jpg' },
                ]
            },
            {
                category: 'نوشیدنی ها',
                list: [
                    { id: "11.6", title: "دلستر", price: "100000", count: 1, disc: "خوشمزه ترین ماکارونی با محصولات با کیفیت", src: './images/delester.jpg' },
                    { id: "11.7", title: " دوغ", price: "200000", count: 1, disc: "خوشمزه ترین ماکارونی با محصولات با کیفیت", src: './images/دوغ.jpg' },
                    { id: "11.8", title: "نوشابه", price: "180000", count: 1, disc: "خوشمزه ترین ماکارونی با محصولات با کیفیت", src: './images/food-1.jpg' },
                    { id: "11.9", title: "رانی ", price: "250000", count: 1, disc: "خوشمزه ترین ماکارونی با محصولات با کیفیت", src: './images/رانی.jpg' },
                ],
            },
        ]
    },
    {
        id: 12,
        shopName: "Samira",
        menu: [
            {


                category: 'غذا ها',
                list: [
                    { id: "12.1", title: "ماکارونی", price: "100000", count: 1, disc: "خوشمزه ترین ماکارونی با محصولات با کیفیت", src: './images/food-2.jpg' },
                    { id: "12.2", title: "قورمه سبزی", price: "200000", count: 1, disc: "خوشمزه ترین قورمه سبزی با محصولات با کیفیت", src: './images/food-1.jpg' },
                    { id: "12.3", title: "پیتزا", price: "180000", count: 1, disc: " پیتزای لذیذ    ", src: './images/pitza.jpg' },
                    { id: "12.4", title: "زرشک پلو", price: "250000", count: 1, disc: "خوشمزه ترین زرشک پلو با محصولات با کیفیت", src: './images/food-4.jpg' },
                    { id: "12.5", title: "ماهی ", price: "220000", count: 1, disc: "ماهی قیزل آلا ", src: './images/food-5.jpg' },
                ],
            },

            {
                category: 'نوشیدنی ها',
                list: [
                    { id: "12.6", title: "دلستر", price: "100000", count: 1, disc: "خوشمزه ترین ماکارونی با محصولات با کیفیت", src: './images/delester.jpg' },
                    { id: "12.7", title: " دوغ", price: "200000", count: 1, disc: "خوشمزه ترین ماکارونی با محصولات با کیفیت", src: './images/دوغ.jpg' },
                    { id: "12.8", title: "نوشابه", price: "180000", count: 1, disc: "خوشمزه ترین ماکارونی با محصولات با کیفیت", src: './images/food-1.jpg' },
                    { id: "12.9", title: "رانی ", price: "250000", count: 1, disc: "خوشمزه ترین ماکارونی با محصولات با کیفیت", src: './images/رانی.jpg' },
                ]
            }
        ]
    }
]

const categoryFood = document.querySelector(".category-foods")
const shopName = document.querySelectorAll(".shop-name")
const category = document.querySelector("#category")
const categoryContainer = document.querySelector(".category-container")
const prodauctsWrapper = document.querySelector(".prodaucts-wrapper")
const select = document.querySelector("#category")
const shopIcon = document.querySelector(".nav-icons")
const shopingContainer = document.querySelector(".shoping-container")
const shopCount = document.getElementById('shopCount')
let categoryArray = []
const uniqueArray = []

window.addEventListener("load", () => {
    getAllFoods()
})
select.addEventListener('change', () => {
    value = select.options[select.selectedIndex].value;
})
const getAllFoods = () => {

    for (let item of data) {
        console.log(item.shopName)
        let div = document.createElement('div')
        div.style.overflowX = "scroll"
        prodauctsWrapper.insertAdjacentHTML("beforeend",
            `
              <div class="shop-name arsan">${item.shopName}</div>
             
            `
        )
        prodauctsWrapper.appendChild(div)
        for (let j of item.menu) {

            for (let k in j.list) {
                createCard(j.list[k], div)

            }
        }
    }
}
const createCard = (k, div) => {

    div.insertAdjacentHTML('beforeend',
        `
                           <div class="card">
                      <img src=${k.src} >
                        <div class="card-body">
                            <h5 class="card-title">${k.title} </h5>
                            <span>${k.price} </span>
                            <p class="card-text">${k.disc}</p>
                            <a href="#" class="btn btn-primary" onclick = 'addCard(${k.id})'>سفارش</a>
                        </div>
                    </div>
                    `
    )
    prodauctsWrapper.appendChild(div)
}

function addCard(id) {
    let newObj = {
        id: "",
        title: "",
        price: "",
        count: ""
    }
    let shopingCards = []
    let shopName =""
    for (let item of data) {
        let lists = [item.shopName]
        shopName = lists[0]
        for (let j of item.menu) {
            for (let k of j.list) {
                lists.push(k)
            }
        }
        for (let i = 1; i < lists.length; i++) {

            if (lists[i].id == String(id)) {
                newObj = {
                    id: lists[i].id,
                    title: lists[i].title,
                    price: lists[i].price,
                    count: lists[i].count
                }
                console.log(newObj)
            }
        }
    }
    shopingCards.push(newObj)
    shopCount.innerHTML = shopingCards.length
    console.log(shopingCards)
    shoppingList(shopingCards, shopName)
}


const shoppingList = (lists, shopname) => {
    console.log(lists)
    lists.map((item) => {

        shopingContainer.insertAdjacentHTML('beforeend',
            `
      <div class="shop-item">
            <h3>${shopname}</h3>
            <p>${item.title}</p>
            <p>${item.price}</p>
            <div class="count-container">
                <span class="plus" onclick = "addCount(${item.count})">+</span>
                <span class="count">${item.count}</span>
                <span
                class="minus">-</span>
            </div>
            </div>
    `
        )
    })
}

const addCount = (num) => {
    console.log(num)
    const count = document.querySelector(".count")
    count.innerHTML = num + 1


}
// 