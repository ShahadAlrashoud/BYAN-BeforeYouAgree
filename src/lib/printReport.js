// "Save as PDF" / "Print out results": copies a report element into a clean print window.
// The browser's own "Save as PDF" writes the file, and the document title becomes the default file name.
// Shared by the results page's report and the compare page's report. Browser only (uses window/document).
// Returns false when the browser blocked the pop-up window.
export function printReport({ element, fileTitle, isArabic, dir, isDark }) {
    if (!element) return false;
    const win = window.open("", "_blank");
    if (!win) return false;

    // Copy the report without the buttons and anything marked data-print-hide
    const copy = element.cloneNode(true);
    copy.querySelectorAll("button, [data-print-hide]").forEach((el) => el.remove());
    // Reuse the page's own stylesheets so the copy looks the same
    const styles = Array.from(document.querySelectorAll('link[rel="stylesheet"], style'))
        .map((node) => node.outerHTML)
        .join("");
    // Dark theme colors would be hard to read on paper, so the copy uses dark text on white
    const forceLight = isDark
        ? "* { color: #1e293b !important; background-color: transparent !important; background-image: none !important; box-shadow: none !important; }"
        : "";
    // BYAN header on the printed copy only: the site logo (public/BYAN-logo.png) and the site name
    const siteHost = window.location.host;
    const header = `<div style="display:flex;align-items:center;gap:12px;border-bottom:2px solid #2b5c94;padding-bottom:10px;margin-bottom:20px;">
        <img src="${window.location.origin}/BYAN-logo.png" alt="BYAN" width="48" height="48" style="display:block;">
        <div><div style="font-weight:800;font-size:18px;color:#1e293b;">BYAN</div>
        <div style="font-size:12px;color:#64748b;">${siteHost}</div></div>
    </div>`;
    const stamp = `<img class="byan-stamp" src="${window.location.origin}/BYAN-stamp.jpg" alt="" aria-hidden="true">`;
    win.document.open();
    win.document.write(`<!doctype html><html lang="${isArabic ? "ar" : "en"}" dir="${dir}"><head><meta charset="utf-8"><base href="${window.location.origin}/"><title>${fileTitle}</title>${styles}<style>
        @page { margin: 14mm; }
        html, body { background: #fff !important; }
        body { margin: 0; padding: 16px; }
        .byan-fade { animation: none !important; opacity: 1 !important; }
        * { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
        ${forceLight}
        .byan-stamp { position: fixed; right: 12mm; bottom: 14mm; width: 52mm; height: auto;
            opacity: 0.55; transform: rotate(-12deg); mix-blend-mode: multiply; }
    </style></head><body>${header}${copy.outerHTML}${stamp}</body></html>`);
    win.document.close();
    win.focus();
    setTimeout(() => win.print(), 500);
    return true;
}
