document.addEventListener('DOMContentLoaded', () => {
    const REPO = 'SportyDev/gymdesk-releases';

    // Cambia a true cuando quieras que la descarga inicie automáticamente al abrir la página.
    // En false, solo se dispara automáticamente si agregas ?auto=1 a la URL.
    const DESCARGA_AUTOMATICA = false;

    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    const ua = navigator.userAgent.toLowerCase();
    const isAndroid = ua.includes('android');
    const isWindows = ua.includes('windows');

    const cardWin = document.getElementById('card-windows');
    const cardAnd = document.getElementById('card-android');
    const btnWin = document.getElementById('btn-windows');
    const btnAnd = document.getElementById('btn-android');
    const heroSmartBtn = document.getElementById('hero-smart-btn');
    const heroSmartLabel = document.getElementById('hero-smart-label');

    // Resaltar tarjeta recomendada según el dispositivo
    if (isAndroid) {
        cardAnd?.classList.add('recommended');
        if (btnAnd) btnAnd.className = 'btn btn-primary';
        if (btnWin) btnWin.className = 'btn btn-glass';
        if (heroSmartLabel) heroSmartLabel.textContent = 'Descargar APK para Android';
    } else {
        cardWin?.classList.add('recommended');
        if (heroSmartLabel) heroSmartLabel.textContent = 'Descargar para Windows';
    }

    function formatMB(bytes) {
        return bytes ? `${(bytes / (1024 * 1024)).toFixed(1)} MB` : '';
    }

    function showToast(msg) {
        const toast = document.getElementById('toast');
        const toastMsg = document.getElementById('toast-msg');
        if (!toast || !toastMsg) return;
        toastMsg.textContent = msg;
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 5000);
    }

    async function loadLatestRelease() {
        try {
            const res = await fetch(`https://api.github.com/repos/${REPO}/releases/latest`);
            if (!res.ok) throw new Error('Error API');
            const data = await res.json();
            const tag = data.tag_name || 'Última versión';

            const badge = document.getElementById('version-badge');
            if (badge) badge.textContent = `ÚLTIMA VERSIÓN ${tag} · WINDOWS & ANDROID`;

            const winVer = document.getElementById('win-version');
            const andVer = document.getElementById('and-version');
            if (winVer) winVer.textContent = tag;
            if (andVer) andVer.textContent = tag;

            const assets = data.assets || [];
            const winAsset = assets.find(a => /\.(exe|msi)$/i.test(a.name)) || assets.find(a => /win.*\.zip$/i.test(a.name));
            const andAsset = assets.find(a => /\.apk$/i.test(a.name));

            if (winAsset && btnWin) {
                btnWin.href = winAsset.browser_download_url;
                const winMeta = document.getElementById('win-meta');
                if (winMeta) winMeta.textContent = `${winAsset.name} · ${formatMB(winAsset.size)}`;
            }

            if (andAsset && btnAnd) {
                btnAnd.href = andAsset.browser_download_url;
                const andMeta = document.getElementById('and-meta');
                if (andMeta) andMeta.textContent = `${andAsset.name} · ${formatMB(andAsset.size)}`;
            }


            const params = new URLSearchParams(window.location.search);
            const shouldAuto = DESCARGA_AUTOMATICA || params.get('auto') === '1';

            if (shouldAuto) {
                if (isAndroid && andAsset) {
                    showToast(`Iniciando descarga de GymDesk ${tag} (Android)...`);
                    setTimeout(() => { window.location.href = andAsset.browser_download_url; }, 1200);
                } else if (isWindows && winAsset) {
                    showToast(`Iniciando descarga de GymDesk ${tag} (Windows)...`);
                    setTimeout(() => { window.location.href = winAsset.browser_download_url; }, 1200);
                }
            }
        } catch (e) {
            const badge = document.getElementById('version-badge');
            if (badge) badge.textContent = 'SISTEMA EN LA NUBE · WINDOWS & ANDROID';
        }
    }

    loadLatestRelease();
});
