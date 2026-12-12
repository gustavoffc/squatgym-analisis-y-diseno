const datosLegajos = [
    { dni: '35.123.456', nombre: 'Carlos Gómez', email: 'carlos@gym.com', tel: '3624-112233', rol: 'Profesor', estado: 'Activo' },
    { dni: '38.987.654', nombre: 'María Pérez', email: 'maria@gym.com', tel: '3624-445566', rol: 'Secretaria', estado: 'Activo' },
    { dni: '33.456.789', nombre: 'Laura Silva', email: 'laura@gym.com', tel: '3624-778899', rol: 'Profesor', estado: 'Activo' },
    { dni: '40.111.222', nombre: 'Martín Díaz', email: 'martin@gym.com', tel: '3624-334455', rol: 'Profesor', estado: 'De Licencia' },
    { dni: '36.999.000', nombre: 'Ana Ruiz', email: 'ana@gym.com', tel: '3624-556677', rol: 'Profesor', estado: 'Activo' },
    { dni: '29.876.543', nombre: 'Adrián López', email: 'adrian@gym.com', tel: '3624-001122', rol: 'Encargado', estado: 'Activo' },
    { dni: '41.222.333', nombre: 'Juan Costa', email: 'juan.c@gym.com', tel: '3624-889900', rol: 'Profesor', estado: 'Activo' },
    { dni: '37.555.666', nombre: 'Carla Ruiz', email: 'carla@gym.com', tel: '3624-667788', rol: 'Profesor', estado: 'Activo' },
    { dni: '34.777.888', nombre: 'Santiago Vera', email: 's.vera@gym.com', tel: '3624-223344', rol: 'Profesor', estado: 'Activo' },
    { dni: '42.010.020', nombre: 'Florencia Mena', email: 'flor@gym.com', tel: '3624-445500', rol: 'Secretaria', estado: 'Activo' },
    { dni: '39.300.400', nombre: 'Roberto Alves', email: 'r.alves@gym.com', tel: '3624-770011', rol: 'Profesor', estado: 'Activo' },
    { dni: '31.600.700', nombre: 'Natalia Soria', email: 'n.soria@gym.com', tel: '3624-991122', rol: 'Encargado', estado: 'Activo' },
];

