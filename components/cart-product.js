
import {
  increaseProduct,
  decreaseProduct,
  removeProduct,
} from "../models/cart.js"

export default class CartProduct extends HTMLElement {
  get product() {
    return JSON.parse(this.getAttribute("product"))
  }

  connectedCallback() {
    this.render()
  }

  render() {
    const product = this.product

    this.innerHTML = `
      <div class="cart-item">

        <img src="${product.image_url}"
             alt="Album art ${product.name}" />

        <p>${product.name}</p>

        <div class="cart-controls">

          <button data-action="decrease">
            −
          </button>

          <span class="quantity">
            ${product.quantity}
          </span>

          <button data-action="increase">
            +
          </button>

          <button class="remove-button"
                  data-action="remove">
            Ta bort
          </button>

        </div>

      </div>
    `

    this.querySelector('[data-action="increase"]')
      .addEventListener("click", () => this.increaseQuantity())

    this.querySelector('[data-action="decrease"]')
      .addEventListener("click", () => this.decreaseQuantity())

    this.querySelector('[data-action="remove"]')
      .addEventListener("click", () => this.removeProduct())
  }

  increaseQuantity() {
    increaseProduct(this.product.id)
  }

  decreaseQuantity() {
    decreaseProduct(this.product.id)
  }

  removeProduct() {
    removeProduct(this.product.id)
  }
}
