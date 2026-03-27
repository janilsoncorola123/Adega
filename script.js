const products = [
    {
        id: 1,
        name: "Whisky Royal Salute 21 Anos",
        category: "whisky",
        price: 899.90,
        originalPrice: 1099.90,
        badge: "Mais Vendido",
        section: "bebidas",
        icon: "fa-glass-whiskey",
        image: "https://i.ibb.co/cSznd6hV/Whisky-Royal-Salute.png"
    },
    {
        id: 2,
        name: "Whisky Jack Daniel's Single Barrel",
        category: "whisky",
        price: 199.00,
        originalPrice: 359.90,
        badge: "Oferta",
        section: "bebidas",
        icon: "fa-glass-whiskey",
        image: "https://i.ibb.co/zHf5gYPs/Whisky-Jack-Daniels-1l.png"
    },
    {
        id: 3,
        name: "Whisky Macallan 12 Anos",
        category: "whisky",
        price: 799.00,
        originalPrice: 999.90,
        badge: "Oferta",
        section: "bebidas",
        icon: "fa-glass-whiskey",
        image: "https://i.ibb.co/6c3dCvsX/Whisky-Macallan-12-anos.png"
    },
    {
        id: 4,
        name: "Ciroc Red Berry 750ml",
        category: "vodkas",
        price: 289.90,
        originalPrice: 349.90,
        badge: null,
        section: "bebidas",
        icon: "fa-wine-glass",
        image: "https://i.ibb.co/CpChGCM8/C-roc-Red-Berry-750ml.png"
    },
    {
        id: 5,
        name: "Essência Onix 10 Unidades",
        category: "essencias",
        price: 59.90,
        section: "tabacaria",
        icon: "fa-smog",
        image: "https://i.ibb.co/hh64tHh/10-Essencia-onix.png"
    },
    {
        id: 6,
        name: "Essência Ziggy 10 Unidades",
        category: "essencias",
        price: 69.90,
        originalPrice: 79.90,
        section: "tabacaria",
        icon: "fa-smog",
        image: "https://i.ibb.co/S7vCBPCR/10-essencia-ziggy.png"
    },
    {
        id: 7,
        name: "Carvão Fumax 1kg",
        category: "carvão",
        price: 39.90,
        section: "tabacaria",
        icon: "fa-fire",
        image: "https://i.ibb.co/4nsVDw50/Carv-o-Fumax-1kg.png"
    },
    {
        id: 8,
        name: "Carvão Zomo 1kg",
        category: "carvão",
        price: 34.90,
        section: "tabacaria",
        icon: "fa-fire",
        image: "https://i.ibb.co/FkqhZwpT/Carv-o-zomo-1kg.png"
    },
    {
        id: 9,
        name: "Papel Alumínio 50 Unidades",
        category: "acessórios",
        price: 29.90,
        section: "tabacaria",
        icon: "fa-layer-group",
        image: "https://i.ibb.co/v4KnqMGS/Papel-aluminio-50un.png"
    },
    {
        id: 10,
        name: "Amstel 6 Unidades 330ml",
        category: "cervejas",
        price: 35.90,
        section: "bebidas",
        icon: "fa-beer",
        image: "https://i.ibb.co/TxdxHw5Y/Amstel-6uni-330ml.png"
    },
    {
        id: 11,
        name: "Heineken 6 Unidades 330ml",
        category: "cervejas",
        price: 44.90,
        section: "bebidas",
        icon: "fa-beer",
        image: "https://i.ibb.co/GQ66J2Dj/Heineken-6unidades-330ml.png"
    },
    {
        id: 12,
        name: "Budweiser 6 Unidades 330ml",
        category: "cervejas",
        price: 42.90,
        section: "bebidas",
        icon: "fa-beer",
        image: "https://i.ibb.co/YBYkH2JV/Budweiser-6un-330ml.png"
    },
    {
        id: 13,
        name: "Imperio 6 Unidades 473ml",
        category: "cervejas",
        price: 39.90,
        section: "bebidas",
        icon: "fa-beer",
        image: "https://i.ibb.co/8LbcYV8Y/Imperio-6-uni-473ml.png"
    },
    {
        id: 14,
        name: "Barril Chop Heineken 5L",
        category: "cervejas",
        price: 99.00,
        originalPrice: 198.00,
        badge: "Oferta",
        section: "bebidas",
        icon: "fa-beer",
        image: "https://i.ibb.co/v6rFhnhQ/Barril-Heineken-5l.png"
    },
    {
        id: 15,
        name: "Whisky Buchanan's 12 Anos 1L",
        category: "whisky",
        price: 210.00,
        section: "bebidas",
        icon: "fa-glass-whiskey",
        image: "https://i.ibb.co/LzmgD8ZJ/Whisky-Buchanan-s-12-anos-1l.png"
    },
    {
        id: 16,
        name: "Whisky Johnnie Walker Gold Label 750ml",
        category: "whisky",
        price: 190.00,
        section: "bebidas",
        icon: "fa-glass-whiskey",
        image: "https://i.ibb.co/DPqkkB63/Whisky-Johnnie-Walker-Gold-Label-750ml.png"
    },
    {
        id: 17,
        name: "Whisky Johnnie Walker Red Label 1L",
        category: "whisky",
        price: 89.00,
        section: "bebidas",
        icon: "fa-glass-whiskey",
        image: "https://i.ibb.co/svX4yzS9/Whisky-Johnnie-Walker-Red-Label-1l.png"
    },
    {
        id: 18,
        name: "Combo Buchanan's 12 Anos",
        category: "combos",
        price: 279.00,
        originalPrice: 359.90,
        badge: "Novo",
        section: "combos",
        icon: "fa-gift",
        image: "https://i.ibb.co/vxkT8MrT/Combo-Buchanans.png"
    },
    {
        id: 19,
        name: "Combo Ciroc Red Berry",
        category: "combos",
        price: 269.00,
        originalPrice: 359.90,
        badge: "Oferta",
        section: "combos",
        icon: "fa-gift",
        image: "https://i.ibb.co/7dKj4CDm/Combo-Ciroc-Red-berry.png"
    },
    {
        id: 20,
        name: "Combo Gold Label",
        category: "combos",
        price: 269.00,
        originalPrice: 799.90,
        badge: "Premium",
        section: "combos",
        icon: "fa-gift",
        image: "https://i.ibb.co/ttCVcfW/Combo-gold-label.png"
    },
    {
        id: 21,
        name: "Combo Red Label",
        category: "combos",
        price: 110.00,
        originalPrice: 249.90,
        badge: "Combo",
        section: "combos",
        icon: "fa-gift",
        image: "https://i.ibb.co/rRhzFD9t/Combo-red-label.png"
    },
    {
        id: 22,
        name: "Combo Whisky Jack Daniel's 1L",
        category: "combos",
        price: 150.00,
        originalPrice: 299.90,
        badge: "Oferta",
        stock: "poucas",
        section: "combos",
        icon: "fa-glass-whiskey",
        image: "https://i.ibb.co/C3kpCc6g/Combo-Whisky-Jack-Daniels-1l.png"
    },
    {
        id: 23,
        name: "Combo Gin Beefeater 750ml",
        category: "combos",
        price: 110.00,
        originalPrice: 159.90,
        badge: "Oferta",
        stock: "esgotado",
        section: "combos",
        icon: "fa-cocktail",
        image: "https://i.ibb.co/1GTnz2Ht/Combo-Gin-Beefeater-750ml.png"
    },
    {
        id: 24,
        name: "Promoção Especial de Heineken 5L",
        category: "cervejas",
        price: 99.00,
        originalPrice: 198.00,
        badge: "Oferta",
        section: "ofertas",
        icon: "fa-beer",
        image: "https://i.ibb.co/Tx2gsKPq/Promo-o-especial-de-Heineken-5-L.png"
    }
];

