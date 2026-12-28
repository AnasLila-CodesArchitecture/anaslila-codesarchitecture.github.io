/* ── PAGE CONTENT: edit text here ── */
const pages = {
  bio: {
    parent: 'landing', title: 'Anas Lila', year: 'PROFILE', inst: 'COMPUTATIONAL ARCHITECT · RESEARCHER · EDUCATOR',
    text: [
      'Dr Anas Lila is a computational architect and Senior Lecturer in Computational Methods of Architecture at UWE Bristol. His research and teaching use data-driven design, prototyping and proof-of-concept testing to support net zero architecture, through lower energy use and lower-carbon materials.',
      'His PhD at the Welsh School of Architecture, Cardiff University (2021), examined the link between building energy and urban heat. He combines environmental simulation, optimisation and machine learning, including surrogate models that can speed up feedback in early design. He has applied these methods to neighbourhood design and, in a project presented at COP27, to small workplaces in Egypt.',
      'He also leads a UWE Bristol project on robotic 3D printing with cob, a mix of clay, hemp shiv and water. The project uses prototypes to test how window openings could be designed and printed in earth. He is a certified KUKA programmer and has led three funded research projects as Principal Investigator.',
      'In his MArch studio, students work with contexts in the Global South as part of a global and inclusive approach to architectural practice, in line with Architects Registration Board (ARB) requirements. He has also published on AI in design studio teaching. He trained in Egypt, practised across the MENA region, and is a Fellow of the Higher Education Academy.'
    ],
    pull: 'Digitisation is most meaningful as a pathway to sustainability and environmental performance, rather than as technological advancement alone.',
    tags: ['DATA-DRIVEN DESIGN','PROTOTYPING','PROOF OF CONCEPT','ENVIRONMENTAL SIMULATION','OPTIMISATION','SURROGATE MODELS','ROBOTIC 3D PRINTING','INCLUSIVE PRACTICE']
  },

  /* ── RESEARCH SECTION DATA ───────────────────────────────────────────── */
  'research-overview': {
    parent: 'research', tag: '01A · RESEARCH', label: 'RESEARCH', title: 'Research Overview', year: '2014 – 2026', inst: 'CARDIFF UNIVERSITY / UWE BRISTOL',
    text: [
      'My research focuses on data-driven design, environmental simulation, machine learning, climate-responsive neighbourhood design, and 3D-printed earthen construction.',
      'The work brings energy, daylight, ventilation, carbon, and thermal comfort feedback into early-stage design thinking through parametric simulation, optimisation, artificial neural networks, graph neural networks, and fabrication-based research.'
    ],
    outputTitle: 'SELECTED OUTPUTS',
    outputs: [
      'Lila, A. & Zigure, S. (2024). AI as a Facility for Sustainability: Digital Design Studio Education\'s Prospects and Challenges. The Plan Journal, 8(2).',
      'Khalil, A., Lila, A. & Ashraf, N. (2023). Optimization and Prediction of Different Building Forms for Thermal Energy Performance in Cairo Using Genetic Algorithm and Machine Learning. Computation, 11, 192. doi:10.3390/computation11100192.',
      'Dabaieh, M. & Lila, A. (2025). Circular In, Circular Out: Applying Circular Design in a Pop-Up Public Building in Lund. Circular Building Sector Conference (CBSC 2025).',
      'Lila, A. (2023). Data-Driven Neighbourhood Design: A Proof of Concept for Optimising Neighbourhood Geometry Based on Direct Solar Radiation. 18th International IBPSA Conference, Shanghai, China.',
      'Lila, A., Sharmin, T., Khalil, A., Ismaeel, W.S.E., Karram, M., Ewida, S. & Zacharia, M.M.A. (2023). Thermal Comfort Study in MSMEs in Cairo Using Onsite Measurements and Optimization Algorithm. 18th International IBPSA Conference, Shanghai, China.'
    ],
    tags: ['DATA-DRIVEN DESIGN','ENVIRONMENTAL SIMULATION','AI IN DESIGN','THERMAL COMFORT','CIRCULAR DESIGN']
  },
  'research-climate-neighborhood': {
    parent: 'research', tag: 'R01 · RESEARCH', label: 'RESEARCH', title: 'Climate Responsive Neighbourhood Design', year: '2014 – 2025', inst: 'CARDIFF UNIVERSITY / UWE BRISTOL',
    text: [
      'This research strand develops tools and frameworks that integrate metrics of energy, daylight, ventilation, carbon, and environmental performance directly into design thinking.',
      'The work includes parametric simulation, iterative optimisation, machine learning, artificial neural network-based solar radiation prediction, and graph neural network modelling for real-time energy feedback at early-stage neighbourhood design.'
    ],
    role: 'Principal investigator developing data-driven and AI-supported design workflows for climate-responsive neighbourhood and urban design.',
    tags: ['CLIMATE RESPONSIVE DESIGN','NEIGHBOURHOOD DESIGN','ANN','GNN','SOLAR RADIATION'],
    images: PICS['research-climate-neighborhood']
  },
  'research-earthen-3d': {
    parent: 'research', title: 'Robotic 3D-Printed Cob for Adaptive Fenestration', year: '2019 – 2026', inst: 'CARDIFF UNIVERSITY / UWE BRISTOL',
    text: [
      'This research asks how a window can be printed in earth. It designs self-shading, ventilating openings through parametric and environmental analysis, and works towards printing them in cob, a mix of clay, hemp shiv and water.',
      'The work brings together material testing, robotic extrusion and digital design at UWE Bristol, using low-carbon materials and a KUKA robot arm.',
      'Early prototypes explore how the material, the process and the form can shape one another. The project is ongoing.'
    ],
    role: 'Principal investigator, leading the fenestration design, toolpaths, material testing and robot programming.',
    tags: ['COB','ADAPTIVE FENESTRATION','ROBOTIC FABRICATION','KUKA KR120','LOW-CARBON'],
    images: PICS['research-earthen-3d']
  },
  'research-msme-comfort': {
    parent: 'research', tag: 'R03 · RESEARCH', label: 'RESEARCH', title: 'MSME Thermal Comfort Optimisation Project', year: '2021 – 2022', inst: 'EGYPT · MSME ENVIRONMENTAL PERFORMANCE',
    text: [
      'This project focused on enhancing the resilience of micro, small, and medium industrial workplaces in Egypt through a future-fit retrofit challenge prize workshop.',
      'The work relates to thermal comfort, environmental performance, and the optimisation of workplace conditions in industrial and production contexts.'
    ],
    role: 'Principal investigator contributing to the environmental performance and thermal comfort optimisation focus of the MSME workplace retrofit project.',
    tags: ['MSME','THERMAL COMFORT','RETROFIT','EGYPT','WORKPLACE PERFORMANCE'],
    images: PICS['research-msme-comfort']
  },

  /* ── PRACTICE SECTION DATA ───────────────────────────────────────────── */
  'practice-overview': {
    parent: 'practice', tag: '02 · PRACTICE', label: 'PRACTICE', title: 'Practice', year: '2006 – 2015', inst: 'MIDDLE EAST · SAUDI ARABIA · EGYPT · MENA REGION',
    text: [
      'My architectural practice in the Middle East has ranged from working with large firms such as Zuhair Fayez and Partners in Saudi Arabia to establishing and directing my own practice in Cairo, Egypt. Over this period, I have won multiple design competitions across the MENA region, spanning urban regeneration projects, commercial developments, and hospitality design.',
      'These achievements have contributed to building a strong reputation in the region, leading to invitations to speak at public events such as the Arab Architecture Week and other design-led initiatives. This dual experience, within established firms and in independent practice, has shaped my ability to operate across scales and contexts, blending professional rigour with entrepreneurial creativity.'
    ],
    tags: ['MENA PRACTICE','ZUHAIR FAYEZ','CAIRO PRACTICE','DESIGN COMPETITIONS','URBAN REGENERATION']
  },

  /* ── TEACHING SECTION DATA ───────────────────────────────────────────── */
  teach: {
    parent: 'teaching', tag: '01B · TEACHING', label: 'TEACH', title: 'Teaching', year: '2006 – 2026', inst: 'TANTA UNIVERSITY · UNIVERSITY OF EAST LONDON · CARDIFF UNIVERSITY · UWE BRISTOL',
    text: [
      'My HE teaching career spans twenty years, beginning in Egypt in 2006 and continuing through posts at Tanta University, the University of East London, Cardiff University, and UWE Bristol since 2020. At UWE I simultaneously lead modules at undergraduate and postgraduate level, managing cohorts from intimate postgraduate studios to over 200 undergraduate students, and I have led the Work-Based Research Project across approximately 75 students spanning eight programmes.',
      'My teaching portfolio spans three interconnected strands. In net zero and sustainability, I lead the MArch sustainability studio with briefs and assessment frameworks grounded in climate science and energy systems theory, not tool use alone. The studio is situated in the Global South — Egypt, Sub-Saharan Africa, South and Southeast Asia. This is not a curriculum choice made for diversity optics; it reflects a genuine conviction, formed through my own training and practice in the MENA region, that the most pressing questions in environmental architecture are being lived out in these contexts and that architecture education ought to take them seriously as design territory.'
    ],
    tags: ['HE TEACHING','NET ZERO','SUSTAINABILITY STUDIO','GLOBAL SOUTH','MARCH TEACHING','WORK-BASED RESEARCH']
  },

  /* Individual Teaching category pages */
  'teaching-design-studio': { parent: 'teaching', tag: 'T01 · TEACHING', label: 'TEACH', title: 'Design Studio', year: '2022 – 2026', inst: 'MARCH DESIGN STUDIO B · UNIVERSITY OF THE WEST OF ENGLAND', text: ['MArch Design Studio B is a long-running studio that situates architectural exploration in the context of the Global South. The studio responds to ARB requirements while broadening students’ horizons to socio-economic and environmental challenges beyond familiar Western frameworks.', 'My role is to guide students in developing design responses from research into context, vernacular practices, and environmental realities, while integrating computational methods as tools for testing and optimising context-driven strategies.'], role: 'Studio Lead / Module Lead for MArch Design Studio B, with teaching also listed across Year 2 MArch and Year 2 and 3 BSc design studio support.', tags: ['DESIGN STUDIO','MARCH','GLOBAL SOUTH','ENVIRONMENTAL REALITIES'], images: PICS['teaching-design-studio'] },
  'teaching-design-research': { parent: 'teaching', tag: 'T02 · TEACHING', label: 'TEACH', title: 'Design Research', year: '2023 – 2026', inst: 'DESIGN RESEARCH MARCH II · DESIGN DISSERTATION & EXHIBITION', text: ['Design Research MArch II is a final-year module in which students critically investigate architecture as a mediated practice.', 'Students are encouraged to reflect on how design is shaped by tools, interfaces, and media. The module engages with drawings, imagery, simulation, emerging digital platforms, analogue drawing, model-making, computational workflows, and AI-assisted tools as media that shape architectural thinking.'], role: 'Module lead for final-year MArch design research and dissertation/exhibition work.', tags: ['DESIGN RESEARCH','MARCH II','DISSERTATION','AI-ASSISTED TOOLS'], images: PICS['teaching-design-research'] },
  'teaching-computational-masters': { parent: 'teaching', tag: 'T03 · TEACHING', label: 'TEACH', title: 'Computational Methods of Architecture Masters', year: '2018 – 2024', inst: 'MSC COMPUTATIONAL ARCHITECTURE / MASTER OF COMPUTATIONAL METHODS IN ARCHITECTURE', text: ['My computational masters teaching included Urban Sentience on the MSc Computational Architecture programme, where students reflected on Masdar City’s current urban status or projected growth and translated this into neighbourhood design through computational methodologies and tools.', 'At Cardiff, I tutored and lectured in computational methods for architectural design. It introduced visual programming languages as intermediate tools between analogue design tools and coding platforms, and included LabVIEW, material physics simulations, form-finding techniques, biomimicry, and algorithmic thinking in design.'], role: 'Senior Lecturer / Part-time Graduate Tutor across MSc Computational Architecture and Master of Computational Methods in Architecture teaching.', tags: ['MSC COMPUTATIONAL ARCHITECTURE','URBAN SENTIENCE','VISUAL PROGRAMMING','ALGORITHMIC THINKING'], images: PICS['teaching-computational-masters'] },
  'teaching-pg-supervision': { parent: 'teaching', tag: 'T04 · TEACHING', label: 'TEACH', title: 'PG Supervision', year: '2017 – 2023', inst: 'PHD · MSC · MAUD · DISSERTATION SUPERVISION', text: ['My supervision experience includes PhD supervision in neighbourhood climate-responsive design, PhD co-supervision in environmental 3D-printed façade research, and dissertation supervision across MSc programmes including Façade Engineering, BIM in Construction Operation, and BIM in Design, Construction and Operation.', 'My MAUD supervision involved guiding four MSc students through thesis development, research writing, examination, and marking processes.'], role: 'PhD supervisor and co-supervisor, MSc dissertation supervisor, MAUD thesis supervisor and examiner, and undergraduate dissertation supervisor across architecture, urban design, façade engineering, BIM, and environmental design topics.', tags: ['PHD SUPERVISION','MSC DISSERTATIONS','MAUD','THESIS EXAMINATION'], images: PICS['teaching-pg-supervision'] },
  'teaching-physical-computing': { parent: 'teaching', tag: 'T05 · TEACHING', label: 'TEACH', title: 'Physical Computing', year: '2019 – 2025', inst: 'ARDUINO & CODING SKILLS · UNIVERSITY OF THE WEST OF ENGLAND', text: ['My physical computing teaching spans undergraduate Product Design and postgraduate MSc Computational Architecture, where coding and Arduino formed central components of the learning process.', 'Coding was introduced not as an abstract technical skill, but as a communication method for meaningful design, enabling students to engage with interactivity, responsiveness, and environmental performance.'], role: 'Lecturer / module teaching role across Product Design and MSc Computational Architecture, including Arduino and coding skills.', tags: ['PHYSICAL COMPUTING','ARDUINO','CODING','PRODUCT DESIGN'], images: PICS['teaching-physical-computing'] },

  /* Individual Practice project pages */
  'el-max': { parent: 'practice', tag: '02A · PRACTICE', label: 'PROJECT', title: 'El-Max District', city: 'Alexandria', kind: 'Urban regeneration', result: 'First prize', year: '2006', inst: 'FIRST PRIZE', text: ['An urban regeneration competition for the El-Max district in Alexandria, organised by Al-Benaa Al-Arabi Magazine with the Faculty of Fine Arts, Alexandria University.', 'The proposal worked with the existing community fabric, heritage, and topography, transforming vacant and damaged plots into public spaces and positioning a garden at the district’s highest point.'], role: 'Competition team member supporting the first-prize submission through urban analysis, concept development, and the translation of community and heritage priorities into a coherent public-realm strategy.', tags: ['FIRST PRIZE','EL-MAX','ALEXANDRIA','URBAN REGENERATION'], images: PICS['el-max'] },
  commercial: { parent: 'practice', tag: '02B · PRACTICE', label: 'PROJECT', title: 'Commercial & Entertainment Complex', city: 'Cairo', kind: 'Retail and leisure', result: 'First prize', year: '2007', inst: 'FIRST PRIZE · CAIRO, EGYPT', text: ['A competition-winning commercial and entertainment complex in Cairo that explored how retail, leisure, and play could be organised as a more integrated visitor experience.', 'The scheme treated entertainment as a central spatial driver rather than an added programme, helping the project move beyond a conventional commercial building layout.'], role: 'Architect in a three-person team, responsible for initiating the central entertainment concept and developing it into the early spatial organisation of the proposal.', tags: ['FIRST PRIZE','COMMERCIAL','ENTERTAINMENT','CAIRO'], images: PICS['commercial'] },
  'smart-schools': { parent: 'practice', tag: '02C · PRACTICE', label: 'PROJECT', title: 'Smart Schools Prototypes', city: 'Egypt', kind: 'School prototypes', result: 'Second prize', year: '2008', inst: 'SECOND PRIZE · EGYPT', text: ['A national competition by the Prime Ministry of Egypt to develop new prototypes for smart schools.', 'The design challenged the conventional school box by proposing a stronger relationship between learning spaces, outdoor areas, entrances, and plazas.'], role: 'Competition team architect contributing to the educational design concept, spatial layout, and prototype logic, with emphasis on creating a school environment that encourages movement, gathering, and exploration.', tags: ['SECOND PRIZE','SCHOOL PROTOTYPES','EGYPT','EDUCATIONAL DESIGN'], images: PICS['smart-schools'] },
  beirut: { parent: 'practice', tag: '02D · PRACTICE', label: 'PROJECT', title: 'House of Arts & Cultures', city: 'Beirut', kind: 'Cultural centre', result: 'Competition entry', year: '2007', inst: 'BEIRUT, LEBANON', text: ['A competition proposal for the House of Arts and Cultures in Beirut’s central district, responding to a site shaped by contrasting urban patterns and level changes.', 'The project organised exhibition, workshop, and outdoor spaces around a stepped public realm that mediated between the surrounding streets and building entrances.'], role: 'Competition team architect contributing to the development of the spatial narrative, massing studies, public-space sequence, and digital modelling of the proposal.', tags: ['BEIRUT','HOUSE OF ARTS & CULTURES','COMPETITION','3D MODELLING'], images: PICS['beirut'] },
  elearning: { parent: 'practice', tag: '02E · PRACTICE', label: 'PROJECT', title: 'E-learning University', city: 'Cairo', kind: 'University campus', result: 'Competition entry', year: '2009', inst: 'PARTICIPATION · CAIRO, EGYPT', text: ['A university competition in Cairo for an Egyptian e-learning campus, developed by a team of around six architects.', 'The proposal combined spatial planning with geometric and environmental studies, supported by a coordinated submission report.'], role: 'Design lead responsible for setting the initial concept, guiding its development through the master layout, coordinating team input, and overseeing the quality and consistency of the final submission package.', tags: ['PARTICIPATION','E-LEARNING','CAIRO','GEOMETRIC STUDIES'], images: PICS['elearning'] },
  'ramses-square': { parent: 'practice', tag: '02F · PRACTICE', label: 'PROJECT', title: 'Ramses Square', city: 'Cairo', kind: 'Urban design', result: 'Competition entry', year: '2009', inst: 'COMPETITION ENTRY · CAIRO, EGYPT', text: ['An international urban design competition for Ramses Square and its relationship to the railway station, central Cairo, and the wider planning of the city.', 'The proposal addressed movement, public space, and the square’s strategic position between the River Nile, major urban routes, and Cairo’s dense city fabric.'], role: 'Competition team architect supporting the urban design analysis, concept direction, and spatial strategy for reconnecting the station precinct with surrounding city movement systems.', tags: ['COMPETITION ENTRY','RAMSES SQUARE','CAIRO','URBAN DESIGN'], images: PICS['ramses-square'] },
  'king-faisal': { parent: 'practice', tag: '02G · PRACTICE', label: 'PROJECT', title: 'King Faisal University Hospital', city: 'Al-Ahsa', kind: 'Teaching hospital', result: 'Zuhair Fayez & Partners', year: '2008', inst: 'ZUHAIR FAYEZ & PARTNERS', text: ['A major healthcare project developed during architectural practice with Zuhair Fayez & Partners in Jeddah and Cairo.', 'The project involved a complex hospital programme of more than 400 inpatient beds, requiring coordination across clinical, service, façade, interior, modelling, and submission workflows.'], role: 'Architect responsible for selected planning and design packages, including service and sterilisation areas, kidney dialysis layouts, façade studies, atrium interior development, digital modelling, rendering, and final submission coordination.', tags: ['HEALTHCARE','ZUHAIR FAYEZ','400+ BEDS','KING FAISAL'], images: PICS['king-faisal'] }
};


