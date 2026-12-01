/* =========================================================
   AUTO UA ALBANIA
   Main JavaScript
   Languages: Russian, English, Albanian, Ukrainian
   ========================================================= */

/* 01. Language dictionaries */

const translations = {
    ru: {
        announcement: "Auto UA Albania — твой автомобиль уже ждёт тебя",
        navHome: "Главная",
        navCatalog: "Автомобили",
        navHow: "Как это работает",
        navPricing: "Тарифы",
        navAbout: "О проекте",
        favorites: "Избранное",
        sellCar: "Продать авто",
        heroLabel: "АВТОМОБИЛЬНЫЙ МАРКЕТПЛЕЙС АЛБАНИИ",
        heroTitle: "Найди свой<br><span>идеальный автомобиль</span>",
        heroDescription: "Покупай и продавай автомобили в Албании просто, удобно и безопасно.",
        browseCars: "Смотреть автомобили",
        placeAd: "Разместить объявление",
        statCars: "автомобилей",
        statLanguages: "языка",
        statAccess: "доступ к объявлениям",
        searchEyebrow: "БЫСТРЫЙ ПОИСК",
        searchTitle: "Найди автомобиль",
        makeLabel: "Марка",
        allMakes: "Все марки",
        fuelLabel: "Топливо",
        allFuels: "Любое топливо",
        diesel: "Дизель",
        petrol: "Бензин",
        hybrid: "Гибрид",
        electric: "Электро",
        lpg: "Газ",
        cityLabel: "Город",
        allCities: "Все города",
        maxPriceLabel: "Максимальная цена (€)",
        searchButton: "Найти автомобиль",
        categoriesEyebrow: "ВЫБЕРИ СВОЙ СТИЛЬ",
        categoriesTitle: "Популярные категории",
        allCars: "Все автомобили →",
        categorySuv: "Внедорожники",
        categorySedan: "Седаны",
        categoryHatch: "Хэтчбеки",
        categoryCoupe: "Купе",
        categoryExplore: "Смотреть автомобили →",
        catalogEyebrow: "АКТУАЛЬНЫЕ ПРЕДЛОЖЕНИЯ",
        catalogTitle: "Последние объявления",
        catalogDescription: "Подбери автомобиль по своим предпочтениям.",
        sortLabel: "Сортировка",
        sortNewest: "Сначала новые",
        sortPriceLow: "Сначала дешевле",
        sortPriceHigh: "Сначала дороже",
        sortYear: "По году выпуска",
        filtersTitle: "Фильтры",
        resetFilters: "Сбросить",
        transmissionLabel: "Коробка передач",
        anyTransmission: "Любая",
        automatic: "Автомат",
        manual: "Механика",
        applyFilters: "Применить фильтры",
        emptyTitle: "Ничего не найдено",
        emptyDescription: "Попробуй изменить параметры поиска.",
        howEyebrow: "ПРОСТО И УДОБНО",
        howTitle: "Как это работает?",
        howDescription: "Всего несколько шагов отделяют тебя от нужного автомобиля.",
        stepOneTitle: "Найди автомобиль",
        stepOneDescription: "Используй поиск и фильтры, чтобы подобрать подходящее предложение.",
        stepTwoTitle: "Свяжись с продавцом",
        stepTwoDescription: "Изучи объявление и свяжись с владельцем для уточнения деталей.",
        stepThreeTitle: "Договорись о покупке",
        stepThreeDescription: "Осмотри автомобиль и договорись с продавцом напрямую.",
        pricingEyebrow: "ТАРИФЫ ДЛЯ ПРОДАВЦОВ",
        pricingTitle: "Выбери продвижение",
        pricingDescription: "Размести объявление и выбери подходящий уровень видимости.",
        planStandard: "STANDARD",
        planStandardDescription: "Обычное размещение объявления.",
        planTop10Description: "Дополнительная видимость объявления.",
        planTop5Description: "Больше внимания к твоему объявлению.",
        planTop3Description: "Высокая позиция в результатах поиска.",
        planTop1Description: "Максимальная заметность объявления.",
        planFeatureOne: "Публикация автомобиля",
        planFeatureTwo: "Фотографии автомобиля",
        planFeatureThree: "Отображение в каталоге",
        planFeatureFour: "Повышенное положение",
        planFeatureFive: "Значок TOP",
        planFeatureSix: "Приоритетное размещение",
        planFeatureSeven: "Расширенное продвижение",
        planFeatureEight: "Максимальный приоритет",
        planFeatureNine: "Выделенное объявление",
        choosePlan: "Выбрать тариф",
        popularPlan: "ПОПУЛЯРНЫЙ",
        pricingNote: "Демонстрационные тарифы. Реальная оплата требует подключения платёжного сервиса.",
        sellEyebrow: "ТВОЙ АВТОМОБИЛЬ ЗАСЛУЖИВАЕТ ВНИМАНИЯ",
        sellBannerTitle: "Готов продать свой автомобиль?",
        sellBannerDescription: "Создай объявление и покажи его покупателям по всей Албании.",
        startSelling: "Начать продажу →",
        aboutEyebrow: "О НАШЕМ ПРОЕКТЕ",
        aboutTitle: "Автомобильный рынок становится ближе",
        aboutText: "Auto UA Albania — площадка, созданная для удобного поиска и размещения автомобильных объявлений в Албании.",
        aboutPointOne: "Удобный поиск автомобилей",
        aboutPointTwo: "Поддержка четырёх языков",
        aboutPointThree: "Простое размещение объявлений",
        footerDescription: "Автомобили, которые находят своих владельцев.",
        footerNavigation: "Навигация",
        footerInformation: "Информация",
        footerLanguage: "Язык сайта",
        contactUs: "Связаться с нами",
        allRights: "Все права защищены.",
        footerMade: "Создано для автомобильного рынка Албании",
        listingEyebrow: "НОВОЕ ОБЪЯВЛЕНИЕ",
        listingTitle: "Продай свой автомобиль",
        listingDescription: "Заполни информацию об автомобиле.",
        modelLabel: "Модель",
        yearLabel: "Год выпуска",
        priceLabel: "Цена (€)",
        mileageLabel: "Пробег (км)",
        descriptionLabel: "Описание",
        imageLabel: "Ссылка на фотографию автомобиля",
        imageHint: "Можно вставить прямую ссылку на изображение.",
        phoneLabel: "Телефон продавца",
        selectPlan: "Выбери тариф",
        formDisclaimer: "Сейчас это демонстрационная версия: объявление сохраняется только в этом браузере.",
        publishListing: "Опубликовать объявление",
        paymentEyebrow: "ВЫБРАННЫЙ ТАРИФ",
        paymentTitle: "Подтверждение тарифа",
        paymentDemoNote: "Это демонстрация. Реальные платежи пока не подключены.",
        confirmDemo: "Подтвердить демонстрацию",
        favoritesEyebrow: "ТВОЯ ПОДБОРКА",
        favoritesTitle: "Избранные автомобили",
        details: "Подробнее",
        remove: "Удалить",
        noFavorites: "В избранном пока нет автомобилей.",
        noResults: "Автомобили не найдены.",
        addedFavorite: "Добавлено в избранное.",
        removedFavorite: "Удалено из избранного.",
        listingSuccess: "Объявление добавлено в каталог!",
        listingError: "Пожалуйста, заполни все обязательные поля.",
        planSelected: "Выбран тариф",
        demoPaymentSuccess: "Демонстрация тарифа подтверждена.",
        filtersApplied: "Фильтры применены.",
        filtersReset: "Фильтры сброшены.",
        contactSeller: "Связаться с продавцом",
        location: "Местоположение",
        mileage: "Пробег",
        year: "Год",
        transmission: "Коробка",
        fuel: "Топливо",
        body: "Тип кузова",
        addedDate: "Добавлено",
        cityTirana: "Тирана",
        cityDurres: "Дуррес",
        cityKavaje: "Кавая",
        cityVlore: "Влёра",
        cityShkoder: "Шкодер",
        cityElbasan: "Эльбасан",
        cityFier: "Фиери",
        category: "Категория",
        price: "Цена",
        phoneMissing: "Номер телефона не указан.",
        selectVehicle: "Выбрать автомобиль",
        imageUnavailable: "Изображение недоступно",
        listingPlanStandard: "Стандартное размещение",
        listingPlanTop10: "Продвижение TOP 10",
        listingPlanTop5: "Продвижение TOP 5",
        listingPlanTop3: "Продвижение TOP 3",
        listingPlanTop1: "Продвижение TOP 1"
    },

    en: {
        announcement: "Auto UA Albania — your next car is waiting for you",
        navHome: "Home",
        navCatalog: "Cars",
        navHow: "How it works",
        navPricing: "Pricing",
        navAbout: "About",
        favorites: "Favorites",
        sellCar: "Sell a car",
        heroLabel: "ALBANIAN AUTOMOTIVE MARKETPLACE",
        heroTitle: "Find your<br><span>perfect car</span>",
        heroDescription: "Buy and sell cars in Albania simply, conveniently and safely.",
        browseCars: "Browse cars",
        placeAd: "Place an ad",
        statCars: "cars",
        statLanguages: "languages",
        statAccess: "listing access",
        searchEyebrow: "QUICK SEARCH",
        searchTitle: "Find a car",
        makeLabel: "Make",
        allMakes: "All makes",
        fuelLabel: "Fuel",
        allFuels: "Any fuel",
        diesel: "Diesel",
        petrol: "Petrol",
        hybrid: "Hybrid",
        electric: "Electric",
        lpg: "LPG",
        cityLabel: "City",
        allCities: "All cities",
        maxPriceLabel: "Maximum price (€)",
        searchButton: "Search cars",
        categoriesEyebrow: "CHOOSE YOUR STYLE",
        categoriesTitle: "Popular categories",
        allCars: "All cars →",
        categorySuv: "SUVs",
        categorySedan: "Sedans",
        categoryHatch: "Hatchbacks",
        categoryCoupe: "Coupes",
        categoryExplore: "Explore cars →",
        catalogEyebrow: "LATEST OFFERS",
        catalogTitle: "Latest listings",
        catalogDescription: "Find a car that matches your preferences.",
        sortLabel: "Sort by",
        sortNewest: "Newest first",
        sortPriceLow: "Price: low to high",
        sortPriceHigh: "Price: high to low",
        sortYear: "Year",
        filtersTitle: "Filters",
        resetFilters: "Reset",
        transmissionLabel: "Transmission",
        anyTransmission: "Any",
        automatic: "Automatic",
        manual: "Manual",
        applyFilters: "Apply filters",
        emptyTitle: "No results found",
        emptyDescription: "Try changing your search criteria.",
        howEyebrow: "SIMPLE AND CONVENIENT",
        howTitle: "How does it work?",
        howDescription: "Just a few steps separate you from your next car.",
        stepOneTitle: "Find a car",
        stepOneDescription: "Use search and filters to find the right offer.",
        stepTwoTitle: "Contact the seller",
        stepTwoDescription: "Review the listing and contact the owner for details.",
        stepThreeTitle: "Agree on the purchase",
        stepThreeDescription: "Inspect the car and make an agreement directly with the seller.",
        pricingEyebrow: "SELLER PLANS",
        pricingTitle: "Choose promotion",
        pricingDescription: "Publish your listing and choose its visibility level.",
        planStandard: "STANDARD",
        planStandardDescription: "Regular listing placement.",
        planTop10Description: "Additional listing visibility.",
        planTop5Description: "More attention for your listing.",
        planTop3Description: "Higher position in search results.",
        planTop1Description: "Maximum listing visibility.",
        planFeatureOne: "Vehicle listing",
        planFeatureTwo: "Vehicle photos",
        planFeatureThree: "Catalog display",
        planFeatureFour: "Higher position",
        planFeatureFive: "TOP badge",
        planFeatureSix: "Priority placement",
        planFeatureSeven: "Enhanced promotion",
        planFeatureEight: "Maximum priority",
        planFeatureNine: "Highlighted listing",
        choosePlan: "Choose plan",
        popularPlan: "POPULAR",
        pricingNote: "Demo plans. Real payments require a payment service integration.",
        sellEyebrow: "YOUR CAR DESERVES ATTENTION",
        sellBannerTitle: "Ready to sell your car?",
        sellBannerDescription: "Create a listing and show it to buyers across Albania.",
        startSelling: "Start selling →",
        aboutEyebrow: "ABOUT OUR PROJECT",
        aboutTitle: "The car market is getting closer",
        aboutText: "Auto UA Albania is a platform designed to make searching for and publishing car listings in Albania easier.",
        aboutPointOne: "Convenient car search",
        aboutPointTwo: "Four language support",
        aboutPointThree: "Easy listing creation",
        footerDescription: "Cars finding their next owners.",
        footerNavigation: "Navigation",
        footerInformation: "Information",
        footerLanguage: "Website language",
        contactUs: "Contact us",
        allRights: "All rights reserved.",
        footerMade: "Created for the Albanian automotive market",
        listingEyebrow: "NEW LISTING",
        listingTitle: "Sell your car",
        listingDescription: "Enter your vehicle information.",
        modelLabel: "Model",
        yearLabel: "Year",
        priceLabel: "Price (€)",
        mileageLabel: "Mileage (km)",
        descriptionLabel: "Description",
        imageLabel: "Vehicle photo URL",
        imageHint: "You can paste a direct image link.",
        phoneLabel: "Seller phone",
        selectPlan: "Choose a plan",
        formDisclaimer: "This is currently a demo version: listings are saved only in this browser.",
        publishListing: "Publish listing",
        paymentEyebrow: "SELECTED PLAN",
        paymentTitle: "Plan confirmation",
        paymentDemoNote: "This is a demo. Real payments are not connected yet.",
        confirmDemo: "Confirm demo",
        favoritesEyebrow: "YOUR COLLECTION",
        favoritesTitle: "Favorite cars",
        details: "Details",
        remove: "Remove",
        noFavorites: "You have no favorite cars yet.",
        noResults: "No cars found.",
        addedFavorite: "Added to favorites.",
        removedFavorite: "Removed from favorites.",
        listingSuccess: "Your listing has been added!",
        listingError: "Please complete all required fields.",
        planSelected: "Selected plan",
        demoPaymentSuccess: "Demo plan confirmed.",
        filtersApplied: "Filters applied.",
        filtersReset: "Filters reset.",
        contactSeller: "Contact seller",
        location: "Location",
        mileage: "Mileage",
        year: "Year",
        transmission: "Transmission",
        fuel: "Fuel",
        body: "Body type",
        addedDate: "Added",
        cityTirana: "Tirana",
        cityDurres: "Durres",
        cityKavaje: "Kavaje",
        cityVlore: "Vlore",
        cityShkoder: "Shkoder",
        cityElbasan: "Elbasan",
        cityFier: "Fier",
        category: "Category",
        price: "Price",
        phoneMissing: "No phone number provided.",
        selectVehicle: "Select vehicle",
        imageUnavailable: "Image unavailable",
        listingPlanStandard: "Standard listing",
        listingPlanTop10: "TOP 10 promotion",
        listingPlanTop5: "TOP 5 promotion",
        listingPlanTop3: "TOP 3 promotion",
        listingPlanTop1: "TOP 1 promotion"
    },

    sq: {
        announcement: "Auto UA Albania — makina jote e ardhshme po të pret",
        navHome: "Kryefaqja",
        navCatalog: "Automjetet",
        navHow: "Si funksionon",
        navPricing: "Çmimet",
        navAbout: "Rreth nesh",
        favorites: "Të preferuarat",
        sellCar: "Shit makinën",
        heroLabel: "TREGU AUTOMOBILISTIK I SHQIPËRISË",
        heroTitle: "Gjej<br><span>makinën ideale</span>",
        heroDescription: "Bli dhe shit makina në Shqipëri thjesht, lehtë dhe në mënyrë të sigurt.",
        browseCars: "Shiko makinat",
        placeAd: "Publiko njoftim",
        statCars: "automjete",
        statLanguages: "gjuhë",
        statAccess: "akses në njoftime",
        searchEyebrow: "KËRKIM I SHPEJTË",
        searchTitle: "Gjej një makinë",
        makeLabel: "Marka",
        allMakes: "Të gjitha markat",
        fuelLabel: "Karburanti",
        allFuels: "Çdo lloj karburanti",
        diesel: "Naftë",
        petrol: "Benzinë",
        hybrid: "Hibrid",
        electric: "Elektrike",
        lpg: "Gaz",
        cityLabel: "Qyteti",
        allCities: "Të gjitha qytetet",
        maxPriceLabel: "Çmimi maksimal (€)",
        searchButton: "Kërko makina",
        categoriesEyebrow: "ZGJIDH STILIN TËND",
        categoriesTitle: "Kategoritë e njohura",
        allCars: "Të gjitha makinat →",
        categorySuv: "SUV",
        categorySedan: "Sedan",
        categoryHatch: "Hatchback",
        categoryCoupe: "Coupe",
        categoryExplore: "Shiko makinat →",
        catalogEyebrow: "OFERTAT E FUNDIT",
        catalogTitle: "Njoftimet e fundit",
        catalogDescription: "Gjej makinën që përputhet me preferencat e tua.",
        sortLabel: "Renditja",
        sortNewest: "Më të rejat",
        sortPriceLow: "Çmimi: nga i ulëti",
        sortPriceHigh: "Çmimi: nga i larti",
        sortYear: "Sipas vitit",
        filtersTitle: "Filtrat",
        resetFilters: "Pastro",
        transmissionLabel: "Kambio",
        anyTransmission: "Çdo lloj",
        automatic: "Automatike",
        manual: "Manuale",
        applyFilters: "Apliko filtrat",
        emptyTitle: "Nuk u gjet asgjë",
        emptyDescription: "Provo të ndryshosh kriteret e kërkimit.",
        howEyebrow: "E THJESHTË DHE E LEHTË",
        howTitle: "Si funksionon?",
        howDescription: "Vetëm disa hapa të ndajnë nga makina e dëshiruar.",
        stepOneTitle: "Gjej makinën",
        stepOneDescription: "Përdor kërkimin dhe filtrat për të gjetur ofertën e duhur.",
        stepTwoTitle: "Kontakto shitësin",
        stepTwoDescription: "Lexo njoftimin dhe kontakto pronarin për më shumë detaje.",
        stepThreeTitle: "Bëj marrëveshjen",
        stepThreeDescription: "Kontrollo makinën dhe bisedo drejtpërdrejt me shitësin.",
        pricingEyebrow: "PAKETAT PËR SHITËSIT",
        pricingTitle: "Zgjidh promovimin",
        pricingDescription: "Publiko njoftimin dhe zgjidh nivelin e dukshmërisë.",
        planStandard: "STANDARD",
        planStandardDescription: "Publikim i zakonshëm i njoftimit.",
        planTop10Description: "Më shumë dukshmëri për njoftimin.",
        planTop5Description: "Më shumë vëmendje për njoftimin tënd.",
        planTop3Description: "Pozicion më i lartë në kërkim.",
        planTop1Description: "Dukshmëri maksimale e njoftimit.",
        planFeatureOne: "Publikimi i automjetit",
        planFeatureTwo: "Fotot e automjetit",
        planFeatureThree: "Shfaqja në katalog",
        planFeatureFour: "Pozicion më i lartë",
        planFeatureFive: "Shenja TOP",
        planFeatureSix: "Publikim me përparësi",
        planFeatureSeven: "Promovim i zgjeruar",
        planFeatureEight: "Përparësi maksimale",
        planFeatureNine: "Njoftim i veçuar",
        choosePlan: "Zgjidh paketën",
        popularPlan: "POPULLORE",
        pricingNote: "Paketat janë demonstrative. Pagesat reale kërkojnë integrimin e një shërbimi pagese.",
        sellEyebrow: "MAKINA JOTE MERITON VËMENDJE",
        sellBannerTitle: "Gati të shesësh makinën?",
        sellBannerDescription: "Krijo një njoftim dhe prezantoje te blerësit në të gjithë Shqipërinë.",
        startSelling: "Fillo shitjen →",
        aboutEyebrow: "RRETH PROJEKTIT TONË",
        aboutTitle: "Tregu i makinave bëhet më afër",
        aboutText: "Auto UA Albania është një platformë për kërkimin dhe publikimin e njoftimeve të makinave në Shqipëri.",
        aboutPointOne: "Kërkim i lehtë i makinave",
        aboutPointTwo: "Mbështetje për katër gjuhë",
        aboutPointThree: "Publikim i thjeshtë i njoftimeve",
        footerDescription: "Makina që gjejnë pronarët e tyre të rinj.",
        footerNavigation: "Navigimi",
        footerInformation: "Informacion",
        footerLanguage: "Gjuha e faqes",
        contactUs: "Na kontakto",
        allRights: "Të gjitha të drejtat e rezervuara.",
        footerMade: "Krijuar për tregun automobilistik shqiptar",
        listingEyebrow: "NJOFTIM I RI",
        listingTitle: "Shit makinën tënde",
        listingDescription: "Plotëso informacionet e automjetit.",
        modelLabel: "Modeli",
        yearLabel: "Viti",
        priceLabel: "Çmimi (€)",
        mileageLabel: "Kilometrazhi (km)",
        descriptionLabel: "Përshkrimi",
        imageLabel: "Lidhja e fotos së makinës",
        imageHint: "Mund të vendosësh një lidhje direkte të fotos.",
        phoneLabel: "Telefoni i shitësit",
        selectPlan: "Zgjidh paketën",
        formDisclaimer: "Ky është version demonstrues: njoftimet ruhen vetëm në këtë shfletues.",
        publishListing: "Publiko njoftimin",
        paymentEyebrow: "PAKETA E ZGJEDHUR",
        paymentTitle: "Konfirmimi i paketës",
        paymentDemoNote: "Ky është demonstrim. Pagesat reale nuk janë lidhur ende.",
        confirmDemo: "Konfirmo demonstrimin",
        favoritesEyebrow: "KOLEKSIONI YT",
        favoritesTitle: "Makinat e preferuara",
        details: "Detajet",
        remove: "Hiq",
        noFavorites: "Nuk ke ende makina të preferuara.",
        noResults: "Nuk u gjetën makina.",
        addedFavorite: "U shtua te të preferuarat.",
        removedFavorite: "U hoq nga të preferuarat.",
        listingSuccess: "Njoftimi u shtua në katalog!",
        listingError: "Ju lutemi plotësoni të gjitha fushat e kërkuara.",
        planSelected: "Paketa e zgjedhur",
        demoPaymentSuccess: "Paketa demonstrative u konfirmua.",
        filtersApplied: "Filtrat u aplikuan.",
        filtersReset: "Filtrat u pastruan.",
        contactSeller: "Kontakto shitësin",
        location: "Vendndodhja",
        mileage: "Kilometrazhi",
        year: "Viti",
        transmission: "Kambio",
        fuel: "Karburanti",
        body: "Lloji i karrocerisë",
        addedDate: "Shtuar",
        cityTirana: "Tiranë",
        cityDurres: "Durrës",
        cityKavaje: "Kavajë",
        cityVlore: "Vlorë",
        cityShkoder: "Shkodër",
        cityElbasan: "Elbasan",
        cityFier: "Fier",
        category: "Kategoria",
        price: "Çmimi",
        phoneMissing: "Numri i telefonit nuk është dhënë.",
        selectVehicle: "Zgjidh automjetin",
        imageUnavailable: "Imazhi nuk është i disponueshëm",
        listingPlanStandard: "Publikim standard",
        listingPlanTop10: "Promovim TOP 10",
        listingPlanTop5: "Promovim TOP 5",
        listingPlanTop3: "Promovim TOP 3",
        listingPlanTop1: "Promovim TOP 1"
    },

    uk: {
        announcement: "Auto UA Albania — твій наступний автомобіль уже чекає",
        navHome: "Головна",
        navCatalog: "Автомобілі",
        navHow: "Як це працює",
        navPricing: "Тарифи",
        navAbout: "Про проєкт",
        favorites: "Обране",
        sellCar: "Продати авто",
        heroLabel: "АВТОМОБІЛЬНИЙ МАРКЕТПЛЕЙС АЛБАНІЇ",
        heroTitle: "Знайди свій<br><span>ідеальний автомобіль</span>",
        heroDescription: "Купуй і продавай автомобілі в Албанії просто, зручно та безпечно.",
        browseCars: "Переглянути авто",
        placeAd: "Розмістити оголошення",
        statCars: "автомобілів",
        statLanguages: "мови",
        statAccess: "доступ до оголошень",
        searchEyebrow: "ШВИДКИЙ ПОШУК",
        searchTitle: "Знайди автомобіль",
        makeLabel: "Марка",
        allMakes: "Усі марки",
        fuelLabel: "Пальне",
        allFuels: "Будь-яке пальне",
        diesel: "Дизель",
        petrol: "Бензин",
        hybrid: "Гібрид",
        electric: "Електро",
        lpg: "Газ",
        cityLabel: "Місто",
        allCities: "Усі міста",
        maxPriceLabel: "Максимальна ціна (€)",
        searchButton: "Знайти автомобіль",
        categoriesEyebrow: "ОБЕРИ СВІЙ СТИЛЬ",
        categoriesTitle: "Популярні категорії",
        allCars: "Усі автомобілі →",
        categorySuv: "Позашляховики",
        categorySedan: "Седани",
        categoryHatch: "Хетчбеки",
        categoryCoupe: "Купе",
        categoryExplore: "Переглянути авто →",
        catalogEyebrow: "АКТУАЛЬНІ ПРОПОЗИЦІЇ",
        catalogTitle: "Останні оголошення",
        catalogDescription: "Підбери автомобіль відповідно до своїх уподобань.",
        sortLabel: "Сортування",
        sortNewest: "Спочатку нові",
        sortPriceLow: "Спочатку дешевші",
        sortPriceHigh: "Спочатку дорожчі",
        sortYear: "За роком випуску",
        filtersTitle: "Фільтри",
        resetFilters: "Скинути",
        transmissionLabel: "Коробка передач",
        anyTransmission: "Будь-яка",
        automatic: "Автомат",
        manual: "Механіка",
        applyFilters: "Застосувати фільтри",
        emptyTitle: "Нічого не знайдено",
        emptyDescription: "Спробуй змінити параметри пошуку.",
        howEyebrow: "ПРОСТО ТА ЗРУЧНО",
        howTitle: "Як це працює?",
        howDescription: "Лише кілька кроків відділяють тебе від потрібного автомобіля.",
        stepOneTitle: "Знайди автомобіль",
        stepOneDescription: "Використовуй пошук і фільтри, щоб знайти потрібну пропозицію.",
        stepTwoTitle: "Зв'яжися з продавцем",
        stepTwoDescription: "Переглянь оголошення та зв'яжися з власником для уточнення деталей.",
        stepThreeTitle: "Домовся про купівлю",
        stepThreeDescription: "Оглянь автомобіль і домовся з продавцем безпосередньо.",
        pricingEyebrow: "ТАРИФИ ДЛЯ ПРОДАВЦІВ",
        pricingTitle: "Обери просування",
        pricingDescription: "Розмісти оголошення та обери потрібний рівень видимості.",
        planStandard: "STANDARD",
        planStandardDescription: "Звичайне розміщення оголошення.",
        planTop10Description: "Додаткова видимість оголошення.",
        planTop5Description: "Більше уваги до твого оголошення.",
        planTop3Description: "Вища позиція в результатах пошуку.",
        planTop1Description: "Максимальна помітність оголошення.",
        planFeatureOne: "Публікація автомобіля",
        planFeatureTwo: "Фотографії автомобіля",
        planFeatureThree: "Відображення в каталозі",
        planFeatureFour: "Вища позиція",
        planFeatureFive: "Позначка TOP",
        planFeatureSix: "Пріоритетне розміщення",
        planFeatureSeven: "Розширене просування",
        planFeatureEight: "Максимальний пріоритет",
        planFeatureNine: "Виділене оголошення",
        choosePlan: "Обрати тариф",
        popularPlan: "ПОПУЛЯРНИЙ",
        pricingNote: "Демонстраційні тарифи. Реальна оплата потребує підключення платіжного сервісу.",
        sellEyebrow: "ТВІЙ АВТОМОБІЛЬ ЗАСЛУГОВУЄ НА УВАГУ",
        sellBannerTitle: "Готовий продати свій автомобіль?",
        sellBannerDescription: "Створи оголошення та покажи його покупцям по всій Албанії.",
        startSelling: "Почати продаж →",
        aboutEyebrow: "ПРО НАШ ПРОЄКТ",
        aboutTitle: "Автомобільний ринок стає ближчим",
        aboutText: "Auto UA Albania — платформа для зручного пошуку та розміщення автомобільних оголошень в Албанії.",
        aboutPointOne: "Зручний пошук автомобілів",
        aboutPointTwo: "Підтримка чотирьох мов",
        aboutPointThree: "Просте розміщення оголошень",
        footerDescription: "Автомобілі, які знаходять своїх власників.",
        footerNavigation: "Навігація",
        footerInformation: "Інформація",
        footerLanguage: "Мова сайту",
        contactUs: "Зв'язатися з нами",
        allRights: "Усі права захищені.",
        footerMade: "Створено для автомобільного ринку Албанії",
        listingEyebrow: "НОВЕ ОГОЛОШЕННЯ",
        listingTitle: "Продай свій автомобіль",
        listingDescription: "Заповни інформацію про автомобіль.",
        modelLabel: "Модель",
        yearLabel: "Рік випуску",
        priceLabel: "Ціна (€)",
        mileageLabel: "Пробіг (км)",
        descriptionLabel: "Опис",
        imageLabel: "Посилання на фото автомобіля",
        imageHint: "Можна вставити пряме посилання на зображення.",
        phoneLabel: "Телефон продавця",
        selectPlan: "Обери тариф",
        formDisclaimer: "Це демонстраційна версія: оголошення зберігається лише в цьому браузері.",
        publishListing: "Опублікувати оголошення",
        paymentEyebrow: "ОБРАНИЙ ТАРИФ",
        paymentTitle: "Підтвердження тарифу",
        paymentDemoNote: "Це демонстрація. Реальні платежі ще не підключені.",
        confirmDemo: "Підтвердити демонстрацію",
        favoritesEyebrow: "ТВОЯ ДОБІРКА",
        favoritesTitle: "Обрані автомобілі",
        details: "Детальніше",
        remove: "Видалити",
        noFavorites: "В обраному поки немає автомобілів.",
        noResults: "Автомобілі не знайдено.",
        addedFavorite: "Додано до обраного.",
        removedFavorite: "Видалено з обраного.",
        listingSuccess: "Оголошення додано до каталогу!",
        listingError: "Будь ласка, заповни всі обов'язкові поля.",
        planSelected: "Обраний тариф",
        demoPaymentSuccess: "Демонстраційний тариф підтверджено.",
        filtersApplied: "Фільтри застосовано.",
        filtersReset: "Фільтри скинуто.",
        contactSeller: "Зв'язатися з продавцем",
        location: "Місцезнаходження",
        mileage: "Пробіг",
        year: "Рік",
        transmission: "Коробка",
        fuel: "Пальне",
        body: "Тип кузова",
        addedDate: "Додано",
        cityTirana: "Тирана",
        cityDurres: "Дуррес",
        cityKavaje: "Кавая",
        cityVlore: "Вльора",
        cityShkoder: "Шкодер",
        cityElbasan: "Ельбасан",
        cityFier: "Фієрі",
        category: "Категорія",
        price: "Ціна",
        phoneMissing: "Номер телефону не вказано.",
        selectVehicle: "Обрати автомобіль",
        imageUnavailable: "Зображення недоступне",
        listingPlanStandard: "Стандартне розміщення",
        listingPlanTop10: "Просування TOP 10",
        listingPlanTop5: "Просування TOP 5",
        listingPlanTop3: "Просування TOP 3",
        listingPlanTop1: "Просування TOP 1"
    }
};

