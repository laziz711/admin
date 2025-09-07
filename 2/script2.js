let Api = "https://dummyjson.com/carts"
let container = document.querySelector('#carts')

async function allCarts() {
  await fetch(Api)
    .then(res => res.json())
    .then(res => {
      res.carts.map(item => {
        let div = document.createElement('div')
        div.innerHTML = `
          <div class="bg-blue-200 rounded-lg max-w-[300px] p-4 m-2">
            <h3>Cart ID: ${item.id}</h3>
            <p>Total Products: ${item.totalProducts}</p>
            <p>Total Quantity: ${item.totalQuantity}</p>
            <p>Total Price: $${item.total}</p>
          </div>
        `
        container.prepend(div)
      })
    })
}
allCarts()