document.addEventListener('DOMContentLoaded', () => {
    // --- Formateador de DNI con puntos ---
    function aplicarFormatoDniListener(input) {
        if (!input) return;
        input.addEventListener('input', function() {
            let cursorPosition = this.selectionStart;
            let originalLength = this.value.length;
            
            let clean = this.value.replace(/\D/g, '').slice(0, 8);
            let formatted = clean.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
            
            this.value = formatted;
            
            let newLength = formatted.length;
            cursorPosition = cursorPosition + (newLength - originalLength);
            this.setSelectionRange(cursorPosition, cursorPosition);
        });
    }
    window.aplicarFormatoDniListener = aplicarFormatoDniListener;

    const empleadoDniInput = document.getElementById('empleado-dni');
    if (empleadoDniInput) {
        aplicarFormatoDniListener(empleadoDniInput);
    }

    // --- Agregar asteriscos a campos obligatorios ---
    const modales = document.querySelectorAll('.modal-overlay');
    modales.forEach(modal => {
        const inputs = modal.querySelectorAll('.form-control');
        inputs.forEach(input => {
            let label = '';
            const prevSibling = input.previousElementSibling;
            if (prevSibling && prevSibling.tagName === 'LABEL') {
                label = prevSibling.textContent.trim();
            } else {
                const parentLabel = input.parentElement.querySelector('label');
                if (parentLabel) label = parentLabel.textContent.trim();
            }

            if (!label) label = input.placeholder || "Campo";

            const isOptional = label.toLowerCase().includes('opcional') || input.dataset.opcional === 'true';
            
            if (!isOptional) {
                const formGroup = input.closest('.form-group');
                if (formGroup && !formGroup.querySelector('.asterisco-obligatorio')) {
                    const asterisco = document.createElement('small');
                    asterisco.classList.add('asterisco-obligatorio');
                    asterisco.innerHTML = '<span style="color: var(--accent-red); margin-right: 3px;">*</span> Obligatorio';
                    asterisco.style.cssText = 'color: var(--text-secondary); font-size: 0.75rem; display: block; margin-top: 4px;';
                    formGroup.appendChild(asterisco);
                }
            }
        });
    });

    // --- Login Logic ---
    const loginForm = document.getElementById('login-form');
    const loginContainer = document.getElementById('login-container');
    const appContainer = document.getElementById('app-container');
    const logoutBtn = document.querySelector('.logout-icon');

    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const username = document.getElementById('login-username').value;
            const role = document.getElementById('login-role').value;

            // Update user info in sidebar
            const userNameWeb = document.getElementById('userNameWeb');
            const roleDisplayWeb = document.getElementById('roleDisplayWeb');
            const userAvatarWeb = document.getElementById('userAvatarWeb');

            if (userNameWeb) userNameWeb.innerText = username;
            const welcomeUsernameText = document.getElementById('welcome-username-text');
            if (welcomeUsernameText) welcomeUsernameText.innerText = username;
            if (roleDisplayWeb) {
                const roleSelect = document.getElementById('login-role');
                roleDisplayWeb.innerText = roleSelect.options[roleSelect.selectedIndex].text;
            }

            applyRolePermissionsWeb(role);
            if (userAvatarWeb) {
                let color = '10b981'; // default emerald
                if (role === 'secretaria') color = 'a855f7';
                else if (role === 'encargado') color = 'f59e0b';
                userAvatarWeb.src = `https://ui-avatars.com/api/?name=${username.replace(/ /g, '+')}&background=${color}&color=fff`;
            }

            loginContainer.style.opacity = '0';
            setTimeout(() => {
                loginContainer.style.display = 'none';
                appContainer.style.display = 'flex';
                appContainer.style.opacity = '0';
                setTimeout(() => {
                    appContainer.style.transition = 'opacity 0.5s ease';
                    appContainer.style.opacity = '1';

                    // Show sidebar toggle button
                    const toggleBtn = document.getElementById('global-sidebar-toggle');
                    if (toggleBtn) toggleBtn.style.display = 'flex';

                    // Inicializar los gráficos después de que se carga el dashboard
                    initDashboardCharts();
                }, 50);
            }, 500);
        });
    }

    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            appContainer.style.opacity = '0';
            const toggleBtn = document.getElementById('global-sidebar-toggle');
            if (toggleBtn) {
                toggleBtn.style.display = 'none';
                toggleBtn.classList.remove('active');
            }
            const sidebar = document.getElementById('sidebar');
            if (sidebar) sidebar.classList.remove('active');
            const overlay = document.getElementById('sidebarOverlay');
            if (overlay) overlay.classList.remove('active');

            setTimeout(() => {
                appContainer.style.display = 'none';
                loginContainer.style.display = 'flex';
                if (loginForm) loginForm.reset();
                setTimeout(() => { loginContainer.style.opacity = '1'; }, 50);
            }, 500);
        });
    }

    // --- Click en el Logo ---
    const sidebarLogo = document.getElementById('logo-to-dashboard');
    if (sidebarLogo) {
        sidebarLogo.style.cursor = 'pointer';
        sidebarLogo.addEventListener('click', () => {
            const firstAllowedItem = document.querySelector('.sidebar-nav .nav-item:not([style*="display: none"])');
            if (firstAllowedItem) {
                firstAllowedItem.click();
            }
        });
    }

    // --- Live Clock & Real-time Activities ---
    function updateClock() {
        const clockSpan = document.getElementById('clock-time');
        const activitySpan = document.getElementById('current-activity-display');
        if (clockSpan) {
            const now = new Date();
            clockSpan.textContent = now.toLocaleDateString('es-AR', { weekday: 'long', day: 'numeric', month: 'long' }) + ' - ' + now.toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit' });

            // Logic for current activity (Secretaria Dashboard)
            if (activitySpan) {
                const hour = now.getHours();
                if (hour >= 8 && hour < 10) activitySpan.innerHTML = '<i class="fa-solid fa-person-running" style="font-size:18px;"></i> Zumba & Musculación';
                else if (hour >= 10 && hour < 12) activitySpan.innerHTML = '<i class="fa-solid fa-child-reaching" style="font-size:18px;"></i> Yoga & Pilates';
                else if (hour >= 12 && hour < 16) activitySpan.innerHTML = '<i class="fa-solid fa-fire" style="font-size:18px;"></i> Crossfit';
                else if (hour >= 16 && hour < 22) activitySpan.innerHTML = '<i class="fa-solid fa-dumbbell" style="font-size:18px;"></i> Musculación Gral.';
                else activitySpan.innerHTML = '<i class="fa-solid fa-moon" style="font-size:18px;"></i> Fuera de horario';
            }
        }
    }
    setInterval(updateClock, 1000);
    updateClock();

    // --- Notification Dropdown Logic ---
    const notifBtn = document.getElementById('notification-btn');
    const notifDropdown = document.getElementById('notification-dropdown');
    const notifWrapper = document.getElementById('notification-wrapper');

    if (notifBtn && notifDropdown) {
        notifBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            notifDropdown.classList.toggle('show');
        });
        document.addEventListener('click', (e) => {
            const mobileWrapper = document.getElementById('mobile-notif-wrapper');
            const inWeb = notifWrapper && notifWrapper.contains(e.target);
            const inMobile = mobileWrapper && mobileWrapper.contains(e.target);
            if (!inWeb && !inMobile) notifDropdown.classList.remove('show');
        });
        const viewAllNovedades = document.getElementById('view-all-novedades');
        if (viewAllNovedades) {
            viewAllNovedades.addEventListener('click', (e) => {
                e.preventDefault();
                notifDropdown.classList.remove('show');
                const targetNav = document.querySelector('.sidebar .nav-item[data-target="view-novedades"]');
                if (targetNav) targetNav.click();
            });
        }
    }

    // --- Novedades Historial Toggle ---
    const btnToggleHistorial = document.getElementById('btn-toggle-historial-novedades');
    const novedadesActuales = document.getElementById('novedades-actuales');
    const novedadesHistorial = document.getElementById('novedades-historial');
    let showingHistorial = false;

    if (btnToggleHistorial && novedadesActuales && novedadesHistorial) {
        btnToggleHistorial.addEventListener('click', (e) => {
            e.preventDefault();
            showingHistorial = !showingHistorial;
            if (showingHistorial) {
                novedadesActuales.style.display = 'none';
                novedadesHistorial.style.display = 'block';
                btnToggleHistorial.innerHTML = '<i class="fa-solid fa-arrow-left"></i> Volver';
                btnToggleHistorial.classList.replace('btn-outline', 'btn-primary');
            } else {
                novedadesHistorial.style.display = 'none';
                novedadesActuales.style.display = 'block';
                btnToggleHistorial.innerHTML = '<i class="fa-solid fa-clock-rotate-left"></i> Historial';
                btnToggleHistorial.classList.replace('btn-primary', 'btn-outline');
            }
        });
    }

    // --- Navigation Logic ---
    const navItems = document.querySelectorAll('.nav-item');
    const viewSections = document.querySelectorAll('.view-section');

    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            navItems.forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');
            viewSections.forEach(section => section.classList.remove('active'));

            const targetId = item.getAttribute('data-target');
            const targetSection = document.getElementById(targetId);
            if (targetSection) targetSection.classList.add('active');



            // Init cronograma on first open
            if (targetId === 'view-cronogramas') {
                setTimeout(initCronograma, 50);
            }

            const sidebar = document.getElementById('sidebar');
            const toggleBtn = document.getElementById('global-sidebar-toggle');
            if (sidebar) {
                sidebar.classList.remove('active');
                if (toggleBtn) toggleBtn.classList.remove('active');
            }
        });
    });

    // --- Unified Global Sidebar Toggle Logic (No overlay) ---
    const globalSidebarToggle = document.getElementById('global-sidebar-toggle');
    const sidebar = document.getElementById('sidebar');
    if (globalSidebarToggle && sidebar) {
        globalSidebarToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            sidebar.classList.toggle('active');
            globalSidebarToggle.classList.toggle('active');
        });

        // Close sidebar when clicking outside it or the toggle button
        document.addEventListener('click', (e) => {
            if (sidebar.classList.contains('active')) {
                if (!sidebar.contains(e.target) && !globalSidebarToggle.contains(e.target)) {
                    sidebar.classList.remove('active');
                    globalSidebarToggle.classList.remove('active');
                }
            }
        });
    }

    // --- Role Based Access Control ---
    function applyRolePermissionsWeb(role) {
        const restrictedElements = document.querySelectorAll('[data-allowed-roles]');
        restrictedElements.forEach(el => {
            const allowed = el.getAttribute('data-allowed-roles').split(',');
            if (allowed.includes(role)) {
                el.style.display = '';
            } else {
                el.style.display = 'none';
            }
        });

        // Custom Dashboards
        document.querySelectorAll('[data-role-panel]').forEach(el => el.style.display = 'none');
        const activeDashboard = document.getElementById(`dashboard-${role}`);
        if (activeDashboard) activeDashboard.style.display = 'block';

        // Branch Selector visibility
        const branchSelector = document.querySelector('.branch-selector');
        if (branchSelector) {
            if (role === 'admin') branchSelector.style.display = 'flex';
            else branchSelector.style.display = 'none';
        }

        // Actualizar el texto del rol en la pantalla de bienvenida
        const welcomeRoleText = document.getElementById('welcome-role-text');
        if (welcomeRoleText) {
            let roleLabel = 'Administrador';
            if (role === 'encargado') roleLabel = 'Encargado';
            else if (role === 'secretaria') roleLabel = 'Secretaria';
            else if (role === 'profesor') roleLabel = 'Profesor';
            welcomeRoleText.textContent = `Rol: ${roleLabel}`;
        }

        // Mostrar pantalla de bienvenida manualmente y desactivar navegación activa en sidebar
        document.querySelectorAll('.view-section').forEach(section => section.classList.remove('active'));
        const welcomeSection = document.getElementById('view-welcome');
        if (welcomeSection) welcomeSection.classList.add('active');
        document.querySelectorAll('.sidebar-nav .nav-item').forEach(nav => nav.classList.remove('active'));
    }

    // --- Admin Dashboard Filters (Mock logic) ---
    const adminSedeFilter = document.getElementById('admin-sede-filter');
    if (adminSedeFilter) {
        adminSedeFilter.addEventListener('change', (e) => {
            const val = e.target.value;
            document.getElementById('admin-val-empleados').textContent = val === 'ambas' ? '42' : (val === 'centro' ? '24' : '18');
            document.getElementById('admin-val-asistencia').textContent = val === 'ambas' ? '95%' : (val === 'centro' ? '98%' : '92%');
            document.getElementById('admin-val-egresos').textContent = val === 'ambas' ? '$ 1.2M' : (val === 'centro' ? '$ 750K' : '$ 450K');
            document.getElementById('admin-val-novedades').textContent = val === 'ambas' ? '3' : (val === 'centro' ? '2' : '1');
        });
    }

    // --- Inicializar Gráficos de Dashboards ---
    function initDashboardCharts() {
        // Grafico de Admin
        const ctxAdmin = document.getElementById('adminEgresosChart');
        if (ctxAdmin && !ctxAdmin.classList.contains('initialized')) {
            new Chart(ctxAdmin, {
                type: 'line',
                data: {
                    labels: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun'],
                    datasets: [{
                        label: 'Egresos Globales ($)',
                        data: [850000, 920000, 880000, 1050000, 1100000, 1200000],
                        borderColor: '#10b981',
                        backgroundColor: 'rgba(16, 185, 129, 0.1)',
                        tension: 0.4,
                        fill: true
                    }]
                },
                options: { responsive: true, maintainAspectRatio: false }
            });
            ctxAdmin.classList.add('initialized');
        }

        // Graficos Encargado
        const ctxEnc1 = document.getElementById('encargadoAsistenciaChart');
        if (ctxEnc1 && !ctxEnc1.classList.contains('initialized')) {
            new Chart(ctxEnc1, {
                type: 'bar',
                data: {
                    labels: ['Lun', 'Mar', 'Mie', 'Jue', 'Vie', 'Sab'],
                    datasets: [{
                        label: 'Asistencias de Personal',
                        data: [12, 15, 14, 13, 16, 9],
                        backgroundColor: '#3b82f6',
                        borderRadius: 4
                    }]
                },
                options: { responsive: true, maintainAspectRatio: false }
            });
            ctxEnc1.classList.add('initialized');
        }

        const ctxEnc2 = document.getElementById('encargadoPagosChart');
        if (ctxEnc2 && !ctxEnc2.classList.contains('initialized')) {
            new Chart(ctxEnc2, {
                type: 'doughnut',
                data: {
                    labels: ['Servicios Fijos', 'Mantenimiento', 'Proveedores'],
                    datasets: [{
                        data: [60, 15, 25],
                        backgroundColor: ['#a855f7', '#3b82f6', '#f59e0b']
                    }]
                },
                options: { responsive: true, maintainAspectRatio: false, cutout: '70%' }
            });
            ctxEnc2.classList.add('initialized');
        }

        // Grafico Secretaria
        const ctxSec = document.getElementById('secretariaKioscoChart');
        if (ctxSec && !ctxSec.classList.contains('initialized')) {
            new Chart(ctxSec, {
                type: 'bar',
                data: {
                    labels: ['Lun', 'Mar', 'Mie', 'Jue', 'Vie', 'Sab'],
                    datasets: [{
                        label: 'Ventas Kiosco ($)',
                        data: [15000, 22000, 18000, 25000, 30000, 12000],
                        backgroundColor: '#f59e0b',
                        borderRadius: 4
                    }]
                },
                options: { responsive: true, maintainAspectRatio: false }
            });
            ctxSec.classList.add('initialized');
        }

        // Grafico de egresos por categoría (Resumen Estadístico)
        const ctxResumen = document.getElementById('resumenEgresosCatChart');
        if (ctxResumen && !ctxResumen.classList.contains('initialized')) {
            window.chartResumenEgresos = new Chart(ctxResumen, {
                type: 'bar',
                data: {
                    labels: ['Servicio Fijo', 'Proveedores', 'Técnicos'],
                    datasets: [{
                        label: 'Egresos Mayo 2026 ($)',
                        data: [
                            datosPagos.filter(p => p.categoria === 'Servicio Fijo' && p.fecha.startsWith('2026-05')).reduce((s, p) => s + p.monto, 0),
                            datosPagos.filter(p => p.categoria === 'Proveedores' && p.fecha.startsWith('2026-05')).reduce((s, p) => s + p.monto, 0),
                            datosPagos.filter(p => p.categoria === 'Técnicos' && p.fecha.startsWith('2026-05')).reduce((s, p) => s + p.monto, 0),
                        ],
                        backgroundColor: ['rgba(59, 130, 246, 0.7)', 'rgba(16, 185, 129, 0.7)', 'rgba(245, 158, 11, 0.7)'],
                        borderColor: ['#3b82f6', '#10b981', '#f59e0b'],
                        borderWidth: 2,
                        borderRadius: 8,
                        borderSkipped: false
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: { display: false },
                        tooltip: {
                            callbacks: {
                                label: (ctx) => `$ ${ctx.parsed.y.toLocaleString('es-AR')}`
                            }
                        }
                    },
                    scales: {
                        y: {
                            beginAtZero: true,
                            ticks: {
                                callback: (v) => `$${(v / 1000).toFixed(0)}k`
                            },
                            grid: { color: 'rgba(0,0,0,0.05)' }
                        },
                        x: {
                            grid: { display: false }
                        }
                    }
                }
            });
            ctxResumen.classList.add('initialized');
        }
    }

    // --- Toast Notification Logic ---
    let activeToastTimeout = null;
    function showToast(message, type = 'error') {
        let container = document.getElementById('toast-container');
        if (!container) {
            container = document.createElement('div');
            container.id = 'toast-container';
            container.style.cssText = 'position: fixed; bottom: 30px; right: 30px; z-index: 9999; display: flex; flex-direction: column; gap: 10px;';
            document.body.appendChild(container);
        }
        container.innerHTML = '';
        if (activeToastTimeout) clearTimeout(activeToastTimeout);

        const toast = document.createElement('div');
        const bgColor = type === 'error' ? 'rgba(239, 68, 68, 0.95)' : 'rgba(16, 185, 129, 0.95)';
        const icon = type === 'error' ? 'fa-triangle-exclamation' : 'fa-check-circle';
        const duration = type === 'error' ? 8000 : 5000;

        toast.style.cssText = `background-color: ${bgColor}; color: white; padding: 16px 20px; border-radius: 8px; box-shadow: 0 10px 15px -3px rgba(0,0,0,0.3); display: flex; align-items: center; gap: 12px; font-weight: 500; min-width: 300px; max-width: 450px; transform: translateX(120%); opacity: 0; transition: transform 0.3s ease, opacity 0.3s ease; backdrop-filter: blur(4px); position: relative;`;
        
        toast.innerHTML = `
            <i class="fa-solid ${icon}" style="font-size: 1.2rem;"></i>
            <span style="flex: 1; padding-right: 20px; line-height: 1.4;">${message}</span>
            <button class="toast-close-btn" style="background: transparent; border: none; color: white; font-size: 1.2rem; cursor: pointer; position: absolute; right: 12px; top: 50%; transform: translateY(-50%); opacity: 0.8; transition: opacity 0.2s;"><i class="fa-solid fa-xmark"></i></button>
        `;
        
        container.appendChild(toast);

        const closeBtn = toast.querySelector('.toast-close-btn');
        closeBtn.addEventListener('mouseover', () => closeBtn.style.opacity = '1');
        closeBtn.addEventListener('mouseout', () => closeBtn.style.opacity = '0.8');
        closeBtn.addEventListener('click', () => {
            if (activeToastTimeout) clearTimeout(activeToastTimeout);
            toast.style.transform = 'translateX(120%)';
            toast.style.opacity = '0';
            setTimeout(() => toast.remove(), 300);
        });

        setTimeout(() => { toast.style.transform = 'translateX(0)'; toast.style.opacity = '1'; }, 10);
        activeToastTimeout = setTimeout(() => {
            toast.style.transform = 'translateX(120%)';
            toast.style.opacity = '0';
            setTimeout(() => toast.remove(), 300);
        }, duration);
    }
    window.showToast = showToast;

    // --- Población de Datalists para Fechas ---
    const datalistDias = document.getElementById('lista-dias');
    if (datalistDias) {
        for (let i = 1; i <= 31; i++) {
            const option = document.createElement('option');
            option.value = i;
            datalistDias.appendChild(option);
        }
    }
    const datalistMeses = document.getElementById('lista-meses');
    if (datalistMeses) {
        for (let i = 1; i <= 12; i++) {
            const option = document.createElement('option');
            option.value = i;
            datalistMeses.appendChild(option);
        }
    }
    const datalistAnios = document.getElementById('lista-anios');
    if (datalistAnios) {
        const currentYear = new Date().getFullYear();
        const inputAnio = document.getElementById('fnac-anio');
        if (inputAnio) inputAnio.max = currentYear;
        for (let i = currentYear; i >= 1976; i--) {
            const option = document.createElement('option');
            option.value = i;
            datalistAnios.appendChild(option);
        }
    }

    // --- Validación Genérica y Guardado ---
    window.validarYGuardar = function(modalId) {
        const modal = document.getElementById(modalId);
        if (!modal) return;

        const inputs = modal.querySelectorAll('.form-control');
        inputs.forEach(input => {
            input.style.border = '';
            input.style.boxShadow = '';
        });

        let faltantes = [];
        let erroresFormato = [];
        let isValid = true;
        let datosGuardados = {};

        inputs.forEach(input => {
            let label = '';
            const prevSibling = input.previousElementSibling;
            if (prevSibling && prevSibling.tagName === 'LABEL') {
                label = prevSibling.textContent.trim();
            } else {
                const parentLabel = input.parentElement.querySelector('label');
                if (parentLabel) label = parentLabel.textContent.trim();
            }

            if (!label) label = input.placeholder || "Campo";

            const cleanLabel = label.replace(/\(Opcional\)/ig, '').replace(/\(Obligatorio\)/ig, '').trim();
            const isOptional = label.toLowerCase().includes('opcional') || input.dataset.opcional === 'true';
            const valor = input.value.trim();

            if (!isOptional && valor === '') {
                isValid = false;
                faltantes.push(cleanLabel);
                input.style.border = '2px solid var(--accent-red)';
                input.style.boxShadow = '0 0 5px rgba(239, 68, 68, 0.3)';
            } else if (valor !== '') {
                let formatoValido = true;
                const cleanLabelLower = cleanLabel.toLowerCase();

                if (cleanLabelLower.includes('correo') || cleanLabelLower.includes('email')) {
                    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
                    if (!emailRegex.test(valor)) formatoValido = false;
                } else if (cleanLabelLower === 'dni') {
                    const dniRegex = /^\d{1,2}\.?\d{3}\.?\d{3}$/;
                    if (!dniRegex.test(valor)) formatoValido = false;
                } else if (cleanLabelLower.includes('nombre')) {
                    const nombreRegex = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;
                    if (!nombreRegex.test(valor)) formatoValido = false;
                } else if (cleanLabelLower.includes('teléfono') || cleanLabelLower.includes('telefono')) {
                    const telRegex = /^[\d\s\-\+\(\)]+$/;
                    const digitCount = (valor.match(/\d/g) || []).length;
                    if (!telRegex.test(valor) || digitCount !== 10) formatoValido = false;
                }

                if (!formatoValido) {
                    isValid = false;
                    erroresFormato.push(cleanLabel);
                    input.style.border = '2px solid var(--accent-red)';
                    input.style.boxShadow = '0 0 5px rgba(239, 68, 68, 0.3)';
                }
            }

            datosGuardados[cleanLabel] = valor;
        });

        const fnacDia = modal.querySelector('#fnac-dia');
        const fnacMes = modal.querySelector('#fnac-mes');
        const fnacAnio = modal.querySelector('#fnac-anio');

        if (fnacDia && fnacMes && fnacAnio) {
            const d = parseInt(fnacDia.value, 10);
            const m = parseInt(fnacMes.value, 10);
            const a = parseInt(fnacAnio.value, 10);

            if (!isNaN(d) && !isNaN(m) && !isNaN(a)) {
                let errorFecha = false;
                const currentYear = new Date().getFullYear();
                if (d < 1 || d > 31 || m < 1 || m > 12 || a < 1976 || a > currentYear) {
                    errorFecha = true;
                } else {
                    const dateObj = new Date(a, m - 1, d);
                    if (dateObj.getFullYear() !== a || dateObj.getMonth() !== m - 1 || dateObj.getDate() !== d) {
                        errorFecha = true;
                    }
                }

                if (errorFecha) {
                    isValid = false;
                    erroresFormato.push('Fecha de nacimiento (Inválida o combinación imposible)');
                    [fnacDia, fnacMes, fnacAnio].forEach(input => {
                        input.style.border = '2px solid var(--accent-red)';
                        input.style.boxShadow = '0 0 5px rgba(239, 68, 68, 0.3)';
                    });
                }
            }
        }

        if (!isValid) {
            let mensajes = [];
            if (faltantes.length > 0) mensajes.push(`Faltan: ${faltantes.join(', ')}`);
            if (erroresFormato.length > 0) mensajes.push(`Formato inválido: ${erroresFormato.join(', ')}`);
            window.showToast(mensajes.join(' | '), 'error');
            return false;
        } else {
            console.log("Registro guardado exitosamente:", datosGuardados);
            window.showToast('El registro se guardó exitosamente', 'success');
            modal.style.display = 'none';
            
            inputs.forEach(input => {
                 if (input.tagName === 'SELECT') {
                      input.selectedIndex = 0;
                 } else {
                      input.value = '';
                 }
            });
            return true;
        }
    }



    // --- Buscador de Empleado (Asistencia) Autocomplete ---
    const searchInput = document.getElementById('profesor-search-input');
    const searchDropdown = document.getElementById('profesor-search-dropdown');
    const resultPanel = document.getElementById('profesor-result-panel');
    const resAvatar = document.getElementById('result-prof-avatar');
    const resName = document.getElementById('result-prof-name');
    const resRole = document.getElementById('result-prof-role');
    const btnMarcarUnico = document.getElementById('btn-marcar-ingreso-unico');
    const btnCancelarAsistencia = document.getElementById('btn-cancelar-asistencia');

    const dummyProfesores = datosLegajos.map(legajo => ({
        name: legajo.nombre,
        role: legajo.rol,
        avatar: legajo.nombre.replace(/ /g, '+')
    }));

    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase().trim();
            if (query.length > 0) {
                const filtered = dummyProfesores.filter(p => p.name.toLowerCase().includes(query));
                searchDropdown.innerHTML = '';
                if (filtered.length > 0) {
                    filtered.forEach(prof => {
                        const item = document.createElement('div');
                        item.style.cssText = 'padding: 12px 16px; cursor: pointer; display: flex; align-items: center; gap: 12px; transition: background 0.2s ease; border-bottom: 1px solid var(--border-light);';
                        item.innerHTML = `
                            <img src="https://ui-avatars.com/api/?name=${prof.avatar}&background=333&color=fff" style="width: 30px; height: 30px; border-radius: 50%;">
                            <div style="display:flex; flex-direction:column;">
                                <span style="font-weight: 600; font-size: 0.95rem;">${prof.name}</span>
                                <span style="font-size: 0.8rem; color: var(--text-secondary);">${prof.role}</span>
                            </div>
                        `;
                        item.onmouseover = () => item.style.backgroundColor = 'var(--bg-hover)';
                        item.onmouseout = () => item.style.backgroundColor = 'transparent';
                        item.addEventListener('click', () => {
                            if (resAvatar) resAvatar.src = `https://ui-avatars.com/api/?name=${prof.avatar}&background=333&color=fff`;
                            if (resName) resName.textContent = prof.name;
                            if (resRole) resRole.textContent = prof.role;

                            searchDropdown.style.display = 'none';
                            searchInput.value = prof.name;
                            if (resultPanel) {
                                resultPanel.style.display = 'flex';
                                resultPanel.style.opacity = '1';
                            }
                        });
                        searchDropdown.appendChild(item);
                    });
                } else {
                    searchDropdown.innerHTML = '<div style="padding: 12px 16px; color: var(--text-secondary);">No se encontraron resultados</div>';
                }
                searchDropdown.style.display = 'block';
            } else {
                searchDropdown.style.display = 'none';
                if (resultPanel) resultPanel.style.display = 'none';
            }
        });
        document.addEventListener('click', (e) => {
            const container = document.getElementById('profesor-search-container');
            if (container && !container.contains(e.target)) searchDropdown.style.display = 'none';
        });
    }

    if (btnMarcarUnico) {
        btnMarcarUnico.addEventListener('click', () => {
            showToast('Asistencia registrada correctamente.', 'success');
            setTimeout(() => {
                if (resultPanel) resultPanel.style.display = 'none';
                if (searchInput) searchInput.value = '';
            }, 1000);
        });
    }

    if (btnCancelarAsistencia) {
        btnCancelarAsistencia.addEventListener('click', (e) => {
            e.preventDefault();
            if (resultPanel) resultPanel.style.display = 'none';
            if (searchInput) searchInput.value = '';
        });
    }

    // --- Modal Retiro Anticipado ---
    window.abrirModalRetiro = function (nombreEmpleado) {
        const spanNombre = document.getElementById('retiro-empleado-nombre');
        if (spanNombre) spanNombre.textContent = nombreEmpleado;
        document.getElementById('modal-retiro-anticipado').style.display = 'flex';
    }

    // --- Lógica de Pestañas (Pagos) ---
    // Le agregamos '#view-pagos' para que no interfiera con las pestañas de Asistencia
    const tabBtnsPagos = document.querySelectorAll('#view-pagos .tab-btn');
    const tabContentsPagos = document.querySelectorAll('#view-pagos .tab-content');
    if (tabBtnsPagos.length > 0) {
        tabBtnsPagos.forEach(btn => {
            btn.addEventListener('click', () => {
                tabBtnsPagos.forEach(b => b.classList.remove('active'));
                tabContentsPagos.forEach(c => c.style.display = 'none');
                btn.classList.add('active');
                const targetId = btn.getAttribute('data-tab');
                const targetContent = document.getElementById(targetId);
                if (targetContent) targetContent.style.display = 'block';
            });
        });
    }

    // --- Lógica de Pestañas (Asistencias) ---
    const tabBtnsAsistencias = document.querySelectorAll('#tabs-asistencia .tab-btn');
    const sliderAsistencias = document.getElementById('asistencias-slider');
    if (tabBtnsAsistencias.length > 0 && sliderAsistencias) {
        tabBtnsAsistencias.forEach(btn => {
            btn.addEventListener('click', () => {
                tabBtnsAsistencias.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                
                const targetId = btn.getAttribute('data-tab');
                if (targetId === 'tab-asistencia-resumen') {
                    sliderAsistencias.style.transform = 'translateX(-50%)';
                    renderResumenAsistencias(1);
                } else {
                    sliderAsistencias.style.transform = 'translateX(0)';
                }
            });
        });
    }

    document.getElementById('filter-resumen-desde')?.addEventListener('change', () => renderResumenAsistencias(1));
    document.getElementById('filter-resumen-hasta')?.addEventListener('change', () => renderResumenAsistencias(1));

    // Autocomplete para Resumen
    const filterResumenNombreInput = document.getElementById('filter-resumen-nombre');
    const filterResumenDropdown = document.getElementById('filter-resumen-dropdown');

    if (filterResumenNombreInput && filterResumenDropdown) {
        filterResumenNombreInput.addEventListener('input', (e) => {
            const val = e.target.value.toLowerCase().trim();
            filterResumenDropdown.innerHTML = '';
            
            if (val.length > 0) {
                const nombresUnicos = [...new Set(datosAsistencias.map(a => a.empleado))];
                const matches = nombresUnicos.filter(n => n.toLowerCase().includes(val));
                
                if (matches.length > 0) {
                    matches.forEach(match => {
                        const item = document.createElement('div');
                        item.style.padding = '12px 16px';
                        item.style.cursor = 'pointer';
                        item.style.borderBottom = '1px solid var(--border-light)';
                        item.style.display = 'flex';
                        item.style.alignItems = 'center';
                        item.style.gap = '12px';
                        
                        const avatarUrl = `https://ui-avatars.com/api/?name=${encodeURIComponent(match)}&background=3b82f6&color=fff&size=32&rounded=true`;
                        const profeInfo = typeof dummyProfesores !== 'undefined' ? dummyProfesores.find(p => p.name === match) : null;
                        const roleText = profeInfo ? profeInfo.role : 'Personal';
                        
                        item.innerHTML = `
                            <img src="${avatarUrl}" alt="Avatar" style="width: 32px; height: 32px; border-radius: 50%;">
                            <div style="display:flex; flex-direction:column;">
                                <span style="font-weight: 600; font-size: 0.95rem; color: var(--text-primary);">${match}</span>
                                <span style="font-size: 0.8rem; color: var(--text-secondary);">${roleText}</span>
                            </div>
                        `;
                        
                        item.addEventListener('mouseenter', () => item.style.backgroundColor = 'rgba(59, 130, 246, 0.05)');
                        item.addEventListener('mouseleave', () => item.style.backgroundColor = 'transparent');
                        
                        item.addEventListener('click', () => {
                            filterResumenNombreInput.value = match;
                            filterResumenDropdown.style.display = 'none';
                            renderResumenAsistencias(1);
                        });
                        filterResumenDropdown.appendChild(item);
                    });
                } else {
                    filterResumenDropdown.innerHTML = '<div style="padding: 12px 16px; color: var(--text-secondary);">No se encontraron resultados</div>';
                }
                filterResumenDropdown.style.display = 'block';
            } else {
                filterResumenDropdown.style.display = 'none';
                renderResumenAsistencias(1);
            }
        });

        document.addEventListener('click', (e) => {
            const container = document.getElementById('filter-resumen-nombre-container');
            if (container && !container.contains(e.target)) filterResumenDropdown.style.display = 'none';
        });
    }

    document.getElementById('filter-resumen-desde')?.addEventListener('change', () => renderResumenAsistencias(1));
    document.getElementById('filter-resumen-hasta')?.addEventListener('change', () => renderResumenAsistencias(1));


    // --- Inicialización de Pagos ---
    renderPagos(1);
    renderEntidades(1);
    renderLegajos();

    renderAsistencias();

    const filterLegajoSearch = document.getElementById('filter-legajo-search');
    const filterLegajoEstado = document.getElementById('filter-legajo-estado');
    if (filterLegajoSearch) filterLegajoSearch.addEventListener('input', renderLegajos);
    if (filterLegajoEstado) filterLegajoEstado.addEventListener('change', renderLegajos);
    ['filter-asistencia-nombre', 'filter-asistencia-desde', 'filter-asistencia-hasta', 'filter-asistencia-turno', 'filter-asistencia-estado'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.addEventListener('input', () => renderAsistencias(1));
        if (el) el.addEventListener('change', () => renderAsistencias(1));
    });

    const filtersPagos = ['filter-pago-search', 'filter-pago-fecha-desde', 'filter-pago-fecha-hasta', 'filter-pago-categoria'];
    filtersPagos.forEach(id => {
        const el = document.getElementById(id);
        if (el) el.addEventListener('input', () => renderPagos(1));
    });

    const searchEntidad = document.getElementById('filter-entidad-search');
    const tipoEntidad = document.getElementById('filter-entidad-tipo');
    if (searchEntidad) searchEntidad.addEventListener('input', () => renderEntidades(1));
    if (tipoEntidad) tipoEntidad.addEventListener('change', () => renderEntidades(1));

    // --- Autocomplete para Filtro en Control de Asistencia ---
    const filterNombreInput = document.getElementById('filter-asistencia-nombre');
    const filterNombreDropdown = document.getElementById('filter-asistencia-dropdown');

    if (filterNombreInput && filterNombreDropdown) {
        filterNombreInput.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase().trim();
            if (query.length > 0) {
                const nombresUnicos = [...new Set(datosAsistencias.map(a => a.empleado))];
                const filtered = nombresUnicos.filter(n => n.toLowerCase().includes(query));
                
                filterNombreDropdown.innerHTML = '';
                if (filtered.length > 0) {
                    filtered.forEach(nombreEmpleado => {
                        const item = document.createElement('div');
                        const avatarName = nombreEmpleado.replace(/ /g, '+');
                        // Intentamos buscar el rol si existe en dummyProfesores, sino asignamos 'Personal'
                        const profeInfo = typeof dummyProfesores !== 'undefined' ? dummyProfesores.find(p => p.name === nombreEmpleado) : null;
                        const roleText = profeInfo ? profeInfo.role : 'Personal';
                        
                        item.style.cssText = 'padding: 12px 16px; cursor: pointer; display: flex; align-items: center; gap: 12px; transition: background 0.2s ease; border-bottom: 1px solid var(--border-light);';
                        item.innerHTML = `
                            <img src="https://ui-avatars.com/api/?name=${avatarName}&background=333&color=fff" style="width: 30px; height: 30px; border-radius: 50%;">
                            <div style="display:flex; flex-direction:column;">
                                <span style="font-weight: 600; font-size: 0.95rem; color: var(--text-primary);">${nombreEmpleado}</span>
                                <span style="font-size: 0.8rem; color: var(--text-secondary);">${roleText}</span>
                            </div>
                        `;
                        item.onmouseover = () => item.style.backgroundColor = 'var(--bg-hover)';
                        item.onmouseout = () => item.style.backgroundColor = 'transparent';
                        item.addEventListener('click', () => {
                            filterNombreInput.value = nombreEmpleado;
                            filterNombreDropdown.style.display = 'none';
                            renderAsistencias(1);
                        });
                        filterNombreDropdown.appendChild(item);
                    });
                } else {
                    filterNombreDropdown.innerHTML = '<div style="padding: 12px 16px; color: var(--text-secondary);">No se encontraron resultados</div>';
                }
                filterNombreDropdown.style.display = 'block';
            } else {
                filterNombreDropdown.style.display = 'none';
            }
        });
        document.addEventListener('click', (e) => {
            const container = document.getElementById('filter-nombre-container');
            if (container && !container.contains(e.target)) filterNombreDropdown.style.display = 'none';
        });
    }

    const btnImprimirPagos = document.getElementById('btn-imprimir-pagos');
    if (btnImprimirPagos) {
        btnImprimirPagos.addEventListener('click', () => {
            const { jsPDF } = window.jspdf;
            const doc = new jsPDF();
            
            const filtrados = window.ultimoFiltradoPagos || datosPagos || [];
            
            // Group by category
            const grouped = {};
            filtrados.forEach(p => {
                if (!grouped[p.categoria]) {
                    grouped[p.categoria] = [];
                }
                grouped[p.categoria].push(p);
            });

            const formatPDFDate = (dStr) => {
                if (!dStr) return '';
                const parts = dStr.split('-');
                if (parts.length === 3) {
                    return `${parts[2]}/${parts[1]}/${parts[0]}`;
                }
                return dStr;
            };

            let y = 45;

            Object.keys(grouped).forEach(catName => {
                // Check page overflow before starting new category section
                if (y > 240) {
                    doc.addPage();
                    y = 25;
                }

                // Render Category Header
                doc.setFontSize(11);
                doc.setFont(undefined, 'bold');
                doc.setTextColor(30, 41, 59); // Slate 800
                doc.text(`Categoría: ${catName}`, 15, y);
                y += 4;

                // Render Table for this category
                const rows = grouped[catName].map(p => [
                    formatPDFDate(p.fecha),
                    p.concepto,
                    p.metodo,
                    `$ ${p.monto.toLocaleString()}`
                ]);

                doc.autoTable({
                    startY: y,
                    head: [['Fecha', 'Entidad', 'Método', 'Importe']],
                    body: rows,
                    theme: 'striped',
                    styles: { fontSize: 9, cellPadding: 3, font: 'helvetica' },
                    headStyles: { fillColor: [16, 185, 129], textColor: 255 }, // Emerald theme
                    margin: { top: 20, bottom: 20, left: 15, right: 15 }
                });

                // Calculate next Y position
                y = doc.previousAutoTable.finalY + 6;

                // Render Subtotal for this category
                const subtotal = grouped[catName].reduce((sum, p) => sum + p.monto, 0);
                doc.setFontSize(10);
                doc.setFont(undefined, 'bold');
                doc.setTextColor(15, 23, 42); // Dark slate
                const subtotalText = `SUBTOTAL: $ ${subtotal.toLocaleString()}`;
                doc.text(subtotalText, 195 - doc.getTextWidth(subtotalText), y);
                y += 12; // spacing before next category
            });

            // Grand Total
            if (y > 260) {
                doc.addPage();
                y = 25;
            }
            const grandTotal = filtrados.reduce((sum, p) => sum + p.monto, 0);
            doc.setFontSize(12);
            doc.setFont(undefined, 'bold');
            doc.setTextColor(16, 185, 129); // Primary Emerald color
            const totalText = `TOTAL: $ ${grandTotal.toLocaleString()}`;
            doc.text(totalText, 195 - doc.getTextWidth(totalText), y);

            // Global Headers and Footers loop
            const pageCount = doc.internal.getNumberOfPages();
            for (let i = 1; i <= pageCount; i++) {
                doc.setPage(i);
                
                // Only on the first page, draw the Top Header (Logo, Date, Title, range, divider line)
                if (i === 1) {
                    doc.setFontSize(15);
                    doc.setFont(undefined, 'bold');
                    doc.setTextColor(16, 185, 129);
                    doc.text("SquatGym", 15, 15);
                    
                    doc.setFontSize(9);
                    doc.setFont(undefined, 'normal');
                    doc.setTextColor(100, 116, 139);
                    const todayStr = new Date().toLocaleDateString('es-AR');
                    doc.text(`Fecha: ${todayStr}`, 195 - doc.getTextWidth(`Fecha: ${todayStr}`), 15);
                    
                    doc.setDrawColor(226, 232, 240); // Slate 200 divider line
                    doc.setLineWidth(0.5);
                    doc.line(15, 18, 195, 18);

                    doc.setFontSize(13);
                    doc.setFont(undefined, 'bold');
                    doc.setTextColor(30, 41, 59);
                    doc.text("Reporte de Egresos SquatGym", 105, 26, { align: "center" });

                    const desdeStr = window.ultimoFiltroFechaDesde ? formatPDFDate(window.ultimoFiltroFechaDesde) : "";
                    const hastaStr = window.ultimoFiltroFechaHasta ? formatPDFDate(window.ultimoFiltroFechaHasta) : "";
                    
                    let dateText = "";
                    if (desdeStr && hastaStr) {
                        dateText = `desde ${desdeStr} hasta ${hastaStr}`;
                    } else if (desdeStr) {
                        dateText = `desde ${desdeStr}`;
                    } else if (hastaStr) {
                        dateText = `hasta ${hastaStr}`;
                    }

                    if (dateText) {
                        doc.setFontSize(9);
                        doc.setFont(undefined, 'normal');
                        doc.setTextColor(100, 116, 139);
                        doc.text(dateText, 105, 32, { align: "center" });
                    }
                }

                // Bottom Footer elements (on all pages)
                doc.setDrawColor(226, 232, 240);
                doc.setLineWidth(0.5);
                doc.line(15, 282, 195, 282);

                doc.setFontSize(9);
                doc.setFont(undefined, 'normal');
                doc.setTextColor(100, 116, 139);
                const footerText = `Página ${i} de ${pageCount}`;
                doc.text(footerText, 105, 288, { align: "center" });
            }

            doc.save("Reporte_Pagos_SquatGym.pdf");
        });
    }

    const btnImprimirAsistencia = document.getElementById('btn-imprimir-asistencia');
    if (btnImprimirAsistencia) {
        btnImprimirAsistencia.addEventListener('click', () => {
            const { jsPDF } = window.jspdf;
            const doc = new jsPDF();
            const activeTab = document.querySelector('#tabs-asistencia .tab-btn.active')?.getAttribute('data-tab');

            if (activeTab === 'tab-asistencia-resumen') {
                doc.setFontSize(18);
                doc.setTextColor(59, 130, 246);
                doc.text("SquatGym - Resumen de Asistencias", 15, 20);

                const resumen = window.resumenAsistenciasFiltradas || [];
                const head = [['Empleado', 'Asistencias', 'Inasistencias', 'Justificaciones', 'Total Horas Trab.']];
                const body = resumen.map(r => [
                    r.empleado,
                    r.asistencias.toString(),
                    r.inasistencias.toString(),
                    r.justificaciones.toString(),
                    `${r.horasTrabajadas} hs`
                ]);

                doc.setFontSize(10);
                doc.setTextColor(100, 100, 100);
                let subtitle = "Filtros aplicados: ";
                const nombre = document.getElementById('filter-resumen-nombre')?.value.trim();
                const desde = document.getElementById('filter-resumen-desde')?.value;
                const hasta = document.getElementById('filter-resumen-hasta')?.value;
                let filtersApplied = [];
                if (nombre) filtersApplied.push(`Empleado: ${nombre}`);
                if (desde) filtersApplied.push(`Desde: ${desde}`);
                if (hasta) filtersApplied.push(`Hasta: ${hasta}`);
                
                if (filtersApplied.length === 0) subtitle += "Todo el historial";
                else subtitle += filtersApplied.join(" | ");

                doc.text(subtitle, 15, 27);

                doc.autoTable({
                    startY: 32,
                    head: head,
                    body: body,
                    theme: 'striped',
                    headStyles: { fillColor: [59, 130, 246] }
                });
                doc.save("Resumen_Asistencias_SquatGym.pdf");
            } else {
                doc.setFontSize(18);
                doc.setTextColor(59, 130, 246); // Accent blue
                doc.text("SquatGym - Reporte de Asistencias", 15, 20);

                const asistencias = window.asistenciasFiltradas || [];
                
                const nombre = document.getElementById('filter-asistencia-nombre')?.value.toLowerCase().trim() || '';
                const turno = document.getElementById('filter-asistencia-turno')?.value || 'Todos los Turnos';
                const estado = document.getElementById('filter-asistencia-estado')?.value || 'Todos los Estados';
                
                const nombresUnicosLower = [...new Set(datosAsistencias.map(a => a.empleado.toLowerCase()))];
                const esEmpleadoExacto = nombre !== '' && nombresUnicosLower.includes(nombre);

                const showEmpleado = !esEmpleadoExacto;
                const showTurno = turno === 'Todos los Turnos' && !esEmpleadoExacto;
                const showIngreso = estado !== 'Ausente';
                const showEstado = estado === 'Todos los Estados';

                const head = [['Fecha']];
                if (showEmpleado) head[0].push('Empleado');
                if (showTurno) head[0].push('Turno');
                if (showIngreso) head[0].push('Ingreso Detectado');
                if (showEstado) head[0].push('Estado');

                const body = asistencias.map(a => {
                    const row = [a.fecha];
                    if (showEmpleado) row.push(a.empleado);
                    if (showTurno) row.push(obtenerTurno(a.ingreso));
                    if (showIngreso) row.push(a.estado === 'Ausente' ? '-------' : a.ingreso);
                    if (showEstado) row.push(a.estado);
                    return row;
                });

                doc.setFontSize(10);
                doc.setTextColor(100, 100, 100);
                let subtitle = "Filtros aplicados: ";
                let filtersApplied = [];
                if (nombre) filtersApplied.push(`Empleado: ${nombre}`);
                if (turno !== 'Todos los Turnos') filtersApplied.push(`Turno: ${turno}`);
                if (estado !== 'Todos los Estados') filtersApplied.push(`Estado: ${estado}`);
                const desde = document.getElementById('filter-asistencia-desde')?.value;
                const hasta = document.getElementById('filter-asistencia-hasta')?.value;
                if (desde) filtersApplied.push(`Desde: ${desde}`);
                if (hasta) filtersApplied.push(`Hasta: ${hasta}`);
                
                if (filtersApplied.length === 0) subtitle += "Ninguno";
                else subtitle += filtersApplied.join(" | ");

                doc.text(subtitle, 15, 27);

                doc.autoTable({
                    startY: 32,
                    head: head,
                    body: body,
                    theme: 'striped',
                    headStyles: { fillColor: [59, 130, 246] }
                });
                doc.save("Reporte_Asistencias_SquatGym.pdf");
            }
        });
    }

    // --- Banner Híbrido (Mensual/Anual) ---
    const tipoPeriodo = document.getElementById('selector-tipo-periodo');
    const inputMes = document.getElementById('input-periodo-mes');
    const inputAnio = document.getElementById('input-periodo-anio');
    const inputAnioSelect = document.getElementById('input-periodo-anio-select');
    const etiquetaBanner = document.getElementById('banner-periodo-etiqueta');
    const textoBanner = document.getElementById('banner-periodo-texto');

    if (tipoPeriodo && inputMes) {
        tipoPeriodo.addEventListener('change', (e) => {
            if (e.target.value === 'mensual') {
                inputMes.style.display = 'block';
                if (inputAnioSelect) inputAnioSelect.style.display = 'none';
                if (etiquetaBanner) etiquetaBanner.textContent = 'Análisis Mensual';
                actualizarTextoMensual();
            } else {
                inputMes.style.display = 'none';
                if (inputAnioSelect) inputAnioSelect.style.display = 'block';
                if (etiquetaBanner) etiquetaBanner.textContent = 'Análisis Anual';
                const anioVal = inputAnioSelect ? inputAnioSelect.value : (inputAnio ? inputAnio.value : '2026');
                if (textoBanner) textoBanner.textContent = `Año ${anioVal}`;
            }
        });
        inputMes.addEventListener('change', actualizarTextoMensual);
        if (inputAnioSelect) {
            inputAnioSelect.addEventListener('change', () => {
                if (tipoPeriodo.value === 'anual') {
                    if (textoBanner) textoBanner.textContent = `Año ${inputAnioSelect.value}`;
                }
            });
        }
        function actualizarTextoMensual() {
            if (!inputMes.value || !textoBanner) return;
            const [year, month] = inputMes.value.split('-');
            const meses = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
            textoBanner.textContent = `${meses[parseInt(month) - 1]} ${year}`;
        }
    }



}); // Fin DOMContentLoaded

