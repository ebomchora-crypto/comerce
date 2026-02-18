# Script to generate individual product pages for all clothing items
# Run from the E-Commerce directory

$products = @(
    @{ slug="vestido-elegance";      name="Vestido Elegance";      price="R$ 299,90"; image="https://images.unsplash.com/photo-1539109136881-3be061099148?auto=format&fit=crop&w=800&q=80"; desc="Um vestido elegante e atemporal, perfeito para ocasiões especiais. Confeccionado com tecido premium de alta qualidade." },
    @{ slug="conjunto-urban";        name="Conjunto Urban";        price="R$ 189,90"; image="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80"; desc="Conjunto moderno e versátil para o dia a dia urbano. Combina estilo e conforto em uma peça única." },
    @{ slug="blazer-soft-touch";     name="Blazer Soft Touch";     price="R$ 450,00"; image="https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=80"; desc="Blazer de toque suave com caimento impecável. Ideal para ambientes profissionais e eventos formais." },
    @{ slug="calca-tailored";        name="Calça Tailored";        price="R$ 259,00"; image="https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=800&q=80"; desc="Calça de alfaiataria com corte preciso e tecido de alta qualidade. Elegância e conforto em cada detalhe." },
    @{ slug="casaco-winter-lux";     name="Casaco Winter Lux";     price="R$ 580,00"; image="https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=800&q=80"; desc="Casaco luxuoso para os dias frios. Mantém o calor sem abrir mão do estilo." },
    @{ slug="top-satin";             name="Top Satin";             price="R$ 120,00"; image="https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=800&q=80"; desc="Top de cetim com acabamento sofisticado. Perfeito para looks noturnos e eventos especiais." },
    @{ slug="saia-midi-plissada";    name="Saia Midi Plissada";    price="R$ 195,00"; image="https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=800&q=80"; desc="Saia midi plissada com movimento elegante. Uma peça versátil que combina com diversas ocasiões." },
    @{ slug="camisa-linho-pura";     name="Camisa Linho Pura";     price="R$ 220,00"; image="https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80"; desc="Camisa de linho puro com textura natural e respirabilidade excepcional. Ideal para o verão." },
    @{ slug="jaqueta-couro-vegan";   name="Jaqueta Couro Vegan";   price="R$ 499,00"; image="https://images.unsplash.com/photo-1551028711-031e9f13d330?auto=format&fit=crop&w=800&q=80"; desc="Jaqueta de couro vegano de alta qualidade. Estilo e consciência ambiental em uma peça única." },
    @{ slug="sueter-cashmere";       name="Suéter Cashmere";       price="R$ 380,00"; image="https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=800&q=80"; desc="Suéter de cashmere com toque incrivelmente macio. Luxo e conforto para os dias mais frios." },
    @{ slug="vestido-noite-estrela"; name="Vestido Noite Estrela"; price="R$ 620,00"; image="https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=80"; desc="Vestido de festa com detalhes brilhantes. Perfeito para noites especiais e eventos de gala." },
    @{ slug="macacao-minimalista";   name="Macacão Minimalista";   price="R$ 340,00"; image="https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=800&q=80"; desc="Macacão de design minimalista e elegante. Uma peça que faz toda a diferença no look." },
    @{ slug="cardiga-oversize";      name="Cardigã Oversize";      price="R$ 160,00"; image="https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=800&q=80"; desc="Cardigã oversized para um look relaxado e estiloso. Conforto máximo sem abrir mão do estilo." },
    @{ slug="shorts-alfaiataria";    name="Shorts Alfaiataria";    price="R$ 145,00"; image="https://images.unsplash.com/photo-1591195853828-11db59a44f6b?auto=format&fit=crop&w=800&q=80"; desc="Shorts de alfaiataria com corte elegante. Ideal para looks casuais e semi-formais." },
    @{ slug="blusa-gola-alta";       name="Blusa Gola Alta";       price="R$ 110,00"; image="https://images.unsplash.com/photo-1551799517-eb8f03cb5e6a?auto=format&fit=crop&w=800&q=80"; desc="Blusa de gola alta com tecido de qualidade superior. Clássica e versátil para todas as estações." },
    @{ slug="trench-coat-classico";  name="Trench Coat Clássico";  price="R$ 720,00"; image="https://images.unsplash.com/photo-1580654712603-fe4abc02f37c?auto=format&fit=crop&w=800&q=80"; desc="Trench coat clássico com corte impecável. Um investimento atemporal para o seu guarda-roupa." },
    @{ slug="moletom-premium";       name="Moletom Premium";       price="R$ 210,00"; image="https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=800&q=80"; desc="Moletom premium com tecido macio e durável. Conforto e estilo para o dia a dia." },
    @{ slug="pantalona-seda";        name="Pantalona Seda";        price="R$ 390,00"; image="https://images.unsplash.com/photo-1509551388413-e18d0ac0f01a?auto=format&fit=crop&w=800&q=80"; desc="Pantalona de seda com caimento fluido e elegante. Sofisticação para qualquer ocasião." },
    @{ slug="colete-de-trico";       name="Colete de Trico";       price="R$ 130,00"; image="https://images.unsplash.com/photo-1610660246444-defe1ad09507?auto=format&fit=crop&w=800&q=80"; desc="Colete de tricô artesanal com textura única. Peça versátil para looks modernos." },
    @{ slug="parka-utilitaria";      name="Parka Utilitária";      price="R$ 350,00"; image="https://images.unsplash.com/photo-1544923246-77307ddce546?auto=format&fit=crop&w=800&q=80"; desc="Parka utilitária com múltiplos bolsos e design funcional. Estilo e praticidade juntos." },
    @{ slug="camisa-roxa";           name="Camisa Roxa";           price="R$ 175,00"; image="https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=800&q=80"; desc="Camisa roxa com corte moderno e tecido premium. Uma peça que destaca qualquer look." },
    @{ slug="vestido-floral";        name="Vestido Floral";        price="R$ 265,00"; image="https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=800&q=80"; desc="Vestido floral leve e feminino. Perfeito para dias ensolarados e ocasiões casuais." },
    @{ slug="jaqueta-jeans";         name="Jaqueta Jeans";         price="R$ 320,00"; image="https://images.unsplash.com/photo-1523205771623-e0faa4d2813d?auto=format&fit=crop&w=800&q=80"; desc="Jaqueta jeans clássica com lavagem especial. Um must-have para qualquer guarda-roupa." },
    @{ slug="camiseta-branca";       name="Camiseta Branca";       price="R$ 89,90";  image="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80"; desc="Camiseta branca básica de algodão premium. A base perfeita para qualquer look." },
    @{ slug="vestido-vermelho";      name="Vestido Vermelho";      price="R$ 340,00"; image="https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=800&q=80"; desc="Vestido vermelho impactante para ocasiões especiais. Elegância e ousadia em uma peça." },
    @{ slug="calca-cargo";           name="Calça Cargo";           price="R$ 199,00"; image="https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=800&q=80"; desc="Calça cargo moderna com múltiplos bolsos. Estilo urbano e funcionalidade no mesmo look." },
    @{ slug="blusa-cropped";         name="Blusa Cropped";         price="R$ 95,00";  image="https://images.unsplash.com/photo-1562157873-818bc0726f68?auto=format&fit=crop&w=800&q=80"; desc="Blusa cropped com design contemporâneo. Ideal para looks modernos e despojados." },
    @{ slug="terno-slim";            name="Terno Slim";            price="R$ 890,00"; image="https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80"; desc="Terno slim de alta alfaiataria. Elegância e precisão para os momentos mais importantes." },
    @{ slug="kimono-estampado";      name="Kimono Estampado";      price="R$ 230,00"; image="https://images.unsplash.com/photo-1617922001439-4a2e6562f328?auto=format&fit=crop&w=800&q=80"; desc="Kimono estampado com inspiração oriental. Uma peça única que transforma qualquer look." },
    @{ slug="polo-premium";          name="Polo Premium";          price="R$ 155,00"; image="https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?auto=format&fit=crop&w=800&q=80"; desc="Polo premium com tecido piquet de alta qualidade. Clássica e elegante para o dia a dia." }
)

