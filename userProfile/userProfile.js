let firstName = document.getElementById('firstName')
let email = document.getElementById('email')
let password = document.getElementById('password')
let confirmPassword = document.getElementById('confirmPassword')
let id = document.getElementById('id')
let avatar = document.getElementById('avatar')
let logOutBtn = document.getElementById('logOutBtn')

window.onload = function () {
   let userInfo = JSON.parse(localStorage.getItem('user'))

   if(userInfo == null){
      window.location.href = '../loginAndRegister/login.html'
   }

   firstName.innerText = userInfo.firstname
   email.innerText = userInfo.email
   password.innerText = userInfo.password
   confirmPassword.innerText = userInfo.confirmPassword
   id.innerText = userInfo.id

   avatar.innerText = userInfo.firstname.charAt(0)

   console.log(userInfo);
}

logOutBtn.onclick = function () {
   localStorage.removeItem('user')

   window.location.href = '../loginAndRegister/login.html'

   new Notify({
      status: 'success',
      title: 'Loged Out Successfully',
      text: 'Loged Out Successfully',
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