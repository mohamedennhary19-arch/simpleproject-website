const carImages={
"BMW M3":"https://images.unsplash.com/photo-1617814076367-b759c7d7e738?w=400&h=250&fit=crop",
"Tesla Model S":"https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=400&h=250&fit=crop",
"Porsche 911 Carrera":"https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=400&h=250&fit=crop",
"Mercedes-AMG GT":"https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=400&h=250&fit=crop",
"Lamborghini Huracán":"https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=400&h=250&fit=crop",
"Ferrari F8 Tributo":"https://images.unsplash.com/photo-1592198084033-aade902d1aae?w=400&h=250&fit=crop",
"Audi RS7":"https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=400&h=250&fit=crop",
"Toyota Supra":"https://images.unsplash.com/photo-1626668893632-6f3a4466d22f?w=400&h=250&fit=crop",
"Ford Mustang GT":"https://images.unsplash.com/photo-1584345604476-8ec5f82d661f?w=400&h=250&fit=crop",
"Chevrolet Corvette Z06":"https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=400&h=250&fit=crop",
"McLaren 720S":"https://images.unsplash.com/photo-1621135802920-133df287f89c?w=400&h=250&fit=crop",
"Nissan GT-R":"https://images.unsplash.com/photo-1600712242805-5f78671b24da?w=400&h=250&fit=crop",
"Range Rover Sport":"https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?w=400&h=250&fit=crop",
"Rolls-Royce Ghost":"https://images.unsplash.com/photo-1563720223185-11003d516935?w=400&h=250&fit=crop",
"Aston Martin DB12":"https://images.unsplash.com/photo-1618843479619-f3d0d81e4d10?w=400&h=250&fit=crop",
"Toyota Camry":"https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=400&h=250&fit=crop",
"Honda Civic Type R":"https://images.unsplash.com/photo-1679239872426-3b296fee62b5?w=400&h=250&fit=crop",
"Mazda MX-5 Miata":"https://images.unsplash.com/photo-1555353540-64580b51c258?w=400&h=250&fit=crop",
"Hyundai Ioniq 5 N":"https://images.unsplash.com/photo-1670974012498-7fafc57b9227?w=400&h=250&fit=crop",
"Jeep Wrangler Rubicon":"https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=400&h=250&fit=crop",
"Bugatti Chiron":"https://images.unsplash.com/photo-1600712242805-5f78671b24da?w=400&h=250&fit=crop",
"Dodge Challenger SRT Hellcat":"https://images.unsplash.com/photo-1612544448445-b8232cff3b6c?w=400&h=250&fit=crop",
"Subaru WRX STI":"https://images.unsplash.com/photo-1626668893632-6f3a4466d22f?w=400&h=250&fit=crop",
"Volkswagen Golf R":"https://images.unsplash.com/photo-1617469767053-d3b523a0b982?w=400&h=250&fit=crop",
"Lexus LC 500":"https://images.unsplash.com/photo-1583267746897-2cf415887172?w=400&h=250&fit=crop"
};

