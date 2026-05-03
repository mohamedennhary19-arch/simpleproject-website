const carImages = {
    "BMW M3": "https://images.unsplash.com/photo-1523983389442-2986686bbda6?q=100&w=800&auto=format&fit=crop",
    "Tesla Model S": "https://images.unsplash.com/photo-1560958089-b8a1929cea89?q=100&w=800&auto=format&fit=crop",
    "Porsche 911 Carrera": "https://images.unsplash.com/photo-1503376760367-1b61164a11b6?q=100&w=800&auto=format&fit=crop",
    "Mercedes-AMG GT": "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?q=100&w=800&auto=format&fit=crop",
    "Lamborghini Huracán": "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?q=100&w=800&auto=format&fit=crop",
    "Ferrari F8 Tributo": "https://images.unsplash.com/photo-1583121274602-3e2820c69888?q=100&w=800&auto=format&fit=crop",
    "Audi RS7": "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?q=100&w=800&auto=format&fit=crop",
    "Toyota Supra": "https://images.unsplash.com/photo-1606016159991-efa6f06a1bdc?q=100&w=800&auto=format&fit=crop",
    "Ford Mustang GT": "https://images.unsplash.com/photo-1584345604476-8cb5913e9a5c?q=100&w=800&auto=format&fit=crop",
    "Chevrolet Corvette Z06": "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=100&w=800&auto=format&fit=crop",
    "McLaren 720S": "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?q=100&w=800&auto=format&fit=crop",
    "Nissan GT-R": "https://images.unsplash.com/photo-1604147706283-d7119b5b822c?q=100&w=800&auto=format&fit=crop",
    "Bugatti Chiron": "https://images.unsplash.com/photo-1600712242805-5f78671b24da?q=100&w=800&auto=format&fit=crop",
    "Aston Martin DB12": "https://images.unsplash.com/photo-1616422285623-14ffea61a296?q=100&w=800&auto=format&fit=crop",
    "Dodge Challenger SRT Hellcat": "https://images.unsplash.com/photo-1620019280145-2009228d44ee?q=100&w=800&auto=format&fit=crop",
    "Maserati MC20": "https://images.unsplash.com/photo-1615465167808-5d229be9d16a?q=100&w=800&auto=format&fit=crop",
    "Koenigsegg Jesko": "https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?q=100&w=800&auto=format&fit=crop",
    "Pagani Huayra": "https://images.unsplash.com/photo-1621259182978-f09e5e2ca093?q=100&w=800&auto=format&fit=crop",
    "Range Rover Sport": "https://images.unsplash.com/photo-1567814732647-3073f130104e?q=100&w=800&auto=format&fit=crop",
    "Rolls-Royce Ghost": "https://images.unsplash.com/photo-1568605114967-8130f3a36994?q=100&w=800&auto=format&fit=crop",
    "Toyota Camry": "https://images.unsplash.com/photo-1604907106038-f863967503d1?q=100&w=800&auto=format&fit=crop",
    "Honda Civic Type R": "https://images.unsplash.com/photo-1590362891991-f739ce581896?q=100&w=800&auto=format&fit=crop",
    "Mazda MX-5 Miata": "https://images.unsplash.com/photo-1542282088-fe8426682b8f?q=100&w=800&auto=format&fit=crop",
    "Hyundai Ioniq 5 N": "https://images.unsplash.com/photo-1669041285496-e17088b77d61?q=100&w=800&auto=format&fit=crop",
    "Jeep Wrangler Rubicon": "https://images.unsplash.com/photo-1533473359331-01f5ceb1d448?q=100&w=800&auto=format&fit=crop",
    "Subaru WRX STI": "https://images.unsplash.com/photo-1570356528233-f5b128c7c9ff?q=100&w=800&auto=format&fit=crop",
    "Volkswagen Golf R": "https://images.unsplash.com/photo-1543465077-b2714c8dcdfc?q=100&w=800&auto=format&fit=crop",
    "Lexus LC 500": "https://images.unsplash.com/photo-1612544257139-38933b478c93?q=100&w=800&auto=format&fit=crop",
    "Chevrolet Camaro ZL1": "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?q=100&w=800&auto=format&fit=crop",
    "Ford Bronco Raptor": "https://images.unsplash.com/photo-1621007947382-bb30fb288596?q=100&w=800&auto=format&fit=crop",
    "Audi R8 V10": "https://images.unsplash.com/photo-1540066019-231a4701e8db?q=100&w=800&auto=format&fit=crop",
    "Aston Martin Valkyrie": "https://images.unsplash.com/photo-1613589410313-0937a077227d?q=100&w=800&auto=format&fit=crop",
    "McLaren P1": "https://images.unsplash.com/photo-1580274459476-d9243b6de25f?q=100&w=800&auto=format&fit=crop",
    "Porsche Taycan Turbo S": "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?q=100&w=800&auto=format&fit=crop",
    "Ferrari LaFerrari": "https://images.unsplash.com/photo-1592853609808-8e6f1a8e2646?q=100&w=800&auto=format&fit=crop",
    "Bugatti Divo": "https://images.unsplash.com/photo-1627454820516-dc767bcb4d3e?q=100&w=800&auto=format&fit=crop",
    "Lexus LFA": "https://images.unsplash.com/photo-1619682817411-a67b4476082c?q=100&w=800&auto=format&fit=crop",
    "Nissan 370Z": "https://images.unsplash.com/photo-1591373511116-2d174693a1d9?q=100&w=800&auto=format&fit=crop",
    "Toyota GR Yaris": "https://images.unsplash.com/photo-1567808291807-6490656de7b0?q=100&w=800&auto=format&fit=crop",
    "Mazda RX-7": "https://images.unsplash.com/photo-1553440569-eaa63a89a58b?q=100&w=800&auto=format&fit=crop",
    "Honda NSX": "https://images.unsplash.com/photo-1542362230328-def3c347d95d?q=100&w=800&auto=format&fit=crop",
    "Aston Martin Vantage": "https://images.unsplash.com/photo-1555353540-64580b51c258?q=100&w=800&auto=format&fit=crop",
    "Audi TT RS": "https://images.unsplash.com/photo-1520038415250-77a8fc0917eb?q=100&w=800&auto=format&fit=crop",
    "Chevrolet Corvette Stingray": "https://images.unsplash.com/photo-1550989460-0adf9ea622e2?q=100&w=800&auto=format&fit=crop",
    "Dodge Viper ACR": "https://images.unsplash.com/photo-1551004121-5f07df595fc0?q=100&w=800&auto=format&fit=crop",
    "Ford GT": "https://images.unsplash.com/photo-1564700085461-94d762029676?q=100&w=800&auto=format&fit=crop",
    "Jaguar F-Type R": "https://images.unsplash.com/photo-1629167380183-49d7990119c4?q=100&w=800&auto=format&fit=crop",
    "Lotus Emira": "https://images.unsplash.com/photo-1634547908976-b6d655f41590?q=100&w=800&auto=format&fit=crop",
    "McLaren Senna": "https://images.unsplash.com/photo-1638848037346-608b49e394cf?q=100&w=800&auto=format&fit=crop",
    "Mercedes-Benz SLS AMG": "https://images.unsplash.com/photo-1583267746700-1c448d3845c4?q=100&w=800&auto=format&fit=crop",
    "Porsche 718 Cayman GT4 RS": "https://images.unsplash.com/photo-1647493778523-289871589133?q=100&w=800&auto=format&fit=crop",
    "Porsche 911 GT3 RS": "https://images.unsplash.com/photo-1667055979563-3b47f4f6e1f0?q=100&w=800&auto=format&fit=crop",
    "Alfa Romeo 4C": "https://images.unsplash.com/photo-1643445946124-7476840656a9?q=100&w=800&auto=format&fit=crop",
    "Alpine A110": "https://images.unsplash.com/photo-1615170308253-61f23c723f59?q=100&w=800&auto=format&fit=crop",
    "BMW M4 CSL": "https://images.unsplash.com/photo-1660352934444-f8150438cf38?q=100&w=800&auto=format&fit=crop",
    "Ferrari 812 Superfast": "https://images.unsplash.com/photo-1638833903102-1262d1847e44?q=100&w=800&auto=format&fit=crop",
    "Lamborghini Aventador SVJ": "https://images.unsplash.com/photo-1659728287843-9836371c4568?q=100&w=800&auto=format&fit=crop",
    "Nissan Silvia S15": "https://images.unsplash.com/photo-1597843330664-bf63080c98f8?q=100&w=800&auto=format&fit=crop",
    "Toyota Celica GT-Four": "https://images.unsplash.com/photo-1634563935296-e2652a2223a4?q=100&w=800&auto=format&fit=crop",
    "Mitsubishi Lancer Evolution X": "https://images.unsplash.com/photo-1598063738590-482a6f23824f?q=100&w=800&auto=format&fit=crop"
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
{name:"Lexus LC 500",brand:"Lexus",emoji:"🎌",price:98550,year:2024,hp:471,torque:"398 lb-ft",engine:"5.0L V8",transmission:"10-Speed Auto",drivetrain:"RWD",top_speed:"168 mph",accel:"4.4s 0-60",fuel:"16/25 mpg",seats:4,type:"Grand Tourer",desc:"A breathtaking grand tourer with a naturally aspirated V8 symphony.",features:["Adaptive Variable Suspension","Mark Levinson Audio","LDH Sport","Torsen LSD"]},
{name:"Chevrolet Camaro ZL1",brand:"Chevrolet",emoji:"🏁",price:73000,year:2024,hp:650,torque:"650 lb-ft",engine:"6.2L Supercharged V8",transmission:"10-Speed Auto",drivetrain:"RWD",top_speed:"198 mph",accel:"3.5s 0-60",fuel:"13/21 mpg",seats:4,type:"Muscle Car",desc:"The ultimate track-ready muscle car with supercharged V8 power.",features:["Magnetic Ride Control","Recaro Seats","Performance Data Recorder","Brembo Brakes"]},
{name:"Ford Bronco Raptor",brand:"Ford",emoji:"🏜️",price:90035,year:2024,hp:418,torque:"440 lb-ft",engine:"3.0L Twin-Turbo V6",transmission:"10-Speed Auto",drivetrain:"4WD",top_speed:"111 mph",accel:"5.6s 0-60",fuel:"15/16 mpg",seats:5,type:"Off-Road SUV",desc:"An apex predator of the off-road world with Fox racing shocks and massive tires.",features:["HOSS 4.0 System","37-inch Tires","G.O.A.T Modes","Removable Roof"]},
{name:"Audi R8 V10",brand:"Audi",emoji:"🏎️",price:158600,year:2023,hp:602,torque:"413 lb-ft",engine:"5.2L Naturally Aspirated V10",transmission:"7-Speed S tronic",drivetrain:"AWD",top_speed:"204 mph",accel:"3.1s 0-60",fuel:"13/18 mpg",seats:2,type:"Supercar",desc:"A daily-drivable supercar with a screaming naturally aspirated V10 engine.",features:["Quattro AWD","Magnetic Ride","Laser Headlights","Virtual Cockpit"]},
{name:"Pagani Huayra",brand:"Pagani",emoji:"💨",price:3400000,year:2022,hp:791,torque:"774 lb-ft",engine:"6.0L Twin-Turbo V12",transmission:"7-Speed Sequential",drivetrain:"RWD",top_speed:"238 mph",accel:"2.8s 0-60",fuel:"11/15 mpg",seats:2,type:"Hypercar",desc:"An absolute masterpiece of automotive art and engineering from Italy.",features:["Active Aerodynamics","Carbon-Titanium Monocoque","Exposed Gearage","Bespoke Interior"]},
{name:"Koenigsegg Jesko",brand:"Koenigsegg",emoji:"👻",price:3000000,year:2024,hp:1600,torque:"1106 lb-ft",engine:"5.0L Twin-Turbo V8",transmission:"9-Speed LST",drivetrain:"RWD",top_speed:"300+ mph",accel:"2.5s 0-60",fuel:"N/A",seats:2,type:"Hypercar",desc:"A track-focused megacar named after Jesko von Koenigsegg, designed to break records.",features:["Light Speed Transmission","Triplex Suspension","Dynamic Active Aero","Autoskin"]},
{name:"Aston Martin Valkyrie",brand:"Aston Martin",emoji:"🦅",price:3200000,year:2024,hp:1140,torque:"664 lb-ft",engine:"6.5L Hybrid V12",transmission:"7-Speed Sequential",drivetrain:"RWD",top_speed:"250 mph",accel:"2.5s 0-60",fuel:"N/A",seats:2,type:"Hypercar",desc:"An F1 car for the road, developed in collaboration with Red Bull Racing.",features:["Ground Effect Aero","Carbon Fiber Structure","Active Suspension","Camera Mirrors"]},
{name:"McLaren P1",brand:"McLaren",emoji:"⚡",price:1150000,year:2015,hp:903,torque:"664 lb-ft",engine:"3.8L Twin-Turbo V8 Hybrid",transmission:"7-Speed SSG",drivetrain:"RWD",top_speed:"217 mph",accel:"2.7s 0-60",fuel:"N/A",seats:2,type:"Hypercar",desc:"Part of the legendary hypercar Holy Trinity, redefining modern performance.",features:["IPAS System","DRS","Race Mode","Carbon MonoCage"]},
{name:"Porsche Taycan Turbo S",brand:"Porsche",emoji:"🔋",price:194900,year:2024,hp:750,torque:"774 lb-ft",engine:"Dual Motor Electric",transmission:"2-Speed",drivetrain:"AWD",top_speed:"161 mph",accel:"2.6s 0-60",fuel:"222 mi range",seats:4,type:"Electric Sedan",desc:"The soul of a Porsche wrapped in an ultra-fast electric package.",features:["800-Volt Architecture","PDCC Sport","Rear-Axle Steering","Porsche Electric Sport Sound"]},
{name:"Ferrari LaFerrari",brand:"Ferrari",emoji:"🐎",price:1400000,year:2016,hp:949,torque:"664 lb-ft",engine:"6.3L V12 Hybrid",transmission:"7-Speed DCT",drivetrain:"RWD",top_speed:"217 mph",accel:"2.4s 0-60",fuel:"12/16 mpg",seats:2,type:"Hypercar",desc:"The definitive Ferrari hypercar combining an electric motor with a screaming V12.",features:["HY-KERS System","Active Aero","Carbon Fiber Tub","Brembo CCB"]},
{name:"Bugatti Divo",brand:"Bugatti",emoji:"🔵",price:5800000,year:2021,hp:1500,torque:"1180 lb-ft",engine:"8.0L Quad-Turbo W16",transmission:"7-Speed DSG",drivetrain:"AWD",top_speed:"236 mph",accel:"2.4s 0-60",fuel:"8/13 mpg",seats:2,type:"Hypercar",desc:"A highly exclusive, track-focused evolution of the Chiron.",features:["NACA Ducts","3D Printed Taillights","Stiffer Springs","Increased Downforce"]},
{name:"Lexus LFA",brand:"Lexus",emoji:"🎼",price:375000,year:2012,hp:552,torque:"354 lb-ft",engine:"4.8L Naturally Aspirated V10",transmission:"6-Speed ASG",drivetrain:"RWD",top_speed:"202 mph",accel:"3.6s 0-60",fuel:"11/16 mpg",seats:2,type:"Supercar",desc:"A technological marvel with one of the greatest sounding engines ever produced.",features:["Carbon Fiber Body","Yamaha-Tuned Acoustics","Digital Tachometer","Torsen LSD"]},
{name:"Nissan 370Z",brand:"Nissan",emoji:"🔥",price:30090,year:2020,hp:332,torque:"270 lb-ft",engine:"3.7L V6",transmission:"6-Speed Manual / 7-Speed Auto",drivetrain:"RWD",top_speed:"155 mph",accel:"5.0s 0-60",fuel:"17/26 mpg",seats:2,type:"Sports Car",desc:"A pure, old-school sports car that provides an analog driving experience.",features:["SynchroRev Match","Carbon-Fiber Driveshaft","Viscous LSD","Sport Brakes"]},
{name:"Toyota GR Yaris",brand:"Toyota",emoji:"🏆",price:40000,year:2024,hp:257,torque:"266 lb-ft",engine:"1.6L Turbo 3-Cylinder",transmission:"6-Speed Manual",drivetrain:"AWD",top_speed:"143 mph",accel:"5.5s 0-60",fuel:"28 mpg",seats:4,type:"Hot Hatch",desc:"A homologation special born directly from the World Rally Championship.",features:["GR-FOUR AWD","Torsen Differentials","Carbon Fiber Roof","Circuit Pack"]},
{name:"Mazda RX-7",brand:"Mazda",emoji:"🌀",price:40000,year:2002,hp:276,torque:"231 lb-ft",engine:"1.3L Twin-Turbo Rotary",transmission:"5-Speed Manual",drivetrain:"RWD",top_speed:"155 mph",accel:"5.1s 0-60",fuel:"15/21 mpg",seats:2,type:"Sports Car",desc:"The legendary FD RX-7 featuring a high-revving twin-turbo rotary engine.",features:["Sequential Twin Turbos","Perfect 50:50 Weight Dist","Pop-Up Headlights","Lightweight Chassis"]},
{name:"Honda NSX",brand:"Honda",emoji:"⚔️",price:169500,year:2022,hp:600,torque:"492 lb-ft",engine:"3.5L Twin-Turbo V6 Hybrid",transmission:"9-Speed DCT",drivetrain:"AWD",top_speed:"191 mph",accel:"2.7s 0-60",fuel:"21/22 mpg",seats:2,type:"Supercar",desc:"An everyday hybrid supercar with razor-sharp handling and immense technology.",features:["SH-AWD System","Quiet Mode","Magnetorheological Dampers","Brembo Brakes"]},
{name:"Aston Martin Vantage",brand:"Aston Martin",emoji:"🦅",price:146980,year:2024,hp:503,torque:"505 lb-ft",engine:"4.0L Twin-Turbo V8",transmission:"8-Speed Auto",drivetrain:"RWD",top_speed:"195 mph",accel:"3.5s 0-60",fuel:"18/24 mpg",seats:2,type:"Sports Car",desc:"A beautifully aggressive British sports car with German muscle.",features:["Electronic Rear Differential","Adaptive Damping","Sport Plus Mode","Alcantara Interior"]},
{name:"Audi TT RS",brand:"Audi",emoji:"🏎️",price:73200,year:2023,hp:394,torque:"354 lb-ft",engine:"2.5L Turbo 5-Cylinder",transmission:"7-Speed S tronic",drivetrain:"AWD",top_speed:"174 mph",accel:"3.6s 0-60",fuel:"20/29 mpg",seats:4,type:"Sports Car",desc:"A baby R8 featuring a unique and glorious-sounding 5-cylinder engine.",features:["Quattro AWD","Magnetic Ride","Virtual Cockpit","RS Sport Exhaust"]},
{name:"Chevrolet Corvette Stingray",brand:"Chevrolet",emoji:"🏁",price:68300,year:2024,hp:490,torque:"470 lb-ft",engine:"6.2L V8",transmission:"8-Speed DCT",drivetrain:"RWD",top_speed:"194 mph",accel:"2.9s 0-60",fuel:"16/24 mpg",seats:2,type:"Sports Car",desc:"The legendary mid-engine sports car offering supercar performance at a fraction of the cost.",features:["Z51 Performance Package","Magnetic Ride Control","Performance Data Recorder","Removable Roof Panel"]},
{name:"Dodge Viper ACR",brand:"Dodge",emoji:"🐍",price:121395,year:2017,hp:645,torque:"600 lb-ft",engine:"8.4L V10",transmission:"6-Speed Manual",drivetrain:"RWD",top_speed:"177 mph",accel:"3.3s 0-60",fuel:"12/21 mpg",seats:2,type:"Track Car",desc:"An untamed, extreme track-focused monster with legendary aerodynamics.",features:["Extreme Aero Package","Carbon Ceramic Brakes","Adjustable Bilstein Shocks","Kumho Ecsta Tires"]},
{name:"Ford GT",brand:"Ford",emoji:"🏎️",price:500000,year:2022,hp:660,torque:"550 lb-ft",engine:"3.5L Twin-Turbo V6",transmission:"7-Speed DCT",drivetrain:"RWD",top_speed:"216 mph",accel:"3.0s 0-60",fuel:"12/18 mpg",seats:2,type:"Supercar",desc:"A Le Mans-winning supercar brought to the streets with incredible aerodynamics.",features:["Active Aerodynamics","Carbon Fiber Monocoque","Pushrod Suspension","Track Mode"]},
{name:"Jaguar F-Type R",brand:"Jaguar",emoji:"🐆",price:108500,year:2024,hp:575,torque:"516 lb-ft",engine:"5.0L Supercharged V8",transmission:"8-Speed Auto",drivetrain:"AWD",top_speed:"186 mph",accel:"3.5s 0-60",fuel:"16/24 mpg",seats:2,type:"Sports Car",desc:"A gorgeous sports car with one of the best exhaust notes in the industry.",features:["Electronic Active Diff","Configurable Dynamics","Meridian Audio","Switchable Active Exhaust"]},
{name:"Lotus Emira",brand:"Lotus",emoji:"🍃",price:77100,year:2024,hp:400,torque:"310 lb-ft",engine:"3.5L Supercharged V6",transmission:"6-Speed Manual",drivetrain:"RWD",top_speed:"180 mph",accel:"4.2s 0-60",fuel:"17/24 mpg",seats:2,type:"Sports Car",desc:"The last gasoline-powered Lotus, offering pure, analog driving engagement.",features:["Hydraulic Steering","Touring or Sport Suspension","Forged Alloy Wheels","KEF Audio"]},
{name:"Maserati MC20",brand:"Maserati",emoji:"🔱",price:215000,year:2024,hp:621,torque:"538 lb-ft",engine:"3.0L Twin-Turbo V6",transmission:"8-Speed DCT",drivetrain:"RWD",top_speed:"202 mph",accel:"2.9s 0-60",fuel:"15/25 mpg",seats:2,type:"Supercar",desc:"Maserati's return to the supercar arena with the innovative Nettuno V6 engine.",features:["Nettuno Pre-Chamber Combustion","Carbon Fiber Monocoque","Butterfly Doors","Sonus Faber Audio"]},
{name:"McLaren Senna",brand:"McLaren",emoji:"🏆",price:1000000,year:2019,hp:789,torque:"590 lb-ft",engine:"4.0L Twin-Turbo V8",transmission:"7-Speed SSG",drivetrain:"RWD",top_speed:"208 mph",accel:"2.8s 0-60",fuel:"14/19 mpg",seats:2,type:"Hypercar",desc:"The ultimate track-focused road car named after the legendary Ayrton Senna.",features:["Active Aero Wings","RaceActive Chassis","Gorilla Glass Doors","Carbon Ceramic Brakes"]},
{name:"Mercedes-Benz SLS AMG",brand:"Mercedes-Benz",emoji:"🦅",price:200000,year:2014,hp:583,torque:"479 lb-ft",engine:"6.2L V8",transmission:"7-Speed DCT",drivetrain:"RWD",top_speed:"197 mph",accel:"3.6s 0-60",fuel:"13/19 mpg",seats:2,type:"Supercar",desc:"A modern tribute to the classic 300SL with iconic gullwing doors and a massive V8.",features:["Gullwing Doors","AMG Ride Control","Carbon Fiber Driveshaft","Bang & Olufsen"]},
{name:"Porsche 718 Cayman GT4 RS",brand:"Porsche",emoji:"🏁",price:160700,year:2024,hp:493,torque:"331 lb-ft",engine:"4.0L Naturally Aspirated Flat-6",transmission:"7-Speed PDK",drivetrain:"RWD",top_speed:"196 mph",accel:"3.2s 0-60",fuel:"15/19 mpg",seats:2,type:"Sports Car",desc:"The most hardcore Cayman ever built, borrowing the 911 GT3 engine.",features:["Weissach Package","Carbon Fiber Intakes","Center-Lock Wheels","Clubsport Package"]},
{name:"Porsche 911 GT3 RS",brand:"Porsche",emoji:"🏆",price:241300,year:2024,hp:518,torque:"342 lb-ft",engine:"4.0L Naturally Aspirated Flat-6",transmission:"7-Speed PDK",drivetrain:"RWD",top_speed:"184 mph",accel:"3.0s 0-60",fuel:"14/18 mpg",seats:2,type:"Supercar",desc:"A race car for the road with advanced active aerodynamics and extreme downforce.",features:["DRS (Drag Reduction System)","Weissach Package","Magnesium Wheels","Adjustable Suspension from Wheel"]},
{name:"Alfa Romeo 4C",brand:"Alfa Romeo",emoji:"🍀",price:68000,year:2020,hp:237,torque:"258 lb-ft",engine:"1.75L Turbo I4",transmission:"6-Speed DCT",drivetrain:"RWD",top_speed:"160 mph",accel:"4.1s 0-60",fuel:"24/34 mpg",seats:2,type:"Sports Car",desc:"A pure, unassisted sports car built around a carbon fiber tub.",features:["Carbon Fiber Monocoque","Unassisted Steering","Akrapovic Exhaust","Race Mode"]},
{name:"Alpine A110",brand:"Alpine",emoji:"🇫🇷",price:75000,year:2024,hp:288,torque:"236 lb-ft",engine:"1.8L Turbo I4",transmission:"7-Speed DCT",drivetrain:"RWD",top_speed:"162 mph",accel:"4.4s 0-60",fuel:"34 mpg",seats:2,type:"Sports Car",desc:"A lightweight French sports car prioritizing agility and driving pleasure.",features:["Aluminum Chassis","Sabelt Bucket Seats","Brembo Brakes","Telemetrics System"]},
{name:"BMW M4 CSL",brand:"BMW",emoji:"🔥",price:140895,year:2023,hp:543,torque:"479 lb-ft",engine:"3.0L Twin-Turbo I6",transmission:"8-Speed Auto",drivetrain:"RWD",top_speed:"191 mph",accel:"3.6s 0-60",fuel:"16/23 mpg",seats:2,type:"Sports Car",desc:"A hardcore, lightweight version of the M4 designed for track supremacy.",features:["Carbon Fiber Bucket Seats","Laserlight Tail Lights","Titanium Exhaust","M Traction Control"]},
{name:"Ferrari 812 Superfast",brand:"Ferrari",emoji:"🐎",price:335000,year:2023,hp:789,torque:"530 lb-ft",engine:"6.5L Naturally Aspirated V12",transmission:"7-Speed DCT",drivetrain:"RWD",top_speed:"211 mph",accel:"2.8s 0-60",fuel:"12/16 mpg",seats:2,type:"Grand Tourer",desc:"The ultimate front-engine V12 grand tourer with ferocious power.",features:["Virtual Short Wheelbase 2.0","Side Slip Control","Ferrari Dynamic Enhancer","Aerodynamic Underbody"]},
{name:"Lamborghini Aventador SVJ",brand:"Lamborghini",emoji:"🐂",price:517770,year:2021,hp:759,torque:"531 lb-ft",engine:"6.5L Naturally Aspirated V12",transmission:"7-Speed ISR",drivetrain:"AWD",top_speed:"217+ mph",accel:"2.8s 0-60",fuel:"9/15 mpg",seats:2,type:"Supercar",desc:"The wildest iteration of the Aventador featuring advanced aerodynamics.",features:["ALA 2.0 Active Aero","Four-Wheel Steering","Carbon Fiber Monocoque","Magneto-Rheological Suspension"]},
{name:"Nissan Silvia S15",brand:"Nissan",emoji:"🇯🇵",price:30000,year:2002,hp:250,torque:"203 lb-ft",engine:"2.0L Turbo I4 (SR20DET)",transmission:"6-Speed Manual",drivetrain:"RWD",top_speed:"155 mph",accel:"5.4s 0-60",fuel:"20/28 mpg",seats:4,type:"Sports Car",desc:"A legendary Japanese domestic market drifting icon.",features:["Helical LSD","HICAS Rear Steering","Aero Package","Sport Suspension"]},
{name:"Toyota Celica GT-Four",brand:"Toyota",emoji:"ラリー",price:25000,year:1999,hp:251,torque:"223 lb-ft",engine:"2.0L Turbo I4 (3S-GTE)",transmission:"5-Speed Manual",drivetrain:"AWD",top_speed:"153 mph",accel:"5.9s 0-60",fuel:"22 mpg",seats:4,type:"Sports Car",desc:"Toyota's homologation rally legend from the 90s.",features:["Full-Time 4WD","Water-to-Air Intercooler","Super Strut Suspension","WRC Aero Elements"]},
{name:"Mitsubishi Lancer Evolution X",brand:"Mitsubishi",emoji:"🎌",price:37995,year:2015,hp:291,torque:"300 lb-ft",engine:"2.0L Turbo I4 (4B11T)",transmission:"5-Speed Manual / 6-Speed TC-SST",drivetrain:"AWD",top_speed:"155 mph",accel:"4.9s 0-60",fuel:"17/23 mpg",seats:5,type:"Sports Sedan",desc:"The final iteration of Mitsubishi's legendary rally-bred sedan.",features:["S-AWC System","Active Yaw Control","Brembo Brakes","Recaro Seats"]}
];

