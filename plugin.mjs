// Plugin: quest-adaptive — auto-generated, do not edit
export default function(sdk, deps) {
const React = deps.react;
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __esm = (fn, res) => function __init() {
  return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
};
var __commonJS = (cb, mod) => function __require() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// factory-ext-lucide-react:lucide-react
var require_lucide_react = __commonJS({
  "factory-ext-lucide-react:lucide-react"(exports, module) {
    module.exports = deps["lucide-react"];
  }
});

// factory-ext-@brainquest/plugin-sdk:../quest-helpers
var require_quest_helpers = __commonJS({
  "factory-ext-@brainquest/plugin-sdk:../quest-helpers"(exports, module) {
    module.exports = sdk;
  }
});

// factory-ext-react:react
var require_react = __commonJS({
  "factory-ext-react:react"(exports, module) {
    module.exports = deps.react;
  }
});

// factory-ext-react-router-dom:react-router-dom
var require_react_router_dom = __commonJS({
  "factory-ext-react-router-dom:react-router-dom"(exports, module) {
    module.exports = deps["react-router-dom"];
  }
});

// factory-host:../../store
var require_store = __commonJS({
  "factory-host:../../store"(exports, module) {
    module.exports = deps.host;
  }
});

// factory-host:../useQuestData
var require_useQuestData = __commonJS({
  "factory-host:../useQuestData"(exports, module) {
    module.exports = deps.host;
  }
});

// factory-host:@/components/ui/button
var require_button = __commonJS({
  "factory-host:@/components/ui/button"(exports, module) {
    module.exports = deps.host;
  }
});

// factory-host:@/components/ui/card
var require_card = __commonJS({
  "factory-host:@/components/ui/card"(exports, module) {
    module.exports = deps.host;
  }
});

// factory-host:@/components/ui/progress
var require_progress = __commonJS({
  "factory-host:@/components/ui/progress"(exports, module) {
    module.exports = deps.host;
  }
});

// factory-host:@/lib/utils
var require_utils = __commonJS({
  "factory-host:@/lib/utils"(exports, module) {
    module.exports = deps.host;
  }
});

// factory-host:../../ui
var require_ui = __commonJS({
  "factory-host:../../ui"(exports, module) {
    module.exports = deps.host;
  }
});

// src/plugins/quest-adaptive/QuestPage.tsx
var QuestPage_exports = {};
__export(QuestPage_exports, {
  default: () => QuestPage
});
function QuestPage() {
  const { subjectId } = (0, import_react_router_dom.useParams)();
  const nav = (0, import_react_router_dom.useNavigate)();
  const { subject, subjectContent, mapData } = (0, import_useQuestData.useQuestData)(subjectId);
  const suggestions = (0, import_react.useMemo)(() => {
    if (mapData.loading || !subject) return [];
    return subjectContent.map((c) => {
      const kn = mapData.knowledgeMap.get(c.id);
      const edges = mapData.discoveryMap.get(c.id) ?? [];
      const total = kn?.lexicon.length ?? 0;
      if (total === 0) return null;
      const discovered = edges.length;
      const avgStrength = edges.length > 0 ? edges.reduce((sum, e) => sum + (0, import_store.edgeStr)(e), 0) / edges.length : 0;
      const pct = Math.round(discovered / total * 100);
      const priority = discovered === 0 ? 1e3 : (1 - discovered / total) * 500 + (1 - avgStrength) * 300;
      const reason = discovered === 0 ? "Nowy materia\u0142 \u2014 zacznij odkrywa\u0107" : avgStrength < 0.3 ? "S\u0142aba retencja \u2014 powt\xF3rz materia\u0142" : pct < 50 ? "Ma\u0142o odkrytych termin\xF3w" : pct < 80 ? "Blisko celu \u2014 doko\u0144cz odkrywanie" : "Utrzymuj wiedz\u0119 \u2014 powt\xF3rka";
      return {
        contentId: c.id,
        title: c.title,
        category: c.category || "Materia\u0142y",
        reason,
        priority,
        pct,
        readerUrl: `/${subjectId}/reader/${encodeURIComponent(c.category || "default")}/${c.id}`
      };
    }).filter((s) => s !== null).sort((a, b) => b.priority - a.priority);
  }, [subject, subjectContent, mapData, subjectId]);
  const overallPct = (0, import_react.useMemo)(() => {
    if (!suggestions.length) return 0;
    return Math.round(suggestions.reduce((sum, s) => sum + s.pct, 0) / suggestions.length);
  }, [suggestions]);
  if (mapData.loading) return /* @__PURE__ */ React.createElement(import_ui.Loading, null);
  if (!suggestions.length) return /* @__PURE__ */ React.createElement(
    import_ui.EmptyState,
    {
      icon: import_lucide_react.Brain,
      title: "Brak materia\u0142\xF3w",
      description: "Zaimportuj materia\u0142y, \u017Ceby dosta\u0107 sugestie",
      action: () => nav(subjectId ? `/${subjectId}/baza` : "/baza"),
      actionLabel: "Wr\xF3\u0107 do Bazy"
    }
  );
  const top = suggestions[0];
  return /* @__PURE__ */ React.createElement(import_ui.PageScroll, null, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement(import_ui.SectionLabel, null, "Adaptacyjny \u2014 ", subject?.title), /* @__PURE__ */ React.createElement("div", { className: "flex items-center gap-3 mt-2" }, /* @__PURE__ */ React.createElement(import_progress.Progress, { value: overallPct, className: "flex-1" }), /* @__PURE__ */ React.createElement("span", { className: "text-xs text-gray-500 tabular-nums font-medium" }, overallPct, "%"))), /* @__PURE__ */ React.createElement(import_card.Card, { className: (0, import_utils.cn)("p-5", "bg-indigo-50/50 border-indigo-200") }, /* @__PURE__ */ React.createElement("div", { className: "flex items-center gap-2 mb-3" }, /* @__PURE__ */ React.createElement(import_lucide_react.Sparkles, { size: 16, className: "text-indigo-500" }), /* @__PURE__ */ React.createElement("span", { className: "text-[10px] uppercase tracking-wider text-indigo-500 font-semibold" }, "Sugerowane teraz")), /* @__PURE__ */ React.createElement("div", { className: "text-[15px] font-bold text-gray-900" }, top.title), /* @__PURE__ */ React.createElement("div", { className: "text-[12px] text-gray-500 mt-1" }, top.reason), /* @__PURE__ */ React.createElement("div", { className: "flex items-center gap-3 mt-3" }, /* @__PURE__ */ React.createElement(import_progress.Progress, { value: top.pct, className: "flex-1" }), /* @__PURE__ */ React.createElement("span", { className: "text-[11px] text-gray-400 tabular-nums" }, top.pct, "%")), /* @__PURE__ */ React.createElement("div", { className: "mt-4" }, /* @__PURE__ */ React.createElement(import_button.Button, { onClick: () => nav(top.readerUrl) }, "Zacznij ", /* @__PURE__ */ React.createElement(import_lucide_react.ChevronRight, { size: 14 })))), suggestions.length > 1 && /* @__PURE__ */ React.createElement("section", null, /* @__PURE__ */ React.createElement(import_ui.SectionLabel, null, "Kolejne w kolejce"), /* @__PURE__ */ React.createElement("div", { className: "space-y-2 mt-2" }, suggestions.slice(1).map((s) => /* @__PURE__ */ React.createElement(import_card.Card, { key: s.contentId, className: "p-3" }, /* @__PURE__ */ React.createElement("div", { className: "flex items-center gap-3" }, /* @__PURE__ */ React.createElement(import_lucide_react.TrendingDown, { size: 14, className: "shrink-0 text-gray-400" }), /* @__PURE__ */ React.createElement("div", { className: "flex-1 min-w-0" }, /* @__PURE__ */ React.createElement("div", { className: "flex items-center gap-2" }, /* @__PURE__ */ React.createElement("span", { className: "text-[12px] font-medium text-gray-900 truncate" }, s.title), /* @__PURE__ */ React.createElement("span", { className: "text-[10px] text-gray-400 shrink-0" }, s.category)), /* @__PURE__ */ React.createElement("div", { className: "text-[11px] text-gray-400 mt-0.5" }, s.reason)), /* @__PURE__ */ React.createElement("div", { className: "flex items-center gap-2 shrink-0" }, /* @__PURE__ */ React.createElement("span", { className: "text-[11px] text-gray-400 tabular-nums" }, s.pct, "%"), /* @__PURE__ */ React.createElement(import_button.Button, { size: "sm", variant: "ghost", onClick: () => nav(s.readerUrl) }, /* @__PURE__ */ React.createElement(import_lucide_react.ChevronRight, { size: 14 })))))))));
}
var import_react, import_react_router_dom, import_lucide_react, import_store, import_useQuestData, import_button, import_card, import_progress, import_utils, import_ui;
var init_QuestPage = __esm({
  "src/plugins/quest-adaptive/QuestPage.tsx"() {
    import_react = __toESM(require_react(), 1);
    import_react_router_dom = __toESM(require_react_router_dom(), 1);
    import_lucide_react = __toESM(require_lucide_react(), 1);
    import_store = __toESM(require_store(), 1);
    import_useQuestData = __toESM(require_useQuestData(), 1);
    import_button = __toESM(require_button(), 1);
    import_card = __toESM(require_card(), 1);
    import_progress = __toESM(require_progress(), 1);
    import_utils = __toESM(require_utils(), 1);
    import_ui = __toESM(require_ui(), 1);
  }
});

// src/plugins/quest-adaptive/plugin.ts
var import_lucide_react2 = __toESM(require_lucide_react(), 1);
var import_quest_helpers = __toESM(require_quest_helpers(), 1);
(0, import_quest_helpers.registerQuestPlugin)({
  id: "quest-adaptive",
  label: "Adaptacyjny",
  navLabel: "Adaptacyjny",
  description: "System sugeruje na podstawie Twoich wynik\xF3w \u2014 uczy tam gdzie jeste\u015B najs\u0142abszy.",
  icon: import_lucide_react2.Brain,
  load: () => Promise.resolve().then(() => (init_QuestPage(), QuestPage_exports))
});

}
