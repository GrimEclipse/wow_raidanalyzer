(() => {
    "use strict";

    const reportCode = /^[A-Za-z0-9]{16}$/;
    const reportLink = /^https?:\/\/(?:[a-z-]+\.)?warcraftlogs\.com\/reports\/([A-Za-z0-9]{16})(?:[/?#]|$)/i;

    function parse(input) {
        const links = new Map();
        for (const token of input.trim().split(/[\s,，;；]+/)) {
            const code = reportCode.test(token) ? token : token.match(reportLink)?.[1];
            if (!code) continue;
            const fight = Number(token.match(/[?#&]fight=(\d+)/)?.[1]) || 0;
            if (fight || !links.has(code)) links.set(code, {code, fight});
        }
        return [...links.values()];
    }

    function searchParams(entries, active) {
        const params = new URLSearchParams({report: active.code});
        if (active.fight) params.set("fight", active.fight);
        if (entries.length > 1) {
            params.set("reports", entries.map(({code}) => code).join(","));
            for (const {code, fight} of entries) {
                if (fight && code !== active.code) params.append("pull", `${code}/${fight}`);
            }
        }
        return params;
    }

    function fromSearch(params) {
        const active = params.get("report") || "";
        const entries = parse(`${active} ${params.get("reports") || ""}`);
        const byCode = new Map(entries.map(entry => [entry.code, entry]));
        for (const pull of params.getAll("pull")) {
            const [code, fight] = pull.split("/");
            if (byCode.has(code)) byCode.get(code).fight = Number(fight) || 0;
        }
        if (byCode.has(active)) byCode.get(active).fight = Number(params.get("fight")) || 0;
        const order = new Map(parse(params.get("reports") || "").map(({code}, index) => [code, index]));
        entries.sort((a, b) => (order.get(a.code) ?? -1) - (order.get(b.code) ?? -1));
        return {entries, active: byCode.get(active) || entries[0]};
    }

    window.WclReportLinks = {parse, searchParams, fromSearch};
})();