// Generator for 500 Sports Cars
function generateMockSportsCars(count) {
    const brands = [
        { name: "Porsche", emojis: ["🏁", "🐸"], models: ["911", "Cayman", "Panamera", "Taycan", "Macan", "Carrera", "GT2 RS", "Speedster"] },
        { name: "Ferrari", emojis: ["🐎", "🏎️"], models: ["F8", "Roma", "Portofino", "SF90", "812", "F12", "488", "458"] },
        { name: "Lamborghini", emojis: ["🐂", "🔥"], models: ["Huracán", "Aventador", "Urus", "Gallardo", "Murciélago", "Diablo", "Countach", "Revuelto"] },
        { name: "McLaren", emojis: ["🧡", "⚡"], models: ["720S", "570S", "600LT", "765LT", "Senna", "P1", "Artura", "GT"] },
        { name: "Aston Martin", emojis: ["🦅", "🍸"], models: ["Vantage", "DB11", "DBS", "Valhalla", "Valkyrie", "DBX", "Vanquish"] },
        { name: "Maserati", emojis: ["🔱"], models: ["MC20", "GranTurismo", "Ghibli", "Quattroporte", "Levante", "Alfieri"] },
        { name: "Bugatti", emojis: ["🔵", "💫"], models: ["Chiron", "Veyron", "Divo", "Centodieci", "Bolide", "Mistral"] },
        { name: "Koenigsegg", emojis: ["👻"], models: ["Jesko", "Agera RS", "Regera", "Gemera", "CCX", "One:1"] },
        { name: "Pagani", emojis: ["💨"], models: ["Huayra", "Zonda", "Utopia", "Imola"] },
        { name: "Audi", emojis: ["⭕"], models: ["R8", "RS7", "RS5", "RS3", "TT RS", "e-tron GT"] },
        { name: "BMW", emojis: ["🔵"], models: ["M3", "M4", "M5", "M8", "i8", "Z4", "M2"] },
        { name: "Mercedes-AMG", emojis: ["🌟"], models: ["GT", "GT63", "C63", "E63", "SL63", "G63", "ONE"] },
        { name: "Chevrolet", emojis: ["🇺🇸", "🏁"], models: ["Corvette Z06", "Corvette Stingray", "Camaro ZL1", "Corvette ZR1"] },
        { name: "Ford", emojis: ["🐎"], models: ["Mustang GT500", "GT", "Mustang Mach 1", "Mustang Dark Horse"] },
        { name: "Dodge", emojis: ["😈"], models: ["Viper", "Challenger Hellcat", "Charger Redeye", "Demon"] },
        { name: "Nissan", emojis: ["🔴", "🇯🇵"], models: ["GT-R NISMO", "Z", "370Z NISMO", "Silvia S15"] },
        { name: "Toyota", emojis: ["🚗", "🎌"], models: ["Supra GR", "GR86", "GR Yaris", "Celica GT-Four"] }
    ];

    const types = ["Sports Car", "Supercar", "Hypercar", "Grand Tourer", "Track Car", "Performance Coupe"];
    const engineTypes = ["Twin-Turbo V8", "Naturally Aspirated V10", "Twin-Turbo V6", "Naturally Aspirated V12", "Quad-Turbo W16", "Hybrid V8", "Electric Dual Motor", "Flat-6", "Supercharged V8"];
    const drivetrains = ["RWD", "AWD"];
    const transmissions = ["7-Speed DCT", "8-Speed Auto", "6-Speed Manual", "9-Speed DCT", "Single-Speed"];
    
    // Removed the static `images` array here since we use `carImages` dynamically now.

    for (let i = 0; i < count; i++) {
        const brandObj = brands[Math.floor(Math.random() * brands.length)];
        const model = brandObj.models[Math.floor(Math.random() * brandObj.models.length)];
        const edition = ["", " Edition", " S", " R", " SV", " Competizione", " Performante", " Track Pack"][Math.floor(Math.random() * 8)];
        const carName = `${brandObj.name} ${model}${edition} (#${i+1})`;
        
        if (cars.some(c => c.name === carName)) continue;

        const hp = Math.floor(Math.random() * (1200 - 300) + 300);
        const price = Math.floor(Math.random() * (3500000 - 50000) + 50000);
        const year = Math.floor(Math.random() * (2025 - 2015) + 2015);
        const accel = (Math.random() * (5.5 - 2.0) + 2.0).toFixed(1);
        const top_speed = Math.floor(Math.random() * (260 - 150) + 150);

        const newCar = {
            name: carName,
            brand: brandObj.name,
            emoji: brandObj.emojis[Math.floor(Math.random() * brandObj.emojis.length)],
            price: price,
            year: year,
            hp: hp,
            torque: Math.floor(hp * 0.9) + " lb-ft",
            engine: engineTypes[Math.floor(Math.random() * engineTypes.length)],
            transmission: transmissions[Math.floor(Math.random() * transmissions.length)],
            drivetrain: drivetrains[Math.floor(Math.random() * drivetrains.length)],
            top_speed: top_speed + " mph",
            accel: accel + "s 0-60",
            fuel: Math.floor(Math.random() * 20 + 10) + " mpg",
            seats: 2,
            type: types[Math.floor(Math.random() * types.length)],
            desc: `A stunning procedurally generated ${brandObj.name} delivering incredible performance.`,
            features: ["Carbon Fiber Aerodynamics", "Sport Exhaust", "Adaptive Damping", "Launch Control"].sort(() => 0.5 - Math.random()).slice(0, 3)
        };

        cars.push(newCar);
    }
}

