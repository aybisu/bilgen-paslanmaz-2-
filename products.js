// Data loaded from data.js via ES Module
import { products } from './data.js';

const categoryLabel = {
    zeytinyagi: 'Zeytinyağı Tankı',
    standli: 'Stantlı Set',
    teshir: 'Gıda Teşhir Deposu',
    su: 'Su Deposu',
    masa: 'Paslanmaz Masa',
    tasima: 'Yağ Taşıma Kabı',
};

const renderProducts = (filter = 'all') => {
    const grid = document.getElementById('products-container');
    if (!grid) return;

    let filteredProducts = products;
    if (filter !== 'all') {
        filteredProducts = products.filter(p => p.category === filter);
    }

    grid.innerHTML = filteredProducts.map(product => {
        const imgPath = product.images[0];
        const capacityOptions = (product.capacities || []).length > 1
            ? `<div class="capacity-list">${product.capacities.map(c => `<em>${c}</em>`).join('')}</div>`
            : '';
        const evTipi = product.category === 'zeytinyagi'
            ? '<span class="badge-ev">Ev Tipi</span>'
            : '';

        return `
        <a href="product-detail.html?id=${product.id}" class="product-card">
            <div class="media">
                <span class="badge-quality">304 KALİTE</span>
                ${evTipi}
                <span class="badge-cat">${categoryLabel[product.category] || 'Ürün'}</span>
                <img src="${imgPath}" alt="${product.name} - 304 Kalite Paslanmaz Krom" loading="lazy" onerror="this.onerror=null; this.src='images/logo (3).png';">
            </div>
            <div class="body">
                <h3>${product.name}</h3>
                <div class="specs">
                    <span>${product.capacity}</span>
                    <span>${product.material.replace('AISI 304 ', '')}</span>
                </div>
                ${capacityOptions}
                <div class="card-footer">
                    <span class="btn btn-primary btn-sm">İncele</span>
                    ${product.price
                        ? `<span class="product-price"><strong>${product.price}</strong></span>`
                        : '<span class="price-hint">Fiyat için tıklayın</span>'}
                </div>
            </div>
        </a>
    `}).join('');
};

const initFilters = () => {
    const buttons = document.querySelectorAll('.filter-btn');
    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            buttons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderProducts(btn.dataset.filter);
        });
    });
};

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        renderProducts();
        initFilters();
    });
} else {
    renderProducts();
    initFilters();
}