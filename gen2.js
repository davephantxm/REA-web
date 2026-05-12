import fs from 'fs';

const projects = [
    "Rural Electrification Fund (REF)",
    "Capital Projects",
    "Nigeria Electrification Project (NEP)",
    "Distributed Access through Renewable Energy Scale-up (DARES)",
    "National Public Sector Solarization Initiative (NPSSI)",
    "Solar Power Naija (SPN)",
    "Energizing Education Programme (EEP)",
    "Energizing Economies Initiative (EEI)",
    "Energizing Agriculture Programme (EAP)",
    "Energy for All – Mass Rural Electrification",
    "Research and Innovation Hub",
    "Africa Mini Grids Programme (AMP)",
    "Derisking Sustainable Off-Grid Lighting Solutions (DSOLS)",
    "The Korean Energy Project",
    "Healthcare, Education, Agriculture, Rural Development And Transportation (e-HEART)",
    "Global Cleantech Innovation Programme (GCIP)"
];

const styles = [
    { bg: 'bg-white', text: 'text-gray-900', border: 'border-gray-100', spot: '#006438' },
    { bg: 'bg-[#006438]', text: 'text-white', border: 'border-green-800', spot: '#ffffff' },
    { bg: 'bg-gray-900', text: 'text-white', border: 'border-gray-800', spot: '#006438' }
];

const rotations = [
    { card: 'rotate-3', inner: '-rotate-3' },
    { card: '-rotate-6', inner: 'rotate-6' },
    { card: 'rotate-6', inner: '-rotate-6' },
    { card: '-rotate-3', inner: 'rotate-3' },
];

let html = `
    <!-- Sticky Projects Section -->
    <section class="max-w-7xl mx-auto px-4 md:px-8 py-16 mb-12 relative z-20">
        <div class="flex flex-col md:flex-row justify-between w-full relative">
            
            <!-- Cards Track -->
            <div class="grid gap-4 w-full md:w-3/5 relative">
`;

projects.forEach((proj, i) => {
    const style = styles[i % styles.length];
    const rot = rotations[i % rotations.length];

    html += `
                <figure class="sticky flex items-center justify-center pointer-events-none" style="top: 15vh; height: 85vh;">
                    <article class="spotlight-container relative group overflow-hidden rounded-2xl ${style.bg} shadow-2xl ${style.border} ${rot.card} max-w-sm h-72 pointer-events-auto transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl" style="width: 90%;">
                        
                        <div class="pointer-events-none absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition duration-500 z-20"
                            style="
                                background: radial-gradient(400px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), ${style.spot}, transparent 40%);
                                padding: 2px;
                                -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
                                -webkit-mask-composite: xor;
                                mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
                                mask-composite: exclude;
                            ">
                        </div>
                        
                        <div class="relative z-10 w-full h-full sm:px-8 px-6 py-8 bg-[url('https://res.cloudinary.com/dzl9yxixg/image/upload/sub-grid_hnhyvi.png')] bg-cover flex flex-col items-center justify-center text-center">
                            <div class="${rot.inner} w-full h-full flex items-center justify-center">
                                <h1 class="text-xl md:text-2xl font-medium capitalize tracking-tight ${style.text} leading-snug">
                                    ${proj}
                                </h1>
                            </div>
                        </div>
                    </article>
                </figure>
    `;
});

html += `
            </div>

            <!-- Sticky Title Track -->
            <div class="hidden md:flex sticky items-center justify-center w-full md:w-2/5 pl-8 pointer-events-none" style="top: 0; height: 100vh;">
                <h1 class="text-4xl lg:text-6xl font-medium text-left tracking-tight text-gray-900" style="leading-tight; font-family: 'SuisseInt', 'Unbounded', sans-serif; letter-spacing: -0.05em; text-shadow: 0px 4px 50px rgba(255,255,255,0.8);">
                    Current and<br/>Implemented<br/>Projects
                </h1>
            </div>
            
            <!-- Mobile Sticky Title -->
            <div class="md:hidden sticky z-30 pointer-events-none pb-8 text-center bg-white/80 mx-auto rounded-xl px-4 mt-8 w-max border border-gray-200" style="top: 6rem; backdrop-filter: blur(4px);">
                 <h1 class="text-3xl font-medium tracking-tight text-gray-900 pt-2" style="font-family: 'SuisseInt', 'Unbounded', sans-serif;">
                    Current Projects
                </h1>
            </div>
        </div>
    </section>
`;

const fileStr = fs.readFileSync('C:/Users/tolan/Downloads/reaweb/aboutus.html', 'utf-8');

// Find the start of the previous sticky section
const startFlag = '    <!-- Sticky Projects Section -->';
const endFlag = '    <script>';
const startIndex = fileStr.indexOf(startFlag);
const endIndex = fileStr.indexOf(endFlag, startIndex);

if (startIndex !== -1 && endIndex !== -1) {
    const newContent = fileStr.slice(0, startIndex) + html + '\n' + fileStr.slice(endIndex);
    fs.writeFileSync('C:/Users/tolan/Downloads/reaweb/aboutus.html', newContent);
    console.log('Successfully swapped out CSS values directly inside aboutus.html.');
} else {
    console.log('Error: Could not find strict demarcations for splicing bounds.');
}