let cart = JSON.parse(localStorage.getItem('cart')) || [];
let user = JSON.parse(localStorage.getItem('user')) || null;
let currentSection = 'home';

(function migrateEmails() {
    try {
        var users = JSON.parse(localStorage.getItem('users')) || [];
        var orders = JSON.parse(localStorage.getItem('orders')) || [];
        var currentUsr = JSON.parse(localStorage.getItem('user')) || null;
        
        var needsUpdate = false;
        
        users = users.map(function(u) {
            if (u.email !== u.email.trim().toLowerCase()) {
                u.email = u.email.trim().toLowerCase();
                needsUpdate = true;
            }
            return u;
        });
        
        orders = orders.map(function(o) {
            if (o.customer && o.customer.email !== o.customer.email.trim().toLowerCase()) {
                o.customer.email = o.customer.email.trim().toLowerCase();
                needsUpdate = true;
            }
            return o;
        });
        
        if (currentUsr && currentUsr.email !== currentUsr.email.trim().toLowerCase()) {
            currentUsr.email = currentUsr.email.trim().toLowerCase();
            localStorage.setItem('user', JSON.stringify(currentUsr));
            user = currentUsr;
            needsUpdate = true;
        }
        
        if (needsUpdate) {
            localStorage.setItem('users', JSON.stringify(users));
            localStorage.setItem('orders', JSON.stringify(orders));
        }
    } catch(e) {}
})();

