let emailFieldError = document.getElementById('emailFieldError')
let passwordFieldError = document.getElementById('passwordFieldError')
let loginBtn = document.getElementById('loginBtn')
let emailInput = document.getElementById('emailInput')
let passwordInput = document.getElementById('passwordInput')
let showPasswordBtn = document.getElementById('showPasswordBtn')

window.onload = function(){
   let userInfo = JSON.parse(localStorage.getItem('user'))

   if(userInfo != null){
      window.location.href = '../userProfile/userProfile.html'
   }
}

loginBtn.onclick = async function (event) {
   event.preventDefault()

   let email = emailInput.value
   let password = passwordInput.value

   if(email == '' || password == ''){

   }

   const response = await fetch(`http://localhost:3000/users?email=${email}`)
   const data = await response.json()

   if (data.length == 0) {
      /* error */ return new Notify({
      status: 'error',
      title: 'Account Not Found',
      text: 'Account Not Found',
      effect: 'fade',
      speed: 400,
      customClass: '',
      customIcon: '',
      showIcon: true,
      showCloseButton: true,
      autoclose: true,
      autotimeout: 3000,
      notificationsGap: null,
      notificationsPadding: null,
      type: 'outline',
      position: 'right top',
      customWrapper: '',
   })
   }

   if (data[0].password != password) {
      /* error */ return new Notify({
      status: 'error',
      title: 'Account Not Found',
      text: 'Account Not Found',
      effect: 'fade',
      speed: 400,
      customClass: '',
      customIcon: '',
      showIcon: true,
      showCloseButton: true,
      autoclose: true,
      autotimeout: 3000,
      notificationsGap: null,
      notificationsPadding: null,
      type: 'outline',
      position: 'right top',
      customWrapper: '',
   })
   }

   /* success */ new Notify({
      status: 'success',
      title: 'Account Found',
      text: 'Account Found',
      effect: 'fade',
      speed: 400,
      customClass: '',
      customIcon: '',
      showIcon: true,
      showCloseButton: true,
      autoclose: true,
      autotimeout: 3000,
      notificationsGap: null,
      notificationsPadding: null,
      type: 'outline',
      position: 'right top',
      customWrapper: '',
   })
   
   localStorage.setItem('user', JSON.stringify(data[0]))

   if(data[0].role == 'user'){
      window.location.href = '../userProfile/userProfile.html'
   }

   if(data[0].role == 'admin'){
      window.location.href = '../adminProfile/adminProfile.html'
   }

   clearInputs()
}

function clearInputs() {
   emailInput.value = ''
   passwordInput.value = ''
}

showPasswordBtn.onclick = function () {
   if (passwordInput.type == 'password') {
      passwordInput.type = 'text'
      showPasswordBtn.innerText = 'hide'
   }

   else if (passwordInput.type == 'text') {
      passwordInput.type = 'password'
      showPasswordBtn.innerText = 'show'
   }
}