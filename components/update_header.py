import re

file_path = 'c:/Users/tolan/Downloads/sunday/components/header.js'
with open(file_path, 'r', encoding='utf-8') as f:
    content = f.read()

# 1. Remove Desktop Dropdown
content = re.sub(r'\s*<!-- Language Switcher Dropdown -->.*?</div>\s*</div>', '\n                    <!-- Removed Language Switcher Dropdown in favor of Google Translate -->', content, flags=re.DOTALL)

# 2. Insert Google Translate Div
target_contact_us = r'(<div class=\"hidden md:flex items-center flex-shrink-0 ml-12\">\s*<a href=\"\$\{pathToRoot\}contactus\.html\".*?Contact Us</a>\s*</div>)'
replacement_contact_us = r'\1\n                \n                <!-- Google Translate Widget -->\n                <div id=\"google_translate_element\" class=\"ml-4 mr-2 lg:mr-0 flex items-center\"></div>\n'
content = re.sub(target_contact_us, replacement_contact_us, content, flags=re.DOTALL)

# 3. Remove Mobile Accordion
content = re.sub(r'\s*<!-- Mobile Language Accordion -->.*?</div>\s*</div>', '\n            <!-- Removed Mobile Language Accordion in favor of Google Translate -->', content, flags=re.DOTALL)

# 4. Remove setupMobileAccordion
content = re.sub(r'setupMobileAccordion\(\'mobile-language-btn\', \'mobile-language-menu\', \'mobile-language-arrow\'\);.*?\n', '// Removed mobile language accordion setup\n', content)

# 5. Remove initialize language and add Google Translate Init
init_target = r'\s*// Initialize language.*?\s*const initialLanguage = localStorage\.getItem\(\'preferredLanguage\'\) \|\| \'en\';\s*setLanguage\(initialLanguage\);\s*// Set initial language on load'
init_replace = r'''
    // Initialize Google Translate Widget dynamically
    if (!document.getElementById('google-translate-script')) {
        window.googleTranslateElementInit = function() {
            new google.translate.TranslateElement({
                pageLanguage: 'en',
                includedLanguages: 'en,fr,zh-CN,de,yo,ig,ha',
                layout: google.translate.TranslateElement.InlineLayout.SIMPLE
            }, 'google_translate_element');
        };
        const gtScript = document.createElement('script');
        gtScript.id = 'google-translate-script';
        gtScript.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
        document.body.appendChild(gtScript);
    }'''
content = re.sub(init_target, init_replace, content, flags=re.DOTALL)

with open(file_path, 'w', encoding='utf-8') as f:
    f.write(content)

print('Successfully updated header.js')