// =====================================================================
// --- CRONOGRAMA DINÁMICO (8am - 10pm, líneas cada 30 min) ---
// =====================================================================
function initCronograma() {
    const container = document.getElementById('cronograma-grid');
    if (!container || container.dataset.initialized) return;
    container.dataset.initialized = 'true';

    const SLOT_H = 36; // px por media hora
    const HOUR_START = 8;
    const HOUR_END = 22; // exclusive — shows 08:00 to 22:00
    const DAYS = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
    const NUM_SLOTS = (HOUR_END - HOUR_START) * 2; // half-hour slots

    // Sample activity data: { day(0-4), startHalf(0-based half-hours from 8:00), durationHalves, name, teacher, cssClass, color, textColor }
    const actividades = [
        { day: 0, startHalf: 0, dur: 2, name: 'Zumba', teacher: 'Laura Silva', cssClass: 'class-zumba', color: 'rgba(236,72,153,0.15)', border: '#ec4899', textColor: '#be185d', icon: 'fa-person-running' },
        { day: 2, startHalf: 0, dur: 4, name: 'Yoga', teacher: 'Ana Ruiz', cssClass: '', color: 'rgba(16,185,129,0.15)', border: '#10b981', textColor: '#059669', icon: 'fa-child-reaching' },
        { day: 3, startHalf: 0, dur: 2, name: 'Zumba', teacher: 'Laura Silva', cssClass: 'class-zumba', color: 'rgba(236,72,153,0.15)', border: '#ec4899', textColor: '#be185d', icon: 'fa-person-running' },
        { day: 0, startHalf: 4, dur: 4, name: 'Yoga', teacher: 'Juan Ruiz', cssClass: '', color: 'rgba(16,185,129,0.15)', border: '#10b981', textColor: '#059669', icon: 'fa-child-reaching' },
        { day: 1, startHalf: 4, dur: 4, name: 'Pilates', teacher: 'Juan Costa', cssClass: '', color: 'rgba(168,85,247,0.15)', border: '#c084fc', textColor: '#9333ea', icon: 'fa-child-reaching' },
        { day: 2, startHalf: 8, dur: 3, name: 'Crossfit', teacher: 'Martín Díaz', cssClass: 'class-crossfit', color: 'rgba(245,158,11,0.15)', border: '#f59e0b', textColor: '#b45309', icon: 'fa-fire' },
        { day: 3, startHalf: 6, dur: 4, name: 'Pilates', teacher: 'Juan Costa', cssClass: '', color: 'rgba(168,85,247,0.15)', border: '#c084fc', textColor: '#9333ea', icon: 'fa-child-reaching' },
        { day: 1, startHalf: 16, dur: 4, name: 'Zumba', teacher: 'Laura Silva', cssClass: 'class-zumba', color: 'rgba(236,72,153,0.15)', border: '#ec4899', textColor: '#be185d', icon: 'fa-person-running' },
        { day: 2, startHalf: 16, dur: 4, name: 'Yoga', teacher: 'Ana Ruiz', cssClass: '', color: 'rgba(16,185,129,0.15)', border: '#10b981', textColor: '#059669', icon: 'fa-child-reaching' },
        { day: 3, startHalf: 16, dur: 6, name: 'Crossfit', teacher: 'Martín Díaz', cssClass: 'class-crossfit', color: 'rgba(245,158,11,0.15)', border: '#f59e0b', textColor: '#b45309', icon: 'fa-fire' },
        { day: 4, startHalf: 18, dur: 4, name: 'Pilates', teacher: 'Carla Ruiz', cssClass: '', color: 'rgba(168,85,247,0.15)', border: '#c084fc', textColor: '#9333ea', icon: 'fa-child-reaching' },
        { day: 0, startHalf: 24, dur: 4, name: 'Crossfit', teacher: 'Roberto Alves', cssClass: 'class-crossfit', color: 'rgba(245,158,11,0.15)', border: '#f59e0b', textColor: '#b45309', icon: 'fa-fire' },
        { day: 5, startHalf: 10, dur: 6, name: 'Funcional', teacher: 'Valentina Ríos', cssClass: 'class-crossfit', color: 'rgba(14,165,233,0.15)', border: '#0ea5e9', textColor: '#0369a1', icon: 'fa-heart-pulse' },
    ];

    const totalH = NUM_SLOTS * SLOT_H;
    const timeColW = 72;
    const dayColW = Math.max(150, Math.floor((window.innerWidth - 180) / DAYS.length));

    const grid = document.createElement('div');
    grid.style.cssText = `position: relative; min-width: ${timeColW + DAYS.length * dayColW}px;`;

    // Header row (sticky)
    const header = document.createElement('div');
    header.style.cssText = `display: flex; position: sticky; top: 0; z-index: 20; background: var(--bg-panel); border-bottom: 2px solid var(--border);`;
    const cornerCell = document.createElement('div');
    cornerCell.style.cssText = `width: ${timeColW}px; flex-shrink: 0; border-right: 1px solid var(--border);`;
    header.appendChild(cornerCell);
    DAYS.forEach(day => {
        const d = document.createElement('div');
        d.style.cssText = `width: ${dayColW}px; flex-shrink: 0; text-align: center; padding: 12px 8px; font-weight: 700; font-size: 13px; color: var(--text-primary); border-right: 1px solid var(--border-light);`;
        d.textContent = day;
        header.appendChild(d);
    });
    grid.appendChild(header);

    // Body: time column + day columns with absolute positioned events
    const body = document.createElement('div');
    body.style.cssText = `display: flex; position: relative;`;

    // Time column
    const timeCol = document.createElement('div');
    timeCol.style.cssText = `width: ${timeColW}px; flex-shrink: 0; border-right: 1px solid var(--border); position: relative; height: ${totalH}px;`;

    for (let s = 0; s < NUM_SLOTS; s++) {
        const totalMins = s * 30;
        const h = HOUR_START + Math.floor(totalMins / 60);
        const m = totalMins % 60;
        const isHour = m === 0;
        const label = document.createElement('div');
        label.style.cssText = `position: absolute; top: ${s * SLOT_H}px; width: 100%; height: ${SLOT_H}px; display: flex; align-items: flex-start; justify-content: center; padding-top: 4px;`;
        if (isHour) {
            label.innerHTML = `<span style="font-size: 11px; font-weight: 700; color: var(--text-secondary);">${String(h).padStart(2, '0')}:00</span>`;
        }
        timeCol.appendChild(label);
    }
    body.appendChild(timeCol);

    // Day columns
    for (let d = 0; d < DAYS.length; d++) {
        const dayCol = document.createElement('div');
        dayCol.style.cssText = `width: ${dayColW}px; flex-shrink: 0; position: relative; height: ${totalH}px; border-right: 1px solid var(--border-light);`;

        // Draw slot lines
        for (let s = 0; s < NUM_SLOTS; s++) {
            const line = document.createElement('div');
            const isHour = s % 2 === 0;
            line.style.cssText = `position: absolute; top: ${s * SLOT_H}px; left: 0; right: 0; height: ${SLOT_H}px; border-top: ${isHour ? '1px solid var(--border)' : '1px dashed rgba(0,0,0,0.08)'};`;
            dayCol.appendChild(line);
        }

        // Draw activities for this day
        actividades.filter(a => a.day === d).forEach(a => {
            const top = a.startHalf * SLOT_H;
            const height = a.dur * SLOT_H;
            const card = document.createElement('div');
            card.style.cssText = `position: absolute; top: ${top + 2}px; left: 4px; right: 4px; height: ${height - 4}px; background: ${a.color}; border-left: 3px solid ${a.border}; border-radius: 6px; padding: 6px 24px 6px 8px; overflow: hidden; cursor: default;`;
            card.innerHTML = `
                <button class="delete-class-btn" title="Quitar actividad" style="top:4px; right:4px; left:auto;"><i class="fa-solid fa-xmark"></i></button>
                <div style="font-size: 12px; font-weight: 700; color: ${a.textColor}; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;"><i class="fa-solid ${a.icon}"></i> ${a.name}</div>
                ${height > 40 ? `<div style="font-size: 11px; color: var(--text-secondary); margin-top: 2px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;"><i class="fa-solid fa-user"></i> ${a.teacher}</div>` : ''}
                ${height > 64 ? `<div style="font-size: 10px; color: var(--text-secondary); margin-top: 4px;">${String(HOUR_START + Math.floor(a.startHalf / 2)).padStart(2, '0')}:${a.startHalf % 2 === 0 ? '00' : '30'} – ${String(HOUR_START + Math.floor((a.startHalf + a.dur) / 2)).padStart(2, '0')}:${(a.startHalf + a.dur) % 2 === 0 ? '00' : '30'}</div>` : ''}
            `;
            // Delete button
            const delBtn = card.querySelector('.delete-class-btn');
            if (delBtn) {
                delBtn.addEventListener('click', function (e) {
                    e.stopPropagation();
                    window.actividadAEliminar = card; // Guardamos la tarjeta globalmente
                    document.getElementById('check-notificar-suspension').checked = false;
                    document.getElementById('modal-confirmar-eliminar-actividad').style.display = 'flex';
                });
            }
            dayCol.appendChild(card);
        });

        body.appendChild(dayCol);
    }

    grid.appendChild(body);
    container.appendChild(grid);
}