// Generate 500 cars!
generateMockSportsCars(500);

const getImg = c => {
    if (carImages[c.name]) return carImages[c.name];
    
    // Generate a stable numeric seed from the car name and brand
    let hash = 0;
    const str = c.name + c.brand;
    for (let i = 0; i < str.length; i++) {
        hash = ((hash << 5) - hash) + str.charCodeAt(i);
        hash |= 0; // Convert to 32bit integer
    }
    const seed = Math.abs(hash);
    
    const prompt = encodeURIComponent(`${c.name} ${c.brand} realistic cinematic 4k car photography, professional automotive lighting, high detail, studio background`);
    return `https://image.pollinations.ai/prompt/${prompt}?width=800&height=600&nologo=true&seed=${seed}`;
};
const imgError = (el, emoji) => {
    if (el.timeout) clearTimeout(el.timeout);
    const parent = el.parentElement;
    if (parent) parent.innerHTML = `<div class="img-placeholder">${emoji}</div>`;
};
const setupImg = (el, emoji) => {
    // If image doesn't load in 6 seconds, show emoji
    el.timeout = setTimeout(() => {
        if (!el.classList.contains('loaded')) {
            imgError(el, emoji);
        }
    }, 6000);
};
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
            <div class="dropdown-item-icon">
                <img src="${getImg(c)}" alt="${c.name}" style="width:100%;height:100%;object-fit:cover;border-radius:8px;" 
                     loading="lazy"
                     onload="this.classList.add('loaded'); clearTimeout(this.timeout)"
                     onerror="imgError(this, '${c.emoji}')">
                <script>setupImg(document.currentScript.previousElementSibling, '${c.emoji}')</script>
            </div>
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
            <div class="car-card-img">
                <img src="${getImg(c)}" alt="${c.name}" 
                     loading="lazy"
                     onload="this.classList.add('loaded'); clearTimeout(this.timeout)"
                     onerror="imgError(this, '${c.emoji}')">
                <script>setupImg(document.currentScript.previousElementSibling, '${c.emoji}')</script>
            </div>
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
            <img src="${getImg(c)}" alt="${c.name}" class="modal-car-image" 
                 onload="this.classList.add('loaded')"
                 onerror="imgError(this, '${c.emoji}')">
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

