$f = "c:\Users\tolan\Downloads\reaweb\aboutus.html"
$c = Get-Content $f -Raw

# Card 1: REF - white bg, rotate-3/-rotate-3
$c = $c -replace '(?s)<div class="-rotate-3 w-full h-full flex items-center justify-center">\s*<h1\s*class="text-2xl md:text-3xl lg:text-4xl font-bold capitalize tracking-tight text-gray-900 leading-snug">\s*Rural Electrification Fund \(REF\)</h1>\s*</div>', '<div class="-rotate-3 w-full h-full flex flex-col items-center justify-center gap-4">
                                <h1 class="text-2xl md:text-3xl font-bold capitalize tracking-tight text-gray-900 leading-snug">Rural Electrification Fund (REF)</h1>
                                <p class="text-sm md:text-base text-gray-600 leading-relaxed max-w-md">The Rural Electrification Fund (REF) provides financial support to private sector developers to deploy sustainable and renewable energy solutions in rural communities. The fund is designed to stimulate private investment and accelerate electrification in underserved areas.</p>
                                <a href="https://researchinnovation.rea.gov.ng/" target="_blank" class="mt-2 inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white transition-all duration-300 hover:opacity-90 hover:scale-105" style="background-color: #006438;">Learn More &rarr;</a>
                            </div>'

# Card 2: Capital Projects - green bg, rotate-6
$c = $c -replace '(?s)<div class="rotate-6 w-full h-full flex items-center justify-center">\s*<h1\s*class="text-2xl md:text-3xl lg:text-4xl font-bold capitalize tracking-tight text-white leading-snug">\s*Capital Projects</h1>\s*</div>', '<div class="rotate-6 w-full h-full flex flex-col items-center justify-center gap-4">
                                <h1 class="text-2xl md:text-3xl font-bold capitalize tracking-tight text-white leading-snug">e-HEART (Healthcare, Education, Agriculture, Rural Development &amp; Transportation)</h1>
                                <p class="text-sm md:text-base text-white/85 leading-relaxed max-w-md">The e-HEART initiative focuses on delivering integrated electrification solutions across critical sectors including healthcare, education, agriculture, rural development, and transportation to drive holistic socio-economic development.</p>
                                <a href="#" class="mt-2 inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold transition-all duration-300 hover:opacity-90 hover:scale-105" style="color: #006438; background-color: #ffffff;">Learn More &rarr;</a>
                            </div>'

# Card 3: NEP - dark bg, -rotate-6
$c = $c -replace '(?s)<div class="-rotate-6 w-full h-full flex items-center justify-center">\s*<h1\s*class="text-2xl md:text-3xl lg:text-4xl font-bold capitalize tracking-tight text-white leading-snug">\s*Nigeria Electrification Project \(NEP\)</h1>\s*</div>', '<div class="-rotate-6 w-full h-full flex flex-col items-center justify-center gap-4">
                                <h1 class="text-2xl md:text-3xl font-bold capitalize tracking-tight text-white leading-snug">Research and Innovation Hub</h1>
                                <p class="text-sm md:text-base text-white/80 leading-relaxed max-w-md">The Research and Innovation Hub supports the development of new technologies, business models, and local capacity in the renewable energy sector. It promotes innovation, knowledge sharing, and collaboration with academia and industry.</p>
                                <a href="#" class="mt-2 inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white transition-all duration-300 hover:opacity-90 hover:scale-105" style="background-color: #006438;">Learn More &rarr;</a>
                            </div>'

# Card 4: DARES - white bg, rotate-3
$c = $c -replace '(?s)<div class="rotate-3 w-full h-full flex items-center justify-center">\s*<h1\s*class="text-2xl md:text-3xl lg:text-4xl font-bold capitalize tracking-tight text-gray-900 leading-snug">\s*Distributed Access through Renewable Energy Scale-up \(DARES\)</h1>\s*</div>', '<div class="rotate-3 w-full h-full flex flex-col items-center justify-center gap-4">
                                <h1 class="text-2xl md:text-3xl font-bold capitalize tracking-tight text-gray-900 leading-snug">Capital Projects</h1>
                                <p class="text-sm md:text-base text-gray-600 leading-relaxed max-w-md">REA''s Capital Projects portfolio includes government-funded electrification projects aimed at expanding infrastructure and improving energy access in targeted communities and public facilities.</p>
                                <a href="#" class="mt-2 inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white transition-all duration-300 hover:opacity-90 hover:scale-105" style="background-color: #006438;">Learn More &rarr;</a>
                            </div>'

