# Local setup
```bash
npm install
npm run build
npm run dev
```
Open `http://localhost:3000`.

# GitHub deployment
```bash
git add .
git commit -m "Integrate HVAC Air Distribution Simulator"
git push
```
Vercel will deploy automatically when the repository is connected.

# Remaining engineering simplifications
- The velocity field remains a preliminary empirical approximation, not CFD.
- The 3D workspace remains isometric rather than a full physics-based 3D engine.
- Manufacturer performance tables must be user-entered; certified data is never fabricated.
- Advanced polygon/L-shaped geometry and full CAD constraint solving remain future enhancements.
- Final selection must be checked against manufacturer data, detailed load calculations, commissioning measurements, and engineer approval.
