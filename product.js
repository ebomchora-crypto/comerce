function initProductPage() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id'));

    // products comes from catalog.js
    const product = products.find(p => p.id === productId);

    if (!product) {
        document.getElementById('product-container').innerHTML = "<h1>Produto não encontrado</h1>";
        return;
    }

    const container = document.getElementById('product-container');
    container.innerHTML = `
        <div class="product-details-img">
            <img src="${product.image}" alt="${product.name}">
        </div>
        <div class="product-details-info">
            <p style="color:var(--primary-color); text-transform:uppercase; letter-spacing:2px; font-size:0.8rem;">${product.category}</p>
            <h1>${product.name}</h1>
            <p class="price" style="font-size:2rem; margin-bottom:2rem;">${product.price}</p>
            
            <p><strong>Escolha o Tamanho:</strong></p>
            <div class="size-picker">
                <div class="size-btn">P</div>
                <div class="size-btn">M</div>
                <div class="size-btn">G</div>
            </div>

            <button id="add-to-cart-btn" class="btn-primary" style="width:100%; margin-top:2rem;">Adicionar ao Carrinho</button>
            <p style="margin-top:2rem; color:#666;">
                Nossos produtos são fabricados com matérias-primas de alta qualidade, 
                garantindo conforto e elegância para todas as ocasiões.
            </p>
        </div>
    `;

    // Size selection logic
    let selectedSize = null;
    const sizeBtns = document.querySelectorAll('.size-btn');
    sizeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            sizeBtns.forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');
            selectedSize = btn.textContent;
        });
    });

    // Add to cart logic
    const addBtn = document.getElementById('add-to-cart-btn');
    addBtn.addEventListener('click', () => {
        if (!selectedSize) {
            alert('Por favor, selecione um tamanho!');
            return;
        }
        // addToCart comes from utils.js
        addToCart(product, selectedSize);
    });
}

document.addEventListener('DOMContentLoaded', initProductPage);
