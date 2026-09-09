(function initAzuraDetailModule(globalObject, factory) {
  const api = factory(globalObject);
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (globalObject && globalObject.document) {
    globalObject.AzuraDetails = api;
    if (globalObject.document.readyState === "loading") {
      globalObject.document.addEventListener("DOMContentLoaded", () => api.mount(), { once: true });
    } else {
      api.mount();
    }
    globalObject.dispatchEvent(new CustomEvent("azura:detailsready"));
  }
})(typeof window !== "undefined" ? window : globalThis, function createAzuraDetailModule(root) {
  "use strict";

  const COMPONENT_NAMES = [
    "DetailPageHeader",
    "AvailabilityBadge",
    "QuickAnswerBlock",
    "InfoRow",
    "MetricScale",
    "TasteTag",
    "AllergenAlert",
    "ModificationTable",
    "RecommendationBlock",
    "AlternativeBlock",
    "GuestProfileBlock",
    "SectionCard",
    "DishDetailCard",
    "BarDrinkDetailCard",
    "WineDetailCard",
  ];

  const localized = (ru, en, he) => ({ ru, en, he });

  const ALLERGENS = {
    gluten: localized("Глютен", "Gluten", "גלוטן"),
    crustaceans: localized("Ракообразные", "Crustaceans", "סרטנים"),
    eggs: localized("Яйца", "Eggs", "ביצים"),
    fish: localized("Рыба", "Fish", "דגים"),
    peanuts: localized("Арахис", "Peanuts", "בוטנים"),
    soy: localized("Соя", "Soy", "סויה"),
    milk: localized("Молоко", "Milk", "חלב"),
    nuts: localized("Орехи", "Nuts", "אגוזים"),
    celery: localized("Сельдерей", "Celery", "סלרי"),
    mustard: localized("Горчица", "Mustard", "חרדל"),
    sesame: localized("Кунжут", "Sesame", "שומשום"),
    sulfites: localized("Сульфиты", "Sulphites", "סולפיטים"),
    lupin: localized("Люпин", "Lupin", "תורמוס"),
    molluscs: localized("Моллюски", "Molluscs", "רכיכות"),
  };

  const TEXT = {
    back: localized("Назад", "Back", "חזרה"),
    favoriteAdd: localized("Добавить в избранное", "Add to favorites", "הוספה למועדפים"),
    favoriteRemove: localized("Убрать из избранного", "Remove from favorites", "הסרה מהמועדפים"),
    sectionKitchen: localized("Кухня", "Kitchen", "מטבח"),
    sectionBar: localized("Бар", "Bar", "בר"),
    sectionWine: localized("Вино", "Wine", "יין"),
    available: localized("Доступно", "Available", "זמין"),
    low_stock: localized("Мало осталось", "Low stock", "מלאי נמוך"),
    unavailable: localized("Недоступно", "Unavailable", "לא זמין"),
    seasonal: localized("Сезонная позиция", "Seasonal", "עונתי"),
    quickAnswer: localized("Короткий ответ гостю", "Quick guest answer", "תשובה קצרה לאורח"),
    taste: localized("Вкус", "Taste", "טעם"),
    texture: localized("Текстура", "Texture", "מרקם"),
    temperature: localized("Температура", "Temperature", "טמפרטורה"),
    portion: localized("Порция", "Portion", "מנה"),
    preparation: localized("Время", "Time", "זמן"),
    price: localized("Цена", "Price", "מחיר"),
    ingredients: localized("Основные ингредиенты", "Main ingredients", "מרכיבים עיקריים"),
    serviceDetails: localized("Подробности подачи", "Service details", "פרטי הגשה"),
    allergens: localized("Аллергены", "Allergens", "אלרגנים"),
    noAllergens: localized("Обязательные аллергены не заявлены", "No mandatory allergens declared", "לא הוצהרו אלרגנים המחייבים סימון"),
    allergensUnknown: localized("Информация об аллергенах требует проверки", "Allergen information requires verification", "יש לאמת מידע על אלרגנים"),
    crossContact: localized("Возможен перекрестный контакт", "Cross-contact may be possible", "ייתכן מגע צולב"),
    kitchenConfirm: localized("Необходимо подтверждение кухни", "Kitchen confirmation is required", "נדרש אישור מהמטבח"),
    bartenderConfirm: localized("Необходимо подтверждение бармена", "Bartender confirmation is required", "נדרש אישור מהברמן"),
    modifications: localized("Модификации", "Modifications", "שינויים"),
    allowed: localized("Можно", "Allowed", "אפשר"),
    notAllowed: localized("Нельзя", "Not allowed", "אי אפשר"),
    extraCharge: localized("доплата", "extra charge", "תוספת מחיר"),
    affectsTaste: localized("меняется вкус", "changes taste", "משנה טעם"),
    affectsTime: localized("меняется время", "changes time", "משנה זמן"),
    removesAllergen: localized("убирает аллерген", "removes allergen", "מסיר אלרגן"),
    remainingAllergens: localized("остаются", "remaining", "נשארים"),
    recommendation: localized("Рекомендуем", "Recommend", "מומלץ"),
    pairings: localized("Подходит к", "Pairs with", "מתאים עם"),
    alternatives: localized("Альтернативы", "Alternatives", "חלופות"),
    guestProfile: localized("Подходит гостю", "Best for", "מתאים לאורח"),
    guestPhrase: localized("Фраза гостю", "Guest phrase", "ניסוח לאורח"),
    category: localized("Категория", "Category", "קטגוריה"),
    baseSpirit: localized("Базовый алкоголь", "Base spirit", "אלכוהול בסיס"),
    strength: localized("Крепость", "Strength", "חוזק"),
    sweetness: localized("Сладость", "Sweetness", "מתיקות"),
    acidity: localized("Кислотность", "Acidity", "חמיצות"),
    bitterness: localized("Горечь", "Bitterness", "מרירות"),
    freshness: localized("Свежесть", "Freshness", "רעננות"),
    body: localized("Тело", "Body", "גוף"),
    tannins: localized("Танины", "Tannins", "טאנינים"),
    profile: localized("Вкусовой профиль", "Taste profile", "פרופיל טעם"),
    glass: localized("Бокал", "Glass", "כוס"),
    ice: localized("Лед", "Ice", "קרח"),
    garnish: localized("Гарнир", "Garnish", "קישוט"),
    volume: localized("Объем", "Volume", "נפח"),
    countryRegion: localized("Страна и регион", "Country & region", "מדינה ואזור"),
    grape: localized("Сорт", "Grape", "זן"),
    vintage: localized("Винтаж", "Vintage", "בציר"),
    style: localized("Стиль", "Style", "סגנון"),
    aromas: localized("Ароматы", "Aromas", "ארומות"),
    oak: localized("Дуб", "Oak", "עץ אלון"),
    serving: localized("Подача", "Serving", "הגשה"),
    byGlass: localized("по бокалам", "by the glass", "בכוס"),
    byBottle: localized("бутылкой", "by the bottle", "בבקבוק"),
    pronunciation: localized("Произношение", "Pronunciation", "הגייה"),
    updated: localized("Проверено", "Checked", "נבדק"),
    demo: localized("Демонстрационные данные — подтвердите перед использованием в сервисе", "Demo data — verify before service use", "נתוני הדגמה — יש לאמת לפני שימוש בשירות"),
    sourceLimited: localized("В исходных данных пока нет полного служебного профиля", "The source data does not yet include a full service profile", "נתוני המקור עדיין אינם כוללים פרופיל שירות מלא"),
    cold: localized("Холодное", "Cold", "קר"),
    warm: localized("Теплое", "Warm", "חמים"),
    hot: localized("Горячее", "Hot", "חם"),
    room_temperature: localized("Комнатная", "Room temperature", "טמפרטורת חדר"),
    starter: localized("закуска", "starter", "מנה ראשונה"),
    main: localized("основное", "main", "מנה עיקרית"),
    sharing: localized("в стол", "sharing", "לחלוקה"),
    side: localized("гарнир", "side", "תוספת"),
    dessert: localized("десерт", "dessert", "קינוח"),
    spirit_forward: localized("крепкий коктейль", "spirit-forward", "קוקטייל אלכוהולי מודגש"),
    sour: localized("сауэр", "sour", "סאוור"),
    spritz: localized("спритц", "spritz", "שפריץ"),
    highball: localized("хайбол", "highball", "הייבול"),
    non_alcoholic: localized("безалкогольный", "non-alcoholic", "ללא אלכוהול"),
    whiteDry: localized("белое · сухое", "white · dry", "לבן · יבש"),
    noOak: localized("без выраженного дуба", "no pronounced oak", "ללא עץ אלון מודגש"),
  };

  const ref = (id, ru, en, he, reason) => ({
    id,
    target: id,
    name: localized(ru, en, he),
    reason: reason ? localized(reason.ru, reason.en, reason.he) : undefined,
  });

  const DEMO_DETAILS = {
    "dish:sea-bass-ceviche": {
      type: "dish",
      id: "dish:sea-bass-ceviche",
      slug: "sea-bass-ceviche",
      section: "kitchen",
      image: "generated-scenes/food/scallop-carpaccio.webp",
      name: localized("Севиче из сибаса", "Sea Bass Ceviche", "סביצ׳ה סיבס"),
      quickAnswer: localized(
        "Свежее холодное блюдо из сибаса с яркой цитрусовой кислотностью, лёгкой остротой и кориандром.",
        "A fresh chilled sea bass dish with bright citrus acidity, gentle heat and coriander.",
        "מנה קרה ורעננה מסיבס, עם חמיצות הדרית בולטת, חריפות עדינה וכוסברה."
      ),
      status: "available",
      price: 23,
      currency: "€",
      tasteTags: [
        localized("цитрусовый", "citrusy", "הדרי"),
        localized("свежий", "fresh", "רענן"),
        localized("слегка острый", "gently spicy", "מעט חריף"),
        localized("травянистый", "herbal", "עשבוני"),
      ],
      textureTags: [localized("нежный", "delicate", "עדין")],
      spiceLevel: 2,
      acidityLevel: 5,
      richnessLevel: 1,
      servingTemperature: "cold",
      portionWeight: 220,
      portionUnit: "g",
      portionType: "starter",
      preparationTimeMin: 10,
      preparationTimeMax: 12,
      ingredients: [
        localized("сибас", "sea bass", "סיבס"),
        localized("цитрусовая основа", "citrus base", "בסיס הדרים"),
        localized("чили", "chilli", "צ׳ילי"),
        localized("кориандр", "coriander", "כוסברה"),
      ],
      cookingMethod: localized("холодное маринование", "cold marination", "כבישה קרה"),
      allergens: ["fish"],
      modifications: [
        {
          id: "without-chilli",
          label: localized("Без чили", "No chilli", "ללא צ׳ילי"),
          allowed: true,
          affectsTaste: true,
          removesAllergen: false,
          remainingAllergens: ["fish"],
        },
        {
          id: "without-coriander",
          label: localized("Без кориандра", "No coriander", "ללא כוסברה"),
          allowed: true,
          affectsTaste: true,
          removesAllergen: false,
          remainingAllergens: ["fish"],
        },
        {
          id: "without-citrus-base",
          label: localized("Без цитрусовой основы", "No citrus base", "ללא בסיס הדרים"),
          allowed: false,
          note: localized(
            "Основа определяет блюдо; предложите альтернативу.",
            "The base defines the dish; offer an alternative.",
            "הבסיס מגדיר את המנה; יש להציע חלופה."
          ),
          remainingAllergens: ["fish"],
        },
      ],
      recommendedWine: ref("wine:assyrtiko", "Assyrtiko", "Assyrtiko", "אסירטיקו"),
      alternatives: [
        ref("wine:sauvignon-blanc", "Sauvignon Blanc", "Sauvignon Blanc", "סוביניון בלאן", {
          ru: "более травянистая альтернатива",
          en: "a more herbal alternative",
          he: "חלופה עשבונית יותר",
        }),
      ],
      guestProfile: localized(
        "Для гостя, который любит свежие холодные блюда, яркую кислотность и лёгкую остроту.",
        "For a guest who enjoys fresh chilled dishes, bright acidity and gentle heat.",
        "לאורח שאוהב מנות קרות ורעננות, חמיצות בולטת וחריפות עדינה."
      ),
      guestPhrase: localized(
        "Это лёгкое цитрусовое севиче: свежее, чуть острое и не тяжёлое.",
        "It is a light citrus ceviche: fresh, gently spicy and never heavy.",
        "זהו סביצ׳ה הדרי קליל: רענן, מעט חריף ולא כבד."
      ),
      updatedAt: "2026-08-21",
      verifiedBy: localized("требует проверки шефом", "chef verification required", "נדרש אימות שף"),
      demo: true,
      searchAliases: "не острое без чили рыба к севиче cold fish citrus starter",
    },

    "bar:negroni": {
      type: "bar",
      id: "bar:negroni",
      slug: "negroni",
      section: "bar",
      image: "generated-scenes/drinks/negroni.webp",
      name: localized("Негрони", "Negroni", "נגרוני"),
      quickAnswer: localized(
        "Горький, крепкий классический коктейль на джине с насыщенным травяно-цитрусовым профилем.",
        "A bitter, strong gin classic with a rich herbal-citrus profile.",
        "קוקטייל ג׳ין קלאסי, מר וחזק, עם פרופיל עשבוני־הדרי עשיר."
      ),
      status: "available",
      category: "spirit_forward",
      baseSpirit: localized("джин", "gin", "ג׳ין"),
      ingredients: [
        localized("джин", "gin", "ג׳ין"),
        localized("Campari", "Campari", "קמפרי"),
        localized("красный вермут", "sweet red vermouth", "ורמוט אדום מתוק"),
      ],
      abv: 24,
      strengthLevel: 4,
      sweetnessLevel: 2,
      acidityLevel: 1,
      bitternessLevel: 5,
      freshnessLevel: 2,
      carbonated: false,
      servingGlass: localized("old fashioned", "old fashioned", "אולד פאשנד"),
      ice: localized("крупный куб", "large cube", "קוביית קרח גדולה"),
      garnish: localized("апельсиновая цедра", "orange peel", "קליפת תפוז"),
      volumeMl: 90,
      preparationTimeMin: 3,
      preparationTimeMax: 5,
      allergens: [],
      modifications: [
        {
          id: "less-bitter",
          label: localized("Менее горький", "Less bitter", "פחות מר"),
          allowed: false,
          result: localized(
            "Профиль коктейля будет потерян.",
            "The cocktail loses its defining profile.",
            "הקוקטייל יאבד את הפרופיל המגדיר שלו."
          ),
        },
        {
          id: "less-strong",
          label: localized("Менее крепкий", "Less strong", "פחות חזק"),
          allowed: false,
          result: localized("Предложить Americano", "Offer an Americano", "להציע אמריקנו"),
          alternativeDrinkId: "bar:americano",
        },
        {
          id: "no-alcohol",
          label: localized("Без алкоголя", "Alcohol-free", "ללא אלכוהול"),
          allowed: false,
          result: localized("Предложить Zero Negroni", "Offer a Zero Negroni", "להציע נגרוני זירו"),
          alternativeDrinkId: "bar:zero-negroni",
        },
      ],
      foodPairings: [
        ref("dish:sea-bass-ceviche", "солёные закуски и севиче", "salty snacks and ceviche", "נשנושים מלוחים וסביצ׳ה"),
      ],
      pairingSummary: localized(
        "солёные закуски, оливки и мясные блюда",
        "salty snacks, olives and meat dishes",
        "נשנושים מלוחים, זיתים ומנות בשר"
      ),
      alternatives: [
        ref("bar:americano", "Americano", "Americano", "אמריקנו", {
          ru: "легче и менее крепкий",
          en: "lighter and lower in alcohol",
          he: "קל ופחות אלכוהולי",
        }),
        ref("bar:zero-negroni", "Zero Negroni", "Zero Negroni", "נגרוני זירו", {
          ru: "без алкоголя",
          en: "alcohol-free",
          he: "ללא אלכוהול",
        }),
      ],
      price: 12,
      currency: "€",
      guestProfile: localized(
        "Для гостя, который любит горькие, крепкие и классические коктейли.",
        "For a guest who likes bitter, strong and classic cocktails.",
        "לאורח שאוהב קוקטיילים מרים, חזקים וקלאסיים."
      ),
      guestPhrase: localized(
        "Классический крепкий аперитив: горький, травяной и с апельсиновым ароматом.",
        "A classic strong aperitif: bitter, herbal and orange-scented.",
        "אפריטיף חזק וקלאסי: מר, עשבוני ובניחוח תפוז."
      ),
      updatedAt: "2026-08-21",
      verifiedBy: localized("требует проверки бар-менеджером", "bar manager verification required", "נדרש אימות מנהל הבר"),
      demo: true,
      searchAliases: "горький коктейль spirit forward gin джин campari classic",
    },

    "wine:assyrtiko": {
      type: "wine",
      id: "wine:assyrtiko",
      slug: "assyrtiko",
      section: "wine",
      image: "generated-scenes/wine-table/estate-argyros-santorini-cuv-e-palatia.webp",
      name: localized("Assyrtiko", "Assyrtiko", "אסירטיקו"),
      producer: localized("демонстрационная позиция", "demo selection", "בחירת הדגמה"),
      quickAnswer: localized(
        "Сухое белое вино с высокой свежестью, яркой кислотностью и минерально-цитрусовым профилем.",
        "A dry white wine with high freshness, bright acidity and a mineral-citrus profile.",
        "יין לבן יבש ורענן מאוד, עם חמיצות בולטת ופרופיל מינרלי־הדרי."
      ),
      status: "available",
      country: localized("Греция", "Greece", "יוון"),
      region: localized("Санторини", "Santorini", "סנטוריני"),
      appellation: localized("Santorini PDO", "Santorini PDO", "Santorini PDO"),
      grapeVarieties: [localized("100% Assyrtiko", "100% Assyrtiko", "100% אסירטיקו")],
      vintage: 2024,
      wineType: "white",
      sweetness: "dry",
      acidityLevel: 5,
      bodyLevel: 3,
      tanninLevel: 1,
      sweetnessLevel: 1,
      aromas: [
        localized("цитрус", "citrus", "הדרים"),
        localized("минералы", "minerals", "מינרליות"),
        localized("зелёное яблоко", "green apple", "תפוח ירוק"),
      ],
      oakLevel: 0,
      servingTemperatureMin: 8,
      servingTemperatureMax: 10,
      glassType: localized("бокал для свежего белого вина", "fresh-white wine glass", "כוס ליין לבן רענן"),
      availableByGlass: true,
      availableByBottle: true,
      glassVolumeMl: 150,
      bottleVolumeMl: 750,
      priceGlass: 11,
      priceBottle: 48,
      currency: "€",
      allergens: ["sulfites"],
      foodPairings: [
        ref("dish:sea-bass-ceviche", "Sea Bass Ceviche", "Sea Bass Ceviche", "סביצ׳ה סיבס"),
        ref("dish:sea-bass-ceviche", "морепродукты и белая рыба", "seafood and white fish", "פירות ים ודג לבן"),
      ],
      alternatives: [
        ref("wine:sauvignon-blanc", "Sauvignon Blanc", "Sauvignon Blanc", "סוביניון בלאן", {
          ru: "более травянистый профиль",
          en: "a more herbal profile",
          he: "פרופיל עשבוני יותר",
        }),
      ],
      pronunciation: localized("а-СИР-ти-ко", "ah-SEER-tee-koh", "אַ־סִיר־טִי־קוֹ"),
      guestProfile: localized(
        "Для гостя, который просит очень сухое, свежее и минеральное белое вино.",
        "For a guest asking for a very dry, fresh and mineral white wine.",
        "לאורח שמבקש יין לבן יבש מאוד, רענן ומינרלי."
      ),
      guestPhrase: localized(
        "Очень свежее греческое белое с лимоном, минералами и морской солоноватостью.",
        "A very fresh Greek white with lemon, minerals and a saline coastal edge.",
        "לבן יווני רענן מאוד, עם לימון, מינרליות ומליחות ים עדינה."
      ),
      updatedAt: "2026-08-21",
      verifiedBy: localized("требует проверки сомелье", "sommelier verification required", "נדרש אימות סומלייה"),
      demo: true,
      searchAliases: "к севиче вино до 50 греческое белое santorini high acidity mineral",
    },

    "wine:sauvignon-blanc": {
      type: "wine",
      id: "wine:sauvignon-blanc",
      slug: "sauvignon-blanc",
      section: "wine",
      image: "generated-scenes/wine-table/wine-art-estate-sauvignon-blanc-techni-alipias.webp",
      name: localized("Sauvignon Blanc", "Sauvignon Blanc", "סוביניון בלאן"),
      quickAnswer: localized(
        "Сухое свежее белое с цитрусом и зелёными травами.",
        "A dry, fresh white with citrus and green herbs.",
        "יין לבן יבש ורענן עם הדרים ועשבים ירוקים."
      ),
      status: "available",
      country: localized("Греция", "Greece", "יוון"),
      region: localized("Драма", "Drama", "דרמה"),
      grapeVarieties: [localized("100% Sauvignon Blanc", "100% Sauvignon Blanc", "100% סוביניון בלאן")],
      wineType: "white",
      sweetness: "dry",
      acidityLevel: 4,
      bodyLevel: 2,
      sweetnessLevel: 1,
      aromas: [localized("цитрус и травы", "citrus and herbs", "הדרים ועשבים")],
      availableByGlass: false,
      availableByBottle: true,
      bottleVolumeMl: 750,
      priceBottle: 45,
      currency: "€",
      allergens: ["sulfites"],
      foodPairings: [ref("dish:sea-bass-ceviche", "Sea Bass Ceviche", "Sea Bass Ceviche", "סביצ׳ה סיבס")],
      alternatives: [ref("wine:assyrtiko", "Assyrtiko", "Assyrtiko", "אסירטיקו")],
      demo: true,
    },

    "bar:americano": {
      type: "bar",
      id: "bar:americano",
      slug: "americano",
      section: "bar",
      image: "generated-scenes/drinks/negroni.webp",
      name: localized("Американо", "Americano", "אמריקנו"),
      quickAnswer: localized(
        "Более лёгкая, газированная альтернатива Negroni с Campari и вермутом.",
        "A lighter, sparkling alternative to a Negroni with Campari and vermouth.",
        "חלופה קלה ומוגזת לנגרוני, עם קמפרי וורמוט."
      ),
      status: "available",
      category: "highball",
      ingredients: [localized("Campari, красный вермут, содовая", "Campari, sweet vermouth, soda", "קמפרי, ורמוט מתוק, סודה")],
      strengthLevel: 2,
      sweetnessLevel: 2,
      bitternessLevel: 4,
      acidityLevel: 1,
      freshnessLevel: 4,
      carbonated: true,
      allergens: [],
      modifications: [],
      alternatives: [ref("bar:negroni", "Negroni", "Negroni", "נגרוני")],
      demo: true,
    },

    "bar:zero-negroni": {
      type: "bar",
      id: "bar:zero-negroni",
      slug: "zero-negroni",
      section: "bar",
      image: "generated-scenes/drinks/negroni.webp",
      name: localized("Zero Negroni", "Zero Negroni", "נגרוני זירו"),
      quickAnswer: localized(
        "Безалкогольная горько-травяная альтернатива классическому Negroni.",
        "An alcohol-free, bitter-herbal alternative to the classic Negroni.",
        "חלופה ללא אלכוהול, מרה ועשבונית, לנגרוני הקלאסי."
      ),
      status: "available",
      category: "non_alcoholic",
      ingredients: [localized("безалкогольный аперитив и вермут", "zero-proof aperitif and vermouth", "אפריטיף וורמוט ללא אלכוהול")],
      strengthLevel: 0,
      sweetnessLevel: 2,
      bitternessLevel: 4,
      acidityLevel: 1,
      freshnessLevel: 3,
      carbonated: false,
      allergens: [],
      modifications: [],
      alternatives: [ref("bar:negroni", "Negroni", "Negroni", "נגרוני")],
      demo: true,
    },
  };

  const state = {
    mounted: false,
    current: null,
    returnFocus: null,
    savedAttributes: null,
    inertedElements: [],
  };

  function language() {
    const candidate = root?.AzuraGuideBridge?.getLanguage?.() || root?.document?.documentElement?.lang || "ru";
    return ["ru", "en", "he"].includes(candidate) ? candidate : "ru";
  }

  function localize(value, lang = language()) {
    if (value == null) return "";
    if (typeof value === "string" || typeof value === "number") return String(value);
    return value[lang] || value.ru || value.en || value.he || "";
  }

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function normalize(value) {
    return String(value || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/ё/g, "е")
      .replace(/[^a-zа-я\u0590-\u05ff0-9]+/g, " ")
      .trim();
  }

  function t(key, lang = language()) {
    return localize(TEXT[key] || key, lang);
  }

  function listText(values, lang = language()) {
    return (values || []).map((value) => localize(value, lang)).filter(Boolean).join(", ");
  }

  function formatPrice(value, currency = "€") {
    if (value == null || value === "") return "—";
    if (typeof value === "string") return value;
    return `${currency || "€"}${value}`;
  }

  function sectionMeta(entity, lang) {
    if (entity.type === "dish") return { icon: "♨", label: t("sectionKitchen", lang) };
    if (entity.type === "wine") return { icon: "♙", label: t("sectionWine", lang) };
    return { icon: "▽", label: t("sectionBar", lang) };
  }

  function favorites() {
    try {
      return new Set(JSON.parse(root.localStorage?.getItem("azura-guide-favorites") || "[]"));
    } catch {
      return new Set();
    }
  }

  function isFavorite(id) {
    return favorites().has(id);
  }

  function toggleFavorite(id) {
    const values = favorites();
    if (values.has(id)) values.delete(id);
    else values.add(id);
    try {
      root.localStorage?.setItem("azura-guide-favorites", JSON.stringify([...values]));
    } catch {
      // The guide still works when storage is unavailable.
    }
  }

  function DetailPageHeader(entity, lang = language()) {
    const section = sectionMeta(entity, lang);
    const favorite = isFavorite(entity.id);
    return `
      <header class="az-detail-header">
        <button class="az-detail-icon-button" type="button" data-action="close" aria-label="${escapeHtml(t("back", lang))}">‹</button>
        <div class="az-detail-header__identity"><span aria-hidden="true">${section.icon}</span><span>${escapeHtml(section.label)}</span></div>
        <button class="az-detail-icon-button" type="button" data-action="favorite" aria-pressed="${favorite}" aria-label="${escapeHtml(t(favorite ? "favoriteRemove" : "favoriteAdd", lang))}">${favorite ? "★" : "☆"}</button>
      </header>`;
  }

  function AvailabilityBadge(status, lang = language()) {
    const safeStatus = ["available", "low_stock", "unavailable", "seasonal"].includes(status) ? status : "available";
    return `<span class="az-availability az-availability--${safeStatus}" role="status">${escapeHtml(t(safeStatus, lang))}</span>`;
  }

  function QuickAnswerBlock(answer, lang = language()) {
    if (!answer) return "";
    return `<section class="az-quick-answer" aria-label="${escapeHtml(t("quickAnswer", lang))}"><span class="az-quick-answer__label">${escapeHtml(t("quickAnswer", lang))}</span><p>${escapeHtml(localize(answer, lang))}</p></section>`;
  }

  function InfoRow({ label, value, icon = "", emphasis = false }) {
    if (value == null || value === "") return "";
    return `<div class="az-info-row${emphasis ? " az-info-row--emphasis" : ""}"><div class="az-info-row__label">${icon ? `<span class="az-info-row__icon" aria-hidden="true">${icon}</span>` : ""}${escapeHtml(label)}</div><div class="az-info-row__value">${escapeHtml(value)}</div></div>`;
  }

  function MetricScale({ label, value, max = 5, tone = "navy" }) {
    if (value == null) return "";
    const safeMax = Math.max(1, Number(max) || 5);
    const safeValue = Math.max(0, Math.min(safeMax, Number(value) || 0));
    const segments = Array.from({ length: safeMax }, (_, index) => `<span class="az-metric__segment${index < safeValue ? " is-active" : ""}" aria-hidden="true"></span>`).join("");
    return `<div class="az-metric az-metric--${escapeHtml(tone)}" aria-label="${escapeHtml(`${label}: ${safeValue}/${safeMax}`)}"><span class="az-metric__label">${escapeHtml(label)}</span><span class="az-metric__track">${segments}</span><span class="az-metric__value">${safeValue}/${safeMax}</span></div>`;
  }

  function TasteTag(value, lang = language(), texture = false) {
    const text = localize(value, lang);
    return text ? `<span class="az-taste-tag${texture ? " az-taste-tag--texture" : ""}">${escapeHtml(text)}</span>` : "";
  }

  function AllergenAlert(entity, lang = language()) {
    if (entity.allergens == null) {
      return `<section class="az-allergen-alert" aria-label="${escapeHtml(t("allergens", lang))}"><div class="az-allergen-alert__title"><span aria-hidden="true">⚠</span>${escapeHtml(t("allergens", lang))}</div><p class="az-allergen-alert__note">${escapeHtml(t("allergensUnknown", lang))}</p></section>`;
    }
    if (!entity.allergens.length) {
      return `<section class="az-allergen-alert az-allergen-alert--clear" aria-label="${escapeHtml(t("allergens", lang))}"><div class="az-allergen-alert__title"><span aria-hidden="true">✓</span>${escapeHtml(t("noAllergens", lang))}</div></section>`;
    }
    const items = entity.allergens.map((code) => {
      const allergenName = localize(ALLERGENS[code] || code, lang);
      const source = entity.allergenSources?.[code] ? ` — ${localize(entity.allergenSources[code], lang)}` : "";
      return `<li>${escapeHtml(allergenName + source)}</li>`;
    }).join("");
    const crossContact = entity.crossContactRisk?.length
      ? `<p class="az-allergen-alert__note"><strong>${escapeHtml(t("crossContact", lang))}.</strong> ${escapeHtml(listText(entity.crossContactRisk, lang))}</p>`
      : "";
    const confirmation = entity.kitchenConfirmationRequired
      ? `<p class="az-allergen-alert__note">${escapeHtml(t("kitchenConfirm", lang))}.</p>`
      : "";
    return `<section class="az-allergen-alert" aria-label="${escapeHtml(t("allergens", lang))}"><div class="az-allergen-alert__title"><span aria-hidden="true">⚠</span>${escapeHtml(t("allergens", lang))}</div><ul class="az-allergen-list">${items}</ul>${crossContact}${confirmation}</section>`;
  }

  function ModificationTable(modifications, lang = language(), kind = "dish") {
    if (!modifications?.length) return "";
    const rows = modifications.map((modification) => {
      const meta = [];
      if (modification.additionalPrice) meta.push(`${t("extraCharge", lang)} ${formatPrice(modification.additionalPrice)}`);
      if (modification.requiresKitchenConfirmation) meta.push(t("kitchenConfirm", lang));
      if (modification.requiresBartenderConfirmation) meta.push(t("bartenderConfirm", lang));
      if (modification.affectsTaste) meta.push(t("affectsTaste", lang));
      if (modification.affectsCookingTime) meta.push(t("affectsTime", lang));
      if (modification.removesAllergen) meta.push(t("removesAllergen", lang));
      if (modification.remainingAllergens?.length) {
        meta.push(`${t("remainingAllergens", lang)}: ${modification.remainingAllergens.map((code) => localize(ALLERGENS[code] || code, lang)).join(", ")}`);
      }
      const result = localize(modification.result || modification.note || modification.replacement, lang);
      if (result) meta.push(result);
      const target = modification.alternativeDrinkId;
      if (target) {
        meta.push(`<button type="button" class="az-detail-related az-detail-related--navy" data-action="open-related" data-target="${escapeHtml(target)}"><span class="az-detail-related__icon" aria-hidden="true">↔</span><span class="az-detail-related__label"><strong>${escapeHtml(result || t("alternatives", lang))}</strong></span><span class="az-detail-related__arrow" aria-hidden="true">›</span></button>`);
      }
      const metaMarkup = meta.length
        ? `<div class="az-modification__meta">${meta.map((item) => String(item).startsWith("<button") ? item : `<span>${escapeHtml(item)}</span>`).join("")}</div>`
        : "";
      return `<li class="az-modification"><span class="az-modification__label">${escapeHtml(localize(modification.label, lang))}</span><span class="az-modification__status az-modification__status--${modification.allowed ? "yes" : "no"}">${escapeHtml(t(modification.allowed ? "allowed" : "notAllowed", lang))}</span>${metaMarkup}</li>`;
    }).join("");
    return SectionCard(t("modifications", lang), `<ul class="az-modification-list" data-modification-kind="${escapeHtml(kind)}">${rows}</ul>`, "⌘");
  }

  function RecommendationBlock(reference, lang = language(), options = {}) {
    if (!reference) return "";
    const tone = options.tone || "wine";
    const label = options.label || t("recommendation", lang);
    const icon = options.icon || "♙";
    const reason = localize(reference.reason, lang);
    const className = tone === "green" ? " az-detail-related--green" : tone === "navy" ? " az-detail-related--navy" : "";
    return `<button type="button" class="az-detail-related${className}" data-action="open-related" data-target="${escapeHtml(reference.target || reference.id)}"><span class="az-detail-related__icon" aria-hidden="true">${icon}</span><span class="az-detail-related__label"><strong>${escapeHtml(label)}: ${escapeHtml(localize(reference.name, lang))}</strong>${reason ? escapeHtml(reason) : ""}</span><span class="az-detail-related__arrow" aria-hidden="true">›</span></button>`;
  }

  function AlternativeBlock(alternatives, lang = language()) {
    if (!alternatives?.length) return "";
    return alternatives.map((alternative) => RecommendationBlock(alternative, lang, {
      tone: "navy",
      icon: "↔",
      label: t("alternatives", lang),
    })).join("");
  }

  function GuestProfileBlock(profile, phrase, lang = language()) {
    if (!profile && !phrase) return "";
    const profileMarkup = profile ? `<p><strong>${escapeHtml(t("guestProfile", lang))}:</strong> ${escapeHtml(localize(profile, lang))}</p>` : "";
    const phraseMarkup = phrase ? `<p><strong>${escapeHtml(t("guestPhrase", lang))}:</strong> “${escapeHtml(localize(phrase, lang))}”</p>` : "";
    return `<section class="az-guest-profile"><span class="az-guest-profile__icon" aria-hidden="true">◎</span><div>${profileMarkup}${phraseMarkup}</div></section>`;
  }

  function SectionCard(title, content, icon = "") {
    if (!content) return "";
    return `<section class="az-detail-section"><h2 class="az-detail-section__title">${icon ? `<span aria-hidden="true">${icon}</span>` : ""}${escapeHtml(title)}</h2><div class="az-detail-section__body">${content}</div></section>`;
  }

  function renderHero(entity, lang) {
    const wineClass = entity.type === "wine" ? " az-detail-hero--wine" : "";
    return `<div class="az-detail-hero${wineClass}"><img src="${escapeHtml(entity.image || "")}" alt="${escapeHtml(localize(entity.name, lang))}" width="1200" height="800" decoding="async" fetchpriority="high"></div>`;
  }

  function titleBlock(entity, lang) {
    const producer = entity.producer ? `<div class="az-detail-producer">${escapeHtml(localize(entity.producer, lang))}</div>` : "";
    const eyebrow = entity.demo ? `<div class="az-detail-eyebrow">Azura service card · demo</div>` : "";
    return `<div class="az-detail-title-row"><div class="az-detail-title-group">${eyebrow}<h1 class="az-detail-title" id="az-detail-title">${escapeHtml(localize(entity.name, lang))}</h1>${producer}</div>${AvailabilityBadge(entity.status, lang)}</div>`;
  }

  function renderTags(entity, lang) {
    const taste = (entity.tasteTags || []).map((tag) => TasteTag(tag, lang)).join("");
    const texture = (entity.textureTags || []).map((tag) => TasteTag(tag, lang, true)).join("");
    return taste || texture ? `<div class="az-taste-tags" aria-label="${escapeHtml(t("taste", lang))}">${taste}${texture}</div>` : "";
  }

  function renderFooter(entity, lang) {
    const checked = entity.updatedAt ? `${t("updated", lang)}: ${entity.updatedAt}` : "";
    const verifier = localize(entity.verifiedBy, lang);
    return `<footer class="az-detail-footer"><span>${escapeHtml([checked, verifier].filter(Boolean).join(" · "))}</span>${entity.demo ? `<span class="az-detail-demo-note">${escapeHtml(t("demo", lang))}</span>` : ""}</footer>`;
  }

  function renderDisclosure(title, content) {
    if (!content) return "";
    return `<details class="az-detail-disclosure"><summary class="az-detail-summary">${escapeHtml(title)}<span aria-hidden="true">＋</span></summary><div class="az-detail-disclosure__body">${content}</div></details>`;
  }

  function DishDetailCard(entity, lang = language()) {
    const time = entity.preparationTimeMin != null
      ? `${entity.preparationTimeMin}${entity.preparationTimeMax ? `–${entity.preparationTimeMax}` : ""} ${lang === "en" ? "min" : lang === "he" ? "דק׳" : "мин"}`
      : "";
    const portion = entity.portionWeight
      ? `${entity.portionWeight} ${entity.portionUnit || "g"}${entity.portionType ? ` · ${t(entity.portionType, lang)}` : ""}`
      : "";
    const priority = [
      InfoRow({ label: t("price", lang), value: formatPrice(entity.price, entity.currency), icon: "€", emphasis: true }),
      InfoRow({ label: t("preparation", lang), value: time, icon: "◷" }),
      InfoRow({ label: t("temperature", lang), value: entity.servingTemperature ? t(entity.servingTemperature, lang) : "", icon: "❄" }),
      InfoRow({ label: t("portion", lang), value: portion, icon: "◉" }),
    ].join("");
    const ingredients = InfoRow({ label: t("ingredients", lang), value: listText(entity.ingredients, lang), icon: "◇" });
    const service = [
      entity.cookingMethod ? InfoRow({ label: lang === "ru" ? "метод" : lang === "he" ? "שיטה" : "method", value: localize(entity.cookingMethod, lang) }) : "",
      entity.sauce ? InfoRow({ label: lang === "ru" ? "соус" : lang === "he" ? "רוטב" : "sauce", value: localize(entity.sauce, lang) }) : "",
      entity.garnish ? InfoRow({ label: t("garnish", lang), value: localize(entity.garnish, lang) }) : "",
    ].join("");
    const recommendations = [
      RecommendationBlock(entity.recommendedWine, lang, { label: t("recommendation", lang), icon: "♙" }),
      RecommendationBlock(entity.recommendedCocktail, lang, { label: t("recommendation", lang), icon: "▽" }),
      RecommendationBlock(entity.recommendedNonAlcoholic, lang, { label: t("recommendation", lang), icon: "◌", tone: "green" }),
      AlternativeBlock(entity.alternatives, lang),
    ].join("");
    return `<article class="az-detail-shell" role="dialog" aria-modal="true" aria-labelledby="az-detail-title" data-detail-type="dish" tabindex="-1">${DetailPageHeader(entity, lang)}${renderHero(entity, lang)}<main class="az-detail-content">${titleBlock(entity, lang)}${QuickAnswerBlock(entity.quickAnswer, lang)}<div class="az-detail-priority">${priority}</div>${renderTags(entity, lang)}${AllergenAlert(entity, lang)}${ModificationTable(entity.modifications, lang, "dish")}${recommendations ? `<div class="az-recommendation-stack">${recommendations}</div>` : ""}${SectionCard(t("ingredients", lang), ingredients, "◇")}${service ? renderDisclosure(t("serviceDetails", lang), service) : ""}${GuestProfileBlock(entity.guestProfile, entity.guestPhrase, lang)}${renderFooter(entity, lang)}</main></article>`;
  }

  function BarDrinkDetailCard(entity, lang = language()) {
    const priority = [
      InfoRow({ label: t("price", lang), value: formatPrice(entity.price, entity.currency), icon: "€", emphasis: true }),
      InfoRow({ label: t("strength", lang), value: entity.abv != null ? `${entity.abv}% ABV` : (entity.strengthLevel != null ? `${entity.strengthLevel}/5` : ""), icon: "◒" }),
      InfoRow({ label: t("category", lang), value: t(entity.category, lang), icon: "▽" }),
      InfoRow({ label: t("volume", lang), value: entity.volumeMl ? `${entity.volumeMl} ml` : "", icon: "◉" }),
    ].join("");
    const metrics = [
      MetricScale({ label: t("bitterness", lang), value: entity.bitternessLevel, tone: "wine" }),
      MetricScale({ label: t("sweetness", lang), value: entity.sweetnessLevel, tone: "gold" }),
      MetricScale({ label: t("acidity", lang), value: entity.acidityLevel, tone: "green" }),
      MetricScale({ label: t("freshness", lang), value: entity.freshnessLevel, tone: "green" }),
      MetricScale({ label: t("strength", lang), value: entity.strengthLevel, tone: "wine" }),
    ].join("");
    const composition = [
      InfoRow({ label: t("baseSpirit", lang), value: localize(entity.baseSpirit, lang), icon: "◒" }),
      InfoRow({ label: t("ingredients", lang), value: listText(entity.ingredients, lang), icon: "◇" }),
      InfoRow({ label: t("glass", lang), value: localize(entity.servingGlass, lang), icon: "♧" }),
      InfoRow({ label: t("ice", lang), value: localize(entity.ice, lang), icon: "❄" }),
      InfoRow({ label: t("garnish", lang), value: localize(entity.garnish, lang), icon: "◌" }),
    ].join("");
    const pairings = (entity.foodPairings || []).map((pairing) => RecommendationBlock(pairing, lang, { label: t("pairings", lang), icon: "♨", tone: "green" })).join("");
    const alternatives = AlternativeBlock(entity.alternatives, lang);
    return `<article class="az-detail-shell" role="dialog" aria-modal="true" aria-labelledby="az-detail-title" data-detail-type="bar" tabindex="-1">${DetailPageHeader(entity, lang)}${renderHero(entity, lang)}<main class="az-detail-content">${titleBlock(entity, lang)}${QuickAnswerBlock(entity.quickAnswer, lang)}<div class="az-detail-priority">${priority}</div>${AllergenAlert(entity, lang)}${metrics ? SectionCard(t("profile", lang), `<div class="az-metric-list">${metrics}</div>`, "◫") : ""}${ModificationTable(entity.modifications, lang, "bar")}${pairings || alternatives ? `<div class="az-recommendation-stack">${pairings}${alternatives}</div>` : ""}${SectionCard(t("ingredients", lang), composition, "◇")}${GuestProfileBlock(entity.guestProfile, entity.guestPhrase, lang)}${renderFooter(entity, lang)}</main></article>`;
  }

  function WineDetailCard(entity, lang = language()) {
    const prices = [
      entity.priceGlass != null ? `${t("byGlass", lang)} ${formatPrice(entity.priceGlass, entity.currency)}` : "",
      entity.priceBottle != null ? `${t("byBottle", lang)} ${formatPrice(entity.priceBottle, entity.currency)}` : "",
    ].filter(Boolean).join(" · ");
    const volumes = [
      entity.availableByGlass && entity.glassVolumeMl ? `${t("byGlass", lang)} ${entity.glassVolumeMl} ml` : "",
      entity.availableByBottle && entity.bottleVolumeMl ? `${t("byBottle", lang)} ${entity.bottleVolumeMl} ml` : "",
    ].filter(Boolean).join(" · ");
    const priority = [
      InfoRow({ label: t("price", lang), value: prices || "—", icon: "€", emphasis: true }),
      InfoRow({ label: t("vintage", lang), value: entity.vintage || "", icon: "◷" }),
      InfoRow({ label: t("temperature", lang), value: entity.servingTemperatureMin != null ? `${entity.servingTemperatureMin}–${entity.servingTemperatureMax || entity.servingTemperatureMin}°C` : "", icon: "♨" }),
      InfoRow({ label: t("serving", lang), value: volumes, icon: "♧" }),
    ].join("");
    const metrics = [
      MetricScale({ label: t("acidity", lang), value: entity.acidityLevel, tone: "green" }),
      MetricScale({ label: t("body", lang), value: entity.bodyLevel, tone: "gold" }),
      MetricScale({ label: t("sweetness", lang), value: entity.sweetnessLevel, tone: "navy" }),
      entity.wineType === "red" || (entity.tanninLevel || 0) > 1 ? MetricScale({ label: t("tannins", lang), value: entity.tanninLevel, tone: "wine" }) : "",
    ].join("");
    const facts = [
      InfoRow({ label: t("countryRegion", lang), value: [localize(entity.country, lang), localize(entity.region, lang)].filter(Boolean).join(" · "), icon: "⌖" }),
      InfoRow({ label: t("grape", lang), value: listText(entity.grapeVarieties, lang), icon: "◉" }),
      InfoRow({ label: t("style", lang), value: entity.wineType === "white" && entity.sweetness === "dry" ? t("whiteDry", lang) : `${entity.wineType || ""} · ${entity.sweetness || ""}`, icon: "◇" }),
      InfoRow({ label: t("aromas", lang), value: listText(entity.aromas, lang), icon: "◌" }),
      InfoRow({ label: t("oak", lang), value: entity.oakLevel === 0 ? t("noOak", lang) : (entity.oakLevel != null ? `${entity.oakLevel}/5` : ""), icon: "♧" }),
      InfoRow({ label: t("glass", lang), value: localize(entity.glassType, lang), icon: "♙" }),
      InfoRow({ label: t("pronunciation", lang), value: localize(entity.pronunciation, lang), icon: "◍" }),
    ].join("");
    const pairings = (entity.foodPairings || []).map((pairing) => RecommendationBlock(pairing, lang, { label: t("pairings", lang), icon: "♨", tone: "green" })).join("");
    const alternatives = AlternativeBlock(entity.alternatives, lang);
    return `<article class="az-detail-shell" role="dialog" aria-modal="true" aria-labelledby="az-detail-title" data-detail-type="wine" tabindex="-1">${DetailPageHeader(entity, lang)}${renderHero(entity, lang)}<main class="az-detail-content">${titleBlock(entity, lang)}${QuickAnswerBlock(entity.quickAnswer, lang)}<div class="az-detail-priority">${priority}</div>${AllergenAlert(entity, lang)}${metrics ? SectionCard(t("profile", lang), `<div class="az-metric-list">${metrics}</div>`, "◫") : ""}${pairings || alternatives ? `<div class="az-recommendation-stack">${pairings}${alternatives}</div>` : ""}${SectionCard(t("serviceDetails", lang), facts, "◇")}${GuestProfileBlock(entity.guestProfile, entity.guestPhrase, lang)}${renderFooter(entity, lang)}</main></article>`;
  }

  function demoForItem(section, item) {
    const names = [item?.name, item?.name_en, item?.name_ru].map(normalize);
    if (section === "kitchen" && names.some((name) => name.includes("sea bass ceviche") || name.includes("севиче из сибаса"))) return DEMO_DETAILS["dish:sea-bass-ceviche"];
    if ((section === "cocktails" || section === "bar") && names.some((name) => name === "negroni" || name === "негрони")) return DEMO_DETAILS["bar:negroni"];
    if (section === "wine" && names.some((name) => name === "assyrtiko" || name === "ассиртико")) return DEMO_DETAILS["wine:assyrtiko"];
    return null;
  }

  function fallbackDetail(section, item, index) {
    const bridge = root?.AzuraGuideBridge;
    const name = bridge?.getItemName?.(item) || item?.name_ru || item?.name_en || item?.name || "Item";
    const description = bridge?.getItemDescription?.(item) || item?.desc_ru || item?.desc_en || item?.desc || t("sourceLimited");
    const image = bridge?.getImage?.(section, item) || item?.renderImage || item?.img || "";
    const price = item?.price || "";
    const base = {
      id: `${section}:source-${index}`,
      slug: `${section}-${index}`,
      image,
      name: localized(name, name, name),
      quickAnswer: localized(description, description, description),
      status: item?.status || "available",
      price,
      allergens: null,
      modifications: [],
      sourceLimited: true,
    };
    if (section === "kitchen") {
      return { ...base, type: "dish", section: "kitchen", tasteTags: [], textureTags: [], ingredients: [], servingTemperature: null };
    }
    if (section === "wine") {
      return { ...base, type: "wine", section: "wine", country: localized("", "", ""), region: localized("", "", ""), grapeVarieties: [], wineType: "white", sweetness: "dry", aromas: [], availableByGlass: false, availableByBottle: true, priceBottle: price };
    }
    return { ...base, type: "bar", section: "bar", category: "spirit", ingredients: [], alternatives: [] };
  }

  function resolveListDetail(section, index) {
    const item = root?.AzuraGuideBridge?.getItem?.(section, index);
    if (!item) return null;
    return demoForItem(section, item) || fallbackDetail(section, item, index);
  }

  function renderEntity(entity, lang = language()) {
    if (!entity) return "";
    if (entity.type === "dish") return DishDetailCard(entity, lang);
    if (entity.type === "wine") return WineDetailCard(entity, lang);
    return BarDrinkDetailCard(entity, lang);
  }

  function ensureCloseButton() {
    if (!root?.document) return null;
    let button = root.document.getElementById("az-card-fullscreen-close");
    if (!button) {
      button = root.document.createElement("button");
      button.id = "az-card-fullscreen-close";
      button.className = "az-card-fullscreen-close";
      button.type = "button";
      button.hidden = true;
      button.innerHTML = '<span aria-hidden="true">×</span>';
      button.addEventListener("click", close);
      root.document.body.appendChild(button);
    }
    const labels = {
      ru: "Закрыть полноэкранную карточку",
      en: "Close full-screen card",
      he: "סגירת הכרטיס במסך מלא",
    };
    button.setAttribute("aria-label", labels[language()] || labels.ru);
    return button;
  }

  function setOutsideCardInert(card, inert) {
    if (!root?.document) return;
    if (!inert) {
      state.inertedElements.forEach(({ element, wasInert, ariaHidden }) => {
        element.inert = wasInert;
        if (ariaHidden == null) element.removeAttribute("aria-hidden");
        else element.setAttribute("aria-hidden", ariaHidden);
      });
      state.inertedElements = [];
      return;
    }

    const closeButton = ensureCloseButton();
    let current = card;
    while (current?.parentElement) {
      [...current.parentElement.children].forEach((element) => {
        if (element === current || element === closeButton || element.matches?.("script,style,link")) return;
        state.inertedElements.push({
          element,
          wasInert: Boolean(element.inert),
          ariaHidden: element.getAttribute("aria-hidden"),
        });
        element.inert = true;
        element.setAttribute("aria-hidden", "true");
      });
      current = current.parentElement;
    }
  }

  function saveCardAttributes(card) {
    return ["role", "aria-modal", "aria-label", "tabindex"].map((name) => [name, card.getAttribute(name)]);
  }

  function restoreCardAttributes(card) {
    (state.savedAttributes || []).forEach(([name, value]) => {
      if (value == null) card.removeAttribute(name);
      else card.setAttribute(name, value);
    });
  }

  function expandCard(card) {
    const section = card?.dataset?.menuSection;
    if (section !== "kitchen" && section !== "wine") return;
    if (card === state.current) return;
    if (state.current) close({ restoreFocus: false });

    state.current = card;
    state.returnFocus = root.document.activeElement || null;
    state.savedAttributes = saveCardAttributes(card);

    const title = card.querySelector(".card-name")?.textContent?.trim();
    card.classList.add("az-card-fullscreen");
    card.setAttribute("role", "dialog");
    card.setAttribute("aria-modal", "true");
    card.setAttribute("tabindex", "-1");
    if (title) card.setAttribute("aria-label", title);
    card.scrollTop = 0;

    const closeButton = ensureCloseButton();
    closeButton.hidden = false;
    root.document.body.classList.add("az-card-fullscreen-open");
    setOutsideCardInert(card, true);
    root.dispatchEvent?.(new CustomEvent("azura:detailopen"));
    root.requestAnimationFrame?.(() => closeButton.focus({ preventScroll: true }));
  }

  function findListCard(section, index) {
    if (!root?.document) return null;
    return [...root.document.querySelectorAll(".card[data-menu-section][data-menu-index]")]
      .find((card) => card.dataset.menuSection === section && Number(card.dataset.menuIndex) === Number(index)) || null;
  }

  function openListItem(section, index) {
    expandCard(findListCard(section, index));
  }

  function openByKey(key) {
    const entity = DEMO_DETAILS[key];
    if (!entity || !root?.document) return;
    const section = entity.type === "dish" ? "kitchen" : (entity.type === "wine" ? "wine" : "cocktails");
    const card = [...root.document.querySelectorAll(`.card[data-menu-section="${section}"]`)].find((candidate) => {
      const index = Number(candidate.dataset.menuIndex);
      const item = root?.AzuraGuideBridge?.getItem?.(section, index);
      return demoForItem(section, item)?.id === entity.id;
    });
    expandCard(card || null);
  }

  function close(options = {}) {
    const card = state.current;
    if (!card) return;
    const closeButton = ensureCloseButton();
    setOutsideCardInert(card, false);
    card.classList.remove("az-card-fullscreen");
    restoreCardAttributes(card);
    root.document.body.classList.remove("az-card-fullscreen-open");
    closeButton.hidden = true;
    root.dispatchEvent?.(new CustomEvent("azura:detailclose"));

    const focusTarget = state.returnFocus;
    state.current = null;
    state.returnFocus = null;
    state.savedAttributes = null;
    if (options.restoreFocus !== false) focusTarget?.focus?.({ preventScroll: true });
  }

  function collectSearchStrings(value, result = []) {
    if (value == null) return result;
    if (typeof value === "string" || typeof value === "number" || typeof value === "boolean") {
      result.push(String(value));
      return result;
    }
    if (Array.isArray(value)) {
      value.forEach((item) => collectSearchStrings(item, result));
      return result;
    }
    if (typeof value === "object") {
      Object.entries(value).forEach(([key, item]) => {
        if (!["image", "updatedAt"].includes(key)) collectSearchStrings(item, result);
      });
    }
    return result;
  }

  function searchText(section, item) {
    const entity = demoForItem(section, item);
    return entity ? collectSearchStrings(entity).join(" ") : "";
  }

  function handleDocumentClick(event) {
    const card = event.target.closest?.(".card[data-menu-section][data-menu-index]");
    if (!card || card === state.current) return;
    const section = card.dataset.menuSection;
    if (section !== "kitchen" && section !== "wine") return;
    if (event.target.closest("[data-card-expand]")) {
      expandCard(card);
      return;
    }
    if (event.target.closest("button,a,input,select,textarea,summary")) return;
    expandCard(card);
  }

  function handleDocumentKeydown(event) {
    if (event.key === "Escape" && state.current) {
      event.preventDefault();
      close();
      return;
    }
    if (event.key === "Tab" && state.current) {
      const closeButton = ensureCloseButton();
      const focusable = [closeButton, ...state.current.querySelectorAll("button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), summary, [tabindex]:not([tabindex='-1'])")]
        .filter((element) => !element.closest("[hidden]") && element.getClientRects().length);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && root.document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && root.document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
      return;
    }
  }

  function mount() {
    if (state.mounted || !root?.document) return;
    state.mounted = true;
    ensureCloseButton();
    root.document.addEventListener("click", handleDocumentClick);
    root.document.addEventListener("keydown", handleDocumentKeydown);
    root.addEventListener("azura:languagechange", () => state.current && ensureCloseButton());
  }

  return {
    COMPONENT_NAMES,
    ALLERGENS,
    DEMO_DETAILS,
    TEXT,
    mount,
    expandCard,
    openListItem,
    openByKey,
    close,
    searchText,
    renderEntity,
    DetailPageHeader,
    AvailabilityBadge,
    QuickAnswerBlock,
    InfoRow,
    MetricScale,
    TasteTag,
    AllergenAlert,
    ModificationTable,
    RecommendationBlock,
    AlternativeBlock,
    GuestProfileBlock,
    SectionCard,
    DishDetailCard,
    BarDrinkDetailCard,
    WineDetailCard,
    escapeHtml,
    normalize,
    localize,
  };
});
