/* LINE Smart Queue Assistant — Dynamic Presentation Engine Script */

document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('deck-container');
  const viewport = document.getElementById('slide-viewport');
  const counterEl = document.getElementById('slide-counter');
  const progressBar = document.getElementById('progress-bar');
  const prevBtn = document.getElementById('prev-btn');
  const nextBtn = document.getElementById('next-btn');
  const fullscreenBtn = document.getElementById('fullscreen-btn');
  const notesBtn = document.getElementById('notes-btn');
  const langBtn = document.getElementById('lang-btn');
  const notesDrawer = document.getElementById('presenter-notes-drawer');
  const notesContent = document.getElementById('presenter-notes-content');
  const notesDrawerTitle = document.getElementById('notes-drawer-title');
  const closeNotesBtn = document.getElementById('close-notes-btn');
  const dashboardBtn = document.getElementById('dashboard-btn');

  // Multi-phone journey modal elements
  const journeyModal = document.getElementById('journey-phone-modal');
  const journeyStage = document.getElementById('journey-phones-stage');
  const journeyModalTitle = document.getElementById('journey-modal-title');
  const journeyModalCounter = document.getElementById('journey-modal-counter');
  const journeyCloseBtn = document.getElementById('journey-close-btn');
  const journeyPrevPhoneBtn = document.getElementById('journey-prev-phone-btn');
  const journeyNextPhoneBtn = document.getElementById('journey-next-phone-btn');

  // Scope gallery modal elements
  const scopeModal = document.getElementById('scope-gallery-modal');
  const scopeImg = document.getElementById('scope-gallery-img');
  const scopeName = document.getElementById('scope-gallery-name');
  const scopeCounter = document.getElementById('scope-gallery-counter');
  const scopeCloseBtn = document.getElementById('scope-gallery-close-btn');
  const scopePrevBtn = document.getElementById('scope-gallery-prev-btn');
  const scopeNextBtn = document.getElementById('scope-gallery-next-btn');

  // QR zoom modal elements
  const qrZoomModal = document.getElementById('qr-zoom-modal');
  const qrZoomCloseBtn = document.getElementById('qr-zoom-close-btn');
  const qrZoomBranch = document.getElementById('qr-zoom-branch');
  const qrZoomHint = document.getElementById('qr-zoom-hint');
  const qrZoomCopyBtn = document.getElementById('qr-zoom-copy-btn');
  const qrZoomCopyStatus = document.getElementById('qr-zoom-copy-status');

  let currentLang = 'ja'; // default or detected
  let currentConfig = null;
  let slides = [];
  let totalSlides = 0;
  let currentIndex = 0;
  let presenterWindow = null;
  let journeyPhoneCount = 1; // 1 to 4 max
  let currentGalleryType = 'scopeGallery'; // 'problemGallery' or 'scopeGallery'
  let galleryIndex = 0; // 0 to N

  // Determine initial language from query parameter, local storage, or html tag
  function detectInitialLanguage() {
    const urlParams = new URLSearchParams(window.location.search);
    const langParam = urlParams.get('lang');
    if (langParam && (langParam === 'ja' || langParam === 'vi')) {
      return langParam;
    }
    const storedLang = localStorage.getItem('smart_queue_presentation_lang');
    if (storedLang && (storedLang === 'ja' || storedLang === 'vi')) {
      return storedLang;
    }
    const htmlLang = document.documentElement.getAttribute('lang');
    if (htmlLang && (htmlLang === 'ja' || htmlLang === 'vi')) {
      return htmlLang;
    }
    return 'ja';
  }

  // Get configuration object for specified language
  function getConfig(lang) {
    if (lang === 'ja' && window.PRESENTATION_CONFIG_JA) {
      return window.PRESENTATION_CONFIG_JA;
    }
    if (lang === 'vi' && window.PRESENTATION_CONFIG_VI) {
      return window.PRESENTATION_CONFIG_VI;
    }
    return window.PRESENTATION_CONFIG_JA || window.PRESENTATION_CONFIG_VI;
  }

  // Render slides dynamically from config
  function renderPresentation(lang) {
    currentLang = lang;
    localStorage.setItem('smart_queue_presentation_lang', lang);
    currentConfig = getConfig(lang);

    if (!currentConfig) {
      console.error('Presentation configuration not loaded for language:', lang);
      return;
    }

    // Update document metadata
    document.documentElement.lang = currentConfig.meta.lang;
    document.title = currentConfig.meta.title;

    // Update control labels & tooltips
    if (dashboardBtn) dashboardBtn.textContent = currentConfig.meta.controls.dashboardBtn;
    if (prevBtn) prevBtn.title = currentConfig.meta.controls.prevBtnTitle;
    if (nextBtn) nextBtn.title = currentConfig.meta.controls.nextBtnTitle;
    if (notesBtn) notesBtn.title = currentConfig.meta.controls.notesBtnTitle;
    if (fullscreenBtn) fullscreenBtn.title = currentConfig.meta.controls.fullscreenBtnTitle;
    if (langBtn) {
      langBtn.textContent = currentConfig.meta.controls.switchLangBtn;
      langBtn.title = currentConfig.meta.controls.switchLangTitle;
    }
    if (notesDrawerTitle) notesDrawerTitle.textContent = currentConfig.meta.notesDrawerTitle;

    // Render slides HTML into viewport
    if (viewport) {
      let slidesHtml = '';
      currentConfig.slides.forEach((slide) => {
        const cleanTag = slide.tag.replace(/^Slide\s*\d+\s*(?:—|–|-)\s*/i, '');
        let bodyClass = 'slide-body layout-split left-wide';
        let bodyExtraStyle = '';

        if (slide.id === 'slide-3') {
          bodyClass = 'slide-body';
          bodyExtraStyle = 'flex-direction: column; justify-content: space-between; gap: 14px; align-items: stretch;';
        } else if (slide.id === 'slide-7') {
          bodyClass = 'slide-body';
          bodyExtraStyle = 'display: flex; align-items: center; justify-content: center; width: 100%; height: 100%;';
        } else if (slide.id === 'slide-8') {
          bodyClass = 'slide-body';
          bodyExtraStyle = 'align-items: stretch;';
        } else if (slide.id === 'slide-10') {
          bodyClass = 'slide-body layout-split';
          bodyExtraStyle = 'grid-template-columns: 1.15fr 0.85fr; gap: 24px; align-items: center;';
        }

        slidesHtml += `
          <section class="slide" id="${slide.id}">
            <header class="slide-header">
              <div>
                <span class="slide-tag">${cleanTag}</span>
                <h1 class="slide-title" ${slide.id === 'slide-10' ? 'style="font-size: 32px; letter-spacing: -0.02em; color: var(--brand-ink);"' : ''}>${slide.title}</h1>
                <p class="slide-subtitle">${slide.subtitle}</p>
              </div>
              <div style="font-weight: ${slide.id === 'slide-10' ? '800' : '700'}; color: var(--line-green); font-size: ${slide.id === 'slide-10' ? '20px' : '18px'}; letter-spacing: 0.05em; text-transform: uppercase;">
                ${slide.headerBadge}
              </div>
            </header>
            <div class="${bodyClass}" ${bodyExtraStyle ? `style="${bodyExtraStyle}"` : ''}>
              ${slide.bodyHtml}
            </div>
            <div class="speaker-notes-data" style="display:none;">
              ${slide.notes}
            </div>
          </section>
        `;
      });

      // Top-Right Slide indicator badge showing ONLY current slide / total
      const indicatorHtml = `
        <div id="slide-footprints" title="${currentConfig.meta.footprintsLabel || 'Slide'}">
          <span class="indicator-current" id="slide-indicator-current">01</span>
          <span class="indicator-divider">/</span>
          <span class="indicator-total" id="slide-indicator-total">${String(currentConfig.slides.length).padStart(2, '0')}</span>
        </div>
      `;

      viewport.innerHTML = slidesHtml + indicatorHtml;
      if (progressBar) viewport.appendChild(progressBar);
    }

    // Refresh slide element list
    slides = document.querySelectorAll('.slide');
    totalSlides = slides.length;

    // Attach interactive triggers
    setupInteractiveTriggers();

    // Update modal labels
    updateModalLanguage();

    // Go to current slide
    goToSlide(currentIndex, false);
  }

  // Scaling viewport to fit screen maintaining 16:9 ratio
  function autoScaleViewport() {
    if (!viewport) return;
    const targetWidth = 1280;
    const targetHeight = 720;
    const windowWidth = window.innerWidth;
    const windowHeight = window.innerHeight;

    const scaleX = windowWidth / targetWidth;
    const scaleY = windowHeight / targetHeight;
    const scale = Math.min(scaleX, scaleY) * 0.95;

    viewport.style.transform = `scale(${scale})`;
  }

  window.addEventListener('resize', autoScaleViewport);
  autoScaleViewport();

  // Navigate to slide index
  function goToSlide(index, updateHash = true) {
    if (!slides || slides.length === 0) return;
    if (index < 0) index = 0;
    if (index >= totalSlides) index = totalSlides - 1;

    slides.forEach((slide, idx) => {
      slide.classList.remove('active', 'previous');
      if (idx === index) {
        slide.classList.add('active');
      } else if (idx < index) {
        slide.classList.add('previous');
      }
    });

    currentIndex = index;

    // Update Counter & Progress Bar
    const slideNumStr = String(currentIndex + 1).padStart(2, '0');
    const totalNumStr = String(totalSlides).padStart(2, '0');
    if (counterEl) counterEl.textContent = `${slideNumStr} / ${totalNumStr}`;
    if (progressBar) progressBar.style.width = `${((currentIndex + 1) / totalSlides) * 100}%`;

    // Update Top-Right Indicator Badge
    const indicatorCurrent = document.getElementById('slide-indicator-current');
    if (indicatorCurrent) indicatorCurrent.textContent = slideNumStr;

    // Update Presenter Notes
    updatePresenterNotes();

    // Update URL Hash
    if (updateHash) {
      window.location.hash = `slide-${slideNumStr}`;
    }
  }

  function nextSlide() {
    if (currentIndex < totalSlides - 1) {
      goToSlide(currentIndex + 1);
    }
  }

  function prevSlide() {
    if (currentIndex > 0) {
      goToSlide(currentIndex - 1);
    }
  }

  // Hash Navigation Sync
  function parseHash() {
    const hash = window.location.hash;
    const match = hash.match(/#slide-(\d+)/);
    if (match) {
      const slideNum = parseInt(match[1], 10);
      if (slideNum >= 1 && slideNum <= totalSlides) {
        goToSlide(slideNum - 1, false);
        return;
      }
    }
    goToSlide(0, false);
  }

  window.addEventListener('hashchange', parseHash);

  // Presenter Notes Update
  function updatePresenterNotes() {
    if (!slides || slides.length === 0) return;
    const currentSlide = slides[currentIndex];
    if (!currentSlide) return;

    const notesEl = currentSlide.querySelector('.speaker-notes-data');
    const defaultEmpty = currentConfig?.meta?.notesEmpty || 'このスライドには発表者ノートがありません。';
    const notesText = (notesEl && notesEl.innerHTML.trim().length > 0) ? notesEl.innerHTML.trim() : defaultEmpty;

    if (notesContent) {
      notesContent.innerHTML = notesText;
    }

    if (presenterWindow && !presenterWindow.closed) {
      presenterWindow.postMessage({
        type: 'SLIDE_CHANGE',
        slideIndex: currentIndex + 1,
        totalSlides: totalSlides,
        title: currentSlide.querySelector('.slide-title')?.textContent || '',
        notes: notesText
      }, '*');
    }
  }

  // =========================================================================
  // Interactive Triggers Setup
  // =========================================================================
  function setupInteractiveTriggers() {
    // 1. Customer Journey phone trigger (Slide 3)
    const journeyTrigger = document.getElementById('journey-phone-trigger');
    if (journeyTrigger) {
      journeyTrigger.addEventListener('click', () => {
        openJourneyModal();
      });
    }

    // 2. Problem Gallery trigger (Slide 2: 3 images)
    const problemTrigger = document.getElementById('problem-gallery-trigger');
    if (problemTrigger) {
      problemTrigger.addEventListener('click', () => {
        openGalleryModal('problemGallery', 0);
      });
    }

    // 3. Product Scope gallery trigger (Slide 4: 5 images)
    const scopeTrigger = document.getElementById('scope-gallery-trigger');
    if (scopeTrigger) {
      scopeTrigger.addEventListener('click', () => {
        openGalleryModal('scopeGallery', 0);
      });
    }

    // 4. Live Demo QR Code trigger (Slide 8)
    const qrCardTrigger = document.getElementById('qr-card-trigger');
    if (qrCardTrigger) {
      qrCardTrigger.addEventListener('click', () => {
        openQrModal();
      });
    }

    // 5. Make all browser frames and media images on other slides (e.g. Slide 1, 7) zoomable in single-image mode without arrows
    document.querySelectorAll('.slide .browser-frame, .slide .media-container img').forEach(elem => {
      if (elem.id === 'journey-phone-trigger' || elem.closest('#journey-phone-trigger')) return;
      if (elem.id === 'problem-gallery-trigger' || elem.closest('#problem-gallery-trigger')) return;
      if (elem.id === 'scope-gallery-trigger' || elem.closest('#scope-gallery-trigger')) return;
      if (elem.id === 'qr-card-trigger' || elem.closest('#qr-card-trigger')) return;
      elem.style.cursor = 'pointer';
      elem.title = currentConfig?.meta?.lang === 'ja' ? 'クリックで全画面拡大表示' : 'Bấm để phóng to toàn màn hình';
      elem.addEventListener('click', (e) => {
        e.stopPropagation();
        const img = elem.tagName === 'IMG' ? elem : elem.querySelector('img');
        if (img && img.src && !img.src.endsWith('.svg')) {
          openSingleImageModal(img.src, img.alt || '');
        }
      });
    });
  }

  function openSingleImageModal(src, title) {
    if (!scopeModal) return;
    scopeModal.classList.add('open', 'single-mode');
    if (scopeImg) {
      scopeImg.src = src;
      scopeImg.alt = title;
    }
    if (scopeName) scopeName.textContent = title;
  }

  function updateModalLanguage() {
    if (!currentConfig) return;

    // Journey modal
    if (currentConfig.journeyModal) {
      const m = currentConfig.journeyModal;
      if (journeyModalTitle) {
        journeyModalTitle.innerHTML = `<span>${m.title}</span> <span class="badge badge-green" id="journey-modal-counter">${journeyPhoneCount} / 4</span>`;
      }
      if (journeyCloseBtn) journeyCloseBtn.textContent = m.closeBtn;
    }

    // Scope gallery modal
    if (currentConfig.scopeGallery) {
      const g = currentConfig.scopeGallery;
      if (scopeCloseBtn) scopeCloseBtn.textContent = g.closeBtn;
      if (scopeName) scopeName.textContent = g.title;
    }

    // QR Zoom modal
    if (qrZoomBranch) {
      qrZoomBranch.textContent = currentLang === 'ja'
        ? '📍 東京本店 (うどん慎)'
        : '📍 うどん慎';
    }
    if (qrZoomHint) {
      qrZoomHint.textContent = currentLang === 'ja'
        ? '📱 スマホのカメラまたはLINEのQRリーダーで読み取ってください'
        : '📱 Mở Camera hoặc tính năng Quét mã trên ứng dụng LINE để quét';
    }
    if (qrZoomCloseBtn) {
      qrZoomCloseBtn.textContent = currentLang === 'ja' ? '✕ 閉じる (Esc)' : '✕ Đóng (Esc)';
    }
  }

  // =========================================================================
  // Multi-Phone Journey Lightbox Modal Logic
  // =========================================================================
  function renderJourneyPhones(count) {
    if (!journeyStage || !currentConfig || !currentConfig.journeyModal) return;
    journeyPhoneCount = Math.max(1, Math.min(4, count));
    const modalConfig = currentConfig.journeyModal;

    journeyStage.className = `journey-phones-stage count-${journeyPhoneCount}`;

    let phonesHtml = '';
    for (let i = 0; i < journeyPhoneCount; i++) {
      const stepData = modalConfig.steps[i] || modalConfig.steps[0];
      phonesHtml += `
        <div class="journey-phone-item">
          <div class="phone-mockup">
            <div class="phone-header-notch"></div>
            <div class="phone-screen">
              <img src="${stepData.img}" alt="${stepData.title}">
            </div>
          </div>
          <div class="phone-step-label">${stepData.title}</div>
        </div>
      `;
    }
    journeyStage.innerHTML = phonesHtml;

    const counter = document.getElementById('journey-modal-counter');
    if (counter) counter.textContent = `${journeyPhoneCount} / 4`;

    if (journeyPrevPhoneBtn) journeyPrevPhoneBtn.disabled = (journeyPhoneCount <= 1);
    if (journeyNextPhoneBtn) journeyNextPhoneBtn.disabled = (journeyPhoneCount >= 4);
  }

  function openJourneyModal() {
    if (!journeyModal) return;
    journeyModal.classList.add('open');
    renderJourneyPhones(journeyPhoneCount);
  }

  function closeJourneyModal() {
    if (!journeyModal) return;
    journeyModal.classList.remove('open');
  }

  function addJourneyPhone() {
    if (journeyPhoneCount < 4) {
      renderJourneyPhones(journeyPhoneCount + 1);
    }
  }

  function removeJourneyPhone() {
    if (journeyPhoneCount > 1) {
      renderJourneyPhones(journeyPhoneCount - 1);
    }
  }

  if (journeyCloseBtn) journeyCloseBtn.addEventListener('click', closeJourneyModal);
  if (journeyPrevPhoneBtn) journeyPrevPhoneBtn.addEventListener('click', removeJourneyPhone);
  if (journeyNextPhoneBtn) journeyNextPhoneBtn.addEventListener('click', addJourneyPhone);

  if (journeyModal) {
    journeyModal.addEventListener('click', (e) => {
      if (e.target === journeyModal) closeJourneyModal();
    });
  }

  // =========================================================================
  // =========================================================================
  // Gallery Modal Logic (Slide 2: problemGallery, Slide 4: scopeGallery)
  // =========================================================================
  function renderGalleryImage(idx) {
    if (!scopeModal || !currentConfig) return;
    const gallery = currentConfig[currentGalleryType] || currentConfig.scopeGallery;
    if (!gallery || !gallery.images || gallery.images.length === 0) return;
    const totalImgs = gallery.images.length;
    galleryIndex = (idx + totalImgs) % totalImgs;

    const curImgData = gallery.images[galleryIndex];
    if (scopeImg) {
      scopeImg.src = curImgData.img;
      scopeImg.alt = curImgData.title;
    }
    if (scopeName) scopeName.textContent = curImgData.title;
    if (scopeCounter) scopeCounter.textContent = `${galleryIndex + 1} / ${totalImgs}`;
  }

  function openGalleryModal(galleryType = 'scopeGallery', idx = 0) {
    if (!scopeModal) return;
    currentGalleryType = galleryType;
    scopeModal.classList.remove('single-mode');
    scopeModal.classList.add('open');
    renderGalleryImage(idx);
  }

  function openScopeModal(idx = 0) {
    openGalleryModal('scopeGallery', idx);
  }

  function closeGalleryModal() {
    if (!scopeModal) return;
    scopeModal.classList.remove('open', 'single-mode');
  }

  function closeScopeModal() {
    closeGalleryModal();
  }

  function prevGalleryImg() {
    renderGalleryImage(galleryIndex - 1);
  }

  function nextGalleryImg() {
    renderGalleryImage(galleryIndex + 1);
  }

  function prevScopeImg() {
    prevGalleryImg();
  }

  function nextScopeImg() {
    nextGalleryImg();
  }

  if (scopeCloseBtn) scopeCloseBtn.addEventListener('click', closeGalleryModal);
  if (scopePrevBtn) scopePrevBtn.addEventListener('click', prevGalleryImg);
  if (scopeNextBtn) scopeNextBtn.addEventListener('click', nextGalleryImg);

  if (scopeModal) {
    scopeModal.addEventListener('click', (e) => {
      if (e.target === scopeModal) closeGalleryModal();
    });
  }

  // =========================================================================
  // QR Zoom Modal Logic (Slide 8)
  // =========================================================================
  function openQrModal() {
    if (!qrZoomModal) return;
    if (qrZoomCopyStatus) qrZoomCopyStatus.textContent = '';
    qrZoomModal.classList.add('open');
  }

  function closeQrModal() {
    if (!qrZoomModal) return;
    qrZoomModal.classList.remove('open');
  }

  if (qrZoomCloseBtn) qrZoomCloseBtn.addEventListener('click', closeQrModal);
  if (qrZoomCopyBtn && qrZoomCopyStatus) {
    qrZoomCopyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(qrZoomCopyBtn.dataset.copyUrl);
        qrZoomCopyStatus.textContent = currentLang === 'ja'
          ? 'リンクをコピーしました。'
          : 'Đã sao chép liên kết.';
      } catch {
        qrZoomCopyStatus.textContent = currentLang === 'ja'
          ? 'リンクをコピーできませんでした。'
          : 'Không thể sao chép liên kết.';
      }
    });
  }
  if (qrZoomModal) {
    qrZoomModal.addEventListener('click', (e) => {
      if (e.target === qrZoomModal || e.target.classList.contains('qr-zoom-container')) {
        closeQrModal();
      }
    });
  }

  // =========================================================================
  // Fullscreen Mode Management
  // =========================================================================
  function updateFullscreenState() {
    const isFull = !!document.fullscreenElement;
    if (container) {
      container.classList.toggle('is-fullscreen', isFull);
    }
    if (fullscreenBtn) {
      fullscreenBtn.textContent = isFull ? '✕' : '⛶';
      fullscreenBtn.title = isFull ? 'Thu nhỏ (F)' : 'Toàn màn hình (F)';
    }
  }

  document.addEventListener('fullscreenchange', updateFullscreenState);
  document.addEventListener('webkitfullscreenchange', updateFullscreenState);

  function toggleFullscreen() {
    const elem = document.getElementById('deck-container');
    if (!document.fullscreenElement) {
      if (elem.requestFullscreen) {
        elem.requestFullscreen();
      } else if (elem.webkitRequestFullscreen) {
        elem.webkitRequestFullscreen();
      }
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      } else if (document.webkitExitFullscreen) {
        document.webkitExitFullscreen();
      }
    }
  }

  // =========================================================================
  // Keyboard Controls
  // =========================================================================
  document.addEventListener('keydown', (e) => {
    // 1. QR Zoom Modal controls
    if (qrZoomModal && qrZoomModal.classList.contains('open')) {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeQrModal();
        return;
      }
      return;
    }

    // 2. Gallery Modal controls (Slide 2 Problem Gallery or Slide 4 Scope Gallery)
    if (scopeModal && scopeModal.classList.contains('open')) {
      if (scopeModal.classList.contains('single-mode')) {
        if (e.key === 'Escape') {
          e.preventDefault();
          closeGalleryModal();
          return;
        }
        return;
      }
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        nextGalleryImg();
        return;
      }
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prevGalleryImg();
        return;
      }
      if (e.key === 'Escape') {
        e.preventDefault();
        closeGalleryModal();
        return;
      }
      return;
    }

    // 3. Customer Journey Modal controls
    if (journeyModal && journeyModal.classList.contains('open')) {
      if (e.key === 'ArrowRight' || e.key === '+' || e.key === '=') {
        e.preventDefault();
        addJourneyPhone();
        return;
      }
      if (e.key === 'ArrowLeft' || e.key === '-') {
        e.preventDefault();
        removeJourneyPhone();
        return;
      }
      if (e.key === 'Escape') {
        e.preventDefault();
        closeJourneyModal();
        return;
      }
      return;
    }

    // 3. Presentation Slide Controls
    switch (e.key) {
      case 'ArrowRight':
      case 'PageDown':
      case ' ':
        e.preventDefault();
        nextSlide();
        break;

      case 'ArrowLeft':
      case 'PageUp':
        e.preventDefault();
        prevSlide();
        break;

      case 'Home':
        e.preventDefault();
        goToSlide(0);
        break;

      case 'End':
        e.preventDefault();
        goToSlide(totalSlides - 1);
        break;

      case 'f':
      case 'F':
        e.preventDefault();
        toggleFullscreen();
        break;

      case 'p':
      case 'P':
        e.preventDefault();
        togglePresenterMode();
        break;

      case 'l':
      case 'L':
        e.preventDefault();
        toggleLanguage();
        break;

      case 'Escape':
        if (document.fullscreenElement) {
          document.exitFullscreen();
        }
        if (notesDrawer) {
          notesDrawer.classList.remove('open');
        }
        break;
    }
  });

  // Toggle Language
  function toggleLanguage() {
    const nextLang = currentLang === 'vi' ? 'ja' : 'vi';
    renderPresentation(nextLang);
  }

  // Toggle Presenter Drawer
  if (notesBtn && notesDrawer) {
    notesBtn.addEventListener('click', () => {
      notesDrawer.classList.toggle('open');
    });
  }

  if (closeNotesBtn && notesDrawer) {
    closeNotesBtn.addEventListener('click', () => {
      notesDrawer.classList.remove('open');
    });
  }

  // Button Listeners
  if (prevBtn) prevBtn.addEventListener('click', prevSlide);
  if (nextBtn) nextBtn.addEventListener('click', nextSlide);
  if (fullscreenBtn) fullscreenBtn.addEventListener('click', toggleFullscreen);
  if (langBtn) langBtn.addEventListener('click', toggleLanguage);

  // Presenter Window popup
  function togglePresenterMode() {
    if (presenterWindow && !presenterWindow.closed) {
      presenterWindow.focus();
      return;
    }
    presenterWindow = window.open('', 'PresenterConsole', 'width=800,height=600');
    if (presenterWindow) {
      presenterWindow.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
          <title>Presenter Console — LINE Smart Queue Assistant</title>
          <style>
            body { font-family: sans-serif; padding: 24px; background: #0f172a; color: #f8fafc; }
            h2 { color: #06c755; margin-top: 0; }
            .meta { color: #94a3b8; font-size: 14px; margin-bottom: 16px; }
            .notes { background: #1e293b; border-radius: 8px; padding: 16px; font-size: 17px; line-height: 1.6; border-left: 4px solid #06c755; }
            .notes p { margin: 0 0 10px 0; }
            .notes strong { color: #86efac; }
            .notes ul { margin: 0; padding-left: 20px; display: flex; flex-direction: column; gap: 8px; }
          </style>
        </head>
        <body>
          <div class="meta">Slide <span id="p-slide">1</span> / <span id="p-total">--</span></div>
          <h2 id="p-title">--</h2>
          <div class="notes" id="p-notes">--</div>
          <script>
            window.addEventListener('message', (e) => {
              if (e.data && e.data.type === 'SLIDE_CHANGE') {
                document.getElementById('p-slide').textContent = e.data.slideIndex;
                document.getElementById('p-total').textContent = e.data.totalSlides;
                document.getElementById('p-title').textContent = e.data.title;
                document.getElementById('p-notes').innerHTML = e.data.notes;
              }
            });
          </script>
        </body>
        </html>
      `);
      updatePresenterNotes();
    }
  }

  // Initialize
  const initialLang = detectInitialLanguage();
  renderPresentation(initialLang);
  parseHash();
});
