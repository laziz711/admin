let Api = "https://dummyjson.com/users"
let container = document.querySelector('#users')

async function allUsers() {
  await fetch(Api)
    .then(res => res.json())
    .then(res => {
      res.users.map(item => {
        let div = document.createElement('div')
        div.innerHTML = `
          <div class="bg-green-200 rounded-lg max-w-[300px] p-4 m-2">
            <img src="${item.image}" alt="${item.firstName}" width="100%">
            <h3>${item.firstName} ${item.lastName}</h3>
            <p>Username: ${item.username}</p>
            <p>Email: ${item.email}</p>
            <p>Age: ${item.age} | Gender: ${item.gender}</p>
          </div>
        `
        container.prepend(div)
      })
    })
}
allUsers()