document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('bebidasGrid')) {
        renderProducts();
    }
    if (document.getElementById('userContent')) {
        updateUserMenu();
    }
    if (document.getElementById('cartItems')) {
        updateCartUI();
    }
    setupEventListeners();
});

function renderProducts() {
    const bebidasGrid = document.getElementById('bebidasGrid');
    const tabacariaGrid = document.getElementById('tabacariaGrid');
    const combosGrid = document.getElementById('combosGrid');

    const bebidas = products.filter(p => p.section === 'bebidas').sort((a, b) => b.price - a.price).slice(0, 4);
    const tabacaria = products.filter(p => p.section === 'tabacaria');
    const combos = products.filter(p => p.section === 'combos');

    bebidasGrid.innerHTML = bebidas.map(p => createProductCard(p)).join('');
    tabacariaGrid.innerHTML = tabacaria.map(p => createProductCard(p)).join('');
    combosGrid.innerHTML = combos.map(p => createProductCard(p)).join('');
}

function createProductCard(product) {
    const badgeHTML = product.badge ? `<span class="product-badge ${product.badge === 'Combo' ? 'combo' : ''}">${product.badge}</span>` : '';
    const originalPriceHTML = product.originalPrice ? `<span class="original-price">R$ ${product.originalPrice.toFixed(2).replace('.', ',')}</span>` : '';
    const imageHTML = product.image ? `<img src="${product.image}" alt="${product.name}" style="width:100%;height:100%;object-fit:contain;padding:30px;">` : `<i class="fas ${product.icon}"></i>`;
    const isEsgotado = product.stock === 'esgotado';
    const btnDisabled = isEsgotado ? 'disabled style="background:#999;cursor:not-allowed;"' : '';
    const btnText = isEsgotado ? 'Esgotado' : 'Adicionar ao Carrinho';
    
    return `
        <div class="product-card" style="position:relative;">
            ${badgeHTML}
            ${isEsgotado ? '<span class="product-badge" style="background:#dc3545;">Esgotado</span>' : ''}
            <a href="produto.html?id=${product.id}" class="product-image" style="display:block;">
                ${imageHTML}
                <div class="product-actions" onclick="event.stopPropagation()">
                    <button class="product-action-btn" onclick="quickView(${product.id})">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="product-action-btn" onclick="addToWishlist(${product.id})">
                        <i class="fas fa-heart"></i>
                    </button>
                </div>
            </a>
            <div class="product-info">
                <div class="product-category">${product.category}</div>
                <a href="produto.html?id=${product.id}" class="product-title" style="text-decoration:none;color:inherit;">${product.name}</a>
                <div class="product-price">
                    <span class="current-price">R$ ${product.price.toFixed(2).replace('.', ',')}</span>
                    ${originalPriceHTML}
                </div>
                <button class="add-to-cart-btn" ${btnDisabled} onclick="${isEsgotado ? '' : `addToCart(${product.id})`}">
                    <i class="fas fa-shopping-cart"></i> ${btnText}
                </button>
            </div>
        </div>
    `;
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    
    if (product.stock === 'esgotado') {
        showToast('Este produto está esgotado!');
        return;
    }
    
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartUI();
    showToast(`${product.name} adicionado ao carrinho!`);
}

