let currentPage = 0
const pageSize = 3

document.addEventListener("DOMContentLoaded", () => {
  loadProducts(currentPage)

  document.getElementById("prev-btn").addEventListener("click", () => {
    if (currentPage > 0) {
      currentPage--
      loadProducts(currentPage)
    }
  })

  document.getElementById("next-btn").addEventListener("click", () => {
    currentPage++
    loadProducts(currentPage)
  })
})

function loadProducts(page) {
  const url = `http://localhost:8080/product?pageNumber=${page}&pageSize=${pageSize}`

  fetch(url)
    .then((res) => res.json())
    .then((products) => {
      if (products.length === 0 && page > 0) {
        currentPage--
        loadProducts(currentPage)
        return
      }

      const container = document.getElementById("product-list");
      container.innerHTML = ""

      products.forEach((p) => {
        const card = document.createElement("div")
        card.className = "product-card"

        card.innerHTML = `
          <div class="product-header">
            <div class="product-name">${p.name}</div>
            <div class="product-price">₹${p.price}</div>
          </div>
          <div class="product-description">${p.shortDescription || "Description not available."}</div>
        `

        container.appendChild(card)
      })

      document.getElementById("page-info").textContent = `Page ${page + 1}`
      document.getElementById("prev-btn").disabled = (currentPage === 0)
      document.getElementById("next-btn").disabled = (products.length < pageSize)
    })
    .catch((err) => console.error("Error loading products:", err))
}