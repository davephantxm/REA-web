import fs from 'fs';

let content = fs.readFileSync('C:/Users/tolan/Downloads/reaweb/aboutus.html', 'utf-8');

// 1. Fix transparent green cards. (bg-[#006438] is Tailwind v3 specific)
// We will replace `bg-[#006438]` with nothing and inject the color into the style tag.
content = content.replace(/bg-\[#006438\]/g, 'bg-transparent primary-green-bg'); 

// 2. Make cards larger
content = content.replace(/max-w-sm h-72/g, ''); 
content = content.replace(/style="width: 90%;"/g, 'style="width: 100%; max-width: 550px; height: 380px;"');

// 3. Make the text larger and bolder
content = content.replace(/text-xl md:text-2xl font-medium/g, 'text-2xl md:text-3xl lg:text-4xl font-bold');

// We also need to add the `.primary-green-bg` class logic or just inject it inline. 
// Since we have an inline style on the article:
content = content.replace(/primary-green-bg(.*?)style="/g, '$1style="background-color: #006438; ');

fs.writeFileSync('C:/Users/tolan/Downloads/reaweb/aboutus.html', content);
console.log('Successfully scaled up cards, thickened typography, and fixed JIT transparent bug for primary green backgrounds.');
