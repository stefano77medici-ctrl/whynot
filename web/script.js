
document.addEventListener('DOMContentLoaded', () => {
  fetch('products.json')
    .then(res => res.json())
    .then(data => {
      const grid = document.getElementById('productGrid');
      data.forEach(prod => {
        const item = document.createElement('div');
        item.className = 'item';
        item.innerHTML = `
          <img src="${prod.imagen}" alt="${prod.nombre}">
          <h3>${prod.nombre}</h3>
          <p>${prod.precio}</p>
        `;
        grid.appendChild(item);
      });
    });
});
