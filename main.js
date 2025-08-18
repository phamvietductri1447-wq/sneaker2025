// ========= Ứng dụng SNEAKER STORE =========
document.addEventListener('DOMContentLoaded', function () {
  // du lieu ung dung
  const appData = {
    currentPage: 'home',
    products: [
      { id: 1, title: "Giày thể thao Nike Air Max 98", price: "2.500.000đ", oldPrice: "3.000.000đ", category: "Thể thao",images: ["98_1.jpg", "98_2.jpg", "98_3.jpg"], isFeatured: true, isNew: true },
      { id: 2, title: "Giày chạy bộ Adidas Ultraboost", price: "2.800.000đ", oldPrice: "", category: "Chạy bộ",images:["ultraboots_1.jpg", "ultraboots_2.jpg", "ultraboots_3.jpg"], isFeatured: true, isNew: false },
      { id: 3, title: "Giày bóng rổ Jordan 1", price: "3.200.000đ", oldPrice: "3.500.000đ", category: "Bóng rổ",images:["jordan_1.jpg", "jordan_2.jpg", "jordan_3.jpg"], isFeatured: true, isNew: false },
      { id: 4, title: "Giày thời trang Converse All Star", price: "1.200.000đ", oldPrice: "", category: "Thời trang",images:["converse_1.jpg", "converse_2.jpg", "converse_3.jpg"], isFeatured: true, isNew: true },
      { id: 5, title: "Giày thể thao Nike Revolution", price: "1.500.000đ", oldPrice: "", category: "Thể thao",images:["revo_1.jpg", "revo_2.jpg", "revo_3.jpg"], isFeatured: false, isNew: false },
      { id: 6, title: "Giày chạy bộ Adidas Solarboost", price: "2.200.000đ", oldPrice: "2.500.000đ", category: "Chạy bộ",images:["solar_1.jpg", "solar_2.jpg", "solar_3.jpg"], isFeatured: false, isNew: false },
      { id: 7, title: "Giày thể thao Puma RS-X", price: "1.800.000đ", oldPrice: "2.000.000đ", category: "Thể thao",images:["puma_1.jpg", "puma_2.jpg", "puma_3.jpg"], isFeatured: false, isNew: false },
      { id: 8, title: "Giày bóng rổ LeBron 18", price: "3.500.000đ", oldPrice: "", category: "Bóng rổ",images:["lebron_1.jpg", "lebron_2.jpg", "lebron_3.jpg"], isFeatured: false, isNew: false },
      { id: 9, title: "Cap New Era", price: "2.300.000đ", oldPrice: "", category: "Phu Kien",images:["non_1.jpg", "non_2.jpg", "non_3.jpg"], isFeatured: false, isNew: false },
      { id: 10, title: "Quan Sip Supreme", price: "600.000đ", oldPrice: "", category: "Phu Kien",images:["sip_1.jpg", "sip_2.jpg", "sip_3.jpg"], isFeatured: false, isNew: false },
      { id: 11, title: "POP MART LABUBU V2 Have A Seat Mystery Box", price: "1.000.000đ", oldPrice: "", category: "Phu Kien",images:["labubu_1.jpg", "labubu_2.jpg", "labubu_3.jpg"], isFeatured: false, isNew: false },
      { id: 12, title: "Carhartt WIP Essentials Small Bag Black", price: "1.400.000đ", oldPrice: "", category: "Phu Kien",images:["tui_1.jpg", "tui_2.jpg", "tui_3.jpg"], isFeatured: false, isNew: false },
      { id: 13, title: "Bandana Easybadwork 5PHUC", price: "3.500.000đ", oldPrice: "", category: "Phu Kien",images:["badana_1.jpg", "badana_2.jpg", "badana_3.jpg"], isFeatured: false, isNew: false },
{ id: 14, title: "Takashi Murakami x BlackPink Flower Small Keychain Pink/Grey", price: "2.000.000đ", oldPrice: "", category: "Phu Kien",images:["hoa_1.jpg", "hoa_2.jpg", "hoa_3.jpg"], isFeatured: false, isNew: false },
      { id: 15, title: "Cactus Jack Travis Scott Trexx Gloves", price: "1.500.000đ", oldPrice: "", category: "Phu Kien",images:["baotay_1.jpg", "baotay_2.jpg", "baotay_3.jpg"], isFeatured: false, isNew: false },
      { id: 16, title: "Bearbrick Pico Taro 100% Set Beige", price: "4.000.000đ", oldPrice: "", category: "Phu Kien",images:["brick_1.jpg", "brick_2.jpg", "brick_3.jpg"], isFeatured: false, isNew: false }
    ],
    // Thêm link vào dữ liệu
news: [
    {
        id: 1,
        title: "TẠI SAO GIÀY ADIDAS LẠI CÓ “3 SỌC” ?...",
        date: "15/10/2023",
        excerpt: "Khám phá lịch sử",
        image: "adidas.jpg",
        link: "https://aesnkrs.com/blogs/news/tai-sao-giay-adidas-lai-co-3-soc-va-y-nghia-dang-sau-nhung-logo-la"
    },
    {
        id: 2,
        title: "Phối đồ với giày thể thao",
        date: "10/10/2023",
        excerpt: "Cách phối đồ đẹp...",
        image: "phoido.jpg",
        link: "https://shondoshoes.com/blogs/meo-phoi-do/phoi-do-voi-giay-the-thao?srsltid=AfmBOooMJcZrxQlUTdWot60EGFjxBvEalkmTDJFhhK3dFKytCjRmLLnp"
    },
    {
        id: 3,
        title: "Hướng dẫn chạy bộ đúng cách",
        date: "05/10/2023",
        excerpt: "Những lưu ý khi chạy bộ...",
        image: "chaybo.jpg",
        link: "https://irace.vn/cam-nang-chay-bo-dung-cach-tu-a-z/"
    }
],

    cart: JSON.parse(localStorage.getItem('cart') || '[]')
  };

  // DOM
  const cartCountEl = document.getElementById('cartCount');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mainNav = document.getElementById('mainNav');

  function renderFeaturedProducts() {
  const container = document.getElementById('featuredProducts');
  if (!container) return;
  let html = '';
  appData.products.filter(p => p.isFeatured).forEach(product => {
    html += `
      <div class="product-card" data-id="${product.id}">
        <div class="product-img">
          <img src="${product.images[0]}" alt="${product.title}" loading="lazy">
          ${product.isNew ? '<span class="product-badge">Mới</span>' : ''}
        </div>
        <div class="product-info">
          <span class="product-category">${product.category}</span>
          <h3 class="product-title">${product.title}</h3>
          <div class="product-price">
            ${product.oldPrice ? `<span class="old-price">${product.oldPrice}</span>` : ''}
            <span>${product.price}</span>
            <button class="add-to-cart" onclick="addToCart(${product.id})">
              <img src="buy.jpg" alt="Add to cart">
            </button>
          </div>
        </div>
      </div>
    `;
  });
  container.innerHTML = html;
  initProductCardClickImmediate();
}
    function renderAllProducts() {
  const container = document.getElementById('allProducts');
  if (!container) return;
  let html = '';
  appData.products.forEach(product => {
    html += `
      <div class="product-card" data-id="${product.id}">
        <div class="product-img">
          <img src="${product.images[0]}" alt="${product.title}" loading="lazy">
          ${product.isNew ? '<span class="product-badge">Mới</span>' : ''}
        </div>
        <div class="product-info">
          <span class="product-category">${product.category}</span>
          <h3 class="product-title">${product.title}</h3>
          <div class="product-price">
            ${product.oldPrice ? `<span class="old-price">${product.oldPrice}</span>` : ''}
            <span>${product.price}</span>
            <button class="add-to-cart" onclick="addToCart(${product.id})">
              <img src="buy.jpg" alt="Add to cart">
            </button>
          </div>
        </div>
      </div>
    `;
  });
  container.innerHTML = html;
  initProductCardClickImmediate();
}
function renderProductDetail() {
  const idFromURL = parseInt((window.location.search.split('=')[1] || '').trim(), 10);
  const product = appData.products.find(p => p.id === idFromURL);
  const container = document.getElementById('productDetail');
  if (!container || !product) return;

  container.innerHTML = `
    <div class="product-detail-container">
      <div class="product-gallery">
        <div class="thumbnail-container">
          ${product.images.map((img, index) => `
            <div class="thumbnail">
              <img src="${img}" alt="${product.title} - ${index + 1}">
            </div>
          `).join('')}
        </div>
        <div class="main-image">
          <img src="${product.images[0]}" alt="${product.title}">
        </div>
      </div>
      <div class="product-info-detail">
        <h1>${product.title}</h1>
        <div class="rating">
          <div class="stars">
            <img src="star.jpg" alt="Star"><img src="star.jpg" alt="Star">
            <img src="star.jpg" alt="Star"><img src="star.jpg" alt="Star">
            <img src="star.jpg" alt="Star">
          </div>
          <span class="review-count">(5 đánh giá)</span>
        </div>
        <div class="price-box">
          <span class="current-price">${product.price}</span>
          ${product.oldPrice ? `<span class="old-price">${product.oldPrice}</span>` : ''}
        </div>
        <div class="product-description">
          <p>${product.title} là một trong những sản phẩm bán chạy nhất của chúng tôi. Với thiết kế hiện đại, chất liệu cao cấp và công nghệ tiên tiến, đây là lựa chọn hoàn hảo cho những người yêu thể thao và thời trang.</p>
        </div>
        <div class="size-options">
          <h3>Kích cỡ</h3>
          <div class="sizes">
            ${[36,37,38,39,40,41,42,43].map(size => `
              <input type="radio" name="size" id="size-${size}" class="size-radio" ${size===36?'checked':''}>
              <label for="size-${size}" class="size-label">${size}</label>
            `).join('')}
          </div>
        </div>
        <button class="btn add-to-cart-btn" onclick="addToCart(${product.id})">Thêm vào giỏ hàng</button>
        <div class="product-meta">
          <div class="meta-item"><span class="meta-label">Thương hiệu:</span><span>${product.title.split(' ')[0]}</span></div>
          <div class="meta-item"><span class="meta-label">Danh mục:</span><span>${product.category}</span></div>
          <div class="meta-item"><span class="meta-label">Tình trạng:</span><span>Còn hàng</span></div>
        </div>
      </div>
    </div>
  `;

  initThumbnailClick();
  initProductCardClickImmediate();
}
function renderProductDetailImmediate(productId) {
  const product = appData.products.find(p => p.id === productId);
  const container = document.getElementById('productDetail');
  if (!container || !product) return;

  container.innerHTML = `
    <div class="product-detail-container">
      <div class="product-gallery">
        <div class="thumbnail-container">
          ${product.images.map((img, index) => `
            <div class="thumbnail">
              <img src="${img}" alt="${product.title} - ${index + 1}">
            </div>
          `).join('')}
        </div>
        <div class="main-image">
          <img src="${product.images[0]}" alt="${product.title}">
        </div>
      </div>
      <div class="product-info-detail">
        <h1>${product.title}</h1>
        <div class="rating">
          <div class="stars">
            <img src="star.jpg" alt="Star"><img src="star.jpg" alt="Star">
            <img src="star.jpg" alt="Star"><img src="star.jpg" alt="Star">
            <img src="star.jpg" alt="Star">
          </div>
          <span class="review-count">(5 đánh giá)</span>
        </div>
        <div class="price-box">
          <span class="current-price">${product.price}</span>
          ${product.oldPrice ? `<span class="old-price">${product.oldPrice}</span>` : ''}
        </div>
        <div class="product-description">
          <p>${product.title} là một trong những sản phẩm bán chạy nhất của chúng tôi. Với thiết kế hiện đại, chất liệu cao cấp và công nghệ tiên tiến, đây là lựa chọn hoàn hảo cho những người yêu thể thao và thời trang.</p>
        </div>
        <div class="size-options">
          <h3>Kích cỡ</h3>
          <div class="sizes">
            ${[36,37,38,39,40,41,42,43].map(size => `
              <input type="radio" name="size" id="size-${size}" class="size-radio" ${size===36?'checked':''}>
              <label for="size-${size}" class="size-label">${size}</label>
            `).join('')}
          </div>
        </div>
        <button class="btn add-to-cart-btn" onclick="addToCart(${product.id})">Thêm vào giỏ hàng</button>
        <div class="product-meta">
          <div class="meta-item"><span class="meta-label">Thương hiệu:</span><span>${product.title.split(' ')[0]}</span></div>
          <div class="meta-item"><span class="meta-label">Danh mục:</span><span>${product.category}</span></div>
          <div class="meta-item"><span class="meta-label">Tình trạng:</span><span>Còn hàng</span></div>
        </div>
      </div>
    </div>
  `;

  initThumbnailClick();
  initProductCardClickImmediate();
}

function initThumbnailClick() {
const detailContainer = document.querySelector('.product-detail-container');
  if (!detailContainer) return;

  const mainImage = detailContainer.querySelector('.main-image img');
  const thumbnails = detailContainer.querySelectorAll('.thumbnail img');

  thumbnails.forEach(thumbnail => {
    thumbnail.addEventListener('click', () => {
      mainImage.src = thumbnail.src;
    });
  });
}

  function renderNews() {
    const container = document.getElementById('newsContainer');
    if (!container) return;
    let html = '';
    appData.news.forEach(item => {
        html += `
        <div class="news-card">
            <div class="news-img">
                <img src="${item.image}" alt="${item.title}" loading="lazy">
            </div>
            <div class="news-content">
                <span class="news-date">${item.date}</span>
                <h3 class="news-title">${item.title}</h3>
                <p class="news-excerpt">${item.excerpt}</p>
                <a href="${item.link}" target="_blank" rel="noopener noreferrer" class="read-more">Xem chi tiết</a>
            </div>
        </div>
        `;
    });
    container.innerHTML = html;
}


  function renderCart() {
    const tbody = document.getElementById('cartItems');
    if (!tbody) return;
    let html = '';
    let subtotal = 0;
    if (appData.cart.length === 0) {
      html = `<tr><td colspan="4" style="text-align:center;">Giỏ hàng của bạn đang trống</td></tr>`;
    } else {
      appData.cart.forEach(item => {
        const product = appData.products.find(p => p.id === item.productId);
        if (!product) return;
        const price = parseFloat(product.price.replace(/\./g, '').replace('đ', ''));
        const total = price * item.quantity;
        subtotal += total;
        html += `
        <tr>
          <td>
            <div class="cart-product">
              <div class="cart-product-img">
                <img src="${product.images[0]}" alt="${product.title}">
              </div>
              <div>
                <div class="cart-product-title">${product.title}</div>
                <a href="#" class="cart-product-remove" onclick="removeFromCart(${product.id}); return false;">Xóa</a>
              </div>
            </div>
          </td>
          <td>${product.price}</td>
          <td>
            <div class="quantity-control">
              <button class="quantity-btn" onclick="updateQuantity(${product.id}, ${item.quantity - 1})">-</button>
              <input type="text" class="quantity-input" value="${item.quantity}" readonly>
              <button class="quantity-btn" onclick="updateQuantity(${product.id}, ${item.quantity + 1})">+</button>
            </div>
          </td>
          <td>${total.toLocaleString()}đ</td>
        </tr>
        `;
      });
    }
tbody.innerHTML = html;
    const subtotalEl = document.getElementById('subtotal');
    const totalEl = document.getElementById('total');
    if (subtotalEl) subtotalEl.textContent = subtotal.toLocaleString() + 'đ';
if (totalEl) totalEl.textContent = (subtotal + 30000).toLocaleString() + 'đ';
  }

  // -------- CART ACTIONS --------
  function updateCartStorageAndUI() {
    localStorage.setItem('cart', JSON.stringify(appData.cart));
    renderCart();
    updateCartCount();
  }

  function updateCartCount() {
    const count = appData.cart.reduce((sum, i) => sum + i.quantity, 0);
    if (cartCountEl) cartCountEl.textContent = String(count);
  }

  window.addToCart = function(productId) {
    const existing = appData.cart.find(i => i.productId === productId);
    if (existing) {
      existing.quantity += 1;
    } else {
      appData.cart.push({ productId, quantity: 1 });
    }
    updateCartStorageAndUI();
  };

  window.removeFromCart = function(productId) {
    appData.cart = appData.cart.filter(i => i.productId !== productId);
    updateCartStorageAndUI();
  };

  window.updateQuantity = function(productId, newQty) {
    if (newQty < 1) return window.removeFromCart(productId);
    const item = appData.cart.find(i => i.productId === productId);
    if (item) item.quantity = newQty;
    updateCartStorageAndUI();
  };

  function navigateTo(page) {
    appData.currentPage = page;
    document.querySelectorAll('main > section').forEach(sec => sec.style.display = 'none');

    const featured = document.querySelector('.featured-products');
    if (featured) featured.style.display = page === 'home' ? 'block' : 'none';

    const pageEl = document.getElementById(page + 'Page');
    if (pageEl) pageEl.style.display = 'block';

    switch (page) {
      case 'products': renderAllProducts(); break;
      case 'productDetail': renderProductDetail(); break;
      case 'news': renderNews(); break;
      case 'cart': renderCart(); break;
      default: break;
    }
  }

  if (mainNav) {
    mainNav.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', e => {
        const href = a.getAttribute('href') || '';
        const map = {
          'web.html': 'home',
          'products.html': 'products',
          'about.html': 'about',
          'news.html': 'news',
          'contact.html': 'contact',
          'login.html': 'login',
          'cart.html': 'cart'
        };
        if (map[href]) {
          e.preventDefault();
          navigateTo(map[href]);
          mainNav.classList.remove('show');
        }
      });
    });
  }

  if (mobileMenuBtn && mainNav) {
    mobileMenuBtn.addEventListener('click', () => {
      mainNav.classList.toggle('show');
    });
  }

  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
