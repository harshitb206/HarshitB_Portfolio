/* ==========================================================================
   PORTFOLIO APPLICATION LOGIC (WHITE, GOLD, & EMERALD GREEN THEME)
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
    
    // ----------------------------------------------------------------------
    // SECTION 1: GLOBAL PROJECT DATA
    // ----------------------------------------------------------------------
    const projectsData = [
        {
            id: "rainfall-verification",
            title: "Rainfall Forecast Verification Framework",
            timeline: "Jun 2026 – Jul 2026",
            domain: "Meteorological AI & GIS Spatial Analysis",
            category: "meteorological",
            img: "https://images.unsplash.com/photo-1534088568595-a066f410bcda?auto=format&fit=crop&q=80&w=800",
            github: "https://github.com/harshitb206",
            badge: "IMD METEOROLOGY",
            tech: ["FastAPI", "React.js", "Python", "GeoPandas", "NumPy", "Pandas"],
            description: "An operational meteorological AI & telemetry platform developed for the India Meteorological Department (IMD) to automate rain verification algorithms at a massive pixel scale.",
            details: [
                "Scale & Data Pipeline: Ingests and processes over 15,000+ forecast files comprising 75M+ pixel-level comparisons across global weather prediction models (JMA, NCUM, and GFS).",
                "Interactive Dashboard: Designed and deployed a full-stack web dashboard with FastAPI serving asynchronous backend analytics and React powering interactive map overlays and spatial visualizers.",
                "Automated Preprocessing: Implemented data cleaning, projection transformation, and coordinate alignment using GeoPandas.",
                "Meteorological metrics: Integrated 15+ evaluation algorithms, including Continuous error metrics (RMSE, MAE, NSE, KGE) and Categorical precipitation scores (POD, CSI, ETS, HSS)."
            ]
        },
        {
            id: "visual-comfort-controller",
            title: "Adaptive Visual Comfort Controller",
            timeline: "Feb 2026 – Jun 2026",
            domain: "Deep Learning & Environmental Forecasting",
            category: "deep-learning",
            img: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800",
            github: "https://github.com/harshitb206",
            badge: "NEURAL NETWORK",
            tech: ["LSTM", "PyTorch", "Python", "NumPy", "Data Pipelines"],
            description: "Sequential Deep Learning system designed to predict temporal dependencies in visual environmental parameters and adjust controller inputs for visual optimization.",
            details: [
                "Sequential Deep Learning Architecture: Utilizes Long Short-Term Memory (LSTM) recurrent neural networks implemented in PyTorch to capture multi-horizon temporal dependencies.",
                "High-Throughput Validation: Evaluates sequential telemetry with 15+ statistical verification metrics across spatial grids and temporal lead times.",
                "Automated Analytics: Produces performance reports comparing predictive curves against observed real-world telemetry."
            ]
        },
        {
            id: "legal-doc-analyzer",
            title: "AI Legal Document Analyzer with Fraud Detection",
            timeline: "Apr 2025",
            domain: "NLP, LLMs & Contractual Forgery Auditing",
            category: "civic-nlp",
            img: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=800",
            github: "https://github.com/harshitb206",
            badge: "HACKATHON WINNER",
            tech: ["Python", "HuggingFace", "Flask", "Streamlit", "Tesseract OCR"],
            description: "An award-winning Natural Language Processing and OCR contract auditing pipeline built to triage anomalies and verify structural documents.",
            details: [
                "Award Credentials: Won 3rd Prize in Hack-O-Mania'25 with a cash reward of ₹5,000.",
                "Dual Analysis Pipeline: Integrates Semantic Contract Parsing (definitions, obligations, timelines) and Layout Forgery Detection (font tampering, signature verification).",
                "Automated Anomaly Triaging: Classifies and alerts across 3 distinct anomaly categories: suspicious deceptive clauses, omitted statutory terms, and formatting discrepancies."
            ]
        },
        {
            id: "safe-drive",
            title: "Safe Drive — IoT Drowsiness & Fatigue System",
            timeline: "2024",
            domain: "Edge Computer Vision & Real-Time IoT Safety",
            category: "iot-cv",
            img: "https://images.unsplash.com/photo-1555664424-778a1e5e1b48?auto=format&fit=crop&q=80&w=800",
            github: "https://github.com/harshitb206/SafeDrive",
            badge: "1ST PRIZE NATIONAL",
            tech: ["OpenCV", "MediaPipe", "Raspberry Pi", "Python", "Hardware Sensors"],
            description: "High-performance edge vision fatigue prevention system calculating driver visual fatigue indicators directly on edge-controller units.",
            details: [
                "Award Credentials: Won 1st Prize at Innogeeks 3.0 National Hackathon (Awarded ₹70,000 Cash Prize).",
                "Edge Facial Landmark Tracking: Calculates real-time Eye Aspect Ratio (EAR) and Mouth Aspect Ratio (MAR) at 30+ FPS directly on edge hardware.",
                "Multi-Stage Fatigue Classification: Identifies micro-sleeps, prolonged eyelid closure, and yawning patterns with minimal latency."
            ]
        },
        {
            id: "ghar-ghar-gyaan",
            title: "Ghar Ghar Gyaan (Civic Rights Advisor)",
            timeline: "2024",
            domain: "Multilingual AI & Inclusive Voice Synthesis",
            category: "civic-nlp",
            img: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80&w=800",
            github: "https://github.com/harshitb206/GharGharGyaan",
            badge: "2ND PRIZE NATIONAL",
            tech: ["Streamlit", "Flask", "Twilio API", "gTTS", "Python NLP"],
            description: "Omni-channel civic rights advisory network designed to translate regulatory legal frameworks and health rights into rural dialects.",
            details: [
                "Award Credentials: Won 2nd Prize at Hackowasp 7.0 Ideathon.",
                "Omni-Channel Accessibility: Serves users across multiple communication mediums including Web UI, Twilio SMS gateways, and synthesized voice calls.",
                "Low-Bandwidth Support: Enables SMS-based query-response loops for users without high-speed internet access."
            ]
        },
        {
            id: "nivaran",
            title: "Nivaran (Citizen Grievance Resolution)",
            timeline: "Full-Stack System",
            domain: "Civic Governance & Infrastructure Tracking",
            category: "civic-nlp",
            img: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80&w=800",
            github: "https://github.com/harshitb206/Nivaran",
            badge: "PRODUCTION PORTAL",
            tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
            description: "Centralized full-stack grievance portal allowing geo-tagged reporting and department-level issue routing.",
            details: [
                "End-to-End Civic Portal: Centralized web platform where citizens log municipal issues (roads, sanitation, water) with geotagging and photo uploads.",
                "Real-Time Ticket Management: Departmental routing with status tracking (Submitted, Under Review, In Progress, Resolved)."
            ]
        },
        {
            id: "money-ai-tracker",
            title: "Money AI Tracker & Price Predictor",
            timeline: "Jun 2025 – Jul 2025",
            domain: "Supervised ML & Financial Analytics",
            category: "deep-learning",
            img: "https://media.gettyimages.com/id/2219427207/photo/closeup-of-young-asian-man-working-from-home-using-calculator-and-reviewing-financial.jpg?s=612x612&w=0&k=20&c=0HMGKNwUIxbOgsG6vw-OG1ZZAuaCyYV64TFLEsRFRfo=?auto=format&fit=crop&q=80&w=800",
            github: "https://github.com/harshitb206/Expenza",
            badge: "FINTECH INTERN",
            tech: ["Python", "Scikit-Learn", "Pandas", "NumPy", "Flask", "Streamlit"],
            description: "Financial intelligence and supervised ML pricing pipelines developed during software internship at Sensation Software.",
            details: [
                "Feature Engineering & Modeling: Built multivariable regression and classification pipelines for used-vehicle valuation and personal budget forecasting.",
                "Model Validation: Evaluated algorithms across R², MAE, RMSE, and Classification Accuracy metrics to prevent overfitting."
            ]
        }
    ];

    // ----------------------------------------------------------------------
    // SECTION 2: SCROLL-REVEAL & SCROLL-SPY ACTIVE LINKS
    // ----------------------------------------------------------------------
    const scrollElements = document.querySelectorAll(".reveal-on-scroll");
    
    const scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    });
    
    scrollElements.forEach(el => scrollObserver.observe(el));
    
    // Highlight Navbar Active Link on Scroll
    const sections = document.querySelectorAll("section");
    const navLinks = document.querySelectorAll(".nav-link-item");
    
    window.addEventListener("scroll", () => {
        let currentSectionId = "";
        sections.forEach(sec => {
            const sectionTop = sec.offsetTop;
            const sectionHeight = sec.clientHeight;
            if (window.scrollY >= (sectionTop - 120)) {
                currentSectionId = sec.getAttribute("id");
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove("active");
            if (link.getAttribute("href") === `#${currentSectionId}`) {
                link.classList.add("active");
            }
        });
    });

    // ----------------------------------------------------------------------
    // SECTION 3: PROJECTS INJECTOR, SEARCH & FILTER
    // ----------------------------------------------------------------------
    const projectsGrid = document.getElementById("projects-grid-container");
    const searchInput = document.getElementById("project-search");
    const filterButtons = document.querySelectorAll(".tag-btn");
    
    // Merge custom GitHub projects stored in LocalStorage
    let customProjects = [];
    try {
        const stored = localStorage.getItem("custom_projects");
        if (stored) {
            customProjects = JSON.parse(stored);
        }
    } catch (e) {
        console.error("Failed to load custom projects:", e);
    }
    const allProjects = [...projectsData, ...customProjects];

    function injectProjects(items) {
        if (!projectsGrid) return;
        projectsGrid.innerHTML = "";
        
        if (items.length === 0) {
            projectsGrid.innerHTML = `
                <div class="text-mute" style="grid-column: 1 / -1; text-align: center; padding: 40px 0; font-size: 0.8rem;">
                    No deployments matched your search query parameters.
                </div>`;
            return;
        }
        
        items.forEach(proj => {
            const card = document.createElement("div");
            card.className = "project-card";
            card.setAttribute("data-id", proj.id);
            
            card.innerHTML = `
                <div class="p-image-wrapper">
                    <img src="${proj.img}" alt="${proj.title}" loading="lazy">
                    <div class="p-overlay-overlay"></div>
                    <div class="p-badge ${proj.badge.includes('1ST') || proj.badge.includes('WINNER') ? 'award' : ''}">${proj.badge}</div>
                </div>
                <div class="p-info">
                    <div>
                        <h3>${proj.title}</h3>
                        <p class="p-desc">${proj.description}</p>
                    </div>
                    <div class="p-tech-row">
                        ${proj.tech.slice(0, 4).map(t => `<span class="p-tech-tag">${t}</span>`).join('')}
                        ${proj.tech.length > 4 ? `<span class="p-tech-tag">+${proj.tech.length - 4}</span>` : ''}
                    </div>
                </div>`;
            
            card.addEventListener("click", () => openProjectModal(proj));
            
            projectsGrid.appendChild(card);
        });
    }
    
    function filterAndSearchProjects() {
        const query = searchInput.value.toLowerCase().trim();
        const activeFilterBtn = document.querySelector(".tag-btn.active");
        const filter = activeFilterBtn ? activeFilterBtn.getAttribute("data-filter") : "all";
        
        // Fetch fresh localStorage data for filters
        let freshStored = [];
        try {
            const stored = localStorage.getItem("custom_projects");
            if (stored) freshStored = JSON.parse(stored);
        } catch(e){}
        const currentAllProjects = [...projectsData, ...freshStored];

        const filtered = currentAllProjects.filter(proj => {
            const matchesFilter = (filter === "all" || proj.category === filter);
            const matchesQuery = (
                proj.title.toLowerCase().includes(query) ||
                proj.description.toLowerCase().includes(query) ||
                proj.tech.some(t => t.toLowerCase().includes(query))
            );
            return matchesFilter && matchesQuery;
        });
        
        injectProjects(filtered);
    }
    
    if (searchInput) {
        searchInput.addEventListener("input", filterAndSearchProjects);
    }
    
    filterButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            filterButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            filterAndSearchProjects();
        });
    });
    
    injectProjects(allProjects);

    // ----------------------------------------------------------------------
    // DEVELOPER SYNC MODE (GITHUB AUTOMATION)
    // ----------------------------------------------------------------------
    let logoClicks = 0;
    const logo = document.querySelector(".nav-logo");
    if (logo) {
        logo.style.cursor = "pointer";
        logo.addEventListener("click", () => {
            logoClicks++;
            if (logoClicks >= 5) {
                activateAdminMode();
            }
        });
    }

    if (window.location.search.includes("admin=true")) {
        activateAdminMode();
    }

    function activateAdminMode() {
        if (document.getElementById("github-sync-panel")) return;

        const syncPanel = document.createElement("div");
        syncPanel.id = "github-sync-panel";
        syncPanel.className = "reveal-on-scroll visible";
        syncPanel.style.cssText = `
            background: rgba(10, 15, 29, 0.75);
            backdrop-filter: blur(12px);
            border: 1px solid var(--border-color);
            border-radius: 8px;
            padding: 20px;
            margin: 20px 0;
            color: var(--text-primary);
        `;

        syncPanel.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:15px; border-bottom:1px solid rgba(255,255,255,0.1); padding-bottom:10px;">
                <h3 style="font-size:0.95rem; font-weight:800; color:var(--gold); display:flex; align-items:center; gap:8px;">
                    <i class="fa-brands fa-github"></i> Developer Sync Mode (Active)
                </h3>
                <span style="font-size:0.65rem; color:var(--text-light); background:rgba(217,119,6,0.15); padding:2px 6px; border-radius:4px; font-weight:700;">LOCAL ONLY</span>
            </div>
            <p style="font-size:0.75rem; color:var(--text-secondary); margin-bottom:15px;">
                Fetch and toggle projects from your GitHub repository. These additions are saved in your local browser sandbox and will not be displayed to recruiters or other users.
            </p>
            <div style="display:flex; gap:10px; margin-bottom:15px;">
                <button id="fetch-github-btn" class="btn-download-file" style="padding: 6px 12px; font-size: 0.7rem; border-radius: 4px; color:var(--gold); background:rgba(179,143,77,0.12); border:1px solid rgba(179,143,77,0.2); cursor:pointer;">
                    Fetch Repositories
                </button>
                <button id="clear-custom-btn" style="padding: 6px 12px; font-size: 0.7rem; border:1px solid rgba(255,0,0,0.3); background:rgba(255,0,0,0.05); color:#f87171; border-radius:4px; cursor:pointer;">
                    Reset Added Projects
                </button>
            </div>
            <div id="github-repos-list" style="max-height:220px; overflow-y:auto; font-size:0.72rem; display:flex; flex-direction:column; gap:8px;">
                <!-- repos will be loaded here -->
            </div>
        `;

        const filterBar = document.querySelector(".filter-bar");
        if (filterBar) {
            filterBar.parentNode.insertBefore(syncPanel, filterBar.nextSibling);
        }

        const fetchBtn = document.getElementById("fetch-github-btn");
        const reposList = document.getElementById("github-repos-list");
        const clearBtn = document.getElementById("clear-custom-btn");

        clearBtn.addEventListener("click", () => {
            if (confirm("Are you sure you want to clear all synced GitHub projects from your local browser view?")) {
                localStorage.removeItem("custom_projects");
                alert("Custom projects cleared. Page will refresh to update the grid.");
                window.location.reload();
            }
        });

        fetchBtn.addEventListener("click", () => {
            fetchBtn.textContent = "Fetching...";
            fetchBtn.disabled = true;

            fetch("https://api.github.com/users/harshitb206/repos?sort=updated&per_page=30")
                .then(res => {
                    if (!res.ok) throw new Error("API call failed");
                    return res.json();
                })
                .then(repos => {
                    fetchBtn.textContent = "Refresh List";
                    fetchBtn.disabled = false;
                    renderReposList(repos);
                })
                .catch(err => {
                    console.error(err);
                    fetchBtn.textContent = "Error Loading";
                    fetchBtn.disabled = false;
                    reposList.innerHTML = `<span style="color:#ef4444;">Error fetching repositories. Please check connection.</span>`;
                });
        });
    }

    function renderReposList(repos) {
        const reposList = document.getElementById("github-repos-list");
        if (!reposList) return;
        reposList.innerHTML = "";

        let customProjects = [];
        try {
            const stored = localStorage.getItem("custom_projects");
            if (stored) customProjects = JSON.parse(stored);
        } catch(e){}

        repos.forEach(repo => {
            const isAdded = customProjects.some(p => p.id === `github-${repo.id}`);
            const item = document.createElement("div");
            item.style.cssText = `
                display: flex;
                justify-content: space-between;
                align-items: center;
                background: rgba(255, 255, 255, 0.03);
                border: 1px solid rgba(255,255,255,0.06);
                border-radius: 4px;
                padding: 8px 12px;
            `;

            item.innerHTML = `
                <div style="display:flex; flex-direction:column; gap:2px; max-width:75%;">
                    <strong style="color:var(--text-primary); font-size:0.75rem;">${repo.name}</strong>
                    <span style="color:var(--text-light); font-size:0.65rem; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">
                        ${repo.description || "No description provided."}
                    </span>
                </div>
                <button class="toggle-repo-btn" data-id="${repo.id}" style="
                    padding: 4px 10px;
                    font-size: 0.65rem;
                    border-radius: 4px;
                    border: none;
                    cursor: pointer;
                    font-weight: 700;
                    background: ${isAdded ? '#10b981' : '#b38f4d'};
                    color: white;
                ">
                    ${isAdded ? 'Added' : 'Sync Project'}
                </button>
            `;

            const toggleBtn = item.querySelector(".toggle-repo-btn");
            toggleBtn.addEventListener("click", () => {
                toggleRepo(repo, toggleBtn);
            });

            reposList.appendChild(item);
        });
    }

    function toggleRepo(repo, btn) {
        let customProjects = [];
        try {
            const stored = localStorage.getItem("custom_projects");
            if (stored) customProjects = JSON.parse(stored);
        } catch(e){}

        const targetId = `github-${repo.id}`;
        const index = customProjects.findIndex(p => p.id === targetId);

        if (index > -1) {
            customProjects.splice(index, 1);
            btn.textContent = "Sync Project";
            btn.style.background = "#b38f4d";
        } else {
            const newProj = {
                id: targetId,
                title: repo.name.replace(/[-_]/g, ' ').replace(/\b\w/g, c => c.toUpperCase()),
                timeline: `Updated ${new Date(repo.updated_at).toLocaleDateString()}`,
                domain: "GitHub Repository Sync",
                category: "github-sync",
                img: "https://images.unsplash.com/photo-1618401471353-b98aedd07871?auto=format&fit=crop&q=80&w=800",
                github: repo.html_url,
                badge: "GITHUB REPO",
                tech: repo.language ? [repo.language] : ["Source Code"],
                description: repo.description || "Source code repository imported dynamically from GitHub API.",
                details: [
                    `Stars: ${repo.stargazers_count} | Open Issues: ${repo.open_issues_count}`,
                    `Created at: ${new Date(repo.created_at).toLocaleDateString()}`,
                    `Clone URL: ${repo.clone_url}`
                ]
            };
            customProjects.push(newProj);
            btn.textContent = "Added";
            btn.style.background = "#10b981";
        }

        localStorage.setItem("custom_projects", JSON.stringify(customProjects));
        
        let freshStored = [];
        try {
            const stored = localStorage.getItem("custom_projects");
            if (stored) freshStored = JSON.parse(stored);
        } catch(e){}
        const updatedAllProjects = [...projectsData, ...freshStored];
        
        injectProjects(updatedAllProjects);
        filterAndSearchProjects();
    }

    // ----------------------------------------------------------------------
    // SECTION 4: DETAILED PROJECT DETAIL POPUP MODAL
    // ----------------------------------------------------------------------
    const projectModal = document.getElementById("project-modal");
    const closeModalBtn = document.getElementById("close-modal-btn");
    const modalContent = projectModal ? projectModal.querySelector(".modal-body-content") : null;
    
    function openProjectModal(project) {
        if (!projectModal || !modalContent) return;
        
        modalContent.innerHTML = `
            <div class="modal-head">
                <h2>${project.title}</h2>
                <div class="modal-timeline-meta">DEPLOYMENT LIFECYCLE: ${project.timeline}</div>
            </div>
            
            <div class="modal-row">
                <div class="m-info-block">
                    <span class="lbl">PROJECT DOMAIN</span>
                    <span class="val text-gold">${project.domain}</span>
                </div>
                <div class="m-info-block">
                    <span class="lbl">CERTIFICATION CLASS</span>
                    <span class="val text-emerald">${project.badge}</span>
                </div>
            </div>
            
            <div class="modal-text-desc">
                <h3>TECHNOLOGY SUMMARY</h3>
                <div class="p-tech-row" style="margin-bottom: 20px;">
                    ${project.tech.map(t => `<span class="p-tech-tag" style="font-size:0.65rem; padding:4px 8px;">${t}</span>`).join('')}
                </div>
                
                <h3>IN-DEPTH DETAILS</h3>
                <ul>
                    ${project.details.map(d => `<li>${d}</li>`).join('')}
                </ul>
            </div>
            
            <div class="modal-footer">
                <a href="${project.github}" target="_blank" rel="noopener noreferrer" class="btn-primary" style="padding: 8px 16px;">
                    <i class="fa-brands fa-github"></i> Access Repository
                </a>
            </div>`;
        
        projectModal.classList.add("active");
    }
    
    if (closeModalBtn) {
        closeModalBtn.addEventListener("click", () => {
            projectModal.classList.remove("active");
        });
    }
    
    if (projectModal) {
        projectModal.addEventListener("click", (e) => {
            if (e.target === projectModal) {
                projectModal.classList.remove("active");
            }
        });
    }

    // ----------------------------------------------------------------------
    // SECTION 5: GIS METEOROLOGICAL RADAR SIMULATION (Emerald/Gold Theme)
    // ----------------------------------------------------------------------
    const simCanvas = document.getElementById("gis-sim-canvas");
    
    if (simCanvas) {
        const simCtx = simCanvas.getContext("2d");
        const simAlert = document.getElementById("sim-alert");
        const runSimBtn = document.getElementById("run-sim-btn");
        
        const csiVal = document.getElementById("sim-csi");
        const rmseVal = document.getElementById("sim-rmse");
        const hssVal = document.getElementById("sim-hss");
        const pixelsVal = document.getElementById("sim-pixels");
        
        let isSimulating = false;
        let simFrameId = null;
        let pixelProgress = 0;
        
        simCanvas.width = 400;
        simCanvas.height = 200;
        
        function drawGridRadar(angle) {
            // Dark canvas clear for dark mode
            simCtx.fillStyle = "rgba(10, 15, 29, 0.35)";
            simCtx.fillRect(0, 0, simCanvas.width, simCanvas.height);
            
            // Soft grid circles
            simCtx.strokeStyle = "rgba(179, 143, 77, 0.12)";
            simCtx.lineWidth = 1;
            
            const centerX = simCanvas.width / 2;
            const centerY = simCanvas.height / 2;
            
            simCtx.beginPath();
            simCtx.arc(centerX, centerY, 40, 0, Math.PI * 2);
            simCtx.arc(centerX, centerY, 80, 0, Math.PI * 2);
            simCtx.stroke();
            
            for (let x = 10; x < simCanvas.width; x += 20) {
                for (let y = 10; y < simCanvas.height; y += 20) {
                    const factor = Math.sin(x * 0.06 + angle) * Math.cos(y * 0.06 - angle);
                    if (factor > 0.45) {
                        simCtx.fillStyle = `rgba(11, 102, 92, ${factor - 0.25})`; // Deep Emerald
                        simCtx.fillRect(x - 7, y - 7, 14, 14);
                    } else if (factor > 0.15) {
                        simCtx.fillStyle = `rgba(179, 143, 77, ${factor - 0.15})`; // Soft Gold
                        simCtx.fillRect(x - 7, y - 7, 14, 14);
                    }
                }
            }
            
            // Sweep Line in Gold/Emerald
            simCtx.strokeStyle = "rgba(11, 102, 92, 0.3)";
            simCtx.beginPath();
            simCtx.moveTo(centerX, centerY);
            const endX = centerX + Math.cos(angle) * 140;
            const endY = centerY + Math.sin(angle) * 140;
            simCtx.lineTo(endX, endY);
            simCtx.stroke();
        }
        
        let radarAngle = 0;
        function simLoop() {
            if (!isSimulating) return;
            
            radarAngle += 0.02;
            drawGridRadar(radarAngle);
            
            pixelProgress += Math.floor(Math.random() * 15000) + 5000;
            if (pixelProgress > 75000000) pixelProgress = 0;
            if (pixelsVal) pixelsVal.textContent = pixelProgress.toLocaleString();
            
            if (Math.random() > 0.85) {
                if (csiVal) csiVal.textContent = (0.76 + Math.random() * 0.04).toFixed(2);
                if (rmseVal) rmseVal.textContent = (2.10 + Math.random() * 0.4).toFixed(2) + " mm";
                if (hssVal) hssVal.textContent = (0.80 + Math.random() * 0.03).toFixed(2);
            }
            
            simFrameId = requestAnimationFrame(simLoop);
        }
        
        if (runSimBtn) {
            runSimBtn.addEventListener("click", () => {
                if (!isSimulating) {
                    isSimulating = true;
                    runSimBtn.innerHTML = `<i class="fa-solid fa-stop"></i> Stop Run`;
                    runSimBtn.style.borderColor = "var(--danger)";
                    runSimBtn.style.color = "var(--danger)";
                    if (simAlert) {
                        simAlert.textContent = "Verifying forecasts (JMA vs NCUM vs GFS)...";
                        simAlert.style.color = "var(--emerald)";
                    }
                    simLoop();
                } else {
                    isSimulating = false;
                    cancelAnimationFrame(simFrameId);
                    runSimBtn.innerHTML = `<i class="fa-solid fa-play"></i> Run Verification`;
                    runSimBtn.style.borderColor = "var(--emerald)";
                    runSimBtn.style.color = "var(--emerald)";
                    if (simAlert) {
                        simAlert.textContent = "Simulator idle.";
                        simAlert.style.color = "var(--text-light)";
                    }
                    drawGridRadar(0);
                }
            });
        }
        drawGridRadar(0);
    }

    // ----------------------------------------------------------------------
    // SECTION 6: BACKGROUND 3D WEBGL SPATIAL SYSTEM (Three.js Nodes & GIS Terrain)
    // ----------------------------------------------------------------------
    const canvas = document.getElementById("particle-canvas");
    if (canvas) {
        let useWebGL = false;
        try {
            useWebGL = (typeof THREE !== "undefined") && !!window.WebGLRenderingContext && !!document.createElement('canvas').getContext('webgl');
        } catch (e) {
            useWebGL = false;
        }

        if (useWebGL) {
            initThreeJS();
        } else {
            init2DParticles();
        }
    }

    function initThreeJS() {
        const renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.setSize(window.innerWidth, window.innerHeight);

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
        
        let currentCamPos = new THREE.Vector3(0, 5, 85);
        let currentCamLook = new THREE.Vector3(0, 0, 0);
        camera.position.copy(currentCamPos);
        camera.lookAt(currentCamLook);

        // Ambient and Directional Lighting for 3D Shaded Objects
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.35);
        scene.add(ambientLight);

        const dirLightGold = new THREE.DirectionalLight(0xd97706, 0.85); // Gold light
        dirLightGold.position.set(2, 2, 2);
        scene.add(dirLightGold);

        const dirLightEmerald = new THREE.DirectionalLight(0x10b981, 0.85); // Emerald light
        dirLightEmerald.position.set(-2, -2, 2);
        scene.add(dirLightEmerald);

        const pointLight = new THREE.PointLight(0xffffff, 0.5, 150);
        pointLight.position.set(0, 0, 40);
        scene.add(pointLight);

        // Group for Floating 3D Geometries
        const floatGroup = new THREE.Group();
        scene.add(floatGroup);

        // 1. Torus Knot (Complex Spatial Optimizations)
        const torusGeo = new THREE.TorusKnotGeometry(9, 2.6, 120, 16);
        const torusMat = new THREE.MeshStandardMaterial({
            color: 0x10b981, // Emerald Green
            metalness: 0.95,
            roughness: 0.05,
            wireframe: true,
            transparent: true,
            opacity: 0.24
        });
        const torusKnot = new THREE.Mesh(torusGeo, torusMat);
        torusKnot.position.set(-35, 20, -25);
        floatGroup.add(torusKnot);

        // 2. Dodecahedron (GIS Spatial Nodes)
        const dodecaGeo = new THREE.DodecahedronGeometry(7, 0);
        const dodecaMat = new THREE.MeshStandardMaterial({
            color: 0xd97706, // Premium Gold
            metalness: 0.9,
            roughness: 0.1,
            wireframe: true,
            transparent: true,
            opacity: 0.26
        });
        const dodeca = new THREE.Mesh(dodecaGeo, dodecaMat);
        dodeca.position.set(45, -12, -15);
        floatGroup.add(dodeca);

        // 3. Octahedron (Neural Input Crystalline Node)
        const octaGeo = new THREE.OctahedronGeometry(6.5, 0);
        const octaMat = new THREE.MeshStandardMaterial({
            color: 0x06b6d4, // Cyan Accent
            metalness: 0.8,
            roughness: 0.15,
            wireframe: true,
            transparent: true,
            opacity: 0.28
        });
        const octa = new THREE.Mesh(octaGeo, octaMat);
        octa.position.set(15, -28, 20);
        floatGroup.add(octa);

        function createCircleTexture() {
            const size = 32;
            const texCanvas = document.createElement('canvas');
            texCanvas.width = size;
            texCanvas.height = size;
            const tCtx = texCanvas.getContext('2d');
            
            const grad = tCtx.createRadialGradient(size/2, size/2, 0, size/2, size/2, size/2);
            grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
            grad.addColorStop(0.2, 'rgba(255, 255, 255, 0.9)');
            grad.addColorStop(0.5, 'rgba(255, 255, 255, 0.2)');
            grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
            
            tCtx.fillStyle = grad;
            tCtx.beginPath();
            tCtx.arc(size/2, size/2, size/2, 0, Math.PI * 2);
            tCtx.fill();
            return new THREE.CanvasTexture(texCanvas);
        }

        const particleCount = 140;
        const geometry = new THREE.BufferGeometry();
        const positions = new Float32Array(particleCount * 3);
        const colors = new Float32Array(particleCount * 3);
        const particleVelocities = [];

        const colorGold = new THREE.Color('#d97706');
        const colorEmerald = new THREE.Color('#10b981');

        for (let i = 0; i < particleCount; i++) {
            positions[i * 3] = (Math.random() - 0.5) * 160;
            positions[i * 3 + 1] = (Math.random() - 0.5) * 100;
            positions[i * 3 + 2] = (Math.random() - 0.5) * 160;

            const isGold = Math.random() > 0.5;
            const col = isGold ? colorGold : colorEmerald;
            colors[i * 3] = col.r;
            colors[i * 3 + 1] = col.g;
            colors[i * 3 + 2] = col.b;

            particleVelocities.push(new THREE.Vector3(
                (Math.random() - 0.5) * 0.12,
                (Math.random() - 0.5) * 0.12,
                (Math.random() - 0.5) * 0.12
            ));
        }

        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

        const pointsMaterial = new THREE.PointsMaterial({
            size: 3.5,
            vertexColors: true,
            transparent: true,
            opacity: 0.85,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
            map: createCircleTexture()
        });

        const points = new THREE.Points(geometry, pointsMaterial);
        scene.add(points);

        const maxConnections = 250;
        const linePositions = new Float32Array(maxConnections * 2 * 3);
        const lineColors = new Float32Array(maxConnections * 2 * 3);

        const linesGeometry = new THREE.BufferGeometry();
        linesGeometry.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
        linesGeometry.setAttribute('color', new THREE.BufferAttribute(lineColors, 3));

        const linesMaterial = new THREE.LineBasicMaterial({
            vertexColors: true,
            transparent: true,
            opacity: 0.22,
            blending: THREE.AdditiveBlending,
            depthWrite: false
        });

        const lines = new THREE.LineSegments(linesGeometry, linesMaterial);
        scene.add(lines);

        const gridWidth = 240;
        const gridHeight = 240;
        const segments = 35;
        const gridGeo = new THREE.PlaneGeometry(gridWidth, gridHeight, segments, segments);
        gridGeo.rotateX(-Math.PI / 2);
        gridGeo.translate(0, -45, 0);

        const gridMat = new THREE.MeshBasicMaterial({
            color: 0xd97706,
            wireframe: true,
            transparent: true,
            opacity: 0.08,
            blending: THREE.NormalBlending,
            depthWrite: false
        });

        const gridMesh = new THREE.Mesh(gridGeo, gridMat);
        scene.add(gridMesh);

        const gridPositions = gridGeo.attributes.position;
        const originalY = new Float32Array(gridPositions.count);
        for (let i = 0; i < gridPositions.count; i++) {
            originalY[i] = gridPositions.getY(i);
        }

        const getScrollPercent = () => {
            const h = document.documentElement,
                  b = document.body,
                  st = 'scrollTop',
                  sh = 'scrollHeight';
            return (h[st] || b[st]) / ((h[sh] || b[sh]) - h.clientHeight);
        };

        let mouseX = 0, mouseY = 0;
        window.addEventListener('mousemove', (e) => {
            mouseX = (e.clientX - window.innerWidth / 2) / (window.innerWidth / 2);
            mouseY = (e.clientY - window.innerHeight / 2) / (window.innerHeight / 2);
        });

        window.addEventListener('resize', () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        });

        let animId;
        function animate() {
            animId = requestAnimationFrame(animate);

            const time = Date.now() * 0.0006;
            const posArr = geometry.attributes.position.array;

            // Rotate 3D Floating Geometries
            torusKnot.rotation.x += 0.0035;
            torusKnot.rotation.y += 0.0045;

            dodeca.rotation.y += 0.005;
            dodeca.rotation.z += 0.0025;

            octa.rotation.x += 0.004;
            octa.rotation.z += 0.006;

            // Slow drift floating group coordinates
            floatGroup.position.y = Math.sin(time * 0.8) * 1.5;

            for (let i = 0; i < particleCount; i++) {
                posArr[i * 3] += particleVelocities[i].x;
                posArr[i * 3 + 1] += particleVelocities[i].y;
                posArr[i * 3 + 2] += particleVelocities[i].z;

                if (Math.abs(posArr[i * 3]) > 80) particleVelocities[i].x *= -1;
                if (Math.abs(posArr[i * 3 + 1]) > 50) particleVelocities[i].y *= -1;
                if (Math.abs(posArr[i * 3 + 2]) > 80) particleVelocities[i].z *= -1;
            }
            geometry.attributes.position.needsUpdate = true;

            let linesCount = 0;
            const linePosArr = linesGeometry.attributes.position.array;
            const lineColorArr = linesGeometry.attributes.color.array;

            for (let i = 0; i < maxConnections * 2 * 3; i++) {
                linePosArr[i] = 0;
                lineColorArr[i] = 0;
            }

            for (let i = 0; i < particleCount; i++) {
                for (let j = i + 1; j < particleCount; j++) {
                    const dx = posArr[i * 3] - posArr[j * 3];
                    const dy = posArr[i * 3 + 1] - posArr[j * 3 + 1];
                    const dz = posArr[i * 3 + 2] - posArr[j * 3 + 2];
                    const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

                    if (dist < 28 && linesCount < maxConnections) {
                        const idx1 = linesCount * 2 * 3;
                        const idx2 = (linesCount * 2 + 1) * 3;

                        linePosArr[idx1] = posArr[i * 3];
                        linePosArr[idx1 + 1] = posArr[i * 3 + 1];
                        linePosArr[idx1 + 2] = posArr[i * 3 + 2];

                        linePosArr[idx2] = posArr[j * 3];
                        linePosArr[idx2 + 1] = posArr[j * 3 + 1];
                        linePosArr[idx2 + 2] = posArr[j * 3 + 2];

                        lineColorArr[idx1] = colors[i * 3];
                        lineColorArr[idx1 + 1] = colors[i * 3 + 1];
                        lineColorArr[idx1 + 2] = colors[i * 3 + 2];

                        lineColorArr[idx2] = colors[j * 3];
                        lineColorArr[idx2 + 1] = colors[j * 3 + 1];
                        lineColorArr[idx2 + 2] = colors[j * 3 + 2];

                        linesCount++;
                    }
                }
            }
            linesGeometry.attributes.position.needsUpdate = true;
            linesGeometry.attributes.color.needsUpdate = true;
            linesGeometry.setDrawRange(0, linesCount * 2);

            for (let i = 0; i < gridPositions.count; i++) {
                const x = gridPositions.getX(i);
                const z = gridPositions.getZ(i);
                const heightDisplacement = Math.sin(x * 0.05 + time) * Math.cos(z * 0.05 + time) * 4.5;
                gridPositions.setY(i, originalY[i] + heightDisplacement);
            }
            gridPositions.needsUpdate = true;

            const scrollPct = getScrollPercent();
            let targetCamPos = new THREE.Vector3(0, 5, 85);
            let targetCamLook = new THREE.Vector3(0, 0, 0);

            if (scrollPct <= 0.25) {
                const t = scrollPct / 0.25;
                targetCamPos.lerpVectors(new THREE.Vector3(0, 5, 85), new THREE.Vector3(40, 25, 60), t);
                targetCamLook.lerpVectors(new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, -15, 0), t);
            } else if (scrollPct <= 0.5) {
                const t = (scrollPct - 0.25) / 0.25;
                targetCamPos.lerpVectors(new THREE.Vector3(40, 25, 60), new THREE.Vector3(-25, 5, 35), t);
                targetCamLook.lerpVectors(new THREE.Vector3(0, -15, 0), new THREE.Vector3(5, 5, 5), t);
            } else if (scrollPct <= 0.75) {
                const t = (scrollPct - 0.5) / 0.25;
                targetCamPos.lerpVectors(new THREE.Vector3(-25, 5, 35), new THREE.Vector3(45, -10, 70), t);
                targetCamLook.lerpVectors(new THREE.Vector3(5, 5, 5), new THREE.Vector3(-10, 0, 0), t);
            } else {
                const t = Math.min(1.0, (scrollPct - 0.75) / 0.25);
                targetCamPos.lerpVectors(new THREE.Vector3(45, -10, 70), new THREE.Vector3(0, 55, 45), t);
                targetCamLook.lerpVectors(new THREE.Vector3(-10, 0, 0), new THREE.Vector3(0, -45, 0), t);
            }

            targetCamPos.x += mouseX * 12;
            targetCamPos.y += -mouseY * 12;

            currentCamPos.lerp(targetCamPos, 0.04);
            currentCamLook.lerp(targetCamLook, 0.04);

            camera.position.copy(currentCamPos);
            camera.lookAt(currentCamLook);

            renderer.render(scene, camera);
        }
        animate();
    }

    function init2DParticles() {
        const ctx = canvas.getContext("2d");
        let particlesArray = [];
        const numberOfParticles = 35;

        class Particle {
            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.size = Math.random() * 1.5 + 1;
                this.speedX = (Math.random() - 0.5) * 0.3;
                this.speedY = (Math.random() - 0.5) * 0.3;
                this.color = Math.random() > 0.5 ? "rgba(179, 143, 77, 0.18)" : "rgba(11, 102, 92, 0.15)";
            }
            
            update() {
                this.x += this.speedX;
                this.y += this.speedY;
                
                if (this.x > canvas.width || this.x < 0) this.speedX = -this.speedX;
                if (this.y > canvas.height || this.y < 0) this.speedY = -this.speedY;
            }
            
            draw() {
                ctx.fillStyle = this.color;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        function initParticles() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            particlesArray = [];
            for (let i = 0; i < numberOfParticles; i++) {
                particlesArray.push(new Particle());
            }
        }

        function animateParticles() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            for (let i = 0; i < particlesArray.length; i++) {
                particlesArray[i].update();
                particlesArray[i].draw();
                
                for (let j = i + 1; j < particlesArray.length; j++) {
                    const dx = particlesArray[i].x - particlesArray[j].x;
                    const dy = particlesArray[i].y - particlesArray[j].y;
                    const distance = Math.sqrt(dx * dx + dy * dy);
                    
                    if (distance < 130) {
                        ctx.beginPath();
                        ctx.strokeStyle = `rgba(179, 143, 77, ${0.12 - (distance / 130) * 0.12})`;
                        ctx.lineWidth = 0.6;
                        ctx.moveTo(particlesArray[i].x, particlesArray[i].y);
                        ctx.lineTo(particlesArray[j].x, particlesArray[j].y);
                        ctx.stroke();
                    }
                }
            }
            requestAnimationFrame(animateParticles);
        }

        window.addEventListener("resize", () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        });

        initParticles();
        animateParticles();
    }

    // ----------------------------------------------------------------------
    // SECTION 7: MESSAGE TRANSMISSION DISPATCH Form
    // ----------------------------------------------------------------------
    const broadcastForm = document.getElementById("broadcast-form");
    const broadcastAlert = document.getElementById("broadcast-alert");
    
    if (broadcastForm) {
        broadcastForm.addEventListener("submit", (e) => {
            e.preventDefault();
            
            const nameVal = document.getElementById("b-name").value;
            const emailVal = document.getElementById("b-email").value;
            const subjectVal = document.getElementById("b-subject").value;
            const messageVal = document.getElementById("b-message").value;
            const submitBtn = broadcastForm.querySelector("button[type='submit']");
            
            if (broadcastAlert) {
                broadcastAlert.className = "form-alert";
                broadcastAlert.classList.remove("hidden");
                broadcastAlert.textContent = "Sending message transmission...";
            }
            
            // Disable inputs and submit button to prevent duplicate submissions
            const inputs = broadcastForm.querySelectorAll("input, textarea, button");
            inputs.forEach(input => input.disabled = true);
            if (submitBtn) {
                submitBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Transmitting...`;
            }
            
            fetch("https://formsubmit.co/ajax/harshitbhatia206@gmail.com", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json"
                },
                body: JSON.stringify({
                    name: nameVal,
                    email: emailVal,
                    _subject: subjectVal || "New Portfolio Contact Message",
                    message: messageVal,
                    _captcha: "false"
                })
            })
            .then(res => {
                if (!res.ok) {
                    throw new Error("Transmission failed");
                }
                return res.json();
            })
            .then(data => {
                if (broadcastAlert) {
                    broadcastAlert.className = "form-alert success";
                    broadcastAlert.innerHTML = `<i class="fa-solid fa-circle-check"></i> Message sent successfully. Thank you!`;
                }
                broadcastForm.reset();
            })
            .catch(err => {
                console.error("FormSubmit Error:", err);
                if (broadcastAlert) {
                    broadcastAlert.className = "form-alert";
                    broadcastAlert.innerHTML = `<i class="fa-solid fa-circle-xmark" style="color: #ef4444;"></i> Transmission failed. Please try again or email directly.`;
                }
            })
            .finally(() => {
                // Re-enable inputs
                inputs.forEach(input => input.disabled = false);
                if (submitBtn) {
                    submitBtn.innerHTML = `<i class="fa-solid fa-paper-plane"></i> Dispatch Message`;
                }
            });
        });
    }

    // ----------------------------------------------------------------------
    // SECTION 8: SECRET EASTER EGG MATRIX CASCADE (Gold & Emerald Stream)
    // ----------------------------------------------------------------------
    const matrixCanvas = document.getElementById("matrix-canvas");
    let matrixInterval = null;
    let inputBuffer = "";
    
    document.addEventListener("keydown", (e) => {
        inputBuffer = (inputBuffer + e.key.toLowerCase()).slice(-12);
        if (inputBuffer.endsWith("matrix")) {
            startMatrixRain();
        }
    });
    
    function startMatrixRain() {
        if (!matrixCanvas) return;
        const mCtx = matrixCanvas.getContext("2d");
        matrixCanvas.classList.remove("hidden");
        matrixCanvas.width = window.innerWidth;
        matrixCanvas.height = window.innerHeight;
        
        const chars = "01010101100101011001010101100101010110101010110011010110".split("");
        const fontSize = 14;
        const columns = matrixCanvas.width / fontSize;
        
        const rainDrops = [];
        for (let x = 0; x < columns; x++) {
            rainDrops[x] = 1;
        }
        
        function drawMatrix() {
            // Dark translucent clear for dark mode
            mCtx.fillStyle = "rgba(5, 8, 17, 0.05)";
            mCtx.fillRect(0, 0, matrixCanvas.width, matrixCanvas.height);
            
            mCtx.font = fontSize + "px monospace";
            
            for (let i = 0; i < rainDrops.length; i++) {
                const text = chars[Math.floor(Math.random() * chars.length)];
                
                if (Math.random() > 0.97) {
                    mCtx.fillStyle = "#111827"; // Dark slate code leader
                } else if (Math.random() > 0.5) {
                    mCtx.fillStyle = "#0b665c"; // Emerald Green
                } else {
                    mCtx.fillStyle = "#b38f4d"; // Gold
                }
                
                mCtx.fillText(text, i * fontSize, rainDrops[i] * fontSize);
                
                if (rainDrops[i] * fontSize > matrixCanvas.height && Math.random() > 0.985) {
                    rainDrops[i] = 0;
                }
                rainDrops[i]++;
            }
        }
        
        matrixCanvas.addEventListener("click", stopMatrixRain, { once: true });
        matrixInterval = setInterval(drawMatrix, 30);
    }
    
    function stopMatrixRain() {
        if (matrixInterval) {
            clearInterval(matrixInterval);
            matrixCanvas.classList.add("hidden");
        }
    }

    // ----------------------------------------------------------------------
    // SECTION 9: 3D CARD HOVER TILT UTILITY
    // ----------------------------------------------------------------------
    const tiltElements = document.querySelectorAll(
        ".project-card, .stat-card, .skill-category-card, .hero-profile-card, .timeline-item, .broadcast-console"
    );
    
    tiltElements.forEach(el => {
        el.style.transformStyle = "preserve-3d";
        el.style.transition = "transform 0.15s ease-out, box-shadow 0.15s ease-out";
        
        el.addEventListener("mousemove", (e) => {
            const rect = el.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = ((centerY - y) / centerY) * 5; // Max 5 degrees tilt angle
            const rotateY = ((x - centerX) / centerX) * 5;
            
            el.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
        });
        
        el.addEventListener("mouseleave", () => {
            el.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)";
        });
    });

    // ----------------------------------------------------------------------
    // SECTION 10: RESUME MODAL CONTROLLER
    // ----------------------------------------------------------------------
    const resumeModal = document.getElementById("resume-modal");
    const resumeTriggers = document.querySelectorAll(".btn-resume-trigger");
    const closeResumeBtn = document.getElementById("close-resume-btn");
    const printResumeBtn = document.getElementById("print-resume-btn");

    if (resumeModal) {
        resumeTriggers.forEach(trigger => {
            trigger.addEventListener("click", () => {
                resumeModal.classList.add("active");
                document.body.style.overflow = "hidden";
            });
        });

        const closeResume = () => {
            resumeModal.classList.remove("active");
            document.body.style.overflow = "";
        };

        if (closeResumeBtn) {
            closeResumeBtn.addEventListener("click", closeResume);
        }

        resumeModal.addEventListener("click", (e) => {
            if (e.target === resumeModal) {
                closeResume();
            }
        });

        if (printResumeBtn) {
            printResumeBtn.addEventListener("click", () => {
                window.print();
            });
        }

        const downloadFileBtn = resumeModal.querySelector(".btn-download-file");
        if (downloadFileBtn) {
            downloadFileBtn.addEventListener("click", (e) => {
                e.preventDefault(); // Stop download immediately (synchronously)
                
                const fileUrl = downloadFileBtn.getAttribute("href");
                fetch(fileUrl, { method: "HEAD" })
                    .then(response => {
                        if (response.ok) {
                            // Programmatically trigger download if file exists
                            const tempLink = document.createElement('a');
                            tempLink.href = fileUrl;
                            tempLink.download = "harshitResumeneww.pdf";
                            document.body.appendChild(tempLink);
                            tempLink.click();
                            document.body.removeChild(tempLink);
                        } else {
                            showDownloadAlert();
                        }
                    })
                    .catch(() => {
                        showDownloadAlert();
                    });
            });
        }

        function showDownloadAlert() {
            alert(
                "PDF file 'harshitResumeneww.pdf' is not found in the root directory.\n\n" +
                "To enable direct file downloads:\n" +
                "1. Place your PDF resume file in the root folder of this project.\n" +
                "2. Name the file exactly 'harshitResumeneww.pdf'.\n\n" +
                "In the meantime, please use the 'Save / Print PDF' button next to it. In the print menu, select 'Save as PDF' to generate your resume instantly!"
            );
        }
    }
});