const cars=[
{name:"BMW M3",brand:"BMW",emoji:"🏎️",price:75000,year:2024,hp:473,torque:"406 lb-ft",engine:"3.0L Twin-Turbo I6",transmission:"6-Speed Manual / 8-Speed Auto",drivetrain:"RWD / AWD",top_speed:"180 mph",accel:"3.8s 0-60",fuel:"16/23 mpg",seats:5,type:"Sports Sedan",desc:"The BMW M3 is the ultimate sports sedan combining luxury with track-ready performance.",features:["Carbon Fiber Roof","Adaptive M Suspension","M Drive Professional","Head-Up Display"]},
{name:"Tesla Model S",brand:"Tesla",emoji:"⚡",price:89990,year:2024,hp:670,torque:"490 lb-ft",engine:"Dual Motor Electric",transmission:"Single-Speed",drivetrain:"AWD",top_speed:"149 mph",accel:"3.1s 0-60",fuel:"405 mi range",seats:5,type:"Electric Sedan",desc:"Tesla's flagship sedan with incredible range and ludicrous acceleration.",features:["Autopilot","17\" Touchscreen","Over-the-Air Updates","Glass Roof"]},
{name:"Porsche 911 Carrera",brand:"Porsche",emoji:"🏁",price:115300,year:2024,hp:379,torque:"331 lb-ft",engine:"3.0L Twin-Turbo Flat-6",transmission:"8-Speed PDK",drivetrain:"RWD",top_speed:"183 mph",accel:"4.0s 0-60",fuel:"18/24 mpg",seats:4,type:"Sports Car",desc:"The iconic 911 continues to set the benchmark for sports car excellence.",features:["Sport Chrono Package","PASM Suspension","Porsche Active Suspension","Bose Surround"]},
{name:"Mercedes-AMG GT",brand:"Mercedes-Benz",emoji:"🌟",price:131850,year:2024,hp:577,torque:"590 lb-ft",engine:"4.0L V8 Biturbo",transmission:"7-Speed AMG DCT",drivetrain:"RWD",top_speed:"198 mph",accel:"3.1s 0-60",fuel:"15/20 mpg",seats:2,type:"Grand Tourer",desc:"A handcrafted masterpiece of power and luxury from AMG.",features:["AMG Ride Control","Active Rear Axle","Burmester Sound","AMG Track Pace"]},
{name:"Lamborghini Huracán",brand:"Lamborghini",emoji:"🐂",price:261274,year:2024,hp:631,torque:"443 lb-ft",engine:"5.2L V10",transmission:"7-Speed LDF",drivetrain:"AWD",top_speed:"202 mph",accel:"2.9s 0-60",fuel:"13/18 mpg",seats:2,type:"Supercar",desc:"The Huracán delivers breathtaking performance with Italian flair.",features:["LDVI System","MagneRide Suspension","Carbon Ceramic Brakes","Lamborghini Telemetry"]},
{name:"Ferrari F8 Tributo",brand:"Ferrari",emoji:"🐎",price:280000,year:2024,hp:710,torque:"568 lb-ft",engine:"3.9L Twin-Turbo V8",transmission:"7-Speed F1 DCT",drivetrain:"RWD",top_speed:"211 mph",accel:"2.9s 0-60",fuel:"14/19 mpg",seats:2,type:"Supercar",desc:"A tribute to Ferrari's most powerful V8 engine ever made.",features:["Side Slip Angle Control","Ferrari Dynamic Enhancer","Manettino Dial","Carbon Fiber Package"]},
{name:"Audi RS7",brand:"Audi",emoji:"💎",price:120800,year:2024,hp:621,torque:"627 lb-ft",engine:"4.0L Twin-Turbo V8",transmission:"8-Speed Tiptronic",drivetrain:"AWD",top_speed:"190 mph",accel:"3.5s 0-60",fuel:"15/22 mpg",seats:5,type:"Sports Sedan",desc:"The RS7 blends supercar performance with everyday luxury and practicality.",features:["Quattro Sport Diff","Air Suspension","Bang & Olufsen 3D","Matrix LED"]},
{name:"Toyota Supra",brand:"Toyota",emoji:"🔥",price:56250,year:2024,hp:382,torque:"368 lb-ft",engine:"3.0L Turbo I6",transmission:"6-Speed Manual / 8-Speed Auto",drivetrain:"RWD",top_speed:"160 mph",accel:"3.9s 0-60",fuel:"22/30 mpg",seats:2,type:"Sports Car",desc:"The legendary Supra returns with BMW-sourced inline-six power.",features:["Adaptive Suspension","Launch Control","Active Differential","JBL Audio"]},
{name:"Ford Mustang GT",brand:"Ford",emoji:"🐴",price:42515,year:2024,hp:480,torque:"418 lb-ft",engine:"5.0L Coyote V8",transmission:"6-Speed Manual / 10-Speed Auto",drivetrain:"RWD",top_speed:"155 mph",accel:"4.1s 0-60",fuel:"16/24 mpg",seats:4,type:"Muscle Car",desc:"America's favorite muscle car with a thundering V8 soundtrack.",features:["MagneRide Damping","Performance Package","SYNC 4","Drive Modes"]},
{name:"Chevrolet Corvette Z06",brand:"Chevrolet",emoji:"🇺🇸",price:113700,year:2024,hp:670,torque:"460 lb-ft",engine:"5.5L Flat-Plane V8",transmission:"8-Speed DCT",drivetrain:"RWD",top_speed:"196 mph",accel:"2.6s 0-60",fuel:"15/24 mpg",seats:2,type:"Supercar",desc:"A flat-plane crank V8 mid-engine supercar at an unbeatable price.",features:["Carbon Aero Package","Magnetic Ride","Carbon Fiber Wheels","Z06 Performance"]},
{name:"McLaren 720S",brand:"McLaren",emoji:"🧡",price:299000,year:2024,hp:710,torque:"568 lb-ft",engine:"4.0L Twin-Turbo V8",transmission:"7-Speed SSG",drivetrain:"RWD",top_speed:"212 mph",accel:"2.7s 0-60",fuel:"15/22 mpg",seats:2,type:"Supercar",desc:"McLaren's stunning supercar with unmatched power-to-weight ratio.",features:["Proactive Chassis","Variable Drift Control","Dihedral Doors","McLaren Track Telemetry"]},
{name:"Nissan GT-R",brand:"Nissan",emoji:"🔴",price:121090,year:2024,hp:565,torque:"467 lb-ft",engine:"3.8L Twin-Turbo V6",transmission:"6-Speed DCT",drivetrain:"AWD",top_speed:"196 mph",accel:"2.9s 0-60",fuel:"16/22 mpg",seats:4,type:"Sports Car",desc:"Godzilla — the hand-built twin-turbo legend that dominates on any surface.",features:["ATTESA E-TS AWD","Bilstein DampTronic","Bose Audio","Launch Control"]},
{name:"Range Rover Sport",brand:"Land Rover",emoji:"🏔️",price:84900,year:2024,hp:395,torque:"406 lb-ft",engine:"3.0L Turbo I6 MHEV",transmission:"8-Speed Auto",drivetrain:"AWD",top_speed:"149 mph",accel:"5.2s 0-60",fuel:"19/26 mpg",seats:5,type:"Luxury SUV",desc:"The ultimate luxury SUV combining off-road capability with on-road refinement.",features:["Terrain Response 2","Air Suspension","Meridian 3D Audio","Pivi Pro"]},
{name:"Rolls-Royce Ghost",brand:"Rolls-Royce",emoji:"👑",price:340000,year:2024,hp:563,torque:"627 lb-ft",engine:"6.75L Twin-Turbo V12",transmission:"8-Speed Auto",drivetrain:"AWD",top_speed:"155 mph",accel:"4.6s 0-60",fuel:"12/19 mpg",seats:5,type:"Ultra-Luxury Sedan",desc:"The pinnacle of automotive luxury with a magic carpet ride quality.",features:["Starlight Headliner","Planar Suspension","Bespoke Audio","Night Vision"]},
{name:"Aston Martin DB12",brand:"Aston Martin",emoji:"🍸",price:245000,year:2024,hp:671,torque:"590 lb-ft",engine:"4.0L Twin-Turbo V8",transmission:"8-Speed Auto",drivetrain:"RWD",top_speed:"202 mph",accel:"3.5s 0-60",fuel:"16/24 mpg",seats:4,type:"Grand Tourer",desc:"The world's first super tourer — stunningly beautiful and ferociously fast.",features:["Adaptive Damping","Carbon Ceramic Brakes","Bowers & Wilkins","Aston Martin App"]},
{name:"Toyota Camry",brand:"Toyota",emoji:"🚗",price:28855,year:2024,hp:203,torque:"184 lb-ft",engine:"2.5L I4",transmission:"8-Speed Auto",drivetrain:"FWD",top_speed:"135 mph",accel:"7.6s 0-60",fuel:"28/39 mpg",seats:5,type:"Sedan",desc:"America's best-selling sedan — reliable, efficient, and surprisingly fun.",features:["Toyota Safety Sense","Wireless CarPlay","JBL Audio","Dynamic Force Engine"]},
{name:"Honda Civic Type R",brand:"Honda",emoji:"🔵",price:44890,year:2024,hp:315,torque:"310 lb-ft",engine:"2.0L VTEC Turbo I4",transmission:"6-Speed Manual",drivetrain:"FWD",top_speed:"169 mph",accel:"4.9s 0-60",fuel:"22/28 mpg",seats:5,type:"Hot Hatch",desc:"The ultimate front-wheel-drive sports car with legendary VTEC power.",features:["Adaptive Dampers","Rev Match","Brembo Brakes","+R Driving Mode"]},
{name:"Mazda MX-5 Miata",brand:"Mazda",emoji:"🌸",price:28600,year:2024,hp:181,torque:"151 lb-ft",engine:"2.0L SkyActiv I4",transmission:"6-Speed Manual",drivetrain:"RWD",top_speed:"136 mph",accel:"5.8s 0-60",fuel:"26/34 mpg",seats:2,type:"Roadster",desc:"The world's best-selling roadster — pure driving joy at an affordable price.",features:["Bilstein Dampers","LSD","Bose Audio","KPC System"]},
{name:"Hyundai Ioniq 5 N",brand:"Hyundai",emoji:"⚡",price:67500,year:2024,hp:641,torque:"545 lb-ft",engine:"Dual Motor EV",transmission:"Single-Speed",drivetrain:"AWD",top_speed:"161 mph",accel:"3.4s 0-60",fuel:"221 mi range",seats:5,type:"Electric Performance",desc:"Hyundai's electric hot hatch with simulated gear shifts and exhaust sounds.",features:["N Grin Shift","e-LSD","N Race","V2L Charging"]},
{name:"Jeep Wrangler Rubicon",brand:"Jeep",emoji:"🪨",price:42590,year:2024,hp:285,torque:"260 lb-ft",engine:"3.6L Pentastar V6",transmission:"8-Speed Auto",drivetrain:"4WD",top_speed:"112 mph",accel:"6.8s 0-60",fuel:"17/22 mpg",seats:5,type:"Off-Road SUV",desc:"The original off-roader with legendary Trail Rated capability.",features:["Rock-Trac 4x4","Locking Diffs","Disconnecting Sway Bar","Removable Top"]},
{name:"Bugatti Chiron",brand:"Bugatti",emoji:"💫",price:3300000,year:2024,hp:1500,torque:"1180 lb-ft",engine:"8.0L Quad-Turbo W16",transmission:"7-Speed DSG",drivetrain:"AWD",top_speed:"261 mph",accel:"2.3s 0-60",fuel:"8/14 mpg",seats:2,type:"Hypercar",desc:"The ultimate hypercar — 1500hp of quad-turbocharged W16 engineering.",features:["Adaptive Chassis","Sky View Roof","Air Brake","Telemetry System"]},
{name:"Dodge Challenger SRT Hellcat",brand:"Dodge",emoji:"😈",price:73595,year:2024,hp:717,torque:"656 lb-ft",engine:"6.2L Supercharged HEMI V8",transmission:"8-Speed Auto",drivetrain:"RWD",top_speed:"199 mph",accel:"3.5s 0-60",fuel:"12/21 mpg",seats:5,type:"Muscle Car",desc:"Supercharged American muscle with earth-shaking power and presence.",features:["SRT Power Chiller","Line Lock","Launch Assist","Harman Kardon"]},
{name:"Subaru WRX STI",brand:"Subaru",emoji:"🌀",price:44995,year:2024,hp:315,torque:"290 lb-ft",engine:"2.4L Turbo Boxer-4",transmission:"6-Speed Manual",drivetrain:"AWD",top_speed:"162 mph",accel:"5.0s 0-60",fuel:"18/24 mpg",seats:5,type:"Sports Sedan",desc:"Rally-bred all-wheel-drive performance for any road condition.",features:["DCCD AWD","SI-Drive","Multi-Mode VDC","Recaro Seats"]},
{name:"Volkswagen Golf R",brand:"Volkswagen",emoji:"🏁",price:46190,year:2024,hp:315,torque:"295 lb-ft",engine:"2.0L TSI Turbo I4",transmission:"7-Speed DSG",drivetrain:"AWD",top_speed:"167 mph",accel:"4.7s 0-60",fuel:"23/30 mpg",seats:5,type:"Hot Hatch",desc:"German engineering at its finest — composed, fast, and practical.",features:["4Motion AWD","DCC Suspension","Drift Mode","Harman Kardon"]},
{name:"Lexus LC 500",brand:"Lexus",emoji:"🎌",price:98550,year:2024,hp:471,torque:"398 lb-ft",engine:"5.0L V8",transmission:"10-Speed Auto",drivetrain:"RWD",top_speed:"168 mph",accel:"4.4s 0-60",fuel:"16/25 mpg",seats:4,type:"Grand Tourer",desc:"A breathtaking grand tourer with a naturally aspirated V8 symphony.",features:["Adaptive Variable Suspension","Mark Levinson Audio","LDH Sport","Torsen LSD"]}
];

