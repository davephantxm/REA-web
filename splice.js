import fs from 'fs';

const about = fs.readFileSync('C:/Users/tolan/Downloads/reaweb/aboutus.html', 'utf-8');
const cards = fs.readFileSync('C:/Users/tolan/Downloads/reaweb/projectcards.html', 'utf-8');

// The exact string we want to search for to inject the HTML after
const targetStr = `
    </section>

`;

const splitIndex = about.indexOf('</section>') + 10;
const head = about.slice(0, splitIndex);
const tail = about.slice(splitIndex);

const newHTML = head + '\n' + cards + tail;

fs.writeFileSync('C:/Users/tolan/Downloads/reaweb/aboutus.html', newHTML);
console.log('Successfully injected project cards HTML.');
