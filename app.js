/**
 * APP DE GUÍA INTERACTIVA DE GIT & GITHUB - VERSIÓN ULTRA-EXTENSA
 * Fundación Somos F5 - 2024
 */

const GUIDE_DATA = {
    1: {
        id: 1,
        title: "Módulo 1: Git Local",
        badge: "Fundamentos",
        desc: "Domina el motor de Git antes de tocar la nube. Sin internet, sin cuentas, solo tú y tu código.",
        objective: "Aprenderás por qué existe el versionado, instalarás la herramienta y realizarás el flujo completo de 'savepoints' locales.",
        sections: [
            {
                type: "theory",
                title: "El Problema y la Solución",
                content: `
                    <p>Git nació para solucionar el caos del desarrollo colaborativo. Antes, enviar código era como enviar cartas; ahora es como editar un documento compartido en tiempo real, pero con memoria perfecta.</p>
                    <div class="alert alert-warning">
                        <i data-lucide="camera"></i>
                        <span><strong>Metáfora de la Cámara:</strong> Tu proyecto es la escena, <code>git add</code> es el enfoque, y <code>git commit</code> es el disparo que guarda la foto en el carrete perpetuo.</span>
                    </div>
                `
            },
            {
                type: "steps",
                title: "Primeros Pasos y Configuración",
                items: [
                    {
                        id: "m1-s1", title: "Instalación Profesional",
                        desc: "Descarga Git y asegúrate de añadirlo al PATH de tu sistema.",
                        action: "Verifica la instalación escribiendo 'git --version' en tu terminal.",
                        tip: "En Windows recomendamos usar Git Bash para una experiencia más cercana a Linux/Mac."
                    },
                    {
                        id: "m1-s2", title: "Identidad Global",
                        desc: "Configura tu firma. Es vital para que el equipo sepa quién hizo qué.",
                        commands: ["git config --global user.name \"Tu Nombre\"", "git config --global user.email \"tu@email.com\""],
                        tip: "Puedes verificar tu config con 'git config --list'."
                    },
                    {
                        id: "m1-s3", title: "Inicializar el Corazón",
                        desc: "Convierte cualquier carpeta en un repositorio Git.",
                        commands: ["mkdir proyecto-f5", "cd proyecto-f5", "git init"],
                        tip: "Aparecerá una carpeta oculta '.git'. Si la borras, borras todo el historial."
                    }
                ]
            }
        ],
        quiz: {
            question: "¿Qué comando usarías para ver qué archivos han sido modificados pero no están preparados para el commit?",
            options: ["git log", "git status", "git init", "git show"],
            answer: 1
        }
    },
    2: {
        id: 2,
        title: "Módulo 2: GitHub y Flujo Remoto",
        badge: "Nube & Seguridad",
        desc: "Aprende a alojar, proteger y documentar tus proyectos en la plataforma líder.",
        objective: "Dominarás la conexión segura entre tu PC y GitHub, y el uso de archivos esenciales como .gitignore.",
        sections: [
            {
                type: "theory",
                title: "¿Por qué GitHub?",
                content: `
                    <p>GitHub es mucho más que un parking de código. Es una red social de código, una herramienta de gestión de proyectos y tu portfolio profesional.</p>
                    <div class="alert alert-info">
                        <i data-lucide="shield-check"></i>
                        <span><strong>Seguridad:</strong> Para conectar tu terminal con GitHub hoy día se necesita un <em>Personal Access Token (PAT)</em> o una clave SSH. Ya no se usan contraseñas normales en la terminal.</span>
                    </div>
                `
            },
            {
                type: "steps",
                title: "Configuración del Repositorio Remoto",
                items: [
                    {
                        id: "m2-s1", title: "Vincular el Servidor",
                        desc: "Dile a tu Git local dónde debe enviar los datos.",
                        commands: ["git remote add origin https://github.com/usuario/repo.git"],
                        tip: "'origin' es el nombre que se le da al servidor remoto principal por estándar."
                    },
                    {
                        id: "m2-s2", title: "El archivo .gitignore",
                        desc: "Crea un archivo llamado '.gitignore' para listar qué archivos NO deben subirse nunca (ej: nodos de dependencias, claves secretas).",
                        action: "Crea el archivo e incluye dentro: node_modules/ y .env",
                        tip: "¡No subas nunca archivos con contraseñas o tokens a GitHub!"
                    },
                    {
                        id: "m2-s3", title: "Subida de Datos (Push)",
                        desc: "Empuja tus commits locales hacia la nube.",
                        commands: ["git branch -M main", "git push -u origin main"],
                        tip: "El flag -u solo se usa la primera vez para establecer la ruta."
                    }
                ]
            },
            {
                type: "theory",
                title: "Clonación y README",
                content: `
                    <p><strong>Clonar:</strong> Cuando quieres trabajar en un proyecto que ya existe en GitHub, no haces 'init', haces <code>git clone [URL]</code>.</p>
                    <div class="card" style="border-left: 4px solid var(--exito)">
                        <h4 style="margin-bottom: 0.5rem">El rostro de tu proyecto: README.md</h4>
                        <p style="font-size: 0.9rem">Es un archivo en formato Markdown que explica para qué sirve tu repo, cómo instalarlo y quién lo mantiene. Un buen README hace brillar tu perfil profesional.</p>
                    </div>
                `
            }
        ],
        quiz: {
            question: "¿Para qué sirve el archivo .gitignore?",
            options: [
                "Para borrar el repositorio local.",
                "Para listar archivos que Git debe ignorar y no subir al servidor.",
                "Para guardar las contraseñas de GitHub.",
                "Para cambiar el nombre del proyecto."
            ],
            answer: 1
        }
    },
    3: {
        id: 3,
        title: "Módulo 3: Colaboración y Ramas",
        badge: "Workflow Pro",
        desc: "Aprende a trabajar con otros desarrolladores sin pisaros el código.",
        objective: "Dominarás las ramas, las Pull Requests y el estándar GitFlow para gestionar proyectos reales.",
        sections: [
            {
                type: "theory",
                title: "La Estrategia GitFlow",
                content: `
                    <p>En el mundo real, no trabajamos todos en la misma rama. Usamos un sistema de organización llamado <strong>GitFlow</strong> para mantener el código de producción a salvo.</p>
                    
                    <div class="gitflow-diagram card">
                        <div class="gitline main">
                            <span class="line-label">MAIN</span>
                            <div class="node" title="Versión Estable"></div>
                            <div class="node v-node" title="V1.1"></div>
                        </div>
                        <div class="gitline develop">
                            <span class="line-label">DEVELOP</span>
                            <div class="node"></div>
                            <div class="node"></div>
                            <div class="node"></div>
                        </div>
                        <div class="gitline feature">
                            <span class="line-label">FEATURE</span>
                            <div class="node"></div>
                            <div class="node"></div>
                        </div>
                    </div>

                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-top: 2rem">
                        <div class="branch-type">
                            <span class="b-badge main">Main</span>
                            <p>El código sagrado. Solo debe contener versiones que funcionan al 100% en producción.</p>
                        </div>
                        <div class="branch-type">
                            <span class="b-badge develop">Develop</span>
                            <p>Donde se unen todas las novedades antes de subirlas a producción.</p>
                        </div>
                        <div class="branch-type">
                            <span class="b-badge feature">Feature</span>
                            <p>Ramas temporales donde desarrollamos cada nueva característica (ej: feature-carrito).</p>
                        </div>
                        <div class="branch-type">
                            <span class="b-badge hotfix">Hotfix</span>
                            <p>Ramas de emergencia para arreglar un fallo crítico en producción de inmediato.</p>
                        </div>
                    </div>
                `
            },
            {
                type: "steps",
                title: "Flujo de Colaboración (Open Source)",
                items: [
                    {
                        id: "m3-s1", title: "Fork: Tu propia copia",
                        desc: "En GitHub, un 'Fork' crea una copia exacta de un proyecto ajeno en tu cuenta para que puedas jugar con él.",
                        action: "Pulsa el botón 'Fork' en la esquina superior derecha de cualquier repositorio público.",
                        tip: "Esto es la base de las contribuciones al código abierto."
                    },
                    {
                        id: "m3-s2", title: "Feature Branches",
                        desc: "Crea una rama específica para cada pequeña mejora.",
                        commands: ["git checkout -b feature-mejorar-estilos"],
                        tip: "Evita trabajar siempre en 'main'. Si algo falla, tu versión principal sigue sana."
                    },
                    {
                        id: "m3-s3", title: "Pull Request (PR)",
                        desc: "Es una propuesta formal. 'He terminado esta mejora en mi rama, ¿la revisas y la unes al proyecto principal?'",
                        action: "Tras hacer push de tu rama, ve a GitHub y pulsa 'Compare & Pull Request'.",
                        tip: "Los PR son el lugar donde ocurre el Code Review: tus compañeros comentan tu código para mejorarlo."
                    }
                ]
            },
            {
                type: "theory",
                title: "Resolución de Conflictos",
                content: `
                    <p>Si dos personas cambian la misma línea, Git te avisará con un mensaje de <strong>CONFLICT</strong>.</p>
                    <div class="terminal-container">
                        <div class="command-line"><span style="color:#ff5f56"><<<< HEAD</span></div>
                        <div class="command-line">Tu versión del código</div>
                        <div class="command-line"><span style="color:#ce9178">=======</span></div>
                        <div class="command-line">La versión del servidor</div>
                        <div class="command-line"><span style="color:#38BDF8">>>>> branch-remota</span></div>
                    </div>
                    <p style="font-size: 0.9rem; margin-top: 0.5rem"><strong>Solución:</strong> Borra lo que no quieras, quita los símbolos raros, guarda, haz <code>git add .</code> y <code>git commit</code>. ¡Conflicto resuelto!</p>
                `
            }
        ],
        quiz: {
            question: "¿Cuándo se produce un conflicto de merge?",
            options: [
                "Cuando falla el internet.",
                "Cuando dos personas editan la misma línea de código y Git no sabe cuál elegir.",
                "Cuando escribes mal un comando.",
                "Cuando borras el archivo .gitignore."
            ],
            answer: 1
        }
    },
    4: {
        id: 4,
        title: "Referencia y Guía de Supervivencia",
        badge: "Manual UX",
        desc: "Tu machete definitivo de comandos y primeros auxilios para errores comunes.",
        type: "reference",
        content: `
            <div class="card fade-in">
                <h3 class="section-title"><i data-lucide="terminal"></i> Machete de Comandos Pro</h3>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-top: 1rem">
                    <div style="border-bottom: 1px solid var(--bordes); padding-bottom: 0.5rem">
                        <code style="color:var(--purpura-primario)">git diff</code>
                        <p style="font-size: 0.75rem; color: var(--texto-secundario)">Muestra cambios línea a línea</p>
                    </div>
                    <div style="border-bottom: 1px solid var(--bordes); padding-bottom: 0.5rem">
                        <code style="color:var(--purpura-primario)">git commit --amend</code>
                        <p style="font-size: 0.75rem; color: var(--texto-secundario)">Corrige el último commit hecho</p>
                    </div>
                    <div style="border-bottom: 1px solid var(--bordes); padding-bottom: 0.5rem">
                        <code style="color:var(--purpura-primario)">git reset --hard</code>
                        <p style="font-size: 0.75rem; color: var(--texto-secundario)">¡PELIGRO! Borra cambios no guardados</p>
                    </div>
                    <div style="border-bottom: 1px solid var(--bordes); padding-bottom: 0.5rem">
                        <code style="color:var(--purpura-primario)">git stash</code>
                        <p style="font-size: 0.75rem; color: var(--texto-secundario)">Guarda cambios temporalmente</p>
                    </div>
                </div>
            </div>
            
            <div class="card fade-in" style="border-left: 4px solid var(--advertencia)">
                <h3 class="section-title"><i data-lucide="languages"></i> El Traductor de Git: Entendiendo la Consola</h3>
                <p style="margin-bottom: 2rem">Git no te grita, te está avisando de forma muy explícita. La clave es no asustarse y leer el mensaje de abajo hacia arriba.</p>
                
                <div class="error-decoder">
                    <div class="decoder-row">
                        <div class="console-box">
                            <span class="error-badge">ERROR</span>
                            <code>fatal: not a git repository (or any of the parent directories)</code>
                        </div>
                        <div class="human-box">
                            <p><strong>Lo que significa:</strong> "No estoy viendo la carpeta oculta .git aquí".</p>
                            <p class="solution"><strong>Solución:</strong> Prueba con <code>ls -a</code>. Si no ves .git, falta un <code>git init</code> o estás en la carpeta equivocada.</p>
                        </div>
                    </div>

                    <div class="decoder-row">
                        <div class="console-box">
                            <span class="error-badge">ERROR</span>
                            <code>error: failed to push some refs... Updates were rejected because the remote contains work that you do not have locally</code>
                        </div>
                        <div class="human-box">
                            <p><strong>Lo que significa:</strong> "Hay cambios en el servidor que tú no tienes en tu PC. Me da miedo borrarlos".</p>
                            <p class="solution"><strong>Solución:</strong> Primero haz un <code>git pull</code> para fusionar lo que hay en GitHub con tu código local.</p>
                        </div>
                    </div>

                    <div class="decoder-row">
                        <div class="console-box">
                            <span class="warning-badge">WARNING</span>
                            <code>error: pathspec 'index.html' did not match any file(s) known to git</code>
                        </div>
                        <div class="human-box">
                            <p><strong>Lo que significa:</strong> "Me has dicho que añada 'index.html', pero no lo encuentro por ninguna parte".</p>
                            <p class="solution"><strong>Solución:</strong> Revisa la ortografía del archivo o usa <code>ls</code> para ver si realmente se llama así.</p>
                        </div>
                    </div>

                    <div class="decoder-row">
                        <div class="console-box">
                            <span class="error-badge">ERROR</span>
                            <code>Automatic merge failed; fix conflicts and then commit the result.</code>
                        </div>
                        <div class="human-box">
                            <p><strong>Lo que significa:</strong> "Dos personas han editado la misma línea. No sé cuál elegir por ti".</p>
                            <p class="solution"><strong>Solución:</strong> Abre el archivo, busca los símbolos <code><<<<</code>, elige la versión ganadora y haz commit.</p>
                        </div>
                    </div>
                </div>
            </div>

            <div class="card fade-in" style="margin-top: 2rem">
                <h3 class="section-title"><i data-lucide="shield-alert"></i> Guía de Supervivencia: Errores Comunes</h3>
                <div style="display: grid; gap: 1.5rem; margin-top: 1rem">
                    <div>
                        <p style="font-weight: 700; color: var(--texto-principal)">¿Error "src refspec main does not match"?</p>
                        <p style="font-size: 0.85rem; color: var(--texto-secundario)">Significa que intentas subir algo que aún no has 'commiteado'. Haz al menos un commit antes del push.</p>
                    </div>
                    <div>
                        <p style="font-weight: 700; color: var(--texto-principal)">¿"Not a git repository"?</p>
                        <p style="font-size: 0.85rem; color: var(--texto-secundario)">No has ejecutado <code>git init</code> o no estás en la carpeta correcta. Usa <code>ls -a</code> para ver si existe la carpeta .git.</p>
                    </div>
                    <div>
                        <p style="font-weight: 700; color: var(--texto-principal)">¿Borré archivos sin querer?</p>
                        <p style="font-size: 0.85rem; color: var(--texto-secundario)">Usa <code>git checkout -- nombrearchivo</code> para recuperarlos del último commit.</p>
                    </div>
                </div>
            </div>

            <div class="alert alert-info fade-in" style="margin-top: 2rem">
                <i data-lucide="heart"></i>
                <span>Recuerda: Git está diseñado para que casi nada sea permanente. No tengas miedo a romper nada, siempre hay una forma de volver atrás.</span>
            </div>
        `
    }
};