function updateCartUI() {
    const cartCount = document.getElementById('cartCount');
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');

    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    if (cartCount) cartCount.textContent = totalItems;
    if (cartTotal) cartTotal.textContent = `R$ ${totalPrice.toFixed(2).replace('.', ',')}`;
    
    const floatingCartCount = document.getElementById('floatingCartCount');
    const floatingCart = document.getElementById('floatingCart');
    if (floatingCartCount) {
        floatingCartCount.textContent = totalItems;
    }
    if (floatingCart) {
        floatingCart.style.display = totalItems > 0 ? 'flex' : 'none';
    }

    if (cartItems) {
        if (cart.length === 0) {
            cartItems.innerHTML = '<p class="empty-cart">Seu carrinho está vazio</p>';
        } else {
            cartItems.innerHTML = cart.map(item => `
                <div class="cart-item">
                    <div class="cart-item-image">
                        <i class="fas ${item.icon}"></i>
                    </div>
                    <div class="cart-item-details">
                        <div class="cart-item-title">${item.name}</div>
                        <div class="cart-item-price">R$ ${item.price.toFixed(2).replace('.', ',')}</div>
                        <div class="cart-item-quantity">
                            <button onclick="updateQuantity(${item.id}, -1)">-</button>
                            <span>${item.quantity}</span>
                            <button onclick="updateQuantity(${item.id}, 1)">+</button>
                        </div>
                    </div>
                    <button class="cart-item-remove" onclick="removeFromCart(${item.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            `).join('');
        }
    }
}

function updateQuantity(productId, change) {
    const item = cart.find(i => i.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            localStorage.setItem('cart', JSON.stringify(cart));
            updateCartUI();
        }
    }
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartUI();
}

function toggleCart() {
    const cartSidebar = document.getElementById('cartSidebar');
    if (cartSidebar) {
        cartSidebar.classList.toggle('active');
    }
}

function toggleSearch() {
    const searchBar = document.getElementById('searchBar');
    if (searchBar) {
        searchBar.classList.toggle('active');
    }
}

function toggleMobileMenu() {
    const nav = document.querySelector('.nav');
    if (nav) {
        nav.classList.toggle('active');
    }
}

function toggleUserMenu() {
    const userMenu = document.getElementById('userMenu');
    if (userMenu) {
        userMenu.classList.toggle('active');
    }
}

function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('active');
        closeUserMenu();
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
    }
}

function switchModal(fromModal, toModal) {
    closeModal(fromModal);
    setTimeout(() => openModal(toModal), 300);
}

function closeUserMenu() {
    const userMenu = document.getElementById('userMenu');
    if (userMenu) {
        userMenu.classList.remove('active');
    }
}

function handleLogin(event) {
    event.preventDefault();
    const email = document.getElementById('loginEmail').value.trim().toLowerCase();
    const password = document.getElementById('loginPassword').value;

    const users = JSON.parse(localStorage.getItem('users')) || [];
    const foundUser = users.find(u => u.email === email);

    if (foundUser && foundUser.password === password) {
        user = foundUser;
        localStorage.setItem('user', JSON.stringify(user));
        updateUserMenu();
        closeModal('loginModal');
        showToast(`Bem-vindo, ${user.name}!`);
        
        const redirect = localStorage.getItem('redirectAfterLogin');
        if (redirect) {
            localStorage.removeItem('redirectAfterLogin');
            window.location.href = redirect;
        }
    } else {
        showToast('E-mail ou senha incorretos');
    }
}