contactForm.addEventListener('submit', function(e) {
      const nameInput = document.getElementById('name');
      const emailInput = document.getElementById('email');
      const messageInput = document.getElementById('message');
      let isValid = true;
if (!nameInput.value.trim()) { alert('Vui lòng nhập tên của bạn'); isValid = false; }
      if (!emailInput.value.trim()) { alert('Vui lòng nhập địa chỉ email'); isValid = false; }
      else if (!/\S+@\S+\.\S+/.test(emailInput.value)) { alert('Email không hợp lệ'); isValid = false; }
      if (!messageInput.value.trim()) { alert('Vui lòng nhập nội dung tin nhắn'); isValid = false; }

      if (!isValid) e.preventDefault();
    });
  }

  const loginTab = document.getElementById('loginTab');
  const registerTab = document.getElementById('registerTab');
  const loginForm = document.getElementById('loginForm');
  const registerForm = document.getElementById('registerForm');

  if (loginTab && registerTab && loginForm && registerForm) {
    loginTab.addEventListener('click', () => {
      loginTab.classList.add('active');
      registerTab.classList.remove('active');
      loginForm.style.display = 'block';
      registerForm.style.display = 'none';
    });

    registerTab.addEventListener('click', () => {
      registerTab.classList.add('active');
      loginTab.classList.remove('active');
      loginForm.style.display = 'none';
      registerForm.style.display = 'block';
    });
  }

  const viewAllBtn = document.getElementById('viewAllBtn');
  if (viewAllBtn) {
    viewAllBtn.addEventListener('click', function(e) {
      e.preventDefault();
      navigateTo('products');
    });
  }

