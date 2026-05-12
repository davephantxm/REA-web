import re

file_path = 'c:/Users/tolan/Downloads/sunday/components/header.js'
with open(file_path, 'r', encoding='utf-8') as f:
    content = f.read()

# 1. Extract the JS logic that was injected
js_logic_pattern = r'(\s*// --- Custom Language Switcher Logic ---[\s\S]*?)(?=\n}\s*// Removed manual language switcher logic)'
match = re.search(js_logic_pattern, content)
if match:
    js_logic = match.group(1)
    
    # 2. Remove it from its current wrong place (at the end of handleScroll)
    content = content.replace(js_logic, '')
    
    # 3. Inject it at the correct place (before the closing brace of loadHeader)
    # Looking at lines 625-627:
    #         document.body.appendChild(gtScript);
    #     }
    # }
    target_pattern = r'(        document\.body\.appendChild\(gtScript\);\s*\}\s*)(\})'
    content = re.sub(target_pattern, r'\1' + js_logic + r'\2', content)

    with open(file_path, 'w', encoding='utf-8') as f:
        f.write(content)
    print("Fixed script injection placement!")
else:
    print("Could not find injected logic to fix.")
