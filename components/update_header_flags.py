import re

file_path = 'c:/Users/tolan/Downloads/sunday/components/header.js'
with open(file_path, 'r', encoding='utf-8') as f:
    content = f.read()

# 1. Update CSS block
css_target = r'/\* Custom Google Translate Styling \*/.*?(?=</style>)'
css_replacement = r'''/* Hide the native Google Translate Widget */
        #google_translate_element {
            display: none !important;
            opacity: 0;
            pointer-events: none;
            position: absolute;
            z-index: -999;
        }

        /* Hide Google Translate branding */
        .goog-te-banner-frame.skiptranslate, 
        .goog-te-gadget-icon, 
        .goog-logo-link,
        #goog-gt-tt {
            display: none !important;
        }
        
        body {
            top: 0px !important; 
        }

        /* Custom Dropdown Styling adjustments */
        .custom-dropdown-container button {
            color: var(--primary-green);
        }
        .custom-dropdown-container button:hover {
            color: var(--primary-green);
        }
    '''
content = re.sub(css_target, css_replacement, content, flags=re.DOTALL)

# 2. Inject Custom HTML Dropdown
html_target = r'(<!-- Google Translate Widget -->\s*<div id="google_translate_element" class="ml-4 mr-2 lg:mr-0 flex items-center"></div>)'
html_replacement = r'''\1
                
                <!-- Custom Language Switcher with Flags -->
                <div class="relative custom-dropdown-container h-full flex items-center ml-4 mr-2 lg:mr-0">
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
                </div>'''
content = re.sub(html_target, html_replacement, content)

# 3. Update Init Script
init_target = r'includedLanguages:\s*\'en,fr,zh-CN,de,yo,ig,ha\','
init_replacement = r"includedLanguages: 'en,fr,es,pt,zh-CN,de,yo,ig,ha',"
content = re.sub(init_target, init_replacement, content)

# 4. Inject JS logic for the custom dropdown at the end of the file
js_logic = r'''

    // --- Custom Language Switcher Logic ---
    const customLangContainer = document.querySelector('.custom-dropdown-container');
    const customLangBtn = document.getElementById('custom-lang-btn');
    const customLangMenu = document.getElementById('custom-lang-menu');
    const currentLangFlag = document.getElementById('current-lang-flag');
    const currentLangText = document.getElementById('current-lang-text');
    const customLangArrow = document.getElementById('custom-lang-arrow');
    let langTimeout;

    if (customLangContainer) {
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
                const langCode = option.getAttribute('data-lang');
                const flagFile = option.getAttribute('data-flag');
                const langName = option.textContent.trim();

                // 1. Update UI immediately
                currentLangFlag.src = `${pathToRoot}assets/flags/${flagFile}`;
                currentLangText.textContent = langName;

                // 2. Trigger Google Translate
                const googleSelect = document.querySelector('select.goog-te-combo');
                if (googleSelect) {
                    googleSelect.value = langCode;
                    googleSelect.dispatchEvent(new Event('change'));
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
                    currentLangFlag.src = `${pathToRoot}assets/flags/${activeOption.getAttribute('data-flag')}`;
                    currentLangText.textContent = activeOption.textContent.trim();
                }
            }
        }, 1000); // Small delay to let Google Translate initialize and read cookies
    }
}'''

# Replace the closing brace of loadHeader to inject the logic
content = re.sub(r'}\s*$', js_logic, content)

with open(file_path, 'w', encoding='utf-8') as f:
    f.write(content)

print('Successfully applied custom flag UI logic')
