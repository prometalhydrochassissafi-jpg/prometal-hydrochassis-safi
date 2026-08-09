/**
 * PROMETAL HYDRO-CHASSIS SAFI - Premium JavaScript Logic
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Navbar & Mobile Menu ---
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('nav-links');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        hamburger.innerHTML = navLinks.classList.contains('active') 
            ? '<i class="fa-solid fa-xmark"></i>' 
            : '<i class="fa-solid fa-bars"></i>';
    });

    // Close mobile menu on click
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            hamburger.innerHTML = '<i class="fa-solid fa-bars"></i>';
        });
    });

    // --- 2. Scroll Reveal Animations ---
    const revealElements = document.querySelectorAll('.reveal, .reveal-up, .reveal-left, .reveal-right');
    const revealOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('active');
            observer.unobserve(entry.target);
        });
    }, revealOptions);

    revealElements.forEach(el => revealOnScroll.observe(el));

    // --- 3. Parallax Hero ---
    const heroBg = document.querySelector('.hero-bg');
    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;
        if (heroBg && scrolled < window.innerHeight) {
            heroBg.style.transform = `translateY(${scrolled * 0.4}px)`;
        }
    });

    // --- 4. FAQ Accordion ---
    const faqQuestions = document.querySelectorAll('.faq-question');
    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const answer = question.nextElementSibling;
            const isActive = question.classList.contains('active');
            
            // Close all
            document.querySelectorAll('.faq-question').forEach(q => q.classList.remove('active'));
            document.querySelectorAll('.faq-answer').forEach(a => a.style.maxHeight = null);

            // Open clicked if it wasn't active
            if (!isActive) {
                question.classList.add('active');
                answer.style.maxHeight = answer.scrollHeight + "px";
            }
        });
    });

    // --- 5. Gallery Filter & Lightbox ---
    const filterBtns = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.querySelector('.lightbox-img');
    const lightboxClose = document.querySelector('.lightbox-close');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');

            galleryItems.forEach(item => {
                if (filter === 'all' || item.classList.contains(filter)) {
                    item.style.display = 'block';
                    setTimeout(() => item.style.opacity = '1', 50);
                } else {
                    item.style.opacity = '0';
                    setTimeout(() => item.style.display = 'none', 300);
                }
            });
        });
    });

    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const src = item.getAttribute('data-src');
            lightboxImg.src = src;
            lightbox.classList.add('active');
        });
    });

    lightboxClose.addEventListener('click', () => {
        lightbox.classList.remove('active');
    });

    lightbox.addEventListener('click', (e) => {
        if (e.target !== lightboxImg) {
            lightbox.classList.remove('active');
        }
    });

    // --- 6. Settings Panel ---
    const settingsToggle = document.getElementById('settings-toggle');
    const settingsPanel = document.getElementById('settings-panel');
    const closeSettings = document.getElementById('close-settings');
    const themeToggle = document.getElementById('theme-toggle');
    const animToggle = document.getElementById('anim-toggle');
    const body = document.body;

    settingsToggle.addEventListener('click', () => settingsPanel.classList.add('active'));
    closeSettings.addEventListener('click', () => settingsPanel.classList.remove('active'));

    // Theme Logic
    const savedTheme = localStorage.getItem('theme') || 'dark';
    if (savedTheme === 'light') {
        body.setAttribute('data-theme', 'light');
        themeToggle.checked = false;
    }

    themeToggle.addEventListener('change', () => {
        if (themeToggle.checked) {
            body.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
        } else {
            body.setAttribute('data-theme', 'light');
            localStorage.setItem('theme', 'light');
        }
    });

    // Animation Logic
    const savedAnim = localStorage.getItem('animations') || 'on';
    if (savedAnim === 'off') {
        body.setAttribute('data-animations', 'off');
        animToggle.checked = false;
    }

    animToggle.addEventListener('change', () => {
        if (animToggle.checked) {
            body.setAttribute('data-animations', 'on');
            localStorage.setItem('animations', 'on');
        } else {
            body.setAttribute('data-animations', 'off');
            localStorage.setItem('animations', 'off');
        }
    });

    // --- 7. Quran Audio Logic ---
    const quranAudio = document.getElementById('quran-audio');
    const btnPlay = document.getElementById('quran-play');
    const btnPause = document.getElementById('quran-pause');
    const btnStop = document.getElementById('quran-stop');
    const btnMute = document.getElementById('quran-mute');
    const muteIcon = document.getElementById('mute-icon');
    const volSlider = document.getElementById('quran-volume');
    const statusText = document.getElementById('quran-status');

    // Init Volume
    quranAudio.volume = parseFloat(volSlider.value);

    btnPlay.addEventListener('click', () => {
        statusText.textContent = 'جاري التحميل...'; // Loading state initially
        quranAudio.play().then(() => {
            statusText.textContent = getTranslation('audio_playing');
            btnPlay.classList.add('active');
            btnPause.classList.remove('active');
            btnStop.classList.remove('active');
        }).catch(err => {
            console.error('Audio playback failed:', err);
            statusText.textContent = 'خطأ في التشغيل';
        });
    });

    btnPause.addEventListener('click', () => {
        quranAudio.pause();
        statusText.textContent = getTranslation('audio_paused');
        btnPause.classList.add('active');
        btnPlay.classList.remove('active');
        btnStop.classList.remove('active');
    });

    btnStop.addEventListener('click', () => {
        quranAudio.pause();
        quranAudio.currentTime = 0;
        statusText.textContent = getTranslation('audio_stopped');
        btnStop.classList.add('active');
        btnPlay.classList.remove('active');
        btnPause.classList.remove('active');
    });

    btnMute.addEventListener('click', () => {
        quranAudio.muted = !quranAudio.muted;
        if (quranAudio.muted) {
            muteIcon.className = 'fa-solid fa-volume-xmark';
            btnMute.classList.add('active');
        } else {
            muteIcon.className = 'fa-solid fa-volume-high';
            btnMute.classList.remove('active');
        }
    });

    volSlider.addEventListener('input', (e) => {
        quranAudio.volume = parseFloat(e.target.value);
        if (quranAudio.volume === 0) {
            muteIcon.className = 'fa-solid fa-volume-xmark';
        } else {
            muteIcon.className = 'fa-solid fa-volume-high';
            quranAudio.muted = false;
        }
    });

    quranAudio.addEventListener('ended', () => {
        statusText.textContent = getTranslation('audio_stopped');
        btnPlay.classList.remove('active');
        btnStop.classList.add('active');
    });

    // --- 8. Internationalization (i18n) ---
    const translations = {
        ar: {
            nav_home: "الرئيسية",
            nav_about: "من نحن",
            nav_services: "خدماتنا",
            nav_projects: "مشاريعنا",
            nav_gallery: "المعرض",
            nav_whyus: "لماذا نحن",
            nav_faq: "الأسئلة",
            nav_contact: "تواصل معنا",
            settings_title: "الإعدادات",
            settings_language: "اللغة",
            settings_theme: "المظهر",
            settings_light: "فاتح",
            settings_dark: "داكن",
            settings_animations: "التأثيرات الحركية",
            settings_off: "إيقاف",
            settings_on: "تشغيل",
            settings_quran: "🎧 تشغيل التلاوة (سورة البقرة)",
            audio_stopped: "متوقف",
            audio_playing: "قيد التشغيل",
            audio_paused: "متوقف مؤقتاً",
            hero_city: "آسفي، المغرب",
            hero_ar: "بروميتال هيدرو-شاصي آسفي",
            hero_desc: "الرائدون في الهندسة الصناعية — إصلاح الشاحنات، هيكلة المعدات الثقيلة، تصنيع المقطورات، والإنشاءات المعدنية الاحترافية.",
            btn_whatsapp: "تواصل عبر واتساب",
            btn_call: "اتصل بنا",
            btn_location: "الموقع الرسمي",
            btn_projects: "تصفح المشاريع",
            about_tag: "من نحن",
            about_title: "خبرة هندسية صناعية متكاملة",
            badge_quality: "جودة احترافية 100%",
            about_subtitle: "حلول معدنية وهيكلية متطورة",
            about_p1: "في <strong>بروميتال هيدرو-شاصي آسفي</strong>، نقدم لعملائنا أفضل الحلول الهندسية لتصنيع وإصلاح وصيانة الشاحنات والمعدات الثقيلة.",
            about_p2: "نحن نتولى المشاريع الضخمة التي تتطلب دقة متناهية وصلابة لا تضاهى، بدءًا من البوابات الحديدية للشركات، مروراً بالأبواب والنوافذ الأمنية للفلل والمصانع، وصولاً إلى هياكل الشاحنات المعقدة.",
            about_li1: "تصنيع احترافي حسب الرسومات الهندسية",
            about_li2: "قدرة استيعاب مشاريع وكميات ضخمة",
            about_li3: "مواد صلبة وأساليب لحام متطورة",
            services_tag: "خدماتنا",
            services_title: "مجموعة متكاملة من الخدمات الصناعية",
            svc_1: "إصلاح الشاحنات والمقطورات",
            svc_1_desc: "إصلاح وصيانة شاملة لهياكل الشاحنات الثقيلة والمقطورات.",
            svc_2: "إصلاح المعدات الثقيلة",
            svc_2_desc: "ترميم وإصلاح الآليات والمعدات الصناعية والإنشائية.",
            svc_3: "الأنظمة الهيدروليكية",
            svc_3_desc: "صيانة وتركيب أحدث الأنظمة الهيدروليكية.",
            svc_4: "الهياكل الفولاذية",
            svc_4_desc: "إنشاء وتصنيع هياكل معدنية صلبة ومستودعات.",
            svc_5: "اللحام الصناعي",
            svc_5_desc: "لحام احترافي متقدم للمعادن الثقيلة والسبائك.",
            svc_6: "تصنيع المقطورات",
            svc_6_desc: "تصميم وتصنيع كافة أنواع المقطورات الصناعية.",
            svc_7: "الأبواب الأمنية والصناعية",
            svc_7_desc: "أبواب أمان صلبة للفلل، المدارس، السجون، والمصانع.",
            svc_8: "النوافذ الأمنية والمعدنية",
            svc_8_desc: "شبابيك حماية شديدة المتانة ضد الاختراق.",
            svc_9: "البوابات والأسوار المخصصة",
            svc_9_desc: "بوابات للفلل، المجمعات السكنية، والمناطق الصناعية.",
            rep_image: "صورة تمثيلية",
            projects_tag: "معرض الأعمال",
            projects_title: "ملف الإنجازات الاحترافية",
            filter_all: "الكل",
            filter_trucks: "شاحنات ومعدات",
            filter_metal: "هياكل ولحام",
            filter_doors: "أبواب ونوافذ",
            whyus_tag: "لماذا نحن",
            whyus_title: "معايير هندسية دولية",
            f1_title: "السلامة والمتانة",
            f1_desc: "أقوى المواد المستخدمة لتحمل الضغط العالي.",
            f2_title: "التسليم السريع للكميات الكبيرة",
            f2_desc: "قدرة إنتاجية عالية للمشاريع الكبيرة والمقاولات.",
            f3_title: "تصنيع دقيق حسب الرسم",
            f3_desc: "نتبع التصاميم الهندسية بدقة شديدة.",
            faq_tag: "الأسئلة الشائعة",
            faq_title: "استفسارات شائعة",
            faq1_q: "هل تصنعون الأبواب للمشاريع السكنية الكبيرة؟",
            faq1_a: "نعم، نحن متخصصون في تصنيع كميات كبيرة من الأبواب والنوابذ والأسوار للعمارات والمدارس والمصانع.",
            faq2_q: "هل تقدمون خدمات إصلاح الشاحنات بالكامل؟",
            faq2_a: "نعم، نقوم بصيانة وإصلاح هياكل الشاحنات الثقيلة والمقطورات وأنظمتها الهيدروليكية بدقة عالية.",
            faq3_q: "أين يقع مقركم بالضبط؟",
            faq3_a: "نقع في طريق حد حرارة، دخلة حي الرمال، الطلعة المؤدية لريب المياه - آسفي، المغرب.",
            contact_tag: "تواصل معنا",
            contact_title: "نحن هنا لخدمتك",
            address_full: "طريق حد حرارة، دخلة حي الرمال، الطلعة المؤدية لريب المياه - آسفي، المغرب.",
            footer_desc: "التميز في الهندسة الصناعية والإنشاءات المعدنية الثقيلة.",
            footer_rights: "جميع الحقوق محفوظة."
        },
        en: {
            nav_home: "Home",
            nav_about: "About Us",
            nav_services: "Services",
            nav_projects: "Projects",
            nav_gallery: "Gallery",
            nav_whyus: "Why Us",
            nav_faq: "FAQ",
            nav_contact: "Contact",
            settings_title: "Settings",
            settings_language: "Language",
            settings_theme: "Theme",
            settings_light: "Light",
            settings_dark: "Dark",
            settings_animations: "Animations",
            settings_off: "Off",
            settings_on: "On",
            settings_quran: "🎧 Play Recitation (Surah Al-Baqarah)",
            audio_stopped: "Stopped",
            audio_playing: "Playing",
            audio_paused: "Paused",
            hero_city: "Safi, Morocco",
            hero_ar: "PROMETAL HYDRO-CHASSIS SAFI",
            hero_desc: "Leaders in Industrial Engineering — Truck repair, heavy equipment structuring, trailer manufacturing, and professional metal fabrication.",
            btn_whatsapp: "WhatsApp Us",
            btn_call: "Call Us",
            btn_location: "Official Location",
            btn_projects: "View Projects",
            about_tag: "About Us",
            about_title: "Comprehensive Industrial Engineering",
            badge_quality: "100% Professional Quality",
            about_subtitle: "Advanced Metal & Structural Solutions",
            about_p1: "At <strong>PROMETAL HYDRO-CHASSIS SAFI</strong>, we provide our clients with top-tier engineering solutions for manufacturing, repairing, and maintaining trucks and heavy equipment.",
            about_p2: "We handle massive projects requiring high precision and unmatched durability, from corporate iron gates, to security doors and windows for villas and factories, right down to complex truck chassis.",
            about_li1: "Professional fabrication according to engineering drawings",
            about_li2: "Capacity for large-scale projects and massive quantities",
            about_li3: "Solid materials and advanced welding techniques",
            services_tag: "Our Services",
            services_title: "Comprehensive Industrial Services",
            svc_1: "Truck & Trailer Repair",
            svc_1_desc: "Comprehensive repair and maintenance for heavy truck structures and trailers.",
            svc_2: "Heavy Equipment Repair",
            svc_2_desc: "Restoration and repair of industrial and construction machinery.",
            svc_3: "Hydraulic Systems",
            svc_3_desc: "Maintenance and installation of advanced hydraulic systems.",
            svc_4: "Steel Structures",
            svc_4_desc: "Construction and fabrication of solid metal structures and warehouses.",
            svc_5: "Industrial Welding",
            svc_5_desc: "Advanced professional welding for heavy metals and alloys.",
            svc_6: "Trailer Manufacturing",
            svc_6_desc: "Design and manufacturing of all types of industrial trailers.",
            svc_7: "Security & Industrial Doors",
            svc_7_desc: "Solid security doors for villas, schools, prisons, and factories.",
            svc_8: "Security & Metal Windows",
            svc_8_desc: "Highly durable protective windows against penetration.",
            svc_9: "Custom Gates & Fences",
            svc_9_desc: "Gates for villas, residential complexes, and industrial zones.",
            rep_image: "Representative Image",
            projects_tag: "Portfolio",
            projects_title: "Professional Achievements File",
            filter_all: "All",
            filter_trucks: "Trucks & Equip",
            filter_metal: "Structures & Welding",
            filter_doors: "Doors & Windows",
            whyus_tag: "Why Choose Us",
            whyus_title: "International Engineering Standards",
            f1_title: "Safety & Durability",
            f1_desc: "The strongest materials used to withstand high pressure.",
            f2_title: "Fast Delivery for Large Quantities",
            f2_desc: "High production capacity for large projects and contracts.",
            f3_title: "Precise Manufacturing to Drawing",
            f3_desc: "We strictly follow engineering designs.",
            faq_tag: "FAQ",
            faq_title: "Common Inquiries",
            faq1_q: "Do you manufacture doors for large residential projects?",
            faq1_a: "Yes, we specialize in manufacturing large quantities of doors, windows, and fences for buildings, schools, and factories.",
            faq2_q: "Do you provide full truck repair services?",
            faq2_a: "Yes, we maintain and repair heavy truck structures, trailers, and their hydraulic systems with high precision.",
            faq3_q: "Where exactly are you located?",
            faq3_a: "We are located at Had Hrara road, Hay Rimal entrance, road leading to Reb Waters - Safi, Morocco.",
            contact_tag: "Contact Us",
            contact_title: "We Are Here To Serve You",
            address_full: "Had Hrara road, Hay Rimal entrance, road leading to Reb Waters - Safi, Morocco.",
            footer_desc: "Excellence in Industrial Engineering and Heavy Metal Construction.",
            footer_rights: "All rights reserved."
        },
        fr: {
            nav_home: "Accueil",
            nav_about: "À Propos",
            nav_services: "Services",
            nav_projects: "Projets",
            nav_gallery: "Galerie",
            nav_whyus: "Pourquoi Nous",
            nav_faq: "FAQ",
            nav_contact: "Contact",
            settings_title: "Paramètres",
            settings_language: "Langue",
            settings_theme: "Thème",
            settings_light: "Clair",
            settings_dark: "Sombre",
            settings_animations: "Animations",
            settings_off: "Désactivé",
            settings_on: "Activé",
            settings_quran: "🎧 Lire Récitation (Sourate Al-Baqarah)",
            audio_stopped: "Arrêté",
            audio_playing: "En lecture",
            audio_paused: "En pause",
            hero_city: "Safi, Maroc",
            hero_ar: "PROMETAL HYDRO-CHASSIS SAFI",
            hero_desc: "Leaders en ingénierie industrielle — Réparation de camions, structuration d'équipements lourds, fabrication de remorques et construction métallique professionnelle.",
            btn_whatsapp: "WhatsApp",
            btn_call: "Appelez-nous",
            btn_location: "Position Officielle",
            btn_projects: "Voir Projets",
            about_tag: "À Propos de Nous",
            about_title: "Ingénierie Industrielle Complète",
            badge_quality: "Qualité 100% Professionnelle",
            about_subtitle: "Solutions Métalliques & Structurelles Avancées",
            about_p1: "Chez <strong>PROMETAL HYDRO-CHASSIS SAFI</strong>, nous fournissons à nos clients les meilleures solutions d'ingénierie pour la fabrication, la réparation et l'entretien de camions et d'équipements lourds.",
            about_p2: "Nous gérons des projets massifs exigeant une haute précision et une durabilité inégalée, des portails en fer d'entreprise, aux portes et fenêtres de sécurité pour villas et usines, jusqu'aux châssis de camions complexes.",
            about_li1: "Fabrication professionnelle selon les dessins d'ingénierie",
            about_li2: "Capacité pour les projets à grande échelle et les quantités massives",
            about_li3: "Matériaux solides et techniques de soudage avancées",
            services_tag: "Nos Services",
            services_title: "Services Industriels Complets",
            svc_1: "Réparation de Camions et Remorques",
            svc_1_desc: "Réparation et entretien complets pour structures de camions lourds et remorques.",
            svc_2: "Réparation d'Équipements Lourds",
            svc_2_desc: "Restauration et réparation de machines industrielles et de construction.",
            svc_3: "Systèmes Hydrauliques",
            svc_3_desc: "Entretien et installation de systèmes hydrauliques avancés.",
            svc_4: "Structures en Acier",
            svc_4_desc: "Construction et fabrication de structures métalliques solides et d'entrepôts.",
            svc_5: "Soudage Industriel",
            svc_5_desc: "Soudage professionnel avancé pour métaux lourds et alliages.",
            svc_6: "Fabrication de Remorques",
            svc_6_desc: "Conception et fabrication de tous types de remorques industrielles.",
            svc_7: "Portes de Sécurité et Industrielles",
            svc_7_desc: "Portes de sécurité solides pour villas, écoles, prisons et usines.",
            svc_8: "Fenêtres de Sécurité et Métalliques",
            svc_8_desc: "Fenêtres de protection hautement durables contre la pénétration.",
            svc_9: "Portails et Clôtures sur Mesure",
            svc_9_desc: "Portails pour villas, complexes résidentiels et zones industrielles.",
            rep_image: "Image Représentative",
            projects_tag: "Portfolio",
            projects_title: "Dossier de Réalisations Professionnelles",
            filter_all: "Tout",
            filter_trucks: "Camions & Équipements",
            filter_metal: "Structures & Soudage",
            filter_doors: "Portes & Fenêtres",
            whyus_tag: "Pourquoi Nous Choisir",
            whyus_title: "Normes d'Ingénierie Internationales",
            f1_title: "Sécurité & Durabilité",
            f1_desc: "Les matériaux les plus solides utilisés pour résister à haute pression.",
            f2_title: "Livraison Rapide de Grandes Quantités",
            f2_desc: "Haute capacité de production pour les grands projets et contrats.",
            f3_title: "Fabrication Précise sur Plan",
            f3_desc: "Nous suivons strictement les conceptions d'ingénierie.",
            faq_tag: "FAQ",
            faq_title: "Questions Courantes",
            faq1_q: "Fabriquez-vous des portes pour de grands projets résidentiels ?",
            faq1_a: "Oui, nous sommes spécialisés dans la fabrication de grandes quantités de portes, fenêtres et clôtures pour bâtiments, écoles et usines.",
            faq2_q: "Fournissez-vous des services complets de réparation de camions ?",
            faq2_a: "Oui, nous entretenons et réparons les structures de camions lourds, les remorques et leurs systèmes hydrauliques avec une grande précision.",
            faq3_q: "Où êtes-vous situés exactement ?",
            faq3_a: "Nous sommes situés sur la route Had Hrara, entrée Hay Rimal, route menant aux eaux de Reb - Safi, Maroc.",
            contact_tag: "Contactez-Nous",
            contact_title: "Nous Sommes Là Pour Vous Servir",
            address_full: "Route Had Hrara, entrée Hay Rimal, route menant aux eaux de Reb - Safi, Maroc.",
            footer_desc: "Excellence en Ingénierie Industrielle et Construction Métallique Lourde.",
            footer_rights: "Tous droits réservés."
        }
    };

    let currentLang = localStorage.getItem('language') || 'ar';
    
    function getTranslation(key) {
        return translations[currentLang][key] || key;
    }

    function applyTranslations() {
        document.documentElement.lang = currentLang;
        document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
        
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations[currentLang] && translations[currentLang][key]) {
                if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                    el.placeholder = translations[currentLang][key];
                } else {
                    el.innerHTML = translations[currentLang][key];
                }
            }
        });

        // Update active language button
        document.querySelectorAll('.lang-btn').forEach(btn => {
            btn.classList.remove('active');
            if (btn.getAttribute('data-lang') === currentLang) {
                btn.classList.add('active');
            }
        });
        
        // Update Quran audio status text
        if(quranAudio.paused) {
            statusText.textContent = getTranslation(quranAudio.currentTime === 0 ? 'audio_stopped' : 'audio_paused');
        } else {
            statusText.textContent = getTranslation('audio_playing');
        }
    }

    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            currentLang = btn.getAttribute('data-lang');
            localStorage.setItem('language', currentLang);
            applyTranslations();
        });
    });

    // Initialize translations
    applyTranslations();

});
