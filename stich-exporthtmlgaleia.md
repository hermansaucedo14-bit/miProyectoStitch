<!DOCTYPE html>

<html class="dark" lang="es"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>Black Crown Barber - Galería de Estilo</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600&amp;family=Montserrat:wght@600;700&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    "colors": {
                        "error-container": "#93000a",
                        "on-tertiary-fixed-variant": "#474746",
                        "on-error": "#690005",
                        "surface-container-high": "#282a2b",
                        "secondary": "#c8c6c5",
                        "on-error-container": "#ffdad6",
                        "surface-dim": "#121414",
                        "on-secondary-container": "#bab8b7",
                        "on-tertiary-fixed": "#1b1c1c",
                        "error": "#ffb4ab",
                        "tertiary-container": "#b4b2b2",
                        "surface-container-highest": "#333535",
                        "surface": "#121414",
                        "outline-variant": "#4d4635",
                        "primary-container": "#d4af37",
                        "secondary-fixed-dim": "#c8c6c5",
                        "tertiary": "#d0cdcd",
                        "surface-bright": "#37393a",
                        "surface-container-lowest": "#0c0f0f",
                        "primary": "#f2ca50",
                        "outline": "#99907c",
                        "surface-variant": "#333535",
                        "on-background": "#e2e2e2",
                        "tertiary-fixed-dim": "#c8c6c5",
                        "surface-container": "#1e2020",
                        "surface-container-low": "#1a1c1c",
                        "on-primary-container": "#554300",
                        "tertiary-fixed": "#e4e2e1",
                        "on-secondary": "#313030",
                        "on-primary-fixed": "#241a00",
                        "background": "#121414",
                        "primary-fixed": "#ffe088",
                        "on-surface-variant": "#d0c5af",
                        "secondary-fixed": "#e5e2e1",
                        "inverse-surface": "#e2e2e2",
                        "inverse-on-surface": "#2f3131",
                        "primary-fixed-dim": "#e9c349",
                        "on-secondary-fixed": "#1c1b1b",
                        "on-tertiary-container": "#454545",
                        "on-secondary-fixed-variant": "#474646",
                        "surface-tint": "#e9c349",
                        "on-tertiary": "#303030",
                        "inverse-primary": "#735c00",
                        "on-primary-fixed-variant": "#574500",
                        "on-surface": "#e2e2e2",
                        "on-primary": "#3c2f00",
                        "secondary-container": "#4a4949"
                    },
                    "borderRadius": {
                        "DEFAULT": "0.125rem",
                        "lg": "0.25rem",
                        "xl": "0.5rem",
                        "full": "0.75rem"
                    },
                    "spacing": {
                        "section-padding-mobile": "40px",
                        "gutter": "16px",
                        "base": "8px",
                        "section-padding-desktop": "80px",
                        "container-margin": "24px"
                    },
                    "fontFamily": {
                        "headline-lg-mobile": ["Montserrat"],
                        "label-sm": ["Inter"],
                        "body-lg": ["Inter"],
                        "display-lg": ["Montserrat"],
                        "headline-md": ["Montserrat"],
                        "headline-lg": ["Montserrat"],
                        "body-md": ["Inter"]
                    },
                    "fontSize": {
                        "headline-lg-mobile": ["28px", { "lineHeight": "36px", "fontWeight": "700" }],
                        "label-sm": ["12px", { "lineHeight": "16px", "letterSpacing": "0.1em", "fontWeight": "600" }],
                        "body-lg": ["18px", { "lineHeight": "28px", "fontWeight": "400" }],
                        "display-lg": ["48px", { "lineHeight": "56px", "letterSpacing": "-0.02em", "fontWeight": "700" }],
                        "headline-md": ["24px", { "lineHeight": "32px", "fontWeight": "600" }],
                        "headline-lg": ["32px", { "lineHeight": "40px", "letterSpacing": "0.01em", "fontWeight": "700" }],
                        "body-md": ["16px", { "lineHeight": "24px", "fontWeight": "400" }]
                    }
                }
            }
        }
    </script>
