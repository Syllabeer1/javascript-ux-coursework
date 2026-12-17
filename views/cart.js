import products from "../models/products.js"
import CartProduct from "../components/cart-product.js"

import {
  getCart,
} from "../models/cart.js"

customElements.define("cart-product", CartProduct)
const cartContent = document.getElementById("cart-content")
const cartIcon = document.getElementById("cart")
const closeCart = document.getElementById("close-cart")
const cartProducts = document.getElementById("cart-products")
const cartCount = document.getElementById("cart-count")
const orderButton = document.querySelector(".cart-content .button")

cartIcon.addEventListener("click", toggleCart)
closeCart.addEventListener("click", toggleCart)

function toggleCart() {
  const isOpen = cartContent.classList.toggle("active")

  document.body.classList.toggle("cart-open", isOpen)

  if (isOpen) {
    renderCartProducts()
  }
}

function openCart() {
  cartContent.classList.add("active")
  document.body.classList.add("cart-open")
  renderCartProducts()
}


function clearCart() {
  localStorage.removeItem("cart")
  document.dispatchEvent(new CustomEvent("cart-changed"))
}

// Uppdatera räknaren
function updateCartCount() {
  const cart = getCart()

  const total = Object.values(cart).reduce(
    (sum, quantity) => sum + quantity,
    0
  )

  cartCount.textContent = total
}

document.addEventListener("cart-changed", () => {
  updateCartCount()
  renderCartProducts()
})

function instantiateCartButtons() {
  document.querySelectorAll(".add-to-cart").forEach((elem) => {
    elem.addEventListener("click", addToCart)
  })
}


function addToCart(event) { // https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/dataset Använder mig av dataset för att hämta produktens ID från knappens data-attribut.
  const productID = event.currentTarget.dataset.productId
  const cart = getCart()

  if (cart[productID]) {
    cart[productID]++
  } else {
    cart[productID] = 1
  }

  localStorage.setItem("cart", JSON.stringify(cart))

  updateCartCount()
  openCart()
}


async function renderCartProducts() {
  const cart = getCart()
  const cartItems = []

  for (const productID in cart) {
    const productInfo = await products.fetchProduct(productID)

    const data = JSON.stringify({
      id: productID,
      name: productInfo.name,
      image_url: productInfo.image_url,
      quantity: cart[productID],
    })

    const escapedData = data
      .replaceAll("&", "&amp;")
      .replaceAll('"', "&quot;")

    cartItems.push(
      `<cart-product product="${escapedData}"></cart-product>`
    )
  }

  if (cartItems.length === 0) {
    cartProducts.innerHTML = "<p>Varukorgen är tom.</p>"
    orderButton.style.display = "none"
  } else {
    cartProducts.innerHTML = cartItems.join("")
    orderButton.style.display = "block"
  }
}




updateCartCount()

export { instantiateCartButtons, clearCart }
