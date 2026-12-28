/* ── PICTURES ── */
const PICS = {
  "research-climate-neighborhood": { "layout": "rows", "rows": [
    [{"src": "/images/research-climate-neighborhood-1.gif", "w": 508, "h": 290, "alt": "Annual solar radiation simulation of a compact neighbourhood in Aswan, Egypt, beside its grey massing model"}]
  ] },
  "research-earthen-3d": { "layout": "side", "rows": [
    [{"src": "/images/research-earthen-3d-1.webp", "w": 1230, "h": 1080, "alt": "Printed cob prototype with a curved wall"}],
    [{"src": "/images/research-earthen-3d-2.webp", "w": 1039, "h": 1176, "alt": "Printed cob prototype of a window frame"}],
    [{"src": "/images/research-earthen-3d-3.webp", "w": 1180, "h": 760, "alt": "Design for a self-shading cob wall with diamond openings", "original": "/images/research-earthen-3d-3-original.webp"},
     {"src": "/images/research-earthen-3d-4.webp", "w": 1200, "h": 766, "alt": "Simulation of the robot arm following the printing path", "original": "/images/research-earthen-3d-4-original.webp"}]
  ] },
  "research-msme-comfort": { "layout": "rows", "rows": [
    [{"src": "/images/research-msme-comfort-1.webp", "w": 1500, "h": 607, "alt": "Energy model and thermal zones of a small industrial building in Egypt, beside a photo of the workplace"}]
  ] },
  "teaching-design-studio": { "layout": "rows", "rows": [
    [{"src": "/images/teaching-design-studio-1.webp", "w": 1500, "h": 959, "alt": "Student section drawing of a stacked modular waterside building, MArch design studio", "original": "/images/teaching-design-studio-1-original.webp"}],
    [{"src": "/images/teaching-design-studio-2.webp", "w": 1115, "h": 793, "alt": "Student model of a timber housing tower with planted terraces, lit to cast a shadow"}],
    [{"src": "/images/teaching-design-studio-3.webp", "w": 602, "h": 257, "alt": "Axonometric drawings of a student building and its unit types", "original": "/images/teaching-design-studio-3-original.webp"}]
  ] },
  "teaching-design-research": { "layout": "rows", "rows": [
    [{"src": "/images/teaching-design-research-1.webp", "w": 1143, "h": 2048, "alt": "Student floor plan variations and daylight simulations above a photo of the project exhibition"},
     {"src": "/images/teaching-design-research-2.webp", "w": 825, "h": 2048, "alt": "Woven, wave-like 3D surface from a design research project"}]
  ] },
  "teaching-computational-masters": { "layout": "rows", "rows": [
    [{"src": "/images/teaching-computational-masters-1.webp", "w": 1472, "h": 688, "alt": "Generated street network laid over a physical city model, computational architecture masters"}]
  ] },
  "teaching-pg-supervision": { "layout": "rows", "rows": [
    [{"src": "/images/teaching-pg-supervision-1.webp", "w": 1500, "h": 769, "alt": "Grid of generated triangulated design variations from postgraduate research", "original": "/images/teaching-pg-supervision-1-original.webp"}]
  ] },
  "teaching-physical-computing": { "layout": "rows", "rows": [
    [{"src": "/images/teaching-physical-computing-1.webp", "w": 735, "h": 495, "alt": "Student wheeled robot with breadboard and wiring, side view"},
     {"src": "/images/teaching-physical-computing-2.webp", "w": 735, "h": 495, "alt": "Student wheeled robot with distance sensor, front view"}],
    [{"src": "/images/teaching-physical-computing-3.webp", "w": 490, "h": 669, "alt": "Reel of dark thread hanging above a workbench"},
     {"src": "/images/teaching-physical-computing-4.webp", "w": 488, "h": 668, "alt": "Screws standing upright on a workbench"},
     {"src": "/images/teaching-physical-computing-5.webp", "w": 470, "h": 662, "alt": "Robot arm above a workbench"}]
  ] },
  "el-max": { "layout": "side", "rows": [
    [{"src": "/images/el-max-1.webp", "w": 285, "h": 486, "alt": "El-Max waterfront houses with a fishing boat"}],
    [{"src": "/images/el-max-2.webp", "w": 314, "h": 506, "alt": "Watercolour sketch of the proposal seen from the water"}],
    [{"src": "/images/el-max-3.webp", "w": 407, "h": 498, "alt": "Competition board with plans, sections and a photo of residents"}]
  ] },
  "commercial": { "layout": "rows", "rows": [
    [{"src": "/images/commercial-1.webp", "w": 1011, "h": 566, "alt": "Aerial view of the commercial and entertainment complex"}],
    [{"src": "/images/commercial-2.webp", "w": 291, "h": 162, "alt": "Digital study model of the complex, entrance side"},
     {"src": "/images/commercial-3.webp", "w": 304, "h": 160, "alt": "Digital study model of the complex, central building"},
     {"src": "/images/commercial-4.webp", "w": 285, "h": 166, "alt": "Digital study model of the complex, shaded walkway"}]
  ] },
  "smart-schools": { "layout": "rows", "rows": [
    [{"src": "/images/smart-schools-1.webp", "w": 1096, "h": 482, "alt": "White model render of the Egyptian Smart Schools prototype"}]
  ] },
  "beirut": { "layout": "rows", "rows": [
    [{"src": "/images/beirut-1.webp", "w": 688, "h": 378, "alt": "Night view of the House of Arts and Cultures"}],
    [{"src": "/images/beirut-2.webp", "w": 482, "h": 364, "alt": "Section A-A through the theatre and galleries"},
     {"src": "/images/beirut-3.webp", "w": 255, "h": 208, "alt": "Aerial photo of the site"}],
    [{"src": "/images/beirut-4.webp", "w": 198, "h": 220, "alt": "Ground floor plan"},
     {"src": "/images/beirut-5.webp", "w": 226, "h": 186, "alt": "Massing model, first view"},
     {"src": "/images/beirut-6.webp", "w": 210, "h": 170, "alt": "Massing model, second view"}],
    [{"src": "/images/beirut-7.webp", "w": 488, "h": 136, "alt": "Concept diagrams: exhibition, theatre and workshops"}]
  ] },
  "elearning": { "layout": "rows", "rows": [
    [{"src": "/images/elearning-1.webp", "w": 1100, "h": 800, "alt": "Master plan, geometric studies and night view for the Egyptian E-learning University competition", "original": "/images/elearning-1-original.webp"}]
  ] },
  "ramses-square": { "layout": "rows", "rows": [
    [{"src": "/images/ramses-square-1.webp", "w": 516, "h": 302, "alt": "Park and landscape proposal over Ramses Square"}],
    [{"src": "/images/ramses-square-2.webp", "w": 1082, "h": 143, "alt": "Long section through the square"}],
    [{"src": "/images/ramses-square-3.webp", "w": 320, "h": 180, "alt": "Aerial view of the proposed park"},
     {"src": "/images/ramses-square-4.webp", "w": 243, "h": 152, "alt": "Street-level view under the trees"}],
    [{"src": "/images/ramses-square-5.webp", "w": 288, "h": 278, "alt": "Movement, land use and concept diagrams"}]
  ] },
  "king-faisal": { "layout": "rows", "rows": [
    [{"src": "/images/king-faisal-1.webp", "w": 1600, "h": 703, "alt": "Section drawing of King Faisal University Hospital with planted terraces"}]
  ] }
};
