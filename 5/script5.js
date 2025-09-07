let Api = "https://dummyjson.com/posts"
let container = document.querySelector('#posts')

async function allPosts() {
  await fetch(Api)
    .then(res => res.json())
    .then(res => {
      res.posts.map(item => {
        let div = document.createElement('div')
        div.innerHTML = `
          <div class="bg-gray-200 rounded-lg max-w-[300px] p-4 m-2">
            <h3>${item.title}</h3>
            <p>${item.body}</p>
            <p>Tags: ${item.tags.join(', ')}</p>
            <p>Likes: ${item.reactions.likes} | Dislikes: ${item.reactions.dislikes} | Views: ${item.views}</p>
          </div>
        `
        container.prepend(div)
      })
    })
}
allPosts()
