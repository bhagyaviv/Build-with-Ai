// --- Page Navigation Routing ---
function switchPage(pageNumber) {
    // Toggle active tab buttons
    document.querySelectorAll('.nav-item').forEach(btn => btn.classList.remove('active'));
    document.getElementById(`tab-btn-${pageNumber}`).classList.add('active');

    // Toggle active page views
    document.querySelectorAll('.page-view').forEach(view => view.classList.remove('active'));
    document.getElementById(`page-${pageNumber}`).classList.add('active');

    // Update subtitle text based on page
    const subtitle = document.getElementById('page-subtitle');
    if (pageNumber === 1) {
        subtitle.innerText = "Real-time demographic analysis, emissions simulator, and technology optimization metrics";
    } else {
        subtitle.innerText = "Material specifications, engineering blueprint, and before-vs-after optimization telemetry";
        // Trigger chart rendering on page 2 load
        renderImpactChart();
    }
}

// --- Demographic Corridor Map Interactions ---
const hotspotData = {
    siltara: {
        title: "Siltara Industrial Zone (Phase I & II)",
        aqi: 320,
        aqiClass: "danger",
        type: "Fly Ash & Steel Clinker Hub",
        desc: "Raipur's largest industrial estate housing sponge iron plants, rolling mills, and ferro-alloy units. Over 12,000 heavy commercial trucks transit daily. Loose bulk carriage of coal and dry ash creates extreme PM10 dust corridors affecting 45,000+ residents.",
        respCases: "14,200/yr",
        spillage: "22.4 Tonnes/day"
    },
    urla: {
        title: "Urla Industrial Area",
        aqi: 290,
        aqiClass: "danger",
        type: "Iron Ore & Silica Handling Hub",
        desc: "A highly congested industrial cluster near Raipur. Heavy tippers carrying iron ore fines from mines dump dry particulate matter directly onto connecting roads, causing constant dust resuspension by local traffic.",
        respCases: "11,800/yr",
        spillage: "16.8 Tonnes/day"
    },
    tatibandh: {
        title: "Tatibandh Bypass Corridor (NH-53)",
        aqi: 260,
        aqiClass: "warning",
        type: "National Highway Transit bottleneck",
        desc: "A critical transportation junction for inter-state mining vehicles. Congestion and vehicle acceleration profiles exacerbate rear-gate spillage of coal slag and mineral slurry onto road lanes.",
        respCases: "9,400/yr",
        spillage: "12.1 Tonnes/day"
    },
    kumhari: {
        title: "Kumhari Transit Belt",
        aqi: 190,
        aqiClass: "medium",
        type: "Clay & Refractory Transit Corridor",
        desc: "A bridge zone between Raipur and Durg-Bhilai. Sand, brick materials, and clay transport without covers often leads to steady particulate drift into local agricultural lands.",
        respCases: "4,600/yr",
        spillage: "6.3 Tonnes/day"
    },
    bhilai: {
        title: "Bhilai Steel Plant Corridor",
        aqi: 210,
        aqiClass: "warning",
        type: "BSP Raw Material Intake Route",
        desc: "Dedicated logistics path for iron ore, coke, and limestone feedstocks. Unsealed rear tailgates on dumper trucks allow fine ore dust to sieve onto municipal avenues, leading to dense dark-dust layering.",
        respCases: "8,900/yr",
        spillage: "14.5 Tonnes/day"
    }
};

function selectHotspot(id) {
    const data = hotspotData[id];
    if (!data) return;

    // Update map active states
    document.querySelectorAll('.map-hotspot').forEach(hotspot => {
        hotspot.classList.remove('selected');
    });
    const clickedHotspot = document.querySelector(`.map-hotspot[data-id="${id}"]`);
    if (clickedHotspot) clickedHotspot.classList.add('selected');

    // Update Info Box details
    document.getElementById('hotspot-title').innerText = data.title;
    document.getElementById('hotspot-desc').innerText = data.desc;
    document.getElementById('hotspot-resp').innerText = data.respCases;
    document.getElementById('hotspot-spill').innerText = data.spillage;

    // Set AQI badge class
    const aqiBadge = document.getElementById('hotspot-aqi-badge');
    aqiBadge.innerText = `AQI ${data.aqi}`;
    aqiBadge.className = `badge ${data.aqiClass === 'danger' ? 'danger' : data.aqiClass === 'warning' ? 'warning' : 'info'}`;

    // Set Type badge
    document.getElementById('hotspot-type-badge').innerText = data.type;
}

