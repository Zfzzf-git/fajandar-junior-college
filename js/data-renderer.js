/**
 * ============================================================================
 * FAJANDAR JUNIOR COLLEGE, VAHOOR — SAFE DATA HYDRATION ENGINE (Phase 2)
 * ============================================================================
 *
 * Connects the centralized /data/*.js modules to the existing HTML pages
 * while preserving 100% of original layout, CSS classes, SVG icons, and
 * interactive functionality.
 *
 * STRICT SAFETY & FALLBACK GUARANTEES:
 * 1. Validates each data module and section before touching the DOM.
 * 2. If any data file is missing, malformed, or incomplete, leaves the
 *    original HTML fallback markup completely intact.
 * 3. Uses safe DOM APIs (createElement / createTextNode / createElementNS)
 *    with URL protocol validation — never injects untrusted raw HTML.
 * 4. Guards against duplicate rendering if loaded more than once.
 * ============================================================================
 */

(function () {
    'use strict';

    if (window.__FAJANDAR_DATA_RENDERER_INITIALIZED__) {
        return;
    }
    window.__FAJANDAR_DATA_RENDERER_INITIALIZED__ = true;

    const SVG_NS = 'http://www.w3.org/2000/svg';

    // -------------------------------------------------------------------------
    // 1. VALIDATION & SANITIZATION HELPERS
    // -------------------------------------------------------------------------

    function isObj(val) {
        return val !== null && typeof val === 'object' && !Array.isArray(val);
    }

    function isStr(val) {
        return typeof val === 'string';
    }

    function hasText(val) {
        return typeof val === 'string' && val.trim().length > 0;
    }

    function isNonEmptyArr(val) {
        return Array.isArray(val) && val.length > 0;
    }

    function safeHref(url) {
        if (!hasText(url)) return '';
        const trimmed = url.trim();
        if (/^(javascript|data|vbscript):/i.test(trimmed)) return '';
        if (trimmed.startsWith('#') || /^https?:\/\//i.test(trimmed)) return trimmed;
        if (/^[a-zA-Z0-9][a-zA-Z0-9._\-\/#?&=%]*$/.test(trimmed) && !trimmed.includes('..')) {
            return trimmed;
        }
        return '';
    }

    function safeImgSrc(src) {
        if (!hasText(src)) return '';
        const trimmed = src.trim();
        if (/^(javascript|data|vbscript):/i.test(trimmed) || trimmed.includes('..')) return '';
        if (/^https?:\/\//i.test(trimmed)) return trimmed;
        if (/^[a-zA-Z0-9][a-zA-Z0-9 _.\-\/()]*$/.test(trimmed)) return trimmed;
        return '';
    }

    function safeMapEmbedSrc(url) {
        if (!hasText(url)) return '';
        const trimmed = url.trim();
        if (/^https:\/\/(maps\.google\.com|www\.google\.com\/maps)/i.test(trimmed)) {
            return trimmed;
        }
        return '';
    }

    function el(tag, className, text) {
        const node = document.createElement(tag);
        if (className) node.className = className;
        if (text !== undefined && text !== null) {
            node.textContent = String(text);
        }
        return node;
    }

    function clearAndAppend(container, nodes) {
        if (!container) return;
        const fragment = document.createDocumentFragment();
        nodes.forEach(function (node) {
            if (node) fragment.appendChild(node);
        });
        container.replaceChildren(fragment);
    }

    function markHydrated(node) {
        if (!node) return false;
        if (node.dataset && node.dataset.fajandarHydrated === 'true') return false;
        if (node.dataset) node.dataset.fajandarHydrated = 'true';
        return true;
    }

    // -------------------------------------------------------------------------
    // 2. EXACT ORIGINAL SVG ICON FACTORY (Zero raw HTML injection)
    // -------------------------------------------------------------------------

    const ICON_SPECS = {
        // Hero stream card + About pillars (22x22)
        'book': {
            attrs: { viewBox: '0 0 24 24', width: '22', height: '22', fill: 'none', stroke: 'currentColor', 'stroke-width': '2', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' },
            shapes: [
                ['path', { d: 'M4 19.5A2.5 2.5 0 0 1 6.5 17H20' }],
                ['path', { d: 'M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z' }]
            ]
        },
        'chart': {
            attrs: { viewBox: '0 0 24 24', width: '22', height: '22', fill: 'none', stroke: 'currentColor', 'stroke-width': '2', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' },
            shapes: [
                ['line', { x1: '18', y1: '20', x2: '18', y2: '10' }],
                ['line', { x1: '12', y1: '20', x2: '12', y2: '4' }],
                ['line', { x1: '6', y1: '20', x2: '6', y2: '14' }]
            ]
        },
        'flask': {
            attrs: { viewBox: '0 0 24 24', width: '22', height: '22', fill: 'none', stroke: 'currentColor', 'stroke-width': '2', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' },
            shapes: [
                ['path', { d: 'M10 2v7.31L4.65 19.16A2 2 0 0 0 6.4 22h11.2a2 2 0 0 0 1.75-2.84L14 9.31V2' }],
                ['line', { x1: '8', y1: '2', x2: '16', y2: '2' }],
                ['line', { x1: '9', y1: '12', x2: '15', y2: '12' }]
            ]
        },
        'graduation-cap': {
            attrs: { viewBox: '0 0 24 24', width: '22', height: '22', fill: 'none', stroke: 'currentColor', 'stroke-width': '2', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' },
            shapes: [
                ['path', { d: 'M22 10v6M2 10l10-5 10 5-10 5z' }],
                ['path', { d: 'M6 12v5c3 3 9 3 12 0v-5' }]
            ]
        },
        'users': {
            attrs: { viewBox: '0 0 24 24', width: '22', height: '22', fill: 'none', stroke: 'currentColor', 'stroke-width': '2', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' },
            shapes: [
                ['path', { d: 'M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2' }],
                ['circle', { cx: '9', cy: '7', r: '4' }],
                ['path', { d: 'M23 21v-2a4 4 0 0 0-3-3.87' }],
                ['path', { d: 'M16 3.13a4 4 0 0 1 0 7.75' }]
            ]
        },
        'layout': {
            attrs: { viewBox: '0 0 24 24', width: '22', height: '22', fill: 'none', stroke: 'currentColor', 'stroke-width': '2', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' },
            shapes: [
                ['rect', { x: '3', y: '3', width: '18', height: '18', rx: '2' }],
                ['path', { d: 'M3 9h18M9 21V9' }]
            ]
        },
        'shield': {
            attrs: { viewBox: '0 0 24 24', width: '22', height: '22', fill: 'none', stroke: 'currentColor', 'stroke-width': '2', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' },
            shapes: [
                ['path', { d: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z' }]
            ]
        },
        'plus-circle': {
            attrs: { viewBox: '0 0 24 24', width: '22', height: '22', fill: 'none', stroke: 'currentColor', 'stroke-width': '2' },
            shapes: [
                ['circle', { cx: '12', cy: '12', r: '10' }],
                ['path', { d: 'M12 8v8M8 12h8' }]
            ]
        },
        'target': {
            attrs: { viewBox: '0 0 24 24', width: '22', height: '22', fill: 'none', stroke: 'currentColor', 'stroke-width': '2' },
            shapes: [
                ['circle', { cx: '12', cy: '12', r: '10' }],
                ['circle', { cx: '12', cy: '12', r: '3' }]
            ]
        },
        'star': {
            attrs: { viewBox: '0 0 24 24', width: '22', height: '22', fill: 'none', stroke: 'currentColor', 'stroke-width': '2' },
            shapes: [
                ['polygon', { points: '12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2' }]
            ]
        },
        'map-pin': {
            attrs: { viewBox: '0 0 24 24', width: '22', height: '22', fill: 'none', stroke: 'currentColor', 'stroke-width': '2' },
            shapes: [
                ['path', { d: 'M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z' }],
                ['circle', { cx: '12', cy: '10', r: '3' }]
            ]
        },
        'bus': {
            attrs: { viewBox: '0 0 24 24', width: '22', height: '22', fill: 'none', stroke: 'currentColor', 'stroke-width': '2' },
            shapes: [
                ['rect', { x: '1', y: '3', width: '22', height: '13', rx: '2' }],
                ['circle', { cx: '6', cy: '19', r: '2' }],
                ['circle', { cx: '18', cy: '19', r: '2' }]
            ]
        },
        'external-link': {
            attrs: { width: '13', height: '13', viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': '2.2', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'aria-hidden': 'true' },
            shapes: [
                ['path', { d: 'M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6' }],
                ['polyline', { points: '15 3 21 3 21 9' }],
                ['line', { x1: '10', y1: '14', x2: '21', y2: '3' }]
            ]
        },

        // Facility Thumb Banners (44x44)
        'facility-thumb-classrooms': {
            attrs: { viewBox: '0 0 24 24', width: '44', height: '44', fill: 'none', stroke: 'currentColor', 'stroke-width': '1.6' },
            shapes: [
                ['rect', { x: '3', y: '4', width: '18', height: '14', rx: '2' }],
                ['path', { d: 'M7 18v3M17 18v3M2 8h20' }]
            ]
        },
        'facility-thumb-science-labs': {
            attrs: { viewBox: '0 0 24 24', width: '44', height: '44', fill: 'none', stroke: 'currentColor', 'stroke-width': '1.6' },
            shapes: [
                ['path', { d: 'M10 2v7.31L4.65 19.16A2 2 0 0 0 6.4 22h11.2a2 2 0 0 0 1.75-2.84L14 9.31V2' }]
            ]
        },
        'facility-thumb-library': {
            attrs: { viewBox: '0 0 24 24', width: '44', height: '44', fill: 'none', stroke: 'currentColor', 'stroke-width': '1.6' },
            shapes: [
                ['path', { d: 'M4 19.5A2.5 2.5 0 0 1 6.5 17H20' }],
                ['path', { d: 'M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z' }]
            ]
        },
        'facility-thumb-computer': {
            attrs: { viewBox: '0 0 24 24', width: '44', height: '44', fill: 'none', stroke: 'currentColor', 'stroke-width': '1.6' },
            shapes: [
                ['rect', { x: '2', y: '3', width: '20', height: '14', rx: '2' }],
                ['line', { x1: '8', y1: '21', x2: '16', y2: '21' }],
                ['line', { x1: '12', y1: '17', x2: '12', y2: '21' }]
            ]
        },
        'facility-thumb-sports': {
            attrs: { viewBox: '0 0 24 24', width: '44', height: '44', fill: 'none', stroke: 'currentColor', 'stroke-width': '1.6' },
            shapes: [
                ['circle', { cx: '12', cy: '12', r: '10' }],
                ['path', { d: 'M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20' }]
            ]
        },
        'facility-thumb-transport': {
            attrs: { viewBox: '0 0 24 24', width: '44', height: '44', fill: 'none', stroke: 'currentColor', 'stroke-width': '1.6' },
            shapes: [
                ['rect', { x: '1', y: '3', width: '22', height: '13', rx: '2' }],
                ['circle', { cx: '6', cy: '19', r: '2' }],
                ['circle', { cx: '18', cy: '19', r: '2' }]
            ]
        },
        'facility-thumb-common-room': {
            attrs: { viewBox: '0 0 24 24', width: '44', height: '44', fill: 'none', stroke: 'currentColor', 'stroke-width': '1.6' },
            shapes: [
                ['path', { d: 'M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z' }]
            ]
        },
        'facility-thumb-cultural': {
            attrs: { viewBox: '0 0 24 24', width: '44', height: '44', fill: 'none', stroke: 'currentColor', 'stroke-width': '1.6' },
            shapes: [
                ['path', { d: 'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z' }]
            ]
        },

        // Facility Box Icons (20x20)
        'facility-icon-classrooms-home': {
            attrs: { viewBox: '0 0 24 24', width: '20', height: '20', fill: 'none', stroke: 'currentColor', 'stroke-width': '2' },
            shapes: [
                ['path', { d: 'M4 19.5A2.5 2.5 0 0 1 6.5 17H20' }]
            ]
        },
        'facility-icon-classrooms': {
            attrs: { viewBox: '0 0 24 24', width: '20', height: '20', fill: 'none', stroke: 'currentColor', 'stroke-width': '2' },
            shapes: [
                ['path', { d: 'M22 10v6M2 10l10-5 10 5-10 5z' }],
                ['path', { d: 'M6 12v5c3 3 9 3 12 0v-5' }]
            ]
        },
        'facility-icon-science-labs': {
            attrs: { viewBox: '0 0 24 24', width: '20', height: '20', fill: 'none', stroke: 'currentColor', 'stroke-width': '2' },
            shapes: [
                ['path', { d: 'M10 2v7.31L4.65 19.16A2 2 0 0 0 6.4 22h11.2a2 2 0 0 0 1.75-2.84L14 9.31V2' }]
            ]
        },
        'facility-icon-library': {
            attrs: { viewBox: '0 0 24 24', width: '20', height: '20', fill: 'none', stroke: 'currentColor', 'stroke-width': '2' },
            shapes: [
                ['path', { d: 'M4 19.5A2.5 2.5 0 0 1 6.5 17H20' }]
            ]
        },
        'facility-icon-computer': {
            attrs: { viewBox: '0 0 24 24', width: '20', height: '20', fill: 'none', stroke: 'currentColor', 'stroke-width': '2' },
            shapes: [
                ['rect', { x: '2', y: '3', width: '20', height: '14', rx: '2' }]
            ]
        },
        'facility-icon-sports': {
            attrs: { viewBox: '0 0 24 24', width: '20', height: '20', fill: 'none', stroke: 'currentColor', 'stroke-width': '2' },
            shapes: [
                ['circle', { cx: '12', cy: '12', r: '10' }]
            ]
        },
        'facility-icon-transport': {
            attrs: { viewBox: '0 0 24 24', width: '20', height: '20', fill: 'none', stroke: 'currentColor', 'stroke-width': '2' },
            shapes: [
                ['rect', { x: '1', y: '3', width: '22', height: '13', rx: '2' }]
            ]
        },
        'facility-icon-common-room': {
            attrs: { viewBox: '0 0 24 24', width: '20', height: '20', fill: 'none', stroke: 'currentColor', 'stroke-width': '2' },
            shapes: [
                ['path', { d: 'M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z' }]
            ]
        },
        'facility-icon-cultural': {
            attrs: { viewBox: '0 0 24 24', width: '20', height: '20', fill: 'none', stroke: 'currentColor', 'stroke-width': '2' },
            shapes: [
                ['polygon', { points: '12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2' }]
            ]
        },

        // Gallery Icons (52x52)
        'gallery-science-flask': {
            attrs: { viewBox: '0 0 24 24', width: '52', height: '52', fill: 'none', stroke: 'currentColor', 'stroke-width': '1.5', style: 'color: var(--color-terracotta);' },
            shapes: [
                ['path', { d: 'M10 2v7.31L4.65 19.16A2 2 0 0 0 6.4 22h11.2a2 2 0 0 0 1.75-2.84L14 9.31V2' }]
            ]
        },
        'gallery-classroom': {
            attrs: { viewBox: '0 0 24 24', width: '52', height: '52', fill: 'none', stroke: 'currentColor', 'stroke-width': '1.5', style: 'color: var(--color-terracotta);' },
            shapes: [
                ['rect', { x: '3', y: '4', width: '18', height: '14', rx: '2' }],
                ['path', { d: 'M7 18v3M17 18v3M2 8h20' }]
            ]
        },
        'gallery-star': {
            attrs: { viewBox: '0 0 24 24', width: '52', height: '52', fill: 'none', stroke: 'currentColor', 'stroke-width': '1.5', style: 'color: var(--color-terracotta);' },
            shapes: [
                ['path', { d: 'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z' }]
            ]
        },
        'gallery-labs': {
            attrs: { viewBox: '0 0 24 24', width: '52', height: '52', fill: 'none', stroke: 'currentColor', 'stroke-width': '1.5', style: 'color: var(--color-terracotta);' },
            shapes: [
                ['path', { d: 'M6 18h12M12 6v12' }]
            ]
        },
        'gallery-sports': {
            attrs: { viewBox: '0 0 24 24', width: '52', height: '52', fill: 'none', stroke: 'currentColor', 'stroke-width': '1.5', style: 'color: var(--color-terracotta);' },
            shapes: [
                ['circle', { cx: '12', cy: '12', r: '10' }],
                ['path', { d: 'M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20' }]
            ]
        },
        'gallery-library': {
            attrs: { viewBox: '0 0 24 24', width: '52', height: '52', fill: 'none', stroke: 'currentColor', 'stroke-width': '1.5', style: 'color: var(--color-terracotta);' },
            shapes: [
                ['path', { d: 'M4 19.5A2.5 2.5 0 0 1 6.5 17H20' }],
                ['path', { d: 'M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z' }]
            ]
        },

        // Campus Map Icons
        'campus-pin-badge': {
            attrs: { viewBox: '0 0 24 24', width: '20', height: '20', fill: 'none', stroke: 'currentColor', 'stroke-width': '2.2', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' },
            shapes: [
                ['path', { d: 'M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z' }],
                ['circle', { cx: '12', cy: '10', r: '3' }]
            ]
        },
        'campus-pin-inline': {
            attrs: { viewBox: '0 0 24 24', width: '16', height: '16', fill: 'none', stroke: 'currentColor', 'stroke-width': '2', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: 'info-inline-icon', 'aria-hidden': 'true' },
            shapes: [
                ['path', { d: 'M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z' }],
                ['circle', { cx: '12', cy: '10', r: '3' }]
            ]
        },
        'campus-directions': {
            attrs: { viewBox: '0 0 24 24', width: '18', height: '18', fill: 'none', stroke: 'currentColor', 'stroke-width': '2.2', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'aria-hidden': 'true' },
            shapes: [
                ['polygon', { points: '3 11 22 2 13 21 11 13 3 11' }]
            ]
        },

        // Academics Showcase Icons
        'academics-stream-big': {
            attrs: { viewBox: '0 0 24 24', width: '28', height: '28', fill: 'none', stroke: 'currentColor', 'stroke-width': '2' },
            shapes: [
                ['path', { d: 'M4 19.5A2.5 2.5 0 0 1 6.5 17H20' }],
                ['path', { d: 'M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z' }]
            ]
        },
        'academics-globe': {
            attrs: { viewBox: '0 0 24 24', width: '64', height: '64', fill: 'none', stroke: 'currentColor', 'stroke-width': '1.5', style: 'color: var(--color-terracotta); margin: 0 auto 1rem auto;' },
            shapes: [
                ['circle', { cx: '12', cy: '12', r: '10' }],
                ['path', { d: 'M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z' }],
                ['line', { x1: '2', y1: '12', x2: '22', y2: '12' }]
            ]
        }
    };

    function createSvgIcon(key) {
        const spec = ICON_SPECS[key];
        if (!spec) return null;
        const svg = document.createElementNS(SVG_NS, 'svg');
        Object.keys(spec.attrs).forEach(function (attr) {
            svg.setAttribute(attr, spec.attrs[attr]);
        });
        spec.shapes.forEach(function (shapeSpec) {
            const shape = document.createElementNS(SVG_NS, shapeSpec[0]);
            const attrs = shapeSpec[1];
            Object.keys(attrs).forEach(function (a) {
                shape.setAttribute(a, attrs[a]);
            });
            svg.appendChild(shape);
        });
        return svg;
    }

    function updatePageHeader(headerData) {
        if (!isObj(headerData)) return;
        const headerSection = document.getElementById('page-header');
        if (!headerSection) return;
        if (hasText(headerData.breadcrumb)) {
            const crumb = headerSection.querySelector('.breadcrumb-list [aria-current="page"]');
            if (crumb) crumb.textContent = headerData.breadcrumb;
        }
        if (hasText(headerData.title)) {
            const titleEl = document.getElementById('page-title');
            if (titleEl) titleEl.textContent = headerData.title;
        }
        if (hasText(headerData.subtitle)) {
            const subEl = headerSection.querySelector('.page-subtitle');
            if (subEl) subEl.textContent = headerData.subtitle;
        }
    }

    // -------------------------------------------------------------------------
    // 3. SHARED SITE CONFIG (Brand, Footer, Search Modal)
    // -------------------------------------------------------------------------

    function hydrateSiteConfig() {
        const cfg = window.FAJANDAR_SITE_CONFIG;
        if (!isObj(cfg)) return;

        // Header brand text, aria-label, page title & og:site_name
        if (isObj(cfg.institution)) {
            const brandLink = document.querySelector('.header-logo-brand');
            if (brandLink && hasText(cfg.institution.shortTitle) && hasText(cfg.institution.subtitle)) {
                const titleEl = brandLink.querySelector('.brand-title');
                const subEl = brandLink.querySelector('.brand-subtitle');
                if (titleEl) titleEl.textContent = cfg.institution.shortTitle;
                if (subEl) subEl.textContent = cfg.institution.subtitle;
            }
            if (hasText(cfg.institution.fullName)) {
                const fullName = cfg.institution.fullName.trim();
                if (brandLink) {
                    brandLink.setAttribute('aria-label', fullName);
                }
                const ogSite = document.querySelector('meta[property="og:site_name"]');
                if (ogSite) {
                    ogSite.setAttribute('content', fullName);
                }
                if (document.title && document.title.indexOf('FAJANDAR JUNIOR COLLEGE, VAHOOR') !== -1) {
                    document.title = document.title.replace('FAJANDAR JUNIOR COLLEGE, VAHOOR', fullName);
                } else if (document.title && document.title.indexOf(' | ') !== -1) {
                    const parts = document.title.split(' | ');
                    if (parts[1] === 'Official Website') {
                        document.title = fullName + ' | Official Website';
                    } else {
                        document.title = parts[0] + ' | ' + fullName;
                    }
                }
            }
        }

        // Footer
        const footer = document.getElementById('site-footer');
        if (footer && isObj(cfg.footer) && isObj(cfg.contact)) {
            const f = cfg.footer;
            const c = cfg.contact;
            const validFooter =
                hasText(f.aboutHeading) &&
                hasText(f.aboutText) &&
                hasText(c.location) &&
                hasText(f.quickLinksHeading) &&
                isNonEmptyArr(f.quickLinks) &&
                hasText(f.streamsHeading) &&
                isNonEmptyArr(f.streamLinks) &&
                hasText(f.supportHeading) &&
                hasText(c.phone) &&
                hasText(c.email) &&
                hasText(c.officeHours) &&
                hasText(f.copyrightText);

            if (validFooter && markHydrated(footer)) {
                const grid = footer.querySelector('.footer-main-grid');
                if (grid) {
                    const footerHeading = (hasText(f.aboutHeading) && (f.aboutHeading !== 'Fajandar Junior College' || !hasText(cfg.institution && cfg.institution.displayTitle)))
                        ? f.aboutHeading
                        : (cfg.institution && hasText(cfg.institution.displayTitle) ? cfg.institution.displayTitle : f.aboutHeading);
                    const col1 = el('div', 'footer-col');
                    col1.appendChild(el('h4', '', footerHeading));
                    col1.appendChild(el('p', 'footer-about-p', f.aboutText));
                    const locP = el('p', 'footer-contact-item');
                    locP.appendChild(el('strong', '', f.locationLabel || 'Location:'));
                    locP.appendChild(document.createTextNode(' ' + c.location));
                    col1.appendChild(locP);

                    function buildLinkCol(heading, links) {
                        const col = el('div', 'footer-col');
                        col.appendChild(el('h4', '', heading));
                        const ul = el('ul', 'footer-links-list');
                        links.forEach(function (item) {
                            if (!isObj(item) || !hasText(item.label)) return;
                            const href = safeHref(item.href);
                            if (!href) return;
                            const li = el('li');
                            const a = el('a', '', item.label);
                            a.setAttribute('href', href);
                            li.appendChild(a);
                            ul.appendChild(li);
                        });
                        col.appendChild(ul);
                        return col;
                    }

                    const col2 = buildLinkCol(f.quickLinksHeading, f.quickLinks);
                    const col3 = buildLinkCol(f.streamsHeading, f.streamLinks);

                    const col4 = el('div', 'footer-col');
                    col4.appendChild(el('h4', '', f.supportHeading));

                    function addContactLine(label, value) {
                        const p = el('p', 'footer-contact-item');
                        p.appendChild(el('strong', '', label));
                        p.appendChild(document.createTextNode(' ' + value));
                        col4.appendChild(p);
                    }
                    addContactLine(f.contactLabel || 'Contact:', c.phone);
                    addContactLine(f.emailLabel || 'Email:', c.email);
                    addContactLine(f.officeHoursLabel || 'Office Hours:', c.officeHours);

                    const ctaHref = safeHref(f.ctaHref);
                    if (ctaHref && hasText(f.ctaLabel)) {
                        const ctaWrap = el('div');
                        ctaWrap.style.marginTop = '1rem';
                        const ctaLink = el('a', 'btn btn-primary', f.ctaLabel);
                        ctaLink.setAttribute('href', ctaHref);
                        ctaLink.style.fontSize = '0.85rem';
                        ctaLink.style.padding = '0.5rem 1rem';
                        ctaWrap.appendChild(ctaLink);
                        col4.appendChild(ctaWrap);
                    }

                    clearAndAppend(grid, [col1, col2, col3, col4]);
                }

                const creditEl = footer.querySelector('.footer-credit-text');
                if (creditEl) {
                    creditEl.textContent = f.copyrightText;
                }
            }
        }

        // Search Modal
        const searchList = document.getElementById('search-results-list');
        const searchInput = document.getElementById('search-input-box');
        if (isObj(cfg.searchModal)) {
            if (searchInput && hasText(cfg.searchModal.placeholder)) {
                searchInput.setAttribute('placeholder', cfg.searchModal.placeholder);
            }
            if (searchList && isNonEmptyArr(cfg.searchModal.items) && markHydrated(searchList)) {
                const items = [];
                let allValid = true;
                cfg.searchModal.items.forEach(function (item) {
                    if (!isObj(item) || !hasText(item.title) || !isStr(item.description)) {
                        allValid = false;
                        return;
                    }
                    const href = safeHref(item.href);
                    if (!href) {
                        allValid = false;
                        return;
                    }
                    const a = el('a', 'search-result-item');
                    a.setAttribute('href', href);
                    a.appendChild(el('strong', '', item.title));
                    a.appendChild(document.createTextNode(' ' + item.description));
                    items.push(a);
                });
                if (allValid && items.length > 0) {
                    clearAndAppend(searchList, items);
                }
            }
        }
    }

    // -------------------------------------------------------------------------
    // 4. HOMEPAGE (index.html)
    // -------------------------------------------------------------------------

    const HOME_STREAM_THUMBS = {
        book: { src: 'assets/images/hero-stream-arts.jpg', alt: 'Books representing the Arts Stream' },
        chart: { src: 'assets/images/hero-stream-commerce.jpg', alt: 'Financial charts and calculator representing the Commerce Stream' },
        flask: { src: 'assets/images/hero-stream-science.jpg', alt: 'Laboratory flasks representing the Science Stream' }
    };

    const HOME_FEATURE_PHOTOS = {
        'graduation-cap': { src: 'assets/images/feature-quality-education.jpg', alt: 'Graduation cap and books representing Quality Education' },
        users: { src: 'assets/images/feature-experienced-faculty.jpg', alt: 'Teacher and students representing Experienced Faculty' },
        layout: { src: 'assets/images/feature-modern-facilities.jpg', alt: 'College building representing Modern Facilities' },
        shield: { src: 'assets/images/feature-safe-supportive.jpg', alt: 'Student safety shield representing Safe and Supportive environment' }
    };

    const HOME_STREAM_CARD_PHOTOS = {
        'arts-stream': { src: 'assets/images/stream-arts.jpg', alt: 'Books and library shelves representing the Arts Stream' },
        'commerce-stream': { src: 'assets/images/stream-commerce.jpg', alt: 'Financial charts and calculator representing the Commerce Stream' },
        'science-stream': { src: 'assets/images/stream-science.jpg', alt: 'Laboratory equipment and microscope representing the Science Stream' }
    };

    const HOME_FACILITY_PHOTOS = {
        classrooms: { src: 'assets/images/facility-classrooms.jpg', alt: 'Spacious Classrooms at Fajandar Junior College' },
        'science-labs': { src: 'assets/images/facility-science-labs.jpg', alt: 'Science Laboratories with practical apparatus' },
        library: { src: 'assets/images/facility-library.jpg', alt: 'College Library bookshelves and reading space' },
        computer: { src: 'assets/images/facility-computer.jpg', alt: 'Computer Facilities and digital learning lab' }
    };

    function createPhotoBox(wrapClass, imgClass, photoSpec) {
        if (!photoSpec) return null;
        const src = safeImgSrc(photoSpec.src);
        if (!src) return null;
        const wrap = el('div', wrapClass);
        const img = el('img', imgClass);
        img.setAttribute('src', src);
        img.setAttribute('alt', photoSpec.alt || '');
        wrap.appendChild(img);
        return wrap;
    }

    const ABOUT_BANNER_PHOTO = {
        src: 'assets/images/about-college-building.jpg',
        alt: 'Fajandar Junior College, Vahoor campus building'
    };

    const ABOUT_PILLAR_PHOTOS = {
        book: { src: 'assets/images/about-pillar-streams.jpg', alt: 'Books and library shelves representing Arts, Commerce and Science' },
        'plus-circle': { src: 'assets/images/about-pillar-student-centric.jpg', alt: 'Students studying together in a student-centric approach' },
        users: { src: 'assets/images/about-pillar-community.jpg', alt: 'Students planting trees together representing community focus' },
        'graduation-cap': { src: 'assets/images/about-pillar-excellence.jpg', alt: 'Trophy and books representing academic excellence' }
    };

    const ABOUT_VISION_PHOTOS = {
        vision: { src: 'assets/images/about-vision.jpg', alt: 'Scenic sunrise over hills representing Our Vision' },
        mission: { src: 'assets/images/about-mission.jpg', alt: 'Dart hitting bullseye target representing Our Mission' },
        objectives: { src: 'assets/images/about-objectives.jpg', alt: 'Wooden cubes with target, growth chart and graduation cap symbols representing Institutional Objectives' }
    };

    function hydrateHomeHeroAndCta() {
        const pages = window.FAJANDAR_PAGES;
        if (!isObj(pages) || !isObj(pages.home)) return;
        const home = pages.home;

        const heroSection = document.getElementById('hero-section');
        if (heroSection && isObj(home.hero) && markHydrated(heroSection)) {
            const h = home.hero;
            const validHero =
                hasText(h.badge) &&
                hasText(h.titleLine1) &&
                hasText(h.titleLine2) &&
                hasText(h.subtitle) &&
                hasText(h.description) &&
                isNonEmptyArr(h.quickCtas) &&
                isNonEmptyArr(h.streamCardItems) &&
                isNonEmptyArr(h.featurePills);

            if (validHero) {
                const badgeEl = heroSection.querySelector('.hero-badge');
                const headingEl = document.getElementById('hero-heading');
                const subEl = heroSection.querySelector('.hero-subtitle');
                const descEl = heroSection.querySelector('.hero-description');
                const ctaWrap = heroSection.querySelector('.hero-quick-ctas');
                const streamCard = heroSection.querySelector('.hero-stream-card');
                const featuresGrid = heroSection.querySelector('.hero-features-grid');

                if (badgeEl) badgeEl.textContent = h.badge;
                if (headingEl) {
                    clearAndAppend(headingEl, [
                        document.createTextNode(h.titleLine1),
                        document.createElement('br'),
                        document.createTextNode(h.titleLine2)
                    ]);
                }
                if (subEl) subEl.textContent = h.subtitle;
                if (descEl) descEl.textContent = h.description;

                if (ctaWrap) {
                    const ctas = h.quickCtas.map(function (cta) {
                        const href = safeHref(cta.href);
                        if (!href || !hasText(cta.label)) return null;
                        const a = el('a', cta.buttonClass || 'btn btn-secondary', cta.label);
                        a.setAttribute('href', href);
                        return a;
                    }).filter(Boolean);
                    if (ctas.length === h.quickCtas.length) clearAndAppend(ctaWrap, ctas);
                }

                if (streamCard) {
                    const streamLinks = h.streamCardItems.map(function (item) {
                        const href = safeHref(item.href);
                        if (!href || !hasText(item.titlePrefix) || !hasText(item.titleSuffix) || !hasText(item.subtitle)) return null;
                        const a = el('a', 'hero-stream-item');
                        a.setAttribute('href', href);

                        const thumbSpec = hasText(item.image)
                            ? { src: item.image, alt: item.imageAlt || (item.titlePrefix + ' ' + item.titleSuffix) }
                            : HOME_STREAM_THUMBS[item.iconKey];
                        const thumbNode = createPhotoBox('hero-stream-thumb', 'hero-stream-thumb-img', thumbSpec);
                        if (thumbNode) {
                            a.appendChild(thumbNode);
                        } else {
                            const iconBox = el('div', 'feature-icon-box');
                            const svg = createSvgIcon(item.iconKey || 'book');
                            if (svg) iconBox.appendChild(svg);
                            a.appendChild(iconBox);
                        }

                        const info = el('div', 'stream-item-info');
                        const h4 = el('h4');
                        h4.appendChild(document.createTextNode(item.titlePrefix + ' '));
                        h4.appendChild(el('span', '', item.titleSuffix));
                        info.appendChild(h4);
                        info.appendChild(el('span', '', item.subtitle));

                        a.appendChild(info);
                        return a;
                    }).filter(Boolean);
                    if (streamLinks.length === h.streamCardItems.length) clearAndAppend(streamCard, streamLinks);
                }

                if (featuresGrid) {
                    const pills = h.featurePills.map(function (pill) {
                        if (!hasText(pill.title) || !hasText(pill.description)) return null;
                        const card = el('div', 'feature-pill-card');
                        const photoSpec = hasText(pill.image)
                            ? { src: pill.image, alt: pill.imageAlt || pill.title }
                            : HOME_FEATURE_PHOTOS[pill.iconKey];
                        const photoNode = createPhotoBox('feature-pill-thumb', 'feature-pill-thumb-img', photoSpec);
                        if (photoNode) {
                            card.appendChild(photoNode);
                        } else {
                            const iconBox = el('div', 'feature-icon-box');
                            const svg = createSvgIcon(pill.iconKey || 'graduation-cap');
                            if (svg) iconBox.appendChild(svg);
                            card.appendChild(iconBox);
                        }
                        const textWrap = el('div');
                        textWrap.appendChild(el('h3', '', pill.title));
                        textWrap.appendChild(el('p', '', pill.description));
                        card.appendChild(textWrap);
                        return card;
                    }).filter(Boolean);
                    if (pills.length === h.featurePills.length) clearAndAppend(featuresGrid, pills);
                }
            }
        }

        const ctaBanner = document.querySelector('.cta-banner-section .glass-card');
        if (ctaBanner && isObj(home.ctaBanner) && markHydrated(ctaBanner)) {
            const b = home.ctaBanner;
            const pHref = isObj(b.primaryButton) ? safeHref(b.primaryButton.href) : '';
            const sHref = isObj(b.secondaryButton) ? safeHref(b.secondaryButton.href) : '';
            if (hasText(b.title) && hasText(b.description) && pHref && sHref && hasText(b.primaryButton.label) && hasText(b.secondaryButton.label)) {
                const h2 = el('h2', '', b.title);
                h2.style.marginBottom = '0.75rem';
                const p = el('p', '', b.description);
                p.style.maxWidth = '650px';
                p.style.margin = '0 auto 1.75rem auto';
                p.style.color = 'var(--color-text-muted)';
                const btnWrap = el('div');
                btnWrap.style.display = 'flex';
                btnWrap.style.gap = '1rem';
                btnWrap.style.justifyContent = 'center';
                btnWrap.style.flexWrap = 'wrap';
                const btn1 = el('a', 'btn btn-primary', b.primaryButton.label);
                btn1.setAttribute('href', pHref);
                const btn2 = el('a', 'btn btn-secondary', b.secondaryButton.label);
                btn2.setAttribute('href', sHref);
                btnWrap.appendChild(btn1);
                btnWrap.appendChild(btn2);
                clearAndAppend(ctaBanner, [h2, p, btnWrap]);
            }
        }
    }

    function hydrateHomeNotices() {
        const noticesSection = document.getElementById('notices-section');
        const data = window.FAJANDAR_NOTICES;
        if (!noticesSection || !isObj(data) || !isNonEmptyArr(data.items)) return;
        if (!markHydrated(noticesSection)) return;

        const listEl = noticesSection.querySelector('.notices-list');
        if (!listEl) return;

        const nodes = [];
        for (let i = 0; i < data.items.length; i++) {
            const item = data.items[i];
            if (!isObj(item) || !hasText(item.tag) || !hasText(item.title) || !hasText(item.date)) {
                console.warn('[Data Renderer] Invalid notice entry skipped validation; keeping fallback.');
                return;
            }
            const hasDetails = hasText(item.description) || hasText(item.linkUrl);
            const li = el('li', 'notice-item');

            if (!hasDetails) {
                li.appendChild(el('span', 'notice-tag', item.tag));
                li.appendChild(el('h3', 'notice-title', item.title));
                li.appendChild(el('p', 'notice-date', item.date));
            } else {
                li.style.alignItems = 'flex-start';
                const tagEl = el('span', 'notice-tag', item.tag);
                tagEl.style.marginTop = '0.15rem';
                li.appendChild(tagEl);

                const contentDiv = el('div', 'notice-content');
                contentDiv.style.flex = '1';
                contentDiv.style.minWidth = '0';
                contentDiv.style.display = 'flex';
                contentDiv.style.flexDirection = 'column';
                contentDiv.style.gap = '0.45rem';

                const topRow = el('div');
                topRow.style.display = 'flex';
                topRow.style.justifyContent = 'space-between';
                topRow.style.alignItems = 'baseline';
                topRow.style.gap = '1rem';
                topRow.style.flexWrap = 'wrap';

                const h3 = el('h3', 'notice-title', item.title);
                h3.style.margin = '0';
                const dateP = el('p', 'notice-date', item.date);
                dateP.style.margin = '0';
                dateP.style.whiteSpace = 'nowrap';
                topRow.appendChild(h3);
                topRow.appendChild(dateP);
                contentDiv.appendChild(topRow);

                if (hasText(item.description)) {
                    const descP = el('p', '', item.description);
                    descP.style.margin = '0';
                    descP.style.fontSize = '0.88rem';
                    descP.style.lineHeight = '1.55';
                    descP.style.color = 'var(--color-text-main, #3d352e)';
                    contentDiv.appendChild(descP);
                }

                const linkHref = safeHref(item.linkUrl);
                if (linkHref && hasText(item.linkLabel)) {
                    const btnDiv = el('div');
                    btnDiv.style.marginTop = '0.25rem';
                    const a = el('a', 'btn-enquire');
                    a.setAttribute('href', linkHref);
                    if (item.openInNewTab) {
                        a.setAttribute('target', '_blank');
                        a.setAttribute('rel', 'noopener noreferrer');
                    }
                    a.style.padding = '0.38rem 0.95rem';
                    a.style.fontSize = '0.82rem';
                    a.style.display = 'inline-flex';
                    a.style.alignItems = 'center';
                    a.style.gap = '0.45rem';
                    a.style.width = 'auto';
                    a.appendChild(el('span', '', item.linkLabel));
                    const extIcon = createSvgIcon('external-link');
                    if (extIcon) a.appendChild(extIcon);
                    btnDiv.appendChild(a);
                    contentDiv.appendChild(btnDiv);
                }
                li.appendChild(contentDiv);
            }
            nodes.push(li);
        }

        if (hasText(data.sectionTitle)) {
            const h2 = document.getElementById('notices-heading');
            if (h2) h2.textContent = data.sectionTitle;
        }
        if (hasText(data.sectionSubtitle)) {
            const sub = noticesSection.querySelector('.section-subtitle');
            if (sub) sub.textContent = data.sectionSubtitle;
        }
        clearAndAppend(listEl, nodes);
    }

    function hydrateHomeStreams() {
        const streamsSection = document.getElementById('streams-overview');
        const data = window.FAJANDAR_ACADEMICS;
        if (!streamsSection || !isObj(data) || !isNonEmptyArr(data.streams)) return;
        if (!markHydrated(streamsSection)) return;

        const grid = streamsSection.querySelector('.values-grid');
        if (!grid) return;

        const cards = [];
        for (let i = 0; i < data.streams.length; i++) {
            const st = data.streams[i];
            if (!isObj(st) || !hasText(st.id) || !hasText(st.badgeLabel) || !hasText(st.homeTitle) || !hasText(st.homeDescription) || !hasText(st.homeStandards) || !hasText(st.homeCtaLabel)) {
                return;
            }
            const article = el('article', 'glass-card');
            if (hasText(st.homeCardId)) article.id = st.homeCardId;

            const streamPhotoSpec = hasText(st.homeImage)
                ? { src: st.homeImage, alt: st.homeImageAlt || st.homeTitle }
                : HOME_STREAM_CARD_PHOTOS[st.id];
            const streamPhotoNode = createPhotoBox('stream-card-photo', 'stream-card-photo-img', streamPhotoSpec);
            if (streamPhotoNode) article.appendChild(streamPhotoNode);

            article.appendChild(el('span', 'facility-tag ' + (st.badgeClass || ''), st.badgeLabel));
            article.appendChild(el('h3', '', st.homeTitle));
            article.appendChild(el('p', '', st.homeDescription));

            const stdP = el('p');
            stdP.appendChild(el('strong', '', 'Standards:'));
            stdP.appendChild(document.createTextNode(' ' + st.homeStandards));
            article.appendChild(stdP);

            const btnWrap = el('div');
            btnWrap.style.marginTop = '1.25rem';
            const link = el('a', 'btn btn-outline', st.homeCtaLabel);
            link.setAttribute('href', 'academics.html#' + st.id);
            btnWrap.appendChild(link);
            article.appendChild(btnWrap);

            cards.push(article);
        }

        if (isObj(data.homeSection)) {
            const heading = document.getElementById('streams-heading');
            const sub = streamsSection.querySelector('.section-subtitle');
            if (heading && hasText(data.homeSection.title)) heading.textContent = data.homeSection.title;
            if (sub && hasText(data.homeSection.subtitle)) sub.textContent = data.homeSection.subtitle;
        }
        clearAndAppend(grid, cards);
    }

    function buildFacilitySummaryCard(item, isHomePage) {
        const card = el('div', 'facility-card-item');
        const thumb = el('div', 'facility-thumb-banner');
        const homePhotoSpec = isHomePage
            ? (hasText(item.homeImage)
                ? { src: item.homeImage, alt: item.homeImageAlt || (item.homeTitle || item.title) }
                : HOME_FACILITY_PHOTOS[item.iconKey])
            : null;
        const homePhotoSrc = homePhotoSpec ? safeImgSrc(homePhotoSpec.src) : '';
        if (homePhotoSrc) {
            thumb.classList.add('has-photo');
            const thumbImg = el('img', 'facility-thumb-img');
            thumbImg.setAttribute('src', homePhotoSrc);
            thumbImg.setAttribute('alt', homePhotoSpec.alt || '');
            thumb.appendChild(thumbImg);
        } else {
            const thumbSvg = createSvgIcon('facility-thumb-' + item.iconKey);
            if (thumbSvg) thumb.appendChild(thumbSvg);
        }

        const content = el('div', 'facility-card-content');
        const headerRow = el('div', 'facility-header-row');
        const iconBox = el('div', 'facility-icon-box');
        const iconKey = (isHomePage && item.iconKey === 'classrooms')
            ? 'facility-icon-classrooms-home'
            : 'facility-icon-' + item.iconKey;
        const smallSvg = createSvgIcon(iconKey);
        if (smallSvg) iconBox.appendChild(smallSvg);

        headerRow.appendChild(iconBox);
        headerRow.appendChild(el('span', 'facility-arrow', '→'));

        const titleText = isHomePage ? (item.homeTitle || item.title) : item.title;
        const descText = isHomePage ? (item.homeDescription || item.description) : item.description;

        content.appendChild(headerRow);
        content.appendChild(el('h3', '', titleText));
        content.appendChild(el('p', '', descText));

        card.appendChild(thumb);
        card.appendChild(content);
        return card;
    }

    function hydrateHomeFacilities() {
        const facSection = document.getElementById('facilities-summary');
        const data = window.FAJANDAR_FACILITIES;
        if (!facSection || !isObj(data) || !isNonEmptyArr(data.summaryCards)) return;
        if (!markHydrated(facSection)) return;

        const grid = facSection.querySelector('.facilities-grid-4col');
        if (!grid) return;

        const homeCards = data.summaryCards.filter(function (c) { return isObj(c) && c.showOnHome; });
        if (!homeCards.length) return;

        const nodes = [];
        for (let i = 0; i < homeCards.length; i++) {
            const c = homeCards[i];
            if (!hasText(c.iconKey) || !hasText(c.homeTitle || c.title) || !hasText(c.homeDescription || c.description)) {
                return;
            }
            nodes.push(buildFacilitySummaryCard(c, true));
        }

        if (isObj(data.homeSection)) {
            const heading = document.getElementById('facilities-summary-heading');
            const sub = facSection.querySelector('.section-subtitle');
            const ctaBtn = facSection.querySelector('a.btn.btn-primary');
            if (heading && hasText(data.homeSection.title)) heading.textContent = data.homeSection.title;
            if (sub && hasText(data.homeSection.subtitle)) sub.textContent = data.homeSection.subtitle;
            if (ctaBtn && hasText(data.homeSection.ctaLabel)) {
                ctaBtn.textContent = data.homeSection.ctaLabel;
                const href = safeHref(data.homeSection.ctaHref);
                if (href) ctaBtn.setAttribute('href', href);
            }
        }
        clearAndAppend(grid, nodes);
    }

    // -------------------------------------------------------------------------
    // 5. ABOUT PAGE (about.html)
    // -------------------------------------------------------------------------

    function hydrateAboutPage() {
        const overviewSec = document.querySelector('.about-overview-section');
        if (!overviewSec) return;
        const pages = window.FAJANDAR_PAGES;
        if (!isObj(pages) || !isObj(pages.about)) return;
        const about = pages.about;

        updatePageHeader(about.pageHeader);

        if (isObj(about.institution) && markHydrated(overviewSec)) {
            const instCard = overviewSec.querySelector('.institution-card');
            const inst = about.institution;
            if (instCard && hasText(inst.title) && isNonEmptyArr(inst.paragraphs)) {
                const instNodes = [el('h3', '', inst.title)];
                inst.paragraphs.forEach(function (para) {
                    if (hasText(para)) instNodes.push(el('p', '', para));
                });
                const btnHref = safeHref(inst.buttonHref);
                if (btnHref && hasText(inst.buttonLabel)) {
                    const btnWrap = el('div');
                    btnWrap.style.marginTop = '0.5rem';
                    const a = el('a', 'btn btn-primary', inst.buttonLabel);
                    a.setAttribute('href', btnHref);
                    btnWrap.appendChild(a);
                    instNodes.push(btnWrap);
                }
                clearAndAppend(instCard, instNodes);
            }

            const bannerVisual = overviewSec.querySelector('.about-banner-visual');
            if (bannerVisual) {
                const bannerSrc = safeImgSrc(inst.bannerImage || ABOUT_BANNER_PHOTO.src);
                if (bannerSrc) {
                    let bannerImg = bannerVisual.querySelector('.about-banner-photo');
                    if (!bannerImg) {
                        bannerImg = el('img', 'about-banner-photo');
                        bannerVisual.insertBefore(bannerImg, bannerVisual.firstChild);
                    }
                    bannerImg.setAttribute('src', bannerSrc);
                    bannerImg.setAttribute('alt', inst.bannerImageAlt || ABOUT_BANNER_PHOTO.alt);
                }
            }

            const bannerBadge = overviewSec.querySelector('.about-banner-visual .banner-badge');
            if (bannerBadge && hasText(inst.bannerBadge)) {
                bannerBadge.textContent = inst.bannerBadge;
            }

            const pillarsGrid = overviewSec.querySelector('.about-pillars-grid');
            if (pillarsGrid && isNonEmptyArr(about.pillars)) {
                const pillarNodes = about.pillars.map(function (p) {
                    if (!isObj(p) || !hasText(p.title) || !hasText(p.description)) return null;
                    const card = el('div', 'pillar-card');
                    const thumbSpec = safeImgSrc(p.image)
                        ? { src: p.image, alt: p.imageAlt || p.title }
                        : ABOUT_PILLAR_PHOTOS[p.iconKey];
                    const thumbNode = createPhotoBox('pillar-thumb', 'pillar-thumb-img', thumbSpec);
                    if (thumbNode) {
                        card.appendChild(thumbNode);
                    } else {
                        const iconBox = el('div', 'feature-icon-box');
                        const svg = createSvgIcon(p.iconKey || 'book');
                        if (svg) iconBox.appendChild(svg);
                        card.appendChild(iconBox);
                    }
                    const textDiv = el('div');
                    textDiv.appendChild(el('h4', '', p.title));
                    textDiv.appendChild(el('p', '', p.description));
                    card.appendChild(textDiv);
                    return card;
                }).filter(Boolean);
                if (pillarNodes.length === about.pillars.length) clearAndAppend(pillarsGrid, pillarNodes);
            }
        }

        const vmSec = document.getElementById('vision-mission');
        if (vmSec && isObj(about.visionMission) && isNonEmptyArr(about.visionMission.cards) && markHydrated(vmSec)) {
            const vm = about.visionMission;
            const vmGrid = vmSec.querySelector('.values-grid');
            if (vmGrid) {
                const vmCards = vm.cards.map(function (cardData) {
                    if (!isObj(cardData) || !hasText(cardData.title)) return null;
                    const card = el('div', 'value-card');
                    const photoSpec = safeImgSrc(cardData.image)
                        ? { src: cardData.image, alt: cardData.imageAlt || cardData.title }
                        : ABOUT_VISION_PHOTOS[cardData.id];
                    const photoNode = createPhotoBox('value-card-photo', 'value-card-photo-img', photoSpec);
                    if (photoNode) card.appendChild(photoNode);
                    const iconBox = el('div', 'feature-icon-box');
                    iconBox.style.marginBottom = '1.25rem';
                    const svg = createSvgIcon(cardData.iconKey || 'target');
                    if (svg) iconBox.appendChild(svg);
                    card.appendChild(iconBox);
                    card.appendChild(el('h3', '', cardData.title));

                    if (hasText(cardData.placeholderTag)) {
                        const tagP = el('p', '', cardData.placeholderTag);
                        tagP.style.fontSize = '0.88rem';
                        tagP.style.color = 'var(--color-terracotta)';
                        tagP.style.fontWeight = '600';
                        card.appendChild(tagP);
                    }
                    if (hasText(cardData.paragraph)) {
                        card.appendChild(el('p', '', cardData.paragraph));
                    }
                    if (isNonEmptyArr(cardData.bullets)) {
                        const ul = el('ul');
                        ul.style.listStyle = 'disc inside';
                        ul.style.fontSize = '0.92rem';
                        ul.style.color = 'var(--color-text-muted)';
                        ul.style.lineHeight = '1.7';
                        cardData.bullets.forEach(function (b) {
                            if (hasText(b)) ul.appendChild(el('li', '', b));
                        });
                        card.appendChild(ul);
                    }
                    return card;
                }).filter(Boolean);
                if (vmCards.length === vm.cards.length) {
                    const heading = document.getElementById('vision-mission-heading');
                    const sub = vmSec.querySelector('.section-subtitle');
                    if (heading && hasText(vm.title)) heading.textContent = vm.title;
                    if (sub && hasText(vm.subtitle)) sub.textContent = vm.subtitle;
                    clearAndAppend(vmGrid, vmCards);
                }
            }
        }

        const pmCard = document.querySelector('#principal-message .glass-card');
        if (pmCard && isObj(about.principalMessage) && markHydrated(pmCard)) {
            const pm = about.principalMessage;
            if (hasText(pm.name) && hasText(pm.roleLine) && hasText(pm.quoteText)) {
                const row = el('div');
                row.style.display = 'flex';
                row.style.gap = '2rem';
                row.style.alignItems = 'center';
                row.style.flexWrap = 'wrap';

                const photoSrc = safeImgSrc(pm.photo || 'assets/images/about-principal-photo.png');
                let avatar;
                if (photoSrc) {
                    avatar = el('img', 'principal-avatar-photo');
                    avatar.setAttribute('src', photoSrc);
                    avatar.setAttribute('alt', pm.photoAlt || 'Principal of Fajandar Junior College, Vahoor');
                } else {
                    avatar = el('div', 'staff-avatar-placeholder', pm.avatarInitial || 'P');
                    avatar.style.width = '90px';
                    avatar.style.height = '90px';
                    avatar.style.fontSize = '2rem';
                    avatar.style.flexShrink = '0';
                    avatar.style.marginBottom = '0';
                }

                const body = el('div');
                body.style.flex = '1';
                body.style.minWidth = '260px';
                body.appendChild(el('span', 'facility-tag', pm.tag || "Principal's Desk"));
                const h2 = el('h2', '', pm.name);
                h2.style.marginBottom = '0.25rem';
                body.appendChild(h2);

                const roleP = el('p', '', pm.roleLine);
                roleP.style.fontWeight = '600';
                roleP.style.color = 'var(--color-terracotta)';
                roleP.style.marginBottom = '0.75rem';
                body.appendChild(roleP);

                const quoteP = el('p');
                quoteP.style.fontStyle = 'italic';
                quoteP.style.color = 'var(--color-text-muted)';
                quoteP.style.lineHeight = '1.7';
                quoteP.style.fontSize = '1rem';
                if (hasText(pm.quotePlaceholder)) {
                    quoteP.appendChild(document.createTextNode('"' + pm.quotePlaceholder));
                    quoteP.appendChild(document.createElement('br'));
                    quoteP.appendChild(document.createTextNode(pm.quoteText + '"'));
                } else {
                    quoteP.appendChild(document.createTextNode('"' + pm.quoteText + '"'));
                }
                body.appendChild(quoteP);

                row.appendChild(avatar);
                row.appendChild(body);
                clearAndAppend(pmCard, [row]);
            }
        }
    }

    // -------------------------------------------------------------------------
    // 6. ACADEMICS PAGE (academics.html)
    // -------------------------------------------------------------------------

    const ACADEMICS_OVERVIEW_PHOTOS = {
        arts: {
            src: 'assets/images/academics-overview-arts.jpg',
            alt: 'Stack of History, Political Science, and Sociology textbooks beside an open book, notebook, and pen'
        },
        hsc: {
            src: 'assets/images/academics-overview-hsc.jpg',
            alt: 'Stacked HSC textbooks with study notes, pen stand, and tabletop globe'
        }
    };

    const ACADEMICS_CURRICULUM_PHOTOS = {
        'arts-stream': {
            src: 'assets/images/academics-curriculum-arts.jpg',
            alt: 'Open humanities book with reading glasses beside library bookshelves'
        },
        'commerce-stream': {
            src: 'assets/images/academics-curriculum-commerce.jpg',
            alt: 'Desktop calculator, financial chart sheets, pen, coffee mug, and laptop displaying bar graphs'
        },
        'science-stream': {
            src: 'assets/images/academics-curriculum-science.jpg',
            alt: 'Optical microscope beside Physics, Chemistry, and Biology textbooks, conical flask, and test tubes'
        }
    };

    function hydrateAcademicsPage() {
        const showcaseSec = document.querySelector('.academics-showcase-section');
        if (!showcaseSec) return;
        const data = window.FAJANDAR_ACADEMICS;
        if (!isObj(data)) return;

        updatePageHeader(data.pageHeader);

        if (markHydrated(showcaseSec) && isObj(data.showcase) && isNonEmptyArr(data.streams)) {
            const tabsNav = showcaseSec.querySelector('.academics-tabs-nav');
            if (tabsNav) {
                const tabLinks = data.streams.map(function (st, idx) {
                    if (!hasText(st.id) || !hasText(st.tabLabel)) return null;
                    const a = el('a', idx === 0 ? 'tab-pill-btn active' : 'tab-pill-btn', st.tabLabel);
                    a.setAttribute('href', '#' + st.id);
                    return a;
                }).filter(Boolean);
                if (isObj(data.regulations) && hasText(data.regulations.id) && hasText(data.regulations.tabLabel)) {
                    const regTab = el('a', 'tab-pill-btn', data.regulations.tabLabel);
                    regTab.setAttribute('href', '#' + data.regulations.id);
                    tabLinks.push(regTab);
                }
                if (tabLinks.length > 0) clearAndAppend(tabsNav, tabLinks);
            }

            const showcaseGrid = showcaseSec.querySelector('.academics-showcase-grid');
            const sc = data.showcase;
            if (showcaseGrid && isObj(sc.featuredStream) && isObj(sc.visualFrame) && isNonEmptyArr(sc.highlights)) {
                const fs = sc.featuredStream;
                const pHref = isObj(fs.primaryButton) ? safeHref(fs.primaryButton.href) : '';
                const sHref = isObj(fs.secondaryButton) ? safeHref(fs.secondaryButton.href) : '';

                if (hasText(fs.title) && hasText(fs.tag) && hasText(fs.description) && pHref && sHref) {
                    const leftCard = el('div', 'stream-primary-card');
                    const artsPhotoSpec = hasText(fs.image)
                        ? { src: fs.image, alt: fs.imageAlt || fs.title }
                        : ACADEMICS_OVERVIEW_PHOTOS.arts;
                    const artsBanner = createPhotoBox('stream-card-banner', 'stream-card-banner-img', artsPhotoSpec);
                    if (artsBanner) leftCard.appendChild(artsBanner);

                    const headerRow = el('div', 'stream-card-header-row');
                    const bigIcon = el('div', 'stream-big-icon');
                    const bookSvg = createSvgIcon('academics-stream-big');
                    if (bookSvg) bigIcon.appendChild(bookSvg);
                    headerRow.appendChild(bigIcon);

                    const titleGroup = el('div', 'stream-card-title-group');
                    titleGroup.appendChild(el('h3', '', fs.title));
                    titleGroup.appendChild(el('span', 'stream-discipline-tag', fs.tag));
                    headerRow.appendChild(titleGroup);
                    leftCard.appendChild(headerRow);

                    leftCard.appendChild(el('p', '', fs.description));
                    const actions = el('div', 'stream-actions');
                    const b1 = el('a', 'btn btn-primary', fs.primaryButton.label || 'View Subjects →');
                    b1.setAttribute('href', pHref);
                    const b2 = el('a', 'btn btn-secondary', fs.secondaryButton.label || 'Option Structure');
                    b2.setAttribute('href', sHref);
                    actions.appendChild(b1);
                    actions.appendChild(b2);
                    leftCard.appendChild(actions);

                    const midCard = el('div', 'stream-visual-frame');
                    const hscPhotoSpec = hasText(sc.visualFrame.image)
                        ? { src: sc.visualFrame.image, alt: sc.visualFrame.imageAlt || sc.visualFrame.title }
                        : ACADEMICS_OVERVIEW_PHOTOS.hsc;
                    const hscPhotoBox = createPhotoBox('stream-visual-photo', 'stream-visual-photo-img', hscPhotoSpec);
                    if (hscPhotoBox) midCard.appendChild(hscPhotoBox);

                    const midBody = el('div', 'stream-visual-body');
                    const globeBadge = el('div', 'stream-visual-globe-badge');
                    const globeSvg = createSvgIcon('academics-globe');
                    if (globeSvg) {
                        globeSvg.setAttribute('width', '40');
                        globeSvg.setAttribute('height', '40');
                        globeSvg.style.margin = '0';
                        globeBadge.appendChild(globeSvg);
                    }
                    midBody.appendChild(globeBadge);
                    midBody.appendChild(el('h4', 'stream-visual-title', sc.visualFrame.title || 'Comprehensive HSC Curriculum'));
                    midBody.appendChild(el('p', 'stream-visual-subtitle', sc.visualFrame.subtitle || 'Maharashtra State Board Aligned'));
                    midCard.appendChild(midBody);

                    const rightCard = el('div', 'stream-highlights-card');
                    rightCard.appendChild(el('h4', '', sc.highlightsHeading || 'Key Highlights'));
                    const hList = el('div', 'highlights-list');
                    sc.highlights.forEach(function (h) {
                        if (!isObj(h) || !hasText(h.text)) return;
                        const row = el('div', 'highlight-row');
                        row.appendChild(el('div', 'dot-icon', '✓'));
                        const p = el('p');
                        if (hasText(h.lead)) {
                            p.appendChild(el('strong', '', h.lead));
                            p.appendChild(document.createTextNode(' ' + h.text));
                        } else {
                            p.textContent = h.text;
                        }
                        row.appendChild(p);
                        hList.appendChild(row);
                    });
                    rightCard.appendChild(hList);

                    clearAndAppend(showcaseGrid, [leftCard, midCard, rightCard]);
                }
            }
        }

        const detailsSec = document.querySelector('.stream-details-section .section-container');
        if (detailsSec && isNonEmptyArr(data.streams) && isObj(data.regulations) && markHydrated(detailsSec)) {
            const detailNodes = [];
            let validAll = true;

            data.streams.forEach(function (st) {
                if (!isObj(st) || !hasText(st.id) || !hasText(st.curriculumTitle) || !hasText(st.curriculumDescription) || !isNonEmptyArr(st.subjectGroups)) {
                    validAll = false;
                    return;
                }
                const photoSpec = hasText(st.curriculumImage)
                    ? { src: st.curriculumImage, alt: st.curriculumImageAlt || st.curriculumTitle }
                    : ACADEMICS_CURRICULUM_PHOTOS[st.id];
                const photoFrame = createPhotoBox('curriculum-photo-frame', 'curriculum-photo-img', photoSpec);

                const card = el('div', photoFrame ? 'curriculum-card curriculum-card-media' : 'curriculum-card');
                card.id = st.id;

                if (photoFrame) {
                    const mediaCol = el('div', 'curriculum-media-col');
                    mediaCol.appendChild(photoFrame);
                    card.appendChild(mediaCol);
                }

                const contentCol = el('div', 'curriculum-content-col');
                const hdr = el('header', 'section-header');
                hdr.style.textAlign = 'left';
                hdr.style.marginBottom = '1.5rem';
                hdr.appendChild(el('span', 'facility-tag ' + (st.badgeClass || ''), st.badgeLabel || ''));
                hdr.appendChild(el('h2', '', st.curriculumTitle));
                contentCol.appendChild(hdr);

                const descP = el('p', 'curriculum-description', st.curriculumDescription);
                descP.style.marginBottom = '1.5rem';
                contentCol.appendChild(descP);

                const subGrid = el('div', 'subject-grid');
                if (hasText(st.subjectsGridId)) subGrid.id = st.subjectsGridId;

                st.subjectGroups.forEach(function (grp) {
                    if (!isObj(grp) || !hasText(grp.title) || !isNonEmptyArr(grp.items)) {
                        validAll = false;
                        return;
                    }
                    const box = el('div', 'subject-group-box');
                    box.appendChild(el('h4', '', grp.title));
                    const ul = el('ul', 'subject-list');
                    grp.items.forEach(function (subj) {
                        if (hasText(subj)) ul.appendChild(el('li', '', subj));
                    });
                    box.appendChild(ul);
                    subGrid.appendChild(box);
                });

                contentCol.appendChild(subGrid);
                card.appendChild(contentCol);
                detailNodes.push(card);
            });

            const reg = data.regulations;
            if (!hasText(reg.id) || !hasText(reg.title) || !isNonEmptyArr(reg.groups)) {
                validAll = false;
            } else {
                const regCard = el('div', 'curriculum-card');
                regCard.id = reg.id;
                const regHdr = el('header', 'section-header');
                regHdr.style.textAlign = 'left';
                regHdr.style.marginBottom = '1.5rem';
                regHdr.appendChild(el('span', 'facility-tag', reg.tag || 'Institutional Guidelines'));
                regHdr.appendChild(el('h2', '', reg.title));
                regCard.appendChild(regHdr);

                const regGrid = el('div', 'subject-grid');
                reg.groups.forEach(function (grp) {
                    if (!isObj(grp) || !hasText(grp.title) || !isNonEmptyArr(grp.items)) {
                        validAll = false;
                        return;
                    }
                    const box = el('div', 'subject-group-box');
                    box.appendChild(el('h4', '', grp.title));
                    const ul = el('ul', 'subject-list');
                    grp.items.forEach(function (item) {
                        if (hasText(item)) ul.appendChild(el('li', '', item));
                    });
                    box.appendChild(ul);
                    regGrid.appendChild(box);
                });
                regCard.appendChild(regGrid);
                detailNodes.push(regCard);
            }

            if (validAll && detailNodes.length > 0) {
                clearAndAppend(detailsSec, detailNodes);
            }
        }
    }

    // -------------------------------------------------------------------------
    // 7. STAFF PAGE (staff.html)
    // -------------------------------------------------------------------------

    const DEPT_BADGE_STYLES = {
        arts: {
            tagBg: 'var(--color-arts-bg)',
            tagColor: 'var(--color-arts-primary)',
            tagBorder: 'var(--color-arts-border)',
            accentBorder: '',
            noteBg: '',
            noteBorder: '',
            noteStrong: ''
        },
        commerce: {
            tagBg: 'var(--color-commerce-bg)',
            tagColor: 'var(--color-commerce-primary)',
            tagBorder: 'var(--color-commerce-border)',
            accentBorder: '',
            noteBg: '',
            noteBorder: '',
            noteStrong: ''
        },
        science: {
            tagBg: 'var(--color-science-bg)',
            tagColor: 'var(--color-science-primary)',
            tagBorder: 'var(--color-science-border)',
            accentBorder: '',
            noteBg: '',
            noteBorder: '',
            noteStrong: ''
        },
        english: {
            tagBg: 'rgba(230,235,255,0.90)',
            tagColor: '#3a4a9a',
            tagBorder: 'rgba(58,74,154,0.32)',
            accentBorder: '#3a4a9a',
            noteBg: 'rgba(230,235,255,0.40)',
            noteBorder: '3px solid rgba(58,74,154,0.40)',
            noteStrong: '#3a4a9a'
        },
        it: {
            tagBg: 'rgba(240,230,255,0.90)',
            tagColor: '#6b35a0',
            tagBorder: 'rgba(107,53,160,0.32)',
            accentBorder: '#6b35a0',
            noteBg: 'rgba(240,230,255,0.40)',
            noteBorder: '3px solid rgba(107,53,160,0.40)',
            noteStrong: '#6b35a0',
            placeholderBg: 'linear-gradient(135deg, #ecdeff, #dcccf7)'
        }
    };

    function hydrateStaffPage() {
        const staffSec = document.querySelector('.staff-directory-section .section-container');
        if (!staffSec) return;
        const data = window.FAJANDAR_STAFF;
        if (!isObj(data)) return;

        updatePageHeader(data.pageHeader);

        // Department Tabs
        const tabsNav = staffSec.querySelector('.academics-tabs-nav');
        if (tabsNav && isNonEmptyArr(data.departments) && markHydrated(tabsNav)) {
            const tabNodes = [];
            const allTab = el('a', 'tab-pill-btn active', 'All Faculty');
            allTab.setAttribute('href', '#all-faculty');
            tabNodes.push(allTab);

            data.departments.forEach(function (dep) {
                if (isObj(dep) && hasText(dep.id) && hasText(dep.tabLabel)) {
                    const a = el('a', 'tab-pill-btn', dep.tabLabel);
                    a.setAttribute('href', '#' + dep.id);
                    tabNodes.push(a);
                }
            });
            if (isObj(data.supportStaff) && hasText(data.supportStaff.id) && hasText(data.supportStaff.tabLabel)) {
                const supTab = el('a', 'tab-pill-btn', data.supportStaff.tabLabel);
                supTab.setAttribute('href', '#' + data.supportStaff.id);
                tabNodes.push(supTab);
            }
            if (tabNodes.length > 1) clearAndAppend(tabsNav, tabNodes);
        }

        // Principal Card
        const principalCard = staffSec.querySelector(':scope > .glass-card');
        if (principalCard && isObj(data.principal) && hasText(data.principal.name) && markHydrated(principalCard)) {
            const p = data.principal;
            const row = el('div');
            row.style.display = 'flex';
            row.style.gap = '2rem';
            row.style.alignItems = 'center';
            row.style.flexWrap = 'wrap';

            const imgSrc = safeImgSrc(p.photo);
            if (imgSrc) {
                const img = el('img');
                img.setAttribute('src', imgSrc);
                img.setAttribute('alt', p.photoAlt || p.name);
                img.style.width = '86px';
                img.style.height = '86px';
                img.style.borderRadius = '50%';
                img.style.objectFit = 'cover';
                img.style.objectPosition = 'center top';
                img.style.border = '2px solid var(--color-terracotta)';
                img.style.flexShrink = '0';
                row.appendChild(img);
            } else {
                const ph = el('div', 'staff-avatar-placeholder', 'P');
                ph.style.width = '86px';
                ph.style.height = '86px';
                ph.style.flexShrink = '0';
                ph.style.marginBottom = '0';
                row.appendChild(ph);
            }

            const info = el('div');
            info.appendChild(el('span', 'facility-tag', p.tag || 'College Principal'));
            const h3 = el('h3', '', p.name);
            h3.style.fontSize = '1.5rem';
            h3.style.marginBottom = '0.25rem';
            info.appendChild(h3);

            if (hasText(p.designation)) {
                const desig = el('p', '', p.designation);
                desig.style.color = 'var(--color-terracotta)';
                desig.style.fontWeight = '600';
                desig.style.marginBottom = '0.4rem';
                info.appendChild(desig);
            }
            if (hasText(p.description)) {
                const bio = el('p', '', p.description);
                bio.style.color = 'var(--color-text-muted)';
                bio.style.fontSize = '0.92rem';
                bio.style.margin = '0';
                info.appendChild(bio);
            }

            row.appendChild(info);
            clearAndAppend(principalCard, [row]);
        }

        // Departments & Faculty Grid
        const allFaculty = document.getElementById('all-faculty');
        if (allFaculty && isNonEmptyArr(data.departments) && markHydrated(allFaculty)) {
            const deptNodes = [];
            let validDepts = true;

            data.departments.forEach(function (dep) {
                if (!isObj(dep) || !hasText(dep.id) || !hasText(dep.title) || !isNonEmptyArr(dep.members)) {
                    validDepts = false;
                    return;
                }
                const styleSpec = DEPT_BADGE_STYLES[dep.badgeStyle] || DEPT_BADGE_STYLES.arts;

                const header = el('div', 'staff-section-header');
                header.id = dep.id;

                const leftHead = el('div');
                const tagSpan = el('span', 'facility-tag', dep.streamTag || dep.title);
                tagSpan.style.background = styleSpec.tagBg;
                tagSpan.style.color = styleSpec.tagColor;
                tagSpan.style.borderColor = styleSpec.tagBorder;
                leftHead.appendChild(tagSpan);
                leftHead.appendChild(el('h2', '', dep.title));
                header.appendChild(leftHead);

                if (hasText(dep.countSummary)) {
                    header.appendChild(el('span', 'staff-section-count', dep.countSummary));
                }
                deptNodes.push(header);

                if (hasText(dep.infoNoteHighlight) || hasText(dep.infoNoteText)) {
                    const noteP = el('p');
                    noteP.style.color = 'var(--color-text-muted)';
                    noteP.style.fontSize = '0.88rem';
                    noteP.style.marginBottom = '1.25rem';
                    noteP.style.padding = '0.75rem 1rem';
                    if (styleSpec.noteBg) noteP.style.background = styleSpec.noteBg;
                    if (styleSpec.noteBorder) noteP.style.borderLeft = styleSpec.noteBorder;
                    noteP.style.borderRadius = '0 var(--radius-sm) var(--radius-sm) 0';
                    if (hasText(dep.infoNoteHighlight)) {
                        const strong = el('strong', '', dep.infoNoteHighlight);
                        if (styleSpec.noteStrong) strong.style.color = styleSpec.noteStrong;
                        noteP.appendChild(strong);
                        if (hasText(dep.infoNoteText)) noteP.appendChild(document.createTextNode(' ' + dep.infoNoteText));
                    } else {
                        noteP.textContent = dep.infoNoteText;
                    }
                    deptNodes.push(noteP);
                }

                const grid = el('div', 'staff-grid');
                dep.members.forEach(function (member) {
                    if (!isObj(member) || !hasText(member.name)) {
                        validDepts = false;
                        return;
                    }
                    const card = el('div', 'staff-card');
                    const photoSrc = safeImgSrc(member.photo);
                    const hasPhoto = Boolean(photoSrc);

                    if (hasPhoto) {
                        const img = el('img', 'staff-card-photo');
                        img.setAttribute('src', photoSrc);
                        img.setAttribute('alt', member.photoAlt || member.name);
                        if (styleSpec.accentBorder) img.style.borderColor = styleSpec.accentBorder;
                        card.appendChild(img);
                    } else {
                        const ph = el('div', 'staff-avatar-placeholder', member.placeholder || member.name.charAt(0));
                        if (styleSpec.placeholderBg) ph.style.background = styleSpec.placeholderBg;
                        if (styleSpec.accentBorder) {
                            ph.style.borderColor = styleSpec.accentBorder;
                            ph.style.color = styleSpec.accentBorder;
                        }
                        card.appendChild(ph);
                    }

                    const h3 = el('h3', '', member.name);
                    if (hasPhoto) {
                        h3.style.fontSize = '1rem';
                        h3.style.lineHeight = '1.35';
                    }
                    card.appendChild(h3);

                    if (hasText(member.designation)) {
                        card.appendChild(el('p', 'staff-designation', member.designation));
                    }

                    if (isNonEmptyArr(member.qualifications)) {
                        const quals = member.qualifications.filter(hasText);
                        quals.forEach(function (q, idx) {
                            const qP = el('p', 'staff-qualification', q);
                            if (quals.length > 1) {
                                qP.style.marginBottom = idx === quals.length - 1 ? '0.75rem' : '0.25rem';
                            }
                            card.appendChild(qP);
                        });
                    }

                    if (hasText(member.badgeLabel)) {
                        card.appendChild(el('span', 'staff-stream-badge ' + (member.badgeClass || ''), member.badgeLabel));
                    }
                    if (hasText(member.extraNote)) {
                        card.appendChild(el('span', 'staff-it-note', member.extraNote));
                    }

                    grid.appendChild(card);
                });
                deptNodes.push(grid);
            });

            if (validDepts && deptNodes.length > 0) {
                clearAndAppend(allFaculty, deptNodes);
            }
        }

        // Support Staff
        const supCard = document.getElementById('non-teaching-staff');
        if (supCard && isObj(data.supportStaff) && markHydrated(supCard)) {
            const sup = data.supportStaff;
            if (hasText(sup.title) && isNonEmptyArr(sup.groups)) {
                const hdr = el('header', 'section-header');
                hdr.style.textAlign = 'left';
                hdr.style.marginBottom = '1.5rem';
                hdr.appendChild(el('span', 'facility-tag', sup.tag || 'Administrative Wing'));
                hdr.appendChild(el('h2', '', sup.title));

                const desc = el('p', '', sup.description || '');
                desc.style.color = 'var(--color-text-muted)';
                desc.style.marginBottom = '1.25rem';

                const grid = el('div', 'subject-grid');
                sup.groups.forEach(function (g) {
                    if (!isObj(g) || !hasText(g.title) || !hasText(g.text)) return;
                    const box = el('div', 'subject-group-box');
                    box.appendChild(el('h4', '', g.title));
                    box.appendChild(el('p', '', g.text));
                    grid.appendChild(box);
                });

                clearAndAppend(supCard, [hdr, desc, grid]);
            }
        }
    }

    // -------------------------------------------------------------------------
    // 8. FACILITIES PAGE (facilities.html)
    // -------------------------------------------------------------------------

    function hydrateFacilitiesPage() {
        const overviewSec = document.querySelector('.facilities-overview-section');
        if (!overviewSec) return;
        const data = window.FAJANDAR_FACILITIES;
        if (!isObj(data)) return;

        updatePageHeader(data.pageHeader);

        const grid = overviewSec.querySelector('.facilities-grid-4col');
        if (grid && isNonEmptyArr(data.summaryCards) && markHydrated(grid)) {
            const nodes = [];
            let valid = true;
            data.summaryCards.forEach(function (item) {
                if (!isObj(item) || !hasText(item.iconKey) || !hasText(item.title) || !hasText(item.description)) {
                    valid = false;
                    return;
                }
                nodes.push(buildFacilitySummaryCard(item, false));
            });
            if (valid && nodes.length > 0) {
                clearAndAppend(grid, nodes);
            }
        }

        const detailContainer = document.querySelector('.facilities-detail-section .section-container');
        if (detailContainer && isNonEmptyArr(data.detailCards) && markHydrated(detailContainer)) {
            const detailNodes = [];
            let valid = true;
            data.detailCards.forEach(function (item) {
                if (!isObj(item) || !hasText(item.title) || !hasText(item.description)) {
                    valid = false;
                    return;
                }
                const card = el('div', 'facility-detail-card');
                if (hasText(item.id)) card.id = item.id;
                const tagCls = hasText(item.tagClass) ? 'facility-tag ' + item.tagClass : 'facility-tag';
                if (hasText(item.tag)) card.appendChild(el('span', tagCls, item.tag));
                card.appendChild(el('h2', '', item.title));
                if (hasText(item.placeholderNote)) card.appendChild(el('p', '', item.placeholderNote));
                card.appendChild(el('p', '', item.description));
                detailNodes.push(card);
            });
            if (valid && detailNodes.length > 0) {
                clearAndAppend(detailContainer, detailNodes);
            }
        }
    }

    // -------------------------------------------------------------------------
    // 9. FEES PAGE (fees.html)
    // -------------------------------------------------------------------------

    function hydrateFeesPage() {
        const feesMain = document.querySelector('.fees-main-section .section-container');
        if (!feesMain) return;
        const data = window.FAJANDAR_FEES;
        if (!isObj(data)) return;

        updatePageHeader(data.pageHeader);

        // Summary Cards
        const summaryGrid = feesMain.querySelector('.fees-summary-grid');
        if (summaryGrid && isNonEmptyArr(data.summaryCards) && markHydrated(summaryGrid)) {
            const cards = [];
            let valid = true;
            data.summaryCards.forEach(function (cardData) {
                if (!isObj(cardData) || !hasText(cardData.stream) || !hasText(cardData.amount) || !hasText(cardData.description)) {
                    valid = false;
                    return;
                }
                const card = el('div', cardData.highlight ? 'fee-stream-card highlight' : 'fee-stream-card');
                if (hasText(cardData.classLabel)) {
                    card.appendChild(el('span', 'facility-tag ' + (cardData.badgeClass || ''), cardData.classLabel));
                }
                card.appendChild(el('h3', '', cardData.stream));
                card.appendChild(el('div', 'fee-amount-badge', cardData.amount));
                const p = el('p', '', cardData.description);
                p.style.fontSize = '0.88rem';
                p.style.color = 'var(--color-text-muted)';
                p.style.marginBottom = '1.5rem';
                card.appendChild(p);

                const btnHref = safeHref(cardData.buttonHref);
                if (btnHref && hasText(cardData.buttonLabel)) {
                    const a = el('a', 'btn ' + (cardData.buttonClass || 'btn-outline'), cardData.buttonLabel);
                    a.setAttribute('href', btnHref);
                    a.style.fontSize = '0.86rem';
                    card.appendChild(a);
                }
                cards.push(card);
            });
            if (valid && cards.length > 0) clearAndAppend(summaryGrid, cards);
        }

        // Fee Breakdown Table
        const tableCard = feesMain.querySelector('.fees-table-card');
        if (tableCard && isObj(data.tableSection) && isNonEmptyArr(data.tableSection.columns) && isNonEmptyArr(data.tableSection.rows) && markHydrated(tableCard)) {
            const ts = data.tableSection;
            let valid = true;
            ts.rows.forEach(function (r) {
                if (!isObj(r) || !hasText(r.component) || !isStr(r.arts) || !isStr(r.commerce) || !isStr(r.science) || !isStr(r.frequency)) {
                    valid = false;
                }
            });
            if (valid) {
                if (hasText(ts.id)) tableCard.id = ts.id;
                const hdr = el('header', 'section-header');
                hdr.style.textAlign = 'left';
                hdr.style.marginBottom = '1.5rem';
                if (hasText(ts.tag)) hdr.appendChild(el('span', 'facility-tag', ts.tag));
                if (hasText(ts.title)) hdr.appendChild(el('h2', '', ts.title));

                const table = el('table', 'fees-table');
                const thead = el('thead');
                const headTr = el('tr');
                ts.columns.forEach(function (col) {
                    headTr.appendChild(el('th', '', col));
                });
                thead.appendChild(headTr);
                table.appendChild(thead);

                const tbody = el('tbody');
                ts.rows.forEach(function (r) {
                    const tr = el('tr');
                    tr.appendChild(el('td', '', r.component));
                    tr.appendChild(el('td', '', r.arts));
                    tr.appendChild(el('td', '', r.commerce));
                    tr.appendChild(el('td', '', r.science));
                    tr.appendChild(el('td', '', r.frequency));
                    tbody.appendChild(tr);
                });
                table.appendChild(tbody);

                clearAndAppend(tableCard, [hdr, table]);
            }
        }

        // Scholarships & Installments Card
        const assistCard = feesMain.querySelector('.curriculum-card');
        if (assistCard && isObj(data.assistanceSection) && isNonEmptyArr(data.assistanceSection.cards) && markHydrated(assistCard)) {
            const as = data.assistanceSection;
            const hdr = el('header', 'section-header');
            hdr.style.textAlign = 'left';
            hdr.style.marginBottom = '1.5rem';
            if (hasText(as.tag)) hdr.appendChild(el('span', 'facility-tag', as.tag));
            if (hasText(as.title)) hdr.appendChild(el('h2', '', as.title));

            const grid = el('div', 'subject-grid');
            let valid = true;
            as.cards.forEach(function (c) {
                if (!isObj(c) || !hasText(c.title) || !hasText(c.description)) {
                    valid = false;
                    return;
                }
                const box = el('div', 'subject-group-box');
                box.appendChild(el('h4', '', c.title));
                const p = el('p', '', c.description);
                p.style.fontSize = '0.92rem';
                p.style.color = 'var(--color-text-muted)';
                box.appendChild(p);
                grid.appendChild(box);
            });
            if (valid) clearAndAppend(assistCard, [hdr, grid]);
        }
    }

    // -------------------------------------------------------------------------
    // 10. GALLERY PAGE (gallery.html)
    // -------------------------------------------------------------------------

    function hydrateGalleryPage() {
        const galleryMain = document.querySelector('.gallery-main-section .section-container');
        if (!galleryMain) return;
        const data = window.FAJANDAR_GALLERY;
        if (!isObj(data)) return;

        updatePageHeader(data.pageHeader);

        const tabsNav = galleryMain.querySelector('.academics-tabs-nav');
        if (tabsNav && isNonEmptyArr(data.categories) && markHydrated(tabsNav)) {
            const btns = data.categories.map(function (cat, idx) {
                if (!isObj(cat) || !hasText(cat.key) || !hasText(cat.label)) return null;
                const btn = el('button', idx === 0 ? 'tab-pill-btn active' : 'tab-pill-btn', cat.label);
                btn.setAttribute('type', 'button');
                btn.setAttribute('data-filter', cat.key);
                return btn;
            }).filter(Boolean);
            if (btns.length === data.categories.length) clearAndAppend(tabsNav, btns);
        }

        const grid = galleryMain.querySelector('.gallery-grid');
        if (grid && isNonEmptyArr(data.items) && markHydrated(grid)) {
            const items = [];
            let valid = true;
            data.items.forEach(function (item) {
                if (!isObj(item) || !hasText(item.category) || !hasText(item.title) || !hasText(item.caption)) {
                    valid = false;
                    return;
                }
                const card = el('div', 'gallery-item');
                card.setAttribute('data-category', item.category);

                const thumb = el('div', 'gallery-thumb-container');
                const imgSrc = safeImgSrc(item.image);
                if (imgSrc) {
                    const img = el('img');
                    img.setAttribute('src', imgSrc);
                    img.setAttribute('alt', item.imageAlt || item.title);
                    img.style.width = '100%';
                    img.style.height = '100%';
                    img.style.objectFit = 'cover';
                    img.style.display = 'block';
                    thumb.appendChild(img);
                } else {
                    const svg = createSvgIcon('gallery-' + (item.iconKey || 'science-flask'));
                    if (svg) thumb.appendChild(svg);
                }

                const cap = el('div', 'gallery-caption');
                cap.appendChild(el('h4', '', item.title));
                cap.appendChild(el('p', '', item.caption));

                card.appendChild(thumb);
                card.appendChild(cap);
                items.push(card);
            });
            if (valid && items.length > 0) clearAndAppend(grid, items);
        }
    }

    // -------------------------------------------------------------------------
    // 11. HELP & FAQS PAGE (help.html)
    // -------------------------------------------------------------------------

    function buildFaqParagraphWithStreamEmphasis(text) {
        const p = el('p');
        // Preserve original inline <strong> emphasis on Arts, Commerce, and Science in FAQ #2 safely
        const streamPattern = /\b(Arts|Commerce|Science)(?=\s*\()/g;
        let lastIndex = 0;
        let match;
        while ((match = streamPattern.exec(text)) !== null) {
            if (match.index > lastIndex) {
                p.appendChild(document.createTextNode(text.slice(lastIndex, match.index)));
            }
            p.appendChild(el('strong', '', match[1]));
            lastIndex = match.index + match[1].length;
        }
        if (lastIndex < text.length) {
            p.appendChild(document.createTextNode(text.slice(lastIndex)));
        }
        return p;
    }

    function hydrateHelpPage() {
        const faqMain = document.querySelector('.faq-main-section .section-container');
        if (!faqMain) return;
        const data = window.FAJANDAR_FAQS;
        if (!isObj(data)) return;

        updatePageHeader(data.pageHeader);

        const container = faqMain.querySelector('.faq-accordion-container');
        if (container && isNonEmptyArr(data.items) && markHydrated(container)) {
            const items = [];
            let valid = true;
            data.items.forEach(function (faq) {
                const hasParas = isNonEmptyArr(faq.answerParagraphs);
                const hasBullets = isNonEmptyArr(faq.answerBullets);
                if (!isObj(faq) || !hasText(faq.question) || (!hasParas && !hasBullets)) {
                    valid = false;
                    return;
                }
                const itemDiv = el('div', 'faq-item');
                const btn = el('button', 'faq-question-btn');
                btn.setAttribute('type', 'button');
                btn.appendChild(el('span', '', faq.question));
                btn.appendChild(el('span', 'faq-icon-indicator', '+'));

                const panel = el('div', 'faq-answer-panel');
                if (hasParas) {
                    faq.answerParagraphs.forEach(function (para) {
                        if (hasText(para)) {
                            panel.appendChild(buildFaqParagraphWithStreamEmphasis(para));
                        }
                    });
                }
                if (hasBullets) {
                    const ul = el('ul');
                    ul.style.listStyle = 'disc inside';
                    ul.style.lineHeight = '1.7';
                    faq.answerBullets.forEach(function (b) {
                        if (hasText(b)) ul.appendChild(el('li', '', b));
                    });
                    panel.appendChild(ul);
                }

                itemDiv.appendChild(btn);
                itemDiv.appendChild(panel);
                items.push(itemDiv);
            });
            if (valid && items.length > 0) clearAndAppend(container, items);
        }

        const ctaCard = faqMain.querySelector('.glass-card');
        if (ctaCard && isObj(data.ctaCard) && markHydrated(ctaCard)) {
            const c = data.ctaCard;
            const href = safeHref(c.buttonHref);
            if (hasText(c.title) && hasText(c.description) && href && hasText(c.buttonLabel)) {
                const h3 = el('h3', '', c.title);
                const p = el('p', '', c.description);
                p.style.color = 'var(--color-text-muted)';
                p.style.marginBottom = '1.25rem';
                const a = el('a', 'btn btn-primary', c.buttonLabel);
                a.setAttribute('href', href);
                clearAndAppend(ctaCard, [h3, p, a]);
            }
        }
    }

    // -------------------------------------------------------------------------
    // 12. CAMPUS PAGE (campus.html)
    // -------------------------------------------------------------------------

    function hydrateCampusPage() {
        const campusMain = document.querySelector('.campus-main-section .section-container');
        if (!campusMain) return;
        const pages = window.FAJANDAR_PAGES;
        if (!isObj(pages) || !isObj(pages.campus)) return;
        const campus = pages.campus;

        updatePageHeader(campus.pageHeader);

        const highlightsGrid = campusMain.querySelector('.values-grid');
        if (highlightsGrid && isNonEmptyArr(campus.highlights) && markHydrated(highlightsGrid)) {
            const cards = [];
            let valid = true;
            campus.highlights.forEach(function (item) {
                if (!isObj(item) || !hasText(item.title) || !hasText(item.description)) {
                    valid = false;
                    return;
                }
                const card = el('div', 'value-card');
                const iconBox = el('div', 'feature-icon-box');
                iconBox.style.marginBottom = '1.25rem';
                const svg = createSvgIcon(item.iconKey || 'map-pin');
                if (svg) iconBox.appendChild(svg);
                card.appendChild(iconBox);
                card.appendChild(el('h3', '', item.title));
                const p = el('p', '', item.description);
                p.style.color = 'var(--color-text-muted)';
                card.appendChild(p);
                cards.push(card);
            });
            if (valid && cards.length > 0) clearAndAppend(highlightsGrid, cards);
        }

        const transitCard = campusMain.querySelector('.curriculum-card');
        if (transitCard && isObj(campus.transit) && isNonEmptyArr(campus.transit.options) && markHydrated(transitCard)) {
            const t = campus.transit;
            if (hasText(t.title)) {
                const hdr = el('header', 'section-header');
                hdr.style.textAlign = 'left';
                hdr.style.marginBottom = '1.5rem';
                if (hasText(t.tag)) hdr.appendChild(el('span', 'facility-tag', t.tag));
                hdr.appendChild(el('h2', '', t.title));

                const grid = el('div', 'subject-grid');
                let valid = true;
                t.options.forEach(function (opt) {
                    if (!isObj(opt) || !hasText(opt.title) || !hasText(opt.description)) {
                        valid = false;
                        return;
                    }
                    const box = el('div', 'subject-group-box');
                    box.appendChild(el('h4', '', opt.title));
                    const p = el('p', '', opt.description);
                    p.style.fontSize = '0.92rem';
                    p.style.color = 'var(--color-text-muted)';
                    box.appendChild(p);
                    grid.appendChild(box);
                });
                if (valid) clearAndAppend(transitCard, [hdr, grid]);
            }
        }

        const mapCard = document.getElementById('campus-map-section');
        if (mapCard && isObj(campus.mapSection) && markHydrated(mapCard)) {
            const m = campus.mapSection;
            const dirHref = safeHref(m.directionsUrl);
            const secHref = safeHref(m.secondaryButtonHref);
            const embedSrc = safeMapEmbedSrc(m.embedUrl);

            if (hasText(m.title) && hasText(m.institutionName) && hasText(m.fullAddress) && isNonEmptyArr(m.details) && dirHref && embedSrc) {
                const hdr = mapCard.querySelector('.section-header');
                if (hdr) {
                    const tag = hdr.querySelector('.facility-tag');
                    const h2 = hdr.querySelector('h2');
                    const sub = hdr.querySelector('p');
                    if (tag && hasText(m.tag)) tag.textContent = m.tag;
                    if (h2) h2.textContent = m.title;
                    if (sub && hasText(m.subtitle)) sub.textContent = m.subtitle;
                }

                const infoHeader = mapCard.querySelector('.campus-info-header');
                if (infoHeader) {
                    const badgeText = infoHeader.querySelector('.campus-info-badge span:last-child');
                    const instH3 = infoHeader.querySelector('.campus-institution-name');
                    const addrSpan = infoHeader.querySelector('.campus-full-address span');
                    if (badgeText && hasText(m.badgeLabel)) badgeText.textContent = m.badgeLabel;
                    if (instH3) instH3.textContent = m.institutionName;
                    if (addrSpan) addrSpan.textContent = m.fullAddress;
                }

                const detailsList = mapCard.querySelector('.location-details-list');
                if (detailsList) {
                    const rows = [];
                    let validRows = true;
                    m.details.forEach(function (d) {
                        if (!isObj(d) || !hasText(d.label) || !hasText(d.value)) {
                            validRows = false;
                            return;
                        }
                        const row = el('div', 'detail-row');
                        row.appendChild(el('span', 'detail-label', d.label));
                        const valCls = hasText(d.valueClass) ? 'detail-value ' + d.valueClass : 'detail-value';
                        row.appendChild(el('span', valCls, d.value));
                        rows.push(row);
                    });
                    if (validRows && rows.length > 0) clearAndAppend(detailsList, rows);
                }

                const dirBtn = document.getElementById('btn-get-directions');
                if (dirBtn) {
                    dirBtn.setAttribute('href', dirHref);
                    const span = dirBtn.querySelector('span');
                    if (span && hasText(m.directionsLabel)) span.textContent = m.directionsLabel;
                }

                const secBtn = mapCard.querySelector('.campus-action-buttons a.btn-secondary');
                if (secBtn && secHref && hasText(m.secondaryButtonLabel)) {
                    secBtn.setAttribute('href', secHref);
                    const span = secBtn.querySelector('span');
                    if (span) span.textContent = m.secondaryButtonLabel;
                }

                const statusLabel = mapCard.querySelector('.map-status-pill span:last-child');
                if (statusLabel && hasText(m.mapStatusLabel)) statusLabel.textContent = m.mapStatusLabel;

                const iframe = mapCard.querySelector('.google-map-iframe');
                if (iframe) iframe.setAttribute('src', embedSrc);

                const tipSpan = mapCard.querySelector('.map-footer-hint span:last-child');
                if (tipSpan && hasText(m.mapTip)) tipSpan.textContent = m.mapTip;
            }
        }
    }

    // -------------------------------------------------------------------------
    // 13. CONTACT PAGE (contact.html)
    // -------------------------------------------------------------------------

    function hydrateContactPage() {
        const contactMain = document.querySelector('.contact-main-section .section-container');
        if (!contactMain) return;
        const pages = window.FAJANDAR_PAGES;
        if (!isObj(pages) || !isObj(pages.contact)) return;
        const contact = pages.contact;

        updatePageHeader(contact.pageHeader);

        const addrCard = contactMain.querySelector('.college-address-card');
        if (addrCard && isObj(contact.addressCard) && markHydrated(addrCard)) {
            const ac = contact.addressCard;
            const headingEl = addrCard.querySelector('.address-header-row h3');
            if (headingEl && hasText(ac.heading)) headingEl.textContent = ac.heading;

            const detailsDiv = addrCard.querySelector('.address-details');
            if (detailsDiv && hasText(ac.collegeName) && hasText(ac.locationLine) && hasText(ac.districtLine) && hasText(ac.stateLine) && hasText(ac.countryLine)) {
                const lines = [];
                const nameP = el('p');
                nameP.appendChild(el('strong', '', ac.collegeName));
                lines.push(nameP);
                lines.push(el('p', '', ac.locationLine));
                if (hasText(ac.talukaLine)) lines.push(el('p', '', ac.talukaLine));
                lines.push(el('p', '', ac.districtLine));
                lines.push(el('p', '', ac.stateLine));
                lines.push(el('p', '', ac.countryLine));
                if (hasText(ac.postalNote)) {
                    const noteP = el('p', '', ac.postalNote);
                    noteP.style.color = 'var(--color-terracotta)';
                    noteP.style.fontWeight = '500';
                    lines.push(noteP);
                }
                clearAndAppend(detailsDiv, lines);
            }
        }

        const quickRow = contactMain.querySelector('.contact-quick-info-row');
        if (quickRow && isNonEmptyArr(contact.quickInfoBoxes) && markHydrated(quickRow)) {
            const QUICK_ICONS = {
                phone: '📞',
                email: '✉',
                timing: '🕐'
            };
            const boxes = [];
            let valid = true;
            contact.quickInfoBoxes.forEach(function (boxData) {
                if (!isObj(boxData) || !hasText(boxData.title) || !hasText(boxData.value)) {
                    valid = false;
                    return;
                }
                const box = el('div', 'info-quick-box');
                box.appendChild(el('div', 'quick-icon', QUICK_ICONS[boxData.key] || 'ℹ'));
                box.appendChild(el('h4', '', boxData.title));
                box.appendChild(el('p', '', boxData.value));
                boxes.push(box);
            });
            if (valid && boxes.length > 0) clearAndAppend(quickRow, boxes);
        }

        const formCard = document.getElementById('admission-enquiry');
        if (formCard && isObj(contact.formSection) && markHydrated(formCard)) {
            const h3 = formCard.querySelector('h3');
            if (h3 && hasText(contact.formSection.heading)) h3.textContent = contact.formSection.heading;
            const submitBtn = formCard.querySelector('button[type="submit"]');
            if (submitBtn && hasText(contact.formSection.submitLabel)) submitBtn.textContent = contact.formSection.submitLabel;
        }
    }

    // -------------------------------------------------------------------------
    // 14. HYDRATION RUNNER
    // -------------------------------------------------------------------------

    function hydrateAll() {
        try { hydrateSiteConfig(); } catch (e) { console.warn('[Data Renderer] Site config fallback retained:', e); }
        try { hydrateHomeHeroAndCta(); } catch (e) { console.warn('[Data Renderer] Home hero/CTA fallback retained:', e); }
        try { hydrateHomeNotices(); } catch (e) { console.warn('[Data Renderer] Notices fallback retained:', e); }
        try { hydrateHomeStreams(); } catch (e) { console.warn('[Data Renderer] Home streams fallback retained:', e); }
        try { hydrateHomeFacilities(); } catch (e) { console.warn('[Data Renderer] Home facilities fallback retained:', e); }
        try { hydrateAboutPage(); } catch (e) { console.warn('[Data Renderer] About page fallback retained:', e); }
        try { hydrateAcademicsPage(); } catch (e) { console.warn('[Data Renderer] Academics page fallback retained:', e); }
        try { hydrateStaffPage(); } catch (e) { console.warn('[Data Renderer] Staff page fallback retained:', e); }
        try { hydrateFacilitiesPage(); } catch (e) { console.warn('[Data Renderer] Facilities page fallback retained:', e); }
        try { hydrateFeesPage(); } catch (e) { console.warn('[Data Renderer] Fees page fallback retained:', e); }
        try { hydrateGalleryPage(); } catch (e) { console.warn('[Data Renderer] Gallery page fallback retained:', e); }
        try { hydrateHelpPage(); } catch (e) { console.warn('[Data Renderer] Help page fallback retained:', e); }
        try { hydrateContactPage(); } catch (e) { console.warn('[Data Renderer] Contact page fallback retained:', e); }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', hydrateAll);
    } else {
        hydrateAll();
    }
})();