const getImg=c=>carImages[c.name]||"";
const fmt=n=>{if(n>=1e6)return'$'+((n/1e6).toFixed(1))+'M';return'$'+n.toLocaleString()};

const searchInput=document.getElementById('search-input');
const searchDropdown=document.getElementById('search-dropdown');
const dropdownList=document.getElementById('dropdown-list');
const resultCount=document.getElementById('result-count');
const searchClear=document.getElementById('search-clear');
const searchShortcut=document.getElementById('search-shortcut');
const modalOverlay=document.getElementById('modal-overlay');
const modalContent=document.getElementById('modal-content');
const modalClose=document.getElementById('modal-close');
const resultsSection=document.getElementById('results-section');
const resultsGrid=document.getElementById('results-grid');
const resultsCountDisplay=document.getElementById('results-count-display');
const resultsTitle=document.getElementById('results-title');

let activeIdx=-1;

searchInput.addEventListener('input',e=>{
    const q=e.target.value.trim().toLowerCase();
    searchShortcut.classList.toggle('hidden',q.length>0);
    searchClear.classList.toggle('hidden',q.length===0);
    if(q.length===0){searchDropdown.classList.add('hidden');resultsSection.classList.add('hidden');activeIdx=-1;return;}
    const matches=cars.filter(c=>c.name.toLowerCase().includes(q)||c.brand.toLowerCase().includes(q)||c.type.toLowerCase().includes(q));
    renderDropdown(matches);
    renderGrid(matches,q);
});

