import re

file_path = 'c:/Users/tolan/Downloads/sunday/components/header.js'
with open(file_path, 'r', encoding='utf-8') as f:
    content = f.read()

# 1. Update CSS block
css_target = r'/\* Custom Google Translate Styling \*/.*?(?=</style>)'
css_replacement = r'''/* Custom Google Translate Styling */
        #google_translate_element {
            display: flex;
            align-items: center;
        }

        .goog-te-combo {
            font-family: 'Fjalla One', Arial, sans-serif !important;
            font-size: 0.875rem !important;
            font-weight: 400 !important;
            color: var(--primary-green, #006438) !important;
            background-color: transparent !important;
            border: none !important;
            padding: 0.5rem 1.5rem 0.5rem 0.5rem !important;
            border-radius: 0.375rem !important;
            cursor: pointer !important;
            outline: none !important;
            -webkit-appearance: none !important;
            -moz-appearance: none !important;
            appearance: none !important;
            background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23006438' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e") !important;
            background-repeat: no-repeat !important;
            background-position: right 0.25rem center !important;
            background-size: 1rem !important;
            transition: all 0.3s ease !important;
            height: auto !important;
            margin: 0 !important;
        }

        .goog-te-combo:hover {
            color: var(--primary-green, #006438) !important;
            background-color: rgba(0, 100, 56, 0.05) !important;
        }

        /* Hide Google Translate branding */
        .goog-te-banner-frame.skiptranslate, 
        .goog-te-gadget-icon, 
        .goog-logo-link {
            display: none !important;
        }
        
        .goog-te-gadget {
            color: transparent !important;
            font-size: 0 !important;
            background-color: transparent !important;
            border: none !important;
            padding: 0 !important;
            margin: 0 !important;
            display: flex !important;
            align-items: center !important;
        }
        
        .goog-te-gadget span {
            display: none !important;
        }
        
        body {
            top: 0px !important; 
        }
        
        #goog-gt-tt {
            display: none !important;
        }

    '''
content = re.sub(css_target, css_replacement, content, flags=re.DOTALL)

# 2. Update JS initialization (remove layout)
js_target = r'layout:\s*google\.translate\.TranslateElement\.InlineLayout\.SIMPLE'
content = re.sub(js_target, '', content)

with open(file_path, 'w', encoding='utf-8') as f:
    f.write(content)

print('Successfully updated header.js styles')