// --- Historial de Asistencias ---
// --- Historial de Asistencias (Con más datos) ---
const datosAsistencias = [];
const empleadosParaAsistencia = datosLegajos.map(legajo => ({
    nombre: legajo.nombre,
    rol: legajo.rol,
    baseHoras: Math.floor(Math.random() * 3) + 5 // Genera un random entre 5 y 7 horas
}));

for(let i=0; i<30; i++) {
    const d = new Date(2026, 5, 16 - i);
    if(d.getDay() === 0) continue; // Saltar domingos
    
    const fechaStr = d.toISOString().split('T')[0];
    
    empleadosParaAsistencia.forEach((emp, index) => {
        let rand = ((i + 1) * (index + 1) * 7) % 100;
        let estado = 'Presente';
        let ingreso = '08:00 AM';
        
        if (rand > 90) {
            estado = 'Ausente';
            ingreso = '--:--';
        } else if (rand > 80) {
            estado = 'Justificado';
            ingreso = '--:--';
        } else if (rand > 65) {
            estado = 'Tarde';
            ingreso = '08:30 AM';
        } else {
            let minutos = rand % 15;
            ingreso = `07:${50 + minutos} AM`;
        }
        
        datosAsistencias.push({
            fecha: fechaStr,
            empleado: emp.nombre,
            ingreso: ingreso,
            estado: estado,
            horas: emp.baseHoras
        });
    });
}

function obtenerTurno(hora) {
    if (hora === '--:--') return 'N/A';
    const h = parseInt(hora.split(':')[0]);
    const modifier = hora.split(' ')[1];
    let hour24 = h;
    if (modifier === 'PM' && h !== 12) hour24 += 12;
    if (modifier === 'AM' && h === 12) hour24 = 0;

    if (hour24 >= 6 && hour24 < 12) return 'Mañana';
    if (hour24 >= 12 && hour24 < 18) return 'Tarde';
    return 'Noche';
}

const ASISTENCIAS_POR_PAGINA = 6;
let paginaActualAsistencias = 1;

function renderAsistencias(pagina) {
    if (pagina !== undefined) paginaActualAsistencias = pagina;

    const nombre = document.getElementById('filter-asistencia-nombre')?.value.toLowerCase() || '';
    const desde = document.getElementById('filter-asistencia-desde')?.value || '';
    const hasta = document.getElementById('filter-asistencia-hasta')?.value || '';
    const turno = document.getElementById('filter-asistencia-turno')?.value || 'Todos los Turnos';
    const estado = document.getElementById('filter-asistencia-estado')?.value || 'Todos los Estados';

    const tbody = document.getElementById('body-asistencias');
    if (!tbody) return;

    const filtrados = datosAsistencias.filter(a => {
        let fechaOk = true;

        // Aplicamos los filtros de fecha Desde/Hasta
        if (desde) {
            const dateA = new Date(a.fecha + 'T00:00:00');
            const dateDesde = new Date(desde + 'T00:00:00');
            fechaOk = fechaOk && (dateA >= dateDesde);
        }
        if (hasta) {
            const dateA = new Date(a.fecha + 'T00:00:00');
            const dateHasta = new Date(hasta + 'T00:00:00');
            fechaOk = fechaOk && (dateA <= dateHasta);
        }

        const turnoActual = obtenerTurno(a.ingreso);
        const turnoOk = turno === 'Todos los Turnos' || turnoActual === turno;
        const estadoOk = estado === 'Todos los Estados' || a.estado === estado;

        return a.empleado.toLowerCase().includes(nombre) && fechaOk && turnoOk && estadoOk;
    });

    window.asistenciasFiltradas = filtrados;

    const totalPaginas = Math.ceil(filtrados.length / ASISTENCIAS_POR_PAGINA);
    if (paginaActualAsistencias > totalPaginas) paginaActualAsistencias = Math.max(1, totalPaginas);
    const inicio = (paginaActualAsistencias - 1) * ASISTENCIAS_POR_PAGINA;
    const pagina_data = filtrados.slice(inicio, inicio + ASISTENCIAS_POR_PAGINA);

    const headEstado = document.getElementById('col-estado-asistencia');
    if (headEstado) headEstado.style.display = estado !== 'Todos los Estados' ? 'none' : '';

    const headIngreso = document.getElementById('col-ingreso-asistencia');
    if (headIngreso) headIngreso.style.display = estado === 'Ausente' ? 'none' : '';

    const nombresUnicosLower = [...new Set(datosAsistencias.map(a => a.empleado.toLowerCase()))];
    const esEmpleadoExacto = nombre !== '' && nombresUnicosLower.includes(nombre);

    const headEmpleado = document.getElementById('col-empleado-asistencia');
    if (headEmpleado) headEmpleado.style.display = esEmpleadoExacto ? 'none' : '';

    const headTurno = document.getElementById('col-turno-asistencia');
    if (headTurno) headTurno.style.display = (turno !== 'Todos los Turnos' || esEmpleadoExacto) ? 'none' : '';

    tbody.innerHTML = '';
    if (pagina_data.length === 0) {
        tbody.innerHTML = `<tr><td colspan="5" style="text-align:center; padding: 20px; color: var(--text-secondary);">No hay registros para esta búsqueda.</td></tr>`;
    } else {
        pagina_data.forEach((a, idx) => {
            const turnoActual = obtenerTurno(a.ingreso);
            const tr = document.createElement('tr');
            tr.className = 'animate-row';
            tr.style.animationDelay = `${idx * 40}ms`;

            const tiempoIngreso = a.estado === 'Ausente' ? '-------' : a.ingreso;

            tr.innerHTML = `
                    <td>${a.fecha}</td>
                    <td style="display:${esEmpleadoExacto ? 'none' : ''}; color: var(--primary); font-weight: 600;">${a.empleado}</td>
                    <td style="display:${(turno !== 'Todos los Turnos' || esEmpleadoExacto) ? 'none' : ''}">${turnoActual}</td>
                    <td style="display:${estado === 'Ausente' ? 'none' : ''}">${tiempoIngreso}</td>
                    <td style="display:${estado !== 'Todos los Estados' ? 'none' : ''}"><span class="status-badge ${a.estado === 'Ausente' ? 'status-absent' : a.estado === 'Tarde' ? 'status-late' : 'status-present'}">${a.estado}</span></td>
                `;
            tbody.appendChild(tr);
        });
    }
    renderPaginacionAsistencias(totalPaginas, filtrados.length);
}

