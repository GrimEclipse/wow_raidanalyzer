(() => {
    "use strict";

    const $ = id => document.getElementById(id);
    const esc = value => String(value ?? "").replace(/[&<>"']/g, c => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[c]);

    $("reportEntry").addEventListener("submit", event => {
        event.preventDefault();
        const links = window.WclReportLinks.parse($("homeReport").value);
        if (!links.length) {
            $("entryMessage").textContent = "请输入 16 位 Report ID 或完整 WCL 链接。";
            return;
        }
        location.href = "/single-fight?" + window.WclReportLinks.searchParams(links, links[0]);
    });

    function renderRaids(version) {
        if (!version) return "";
        return version.raids.map(raid => {
            const bosses = (raid.bosses || [])
                .filter(boss => boss.homepageVisible !== false && (boss.supported || boss.leaderGuide))
                .sort((a, b) => (a.order || 0) - (b.order || 0));
            if (!bosses.length) return "";
            const cards = bosses.map(boss => {
                const params = new URLSearchParams({version: version.version, raid: raid.key, boss: boss.key});
                const href = boss.supported ? "/online?" + params
                    : `/raid-guide?version=${encodeURIComponent(version.version)}#boss=${encodeURIComponent(boss.key)}`;
                const image = boss.previewImage;
                return `<a class="boss-entry" href="${esc(href)}">
                    ${image ? `<img loading="lazy" src="/${esc(image)}" alt="">` : ""}
                    <div><small>${esc(raid.name)}${bosses.length > 1 ? "，" + esc(boss.order) : ""}</small>
                    <strong>${esc(boss.name)}</strong><span>${boss.supported ? "选择日志与机制配置" : "打开团长手册"} →</span></div>
                </a>`;
            });
            return `<section class="boss-raid"><h3>${esc(raid.name)}</h3><div class="boss-grid">${cards.join("")}</div></section>`;
        }).join("");
    }

    fetch("/boss_catalog.json").then(async response => {
        if (!response.ok) throw new Error("目录读取失败");
        const {versions} = await response.json();
        const current = versions.find(version => version.version === "12.2");
        $("homeBossCatalog").innerHTML = renderRaids(current);
        $("homeArchiveCatalog").innerHTML = renderRaids(versions.find(version => version.version === "12.1"));
        $("homeDungeonCatalog").innerHTML = (current?.dungeons || []).map(dungeon => `
            <li><a href="${esc(dungeon.journalUrl)}" target="_blank" rel="noreferrer">${esc(dungeon.name)}</a></li>`
        ).join("");
    }).catch(error => {
        $("homeBossCatalog").textContent = error.message;
        $("homeDungeonCatalog").textContent = error.message;
    });

    const demoFrame = $("homeDemoFrame");
    let demoSizeObserver;
    demoFrame.addEventListener("load", () => {
        demoSizeObserver?.disconnect();
        const doc = demoFrame.contentDocument;
        const content = doc?.querySelector("main");
        if (!content) return;
        const resize = () => {
            const view = demoFrame.contentWindow;
            const height = Math.ceil(content.getBoundingClientRect().bottom + view.scrollY
                + parseFloat(view.getComputedStyle(doc.body).paddingBottom || 0));
            if (height > 0 && Math.abs(height - demoFrame.clientHeight) > 1) demoFrame.style.height = `${height}px`;
        };
        demoSizeObserver = new ResizeObserver(resize);
        demoSizeObserver.observe(content);
        resize();
    });

    const archive = $("homeArchive");
    archive.addEventListener("toggle", function loadDemos() {
        if (!archive.open) return;
        archive.removeEventListener("toggle", loadDemos);
        fetch("/assets/demos/manifest.json").then(async response => {
            if (!response.ok) throw new Error("暂无已生成的样例");
            const {demos = []} = await response.json();
            const visible = demos.filter(demo => demo.homepageVisible !== false);
            const tabs = $("homeDemoTabs");
            tabs.innerHTML = visible.map(demo => `<button type="button">${esc(demo.label)}</button>`).join("");
            const buttons = [...tabs.querySelectorAll("button")];
            const select = index => {
                const {page, json, tab} = visible[index];
                buttons.forEach((button, i) => button.classList.toggle("active", i === index));
                demoFrame.src = page + "?" + new URLSearchParams({json, tab, embed: "1"});
            };
            buttons.forEach((button, i) => button.addEventListener("click", () => select(i)));
            if (buttons.length) select(0);
        }).catch(error => {
            $("homeDemoTabs").textContent = error.message;
            demoFrame.parentElement.hidden = true;
        });
    });
    if (location.hash === "#live-demos") archive.open = true;
})();
