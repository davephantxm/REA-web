import re

file_path = 'c:/Users/tolan/Downloads/sunday/components/header.js'
with open(file_path, 'r', encoding='utf-8') as f:
    content = f.read()

js_logic = r'''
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
'''

# Find the end of `function loadHeader(pathToRoot = './') { ... }`
# I know it ends near `// Removed manual language switcher logic in favor of Google Translate`
target = r'// Removed manual language switcher logic in favor of Google Translate'
replacement = js_logic + '\n// Removed manual language switcher logic in favor of Google Translate'

# Because the script is supposed to be INSIDE `loadHeader()`, I must inject it BEFORE the closing brace.
# Let's see exactly what's at the end of the file. 
# `lastScrollY = scrollPosition <= 0 ? 0 : scrollPosition; } // Removed manual language switcher logic`
# So I should inject before `}`
target2 = r'lastScrollY = scrollPosition <= 0 \? 0 : scrollPosition;\s*}'
replacement2 = r'lastScrollY = scrollPosition <= 0 ? 0 : scrollPosition;\n' + js_logic + '\n}'

if re.search(target2, content):
    content = re.sub(target2, replacement2, content)
    with open(file_path, 'w', encoding='utf-8') as f:
        f.write(content)
    print('Successfully injected JS logic')
else:
    print('Failed to find injection target')