# Card 5: NPSSI - green bg, -rotate-3
$c = $c -replace '(?s)<div class="-rotate-3 w-full h-full flex items-center justify-center">\s*<h1\s*class="text-2xl md:text-3xl lg:text-4xl font-bold capitalize tracking-tight text-white leading-snug">\s*National Public Sector Solarization Initiative \(NPSSI\)</h1>\s*</div>', '<div class="-rotate-3 w-full h-full flex flex-col items-center justify-center gap-4">
                                <h1 class="text-2xl md:text-3xl font-bold capitalize tracking-tight text-white leading-snug">Nigeria Electrification Project (NEP) &ndash; DARES</h1>
                                <p class="text-sm md:text-base text-white/85 leading-relaxed max-w-md">The Nigeria Electrification Project (NEP) &ndash; Distributed Access through Renewable Energy Scale-up (DARES) focuses on scaling up off-grid energy access through private sector participation, mini-grids, and solar home systems.</p>
                                <a href="https://nep.rea.gov.ng/" target="_blank" class="mt-2 inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold transition-all duration-300 hover:opacity-90 hover:scale-105" style="color: #006438; background-color: #ffffff;">Learn More &rarr;</a>
                            </div>'

# Card 6: SPN - dark bg, rotate-6
$c = $c -replace '(?s)<div class="rotate-6 w-full h-full flex items-center justify-center">\s*<h1\s*class="text-2xl md:text-3xl lg:text-4xl font-bold capitalize tracking-tight text-white leading-snug">\s*Solar Power Naija \(SPN\)</h1>\s*</div>', '<div class="rotate-6 w-full h-full flex flex-col items-center justify-center gap-4">
                                <h1 class="text-2xl md:text-3xl font-bold capitalize tracking-tight text-white leading-snug">Energizing Education Programme (EEP)</h1>
                                <p class="text-sm md:text-base text-white/80 leading-relaxed max-w-md">The Energizing Education Programme provides reliable and sustainable electricity to federal universities and teaching hospitals, enhancing learning environments, research capabilities, and overall institutional performance.</p>
                                <a href="eep-i.html" class="mt-2 inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white transition-all duration-300 hover:opacity-90 hover:scale-105" style="background-color: #006438;">Learn More &rarr;</a>
                            </div>'

# Card 7: EEP - white bg, -rotate-6
$c = $c -replace '(?s)<div class="-rotate-6 w-full h-full flex items-center justify-center">\s*<h1\s*class="text-2xl md:text-3xl lg:text-4xl font-bold capitalize tracking-tight text-gray-900 leading-snug">\s*Energizing Education Programme \(EEP\)</h1>\s*</div>', '<div class="-rotate-6 w-full h-full flex flex-col items-center justify-center gap-4">
                                <h1 class="text-2xl md:text-3xl font-bold capitalize tracking-tight text-gray-900 leading-snug">Energizing Economies Initiative (EEI)</h1>
                                <p class="text-sm md:text-base text-gray-600 leading-relaxed max-w-md">The Energizing Economies Initiative delivers power solutions to markets, business clusters, and small and medium enterprises (SMEs), boosting productivity, reducing energy costs, and supporting economic growth.</p>
                                <a href="EEI.html" class="mt-2 inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white transition-all duration-300 hover:opacity-90 hover:scale-105" style="background-color: #006438;">Learn More &rarr;</a>
                            </div>'

# Card 8: EEI - green bg, rotate-3
$c = $c -replace '(?s)<div class="rotate-3 w-full h-full flex items-center justify-center">\s*<h1\s*class="text-2xl md:text-3xl lg:text-4xl font-bold capitalize tracking-tight text-white leading-snug">\s*Energizing Economies Initiative \(EEI\)</h1>\s*</div>', '<div class="rotate-3 w-full h-full flex flex-col items-center justify-center gap-4">
                                <h1 class="text-2xl md:text-3xl font-bold capitalize tracking-tight text-white leading-snug">Energizing Agriculture Programme (EAP)</h1>
                                <p class="text-sm md:text-base text-white/85 leading-relaxed max-w-md">The Energizing Agriculture Programme provides electricity to agro-processing clusters and agricultural value chains, improving productivity, reducing post-harvest losses, and supporting food security.</p>
                                <a href="https://energizingagricultureprogramme.org/" target="_blank" class="mt-2 inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold transition-all duration-300 hover:opacity-90 hover:scale-105" style="color: #006438; background-color: #ffffff;">Learn More &rarr;</a>
                            </div>'

