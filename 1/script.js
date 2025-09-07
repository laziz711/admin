let Api = "https://dummyjson.com/products"
let container = document.querySelector('#products')

async function allProducts() {
  await fetch(Api)
    .then(res => res.json())
    .then(res => {
      res.products.map(item => {
        let div = document.createElement('div')
        div.innerHTML = `
          <div class="bg-red-200 rounded-lg max-w-[300px] p-4 m-2">
            <img src="${item.thumbnail}" alt="${item.title}" width="100%">
            <h3>${item.title}</h3>
            <p>${item.description}</p>
            <p>Category: ${item.category}</p>
            <p>Price: $${item.price} | Rating: ${item.rating}</p>
          </div>
        `
        container.prepend(div)
      })
    })
}

allProducts()
