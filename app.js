(() => {
  const APP_VERSION = 48;
  const CUSTOM_MEAL_PREFIX = 'text:';
  const MEAL_SLOTS = [
    { id: 'breakfast', label: 'Breakfast' },
    { id: 'lunch', label: 'Lunch' },
    { id: 'dinner', label: 'Dinner' },
    { id: 'juice', label: 'Juice / Snack' }
  ];
  const PANTRY_STAPLES = [
    { key: 'tomato', label: 'Tomatoes', aliases: ['tomato', 'tomatoes'] },
    { key: 'onion', label: 'Onion', aliases: ['onion', 'red-onion', 'onion-garlic'] },
    { key: 'garlic', label: 'Garlic', aliases: ['garlic', 'garlic-ginger', 'garlic-cumin', 'onion-garlic', 'ginger-garlic'] },
    { key: 'ginger', label: 'Ginger', aliases: ['ginger', 'garlic-ginger', 'ginger-garlic'] },
    { key: 'avocado', label: 'Avocado', aliases: ['avocado', 'feta-or-avocado'] },
    { key: 'eggs', label: 'Eggs', aliases: ['eggs', 'egg'] },
    { key: 'chicken', label: 'Chicken', aliases: ['chicken', 'chicken-breast', 'chicken-pieces'] },
    { key: 'mince', label: 'Beef Mince', aliases: ['beef-mince', 'mince', 'beef-meat'] },
    { key: 'tilapia', label: 'Tilapia', aliases: ['tilapia', 'tilapia-fillet', 'whole-tilapia'] },
    { key: 'black beans', label: 'Black Beans', aliases: ['black-beans', 'black beans'] },
    { key: 'beans', label: 'Red Beans', aliases: ['beans', 'red-beans', 'cooked-beans', 'white-beans', 'black-beans'] },
    { key: 'yogurt', label: 'Plain Yogurt', aliases: ['yogurt'] },
    { key: 'milk', label: "Cow's / Soya Milk", aliases: ['milk', 'soya', 'cow'] },
    { key: 'chia', label: 'Chia Seeds', aliases: ['chia', 'chia-seeds'] },
    { key: 'matooke', label: 'Matooke', aliases: ['matooke'] },
    { key: 'plantain', label: 'Plantain (Gonja)', aliases: ['plantain', 'gonja'] },
    { key: 'cassava', label: 'Cassava', aliases: ['cassava', 'muwogo'] },
    { key: 'irish', label: 'Irish Potatoes', aliases: ['irish-potatoes', 'irish'] },
    { key: 'sweet potato', label: 'Sweet Potato', aliases: ['sweet-potato', 'sweet potato'] },
    { key: 'greens', label: 'Dodo / Sukuma', aliases: ['dodo', 'sukuma', 'nakati', 'lettuce'] },
    { key: 'broccoli', label: 'Broccoli', aliases: ['broccoli'] },
    { key: 'cauliflower', label: 'Cauliflower', aliases: ['cauliflower'] },
    { key: 'zucchini', label: 'Zucchini', aliases: ['courgette', 'zucchini'] },
    { key: 'bell pepper', label: 'Bell Peppers', aliases: ['bell-pepper', 'pepper'] },
    { key: 'cabbage', label: 'Cabbage', aliases: ['cabbage', 'lettuce-cabbage'] },
    { key: 'cucumber', label: 'Cucumber', aliases: ['cucumber'] },
    { key: 'carrots', label: 'Carrots', aliases: ['carrots', 'carrot'] },
    { key: 'pineapple', label: 'Pineapple', aliases: ['pineapple'] },
    { key: 'mango', label: 'Mango', aliases: ['mango'] },
    { key: 'groundnut', label: 'G-Nut / Peanut Butter', aliases: ['gnut-paste', 'groundnut', 'peanut-butter', 'peanut butter'] },
    { key: 'bread', label: 'Brown Bread', aliases: ['whole-bread', 'bread'] },
    { key: 'chapati', label: 'Chapati', aliases: ['chapati', 'samosa-sheets', 'spring-roll-wrappers'] },
    { key: 'citrus', label: 'Lime / Lemon', aliases: ['lime', 'lemon'] },
    { key: 'spaghetti', label: 'Pasta', aliases: ['spaghetti', 'pasta', 'pasta-shapes'] },
    { key: 'rice', label: 'Rice', aliases: ['rice', 'cooked-rice'] },
    { key: 'oats', label: 'Oats', aliases: ['rolled-oats', 'oats'] }
  ];
  const PALETTES = [
    { id: 'sage', label: 'Botanical Sage', dots: ['#1F4E3D', '#D98A1E'], themeColor: '#FBF9F5' },
    { id: 'terracotta', label: 'Terracotta Clay', dots: ['#9A3F26', '#2A5C48'], themeColor: '#FCF8F5' },
    { id: 'mango', label: 'Mango Harvest', dots: ['#B36811', '#2B5E44'], themeColor: '#FCFBF5' },
    { id: 'hibiscus', label: 'Hibiscus Berry', dots: ['#7A2347', '#255E4B'], themeColor: '#FCF8FA' }
  ];

  const data = window.NourishData;
  const icons = window.NourishIcons;

  function toYMD(d) {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function parseYMD(ymd) {
    const [y, m, d] = ymd.split('-').map(Number);
    return new Date(y, (m || 1) - 1, d || 1);
  }

  function getMondayOfWeek(dateObj) {
    const d = new Date(dateObj.getFullYear(), dateObj.getMonth(), dateObj.getDate());
    const dow = (d.getDay() + 6) % 7;
    d.setDate(d.getDate() - dow);
    return d;
  }

  const todayStr = toYMD(new Date());

  const ui = {
    view: 'plan',
    planMode: 'grid',
    discoverMode: 'browse',
    guideMode: 'guide',
    groceryAisleFilter: 'all',
    category: 'all',
    cuisine: 'All',
    goal: '',
    search: '',
    selectedDate: todayStr,
    weekMonday: toYMD(getMondayOfWeek(new Date())),
    showMonthCal: false,
    pickerSlot: 'lunch',
    randomFilter: 'any',
    randomRecipeId: null,
    detailRecipeId: null,
    detailServings: 2,
    wakeLock: null,
    timerInterval: null,
    timers: []
  };

  let appState = window.NourishDB.cloneDefaults();
  const $ = (id) => document.getElementById(id);

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatUgx(val) {
    return `UGX ${Math.round(Number(val) || 0).toLocaleString('en-US')}`;
  }

  function formatAmount(val) {
    const rounded = Math.round(val * 100) / 100;
    if (Math.abs(rounded - Math.round(rounded)) < 0.05) return String(Math.round(rounded));
    return String(Math.round(rounded * 10) / 10);
  }

  function showToast(msg) {
    const el = $('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.add('hidden'), 2600);
  }

  async function persist() {
    appState = await window.NourishDB.saveState(appState);
  }

  function applyPalette(paletteId) {
    const hit = PALETTES.find((p) => p.id === paletteId) || PALETTES[0];
    document.documentElement.setAttribute('data-palette', hit.id);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', hit.themeColor);
  }

  function getRecipeById(id) {
    return data.RECIPES.find((r) => r.id === id) || null;
  }

  function getCategoryLabel(catId) {
    return data.CATEGORIES.find((c) => c.id === catId)?.label || catId;
  }

  function isFavorite(id) {
    return appState.favorites.includes(id);
  }

  async function toggleFavorite(id) {
    if (isFavorite(id)) {
      appState.favorites = appState.favorites.filter((x) => x !== id);
      showToast('Removed from Saved');
    } else {
      appState.favorites = [...appState.favorites, id];
      showToast('Saved to Favorites');
    }
    await persist();
    renderAll();
    if (ui.detailRecipeId === id) renderDetailFavBtn();
  }

  function setView(viewName) {
    ui.view = viewName;
    document.querySelectorAll('.view').forEach((v) => {
      v.classList.toggle('active', v.id === `view-${viewName}`);
    });
    document.querySelectorAll('.nav-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.view === viewName);
    });
    const titles = {
      discover: 'Cookbook',
      plan: 'Meal Planner',
      groceries: 'Market List',
      guide: 'Health Guide'
    };
    $('viewTitle').textContent = titles[viewName] || 'Cookbook';
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  // Pantry matching logic
  function ingredientMatchesPantry(ing, pantryTokens) {
    if (!pantryTokens.length) return false;
    const ingName = ing.name.toLowerCase();
    const ingId = ing.id.toLowerCase();
    for (const token of pantryTokens) {
      const t = token.toLowerCase().trim();
      if (!t) continue;
      const staple = PANTRY_STAPLES.find((s) => s.key === t || s.label.toLowerCase() === t);
      if (staple) {
        if (staple.aliases.some((a) => ingId.includes(a) || ingName.includes(a.replace('-', ' ')))) {
          return true;
        }
      }
      if (ingName.includes(t) || ingId.includes(t.replace(/\s+/g, '-'))) {
        return true;
      }
    }
    return false;
  }

  function getPantryMatchInfo(recipe) {
    const tokens = appState.pantryHave || [];
    const matched = [];
    const missing = [];
    for (const ing of recipe.ingredients) {
      if (ingredientMatchesPantry(ing, tokens)) matched.push(ing);
      else missing.push(ing);
    }
    const total = recipe.ingredients.length || 1;
    return {
      matched,
      missing,
      matchedCount: matched.length,
      missingCount: missing.length,
      ratio: matched.length / total
    };
  }

  function getFilteredRecipes() {
    const q = ui.search.trim().toLowerCase();
    return data.RECIPES.filter((r) => {
      if (ui.category !== 'all' && r.category !== ui.category) return false;
      if (ui.cuisine && ui.cuisine !== 'All' && (r.cuisine || 'Ugandan') !== ui.cuisine) return false;
      if (ui.goal && !r.tags.includes(ui.goal)) return false;
      if (!q) return true;
      const haystack = [
        r.title,
        r.subtitle,
        r.cuisine || 'Ugandan',
        r.category,
        ...r.tags,
        ...r.ingredients.map((i) => i.name)
      ].join(' ').toLowerCase();
      return haystack.includes(q);
    });
  }

  function renderRecipeCard(r, matchInfo = null, idx = 99) {
    const saved = isFavorite(r.id);
    let matchHtml = '';
    if (matchInfo && (appState.pantryHave || []).length > 0) {
      if (matchInfo.missingCount === 0) {
        matchHtml = `<div class="match-bar ready">All ${matchInfo.matchedCount} ingredients ready</div>`;
      } else {
        const missingNames = matchInfo.missing.slice(0, 2).map((m) => m.name.split('(')[0].trim()).join(', ');
        const extra = matchInfo.missingCount > 2 ? ` +${matchInfo.missingCount - 2}` : '';
        matchHtml = `
          <div class="match-bar partial">
            <span>Have ${matchInfo.matchedCount}/${r.ingredients.length} · Need ${escapeHtml(missingNames)}${extra}</span>
            <button class="match-missing-btn" type="button" data-add-missing="${escapeHtml(r.id)}">+ Add Missing</button>
          </div>
        `;
      }
    }

    const imgLoadingAttr = idx < 6 ? 'fetchpriority="high"' : 'loading="lazy"';
    return `
      <article class="recipe-card" data-open-recipe="${escapeHtml(r.id)}">
        <div class="recipe-thumb">
          <img src="${escapeHtml(r.image)}" alt="${escapeHtml(r.title)}" width="640" height="480" decoding="async" ${imgLoadingAttr} />
          <button class="card-fav-btn ${saved ? 'saved' : ''}" type="button" data-fav-id="${escapeHtml(r.id)}" aria-label="Save ${escapeHtml(r.title)}">
            ${icons.get(saved ? 'heartFilled' : 'heart')}
          </button>
          <span class="time-pill">${icons.get('clock')} ${r.totalMinutes} min</span>
        </div>
        <div class="recipe-card-body">
          <span class="recipe-cat-label">${escapeHtml(r.cuisine ? `${r.cuisine} · ${getCategoryLabel(r.category)}` : getCategoryLabel(r.category))}</span>
          <h3 class="recipe-card-title">${escapeHtml(r.title)}</h3>
          <p class="recipe-card-sub">${escapeHtml(r.subtitle)}</p>
          ${matchHtml}
          <div class="card-tags">
            ${r.tags.slice(0, 2).map((t) => `<span class="mini-tag">${escapeHtml(t)}</span>`).join('')}
          </div>
        </div>
      </article>
    `;
  }

  function renderDiscover() {
    const isKitchen = ui.discoverMode === 'kitchen';
    $('modeBrowseBtn').classList.toggle('active', !isKitchen);
    $('modeKitchenBtn').classList.toggle('active', isKitchen);
    $('browseControls').classList.toggle('hidden', isKitchen);
    $('kitchenPanel').classList.toggle('hidden', !isKitchen);

    const pantryCount = (appState.pantryHave || []).length;
    $('pantryCountBadge').textContent = String(pantryCount);
    $('pantryCountBadge').classList.toggle('hidden', pantryCount === 0);

    if (isKitchen) {
      $('spotlightCard').classList.add('hidden');
      const customTokens = (appState.pantryHave || []).filter(
        (t) => !PANTRY_STAPLES.some((s) => s.key === t)
      );
      const stapleChips = PANTRY_STAPLES.map((s) => {
        const active = (appState.pantryHave || []).includes(s.key);
        return `<button class="pantry-chip ${active ? 'active' : ''}" type="button" data-toggle-pantry="${escapeHtml(s.key)}">${escapeHtml(s.label)}</button>`;
      }).join('');
      const customChips = customTokens.map((t) =>
        `<button class="pantry-chip active" type="button" data-toggle-pantry="${escapeHtml(t)}">${escapeHtml(t)} &times;</button>`
      ).join('');
      $('pantryStaplesGrid').innerHTML = stapleChips + customChips;

      if (pantryCount === 0) {
        $('recipeGridHeading').textContent = 'Select what you have';
        $('recipeCountLabel').textContent = '0 selected';
        $('recipeGrid').innerHTML = `<div class="empty-state">Tap ingredients above (like Tomatoes, Eggs, Tilapia, Matooke) to see dishes you can make right now.</div>`;
        return;
      }

      const scored = data.RECIPES
        .map((r) => ({ recipe: r, match: getPantryMatchInfo(r) }))
        .filter((x) => x.match.matchedCount > 0)
        .sort((a, b) => {
          if (a.match.missingCount !== b.match.missingCount) {
            return a.match.missingCount - b.match.missingCount;
          }
          return b.match.ratio - a.match.ratio;
        });

      const readyCount = scored.filter((x) => x.match.missingCount === 0).length;
      $('recipeGridHeading').textContent = readyCount ? `Ready to Cook (${readyCount})` : 'Best Matches';
      $('recipeCountLabel').textContent = `${scored.length} matches`;
      $('recipeGrid').innerHTML = scored.length
        ? scored.map((x, idx) => renderRecipeCard(x.recipe, x.match, idx)).join('')
        : `<div class="empty-state">No exact matches for those items yet — try adding one staple like Onion, Tomatoes, or Eggs.</div>`;
      return;
    }

    $('categoryTabs').innerHTML = data.CATEGORIES.map((cat) => `
      <button class="chip-btn ${ui.category === cat.id ? 'active' : ''}" type="button" data-cat="${escapeHtml(cat.id)}">
        ${escapeHtml(cat.label)}
      </button>
    `).join('');

    const cuisines = data.CUISINES || ['All', 'Ugandan', 'Mediterranean', 'Italian', 'Asian'];
    if ($('cuisineTabs')) {
      $('cuisineTabs').innerHTML = cuisines.map((c) => `
        <button class="chip-btn ${ui.cuisine === c ? 'active' : ''}" type="button" data-cuisine="${escapeHtml(c)}">
          ${escapeHtml(c === 'All' ? 'All Cuisines' : c)}
        </button>
      `).join('');
    }

    $('goalTabs').innerHTML = data.HEALTH_GOALS.map((g) => `
      <button class="chip-btn ${ui.goal === g ? 'active' : ''}" type="button" data-goal="${escapeHtml(g)}">
        ${escapeHtml(g)}
      </button>
    `).join('');

    const extraCount = (ui.cuisine !== 'All' ? 1 : 0) + (ui.goal ? 1 : 0);
    const badgeEl = $('activeFilterCount');
    if (badgeEl) {
      badgeEl.textContent = String(extraCount);
      badgeEl.classList.toggle('hidden', extraCount === 0);
    }
    const toggleBtn = $('toggleFiltersBtn');
    if (toggleBtn) {
      toggleBtn.classList.toggle('active', extraCount > 0 || Boolean(ui.filtersOpen));
      toggleBtn.setAttribute('aria-expanded', ui.filtersOpen ? 'true' : 'false');
    }
    $('moreFiltersDrawer')?.classList.toggle('hidden', !ui.filtersOpen);
    $('resetExtraFiltersBtn')?.classList.toggle('hidden', extraCount === 0);

    const showSpotlight = ui.category === 'all' && ui.cuisine === 'All' && !ui.goal && !ui.search.trim();
    const spotlightEl = $('spotlightCard');
    if (showSpotlight && data.RECIPES.length) {
      const dayIdx = Math.floor(Date.now() / 86400000) % data.RECIPES.length;
      const pick = data.RECIPES[dayIdx];
      spotlightEl.classList.remove('hidden');
      spotlightEl.dataset.openRecipe = pick.id;
      spotlightEl.innerHTML = `
        <div class="spotlight-media">
          <img src="${escapeHtml(pick.image)}" alt="${escapeHtml(pick.title)}" width="640" height="480" decoding="async" fetchpriority="high" />
          <div class="spotlight-scrim"></div>
          <div class="spotlight-overlay">
            <span class="spotlight-badge">Today's Fresh Pick · ${pick.totalMinutes} min</span>
            <h2 class="spotlight-title">${escapeHtml(pick.title)}</h2>
            <p class="spotlight-sub">${escapeHtml(pick.healthNote)}</p>
          </div>
        </div>
      `;
    } else {
      spotlightEl.classList.add('hidden');
    }

    const list = getFilteredRecipes();
    $('recipeGridHeading').textContent = ui.category === 'all' ? 'All Recipes' : getCategoryLabel(ui.category);
    $('recipeCountLabel').textContent = `${list.length} ${list.length === 1 ? 'dish' : 'dishes'}`;
    $('recipeGrid').innerHTML = list.length
      ? list.map((r, idx) => renderRecipeCard(r, null, idx)).join('')
      : `<div class="empty-state">No dishes match that filter yet. Try clearing the search or health tag.</div>`;
  }

  // Meal Calendar helpers
  function isCustomMeal(entry) {
    return typeof entry === 'string' && entry.startsWith(CUSTOM_MEAL_PREFIX);
  }

  function getMealTitle(entry) {
    if (isCustomMeal(entry)) return entry.slice(CUSTOM_MEAL_PREFIX.length);
    return getRecipeById(entry)?.title || '';
  }

  function getDayRecord(ymd) {
    const rec = appState.calendarPlan[ymd];
    return {
      breakfast: Array.isArray(rec?.breakfast) ? rec.breakfast : [],
      lunch: Array.isArray(rec?.lunch) ? rec.lunch : [],
      dinner: Array.isArray(rec?.dinner) ? rec.dinner : [],
      juice: Array.isArray(rec?.juice) ? rec.juice : []
    };
  }

  function getWeekMeta(mondayYmd) {
    const meta = appState.weekMeta?.[mondayYmd];
    return {
      budgetUgx: Number(meta?.budgetUgx) || 0,
      notes: typeof meta?.notes === 'string' ? meta.notes : ''
    };
  }

  function renderTodayHero() {
    const todayDate = parseYMD(todayStr);
    const titleEl = $('todayHeroTitle');
    if (titleEl) {
      titleEl.textContent = todayDate.toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'short',
        day: 'numeric'
      });
    }
    const dot = $('reminderStatusDot');
    if (dot) {
      dot.classList.toggle('active', Boolean(appState.settings.reminders?.enabled));
    }

    const listEl = $('todayMealsList');
    if (!listEl) return;

    const rec = getDayRecord(todayStr);
    const doneMap = appState.mealDone?.[todayStr] || {};
    const mainSlots = MEAL_SLOTS.filter((s) => s.id !== 'juice' || rec.juice.length > 0);

    listEl.innerHTML = mainSlots.map((slot) => {
      const entries = rec[slot.id] || [];
      const isDone = Boolean(doneMap[slot.id]);
      const names = entries.map(getMealTitle).filter(Boolean);
      const summary = names.length ? names.join(' · ') : 'Nothing planned yet';
      const firstRecipe = entries.find((e) => !isCustomMeal(e) && getRecipeById(e));

      return `
        <div class="today-meal-row ${isDone ? 'is-done' : ''}">
          <button class="today-done-btn ${isDone ? 'checked' : ''}" type="button" data-toggle-done="${slot.id}" aria-label="Mark ${escapeHtml(slot.label)} done">
            ${isDone ? '&#10003;' : ''}
          </button>
          <div class="today-meal-text" ${firstRecipe ? `data-open-recipe="${escapeHtml(firstRecipe)}"` : `data-pick-for-date="${todayStr}" data-pick-slot="${slot.id}"`}>
            <span class="today-slot-tag">${escapeHtml(slot.label === 'Dinner' ? 'Supper' : slot.label)}</span>
            <strong class="today-meal-name ${names.length ? '' : 'empty'}">${escapeHtml(summary)}</strong>
          </div>
          <button class="day-add-btn" type="button" data-pick-for-date="${todayStr}" data-pick-slot="${slot.id}" aria-label="Edit ${escapeHtml(slot.label)}">
            ${icons.get('plus')}
          </button>
        </div>
      `;
    }).join('');
  }

  function renderWeekGrid() {
    const gridEl = $('weekGridTable');
    if (!gridEl) return;
    const week = getWeekDates(ui.weekMonday);
    const cols = [
      { id: 'breakfast', label: 'Breakfast' },
      { id: 'lunch', label: 'Lunch' },
      { id: 'dinner', label: 'Supper' }
    ];

    const headerHtml = `
      <div class="wg-row wg-header">
        <div class="wg-day-cell">Day</div>
        ${cols.map((c) => `<div class="wg-head-cell">${c.label}</div>`).join('')}
      </div>
    `;

    const rowsHtml = week.map(({ date, ymd }) => {
      const rec = getDayRecord(ymd);
      const isToday = ymd === todayStr;
      const dayShort = date.toLocaleDateString('en-US', { weekday: 'short' }).toUpperCase();
      const dayNum = date.getDate();

      const cellsHtml = cols.map((c) => {
        const entries = rec[c.id] || [];
        const labels = entries.map(getMealTitle).filter(Boolean);
        return `
          <button class="wg-cell ${labels.length ? 'filled' : ''}" type="button" data-pick-for-date="${ymd}" data-pick-slot="${c.id}">
            ${labels.length ? escapeHtml(labels.join(' + ')) : '<span class="wg-empty">+ Add</span>'}
          </button>
        `;
      }).join('');

      return `
        <div class="wg-row ${isToday ? 'is-today' : ''}">
          <div class="wg-day-cell" data-select-date="${ymd}">
            <strong>${dayShort}</strong>
            <small>${dayNum}</small>
          </div>
          ${cellsHtml}
        </div>
      `;
    }).join('');

    gridEl.innerHTML = headerHtml + rowsHtml;

    const meta = getWeekMeta(ui.weekMonday);
    const budgetInput = $('weekBudgetInput');
    if (budgetInput && document.activeElement !== budgetInput) {
      budgetInput.value = meta.budgetUgx > 0 ? String(meta.budgetUgx) : '';
    }
    const notesInput = $('weekNotesInput');
    if (notesInput && document.activeElement !== notesInput) {
      notesInput.value = meta.notes;
    }
  }

  function dayHasMeals(ymd) {
    const r = getDayRecord(ymd);
    return r.breakfast.length + r.lunch.length + r.dinner.length + r.juice.length > 0;
  }

  function getWeekDates(mondayYmd) {
    const start = parseYMD(mondayYmd);
    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i);
      return { date: d, ymd: toYMD(d) };
    });
  }

  function renderMonthCalendar() {
    const box = $('monthCalendarBox');
    box.classList.toggle('hidden', !ui.showMonthCal);
    $('calMonthToggleBtn').classList.toggle('active', ui.showMonthCal);
    if (!ui.showMonthCal) return;

    const ref = parseYMD(ui.selectedDate);
    const y = ref.getFullYear();
    const m = ref.getMonth();
    const monthLabel = ref.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
    const first = new Date(y, m, 1);
    const startOffset = (first.getDay() + 6) % 7;
    const gridStart = new Date(y, m, 1 - startOffset);

    const cells = Array.from({ length: 42 }, (_, idx) => {
      const d = new Date(gridStart.getFullYear(), gridStart.getMonth(), gridStart.getDate() + idx);
      const ymd = toYMD(d);
      const isOther = d.getMonth() !== m;
      const isSelected = ymd === ui.selectedDate;
      const hasDot = dayHasMeals(ymd);
      return `
        <button class="month-cell ${isOther ? 'other-month' : ''} ${isSelected ? 'active' : ''}" type="button" data-select-date="${ymd}">
          <span>${d.getDate()}</span>
          ${hasDot ? '<span class="day-dot"></span>' : ''}
        </button>
      `;
    }).join('');

    box.innerHTML = `
      <div class="month-cal-title">${escapeHtml(monthLabel)}</div>
      <div class="month-cal-grid">
        <span class="month-dow">M</span><span class="month-dow">T</span><span class="month-dow">W</span>
        <span class="month-dow">T</span><span class="month-dow">F</span><span class="month-dow">S</span><span class="month-dow">S</span>
        ${cells}
      </div>
    `;
  }

  function renderPlan() {
    renderTodayHero();

    const week = getWeekDates(ui.weekMonday);
    const firstLbl = week[0].date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    const lastLbl = week[6].date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    $('calRangeLabel').textContent = `${firstLbl} – ${lastLbl}`;

    const isGrid = ui.planMode === 'grid';
    $('planModeDayBtn')?.classList.toggle('active', !isGrid);
    $('planModeGridBtn')?.classList.toggle('active', isGrid);
    $('planDayContainer')?.classList.toggle('hidden', isGrid);
    $('planWeekGridContainer')?.classList.toggle('hidden', !isGrid);

    if (isGrid) {
      renderWeekGrid();
    }

    renderMonthCalendar();

    $('weekStrip').innerHTML = week.map(({ date, ymd }) => {
      const dow = date.toLocaleDateString('en-US', { weekday: 'short' });
      const active = ymd === ui.selectedDate;
      const isToday = ymd === todayStr;
      const has = dayHasMeals(ymd);
      return `
        <button class="week-day-pill ${active ? 'active' : ''} ${isToday ? 'today' : ''}" type="button" data-select-date="${ymd}">
          <small>${dow}</small>
          <strong>${date.getDate()}</strong>
          ${has ? '<span class="day-dot"></span>' : ''}
        </button>
      `;
    }).join('');

    const selDateObj = parseYMD(ui.selectedDate);
    const selHeading = selDateObj.toLocaleDateString('en-US', { weekday: 'long', day: 'numeric', month: 'short' });
    $('selectedDayTitle').textContent = ui.selectedDate === todayStr ? `${selHeading} · Today` : selHeading;

    const dayRec = getDayRecord(ui.selectedDate);
    $('daySlotsContainer').innerHTML = MEAL_SLOTS.map((slot) => {
      const ids = dayRec[slot.id] || [];
      const itemsHtml = ids.map((entry, idx) => {
        if (isCustomMeal(entry)) {
          return `
            <div class="slot-meal-row slot-custom-row">
              <div class="slot-custom-badge">Quick</div>
              <div class="slot-meal-info">
                <strong>${escapeHtml(getMealTitle(entry))}</strong>
                <span>Custom meal</span>
              </div>
              <button class="day-meal-remove" type="button" data-remove-slot="${slot.id}" data-remove-idx="${idx}" aria-label="Remove">&times;</button>
            </div>
          `;
        }
        const r = getRecipeById(entry);
        if (!r) return '';
        return `
          <div class="slot-meal-row">
            <img src="${escapeHtml(r.image)}" alt="" />
            <div class="slot-meal-info" data-open-recipe="${escapeHtml(r.id)}">
              <strong>${escapeHtml(r.title)}</strong>
              <span>${r.totalMinutes} min · ${r.nutrition.kcal} kcal</span>
            </div>
            <button class="day-meal-remove" type="button" data-remove-slot="${slot.id}" data-remove-idx="${idx}" aria-label="Remove">&times;</button>
          </div>
        `;
      }).join('');

      return `
        <div class="meal-slot-card">
          <div class="meal-slot-head">
            <span class="meal-slot-label">${escapeHtml(slot.label)}</span>
            <button class="day-add-btn" type="button" data-pick-for-slot="${slot.id}" aria-label="Add ${escapeHtml(slot.label)}">
              ${icons.get('plus')}
            </button>
          </div>
          <div class="meal-slot-items">
            ${itemsHtml || '<span class="muted-label">Nothing planned yet</span>'}
          </div>
        </div>
      `;
    }).join('');

    const favRecipes = appState.favorites.map(getRecipeById).filter(Boolean);
    $('favCountLabel').textContent = `${favRecipes.length} saved`;
    $('favoritesGrid').innerHTML = favRecipes.length
      ? favRecipes.map((r, idx) => renderRecipeCard(r, null, idx)).join('')
      : `<div class="empty-state">Tap the heart on any salad, meal, breakfast, or juice to keep your go-to dishes right here.</div>`;
  }

  const QUICK_GROCERY_STAPLES = [
    { id: 'staple_tomatoes', name: 'Tomatoes', qtyText: '1 heap / kg', aisle: 'produce', estUgx: 3000 },
    { id: 'staple_onions', name: 'Red Onions', qtyText: '1 heap / kg', aisle: 'produce', estUgx: 3000 },
    { id: 'staple_garlic', name: 'Garlic & Ginger', qtyText: '1 bundle', aisle: 'produce', estUgx: 2000 },
    { id: 'staple_avocado', name: 'Avocados', qtyText: '3 pcs', aisle: 'produce', estUgx: 3500 },
    { id: 'staple_lime', name: 'Limes / Lemons', qtyText: '4 pcs', aisle: 'produce', estUgx: 2000 },
    { id: 'staple_greens', name: 'Dodo / Sukuma / Nakati', qtyText: '2 bunches', aisle: 'greens', estUgx: 2000 },
    { id: 'staple_coriander', name: 'Fresh Coriander (Dhania)', qtyText: '1 bunch', aisle: 'greens', estUgx: 1000 },
    { id: 'staple_eggs', name: 'Farm Eggs', qtyText: '1/2 tray (15)', aisle: 'protein', estUgx: 7500 },
    { id: 'staple_chicken', name: 'Chicken Breast / Thighs', qtyText: '500 g', aisle: 'protein', estUgx: 12000 },
    { id: 'staple_tilapia', name: 'Fresh Tilapia', qtyText: '1 whole / fillets', aisle: 'protein', estUgx: 20000 },
    { id: 'staple_mince', name: 'Lean Beef Mince', qtyText: '500 g', aisle: 'protein', estUgx: 12000 },
    { id: 'staple_yogurt', name: 'Plain Yogurt', qtyText: '500 ml', aisle: 'protein', estUgx: 5500 },
    { id: 'staple_milk', name: "Cow's / Soya Milk", qtyText: '1 liter', aisle: 'protein', estUgx: 4500 },
    { id: 'staple_matooke', name: 'Matooke', qtyText: '1 cluster', aisle: 'produce', estUgx: 6000 },
    { id: 'staple_irish', name: 'Irish Potatoes', qtyText: '2 kg', aisle: 'produce', estUgx: 5000 },
    { id: 'staple_sweetpot', name: 'Sweet Potatoes', qtyText: '1 heap', aisle: 'produce', estUgx: 3000 },
    { id: 'staple_beans', name: 'Black / Red Beans', qtyText: '1 kg', aisle: 'grains', estUgx: 5000 },
    { id: 'staple_chia', name: 'Chia Seeds', qtyText: '1 pack', aisle: 'grains', estUgx: 8000 }
  ];

  const QUICK_FRUIT_STAPLES = [
    { id: 'fruit_bananas', name: 'Sweet Bananas (Bogoya)', qtyText: '1 bunch', aisle: 'produce', estUgx: 3000, core: true },
    { id: 'fruit_mangoes', name: 'Ripe Mangoes', qtyText: '3 pcs', aisle: 'produce', estUgx: 3500, core: true },
    { id: 'fruit_pineapple', name: 'Sweet Pineapple', qtyText: '1 large', aisle: 'produce', estUgx: 4000, core: true },
    { id: 'fruit_pawpaw', name: 'Ripe Pawpaw (Papaya)', qtyText: '1 medium', aisle: 'produce', estUgx: 3500, core: true },
    { id: 'fruit_watermelon', name: 'Watermelon', qtyText: '1 medium', aisle: 'produce', estUgx: 5000, core: true },
    { id: 'fruit_passion', name: 'Passion Fruits', qtyText: '10 pcs', aisle: 'produce', estUgx: 3000, core: true },
    { id: 'fruit_oranges', name: 'Oranges / Tangerines', qtyText: '6 pcs', aisle: 'produce', estUgx: 3000, core: true },
    { id: 'fruit_apples', name: 'Crisp Green / Red Apples', qtyText: '4 pcs', aisle: 'produce', estUgx: 5000, core: false },
    { id: 'fruit_soursop', name: 'Soursop (Kitafeeri)', qtyText: '1 ripe', aisle: 'produce', estUgx: 4000, core: false },
    { id: 'fruit_gonja', name: 'Sweet Plantains (Gonja)', qtyText: '4 fingers', aisle: 'produce', estUgx: 4000, core: false },
    { id: 'fruit_grapes', name: 'Grapes / Fresh Berries', qtyText: '1 punnet', aisle: 'produce', estUgx: 7000, core: false },
    { id: 'fruit_tamarind', name: 'Tamarind (Nkoggo)', qtyText: '1 pack', aisle: 'produce', estUgx: 2000, core: false }
  ];

  const FRUIT_KEYWORDS = ['banana', 'mango', 'pineapple', 'pawpaw', 'papaya', 'watermelon', 'passion', 'orange', 'tangerine', 'apple', 'soursop', 'kitafeeri', 'grape', 'berr', 'gonja', 'plantain', 'tamarind', 'nkoggo', 'fruit'];

  function isFruitGroceryItem(item) {
    const hay = `${item.key || ''} ${item.name || ''}`.toLowerCase();
    return hay.startsWith('fruit_') || FRUIT_KEYWORDS.some((kw) => hay.includes(kw));
  }

  const QUICK_SPICE_STAPLES = [
    { id: 'spice_cumin', name: 'Cumin (Ground/Seeds)', qtyText: '1 jar/pack', aisle: 'pantry', estUgx: 3000, core: true },
    { id: 'spice_turmeric', name: 'Turmeric (Ground/Root)', qtyText: '1 jar/pack', aisle: 'pantry', estUgx: 3000, core: true },
    { id: 'spice_paprika', name: 'Paprika', qtyText: '1 jar/pack', aisle: 'pantry', estUgx: 3000, core: true },
    { id: 'spice_thyme', name: 'Dried Thyme', qtyText: '1 jar/pack', aisle: 'pantry', estUgx: 3000, core: true },
    { id: 'spice_oregano', name: 'Dried Oregano', qtyText: '1 jar/pack', aisle: 'pantry', estUgx: 3000, core: true },
    { id: 'spice_blackpepper', name: 'Black Pepper', qtyText: '1 jar/pack', aisle: 'pantry', estUgx: 3000, core: true },
    { id: 'spice_cinnamon', name: 'Cinnamon (Ground/Sticks)', qtyText: '1 pack', aisle: 'pantry', estUgx: 3500, core: true },
    { id: 'spice_cardamom', name: 'Cardamom Pods', qtyText: '1 pack', aisle: 'pantry', estUgx: 4000, core: false },
    { id: 'spice_cloves', name: 'Whole Cloves', qtyText: '1 pack', aisle: 'pantry', estUgx: 3000, core: false },
    { id: 'spice_pilau', name: 'Pilau Masala / Curry', qtyText: '1 pack', aisle: 'pantry', estUgx: 3500, core: true },
    { id: 'spice_hibiscus', name: 'Dried Hibiscus (Sobolo)', qtyText: '1 pack', aisle: 'pantry', estUgx: 3000, core: false },
    { id: 'spice_rosemary', name: 'Fresh Rosemary', qtyText: '1 bunch', aisle: 'greens', estUgx: 1000, core: false },
    { id: 'spice_mint', name: 'Fresh Garden Mint', qtyText: '1 bunch', aisle: 'greens', estUgx: 1000, core: false },
    { id: 'spice_kisubi', name: 'Fresh Lemongrass (Kisubi)', qtyText: '1 bundle', aisle: 'greens', estUgx: 1000, core: false }
  ];

  const GROCERY_AISLE_FILTERS = [
    { id: 'all', label: 'All' },
    { id: 'fruits', label: 'Fruits' },
    { id: 'pantry', label: 'Spices & Pantry' },
    { id: 'greens', label: 'Greens & Herbs' },
    { id: 'produce', label: 'Produce' },
    { id: 'protein', label: 'Proteins' },
    { id: 'grains', label: 'Grains & Beans' }
  ];

  function getActiveWeekRecipeEntries() {
    if (appState.settings.syncWeekGroceries === false) return [];
    const counts = new Map();
    for (const { ymd } of getWeekDates(ui.weekMonday)) {
      const rec = getDayRecord(ymd);
      const ids = [...rec.breakfast, ...rec.lunch, ...rec.dinner, ...rec.juice];
      for (const rId of ids) {
        const r = getRecipeById(rId);
        if (!r) continue;
        counts.set(rId, (counts.get(rId) || 0) + r.servings);
      }
    }
    return Array.from(counts.entries()).map(([recipeId, servings]) => ({ recipeId, servings }));
  }

  const ING_ID_ALIASES = {
    tomato: 'tomatoes',
    onion: 'onions',
    'red-onion': 'onions',
    egg: 'eggs',
    carrot: 'carrots',
    avocado: 'avocados',
    banana: 'bananas',
    apple: 'apples',
    mango: 'mangoes',
    orange: 'oranges',
    lime: 'limes',
    lemon: 'lemons',
    'irish-potato': 'irish-potatoes',
    'sweet-potato': 'sweet-potatoes',
    'garlic-ginger': 'ginger-garlic',
    'plain-yogurt': 'yogurt',
    'cow-milk': 'milk',
    'soya-milk': 'milk',
    'basmati-rice': 'rice',
    'rolled-oats': 'oats',
    chia: 'chia-seeds',
    dhania: 'coriander',
    'cooked-beans': 'beans',
    'red-beans': 'beans',
    'black-beans': 'beans'
  };

  const UNIT_ALIASES = {
    pc: 'pcs',
    piece: 'pcs',
    pieces: 'pcs',
    medium: 'pcs',
    large: 'pcs',
    small: 'pcs',
    cup: 'cups',
    tablespoon: 'tbsp',
    tablespoons: 'tbsp',
    teaspoon: 'tsp',
    teaspoons: 'tsp',
    clove: 'cloves',
    bunches: 'bunch',
    handful: 'handfuls',
    stalk: 'stalks',
    thumb: 'thumbs',
    finger: 'fingers',
    sheet: 'sheets',
    bag: 'bags',
    head: 'heads',
    fillet: 'fillets'
  };

  function normalizeIngredientId(id) {
    const raw = String(id || '').toLowerCase().trim();
    return ING_ID_ALIASES[raw] || raw;
  }

  function normalizeGroceryUnit(unit) {
    const raw = String(unit || '').toLowerCase().trim();
    return UNIT_ALIASES[raw] || raw;
  }

  function getFavoriteRecipeEntries() {
    if (!appState.settings.syncFavoritesGroceries) return [];
    const out = [];
    for (const rId of (appState.favorites || [])) {
      const r = getRecipeById(rId);
      if (r) out.push({ recipeId: r.id, servings: r.servings });
    }
    return out;
  }

  function buildAggregatedGroceries(ignorePantryFilter = false) {
    const map = new Map();
    const weekEntries = getActiveWeekRecipeEntries();
    const seenIds = new Set(weekEntries.map((e) => e.recipeId));
    const favEntries = getFavoriteRecipeEntries().filter((e) => !seenIds.has(e.recipeId));
    const combinedEntries = [...weekEntries, ...favEntries, ...appState.groceryEntries];
    for (const entry of combinedEntries) {
      const recipe = getRecipeById(entry.recipeId);
      if (!recipe) continue;
      const ratio = (Number(entry.servings) || recipe.servings) / recipe.servings;
      for (const ing of recipe.ingredients) {
        const key = normalizeIngredientId(ing.id);
        const unit = normalizeGroceryUnit(ing.unit);
        const scaledAmt = ing.amount * ratio;
        const scaledUgx = Math.round((ing.estUgx || 0) * ratio);
        if (!map.has(key)) {
          const unitMap = new Map();
          unitMap.set(unit, scaledAmt);
          map.set(key, {
            key,
            name: ing.name,
            unitMap,
            aisle: ing.aisle || 'produce',
            defaultUgx: scaledUgx,
            recipes: [recipe.title]
          });
        } else {
          const cur = map.get(key);
          cur.unitMap.set(unit, (cur.unitMap.get(unit) || 0) + scaledAmt);
          cur.defaultUgx += scaledUgx;
          if (!cur.recipes.includes(recipe.title)) cur.recipes.push(recipe.title);
        }
      }
    }

    const items = Array.from(map.values()).map((item) => {
      const override = appState.priceOverrides[item.key];
      const estUgx = override !== undefined ? Number(override) : item.defaultUgx;
      const qtyText = Array.from(item.unitMap.entries())
        .map(([u, amt]) => `${formatAmount(amt)} ${u}`.trim())
        .join(' + ');
      return {
        key: item.key,
        name: item.name,
        aisle: item.aisle,
        defaultUgx: item.defaultUgx,
        recipes: item.recipes,
        qtyText,
        estUgx: Math.max(0, Math.round(estUgx)),
        checked: Boolean(appState.groceryChecked[item.key]),
        isCustom: false
      };
    });

    for (const c of appState.customGroceries) {
      items.push({
        key: c.id,
        name: c.name,
        qtyText: c.qtyText || 'Custom',
        aisle: c.aisle || 'produce',
        estUgx: Math.max(0, Math.round(Number(c.estUgx) || 0)),
        checked: Boolean(c.checked),
        recipes: c.source ? [c.source] : ['Market staple / manual'],
        isCustom: true
      });
    }

    const hidePantry = !ignorePantryFilter && appState.settings.hidePantryInGroceries !== false;
    const pantryTokens = appState.pantryHave || [];
    if (hidePantry && pantryTokens.length) {
      return items.filter((it) => !ingredientMatchesPantry({ id: it.key, name: it.name }, pantryTokens));
    }

    return items;
  }

  function countHiddenPantryGroceries() {
    const pantryTokens = appState.pantryHave || [];
    if (!pantryTokens.length || appState.settings.hidePantryInGroceries === false) return 0;
    const allCount = buildAggregatedGroceries(true).length;
    const shownCount = buildAggregatedGroceries(false).length;
    return Math.max(0, allCount - shownCount);
  }

  function renderGroceries() {
    const items = buildAggregatedGroceries();
    const totalCount = items.length;
    const checkedCount = items.filter((i) => i.checked).length;
    const totalUgx = items.reduce((s, i) => s + i.estUgx, 0);

    $('groceryTotalUgx').textContent = formatUgx(totalUgx);
    $('groceryCheckedRatio').textContent = `${checkedCount}/${totalCount}`;
    $('grocerySummaryMeta').textContent = totalCount
      ? `${totalCount} item(s) on your list · Tap any UGX pill to adjust market price`
      : 'Tap everyday staples below, add custom items, or schedule meals in Planner.';

    const syncToggle = $('syncWeekGroceriesToggle');
    if (syncToggle) syncToggle.checked = appState.settings.syncWeekGroceries !== false;

    const favToggle = $('syncFavGroceriesToggle');
    if (favToggle) favToggle.checked = Boolean(appState.settings.syncFavoritesGroceries);
    const favSyncCount = $('favSyncCount');
    if (favSyncCount) {
      const fc = (appState.favorites || []).length;
      favSyncCount.textContent = String(fc);
      favSyncCount.classList.toggle('hidden', fc === 0);
    }

    const hidePantryToggle = $('hidePantryGroceriesToggle');
    if (hidePantryToggle) hidePantryToggle.checked = appState.settings.hidePantryInGroceries !== false;
    const pantryHiddenBadge = $('pantryHiddenBadge');
    if (pantryHiddenBadge) {
      const hc = countHiddenPantryGroceries();
      pantryHiddenBadge.textContent = `${hc} hidden`;
      pantryHiddenBadge.classList.toggle('hidden', hc === 0);
    }

    const staplesEl = $('quickGroceryStaples');
    if (staplesEl) {
      staplesEl.innerHTML = QUICK_GROCERY_STAPLES.map((s) => {
        const active = appState.customGroceries.some((c) => c.id === s.id);
        return `<button class="pantry-chip ${active ? 'active' : ''}" type="button" data-toggle-staple="${escapeHtml(s.id)}">${active ? '&#10003; ' : '+ '}${escapeHtml(s.name)}</button>`;
      }).join('');
    }

    const fruitEl = $('quickFruitStaples');
    if (fruitEl) {
      let activeFruitCount = 0;
      fruitEl.innerHTML = QUICK_FRUIT_STAPLES.map((s) => {
        const active = appState.customGroceries.some((c) => c.id === s.id);
        if (active) activeFruitCount++;
        return `<button class="pantry-chip ${active ? 'active' : ''}" type="button" data-toggle-staple="${escapeHtml(s.id)}">${active ? '&#10003; ' : '+ '}${escapeHtml(s.name)}</button>`;
      }).join('');
      const fruitBadge = $('fruitSelectedCount');
      if (fruitBadge) {
        fruitBadge.textContent = String(activeFruitCount);
        fruitBadge.classList.toggle('hidden', activeFruitCount === 0);
      }
    }

    const spiceEl = $('quickSpiceStaples');
    if (spiceEl) {
      let activeSpiceCount = 0;
      spiceEl.innerHTML = QUICK_SPICE_STAPLES.map((s) => {
        const active = appState.customGroceries.some((c) => c.id === s.id);
        if (active) activeSpiceCount++;
        return `<button class="pantry-chip ${active ? 'active' : ''}" type="button" data-toggle-staple="${escapeHtml(s.id)}">${active ? '&#10003; ' : '+ '}${escapeHtml(s.name)}</button>`;
      }).join('');
      const spiceBadge = $('spiceSelectedCount');
      if (spiceBadge) {
        spiceBadge.textContent = String(activeSpiceCount);
        spiceBadge.classList.toggle('hidden', activeSpiceCount === 0);
      }
    }

    const filterRowEl = $('groceryAisleFilterRow');
    if (filterRowEl) {
      filterRowEl.innerHTML = GROCERY_AISLE_FILTERS.map((f) => {
        const cnt = f.id === 'all'
          ? items.length
          : f.id === 'fruits'
            ? items.filter(isFruitGroceryItem).length
            : items.filter((it) => it.aisle === f.id).length;
        const active = ui.groceryAisleFilter === f.id;
        return `<button class="chip-btn ${active ? 'active' : ''}" type="button" data-grocery-filter="${escapeHtml(f.id)}">${escapeHtml(f.label)}${cnt > 0 ? ` (${cnt})` : ''}</button>`;
      }).join('');
    }

    const badge = $('navGroceryBadge');
    const remaining = totalCount - checkedCount;
    badge.textContent = String(remaining);
    badge.classList.toggle('hidden', remaining <= 0);

    const visibleItems = ui.groceryAisleFilter === 'all'
      ? items
      : ui.groceryAisleFilter === 'fruits'
        ? items.filter(isFruitGroceryItem)
        : items.filter((it) => it.aisle === ui.groceryAisleFilter);

    if (!visibleItems.length) {
      $('groceryAislesContainer').innerHTML = `
        <div class="empty-state">
          ${items.length
            ? 'No items in this section yet — tap a quick spice/staple above or switch to <strong>All</strong>.'
            : 'Tap any staple or spice above, type an item, or schedule meals in <strong>Planner</strong>.'}
        </div>
      `;
      return;
    }

    const grouped = {};
    for (const it of visibleItems) {
      if (!grouped[it.aisle]) grouped[it.aisle] = [];
      grouped[it.aisle].push(it);
    }

    const sortedAisles = Object.keys(grouped).sort(
      (a, b) => (data.AISLE_META[a]?.order || 99) - (data.AISLE_META[b]?.order || 99)
    );

    $('groceryAislesContainer').innerHTML = sortedAisles.map((aisleKey) => {
      const label = data.AISLE_META[aisleKey]?.label || aisleKey;
      const rows = grouped[aisleKey].map((item) => `
        <div class="grocery-row ${item.checked ? 'done' : ''}">
          <button class="check-circle ${item.checked ? 'checked' : ''}" type="button" data-toggle-grocery="${escapeHtml(item.key)}" data-custom="${item.isCustom ? '1' : '0'}" aria-label="Mark ${escapeHtml(item.name)}">
            ${item.checked ? icons.get('check') : ''}
          </button>
          <div class="grocery-info">
            <div class="grocery-name">${escapeHtml(item.name)} · <span style="color:var(--accent)">${escapeHtml(item.qtyText)}</span></div>
            <div class="grocery-meta">${escapeHtml(item.recipes.join(', '))}</div>
          </div>
          <button class="price-edit-btn" type="button" data-edit-price="${escapeHtml(item.key)}" data-custom="${item.isCustom ? '1' : '0'}" data-current-price="${item.estUgx}">
            ${formatUgx(item.estUgx)}
          </button>
          ${item.isCustom ? `<button class="grocery-remove-btn" type="button" data-remove-custom="${escapeHtml(item.key)}" aria-label="Remove item">&times;</button>` : ''}
        </div>
      `).join('');
      return `
        <article class="aisle-card">
          <h3 class="aisle-title">${escapeHtml(label)}</h3>
          ${rows}
        </article>
      `;
    }).join('');
  }

  function renderGuide() {
    const isSettings = ui.guideMode === 'settings';
    $('guideModeBtn')?.classList.toggle('active', !isSettings);
    $('settingsModeBtn')?.classList.toggle('active', isSettings);
    $('guidePanel')?.classList.toggle('hidden', isSettings);
    $('settingsPanel')?.classList.toggle('hidden', !isSettings);

    const guideEl = $('healthGuideList');
    if (guideEl && !guideEl.dataset.rendered) {
      guideEl.innerHTML = data.UGANDA_HEALTH_GUIDE.map((sec, idx) => `
        <details class="card guide-accordion" ${idx === 0 ? 'open' : ''}>
          <summary class="accordion-head">
            <h3 class="card-title">${escapeHtml(sec.title)}</h3>
            <span class="accordion-chevron" aria-hidden="true"></span>
          </summary>
          <div class="accordion-body guide-card">
            <ul>${sec.points.map((p) => `<li>${escapeHtml(p)}</li>`).join('')}</ul>
          </div>
        </details>
      `).join('');
      guideEl.dataset.rendered = '1';
    }

    const HERB_BY_HERB_GUIDE = [
      {
        herb: 'Coriander (Dhania) · Soft Leafy Herb',
        addWhen: 'Stir in at the very end off heat (or raw in salads)',
        pairsWith: 'Avocado, mango, tomatoes, black & red beans, tilapia, chicken curries, kachumbari, pilau, lime & ginger',
        avoid: 'Skip in creamy Italian pasta or sweet cinnamon porridge.'
      },
      {
        herb: 'Rosemary · Woody Herb',
        addWhen: 'Add at the start when roasting or simmering',
        pairsWith: 'Irish potatoes, sweet potatoes, roasted chicken, lean beef mince, pumpkin, carrots, garlic & lemon',
        avoid: 'Use sparingly (a little goes far); skip in Asian stir-fries or fresh juices.'
      },
      {
        herb: 'Thyme · Woody Herb',
        addWhen: 'Add early in soups, stews & oven trays',
        pairsWith: 'Chicken stew, lean beef & Irish potato skillet, black/white bean soups, carrots, mushrooms, garlic & bay leaf',
        avoid: 'Pairs effortlessly with almost all savory stews; skip in sweet bowls.'
      },
      {
        herb: 'Oregano · Bold Mediterranean Herb',
        addWhen: 'Add into simmering tomato sauces or salad dressings',
        pairsWith: 'Tomato pasta sauces, shakshuka, chickpea & cucumber salads, grilled chicken, lemon, olive oil & garlic',
        avoid: 'Skip in East African coconut curries or ginger stir-fries.'
      },
      {
        herb: 'Sweet Basil · Soft Leafy Herb',
        addWhen: 'Tear and fold in right before serving',
        pairsWith: 'Ripe tomatoes, spaghetti/pasta, zucchini, bell peppers, garlic, olive oil, lemon & white beans',
        avoid: 'Heat turns basil black — always add last.'
      },
      {
        herb: 'Parsley · Fresh Balancing Herb',
        addWhen: 'Sprinkle at the end or mix into salads/fish',
        pairsWith: 'Grilled tilapia, Irish potato salads, minced beef, white bean minestrone, lemon, garlic & olive oil',
        avoid: 'Very mild — works nearly anywhere savory.'
      },
      {
        herb: 'Garden Mint · Cooling Leafy Herb',
        addWhen: 'Add fresh at the end or blend raw',
        pairsWith: 'Plain yogurt sauces, cucumber, watermelon juice, hibiscus sobolo, pineapple, lime, ginger & grilled fish',
        avoid: 'Avoid in heavy tomato stews or bean katogo.'
      },
      {
        herb: 'Lemongrass (Kisubi) · Aromatic Stalk',
        addWhen: 'Bruise/crush and simmer in liquids, then remove before eating',
        pairsWith: 'Pineapple-ginger tea, coconut chicken curries, steamed tilapia broth, garlic, lime & chili',
        avoid: 'Too tough to eat raw — always bruise and steep or blend & strain.'
      }
    ];

    const pairingEl = $('spicePairingBox');
    if (pairingEl && !pairingEl.dataset.rendered && Array.isArray(data.HERB_SPICE_PAIRINGS)) {
      const herbCards = `<div class="aisle-title" style="margin:2px 0 4px;">Herb by Herb (What Goes With What)</div>` +
        HERB_BY_HERB_GUIDE.map((h) => `
          <div class="meal-slot-card">
            <div class="meal-slot-label">${escapeHtml(h.herb)}</div>
            <div style="font-size:13px;font-weight:700;margin:4px 0 3px;">Pairs with: ${escapeHtml(h.pairsWith)}</div>
            <div style="font-size:12px;color:var(--accent);font-weight:600;margin-bottom:2px;">When to add: ${escapeHtml(h.addWhen)}</div>
            <div style="font-size:12px;color:var(--muted);">${escapeHtml(h.avoid)}</div>
          </div>
        `).join('');

      const foodCards = `<div class="aisle-title" style="margin:10px 0 4px;">By Ingredient / Dish</div>` +
        data.HERB_SPICE_PAIRINGS.map((row) => `
          <div class="meal-slot-card">
            <div class="meal-slot-label">${escapeHtml(row.ingredient)}</div>
            <div style="font-size:13.5px;font-weight:700;margin:4px 0 3px;">${escapeHtml(row.pairings)}</div>
            <div style="font-size:12.5px;color:var(--muted);">${escapeHtml(row.why)}</div>
          </div>
        `).join('');

      pairingEl.innerHTML = herbCards + foodCards;
      pairingEl.dataset.rendered = '1';
    }

    $('palettePicker').innerHTML = PALETTES.map((p) => `
      <button class="palette-opt ${appState.settings.theme === p.id ? 'active' : ''}" type="button" data-pick-palette="${p.id}">
        <span class="swatch-pair">
          <span class="swatch-dot" style="background:${p.dots[0]}"></span>
          <span class="swatch-dot" style="background:${p.dots[1]}"></span>
        </span>
        <span>${escapeHtml(p.label)}</span>
      </button>
    `).join('');

    $('pocketLedgerUrlInput').value = appState.settings.pocketLedgerUrl || 'https://pocketledger-brd.pages.dev/';
    $('appVersionBadge').textContent = `NourishTable v${APP_VERSION}`;
  }

  function renderAll() {
    $('headerFavCount').textContent = String(appState.favorites.length);
    renderDiscover();
    renderPlan();
    renderGroceries();
    renderGuide();
  }

  // Recipe Detail Sheet
  function renderDetailFavBtn() {
    const saved = isFavorite(ui.detailRecipeId);
    const btn = $('detailFavBtn');
    btn.classList.toggle('saved', saved);
    btn.innerHTML = icons.get(saved ? 'heartFilled' : 'heart');
  }

  function renderRecipeDetailBody() {
    const r = getRecipeById(ui.detailRecipeId);
    if (!r) return;
    const ratio = ui.detailServings / r.servings;
    $('servingsLabel').textContent = `${ui.detailServings} ${ui.detailServings === 1 ? 'serving' : 'servings'}`;

    $('detailIngredientsList').innerHTML = r.ingredients.map((ing) => {
      const amt = formatAmount(ing.amount * ratio);
      return `
        <li>
          <div class="ing-main">
            <strong>${escapeHtml(amt)} ${escapeHtml(ing.unit)}</strong> ${escapeHtml(ing.name)}
            ${ing.prep ? `<span class="ing-prep">(${escapeHtml(ing.prep)})</span>` : ''}
          </div>
        </li>
      `;
    }).join('');
  }

  function openRecipeModal(id) {
    const r = getRecipeById(id);
    if (!r) return;
    ui.detailRecipeId = id;
    ui.detailServings = r.servings;

    $('detailImage').src = r.image;
    $('detailImage').alt = r.title;
    $('detailCategoryPill').textContent = r.cuisine
      ? `${r.cuisine} · ${getCategoryLabel(r.category)}`
      : getCategoryLabel(r.category);
    $('detailTitle').textContent = r.title;
    $('detailSubtitle').textContent = r.subtitle;
    $('detailHealthNote').textContent = r.healthNote;
    $('detailUgandaTip').textContent = r.ugandaTip;

    $('detailStatsStrip').innerHTML = `
      <div class="stat-box"><strong>${r.totalMinutes}m</strong><span>Total Time</span></div>
      <div class="stat-box"><strong>${r.nutrition.kcal}</strong><span>kcal / srv</span></div>
      <div class="stat-box"><strong>${escapeHtml(r.nutrition.protein)}</strong><span>Protein</span></div>
      <div class="stat-box"><strong>${escapeHtml(r.nutrition.fiber)}</strong><span>Fiber</span></div>
    `;

    $('detailStepsList').innerHTML = r.steps.map((s, idx) => `
      <li>
        <span class="step-num">${idx + 1}</span>
        <div>
          <div>${escapeHtml(s.text)}</div>
          ${s.timerMin ? `
            <button class="step-timer-btn" type="button" data-start-timer="${s.timerMin}" data-timer-label="${escapeHtml(r.title)} · Step ${idx + 1}">
              ${icons.get('timer')} Start ${s.timerMin}m timer
            </button>
          ` : ''}
        </div>
      </li>
    `).join('');

    renderDetailFavBtn();
    renderRecipeDetailBody();
    $('recipeModal').classList.remove('hidden');
  }

  function closeRecipeModal() {
    $('recipeModal').classList.add('hidden');
    ui.detailRecipeId = null;
    if (ui.wakeLock) {
      ui.wakeLock.release().catch(() => {});
      ui.wakeLock = null;
      $('wakeLockBtn').classList.remove('active');
    }
  }

  async function toggleWakeLock() {
    if (!('wakeLock' in navigator)) {
      showToast('Keep Awake is handled by your iPhone screen settings');
      return;
    }
    if (ui.wakeLock) {
      await ui.wakeLock.release().catch(() => {});
      ui.wakeLock = null;
      $('wakeLockBtn').classList.remove('active');
      showToast('Screen sleep restored');
      return;
    }
    try {
      ui.wakeLock = await navigator.wakeLock.request('screen');
      $('wakeLockBtn').classList.add('active');
      showToast('Screen will stay awake while cooking');
    } catch {
      showToast('Could not lock screen awake');
    }
  }

  function playTimerChime() {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      [523.25, 659.25, 783.99].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.08, ctx.currentTime + i * 0.14);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.14 + 0.45);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + i * 0.14);
        osc.stop(ctx.currentTime + i * 0.14 + 0.5);
      });
    } catch {
      // audio optional
    }
  }

  function renderActiveTimers() {
    const bar = $('floatingTimerBar');
    const listEl = $('floatingTimerList');
    if (!bar || !listEl) return;
    if (!ui.timers.length) {
      bar.classList.add('hidden');
      listEl.innerHTML = '';
      return;
    }
    bar.classList.remove('hidden');
    const now = Date.now();
    listEl.innerHTML = ui.timers.map((t) => {
      const remSec = Math.max(0, Math.ceil((t.endMs - now) / 1000));
      const mm = String(Math.floor(remSec / 60)).padStart(2, '0');
      const ss = String(remSec % 60).padStart(2, '0');
      return `
        <div class="floating-timer-row">
          <div class="timer-info">
            <span class="timer-icon-slot">${icons.get('timer')}</span>
            <div class="timer-text-col">
              <strong>${escapeHtml(t.label)}</strong>
              <span>${mm}:${ss}</span>
            </div>
          </div>
          <button class="timer-stop-btn" type="button" data-stop-timer="${escapeHtml(t.id)}">Stop</button>
        </div>
      `;
    }).join('');
  }

  function tickCookingTimers() {
    const now = Date.now();
    const finished = ui.timers.filter((t) => t.endMs <= now);
    if (finished.length) {
      ui.timers = ui.timers.filter((t) => t.endMs > now);
      playTimerChime();
      for (const f of finished) {
        showToast(`Timer done: ${f.label}`);
      }
    }
    if (!ui.timers.length && ui.timerInterval) {
      clearInterval(ui.timerInterval);
      ui.timerInterval = null;
    }
    renderActiveTimers();
  }

  function startCookingTimer(minutes, label) {
    const cleanLabel = label || 'Cooking timer';
    const endMs = Date.now() + minutes * 60 * 1000;
    const existing = ui.timers.find((t) => t.label === cleanLabel);
    if (existing) {
      existing.endMs = endMs;
    } else {
      ui.timers.push({
        id: `t_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        label: cleanLabel,
        endMs
      });
    }
    renderActiveTimers();
    if (!ui.timerInterval) {
      ui.timerInterval = setInterval(tickCookingTimers, 1000);
    }
    showToast(ui.timers.length > 1
      ? `Started ${minutes} min timer (${ui.timers.length} active)`
      : `Started ${minutes} min timer`);
  }

  function stopCookingTimer(timerId) {
    if (timerId) {
      ui.timers = ui.timers.filter((t) => t.id !== timerId);
    } else {
      ui.timers = [];
    }
    if (!ui.timers.length && ui.timerInterval) {
      clearInterval(ui.timerInterval);
      ui.timerInterval = null;
    }
    renderActiveTimers();
  }

  // Schedule Pickers (Calendar Date + Meal Slot)
  function openSlotPickerForRecipe(recipeId) {
    const r = getRecipeById(recipeId);
    if (!r) return;
    if (r.category === 'breakfast') ui.pickerSlot = 'breakfast';
    else if (r.category === 'juices' || r.category === 'teas') ui.pickerSlot = 'juice';
    else ui.pickerSlot = 'dinner';

    const renderPicker = () => {
      const week = getWeekDates(ui.weekMonday);
      const slotButtons = MEAL_SLOTS.map((s) => `
        <button class="slot-pick-btn ${ui.pickerSlot === s.id ? 'active' : ''}" type="button" data-choose-picker-slot="${s.id}">
          ${escapeHtml(s.label)}
        </button>
      `).join('');

      const dayButtons = week.map(({ date, ymd }) => {
        const lbl = date.toLocaleDateString('en-US', { weekday: 'short', day: 'numeric', month: 'short' });
        const count = getDayRecord(ymd)[ui.pickerSlot].length;
        return `
          <button class="day-pick-btn" type="button" data-assign-date="${ymd}" data-assign-slot="${ui.pickerSlot}" data-assign-recipe="${escapeHtml(recipeId)}">
            <span>${escapeHtml(lbl)}${ymd === todayStr ? ' (Today)' : ''}</span>
            <span class="muted-label">${count} planned</span>
          </button>
        `;
      }).join('');

      $('dayPickerTitle').textContent = `Schedule "${r.title}"`;
      $('dayPickerBody').innerHTML = `
        <div class="slot-pick-tabs">${slotButtons}</div>
        ${dayButtons}
      `;
    };
    openSlotPickerForRecipe._render = renderPicker;
    renderPicker();
    $('dayPickerModal').classList.remove('hidden');
  }

  function openRecipePickerForSlot(slotId, targetYmd = ui.selectedDate) {
    const slotLabel = MEAL_SLOTS.find((s) => s.id === slotId)?.label || slotId;
    const displaySlot = slotLabel === 'Dinner' ? 'Supper' : slotLabel;
    const selLabel = parseYMD(targetYmd).toLocaleDateString('en-US', { weekday: 'short', day: 'numeric', month: 'short' });
    $('dayPickerTitle').textContent = `${displaySlot} · ${selLabel}`;

    const currentEntries = getDayRecord(targetYmd)[slotId] || [];
    const currentHtml = currentEntries.length
      ? `
        <div class="picker-current-box">
          <span class="muted-label">Currently planned:</span>
          <div class="picker-current-chips">
            ${currentEntries.map((entry, idx) => `
              <span class="picker-current-chip">
                <span>${escapeHtml(getMealTitle(entry) || 'Meal')}</span>
                <button type="button" data-picker-remove-date="${targetYmd}" data-picker-remove-slot="${slotId}" data-picker-remove-idx="${idx}" aria-label="Remove">&times;</button>
              </span>
            `).join('')}
          </div>
        </div>
      `
      : '';

    const quickChips = ['Your choice...', 'Leftovers', 'Bread + Eggs + Black Tea', 'Matooke + Gnut Paste', 'Fruits & Water'];

    const sorted = [...data.RECIPES].sort((a, b) => {
      const score = (rec) => {
        const isDrink = rec.category === 'juices' || rec.category === 'teas';
        if (slotId === 'breakfast') return rec.category === 'breakfast' ? 0 : isDrink ? 1 : 2;
        if (slotId === 'juice') return isDrink ? 0 : rec.category === 'salads' ? 1 : 2;
        return isDrink ? 2 : 0;
      };
      return score(a) - score(b);
    });

    $('dayPickerBody').innerHTML = `
      ${currentHtml}
      <form id="quickMealForm" class="quick-add-form" data-quick-date="${targetYmd}" data-quick-slot="${slotId}">
        <input id="quickMealInput" class="text-input" type="text" placeholder="Type any meal (e.g. Katogo + Avocado)" />
        <button class="primary-btn compact-btn" type="submit">Add</button>
      </form>
      <div class="quick-meal-chips">
        ${quickChips.map((chip) => `
          <button class="chip" type="button" data-assign-date="${targetYmd}" data-assign-slot="${slotId}" data-assign-recipe="${escapeHtml(CUSTOM_MEAL_PREFIX + chip)}">${escapeHtml(chip)}</button>
        `).join('')}
      </div>
      <div class="picker-divider muted-label">Or pick from Cookbook recipes:</div>
      ${sorted.map((r) => `
        <button class="day-pick-btn" type="button" data-assign-date="${targetYmd}" data-assign-slot="${slotId}" data-assign-recipe="${escapeHtml(r.id)}">
          <span>${escapeHtml(r.title)}</span>
          <span class="muted-label">${escapeHtml(getCategoryLabel(r.category))} · ${r.totalMinutes}m</span>
        </button>
      `).join('')}
    `;
    $('dayPickerModal').classList.remove('hidden');
  }

  function closeDayPicker() {
    $('dayPickerModal').classList.add('hidden');
  }

  const UGANDAN_STAPLES_WEEK = [
    { breakfast: ['text:Milk + Vegetable Samosas'], lunch: ['text:Matooke + Gnut Paste + Greens'], dinner: ['text:Rice + Chicken + Salad'] },
    { breakfast: ['text:Katogo + Byenda + Milk'], lunch: ['text:Posho + Beans + Greens'], dinner: ['text:Irish Potatoes + Greens'] },
    { breakfast: ['text:Bread + Eggs + Black Tea'], lunch: ['text:Rice + Beef Stew'], dinner: ['text:Spaghetti + Mince + Tomatoes'] },
    { breakfast: ['text:Mandazi + Millet Porridge'], lunch: ['text:Matooke + Fish + Greens'], dinner: ['text:Rice + Offals'] },
    { breakfast: ['text:Katogo + Avocado'], lunch: ['text:Posho + Yams + Cowpeas'], dinner: ['text:Irish Potatoes + Liver'] },
    { breakfast: ['text:Spaghetti + Sausages'], lunch: ['text:Kalo + Fish'], dinner: ['text:Matooke + Eggplant + Avocado'] },
    { breakfast: ['text:Your choice...'], lunch: ['text:Your choice...'], dinner: ['text:Your choice...'] }
  ];

  async function loadUgandanStaplesWeek() {
    const week = getWeekDates(ui.weekMonday);
    week.forEach(({ ymd }, idx) => {
      const template = UGANDAN_STAPLES_WEEK[idx];
      if (!template) return;
      const prev = getDayRecord(ymd);
      appState.calendarPlan[ymd] = {
        breakfast: [...template.breakfast],
        lunch: [...template.lunch],
        dinner: [...template.dinner],
        juice: prev.juice
      };
    });
    if (!appState.weekMeta) appState.weekMeta = {};
    const curMeta = getWeekMeta(ui.weekMonday);
    if (!curMeta.notes) {
      appState.weekMeta[ui.weekMonday] = {
        budgetUgx: curMeta.budgetUgx,
        notes: 'Soak beans Tue night; cook extra gnut paste/stew to save charcoal & time.'
      };
    }
    await persist();
    renderPlan();
    showToast('Loaded Ugandan Staples Week');
  }

  async function copyLastWeekToCurrent() {
    const curStart = parseYMD(ui.weekMonday);
    const prevMonday = toYMD(new Date(curStart.getFullYear(), curStart.getMonth(), curStart.getDate() - 7));
    const prevWeek = getWeekDates(prevMonday);
    const curWeek = getWeekDates(ui.weekMonday);
    let copied = 0;
    curWeek.forEach(({ ymd }, idx) => {
      const prevRec = getDayRecord(prevWeek[idx].ymd);
      if (prevRec.breakfast.length || prevRec.lunch.length || prevRec.dinner.length || prevRec.juice.length) {
        appState.calendarPlan[ymd] = JSON.parse(JSON.stringify(prevRec));
        copied += 1;
      }
    });
    if (!copied) {
      showToast('No meals found in last week to copy');
      return;
    }
    await persist();
    renderPlan();
    showToast('Copied last week into this week');
  }

  function toIcsTimestamp(dateObj, timeHHMM) {
    const [hh, mm] = (timeHHMM || '08:00').split(':').map((n) => Number(n) || 0);
    const y = dateObj.getFullYear();
    const m = String(dateObj.getMonth() + 1).padStart(2, '0');
    const d = String(dateObj.getDate()).padStart(2, '0');
    const h = String(hh).padStart(2, '0');
    const min = String(mm).padStart(2, '0');
    return `${y}${m}${d}T${h}${min}00`;
  }

  function escapeIcsText(str) {
    return String(str || '').replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');
  }

  function exportWeekToIcs() {
    const rem = appState.settings.reminders || {};
    const week = getWeekDates(ui.weekMonday);
    const events = [];
    const slotTimes = [
      { id: 'breakfast', label: 'Breakfast', time: rem.breakfast || '07:30' },
      { id: 'lunch', label: 'Lunch', time: rem.lunch || '12:30' },
      { id: 'dinner', label: 'Supper', time: rem.dinner || '19:00' }
    ];

    week.forEach(({ date, ymd }) => {
      const rec = getDayRecord(ymd);
      slotTimes.forEach((slot) => {
        const names = (rec[slot.id] || []).map(getMealTitle).filter(Boolean);
        if (!names.length) return;
        const startStr = toIcsTimestamp(date, slot.time);
        const endDate = new Date(date.getFullYear(), date.getMonth(), date.getDate());
        const [hh, mm] = slot.time.split(':').map(Number);
        endDate.setHours(hh, mm + 30, 0, 0);
        const endStr = `${endDate.getFullYear()}${String(endDate.getMonth() + 1).padStart(2, '0')}${String(endDate.getDate()).padStart(2, '0')}T${String(endDate.getHours()).padStart(2, '0')}${String(endDate.getMinutes()).padStart(2, '0')}00`;
        const summary = `NourishTable ${slot.label}: ${names.join(' + ')}`;
        events.push([
          'BEGIN:VEVENT',
          `UID:nourish-${ymd}-${slot.id}@nourishtable.local`,
          `DTSTART:${startStr}`,
          `DTEND:${endStr}`,
          `SUMMARY:${escapeIcsText(summary)}`,
          'DESCRIPTION:Open NourishTable to check off your meal.',
          'BEGIN:VALARM',
          'TRIGGER:PT0S',
          'ACTION:DISPLAY',
          `DESCRIPTION:${escapeIcsText(summary)}`,
          'END:VALARM',
          'END:VEVENT'
        ].join('\r\n'));
      });
    });

    // Add Sunday evening weekly planning reminder
    const sunday = week[6].date;
    const planStart = toIcsTimestamp(sunday, rem.weeklyPlanTime || '17:00');
    const [ph, pm] = (rem.weeklyPlanTime || '17:00').split(':').map(Number);
    const pEnd = new Date(sunday.getFullYear(), sunday.getMonth(), sunday.getDate(), ph, pm + 30, 0);
    const planEnd = `${pEnd.getFullYear()}${String(pEnd.getMonth() + 1).padStart(2, '0')}${String(pEnd.getDate()).padStart(2, '0')}T${String(pEnd.getHours()).padStart(2, '0')}${String(pEnd.getMinutes()).padStart(2, '0')}00`;
    events.push([
      'BEGIN:VEVENT',
      `UID:nourish-${week[6].ymd}-plan@nourishtable.local`,
      `DTSTART:${planStart}`,
      `DTEND:${planEnd}`,
      'SUMMARY:NourishTable: Plan Next Week Meals & Budget',
      'DESCRIPTION:Take 2 minutes to set your weekly meal grid and shopping list.',
      'BEGIN:VALARM',
      'TRIGGER:PT0S',
      'ACTION:DISPLAY',
      'DESCRIPTION:Time to plan next week meals & budget in NourishTable!',
      'END:VALARM',
      'END:VEVENT'
    ].join('\r\n'));

    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//NourishTable//Weekly Meal Planner//EN',
      ...events,
      'END:VCALENDAR'
    ].join('\r\n');

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `nourishtable-week-${ui.weekMonday}.ics`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast('Downloaded calendar reminders (.ics) — open to add to phone');
  }

  async function triggerBrowserNotification(title, body) {
    if (!('Notification' in window) || Notification.permission !== 'granted') return false;
    try {
      const reg = await navigator.serviceWorker?.ready;
      if (reg && reg.showNotification) {
        await reg.showNotification(title, {
          body,
          icon: './icons/icon-192.png',
          badge: './icons/icon-192.png',
          tag: `nourish-${todayStr}`
        });
        return true;
      }
      new Notification(title, { body, icon: './icons/icon-192.png' });
      return true;
    } catch {
      return false;
    }
  }

  function openRemindersModal() {
    const rem = appState.settings.reminders || {};
    $('remindersEnabledToggle').checked = Boolean(rem.enabled);
    $('remBreakfastTime').value = rem.breakfast || '07:30';
    $('remLunchTime').value = rem.lunch || '12:30';
    $('remDinnerTime').value = rem.dinner || '19:00';
    $('remPrepTime').value = rem.prepTime || '20:00';
    $('remindersModal').classList.remove('hidden');
  }

  function closeRemindersModal() {
    $('remindersModal').classList.add('hidden');
  }

  function startReminderLoop() {
    if (startReminderLoop._id) clearInterval(startReminderLoop._id);
    const check = () => {
      const rem = appState.settings.reminders;
      if (!rem || !rem.enabled) return;
      if (!('Notification' in window) || Notification.permission !== 'granted') return;

      const now = new Date();
      const ymd = toYMD(now);
      const hhmm = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
      const rec = getDayRecord(ymd);

      const checks = [
        { key: 'breakfast', time: rem.breakfast || '07:30', label: 'Breakfast', entries: rec.breakfast },
        { key: 'lunch', time: rem.lunch || '12:30', label: 'Lunch', entries: rec.lunch },
        { key: 'dinner', time: rem.dinner || '19:00', label: 'Supper', entries: rec.dinner }
      ];

      checks.forEach((c) => {
        if (hhmm !== c.time) return;
        const sentKey = `nourish_notified_${ymd}_${c.key}`;
        if (localStorage.getItem(sentKey)) return;
        localStorage.setItem(sentKey, '1');
        const names = c.entries.map(getMealTitle).filter(Boolean);
        const body = names.length ? `Today's ${c.label}: ${names.join(' + ')}` : `Time for ${c.label} — tap to check your NourishTable plan.`;
        triggerBrowserNotification(`NourishTable · ${c.label}`, body);
      });

      if (hhmm === (rem.prepTime || '20:00')) {
        const sentPrep = `nourish_notified_${ymd}_prep`;
        if (!localStorage.getItem(sentPrep)) {
          localStorage.setItem(sentPrep, '1');
          const notes = getWeekMeta(ui.weekMonday).notes;
          triggerBrowserNotification('NourishTable · Evening Prep', notes || 'Check tomorrow’s meals and soak or prep ingredients tonight.');
        }
      }
    };
    check();
    startReminderLoop._id = setInterval(check, 30000);
  }

  // Random Meal Generator
  const RANDOM_FILTERS = [
    { id: 'any', label: 'Any Meal' },
    { id: 'breakfast', label: 'Breakfast' },
    { id: 'lunchdinner', label: 'Lunch / Dinner' },
    { id: 'salads', label: 'Salads' },
    { id: 'quick', label: '15-Min' },
    { id: 'juices', label: 'Juices' },
    { id: 'teas', label: 'Teas' }
  ];

  function getRandomCandidates() {
    let pool = data.RECIPES.filter((r) => {
      if (ui.randomFilter === 'any') return true;
      if (ui.randomFilter === 'lunchdinner') return r.category !== 'breakfast' && r.category !== 'juices' && r.category !== 'teas';
      return r.category === ui.randomFilter;
    });
    if ($('randomPantryOnly')?.checked && (appState.pantryHave || []).length > 0) {
      const matched = pool.filter((r) => getPantryMatchInfo(r).matchedCount > 0);
      if (matched.length) pool = matched;
    }
    return pool;
  }

  function pickRandomRecipe() {
    const pool = getRandomCandidates();
    if (!pool.length) {
      ui.randomRecipeId = null;
      return;
    }
    const filtered = pool.length > 1 ? pool.filter((r) => r.id !== ui.randomRecipeId) : pool;
    const chosen = filtered[Math.floor(Math.random() * filtered.length)];
    ui.randomRecipeId = chosen.id;
  }

  function renderRandomModal() {
    $('randomFilterRow').innerHTML = RANDOM_FILTERS.map((f) => `
      <button class="chip-btn ${ui.randomFilter === f.id ? 'active' : ''}" type="button" data-random-filter="${f.id}">
        ${escapeHtml(f.label)}
      </button>
    `).join('');

    const r = getRecipeById(ui.randomRecipeId);
    if (!r) {
      $('randomResultCard').innerHTML = `<div class="empty-state">No recipes found for that filter.</div>`;
      return;
    }
    $('randomResultCard').innerHTML = `
      <img class="random-result-img" src="${escapeHtml(r.image)}" alt="${escapeHtml(r.title)}" />
      <div class="random-result-body">
        <span class="recipe-cat-label">${escapeHtml(r.cuisine ? `${r.cuisine} · ${getCategoryLabel(r.category)}` : getCategoryLabel(r.category))}</span>
        <h4>${escapeHtml(r.title)}</h4>
        <p>${escapeHtml(r.subtitle)}</p>
        <div class="random-meta-row">
          <span class="mini-tag">${r.totalMinutes} min</span>
          <span class="mini-tag">${r.nutrition.kcal} kcal</span>
          <span class="mini-tag">${escapeHtml(r.nutrition.protein)} protein</span>
        </div>
      </div>
    `;
  }

  function openRandomModal() {
    if (!ui.randomRecipeId) pickRandomRecipe();
    renderRandomModal();
    $('randomMealModal').classList.remove('hidden');
  }

  function closeRandomModal() {
    $('randomMealModal').classList.add('hidden');
  }

  async function autoFillSelectedDay() {
    const rec = getDayRecord(ui.selectedDate);
    const used = new Set([...rec.breakfast, ...rec.lunch, ...rec.dinner, ...rec.juice]);
    const pickOne = (pool) => {
      const avail = pool.filter((r) => !used.has(r.id));
      const src = avail.length ? avail : pool;
      if (!src.length) return null;
      const hit = src[Math.floor(Math.random() * src.length)];
      used.add(hit.id);
      return hit.id;
    };

    if (!rec.breakfast.length) {
      const b = pickOne(data.RECIPES.filter((r) => r.category === 'breakfast'));
      if (b) rec.breakfast = [b];
    }
    if (!rec.lunch.length) {
      const l = pickOne(data.RECIPES.filter((r) => ['salads', 'quick', 'onepot'].includes(r.category)));
      if (l) rec.lunch = [l];
    }
    if (!rec.dinner.length) {
      const d = pickOne(data.RECIPES.filter((r) => ['onepot', 'slow', 'quick'].includes(r.category)));
      if (d) rec.dinner = [d];
    }
    if (!rec.juice.length) {
      const j = pickOne(data.RECIPES.filter((r) => r.category === 'juices' || r.category === 'teas'));
      if (j) rec.juice = [j];
    }

    appState.calendarPlan[ui.selectedDate] = rec;
    await persist();
    renderPlan();
    showToast('Auto-filled open meal slots for the day');
  }

  function getTargetGroceryTotal() {
    const items = buildAggregatedGroceries();
    if (!items.length) return 0;
    const checkedItems = items.filter((i) => i.checked);
    const targetItems = checkedItems.length ? checkedItems : items;
    return Math.round(targetItems.reduce((s, i) => s + i.estUgx, 0));
  }

  async function copyForPocketLedger() {
    const totalAmount = getTargetGroceryTotal();
    if (totalAmount <= 0) {
      showToast('Add priced items to your grocery list first');
      return;
    }
    const text = `Paid UGX ${totalAmount.toLocaleString('en-US')} at Market / Groceries (NourishTable)`;
    try {
      await navigator.clipboard.writeText(text);
      showToast('Copied for PocketLedger Quick Paste — switch to PocketLedger');
    } catch {
      showToast('Could not access clipboard');
    }
  }

  async function copyGroceryAmount() {
    const totalAmount = getTargetGroceryTotal();
    if (totalAmount <= 0) {
      showToast('Add priced items to your grocery list first');
      return;
    }
    try {
      await navigator.clipboard.writeText(String(totalAmount));
      showToast(`Copied ${totalAmount} — paste into PocketLedger amount`);
    } catch {
      showToast('Could not access clipboard');
    }
  }

  async function copyGrocerySummary() {
    const allItems = buildAggregatedGroceries();
    const items = ui.groceryAisleFilter === 'all'
      ? allItems
      : ui.groceryAisleFilter === 'fruits'
        ? allItems.filter(isFruitGroceryItem)
        : allItems.filter((i) => i.aisle === ui.groceryAisleFilter);
    if (!items.length) {
      showToast('No items in this grocery view to copy');
      return;
    }
    const filterObj = GROCERY_AISLE_FILTERS.find((f) => f.id === ui.groceryAisleFilter);
    const heading = ui.groceryAisleFilter === 'all'
      ? 'NourishTable Market List'
      : `NourishTable — ${filterObj ? filterObj.label : ui.groceryAisleFilter}`;
    const totalUgx = items.reduce((s, i) => s + i.estUgx, 0);
    const lines = [
      heading,
      `Estimated Total: ${formatUgx(totalUgx)}`,
      ''
    ];
    for (const item of items) {
      lines.push(`${item.checked ? '[x]' : '[ ]'} ${item.name} (${item.qtyText}) — ${formatUgx(item.estUgx)}`);
    }
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      showToast(ui.groceryAisleFilter === 'all' ? 'Market list copied' : `${filterObj?.label || 'Filtered'} list copied`);
    } catch {
      showToast('Could not access clipboard');
    }
  }

  function hydrateStaticIcons() {
    $('searchIconSlot').innerHTML = icons.get('search');
    $('clearSearchBtn').innerHTML = icons.get('close');
    $('closeRecipeBtn').innerHTML = icons.get('back');
    $('servingsMinusBtn').innerHTML = icons.get('minus');
    $('servingsPlusBtn').innerHTML = icons.get('plus');
    $('healthSparkSlot').innerHTML = icons.get('spark');
    $('closeDayPickerBtn').innerHTML = icons.get('close');
    $('closeRandomModalBtn').innerHTML = icons.get('close');
    $('openRandomMealBtn').innerHTML = `${icons.get('shuffle')} Surprise Me`;
    $('spinAgainBtn').innerHTML = `${icons.get('shuffle')} Spin Again`;

    $('addToGroceryBtn').innerHTML = `${icons.get('groceries')} Add to List`;
    $('addToPlanBtn').innerHTML = `${icons.get('plan')} Add to Calendar`;
    $('copyForPocketLedgerBtn').innerHTML = `${icons.get('copy')} Copy for PocketLedger`;
    $('copyAmountBtn').innerHTML = `${icons.get('copy')} Copy Amount`;
    $('copyGrocerySummaryBtn').innerHTML = `${icons.get('copy')} Copy List`;

    document.querySelectorAll('.nav-icon[data-icon]').forEach((slot) => {
      slot.innerHTML = icons.get(slot.dataset.icon);
    });
  }

  function bindEvents() {
    document.querySelectorAll('.nav-btn[data-view]').forEach((btn) => {
      btn.addEventListener('click', () => setView(btn.dataset.view));
    });

    $('headerQuickFavBtn').addEventListener('click', () => setView('plan'));
    $('openRandomMealBtn').addEventListener('click', openRandomModal);
    $('closeRandomModalBtn').addEventListener('click', closeRandomModal);
    $('randomMealModal').addEventListener('click', (e) => {
      if (e.target === $('randomMealModal')) closeRandomModal();
    });
    $('randomPantryOnly').addEventListener('change', () => {
      pickRandomRecipe();
      renderRandomModal();
    });
    $('spinAgainBtn').addEventListener('click', () => {
      pickRandomRecipe();
      renderRandomModal();
    });
    $('randomOpenRecipeBtn').addEventListener('click', () => {
      const id = ui.randomRecipeId;
      closeRandomModal();
      if (id) openRecipeModal(id);
    });
    $('randomAddTodayBtn').addEventListener('click', async () => {
      const r = getRecipeById(ui.randomRecipeId);
      if (!r) return;
      const slot = r.category === 'breakfast' ? 'breakfast' : (r.category === 'juices' || r.category === 'teas') ? 'juice' : 'dinner';
      const rec = getDayRecord(todayStr);
      if (!rec[slot].includes(r.id)) {
        rec[slot] = [...rec[slot], r.id];
        appState.calendarPlan[todayStr] = rec;
        await persist();
        renderPlan();
      }
      closeRandomModal();
      showToast(`Added to Today's ${MEAL_SLOTS.find((s) => s.id === slot)?.label || slot}`);
    });
    $('autoFillDayBtn').addEventListener('click', autoFillSelectedDay);

    $('searchInput').addEventListener('input', (e) => {
      ui.search = e.target.value;
      $('clearSearchBtn').classList.toggle('hidden', !ui.search.length);
      renderDiscover();
    });

    $('clearSearchBtn').addEventListener('click', () => {
      ui.search = '';
      $('searchInput').value = '';
      $('clearSearchBtn').classList.add('hidden');
      renderDiscover();
    });

    $('toggleFiltersBtn')?.addEventListener('click', () => {
      ui.filtersOpen = !ui.filtersOpen;
      renderDiscover();
    });

    $('resetExtraFiltersBtn')?.addEventListener('click', () => {
      ui.cuisine = 'All';
      ui.goal = '';
      renderDiscover();
    });

    $('pantryAddForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const raw = $('pantryInput').value.trim();
      if (!raw) return;
      const parts = raw.split(',').map((s) => s.trim().toLowerCase()).filter(Boolean);
      const next = new Set(appState.pantryHave || []);
      for (const part of parts) {
        const staple = PANTRY_STAPLES.find((s) => s.key === part || s.label.toLowerCase() === part);
        next.add(staple ? staple.key : part);
      }
      appState.pantryHave = Array.from(next);
      $('pantryInput').value = '';
      await persist();
      renderDiscover();
    });

    $('clearPantryBtn').addEventListener('click', async () => {
      appState.pantryHave = [];
      await persist();
      renderDiscover();
    });

    $('calPrevBtn').addEventListener('click', () => {
      const m = parseYMD(ui.weekMonday);
      m.setDate(m.getDate() - 7);
      ui.weekMonday = toYMD(m);
      ui.selectedDate = ui.weekMonday;
      renderPlan();
    });

    $('calNextBtn').addEventListener('click', () => {
      const m = parseYMD(ui.weekMonday);
      m.setDate(m.getDate() + 7);
      ui.weekMonday = toYMD(m);
      ui.selectedDate = ui.weekMonday;
      renderPlan();
    });

    $('calTodayBtn').addEventListener('click', () => {
      ui.selectedDate = todayStr;
      ui.weekMonday = toYMD(getMondayOfWeek(new Date()));
      renderPlan();
    });

    $('calMonthToggleBtn').addEventListener('click', () => {
      ui.showMonthCal = !ui.showMonthCal;
      renderPlan();
    });

    $('planModeDayBtn')?.addEventListener('click', () => {
      ui.planMode = 'day';
      renderPlan();
    });

    $('planModeGridBtn')?.addEventListener('click', () => {
      ui.planMode = 'grid';
      renderPlan();
    });

    $('loadUgandanWeekBtn')?.addEventListener('click', loadUgandanStaplesWeek);
    $('copyLastWeekBtn')?.addEventListener('click', copyLastWeekToCurrent);
    $('exportWeekIcsBtn')?.addEventListener('click', exportWeekToIcs);
    $('modalExportIcsBtn')?.addEventListener('click', exportWeekToIcs);

    $('weekBudgetInput')?.addEventListener('change', async (e) => {
      if (!appState.weekMeta) appState.weekMeta = {};
      const cur = getWeekMeta(ui.weekMonday);
      appState.weekMeta[ui.weekMonday] = { ...cur, budgetUgx: Math.max(0, Number(e.target.value) || 0) };
      await persist();
    });

    $('weekNotesInput')?.addEventListener('change', async (e) => {
      if (!appState.weekMeta) appState.weekMeta = {};
      const cur = getWeekMeta(ui.weekMonday);
      appState.weekMeta[ui.weekMonday] = { ...cur, notes: e.target.value.trim() };
      await persist();
    });

    $('openRemindersBtn')?.addEventListener('click', openRemindersModal);
    $('closeRemindersBtn')?.addEventListener('click', closeRemindersModal);
    $('remindersModal')?.addEventListener('click', (e) => {
      if (e.target === $('remindersModal')) closeRemindersModal();
    });

    $('testNotificationBtn')?.addEventListener('click', async () => {
      if (!('Notification' in window)) {
        showToast('Browser notifications not supported here — use Sync (.ics) instead');
        return;
      }
      if (Notification.permission === 'default') {
        await Notification.requestPermission();
      }
      if (Notification.permission !== 'granted') {
        showToast('Notification permission denied — allow in browser settings or use .ics');
        return;
      }
      const ok = await triggerBrowserNotification(
        'NourishTable · Meal Reminder',
        'Pop-up reminders are active! Open to check Today’s meals.'
      );
      showToast(ok ? 'Test pop-up sent!' : 'Could not show pop-up — try .ics sync');
    });

    $('saveRemindersBtn')?.addEventListener('click', async () => {
      const enabled = $('remindersEnabledToggle').checked;
      if (enabled && 'Notification' in window && Notification.permission === 'default') {
        await Notification.requestPermission();
      }
      appState.settings.reminders = {
        ...appState.settings.reminders,
        enabled: enabled && (!('Notification' in window) || Notification.permission === 'granted'),
        breakfast: $('remBreakfastTime').value || '07:30',
        lunch: $('remLunchTime').value || '12:30',
        dinner: $('remDinnerTime').value || '19:00',
        prepTime: $('remPrepTime').value || '20:00'
      };
      await persist();
      renderTodayHero();
      startReminderLoop();
      closeRemindersModal();
      showToast(appState.settings.reminders.enabled ? 'Meal reminders saved & active' : 'Reminder settings saved');
    });

    document.addEventListener('submit', async (e) => {
      const form = e.target.closest('#quickMealForm');
      if (!form) return;
      e.preventDefault();
      const input = $('quickMealInput');
      const val = (input?.value || '').trim();
      if (!val) return;
      const ymd = form.dataset.quickDate || ui.selectedDate;
      const slot = form.dataset.quickSlot || 'lunch';
      const entry = `${CUSTOM_MEAL_PREFIX}${val}`;
      const rec = getDayRecord(ymd);
      if (!rec[slot].includes(entry)) {
        rec[slot] = [...rec[slot], entry];
        appState.calendarPlan[ymd] = rec;
        await persist();
        ui.selectedDate = ymd;
        ui.weekMonday = toYMD(getMondayOfWeek(parseYMD(ymd)));
        renderPlan();
      }
      closeDayPicker();
      showToast(`Added "${val}"`);
    });

    $('addDayToGroceriesBtn').addEventListener('click', async () => {
      const dayRec = getDayRecord(ui.selectedDate);
      const allIds = [...dayRec.breakfast, ...dayRec.lunch, ...dayRec.dinner, ...dayRec.juice];
      if (!allIds.length) {
        showToast('Add a meal to this day first');
        return;
      }
      for (const rId of allIds) {
        const r = getRecipeById(rId);
        if (!r) continue;
        const existing = appState.groceryEntries.find((e) => e.recipeId === rId);
        if (existing) existing.servings += r.servings;
        else appState.groceryEntries.push({ recipeId: rId, servings: r.servings });
      }
      await persist();
      renderGroceries();
      setView('groceries');
      showToast('Added day meals to Market List');
    });

    document.addEventListener('click', async (e) => {
      const randomFilterBtn = e.target.closest('[data-random-filter]');
      if (randomFilterBtn) {
        ui.randomFilter = randomFilterBtn.dataset.randomFilter;
        pickRandomRecipe();
        renderRandomModal();
        return;
      }

      const modeBtn = e.target.closest('[data-discover-mode]');
      if (modeBtn) {
        ui.discoverMode = modeBtn.dataset.discoverMode;
        renderDiscover();
        return;
      }

      const guideModeBtn = e.target.closest('[data-guide-mode]');
      if (guideModeBtn) {
        ui.guideMode = guideModeBtn.dataset.guideMode;
        renderGuide();
        return;
      }

      const pantryBtn = e.target.closest('[data-toggle-pantry]');
      if (pantryBtn) {
        const key = pantryBtn.dataset.togglePantry;
        const cur = appState.pantryHave || [];
        appState.pantryHave = cur.includes(key) ? cur.filter((x) => x !== key) : [...cur, key];
        await persist();
        renderDiscover();
        return;
      }

      const addMissingBtn = e.target.closest('[data-add-missing]');
      if (addMissingBtn) {
        e.stopPropagation();
        const r = getRecipeById(addMissingBtn.dataset.addMissing);
        if (!r) return;
        const info = getPantryMatchInfo(r);
        for (const ing of info.missing) {
          appState.customGroceries.push({
            id: `miss_${r.id}_${ing.id}_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
            name: ing.name,
            qtyText: `${formatAmount(ing.amount)} ${ing.unit}`,
            aisle: ing.aisle || 'produce',
            estUgx: ing.estUgx || 0,
            checked: false,
            source: `Missing for ${r.title}`
          });
        }
        await persist();
        renderGroceries();
        showToast(`Added ${info.missingCount} missing item(s) to Market List`);
        return;
      }

      const favBtn = e.target.closest('[data-fav-id]');
      if (favBtn) {
        e.stopPropagation();
        await toggleFavorite(favBtn.dataset.favId);
        return;
      }

      const openEl = e.target.closest('[data-open-recipe]');
      if (openEl) {
        openRecipeModal(openEl.dataset.openRecipe);
        return;
      }

      const catBtn = e.target.closest('[data-cat]');
      if (catBtn) {
        ui.category = catBtn.dataset.cat;
        renderDiscover();
        return;
      }

      const cuisineBtn = e.target.closest('[data-cuisine]');
      if (cuisineBtn) {
        ui.cuisine = cuisineBtn.dataset.cuisine;
        renderDiscover();
        return;
      }

      const goalBtn = e.target.closest('[data-goal]');
      if (goalBtn) {
        ui.goal = ui.goal === goalBtn.dataset.goal ? '' : goalBtn.dataset.goal;
        renderDiscover();
        return;
      }

      const dateBtn = e.target.closest('[data-select-date]');
      if (dateBtn) {
        ui.selectedDate = dateBtn.dataset.selectDate;
        ui.weekMonday = toYMD(getMondayOfWeek(parseYMD(ui.selectedDate)));
        renderPlan();
        return;
      }

      const toggleDoneBtn = e.target.closest('[data-toggle-done]');
      if (toggleDoneBtn) {
        const slot = toggleDoneBtn.dataset.toggleDone;
        if (!appState.mealDone) appState.mealDone = {};
        if (!appState.mealDone[todayStr]) appState.mealDone[todayStr] = {};
        appState.mealDone[todayStr][slot] = !appState.mealDone[todayStr][slot];
        await persist();
        renderTodayHero();
        return;
      }

      const pickForDateBtn = e.target.closest('[data-pick-for-date]');
      if (pickForDateBtn) {
        const ymd = pickForDateBtn.dataset.pickForDate;
        const slot = pickForDateBtn.dataset.pickSlot;
        ui.selectedDate = ymd;
        openRecipePickerForSlot(slot, ymd);
        return;
      }

      const pickerRemBtn = e.target.closest('[data-picker-remove-date]');
      if (pickerRemBtn) {
        const ymd = pickerRemBtn.dataset.pickerRemoveDate;
        const slot = pickerRemBtn.dataset.pickerRemoveSlot;
        const idx = Number(pickerRemBtn.dataset.pickerRemoveIdx);
        const rec = getDayRecord(ymd);
        rec[slot] = rec[slot].filter((_, i) => i !== idx);
        appState.calendarPlan[ymd] = rec;
        await persist();
        renderPlan();
        openRecipePickerForSlot(slot, ymd);
        return;
      }

      const slotPickBtn = e.target.closest('[data-pick-for-slot]');
      if (slotPickBtn) {
        openRecipePickerForSlot(slotPickBtn.dataset.pickForSlot);
        return;
      }

      const choosePickerSlot = e.target.closest('[data-choose-picker-slot]');
      if (choosePickerSlot) {
        ui.pickerSlot = choosePickerSlot.dataset.choosePickerSlot;
        openSlotPickerForRecipe._render?.();
        return;
      }

      const assignBtn = e.target.closest('[data-assign-date]');
      if (assignBtn) {
        const ymd = assignBtn.dataset.assignDate;
        const slot = assignBtn.dataset.assignSlot;
        const rId = assignBtn.dataset.assignRecipe;
        const rec = getDayRecord(ymd);
        if (!rec[slot].includes(rId)) {
          rec[slot] = [...rec[slot], rId];
          appState.calendarPlan[ymd] = rec;
          await persist();
          ui.selectedDate = ymd;
          ui.weekMonday = toYMD(getMondayOfWeek(parseYMD(ymd)));
          renderPlan();
        }
        closeDayPicker();
        showToast(`Scheduled for ${MEAL_SLOTS.find((s) => s.id === slot)?.label || slot}`);
        return;
      }

      const remSlotBtn = e.target.closest('[data-remove-slot]');
      if (remSlotBtn) {
        const slot = remSlotBtn.dataset.removeSlot;
        const idx = Number(remSlotBtn.dataset.removeIdx);
        const rec = getDayRecord(ui.selectedDate);
        rec[slot] = rec[slot].filter((_, i) => i !== idx);
        appState.calendarPlan[ui.selectedDate] = rec;
        await persist();
        renderPlan();
        return;
      }

      const groceryFilterBtn = e.target.closest('[data-grocery-filter]');
      if (groceryFilterBtn) {
        ui.groceryAisleFilter = groceryFilterBtn.dataset.groceryFilter;
        renderGroceries();
        return;
      }

      const stapleBtn = e.target.closest('[data-toggle-staple]');
      if (stapleBtn) {
        const sId = stapleBtn.dataset.toggleStaple;
        const staple = [...QUICK_GROCERY_STAPLES, ...QUICK_FRUIT_STAPLES, ...QUICK_SPICE_STAPLES].find((s) => s.id === sId);
        if (!staple) return;
        const exists = appState.customGroceries.some((c) => c.id === sId);
        if (exists) {
          appState.customGroceries = appState.customGroceries.filter((c) => c.id !== sId);
        } else {
          appState.customGroceries.push({
            id: staple.id,
            name: staple.name,
            qtyText: staple.qtyText,
            aisle: staple.aisle,
            estUgx: staple.estUgx,
            checked: false,
            source: sId.startsWith('spice_')
              ? 'Spice & herb staple'
              : sId.startsWith('fruit_')
                ? 'Fresh fruit staple'
                : 'Market staple'
          });
        }
        await persist();
        renderGroceries();
        return;
      }

      const remCustomBtn = e.target.closest('[data-remove-custom]');
      if (remCustomBtn) {
        const key = remCustomBtn.dataset.removeCustom;
        appState.customGroceries = appState.customGroceries.filter((c) => c.id !== key);
        await persist();
        renderGroceries();
        return;
      }

      const remBasketBtn = e.target.closest('[data-remove-basket]');
      if (remBasketBtn) {
        const idx = Number(remBasketBtn.dataset.removeBasket);
        appState.groceryEntries = appState.groceryEntries.filter((_, i) => i !== idx);
        await persist();
        renderGroceries();
        return;
      }

      const checkBtn = e.target.closest('[data-toggle-grocery]');
      if (checkBtn) {
        const key = checkBtn.dataset.toggleGrocery;
        if (checkBtn.dataset.custom === '1') {
          appState.customGroceries = appState.customGroceries.map((c) =>
            c.id === key ? { ...c, checked: !c.checked } : c
          );
        } else {
          appState.groceryChecked[key] = !appState.groceryChecked[key];
        }
        await persist();
        renderGroceries();
        return;
      }

      const priceBtn = e.target.closest('[data-edit-price]');
      if (priceBtn) {
        const key = priceBtn.dataset.editPrice;
        const cur = Number(priceBtn.dataset.currentPrice) || 0;
        const nextStr = prompt('Enter market price in UGX:', String(cur));
        if (nextStr === null) return;
        const nextVal = Math.max(0, Math.round(Number(nextStr.replace(/[^\d.]/g, '')) || 0));
        if (priceBtn.dataset.custom === '1') {
          appState.customGroceries = appState.customGroceries.map((c) =>
            c.id === key ? { ...c, estUgx: nextVal } : c
          );
        } else {
          appState.priceOverrides[key] = nextVal;
        }
        await persist();
        renderGroceries();
        return;
      }

      const timerBtn = e.target.closest('[data-start-timer]');
      if (timerBtn) {
        startCookingTimer(Number(timerBtn.dataset.startTimer), timerBtn.dataset.timerLabel);
        return;
      }

      const stopTimerBtn = e.target.closest('[data-stop-timer]');
      if (stopTimerBtn) {
        stopCookingTimer(stopTimerBtn.dataset.stopTimer);
        return;
      }

      const palBtn = e.target.closest('[data-pick-palette]');
      if (palBtn) {
        appState.settings.theme = palBtn.dataset.pickPalette;
        applyPalette(appState.settings.theme);
        await persist();
        renderGuide();
        showToast('Cookbook palette updated');
      }
    });

    $('closeRecipeBtn').addEventListener('click', closeRecipeModal);
    $('recipeModal').addEventListener('click', (e) => {
      if (e.target === $('recipeModal')) closeRecipeModal();
    });
    $('detailFavBtn').addEventListener('click', () => {
      if (ui.detailRecipeId) toggleFavorite(ui.detailRecipeId);
    });
    $('wakeLockBtn').addEventListener('click', toggleWakeLock);

    $('servingsMinusBtn').addEventListener('click', () => {
      ui.detailServings = Math.max(1, ui.detailServings - 1);
      renderRecipeDetailBody();
    });
    $('servingsPlusBtn').addEventListener('click', () => {
      ui.detailServings = Math.min(12, ui.detailServings + 1);
      renderRecipeDetailBody();
    });

    $('addToGroceryBtn').addEventListener('click', async () => {
      if (!ui.detailRecipeId) return;
      const existing = appState.groceryEntries.find((e) => e.recipeId === ui.detailRecipeId);
      if (existing) existing.servings += ui.detailServings;
      else appState.groceryEntries.push({ recipeId: ui.detailRecipeId, servings: ui.detailServings });
      await persist();
      renderGroceries();
      showToast('Added ingredients to Market List');
    });

    $('addToPlanBtn').addEventListener('click', () => {
      if (ui.detailRecipeId) openSlotPickerForRecipe(ui.detailRecipeId);
    });

    $('closeDayPickerBtn').addEventListener('click', closeDayPicker);
    $('dayPickerModal').addEventListener('click', (e) => {
      if (e.target === $('dayPickerModal')) closeDayPicker();
    });

    $('buildGroceriesFromWeekBtn').addEventListener('click', async () => {
      const counts = new Map();
      for (const { ymd } of getWeekDates(ui.weekMonday)) {
        const rec = getDayRecord(ymd);
        const ids = [...rec.breakfast, ...rec.lunch, ...rec.dinner, ...rec.juice];
        for (const rId of ids) {
          const r = getRecipeById(rId);
          if (!r) continue;
          counts.set(rId, (counts.get(rId) || 0) + r.servings);
        }
      }
      if (!counts.size) {
        showToast('Schedule at least one meal in this week first');
        return;
      }
      appState.groceryEntries = Array.from(counts.entries()).map(([recipeId, servings]) => ({ recipeId, servings }));
      appState.groceryChecked = {};
      await persist();
      renderGroceries();
      setView('groceries');
      showToast("Built Market List for this week's menu");
    });

    $('clearWeekPlanBtn').addEventListener('click', async () => {
      for (const { ymd } of getWeekDates(ui.weekMonday)) {
        delete appState.calendarPlan[ymd];
      }
      await persist();
      renderPlan();
      showToast('Cleared meals for this week');
    });

    $('syncWeekGroceriesToggle')?.addEventListener('change', async (e) => {
      appState.settings.syncWeekGroceries = e.target.checked;
      await persist();
      renderGroceries();
    });

    $('autoBuildWeekListBtn')?.addEventListener('click', async () => {
      const shuffle = (arr) => [...arr].sort(() => Math.random() - 0.5);
      const breakfasts = shuffle(data.RECIPES.filter((r) => r.category === 'breakfast'));
      const lunches = shuffle(data.RECIPES.filter((r) => r.category === 'salads' || r.category === 'quick'));
      const dinners = shuffle(data.RECIPES.filter((r) => r.category === 'onepot' || r.category === 'slow'));
      const drinks = shuffle(data.RECIPES.filter((r) => r.category === 'juices' || r.category === 'teas'));
      const week = getWeekDates(ui.weekMonday);
      week.forEach(({ ymd }, idx) => {
        const rec = getDayRecord(ymd);
        if (!rec.breakfast.length && breakfasts.length) rec.breakfast = [breakfasts[idx % breakfasts.length].id];
        if (!rec.lunch.length && lunches.length) rec.lunch = [lunches[idx % lunches.length].id];
        if (!rec.dinner.length && dinners.length) rec.dinner = [dinners[idx % dinners.length].id];
        if (!rec.juice.length && drinks.length) rec.juice = [drinks[idx % drinks.length].id];
        appState.calendarPlan[ymd] = rec;
      });
      appState.settings.syncWeekGroceries = true;
      await persist();
      renderPlan();
      renderGroceries();
      showToast('7-day menu & full Market List built!');
    });

    $('resetNextShopBtn')?.addEventListener('click', async () => {
      appState.groceryChecked = {};
      appState.customGroceries = appState.customGroceries.map((c) => ({ ...c, checked: false }));
      await persist();
      renderGroceries();
      showToast('Unchecked all items — ready for your next shop');
    });

    $('syncFavGroceriesToggle')?.addEventListener('change', async (e) => {
      appState.settings.syncFavoritesGroceries = Boolean(e.target.checked);
      await persist();
      renderGroceries();
      showToast(e.target.checked ? 'Saved Favorites included in Market List' : 'Saved Favorites removed from auto-sync');
    });

    $('hidePantryGroceriesToggle')?.addEventListener('change', async (e) => {
      appState.settings.hidePantryInGroceries = Boolean(e.target.checked);
      await persist();
      renderGroceries();
      showToast(e.target.checked ? 'Hiding items already in My Kitchen' : 'Showing all items including pantry');
    });

    $('clearCheckedGroceriesBtn')?.addEventListener('click', async () => {
      appState.customGroceries = appState.customGroceries.filter((c) => !c.checked);
      appState.groceryChecked = {};
      await persist();
      renderGroceries();
      showToast('Cleared packed items');
    });

    $('clearGroceryBasketBtn').addEventListener('click', async () => {
      appState.groceryEntries = [];
      appState.groceryChecked = {};
      appState.customGroceries = [];
      appState.settings.syncWeekGroceries = false;
      await persist();
      renderGroceries();
      showToast('Market list cleared');
    });

    $('customGroceryForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = $('customItemName').value.trim();
      if (!name) return;
      const aisle = $('customItemAisle')?.value || 'produce';
      const ugx = Math.max(0, Math.round(Number($('customItemUgx').value) || 0));
      appState.customGroceries.push({
        id: `custom_${Date.now()}`,
        name,
        qtyText: '1 item',
        aisle,
        estUgx: ugx,
        checked: false
      });
      $('customItemName').value = '';
      $('customItemUgx').value = '';
      await persist();
      renderGroceries();
    });

    $('copyForPocketLedgerBtn').addEventListener('click', copyForPocketLedger);
    $('copyAmountBtn').addEventListener('click', copyGroceryAmount);
    $('copyGrocerySummaryBtn').addEventListener('click', copyGrocerySummary);

    $('savePlUrlBtn').addEventListener('click', async () => {
      const val = $('pocketLedgerUrlInput').value.trim() || 'https://pocketledger-brd.pages.dev/';
      appState.settings.pocketLedgerUrl = val;
      await persist();
      showToast('PocketLedger URL saved');
    });

    document.addEventListener('error', (e) => {
      const img = e.target;
      if (!img || img.tagName !== 'IMG') return;
      const attempt = Number(img.dataset.retry || 0);
      if (attempt >= 2) {
        img.classList.add('img-broken');
        return;
      }
      img.dataset.retry = String(attempt + 1);
      const baseSrc = (img.getAttribute('src') || '').split('?')[0];
      if (!baseSrc) return;
      setTimeout(() => {
        if (img.isConnected) img.src = `${baseSrc}?retry=${attempt + 1}`;
      }, attempt === 0 ? 350 : 1000);
    }, true);

    $('addCoreFruitsBtn')?.addEventListener('click', async () => {
      let added = 0;
      for (const f of QUICK_FRUIT_STAPLES) {
        if (!f.core) continue;
        if (!appState.customGroceries.some((c) => c.id === f.id)) {
          appState.customGroceries.push({
            id: f.id,
            name: f.name,
            qtyText: f.qtyText,
            aisle: f.aisle,
            estUgx: f.estUgx,
            checked: false,
            source: 'Weekly fruit basket'
          });
          added++;
        }
      }
      await persist();
      renderGroceries();
      showToast(added ? `Added ${added} fresh fruits to your list` : 'Core fruits are already on your list');
    });

    $('addCoreSpicesBtn')?.addEventListener('click', async () => {
      let added = 0;
      for (const s of QUICK_SPICE_STAPLES) {
        if (!s.core) continue;
        if (!appState.customGroceries.some((c) => c.id === s.id)) {
          appState.customGroceries.push({
            id: s.id,
            name: s.name,
            qtyText: s.qtyText,
            aisle: s.aisle,
            estUgx: s.estUgx,
            checked: false,
            source: 'Spice starter kit'
          });
          added++;
        }
      }
      await persist();
      renderGroceries();
      showToast(added ? `Added ${added} core spices to your list` : 'Core spices are already on your list');
    });

    $('exportBackupBtn').addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(appState, null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `nourishtable-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(a.href);
      showToast('Backup exported');
    });

    $('importBackupInput').addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        const parsed = JSON.parse(await file.text());
        appState = window.NourishDB.mergeWithDefaults(parsed);
        await persist();
        applyPalette(appState.settings.theme);
        renderAll();
        showToast('Backup restored');
      } catch {
        showToast('Invalid JSON backup file');
      }
      e.target.value = '';
    });

    $('checkUpdateBtn').addEventListener('click', async () => {
      const btn = $('checkUpdateBtn');
      if (btn.disabled) return;
      const origLabel = btn.textContent;
      btn.disabled = true;
      btn.textContent = 'Checking...';
      try {
        if (!('serviceWorker' in navigator)) {
          showToast(`NourishTable v${APP_VERSION}`);
          return;
        }

        // Fetch live sw.js bypassing browser HTTP cache so iOS Safari cannot hide a newer deploy
        let remoteVer = null;
        try {
          const swResp = await fetch(`./sw.js?t=${Date.now()}`, { cache: 'no-store' });
          if (swResp.ok) {
            const swText = await swResp.text();
            const m = swText.match(/nourishtable-shell-v(\d+)/);
            if (m) remoteVer = Number(m[1]);
          }
        } catch {
          showToast('Offline — connect to internet to check updates');
          return;
        }

        const reg = (await navigator.serviceWorker.getRegistration()) ||
          (await navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }));

        let reloaded = false;
        const doReload = () => {
          if (reloaded) return;
          reloaded = true;
          location.reload();
        };
        navigator.serviceWorker.addEventListener('controllerchange', doReload, { once: true });

        await reg.update();

        const hasNewerRemote = remoteVer !== null && remoteVer > APP_VERSION;
        const pendingWorker = reg.waiting || reg.installing;

        if (!hasNewerRemote && !pendingWorker) {
          showToast(`Up to date (v${APP_VERSION})`);
          return;
        }

        showToast(hasNewerRemote ? `Updating to v${remoteVer}...` : 'Installing update...');

        if (reg.waiting) {
          reg.waiting.postMessage({ type: 'SKIP_WAITING' });
        } else if (reg.installing) {
          await new Promise((resolve) => {
            const w = reg.installing;
            const timer = setTimeout(resolve, 4000);
            w.addEventListener('statechange', () => {
              if (w.state === 'installed' || w.state === 'activated' || w.state === 'redundant') {
                clearTimeout(timer);
                if (w.state === 'installed') w.postMessage({ type: 'SKIP_WAITING' });
                resolve();
              }
            });
          });
        }

        // Guarantee fresh shell load if remote version is ahead (keep image caches intact)
        if (hasNewerRemote && 'caches' in window) {
          const keys = await caches.keys();
          await Promise.all(
            keys
              .filter((k) => k.startsWith('nourishtable-shell-') && k !== `nourishtable-shell-v${remoteVer}`)
              .map((k) => caches.delete(k))
          );
        }

        setTimeout(doReload, 350);
      } catch {
        showToast('Update check failed — try again in a moment');
      } finally {
        btn.disabled = false;
        btn.textContent = origLabel;
      }
    });
  }

  async function registerSw() {
    if (!('serviceWorker' in navigator)) return;
    try {
      await navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' });
    } catch {
      // ignore local file protocol
    }
  }

  async function init() {
    hydrateStaticIcons();
    appState = window.NourishDB.loadLocalSync();
    applyPalette(appState.settings.theme);
    bindEvents();
    renderAll();
    registerSw();
    startReminderLoop();
    navigator.serviceWorker?.addEventListener('message', (event) => {
      if (event.data?.type === 'OPEN_PLANNER') setView('plan');
    });
    const prevSnapshot = JSON.stringify(appState);
    const idbState = await window.NourishDB.loadState();
    if (idbState && JSON.stringify(idbState) !== prevSnapshot) {
      appState = idbState;
      applyPalette(appState.settings.theme);
      renderAll();
    }
  }

  init();
})();
