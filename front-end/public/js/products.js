document.addEventListener("DOMContentLoaded", () => {
    const token = localStorage.getItem("token");
    fetch("http://localhost:3000/api/products", {
        headers: {
            Authorization: `Bearer ${token}`
        }
    })
    .then(res => res.json())
    .then(products => {
        const tableBody = document.getElementById("productsBody");
        tableBody.innerHTML = products.map (p => `
            <tr>
          <td>${p.id}</td>
          <td>${p.name}</td>
          <td>${p.description || '-'}</td>
          <td>${p.quantity}</td>
          <td>${p.price}</td>
          <td>${p.discount || 0}</td>
          <td>${p.brand?.name || '-'}</td>
          <td>${p.category?.name || '-'}</td>
          <td>
            ${p.image_url ? `<a href="${p.image_url}" target="_blank">View</a>` : 'N/A'}
          </td>
          <td>${p.is_deleted ? 'Yes' : 'No'}</td>
          <td>${new Date(p.created_at).toLocaleDateString()}</td>
          <td>
            <button class="btn btn-sm btn-warning me-1">Edit</button>
            <button class="btn btn-sm btn-danger">Delete</button>
          </td>
        </tr>
      `).join("")
    })
})