function renderProductsByCategory(category) {
  const container = document.getElementById('allProducts');
  if (!container) return;
  let html = '';
  appData.products
    .filter(product => product.category.toLowerCase() === category.toLowerCase())
    .forEach(product => {
      html += `
        <div class="product-card" data-id="${product.id}">
          <div class="product-img">
            <img src="${product.images[0]}" alt="${product.title}" loading="lazy">
            ${product.isNew ? '<span class="product-badge">Mới</span>' : ''}
          </div>
          <div class="product-info">
            <span class="product-category">${product.category}</span>
            <h3 class="product-title">${product.title}</h3>
            <div class="product-price">
              ${product.oldPrice ? `<span class="old-price">${product.oldPrice}</span>` : ''}
              <span>${product.price}</span>
              <button class="add-to-cart" onclick="addToCart(${product.id})">
                <img src="buy.jpg" alt="Add to cart">
              </button>
            </div>
          </div>
        </div>
      `;
    });
  if (html === '') html = `<p style="text-align:center;">Không có sản phẩm trong danh mục này</p>`;
  container.innerHTML = html;
  initProductCardClickImmediate();
}

  document.querySelectorAll('#categoryMenu a').forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
const category = this.getAttribute('data-category');
      navigateTo('products');
      renderProductsByCategory(category);
      initProductCardClickImmediate();
    });
  });