/* 02. Demo vehicle data */

const defaultVehicles = [
    {
        id: 1,
        make: "BMW",
        model: "320d",
        year: 2020,
        price: 18900,
        mileage: 98000,
        fuel: "Diesel",
        transmission: "Automatic",
        city: "Tirana",
        category: "Sedan",
        image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1000&q=85",
        phone: "+355 69 000 0001",
        description: "BMW 320d në gjendje shumë të mirë. Pajisje të pasura, mirëmbajtje e rregullt.",
        badge: "TOP",
        createdAt: 5
    },
    {
        id: 2,
        make: "Mercedes-Benz",
        model: "GLE 350",
        year: 2021,
        price: 38500,
        mileage: 72000,
        fuel: "Diesel",
        transmission: "Automatic",
        city: "Durres",
        category: "SUV",
        image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1000&q=85",
        phone: "+355 69 000 0002",
        description: "Mercedes-Benz GLE me pajisje të plota dhe histori servisi.",
        badge: "TOP",
        createdAt: 4
    },
    {
        id: 3,
        make: "Audi",
        model: "A6",
        year: 2019,
        price: 22900,
        mileage: 115000,
        fuel: "Diesel",
        transmission: "Automatic",
        city: "Kavaje",
        category: "Sedan",
        image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1000&q=85",
        phone: "+355 69 000 0003",
        description: "Audi A6, shumë komode dhe në gjendje të mirë.",
        badge: "",
        createdAt: 3
    },
    {
        id: 4,
        make: "Volkswagen",
        model: "Golf 7",
        year: 2018,
        price: 11900,
        mileage: 130000,
        fuel: "Diesel",
        transmission: "Manual",
        city: "Vlore",
        category: "Hatchback",
        image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1000&q=85",
        phone: "+355 69 000 0004",
        description: "Volkswagen Golf 7, ekonomik dhe praktik për përdorim të përditshëm.",
        badge: "",
        createdAt: 2
    },
    {
        id: 5,
        make: "Toyota",
        model: "RAV4 Hybrid",
        year: 2022,
        price: 27900,
        mileage: 55000,
        fuel: "Hybrid",
        transmission: "Automatic",
        city: "Tirana",
        category: "SUV",
        image: "https://images.unsplash.com/photo-1568844293986-8d0400b7c7c5?auto=format&fit=crop&w=1000&q=85",
        phone: "+355 69 000 0005",
        description: "Toyota RAV4 Hybrid me konsum të ulët dhe teknologji moderne.",
        badge: "TOP",
        createdAt: 1
    },
    {
        id: 6,
        make: "Porsche",
        model: "911 Carrera",
        year: 2020,
        price: 89000,
        mileage: 38000,
        fuel: "Petrol",
        transmission: "Automatic",
        city: "Durres",
        category: "Coupe",
        image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1000&q=85",
        phone: "+355 69 000 0006",
        description: "Porsche 911 Carrera, automjet sportiv në gjendje shumë të mirë.",
        badge: "TOP",
        createdAt: 0
    },
    {
        id: 7,
        make: "Ford",
        model: "Focus",
        year: 2017,
        price: 8500,
        mileage: 145000,
        fuel: "Diesel",
        transmission: "Manual",
        city: "Shkoder",
        category: "Hatchback",
        image: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=1000&q=85",
        phone: "+355 69 000 0007",
        description: "Ford Focus në gjendje të mirë, ekonomik dhe i përshtatshëm për familje.",
        badge: "",
        createdAt: 0
    },
    {
        id: 8,
        make: "Hyundai",
        model: "Tucson",
        year: 2021,
        price: 21500,
        mileage: 67000,
        fuel: "Petrol",
        transmission: "Automatic",
        city: "Elbasan",
        category: "SUV",
        image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1000&q=85",
        phone: "+355 69 000 0008",
        description: "Hyundai Tucson, hapësirë e bollshme dhe pajisje moderne.",
        badge: "",
        createdAt: 0
    }
];

