function loadStickyFooter(pathToRoot = './') {
    const stickyFooter = `
    <link href="https://fonts.googleapis.com/css2?family=Fjalla+One&family=Unbounded:wght@900&display=swap" rel="stylesheet">
    <style>
        .sticky-footer-container {
            position: relative;
            height: 800px;
            width: 100%;
            clip-path: polygon(0% 0, 100% 0%, 100% 100%, 0 100%);
        }

        .sticky-footer-fixed {
            position: fixed;
            bottom: 0;
            left: 0;
            right: 0;
            height: 800px;
            width: 100%;
            background: linear-gradient(135deg, #ffffff 0%, #f0fdf4 100%);
            z-index: 40;
        }

        .sticky-footer-inner {
            position: sticky;
            top: calc(100vh - 800px);
            height: 100%;
            overflow-y: auto;
            scroll-behavior: smooth;
        }

        .sticky-footer-content {
            position: relative;
            display: flex;
            flex-direction: column;
            justify-content: flex-start;
            height: 100%;
            gap: 0;
            border-top: 2px solid rgba(0, 100, 56, 0.2);
            padding: 2rem 1rem;
            color: #000;
            font-family: 'Fjalla One', Arial, sans-serif;
        }

        @media (min-width: 768px) {
            .sticky-footer-content {
                padding: 2rem 3rem;
            }
        }

        .sticky-footer-background-blur {
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            pointer-events: none;
            z-index: 0;
            opacity: 1;
        }

        .sticky-footer-gradient-blob {
            position: absolute;
            border-radius: 9999px;
            filter: blur(2px);
            opacity: 1;
            border: 1px solid rgba(0, 100, 56, 0.12);
            box-shadow: 0 10px 40px 0 rgba(0, 100, 56, 0.06);
            transform: rotate(25deg);
            transform-origin: left top;
        }

        .sticky-footer-blob-1 {
            width: 950px;
            height: 240px;
            background: linear-gradient(135deg, rgba(0, 100, 56, 0.14), transparent 80%);
            top: -110px;
            left: -260px;
            border-radius: 9999px;
        }

        .sticky-footer-blob-1::after {
            content: '';
            position: absolute;
            inset: 0;
            border-radius: 9999px;
            background: radial-gradient(circle at 40% 40%, rgba(0, 100, 56, 0.16), transparent 65%);
        }

        /* ── NEW: Two-column wrapper ── */
        .sticky-footer-sections {
            display: grid;
            grid-template-columns: 1fr;
            gap: 2rem;
            margin-top: 1rem;
            position: relative;
            z-index: 10;
            align-items: start;
        }

        @media (min-width: 768px) {
            .sticky-footer-sections {
                /* Left column ~30%, right columns fill the rest */
                grid-template-columns: minmax(220px, 30%) 1fr;
                gap: 3rem;
            }
        }

        /* ── Left column: logo + description + socials ── */
        .sticky-footer-left {
            animation: fadeInUp 0.8s ease-out 0.1s forwards;
            opacity: 0;
        }

        /* ── Right column: 3 link columns in a sub-grid ── */
        .sticky-footer-right {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
            gap: 2rem;
        }

        @media (min-width: 768px) {
            .sticky-footer-right {
                grid-template-columns: repeat(3, 1fr);
            }
        }

        .sticky-footer-section {
            animation: fadeInUp 0.8s ease-out forwards;
            opacity: 0;
        }

        .sticky-footer-section:nth-child(1) {
            animation-delay: 0.2s;
        }

        .sticky-footer-section:nth-child(2) {
            animation-delay: 0.3s;
        }

        .sticky-footer-section:nth-child(3) {
            animation-delay: 0.4s;
        }

        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(8px) blur(4px);
            }
            to {
                opacity: 1;
                transform: translateY(0) blur(0);
            }
        }

        @media (prefers-reduced-motion: reduce) {
            .sticky-footer-left,
            .sticky-footer-section {
                animation: none;
                opacity: 1;
            }
        }

        .sticky-footer-logo {
            margin-bottom: 2rem;
            transition: transform 0.3s ease;
        }

        .sticky-footer-logo:hover {
            transform: scale(1.05);
        }

        .sticky-footer-logo img {
            height: 3rem;
            width: auto;
            object-fit: contain;
        }

        .sticky-footer-section-title {
            font-size: 1.25rem;
            font-weight: 600;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            color: rgba(0, 100, 56, 1);
            margin-bottom: 1.5rem;
        }

        .sticky-footer-section-description {
            font-size: 1rem;
            line-height: 1.8;
            color: #333;
            margin-top: 2rem;
            margin-bottom: 1.5rem;
        }

        .sticky-footer-link-list {
            list-style: none;
            padding: 0;
            margin: 0;
            space-y: 0.5rem;
        }

        .sticky-footer-link-list li {
            margin-bottom: 0.5rem;
        }

        .sticky-footer-link {
            display: inline-flex;
            align-items: center;
            color: #333;
            text-decoration: none;
            font-size: 1rem;
            transition: all 0.3s ease;
            padding: 0.25rem 0;
        }

        .sticky-footer-link:hover {
            color: rgba(0, 100, 56, 1);
            text-shadow: 0 0 8px rgba(0, 100, 56, 0.3);
            padding-left: 0.5rem;
        }

        .sticky-footer-link svg {
            width: 1rem;
            height: 1rem;
            margin-right: 0.5rem;
        }

        .sticky-footer-socials {
            display: flex;
            gap: 0.5rem;
            margin-top: 1rem;
        }

        .sticky-footer-social-btn {
            width: 2rem;
            height: 2rem;
            border: 1px solid rgba(0, 100, 56, 0.3);
            background: white;
            border-radius: 0.375rem;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            transition: all 0.3s ease;
            color: rgba(0, 100, 56, 1);
        }

        .sticky-footer-social-btn:hover {
            background: rgba(0, 100, 56, 1);
            color: white;
            border-color: rgba(0, 100, 56, 1);
            transform: translateY(-2px);
        }

        .sticky-footer-social-btn svg {
            width: 1rem;
            height: 1rem;
        }

        /* ── Bottom bar ── */
        .sticky-footer-bottom {
            border-top: 1px solid rgba(0, 100, 56, 0.2);
            padding-top: 1rem;
            text-align: center;
            font-size: 0.875rem;
            color: #333;
            position: relative;
            z-index: 10;
            margin-top: 1.5rem;
        }

        @media (min-width: 768px) {
            .sticky-footer-bottom {
                display: flex;
                justify-content: space-between;
                align-items: center;
                text-align: left;
            }
        }

        .sticky-footer-copyright {
            margin-bottom: 0.5rem;
        }

        @media (min-width: 768px) {
            .sticky-footer-copyright {
                margin-bottom: 0;
            }
        }

        /* ── Large REA watermark (cinematic style) ── */
        .sticky-footer-wordmark {
            font-family: 'SuisseIntl', 'Unbounded', sans-serif;
            font-size: 26vw;
            line-height: 0.75;
            font-weight: 900;
            letter-spacing: -0.05em;
            white-space: nowrap;
            text-align: center;

            /* Gradient fade: visible at top, dissolves to nothing at 60% */
            color: transparent;
            -webkit-text-stroke: none;
            background: linear-gradient(
                180deg,
                rgba(0, 100, 56, 0.18) 0%,
                transparent 60%
            );
            -webkit-background-clip: text;
            background-clip: text;

            user-select: none;
            pointer-events: none;
            position: relative;
            z-index: 0;
            overflow: hidden;

            /* Parallax entrance */
            opacity: 0;
            transform: translateY(6vh) scale(0.95);
            transition: opacity 1s ease, transform 1s ease;
        }

        .sticky-footer-wordmark.is-visible {
            opacity: 1;
            transform: translateY(0) scale(1);
        }

        .sticky-footer-inner::-webkit-scrollbar {
            width: 6px;
        }

        .sticky-footer-inner::-webkit-scrollbar-track {
            background: rgba(0, 100, 56, 0.05);
        }

        .sticky-footer-inner::-webkit-scrollbar-thumb {
            background: rgba(0, 100, 56, 0.3);
            border-radius: 3px;
        }

        .sticky-footer-inner::-webkit-scrollbar-thumb:hover {
            background: rgba(0, 100, 56, 0.5);
        }
    </style>

    <div class="sticky-footer-container">
        <div class="sticky-footer-fixed">
            <div class="sticky-footer-inner">
                <div class="sticky-footer-content">
                    <div class="sticky-footer-background-blur">
                        <div class="sticky-footer-gradient-blob sticky-footer-blob-1"></div>
                    </div>

                    <div class="sticky-footer-sections mr-12">

                        <!-- LEFT: Logo, description, socials -->
                        <div class="sticky-footer-left">
                            <div class="sticky-footer-logo">
                                <img src="${pathToRoot}assets/REA GREEN DAVID.png" alt="REA Logo">
                            </div>
                            <p class="sticky-footer-section-description">
                                Rural Electrification Agency (REA) is committed to delivering reliable, affordable, and sustainable electricity to rural communities in Nigeria.
                            </p>
                            
                            <div class="sticky-footer-section mb-4">
                                <h3 class="sticky-footer-section-title">Contact Us</h3>
                                <ul class="sticky-footer-link-list">
                                    <li><a href="mailto:info@rea.gov.ng" class="sticky-footer-link">info@rea.gov.ng</a></li>
                                    <li><a href="tel:+2348112494040" class="sticky-footer-link">+2348112494040</a></li>
                                    <li><a href="tel:+2348107829134" class="sticky-footer-link">+2348107829134</a></li>
                                    <li><a href="tel:+23480020202020" class="sticky-footer-link">+23480020202020</a></li>
                                </ul>
                            </div>
                            
                            <div class="sticky-footer-socials mb-4">
                                <a href="https://www.linkedin.com/company/rural-electrification-agency-of-nigeria/" class="sticky-footer-social-btn" title="LinkedIn">
                                    <svg fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                                    </svg>
                                </a>
                                <a href="https://x.com/TheREANigeria" class="sticky-footer-social-btn" title="Twitter">
                                    <svg fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                                    </svg>
                                </a>
                                <a href="https://www.instagram.com/realreanigeria/" class="sticky-footer-social-btn" title="Instagram">
                                    <svg fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                                    </svg>
                                </a>
                                <a href="https://web.facebook.com/REANigeria/" class="sticky-footer-social-btn" title="Facebook">
                                    <svg fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/>
                                    </svg>
                                </a>
                            </div>
                            
                            <div class="sticky-footer-section">
                                <a href="https://maps.app.goo.gl/YF9TJsFsb5NBBj6t7" class="sticky-footer-link">22 Freetown Street, Wuse II Abuja, Nigeria </a>
                            </div>
                        </div>

                        <!-- RIGHT: 3 link columns -->
                        <div class="sticky-footer-right">
                            <!-- REA Programmes -->
                            <div class="sticky-footer-section">
                                <h3 class="sticky-footer-section-title">REA Programmes</h3>
                                <ul class="sticky-footer-link-list">
                                    <li><a href="https://nep.rea.gov.ng/" class="sticky-footer-link">Visit NEP</a></li>
                                    <li><a href="https://researchinnovation.rea.gov.ng/" class="sticky-footer-link">Visit REF</a></li>
                                    <li><a href="https://dsols.gefundp.rea.gov.ng/" class="sticky-footer-link">Visit DSOL</a></li>
                                    <li><a href="https://energizingagricultureprogramme.org/" class="sticky-footer-link">Visit EAP</a></li>
                                    <li><a href="https://amp.gefundp.rea.gov.ng/" class="sticky-footer-link">Visit AMP</a></li>
                                    <li><a href="https://gcip.rea.gov.ng/" class="sticky-footer-link">Visit GCIP</a></li>
                                    <li><a href="https://rea.gov.ng/eep-i.html" class="sticky-footer-link">Visit EEP</a></li>
                                    <li><a href="https://rea.gov.ng/EEI.html" class="sticky-footer-link">Visit EEI</a></li>
                                    <li><a href="https://spn.rea.gov.ng/" class="sticky-footer-link">Visit SPN</a></li>
                                </ul>
                            </div>

                            <!-- Company Links -->
                            <div class="sticky-footer-section">
                                <h3 class="sticky-footer-section-title">Agency</h3>
                                <ul class="sticky-footer-link-list">
                                    <li><a href="./aboutus.html" class="sticky-footer-link">About Us</a></li>
                                    <li><a href="./meet-the-team.html" class="sticky-footer-link">Leadership</a></li>
                                    <li><a href="./career.html" class="sticky-footer-link">Careers</a></li>
                                    <li><a href="./news.html" class="sticky-footer-link">News & Updates</a></li>
                                    <li><a href="./media.html" class="sticky-footer-link">Media</a></li>
                                    <li><a href="./management.html" class="sticky-footer-link">Management</a></li>
                                    <li><a href="./unit.html" class="sticky-footer-link">Units</a></li>
                                    <li><a href="./department.html" class="sticky-footer-link">Departments</a></li>
                                    <li><a href="./directorate.html" class="sticky-footer-link">Directorates</a></li>
                                    <li><a href="./contactus.html" class="sticky-footer-link">Contact Us</a></li>
                                </ul>
                            </div>

                            <!-- Resources -->
                            <div class="sticky-footer-section">
                                <h3 class="sticky-footer-section-title">Resources</h3>
                                <ul class="sticky-footer-link-list">
                                    <li><a href="./stakeholders.html" class="sticky-footer-link">Stakeholders</a></li>
                                    <li><a href="./2025impactsnapshot.html" class="sticky-footer-link">2025 Impact Snapshot</a></li>
                                    <li><a href="./FAQ.html" class="sticky-footer-link">FAQs</a></li>
                                </ul>
                            </div>
                        </div>

                    </div>

                    <!-- Bottom bar -->
                    <div class="sticky-footer-bottom">
                        <p class="sticky-footer-copyright">&copy; 2026 Rural Electrification Agency. All rights reserved.</p>
                    </div>

                    <!-- Large REA wordmark -->
                    <div class="sticky-footer-wordmark">REA</div>

                </div>
            </div>
        </div>
    </div>
    `;

    document.getElementById('sticky-footer').innerHTML = stickyFooter;

    // Trigger cinematic entrance for the watermark when it scrolls into view
    const wordmark = document.querySelector('.sticky-footer-wordmark');
    if (wordmark) {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        wordmark.classList.add('is-visible');
                    }
                });
            },
            { threshold: 0.1 }
        );
        observer.observe(wordmark);
    }
}