// --- Vehicle Emission Simulator Logic ---
function updateSpeedVal(val) {
    document.getElementById('speed-val').innerText = val;
    
    // Adjust wheel spin speed via CSS variables
    const spinDuration = Math.max(0.2, 2.5 - (val / 30)) + 's';
    document.querySelectorAll('.tire-wheel').forEach(wheel => {
        wheel.style.animation = `spinTire ${spinDuration} linear infinite`;
    });

    calculateEmissions();
}

function calculateEmissions() {
    const cargo = document.getElementById('sim-cargo').value;
    const speed = parseFloat(document.getElementById('sim-speed').value);
    const tarp = document.getElementById('sim-tarp').value;
    const gate = document.getElementById('sim-gate').value;

    // Base Emission Factor (g/km) at 40 km/h for open bed
    const baseEF = {
        'iron-ore': 45,
        'coal': 35,
        'clinker': 25,
        'fly-ash': 55
    };

    // Speed scales dust erosion exponentially (US EPA AP-42 wind tunnel studies)
    const speedFactor = Math.pow(speed / 40, 1.8);

    // Cover reduction coefficients
    const tarpCoeff = {
        'none': 1.0,
        'jute': 0.50, // reduces by 50%
        'normal-pvc': 0.15 // reduces by 85%
    };

    // Tailgate seal coefficients (escapes through gaps & low seal points)
    const gateCoeff = {
        'no-seal': 1.0,
        'worn': 0.60,
        'gaps': 0.80
    };

    // Combined fugitive dust factor (g/km)
    const totalEF = baseEF[cargo] * speedFactor * tarpCoeff[tarp] * gateCoeff[gate];
    
    // Transit loss on typical 40km haul (Raipur - Bhilai corridor)
    // Extra multiplier represents vibration spillage + aerodynamic lift
    const totalLossKg = (totalEF * 40 * 1.35) / 1000;

    // Fine brackets based on emission severity
    let fineVal = "₹0";
    if (totalEF > 30) {
        fineVal = "₹25,000";
    } else if (totalEF > 15) {
        fineVal = "₹10,000";
    } else if (totalEF > 5) {
        fineVal = "₹5,000";
    }

    // Update Outputs in UI
    document.getElementById('out-emission-rate').innerText = totalEF.toFixed(1) + " g/km";
    document.getElementById('out-transit-loss').innerText = totalLossKg.toFixed(1) + " kg";
    document.getElementById('out-fine').innerText = fineVal;

    // Adjust dust particles visual size/speed in SVG
    const dustParticles = document.querySelectorAll('.dust-particle');
    const scale = Math.min(1.8, Math.max(0.3, totalEF / 20));
    const delay = Math.max(0.1, 0.8 - (speed / 100));
    
    dustParticles.forEach(particle => {
        particle.style.transform = `scale(${scale})`;
        particle.style.animationDuration = `${delay}s`;
    });

    // Control visibility of dust trails based on controls
    const tarpTrail = document.getElementById('dust-trail-tarp');
    const gateTrail = document.getElementById('dust-trail-gate');
    
    if (tarp === 'none') {
        tarpTrail.style.display = 'block';
        tarpTrail.style.stroke = 'rgba(255, 255, 255, 0.4)';
    } else if (tarp === 'jute') {
        tarpTrail.style.display = 'block';
        tarpTrail.style.stroke = 'rgba(255, 255, 255, 0.15)';
    } else {
        tarpTrail.style.display = 'none';
    }

    if (gate === 'no-seal') {
        gateTrail.style.display = 'block';
        gateTrail.style.stroke = 'rgba(255, 0, 85, 0.4)';
    } else if (gate === 'worn') {
        gateTrail.style.display = 'block';
        gateTrail.style.stroke = 'rgba(255, 0, 85, 0.2)';
    } else {
        gateTrail.style.display = 'none';
    }
}

// --- Page 2: Before vs. After Charts ---
let myChart = null;

