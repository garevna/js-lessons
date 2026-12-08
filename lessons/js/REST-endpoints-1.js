const section = document.body

// ключ доступа — свой, со страницы ipstack.com/dashboard; в код, который видят другие, его не кладут
fetch('https://api.ipstack.com/134.201.250.155?access_key=YOUR_ACCESS_KEY')
  .then(response => response.json())
  .then(response => Object.keys(response).forEach(prop => {
    console.log(prop)
    section.appendChild(document.createElement('p'))
      .innerHTML = `<span style='#09b'>${prop}</span>: ${response[prop]}`
  }))