export default class SingleProduct extends HTMLElement {
  get product() {
    return JSON.parse(this.getAttribute("product"))
  }

  connectedCallback() {
    this.innerHTML = `<div class="product">
  <img src="${this.product.thumbnail_url}" alt="Album art ${this.product.name}" />
  <h3>${this.product.name}</h3>
  <button class="add-to-cart" data-product-id="${this.product.id}">
    <span class="cart-plus">+</span>
    <span class="cart-text">Lägg i varukorgen</span>
  </button>
</div>`
  }
}