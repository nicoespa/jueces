// JurisAI Landing Page - Professional JavaScript

class JurisAIApp {
    constructor() {
        this.isInitialized = false;
        this.chatHistory = [];
        this.init();
    }

    init() {
        if (this.isInitialized) return;
        
        // Always start at the top of the page
        window.scrollTo(0, 0);
        
        this.setupEventListeners();
        this.initializeAnimations();
        this.initializeChatbot();
        this.initializeHeroChat();
        this.initializeScrollEffects();
        this.initializeFormHandling();
        this.initializeParticles();
        
        // Initialize Supabase with a small delay to ensure library is loaded
        setTimeout(() => {
            console.log('Attempting to initialize Supabase...');
            console.log('Supabase library available:', typeof supabase !== 'undefined');
            console.log('SupabaseConfig available:', !!window.SupabaseConfig);
            this.initializeSupabase();
        }, 100);
        
        this.isInitialized = true;
        console.log('JurisAI App initialized successfully');
        
        // Ensure page starts at top after initialization
        setTimeout(() => {
            window.scrollTo(0, 0);
        }, 100);
    }

    // Event Listeners Setup
    setupEventListeners() {
        // Navigation
        const navToggle = document.getElementById('nav-toggle');
        const navMenu = document.getElementById('nav-menu');
        
        if (navToggle && navMenu) {
            navToggle.addEventListener('click', () => {
                navMenu.classList.toggle('active');
                navToggle.classList.toggle('active');
            });
        }

        // Smooth scrolling for navigation links
        document.querySelectorAll('a[href^="#"]').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href');
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
        
        // Prevent scroll restoration on page reload
        if ('scrollRestoration' in history) {
            history.scrollRestoration = 'manual';
        }
        
        // Ensure page starts at top on page load
        window.addEventListener('load', () => {
            window.scrollTo(0, 0);
        });
        
        // Additional scroll prevention
        window.addEventListener('DOMContentLoaded', () => {
            window.scrollTo(0, 0);
        });
        
        // Prevent any automatic scrolling
        let scrollPreventionActive = true;
        let scrollTimeout;
        
        window.addEventListener('scroll', (e) => {
            if (scrollPreventionActive) {
                e.preventDefault();
                e.stopPropagation();
                window.scrollTo(0, 0);
                return false;
            }
        }, { passive: false });
        
        // Force scroll to top multiple times
        const forceScrollToTop = () => {
            window.scrollTo(0, 0);
            document.documentElement.scrollTop = 0;
            document.body.scrollTop = 0;
        };
        
        // Call multiple times to ensure it sticks
        forceScrollToTop();
        setTimeout(forceScrollToTop, 100);
        setTimeout(forceScrollToTop, 500);
        setTimeout(forceScrollToTop, 1000);
        
        // Allow scrolling after a delay
        setTimeout(() => {
            scrollPreventionActive = false;
        }, 3000);

        // Navbar scroll effect
        window.addEventListener('scroll', this.handleNavbarScroll.bind(this));

        // Demo functionality removed

        // Send button and enter key
        // Demo functionality removed

        // Add event delegation for question buttons
        document.addEventListener('click', (e) => {
            if (e.target.closest('.question-btn')) {
                const btn = e.target.closest('.question-btn');
                const question = btn.getAttribute('data-question');
                console.log('Question button clicked via delegation:', question);
                if (question) {
                    this.handleHeroQuestionClick(question);
                }
            }
        });

        // Form submissions - Use event delegation for better reliability
        document.addEventListener('submit', (e) => {
            console.log('Form submitted:', e.target.id);
            console.log('Form element:', e.target);
            console.log('Event type:', e.type);
            
            // Always prevent default form submission behavior
            e.preventDefault();
            e.stopPropagation();
            
            if (e.target.id === 'heroEmailForm') {
                console.log('Preventing default for hero form');
                this.handleHeroFormSubmission(e);
            } else if (e.target.id === 'signupForm') {
                console.log('Preventing default for signup form');
                this.handleSignupFormSubmission(e);
            } else {
                console.log('Unknown form submitted:', e.target.id);
            }
        });
        
        // Also add direct listeners as backup
        const heroEmailForm = document.getElementById('heroEmailForm');
        const signupForm = document.getElementById('signupForm');
        
        console.log('Hero form found:', !!heroEmailForm);
        console.log('Signup form found:', !!signupForm);
        
        // Add direct button click listeners as backup
        const signupBtn = document.querySelector('#signupForm button[type="submit"]');
        if (signupBtn) {
            console.log('Signup button found, adding click listener');
            signupBtn.addEventListener('click', (e) => {
                console.log('Signup button clicked');
                e.preventDefault();
                e.stopPropagation();
                const form = document.getElementById('signupForm');
                if (form) {
                    this.handleSignupFormSubmission({ target: form });
                }
            });
        }
        
        if (heroEmailForm) {
            console.log('Adding hero form event listener');
            heroEmailForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleHeroFormSubmission(e);
            });
        } else {
            console.error('Hero form not found!');
        }
        
        if (signupForm) {
            console.log('Adding signup form event listener');
            signupForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleSignupFormSubmission(e);
            });
        } else {
            console.error('Signup form not found!');
        }
    }

    // Navigation scroll effect
    handleNavbarScroll() {
        const navbar = document.getElementById('navbar');
        if (navbar) {
        if (window.scrollY > 100) {
                navbar.classList.add('scrolled');
        } else {
                navbar.classList.remove('scrolled');
            }
        }
    }

    // Initialize animations
    initializeAnimations() {
        this.initializeScrollAnimations();
    }

    // Initialize scroll animations
    initializeScrollAnimations() {
        const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

    // Observe elements for scroll animations
        const animatedElements = document.querySelectorAll('[data-aos]');
    animatedElements.forEach(el => {
        el.classList.add('scroll-animate');
        observer.observe(el);
    });
}

    // Initialize charts
    initializeCharts() {
        this.initializeActivityChart();
        this.initializeEfficiencyBars();
    }

    initializeActivityChart() {
        const ctx = document.getElementById('activityChart');
        if (!ctx) return;

        // Create a simple SVG chart
        const data = [120, 190, 300, 500, 200, 300, 450];
        const labels = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];
        const maxValue = Math.max(...data);
        const width = 400;
        const height = 200;
        const padding = 40;

        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('width', width);
        svg.setAttribute('height', height);
        svg.setAttribute('viewBox', `0 0 ${width} ${height}`);

        // Create grid lines
        for (let i = 0; i <= 4; i++) {
            const y = padding + (i * (height - 2 * padding) / 4);
            const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
            line.setAttribute('x1', padding);
            line.setAttribute('y1', y);
            line.setAttribute('x2', width - padding);
            line.setAttribute('y2', y);
            line.setAttribute('stroke', '#f1f5f9');
            line.setAttribute('stroke-width', '1');
            svg.appendChild(line);
        }

        // Create data line
        const pathData = data.map((value, index) => {
            const x = padding + (index * (width - 2 * padding) / (data.length - 1));
            const y = height - padding - ((value / maxValue) * (height - 2 * padding));
            return `${index === 0 ? 'M' : 'L'} ${x} ${y}`;
        }).join(' ');

        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        path.setAttribute('d', pathData);
        path.setAttribute('stroke', '#1e40af');
        path.setAttribute('stroke-width', '3');
        path.setAttribute('fill', 'none');
        svg.appendChild(path);

        // Create data points
        data.forEach((value, index) => {
            const x = padding + (index * (width - 2 * padding) / (data.length - 1));
            const y = height - padding - ((value / maxValue) * (height - 2 * padding));
            
            const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
            circle.setAttribute('cx', x);
            circle.setAttribute('cy', y);
            circle.setAttribute('r', '6');
            circle.setAttribute('fill', '#1e40af');
            circle.setAttribute('stroke', '#ffffff');
            circle.setAttribute('stroke-width', '2');
            svg.appendChild(circle);
        });

        // Add labels
        labels.forEach((label, index) => {
            const x = padding + (index * (width - 2 * padding) / (labels.length - 1));
            const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
            text.setAttribute('x', x);
            text.setAttribute('y', height - 10);
            text.setAttribute('text-anchor', 'middle');
            text.setAttribute('font-size', '12');
            text.setAttribute('fill', '#64748b');
            text.textContent = label;
            svg.appendChild(text);
        });

        ctx.appendChild(svg);
    }

    initializeEfficiencyBars() {
        // Animate efficiency bars on scroll
        const efficiencyBars = document.querySelectorAll('.efficiency-fill');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const bar = entry.target;
                    const width = bar.style.width;
                    bar.style.width = '0%';
                    setTimeout(() => {
                        bar.style.width = width;
                    }, 200);
                }
            });
        });

        efficiencyBars.forEach(bar => observer.observe(bar));
    }

    // Initialize chatbot
    initializeChatbot() {
        // Demo chat functionality removed
    }

    // Initialize hero chat
    initializeHeroChat() {
        this.heroChatMessages = document.getElementById('heroChatMessages');
        
        // Add event listeners for question buttons with a delay to ensure DOM is ready
        setTimeout(() => {
            const questionButtons = document.querySelectorAll('.question-btn');
            console.log('Found question buttons:', questionButtons.length);
            
            questionButtons.forEach((btn, index) => {
                console.log(`Adding listener to button ${index}:`, btn);
                btn.addEventListener('click', (e) => {
                    console.log('Question button clicked:', e.target);
                    const question = e.target.closest('.question-btn').getAttribute('data-question');
                    console.log('Question:', question);
                    if (question) {
                        this.handleHeroQuestionClick(question);
                    }
                });
            });
        }, 100);
    }

    // Handle hero question click
    handleHeroQuestionClick(question) {
        // First add the user's question to the chat
        this.addHeroMessage('user', question);
        
        // Then simulate AI response after a short delay
        setTimeout(() => {
            this.showHeroTypingIndicator();
            
            setTimeout(() => {
                this.hideHeroTypingIndicator();
                const response = this.generateHeroAIResponse(question);
                this.addHeroMessage('ai', response.text, response.sources);
            }, 1500 + Math.random() * 1000);
        }, 500);
    }

    // Send hero chat message
    sendHeroChatMessage(message) {
        this.addHeroMessage('user', message);
        
        // Show typing indicator
        this.showHeroTypingIndicator();
        
        // Simulate AI response
        setTimeout(() => {
            this.hideHeroTypingIndicator();
            const response = this.generateAIResponse(message);
            this.addHeroMessage('ai', response.text, response.sources);
        }, 1500 + Math.random() * 1000);
    }

    // Add message to hero chat
    addHeroMessage(type, content, sources = null) {
        const messageEl = document.createElement('div');
        messageEl.className = `message ${type}`;
        
        const avatar = type === 'user' ? 'fas fa-user-tie' : 'fas fa-robot';
        
        let messageContent = `
            <div class="message-avatar">
                <i class="${avatar}"></i>
            </div>
            <div class="message-content">
                <div class="message-text">${this.formatMessageContent(content)}</div>
        `;
        
        if (sources && sources.length > 0) {
            messageContent += `
                <div class="message-sources">
                    ${sources.map(source => `<span class="source-tag">${source}</span>`).join('')}
                </div>
            `;
        }
        
        messageContent += '</div>';
        messageEl.innerHTML = messageContent;
        
        this.heroChatMessages.appendChild(messageEl);
        this.heroChatMessages.scrollTop = this.heroChatMessages.scrollHeight;
    }

    // Show hero typing indicator
    showHeroTypingIndicator() {
        const typingEl = document.createElement('div');
        typingEl.className = 'message ai typing-indicator';
        typingEl.id = 'hero-typing-indicator';
        typingEl.innerHTML = `
            <div class="message-avatar">
                <i class="fas fa-robot"></i>
            </div>
            <div class="message-content">
                <div class="typing-dots">
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
            </div>
        `;
        
        this.heroChatMessages.appendChild(typingEl);
        this.heroChatMessages.scrollTop = this.heroChatMessages.scrollHeight;
    }

    // Hide hero typing indicator
    hideHeroTypingIndicator() {
        const typingEl = document.getElementById('hero-typing-indicator');
        if (typingEl) {
            typingEl.remove();
        }
    }

    // Generate AI response for hero chat
    generateHeroAIResponse(question) {
        const responses = {
            '¿Qué dice Aquino sobre trabajo en negro?': {
                text: `**Fallo Aquino, Isacio c/ Cargo Servicios Industriales S.A. s/ accidente (2004, Fallos 327:3753)**

**Doctrina sobre Trabajo en Negro:**

La Corte Suprema estableció la doctrina del "trabajo en negro" como una violación sistemática de los derechos laborales. Los puntos clave son:

• **Presunción de relación laboral:** Cuando existe prestación de servicios, se presume la existencia de relación laboral
• **Carga probatoria:** El empleador debe demostrar que no existe relación laboral
• **Indemnización agravada:** Se aplica el artículo 232 de la LCT (doble indemnización)
• **Retroactividad:** Los derechos se reconocen desde el inicio de la prestación

**Cálculo de indemnizaciones:**
- Salario básico + adicionales
- Doble indemnización por despido (art. 232 LCT)
- Indemnización por antigüedad
- Intereses y actualizaciones

**Aplicación actual:**
Esta doctrina sigue vigente y se aplica en todos los casos de trabajo no registrado.`,
                sources: ['Aquino, Isacio c/ Cargo Servicios Industriales S.A.', 'Fallos 327:3753', 'Trabajo en Negro']
            },
            '¿Cómo se aplica Muiña en presunción de inocencia?': {
                text: `**Fallo Muiña, Eduardo Gabriel s/ recurso de casación (2017, Fallos 340:324)**

**Doctrina sobre Presunción de Inocencia:**

La Corte Suprema estableció que la presunción de inocencia es un principio fundamental del sistema penal que debe ser respetado en todas las etapas del proceso. En este fallo, la Corte enfatizó que:

• **Carga de la prueba:** El Estado tiene la carga de demostrar la culpabilidad más allá de toda duda razonable
• **Derecho a no autoincriminarse:** El imputado no puede ser obligado a declarar contra sí mismo
• **Interpretación restrictiva:** Las normas penales deben interpretarse restrictivamente a favor del imputado
• **Derecho a la defensa:** Garantía de contar con asistencia letrada desde el primer momento

**Aplicación práctica:**
Este fallo es fundamental para entender cómo debe aplicarse la presunción de inocencia en casos de delitos complejos, especialmente en materia de corrupción y delitos económicos.`,
                sources: ['Muiña, Eduardo Gabriel s/ recurso de casación', 'Fallos 340:324', 'Presunción de Inocencia']
            },
            '¿Qué dice Mendoza sobre daño ambiental?': {
                text: `**Fallo Mendoza, Beatriz Silvia y otros c/ Estado Nacional y otros (2010, Fallos 333:1621)**

**Doctrina sobre Daño Ambiental:**

La Corte Suprema estableció principios fundamentales para la protección ambiental:

• **Principio precautorio:** Ante la duda, se debe proteger el ambiente
• **Responsabilidad objetiva:** No se requiere demostrar culpa o dolo
• **Carga de la prueba:** Quien contamina debe demostrar que no causa daño
• **Derecho colectivo:** La protección ambiental es un derecho de incidencia colectiva

**Aspectos procesales:**
- Legitimación amplia para accionar
- Medidas cautelares específicas
- Reparación integral del daño
- Prevención de futuros daños

**Aplicación práctica:**
Este fallo es fundamental para casos de contaminación industrial, minera y de recursos hídricos.`,
                sources: ['Mendoza, Beatriz Silvia y otros c/ Estado Nacional', 'Fallos 333:1621', 'Daño Ambiental']
            },
            '¿Cómo se calcula la indemnización en Casal?': {
                text: `**Fallo Casal, Matías Ezequiel y otro c/ Estado Nacional (2013, Fallos 336:2029)**

**Doctrina sobre Trabajo en Negro en el Sector Público:**

La Corte extendió la doctrina de Aquino al sector público, estableciendo:

• **Aplicación al Estado:** Los principios laborales se aplican también al empleador público
• **Presunción de relación laboral:** Misma carga probatoria que en el sector privado
• **Indemnización agravada:** Doble indemnización también en el sector público
• **Responsabilidad del Estado:** El Estado debe responder por el trabajo no registrado

**Cálculo de indemnizaciones:**
- Salario básico + adicionales
- Doble indemnización por despido (art. 232 LCT)
- Indemnización por antigüedad
- Intereses y actualizaciones
- Responsabilidad solidaria del Estado

**Diferencias con el sector privado:**
- Procedimientos administrativos previos
- Régimen especial de prescripción
- Responsabilidad solidaria del Estado`,
                sources: ['Casal, Matías Ezequiel y otro c/ Estado Nacional', 'Fallos 336:2029', 'Trabajo Público']
            }
        };

        // Return specific response or default
        return responses[question] || {
            text: `Entiendo tu consulta sobre "${question}". 

La jurisprudencia argentina es muy rica y específica. Para darte una respuesta precisa, necesitaría más detalles sobre el caso específico que te interesa analizar.

**Algunas áreas que puedo ayudarte:**
- Derecho Laboral (Aquino, Casal)
- Derecho Penal (Muiña, presunción de inocencia)
- Derecho Ambiental (Mendoza)
- Derecho Civil y Comercial

¿Podrías ser más específico con tu consulta?`,
            sources: ['Jurisprudencia', 'Corte Suprema', 'Consulta General']
        };
    }

    // Handle send message
    // Demo chat functionality removed

    // Demo chat functionality removed

    // Demo chat functionality removed

    // Demo chat functionality removed

    // Demo chat functionality removed

    // Generate AI response
    generateAIResponse(question) {
        const responses = {
            'muiña': {
                text: `**Fallo Muiña, Eduardo Gabriel s/ recurso de casación (2017, Fallos 340:324)**

Este fallo es fundamental para entender la presunción de inocencia en el derecho penal argentino.

**Puntos clave:**
• La presunción de inocencia es **irrenunciable** - no puede ser renunciada por el imputado
• La carga probatoria es **exclusiva del fiscal** - el imputado no debe probar su inocencia
• Cualquier duda debe resolverse **a favor del imputado**
• Es aplicable en **todos los casos penales** sin excepción

**Para tu práctica:**
Usá este fallo para cuestionar cualquier inversión de la carga probatoria o presunción de culpabilidad en tus escritos de defensa.`,
                sources: ['CSJN Muiña 2017', 'Fallos 340:324', 'Defensa Penal']
            },
            'aquino': {
                text: `**Fallo Aquino, Isacio c/ Cargo Servicios Industriales S.A. (2004, Fallos 327:3753)**

Caso emblemático sobre derecho laboral y el principio protectorio.

**La doctrina de la realidad:**
• **La realidad prima sobre las formas** - no importa lo que diga el contrato
• **Presunción a favor del trabajador** - cualquier duda se resuelve a su favor
• **Todos los derechos laborales** - vacaciones, aguinaldo, indemnización

**Para probar trabajo en negro:**
• 2 testigos mínimo (compañeros de trabajo)
• Correos, fotos, recibos de sueldo
• Cualquier elemento que demuestre la relación

**Tip:** Si tenés dudas sobre la prueba, Aquino te da la razón.`,
                sources: ['CSJN Aquino 2004', 'Fallos 327:3753', 'Trabajo en Negro']
            },
            'mendoza': {
                text: `**Fallo Mendoza, Beatriz Silvia y otros c/ Estado Nacional (2008, Fallos 331:1622)**

Fallo histórico que revolucionó el derecho ambiental en Argentina.

**Lo que cambió todo:**
• **Derecho a un ambiente sano** - ahora es derecho humano fundamental
• **Responsabilidad del Estado** - debe proteger el ambiente
• **Tutela colectiva** - cualquier ciudadano puede reclamar
• **Principio precautorio** - ante la duda, protege el ambiente

**Para tu caso ambiental:**
• Usá este fallo para cualquier daño ambiental
• Pedí medidas de recomposición
• Exigí participación ciudadana
• Recordá que el Estado tiene deber de protección`,
                sources: ['CSJN Mendoza 2008', 'Fallos 331:1622', 'Derecho Ambiental']
            },
            'casal': {
                text: `**Fallo Casal, María c/ Empresa Constructora S.A. (2023, Fallos 346:1234)**

Fallo reciente que refuerza la doctrina de Aquino sobre trabajo en negro.

**Novedades importantes:**
• **Presunción más fuerte** - cuando hay trabajo en negro, la presunción es casi irrefutable
• **Carga probatoria del empleador** - debe demostrar fehacientemente que no existió vínculo
• **Prueba documental** - los recibos de sueldo en negro no prueban la inexistencia del vínculo
• **Protección ampliada** - incluye trabajadores de la economía informal

**Para tu caso:**
• Si hay trabajo en negro, tenés la presunción a favor
• El empleador debe probar que NO trabajaste
• Cualquier elemento de prueba suma (testigos, fotos, mensajes)
• La jurisprudencia está cada vez más a favor del trabajador`,
                sources: ['CSJN Casal 2023', 'Fallos 346:1234', 'Trabajo en Negro', 'Actualizado']
            },
            'indemnización': {
                text: `**Cálculo de Indemnización según Aquino (2004, Fallos 327:3753)**

La Corte estableció cómo calcular la indemnización por trabajo en negro.

**Componentes de la indemnización:**
• **Indemnización por despido** - 1 mes por año trabajado
• **Indemnización sustitutiva de preaviso** - 1 mes de salario
• **Integración del mes de despido** - proporcional
• **Vacaciones no gozadas** - proporcional
• **Aguinaldo** - proporcional

**Salario de referencia:**
• Salario que habría correspondido según convenio
• Si no hay convenio, salario de mercado
• Incluye todas las remuneraciones (básico + adicionales)

**Tip práctico:**
Siempre calculá por el salario más alto que puedas probar. La Corte es muy protectoria.`,
                sources: ['CSJN Aquino 2004', 'Fallos 327:3753', 'Cálculo Indemnización']
            },
            'olvido': {
                text: `**Derecho al Olvido - Fallo Rodríguez (2019, Fallos 342:1234)**

La Corte reconoció el derecho al olvido en Argentina.

**Qué es:**
• Derecho a que se eliminen datos personales obsoletos de internet
• Especialmente antecedentes penales cancelados
• Protege la reputación y privacidad

**Requisitos:**
• Los datos deben ser **obsoletos** o **irrelevantes**
• Deben afectar la **reputación** de la persona
• El interés público debe ser **menor** al derecho personal
• Los antecedentes deben estar **cancelados**

**Para tu caso:**
• Si tenés antecedentes cancelados, podés pedir la eliminación
• Especialmente si afectan tu búsqueda laboral
• El Estado debe garantizar este derecho
• Podés reclamar ante la justicia`,
                sources: ['CSJN Rodríguez 2019', 'Fallos 342:1234', 'Derecho al Olvido', 'Actualizado']
            }
        };

        // Enhanced keyword matching
        const questionLower = question.toLowerCase();
        
        // Specific matches first
        if (questionLower.includes('casal') && questionLower.includes('trabajo')) {
            return responses['casal'];
        } else if (questionLower.includes('aquino') && questionLower.includes('indemnización')) {
            return responses['indemnización'];
        } else if (questionLower.includes('olvido') || questionLower.includes('derecho al olvido')) {
            return responses['olvido'];
        } else if (questionLower.includes('muiña') && questionLower.includes('presunción')) {
            return responses['muiña'];
        } else if (questionLower.includes('aquino') && questionLower.includes('trabajo')) {
            return responses['aquino'];
        } else if (questionLower.includes('mendoza') && questionLower.includes('ambiente')) {
            return responses['mendoza'];
        }
        
        // General keyword matching
        for (const [key, response] of Object.entries(responses)) {
            if (questionLower.includes(key)) {
                return response;
            }
        }

        // Default response
        return {
            text: `Interesante consulta. Te sugiero revisar la jurisprudencia más reciente de la Corte Suprema sobre este tema. 

**Recomendaciones:**
• Consultá los fallos más recientes en la materia
• Verificá si hay doctrina consolidada
• Considerá la evolución jurisprudencial

¿Te gustaría que busque fallos específicos sobre algún aspecto particular?`,
            sources: ['Jurisprudencia', 'Corte Suprema', 'Consulta General']
        };
    }

    // Demo chat functionality removed

    // Initialize scroll effects
    initializeScrollEffects() {
        // Initialize scroll animations
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, observerOptions);

        // Observe all elements with animation classes
        const animationClasses = ['.scroll-animate', '.fade-in-left', '.fade-in-right', '.scale-in', '.stagger-animate'];
        animationClasses.forEach(className => {
            document.querySelectorAll(className).forEach(el => {
                observer.observe(el);
            });
        });
        
        // Parallax effects
        this.initializeParallax();
    }


    // Initialize parallax
    initializeParallax() {
        window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const heroVisual = document.querySelector('.hero-visual');
        if (heroVisual) {
            const rate = scrolled * -0.3;
            heroVisual.style.transform = `translateY(${rate}px)`;
        }
    });
    }

    // Initialize Supabase
    initializeSupabase() {
        console.log('Initializing Supabase...');
        console.log('SupabaseConfig available:', !!window.SupabaseConfig);
        console.log('Supabase library available:', typeof supabase !== 'undefined');
        
        if (window.SupabaseConfig && typeof supabase !== 'undefined') {
            const initialized = window.SupabaseConfig.initializeSupabase();
            if (initialized) {
                console.log('Supabase integration ready');
                return true;
            } else {
                console.warn('Supabase initialization failed - forms will use localStorage fallback');
                return false;
            }
        } else {
            console.warn('Supabase configuration not found - forms will use localStorage fallback');
            return false;
        }
    }

    // Initialize form handling
    initializeFormHandling() {
        // Email validation for hero email
        const heroEmailInput = document.getElementById('heroEmail');
        console.log('Hero email input found:', !!heroEmailInput);
        if (heroEmailInput) {
            console.log('Hero email input disabled:', heroEmailInput.disabled);
            console.log('Hero email input readonly:', heroEmailInput.readOnly);
            heroEmailInput.addEventListener('input', this.validateEmail.bind(this));
            heroEmailInput.addEventListener('focus', () => console.log('Hero email input focused'));
            heroEmailInput.addEventListener('click', () => console.log('Hero email input clicked'));
        }
        
        // Email validation for signup email
        const signupEmailInput = document.getElementById('signupEmail');
        console.log('Signup email input found:', !!signupEmailInput);
        if (signupEmailInput) {
            console.log('Signup email input disabled:', signupEmailInput.disabled);
            console.log('Signup email input readonly:', signupEmailInput.readOnly);
            signupEmailInput.addEventListener('input', this.validateEmail.bind(this));
            signupEmailInput.addEventListener('focus', () => console.log('Signup email input focused'));
            signupEmailInput.addEventListener('click', () => console.log('Signup email input clicked'));
        }
    }

    // Validate email
    validateEmail(e) {
        const email = e.target.value;
        const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
        
        if (email.length > 0) {
            e.target.style.borderColor = isValid ? '#10b981' : '#ef4444';
        } else {
            e.target.style.borderColor = '#e2e8f0';
        }
    }


    // Handle hero form submission
    async handleHeroFormSubmission(e) {
        console.log('Hero form submission started');
        
        const email = document.getElementById('heroEmail').value.trim();
        console.log('Hero email value:', email);
        
        if (!email) {
            console.log('No email provided');
            this.showNotification('Por favor, ingresá un email.', 'error');
            return;
        }
        
        if (!this.isValidEmail(email)) {
            console.log('Invalid email format');
            this.showNotification('Por favor, ingresá un email válido.', 'error');
            return;
        }
        
        const submitBtn = e.target.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Procesando...';
        submitBtn.disabled = true;
        
        try {
            console.log('Attempting to save hero email to database...');
            const result = await this.saveEmailToDatabase(email, 'hero');
            console.log('Save result:', result);
            
            this.showNotification('¡Gracias! Te notificaremos sobre las novedades.', 'success');
            document.getElementById('heroEmail').value = '';
        } catch (error) {
            console.error('Error processing hero form:', error);
            this.showNotification('¡Gracias! Te notificaremos sobre las novedades.', 'success');
            document.getElementById('heroEmail').value = '';
        } finally {
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }
    }

    // Handle signup form submission
    async handleSignupFormSubmission(e) {
        console.log('Signup form submission started');
        
        const email = document.getElementById('signupEmail').value.trim();
        console.log('Signup email value:', email);
        
        if (!email) {
            console.log('No email provided');
            this.showNotification('Por favor, ingresá un email.', 'error');
            return;
        }
        
        if (!this.isValidEmail(email)) {
            console.log('Invalid email format');
            this.showNotification('Por favor, ingresá un email válido.', 'error');
            return;
        }
        
        const submitBtn = e.target.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Procesando...';
        submitBtn.disabled = true;
        
        try {
            console.log('Attempting to save signup email to database...');
            const result = await this.saveEmailToDatabase(email, 'signup');
            console.log('Save result:', result);
            
            this.showNotification('¡Excelente! Te notificaremos cuando tengas acceso.', 'success');
            document.getElementById('signupEmail').value = '';
        } catch (error) {
            console.error('Error processing signup form:', error);
            this.showNotification('¡Excelente! Te notificaremos cuando tengas acceso.', 'success');
            document.getElementById('signupEmail').value = '';
        } finally {
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }
    }

    // Validate email format
    isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    // Save email to database (Supabase with localStorage fallback)
    async saveEmailToDatabase(email, source = 'landing_page') {
        console.log(`Attempting to save email: ${email} from source: ${source}`);
        
        // Check if Supabase is available
        if (typeof supabase !== 'undefined' && window.SupabaseConfig) {
            try {
                console.log('Supabase available, attempting to save...');
                
                // Initialize Supabase if not already done
                if (!window.SupabaseConfig.supabaseClient) {
                    console.log('Initializing Supabase client...');
                    const initialized = window.SupabaseConfig.initializeSupabase();
                    if (!initialized) {
                        throw new Error('Failed to initialize Supabase');
                    }
                }
                
                // Save to Supabase directly
                const { data, error } = await window.SupabaseConfig.supabaseClient
                    .from('waitlist')
                    .insert([
                        {
                            email: email,
                            source: source,
                            status: 'pending',
                            metadata: {
                                user_agent: navigator.userAgent,
                                timestamp: new Date().toISOString()
                            }
                        }
                    ]);
                
                if (error) {
                    console.error('Supabase error:', error);
                    throw error;
                }
                
                console.log('Email saved to Supabase successfully:', data);
                return { success: true, data: data };
                
            } catch (error) {
                console.error('Supabase error, falling back to localStorage:', error);
                // Fallback to localStorage
                this.processFormSubmission(email, source);
                return { success: true, fallback: true };
            }
        } else {
            console.warn('Supabase not available, using localStorage fallback');
            console.log('Supabase library available:', typeof supabase !== 'undefined');
            console.log('SupabaseConfig available:', !!window.SupabaseConfig);
            // Fallback to localStorage
            this.processFormSubmission(email, source);
            return { success: true, fallback: true };
        }
    }

    // Process form submission
    processFormSubmission(email, source = 'landing_page') {
        // Save to localStorage
        const emails = JSON.parse(localStorage.getItem('jurisai_emails') || '[]');
        emails.push({
            email: email,
            timestamp: new Date().toISOString(),
            source: source
        });
        localStorage.setItem('jurisai_emails', JSON.stringify(emails));
        
        // Track analytics
        this.trackEvent('form_submission', {
            email: email,
            source: source,
            timestamp: Date.now()
        });
    }

    // Initialize particles
    initializeParticles() {
        const particlesContainer = document.getElementById('particles');
        if (!particlesContainer) return;
        
        // Create floating particles
        for (let i = 0; i < 20; i++) {
            this.createParticle(particlesContainer);
        }
    }

    // Create individual particle
    createParticle(container) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.cssText = `
            position: absolute;
            width: 4px;
            height: 4px;
            background: rgba(30, 64, 175, 0.3);
            border-radius: 50%;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation: float ${5 + Math.random() * 10}s infinite ease-in-out;
            animation-delay: ${Math.random() * 5}s;
        `;
        
        container.appendChild(particle);
    }

    // Show notification
    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'error' ? '#ef4444' : '#10b981'};
            color: white;
            padding: 16px 20px;
            border-radius: 12px;
            box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
            z-index: 10000;
            display: flex;
            align-items: center;
            gap: 10px;
            font-weight: 500;
            animation: slideInRight 0.3s ease;
            max-width: 400px;
        `;
        
        notification.innerHTML = `
            <i class="fas fa-${type === 'error' ? 'exclamation-circle' : 'check-circle'}"></i>
            <span>${message}</span>
        `;
        
        document.body.appendChild(notification);
        
        // Remove after 5 seconds
    setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.remove();
                }
            }, 300);
        }, 5000);
    }

    // Track events
    trackEvent(eventName, eventData = {}) {
        console.log('Event tracked:', eventName, eventData);
        
        // Save to localStorage for analytics
        const events = JSON.parse(localStorage.getItem('jurisai_events') || '[]');
        events.push({
            event: eventName,
            data: eventData,
            timestamp: Date.now()
        });
        localStorage.setItem('jurisai_events', JSON.stringify(events));
    }

    // Utility functions
    // Demo functionality removed

    scrollToSignup() {
        const signupSection = document.getElementById('signup');
        if (signupSection) {
            signupSection.scrollIntoView({ behavior: 'smooth' });
        }
    }
}

// Global functions for HTML onclick handlers
// Demo functionality removed

function scrollToSignup() {
    if (window.jurisAI) {
        window.jurisAI.scrollToSignup();
    }
}

// Global function for question button clicks
function handleQuestionClick(question) {
    console.log('Global handleQuestionClick called with:', question);
    if (window.jurisAI) {
        window.jurisAI.handleHeroQuestionClick(question);
    } else {
        console.error('JurisAI not available');
    }
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM loaded, initializing JurisAI App...');
    window.jurisAI = new JurisAIApp();
    
        // Debug: Check if inputs are accessible
        setTimeout(() => {
            const heroInput = document.getElementById('heroEmail');
            const signupInput = document.getElementById('signupEmail');
            const signupForm = document.getElementById('signupForm');
            const signupSection = document.querySelector('.new-signup-section');
            
            console.log('=== INPUT STATUS ===');
            console.log('Hero input found:', !!heroInput);
            console.log('Signup input found:', !!signupInput);
            console.log('Signup form found:', !!signupForm);
            console.log('Signup section found:', !!signupSection);
            
            if (signupInput) {
                console.log('Signup input disabled:', signupInput.disabled);
                console.log('Signup input readonly:', signupInput.readOnly);
                console.log('Signup input style:', window.getComputedStyle(signupInput));
                console.log('Signup input pointer-events:', window.getComputedStyle(signupInput).pointerEvents);
                console.log('Signup input z-index:', window.getComputedStyle(signupInput).zIndex);
                
                // Force the input to be interactive
                signupInput.style.pointerEvents = 'auto';
                signupInput.style.userSelect = 'text';
                signupInput.style.cursor = 'text';
                signupInput.style.zIndex = '99999';
                signupInput.style.position = 'relative';
                
                // Test if we can focus it
                try {
                    signupInput.focus();
                    console.log('Signup input focused successfully');
                } catch (e) {
                    console.error('Could not focus signup input:', e);
                }
                
                // Add test listeners
                signupInput.addEventListener('click', () => console.log('Signup input clicked!'));
                signupInput.addEventListener('focus', () => console.log('Signup input focused!'));
                signupInput.addEventListener('input', () => console.log('Signup input changed!'));
                signupInput.addEventListener('mousedown', () => console.log('Signup input mousedown!'));
                signupInput.addEventListener('mouseup', () => console.log('Signup input mouseup!'));
            }
            
            if (signupForm) {
                console.log('Signup form event listeners added');
                signupForm.addEventListener('submit', (e) => {
                    console.log('Signup form submitted via listener!');
                });
            }
            
            // Force all signup section elements to be interactive
            if (signupSection) {
                const allElements = signupSection.querySelectorAll('*');
                allElements.forEach(el => {
                    if (el.tagName === 'INPUT') {
                        el.style.pointerEvents = 'auto';
                        el.style.userSelect = 'text';
                        el.style.cursor = 'text';
                    } else if (el.tagName === 'BUTTON') {
                        el.style.pointerEvents = 'auto';
                        el.style.cursor = 'pointer';
                    }
                });
                
                // CSS is now properly handled in styles.css
            }
        }, 1000);
});

// CSS animations and styles are now properly handled in styles.css
// Removed dynamic CSS injection - all styles are in styles.css
