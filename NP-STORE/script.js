
/* =========================================
   NP STORE — PRODUTOS
========================================= */

const products = [
  { id: 1, name: "New Fresh Gel Ocean", price: 15, image: "./newfresh-ocean.png", category: "Aromatizantes" },
  { id: 2, name: "New Fresh Gel Lavanda", price: 15, image: "./newfresh-lavanda.png", category: "Aromatizantes" },
  { id: 3, name: "New Fresh Gel Citrus", price: 15, image: "./newfresh-citrus.png", category: "Aromatizantes" },
  { id: 4, name: "New Fresh Gel Carro Novo", price: 15, image: "./newfresh-carro-novo.png", category: "Aromatizantes" },

  { id: 5, name: "Pano de Microfibra Luxcar", price: 24.90, image: "./pano-microfibra.png", category: "Acessórios para limpeza" },
  { id: 6, name: "Luva de Microfibra Luxcar", price: 19.90, image: "./luva-microfibra.png", category: "Acessórios para limpeza" },
  { id: 7, name: "Esponja de Microfibra Luxcar", price: 24.90, image: "./esponja-microfibra.png", category: "Acessórios para limpeza" },
  { id: 8, name: "Toalha PVA Luxcar", price: 39.90, image: "./toalha-pva.png", category: "Acessórios para limpeza" },
  { id: 9, name: "Aplicador de Microfibra Luxcar", price: 24.90, image: "./aplicador-microfibra.png", category: "Acessórios para limpeza" },

  { id: 12, name: "Kit Vai Lavar Luxcar 4 em 1", price: 49.90, image: "./kit-vai-lavar.png", category: "Limpeza automotiva" },
  { id: 13, name: "Pulverizador Snow Foam Luxcar 2L", price: 109.90, image: "./snow-foam.png", category: "Limpeza automotiva" },

  { id: 10, name: "Caneta Tira-Riscos Retok Preta", price: 26.49, image: "./caneta-retok.png", category: "Cuidados automotivos" },
  { id: 11, name: "Aspirador de Pó Automotivo Luxcar", price: 89.90, image: "./aspirador-automotivo.png", category: "Cuidados automotivos" },
  { id: 14, name: "Farol Novo Luxcar 50ml", price: 44.90, image: "./farol-novo.png", category: "Cuidados automotivos" },

  { id: 15, name: "Capa Petcar Luxcar", price: 89.90, image: "./capa-petcar.png", category: "Acessórios" }
];

const categories = [
  "Aromatizantes",
  "Acessórios para limpeza",
  "Limpeza automotiva",
  "Cuidados automotivos",
  "Acessórios"
];

/* =========================================
   ESTADO DO CARRINHO
========================================= */

let cart = [];

try {
  cart = JSON.parse(localStorage.getItem("npstore-cart")) || [];
  if (!Array.isArray(cart)) cart = [];
} catch {
  cart = [];
}

function saveCart() {
  localStorage.setItem("npstore-cart", JSON.stringify(cart));
}

function formatPrice(value) {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

/* =========================================
   EXIBIR PRODUTOS
========================================= */

function renderProducts() {
  const container = document.getElementById("products-grid");
  if (!container) return;

  container.innerHTML = "";

  categories.forEach(category => {
    const categoryProducts = products.filter(
      product => product.category === category
    );

    if (!categoryProducts.length) return;

    const section = document.createElement("section");
    section.className = "product-category";

    const title = document.createElement("h2");
    title.className = "category-title";
    title.textContent = category;

    const grid = document.createElement("div");
    grid.className = "products-category-grid";

    categoryProducts.forEach(product => {
      const card = document.createElement("article");
      card.className = "product-card";

      card.innerHTML = `
        <img src="${product.image}" alt="${product.name}" loading="lazy">

        <div class="product-info">
          <h3>${product.name}</h3>
          <p class="product-price">${formatPrice(product.price)}</p>

          <button
            class="add-to-cart"
            data-id="${product.id}"
            type="button"
          >
            Adicionar ao carrinho
          </button>
        </div>
      `;

      grid.appendChild(card);
    });

    section.appendChild(title);
    section.appendChild(grid);
    container.appendChild(section);
  });
}

/* =========================================
   ADICIONAR AO CARRINHO
========================================= */

function addToCart(id) {
  const product = products.find(item => item.id === Number(id));
  if (!product) return;

  const existing = cart.find(item => item.id === product.id);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({
      id: product.id,
      quantity: 1
    });
  }

  saveCart();
  updateCart();

  alert(product.name + " foi adicionado ao carrinho!");
}

/* =========================================
   ALTERAR QUANTIDADE
========================================= */

function changeQuantity(id, amount) {
  const item = cart.find(product => product.id === Number(id));
  if (!item) return;

  item.quantity += amount;

  if (item.quantity <= 0) {
    cart = cart.filter(product => product.id !== Number(id));
  }

  saveCart();
  updateCart();
}

/* =========================================
   REMOVER PRODUTO
========================================= */

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== Number(id));

  saveCart();
  updateCart();
}

/* =========================================
   ATUALIZAR CONTADOR E RESUMOS
========================================= */