/* 03. Application state */

const STORAGE_KEYS = {
    language: "aua_language",
    vehicles: "aua_vehicles",
    favorites: "aua_favorites"
};

let currentLanguage = localStorage.getItem(STORAGE_KEYS.language) || "ru";
let vehicles = loadVehicles();
let favorites = loadFavorites();
let currentPaymentPlan = "standard";
let currentCategory = "";
let currentFilters = {
    make: "",
    fuel: "",
    city: "",
    transmission: "",
    maxPrice: ""
};

/* 04. Helpers */

function getText(key) {
    return translations[currentLanguage]?.[key] || translations.ru[key] || key;
}

function loadVehicles() {
    try {
        const saved = localStorage.getItem(STORAGE_KEYS.vehicles);
        return saved ? JSON.parse(saved) : [...defaultVehicles];
    } catch (error) {
        console.error("Could not load vehicles:", error);
        return [...defaultVehicles];
    }
}

function loadFavorites() {
    try {
        const saved = localStorage.getItem(STORAGE_KEYS.favorites);
        return saved ? JSON.parse(saved) : [];
    } catch (error) {
        console.error("Could not load favorites:", error);
        return [];
    }
}

function saveVehicles() {
    localStorage.setItem(STORAGE_KEYS.vehicles, JSON.stringify(vehicles));
}

