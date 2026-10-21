// Data loaded from data.js via ES Module
import { products } from './data.js';

document.addEventListener('DOMContentLoaded', () => {
    const featuredProductsContainer = document.getElementById('featured-products');
    if (featuredProductsContainer && products) {
        const featuredProducts = products.filter(p => p.category === 'zeytinyagi').slice(0, 4);

        featuredProductsContainer.innerHTML = featuredProducts.map(product => {
            const capacityOptions = (product.capacities || []).length > 1
                ? `<div class="capacity-list">${product.capacities.map(c => `<em>${c}</em>`).join('')}</div>`
                : '';
            return `
        <a href="product-detail.html?id=${product.id}" class="product-card">
            <div class="media">
                <span class="badge-quality">304 KALİTE</span>
                <span class="badge-ev">Ev Tipi</span>
                <img src="${product.images[0]}" loading="lazy"
                     alt="${product.name} - 304 Kalite Paslanmaz Krom Zeytinyağı Tankı">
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
    `;
        }).join('');
    }

    // Hero Slider
    const slides = document.querySelectorAll('.hero-slide');
    const dots = document.querySelectorAll('.hero-dots button');
    if (slides.length > 0) {
        let current = 0;
        let timer;

        const goTo = (i) => {
            slides[current].classList.remove('active');
            dots[current].classList.remove('active');
            current = i;
            slides[current].classList.add('active');
            dots[current].classList.add('active');
        };

        const next = () => goTo((current + 1) % slides.length);
        const start = () => { timer = setInterval(next, 5000); };
        const reset = () => { clearInterval(timer); start(); };

        dots.forEach(dot => {
            dot.addEventListener('click', () => {
                goTo(Number(dot.dataset.slide));
                reset();
            });
        });

        start();
    }
});