function handleRegister(event) {
    event.preventDefault();
    const name = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value.trim().toLowerCase();
    const phone = document.getElementById('registerPhone').value;
    const password = document.getElementById('registerPassword').value;

    const users = JSON.parse(localStorage.getItem('users')) || [];
    
    if (users.find(u => u.email === email.trim().toLowerCase())) {
        showToast('E-mail já cadastrado');
        return;
    }

    const newUser = { name, email, phone, password };
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));

    user = newUser;
    localStorage.setItem('user', JSON.stringify(user));
    updateUserMenu();
    closeModal('registerModal');
    showToast(`Conta criada com sucesso, ${name}!`);
    
    const redirect = localStorage.getItem('redirectAfterLogin');
    if (redirect) {
        localStorage.removeItem('redirectAfterLogin');
        window.location.href = redirect;
    }
}

function updateUserMenu() {
    const userContent = document.getElementById('userContent');
    const userLogged = document.getElementById('userLogged');
    const userName = document.getElementById('userName');
    const userGreeting = document.getElementById('userGreeting');
    const greetingName = document.getElementById('greetingName');

    if (user) {
        userContent.style.display = 'none';
        userLogged.style.display = 'flex';
        userName.textContent = user.name.split(' ')[0];
        if (userGreeting) {
            userGreeting.style.display = 'flex';
            greetingName.textContent = 'Olá, ' + user.name.split(' ')[0];
        }
    } else {
        userContent.style.display = 'flex';
        userLogged.style.display = 'none';
        if (userGreeting) {
            userGreeting.style.display = 'none';
        }
    }
}

function logout() {
    user = null;
    localStorage.removeItem('user');
    updateUserMenu();
    showToast('Você saiu da conta');
}

