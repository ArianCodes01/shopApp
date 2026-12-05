let firstName = document.getElementById('firstName')
let email = document.getElementById('email')
let password = document.getElementById('password')
let confirmPassword = document.getElementById('confirmPassword')
let id = document.getElementById('id')
let avatar = document.getElementById('avatar')

window.onload = function(){
   let userInfo = JSON.parse(localStorage.getItem('user'))

   firstName.innerText = userInfo.firstname
   email.innerText = userInfo.email
   password.innerText = userInfo.password
   confirmPassword.innerText = userInfo.confirmPassword
   id.innerText = userInfo.id

   avatar.innerText = userInfo.firstname.charAt(0)
}