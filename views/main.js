import SingleProduct from "../components/single-product.js"
import auth from "../models/auth.js"
import { instantiateCartButtons } from "./cart.js"
import ChatWindow from "../components/chat-window.js"

function escapeAttribute(text) {
  return text.replaceAll("&", "&amp;").replaceAll('"', "&quot;")
}

async function renderProducts() {
  const response = await fetch(`${auth.api_url}/products?api_key=${auth.api_key}`)
  const result = await response.json()
  const productList = document.getElementById("product-list")

  const productArray = result.data.map((product) => {
    const data = JSON.stringify({
      id: product.id,
      name: product.name,
      thumbnail_url: product.thumbnail_url,
    })

    return `<single-product product="${escapeAttribute(data)}"></single-product>`
  })


  productList.innerHTML = productArray.join("\n")

  instantiateCartButtons()
}



renderProducts()

customElements.define('single-product', SingleProduct)
customElements.define("chat-window", ChatWindow)