function renderNumerosPaginacion(contenedor, totalPaginas, paginaActual, renderCallback) {
    let startPage = Math.max(1, paginaActual - 2);
    let endPage = Math.min(totalPaginas, paginaActual + 2);

    if (paginaActual <= 3) {
        endPage = Math.min(totalPaginas, 5);
    }
    if (paginaActual >= totalPaginas - 2) {
        startPage = Math.max(1, totalPaginas - 4);
    }

    // Create a sub-container for the numbers to prevent layout shifting
    const subContenedor = document.createElement('div');
    subContenedor.setAttribute('style', 'display: inline-flex; justify-content: center; gap: 6px; width: 380px; align-items: center;');
    contenedor.appendChild(subContenedor);

    const createBtn = (i) => {
        const btn = document.createElement('button');
        btn.textContent = i;
        const isActive = i === paginaActual;
        btn.setAttribute('style', `padding: 7px 13px; border-radius: 6px; border: 1px solid ${isActive ? 'var(--primary)' : 'var(--border)'}; background: ${isActive ? 'var(--primary)' : 'var(--bg-panel)'}; color: ${isActive ? 'white' : 'var(--text-primary)'}; cursor: pointer; font-family: inherit; font-size: 13px; font-weight: 600; transition: all 0.2s;`);
        btn.onclick = () => renderCallback(i);
        subContenedor.appendChild(btn);
    };

    const createEllipsis = () => {
        const span = document.createElement('span');
        span.textContent = '...';
        span.setAttribute('style', `padding: 7px 10px; color: var(--text-secondary); font-size: 13px; font-weight: 600; align-self: center;`);
        subContenedor.appendChild(span);
    };

    if (startPage > 1) {
        createBtn(1);
        if (startPage > 2) createEllipsis();
    }

    for (let i = startPage; i <= endPage; i++) {
        createBtn(i);
    }

    if (endPage < totalPaginas) {
        if (endPage < totalPaginas - 1) createEllipsis();
        createBtn(totalPaginas);
    }
}

function renderPaginacionAsistencias(totalPaginas, totalRegistros) {
    let contenedor = document.getElementById('pagination-asistencias');
    if (!contenedor) return;
    contenedor.innerHTML = '';
    if (totalPaginas <= 1) return;

    // < Anterior
    const btnPrev = document.createElement('button');
    btnPrev.innerHTML = '&lsaquo;';
    btnPrev.setAttribute('style', `padding: 7px 11px; border-radius: 6px; border: 1px solid var(--border); background: var(--bg-panel); color: var(--text-secondary); cursor: pointer; font-size: 15px;`);
    btnPrev.disabled = paginaActualAsistencias === 1;
    btnPrev.onclick = () => renderAsistencias(paginaActualAsistencias - 1);
    contenedor.appendChild(btnPrev);

    renderNumerosPaginacion(contenedor, totalPaginas, paginaActualAsistencias, renderAsistencias);

    // > Siguiente
    const btnNext = document.createElement('button');
    btnNext.innerHTML = '&rsaquo;';
    btnNext.setAttribute('style', `padding: 7px 11px; border-radius: 6px; border: 1px solid var(--border); background: var(--bg-panel); color: var(--text-secondary); cursor: pointer; font-size: 15px;`);
    btnNext.disabled = paginaActualAsistencias === totalPaginas;
    btnNext.onclick = () => renderAsistencias(paginaActualAsistencias + 1);
    contenedor.appendChild(btnNext);
}

// =====================================================================
// Resumen Consolidado de Asistencias
let paginaActualResumenAsistencias = 1;

