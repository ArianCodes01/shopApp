const cartItems = document.getElementById("cartItems")
const cartItemsCount = document.getElementById("cartItemsCount")
const sub = document.getElementById("subTotal")
const total = document.getElementById("total")
const emptyCart = document.getElementById("emptyCart")

window.onload = function () {
   const cartProducts = getInfoFromLocalStorage()
   if (cartProducts) {
      createProduct(cartProducts)
   }
   isEmptyHandle(cartProducts.length)
   addPayment()
}

function getInfoFromLocalStorage() {
   return JSON.parse(localStorage.getItem("cart"))
}

function createProduct(cartProducts) {
   cartItems.innerHTML = ""

   cartProducts.forEach(function (cartItem) {
      cartItems.innerHTML += `
         <article class="cart-item">

                    <div class="cart-item-image">
                        <img
                            src="${cartItem.image}"
                            alt="product"
                        >
                    </div>

                    <div class="cart-item-details">

                        <div class="cart-item-info">
                            <span class="product-category">
                                ${cartItem.brand}
                            </span>

                            <h2>${cartItem.name}</h2>

                            <p>
                                ${cartItem.description}
                            </p>
                        </div>

                        <div class="cart-item-actions">

                            <div class="quantity-control">
                                <button type="button">−</button>
                                <span>1</span>
                                <button type="button">+</button>
                            </div>

                            <button class="remove-btn" type="button" onclick="removeFromcart(${cartItem.id})">
                                Remove
                            </button>

                        </div>

                    </div>

                    <div class="cart-item-price">
                        <span>$${cartItem.price}</span>
                    </div>

                </article>
      `
   })
}

function addPayment() {
   const products = getInfoFromLocalStorage()
   let totalPrice = 0

   if (products) {
      products.forEach(function (product) {
         totalPrice += product.price
      })

      total.innerHTML = "$" + totalPrice
      sub.innerHTML = "$" + totalPrice
   } else {
      total.innerHTML = "0"
      sub.innerHTML = "0"
   }
}

function removeFromcart(id) {
   const cart = getInfoFromLocalStorage()

   const filteredCart = cart.filter(function (item) {
      if (item.id != id) {
         return item
      }
   })

   localStorage.setItem("cart", JSON.stringify(filteredCart))
   createProduct(filteredCart)
   addPayment()
   isEmptyHandle(filteredCart.length)
}

function isEmptyHandle(length) {
   if (length == 0) {
      emptyCart.classList.remove("hide")
      cartItems.classList.add("hide")
   } else {
      emptyCart.classList.add("hide")
      cartItems.classList.remove("hide")
   }
}
