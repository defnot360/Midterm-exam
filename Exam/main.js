const apiBase = "http://localhost:8080/api/products";

document.addEventListener("DOMContentLoaded", fetchProducts);

function fetchProducts() {
  fetch(apiBase)
    .then(res => res.json())
    .then(products => {
      const body = document.getElementById("productTableBody");
      body.innerHTML = "";
      let counter = 0;
      products.forEach(p => {
        body.innerHTML += `
          <tr class="text-center border-b">
            <td class="p-2">${++counter}</td>
            <td class="p-2">${p.name}</td>
            <td class="p-2">${p.description}</td>
            <td class="p-2">${p.stock}</td>
            <td class="p-2">${p.unit}</td>
            <td class="p-2">₱${p.price}</td>
            <td class="p-2 space-x-2">
              <button onclick="openEditModal(${p.id}, '${p.name}', '${p.description}', ${p.stock}, '${p.unit}', ${p.price})"
                class="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600">Edit</button>
              <button onclick="deleteProduct(${p.id})"
                class="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600">Delete</button>
            </td>
          </tr>`;
      });
    })
    .catch(err => console.error(err));
}

function openCreateModal() {
  document.getElementById("productForm").reset();
  document.getElementById("productId").value = "";
  document.getElementById("modalTitle").innerText = "Add Product";
  document.getElementById("productModal").classList.remove("hidden");
}

function openEditModal(id, name, description, stock, unit, price) {
  document.getElementById("productId").value = id;
  document.getElementById("productName").value = name;
  document.getElementById("productDescription").value = description;
  document.getElementById("productStock").value = stock;
  document.getElementById("productUnit").value = unit;
  document.getElementById("productPrice").value = price;
  document.getElementById("modalTitle").innerText = "Edit Product";
  document.getElementById("productModal").classList.remove("hidden");
}

function closeModal() {
  document.getElementById("productModal").classList.add("hidden");
}

function saveProduct(e) {
  e.preventDefault();

  const id = document.getElementById("productId").value;
  const name = document.getElementById("productName").value.trim();
  const description = document.getElementById("productDescription").value.trim();
  const stock = parseInt(document.getElementById("productStock").value);
  const unit = document.getElementById("productUnit").value.trim();
  const price = parseFloat(document.getElementById("productPrice").value);

  if (!name || !description || !unit || isNaN(stock) || isNaN(price) || stock < 1 || price < 1) {
    alert("Please fill in all fields correctly. Stock and price must be at least 1.");
    return;
  }

  const product = { name, description, stock, unit, price };
  const method = id ? "PUT" : "POST";
  const url = id ? `${apiBase}/${id}` : apiBase;

  fetch(url, {
    method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(product)
  })
    .then(res => {
      if (!res.ok) throw new Error("Failed to save product");
      return res.json();
    })
    .then(() => {
      closeModal();
      fetchProducts();
    })
    .catch(err => {
      console.error(err);
      alert("Error saving product. Please try again.");
    });
}

function deleteProduct(id) {
  if (!confirm("Are you sure you want to delete this product?")) return;

  fetch(`${apiBase}/${id}`, { method: "DELETE" })
    .then(res => {
      if (!res.ok) throw new Error("Failed to delete product");
      fetchProducts();
    })
    .catch(err => {
      console.error(err);
      alert("Error deleting product.");
    });
}
