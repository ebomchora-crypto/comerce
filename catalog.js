const products = [
    // Roupas (20 originais)
    { id: 1, name: "Vestido Elegance", category: "Roupas", price: "R$ 299,90", slug: "vestido-elegance", image: "https://images.unsplash.com/photo-1539109136881-3be061099148?auto=format&fit=crop&w=600&q=80" },
    { id: 2, name: "Conjunto Urban", category: "Roupas", price: "R$ 189,90", slug: "conjunto-urban", image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=600&q=80" },
    { id: 3, name: "Blazer Soft Touch", category: "Roupas", price: "R$ 450,00", slug: "blazer-soft-touch", image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=600&q=80" },
    { id: 4, name: "Calça Tailored", category: "Roupas", price: "R$ 259,00", slug: "calca-tailored", image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=600&q=80" },
    { id: 5, name: "Casaco Winter Lux", category: "Roupas", price: "R$ 580,00", slug: "casaco-winter-lux", image: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=600&q=80" },
    { id: 6, name: "Top Satin", category: "Roupas", price: "R$ 120,00", slug: "top-satin", image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=600&q=80" },
    { id: 7, name: "Saia Midi Plissada", category: "Roupas", price: "R$ 195,00", slug: "saia-midi-plissada", image: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=600&q=80" },
    { id: 8, name: "Camisa Linho Pura", category: "Roupas", price: "R$ 220,00", slug: "camisa-linho-pura", image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=600&q=80" },
    { id: 9, name: "Jaqueta Couro Vegan", category: "Roupas", price: "R$ 499,00", slug: "jaqueta-couro-vegan", image: "https://images.unsplash.com/photo-1551028711-031e9f13d330?auto=format&fit=crop&w=600&q=80" },
    { id: 10, name: "Suéter Cashmere", category: "Roupas", price: "R$ 380,00", slug: "sueter-cashmere", image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=600&q=80" },
    { id: 11, name: "Vestido Noite Estrela", category: "Roupas", price: "R$ 620,00", slug: "vestido-noite-estrela", image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=600&q=80" },
    { id: 12, name: "Macacão Minimalista", category: "Roupas", price: "R$ 340,00", slug: "macacao-minimalista", image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=600&q=80" },
    { id: 13, name: "Cardigã Oversize", category: "Roupas", price: "R$ 160,00", slug: "cardiga-oversize", image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=600&q=80" },
    { id: 14, name: "Shorts Alfaiataria", category: "Roupas", price: "R$ 145,00", slug: "shorts-alfaiataria", image: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?auto=format&fit=crop&w=600&q=80" },
    { id: 15, name: "Blusa Gola Alta", category: "Roupas", price: "R$ 110,00", slug: "blusa-gola-alta", image: "https://images.unsplash.com/photo-1551799517-eb8f03cb5e6a?auto=format&fit=crop&w=600&q=80" },
    { id: 16, name: "Trench Coat Clássico", category: "Roupas", price: "R$ 720,00", slug: "trench-coat-classico", image: "https://images.unsplash.com/photo-1580654712603-fe4abc02f37c?auto=format&fit=crop&w=600&q=80" },
    { id: 17, name: "Moletom Premium", category: "Roupas", price: "R$ 210,00", slug: "moletom-premium", image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=600&q=80" },
    { id: 18, name: "Pantalona Seda", category: "Roupas", price: "R$ 390,00", slug: "pantalona-seda", image: "https://images.unsplash.com/photo-1509551388413-e18d0ac0f01a?auto=format&fit=crop&w=600&q=80" },
    { id: 19, name: "Colete de Trico", category: "Roupas", price: "R$ 130,00", slug: "colete-de-trico", image: "https://images.unsplash.com/photo-1610660246444-defe1ad09507?auto=format&fit=crop&w=600&q=80" },
    { id: 20, name: "Parka Utilitária", category: "Roupas", price: "R$ 350,00", slug: "parka-utilitaria", image: "https://images.unsplash.com/photo-1544923246-77307ddce546?auto=format&fit=crop&w=600&q=80" },

    // Tênis (10 originais)
    { id: 21, name: "Tênis Air Urban", category: "Calçados", price: "R$ 499,00", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80" },
    { id: 22, name: "Sneaker White Lux", category: "Calçados", price: "R$ 520,00", image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=600&q=80" },
    { id: 23, name: "Runner Speed", category: "Calçados", price: "R$ 380,00", image: "https://images.unsplash.com/photo-1584735175315-9d5df23860e6?auto=format&fit=crop&w=600&q=80" },
    { id: 24, name: "Casual Canvas", category: "Calçados", price: "R$ 180,00", image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=600&q=80" },
    { id: 25, name: "High Top Retro", category: "Calçados", price: "R$ 450,00", image: "https://images.unsplash.com/photo-1512374382149-4332c6c02151?auto=format&fit=crop&w=600&q=80" },
    { id: 26, name: "Minimalist Sneaker", category: "Calçados", price: "R$ 320,00", image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=600&q=80" },
    { id: 27, name: "Tênis Knit Confort", category: "Calçados", price: "R$ 290,00", image: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=600&q=80" },
    { id: 28, name: "Classic Black", category: "Calçados", price: "R$ 250,00", image: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&w=600&q=80" },
    { id: 29, name: "Sport Elite", category: "Calçados", price: "R$ 600,00", image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=600&q=80" },
    { id: 30, name: "Tênis Street Style", category: "Calçados", price: "R$ 410,00", image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=600&q=80" },

    // Óculos de Sol (3 originais)
    { id: 31, name: "Aviador Noir", category: "Acessórios", price: "R$ 220,00", image: "https://images.unsplash.com/photo-1511499767390-91f19760b0ac?auto=format&fit=crop&w=600&q=80" },
    { id: 32, name: "Retro Gold", category: "Acessórios", price: "R$ 190,00", image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=600&q=80" },
    { id: 33, name: "Modern Square", category: "Acessórios", price: "R$ 250,00", image: "https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&w=600&q=80" },

    // Perfumes (4 originais)
    { id: 34, name: "Maison Intense", category: "Perfumes", price: "R$ 480,00", image: "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=600&q=80" },
    { id: 35, name: "Floral Bloom", category: "Perfumes", price: "R$ 350,00", image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=600&q=80" },
    { id: 36, name: "Oud Musk", category: "Perfumes", price: "R$ 550,00", image: "https://images.unsplash.com/photo-1616948055600-8f940d45c3e2?auto=format&fit=crop&w=600&q=80" },
    { id: 37, name: "Ocean Breeze", category: "Perfumes", price: "R$ 310,00", image: "https://images.unsplash.com/photo-1615484477778-ca3b77940c25?auto=format&fit=crop&w=600&q=80" },

    // ── NOVOS 20 PRODUTOS ──────────────────────────────────────────────────────
    // Roupas novas (10)
    { id: 38, name: "Camisa Roxa", category: "Roupas", price: "R$ 175,00", slug: "camisa-roxa", image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=600&q=80" },
    { id: 39, name: "Vestido Floral", category: "Roupas", price: "R$ 265,00", slug: "vestido-floral", image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=600&q=80" },
    { id: 40, name: "Jaqueta Jeans", category: "Roupas", price: "R$ 320,00", slug: "jaqueta-jeans", image: "https://images.unsplash.com/photo-1523205771623-e0faa4d2813d?auto=format&fit=crop&w=600&q=80" },
    { id: 41, name: "Camiseta Branca", category: "Roupas", price: "R$ 89,90", slug: "camiseta-branca", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=600&q=80" },
    { id: 42, name: "Vestido Vermelho", category: "Roupas", price: "R$ 340,00", slug: "vestido-vermelho", image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=600&q=80" },
    { id: 43, name: "Calça Cargo", category: "Roupas", price: "R$ 199,00", slug: "calca-cargo", image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=600&q=80" },
    { id: 44, name: "Blusa Cropped", category: "Roupas", price: "R$ 95,00", slug: "blusa-cropped", image: "https://images.unsplash.com/photo-1562157873-818bc0726f68?auto=format&fit=crop&w=600&q=80" },
    { id: 45, name: "Terno Slim", category: "Roupas", price: "R$ 890,00", slug: "terno-slim", image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=600&q=80" },
    { id: 46, name: "Kimono Estampado", category: "Roupas", price: "R$ 230,00", slug: "kimono-estampado", image: "https://images.unsplash.com/photo-1617922001439-4a2e6562f328?auto=format&fit=crop&w=600&q=80" },
    { id: 47, name: "Polo Premium", category: "Roupas", price: "R$ 155,00", slug: "polo-premium", image: "https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?auto=format&fit=crop&w=600&q=80" },

    // Calçados novos (5)
    { id: 48, name: "Oxford Clássico", category: "Calçados", price: "R$ 480,00", image: "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&w=600&q=80" },
    { id: 49, name: "Sandália Dourada", category: "Calçados", price: "R$ 220,00", image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=600&q=80" },
    { id: 50, name: "Bota Chelsea", category: "Calçados", price: "R$ 560,00", image: "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?auto=format&fit=crop&w=600&q=80" },
    { id: 51, name: "Slip-On Veludo", category: "Calçados", price: "R$ 270,00", image: "https://images.unsplash.com/photo-1603808033192-082d6919d3e1?auto=format&fit=crop&w=600&q=80" },
    { id: 52, name: "Tênis Chunky", category: "Calçados", price: "R$ 440,00", image: "https://images.unsplash.com/photo-1597045566677-8cf032ed6634?auto=format&fit=crop&w=600&q=80" },

    // Acessórios novos (3)
    { id: 53, name: "Relógio Minimalista", category: "Acessórios", price: "R$ 680,00", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80" },
    { id: 54, name: "Bolsa Couro", category: "Acessórios", price: "R$ 520,00", image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=600&q=80" },
    { id: 55, name: "Cinto Trançado", category: "Acessórios", price: "R$ 140,00", image: "https://images.unsplash.com/photo-1624222247344-550fb60583dc?auto=format&fit=crop&w=600&q=80" },

    // Perfumes novos (2)
    { id: 56, name: "Noir Absolu", category: "Perfumes", price: "R$ 620,00", image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=600&q=80" },
    { id: 57, name: "Rose de Minuit", category: "Perfumes", price: "R$ 430,00", image: "https://images.unsplash.com/photo-1585386959984-a4155224a1ad?auto=format&fit=crop&w=600&q=80" }
];

const productGrid = document.getElementById("product-grid");
const searchInput = document.getElementById("search-input");
const countDisplay = document.getElementById("product-count");

function getProductLink(product) {
    // Clothing items with a slug get their own dedicated page
    if (product.category === "Roupas" && product.slug) {
        return `produto-${product.slug}.html`;
    }
    return `product.html?id=${product.id}`;
}

function renderProducts(filteredProducts) {
    if (!productGrid) return;
    productGrid.innerHTML = "";
    if (countDisplay) countDisplay.textContent = `${filteredProducts.length} itens encontrados`;

    filteredProducts.forEach(product => {
        const link = getProductLink(product);
        const card = document.createElement("div");
        card.className = "product-card";
        card.innerHTML = `
            <div class="product-card-img" onclick="window.location.href='${link}'">
                <img src="${product.image}" alt="${product.name}" onerror="this.src='https://picsum.photos/seed/${product.id}/600/600'">
            </div>
            <div class="product-info">
                <span class="product-category">${product.category}</span>
                <h3>${product.name}</h3>
                <p class="price">${product.price}</p>
                <div class="product-card-actions">
                    <button class="btn-buy" onclick="quickAddToCart(${product.id})">Comprar</button>
                    <button class="btn-details" onclick="window.location.href='${link}'">Ver Detalhes</button>
                </div>
            </div>
        `;
        productGrid.appendChild(card);
    });
}

function quickAddToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    addToCart(product, 'M');
}

if (searchInput) {
    searchInput.addEventListener("input", (e) => {
        const term = e.target.value.toLowerCase();
        const filtered = products.filter(p =>
            p.name.toLowerCase().includes(term) ||
            p.category.toLowerCase().includes(term)
        );
        renderProducts(filtered);
    });
}

document.addEventListener('DOMContentLoaded', () => {
    renderProducts(products);
});
