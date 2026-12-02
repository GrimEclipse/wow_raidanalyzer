(() => {
  "use strict";
  const get = (id) => document.getElementById(id);
  const modes = new Set(["compare", "test"]);
  const slots = {
    head: "头部", neck: "颈部", shoulder: "肩部", back: "背部", chest: "胸部", shirt: "衬衣",
    tabard: "战袍", wrist: "手腕", hands: "手部", waist: "腰部", legs: "腿部", feet: "脚部",
    finger1: "戒指 1", finger2: "戒指 2", trinket1: "饰品 1", trinket2: "饰品 2", main_hand: "主手", off_hand: "副手",
  };
  const number = new Intl.NumberFormat("zh-CN", {maximumFractionDigits: 1});
  const weightNumber = new Intl.NumberFormat("zh-CN", {maximumFractionDigits: 2});
  const format = (value) => value == null ? "—" : number.format(value);
  const signed = (value) => `${value > 0 ? "+" : ""}${format(value)}`;
  const percent = (value) => value < 100 && value >= 99.95 ? ">99.9%" : `${format(value)}%`;
  const coreCastResources = new Map([["astral_power", "星界能量"], ["insanity", "狂乱值"], ["maelstrom", "漩涡值"]]);
  const schoolColors = {
    physical: "#aab5c3", arcane: "#b796ed", fire: "#ee8860", frost: "#7dc9ef", nature: "#89c277",
    holy: "#efcf76", shadow: "#957aca", cosmic: "#91a3e7", magic: "#8aaabb",
    chromatic: "#c68cbd", chromastrike: "#d496ab", chaos: "#b6c568", drain: "#b67e8e", unknown: "#8c9aaa",
  };
  const damageSchools = new Map(Object.entries({
    physical: ["物理"], arcane: ["奥术"], fire: ["火焰"], frost: ["冰霜"], nature: ["自然"],
    holy: ["神圣"], shadow: ["暗影"], astral: ["星界", "arcane", "nature"],
    frostfire: ["霜火", "frost", "fire"], shadowflame: ["暗影烈焰", "shadow", "fire"],
    shadowfrost: ["暗影冰霜", "shadow", "frost"], shadowlight: ["暗影与神圣", "shadow", "holy"],
    holystrike: ["神圣与物理", "holy", "physical"], flamestrike: ["火焰与物理", "fire", "physical"],
    holyfire: ["神圣与火焰", "holy", "fire"], stormstrike: ["自然与物理", "nature", "physical"],
    holystorm: ["神圣与自然", "holy", "nature"], firestorm: ["火焰与自然", "fire", "nature"],
    froststrike: ["冰霜与物理", "frost", "physical"], holyfrost: ["神圣与冰霜", "holy", "frost"],
    froststorm: ["冰霜与自然", "frost", "nature"], shadowstrike: ["暗影与物理", "shadow", "physical"],
    shadowstorm: ["暗影与自然", "shadow", "nature"], spellstrike: ["奥术与物理", "arcane", "physical"],
    divine: ["神圣与奥术", "holy", "arcane"], spellfire: ["奥术与火焰", "arcane", "fire"],
    spellfrost: ["奥术与冰霜", "arcane", "frost"], spellshadow: ["奥术与暗影", "arcane", "shadow"],
    elemental: ["元素", "fire", "nature", "frost"], cosmic: ["宇宙"], magic: ["魔法"],
    chromatic: ["多彩"], chromastrike: ["多彩与物理", "chromatic", "physical"],
    chaos: ["混乱"], drain: ["吸取"],
  }));
  const iconRequests = new Map();
  const iconObserver = new IntersectionObserver((entries, observer) => {
    for (const {target, isIntersecting} of entries) {
      if (!isIntersecting) continue;
      observer.unobserve(target);
      const path = target.dataset.iconPath;
      delete target.dataset.iconPath;
      if (!iconRequests.has(path)) {
        iconRequests.set(path, fetch(`${path}?locale=4`)
          .then((response) => response.ok ? response.json() : null)
          .then((data) => /^[a-z0-9_-]+$/i.test(data?.icon || "") ? data.icon : null)
          .catch(() => {
            iconRequests.delete(path);
            return null;
          }));
      }
      iconRequests.get(path).then((icon) => {
        if (icon) target.src = `/zamimg/images/wow/icons/medium/${icon}.jpg`;
        else target.remove();
      });
    }
  }, {rootMargin: "80px"});
  let options, character, jobId, castSequence = [];
  let nextPlan = 0;
  let busy = false;

  function element(tag, label) {
    const node = document.createElement(tag);
    if (label != null) node.textContent = label;
    return node;
  }

  function wowLink(kind, id, label, variant = "") {
    if (!Number.isInteger(id) || id <= 0) return element("span", label);
    const link = element("a");
    link.className = "wow-link";
    const icon = element("img");
    icon.className = "wow-icon";
    icon.alt = "";
    icon.width = icon.height = 24;
    icon.dataset.iconPath = `/wowhead-tooltip/tooltip/${kind}/${id}`;
    icon.addEventListener("error", () => icon.remove(), {once: true});
    link.append(icon, element("span", label));
    const tooltip = new URLSearchParams({domain: "cn", [kind]: id});
    const fields = Object.fromEntries(variant.split(",").map((field) => field.split("=", 2)));
    for (const [key, name] of Object.entries({bonus_id: "bonus", gem_id: "gems", enchant_id: "ench", ilevel: "ilvl", upgrade: "upgd"})) {
      if (fields[key] && /^[0-9]+(?:\/[0-9]+)*$/.test(fields[key])) tooltip.set(name, fields[key].replaceAll("/", ":"));
    }
    const query = new URLSearchParams(tooltip);
    query.delete(kind);
    query.delete("domain");
    link.href = `https://www.wowhead.com/cn/${kind}=${id}${query.size ? `?${query}` : ""}`;
    link.dataset.wowhead = tooltip.toString();
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    return link;
  }

  function refreshTooltips() {
    iconObserver.disconnect();
    document.querySelectorAll("img[data-icon-path]").forEach((icon) => iconObserver.observe(icon));
    if (window.WH?.Tooltips?.refreshLinks) window.WH.Tooltips.refreshLinks();
    else window.$WowheadPower?.refreshLinks?.();
  }

  function showProgress(job) {
    const progress = get("sim-progress");
    const data = job.progress;
    get("progress-panel").hidden = false;
    get("progress-stage").textContent = data?.stage || job.message;
    if (data?.total) {
      progress.max = data.total;
      progress.value = data.completed;
      get("progress-count").textContent = `${format(data.completed)} / ${format(data.total)} 次，已用 ${format(data.elapsedSeconds)} 秒`;
    } else {
      progress.removeAttribute("value");
      get("progress-count").textContent = job.position ? `排队第 ${job.position} 位` : "";
    }
  }

  async function api(path, payload, signal) {
    const request = payload === undefined ? {} : {
      method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify(payload),
    };
    const response = await fetch(`/api/gear-sim/${path}`, {...request, signal});
    const json = await response.json().catch((error) => {
      if (response.ok) throw error;
    });
    if (!response.ok) {
      throw Object.assign(new Error(json?.error || `请求失败（${response.status}）`), {httpStatus: response.status});
    }
    return json;
  }

  async function waitForJobUpdate(id, reportStatus) {
    let delay = 850;
    while (true) {
      await new Promise((resolve) => setTimeout(resolve, delay));
      try {
        return await api(`jobs/${id}`, undefined, AbortSignal.timeout(10000));
      } catch (error) {
        if (error.httpStatus >= 400 && error.httpStatus < 500) throw error;
        reportStatus("暂时未收到服务器响应，正在重连。", true);
        delay = 2500;
      }
    }
  }

  function status(message, error = false, target = "job-status") {
    get(target).textContent = message;
    get(target).classList.toggle("error", error);
  }

  function updateButtons() {
    get("run").disabled = busy || !options?.ready || !character;
    get("export-apl").disabled = get("run").disabled;
    get("apply-apl").disabled = busy;
    get("save-apl").disabled = busy || !character;
    get("import").disabled = busy;
    get("add-talent").disabled = busy || !options || !character || get("custom-talents").children.length >= options.maxTalentPlans;
    get("profile").readOnly = busy;
    get("cancel").hidden = !jobId;
  }

  function selectedStats() {
    return [...get("stats").querySelectorAll("input:checked")].map((input) => input.value);
  }

  function selectedPlans() {
    if (get("mode").value === "compare" && get("gear-method-select").value === "combinations") {
      const groups = [...get("gear-pool").querySelectorAll("fieldset")].map((group) =>
        [...group.querySelectorAll("input:checked")].map((choice) => [choice.dataset.gearSlot, choice.value])
      ).filter((group) => group.length).sort((a, b) =>
        Number(/^(finger|trinket)/.test(b[0][0])) - Number(/^(finger|trinket)/.test(a[0][0])));
      const plans = [];
      function choose(index, changes, used) {
        if (plans.length > options.maxPlans) return;
        if (index === groups.length) {
          if (Object.keys(changes).length) plans.push({changes});
          return;
        }
        for (const [slot, key] of groups[index]) {
          if (!key) choose(index + 1, changes, used);
          else if (!used.includes(key)) choose(index + 1, {...changes, [slot]: key}, [...used, key]);
        }
      }
      choose(0, {}, []);
      return plans;
    }
    return [...get("plans").querySelectorAll(".plan")].map((plan) => ({
      name: plan.querySelector("input").value,
      changes: Object.fromEntries([...plan.querySelectorAll("input[data-gear-slot]:checked")]
        .filter((choice) => choice.value).map((choice) => [choice.dataset.gearSlot, choice.value])),
    }));
  }

  function selectedTalentPlans() {
    const known = [...get("talent-loadouts").querySelectorAll("input:checked")]
      .map((input) => character.loadouts[Number(input.value)]);
    const custom = [...get("custom-talents").children].map((row) => ({
      name: row.querySelector("input").value.trim(), talents: row.querySelector("textarea").value.trim(),
    })).filter((row) => row.talents);
    return [...known, ...custom];
  }

  function addTalent() {
    const card = element("div");
    card.className = "plan";
    const name = element("label", "方案名称");
    name.className = "cosmic-field";
    const input = element("input");
    input.maxLength = 80;
    name.append(input);
    const code = element("label", "游戏天赋导入码");
    code.className = "cosmic-field";
    const text = element("textarea");
    text.rows = 2;
    text.maxLength = 1100;
    text.spellcheck = false;
    code.append(text);
    const remove = element("button", "移除天赋方案");
    remove.type = "button";
    remove.className = "cosmic-button";
    remove.addEventListener("click", () => { card.remove(); updateButtons(); updateBudget(); });
    card.append(name, code, remove);
    get("custom-talents").append(card);
    updateButtons();
    text.focus();
  }

  function sceneEvents() {
    return [...get("scene-events").children].map((row) => {
      const values = {type: row.dataset.type, interval: 0};
      for (const input of row.querySelectorAll("[data-event]:enabled")) {
        values[input.dataset.event] = input.type === "checkbox" ? input.checked : input.valueAsNumber;
      }
      return values;
    });
  }

  function setSceneTimeLimits(duration) {
    for (const row of get("scene-events").children) {
      const start = row.querySelector('[data-event="start"]');
      const length = row.querySelector('[data-event="duration"]');
      const interval = row.querySelector('[data-event="interval"]');
      start.max = (duration - .001).toFixed(3);
      length.max = duration;
      interval.max = duration;
      interval.min = Math.max(.001, length.valueAsNumber || 0);
      start.setCustomValidity(start.valueAsNumber >= duration ? `首次出现必须早于战斗结束（${duration} 秒）。` : "");
    }
  }

  function addSceneEvent() {
    const container = get("scene-events");
    if (container.childElementCount >= options.maxSceneEvents) return;
    const type = get("scene-type").value;
    const row = get("scene-event-template").content.firstElementChild.cloneNode(true);
    row.dataset.type = type;
    row.querySelector("legend").textContent = options.sceneEventTypes[type];
    const adds = type === "adds" || type === "vulnerableAdd";
    row.querySelector("[data-duration-label]").textContent = adds ? "存活时间（秒）" : "持续时间（秒）";
    const duration = Number(get("duration").value) || 300;
    const defaults = {
      start: Math.min(30, Math.floor(duration / 2)), interval: Math.min(60, duration),
      duration: adds ? 10 : 8, count: 8, bonus: 100,
    };
    for (const [name, value] of Object.entries(defaults)) row.querySelector(`[data-event="${name}"]`).value = value;
    const fields = {count: type === "adds", bonus: type === "vulnerability" || type === "vulnerableAdd", clearDebuffs: type === "absence"};
    for (const [field, visible] of Object.entries(fields)) {
      const input = row.querySelector(`[data-event="${field}"]`);
      input.disabled = !visible;
      input.closest("label").hidden = !visible;
    }
    const interval = row.querySelector('[data-event="interval"]');
    row.querySelector("[data-repeat]").addEventListener("change", (event) => {
      const repeat = event.target.value === "repeat";
      interval.disabled = !repeat;
      interval.closest("label").hidden = !repeat;
      updateBudget();
    });
    row.querySelector("[data-remove-event]").addEventListener("click", () => {
      row.remove();
      updateBudget();
      get("add-scene-event").focus();
    });
    container.append(row);
    updateBudget();
    row.querySelector('[data-event="start"]').focus();
  }

  function updateBudget() {
    if (!options) return;
    const mode = get("mode").value;
    const plans = modes.has(mode) ? selectedPlans().length : 0;
    if (!get("combination-hint").hidden) {
      get("combination-hint").textContent = plans > options.maxPlans ?
        `组合超过 ${options.maxPlans} 套，请取消部分勾选。` : `已生成 ${plans} 套候选组合，穿戴装备始终单独作为基线。`;
    }
    const stats = mode === "weights" ? (selectedStats().length || options.defaultStats.length) : 0;
    const talents = mode === "quick" && character ? selectedTalentPlans().length : 0;
    const runs = 1 + plans + stats + talents;
    const duration = Number(get("duration").value) || 300;
    const targets = Number(get("targets").value) || 1;
    const lustTime = get("bloodlust-time");
    lustTime.max = duration - 1;
    lustTime.disabled = !get("bloodlust").checked;
    get("bloodlust-timing").hidden = lustTime.disabled;
    const custom = get("fight-style").value === "Custom";
    get("scene-settings").hidden = !custom;
    get("scene-settings").disabled = !custom;
    get("add-scene-event").disabled = get("scene-events").childElementCount >= options.maxSceneEvents;
    get("scene-note").textContent = `场景事件适用于 SimC 支持的职业。识别到爆发技能时，每种候选打法先筛选 ${options.sceneScreenIterations} 次。Boss 易伤和消失作用于主 Boss。`;
    let meanAdds = 0;
    if (custom) {
      setSceneTimeLimits(duration);
      for (const event of sceneEvents()) {
        if (!["adds", "vulnerableAdd"].includes(event.type) || !Number.isFinite(event.start) || !(event.duration > 0)) continue;
        const count = event.type === "adds" ? event.count || 0 : 1;
        let spent = 0;
        for (let start = event.start, n = 0; n < 160 && start < duration; start += event.interval, n++) {
          spent += Math.min(event.duration, duration - start);
          if (!(event.interval > 0)) break;
        }
        meanAdds += spent * count / duration;
      }
    }
    const extra = get("fight-style").value === "HecticAddCleave" ? 0.5 : 0;
    const factor = Math.max(1, duration / 300) * (1 + (targets - 1 + meanAdds) / 3 + extra);
    const max = Math.max(2 * runs, Math.floor(options.maxIterations / factor));
    const input = get("iterations");
    input.min = 2 * runs;
    input.max = max;
    const recommended = Math.min(options.recommendedIterations, max);
    const perRun = Math.floor(Number(input.value) / runs);
    get("budget").textContent = `推荐 ${format(recommended)}，当前场景最高 ${format(max)}。` +
      (runs > 1 ? ` 分给约 ${runs} 轮模拟，每轮约 ${format(perRun)} 次。` : "");
  }

  function itemLabel(item) {
    if (!character) return item.label;
    const duplicates = character.candidates.filter((candidate) => candidate.label === item.label);
    return duplicates.length > 1 ? `${item.label} (${item.variant})` : item.label;
  }

  function appendGearChoices(card, planNumber, multiple = false) {
    for (const [slot, label] of Object.entries(slots)) {
      const removable = slot === "off_hand" && character.equipped.some((item) => item.slot === slot);
      const paired = /^(finger|trinket)[12]$/.exec(slot)?.[1];
      const items = character.candidates.filter((item) => item.slot === slot ||
        (paired && (item.slot === `${paired}1` || item.slot === `${paired}2`)));
      if (!items.length && !removable) continue;
      const field = element("fieldset");
      field.className = "gear-slot";
      field.append(element("legend", label));
      const current = character.equipped.find((item) => item.slot === slot);
      const choices = [{key: "", label: "保留当前装备", current}, ...items];
      if (removable) choices.push({key: "empty", label: "卸下副手"});
      for (const [index, item] of choices.entries()) {
        const choice = element("input");
        choice.type = multiple ? "checkbox" : "radio";
        choice.name = `plan-${planNumber}-${slot}`;
        choice.id = `${choice.name}-${index}`;
        choice.dataset.gearSlot = slot;
        choice.value = item.key;
        choice.checked = !item.key;
        const row = element("div");
        row.className = "gear-choice";
        const description = element("label", item.current || !item.id ? item.label : "");
        description.htmlFor = choice.id;
        choice.setAttribute("aria-label", itemLabel(item));
        row.append(choice);
        if (description.textContent) row.append(description);
        const tooltipItem = item.current || item;
        if (tooltipItem.id) {
          const link = wowLink("item", tooltipItem.id, itemLabel(tooltipItem), tooltipItem.variant);
          row.append(link);
        }
        field.append(row);
      }
      card.append(field);
    }
  }

  function addPlan() {
    const container = get("plans");
    if (!character?.candidates.length || container.children.length >= options.maxPlans) return;
    const card = element("div");
    card.className = "plan";
    const name = element("label", "方案名称");
    name.className = "cosmic-field";
    const input = element("input");
    input.maxLength = 80;
    input.placeholder = "可选";
    name.append(input);
    card.append(name);
    appendGearChoices(card, ++nextPlan);
    const remove = element("button", "移除方案");
    remove.type = "button";
    remove.className = "cosmic-button";
    remove.addEventListener("click", () => {
      card.remove();
      updateMode();
    });
    card.append(remove);
    container.append(card);
    refreshTooltips();
  }

  function updateMode() {
    const mode = get("mode").value;
    const plans = get("plans");
    get("weights").hidden = mode !== "weights";
    get("talents-area").hidden = mode !== "quick";
    get("plans-area").hidden = !modes.has(mode);
    const combinations = mode === "compare" && get("gear-method-select").value === "combinations";
    get("gear-method").hidden = mode !== "compare";
    get("plans").hidden = combinations;
    get("gear-pool").hidden = !combinations || !character?.candidates.length;
    get("combination-hint").hidden = get("gear-pool").hidden;
    if (combinations && character?.candidates.length && !get("gear-pool").children.length) {
      appendGearChoices(get("gear-pool"), "pool", true);
      refreshTooltips();
    }
    get("plan-hint").textContent = character?.candidates.length ? "选择装备替换部位，当前装备会作为基线。" : "请导入含背包装备或物品链接的 /simc 文本。";
    if (mode === "test") while (plans.children.length > 1) plans.lastElementChild.remove();
    if (modes.has(mode) && !combinations && !plans.children.length && character?.candidates.length && options) addPlan();
    get("add-plan").hidden = mode !== "compare" || combinations || !character?.candidates.length || plans.children.length >= options?.maxPlans;
    updateBudget();
  }

  function aplKey() {
    return `mythic-gear-apl:${character.class}:${character.spec}`;
  }

  function showDefaultApl(actions) {
    get("default-apl").value = actions;
    get("apl-preview").hidden = !actions;
    get("apply-apl").hidden = !actions;
  }

  function updateAplMode() {
    const custom = get("apl-mode").value === "custom";
    get("custom-apl").hidden = !custom;
    if (custom && character && !get("default-apl").value) simulate("apl");
  }

  function showCharacter() {
    const list = get("equipped");
    get("plans").replaceChildren();
    get("gear-pool").replaceChildren();
    get("gear-summary").hidden = !character;
    list.replaceChildren(...(character?.equipped || []).map((item) => {
      const row = element("li", `${slots[item.slot]}：`);
      row.append(wowLink("item", item.id, item.label, item.variant));
      return row;
    }));
    get("custom-talents").replaceChildren();
    get("talent-loadouts").replaceChildren(...(character?.loadouts || []).map((loadout, index) => {
      const label = element("label");
      label.className = "check";
      const input = element("input");
      input.type = "checkbox";
      input.value = index;
      label.append(input, loadout.name);
      return label;
    }));
    get("talents-hint").textContent = character ? "当前天赋作为基线，备选方案使用相同装备和战斗设置。" : "导入角色后可选择已保存的同专精天赋，或添加游戏天赋导入码。";
    if (character) {
      get("character").textContent = `${character.name}（${character.class} / ${character.spec}），${character.candidates.length} 件候选` +
        (character.omniumConfigured ? "，已导入万奥宝典" : "");
      try { get("apl").value = localStorage.getItem(aplKey()) || ""; }
      catch { get("apl").value = ""; }
    } else {
      get("character").textContent = "";
      get("apl").value = "";
    }
    showDefaultApl("");
    status(character ? "" : "导入角色后可读取默认 APL。", false, "apl-message");
    updateMode();
    updateButtons();
    updateAplMode();
    refreshTooltips();
  }

  async function importProfile() {
    const profile = get("profile").value;
    get("import").disabled = true;
    try {
      const imported = await api("import", {profile});
      if (get("profile").value !== profile) return;
      character = imported;
      showCharacter();
      status("");
    } catch (error) {
      status(error.message, true);
    } finally {
      updateButtons();
    }
  }

  function metricBars(target, rows, max, label, display) {
    get(target).replaceChildren(...rows.map((row) => {
      const line = element("div");
      line.className = "metric-row";
      const value = element("span", display(row));
      const bar = element("meter");
      bar.min = 0;
      bar.max = Math.max(1, max);
      bar.value = row.value;
      bar.setAttribute("aria-label", row.name);
      line.append(label(row));
      if ("share" in row) {
        line.classList.add("damage-row");
        const school = damageSchools.get(row.school);
        const [schoolLabel, ...parts] = school || ["伤害类型未标注"];
        const fill = parts.length ? `linear-gradient(90deg, ${parts.map((part) => schoolColors[part]).join(", ")})`
          : school ? schoolColors[row.school] : schoolColors.unknown;
        bar.style.setProperty("--meter-fill", fill);
        bar.title = schoolLabel;
        bar.setAttribute("aria-label", `${row.name}，${schoolLabel}`);
        const shareLabel = row.share == null ? "—" : row.share > 0 && row.share < .1 ? "<0.1%" : percent(row.share);
        const share = element("span", shareLabel);
        share.className = "damage-share";
        share.title = "占全场平均 DPS";
        line.append(share);
      }
      line.append(bar, value);
      return line;
    }));
  }

  function renderCasts() {
    const query = get("cast-search").value.trim().toLowerCase();
    const filtered = query ? castSequence.filter((row) => row.name?.toLowerCase().includes(query)) : castSequence;
    const eventCount = filtered.filter((row) => row.event).length;
    get("cast-count").textContent = `${filtered.length - eventCount} 次施法` + (eventCount ? `，${eventCount} 个易伤标记` : "");
    get("cast-rows").replaceChildren(...filtered.map((row) => {
      const line = element("tr");
      if (row.event) {
        line.className = `cast-event cast-event-${row.event}`;
        line.append(element("td", `${format(row.time)} 秒`), element("td", row.name), element("td", row.target),
          element("td", row.bonus == null ? "—" : `承伤 +${format(row.bonus)}%`));
        return line;
      }
      const spell = element("td");
      spell.append(wowLink("spell", row.id, row.name));
      const state = element("td");
      const resources = Object.entries(row.resources);
      const core = resources.filter(([key]) => coreCastResources.has(key));
      const secondary = resources.filter(([key]) => !coreCastResources.has(key));
      const values = [...core, ...secondary]
        .map(([key, value]) => `${coreCastResources.get(key) || (key === "mana" ? "法力值" : key)} ${format(value)}`);
      if (row.buffs.length || values.length) {
        const details = element("details");
        details.append(element("summary", values.length ? values.join("，") : `${row.buffs.length} 个增益`));
        if (row.buffs.length) {
          details.addEventListener("toggle", () => {
            const buffs = element("ul");
            for (const buff of row.buffs) {
              const li = element("li");
              li.append(wowLink("spell", buff.id, buff.name), ` ×${buff.stacks}`);
              buffs.append(li);
            }
            details.append(buffs);
            refreshTooltips();
          }, {once: true});
        }
        state.append(details);
      } else state.textContent = "—";
      line.append(element("td", `${format(row.time)} 秒`), spell, element("td", row.target === "none" ? "—" : row.target || "—"), state);
      return line;
    }));
    get("cast-scroll").scrollTop = 0;
    refreshTooltips();
  }

  function renderQuickDetails(details) {
    get("quick-details").hidden = !details;
    if (!details) return;
    const names = {min: "最低", median: "中位数", mean: "平均", max: "最高"};
    get("dps-range").replaceChildren(...Object.entries(details.range).filter(([, value]) => value != null)
      .map(([key, value]) => element("li", `${names[key]} ${format(value)} DPS`)));
    const damage = details.damage.map((row) => ({
      ...row, value: row.dps, share: details.range.mean > 0 ? row.dps / details.range.mean * 100 : null,
    }));
    metricBars("damage-chart", damage, damage[0]?.value || 1,
      (row) => wowLink(row.itemId ? "item" : "spell", row.itemId || row.id, row.pet ? `${row.name}（${row.pet}）` : row.name),
      (row) => `${format(row.dps)} DPS`);
    metricBars("buff-chart", details.buffs.map((row) => ({...row, value: row.uptime})), 100,
      (row) => wowLink("spell", row.id, row.name), (row) => percent(row.uptime));
    const otherBuffs = details.otherBuffs || [];
    get("other-buff-details").hidden = !otherBuffs.length;
    metricBars("other-buff-chart", otherBuffs.map((row) => ({...row, value: row.uptime})), 100,
      (row) => wowLink("spell", row.id, `${row.name}（${row.target}）`), (row) => percent(row.uptime));
    castSequence = [...(details.events || []), ...details.sequence].sort((left, right) =>
      left.time - right.time || (left.event === "end" ? 0 : left.event === "start" ? 1 : 2) -
        (right.event === "end" ? 0 : right.event === "start" ? 1 : 2));
    get("cast-search").value = "";
    const caption = details.sequenceKind === "highest" ?
      `${details.winner}，已核对最高 DPS 场次的重放结果，单场 ${format(details.sequenceDps)} DPS。` :
      `${details.winner}，引擎提供的样本施法记录。`;
    get("cast-caption").textContent = details.sequence.length ? caption
      : castSequence.length ? "这次没有施法样本，已标出场景易伤时间。" : "引擎这次没有返回可显示的施法记录。";
    renderCasts();
  }

  function eventLabel(event) {
    const label = options.sceneEventTypes[event.type];
    if (event.type === "adds") return `${label}（每波 ${event.count} 个）`;
    if (event.bonus != null) return `${label}（承伤 +${format(event.bonus)}%）`;
    if (event.type === "absence") return `${label}（${event.clearDebuffs ? "清除" : "保留"}负面效果）`;
    return label;
  }

  function renderScene(scene, strategy, duration) {
    get("scene-result").hidden = !scene || !strategy;
    if (!scene || !strategy) return;
    get("scene-winner").textContent = `选定打法：${strategy.name}` +
      (strategy.screeningIterations ? `，筛选共 ${format(strategy.screeningIterations)} 次。` : "。");
    if (strategy.closeTrials.length) get("scene-winner").textContent += `有 ${strategy.closeTrials.length} 种候选与领先方案差距接近。`;
    if (strategy.engineRetries) get("scene-winner").textContent += `SimC 异常后使用单线程重试 ${strategy.engineRetries} 次。`;
    const tracks = get("scene-timeline");
    tracks.replaceChildren();
    function addTrack(label, entries, type) {
      const row = element("div");
      row.className = "scene-track";
      const chart = element("div");
      chart.className = "scene-track-line";
      for (const entry of entries) {
        const marker = element("span");
        marker.className = `scene-marker scene-marker-${type}`;
        marker.style.left = `${100 * Math.max(0, entry.start) / duration}%`;
        if (entry.end != null) marker.style.width = `${100 * (entry.end - entry.start) / duration}%`;
        marker.title = entry.text;
        marker.setAttribute("role", "img");
        marker.setAttribute("aria-label", entry.text);
        chart.append(marker);
      }
      row.append(element("span", label), chart);
      tracks.append(row);
    }
    const ruler = element("div");
    ruler.className = "scene-track";
    const ticks = element("div");
    ticks.className = "scene-ticks";
    for (const time of [0, duration / 4, duration / 2, duration * .75, duration]) ticks.append(element("span", `${format(time)} 秒`));
    ruler.append(element("span", "战斗时间"), ticks);
    tracks.append(ruler);
    for (const event of scene.events) {
      const label = eventLabel(event);
      const windows = scene.windows.filter((row) => row.id === event.id)
        .map((row) => ({...row, text: `${label}，${format(row.start)} 至 ${format(row.end)} 秒`}));
      addTrack(label, windows, event.type);
    }
    if (strategy.sampleCasts.length) {
      addTrack(strategy.castSource, strategy.sampleCasts.map((row) => ({
        start: row.time, text: `${row.name}，${format(row.time)} 秒`,
      })), "burst");
    }
    get("scene-casts").replaceChildren(...strategy.sampleCasts.map((row) => {
      const item = element("li", `${format(row.time)} 秒 `);
      item.append(wowLink("spell", row.id, row.name));
      const target = row.target === "Fluffy_Pillow" ? "主 Boss" :
        /_PriorityAdd\d+$/.test(row.target) ? "易伤 Add" : row.target === "none" ? "" : row.target;
      if (target) item.append(element("small", `（${target}）`));
      return item;
    }));
    get("scene-trials").hidden = !strategy.trials.length;
    get("scene-trial-rows").replaceChildren(...strategy.trials.map((trial) => {
      const row = element("tr");
      const hint = strategy.closeTrials.includes(trial.key) ? "（差距接近）" : "";
      const name = element("th", trial.name + hint);
      name.scope = "row";
      if (trial.failure) {
        const failure = element("td", trial.failure);
        failure.colSpan = 3;
        row.append(name, failure);
        return row;
      }
      if (trial.key === strategy.selected) row.className = "best";
      row.append(name, element("td", format(trial.priorityDps)), element("td", format(trial.dps)),
        element("td", format(trial.iterations)));
      return row;
    }));
  }

  function renderResult(result) {
    const baseline = result.baseline;
    const gearComparison = result.plans.length > 0;
    const scene = result.settings.scenario;
    const priority = scene?.objective === "priority";
    const score = priority ? "priorityDps" : "dps";
    const errorKey = priority ? "priorityError" : "error";
    const scoreLabel = priority ? "优先目标 DPS" : scene ? "全场 DPS" : "DPS";
    const talentComparison = result.talents?.length > 1;
    const entries = talentComparison ? result.talents.map((row) => ({...row,
      delta: row.id === "current" || row.failure ? null : row[score] - baseline[score],
    })) : [baseline, ...result.plans];
    const ranking = entries.filter((row) => !row.failure).map((row) => ({...row, value: row[score]}));
    const best = Math.max(...ranking.map((row) => row.value));
    get("result-plan").textContent = gearComparison ? "相对当前装备的变动" : result.talents ? "天赋方案" : "装备方案";
    get("rank-chart").hidden = gearComparison || ranking.length < 2;
    if (!get("rank-chart").hidden) metricBars("rank-chart", ranking, best, (row) => element("span", row.name), (row) => `${format(row.value)} ${scoreLabel}`);
    const rows = entries.map((row) => {
      const name = element("th", gearComparison && row !== baseline ? null : row.name);
      name.scope = "row";
      if (row.failure) {
        const line = element("tr");
        const reason = element("td", row.failure);
        reason.colSpan = 4;
        reason.className = "error";
        line.append(name, reason);
        return line;
      }
      if (gearComparison && row !== baseline) {
        if (!row.changes.length) name.textContent = "与当前装备相同";
        const list = element("ul");
        list.className = "result-gear-changes";
        for (const item of row.changes) {
          const line = element("li");
          const slot = element("span", slots[item.slot]);
          slot.className = "cosmic-muted";
          const label = item.id ? wowLink("item", item.id, item.label, item.variant) : element("span", "卸下");
          line.append(slot, label);
          list.append(line);
        }
        if (list.childElementCount) name.append(list);
      }
      const delta = row.delta == null ? "—" : `${signed(row.delta)} ${scoreLabel}` +
        (row.percent == null ? "" : ` (${signed(row.percent)}%)`) + (row.closeToBaseline ? "，差距接近" : "");
      const tr = element("tr");
      if (ranking.length >= 2 && row[score] === best) tr.className = "best";
      const dps = element("td", format(row.dps));
      if (scene) {
        const priorityDps = element("small", `优先目标 ${format(row.priorityDps)}`);
        priorityDps.className = "cosmic-muted result-priority-dps";
        dps.append(priorityDps);
      }
      if (gearComparison) {
        dps.className = "result-dps";
        const bar = element("meter");
        bar.max = Math.max(1, best);
        bar.value = row[score];
        bar.setAttribute("aria-hidden", "true");
        dps.append(bar);
      }
      tr.append(name, dps, element("td", delta),
        element("td", row[errorKey] == null ? "—" : `±${format(row[errorKey])}`), element("td", format(row.iterations)));
      return tr;
    });
    const weightRows = Object.entries(result.weights).map(([stat, value]) => {
      const error = result.weightErrors[stat];
      const margin = error == null ? "" : ` ±${weightNumber.format(error)}`;
      return element("li", `${options.stats[stat] || stat}：${weightNumber.format(value)}${margin}`);
    });
    get("weight-rows").replaceChildren(...weightRows);
    get("weight-results").hidden = !weightRows.length;
    get("engine-warnings").hidden = !result.warnings;
    get("warning-text").textContent = result.warnings;
    get("result-rows").replaceChildren(...rows);
    const settings = result.settings;
    const dbc = result.engine.dbc;
    const build = dbc?.[dbc.version_used] || dbc?.Live || dbc?.live;
    const metadata = [result.character.name,
      `${options.fightStyles[settings.fightStyle]}，${settings.targets} 目标，${settings.duration} 秒`,
      options.healthModes[settings.bossHealthMode],
      settings.bloodlust == null ? "" : settings.bloodlust ? `团队嗜血 ${settings.bloodlustTime} 秒` : "关闭团队嗜血",
      `${scene ? "正式复测" : "共分配"} ${format(settings.assignedIterations)} 次，耗时 ${result.elapsedSeconds} 秒`,
      `SimC ${[result.engine.version, result.engine.git_revision?.slice(0, 8), build?.wow_version].filter(Boolean).join(" / ")}`,
      build?.hotfix_date ? `热修数据 ${build.hotfix_date}` : "",
      scene ? `按${scoreLabel}排行` : result.apl ? "自定义 APL" : "默认 APL"];
    get("result-meta").replaceChildren(...metadata.filter(Boolean).map((value) => element("li", value)));
    get("result").hidden = false;
    renderScene(scene, result.strategy, settings.duration);
    renderQuickDetails(result.details);
    refreshTooltips();
  }

  async function simulate(mode) {
    if (busy || !options?.ready || !character) return;
    const isApl = mode === "apl";
    if (isApl) {
      if (!get("targets").reportValidity() || !get("duration").reportValidity()) return;
    } else if (!get("simulation").reportValidity()) return;
    const reportStatus = (message, error) => status(message, error, isApl ? "apl-message" : "job-status");
    const settings = {fightStyle: get("fight-style").value, targets: Number(get("targets").value),
      duration: Number(get("duration").value), iterations: Number(get("iterations").value),
      bossHealthMode: get("boss-health-mode").value, bloodlust: get("bloodlust").checked,
      bloodlustTime: get("bloodlust-time").valueAsNumber,
      raidBuffOverrides: [...get("raid-buff-list").querySelectorAll("input:checked")].map((input) => input.value)};
    if (isApl) settings.bloodlustTime = 0;
    if (settings.fightStyle === "Custom" && !isApl) {
      if (mode === "weights") {
        reportStatus("自定义场景支持快速模拟、快速换装和套装比较。", true);
        return;
      }
      settings.sceneEvents = sceneEvents();
      settings.sceneObjective = get("scene-objective").value;
    }
    const payload = {mode, profile: get("profile").value, settings};
    if (modes.has(mode)) {
      payload.plans = selectedPlans();
      if (!payload.plans.length || payload.plans.length > options.maxPlans) {
        reportStatus(`请选择 1 至 ${options.maxPlans} 套装备方案。`, true);
        return;
      }
    }
    if (mode === "quick") {
      payload.talentPlans = selectedTalentPlans();
      if (payload.talentPlans.length > options.maxTalentPlans) {
        reportStatus(`最多比较 ${options.maxTalentPlans} 套备选天赋。`, true);
        return;
      }
    }
    if (mode === "weights") {
      payload.stats = selectedStats();
      if (!payload.stats.length) {
        status("请至少选择一项属性。", true);
        return;
      }
    }
    if (!isApl && get("apl-mode").value === "custom") payload.apl = get("apl").value;
    await followJob(api("jobs", payload), mode);
  }

  async function followJob(pending, mode) {
    const isApl = mode === "apl";
    const reportStatus = (message, error) => status(message, error, isApl ? "apl-message" : "job-status");
    busy = true;
    updateButtons();
    const starting = isApl ? "正在读取默认 APL。" : "正在提交模拟。";
    showProgress({message: starting});
    reportStatus(starting);
    try {
      let job = await pending;
      jobId = job.id;
      updateButtons();
      while (["queued", "running"].includes(job.status)) {
        showProgress(job);
        reportStatus(job.position ? `${job.message} 排队第 ${job.position} 位。` : job.message);
        job = await waitForJobUpdate(jobId, reportStatus);
      }
      showProgress(job);
      reportStatus(job.message, job.status === "failed");
      if (job.status === "complete") {
        if (isApl) {
          const {actions, character: imported, engine} = job.result;
          if (!actions?.trim()) throw new Error("SimC 未返回默认 APL。");
          showDefaultApl(actions);
          const version = [engine.version, engine.git_revision?.slice(0, 8)].filter(Boolean).join(" / ");
          reportStatus(`已读取 ${imported.name}（${imported.class} / ${imported.spec}）的默认 APL。${version && `SimC ${version}`}`);
        } else renderResult(job.result);
      }
    } catch (error) {
      reportStatus(error.message, true);
    } finally {
      jobId = null;
      busy = false;
      updateButtons();
    }
  }

  get("profile").addEventListener("input", () => {
    if (character) {
      character = null;
      showCharacter();
    }
  });
  get("import").addEventListener("click", importProfile);
  get("mode").addEventListener("change", updateMode);
  get("fight-style").addEventListener("change", updateBudget);
  get("bloodlust").addEventListener("change", updateBudget);
  get("add-scene-event").addEventListener("click", addSceneEvent);
  get("gear-method-select").addEventListener("change", updateMode);
  get("simulation").addEventListener("input", updateBudget);
  get("simulation").addEventListener("submit", (event) => { event.preventDefault(); simulate(get("mode").value); });
  get("add-plan").addEventListener("click", () => { addPlan(); updateMode(); });
  get("add-talent").addEventListener("click", addTalent);
  get("cast-search").addEventListener("input", renderCasts);
  get("apl-mode").addEventListener("change", updateAplMode);
  get("export-apl").addEventListener("click", () => simulate("apl"));
  get("apply-apl").addEventListener("click", () => {
    get("apl").value = get("default-apl").value;
    status("默认 APL 已填入自定义编辑框。", false, "apl-message");
    get("apl").focus();
  });
  get("save-apl").addEventListener("click", () => {
    try {
      localStorage.setItem(aplKey(), get("apl").value);
      status("已为此专精保存到当前浏览器。", false, "apl-message");
    } catch { status("当前浏览器无法保存动作表。", true, "apl-message"); }
  });
  get("cancel").addEventListener("click", async () => {
    if (!jobId) return;
    try { status((await api(`jobs/${jobId}/cancel`, {}, AbortSignal.timeout(10000))).message); }
    catch (error) { status(error.message, true); }
  });

  api("options").then((settings) => {
    options = settings;
    get("engine-state").textContent = options.ready ? "SimC 就绪" : options.message;
    for (const [value, label] of Object.entries(options.fightStyles)) get("fight-style").add(new Option(label, value));
    for (const [value, label] of Object.entries(options.healthModes)) get("boss-health-mode").add(new Option(label, value));
    get("boss-health-mode").value = "declining";
    for (const [value, name] of Object.entries(options.raidBuffs)) {
      const label = element("label", name);
      label.className = "check";
      const input = element("input");
      input.type = "checkbox";
      input.value = value;
      input.checked = value !== "mortal_wounds";
      label.prepend(input);
      get("raid-buff-list").append(label);
    }
    for (const [value, label] of Object.entries(options.sceneEventTypes)) get("scene-type").add(new Option(label, value));
    for (const [value, label] of Object.entries(options.stats)) {
      const checkbox = element("input");
      checkbox.type = "checkbox";
      checkbox.value = value;
      checkbox.checked = options.defaultStats.includes(value);
      const field = element("label");
      field.className = "check";
      field.append(checkbox, label);
      get("stats").append(field);
    }
    get("iterations").value = options.recommendedIterations;
    updateMode();
    updateButtons();
    updateAplMode();
    if (options.activeJob) followJob(options.activeJob, options.activeJob.mode);
  }).catch((error) => { get("engine-state").textContent = error.message; });
})();