$template = @'
<!DOCTYPE html>
<html lang="pt-br">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>PRODUCT_NAME | MaisonStore</title>
    <link rel="stylesheet" href="style.css">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet">
</head>
<body>
    <div class="navbar">
        <div class="header-inner-content">
            <h1 class="logo" onclick="window.location.href='index.html'" style="cursor:pointer">Maison<span class="store">Store</span></h1>
            <nav>
                <ul>
                    <li onclick="window.location.href='index.html'">Home</li>
                    <li onclick="window.location.href='catalog.html'">Catálogo</li>
                    <li onclick="window.location.href='catalog.html'">Roupas</li>
                    <li onclick="window.location.href='catalog.html'">Calçados</li>
                </ul>
            </nav>
            <div class="nav-icons">
                <button class="nav-icon-btn" title="Carrinho">🛒 <span class="cart-count">0</span></button>
                <button class="nav-icon-btn" title="Menu">☰</button>
            </div>
        </div>
    </div>

    <div id="menu-overlay" class="side-menu-overlay"></div>
    <div id="side-menu" class="side-menu"></div>

    <main class="header-inner-content">
        <p style="padding:30px 0 0; font-size:0.8rem; color:#aaa;">
            <a href="index.html" style="color:inherit; text-decoration:none;">Home</a> /
            <a href="catalog.html" style="color:inherit; text-decoration:none;">Catálogo</a> /
            PRODUCT_NAME
        </p>

        <div class="product-details">
            <div class="product-details-img">
                <img src="PRODUCT_IMAGE" alt="PRODUCT_NAME" onerror="this.src='https://picsum.photos/seed/PRODUCT_SLUG/800/900'">
            </div>
            <div class="product-details-info">
                <p style="color:var(--primary-color); text-transform:uppercase; letter-spacing:2px; font-size:0.75rem; margin-bottom:0.8rem;">Roupas</p>
                <h1>PRODUCT_NAME</h1>
                <p class="price" style="font-size:2rem; margin:1.2rem 0 2rem;">PRODUCT_PRICE</p>

                <p style="color:#555; line-height:1.8; margin-bottom:2rem;">PRODUCT_DESC</p>

                <p style="font-size:0.8rem; font-weight:700; text-transform:uppercase; letter-spacing:1px; margin-bottom:1rem;">Escolha o Tamanho</p>
                <div class="size-picker" id="size-picker">
                    <div class="size-btn" data-size="P">P</div>
                    <div class="size-btn" data-size="M">M</div>
                    <div class="size-btn" data-size="G">G</div>
                </div>

                <button id="add-to-cart-btn" class="btn-primary" style="width:100%; margin-top:2.5rem; padding:1.2rem;">
                    Adicionar ao Carrinho
                </button>

                <div style="margin-top:2rem; padding:1.5rem; background:var(--light-color); font-size:0.85rem; color:#666; line-height:1.8;">
                    ✓ Frete grátis acima de R$ 299<br>
                    ✓ Troca gratuita em até 30 dias<br>
                    ✓ Pagamento em até 12x sem juros
                </div>
            </div>
        </div>

        <section class="reviews-section">
            <h2 style="font-size:1.4rem; font-weight:700; margin-bottom:2rem; text-transform:uppercase; letter-spacing:1px;">Avaliações</h2>
            <div class="review-card">
                <p><strong>⭐⭐⭐⭐⭐ Maria Silva</strong></p>
                <p style="color:#666; font-size:0.9rem; margin-top:0.5rem;">"Qualidade impecável, o caimento ficou perfeito. Recomendo muito!"</p>
            </div>
            <div class="review-card">
                <p><strong>⭐⭐⭐⭐ João Pedro</strong></p>
                <p style="color:#666; font-size:0.9rem; margin-top:0.5rem;">"Entrega rápida e produto muito bem embalado. A cor é exatamente como na foto."</p>
            </div>
            <div class="review-card">
                <p><strong>⭐⭐⭐⭐⭐ Ana Luiza</strong></p>
                <p style="color:#666; font-size:0.9rem; margin-top:0.5rem;">"Comprei o tamanho M e ficou perfeito. Material de altíssima qualidade!"</p>
            </div>
        </section>
    </main>

    <footer style="padding:60px 0; text-align:center; background:var(--dark-color); color:var(--white); margin-top:100px;">
        <p style="font-size:0.8rem; letter-spacing:1px; opacity:0.8;">&copy; 2026 MAISONSTORE. ELEGÂNCIA E IDENTIDADE.</p>
    </footer>

    <script src="utils.js"></script>
    <script>
        // Size picker
        let selectedSize = null;
        document.querySelectorAll('.size-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('selected'));
                btn.classList.add('selected');
                selectedSize = btn.dataset.size;
            });
        });

        // Add to cart
        document.getElementById('add-to-cart-btn').addEventListener('click', () => {
            if (!selectedSize) {
                showToast('Por favor, selecione um tamanho!');
                return;
            }
            const product = {
                id: 'PRODUCT_SLUG',
                name: 'PRODUCT_NAME',
                price: 'PRODUCT_PRICE',
                image: 'PRODUCT_IMAGE',
                category: 'Roupas'
            };
            addToCart(product, selectedSize);
        });
    </script>
</body>
</html>
'@

foreach ($p in $products) {
    $html = $template `
        -replace 'PRODUCT_NAME', $p.name `
        -replace 'PRODUCT_PRICE', $p.price `
        -replace 'PRODUCT_IMAGE', $p.image `
        -replace 'PRODUCT_DESC', $p.desc `
        -replace 'PRODUCT_SLUG', $p.slug

    $filename = "produto-$($p.slug).html"
    $html | Out-File -FilePath $filename -Encoding UTF8
    Write-Host "Created: $filename"
}

Write-Host "`nDone! Created $($products.Count) product pages."
