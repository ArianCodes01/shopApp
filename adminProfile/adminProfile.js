let productsList = document.getElementById('productsList')
let productCount = document.getElementById('productCount')
let totalProduct = document.getElementById('totalProducts')
let totalValue = document.getElementById('totalValue')

window.onload = async function(){
   let products = await getProducts()
   createProduct(products)

   productCount.innerText = products.length
   totalProduct.innerText = products.length

   totalValue.innerText = computeTotalValue(products)
}

async function getProducts() {
   const response = await fetch('http://localhost:3000/products')
   const data = await response.json()
   return data
}

function createProduct(products) {
   productsList.innerHTML = ""
   products.forEach(function (product) {
      productsList.innerHTML += `
         <div class="product-card">
               <img class="product-image" src="${product.image}">

               <div class="product-content">
                  <span class="product-brand">${product.brand}</span>
                  <h3>${product.name}</h3>
                  <p>${product.description}</p>
               </div>

               <div class="product-price">
                  $${product.price}
               </div>

               <div class="product-actions">
                  <button class="edit-product">Edit</button>
                  <button class="delete-product" id="deleteProduct" onclick="deleteProduct(${product.id})">Delete</button>
               </div>
            </div>
      `
   })
}

function computeTotalValue(products) {
   let total = 0

   products.forEach(function(product){
      total += product.price
   })

   return '$' + total.toFixed(2)
}


async function deleteProduct(id){
   const response = await fetch(`http://localhost:3000/products/${id}`, {
      method: 'DELETE'
   })

   let data = await response.json()

   let products = await getProducts()

   createProduct(products)
}