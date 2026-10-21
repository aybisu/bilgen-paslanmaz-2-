// Data loaded from data.js via ES Module
import { products } from './data.js';

const getPlainDescription = (product) => (product.description || '')
    .replace(/<[^>]*>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

const setMetaContent = (selector, content, attribute, value) => {
    let meta = document.head.querySelector(selector);
    if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute(attribute, value);
        document.head.appendChild(meta);
    }
    meta.setAttribute('content', content);
};

const updateProductMetadata = (product) => {
    const title = `${product.titleTag || product.name} | Bilgen Paslanmaz`;
    const description = getPlainDescription(product).slice(0, 155);
    const canonicalUrl = new URL(`product-detail.html?id=${product.id}`, window.location.href).href;

    document.title = title;

    setMetaContent('meta[name="description"]', description, 'name', 'description');
    setMetaContent('meta[property="og:title"]', title, 'property', 'og:title');
    setMetaContent('meta[property="og:description"]', description, 'property', 'og:description');
    setMetaContent('meta[property="og:url"]', canonicalUrl, 'property', 'og:url');

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
        canonical = document.createElement('link');
        canonical.rel = 'canonical';
        document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;
};

const injectProductJsonLd = (product) => {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    const productSchema = {
        '@context': 'https://schema.org',
        '@type': 'Product',
        '@id': new URL(`product-detail.html?id=${product.id}#product`, window.location.href).href,
        name: product.name,
        description: getPlainDescription(product),
        sku: product.id,
        category: 'Zeytinyağı Tankı',
        material: product.material,
        image: product.images,
        brand: {
            '@type': 'Brand',
            name: 'Bilgen Paslanmaz'
        },
        manufacturer: {
            '@type': 'Organization',
            name: 'Bilgen Paslanmaz'
        },
        url: new URL(`product-detail.html?id=${product.id}`, window.location.href).href
    };
    if (product.price) {
        productSchema.offers = {
            '@type': 'Offer',
            price: product.price.replace(/\./g, '').replace(/[^0-9]/g, ''),
            priceCurrency: 'TRY',
            availability: 'https://schema.org/InStock',
            url: new URL(`product-detail.html?id=${product.id}`, window.location.href).href
        };
    }
    script.textContent = JSON.stringify(productSchema);
    document.head.appendChild(script);

    const breadcrumbScript = document.createElement('script');
    breadcrumbScript.type = 'application/ld+json';
    breadcrumbScript.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Anasayfa', item: new URL('index.html', window.location.href).href },
            { '@type': 'ListItem', position: 2, name: 'Ürünler', item: new URL('products.html', window.location.href).href },
            { '@type': 'ListItem', position: 3, name: product.name }
        ]
    });
    document.head.appendChild(breadcrumbScript);
};