function closeModal(){
    modalContent.style.animation = 'slideOutRight 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards';
    setTimeout(() => {
        modalOverlay.classList.add('hidden');
        modalContent.style.animation = '';
        document.body.style.overflow='';
    }, 350);
}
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

// Add Car Logic
const addCarBtn = document.getElementById('add-car-btn');
const addCarOverlay = document.getElementById('add-car-overlay');
const addModalClose = document.getElementById('add-modal-close');
const addCarForm = document.getElementById('add-car-form');

if (addCarBtn) {
    addCarBtn.addEventListener('click', () => {
        addCarOverlay.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    });

    addModalClose.addEventListener('click', () => {
        addCarOverlay.classList.add('hidden');
        document.body.style.overflow = '';
    });

    addCarOverlay.addEventListener('click', e => {
        if (e.target === addCarOverlay) {
            addCarOverlay.classList.add('hidden');
            document.body.style.overflow = '';
        }
    });

    addCarForm.addEventListener('submit', e => {
        e.preventDefault();
        
        const newCar = {
            name: document.getElementById('ac-name').value,
            brand: document.getElementById('ac-brand').value,
            emoji: document.getElementById('ac-emoji').value,
            price: Number(document.getElementById('ac-price').value),
            year: Number(document.getElementById('ac-year').value),
            hp: Number(document.getElementById('ac-hp').value),
            torque: "N/A",
            engine: "N/A",
            transmission: "N/A",
            drivetrain: "N/A",
            top_speed: "N/A",
            accel: "N/A",
            fuel: "N/A",
            seats: 4,
            type: document.getElementById('ac-type').value,
            desc: "Custom added car by user.",
            features: ["Custom"]
        };
        
        const imgUrl = document.getElementById('ac-img').value;
        
        cars.push(newCar);
        carImages[newCar.name] = imgUrl;
        
        addCarForm.reset();
        addCarOverlay.classList.add('hidden');
        document.body.style.overflow = '';
        
        // Show success
        searchInput.value = newCar.name;
        searchInput.dispatchEvent(new Event('input'));
        searchInput.focus();
    });
}

