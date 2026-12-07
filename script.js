const productsContainer = document.querySelector('.products-grid');
const favoritesZone = document.getElementById('favoritesZone');
const favoritesList = document.getElementById('favoritesList');
const cartCountEl = document.getElementById('cartCount');

let cartCount = 0;
const favoriteIds = new Set();

function fetchProducts() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { id: 101, name: 'Ноутбук MacBook Air M3', price: 48999 },
        { id: 102, name: 'Смартфон Pixel 9 Pro', price: 39500 },
        { id: 103, name: 'Навушники Sony WH-1000XM5', price: 13200 },
        { id: 104, name: 'Монітор Dell UltraSharp 27"', price: 18400 },
        { id: 105, name: 'Клавіатура Keychron K2', price: 4200 },
        { id: 106, name: 'Миша Logitech MX Master 3S', price: 3900 }
      ]);
    }, 1000);
  });
}

function renderProducts(products) {
  productsContainer.innerHTML = products
    .map(
      (product) => `
      <div class="product-card" draggable="true" data-id="${product.id}" data-name="${product.name}">
        <div>
          <h3>${product.name}</h3>
          <p class="price">${product.price.toLocaleString('uk-UA')} ₴</p>
        </div>
        <button class="btn-buy" data-id="${product.id}">Купити</button>
      </div>
    `
    )
    .join('');
}

productsContainer.addEventListener('click', (event) => {
  if (event.target.classList.contains('btn-buy')) {
    const productId = event.target.dataset.id;
    cartCount++;
    cartCountEl.textContent = cartCount;
    console.log('Додано в кошик товар з ID:', productId);
  }
});

productsContainer.addEventListener('dragstart', (event) => {
  const card = event.target.closest('.product-card');
  if (card) {
    event.dataTransfer.setData('text/plain', card.dataset.id);
    event.dataTransfer.setData('text/name', card.dataset.name);
    card.classList.add('dragging');
  }
});

productsContainer.addEventListener('dragend', (event) => {
  const card = event.target.closest('.product-card');
  if (card) {
    card.classList.remove('dragging');
  }
});

favoritesZone.addEventListener('dragover', (event) => {
  event.preventDefault();
  favoritesZone.classList.add('drag-over');
});

favoritesZone.addEventListener('dragleave', () => {
  favoritesZone.classList.remove('drag-over');
});

favoritesZone.addEventListener('drop', (event) => {
  event.preventDefault();
  favoritesZone.classList.remove('drag-over');

  const productId = event.dataTransfer.getData('text/plain');
  const productName = event.dataTransfer.getData('text/name');

  if (productId && !favoriteIds.has(productId)) {
    favoriteIds.add(productId);
    favoritesList.innerHTML += `<div class="fav-item">⭐ #${productId} — ${productName}</div>`;
  }
});

fetchProducts().then(renderProducts);