searchClear.addEventListener('click',()=>{
    searchInput.value='';searchInput.focus();
    searchDropdown.classList.add('hidden');resultsSection.classList.add('hidden');
    searchClear.classList.add('hidden');searchShortcut.classList.remove('hidden');activeIdx=-1;
});

searchInput.addEventListener('keydown',e=>{
    const items=dropdownList.querySelectorAll('.dropdown-item');
    if(!items.length)return;
    if(e.key==='ArrowDown'){e.preventDefault();activeIdx=Math.min(activeIdx+1,items.length-1);updateActive(items);}
    else if(e.key==='ArrowUp'){e.preventDefault();activeIdx=Math.max(activeIdx-1,0);updateActive(items);}
    else if(e.key==='Enter'&&activeIdx>=0){e.preventDefault();items[activeIdx].click();}
});

function updateActive(items){items.forEach((it,i)=>it.classList.toggle('active',i===activeIdx));items[activeIdx]?.scrollIntoView({block:'nearest'});}

function renderDropdown(matches){
    if(!matches.length){searchDropdown.classList.add('hidden');return;}
    searchDropdown.classList.remove('hidden');activeIdx=-1;
    resultCount.textContent=matches.length+' found';
    dropdownList.innerHTML=matches.slice(0,8).map((c,i)=>`
        <li class="dropdown-item" data-idx="${cars.indexOf(c)}" role="option" style="animation-delay:${i*40}ms">
            <div class="dropdown-item-icon"><img src="${getImg(c)}" alt="${c.name}" style="width:100%;height:100%;object-fit:cover;border-radius:8px;" onerror="this.style.display='none';this.parentNode.textContent='${c.emoji}'"></div>
            <div class="dropdown-item-info">
                <div class="dropdown-item-name">${c.name}</div>
                <div class="dropdown-item-meta">${c.year} · ${c.type} · ${c.hp} HP</div>
            </div>
            <div class="dropdown-item-price">${fmt(c.price)}</div>
        </li>`).join('');
    dropdownList.querySelectorAll('.dropdown-item').forEach(el=>el.addEventListener('click',()=>openModal(cars[el.dataset.idx])));
}

