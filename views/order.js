/* global Stripe */

import auth from "../models/auth.js"
import products from "../models/products.js"
import orders from "../models/orders.js"
import { clearCart } from "./cart.js"

const stripe = Stripe('PLACEHOLDER')

let session = null

async function buildItems() {
  const cart = JSON.parse(localStorage.getItem("cart"))
  let items = []

  for (let product in cart) {
    const productData = await products.fetchProduct(product)

    items.push({
      price_data: {
        currency: 'sek',
        product_data: {
          name: productData.name
        },
        unit_amount: 10000,
      },
      quantity: cart[product]
    })
  }

  return items
}

const orderForm = document.getElementById("order-form")

orderForm.addEventListener("submit", handleSubmit)

async function handleSubmit(event) {
  event.preventDefault()

  if (!session || session.status !== "complete") {
    alert("Betalningen är inte genomförd.")
    return
  }

  const formData = new FormData(event.target)

  console.log(formData)

  const orderData = {
    name: `${formData.get("firstname")} ${formData.get("lastname")}`,
    address: `${formData.get("address")}`,
    zip: `${formData.get("zip")}`,
    city: `${formData.get("city")}`,
    country: `${formData.get("country")}`,
    email: session.customer_email,
    payment_id: session.payment_id,
    api_key: auth.api_key,
  }

  const cart = JSON.parse(localStorage.getItem("cart") || "{}")

  if (Object.keys(cart).length === 0) {
    alert("Varukorgen är tom!")
    return
  }
  try {

    const newOrder = await orders.createOrder(orderData)
    const newOrderId = newOrder.data.id

    for (let product in cart) {
      const orderItemData = {
        order_id: newOrderId,
        product_id: product,
        amount: cart[product],
        api_key: auth.api_key,
      }

      await orders.addOrderItem(orderItemData)
    }
    clearCart()
    orderForm.innerHTML = "<p>Tack för din beställning!</p>"

  } catch (error) {
    console.error("Kunde inte skapa ordern:", error)
    alert("Något gick fel när beställningen skulle skapas. Kontakta oss.")
  }
}






async function initializeCheckout() {
  const fetchClientSecret = async () => {
    const data = {
      items: await buildItems(),
      return_url: location.href,
      api_key: auth.api_key,
    }

    const response = await fetch(`${auth.api_url}/stripe/create-checkout-session`, {
      body: JSON.stringify(data),
      headers: {
        'content-type': 'application/json'
      },
      method: "POST",
    })
    const { clientSecret } = await response.json()
    return clientSecret
  }

  const checkout = await stripe.initEmbeddedCheckout({
    fetchClientSecret,
  })

  checkout.mount('#checkout')
}

const urlParams = new URLSearchParams(window.location.search)
const sessionId = urlParams.get('session_id')

if (sessionId) {
  try {
    const response = await fetch(`${auth.api_url}/stripe/session-status?session_id=${sessionId}&api_key=${auth.api_key}`)
    const result = await response.json()

    if (!response.ok) {
      throw new Error(result.errors?.detail || "Okänt fel")
    }

    session = result

    if (session.status == 'complete') {
      const orderForm = document.getElementById("order-form")

      document.getElementById("email").value = session.customer_email

      orderForm.classList.add("visible")
      document.getElementById("customer-information").classList.add("visible")
      document.getElementById("payment-information").style.display = "none"

    } else {
      await initializeCheckout()
    }
  } catch (error) {
    document.getElementById("checkout").textContent =
      `Vi kunde inte hämta din betalning: ${error.message}. Gå tillbaka till varukorgen och försök igen.`
  }
} else {
  await initializeCheckout()
}