function saveFavorites() {
    localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify(favorites));
}

function formatPrice(price) {
    return new Intl.NumberFormat("de-DE", {
        maximumFractionDigits: 0
    }).format(Number(price)) + " €";
}

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}

function cityTranslation(city) {
    const cityKeys = {
        Tirana: "cityTirana",
        Durres: "cityDurres",
        Kavaje: "cityKavaje",
        Vlore: "cityVlore",
        Shkoder: "cityShkoder",
        Elbasan: "cityElbasan",
        Fier: "cityFier"
    };

    return getText(cityKeys[city] || city);
}

function fuelTranslation(fuel) {
    const keys = {
        Diesel: "diesel",
        Petrol: "petrol",
        Hybrid: "hybrid",
        Electric: "electric",
        LPG: "lpg"
    };

    return getText(keys[fuel] || fuel);
}

function transmissionTranslation(value) {
    return getText(value === "Automatic" ? "automatic" : "manual");
}

function getPlanPrice(plan) {
    const prices = {
        standard: 5,
        top10: 10,
        top5: 15,
        top3: 20,
        top1: 25
    };

    return prices[plan] || 5;
}

function getPlanName(plan) {
    const names = {
        standard: "STANDARD",
        top10: "TOP 10",
        top5: "TOP 5",
        top3: "TOP 3",
        top1: "TOP 1"
    };

    return names[plan] || "STANDARD";
}