# Card 9: EAP - dark bg, -rotate-3
$c = $c -replace '(?s)<div class="-rotate-3 w-full h-full flex items-center justify-center">\s*<h1\s*class="text-2xl md:text-3xl lg:text-4xl font-bold capitalize tracking-tight text-white leading-snug">\s*Energizing Agriculture Programme \(EAP\)</h1>\s*</div>', '<div class="-rotate-3 w-full h-full flex flex-col items-center justify-center gap-4">
                                <h1 class="text-2xl md:text-3xl font-bold capitalize tracking-tight text-white leading-snug">National Public Sector Solarization Initiative (NPSSI)</h1>
                                <p class="text-sm md:text-base text-white/80 leading-relaxed max-w-md">NPSSI aims to solarize public sector institutions, reducing reliance on diesel generators, lowering energy costs, and promoting clean energy adoption across government facilities.</p>
                                <a href="#" class="mt-2 inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white transition-all duration-300 hover:opacity-90 hover:scale-105" style="background-color: #006438;">Learn More &rarr;</a>
                            </div>'

# Card 10: Energy for All - white bg, rotate-6
$c = $c -replace '(?s)<div class="rotate-6 w-full h-full flex items-center justify-center">\s*<h1\s*class="text-2xl md:text-3xl lg:text-4xl font-bold capitalize tracking-tight text-gray-900 leading-snug">\s*Energy for All .*? Mass Rural Electrification</h1>\s*</div>', '<div class="rotate-6 w-full h-full flex flex-col items-center justify-center gap-4">
                                <h1 class="text-2xl md:text-3xl font-bold capitalize tracking-tight text-gray-900 leading-snug">Korean Energy Project</h1>
                                <p class="text-sm md:text-base text-gray-600 leading-relaxed max-w-md">The Korean Energy Project is a bilateral initiative focused on deploying renewable energy solutions and strengthening technical capacity through collaboration with the Government of South Korea.</p>
                                <a href="#" class="mt-2 inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white transition-all duration-300 hover:opacity-90 hover:scale-105" style="background-color: #006438;">Learn More &rarr;</a>
                            </div>'

# Card 11: Research Hub - green bg, -rotate-6
$c = $c -replace '(?s)<div class="-rotate-6 w-full h-full flex items-center justify-center">\s*<h1\s*class="text-2xl md:text-3xl lg:text-4xl font-bold capitalize tracking-tight text-white leading-snug">\s*Research and Innovation Hub</h1>\s*</div>', '<div class="-rotate-6 w-full h-full flex flex-col items-center justify-center gap-4">
                                <h1 class="text-2xl md:text-3xl font-bold capitalize tracking-tight text-white leading-snug">Africa Mini Grids Programme (AMP)</h1>
                                <p class="text-sm md:text-base text-white/85 leading-relaxed max-w-md">The Africa Mini Grids Programme supports the development and deployment of mini-grid solutions to increase electricity access in underserved communities while promoting sustainability and innovation.</p>
                                <a href="https://amp.gefundp.rea.gov.ng/" target="_blank" class="mt-2 inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold transition-all duration-300 hover:opacity-90 hover:scale-105" style="color: #006438; background-color: #ffffff;">Learn More &rarr;</a>
                            </div>'

# Card 12: AMP - dark bg, rotate-3
$c = $c -replace '(?s)<div class="rotate-3 w-full h-full flex items-center justify-center">\s*<h1\s*class="text-2xl md:text-3xl lg:text-4xl font-bold capitalize tracking-tight text-white leading-snug">\s*Africa Mini Grids Programme \(AMP\)</h1>\s*</div>', '<div class="rotate-3 w-full h-full flex flex-col items-center justify-center gap-4">
                                <h1 class="text-2xl md:text-3xl font-bold capitalize tracking-tight text-white leading-snug">Derisking Sustainable Off-Grid Lighting Solutions (DSOLS)</h1>
                                <p class="text-sm md:text-base text-white/80 leading-relaxed max-w-md">The DSOLS initiative focuses on reducing investment risks in off-grid lighting solutions, encouraging private sector participation and expanding access to clean lighting technologies.</p>
                                <a href="https://dsols.gefundp.rea.gov.ng/" target="_blank" class="mt-2 inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white transition-all duration-300 hover:opacity-90 hover:scale-105" style="background-color: #006438;">Learn More &rarr;</a>
                            </div>'

