let Api = "https://dummyjson.com/quotes"
let container = document.querySelector('#quotes')

async function allQuotes() {
  await fetch(Api)
    .then(res => res.json())
    .then(res => {
      res.quotes.map(item => {
        let div = document.createElement('div')
        div.innerHTML = `
          <div class="bg-purple-200 rounded-lg max-w-[300px] p-4 m-2">
            <p>"${item.quote}"</p>
            <p class="author">— ${item.author}</p>
          </div>
        `
        container.prepend(div)
      })
    })
}
allQuotes()