function showToast(message, type = "success") {
    const container = document.getElementById("toastContainer");
    if (!container) return;

    const toast = document.createElement("div");
    toast.className = `toast ${type === "error" ? "error" : ""}`;
    toast.textContent = message;

    container.appendChild(toast);

    window.setTimeout(() => {
        toast.remove();
    }, 3500);
}

/* 05. Language system */

function setLanguage(language) {
    if (!translations[language]) {
        language = "ru";
    }

    currentLanguage = language;
    localStorage.setItem(STORAGE_KEYS.language, language);

    document.documentElement.lang = language;

    const languageSelect = document.getElementById("languageSelect");
    const footerLanguageSelect = document.getElementById("footerLanguageSelect");

    if (languageSelect) languageSelect.value = language;
    if (footerLanguageSelect) footerLanguageSelect.value = language;

    document.querySelectorAll("[data-i18n]").forEach(element => {
        const key = element.dataset.i18n;
        const translated = getText(key);

        if (translated.includes("<span>") || translated.includes("<br>")) {
            element.innerHTML = translated;
        } else {
            element.textContent = translated;
        }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
        element.placeholder = getText(element.dataset.i18nPlaceholder);
    });

    renderVehicles();
    updateFavoritesCount();
    renderFavorites();

    const yearElement = document.getElementById("currentYear");
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
}