function renderImpactChart() {
    const ctx = document.getElementById('impactChart').getContext('2d');
    
    if (myChart) {
        myChart.destroy();
    }

    myChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Iron Ore Fines', 'Coal Dust', 'Clinker/Cement', 'Fly Ash'],
            datasets: [
                {
                    label: 'Unoptimized Cargo Loss (g/km)',
                    data: [45.0, 35.0, 25.0, 55.0],
                    backgroundColor: 'rgba(255, 0, 85, 0.65)',
                    borderColor: 'rgb(255, 0, 85)',
                    borderWidth: 1.5
                },
                {
                    label: 'Optimized Cargo Loss (g/km)',
                    data: [0.6, 0.5, 0.3, 0.8],
                    backgroundColor: 'rgba(16, 185, 129, 0.65)',
                    borderColor: 'rgb(16, 185, 129)',
                    borderWidth: 1.5
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    labels: {
                        color: '#cbd5e1',
                        font: { family: 'Inter', size: 10 }
                    }
                }
            },
            scales: {
                x: {
                    grid: { color: 'rgba(255, 255, 255, 0.05)' },
                    ticks: { color: '#cbd5e1', font: { family: 'Inter', size: 10 } }
                },
                y: {
                    grid: { color: 'rgba(255, 255, 255, 0.05)' },
                    ticks: { color: '#cbd5e1', font: { family: 'Inter', size: 10 } },
                    title: {
                        display: true,
                        text: 'Fugitive Dust (g/km)',
                        color: '#cbd5e1',
                        font: { family: 'Inter', size: 10 }
                    }
                }
            }
        }
    });
}

// --- IoT Mock Fleet Telemetry Simulator ---
const initialFleet = [
    { id: "CG-04-JD-1024", cargo: "Coal Fines", speed: 52, route: "Bhilai ➔ Siltara", status: "Alarm: Open Bed", pm: 245, colorClass: "text-red", alertClass: "alert-active" },
    { id: "CG-07-ML-8854", cargo: "Iron Ore Fines", speed: 45, route: "Dalli-Rajhara ➔ BSP", status: "EPDM Sealed (Compliant)", pm: 1.8, colorClass: "text-green", alertClass: "compliant" },
    { id: "CG-04-HE-3030", cargo: "Fly Ash", speed: 38, route: "Siltara ➔ Urla", status: "Misting Active (Compliant)", pm: 0.9, colorClass: "text-green", alertClass: "compliant" },
    { id: "CG-08-AB-9922", cargo: "Clinker Cement", speed: 61, route: "Bhatapara ➔ Durg", status: "Alarm: Unsealed Gate", pm: 184, colorClass: "text-red", alertClass: "alert-active" },
    { id: "CG-04-KT-4040", cargo: "Coal Fines", speed: 42, route: "Raipur Bypass (NH-53)", status: "EPDM Sealed (Compliant)", pm: 1.2, colorClass: "text-green", alertClass: "compliant" }
];

function updateFleetList() {
    const listContainer = document.getElementById('iot-fleet-list');
    if (!listContainer) return;

    listContainer.innerHTML = '';
    initialFleet.forEach(truck => {
        // Generate minor random fluctuations in telemetry speed & PM
        if (truck.alertClass === 'alert-active') {
            truck.speed = Math.floor(Math.min(75, Math.max(30, truck.speed + (Math.random() * 4 - 2))));
            truck.pm = parseFloat(Math.min(300, Math.max(120, truck.pm + (Math.random() * 10 - 5))).toFixed(1));
        } else {
            truck.speed = Math.floor(Math.min(65, Math.max(25, truck.speed + (Math.random() * 2 - 1))));
            truck.pm = parseFloat(Math.max(0.4, truck.pm + (Math.random() * 0.4 - 0.2)).toFixed(1));
        }

        const item = document.createElement('div');
        item.className = `fleet-item ${truck.alertClass}`;
        item.innerHTML = `
            <div class="fleet-col vehicle-id">${truck.id}</div>
            <div class="fleet-col route">${truck.route}</div>
            <div class="fleet-col cargo-type text-slate">${truck.cargo}</div>
            <div class="fleet-col speed text-white font-semibold">${truck.speed} km/h</div>
            <div class="fleet-col status-text ${truck.colorClass}">
                <i class="fa-solid ${truck.alertClass === 'alert-active' ? 'fa-triangle-exclamation' : 'fa-circle-check'}"></i> 
                ${truck.pm} mg/m³
            </div>
        `;
        listContainer.appendChild(item);
    });
}

// --- Initialize Dashboard ---
window.onload = function() {
    // Select Siltara hotspot as default
    selectHotspot('siltara');

    // Run first emission calculation
    calculateEmissions();

    // Start IoT mock fleet updates every 2 seconds
    setInterval(updateFleetList, 2000);
    updateFleetList();
};