/* Where long words may break (made automatically) */
const HYPHENS = {"ability": "abil\u00adity", "achievements": "achieve\u00adments", "advancement": "advance\u00adment", "analogue": "ana\u00adlogue", "analysis": "ana\u00adlysis", "approximately": "approx\u00adim\u00adately", "architect": "archi\u00adtect", "architects": "archi\u00adtects", "architectural": "archi\u00adtec\u00adtural", "architecture": "archi\u00adtec\u00adture", "artificial": "arti\u00adfi\u00adcial", "assessment": "assess\u00adment", "beginning": "begin\u00adning", "biomimicry": "bio\u00admim\u00adicry", "blending": "blend\u00ading", "broadening": "broad\u00aden\u00ading", "building": "build\u00ading", "category": "cat\u00adegory", "central": "cent\u00adral", "certified": "cer\u00adti\u00adfied", "challenge": "chal\u00adlenge", "challenged": "chal\u00adlenged", "challenges": "chal\u00adlenges", "climate": "cli\u00admate", "clinical": "clin\u00adical", "coherent": "coher\u00adent", "combined": "com\u00adbined", "combines": "com\u00adbines", "comfort": "com\u00adfort", "commercial": "com\u00admer\u00adcial", "communication": "com\u00admu\u00adnic\u00ada\u00adtion", "community": "com\u00admunity", "competition": "com\u00adpet\u00adi\u00adtion", "competitions": "com\u00adpet\u00adi\u00adtions", "complex": "com\u00adplex", "components": "com\u00adpon\u00adents", "computational": "com\u00adpu\u00adta\u00adtional", "computing": "com\u00adput\u00ading", "conditions": "con\u00addi\u00adtions", "consistency": "con\u00adsist\u00adency", "construction": "con\u00adstruc\u00adtion", "context": "con\u00adtext", "contexts": "con\u00adtexts", "continuing": "con\u00adtinu\u00ading", "contrasting": "con\u00adtrast\u00ading", "contributed": "con\u00adtrib\u00aduted", "contributing": "con\u00adtrib\u00adut\u00ading", "conventional": "con\u00adven\u00adtional", "conviction": "con\u00advic\u00adtion", "coordinated": "coordin\u00adated", "coordinating": "coordin\u00adat\u00ading", "coordination": "coordin\u00ada\u00adtion", "creating": "cre\u00adat\u00ading", "creativity": "cre\u00adativ\u00adity", "critically": "crit\u00adic\u00adally", "current": "cur\u00adrent", "curriculum": "cur\u00adriculum", "damaged": "dam\u00adaged", "daylight": "day\u00adlight", "developing": "devel\u00adop\u00ading", "development": "devel\u00adop\u00adment", "developments": "devel\u00adop\u00adments", "develops": "devel\u00adops", "dialysis": "dia\u00adlysis", "directing": "dir\u00adect\u00ading", "direction": "dir\u00adec\u00adtion", "directly": "dir\u00adectly", "dissertation": "dis\u00adser\u00adta\u00adtion", "district": "dis\u00adtrict", "drawing": "draw\u00ading", "drawings": "draw\u00adings", "economic": "eco\u00adnomic", "education": "edu\u00adca\u00adtion", "educational": "edu\u00adca\u00adtional", "elearning": "elearn\u00ading", "emerging": "emer\u00adging", "encouraged": "encour\u00adaged", "encourages": "encour\u00adages", "engineering": "engin\u00adeer\u00ading", "enhancing": "enhan\u00adcing", "entertainment": "enter\u00adtain\u00adment", "entrepreneurial": "entre\u00adpren\u00adeur\u00adial", "environment": "envir\u00adon\u00adment", "environmental": "envir\u00adon\u00admental", "established": "estab\u00adlished", "establishing": "estab\u00adlish\u00ading", "examination": "exam\u00adin\u00ada\u00adtion", "examiner": "exam\u00adiner", "exhibition": "exhib\u00adi\u00adtion", "existing": "exist\u00ading", "experience": "exper\u00adi\u00adence", "exploration": "explor\u00ada\u00adtion", "extrusion": "extru\u00adsion", "fabrication": "fab\u00adric\u00ada\u00adtion", "familiar": "famil\u00adiar", "feedback": "feed\u00adback", "fenestration": "fen\u00ades\u00adtra\u00adtion", "finding": "find\u00ading", "frameworks": "frame\u00adworks", "gathering": "gath\u00ader\u00ading", "genuine": "genu\u00adine", "geometric": "geo\u00admet\u00adric", "grounded": "groun\u00added", "guiding": "guid\u00ading", "healthcare": "health\u00adcare", "helping": "help\u00ading", "heritage": "her\u00adit\u00adage", "horizons": "hori\u00adzons", "hospital": "hos\u00adpital", "hospitality": "hos\u00adpit\u00adal\u00adity", "including": "includ\u00ading", "inclusive": "inclus\u00adive", "independent": "inde\u00adpend\u00adent", "industrial": "indus\u00adtrial", "initial": "ini\u00adtial", "initiating": "ini\u00adti\u00adat\u00ading", "initiatives": "ini\u00adti\u00adat\u00adives", "inpatient": "inpa\u00adtient", "integrate": "integ\u00adrate", "integrated": "integ\u00adrated", "integrating": "integ\u00adrat\u00ading", "interactivity": "inter\u00adactiv\u00adity", "interconnected": "inter\u00adcon\u00adnec\u00adted", "interfaces": "inter\u00adfaces", "intermediate": "inter\u00adme\u00addi\u00adate", "international": "inter\u00adna\u00adtional", "intimate": "intim\u00adate", "introduced": "intro\u00adduced", "investigate": "invest\u00adig\u00adate", "investigator": "invest\u00adig\u00adator", "invitations": "invit\u00ada\u00adtions", "iterative": "iter\u00adat\u00adive", "landing": "land\u00ading", "languages": "lan\u00adguages", "layouts": "lay\u00adouts", "leading": "lead\u00ading", "learning": "learn\u00ading", "lectured": "lec\u00adtured", "leisure": "leis\u00adure", "managing": "man\u00adaging", "marking": "mark\u00ading", "massing": "mass\u00ading", "masters": "mas\u00adters", "material": "mater\u00adial", "materials": "mater\u00adi\u00adals", "meaningful": "mean\u00ading\u00adful", "mediated": "medi\u00adated", "methodologies": "meth\u00adod\u00ado\u00adlo\u00adgies", "methods": "meth\u00adods", "metrics": "met\u00adrics", "modelling": "mod\u00adel\u00adling", "modules": "mod\u00adules", "movement": "move\u00adment", "multiple": "mul\u00adtiple", "narrative": "nar\u00adrat\u00adive", "neighborhood": "neigh\u00adbor\u00adhood", "neighbourhood": "neigh\u00adbour\u00adhood", "network": "net\u00adwork", "networks": "net\u00adworks", "ongoing": "ongo\u00ading", "openings": "open\u00adings", "operate": "oper\u00adate", "optimisation": "optim\u00adisa\u00adtion", "optimising": "optim\u00adising", "organisation": "organ\u00adisa\u00adtion", "organised": "organ\u00adised", "outdoor": "out\u00addoor", "outputs": "out\u00adputs", "overseeing": "over\u00adsee\u00ading", "overview": "over\u00adview", "package": "pack\u00adage", "packages": "pack\u00adages", "parametric": "para\u00admet\u00adric", "pathway": "path\u00adway", "patterns": "pat\u00adterns", "performance": "per\u00adform\u00adance", "physical": "phys\u00adical", "physics": "phys\u00adics", "planning": "plan\u00adning", "platforms": "plat\u00adforms", "portfolio": "port\u00adfo\u00adlio", "position": "pos\u00adi\u00adtion", "positioning": "pos\u00adi\u00adtion\u00ading", "postgraduate": "post\u00adgradu\u00adate", "practice": "prac\u00adtice", "practices": "prac\u00adtices", "practised": "prac\u00adtised", "precinct": "pre\u00adcinct", "prediction": "pre\u00addic\u00adtion", "presented": "presen\u00adted", "pressing": "press\u00ading", "printed": "prin\u00adted", "printing": "print\u00ading", "priorities": "pri\u00ador\u00adit\u00adies", "process": "pro\u00adcess", "processes": "pro\u00adcesses", "production": "pro\u00adduc\u00adtion", "professional": "pro\u00adfes\u00adsional", "programme": "pro\u00adgramme", "programmer": "pro\u00adgram\u00admer", "programmes": "pro\u00adgrammes", "programming": "pro\u00adgram\u00adming", "project": "pro\u00adject", "projected": "pro\u00adjec\u00adted", "projects": "pro\u00adjects", "proposal": "pro\u00adposal", "proposing": "pro\u00adpos\u00ading", "prototype": "pro\u00adto\u00adtype", "prototypes": "pro\u00adto\u00adtypes", "prototyping": "pro\u00adto\u00adtyp\u00ading", "published": "pub\u00adlished", "quality": "qual\u00adity", "questions": "ques\u00adtions", "radiation": "radi\u00adation", "railway": "rail\u00adway", "realities": "real\u00adit\u00adies", "reconnecting": "recon\u00adnect\u00ading", "reflected": "reflec\u00adted", "regeneration": "regen\u00ader\u00ada\u00adtion", "relationship": "rela\u00adtion\u00adship", "rendering": "ren\u00adder\u00ading", "reputation": "repu\u00adta\u00adtion", "requirements": "require\u00adments", "requiring": "requir\u00ading", "resilience": "resi\u00adli\u00adence", "responding": "respond\u00ading", "responsible": "respons\u00adible", "responsive": "respons\u00adive", "responsiveness": "respons\u00adive\u00adness", "retrofit": "ret\u00adro\u00adfit", "running": "run\u00adning", "science": "sci\u00adence", "selected": "selec\u00adted", "seriously": "ser\u00adi\u00adously", "service": "ser\u00advice", "setting": "set\u00adting", "shading": "shad\u00ading", "simulation": "sim\u00adu\u00adla\u00adtion", "simulations": "sim\u00adu\u00adla\u00adtions", "simultaneously": "sim\u00adul\u00adtan\u00adeously", "situated": "situ\u00adated", "situates": "situ\u00adates", "spanning": "span\u00adning", "spatial": "spa\u00adtial", "station": "sta\u00adtion", "sterilisation": "ster\u00adil\u00adisa\u00adtion", "strategic": "stra\u00adtegic", "students": "stu\u00addents", "studies": "stud\u00adies", "studios": "stu\u00addios", "submission": "sub\u00admis\u00adsion", "supervision": "super\u00advi\u00adsion", "supervisor": "super\u00advisor", "support": "sup\u00adport", "supported": "sup\u00adpor\u00adted", "supporting": "sup\u00adport\u00ading", "surrogate": "sur\u00adrog\u00adate", "surrounding": "sur\u00adround\u00ading", "sustainability": "sus\u00adtain\u00adab\u00adil\u00adity", "systems": "sys\u00adtems", "teaching": "teach\u00ading", "technical": "tech\u00adnical", "techniques": "tech\u00adniques", "technological": "tech\u00adno\u00adlo\u00adgical", "territory": "ter\u00adrit\u00adory", "testing": "test\u00ading", "thinking": "think\u00ading", "topography": "topo\u00adgraphy", "training": "train\u00ading", "transforming": "trans\u00adform\u00ading", "translated": "trans\u00adlated", "translation": "trans\u00adla\u00adtion", "undergraduate": "under\u00adgradu\u00adate", "university": "uni\u00adver\u00adsity", "ventilating": "vent\u00adil\u00adat\u00ading", "ventilation": "vent\u00adil\u00ada\u00adtion", "vernacular": "ver\u00adnacu\u00adlar", "visitor": "vis\u00aditor", "winning": "win\u00adning", "workflows": "work\u00adflows", "working": "work\u00ading", "workplace": "work\u00adplace", "workplaces": "work\u00adplaces", "workshop": "work\u00adshop", "writing": "writ\u00ading"};
/* ── NAVIGATION ──────────────────────────────
   Every view has its own address (for example #practice or #el-max),
   so the browser's Back and Forward buttons work and pages can be linked.
   No address = landing page with only the name. #home = the name with its branches.
*/
const $ = id => document.getElementById(id);
const ECO = { name:['Anas Lila',null], home:['Home','name'], academia:['Academia','home'], research:['Research','academia'], teaching:['Teach','academia'], practice:['Practice','home'] };
const words = [...document.querySelectorAll('.drag-word')];
const main = w => w.querySelector('.word-main').textContent;
const nameOf = id => { if(ECO[id]) return ECO[id][0]; if(id === 'bio') return 'Profile'; if(pages[id].city) return pages[id].city + ': ' + pages[id].title; const w = words.find(x => x.dataset.target === id); return w && !w.classList.contains('core') ? main(w) : ECO[pages[id].parent][0] + ' overview'; };
const parentOf = id => ECO[id] ? ECO[id][1] : id === 'bio' ? 'home' : pages[id].parent;
const listMode = matchMedia('(max-width:820px),(max-height:540px)'), wide = matchMedia('(min-width:1100px) and (min-height:541px)');
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const ecoEl = id => $('eco-' + (id === 'name' ? 'home' : id));
let current = null;
// On the live website every page has its own address (/practice/el-max/). In the one-file version it is #el-max.
const PATHS = window.SITE_PATHS || null;
const hrefOf = id => !PATHS ? '#' + id : id === 'home' ? '/#home' : PATHS[id];
function idFromAddress(){
  const h = location.hash.slice(1); if(ECO[h] || Object.hasOwn(pages, h)) return h;
  const p = PATHS && location.pathname.replace(/(index\.html)?$/, ''); return PATHS && Object.keys(PATHS).find(k => PATHS[k] === p) || 'name';
}
function go(id){
  if(idFromAddress() === id) return show(id);
  if(PATHS){ history.pushState(null, '', hrefOf(id)); show(id); } else location.hash = id;
}
const idOfLink = a => { const h = a.getAttribute('href'); return !PATHS ? h[0] === '#' ? h.slice(1) : null : h === '/#home' ? 'home' : Object.keys(PATHS).find(k => PATHS[k] === h) || null; };
document.addEventListener('click', e => {
  const a = e.target.closest('a[href]'); if(!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const id = idOfLink(a); if(id){ e.preventDefault(); go(id); }
});
function goUp(){ const p = parentOf(current); if(p) go(p); }
const siblings = id => [...document.querySelectorAll(`#eco-${pages[id].parent} [data-open=detail]`)].map(w => w.dataset.target);

function show(id){
  if($('zoom').open) $('zoom').close();
  const from = current, detail = !ECO[id];
  current = id;
  document.querySelectorAll('.ecosystem').forEach(e => e.classList.toggle('active', !detail && e === ecoEl(id)));
  $('eco-home').classList.toggle('solo', id === 'name');
  $('v-detail').classList.toggle('active', detail);
  $('hint').hidden = detail || id === 'name';
  document.body.classList.toggle('quiet', id !== 'name');
  document.title = window.SITE_TITLES?.[id] || (ECO[id] && parentOf(id) !== 'home' && !ECO[id][1] || id === 'home' ? '' : (detail && id !== 'bio' ? pages[id].title : nameOf(id)) + ' | ') + 'Dr Anas Lila, Computational Architect';
  document.dispatchEvent(new CustomEvent('page', {detail:id}));
  if(detail){ renderPage(id); $('page').focus({preventScroll:true}); updateWires(); return; }
  branch(id, from);
  if(from && from !== id){ const w = ecoEl(id).querySelector(id === 'name' ? '.me' : `[data-target="${from}"]`); if(w) w.focus({preventScroll:!listMode.matches}); }
}
$('v-detail').addEventListener('click', e => { if(['v-detail','sheet','pics'].includes(e.target.id)) goUp(); });
addEventListener(PATHS ? 'popstate' : 'hashchange', () => show(idFromAddress()));
addEventListener('keydown', e => {
  if(e.altKey || e.ctrlKey || e.metaKey || $('zoom').open) return;
  if(e.key === 'Escape') goUp();
  if(!ECO[current] && e.key === 'ArrowLeft') $('ctl-back').click();
  if(!ECO[current] && e.key === 'ArrowRight') $('ctl-next').click();
});

/* ── PAGE AS STACKED NOTES ── */
// Long words may break at a line end, which keeps the gaps small in text that is even on both sides.
const soften = html => window.PLAIN ? html : html.replace(/(<[^>]*>|&\w+;)|(?:doi:|https?:)\S+|\b[a-z]{7,}\b/g, (m, tag) => tag || HYPHENS[m] || (/^(doi|http)/.test(m) ? m.replace(/[\/.:]|\d{3}(?=\d)/g, '$&<wbr>') : m));
function renderPage(id){
  const p = pages[id], sib = siblings(id), n = sib.indexOf(id), up = parentOf(id), bio = id === 'bio';
  const back = up, next = bio ? 'academia' : sib[n+1] || up;
  for(const [k, t] of [['back', back], ['next', next]]){ $('ctl-'+k).href = hrefOf(t); $('ctl-'+k).querySelector('b').textContent = nameOf(t); $('ctl-'+k).setAttribute('aria-label', (k === 'back' ? 'Back: ' : 'Next: ') + nameOf(t)); }
  $('tag').innerHTML = bio ? '<span>Profile</span>' : `<a href="${hrefOf(up)}">${nameOf(up)}</a><span>${n+1} of ${sib.length}</span>`;
  $('page').innerHTML = `
    <h1 class="cv-title" id="pop-title">${(p.city || p.title).replace('Robotic 3D-Printed', '<span class="nb">Robotic 3D-Printed</span>')}</h1>${p.city ? `<p class="cv-project">${p.title}</p>` : ''}
    <p class="cv-meta">${/\d/.test(p.year) ? `<span class="cv-year">${p.year}</span><br>` : ''}<span class="cv-inst">${p.city ? p.kind + ' · ' + p.result : p.inst}</span></p>
    ${p.pull ? `<p class="cv-pull">${soften(p.pull)}</p>` : ''}
    ${p.text.map(t => `<p class="cv-text">${soften(t)}</p>`).join('')}
    ${p.outputs ? `<h2 class="cv-sub">Selected outputs</h2><ol class="cv-list">${p.outputs.map(o => `<li>${soften(o).replace(/doi:(?:<wbr>)?(10\..+?)\.?(?:<wbr>)?$/, (m, d) => `<a href="https://doi.org/${d.replace(/<wbr>/g, '')}" target="_blank" rel="noopener">doi:${d}</a>`)}</li>`).join('')}</ol>` : ''}
    ${p.role ? `<div class="role-box"><span class="role-k">My role</span><span class="role-v">${soften(p.role)}</span></div>` : ''}
    <ul class="cv-tags">${p.tags.map(t => `<li class="cv-tag">${t}</li>`).join('')}</ul>
    ${bio ? `<p class="note-links">${[...document.querySelectorAll('#links a')].slice(1).map(a => a.outerHTML).join('')}</p>` : ''}
    ${p.parent === 'teaching' && p.images ? '<p class="teaching-credit">All images courtesy of students’ work.</p>' : ''}`;
  $('stack').classList.toggle('alone', !p.images); $('stack').style.left = $('stack').style.top = '';
  $('v-detail').scrollTop = $('page').scrollTop = 0;
  // restart the pop-up animation
  const s = $('stack'); s.replaceWith(s); $('pics').innerHTML = '';
  placePics(); fade();
}
// Fades the last line while there is more to scroll.
function fade(){ const g = $('page'); g.classList.toggle('more', g.scrollHeight - g.scrollTop - g.clientHeight > 6); }
$('page').addEventListener('scroll', fade, {passive:true});
// Finds the arrangement of rows or columns that shows the pictures largest, uncropped.
function pack(ps, W, H, gap){
  const n = ps.length, r = ps.map(p => p.w / p.h); let best = null;
  for(let mask = 0; mask < 1 << (n-1); mask++) for(const cols of [false, true]){
    const groups = [[0]]; for(let i = 1; i < n; i++) mask >> (i-1) & 1 ? groups.push([i]) : groups[groups.length-1].push(i);
    const [A, B] = cols ? [H, W] : [W, H], q = i => cols ? 1/r[i] : r[i];
    const size = groups.map(g => (A - gap*(g.length-1)) / g.reduce((s, i) => s + q(i), 0));
    const total = size.reduce((s, v) => s + v, 0), k = Math.min(1, (B - gap*(groups.length-1)) / total); if(k <= 0) continue;
    const box = []; let b = (B - total*k - gap*(groups.length-1)) / 2;
    groups.forEach((g, j) => { const t = size[j]*k, len = g.reduce((s, i) => s + q(i)*t, 0) + gap*(g.length-1); let a = (A - len) * (j % 2 ? .85 : .15);
      for(const i of g){ box[i] = cols ? {x:b, y:a, w:t, h:q(i)*t} : {x:a, y:b, w:q(i)*t, h:t}; a += q(i)*t + gap; } b += t + gap; });
    const score = box.reduce((s, o, i) => s + Math.sqrt(o.w*o.h) * (i ? 1 : 3), 0) + n * Math.min(...box.map(o => Math.sqrt(o.w*o.h)));
    if(!best || score > best.score) best = {box, score};
  }
  return best.box;
}
const TILT = [1.5, -2.1, 1.1, -1.3, 2, -1.7, .9, -2];
function placePics(){
  const set = pages[current].images; if(!set){ $('pics').innerHTML = ''; noteWires(); return; }
  const all = set.rows.flat();
  const shot = (p, i) => `<button class="shot n" style="--d:${.25 + i*.09}s" data-n="${i}" aria-label="Enlarge picture: ${p.alt}"><img src="${p.src}" width="${p.w}" height="${p.h}" alt="${p.alt}" draggable="false"></button>`;
  if(!wide.matches){
    let i = 0;
    const rows = set.layout === 'side' ? [all.slice(0,1), all.slice(1)] : set.rows;
    $('pics').innerHTML = rows.map(row => `<div class="row">${row.map(p => `<div class="pic" style="--r:${(p.w/p.h*10).toFixed(2)};--a:${TILT[i % 8]*.7}deg">${shot(p, i++)}</div>`).join('')}</div>`).join(''); return;
  }
  const s = $('stack'), left = s.offsetLeft + s.offsetWidth + 104, W = innerWidth - left - 44, H = innerHeight - 100, gap = 44;
  $('pics').innerHTML = pack(all, W, H, gap).map((b, i) => {
    const cap = Math.min(1, Math.max(560, all[i].w * 1.2) / b.w), w = b.w*cap, h = b.h*cap, j = all.length > 1 ? 9 : 0;
    const x = left + b.x + (b.w - w)/2 + Math.sin(i*2.4 + 1)*j, y = 50 + b.y + (b.h - h)*.4 + Math.cos(i*1.7)*j;
    return `<div class="pic" style="left:${x.toFixed(1)}px;top:${y.toFixed(1)}px;width:${(w+16).toFixed(1)}px;height:${(h+16).toFixed(1)}px;--a:${TILT[i % 8] * Math.min(1, 420/w)}deg;--t:${7 + i%3*1.6}s">${shot(all[i], i)}</div>`;
  }).join('');
  noteWires();
}
function noteWires(){
  if(!wide.matches){ $('note-wires').innerHTML = ''; return; }
  const s = $('stack'), a = [s.offsetLeft + s.offsetWidth/2, s.offsetTop + s.offsetHeight*.45], c = [...document.querySelectorAll('.pic')].map(p => [p.offsetLeft + p.offsetWidth/2, p.offsetTop + p.offsetHeight/2]);
  $('note-wires').innerHTML = c.map((q, i) => { const f = i % 2 ? c[i-1] : a; return `<line x1="${f[0]}" y1="${f[1]}" x2="${q[0]}" y2="${q[1]}"/>`; }).join('');
}
// Notes can be moved: pictures anywhere, the text note by its top line.
let note = null, dragged = false;
$('v-detail').addEventListener('pointerdown', e => {
  dragged = false; if(!wide.matches || e.button) return;
  const el = e.target.closest('.pic') || (e.target.closest('#tag') && !e.target.closest('a') ? $('stack') : null); if(!el) return;
  note = {el, x:e.clientX, y:e.clientY, l:el.offsetLeft, t:el.offsetTop};
});
addEventListener('pointermove', e => {
  if(!note) return; const dx = e.clientX - note.x, dy = e.clientY - note.y; if(!dragged && Math.hypot(dx, dy) < 6) return;
  dragged = true; note.el.classList.add('held');
  note.el.style.left = Math.max(-note.el.offsetWidth*.5, Math.min(innerWidth - note.el.offsetWidth*.5, note.l + dx)) + 'px'; note.el.style.top = Math.max(0, Math.min(innerHeight - 80, note.t + dy)) + 'px'; noteWires();
});
for(const t of ['pointerup','pointercancel']) addEventListener(t, () => { if(note) note.el.classList.remove('held'); note = null; });

/* ── ENLARGED PICTURE ── */
let shown = null, asSupplied = false;
function drawZoom(){
  $('zoom-img').src = asSupplied ? shown.original : shown.src; $('zoom-img').alt = shown.alt; $('zoom-text').textContent = shown.alt;
  $('zoom-swap').hidden = !shown.original; $('zoom-swap').textContent = asSupplied ? 'Show night version' : 'Show original colours';
}
$('pics').addEventListener('click', e => {
  const b = e.target.closest('.shot'); if(!b) return; if(dragged){ dragged = false; return; }
  shown = pages[current].images.rows.flat()[b.dataset.n]; asSupplied = false; drawZoom(); $('zoom').showModal();
});
$('zoom-swap').onclick = () => { asSupplied = !asSupplied; drawZoom(); };
$('zoom-close').onclick = $('zoom-pic').onclick = () => $('zoom').close();

/* ── WORDS THAT BRANCH OUT ─────────────────────
   Resting places are data-x and data-y in the HTML: percentages of the screen. Edit them there.
*/
const area = () => ({ top:6, h:innerHeight - 56 });
function place(el, x, y){
  const a = area(), hw = el.offsetWidth/2, hh = el.offsetHeight/2, c = (v,lo,hi) => Math.max(lo, Math.min(hi, v));
  const foot = el.classList.contains('me') && !el.classList.contains('way') && current === 'home' ? 40 : 0;
  x = c(x, hw + 8, innerWidth - hw - 8); y = c(y, a.top + hh, a.top + a.h - hh - foot);
  el.pos = [x / innerWidth, (y - a.top) / a.h]; el.style.left = x + 'px'; el.style.top = y + 'px';
}
const inEco = () => [...ecoEl(current).querySelectorAll('.drag-word')];
function layout(reset){
  if(!ECO[current]) return; if(listMode.matches){ updateWires(); return; }
  const a = area();
  for(const el of inEco()){
    if(current === 'name'){ const me = ecoEl('home').querySelector('.me'); el.style.left = innerWidth/2 + 'px'; el.style.top = innerHeight/2 + 'px'; continue; }
    const [x, y] = el.moved && !reset && el.pos ? el.pos : [el.dataset.x / 100, el.dataset.y / 100];
    if(reset) el.moved = false;
    place(el, x * innerWidth, a.top + y * a.h);
  }
  $('reset').hidden = current === 'name' || !inEco().some(w => w.moved);
  updateWires();
}
// Words fly out from the word that was clicked, drawing their lines as they go.
let flying = 0;
function branch(id, from){
  const eco = ecoEl(id);
  if(listMode.matches || calm || from === null){ layout(); updateWires(); return; }
  if(id !== 'name' && from !== 'name'){
    const core = eco.querySelector('.core,.me:not(.way)'); eco.classList.remove('fly');
    const x = core.dataset.x/100*innerWidth, y = core.dataset.y/100*innerHeight;
    for(const el of inEco()){ el.style.left = x + 'px'; el.style.top = y + 'px'; } eco.offsetWidth;
  }
  eco.classList.add('fly'); layout();
  const end = flying = performance.now() + 1050;
  (function step(){ updateWires(); if(flying !== end) return; if(performance.now() < end) requestAnimationFrame(step); else { eco.classList.remove('fly'); layout(); } })();
}
$('reset').onclick = () => layout(true);
let drag = null;
words.forEach(el => {
  el.addEventListener('pointerdown', e => {
    el.justDragged = false;
    if(listMode.matches || e.button || current === 'name') return;
    drag = { el, id:e.pointerId, x:e.clientX, y:e.clientY, left:el.offsetLeft, top:el.offsetTop };
    el.setPointerCapture(e.pointerId);
  });
  el.addEventListener('pointermove', e => {
    if(!drag || drag.el !== el || drag.id !== e.pointerId) return;
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if(!el.justDragged && Math.hypot(dx, dy) < 7) return;
    el.closest('.ecosystem').classList.remove('fly');
    el.justDragged = el.moved = true; $('reset').hidden = false;
    place(el, drag.left + dx, drag.top + dy); updateWires();
  });
  ['pointerup','pointercancel'].forEach(t => el.addEventListener(t, () => { drag = null; }));
  el.addEventListener('click', e => { if(el.justDragged){ el.justDragged = false; e.preventDefault(); return; }
    if(el.dataset.target === 'toggle') go(current === 'name' ? 'home' : 'name'); });
});
// Phones: the same lines, drawn from the heading to each project and on to the next.
function phoneWires(){
  const e = ecoEl(current); let v = e.querySelector('.phone-wires'); if(!v){ e.insertAdjacentHTML('afterbegin', '<svg class="phone-wires" aria-hidden="true"></svg>'); v = e.firstChild; }
  v.style.height = 0; if(current === 'name') { v.innerHTML = ''; return; }
  const b = e.getBoundingClientRect(), box = w => { const q = (w.querySelector('.word-pic') || w).getBoundingClientRect(); return {x:q.left-b.left+q.width/2, y:q.top-b.top+e.scrollTop, t:q.top-b.top+e.scrollTop, b:w.getBoundingClientRect().bottom-b.top+e.scrollTop}; };
  const root = box(e.querySelector('.core,.me:not(.way)'));  if(current === 'home') root.b = $('links').getBoundingClientRect().bottom - b.top + e.scrollTop;
  const up = e.querySelector('.way.up'), k = [...e.querySelectorAll('.drag-word:not(.core):not(.way):not(.me)')].map(box);
  const l = (p, q, s) => `<line class="${s}" x1="${p.x}" y1="${p.b}" x2="${q.x}" y2="${q.t}"/>` + (s ? '' : `<circle cx="${p.x}" cy="${p.b}" r="2.5"/><circle cx="${q.x}" cy="${q.t}" r="2.5"/>`);
  v.style.height = e.scrollHeight + 'px';
  v.innerHTML = (up ? l(box(up), root, '') : '') + k.map((q, i) => l(k[i-2] || root, q, '') + (i && k[i-1].b < q.t ? l(k[i-1], q, 'soft') : '')).join('');
}
function updateWires(){
  if(ECO[current] && listMode.matches) phoneWires();
  let s = ''; const L = $('links');
  if(ECO[current] && !listMode.matches){
    const home = ecoEl('home').querySelector('.me'); L.style.left = home.offsetLeft + 'px'; L.style.top = home.offsetTop + home.offsetHeight/2 - 6 + 'px';
    if(current !== 'name'){
      const W = inEco().map(w => ({w, x:w.offsetLeft, y:w.offsetTop, a:w.offsetWidth/2 + 2, b:w.offsetHeight/2 + 2}));
      const root = W.find(o => o.w.matches('.core,.me:not(.way)'));
      if(root.w === home) root.b += 34;
      // stops each line at the edge of the words it joins
      const edge = (p, q) => { const dx = q.x-p.x, dy = q.y-p.y, t = Math.min(p.a/Math.abs(dx||1e-6), p.b/Math.abs(dy||1e-6)); return [p.x+dx*t, p.y+dy*t, t]; };
      const line = (p, q, soft) => { const A = edge(p, q), B = edge(q, p); if(A[2] + B[2] > .93) return; const c = [A[0],A[1],B[0],B[1]].map(v => v.toFixed(1));
        s += `<line class="${soft ? 'soft' : ''}" x1="${c[0]}" y1="${c[1]}" x2="${c[2]}" y2="${c[3]}"/>` + (soft ? '' : `<circle cx="${c[0]}" cy="${c[1]}" r="3"/><circle cx="${c[2]}" cy="${c[3]}" r="3"/>`); };
      const kids = W.filter(o => o !== root && !o.w.matches('.way'));
      kids.forEach(o => line(root, o));
      const ring = kids.slice().sort((p, q) => Math.atan2(p.y-root.y, p.x-root.x) - Math.atan2(q.y-root.y, q.x-root.x));
      ring.forEach((o, i) => { if(ring[i+1]) line(o, ring[i+1], true); });
      const up = W.filter(o => o.w.matches('.up')); up.forEach(o => line(o, root));
      const me = W.find(o => o.w.matches('.way.me')); if(me && !me.w.matches('.up') && up[0]) line(me, up[0], true);
    }
  }
  $('word-wires').innerHTML = s;
}
addEventListener('resize', () => { if(ECO[current]) layout(); else { placePics(); fade(); } });
wide.addEventListener('change', () => { if(!ECO[current]) placePics(); });
document.querySelectorAll('.ecosystem').forEach(e => e.querySelectorAll('.drag-word.card').forEach((w, i) => w.classList.toggle('right', i % 2)));
document.querySelectorAll('[data-pic]').forEach(i => { const p = pages[i.dataset.pic].images.rows.flat()[0]; i.src = p.src; i.onload = () => updateWires(); });
if(PATHS){ document.querySelectorAll('a[href^="#"]').forEach(x => x.href = hrefOf(x.getAttribute('href').slice(1))); }
show(idFromAddress());
document.fonts.ready.then(() => { if(ECO[current]) layout(); else { placePics(); fade(); } });