function initializeLanguageControls() {
    const mainSelect = document.getElementById("languageSelect");
    const footerSelect = document.getElementById("footerLanguageSelect");

    mainSelect?.addEventListener("change", event => {
        setLanguage(event.target.value);
    });

    footerSelect?.addEventListener("change", event => {
        setLanguage(event.target.value);
    });

    setLanguage(currentLanguage);
}

/* 06. Vehicle rendering */

function getFilteredVehicles() {
    let result = [...vehicles];

    if (currentCategory) {
        result = result.filter(vehicle => vehicle.category === currentCategory);
    }

    if (currentFilters.make) {
        result = result.filter(vehicle => vehicle.make === currentFilters.make);
    }

    if (currentFilters.fuel) {
        result = result.filter(vehicle => vehicle.fuel === currentFilters.fuel);
    }

    if (currentFilters.city) {
        result = result.filter(vehicle => vehicle.city === currentFilters.city);
    }

    if (currentFilters.transmission) {
        result = result.filter(vehicle => vehicle.transmission === currentFilters.transmission);
    }

    if (currentFilters.maxPrice) {
        result = result.filter(vehicle => Number(vehicle.price) <= Number(currentFilters.maxPrice));
    }

    const sortValue = document.getElementById("sortSelect")?.value || "newest";

    if (sortValue === "priceLow") {
        result.sort((a, b) => a.price - b.price);
    } else if (sortValue === "priceHigh") {
        result.sort((a, b) => b.price - a.price);
    } else if (sortValue === "year") {
        result.sort((a, b) => b.year - a.year);
    } else {
        result.sort((a, b) => Number(b.createdAt || 0) - Number(a.createdAt || 0));
    }

    return result;
}

function renderVehicles() {
    const grid = document.getElementById("vehicleGrid");
    const emptyState = document.getElementById("emptyState");
    const resultsCount = document.getElementById("resultsCount");
    const heroCarCount = document.getElementById("heroCarCount");

    if (!grid) return;

    const filtered = getFilteredVehicles();

    grid.innerHTML = "";

    if (resultsCount) {
        resultsCount.textContent = `${filtered.length} ${currentLanguage === "en" ? "vehicles" : currentLanguage === "sq" ? "automjete" : currentLanguage === "uk" ? "автомобілів" : "автомобилей"}`;
    }

    if (heroCarCount) {
        heroCarCount.textContent = vehicles.length;
    }

    if (filtered.length === 0) {
        emptyState?.classList.remove("hidden");
    } else {
        emptyState?.classList.add("hidden");
    }

    filtered.forEach(vehicle => {
        grid.appendChild(createVehicleCard(vehicle));
    });

    renderActiveFilters();
}