function renderResumenAsistencias(pagina) {
    if (pagina !== undefined) paginaActualResumenAsistencias = pagina;

    const nombre = document.getElementById('filter-resumen-nombre')?.value.toLowerCase().trim() || '';
    const desde = document.getElementById('filter-resumen-desde')?.value || '';
    const hasta = document.getElementById('filter-resumen-hasta')?.value || '';

    let filtrados = datosAsistencias.filter(a => {
        let fechaOk = true;
        if (desde) {
            const dateA = new Date(a.fecha + 'T00:00:00');
            const dateDesde = new Date(desde + 'T00:00:00');
            fechaOk = fechaOk && (dateA >= dateDesde);
        }
        if (hasta) {
            const dateA = new Date(a.fecha + 'T00:00:00');
            const dateHasta = new Date(hasta + 'T00:00:00');
            fechaOk = fechaOk && (dateA <= dateHasta);
        }
        return a.empleado.toLowerCase().includes(nombre) && fechaOk;
    });

    const empleadosInfo = {};
    filtrados.forEach(a => {
        if (!empleadosInfo[a.empleado]) {
            empleadosInfo[a.empleado] = {
                asistencias: 0,
                inasistencias: 0,
                justificaciones: 0,
                horasTrabajadas: 0
            };
        }
        if (a.estado === 'Presente' || a.estado === 'Tarde') {
            empleadosInfo[a.empleado].asistencias += 1;
            empleadosInfo[a.empleado].horasTrabajadas += a.horas || 6;
        } else if (a.estado === 'Ausente') {
            empleadosInfo[a.empleado].inasistencias += 1;
        } else if (a.estado === 'Justificado') {
            empleadosInfo[a.empleado].justificaciones += 1;
        }
    });

    const resumenData = Object.keys(empleadosInfo).map(emp => ({
        empleado: emp,
        ...empleadosInfo[emp]
    }));

    window.resumenAsistenciasFiltradas = resumenData;

    const totalPaginas = Math.ceil(resumenData.length / ASISTENCIAS_POR_PAGINA);
    if (paginaActualResumenAsistencias > totalPaginas) paginaActualResumenAsistencias = Math.max(1, totalPaginas);
    const inicio = (paginaActualResumenAsistencias - 1) * ASISTENCIAS_POR_PAGINA;
    const pagina_data = resumenData.slice(inicio, inicio + ASISTENCIAS_POR_PAGINA);

    const tbody = document.getElementById('body-resumen-asistencias');
    if (!tbody) return;

    tbody.innerHTML = '';
    if (pagina_data.length === 0) {
        tbody.innerHTML = `<tr><td colspan="5" style="text-align:center; padding: 20px; color: var(--text-secondary);">No hay registros para este periodo.</td></tr>`;
    } else {
        pagina_data.forEach(r => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td style="color: var(--primary); font-weight: 600;">${r.empleado}</td>
                <td><span class="status-badge status-present" style="font-size:0.8rem">${r.asistencias}</span></td>
                <td><span class="status-badge status-absent" style="font-size:0.8rem">${r.inasistencias}</span></td>
                <td><span class="status-badge status-late" style="font-size:0.8rem; background: rgba(245, 158, 11, 0.15); color: #b45309;">${r.justificaciones}</span></td>
                <td style="font-weight: 600;">${r.horasTrabajadas} hs</td>
            `;
            tbody.appendChild(tr);
        });
    }

    renderPaginacionResumen(totalPaginas);
}

function renderPaginacionResumen(totalPaginas) {
    let contenedor = document.getElementById('pagination-resumen');
    if (!contenedor) return;
    contenedor.innerHTML = '';
    if (totalPaginas <= 1) return;

    // < Anterior
    const btnPrev = document.createElement('button');
    btnPrev.innerHTML = '&lsaquo;';
    btnPrev.setAttribute('style', `padding: 7px 11px; border-radius: 6px; border: 1px solid var(--border); background: var(--bg-panel); color: var(--text-secondary); cursor: pointer; font-size: 15px;`);
    btnPrev.disabled = paginaActualResumenAsistencias === 1;
    btnPrev.onclick = () => renderResumenAsistencias(paginaActualResumenAsistencias - 1);
    contenedor.appendChild(btnPrev);

    renderNumerosPaginacion(contenedor, totalPaginas, paginaActualResumenAsistencias, renderResumenAsistencias);

    // > Siguiente
    const btnNext = document.createElement('button');
    btnNext.innerHTML = '&rsaquo;';
    btnNext.setAttribute('style', `padding: 7px 11px; border-radius: 6px; border: 1px solid var(--border); background: var(--bg-panel); color: var(--text-secondary); cursor: pointer; font-size: 15px;`);
    btnNext.disabled = paginaActualResumenAsistencias === totalPaginas;
    btnNext.onclick = () => renderResumenAsistencias(paginaActualResumenAsistencias + 1);
    contenedor.appendChild(btnNext);
}

// =====================================================================
const datosPagos = [
    { fecha: '2026-05-14', concepto: 'AguaVida S.A.', categoria: 'Proveedores', metodo: 'Transferencia', monto: 28000 },
    { fecha: '2026-05-12', concepto: 'SECHEEP (Luz) - Sede Norte', categoria: 'Servicio Fijo', metodo: 'Débito', monto: 162000 },
    { fecha: '2026-05-10', concepto: 'Internet Fibra Óptica', categoria: 'Servicio Fijo', metodo: 'Débito', monto: 18500 },
    { fecha: '2026-05-09', concepto: 'ProteinMax Distribuidora', categoria: 'Proveedores', metodo: 'Transferencia', monto: 320000 },
    { fecha: '2026-05-07', concepto: 'Gaspar Plomería', categoria: 'Técnicos', metodo: 'Efectivo', monto: 55000 },
    { fecha: '2026-05-05', concepto: 'NutriSuplementos S.A.', categoria: 'Proveedores', metodo: 'Transferencia', monto: 450000 },
    { fecha: '2026-05-04', concepto: 'Limpieza Profesional Hnos.', categoria: 'Técnicos', metodo: 'Efectivo', monto: 72000 },
    { fecha: '2026-05-03', concepto: 'Seguro ART Personal', categoria: 'Servicio Fijo', metodo: 'Transferencia', monto: 145000 },
    { fecha: '2026-05-02', concepto: 'Inmobiliaria Centro', categoria: 'Servicio Fijo', metodo: 'Transferencia', monto: 600000 },
    { fecha: '2026-05-01', concepto: 'SECHEEP (Luz) - Sede Centro', categoria: 'Servicio Fijo', metodo: 'Débito', monto: 185000 },
    { fecha: '2026-04-29', concepto: 'Equipamiento Fitness SRL', categoria: 'Proveedores', metodo: 'Transferencia', monto: 210000 },
    { fecha: '2026-04-28', concepto: 'Carlos Mantenimiento', categoria: 'Técnicos', metodo: 'Efectivo', monto: 45000 },
    { fecha: '2026-04-25', concepto: 'Inmobiliaria Norte', categoria: 'Servicio Fijo', metodo: 'Transferencia', monto: 480000 },
    { fecha: '2026-04-22', concepto: 'Muzak Audio Sistemas', categoria: 'Técnicos', metodo: 'Transferencia', monto: 38000 },
    { fecha: '2026-04-20', concepto: 'SuplementosPro S.A.', categoria: 'Proveedores', metodo: 'Transferencia', monto: 195000 },
    { fecha: '2026-04-18', concepto: 'Gas Natural BAN', categoria: 'Servicio Fijo', metodo: 'Débito', monto: 42000 },
    { fecha: '2026-04-15', concepto: 'Papelera Central', categoria: 'Proveedores', metodo: 'Efectivo', monto: 12000 },
    { fecha: '2026-04-12', concepto: 'Seguridad Integral SA', categoria: 'Servicio Fijo', metodo: 'Transferencia', monto: 98000 },
    { fecha: '2026-04-10', concepto: 'Reparaciones TecnoFit', categoria: 'Técnicos', metodo: 'Efectivo', monto: 67000 },
    { fecha: '2026-04-05', concepto: 'Bebidas y Snacks Dist.', categoria: 'Proveedores', metodo: 'Efectivo', monto: 34000 },
    { fecha: '2026-03-31', concepto: 'SECHEEP (Luz) - Ambas', categoria: 'Servicio Fijo', metodo: 'Débito', monto: 310000 },
    { fecha: '2026-03-28', concepto: 'NutriSuplementos S.A.', categoria: 'Proveedores', metodo: 'Transferencia', monto: 430000 },
    { fecha: '2026-03-20', concepto: 'Inmobiliaria Centro', categoria: 'Servicio Fijo', metodo: 'Transferencia', monto: 600000 },
    { fecha: '2026-03-15', concepto: 'Servicio Técnico Clima', categoria: 'Técnicos', metodo: 'Efectivo', monto: 89000 },
    { fecha: '2026-03-10', concepto: 'ProteinMax Distribuidora', categoria: 'Proveedores', metodo: 'Transferencia', monto: 280000 },
    { fecha: '2026-03-08', concepto: 'FitMarket Mayorista', categoria: 'Proveedores', metodo: 'Transferencia', monto: 365000 },
    { fecha: '2026-03-05', concepto: 'ElectroGym Reparaciones', categoria: 'Técnicos', metodo: 'Transferencia', monto: 76000 },
    { fecha: '2026-02-28', concepto: 'VitalGym Imports', categoria: 'Proveedores', metodo: 'Transferencia', monto: 510000 },
    { fecha: '2026-02-20', concepto: 'AguaVida S.A.', categoria: 'Proveedores', metodo: 'Débito', monto: 22000 },
    { fecha: '2026-02-10', concepto: 'Limpieza Profesional Hnos.', categoria: 'Técnicos', metodo: 'Efectivo', monto: 65000 },
    { fecha: '2026-01-25', concepto: 'Urban Security', categoria: 'Servicio Fijo', metodo: 'Transferencia', monto: 120000 },
];



function renderLegajos() {
    const searchEl = document.getElementById('filter-legajo-search');
    const estadoEl = document.getElementById('filter-legajo-estado');
    if (!searchEl) return;
    const search = searchEl.value.toLowerCase();
    const estado = estadoEl ? estadoEl.value : 'Todos';

    const filtrados = datosLegajos.filter(e => {
        const matchSearch = e.nombre.toLowerCase().includes(search) || e.dni.includes(search);
        const matchEstado = estado === 'Todos' ? true : e.estado === estado;
        return matchSearch && matchEstado;
    });

    // Ocultar/Mostrar columna Estado
    const headerEstado = document.getElementById('col-estado-header');
    if (headerEstado) headerEstado.style.display = estado !== 'Todos' ? 'none' : '';

    const tbody = document.getElementById('body-legajos');
    if (!tbody) return;
    tbody.innerHTML = '';

    const rolClass = { 'Profesor': 'role-profesor', 'Secretaria': 'role-secretaria', 'Encargado': 'role-encargado' };
    const estadoClass = { 'Activo': 'status-active', 'De Licencia': 'status-late' };

    if (filtrados.length === 0) {
        tbody.innerHTML = `<tr><td colspan="${estado !== 'Todos' ? 4 : 5}" style="text-align:center; color: var(--text-secondary); padding: 30px;">No se encontraron empleados.</td></tr>`;
        return;
    }

    filtrados.forEach(e => {
        const tr = document.createElement('tr');
        tr.style.cursor = 'pointer'; // Indicador visual
        // Al hacer click en cualquier parte que no sean los botones de acción, abre el detalle
        tr.innerHTML = `
            <td onclick="abrirDetalleEmpleado('${e.dni}')"><strong>${e.dni}</strong></td>
            <td onclick="abrirDetalleEmpleado('${e.dni}')">${e.nombre}</td>
            <td onclick="abrirDetalleEmpleado('${e.dni}')">${e.email}<br><small>${e.tel}</small></td>
            <td onclick="abrirDetalleEmpleado('${e.dni}')"><span class="role-badge ${rolClass[e.rol] || ''}">${e.rol}</span></td>
            <td class="col-estado-cell" style="display: ${estado !== 'Todos' ? 'none' : ''}" onclick="abrirDetalleEmpleado('${e.dni}')"><span class="status-badge ${estadoClass[e.estado] || ''}">${e.estado}</span></td>
        `;
        tbody.appendChild(tr);
    });
}


const datosEntidades = [
    { nombre: 'NutriSuplementos S.A.', tipo: 'Proveedor', contacto: 'ventas@proveedor-ejemplo.com', tel: '3624-111111', cat: 'Proveedores' },
    { nombre: 'Carlos Mantenimiento', tipo: 'Técnico', contacto: 'carlos.m@gym.com', tel: '3624-222222', cat: 'Técnicos' },
    { nombre: 'Inmobiliaria Centro', tipo: 'Servicio Fijo', contacto: 'info@inmo.com', tel: '3624-333333', cat: 'Servicio Fijo' }
];

const PAGOS_POR_PAGINA = 8;
let paginaActualPagos = 1;

function renderPagos(pagina) {
    const searchEl = document.getElementById('filter-pago-search');
    if (!searchEl) return;

    if (pagina !== undefined) paginaActualPagos = pagina;

    const search = searchEl.value.toLowerCase();
    const fechaDesde = document.getElementById('filter-pago-fecha-desde').value;
    const fechaHasta = document.getElementById('filter-pago-fecha-hasta').value;
    const cat = document.getElementById('filter-pago-categoria').value;

    const filtrados = datosPagos.filter(p => {
        const matchSearch = p.concepto.toLowerCase().includes(search);
        const matchCat = cat === 'Todos' ? true : p.categoria === cat;
        let matchFecha = true;
        if (fechaDesde) matchFecha = matchFecha && p.fecha >= fechaDesde;
        if (fechaHasta) matchFecha = matchFecha && p.fecha <= fechaHasta;
        return matchSearch && matchCat && matchFecha;
    });

    window.ultimoFiltradoPagos = filtrados;
    window.ultimoFiltroFechaDesde = fechaDesde;
    window.ultimoFiltroFechaHasta = fechaHasta;
    window.ultimoFiltroCategoria = cat;

    const totalPaginas = Math.ceil(filtrados.length / PAGOS_POR_PAGINA);
    if (paginaActualPagos > totalPaginas) paginaActualPagos = Math.max(1, totalPaginas);
    const inicio = (paginaActualPagos - 1) * PAGOS_POR_PAGINA;
    const pagina_data = filtrados.slice(inicio, inicio + PAGOS_POR_PAGINA);

    const tbody = document.getElementById('body-pagos');
    if (!tbody) return;
    tbody.innerHTML = '';
    const colHeads = document.querySelectorAll('.col-categoria');
    colHeads.forEach(h => h.style.display = cat !== 'Todos' ? 'none' : '');

    pagina_data.forEach((p, idx) => {
        const tr = document.createElement('tr');
        tr.className = 'animate-row';
        tr.style.animationDelay = `${idx * 40}ms`;
        tr.innerHTML = `
            <td>${p.fecha}</td>
            <td>${p.concepto}</td>
            <td class="col-categoria" style="display:${cat !== 'Todos' ? 'none' : ''}"><span class="role-badge role-encargado" style="background: rgba(100,116,139,0.1); color: var(--text-secondary); border: none;">${p.categoria}</span></td>
            <td>${p.metodo}</td>
            <td><strong>$ ${p.monto.toLocaleString()}</strong></td>
        `;
        tbody.appendChild(tr);
    });

    // Render pagination
    renderPaginacionPagos(totalPaginas, filtrados.length);
}

function renderPaginacionPagos(totalPaginas, totalRegistros) {
    let contenedor = document.getElementById('pagination-pagos');
    if (!contenedor) {
        const tablaContainer = document.querySelector('#tab-historial .table-responsive');
        if (!tablaContainer) return;
        contenedor = document.createElement('div');
        contenedor.id = 'pagination-pagos';
        contenedor.style.cssText = 'margin-top: 20px; display: flex; justify-content: center; align-items: center; gap: 6px; flex-wrap: wrap;';
        tablaContainer.parentElement.appendChild(contenedor);
    }
    contenedor.innerHTML = '';
    if (totalPaginas <= 1) return;

    const btnStyle = (activo) => `style="padding: 7px 13px; border-radius: 6px; border: 1px solid ${activo ? 'var(--primary)' : 'var(--border)'}; background: ${activo ? 'var(--primary)' : 'var(--bg-panel)'}; color: ${activo ? 'white' : 'var(--text-primary)'}; cursor: pointer; font-family: inherit; font-size: 13px; font-weight: 600; transition: all 0.2s;"`;

    // << Primera
    const btnFirst = document.createElement('button');
    btnFirst.innerHTML = '&laquo;';
    btnFirst.setAttribute('style', `padding: 7px 11px; border-radius: 6px; border: 1px solid var(--border); background: var(--bg-panel); color: var(--text-secondary); cursor: pointer; font-size: 13px;`);
    btnFirst.disabled = paginaActualPagos === 1;
    btnFirst.onclick = () => renderPagos(1);
    contenedor.appendChild(btnFirst);

    // < Anterior
    const btnPrev = document.createElement('button');
    btnPrev.innerHTML = '&lsaquo;';
    btnPrev.setAttribute('style', `padding: 7px 11px; border-radius: 6px; border: 1px solid var(--border); background: var(--bg-panel); color: var(--text-secondary); cursor: pointer; font-size: 15px;`);
    btnPrev.disabled = paginaActualPagos === 1;
    btnPrev.onclick = () => renderPagos(paginaActualPagos - 1);
    contenedor.appendChild(btnPrev);

    renderNumerosPaginacion(contenedor, totalPaginas, paginaActualPagos, renderPagos);

    // > Siguiente
    const btnNext = document.createElement('button');
    btnNext.innerHTML = '&rsaquo;';
    btnNext.setAttribute('style', `padding: 7px 11px; border-radius: 6px; border: 1px solid var(--border); background: var(--bg-panel); color: var(--text-secondary); cursor: pointer; font-size: 15px;`);
    btnNext.disabled = paginaActualPagos === totalPaginas;
    btnNext.onclick = () => renderPagos(paginaActualPagos + 1);
    contenedor.appendChild(btnNext);

    // >> Última
    const btnLast = document.createElement('button');
    btnLast.innerHTML = '&raquo;';
    btnLast.setAttribute('style', `padding: 7px 11px; border-radius: 6px; border: 1px solid var(--border); background: var(--bg-panel); color: var(--text-secondary); cursor: pointer; font-size: 13px;`);
    btnLast.disabled = paginaActualPagos === totalPaginas;
    btnLast.onclick = () => renderPagos(totalPaginas);
    contenedor.appendChild(btnLast);

    // Info
    const info = document.createElement('span');
    info.style.cssText = 'font-size: 12px; color: var(--text-secondary); margin-left: 8px;';
    info.textContent = `${totalRegistros} registros`;
    contenedor.appendChild(info);
}


function renderEntidades(page) {
    const searchEl = document.getElementById('filter-entidad-search');
    if (!searchEl) return;
    const search = searchEl.value.toLowerCase();
    const tipo = document.getElementById('filter-entidad-tipo').value;

    const filtrados = datosEntidades.filter(e => {
        const matchSearch = e.nombre.toLowerCase().includes(search);
        const matchTipo = tipo === 'Todos' ? true : e.tipo === tipo;
        return matchSearch && matchTipo;
    });

    const colHeads = document.querySelectorAll('.col-entidad-tipo');
    colHeads.forEach(h => h.style.display = tipo !== 'Todos' ? 'none' : '');

    const tbody = document.getElementById('body-entidades');
    if (!tbody) return;
    tbody.innerHTML = '';
    filtrados.slice(0, 4).forEach(e => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>
                <div style="font-weight:600;">${e.nombre}</div>
            </td>
            <td class="col-entidad-tipo" style="display:${tipo !== 'Todos' ? 'none' : ''}">${e.tipo}</td>
            <td>${e.contacto}<br><small>${e.tel}</small></td>
            <td>
                <button class="btn btn-primary" style="padding:6px 10px; font-size:12px;" onclick="prepararPago('${e.nombre}', '${e.cat}')">
                    <i class="fa-solid fa-plus"></i> Nuevo Pago
                </button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

function prepararPago(nombre, categoria) {
    if (window.regresarPagoFormulario) window.regresarPagoFormulario();
    document.getElementById('modal-pago-entidad').value = nombre;
    document.getElementById('modal-pago-categoria').value = categoria;
    document.getElementById('modal-pago-monto').value = '';
    document.getElementById('modal-nuevo-pago').style.display = 'flex';
}

function guardarNuevoPago() {
    const monto = document.getElementById('modal-pago-monto').value;
    if (!monto) return alert('Ingrese un monto válido');
    alert('Pago registrado correctamente. Se ha actualizado el resumen financiero.');
    document.getElementById('modal-nuevo-pago').style.display = 'none';
}
window.abrirDetalleEmpleado = function (dni) {
    const empleado = datosLegajos.find(e => e.dni === dni);
    if (!empleado) return;

    // Generamos datos ficticios extra
    const coloresRoles = { 'Profesor': '3b82f6', 'Secretaria': 'a855f7', 'Encargado': 'f59e0b' };
    const colorAvatar = coloresRoles[empleado.rol] || '10b981';
    const cuilPrefix = Math.random() > 0.5 ? '20' : '27';
    const cuilSufix = Math.floor(Math.random() * 9);
    const cuil = `${cuilPrefix}-${empleado.dni.replace(/\./g, '')}-${cuilSufix}`;
    const fechaInicio = `01/03/202${Math.floor(Math.random() * 5)}`;

    const fNac = empleado.fNac || `15/08/199${Math.floor(Math.random() * 9)}`;
    const direccion = empleado.direccion || `Av. San Martín ${Math.floor(Math.random() * 900) + 100}`;
    const turnoFijo = empleado.turno || 'Mañana';

    const styleEditable = `background: transparent; border: 1px solid transparent; color: inherit; font-family: inherit; font-size: inherit; width: 100%; outline: none; border-radius: 4px; padding: 2px 4px; transition: all 0.2s;`;

    document.getElementById('detalle-empleado-body').innerHTML = `
        <style>
            .ficha-input:not(:disabled) {
                border: 1px solid var(--border) !important;
                background-color: var(--bg-body) !important;
                color: var(--text-primary) !important;
                box-shadow: 0 1px 3px rgba(0,0,0,0.05);
                padding: 4px 8px !important;
            }
            .ficha-select {
                appearance: none;
                -webkit-appearance: none;
            }
            .ficha-select:not(:disabled) {
                border: 1px solid var(--border) !important;
                background: var(--bg-body) url("data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%23131313%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22%2F%3E%3C%2Fsvg%3E") no-repeat right .7rem top 50% !important;
                background-size: .65rem auto !important;
                padding-right: 1.5rem !important;
            }
        </style>
        <div style="display: flex; gap: 20px; align-items: flex-start; margin-bottom: 20px; padding-bottom: 20px; border-bottom: 1px solid var(--border-light);">
            <img src="https://ui-avatars.com/api/?name=${empleado.nombre.replace(/ /g, '+')}&background=${colorAvatar}&color=fff&size=100" style="border-radius: 12px; box-shadow: var(--shadow-sm);">
            <div style="flex: 1;">
                <input type="text" class="ficha-input" id="ficha-nombre" value="${empleado.nombre}" disabled style="${styleEditable} font-size: 24px; font-weight: 700; margin-bottom: 5px; margin-left: -4px;">
                
                <div style="display: flex; gap: 10px; margin-bottom: 10px; align-items: center;">
                    <select class="ficha-input ficha-select" id="ficha-rol" disabled style="${styleEditable} width: auto; background-color: rgba(0,0,0,0.05); color: var(--text-secondary); border-radius: 99px; padding: 4px 12px; font-size: 13px; font-weight: 600;">
                        <option value="Profesor" ${empleado.rol === 'Profesor' ? 'selected' : ''}>Profesor</option>
                        <option value="Secretaria" ${empleado.rol === 'Secretaria' ? 'selected' : ''}>Secretaria</option>
                        <option value="Encargado" ${empleado.rol === 'Encargado' ? 'selected' : ''}>Encargado</option>
                    </select>
                </div>
                <p style="font-size: 13px; color: var(--text-secondary);"><i class="fa-solid fa-circle-check" style="color: var(--primary);"></i> Estado: ${empleado.estado}</p>
            </div>
        </div>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px; font-size: 14px;">
            <div style="display: flex; flex-direction: column; gap: 4px;">
                <strong><i class="fa-regular fa-id-card" style="width: 16px;"></i> DNI:</strong> 
                <input type="text" class="ficha-input" id="ficha-dni" value="${empleado.dni}" disabled style="${styleEditable}">
            </div>
            <div style="display: flex; flex-direction: column; gap: 4px;">
                <strong><i class="fa-solid fa-cake-candles" style="width: 16px;"></i> F. Nacimiento:</strong> 
                <input type="date" class="ficha-input" id="ficha-fnac" value="199${Math.floor(Math.random() * 9)}-08-15" disabled style="${styleEditable}">
            </div>
            <div style="display: flex; flex-direction: column; gap: 4px;">
                <strong><i class="fa-solid fa-phone" style="width: 16px;"></i> Teléfono:</strong> 
                <input type="text" class="ficha-input" id="ficha-tel" value="${empleado.tel}" disabled style="${styleEditable}">
            </div>
            <div style="display: flex; flex-direction: column; gap: 4px;">
                <strong><i class="fa-solid fa-envelope" style="width: 16px;"></i> Correo Electrónico:</strong> 
                <input type="email" class="ficha-input" id="ficha-email" value="${empleado.email}" disabled style="${styleEditable}">
            </div>
            <div style="display: flex; flex-direction: column; gap: 4px; grid-column: span 2;">
                <strong><i class="fa-solid fa-house" style="width: 16px;"></i> Dirección:</strong> 
                <input type="text" class="ficha-input" id="ficha-direccion" value="${direccion}" disabled style="${styleEditable}">
            </div>
            <div style="display: flex; flex-direction: column; gap: 4px; grid-column: span 2;">
                <strong><i class="fa-regular fa-clock" style="width: 16px;"></i> Turno Fijo:</strong> 
                <select class="ficha-input ficha-select" id="ficha-turno" disabled style="${styleEditable} width: max-content;">
                    <option value="Mañana" ${turnoFijo === 'Mañana' ? 'selected' : ''}>Mañana</option>
                    <option value="Tarde" ${turnoFijo === 'Tarde' ? 'selected' : ''}>Tarde</option>
                    <option value="Noche" ${turnoFijo === 'Noche' ? 'selected' : ''}>Noche</option>
                </select>
            </div>
        </div>
    `;

    document.getElementById('btn-exportar-ficha-empleado').onclick = () => exportarFichaPDF(empleado, cuil, fechaInicio);
    
    const fichaDniInput = document.getElementById('ficha-dni');
    if (fichaDniInput && window.aplicarFormatoDniListener) {
        window.aplicarFormatoDniListener(fichaDniInput);
    }

    let isEditing = false;
    const btnEditar = document.getElementById('btn-editar-empleado-ficha');
    const textBtnEditar = document.getElementById('text-btn-editar-empleado');
    
    btnEditar.innerHTML = '<i class="fa-solid fa-pen"></i> <span id="text-btn-editar-empleado">Editar</span>';
    btnEditar.classList.replace('btn-primary', 'btn-outline');
    btnEditar.style.color = 'var(--primary)';
    btnEditar.style.borderColor = 'var(--primary)';

    btnEditar.onclick = () => {
        const inputs = document.querySelectorAll('#detalle-empleado-body .ficha-input');
        if (!isEditing) {
            isEditing = true;
            inputs.forEach(input => input.disabled = false);
            btnEditar.innerHTML = '<i class="fa-solid fa-check"></i> <span id="text-btn-editar-empleado">Guardar</span>';
            btnEditar.classList.replace('btn-outline', 'btn-primary');
            btnEditar.style.color = 'white';
            btnEditar.style.borderColor = 'transparent';
            document.getElementById('ficha-nombre').focus();
        } else {
            let faltantes = [];
            let erroresFormato = [];
            let isValid = true;

            const validateField = (id, label, regex, isDni = false) => {
                const el = document.getElementById(id);
                if (!el) return;
                const val = el.value.trim();
                
                el.style.border = '1px solid var(--border)';
                
                if (val === '') {
                    isValid = false;
                    faltantes.push(label);
                    el.style.border = '2px solid var(--accent-red)';
                } else if (regex) {
                    let formatoValido = true;
                    if (isDni) {
                        if (!regex.test(val)) formatoValido = false;
                    } else if (label === 'Teléfono') {
                        const digitCount = (val.match(/\d/g) || []).length;
                        if (!regex.test(val) || digitCount !== 10) formatoValido = false;
                    } else {
                        if (!regex.test(val)) formatoValido = false;
                    }

                    if (!formatoValido) {
                        isValid = false;
                        erroresFormato.push(label);
                        el.style.border = '2px solid var(--accent-red)';
                    }
                }
            };

            validateField('ficha-nombre', 'Nombre', /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/);
            validateField('ficha-dni', 'DNI', /^\d{1,2}\.?\d{3}\.?\d{3}$/, true);
            validateField('ficha-tel', 'Teléfono', /^[\d\s\-\+\(\)]+$/);
            validateField('ficha-email', 'Correo', /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/);
            validateField('ficha-direccion', 'Dirección', null);

            if (!isValid) {
                let mensajes = [];
                if (faltantes.length > 0) mensajes.push(`Faltan: ${faltantes.join(', ')}`);
                if (erroresFormato.length > 0) mensajes.push(`Formato inválido: ${erroresFormato.join(', ')}`);
                window.showToast(mensajes.join(' | '), 'error');
                return;
            }

            const modal = document.getElementById('modal-confirmacion-empleado');
            document.getElementById('modal-confirmacion-empleado-title').innerHTML = '<i class="fa-solid fa-floppy-disk"></i> Guardar Cambios';
            document.getElementById('modal-confirmacion-empleado-title').style.color = 'var(--primary)';
            document.getElementById('modal-confirmacion-empleado-message').textContent = '¿Estás seguro de que deseas guardar los cambios realizados en esta ficha?';
            const btnConfirmar = document.getElementById('btn-confirmar-empleado-accion');
            btnConfirmar.style.backgroundColor = 'var(--primary)';
            btnConfirmar.textContent = 'Sí, Guardar';
            
            btnConfirmar.onclick = () => {
                modal.style.display = 'none';
                isEditing = false;
                inputs.forEach(input => input.disabled = true);
                btnEditar.innerHTML = '<i class="fa-solid fa-pen"></i> <span id="text-btn-editar-empleado">Editar</span>';
                btnEditar.classList.replace('btn-primary', 'btn-outline');
                btnEditar.style.color = 'var(--primary)';
                btnEditar.style.borderColor = 'var(--primary)';
                
                empleado.nombre = document.getElementById('ficha-nombre').value;
                empleado.rol = document.getElementById('ficha-rol').value;
                empleado.dni = document.getElementById('ficha-dni').value;
                empleado.tel = document.getElementById('ficha-tel').value;
                empleado.email = document.getElementById('ficha-email').value;
                
                renderLegajos();
                showToast('Empleado actualizado correctamente.', 'success');
            };
            modal.style.display = 'flex';
        }
    };

    const btnEliminar = document.getElementById('btn-eliminar-empleado-ficha');
    btnEliminar.onclick = () => {
        const modal = document.getElementById('modal-confirmacion-empleado');
        document.getElementById('modal-confirmacion-empleado-title').innerHTML = '<i class="fa-solid fa-triangle-exclamation"></i> Eliminar Empleado';
        document.getElementById('modal-confirmacion-empleado-title').style.color = 'var(--accent-red)';
        document.getElementById('modal-confirmacion-empleado-message').textContent = `¿Estás seguro de que deseas eliminar al empleado ${empleado.nombre}? Esta acción no se puede deshacer.`;
        const btnConfirmar = document.getElementById('btn-confirmar-empleado-accion');
        btnConfirmar.style.backgroundColor = 'var(--accent-red)';
        btnConfirmar.textContent = 'Sí, Eliminar';
        
        btnConfirmar.onclick = () => {
            modal.style.display = 'none';
            document.getElementById('modal-detalle-empleado').style.display = 'none';
            const idx = datosLegajos.findIndex(e => e.dni === empleado.dni);
            if (idx > -1) datosLegajos.splice(idx, 1);
            renderLegajos();
            showToast('Empleado eliminado del sistema.', 'success');
        };
        modal.style.display = 'flex';
    };

    document.getElementById('modal-detalle-empleado').style.display = 'flex';
}

function exportarFichaPDF(e, cuil, fechaInicio) {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    doc.setFontSize(22);
    doc.setTextColor(16, 185, 129);
    doc.text("SquatGym - Ficha de Personal", 15, 20);

    doc.setFontSize(16);
    doc.setTextColor(0, 0, 0);
    doc.text(`Empleado: ${e.nombre}`, 15, 35);

    doc.setFontSize(12);
    doc.setTextColor(50, 50, 50);
    doc.text(`Rol: ${e.rol} | Estado: ${e.estado}`, 15, 45);

    doc.line(15, 50, 195, 50); // Línea divisoria

    doc.text(`DNI: ${e.dni}`, 15, 60);
    doc.text(`CUIL: ${cuil}`, 100, 60);
    doc.text(`Email: ${e.email}`, 15, 70);
    doc.text(`Teléfono: ${e.tel}`, 100, 70);
    doc.text(`Fecha de Ingreso: ${fechaInicio}`, 15, 80);
    doc.text(`Dirección: Av. San Martín 123`, 100, 80); // Fijo para el pdf de prueba

    doc.save(`Ficha_${e.nombre.replace(/ /g, '_')}.pdf`);
}

window.abrirMiniHistorial = function (nombre, modo) {
    const listado = datosAsistencias.filter(a => a.empleado === nombre);
    const ultimos5 = listado.slice(0, 5);

    const contenedor = document.getElementById('mini-historial-lista');
    document.getElementById('mini-historial-nombre').textContent = nombre;
    contenedor.innerHTML = '';

    if (ultimos5.length === 0) {
        contenedor.innerHTML = '<p style="color: var(--text-secondary);">No hay registros recientes.</p>';
    } else {
        ultimos5.forEach(a => {
            let colorBg = 'rgba(16, 185, 129, 0.1)';
            let colorText = 'var(--primary)';
            if (a.estado === 'Tarde') { colorBg = 'rgba(245, 158, 11, 0.1)'; colorText = 'var(--accent-orange)'; }
            if (a.estado === 'Ausente') { colorBg = 'rgba(239, 68, 68, 0.1)'; colorText = 'var(--accent-red)'; }

            contenedor.innerHTML += `
                <div style="display: flex; justify-content: space-between; padding: 12px; border-radius: 8px; background: ${colorBg}; border-left: 4px solid ${colorText};">
                    <span style="font-weight: 600; color: #333;">${a.fecha}</span>
                    <span style="color: ${colorText}; font-weight: 600;">${a.estado} ${a.ingreso !== '--:--' ? '(' + a.ingreso + ')' : ''}</span>
                </div>
            `;
        });
    }

    // Lógica condicional para el botón "Retirar"
    const btnRetiro = document.getElementById('btn-retiro-desde-modal');
    if (modo === 'hoy') {
        btnRetiro.style.display = 'flex';
        btnRetiro.onclick = () => {
            document.getElementById('modal-mini-historial').style.display = 'none';
            abrirModalRetiro(nombre);
        };
    } else {
        btnRetiro.style.display = 'none';
    }

    document.getElementById('btn-imprimir-historial-individual').onclick = () => imprimirHistorialAsistencia(nombre, ultimos5);
    document.getElementById('modal-mini-historial').style.display = 'flex';
}

function imprimirHistorialAsistencia(nombre, historial) {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    // 1. Buscamos los datos adicionales del empleado (DNI y Rol) en el array de legajos
    const empleadoInfo = datosLegajos.find(e => e.nombre === nombre) || { dni: 'No registrado', rol: 'No registrado' };

    // 2. Título y Estética del Reporte
    doc.setFontSize(22);
    doc.setTextColor(59, 130, 246); // Color azul principal
    doc.text("SquatGym - Reporte de Asistencia", 15, 20);

    doc.setFontSize(10);
    doc.setTextColor(100, 100, 100);
    doc.text(`Fecha de emisión: ${new Date().toLocaleDateString('es-AR')} ${new Date().toLocaleTimeString('es-AR')}`, 15, 28);

    // 3. Información del Empleado (Cabecera del reporte)
    doc.setFontSize(13);
    doc.setTextColor(0, 0, 0);
    doc.text(`Nombre del Empleado: ${nombre}`, 15, 42);
    doc.text(`DNI: ${empleadoInfo.dni}`, 15, 49);
    doc.text(`Rol: ${empleadoInfo.rol}`, 15, 56);

    // Dibujamos una línea divisoria
    doc.setDrawColor(200, 200, 200);
    doc.line(15, 62, 195, 62);

    // 4. Preparación de los datos para la tabla
    // Usamos la función obtenerTurno que ya definiste para la columna "Turno"
    const dataTabla = historial.map(h => {
        const turno = obtenerTurno(h.ingreso);

        // El campo "Retirado" podrías agregarlo a tu array de datosAsistencias. 
        // Por ahora, simulamos "No" para los presentes y "-" para ausentes.
        const fueRetirado = (h.estado === 'Ausente') ? '-' : 'No';

        return [
            h.fecha,
            turno,
            h.ingreso,
            h.estado,
            fueRetirado
        ];
    });

    // 5. Generación de la Tabla
    doc.autoTable({
        startY: 68,
        head: [['Fecha', 'Turno', 'Horario Ingreso', 'Estado', 'Retirado']],
        body: dataTabla,
        theme: 'striped',
        headStyles: {
            fillColor: [59, 130, 246],
            textColor: [255, 255, 255],
            fontSize: 11,
            halign: 'center'
        },
        columnStyles: {
            0: { halign: 'center' },
            1: { halign: 'center' },
            2: { halign: 'center' },
            3: { halign: 'center' },
            4: { halign: 'center' }
        },
        styles: {
            fontSize: 10,
            cellPadding: 4
        }
    });

    // 6. Guardar el archivo
    doc.save(`Reporte_Asistencia_${nombre.replace(/ /g, '_')}.pdf`);
}

function confirmarEliminarActividad() {
    if (window.actividadAEliminar) {
        window.actividadAEliminar.style.opacity = '0';
        window.actividadAEliminar.style.transform = 'scale(0.9)';
        window.actividadAEliminar.style.transition = 'all 0.3s ease';
        setTimeout(() => window.actividadAEliminar.remove(), 300);

        const notificar = document.getElementById('check-notificar-suspension').checked;
        if (notificar) {
            // Simulamos la notificación (esto podría usar el showToast)
            alert('Actividad eliminada y notificación de suspensión enviada.');
        }
    }
    document.getElementById('modal-confirmar-eliminar-actividad').style.display = 'none';
}

// --- Lógica de Filtros de Periodo (Resumen Estadístico de Pagos) ---
document.addEventListener('DOMContentLoaded', () => {
    const selectorTipo = document.getElementById('selector-tipo-periodo');
    const inputMes = document.getElementById('input-periodo-mes');
    const inputAnioSelect = document.getElementById('input-periodo-anio-select');
    const inputAnioText = document.getElementById('input-periodo-anio');

    function updateResumenPagos() {
        if (!selectorTipo || !inputMes || !inputAnioSelect) return;
        const tipo = selectorTipo.value;
        let prefix = '';
        let texto = '';
        let etiqueta = '';
        
        if (tipo === 'mensual') {
            prefix = inputMes.value; // ej: "2026-05"
            const [y, m] = prefix.split('-');
            const meses = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
            texto = m ? `${meses[parseInt(m)-1]} ${y}` : '';
            etiqueta = 'Análisis Mensual';
        } else {
            prefix = inputAnioSelect.value; // ej: "2026"
            texto = `Año ${prefix}`;
            etiqueta = 'Análisis Anual';
        }

        // Actualizar Banner
        const bannerEtiqueta = document.getElementById('banner-periodo-etiqueta');
        const bannerTexto = document.getElementById('banner-periodo-texto');
        if (bannerEtiqueta) bannerEtiqueta.textContent = etiqueta;
        if (bannerTexto) bannerTexto.textContent = texto;

        // Filtrar pagos
        const filtrados = datosPagos.filter(p => p.fecha.startsWith(prefix));

        // Calcular Totales
        const total = filtrados.reduce((s, p) => s + p.monto, 0);
        const elTotal = document.getElementById('resumen-total-pago');
        if (elTotal) elTotal.textContent = `$ ${total.toLocaleString('es-AR')}`;

        // Calcular Categoria Mayor
        const cats = {};
        filtrados.forEach(p => {
            cats[p.categoria] = (cats[p.categoria] || 0) + p.monto;
        });
        let maxCat = 'Ninguna';
        let maxMonto = 0;
        for (const [c, m] of Object.entries(cats)) {
            if (m > maxMonto) { maxMonto = m; maxCat = c; }
        }
        const elMaxCat = document.getElementById('resumen-mayor-gasto');
        if (elMaxCat) elMaxCat.textContent = maxCat;

        // Actualizar Subtítulos de Gráfico
        const elSubtitle = document.getElementById('resumen-chart-subtitle');
        const elBadge = document.getElementById('resumen-chart-badge');
        if (elSubtitle) elSubtitle.textContent = `Desglose de gastos por categoría — ${texto}`;
        if (elBadge) elBadge.textContent = texto;

        // Actualizar Chart
        if (window.chartResumenEgresos) {
            const valServicios = filtrados.filter(p => p.categoria === 'Servicio Fijo').reduce((s, p) => s + p.monto, 0);
            const valProveedores = filtrados.filter(p => p.categoria === 'Proveedores').reduce((s, p) => s + p.monto, 0);
            const valTecnicos = filtrados.filter(p => p.categoria === 'Técnicos').reduce((s, p) => s + p.monto, 0);

            window.chartResumenEgresos.data.datasets[0].label = `Egresos ${texto} ($)`;
            window.chartResumenEgresos.data.datasets[0].data = [valServicios, valProveedores, valTecnicos];
            window.chartResumenEgresos.update();
        }
    }

    if (selectorTipo) {
        selectorTipo.addEventListener('change', () => {
            if (selectorTipo.value === 'mensual') {
                inputMes.style.display = 'inline-block';
                inputAnioSelect.style.display = 'none';
                if (inputAnioText) inputAnioText.style.display = 'none';
            } else {
                inputMes.style.display = 'none';
                inputAnioSelect.style.display = 'inline-block';
            }
            updateResumenPagos();
        });
    }

    if (inputMes) inputMes.addEventListener('change', updateResumenPagos);
    if (inputAnioSelect) inputAnioSelect.addEventListener('change', updateResumenPagos);

    // --- Lógica de Eliminación de Actividades ---
    window.confirmarEliminarActividad = function() {
        if (window.actividadAEliminar) {
            window.actividadAEliminar.remove();
            window.actividadAEliminar = null;
        }
        const modal = document.getElementById('modal-confirmar-eliminar-actividad');
        if (modal) modal.style.display = 'none';
        
        const notificarCheck = document.getElementById('check-notificar-suspension');
        const notificar = notificarCheck ? notificarCheck.checked : false;
        
        let mensaje = 'La actividad se eliminó exitosamente del cronograma.';
        if (notificar) {
            mensaje += ' Se ha notificado la suspensión al profesor.';
        }
        window.showToast(mensaje, 'success');
    };



    // --- Lógica de la Subpantalla de Confirmación de Alta de Empleado ---
    window.mostrarConfirmacionAlta = function() {
        const modal = document.getElementById('modal-nuevo-empleado');
        if (!modal) return;
        
        const inputs = modal.querySelectorAll('#alta-form-step .form-control');
        inputs.forEach(input => {
            input.style.border = '';
            input.style.boxShadow = '';
        });

        let faltantes = [];
        let erroresFormato = [];
        let isValid = true;
        let datosLegajos = {};

        inputs.forEach(input => {
            let label = '';
            const prevSibling = input.previousElementSibling;
            if (prevSibling && prevSibling.tagName === 'LABEL') {
                label = prevSibling.textContent.trim();
            } else {
                const parentLabel = input.parentElement.querySelector('label');
                if (parentLabel) label = parentLabel.textContent.trim();
            }
            if (!label) label = input.placeholder || "Campo";
            const cleanLabel = label.replace(/\(Opcional\)/ig, '').replace(/\(Obligatorio\)/ig, '').trim();
            const isOptional = label.toLowerCase().includes('opcional') || input.dataset.opcional === 'true';
            const valor = input.value.trim();

            if (!isOptional && valor === '') {
                isValid = false;
                faltantes.push(cleanLabel);
                input.style.border = '2px solid var(--accent-red)';
                input.style.boxShadow = '0 0 5px rgba(239, 68, 68, 0.3)';
            } else if (valor !== '') {
                let formatoValido = true;
                const cleanLabelLower = cleanLabel.toLowerCase();

                if (cleanLabelLower.includes('correo') || cleanLabelLower.includes('email')) {
                    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
                    if (!emailRegex.test(valor)) formatoValido = false;
                } else if (cleanLabelLower === 'dni') {
                    const dniRegex = /^\d{1,2}\.?\d{3}\.?\d{3}$/;
                    if (!dniRegex.test(valor)) formatoValido = false;
                } else if (cleanLabelLower.includes('nombre')) {
                    const nombreRegex = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;
                    if (!nombreRegex.test(valor)) formatoValido = false;
                } else if (cleanLabelLower.includes('teléfono') || cleanLabelLower.includes('telefono')) {
                    const telRegex = /^[\d\s\-\+\(\)]+$/;
                    const digitCount = (valor.match(/\d/g) || []).length;
                    if (!telRegex.test(valor) || digitCount !== 10) formatoValido = false;
                }

                if (!formatoValido) {
                    isValid = false;
                    erroresFormato.push(cleanLabel);
                    input.style.border = '2px solid var(--accent-red)';
                    input.style.boxShadow = '0 0 5px rgba(239, 68, 68, 0.3)';
                }
            }
            datosLegajos[cleanLabel] = valor;
        });

        const fnacDia = modal.querySelector('#fnac-dia');
        const fnacMes = modal.querySelector('#fnac-mes');
        const fnacAnio = modal.querySelector('#fnac-anio');

        if (fnacDia && fnacMes && fnacAnio) {
            const d = parseInt(fnacDia.value, 10);
            const m = parseInt(fnacMes.value, 10);
            const a = parseInt(fnacAnio.value, 10);

            if (!isNaN(d) && !isNaN(m) && !isNaN(a)) {
                let errorFecha = false;
                const currentYear = new Date().getFullYear();
                if (d < 1 || d > 31 || m < 1 || m > 12 || a < 1976 || a > currentYear) {
                    errorFecha = true;
                } else {
                    const dateObj = new Date(a, m - 1, d);
                    if (dateObj.getFullYear() !== a || dateObj.getMonth() !== m - 1 || dateObj.getDate() !== d) {
                        errorFecha = true;
                    }
                }

                if (errorFecha) {
                    isValid = false;
                    erroresFormato.push('Fecha de nacimiento');
                    [fnacDia, fnacMes, fnacAnio].forEach(input => {
                        input.style.border = '2px solid var(--accent-red)';
                        input.style.boxShadow = '0 0 5px rgba(239, 68, 68, 0.3)';
                    });
                }
            }
        }

        if (!isValid) {
            let mensajes = [];
            if (faltantes.length > 0) mensajes.push(`Faltan: ${faltantes.join(', ')}`);
            if (erroresFormato.length > 0) mensajes.push(`Formato inválido: ${erroresFormato.join(', ')}`);
            window.showToast(mensajes.join(' | '), 'error');
            return;
        }

        // Cargar campos de confirmación
        document.getElementById('confirm-alta-nombre').textContent = datosLegajos['Nombre Completo'] || '-';
        document.getElementById('confirm-alta-dni').textContent = datosLegajos['DNI'] || '-';
        document.getElementById('confirm-alta-rol').textContent = datosLegajos['Rol'] || '-';
        document.getElementById('confirm-alta-turno').textContent = datosLegajos['Turno Fijo'] || '-';
        document.getElementById('confirm-alta-telefono').textContent = datosLegajos['Teléfono'] || '-';
        document.getElementById('confirm-alta-direccion').textContent = datosLegajos['Dirección'] || '-';

        // Cambiar a la subpantalla de confirmación
        document.getElementById('alta-form-step').style.display = 'none';
        document.getElementById('alta-confirm-step').style.display = 'flex';
        document.getElementById('alta-modal-title').textContent = '';
    };

    window.regresarAltaFormulario = function() {
        document.getElementById('alta-confirm-step').style.display = 'none';
        document.getElementById('alta-form-step').style.display = 'flex';
        document.getElementById('alta-modal-title').textContent = 'Alta de Empleado';
    };

    window.confirmarAltaGuardado = function() {
        console.log("Alta confirmada exitosamente.");
        window.showToast('El empleado se dio de alta exitosamente', 'success');
        
        const modal = document.getElementById('modal-nuevo-empleado');
        modal.style.display = 'none';
        document.getElementById('alta-modal-title').textContent = 'Alta de Empleado';
        
        // Resetear campos
        const inputs = modal.querySelectorAll('.form-control');
        inputs.forEach(input => {
             if (input.tagName === 'SELECT') {
                  input.selectedIndex = 0;
             } else {
                  input.value = '';
             }
             input.style.border = '';
             input.style.boxShadow = '';
        });
        
        // Resetear a paso 1
        window.regresarAltaFormulario();
    };

    // --- Lógica de la Subpantalla de Confirmación de Nuevo Contacto ---
    window.mostrarConfirmacionContacto = function() {
        const modal = document.getElementById('modal-nuevo-contacto');
        if (!modal) return;
        
        const inputs = modal.querySelectorAll('#contacto-form-step .form-control');
        inputs.forEach(input => {
            input.style.border = '';
            input.style.boxShadow = '';
        });

        let faltantes = [];
        let erroresFormato = [];
        let isValid = true;
        let datosContacto = {};

        inputs.forEach(input => {
            let label = '';
            const prevSibling = input.previousElementSibling;
            if (prevSibling && prevSibling.tagName === 'LABEL') {
                label = prevSibling.textContent.trim();
            } else {
                const parentLabel = input.parentElement.querySelector('label');
                if (parentLabel) label = parentLabel.textContent.trim();
            }
            if (!label) label = input.placeholder || "Campo";
            const cleanLabel = label.replace(/\(Opcional\)/ig, '').replace(/\(Obligatorio\)/ig, '').trim();
            const isOptional = label.toLowerCase().includes('opcional') || input.dataset.opcional === 'true';
            const valor = input.value.trim();

            if (!isOptional && valor === '') {
                isValid = false;
                faltantes.push(cleanLabel);
                input.style.border = '2px solid var(--accent-red)';
                input.style.boxShadow = '0 0 5px rgba(239, 68, 68, 0.3)';
            } else if (valor !== '') {
                let formatoValido = true;
                const cleanLabelLower = cleanLabel.toLowerCase();

                if (cleanLabelLower.includes('correo') || cleanLabelLower.includes('email')) {
                    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
                    if (!emailRegex.test(valor)) formatoValido = false;
                } else if (cleanLabelLower.includes('teléfono') || cleanLabelLower.includes('telefono')) {
                    const telRegex = /^[\d\s\-\+\(\)]+$/;
                    const digitCount = (valor.match(/\d/g) || []).length;
                    if (!telRegex.test(valor) || digitCount !== 10) formatoValido = false;
                }

                if (!formatoValido) {
                    isValid = false;
                    erroresFormato.push(cleanLabel);
                    input.style.border = '2px solid var(--accent-red)';
                    input.style.boxShadow = '0 0 5px rgba(239, 68, 68, 0.3)';
                }
            }
            datosContacto[cleanLabel] = valor;
        });

        if (!isValid) {
            let mensajes = [];
            if (faltantes.length > 0) mensajes.push(`Faltan: ${faltantes.join(', ')}`);
            if (erroresFormato.length > 0) mensajes.push(`Formato inválido: ${erroresFormato.join(', ')}`);
            window.showToast(mensajes.join(' | '), 'error');
            return;
        }

        // Cargar campos de confirmación
        document.getElementById('confirm-contacto-nombre').textContent = datosContacto['Nombre de la Empresa / Técnico'] || '-';
        document.getElementById('confirm-contacto-tipo').textContent = datosContacto['Tipo'] || '-';
        document.getElementById('confirm-contacto-telefono').textContent = datosContacto['Teléfono'] || '-';
        document.getElementById('confirm-contacto-direccion').textContent = datosContacto['Dirección'] || '-';
        document.getElementById('confirm-contacto-correo').textContent = datosContacto['Correo Electrónico'] || '-';

        // Cambiar a la subpantalla de confirmación
        document.getElementById('contacto-form-step').style.display = 'none';
        document.getElementById('contacto-confirm-step').style.display = 'flex';
        document.getElementById('contacto-modal-title').textContent = '';
    };

    window.regresarContactoFormulario = function() {
        document.getElementById('contacto-confirm-step').style.display = 'none';
        document.getElementById('contacto-form-step').style.display = 'flex';
        document.getElementById('contacto-modal-title').textContent = 'Nuevo Contacto';
    };

    window.confirmarContactoGuardado = function() {
        console.log("Contacto confirmado exitosamente.");
        window.showToast('El contacto se guardó exitosamente', 'success');
        
        const modal = document.getElementById('modal-nuevo-contacto');
        modal.style.display = 'none';
        document.getElementById('contacto-modal-title').textContent = 'Nuevo Contacto';
        
        // Resetear campos
        const inputs = modal.querySelectorAll('.form-control');
        inputs.forEach(input => {
             if (input.tagName === 'SELECT') {
                  input.selectedIndex = 0;
             } else {
                  input.value = '';
             }
             input.style.border = '';
             input.style.boxShadow = '';
        });
        
        // Resetear a paso 1
        window.regresarContactoFormulario();
    };

    // --- Lógica de la Subpantalla de Confirmación de Nuevo Pago ---
    window.mostrarConfirmacionPago = function() {
        const modal = document.getElementById('modal-nuevo-pago');
        if (!modal) return;

        const inputs = modal.querySelectorAll('#pago-form-step .form-control');
        inputs.forEach(input => {
            input.style.border = '';
            input.style.boxShadow = '';
        });

        let montoInput = modal.querySelector('#modal-pago-monto');
        if (montoInput) {
            const val = montoInput.value.trim();
            if (val === '' || parseFloat(val) <= 0 || isNaN(parseFloat(val))) {
                montoInput.style.border = '2px solid var(--accent-red)';
                montoInput.style.boxShadow = '0 0 5px rgba(239, 68, 68, 0.3)';
                window.showToast('Debe ingresar un monto válido y mayor a cero', 'error');
                return;
            }
        }

        const entidad = document.getElementById('modal-pago-entidad').value;
        const categoria = document.getElementById('modal-pago-categoria').value;
        const monto = document.getElementById('modal-pago-monto').value;
        const metodo = document.getElementById('modal-pago-metodo').value;

        // Cargar campos de confirmación
        document.getElementById('confirm-pago-entidad').textContent = entidad || '-';
        document.getElementById('confirm-pago-categoria').textContent = categoria || '-';
        document.getElementById('confirm-pago-monto').textContent = `$${parseFloat(monto).toFixed(2)}`;
        document.getElementById('confirm-pago-metodo').textContent = metodo || '-';

        // Cambiar a la subpantalla de confirmación
        document.getElementById('pago-form-step').style.display = 'none';
        document.getElementById('pago-confirm-step').style.display = 'flex';
        document.getElementById('pago-modal-title').textContent = '';
    };

    window.regresarPagoFormulario = function() {
        document.getElementById('pago-confirm-step').style.display = 'none';
        document.getElementById('pago-form-step').style.display = 'flex';
        document.getElementById('pago-modal-title').textContent = 'Registrar Pago';
    };

    window.confirmarPagoGuardado = function() {
        console.log("Pago confirmado exitosamente.");
        window.showToast('El pago se registró exitosamente', 'success');
        
        const modal = document.getElementById('modal-nuevo-pago');
        modal.style.display = 'none';
        document.getElementById('pago-modal-title').textContent = 'Registrar Pago';
        
        // Resetear campos
        const inputs = modal.querySelectorAll('.form-control');
        inputs.forEach(input => {
             if (input.tagName === 'SELECT') {
                  input.selectedIndex = 0;
             } else if (input.id === 'modal-pago-monto') {
                  input.value = '';
             }
             input.style.border = '';
             input.style.boxShadow = '';
        });
        
        // Resetear a paso 1
        window.regresarPagoFormulario();
    };

    // --- Lógica del registro de Nueva Novedad (Directo sin confirmación) ---
    window.guardarNovedadDirecta = function() {
        const modal = document.getElementById('modal-novedad');
        if (!modal) return;

        const inputs = modal.querySelectorAll('.form-control');
        inputs.forEach(input => {
            input.style.border = '';
            input.style.boxShadow = '';
        });

        let asuntoInput = modal.querySelector('#modal-novedad-asunto');
        if (asuntoInput && asuntoInput.value.trim() === '') {
            asuntoInput.style.border = '2px solid var(--accent-red)';
            asuntoInput.style.boxShadow = '0 0 5px rgba(239, 68, 68, 0.3)';
            window.showToast('El campo Asunto es obligatorio', 'error');
            return;
        }

        console.log("Novedad registrada exitosamente.");
        window.showToast('La novedad se registró exitosamente', 'success');
        
        modal.style.display = 'none';
        
        // Resetear campos
        inputs.forEach(input => {
             if (input.tagName === 'SELECT') {
                  input.selectedIndex = 0;
             } else {
                  input.value = '';
             }
        });
    };

    // --- Lógica del subcampo de Horas y Minutos para Asignar Actividad ---
    window.validateHourInput = function(input) {
        let val = input.value.trim();
        if (val === '') return;
        let h = parseInt(val, 10);
        if (isNaN(h) || h < 0) {
            input.value = '0';
        } else if (h > 23) {
            input.value = '23';
        }
    };

    window.validateMinuteInput = function(input) {
        let val = input.value.trim();
        if (val === '') return;
        let m = parseInt(val, 10);
        if (isNaN(m) || m < 0) {
            input.value = '00';
        } else if (m > 59) {
            input.value = '59';
        }
    };

    window.detectarPeriodo = function(hourId, buttonId) {
        let hourInput = document.getElementById(hourId);
        let btn = document.getElementById(buttonId);
        if (!hourInput || !btn) return;
        
        let h = parseInt(hourInput.value, 10);
        if (isNaN(h)) {
            btn.innerText = 'AM';
            return;
        }
        
        if (h < 12) {
            btn.innerText = 'AM';
        } else {
            btn.innerText = 'PM';
        }
    };

    window.toggleAmPm = function(hourId, buttonId) {
        let hourInput = document.getElementById(hourId);
        if (!hourInput) return;
        let h = parseInt(hourInput.value, 10);
        if (isNaN(h)) return;
        
        if (h < 12) {
            h = h + 12;
        } else {
            h = h - 12;
        }
        hourInput.value = h;
        
        let btn = document.getElementById(buttonId);
        if (btn) {
            btn.innerText = h < 12 ? 'AM' : 'PM';
        }
    };

    window.abrirAsignarActividadModal = function() {
        document.getElementById('modal-asignar-profesor').value = '';
        document.getElementById('modal-asignar-dia').selectedIndex = 0;
        
        document.getElementById('act-inicio-hh').value = '';
        document.getElementById('act-inicio-mm').value = '';
        document.getElementById('act-fin-hh').value = '';
        document.getElementById('act-fin-mm').value = '';
        
        document.getElementById('modal-asignar-inicio').value = '';
        document.getElementById('modal-asignar-fin').value = '';
        
        document.getElementById('btn-toggle-ampm-inicio').innerText = 'AM';
        document.getElementById('btn-toggle-ampm-fin').innerText = 'AM';
        
        // Clear border styles
        ['act-inicio-hh', 'act-inicio-mm', 'act-fin-hh', 'act-fin-mm'].forEach(id => {
            let el = document.getElementById(id);
            if (el) {
                el.style.border = '';
                el.style.boxShadow = '';
            }
        });

        document.getElementById('modal-asignar-actividad').style.display = 'flex';
    };

    window.prepararYValidarAsignacion = function() {
        const hhInicio = document.getElementById('act-inicio-hh').value.trim();
        const mmInicio = document.getElementById('act-inicio-mm').value.trim();
        const hhFin = document.getElementById('act-fin-hh').value.trim();
        const mmFin = document.getElementById('act-fin-mm').value.trim();
        
        let isValid = true;
        
        if (hhInicio === '' || mmInicio === '') {
            document.getElementById('act-inicio-hh').style.border = '2px solid var(--accent-red)';
            document.getElementById('act-inicio-mm').style.border = '2px solid var(--accent-red)';
            isValid = false;
        } else {
            document.getElementById('act-inicio-hh').style.border = '';
            document.getElementById('act-inicio-mm').style.border = '';
        }
        
        if (hhFin === '' || mmFin === '') {
            document.getElementById('act-fin-hh').style.border = '2px solid var(--accent-red)';
            document.getElementById('act-fin-mm').style.border = '2px solid var(--accent-red)';
            isValid = false;
        } else {
            document.getElementById('act-fin-hh').style.border = '';
            document.getElementById('act-fin-mm').style.border = '';
        }
        
        if (!isValid) {
            window.showToast('Debe ingresar la hora y minutos de inicio y fin', 'error');
            return;
        }
        
        // Format HH:MM with zero-padding
        const inicio = hhInicio.padStart(2, '0') + ':' + mmInicio.padStart(2, '0');
        const fin = hhFin.padStart(2, '0') + ':' + mmFin.padStart(2, '0');
        
        document.getElementById('modal-asignar-inicio').value = inicio;
        document.getElementById('modal-asignar-fin').value = fin;
        
        window.validarYGuardar('modal-asignar-actividad');
    };
});