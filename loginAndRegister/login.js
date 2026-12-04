let emailFieldError = document.getElementById('emailFieldError')
let passwordFieldError = document.getElementById('passwordFieldError')
let loginBtn = document.getElementById('loginBtn')
let emailInput = document.getElementById('emailInput')
let passwordInput = document.getElementById('passwordInput')


loginBtn.onclick = async function(event){
   event.preventDefault()

   let email = emailInput.value
   let password = passwordInput.value

   const response = await fetch(`http://localhost:3000/users?email=${email}`)
   const data = await response.json()

   if(data.length == 0){
      new Notify({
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
}