function createVehicleCard(vehicle) {
    const card = document.createElement("article");
    card.className = "vehicle-card";

    const isFavorite = favorites.includes(vehicle.id);
    const image = vehicle.image || "";

    card.innerHTML = `
        <div class="vehicle-image-wrap">
            <img
                class="vehicle-image"
                src="${escapeHTML(image)}"
                alt="${escapeHTML(vehicle.make)} ${escapeHTML(vehicle.model)}"
                loading="lazy"
                onerror="this.src='https://placehold.co/900x600/e8edf3/263247?text=Auto+UA+Albania'"
            >
            ${vehicle.badge ? `<span class="vehicle-badge">${escapeHTML(vehicle.badge)}</span>` : ""}
            <button
                class="vehicle-favorite ${isFavorite ? "active" : ""}"
                data-favorite-id="${vehicle.id}"
                aria-label="Toggle favorite"
            >${isFavorite ? "♥" : "♡"}</button>
        </div>

        <div class="vehicle-card-content">
            <h3 class="vehicle-card-title">${escapeHTML(vehicle.make)} ${escapeHTML(vehicle.model)}</h3>
            <p class="vehicle-card-subtitle">${escapeHTML(String(vehicle.year))} · ${escapeHTML(cityTranslation(vehicle.city))}</p>

            <div class="vehicle-specs">
                <span class="vehicle-spec">◷ ${escapeHTML(String(vehicle.mileage))} km</span>
                <span class="vehicle-spec">⛽ ${escapeHTML(fuelTranslation(vehicle.fuel))}</span>
                <span class="vehicle-spec">⚙ ${escapeHTML(transmissionTranslation(vehicle.transmission))}</span>
            </div>

            <div class="vehicle-card-bottom">
                <strong class="vehicle-price">${formatPrice(vehicle.price)}</strong>
                <button class="button button-outline vehicle-details-button" data-details-id="${vehicle.id}">
                    ${getText("details")}
                </button>
            </div>
        </div>
    `;

    return card;
}

function renderActiveFilters() {
    const container = document.getElementById("activeFilters");
    if (!container) return;

    const chips = [];

    if (currentCategory) {
        chips.push(getText("category") + ": " + currentCategory);
    }

    if (currentFilters.make) {
        chips.push(getText("makeLabel") + ": " + currentFilters.make);
    }

    if (currentFilters.fuel) {
        chips.push(getText("fuelLabel") + ": " + fuelTranslation(currentFilters.fuel));
    }

    if (currentFilters.city) {
        chips.push(getText("cityLabel") + ": " + cityTranslation(currentFilters.city));
    }

    if (currentFilters.transmission) {
        chips.push(getText("transmissionLabel") + ": " + transmissionTranslation(currentFilters.transmission));
    }

    if (currentFilters.maxPrice) {
        chips.push(getText("maxPriceLabel") + ": " + currentFilters.maxPrice + " €");
    }

    container.innerHTML = chips.map(chip => `<span class="filter-chip">${escapeHTML(chip)}</span>`).join("");
}

/* 07. Filter controls */

function applyFilters() {
    currentFilters = {
        make: document.getElementById("filterMake").value,
        fuel: document.getElementById("filterFuel").value,
        city: document.getElementById("filterCity").value,
        transmission: document.getElementById("filterTransmission").value,
        maxPrice: document.getElementById("filterMaxPrice").value
    };

    currentCategory = "";
    renderVehicles();
    showToast(getText("filtersApplied"));
}

function resetFilters() {
    currentFilters = {
        make: "",
        fuel: "",
        city: "",
        transmission: "",
        maxPrice: ""
    };

    currentCategory = "";

    [
        "filterMake",
        "filterFuel",
        "filterCity",
        "filterTransmission",
        "filterMaxPrice",
        "searchMake",
        "searchFuel",
        "searchCity",
        "searchMaxPrice"
    ].forEach(id => {
        const element = document.getElementById(id);
        if (element) element.value = "";
    });

    renderVehicles();
    showToast(getText("filtersReset"));
}

function initializeFilters() {
    document.getElementById("applyFilters")?.addEventListener("click", applyFilters);
    document.getElementById("resetFilters")?.addEventListener("click", resetFilters);
    document.getElementById("emptyResetButton")?.addEventListener("click", resetFilters);

    document.getElementById("sortSelect")?.addEventListener("change", renderVehicles);

    document.getElementById("searchForm")?.addEventListener("submit", event => {
        event.preventDefault();

        currentFilters = {
            make: document.getElementById("searchMake").value,
            fuel: document.getElementById("searchFuel").value,
            city: document.getElementById("searchCity").value,
            transmission: "",
            maxPrice: document.getElementById("searchMaxPrice").value
        };

        currentCategory = "";
        renderVehicles();

        document.getElementById("catalog").scrollIntoView({
            behavior: "smooth"
        });
    });

    document.querySelectorAll(".category-card").forEach(button => {
        button.addEventListener("click", () => {
            currentCategory = button.dataset.category || "";
            currentFilters = {
                make: "",
                fuel: "",
                city: "",
                transmission: "",
                maxPrice: ""
            };

            renderVehicles();

            document.getElementById("catalog").scrollIntoView({
                behavior: "smooth"
            });
        });
    });

    document.getElementById("mobileFilterButton")?.addEventListener("click", () => {
        document.querySelector(".filter-sidebar")?.classList.toggle("mobile-visible");
    });
}

/* 08. Favorites */

function updateFavoritesCount() {
    const count = document.getElementById("favoritesCount");
    if (count) {
        count.textContent = favorites.length;
    }
}

function toggleFavorite(id) {
    const numericId = Number(id);

    if (favorites.includes(numericId)) {
        favorites = favorites.filter(favoriteId => favoriteId !== numericId);
        showToast(getText("removedFavorite"));
    } else {
        favorites.push(numericId);
        showToast(getText("addedFavorite"));
    }

    saveFavorites();
    updateFavoritesCount();
    renderVehicles();
    renderFavorites();
}

function renderFavorites() {
    const container = document.getElementById("favoritesContent");
    if (!container) return;

    const favoriteVehicles = vehicles.filter(vehicle => favorites.includes(vehicle.id));

    if (favoriteVehicles.length === 0) {
        container.innerHTML = `<p class="empty-favorites">${getText("noFavorites")}</p>`;
        return;
    }

    container.innerHTML = favoriteVehicles.map(vehicle => `
        <div class="favorite-row">
            <img
                src="${escapeHTML(vehicle.image || "")}"
                alt="${escapeHTML(vehicle.make)}"
                onerror="this.src='https://placehold.co/300x200/e8edf3/263247?text=Car'"
            >
            <div>
                <h3>${escapeHTML(vehicle.make)} ${escapeHTML(vehicle.model)}</h3>
                <p>${formatPrice(vehicle.price)}</p>
            </div>
            <button data-remove-favorite="${vehicle.id}">${getText("remove")}</button>
        </div>
    `).join("");
}

function initializeFavorites() {
    document.getElementById("headerFavorites")?.addEventListener("click", () => {
        renderFavorites();
        openModal("favoritesModal");
    });
}

/* 09. Modal management */

function openModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;

    modal.classList.add("active");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
}

function closeModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;

    modal.classList.remove("active");
    modal.setAttribute("aria-hidden", "true");

    if (!document.querySelector(".modal-overlay.active")) {
        document.body.classList.remove("modal-open");
    }
}

function initializeModals() {
    document.querySelectorAll("[data-close-modal]").forEach(button => {
        button.addEventListener("click", () => {
            closeModal(button.dataset.closeModal);
        });
    });

    document.querySelectorAll(".modal-overlay").forEach(overlay => {
        overlay.addEventListener("click", event => {
            if (event.target === overlay) {
                closeModal(overlay.id);
            }
        });
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            document.querySelectorAll(".modal-overlay.active").forEach(modal => {
                closeModal(modal.id);
            });
        }
    });
}

/* 10. Vehicle detail window */