# Card 13: DSOLS - white bg, -rotate-3
$c = $c -replace '(?s)<div class="-rotate-3 w-full h-full flex items-center justify-center">\s*<h1\s*class="text-2xl md:text-3xl lg:text-4xl font-bold capitalize tracking-tight text-gray-900 leading-snug">\s*Derisking Sustainable Off-Grid Lighting Solutions \(DSOLS\)</h1>\s*</div>', '<div class="-rotate-3 w-full h-full flex flex-col items-center justify-center gap-4">
                                <h1 class="text-2xl md:text-3xl font-bold capitalize tracking-tight text-gray-900 leading-snug">Global Cleantech Innovation Programme (GCIP)</h1>
                                <p class="text-sm md:text-base text-gray-600 leading-relaxed max-w-md">The Global Cleantech Innovation Programme supports clean energy startups and entrepreneurs by providing funding, mentorship, and capacity-building opportunities.</p>
                                <a href="https://gcip.rea.gov.ng/" target="_blank" class="mt-2 inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white transition-all duration-300 hover:opacity-90 hover:scale-105" style="background-color: #006438;">Learn More &rarr;</a>
                            </div>'

# Card 14: Korean - green bg, rotate-6
$c = $c -replace '(?s)<div class="rotate-6 w-full h-full flex items-center justify-center">\s*<h1\s*class="text-2xl md:text-3xl lg:text-4xl font-bold capitalize tracking-tight text-white leading-snug">\s*The Korean Energy Project</h1>\s*</div>', '<div class="rotate-6 w-full h-full flex flex-col items-center justify-center gap-4">
                                <h1 class="text-2xl md:text-3xl font-bold capitalize tracking-tight text-white leading-snug">Solar Power Naija (SPN)</h1>
                                <p class="text-sm md:text-base text-white/85 leading-relaxed max-w-md">Solar Power Naija is a national initiative aimed at deploying solar home systems to millions of households and small businesses without access to reliable electricity.</p>
                                <a href="https://spn.rea.gov.ng/" target="_blank" class="mt-2 inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold transition-all duration-300 hover:opacity-90 hover:scale-105" style="color: #006438; background-color: #ffffff;">Learn More &rarr;</a>
                            </div>'

# Card 15: eHEART - dark bg, -rotate-6
$c = $c -replace '(?s)<div class="-rotate-6 w-full h-full flex items-center justify-center">\s*<h1\s*class="text-2xl md:text-3xl lg:text-4xl font-bold capitalize tracking-tight text-white leading-snug">\s*Healthcare, Education, Agriculture, Rural Development And Transportation \(e-HEART\)\s*</h1>\s*</div>', '<div class="-rotate-6 w-full h-full flex flex-col items-center justify-center gap-4">
                                <h1 class="text-2xl md:text-3xl font-bold capitalize tracking-tight text-white leading-snug">Energy for All &ndash; Mass Rural Electrification</h1>
                                <p class="text-sm md:text-base text-white/80 leading-relaxed max-w-md">The Energy for All initiative focuses on large-scale rural electrification through a combination of grid extension, mini-grids, and standalone solar solutions to achieve universal energy access.</p>
                                <a href="#" class="mt-2 inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white transition-all duration-300 hover:opacity-90 hover:scale-105" style="background-color: #006438;">Learn More &rarr;</a>
                            </div>'

# Card 16: GCIP - white bg, rotate-3
$c = $c -replace '(?s)<div class="rotate-3 w-full h-full flex items-center justify-center">\s*<h1\s*class="text-2xl md:text-3xl lg:text-4xl font-bold capitalize tracking-tight text-gray-900 leading-snug">\s*Global Cleantech Innovation Programme \(GCIP\)</h1>\s*</div>', '<div class="rotate-3 w-full h-full flex flex-col items-center justify-center gap-4">
                                <h1 class="text-2xl md:text-3xl font-bold capitalize tracking-tight text-gray-900 leading-snug">Global Cleantech Innovation Programme (GCIP)</h1>
                                <p class="text-sm md:text-base text-gray-600 leading-relaxed max-w-md">The Global Cleantech Innovation Programme supports clean energy startups and entrepreneurs by providing funding, mentorship, and capacity-building opportunities.</p>
                                <a href="https://gcip.rea.gov.ng/" target="_blank" class="mt-2 inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white transition-all duration-300 hover:opacity-90 hover:scale-105" style="background-color: #006438;">Learn More &rarr;</a>
                            </div>'

Set-Content "c:\Users\tolan\Downloads\reaweb\aboutus.html" $c -Encoding UTF8
Write-Host "All cards updated successfully"
