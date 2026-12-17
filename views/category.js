import auth from "../models/auth.js"
import { marked } from "https://cdn.jsdelivr.net/npm/marked@18/lib/marked.esm.js"

async function renderProducts() {

  const category = "hard rock"

  const response = await fetch(
    `${auth.api_url}/products?api_key=${auth.api_key}`
  )

  const result = await response.json()

  const filteredProducts = result.data.filter(
    product => product.category === category
  )

  const productList = document.getElementById("product-list")

  const productArray = filteredProducts.map((product) => {
    return `
    <div class="product">
        <img 
            src="${product.image_url}" 
            alt="Albumomslag för ${product.name}" 
        />

        <div class="product-content">
            <h2>${product.name}</h2>

            <div class="description">
                ${marked.parse(product.description)}
            </div>
        </div>
    </div>
`
  })

  productList.innerHTML = productArray.join("\n")

}

renderProducts()
