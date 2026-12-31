document.addEventListener("DOMContentLoaded", () => {
    const STORAGE_KEY = "ed12_theme";
    const root = document.documentElement;
    const themeToggle = document.getElementById("theme-toggle");
    const metaTheme = document.getElementById("meta-theme-color");

    /* 1. Ano dinâmico */
    const yearEl = document.getElementById("year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    /* 2. Alternância Light / Dark */
    const syncMetaTheme = () => {
        if (!metaTheme) return;
        metaTheme.setAttribute("content", root.classList.contains("dark") ? "#141511" : "#f6f6f3");
    };
    syncMetaTheme();

    themeToggle?.addEventListener("click", () => {
        const isDark = root.classList.toggle("dark");
        try {
            localStorage.setItem(STORAGE_KEY, isDark ? "dark" : "light");
        } catch {
            // Ignora se localStorage estiver bloqueado
        }
        syncMetaTheme();
    });

    /* 3. Estado do header ao rolar */
    const headerBar = document.getElementById("header-bar");
    const onScroll = () => {
        if (!headerBar) return;
        headerBar.classList.toggle("is-scrolled", window.scrollY > 24);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    /* 4. Drawer mobile */
    const menuOpen = document.getElementById("menu-open");
    const menuClose = document.getElementById("menu-close");
    const drawer = document.getElementById("mobile-drawer");
    const backdrop = document.getElementById("drawer-backdrop");
    const panel = document.getElementById("drawer-panel");
    const drawerLinks = document.querySelectorAll(".drawer-link");

    const openDrawer = () => {
        if (!drawer || !backdrop || !panel || !menuOpen) return;
        drawer.classList.remove("hidden");
        drawer.setAttribute("aria-hidden", "false");
        menuOpen.setAttribute("aria-expanded", "true");
        document.body.classList.add("overflow-hidden");
        requestAnimationFrame(() => {
            backdrop.classList.remove("opacity-0");
            panel.classList.remove("translate-x-full");
        });
    };

    const closeDrawer = () => {
        if (!drawer || !backdrop || !panel || !menuOpen) return;
        backdrop.classList.add("opacity-0");
        panel.classList.add("translate-x-full");
        drawer.setAttribute("aria-hidden", "true");
        menuOpen.setAttribute("aria-expanded", "false");
        document.body.classList.remove("overflow-hidden");
        setTimeout(() => drawer.classList.add("hidden"), 300);
    };

    menuOpen?.addEventListener("click", openDrawer);
    menuClose?.addEventListener("click", closeDrawer);
    backdrop?.addEventListener("click", closeDrawer);
    drawerLinks.forEach((link) => link.addEventListener("click", closeDrawer));

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && drawer && !drawer.classList.contains("hidden")) {
            closeDrawer();
        }
    });

    /* 5. Reveal sutil no scroll */
    const revealItems = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(
            (entries, obs) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;
                    entry.target.classList.add("is-visible");
                    obs.unobserve(entry.target);
                });
            },
            { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
        );
        revealItems.forEach((el) => observer.observe(el));
    } else {
        revealItems.forEach((el) => el.classList.add("is-visible"));
    }
});
