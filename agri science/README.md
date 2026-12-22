# Vanachara — AI-Enabled Smart Crop Protection System (AS01)

An AI-powered, zero-harm crop protection system designed to predict and deter wild animal intrusions (especially wild pigs/boars) near agricultural fields and forest boundaries.

## 🌿 Overview & Key Features

- **Real-Time Vision & Canvas Simulator**: Bounding-box animal detection simulator with night vision and thermal camera view toggles.
- **Eco-Friendly Dynamic Audio Deterrent**: Web Audio API synthesizer emitting randomized ultrasonic sweeps (18kHz - 22kHz) and dynamic predator calls to prevent habituation.
- **AI Intrusion Risk Predictor**: Calculates live intrusion risk based on time of day, moon visibility, sugarcane crop maturity, and proximity to forest borders.
- **Farmer Device Management**: Register new field cameras, PIR motion sensors, and acoustic speakers with signal handshake diagnostics and interactive farm grid placement.

## 🛠️ Project Structure

```
├── index.html     # Main Vanachara AgriShield AI Dashboard & Proposal
├── styles.css     # Minimal White Three-Color CSS Design System
├── app.js         # AI Engine, Web Audio Synthesizer, & Device Manager
└── README.md      # Project Documentation
```

## 🚀 Running Locally

No heavy framework or installation required. Simply start a static server in the project directory:

```bash
python -m http.server 3000
```

Then open your browser to `http://localhost:3000`.