document.addEventListener('DOMContentLoaded', () => {
    const params = new URLSearchParams(window.location.search);
    const productId = params.get('id');
    const container = document.getElementById('product-detail-container');

    const product = products.find(p => p.id === productId);

    if (!product) {
        const robots = document.head.querySelector('meta[name="robots"]');
        if (robots) robots.content = 'noindex, follow';
        container.innerHTML = `
            <div style="text-align:center; padding:80px 20px;">
                <h2>Ürün bulunamadı.</h2>
                <a href="products.html" class="btn btn-primary" style="margin-top:20px;">Ürünlere Dön</a>
            </div>`;
        return;
    }

    updateProductMetadata(product);
    injectProductJsonLd(product);

    container.innerHTML = `
        <nav class="breadcrumbs">
            <a href="index.html">Anasayfa</a> <span class="sep">/</span>
            <a href="products.html">Tanklar</a> <span class="sep">/</span>
            <span>${product.name}</span>
        </nav>

        <div class="pd-grid">
            <div class="pd-gallery">
                <div class="main-img">
                    <img src="${product.images[0]}" alt="${product.name} - 304 Kalite Paslanmaz Krom" id="mainProductImg">
                </div>
                ${product.images.length > 1 ? `
                <div class="thumbs">
                    ${product.images.map((img, index) => `
                        <img src="${img}" alt="${product.name} - 304 Kalite Paslanmaz Krom Detay ${index + 1}"
                             class="thumb ${index === 0 ? 'active' : ''}" data-index="${index}">
                    `).join('')}
                </div>
                ` : ''}
            </div>

            <div class="pd-info">
                <h1 class="title">${product.name}</h1>
                <div class="pd-badges">
                    <span>${product.capacity}</span>
                    <span>${product.type}</span>
                    <span class="stock">● Stokta Var</span>
                </div>

                ${product.price ? `
                <div class="pd-price" aria-label="Ürün fiyatı ve teslimat bilgisi">
                    <strong>${product.price}</strong>
                    <span>${product.priceNote}</span>
                </div>
                ` : ''}

                ${product.capacities && product.capacities.length > 1 ? `
                <div class="capacity-list" style="margin-bottom:20px;">
                    ${product.capacities.map(c => `<em>${c}</em>`).join('')}
                </div>
                ` : ''}

                <p class="pd-desc">${product.description || `
                    Bilgen Paslanmaz güvencesiyle üretilen <strong>${product.name}</strong>,
                    %100 saf 304 kalite paslanmaz krom çelikten imal edilmiştir.
                    Konik taban tasarımı dipte tortu ve posa bırakmaz, posa tahliye vanası ile kolay temizlik sağlar.`}
                </p>

                <div class="pd-highlights">
                    <span class="f">304 Kalite Krom</span>
                        ${['25l', '580l', '750l', '1ton', 'yag-tasima', 'standli-set'].includes(product.id) ? '' : '<span class="f">Konik Taban</span>'}
                        ${['25l', 'yag-tasima', 'standli-set'].includes(product.id) ? '' : '<span class="f">Posa Tahliye Vanası</span>'}
                    ${product.id === 'standli-set' ? '<span class="f">Düz Taban</span><span class="f">Krom Musluklar</span>' : ''}
                    <span class="f">2 Yıl Garanti</span>
                </div>

                <div class="pd-actions">
                    <span class="label">Özel Fiyat Teklifi Alın</span>
                    <div class="btns">
                        <a href="/contact.html?product=${product.id}" class="btn btn-primary">Teklif İste</a>
                        <a href="https://wa.me/905377014523?text=Merhaba,%20${encodeURIComponent(product.name + ' (304 kalite paslanmaz krom)')}%20fiyat%20bilgisi%20almak%20istiyorum."
                           class="btn btn-whatsapp" target="_blank" rel="noopener">WhatsApp</a>
                    </div>
                </div>
            </div>
        </div>

        <div class="specs-section">
            <div>
                <h3 style="margin-bottom:20px;">Teknik Özellikler</h3>
                <table class="specs-table">
                    <tr><td>Ürün Kodu</td><td>${product.id.toUpperCase()}</td></tr>
                    <tr><td>Kapasite</td><td>${product.capacity}</td></tr>
                    <tr><td>Malzeme</td><td>${product.material || 'AISI 304 Paslanmaz Krom'}</td></tr>
                    <tr><td>Çap</td><td>${product.diameter || '-'}</td></tr>
                    <tr><td>Gövde Yüksekliği</td><td>${product.bodyHeight || '-'}</td></tr>
                    <tr><td>Ayak Yüksekliği</td><td>${product.standHeight || '-'}</td></tr>
                    <tr><td>Tip</td><td>${product.type || '-'}</td></tr>
                    <tr><td>Kaynak</td><td>Argon (TIG)</td></tr>
                    <tr><td>Vana</td><td>${product.id === 'standli-set' ? 'Krom Musluklar' : ['25l', 'yag-tasima'].includes(product.id) ? '-' : 'Krom Musluk + Posa Tahliye Vanası'}</td></tr>
                </table>
            </div>
            <div class="info-box">
                <h4>Teslimat & Garanti</h4>
                <p><strong>Satış:</strong> Fabrikamızdan veya en yakın bayimizden temin edebilirsiniz.</p>
                <p><strong>Teslim:</strong> Stoka göre hemen teslim veya sipariş üzerine üretim.</p>
                <p><strong>Garanti:</strong> 2 yıl üretim garantisi, ömür boyu paslanmazlık.</p>
            </div>
        </div>
    `;

    // Galeri işlevi
    if (product.images.length > 1) {
        const mainImg = document.getElementById('mainProductImg');
        const thumbs = document.querySelectorAll('.thumb');
        thumbs.forEach(thumb => {
            thumb.addEventListener('click', () => {
                thumbs.forEach(t => t.classList.remove('active'));
                thumb.classList.add('active');
                mainImg.src = product.images[Number(thumb.dataset.index)];
            });
        });
    }
});