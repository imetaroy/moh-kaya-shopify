document.addEventListener('DOMContentLoaded', () => {

  /* ==========================================
     1. Scroll Audits & Header Tracking
     ========================================== */
  const header = document.getElementById('site-header');
  
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // Intersection Observer for Reveal animations
  const revealElements = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));


  /* ==========================================
     2. Ingredient Spotlight
     ========================================== */
  const ingCards = document.querySelectorAll('.ing-card');
  const canvasContents = document.querySelectorAll('.canvas-content');

  ingCards.forEach(card => {
    const handleActive = () => {
      // Clear current active
      ingCards.forEach(c => c.classList.remove('active'));
      canvasContents.forEach(content => content.classList.remove('active'));

      // Add to selected
      card.classList.add('active');
      const selectedIng = card.getAttribute('data-ing');
      const targetCanvas = document.getElementById(`canvas-${selectedIng}`);
      if (targetCanvas) {
        targetCanvas.classList.add('active');
      }
    };

    card.addEventListener('mouseenter', handleActive);
    card.addEventListener('click', handleActive);
  });


  /* ==========================================
     3. "The Perfect Toast" Spreader Game
     ========================================== */
  const toastBase = document.getElementById('toast-base');
  const jamOverlay = document.getElementById('jam-overlay');
  const knifeCursor = document.getElementById('knife-cursor');
  const toastWidget = document.getElementById('toast-spreader-widget');
  const toastCanvas = document.getElementById('toast-canvas');
  const instructions = document.getElementById('toast-instructions');
  const instructionText = document.getElementById('instruction-text');
  const stepLabel = document.getElementById('toast-step-label');
  const butterSource = document.getElementById('butter-source');
  const placedButter = document.getElementById('placed-butter');
  const successOverlay = document.getElementById('success-overlay');
  const resetBtn = document.getElementById('toast-reset');
  const successBtn = document.getElementById('toast-success-btn');

  let gameState = 'SPREAD'; // SPREAD, BUTTER, SUCCESS
  let jamCoverage = 0; // 0 to 100%

  // Spreading mechanics on mouse move over toast
  const handleSpreadMove = (e) => {
    if (gameState !== 'SPREAD') return;
    
    // Position Knife Cursor
    const rect = toastCanvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    knifeCursor.style.left = `${x}px`;
    knifeCursor.style.top = `${y}px`;
    knifeCursor.style.display = 'block';

    // Spread increase
    jamCoverage += 1.5;
    if (jamCoverage > 100) jamCoverage = 100;

    // Apply circular masking growth from the center
    const maskStr = `radial-gradient(circle, black ${jamCoverage}%, transparent ${jamCoverage + 15}%)`;
    jamOverlay.style.webkitMaskImage = maskStr;
    jamOverlay.style.maskImage = maskStr;

    // Update instruction badge opacity / progress
    if (jamCoverage < 100) {
      instructionText.textContent = `Spreading: ${Math.floor(jamCoverage)}%`;
    } else {
      triggerButterPhase();
    }
  };

  const handleSpreadLeave = () => {
    knifeCursor.style.display = 'none';
  };

  toastBase.addEventListener('mousemove', handleSpreadMove);
  toastBase.addEventListener('mouseleave', handleSpreadLeave);

  // Touch support for mobile toast spread
  toastBase.addEventListener('touchmove', (e) => {
    if (gameState !== 'SPREAD') return;
    e.preventDefault();
    const touch = e.touches[0];
    const rect = toastCanvas.getBoundingClientRect();
    const x = touch.clientX - rect.left;
    const y = touch.clientY - rect.top;

    // Position knife helper
    knifeCursor.style.left = `${x}px`;
    knifeCursor.style.top = `${y}px`;
    knifeCursor.style.display = 'block';

    jamCoverage += 2;
    if (jamCoverage > 100) jamCoverage = 100;

    const maskStr = `radial-gradient(circle, black ${jamCoverage}%, transparent ${jamCoverage + 15}%)`;
    jamOverlay.style.webkitMaskImage = maskStr;
    jamOverlay.style.maskImage = maskStr;

    if (jamCoverage < 100) {
      instructionText.textContent = `Spreading: ${Math.floor(jamCoverage)}%`;
    } else {
      triggerButterPhase();
    }
  });

  toastBase.addEventListener('touchend', handleSpreadLeave);

  const triggerButterPhase = () => {
    gameState = 'BUTTER';
    knifeCursor.style.display = 'none';
    stepLabel.textContent = 'Step 2: Place the Butter';
    instructionText.textContent = 'Drag butter from top right onto the toast!';
    
    // Reveal butter block source
    butterSource.style.display = 'flex';
    butterSource.style.animation = 'scalePop 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
  };

  /* Drag and Drop Events */
  butterSource.addEventListener('dragstart', (e) => {
    if (gameState !== 'BUTTER') return;
    butterSource.classList.add('is-dragging');
    e.dataTransfer.setData('text/plain', 'butter');
  });

  butterSource.addEventListener('dragend', () => {
    butterSource.classList.remove('is-dragging');
  });

  // Enable drops on toast base
  toastBase.addEventListener('dragover', (e) => {
    if (gameState !== 'BUTTER') return;
    e.preventDefault();
  });

  toastBase.addEventListener('drop', (e) => {
    if (gameState !== 'BUTTER') return;
    e.preventDefault();
    placeButterOnToast();
  });

  // Tap-to-place shortcut for mobile/touch users
  butterSource.addEventListener('click', () => {
    if (gameState !== 'BUTTER') return;
    placeButterOnToast();
  });

  const placeButterOnToast = () => {
    butterSource.style.display = 'none';
    placedButter.classList.add('placed');
    gameState = 'SUCCESS';
    stepLabel.textContent = 'Toast Completed!';
    instructionText.textContent = 'Perfect Kopitiam toast!';
    instructions.style.display = 'none';

    // Melt butter slightly
    setTimeout(() => {
      placedButter.classList.add('melting');
    }, 800);

    // Show success dialog
    setTimeout(() => {
      successOverlay.classList.add('active');
    }, 1500);
  };

  // Reset Game
  const resetToastGame = () => {
    gameState = 'SPREAD';
    jamCoverage = 0;
    
    jamOverlay.style.webkitMaskImage = 'radial-gradient(circle, black 0%, transparent 0%)';
    jamOverlay.style.maskImage = 'radial-gradient(circle, black 0%, transparent 0%)';
    
    placedButter.className = 'toast-butter-slice'; // Remove placed and melting
    butterSource.style.display = 'none';
    instructions.style.display = 'flex';
    instructionText.textContent = 'Hover over toast to spread the Kaya!';
    stepLabel.textContent = 'Step 1: Spread the Kaya Jam';
    
    successOverlay.classList.remove('active');
  };

  resetBtn.addEventListener('click', resetToastGame);
  successBtn.addEventListener('click', () => {
    resetToastGame();
    // Scroll smoothly to shop section
    document.getElementById('showcase').scrollIntoView({ behavior: 'smooth' });
  });


  /* ==========================================
     4. Flavor Showcase Selector
     ========================================== */
  const flavorBtns = document.querySelectorAll('.flavor-select-btn');
  const stageImg = document.getElementById('product-stage-img');
  const stageBg = document.getElementById('product-stage-bg');
  
  const productTitle = document.getElementById('product-title');
  const productPrice = document.getElementById('product-price');
  const productComparePrice = document.getElementById('product-compare-price');
  const productDesc = document.getElementById('product-description');

  const flavorsData = {
    pandan: {
      title: 'Pandan Kaya Jam',
      price: '₹600.00',
      comparePrice: '₹700.00',
      img: 'assets/moh_kaya_classic.png',
      bgClass: 'classic',
      desc: 'Our signature recipe. Silky-smooth coconut custard infused with fresh fragrant cold-pressed pandan leaf extract. Fragrant, floral, and deeply satisfying. Perfect on crisp toast with salted butter.'
    },
    mango: {
      title: 'Mango Dessert Kaya Jam',
      price: '₹750.00',
      comparePrice: '₹850.00',
      img: 'assets/moh_kaya_mango.png',
      bgClass: 'golden',
      desc: 'Rich creamy coconut custard infused with premium ripe sweet alphonso mangoes. A gorgeous tropical dessert luxury that will elevate your breakfast pancake and waffle rituals.'
    },
    saffron: {
      title: 'Saffron Kaya Jam',
      price: '₹750.00',
      comparePrice: '₹900.00',
      img: 'assets/moh_kaya_saffron.png',
      bgClass: 'sea-salt',
      desc: 'Fine organic coconut custard gently cooked with premium Kashmiri saffron strands. A rich golden royal delicacy offering an exotic and majestic honeyed aroma that pairs brilliantly with fresh bread.'
    },
    cardamom: {
      title: 'Cardamom Kaya Jam',
      price: '₹450.00',
      comparePrice: '₹550.00',
      img: 'assets/moh_kaya_cardamom.png',
      bgClass: 'classic',
      desc: 'Smooth coconut egg jam slow-cooked with organic freshly crushed green cardamom pods. A warming, aromatic Indian herbal complexity that adds beautiful depth to morning spreads.'
    },
    caramel: {
      title: 'Caramel Kaya Jam',
      price: '₹550.00',
      comparePrice: '₹700.00',
      img: 'assets/moh_kaya_golden.png',
      bgClass: 'golden',
      desc: 'Signature slow-cooked coconut egg jam infused with golden copper-pot caramelized sugar and butter notes. Indulgent, buttery, and rich, offering that perfect toasted finish.'
    }
  };

  flavorBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      flavorBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const selectedFlavor = btn.getAttribute('data-flavor');
      const data = flavorsData[selectedFlavor];

      // Update contents
      productTitle.textContent = data.title;
      productPrice.textContent = data.price;
      productComparePrice.textContent = data.comparePrice;
      productDesc.textContent = data.desc;

      // Swap images & bg
      stageImg.style.opacity = 0;
      stageImg.style.transform = 'scale(0.85) rotate(-5deg)';
      
      setTimeout(() => {
        stageImg.src = data.img;
        stageImg.style.opacity = 1;
        stageImg.style.transform = 'scale(1) rotate(0deg)';
      }, 300);

      // BG class swap
      stageBg.className = `product-stage-bg ${data.bgClass}`;
    });
  });


  /* ==========================================
     5. Bundle Builder & Calculations
     ========================================== */
  const qtyElements = {
    'pandan-qty': document.getElementById('pandan-qty'),
    'mango-qty': document.getElementById('mango-qty'),
    'saffron-qty': document.getElementById('saffron-qty'),
    'cardamom-qty': document.getElementById('cardamom-qty'),
    'caramel-qty': document.getElementById('caramel-qty')
  };

  const bundleDiscountTag = document.getElementById('bundle-discount-tag');
  const grandTotalPrice = document.getElementById('total-bundle-price');
  const cartBadge = document.getElementById('header-cart-count');

  const bundleMinors = document.querySelectorAll('.qty-btn.minus');
  const bundlePluses = document.querySelectorAll('.qty-btn.plus');

  let currentCartCount = 0;
  let giftWrappingAdded = false;

  const calculateBundleTotal = () => {
    const pandanQty = parseInt(qtyElements['pandan-qty'].textContent) || 0;
    const mangoQty = parseInt(qtyElements['mango-qty'].textContent) || 0;
    const saffronQty = parseInt(qtyElements['saffron-qty'].textContent) || 0;
    const cardamomQty = parseInt(qtyElements['cardamom-qty'].textContent) || 0;
    const caramelQty = parseInt(qtyElements['caramel-qty'].textContent) || 0;
    
    const totalQty = pandanQty + mangoQty + saffronQty + cardamomQty + caramelQty;
    
    // Subtotal Calculation (Prices: Pandan ₹600, Mango ₹750, Saffron ₹750, Cardamom ₹450, Caramel ₹550)
    let subtotal = (pandanQty * 600) + (mangoQty * 750) + (saffronQty * 750) + (cardamomQty * 450) + (caramelQty * 550);
    
    if (totalQty >= 3) {
      // 3+ jars bundle: 20% discount
      subtotal = subtotal * 0.8;
      bundleDiscountTag.textContent = 'Save 20% (Exotic Trio Builder)';
      bundleDiscountTag.style.backgroundColor = '#E2F0E7';
      bundleDiscountTag.style.color = '#1A5C37';
    } else if (totalQty === 2) {
      // 2 jars bundle: 10% discount
      subtotal = subtotal * 0.9;
      bundleDiscountTag.textContent = 'Save 10% (Couple Pack)';
      bundleDiscountTag.style.backgroundColor = '#FFF0D4';
      bundleDiscountTag.style.color = '#B5740D';
    } else if (totalQty > 0) {
      bundleDiscountTag.textContent = 'Add 3 for 20% off';
      bundleDiscountTag.style.backgroundColor = '#EAEAEA';
      bundleDiscountTag.style.color = '#555555';
    } else {
      bundleDiscountTag.textContent = 'Customize Bundle';
      bundleDiscountTag.style.backgroundColor = '#EAEAEA';
      bundleDiscountTag.style.color = '#555555';
    }

    // Add luxury gift wrapping fee if enabled!
    if (giftWrappingAdded) {
      subtotal += 150;
    }

    grandTotalPrice.textContent = `₹${subtotal.toLocaleString('en-IN')}.00`;
    return totalQty;
  };

  bundleMinors.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-target');
      const targetEl = qtyElements[targetId];
      let currentVal = parseInt(targetEl.textContent);
      if (currentVal > 0) {
        currentVal--;
        targetEl.textContent = currentVal;
        calculateBundleTotal();
      }
    });
  });

  bundlePluses.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-target');
      const targetEl = qtyElements[targetId];
      let currentVal = parseInt(targetEl.textContent);
      currentVal++;
      targetEl.textContent = currentVal;
      calculateBundleTotal();
    });
  });


  /* ==========================================
     6. Cart State & Dynamic AJAX Interactions
     ========================================== */
  const addToCartTrigger = document.getElementById('add-to-cart-trigger');
  const cartNotification = document.getElementById('cart-notification');
  const cartNotificationSub = document.getElementById('cart-notification-sub');

  addToCartTrigger.addEventListener('click', () => {
    const pandanQty = parseInt(qtyElements['pandan-qty'].textContent) || 0;
    const mangoQty = parseInt(qtyElements['mango-qty'].textContent) || 0;
    const saffronQty = parseInt(qtyElements['saffron-qty'].textContent) || 0;
    const cardamomQty = parseInt(qtyElements['cardamom-qty'].textContent) || 0;
    const caramelQty = parseInt(qtyElements['caramel-qty'].textContent) || 0;
    
    const addedCount = pandanQty + mangoQty + saffronQty + cardamomQty + caramelQty;
    
    if (addedCount === 0) {
      alert('Please add at least 1 jar to your bundle builder!');
      return;
    }

    // Dynamic submit button state animation
    addToCartTrigger.disabled = true;
    addToCartTrigger.textContent = 'Adding to Cart...';
    
    setTimeout(() => {
      // Mock cart success update
      currentCartCount += addedCount;
      cartBadge.textContent = currentCartCount;
      
      // Showcase floating banner alert
      cartNotificationSub.textContent = `Added ${addedCount} jar(s) to your shopping cart.`;
      cartNotification.classList.add('show');
      
      // Revert Button
      addToCartTrigger.disabled = false;
      addToCartTrigger.innerHTML = `
        <svg viewBox="0 0 24 24">
          <path d="M11,9H13V6H16V4H13V1H11V4H8V6H11M7,18A2,2 0 0,0 5,20A2,2 0 0,0 7,22A2,2 0 0,0 9,20A2,2 0 0,0 7,18M17,18A2,2 0 0,0 15,20A2,2 0 0,0 17,22A2,2 0 0,0 19,20A2,2 0 0,0 17,18M7.2,14.63L7.23,14.5L19.3,12.33C20.07,12.2 20.65,11.55 20.65,10.75V6.3L8.85,6.3L7.96,4.4L4.27,4.4L1,4.4V6.3H3L6.6,13.9L5.25,16.3C5.1,16.6 5,16.96 5,17.33A2,2 0 0,0 7,19.3H19V17.4H7.42C7.29,17.4 7.18,17.3 7.18,17.15L7.2,17L8.1,15.4H15.55C16.3,15.4 16.96,15 17.3,14.4L20.88,7.9C21,7.7 21,7.5 21,7.3A0.7,0.7 0 0,0 20.3,6.6H7.1"></path>
        </svg>
        Add Bundle To Cart
      `;

      // Hide Alert
      setTimeout(() => {
        cartNotification.classList.remove('show');
      }, 3500);

    }, 850);
  });

  // Scroll header click behavior helpers
  document.querySelectorAll('header a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      document.querySelector(this.getAttribute('href')).scrollIntoView({
        behavior: 'smooth'
      });
    });
  });

  /* ==========================================
     7. Premium Gifting Customizer
     ========================================== */
  const recipientInput = document.getElementById('gift-recipient-input');
  const messageInput = document.getElementById('gift-message-input');
  
  const previewRecipient = document.getElementById('preview-recipient');
  const previewMessage = document.getElementById('preview-message');
  
  const ribbonSwatches = document.querySelectorAll('.ribbon-swatch-btn');
  const ribbonV = document.getElementById('ribbon-preview-v');
  const ribbonH = document.getElementById('ribbon-preview-h');
  const sealPreview = document.getElementById('wax-seal-preview');
  
  const addGiftWrapBtn = document.getElementById('add-gift-wrap-btn');

  if (recipientInput && messageInput && previewRecipient && previewMessage && addGiftWrapBtn) {
    // Real-time synchronization
    recipientInput.addEventListener('input', () => {
      const val = recipientInput.value.trim();
      previewRecipient.textContent = val ? `For: ${val}` : 'For: Someone Special';
    });

    messageInput.addEventListener('input', () => {
      const val = messageInput.value;
      previewMessage.textContent = val || 'Your handwritten message will appear here...';
    });

    // Ribbon Color Swatches
    ribbonSwatches.forEach(swatch => {
      swatch.addEventListener('click', () => {
        ribbonSwatches.forEach(s => s.classList.remove('active'));
        swatch.classList.add('active');

        const color = swatch.getAttribute('data-color');
        
        // Update preview elements classes
        ribbonV.className = `gift-ribbon-bar gift-ribbon-vertical ${color}`;
        ribbonH.className = `gift-ribbon-bar gift-ribbon-horizontal ${color}`;
        sealPreview.className = `gift-wax-seal ${color}`;
      });
    });

    // Gifting Action Toggle
    addGiftWrapBtn.addEventListener('click', () => {
      giftWrappingAdded = !giftWrappingAdded;
      
      if (giftWrappingAdded) {
        addGiftWrapBtn.innerHTML = `Luxury Gift Wrap Added ✓`;
        addGiftWrapBtn.style.backgroundColor = '#4A7256'; // Premium sage color
        addGiftWrapBtn.style.color = '#FFFFFF';
        
        // Show floating cart alert
        cartNotificationSub.textContent = `Premium Gift wrapping has been successfully added to your order!`;
        cartNotification.classList.add('show');
        setTimeout(() => {
          cartNotification.classList.remove('show');
        }, 3500);
      } else {
        addGiftWrapBtn.innerHTML = `Add Luxury Gift Wrap <span class="gift-wrap-price-badge">+ ₹150.00</span>`;
        addGiftWrapBtn.removeAttribute('style'); // revert to primary
      }
      
      // Re-calculate the grand totals instantly!
      calculateBundleTotal();
    });
  }

  // Calculate start conditions
  calculateBundleTotal();
});