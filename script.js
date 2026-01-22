// script.js

// 'products' is loaded from data.js
const container = document.getElementById('products-container');

function init() {
    // Start with empty grid (as requested)
    // No products shown until user clicks a Portal
    if (container) {
        container.innerHTML = ''; // Ensure it's empty
    }
}

// Function called by Portal Cards
function selectCategory(category) {
    // 1. Render directly
    renderProducts(category);

    // 2. Update Title dynamically if it exists (for feedback)
    const title = document.getElementById('catalog-title');
    if (title) {
        title.innerHTML = `CONHEÇA NOSSOS <span style="color:var(--primary-glow)">${category.toUpperCase()}</span>`;
        if (category === 'smartwatch') title.innerHTML = `CONHEÇA NOSSOS <span style="color:var(--primary-glow)">WATCHES</span>`;
    }

    // 3. Scroll to catalog
    document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
}

function renderProducts(filter) {
    if (!products) return;

    container.innerHTML = '';

    const filtered = filter === 'all'
        ? products
        : products.filter(p => p.category === filter);

    if (filtered.length === 0) {
        container.innerHTML = '<p style="text-align:center; width:100%; color: #666;">Nenhum produto nesta categoria.</p>';
        return;
    }

    filtered.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';

        card.innerHTML = `
            <div class="card-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
            </div>
            <div class="card-info">
                <div class="product-category">${formatCategory(product.category)}</div>
                <h4 class="product-name">${product.name}</h4>
                <div class="product-footer">
                    <span class="product-price">${product.price}</span>
                    <button class="buy-btn" onclick="buyProduct('${product.name}', '${product.price}', '${product.image}')">
                        Comprar
                        <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                    </button>
                </div>
            </div>
        `;
        container.appendChild(card);
    });
}

function formatCategory(cat) {
    if (cat === 'iphones') return 'Apple iPhone';
    if (cat === 'xiaomi') return 'Xiaomi';
    if (cat === 'smartwatch') return 'Smartwatch';
    return cat;
}

async function buyProduct(name, price, imageUrl) {
    // Determine greeting
    const hour = new Date().getHours();
    let greeting = 'Olá';
    if (hour < 12) greeting = 'Bom dia';
    else if (hour < 18) greeting = 'Boa tarde';
    else greeting = 'Boa noite';

    // Construct Message
    const text = `${greeting}! Gostei do modelo *${name}*. Gostaria de saber mais detalhes para finalizar a compra.`;

    // Encode
    const encodedText = encodeURIComponent(text);
    const phone = '553484314426';

    // Try to copy image to clipboard
    let imageCopied = false;
    try {
        const response = await fetch(imageUrl);
        const blob = await response.blob();

        // Convert to PNG blob for clipboard compatibility
        const img = new Image();
        img.src = URL.createObjectURL(blob);

        await new Promise((resolve) => {
            img.onload = resolve;
        });

        const canvas = document.createElement('canvas');
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0);

        const pngBlob = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'));

        await navigator.clipboard.write([
            new ClipboardItem({ 'image/png': pngBlob })
        ]);

        imageCopied = true;
        URL.revokeObjectURL(img.src);
    } catch (err) {
        console.log('Não foi possível copiar a imagem:', err);
        // If we are on file:// protocol, give a helpful hint
        if (window.location.protocol === 'file:') {
            showNotification('Erro: Use o arquivo INICIAR_COM_FOTO para ativar a cópia automática.');
        } else {
            showNotification('Erro ao copiar imagem. Tente manualmente.');
        }
        // Proceed anyway after a short delay so they can still see the error
        setTimeout(() => {
            window.open(`https://wa.me/${phone}?text=${encodedText}`, '_blank');
        }, 2000);
        return;
    }

    // Show notification
    if (imageCopied) {
        showNotification('Imagem copiada! Agora basta COLAR (Ctrl+V) no WhatsApp.');
    }

    // Open WhatsApp
    setTimeout(() => {
        window.open(`https://wa.me/${phone}?text=${encodedText}`, '_blank');
    }, 1500);
}

function showNotification(message) {
    // Remove existing notification if any
    const existing = document.querySelector('.copy-notification');
    if (existing) existing.remove();

    const notification = document.createElement('div');
    notification.className = 'copy-notification';
    notification.innerHTML = `
        <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
        </svg>
        <span>${message}</span>
    `;
    document.body.appendChild(notification);

    // Animate in
    setTimeout(() => notification.classList.add('show'), 10);

    // Remove after delay
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Start
document.addEventListener('DOMContentLoaded', init);
