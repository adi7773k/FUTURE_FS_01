function toggleMenu() {
  const menu = document.querySelector(".menu-links");
  const icon = document.querySelector(".hamburger-icon");
  menu.classList.toggle("open");
  icon.classList.toggle("open");
}


            const scriptURL = 'https://script.google.com/macros/s/AKfycbzAq9X7gUr-_F-UwTcM-zQJwzYe_oSgP7PwG3qUqBBbMyHR8hGIBXaIt-6hVgMyBdQ41A/exec'
            const form = document.forms['google-sheet']
          
            form.addEventListener('submit', e => {
              e.preventDefault()
              fetch(scriptURL, { method: 'POST', body: new FormData(form)})
                .then(response => alert("Thanks for Contacting us..! We Will Contact You Soon..."))
                .catch(error => console.error('Error!', error.message))
            })