// ===== INTRO ANIMATION LOGIC =====
document.addEventListener("DOMContentLoaded", () => {
    const introScreen = document.getElementById('intro-screen');
    const speedNumber = document.getElementById('intro-speed');
    const speedGlow = document.querySelector('.speed-glow');
    const introNeedle = document.getElementById('intro-needle');
    const speedometerWrapper = document.querySelector('.speedometer-wrapper');
    const introFlash = document.getElementById('intro-flash');

    if (!introScreen) return;

    // Start revving after a short delay
    setTimeout(() => {
        speedometerWrapper.classList.add('revving');
        
        let currentSpeed = 0;
        const targetSpeed = 345; // Max speed KM/H
        const duration = 1500; // 1.5 seconds to redline
        const interval = 20;
        const step = (targetSpeed / duration) * interval;

        // Animate Gear
        const gearSpan = document.querySelector('.gear-indicator span');
        let currentGear = 1;
        const gearInterval = setInterval(() => {
            if(currentGear < 7) {
                currentGear++;
                gearSpan.textContent = currentGear;
            }
        }, duration / 6);

        const speedInterval = setInterval(() => {
            currentSpeed += step;
            
            // Non-linear acceleration for realism
            let progress = currentSpeed / targetSpeed;
            let easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
            
            if (currentSpeed >= targetSpeed) {
                currentSpeed = targetSpeed;
                easeProgress = 1;
                clearInterval(speedInterval);
                clearInterval(gearInterval);
                
                // Hit redline: Trigger flash and hide intro
                setTimeout(() => {
                    introFlash.classList.add('active');
                    setTimeout(() => {
                        introScreen.style.opacity = '0';
                        introScreen.style.transform = 'scale(1.1)';
                        setTimeout(() => {
                            introScreen.remove();
                        }, 800);
                    }, 150);
                }, 200);
            }
            
            // Update Number
            speedNumber.textContent = Math.floor(targetSpeed * easeProgress);
            
            // Update Glow (Dashoffset from 400 down to 0)
            speedGlow.style.strokeDashoffset = 400 - (400 * easeProgress);
            
            // Update Needle Rotation (-135 to +135 degrees = 270 degree sweep)
            const rotation = -135 + (270 * easeProgress);
            introNeedle.style.transform = `rotate(${rotation}deg)`;
            
        }, interval);
    }, 500);
});
