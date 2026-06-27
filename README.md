# Raipur-Bhilai Heavy Vehicle Dust Optimization Dashboard

An interactive, high-fidelity web dashboard designed to model, analyze, and optimize fugitive dust emissions from heavy cargo vehicles (e.g., dumpers, tippers) in the Raipur-Bhilai industrial corridor, Chhattisgarh, India.

Built with a premium dark black-and-blue theme, this application serves as a technology and material science solution blueprint to address the critical AQI and particulate matter (PM10/PM2.5) challenges in the region.

## Live Demo (GitHub Pages Deployment)
Once deployed to GitHub Pages, the live demo of this dashboard can be accessed at:
`https://<your-username>.github.io/truck-dust-optimizer/`

## Key Features

1. **Page 1: Corridor Pain Points & Demographic Map**
   - **Interactive Map**: SVG-based map of Chhattisgarh outlining the high-pollution transport corridor from Dalli-Rajhara/Bhilai Steel Plant through Kumhari and Tatibandh Bypass to Urla and Siltara Industrial Zones.
   - **Demographic Overlay**: Displays real-time AQI levels, respiratory morbidity stats, and road spillage metrics for each hotspot.
   - **Fugitive Dust Simulator**: Built on US EPA AP-42 wind erosion physics formulas, simulating cargo spillage (in kg) and PM emissions based on cargo type, speed, tarp cover material, and tailgate seal quality.

2. **Page 2: Technology Solution & Efficacy Comparison**
   - **Existing vs. Optimized Metrics**: A direct quantitative comparison of unoptimized vs. optimized logistics (98%+ dust reduction).
   - **Chart.js Visualization**: Side-by-side comparative analysis of emissions (g/km) across regional cargos: Iron Ore, Coal, Clinker, and Fly Ash.
   - **Material Specifications**: Highlighting EPDM double-bulb gaskets, pneumatic latch compressors, micro-misting arrays, and aerodynamic deflectors.
   - **IoT Fleet Compliance Monitor**: Simulates live telemetry feed for active dumper fleets along NH-53.

## How to Run Locally

1. Clone this repository:
   ```bash
   git clone https://github.com/<your-username>/truck-dust-optimizer.git
   cd truck-dust-optimizer
   ```

2. Start a local server (e.g., using Python):
   ```bash
   python -m http.server 8000
   ```

3. Open your browser and navigate to:
   ```
   http://localhost:8000
   ```

## Deploying to GitHub Pages

1. Create a new repository on GitHub named `truck-dust-optimizer`.
2. Push this local repository to GitHub:
   ```bash
   git remote add origin https://github.com/<your-username>/truck-dust-optimizer.git
   git branch -M main
   git push -u origin main
   ```
3. Go to the repository settings on GitHub:
   - Click on the **Settings** tab.
   - Under the "Code and automation" section in the left sidebar, click **Pages**.
   - Under **Build and deployment**, select **Deploy from a branch** as the source.
   - Select the `main` branch and `/ (root)` folder, then click **Save**.
   - Your site will be live at `https://<your-username>.github.io/truck-dust-optimizer/` within a few minutes!