class GitApp {
    constructor() {
        this.currentModule = 1;
        this.progress = this.loadJSON('git-steps');
        this.quizzesCompleted = this.loadJSON('git-quizzes');
        this.theme = localStorage.getItem('git-theme') || 'light-mode';
        this.init();
    }

    loadJSON(key) {
        const d = localStorage.getItem(key);
        return d ? JSON.parse(d) : {};
    }

    save() {
        localStorage.setItem('git-steps', JSON.stringify(this.progress));
        localStorage.setItem('git-quizzes', JSON.stringify(this.quizzesCompleted));
        this.updateOverallProgress();
    }

    init() {
        document.body.className = this.theme;
        this.setupEventListeners();
        this.renderModule(this.currentModule);
        this.updateOverallProgress();
    }

    setupEventListeners() {
        document.getElementById('theme-toggle').addEventListener('click', () => {
            this.theme = this.theme === 'light-mode' ? 'dark-mode' : 'light-mode';
            document.body.className = this.theme;
            localStorage.setItem('git-theme', this.theme);
        });

        const handleNav = (e) => {
            const link = e.target.closest('[data-module]');
            if (link) {
                e.preventDefault();
                this.currentModule = parseInt(link.getAttribute('data-module'));
                this.renderModule(this.currentModule);
                document.querySelectorAll('[data-module]').forEach(n => {
                    n.classList.toggle('active', parseInt(n.getAttribute('data-module')) === this.currentModule);
                });
            }
        };

        document.querySelector('.nav-menu').addEventListener('click', handleNav);
        document.querySelector('.mobile-nav').addEventListener('click', handleNav);

        document.getElementById('module-content').addEventListener('click', (e) => {
            const checkBtn = e.target.closest('.btn-check');
            if (checkBtn) {
                const stepId = checkBtn.dataset.stepId;
                this.progress[stepId] = !this.progress[stepId];
                this.save();
                this.renderModule(this.currentModule);
                return;
            }

            const copyBtn = e.target.closest('.copy-btn');
            if (copyBtn) {
                const container = copyBtn.closest('.terminal-container');
                const text = Array.from(container.querySelectorAll('.command')).map(el => el.innerText).join('\n');
                navigator.clipboard.writeText(text).then(() => {
                    copyBtn.innerHTML = '<i data-lucide="check"></i>';
                    lucide.createIcons();
                    setTimeout(() => { copyBtn.innerHTML = '<i data-lucide="copy"></i>'; lucide.createIcons(); }, 2000);
                });
                return;
            }

            const option = e.target.closest('.quiz-option');
            if (option) {
                const idx = parseInt(option.dataset.index);
                const quiz = GUIDE_DATA[this.currentModule].quiz;
                if (idx === quiz.answer) {
                    option.classList.add('correct');
                    this.quizzesCompleted[this.currentModule] = true;
                    this.save();
                    this.triggerConfetti();
                    setTimeout(() => this.renderModule(this.currentModule), 1500);
                } else {
                    option.classList.add('wrong');
                    setTimeout(() => option.classList.remove('wrong'), 800);
                }
            }
        });
    }

