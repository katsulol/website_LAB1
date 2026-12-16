(() => {
  const studioWrapper = document.querySelector('.studio-wrapper');
  const roomWall = document.querySelector('.room-wall');
  const radios = document.querySelectorAll('.sr-radio');
  const customPicker = document.getElementById('custom-wall-picker');

  const customCodePill = document.getElementById('custom-code-pill');
  const customLrvBadge = document.getElementById('custom-lrv-badge');
  const customColorName = document.getElementById('custom-color-name');
  const customColorDesc = document.getElementById('custom-color-desc');
  const customColorPairing = document.getElementById('custom-color-pairing');

  const copyColorBtn = document.getElementById('copy-color-btn');
  const saveColorBtn = document.getElementById('save-color-btn');

  const sampleKitBar = document.getElementById('sample-kit-bar');
  const kitCountEl = document.getElementById('kit-count');
  const kitSwatchesEl = document.getElementById('kit-swatches');
  const copyKitBtn = document.getElementById('copy-kit-btn');
  const clearKitBtn = document.getElementById('clear-kit-btn');

  const filterPills = document.querySelectorAll('.filter-pill');
  const searchInput = document.getElementById('deck-search-input');
  const deckCards = document.querySelectorAll('#deck-grid .paint-card');
  const toastEl = document.getElementById('toast');

  const PRESET_MAP = {
    'c-linen': { code: 'TT-04', name: 'Oatmeal Linen', hex: '#EAE3D5', lrv: '76', undertone: 'Soft Greige', finish: 'Eggshell' },
    'c-sage': { code: 'TT-19', name: 'Eucalyptus Mist', hex: '#8FA18E', lrv: '37', undertone: 'Muted Sage', finish: 'Matte' },
    'c-clay': { code: 'TT-27', name: 'Sunbaked Clay', hex: '#C4765C', lrv: '25', undertone: 'Warm Terracotta', finish: 'Limewash' },
    'c-ochre': { code: 'TT-33', name: 'Raw Ochre', hex: '#D1A666', lrv: '43', undertone: 'Golden Mineral', finish: 'Eggshell' },
    'c-harbor': { code: 'TT-42', name: 'Deep Harbor', hex: '#3B5461', lrv: '10', undertone: 'Slate Teal', finish: 'Matte' },
    'c-espresso': { code: 'TT-51', name: 'Smoked Umber', hex: '#463A34', lrv: '6', undertone: 'Dark Espresso', finish: 'Satin' }
  };

  const STORAGE_KEY = 'terraToneSampleKit';
  let activeShade = { ...PRESET_MAP['c-linen'] };
  let sampleKit = loadSampleKit();
  let activeFilter = 'all';
  let toastTimer = null;

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('is-visible');
    }, 2200);
  }

  function estimateLrv(hex) {
    const clean = hex.replace('#', '');
    const r = parseInt(clean.slice(0, 2), 16) / 255;
    const g = parseInt(clean.slice(2, 4), 16) / 255;
    const b = parseInt(clean.slice(4, 6), 16) / 255;
    const linear = [r, g, b].map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
    const luminance = 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
    return Math.round(luminance * 100);
  }

  function clearSelectedCards() {
    deckCards.forEach((card) => card.classList.remove('is-selected'));
  }

  function applyCustomShade(shade) {
    activeShade = shade;
    studioWrapper.classList.add('is-custom-mode');
    roomWall.style.backgroundColor = shade.hex;
    customPicker.value = shade.hex;

    customCodePill.textContent = `${shade.code} · ${shade.hex.toUpperCase()}`;
    customLrvBadge.textContent = `LRV ${shade.lrv}`;
    customColorName.textContent = shade.name;
    customColorDesc.textContent = `${shade.undertone} · ${shade.finish} finish previewed in the Live Room Studio.`;
    customColorPairing.innerHTML = '<strong>Tip:</strong> Save this shade to your Sample Kit or copy its hex code below.';
  }

  // Sync preset radio buttons with JS state
  radios.forEach((radio) => {
    radio.addEventListener('change', () => {
      if (!radio.checked) return;
      const preset = PRESET_MAP[radio.id];
      if (!preset) return;

      activeShade = { ...preset };
      studioWrapper.classList.remove('is-custom-mode');
      roomWall.style.backgroundColor = '';
      customPicker.value = preset.hex;
      clearSelectedCards();

      const matchingCard = document.querySelector(`.paint-card[data-code="${preset.code}"]`);
      if (matchingCard) matchingCard.classList.add('is-selected');
    });
  });

  // Custom color picker input
  customPicker.addEventListener('input', (e) => {
    const hex = e.target.value.toUpperCase();
    radios.forEach((r) => { r.checked = false; });
    clearSelectedCards();

    applyCustomShade({
      code: 'CUSTOM',
      name: 'Custom Studio Tint',
      hex,
      lrv: String(estimateLrv(hex)),
      undertone: 'Bespoke Mix',
      finish: 'Matte'
    });
  });

  // Click any Fan Deck card to preview in the Live Room Studio
  deckCards.forEach((card) => {
    card.addEventListener('click', () => {
      const shade = {
        code: card.dataset.code,
        name: card.dataset.name,
        hex: card.dataset.hex,
        lrv: card.dataset.lrv,
        undertone: card.dataset.undertone,
        finish: card.dataset.finish
      };

      clearSelectedCards();
      card.classList.add('is-selected');

      const matchingRadioId = Object.keys(PRESET_MAP).find(
        (id) => PRESET_MAP[id].code === shade.code
      );

      if (matchingRadioId) {
        const radio = document.getElementById(matchingRadioId);
        radio.checked = true;
        studioWrapper.classList.remove('is-custom-mode');
        roomWall.style.backgroundColor = '';
        customPicker.value = shade.hex;
        activeShade = shade;
      } else {
        radios.forEach((r) => { r.checked = false; });
        applyCustomShade(shade);
      }

      document.getElementById('studio').scrollIntoView({ behavior: 'smooth', block: 'start' });
      showToast(`Previewing ${shade.name} (${shade.code})`);
    });
  });

  // Filter & Search Fan Deck
  function filterDeck() {
    const query = searchInput.value.trim().toLowerCase();
    deckCards.forEach((card) => {
      const categoryMatch = activeFilter === 'all' || card.dataset.category === activeFilter;
      const text = `${card.dataset.name} ${card.dataset.code} ${card.dataset.undertone} ${card.dataset.finish}`.toLowerCase();
      const searchMatch = !query || text.includes(query);
      card.hidden = !(categoryMatch && searchMatch);
    });
  }

  filterPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      filterPills.forEach((p) => p.classList.remove('is-active'));
      pill.classList.add('is-active');
      activeFilter = pill.dataset.filter;
      filterDeck();
    });
  });

  searchInput.addEventListener('input', filterDeck);

  // Copy active color hex
  copyColorBtn.addEventListener('click', async () => {
    const text = `${activeShade.name} (${activeShade.code}) ${activeShade.hex.toUpperCase()}`;
    try {
      await navigator.clipboard.writeText(activeShade.hex.toUpperCase());
      showToast(`Copied ${text}`);
    } catch {
      showToast(`Hex: ${activeShade.hex.toUpperCase()}`);
    }
  });

  // Sample Kit Persistence
  function loadSampleKit() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function persistSampleKit() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(sampleKit));
    } catch {
      // Ignore storage quota / privacy mode errors
    }
  }

  function renderSampleKit() {
    if (sampleKit.length === 0) {
      sampleKitBar.hidden = true;
      return;
    }

    sampleKitBar.hidden = false;
    kitCountEl.textContent = `${sampleKit.length} ${sampleKit.length === 1 ? 'shade' : 'shades'} saved`;
    kitSwatchesEl.innerHTML = '';

    sampleKit.forEach((shade) => {
      const chip = document.createElement('div');
      chip.className = 'kit-chip';
      chip.title = `Preview ${shade.name}`;

      const dot = document.createElement('span');
      dot.className = 'kit-chip-dot';
      dot.style.backgroundColor = shade.hex;

      const label = document.createElement('span');
      label.textContent = `${shade.name} (${shade.hex})`;

      const removeBtn = document.createElement('button');
      removeBtn.type = 'button';
      removeBtn.className = 'kit-chip-remove';
      removeBtn.setAttribute('aria-label', `Remove ${shade.name}`);
      removeBtn.textContent = '×';

      chip.addEventListener('click', (e) => {
        if (e.target === removeBtn) {
          sampleKit = sampleKit.filter((item) => item.hex !== shade.hex);
          persistSampleKit();
          renderSampleKit();
          showToast(`Removed ${shade.name}`);
          return;
        }
        applyCustomShade(shade);
        showToast(`Previewing ${shade.name}`);
      });

      chip.append(dot, label, removeBtn);
      kitSwatchesEl.appendChild(chip);
    });
  }

  saveColorBtn.addEventListener('click', () => {
    const exists = sampleKit.some((item) => item.hex.toUpperCase() === activeShade.hex.toUpperCase());
    if (exists) {
      showToast(`${activeShade.name} is already in your Sample Kit`);
      return;
    }
    sampleKit.push({ ...activeShade, hex: activeShade.hex.toUpperCase() });
    persistSampleKit();
    renderSampleKit();
    showToast(`Saved ${activeShade.name} to Sample Kit`);
  });

  copyKitBtn.addEventListener('click', async () => {
    const summary = sampleKit
      .map((s) => `${s.name} (${s.code}) - ${s.hex}`)
      .join('\n');
    try {
      await navigator.clipboard.writeText(summary);
      showToast('Copied Sample Kit palette to clipboard');
    } catch {
      showToast('Unable to access clipboard');
    }
  });

  clearKitBtn.addEventListener('click', () => {
    sampleKit = [];
    persistSampleKit();
    renderSampleKit();
    showToast('Sample Kit cleared');
  });

  // Initialize saved sample kit on load
  renderSampleKit();
})();
