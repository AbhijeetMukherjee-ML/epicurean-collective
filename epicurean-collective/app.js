document.addEventListener("DOMContentLoaded", () => {
  // --- State Variables ---
  let currentConceptFilter = "all";
  let currentCategoryFilter = "all";
  let activeTags = [];
  let cart = [];
  let bookings = JSON.parse(localStorage.getItem("epicurean_bookings")) || [];

  // --- DOM Elements ---
  const views = document.querySelectorAll(".view-panel");
  const navLinks = document.querySelectorAll(".nav-link");
  const conceptsGrid = document.querySelector(".concepts-grid");
  const menuGrid = document.getElementById("menu-items-grid");
  const locationsList = document.querySelector(".locations-list");
  
  // Cart elements
  const cartBtn = document.getElementById("cart-btn");
  const closeCartBtn = document.getElementById("close-cart-btn");
  const cartDrawer = document.getElementById("cart-drawer");
  const cartOverlay = document.getElementById("cart-overlay");
  const cartItemsContainer = document.getElementById("cart-items-container");
  const cartCount = document.getElementById("cart-count");
  const cartSubtotal = document.getElementById("cart-subtotal");
  const cartFee = document.getElementById("cart-fee");
  const cartTotal = document.getElementById("cart-total");
  const checkoutBtn = document.getElementById("checkout-btn");

  // Dialogs
  const checkoutDialog = document.getElementById("checkout-dialog");
  const closeDialogBtn = document.getElementById("close-dialog-btn");
  const checkoutForm = document.getElementById("checkout-form");
  const checkoutType = document.getElementById("chk-type");
  const deliveryAddressGroup = document.getElementById("delivery-address-group");
  const deliveryAddressInput = document.getElementById("chk-address");

  const successDialog = document.getElementById("success-dialog");
  const successCloseBtn = document.getElementById("success-close-btn");
  const successTitle = document.getElementById("success-title");
  const successMessage = document.getElementById("success-message");
  const receiptDetails = document.getElementById("receipt-details");

  // Reservation Wizard
  const reservationForm = document.getElementById("reservation-wizard");
  const bookingsContainer = document.getElementById("bookings-container");

  // --- Initialize UI ---
  renderConcepts();
  renderMenu();
  renderLocations();
  renderBookings();
  updateCartUI();

  // Set today as minimum date for reservation
  const dateInput = document.getElementById("res-date");
  const today = new Date().toISOString().split("T")[0];
  dateInput.min = today;

  // --- Theme Toggle ---
  const themeToggle = document.getElementById("theme-toggle");
  themeToggle.addEventListener("click", () => {
    const currentTheme = document.documentElement.getAttribute("data-theme");
    const newTheme = currentTheme === "light" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", newTheme);
  });

  // --- View Routing System ---
  function switchView(viewId) {
    views.forEach(view => {
      view.classList.remove("active");
      if (view.id === `view-${viewId}`) {
        view.classList.add("active");
      }
    });

    navLinks.forEach(link => {
      link.classList.remove("active");
      if (link.getAttribute("data-view") === viewId) {
        link.classList.add("active");
      }
    });

    // Scroll to top of the view
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      switchView(link.getAttribute("data-view"));
    });
  });

  // --- Render Concepts Tab ---
  function renderConcepts() {
    conceptsGrid.innerHTML = "";
    Object.values(CONCEPTS).forEach(concept => {
      const card = document.createElement("div");
      card.className = "concept-card glass-card";
      card.style.setProperty("--accent-color", concept.accentColor);
      
      card.innerHTML = `
        <div class="concept-image-container">
          <img src="${concept.image}" alt="${concept.name}">
          <span class="concept-badge">${concept.tagline}</span>
        </div>
        <div class="concept-content">
          <h2 class="concept-title">${concept.name}</h2>
          <p class="concept-desc">${concept.description}</p>
          <div class="concept-meta">
            <span class="concept-hours">${concept.hours}</span>
            <div class="concept-actions">
              <button class="btn btn-secondary explore-menu-btn" data-id="${concept.id}">Explore Menu</button>
              <button class="btn btn-primary book-table-btn" data-id="${concept.id}">Book Table</button>
            </div>
          </div>
        </div>
      `;
      conceptsGrid.appendChild(card);
    });

    // Wire up buttons inside concepts view
    document.querySelectorAll(".explore-menu-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-id");
        // Update filter tabs
        document.querySelectorAll(".filter-tab").forEach(tab => {
          tab.classList.toggle("active", tab.getAttribute("data-concept") === id);
        });
        currentConceptFilter = id;
        renderMenu();
        switchView("menu");
      });
    });

    document.querySelectorAll(".book-table-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-id");
        document.getElementById("res-concept").value = id;
        switchView("reservations");
      });
    });
  }

  // --- Render Menu Items ---
  function renderMenu() {
    menuGrid.innerHTML = "";
    
    // Aggregate items across selected concepts
    let items = [];
    if (currentConceptFilter === "all") {
      Object.values(CONCEPTS).forEach(concept => {
        concept.menu.forEach(item => {
          items.push({ ...item, conceptId: concept.id, conceptName: concept.name, accentColor: concept.accentColor });
        });
      });
    } else {
      const concept = CONCEPTS[currentConceptFilter];
      concept.menu.forEach(item => {
        items.push({ ...item, conceptId: concept.id, conceptName: concept.name, accentColor: concept.accentColor });
      });
    }

    // Apply category filters
    if (currentCategoryFilter !== "all") {
      items = items.filter(item => item.category === currentCategoryFilter);
    }

    // Apply tags filters
    if (activeTags.length > 0) {
      items = items.filter(item => activeTags.every(tag => item.tags.includes(tag)));
    }

    if (items.length === 0) {
      menuGrid.innerHTML = `<p class="empty-state" style="grid-column: 1/-1;">No menu items match your active filters.</p>`;
      return;
    }

    items.forEach(item => {
      const card = document.createElement("div");
      card.className = "menu-item-card glass-card";
      card.style.setProperty("--accent-color", item.accentColor);
      
      const tagBadges = item.tags.map(t => `<span class="menu-tag">${t}</span>`).join("");

      card.innerHTML = `
        <div class="menu-item-header">
          <h3 class="menu-item-title">${item.name}</h3>
          <span class="menu-item-price">$${item.price.toFixed(2)}</span>
        </div>
        <p class="menu-item-desc">${item.description}</p>
        <div class="menu-item-footer">
          <div class="item-tags">${tagBadges}</div>
          <button class="btn btn-secondary btn-sm add-to-cart-btn" data-id="${item.id}" data-concept="${item.conceptId}">
            + Add to Order
          </button>
        </div>
      `;
      menuGrid.appendChild(card);
    });

    // Add to cart event listeners
    document.querySelectorAll(".add-to-cart-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const itemId = btn.getAttribute("data-id");
        const conceptId = btn.getAttribute("data-concept");
        addToCart(itemId, conceptId);
      });
    });
  }

  // Handle menu navigation concept tabs
  document.querySelectorAll(".filter-tab").forEach(tab => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".filter-tab").forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      currentConceptFilter = tab.getAttribute("data-concept");
      renderMenu();
    });
  });

  // Handle menu categories tabs
  document.querySelectorAll(".cat-btn").forEach(tab => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".cat-btn").forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      currentCategoryFilter = tab.getAttribute("data-category");
      renderMenu();
    });
  });

  // Handle diet tag filtering toggles
  document.querySelectorAll(".tag-toggle-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const tag = btn.getAttribute("data-tag");
      if (activeTags.includes(tag)) {
        activeTags = activeTags.filter(t => t !== tag);
        btn.classList.remove("active");
      } else {
        activeTags.push(tag);
        btn.classList.add("active");
      }
      renderMenu();
    });
  });

  // --- Cart System Operations ---
  function addToCart(itemId, conceptId) {
    const concept = CONCEPTS[conceptId];
    const item = concept.menu.find(i => i.id === itemId);
    
    const existing = cart.find(c => c.item.id === itemId);
    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({ item, quantity: 1, conceptId, conceptName: concept.name, accentColor: concept.accentColor });
    }
    
    updateCartUI();
    // Open drawer automatically when adding item
    cartDrawer.classList.add("open");
    cartOverlay.classList.add("open");
  }

  function updateCartUI() {
    cartItemsContainer.innerHTML = "";
    
    if (cart.length === 0) {
      cartItemsContainer.innerHTML = `<p class="empty-state">Your order cart is empty. Explore the menus to add gourmet dishes.</p>`;
      cartCount.textContent = "0";
      cartSubtotal.textContent = "$0.00";
      cartFee.textContent = "$0.00";
      cartTotal.textContent = "$0.00";
      checkoutBtn.disabled = true;
      return;
    }

    let totalCount = 0;
    let subtotal = 0;

    cart.forEach((cartItem, index) => {
      totalCount += cartItem.quantity;
      subtotal += cartItem.item.price * cartItem.quantity;

      const div = document.createElement("div");
      div.className = "cart-item";
      div.style.setProperty("--accent-color", cartItem.accentColor);
      div.innerHTML = `
        <div class="cart-item-details">
          <h4>${cartItem.item.name}</h4>
          <span>${cartItem.conceptName} • $${cartItem.item.price.toFixed(2)}</span>
        </div>
        <div class="cart-item-actions">
          <button class="cart-qty-btn decrease-qty" data-index="${index}">-</button>
          <span class="cart-item-qty">${cartItem.quantity}</span>
          <button class="cart-qty-btn increase-qty" data-index="${index}">+</button>
        </div>
      `;
      cartItemsContainer.appendChild(div);
    });

    cartCount.textContent = totalCount;
    cartSubtotal.textContent = `$${subtotal.toFixed(2)}`;

    // Order type delivery vs pickup fee
    const isDelivery = checkoutType.value === "delivery";
    const fee = isDelivery ? 8.00 : 0.00;
    cartFee.textContent = `$${fee.toFixed(2)}`;
    cartTotal.textContent = `$${(subtotal + fee).toFixed(2)}`;
    checkoutBtn.disabled = false;

    // Hook quantity adjusters
    document.querySelectorAll(".decrease-qty").forEach(btn => {
      btn.addEventListener("click", () => {
        const index = parseInt(btn.getAttribute("data-index"));
        cart[index].quantity -= 1;
        if (cart[index].quantity <= 0) {
          cart.splice(index, 1);
        }
        updateCartUI();
      });
    });

    document.querySelectorAll(".increase-qty").forEach(btn => {
      btn.addEventListener("click", () => {
        const index = parseInt(btn.getAttribute("data-index"));
        cart[index].quantity += 1;
        updateCartUI();
      });
    });
  }

  // Drawer handlers
  cartBtn.addEventListener("click", () => {
    cartDrawer.classList.add("open");
    cartOverlay.classList.add("open");
  });

  const closeCart = () => {
    cartDrawer.classList.remove("open");
    cartOverlay.classList.remove("open");
  };
  closeCartBtn.addEventListener("click", closeCart);
  cartOverlay.addEventListener("click", closeCart);

  // --- Checkout Form System ---
  checkoutBtn.addEventListener("click", () => {
    closeCart();
    checkoutDialog.showModal();
  });

  closeDialogBtn.addEventListener("click", () => {
    checkoutDialog.close();
  });

  // Switch Delivery Address Visibility
  checkoutType.addEventListener("change", () => {
    if (checkoutType.value === "delivery") {
      deliveryAddressGroup.style.display = "flex";
      deliveryAddressInput.required = true;
    } else {
      deliveryAddressGroup.style.display = "none";
      deliveryAddressInput.required = false;
    }
    updateCartUI();
  });

  // Form Submissions
  checkoutForm.addEventListener("submit", (e) => {
    e.preventDefault();

    // Trigger validation styling
    const inputs = checkoutForm.querySelectorAll("input, select");
    let valid = true;
    inputs.forEach(input => {
      if (!input.checkValidity()) {
        valid = false;
        input.classList.add("invalid-triggered"); // Custom class helper if fallback support needed
      }
    });

    if (!valid) return;

    // Calculate receipt math
    let subtotal = 0;
    const itemsListHtml = cart.map(ci => {
      subtotal += ci.item.price * ci.quantity;
      return `<div class="receipt-row">
        <span>${ci.item.name} (x${ci.quantity})</span>
        <span>$${(ci.item.price * ci.quantity).toFixed(2)}</span>
      </div>`;
    }).join("");

    const isDelivery = checkoutType.value === "delivery";
    const fee = isDelivery ? 8.00 : 0.00;
    const finalTotal = subtotal + fee;
    const orderNo = Math.floor(100000 + Math.random() * 900000);

    // Setup success dialog content
    successTitle.textContent = "Order Placed Successfully!";
    successMessage.textContent = `Thank you, ${document.getElementById("chk-name").value}. Your culinary request is being prepared.`;
    receiptDetails.innerHTML = `
      <div class="receipt-title">Epicurean Order Receipt #${orderNo}</div>
      ${itemsListHtml}
      <hr style="border: 0; border-top: 1px solid var(--border-color); margin: 8px 0;">
      <div class="receipt-row" style="font-weight: 600;">
        <span>Subtotal</span>
        <span>$${subtotal.toFixed(2)}</span>
      </div>
      <div class="receipt-row">
        <span>${isDelivery ? "Premium Courier Delivery" : "Pickup Fee"}</span>
        <span>$${fee.toFixed(2)}</span>
      </div>
      <div class="receipt-row" style="font-weight: 700; color: var(--primary);">
        <span>Total Charged</span>
        <span>$${finalTotal.toFixed(2)}</span>
      </div>
      <div class="receipt-row" style="margin-top: 8px; font-size: 0.8rem; color: var(--text-muted);">
        <span>Estimated Service Time:</span>
        <span>${isDelivery ? "45-60 mins" : "20-30 mins"}</span>
      </div>
    `;

    checkoutDialog.close();
    successDialog.showModal();
    
    // Reset state
    cart = [];
    checkoutForm.reset();
    updateCartUI();
  });

  // --- Reservations Wizard Logic ---
  reservationForm.addEventListener("submit", (e) => {
    e.preventDefault();

    // Trigger validation highlights
    const inputs = reservationForm.querySelectorAll("input, select");
    let valid = true;
    inputs.forEach(input => {
      if (!input.checkValidity()) {
        valid = false;
      }
    });

    if (!valid) return;

    const resConcept = document.getElementById("res-concept").value;
    const resDate = document.getElementById("res-date").value;
    const resTime = document.getElementById("res-time").value;
    const resGuests = document.getElementById("res-guests").value;
    const resSeating = document.getElementById("res-seating").value;
    const resName = document.getElementById("res-name").value;

    const conceptObj = CONCEPTS[resConcept];
    const newBooking = {
      id: Date.now(),
      conceptId: resConcept,
      conceptName: conceptObj.name,
      accentColor: conceptObj.accentColor,
      date: resDate,
      time: resTime,
      guests: resGuests,
      seating: resSeating,
      name: resName
    };

    bookings.unshift(newBooking);
    localStorage.setItem("epicurean_bookings", JSON.stringify(bookings));
    renderBookings();

    // Confirm booking success dialog
    successTitle.textContent = "Table Confirmed!";
    successMessage.textContent = `We look forward to hosting you at ${conceptObj.name}, ${resName}.`;
    receiptDetails.innerHTML = `
      <div class="receipt-title">Reservation Booking Summary</div>
      <div class="receipt-row"><span>Establishment:</span><strong>${conceptObj.name}</strong></div>
      <div class="receipt-row"><span>Date:</span><strong>${resDate}</strong></div>
      <div class="receipt-row"><span>Arrival Time:</span><strong>${resTime} PM</strong></div>
      <div class="receipt-row"><span>Guests:</span><strong>${resGuests} guests</strong></div>
      <div class="receipt-row"><span>Seating:</span><strong>${resSeating} Preference</strong></div>
      <div class="receipt-row"><span>Address:</span><span style="font-size: 0.8rem; text-align: right;">${conceptObj.address}</span></div>
    `;

    successDialog.showModal();
    reservationForm.reset();
  });

  function renderBookings() {
    bookingsContainer.innerHTML = "";
    
    if (bookings.length === 0) {
      bookingsContainer.innerHTML = `<p class="empty-state">No upcoming bookings. Reserve a table on the left!</p>`;
      return;
    }

    bookings.forEach(booking => {
      const ticket = document.createElement("div");
      ticket.className = "booking-ticket";
      ticket.style.setProperty("--accent-color", booking.accentColor);
      ticket.innerHTML = `
        <div class="ticket-details">
          <h4>${booking.conceptName}</h4>
          <p>${booking.date} • ${booking.time} PM • ${booking.guests} Guests</p>
          <p style="font-size: 0.75rem;">Seating: ${booking.seating}</p>
        </div>
        <button class="cancel-booking-btn" data-id="${booking.id}">Cancel</button>
      `;
      bookingsContainer.appendChild(ticket);
    });

    // Wire up cancels
    document.querySelectorAll(".cancel-booking-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = parseInt(btn.getAttribute("data-id"));
        bookings = bookings.filter(b => b.id !== id);
        localStorage.setItem("epicurean_bookings", JSON.stringify(bookings));
        renderBookings();
      });
    });
  }

  // Done button handler for success modal
  successCloseBtn.addEventListener("click", () => {
    successDialog.close();
  });

  // --- Locations & Custom Styled Map PIN Highlight ---
  function renderLocations() {
    locationsList.innerHTML = "";
    Object.values(CONCEPTS).forEach(concept => {
      const card = document.createElement("div");
      card.className = "location-item-card glass-card";
      card.setAttribute("data-restaurant", concept.id);
      card.style.setProperty("--accent-color", concept.accentColor);
      
      card.innerHTML = `
        <h3>${concept.name}</h3>
        <p><strong>Address:</strong> ${concept.address}</p>
        <p><strong>Hours:</strong> ${concept.hours}</p>
        <p><strong>Phone:</strong> ${concept.phone}</p>
        <div style="margin-top: 12px;">
          <button class="btn btn-secondary btn-sm loc-book-btn" data-id="${concept.id}">Book Table</button>
        </div>
      `;
      locationsList.appendChild(card);
    });

    document.querySelectorAll(".loc-book-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-id");
        document.getElementById("res-concept").value = id;
        switchView("reservations");
      });
    });
  }

  // Interactive SVG Map Pin link
  const pins = document.querySelectorAll(".map-pin");
  pins.forEach(pin => {
    pin.addEventListener("click", () => {
      const restId = pin.getAttribute("data-restaurant");
      highlightLocationCard(restId);
    });
  });

  function highlightLocationCard(id) {
    document.querySelectorAll(".location-item-card").forEach(card => {
      if (card.getAttribute("data-restaurant") === id) {
        card.classList.add("highlighted");
        card.scrollIntoView({ behavior: "smooth", block: "nearest" });
      } else {
        card.classList.remove("highlighted");
      }
    });
  }

  // --- Fallback Strategies (Modern Web Guidance Guides) ---

  // 1. Shrinking Header Fallback (JS scroll listener)
  if (!CSS.supports("(animation-timeline: scroll()) and (animation-range: 0% 100%)")) {
    const header = document.getElementById("main-header");
    const initialHeight = 80;
    const finalHeight = 58;
    const scrollDistance = 80;

    window.addEventListener("scroll", () => {
      const scrollY = window.scrollY;
      const scrollPercent = Math.min(1, scrollY / scrollDistance);
      const newHeight = initialHeight - (initialHeight - finalHeight) * scrollPercent;
      
      header.style.height = `${newHeight}px`;
      if (scrollY > 40) {
        header.style.boxShadow = "0 4px 20px rgba(0,0,0,0.15)";
      } else {
        header.style.boxShadow = "none";
      }
    });
  }

  // 2. Scrollability Affordance Hints Fallback (Intersection Observer)
  if (!CSS.supports("container-type", "scroll-state")) {
    const scroller = document.querySelector(".menu-concepts-tabs");
    const topSentinel = document.querySelector(".sentinel-top");
    const bottomSentinel = document.querySelector(".sentinel-bottom");

    if (scroller && topSentinel && bottomSentinel) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.target === topSentinel) {
            // If top sentinel is NOT intersecting, it means we have scrolled down/right
            scroller.classList.toggle("scrolled-down", !entry.isIntersecting);
          }
          if (entry.target === bottomSentinel) {
            // If bottom sentinel is intersecting, it means we reached the bottom/end
            scroller.classList.toggle("can-scroll-down", !entry.isIntersecting);
          }
        });
      }, { root: scroller, threshold: 0.1 });

      observer.observe(topSentinel);
      observer.observe(bottomSentinel);
    }
  }

  // 3. Modal light dismiss click outside dialog
  const setupDialogClickOutsideDismiss = (dialog) => {
    dialog.addEventListener("click", (e) => {
      const rect = dialog.getBoundingClientRect();
      const isInDialog = (
        rect.top <= e.clientY && e.clientY <= rect.top + rect.height &&
        rect.left <= e.clientX && e.clientX <= rect.left + rect.width
      );
      if (!isInDialog) {
        dialog.close();
      }
    });
  };

  setupDialogClickOutsideDismiss(checkoutDialog);
  setupDialogClickOutsideDismiss(successDialog);

});
