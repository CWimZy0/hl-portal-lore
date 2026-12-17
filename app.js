(() => {
  "use strict";

  const COLLAPSE_KEY = "hl_portal_wiki_v3_collapsed";
  const docRoot = document.getElementById("docRoot");
  const tocList = document.getElementById("tocList");
  const metaStats = document.getElementById("metaStats");
  const searchInput = document.getElementById("searchInput");
  const expandAllBtn = document.getElementById("expandAllBtn");
  const collapseAllBtn = document.getElementById("collapseAllBtn");
  const menuToggleBtn = document.getElementById("menuToggleBtn");
  const sidebar = document.getElementById("sidebar");
  const backToTopBtn = document.getElementById("backToTopBtn");

  const CHAPTER_MEDIA = [
    {
      match: /Black Mesa Incident|Катастрофа в Нью-Мексико/i,
      url: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/70/header.jpg",
      caption: "Исследовательский комплекс Чёрная Меза. Сектор аномальных материалов."
    },
    {
      match: /Portal Stories:\s*Mel/i,
      url: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/317400/header.jpg",
      caption: "Законсервированные уровни Aperture Science (хроника Мел)."
    },
    {
      match: /Entropy:\s*Zero 2/i,
      url: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1583720/header.jpg",
      caption: "Досье № 3650. Арктическая экспедиция."
    },
    {
      match: /Entropy:\s*Zero/i,
      url: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/714070/header.jpg",
      caption: "Сити-10. Оперативный архив Гражданской Обороны."
    },
    {
      match: /Portal:\s*Revolution/i,
      url: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/601360/header.jpg",
      caption: "Промежуточная эпоха комплекса. Стирание следов."
    },
    {
      match: /Пробуждение Челл|Portal 1/i,
      url: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/400/header.jpg",
      caption: "Центр развития Aperture Science. Испытательные камеры."
    },
    {
      match: /^ГЛАВА VI:|ТАЙНА ХРАНИЛИЩА\s*\(/i,
      url: "img/QuarantineZone/QuarantineZone.webp",
      caption: "Карантинная зона Сити-17."
    },
    {
      match: /^Тайна Хранилища:\s*Аликс Вэнс/i,
      url: "img/QuarantineZone/A3_distillery_vault.webp",
      caption: "Хранилище (The Vault) в небе над Сити-17."
    },
    {
      match: /^ГЛАВА VII:|ПЛАМЯ ВОССТАНИЯ/i,
      url: "img/citadel/D3_c17_070006.JPG.webp",
      caption: "Сити-17 и Цитадель Альянса."
    },
    {
      match: /Episode One|Эвакуация Сити-17/i,
      url: "img/citadel/Citadel_core_drop.webp",
      caption: "Критическая нестабильность ядра Цитадели."
    },
    {
      match: /Episode Two|Белая Роща|Белой Роще/i,
      url: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/420/header.jpg",
      caption: "Белая Роща. Арктический след «Борея»."
    },
    {
      match: /Portal 2|ВЕЧНОСТЬ В ТИШИНЕ/i,
      url: "img/reawakening of complex.jpg",
      caption: "Пробуждение комплекса спустя тысячелетия."
    },
    {
      match: /Reloaded/i,
      url: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1255980/header.jpg",
      caption: "Эксперименты с четвёртым измерением и временными порталами."
    },
    {
      match: /Thinking with Time Machine/i,
      url: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/286080/header.jpg",
      caption: "Петли темпорального дублирования."
    },
    {
      match: /Desk Job/i,
      url: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1902490/header.jpg",
      caption: "Смежная ветвь. Конвейерная линия и каменный монумент Кейва."
    },
    {
      match: /The Lab/i,
      url: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/450390/header.jpg",
      caption: "Карманные вселенные Aperture."
    },
    {
      match: /Hand Lab/i,
      url: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/868020/header.jpg",
      caption: "Сектор калибровки манипуляторов и турелей."
    },
    {
      match: /Манн Ко/i,
      url: "img/CompanionCube.jpg",
      caption: "Мир наёмников Манн Ко. Утечка артефактов."
    },
    {
      match: /Поле Древних/i,
      url: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/570/header.jpg",
      caption: "Поле Древних. Голоса Наблюдателей над битвой."
    }
  ];

  let collapsedSet = new Set();
  try {
    const saved = JSON.parse(localStorage.getItem(COLLAPSE_KEY) || "[]");
    if (Array.isArray(saved)) collapsedSet = new Set(saved);
  } catch {}

  function saveCollapsed() {
    try {
      localStorage.setItem(COLLAPSE_KEY, JSON.stringify(Array.from(collapsedSet)));
    } catch {}
  }

  function slugify(text, idx) {
    return (
      "sec_" +
      idx +
      "_" +
      String(text || "")
        .toLowerCase()
        .replace(/[^a-zа-яё0-9]+/gi, "_")
        .replace(/^_+|_+$/g, "")
        .slice(0, 32)
    );
  }

  function buildInfobox() {
    const box = document.createElement("aside");
    box.className = "mw-infobox";
    box.innerHTML = `
      <div class="mw-infobox-title">Архив Нанимателей</div>
      <table>
        <tr><th>Статус</th><td>Сводная хроника</td></tr>
        <tr><th>Куратор</th><td>Агент G-Man</td></tr>
        <tr><th>Объекты</th><td>Black Mesa, Aperture Science</td></tr>
        <tr><th>Активы</th><td>Г. Фримен, А. Вэнс, Челл, Мел</td></tr>
        <tr><th>Аномалии</th><td>Альянс, Срыв физики, Пророки</td></tr>
      </table>
    `;
    return box;
  }

  const CHARACTER_MEDIA = [
    // Глава I–II (1940–1980-е)
    { era: /ГЛАВА I|Aperture Science: От занавесок/i, match: /Кейв\s+Джонсон|1943|1947/i, url: "img/Cave Johnson/Cave_johnson_50s.webp", caption: "Основатель Aperture Science Кейв Джонсон (1950-е гг.)." },
    { era: /ГЛАВА I|Aperture Science: От занавесок/i, match: /1970-е/i, url: "img/Cave Johnson/Cave_johnson_70s.webp", caption: "Кейв Джонсон в период кризиса (1970-е гг.)." },
    { era: /ГЛАВА I|Aperture Science: От занавесок/i, match: /1980-е|лунные камни/i, url: "img/Cave Johnson/Cave_johnson_80s.webp", caption: "Кейв Джонсон на пороге болезни (1980-е гг.)." },
    { era: /ГЛАВА I|Aperture Science: От занавесок/i, match: /Кэролайн/i, url: "img/Cave Johnson/Cave_and_caroline_70s.webp", caption: "Кейв Джонсон и Кэролайн." },
    { era: /ГЛАВА I|Black Mesa Research/i, match: /Брин/i, url: "img/Breen/Breen.webp", caption: "Администратор комплекса Уоллес Брин." },
    { era: /ГЛАВА II|СПЯЩАЯ ЧЕМПИОНКА/i, match: /Мел/i, url: "img/Mel/PSM_Mel.webp", caption: "Олимпийская чемпионка Мел." },

    // Глава III (Катастрофа в Black Mesa и пробуждение GLaDOS)
    { era: /ГЛАВА III|Катастрофа в Нью-Мексико/i, match: /Гордон\s+Фримен/i, url: "img/Gordon Freeman/Gordon_blackmesa.webp", caption: "Гордон Фримен в костюме HEV Mark IV (Black Mesa)." },
    { era: /ГЛАВА III|Катастрофа в Нью-Мексико/i, match: /Илай|Кляйнер/i, url: "img/Eli/Eli_and_Kleiner_HL1.webp", caption: "Илай Вэнс и Айзек Кляйнер в Чёрной Мезе." },
    { era: /ГЛАВА III|Катастрофа в Нью-Мексико/i, match: /Барни\s+Калхаун/i, url: "img/Barney/Barney_HLBS.webp", caption: "Охранник Барни Калхаун (Blue Shift)." },
    { era: /ГЛАВА III|Катастрофа в Нью-Мексико/i, match: /Розенберг/i, url: "img/Rosenberg/Rosenberg_bust_BS.webp", caption: "Доктор Розенберг." },
    { era: /ГЛАВА III|Катастрофа в Нью-Мексико/i, match: /Колетт\s+Грин/i, url: "img/Colette/Colette_Green.webp", caption: "Доктор Колетт Грин." },
    { era: /ГЛАВА III|Катастрофа в Нью-Мексико/i, match: /Джин[аы]\s+Кросс/i, url: "img/Gina/Gina_Cross.webp", caption: "Доктор Джина Кросс." },
    { era: /ГЛАВА III|Катастрофа в Нью-Мексико/i, match: /Адриан\s+Шепард/i, url: "img/Shephard/Shephard.webp", caption: "Капрал HECU Адриан Шепард." },
    { era: /ГЛАВА III|Катастрофа в Нью-Мексико/i, match: /Нихилант/i, url: "img/Nihilanth/Nihilanth_model.webp", caption: "Нихилант, повелитель Зена." },
    { era: /ГЛАВА III|Пробуждение GLaDOS/i, match: /GLaDOS|ГЛэДОС/i, url: "img/GLaDOS/Glados_P1.webp", caption: "Первый корпус GLaDOS (Aperture Science)." },
    { era: /ГЛАВА III|Пробуждение GLaDOS/i, match: /Раттман/i, url: "img/Rattman/Ratman_infobox.webp", caption: "Даг Раттман («Человек-крыса»)." },

    // Глава IV–V (Падение, Плохой Коп, Portal 1, Revolution, Mel)
    { era: /ГЛАВА IV|3650|Плохой Коп/i, match: /3650|Уилсон/i, url: "img/Eiden/Ez2wilsoneiden.webp", caption: "Элитный юнит № 3650 («Плохой Коп») и Уилсон." },
    { era: /ГЛАВА V|Пробуждение Челл/i, match: /Челл/i, url: "img/Chell/Chell_P1.webp", caption: "Испытуемая Челл в первом цикле испытаний." },
    { era: /ГЛАВА V|Стирлинг|Revolution/i, match: /Стирлинг/i, url: "img/Portal Revolution/Stirling.jpg", caption: "Сфера Стирлинг." },
    { era: /ГЛАВА V|Стирлинг|Revolution/i, match: /Эмили/i, url: "img/Portal Revolution/Emilia.webp", caption: "Эмилия Конли." },
    { era: /ГЛАВА V|Пробуждение Мел/i, match: /Вёрджил|Верджил/i, url: "img/Vergil/Vergil.webp", caption: "Ядро Вёрджил." },
    { era: /ГЛАВА V|Пробуждение Мел/i, match: /AEGIS/i, url: "img/AEGIS/AEGIS_СВОРА.jpg", caption: "Защитная система AEGIS." },

    // Глава VI (Half-Life: Alyx)
    { era: /ГЛАВА VI|ТАЙНА СВОДА/i, match: /Аликс/i, url: "img/Alyx Vance/HLA_Alyx01.webp", caption: "Аликс Вэнс в карантинной зоне Сити-17." },
    { era: /ГЛАВА VI|ТАЙНА СВОДА/i, match: /Рассел/i, url: "img/Rassel/Rassel.webp", caption: "Рассел." },
    { era: /ГЛАВА VI|ТАЙНА СВОДА/i, match: /Пёс|Пса/i, url: "img/DOG/DOG_HLA.webp", caption: "Пёс (ранняя конфигурация)." },
    { era: /ГЛАВА VI|ТАЙНА СВОДА/i, match: /Советник/i, url: "img/Advisor/HLA_Advisor.webp", caption: "Советник Альянса." },

    // Глава VII–VIII (Half-Life 2 и Эпизоды)
    { era: /ГЛАВА VII|Возвращение Гордона/i, match: /Гордон\s+Фримен/i, url: "img/Gordon Freeman/Gordon_HL2.webp", caption: "Гордон Фримен (HEV Mark V, Сити-17)." },
    { era: /ГЛАВА VII|Возвращение Гордона/i, match: /Аликс/i, url: "img/Alyx Vance/Alyx_HL2.webp", caption: "Аликс Вэнс (период восстания в Сити-17)." },
    { era: /ГЛАВА VII|Возвращение Гордона/i, match: /Барни/i, url: "img/Barney/Barney_HL2.webp", caption: "Барни Калхаун в рядах Сопротивления." },
    { era: /ГЛАВА VII|Возвращение Гордона/i, match: /Илай/i, url: "img/Eli/Eli_HL2.webp", caption: "Илай Вэнс." },
    { era: /ГЛАВА VII|Возвращение Гордона/i, match: /Кляйнер/i, url: "img/Kleiner/Kleiner_HL2.webp", caption: "Доктор Айзек Кляйнер." },
    { era: /ГЛАВА VII|Возвращение Гордона/i, match: /Моссман/i, url: "img/Mossman/Judith_Mossman.webp", caption: "Доктор Джудит Моссман." },
    { era: /ГЛАВА VII|Возвращение Гордона/i, match: /Григорий/i, url: "img/Grigori/FatherGrigori.webp", caption: "Отец Григорий (Рейвенхольм)." },
    { era: /ГЛАВА VII|Возвращение Гордона/i, match: /Пёс|Пса/i, url: "img/DOG/DOG_HL2.webp", caption: "Пёс." },
    { era: /ГЛАВА VIII|Episode Two|Белая Роща/i, match: /Магнуссон/i, url: "img/Magnusson/Arne_Magnusson_bust.webp", caption: "Доктор Арне Магнуссон." },
    { era: /ГЛАВА VIII|Episode Two|Белая Роща/i, match: /Вортигонт/i, url: "img/Vort/Vort_Ep2.webp", caption: "Вортигонты — союзники Сопротивления." },

    // Глава X (Portal 2)
    { era: /ГЛАВА X|ВЕЧНОСТЬ В ТИШИНЕ/i, match: /Челл/i, url: "img/Chell/Chell_p2.webp", caption: "Челл спустя тысячелетия стазиса." },
    { era: /ГЛАВА X|ВЕЧНОСТЬ В ТИШИНЕ/i, match: /Уитли/i, url: "img/Wheatley/Wheatley_module.webp", caption: "Модуль подавления интеллекта Уитли." },
    { era: /ГЛАВА X|ВЕЧНОСТЬ В ТИШИНЕ/i, match: /картофел|PotatOS/i, url: "img/GLaDOS/Potatos_P2.webp", caption: "GLaDOS в автономной картофельной батарее." },
    { era: /ГЛАВА X|ВЕЧНОСТЬ В ТИШИНЕ/i, match: /GLaDOS|ГЛэДОС/i, url: "img/GLaDOS/Glados_P2.webp", caption: "Восстановленный корпус GLaDOS." },
    { era: /ГЛАВА X|ВЕЧНОСТЬ В ТИШИНЕ/i, match: /Атлас|Пи-Боди/i, url: "img/Atlas_Pbody/Atlas_P-body.webp", caption: "Кооперативные единицы Атлас и Пи-Боди." },

    // Глава XI (Мультивселенная и спин-оффы)
    { era: /.*/i, match: /Найджел|Nigel|Гелев(ой|ая)\s+пушк/i, url: "img/nigel.jpg", caption: "Модуль Найджел." },
    { era: /ГЛАВА XI|F-Stop/i, match: /Бетти|Betty/i, url: "img/betty/Portal2_betty.webp", caption: "Проводник ветви F-Stop — Бетти." },
    { era: /ГЛАВА XI/i, match: /Черновики Кейва, Мел и Бетти/i, url: "img/Mel/Mel_P2beta.webp", caption: "Мел (ветвь F-Stop)." },
    { era: /ГЛАВА XI|Desk Job/i, match: /Грейди|Grady/i, url: "img/Grady/ADJ_Grady.webp", caption: "Инструктор Грейди (ветвь Desk Job)." },
    { era: /ГЛАВА XI/i, match: /Ветвь Головы Кейва и турелей-унитазов/i, url: "img/Cave Johnson/ADJ_Cave_Clay.webp", caption: "Голова Кейва Джонсона (ветвь Desk Job)." },
    { era: /ГЛАВА XI|The Lab/i, match: /Бенди|Bendy/i, url: "img/Bendy/Bendy.webp", caption: "Обитатели карманных вселенных — Бенди." },
    { era: /ГЛАВА XI|Hand Lab/i, match: /Hand Lab|Рукопожат|Ядро|Frank/i, url: "img/HandLab/Friendly_Frank_avatar.webp", caption: "Дружелюбный Фрэнк (Hand Lab)." },
    { era: /ГЛАВА XI|Hand Lab/i, match: /Hand Lab|Рукопожат|Ядро|Frank/i, url: "img/HandLab/Alan_avatar.webp", caption: "Алан (Hand Lab)." },
    { era: /ГЛАВА XI|Hand Lab/i, match: /Hand Lab|Рукопожат|Ядро|Frank/i, url: "img/HandLab/Boss_Core_avatar.webp", caption: "Ядро-Босс (Hand Lab)." },
    { era: /ГЛАВА XI|Hand Lab/i, match: /Hand Lab|Рукопожат|Ядро|Frank/i, url: "img/HandLab/Deceptive_Core_avatar.webp", caption: "Обманчивое ядро (Hand Lab)." },

    // Общий fallback для G-Man
    { era: /.*/i, match: /G-Man|Джи-Мена?/i, url: "img/GMan/GMan.webp", caption: "Куратор полевых контрактов: Агент G-Man." }
  ];

  function createTextbookFigure(headingText, figCounter) {
    const found = CHAPTER_MEDIA.find((m) => m.match.test(headingText));
    if (!found) return null;
    figCounter.count += 1;
    const fig = document.createElement("figure");
    fig.className = "textbook-fig " + (figCounter.count % 2 === 1 ? "fig-right" : "fig-left");

    const img = document.createElement("img");
    img.loading = "lazy";
    img.referrerPolicy = "no-referrer";
    img.src = found.url;
    img.alt = found.caption;
    img.onerror = () => fig.remove();

    const cap = document.createElement("figcaption");
    cap.innerHTML = `<strong>Рис. ${figCounter.count}.</strong> ${found.caption}`;

    fig.append(img, cap);
    return fig;
  }

  function renderMarkdownDocument(mdText) {
    // Убираем ASCII-деревья навигации (├─, └─) перед рендерингом
    const cleanedMd = mdText
      .split(/\r?\n/)
      .filter((line) => !/^\s*[├└│]─/.test(line) && !/^\s*(1940–1990-е годы|Май 200-х годов|Вторжение|Эпоха безмолвия|Точка невозврата|Спустя 50 000\+ лет)\s*$/.test(line))
      .join("\n");
    const html = marked.parse(cleanedMd, { gfm: true, breaks: false });
    const temp = document.createElement("div");
    temp.innerHTML = html;

    const figCounter = { count: 0 };
    const usedCharUrls = new Set();

    for (const img of Array.from(temp.querySelectorAll("img"))) {
      img.loading = "lazy";
      const alt = (img.getAttribute("alt") || "").trim();
      const p = img.parentElement;
      if (p && p.tagName === "P" && p.childNodes.length === 1) {
        figCounter.count += 1;
        const fig = document.createElement("figure");
        fig.className = "textbook-fig " + (figCounter.count % 2 === 1 ? "fig-right" : "fig-left");
        fig.appendChild(img);
        const cap = document.createElement("figcaption");
        cap.innerHTML = `<strong>Рис. ${figCounter.count}.</strong> ${alt || "Иллюстрация из архива."}`;
        fig.appendChild(cap);
        p.replaceWith(fig);
      }
    }

    docRoot.innerHTML = "";
    tocList.innerHTML = "";

    const nodes = Array.from(temp.childNodes);
    let introContainer = null;
    let currentSection = null;
    let currentSectionBody = null;
    let currentSub = null;
    let currentSubBody = null;
    let secIdx = 0;

    function ensureIntro() {
      if (!introContainer) {
        introContainer = document.createElement("div");
        introContainer.className = "mw-intro clearfix";
        introContainer.appendChild(buildInfobox());
        docRoot.appendChild(introContainer);
      }
      return introContainer;
    }

    for (const node of nodes) {
      if (node.nodeType === Node.TEXT_NODE && !node.textContent.trim()) continue;

      if (node.nodeType === Node.ELEMENT_NODE && node.tagName === "H1") {
        docRoot.insertBefore(node, docRoot.firstChild);
        const tagline = document.createElement("div");
        tagline.className = "mw-tagline";
        tagline.textContent = "Материал из Библиотеки Алеф — свободного архива Нанимателей";
        node.after(tagline);
        continue;
      }

      if (node.nodeType === Node.ELEMENT_NODE && node.tagName === "H2") {
        secIdx += 1;
        const id = slugify(node.textContent, secIdx);
        const section = document.createElement("section");
        section.className = "mw-section";
        section.id = id;
        const isCollapsed = collapsedSet.has(id);
        if (isCollapsed) section.classList.add("is-collapsed");

        const h2Row = document.createElement("div");
        h2Row.className = "mw-h2-row";
        const h2 = document.createElement("h2");
        h2.textContent = node.textContent;

        const bracket = document.createElement("span");
        bracket.className = "mw-edit-bracket";
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "mw-collapse-link";
        btn.textContent = isCollapsed ? "развернуть" : "свернуть";
        bracket.append("[", btn, "]");

        btn.addEventListener("click", () => {
          section.classList.toggle("is-collapsed");
          const closed = section.classList.contains("is-collapsed");
          btn.textContent = closed ? "развернуть" : "свернуть";
          if (closed) collapsedSet.add(id);
          else collapsedSet.delete(id);
          saveCollapsed();
        });

        h2Row.append(h2, bracket);

        const body = document.createElement("div");
        body.className = "mw-section-body clearfix";
        const fig = createTextbookFigure(node.textContent, figCounter);
        if (fig) body.appendChild(fig);

        section.append(h2Row, body);
        docRoot.appendChild(section);

        currentSection = section;
        currentSectionBody = body;
        currentSub = null;
        currentSubBody = null;

        const tocLink = document.createElement("a");
        tocLink.className = "mw-toc-item mw-toc-h2";
        tocLink.href = `#${id}`;
        tocLink.textContent = node.textContent;
        tocLink.addEventListener("click", (e) => {
          e.preventDefault();
          section.classList.remove("is-collapsed");
          btn.textContent = "свернуть";
          collapsedSet.delete(id);
          saveCollapsed();
          if (window.innerWidth <= 900) sidebar.classList.remove("open");
          const y = section.getBoundingClientRect().top + window.scrollY - 90;
          window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
          history.replaceState(null, "", `#${id}`);
        });
        tocList.appendChild(tocLink);
        continue;
      }

      if (node.nodeType === Node.ELEMENT_NODE && node.tagName === "H3" && currentSectionBody) {
        secIdx += 1;
        const id = slugify(node.textContent, secIdx);
        const sub = document.createElement("div");
        sub.className = "mw-sub";
        sub.id = id;
        const isCollapsed = collapsedSet.has(id);
        if (isCollapsed) sub.classList.add("is-collapsed");

        const h3Row = document.createElement("div");
        h3Row.className = "mw-h3-row";
        const h3 = document.createElement("h3");
        h3.textContent = node.textContent;

        const bracket = document.createElement("span");
        bracket.className = "mw-edit-bracket";
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "mw-collapse-link";
        btn.textContent = isCollapsed ? "развернуть" : "свернуть";
        bracket.append("[", btn, "]");

        btn.addEventListener("click", () => {
          sub.classList.toggle("is-collapsed");
          const closed = sub.classList.contains("is-collapsed");
          btn.textContent = closed ? "развернуть" : "свернуть";
          if (closed) collapsedSet.add(id);
          else collapsedSet.delete(id);
          saveCollapsed();
        });

        h3Row.append(h3, bracket);

        const body = document.createElement("div");
        body.className = "mw-sub-body clearfix";
        const fig = createTextbookFigure(node.textContent, figCounter);
        if (fig) body.appendChild(fig);

        sub.append(h3Row, body);
        currentSectionBody.appendChild(sub);

        currentSub = sub;
        currentSubBody = body;

        const tocLink = document.createElement("a");
        tocLink.className = "mw-toc-item mw-toc-h3";
        tocLink.href = `#${id}`;
        tocLink.textContent = node.textContent;
        tocLink.addEventListener("click", (e) => {
          e.preventDefault();
          currentSection.classList.remove("is-collapsed");
          sub.classList.remove("is-collapsed");
          collapsedSet.delete(currentSection.id);
          collapsedSet.delete(id);
          saveCollapsed();
          if (window.innerWidth <= 900) sidebar.classList.remove("open");
          const y = sub.getBoundingClientRect().top + window.scrollY - 90;
          window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
          history.replaceState(null, "", `#${id}`);
        });
        tocList.appendChild(tocLink);
        continue;
      }

      if (currentSubBody || currentSectionBody) {
        const targetBody = currentSubBody || currentSectionBody;
        const eraContext = (currentSection?.querySelector("h2")?.textContent || "") + " " + (currentSub?.querySelector("h3")?.textContent || "");
        if (node.nodeType === Node.ELEMENT_NODE && (node.tagName === "P" || node.tagName === "LI" || node.tagName === "UL")) {
          for (const cm of CHARACTER_MEDIA) {
            if (!usedCharUrls.has(cm.url) && cm.era.test(eraContext) && cm.match.test(node.textContent)) {
              usedCharUrls.add(cm.url);
              figCounter.count += 1;
              const cFig = document.createElement("figure");
              cFig.className = "textbook-fig " + (figCounter.count % 2 === 1 ? "fig-right" : "fig-left");
              const cImg = document.createElement("img");
              cImg.loading = "lazy";
              cImg.src = cm.url;
              cImg.alt = cm.caption;
              cImg.onerror = () => cFig.remove();
              const cCap = document.createElement("figcaption");
              cCap.innerHTML = `<strong>Рис. ${figCounter.count}.</strong> ${cm.caption}`;
              cFig.append(cImg, cCap);
              targetBody.appendChild(cFig);
            }
          }
        }
        targetBody.appendChild(node);
      } else {
        ensureIntro().appendChild(node);
      }
    }
  }

  expandAllBtn.addEventListener("click", () => {
    for (const el of docRoot.querySelectorAll(".mw-section, .mw-sub")) {
      el.classList.remove("is-collapsed");
      const btn = el.querySelector(".mw-collapse-link");
      if (btn) btn.textContent = "свернуть";
    }
    collapsedSet.clear();
    saveCollapsed();
  });

  collapseAllBtn.addEventListener("click", () => {
    for (const el of docRoot.querySelectorAll(".mw-section, .mw-sub")) {
      el.classList.add("is-collapsed");
      const btn = el.querySelector(".mw-collapse-link");
      if (btn) btn.textContent = "развернуть";
      if (el.id) collapsedSet.add(el.id);
    }
    saveCollapsed();
  });

  menuToggleBtn.addEventListener("click", () => {
    sidebar.classList.toggle("open");
  });

  searchInput.addEventListener("input", () => {
    const q = searchInput.value.trim().toLowerCase();
    for (const sec of docRoot.querySelectorAll(".mw-section")) {
      if (!q) {
        sec.classList.remove("hidden");
        continue;
      }
      const match = sec.textContent.toLowerCase().includes(q);
      sec.classList.toggle("hidden", !match);
      if (match) {
        sec.classList.remove("is-collapsed");
        for (const sub of sec.querySelectorAll(".mw-sub")) {
          if (sub.textContent.toLowerCase().includes(q)) {
            sub.classList.remove("is-collapsed");
          }
        }
      }
    }
  });

  window.addEventListener("scroll", () => {
    backToTopBtn.classList.toggle("hidden", window.scrollY < 400);
  });

  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  async function init() {
    try {
      let mdText = "";
      let sizeBytes = 0;
      try {
        const resp = await fetch("/api/lore", { cache: "no-store" });
        if (resp.ok) {
          const data = await resp.json();
          if (data.ok && data.markdown) {
            mdText = data.markdown;
            sizeBytes = data.size || mdText.length;
          }
        }
      } catch {}

      if (!mdText && typeof window.__STATIC_LORE_MD__ === "string") {
        mdText = window.__STATIC_LORE_MD__;
        sizeBytes = new Blob([mdText]).size;
      }

      if (!mdText) {
        const staticResp = await fetch("lore.md", { cache: "no-store" });
        if (!staticResp.ok) throw new Error("Не найден ни /api/lore, ни lore.md");
        mdText = await staticResp.text();
        sizeBytes = new Blob([mdText]).size;
      }

      const kb = Math.round(sizeBytes / 1024);
      metaStats.textContent = `${kb} КБ`;
      renderMarkdownDocument(mdText);
    } catch (err) {
      docRoot.innerHTML = `<div class="mw-loading">Не удалось загрузить статью: ${err.message}</div>`;
    }
  }

  function setupLightbox() {
    const overlay = document.createElement("div");
    overlay.className = "img-lightbox";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");

    const closeBtn = document.createElement("button");
    closeBtn.className = "img-lightbox-close";
    closeBtn.type = "button";
    closeBtn.setAttribute("aria-label", "Закрыть");
    closeBtn.textContent = "×";

    const fullImg = document.createElement("img");
    const caption = document.createElement("div");
    caption.className = "img-lightbox-caption";

    overlay.append(closeBtn, fullImg, caption);
    document.body.appendChild(overlay);

    const close = () => overlay.classList.remove("open");

    docRoot.addEventListener("click", (e) => {
      const img = e.target.closest(".textbook-fig img");
      if (!img) return;
      fullImg.src = img.currentSrc || img.src;
      fullImg.alt = img.alt || "";
      const fig = img.closest(".textbook-fig");
      const cap = fig ? fig.querySelector("figcaption") : null;
      caption.textContent = cap ? cap.textContent : "";
      overlay.classList.add("open");
    });

    overlay.addEventListener("click", (e) => {
      if (e.target === overlay || e.target === closeBtn || e.target === fullImg) {
        close();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && overlay.classList.contains("open")) {
        close();
      }
    });
  }

  function setupFeedbackModal() {
    const feedbackBtn = document.getElementById("feedbackBtn");
    if (!feedbackBtn) return;

    const modal = document.createElement("div");
    modal.className = "feedback-modal";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.innerHTML = `
      <div class="feedback-card">
        <button type="button" class="feedback-close" aria-label="Закрыть">×</button>
        <h3 class="feedback-title">Оставить отзыв</h3>
        <p class="feedback-sub">Без регистрации — сообщение уйдёт напрямую автору на почту.</p>
        <form class="feedback-form">
          <input type="text" name="nick" class="feedback-input" placeholder="Ваш ник" maxlength="60" required />
          <textarea name="message" class="feedback-textarea" placeholder="Ваш отзыв, замечание или идея..." maxlength="2000" required></textarea>
          <button type="submit" class="feedback-submit">Отправить</button>
          <div class="feedback-status" aria-live="polite"></div>
        </form>
      </div>
    `;
    document.body.appendChild(modal);

    const closeBtn = modal.querySelector(".feedback-close");
    const form = modal.querySelector(".feedback-form");
    const submitBtn = modal.querySelector(".feedback-submit");
    const statusEl = modal.querySelector(".feedback-status");

    const close = () => modal.classList.remove("open");

    feedbackBtn.addEventListener("click", () => {
      statusEl.textContent = "";
      statusEl.classList.remove("error");
      modal.classList.add("open");
    });

    modal.addEventListener("click", (e) => {
      if (e.target === modal || e.target === closeBtn) close();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal.classList.contains("open")) close();
    });

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const nick = form.nick.value.trim();
      const message = form.message.value.trim();
      if (!nick || !message) return;

      submitBtn.disabled = true;
      submitBtn.textContent = "Отправка...";
      statusEl.textContent = "";
      statusEl.classList.remove("error");

      try {
        const resp = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Accept": "application/json"
          },
          body: JSON.stringify({
            access_key: "6c39433c-2dd7-4c0b-9c39-764d8fb6ec68",
            subject: `Отзыв на Библиотеку Алеф от ${nick}`,
            from_name: nick,
            message: message
          })
        });
        const data = await resp.json();
        if (!resp.ok || !data.success) throw new Error(data.message || "Сервер отклонил запрос");
        form.reset();
        statusEl.textContent = "Отзыв отправлен, спасибо!";
        setTimeout(close, 1200);
      } catch {
        statusEl.textContent = "Не удалось отправить. Попробуйте чуть позже.";
        statusEl.classList.add("error");
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = "Отправить";
      }
    });
  }

  setupLightbox();
  setupFeedbackModal();
  init();
})();