function openVehicleDetails(id) {
    const vehicle = vehicles.find(item => item.id === Number(id));
    if (!vehicle) return;

    const container = document.getElementById("vehicleDetailsContent");

    const phoneLink = String(vehicle.phone || "").replace(/[^\d+]/g, "");

    container.innerHTML = `
        <img
            class="detail-image"
            src="${escapeHTML(vehicle.image || "")}"
            alt="${escapeHTML(vehicle.make)} ${escapeHTML(vehicle.model)}"
            onerror="this.src='https://placehold.co/900x600/e8edf3/263247?text=Auto+UA+Albania'"
        >

        <h2 class="detail-title">${escapeHTML(vehicle.make)} ${escapeHTML(vehicle.model)}</h2>
        <div class="detail-price">${formatPrice(vehicle.price)}</div>

        <div class="detail-spec-grid">
            <div class="detail-spec">
                <span>${getText("year")}</span>
                <strong>${escapeHTML(String(vehicle.year))}</strong>
            </div>
            <div class="detail-spec">
                <span>${getText("mileage")}</span>
                <strong>${escapeHTML(String(vehicle.mileage))} km</strong>
            </div>
            <div class="detail-spec">
                <span>${getText("fuel")}</span>
                <strong>${escapeHTML(fuelTranslation(vehicle.fuel))}</strong>
            </div>
            <div class="detail-spec">
                <span>${getText("transmission")}</span>
                <strong>${escapeHTML(transmissionTranslation(vehicle.transmission))}</strong>
            </div>
            <div class="detail-spec">
                <span>${getText("location")}</span>
                <strong>${escapeHTML(cityTranslation(vehicle.city))}</strong>
            </div>
            <div class="detail-spec">
                <span>${getText("body")}</span>
                <strong>${escapeHTML(vehicle.category || "—")}</strong>
            </div>
        </div>

        <p class="detail-description">${escapeHTML(vehicle.description || "")}</p>

        <div class="detail-contact">
            <a
                class="button button-primary"
                href="${phoneLink ? `tel:${escapeHTML(phoneLink)}` : "#"}"
                ${phoneLink ? "" : 'aria-disabled="true"'}
            >${getText("contactSeller")}</a>

            <button class="button button-outline" data-detail-favorite="${vehicle.id}">
                ${favorites.includes(vehicle.id) ? "♥" : "♡"} ${getText("favorites")}
            </button>
        </div>
    `;

    openModal("vehicleModal");
}

/* 11. Add listing form */

function openListingForm() {
    openModal("listingModal");
}

function initializeListingButtons() {
    [
        "headerSellButton",
        "heroSellButton",
        "bannerSellButton"
    ].forEach(id => {
        document.getElementById(id)?.addEventListener("click", openListingForm);
    });
}

function initializeListingForm() {
    const form = document.getElementById("listingForm");

    form?.addEventListener("submit", event => {
        event.preventDefault();

        const make = document.getElementById("listingMake").value.trim();
        const model = document.getElementById("listingModel").value.trim();
        const year = Number(document.getElementById("listingYear").value);
        const price = Number(document.getElementById("listingPrice").value);
        const mileage = Number(document.getElementById("listingMileage").value);
        const fuel = document.getElementById("listingFuel").value;
        const transmission = document.getElementById("listingTransmission").value;
        const city = document.getElementById("listingCity").value;
        const description = document.getElementById("listingDescription").value.trim();
        const image = document.getElementById("listingImage").value.trim();
        const phone = document.getElementById("listingPhone").value.trim();

        if (!make || !model || !year || !price || mileage < 0 || !description || !phone) {
            showToast(getText("listingError"), "error");
            return;
        }

        const selectedPlan = document.querySelector('input[name="listingPlan"]:checked')?.value || "standard";

        const newVehicle = {
            id: Date.now(),
            make,
            model,
            year,
            price,
            mileage,
            fuel,
            transmission,
            city,
            category: "Sedan",
            image: image || "https://placehold.co/900x600/e8edf3/263247?text=Auto+UA+Albania",
            phone,
            description,
            badge: selectedPlan === "standard" ? "" : "TOP",
            createdAt: Date.now(),
            plan: selectedPlan
        };

        vehicles.unshift(newVehicle);
        saveVehicles();

        form.reset();

        closeModal("listingModal");
        renderVehicles();

        showToast(getText("listingSuccess"));

        document.getElementById("catalog").scrollIntoView({
            behavior: "smooth"
        });
    });
}

/* 12. Pricing and demo payment */

function initializePricing() {
    document.querySelectorAll("[data-plan]").forEach(button => {
        button.addEventListener("click", () => {
            currentPaymentPlan = button.dataset.plan;

            document.getElementById("paymentPlanName").textContent = getPlanName(currentPaymentPlan);
            document.getElementById("paymentPlanPrice").textContent = "€" + getPlanPrice(currentPaymentPlan);

            openModal("paymentModal");
        });
    });

    document.getElementById("confirmDemoPayment")?.addEventListener("click", () => {
        closeModal("paymentModal");
        showToast(getText("demoPaymentSuccess"));
    });
}

/* 13. Mobile navigation */

function initializeMobileMenu() {
    const button = document.getElementById("mobileMenuButton");
    const navigation = document.getElementById("mainNavigation");

    button?.addEventListener("click", () => {
        navigation?.classList.toggle("active");
    });

    navigation?.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navigation.classList.remove("active");
        });
    });
}

/* 14. Event delegation */

function initializeDelegatedEvents() {
    document.addEventListener("click", event => {
        const favoriteButton = event.target.closest("[data-favorite-id]");

        if (favoriteButton) {
            toggleFavorite(favoriteButton.dataset.favoriteId);
            return;
        }

        const detailsButton = event.target.closest("[data-details-id]");

        if (detailsButton) {
            openVehicleDetails(detailsButton.dataset.detailsId);
            return;
        }

        const removeButton = event.target.closest("[data-remove-favorite]");

        if (removeButton) {
            toggleFavorite(removeButton.dataset.removeFavorite);
            return;
        }

        const detailFavoriteButton = event.target.closest("[data-detail-favorite]");

        if (detailFavoriteButton) {
            toggleFavorite(detailFavoriteButton.dataset.detailFavorite);
            openVehicleDetails(detailFavoriteButton.dataset.detailFavorite);
        }
    });
}

/* 15. Announcement bar */

function initializeAnnouncement() {
    const button = document.getElementById("closeAnnouncement");
    const bar = document.querySelector(".announcement-bar");

    button?.addEventListener("click", () => {
        if (bar) {
            bar.style.display = "none";
        }
    });
}

/* 16. Back to top */

function initializeBackToTop() {
    const button = document.getElementById("backToTop");

    window.addEventListener("scroll", () => {
        if (window.scrollY > 500) {
            button?.classList.add("visible");
        } else {
            button?.classList.remove("visible");
        }
    });

    button?.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}

/* 17. Footer contact placeholder */

function initializeFooterContact() {
    document.getElementById("footerContact")?.addEventListener("click", event => {
        event.preventDefault();
        showToast("Auto UA Albania");
    });
}

/* 18. Application initialization */

function initializeApp() {
    initializeLanguageControls();
    initializeFilters();
    initializeFavorites();
    initializeModals();
    initializeListingButtons();
    initializeListingForm();
    initializePricing();
    initializeMobileMenu();
    initializeDelegatedEvents();
    initializeAnnouncement();
    initializeBackToTop();
    initializeFooterContact();

    renderVehicles();
    updateFavoritesCount();
    renderFavorites();

    const yearElement = document.getElementById("currentYear");
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    console.log("Auto UA Albania initialized successfully.");
}

document.addEventListener("DOMContentLoaded", initializeApp);