<style>
        .masonry-grid {
            column-count: 1;
            column-gap: 1.5rem;
        }
        @media (min-width: 640px) {
            .masonry-grid { column-count: 2; }
        }
        @media (min-width: 1024px) {
            .masonry-grid { column-count: 3; }
        }
        .masonry-item {
            break-inside: avoid;
            margin-bottom: 1.5rem;
        }
        .hover-lift {
            transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .hover-lift:hover {
            transform: translateY(-4px);
            box-shadow: 0 10px 30px rgba(0,0,0,0.5);
        }
        .filter-btn.active {
            border-bottom: 2px solid #d4af37;
            color: #d4af37;
        }
    </style>
</head>
<body class="bg-background text-on-background min-h-screen flex flex-col antialiased selection:bg-primary-container selection:text-on-primary-container">
<!-- TopNavBar -->
<nav class="bg-surface/90 dark:bg-surface/90 backdrop-blur-md sticky top-0 z-50 border-b border-outline-variant/30 flex justify-between items-center w-full px-container-margin py-4 max-w-7xl mx-auto">
<div class="font-headline-md text-headline-md font-bold tracking-widest text-primary dark:text-primary uppercase">
            BLACK CROWN
        </div>
<div class="hidden md:flex gap-8 items-center">
<a class="font-label-sm text-label-sm text-on-surface dark:text-on-surface hover:text-primary transition-colors duration-300" href="#">Services</a>
<a class="font-label-sm text-label-sm text-primary dark:text-primary border-b-2 border-primary pb-1 scale-95 transition-transform duration-200 uppercase" href="#">Gallery</a>
<a class="font-label-sm text-label-sm text-on-surface dark:text-on-surface hover:text-primary transition-colors duration-300" href="#">About</a>
<a class="font-label-sm text-label-sm text-on-surface dark:text-on-surface hover:text-primary transition-colors duration-300" href="#">Bookings</a>
</div>
<a class="bg-primary-container text-on-primary-container px-6 py-2 rounded font-label-sm text-label-sm uppercase hover:bg-primary-fixed-dim transition-colors hidden md:inline-block" href="#book">
            Book Now
        </a>
<button class="md:hidden text-primary">
<span class="material-symbols-outlined" data-icon="menu">menu</span>
</button>
</nav>
<main class="flex-grow">
<!-- Hero Section -->
<section class="pt-section-padding-desktop pb-12 px-container-margin max-w-7xl mx-auto text-center">
<h1 class="font-display-lg text-display-lg md:text-[64px] md:leading-[72px] text-primary mb-6 uppercase tracking-tight">Galería de Estilo</h1>
<p class="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto">
                Una muestra de nuestra dedicación al detalle. La precisión del corte, el ambiente de nuestro club y las herramientas que definen el arte de Black Crown Barber.
            </p>
</section>
<!-- Filters -->
<section class="px-container-margin max-w-7xl mx-auto mb-12 flex flex-wrap justify-center gap-6">
<button class="filter-btn active font-label-sm text-label-sm uppercase text-primary pb-1 transition-colors hover:text-primary">Todos</button>
<button class="filter-btn font-label-sm text-label-sm uppercase text-on-surface-variant pb-1 transition-colors hover:text-primary">Cortes</button>
<button class="filter-btn font-label-sm text-label-sm uppercase text-on-surface-variant pb-1 transition-colors hover:text-primary">Barba</button>
<button class="filter-btn font-label-sm text-label-sm uppercase text-on-surface-variant pb-1 transition-colors hover:text-primary">Ambiente</button>
<button class="filter-btn font-label-sm text-label-sm uppercase text-on-surface-variant pb-1 transition-colors hover:text-primary">Productos</button>
</section>
<!-- Masonry Gallery -->
<section class="px-container-margin max-w-7xl mx-auto mb-section-padding-desktop">
<div class="masonry-grid">
<!-- Item 1: Fade Detail -->
<div class="masonry-item rounded bg-surface-container-high border border-outline-variant/20 overflow-hidden hover-lift group relative">
<img alt="Close-up of a sharp skin fade and precise beard lining" class="w-full h-auto object-cover grayscale group-hover:grayscale-0 transition-all duration-500" src="https://lh3.googleusercontent.com/aida/ADBb0ugSZxpsHycsTFNzILKZjkbRopvOdq7u4DcnhfR8MqAVofjlosOomlnKppPTVp4hsa89TKU-iJANG6fNoV0cBvhuFnGdYtNL1IStJa9ofpj9py1_qAVmNf2s-9nKZ31xRTuinVgUYRDLR9Ww3hRFSrWgSmw4CbhpYyA5pLO5fE8M4fmPQv3z03taZzHfiykBWGCS8BstykJHGwVcS45Z0wcNMIy2C9Lxpn98tiiSIvr0d83Ulq0x0MatciQ"/>
<div class="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
<span class="font-label-sm text-label-sm text-primary uppercase border border-primary px-2 py-1 rounded">Corte &amp; Barba</span>
</div>
</div>
<!-- Item 2: Shop Atmosphere -->
<div class="masonry-item rounded bg-surface-container-high border border-outline-variant/20 overflow-hidden hover-lift group relative">
<img alt="Atmospheric shot of the barbershop interior with warm lighting and barbers at work" class="w-full h-auto object-cover grayscale group-hover:grayscale-0 transition-all duration-500" src="https://lh3.googleusercontent.com/aida/ADBb0ui4WfD19Nicx6UyJQVjLb4vHwEwjE5SSEbpwRFzOEQ-ff4GnPlXpWU81gRGFyzxYWCQQ0V1oCPM2HYvNiozspYaivUuBOhYiLbeuth6QMid3OTQQ779HzNIuTRE2ufa2bHWrsbdEe3i8srswIZ5EdIpcD8K1WoW-ktmbuJ7cZEMSd1yEBRagY5vY2lH82ZnxOhQCdUHMB3ARlvMzu-KKqt2Alhn-Z4zYnySOEwD3EAqrZXPN-kbUH3yqw"/>
<div class="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
<span class="font-label-sm text-label-sm text-primary uppercase border border-primary px-2 py-1 rounded">Ambiente</span>
</div>
</div>
<!-- Item 3: Tools & Products -->
<div class="masonry-item rounded bg-surface-container-high border border-outline-variant/20 overflow-hidden hover-lift group relative">
<img alt="Detail shot of premium gold clippers, straight razor, and beard oils on dark leather" class="w-full h-auto object-cover grayscale group-hover:grayscale-0 transition-all duration-500" src="https://lh3.googleusercontent.com/aida/ADBb0uhhfTs_RAlfFZJ4gBKYJQaYbU_9NB5nqo7IMtPRb5LrxKRR178mdfUiBJPFSK0nlAChMKcbFcYbWl423VCv4YRneUJhoEZxuX7vgKXkIdOKHKpoPjUjzDD0iSuyrQ8QlegAy5ythvca27JwAKM51dRXNIHy6M7f99Tvc7T8IF-YyFbCHPMlJRIOH3NHB0ZSXIRfgaSlM-rU79czeMgW4cWmsu5wcNTVrfBdPy-Y1GkpDIvYwZ8YanbYBf0"/>
<div class="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
<span class="font-label-sm text-label-sm text-primary uppercase border border-primary px-2 py-1 rounded">Productos</span>
</div>
</div>
<!-- Item 4: Storefront Night -->
<div class="masonry-item rounded bg-surface-container-high border border-outline-variant/20 overflow-hidden hover-lift group relative">
<img alt="Elegant barbershop storefront at night with glowing gold signage" class="w-full h-auto object-cover grayscale group-hover:grayscale-0 transition-all duration-500" src="https://lh3.googleusercontent.com/aida/ADBb0uh_RL27u9B4UOwj8Is-4PkVpPaxYZ1yAqi5OItNmJzl-NDascK5WXvbb_wnK8x2SAjlwbCRthEY5WVuxIw067a7YMevs7v2npm2Gz5WISk-Vsbfdfu_YgZZWqw_5eaxKRSDrlp70C1_W6na7vteIW7l4xOY-lcrUWrV-3H_2LwZBnigi3_gnHQh5j8cy9LOU_5HDrlZfEVAtBJmT1xEgZ66ntXnbN--jpsClpwUsWMPoFSINH8iAQCr1YM"/>
<div class="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
<span class="font-label-sm text-label-sm text-primary uppercase border border-primary px-2 py-1 rounded">Ambiente</span>
</div>
</div>
<!-- Item 5: Technical Service -->
<div class="masonry-item rounded bg-surface-container-high border border-outline-variant/20 overflow-hidden hover-lift group relative">
<img alt="Barber applying hair color treatment to a client in a modern industrial shop setting" class="w-full h-auto object-cover grayscale group-hover:grayscale-0 transition-all duration-500" src="https://lh3.googleusercontent.com/aida/ADBb0ujVFCm8f9GfDpf-6cOggBBGxTxBURtA9aLLc_tTsaY2P-8Q4HxJuyePZ5iY7YiVLhTB2q2DjgIwifLcNEJR17aMHYWL5WpV50qfo_XqwEkGVZ-ff8cjNfOotYcmffK3n9osGtIm34xggsmnErJfadQxuNSxHWJBhgr8zJ8uRuhh6jTxVo-uii-avVBEAWbG27CCAAiUt5znFof8X7aOLwvsObR8HpxGhBD7enNF2ZpQ3lmNzbpz3rlnZ4M"/>
<div class="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
<span class="font-label-sm text-label-sm text-primary uppercase border border-primary px-2 py-1 rounded">Técnico</span>
</div>
</div>
<!-- Extra Decorative Item to balance grid -->
<div class="masonry-item rounded bg-surface-container flex items-center justify-center min-h-[300px] border border-outline-variant/20 relative overflow-hidden group">
<div class="absolute inset-0 opacity-10 bg-[radial-gradient(#d4af37_1px,transparent_1px)] [background-size:16px_16px]"></div>
<div class="text-center z-10 p-6">
<span class="material-symbols-outlined text-primary text-4xl mb-4" data-icon="cut">cut</span>
<h3 class="font-headline-md text-headline-md text-on-surface uppercase tracking-widest">Maestría</h3>
</div>
</div>
</div>
</section>
<!-- Call to Action -->
<section class="bg-surface-container-lowest border-t border-outline-variant/20 py-section-padding-desktop px-container-margin text-center" id="book">
<div class="max-w-3xl mx-auto">
<span class="material-symbols-outlined text-primary text-4xl mb-6 block" data-icon="event_seat">event_seat</span>
<h2 class="font-headline-lg text-headline-lg md:text-display-lg text-on-surface mb-6 uppercase tracking-tight">Experimenta la Diferencia</h2>
<p class="font-body-lg text-body-lg text-on-surface-variant mb-10">
                    Reserva tu cita hoy y descubre el estándar Black Crown.
                </p>
<a class="inline-block bg-primary-container text-on-primary-container px-12 py-4 rounded font-label-sm text-label-sm uppercase tracking-widest hover:bg-primary-fixed-dim transition-colors shadow-[0_4px_14px_0_rgba(212,175,55,0.39)]" href="#">
                    Book Your Style
                </a>
</div>
</section>
</main>
<!-- Footer -->
<footer class="bg-surface-container-lowest dark:bg-surface-container-lowest border-t border-outline-variant/20 w-full px-container-margin py-section-padding-mobile md:py-12 flex flex-col md:flex-row justify-between items-center max-w-7xl mx-auto">
<div class="font-headline-md text-headline-md text-primary dark:text-primary mb-6 md:mb-0 uppercase tracking-widest">
            BLACK CROWN
        </div>
<div class="flex flex-wrap justify-center gap-6 mb-6 md:mb-0">
<a class="font-label-sm text-label-sm text-on-surface-variant hover:text-primary transition-colors uppercase" href="#">Privacy Policy</a>
<a class="font-label-sm text-label-sm text-on-surface-variant hover:text-primary transition-colors uppercase" href="#">Terms of Service</a>
<a class="font-label-sm text-label-sm text-on-surface-variant hover:text-primary transition-colors uppercase" href="#">Contact Us</a>
<a class="font-label-sm text-label-sm text-on-surface-variant hover:text-primary transition-colors uppercase" href="#">Careers</a>
</div>
<div class="font-body-md text-body-md text-on-surface-variant text-center md:text-right">
            © 2024 Black Crown Barber. All Rights Reserved.
        </div>
</footer>
<script>
        // Simple filter interaction for UI demonstration
        const filterBtns = document.querySelectorAll('.filter-btn');
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                filterBtns.forEach(b => {
                    b.classList.remove('active');
                    b.classList.remove('text-primary');
                    b.classList.remove('border-b-2');
                    b.classList.remove('border-primary');
                    b.classList.add('text-on-surface-variant');
                });
                btn.classList.add('active');
                btn.classList.add('text-primary');
                btn.classList.add('border-b-2');
                btn.classList.add('border-primary');
                btn.classList.remove('text-on-surface-variant');
            });
        });
    </script>
</body></html>