function renderGrid(matches,q){
    if(!matches.length){resultsSection.classList.add('hidden');return;}
    resultsSection.classList.remove('hidden');
    resultsTitle.textContent=`Results for "${q}"`;
    resultsCountDisplay.textContent=matches.length+' cars found';
    resultsGrid.innerHTML=matches.map((c,i)=>`
        <div class="car-card" data-idx="${cars.indexOf(c)}" style="animation-delay:${i*60}ms">
            <div class="car-card-img"><img src="${getImg(c)}" alt="${c.name}" onerror="this.style.display='none'"></div>
            <div class="car-card-header">
                <div class="car-card-icon">${c.emoji}</div>
                <div><div class="car-card-title">${c.name}</div><div class="car-card-brand">${c.brand} · ${c.year}</div></div>
            </div>
            <div class="car-card-price">${fmt(c.price)}</div>
            <div class="car-card-specs">
                <span class="car-card-spec">⚡ ${c.hp} HP</span>
                <span class="car-card-spec">⏱ ${c.accel}</span>
                <span class="car-card-spec">🏎 ${c.top_speed}</span>
            </div>
        </div>`).join('');
    resultsGrid.querySelectorAll('.car-card').forEach(el=>el.addEventListener('click',()=>openModal(cars[el.dataset.idx])));
}