function initProductCardClickImmediate() {
  document.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('click', function (e) {
      if (e.target.closest('.add-to-cart')) return;

      const productId = parseInt(this.getAttribute('data-id'), 10);
      if (!productId) return;

      renderProductDetailImmediate(productId);

      // Cuộn chi tiết sản phẩm
      const container = document.getElementById('productDetail');
      if (container) {
        container.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
}
function initCheckoutButton() {
    const checkoutBtn = document.getElementById('checkoutBtn');
    if (!checkoutBtn) return; 
    checkoutBtn.addEventListener('click', function(e) {
        e.preventDefault();
        if (appData.cart.length === 0) {
            alert('Giỏ Hàng Của Bạn Đang Trống');
            return;
        }
        alert('Bạn Đã Đặt Hàng Thành Công - Xin Cảm Ơn Bạn Vì Đã Sử Dụng Dịch Vụ Mua Hàng Bên Tôi!');
        // xoa gio hang
        appData.cart = [];
        updateCartStorageAndUI();
        navigateTo('home');
    });
}
  // -------- INIT --------
  renderFeaturedProducts();
renderAllProducts();
initProductCardClickImmediate();
updateCartCount();
renderCart();
initCheckoutButton();

  // -------- SUPPORT LINKS --------
  document.querySelectorAll('.support-link').forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      let target = this.getAttribute('href');
      document.querySelectorAll('main section').forEach(sec => sec.style.display = 'none');
      let section = document.querySelector(target);
      if (section) {
        section.style.display = 'block';
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  });

});