function getCartDetails() {
  return cart
    .map(item => {
      const product = products.find(p => p.id === item.id);
      if (!product) return null;

      return {
        ...product,
        quantity: item.quantity,
        subtotal: product.price * item.quantity
      };
    })
    .filter(Boolean);
}

function getCartTotal() {
  return getCartDetails().reduce(
    (total, item) => total + item.subtotal,
    0
  );
}

function updateCart() {
  const details = getCartDetails();

  const count = details.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const cartCount = document.getElementById("cart-count");
  if (cartCount) cartCount.textContent = count;

  const cartItems = document.getElementById("cart-items");

  if (cartItems) {
    if (details.length === 0) {
      cartItems.innerHTML = `
        <div class="empty-cart">
          <h2>Seu carrinho está vazio</h2>
          <p>Adicione alguns produtos para continuar.</p>
          <button class="primary-button" onclick="showPage('inicio')">
            Explorar produtos
          </button>
        </div>
      `;
    } else {
      cartItems.innerHTML = details.map(item => `
        <div class="cart-item">
          <img src="${item.image}" alt="${item.name}">

          <div class="cart-item-info">
            <h3>${item.name}</h3>
            <p>${formatPrice(item.price)}</p>

            <div class="quantity-controls">
              <button onclick="changeQuantity(${item.id}, -1)" type="button">−</button>
              <span>${item.quantity}</span>
              <button onclick="changeQuantity(${item.id}, 1)" type="button">+</button>
            </div>
          </div>

          <div class="cart-item-actions">
            <strong>${formatPrice(item.subtotal)}</strong>
            <button class="remove-button" onclick="removeFromCart(${item.id})" type="button">
              Remover
            </button>
          </div>
        </div>
      `).join("");
    }
  }

  const total = formatPrice(getCartTotal());

  const subtotal = document.getElementById("cart-subtotal");
  const cartTotal = document.getElementById("cart-total");

  if (subtotal) subtotal.textContent = total;
  if (cartTotal) cartTotal.textContent = total;

  renderOrderSummary("delivery-summary", "delivery-total");
  renderOrderSummary("payment-summary", "payment-total");
}

/* =========================================
   RESUMO DO PEDIDO
========================================= */

function renderOrderSummary(containerId, totalId) {
  const container = document.getElementById(containerId);
  const totalElement = document.getElementById(totalId);

  if (!container) return;

  const details = getCartDetails();

  if (!details.length) {
    container.innerHTML = "<p>Seu pedido está vazio.</p>";
  } else {
    container.innerHTML = details.map(item => `
      <div class="summary-line">
        <span>${item.name} x${item.quantity}</span>
        <strong>${formatPrice(item.subtotal)}</strong>
      </div>
    `).join("");
  }

  if (totalElement) {
    totalElement.textContent = formatPrice(getCartTotal());
  }
}

/* =========================================
   NAVEGAÇÃO ENTRE ABAS
========================================= */

function showPage(page) {
  const pages = document.querySelectorAll(".page");

  pages.forEach(section => {
    section.classList.remove("active");
  });

  const selectedPage = document.getElementById("page-" + page);

  if (!selectedPage) return;

  selectedPage.classList.add("active");

  document.querySelectorAll(".nav-link").forEach(button => {
    button.classList.remove("active");
  });

  const navButton = document.getElementById("nav-" + page);
  if (navButton) navButton.classList.add("active");

  updateCart();

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

/* =========================================
   BUSCAR CEP
========================================= */

async function searchCEP() {
  const cepInput = document.getElementById("cep");
  const cep = cepInput.value.replace(/\D/g, "");

  if (cep.length !== 8) {
    alert("Digite um CEP válido com 8 números.");
    return;
  }

  try {
    const response = await fetch(
      `https://viacep.com.br/ws/${cep}/json/`
    );

    const data = await response.json();

    if (data.erro) {
      alert("CEP não encontrado.");
      return;
    }

    document.getElementById("street").value = data.logradouro || "";
    document.getElementById("neighborhood").value = data.bairro || "";
    document.getElementById("city").value = data.localidade || "";
    document.getElementById("state").value = data.uf || "";

  } catch (error) {
    alert("Não foi possível consultar o CEP. Tente novamente.");
  }
}

/* =========================================
   FORMULÁRIO DE ENTREGA
========================================= */

const deliveryForm = document.getElementById("delivery-form");

if (deliveryForm) {
  deliveryForm.addEventListener("submit", function(event) {
    event.preventDefault();

    if (cart.length === 0) {
      alert("Adicione produtos ao carrinho antes de continuar.");
      showPage("inicio");
      return;
    }

    const state = document.getElementById("state").value
      .trim()
      .toUpperCase();

    const city = document.getElementById("city").value
      .trim()
      .toLowerCase();

    if (state !== "SP" || city !== "são paulo" && city !== "sao paulo") {
      alert("No momento, entregamos somente na cidade de São Paulo/SP.");
      return;
    }

    renderOrderSummary("payment-summary", "payment-total");
    showPage("pagamento");
  });
}

/* =========================================
   EVENTO DOS BOTÕES DOS PRODUTOS
========================================= */

document.addEventListener("click", function(event) {
  const button = event.target.closest(".add-to-cart");

  if (!button) return;

  addToCart(button.dataset.id);
});

/* =========================================
   INICIALIZAÇÃO
========================================= */

renderProducts();
updateCart();
