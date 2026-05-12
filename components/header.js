function loadHeader(pathToRoot = './') {
    const header = `
    <link href="https://fonts.googleapis.com/css2?family=Fjalla+One&display=swap" rel="stylesheet">
    
    <style>
        #dropdown-arrow, #mobile-home-arrow, #mobile-language-arrow {
            transition: transform 0.3s ease-in-out;
        }
        nav a, nav button, #mobile-menu a, #mobile-menu button {
            font-family: 'Fjalla One', Arial, sans-serif !important;
            font-weight: 400;
            letter-spacing: 0.5px;
            padding: 0.5rem 0.75rem;
            border-radius: 0.375rem;
            white-space: nowrap;
            position: relative;
            transition: all 0.3s ease;
        }
        nav > div > a:hover, 
        nav button:hover, 
        #mobile-menu > a:hover, 
        .dropdown-menu a:hover {
            color: var(--primary-green) !important;
        }
        nav > div > a::after, 
        nav > div > button::after,
        .dropdown-container > button::after {
            content: '';
            position: absolute;
            bottom: 0.25rem;
            left: 0.75rem;
            right: 0.75rem;
            width: 0;
            height: 3px;
            background-color: var(--primary-green);
            border-radius: 1.5px;
            box-shadow: 0 0 8px rgba(255, 255, 255, 0.6), 0 0 16px rgba(255, 255, 255, 0.4);
            transition: all 0.5s ease;
        }
        nav > div > a:hover::after, 
        nav > div > button:hover::after,
        .dropdown-container > button:hover::after {
            width: calc(100% - 1.5rem);
        }
        /* Mobile-specific adjustments */
        @media (max-width: 767px) {
            .header-logo-img {
                height: 2.5rem !important;
                margin-right: 0 !important;
            }
            .header-nav-container {
                padding-left: 1rem !important;
                padding-right: 1rem !important;
                margin-left: 1rem !important;
                margin-right: 1rem !important;
                max-width: calc(100% - 2rem) !important;
                width: calc(100% - 2rem) !important;
                border-radius: 1rem !important;
                justify-content: space-between !important;
            }
            nav {
                padding-left: 0 !important;
                padding-right: 0 !important;
                top: 0.5rem !important;
            }
        }
        /* Tablet adjustments */
        @media (min-width: 768px) and (max-width: 1023px) {
            .header-nav-container {
                padding-left: 1rem !important;
                padding-right: 1rem !important;
                max-width: 95% !important;
            }
            nav a {
                font-size: 0.75rem !important;
                padding: 0.25rem 0.125rem !important;
            }
        }
        /* Large screen optimizations */
        @media (min-width: 1024px) {
            .header-nav-container {
                max-width: 98% !important;
            }
        }
        
        /* Scrolled header styles */
        .scrolled-header .header-nav-container {
            background: linear-gradient(135deg, #ffffff 0%, #f0fdf4 100%) !important;
            border: 1px solid rgba(0, 100, 56, 0.2) !important;
            box-shadow:
                0 8px 12px rgba(0, 0, 0, 0.1),
                0 0 24px rgba(0, 0, 0, 0.05),
                inset 3px 3px 2px 0 rgba(255, 255, 255, 0.8),
                inset -2px -2px 2px 1px rgba(0, 100, 56, 0.1),
                0 1px 0 rgba(255, 255, 255, 0.5) inset !important;
            position: relative !important;
            isolation: isolate !important;
        }

        .scrolled-header .header-nav-container::before {
            content: '';
            position: absolute;
            inset: 0;
            z-index: -1;
            border-radius: inherit;
            background: linear-gradient(135deg, #ffffff 0%, #f0fdf4 100%);
            transform: scale(1.01);
        }
        
        /* Additional refinements */
        .scrolled-header .header-nav-container::after {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            height: 1px;
            background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.7), transparent);
            z-index: 1;
        }

        /* Dropdown Styles */
        .dropdown-menu {
            background: linear-gradient(135deg, #ffffff 0%, #f0fdf4 100%);
            border: 1px solid rgba(0, 100, 56, 0.15);
            border-radius: 0.75rem;
            box-shadow: 0 10px 25px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
            z-index: 100;
            backdrop-filter: blur(12px);
        }

        /* Two-column dropdown for programmes */
        .dropdown-menu.programmes-columns {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 0.5rem; /* Adjust gap between columns */
            width: max-content; /* Adjust width based on content */
        }
        .dropdown-menu.programmes-columns a {
            white-space: nowrap; /* Prevent items from wrapping in a column */
        }

        /* Hide the native Google Translate Widget */
        #google_translate_element {
            display: none !important;
            opacity: 0;
            pointer-events: none;
            position: absolute;
            z-index: -999;
        }

        /* Hide Google Translate branding */
        .goog-te-banner-frame.skiptranslate, 
        .goog-te-banner-frame,
        .skiptranslate > iframe,
        .goog-te-gadget-icon, 
        .goog-logo-link,
        #goog-gt-tt {
            display: none !important;
            visibility: hidden !important;
        }
        
        body, html {
            top: 0px !important; 
            position: static !important;
        }

        /* Custom Dropdown Styling adjustments */
        .custom-dropdown-container button {
            color: var(--primary-green);
        }
        .custom-dropdown-container button:hover {
            color: var(--primary-green);
        }
    </style>
    <header>
        <nav class="fixed w-full z-50 top-2 flex justify-center pointer-events-none">
            <div class="rounded-2xl flex items-center justify-between px-6 lg:px-8 py-0.5 w-full max-w-none mx-auto pointer-events-auto header-nav-container" style="transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1); background: linear-gradient(135deg, #ffffff 0%, #f0fdf4 100%);">
                <!-- Logo on the left -->
                <div class="flex items-center flex-1 justify-start">
                    <a href="${pathToRoot}index.html">
                        <img src="${pathToRoot}assets/REA GREEN DAVID.png" alt="REA Logo" class="h-16 w-auto header-logo-img">
                    </a>
                </div>
                
                <!-- Main navigation items in the center -->
                <div class="hidden md:flex items-center justify-center space-x-1 lg:space-x-2">
                    
                    <!-- Home Link -->
                    <a href="${pathToRoot}index.html" style="color: var(--primary-green);" class="text-sm font-medium transition-colors duration-200" data-key="home">Home</a>

                    <!-- About Us -->
                    <div class="relative dropdown-container h-full flex items-center">
                        <button class="flex items-center text-sm font-medium transition-colors duration-200 focus:outline-none" style="color: var(--primary-green);" data-key="aboutUs">
                            About Us
                            <svg id="dropdown-arrow" class="w-4 h-4 ml-1 transform transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                            </svg>
                        </button>
                        <div class="dropdown-menu absolute top-full left-0 mt-2 w-48 py-2 opacity-0 pointer-events-none translate-y-2 transition-all duration-300 flex flex-col">
                            <a href="${pathToRoot}aboutus.html" style="color: var(--primary-green); text-align: left;" class="block px-4 py-2 text-sm hover:bg-white/10 w-full" data-key="aboutREA">About REA</a>
                            <a href="${pathToRoot}aboutus.html#visionmission" style="color: var(--primary-green); text-align: left;" class="block px-4 py-2 text-sm hover:bg-white/10 w-full" data-key="visionMission">Vision & Mission</a>
                            <a href="${pathToRoot}management.html" style="color: var(--primary-green); text-align: left;" class="block px-4 py-2 text-sm hover:bg-white/10 w-full" data-key="organogram">Organogram</a>
                            <a href="${pathToRoot}meet-the-team.html" style="color: var(--primary-green); text-align: left;" class="block px-4 py-2 text-sm hover:bg-white/10 w-full" data-key="meetTheTeam">Meet the team</a>
                            <a href="${pathToRoot}aboutus.html#programmes" style="color: var(--primary-green); text-align: left;" class="block px-4 py-2 text-sm hover:bg-white/10 w-full" data-key="servicesProgrammes">Services and Programmes</a>
                            <a href="${pathToRoot}DARES Programmes Flowchart.pdf" style="color: var(--primary-green); text-align: left;" class="block px-4 py-2 text-sm hover:bg-white/10 w-full" target="_blank" data-key="projectsProgrammesFlowchart">Projects & Programmes <br/> Process flowchart</a>
                            <a href="${pathToRoot}under-construction.html" style="color: var(--primary-green); text-align: left;" class="block px-4 py-2 text-sm hover:bg-white/10 w-full" data-key="sla">Service Level Agreement</a>
                            
                        </div>
                    </div>
                    
                    <!-- Structure Dropdown -->
                    <div class="relative dropdown-container h-full flex items-center">
                        <button class="flex items-center text-sm font-medium transition-colors duration-200 focus:outline-none" style="color: var(--primary-green);" data-key="structure">
                            Structure
                            <svg id="dropdown-arrow" class="w-4 h-4 ml-1 transform transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                            </svg>
                        </button>
                        <div class="dropdown-menu absolute top-full left-0 mt-2 w-48 py-2 opacity-0 pointer-events-none translate-y-2 transition-all duration-300 flex flex-col">
                           <a href="${pathToRoot}mdceo.html" style="color: var(--primary-green);" class="text-sm font-medium transition-colors duration-200 block" data-key="mdCeoOffice">MD/CEO's Office</a>
                           <a href="${pathToRoot}directorate.html" style="color: var(--primary-green);" class="text-sm font-medium transition-colors duration-200 block" data-key="directorates">Directorates</a>
                           <a href="${pathToRoot}department.html" style="color: var(--primary-green);" class="text-sm font-medium transition-colors duration-200 block" data-key="departments">Departments</a>
                           <a href="${pathToRoot}unit.html" style="color: var(--primary-green);" class="text-sm font-medium transition-colors duration-200 block" data-key="units">Units</a>
                           <a href="${pathToRoot}zonaloffice.html" style="color: var(--primary-green);" class="text-sm font-medium transition-colors duration-200 block" data-key="zonalOffices">Zonal offices</a>
                        </div>
                    </div>

                    <!-- Programmes Dropdown -->
                    <div class="relative dropdown-container h-full flex items-center">
                        <button class="flex items-center text-sm font-medium transition-colors duration-200 focus:outline-none" style="color: var(--primary-green);" data-key="programmes">
                            Programmes
                            <svg id="dropdown-arrow" class="w-4 h-4 ml-1 transform transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                            </svg>
                        </button>
                        <div class="dropdown-menu programmes-columns absolute top-full left-0 mt-2 py-2 opacity-0 pointer-events-none translate-y-2 transition-all duration-300">
                            <!-- Column 1 -->
                            <div class="flex flex-col">
                                <a href="https://researchinnovation.rea.gov.ng/" style="color: var(--primary-green); text-align: left;" class="block px-4 py-2 text-sm hover:bg-white/10 w-full" data-key="ref">Rural Electrification Fund (REF)</a>
                                <a href="${pathToRoot}under-construction.html" style="color: var(--primary-green); text-align: left;" class="block px-4 py-2 text-sm hover:bg-white/10 w-full" data-key="capitalProjects">Capital Projects</a>
                                <a href="https://nep.rea.gov.ng/" style="color: var(--primary-green); text-align: left;" class="block px-4 py-2 text-sm hover:bg-white/10 w-full" data-key="nep">Nigeria Electrification Programme (NEP)</a>
                                <a href="https://nep.rea.gov.ng/dares.html" style="color: var(--primary-green); text-align: left;" class="block px-4 py-2 text-sm hover:bg-white/10 w-full" data-key="dares">Distributed Access through Renewable Energy Scale-up (DARES)</a>
                                <a href="${pathToRoot}under-construction.html" style="color: var(--primary-green); text-align: left;" class="block px-4 py-2 text-sm hover:bg-white/10 w-full" data-key="eheart">e-Healthcare, Education, Agriculture, <br/> Rural Development & Transportation (e-HEART)</a>
                                <a href="${pathToRoot}eep-i.html" style="color: var(--primary-green); text-align: left;" class="block px-4 py-2 text-sm hover:bg-white/10 w-full" data-key="eep">Energizing Education Programme (EEP)</a>
                                <a href="${pathToRoot}under-construction.html" style="color: var(--primary-green); text-align: left;" class="block px-4 py-2 text-sm hover:bg-white/10 w-full" data-key="eap">Energizing Agriculture Programme (EAP)</a>
                                <a href="${pathToRoot}EEI.html" style="color: var(--primary-green); text-align: left;" class="block px-4 py-2 text-sm hover:bg-white/10 w-full" data-key="eei">Energizing Economies Initiative (EEI)</a>
                            </div>
                            <!-- Column 2 -->
                            <div class="flex flex-col">
                                <a href="${pathToRoot}under-construction.html" style="color: var(--primary-green); text-align: left;" class="block px-4 py-2 text-sm hover:bg-white/10 w-full" data-key="npssi">National Public Sector Solarization Initiative (NPSSI)</a>
                                <a href="${pathToRoot}under-construction.html" style="color: var(--primary-green); text-align: left;" class="block px-4 py-2 text-sm hover:bg-white/10 w-full" data-key="koreanEnergyProject">Korean Energy Project</a>
                                <a href="https://amp.gefundp.rea.gov.ng/" style="color: var(--primary-green); text-align: left;" class="block px-4 py-2 text-sm hover:bg-white/10 w-full" data-key="amp">Africa Mini-grid Programme (AMP)</a>
                                <a href="https://dsols.gefundp.rea.gov.ng/" style="color: var(--primary-green); text-align: left;" class="block px-4 py-2 text-sm hover:bg-white/10 w-full" data-key="dsols">Derisking Sustainable Off-grid Lighting Solutions (DSOLS)</a>
                                <a href="https://gcip.rea.gov.ng/" style="color: var(--primary-green); text-align: left;" class="block px-4 py-2 text-sm hover:bg-white/10 w-full" data-key="gcip">Global Cleantech Innovation Programme (GCIP)</a>
                                <a href="https://spn.rea.gov.ng/" style="color: var(--primary-green); text-align: left;" class="block px-4 py-2 text-sm hover:bg-white/10 w-full" data-key="spn">Solar Power Naija (SPN)</a>
                                <a href="${pathToRoot}under-construction.html" style="color: var(--primary-green); text-align: left;" class="block px-4 py-2 text-sm hover:bg-white/10 w-full" data-key="energyForAll">Energy for all-Mass Rural Electrification</a>
                                <a href="${pathToRoot}under-construction.html" style="color: var(--primary-green); text-align: left;" class="block px-4 py-2 text-sm hover:bg-white/10 w-full" data-key="researchInnovationHub">Research & Innovation Hub</a>
                                <a href="${pathToRoot}under-construction.html" style="color: var(--primary-green); text-align: left;" class="block px-4 py-2 text-sm hover:bg-white/10 w-full" data-key="reucs">Rural Electricity Users Coorporative Society (REUCS)</a>
                            </div>
                        </div>
                    </div>

                    <!-- Stakeholders Link -->
                    <a href="${pathToRoot}stakeholders.html" style="color: var(--primary-green);" class="text-sm font-medium transition-colors duration-200" data-key="stakeholders">Stakeholders</a>
                    
                    <!-- Career Link -->
                    <a href="${pathToRoot}career.html" style="color: var(--primary-green);" class="text-sm font-medium transition-colors duration-200" data-key="careers">Careers</a>
                    
                    <!-- Media Link -->
                    <div class="relative dropdown-container h-full flex items-center">
                        <button class="flex items-center text-sm font-medium transition-colors duration-200 focus:outline-none" style="color: var(--primary-green);" data-key="media">
                            Media
                            <svg id="dropdown-arrow" class="w-4 h-4 ml-1 transform transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                            </svg>
                        </button>
                        <div class="dropdown-menu absolute top-full left-0 mt-2 w-48 py-2 opacity-0 pointer-events-none translate-y-2 transition-all duration-300 flex flex-col">
                           <a href="${pathToRoot}media.html#news" style="color: var(--primary-green);" class="text-sm font-medium transition-colors duration-200 block" data-key="news">News</a>
                           <a href="${pathToRoot}media.html#policy" style="color: var(--primary-green);" class="text-sm font-medium transition-colors duration-200 block" data-key="policyDocuments">Policy Documents</a>
                           <a href="${pathToRoot}media.html#agreements" style="color: var(--primary-green);" class="text-sm font-medium transition-colors duration-200 block" data-key="agreement">Agreement</a>
                           <a href="${pathToRoot}media.html#publications" style="color: var(--primary-green);" class="text-sm font-medium transition-colors duration-200 block" data-key="publicationsReports">Publications & Reports</a>
                           <a href="${pathToRoot}media.html#press" style="color: var(--primary-green);" class="text-sm font-medium transition-colors duration-200 block" data-key="pressRelease">Press Release</a>
                           <a href="${pathToRoot}media.html#adverts" style="color: var(--primary-green);" class="text-sm font-medium transition-colors duration-200 block" data-key="advert">Advert</a>
                           <a href="${pathToRoot}media.html#gallery" style="color: var(--primary-green);" class="text-sm font-medium transition-colors duration-200 block" data-key="gallery">Gallery</a>
                           <a href="${pathToRoot}media.html#videos" style="color: var(--primary-green);" class="text-sm font-medium transition-colors duration-200 block" data-key="videos">Videos</a>
                        </div>
                    </div>
                    <!-- Removed Language Switcher Dropdown in favor of Google Translate -->
                    
                    <!-- FAQ Link -->
                    <a href="${pathToRoot}FAQ.html" style="color: var(--primary-green);" class="text-sm font-medium transition-colors duration-200" data-key="faqs">FAQs</a>
                    
                    <a href="https://www.pebec.gov.ng/reportgov-ng/" style="color: var(--primary-green);" class="text-sm font-medium transition-colors duration-200" data-key="reportGov">ReportGov</a>
                </div>
                
                <!-- Right Side Elements Grouped -->
                <div class="flex items-center justify-end flex-1">
                <!-- Contact Us on the right -->
                <div class="hidden md:flex items-center flex-shrink-0 mr-4">
                    <a href="${pathToRoot}contactus.html" style="color: var(--primary-green);" class="text-sm font-medium transition-colors duration-200 block" data-key="contactUsBtn">Contact Us</a>
                </div>
                
                <!-- Google Translate Widget -->
                <div id="google_translate_element" class="ml-4 mr-2 lg:mr-0 flex items-center"></div>
                
                <!-- Custom Language Switcher with Flags -->
                <div class="relative custom-dropdown-container h-full flex items-center mr-2 lg:mr-0">
                    <button id="custom-lang-btn" class="flex items-center text-sm font-medium transition-colors duration-200 focus:outline-none" style="color: var(--primary-green);">
                        <img id="current-lang-flag" src="${pathToRoot}assets/flags/en.png" alt="Language" class="w-5 h-auto mr-1.5 rounded-sm shadow-sm object-cover border border-black/10">
                        <span id="current-lang-text">EN</span>
                        <svg id="custom-lang-arrow" class="w-4 h-4 ml-1 transform transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                        </svg>
                    </button>
                    <div id="custom-lang-menu" class="absolute top-full right-0 mt-2 w-32 py-2 opacity-0 pointer-events-none translate-y-2 transition-all duration-300 flex flex-col bg-white border border-green-900/10 rounded-xl shadow-lg" style="background: linear-gradient(135deg, #ffffff 0%, #f0fdf4 100%); z-index: 100;">
                        <button class="custom-lang-option flex items-center px-4 py-2 hover:bg-white/40 w-full text-left text-sm font-medium" style="color: var(--primary-green);" data-lang="en" data-flag="en.png">
                            <img src="${pathToRoot}assets/flags/en.png" class="w-5 h-auto mr-2 rounded-sm shadow-sm object-cover border border-black/10"> EN
                        </button>
                        <button class="custom-lang-option flex items-center px-4 py-2 hover:bg-white/40 w-full text-left text-sm font-medium" style="color: var(--primary-green);" data-lang="fr" data-flag="fr.png">
                            <img src="${pathToRoot}assets/flags/fr.png" class="w-5 h-auto mr-2 rounded-sm shadow-sm object-cover border border-black/10"> FR
                        </button>
                        <button class="custom-lang-option flex items-center px-4 py-2 hover:bg-white/40 w-full text-left text-sm font-medium" style="color: var(--primary-green);" data-lang="es" data-flag="sp.png">
                            <img src="${pathToRoot}assets/flags/sp.png" class="w-5 h-auto mr-2 rounded-sm shadow-sm object-cover border border-black/10"> ES
                        </button>
                        <button class="custom-lang-option flex items-center px-4 py-2 hover:bg-white/40 w-full text-left text-sm font-medium" style="color: var(--primary-green);" data-lang="pt" data-flag="po.png">
                            <img src="${pathToRoot}assets/flags/po.png" class="w-5 h-auto mr-2 rounded-sm shadow-sm object-cover border border-black/10"> PT
                        </button>
                        <button class="custom-lang-option flex items-center px-4 py-2 hover:bg-white/40 w-full text-left text-sm font-medium" style="color: var(--primary-green);" data-lang="zh-CN" data-flag="zh.png">
                            <img src="${pathToRoot}assets/flags/zh.png" class="w-5 h-auto mr-2 rounded-sm shadow-sm object-cover border border-black/10"> ZH
                        </button>
                        <button class="custom-lang-option flex items-center px-4 py-2 hover:bg-white/40 w-full text-left text-sm font-medium" style="color: var(--primary-green);" data-lang="de" data-flag="de.png">
                            <img src="${pathToRoot}assets/flags/de.png" class="w-5 h-auto mr-2 rounded-sm shadow-sm object-cover border border-black/10"> DE
                        </button>
                        <button class="custom-lang-option flex items-center px-4 py-2 hover:bg-white/40 w-full text-left text-sm font-medium" style="color: var(--primary-green);" data-lang="yo" data-flag="ng.png">
                            <img src="${pathToRoot}assets/flags/ng.png" class="w-5 h-auto mr-2 rounded-sm shadow-sm object-cover border border-black/10"> YO
                        </button>
                        <button class="custom-lang-option flex items-center px-4 py-2 hover:bg-white/40 w-full text-left text-sm font-medium" style="color: var(--primary-green);" data-lang="ig" data-flag="ng.png">
                            <img src="${pathToRoot}assets/flags/ng.png" class="w-5 h-auto mr-2 rounded-sm shadow-sm object-cover border border-black/10"> IG
                        </button>
                        <button class="custom-lang-option flex items-center px-4 py-2 hover:bg-white/40 w-full text-left text-sm font-medium" style="color: var(--primary-green);" data-lang="ha" data-flag="ng.png">
                            <img src="${pathToRoot}assets/flags/ng.png" class="w-5 h-auto mr-2 rounded-sm shadow-sm object-cover border border-black/10"> HA
                        </button>
                    </div>
                </div>

                <button id="mobile-menu-btn" class="md:hidden flex-shrink-0 ml-4" style="color: var(--primary-green);" aria-label="Open menu" aria-expanded="false">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
                        </svg>
                    </button>
                </div>
            </div>
        </nav>
        <!-- Mobile Menu -->
        <div id="mobile-menu" class="fixed inset-y-0 right-0 z-50 hidden md:hidden w-3/4 max-w-xs rounded-l-3xl shadow-lg p-8 flex flex-col space-y-6 transform translate-x-full transition-transform duration-300 ease-in-out overflow-y-auto" style="background: linear-gradient(135deg, #ffffff 0%, #f0fdf4 100%); box-shadow: 0 8px 48px 0 rgba(255,255,255,0.18), 0 4px 32px 0 rgba(0,0,0,0.12);">
            <button id="close-mobile-menu" class="self-end mb-8" style="color: var(--primary-green);" aria-label="Close menu">
                    <svg class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                    </svg>
            </button>
            
            <!-- Mobile Home Link -->
            <a href="${pathToRoot}index.html" style="color: var(--primary-green);" class="text-sm font-medium transition-colors duration-200" data-key="home">Home</a>
            
            <!-- Mobile About Us Accordion -->
            <div class="w-full">
                <button id="mobile-aboutus-btn" class="flex items-center justify-between w-full text-sm font-medium transition-colors duration-200" style="color: var(--primary-green);" data-key="aboutUs">
                    About Us
                    <svg id="mobile-aboutus-arrow" class="w-4 h-4 transform transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                    </svg>
                </button>
                <div id="mobile-aboutus-menu" class="hidden flex-col space-y-4 pl-4 mt-4 border-l-2 border-white/20">
                    <a href="${pathToRoot}aboutus.html" style="color: var(--primary-green);" class="text-sm font-medium transition-colors duration-200 block" data-key="aboutREA">About REA</a>
                    <a href="${pathToRoot}aboutus.html#visionmission" style="color: var(--primary-green);" class="text-sm font-medium transition-colors duration-200 block" data-key="visionMission">Vision & Mission</a>
                    <a href="${pathToRoot}management.html" style="color: var(--primary-green);" class="text-sm font-medium transition-colors duration-200 block" data-key="organogram">Organogram</a>
                    <a href="${pathToRoot}meet-the-team.html" style="color: var(--primary-green);" class="text-sm font-medium transition-colors duration-200 block" data-key="meetTheTeam">Meet the team</a>
                    <a href="${pathToRoot}aboutus.html#programmes" style="color: var(--primary-green);" class="text-sm font-medium transition-colors duration-200 block" data-key="servicesProgrammes">Services and Programmes</a>
                    <a href="${pathToRoot}DARES Programmes Flowchart.pdf" style="color: var(--primary-green);" class="text-sm font-medium transition-colors duration-200 block" target="_blank" data-key="projectsProgrammesFlowchart">Projects & Programmes <br/> Process flowchart</a>
                    <a href="${pathToRoot}under-construction.html" style="color: var(--primary-green);" class="text-sm font-medium transition-colors duration-200 block" data-key="sla">Service Level Agreement</a>
                </div>
            </div>
                    
            <!-- Mobile Organization Accordion -->
            <div class="w-full">
                <button id="mobile-organization-btn" class="flex items-center justify-between w-full text-sm font-medium transition-colors duration-200" style="color: var(--primary-green);" data-key="structure">
                    Structure
                    <svg id="mobile-organization-arrow" class="w-4 h-4 transform transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                    </svg>
                </button>
                <div id="mobile-organization-menu" class="hidden flex-col space-y-4 pl-4 mt-4 border-l-2 border-white/20">
                    <a href="${pathToRoot}mdceo.html" style="color: var(--primary-green);" class="text-sm font-medium transition-colors duration-200 block" data-key="mdCeoOffice">MD/CEO's Office</a>
                    <a href="${pathToRoot}directorate.html" style="color: var(--primary-green);" class="text-sm font-medium transition-colors duration-200 block" data-key="directorates">Directorates</a>
                    <a href="${pathToRoot}department.html" style="color: var(--primary-green);" class="text-sm font-medium transition-colors duration-200 block" data-key="departments">Departments</a>
                    <a href="${pathToRoot}unit.html" style="color: var(--primary-green);" class="text-sm font-medium transition-colors duration-200 block" data-key="units">Units</a>
                    <a href="${pathToRoot}zonaloffice.html" style="color: var(--primary-green);" class="text-sm font-medium transition-colors duration-200 block" data-key="zonalOffices">Zonal offices</a>
                </div>
            </div>
            
            <!-- Mobile Programmes Accordion -->
            <div class="w-full">
                <button id="mobile-programmes-btn" class="flex items-center justify-between w-full text-sm font-medium transition-colors duration-200" style="color: var(--primary-green);" data-key="programmes">
                    Programmes
                    <svg id="mobile-programmes-arrow" class="w-4 h-4 transform transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                    </svg>
                </button>
                <div id="mobile-programmes-menu" class="hidden flex-col space-y-4 pl-4 mt-4 border-l-2 border-white/20">
                    <a href="https://researchinnovation.rea.gov.ng/" style="color: var(--primary-green);" class="text-sm font-medium transition-colors duration-200 block" data-key="ref">Rural Electrification Fund (REF)</a>
                    <a href="${pathToRoot}under-construction.html" style="color: var(--primary-green);" class="text-sm font-medium transition-colors duration-200 block" data-key="capitalProjects">Capital Projects</a>
                    <a href="https://nep.rea.gov.ng/" style="color: var(--primary-green);" class="text-sm font-medium transition-colors duration-200 block" data-key="nep">Nigeria Electrification Programme (NEP)</a>
                    <a href="https://nep.rea.gov.ng/dares.html" style="color: var(--primary-green);" class="text-sm font-medium transition-colors duration-200 block" data-key="dares">Distributed Access through Renewable Energy Scale-up (DARES)</a>
                    <a href="${pathToRoot}under-construction.html" style="color: var(--primary-green);" class="text-sm font-medium transition-colors duration-200 block" data-key="eheart">e-Healthcare, Education, Agriculture, <br/> Rural Development & Transportation (e-HEART)</a>
                    <a href="${pathToRoot}eep-i.html" style="color: var(--primary-green);" class="text-sm font-medium transition-colors duration-200 block" data-key="eep">Energizing Education Programme (EEP)</a>
                    <a href="${pathToRoot}under-construction.html" style="color: var(--primary-green);" class="text-sm font-medium transition-colors duration-200 block" data-key="eap">Energizing Agriculture Programme (EAP)</a>
                    <a href="${pathToRoot}EEI.html" style="color: var(--primary-green);" class="text-sm font-medium transition-colors duration-200 block" data-key="eei">Energizing Economies Initiative (EEI)</a>
                    <a href="${pathToRoot}under-construction.html" style="color: var(--primary-green);" class="text-sm font-medium transition-colors duration-200 block" data-key="npssi">National Public Sector Solarization Initiative (NPSSI)</a>
                    <a href="${pathToRoot}under-construction.html" style="color: var(--primary-green);" class="text-sm font-medium transition-colors duration-200 block" data-key="koreanEnergyProject">Korean Energy Project</a>
                    <a href="https://amp.gefundp.rea.gov.ng/" style="color: var(--primary-green);" class="text-sm font-medium transition-colors duration-200 block" data-key="amp">Africa Mini-grid Programme (AMP)</a>
                    <a href="https://dsols.gefundp.rea.gov.ng/" style="color: var(--primary-green);" class="text-sm font-medium transition-colors duration-200 block" data-key="dsols">Derisking Sustainable Off-grid Lighting Solutions (DSOLS)</a>
                    <a href="https://gcip.rea.gov.ng/" style="color: var(--primary-green);" class="text-sm font-medium transition-colors duration-200 block" data-key="gcip">Global Cleantech Innovation Programme (GCIP)</a>
                    <a href="https://spn.rea.gov.ng/" style="color: var(--primary-green);" class="text-sm font-medium transition-colors duration-200 block" data-key="spn">Solar Power Naija (SPN)</a>
                    <a href="${pathToRoot}under-construction.html" style="color: var(--primary-green);" class="text-sm font-medium transition-colors duration-200 block" data-key="energyForAll">Energy for all-Mass Rural Electrification</a>
                    <a href="${pathToRoot}under-construction.html" style="color: var(--primary-green);" class="text-sm font-medium transition-colors duration-200 block" data-key="researchInnovationHub">Research & Innovation Hub</a>
                    <a href="${pathToRoot}under-construction.html" style="color: var(--primary-green);" class="text-sm font-medium transition-colors duration-200 block" data-key="reucs">Rural Electricity Users Coorporative Society (REUCS)</a>
                </div>
            </div>

            <!-- Mobile Stakeholders Link -->
            <a href="${pathToRoot}stakeholders.html" style="color: var(--primary-green);" class="text-sm font-medium transition-colors duration-200" data-key="stakeholders">Stakeholders</a>
            
            <a href="${pathToRoot}career.html" style="color: var(--primary-green);" class="text-sm font-medium transition-colors duration-200 block" data-key="careers">Careers</a>
            
            <!-- Mobile Media Accordion -->
            <div class="w-full">
                <button id="mobile-media-btn" class="flex items-center justify-between w-full text-sm font-medium transition-colors duration-200" style="color: var(--primary-green);" data-key="media">
                    Media
                    <svg id="mobile-media-arrow" class="w-4 h-4 transform transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                    </svg>
                </button>
                <div id="mobile-media-menu" class="hidden flex-col space-y-4 pl-4 mt-4 border-l-2 border-white/20">
                    <a href="${pathToRoot}media.html#news" style="color: var(--primary-green);" class="text-sm font-medium transition-colors duration-200 block" data-key="news">News</a>
                    <a href="${pathToRoot}media.html#policy" style="color: var(--primary-green);" class="text-sm font-medium transition-colors duration-200 block" data-key="policyDocuments">Policy Documents</a>
                    <a href="${pathToRoot}media.html#agreements" style="color: var(--primary-green);" class="text-sm font-medium transition-colors duration-200 block" data-key="agreement">Agreement</a>
                    <a href="${pathToRoot}media.html#publications" style="color: var(--primary-green);" class="text-sm font-medium transition-colors duration-200 block" data-key="publicationsReports">Publications & Reports</a>
                    <a href="${pathToRoot}media.html#press" style="color: var(--primary-green);" class="text-sm font-medium transition-colors duration-200 block" data-key="pressRelease">Press Release</a>
                    <a href="${pathToRoot}media.html#adverts" style="color: var(--primary-green);" class="text-sm font-medium transition-colors duration-200 block" data-key="advert">Advert</a>
                    <a href="${pathToRoot}media.html#gallery" style="color: var(--primary-green);" class="text-sm font-medium transition-colors duration-200 block" data-key="gallery">Gallery</a>
                    <a href="${pathToRoot}media.html#videos" style="color: var(--primary-green);" class="text-sm font-medium transition-colors duration-200 block" data-key="videos">Videos</a>
                </div>
            </div>
            <!-- Removed Mobile Language Accordion in favor of Google Translate -->
            
            <!-- FAQ Link -->
            <a href="${pathToRoot}FAQ.html" style="color: var(--primary-green);" class="text-sm font-medium transition-colors duration-200" data-key="faqs">FAQs</a>

            <a href="https://www.pebec.gov.ng/reportgov-ng" style="color: var(--primary-green);" class="text-sm font-medium transition-colors duration-200" data-key="reportGov">ReportGov</a>

            <button id="mobile-contact-btn" style="color: var(--primary-green); text-align: left;" class="block px-4 py-2 text-sm hover:bg-white/10 w-full" data-key="contactUsBtn">Contact Us</button>
        </div>
        
        <!-- Contact Modal -->
        <div id="contact-modal" class="fixed inset-0 z-50 hidden bg-black bg-opacity-50 flex items-center justify-center p-4">
            <div class="bg-white rounded-2xl max-w-4xl w-full h-5/6 p-4 relative">
                <button id="close-modal" class="absolute top-4 right-4 z-10 bg-white rounded-full p-2 text-gray-500 hover:text-gray-700 shadow-lg">
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
                <h2 class="text-2xl font-bold text-gray-800 mb-4" data-key="contactUsModalTitle">Contact Us</h2>
                <!-- Contact Us content will go here. You need to embed the actual contact form/info. -->
                <iframe src="${pathToRoot}contactus.html" class="w-full h-[calc(100%-4rem)] border-0 rounded-b-2xl"></iframe>
            </div>
        </div>
    </header>
    `;
    document.getElementById('header').innerHTML = header;

    // Mobile menu toggle logic
    const menuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const closeBtn = document.getElementById('close-mobile-menu');

    // Contact modal logic
    const contactBtn = document.getElementById('contact-btn'); // For desktop (if you add it)
    const mobileContactBtn = document.getElementById('mobile-contact-btn'); // For mobile
    const contactModal = document.getElementById('contact-modal');
    const closeModalBtn = document.getElementById('close-modal');

    // Open contact modal
    function openContactModal() {
        contactModal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    }

    // Close contact modal
    function closeContactModal() {
        contactModal.classList.add('hidden');
        document.body.style.overflow = 'auto';
    }

    // Note: The original header code snippet did not have a desktop #contact-btn,
    // only a direct link to contactus.html. If you want the modal for desktop,
    // you'll need to update your desktop 'Contact Us' to be a button with id="contact-btn".
    if (contactBtn) {
        contactBtn.addEventListener('click', openContactModal);
    }

    if (mobileContactBtn) {
        mobileContactBtn.addEventListener('click', openContactModal);
    }

    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', closeContactModal);
    }

    if (contactModal) {
        contactModal.addEventListener('click', function (e) {
            if (e.target === contactModal) {
                closeContactModal();
            }
        });
    }

    // Close modal with Escape key
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && !contactModal.classList.contains('hidden')) {
            closeContactModal();
        }
    });

    if (menuBtn && mobileMenu) {
        menuBtn.addEventListener('click', function (e) {
            e.stopPropagation();
            mobileMenu.classList.remove('hidden', 'translate-x-full');
            mobileMenu.classList.add('translate-x-0');
            menuBtn.setAttribute('aria-expanded', 'true');
        });
    }
    if (closeBtn && mobileMenu) {
        closeBtn.addEventListener('click', function () {
            mobileMenu.classList.remove('translate-x-0');
            mobileMenu.classList.add('translate-x-full');
            menuBtn.setAttribute('aria-expanded', 'false');
        });
    }
    // Close menu on link click
    mobileMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', function () {
            mobileMenu.classList.remove('translate-x-0');
            mobileMenu.classList.add('translate-x-full');
            menuBtn.setAttribute('aria-expanded', 'false');
        });
    });

    // Helper function for mobile accordions
    function setupMobileAccordion(buttonId, menuId, arrowId) {
        const button = document.getElementById(buttonId);
        const menu = document.getElementById(menuId);
        const arrow = document.getElementById(arrowId);

        if (button && menu && arrow) {
            button.addEventListener('click', function (e) {
                e.stopPropagation(); // Prevent closing mobile menu
                menu.classList.toggle('hidden');
                menu.classList.toggle('flex');

                if (menu.classList.contains('flex')) {
                    arrow.style.transform = 'rotate(180deg)';
                } else {
                    arrow.style.transform = 'rotate(0deg)';
                }
            });
            // Prevent mobile menu from closing when clicking inside the accordion content
            menu.addEventListener('click', function(e) {
                e.stopPropagation();
            });
        }
    }

    // Setup mobile accordions
    setupMobileAccordion('mobile-aboutus-btn', 'mobile-aboutus-menu', 'mobile-aboutus-arrow');
    setupMobileAccordion('mobile-organization-btn', 'mobile-organization-menu', 'mobile-organization-arrow');
    setupMobileAccordion('mobile-programmes-btn', 'mobile-programmes-menu', 'mobile-programmes-arrow');
    setupMobileAccordion('mobile-media-btn', 'mobile-media-menu', 'mobile-media-arrow');
    // Removed Language accordion setup

    // Dropdown hover logic for desktop
    const dropdownContainers = document.querySelectorAll('.dropdown-container');
    dropdownContainers.forEach(container => {
        const button = container.querySelector('button');
        const menu = container.querySelector('.dropdown-menu');
        const svg = container.querySelector('svg');

        let timeout;

        container.addEventListener('mouseenter', () => {
            clearTimeout(timeout);
            menu.classList.remove('opacity-0', 'pointer-events-none', 'translate-y-2');
            menu.classList.add('opacity-100', 'translate-y-0');
            if (svg) svg.style.transform = 'rotate(180deg)';
        });

        container.addEventListener('mouseleave', () => {
            timeout = setTimeout(() => {
                menu.classList.add('opacity-0', 'pointer-events-none', 'translate-y-2');
                menu.classList.remove('opacity-100', 'translate-y-0');
                if (svg) svg.style.transform = 'rotate(0deg)';
            }, 200);
        });
    });

    // Add scroll event listener for border effect
    window.addEventListener('scroll', handleScroll);
    // Call once to set initial state
    handleScroll();
    // Initialize Google Translate Widget dynamically
    if (!document.getElementById('google-translate-script')) {
        window.googleTranslateElementInit = function() {
            new google.translate.TranslateElement({
                pageLanguage: 'en',
                includedLanguages: 'en,fr,es,pt,zh-CN,de,yo,ig,ha',
                
            }, 'google_translate_element');
        };
        const gtScript = document.createElement('script');
        gtScript.id = 'google-translate-script';
        gtScript.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
        document.body.appendChild(gtScript);
    }


    // --- Custom Language Switcher Logic ---
    const customLangContainer = document.querySelector('.custom-dropdown-container');
    const customLangBtn = document.getElementById('custom-lang-btn');
    const customLangMenu = document.getElementById('custom-lang-menu');
    const currentLangFlag = document.getElementById('current-lang-flag');
    const currentLangText = document.getElementById('current-lang-text');
    const customLangArrow = document.getElementById('custom-lang-arrow');
    let langTimeout;

    if (customLangContainer && customLangMenu) {
        customLangContainer.addEventListener('mouseenter', () => {
            clearTimeout(langTimeout);
            customLangMenu.classList.remove('opacity-0', 'pointer-events-none', 'translate-y-2');
            customLangMenu.classList.add('opacity-100', 'translate-y-0');
            if (customLangArrow) customLangArrow.style.transform = 'rotate(180deg)';
        });

        customLangContainer.addEventListener('mouseleave', () => {
            langTimeout = setTimeout(() => {
                customLangMenu.classList.add('opacity-0', 'pointer-events-none', 'translate-y-2');
                customLangMenu.classList.remove('opacity-100', 'translate-y-0');
                if (customLangArrow) customLangArrow.style.transform = 'rotate(0deg)';
            }, 200);
        });

        // Handle language option click
        const langOptions = document.querySelectorAll('.custom-lang-option');
        langOptions.forEach(option => {
            option.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation(); // Prevent anything else from catching this
                
                const langCode = option.getAttribute('data-lang');
                const flagFile = option.getAttribute('data-flag');
                const langName = option.textContent.trim();

                // 1. Update UI immediately
                if (currentLangFlag) currentLangFlag.src = `${pathToRoot}assets/flags/${flagFile}`;
                if (currentLangText) currentLangText.textContent = langName;

                // 2. Trigger Google Translate
                const googleSelect = document.querySelector('select.goog-te-combo');
                if (googleSelect) {
                    googleSelect.value = langCode;
                    // Google translate listens to the change event, but it needs to bubble and be composed
                    googleSelect.dispatchEvent(new Event('change', { bubbles: true, cancelable: true }));
                } else {
                    console.error("Google translate select not found");
                }

                // Close menu
                customLangMenu.classList.add('opacity-0', 'pointer-events-none', 'translate-y-2');
                customLangMenu.classList.remove('opacity-100', 'translate-y-0');
                if (customLangArrow) customLangArrow.style.transform = 'rotate(0deg)';
            });
        });

        // Set initial state from cookie
        setTimeout(() => {
            const match = document.cookie.match(/googtrans=\/en\/([a-zA-Z-]+)/);
            let activeLang = 'en';
            if (match && match[1]) {
                activeLang = match[1];
            } else {
                // Also check without /en/ prefix in some cases
                const match2 = document.cookie.match(/googtrans=([a-zA-Z-]+)/);
                if (match2 && match2[1]) {
                    activeLang = match2[1].replace('/en/', '');
                }
            }
            
            if (activeLang && activeLang !== 'en') {
                const activeOption = document.querySelector(`.custom-lang-option[data-lang="${activeLang}"]`);
                if (activeOption) {
                    if (currentLangFlag) currentLangFlag.src = `${pathToRoot}assets/flags/${activeOption.getAttribute('data-flag')}`;
                    if (currentLangText) currentLangText.textContent = activeOption.textContent.trim();
                }
            }
        }, 1000); // Small delay to let Google Translate initialize and read cookies
    }
}

let lastScrollY = 0;
function handleScroll() {
    const header = document.querySelector('#header nav');
    // Using `document.body.firstElementChild` as a generic way to check for content below header
    // You might want to replace `section` with a more specific selector if you have one.
    const heroSection = document.querySelector('section'); 

    if (!header) return;

    // Apply native transition to navbar for smooth hiding/showing
    if (!header.style.transition) {
        header.style.transition = 'transform 0.4s cubic-bezier(0.25, 1, 0.5, 1)';
    }

    const scrollPosition = window.scrollY;

    // Scrolled styling trigger (when past a certain point, e.g., 50px)
    if (scrollPosition > 50) {
        header.classList.add('scrolled-header');
    } else {
        header.classList.remove('scrolled-header');
    }

    // Hide/Show logic based on direction (only if scrolling beyond a certain threshold)
    if (scrollPosition > lastScrollY && scrollPosition > 100) {
        // Scrolling DOWN -> Hide Nav
        header.style.transform = 'translateY(-120%)';
    } else {
        // Scrolling UP -> Show Nav
        header.style.transform = 'translateY(0)';
    }

    lastScrollY = scrollPosition <= 0 ? 0 : scrollPosition;
}

// Removed manual language switcher logic in favor of Google Translate
