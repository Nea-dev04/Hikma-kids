document.addEventListener("DOMContentLoaded", () => {
    const translations = {
        fr: {
            pageTitle: "Hikma Kids — Boutique, Blog & Vlog Éducatif",
            navHome: "Accueil",
            navCategories: "Rubriques",
            navShop: "Boutique",
            navBlog: "Blog & Vlog",
            cartLabel: "Panier",
            heroTitle: "Des supports éducatifs et coloriages pensés pour la maison",
            heroSubtitle: "Explorez nos cahiers à imprimer, nos articles pédagogiques et nos vidéos d'activités autour de la nature et des récits.",
            heroBtnShop: "Découvrir la boutique",
            heroBtnBlog: "Voir le Blog & Vlog",
            catSectionTitle: "Rubriques & Catégories",
            catSectionDesc: "Sélectionnez une catégorie pour filtrer les contenus de la boutique et du blog/vlog.",
            catAll: "Toutes les rubriques",
            catColoriages: "Coloriages & Récits",
            catActivites: "Activités & Nature",
            catVlog: "Vlog & Vidéos",
            catConseils: "Conseils Parents",
            shopTitle: "Boutique Hikma Kids",
            shopDesc: "Formats prêts à imprimer à la maison ou en famille.",
            prod1Title: "Cahier — L'Histoire d'Adam",
            prod1Desc: "Pages structurées avec texte et illustration à colorier, prêtes pour l'impression à domicile.",
            prod2Title: "Pack Jardins, Arbres & Rivières",
            prod2Desc: "Planches d'observation botanique et paysages apaisants à colorier.",
            prod3Title: "Guide d'Impression & Atelier Maison",
            prod3Desc: "Repères pratiques pour organiser des temps calmes et créatifs à la maison.",
            addToCart: "Ajouter",
            blogTitle: "Blog & Vlog",
            blogDesc: "Articles de fond et vidéos courtes pour accompagner vos séances.",
            tagVlog: "Vlog Vidéo",
            tagArticle: "Article Blog",
            vlog1Title: "Préparer son livret à imprimer étape par étape",
            vlog1Desc: "Déposez simplement demo-vlog.mp4 à la racine (ou mettez à jour le nom du fichier) dès qu'il est prêt.",
            post1Title: "Mettre en page un livret clair et aéré",
            post1Desc: "Comment alterner lecture et illustration pour garder l'attention des enfants sans surcharger la page.",
            post2Title: "Découvrir les plantes et les fruits en coloriage",
            post2Desc: "Des idées simples pour nommer les arbres, les feuilles et les saisons pendant l'activité.",
            footerText: "Hikma Kids — Boutique, Blog & Vlog éducatif.",
            cartEmpty: "Votre panier est vide.",
            cartSelected: "Articles sélectionnés :"
        },
        en: {
            pageTitle: "Hikma Kids — Educational Shop, Blog & Vlog",
            navHome: "Home",
            navCategories: "Categories",
            navShop: "Shop",
            navBlog: "Blog & Vlog",
            cartLabel: "Cart",
            heroTitle: "Educational resources and coloring books designed for home",
            heroSubtitle: "Explore our printable booklets, educational articles, and activity videos focused on nature and stories.",
            heroBtnShop: "Browse the shop",
            heroBtnBlog: "Visit Blog & Vlog",
            catSectionTitle: "Sections & Categories",
            catSectionDesc: "Select a category to filter items across the shop and blog/vlog.",
            catAll: "All categories",
            catColoriages: "Coloring & Stories",
            catActivites: "Activities & Nature",
            catVlog: "Vlog & Videos",
            catConseils: "Parenting Tips",
            shopTitle: "Hikma Kids Shop",
            shopDesc: "Printable formats ready to use at home with your family.",
            prod1Title: "Booklet — The Story of Adam",
            prod1Desc: "Structured pages with story text and coloring illustrations, ready for home printing.",
            prod2Title: "Gardens, Trees & Rivers Pack",
            prod2Desc: "Botanical observation sheets and peaceful landscapes to color.",
            prod3Title: "Printing & Home Workshop Guide",
            prod3Desc: "Practical tips to organize calm and creative sessions at home.",
            addToCart: "Add",
            blogTitle: "Blog & Vlog",
            blogDesc: "In-depth articles and short videos to support your learning sessions.",
            tagVlog: "Video Vlog",
            tagArticle: "Blog Post",
            vlog1Title: "Preparing your printable booklet step by step",
            vlog1Desc: "Simply upload demo-vlog.mp4 at the root folder (or update the filename) when ready.",
            post1Title: "Designing a clear and airy booklet layout",
            post1Desc: "How to alternate reading and illustration to keep children engaged without clutter.",
            post2Title: "Discovering plants and fruits through coloring",
            post2Desc: "Simple ideas to name trees, leaves, and seasons during the activity.",
            footerText: "Hikma Kids — Educational Shop, Blog & Vlog.",
            cartEmpty: "Your cart is empty.",
            cartSelected: "Selected items:"
        },
        ar: {
            pageTitle: "حكمة كيدز — متجر، مدونة وفلوغ تعليمي",
            navHome: "الرئيسية",
            navCategories: "الأقسام",
            navShop: "المتجر",
            navBlog: "المدونة والفيديو",
            cartLabel: "السلة",
            heroTitle: "وسائل تعليمية وكتيبات تلوين مصممة للمنزل",
            heroSubtitle: "اكتشف كتيباتنا القابلة للطباعة ومقالاتنا التربوية ومقاطع الأنشطة المستوحاة من الطبيعة والقصص.",
            heroBtnShop: "تصفح المتجر",
            heroBtnBlog: "مشاهدة المدونة والفيديو",
            catSectionTitle: "الأقسام والتصنيفات",
            catSectionDesc: "اختر تصنيفًا لتصفية محتوى المتجر والمدونة والفيديو.",
            catAll: "جميع الأقسام",
            catColoriages: "تلوين وقصص",
            catActivites: "أنشطة وطبيعة",
            catVlog: "فلوغ وفيديو",
            catConseils: "نصائح للآباء",
            shopTitle: "متجر حكمة كيدز",
            shopDesc: "ملفات جاهزة للطباعة في المنزل مع العائلة.",
            prod1Title: "كتيب — قصة آدم",
            prod1Desc: "صفحات منظمة تجمع بين النص والرسومات المخصصة للتلوين وجاهزة للطباعة المنزلية.",
            prod2Title: "مجموعة الحدائق والأشجار والأنهار",
            prod2Desc: "صفحات لملاحظة النباتات ومناظر طبيعية هادئة للتلوين.",
            prod3Title: "دليل الطباعة وورشة المنزل",
            prod3Desc: "إرشادات عملية لتنظيم أوقات هادئة وإبداعية في المنزل.",
            addToCart: "إضافة",
            blogTitle: "المدونة والفيديو",
            blogDesc: "مقالات مفيدة ومقاطع قصيرة لمرافقة جلساتكم التعليمية.",
            tagVlog: "فيديو فلوغ",
            tagArticle: "مقال",
            vlog1Title: "تحضير الكتيب للطباعة خطوة بخطوة",
            vlog1Desc: "ضع ملف demo-vlog.mp4 في المجلد الرئيسي (أو حدّث اسم الملف) عندما يصبح جاهزًا.",
            post1Title: "تصميم صفحات واضحة ومريحة للعين",
            post1Desc: "كيف توازن بين القراءة والتلوين للحفاظ على تركيز الأطفال دون ازدحام في الصفحة.",
            post2Title: "التعرف على النباتات والفواكه عبر التلوين",
            post2Desc: "أفكار بسيطة لتسمية الأشجار والأوراق والفصول أثناء النشاط.",
            footerText: "حكمة كيدز — متجر، مدونة وفلوغ تعليمي.",
            cartEmpty: "سلة التسوق فارغة.",
            cartSelected: "المنتجات المختارة:"
        }
    };

    let currentLang = "fr";
    let cartCount = 0;
    const cartItemKeys = [];

    const categoryButtons = document.querySelectorAll(".cat-btn");
    const cards = document.querySelectorAll(".card[data-category]");
    const addButtons = document.querySelectorAll(".add-cart-btn");
    const cartCountEl = document.getElementById("cartCount");
    const cartBtn = document.getElementById("cartBtn");
    const langButtons = document.querySelectorAll(".lang-btn");
    const burgerBtn = document.getElementById("burgerBtn");
    const mainNav = document.getElementById("mainNav");
    const navLinks = document.querySelectorAll(".nav-list a");

    // Changement de langue + direction RTL pour l'arabe
    function applyLanguage(lang) {
        currentLang = lang;
        const dict = translations[lang];

        document.documentElement.lang = lang;
        document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
        document.title = dict.pageTitle;

        document.querySelectorAll("[data-i18n]").forEach((el) => {
            const key = el.dataset.i18n;
            if (dict[key]) {
                el.textContent = dict[key];
            }
        });

        langButtons.forEach((btn) => {
            btn.classList.toggle("active", btn.dataset.lang === lang);
        });
    }

    langButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            applyLanguage(btn.dataset.lang);
        });
    });

    // Menu burger responsive
    burgerBtn.addEventListener("click", () => {
        const isOpen = mainNav.classList.toggle("open");
        burgerBtn.classList.toggle("open", isOpen);
        burgerBtn.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.forEach((link) => {
        link.addEventListener("click", () => {
            mainNav.classList.remove("open");
            burgerBtn.classList.remove("open");
            burgerBtn.setAttribute("aria-expanded", "false");
        });
    });

    // Filtrage par rubrique / catégorie
    categoryButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            const selected = btn.dataset.category;

            categoryButtons.forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");

            cards.forEach((card) => {
                const match = selected === "all" || card.dataset.category === selected;
                card.classList.toggle("hidden", !match);
            });
        });
    });

    // Ajout au panier
    addButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            const productKey = btn.dataset.productKey;
            cartItemKeys.push(productKey);
            cartCount += 1;
            cartCountEl.textContent = String(cartCount);
        });
    });

    // Affichage du panier dans la langue active
    cartBtn.addEventListener("click", () => {
        const dict = translations[currentLang];
        if (cartItemKeys.length === 0) {
            alert(dict.cartEmpty);
            return;
        }
        const names = cartItemKeys.map((key) => dict[key]);
        alert(dict.cartSelected + "\n- " + names.join("\n- "));
    });
});