function openCheckout() {
    if (cart.length === 0) {
        showToast('Seu carrinho está vazio');
        return;
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    window.location.href = 'checkout.html';
    return;

    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const frete = subtotal > 199 ? 0 : 25;
    const total = subtotal + frete;

    document.getElementById('checkoutName').value = user.name || '';
    document.getElementById('checkoutEmail').value = user.email || '';
    document.getElementById('checkoutPhone').value = user.phone || '';
    document.getElementById('checkoutSubtotal').textContent = `R$ ${subtotal.toFixed(2).replace('.', ',')}`;
    document.getElementById('checkoutFrete').textContent = frete === 0 ? 'Grátis' : `R$ ${frete.toFixed(2).replace('.', ',')}`;
    document.getElementById('checkoutTotal').textContent = `R$ ${total.toFixed(2).replace('.', ',')}`;

    openModal('checkoutModal');
}

function fetchAddress() {
    const cep = document.getElementById('checkoutCep').value.replace(/\D/g, '');
    
    if (cep.length === 8) {
        showToast('Buscando endereço...');
        fetch('https://viacep.com.br/ws/' + cep + '/json/')
            .then(response => response.json())
            .then(data => {
                if (!data.erro) {
                    document.getElementById('checkoutCity').value = data.localidade || '';
                    document.getElementById('checkoutState').value = data.uf || 'SP';
                    document.getElementById('checkoutAddress').value = data.logradouro || '';
                    document.getElementById('checkoutDistrict').value = data.bairro || '';
                    showToast('Endereço encontrado!');
                } else {
                    showToast('CEP não encontrado');
                }
            })
            .catch(() => {
                showToast('Erro ao buscar CEP');
            });
    }
}

function handleCheckout(event) {
    event.preventDefault();

    const name = document.getElementById('checkoutName').value;
    const phone = document.getElementById('checkoutPhone').value;
    const email = document.getElementById('checkoutEmail').value;
    const cep = document.getElementById('checkoutCep').value;
    const city = document.getElementById('checkoutCity').value;
    const state = document.getElementById('checkoutState').value;
    const address = document.getElementById('checkoutAddress').value;
    const number = document.getElementById('checkoutNumber').value;
    const complement = document.getElementById('checkoutComplement').value;
    const district = document.getElementById('checkoutDistrict').value;
    const payment = document.querySelector('input[name="payment"]:checked').value;

    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const total = subtotal + (subtotal > 199 ? 0 : 25);

    const order = {
        id: Date.now(),
        date: new Date().toLocaleDateString('pt-BR'),
        customer: { name, phone, email },
        address: { cep, city, state, address, number, complement, district },
        items: cart,
        total: total,
        payment: payment,
        status: 'Pendente'
    };

    const orders = JSON.parse(localStorage.getItem('orders')) || [];
    orders.push(order);
    localStorage.setItem('orders', JSON.stringify(orders));

    cart = [];
    updateCartUI();
    closeModal('checkoutModal');
    showToast('Pedido realizado com sucesso! Entraremos em contato em breve.');
}

function filterCategory(category) {
    const sectionMap = {
        'bebidas': 'bebidas',
        'tabacaria': 'tabacaria',
        'combos': 'combos',
        'ofertas': 'bebidas'
    };

    const section = sectionMap[category];
    if (section) {
        document.getElementById(section).scrollIntoView({ behavior: 'smooth' });
    }
}

function searchProducts() {
    const query = document.getElementById('searchInput').value.toLowerCase();
    if (!query) return;

    const found = products.find(p => p.name.toLowerCase().includes(query));
    if (found) {
        document.getElementById(found.section).scrollIntoView({ behavior: 'smooth' });
        showToast(`Produto encontrado: ${found.name}`);
    } else {
        showToast('Produto não encontrado');
    }
}

function quickView(productId) {
    const product = products.find(p => p.id === productId);
    showToast(`Visualizando: ${product.name}`);
}

function addToWishlist(productId) {
    const product = products.find(p => p.id === productId);
    showToast(`${product.name} adicionado aos favoritos!`);
}

function subscribeNewsletter(event) {
    event.preventDefault();
    const email = event.target.querySelector('input').value;
    showToast(`${email} inscrito com sucesso!`);
    event.target.reset();
}

function showToast(message) {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toastMessage');
    
    if (toast && toastMessage) {
        toastMessage.textContent = message;
        toast.classList.add('active');
        
        setTimeout(() => {
            toast.classList.remove('active');
        }, 3000);
    }
}

function setupEventListeners() {
    const navLinks = document.querySelectorAll('.nav-link');
    if (navLinks.length > 0) {
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
                this.classList.add('active');
            });
        });
    }

    const modals = document.querySelectorAll('.modal');
    if (modals.length > 0) {
        modals.forEach(modal => {
            modal.addEventListener('click', function(e) {
                if (e.target === this) {
                    this.classList.remove('active');
                }
            });
        });
    }

    const cepInput = document.getElementById('checkoutCep');
    if (cepInput) {
        cepInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length > 8) value = value.slice(0, 8);
            if (value.length > 5) {
                value = value.slice(0, 5) + '-' + value.slice(5);
            }
            e.target.value = value;
        });
    }

    const phoneInputs = document.querySelectorAll('input[type="tel"]');
    if (phoneInputs.length > 0) {
        phoneInputs.forEach(input => {
            input.addEventListener('input', function(e) {
                let value = e.target.value.replace(/\D/g, '');
                if (value.length > 11) value = value.slice(0, 11);
                if (value.length >= 2) {
                    value = '(' + value.slice(0, 2) + ') ' + value.slice(2);
                }
                if (value.length >= 10) {
                    value = value.slice(0, 10) + '-' + value.slice(10);
                }
                e.target.value = value;
            });
        });
    }
}

window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    if (header && header.classList.contains('header')) {
        if (window.scrollY > 50) {
            header.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.2)';
        } else {
            header.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.1)';
        }
    }
});