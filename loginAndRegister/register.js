let createAccount = document.getElementById('createAccount')
let fullNameInput = document.getElementById('fullName')
let emailInput = document.getElementById('email')
let passwordInput = document.getElementById('password')
let confirmPasswordInput = document.getElementById('confirmPassword')
let showPasswordBtn = document.getElementById('showPasswordBtn')
let showBtnConfirm = document.getElementById('showBtnConfirm')

createAccount.onclick = async function (event) {
   event.preventDefault()

   try {
      const response = await fetch('http://localhost:3000/users', {
         method: 'POST',
         body: JSON.stringify({
            firstname: fullNameInput.value,
            email: emailInput.value,
            password: passwordInput.value,
            confirmPassword: confirmPasswordInput.value
         }),
         headers: {
            'Content-Type': 'application/json'
         }
      }

      )
      const data = await response.json()
      clearInputs()

      new Notify({
         status: 'success',
         title: 'Registertion Successful',
         text: 'Account Made Successfully',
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
   } catch (err) {
      new Notify({
         status: 'error',
         title: 'Registertion Failed',
         text: 'Account Not Made',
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

function clearInputs() {
   fullNameInput.value = ''
   emailInput.value = ''
   passwordInput.value = ''
   confirmPasswordInput.value = ''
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

showBtnConfirm.onclick = function () {
   if (confirmPasswordInput.type == 'password') {
      confirmPasswordInput.type = 'text'
      showBtnConfirm.innerText = 'hide'
   }

   else if (confirmPasswordInput.type == 'text') {
      confirmPasswordInput.type = 'password'
      showBtnConfirm.innerText = 'show'
   }
}