    triggerConfetti() {
        const duration = 2.5 * 1000;
        const animationEnd = Date.now() + duration;
        const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };
        const interval = setInterval(() => {
            const timeLeft = animationEnd - Date.now();
            if (timeLeft <= 0) return clearInterval(interval);
            confetti({ ...defaults, particleCount: 40 * (timeLeft / duration), origin: { x: Math.random(), y: Math.random() - 0.2 } });
        }, 200);
    }

    updateOverallProgress() {
        let total = 0, done = 0;
        Object.values(GUIDE_DATA).forEach(m => {
            if (m.sections) {
                m.sections.forEach(sec => {
                    if (sec.items) {
                        total += sec.items.length;
                        sec.items.forEach(s => { if (this.progress[s.id]) done++; });
                    }
                });
            }
            if (m.quiz) { total++; if (this.quizzesCompleted[m.id]) done++; }
        });
        const percent = Math.floor((done / total) * 100) || 0;
        document.getElementById('total-percent').innerText = `${percent}%`;
        document.getElementById('total-progress-bar').style.width = `${percent}%`;
        if (percent === 100 && !this.allDoneToastShown) { this.triggerConfetti(); this.allDoneToastShown = true; }
    }

    renderModule(id) {
        const data = GUIDE_DATA[id];
        const container = document.getElementById('module-content');
        const isModuleDone = this.quizzesCompleted[id];

        let html = `
            <div class="module-header fade-in">
                <span class="module-badge">${data.badge}</span>
                <h1 class="module-title">${data.title}</h1>
                <p class="module-desc">${data.desc}</p>
            </div>
            
            ${data.objective ? `
                <div class="card objective-card fade-in">
                    <h3 class="section-title"><i data-lucide="target"></i> Objetivo</h3>
                    <p>${data.objective}</p>
                </div>
            ` : ''}

            <div class="module-body">
                ${data.sections ? data.sections.map((section) => `
                    <div class="section-block">
                        ${section.title ? `<h3 class="section-title" style="margin-top: 3rem">${section.title}</h3>` : ''}
                        
                        ${section.type === 'theory' ? `
                            <div class="theory-content">${section.content}</div>
                        ` : ''}

                        ${section.type === 'steps' ? section.items.map((s, i) => `
                            <div class="step ${this.progress[s.id] ? 'completed' : ''} fade-in">
                                <div class="step-number">${this.progress[s.id] ? '<i data-lucide="check"></i>' : i + 1}</div>
                                <h3 class="step-title">${s.title}</h3>
                                <div class="step-body">
                                    <p class="step-desc">${s.desc}</p>
                                    ${s.commands ? `
                                        <div class="terminal-container">
                                            <button class="copy-btn"><i data-lucide="copy"></i></button>
                                            ${s.commands.map(cmd => `<div class="command-line"><span class="prompt">$</span><span class="command">${cmd}</span></div>`).join('')}
                                        </div>
                                    ` : ''}
                                    ${s.action ? `<div class="alert alert-info"><i data-lucide="play-circle"></i><span><strong>Práctica:</strong> ${s.action}</span></div>` : ''}
                                    ${s.tip ? `<div class="alert alert-warning"><i data-lucide="lightbulb"></i><span><strong>Expert Tip:</strong> ${s.tip}</span></div>` : ''}
                                    <button class="btn btn-check" data-step-id="${s.id}">
                                        <i data-lucide="${this.progress[s.id] ? 'check-circle' : 'circle'}"></i>
                                        ${this.progress[s.id] ? '¡Completado!' : 'Marcar como hecho'}
                                    </button>
                                </div>
                            </div>
                        `).join('') : ''}
                    </div>
                `).join('') : (data.content || '')}
            </div>

            ${data.quiz && !isModuleDone ? `
                <div class="quiz-container fade-in">
                    <h2 class="section-title"><i data-lucide="graduation-cap"></i> Desatascador de Módulo</h2>
                    <p style="margin-bottom: 0.5rem"><strong>${data.quiz.question}</strong></p>
                    <div class="quiz-options">
                        ${data.quiz.options.map((opt, i) => `<div class="quiz-option" data-index="${i}">${opt}</div>`).join('')}
                    </div>
                </div>
            ` : (data.quiz ? `
                <div class="alert alert-success fade-in" style="background: var(--exito-claro); border-color: var(--exito); color: var(--exito); padding: 2rem">
                    <i data-lucide="check-circle-2" size="32"></i>
                    <div>
                        <h3 style="margin-bottom:0.5rem">¡Módulo Completado!</h3>
                        <p>Has validado tus conocimientos correctamente. Puedes pasar a la siguiente sección.</p>
                    </div>
                </div>
            ` : '')}
        `;

        container.innerHTML = html;
        lucide.createIcons();
        window.scrollTo(0,0);
    }
}

const startApp = () => { if (!window.app) window.app = new GitApp(); };
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', startApp);
else startApp();