function openModal(c){
    searchDropdown.classList.add('hidden');
    modalContent.innerHTML=`
        <div class="modal-hero">
            <img src="${getImg(c)}" alt="${c.name}" class="modal-car-image" onerror="this.style.display='none'">
            <div class="modal-car-name">${c.name}</div>
            <div class="modal-car-brand">${c.brand} · ${c.year} · ${c.type}</div>
            <div class="modal-price-tag"><span class="modal-price-label">MSRP</span>${fmt(c.price)}</div>
        </div>
        <div class="modal-body">
            <div class="modal-section">
                <div class="modal-section-title">Performance Specs</div>
                <div class="specs-grid">
                    <div class="spec-card"><div class="spec-label">Horsepower</div><div class="spec-value highlight">${c.hp} HP</div></div>
                    <div class="spec-card"><div class="spec-label">Torque</div><div class="spec-value">${c.torque}</div></div>
                    <div class="spec-card"><div class="spec-label">0-60 mph</div><div class="spec-value highlight">${c.accel}</div></div>
                    <div class="spec-card"><div class="spec-label">Top Speed</div><div class="spec-value">${c.top_speed}</div></div>
                    <div class="spec-card"><div class="spec-label">Engine</div><div class="spec-value">${c.engine}</div></div>
                    <div class="spec-card"><div class="spec-label">Transmission</div><div class="spec-value">${c.transmission}</div></div>
                    <div class="spec-card"><div class="spec-label">Drivetrain</div><div class="spec-value">${c.drivetrain}</div></div>
                    <div class="spec-card"><div class="spec-label">Fuel / Range</div><div class="spec-value">${c.fuel}</div></div>
                </div>
            </div>
            <div class="modal-section">
                <div class="modal-section-title">About</div>
                <p class="modal-description">${c.desc}</p>
            </div>
            <div class="modal-section">
                <div class="modal-section-title">Key Features</div>
                <div class="features-list">${c.features.map(f=>`<span class="feature-tag">${f}</span>`).join('')}</div>
            </div>
        </div>`;
    modalOverlay.classList.remove('hidden');
    document.body.style.overflow='hidden';
}

function closeModal(){modalOverlay.classList.add('hidden');document.body.style.overflow='';}
modalClose.addEventListener('click',closeModal);
modalOverlay.addEventListener('click',e=>{if(e.target===modalOverlay)closeModal();});
document.addEventListener('keydown',e=>{
    if(e.key==='Escape')closeModal();
    if((e.ctrlKey||e.metaKey)&&e.key==='k'){e.preventDefault();searchInput.focus();}
});

document.querySelectorAll('.tag-btn').forEach(btn=>btn.addEventListener('click',()=>{
    searchInput.value=btn.dataset.search;searchInput.dispatchEvent(new Event('input'));searchInput.focus();
}));

document.addEventListener('click',e=>{if(!e.target.closest('.search-container'))searchDropdown.classList.add('hidden');});
