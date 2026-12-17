export function getCart() {
  return JSON.parse(localStorage.getItem("cart") || "{}")
}

export function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart))
  document.dispatchEvent(new CustomEvent("cart-changed"))
}

export function increaseProduct(productID) {
  const cart = getCart()

  cart[productID] = (cart[productID] || 0) + 1

  saveCart(cart)
}

export function decreaseProduct(productID) {
  const cart = getCart()

  if (cart[productID]) {
    cart[productID]--

    if (cart[productID] <= 0) {
      delete cart[productID]
    }
  }

  saveCart(cart)
}

export function removeProduct(productID) {
  const cart = getCart()

  delete cart[productID]

  saveCart(cart)
}