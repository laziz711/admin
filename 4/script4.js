let Api = "https://dummyjson.com/comments"
let container = document.querySelector('#comments')

async function allComments() {
  await fetch(Api)
    .then(res => res.json())
    .then(res => {
      res.comments.map(item => {
        let div = document.createElement('div')
        div.innerHTML = `
          <div class="bg-yellow-200 rounded-lg max-w-[300px] p-4 m-2">
            <h3>${item.user.fullName} (@${item.user.username})</h3>
            <p>${item.body}</p>
          </div>
        `
        container.prepend(div)
      })
    })
}
allComments()
