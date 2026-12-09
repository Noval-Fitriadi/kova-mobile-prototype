## Background & UX Challenge

Buying a flagship smartphone often requires hours of comparing technical jargon (chipsets, camera apertures, battery specs) and dealing with rigid courier schedules. **Kova** was designed around a specific user persona:

* **Target Persona:** Ali, a mid-30s manager leading a large team in Semarang with a hectic daily schedule.
* **Core Pain Points:** As a first-time buyer of this product line, he lacks the time to research technical specifications and needs flexible delivery windows outside standard office hours.

---

## Key UX Solutions

* **30-Second Quick Finder:** Replaces overwhelming spec filters with a 3-step scenario quiz (*primary usage, daily priority, and budget tier*) that narrows down the top 2–3 best-matched devices.
* **Benefit-First Product Detail:** Translates hardware specs into tangible everyday value (e.g., *"14 Hours Nonstop Video Calls"*, *"80% Charge in 20 Minutes"*) with interactive color and storage selection on a single screen.
* **Express Checkout & Scheduled VIP Delivery:** Features tailored courier time-slot selection for the Semarang area (including evening delivery windows from `19.00 – 21.00 WIB` after work hours) and instant payment options.
* **First-Time Buyer Quick Setup:** Includes a 3-step data migration guide directly inside the live order tracking screen to ensure a smooth onboarding experience.

---

## Design & Engineering Workflow

This project bridges UI/UX design and front-end prototyping using an AI-assisted design-to-code pipeline:

1. **UI/UX Architecture (Figma):** Built on a `393 × 852 px` mobile grid using **Executive Minimalist** visual direction (`#FFFFFF` / `#F4F5F7` surfaces, `#18181B` primary contrast, and `#059669` status accents) with strict Auto Layout and semantic layer naming.
2. **Design-to-Code Sync (Figcraft MCP):** Connected Figma directly to **Antigravity IDE** via Figcraft MCP to synchronize layout tokens and screen structures.
3. **Interactive Prototyping (React + Tailwind CSS):** Implemented state-driven quiz filtering, dynamic pricing updates, interactive hardware color previews, and delivery slot scheduling.

---

## Kova  Guided Smartphone E-Commerce Prototype
<img width="6066" height="1704" alt="kova facelift" src="https://github.com/user-attachments/assets/c3744bf5-5e68-4475-a5c3-3fba8051e275" />



## Project Structure

```text
kova-mobile-prototype/
├── public/              # Static assets & device renders
├── src/
│   ├── components/      # Modular mobile UI screens & hardware render components
│   ├── data/            # Mock product catalog & Semarang delivery slot schedules
│   ├── App.jsx          # Interactive happy-path state & screen navigation
│   └── main.jsx         # Application entry point
├── index.html
└── package.json
