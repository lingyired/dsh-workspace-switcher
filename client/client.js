window.__ModuleLoader__.load({
  id: "dsh-workspace-switcher",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
    var React = require("react");
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all2) => {
  for (var name in all2)
    __defProp(target, name, { get: all2[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/client/index.tsx
var index_exports = {};
__export(index_exports, {
  apply: () => apply,
  inject: () => inject
});
module.exports = __toCommonJS(index_exports);

// src/style.js
var classMap = {
  "WorkspacePicker": {
    "modalAction": "ws_cbb302",
    "modalError": "ws_4b4f50",
    "menuStatus": "ws_97dc21",
    "pathSuffix": "ws_2f17ff",
    "disambiguated": "ws_af7a96",
    "title": "ws_c8a668"
  },
  "IssuesPanel": {
    "root": "ws_8fb4a0",
    "header": "ws_4f5840",
    "repo": "ws_d9a76d",
    "count": "ws_6d0c8e",
    "refresh": "ws_cc1fca",
    "pin": "ws_3cce6d",
    "pinOn": "ws_244607",
    "list": "ws_9cdbd4",
    "row": "ws_b9a2f8",
    "selected": "ws_1b325e",
    "number": "ws_a42b9f",
    "title": "ws_9f7bd9",
    "bound": "ws_04ad8a",
    "note": "ws_0e1036",
    "footer": "ws_f74ae2",
    "status": "ws_ba090c",
    "actions": "ws_af969f",
    "primary": "ws_36c98d",
    "secondary": "ws_f54887",
    "detail": "ws_d4b0e5",
    "detailMeta": "ws_5aa13e",
    "body": "ws_e2c2ec",
    "bodyText": "ws_982f8d",
    "bodyImage": "ws_7f416a",
    "detailNote": "ws_7843bf",
    "filters": "ws_679627",
    "filter": "ws_6fd8ae",
    "filterActive": "ws_ecedad",
    "filterReset": "ws_2bd0d1",
    "rowText": "ws_c0e615",
    "labels": "ws_c740d1",
    "label": "ws_f88cb5",
    "refreshing": "ws_29c1e7",
    "spinning": "ws_12ce37",
    "titleLine": "ws_89b4c3",
    "meta": "ws_54089b"
  },
  "AppearanceGlyph": {
    "image": "ws_2f5e10"
  },
  "Rows": {
    "projectRow": "ws_1c16fc",
    "sessionRow": "ws_8a6a4a",
    "selected": "ws_211d22",
    "dragPreview": "ws_a70870",
    "searchResultRow": "ws_1879b2",
    "searchResultHeading": "ws_7f54a7",
    "searchResultTitle": "ws_4ab83d",
    "searchResultMeta": "ws_6eea57",
    "searchResultWorkspace": "ws_8b7448",
    "searchResultSnippet": "ws_3c3b72",
    "rowActions": "ws_af7b1a",
    "title": "ws_f81ee2",
    "slot": "ws_4f402a",
    "visuallyHidden": "ws_dc93ca",
    "folderActive": "ws_67e2c2",
    "chevron": "ws_0ed0e2",
    "folder": "ws_599044",
    "arrow": "ws_7ee66f",
    "arrowOpen": "ws_ae78c2",
    "projectText": "ws_c32fab",
    "renameInput": "ws_61bbcf",
    "meta": "ws_1e5a8a",
    "time": "ws_6d87de",
    "pinIndicator": "ws_4a6807",
    "archived": "ws_26b93c",
    "dot": "ws_4f8583",
    "menuOpen": "ws_28026c",
    "rowQuickActions": "ws_efdba1",
    "rowResting": "ws_a2116a",
    "timestamp": "ws_f06cf8",
    "pinnedAction": "ws_e6faf0",
    "dropBefore": "ws_d9e4bc",
    "dropAfter": "ws_727d29",
    "hoverContent": "ws_4ab271",
    "hoverTitle": "ws_cc4542",
    "hoverPath": "ws_4d9e14",
    "hoverTime": "ws_ef5830",
    "hoverStatus": "ws_f7e75c",
    "hoverArchived": "ws_8d6bb7",
    "iconButton": "ws_521e7a",
    "issuePrefix": "ws_66cb44",
    "tinted": "ws_1f2017",
    "appearanceGlyph": "ws_1b7e31",
    "runningSpinner": "ws_ee068c"
  },
  "SessionAppearanceEditor": {
    "sections": "ws_38de50",
    "section": "ws_7be816",
    "heading": "ws_10674e",
    "swatches": "ws_1b3fa3",
    "swatch": "ws_c28875",
    "colorRow": "ws_b3cdae",
    "rowLabel": "ws_6700b9",
    "colorInput": "ws_00623e",
    "custom": "ws_6ba5cb",
    "search": "ws_9a583d",
    "input": "ws_988f53",
    "icons": "ws_d2dcd1",
    "iconButton": "ws_e1a442",
    "note": "ws_dd5b5f",
    "error": "ws_188b4f",
    "footerClear": "ws_19c0d3",
    "iconRow": "ws_8b68f2",
    "iconPreview": "ws_95f811",
    "iconPreviewImage": "ws_997cac",
    "iconPlaceholder": "ws_7b2beb",
    "filePick": "ws_1fbc2c",
    "removeIcon": "ws_92bad4"
  },
  "WorkSwitcher": {
    "root": "ws_09fdfc",
    "toolbar": "ws_5f951c",
    "pinToggle": "ws_15f37d",
    "pinOn": "ws_4516d5",
    "tiles": "ws_834ccb",
    "tile": "ws_68ae1b",
    "selected": "ws_16a56d",
    "tileIcon": "ws_a3162c",
    "tileText": "ws_776802",
    "tileName": "ws_660375",
    "tileMeta": "ws_072743",
    "tileCount": "ws_05cc67",
    "tileSpinner": "ws_aeecf0",
    "tileBadges": "ws_91e8b2",
    "statusDot": "ws_f3346b",
    "dotPending": "ws_f63730",
    "dotDone": "ws_45bf30",
    "dotFailed": "ws_ffe1a4",
    "tileAdd": "ws_bc7964",
    "more": "ws_7b122e",
    "sections": "ws_3b26a5",
    "section": "ws_de203d",
    "sectionLabel": "ws_e7cb4e",
    "rows": "ws_c95536",
    "empty": "ws_18e9f2",
    "issuesHead": "ws_735d1a",
    "repoChip": "ws_e9067f",
    "issueCount": "ws_7c826c",
    "issueRefresh": "ws_778296",
    "issueRows": "ws_a1b721",
    "issueRow": "ws_9018bd",
    "issueNumber": "ws_d1dbea",
    "issueTitle": "ws_442913",
    "issueNote": "ws_3ad774",
    "issueMore": "ws_1ba897",
    "tileImage": "ws_fb96da",
    "tinted": "ws_40f318",
    "spinning": "ws_ad6956",
    "labelMenu": "ws_3b2039",
    "labelSummary": "ws_b04ec4",
    "labelSummaryState": "ws_f10204",
    "labelBody": "ws_a830a9",
    "labelOption": "ws_c3b4b5",
    "labelDot": "ws_fdd32d",
    "labelName": "ws_db7684",
    "labelReset": "ws_6ade36",
    "issueText": "ws_ef86f4",
    "issueLabels": "ws_71e5f0",
    "issueLabel": "ws_54de22",
    "insertMark": "ws_400767"
  },
  "WorkspaceBrowser": {
    "root": "ws_d28b59",
    "iconButton": "ws_1639b9",
    "searchButton": "ws_d04b48",
    "clearButton": "ws_fac5e5",
    "viewOptionsMenu": "ws_550015",
    "sectionHeader": "ws_3eb83a",
    "searchSpacingMotion": "ws_ebf2af",
    "sectionLabel": "ws_2b7587",
    "sectionLabelHidden": "ws_6b7341",
    "searchSlot": "ws_a97b32",
    "searchSlotExpanded": "ws_0f4c68",
    "headerActions": "ws_462115",
    "headerActionsHidden": "ws_16155e",
    "search": "ws_559bfe",
    "wide": "ws_a6373e",
    "searchExpanded": "ws_2579ab",
    "searchInput": "ws_434abf",
    "rail": "ws_6a25bd",
    "listArea": "ws_6909f2",
    "treeBody": "ws_407537",
    "list": "ws_b7c9fc",
    "flatList": "ws_df54ff",
    "searchTree": "ws_bf46f4",
    "groupSection": "ws_fd513a",
    "searchStatus": "ws_b0d482",
    "skeletonRow": "ws_27af9c",
    "skeletonDot": "ws_596d3a",
    "skeletonBars": "ws_8025fc",
    "skeletonBar": "ws_bf21c6",
    "skeletonBarWide": "ws_d5d99a",
    "listTopDropIndicator": "ws_c9830f",
    "workspaceDropBefore": "ws_1a2025",
    "workspaceDropAfter": "ws_41cc81",
    "listTopDropActive": "ws_8aa04a",
    "sessionOverflowButton": "ws_e4b0cc",
    "empty": "ws_6762c7",
    "emptyState": "ws_c030d8",
    "emptyAction": "ws_bd807f",
    "renameInput": "ws_5b6612",
    "renameError": "ws_3acd95",
    "deleteAction": "ws_c64346",
    "deleteStatus": "ws_7e1973",
    "archiveActivity": "ws_18ca20"
  }
};
var WorkspacePicker = classMap["WorkspacePicker"];
var IssuesPanel = classMap["IssuesPanel"];
var AppearanceGlyph = classMap["AppearanceGlyph"];
var Rows = classMap["Rows"];
var SessionAppearanceEditor = classMap["SessionAppearanceEditor"];
var WorkSwitcher = classMap["WorkSwitcher"];
var WorkspaceBrowser = classMap["WorkspaceBrowser"];
function injectStyles() {
  let style = document.getElementById("dsh-work-switcher-css");
  if (style === null) {
    style = document.createElement("style");
    style.id = "dsh-work-switcher-css";
    document.head.appendChild(style);
  }
  style.textContent = `/* The adoption error dialog's footer and message styles; the dialog itself is
 * the shared Modal (same figma dialog family as the browser's own dialogs). */
.ws_cbb302 {
  min-width: 72px;
}

.ws_4b4f50,
.ws_97dc21 {
  margin-top: 8px;
  font-size: 12px;
  line-height: 18px;
}

.ws_4b4f50 {
  color: var(--dsw-alias-state-error-primary);
}

.ws_97dc21,
.ws_2f17ff {
  color: var(--dsw-alias-label-secondary);
}

/* A same-titled Workspace row: the title shrinks first and the path suffix
 * keeps at least the leading segments that tell the rows apart. */
.ws_af7a96 {
  display: flex;
  gap: 4px;
  min-width: 0;
}

.ws_c8a668,
.ws_2f17ff {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
}

.ws_2f17ff {
  flex: none;
  max-width: 75%;
}

/* Right-panel Issues page: a fixed header, the scrolling issue list, and an
   action footer that always shows the current Session's binding. */
.ws_8fb4a0 {
  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: 0;
  box-sizing: border-box;
  color: var(--dsw-alias-label-primary);
}

.ws_4f5840 {
  display: flex;
  align-items: center;
  gap: 8px;
  flex: none;
  height: 42px;
  padding: 0 12px;
  border-bottom: 0.5px solid var(--dsw-alias-border-l2);
}

.ws_d9a76d {
  overflow: hidden;
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  font-weight: 600;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.ws_6d0c8e {
  color: var(--dsw-alias-label-tertiary);
  font-size: 11px;
  font-variant-numeric: tabular-nums;
}

.ws_cc1fca {
  display: grid;
  place-items: center;
  width: 24px;
  height: 24px;
  padding: 0;
  border: 0;
  border-radius: var(--dsw-radius-sm);
  background: transparent;
  color: var(--dsw-alias-label-tertiary);
  cursor: pointer;
}

@media (hover: hover) {
  .ws_cc1fca:hover {
    background: var(--dsw-alias-interactive-bg-hover);
    color: var(--dsw-alias-label-primary);
  }
}

/* Pin toggle at the header's right cluster: keeps the column open. */
.ws_3cce6d {
  display: grid;
  place-items: center;
  width: 24px;
  height: 24px;
  margin-left: auto;
  padding: 0;
  border: 0;
  border-radius: var(--dsw-radius-sm);
  background: transparent;
  color: var(--dsw-alias-label-tertiary);
  cursor: pointer;
  transition: background-color 120ms ease, color 120ms ease;
}

@media (hover: hover) {
  .ws_3cce6d:hover {
    background: var(--dsw-alias-interactive-bg-hover);
    color: var(--dsw-alias-label-primary);
  }
}

.ws_244607 {
  background: var(--dsw-alias-button-ghost-active-fill);
  color: var(--dsw-alias-brand-primary);
}

.ws_9cdbd4 {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 8px 8px 10px;
}

.ws_b9a2f8 {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  width: 100%;
  padding: 7px 8px;
  border: 0;
  border-radius: var(--dsw-radius-md);
  background: transparent;
  color: var(--dsw-alias-label-primary);
  text-align: left;
  cursor: pointer;
  transition: background-color 120ms ease, box-shadow 120ms ease;
}

@media (hover: hover) {
  .ws_b9a2f8:hover {
    background: var(--dsw-alias-interactive-bg-hover);
  }
}

.ws_1b325e {
  background: var(--dsw-alias-button-ghost-active-fill);
  box-shadow: inset 2px 0 0 0 var(--dsw-alias-brand-primary), inset 0 0 0 0.5px var(--dsw-alias-border-l2);
}

.ws_a42b9f {
  flex: none;
  margin-top: 1px;
  padding: 0 6px;
  border-radius: 999px;
  background: var(--dsw-alias-bg-layer-2);
  /* GitHub issue-link blue, matching the Session row's #n prefix. */
  color: light-dark(#0969da, #4493f8);
  font-size: 10.5px;
  font-weight: 600;
  line-height: 17px;
  font-variant-numeric: tabular-nums;
}

.ws_9f7bd9 {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  font-size: 13px;
  font-weight: 500;
  line-height: 18px;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.ws_04ad8a {
  flex: none;
  color: var(--dsw-alias-brand-primary);
  font-size: 8px;
}

.ws_0e1036 {
  padding: 10px 4px;
  color: var(--dsw-alias-label-tertiary);
  font-size: 12px;
}

.ws_f74ae2 {
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: none;
  padding: 10px 12px 12px;
  border-top: 0.5px solid var(--dsw-alias-border-l2);
}

.ws_ba090c {
  color: var(--dsw-alias-label-tertiary);
  font-size: 11px;
}

.ws_af969f {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.ws_36c98d,
.ws_f54887 {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 30px;
  padding: 0 12px;
  border: 0.5px solid transparent;
  border-radius: var(--dsw-radius-sm);
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
}

.ws_36c98d {
  background: var(--dsw-alias-button-contrast-fill);
  color: var(--dsw-alias-label-primary-inverted);
}

.ws_f54887 {
  border-color: var(--dsw-alias-border-l2);
  background: transparent;
  color: var(--dsw-alias-label-secondary);
}

.ws_36c98d:disabled,
.ws_f54887:disabled {
  opacity: 0.45;
  cursor: default;
}

/* Inline issue body: the row stays the selection target, the body expands
   beneath it so reading an issue never leaves the page. */
.ws_d4b0e5 {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin: 2px 8px 6px 12px;
  padding: 8px 10px;
  border-left: 2px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-layer-2);
  border-radius: var(--dsw-radius-sm);
}

.ws_5aa13e {
  color: var(--dsw-alias-label-tertiary);
  font-size: 11px;
}

.ws_e2c2ec {
  display: flex;
  flex-direction: column;
  gap: 8px;
  max-height: 260px;
  overflow: auto;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  color: var(--dsw-alias-label-primary);
  font-size: 12px;
  line-height: 1.6;
}

.ws_982f8d {
  white-space: pre-wrap;
}

/* Screenshots pasted into an issue render at the panel's width, never wider. */
.ws_7f416a {
  display: block;
  max-width: 100%;
  height: auto;
  border-radius: var(--dsw-radius-sm);
  border: 1px solid var(--dsw-alias-border-l2);
}

.ws_7843bf {
  color: var(--dsw-alias-label-tertiary);
  font-size: 12px;
}

/* Label filter row: one chip per repository label plus an unpinned \u201Call\u201D. */
.ws_679627 {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  padding: 0 12px 6px;
}

.ws_6fd8ae {
  padding: 2px 9px;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 999px;
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  font-size: 11px;
  line-height: 18px;
  cursor: pointer;
  transition: background-color 120ms ease, color 120ms ease, border-color 120ms ease;
}

@media (hover: hover) {
  .ws_6fd8ae:hover {
    background: var(--dsw-alias-interactive-bg-hover);
    color: var(--dsw-alias-label-primary);
  }
}

.ws_ecedad {
  background: var(--dsw-alias-button-ghost-active-fill);
  border-color: var(--dsw-alias-border-l3);
  color: var(--dsw-alias-label-primary);
}

/* Reset chip that re-includes every filtered-out label. */
.ws_2bd0d1 {
  margin-left: auto;
  border-style: dashed;
}

.ws_c0e615 {
  display: flex;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
  flex: 1;
}

.ws_c740d1 {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}

.ws_f88cb5 {
  --dsh-label-color: var(--dsw-alias-label-tertiary);
  padding: 0 7px;
  border: 1px solid color-mix(in srgb, var(--dsh-label-color) 32%, transparent);
  border-radius: 999px;
  background: color-mix(in srgb, var(--dsh-label-color) 16%, transparent);
  color: var(--dsh-label-color);
  font-size: 10.5px;
  line-height: 17px;
}


.ws_29c1e7 {
  color: var(--dsw-alias-label-tertiary);
  font-size: 11px;
}

@keyframes issue-spin {
  to { transform: rotate(360deg); }
}

.ws_12ce37 {
  animation: issue-spin 0.9s linear infinite;
}

@media (prefers-reduced-motion: reduce) {
  .ws_12ce37 {
    animation: none;
    opacity: 0.6;
  }
}

/* Labels sit beside the title on one line, GitHub-style; overflow wraps. */
.ws_89b4c3 {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px;
  min-width: 0;
}

.ws_c740d1,
.ws_c0e615 {
  gap: 4px;
}

/* Meta row: bind state plus relative time. */
.ws_54089b {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 1px;
  color: var(--dsw-alias-label-tertiary);
  font-size: 11px;
}

.ws_2f5e10 {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
  border-radius: var(--dsw-radius-xs);
}

.ws_1c16fc,
.ws_8a6a4a {
  display: flex;
  align-items: center;
  gap: var(--dsh-sidebar-label-gap);
  border-radius: var(--dsw-radius-md);
  border-inline: var(--dsh-sidebar-paint-inset) solid transparent;
  background-clip: padding-box;
  box-sizing: border-box;
  padding: 0 8px;
  padding-inline-start: calc(var(--dsh-sidebar-row-padding) - var(--dsh-sidebar-paint-inset) + var(--dsh-workspace-indent, 0px));
  cursor: pointer;
  -webkit-user-select: none;
  user-select: none;
  color: var(--dsw-alias-label-primary);
  transition: background-color 120ms ease, box-shadow 120ms ease;
}

@media (hover: hover) {
  .ws_1c16fc:hover {
    background-color: var(--dsw-alias-interactive-bg-hover);
  }
}

.ws_8a6a4a.ws_211d22 {
  background-color: var(--dsw-alias-interactive-bg-hover);
  box-shadow: inset 2px 0 0 0 var(--dsw-alias-brand-primary);
}

.ws_a70870 {
  background: var(--dsw-specific-sidebar-fill);
}

.ws_1879b2 {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  width: 100%;
  min-height: 48px;
  box-sizing: border-box;
  border: none;
  border-radius: var(--dsw-radius-lg);
  padding: 4px calc(var(--dsh-sidebar-row-padding) - var(--dsh-sidebar-paint-inset));
  border-inline: var(--dsh-sidebar-paint-inset) solid transparent;
  background: transparent;
  background-clip: padding-box;
  cursor: pointer;
  text-align: left;
  color: var(--dsw-alias-label-primary);
}

@media (hover: hover) {
  .ws_1879b2:hover {
    background-color: var(--dsw-alias-interactive-bg-hover);
  }
}

.ws_1879b2.ws_211d22 {
  background-color: var(--dsw-alias-interactive-bg-hover);
}

.ws_7f54a7 {
  display: flex;
  align-items: center;
  min-width: 0;
}

.ws_4ab83d {
  flex: 0 1 auto;
  min-width: 0;
  margin: 0 var(--dsh-sidebar-label-gap);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 14px;
  line-height: 20px;
}

.ws_6eea57 {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  margin-left: calc(16px + var(--dsh-sidebar-label-gap));
}

.ws_8b7448,
.ws_3c3b72 {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 12px;
  line-height: 17px;
}

.ws_8b7448 {
  flex: none;
  max-width: 40%;
  color: var(--dsw-alias-label-tertiary);
}

/* The 40% share only protects a snippet; a snippetless match keeps the row. */
.ws_8b7448:only-child {
  max-width: 100%;
}

.ws_3c3b72 {
  flex: 1;
  min-width: 0;
  color: var(--dsw-alias-label-secondary);
}

/* Compact one-line Workspace row after removing the session-count subtitle. */
.ws_1c16fc {
  height: 32px;
  align-items: center;
  box-sizing: border-box;
}

.ws_1c16fc .ws_af7b1a {
  height: 20px;
}

/* Session titles share the workspace icon slot and compact label gap. */
.ws_8a6a4a {
  height: 34px;
  gap: 0;
}

.ws_8a6a4a .ws_f81ee2 {
  margin: 0 12px 0 var(--dsh-sidebar-label-gap);
}

.ws_4f402a {
  flex: none;
  width: 16px;
  height: 20px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--dsw-alias-label-tertiary);
}

.ws_dc93ca {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}

.ws_67e2c2 {
  color: var(--dsw-alias-state-business-primary);
}


/* Project leading slot: folder by default, expand arrow on row hover. */
.ws_1c16fc .ws_0ed0e2 { display: none; }
@media (hover: hover) {
  .ws_1c16fc:hover .ws_0ed0e2 { display: inline-flex; }

  .ws_1c16fc:hover .ws_599044 { display: none; }
}

/* Expand arrow (filled triangle): points right closed, rotates to point down open. */
.ws_7ee66f {
  transition: transform 150ms var(--ds-ease-in-out);
}

.ws_ae78c2 {
  transform: rotate(90deg);
}

.ws_c32fab {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.ws_f81ee2 {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 14px;
  line-height: 20px;
}

.ws_61bbcf {
  min-width: 0;
  font-size: 14px;
  line-height: 20px;
  padding: 0 2px;
  border: 0.5px solid var(--dsw-alias-border-l4);
  border-radius: var(--dsw-radius-sm);
  background: var(--dsw-alias-button-elevated-fill);
  color: inherit;
  outline: none;
}

/* Hovering a session row marquees a title wider than its cell: the shared
   hover marquee carries it at a constant speed to its far edge while the
   pointer rests on the row, holds it there, fades the edges that still hide
   text, and returns it to the start in one step when the pointer leaves. */
.ws_8a6a4a .ws_f81ee2 {
  flex: 1;
}

.ws_1e5a8a {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 12px;
  line-height: 20px;
  color: var(--dsw-alias-label-tertiary);
}

.ws_6d87de {
  flex: none;
  font-size: 11px;
  line-height: 16px;
  font-variant-numeric: tabular-nums;
  color: var(--dsw-alias-label-tertiary);
  margin-inline-end: -1px;
}

.ws_4a6807 {
  display: inline-flex;
  flex: none;
  width: 16px;
  height: 20px;
  align-items: center;
  justify-content: center;
  margin-left: 6px;
  color: var(--dsw-alias-label-caption);
}

/* Archived rows stay in place but read as inactive: titles drop to
   the caption label step (one step above dimmed, which reads as too faint
   over the sidebar fill). Archived search rows drop their meta line to the
   same step so both lines read as one unit. */
.ws_8a6a4a.ws_26b93c .ws_f81ee2,
.ws_1879b2.ws_26b93c .ws_4ab83d,
.ws_1879b2.ws_26b93c .ws_8b7448,
.ws_1879b2.ws_26b93c .ws_3c3b72 {
  color: var(--dsw-alias-label-caption);
}

.ws_4f8583 {
  flex: none;
}

/* The trailing strip keeps a shared gap between its fixed-size control boxes. */
.ws_af7b1a {
  flex: none;
  display: none;
  align-items: center;
  gap: 12px;
}

/* Keep 14px between the Session title and the first glyph, including its slot inset. */
.ws_8a6a4a .ws_af7b1a {
  margin-left: 1px;
}

@media (hover: hover) {
  .ws_1c16fc:hover .ws_af7b1a,
  .ws_1879b2:hover .ws_af7b1a {
    display: inline-flex;
  }
}

.ws_1c16fc.ws_28026c .ws_af7b1a {
  display: inline-flex;
}

.ws_efdba1 {
  display: contents;
}

/* The search heading has no trailing time cell, so the unarchive action
   right-aligns itself. */
.ws_7f54a7 .ws_af7b1a {
  margin-left: auto;
}

.ws_a2116a {
  flex: none;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--dsw-alias-label-tertiary);
}

.ws_a2116a .ws_4a6807 {
  margin-left: 0;
}

/* The unclipped hover state drops the ellipsis, which would otherwise cover
   the characters the marquee reached. Guarded because a touch tap
   latches \`:hover\` on the row after the title has already returned: an
   unguarded rule would strand that row without its ellipsis. */
@media (hover: hover) {
  .ws_8a6a4a:hover {
    background-color: var(--dsw-alias-interactive-bg-hover);
  }

  .ws_8a6a4a:hover .ws_af7b1a,
  .ws_8a6a4a.ws_28026c .ws_af7b1a,
  :global(html[data-input-modality='keyboard']) .ws_8a6a4a:focus-within .ws_af7b1a {
    display: inline-flex;
  }

  .ws_8a6a4a:hover .ws_a2116a,
  .ws_8a6a4a.ws_28026c .ws_a2116a,
  :global(html[data-input-modality='keyboard']) .ws_8a6a4a:focus-within .ws_a2116a {
    display: none;
  }

  .ws_8a6a4a:hover .ws_f81ee2,
  .ws_8a6a4a.ws_28026c .ws_f81ee2 {
    text-overflow: clip;
  }
}

@media (hover: none) {
  .ws_1c16fc .ws_af7b1a,
  .ws_1879b2 .ws_af7b1a,
  .ws_8a6a4a .ws_af7b1a {
    display: inline-flex;
  }

  /* Only update timestamps disappear; pending-interaction labels remain visible. */
  .ws_8a6a4a .ws_f06cf8,
  .ws_8a6a4a:has(.pinnedAction) .ws_4a6807,
  .projectRow[aria-expanded='false'] .ws_af7b1a {
    display: none;
  }

  /* Entries and direct fallbacks have no box beside More, except for Unpin.
     The renderer's item anchors retain their inline display: contents. */
  .ws_8a6a4a .ws_efdba1 > [data-slot] > *,
  .ws_8a6a4a .ws_efdba1 > [data-slot] > [data-slot-item] > * {
    display: var(--workspace-touch-action-display, none);
  }

  .ws_8a6a4a .ws_e6faf0 {
    --workspace-touch-action-display: inline-flex;
    /* Keep More aligned across rows. Tab order remains More, then Unpin. */
    order: -1;
  }
}

/* An open row menu pins the hover affordances (figma: the row keeps its
   hover fill while its dropdown is up). */
.ws_1c16fc.ws_28026c,
.ws_8a6a4a.ws_28026c {
  background-color: var(--dsw-alias-interactive-bg-hover);
}

/* Session drag insert marker: a leading chevron and 2px rule between rows,
   absolutely positioned so it neither resembles a row border nor changes layout. */
.ws_8a6a4a.ws_d9e4bc,
.ws_8a6a4a.ws_727d29 {
  position: relative;
}

.ws_8a6a4a.ws_d9e4bc::before,
.ws_8a6a4a.ws_727d29::after {
  content: '';
  position: absolute;
  z-index: 1;
  left: calc(-1 * var(--dsh-sidebar-paint-inset));
  right: calc(4px - var(--dsh-sidebar-paint-inset));
  height: 12px;
  background:
    linear-gradient(
      55deg,
      transparent calc(50% - 1px),
      var(--dsw-alias-state-business-primary) calc(50% - 1px) calc(50% + 1px),
      transparent calc(50% + 1px)
    ) 0 0 / 5px 7px no-repeat,
    linear-gradient(
      125deg,
      transparent calc(50% - 1px),
      var(--dsw-alias-state-business-primary) calc(50% - 1px) calc(50% + 1px),
      transparent calc(50% + 1px)
    ) 0 5px / 5px 7px no-repeat,
    linear-gradient(
      var(--dsw-alias-state-business-primary) 0 0
    ) 4px 5px / calc(100% - 4px) 2px no-repeat;
  pointer-events: none;
}

.ws_8a6a4a.ws_d9e4bc::before {
  top: -7px;
}

.ws_8a6a4a.ws_727d29::after {
  bottom: -7px;
}

/* Hover-card body (figma 169:16903): dark surface in both themes. */
.ws_4ab271 {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.ws_cc4542 {
  font-size: 14px;
  line-height: 20px;
  color: var(--dsw-alias-hovercard-label-primary);
  overflow-wrap: break-word;
}

.ws_4d9e14 {
  font-size: 12px;
  line-height: 16px;
  color: var(--dsw-alias-hovercard-label-secondary);
  word-break: break-all;
}

.ws_ef5830 {
  font-size: 12px;
  line-height: 16px;
  color: var(--dsw-alias-hovercard-label-secondary);
}

.ws_f7e75c {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  line-height: 20px;
  color: var(--dsw-alias-hovercard-label-tertiary);
}

/* Archive glyph rides the status row's text color; slight inset aligns it with the 6px status dots. */
.ws_8d6bb7 svg {
  flex-shrink: 0;
  margin: 0 -4px;
}

/* Compensated margins keep the 24px target on the compact icon's center. */
.ws_521e7a {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  margin: -4px;
  border: none;
  border-radius: var(--dsw-radius-xs);
  padding: 0;
  background: transparent;
  cursor: pointer;
  color: var(--dsw-alias-label-tertiary);
}

.ws_521e7a > svg {
  width: 14px;
  height: 14px;
}

/* Keep the focus ring on its original compact outline. */
.ws_521e7a:focus-visible {
  outline-offset: -2px;
}

@media (hover: hover) {
  .ws_521e7a:hover {
    color: var(--dsw-alias-label-primary);
  }
}

/* Chevrons ride the caption grey (#ADB2B8); the folder glyph stays one step
   darker (tertiary, #81858C) per the cell spec. */
.ws_0ed0e2 {
  color: var(--dsw-alias-label-caption);
}

@media (prefers-reduced-motion: reduce) {
  .ws_7ee66f {
    animation: none;
    transition: none;
  }
}


/* Linked-issue prefix inside the scrolling title: the stored title still owns
   its own clipping, the prefix only marks the association. */
.ws_66cb44 {
  margin-right: 2px;
  /* GitHub issue-link blue: light #0969da, dark #4493f8. */
  color: light-dark(#0969da, #4493f8);
  font-variant-numeric: tabular-nums;
}


/* User-assigned row tint: the row carries the chosen colour locally so hover and
   selection derive from the same value instead of fighting an inline background. */
.ws_8a6a4a.ws_1f2017 {
  background-color: color-mix(in srgb, var(--dsh-session-tint) 14%, transparent);
}

@media (hover: hover) {
  .ws_8a6a4a.ws_1f2017:hover {
    background-color: color-mix(in srgb, var(--dsh-session-tint) 20%, transparent);
  }
}

.ws_8a6a4a.ws_1f2017.ws_211d22 {
  background-color: color-mix(in srgb, var(--dsh-session-tint) 24%, transparent);
}

/* Custom leading glyph replaces the status dots but keeps the 16px cell. */
.ws_1b7e31 svg {
  display: block;
  fill: currentColor;
}

.ws_1b7e31 {
  display: inline-grid;
  place-items: center;
  width: 16px;
  height: 16px;
  font-size: 13px;
  line-height: 1;
}

/* Animated ring shown before a running Session's title, replacing the static status dot. */
.ws_ee068c {
  display: inline-block;
  width: 14px;
  height: 14px;
  color: var(--dsw-alias-state-business-primary);
  border-radius: 50%;
  border: 2px solid color-mix(in srgb, currentColor 28%, transparent);
  border-top-color: currentColor;
  box-sizing: border-box;
  animation: runningSpin 0.8s linear infinite;
}

@keyframes runningSpin {
  to { transform: rotate(360deg); }
}

.ws_38de50 {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.ws_7be816 {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.ws_10674e {
  margin: 0;
  color: var(--dsw-alias-label-tertiary);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

.ws_1b3fa3 {
  display: grid;
  grid-template-columns: repeat(9, 24px);
  gap: 8px;
}

/* Each swatch paints its own preset; a ring marks the current choice. */
.ws_c28875 {
  width: 24px;
  height: 24px;
  padding: 0;
  border: 0;
  border-radius: var(--dsw-radius-md);
  background: var(--dsh-swatch);
  cursor: pointer;
  transition: transform 120ms ease, box-shadow 120ms ease;
}

@media (hover: hover) {
  .ws_c28875:hover {
    transform: scale(1.08);
  }
}

.swatch[aria-pressed='true'] {
  outline: 2px solid var(--dsw-alias-label-primary);
  outline-offset: 2px;
}

.ws_b3cdae {
  display: flex;
  align-items: center;
  gap: 10px;
}

.ws_6700b9 {
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  white-space: nowrap;
}

/* Compact native colour well: trim the browser chrome into a tidy swatch. */
.ws_00623e {
  width: 46px;
  height: 28px;
  padding: 0;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: var(--dsw-radius-md);
  background: none;
  cursor: pointer;
}

.ws_00623e::-webkit-color-swatch-wrapper {
  padding: 3px;
}

.ws_00623e::-webkit-color-swatch {
  border: none;
  border-radius: calc(var(--dsw-radius-md) - 3px);
}

.ws_6ba5cb {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
}

.ws_6ba5cb > span {
  flex: none;
  white-space: nowrap;
}

.ws_6ba5cb > input {
  flex: 1;
  min-width: 0;
}

.ws_9a583d,
.ws_988f53 {
  box-sizing: border-box;
  width: 100%;
  height: 32px;
  padding: 0 10px;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: var(--dsw-radius-md);
  background: var(--dsw-alias-bg-layer-2);
  color: var(--dsw-alias-label-primary);
  font-size: 12.5px;
}

.ws_9a583d:focus,
.ws_988f53:focus {
  outline: 2px solid var(--dsw-alias-brand-primary);
  outline-offset: 1px;
  border-color: transparent;
}

.ws_d2dcd1 {
  display: grid;
  grid-template-columns: repeat(auto-fill, 32px);
  gap: 6px;
  max-height: 216px;
  overflow: auto;
  padding: 2px;
}

.ws_e1a442 {
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  padding: 0;
  border: 1px solid transparent;
  border-radius: var(--dsw-radius-md);
  background: var(--dsw-alias-bg-layer-2);
  color: var(--dsw-alias-label-primary);
  font-size: 17px;
  line-height: 1;
  cursor: pointer;
  transition: background-color 120ms ease, color 120ms ease, border-color 120ms ease;
}

@media (hover: hover) {
  .ws_e1a442:hover {
    background: var(--dsw-alias-interactive-bg-hover);
    border-color: var(--dsw-alias-border-l2);
  }
}

.iconButton[aria-pressed='true'] {
  color: var(--dsw-alias-brand-primary);
  box-shadow: inset 0 0 0 2px var(--dsw-alias-brand-primary);
}

.ws_dd5b5f,
.ws_188b4f {
  color: var(--dsw-alias-label-tertiary);
  font-size: 12px;
}

.ws_188b4f {
  color: var(--dsw-alias-label-error);
}

/* "Clear appearance" sits at the far left of the footer, away from the
   primary actions. */
.ws_19c0d3 {
  margin-right: auto;
}

/* Brand marks carry bare paths without a fill; inherit the button's colour
   while Lucide bodies keep their own fill="none". */
.ws_e1a442 svg {
  fill: currentColor;
}

/* Workspace icon picker: preview + file-pick + remove. */
.ws_8b68f2 {
  display: flex;
  align-items: center;
  gap: 10px;
}

.ws_95f811 {
  display: inline-grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: var(--dsw-radius-md);
  background: var(--dsw-alias-bg-layer-2);
  overflow: hidden;
}

.ws_997cac {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.ws_7b2beb {
  color: var(--dsw-alias-label-tertiary);
  font-size: 10px;
  text-align: center;
  padding: 2px;
}

.ws_1fbc2c {
  display: inline-flex;
  align-items: center;
  height: 28px;
  padding: 0 10px;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: var(--dsw-radius-sm);
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  cursor: pointer;
}

@media (hover: hover) {
  .ws_1fbc2c:hover {
    background: var(--dsw-alias-interactive-bg-hover);
    color: var(--dsw-alias-label-primary);
  }
}

.ws_92bad4 {
  height: 28px;
  padding: 0 8px;
  border: 1px solid transparent;
  border-radius: var(--dsw-radius-sm);
  background: transparent;
  color: var(--dsw-alias-label-tertiary);
  font-size: 12px;
  cursor: pointer;
}

@media (hover: hover) {
  .ws_92bad4:hover {
    color: var(--dsw-alias-label-primary);
    border-color: var(--dsw-alias-border-l2);
  }
}

/* Workspace switcher: tile grid above status sections. It owns the scroll
   region inside the browser's list area. */
.ws_09fdfc {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 2px 2px 12px 0;
  --dsh-scrollbar-thumb: var(--dsw-alias-scrollbar-bg-l2);
  --dsh-scrollbar-thumb-hover: var(--dsw-alias-scrollbar-hover-l2);
}

/* Right-aligned control that pins the Issues column open. */
.ws_5f951c {
  display: flex;
  justify-content: flex-end;
  padding: 0 2px;
}

.ws_15f37d {
  display: inline-grid;
  place-items: center;
  width: 24px;
  height: 24px;
  padding: 0;
  border: 0;
  border-radius: var(--dsw-radius-sm);
  background: transparent;
  color: var(--dsw-alias-label-tertiary);
  cursor: pointer;
  transition: background-color 120ms ease, color 120ms ease;
}

@media (hover: hover) {
  .ws_15f37d:hover {
    background: var(--dsw-alias-interactive-bg-hover);
    color: var(--dsw-alias-label-primary);
  }
}

.ws_4516d5 {
  background: var(--dsw-alias-button-ghost-active-fill);
  color: var(--dsw-alias-brand-primary);
}

.ws_834ccb {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4px;
  padding: 4px 0 0 2px;
}

.ws_68ae1b {
  position: relative;
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  height: 40px;
  padding: 0 7px;
  border: 0.5px solid transparent;
  border-radius: var(--dsw-radius-sm);
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-primary);
  text-align: start;
  text-align: left;
  cursor: pointer;
}

@media (hover: hover) {
  .ws_68ae1b:hover {
    background: var(--dsw-alias-interactive-bg-hover);
  }
}

.ws_68ae1b.ws_16a56d {
  border-color: var(--dsw-alias-border-l2);
  background: var(--dsw-alias-button-ghost-active-fill);
  box-shadow: inset 0 0 0 0.5px var(--dsw-alias-border-l2);
}

.ws_a3162c {
  display: grid;
  place-items: center;
  flex: none;
  padding: 0;
  border: 0;
  cursor: pointer;
  width: 20px;
  height: 20px;
  border-radius: var(--dsw-radius-xs);
  background: var(--dsw-alias-bg-layer-2);
  color: var(--dsw-alias-label-secondary);
}

.ws_776802 {
  display: flex;
  flex-direction: column;
  gap: 1px;
  min-width: 0;
  padding-right: 26px;
}

.ws_660375 {
  overflow: hidden;
  color: var(--dsw-alias-label-primary);
  font-size: 12.5px;
  font-weight: 600;
  line-height: 17px;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.ws_072743 {
  display: flex;
  align-items: center;
  gap: 4px;
  overflow: hidden;
  color: var(--dsw-alias-label-tertiary);
  font-size: 11px;
  line-height: 15px;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.ws_05cc67 {
  font-variant-numeric: tabular-nums;
}

/* Inline spinner before the count on a Workspace card with live activity. */
.ws_aeecf0 {
  flex: none;
  width: 11px;
  height: 11px;
  color: var(--dsw-alias-state-business-primary);
  border-radius: 50%;
  border: 1.5px solid color-mix(in srgb, currentColor 28%, transparent);
  border-top-color: currentColor;
  box-sizing: border-box;
  animation: tileSpin 0.8s linear infinite;
}

@keyframes tileSpin {
  to { transform: rotate(360deg); }
}

/* Status dots in a card corner: distinct colors per state. */
.ws_91e8b2 {
  position: absolute;
  top: 8px;
  right: 8px;
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.ws_f3346b {
  width: 6px;
  height: 6px;
  corner-shape: round;
  border-radius: 50%;
}

.ws_f63730 {
  background: var(--dsw-alias-state-warn-primary);
}

.ws_45bf30 {
  background: var(--dsw-alias-state-success-primary);
}

.ws_ffe1a4 {
  background: var(--dsw-alias-state-error-primary);
}

/* "+" on a Workspace card: start a new Session in that Workspace. */
.ws_bc7964 {
  position: absolute;
  right: 6px;
  top: 50%;
  transform: translateY(-50%);
  display: inline-grid;
  place-items: center;
  width: 20px;
  height: 20px;
  padding: 0;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: var(--dsw-radius-sm);
  background: var(--dsw-alias-bg-layer-2);
  color: var(--dsw-alias-label-secondary);
  cursor: pointer;
  transition: background-color 120ms ease, color 120ms ease, border-color 120ms ease;
}

@media (hover: hover) {
  .ws_bc7964:hover {
    background: var(--dsw-alias-interactive-bg-hover);
    border-color: var(--dsw-alias-border-l3);
    color: var(--dsw-alias-label-primary);
  }
}

.ws_7b122e {
  display: block;
  width: 100%;
  height: 28px;
  margin-top: 2px;
  border: 0;
  background: none;
  color: var(--dsw-alias-label-tertiary);
  font-size: 11.5px;
  cursor: pointer;
}

@media (hover: hover) {
  .ws_7b122e:hover {
    color: var(--dsw-alias-label-secondary);
  }
}

.ws_3b26a5 {
  margin-top: 12px;
}

.ws_de203d + .ws_de203d {
  margin-top: 10px;
}

.ws_e7cb4e {
  margin: 0;
  padding: 0 8px;
  color: var(--dsw-alias-label-tertiary);
  font-size: 11.5px;
  font-weight: 600;
  line-height: 26px;
}

.ws_c95536 {
  display: flex;
  flex-direction: column;
  gap: 1px;
}

.ws_18e9f2 {
  padding: 18px 8px;
  color: var(--dsw-alias-label-tertiary);
  font-size: 12.5px;
}

/* Issues section: header carries the repo and open count; rows open the panel. */
.ws_735d1a {
  display: flex;
  align-items: center;
  gap: 6px;
  height: 26px;
  padding: 0 6px 0 8px;
}

.ws_735d1a .ws_e7cb4e {
  padding: 0;
  line-height: 26px;
}

.ws_e9067f {
  max-width: 110px;
  overflow: hidden;
  padding: 1px 6px;
  border-radius: var(--dsw-radius-xs);
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-tertiary);
  font-size: 10.5px;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.ws_7c826c {
  margin-left: auto;
  color: var(--dsw-alias-label-tertiary);
  font-size: 10.5px;
  font-variant-numeric: tabular-nums;
}

.ws_778296 {
  display: grid;
  place-items: center;
  width: 22px;
  height: 22px;
  padding: 0;
  border: 0;
  border-radius: var(--dsw-radius-xs);
  background: transparent;
  color: var(--dsw-alias-label-tertiary);
  cursor: pointer;
}

@media (hover: hover) {
  .ws_778296:hover {
    background: var(--dsw-alias-interactive-bg-hover);
    color: var(--dsw-alias-label-primary);
  }
}

.ws_a1b721 {
  display: flex;
  flex-direction: column;
  gap: 1px;
}

.ws_9018bd {
  display: flex;
  align-items: flex-start;
  gap: 7px;
  min-height: 30px;
  min-width: 0;
  padding: 5px 8px;
  border: 0;
  border-radius: var(--dsw-radius-sm);
  background: transparent;
  color: var(--dsw-alias-label-primary);
  text-align: left;
  cursor: pointer;
}

@media (hover: hover) {
  .ws_9018bd:hover {
    background: var(--dsw-alias-interactive-bg-hover);
  }
}

.ws_d1dbea {
  flex: none;
  /* GitHub issue-link blue, matching the Session row's #n prefix. */
  color: light-dark(#0969da, #4493f8);
  font-size: 11px;
  font-variant-numeric: tabular-nums;
}

.ws_442913 {
  display: block;
  min-width: 0;
  overflow: hidden;
  color: var(--dsw-alias-label-secondary);
  font-size: 12.5px;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.ws_3ad774 {
  padding: 2px 8px 4px;
  color: var(--dsw-alias-label-tertiary);
  font-size: 11px;
}

.ws_1ba897 {
  display: block;
  width: 100%;
  height: 28px;
  margin-top: 2px;
  border: 0;
  background: none;
  color: var(--dsw-alias-label-tertiary);
  font-size: 11px;
  text-align: center;
  cursor: pointer;
}

@media (hover: hover) {
  .ws_1ba897:hover {
    color: var(--dsw-alias-label-secondary);
  }
}

.ws_fb96da {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: var(--dsw-radius-sm);
}


/* Workspace accent: a chosen colour washes the tile without competing with the
   selected state's inset ring. */
.ws_68ae1b.ws_40f318 {
  background: color-mix(in srgb, var(--dsh-workspace-tint) 16%, var(--dsw-alias-bg-layer-1));
}

@media (hover: hover) {
  .ws_68ae1b.ws_40f318:hover {
    background: color-mix(in srgb, var(--dsh-workspace-tint) 22%, var(--dsw-alias-bg-layer-1));
  }
}

.ws_68ae1b.ws_40f318.ws_16a56d {
  background: color-mix(in srgb, var(--dsh-workspace-tint) 26%, var(--dsw-alias-bg-layer-1));
}

.ws_68ae1b.ws_40f318 .ws_a3162c {
  color: var(--dsh-workspace-tint);
}


/* The switcher already groups pinned work in its own section, so the external
   pin-row control column is redundant here and would indent every title. */
.ws_c95536 :global([class*="session-pin-row-controls"]) {
  display: none;
}

/* The leading cell keeps its width even when empty so rows with and without
   an appearance icon share one title column. */

.ws_c95536 :global([role="treeitem"]) {
  padding-inline-start: 8px;
}


@keyframes switcher-spin {
  to { transform: rotate(360deg); }
}

.ws_ad6956 {
  animation: switcher-spin 0.9s linear infinite;
}

@media (prefers-reduced-motion: reduce) {
  .ws_ad6956 {
    animation: none;
    opacity: 0.6;
  }
}

/* Label filter for the sidebar Issues preview. */
.ws_3b2039 {
  margin: 2px 0 4px;
}

.ws_b04ec4 {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  box-sizing: border-box;
  padding: 2px 6px;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: var(--dsw-radius-sm);
  background: var(--dsw-alias-bg-layer-2);
  color: var(--dsw-alias-label-secondary);
  font-size: 11px;
  cursor: pointer;
  list-style: none;
}

.ws_b04ec4::-webkit-details-marker {
  display: none;
}

.ws_b04ec4::after {
  content: '';
  width: 6px;
  height: 6px;
  border-right: 1px solid currentColor;
  border-bottom: 1px solid currentColor;
  transform: rotate(45deg) translateY(-1px);
}

.labelMenu[open] .ws_b04ec4::after {
  transform: rotate(225deg) translateY(-1px);
}

.ws_f10204 {
  margin-left: auto;
  color: var(--dsw-alias-label-tertiary);
}

.ws_a830a9 {
  display: flex;
  flex-direction: column;
  gap: 2px;
  max-height: 180px;
  overflow: auto;
  margin-top: 2px;
  padding: 4px;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: var(--dsw-radius-sm);
  background: var(--dsw-alias-bg-layer-2);
}

.ws_c3b4b5 {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 2px 4px;
  border-radius: var(--dsw-radius-sm);
  color: var(--dsw-alias-label-secondary);
  font-size: 11px;
  cursor: pointer;
}

.ws_c3b4b5:hover {
  background: var(--dsw-alias-interactive-bg-hover);
}

.ws_fdd32d {
  --dsh-label-color: var(--dsw-alias-label-tertiary);
  flex: none;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--dsh-label-color);
}

.ws_db7684 {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.ws_6ade36 {
  align-self: flex-start;
  margin-top: 2px;
  padding: 2px 4px;
  border: 0;
  background: transparent;
  color: light-dark(#0969da, #4493f8);
  font-size: 11px;
  cursor: pointer;
}

.ws_ef86f4 {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
  flex: 1;
}

.ws_71e5f0 {
  max-width: 100%;
  overflow: hidden;
}

.ws_71e5f0 {
  display: flex;
  flex-wrap: wrap;
  gap: 3px;
}

.ws_54de22 {
  --dsh-label-color: var(--dsw-alias-label-tertiary);
  padding: 0 5px;
  border: 1px solid color-mix(in srgb, var(--dsh-label-color) 32%, transparent);
  border-radius: var(--dsw-radius-sm);
  background: color-mix(in srgb, var(--dsh-label-color) 16%, transparent);
  color: var(--dsh-label-color);
  font-size: 9px;
  line-height: 14px;
}

/* Drag insertion marker at a tile edge while reordering. */
.ws_400767 {
  position: absolute;
  z-index: 2;
  width: 3px;
  border-radius: 2px;
  background: var(--dsw-alias-brand-primary);
}

.insertMark[data-side='before'] {
  left: -2px;
  top: 6px;
  bottom: 6px;
}

.insertMark[data-side='after'] {
  right: -2px;
  top: 6px;
  bottom: 6px;
}

.ws_d28b59 {
  --workspace-toolbar-height: 36px;
  --workspace-toolbar-gap: 0px;
  position: relative;
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
}

/* The expanded section is at most one shell viewport tall: once the shell has
   scrolled the navigation away, the toolbar sits at the top and the list below
   it scrolls on its own. A section that fits leaves the shell nothing to scroll.
   \`flex: none\` keeps the size; the parent column has no definite height, so a
   percentage flex basis would size it to content. */
.ws_d28b59:not(.rail) {
  flex: none;
  max-height: 100cqh;
}

/* Search keeps the full viewport height, so few or no results do not shorten the
   section and pull the navigation back under a toolbar already at the top. */
.ws_d28b59:not(.rail):has(.searchExpanded) {
  height: 100cqh;
}

.ws_1639b9 {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border: none;
  border-radius: var(--dsw-radius-sm);
  padding: 0;
  background: transparent;
  cursor: pointer;
  color: var(--dsw-alias-label-secondary);
}

/* The action cluster animates its width and the search pill rounds its corners,
 * so both clip an outer ring; these controls keep theirs inside instead. */
.ws_1639b9:focus-visible,
.ws_d04b48:focus-visible,
.ws_fac5e5:focus-visible {
  outline: var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
  outline-offset: -2px;
}

@media (hover: hover) {
  .ws_1639b9:hover {
    background: var(--dsw-alias-interactive-bg-hover);
  }
}

/* View-options dropdown card: labels are short, so a content-sized card reads
   cramped and its width shifts with the locale \u2014 hold a stable floor. */
.ws_550015 {
  min-width: 200px;
}

/* Section header: title, an inline search control, and the two trailing
   actions. Expanding search collapses the action cluster and takes its room. */
.ws_3eb83a {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 4px;
  height: var(--workspace-toolbar-height);
  padding-left: var(--dsh-sidebar-row-padding);
  margin-bottom: var(--workspace-toolbar-gap);
  box-sizing: border-box;
  border-radius: var(--dsw-radius-md);
  overflow: hidden;
  color: var(--dsw-alias-label-tertiary);
}

.ws_d28b59:not(.rail) .ws_3eb83a.ws_ebf2af {
  transition:
    margin-right 180ms var(--ds-ease-in-out),
    padding-inline 180ms var(--ds-ease-in-out),
    gap 180ms var(--ds-ease-in-out);
}

.ws_d28b59:not(.rail) .ws_3eb83a:not(:has(.searchExpanded)) {
  margin-right: -4px;
  padding-right: 1px;
}

.ws_2b7587 {
  position: relative;
  left: -1px;
  flex: none;
  max-width: 45%;
  min-width: 0;
  overflow: hidden;
  white-space: nowrap;
  line-height: 20px;
  opacity: 1;
  visibility: visible;
  transition:
    max-width 180ms var(--ds-ease-in-out),
    margin-right 180ms var(--ds-ease-in-out),
    opacity 120ms var(--ds-ease-in-out),
    transform 180ms var(--ds-ease-in-out),
    visibility 0s linear;
}

.ws_6b7341 {
  max-width: 0;
  margin-right: -4px;
  opacity: 0;
  transform: translateX(-4px);
  visibility: hidden;
  transition-delay: 0s, 0s, 0s, 0s, 180ms;
}

.ws_a97b32 {
  flex: 1;
  max-width: 28px;
  min-width: 0;
  display: flex;
  align-items: center;
  margin-left: auto;
  padding-left: 0;
  box-sizing: border-box;
  transition:
    max-width 180ms var(--ds-ease-in-out),
    padding-left 180ms var(--ds-ease-in-out);
}

.ws_0f4c68 {
  max-width: 100%;
  padding-left: 0;
}

.ws_462115 {
  flex: none;
  display: flex;
  align-items: center;
  gap: 4px;
  max-width: 60px;
  opacity: 1;
  overflow: hidden;
  visibility: visible;
  transition:
    max-width 180ms var(--ds-ease-in-out),
    opacity 120ms var(--ds-ease-in-out),
    transform 180ms var(--ds-ease-in-out),
    visibility 0s linear;
}

.ws_16155e {
  max-width: 0;
  opacity: 0;
  transform: translateX(4px);
  visibility: hidden;
  pointer-events: none;
  transition-delay: 0s, 0s, 0s, 180ms;
}

/* Inline search always fills the room between the title and trailing actions;
   it grows farther right when the action cluster collapses. */
.ws_559bfe {
  flex: none;
  display: flex;
  align-items: center;
  gap: 0;
  width: 100%;
  height: 28px;
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  border: none;
  border-radius: var(--dsw-radius-sm);
  background: transparent;
  cursor: text;
  color: var(--dsw-alias-label-secondary);
  overflow: hidden;
  transition:
    width 180ms var(--ds-ease-in-out),
    padding 180ms var(--ds-ease-in-out),
    border-color 180ms var(--ds-ease-in-out),
    background-color 180ms var(--ds-ease-in-out);
}

.ws_d28b59:not(.rail) .ws_3eb83a:has(.searchExpanded) {
  margin-right: 0;
  padding-inline: calc(var(--dsh-sidebar-paint-inset) + 1px);
  gap: 0;
}

.ws_3eb83a .ws_a6373e.ws_6b7341 {
  margin-right: 0;
}

.ws_2579ab {
  width: 100%;
  height: 32px;
  margin-inline: 0;
  padding: 0 4px 0 0;
  border: 0.5px solid var(--dsw-alias-border-l4);
  border-radius: var(--dsw-radius-md);
  background: transparent;
  color: var(--dsw-alias-label-tertiary);
}

.ws_d04b48 {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border: none;
  border-radius: var(--dsw-radius-sm);
  padding: 0;
  background: transparent;
  cursor: pointer;
  color: inherit;
}

.ws_2579ab .ws_d04b48 {
  width: 28px;
  height: 32px;
}

@media (hover: hover) {
  .ws_d04b48:hover {
    background: var(--dsw-alias-interactive-bg-hover);
  }

  .ws_2579ab .ws_d04b48:hover {
    background: transparent;
  }
}

.ws_434abf {
  flex: 1;
  width: 0;
  min-width: 0;
  border: none;
  outline: none;
  background: transparent;
  opacity: 0;
  pointer-events: none;
  font-size: 13px;
  line-height: 18px;
  color: var(--dsw-alias-label-primary);
  transition: opacity 120ms var(--ds-ease-in-out);
}

.ws_2579ab .ws_434abf {
  margin-left: -2px;
  opacity: 1;
  pointer-events: auto;
}

.ws_434abf::placeholder {
  color: var(--dsw-alias-label-tertiary);
}

.ws_fac5e5 {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  border: none;
  border-radius: var(--dsw-radius-sm);
  padding: 0;
  background: transparent;
  cursor: pointer;
  color: var(--dsw-alias-label-secondary);
}

@media (hover: hover) {
  .ws_fac5e5:hover {
    background: var(--dsw-alias-interactive-bg-hover);
  }
}

/* Rail variant (own .ws_6a25bd class from the wide owner prop \u2014 the region never
   reads the shell's class names): the two icon controls stack as 36x36
   circles matching the shell's rail rhythm. Both use the rail's shared base
   left anchor so the outer shell can translate the whole region uniformly. */
.ws_6a25bd .ws_3eb83a {
  gap: 0;
  padding-left: 0;
  margin-bottom: 12px;
  justify-content: flex-start;
}

.ws_6a25bd .ws_462115 {
  max-width: none;
}

.ws_6a25bd .ws_1639b9 {
  width: 36px;
  height: 36px;
  /* Rail hovers share the shell rail's 12px rounding. */
  border-radius: var(--dsw-radius-md);
  color: var(--dsw-alias-label-primary);
}

.ws_6a25bd .ws_559bfe {
  width: 36px;
  height: 36px;
  padding: 0;
  margin: 0 0 12px;
  gap: 0;
  /* The collapsed search frame clips its button's hover, so it must carry the
     rail's 12px rounding itself. */
  border-radius: var(--dsw-radius-md);
  border-color: transparent;
  background: transparent;
}

.ws_6a25bd .ws_d04b48 {
  width: 36px;
  height: 36px;
  border-radius: var(--dsw-radius-md);
  color: var(--dsw-alias-label-primary);
}

@media (hover: hover) {
  .ws_6a25bd .ws_d04b48:hover {
    background: var(--dsw-alias-interactive-bg-hover);
  }
}

/* List seat: always mounted so the shell foot never moves. */
.ws_6909f2 {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: visible;
}

/* Expanded, the seat is the section's own vertical scroller below the toolbar;
   its rows keep their natural height. The left margin and padding keep 4px of
   unclipped room for insertion markers. On the right, the seat reaches 2px from
   the sidebar edge, where its scrollbar sits, and its padding returns rows to the
   sidebar's inline padding. */
.ws_d28b59:not(.rail) .ws_6909f2 {
  display: block;
  margin-left: -4px;
  margin-right: calc(2px - var(--dsh-sidebar-inline-padding));
  padding-left: 4px;
  padding-right: calc(var(--dsh-sidebar-inline-padding) - var(--dsh-scrollbar-width) - 2px);
  overflow-x: hidden;
  overflow-y: auto;
  scrollbar-gutter: stable;
}

/* While the sidebar viewport can still scroll down, the seat does not take user
   scrolling, so touch and native scrolling move the navigation away first. */
@container scroll-state(scrollable: bottom) {
  .ws_d28b59:not(.rail) .ws_6909f2 {
    overflow-y: hidden;
  }
}

/* Positions the top insertion marker and the exit overlay of animated rows. */
.ws_407537 {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  position: relative;
}

/* Wide-only content fades back in on expand remount (mirrors the shell). */
.ws_a6373e {
  animation: wide-in 200ms var(--ds-ease-in-out);
}

@keyframes wide-in {
  from { opacity: 0; }
}

/* Rows keep their natural height inside the list seat's scroller. */
.ws_b7c9fc {
  flex: 1;
  min-height: 0;
  overflow: visible;
  /* Clears the shell's bottom fade at the end of the list. */
  padding-bottom: 16px;
}

.ws_df54ff > * + *,
.ws_bf46f4 > [role='treeitem'] + [role='treeitem'],
.ws_fd513a > * + * {
  margin-top: 2px;
}

.ws_b0d482 {
  padding: 10px 12px;
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-label-tertiary);
}

/* Pending content search: skeleton rows on searchResultRow metrics \u2014 a round
   leading glyph beside a title bar and a wider snippet bar, breathing through
   opacity (same pulse as the input-trigger menu skeleton). */
.ws_27af9c {
  display: flex;
  /* Top alignment lines the 16px dot up with the equally tall title bar;
     the paddings center the 35px content in the 48px row. */
  align-items: flex-start;
  gap: var(--dsh-sidebar-label-gap);
  box-sizing: border-box;
  min-height: 48px;
  padding: 6px var(--dsh-sidebar-row-padding) 7px;
}

.ws_596d3a {
  flex: none;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  corner-shape: round;
}

.ws_8025fc {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.ws_596d3a,
.ws_bf21c6 {
  background: var(--dsw-alias-bg-skeleton);
  animation: search-skeleton 2s cubic-bezier(0.36, 0, 0.64, 1) infinite;
}

.ws_bf21c6 {
  width: 65%;
  height: 16px;
  border-radius: var(--dsw-radius-xs);
}

.ws_d5d99a {
  width: 90%;
  height: 13px;
}

@keyframes search-skeleton {
  0% { opacity: 1; }
  40% { opacity: 0.6; }
  80%, 100% { opacity: 1; }
}

/* One workspace section: header row + a compact expanded session run. */
.ws_fd513a {
  position: relative;
}

.ws_fd513a + .ws_fd513a {
  margin-top: 4px;
}

.ws_c9830f,
.ws_1a2025::before,
.ws_41cc81::after {
  content: '';
  position: absolute;
  z-index: 1;
  left: 0;
  right: 0;
  height: 12px;
  background:
    linear-gradient(
      55deg,
      transparent calc(50% - 1px),
      var(--dsw-alias-state-business-primary) calc(50% - 1px) calc(50% + 1px),
      transparent calc(50% + 1px)
    ) 0 0 / 5px 7px no-repeat,
    linear-gradient(
      125deg,
      transparent calc(50% - 1px),
      var(--dsw-alias-state-business-primary) calc(50% - 1px) calc(50% + 1px),
      transparent calc(50% + 1px)
    ) 0 5px / 5px 7px no-repeat,
    linear-gradient(
      var(--dsw-alias-state-business-primary) 0 0
    ) 4px 5px / calc(100% - 4px) 2px no-repeat;
  pointer-events: none;
}

/* The first insertion boundary keeps the same -8px coordinate as every
   Workspace boundary, but lives outside the scrolling clip. */
.ws_c9830f {
  top: -8px;
}

.ws_8aa04a > .ws_1a2025:first-child::before {
  display: none;
}

.ws_1a2025::before {
  top: -8px;
}

.ws_41cc81::after {
  bottom: -8px;
}

.ws_e4b0cc {
  width: 100%;
  height: 28px;
  border: none;
  border-radius: var(--dsw-radius-sm);
  padding: 0 var(--dsh-sidebar-row-padding) 0 calc(var(--dsh-sidebar-row-padding) + 16px + var(--dsh-sidebar-label-gap) + var(--dsh-workspace-indent, 0px));
  background: transparent;
  cursor: pointer;
  text-align: left;
  font-size: 12px;
  color: var(--dsw-alias-label-tertiary);
}

.ws_fd513a > .ws_e4b0cc {
  margin-top: 0;
}

@media (hover: hover) {
  .ws_e4b0cc:hover {
    background: transparent;
    color: var(--dsw-alias-label-secondary);
  }
}

.ws_6762c7 {
  padding: 16px 12px;
  color: var(--dsw-alias-label-tertiary);
  font-size: 13px;
}

.ws_c030d8 {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  margin-top: 80px;
  padding: 0 12px;
  color: var(--dsw-alias-label-tertiary);
  font-size: 13px;
  line-height: 20px;
}

.ws_c030d8 > svg {
  margin-bottom: 4px;
  color: var(--dsw-alias-label-caption);
}

.ws_bd807f {
  padding: 0;
  border: none;
  background: none;
  cursor: pointer;
  font-size: 13px;
  line-height: 20px;
  color: var(--dsw-alias-link);
}

/* Rename dialog form (same figma dialog family as the create modals). */
.ws_5b6612 {
  box-sizing: border-box;
  width: 100%;
  height: 44px;
  padding: 7px 14px;
  border: 0.5px solid var(--dsw-alias-border-l4);
  border-radius: var(--dsw-radius-lg);
  outline: none;
  background: transparent;
  font-size: 14px;
  font-weight: 400;
  line-height: 22px;
  color: var(--dsw-alias-label-primary);
}

.ws_5b6612:disabled {
  color: var(--dsw-alias-label-dimmed);
}

.ws_3acd95 {
  margin-top: 8px;
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-state-error-primary);
}

.ws_c64346:not(:disabled) {
  color: var(--dsw-alias-state-error-primary);
}

.ws_7e1973 {
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-label-secondary);
}

/* The stop-and-archive dialog's list of work that will be stopped. */
.ws_18ca20 {
  margin: 0 0 8px;
  padding-left: 18px;
  font-size: 13px;
  line-height: 20px;
  color: var(--dsw-alias-label-primary);
}

.ws_18ca20 li {
  overflow-wrap: anywhere;
}

@media (pointer: coarse) {
  .ws_434abf,
  .ws_5b6612 {
    font-size: 16px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .ws_a6373e {
    animation: none;
  }

  .ws_596d3a,
  .ws_bf21c6 {
    animation: none;
  }

  .ws_d28b59:not(.rail) .ws_3eb83a.ws_ebf2af,
  .ws_559bfe,
  .ws_2b7587,
  .ws_a97b32,
  .ws_434abf,
  .ws_462115 {
    transition: none;
  }
}
`;
}

// src/client/SwitcherSettingsSection.tsx
var import_react = require("react");

// src/client/settings.ts
var SETTINGS_KEY = "dsh-workspace-switcher:settings:v2";
var DEFAULT_SECTION_SETTINGS = {
  showNeedsYou: false,
  showWorking: false,
  showToday: true,
  tileRows: 2
};
function load() {
  try {
    const raw = globalThis.localStorage?.getItem(SETTINGS_KEY);
    const parsed = raw === null || raw === void 0 ? {} : JSON.parse(raw);
    const value = typeof parsed === "object" && parsed !== null ? parsed : {};
    return { ...DEFAULT_SECTION_SETTINGS, ...value };
  } catch {
    return { ...DEFAULT_SECTION_SETTINGS };
  }
}
var current = load();
var listeners = /* @__PURE__ */ new Set();
function getSectionSettings() {
  return current;
}
function subscribeSectionSettings(listener) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
function updateSectionSettings(patch) {
  current = { ...current, ...patch };
  try {
    globalThis.localStorage?.setItem(SETTINGS_KEY, JSON.stringify(current));
  } catch {
  }
  for (const listener of listeners) listener();
}

// src/client/SwitcherSettingsSection.tsx
var import_jsx_runtime = require("react/jsx-runtime");
var rowStyle = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: 12,
  padding: "12px 0",
  borderBottom: "0.5px solid var(--dsw-alias-border-l2)",
  fontSize: 13,
  color: "var(--dsw-alias-label-primary)",
  cursor: "pointer"
};
var checkboxStyle = {
  width: 16,
  height: 16,
  accentColor: "var(--dsw-alias-brand-primary)",
  cursor: "pointer"
};
function SwitcherSettingsSection() {
  const settings = (0, import_react.useSyncExternalStore)(subscribeSectionSettings, getSectionSettings, getSectionSettings);
  const rows = [
    { key: "showNeedsYou", label: "\u5F85\u4F60\u5904\u7406", hint: "\u7B49\u4F60\u5BA1\u6279\u3001\u56DE\u7B54\u6216\u786E\u8BA4\u8BA1\u5212\u7684\u4F1A\u8BDD\u3002" },
    { key: "showWorking", label: "\u8FDB\u884C\u4E2D", hint: "\u6B63\u5728\u751F\u6210\uFF0C\u6216\u5DF2\u5B8C\u6210\u4F46\u4F60\u8FD8\u6CA1\u6253\u5F00\u770B\u8FC7\u7684\u4F1A\u8BDD\u3002" },
    { key: "showToday", label: "\u5168\u90E8\u4F1A\u8BDD", hint: "\u5176\u4F59\u4F1A\u8BDD\u7684\u9ED8\u8BA4\u5217\u8868\uFF08\u4E0D\u9650\u5F53\u5929\uFF09\u3002" }
  ];
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { display: "flex", flexDirection: "column", gap: 6, padding: "2px 0" }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { style: { margin: 0, fontSize: 18, fontWeight: 600, lineHeight: "28px", color: "var(--dsw-alias-label-primary)" }, children: "\u5DE5\u4F5C\u533A\u5207\u6362\u5668" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { style: { margin: 0, fontSize: 12.5, lineHeight: "19px", color: "var(--dsw-alias-label-tertiary)" }, children: "\u9009\u62E9\u5DE6\u4FA7\u5DE5\u4F5C\u533A\u4E0B\u9762\u663E\u793A\u54EA\u4E9B\u5206\u533A\u3002\u5173\u6389\u7684\u5206\u533A\u91CC\u7684\u4F1A\u8BDD\u4E0D\u4F1A\u4E22\uFF0C\u4F1A\u6309\u300C\u5F85\u4F60\u5904\u7406 \u2192 \u8FDB\u884C\u4E2D \u2192 \u5168\u90E8\u4F1A\u8BDD\u300D\u7684\u987A\u5E8F\u843D\u5230\u4E0B\u4E00\u4E2A\u5F00\u7740\u7684\u5206\u533A\u3002" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: {
      display: "flex",
      flexDirection: "column",
      marginTop: 8,
      padding: "0 14px",
      border: "0.5px solid var(--dsw-alias-border-l2)",
      borderRadius: "var(--dsw-radius-lg)",
      background: "var(--dsw-alias-bg-layer-1)"
    }, children: [
      rows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { style: rowStyle, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { style: { display: "flex", flexDirection: "column", gap: 2, minWidth: 0 }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { style: { fontSize: 13, color: "var(--dsw-alias-label-primary)" }, children: row.label }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { style: { fontSize: 12, color: "var(--dsw-alias-label-tertiary)" }, children: row.hint })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "input",
          {
            type: "checkbox",
            style: checkboxStyle,
            checked: settings[row.key],
            onChange: (event) => {
              updateSectionSettings({ [row.key]: event.target.checked });
            }
          }
        )
      ] }, row.key)),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { style: { ...rowStyle, borderBottom: "none", cursor: "default" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { style: { display: "flex", flexDirection: "column", gap: 2, minWidth: 0 }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { style: { fontSize: 13, color: "var(--dsw-alias-label-primary)" }, children: "\u5DE5\u4F5C\u533A\u663E\u793A\u884C\u6570" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { style: { fontSize: 12, color: "var(--dsw-alias-label-tertiary)" }, children: "\u8D85\u51FA\u540E\u6536\u8FDB\u300C\u8FD8\u6709 N \u4E2A\u300D\u3002" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "select",
          {
            value: settings.tileRows,
            onChange: (event) => {
              updateSectionSettings({ tileRows: Number(event.target.value) });
            },
            style: {
              height: 28,
              padding: "0 8px",
              fontSize: 12.5,
              border: "1px solid var(--dsw-alias-border-l2)",
              borderRadius: "var(--dsw-radius-sm)",
              background: "var(--dsw-alias-bg-layer-2)",
              color: "var(--dsw-alias-label-primary)"
            },
            children: [1, 2, 3, 4, 5, 6].map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", { value: n, children: [
              n,
              " \u884C"
            ] }, n))
          }
        )
      ] })
    ] })
  ] });
}

// src/client/WorkspaceAppearanceOverlay.tsx
var import_react3 = require("react");

// src/client/rows/WorkspaceAppearanceEditor.tsx
var import_react2 = require("react");
var import_client2 = require("@deepseek-ai/dsh-client-ui-primitives/client");

// src/client/rows/appearance-icons.ts
var import_client = require("@deepseek-ai/dsh-client-ui-primitives/client");

// src/client/rows/icons-data.ts
var APPEARANCE_ICON_BODIES = {
  "lucide:rocket": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09"/><path d="M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 .05 5 .05"/></g>',
  "lucide:user": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></g>',
  "lucide:users": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M16 3.128a4 4 0 0 1 0 7.744M22 21v-2a4 4 0 0 0-3-3.87"/><circle cx="9" cy="7" r="4"/></g>',
  "lucide:user-plus": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M19 8v6m3-3h-6"/></g>',
  "lucide:user-check": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="m16 11l2 2l4-4m-6 12v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></g>',
  "lucide:user-x": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="m17 8l5 5m0-5l-5 5"/></g>',
  "lucide:settings": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0a2.34 2.34 0 0 0 3.319 1.915a2.34 2.34 0 0 1 2.33 4.033a2.34 2.34 0 0 0 0 3.831a2.34 2.34 0 0 1-2.33 4.033a2.34 2.34 0 0 0-3.319 1.915a2.34 2.34 0 0 1-4.659 0a2.34 2.34 0 0 0-3.32-1.915a2.34 2.34 0 0 1-2.33-4.033a2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"/><circle cx="12" cy="12" r="3"/></g>',
  "lucide:cog": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M11 10.27L7 3.34m4 10.39l-4 6.93M12 22v-2m0-18v2m2 8h8m-5 8.66l-1-1.73m1-15.59l-1 1.73M2 12h2m16.66 5l-1.73-1m1.73-9l-1.73 1M3.34 17l1.73-1M3.34 7l1.73 1"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="12" r="8"/></g>',
  "lucide:sliders-horizontal": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 5H3m9 14H3M14 3v4m2 10v4m5-9h-9m9 7h-5m5-14h-7m-6 5v4m0-2H3"/>',
  "lucide:search": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="m21 21l-4.34-4.34"/><circle cx="11" cy="11" r="8"/></g>',
  "lucide:house": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></g>',
  "lucide:file": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"/><path d="M14 2v5a1 1 0 0 0 1 1h5"/></g>',
  "lucide:file-text": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"/><path d="M14 2v5a1 1 0 0 0 1 1h5M10 9H8m8 4H8m8 4H8"/></g>',
  "lucide:file-plus": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"/><path d="M14 2v5a1 1 0 0 0 1 1h5M9 15h6m-3 3v-6"/></g>',
  "lucide:file-minus": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"/><path d="M14 2v5a1 1 0 0 0 1 1h5M9 15h6"/></g>',
  "lucide:folder": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',
  "lucide:folder-open": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m6 14l1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"/>',
  "lucide:folder-plus": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m-3-3h6m5 7a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',
  "lucide:folder-minus": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 13h6m5 7a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',
  "lucide:star": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z"/>',
  "lucide:heart": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676a.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"/>',
  "lucide:bookmark": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z"/>',
  "lucide:pin": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 17v5M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1a2 2 0 0 0 0-4H8a2 2 0 0 0 0 4a1 1 0 0 1 1 1z"/>',
  "lucide:flag": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528"/>',
  "lucide:tag": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/></g>',
  "lucide:tags": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M13.172 2a2 2 0 0 1 1.414.586l6.71 6.71a2.4 2.4 0 0 1 0 3.408l-4.592 4.592a2.4 2.4 0 0 1-3.408 0l-6.71-6.71A2 2 0 0 1 6 9.172V3a1 1 0 0 1 1-1zM2 7v6.172a2 2 0 0 0 .586 1.414l6.71 6.71a2.4 2.4 0 0 0 3.191.193"/><circle cx="10.5" cy="6.5" r=".5" fill="currentColor"/></g>',
  "lucide:palette": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M12 22a1 1 0 0 1 0-20a10 9 0 0 1 10 9a5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"/><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/></g>',
  "lucide:brush": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="m11 10l3 3m-7.5 8A3.5 3.5 0 1 0 3 17.5a2.62 2.62 0 0 1-.708 1.792A1 1 0 0 0 3 21z"/><path d="M9.969 17.031L21.378 5.624a1 1 0 0 0-3.002-3.002L6.967 14.031"/></g>',
  "lucide:paintbrush": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m14.622 17.897l-10.68-2.913M18.376 2.622a1 1 0 1 1 3.002 3.002L17.36 9.643a.5.5 0 0 0 0 .707l.944.944a2.41 2.41 0 0 1 0 3.408l-.944.944a.5.5 0 0 1-.707 0L8.354 7.348a.5.5 0 0 1 0-.707l.944-.944a2.41 2.41 0 0 1 3.408 0l.944.944a.5.5 0 0 0 .707 0zM9 8c-1.804 2.71-3.97 3.46-6.583 3.948a.507.507 0 0 0-.302.819l7.32 8.883a1 1 0 0 0 1.185.204C12.735 20.405 16 16.792 16 15"/>',
  "lucide:image": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15l-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></g>',
  "lucide:images": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="m22 11l-1.296-1.296a2.4 2.4 0 0 0-3.408 0L11 16"/><path d="M4 8a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2"/><circle cx="13" cy="7" r="1" fill="currentColor"/><rect width="14" height="14" x="8" y="2" rx="2"/></g>',
  "lucide:video": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="m16 13l5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5"/><rect width="14" height="12" x="2" y="6" rx="2"/></g>',
  "lucide:music": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></g>',
  "lucide:mic": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M12 19v3m7-12v2a7 7 0 0 1-14 0v-2"/><rect width="6" height="13" x="9" y="2" rx="3"/></g>',
  "lucide:camera": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"/><circle cx="12" cy="13" r="3"/></g>',
  "lucide:smartphone": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/></g>',
  "lucide:tablet": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><rect width="16" height="20" x="4" y="2" rx="2" ry="2"/><path d="M12 18h.01"/></g>',
  "lucide:laptop": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18 5a2 2 0 0 1 2 2v8.526a2 2 0 0 0 .212.897l1.068 2.127a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45l1.068-2.127A2 2 0 0 0 4 15.526V7a2 2 0 0 1 2-2zm2.054 10.987H3.946"/>',
  "lucide:monitor": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><rect width="20" height="14" x="2" y="3" rx="2"/><path d="M8 21h8m-4-4v4"/></g>',
  "lucide:tv": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="m17 2l-5 5l-5-5"/><rect width="20" height="15" x="2" y="7" rx="2"/></g>',
  "lucide:headphones": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/>',
  "lucide:speaker": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><rect width="16" height="20" x="4" y="2" rx="2"/><path d="M12 6h.01"/><circle cx="12" cy="14" r="4"/><path d="M12 14h.01"/></g>',
  "lucide:wifi": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 20h.01M2 8.82a15 15 0 0 1 20 0M5 12.859a10 10 0 0 1 14 0m-10.5 3.57a5 5 0 0 1 7 0"/>',
  "lucide:bluetooth": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m7 7l10 10l-5 5V2l5 5L7 17"/>',
  "lucide:battery": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M22 14v-4"/><rect width="16" height="12" x="2" y="6" rx="2"/></g>',
  "lucide:plug": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 22v-5m3-9V2m2 6a1 1 0 0 1 1 1v4a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1zM9 8V2"/>',
  "lucide:power": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 2v10m6.4-5.4a9 9 0 1 1-12.77.04"/>',
  "lucide:zap": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z"/>',
  "lucide:activity": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"/>',
  "lucide:signal": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2 20h.01M7 20v-4m5 4v-8m5 8V8m5-4v16"/>',
  "lucide:bell": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.268 21a2 2 0 0 0 3.464 0m-10.47-5.674A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"/>',
  "lucide:bell-off": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.268 21a2 2 0 0 0 3.464 0M17 17H4a1 1 0 0 1-.74-1.673C4.59 13.956 6 12.499 6 8a6 6 0 0 1 .258-1.742M2 2l20 20M8.668 3.01A6 6 0 0 1 18 8c0 2.687.77 4.653 1.707 6.05"/>',
  "lucide:mail": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="m22 7l-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect width="20" height="16" x="2" y="4" rx="2"/></g>',
  "lucide:inbox": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11"/></g>',
  "lucide:send": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11zm7.318-19.539l-10.94 10.939"/>',
  "lucide:share": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 2v13m4-9l-4-4l-4 4m-4 6v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/>',
  "lucide:share-2": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.59 13.51l6.83 3.98m-.01-10.98l-6.82 3.98"/></g>',
  "lucide:link": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></g>',
  "lucide:link-2": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 17H7A5 5 0 0 1 7 7h2m6 0h2a5 5 0 1 1 0 10h-2m-7-5h8"/>',
  "lucide:unlink": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m18.84 12.25l1.72-1.71h-.02a5.004 5.004 0 0 0-.12-7.07a5.006 5.006 0 0 0-6.95 0l-1.72 1.71m-6.58 6.57l-1.71 1.71a5.004 5.004 0 0 0 .12 7.07a5.006 5.006 0 0 0 6.95 0l1.71-1.71M8 2v3M2 8h3m11 11v3m3-6h3"/>',
  "lucide:external-link": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 3h6v6m-11 5L21 3m-3 10v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
  "lucide:copy": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></g>',
  "lucide:clipboard": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/></g>',
  "lucide:clipboard-check": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14l2 2l4-4"/></g>',
  "lucide:clipboard-list": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2m4 7h4m-4 5h4m-8-5h.01M8 16h.01"/></g>',
  "lucide:save": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/><path d="M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7M7 3v4a1 1 0 0 0 1 1h7"/></g>',
  "lucide:download": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M12 15V3m9 12v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10l5 5l5-5"/></g>',
  "lucide:upload": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v12m5-7l-5-5l-5 5m14 7v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>',
  "lucide:cloud": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9"/>',
  "lucide:cloud-upload": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M12 13v8m-8-6.101A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"/><path d="m8 17l4-4l4 4"/></g>',
  "lucide:cloud-download": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M12 13v8l-4-4m4 4l4-4"/><path d="M4.393 15.269A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.436 8.284"/></g>',
  "lucide:database": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/></g>',
  "lucide:server": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><rect width="20" height="8" x="2" y="2" rx="2" ry="2"/><rect width="20" height="8" x="2" y="14" rx="2" ry="2"/><path d="M6 6h.01M6 18h.01"/></g>',
  "lucide:hard-drive": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 16h.01m-7.798-4.423a2 2 0 0 0-.212.896V18a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5.527a2 2 0 0 0-.212-.896L18.55 5.11A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11zm19.734.436H2.054M6 16h.01"/>',
  "lucide:cpu": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M12 20v2m0-20v2m5 16v2m0-20v2M2 12h2m-2 5h2M2 7h2m16 5h2m-2 5h2M20 7h2M7 20v2M7 2v2"/><rect width="16" height="16" x="4" y="4" rx="2"/><rect width="8" height="8" x="8" y="8" rx="1"/></g>',
  "lucide:memory-stick": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M12 12v-2m0 8v-2m4-4v-2m0 8v-2M2 11h1.5M20 18v-2m.5-5H22M4 18v-2m4-4v-2m0 8v-2"/><rect width="20" height="10" x="2" y="6" rx="2"/></g>',
  "lucide:network": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><rect width="6" height="6" x="16" y="16" rx="1"/><rect width="6" height="6" x="2" y="16" rx="1"/><rect width="6" height="6" x="9" y="2" rx="1"/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3m-7-4V8"/></g>',
  "lucide:router": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><rect width="20" height="8" x="2" y="14" rx="2"/><path d="M6.01 18H6m4.01 0H10m5-8v4m2.84-6.83a4 4 0 0 0-5.66 0m8.48-2.83a8 8 0 0 0-11.31 0"/></g>',
  "lucide:code": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m16 18l6-6l-6-6M8 6l-6 6l6 6"/>',
  "lucide:terminal": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19h8M4 17l6-6l-6-6"/>',
  "lucide:git-branch": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M15 6a9 9 0 0 0-9 9V3"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/></g>',
  "lucide:git-merge": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><path d="M6 21V9a9 9 0 0 0 9 9"/></g>',
  "lucide:git-pull-request": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><path d="M13 6h3a2 2 0 0 1 2 2v7M6 9v12"/></g>',
  "lucide:github": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5c.08-1.25-.27-2.48-1-3.5c.28-1.15.28-2.35 0-3.5c0 0-1 0-3 1.5c-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5c-.39.49-.68 1.05-.85 1.65S8.93 17.38 9 18v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></g>',
  "lucide:git-commit-horizontal": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M3 12h6m6 0h6"/></g>',
  "lucide:bug": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M12 20v-9m2-4a4 4 0 0 1 4 4v3a6 6 0 0 1-12 0v-3a4 4 0 0 1 4-4zm.12-3.12L16 2"/><path d="M21 21a4 4 0 0 0-3.81-4M21 5a4 4 0 0 1-3.55 3.97M22 13h-4M3 21a4 4 0 0 1 3.81-4M3 5a4 4 0 0 0 3.55 3.97M6 13H2M8 2l1.88 1.88M9 7.13V6a3 3 0 1 1 6 0v1.13"/></g>',
  "lucide:test-tube": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.5 2v17.5c0 1.4-1.1 2.5-2.5 2.5s-2.5-1.1-2.5-2.5V2m-1 0h7m-1 14h-5"/>',
  "lucide:flask-conical": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2M6.453 15h11.094M8.5 2h7"/>',
  "lucide:microscope": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18h8M3 22h18m-7 0a7 7 0 1 0 0-14h-1m-4 6h2m-2-2a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Zm3-6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3"/>',
  "lucide:book": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"/>',
  "lucide:book-open": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 5v16m8.001-2A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2a5 5 0 0 1 4-2z"/>',
  "lucide:library": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m16 6l4 14M12 6v14M8 8v12M4 4v16"/>',
  "lucide:notebook": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M2 6h4m-4 4h4m-4 4h4m-4 4h4"/><rect width="16" height="20" x="4" y="2" rx="2"/><path d="M16 2v20"/></g>',
  "lucide:notebook-pen": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4M2 6h4m-4 4h4m-4 4h4m-4 4h4"/><path d="M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z"/></g>',
  "lucide:newspaper": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M15 18h-5m8-4h-8m-6 8h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-4 0v-9a2 2 0 0 1 2-2h2"/><rect width="8" height="4" x="10" y="6" rx="1"/></g>',
  "lucide:graduation-cap": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0zM22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/></g>',
  "lucide:brain": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M12 18V5m3 8a4.17 4.17 0 0 1-3-4a4.17 4.17 0 0 1-3 4m8.707-6.706A3 3 0 1 0 12 5a3 3 0 1 0-5.707 1.294"/><path d="M17.996 5.125a4 4 0 0 1 2.526 5.77"/><path d="M18 18a4 4 0 0 0 2-7.465"/><path d="M19.967 17.482a4 4 0 1 1-7.967.517a4 4 0 1 1-7.967-.517"/><path d="M6 18a4 4 0 0 1-2-7.465"/><path d="M6.004 5.125a4 4 0 0 0-2.526 5.77"/></g>',
  "lucide:lightbulb": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 14c.2-1 .7-1.7 1.5-2.5c1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5c.7.7 1.3 1.5 1.5 2.5m0 4h6m-5 4h4"/>',
  "lucide:sparkles": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594zM20 2v4m2-2h-4"/><circle cx="4" cy="20" r="2"/></g>',
  "lucide:award": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="m15.477 12.89l1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"/><circle cx="12" cy="8" r="6"/></g>',
  "lucide:trophy": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M10 14.66V17a1 1 0 0 1-1 1a2 2 0 0 0-2 2v2m7-7.34V17a1 1 0 0 0 1 1a2 2 0 0 1 2 2v2m.916-12H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3M4 22h16"/><path d="M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z"/><path d="M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3"/></g>',
  "lucide:target": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></g>',
  "lucide:crosshair": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M22 12h-4M6 12H2m10-6V2m0 20v-4"/></g>',
  "lucide:compass": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="m16.24 7.76l-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"/></g>',
  "lucide:map": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0zm.894.211v15M9 3.236v15"/>',
  "lucide:map-pin": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/></g>',
  "lucide:globe": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20a14.5 14.5 0 0 0 0-20M2 12h20"/></g>',
  "lucide:plane": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.8 19.2L16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8L4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1l3 2l2 3l1-1v-3l3-2l3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2"/>',
  "lucide:car": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/></g>',
  "lucide:bike": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><circle cx="18.5" cy="17.5" r="3.5"/><circle cx="5.5" cy="17.5" r="3.5"/><circle cx="15" cy="5" r="1"/><path d="M12 17.5V14l-3-3l4-3l2 3h2"/></g>',
  "lucide:train-front": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M8 3.1V7a4 4 0 0 0 8 0V3.1M9 15l-1-1m7 1l1-1"/><path d="M9 19c-2.8 0-5-2.2-5-5v-4a8 8 0 0 1 16 0v4c0 2.8-2.2 5-5 5Zm-1 0l-2 3m10-3l2 3"/></g>',
  "lucide:bus": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M8 6v6m7-6v6M2 12h19.6M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2s-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3"/><circle cx="7" cy="18" r="2"/><path d="M9 18h5"/><circle cx="16" cy="18" r="2"/></g>',
  "lucide:ship": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M12 2v2m0 5.189V13m7-1V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6"/><path d="M19.38 19A11.6 11.6 0 0 0 21 13l-8.188-3.639a2 2 0 0 0-1.624 0L3 13.001a11.6 11.6 0 0 0 2.81 7.76"/><path d="M2 20c.6.5 1.2 1 2.5 1c2.5 0 2.5-2 5-2c1.3 0 1.9.5 2.5 1s1.2 1 2.5 1c2.5 0 2.5-2 5-2c1.3 0 1.9.5 2.5 1"/></g>',
  "lucide:package": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73zm1 .27V12"/><path d="M3.29 7L12 12l8.71-5M7.5 4.27l9 5.15"/></g>',
  "lucide:box": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7l8.7 5l8.7-5M12 22V12"/></g>',
  "lucide:boxes": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3zM7 16.5l-4.74-2.85M7 16.5l5-3m-5 3v5.17m5-8.17V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5zm5 3l-5-3m5 3l4.74-2.85M17 16.5v5.17"/><path d="M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3l5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0zM12 8L7.26 5.15M12 8l4.74-2.85M12 13.5V8"/></g>',
  "lucide:archive": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8m-10 4h4"/></g>',
  "lucide:layers": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"/><path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"/><path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"/></g>',
  "lucide:layout-grid": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/></g>',
  "lucide:layout-list": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/><path d="M14 4h7m-7 5h7m-7 6h7m-7 5h7"/></g>',
  "lucide:list": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5h.01M3 12h.01M3 19h.01M8 5h13M8 12h13M8 19h13"/>',
  "lucide:list-checks": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 5h8m-8 7h8m-8 7h8M3 17l2 2l4-4M3 7l2 2l4-4"/>',
  "lucide:grid-2x2": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M12 3v18m-9-9h18"/><rect width="18" height="18" x="3" y="3" rx="2"/></g>',
  "lucide:kanban": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 3v14m7-14v8m7-8v18"/>',
  "lucide:table": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M12 3v18"/><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18M3 15h18"/></g>',
  "lucide:chart-bar": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3v16a2 2 0 0 0 2 2h16M7 16h8m-8-5h12M7 6h3"/>',
  "lucide:chart-line": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="m19 9l-5 5l-4-4l-3 3"/></g>',
  "lucide:chart-pie": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M21 12c.552 0 1.005-.449.95-.998a10 10 0 0 0-8.953-8.951c-.55-.055-.998.398-.998.95v8a1 1 0 0 0 1 1z"/><path d="M21.21 15.89A10 10 0 1 1 8 2.83"/></g>',
  "lucide:trending-up": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M16 7h6v6"/><path d="m22 7l-8.5 8.5l-5-5L2 17"/></g>',
  "lucide:trending-down": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M16 17h6v-6"/><path d="m22 17l-8.5-8.5l-5 5L2 7"/></g>',
  "lucide:dollar-sign": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v18m5-16H9.5a1 1 0 0 0 0 7h5a1 1 0 0 1 0 7H6"/>',
  "lucide:credit-card": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><rect width="20" height="14" x="2" y="5" rx="2"/><path d="M2 10h20M6 14h2"/></g>',
  "lucide:wallet": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/></g>',
  "lucide:receipt": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M12 17V7m4 1h-6a2 2 0 0 0 0 4h4a2 2 0 0 1 0 4H8"/><path d="M4 3a1 1 0 0 1 1-1a1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1a1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2a1 1 0 0 1-1-1z"/></g>',
  "lucide:shopping-cart": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="m2.05 2.05l1.099-.028a1 1 0 0 1 1.008.815l2.69 14.347A1 1 0 0 0 7.83 18H18"/><path d="M4.563 5h16.435a1 1 0 0 1 .981 1.204l-1.026 6.226A2 2 0 0 1 18.962 14H6.25"/><circle cx="18" cy="20" r="2"/><circle cx="8" cy="20" r="2"/></g>',
  "lucide:shopping-bag": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M16 10a4 4 0 0 1-8 0M3.103 6.034h17.794"/><path d="M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z"/></g>',
  "lucide:store": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M15 21v-5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5m8.774-10.69a1.12 1.12 0 0 0-1.549 0a2.5 2.5 0 0 1-3.451 0a1.12 1.12 0 0 0-1.548 0a2.5 2.5 0 0 1-3.452 0a1.12 1.12 0 0 0-1.549 0a2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244"/><path d="M4 10.95V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8.05"/></g>',
  "lucide:gift": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M12 7v14m8-10v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8m3.5-4a1 1 0 0 1 0-5A4.8 8 0 0 1 12 7a4.8 8 0 0 1 4.5-5a1 1 0 0 1 0 5"/><rect width="18" height="4" x="3" y="7" rx="1"/></g>',
  "lucide:coffee": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 2v2m4-2v2m2 4a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1M6 2v2"/>',
  "lucide:pizza": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="m12 14l-1 1m2.75 3.25l-1.25 1.42m5.275-14.016a15.68 15.68 0 0 0-12.121 12.12M18.8 9.3a1 1 0 0 0 2.1 7.7"/><path d="M21.964 20.732a1 1 0 0 1-1.232 1.232l-18-5a1 1 0 0 1-.695-1.232A19.68 19.68 0 0 1 15.732 2.037a1 1 0 0 1 1.232.695z"/></g>',
  "lucide:apple": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M12 6.528V3a1 1 0 0 1 1-1"/><path d="M18.237 21A15 15 0 0 0 22 11a6 6 0 0 0-10-4.472A6 6 0 0 0 2 11a15.1 15.1 0 0 0 3.763 10a3 3 0 0 0 3.648.648a5.5 5.5 0 0 1 5.178 0A3 3 0 0 0 18.237 21"/></g>',
  "lucide:cherry": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M2 17a5 5 0 0 0 10 0c0-2.76-2.5-5-5-3c-2.5-2-5 .24-5 3m10 0a5 5 0 0 0 10 0c0-2.76-2.5-5-5-3c-2.5-2-5 .24-5 3"/><path d="M7 14c3.22-2.91 4.29-8.75 5-12c1.66 2.38 4.94 9 5 12"/><path d="M22 9c-4.29 0-7.14-2.33-10-7c5.71 0 10 4.67 10 7"/></g>',
  "lucide:cake": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M20 21v-8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8"/><path d="M4 16s.5-1 2-1s2.5 2 4 2s2.5-2 4-2s2.5 2 4 2s2-1 2-1M2 21h20M7 8v3m5-3v3m5-3v3M7 4h.01M12 4h.01M17 4h.01"/></g>',
  "lucide:sun": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></g>',
  "lucide:sunrise": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 2v8m-7.07.93l1.41 1.41M2 18h2m16 0h2m-2.93-7.07l-1.41 1.41M22 22H2M8 6l4-4l4 4m0 12a4 4 0 0 0-8 0"/>',
  "lucide:sunset": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10V2m-7.07 8.93l1.41 1.41M2 18h2m16 0h2m-2.93-7.07l-1.41 1.41M22 22H2M16 6l-4 4l-4-4m8 12a4 4 0 0 0-8 0"/>',
  "lucide:moon": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"/>',
  "lucide:cloud-sun": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 2v2m-7.07.93l1.41 1.41M20 12h2m-2.93-7.07l-1.41 1.41m-1.713 6.31a4 4 0 0 0-5.925-4.128M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6"/>',
  "lucide:cloud-moon": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16a3 3 0 0 1 0 6H7a5 5 0 1 1 4.9-6zm5.376-1.488a6 6 0 0 0 3.461-4.127c.148-.625-.659-.97-1.248-.714a4 4 0 0 1-5.259-5.26c.255-.589-.09-1.395-.716-1.248a6 6 0 0 0-4.594 5.36"/>',
  "lucide:droplet": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5S5 13 5 15a7 7 0 0 0 7 7"/>',
  "lucide:flame": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0a5 5 0 0 1 1-3a1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4"/>',
  "lucide:leaf": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M11 20a10 10 0 0 0 10-10a25.9 25.9 0 0 0-1.04-7.281a1 1 0 0 0-1.755-.325C15.833 5.5 13 5.5 9.8 6.1A7 7 0 0 0 11 20"/><path d="M2 21a5 5 0 0 1 2.911-4.544C7.613 15.212 8.351 15.24 11 13"/></g>',
  "lucide:tree-pine": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m17 14l3 3.3a1 1 0 0 1-.7 1.7H4.7a1 1 0 0 1-.7-1.7L7 14h-.3a1 1 0 0 1-.7-1.7L9 9h-.2A1 1 0 0 1 8 7.3L12 3l4 4.3a1 1 0 0 1-.8 1.7H15l3 3.3a1 1 0 0 1-.7 1.7zm-5 8v-3"/>',
  "lucide:flower-2": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M12 5a3 3 0 1 1 3 3m-3-3a3 3 0 1 0-3 3m3-3v1M9 8a3 3 0 1 0 3 3M9 8h1m5 0a3 3 0 1 1-3 3m3-3h-1m-2 3v-1"/><circle cx="12" cy="8" r="2"/><path d="M12 10v12m0 0c4.2 0 7-1.667 7-5c-4.2 0-7 1.667-7 5m0 0c-4.2 0-7-1.667-7-5c4.2 0 7 1.667 7 5"/></g>',
  "lucide:sprout": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 9.536V7a4 4 0 0 1 4-4h1.5a.5.5 0 0 1 .5.5V5a4 4 0 0 1-4 4a4 4 0 0 0-4 4c0 2 1 3 1 5a5 5 0 0 1-1 3M4 9a5 5 0 0 1 8 4a5 5 0 0 1-8-4m1 12h14"/>',
  "lucide:mountain": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m8 3l4 8l5-5l5 15H2z"/>',
  "lucide:waves": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2c2.5 0 2.5-2 5-2c1.3 0 1.9.5 2.5 1M2 12c.6.5 1.2 1 2.5 1c2.5 0 2.5-2 5-2c2.6 0 2.4 2 5 2c2.5 0 2.5-2 5-2c1.3 0 1.9.5 2.5 1M2 18c.6.5 1.2 1 2.5 1c2.5 0 2.5-2 5-2c2.6 0 2.4 2 5 2c2.5 0 2.5-2 5-2c1.3 0 1.9.5 2.5 1"/>',
  "lucide:earth": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M21.54 15H17a2 2 0 0 0-2 2v4.54M7 3.34V5a3 3 0 0 0 3 3a2 2 0 0 1 2 2c0 1.1.9 2 2 2a2 2 0 0 0 2-2c0-1.1.9-2 2-2h3.17M11 21.95V18a2 2 0 0 0-2-2a2 2 0 0 1-2-2v-1a2 2 0 0 0-2-2H2.05"/><circle cx="12" cy="12" r="10"/></g>',
  "lucide:lock": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></g>',
  "lucide:key": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="m2 21l9.6-9.6m-4.1 4.1l2.3 2.3a1 1 0 0 1 0 1.4l-2.1 2.1a1 1 0 0 1-1.4 0L4 19"/><circle cx="15.5" cy="7.5" r="5.5"/></g>',
  "lucide:shield": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>',
  "lucide:shield-check": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12l2 2l4-4"/></g>',
  "lucide:triangle-alert": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m21.73 18l-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3M12 9v4m0 4h.01"/>',
  "lucide:circle-alert": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 8v4m0 4h.01"/></g>',
  "lucide:circle-check": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="m16 9l-5.5 5.5L8 12"/></g>',
  "lucide:circle-x": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="m15 9l-6 6m0-6l6 6"/></g>',
  "lucide:info": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4m0-4h.01"/></g>',
  "lucide:check": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 6L9 17l-5-5"/>',
  "lucide:check-check": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18 6L7 17l-5-5m20-2l-7.5 7.5L13 16"/>',
  "lucide:x": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18 6L6 18M6 6l12 12"/>',
  "lucide:plus": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h14m-7-7v14"/>',
  "lucide:minus": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h14"/>',
  "lucide:trash": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 11v6m4-6v6m5-11v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
  "lucide:pencil": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497zM15 5l4 4"/>',
  "lucide:pen": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/>',
  "lucide:pen-tool": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="m18 13l-.654-4.736a4 4 0 0 0-2.756-3.266l-9.163-2.9a2 2 0 0 0-2.017.493l-.82.819a2 2 0 0 0-.492 2.017l2.9 9.163a4 4 0 0 0 3.266 2.756L13 18"/><path d="M18.648 12.352a1.205 1.205 0 0 1 1.704 0l1.296 1.296a1.205 1.205 0 0 1 0 1.704l-6.296 6.296a1.205 1.205 0 0 1-1.704 0l-1.296-1.296a1.205 1.205 0 0 1 0-1.704zM3 3l6.586 6.586"/><circle cx="11" cy="11" r="2"/></g>',
  "lucide:eraser": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21H8a2 2 0 0 1-1.42-.587l-3.994-3.999a2 2 0 0 1 0-2.828l10-10a2 2 0 0 1 2.829 0l5.999 6a2 2 0 0 1 0 2.828L12.834 21m-7.752-9.91l8.828 8.828"/>',
  "lucide:ruler": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Zm-6.8-2.8l2-2m-5-1l2-2m-5-1l2-2m7 11l2-2"/>',
  "lucide:scissors": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><circle cx="6" cy="6" r="3"/><path d="M8.12 8.12L12 12m8-8L8.12 15.88"/><circle cx="6" cy="18" r="3"/><path d="M14.8 14.8L20 20"/></g>',
  "lucide:wrench": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z"/>',
  "lucide:hammer": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="m15 12l-9.373 9.373a1 1 0 0 1-3.001-3L12 9m6 6l4-4"/><path d="m21.5 11.5l-1.914-1.914A2 2 0 0 1 19 8.172v-.344a2 2 0 0 0-.586-1.414l-1.657-1.657A6 6 0 0 0 12.516 3H9l1.243 1.243A6 6 0 0 1 12 8.485V10l2 2h1.172a2 2 0 0 1 1.414.586L18.5 14.5"/></g>',
  "lucide:printer": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6"/><rect width="12" height="8" x="6" y="14" rx="1"/></g>',
  "lucide:scan": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 7V5a2 2 0 0 1 2-2h2m10 0h2a2 2 0 0 1 2 2v2m0 10v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2"/>',
  "lucide:qr-code": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><rect width="5" height="5" x="3" y="3" rx="1"/><rect width="5" height="5" x="16" y="3" rx="1"/><rect width="5" height="5" x="3" y="16" rx="1"/><path d="M21 16h-3a2 2 0 0 0-2 2v3m5 0v.01M12 7v3a2 2 0 0 1-2 2H7m-4 0h.01M12 3h.01M12 16v.01M16 12h1m4 0v.01M12 21v-1"/></g>',
  "lucide:calculator": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><rect width="16" height="20" x="4" y="2" rx="2"/><path d="M8 6h8m0 8v4m0-8h.01M12 10h.01M8 10h.01M12 14h.01M8 14h.01M12 18h.01M8 18h.01"/></g>',
  "lucide:type": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16M4 7V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2M9 20h6"/>',
  "lucide:italic": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 4h-9m4 16H5M15 4L9 20"/>',
  "lucide:underline": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 4v6a6 6 0 0 0 12 0V4M4 20h16"/>',
  "lucide:quote": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2a1 1 0 0 1 1 1v1a2 2 0 0 1-2 2a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1a6 6 0 0 0 6-6V5a2 2 0 0 0-2-2zM5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2a1 1 0 0 1 1 1v1a2 2 0 0 1-2 2a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1a6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z"/>',
  "lucide:smile": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2s4-2 4-2M9 9h.01M15 9h.01"/></g>',
  "lucide:smile-plus": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M22 11v1a10 10 0 1 1-9-10"/><path d="M8 14s1.5 2 4 2s4-2 4-2M9 9h.01M15 9h.01M16 5h6m-3-3v6"/></g>',
  "lucide:frown": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M16 16s-1.5-2-4-2s-4 2-4 2m1-7h.01M15 9h.01"/></g>',
  "lucide:laugh": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M18 13a6 6 0 0 1-6 5a6 6 0 0 1-6-5zM9 9h.01M15 9h.01"/></g>',
  "lucide:ghost": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 10v1m-7.472 9.472a1.6 1.6 0 0 1 2.277 0l1.057 1.056a1.6 1.6 0 0 0 2.276 0l1.057-1.056a1.6 1.6 0 0 1 2.277 0l1.114 1.114a1.4 1.4 0 0 0 2.414-1V10a8 8 0 0 0-16 0v10.586a1.4 1.4 0 0 0 2.414 1zM9 10v1"/>',
  "lucide:eye": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M2.062 12.348a1 1 0 0 1 0-.696a10.75 10.75 0 0 1 19.876 0a1 1 0 0 1 0 .696a10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/></g>',
  "lucide:eye-off": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575a1 1 0 0 1 0 .696a10.8 10.8 0 0 1-1.444 2.49m-6.41-.679a3 3 0 0 1-4.242-4.242"/><path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151a1 1 0 0 1 0-.696a10.75 10.75 0 0 1 4.446-5.143M2 2l20 20"/></g>',
  "lucide:glasses": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><circle cx="6" cy="15" r="4"/><circle cx="18" cy="15" r="4"/><path d="M14 15a2 2 0 0 0-2-2a2 2 0 0 0-2 2m-7.5-2L5 7c.7-1.3 1.4-2 3-2m13.5 8L19 7c-.7-1.3-1.5-2-3-2"/></g>',
  "lucide:hand": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2m0 4V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2m0 4.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/></g>',
  "lucide:hand-heart": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M11 14h2a2 2 0 0 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 16"/><path d="m14.45 13.39l5.05-4.694C20.196 8 21 6.85 21 5.75a2.75 2.75 0 0 0-4.797-1.837a.276.276 0 0 1-.406 0A2.75 2.75 0 0 0 11 5.75c0 1.2.802 2.248 1.5 2.946L16 11.95M2 15l6 6"/><path d="m7 20l1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a1 1 0 0 0-2.75-2.91"/></g>',
  "lucide:heart-handshake": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19.414 14.414C21 12.828 22 11.5 22 9.5a5.5 5.5 0 0 0-9.591-3.676a.6.6 0 0 1-.818.001A5.5 5.5 0 0 0 2 9.5c0 2.3 1.5 4 3 5.5l5.535 5.362a2 2 0 0 0 2.879.052a2.12 2.12 0 0 0-.004-3a2.124 2.124 0 1 0 3-3a2.124 2.124 0 0 0 3.004 0a2 2 0 0 0 0-2.828l-1.881-1.882a2.41 2.41 0 0 0-3.409 0l-1.71 1.71a2 2 0 0 1-2.828 0a2 2 0 0 1 0-2.828l2.823-2.762"/>',
  "lucide:thumbs-up": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 5.88L14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88M7 10v12"/>',
  "lucide:thumbs-down": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 18.12L10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88M17 14V2"/>',
  "lucide:move": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 2v20m3-3l-3 3l-3-3M19 9l3 3l-3 3M2 12h20M5 9l-3 3l3 3M9 5l3-3l3 3"/>',
  "lucide:mouse-pointer": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12.586 12.586L19 19M3.688 3.037a.497.497 0 0 0-.651.651l6.5 15.999a.501.501 0 0 0 .947-.062l1.569-6.083a2 2 0 0 1 1.448-1.479l6.124-1.579a.5.5 0 0 0 .063-.947z"/>',
  "lucide:keyboard": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M10 8h.01M12 12h.01M14 8h.01M16 12h.01M18 8h.01M6 8h.01M7 16h10m-9-4h.01"/><rect width="20" height="16" x="2" y="4" rx="2"/></g>',
  "lucide:command": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 6v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3"/>',
  "lucide:chevron-down": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m6 9l6 6l6-6"/>',
  "lucide:chevron-up": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m18 15l-6-6l-6 6"/>',
  "lucide:chevron-left": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m15 18l-6-6l6-6"/>',
  "lucide:chevron-right": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m9 18l6-6l-6-6"/>',
  "lucide:arrow-up": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m5 12l7-7l7 7m-7 7V5"/>',
  "lucide:arrow-down": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 5v14m7-7l-7 7l-7-7"/>',
  "lucide:arrow-left": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m12 19l-7-7l7-7m7 7H5"/>',
  "lucide:arrow-right": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h14m-7-7l7 7l-7 7"/>',
  "lucide:arrow-up-right": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 7h10v10M7 17L17 7"/>',
  "lucide:arrow-down-left": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 7L7 17m10 0H7V7"/>',
  "lucide:chevrons-up-down": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m7 15l5 5l5-5M7 9l5-5l5 5"/>',
  "lucide:ellipsis": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/></g>',
  "lucide:ellipsis-vertical": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><circle cx="12" cy="12" r="1"/><circle cx="12" cy="5" r="1"/><circle cx="12" cy="19" r="1"/></g>',
  "lucide:filter": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M22 3H2l8 9.46V19l4 2v-8.54z"/>',
  "lucide:funnel": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z"/>',
  "lucide:zoom-in": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21l-4.35-4.35M11 8v6m-3-3h6"/></g>',
  "lucide:zoom-out": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21l-4.35-4.35M8 11h6"/></g>',
  "lucide:maximize": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3M3 16v3a2 2 0 0 0 2 2h3m8 0h3a2 2 0 0 0 2-2v-3"/>',
  "lucide:minimize": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 3v3a2 2 0 0 1-2 2H3m18 0h-3a2 2 0 0 1-2-2V3M3 16h3a2 2 0 0 1 2 2v3m8 0v-3a2 2 0 0 1 2-2h3"/>',
  "lucide:expand": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m15 15l6 6M15 9l6-6m0 13v5h-5m5-13V3h-5M3 16v5h5m-5 0l6-6M3 8V3h5m1 6L3 3"/>',
  "lucide:shrink": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m15 15l6 6m-6-6v4.8m0-4.8h4.8M9 19.8V15m0 0H4.2M9 15l-6 6M15 4.2V9m0 0h4.8M15 9l6-6M9 4.2V9m0 0H4.2M9 9L3 3"/>',
  "lucide:rotate-cw": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/></g>',
  "lucide:rotate-ccw": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M3 12a9 9 0 1 0 9-9a9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></g>',
  "lucide:refresh-cw": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M3 12a9 9 0 0 1 9-9a9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5m5 4a9 9 0 0 1-9 9a9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/></g>',
  "lucide:refresh-ccw": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M21 12a9 9 0 0 0-9-9a9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5m-5 4a9 9 0 0 0 9 9a9.75 9.75 0 0 0 6.74-2.74L21 16"/><path d="M16 16h5v5"/></g>',
  "lucide:timer": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M10 2h4m-2 12l3-3"/><circle cx="12" cy="14" r="8"/></g>',
  "lucide:alarm-clock": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2M5 3L2 6m20 0l-3-3M6.38 18.7L4 21m13.64-2.33L20 21"/></g>',
  "lucide:calendar": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M8 2v3m8-3v3"/><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/></g>',
  "lucide:calendar-days": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M8 2v3m8-3v3"/><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18M8 13h.01M12 13h.01M16 13h.01M8 17h.01M12 17h.01M16 17h.01"/></g>',
  "lucide:clock": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></g>',
  "lucide:wind": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12.8 19.6A2 2 0 1 0 14 16H2m15.5-8a2.5 2.5 0 1 1 2 4H2m7.8-7.6A2 2 0 1 1 11 8H2"/>',
  "lucide:thermometer": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0"/>',
  "lucide:snowflake": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="m10 20l-1.25-2.5L6 18m4-14L8.75 6.5L6 6m8 14l1.25-2.5L18 18M14 4l1.25 2.5L18 6"/><path d="m17 21l-3-6h-4m7-12l-3 6l1.5 3M2 12h6.5L10 9m10 1l-1.5 2l1.5 2"/><path d="M22 12h-6.5L14 15M4 10l1.5 2L4 14m3 7l3-6l-1.5-3M7 3l3 6h4"/></g>',
  "lucide:umbrella": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M12 13v7a2 2 0 0 0 4 0M12 2v2"/><path d="M20.992 13a1 1 0 0 0 .97-1.274a10.284 10.284 0 0 0-19.923 0A1 1 0 0 0 3 13z"/></g>',
  "lucide:rainbow": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M22 17a10 10 0 0 0-20 0"/><path d="M6 17a6 6 0 0 1 12 0"/><path d="M10 17a2 2 0 0 1 4 0"/></g>',
  "lucide:atom": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><circle cx="12" cy="12" r="1"/><path d="M20.2 20.2c2.04-2.03.02-7.36-4.5-11.9c-4.54-4.52-9.87-6.54-11.9-4.5c-2.04 2.03-.02 7.36 4.5 11.9c4.54 4.52 9.87 6.54 11.9 4.5"/><path d="M15.7 15.7c4.52-4.54 6.54-9.87 4.5-11.9c-2.03-2.04-7.36-.02-11.9 4.5c-4.52 4.54-6.54 9.87-4.5 11.9c2.03 2.04 7.36.02 11.9-4.5"/></g>',
  "lucide:orbit": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M20.341 6.484A10 10 0 0 1 10.266 21.85m-6.607-4.334A10 10 0 0 1 13.74 2.152"/><circle cx="12" cy="12" r="3"/><circle cx="19" cy="5" r="2"/><circle cx="5" cy="19" r="2"/></g>',
  "lucide:satellite": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="m13.5 6.5l-3.148-3.148a1.205 1.205 0 0 0-1.704 0L6.352 5.648a1.205 1.205 0 0 0 0 1.704L9.5 10.5m7-3L19 5m-1.5 5.5l3.148 3.148a1.205 1.205 0 0 1 0 1.704l-2.296 2.296a1.205 1.205 0 0 1-1.704 0L13.5 14.5M9 21a6 6 0 0 0-6-6"/><path d="M9.352 10.648a1.205 1.205 0 0 0 0 1.704l2.296 2.296a1.205 1.205 0 0 0 1.704 0l4.296-4.296a1.205 1.205 0 0 0 0-1.704l-2.296-2.296a1.205 1.205 0 0 0-1.704 0z"/></g>',
  "lucide:telescope": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="m10.065 12.493l-6.18 1.318a.934.934 0 0 1-1.108-.702l-.537-2.15a1.07 1.07 0 0 1 .691-1.265l13.504-4.44m-2.875 6.493l4.332-.924M16 21l-3.105-6.21"/><path d="M16.485 5.94a2 2 0 0 1 1.455-2.425l1.09-.272a1 1 0 0 1 1.212.727l1.515 6.06a1 1 0 0 1-.727 1.213l-1.09.272a2 2 0 0 1-2.425-1.455zM6.158 8.633l1.114 4.456M8 21l3.105-6.21"/><circle cx="12" cy="13" r="2"/></g>',
  "lucide:magnet": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m12 15l4 4M2.352 10.648a1.205 1.205 0 0 0 0 1.704l2.296 2.296a1.205 1.205 0 0 0 1.704 0l6.029-6.029a1 1 0 1 1 3 3l-6.029 6.029a1.205 1.205 0 0 0 0 1.704l2.296 2.296a1.205 1.205 0 0 0 1.704 0l6.365-6.367A1 1 0 0 0 8.716 4.282zM5 8l4 4"/>',
  "lucide:fuel": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 4 0v-6.998a2 2 0 0 0-.59-1.42L18 5m-4 16V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v16m-1 0h13M3 9h11"/>',
  "lucide:gauge": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m12 14l4-4M3.34 19a10 10 0 1 1 17.32 0"/>',
  "lucide:circle-dot": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><circle cx="12" cy="12" r="1"/><circle cx="12" cy="12" r="10"/></g>',
  "lucide:focus": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M3 7V5a2 2 0 0 1 2-2h2m10 0h2a2 2 0 0 1 2 2v2m0 10v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2"/></g>',
  "lucide:bot": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2m16 0h2m-7-1v2m-6-2v2"/></g>',
  "lucide:sparkle": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"/>',
  "lucide:wand-sparkles": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m21.64 3.64l-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72M14 7l3 3M5 6v4m14 4v4M10 2v2M7 8H3m18 8h-4M11 3H9"/>',
  "lucide:message-circle": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092a10 10 0 1 0-4.777-4.719"/>',
  "lucide:message-square": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"/>',
  "lucide:mail-open": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M21.2 8.4c.5.38.8.97.8 1.6v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V10a2 2 0 0 1 .8-1.6l8-6a2 2 0 0 1 2.4 0z"/><path d="m22 10l-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 10"/></g>',
  "lucide:folder-git-2": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M18 19a5 5 0 0 1-5-5v8"/><path d="M9 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v5"/><circle cx="13" cy="12" r="2"/><circle cx="20" cy="19" r="2"/></g>',
  "lucide:git-fork": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><circle cx="12" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><circle cx="18" cy="6" r="3"/><path d="M18 9v2c0 .6-.4 1-1 1H7c-.6 0-1-.4-1-1V9m6 3v3"/></g>',
  "lucide:git-merge-conflict": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M12 6h4a2 2 0 0 1 2 2v7M6 12v9M8.5 3.5l-5 5m5 0l-5-5"/><circle cx="18" cy="18" r="3"/></g>',
  "lucide:file-code": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"/><path d="M14 2v5a1 1 0 0 0 1 1h5m-10 4.5L8 15l2 2.5m4-5l2 2.5l-2 2.5"/></g>',
  "lucide:file-json": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4m-10 4a1 1 0 0 0-1 1v1a1 1 0 0 1-1 1a1 1 0 0 1 1 1v1a1 1 0 0 0 1 1m4 0a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1a1 1 0 0 1-1-1v-1a1 1 0 0 0-1-1"/></g>',
  "lucide:file-lock": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M4 9.8V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2h-3"/><path d="M14 2v5a1 1 0 0 0 1 1h5M9 17v-2a2 2 0 0 0-4 0v2"/><rect width="8" height="5" x="3" y="17" rx="1"/></g>',
  "lucide:folder-lock": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><rect width="8" height="5" x="14" y="17" rx="1"/><path d="M10 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v2.5"/><path d="M20 17v-2a2 2 0 1 0-4 0v2"/></g>',
  "lucide:braces": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2a2 2 0 0 1 2 2v5c0 1.1.9 2 2 2h1m8 0h1a2 2 0 0 0 2-2v-5c0-1.1.9-2 2-2a2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1"/>',
  "lucide:square-code": '<g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="m10 9l-3 3l3 3m4 0l3-3l-3-3"/><rect width="18" height="18" x="3" y="3" rx="2"/></g>',
  "lucide:code-xml": '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m18 16l4-4l-4-4M6 8l-4 4l4 4m8.5-12l-5 16"/>',
  "brand:openai": '<path fill="currentColor" d="M22.282 9.821a6 6 0 0 0-.516-4.91a6.05 6.05 0 0 0-6.51-2.9A6.065 6.065 0 0 0 4.981 4.18a6 6 0 0 0-3.998 2.9a6.05 6.05 0 0 0 .743 7.097a5.98 5.98 0 0 0 .51 4.911a6.05 6.05 0 0 0 6.515 2.9A6 6 0 0 0 13.26 24a6.06 6.06 0 0 0 5.772-4.206a6 6 0 0 0 3.997-2.9a6.06 6.06 0 0 0-.747-7.073M13.26 22.43a4.48 4.48 0 0 1-2.876-1.04l.141-.081l4.779-2.758a.8.8 0 0 0 .392-.681v-6.737l2.02 1.168a.07.07 0 0 1 .038.052v5.583a4.504 4.504 0 0 1-4.494 4.494M3.6 18.304a4.47 4.47 0 0 1-.535-3.014l.142.085l4.783 2.759a.77.77 0 0 0 .78 0l5.843-3.369v2.332a.08.08 0 0 1-.033.062L9.74 19.95a4.5 4.5 0 0 1-6.14-1.646M2.34 7.896a4.5 4.5 0 0 1 2.366-1.973V11.6a.77.77 0 0 0 .388.677l5.815 3.354l-2.02 1.168a.08.08 0 0 1-.071 0l-4.83-2.786A4.504 4.504 0 0 1 2.34 7.872zm16.597 3.855l-5.833-3.387L15.119 7.2a.08.08 0 0 1 .071 0l4.83 2.791a4.494 4.494 0 0 1-.676 8.105v-5.678a.79.79 0 0 0-.407-.667m2.01-3.023l-.141-.085l-4.774-2.782a.78.78 0 0 0-.785 0L9.409 9.23V6.897a.07.07 0 0 1 .028-.061l4.83-2.787a4.5 4.5 0 0 1 6.68 4.66zm-12.64 4.135l-2.02-1.164a.08.08 0 0 1-.038-.057V6.075a4.5 4.5 0 0 1 7.375-3.453l-.142.08L8.704 5.46a.8.8 0 0 0-.393.681zm1.097-2.365l2.602-1.5l2.607 1.5v2.999l-2.597 1.5l-2.607-1.5Z"/>',
  "brand:anthropic": '<path fill="currentColor" d="M17.304 3.541h-3.672l6.696 16.918H24Zm-10.608 0L0 20.459h3.744l1.37-3.553h7.005l1.369 3.553h3.744L10.536 3.541Zm-.371 10.223L8.616 7.82l2.291 5.945Z"/>',
  "brand:claude": '<path fill="currentColor" d="m4.714 15.956l4.718-2.648l.079-.23l-.08-.128h-.23l-.79-.048l-2.695-.073l-2.337-.097l-2.265-.122l-.57-.121l-.535-.704l.055-.353l.48-.321l.685.06l1.518.104l2.277.157l1.651.098l2.447.255h.389l.054-.158l-.133-.097l-.103-.098l-2.356-1.596l-2.55-1.688l-1.336-.972l-.722-.491L2 6.223l-.158-1.008l.656-.722l.88.06l.224.061l.893.686l1.906 1.476l2.49 1.833l.364.304l.146-.104l.018-.072l-.164-.274l-1.354-2.446l-1.445-2.49l-.644-1.032l-.17-.619a3 3 0 0 1-.103-.729L6.287.133L6.7 0l.995.134l.42.364l.619 1.415L9.735 4.14l1.555 3.03l.455.898l.243.832l.09.255h.159V9.01l.127-1.706l.237-2.095l.23-2.695l.08-.76l.376-.91l.747-.492l.583.28l.48.685l-.067.444l-.286 1.851l-.558 2.903l-.365 1.942h.213l.243-.242l.983-1.306l1.652-2.064l.728-.82l.85-.904l.547-.431h1.032l.759 1.129l-.34 1.166l-1.063 1.347l-.88 1.142l-1.263 1.7l-.79 1.36l.074.11l.188-.02l2.853-.606l1.542-.28l1.84-.315l.832.388l.09.395l-.327.807l-1.967.486l-2.307.462l-3.436.813l-.043.03l.049.061l1.548.146l.662.036h1.62l3.018.225l.79.522l.473.638l-.08.485l-1.213.62l-1.64-.389l-3.825-.91l-1.31-.329h-.183v.11l1.093 1.068l2.003 1.81l2.508 2.33l.127.578l-.321.455l-.34-.049l-2.204-1.657l-.85-.747l-1.925-1.62h-.127v.17l.443.649l2.343 3.521l.122 1.08l-.17.353l-.607.213l-.668-.122l-1.372-1.924l-1.415-2.168l-1.141-1.943l-.14.08l-.674 7.254l-.316.37l-.728.28l-.607-.461l-.322-.747l.322-1.476l.388-1.924l.316-1.53l.285-1.9l.17-.632l-.012-.042l-.14.018l-1.432 1.967l-2.18 2.945l-1.724 1.845l-.413.164l-.716-.37l.066-.662l.401-.589l2.386-3.036l1.439-1.882l.929-1.086l-.006-.158h-.055L4.138 18.56l-1.13.146l-.485-.456l.06-.746l.231-.243l1.907-1.312Z"/>',
  "brand:claudecode": '<path fill="currentColor" d="M21 10.5h3v3h-3v3h-1.5v3H18v-3h-1.5v3H15v-3H9v3H7.5v-3H6v3H4.5v-3H3v-3H0v-3h3v-6h18Zm-15 0h1.5v-3H6Zm10.5 0H18v-3h-1.5z"/>',
  "brand:googlegemini": '<path fill="currentColor" d="M11.04 19.32Q12 21.51 12 24q0-2.49.93-4.68q.96-2.19 2.58-3.81t3.81-2.55Q21.51 12 24 12q-2.49 0-4.68-.93a12.3 12.3 0 0 1-3.81-2.58a12.3 12.3 0 0 1-2.58-3.81Q12 2.49 12 0q0 2.49-.96 4.68q-.93 2.19-2.55 3.81a12.3 12.3 0 0 1-3.81 2.58Q2.49 12 0 12q2.49 0 4.68.96q2.19.93 3.81 2.55t2.55 3.81"/>',
  "brand:deepseek": '<path d="M23.748 4.482c-.254-.124-.364.113-.512.234-.051.039-.094.09-.137.136-.372.397-.806.657-1.373.626-.829-.046-1.537.214-2.163.848-.133-.782-.575-1.248-1.247-1.548-.352-.156-.708-.311-.955-.65-.172-.241-.219-.51-.305-.774-.055-.16-.11-.323-.293-.35-.2-.031-.278.136-.356.276-.313.572-.434 1.202-.422 1.84.027 1.436.633 2.58 1.838 3.393.137.093.172.187.129.323-.082.28-.18.552-.266.833-.055.179-.137.217-.329.14a5.526 5.526 0 01-1.736-1.18c-.857-.828-1.631-1.742-2.597-2.458a11.365 11.365 0 00-.689-.471c-.985-.957.13-1.743.388-1.836.27-.098.093-.432-.779-.428-.872.004-1.67.295-2.687.684a3.055 3.055 0 01-.465.137 9.597 9.597 0 00-2.883-.102c-1.885.21-3.39 1.102-4.497 2.623C.082 8.606-.231 10.684.152 12.85c.403 2.284 1.569 4.175 3.36 5.653 1.858 1.533 3.997 2.284 6.438 2.14 1.482-.085 3.133-.284 4.994-1.86.47.234.962.327 1.78.397.63.059 1.236-.03 1.705-.128.735-.156.684-.837.419-.961-2.155-1.004-1.682-.595-2.113-.926 1.096-1.296 2.746-2.642 3.392-7.003.05-.347.007-.565 0-.845-.004-.17.035-.237.23-.256a4.173 4.173 0 001.545-.475c1.396-.763 1.96-2.015 2.093-3.517.02-.23-.004-.467-.247-.588zM11.581 18c-2.089-1.642-3.102-2.183-3.52-2.16-.392.024-.321.471-.235.763.09.288.207.486.371.739.114.167.192.416-.113.603-.673.416-1.842-.14-1.897-.167-1.361-.802-2.5-1.86-3.301-3.307-.774-1.393-1.224-2.887-1.298-4.482-.02-.386.093-.522.477-.592a4.696 4.696 0 011.529-.039c2.132.312 3.946 1.265 5.468 2.774.868.86 1.525 1.887 2.202 2.891.72 1.066 1.494 2.082 2.48 2.914.348.292.625.514.891.677-.802.09-2.14.11-3.054-.614zm1-6.44a.306.306 0 01.415-.287.302.302 0 01.2.288.306.306 0 01-.31.307.303.303 0 01-.304-.308zm3.11 1.596c-.2.081-.399.151-.59.16a1.245 1.245 0 01-.798-.254c-.274-.23-.47-.358-.552-.758a1.73 1.73 0 01.016-.588c.07-.327-.008-.537-.239-.727-.187-.156-.426-.199-.688-.199a.559.559 0 01-.254-.078c-.11-.054-.2-.19-.114-.358.028-.054.16-.186.192-.21.356-.202.767-.136 1.146.016.352.144.618.408 1.001.782.391.451.462.576.685.914.176.265.336.537.445.848.067.195-.019.354-.25.452z"></path>',
  "brand:qwen": '<path d="M19.713 2.825h-5.907c0-.251-.066-.503-.196-.728L12.819.728A1.46 1.46 0 0 0 11.559 0h-1.58c-.52 0-1 .275-1.26.728l-2.42 4.19a1.45 1.45 0 0 0 0 1.453l.791 1.37c.26.448.74.727 1.26.727h11.36c.52 0 1-.275 1.26-.728l.79-1.37a1.45 1.45 0 0 0 0-1.451l-.79-1.37a1.46 1.46 0 0 0-1.26-.728zM.195 9.905l2.951 5.115a1.46 1.46 0 0 0-.531.531l-.791 1.37a1.45 1.45 0 0 0 0 1.452l.79 1.37c.26.448.74.727 1.26.727h4.84c.52 0 1-.275 1.26-.728l.79-1.37a1.45 1.45 0 0 0 0-1.451L5.086 7.083a1.46 1.46 0 0 0-1.26-.728h-1.58c-.52 0-1 .276-1.26.728l-.79 1.37a1.45 1.45 0 0 0 0 1.452m15.888 13.367 2.951-5.115c.217.125.469.196.728.196h1.582c.52 0 1-.275 1.26-.728l.79-1.37a1.45 1.45 0 0 0 0-1.451l-2.42-4.191a1.46 1.46 0 0 0-1.259-.728h-1.582c-.52 0-1 .276-1.259.728l-5.678 9.838a1.45 1.45 0 0 0 0 1.452l.79 1.37c.26.448.74.727 1.26.727h1.582c.52 0 1-.275 1.26-.728z"></path>',
  "brand:kimi": '<path d="M21.846 0a1.923 1.923 0 110 3.846H20.15a.226.226 0 01-.227-.226V1.923C19.923.861 20.784 0 21.846 0z"></path><path d="M11.065 11.199l7.257-7.2c.137-.136.06-.41-.116-.41H14.3a.164.164 0 00-.117.051l-7.82 7.756c-.122.12-.302.013-.302-.179V3.82c0-.127-.083-.23-.185-.23H3.186c-.103 0-.186.103-.186.23V19.77c0 .128.083.23.186.23h2.69c.103 0 .186-.102.186-.23v-3.25c0-.069.025-.135.069-.178l2.424-2.406a.158.158 0 01.205-.023l6.484 4.772a7.677 7.677 0 003.453 1.283c.108.012.2-.095.2-.23v-3.06c0-.117-.07-.212-.164-.227a5.028 5.028 0 01-2.027-.807l-5.613-4.064c-.117-.078-.132-.279-.028-.381z"></path>',
  "brand:moonshotai": '<path fill="currentColor" d="m1.053 16.91l9.538 2.55a21 20.981 0 0 0 .06 2.031l5.956 1.592a12 11.99 0 0 1-15.554-6.172m-1.02-5.79l11.352 3.035a21 20.981 0 0 0-.469 2.01l10.817 2.89a12 11.99 0 0 1-1.845 2.004L.658 15.918a12 11.99 0 0 1-.625-4.796m1.593-5.146L13.573 9.17a21 20.981 0 0 0-1.01 1.874l11.297 3.02a21 20.981 0 0 1-.67 2.362l-11.55-3.087L.125 10.26a12 11.99 0 0 1 1.499-4.285ZM6.067 1.58l11.285 3.016a21 20.981 0 0 0-1.688 1.719l7.824 2.091a21 20.981 0 0 1 .513 2.664L2.107 5.218a12 11.99 0 0 1 3.96-3.638M21.68 4.866L7.222 1.003A12 11.99 0 0 1 21.68 4.866"/>',
  "brand:minimax": '<path d="M16.278 2c1.156 0 2.093.927 2.093 2.07v12.501a.74.74 0 00.744.709.74.74 0 00.743-.709V9.099a2.06 2.06 0 012.071-2.049A2.06 2.06 0 0124 9.1v6.561a.649.649 0 01-.652.645.649.649 0 01-.653-.645V9.1a.762.762 0 00-.766-.758.762.762 0 00-.766.758v7.472a2.037 2.037 0 01-2.048 2.026 2.037 2.037 0 01-2.048-2.026v-12.5a.785.785 0 00-.788-.753.785.785 0 00-.789.752l-.001 15.904A2.037 2.037 0 0113.441 22a2.037 2.037 0 01-2.048-2.026V18.04c0-.356.292-.645.652-.645.36 0 .652.289.652.645v1.934c0 .263.142.506.372.638.23.131.514.131.744 0a.734.734 0 00.372-.638V4.07c0-1.143.937-2.07 2.093-2.07zm-5.674 0c1.156 0 2.093.927 2.093 2.07v11.523a.648.648 0 01-.652.645.648.648 0 01-.652-.645V4.07a.785.785 0 00-.789-.78.785.785 0 00-.789.78v14.013a2.06 2.06 0 01-2.07 2.048 2.06 2.06 0 01-2.071-2.048V9.1a.762.762 0 00-.766-.758.762.762 0 00-.766.758v3.8a2.06 2.06 0 01-2.071 2.049A2.06 2.06 0 010 12.9v-1.378c0-.357.292-.646.652-.646.36 0 .653.29.653.646V12.9c0 .418.343.757.766.757s.766-.339.766-.757V9.099a2.06 2.06 0 012.07-2.048 2.06 2.06 0 012.071 2.048v8.984c0 .419.343.758.767.758.423 0 .766-.339.766-.758V4.07c0-1.143.937-2.07 2.093-2.07z"></path>',
  "brand:modelscope": '<path d="M2.667 5.3H8v2.667H5.333v2.666H2.667V8.467H.5v2.166h2.167V13.3H0V7.967h2.667V5.3zM2.667 13.3h2.666v2.667H8v2.666H2.667V13.3zM8 10.633h2.667V13.3H8v-2.667zM13.333 13.3v2.667h-2.666V13.3h2.666zM13.333 13.3v-2.667H16V13.3h-2.667z"></path><path clip-rule="evenodd" d="M21.333 13.3v-2.667h-2.666V7.967H16V5.3h5.333v2.667H24V13.3h-2.667zm0-2.667H23.5V8.467h-2.167v2.166z"></path><path d="M21.333 13.3v5.333H16v-2.666h2.667V13.3h2.666z"></path>',
  "brand:huggingface": '<path fill="currentColor" d="M12.025 1.13c-5.77 0-10.449 4.647-10.449 10.378c0 1.112.178 2.181.503 3.185c.064-.222.203-.444.416-.577a.96.96 0 0 1 .524-.15c.293 0 .584.124.84.284c.278.173.48.408.71.694c.226.282.458.611.684.951v-.014c.017-.324.106-.622.264-.874s.403-.487.762-.543c.3-.047.596.06.787.203s.31.313.4.467c.15.257.212.468.233.542c.01.026.653 1.552 1.657 2.54c.616.605 1.01 1.223 1.082 1.912c.055.537-.096 1.059-.38 1.572c.637.121 1.294.187 1.967.187c.657 0 1.298-.063 1.921-.178c-.287-.517-.44-1.041-.384-1.581c.07-.69.465-1.307 1.081-1.913c1.004-.987 1.647-2.513 1.657-2.539c.021-.074.083-.285.233-.542c.09-.154.208-.323.4-.467a1.08 1.08 0 0 1 .787-.203c.359.056.604.29.762.543s.247.55.265.874v.015c.225-.34.457-.67.683-.952c.23-.286.432-.52.71-.694c.257-.16.547-.284.84-.285a.97.97 0 0 1 .524.151c.228.143.373.388.43.625l.006.04a10.3 10.3 0 0 0 .534-3.273c0-5.731-4.678-10.378-10.449-10.378M8.327 6.583a1.5 1.5 0 0 1 .713.174a1.487 1.487 0 0 1 .617 2.013c-.183.343-.762-.214-1.102-.094c-.38.134-.532.914-.917.71a1.487 1.487 0 0 1 .69-2.803m7.486 0a1.487 1.487 0 0 1 .689 2.803c-.385.204-.536-.576-.916-.71c-.34-.12-.92.437-1.103.094a1.487 1.487 0 0 1 .617-2.013a1.5 1.5 0 0 1 .713-.174m-10.68 1.55a.96.96 0 1 1 0 1.921a.96.96 0 0 1 0-1.92m13.838 0a.96.96 0 1 1 0 1.92a.96.96 0 0 1 0-1.92M8.489 11.458c.588.01 1.965 1.157 3.572 1.164c1.607-.007 2.984-1.155 3.572-1.164c.196-.003.305.12.305.454c0 .886-.424 2.328-1.563 3.202c-.22-.756-1.396-1.366-1.63-1.32q-.011.001-.02.006l-.044.026l-.01.008l-.03.024q-.018.017-.035.036l-.032.04a1 1 0 0 0-.058.09l-.014.025q-.049.088-.11.19a1 1 0 0 1-.083.116a1.2 1.2 0 0 1-.173.18q-.035.029-.075.058a1.3 1.3 0 0 1-.251-.243a1 1 0 0 1-.076-.107c-.124-.193-.177-.363-.337-.444c-.034-.016-.104-.008-.2.022q-.094.03-.216.087q-.06.028-.125.063l-.13.074q-.067.04-.136.086a3 3 0 0 0-.135.096a3 3 0 0 0-.26.219a2 2 0 0 0-.12.121a2 2 0 0 0-.106.128l-.002.002a2 2 0 0 0-.09.132l-.001.001a1.2 1.2 0 0 0-.105.212q-.013.036-.024.073c-1.139-.875-1.563-2.317-1.563-3.203c0-.334.109-.457.305-.454m.836 10.354c.824-1.19.766-2.082-.365-3.194c-1.13-1.112-1.789-2.738-1.789-2.738s-.246-.945-.806-.858s-.97 1.499.202 2.362c1.173.864-.233 1.45-.685.64c-.45-.812-1.683-2.896-2.322-3.295s-1.089-.175-.938.647s2.822 2.813 2.562 3.244s-1.176-.506-1.176-.506s-2.866-2.567-3.49-1.898s.473 1.23 2.037 2.16c1.564.932 1.686 1.178 1.464 1.53s-3.675-2.511-4-1.297c-.323 1.214 3.524 1.567 3.287 2.405c-.238.839-2.71-1.587-3.216-.642c-.506.946 3.49 2.056 3.522 2.064c1.29.33 4.568 1.028 5.713-.624m5.349 0c-.824-1.19-.766-2.082.365-3.194c1.13-1.112 1.789-2.738 1.789-2.738s.246-.945.806-.858s.97 1.499-.202 2.362c-1.173.864.233 1.45.685.64c.451-.812 1.683-2.896 2.322-3.295s1.089-.175.938.647s-2.822 2.813-2.562 3.244s1.176-.506 1.176-.506s2.866-2.567 3.49-1.898s-.473 1.23-2.037 2.16c-1.564.932-1.686 1.178-1.464 1.53s3.675-2.511 4-1.297c.323 1.214-3.524 1.567-3.287 2.405c.238.839 2.71-1.587 3.216-.642c.506.946-3.49 2.056-3.522 2.064c-1.29.33-4.568 1.028-5.713-.624"/>',
  "brand:langchain": '<path fill="currentColor" d="M13.796 0a6.93 6.93 0 0 0-4.91 2.019L5.451 5.455l3.273 3.27l3.432-3.432a2.284 2.284 0 0 1 3.277 0a2.28 2.28 0 0 1 0 3.275L12 12.001l3.273 3.273l3.433-3.435c2.692-2.692 2.692-7.127 0-9.82A6.92 6.92 0 0 0 13.796 0m-5.07 8.728l-3.433 3.434c-2.692 2.693-2.692 7.126 0 9.819A6.92 6.92 0 0 0 10.203 24a6.93 6.93 0 0 0 4.911-2.02l3.432-3.432l-3.271-3.272l-3.433 3.433a2.284 2.284 0 0 1-3.277 0a2.28 2.28 0 0 1 0-3.276L12 12z"/>',
  "brand:mistralai": '<path fill="currentColor" d="M17.143 3.429v3.428h-3.429v3.429h-3.428V6.857H6.857V3.43H3.43v13.714H0v3.428h10.286v-3.428H6.857v-3.429h3.429v3.429h3.429v-3.429h3.428v3.429h-3.428v3.428H24v-3.428h-3.43V3.429z"/>',
  "brand:perplexity": '<path fill="currentColor" d="M22.398 7.09h-2.31V.068l-7.51 6.354V.158h-1.156v6.196L4.49 0v7.09H1.602v10.397H4.49V24l6.933-6.36v6.201h1.155v-6.047l6.932 6.181v-6.488h2.888zm-3.466-4.531v4.53h-5.355zm-13.286.067l4.869 4.464h-4.87zM2.758 16.332V8.245h7.847L4.49 14.36v1.972zm2.888 5.04v-6.534l5.776-5.776v7.011zm12.708.025l-5.776-5.15V9.061l5.776 5.776zm2.889-5.065H19.51V14.36l-6.115-6.115h7.848z"/>',
  "brand:githubcopilot": '<path fill="currentColor" d="M23.922 16.997C23.061 18.492 18.063 22.02 12 22.02S.939 18.492.078 16.997A.6.6 0 0 1 0 16.741v-2.869a1 1 0 0 1 .053-.22c.372-.935 1.347-2.292 2.605-2.656c.167-.429.414-1.055.644-1.517a10 10 0 0 1-.052-1.086c0-1.331.282-2.499 1.132-3.368c.397-.406.89-.717 1.474-.952C7.255 2.937 9.248 1.98 11.978 1.98s4.767.957 6.166 2.093c.584.235 1.077.546 1.474.952c.85.869 1.132 2.037 1.132 3.368c0 .368-.014.733-.052 1.086c.23.462.477 1.088.644 1.517c1.258.364 2.233 1.721 2.605 2.656a.8.8 0 0 1 .053.22v2.869a.6.6 0 0 1-.078.256m-11.75-5.992h-.344a4 4 0 0 1-.355.508c-.77.947-1.918 1.492-3.508 1.492c-1.725 0-2.989-.359-3.782-1.259a2 2 0 0 1-.085-.104L4 11.746v6.585c1.435.779 4.514 2.179 8 2.179s6.565-1.4 8-2.179v-6.585l-.098-.104s-.033.045-.085.104c-.793.9-2.057 1.259-3.782 1.259c-1.59 0-2.738-.545-3.508-1.492a4 4 0 0 1-.355-.508m2.328 3.25c.549 0 1 .451 1 1v2c0 .549-.451 1-1 1s-1-.451-1-1v-2c0-.549.451-1 1-1m-5 0c.549 0 1 .451 1 1v2c0 .549-.451 1-1 1s-1-.451-1-1v-2c0-.549.451-1 1-1m3.313-6.185c.136 1.057.403 1.913.878 2.497c.442.544 1.134.938 2.344.938c1.573 0 2.292-.337 2.657-.751c.384-.435.558-1.15.558-2.361c0-1.14-.243-1.847-.705-2.319c-.477-.488-1.319-.862-2.824-1.025c-1.487-.161-2.192.138-2.533.529c-.269.307-.437.808-.438 1.578v.021q0 .397.063.893m-1.626 0q.063-.496.063-.894v-.02c-.001-.77-.169-1.271-.438-1.578c-.341-.391-1.046-.69-2.533-.529c-1.505.163-2.347.537-2.824 1.025c-.462.472-.705 1.179-.705 2.319c0 1.211.175 1.926.558 2.361c.365.414 1.084.751 2.657.751c1.21 0 1.902-.394 2.344-.938c.475-.584.742-1.44.878-2.497"/>',
  "brand:cursor": '<path fill="currentColor" d="M11.503.131L1.891 5.678a.84.84 0 0 0-.42.726v11.188c0 .3.162.575.42.724l9.609 5.55a1 1 0 0 0 .998 0l9.61-5.55a.84.84 0 0 0 .42-.724V6.404a.84.84 0 0 0-.42-.726L12.497.131a1.01 1.01 0 0 0-.996 0M2.657 6.338h18.55c.263 0 .43.287.297.515L12.23 22.918c-.062.107-.229.064-.229-.06V12.335a.59.59 0 0 0-.295-.51l-9.11-5.257c-.109-.063-.064-.23.061-.23"/>',
  "brand:windsurf": '<path fill="currentColor" d="M23.55 5.067a2.177 2.177 0 0 0-2.18 2.177v4.867a1.77 1.77 0 0 1-1.76 1.76a1.82 1.82 0 0 1-1.472-.766l-4.971-7.1a2.2 2.2 0 0 0-1.81-.942c-1.134 0-2.154.964-2.154 2.153v4.896c0 .972-.797 1.76-1.76 1.76c-.57 0-1.136-.287-1.472-.766L.408 5.16A.224.224 0 0 0 0 5.288v4.245c0 .215.066.423.188.6l5.475 7.818c.324.462.8.805 1.351.93a2.164 2.164 0 0 0 2.645-2.098V11.89c0-.972.787-1.76 1.76-1.76h.002a1.8 1.8 0 0 1 1.472.766l4.972 7.1a2.172 2.172 0 0 0 3.96-1.212v-4.895a1.76 1.76 0 0 1 1.76-1.76h.195a.22.22 0 0 0 .22-.22V5.287a.22.22 0 0 0-.22-.22Z"/>',
  "brand:coze": '<path fill="currentColor" d="M9.366 12.096a.61.61 0 0 0-.608.608v1.218a.609.609 0 1 0 1.217 0v-1.218a.61.61 0 0 0-.609-.608m.8 3.453a.605.605 0 0 1 0-.86a.605.605 0 0 1 .859 0a1.52 1.52 0 0 0 2.149 0a.605.605 0 0 1 .859 0a.605.605 0 0 1 0 .86a2.73 2.73 0 0 1-3.867 0m4.062-2.24a.61.61 0 1 1 .609.609a.606.606 0 0 1-.61-.609zM3.023 0A3.024 3.024 0 0 0 0 3.023v17.954A3.024 3.024 0 0 0 3.023 24h17.954A3.024 3.024 0 0 0 24 20.977V3.023A3.024 3.024 0 0 0 20.977 0ZM12.1 3.78h.004a6.287 6.287 0 0 1 6.283 6.286v2.635h1.508c1.73 0 2.12 2.426.476 2.97l-1.984.663v1.137a1.513 1.513 0 0 1-2.19 1.353l-1.101-.549c-.052-.024-.115 0-.131.055c-.892 2.785-4.835 2.785-5.727 0a.095.095 0 0 0-.13-.055l-1.102.55a1.513 1.513 0 0 1-2.19-1.354v-1.139l-1.984-.66c-1.647-.541-1.254-2.97.477-2.97h1.507v-2.636A6.285 6.285 0 0 1 12.1 3.78"/>',
  "brand:dify": '<path fill="currentColor" d="m22.417 9.334l-1.333 4.333l-1.334-4.333h-1.583L20.1 14.94c.2.583-.14 1.06-.756 1.06h-.678v1.334h.996c.869 0 1.65-.55 1.945-1.367L24 9.334ZM2.833 6.667H0v8.666h2.833c3.5 0 4.5-2 4.5-4.333s-1-4.334-4.5-4.334zM2.866 14H1.6V8h1.266c2.013 0 2.867.988 2.867 3s-.854 3-2.867 3m11-5.267v.6h-1.532v1.334h1.533V14h-2.534V9.334H8v1.334h1.867V14h-2.2v1.334h10V14h-2.332v-3.333h2.333V9.334h-2.333V8h2.333V6.667h-1.733a2.07 2.07 0 0 0-2.067 2.067Zm-3.266-.2c.681 0 .933-.417.933-.933c0-.515-.252-.933-.933-.933c-.68 0-.934.418-.934.933s.253.934.934.934"/>',
  "brand:n8n": '<path fill="currentColor" d="M21.474 5.684a2.53 2.53 0 0 0-2.447 1.895H16.13a2.526 2.526 0 0 0-2.492 2.11l-.103.624a1.26 1.26 0 0 1-1.246 1.055h-1.001a2.527 2.527 0 0 0-4.893 0H4.973a2.527 2.527 0 1 0 0 1.264h1.422a2.527 2.527 0 0 0 4.894 0h1a1.26 1.26 0 0 1 1.247 1.055l.103.623a2.526 2.526 0 0 0 2.492 2.111h.37a2.527 2.527 0 1 0 0-1.263h-.37a1.26 1.26 0 0 1-1.246-1.056l-.103-.623A2.52 2.52 0 0 0 13.96 12a2.52 2.52 0 0 0 .82-1.48l.104-.622a1.26 1.26 0 0 1 1.246-1.056h2.896a2.527 2.527 0 1 0 2.447-3.158m0 1.263a1.263 1.263 0 0 1 1.263 1.263a1.263 1.263 0 0 1-1.263 1.264A1.263 1.263 0 0 1 20.21 8.21a1.263 1.263 0 0 1 1.264-1.263m-18.948 3.79A1.263 1.263 0 0 1 3.79 12a1.263 1.263 0 0 1-1.264 1.263A1.263 1.263 0 0 1 1.263 12a1.263 1.263 0 0 1 1.263-1.263m6.316 0A1.263 1.263 0 0 1 10.105 12a1.263 1.263 0 0 1-1.263 1.263A1.263 1.263 0 0 1 7.58 12a1.263 1.263 0 0 1 1.263-1.263m10.106 3.79a1.263 1.263 0 0 1 1.263 1.263a1.263 1.263 0 0 1-1.263 1.263a1.263 1.263 0 0 1-1.264-1.263a1.263 1.263 0 0 1 1.263-1.264"/>',
  "brand:openrouter": '<path fill="currentColor" d="M16.778 1.844v1.919q-.569-.026-1.138-.032q-.708-.008-1.415.037c-1.93.126-4.023.728-6.149 2.237c-2.911 2.066-2.731 1.95-4.14 2.75c-.396.223-1.342.574-2.185.798c-.841.225-1.753.333-1.751.333v4.229s.768.108 1.61.333c.842.224 1.789.575 2.185.799c1.41.798 1.228.683 4.14 2.75c2.126 1.509 4.22 2.11 6.148 2.236c.88.058 1.716.041 2.555.005v1.918l7.222-4.168l-7.222-4.17v2.176c-.86.038-1.611.065-2.278.021c-1.364-.09-2.417-.357-3.979-1.465c-2.244-1.593-2.866-2.027-3.68-2.508c.889-.518 1.449-.906 3.822-2.59c1.56-1.109 2.614-1.377 3.978-1.466c.667-.044 1.418-.017 2.278.02v2.176L24 6.014Z"/>',
  "brand:replicate": '<path fill="currentColor" d="M24 10.262v2.712h-9.518V24h-3.034V10.262zm0-5.131v2.717H8.755V24H5.722V5.131zM24 0v2.717H3.034V24H0V0z"/>',
  "brand:suno": '<path fill="currentColor" d="M16.5 0C20.642 0 24 5.373 24 12h-9c0 6.627-3.358 12-7.5 12S0 18.627 0 12h9c0-6.627 3.358-12 7.5-12"/>',
  "brand:elevenlabs": '<path fill="currentColor" d="M4.604 0v24h4.931V0zm9.86 0v24h4.933V0z"/>',
  "brand:ollama": '<path fill="currentColor" d="M16.361 10.26a.9.9 0 0 0-.558.47l-.072.148l.001.207c0 .193.004.217.059.353c.076.193.152.312.291.448c.24.238.51.3.872.205a.86.86 0 0 0 .517-.436a.75.75 0 0 0 .08-.498c-.064-.453-.33-.782-.724-.897a1.1 1.1 0 0 0-.466 0m-9.203.005c-.305.096-.533.32-.65.639a1.2 1.2 0 0 0-.06.52c.057.309.31.59.598.667c.362.095.632.033.872-.205c.14-.136.215-.255.291-.448c.055-.136.059-.16.059-.353l.001-.207l-.072-.148a.9.9 0 0 0-.565-.472a1 1 0 0 0-.474.007m4.184 2c-.131.071-.223.25-.195.383c.031.143.157.288.353.407c.105.063.112.072.117.136c.004.038-.01.146-.029.243c-.02.094-.036.194-.036.222c.002.074.07.195.143.253c.064.052.076.054.255.059c.164.005.198.001.264-.03c.169-.082.212-.234.15-.525c-.052-.243-.042-.28.087-.355c.137-.08.281-.219.324-.314a.365.365 0 0 0-.175-.48a.4.4 0 0 0-.181-.033c-.126 0-.207.03-.355.124l-.085.053l-.053-.032c-.219-.13-.259-.145-.391-.143a.4.4 0 0 0-.193.032m.39-2.195c-.373.036-.475.05-.654.086a4.5 4.5 0 0 0-.951.328c-.94.46-1.589 1.226-1.787 2.114c-.04.176-.045.234-.045.53c0 .294.005.357.043.524c.264 1.16 1.332 2.017 2.714 2.173c.3.033 1.596.033 1.896 0c1.11-.125 2.064-.727 2.493-1.571c.114-.226.169-.372.22-.602c.039-.167.044-.23.044-.523c0-.297-.005-.355-.045-.531c-.288-1.29-1.539-2.304-3.072-2.497a7 7 0 0 0-.855-.031zm.645.937a3.3 3.3 0 0 1 1.44.514c.223.148.537.458.671.662c.166.251.26.508.303.82c.02.143.01.251-.043.482c-.08.345-.332.705-.672.957a3 3 0 0 1-.689.348c-.382.122-.632.144-1.525.138c-.582-.006-.686-.01-.853-.042q-.856-.16-1.35-.68c-.264-.28-.385-.535-.45-.946c-.03-.192.025-.509.137-.776c.136-.326.488-.73.836-.963c.403-.269.934-.46 1.422-.512c.187-.02.586-.02.773-.002m-5.503-11a1.65 1.65 0 0 0-.683.298C5.617.74 5.173 1.666 4.985 2.819c-.07.436-.119 1.04-.119 1.503c0 .544.064 1.24.155 1.721c.02.107.031.202.023.208l-.187.152a5.3 5.3 0 0 0-.949 1.02a5.5 5.5 0 0 0-.94 2.339a6.6 6.6 0 0 0-.023 1.357c.091.78.325 1.438.727 2.04l.13.195l-.037.064c-.269.452-.498 1.105-.605 1.732c-.084.496-.095.629-.095 1.294c0 .67.009.803.088 1.266c.095.555.288 1.143.503 1.534c.071.128.243.393.264.407c.007.003-.014.067-.046.141a7.4 7.4 0 0 0-.548 1.873a5 5 0 0 0-.071.991c0 .56.031.832.148 1.279L3.42 24h1.478l-.05-.091c-.297-.552-.325-1.575-.068-2.597c.117-.472.25-.819.498-1.296l.148-.29v-.177c0-.165-.003-.184-.057-.293a.9.9 0 0 0-.194-.25a1.7 1.7 0 0 1-.385-.543c-.424-.92-.506-2.286-.208-3.451c.124-.486.329-.918.544-1.154a.8.8 0 0 0 .223-.531c0-.195-.07-.355-.224-.522a3.14 3.14 0 0 1-.817-1.729c-.14-.96.114-2.005.69-2.834c.563-.814 1.353-1.336 2.237-1.475c.199-.033.57-.028.776.01c.226.04.367.028.512-.041c.179-.085.268-.19.374-.431c.093-.215.165-.333.36-.576c.234-.29.46-.489.822-.729c.413-.27.884-.467 1.352-.561c.17-.035.25-.04.569-.04s.398.005.569.04a4.07 4.07 0 0 1 1.914.997c.117.109.398.457.488.602c.034.057.095.177.132.267c.105.241.195.346.374.43c.14.068.286.082.503.045c.343-.058.607-.053.943.016c1.144.23 2.14 1.173 2.581 2.437c.385 1.108.276 2.267-.296 3.153c-.097.15-.193.27-.333.419c-.301.322-.301.722-.001 1.053c.493.539.801 1.866.708 3.036c-.062.772-.26 1.463-.533 1.854a2 2 0 0 1-.224.258a.9.9 0 0 0-.194.25c-.054.109-.057.128-.057.293v.178l.148.29c.248.476.38.823.498 1.295c.253 1.008.231 2.01-.059 2.581a1 1 0 0 0-.044.098c0 .006.329.009.732.009h.73l.02-.074l.036-.134c.019-.076.057-.3.088-.516a9 9 0 0 0 0-1.258c-.11-.875-.295-1.57-.597-2.226c-.032-.074-.053-.138-.046-.141a1.4 1.4 0 0 0 .108-.152c.376-.569.607-1.284.724-2.228c.031-.26.031-1.378 0-1.628c-.083-.645-.182-1.082-.348-1.525a6 6 0 0 0-.329-.7l-.038-.064l.131-.194c.402-.604.636-1.262.727-2.04a6.6 6.6 0 0 0-.024-1.358a5.5 5.5 0 0 0-.939-2.339a5.3 5.3 0 0 0-.95-1.02l-.186-.152a.7.7 0 0 1 .023-.208c.208-1.087.201-2.443-.017-3.503c-.19-.924-.535-1.658-.98-2.082c-.354-.338-.716-.482-1.15-.455c-.996.059-1.8 1.205-2.116 3.01a7 7 0 0 0-.097.726c0 .036-.007.066-.015.066a1 1 0 0 1-.149-.078A4.86 4.86 0 0 0 12 3.03c-.832 0-1.687.243-2.456.698a1 1 0 0 1-.148.078c-.008 0-.015-.03-.015-.066a7 7 0 0 0-.097-.725C8.997 1.392 8.337.319 7.46.048a2 2 0 0 0-.585-.041Zm.293 1.402c.248.197.523.759.682 1.388c.03.113.06.244.069.292c.007.047.026.152.041.233c.067.365.098.76.102 1.24l.002.475l-.12.175l-.118.178h-.278c-.324 0-.646.041-.954.124l-.238.06c-.033.007-.038-.003-.057-.144a8.4 8.4 0 0 1 .016-2.323c.124-.788.413-1.501.696-1.711c.067-.05.079-.049.157.013m9.825-.012c.17.126.358.46.498.888c.28.854.36 2.028.212 3.145c-.019.14-.024.151-.057.144l-.238-.06a3.7 3.7 0 0 0-.954-.124h-.278l-.119-.178l-.119-.175l.002-.474c.004-.669.066-1.19.214-1.772c.157-.623.434-1.185.68-1.382c.078-.062.09-.063.159-.012"/>',
  "brand:wechat": '<path fill="currentColor" d="M8.691 2.188C3.891 2.188 0 5.476 0 9.53c0 2.212 1.17 4.203 3.002 5.55a.59.59 0 0 1 .213.665l-.39 1.48c-.019.07-.048.141-.048.213c0 .163.13.295.29.295a.33.33 0 0 0 .167-.054l1.903-1.114a.86.86 0 0 1 .717-.098a10.2 10.2 0 0 0 2.837.403c.276 0 .543-.027.811-.05c-.857-2.578.157-4.972 1.932-6.446c1.703-1.415 3.882-1.98 5.853-1.838c-.576-3.583-4.196-6.348-8.596-6.348M5.785 5.991c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 0 1-1.162 1.178A1.17 1.17 0 0 1 4.623 7.17c0-.651.52-1.18 1.162-1.18zm5.813 0c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 0 1-1.162 1.178a1.17 1.17 0 0 1-1.162-1.178c0-.651.52-1.18 1.162-1.18m5.34 2.867c-1.797-.052-3.746.512-5.28 1.786c-1.72 1.428-2.687 3.72-1.78 6.22c.942 2.453 3.666 4.229 6.884 4.229c.826 0 1.622-.12 2.361-.336a.72.72 0 0 1 .598.082l1.584.926a.3.3 0 0 0 .14.047c.134 0 .24-.111.24-.247c0-.06-.023-.12-.038-.177l-.327-1.233a.6.6 0 0 1-.023-.156a.49.49 0 0 1 .201-.398C23.024 18.48 24 16.82 24 14.98c0-3.21-2.931-5.837-6.656-6.088V8.89c-.135-.01-.27-.027-.407-.03zm-2.53 3.274c.535 0 .969.44.969.982a.976.976 0 0 1-.969.983a.976.976 0 0 1-.969-.983c0-.542.434-.982.97-.982zm4.844 0c.535 0 .969.44.969.982a.976.976 0 0 1-.969.983a.976.976 0 0 1-.969-.983c0-.542.434-.982.969-.982"/>',
  "brand:alipay": '<path fill="currentColor" d="M19.695 15.07c3.426 1.158 4.203 1.22 4.203 1.22V3.846c0-2.124-1.705-3.845-3.81-3.845H3.914C1.808.001.102 1.722.102 3.846v16.31c0 2.123 1.706 3.845 3.813 3.845h16.173c2.105 0 3.81-1.722 3.81-3.845v-.157s-6.19-2.602-9.315-4.119c-2.096 2.602-4.8 4.181-7.607 4.181c-4.75 0-6.361-4.19-4.112-6.949c.49-.602 1.324-1.175 2.617-1.497c2.025-.502 5.247.313 8.266 1.317a16.8 16.8 0 0 0 1.341-3.302H5.781v-.952h4.799V6.975H4.77v-.953h5.81V3.591s0-.409.411-.409h2.347v2.84h5.744v.951h-5.744v1.704h4.69a19.5 19.5 0 0 1-1.986 5.06c1.424.52 2.702 1.011 3.654 1.333m-13.81-2.032c-.596.06-1.71.325-2.321.869c-1.83 1.608-.735 4.55 2.968 4.55c2.151 0 4.301-1.388 5.99-3.61c-2.403-1.182-4.438-2.028-6.637-1.809"/>',
  "brand:bilibili": '<path fill="currentColor" d="M17.813 4.653h.854q2.266.08 3.773 1.574Q23.946 7.72 24 9.987v7.36q-.054 2.266-1.56 3.773c-1.506 1.507-2.262 1.524-3.773 1.56H5.333q-2.266-.054-3.773-1.56C.053 19.614.036 18.858 0 17.347v-7.36q.054-2.267 1.56-3.76t3.773-1.574h.774l-1.174-1.12a1.23 1.23 0 0 1-.373-.906q0-.534.373-.907l.027-.027q.4-.373.92-.373t.92.373L9.653 4.44q.107.106.187.213h4.267a.8.8 0 0 1 .16-.213l2.853-2.747q.4-.373.92-.373c.347 0 .662.151.929.4s.391.551.391.907q0 .532-.373.906zM5.333 7.24q-1.12.027-1.88.773q-.76.748-.786 1.894v7.52q.026 1.146.786 1.893t1.88.773h13.334q1.12-.026 1.88-.773t.786-1.893v-7.52q-.026-1.147-.786-1.894t-1.88-.773zM8 11.107q.56 0 .933.373q.375.374.4.96v1.173q-.025.586-.4.96q-.373.375-.933.374c-.56-.001-.684-.125-.933-.374q-.375-.373-.4-.96V12.44q0-.56.386-.947q.387-.386.947-.386m8 0q.56 0 .933.373q.375.374.4.96v1.173q-.025.586-.4.96q-.373.375-.933.374c-.56-.001-.684-.125-.933-.374q-.375-.373-.4-.96V12.44q.025-.586.4-.96q.373-.373.933-.373"/>',
  "brand:zhihu": '<path fill="currentColor" d="M5.721 0C2.251 0 0 2.25 0 5.719V18.28C0 21.751 2.252 24 5.721 24h12.56C21.751 24 24 21.75 24 18.281V5.72C24 2.249 21.75 0 18.281 0zm1.964 4.078q-.408 1.096-.68 2.11h4.587c.545-.006.445 1.168.445 1.171H9.384a58 58 0 0 1-.112 3.797h2.712c.388.023.393 1.251.393 1.266H9.183a9.2 9.2 0 0 1-.408 2.102l.757-.604c.452.456 1.512 1.712 1.906 2.177c.473.681.063 2.081.063 2.081l-2.794-3.382c-.653 2.518-1.845 3.607-1.845 3.607c-.523.468-1.58.82-2.64.516c2.218-1.73 3.44-3.917 3.667-6.497H4.491c0-.015.197-1.243.806-1.266h2.71c.024-.32.086-3.254.086-3.797H6.598c-.136.406-.158.447-.268.753c-.594 1.095-1.603 1.122-1.907 1.155c.906-1.821 1.416-3.6 1.591-4.064c.425-1.124 1.671-1.125 1.671-1.125M13.078 6h6.377v11.33h-2.573l-2.184 1.373l-.401-1.373h-1.219zm1.313 1.219v8.86h.623l.263.937l1.455-.938h1.456v-8.86z"/>',
  "brand:sinaweibo": '<path fill="currentColor" d="M10.098 20.323c-3.977.391-7.414-1.406-7.672-4.02c-.259-2.609 2.759-5.047 6.74-5.441c3.979-.394 7.413 1.404 7.671 4.018c.259 2.6-2.759 5.049-6.737 5.439zM9.05 17.219c-.384.616-1.208.884-1.829.602c-.612-.279-.793-.991-.406-1.593c.379-.595 1.176-.861 1.793-.601c.622.263.82.972.442 1.592m1.27-1.627c-.141.237-.449.353-.689.253c-.236-.09-.313-.361-.177-.586c.138-.227.436-.346.672-.24c.239.09.315.36.18.601zm.176-2.719c-1.893-.493-4.033.45-4.857 2.118c-.836 1.704-.026 3.591 1.886 4.21c1.983.64 4.318-.341 5.132-2.179c.8-1.793-.201-3.642-2.161-4.149m7.563-1.224c-.346-.105-.57-.18-.405-.615c.375-.977.42-1.804 0-2.404c-.781-1.112-2.915-1.053-5.364-.03c0 0-.766.331-.571-.271c.376-1.217.315-2.224-.27-2.809c-1.338-1.337-4.869.045-7.888 3.08C1.309 10.87 0 13.273 0 15.348c0 3.981 5.099 6.395 10.086 6.395c6.536 0 10.888-3.801 10.888-6.82c0-1.822-1.547-2.854-2.915-3.284zm1.908-5.092a3.1 3.1 0 0 0-2.96-.962a.786.786 0 0 0-.616.932a.79.79 0 0 0 .932.602a1.51 1.51 0 0 1 1.442.465c.376.421.466.977.316 1.473a.786.786 0 0 0 .51.992a.813.813 0 0 0 .992-.512a3.11 3.11 0 0 0-.646-3.035zm2.418-2.195c-1.576-1.757-3.905-2.419-6.054-1.968a.91.91 0 0 0-.706 1.081a.91.91 0 0 0 1.082.707a4.5 4.5 0 0 1 4.296 1.383a4.53 4.53 0 0 1 .947 4.416a.91.91 0 0 0 .586 1.157c.479.165.991-.104 1.157-.586a6.39 6.39 0 0 0-1.338-6.235z"/>',
  "brand:tencentqq": '<path fill="currentColor" d="M21.395 15.035a40 40 0 0 0-.803-2.264l-1.079-2.695c.001-.032.014-.562.014-.836C19.526 4.632 17.351 0 12 0S4.474 4.632 4.474 9.241c0 .274.013.804.014.836l-1.08 2.695a39 39 0 0 0-.802 2.264c-1.021 3.283-.69 4.643-.438 4.673c.54.065 2.103-2.472 2.103-2.472c0 1.469.756 3.387 2.394 4.771c-.612.188-1.363.479-1.845.835c-.434.32-.379.646-.301.778c.343.578 5.883.369 7.482.189c1.6.18 7.14.389 7.483-.189c.078-.132.132-.458-.301-.778c-.483-.356-1.233-.646-1.846-.836c1.637-1.384 2.393-3.302 2.393-4.771c0 0 1.563 2.537 2.103 2.472c.251-.03.581-1.39-.438-4.673"/>',
  "brand:qq": '<path fill="currentColor" d="M21.395 15.035a40 40 0 0 0-.803-2.264l-1.079-2.695c.001-.032.014-.562.014-.836C19.526 4.632 17.351 0 12 0S4.474 4.632 4.474 9.241c0 .274.013.804.014.836l-1.08 2.695a39 39 0 0 0-.802 2.264c-1.021 3.283-.69 4.643-.438 4.673c.54.065 2.103-2.472 2.103-2.472c0 1.469.756 3.387 2.394 4.771c-.612.188-1.363.479-1.845.835c-.434.32-.379.646-.301.778c.343.578 5.883.369 7.482.189c1.6.18 7.14.389 7.483-.189c.078-.132.132-.458-.301-.778c-.483-.356-1.233-.646-1.846-.836c1.637-1.384 2.393-3.302 2.393-4.771c0 0 1.563 2.537 2.103 2.472c.251-.03.581-1.39-.438-4.673"/>',
  "brand:taobao": '<path fill="currentColor" d="M21.31 9.9a.959.959 0 1 1 0 1.918a.959.959 0 0 1 0-1.917m2.39 3.047H13.292v-.96h4.15V9.76h-2.887v-.768h2.887v-.923h-2.508v.203h-1.642V5.373h1.642v.35c.494-.06 1.463-.181 2.517-.296v-.825h1.852v.64c.925-.08 1.753-.13 2.211-.11c1.49.07 2.445.28 2.485 1.272c.036.99-1.424 1.905-1.424 1.905l-.45-.434v.193h-2.813v.923h3.23v.768h-3.23v2.228H23.7zM21.526 7.3l-.012-.011s1.373-.76.343-1.272c-.863-.43-5.534.305-6.923.625V7.3zM1.882 6.417a1 1 0 0 0 0-2a1 1 0 0 0-1 1a1 1 0 0 0 1 1m3.41-.86a7 7 0 0 0 .371-.72l-1.466-.412s-.59 1.93-1.644 2.828c0 0 1.02.59 1.01.573a10 10 0 0 0 .781-.88c.235-.1.459-.197.68-.287c-.272.487-.71 1.22-1.148 1.681l.618.539s.42-.404.879-.891h.524v.9H3.856v.72h2.041v1.723l-.078-.002c-.224-.01-.575-.047-.712-.265c-.168-.263-.044-.75-.035-1.046H3.661l-.05.026s-.517 2.315 1.49 2.263c1.879.052 2.954-.523 3.472-.918l.206.764l1.158-.482l-.785-1.919l-.94.292l.176.658c-.242.18-.518.316-.819.413V9.608h1.995v-.72H7.57v-.9h2.003v-.72H6.015c.257-.311.459-.598.51-.78l-.62-.168c2.661-.952 4.142-.789 4.129.773v4.113s.156 1.412-1.461 1.31l-.876-.187l-.207.83s3.782 1.081 4.091-1.824s-.077-4.758-.077-4.758s-.345-2.682-6.213-1.02zM.058 12.153l1.587.99c1.097-2.38 1.026-2.065 1.302-2.92c.283-.873.345-1.54-.136-2.022c-.617-.62-.685-.677-1.602-1.358l-.66 1.013l1.216.758s.814.415.428 1.19c-.362.738-2.135 2.35-2.135 2.35m19.94 6.849s-.018.523-.67.523c-.59 0-.636-.411-.636-.411c-.249.3-.621.454-1.07.454c-.76 0-1.296-.513-1.296-1.29c0-.785.557-1.28 1.398-1.28c.383 0 .725.147.926.404q.012-.105.014-.196c0-.563-.31-.813-1.01-.813c-.339 0-.666.049-1.014.14c.11-.218.192-.379.297-.457c.12-.097.43-.14.942-.14c1.269 0 1.742.425 1.742 1.427v1.203c0 .316.033.436.377.436m-1.327-.745c0-.482-.255-.747-.638-.747c-.404 0-.667.282-.667.76c0 .466.278.76.654.76c.388 0 .651-.274.651-.773m5.27-.501c0 1.153-.692 1.827-1.778 1.827c-1.096 0-1.777-.674-1.777-1.827c0-1.159.681-1.825 1.777-1.825c1.086 0 1.779.671 1.779 1.825m-1.086 0c0-.87-.237-1.3-.692-1.3c-.473 0-.694.43-.694 1.3c0 .866.22 1.299.694 1.299c.467 0 .692-.433.692-1.3m-7.131-.044c0 1.17-.654 1.856-1.577 1.856c-.423 0-.806-.163-1.047-.47c0 0-.108.427-.661.427c-.689 0-.665-.523-.665-.523c.387.016.376-.215.376-.436V15.68c0-.356-.074-.48-.427-.487c.014-.107.078-.538.679-.538c.816 0 .761.915.761.915v.786c.23-.268.552-.394.99-.394c.963 0 1.57.645 1.57 1.75m-1.094.08c0-.898-.272-1.355-.762-1.355c-.439 0-.74.396-.74 1.104v.36c0 .721.316 1.117.763 1.117c.477 0 .739-.413.739-1.226m-3.243-.036c0 1.153-.688 1.827-1.78 1.827c-1.094 0-1.773-.674-1.773-1.827c0-1.159.68-1.825 1.773-1.825s1.78.671 1.78 1.825m-1.083 0c0-.87-.236-1.3-.697-1.3c-.467 0-.688.43-.688 1.3c0 .866.22 1.299.688 1.299c.469 0 .697-.433.697-1.3m-5.99-2.716c-.267.078-.79.097-1.55.097c-.926 0-1.54-.039-1.855-.039c-.52 0-.726.134-.909.66c.3-.103.673-.11 1.135-.11c.352 0 .411.044.411.295v2.903c0 .282.118.679.726.679c.71 0 .834-.526.834-.526c-.355-.007-.425-.131-.425-.487v-2.56c0-.267.102-.28.471-.28c.126 0 .21.007.26.007c.546 0 .69-.104.903-.64M7.446 19s-.018.523-.666.523c-.556 0-.64-.412-.64-.412c-.249.3-.621.455-1.066.455c-.766 0-1.3-.513-1.3-1.29c0-.785.557-1.28 1.4-1.28c.384 0 .727.147.925.404c.004-.07.01-.136.01-.196c0-.563-.304-.813-1.006-.813c-.338 0-.667.049-1.015.14c.113-.218.192-.379.294-.457c.13-.097.433-.14.947-.14c1.265 0 1.746.425 1.746 1.427v1.203c0 .316.028.436.371.436m-1.326-.745c0-.482-.256-.747-.638-.747c-.401 0-.667.282-.667.76c0 .466.28.76.652.76c.389 0 .653-.274.653-.773"/>',
  "brand:xiaohongshu": '<path fill="currentColor" d="M22.405 9.879c.002.016.01.02.07.019h.725a.797.797 0 0 0 .78-.972a.794.794 0 0 0-.884-.618a.795.795 0 0 0-.692.794c0 .101-.002.666.001.777m-11.509 4.808c-.203.001-1.353.004-1.685.003a2.5 2.5 0 0 1-.766-.126a.025.025 0 0 0-.03.014L7.7 16.127a.025.025 0 0 0 .01.032c.111.06.336.124.495.124c.66.01 1.32.002 1.981 0q.017 0 .023-.015l.712-1.545a.025.025 0 0 0-.024-.036zM.477 9.91c-.071 0-.076.002-.076.01l-.01.08c-.027.397-.038.495-.234 3.06c-.012.24-.034.389-.135.607c-.026.057-.033.042.003.112c.046.092.681 1.523.787 1.74c.008.015.011.02.017.02c.008 0 .033-.026.047-.044q.219-.282.371-.606c.306-.635.44-1.325.486-1.706c.014-.11.021-.22.03-.33l.204-2.616l.022-.293c.003-.029 0-.033-.03-.034zm7.203 3.757a1.4 1.4 0 0 1-.135-.607c-.004-.084-.031-.39-.235-3.06a.4.4 0 0 0-.01-.082c-.004-.011-.052-.008-.076-.008h-1.48c-.03.001-.034.005-.03.034l.021.293q.114 1.473.233 2.946c.05.4.186 1.085.487 1.706c.103.215.223.419.37.606c.015.018.037.051.048.049c.02-.003.742-1.642.804-1.765c.036-.07.03-.055.003-.112m3.861-.913h-.872a.126.126 0 0 1-.116-.178l1.178-2.625a.025.025 0 0 0-.023-.035l-1.318-.003a.148.148 0 0 1-.135-.21l.876-1.954a.025.025 0 0 0-.023-.035h-1.56q-.017 0-.024.015l-.926 2.068c-.085.169-.314.634-.399.938a.5.5 0 0 0-.02.191a.46.46 0 0 0 .23.378a1 1 0 0 0 .46.119h.59c.041 0-.688 1.482-.834 1.972a.5.5 0 0 0-.023.172a.47.47 0 0 0 .23.398c.15.092.342.12.475.12l1.66-.001q.017 0 .023-.015l.575-1.28a.025.025 0 0 0-.024-.035m-6.93-4.937H3.1a.032.032 0 0 0-.034.033c0 1.048-.01 2.795-.01 6.829c0 .288-.269.262-.28.262h-.74c-.04.001-.044.004-.04.047c.001.037.465 1.064.555 1.263c.01.02.03.033.051.033c.157.003.767.009.938-.014c.153-.02.3-.06.438-.132c.3-.156.49-.419.595-.765c.052-.172.075-.353.075-.533q.003-3.495-.007-6.991a.03.03 0 0 0-.032-.032zm11.784 6.896q-.002-.02-.024-.022h-1.465c-.048-.001-.049-.002-.05-.049v-4.66c0-.072-.005-.07.07-.07h.863c.08 0 .075.004.075-.074V8.393c0-.082.006-.076-.08-.076h-3.5c-.064 0-.075-.006-.075.073v1.445c0 .083-.006.077.08.077h.854c.075 0 .07-.004.07.07v4.624c0 .095.008.084-.085.084c-.37 0-1.11-.002-1.304 0c-.048.001-.06.03-.06.03l-.697 1.519s-.014.025-.008.036s.013.008.058.008q2.622.003 5.243.002c.03-.001.034-.006.035-.033zm4.177-3.43q0 .021-.02.024c-.346.006-.692.004-1.037.004q-.021-.003-.022-.024q-.006-.651-.01-1.303c0-.072-.006-.071.07-.07l.733-.003c.041 0 .081.002.12.015c.093.025.16.107.165.204c.006.431.002 1.153.001 1.153m2.67.244a1.95 1.95 0 0 0-.883-.222h-.18c-.04-.001-.04-.003-.042-.04V10.21q.001-.198-.025-.394a1.8 1.8 0 0 0-.153-.53a1.53 1.53 0 0 0-.677-.71a2.2 2.2 0 0 0-1-.258c-.153-.003-.567 0-.72 0c-.07 0-.068.004-.068-.065V7.76c0-.031-.01-.041-.046-.039H17.93s-.016 0-.023.007q-.008.008-.008.023v.546c-.008.036-.057.015-.082.022h-.95c-.022.002-.028.008-.03.032v1.481c0 .09-.004.082.082.082h.913c.082 0 .072.128.072.128v1.148s.003.117-.06.117h-1.482c-.068 0-.06.082-.06.082v1.445s-.01.068.064.068h1.457c.082 0 .076-.006.076.079v3.225c0 .088-.007.081.082.081h1.43c.09 0 .082.007.082-.08v-3.27c0-.029.006-.035.033-.035l2.323-.003a.7.7 0 0 1 .28.061a.46.46 0 0 1 .274.407c.008.395.003.79.003 1.185c0 .259-.107.367-.33.367h-1.218c-.023.002-.029.008-.028.033q.276.655.57 1.303a.05.05 0 0 0 .04.026c.17.005.34.002.51.003c.15-.002.517.004.666-.01a2 2 0 0 0 .408-.075c.59-.18.975-.698.976-1.313v-1.981q.001-.191-.034-.38c0 .078-.029-.641-.724-.998"/>',
  "brand:bytedance": '<path d="M14.944 18.587l-1.704-.445V10.01l1.824-.462c1-.254 1.84-.461 1.88-.453.032 0 .056 2.235.056 4.972v4.973l-.176-.008c-.104 0-.952-.207-1.88-.446z"></path><path d="M7 16.542c0-2.736.024-4.98.064-4.98.032-.008.872.2 1.88.454l1.816.461-.016 4.05-.024 4.049-1.632.422c-.896.23-1.736.445-1.856.469L7 21.523v-4.98z"></path><path d="M19.24 12.477c0-9.03.008-9.515.144-9.475.072.024.784.207 1.576.406.792.207 1.576.405 1.744.445l.296.08-.016 8.56-.024 8.568-1.624.414c-.888.23-1.728.437-1.856.47l-.24.055v-9.523z"></path><path d="M1 12.509c0-4.678.024-8.505.064-8.505.032 0 .872.207 1.872.454l1.824.461v7.582c0 4.16-.016 7.574-.032 7.574-.024 0-.872.215-1.88.47L1 21.013v-8.505z"></path>',
  "brand:xiaomi": '<path fill="currentColor" d="M12 0C8.016 0 4.756.255 2.493 2.516C.23 4.776 0 8.033 0 12.012s.23 7.235 2.494 9.497C4.757 23.77 8.017 24 12 24s7.243-.23 9.506-2.491S24 15.99 24 12.012c0-3.984-.233-7.243-2.502-9.504C19.234.252 15.978 0 12 0M4.906 7.405h5.624c1.47 0 3.007.068 3.764.827c.746.746.827 2.233.83 3.676v4.54a.15.15 0 0 1-.152.147h-1.947a.15.15 0 0 1-.152-.148V11.83c-.002-.806-.048-1.634-.464-2.051c-.358-.36-1.026-.441-1.72-.458H7.158a.15.15 0 0 0-.151.147v6.98a.15.15 0 0 1-.152.148H4.906a.15.15 0 0 1-.15-.148V7.554a.15.15 0 0 1 .15-.149m12.131 0h1.949a.15.15 0 0 1 .15.15v8.892a.15.15 0 0 1-.15.148h-1.949a.15.15 0 0 1-.151-.148V7.554a.15.15 0 0 1 .151-.149M8.92 10.948h2.046c.083 0 .15.066.15.147v5.352a.15.15 0 0 1-.15.148H8.92a.15.15 0 0 1-.152-.148v-5.352a.15.15 0 0 1 .152-.147"/>',
  "brand:huawei": '<path d="M10.341 17.042s.062-.061 0-.061C7.516 10.902 3.646 6.22 3.646 6.22S1.557 8.168 1.68 10.174c.061 1.52 1.228 2.37 1.228 2.37 1.843 1.763 6.266 4.012 7.31 4.499h.123zm-.737 1.52c0-.061-.123-.061-.123-.061l-7.371.243c.798 1.398 2.15 2.492 3.563 2.188.983-.243 3.194-1.763 3.87-2.25.123-.12.061-.12.061-.12zm.123-.67c.062-.06 0-.12 0-.12C6.471 15.581.206 12.3.206 12.3c-.553 1.763.184 3.161.184 3.161.798 1.702 2.334 2.189 2.334 2.189.676.303 1.413.303 1.413.303h5.529c.061 0 .061-.06.061-.06zm.492-14.831c-.308 0-1.168.243-1.168.243-1.965.486-2.395 2.249-2.395 2.249-.369 1.094 0 2.31 0 2.31.675 2.857 3.87 7.598 4.545 8.57l.062.062c.061 0 .061-.061.061-.061C12.43 5.796 10.22 3.06 10.22 3.06zm2.457 13.373c.061 0 .123-.061.123-.061.737-1.033 3.87-5.714 4.545-8.57 0 0 .369-1.399 0-2.31 0 0-.491-1.764-2.457-2.25 0 0-.553-.121-1.167-.243 0 0-2.211 2.796-1.106 13.312 0 .122.062.122.062.122zm1.72 2.067s-.062 0-.062.06v.122c.738.486 2.826 2.006 3.87 2.249 0 0 1.905.669 3.563-2.188l-7.371-.243zm9.398-6.261s-6.265 3.343-9.521 5.531c0 0-.062.06-.062.122 0 0 0 .06.062.06h5.651s.553 0 1.29-.303c0 0 1.536-.487 2.396-2.25 0-.06.737-1.458.184-3.16zM13.66 17.042s.061.06.122 0c1.045-.547 5.468-2.736 7.31-4.499 0 0 1.168-.911 1.23-2.37.122-2.067-1.967-3.951-1.967-3.951s-3.87 4.559-6.695 10.698c0 0-.062.06 0 .122z"></path>',
  "brand:meituan": '<path fill="currentColor" d="M6.923 0c-2.408 0-3.28.25-4.16.721A4.906 4.907 0 0 0 .722 2.763C.25 3.643 0 4.516 0 6.923v10.154c0 2.407.25 3.28.72 4.16a4.9 4.9 0 0 0 2.042 2.042c.88.47 1.752.721 4.16.721h10.156c2.407 0 3.28-.25 4.16-.721a4.906 4.907 0 0 0 2.04-2.042c.471-.88.722-1.753.722-4.16V6.923c0-2.407-.25-3.28-.722-4.16A4.906 4.907 0 0 0 21.238.72C20.357.251 19.484 0 17.077 0ZM4.17 7.51h1.084c.04.24.07.488.11.737h3.47c.05-.25.08-.497.1-.736h1.105a10 10 0 0 1-.09.736h1.562v.866H7.62v.696h3.642v.855h-3.64v.667h3.64v.854h-3.64v.816h3.89v.865H7.88c.775.935 2.218 1.532 3.78 1.651l-.538.936c-1.442-.17-3.103-.846-4.028-2.04c-.856 1.194-2.487 1.92-4.525 2.07l.318-1.005c1.382-.02 2.814-.736 3.431-1.612h-3.62v-.865h3.86v-.816h-3.64v-.854h3.64v-.667h-3.64v-.855h3.64v-.697H2.7v-.866h1.56zm8.603.182h7.976c.358 0 .567.198.567.547v8.146H13.33c-.358 0-.557-.199-.557-.547zm1.044.885V15.5h6.455V8.577Zm3.999.476h1.024v.756h.975v.835h-.975V13c0 .806-.1 1.402-.318 2.02h-1.113c.338-.717.408-1.224.408-1.99v-2.387h-.935c-.14 1.541-.736 3.451-1.363 4.376h-1.134c.607-.855 1.303-2.526 1.472-4.376h-1.512v-.835h3.472z"/>',
  "brand:kuaishou": '<path fill="currentColor" d="M18.315 12.264c2.33 0 4.218 1.88 4.218 4.2V19.8c0 2.32-1.888 4.2-4.218 4.2h-6.202a4.22 4.22 0 0 1-4.023-2.938l-3.676 1.833a2.04 2.04 0 0 1-2.731-.903a2 2 0 0 1-.216-.907v-5.94a2.03 2.03 0 0 1 2.035-2.024a2.04 2.04 0 0 1 .919.218l3.673 1.85a4.22 4.22 0 0 1 4.02-2.925zm-.062 2.162h-6.078c-1.153 0-2.09.921-2.108 2.065v3.247c0 1.148.925 2.081 2.073 2.1h6.113c1.153 0 2.09-.922 2.109-2.065v-3.247a2.104 2.104 0 0 0-2.074-2.1zM4.18 15.72a.554.554 0 0 0-.555.542v3.734a.556.556 0 0 0 .798.496l.01-.004l3.463-1.756V17.51l-3.467-1.73a.56.56 0 0 0-.249-.06M9.28 0a5.67 5.67 0 0 1 4.98 2.965a4.92 4.92 0 0 1 3.36-1.317c2.714 0 4.913 2.177 4.913 4.863s-2.2 4.863-4.912 4.863a4.92 4.92 0 0 1-3.996-2.034a5.65 5.65 0 0 1-4.345 2.034c-3.131 0-5.67-2.546-5.67-5.687S6.149 0 9.28 0m8.34 3.926c-1.441 0-2.61 1.157-2.61 2.585s1.169 2.585 2.61 2.585c1.443 0 2.612-1.157 2.612-2.585s-1.169-2.585-2.611-2.585zM9.28 2.287a3.395 3.395 0 0 0-3.39 3.4c0 1.877 1.518 3.4 3.39 3.4a3.395 3.395 0 0 0 3.39-3.4c0-1.878-1.518-3.4-3.39-3.4"/>',
  "brand:baidu": '<path d="M8.859 11.735c1.017-1.71 4.059-3.083 6.202.286 1.579 2.284 4.284 4.397 4.284 4.397s2.027 1.601.73 4.684c-1.24 2.956-5.64 1.607-6.005 1.49l-.024-.009s-1.746-.568-3.776-.112c-2.026.458-3.773.286-3.773.286l-.045-.001c-.328-.01-2.38-.187-3.001-2.968-.675-3.028 2.365-4.687 2.592-4.968.226-.288 1.802-1.37 2.816-3.085zm.986 1.738v2.032h-1.64s-1.64.138-2.213 2.014c-.2 1.252.177 1.99.242 2.148.067.157.596 1.073 1.927 1.342h3.078v-7.514l-1.394-.022zm3.588 2.191l-1.44.024v3.956s.064.985 1.44 1.344h3.541v-5.3h-1.528v3.979h-1.46s-.466-.068-.553-.447v-3.556zM9.82 16.715v3.06H8.58s-.863-.045-1.126-1.049c-.136-.445.02-.959.088-1.16.063-.203.353-.671.951-.85H9.82zm9.525-9.036c2.086 0 2.646 2.06 2.646 2.742 0 .688.284 3.597-2.309 3.655-2.595.057-2.704-1.77-2.704-3.08 0-1.374.277-3.317 2.367-3.317zM4.24 6.08c1.523-.135 2.645 1.55 2.762 2.513.07.625.393 3.486-1.975 4-2.364.515-3.244-2.249-2.984-3.544 0 0 .28-2.797 2.197-2.969zm8.847-1.483c.14-1.31 1.69-3.316 2.931-3.028 1.236.285 2.367 1.944 2.137 3.37-.224 1.428-1.345 3.313-3.095 3.082-1.748-.226-2.143-1.823-1.973-3.424zM9.425 1c1.307 0 2.364 1.519 2.364 3.398 0 1.879-1.057 3.4-2.364 3.4s-2.367-1.521-2.367-3.4C7.058 2.518 8.118 1 9.425 1z"></path>',
  "brand:alibabacloud": '<path d="M14.752 4.64h5.274C22.242 4.64 24 6.475 24 8.691V15.8a3.947 3.947 0 01-3.974 3.975h-5.274l1.299-1.835 3.822-1.222c.688-.23 1.146-.918 1.146-1.605v-5.81c0-.687-.458-1.375-1.146-1.605L16.05 6.475l-1.3-1.835zM2.98 15.111c0 .688.46 1.376 1.147 1.606l3.822 1.146 1.3 1.835H3.974A3.947 3.947 0 010 15.723V8.69c0-2.216 1.758-4.05 3.975-4.05h5.273L7.95 6.474 4.127 7.697c-.688.23-1.146.918-1.146 1.606v5.808z"></path><path d="M16.051 11.213H8.025v1.835h8.026v-1.835z"></path>',
  "brand:alibabadotcom": '<path fill="currentColor" d="M14.391 16.22c-.963.044-.865-.459-.302-1.234c1.32-1.768 3.82-4.236 3.906-5.982c.151-2.283-2.143-3.026-4.501-3.004c-1.645.022-3.344.492-4.501.906C5 8.315 2.489 10.576.909 13.076C-.768 15.554-.216 17.923 3.322 18c2.716-.109 4.48-.862 6.32-1.802c.01 0-5.086 1.453-6.958.383l-.008-.002c-.193-.11-.404-.264-.457-.683c-.012-.885 1.46-1.802 2.283-2.097v-1.533a5.4 5.4 0 0 0 1.955.366a5.38 5.38 0 0 0 3.472-1.265c.037.13.056.278.044.447h.371c.048-.394-.172-.706-.172-.706c-.333-.529-.915-.52-.915-.52s.315.137.529.466a4.95 4.95 0 0 1-4.665.932l1.21-1.2l-.336-.874c2.435-.852 4.48-1.507 7.812-2.085l-.746-.624l.389-.24c2.01.568 3.325.985 3.253 2.051a2.7 2.7 0 0 1-.202.611c-.584 1.158-2.326 3.09-3.029 3.898c-.465.535-.92 1.06-1.245 1.562c-.335.503-.54.971-.551 1.42c.043 3.504 10.334-1.64 12.324-3.003c-2.943 1.266-6.113 2.489-9.609 2.718"/>',
  "brand:douban": '<path fill="currentColor" d="M.51 3.06h22.98V.755H.51zm20.976 2.537v9.608h-2.137l-1.669 5.76H24v2.28H0v-2.28h6.32l-1.67-5.76H2.515V5.597h18.972Zm-5.066 9.608H7.58l1.67 5.76h5.501zM18.367 7.9H5.634v5.025h12.733z"/>',
  "brand:neteasecloudmusic": '<path fill="currentColor" d="M13.046 9.388a4 4 0 0 0-.66.19c-.809.312-1.447.991-1.666 1.775a2.3 2.3 0 0 0-.074.81a1.85 1.85 0 0 0 .764 1.35a1.483 1.483 0 0 0 2.01-.286c.406-.531.355-1.183.24-1.636c-.098-.387-.22-.816-.345-1.249a65 65 0 0 1-.269-.954m-.82 10.07c-3.984 0-7.224-3.24-7.224-7.223c0-.98.226-3.02 1.884-4.822A7.2 7.2 0 0 1 9.502 5.6a.792.792 0 1 1 .587 1.472a5.62 5.62 0 0 0-2.795 2.462a5.54 5.54 0 0 0-.707 2.7a5.645 5.645 0 0 0 5.638 5.638c1.844 0 3.627-.953 4.542-2.428c1.042-1.68.772-3.931-.627-5.238a3.3 3.3 0 0 0-1.437-.777c.172.589.334 1.18.494 1.772c.284 1.12.1 2.181-.519 2.989c-.39.51-.956.888-1.592 1.064a3.04 3.04 0 0 1-2.58-.44a3.45 3.45 0 0 1-1.44-2.514c-.04-.467.002-.93.128-1.376c.35-1.256 1.356-2.339 2.622-2.826a5.5 5.5 0 0 1 .823-.246l-.134-.505c-.37-1.371.25-2.579 1.547-3.007a2.4 2.4 0 0 1 1.025-.105c.792.09 1.476.592 1.709 1.023c.258.507-.096 1.153-.706 1.153a.8.8 0 0 1-.54-.213c-.088-.08-.163-.174-.259-.247a.83.83 0 0 0-.632-.166a.81.81 0 0 0-.634.551c-.056.191-.031.406.02.595c.07.256.159.597.217.82c1.11.098 2.162.54 2.97 1.296c1.974 1.844 2.35 4.886.892 7.233c-1.197 1.93-3.509 3.177-5.889 3.177zM0 12c0 6.627 5.373 12 12 12s12-5.373 12-12S18.627 0 12 0S0 5.373 0 12"/>',
  "brand:tiktok": '<path fill="currentColor" d="M12.525.02c1.31-.02 2.61-.01 3.91-.02c.08 1.53.63 3.09 1.75 4.17c1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97c-.57-.26-1.1-.59-1.62-.93c-.01 2.92.01 5.84-.02 8.75c-.08 1.4-.54 2.79-1.35 3.94c-1.31 1.92-3.58 3.17-5.91 3.21c-1.43.08-2.86-.31-4.08-1.03c-2.02-1.19-3.44-3.37-3.65-5.71c-.02-.5-.03-1-.01-1.49c.18-1.9 1.12-3.72 2.58-4.96c1.66-1.44 3.98-2.13 6.15-1.72c.02 1.48-.04 2.96-.04 4.44c-.99-.32-2.15-.23-3.02.37c-.63.41-1.11 1.04-1.36 1.75c-.21.51-.15 1.07-.14 1.61c.24 1.64 1.82 3.02 3.5 2.87c1.12-.01 2.19-.66 2.77-1.61c.19-.33.4-.67.41-1.06c.1-1.79.06-3.57.07-5.36c.01-4.03-.01-8.05.02-12.07"/>',
  "brand:juejin": '<path fill="currentColor" d="m12 14.316l7.454-5.88l-2.022-1.625L12 11.1l-.004.003l-5.432-4.288l-2.02 1.624l7.452 5.88Zm0-7.247l2.89-2.298L12 2.453l-.004-.005l-2.884 2.318l2.884 2.3Zm0 11.266l-.005.002l-9.975-7.87L0 12.088l.194.156l11.803 9.308l7.463-5.885L24 12.085l-2.023-1.624Z"/>',
  "brand:gitee": '<path fill="currentColor" d="M11.984 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12a12 12 0 0 0 12-12A12 12 0 0 0 12 0zm6.09 5.333c.328 0 .593.266.592.593v1.482a.594.594 0 0 1-.593.592H9.777c-.982 0-1.778.796-1.778 1.778v5.63c0 .327.266.592.593.592h5.63c.982 0 1.778-.796 1.778-1.778v-.296a.593.593 0 0 0-.592-.593h-4.15a.59.59 0 0 1-.592-.592v-1.482a.593.593 0 0 1 .593-.592h6.815c.327 0 .593.265.593.592v3.408a4 4 0 0 1-4 4H5.926a.593.593 0 0 1-.593-.593V9.778a4.444 4.444 0 0 1 4.445-4.444h8.296Z"/>',
  "brand:v2ex": '<path fill="currentColor" d="M.671 1.933h13.821a1.34 1.34 0 0 1 .98.425l8.166 8.725a1.34 1.34 0 0 1 0 1.834l-8.166 8.724a1.34 1.34 0 0 1-.98.426H.673A.67.67 0 0 1 0 21.395v-6.878h13.19l2.276-2.28a.336.336 0 0 0 0-.474l-2.276-2.28H0V2.604a.67.67 0 0 1 .671-.671"/>',
  "brand:github": '<path fill="currentColor" d="M12 .297c-6.63 0-12 5.373-12 12c0 5.303 3.438 9.8 8.205 11.385c.6.113.82-.258.82-.577c0-.285-.01-1.04-.015-2.04c-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729c1.205.084 1.838 1.236 1.838 1.236c1.07 1.835 2.809 1.305 3.495.998c.108-.776.417-1.305.76-1.605c-2.665-.3-5.466-1.332-5.466-5.93c0-1.31.465-2.38 1.235-3.22c-.135-.303-.54-1.523.105-3.176c0 0 1.005-.322 3.3 1.23c.96-.267 1.98-.399 3-.405c1.02.006 2.04.138 3 .405c2.28-1.552 3.285-1.23 3.285-1.23c.645 1.653.24 2.873.12 3.176c.765.84 1.23 1.91 1.23 3.22c0 4.61-2.805 5.625-5.475 5.92c.42.36.81 1.096.81 2.22c0 1.606-.015 2.896-.015 3.286c0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>',
  "brand:gitlab": '<path fill="currentColor" d="m23.6 9.593l-.033-.086L20.3.98a.85.85 0 0 0-.336-.405a.875.875 0 0 0-1 .054a.9.9 0 0 0-.29.44L16.47 7.818H7.537L5.333 1.07a.86.86 0 0 0-.29-.441a.875.875 0 0 0-1-.054a.86.86 0 0 0-.336.405L.433 9.502l-.032.086a6.066 6.066 0 0 0 2.012 7.01l.01.009l.03.021l4.977 3.727l2.462 1.863l1.5 1.132a1.01 1.01 0 0 0 1.22 0l1.499-1.132l2.461-1.863l5.006-3.75l.013-.01a6.07 6.07 0 0 0 2.01-7.002"/>',
  "brand:docker": '<path fill="currentColor" d="M13.983 11.078h2.119a.186.186 0 0 0 .186-.185V9.006a.186.186 0 0 0-.186-.186h-2.119a.185.185 0 0 0-.185.185v1.888c0 .102.083.185.185.185m-2.954-5.43h2.118a.186.186 0 0 0 .186-.186V3.574a.186.186 0 0 0-.186-.185h-2.118a.185.185 0 0 0-.185.185v1.888c0 .102.082.185.185.185m0 2.716h2.118a.187.187 0 0 0 .186-.186V6.29a.186.186 0 0 0-.186-.185h-2.118a.185.185 0 0 0-.185.185v1.887c0 .102.082.185.185.186m-2.93 0h2.12a.186.186 0 0 0 .184-.186V6.29a.185.185 0 0 0-.185-.185H8.1a.185.185 0 0 0-.185.185v1.887c0 .102.083.185.185.186m-2.964 0h2.119a.186.186 0 0 0 .185-.186V6.29a.185.185 0 0 0-.185-.185H5.136a.186.186 0 0 0-.186.185v1.887c0 .102.084.185.186.186m5.893 2.715h2.118a.186.186 0 0 0 .186-.185V9.006a.186.186 0 0 0-.186-.186h-2.118a.185.185 0 0 0-.185.185v1.888c0 .102.082.185.185.185m-2.93 0h2.12a.185.185 0 0 0 .184-.185V9.006a.185.185 0 0 0-.184-.186h-2.12a.185.185 0 0 0-.184.185v1.888c0 .102.083.185.185.185m-2.964 0h2.119a.185.185 0 0 0 .185-.185V9.006a.185.185 0 0 0-.184-.186h-2.12a.186.186 0 0 0-.186.186v1.887c0 .102.084.185.186.185m-2.92 0h2.12a.185.185 0 0 0 .184-.185V9.006a.185.185 0 0 0-.184-.186h-2.12a.185.185 0 0 0-.184.185v1.888c0 .102.082.185.185.185M23.763 9.89c-.065-.051-.672-.51-1.954-.51q-.508.001-1.01.087c-.248-1.7-1.653-2.53-1.716-2.566l-.344-.199l-.226.327c-.284.438-.49.922-.612 1.43c-.23.97-.09 1.882.403 2.661c-.595.332-1.55.413-1.744.42H.751a.75.75 0 0 0-.75.748a11.4 11.4 0 0 0 .692 4.062c.545 1.428 1.355 2.48 2.41 3.124c1.18.723 3.1 1.137 5.275 1.137a15.7 15.7 0 0 0 2.93-.266a12.3 12.3 0 0 0 3.823-1.389a10.5 10.5 0 0 0 2.61-2.136c1.252-1.418 1.998-2.997 2.553-4.4h.221c1.372 0 2.215-.549 2.68-1.009c.309-.293.55-.65.707-1.046l.098-.288Z"/>',
  "brand:kubernetes": '<path fill="currentColor" d="m10.204 14.35l.007.01l-.999 2.413a5.17 5.17 0 0 1-2.075-2.597l2.578-.437l.004.005a.44.44 0 0 1 .484.606zm-.833-2.129a.44.44 0 0 0 .173-.756l.002-.011L7.585 9.7a5.14 5.14 0 0 0-.73 3.255l2.514-.725zm1.145-1.98a.44.44 0 0 0 .699-.337l.01-.005l.15-2.62a5.14 5.14 0 0 0-3.01 1.442l2.147 1.523zm.76 2.75l.723.349l.722-.347l.18-.78l-.5-.623h-.804l-.5.623l.179.779zm1.5-3.095a.44.44 0 0 0 .7.336l.008.003l2.134-1.513a5.2 5.2 0 0 0-2.992-1.442l.148 2.615zm10.876 5.97l-5.773 7.181a1.6 1.6 0 0 1-1.248.594l-9.261.003a1.6 1.6 0 0 1-1.247-.596l-5.776-7.18a1.58 1.58 0 0 1-.307-1.34L2.1 5.573c.108-.47.425-.864.863-1.073L11.305.513a1.6 1.6 0 0 1 1.385 0l8.345 3.985c.438.209.755.604.863 1.073l2.062 8.955c.108.47-.005.963-.308 1.34m-3.289-2.057c-.042-.01-.103-.026-.145-.034c-.174-.033-.315-.025-.479-.038c-.35-.037-.638-.067-.895-.148c-.105-.04-.18-.165-.216-.216l-.201-.059a6.5 6.5 0 0 0-.105-2.332a6.5 6.5 0 0 0-.936-2.163c.052-.047.15-.133.177-.159c.008-.09.001-.183.094-.282c.197-.185.444-.338.743-.522c.142-.084.273-.137.415-.242c.032-.024.076-.062.11-.089c.24-.191.295-.52.123-.736s-.506-.236-.745-.045c-.034.027-.08.062-.111.088c-.134.116-.217.23-.33.35c-.246.25-.45.458-.673.609c-.097.056-.239.037-.303.033l-.19.135a6.55 6.55 0 0 0-4.146-2.003l-.012-.223c-.065-.062-.143-.115-.163-.25c-.022-.268.015-.557.057-.905c.023-.163.061-.298.068-.475c.001-.04-.001-.099-.001-.142c0-.306-.224-.555-.5-.555c-.275 0-.499.249-.499.555l.001.014c0 .041-.002.092 0 .128c.006.177.044.312.067.475c.042.348.078.637.056.906a.55.55 0 0 1-.162.258l-.012.211a6.42 6.42 0 0 0-4.166 2.003l-.18-.128c-.09.012-.18.04-.297-.029c-.223-.15-.427-.358-.673-.608c-.113-.12-.195-.234-.329-.349l-.111-.088a.6.6 0 0 0-.348-.132a.48.48 0 0 0-.398.176c-.172.216-.117.546.123.737l.007.005l.104.083c.142.105.272.159.414.242c.299.185.546.338.743.522c.076.082.09.226.1.288l.16.143a6.46 6.46 0 0 0-1.02 4.506l-.208.06c-.055.072-.133.184-.215.217c-.257.081-.546.11-.895.147c-.164.014-.305.006-.48.039c-.037.007-.09.02-.133.03l-.004.002l-.007.002c-.295.071-.484.342-.423.608c.061.267.349.429.645.365l.007-.001l.01-.003l.129-.029c.17-.046.294-.113.448-.172c.33-.118.604-.217.87-.256c.112-.009.23.069.288.101l.217-.037a6.5 6.5 0 0 0 2.88 3.596l-.09.218c.033.084.069.199.044.282c-.097.252-.263.517-.452.813c-.091.136-.185.242-.268.399c-.02.037-.045.095-.064.134c-.128.275-.034.591.213.71c.248.12.556-.007.69-.282v-.002c.02-.039.046-.09.062-.127c.07-.162.094-.301.144-.458c.132-.332.205-.68.387-.897c.05-.06.13-.082.215-.105l.113-.205a6.45 6.45 0 0 0 4.609.012l.106.192c.086.028.18.042.256.155c.136.232.229.507.342.84c.05.156.074.295.145.457c.016.037.043.09.062.129c.133.276.442.402.69.282c.247-.118.341-.435.213-.71c-.02-.039-.045-.096-.065-.134c-.083-.156-.177-.261-.268-.398c-.19-.296-.346-.541-.443-.793c-.04-.13.007-.21.038-.294c-.018-.022-.059-.144-.083-.202a6.5 6.5 0 0 0 2.88-3.622c.064.01.176.03.213.038c.075-.05.144-.114.28-.104c.266.039.54.138.87.256c.154.06.277.128.448.173c.036.01.088.019.13.028l.009.003l.007.001c.297.064.584-.098.645-.365c.06-.266-.128-.537-.423-.608M16.4 9.701l-1.95 1.746v.005a.44.44 0 0 0 .173.757l.003.01l2.526.728a5.2 5.2 0 0 0-.108-1.674A5.2 5.2 0 0 0 16.4 9.7zm-4.013 5.325a.44.44 0 0 0-.404-.232a.44.44 0 0 0-.372.233h-.002l-1.268 2.292a5.16 5.16 0 0 0 3.326.003l-1.27-2.296zm1.888-1.293a.44.44 0 0 0-.27.036a.44.44 0 0 0-.214.572l-.003.004l1.01 2.438a5.15 5.15 0 0 0 2.081-2.615l-2.6-.44z"/>',
  "brand:python": '<path fill="currentColor" d="m14.25.18l.9.2l.73.26l.59.3l.45.32l.34.34l.25.34l.16.33l.1.3l.04.26l.02.2l-.01.13V8.5l-.05.63l-.13.55l-.21.46l-.26.38l-.3.31l-.33.25l-.35.19l-.35.14l-.33.1l-.3.07l-.26.04l-.21.02H8.77l-.69.05l-.59.14l-.5.22l-.41.27l-.33.32l-.27.35l-.2.36l-.15.37l-.1.35l-.07.32l-.04.27l-.02.21v3.06H3.17l-.21-.03l-.28-.07l-.32-.12l-.35-.18l-.36-.26l-.36-.36l-.35-.46l-.32-.59l-.28-.73l-.21-.88l-.14-1.05l-.05-1.23l.06-1.22l.16-1.04l.24-.87l.32-.71l.36-.57l.4-.44l.42-.33l.42-.24l.4-.16l.36-.1l.32-.05l.24-.01h.16l.06.01h8.16v-.83H6.18l-.01-2.75l-.02-.37l.05-.34l.11-.31l.17-.28l.25-.26l.31-.23l.38-.2l.44-.18l.51-.15l.58-.12l.64-.1l.71-.06l.77-.04l.84-.02l1.27.05zm-6.3 1.98l-.23.33l-.08.41l.08.41l.23.34l.33.22l.41.09l.41-.09l.33-.22l.23-.34l.08-.41l-.08-.41l-.23-.33l-.33-.22l-.41-.09l-.41.09zm13.09 3.95l.28.06l.32.12l.35.18l.36.27l.36.35l.35.47l.32.59l.28.73l.21.88l.14 1.04l.05 1.23l-.06 1.23l-.16 1.04l-.24.86l-.32.71l-.36.57l-.4.45l-.42.33l-.42.24l-.4.16l-.36.09l-.32.05l-.24.02l-.16-.01h-8.22v.82h5.84l.01 2.76l.02.36l-.05.34l-.11.31l-.17.29l-.25.25l-.31.24l-.38.2l-.44.17l-.51.15l-.58.13l-.64.09l-.71.07l-.77.04l-.84.01l-1.27-.04l-1.07-.14l-.9-.2l-.73-.25l-.59-.3l-.45-.33l-.34-.34l-.25-.34l-.16-.33l-.1-.3l-.04-.25l-.02-.2l.01-.13v-5.34l.05-.64l.13-.54l.21-.46l.26-.38l.3-.32l.33-.24l.35-.2l.35-.14l.33-.1l.3-.06l.26-.04l.21-.02l.13-.01h5.84l.69-.05l.59-.14l.5-.21l.41-.28l.33-.32l.27-.35l.2-.36l.15-.36l.1-.35l.07-.32l.04-.28l.02-.21V6.07h2.09l.14.01zm-6.47 14.25l-.23.33l-.08.41l.08.41l.23.33l.33.23l.41.08l.41-.08l.33-.23l.23-.33l.08-.41l-.08-.41l-.23-.33l-.33-.23l-.41-.08l-.41.08z"/>',
  "brand:javascript": '<path fill="currentColor" d="M0 0h24v24H0zm22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873c-.736-.345-1.554-.585-1.797-1.14c-.091-.33-.105-.51-.046-.705c.15-.646.915-.84 1.515-.66c.39.12.75.42.976.9c1.034-.676 1.034-.676 1.755-1.125c-.27-.42-.404-.601-.586-.78c-.63-.705-1.469-1.065-2.834-1.034l-.705.089c-.676.165-1.32.525-1.71 1.005c-1.14 1.291-.811 3.541.569 4.471c1.365 1.02 3.361 1.244 3.616 2.205c.24 1.17-.87 1.545-1.966 1.41c-.811-.18-1.26-.586-1.755-1.336l-1.83 1.051c.21.48.45.689.81 1.109c1.74 1.756 6.09 1.666 6.871-1.004c.029-.09.24-.705.074-1.65zm-8.983-7.245h-2.248c0 1.938-.009 3.864-.009 5.805c0 1.232.063 2.363-.138 2.711c-.33.689-1.18.601-1.566.48c-.396-.196-.597-.466-.83-.855c-.063-.105-.11-.196-.127-.196l-1.825 1.125c.305.63.75 1.172 1.324 1.517c.855.51 2.004.675 3.207.405c.783-.226 1.458-.691 1.811-1.411c.51-.93.402-2.07.397-3.346c.012-2.054 0-4.109 0-6.179z"/>',
  "brand:typescript": '<path fill="currentColor" d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75q.918 0 1.627.111a6.4 6.4 0 0 1 1.306.34v2.458a4 4 0 0 0-.643-.361a5 5 0 0 0-.717-.26a5.5 5.5 0 0 0-1.426-.2q-.45 0-.819.086a2.1 2.1 0 0 0-.623.242q-.254.156-.393.374a.9.9 0 0 0-.14.49q0 .294.156.529q.156.234.443.444c.287.21.423.276.696.41q.41.203.926.416q.705.296 1.266.628q.561.333.963.753q.402.418.614.957q.213.538.214 1.253q0 .986-.373 1.656a3 3 0 0 1-1.012 1.085a4.4 4.4 0 0 1-1.487.596q-.85.18-1.79.18a10 10 0 0 1-1.84-.164a5.5 5.5 0 0 1-1.512-.493v-2.63a5.03 5.03 0 0 0 3.237 1.2q.5 0 .872-.09q.373-.09.623-.25q.249-.162.373-.38a1.02 1.02 0 0 0-.074-1.089a2.1 2.1 0 0 0-.537-.5a5.6 5.6 0 0 0-.807-.444a28 28 0 0 0-1.007-.436q-1.377-.575-2.053-1.405t-.676-2.005q0-.92.369-1.582q.368-.662 1.004-1.089a4.5 4.5 0 0 1 1.47-.629a7.5 7.5 0 0 1 1.77-.201m-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z"/>',
  "brand:react": '<path fill="currentColor" d="M14.23 12.004a2.236 2.236 0 0 1-2.235 2.236a2.236 2.236 0 0 1-2.236-2.236a2.236 2.236 0 0 1 2.235-2.236a2.236 2.236 0 0 1 2.236 2.236m2.648-10.69c-1.346 0-3.107.96-4.888 2.622c-1.78-1.653-3.542-2.602-4.887-2.602c-.41 0-.783.093-1.106.278c-1.375.793-1.683 3.264-.973 6.365C1.98 8.917 0 10.42 0 12.004c0 1.59 1.99 3.097 5.043 4.03c-.704 3.113-.39 5.588.988 6.38c.32.187.69.275 1.102.275c1.345 0 3.107-.96 4.888-2.624c1.78 1.654 3.542 2.603 4.887 2.603c.41 0 .783-.09 1.106-.275c1.374-.792 1.683-3.263.973-6.365C22.02 15.096 24 13.59 24 12.004c0-1.59-1.99-3.097-5.043-4.032c.704-3.11.39-5.587-.988-6.38a2.17 2.17 0 0 0-1.092-.278zm-.005 1.09v.006c.225 0 .406.044.558.127c.666.382.955 1.835.73 3.704c-.054.46-.142.945-.25 1.44a23.5 23.5 0 0 0-3.107-.534A24 24 0 0 0 12.769 4.7c1.592-1.48 3.087-2.292 4.105-2.295zm-9.77.02c1.012 0 2.514.808 4.11 2.28c-.686.72-1.37 1.537-2.02 2.442a23 23 0 0 0-3.113.538a15 15 0 0 1-.254-1.42c-.23-1.868.054-3.32.714-3.707c.19-.09.4-.127.563-.132zm4.882 3.05q.684.704 1.36 1.564c-.44-.02-.89-.034-1.345-.034q-.691-.001-1.36.034c.44-.572.895-1.096 1.345-1.565zM12 8.1c.74 0 1.477.034 2.202.093q.61.874 1.183 1.86q.557.961 1.018 1.946c-.308.655-.646 1.31-1.013 1.95c-.38.66-.773 1.288-1.18 1.87a25.6 25.6 0 0 1-4.412.005a27 27 0 0 1-1.183-1.86q-.557-.961-1.018-1.946a25 25 0 0 1 1.013-1.954c.38-.66.773-1.286 1.18-1.868A25 25 0 0 1 12 8.098zm-3.635.254c-.24.377-.48.763-.704 1.16q-.336.585-.635 1.174c-.265-.656-.49-1.31-.676-1.947c.64-.15 1.315-.283 2.015-.386zm7.26 0q1.044.153 2.006.387c-.18.632-.405 1.282-.66 1.933a26 26 0 0 0-1.345-2.32zm3.063.675q.727.226 1.375.498c1.732.74 2.852 1.708 2.852 2.476c-.005.768-1.125 1.74-2.857 2.475c-.42.18-.88.342-1.355.493a24 24 0 0 0-1.1-2.98c.45-1.017.81-2.01 1.085-2.964zm-13.395.004c.278.96.645 1.957 1.1 2.98a23 23 0 0 0-1.086 2.964c-.484-.15-.944-.318-1.37-.5c-1.732-.737-2.852-1.706-2.852-2.474s1.12-1.742 2.852-2.476c.42-.18.88-.342 1.356-.494m11.678 4.28c.265.657.49 1.312.676 1.948c-.64.157-1.316.29-2.016.39a26 26 0 0 0 1.341-2.338zm-9.945.02c.2.392.41.783.64 1.175q.345.586.705 1.143a22 22 0 0 1-2.006-.386c.18-.63.406-1.282.66-1.933zM17.92 16.32c.112.493.2.968.254 1.423c.23 1.868-.054 3.32-.714 3.708c-.147.09-.338.128-.563.128c-1.012 0-2.514-.807-4.11-2.28c.686-.72 1.37-1.536 2.02-2.44c1.107-.118 2.154-.3 3.113-.54zm-11.83.01c.96.234 2.006.415 3.107.532c.66.905 1.345 1.727 2.035 2.446c-1.595 1.483-3.092 2.295-4.11 2.295a1.2 1.2 0 0 1-.553-.132c-.666-.38-.955-1.834-.73-3.703c.054-.46.142-.944.25-1.438zm4.56.64q.661.032 1.345.034q.691.001 1.36-.034c-.44.572-.895 1.095-1.345 1.565q-.684-.706-1.36-1.565"/>',
  "brand:vuedotjs": '<path fill="currentColor" d="M24 1.61h-9.94L12 5.16L9.94 1.61H0l12 20.78ZM12 14.08L5.16 2.23h4.43L12 6.41l2.41-4.18h4.43Z"/>',
  "brand:svelte": '<path fill="currentColor" d="M10.354 21.125a4.44 4.44 0 0 1-4.765-1.767a4.1 4.1 0 0 1-.703-3.107a4 4 0 0 1 .134-.522l.105-.321l.287.21a7.2 7.2 0 0 0 2.186 1.092l.208.063l-.02.208a1.25 1.25 0 0 0 .226.83a1.34 1.34 0 0 0 1.435.533a1.2 1.2 0 0 0 .343-.15l5.59-3.562a1.16 1.16 0 0 0 .524-.778a1.24 1.24 0 0 0-.211-.937a1.34 1.34 0 0 0-1.435-.533a1.2 1.2 0 0 0-.343.15l-2.133 1.36a4 4 0 0 1-1.135.499a4.44 4.44 0 0 1-4.765-1.766a4.1 4.1 0 0 1-.702-3.108a3.86 3.86 0 0 1 1.742-2.582l5.589-3.563a4 4 0 0 1 1.135-.499a4.44 4.44 0 0 1 4.765 1.767a4.1 4.1 0 0 1 .703 3.107a4 4 0 0 1-.134.522l-.105.321l-.286-.21a7.2 7.2 0 0 0-2.187-1.093l-.208-.063l.02-.207a1.25 1.25 0 0 0-.226-.831a1.34 1.34 0 0 0-1.435-.532a1.2 1.2 0 0 0-.343.15L8.62 9.368a1.16 1.16 0 0 0-.524.778a1.24 1.24 0 0 0 .211.937a1.34 1.34 0 0 0 1.435.533a1.2 1.2 0 0 0 .344-.151l2.132-1.36a4 4 0 0 1 1.135-.498a4.44 4.44 0 0 1 4.765 1.766a4.1 4.1 0 0 1 .702 3.108a3.86 3.86 0 0 1-1.742 2.583l-5.589 3.562a4 4 0 0 1-1.135.499m10.358-17.95C18.484-.015 14.082-.96 10.9 1.068L5.31 4.63a6.4 6.4 0 0 0-2.896 4.295a6.75 6.75 0 0 0 .666 4.336a6.4 6.4 0 0 0-.96 2.396a6.83 6.83 0 0 0 1.168 5.167c2.229 3.19 6.63 4.135 9.812 2.108l5.59-3.562a6.4 6.4 0 0 0 2.896-4.295a6.76 6.76 0 0 0-.665-4.336a6.4 6.4 0 0 0 .958-2.396a6.83 6.83 0 0 0-1.167-5.168"/>',
  "brand:angular": '<path fill="currentColor" d="M16.712 17.711H7.288l-1.204 2.916L12 24l5.916-3.373zM14.692 0l7.832 16.855l.814-12.856zM9.308 0L.662 3.999l.814 12.856zm-.405 13.93h6.198L12 6.396z"/>',
  "brand:nodedotjs": '<path fill="currentColor" d="M11.998 24c-.321 0-.641-.084-.922-.247L8.14 22.016c-.438-.245-.224-.332-.08-.383c.585-.203.703-.25 1.328-.604c.065-.037.151-.023.218.017l2.256 1.339a.29.29 0 0 0 .272 0l8.795-5.076a.28.28 0 0 0 .134-.238V6.921a.28.28 0 0 0-.137-.242l-8.791-5.072a.28.28 0 0 0-.271 0L3.075 6.68a.28.28 0 0 0-.139.241v10.15a.27.27 0 0 0 .139.235l2.409 1.392c1.307.654 2.108-.116 2.108-.89V7.787c0-.142.114-.253.256-.253h1.115c.139 0 .255.112.255.253v10.021c0 1.745-.95 2.745-2.604 2.745c-.508 0-.909 0-2.026-.551L2.28 18.675a1.86 1.86 0 0 1-.922-1.604V6.921c0-.659.353-1.275.922-1.603L11.075.236a1.93 1.93 0 0 1 1.848 0l8.794 5.082c.57.329.924.944.924 1.603v10.15a1.86 1.86 0 0 1-.924 1.604l-8.794 5.078c-.28.163-.599.247-.925.247m7.101-10.007c0-1.9-1.284-2.406-3.987-2.763c-2.731-.361-3.009-.548-3.009-1.187c0-.528.235-1.233 2.258-1.233c1.807 0 2.473.389 2.747 1.607a.254.254 0 0 0 .247.199h1.141a.26.26 0 0 0 .186-.081a.26.26 0 0 0 .067-.196c-.177-2.098-1.571-3.076-4.388-3.076c-2.508 0-4.004 1.058-4.004 2.833c0 1.925 1.488 2.457 3.895 2.695c2.88.282 3.103.703 3.103 1.269c0 .983-.789 1.402-2.642 1.402c-2.327 0-2.839-.584-3.011-1.742a.255.255 0 0 0-.253-.215h-1.137a.25.25 0 0 0-.254.253c0 1.482.806 3.248 4.655 3.248c2.788.001 4.386-1.096 4.386-3.013"/>',
  "brand:npm": '<path fill="currentColor" d="M1.763 0C.786 0 0 .786 0 1.763v20.474C0 23.214.786 24 1.763 24h20.474c.977 0 1.763-.786 1.763-1.763V1.763C24 .786 23.214 0 22.237 0zM5.13 5.323l13.837.019l-.009 13.836h-3.464l.01-10.382h-3.456L12.04 19.17H5.113z"/>',
  "brand:pnpm": '<path fill="currentColor" d="M0 0v7.5h7.5V0zm8.25 0v7.5h7.498V0zm8.25 0v7.5H24V0zM2 2h3.5v3.5H2zm8.25 0h3.498v3.5H10.25zm8.25 0H22v3.5h-3.5zM8.25 8.25v7.5h7.498v-7.5zm8.25 0v7.5H24v-7.5zm2 2H22v3.5h-3.5zM0 16.5V24h7.5v-7.5zm8.25 0V24h7.498v-7.5zm8.25 0V24H24v-7.5z"/>',
  "brand:bun": '<path fill="currentColor" d="M12 22.596c6.628 0 12-4.338 12-9.688c0-3.318-2.057-6.248-5.219-7.986c-1.286-.715-2.297-1.357-3.139-1.89C14.058 2.025 13.08 1.404 12 1.404c-1.097 0-2.334.785-3.966 1.821a50 50 0 0 1-2.816 1.697C2.057 6.66 0 9.59 0 12.908c0 5.35 5.372 9.687 12 9.687zM10.599 4.715c.334-.759.503-1.58.498-2.409c0-.145.202-.187.23-.029c.658 2.783-.902 4.162-2.057 4.624c-.124.048-.199-.121-.103-.209a5.8 5.8 0 0 0 1.432-1.977m2.058-.102a5.8 5.8 0 0 0-.782-2.306v-.016c-.069-.123.086-.263.185-.172c1.962 2.111 1.307 4.067.556 5.051c-.082.103-.23-.003-.189-.126a5.85 5.85 0 0 0 .23-2.431m1.776-.561a5.7 5.7 0 0 0-1.612-1.806v-.014c-.112-.085-.024-.274.114-.218c2.595 1.087 2.774 3.18 2.459 4.407a.12.12 0 0 1-.049.071a.11.11 0 0 1-.153-.026a.12.12 0 0 1-.022-.083a5.9 5.9 0 0 0-.737-2.331m-5.087.561c-.617.546-1.282.76-2.063 1c-.117 0-.195-.078-.156-.181c1.752-.909 2.376-1.649 2.999-2.778c0 0 .155-.118.188.085c0 .304-.349 1.329-.968 1.874m4.945 11.237a2.96 2.96 0 0 1-.937 1.553c-.346.346-.8.565-1.286.62a2.18 2.18 0 0 1-1.327-.62a2.96 2.96 0 0 1-.925-1.553a.24.24 0 0 1 .064-.198a.23.23 0 0 1 .193-.069h3.965a.23.23 0 0 1 .19.07c.05.053.073.125.063.197m-5.458-2.176a1.86 1.86 0 0 1-2.384-.245a1.98 1.98 0 0 1-.233-2.447c.207-.319.503-.566.848-.713a1.84 1.84 0 0 1 1.092-.11c.366.075.703.261.967.531a1.98 1.98 0 0 1 .408 2.114a1.93 1.93 0 0 1-.698.869zm8.495.005a1.86 1.86 0 0 1-2.381-.253a1.96 1.96 0 0 1-.547-1.366c0-.384.11-.76.32-1.079c.207-.319.503-.567.849-.713a1.84 1.84 0 0 1 1.093-.108c.367.076.704.262.968.534a1.98 1.98 0 0 1 .4 2.117a1.93 1.93 0 0 1-.702.868"/>',
  "brand:deno": '<path fill="currentColor" d="M1.105 18.02A11.9 11.9 0 0 1 0 12.985q0-.698.078-1.376a12 12 0 0 1 .231-1.34A12 12 0 0 1 4.025 4.02a12 12 0 0 1 5.46-2.771a12 12 0 0 1 3.428-.23c1.452.112 2.825.477 4.077 1.05a12 12 0 0 1 2.78 1.774a12.02 12.02 0 0 1 4.053 7.078A12 12 0 0 1 24 12.985q0 .454-.036.914a12 12 0 0 1-.728 3.305a12 12 0 0 1-2.38 3.875c-1.33 1.357-3.02 1.962-4.43 1.936a4.4 4.4 0 0 1-2.724-1.024c-.99-.853-1.391-1.83-1.53-2.919a5 5 0 0 1 .128-1.518c.105-.38.37-1.116.76-1.437c-.455-.197-1.04-.624-1.226-.829c-.045-.05-.04-.13 0-.183a.155.155 0 0 1 .177-.053c.392.134.869.267 1.372.35c.66.111 1.484.25 2.317.292c2.03.1 4.153-.813 4.812-2.627s.403-3.609-1.96-4.685s-3.454-2.356-5.363-3.128c-1.247-.505-2.636-.205-4.06.582c-3.838 2.121-7.277 8.822-5.69 15.032a.191.191 0 0 1-.315.19a12 12 0 0 1-1.25-1.634a12 12 0 0 1-.769-1.404M11.57 6.087c.649-.051 1.214.501 1.31 1.236c.13.979-.228 1.99-1.41 2.013c-1.01.02-1.315-.997-1.248-1.614c.066-.616.574-1.575 1.35-1.635"/>',
  "brand:rust": '<path fill="currentColor" d="m23.835 11.703l-1.008-.623l-.028-.294l.866-.807a.348.348 0 0 0-.116-.578l-1.106-.414a9 9 0 0 0-.087-.285l.69-.96a.346.346 0 0 0-.226-.544l-1.166-.19a9 9 0 0 0-.14-.261l.49-1.076a.34.34 0 0 0-.028-.336a.35.35 0 0 0-.3-.154l-1.185.041a7 7 0 0 0-.188-.227l.273-1.153a.347.347 0 0 0-.417-.417l-1.153.273l-.228-.188l.041-1.184a.344.344 0 0 0-.49-.328l-1.076.49l-.262-.14l-.19-1.167a.348.348 0 0 0-.545-.226l-.96.69a9 9 0 0 0-.285-.086L14.597.453a.348.348 0 0 0-.578-.116l-.807.867a9 9 0 0 0-.294-.028L12.295.168a.346.346 0 0 0-.59 0l-.623 1.008l-.294.028L9.98.337a.346.346 0 0 0-.578.116l-.414 1.106l-.285.086l-.959-.69a.348.348 0 0 0-.545.226l-.19 1.167a9 9 0 0 0-.262.14l-1.076-.49a.346.346 0 0 0-.49.328l.041 1.184a8 8 0 0 0-.228.187l-1.153-.272a.347.347 0 0 0-.417.417l.271 1.153l-.186.227l-1.184-.042a.346.346 0 0 0-.328.49l.49 1.077a9 9 0 0 0-.14.262l-1.166.19a.348.348 0 0 0-.226.544l.69.958l-.087.286l-1.106.414a.348.348 0 0 0-.116.578l.866.807a9 9 0 0 0-.028.294l-1.008.623a.344.344 0 0 0 0 .59l1.008.623q.012.147.028.294l-.866.807a.346.346 0 0 0 .116.578l1.106.415q.042.144.087.285l-.69.959a.345.345 0 0 0 .227.544l1.166.19q.069.132.14.262l-.49 1.076a.346.346 0 0 0 .328.49l1.183-.041q.093.115.187.227l-.27 1.154a.346.346 0 0 0 .416.417l1.153-.272q.113.096.228.187l-.041 1.184a.344.344 0 0 0 .49.327l1.076-.49q.13.073.262.14l.19 1.167a.348.348 0 0 0 .545.227l.959-.69a9 9 0 0 0 .285.086l.414 1.107a.345.345 0 0 0 .578.115l.808-.865l.294.03l.623 1.006a.347.347 0 0 0 .59 0l.623-1.007q.148-.013.294-.03l.807.866a.348.348 0 0 0 .578-.115l.414-1.107a9 9 0 0 0 .285-.087l.959.69a.345.345 0 0 0 .545-.226l.19-1.166l.262-.14l1.076.49a.347.347 0 0 0 .49-.328l-.041-1.184a7 7 0 0 0 .227-.187l1.153.272a.347.347 0 0 0 .417-.416l-.272-1.155q.095-.112.187-.227l1.184.041a.344.344 0 0 0 .328-.49l-.49-1.076q.072-.13.141-.262l1.166-.19a.348.348 0 0 0 .226-.544l-.69-.959l.087-.285l1.106-.414a.346.346 0 0 0 .116-.579l-.866-.807q.016-.147.028-.294l1.008-.624a.344.344 0 0 0 0-.589zm-6.742 8.355a.714.714 0 0 1 .299-1.396a.714.714 0 1 1-.3 1.396zm-.342-2.314a.65.65 0 0 0-.771.5l-.358 1.669a8.7 8.7 0 0 1-3.619.78a8.7 8.7 0 0 1-3.695-.815L7.95 18.21a.65.65 0 0 0-.772-.5l-1.473.317a9 9 0 0 1-.761-.898h7.167c.081 0 .136-.014.136-.088v-2.536c0-.074-.054-.088-.136-.088h-2.096v-1.608h2.268c.206 0 1.106.059 1.393 1.209c.09.353.288 1.504.424 1.873c.134.413.683 1.238 1.268 1.238h3.572a1 1 0 0 0 .13-.013a9 9 0 0 1-.813.952zm-9.914 2.28a.714.714 0 1 1-.3-1.396a.714.714 0 0 1 .3 1.396M4.117 8.997a.714.714 0 1 1-1.303.58a.714.714 0 0 1 1.304-.58m-.834 1.981l1.534-.682a.65.65 0 0 0 .33-.858l-.316-.715h1.244v5.602H3.567a8.8 8.8 0 0 1-.284-3.348zm6.734-.543V8.784h2.96c.153 0 1.08.177 1.08.87c0 .574-.712.78-1.296.78zm10.757 1.486q0 .329-.024.651h-.9c-.09 0-.127.059-.127.148v.413c0 .973-.548 1.184-1.03 1.238c-.457.052-.964-.191-1.027-.472c-.27-1.518-.72-1.843-1.43-2.403c.882-.56 1.799-1.386 1.799-2.492c0-1.193-.82-1.945-1.377-2.315c-.783-.516-1.65-.62-1.883-.62H5.468a8.77 8.77 0 0 1 4.907-2.77l1.098 1.152a.65.65 0 0 0 .918.02l1.227-1.173a8.78 8.78 0 0 1 6.004 4.276l-.84 1.898a.65.65 0 0 0 .33.859l1.618.718q.042.43.042.872zm-9.3-9.6a.713.713 0 1 1 .984 1.032a.714.714 0 0 1-.984-1.031m8.339 6.71a.71.71 0 0 1 .939-.362a.714.714 0 1 1-.94.364z"/>',
  "brand:go": '<path fill="currentColor" d="M1.811 10.231c-.047 0-.058-.023-.035-.059l.246-.315c.023-.035.081-.058.128-.058h4.172c.046 0 .058.035.035.07l-.199.303c-.023.036-.082.07-.117.07zM.047 11.306c-.047 0-.059-.023-.035-.058l.245-.316c.023-.035.082-.058.129-.058h5.328c.047 0 .07.035.058.07l-.093.28c-.012.047-.058.07-.105.07zm2.828 1.075c-.047 0-.059-.035-.035-.07l.163-.292c.023-.035.07-.07.117-.07h2.337c.047 0 .07.035.07.082l-.023.28c0 .047-.047.082-.082.082zm12.129-2.36c-.736.187-1.239.327-1.963.514c-.176.046-.187.058-.34-.117c-.174-.199-.303-.327-.548-.444c-.737-.362-1.45-.257-2.115.175c-.795.514-1.204 1.274-1.192 2.22c.011.935.654 1.706 1.577 1.835c.795.105 1.46-.175 1.987-.77c.105-.13.198-.27.315-.434H10.47c-.245 0-.304-.152-.222-.35c.152-.362.432-.97.596-1.274a.32.32 0 0 1 .292-.187h4.253c-.023.316-.023.631-.07.947a5 5 0 0 1-.958 2.29c-.841 1.11-1.94 1.8-3.33 1.986c-1.145.152-2.209-.07-3.143-.77c-.865-.655-1.356-1.52-1.484-2.595c-.152-1.274.222-2.419.993-3.424c.83-1.086 1.928-1.776 3.272-2.02c1.098-.2 2.15-.07 3.096.571c.62.41 1.063.97 1.356 1.648c.07.105.023.164-.117.2m3.868 6.461c-1.064-.024-2.034-.328-2.852-1.029a3.67 3.67 0 0 1-1.262-2.255c-.21-1.32.152-2.489.947-3.529c.853-1.122 1.881-1.706 3.272-1.95c1.192-.21 2.314-.095 3.33.595c.923.63 1.496 1.484 1.648 2.605c.198 1.578-.257 2.863-1.344 3.962c-.771.783-1.718 1.273-2.805 1.495c-.315.06-.63.07-.934.106m2.78-4.72c-.011-.153-.011-.27-.034-.387c-.21-1.157-1.274-1.81-2.384-1.554c-1.087.245-1.788.935-2.045 2.033c-.21.912.234 1.835 1.075 2.21c.643.28 1.285.244 1.905-.07c.923-.48 1.425-1.228 1.484-2.233z"/>',
  "brand:kotlin": '<path fill="currentColor" d="M24 24H0V0h24L12 12Z"/>',
  "brand:swift": '<path fill="currentColor" d="m7.508 0l-.86.002q-.362.001-.724.01q-.198.005-.395.015A9 9 0 0 0 4.348.15A5.5 5.5 0 0 0 2.85.645A5.04 5.04 0 0 0 .645 2.848c-.245.48-.4.972-.495 1.5c-.093.52-.122 1.05-.136 1.576a35 35 0 0 0-.012.724L0 7.508v8.984l.002.862q.002.36.012.722c.014.526.043 1.057.136 1.576c.095.528.25 1.02.495 1.5a5.03 5.03 0 0 0 2.205 2.203c.48.244.97.4 1.498.495c.52.093 1.05.124 1.576.138q.362.01.724.01q.43.003.86.002h8.984l.86-.002q.362 0 .724-.01a10.5 10.5 0 0 0 1.578-.138a5.3 5.3 0 0 0 1.498-.495a5.04 5.04 0 0 0 2.203-2.203c.245-.48.4-.972.495-1.5c.093-.52.124-1.05.138-1.576q.01-.361.01-.722q.003-.431.002-.862V7.508l-.002-.86a34 34 0 0 0-.01-.724a10.5 10.5 0 0 0-.138-1.576a5.3 5.3 0 0 0-.495-1.5A5.04 5.04 0 0 0 21.152.645A5.3 5.3 0 0 0 19.654.15a10.5 10.5 0 0 0-1.578-.138a35 35 0 0 0-.722-.01L16.492 0zm6.035 3.41c4.114 2.47 6.545 7.162 5.549 11.131c-.024.093-.05.181-.076.272l.002.001c2.062 2.538 1.5 5.258 1.236 4.745c-1.072-2.086-3.066-1.568-4.088-1.043a7 7 0 0 1-.281.158l-.02.012l-.002.002c-2.115 1.123-4.957 1.205-7.812-.022a12.57 12.57 0 0 1-5.64-4.838c.649.48 1.35.902 2.097 1.252c3.019 1.414 6.051 1.311 8.197-.002C9.651 12.73 7.101 9.67 5.146 7.191a10.6 10.6 0 0 1-1.005-1.384c2.34 2.142 6.038 4.83 7.365 5.576C8.69 8.408 6.208 4.743 6.324 4.86c4.436 4.47 8.528 6.996 8.528 6.996c.154.085.27.154.36.213q.128-.322.224-.668c.708-2.588-.09-5.548-1.893-7.992z"/>',
  "brand:php": '<path fill="currentColor" d="M7.01 10.207h-.944l-.515 2.648h.838q.834 0 1.242-.314q.408-.315.55-1.049q.137-.705-.124-.995q-.262-.29-1.047-.29M12 5.688C5.373 5.688 0 8.514 0 12s5.373 6.313 12 6.313S24 15.486 24 12s-5.373-6.312-12-6.312m-3.26 7.451c-.261.25-.575.438-.917.551q-.505.163-1.285.164H5.357l-.327 1.681H3.652l1.23-6.326h2.65q1.195 0 1.744.628q.549.627.33 1.752a2.8 2.8 0 0 1-.305.847q-.215.383-.561.703m4.024.715l.543-2.799q.094-.478-.068-.651q-.16-.174-.687-.174H11.46l-.704 3.625H9.388l1.23-6.327h1.367l-.327 1.682h1.218q1.15 0 1.586.401c.436.401.378.7.263 1.299l-.572 2.944zm7.597-2.265a2.8 2.8 0 0 1-.305.847q-.214.383-.561.703a2.44 2.44 0 0 1-.917.551q-.504.163-1.286.164h-1.18l-.327 1.682h-1.378l1.23-6.326h2.649q1.195 0 1.744.628q.55.626.331 1.751m-2.595-1.382h-.943l-.516 2.648h.838q.835 0 1.242-.314q.407-.315.551-1.049q.137-.705-.125-.995c-.262-.29-.524-.29-1.047-.29"/>',
  "brand:ruby": '<path fill="currentColor" d="M20.156.083c3.033.525 3.893 2.598 3.829 4.77L24 4.822L22.635 22.71L4.89 23.926h.016C3.433 23.864.15 23.729 0 19.139l1.645-3l2.819 6.586l.503 1.172l2.805-9.144l-.03.007l.016-.03l9.255 2.956l-1.396-5.431l-.99-3.9l8.82-.569l-.615-.51L16.5 2.114L20.159.073zM5.13 5.073c3.561-3.533 8.157-5.621 9.922-3.84c1.762 1.777-.105 6.105-3.673 9.636c-3.563 3.532-8.103 5.734-9.864 3.957c-1.766-1.777.045-6.217 3.612-9.75z"/>',
  "brand:openjdk": '<path fill="currentColor" d="M11.915 0L11.7.215C9.515 2.4 7.47 6.39 6.046 10.483c-1.064 1.024-3.633 2.81-3.711 3.551c-.093.87 1.746 2.611 1.55 3.235c-.198.625-1.304 1.408-1.014 1.939c.1.188.823.011 1.277-.491a13.4 13.4 0 0 0-.017 2.14c.076.906.27 1.668.643 2.232c.372.563.956.911 1.667.911c.397 0 .727-.114 1.024-.264c.298-.149.571-.33.91-.5c.68-.34 1.634-.666 3.53-.604c1.903.062 2.872.39 3.559.704s1.15.664 1.925.664c.767 0 1.395-.336 1.807-.9c.412-.563.631-1.33.72-2.24c.06-.623.055-1.32 0-2.066c.454.45 1.117.604 1.213.424c.29-.53-.816-1.314-1.013-1.937c-.198-.624 1.642-2.366 1.549-3.236c-.08-.748-2.707-2.568-3.748-3.586C16.428 6.374 14.308 2.394 12.13.215zm.175 6.038a2.95 2.95 0 0 1 2.943 2.942a2.95 2.95 0 0 1-2.943 2.943A2.95 2.95 0 0 1 9.148 8.98a2.95 2.95 0 0 1 2.942-2.942M8.685 7.983a3.5 3.5 0 0 0-.145.997c0 1.951 1.6 3.55 3.55 3.55s3.55-1.598 3.55-3.55q-.002-.495-.132-.951q.502.143.915.336a43 43 0 0 1 2.042 5.829c.678 2.545 1.01 4.92.846 6.607c-.082.844-.29 1.51-.606 1.94c-.315.431-.713.651-1.315.651c-.593 0-.932-.27-1.673-.61c-.741-.338-1.825-.694-3.792-.758c-1.974-.064-3.073.293-3.821.669c-.375.188-.659.373-.911.5s-.466.2-.752.2c-.53 0-.876-.209-1.16-.64c-.285-.43-.474-1.101-.545-1.948c-.141-1.693.176-4.069.823-6.614a43 43 0 0 1 1.934-5.783c.348-.167.749-.31 1.192-.425m-3.382 4.362a.2.2 0 0 1 .13.031c-.166.56-.323 1.116-.463 1.665a34 34 0 0 0-.547 2.555a4 4 0 0 0-.2-.39c-.58-1.012-.914-1.642-1.16-2.08c.315-.24 1.679-1.755 2.24-1.781m13.394.01c.562.027 1.926 1.543 2.24 1.783c-.246.438-.58 1.068-1.16 2.08a4 4 0 0 0-.163.309a32 32 0 0 0-.562-2.49a41 41 0 0 0-.482-1.652a.2.2 0 0 1 .127-.03"/>',
  "brand:linux": '<path fill="currentColor" d="M12.504 0q-.232 0-.48.021c-4.226.333-3.105 4.807-3.17 6.298c-.076 1.092-.3 1.953-1.05 3.02c-.885 1.051-2.127 2.75-2.716 4.521c-.278.832-.41 1.684-.287 2.489a.4.4 0 0 0-.11.135c-.26.268-.45.6-.663.839c-.199.199-.485.267-.797.4c-.313.136-.658.269-.864.68c-.09.189-.136.394-.132.602c0 .199.027.4.055.536c.058.399.116.728.04.97c-.249.68-.28 1.145-.106 1.484c.174.334.535.47.94.601c.81.2 1.91.135 2.774.6c.926.466 1.866.67 2.616.47c.526-.116.97-.464 1.208-.946c.587-.003 1.23-.269 2.26-.334c.699-.058 1.574.267 2.577.2c.025.134.063.198.114.333l.003.003c.391.778 1.113 1.132 1.884 1.071s1.592-.536 2.257-1.306c.631-.765 1.683-1.084 2.378-1.503c.348-.199.629-.469.649-.853c.023-.4-.2-.811-.714-1.376v-.097l-.003-.003c-.17-.2-.25-.535-.338-.926c-.085-.401-.182-.786-.492-1.046h-.003c-.059-.054-.123-.067-.188-.135a.36.36 0 0 0-.19-.064c.431-1.278.264-2.55-.173-3.694c-.533-1.41-1.465-2.638-2.175-3.483c-.796-1.005-1.576-1.957-1.56-3.368c.026-2.152.236-6.133-3.544-6.139m.529 3.405h.013c.213 0 .396.062.584.198c.19.135.33.332.438.533c.105.259.158.459.166.724c0-.02.006-.04.006-.06v.105l-.004-.021l-.004-.024a1.8 1.8 0 0 1-.15.706a.95.95 0 0 1-.213.335a1 1 0 0 0-.088-.042c-.104-.045-.198-.064-.284-.133a1.3 1.3 0 0 0-.22-.066c.05-.06.146-.133.183-.198q.08-.193.088-.402v-.02a1.2 1.2 0 0 0-.061-.4c-.045-.134-.101-.2-.183-.333c-.084-.066-.167-.132-.267-.132h-.016c-.093 0-.176.03-.262.132a.8.8 0 0 0-.205.334a1.2 1.2 0 0 0-.09.4v.019q.002.134.02.267c-.193-.067-.438-.135-.607-.202a2 2 0 0 1-.018-.2v-.02a1.8 1.8 0 0 1 .15-.768a1.08 1.08 0 0 1 .43-.533a1 1 0 0 1 .594-.2zm-2.962.059h.036c.142 0 .27.048.399.135c.146.129.264.288.344.465c.09.199.14.4.153.667v.004c.007.134.006.2-.002.266v.08c-.03.007-.056.018-.083.024c-.152.055-.274.135-.393.2q.018-.136.003-.267v-.015c-.012-.133-.04-.2-.082-.333a.6.6 0 0 0-.166-.267a.25.25 0 0 0-.183-.064h-.021c-.071.006-.13.04-.186.132a.55.55 0 0 0-.12.27a1 1 0 0 0-.023.33v.015c.012.135.037.2.08.334c.046.134.098.2.166.268q.014.014.034.024c-.07.057-.117.07-.176.136a.3.3 0 0 1-.131.068a2.6 2.6 0 0 1-.275-.402a1.8 1.8 0 0 1-.155-.667a1.8 1.8 0 0 1 .08-.668a1.4 1.4 0 0 1 .283-.535c.128-.133.26-.2.418-.2m1.37 1.706c.332 0 .733.065 1.216.399c.293.2.523.269 1.052.468h.003c.255.136.405.266.478.399v-.131a.57.57 0 0 1 .016.47c-.123.31-.516.643-1.063.842v.002c-.268.135-.501.333-.775.465c-.276.135-.588.292-1.012.267a1.1 1.1 0 0 1-.448-.067a4 4 0 0 1-.322-.198c-.195-.135-.363-.332-.612-.465v-.005h-.005c-.4-.246-.616-.512-.686-.71q-.104-.403.193-.6c.224-.135.38-.271.483-.336c.104-.074.143-.102.176-.131h.002v-.003c.169-.202.436-.47.839-.601c.139-.036.294-.065.466-.065zm2.8 2.142c.358 1.417 1.196 3.475 1.735 4.473c.286.534.855 1.659 1.102 3.024c.156-.005.33.018.513.064c.646-1.671-.546-3.467-1.089-3.966c-.22-.2-.232-.335-.123-.335c.59.534 1.365 1.572 1.646 2.757c.13.535.16 1.104.021 1.67c.067.028.135.06.205.067c1.032.534 1.413.938 1.23 1.537v-.043c-.06-.003-.12 0-.18 0h-.016c.151-.467-.182-.825-1.065-1.224c-.915-.4-1.646-.336-1.77.465c-.008.043-.013.066-.018.135c-.068.023-.139.053-.209.064c-.43.268-.662.669-.793 1.187c-.13.533-.17 1.156-.205 1.869v.003c-.02.334-.17.838-.319 1.35c-1.5 1.072-3.58 1.538-5.348.334a2.7 2.7 0 0 0-.402-.533a1.5 1.5 0 0 0-.275-.333c.182 0 .338-.03.465-.067a.62.62 0 0 0 .314-.334c.108-.267 0-.697-.345-1.163s-.931-.995-1.788-1.521c-.63-.4-.986-.87-1.15-1.396c-.165-.534-.143-1.085-.015-1.645c.245-1.07.873-2.11 1.274-2.763c.107-.065.037.135-.408.974c-.396.751-1.14 2.497-.122 3.854a8.1 8.1 0 0 1 .647-2.876c.564-1.278 1.743-3.504 1.836-5.268c.048.036.217.135.289.202c.218.133.38.333.59.465c.21.201.477.335.876.335q.058.005.11.006c.412 0 .73-.134.997-.268c.29-.134.52-.334.74-.4h.005c.467-.135.835-.402 1.044-.7zm2.185 8.958c.037.6.343 1.245.882 1.377c.588.134 1.434-.333 1.791-.765l.211-.01c.315-.007.577.01.847.268l.003.003c.208.199.305.53.391.876c.085.4.154.78.409 1.066c.486.527.645.906.636 1.14l.003-.007v.018l-.003-.012c-.015.262-.185.396-.498.595c-.63.401-1.746.712-2.457 1.57c-.618.737-1.37 1.14-2.036 1.191c-.664.053-1.237-.2-1.574-.898l-.005-.003c-.21-.4-.12-1.025.056-1.69c.176-.668.428-1.344.463-1.897c.037-.714.076-1.335.195-1.814c.12-.465.308-.797.641-.984l.045-.022zm-10.814.049h.01q.08 0 .157.014c.376.055.706.333 1.023.752l.91 1.664l.003.003c.243.533.754 1.064 1.189 1.637c.434.598.77 1.131.729 1.57v.006c-.057.744-.48 1.148-1.125 1.294c-.645.135-1.52.002-2.395-.464c-.968-.536-2.118-.469-2.857-.602q-.553-.1-.723-.4c-.11-.2-.113-.602.123-1.23v-.004l.002-.003c.117-.334.03-.752-.027-1.118c-.055-.401-.083-.71.043-.94c.16-.334.396-.4.69-.533c.294-.135.64-.202.915-.47h.002v-.002c.256-.268.445-.601.668-.838c.19-.201.38-.336.663-.336m7.159-9.074c-.435.201-.945.535-1.488.535c-.542 0-.97-.267-1.28-.466c-.154-.134-.28-.268-.373-.335c-.164-.134-.144-.333-.074-.333c.109.016.129.134.199.2c.096.066.215.2.36.333c.292.2.68.467 1.167.467c.485 0 1.053-.267 1.398-.466c.195-.135.445-.334.648-.467c.156-.136.149-.267.279-.267c.128.016.034.134-.147.332a8 8 0 0 1-.69.468zm-1.082-1.583V5.64c-.006-.02.013-.042.029-.05c.074-.043.18-.027.26.004c.063 0 .16.067.15.135c-.006.049-.085.066-.135.066c-.055 0-.092-.043-.141-.068c-.052-.018-.146-.008-.163-.065m-.551 0c-.02.058-.113.049-.166.066c-.047.025-.086.068-.14.068c-.05 0-.13-.02-.136-.068c-.01-.066.088-.133.15-.133c.08-.031.184-.047.259-.005c.019.009.036.03.03.05v.02h.003z"/>',
  "brand:ubuntu": '<path fill="currentColor" d="M17.61.455a3.41 3.41 0 0 0-3.41 3.41a3.41 3.41 0 0 0 3.41 3.41a3.41 3.41 0 0 0 3.41-3.41a3.41 3.41 0 0 0-3.41-3.41M12.92.8C8.923.777 5.137 2.941 3.148 6.451a5 5 0 0 1 .26-.007a4.9 4.9 0 0 1 2.585.737A8.32 8.32 0 0 1 12.688 3.6A4.94 4.94 0 0 1 13.723.834A11 11 0 0 0 12.92.8m9.226 4.994a4.9 4.9 0 0 1-1.918 2.246a8.36 8.36 0 0 1-.273 8.303a4.9 4.9 0 0 1 1.632 2.54a11.16 11.16 0 0 0 .559-13.089M3.41 7.932A3.41 3.41 0 0 0 0 11.342a3.41 3.41 0 0 0 3.41 3.409a3.41 3.41 0 0 0 3.41-3.41a3.41 3.41 0 0 0-3.41-3.41zm2.027 7.866a4.9 4.9 0 0 1-2.915.358a11.1 11.1 0 0 0 7.991 6.698a11.2 11.2 0 0 0 2.422.249a4.88 4.88 0 0 1-.999-2.85a9 9 0 0 1-.836-.136a8.3 8.3 0 0 1-5.663-4.32zm11.405.928a3.41 3.41 0 0 0-3.41 3.41a3.41 3.41 0 0 0 3.41 3.41a3.41 3.41 0 0 0 3.41-3.41a3.41 3.41 0 0 0-3.41-3.41"/>',
  "brand:debian": '<path fill="currentColor" d="M13.88 12.685c-.4 0 .08.2.601.28c.14-.1.27-.22.39-.33a3 3 0 0 1-.99.05m2.14-.53c.23-.33.4-.69.47-1.06c-.06.27-.2.5-.33.73c-.75.47-.07-.27 0-.56c-.8 1.01-.11.6-.14.89m.781-2.05c.05-.721-.14-.501-.2-.221c.07.04.13.5.2.22M12.38.31c.2.04.45.07.42.12c.23-.05.28-.1-.43-.12m.43.12l-.15.03l.14-.01V.43m6.633 9.944c.02.64-.2.95-.38 1.5l-.35.181c-.28.54.03.35-.17.78c-.44.39-1.34 1.22-1.62 1.301c-.201 0 .14-.25.19-.34c-.591.4-.481.6-1.371.85l-.03-.06c-2.221 1.04-5.303-1.02-5.253-3.842c-.03.17-.07.13-.12.2a3.55 3.55 0 0 1 2.001-3.501a3.36 3.36 0 0 1 3.732.48a3.34 3.34 0 0 0-2.721-1.3c-1.18.01-2.281.76-2.651 1.57c-.6.38-.67 1.47-.93 1.661c-.361 2.601.66 3.722 2.38 5.042c.27.19.08.21.12.35a4.7 4.7 0 0 1-1.53-1.16c.23.33.47.66.8.91c-.55-.18-1.27-1.3-1.48-1.35c.93 1.66 3.78 2.921 5.261 2.3a6.2 6.2 0 0 1-2.33-.28c-.33-.16-.77-.51-.7-.57a5.802 5.803 0 0 0 5.902-.84c.44-.35.93-.94 1.07-.95c-.2.32.04.16-.12.44c.44-.72-.2-.3.46-1.24l.24.33c-.09-.6.74-1.321.66-2.262c.19-.3.2.3 0 .97c.29-.74.08-.85.15-1.46c.08.2.18.42.23.63c-.18-.7.2-1.2.28-1.6c-.09-.05-.28.3-.32-.53c0-.37.1-.2.14-.28c-.08-.05-.26-.32-.38-.861c.08-.13.22.33.34.34c-.08-.42-.2-.75-.2-1.08c-.34-.68-.12.1-.4-.3c-.34-1.091.3-.25.34-.74c.54.77.84 1.96.981 2.46c-.1-.6-.28-1.2-.49-1.76c.16.07-.26-1.241.21-.37A7.82 7.82 0 0 0 17.702 1.6c.18.17.42.39.33.42c-.75-.45-.62-.48-.73-.67c-.61-.25-.65.02-1.06 0C15.082.73 14.862.8 13.8.4l.05.23c-.77-.25-.9.1-1.73 0c-.05-.04.27-.14.53-.18c-.741.1-.701-.14-1.431.03c.17-.13.36-.21.55-.32c-.6.04-1.44.35-1.18.07C9.6.68 7.847 1.3 6.867 2.22L6.838 2c-.45.54-1.96 1.611-2.08 2.311l-.131.03c-.23.4-.38.85-.57 1.261c-.3.52-.45.2-.4.28c-.6 1.22-.9 2.251-1.16 3.102c.18.27 0 1.65.07 2.76c-.3 5.463 3.84 10.776 8.363 12.006c.67.23 1.65.23 2.49.25c-.99-.28-1.12-.15-2.08-.49c-.7-.32-.85-.7-1.34-1.13l.2.35c-.971-.34-.57-.42-1.361-.67l.21-.27c-.31-.03-.83-.53-.97-.81l-.34.01c-.41-.501-.63-.871-.61-1.161l-.111.2c-.13-.21-1.52-1.901-.8-1.511c-.13-.12-.31-.2-.5-.55l.14-.17c-.35-.44-.64-1.02-.62-1.2c.2.24.32.3.45.33c-.88-2.172-.93-.12-1.601-2.202l.15-.02c-.1-.16-.18-.34-.26-.51l.06-.6c-.63-.74-.18-3.102-.09-4.402c.07-.54.53-1.1.88-1.981l-.21-.04c.4-.71 2.341-2.872 3.241-2.761c.43-.55-.09 0-.18-.14c.96-.991 1.26-.7 1.901-.88c.7-.401-.6.16-.27-.151c1.2-.3.85-.7 2.421-.85c.16.1-.39.14-.52.26c1-.49 3.151-.37 4.562.27c1.63.77 3.461 3.011 3.531 5.132l.08.02c-.04.85.13 1.821-.17 2.711l.2-.42M9.54 13.236l-.05.28c.26.35.47.73.8 1.01c-.24-.47-.42-.66-.75-1.3m.62-.02c-.14-.15-.22-.34-.31-.52c.08.32.26.6.43.88zm10.945-2.382l-.07.15c-.1.76-.34 1.511-.69 2.212c.4-.73.65-1.541.75-2.362M12.45.12c.27-.1.66-.05.95-.12c-.37.03-.74.05-1.1.1zM3.006 5.142c.07.57-.43.8.11.42c.3-.66-.11-.18-.1-.42m-.64 2.661c.12-.39.15-.62.2-.84c-.35.44-.17.53-.2.83"/>',
  "brand:apple": '<path fill="currentColor" d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04c-2.04.027-3.91 1.183-4.961 3.014c-2.117 3.675-.546 9.103 1.519 12.09c1.013 1.454 2.208 3.09 3.792 3.039c1.52-.065 2.09-.987 3.935-.987c1.831 0 2.35.987 3.96.948c1.637-.026 2.676-1.48 3.676-2.948c1.156-1.688 1.636-3.325 1.662-3.415c-.039-.013-3.182-1.221-3.22-4.857c-.026-3.04 2.48-4.494 2.597-4.559c-1.429-2.09-3.623-2.324-4.39-2.376c-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83c-1.207.052-2.662.805-3.532 1.818c-.78.896-1.454 2.338-1.273 3.714c1.338.104 2.715-.688 3.559-1.701"/>',
  "brand:android": '<path fill="currentColor" d="M18.44 5.559q-1.015 1.748-2.028 3.498q-.055-.023-.111-.043a12.1 12.1 0 0 0-8.68.033C7.537 8.897 5.868 6.026 5.6 5.56a1 1 0 0 0-.141-.19a1.104 1.104 0 0 0-1.768 1.298c1.947 3.37-.096-.216 1.948 3.36c.017.03-.495.263-1.393 1.017C2.9 12.176.452 14.772 0 18.99h24a11.7 11.7 0 0 0-.746-3.068a12.1 12.1 0 0 0-2.74-4.184a12 12 0 0 0-2.131-1.687c.66-1.122 1.312-2.256 1.965-3.385a1.11 1.11 0 0 0-.008-1.12a1.1 1.1 0 0 0-.852-.532c-.522-.054-.939.313-1.049.545m-.04 8.46c.395.593.324 1.331-.156 1.65c-.48.32-1.188.1-1.582-.493s-.324-1.33.156-1.65c.473-.316 1.182-.11 1.582.494m-11.193-.492c.48.32.55 1.058.156 1.65c-.394.593-1.103.815-1.584.495c-.48-.32-.55-1.058-.156-1.65c.4-.603 1.109-.811 1.584-.495"/>',
  "brand:windows": '<path fill="currentColor" d="M0 0h11.377v11.372H0Zm12.623 0H24v11.372H12.623ZM0 12.623h11.377V24H0Zm12.623 0H24V24H12.623"/>',
  "brand:google": '<path fill="currentColor" d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133c-1.147 1.147-2.933 2.4-6.053 2.4c-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0C5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36c2.16-2.16 2.84-5.213 2.84-7.667c0-.76-.053-1.467-.173-2.053z"/>',
  "brand:googlechrome": '<path fill="currentColor" d="M12 0C8.21 0 4.831 1.757 2.632 4.501l3.953 6.848A5.454 5.454 0 0 1 12 6.545h10.691A12 12 0 0 0 12 0M1.931 5.47A11.94 11.94 0 0 0 0 12c0 6.012 4.42 10.991 10.189 11.864l3.953-6.847a5.45 5.45 0 0 1-6.865-2.29zm13.342 2.166a5.446 5.446 0 0 1 1.45 7.09l.002.001h-.002l-5.344 9.257q.309.015.621.016c6.627 0 12-5.373 12-12c0-1.54-.29-3.011-.818-4.364zM12 16.364a4.364 4.364 0 1 1 0-8.728a4.364 4.364 0 0 1 0 8.728"/>',
  "brand:firefox": '<path fill="currentColor" d="M20.452 3.445a11 11 0 0 0-2.482-1.908C16.944.997 15.098.093 12.477.032q-1.1-.026-2.174.144c-.72.114-1.398.292-2.118.56c-1.017.377-1.996.975-2.574 1.554c.583-.349 1.476-.733 2.55-.992a10.1 10.1 0 0 1 3.729-.167c2.341.34 4.178 1.381 5.48 2.625a8 8 0 0 1 1.298 1.587c1.468 2.382 1.33 5.376.184 7.142c-.85 1.312-2.67 2.544-4.37 2.53c-.583-.023-1.438-.152-2.25-.566c-2.629-1.343-3.021-4.688-1.118-6.306c-.632-.136-1.82.13-2.646 1.363c-.742 1.107-.7 2.816-.242 4.028a6.5 6.5 0 0 1-.59-1.895a7.7 7.7 0 0 1 .416-3.845A8.2 8.2 0 0 1 9.45 5.399c.896-1.069 1.908-1.72 2.75-2.005c-.54-.471-1.411-.738-2.421-.767C8.31 2.583 6.327 3.061 4.7 4.41a8.2 8.2 0 0 0-1.976 2.414c-.455.836-.691 1.659-.697 1.678c.122-1.445.704-2.994 1.248-4.055c-.79.413-1.827 1.668-2.41 3.042C.095 9.37-.2 11.608.14 13.989c.966 5.668 5.9 9.982 11.843 9.982C18.62 23.971 24 18.591 24 11.956a11.93 11.93 0 0 0-3.548-8.511"/>',
  "brand:safari": '<path fill="currentColor" d="M12 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12a12 12 0 0 0 12-12A12 12 0 0 0 12 0m-.004.953h.006c.063 0 .113.05.113.113v1.842c0 .063-.05.113-.113.113h-.006a.11.11 0 0 1-.113-.113V1.066c0-.063.05-.113.113-.113m-.941.041a.115.115 0 0 1 .11.104l.077.918a.11.11 0 0 1-.101.12h-.01a.11.11 0 0 1-.12-.1l-.08-.919a.11.11 0 0 1 .102-.12h.01zm1.892 0h.018a.113.113 0 0 1 .103.121l-.08.92a.11.11 0 0 1-.12.102h-.009a.11.11 0 0 1-.101-.121l.078-.92a.11.11 0 0 1 .111-.102m-2.838.123a.11.11 0 0 1 .106.092l.32 1.818c.01.06-.03.119-.09.13l-.01.001a.11.11 0 0 1-.128-.09l-.32-1.818a.11.11 0 0 1 .09-.129l.01-.002zm3.784.002h.021l.008.002c.061.01.102.07.092.131l-.32 1.814a.11.11 0 0 1-.132.09h-.005a.113.113 0 0 1-.092-.13l.32-1.815a.11.11 0 0 1 .108-.092m-4.715.203c.048.002.09.035.103.084l.239.893a.11.11 0 0 1-.079.139l-.005.001a.114.114 0 0 1-.14-.08l-.237-.894a.11.11 0 0 1 .078-.137l.006-.002a.1.1 0 0 1 .035-.004m5.644 0a.1.1 0 0 1 .033.004l.006.002c.06.016.097.079.08.139l-.24.892a.11.11 0 0 1-.137.08l-.005-.002a.114.114 0 0 1-.08-.138l.24-.893a.11.11 0 0 1 .103-.084m-6.562.285a.11.11 0 0 1 .107.073L9 3.42a.107.107 0 0 1-.064.139l-.012.005a.11.11 0 0 1-.14-.066L8.15 1.76a.11.11 0 0 1 .065-.14l.014-.005a.1.1 0 0 1 .03-.008zm7.469.002q.021 0 .042.006l.012.006c.057.02.087.082.067.139l-.633 1.738a.11.11 0 0 1-.14.066l-.013-.003A.11.11 0 0 1 15 3.42l.633-1.738a.11.11 0 0 1 .096-.073m-8.352.366a.11.11 0 0 1 .105.064l.393.838a.11.11 0 0 1-.055.148l-.008.004a.11.11 0 0 1-.146-.054l-.395-.838a.11.11 0 0 1 .055-.149l.008-.004a.1.1 0 0 1 .043-.01zm9.246 0a.1.1 0 0 1 .043.01l.006.003a.11.11 0 0 1 .053.149l-.391.838a.11.11 0 0 1-.148.054l-.006-.002a.11.11 0 0 1-.055-.148l.393-.84a.11.11 0 0 1 .105-.064m-10.092.44c.04-.002.08.018.102.056l.922 1.597a.113.113 0 0 1-.041.155l-.006.002a.113.113 0 0 1-.154-.041l-.922-1.598a.113.113 0 0 1 .04-.154l.007-.002a.1.1 0 0 1 .052-.016zm10.94.001a.1.1 0 0 1 .052.014l.004.002a.114.114 0 0 1 .041.156l-.923 1.596a.114.114 0 0 1-.157.04l-.004-.001a.11.11 0 0 1-.04-.155l.925-1.595a.11.11 0 0 1 .102-.057M5.729 2.93a.11.11 0 0 1 .093.047l.532.753a.114.114 0 0 1-.028.159l-.004.002a.114.114 0 0 1-.158-.028l-.531-.752a.114.114 0 0 1 .027-.158l.006-.002a.1.1 0 0 1 .063-.021m12.542 0a.1.1 0 0 1 .063.02l.006.003a.11.11 0 0 1 .027.156l-.531.756a.11.11 0 0 1-.156.028l-.006-.004a.11.11 0 0 1-.028-.157l.532-.755a.11.11 0 0 1 .093-.047m.747.578a.1.1 0 0 1 .08.027l.006.004c.047.04.053.111.013.158L17.932 5.11a.11.11 0 0 1-.157.016l-.005-.006a.11.11 0 0 1-.014-.156l1.185-1.414a.1.1 0 0 1 .077-.041zM4.984 3.51a.1.1 0 0 1 .077.039L6.244 4.96a.11.11 0 0 1-.014.158l-.003.004a.11.11 0 0 1-.159-.014L4.883 3.697a.11.11 0 0 1 .013-.158l.006-.004a.1.1 0 0 1 .082-.025m-.714.64q.042 0 .076.032l.658.66a.107.107 0 0 1 0 .152l-.01.01a.107.107 0 0 1-.152 0l-.66-.658a.11.11 0 0 1 0-.155l.01-.01a.1.1 0 0 1 .078-.03zm15.462 0q.043 0 .077.032l.007.007a.11.11 0 0 1 0 .155l-.658.66a.11.11 0 0 1-.154 0l-.008-.008a.11.11 0 0 1 0-.154l.658-.66a.1.1 0 0 1 .078-.032m.707.66c.038 0 .071.02.092.075a.11.11 0 0 1-.023.117l-7.606 8.08c-3.084 2.024-6.149 4.04-9.222 6.05c-.078.051-.17.082-.211-.028a.11.11 0 0 1 .023-.118l7.594-8.08a8381 8381 0 0 1 9.234-6.049a.25.25 0 0 1 .12-.046zm-16.824.045a.1.1 0 0 1 .08.026l1.416 1.187a.11.11 0 0 1 .014.157l-.006.005a.11.11 0 0 1-.156.014L3.549 5.057a.11.11 0 0 1-.014-.155l.006-.007a.1.1 0 0 1 .074-.04m17.336.756c.036 0 .072.017.094.05l.004.003a.114.114 0 0 1-.028.158l-.753.53a.11.11 0 0 1-.157-.028l-.004-.004a.114.114 0 0 1 .028-.158l.754-.53a.1.1 0 0 1 .062-.02zm-17.904.002q.031 0 .06.02l.76.531c.05.035.06.103.026.152l-.006.01a.11.11 0 0 1-.153.026l-.76-.532a.11.11 0 0 1-.025-.152l.006-.01a.11.11 0 0 1 .092-.045m-.512.803q.027 0 .053.016l1.596.923a.11.11 0 0 1 .04.153l-.003.006a.11.11 0 0 1-.153.04L2.473 6.63a.11.11 0 0 1-.041-.152l.004-.006a.11.11 0 0 1 .1-.055zm18.932 0a.11.11 0 0 1 .1.055l.001.004a.113.113 0 0 1-.04.154l-1.596.926a.113.113 0 0 1-.155-.041l-.002-.004a.113.113 0 0 1 .041-.155l1.596-.925a.1.1 0 0 1 .055-.014m-19.373.846q.021 0 .043.01l.838.392a.11.11 0 0 1 .052.147l-.004.01a.11.11 0 0 1-.146.052l-.838-.393a.11.11 0 0 1-.053-.146l.004-.01a.11.11 0 0 1 .104-.062m19.81.002a.11.11 0 0 1 .106.062l.002.008a.11.11 0 0 1-.053.146l-.838.393a.11.11 0 0 1-.146-.053l-.004-.008a.11.11 0 0 1 .052-.146l.838-.393a.1.1 0 0 1 .043-.01zm-20.183.88q.02 0 .043.006l1.732.631a.11.11 0 0 1 .067.145l-.002.006a.11.11 0 0 1-.143.066l-1.732-.63a.113.113 0 0 1-.069-.145l.002-.004a.12.12 0 0 1 .102-.074zm20.549 0a.11.11 0 0 1 .11.075l.003.004a.115.115 0 0 1-.069.146l-1.732.629a.11.11 0 0 1-.145-.066l-.001-.006a.113.113 0 0 1 .068-.145l1.732-.63a.1.1 0 0 1 .034-.006zm-20.836.909a.1.1 0 0 1 .033.004l.892.24c.06.016.096.077.08.137l-.002.007a.11.11 0 0 1-.136.079l-.895-.239a.113.113 0 0 1-.078-.138l.002-.006a.11.11 0 0 1 .104-.084m21.13.002a.115.115 0 0 1 .106.084v.004a.11.11 0 0 1-.078.138l-.893.239a.11.11 0 0 1-.138-.079v-.005a.11.11 0 0 1 .078-.14l.892-.237a.1.1 0 0 1 .033-.004m-21.335.93l.023.001l1.814.323a.11.11 0 0 1 .09.13v.006a.11.11 0 0 1-.13.09l-1.815-.322a.113.113 0 0 1-.092-.131l.002-.006a.11.11 0 0 1 .108-.092zm21.519.001h.022c.052.002.1.038.109.092v.006c.01.062-.03.12-.092.13l-1.814.321a.113.113 0 0 1-.131-.092v-.005a.113.113 0 0 1 .092-.131zm-21.644.944h.011l.922.084a.11.11 0 0 1 .102.119l-.002.01a.11.11 0 0 1-.121.1l-.922-.083a.11.11 0 0 1-.1-.12v-.009a.11.11 0 0 1 .11-.101m21.779.002h.012a.11.11 0 0 1 .11.101v.008a.11.11 0 0 1-.1.121l-.923.08a.11.11 0 0 1-.12-.101v-.008a.11.11 0 0 1 .1-.121l.92-.08zm-11.82.73L6.091 16.95c2.02-1.324 4.039-2.646 6.066-3.976l-1.095-1.31zm11.87.219c.063 0 .114.05.114.113v.004c0 .063-.05.113-.113.113l-1.844.004a.113.113 0 0 1-.113-.113v-.004c0-.063.05-.113.113-.113zm-21.869.002h1.844c.062 0 .112.05.112.111v.008c0 .062-.05.111-.112.111H1.064a.11.11 0 0 1-.11-.111v-.008a.11.11 0 0 1 .11-.111m.952.875h.011a.11.11 0 0 1 .11.101v.006a.11.11 0 0 1-.102.121l-.922.08a.11.11 0 0 1-.119-.101l-.002-.006a.11.11 0 0 1 .102-.121zm19.955 0h.011l.922.08a.11.11 0 0 1 .102.119v.008a.11.11 0 0 1-.121.101l-.922-.08a.11.11 0 0 1-.102-.119v-.008a.11.11 0 0 1 .11-.101m-18.924.705c.053.001.098.04.107.094l.002.004a.11.11 0 0 1-.092.13l-1.812.32a.113.113 0 0 1-.13-.091v-.004a.115.115 0 0 1 .09-.133l1.811-.318zm17.902 0l.024.002l1.816.32c.061.011.1.07.09.131v.004a.113.113 0 0 1-.131.092l-1.816-.32a.11.11 0 0 1-.09-.131v-.004a.11.11 0 0 1 .107-.094M2.332 14.477a.11.11 0 0 1 .104.082l.002.005a.11.11 0 0 1-.08.137l-.891.24a.11.11 0 0 1-.137-.08l-.002-.006a.11.11 0 0 1 .08-.136l.89-.239a.1.1 0 0 1 .034-.003m19.332 0q.018 0 .035.003l.893.239c.06.016.096.077.08.136l-.002.006a.11.11 0 0 1-.137.078l-.894-.238a.11.11 0 0 1-.078-.137l.002-.005a.11.11 0 0 1 .101-.082m-18.213.517a.11.11 0 0 1 .11.074l.002.004a.11.11 0 0 1-.067.145l-1.732.63a.113.113 0 0 1-.145-.068l-.002-.004a.113.113 0 0 1 .069-.144L3.418 15a.1.1 0 0 1 .033-.006m17.086 0q.022-.002.043.006l1.734.63a.11.11 0 0 1 .067.143l-.002.008a.11.11 0 0 1-.143.067l-1.734-.631a.11.11 0 0 1-.066-.143l.002-.008a.11.11 0 0 1 .1-.072zM2.92 16.117a.11.11 0 0 1 .103.063l.004.01a.11.11 0 0 1-.052.144l-.838.393a.11.11 0 0 1-.147-.055l-.004-.008a.11.11 0 0 1 .053-.146l.838-.391a.1.1 0 0 1 .043-.01m18.158 0a.1.1 0 0 1 .043.01l.838.39c.056.027.08.093.055.149l-.002.004a.11.11 0 0 1-.149.055l-.838-.391a.11.11 0 0 1-.054-.148l.002-.004a.11.11 0 0 1 .105-.065m-16.957.315c.04-.001.078.02.1.056l.004.004a.11.11 0 0 1-.041.153l-1.596.921a.113.113 0 0 1-.154-.04l-.002-.005a.113.113 0 0 1 .04-.154l1.596-.922a.1.1 0 0 1 .053-.013m15.756 0q.027 0 .053.013l1.597.924a.11.11 0 0 1 .041.152l-.002.004a.11.11 0 0 1-.152.041l-1.598-.921a.113.113 0 0 1-.04-.155l.001-.002a.11.11 0 0 1 .1-.056m.328 1.193a.1.1 0 0 1 .06.021l.758.534c.05.035.061.102.026.152l-.004.008a.11.11 0 0 1-.154.027l-.756-.535a.11.11 0 0 1-.028-.152l.006-.008a.11.11 0 0 1 .092-.047m-16.412.002c.035 0 .072.016.094.047l.004.008a.11.11 0 0 1-.028.152l-.756.531a.11.11 0 0 1-.152-.025l-.006-.008a.11.11 0 0 1 .028-.152l.755-.534a.1.1 0 0 1 .061-.019m15.162.102a.1.1 0 0 1 .082.025l1.414 1.187a.11.11 0 0 1 .014.157l-.004.004a.113.113 0 0 1-.158.013L18.89 17.93a.11.11 0 0 1-.014-.157l.004-.005a.1.1 0 0 1 .074-.04zm-12.812 1.12a.1.1 0 0 1 .08.026l.007.008a.11.11 0 0 1 .014.154L5.06 20.451a.11.11 0 0 1-.155.012l-.008-.006a.11.11 0 0 1-.013-.154l1.185-1.414a.1.1 0 0 1 .075-.04zm11.703 0c.032 0 .065.015.088.042l1.181 1.41c.04.048.035.12-.013.16l-.002.002a.114.114 0 0 1-.16-.014l-1.182-1.41a.114.114 0 0 1 .013-.16l.002-.002a.12.12 0 0 1 .073-.027zm-12.928.114q.042 0 .074.031l.014.012a.107.107 0 0 1 0 .15l-.662.66a.105.105 0 0 1-.149 0l-.011-.011a.105.105 0 0 1 0-.149l.66-.662a.1.1 0 0 1 .074-.031m14.164 0q.041 0 .074.031l.66.662a.106.106 0 0 1 0 .15l-.011.012a.106.106 0 0 1-.15-.002l-.66-.66a.106.106 0 0 1 .001-.15l.01-.012a.1.1 0 0 1 .076-.031m-11.627.797a.1.1 0 0 1 .05.015l.007.004a.11.11 0 0 1 .04.15l-.921 1.598a.11.11 0 0 1-.15.041l-.008-.004a.11.11 0 0 1-.04-.152l.922-1.596a.11.11 0 0 1 .1-.056m9.088.002a.11.11 0 0 1 .1.054l.925 1.596a.113.113 0 0 1-.04.154h-.005a.11.11 0 0 1-.152-.039l-.926-1.595a.113.113 0 0 1 .041-.155l.004-.002a.1.1 0 0 1 .053-.013m-10.285.324q.032 0 .062.021l.004.002a.113.113 0 0 1 .028.157l-.53.755a.11.11 0 0 1-.156.028l-.004-.002a.11.11 0 0 1-.027-.156l.53-.756a.11.11 0 0 1 .093-.05zm11.484.002c.036 0 .072.015.094.047l.53.756c.035.05.023.12-.028.156l-.004.002a.11.11 0 0 1-.156-.028l-.53-.755a.11.11 0 0 1 .028-.157l.004-.002a.1.1 0 0 1 .062-.02zm-8.863.342a.1.1 0 0 1 .043.006l.012.005c.056.02.084.081.064.137l-.633 1.74a.105.105 0 0 1-.136.063l-.014-.004a.106.106 0 0 1-.065-.137l.633-1.74a.11.11 0 0 1 .096-.07m6.232 0a.11.11 0 0 1 .106.07l.633 1.738a.107.107 0 0 1-.065.137l-.015.006a.107.107 0 0 1-.137-.065L15 20.578a.107.107 0 0 1 .064-.137l.014-.005a.1.1 0 0 1 .033-.006m-4.695.41q.011 0 .021.002l.006.002c.062.01.101.067.09.129l-.318 1.812a.113.113 0 0 1-.131.092l-.004-.002a.11.11 0 0 1-.092-.129l.32-1.812a.11.11 0 0 1 .108-.094m3.146.002h.022a.11.11 0 0 1 .107.092l.32 1.812a.11.11 0 0 1-.091.131l-.004.002a.113.113 0 0 1-.13-.092l-.321-1.812a.113.113 0 0 1 .092-.131zm-5.79.119a.1.1 0 0 1 .042.01l.004.002a.114.114 0 0 1 .055.15l-.393.834a.11.11 0 0 1-.148.055l-.004-.002a.11.11 0 0 1-.055-.149l.393-.836a.11.11 0 0 1 .105-.064zm8.458 0a.11.11 0 0 1 .104.062l.39.84a.11.11 0 0 1-.052.147l-.008.004a.11.11 0 0 1-.146-.055l-.391-.838a.11.11 0 0 1 .053-.146l.008-.004a.1.1 0 0 1 .042-.01m-4.236.018H12c.063 0 .115.05.115.113l.002 1.84c0 .063-.05.113-.113.113h-.006a.113.113 0 0 1-.113-.113l-.004-1.838c0-.063.05-.115.113-.115m-2.592.578q.016-.001.034.004l.005.002a.11.11 0 0 1 .079.136l-.24.893a.11.11 0 0 1-.137.078l-.006-.002a.11.11 0 0 1-.078-.137l.24-.89a.11.11 0 0 1 .103-.084m5.196.002a.11.11 0 0 1 .103.082l.24.89a.11.11 0 0 1-.078.137l-.006.002a.11.11 0 0 1-.136-.078l-.24-.89a.11.11 0 0 1 .078-.138l.005-.002a.1.1 0 0 1 .034-.003m-3.475.302h.01l.008.002c.061.006.107.06.101.121l-.08.92a.11.11 0 0 1-.121.102h-.008a.11.11 0 0 1-.1-.121l.08-.922a.11.11 0 0 1 .11-.102m1.736 0h.02a.11.11 0 0 1 .107.102l.08.924a.11.11 0 0 1-.101.119l-.008.002a.11.11 0 0 1-.12-.102l-.08-.924a.11.11 0 0 1 .102-.12z"/>',
  "brand:amazonwebservices": '<path fill="currentColor" d="M6.763 10.036q.002.446.088.71c.064.176.144.368.256.576c.04.063.056.127.056.183q.002.12-.152.24l-.503.335a.4.4 0 0 1-.208.072q-.12-.002-.239-.112a2.5 2.5 0 0 1-.287-.375a6 6 0 0 1-.248-.471q-.934 1.101-2.347 1.101c-.67 0-1.205-.191-1.596-.574q-.588-.575-.59-1.533c0-.678.239-1.23.726-1.644c.487-.415 1.133-.623 1.955-.623c.272 0 .551.024.846.064c.296.04.6.104.918.176v-.583q-.001-.909-.375-1.277c-.255-.248-.686-.367-1.3-.367c-.28 0-.568.031-.863.103q-.443.106-.862.272a2 2 0 0 1-.28.104a.5.5 0 0 1-.127.023q-.168.002-.168-.247v-.391c0-.128.016-.224.056-.28a.6.6 0 0 1 .224-.167a4.6 4.6 0 0 1 1.005-.36a4.8 4.8 0 0 1 1.246-.151c.95 0 1.644.216 2.091.647q.66.645.662 1.963v2.586zm-3.24 1.214c.263 0 .534-.048.822-.144a1.8 1.8 0 0 0 .758-.51a1.3 1.3 0 0 0 .272-.512c.047-.191.08-.423.08-.694v-.335a7 7 0 0 0-.735-.136a6 6 0 0 0-.75-.048c-.535 0-.926.104-1.19.32c-.263.215-.39.518-.39.917c0 .375.095.655.295.846c.191.2.47.296.838.296m6.41.862c-.144 0-.24-.024-.304-.08c-.064-.048-.12-.16-.168-.311L7.586 5.55a1.4 1.4 0 0 1-.072-.32c0-.128.064-.2.191-.2h.783q.227-.001.31.08c.065.048.113.16.16.312l1.342 5.284l1.245-5.284q.058-.24.151-.312a.55.55 0 0 1 .32-.08h.638c.152 0 .256.025.32.08c.063.048.12.16.151.312l1.261 5.348l1.381-5.348q.074-.24.16-.312a.52.52 0 0 1 .311-.08h.743c.127 0 .2.065.2.2c0 .04-.009.08-.017.128a1 1 0 0 1-.056.2l-1.923 6.17q-.072.24-.168.311a.5.5 0 0 1-.303.08h-.687c-.151 0-.255-.024-.32-.08c-.063-.056-.119-.16-.15-.32l-1.238-5.148l-1.23 5.14c-.04.16-.087.264-.15.32c-.065.056-.177.08-.32.08zm10.256.215c-.415 0-.83-.048-1.229-.143c-.399-.096-.71-.2-.918-.32c-.128-.071-.215-.151-.247-.223a.6.6 0 0 1-.048-.224v-.407c0-.167.064-.247.183-.247q.072 0 .144.024c.048.016.12.048.2.08q.408.181.878.279c.319.064.63.096.95.096c.502 0 .894-.088 1.165-.264a.86.86 0 0 0 .415-.758a.78.78 0 0 0-.215-.559c-.144-.151-.416-.287-.807-.415l-1.157-.36c-.583-.183-1.014-.454-1.277-.813a1.9 1.9 0 0 1-.4-1.158q0-.502.216-.886c.144-.255.335-.479.575-.654c.24-.184.51-.32.83-.415c.32-.096.655-.136 1.006-.136c.175 0 .359.008.535.032c.183.024.35.056.518.088q.24.058.455.127q.216.072.336.144a.7.7 0 0 1 .24.2a.43.43 0 0 1 .071.263v.375q-.002.254-.184.256a.8.8 0 0 1-.303-.096a3.65 3.65 0 0 0-1.532-.311c-.455 0-.815.071-1.062.223s-.375.383-.375.71c0 .224.08.416.24.567c.159.152.454.304.877.44l1.134.358c.574.184.99.44 1.237.767s.367.702.367 1.117c0 .343-.072.655-.207.926a2.2 2.2 0 0 1-.583.703c-.248.2-.543.343-.886.447c-.36.111-.734.167-1.142.167m1.509 3.88c-2.626 1.94-6.442 2.969-9.722 2.969c-4.598 0-8.74-1.7-11.87-4.526c-.247-.223-.024-.527.272-.351c3.384 1.963 7.559 3.153 11.877 3.153c2.914 0 6.114-.607 9.06-1.852c.439-.2.814.287.383.607m1.094-1.246c-.336-.43-2.22-.207-3.074-.103c-.255.032-.295-.192-.063-.36c1.5-1.053 3.967-.75 4.254-.399c.287.36-.08 2.826-1.485 4.007c-.215.184-.423.088-.327-.151c.32-.79 1.03-2.57.695-2.994"/>',
  "brand:microsoftazure": '<path fill="currentColor" d="M22.379 23.343a1.62 1.62 0 0 0 1.536-2.14v.002L17.35 1.76A1.62 1.62 0 0 0 15.816.657H8.184A1.62 1.62 0 0 0 6.65 1.76L.086 21.204a1.62 1.62 0 0 0 1.536 2.139h4.741a1.62 1.62 0 0 0 1.535-1.103l.977-2.892l4.947 3.675c.28.208.618.32.966.32m-3.084-12.531l3.624 10.739a.54.54 0 0 1-.51.713v-.001h-.03a.54.54 0 0 1-.322-.106l-9.287-6.9h4.853m6.313 7.006c.116-.326.13-.694.007-1.058L9.79 1.76l-.007-.02h6.034a.54.54 0 0 1 .512.366l6.562 19.445a.54.54 0 0 1-.338.684"/>',
  "brand:googlecloud": '<path fill="currentColor" d="M12.19 2.38a9.344 9.344 0 0 0-9.234 6.893c.053-.02-.055.013 0 0c-3.875 2.551-3.922 8.11-.247 10.941l.006-.007l-.007.03a6.7 6.7 0 0 0 4.077 1.356h5.173l.03.03h5.192c6.687.053 9.376-8.605 3.835-12.35a9.37 9.37 0 0 0-2.821-4.552l-.043.043l.006-.05A9.34 9.34 0 0 0 12.19 2.38m-.358 4.146c1.244-.04 2.518.368 3.486 1.15a5.19 5.19 0 0 1 1.862 4.078v.518c3.53-.07 3.53 5.262 0 5.193h-5.193l-.008.009v-.04H6.785a2.6 2.6 0 0 1-1.067-.23h.001a2.597 2.597 0 1 1 3.437-3.437l3.013-3.012A6.75 6.75 0 0 0 8.11 8.24c.018-.01.04-.026.054-.023a5.2 5.2 0 0 1 3.67-1.69z"/>',
  "brand:cloudflare": '<path fill="currentColor" d="M16.509 16.845c.147-.507.09-.971-.155-1.316c-.225-.316-.605-.499-1.062-.52l-8.66-.113a.16.16 0 0 1-.133-.07a.2.2 0 0 1-.02-.156a.24.24 0 0 1 .203-.156l8.736-.113c1.035-.049 2.16-.886 2.554-1.913l.499-1.302a.27.27 0 0 0 .014-.168a5.689 5.689 0 0 0-10.937-.584a2.58 2.58 0 0 0-1.794-.498a2.56 2.56 0 0 0-2.223 3.18A3.634 3.634 0 0 0 0 16.751q.002.264.035.527a.174.174 0 0 0 .17.148h15.98a.22.22 0 0 0 .204-.155zm2.757-5.564c-.077 0-.161 0-.239.011c-.056 0-.105.042-.127.098l-.337 1.174c-.148.507-.092.971.154 1.317c.225.316.605.498 1.062.52l1.844.113c.056 0 .105.026.133.07a.2.2 0 0 1 .021.156a.24.24 0 0 1-.204.156l-1.92.112c-1.042.049-2.159.887-2.553 1.914l-.141.358c-.028.072.021.142.099.142h6.597a.174.174 0 0 0 .17-.126a5 5 0 0 0 .175-1.28a4.74 4.74 0 0 0-4.734-4.727"/>',
  "brand:vercel": '<path fill="currentColor" d="m12 1.608l12 20.784H0Z"/>',
  "brand:netlify": '<path fill="currentColor" d="M6.49 19.04h-.23L5.13 17.9v-.23l1.73-1.71h1.2l.15.15v1.2L6.5 19.04ZM5.13 6.31V6.1l1.13-1.13h.23L8.2 6.68v1.2l-.15.15h-1.2zm9.96 9.09h-1.65l-.14-.13v-3.83c0-.68-.27-1.2-1.1-1.23c-.42 0-.9 0-1.43.02l-.07.08v4.96l-.14.14H8.9l-.13-.14V8.73l.13-.14h3.7a2.6 2.6 0 0 1 2.61 2.6v4.08l-.13.14Zm-8.37-2.44H.14L0 12.82v-1.64l.14-.14h6.58l.14.14v1.64zm17.14 0h-6.58l-.14-.14v-1.64l.14-.14h6.58l.14.14v1.64zM11.05 6.55V1.64l.14-.14h1.65l.14.14v4.9l-.14.14h-1.65zm0 15.81v-4.9l.14-.14h1.65l.14.13v4.91l-.14.14h-1.65z"/>',
  "brand:nginx": '<path fill="currentColor" d="M12 0L1.605 6v12L12 24l10.395-6V6zm6 16.59c0 .705-.646 1.29-1.529 1.29c-.631 0-1.351-.255-1.801-.81l-6-7.141v6.66c0 .721-.57 1.29-1.274 1.29H7.32c-.721 0-1.29-.6-1.29-1.29V7.41c0-.705.63-1.29 1.5-1.29c.646 0 1.38.255 1.83.81l5.97 7.141V7.41c0-.721.6-1.29 1.29-1.29h.075c.72 0 1.29.6 1.29 1.29v9.18z"/>',
  "brand:redis": '<path fill="currentColor" d="M22.71 13.145c-1.66 2.092-3.452 4.483-7.038 4.483c-3.203 0-4.397-2.825-4.48-5.12c.701 1.484 2.073 2.685 4.214 2.63c4.117-.133 6.94-3.852 6.94-7.239c0-4.05-3.022-6.972-8.268-6.972c-3.752 0-8.4 1.428-11.455 3.685C2.59 6.937 3.885 9.958 4.35 9.626c2.648-1.904 4.748-3.13 6.784-3.744C8.12 9.244.886 17.05 0 18.425c.1 1.261 1.66 4.648 2.424 4.648c.232 0 .431-.133.664-.365a101 101 0 0 0 5.54-6.765c.222 3.104 1.748 6.898 6.014 6.898c3.819 0 7.604-2.756 9.33-8.965c.2-.764-.73-1.361-1.261-.73zm-4.349-5.013c0 1.959-1.926 2.922-3.685 2.922a4.45 4.45 0 0 1-2.235-.568c1.051-1.592 2.092-3.225 3.21-4.973c1.972.334 2.71 1.43 2.71 2.619"/>',
  "brand:postgresql": '<path fill="currentColor" d="M23.56 14.723a.5.5 0 0 0-.057-.12q-.21-.395-1.007-.231c-1.654.34-2.294.13-2.526-.02c1.342-2.048 2.445-4.522 3.041-6.83c.272-1.05.798-3.523.122-4.73a1.6 1.6 0 0 0-.15-.236C21.693.91 19.8.025 17.51.001c-1.495-.016-2.77.346-3.116.479a10 10 0 0 0-.516-.082a8 8 0 0 0-1.312-.127c-1.182-.019-2.203.264-3.05.84C8.66.79 4.729-.534 2.296 1.19C.935 2.153.309 3.873.43 6.304c.041.818.507 3.334 1.243 5.744q.69 2.26 1.433 3.582q.83 1.493 1.714 1.79c.448.148 1.133.143 1.858-.729a56 56 0 0 1 1.945-2.206c.435.235.906.362 1.39.377v.004a11 11 0 0 0-.247.305c-.339.43-.41.52-1.5.745c-.31.064-1.134.233-1.146.811a.6.6 0 0 0 .091.327c.227.423.922.61 1.015.633c1.335.333 2.505.092 3.372-.679c-.017 2.231.077 4.418.345 5.088c.221.553.762 1.904 2.47 1.904q.375.001.829-.094c1.782-.382 2.556-1.17 2.855-2.906c.15-.87.402-2.875.539-4.101c.017-.07.036-.12.057-.136c0 0 .07-.048.427.03l.044.007l.254.022l.015.001c.847.039 1.911-.142 2.531-.43c.644-.3 1.806-1.033 1.595-1.67M2.37 11.876c-.744-2.435-1.178-4.885-1.212-5.571c-.109-2.172.417-3.683 1.562-4.493c1.837-1.299 4.84-.54 6.108-.13l-.01.01C6.795 3.734 6.843 7.226 6.85 7.44c0 .082.006.199.016.36c.034.586.1 1.68-.074 2.918c-.16 1.15.194 2.276.973 3.089q.12.126.252.237c-.347.371-1.1 1.193-1.903 2.158c-.568.682-.96.551-1.088.508c-.392-.13-.813-.587-1.239-1.322c-.48-.839-.963-2.032-1.415-3.512m6.007 5.088a1.6 1.6 0 0 1-.432-.178c.089-.039.237-.09.483-.14c1.284-.265 1.482-.451 1.915-1a8 8 0 0 1 .367-.443a.4.4 0 0 0 .074-.13c.17-.151.272-.11.436-.042c.156.065.308.26.37.475c.03.102.062.295-.045.445c-.904 1.266-2.222 1.25-3.168 1.013m2.094-3.988l-.052.14c-.133.357-.257.689-.334 1.004c-.667-.002-1.317-.288-1.81-.803c-.628-.655-.913-1.566-.783-2.5c.183-1.308.116-2.447.08-3.059l-.013-.22c.296-.262 1.666-.996 2.643-.772c.446.102.718.406.83.928c.585 2.704.078 3.83-.33 4.736a9 9 0 0 0-.23.546m7.364 4.572q-.024.266-.062.596l-.146.438a.4.4 0 0 0-.018.108c-.006.475-.054.649-.115.87a4.8 4.8 0 0 0-.18 1.057c-.11 1.414-.878 2.227-2.417 2.556c-1.515.325-1.784-.496-2.02-1.221a7 7 0 0 0-.078-.227c-.215-.586-.19-1.412-.157-2.555c.016-.561-.025-1.901-.33-2.646q.006-.44.019-.892a.4.4 0 0 0-.016-.113a2 2 0 0 0-.044-.208c-.122-.428-.42-.786-.78-.935c-.142-.059-.403-.167-.717-.087c.067-.276.183-.587.309-.925l.053-.142c.06-.16.134-.325.213-.5c.426-.948 1.01-2.246.376-5.178c-.237-1.098-1.03-1.634-2.232-1.51c-.72.075-1.38.366-1.709.532a6 6 0 0 0-.196.104c.092-1.106.439-3.174 1.736-4.482a4 4 0 0 1 .303-.276a.35.35 0 0 0 .145-.064c.752-.57 1.695-.85 2.802-.833q.616.01 1.174.081c1.94.355 3.244 1.447 4.036 2.383c.814.962 1.255 1.931 1.431 2.454c-1.323-.134-2.223.127-2.68.78c-.992 1.418.544 4.172 1.282 5.496c.135.242.252.452.289.54c.24.583.551.972.778 1.256c.07.087.138.171.189.245c-.4.116-1.12.383-1.055 1.717a35 35 0 0 1-.084.815c-.046.208-.07.46-.1.766m.89-1.621c-.04-.832.27-.919.597-1.01l.135-.041a1 1 0 0 0 .134.103c.57.376 1.583.421 3.007.134c-.202.177-.519.4-.953.601c-.41.19-1.096.333-1.747.364c-.72.034-1.086-.08-1.173-.151m.57-9.271a7 7 0 0 1-.105 1.001c-.055.358-.112.728-.127 1.177c-.014.436.04.89.093 1.33c.107.887.216 1.8-.207 2.701a4 4 0 0 1-.188-.385a8 8 0 0 0-.325-.617c-.616-1.104-2.057-3.69-1.32-4.744c.38-.543 1.342-.566 2.179-.463m.228 7.013l-.085-.107l-.035-.044c.726-1.2.584-2.387.457-3.439c-.052-.432-.1-.84-.088-1.222c.013-.407.066-.755.118-1.092c.064-.415.13-.844.111-1.35a.6.6 0 0 0 .012-.19c-.046-.486-.6-1.938-1.73-3.253a7.8 7.8 0 0 0-2.688-2.04A9.3 9.3 0 0 1 17.62.746c2.052.046 3.675.814 4.824 2.283a1 1 0 0 1 .067.1c.723 1.356-.276 6.275-2.987 10.54m-8.816-6.116c-.025.18-.31.423-.621.423l-.081-.006a.8.8 0 0 1-.506-.315c-.046-.06-.12-.178-.106-.285a.22.22 0 0 1 .093-.149c.118-.089.352-.122.61-.086c.316.044.642.193.61.418m7.93-.411c.011.08-.049.2-.153.31a.72.72 0 0 1-.408.223l-.075.005c-.293 0-.541-.234-.56-.371c-.024-.177.264-.31.56-.352c.298-.042.612.009.636.185"/>',
  "brand:mysql": '<path fill="currentColor" d="M16.405 5.501c-.115 0-.193.014-.274.033v.013h.014c.054.104.146.18.214.273c.054.107.1.214.154.32l.014-.015c.094-.066.14-.172.14-.333c-.04-.047-.046-.094-.08-.14c-.04-.067-.126-.1-.18-.153zM5.77 18.695h-.927a51 51 0 0 0-.27-4.41h-.008l-1.41 4.41H2.45l-1.4-4.41h-.01a73 73 0 0 0-.195 4.41H0q.083-2.95.41-5.53h1.15l1.335 4.064h.008l1.347-4.064h1.095q.363 3.024.428 5.53zm4.017-4.08q-.567 3.069-1.492 4.46q-.723 1.074-1.583 1.073q-.228 0-.566-.138v-.494q.166.026.386.026q.402 0 .647-.222q.295-.27.295-.605q0-.233-.23-.944L6.23 14.615h.91l.727 2.36q.247.804.205 1.123q.6-1.598.835-3.483zm12.325 4.08h-2.63v-5.53h.885v4.85h1.745zm-3.32.135l-1.016-.5q.136-.113.255-.25q.649-.76.648-2.253q0-2.745-2.155-2.746q-1.056 0-1.65.697q-.646.762-.646 2.245q-.001 1.459.574 2.14q.524.615 1.583.615q.396 0 .725-.098l1.325.772l.36-.622zM15.5 17.588q-.337-.541-.337-1.736q0-2.09 1.27-2.09q.666 0 .977.5q.336.543.336 1.723q0 2.107-1.27 2.108q-.667 0-.978-.5zm-1.658-.425q0 .706-.516 1.156q-.514.45-1.384.45c-.543 0-1.064-.172-1.573-.515l.237-.476q.656.329 1.19.328q.498 0 .783-.22a.75.75 0 0 0 .3-.615c0-.33-.23-.61-.648-.845c-.388-.213-1.163-.657-1.163-.657c-.422-.307-.632-.636-.632-1.177q0-.674.47-1.085q.471-.416 1.22-.415q.769 0 1.4.41l-.213.476a2.7 2.7 0 0 0-1.064-.23q-.425 0-.654.206a.69.69 0 0 0-.248.524c0 .328.234.61.666.85c.393.215 1.187.67 1.187.67c.433.305.648.63.648 1.168zm9.382-5.852c-.535-.014-.95.04-1.297.188c-.1.04-.26.04-.274.167c.055.053.063.14.11.214c.08.134.218.313.346.407q.208.167.427.31c.26.16.555.255.81.416c.145.094.293.213.44.313c.073.05.12.14.214.172v-.02c-.046-.06-.06-.147-.105-.214c-.067-.067-.134-.127-.2-.193a3.2 3.2 0 0 0-.695-.675c-.214-.146-.682-.35-.77-.595l-.013-.014c.146-.013.32-.066.46-.106c.227-.06.435-.047.67-.106q.16-.042.32-.094v-.06c-.12-.12-.21-.283-.334-.395a9 9 0 0 0-1.104-.823c-.21-.134-.476-.22-.697-.334c-.08-.04-.214-.06-.26-.127c-.12-.146-.19-.34-.275-.514a18 18 0 0 1-.547-1.163c-.12-.262-.193-.523-.34-.763c-.69-1.137-1.437-1.826-2.586-2.5c-.247-.14-.543-.2-.856-.274c-.167-.008-.334-.02-.5-.027c-.11-.047-.216-.174-.31-.235c-.38-.24-1.364-.76-1.644-.072c-.18.434.267.862.422 1.082c.115.153.26.328.34.5c.047.116.06.235.107.356c.106.294.207.622.347.897c.073.14.153.287.247.413c.054.073.146.107.167.227c-.094.136-.1.334-.154.5c-.24.757-.146 1.693.194 2.25c.107.166.362.534.703.393c.3-.12.234-.5.32-.835c.02-.08.007-.133.048-.187v.015c.094.188.188.367.274.555c.206.328.566.668.867.895c.16.12.287.328.487.402v-.02h-.015c-.043-.058-.1-.086-.154-.133a3.5 3.5 0 0 1-.35-.4a9 9 0 0 1-.747-1.218c-.11-.21-.202-.436-.29-.643c-.04-.08-.04-.2-.107-.24c-.1.146-.247.273-.32.453c-.127.288-.14.642-.188 1.01c-.027.007-.014 0-.027.014c-.214-.052-.287-.274-.367-.46c-.2-.475-.233-1.238-.06-1.785c.047-.14.247-.582.167-.716c-.042-.127-.174-.2-.247-.303a2.5 2.5 0 0 1-.24-.427c-.16-.374-.24-.788-.414-1.162c-.08-.173-.22-.354-.334-.513c-.127-.18-.267-.307-.368-.52c-.033-.073-.08-.194-.027-.274c.014-.054.042-.075.094-.09c.088-.072.335.022.422.062c.247.1.455.194.662.334c.094.066.195.193.315.226h.14c.214.047.455.014.655.073c.355.114.675.28.962.46a5.95 5.95 0 0 1 2.085 2.286c.08.154.115.295.188.455c.14.33.313.663.455.982c.14.315.275.636.476.897c.1.14.502.213.682.286c.133.06.34.115.46.188c.23.14.454.3.67.454c.11.076.443.243.463.378"/>',
  "brand:mongodb": '<path fill="currentColor" d="M17.193 9.555c-1.264-5.58-4.252-7.414-4.573-8.115c-.28-.394-.53-.954-.735-1.44c-.036.495-.055.685-.523 1.184c-.723.566-4.438 3.682-4.74 10.02c-.282 5.912 4.27 9.435 4.888 9.884l.07.05A74 74 0 0 1 11.91 24h.481a29 29 0 0 1 .51-3.07c.417-.296.604-.463.85-.693a11.34 11.34 0 0 0 3.639-8.464c.01-.814-.103-1.662-.197-2.218m-5.336 8.195s0-8.291.275-8.29c.213 0 .49 10.695.49 10.695c-.381-.045-.765-1.76-.765-2.405"/>',
  "brand:sqlite": '<path fill="currentColor" d="M21.678.521c-1.032-.92-2.28-.55-3.513.544a9 9 0 0 0-.547.535c-2.109 2.237-4.066 6.38-4.674 9.544c.237.48.422 1.093.544 1.561a13 13 0 0 1 .164.703s-.019-.071-.096-.296l-.05-.146l-.033-.08c-.138-.32-.518-.995-.686-1.289c-.143.423-.27.818-.376 1.176c.484.884.778 2.4.778 2.4s-.025-.099-.147-.442c-.107-.303-.644-1.244-.772-1.464c-.217.804-.304 1.346-.226 1.478c.152.256.296.698.422 1.186c.286 1.1.485 2.44.485 2.44l.017.224a22 22 0 0 0 .056 2.748c.095 1.146.273 2.13.5 2.657l.155-.084c-.334-1.038-.47-2.399-.41-3.967c.09-2.398.642-5.29 1.661-8.304c1.723-4.55 4.113-8.201 6.3-9.945c-1.993 1.8-4.692 7.63-5.5 9.788c-.904 2.416-1.545 4.684-1.931 6.857c.666-2.037 2.821-2.912 2.821-2.912s1.057-1.304 2.292-3.166c-.74.169-1.955.458-2.362.629c-.6.251-.762.337-.762.337s1.945-1.184 3.613-1.72C21.695 7.9 24.195 2.767 21.678.521m-18.573.543A1.84 1.84 0 0 0 1.27 2.9v16.608a1.84 1.84 0 0 0 1.835 1.834h9.418a23 23 0 0 1-.052-2.707c-.006-.062-.011-.141-.016-.2a27 27 0 0 0-.473-2.378c-.121-.47-.275-.898-.369-1.057c-.116-.197-.098-.31-.097-.432c0-.12.015-.245.037-.386a10 10 0 0 1 .234-1.045l.217-.028c-.017-.035-.014-.065-.031-.097l-.041-.381a33 33 0 0 1 .382-1.194l.2-.019c-.008-.016-.01-.038-.018-.053l-.043-.316c.63-3.28 2.587-7.443 4.8-9.791c.066-.069.133-.128.198-.194Z"/>',
  "brand:vite": '<path fill="currentColor" d="M13.056 23.238a.57.57 0 0 1-1.02-.355v-5.202c0-.63-.512-1.143-1.144-1.143H5.148a.57.57 0 0 1-.464-.903l3.777-5.29c.54-.753 0-1.804-.93-1.804H.57a.574.574 0 0 1-.543-.746a.6.6 0 0 1 .08-.157L5.008.78a.57.57 0 0 1 .467-.24h14.589a.57.57 0 0 1 .466.903l-3.778 5.29c-.54.755 0 1.806.93 1.806h5.745c.238 0 .424.138.513.322a.56.56 0 0 1-.063.603z"/>',
  "brand:webpack": '<path fill="currentColor" d="M22.199 18.498L12.429 24v-4.285l6.087-3.334zm.668-.603V6.388l-3.575 2.055v7.396zm-21.066.603L11.571 24v-4.285L5.484 16.38zm-.668-.603V6.388l3.575 2.055v7.396zm.418-12.251L11.571 0v4.143L5.152 7.66l-.049.028zm20.898 0L12.429 0v4.143l6.419 3.516l.049.028zM11.57 18.74l-6.005-3.287V8.938l6.005 3.453zm.858 0l6.005-3.287V8.938l-6.005 3.453zM5.972 8.185l6.03-3.302l6.028 3.302l-6.029 3.466z"/>',
  "brand:nextdotjs": '<path fill="currentColor" d="M18.665 21.978A11.94 11.94 0 0 1 12 24C5.377 24 0 18.623 0 12S5.377 0 12 0s12 5.377 12 12c0 3.583-1.574 6.801-4.067 9.001L9.219 7.2H7.2v9.596h1.615V9.251zm-3.332-8.533l1.6 2.061V7.2h-1.6z"/>',
  "brand:nuxt": '<path fill="currentColor" d="M13.464 19.83h8.922c.283 0 .562-.073.807-.21a1.6 1.6 0 0 0 .591-.574a1.53 1.53 0 0 0 .216-.783a1.53 1.53 0 0 0-.217-.782L17.792 7.414a1.6 1.6 0 0 0-.591-.573a1.65 1.65 0 0 0-.807-.21c-.283 0-.562.073-.807.21a1.6 1.6 0 0 0-.59.573L13.463 9.99L10.47 4.953a1.6 1.6 0 0 0-.591-.573a1.65 1.65 0 0 0-.807-.21c-.284 0-.562.073-.807.21a1.6 1.6 0 0 0-.591.573L.216 17.481a1.53 1.53 0 0 0-.217.782c0 .275.074.545.216.783a1.6 1.6 0 0 0 .59.574c.246.137.525.21.808.21h5.6c2.22 0 3.856-.946 4.982-2.79l2.733-4.593l1.464-2.457l4.395 7.382h-5.859Zm-6.341-2.46l-3.908-.002l5.858-9.842l2.923 4.921l-1.957 3.29c-.748 1.196-1.597 1.632-2.916 1.632"/>',
  "brand:django": '<path fill="currentColor" d="M11.146 0h3.924v18.166c-2.013.382-3.491.535-5.096.535c-4.791 0-7.288-2.166-7.288-6.32c0-4.002 2.65-6.6 6.753-6.6c.637 0 1.121.05 1.707.203zm0 9.143a3.9 3.9 0 0 0-1.325-.204c-1.988 0-3.134 1.223-3.134 3.365c0 2.09 1.096 3.236 3.109 3.236c.433 0 .79-.025 1.35-.102V9.142zM21.314 6.06v9.098c0 3.134-.229 4.638-.917 5.937c-.637 1.249-1.478 2.039-3.211 2.905l-3.644-1.733c1.733-.815 2.574-1.53 3.109-2.625c.561-1.121.739-2.421.739-5.835V6.059zM17.39.021h3.924v4.026H17.39z"/>',
  "brand:flask": '<path fill="currentColor" d="M10.773 2.878c-.013 1.434.322 4.624.445 5.734l-8.558 3.83c-.56-.959-.98-2.304-1.237-3.38l-.06.027c-.205.09-.406.053-.494-.088l-.011-.018l-.82-1.506c-.058-.105-.05-.252.024-.392a.78.78 0 0 1 .358-.331l9.824-4.207c.146-.064.299-.063.4.004c.106.062.127.128.13.327Zm.68 7c.523 1.97.675 2.412.832 2.818l-7.263 3.7a19.4 19.4 0 0 1-1.81-2.83zm12.432 8.786h.003c.283.402-.047.657-.153.698l-.947.37c.037.125.035.319-.217.414l-.736.287c-.229.09-.398-.059-.42-.2l-.025-.125c-4.427 1.784-7.94 1.685-10.696.647c-1.981-.745-3.576-1.983-4.846-3.379l6.948-3.54c.721 1.431 1.586 2.454 2.509 3.178c2.086 1.638 4.415 1.712 5.793 1.563l-.047-.233c-.015-.077.007-.135.086-.165l.734-.288a.3.3 0 0 1 .342.086l.748-.288a.31.31 0 0 1 .341.086z"/>',
  "brand:fastapi": '<path fill="currentColor" d="M12 .039c-6.627 0-12 5.354-12 11.96c-.001 6.606 5.372 11.963 12 11.962S24.001 18.605 24 12S18.627.039 12 .039m-.829 5.415h7.55l-7.58 5.329h5.182L5.28 18.543l5.891-13.088"/>',
  "brand:tailwindcss": '<path fill="currentColor" d="M12.001 4.8q-4.8 0-6 4.8q1.8-2.4 4.2-1.8c.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12q4.8 0 6-4.8q-1.8 2.4-4.2 1.8c-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8m-6 7.2q-4.8 0-6 4.8q1.8-2.4 4.2-1.8c.913.228 1.565.89 2.288 1.624c1.177 1.194 2.538 2.576 5.512 2.576q4.8 0 6-4.8q-1.8 2.4-4.2 1.8c-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12"/>',
  "brand:pytorch": '<path fill="currentColor" d="M12.005 0L4.952 7.053a9.865 9.865 0 0 0 0 14.022a9.866 9.866 0 0 0 14.022 0c3.984-3.9 3.986-10.205.085-14.023l-1.744 1.743c2.904 2.905 2.904 7.634 0 10.538s-7.634 2.904-10.538 0s-2.904-7.634 0-10.538l4.647-4.646l.582-.665zm3.568 3.899a1.327 1.327 0 0 0-1.327 1.327a1.327 1.327 0 0 0 1.327 1.328A1.327 1.327 0 0 0 16.9 5.226A1.327 1.327 0 0 0 15.573 3.9z"/>',
  "brand:tensorflow": '<path fill="currentColor" d="M1.292 5.856L11.54 0v24l-4.095-2.378V7.603l-6.168 3.564l.015-5.31zm21.43 5.311l-.014-5.31L12.46 0v24l4.095-2.378V14.87l3.092 1.788l-.018-4.618l-3.074-1.756V7.603z"/>',
  "brand:nvidia": '<path fill="currentColor" d="M8.948 8.798v-1.43a7 7 0 0 1 .424-.018c3.922-.124 6.493 3.374 6.493 3.374s-2.774 3.851-5.75 3.851a3.7 3.7 0 0 1-1.158-.185v-4.346c1.528.185 1.837.857 2.747 2.385l2.04-1.714s-1.492-1.952-4-1.952a6 6 0 0 0-.796.035m0-4.735v2.138l.424-.027c5.45-.185 9.01 4.47 9.01 4.47s-4.08 4.964-8.33 4.964a6.5 6.5 0 0 1-1.095-.097v1.325c.3.035.61.062.91.062c3.957 0 6.82-2.023 9.593-4.408c.459.371 2.34 1.263 2.73 1.652c-2.633 2.208-8.772 3.984-12.253 3.984c-.335 0-.653-.018-.971-.053v1.864H24V4.063zm0 10.326v1.131c-3.657-.654-4.673-4.46-4.673-4.46s1.758-1.944 4.673-2.262v1.237H8.94c-1.528-.186-2.73 1.245-2.73 1.245s.68 2.412 2.739 3.11M2.456 10.9s2.164-3.197 6.5-3.533V6.201C4.153 6.59 0 10.653 0 10.653s2.35 6.802 8.948 7.42v-1.237c-4.84-.6-6.492-5.936-6.492-5.936"/>',
  "brand:discord": '<path fill="currentColor" d="M20.317 4.37a19.8 19.8 0 0 0-4.885-1.515a.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.3 18.3 0 0 0-5.487 0a13 13 0 0 0-.617-1.25a.08.08 0 0 0-.079-.037A19.7 19.7 0 0 0 3.677 4.37a.1.1 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.08.08 0 0 0 .031.057a19.9 19.9 0 0 0 5.993 3.03a.08.08 0 0 0 .084-.028a14 14 0 0 0 1.226-1.994a.076.076 0 0 0-.041-.106a13 13 0 0 1-1.872-.892a.077.077 0 0 1-.008-.128a10 10 0 0 0 .372-.292a.07.07 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.07.07 0 0 1 .078.01q.181.149.373.292a.077.077 0 0 1-.006.127a12.3 12.3 0 0 1-1.873.892a.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.08.08 0 0 0 .084.028a19.8 19.8 0 0 0 6.002-3.03a.08.08 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.06.06 0 0 0-.031-.03M8.02 15.33c-1.182 0-2.157-1.085-2.157-2.419c0-1.333.956-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.956 2.418-2.157 2.418m7.975 0c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.955-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.946 2.418-2.157 2.418"/>',
  "brand:slack": '<path fill="currentColor" d="M5.042 15.165a2.53 2.53 0 0 1-2.52 2.523A2.53 2.53 0 0 1 0 15.165a2.527 2.527 0 0 1 2.522-2.52h2.52zm1.271 0a2.527 2.527 0 0 1 2.521-2.52a2.527 2.527 0 0 1 2.521 2.52v6.313A2.53 2.53 0 0 1 8.834 24a2.53 2.53 0 0 1-2.521-2.522zM8.834 5.042a2.53 2.53 0 0 1-2.521-2.52A2.53 2.53 0 0 1 8.834 0a2.53 2.53 0 0 1 2.521 2.522v2.52zm0 1.271a2.53 2.53 0 0 1 2.521 2.521a2.53 2.53 0 0 1-2.521 2.521H2.522A2.53 2.53 0 0 1 0 8.834a2.53 2.53 0 0 1 2.522-2.521zm10.122 2.521a2.53 2.53 0 0 1 2.522-2.521A2.53 2.53 0 0 1 24 8.834a2.53 2.53 0 0 1-2.522 2.521h-2.522zm-1.268 0a2.53 2.53 0 0 1-2.523 2.521a2.527 2.527 0 0 1-2.52-2.521V2.522A2.527 2.527 0 0 1 15.165 0a2.53 2.53 0 0 1 2.523 2.522zm-2.523 10.122a2.53 2.53 0 0 1 2.523 2.522A2.53 2.53 0 0 1 15.165 24a2.527 2.527 0 0 1-2.52-2.522v-2.522zm0-1.268a2.527 2.527 0 0 1-2.52-2.523a2.526 2.526 0 0 1 2.52-2.52h6.313A2.527 2.527 0 0 1 24 15.165a2.53 2.53 0 0 1-2.522 2.523z"/>',
  "brand:telegram": '<path fill="currentColor" d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12a12 12 0 0 0 12-12A12 12 0 0 0 12 0zm4.962 7.224c.1-.002.321.023.465.14a.5.5 0 0 1 .171.325c.016.093.036.306.02.472c-.18 1.898-.962 6.502-1.36 8.627c-.168.9-.499 1.201-.82 1.23c-.696.065-1.225-.46-1.9-.902c-1.056-.693-1.653-1.124-2.678-1.8c-1.185-.78-.417-1.21.258-1.91c.177-.184 3.247-2.977 3.307-3.23c.007-.032.014-.15-.056-.212s-.174-.041-.249-.024q-.159.037-5.061 3.345q-.72.495-1.302.48c-.428-.008-1.252-.241-1.865-.44c-.752-.245-1.349-.374-1.297-.789q.04-.324.893-.663q5.247-2.286 6.998-3.014c3.332-1.386 4.025-1.627 4.476-1.635"/>',
  "brand:whatsapp": '<path fill="currentColor" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967c-.273-.099-.471-.148-.67.15c-.197.297-.767.966-.94 1.164c-.173.199-.347.223-.644.075c-.297-.15-1.255-.463-2.39-1.475c-.883-.788-1.48-1.761-1.653-2.059c-.173-.297-.018-.458.13-.606c.134-.133.298-.347.446-.52s.198-.298.298-.497c.099-.198.05-.371-.025-.52s-.669-1.612-.916-2.207c-.242-.579-.487-.5-.669-.51a13 13 0 0 0-.57-.01c-.198 0-.52.074-.792.372c-.272.297-1.04 1.016-1.04 2.479c0 1.462 1.065 2.875 1.213 3.074s2.096 3.2 5.077 4.487c.709.306 1.262.489 1.694.625c.712.227 1.36.195 1.871.118c.571-.085 1.758-.719 2.006-1.413s.248-1.289.173-1.413c-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214l-3.741.982l.998-3.648l-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884c2.64 0 5.122 1.03 6.988 2.898a9.82 9.82 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.82 11.82 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.9 11.9 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.82 11.82 0 0 0-3.48-8.413"/>',
  "brand:x": '<path fill="currentColor" d="M14.234 10.162L22.977 0h-2.072l-7.591 8.824L7.251 0H.258l9.168 13.343L.258 24H2.33l8.016-9.318L16.749 24h6.993zm-2.837 3.299l-.929-1.329L3.076 1.56h3.182l5.965 8.532l.929 1.329l7.754 11.09h-3.182z"/>',
  "brand:youtube": '<path fill="currentColor" d="M23.498 6.186a3.02 3.02 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.02 3.02 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.02 3.02 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.02 3.02 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814M9.545 15.568V8.432L15.818 12z"/>',
  "brand:gmail": '<path fill="currentColor" d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64L12 9.548l6.545-4.91l1.528-1.145C21.69 2.28 24 3.434 24 5.457"/>',
  "brand:notion": '<path fill="currentColor" d="M4.459 4.208c.746.606 1.026.56 2.428.466l13.215-.793c.28 0 .047-.28-.046-.326L17.86 1.968c-.42-.326-.981-.7-2.055-.607L3.01 2.295c-.466.046-.56.28-.374.466zm.793 3.08v13.904c0 .747.373 1.027 1.214.98l14.523-.84c.841-.046.935-.56.935-1.167V6.354c0-.606-.233-.933-.748-.887l-15.177.887c-.56.047-.747.327-.747.933zm14.337.745c.093.42 0 .84-.42.888l-.7.14v10.264c-.608.327-1.168.514-1.635.514c-.748 0-.935-.234-1.495-.933l-4.577-7.186v6.952L12.21 19s0 .84-1.168.84l-3.222.186c-.093-.186 0-.653.327-.746l.84-.233V9.854L7.822 9.76c-.094-.42.14-1.026.793-1.073l3.456-.233l4.764 7.279v-6.44l-1.215-.139c-.093-.514.28-.887.747-.933zM1.936 1.035l13.31-.98c1.634-.14 2.055-.047 3.082.7l4.249 2.986c.7.513.934.653.934 1.213v16.378c0 1.026-.373 1.634-1.68 1.726l-15.458.934c-.98.047-1.448-.093-1.962-.747l-3.129-4.06c-.56-.747-.793-1.306-.793-1.96V2.667c0-.839.374-1.54 1.447-1.632"/>',
  "brand:figma": '<path fill="currentColor" d="M15.852 8.981h-4.588V0h4.588c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.491-4.49 4.491M12.735 7.51h3.117c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019h-3.117zm0 1.471H8.148c-2.476 0-4.49-2.014-4.49-4.49S5.672 0 8.148 0h4.588v8.981zm-4.587-7.51c-1.665 0-3.019 1.355-3.019 3.019s1.354 3.02 3.019 3.02h3.117V1.471zm4.587 15.019H8.148c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h4.588v8.98zM8.148 8.981c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019h3.117V8.981zM8.172 24c-2.489 0-4.515-2.014-4.515-4.49s2.014-4.49 4.49-4.49h4.588v4.441c0 2.503-2.047 4.539-4.563 4.539m-.024-7.51a3.023 3.023 0 0 0-3.019 3.019c0 1.665 1.365 3.019 3.044 3.019c1.705 0 3.093-1.376 3.093-3.068v-2.97zm7.704 0h-.098c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h.098c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.49-4.49 4.49m-.097-7.509c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019h.098c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019z"/>',
  "brand:spotify": '<path fill="currentColor" d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12s12-5.4 12-12S18.66 0 12 0m5.521 17.34c-.24.359-.66.48-1.021.24c-2.82-1.74-6.36-2.101-10.561-1.141c-.418.122-.779-.179-.899-.539c-.12-.421.18-.78.54-.9c4.56-1.021 8.52-.6 11.64 1.32c.42.18.479.659.301 1.02m1.44-3.3c-.301.42-.841.6-1.262.3c-3.239-1.98-8.159-2.58-11.939-1.38c-.479.12-1.02-.12-1.14-.6s.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2m.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721c-.18-.601.18-1.2.72-1.381c4.26-1.26 11.28-1.02 15.721 1.621c.539.3.719 1.02.419 1.56c-.299.421-1.02.599-1.559.3"/>',
  "brand:git": '<path fill="currentColor" d="M13.09 23.549a1.54 1.54 0 0 1-2.18 0L.451 13.089a1.54 1.54 0 0 1 0-2.179l7.191-7.19l2.733 2.733a1.85 1.85 0 0 0 .964 2.326v6.66a1.849 1.849 0 1 0 1.54 0V8.957l2.508 2.508a1.85 1.85 0 1 0 1.09-1.09l-2.634-2.634a1.85 1.85 0 0 0-2.378-2.377L8.73 2.63L10.91.451a1.54 1.54 0 0 1 2.179 0l10.459 10.46a1.54 1.54 0 0 1 0 2.179z"/>',
  "brand:doubao": '<path d="M5.31 15.756c.172-3.75 1.883-5.999 2.549-6.739-3.26 2.058-5.425 5.658-6.358 8.308v1.12C1.501 21.513 4.226 24 7.59 24a6.59 6.59 0 002.2-.375c.353-.12.7-.248 1.039-.378.913-.899 1.65-1.91 2.243-2.992-4.877 2.431-7.974.072-7.763-4.5l.002.001z" fill-opacity=".5"></path><path d="M22.57 10.283c-1.212-.901-4.109-2.404-7.397-2.8.295 3.792.093 8.766-2.1 12.773a12.782 12.782 0 01-2.244 2.992c3.764-1.448 6.746-3.457 8.596-5.219 2.82-2.683 3.353-5.178 3.361-6.66a2.737 2.737 0 00-.216-1.084v-.002zM14.303 1.867C12.955.7 11.248 0 9.39 0 7.532 0 5.883.677 4.545 1.807 2.791 3.29 1.627 5.557 1.5 8.125v9.201c.932-2.65 3.097-6.25 6.357-8.307.5-.318 1.025-.595 1.569-.829 1.883-.801 3.878-.932 5.746-.706-.222-2.83-.718-5.002-.87-5.617h.001z"></path><path d="M17.305 4.961a199.47 199.47 0 01-1.08-1.094c-.202-.213-.398-.419-.586-.622l-1.333-1.378c.151.615.648 2.786.869 5.617 3.288.395 6.185 1.898 7.396 2.8-1.306-1.275-3.475-3.487-5.266-5.323z" fill-opacity=".5"></path>',
  "brand:wenxin": '<path d="M11.32 1.176a1.4 1.4 0 011.36 0l8.64 4.843c.421.234.68.67.68 1.141v9.68c0 .472-.259.908-.68 1.143l-8.64 4.84a1.4 1.4 0 01-1.36 0l-8.64-4.84A1.31 1.31 0 012 16.84V7.159c0-.471.259-.907.68-1.142l8.64-4.84zm7.42 13.839V8.227L12.002 12 12 19.551l6.059-3.394a1.31 1.31 0 00.68-1.142zM12.68 4.833a1.393 1.393 0 00-1.36 0L5.944 7.846c-.421.235-.68.67-.68 1.142v6.027c0 .47.259.905.68 1.142l2.795 1.566V11.09a1.546 1.546 0 00.221.79 1.527 1.527 0 01-.216-.834l.004-.094.02-.15.018-.084.017-.062.039-.117.062-.142.035-.065.081-.13.094-.122.084-.091.08-.075.125-.1.071-.048.134-.076 5.87-3.29-2.796-1.566z"></path>',
  "brand:chatglm": '<path d="M9.917 2c4.906 0 10.178 3.947 8.93 10.58-.014.07-.037.14-.057.21l-.003-.277c-.083-3-1.534-8.934-8.87-8.934-3.393 0-8.137 3.054-7.93 8.158-.04 4.778 3.555 8.4 7.95 8.332l.073-.001c1.2-.033 2.763-.429 3.1-1.657.063-.031.26.534.268.598.048.256.112.369.192.34.981-.348 2.286-1.222 1.952-2.38-.176-.61-1.775-.147-1.921-.347.418-.979 2.234-.926 3.153-.716.443.102.657.38 1.012.442.29.052.981-.2.96.242C17.226 19.632 13.833 22 9.918 22 3.654 22 0 16.574 0 11.737 0 5.947 4.959 2 9.917 2zM9.9 5.3c.484 0 1.125.225 1.38.585 3.669.145 4.313 2.686 4.694 5.444.255 1.838.315 2.3.182 1.387l.083.59c.068.448.554.737.982.516.144-.075.254-.231.328-.47a.2.2 0 01.258-.13l.625.22a.2.2 0 01.124.238 2.172 2.172 0 01-.51.92c-.878.917-2.757.664-3.08-.62-.14-.554-.055-.626-.345-1.242-.292-.621-1.238-.709-1.69-.295-.345.315-.407.805-.406 1.282L12.6 15.9a.9.9 0 01-.9.9h-1.4a.9.9 0 01-.9-.9v-.65a1.15 1.15 0 10-2.3 0v.65a.9.9 0 01-.9.9H4.8a.9.9 0 01-.9-.9l.035-3.239c.012-1.884.356-3.658 2.47-4.134.2-.045.252.13.29.342.025.154.043.252.053.294.701 3.058 1.75 4.299 3.144 3.722l.66-.331.254-.13c.158-.082.25-.131.276-.15.012-.01-.165-.206-.407-.464l-1.012-1.067a8.925 8.925 0 01-.199-.216c-.047-.034-.116.068-.208.306-.074.157-.251.252-.272.326-.013.058.108.298.362.72.164.288.22.508-.31.343-1.04-.8-1.518-2.273-1.684-3.725-.004-.035-.162-1.913-.162-1.913a1.2 1.2 0 011.113-1.281L9.9 5.3zm12.994 8.68c.037.697-.403.704-1.213.591l-1.783-.276c-.265-.053-.385-.099-.313-.147.47-.315 3.268-.93 3.31-.168zm-.915-.083l-.926.042c-.85.077-1.452.24.338.336l.103.003c.815.012 1.264-.359.485-.381zm1.667-3.601h.01c.79.398.067 1.03-.65 1.393-.14.07-.491.176-1.052.315-.241.04-.457.092-.333.16l.01.005c1.952.958-3.123 1.534-2.495 1.285l.38-.148c.68-.266 1.614-.682 1.666-1.337.038-.48 1.253-.442 1.493-.968.048-.106 0-.236-.144-.389-.05-.047-.094-.094-.107-.148-.073-.305.7-.431 1.222-.168zm-2.568-.474c-.135 1.198-2.479 4.192-1.949 2.863l.017-.042c.298-.717.376-2.221 1.337-3.221.25-.26.636.035.595.4zm-7.976-.253c.02-.694 1.002-.968 1.346-.347.01-1.274-1.941-.768-1.346.347z"></path>',
  "brand:zhipu": '<path d="M11.991 23.503a.24.24 0 00-.244.248.24.24 0 00.244.249.24.24 0 00.245-.249.24.24 0 00-.22-.247l-.025-.001zM9.671 5.365a1.697 1.697 0 011.099 2.132l-.071.172-.016.04-.018.054c-.07.16-.104.32-.104.498-.035.71.47 1.279 1.186 1.314h.366c1.309.053 2.338 1.173 2.286 2.523-.052 1.332-1.152 2.38-2.478 2.327h-.174c-.715.018-1.274.64-1.239 1.368 0 .124.018.23.053.337.209.373.54.658.96.8.75.23 1.517-.125 1.9-.782l.018-.035c.402-.64 1.17-.96 1.92-.711.854.284 1.378 1.226 1.099 2.167a1.661 1.661 0 01-2.077 1.102 1.711 1.711 0 01-.907-.711l-.017-.035c-.2-.323-.463-.58-.851-.711l-.056-.018a1.646 1.646 0 00-1.954.746 1.66 1.66 0 01-1.065.764 1.677 1.677 0 01-1.989-1.279c-.209-.906.332-1.83 1.257-2.043a1.51 1.51 0 01.296-.035h.018c.68-.071 1.151-.622 1.116-1.333a1.307 1.307 0 00-.227-.693 2.515 2.515 0 01-.366-1.403 2.39 2.39 0 01.366-1.208c.14-.195.21-.444.227-.693.018-.71-.506-1.261-1.186-1.332l-.07-.018a1.43 1.43 0 01-.299-.07l-.05-.019a1.7 1.7 0 01-1.047-2.114 1.68 1.68 0 012.094-1.101zm-5.575 10.11c.26-.264.639-.367.994-.27.355.096.633.379.728.74.095.362-.007.748-.267 1.013-.402.41-1.053.41-1.455 0a1.062 1.062 0 010-1.482zm14.845-.294c.359-.09.738.024.992.297.254.274.344.665.237 1.025-.107.36-.396.634-.756.718-.551.128-1.1-.22-1.23-.781a1.05 1.05 0 01.757-1.26zm-.064-4.39c.314.32.49.753.49 1.206 0 .452-.176.886-.49 1.206-.315.32-.74.5-1.185.5-.444 0-.87-.18-1.184-.5a1.727 1.727 0 010-2.412 1.654 1.654 0 012.369 0zm-11.243.163c.364.484.447 1.128.218 1.691a1.665 1.665 0 01-2.188.923c-.855-.36-1.26-1.358-.907-2.228a1.68 1.68 0 011.33-1.038c.593-.08 1.183.169 1.547.652zm11.545-4.221c.368 0 .708.2.892.524.184.324.184.724 0 1.048a1.026 1.026 0 01-.892.524c-.568 0-1.03-.47-1.03-1.048 0-.579.462-1.048 1.03-1.048zm-14.358 0c.368 0 .707.2.891.524.184.324.184.724 0 1.048a1.026 1.026 0 01-.891.524c-.569 0-1.03-.47-1.03-1.048 0-.579.461-1.048 1.03-1.048zm10.031-1.475c.925 0 1.675.764 1.675 1.706s-.75 1.705-1.675 1.705-1.674-.763-1.674-1.705c0-.942.75-1.706 1.674-1.706zm-2.626-.684c.362-.082.653-.356.761-.718a1.062 1.062 0 00-.238-1.028 1.017 1.017 0 00-.996-.294c-.547.14-.881.7-.752 1.257.13.558.675.907 1.225.783zm0 16.876c.359-.087.644-.36.75-.72a1.062 1.062 0 00-.237-1.019 1.018 1.018 0 00-.985-.301 1.037 1.037 0 00-.762.717c-.108.361-.017.754.239 1.028.245.263.606.377.953.305l.043-.01zM17.19 3.5a.631.631 0 00.628-.64c0-.355-.279-.64-.628-.64a.631.631 0 00-.628.64c0 .355.28.64.628.64zm-10.38 0a.631.631 0 00.628-.64c0-.355-.28-.64-.628-.64a.631.631 0 00-.628.64c0 .355.279.64.628.64zm-5.182 7.852a.631.631 0 00-.628.64c0 .354.28.639.628.639a.63.63 0 00.627-.606l.001-.034a.62.62 0 00-.628-.64zm5.182 9.13a.631.631 0 00-.628.64c0 .355.279.64.628.64a.631.631 0 00.628-.64c0-.355-.28-.64-.628-.64zm10.38.018a.631.631 0 00-.628.64c0 .355.28.64.628.64a.631.631 0 00.628-.64c0-.355-.279-.64-.628-.64zm5.182-9.148a.631.631 0 00-.628.64c0 .354.279.639.628.639a.631.631 0 00.628-.64c0-.355-.28-.64-.628-.64zm-.384-4.992a.24.24 0 00.244-.249.24.24 0 00-.244-.249.24.24 0 00-.244.249c0 .142.122.249.244.249zM11.991.497a.24.24 0 00.245-.248A.24.24 0 0011.99 0a.24.24 0 00-.244.249c0 .133.108.236.223.247l.021.001zM2.011 6.36a.24.24 0 00.245-.249.24.24 0 00-.244-.249.24.24 0 00-.244.249.24.24 0 00.244.249zm0 11.263a.24.24 0 00-.243.248.24.24 0 00.244.249.24.24 0 00.244-.249.252.252 0 00-.244-.248zm19.995-.018a.24.24 0 00-.245.248.24.24 0 00.245.25.24.24 0 00.244-.25.252.252 0 00-.244-.248z"></path>',
  "brand:moonshot": '<path d="M1.052 16.916l9.539 2.552a21.007 21.007 0 00.06 2.033l5.956 1.593a11.997 11.997 0 01-5.586.865l-.18-.016-.044-.004-.084-.009-.094-.01a11.605 11.605 0 01-.157-.02l-.107-.014-.11-.016a11.962 11.962 0 01-.32-.051l-.042-.008-.075-.013-.107-.02-.07-.015-.093-.019-.075-.016-.095-.02-.097-.023-.094-.022-.068-.017-.088-.022-.09-.024-.095-.025-.082-.023-.109-.03-.062-.02-.084-.025-.093-.028-.105-.034-.058-.019-.08-.026-.09-.031-.066-.024a6.293 6.293 0 01-.044-.015l-.068-.025-.101-.037-.057-.022-.08-.03-.087-.035-.088-.035-.079-.032-.095-.04-.063-.028-.063-.027a5.655 5.655 0 01-.041-.018l-.066-.03-.103-.047-.052-.024-.096-.046-.062-.03-.084-.04-.086-.044-.093-.047-.052-.027-.103-.055-.057-.03-.058-.032a6.49 6.49 0 01-.046-.026l-.094-.053-.06-.034-.051-.03-.072-.041-.082-.05-.093-.056-.052-.032-.084-.053-.061-.039-.079-.05-.07-.047-.053-.035a7.785 7.785 0 01-.054-.036l-.044-.03-.044-.03a6.066 6.066 0 01-.04-.028l-.057-.04-.076-.054-.069-.05-.074-.054-.056-.042-.076-.057-.076-.059-.086-.067-.045-.035-.064-.052-.074-.06-.089-.073-.046-.039-.046-.039a7.516 7.516 0 01-.043-.037l-.045-.04-.061-.053-.07-.062-.068-.06-.062-.058-.067-.062-.053-.05-.088-.084a13.28 13.28 0 01-.099-.097l-.029-.028-.041-.042-.069-.07-.05-.051-.05-.053a6.457 6.457 0 01-.168-.179l-.08-.088-.062-.07-.071-.08-.042-.049-.053-.062-.058-.068-.046-.056a7.175 7.175 0 01-.027-.033l-.045-.055-.066-.082-.041-.052-.05-.064-.02-.025a11.99 11.99 0 01-1.44-2.402zm-1.02-5.794l11.353 3.037a20.468 20.468 0 00-.469 2.011l10.817 2.894a12.076 12.076 0 01-1.845 2.005L.657 15.923l-.016-.046-.035-.104a11.965 11.965 0 01-.05-.153l-.007-.023a11.896 11.896 0 01-.207-.741l-.03-.126-.018-.08-.021-.097-.018-.081-.018-.09-.017-.084-.018-.094c-.026-.141-.05-.283-.071-.426l-.017-.118-.011-.083-.013-.102a12.01 12.01 0 01-.019-.161l-.005-.047a12.12 12.12 0 01-.034-2.145zm1.593-5.15l11.948 3.196c-.368.605-.705 1.231-1.01 1.875l11.295 3.022c-.142.82-.368 1.612-.668 2.365l-11.55-3.09L.124 10.26l.015-.1.008-.049.01-.067.015-.087.018-.098c.026-.148.056-.295.088-.442l.028-.124.02-.085.024-.097c.022-.09.045-.18.07-.268l.028-.102.023-.083.03-.1.025-.082.03-.096.026-.082.031-.095a11.896 11.896 0 011.01-2.232zm4.442-4.4L17.352 4.59a20.77 20.77 0 00-1.688 1.721l7.823 2.093c.267.852.442 1.744.513 2.665L2.106 5.213l.045-.065.027-.04.04-.055.046-.065.055-.076.054-.072.064-.086.05-.065.057-.073.055-.07.06-.074.055-.069.065-.077.054-.066.066-.077.053-.06.072-.082.053-.06.067-.074.054-.058.073-.078.058-.06.063-.067.168-.17.1-.098.059-.056.076-.071a12.084 12.084 0 012.272-1.677zM12.017 0h.097l.082.001.069.001.054.002.068.002.046.001.076.003.047.002.06.003.054.002.087.005.105.007.144.011.088.007.044.004.077.008.082.008.047.005.102.012.05.006.108.014.081.01.042.006.065.01.207.032.07.012.065.011.14.026.092.018.11.022.046.01.075.016.041.01L14.7.3l.042.01.065.015.049.012.071.017.096.024.112.03.113.03.113.032.05.015.07.02.078.024.073.023.05.016.05.016.076.025.099.033.102.036.048.017.064.023.093.034.11.041.116.045.1.04.047.02.06.024.041.018.063.026.04.018.057.025.11.048.1.046.074.035.075.036.06.028.092.046.091.045.102.052.053.028.049.026.046.024.06.033.041.022.052.029.088.05.106.06.087.051.057.034.053.032.096.059.088.055.098.062.036.024.064.041.084.056.04.027.062.042.062.043.023.017c.054.037.108.075.161.114l.083.06.065.048.056.043.086.065.082.064.04.03.05.041.086.069.079.065.085.071c.712.6 1.353 1.283 1.909 2.031L7.222.994l.062-.027.065-.028.081-.034.086-.035c.113-.045.227-.09.341-.131l.096-.035.093-.033.084-.03.096-.031c.087-.03.176-.058.264-.085l.091-.027.086-.025.102-.03.085-.023.1-.026L9.04.37l.09-.023.091-.022.095-.022.09-.02.098-.021.091-.02.095-.018.092-.018.1-.018.091-.016.098-.017.092-.014.097-.015.092-.013.102-.013.091-.012.105-.012.09-.01.105-.01c.093-.01.186-.018.28-.024l.106-.008.09-.005.11-.006.093-.004.1-.004.097-.002.099-.002.197-.002z"></path>',
  "brand:hunyuan": '<path d="M12 0c6.627 0 12 5.373 12 12s-5.373 12-12 12S0 18.627 0 12 5.373 0 12 0zm1.652 1.123l-.01-.001c.533.097 1.023.233 1.41.404 6.084 2.683 7.396 9.214 1.601 14.338a3.781 3.781 0 01-5.337-.328 3.654 3.654 0 01-.884-3.044c-1.934.6-3.295 2.305-3.524 4.45-.204 1.912.324 4.044 2.056 5.634l.245.067C10.1 22.876 11.036 23 12 23c6.075 0 11-4.925 11-11 0-5.513-4.056-10.08-9.348-10.877zM2.748 6.21c-.178.269-.348.536-.51.803l-.235.394.078-.167A10.957 10.957 0 001 12c0 4.919 3.228 9.083 7.682 10.49l.214.065C3.523 18.528 2.84 14.149 6.47 8.68A2.234 2.234 0 102.748 6.21zm10.157-5.172c4.408 1.33 3.61 5.41 2.447 6.924-.86 1.117-2.922 1.46-3.708 2.238-.666.657-1.077 1.462-1.212 2.291A5.303 5.303 0 0112 12.258a5.672 5.672 0 001.404-11.169 10.51 10.51 0 00-.5-.052z"></path>',
  "brand:spark": '<path d="M11.615 0l6.237 6.107c2.382 2.338 2.823 3.743 3.161 6.15-1.197-1.732-1.776-2.02-4.504-2.772C12.48 8.374 11.095 5.933 11.615 0z"></path><path d="M9.32 2.122C4.771 6.367 2 9.182 2 13.08c0 5.76 4.288 9.788 9.745 9.918 5.457.13 9.441-5.284 9.095-8.403-.347-3.118-4.418-3.81-4.418-3.81 1.69 3.16-.13 8.098-4.894 8.098-5.154 0-6.8-6.02-4.2-9.008.82 1.617 1.879 2.563 2.674 3.273.717.64 1.219 1.09 1.136 1.664-.173 1.213-1.385.866-1.385.866.346.607 3.6 1.473 4.59-1.342.613-1.741-.423-2.789-1.714-4.096-1.632-1.651-3.672-3.717-3.31-8.118z"></path>',
  "brand:baichuan": '<path d="M7.333 2h-3.2l-2 4.333V17.8L0 22h5.2l2.028-4.2L7.333 2zm7.334 0h-5.2v20h5.2V2zM16.8 7.733H22V22h-5.2V7.733zM22 2h-5.2v4.133H22V2z"></path>',
  "brand:stepfun": '<path d="M12 0C5.372 0 0 5.372 0 12s5.372 12 12 12 12-5.372 12-12S18.628 0 12 0zM8.762 19.614H4.376v-4.386h4.386v4.386zm5.423 0H9.798v-4.386h4.387v4.386zm0-5.42H9.798V9.81h4.387v4.386zm0-5.418H9.798V4.39h4.387v4.386zm5.422-.004h-4.386V4.386h4.386v4.386z"></path>',
  "brand:sensenova": '<path d="M23 8.333h-7.333v7.334H23V8.333z"></path><path d="M1 1v14.667h7.333V8.333h7.334V1H1z" fill-opacity=".33"></path><path d="M14.038 4.333h.17l1.459 1.456v.17l-1.63-1.626zM13.224 4.333h.17l2.273 2.268v.17l-2.443-2.438zM12.41 4.333h.17l3.087 3.08v.17l-3.257-3.25zM11.596 4.333h.17l3.9 3.892v.108h-.06l-4.01-4zM10.782 4.333h.17l4.01 4h-.17l-4.01-4zM9.968 4.333h.17l4.009 4h-.17l-4.01-4zM9.154 4.333h.17l4.009 4h-.17l-4.01-4zM8.34 4.333h.17l4.01 4h-.17l-4.01-4zM7.521 4.333h.17l4.01 4h-.17l-4.01-4zM6.707 4.333h.17l4.01 4h-.17l-4.01-4zM5.892 4.333h.17l4.009 4h-.17l-4.01-4zM5.077 4.333h.17l4.01 4h-.17l-4.01-4zM4.333 4.403v-.07h.1l4.01 4h-.11v.06l-4-3.99zM4.333 5.215v-.17l4 3.991v.17l-4-3.99zM4.333 6.027v-.17l4 3.991v.17l-4-3.99zM4.333 6.84v-.17l4 3.99v.17l-4-3.99zM4.333 7.652v-.17l4 3.99v.17l-4-3.99zM4.333 8.464v-.17l4 3.99v.17l-4-3.99zM4.333 9.276v-.17l4 3.991v.17l-4-3.991zM4.333 10.088v-.17l4 3.991v.17l-4-3.991zM4.333 10.9v-.17l4 3.991v.17l-4-3.991zM4.333 11.712v-.17l4 3.991v.134h-.036l-3.964-3.955zM4.333 12.526v-.17l3.318 3.31h-.17l-3.148-3.14zM4.333 13.34v-.169l2.502 2.496h-.17L4.333 13.34zM4.333 14.152v-.169l1.688 1.684h-.17l-1.518-1.514zM4.333 14.965v-.17l.874.872h-.17l-.704-.702zM15.667 5.146l-.815-.813h.17l.645.644v.169z"></path><path d="M23 15.667h-7.333V23H23v-7.333z" fill-opacity=".33"></path><path d="M15.667 15.667H8.333V23h7.334v-7.333z"></path>',
  "brand:siliconcloud": '<path clip-rule="evenodd" d="M22.956 6.521H12.522c-.577 0-1.044.468-1.044 1.044v3.13c0 .577-.466 1.044-1.043 1.044H1.044c-.577 0-1.044.467-1.044 1.044v4.174C0 17.533.467 18 1.044 18h10.434c.577 0 1.044-.467 1.044-1.043v-3.13c0-.578.466-1.044 1.043-1.044h9.391c.577 0 1.044-.467 1.044-1.044V7.565c0-.576-.467-1.044-1.044-1.044z"></path>',
  "brand:volcengine": '<path d="M7.29 5.36L3.148 21.737a.215.215 0 00.203.261h8.29a.214.214 0 00.215-.261L7.7 5.359a.214.214 0 00-.41 0z" fill-opacity=".5"></path><path clip-rule="evenodd" d="M4.553 16.18l-1.406 5.558a.214.214 0 00.203.261h2.42-4.551a.214.214 0 01-.214-.26l2.275-8.961a.214.214 0 01.409 0l.864 3.402z"></path><path d="M14.44.15a.214.214 0 00-.41 0L8.366 21.739a.214.214 0 00.214.261H19.9a.214.214 0 00.215-.261L14.44.151z" fill-opacity=".5"></path><path clip-rule="evenodd" d="M16.694 22h3.207a.215.215 0 00.214-.262l-1.839-6.993 1.164-4.592a.214.214 0 01.411 0l2.951 11.586a.214.214 0 01-.214.261h-5.894z"></path><path d="M10.278 7.741L6.685 21.736a.214.214 0 00.214.264h7.17a.216.216 0 00.214-.166.216.216 0 000-.098L10.687 7.742a.214.214 0 00-.409 0z"></path>',
  "brand:tencent": '<path d="M9.976 1L24 9.8l-10.587.015L10.723 23H5.489L8.18 9.8H3.244L1 5.4h8.077L9.976 1z"></path>',
  "brand:tencentcloud": '<path d="M20.0483 17.1416C19.6945 17.4914 18.987 18.0161 17.7488 18.0161C17.2182 18.0161 16.5991 18.0161 16.3338 18.0161C15.98 18.0161 13.3268 18.0161 10.143 18.0161C12.4424 15.8298 14.3881 13.9932 14.565 13.8183C14.7419 13.6434 15.1841 13.2061 15.6263 12.8563C16.5107 12.0692 17.2182 11.9817 17.8373 11.9817C18.7217 11.9817 19.4292 12.3316 20.0483 12.8563C21.2864 13.9932 21.2864 16.0047 20.0483 17.1416ZM21.5518 11.457C20.6674 10.495 19.3408 9.88281 17.9257 9.88281C16.6875 9.88281 15.6263 10.3201 14.6534 11.0197C14.2997 11.3695 13.769 11.7194 13.3268 12.2441C12.9731 12.5939 5.36719 19.9401 5.36719 19.9401C5.80939 20.0276 6.34003 20.0276 6.78223 20.0276C7.22443 20.0276 16.0685 20.0276 16.4222 20.0276C17.1298 20.0276 17.6604 20.0276 18.191 19.9401C19.3408 19.8527 20.4905 19.4154 21.4633 18.5409C23.4975 16.6168 23.4975 13.381 21.5518 11.457Z"></path><path d="M9.1701 10.9323C8.19726 10.2326 7.22442 9.88281 6.07469 9.88281C4.65965 9.88281 3.33304 10.495 2.44864 11.457C0.502952 13.4685 0.502952 16.6168 2.53708 18.6283C3.42148 19.4154 4.30589 19.8527 5.36717 19.9401L7.4013 18.0161C7.04754 18.0161 6.60533 18.0161 6.25157 18.0161C5.10185 17.9287 4.39433 17.5789 3.95212 17.1416C2.71396 15.9172 2.71396 13.9932 3.86368 12.7688C4.48277 12.1566 5.19029 11.8943 6.07469 11.8943C6.60533 11.8943 7.4013 11.9817 8.19726 12.7688C8.55102 13.1186 9.52386 13.8183 9.87763 14.1681H9.96607L11.2927 12.8563V12.7688C10.6736 12.1566 9.70075 11.3695 9.1701 10.9323Z"></path><path d="M18.4564 8.74536C17.4836 6.12171 14.9188 4.28516 12.0003 4.28516C8.5511 4.28516 5.80945 6.82135 5.27881 9.96973C5.54413 9.96973 5.80945 9.88228 6.16321 9.88228C6.51697 9.88228 6.95917 9.96973 7.31294 9.96973C7.75514 7.78336 9.70082 6.20917 12.0003 6.20917C13.946 6.20917 15.6263 7.34608 16.4223 9.00773C16.4223 9.00773 16.5107 9.09518 16.5107 9.00773C17.1298 8.92027 17.8373 8.74536 18.4564 8.74536C18.4564 8.83282 18.4564 8.83282 18.4564 8.74536Z"></path>',
  "brand:alibaba": '<path d="M24 14.014c-2.8 1.512-5.62 2.896-8.759 3.524-.7.139-1.476.139-2.187.043-.678-.085-1.017-.682-.776-1.31.23-.585.536-1.181.93-1.671.852-1.065 1.814-2.034 2.678-3.088a15.75 15.75 0 001.422-2.054c.306-.511.164-1.129-.372-1.384-.897-.437-1.859-.745-2.81-1.075-.11-.043-.274.074-.492.149.273.244.47.425.743.67-2.821.48-5.49 1.16-8.08 2.098-.012.053-.033.095-.023.117.383.585.208 1.032-.35 1.394a2.365 2.365 0 00-.568.522c1.706.5 3.226.213 4.68-.735-.087-.127-.175-.244-.262-.372.546.096.874.394.918.862.011.107-.054.213-.087.32-.077-.086-.175-.17-.24-.267-.045-.064-.056-.138-.088-.245-1.728 1.15-3.587 1.438-5.632.842 0 .404-.022.745.011 1.075.022.287-.098.415-.36.564-.591.362-1.204.735-1.696 1.214-.59.585-.371 1.299.427 1.597.907.34 1.859.35 2.81.234 1.126-.139 2.23-.32 3.456-.49-1.433.67-2.844 1.14-4.33 1.33-1.04.14-2.078.214-3.106-.084-1.476-.415-2.133-1.501-1.75-2.96.361-1.363 1.236-2.449 2.176-3.45 3.139-3.332 7.108-5.024 11.7-5.365 1.072-.074 2.155.064 3.16.511 1.411.639 2.002 1.99 1.313 3.354-.448.905-1.072 1.735-1.695 2.555-.612.809-1.301 1.554-1.946 2.331-.186.234-.361.48-.503.745-.274.5-.088.83.492.778 1.213-.118 2.45-.213 3.62-.511 1.716-.437 3.389-1.054 5.084-1.597.175-.043.339-.107.492-.17z"></path>',
  "brand:baiducloud": '<path d="M21.715 5.61l-3.983 2.31a.903.903 0 01-.896 0L12.44 5.384a.903.903 0 00-.897 0L7.156 7.92a.903.903 0 01-.896 0L2.276 5.617 12.002 0l9.713 5.61z"></path><path d="M18.641 9.467a.89.89 0 00-.438.77v5.072a.896.896 0 01-.445.77l-4.428 2.51a.884.884 0 00-.445.777v4.607l4.429-2.536 5.31-3.047V7.157l-3.983 2.31z"></path><path d="M10.98 18.941a.936.936 0 00-.305-.352l-4.429-2.516a.903.903 0 01-.431-.764v-5.078a.89.89 0 00-.452-.757l-.451-.26L1.38 7.158V18.39l5.311 3.047L11.126 24v-4.608a.881.881 0 00-.146-.45z"></path>',
  "brand:huaweicloud": '<path d="M10.341 17.042s.062-.061 0-.061C7.516 10.902 3.646 6.22 3.646 6.22S1.557 8.168 1.68 10.174c.061 1.52 1.228 2.37 1.228 2.37 1.843 1.763 6.266 4.012 7.31 4.499h.123zm-.737 1.52c0-.061-.123-.061-.123-.061l-7.371.243c.798 1.398 2.15 2.492 3.563 2.188.983-.243 3.194-1.763 3.87-2.25.123-.12.061-.12.061-.12zm.123-.67c.062-.06 0-.12 0-.12C6.471 15.581.206 12.3.206 12.3c-.553 1.763.184 3.161.184 3.161.798 1.702 2.334 2.189 2.334 2.189.676.303 1.413.303 1.413.303h5.529c.061 0 .061-.06.061-.06zm.492-14.831c-.308 0-1.168.243-1.168.243-1.965.486-2.395 2.249-2.395 2.249-.369 1.094 0 2.31 0 2.31.675 2.857 3.87 7.598 4.545 8.57l.062.062c.061 0 .061-.061.061-.061C12.43 5.796 10.22 3.06 10.22 3.06zm2.457 13.373c.061 0 .123-.061.123-.061.737-1.033 3.87-5.714 4.545-8.57 0 0 .369-1.399 0-2.31 0 0-.491-1.764-2.457-2.25 0 0-.553-.121-1.167-.243 0 0-2.211 2.796-1.106 13.312 0 .122.062.122.062.122zm1.72 2.067s-.062 0-.062.06v.122c.738.486 2.826 2.006 3.87 2.249 0 0 1.905.669 3.563-2.188l-7.371-.243zm9.398-6.261s-6.265 3.343-9.521 5.531c0 0-.062.06-.062.122 0 0 0 .06.062.06h5.651s.553 0 1.29-.303c0 0 1.536-.487 2.396-2.25 0-.06.737-1.458.184-3.16zM13.66 17.042s.061.06.122 0c1.045-.547 5.468-2.736 7.31-4.499 0 0 1.168-.911 1.23-2.37.122-2.067-1.967-3.951-1.967-3.951s-3.87 4.559-6.695 10.698c0 0-.062.06 0 .122z"></path>',
  "brand:xiaomimimo": '<path d="M.958 15.936a.459.459 0 01.459.44v2.729a.46.46 0 01-.918 0v-2.729a.459.459 0 01.459-.44zm4.814-2.035a.46.46 0 01.553.45v4.754a.458.458 0 11-.918 0V15.48L3.74 17.202a.462.462 0 01-.655.016.462.462 0 01-.065-.082L.628 14.67a.459.459 0 01.658-.637l2.124 2.187 2.127-2.188a.46.46 0 01.235-.13zm2.068.004a.46.46 0 01.458.445v4.755a.46.46 0 01-.458.458.459.459 0 01-.458-.458V14.35a.459.459 0 01.458-.445zm1.973 2.014a.46.46 0 01.46.457v2.729a.46.46 0 01-.784.324.46.46 0 01-.134-.324v-2.729a.46.46 0 01.458-.458zm.002-2.045a.458.458 0 01.328.157l2.127 2.19 2.125-2.19a.459.459 0 01.784.318v4.756a.46.46 0 01-.455.458.46.46 0 01-.458-.458V15.48l-1.667 1.723a.46.46 0 01-.65.008l-.005-.005c0-.002-.002-.002-.004-.003l-2.455-2.534a.46.46 0 01-.008-.667.461.461 0 01.338-.128zm6.797 1.206a.46.46 0 01.53.651A1.966 1.966 0 0019.81 18.4a.462.462 0 01.623.18.46.46 0 01-.181.624 2.863 2.863 0 01-1.38.353l-.142-.004a2.88 2.88 0 01-2.393-4.263.461.461 0 01.274-.21zm.864-.931a2.884 2.884 0 013.915 3.914.46.46 0 01-.402.24l-.057-.004a.458.458 0 01-.164-.055.46.46 0 01-.182-.622 1.967 1.967 0 00-2.669-2.67.459.459 0 11-.441-.803zM9.59 6.368c1.481 0 1.696 1.202 1.696 1.654v2.648h-.917v-.432c-.26.346-.792.535-1.36.535-.133 0-1.289-.03-1.384-1.136-.082-.932.675-1.61 2.053-1.61h.691c0-.563-.367-.886-.983-.886-.44.013-.864.174-1.2.458l-.36-.664c.484-.379 1.012-.567 1.764-.567zm4.427.1c1.263 0 2.082.97 2.083 2.15 0 1.181-.824 2.154-2.083 2.154-1.26 0-2.084-.972-2.084-2.152 0-1.18.82-2.153 2.084-2.153zm6.801.015c.68 0 1.202.465 1.197 1.548v2.642H21.1V8.29c0-.312-.002-.98-.63-.98s-.628.667-.628.838v2.524h-.89V8.148c0-.17-.001-.838-.63-.838-.628 0-.628.668-.628.98v2.383h-.917v-4.03h.917V7a1.22 1.22 0 01.947-.516c.398 0 .76.193.982.686a1.321 1.321 0 011.195-.686zm-18.093.872l1.457-1.772H5.32L3.311 8.07l2.14 2.602H4.24L2.725 8.796 1.21 10.672H0L2.138 8.07.13 5.583h1.138l1.458 1.772zm4.149 3.317h-.916V6.644h.916v4.028zm16.99 0h-.916V6.644h.916v4.028zM9.925 8.71c-1.055 0-1.359.412-1.326.742.032.329.324.537.757.537a1.013 1.013 0 001.014-.968l.002-.31h-.447zM14.018 7.3c-.663 0-1.184.487-1.184 1.32 0 .832.52 1.32 1.184 1.32.662 0 1.182-.49 1.182-1.32 0-.832-.52-1.32-1.182-1.32zM6.417 5.001a.568.568 0 01.587.582.588.588 0 01-1.175 0A.57.57 0 016.417 5zm16.991 0a.57.57 0 01.592.582.588.588 0 01-1.174 0 .57.57 0 01.357-.542.572.572 0 01.225-.04z"></path>',
  "brand:yi": '<path d="M18.62 13.927c.611 0 1.107.505 1.107 1.128v5.817c0 .623-.496 1.128-1.108 1.128a1.118 1.118 0 01-1.108-1.128v-5.817c0-.623.496-1.128 1.108-1.128zM16.59 3.052a1.094 1.094 0 011.562-.129c.466.404.522 1.116.126 1.59l-5.938 7.111v9.147c0 .624-.496 1.129-1.108 1.129a1.118 1.118 0 01-1.108-1.129v-9.477l.003-.088.01-.087c.015-.232.102-.462.261-.654l6.192-7.413zM2.906 2.256a1.094 1.094 0 011.559.157l4.387 5.45a1.142 1.142 0 01-.155 1.587 1.094 1.094 0 01-1.559-.157l-4.387-5.45a1.144 1.144 0 01.06-1.498l.095-.09z"></path><ellipse cx="20.146" cy="10.692" rx="1.354" ry="1.379"></ellipse>',
  "brand:internlm": '<path d="M5.54 19.662s2.24-.25 2.365-.29c.125-.042 2.45.082 2.45.082l1.493.374 1.37.498.373.125 2.033-.748 2.45-.373 1.659.041 1.286.166.54.166-.042 2.242-1.12-.291-2.159-.166-1.494.124-1.286.291-1.161.374-.83.332-1.744-.664-2.116-.416H7.158l-1.618.291v-2.158z" fill-opacity=".5"></path><path d="M13.46 23c-3.773-2.078-7.78-.832-7.82-.819l-.453.144v-2.86l.24-.078c.174-.056 4.324-1.354 8.366.871l-.333.607c-3.244-1.786-6.66-1.115-7.58-.885V21.4c1.203-.286 4.595-.834 7.913.993L13.46 23V23z"></path><path d="M13.413 23l-.334-.607c3.319-1.827 6.71-1.279 7.914-.993v-1.419c-.92-.231-4.337-.9-7.58.885l-.334-.607c4.042-2.225 8.192-.927 8.366-.87l.24.077v2.862l-.452-.147c-.04-.013-4.046-1.258-7.82.819z"></path><path d="M17.756 16.476a.904.904 0 00-.264-.651.822.822 0 00-.632-.255.997.997 0 00-.644.293c-.175.212-.26.433-.259.685a.874.874 0 00.256.632c.175.187.39.272.644.255.246 0 .459-.1.633-.293a.97.97 0 00.268-.667l-.002.001zM10.769 17.143a.928.928 0 00.264-.658.993.993 0 00-.262-.679.908.908 0 00-.633-.227 1.089 1.089 0 00-.644.274 1.005 1.005 0 00-.265.685c0 .25.089.465.264.643.17.187.383.271.636.255.26-.008.471-.1.639-.293z" fill-opacity=".5"></path><path d="M13.4 19.65c-.693 0-1.374-.058-1.895-.192-1.403-.36-2.52-1.01-3.413-1.986-.929-1.017-.988-1.996-1.05-3.033-.008-.133-.016-.267-.026-.405-.083-1.147-.626-2.941-.631-2.958l-.043-.141.086-.119A6.966 6.966 0 019.44 8.441c1.128-.47 2.47-.716 4.105-.752 2.721-.159 5.688.973 7.056 2.692l.086.109-.62 2.89c-.006.155-.052.968-.276 2.63-.263 1.947-2.668 3.061-3.903 3.377-.628.162-1.57.262-2.488.262zm-6.41-8.603c.134.46.538 1.912.613 2.944.01.139.018.277.026.412.06 1.01.109 1.809.896 2.672.815.89 1.837 1.484 3.125 1.814 1.092.28 3.061.194 4.091-.071.887-.228 3.24-1.19 3.468-2.889.24-1.786.272-2.593.273-2.6v-.026l.572-2.664c-.9-1.728-1.433-2.082-2.578-2.514-1.206-.455-2.677.075-3.903.148h-.01c-3.126.068-5.418-.935-6.574 2.773h.001z"></path><path d="M19.545 10.862c.223.573.317.86.526 1.386 0 0 .552-.887.727-1.522.175-.641.068-1.458-.07-2.221-.344-1.282-.612-1.381-1.647-2.14a8.668 8.668 0 00-1.565-.84 12.303 12.303 0 00-3.83-.8 12.175 12.175 0 00-3.842.57 8.258 8.258 0 00-1.602.745c-1.075.695-1.823 1.674-2.24 2.932-.112.473-.29.927-.245 1.365.2 2.01 1.512 2.893 1.422 2.409-.117-.625-.042-.994.119-1.592.304-1.13 1.025-1.965 2.163-2.497h.004c.221-.062 1.344-.7 2.834.062.396.17 1.088.629 1.434.618.347-.01.846-.345 1.21-.572.683-.428 1.33-.574 2.184-.303 1.243.39 2.005 1.274 2.418 2.401z"></path><path d="M1.217 9.86l.934.274 1.071-.055.77-.522.825-.742.604-.825.77-.797.741-.467 1.016-.22-.687 1.209-.577.576-1.209 1.676-.549.825-.632.44-.907.604s-.797.165-.879.192c-.081.028-.741.138-.741.138l-.577-.028-.44-.137.412-.825.056-.604v-.714l-.001.002z" fill-opacity=".5"></path><path d="M3.607 5.108l-.083.63-.22.441-.274.412-.688.412.825.412.907.357.934.193.412.028.99-.688 1.043-.934-.357-.11-1.29-.137-.963-.358-.687-.356-.55-.302z" fill-opacity=".5"></path><path d="M1.521 12.399c-.29 0-.596-.018-.917-.051L0 12.278l.298-.19.159-.173c.022-.033.085-.144.19-.377v-.002c.17-.365.228-.975.177-1.813l-.036-.564.435.36c.454.376 1.024.466 1.74.272.64-.182 1.337-.78 2.068-1.774.673-.968 1.64-1.624 2.88-1.952l.116-.031.783.61-.704-.05a2.182 2.182 0 00-.191.206l-.014.017-.018.016c-.404.718-.982 1.426-1.56 2.201l-.008.014c-.089.156-.18.317-.279.477v.009l-.032.051c-.592.962-1.243 1.683-1.935 2.145-.635.445-1.49.67-2.548.67v-.001zm-.5-.505c1.194.077 2.124-.112 2.77-.567l.005-.003c.626-.417 1.223-1.078 1.773-1.964a.244.244 0 01.041-.074c.098-.159.19-.321.28-.48v-.001c.392-.75.842-1.417 1.343-1.988-.748.33-1.341.82-1.8 1.481l-.004.006c-.808 1.101-1.572 1.742-2.333 1.958-.673.182-1.263.15-1.764-.095.01.69-.068 1.207-.237 1.573-.026.058-.05.108-.072.153h-.002z"></path><path d="M1.577 12.399c-.29 0-.596-.018-.917-.051l.05-.486c1.371.145 2.425-.035 3.136-.535l.006-.003c.626-.417 1.222-1.078 1.772-1.963a.277.277 0 01.079-.116l.32.37a.22.22 0 00.072-.141l-.005.058-.03.052c-.592.962-1.243 1.683-1.935 2.145-.636.445-1.49.67-2.548.67zM5.751 7.717a9.381 9.381 0 01-.311.016c-.823.029-1.7-.2-2.615-.682.792-.512 1.013-1.096.982-1.621.189.15.386.281.591.393 1.345.758 2.766.878 5.195.198l-.165-.46c-2.308.637-3.558.532-4.793-.165a3.803 3.803 0 01-.967-.759l-.033-.036-.5-.542.094.697c.014.058.3 1.417-1.01 2.08l-.398.201.383.228c1.073.638 2.114.96 3.094.96l.453-.507v-.001zM11.93 15.21a.405.405 0 01-.366-.253c-.326-.745-.582-1.055-.969-1.525-.39-.474-1.223-1.277-1.36-1.393-.184-.156-.236-.368-.126-.515.055-.072.219-.219.556.005.683.452 2.198 1.812 2.608 2.904.15.397 0 .667-.201.749a.367.367 0 01-.143.028h.001zM14.877 15.23a.37.37 0 01-.146-.03c-.201-.085-.346-.357-.192-.752.424-1.086 1.957-2.427 2.645-2.87.34-.22.502-.072.556.002.109.147.054.358-.131.512-.139.115-.982.905-1.379 1.376-.392.465-.651.772-.988 1.513a.404.404 0 01-.364.25v-.002z"></path><path d="M16.382 3.316c.01-.566-.265-1.054-.827-1.462-.57-.4-1.252-.602-2.045-.608-.792-.006-1.471.189-2.031.587-.563.401-.85.884-.857 1.445.002.176.017.336.04.486 2.1-.676 3.981-.62 5.64.167.045-.21.072-.414.08-.616v.001z" fill-opacity=".5"></path><path d="M7.6 14.716l-.01-.024a1.824 1.824 0 01-.072-.192l-.059-.189-.388.013-.03.326c.002.013.009.044.016.1v.011c.003.02.004.036.008.052a.555.555 0 01-.164.431c-.112.12-.258.172-.45.164-.24-.01-.32-.105-.358-.176-.105-.19-.112-.291-.107-.336.015-.123.04-.254.077-.385.055-.206.013-.444-.126-.708l-.143-.272a1.787 1.787 0 01-.14-.384.974.974 0 01.022-.458.641.641 0 01.264-.374.695.695 0 01.496-.1l.015.002h.015c.192 0 .349.02.469.051a2.208 2.208 0 01-.027-.58 1.5 1.5 0 00-.38-.107H6.52l-.095-.008a1.369 1.369 0 00-.826.189c-.272.16-.456.394-.544.7a1.691 1.691 0 00-.03.815c.008.041.017.09.033.136.043.135.113.285.21.446.148.243.193.323.205.35l.005.009c.018.033.022.084.01.15l-.005.023a7.4 7.4 0 01-.034.172c-.115.298-.127.574-.036.815a.964.964 0 00.486.558c.134.066.288.108.46.125.094.01.192.01.294.005a.957.957 0 00.784-.454 1.13 1.13 0 00.17-.87l-.004-.026H7.6zM21.925 12.059a1.165 1.165 0 00-.556-.697h-.001a1.325 1.325 0 00-.797-.175l-.031.003-.093.011h-.008a1.553 1.553 0 00-.528.197 1.959 1.959 0 01-.016.563l.1-.04c.128-.053.302-.095.532-.13l.013-.002a.567.567 0 01.474.103c.155.113.26.254.32.428.05.164.057.305.022.43a2.77 2.77 0 01-.144.41 9.169 9.169 0 01-.191.383.908.908 0 00-.102.57c.024.176.05.322.078.446a.608.608 0 01-.036.329l-.003.006c-.037.117-.235.18-.35.208-.263.063-.381-.033-.451-.12a.78.78 0 01-.173-.51l.004-.053a.806.806 0 01.014-.093l-.008-.337-.431.01-.046.185a1.285 1.285 0 01-.064.188l-.011.027-.005.029c-.05.307.013.598.187.868l.004.006c.19.274.463.426.787.437.087.005.17.002.25-.004.192-.018.363-.069.509-.15a.992.992 0 00.459-.567c.085-.252.068-.527-.05-.816l-.03-.171-.002-.013a.306.306 0 01.015-.18c.045-.108.106-.233.181-.375.098-.173.162-.32.196-.444a.665.665 0 00.033-.152 1.75 1.75 0 00-.053-.806l.002-.002zM16.59 3.853c.033-.185.053-.359.06-.533.012-.648-.301-1.209-.93-1.667-.609-.427-1.344-.646-2.184-.653-.843-.008-1.575.207-2.176.633-.628.45-.951 1.002-.96 1.643v.006c.002.128.01.256.026.39a.38.38 0 00-.095.23v.01c0 .216.032.433.097.643l.001.006c.09.265.245.518.46.75l.063.068.567.063c.485.282 1.132.433 1.928.447h.103c.587 0 1.1-.072 1.527-.213l.011-.004c.16-.063.316-.138.465-.224.452.043.791-.18.965-.633l.043-.046-.002-.065c.067-.205.184-.608.03-.851h.001zM11.643 2.03c.514-.365 1.149-.547 1.888-.542.74.006 1.38.196 1.903.562.497.361.735.774.727 1.255-.004.089-.01.18-.023.274a6.882 6.882 0 00-2.685-.527c-.816 0-1.67.13-2.558.39a4.038 4.038 0 01-.006-.165c.006-.482.253-.89.754-1.247zm4.513 2.293l-.165.357s-.215.311-.45.272l-.092-.015-.078.049a2.724 2.724 0 01-.454.226c-.397.13-.89.192-1.462.184-.708-.014-1.276-.14-1.688-.38l-.037-.021-.048-.03-.491-.054c-.094-.11-.226-.34-.226-.34l-.135-.392-.008-.204c1.988-.626 3.79-.574 5.355.155.002.029-.02.193-.02.193zm.147.364v-.004l.003.004h-.003z"></path>',
  "brand:ai360": '<path clip-rule="evenodd" d="M12 0h.018c1.473-.002 2.88.261 4.179.754C20.755 2.456 24 6.85 24 12c0 6.627-5.373 12-12 12S0 18.627 0 12 5.373 0 12 0zm8.604 18.967A11.024 11.024 0 0023.07 12c0-1.717-.39-3.344-1.089-4.794a2.59 2.59 0 01-3.214.62 6.278 6.278 0 01-1.333-.992C16.283 5.73 15.109 4.66 13.696 3.9c-3.211-1.729-6.825-1.501-9.695.447A11.033 11.033 0 00.93 12c0 1.663.367 3.241 1.024 4.657.75-.973 2.131-1.346 3.232-.71.667.384 1.257.92 1.837 1.447l.176.16c1.365 1.234 2.794 2.355 4.558 2.965 3.053 1.053 6.356.437 8.847-1.552z"></path><path d="M5.643 10.312c-.83.11-1.401.766-1.408 1.618a1.715 1.715 0 001.45 1.72c.805.128 1.64-.426 1.87-1.26.046-.167.076-.338.106-.51.025-.14.05-.282.084-.42.318-1.317 1.237-1.95 2.788-1.93 1.086.013 1.318.271 1.68 1.855.017.076.043.151.07.226.26.714.976 1.17 1.67 1.065a1.647 1.647 0 001.38-1.438c.083-.729-.348-1.264-1.122-1.575-.34-.136-.664-.158-.995-.141-.726.037-1.121-.36-1.339-.977a3.359 3.359 0 01-.134-.65c-.014-.093-.027-.186-.043-.278-.156-.887-.835-1.51-1.669-1.532-.791-.02-1.464.551-1.665 1.418l-.06.27-.025.117c-.355 1.636-.974 2.205-2.638 2.422z"></path><path d="M18.059 13.644c.989-.206 1.577-.838 1.592-1.697.015-.83-.624-1.582-1.46-1.724-.77-.13-1.599.383-1.844 1.18-.069.22-.117.448-.165.676-.06.29-.122.58-.225.854-.367.986-1.593 1.546-2.926 1.394-.824-.095-1.106-.446-1.342-1.674-.18-.938-.864-1.535-1.681-1.467-.85.07-1.515.829-1.468 1.673.05.892.678 1.44 1.705 1.489 1.375.064 1.75.396 1.926 1.787.067.531.267.967.685 1.288 1.02.783 2.407.208 2.66-1.108l.022-.114c.152-.796.3-1.577 1.04-2.101.36-.255.761-.326 1.166-.397.105-.019.21-.037.315-.06z"></path><path d="M13.83 7.961a.755.755 0 11-1.51 0 .755.755 0 011.51 0z"></path><path d="M10.809 16.678a.755.755 0 100-1.511.755.755 0 000 1.51z"></path>',
  "brand:jimeng": '<path d="M5.257 1.808C8.768 6.74 14.431 9.45 20.064 8.403a7.398 7.398 0 001.281-.38c.855-.33 1.975 1.01 1.326 1.658-.43.428-.84.82-1.208 1.147a51.149 51.149 0 01-8.389 6.044 51.146 51.146 0 01-9.49 4.263c-.453.15-.98.304-1.546.457-.885.238-1.484-1.4-.77-1.975.378-.306.713-.617.978-.927C5.969 14.336 6.299 8.174 3.717 2.697a18.2 18.2 0 01-.364-.84C2.995.98 4.042.335 4.656 1.055c.243.284.453.545.601.753zM19.53 13.695c-2.324 2.863-2.816 5.944-2.378 8.583l.024.16c.117.79-.816 1.277-1.448.788a12.813 12.813 0 00-.093-.072c-2.12-1.614-4.62-2.828-7.948-2.446a27.95 27.95 0 006.086-2.627c2.21-1.275 4.147-2.774 5.756-4.386z"></path>',
  "brand:kling": '<path clip-rule="evenodd" d="M5.493 21.234c-1.112-1.451-1.109-4.263-.081-7.459l-4.557-2.63a1.683 1.683 0 01-.85-1.304 1.505 1.505 0 01.08-.622 13.18 13.18 0 011.037-2.255c3.476-6.02 10.916-8.23 16.619-4.938.46.266.82.67 1.081 1.184.785 1.545.685 4.096-.234 6.954l4.557 2.631c.339.196.596.492.736.832a1.53 1.53 0 01.034 1.093 13.146 13.146 0 01-1.037 2.255c-3.476 6.02-10.916 8.23-16.619 4.938a2.6 2.6 0 01-.766-.68zm11.096-6.615c-2.073 3.591-5.808 5.316-8.343 3.852-1.267-.731-1.994-2.122-2.145-3.778-.095-1.035.036-2.173.4-3.32.217-.684.517-1.37.902-2.039l.008-.014c2.073-3.59 5.808-5.315 8.343-3.852.633.366 1.13.895 1.49 1.54.986 1.772.922 4.415-.285 6.914-.111.23-.232.457-.362.683l-.008.014z"></path>',
  "brand:hailuo": '<path d="M24 12C24 5.373 18.6-.017 11.97 0 5.39.017.015 5.39 0 11.97-.017 18.6 5.373 24 12 24h7.885a4.108 4.108 0 004.108-4.108V12.4c.004-.133.007-.266.007-.4zM5.829 18.664c-1.91-1.63-3.088-4.24-3.033-6.9.004-.186.013-.372.03-.558v-.012c.277-3.174 2.327-6.134 5.2-7.509 2.874-1.375 6.466-1.112 9.11.664 2.644 1.777 4.243 5.004 4.056 8.184a11.38 11.38 0 01-.329 2.063c-.066.27-.147.549-.338.75-.19.201-.524.295-.75.134-.216-.154-.248-.456-.266-.72-.15-2.134-.72-4.335-2.162-5.915A6.636 6.636 0 0013.1 6.743a6.858 6.858 0 00-4.577 1.252c-1.099.787-1.962 1.914-2.38 3.2-.416 1.285-.374 2.726.175 3.962a5.24 5.24 0 001.9 2.24c1.467.963 3.475 1.1 5 .23 1.524-.87 2.435-2.758 2.047-4.47-.389-1.712-2.124-3.047-3.87-2.866-.266.027-.648-.002-.657-.27-.008-.207.241-.316.445-.353 1.771-.318 3.67.582 4.64 2.097.973 1.515 1.022 3.544.229 5.16-.794 1.615-2.37 2.795-4.118 3.221-2.357.575-4.491-.105-6.103-1.482h-.002z"></path>',
  "brand:vidu": '<path d="M20.607 2.247c-2.917-.966-5.426 1.084-6.011 2.96 0 0-2.105 6.76-3.002 9.58-.428 1.346-1.489 3.548-3.487 3.548-1.627 0-2.463-1.527-2.816-2.437L2.865 9.431c-.281-.681.013-2.04 1.14-2.447 1.204-.432 1.978.575 2.178 1.11l3.022 7.74c.72-.928 1.178-2.438 1.476-3.507l-1.984-5.21C7.756 4.686 5.267 3.58 2.962 4.43 1.095 5.118-.702 7.474.275 10.435l2.504 6.44c.38.976 1.881 4.163 5.275 4.163 4.073 0 5.601-3.473 6.449-6.218.424-1.373 2.749-8.797 2.749-8.797.338-1.109 1.71-1.428 2.568-1.148.605.196 1.698 1.031 1.345 2.325-.066.236-1.92 6.209-2.604 8.026-.357.948-1.262 3.006-3.324 2.72-.628 1.39-1.15 2.199-1.94 2.925 2.572 1.218 6.32-.009 7.898-4.776.586-1.773 2.644-8.166 2.644-8.166.598-1.963-.469-4.768-3.232-5.682z"></path>',
  "brand:comfyui": '<path d="M5.485 23.76c-.568 0-1.026-.207-1.325-.598-.307-.402-.387-.964-.22-1.54l.672-2.315a.605.605 0 00-.1-.536.622.622 0 00-.494-.243H2.085c-.568 0-1.026-.207-1.325-.598-.307-.403-.387-.964-.22-1.54l2.31-7.917.255-.87c.343-1.18 1.592-2.14 2.786-2.14h2.313c.276 0 .519-.18.595-.442l.764-2.633C9.906 1.208 11.155.249 12.35.249l4.945-.008h3.62c.568 0 1.027.206 1.325.597.307.402.387.964.22 1.54l-1.035 3.566c-.343 1.178-1.593 2.137-2.787 2.137l-4.956.01H11.37a.618.618 0 00-.594.441l-1.928 6.604a.605.605 0 00.1.537c.118.153.3.243.495.243l3.275-.006h3.61c.568 0 1.026.206 1.325.598.307.402.387.964.22 1.54l-1.036 3.565c-.342 1.179-1.592 2.138-2.786 2.138l-4.957.01h-3.61z"></path>',
  "brand:yuanbao": '<path d="M12.014.648c-6.628 0-12 5.09-12 11.367 0 6.277 5.372 11.366 12 11.366s12-5.09 12-11.366c0-6.277-5.372-11.367-12-11.367zm5.849 15.481c-4.305 3.1-10.584 2.523-13.481-1.444-2.86-3.918-1.351-9.703 2.685-13.02-1.866 1.676-2.67 5.01-1.282 6.909 1.471 2.015 4.794 1.746 6.958.113 2.435-1.84 6.036-1.794 7.234.954.91 2.208.067 4.93-2.114 6.487v.001z"></path><path d="M14.81 14.914a.669.669 0 01-.536-.269l-1.02-1.37a.67.67 0 01.005-.807l1.021-1.328a.669.669 0 011.06.814l-.713.926.72.964a.67.67 0 01-.534 1.067l-.002.003zM10.877 12.913c0 1.797-.357 2.135-1.162 2.135-.805 0-1.162-.338-1.162-2.135 0-1.798.357-2.136 1.162-2.136.805 0 1.162.338 1.162 2.136z"></path>'
};
var APPEARANCE_ICON_KEYWORDS = {
  "lucide:rocket": ["\u706B\u7BAD"],
  "lucide:user": ["\u7528\u6237", "\u4EBA"],
  "lucide:users": ["\u7528\u6237", "\u4EBA", "\u7528\u6237\u7EC4"],
  "lucide:user-plus": ["\u7528\u6237"],
  "lucide:user-check": ["\u7528\u6237"],
  "lucide:settings": ["\u8BBE\u7F6E"],
  "lucide:cog": ["\u8BBE\u7F6E"],
  "lucide:sliders-horizontal": ["\u8BBE\u7F6E"],
  "lucide:search": ["\u641C\u7D22"],
  "lucide:house": ["\u9996\u9875", "\u623F\u5B50"],
  "lucide:file": ["\u6587\u4EF6"],
  "lucide:file-text": ["\u6587\u4EF6"],
  "lucide:file-plus": ["\u6587\u4EF6"],
  "lucide:folder": ["\u6587\u4EF6\u5939"],
  "lucide:folder-open": ["\u6587\u4EF6\u5939"],
  "lucide:folder-plus": ["\u6587\u4EF6\u5939"],
  "lucide:star": ["\u661F", "\u661F\u661F", "\u6536\u85CF"],
  "lucide:heart": ["\u5FC3", "\u6536\u85CF"],
  "lucide:bookmark": ["\u6536\u85CF"],
  "lucide:flag": ["\u65D7"],
  "lucide:tag": ["\u6807\u7B7E"],
  "lucide:tags": ["\u6807\u7B7E"],
  "lucide:palette": ["\u989C\u8272", "\u8C03\u8272\u677F"],
  "lucide:brush": ["\u989C\u8272"],
  "lucide:paintbrush": ["\u989C\u8272"],
  "lucide:image": ["\u56FE\u7247"],
  "lucide:images": ["\u56FE\u7247"],
  "lucide:video": ["\u89C6\u9891"],
  "lucide:music": ["\u97F3\u4E50"],
  "lucide:camera": ["\u76F8\u673A"],
  "lucide:smartphone": ["\u624B\u673A"],
  "lucide:laptop": ["\u7535\u8111"],
  "lucide:monitor": ["\u7535\u8111"],
  "lucide:wifi": ["\u7F51\u7EDC"],
  "lucide:battery": ["\u7535\u6C60"],
  "lucide:power": ["\u7535\u6E90"],
  "lucide:zap": ["\u95EA\u7535"],
  "lucide:signal": ["\u7F51\u7EDC"],
  "lucide:bell": ["\u901A\u77E5"],
  "lucide:bell-off": ["\u901A\u77E5"],
  "lucide:mail": ["\u90AE\u4EF6"],
  "lucide:inbox": ["\u90AE\u4EF6"],
  "lucide:send": ["\u53D1\u9001", "\u6D88\u606F"],
  "lucide:share": ["\u5206\u4EAB"],
  "lucide:share-2": ["\u5206\u4EAB"],
  "lucide:link": ["\u94FE\u63A5"],
  "lucide:link-2": ["\u94FE\u63A5"],
  "lucide:external-link": ["\u94FE\u63A5"],
  "lucide:copy": ["\u590D\u5236"],
  "lucide:clipboard": ["\u526A\u8D34\u677F"],
  "lucide:clipboard-check": ["\u526A\u8D34\u677F", "\u4EFB\u52A1"],
  "lucide:clipboard-list": ["\u526A\u8D34\u677F"],
  "lucide:save": ["\u4FDD\u5B58"],
  "lucide:download": ["\u4E0B\u8F7D"],
  "lucide:upload": ["\u4E0A\u4F20"],
  "lucide:cloud": ["\u4E91"],
  "lucide:cloud-upload": ["\u4E91"],
  "lucide:cloud-download": ["\u4E91"],
  "lucide:database": ["\u6570\u636E\u5E93"],
  "lucide:server": ["\u670D\u52A1\u5668"],
  "lucide:hard-drive": ["\u6570\u636E\u5E93", "\u786C\u76D8"],
  "lucide:network": ["\u7F51\u7EDC"],
  "lucide:router": ["\u7F51\u7EDC"],
  "lucide:code": ["\u4EE3\u7801"],
  "lucide:terminal": ["\u7EC8\u7AEF"],
  "lucide:bug": ["\u8C03\u8BD5"],
  "lucide:test-tube": ["\u6D4B\u8BD5"],
  "lucide:flask-conical": ["\u6D4B\u8BD5"],
  "lucide:microscope": ["\u6D4B\u8BD5"],
  "lucide:book": ["\u4E66"],
  "lucide:book-open": ["\u4E66"],
  "lucide:library": ["\u4E66"],
  "lucide:notebook": ["\u7B14\u8BB0"],
  "lucide:notebook-pen": ["\u7B14\u8BB0"],
  "lucide:brain": ["\u5927\u8111"],
  "lucide:lightbulb": ["\u60F3\u6CD5", "\u706F\u6CE1"],
  "lucide:sparkles": ["\u60F3\u6CD5", "\u9B54\u6CD5"],
  "lucide:award": ["\u5956\u676F"],
  "lucide:trophy": ["\u5956\u676F"],
  "lucide:target": ["\u76EE\u6807"],
  "lucide:crosshair": ["\u76EE\u6807"],
  "lucide:map": ["\u5730\u56FE"],
  "lucide:map-pin": ["\u5730\u56FE"],
  "lucide:globe": ["\u5730\u7403"],
  "lucide:plane": ["\u98DE\u673A"],
  "lucide:car": ["\u6C7D\u8F66"],
  "lucide:package": ["\u5305\u88F9"],
  "lucide:box": ["\u5305\u88F9"],
  "lucide:boxes": ["\u5305\u88F9"],
  "lucide:archive": ["\u5B58\u6863"],
  "lucide:layers": ["\u56FE\u5C42"],
  "lucide:layout-grid": ["\u7F51\u683C"],
  "lucide:layout-list": ["\u5217\u8868"],
  "lucide:list": ["\u5217\u8868"],
  "lucide:list-checks": ["\u5217\u8868", "\u4EFB\u52A1"],
  "lucide:grid-2x2": ["\u7F51\u683C"],
  "lucide:chart-bar": ["\u56FE\u8868"],
  "lucide:chart-line": ["\u56FE\u8868"],
  "lucide:chart-pie": ["\u56FE\u8868"],
  "lucide:trending-up": ["\u56FE\u8868"],
  "lucide:dollar-sign": ["\u94B1"],
  "lucide:credit-card": ["\u94B1"],
  "lucide:wallet": ["\u94B1"],
  "lucide:receipt": ["\u94B1"],
  "lucide:shopping-cart": ["\u8D2D\u7269"],
  "lucide:shopping-bag": ["\u8D2D\u7269"],
  "lucide:store": ["\u8D2D\u7269"],
  "lucide:gift": ["\u793C\u7269"],
  "lucide:coffee": ["\u5496\u5561"],
  "lucide:sun": ["\u592A\u9633"],
  "lucide:sunrise": ["\u592A\u9633"],
  "lucide:sunset": ["\u592A\u9633"],
  "lucide:moon": ["\u6708\u4EAE"],
  "lucide:droplet": ["\u6C34\u6EF4"],
  "lucide:flame": ["\u706B"],
  "lucide:leaf": ["\u53F6\u5B50"],
  "lucide:flower-2": ["\u53F6\u5B50"],
  "lucide:sprout": ["\u53F6\u5B50"],
  "lucide:earth": ["\u5730\u7403"],
  "lucide:lock": ["\u9501"],
  "lucide:key": ["\u94A5\u5319"],
  "lucide:shield": ["\u5B89\u5168"],
  "lucide:shield-check": ["\u5B89\u5168"],
  "lucide:triangle-alert": ["\u8B66\u544A"],
  "lucide:circle-alert": ["\u8B66\u544A"],
  "lucide:circle-check": ["\u5B8C\u6210"],
  "lucide:circle-x": ["\u5173\u95ED"],
  "lucide:info": ["\u4FE1\u606F"],
  "lucide:check": ["\u5B8C\u6210", "\u5BF9\u52FE"],
  "lucide:check-check": ["\u5B8C\u6210", "\u5BF9\u52FE"],
  "lucide:x": ["\u5173\u95ED"],
  "lucide:plus": ["\u52A0", "\u65B0\u589E"],
  "lucide:minus": ["\u51CF"],
  "lucide:trash": ["\u5220\u9664"],
  "lucide:pencil": ["\u7F16\u8F91"],
  "lucide:pen": ["\u7F16\u8F91"],
  "lucide:pen-tool": ["\u7F16\u8F91"],
  "lucide:scissors": ["\u526A\u5200"],
  "lucide:wrench": ["\u6273\u624B"],
  "lucide:hammer": ["\u9524\u5B50"],
  "lucide:printer": ["\u6253\u5370\u673A"],
  "lucide:scan": ["\u626B\u63CF"],
  "lucide:qr-code": ["\u626B\u63CF"],
  "lucide:smile": ["\u5FAE\u7B11"],
  "lucide:smile-plus": ["\u5FAE\u7B11"],
  "lucide:eye": ["\u773C\u775B"],
  "lucide:eye-off": ["\u773C\u775B"],
  "lucide:rotate-cw": ["\u5237\u65B0"],
  "lucide:refresh-cw": ["\u5237\u65B0"],
  "lucide:refresh-ccw": ["\u5237\u65B0"],
  "lucide:timer": ["\u65F6\u949F"],
  "lucide:alarm-clock": ["\u65F6\u949F"],
  "lucide:calendar": ["\u65E5\u5386"],
  "lucide:calendar-days": ["\u65E5\u5386"],
  "lucide:clock": ["\u65F6\u949F", "\u65F6\u95F4"],
  "lucide:focus": ["\u76EE\u6807"],
  "lucide:bot": ["\u673A\u5668\u4EBA"],
  "lucide:wand-sparkles": ["\u9B54\u6CD5"],
  "lucide:message-circle": ["\u6D88\u606F"],
  "lucide:message-square": ["\u6D88\u606F"],
  "lucide:mail-open": ["\u90AE\u4EF6"],
  "lucide:file-code": ["\u6587\u4EF6"],
  "lucide:file-json": ["\u6587\u4EF6"],
  "lucide:braces": ["\u4EE3\u7801"],
  "lucide:square-code": ["\u4EE3\u7801"],
  "lucide:code-xml": ["\u4EE3\u7801"],
  "brand:openai": ["openai", "chatgpt", "gpt"],
  "brand:anthropic": ["claude", "anthropic"],
  "brand:claude": ["claude"],
  "brand:googlegemini": ["gemini"],
  "brand:deepseek": ["deepseek", "\u6DF1\u5EA6\u6C42\u7D22"],
  "brand:qwen": ["qwen", "\u901A\u4E49\u5343\u95EE", "\u901A\u4E49", "\u5343\u95EE"],
  "brand:kimi": ["kimi", "\u6708\u4E4B\u6697\u9762"],
  "brand:moonshotai": ["kimi", "\u6708\u4E4B\u6697\u9762"],
  "brand:minimax": ["minimax", "\u7A00\u5B87"],
  "brand:modelscope": ["modelscope", "\u9B54\u642D"],
  "brand:huggingface": ["huggingface"],
  "brand:langchain": ["langchain"],
  "brand:mistralai": ["mistral"],
  "brand:perplexity": ["perplexity"],
  "brand:githubcopilot": ["copilot"],
  "brand:cursor": ["cursor"],
  "brand:windsurf": ["windsurf"],
  "brand:coze": ["\u6263\u5B50", "coze"],
  "brand:dify": ["dify"],
  "brand:n8n": ["n8n"],
  "brand:openrouter": ["openrouter"],
  "brand:replicate": ["replicate"],
  "brand:suno": ["suno"],
  "brand:elevenlabs": ["elevenlabs"],
  "brand:ollama": ["ollama"],
  "brand:wechat": ["\u5FAE\u4FE1"],
  "brand:alipay": ["\u652F\u4ED8\u5B9D"],
  "brand:bilibili": ["\u54D4\u54E9\u54D4\u54E9", "b\u7AD9", "B\u7AD9"],
  "brand:zhihu": ["\u77E5\u4E4E"],
  "brand:sinaweibo": ["\u5FAE\u535A"],
  "brand:tencentqq": ["qq", "QQ", "\u817E\u8BAF"],
  "brand:qq": ["qq", "QQ", "\u817E\u8BAF"],
  "brand:taobao": ["\u6DD8\u5B9D", "\u5929\u732B"],
  "brand:xiaohongshu": ["\u5C0F\u7EA2\u4E66"],
  "brand:bytedance": ["\u5B57\u8282\u8DF3\u52A8", "\u5B57\u8282", "bytedance"],
  "brand:xiaomi": ["\u5C0F\u7C73"],
  "brand:huawei": ["\u534E\u4E3A"],
  "brand:meituan": ["\u7F8E\u56E2"],
  "brand:kuaishou": ["\u5FEB\u624B"],
  "brand:baidu": ["\u767E\u5EA6"],
  "brand:alibabacloud": ["\u963F\u91CC\u4E91", "\u963F\u91CC", "alibabacloud"],
  "brand:alibabadotcom": ["\u963F\u91CC\u5DF4\u5DF4", "\u963F\u91CC"],
  "brand:douban": ["\u8C46\u74E3"],
  "brand:neteasecloudmusic": ["\u7F51\u6613\u4E91\u97F3\u4E50"],
  "brand:tiktok": ["\u6296\u97F3"],
  "brand:juejin": ["\u6398\u91D1"],
  "brand:gitee": ["\u7801\u4E91", "gitee"],
  "brand:v2ex": ["v2ex"],
  "brand:github": ["github", "git"],
  "brand:gitlab": ["gitlab"],
  "brand:docker": ["docker"],
  "brand:kubernetes": ["kubernetes", "k8s"],
  "brand:python": ["python"],
  "brand:javascript": ["javascript", "js"],
  "brand:typescript": ["typescript", "ts"],
  "brand:react": ["react"],
  "brand:vuedotjs": ["vue"],
  "brand:svelte": ["svelte"],
  "brand:angular": ["angular"],
  "brand:nodedotjs": ["node"],
  "brand:npm": ["npm"],
  "brand:pnpm": ["pnpm"],
  "brand:bun": ["bun"],
  "brand:deno": ["deno"],
  "brand:rust": ["rust"],
  "brand:go": ["go"],
  "brand:kotlin": ["kotlin"],
  "brand:swift": ["swift"],
  "brand:php": ["php"],
  "brand:ruby": ["ruby"],
  "brand:linux": ["linux"],
  "brand:ubuntu": ["ubuntu"],
  "brand:debian": ["debian"],
  "brand:apple": ["apple", "\u82F9\u679C"],
  "brand:android": ["android"],
  "brand:windows": ["windows"],
  "brand:google": ["\u8C37\u6B4C", "google"],
  "brand:googlechrome": ["\u8C37\u6B4C", "chrome"],
  "brand:firefox": ["firefox"],
  "brand:safari": ["safari"],
  "brand:amazonwebservices": ["aws", "amazon"],
  "brand:microsoftazure": ["azure"],
  "brand:googlecloud": ["googlecloud"],
  "brand:cloudflare": ["cloudflare"],
  "brand:vercel": ["vercel"],
  "brand:netlify": ["netlify"],
  "brand:nginx": ["nginx"],
  "brand:redis": ["redis"],
  "brand:postgresql": ["postgres", "postgresql"],
  "brand:mysql": ["mysql"],
  "brand:mongodb": ["mongodb"],
  "brand:sqlite": ["sqlite"],
  "brand:vite": ["vite"],
  "brand:webpack": ["webpack"],
  "brand:nextdotjs": ["nextjs"],
  "brand:nuxt": ["nuxt"],
  "brand:django": ["django"],
  "brand:flask": ["flask"],
  "brand:fastapi": ["fastapi"],
  "brand:tailwindcss": ["tailwind"],
  "brand:pytorch": ["pytorch"],
  "brand:tensorflow": ["tensorflow"],
  "brand:nvidia": ["nvidia"],
  "brand:discord": ["discord"],
  "brand:slack": ["slack"],
  "brand:telegram": ["telegram"],
  "brand:whatsapp": ["whatsapp"],
  "brand:x": ["twitter", "x"],
  "brand:youtube": ["youtube"],
  "brand:gmail": ["gmail"],
  "brand:notion": ["notion"],
  "brand:figma": ["figma"],
  "brand:spotify": ["spotify"],
  "brand:git": ["git"],
  "brand:doubao": ["\u8C46\u5305", "doubao"],
  "brand:wenxin": ["\u6587\u5FC3", "\u6587\u5FC3\u4E00\u8A00", "ernie"],
  "brand:chatglm": ["\u667A\u8C31", "glm", "chatglm"],
  "brand:zhipu": ["\u667A\u8C31"],
  "brand:moonshot": ["\u6708\u4E4B\u6697\u9762", "moonshot"],
  "brand:hunyuan": ["\u6DF7\u5143", "hunyuan"],
  "brand:spark": ["\u8BAF\u98DE", "\u661F\u706B", "iflytek"],
  "brand:baichuan": ["\u767E\u5DDD", "baichuan"],
  "brand:stepfun": ["\u9636\u8DC3", "\u9636\u8DC3\u661F\u8FB0", "stepfun"],
  "brand:sensenova": ["\u5546\u6C64", "\u65E5\u65E5\u65B0", "sensenova"],
  "brand:siliconcloud": ["\u7845\u57FA\u6D41\u52A8", "siliconcloud"],
  "brand:volcengine": ["\u706B\u5C71\u5F15\u64CE", "volcengine"],
  "brand:tencentcloud": ["\u817E\u8BAF\u4E91", "tencentcloud"],
  "brand:alibaba": ["\u963F\u91CC", "alibaba"],
  "brand:baiducloud": ["\u767E\u5EA6\u4E91", "baiducloud"],
  "brand:huaweicloud": ["\u534E\u4E3A\u4E91", "huaweicloud"],
  "brand:xiaomimimo": ["\u5C0F\u7C73", "mimo", "xiaomimimo"],
  "brand:yi": ["\u96F6\u4E00\u4E07\u7269", "yi"],
  "brand:internlm": ["\u4E66\u751F", "internlm"],
  "brand:ai360": ["360", "\u667A\u8111", "ai360"],
  "brand:jimeng": ["\u5373\u68A6", "jimeng"],
  "brand:kling": ["\u53EF\u7075", "kling"],
  "brand:hailuo": ["\u6D77\u87BA", "hailuo"],
  "brand:vidu": ["vidu"],
  "brand:comfyui": ["comfyui"],
  "brand:yuanbao": ["\u5143\u5B9D", "\u817E\u8BAF\u5143\u5B9D", "yuanbao"]
};
var APPEARANCE_ICON_POPULAR = [
  "lucide:star",
  "lucide:heart",
  "lucide:rocket",
  "lucide:folder",
  "lucide:file-text",
  "lucide:user",
  "lucide:settings",
  "lucide:search",
  "lucide:bell",
  "lucide:calendar",
  "lucide:clock",
  "lucide:camera",
  "lucide:image",
  "lucide:video",
  "lucide:music",
  "lucide:mail",
  "lucide:house",
  "lucide:pin",
  "lucide:tag",
  "lucide:flag",
  "lucide:bookmark",
  "lucide:cloud",
  "lucide:database",
  "lucide:code",
  "lucide:terminal",
  "lucide:bug",
  "lucide:book",
  "lucide:lightbulb",
  "lucide:target",
  "lucide:zap",
  "lucide:brain",
  "lucide:gift",
  "lucide:coffee",
  "lucide:sun",
  "lucide:moon",
  "lucide:flame",
  "lucide:leaf",
  "lucide:globe",
  "lucide:map",
  "lucide:plane",
  "lucide:car",
  "lucide:clipboard",
  "lucide:archive",
  "lucide:send",
  "lucide:share-2",
  "lucide:link",
  "lucide:download",
  "lucide:upload",
  "lucide:trash",
  "lucide:pencil",
  "lucide:check",
  "lucide:plus",
  "lucide:shield",
  "lucide:lock",
  "lucide:key",
  "lucide:wifi",
  "lucide:monitor",
  "lucide:smartphone",
  "lucide:battery",
  "lucide:power",
  "lucide:eye",
  "lucide:smile",
  "lucide:trophy",
  "brand:openai",
  "brand:claude",
  "brand:deepseek",
  "brand:wechat",
  "brand:bilibili",
  "brand:github",
  "brand:doubao",
  "brand:wenxin",
  "brand:chatglm",
  "brand:qwen",
  "brand:kimi"
];

// src/client/rows/appearance-icons.ts
var POPULAR_ORDER = new Map(APPEARANCE_ICON_POPULAR.map((id, index) => [id, index]));
var APPEARANCE_PLUGIN_ICONS = Object.entries(APPEARANCE_ICON_BODIES).map(([id, body]) => ({
  id,
  body,
  label: id.slice(id.indexOf(":") + 1).replaceAll("-", " "),
  keywords: [id.slice(id.indexOf(":") + 1).replaceAll("-", " "), ...APPEARANCE_ICON_KEYWORDS[id] ?? []]
})).sort((left, right) => (POPULAR_ORDER.get(left.id) ?? Number.MAX_SAFE_INTEGER) - (POPULAR_ORDER.get(right.id) ?? Number.MAX_SAFE_INTEGER) || left.id.localeCompare(right.id));
var APPEARANCE_ICONS = [
  { name: "IconLightOutlineRegular", label: "idea", keywords: ["idea", "light", "tip", "\u60F3\u6CD5", "\u7075\u611F"], component: import_client.IconLightOutlineRegular },
  { name: "IconLikeOutlineRegular", label: "like", keywords: ["like", "heart", "\u559C\u6B22", "\u8D5E"], component: import_client.IconLikeOutlineRegular },
  { name: "IconCheckCircleOutlineRegular", label: "done", keywords: ["done", "check", "complete", "\u5B8C\u6210", "\u52FE"], component: import_client.IconCheckCircleOutlineRegular },
  { name: "IconChecklistOutlineRegular", label: "checklist", keywords: ["checklist", "todo", "task", "\u6E05\u5355", "\u4EFB\u52A1"], component: import_client.IconChecklistOutlineRegular },
  { name: "IconPinOutlineRegular", label: "pin", keywords: ["pin", "pinned", "\u7F6E\u9876", "\u56FE\u9489"], component: import_client.IconPinOutlineRegular },
  { name: "IconWarningOutlineRegular", label: "warning", keywords: ["warning", "bug", "alert", "\u8B66\u544A", "\u7F3A\u9677"], component: import_client.IconWarningOutlineRegular },
  { name: "IconCodeOutlineRegular", label: "code", keywords: ["code", "dev", "\u4EE3\u7801", "\u5F00\u53D1"], component: import_client.IconCodeOutlineRegular },
  { name: "IconDatabaseOutlineRegular", label: "database", keywords: ["database", "data", "\u6570\u636E", "\u6570\u636E\u5E93"], component: import_client.IconDatabaseOutlineRegular },
  { name: "IconGlobeOutlineRegular", label: "globe", keywords: ["globe", "web", "network", "\u7F51\u7EDC", "\u5730\u7403"], component: import_client.IconGlobeOutlineRegular },
  { name: "IconShieldOutlineRegular", label: "security", keywords: ["security", "shield", "\u5B89\u5168", "\u76FE"], component: import_client.IconShieldOutlineRegular },
  { name: "IconGoalOutlineRegular", label: "goal", keywords: ["goal", "target", "\u76EE\u6807"], component: import_client.IconGoalOutlineRegular },
  { name: "IconClockOutlineRegular", label: "clock", keywords: ["clock", "time", "\u65F6\u95F4", "\u949F"], component: import_client.IconClockOutlineRegular },
  { name: "IconAlarmClockOutlineRegular", label: "alarm", keywords: ["alarm", "reminder", "\u63D0\u9192", "\u95F9\u949F"], component: import_client.IconAlarmClockOutlineRegular },
  { name: "IconPlanOutlineRegular", label: "plan", keywords: ["plan", "\u8BA1\u5212", "\u89C4\u5212"], component: import_client.IconPlanOutlineRegular },
  { name: "IconSearchOutlineRegular", label: "search", keywords: ["search", "find", "\u641C\u7D22", "\u67E5\u627E"], component: import_client.IconSearchOutlineRegular },
  { name: "IconSettingsOutlineRegular", label: "settings", keywords: ["settings", "gear", "\u8BBE\u7F6E", "\u914D\u7F6E"], component: import_client.IconSettingsOutlineRegular },
  { name: "IconSlidersTwoOutlineRegular", label: "tune", keywords: ["sliders", "tune", "\u8C03\u8282", "\u53C2\u6570"], component: import_client.IconSlidersTwoOutlineRegular },
  { name: "IconEditOutlineRegular", label: "edit", keywords: ["edit", "write", "\u7F16\u8F91", "\u5199\u4F5C"], component: import_client.IconEditOutlineRegular },
  { name: "IconSaveOutlineRegular", label: "save", keywords: ["save", "\u4FDD\u5B58"], component: import_client.IconSaveOutlineRegular },
  { name: "IconUploadOutlineRegular", label: "upload", keywords: ["upload", "\u4E0A\u4F20"], component: import_client.IconUploadOutlineRegular },
  { name: "IconDownloadOutlineRegular", label: "download", keywords: ["download", "\u4E0B\u8F7D"], component: import_client.IconDownloadOutlineRegular },
  { name: "IconShareOutlineRegular", label: "share", keywords: ["share", "\u5206\u4EAB"], component: import_client.IconShareOutlineRegular },
  { name: "IconLinkOutlineRegular", label: "link", keywords: ["link", "url", "\u94FE\u63A5"], component: import_client.IconLinkOutlineRegular },
  { name: "IconFilesDiffOutlineRegular", label: "file", keywords: ["file", "diff", "\u6587\u4EF6", "\u53D8\u66F4"], component: import_client.IconFilesDiffOutlineRegular },
  { name: "IconFolderOpenOutlineRegular", label: "folder", keywords: ["folder", "\u76EE\u5F55", "\u6587\u4EF6\u5939"], component: import_client.IconFolderOpenOutlineRegular },
  { name: "IconWorkspaceTreeOutlineRegular", label: "workspace", keywords: ["workspace", "tree", "\u5DE5\u4F5C\u533A"], component: import_client.IconWorkspaceTreeOutlineRegular },
  { name: "IconWindowOutlineRegular", label: "window", keywords: ["window", "\u7A97\u53E3"], component: import_client.IconWindowOutlineRegular },
  { name: "IconPanelLeftOutlineRegular", label: "sidebar", keywords: ["sidebar", "panel", "\u4FA7\u680F", "\u9762\u677F"], component: import_client.IconPanelLeftOutlineRegular },
  { name: "IconLayersOutlineRegular", label: "layers", keywords: ["layers", "\u5C42\u7EA7", "\u56FE\u5C42"], component: import_client.IconLayersOutlineRegular },
  { name: "IconHubOutlineRegular", label: "hub", keywords: ["hub", "center", "\u4E2D\u5FC3", "\u67A2\u7EBD"], component: import_client.IconHubOutlineRegular },
  { name: "IconApiOutlineRegular", label: "api", keywords: ["api", "\u63A5\u53E3"], component: import_client.IconApiOutlineRegular },
  { name: "IconBranchOutlineRegular", label: "branch", keywords: ["branch", "git", "\u5206\u652F"], component: import_client.IconBranchOutlineRegular },
  { name: "IconPluginPinwheelOutlineRegular", label: "plugin", keywords: ["plugin", "extension", "\u63D2\u4EF6", "\u6269\u5C55"], component: import_client.IconPluginPinwheelOutlineRegular },
  { name: "IconCordisPluginOutlineRegular", label: "cordis", keywords: ["cordis", "plugin", "\u63D2\u4EF6"], component: import_client.IconCordisPluginOutlineRegular },
  { name: "IconSkillOutlineRegular", label: "skill", keywords: ["skill", "\u6280\u80FD"], component: import_client.IconSkillOutlineRegular },
  { name: "IconAgentPresetOutlineRegular", label: "agent", keywords: ["agent", "preset", "\u667A\u80FD\u4F53", "\u9884\u8BBE"], component: import_client.IconAgentPresetOutlineRegular },
  { name: "IconUsersOutlineRegular", label: "team", keywords: ["team", "users", "\u56E2\u961F", "\u7528\u6237\u7EC4"], component: import_client.IconUsersOutlineRegular },
  { name: "IconUserOutlineRegular", label: "user", keywords: ["user", "person", "\u7528\u6237", "\u4EBA"], component: import_client.IconUserOutlineRegular },
  { name: "IconMicrophoneOutlineRegular", label: "mic", keywords: ["mic", "voice", "\u8BED\u97F3", "\u9EA6\u514B\u98CE"], component: import_client.IconMicrophoneOutlineRegular },
  { name: "IconSpeakerOutlineRegular", label: "sound", keywords: ["sound", "speaker", "\u58F0\u97F3", "\u626C\u58F0\u5668"], component: import_client.IconSpeakerOutlineRegular },
  { name: "IconPlayOutlineRegular", label: "play", keywords: ["play", "run", "\u64AD\u653E", "\u8FD0\u884C"], component: import_client.IconPlayOutlineRegular },
  { name: "IconPauseOutlineRegular", label: "pause", keywords: ["pause", "\u6682\u505C"], component: import_client.IconPauseOutlineRegular },
  { name: "IconScreenshotOutlineRegular", label: "screenshot", keywords: ["screenshot", "\u622A\u56FE"], component: import_client.IconScreenshotOutlineRegular },
  { name: "IconMailReadOutlineRegular", label: "mail", keywords: ["mail", "email", "\u90AE\u4EF6"], component: import_client.IconMailReadOutlineRegular },
  { name: "IconPaperclipOutlineRegular", label: "attach", keywords: ["attach", "file", "\u9644\u4EF6"], component: import_client.IconPaperclipOutlineRegular },
  { name: "IconPaperPlaneOutlineRegular", label: "send", keywords: ["send", "rocket", "launch", "\u53D1\u9001", "\u706B\u7BAD", "\u53D1\u5E03"], component: import_client.IconPaperPlaneOutlineRegular },
  { name: "IconQuestionOutlineRegular", label: "question", keywords: ["question", "help", "\u95EE\u9898", "\u5E2E\u52A9"], component: import_client.IconQuestionOutlineRegular },
  { name: "IconInfoOutlineRegular", label: "info", keywords: ["info", "\u4FE1\u606F"], component: import_client.IconInfoOutlineRegular },
  { name: "IconEyeOutlineRegular", label: "view", keywords: ["view", "eye", "\u67E5\u770B", "\u773C\u775B"], component: import_client.IconEyeOutlineRegular },
  { name: "IconCopyOutlineRegular", label: "copy", keywords: ["copy", "\u590D\u5236"], component: import_client.IconCopyOutlineRegular },
  { name: "IconTrashOutlineRegular", label: "delete", keywords: ["delete", "trash", "\u5220\u9664"], component: import_client.IconTrashOutlineRegular },
  { name: "IconArchiveOutlineRegular", label: "archive", keywords: ["archive", "\u5F52\u6863"], component: import_client.IconArchiveOutlineRegular },
  { name: "IconRefreshOutlineRegular", label: "refresh", keywords: ["refresh", "reload", "\u5237\u65B0"], component: import_client.IconRefreshOutlineRegular },
  { name: "IconWifiOutlineRegular", label: "wifi", keywords: ["wifi", "network", "\u7F51\u7EDC", "\u65E0\u7EBF"], component: import_client.IconWifiOutlineRegular },
  { name: "IconKeyboardOutlineRegular", label: "keyboard", keywords: ["keyboard", "\u952E\u76D8"], component: import_client.IconKeyboardOutlineRegular },
  { name: "IconCursorOutlineRegular", label: "cursor", keywords: ["cursor", "\u5149\u6807", "\u6307\u9488"], component: import_client.IconCursorOutlineRegular },
  { name: "IconDarkOutlineRegular", label: "dark", keywords: ["dark", "theme", "\u6DF1\u8272", "\u4E3B\u9898"], component: import_client.IconDarkOutlineRegular },
  { name: "IconEnhanceOutlineRegular", label: "enhance", keywords: ["enhance", "magic", "\u589E\u5F3A", "\u9B54\u6CD5"], component: import_client.IconEnhanceOutlineRegular },
  { name: "IconInspectOutlineRegular", label: "inspect", keywords: ["inspect", "\u68C0\u67E5", "\u5BA1\u67E5"], component: import_client.IconInspectOutlineRegular },
  { name: "IconQueueOutlineRegular", label: "queue", keywords: ["queue", "\u961F\u5217"], component: import_client.IconQueueOutlineRegular },
  { name: "IconDataOutlineRegular", label: "data", keywords: ["data", "\u6570\u636E"], component: import_client.IconDataOutlineRegular },
  { name: "IconBrowseOutlineRegular", label: "browse", keywords: ["browse", "\u6D4F\u89C8"], component: import_client.IconBrowseOutlineRegular },
  { name: "IconThinkOutlineRegular", label: "think", keywords: ["think", "brain", "\u601D\u8003", "\u5927\u8111"], component: import_client.IconThinkOutlineRegular },
  { name: "IconNewChatOutlineRegular", label: "chat", keywords: ["chat", "message", "\u4F1A\u8BDD", "\u6D88\u606F"], component: import_client.IconNewChatOutlineRegular }
];
var SESSION_COLOR_PRESETS = [
  "#ef4444",
  "#f97316",
  "#f59e0b",
  "#eab308",
  "#84cc16",
  "#22c55e",
  "#10b981",
  "#14b8a6",
  "#06b6d4",
  "#0ea5e9",
  "#3b82f6",
  "#6366f1",
  "#8b5cf6",
  "#a855f7",
  "#d946ef",
  "#ec4899",
  "#64748b",
  "#94a3b8"
];

// src/client/workspace-icon.ts
var ICON_SIZE = 64;
function encodeWorkspaceIcon(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => {
      reject(reader.error ?? new Error("read failed"));
    };
    reader.onload = () => {
      const image = new Image();
      image.onerror = () => {
        reject(new Error("decode failed"));
      };
      image.onload = () => {
        const canvas = document.createElement("canvas");
        canvas.width = ICON_SIZE;
        canvas.height = ICON_SIZE;
        const context = canvas.getContext("2d");
        if (context === null) {
          reject(new Error("no 2d context"));
          return;
        }
        const scale = Math.max(ICON_SIZE / image.width, ICON_SIZE / image.height);
        const width = image.width * scale;
        const height = image.height * scale;
        context.drawImage(image, (ICON_SIZE - width) / 2, (ICON_SIZE - height) / 2, width, height);
        resolve(canvas.toDataURL("image/png"));
      };
      image.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

// ws-css-module:./SessionAppearanceEditor.module.css
var SessionAppearanceEditor_default = SessionAppearanceEditor;

// src/client/rows/WorkspaceAppearanceEditor.tsx
var import_jsx_runtime2 = require("react/jsx-runtime");
function WorkspaceAppearanceEditor({ request: request2, title, color: initialColor, icon: initialIcon, settle, save, t }) {
  const [color, setColor] = (0, import_react2.useState)(initialColor);
  const [icon, setIcon] = (0, import_react2.useState)(initialIcon);
  const [saving, setSaving] = (0, import_react2.useState)(false);
  const [error, setError] = (0, import_react2.useState)(false);
  const clearAll = () => {
    setColor(void 0);
    setIcon(void 0);
  };
  const confirm = () => {
    setSaving(true);
    setError(false);
    save({ color: color ?? null, icon: icon ?? null }).then(() => {
      setSaving(false);
      settle();
    }).catch(() => {
      setSaving(false);
      setError(true);
    });
  };
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
    import_client2.Modal,
    {
      open: true,
      onClose: () => {
        if (!saving) settle();
      },
      closeLabel: t("close"),
      title: t("menu.appearance"),
      description: title,
      footer: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_client2.Button, { variant: "ghost", className: SessionAppearanceEditor_default.footerClear, disabled: saving, onClick: clearAll, children: t("menu.clearAppearance") }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_client2.Button, { variant: "outline", disabled: saving, onClick: settle, children: t("cancel") }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_client2.Button, { variant: "primary", disabled: saving, onClick: confirm, children: t("save") })
      ] }),
      children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: SessionAppearanceEditor_default.sections, children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("section", { className: SessionAppearanceEditor_default.section, children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h3", { className: SessionAppearanceEditor_default.heading, children: t("appearance.color") }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: SessionAppearanceEditor_default.swatches, children: SESSION_COLOR_PRESETS.map((preset) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
            "button",
            {
              type: "button",
              className: SessionAppearanceEditor_default.swatch,
              style: { "--dsh-swatch": preset },
              "aria-label": preset,
              "aria-pressed": color === preset,
              onClick: () => {
                setColor(preset);
              }
            },
            preset
          )) }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: SessionAppearanceEditor_default.colorRow, children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: SessionAppearanceEditor_default.rowLabel, children: t("appearance.customColor") }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
              "input",
              {
                type: "color",
                className: SessionAppearanceEditor_default.colorInput,
                value: color ?? "#3b82f6",
                "aria-label": t("appearance.customColor"),
                onChange: (event) => {
                  setColor(event.target.value);
                }
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("section", { className: SessionAppearanceEditor_default.section, children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h3", { className: SessionAppearanceEditor_default.heading, children: t("appearance.icon") }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: SessionAppearanceEditor_default.iconRow, children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: SessionAppearanceEditor_default.iconPreview, children: icon === void 0 ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: SessionAppearanceEditor_default.iconPlaceholder, children: t("appearance.icon") }) : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("img", { src: icon, alt: "", className: SessionAppearanceEditor_default.iconPreviewImage }) }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("label", { className: SessionAppearanceEditor_default.filePick, children: [
              t("workspace.changeIcon"),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
                "input",
                {
                  type: "file",
                  accept: "image/*",
                  hidden: true,
                  onChange: (event) => {
                    const file = event.target.files?.[0];
                    event.target.value = "";
                    if (file === void 0) return;
                    encodeWorkspaceIcon(file).then(setIcon).catch(() => {
                      setError(true);
                    });
                  }
                }
              )
            ] }),
            icon !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", className: SessionAppearanceEditor_default.removeIcon, onClick: () => {
              setIcon(void 0);
            }, children: t("menu.clearAppearance") })
          ] }),
          error && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: SessionAppearanceEditor_default.error, children: t("appearance.saveFailed") })
        ] })
      ] })
    }
  );
}

// src/client/workspace-appearance-request.ts
var request = null;
var listeners2 = /* @__PURE__ */ new Set();
function getWorkspaceAppearanceRequest() {
  return request;
}
function subscribeWorkspaceAppearanceRequest(listener) {
  listeners2.add(listener);
  return () => {
    listeners2.delete(listener);
  };
}
function setWorkspaceAppearanceRequest(next) {
  if (request === next) return;
  request = next;
  for (const listener of listeners2) listener();
}

// src/client/WorkspaceAppearanceOverlay.tsx
var import_jsx_runtime3 = require("react/jsx-runtime");
function WorkspaceAppearanceOverlay({ settle, save, t }) {
  const request2 = (0, import_react3.useSyncExternalStore)(subscribeWorkspaceAppearanceRequest, getWorkspaceAppearanceRequest, getWorkspaceAppearanceRequest);
  if (request2 === null) return null;
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
    WorkspaceAppearanceEditor,
    {
      request: request2,
      title: request2.title ?? "",
      color: request2.color,
      icon: request2.icon,
      settle,
      save: (patch) => save(request2.workspaceId, patch),
      t
    }
  );
}

// src/client/stores.ts
var import_dsh_client_store = require("@deepseek-ai/dsh-client-store");

// ../deepseek-harness/.agents/worktrees/sidebar-workspace-sections/.agents/worktrees/workspace-switcher-v2/packages/api/session-controller/lib/types/client/sessions/directories.js
function projectedString(values, key) {
  if (values === void 0)
    return void 0;
  const value = Reflect.get(values, key);
  return typeof value === "string" ? value : void 0;
}
function selectSessionDirectory(state2, sessionId) {
  return projectedString(state2.projectionsBySession[sessionId]?.values, "workingDirectory") ?? projectedString(state2.byId[sessionId]?.projectionValues, "workingDirectory") ?? state2.byId[sessionId]?.cwd;
}

// ../deepseek-harness/.agents/worktrees/sidebar-workspace-sections/.agents/worktrees/workspace-switcher-v2/node_modules/.pnpm/fuzzysort@4.0.2/node_modules/fuzzysort/fuzzysort.js
function single(search, target) {
  if (!search || !target) return null;
  let query = getQuery(search);
  if (!isPrepared(target)) target = getPrepared(target);
  if ((query.bitflags & target._bitflags) !== query.bitflags) return null;
  let result = !query.hasSpace && query.lowerCodes.length === 2 ? algorithm2(query, target) : algorithm(query, target);
  return result && materialize(result);
}
function go(search, targets, options) {
  if (targets instanceof SnapshotTargets) return goSnapshot(search, targets, options);
  let key = options?.key;
  let keys = !key && options?.keys;
  let firstTarget = targets[0];
  if (!key && !keys && typeof firstTarget === "object" && firstTarget !== null && !isPrepared(firstTarget)) {
    throw new Error("fuzzysort: key or keys is required when searching object targets");
  }
  if (!search) return all(targets, options);
  let query = getQuery(search);
  if (keys) return goKeys(query, targets, options);
  let searchBitflags = query.bitflags;
  let twoChar = !query.hasSpace && query.lowerCodes.length === 2;
  let threshold = denormalizeScore(options?.threshold ?? 0.5);
  let limit = getLimit(options);
  let scoreFn = options?.scoreFn;
  let resultCount = 0;
  let limited = 0;
  let getter = key && makeGetter(key);
  for (let i = 0; i < targets.length; i++) {
    let obj = targets[i];
    let target = key ? getter === null ? obj[key] : getter(obj) : obj;
    if (!target) continue;
    if (!isPrepared(target)) target = getPrepared(target);
    if ((searchBitflags & target._bitflags) !== searchBitflags) continue;
    let result = twoChar ? algorithm2(query, target) : algorithm(query, target);
    if (result === null) continue;
    let resultScore = result._score;
    if (scoreFn) {
      result = materialize(result, key ? obj : void 0);
      resultScore = scoreFn(result);
      if (!resultScore) continue;
      result._score = resultScore = denormalizeScore(resultScore);
    }
    if (resultScore < threshold) continue;
    let room = resultCount < limit;
    if (room) resultCount++;
    else {
      limited++;
      if (resultScore <= heap.peek()._score) continue;
    }
    if (!scoreFn) result = materialize(result, key ? obj : void 0);
    room ? heap.add(result) : heap.replaceTop(result);
  }
  return finishResults(resultCount, limited);
}
function highlight(result, open = "<b>", close = "</b>", threshold = 0.5) {
  let callback = typeof open === "function" ? open : null;
  let target = result.target;
  if (result._bestKeyScore !== void 0 && normalizeScore(result._score) < normalizeScore(result._bestKeyScore) * threshold) return callback ? [target] : target;
  let raw = result._indexes;
  let indexes = raw === void 0 ? result.indexes : raw.slice(0, raw.len ?? raw.length).sort((a, b) => a - b);
  if (!indexes.length) return callback ? [target] : target;
  let output = callback ? [] : "";
  let lastIndex = 0;
  let matchI = 0;
  for (let i = 0; i < indexes.length; ) {
    let start = indexes[i++];
    let end = start + 1;
    while (indexes[i] === end) {
      i++;
      end++;
    }
    let before = target.slice(lastIndex, start);
    let match = target.slice(start, end);
    if (callback) output.push(before, callback(match, matchI++));
    else output += before + open + match + close;
    lastIndex = end;
  }
  if (callback) output.push(target.slice(lastIndex));
  else output += target.slice(lastIndex);
  return output;
}
function score(result) {
  let value = result.score;
  return value === void 0 ? normalizeScore(result._score) : value;
}
function remap(mappings) {
  for (let char in mappings) {
    remappings[char] = mappings[char];
    if (char.charCodeAt(0) < 128) customAsciiRemappings = true;
  }
  cleanup();
}
function prepare(target) {
  return prepTarget(target);
}
function snapshot(targets, options) {
  return new SnapshotTargets(targets, options);
}
function cleanup() {
  targetCache.clear();
  searchCache.clear();
  heap.clear();
  simpleMatch = [];
  strictMatch = [];
  seen = [];
  seenAt = [];
  changes = [];
  partials = [];
  spaceScores = [];
  partIndexes = [];
  winnerIndexes = [];
  winnerScores = [];
  winnerKeys = [];
  keyTargets = [];
  keyResults = [];
  candidateBitOffsets = [];
  seenGeneration = 0;
}
function goSnapshotValues(search, snapshot2, options, singleChar) {
  let targets = snapshot2._targets;
  let objects = snapshot2._objects;
  let threshold = denormalizeScore(options?.threshold ?? 0.5);
  let limit = getLimit(options);
  let scoreFn = options?.scoreFn;
  let searchLen = search.lowerCodes.length;
  let shortSearch = !search.hasSpace && searchLen <= 3;
  let twoChar = !search.hasSpace && searchLen === 2;
  let rows = snapshot2._candidateRows;
  let rowsLength = snapshot2._candidateLength;
  let matchedRows = snapshot2._rows;
  let matchedCount = 0;
  let resultCount = 0;
  let limited = 0;
  for (let n = 0; n < rowsLength; n++) {
    let i = rows === null ? n : rows[n];
    let target = targets[i];
    if (target === noTarget || (search.bitflags & target._bitflags) !== search.bitflags) continue;
    let targetShort = shortSearch && target.target.length < 65535;
    let cutoff = !scoreFn && threshold === -INF && resultCount >= limit ? heap.peek()._score : -INF;
    let result;
    if (singleChar && targetShort) result = algorithm1(search, target, snapshot2._first, i);
    else if (twoChar && targetShort) {
      let start = snapshot2._offsets[i];
      let end = snapshot2._offsets[i + 1];
      result = algorithm2(search, target, snapshot2._beginnings, start, end, cutoff);
    } else if (twoChar) result = algorithm2(search, target, null, 0, 0, cutoff);
    else if (targetShort) {
      let start = snapshot2._offsets[i];
      let end = snapshot2._offsets[i + 1];
      result = algorithm(search, target, false, false, false, true, snapshot2._beginnings, start, end, cutoff);
    } else result = algorithm(search, target, false, false, false, true, null, 0, 0, cutoff);
    if (result === null) continue;
    matchedRows[matchedCount++] = i;
    if (result === prunedMatch) {
      limited++;
      continue;
    }
    let resultScore = result._score;
    if (scoreFn) {
      result = materialize(result, objects?.[i]);
      resultScore = scoreFn(result);
      if (!resultScore) continue;
      result._score = resultScore = denormalizeScore(resultScore);
    }
    if (resultScore < threshold) continue;
    let room = resultCount < limit;
    if (room) resultCount++;
    else {
      limited++;
      if (resultScore <= heap.peek()._score) continue;
    }
    if (objects && !scoreFn) result = materialize(result, objects[i]);
    room ? heap.add(result) : heap.replaceTop(result);
  }
  snapshot2._matchedRowsLen = matchedCount;
  return finishResults(resultCount, limited, !objects && !scoreFn && materialize);
}
function goSnapshot(search, snapshot2, options) {
  if (options?.key || options?.keys) throw new Error("fuzzysort: key/keys must be provided to snapshot(), not go()");
  snapshot2._finish();
  if (!search) return allSnapshot(snapshot2, options);
  let query = getQuery(search);
  let backtrack = snapshot2._backtrack(query, options);
  if (backtrack) return backtrack;
  snapshot2._beginSearch(query);
  try {
    let results;
    if (snapshot2._mode < 2) {
      let searchLen = query.lowerCodes.length;
      let code = query.lowerCodes[0];
      let singleChar = searchLen === 1 && code >= 97 && code <= 122;
      results = goSnapshotValues(query, snapshot2, options, singleChar);
    } else results = goKeys(query, snapshot2._objects, options, snapshot2);
    snapshot2._endSearch(query);
    snapshot2._remember(query, results, options);
    return results;
  } catch (error) {
    snapshot2._resetSearch();
    throw error;
  }
}
function goKeys(query, objects, options, snapshot2) {
  let indexed = snapshot2 !== void 0;
  let keys = indexed ? null : options.keys;
  let getters = indexed ? null : keys.map(makeGetter);
  let targets = indexed ? snapshot2._targets : null;
  let keysLength = indexed ? snapshot2._keysLength : keys.length;
  let searchBitflags = query.bitflags;
  let hasSpace = query.hasSpace;
  let spaceCount = query.parts.length;
  let threshold = denormalizeScore(options?.threshold ?? 0.5);
  let limit = getLimit(options);
  let searchLen = query.lowerCodes.length;
  let short = indexed && !hasSpace && searchLen <= 3;
  let twoChar = !hasSpace && searchLen === 2;
  let code = query.lowerCodes[0];
  let singleChar = short && searchLen === 1 && code >= 97 && code <= 122;
  let scoreFn = options?.scoreFn;
  let deferMaterialization = indexed && !scoreFn && (limit !== INF || threshold > -INF);
  let rows = indexed ? snapshot2._candidateRows : null;
  let rowsLength = indexed ? snapshot2._candidateLength : objects.length;
  let matchedRows = indexed ? snapshot2._rows : null;
  let matchedCount = 0;
  let resultCount = 0;
  let limited = 0;
  outer: for (let n = 0; n < rowsLength; n++) {
    let i = rows === null ? n : rows[n];
    let row = i * keysLength;
    if (indexed) {
      if ((searchBitflags & snapshot2._bitflags[i]) !== searchBitflags) continue;
    } else {
      let obj = objects[i];
      let keysBitflags = 0;
      for (let k = 0; k < keysLength; k++) {
        let target = getters[k] === null ? obj[keys[k]] : getters[k](obj);
        if (!target) target = noTarget;
        else if (!isPrepared(target)) target = getPrepared(target);
        keyTargets[k] = target;
        keysBitflags |= target._bitflags;
      }
      if ((searchBitflags & keysBitflags) !== searchBitflags) continue;
    }
    if (hasSpace) for (let s = 0; s < spaceCount; s++) {
      spaceScores[s] = winnerScores[s] = -INF;
      winnerKeys[s] = -1;
    }
    for (let k = 0; k < keysLength; k++) {
      let target = indexed ? targets[row + k] : keyTargets[k];
      if (target === noTarget) {
        keyResults[k] = noTarget;
        continue;
      }
      if (hasSpace && indexed) {
        let possible = false;
        for (let s = 0; s < spaceCount; s++) {
          let partBitflags = query.parts[s].bitflags;
          if ((partBitflags & target._bitflags) === partBitflags) {
            possible = true;
            break;
          }
        }
        if (!possible) {
          keyResults[k] = noTarget;
          continue;
        }
      } else if (!hasSpace && (searchBitflags & target._bitflags) !== searchBitflags) {
        keyResults[k] = noTarget;
        continue;
      }
      let match;
      if (indexed) {
        let valueRow = row + k;
        let targetShort = short && target.target.length < 65535;
        if (singleChar && targetShort) match = algorithm1(query, target, snapshot2._first, valueRow);
        else if (twoChar && targetShort) {
          let start = snapshot2._offsets[valueRow];
          let end = snapshot2._offsets[valueRow + 1];
          match = algorithm2(query, target, snapshot2._beginnings, start, end);
        } else if (twoChar) match = algorithm2(query, target);
        else if (targetShort) {
          let start = snapshot2._offsets[valueRow];
          let end = snapshot2._offsets[valueRow + 1];
          match = algorithm(query, target, false, false, false, true, snapshot2._beginnings, start, end);
        } else match = algorithm(query, target, false, hasSpace);
      } else match = twoChar ? algorithm2(query, target) : algorithm(query, target, false, hasSpace);
      if (match === null) {
        keyResults[k] = noTarget;
        continue;
      }
      keyResults[k] = deferMaterialization ? match : materialize(match);
      if (hasSpace) {
        mergePartScores(spaceCount);
        for (let s = 0; s < spaceCount; s++) {
          let partScore = partials[s];
          if (partScore <= winnerScores[s]) continue;
          winnerScores[s] = partScore;
          winnerKeys[s] = k;
          let source = partIndexes[s];
          let winner = winnerIndexes[s] ||= [];
          winner.length = source.length;
          for (let j = 0; j < source.length; j++) winner[j] = source[j];
        }
      }
    }
    if (hasSpace) {
      for (let s = 0; s < spaceCount; s++) if (winnerKeys[s] !== -1) {
        appendIndexes(keyResults[winnerKeys[s]]._indexes, winnerIndexes[s]);
      }
    }
    let resultScore;
    if (hasSpace) {
      resultScore = 0;
      for (let s = 0; s < spaceCount; s++) {
        let partScore = spaceScores[s];
        if (partScore === -INF) continue outer;
        resultScore += partScore;
      }
    } else {
      resultScore = mergeScores(keyResults, keysLength);
      if (resultScore === -INF) continue;
    }
    if (indexed) matchedRows[matchedCount++] = i;
    let result = deferMaterialization ? null : captureKeysResult(keyResults, keysLength, objects[i], resultScore, hasSpace);
    if (scoreFn) {
      resultScore = scoreFn(result);
      if (!resultScore) continue;
      result._score = resultScore = denormalizeScore(resultScore);
    }
    if (resultScore < threshold) continue;
    let room = resultCount < limit;
    if (room) resultCount++;
    else {
      limited++;
      if (resultScore <= heap.peek()._score) continue;
    }
    if (result === null) result = captureKeysResult(keyResults, keysLength, objects[i], resultScore, hasSpace);
    room ? heap.add(result) : heap.replaceTop(result);
  }
  if (indexed) snapshot2._matchedRowsLen = matchedCount;
  return finishResults(resultCount, limited, deferMaterialization && materializeKeys);
}
function allSnapshot(snapshot2, options) {
  let results = [];
  let targets = snapshot2._targets;
  let objects = snapshot2._objects;
  let keysLength = snapshot2._keysLength;
  let total = keysLength === void 0 ? targets.length : objects.length;
  results.total = total;
  let limit = getLimit(options);
  for (let i = 0, length = Math.min(total, limit); i < length; i++) {
    if (keysLength === void 0) {
      results.push(newResult(targets[i].target, -INF, objects?.[i]));
      continue;
    }
    let row = i * keysLength;
    for (let k = 0; k < keysLength; k++) {
      let target = targets[row + k];
      keyResults[k] = target === noTarget ? noTarget : newResult(target.target, -INF);
    }
    results.push(captureKeysResult(keyResults, keysLength, objects[i], -INF));
  }
  return results;
}
function all(targets, options) {
  let results = [];
  results.total = targets.length;
  let limit = getLimit(options);
  let key = options?.key;
  let keys = !key && options?.keys;
  if (keys) {
    let getters = keys.map(makeGetter);
    for (let obj of targets) {
      for (let k = keys.length - 1; k >= 0; k--) {
        let target = getters[k] === null ? obj[keys[k]] : getters[k](obj);
        if (!target) keyResults[k] = noTarget;
        else {
          if (!isPrepared(target)) target = getPrepared(target);
          target._score = -INF;
          target._indexes.len = 0;
          keyResults[k] = target;
        }
      }
      results.push(captureKeysResult(keyResults, keys.length, obj, -INF));
      if (results.length >= limit) break;
    }
    return results;
  }
  let getter = key && makeGetter(key);
  for (let obj of targets) {
    let target = key ? getter === null ? obj[key] : getter(obj) : obj;
    if (target == null) continue;
    if (!isPrepared(target)) target = getPrepared(target);
    if (key) target = newResult(target.target, -INF, obj);
    else {
      target._score = -INF;
      target._indexes.len = 0;
    }
    results.push(target);
    if (results.length >= limit) break;
  }
  return results;
}
function finishResults(length, limited, transform) {
  if (!length) return noResults;
  let results = new Array(length);
  for (let i = length - 1; i >= 0; i--) {
    let result = heap.poll();
    if (transform) result = transform(result);
    if (result instanceof KeysResult && !result._partWinners) markBestKeyScore(result);
    results[i] = result;
  }
  results.total = length + limited;
  return results;
}
function materializeKeys(result) {
  for (let k = 0; k < result.length; k++) if (result[k] !== noTarget) result[k] = materialize(result[k]);
  return result;
}
function algorithm1(search, target, firstTable, row) {
  let matchI = target._targetLower.indexOf(search._lower);
  if (matchI === -1) return null;
  let beginning = firstTable[row * 26 + search.lowerCodes[0] - 97];
  let strict = beginning !== 0;
  if (strict) matchI = beginning - 1;
  let score2 = matchI === 0 ? 0 : -matchI * matchI * 0.2;
  if (!strict) score2 *= 1e3;
  else if (target._beginningsLen > 24) score2 *= (target._beginningsLen - 24) * 10;
  target._score = score2 - target._targetLowerCodes.length + 1;
  target._indexes[0] = matchI;
  target._indexes.len = 1;
  return target;
}
function algorithm2(search, target, beginnings = null, start = 0, end = 0, cutoff = -INF) {
  let targetCodes = target._targetLowerCodes;
  let targetLen = targetCodes.length;
  let firstCode = search.lowerCodes[0];
  let secondCode = search.lowerCodes[1];
  let first = 0;
  while (targetCodes[first] !== firstCode) if (++first >= targetLen) return null;
  let second = first + 1;
  while (targetCodes[second] !== secondCode) if (++second >= targetLen) return null;
  if (cutoff !== -INF && scoreCeiling(2, targetLen) <= cutoff) return prunedMatch;
  if (beginnings === null) {
    beginnings = target._beginnings;
    if (beginnings === null) target._beginnings = beginnings = makeBeginnings(target);
    end = beginnings.length;
  }
  let substringI = target._targetLower.indexOf(search._lower, first);
  let substring = substringI !== -1;
  let low = lowerBound(beginnings, start, end, substringI);
  let substringStart = substring && low < end && beginnings[low] === substringI;
  let strict = substringStart && substringI === first;
  if (!strict) {
    let firstBeginning = start;
    while (firstBeginning < end && beginnings[firstBeginning] < first) firstBeginning++;
    for (let backtracks = 0; firstBeginning < end; ) {
      let strictFirst = beginnings[firstBeginning];
      if (targetCodes[strictFirst] !== firstCode) {
        firstBeginning++;
        continue;
      }
      let consecutive = strictFirst + 1;
      if (targetCodes[consecutive] === secondCode) {
        first = strictFirst;
        second = consecutive;
        strict = true;
        break;
      }
      let secondBeginning = firstBeginning + 1;
      while (secondBeginning < end && beginnings[secondBeginning] <= consecutive) secondBeginning++;
      while (secondBeginning < end && targetCodes[beginnings[secondBeginning]] !== secondCode) secondBeginning++;
      if (secondBeginning < end) {
        first = strictFirst;
        second = beginnings[secondBeginning];
        strict = true;
        break;
      }
      if (++backtracks > 200) break;
      firstBeginning++;
    }
  }
  if (substring && !substringStart) {
    while (low < end && beginnings[low] <= substringI) low++;
    for (; low < end; low++) {
      let index = beginnings[low];
      if (targetCodes[index] === firstCode && targetCodes[index + 1] === secondCode) {
        substringI = index;
        substringStart = true;
        break;
      }
    }
  }
  if (substring && (!strict || substringStart)) {
    first = substringI;
    second = substringI + 1;
  }
  let resultScore = second - first === 1 ? 0 : first - second * 2 - 11;
  if (first) resultScore -= first * first * 0.2;
  if (!strict) resultScore *= 1e3;
  else if (end - start > 24) resultScore *= (end - start - 24) * 10;
  let lengthPenalty = (targetLen - 2) / 2;
  resultScore -= lengthPenalty;
  if (substring) resultScore /= 5;
  if (substringStart) resultScore /= 5;
  resultScore -= lengthPenalty;
  let substringEnd = substring && second === first + 1 && (second + 1 === targetLen || isBeginning(beginnings, start, end, second + 1));
  target._score = substringEnd ? resultScore + Math.min(4, -resultScore / 2) : resultScore;
  target._indexes[0] = first;
  target._indexes[1] = second;
  target._indexes.len = 2;
  return target;
}
function algorithm(search, target, spaces = false, partial = false, changed = false, singleMatch = true, beginnings = null, start = 0, end = 0, cutoff = -INF) {
  if (!spaces && search.hasSpace) return algorithmSpaces(search, target, partial);
  let searchCodes = search.lowerCodes;
  let targetCodes = target._targetLowerCodes;
  let searchLen = searchCodes.length;
  let targetLen = targetCodes.length;
  let searchCode = searchCodes[0];
  let searchI = 0;
  let targetI = 0;
  for (; ; ) {
    if (searchCode === targetCodes[targetI]) {
      simpleMatch[searchI] = targetI;
      if (++searchI === searchLen) break;
      searchCode = searchCodes[searchI];
    }
    if (++targetI >= targetLen) return null;
  }
  if (cutoff !== -INF && searchLen > 1 && scoreCeiling(searchLen, targetLen) <= cutoff) return prunedMatch;
  if (searchLen === 1 && !changed && singleMatch) {
    let matchI;
    let strict2;
    if (target._singleMatchCode === searchCode) {
      matchI = target._singleMatchIndex;
      strict2 = target._singleMatchStrict;
    } else if (target._nextBeginningIndexes !== null) {
      let next2 = target._nextBeginningIndexes;
      targetI = simpleMatch[0] === 0 ? 0 : next2[simpleMatch[0] - 1];
      while (targetI < targetLen && searchCode !== targetCodes[targetI]) targetI = next2[targetI];
      strict2 = targetI < targetLen;
      matchI = strict2 ? targetI : simpleMatch[0];
    } else {
      prepareSingleMatch(target, searchCode, simpleMatch[0]);
      matchI = target._singleMatchIndex;
      strict2 = target._singleMatchStrict;
    }
    let resultScore = matchI === 0 ? 0 : -matchI * matchI * 0.2;
    if (!strict2) resultScore *= 1e3;
    else if (target._beginningsLen > 24) resultScore *= (target._beginningsLen - 24) * 10;
    target._score = resultScore - (targetLen - 1);
    target._indexes[0] = matchI;
    target._indexes.len = 1;
    return target;
  }
  searchI = 0;
  let strict = false;
  let strictLen = 0;
  let next = target._nextBeginningIndexes;
  if (beginnings === null && next === null) next = target._nextBeginningIndexes = makeNextBeginnings(target);
  let beginningLen = beginnings === null ? changed ? 0 : target._beginningsLen : end - start;
  if (!beginningLen) {
    beginningLen = 1;
    for (let i = next[0]; i < targetLen; i = next[i]) beginningLen++;
    if (!changed) target._beginningsLen = beginningLen;
  }
  let substringI = searchLen <= 1 ? -1 : target._targetLower.indexOf(search._lower, simpleMatch[0]);
  let isSubstring = substringI !== -1;
  let substringStart = isSubstring && (substringI === 0 || (beginnings ? isBeginning(beginnings, start, end, substringI) : next[substringI - 1] === substringI));
  if (substringStart && substringI === simpleMatch[0]) strict = true;
  else {
    targetI = simpleMatch[0] === 0 ? 0 : beginnings ? nextBeginning(beginnings, start, end, simpleMatch[0] - 1, targetLen) : next[simpleMatch[0] - 1];
    let backtracks = 0;
    if (targetI !== targetLen) for (; ; ) {
      if (targetI >= targetLen) {
        if (searchI <= 0 || ++backtracks > 200) break;
        searchI--;
        let previous = strictMatch[--strictLen];
        targetI = beginnings ? nextBeginning(beginnings, start, end, previous, targetLen) : next[previous];
      } else if (searchCodes[searchI] === targetCodes[targetI]) {
        strictMatch[strictLen++] = targetI;
        if (++searchI === searchLen) {
          strict = true;
          break;
        }
        targetI++;
      } else targetI = beginnings ? nextBeginning(beginnings, start, end, targetI, targetLen) : next[targetI];
    }
  }
  if (isSubstring && !substringStart) {
    if (beginnings) {
      for (let b = start; b < end; b++) {
        let i = beginnings[b];
        if (i <= substringI) continue;
        let s = 0;
        for (; s < searchLen && searchCodes[s] === targetCodes[i + s]; s++) ;
        if (s === searchLen) {
          substringI = i;
          substringStart = true;
          break;
        }
      }
    } else for (let i = 0; i < next.length; i = next[i]) {
      if (i <= substringI) continue;
      let s = 0;
      for (; s < searchLen && searchCodes[s] === targetCodes[i + s]; s++) ;
      if (s === searchLen) {
        substringI = i;
        substringStart = true;
        break;
      }
    }
  }
  let matches;
  if (!strict) {
    if (isSubstring) for (let i = 0; i < searchLen; i++) simpleMatch[i] = substringI + i;
    matches = simpleMatch;
  } else if (substringStart) {
    for (let i = 0; i < searchLen; i++) simpleMatch[i] = substringI + i;
    matches = simpleMatch;
  } else matches = strictMatch;
  let matchEnd = matches[searchLen - 1] + 1;
  let substringEnd = isSubstring && matchEnd - matches[0] === searchLen && (matchEnd === targetLen || (beginnings ? isBeginning(beginnings, start, end, matchEnd) : next[matchEnd - 1] === matchEnd));
  target._score = calculateScore(matches, searchLen, targetLen, strict, beginningLen, isSubstring, substringStart, substringEnd);
  for (let i = 0; i < searchLen; i++) target._indexes[i] = matches[i];
  target._indexes.len = searchLen;
  return target;
}
function mergePartScores(length) {
  for (let i = 0; i < length; i++) {
    let partial = partials[i];
    let best = spaceScores[i];
    if (partial > -1e3 && best > -INF) best = Math.max(best, (best + partial) / 4);
    spaceScores[i] = Math.max(best, partial);
  }
}
function appendIndexes(indexes, additions) {
  let length = indexes.len;
  outer: for (let i = 0; i < additions.length; i++) {
    let index = additions[i];
    for (let j = 0; j < length; j++) if (indexes[j] === index) continue outer;
    indexes[length++] = index;
  }
  indexes.len = length;
}
function mergeScores(results, length) {
  let total = -INF;
  for (let i = 0; i < length; i++) {
    let score2 = results[i]._score;
    if (score2 > -1e3 && total > -INF) total = Math.max(total, (total + score2) / 4);
    if (score2 > total) total = score2;
  }
  return total;
}
function calculateScore(matches, searchLen, targetLen, strict, beginningLen, substring, substringStart, substringEnd) {
  let score2 = 0;
  let groups = 0;
  for (let i = 1; i < searchLen; i++) if (matches[i] - matches[i - 1] !== 1) {
    score2 -= matches[i];
    groups++;
  }
  let unmatchedDistance = matches[searchLen - 1] - matches[0] - (searchLen - 1);
  score2 -= (12 + unmatchedDistance) * groups;
  if (matches[0] !== 0) score2 -= matches[0] * matches[0] * 0.2;
  if (!strict) score2 *= 1e3;
  else if (beginningLen > 24) score2 *= (beginningLen - 24) * 10;
  let lengthPenalty = (targetLen - searchLen) / 2;
  score2 -= lengthPenalty;
  let substringBonus = 1 + searchLen * searchLen;
  if (substring) score2 /= substringBonus;
  if (substringStart) score2 /= substringBonus;
  score2 -= lengthPenalty;
  return substringEnd ? score2 + Math.min(4, -score2 / 2) : score2;
}
function algorithmSpaces(search, target, partial) {
  let seenLen = 0;
  let generation = ++seenGeneration;
  let score2 = 0;
  let result = null;
  let previousFirst = 0;
  let searches = search.parts;
  let changesLen = 0;
  let matched = false;
  for (let i = 0; i < searches.length; i++) {
    partials[i] = -INF;
    if (partial) (partIndexes[i] ||= []).length = 0;
    result = algorithm(searches[i], target, false, false, changesLen !== 0, false);
    if (result === null) {
      if (partial) continue;
      resetBeginnings(target, changesLen);
      return null;
    }
    matched = true;
    if (i < searches.length - 1) {
      let indexes = result._indexes;
      let consecutive = true;
      for (let j = 0; j < indexes.len - 1; j++) if (indexes[j + 1] - indexes[j] !== 1) {
        consecutive = false;
        break;
      }
      if (consecutive) {
        let beginning = indexes[indexes.len - 1] + 1;
        let previous = target._nextBeginningIndexes[beginning - 1];
        for (let j = beginning - 1; j >= 0 && target._nextBeginningIndexes[j] === previous; j--) {
          target._nextBeginningIndexes[j] = beginning;
          changes[changesLen * 2] = j;
          changes[changesLen * 2 + 1] = previous;
          changesLen++;
        }
      }
    }
    if (partial) {
      let indexes = partIndexes[i];
      indexes.length = result._indexes.len;
      for (let j = 0; j < indexes.length; j++) indexes[j] = result._indexes[j];
    }
    let partScore = result._score / searches.length;
    score2 += partScore;
    partials[i] = partScore;
    if (result._indexes[0] < previousFirst) score2 -= (previousFirst - result._indexes[0]) * 2;
    previousFirst = result._indexes[0];
    if (!partial) for (let j = 0; j < result._indexes.len; j++) {
      let index = result._indexes[j];
      if (seenAt[index] === generation) continue;
      seenAt[index] = generation;
      seen[seenLen++] = index;
    }
  }
  if (partial && !matched) return null;
  resetBeginnings(target, changesLen);
  if (target._bitflags & SPACE_BIT) {
    let spacedResult = algorithm(search, target, true);
    if (spacedResult !== null && spacedResult._score > score2) {
      if (partial) {
        let searchFrom = 0;
        for (let i = 0; i < searches.length; i++) {
          partials[i] = spacedResult._score / searches.length;
          let part = searches[i]._lower;
          let searchI = search._lower.indexOf(part, searchFrom);
          let indexes = partIndexes[i];
          indexes.length = part.length;
          for (let j = 0; j < part.length; j++) indexes[j] = spacedResult._indexes[searchI + j];
          searchFrom = searchI + part.length;
        }
        if (spacedResult._score < GOOD_PART_SCORE) spacedResult._indexes.len = 0;
      }
      return spacedResult;
    }
  }
  if (partial) {
    result = target;
    let targetLower = target._targetLower;
    for (let i = 1; i < searches.length; i++) {
      let previous = partIndexes[i - 1];
      if (!previous.length || !partIndexes[i].length) continue;
      let previousEnd = previous[previous.length - 1] + 1;
      let at = previousEnd;
      let code;
      while ((code = targetLower.charCodeAt(at)) === 32 || code >= 9 && code <= 13) at++;
      let part = searches[i]._lower;
      if (!targetLower.startsWith(part, at)) continue;
      for (let j = previousEnd; j < at; j++) previous.push(j);
      let indexes = partIndexes[i];
      indexes.length = part.length;
      for (let j = 0; j < part.length; j++) indexes[j] = at + j;
    }
    result._indexes.len = 0;
    for (let i = 0; i < searches.length; i++) if (partials[i] * searches.length >= GOOD_PART_SCORE) {
      appendIndexes(result._indexes, partIndexes[i]);
    }
  } else {
    for (let i = 0; i < seenLen; i++) result._indexes[i] = seen[i];
    result._indexes.len = seenLen;
  }
  result._score = score2;
  return result;
}
function resetBeginnings(target, changesLen) {
  for (let i = changesLen - 1; i >= 0; i--) {
    target._nextBeginningIndexes[changes[i * 2]] = changes[i * 2 + 1];
  }
}
var SnapshotTargets = class {
  constructor(targets, options) {
    this._mode = options?.keys ? 2 : options?.key ? 1 : 0;
    this._keys = this._mode === 2 ? options.keys.slice() : [options?.key];
    this._input = targets.slice();
    this._index = 0;
    this._done = false;
    this._error = null;
    this._scheduled = null;
    if (targets.length === 0) this._finish();
    else this._schedule();
  }
  _schedule() {
    if (this._scheduled !== null) return;
    this._scheduled = scheduleTask((deadline) => {
      this._scheduled = null;
      this._run(deadline);
    });
  }
  _cancel() {
    if (this._scheduled !== null) this._scheduled();
    this._scheduled = null;
  }
  _initialize() {
    if (this._targets) return;
    let keysLength = this._mode === 2 ? this._keys.length : 1;
    let valueCount = this._input.length * keysLength;
    let rowCount = this._input.length;
    this._targets = new Array(valueCount);
    this._first = new Uint16Array(valueCount * 26);
    this._offsets = new Uint32Array(valueCount + 1);
    this._buildingBeginnings = [];
    this._rowCount = rowCount;
    this._rowWords = rowCount + 31 >> 5;
    this._rowBits = new Uint32Array(this._rowWords * 32);
    this._rows = new Uint32Array(rowCount);
    this._lastRowsLen = 0;
    this._matchedRowsLen = 0;
    this._lastQuery = null;
    this._candidateRows = null;
    this._candidateLength = rowCount;
    this._history = [];
    if (this._mode) {
      this._objects = this._input;
      this._getters = this._keys.map(makeGetter);
    }
    if (this._mode === 2) {
      this._keysLength = keysLength;
      this._bitflags = new Int32Array(rowCount);
    }
  }
  _run(deadline) {
    if (this._done || this._error) return;
    let end = Date.now() + 4;
    let hasTime = () => deadline && !deadline.didTimeout ? deadline.timeRemaining() > 1 : Date.now() < end;
    try {
      this._initialize();
      do
        this._prepareOne();
      while (this._index < this._input.length && hasTime());
      if (this._index === this._input.length) this._complete();
      else this._schedule();
    } catch (error) {
      this._error = error;
      this._done = true;
    }
  }
  _indexRow(row, bitflags) {
    let flags = bitflags >>> 0;
    let word = row >> 5;
    let mask = 1 << (row & 31);
    let words = this._rowWords;
    let bits = this._rowBits;
    while (flags) {
      let lowest = flags & -flags;
      let bit = 31 - Math.clz32(lowest);
      bits[bit * words + word] |= mask;
      flags = (flags & flags - 1) >>> 0;
    }
  }
  _prepareOne() {
    let i = this._index++;
    let mode = this._mode;
    let obj = this._input[i];
    let keysLength = mode === 2 ? this._keysLength : 1;
    let bitflags = 0;
    for (let k = 0; k < keysLength; k++) {
      let value = mode === 0 ? obj : this._getters[k] === null ? obj[this._keys[k]] : this._getters[k](obj);
      let row = mode === 2 ? i * keysLength + k : i;
      let prepared = this._targets[row] = value ? prepTarget(value) : noTarget;
      if (prepared !== noTarget) indexBeginnings(prepared, this._first, row, this._buildingBeginnings);
      this._offsets[row + 1] = this._buildingBeginnings.length;
      bitflags |= prepared._bitflags;
    }
    if (mode === 2) this._bitflags[i] = bitflags;
    this._indexRow(i, bitflags);
  }
  _complete() {
    this._beginnings = Uint16Array.from(this._buildingBeginnings);
    this._buildingBeginnings = this._input = this._getters = this._keys = null;
    this._done = true;
  }
  _bitOffsets(bitflags) {
    let offsetsLen = 0;
    let words = this._rowWords;
    for (let bit = 0; bit < 32; bit++) if (bitflags & 1 << bit) candidateBitOffsets[offsetsLen++] = bit * words;
    return offsetsLen;
  }
  _matchRows(bitflags, fill = false, stop = INF) {
    let offsetsLen = this._bitOffsets(bitflags);
    if (!offsetsLen) {
      if (fill) {
        this._candidateRows = null;
        this._candidateLength = this._rowCount;
      }
      return this._rowCount;
    }
    let bits = this._rowBits;
    let words = this._rowWords;
    let rowsLen = 0;
    for (let word = 0; word < words; word++) {
      let matches = bits[candidateBitOffsets[0] + word];
      for (let i = 1; i < offsetsLen && matches; i++) matches &= bits[candidateBitOffsets[i] + word];
      if (!fill) {
        rowsLen += bitCount(matches);
        if (rowsLen >= stop) return rowsLen;
        continue;
      }
      while (matches) {
        let lowest = matches & -matches;
        this._rows[rowsLen++] = (word << 5) + 31 - Math.clz32(lowest);
        matches = (matches & matches - 1) >>> 0;
      }
    }
    if (fill) {
      this._candidateRows = this._rows;
      this._candidateLength = rowsLen;
    }
    return rowsLen;
  }
  _beginSearch(query) {
    this._matchedRowsLen = 0;
    let previousQuery = this._lastQuery;
    let previousLength = this._lastRowsLen;
    this._lastQuery = null;
    let bitflags = query.bitflags >>> 0;
    if (previousQuery !== null && query._lower.startsWith(previousQuery)) {
      let staticCount = this._matchRows(bitflags, false, previousLength);
      if (previousLength <= staticCount) {
        this._candidateRows = this._rows;
        this._candidateLength = previousLength;
        return;
      }
    }
    this._matchRows(bitflags, true);
  }
  _endSearch(query) {
    this._lastRowsLen = this._matchedRowsLen;
    this._matchedRowsLen = 0;
    this._lastQuery = query._lower || null;
    this._candidateRows = null;
    this._candidateLength = 0;
  }
  _backtrack(query, options) {
    let history = this._history;
    if (history.length < 2 || options?.scoreFn || options?.threshold !== void 0) return null;
    let limit = getLimit(options);
    if (limit === INF) return null;
    let current2 = history[history.length - 1];
    let value = query._lower;
    if (current2.query === value && current2.limit === limit && current2.results) return copyResults(current2.results);
    if (value.length >= current2.query.length || !current2.query.startsWith(value)) return null;
    let i = history.length - 2;
    while (i >= 0 && history[i].query.length > value.length) i--;
    let entry = history[i];
    if (!entry || entry.query !== value || entry.limit !== limit) return null;
    history.length = i + 1;
    if (!entry.results) return null;
    this._resetSearch();
    return copyResults(entry.results);
  }
  _remember(query, results, options) {
    let history = this._history;
    let limit = getLimit(options);
    if (options?.scoreFn || options?.threshold !== void 0 || limit === INF || results.length > 256) {
      history.length = 0;
      return;
    }
    let value = query._lower;
    let last = history[history.length - 1];
    if (last && !value.startsWith(last.query)) history.length = 0;
    else if (last?.query === value && last.limit === limit) history.pop();
    history.push({ query: value, limit, results: value.length <= 32 ? copyResults(results) : null });
  }
  _resetSearch() {
    this._lastQuery = null;
    this._lastRowsLen = this._matchedRowsLen = this._candidateLength = 0;
    this._candidateRows = null;
  }
  _finish() {
    if (this._error) throw this._error;
    if (this._done) return;
    this._cancel();
    try {
      this._initialize();
      while (this._index < this._input.length) this._prepareOne();
      this._complete();
    } catch (error) {
      this._error = error;
      this._done = true;
      throw error;
    }
  }
};
function copyResult(result) {
  if (result === noTarget) return noTarget;
  if (result instanceof KeysResult) {
    let copy2 = result.map(copyResult);
    copy2.obj = result.obj;
    copy2._score = result._score;
    if (result._partWinners) copy2._partWinners = true;
    return copy2;
  }
  let copy = materialize(result, result.obj);
  if (result._bestKeyScore !== void 0) copy._bestKeyScore = result._bestKeyScore;
  let indexes = result._indexes;
  copy._indexes = indexes.slice(0, indexes.len ?? indexes.length);
  copy._indexes.len = copy._indexes.length;
  return copy;
}
function copyResults(results) {
  let copies = results.map(copyResult);
  copies.total = results.total;
  return copies;
}
function prepTarget(target) {
  if (isPrepared(target)) target = target.target;
  else if (typeof target === "number") target = "" + target;
  else if (typeof target !== "string") target = "";
  let info = lowerInfo(target);
  return newResult(target, -INF, null, info._lower, info.lowerCodes, info.bitflags);
}
function prepQuery(search) {
  if (typeof search === "number") search = "" + search;
  else if (typeof search !== "string") search = "";
  search = remapChars(search).trim();
  let info = lowerInfoRemapped(search);
  info.bitflags &= ~SPACE_BIT;
  info.parts = info.hasSpace ? [...new Set(info._lower.split(/\s+/))].map(prepQuery) : [];
  return info;
}
function getPrepared(target) {
  if (target.length > 999) return prepTarget(target);
  let prepared = targetCache.get(target);
  if (prepared === void 0) targetCache.set(target, prepared = prepTarget(target));
  return prepared;
}
function getQuery(search) {
  if (search.length > 999) return prepQuery(search);
  let prepared = searchCache.get(search);
  if (prepared === void 0) {
    if (searchCache.size >= 512) searchCache.clear();
    searchCache.set(search, prepared = prepQuery(search));
  }
  return prepared;
}
function scanBeginnings(prepared, visit) {
  let target = remapChars(prepared.target);
  let wasUpper = false;
  let wasAlnum = false;
  let count = 0;
  for (let i = 0; i < target.length; i++) {
    let code = target.charCodeAt(i);
    let upper = code >= 65 && code <= 90;
    let alnum = upper || code >= 97 && code <= 122 || code >= 48 && code <= 57;
    let beginning = upper && !wasUpper || !wasAlnum || !alnum;
    wasUpper = upper;
    wasAlnum = alnum;
    if (beginning) {
      count++;
      visit(i);
    }
  }
  prepared._beginningsLen = count;
}
function indexBeginnings(prepared, firstTable, row, packed) {
  if (prepared.target.length >= 65535) return;
  let target = remapChars(prepared.target);
  let lowerCodes = prepared._targetLowerCodes;
  let offset = row * 26;
  let wasUpper = false;
  let wasAlnum = false;
  let count = 0;
  for (let i = 0; i < target.length; i++) {
    let code = target.charCodeAt(i);
    let upper = code >= 65 && code <= 90;
    let alnum = upper || code >= 97 && code <= 122 || code >= 48 && code <= 57;
    let beginning = upper && !wasUpper || !wasAlnum || !alnum;
    wasUpper = upper;
    wasAlnum = alnum;
    if (!beginning) continue;
    count++;
    packed.push(i);
    code = lowerCodes[i];
    if (code >= 97 && code <= 122) {
      let slot = offset + code - 97;
      if (firstTable[slot] === 0) firstTable[slot] = i + 1;
    }
  }
  prepared._beginningsLen = count;
}
function prepareSingleMatch(prepared, searchCode, fallbackIndex) {
  let matchI = fallbackIndex;
  let strict = false;
  scanBeginnings(prepared, (i) => {
    if (!strict && searchCode === prepared._targetLowerCodes[i]) {
      matchI = i;
      strict = true;
    }
  });
  prepared._singleMatchCode = searchCode;
  prepared._singleMatchIndex = matchI;
  prepared._singleMatchStrict = strict;
}
function makeBeginnings(prepared) {
  let beginnings = [];
  scanBeginnings(prepared, (i) => beginnings.push(i));
  return beginnings;
}
function makeNextBeginnings(prepared) {
  let next = [];
  let fill = 0;
  scanBeginnings(prepared, (i) => {
    for (; fill < i; fill++) next[fill] = i;
  });
  for (; fill < prepared.target.length; fill++) next[fill] = prepared.target.length;
  return next;
}
function remapCharacter(char) {
  let remapped = remappings[char];
  if (remapped !== void 0) return remapped;
  if (char.charCodeAt(0) < 128) return char;
  remapped = char.normalize("NFKD").replace(/[\u0300-\u036f]/g, "");
  return remapped.length === 1 ? remapped : char;
}
function remapChars(value) {
  if (customAsciiRemappings) return value.replace(/[\s\S]/g, remapCharacter);
  return /[^\x00-\x7F]|[\\"`]/.test(value) ? value.replace(/[^\x00-\x7F]|[\\"`]/g, remapCharacter) : value;
}
function lowerInfo(value) {
  return lowerInfoRemapped(remapChars(value));
}
function lowerInfoRemapped(value) {
  let lower = value.toLowerCase();
  let lowerCodes = [];
  let bitflags = 0;
  let hasSpace = false;
  for (let i = 0; i < lower.length; i++) {
    let code = lowerCodes[i] = lower.charCodeAt(i);
    if (code === 32) {
      hasSpace = true;
      bitflags |= SPACE_BIT;
      continue;
    }
    let bit = code >= 97 && code <= 122 ? code - 97 : code >= 48 && code <= 57 ? 26 : code <= 127 ? 30 : 31;
    bitflags |= 1 << bit;
  }
  return { lowerCodes, bitflags, hasSpace, _lower: lower };
}
var Result = class {
  get ["indexes"]() {
    return this._indexes.slice(0, this._indexes.len).sort((a, b) => a - b);
  }
  set ["indexes"](value) {
    this._indexes = value;
  }
  ["highlight"](open, close, threshold) {
    return highlight(this, open, close, threshold);
  }
  get ["score"]() {
    return normalizeScore(this._score);
  }
};
var KeysResult = class extends Array {
  get ["score"]() {
    return normalizeScore(this._score);
  }
};
function newResult(target, score2 = -INF, obj = null, lower = "", lowerCodes = null, bitflags = 0) {
  let result = new Result();
  result.target = target;
  result.obj = obj;
  result._score = score2;
  result._indexes = [];
  result._targetLower = lower;
  result._targetLowerCodes = lowerCodes;
  result._nextBeginningIndexes = null;
  result._beginnings = null;
  result._beginningsLen = 0;
  result._singleMatchCode = result._singleMatchIndex = -1;
  result._singleMatchStrict = false;
  result._bitflags = bitflags;
  return result;
}
function materialize(prepared, obj = null) {
  let result = new Result();
  result.target = prepared.target;
  result.obj = obj;
  result._score = prepared._score;
  result._indexes = prepared._indexes;
  return result;
}
function markBestKeyScore(result) {
  let best = -INF;
  for (let i = 0; i < result.length; i++) if (result[i] !== noTarget && result[i]._score > best) best = result[i]._score;
  for (let i = 0; i < result.length; i++) if (result[i] !== noTarget) result[i]._bestKeyScore = best;
  return result;
}
function captureKeysResult(matches, keysLength, obj, score2, partWinners = false) {
  let result = new KeysResult(keysLength);
  for (let k = 0; k < keysLength; k++) result[k] = matches[k];
  result.obj = obj;
  result._score = score2;
  if (partWinners) result._partWinners = true;
  return result;
}
var normalizeScore = (value) => value === -INF ? 0 : value > 1 ? value : Math.E ** (((-value + 1) ** 0.04307 - 1) * -2);
var denormalizeScore = (value) => value === 0 ? -INF : value > 1 ? value : 1 - Math.pow(Math.log(value) / -2 + 1, 1 / 0.04307);
var GOOD_PART_SCORE = denormalizeScore(0.5);
var isPrepared = (value) => typeof value === "object" && typeof value?._bitflags === "number";
function makeGetter(key) {
  if (typeof key === "function") return key;
  let path = Array.isArray(key) ? key : typeof key === "string" && key.includes(".") ? key.split(".") : null;
  if (path === null) return null;
  return (obj) => {
    if (path !== key) {
      let direct = obj[key];
      if (direct !== void 0) return direct;
    }
    for (let i = 0; obj && i < path.length; i++) obj = obj[path[i]];
    return obj;
  };
}
function scoreCeiling(searchLen, targetLen) {
  let lengthPenalty = (targetLen - searchLen) / 2;
  let bonus = 1 + searchLen * searchLen;
  let score2 = -lengthPenalty - lengthPenalty / (bonus * bonus);
  return score2 + Math.min(4, -score2 / 2);
}
function bitCount(value) {
  value -= value >>> 1 & 1431655765;
  value = (value & 858993459) + (value >>> 2 & 858993459);
  return (value + (value >>> 4) & 252645135) * 16843009 >>> 24;
}
function lowerBound(values, start, end, value) {
  while (start < end) {
    let middle = start + end >> 1;
    if (values[middle] < value) start = middle + 1;
    else end = middle;
  }
  return start;
}
function nextBeginning(indexes, start, end, index, targetLen) {
  let next = lowerBound(indexes, start, end, index + 1);
  return next < end ? indexes[next] : targetLen;
}
function isBeginning(indexes, start, end, index) {
  let found = lowerBound(indexes, start, end, index);
  return found < end && indexes[found] === index;
}
function getLimit(options) {
  return (options?.limit ?? 10) || INF;
}
function scheduleTask(run) {
  let id;
  if (typeof requestIdleCallback === "function") {
    id = requestIdleCallback(run, { timeout: 100 });
    return () => typeof cancelIdleCallback === "function" && cancelIdleCallback(id);
  }
  if (typeof setImmediate === "function") {
    id = setImmediate(run);
    return () => typeof clearImmediate === "function" && clearImmediate(id);
  }
  id = setTimeout(run);
  return () => clearTimeout(id);
}
function createHeap() {
  let items = [];
  let length = 0;
  function down() {
    let index = 0;
    let item = items[0];
    for (let child = 1; child < length; child = 1 + index * 2) {
      let right = child + 1;
      index = right < length && items[right]._score < items[child]._score ? right : child;
      items[index - 1 >> 1] = items[index];
    }
    for (let parent = index - 1 >> 1; index > 0 && item._score < items[parent]._score; parent = (index = parent) - 1 >> 1) {
      items[index] = items[parent];
    }
    items[index] = item;
  }
  return {
    add(item) {
      let index = length++;
      for (let parent = index - 1 >> 1; index > 0 && item._score < items[parent]._score; parent = (index = parent) - 1 >> 1) {
        items[index] = items[parent];
      }
      items[index] = item;
    },
    poll() {
      if (!length) return;
      let root = items[0];
      let last = items[--length];
      items[length] = void 0;
      if (length) {
        items[0] = last;
        down();
      }
      return root;
    },
    peek() {
      return length ? items[0] : void 0;
    },
    replaceTop(item) {
      items[0] = item;
      down();
    },
    clear() {
      items.length = length = 0;
    }
  };
}
var INF = Infinity;
var SPACE_BIT = 1 << 27;
var noResults = [];
noResults.total = 0;
var targetCache = /* @__PURE__ */ new Map();
var searchCache = /* @__PURE__ */ new Map();
var simpleMatch = [];
var strictMatch = [];
var seen = [];
var seenAt = [];
var changes = [];
var partials = [];
var spaceScores = [];
var partIndexes = [];
var winnerIndexes = [];
var winnerScores = [];
var winnerKeys = [];
var keyTargets = [];
var keyResults = [];
var candidateBitOffsets = [];
var seenGeneration = 0;
var remappings = {};
var remapFrom = '\\"`\u2018\u2019\u201A\u201B\u201C\u201D\u201E\u201F\xAB\xBB\u2039\u203A\u2010\u2013\u2014\u2212\u2044\u2215\u2026\xF8\xD8\u0142\u0141\u0111\u0110\xF0\xD0\u0131\u0127\u0126\u0167\u0166';
var remapTo = "/''''''''''''''----//.oOlLdDdDihHtT";
for (let i = 0; i < remapFrom.length; i++) remappings[remapFrom[i]] = remapTo[i];
var customAsciiRemappings = false;
var heap = createHeap();
var noTarget = prepTarget("");
var prunedMatch = {};
var fuzzysort_default = { single, go, highlight, score, remap, prepare, snapshot, cleanup };

// ../deepseek-harness/.agents/worktrees/sidebar-workspace-sections/.agents/worktrees/workspace-switcher-v2/packages/util/text-search/lib/index.js
var FUZZY_PREFIX = 4;
var FUZZY_SUBSTRING = 3;
var FUZZY_SUBSEQUENCE = 2;
var SUBSTRING = 1;
var WORD_CHAR = /[\p{L}\p{N}]/u;
var UPPER = new RegExp("\\p{Lu}", "u");
var LOWER = new RegExp("\\p{Ll}", "u");
var UNSPACED = /[\p{scx=Han}\p{scx=Hira}\p{scx=Kana}\p{scx=Hang}]/u;
function codePointAt(text, index) {
  return String.fromCodePoint(text.codePointAt(index));
}
function codePointBefore(text, index) {
  const low = text.charCodeAt(index - 1);
  return codePointAt(text, low >= 56320 && low <= 57343 && index >= 2 ? index - 2 : index - 1);
}
function wordStart(text, index) {
  if (index === 0) return true;
  const char = codePointAt(text, index);
  const previous = codePointBefore(text, index);
  return !WORD_CHAR.test(previous) || UNSPACED.test(char) || UPPER.test(char) && LOWER.test(previous);
}
var PRINTABLE_ASCII = /^[\x20-\x7e]*$/;
var DIACRITIC = /[\u0300-\u036f]/gu;
var STROKED = {
  "\xF8": "o",
  "\xD8": "O",
  "\u0142": "l",
  "\u0141": "L",
  "\u0111": "d",
  "\u0110": "D",
  "\xF0": "d",
  "\xD0": "D",
  "\u0131": "i",
  "\u0127": "h",
  "\u0126": "H",
  "\u0167": "t",
  "\u0166": "T"
};
var STROKED_CHAR = /[øØłŁđĐðÐıħĦŧŦ]/gu;
function strip(value) {
  if (PRINTABLE_ASCII.test(value)) return value;
  return value.normalize("NFKD").replace(DIACRITIC, "").normalize("NFKC").replace(STROKED_CHAR, (char) => STROKED[char]);
}
function fold(value) {
  return strip(value).toLowerCase();
}
function prepareKeys(keys, reuse, into) {
  return {
    fuzzy: (keys.fuzzy ?? []).flatMap((value) => {
      if (value === void 0 || value === "") return [];
      let name = into.fuzzy.get(value) ?? reuse?.fuzzy.get(value);
      if (name === void 0) {
        const stripped = strip(value);
        name = {
          stripped,
          folded: stripped.toLowerCase(),
          starts: void 0,
          tails: /* @__PURE__ */ new Map()
        };
      }
      into.fuzzy.set(value, name);
      return [name];
    }),
    substring: (keys.substring ?? []).flatMap((value) => {
      if (value === void 0 || value === "") return [];
      const folded = into.substring.get(value) ?? reuse?.substring.get(value) ?? fold(value);
      into.substring.set(value, folded);
      return [folded];
    })
  };
}
function build(items, keys, reuse) {
  const preparations = {
    fuzzy: /* @__PURE__ */ new Map(),
    substring: /* @__PURE__ */ new Map()
  };
  return {
    keys: items.map((item) => prepareKeys(keys(item), reuse, preparations)),
    preparations
  };
}
function inOrder(term, text) {
  let at = 0;
  for (const char of term) {
    at = text.indexOf(char, at);
    if (at === -1) return false;
    at += char.length;
  }
  return true;
}
function fuzzyNameScore(term, name) {
  if (!inOrder(term.folded, name.folded)) return void 0;
  if (name.starts === void 0) {
    const starts = [];
    let index = 0;
    for (const char of name.stripped) {
      if (wordStart(name.stripped, index)) starts.push(index);
      index += char.length;
    }
    name.starts = starts;
  }
  const first = codePointAt(term.stripped, 0).toLowerCase();
  let best;
  for (const start of name.starts) {
    if (codePointAt(name.stripped, start).toLowerCase() !== first) continue;
    let tail = name.tails.get(start);
    if (tail === void 0) {
      tail = fuzzysort_default.prepare(name.stripped.slice(start));
      name.tails.set(start, tail);
    }
    const result = fuzzysort_default.single(term.stripped, tail);
    if (result !== null && wordStart(name.stripped, start + result.indexes[0])) best = best === void 0 ? result.score : Math.max(best, result.score);
  }
  return best;
}
function termScore(term, keys) {
  let best;
  const take = (score2) => {
    best = best === void 0 ? score2 : Math.max(best, score2);
  };
  for (const name of keys.fuzzy) {
    const at = name.folded.indexOf(term.folded);
    if (at === 0) take(FUZZY_PREFIX);
    else if (at > 0) take(FUZZY_SUBSTRING);
    else {
      const score2 = fuzzyNameScore(term, name);
      if (score2 !== void 0) take(FUZZY_SUBSEQUENCE + Math.min(score2, 0.99));
    }
  }
  for (const text of keys.substring) if (text.includes(term.folded)) take(SUBSTRING);
  return best;
}
var TextSearchIndex = class TextSearchIndex2 {
  #items;
  #keys;
  #preparations;
  /**
  * Prepare every key of every item.
  * @param items - candidates in their display order, which ties keep.
  * @param keys - the search text of one item, called once per item here.
  */
  constructor(items, keys) {
    const built = build(items, keys, void 0);
    this.#items = items;
    this.#keys = built.keys;
    this.#preparations = built.preparations;
  }
  /**
  * Build the index of a changed list. Items added, removed, reordered, or
  * changed are all expressed by the complete new list; a key string that this
  * index already prepared is reused instead of prepared again, and strings no
  * item uses any more are not carried over. This index stays valid.
  * @param items - the complete new list in display order.
  * @param keys - the search text of one item, called once per item here.
  * @returns a new index over `items`.
  */
  update(items, keys) {
    const next = new TextSearchIndex2([], keys);
    const built = build(items, keys, this.#preparations);
    next.#items = items;
    next.#keys = built.keys;
    next.#preparations = built.preparations;
    return next;
  }
  /**
  * Filter and rank the indexed items by a query.
  * @param query - the user's search text.
  * @returns the build list itself when the query is blank or holds only
  * combining marks; otherwise the items matching every query term, best total
  * score first and build order on ties.
  */
  search(query) {
    const terms = query.trim().split(/\s+/u).map((term) => ({
      stripped: strip(term),
      folded: fold(term)
    })).filter((term) => term.folded !== "");
    if (terms.length === 0) return this.#items;
    const ranked = [];
    this.#keys.forEach((itemKeys, index) => {
      let score2 = 0;
      for (const term of terms) {
        const hit = termScore(term, itemKeys);
        if (hit === void 0) return;
        score2 += hit;
      }
      ranked.push({
        index,
        score: score2
      });
    });
    ranked.sort((left, right) => right.score - left.score || left.index - right.index);
    return ranked.map((entry) => this.#items[entry.index]);
  }
};

// ../deepseek-harness/.agents/worktrees/sidebar-workspace-sections/.agents/worktrees/workspace-switcher-v2/packages/util/values/lib/index.js
var SIMPLE_ESCAPES = {
  '"': '"',
  "\\": "\\",
  "/": "/",
  b: "\b",
  f: "\f",
  n: "\n",
  r: "\r",
  t: "	"
};
var CONTENT_ESCAPE = /[\\\u0000-\u001f]/u;
function isWhitespace(c) {
  return c === " " || c === "\n" || c === "\r" || c === "	";
}
function isHex(c) {
  return c >= "0" && c <= "9" || c >= "a" && c <= "f" || c >= "A" && c <= "F";
}
var PartialArguments = class PartialArguments2 {
  /** The view of a call with no arguments available. */
  static EMPTY = PartialArguments2.fromObject({});
  /**
  * View finished argument text without scanning it until a reader asks.
  * @param text - the complete argument JSON text.
  * @returns a sealed view.
  */
  static fromText(text) {
    const view = new PartialArguments2();
    view.append(text);
    view.sealed = true;
    return view;
  }
  /**
  * View an already parsed argument payload, such as a PTC dispatch object.
  * @param value - the parsed argument value.
  * @returns a sealed view; a non-object payload has no fields.
  */
  static fromObject(value) {
    const view = new PartialArguments2();
    view.object = typeof value === "object" && value !== null && !Array.isArray(value) ? value : {};
    view.sealed = true;
    return view;
  }
  /**
  * The source: text so far or a parsed object, plus whether it can still grow.
  * These are the only enumerable fields, so two views over the same source
  * compare equal structurally however far each has been read.
  */
  chunks = [];
  object;
  sealed = false;
  #ends = [];
  #size = 0;
  #consumed = 0;
  #mode = "root";
  #escape = false;
  #keyStart = 0;
  #keyEscaped = false;
  #key = "";
  #current = null;
  #nestedEnds = [];
  #nestedInString = false;
  #invalidAt;
  #invalidValue = false;
  #entries = /* @__PURE__ */ new Map();
  #order = [];
  #reads = /* @__PURE__ */ new Map();
  /** Whether this view rejects further appends; does not scan text or register reads. */
  get isSealed() {
    return this.sealed;
  }
  /** Whether indexing or a content read found invalid JSON; unread value contents are not validated. */
  get invalid() {
    this.scan();
    return this.#mode === "invalid" || this.#invalidValue;
  }
  /**
  * Retain streamed argument text without scanning or comparing observed answers.
  * @param fragment - the text following every fragment appended before.
  */
  append(fragment) {
    if (this.sealed) throw new Error("PartialArguments: cannot append to a sealed view");
    if (fragment.length === 0) return;
    this.chunks.push(fragment);
    this.#size += fragment.length;
    this.#ends.push(this.#size);
  }
  /**
  * Reconcile a streamed prefix with authoritative complete text without joining the fragments.
  * @param text - the final argument text, which replaces missing or conflicting deltas.
  * @returns this view sealed with its caches retained when every character matches; otherwise a new sealed view.
  */
  settle(text) {
    if (this.object !== void 0 || text.length !== this.#size) return PartialArguments2.fromText(text);
    let offset = 0;
    for (const chunk of this.chunks) {
      if (!text.startsWith(chunk, offset)) return PartialArguments2.fromText(text);
      offset += chunk.length;
    }
    this.chunks = text.length === 0 ? [] : [text];
    this.#ends = text.length === 0 ? [] : [text.length];
    this.sealed = true;
    return this;
  }
  /**
  * Compare observed answers and advance their publication baseline. Unread views remain unscanned.
  * @returns whether any observed answer changed since its first read or the preceding refresh.
  */
  refresh() {
    if (this.#reads.size === 0) return false;
    this.scan();
    let changed = false;
    let completions = false;
    for (const read of this.#reads.values()) {
      if (read.completion) {
        completions = true;
        continue;
      }
      changed = this.refreshRead(read) || changed;
    }
    if (completions) {
      for (const read of this.#reads.values()) if (read.completion) changed = this.refreshRead(read) || changed;
    }
    if (this.sealed) this.#reads.clear();
    return changed;
  }
  refreshRead(read) {
    const now = read.answer();
    if (Object.is(now, read.last)) return false;
    read.last = now;
    return true;
  }
  /**
  * Check whether no further fields can arrive.
  * @returns whether the outer object closed, indexing failed, or the view is sealed; unread values are not validated.
  */
  closed() {
    return this.remember("closed", "", () => this.closedNow());
  }
  /**
  * List discovered fields in first-appearance order.
  * @returns top-level keys seen so far, in first-appearance order.
  */
  keys() {
    return this.remember("keys", "", () => this.keysNow(), (keys) => keys.length);
  }
  /**
  * Check whether a top-level field has appeared.
  * @param key - argument name.
  * @returns whether the field has appeared (a string opened or another value began).
  */
  has(key) {
    return this.remember("has", key, () => this.hasNow(key));
  }
  /**
  * Check whether a field's closing delimiter has arrived, without validating its contents.
  * @param key - argument name.
  * @returns whether its delimiter arrived and no content reader has reported an error for this value.
  */
  complete(key) {
    return this.remember("complete", key, () => this.completeNow(key));
  }
  /**
  * Read string length without materializing its text.
  * @param key - argument name.
  * @param options - change granularity for a streaming string.
  * @returns decoded UTF-16 length of the string field so far; undefined when absent or not a string.
  */
  stringLength(key, options) {
    const step = Math.max(1, Math.floor(options?.step ?? 1));
    const offset = options?.offset ?? 0;
    return this.remember(`length:${step}:${offset}`, key, () => this.lengthNow(key), (length) => length === void 0 ? void 0 : Math.ceil((length + offset) / step));
  }
  /**
  * Check a string against a decoded UTF-16 length limit without materializing it.
  * @param key - argument name.
  * @param maxLength - decoded UTF-16 limit, floored to at least zero.
  * @returns whether the string is longer than the limit; false when absent or not a string.
  */
  stringExceeds(key, maxLength) {
    const limit = Math.max(0, Math.floor(maxLength));
    return this.remember(`exceeds:${limit}`, key, () => (this.lengthNow(key, limit + 1) ?? 0) > limit);
  }
  /**
  * Read a decoded string, including a streaming prefix.
  * @param key - argument name.
  * @returns the string field's decoded text so far; undefined when absent or not a string.
  */
  text(key) {
    return this.remember("text", key, () => this.textNow(key));
  }
  /**
  * Read at most the first decoded UTF-16 units of a string.
  * @param key - argument name.
  * @param maxLength - maximum decoded UTF-16 length, floored to at least one.
  * @returns the bounded string prefix; undefined when absent or not a string.
  */
  textPrefix(key, maxLength) {
    const limit = Math.max(1, Math.floor(maxLength));
    return this.remember(`prefix:${limit}`, key, () => this.textPrefixNow(key, limit));
  }
  /**
  * Read a completed non-string argument.
  * @param key - argument name.
  * @returns the parsed non-string value once it closed; undefined while open, absent, or a string.
  */
  value(key) {
    return this.remember("value", key, () => this.valueNow(key));
  }
  /** Answer a question and, on a streaming view, remember it for change detection. */
  remember(kind, key, read, comparison) {
    this.scan();
    const result = read();
    if (!this.sealed) {
      const id = `${kind}/${key}`;
      if (!this.#reads.has(id)) this.#reads.set(id, {
        completion: kind === "complete",
        answer: comparison === void 0 ? read : () => comparison(read()),
        last: comparison === void 0 ? result : comparison(result)
      });
    }
    return result;
  }
  closedNow() {
    return this.sealed || this.#mode === "closed" || this.#mode === "invalid";
  }
  keysNow() {
    return this.object === void 0 ? this.#order : Object.keys(this.object);
  }
  hasNow(key) {
    return this.object === void 0 ? this.#entries.has(key) : Object.hasOwn(this.object, key);
  }
  completeNow(key) {
    if (this.object !== void 0) return Object.hasOwn(this.object, key);
    const entry = this.#entries.get(key);
    return entry !== void 0 && entry.end >= 0 && (entry.kind === "string" ? entry.invalidAt === void 0 : !entry.invalid);
  }
  lengthNow(key, limit = Number.POSITIVE_INFINITY) {
    if (this.object !== void 0) {
      const field = Object.hasOwn(this.object, key) ? this.object[key] : void 0;
      return typeof field === "string" ? field.length : void 0;
    }
    const entry = this.#entries.get(key);
    if (entry?.kind !== "string") return void 0;
    if (entry.text !== void 0 && entry.text.at === entry.end) return entry.text.length;
    const read = entry.length ??= {
      at: entry.start,
      length: 0,
      text: ""
    };
    this.readString(entry, read, limit, false);
    return read.length;
  }
  textNow(key) {
    if (this.object !== void 0) {
      const field = Object.hasOwn(this.object, key) ? this.object[key] : void 0;
      return typeof field === "string" ? field : void 0;
    }
    const entry = this.#entries.get(key);
    if (entry?.kind !== "string") return void 0;
    if (entry.text === void 0 && entry.end >= 0 && entry.needsDecoding && entry.invalidAt === void 0) {
      let text;
      try {
        text = JSON.parse(`"${this.slice(entry.start, entry.end)}"`);
      } catch (_error) {
      }
      if (text !== void 0) entry.text = {
        at: entry.end,
        length: text.length,
        text
      };
    }
    const read = entry.text ??= {
      at: entry.start,
      length: 0,
      text: ""
    };
    this.readString(entry, read, Number.POSITIVE_INFINITY, true);
    return read.text;
  }
  textPrefixNow(key, maxLength) {
    if (this.object !== void 0) {
      const field = Object.hasOwn(this.object, key) ? this.object[key] : void 0;
      return typeof field === "string" ? field.slice(0, maxLength) : void 0;
    }
    const entry = this.#entries.get(key);
    if (entry?.kind !== "string") return void 0;
    const prefixes = entry.prefixes ??= /* @__PURE__ */ new Map();
    let read = prefixes.get(maxLength);
    if (read === void 0) {
      read = {
        at: entry.start,
        length: 0,
        text: ""
      };
      prefixes.set(maxLength, read);
    }
    this.readString(entry, read, maxLength, true);
    return read.text;
  }
  valueNow(key) {
    if (this.object !== void 0) {
      if (!Object.hasOwn(this.object, key)) return void 0;
      const field = this.object[key];
      return typeof field === "string" ? void 0 : field;
    }
    const entry = this.#entries.get(key);
    if (entry?.kind !== "value" || entry.end < 0 || entry.invalid) return void 0;
    if (entry.parsed === void 0) try {
      entry.parsed = JSON.parse(this.slice(entry.start, entry.end));
    } catch (_error) {
      entry.invalid = true;
      this.#invalidValue = true;
    }
    return entry.parsed;
  }
  chunkAt(at) {
    let low = 0;
    let high = this.#ends.length;
    while (low < high) {
      const mid = low + high >>> 1;
      if (this.#ends[mid] <= at) low = mid + 1;
      else high = mid;
    }
    return low;
  }
  /** Materialize only a requested range, never the cumulative source. */
  slice(start, end) {
    if (start >= end) return "";
    const first = this.chunkAt(start);
    const last = this.chunkAt(end - 1);
    const base = first === 0 ? 0 : this.#ends[first - 1];
    if (first === last) return this.chunks[first].slice(start - base, end - base);
    const parts = [this.chunks[first].slice(start - base)];
    for (let i = first + 1; i < last; i++) parts.push(this.chunks[i]);
    parts.push(this.chunks[last].slice(0, end - this.#ends[last - 1]));
    return parts.join("");
  }
  readString(entry, read, limit, materialize2) {
    const end = Math.min(entry.end < 0 ? this.#consumed : entry.end, entry.invalidAt ?? Number.POSITIVE_INFINITY, this.#invalidAt ?? Number.POSITIVE_INFINITY);
    if (!entry.needsDecoding) {
      const length = Math.min(end - read.at, limit - read.length);
      if (length <= 0) return;
      if (materialize2) read.text += this.slice(read.at, read.at + length);
      read.at += length;
      read.length += length;
      return;
    }
    let chunkIndex = this.chunkAt(read.at);
    while (read.at < end && read.length < limit) {
      const base = chunkIndex === 0 ? 0 : this.#ends[chunkIndex - 1];
      const chunk = this.chunks[chunkIndex];
      const remaining = chunk.slice(read.at - base, Math.min(chunk.length, end - base));
      const boundary = remaining.search(CONTENT_ESCAPE);
      const length = Math.min(boundary < 0 ? remaining.length : boundary, limit - read.length);
      if (length > 0) {
        if (materialize2) read.text += remaining.slice(0, length);
        read.at += length;
        read.length += length;
        if (read.at === base + chunk.length) chunkIndex++;
        continue;
      }
      const type = remaining.length > 1 ? remaining[1] : read.at + 1 < end ? this.chunks[chunkIndex + 1][0] : void 0;
      let decoded;
      let width = 2;
      if (remaining[0] === "\\" && type === void 0 && entry.end < 0) return;
      if (remaining[0] === "\\" && type === "u") {
        const hex = this.slice(read.at + 2, Math.min(end, read.at + 6));
        let valid = true;
        for (let i = 0; i < hex.length; i++) if (!isHex(hex[i])) valid = false;
        if (valid) {
          if (hex.length < 4 && entry.end < 0) return;
          if (hex.length === 4) decoded = String.fromCharCode(Number.parseInt(hex, 16));
        }
        width = 6;
      } else if (remaining[0] === "\\" && type !== void 0) decoded = SIMPLE_ESCAPES[type];
      if (decoded === void 0) {
        entry.invalidAt = read.at;
        this.#invalidValue = true;
        return;
      }
      if (materialize2) read.text += decoded;
      read.length++;
      read.at += width;
      while (chunkIndex < this.chunks.length && read.at >= this.#ends[chunkIndex]) chunkIndex++;
    }
  }
  /** Locate new field ranges without decoding or parsing their contents. */
  scan() {
    if (this.object !== void 0 || this.#consumed === this.#size) return;
    for (let i = this.chunkAt(this.#consumed); i < this.chunks.length && this.#invalidAt === void 0; i++) {
      const pending = this.chunks[i];
      const base = i === 0 ? 0 : this.#ends[i - 1];
      for (let index = this.#consumed - base; index < pending.length && this.#mode !== "invalid"; index++) {
        if (this.#mode === "string" || this.#mode === "nested" && this.#nestedInString) {
          const end = this.stringBoundary(pending, index);
          this.#consumed += end - index;
          index = end;
          if (index === pending.length) break;
        }
        this.step(pending[index], this.#consumed);
        this.#consumed++;
      }
    }
  }
  /** Only raw quotes and their preceding backslash runs can terminate a string. */
  stringBoundary(fragment, start) {
    let at = start;
    while (true) {
      const quote = fragment.indexOf('"', at);
      const end = quote < 0 ? fragment.length : quote;
      if (this.#mode === "string") {
        const entry = this.#current;
        if (!entry.needsDecoding && CONTENT_ESCAPE.test(fragment.slice(at, end))) entry.needsDecoding = true;
      }
      let slashStart = end;
      while (slashStart > at && fragment[slashStart - 1] === "\\") slashStart--;
      const escaped = (end - slashStart) % 2 === 1 !== (slashStart === at && this.#escape);
      this.#escape = quote < 0 && escaped;
      if (quote < 0 || !escaped) return end;
      at = quote + 1;
    }
  }
  step(c, at) {
    switch (this.#mode) {
      case "root":
        if (isWhitespace(c)) return;
        if (c === "{") {
          this.#mode = "key-or-end";
          return;
        }
        this.fail();
        return;
      case "key-or-end":
        if (isWhitespace(c)) return;
        if (c === "}") {
          this.#mode = "closed";
          return;
        }
        if (c === '"') {
          this.beginKey(at);
          return;
        }
        this.fail();
        return;
      case "key-only":
        if (isWhitespace(c)) return;
        if (c === '"') {
          this.beginKey(at);
          return;
        }
        this.fail();
        return;
      case "key":
        this.stepKey(c, at);
        return;
      case "colon":
        if (isWhitespace(c)) return;
        if (c === ":") {
          this.#mode = "value";
          return;
        }
        this.fail();
        return;
      case "value":
        this.beginValue(c, at);
        return;
      case "string": {
        const entry = this.#current;
        entry.end = at;
        this.#current = null;
        this.#mode = "comma-or-end";
        return;
      }
      case "scalar":
        this.stepScalar(c, at);
        return;
      case "nested":
        this.stepNested(c, at);
        return;
      case "comma-or-end":
        if (isWhitespace(c)) return;
        if (c === ",") {
          this.#mode = "key-only";
          return;
        }
        if (c === "}") {
          this.#mode = "closed";
          return;
        }
        this.fail();
        return;
      case "closed":
        if (isWhitespace(c)) return;
        this.fail();
        return;
      /* v8 ignore next 2 -- scan() stops stepping once the view is invalid. */
      case "invalid":
        return;
      /* v8 ignore next 2 -- Every scanner mode has a handler above. */
      default:
        assertNever(this.#mode);
    }
  }
  fail() {
    this.#invalidAt = this.#consumed;
    this.#mode = "invalid";
    this.#current = null;
  }
  beginKey(at) {
    this.#mode = "key";
    this.#keyStart = at + 1;
    this.#keyEscaped = false;
    this.#escape = false;
  }
  stepKey(c, at) {
    if (c < " ") {
      this.fail();
      return;
    }
    if (this.#escape) {
      this.#escape = false;
      return;
    }
    if (c === "\\") {
      this.#escape = true;
      this.#keyEscaped = true;
      return;
    }
    if (c !== '"') return;
    const raw = this.slice(this.#keyStart, at);
    if (this.#keyEscaped) try {
      this.#key = JSON.parse(`"${raw}"`);
    } catch (_error) {
      this.fail();
      return;
    }
    else this.#key = raw;
    this.#mode = "colon";
  }
  open(entry) {
    if (!this.#entries.has(this.#key)) this.#order.push(this.#key);
    this.#entries.set(this.#key, entry);
    this.#current = entry;
  }
  beginValue(c, at) {
    if (isWhitespace(c)) return;
    if (c === '"') {
      this.open({
        kind: "string",
        start: at + 1,
        end: -1,
        needsDecoding: false,
        invalidAt: void 0,
        length: void 0,
        text: void 0,
        prefixes: void 0
      });
      this.#escape = false;
      this.#mode = "string";
      return;
    }
    if (c === "}" || c === "," || c === ":" || c === "]") {
      this.fail();
      return;
    }
    this.open({
      kind: "value",
      start: at,
      end: -1,
      parsed: void 0,
      invalid: false
    });
    if (c === "{" || c === "[") {
      this.#mode = "nested";
      this.#nestedEnds = [c === "{" ? "}" : "]"];
      this.#nestedInString = false;
      this.#escape = false;
      return;
    }
    this.#mode = "scalar";
  }
  stepScalar(c, at) {
    if (c !== "," && c !== "}" && !isWhitespace(c)) return;
    this.closeValue(at);
    this.#mode = c === "," ? "key-only" : c === "}" ? "closed" : "comma-or-end";
  }
  stepNested(c, at) {
    if (this.#nestedInString) {
      this.#nestedInString = false;
      return;
    }
    if (c === '"') {
      this.#nestedInString = true;
      return;
    }
    if (c === "{" || c === "[") {
      this.#nestedEnds.push(c === "{" ? "}" : "]");
      return;
    }
    if (c === "}" || c === "]") {
      if (this.#nestedEnds.pop() !== c) {
        this.fail();
        return;
      }
      if (this.#nestedEnds.length === 0) {
        this.closeValue(at + 1);
        this.#mode = "comma-or-end";
      }
    }
  }
  closeValue(end) {
    const entry = this.#current;
    entry.end = end;
    this.#current = null;
  }
};
function assertNever(value, context) {
  const rendered = JSON.stringify(value) ?? String(value);
  throw new Error(`unreachable variant${context ? ` in ${context}` : ""}: ${rendered}`);
}

// ../deepseek-harness/.agents/worktrees/sidebar-workspace-sections/.agents/worktrees/workspace-switcher-v2/packages/util/workspace-path/lib/index.js
function isWindowsStylePath(value) {
  return /^[A-Za-z]:[/\\]/.test(value) || value.startsWith("\\\\");
}
function abbreviateHomePath(path, home) {
  if (home === void 0 || home === "") return path;
  if (isWindowsStylePath(path) || isWindowsStylePath(home)) return path;
  const root = home.replace(/\/+$/, "");
  if (root === "" || root === "/") return path;
  if (path.replace(/\/+$/, "") === root) return "~";
  if (path.startsWith(`${root}/`)) return `~${path.slice(root.length)}`;
  return path;
}
function workspaceTitleOf(path) {
  const trimmed = path.replace(/[/\\]+$/, "");
  const separator = Math.max(trimmed.lastIndexOf("/"), trimmed.lastIndexOf("\\"));
  return trimmed.slice(separator + 1);
}

// src/client/tree.ts
var UNGROUPED_KEY = "";
function owningGroupKey(workspaces, sessionId) {
  return workspaces.find((workspace) => workspace.sessionIds.includes(sessionId))?.workspaceId ?? UNGROUPED_KEY;
}
function currentRowSessionId(list) {
  let session = Object.values(list.byId).find((row) => (row.retainedBy.mainView ?? 0) > 0);
  const seen2 = /* @__PURE__ */ new Set();
  while ((session?.origin === "subagent" || session?.origin === "side") && session.parentId !== void 0 && !seen2.has(session.id)) {
    seen2.add(session.id);
    const parent = list.byId[session.parentId];
    if (parent === void 0) break;
    session = parent;
  }
  return session?.id;
}
function workspaceLabel(cwd) {
  if (cwd === void 0 || cwd === "") return "";
  const base = workspaceTitleOf(cwd);
  return base !== "" ? base : cwd;
}
function orderByRecency(sessionIds, summaries) {
  return sessionIds.flatMap((id) => {
    const summary = summaries[id];
    if (summary === void 0) return [];
    return [{ id, rank: summary.updatedAt }];
  }).sort((a, b) => {
    if (a.rank !== b.rank) return b.rank - a.rank;
    return a.id < b.id ? -1 : 1;
  }).map((member) => member.id);
}
function reconcileManualOrder(memberIds, savedOrder, summaries, rowState) {
  const members = new Map(memberIds.map((id) => [id, id]));
  const included = /* @__PURE__ */ new Set();
  const ordered = [];
  for (const key of savedOrder ?? []) {
    const id = members.get(key);
    if (id === void 0 || included.has(key)) continue;
    ordered.push(id);
    included.add(key);
  }
  const archived = new Set(rowState?.archivedSessionIds);
  const pins = [];
  for (const sessionId of rowState?.pinnedSessionIds ?? []) {
    const id = members.get(sessionId);
    if (id === void 0 || included.has(id) || archived.has(id) || summaries[id] === void 0) continue;
    pins.push(id);
    included.add(id);
  }
  const ordinary = [];
  const archives = [];
  for (const id of orderByRecency([...members.values()].filter((id2) => !included.has(id2)), summaries)) {
    if (archived.has(id)) archives.push(id);
    else ordinary.push(id);
  }
  return [...pins, ...ordered, ...ordinary, ...archives];
}
function reconcileManualOrderFilled(memberIds, savedOrder, summaries, rowState) {
  const members = new Set(memberIds);
  const saved = (savedOrder ?? []).filter((id) => members.has(id));
  const savedSet = new Set(saved);
  const archived = new Set(rowState?.archivedSessionIds);
  const missingPinned = [];
  for (const sessionId of rowState?.pinnedSessionIds ?? []) {
    if (!members.has(sessionId) || savedSet.has(sessionId) || archived.has(sessionId)) continue;
    missingPinned.push(sessionId);
    savedSet.add(sessionId);
  }
  const missingOthers = orderByRecency(
    memberIds.filter((id) => !savedSet.has(id) && !archived.has(id)).filter((id) => summaries[id] !== void 0),
    summaries
  );
  const merged = [...saved];
  for (const id of missingOthers) {
    const updatedAt = summaries[id]?.updatedAt ?? Number.NEGATIVE_INFINITY;
    const at = merged.findIndex((existing) => (summaries[existing]?.updatedAt ?? Number.NEGATIVE_INFINITY) < updatedAt);
    merged.splice(at === -1 ? merged.length : at, 0, id);
  }
  const archives = memberIds.filter((id) => archived.has(id) && !savedSet.has(id));
  return [...missingPinned, ...merged, ...archives];
}
function pinCurrentBlank(order, currentBlank) {
  if (currentBlank === void 0) return [...order];
  return [currentBlank, ...order.filter((id) => id !== currentBlank)];
}
function sessionVisible(session, current2, archived, archivedFilter) {
  if (session.origin === "subagent" || session.origin === "side") return false;
  if (session.blank && session.id !== current2) return false;
  switch (archivedFilter) {
    case "default":
      return !archived.has(session.id);
    case "show":
      return true;
    case "only":
      return archived.has(session.id);
    /* v8 ignore next 2 -- closed-union backstop; only reached if the filter is forged */
    default:
      return assertNever(archivedFilter);
  }
}
function sectionMembers(members, _pinned, _archived) {
  const placeholders = [];
  const rest = [];
  for (const member of members) {
    if (member.blank) placeholders.push(member);
    else rest.push(member);
  }
  return [...placeholders, ...rest];
}
function sessionTitle(session) {
  return session.blank ? "" : session.title?.trim() ?? "";
}
function buildGroup(key, workspaceId, cwd, createdAt, label, members) {
  return { key, workspaceId, cwd, createdAt, label, sessions: [...members] };
}
function orderedUngrouped(members, stored, summaries) {
  const byId = new Map(members.map((session) => [session.id, session]));
  const ids = stored === void 0 ? orderByRecency(members.map((session) => session.id), summaries) : reconcileManualOrder(members.map((session) => session.id), stored, summaries);
  return ids.flatMap((id) => {
    const session = byId.get(id);
    return session === void 0 ? [] : [session];
  });
}
function groupByWorkspace(list, workspaces, archived, archivedFilter, ungroupedOrder) {
  const current2 = currentRowSessionId(list);
  const groups = [];
  const accounted = /* @__PURE__ */ new Set();
  for (const workspace of workspaces) {
    const members = [];
    for (const id of workspace.sessionIds) {
      const summary = list.byId[id];
      if (summary === void 0) continue;
      accounted.add(id);
      if (!sessionVisible(summary, current2, archived, archivedFilter)) continue;
      members.push(summary);
    }
    if (archivedFilter === "only" && members.length === 0) continue;
    groups.push(buildGroup(
      workspace.workspaceId,
      workspace.workspaceId,
      workspace.path,
      Date.parse(workspace.createdAt),
      workspace.title,
      members
    ));
  }
  const stray = list.ids.map((id) => list.byId[id]).filter((s) => s !== void 0 && !accounted.has(s.id) && sessionVisible(s, current2, archived, archivedFilter));
  if (stray.length > 0) {
    groups.push(buildGroup(
      UNGROUPED_KEY,
      void 0,
      void 0,
      void 0,
      "",
      orderedUngrouped(stray, ungroupedOrder, list.byId)
    ));
  }
  return groups;
}
function visiblePendingKind(kind) {
  switch (kind) {
    case "approval":
    case "plan-review":
    case "question":
      return kind;
    default:
      return void 0;
  }
}
function runningChildCount(list, parentId, statuses) {
  return list.projectionsBySession[parentId]?.values.subagentCatalog?.reduce(
    (count, child) => count + ((statuses.get(child.id)?.running ?? list.byId[child.id]?.running) === true ? 1 : 0),
    0
  ) ?? 0;
}
function sessionNode(s, list, statuses, pinned, archived) {
  const status = statuses.get(s.id);
  const pendingInteraction = visiblePendingKind(status?.pendingInteraction?.kind);
  const root = selectSessionDirectory(list, s.id);
  return {
    id: s.id,
    title: sessionTitle(s),
    blank: s.blank,
    running: status?.running ?? s.running,
    runningSubagentCount: runningChildCount(list, s.id, statuses),
    completed: status?.completionUnread === true,
    failed: status?.completionFailed === true,
    pinned: !archived.has(s.id) && pinned.has(s.id),
    archived: archived.has(s.id),
    updatedAt: s.updatedAt,
    ...root === void 0 || root === "" ? {} : { cwd: root },
    ...pendingInteraction === void 0 ? {} : { pendingInteraction }
  };
}
function deriveGroups(list, workspaces, rowState, statuses, view) {
  const archived = new Set(rowState.archivedSessionIds);
  const pinned = new Set(rowState.pinnedSessionIds);
  const expandedGroups = new Set(view.expandedGroups);
  const current2 = currentRowSessionId(list);
  const currentGroup = current2 === void 0 ? void 0 : owningGroupKey(workspaces, current2);
  const groups = [];
  for (const g of groupByWorkspace(list, workspaces, archived, rowState.archivedFilter, view.ungroupedOrder)) {
    const expanded = expandedGroups.has(g.key);
    groups.push({
      key: g.key,
      workspaceId: g.workspaceId,
      cwd: g.cwd,
      createdAt: g.createdAt,
      label: g.label,
      sessionCount: g.sessions.length,
      expanded,
      containsCurrent: g.key === currentGroup,
      sessions: expanded ? sectionMembers(g.sessions, pinned, archived).map((session) => sessionNode(session, list, statuses, pinned, archived)) : []
    });
  }
  return groups;
}
function sessionMemberIds(list) {
  return visibleSessionIds(list, [], "show");
}
function visibleSessionIds(list, archivedSessionIds, archivedFilter) {
  const archived = new Set(archivedSessionIds);
  const current2 = currentRowSessionId(list);
  return list.ids.filter((id) => {
    const s = list.byId[id];
    return s !== void 0 && sessionVisible(s, current2, archived, archivedFilter);
  });
}
function deriveFlat(list, sessionIds, rowState, statuses) {
  const archived = new Set(rowState.archivedSessionIds);
  const pinned = new Set(rowState.pinnedSessionIds);
  const current2 = currentRowSessionId(list);
  const members = sessionIds.flatMap((id) => {
    const session = list.byId[id];
    return session !== void 0 && sessionVisible(session, current2, archived, rowState.archivedFilter) ? [session] : [];
  });
  return sectionMembers(members, pinned, archived).map((session) => sessionNode(session, list, statuses, pinned, archived));
}
function workspaceLabels(workspaces) {
  const workspaceBySession = /* @__PURE__ */ new Map();
  for (const workspace of workspaces) {
    for (const sessionId of workspace.sessionIds) {
      if (!workspaceBySession.has(sessionId)) workspaceBySession.set(sessionId, workspace.title);
    }
  }
  return (summary) => workspaceBySession.get(summary.id) ?? workspaceLabel(summary.cwd);
}
function sessionSearchIndex(list, workspaces, archivedSessionIds, archivedFilter, previous) {
  const archived = new Set(archivedSessionIds);
  const current2 = currentRowSessionId(list);
  const labelOf = workspaceLabels(workspaces);
  const visible = list.ids.filter((id) => {
    const summary = list.byId[id];
    return summary !== void 0 && !summary.blank && sessionVisible(summary, current2, archived, archivedFilter);
  });
  const sessions = orderByRecency(visible, list.byId).map((id) => list.byId[id]);
  const keys = (summary) => ({ fuzzy: [sessionTitle(summary), labelOf(summary)], substring: [summary.id] });
  return previous === void 0 ? new TextSearchIndex(sessions, keys) : previous.update(sessions, keys);
}
function deriveSearchResults(list, workspaces, query, archivedSessionIds, archivedFilter, statuses, content, limit, index) {
  if (query.trim() === "") return { items: [], hasMore: false };
  const archived = new Set(archivedSessionIds);
  const current2 = currentRowSessionId(list);
  const labelOf = workspaceLabels(workspaces);
  const contentBySession = /* @__PURE__ */ new Map();
  for (const item of content.items) {
    if (!contentBySession.has(item.sessionId)) contentBySession.set(item.sessionId, item);
  }
  const orderedLocal = index.search(query);
  const ordered = [];
  const included = /* @__PURE__ */ new Set();
  const include = (summary) => {
    if (included.has(summary.id)) return;
    included.add(summary.id);
    ordered.push(summary);
  };
  for (const summary of orderedLocal) include(summary);
  for (const item of content.items) {
    const summary = list.byId[item.sessionId];
    if (summary !== void 0 && !summary.blank && sessionVisible(summary, current2, archived, archivedFilter)) include(summary);
  }
  return {
    items: ordered.slice(0, limit).map((summary) => {
      const match = contentBySession.get(summary.id);
      const status = statuses.get(summary.id);
      const pendingInteraction = visiblePendingKind(status?.pendingInteraction?.kind);
      return {
        id: summary.id,
        title: sessionTitle(summary),
        workspace: labelOf(summary),
        running: status?.running ?? summary.running,
        runningSubagentCount: runningChildCount(list, summary.id, statuses),
        ...pendingInteraction === void 0 ? {} : { pendingInteraction },
        completed: status?.completionUnread === true,
        failed: status?.completionFailed === true,
        archived: archived.has(summary.id),
        ...match === void 0 ? {} : { snippet: match.snippet }
      };
    }),
    hasMore: content.hasMore || ordered.length > limit
  };
}
function folderPath(path) {
  const windows = /^[A-Za-z]:[/\\]/.test(path) || path.startsWith("\\\\");
  return (windows ? path.replaceAll("\\", "/") : path).replace(/\/+$/, "");
}
function owningParentFolder(path, parents) {
  const child = folderPath(path);
  let owner;
  let length = -1;
  for (const parent of parents) {
    const root = folderPath(parent);
    if (root.length > length && child !== root && child.startsWith(`${root}/`)) {
      owner = parent;
      length = root.length;
    }
  }
  return owner;
}

// src/client/stores.ts
var FLAT_SESSION_ORDER_KEY = "__flat_session_order__";
var ALL_WORKSPACES_KEY = "__all_workspaces__";
function copySessionOrders(orders) {
  return Object.fromEntries(Object.entries(orders).map(([key, order]) => [key, [...order]]));
}
function createWorkspaceViewStore() {
  return (0, import_dsh_client_store.defineStore)({
    init: () => ({
      groupBy: "switcher",
      orderBy: "updated",
      groupExpansion: {},
      sessionOrderByAccount: {},
      archivedFilter: "default",
      activeWorkspaceKey: ALL_WORKSPACES_KEY
    }),
    persist: "dsh-workspace-switcher:view:v1",
    actions: {
      setGroupBy: (d, mode) => {
        d.groupBy = mode;
      },
      setActiveWorkspaceKey: (d, key) => {
        d.activeWorkspaceKey = key;
      },
      setOrderBy: (d, mode, initialOrders) => {
        if (mode === d.orderBy) return;
        d.sessionOrderByAccount = mode === "manual" ? copySessionOrders(initialOrders) : {};
        d.orderBy = mode;
      },
      setGroupExpanded: (d, key, expanded) => {
        d.groupExpansion[key] = expanded;
      },
      retainAccountKeys: (d, workspaceKeys) => {
        const retained = new Set(workspaceKeys);
        d.groupExpansion = Object.fromEntries(
          Object.entries(d.groupExpansion).filter(([key]) => retained.has(key))
        );
        d.sessionOrderByAccount = Object.fromEntries(
          Object.entries(d.sessionOrderByAccount).filter(([key]) => retained.has(key))
        );
        delete d.sessionUpdatedAtByAccount;
      },
      syncSessionOrders: (d, orders) => {
        if (d.orderBy !== "manual") return;
        Object.assign(d.sessionOrderByAccount, copySessionOrders(orders));
      },
      setSessionOrder: (d, accountKey, order, initialOrders) => {
        if (d.orderBy === "updated") d.sessionOrderByAccount = copySessionOrders(initialOrders);
        else Object.assign(d.sessionOrderByAccount, copySessionOrders(initialOrders));
        d.orderBy = "manual";
        d.sessionOrderByAccount[accountKey] = [...order];
      },
      pinSessionOrder: (d, sessionId, accountKeys, source) => {
        const selected = new Set(accountKeys);
        d.sessionOrderByAccount = Object.fromEntries(Object.entries(source.members).map(([key, members]) => {
          const order = reconcileManualOrder(members, d.sessionOrderByAccount[key], source.summaries, source.rowState);
          return [key, selected.has(key) ? [sessionId, ...order.filter((id) => id !== sessionId)] : order];
        }));
      },
      placeForkOrder: (d, childId, sourceId, accountKeys, source) => {
        if (d.orderBy !== "manual") return;
        const selected = new Set(accountKeys);
        for (const [key, members] of Object.entries(source.members)) {
          if (!selected.has(key) || d.sessionOrderByAccount[key]?.includes(childId)) continue;
          const order = reconcileManualOrder(members, d.sessionOrderByAccount[key], source.summaries, source.rowState).filter((id) => id !== childId);
          const at = order.indexOf(sourceId);
          if (at === -1) continue;
          d.sessionOrderByAccount[key] = [...order.slice(0, at), childId, ...order.slice(at)];
        }
      },
      setArchivedFilter: (d, filter) => {
        d.archivedFilter = filter;
      }
    }
  });
}

// src/client/index.tsx
var import_client15 = require("@deepseek-ai/dsh-client-ui-primitives/client");

// src/client/session-actions/SessionMenu.tsx
var import_react4 = require("react");
function SessionMenu({ target, dismiss, renderSlot }) {
  const hookContext = (0, import_react4.useMemo)(() => [true, (open) => {
    if (!open) dismiss();
  }], [dismiss]);
  if (target.kind !== "session") return null;
  return renderSlot("sidebar.workspaces.session.menu.item", target.value, {
    hookContext
  });
}

// src/client/index.tsx
var import_dsh_client_store4 = require("@deepseek-ai/dsh-client-store");
var import_client16 = require("@deepseek-ai/dsh-client-ui-primitives/client");

// src/client/contract/slots.ts
var menuOpenStateFactory = (_standard, state2) => () => state2;

// src/client/shortcuts.ts
var import_dsh_client_store2 = require("@deepseek-ai/dsh-client-store");
function createWorkspaceShortcutControls() {
  const state2 = (0, import_dsh_client_store2.createSnapshotStore)({
    searchRequest: 0,
    addRequested: false,
    directoryBusy: false,
    renameTarget: null
  });
  return {
    state: state2,
    search: () => {
      state2.set({ ...state2.getSnapshot(), searchRequest: state2.getSnapshot().searchRequest + 1 });
    },
    add: () => {
      state2.set(state2.getSnapshot().directoryBusy ? state2.getSnapshot() : { ...state2.getSnapshot(), addRequested: true });
    },
    closeAdd: () => {
      state2.set({ ...state2.getSnapshot(), addRequested: false });
    },
    directoryBusy: (busy) => {
      state2.set({ ...state2.getSnapshot(), directoryBusy: busy });
    },
    rename: (sessionId, currentTitle) => {
      state2.set({ ...state2.getSnapshot(), renameTarget: { sessionId, currentTitle } });
    },
    closeRename: () => {
      state2.set({ ...state2.getSnapshot(), renameTarget: null });
    }
  };
}
function installWorkspaceShortcuts(ctx, navigation, controls, archiveSession, reportForkFailure, markSession) {
  const t = ctx.locale.bind("workspace");
  const current2 = () => Object.values(ctx.sessions.list.getSnapshot().byId).find((row) => (row.retainedBy.mainView ?? 0) > 0);
  const addReason = () => ctx.slots.entries("sidebar.workspaces.directoryFlow").length === 0 ? t("shortcut.noPicker") : controls.state.getSnapshot().directoryBusy ? t("shortcut.directoryBusy") : null;
  const register = (id, label, aliases, code, modifiers, webModifiers, resolve) => {
    ctx.effect(() => ctx.shortcuts.register({
      id,
      label,
      aliases,
      defaults: {
        "desktop:macos": { code, modifiers },
        "desktop:windows": { code, modifiers },
        "desktop:linux": { code, modifiers },
        "web:macos": { code, modifiers: webModifiers },
        "web:windows": { code, modifiers: webModifiers }
      },
      regions: ["page", "editable"],
      modals: ["sidebar"],
      resolve
    }), `ui-workspace: ${id}`);
  };
  register(
    "session.new",
    () => t("session.new"),
    ["new session", "new chat"],
    "KeyN",
    ["primary"],
    ["primary", "alt"],
    () => ({ status: "handled", run: () => {
      navigation.startSession();
    } })
  );
  register(
    "session.search",
    () => t("search.sessions.aria"),
    ["search sessions"],
    "KeyK",
    ["primary"],
    ["primary", "alt"],
    () => ({ status: "handled", run: controls.search })
  );
  register(
    "workspace.add",
    () => t("workspace.add"),
    ["add workspace", "open folder"],
    "KeyO",
    ["primary"],
    ["primary", "alt"],
    () => {
      const reason = addReason();
      return reason === null ? { status: "handled", run: controls.add } : { status: "blocked", reason };
    }
  );
  register("session.rename", () => t("rename.session.title"), ["rename session"], "KeyG", ["primary", "alt"], ["primary", "alt"], (context) => {
    const target = current2();
    return target === void 0 || target.blank || context.modal !== null && context.modal !== "sidebar" || ctx.layout.panelInfo.getSnapshot().activePanelId !== null ? { status: "blocked", reason: t("shortcut.noSession") } : { status: "handled", run: () => {
      controls.rename(target.id, target.title?.trim() ?? "");
    } };
  });
  register("session.fork", () => t("menu.fork"), ["fork session"], "KeyF", ["primary", "alt"], ["primary", "shift"], () => {
    const target = current2();
    if (target === void 0) return { status: "blocked", reason: t("shortcut.noSession") };
    if (target.blank) return { status: "blocked", reason: t("shortcut.noCompletedTurn") };
    return { status: "handled", run: () => {
      void navigation.forkSession(target.id).catch((error) => {
        const unavailable = error instanceof Error && error.name === "SessionForkError" && error.rpcError.code === "session/fork-unavailable";
        reportForkFailure(unavailable ? "unavailable" : "failed");
        if (!unavailable) console.warn("session fork rejected:", error);
      });
    } };
  });
  register("session.archive", () => t("menu.archiveSession"), ["archive session"], "KeyA", ["primary", "shift"], ["primary", "alt"], () => {
    const target = current2();
    return target === void 0 ? { status: "blocked", reason: t("shortcut.noSession") } : { status: "handled", run: () => {
      archiveSession(target.id);
    } };
  });
  ctx.effect(() => ctx.shortcuts.register({
    id: "session.toggleRead",
    label: () => t("shortcut.toggleRead"),
    aliases: ["mark as read", "mark as unread", "toggle unread"],
    defaults: {
      "desktop:macos": { code: "KeyU", modifiers: ["primary", "shift"] },
      "desktop:windows": { code: "KeyU", modifiers: ["primary", "shift"] },
      "web:macos": { code: "KeyU", modifiers: ["primary", "shift"] },
      "web:windows": { code: "KeyU", modifiers: ["primary", "shift"] }
    },
    regions: ["page", "editable"],
    modals: [],
    resolve: (context) => {
      const target = current2();
      if (target === void 0 || target.blank) return { status: "blocked", reason: t("shortcut.noSession") };
      if (!ctx.remoteAccess.source("session", target.id, "sessionStatus/mark").getSnapshot()) return { status: "pass" };
      if (context.modal !== null) return { status: "blocked", reason: t("shortcut.closeDialog") };
      if (ctx.layout.panelInfo.getSnapshot().activePanelId !== null) return { status: "blocked", reason: t("shortcut.closePanel") };
      if (ctx.workspaces.list.getSnapshot().archivedSessionIds.includes(target.id)) {
        return { status: "blocked", reason: t("shortcut.archivedReading") };
      }
      const status = ctx.uiSession.sessionStatus;
      if (!status.readingReady.getSnapshot()) return { status: "blocked", reason: t("shortcut.readingUnavailable") };
      const unread = status.getSnapshot().get(target.id)?.completionUnread === true;
      return { status: "handled", run: () => {
        markSession(target.id, !unread);
      } };
    }
  }), "ui-workspace: session.toggleRead");
}

// src/client/navigation.ts
var import_cordis = require("@deepseek-ai/cordis");
var import_dsh_client_store3 = require("@deepseek-ai/dsh-client-store");

// src/client/pin-order.ts
function pinOrderSource(workspaces, list, rowState) {
  const accounted = new Set(workspaces.flatMap((workspace) => workspace.sessionIds));
  return {
    members: Object.fromEntries([
      ...workspaces.map((workspace) => [workspace.workspaceId, workspace.sessionIds]),
      [UNGROUPED_KEY, list.ids.filter((id) => list.byId[id] !== void 0 && !accounted.has(id))],
      [FLAT_SESSION_ORDER_KEY, sessionMemberIds(list)]
    ]),
    summaries: list.byId,
    rowState
  };
}
function pinOrderAccounts(workspaces, sessionId) {
  return [owningGroupKey(workspaces, sessionId), FLAT_SESSION_ORDER_KEY];
}

// src/client/recent-views.ts
var RecentSessionViews = class {
  /**
   * @param sessions - Session Controller that owns the references.
   * @param workspaces - Workspace Controller whose archived Sessions leave the list and whose pins order eviction.
   * @param status - unified Session UI status deciding which Sessions need attention.
   * @param limit - Host-synced count of Sessions needing no attention kept besides the main-view Session;
   * absent until a value arrives.
   */
  constructor(sessions, workspaces, status, limit) {
    this.sessions = sessions;
    this.workspaces = workspaces;
    this.status = status;
    this.limit = limit;
  }
  sessions;
  workspaces;
  status;
  limit;
  /** Sessions the main view left that are still candidates, most recently left first. */
  order = [];
  current;
  held = /* @__PURE__ */ new Map();
  syncing = false;
  /** Incremented by every sync request, so a running pass repeats while requests arrive during it. */
  requests = 0;
  /**
   * Record the Session the main view shows now and sync; call after retaining its main-view reference and before
   * releasing the previous one, so the previous Session is retained here first.
   * @param sessionId - Session the main view shows, or undefined when it shows none.
   */
  show(sessionId) {
    const previous = this.current;
    if (previous !== void 0 && previous !== sessionId) {
      this.order = [previous, ...this.order.filter((id) => id !== previous)];
    }
    if (sessionId !== void 0) this.order = this.order.filter((id) => id !== sessionId);
    this.current = sessionId;
    this.sync();
  }
  /**
   * Sync whenever the Session list, Workspace list, Session UI status, or recent-view limit changes.
   * @returns disposer that stops syncing and releases every held Session.
   */
  start() {
    const sync = () => {
      this.sync();
    };
    const stops = [
      this.sessions.list.subscribe(sync),
      this.workspaces.list.subscribe(sync),
      this.status.subscribe(sync),
      this.limit.subscribe(sync)
    ];
    return () => {
      for (const stop of stops) stop();
      this.order = [];
      this.current = void 0;
      this.sync();
    };
  }
  /**
   * Hold exactly the Sessions the current state selects, retaining before releasing. Retaining publishes the
   * Session list synchronously, so a re-entrant call only records its request and the running sync repeats.
   */
  sync() {
    this.requests++;
    if (this.syncing) return;
    this.syncing = true;
    try {
      let handled;
      do {
        handled = this.requests;
        this.order = this.selected();
        const wanted = new Set(this.order);
        for (const sessionId of this.order) {
          if (!this.held.has(sessionId)) this.acquire(sessionId);
        }
        for (const [sessionId, reference] of [...this.held]) {
          if (wanted.has(sessionId)) continue;
          this.held.delete(sessionId);
          reference.release();
        }
      } while (this.requests !== handled);
    } finally {
      this.syncing = false;
    }
  }
  /**
   * The candidates to keep, in order: every eligible Session needing attention plus the first `limit` others.
   * No limit keeps every counted Session, which reaches the same result as the main view alone being loaded before
   * the Host sends one.
   */
  selected() {
    const { byId } = this.sessions.list.getSnapshot();
    const workspaces = this.workspaces.list.getSnapshot();
    const status = this.status.getSnapshot();
    const eligible = this.order.filter((id) => id !== this.current && isEligible(id, byId, workspaces));
    const counted = eligible.filter((id) => !needsAttention(id, byId, status) && (byId[id]?.retainedBy.mainView ?? 0) === 0);
    const countedIds = new Set(counted);
    const pinned = new Set(workspaces.pinnedSessionIds);
    const kept = new Set([
      ...counted.filter((id) => pinned.has(id)),
      ...counted.filter((id) => !pinned.has(id))
    ].slice(0, this.limit.getSnapshot() ?? Number.POSITIVE_INFINITY));
    return eligible.filter((id) => kept.has(id) || !countedIds.has(id));
  }
  acquire(sessionId) {
    const target = this.sessions.subagentAddress(sessionId) ?? sessionId;
    try {
      this.held.set(sessionId, this.sessions.retain(target, { source: "recentViews" }));
    } catch (error) {
      console.warn("recent Session view retention failed:", error);
      this.order = this.order.filter((id) => id !== sessionId);
      this.requests++;
    }
  }
};
function isEligible(sessionId, byId, workspaces) {
  const row = byId[sessionId];
  return row !== void 0 && !row.blank && !workspaces.archivedSessionIds.includes(sessionId);
}
function needsAttention(sessionId, byId, status) {
  const current2 = status.get(sessionId);
  return byId[sessionId]?.running === true || current2?.running === true || current2?.pendingInteraction !== void 0 || current2?.completionUnread === true;
}

// src/client/navigation.ts
var DirectoryBrowseError = class extends Error {
  /** @param rpcError - Host directory business failure. */
  constructor(rpcError) {
    super(`directory browse failed: ${rpcError.code}: ${rpcError.message}`);
    this.rpcError = rpcError;
  }
  rpcError;
  name = "DirectoryBrowseError";
};
var UiWorkspaceService = class extends import_cordis.Service {
  /**
   * @param ctx - Client root Context.
   * @param directoryPicker - the directory-picking Remote namespace.
   * @param workspaces - pure Workspace Controller.
   * @param sessions - pure Session Controller.
   * @param view - the browser's viewing-store write set (one instance shared with its registration).
   * @param notify - show one notice through the Workspace notice channel.
   * @param recentViewLimit - Host-synced count of recently viewed Sessions needing no attention kept
   * besides the main-view Session; absent until a value arrives, and followed while it changes.
   */
  constructor(ctx, directoryPicker, workspaces, sessions, view, notify, recentViewLimit) {
    super(ctx, "uiWorkspace");
    this.directoryPicker = directoryPicker;
    this.workspaces = workspaces;
    this.sessions = sessions;
    this.view = view;
    this.notify = notify;
    this.recentViews = new RecentSessionViews(sessions, workspaces, ctx.uiSession.sessionStatus, recentViewLimit);
    ctx.effect(() => {
      const stop = this.watchNavigation();
      const stopRecentViews = this.recentViews.start();
      return () => {
        stop();
        this.lifetime.abort();
        const reference = this.mainReference;
        this.mainReference = void 0;
        reference?.release();
        stopRecentViews();
      };
    }, "ui-workspace: Workspace navigation policy");
  }
  directoryPicker;
  workspaces;
  sessions;
  view;
  notify;
  /** The latest in-flight connection per Workspace; a request joins it only when both name the same preset. */
  connecting = /* @__PURE__ */ new Map();
  lifetime = new AbortController();
  selection = (0, import_dsh_client_store3.createSnapshotStore)(
    {},
    { persist: { name: "dsh.sessions.current" } }
  );
  mainReference;
  recentViews;
  restorationNavigation;
  connectWorkspace(workspaceId, options = {}) {
    return this.connectBlank(workspaceId, options);
  }
  /**
   * @param reuse - preset for the reused or created blank.
   */
  async connectBlank(workspaceId, reuse) {
    const workspace = this.workspaces.list.getSnapshot().items.find((item) => item.workspaceId === workspaceId);
    if (workspace === void 0) {
      throw new Error(`uiWorkspace.connectWorkspace: unknown workspace ${workspaceId}`);
    }
    const inflight = this.connecting.get(workspaceId);
    if (inflight !== void 0 && inflight.agentPreset === reuse.agentPreset) return inflight.attempt;
    const attempt = this.createInWorkspace(workspace, reuse).finally(() => {
      if (this.connecting.get(workspaceId)?.attempt === attempt) this.connecting.delete(workspaceId);
    });
    this.connecting.set(workspaceId, { agentPreset: reuse.agentPreset, attempt });
    return attempt;
  }
  /** Name the first reusable member blank; a requested preset also skips blanks listing another preset. */
  createInWorkspace(workspace, options) {
    const archived = this.workspaces.list.getSnapshot().archivedSessionIds;
    const sessions = this.sessions.list.getSnapshot();
    const blank = sessions.ids.find((id) => {
      const summary = sessions.byId[id];
      const listed = summary?.projectionValues?.agentPreset;
      return summary !== void 0 && summary.blank && summary.cwd === workspace.path && workspace.sessionIds.includes(id) && !archived.includes(id) && (options.agentPreset === void 0 || typeof listed !== "string" || listed === options.agentPreset);
    });
    return this.createNamed({
      workspaceId: workspace.workspaceId,
      ...blank === void 0 ? {} : { sessionId: blank },
      ...options.agentPreset === void 0 ? {} : { agentPreset: options.agentPreset }
    });
  }
  /**
   * Create through the Host. A named blank the Host declined may still read as
   * blank from stale cached list metadata, which hides it from the Session tree;
   * its projections are reloaded so the row reflects its log.
   */
  async createNamed(request2) {
    const sessionId = await this.sessions.create(request2);
    const named = request2.sessionId;
    if (named !== void 0 && named !== sessionId) {
      void this.sessions.refreshProjections(named).catch((reason) => {
        console.warn("declined blank Session projection reload failed:", reason);
      });
    }
    return sessionId;
  }
  /**
   * Reopen a saved blank Session under the preset its log recorded, or under
   * the Host default once that preset no longer activates. Listed values are
   * cached hints that can lag the log after an unclean Host exit, so the
   * Session's projections are reloaded before the preset is read; a Session
   * that still awaits a format migration reloads only those cached hints.
   */
  async restoreBlank(workspaceId, sessionId) {
    await this.sessions.refreshProjections(sessionId);
    const recorded = this.sessions.list.getSnapshot().byId[sessionId]?.projectionValues?.agentPreset;
    const request2 = { workspaceId, sessionId };
    if (typeof recorded !== "string") return this.createNamed(request2);
    try {
      return await this.createNamed({ ...request2, agentPreset: recorded });
    } catch (error) {
      const code = sessionCreateErrorOf(error)?.rpcError.code;
      if (code !== "agent-preset/not-found" && code !== "agent-preset/invalid") throw error;
      return this.createNamed(request2);
    }
  }
  openSession(target) {
    this.replaceMain(target, this.lifetime.signal, "reveal");
  }
  openWorkspace(workspaceId, beforeOpen, options = {}) {
    return this.openWorkspaceSession(workspaceId, beforeOpen, options);
  }
  async openWorkspaceSession(workspaceId, beforeOpen, reuse) {
    const navigation = AbortSignal.any([this.ctx.layout.beginNavigation(), this.lifetime.signal]);
    let sessionId;
    try {
      sessionId = await this.connectBlank(workspaceId, reuse);
    } catch (error) {
      if (!navigation.aborted) this.notify({ kind: "createFailed", message: creationFailureMessage(error) });
      throw error;
    }
    if (navigation.aborted) return;
    this.replaceMain(sessionId, navigation, "reveal", (id) => {
      if (reuse.prompt !== void 0) {
        const binding = this.sessions.binding(id);
        if (binding === void 0) this.draftPreparationFailed();
        else this.prepareDraft(binding, { prompt: reuse.prompt, whenDraftExists: "replace" });
      }
      beforeOpen?.(id);
    });
  }
  async forkSession(sessionId, onCreated, options) {
    return this.sessions.fork({
      sessionId,
      increaseTitle: true,
      onCreated: (childId) => {
        onCreated?.(childId);
        this.placeFork(childId, sessionId);
      },
      ...options?.allowMigration === void 0 ? {} : { allowMigration: options.allowMigration },
      ...options?.atSeq === void 0 ? {} : { atSeq: options.atSeq }
    });
  }
  /**
   * Save a Manual fork child directly above its source in each order that lists the source:
   * the source's group or Ungrouped, and the flat list. An order that already saves the child keeps
   * its position. Owner disposal or a pending Workspace list suppresses the write.
   */
  placeFork(childId, sourceId) {
    const { items, pinnedSessionIds, archivedSessionIds, phase } = this.workspaces.list.getSnapshot();
    if (this.lifetime.signal.aborted || phase !== "ready") return;
    this.view.placeForkOrder(
      childId,
      sourceId,
      pinOrderAccounts(items, sourceId),
      pinOrderSource(items, this.sessions.list.getSnapshot(), { pinnedSessionIds, archivedSessionIds })
    );
  }
  startSession(workspaceId, options) {
    const { agentPreset, ...draft } = options ?? {};
    const draftOptions = options === void 0 ? void 0 : draft;
    const initializeDraft = draftOptions !== void 0 && (draftOptions.prompt !== void 0 || (draftOptions.whenDraftExists ?? (draftOptions.clearPreviousDraft === true ? "replace" : "keep")) === "replace");
    const workspace = this.workspaces.list.getSnapshot();
    const sessions = this.sessions.list.getSnapshot();
    const current2 = this.mainReference?.sessionId;
    const currentWorkspaceId = current2 === void 0 ? void 0 : workspace.items.find((item) => item.sessionIds.includes(current2))?.workspaceId;
    const recent = workspace.phase === "ready" && sessions.phase === "ready" ? recentWorkspace(workspace.items, sessions.byId) : void 0;
    const target = workspaceId ?? currentWorkspaceId ?? recent;
    if (target === void 0) {
      if (initializeDraft) {
        this.notify({ kind: "createFailed", message: this.ctx.locale.bind("workspace")("draft.workspaceRequired") });
        return;
      }
      this.clearMain();
      return;
    }
    const opening = this.openWorkspace(target, initializeDraft ? (id) => {
      const binding = this.sessions.binding(id);
      if (binding === void 0) this.draftPreparationFailed();
      this.prepareDraft(binding, draftOptions);
    } : void 0, agentPreset === void 0 ? {} : { agentPreset });
    void opening.catch(
      (reason) => {
        console.warn("new session failed:", reason);
      }
    );
  }
  prepareDraft(binding, options) {
    const conversation = this.ctx.get("conversation");
    if (conversation === void 0) this.draftPreparationFailed();
    if (conversation.input.requestDraftInitialization(binding, options) === "blocked") this.draftPreparationFailed();
  }
  draftPreparationFailed() {
    const message = this.ctx.locale.bind("workspace")("draft.initializationFailed");
    this.notify({ kind: "createFailed", message });
    throw new Error(message);
  }
  async archiveSession(sessionId, options = {}) {
    await this.workspaces.archiveSession(sessionId, options);
    if (this.mainReference?.sessionId === sessionId) this.clearMain();
  }
  async unarchiveSession(sessionId) {
    await this.workspaces.unarchiveSession(sessionId);
  }
  async archiveAllSessions(workspaceId) {
    const archived = await this.workspaces.archiveAllSessions(workspaceId);
    const current2 = this.mainReference?.sessionId;
    if (current2 !== void 0 && archived.includes(current2)) this.clearMain();
    return archived;
  }
  async pinSession(sessionId) {
    await this.workspaces.pinSession(sessionId);
    const { items, pinnedSessionIds, archivedSessionIds } = this.workspaces.list.getSnapshot();
    this.view.pinSessionOrder(
      sessionId,
      pinOrderAccounts(items, sessionId),
      pinOrderSource(items, this.sessions.list.getSnapshot(), { pinnedSessionIds, archivedSessionIds })
    );
  }
  async unpinSession(sessionId) {
    await this.workspaces.unpinSession(sessionId);
  }
  async pickDirectory() {
    const result = await this.directoryPicker.pick();
    if (!result.ok) throw new Error(`directory picker failed: ${result.error.message}`);
    return result.value;
  }
  async listDirectory(path, signal) {
    const result = await this.directoryPicker.list(path, signal);
    if (!result.ok) throw new DirectoryBrowseError(result.error);
    return result.value;
  }
  async createDirectory(path, name) {
    const result = await this.directoryPicker.createDirectory(path, name);
    if (!result.ok) throw new DirectoryBrowseError(result.error);
    return result.value;
  }
  whenAccess(workspaceId, action, callback) {
    const access = this.ctx.get("remoteAccess");
    if (access === void 0) throw new Error("ui-workspace: whenAccess requires the remoteAccess service");
    return access.whenResourceAccess("workspace", workspaceId, action, callback);
  }
  watchNavigation() {
    let initial = "waiting";
    const reconcile = () => {
      if (this.lifetime.signal.aborted) return;
      if (this.clearArchivedCurrent()) return;
      if (initial !== "waiting" || this.restorationNavigation?.aborted === true) return;
      const workspace = this.workspaces.list.getSnapshot();
      const sessions = this.sessions.list.getSnapshot();
      if (workspace.phase !== "ready" || sessions.phase !== "ready") return;
      if (this.mainReference !== void 0) {
        initial = "done";
        return;
      }
      initial = "connecting";
      void this.restoreSelection(workspace, sessions).then(
        () => {
          initial = "done";
        },
        (reason) => {
          if (this.lifetime.signal.aborted) return;
          initial = "waiting";
          console.warn("initial Session restoration failed:", reason);
        }
      );
    };
    const disposeWorkspaces = this.workspaces.list.subscribe(reconcile);
    const disposeSessions = this.sessions.list.subscribe(reconcile);
    reconcile();
    return () => {
      this.lifetime.abort();
      disposeSessions();
      disposeWorkspaces();
    };
  }
  async restoreSelection(workspaces, sessions) {
    const saved = this.selection.getSnapshot();
    if (saved.subagentAddress !== void 0) {
      this.replaceMain(saved.subagentAddress, this.lifetime.signal, "preserve");
      return;
    }
    const summary = saved.sessionId === void 0 ? void 0 : sessions.byId[saved.sessionId];
    const workspace = summary === void 0 ? void 0 : workspaces.items.find((item) => item.sessionIds.includes(summary.id));
    if (summary !== void 0 && (!summary.blank || workspace === void 0)) {
      this.replaceMain(summary.id, this.lifetime.signal, "preserve");
      return;
    }
    const navigation = AbortSignal.any([this.ctx.layout.beginNavigation(), this.lifetime.signal]);
    this.restorationNavigation = navigation;
    let sessionId;
    if (summary !== void 0 && workspace !== void 0 && summary.cwd === workspace.path && !workspaces.archivedSessionIds.includes(summary.id)) {
      sessionId = await this.restoreBlank(workspace.workspaceId, summary.id);
    }
    let target = workspace?.workspaceId ?? recentWorkspace(workspaces.items, sessions.byId);
    if (target === void 0 && workspaces.items.length === 0 && sessions.ids.length === 0) {
      const prepared = await this.initializeDefaultWorkspace(navigation);
      if (navigation.aborted) return;
      target = prepared?.workspaceId;
    }
    if (sessionId === void 0 && target !== void 0) sessionId = await this.connectWorkspace(target);
    if (sessionId !== void 0 && !navigation.aborted) {
      this.replaceMain(sessionId, navigation, "preserve");
    }
  }
  async initializeDefaultWorkspace(signal) {
    try {
      return await this.workspaces.initializeDefault(signal);
    } catch (_error) {
      if (!signal.aborted) this.notify({ kind: "defaultWorkspaceFailed" });
      return void 0;
    }
  }
  /** @returns true when an archived current selection was cleared. */
  clearArchivedCurrent() {
    const current2 = this.mainReference?.sessionId;
    if (current2 === void 0 || !this.workspaces.list.getSnapshot().archivedSessionIds.includes(current2)) return false;
    this.clearMain();
    return true;
  }
  clearMain() {
    const previous = this.mainReference;
    this.mainReference = void 0;
    this.selection.set({});
    this.recentViews.show(void 0);
    previous?.release();
    this.ctx.layout.selectPanel(null);
  }
  replaceMain(target, signal, panel, beforeOpen) {
    signal.throwIfAborted();
    const reference = this.sessions.retain(target, { source: "mainView", facets: { conversation: true } });
    try {
      signal.throwIfAborted();
      beforeOpen?.(reference.sessionId);
      if (signal.aborted) {
        reference.release();
        return;
      }
      const subagentAddress = typeof target === "string" ? this.sessions.subagentAddress(reference.sessionId) : target;
      this.selection.set({
        sessionId: reference.sessionId,
        ...subagentAddress === void 0 ? {} : { subagentAddress }
      });
    } catch (error) {
      reference.release();
      throw error;
    }
    const previous = this.mainReference;
    this.mainReference = reference;
    this.recentViews.show(reference.sessionId);
    previous?.release();
    if (panel === "reveal") this.ctx.layout.selectPanel(null);
  }
};
function sessionCreateErrorOf(error) {
  return error instanceof Error && error.name === "SessionCreateError" ? error : void 0;
}
function creationFailureMessage(error) {
  const refused = sessionCreateErrorOf(error);
  if (refused !== void 0) return `${refused.rpcError.code}: ${refused.rpcError.message}`;
  return error instanceof Error ? error.message : String(error);
}
function recentWorkspace(workspaces, sessions) {
  let selected;
  let selectedTime = Number.NEGATIVE_INFINITY;
  for (const workspace of workspaces) {
    let latest = Number.NEGATIVE_INFINITY;
    for (const sessionId of workspace.sessionIds) {
      const session = sessions[sessionId];
      if (session !== void 0) latest = Math.max(latest, session.updatedAt);
    }
    if (latest === Number.NEGATIVE_INFINITY) latest = Date.parse(workspace.createdAt);
    if (selected === void 0 || latest > selectedTime) {
      selected = workspace.workspaceId;
      selectedTime = latest;
    }
  }
  return selected;
}

// src/client/rows/WorkspaceBrowser.tsx
var import_react10 = require("react");

// ../deepseek-harness/node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs
function r(e) {
  var t, f, n = "";
  if ("string" == typeof e || "number" == typeof e) n += e;
  else if ("object" == typeof e) if (Array.isArray(e)) {
    var o = e.length;
    for (t = 0; t < o; t++) e[t] && (f = r(e[t])) && (n && (n += " "), n += f);
  } else for (f in e) e[f] && (n && (n += " "), n += f);
  return n;
}
function clsx() {
  for (var e, t, f = 0, n = "", o = arguments.length; f < o; f++) (e = arguments[f]) && (t = r(e)) && (n && (n += " "), n += t);
  return n;
}
var clsx_default = clsx;

// src/client/rows/SessionAppearanceEditor.tsx
var import_react5 = require("react");
var import_client3 = require("@deepseek-ai/dsh-client-ui-primitives/client");

// ws-css-module:./AppearanceGlyph.module.css
var AppearanceGlyph_default = AppearanceGlyph;

// src/client/rows/AppearanceGlyph.tsx
var import_jsx_runtime4 = require("react/jsx-runtime");
function IconBody({ body, size }) {
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
    "svg",
    {
      width: size,
      height: size,
      viewBox: "0 0 24 24",
      "aria-hidden": "true",
      dangerouslySetInnerHTML: { __html: body }
    }
  );
}
function AppearanceGlyph2({ icon, size = 14 }) {
  if (icon.startsWith("data:")) return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("img", { className: AppearanceGlyph_default.image, src: icon, alt: "" });
  if (icon.startsWith("icon:")) {
    const key = icon.slice(5);
    const body = APPEARANCE_ICON_BODIES[key];
    if (body !== void 0) return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(IconBody, { body, size });
    const entry = APPEARANCE_ICONS.find((candidate) => candidate.name === key);
    if (entry !== void 0) return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(entry.component, { size });
  }
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_jsx_runtime4.Fragment, { children: icon });
}

// src/client/rows/SessionAppearanceEditor.tsx
var import_jsx_runtime5 = require("react/jsx-runtime");
function SessionAppearanceEditor2({ request: request2, settle, save, t }) {
  const [color, setColor] = (0, import_react5.useState)(request2.appearance?.color);
  const [icon, setIcon] = (0, import_react5.useState)(request2.appearance?.icon);
  const [query, setQuery] = (0, import_react5.useState)("");
  const [custom, setCustom] = (0, import_react5.useState)(request2.appearance?.icon?.startsWith("icon:") === true ? "" : request2.appearance?.icon ?? "");
  const [saving, setSaving] = (0, import_react5.useState)(false);
  const [error, setError] = (0, import_react5.useState)(false);
  const normalizedQuery = query.trim().toLowerCase();
  const icons = (0, import_react5.useMemo)(
    () => normalizedQuery === "" ? APPEARANCE_PLUGIN_ICONS : APPEARANCE_PLUGIN_ICONS.filter((entry) => entry.keywords.some((keyword) => keyword.toLowerCase().includes(normalizedQuery))),
    [normalizedQuery]
  );
  const close = (0, import_react5.useCallback)(() => {
    if (saving) return;
    settle();
  }, [saving, settle]);
  const clearAll = (0, import_react5.useCallback)(() => {
    setColor(void 0);
    setIcon(void 0);
    setCustom("");
  }, []);
  const confirm = (0, import_react5.useCallback)(() => {
    setSaving(true);
    setError(false);
    const next = {
      ...color === void 0 ? {} : { color },
      ...icon === void 0 ? {} : { icon }
    };
    save(request2.sessionId, next).then(() => {
      setSaving(false);
      settle();
    }).catch(() => {
      setSaving(false);
      setError(true);
    });
  }, [color, icon, request2.sessionId, save, settle]);
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
    import_client3.Modal,
    {
      open: true,
      onClose: close,
      closeLabel: t("close"),
      title: t("menu.appearance"),
      description: request2.displayTitle,
      footer: /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(import_jsx_runtime5.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_client3.Button, { variant: "ghost", className: SessionAppearanceEditor_default.footerClear, disabled: saving, onClick: clearAll, children: t("menu.clearAppearance") }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_client3.Button, { variant: "outline", disabled: saving, onClick: close, children: t("cancel") }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_client3.Button, { variant: "primary", disabled: saving, onClick: confirm, children: t("save") })
      ] }),
      children: /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: SessionAppearanceEditor_default.sections, children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("section", { className: SessionAppearanceEditor_default.section, children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("h3", { className: SessionAppearanceEditor_default.heading, children: t("appearance.color") }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: SessionAppearanceEditor_default.swatches, children: SESSION_COLOR_PRESETS.map((preset) => /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
            "button",
            {
              type: "button",
              className: SessionAppearanceEditor_default.swatch,
              style: { "--dsh-swatch": preset },
              "aria-label": preset,
              "aria-pressed": color === preset,
              onClick: () => {
                setColor(preset);
              }
            },
            preset
          )) }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: SessionAppearanceEditor_default.colorRow, children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: SessionAppearanceEditor_default.rowLabel, children: t("appearance.customColor") }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
              "input",
              {
                type: "color",
                className: SessionAppearanceEditor_default.colorInput,
                value: color ?? "#3b82f6",
                "aria-label": t("appearance.customColor"),
                onChange: (event) => {
                  setColor(event.target.value);
                }
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("section", { className: SessionAppearanceEditor_default.section, children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("h3", { className: SessionAppearanceEditor_default.heading, children: t("appearance.icon") }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
            "input",
            {
              className: SessionAppearanceEditor_default.search,
              value: query,
              placeholder: t("appearance.search"),
              onChange: (event) => {
                setQuery(event.target.value);
              }
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: SessionAppearanceEditor_default.icons, children: [
            icons.map((entry) => /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
              "button",
              {
                type: "button",
                className: SessionAppearanceEditor_default.iconButton,
                "aria-label": entry.label,
                "aria-pressed": icon === `icon:${entry.id}`,
                onClick: () => {
                  setIcon(`icon:${entry.id}`);
                  setCustom("");
                },
                children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(IconBody, { body: entry.body, size: 16 })
              },
              entry.id
            )),
            icons.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: SessionAppearanceEditor_default.note, children: t("appearance.noMatch") })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("label", { className: SessionAppearanceEditor_default.custom, children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: t("appearance.customIcon") }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
              "input",
              {
                className: SessionAppearanceEditor_default.input,
                "aria-label": t("appearance.customIcon"),
                value: custom,
                maxLength: 8,
                onChange: (event) => {
                  setCustom(event.target.value);
                  setIcon(event.target.value.trim() === "" ? void 0 : event.target.value.trim());
                }
              }
            )
          ] })
        ] }),
        error && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: SessionAppearanceEditor_default.error, children: t("appearance.saveFailed") })
      ] })
    }
  );
}

// src/client/rows/WorkspaceDialogs.tsx
var import_react6 = require("react");
var import_client4 = require("@deepseek-ai/dsh-client-ui-primitives/client");

// ws-css-module:./WorkspaceBrowser.module.css
var WorkspaceBrowser_default = WorkspaceBrowser;

// src/client/rows/WorkspaceDialogs.tsx
var import_jsx_runtime6 = require("react/jsx-runtime");
function WorkspaceDialogs({ request: request2, workspaces, renameWorkspace, deleteWorkspace, settleWorkspaceAction, t }) {
  const composingRef = (0, import_react6.useRef)(false);
  const renameTarget = request2.action === "rename" ? request2 : null;
  const [renameDraft, setRenameDraft] = (0, import_react6.useState)(request2.displayTitle);
  const [renaming, setRenaming] = (0, import_react6.useState)(false);
  const [renameError, setRenameError] = (0, import_react6.useState)(null);
  const renameTrimmed = renameDraft.trim();
  const renameDuplicate = renameTarget !== null && renameTrimmed !== "" && workspaces.some((w) => w.workspaceId !== renameTarget.workspaceId && w.title === renameTrimmed);
  const renameBlocked = renaming || renameTrimmed === "" || renameTarget === null || renameTrimmed === renameTarget.storedTitle || renameDuplicate;
  const closeRename = (0, import_react6.useCallback)(() => {
    if (renaming) return;
    settleWorkspaceAction();
    setRenameError(null);
  }, [renaming, settleWorkspaceAction]);
  const confirmRename = (0, import_react6.useCallback)(() => {
    if (renameBlocked) return;
    setRenaming(true);
    setRenameError(null);
    renameWorkspace(renameTarget.workspaceId, renameTrimmed).then(() => {
      setRenaming(false);
      settleWorkspaceAction();
    }).catch((reason) => {
      setRenaming(false);
      setRenameError(reason instanceof Error ? reason.message : String(reason));
    });
  }, [renameBlocked, renameTarget, renameTrimmed, renameWorkspace, settleWorkspaceAction]);
  const deleteTarget = request2.action === "delete" ? request2 : null;
  const [deleting, setDeleting] = (0, import_react6.useState)(false);
  const [deleteCommittedId, setDeleteCommittedId] = (0, import_react6.useState)(null);
  const [deleteError, setDeleteError] = (0, import_react6.useState)(null);
  (0, import_react6.useEffect)(() => {
    if (deleteCommittedId === null || workspaces.some((workspace) => workspace.workspaceId === deleteCommittedId)) return;
    setDeleting(false);
    setDeleteCommittedId(null);
    settleWorkspaceAction();
  }, [deleteCommittedId, workspaces, settleWorkspaceAction]);
  const closeDelete = (0, import_react6.useCallback)(() => {
    if (deleting) return;
    settleWorkspaceAction();
    setDeleteError(null);
  }, [deleting, settleWorkspaceAction]);
  const confirmDelete = (0, import_react6.useCallback)(() => {
    if (deleting || deleteTarget === null) return;
    setDeleting(true);
    setDeleteCommittedId(null);
    setDeleteError(null);
    deleteWorkspace(deleteTarget.workspaceId).then(() => {
      setDeleteCommittedId(deleteTarget.workspaceId);
    }).catch((reason) => {
      setDeleting(false);
      setDeleteError(reason instanceof Error ? reason.message : String(reason));
    });
  }, [deleteTarget, deleteWorkspace, deleting]);
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(import_jsx_runtime6.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
      import_client4.Modal,
      {
        open: renameTarget !== null,
        onClose: closeRename,
        closeLabel: t("close"),
        title: t("rename.workspace.title"),
        footer: /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(import_jsx_runtime6.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_client4.Button, { variant: "outline", disabled: renaming, onClick: closeRename, children: t("cancel") }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_client4.Button, { variant: "primary", disabled: renameBlocked, onClick: confirmRename, children: t("rename") })
        ] }),
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
            "input",
            {
              className: WorkspaceBrowser_default.renameInput,
              value: renameDraft,
              "aria-label": t("field.workspaceName"),
              "data-modal-autofocus": true,
              disabled: renaming,
              onFocus: (e) => {
                e.target.select();
              },
              onChange: (e) => {
                setRenameDraft(e.target.value);
                setRenameError(null);
              },
              onCompositionStart: () => {
                composingRef.current = true;
              },
              onCompositionEnd: () => {
                composingRef.current = false;
              },
              onKeyDown: (e) => {
                if (e.key === "Enter" && !composingRef.current) {
                  e.preventDefault();
                  confirmRename();
                }
              }
            }
          ),
          renameDuplicate && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: WorkspaceBrowser_default.renameError, role: "alert", children: t("conflict.named", { name: renameTrimmed }) }),
          renameError !== null && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: WorkspaceBrowser_default.renameError, role: "alert", children: renameError })
        ]
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
      import_client4.Modal,
      {
        open: deleteTarget !== null,
        onClose: closeDelete,
        closeLabel: t("close"),
        title: t("delete.workspace"),
        ...deleteTarget === null ? {} : { description: t("delete.desc", { name: deleteTarget.displayTitle }) },
        footer: /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(import_jsx_runtime6.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_client4.Button, { variant: "outline", disabled: deleting, onClick: closeDelete, children: t("cancel") }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
            import_client4.Button,
            {
              variant: "outline",
              className: WorkspaceBrowser_default.deleteAction,
              disabled: deleting,
              onClick: confirmDelete,
              children: t("delete.workspace")
            }
          )
        ] }),
        children: [
          deleting && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: WorkspaceBrowser_default.deleteStatus, role: "status", children: t("delete.pending") }),
          deleteError !== null && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: WorkspaceBrowser_default.renameError, role: "alert", children: deleteError })
        ]
      }
    )
  ] });
}

// src/client/rows/WorkspaceBrowser.tsx
var import_client8 = require("@deepseek-ai/dsh-client-ui-primitives/client");

// ../deepseek-harness/.agents/worktrees/sidebar-workspace-sections/.agents/worktrees/workspace-switcher-v2/packages/api/workspace-controller/lib/types/default-workspace.js
var DEFAULT_WORKSPACE_DIRECTORY = "default-workspace";
function workspaceDisplayTitle(title, localizedDefault) {
  return title === DEFAULT_WORKSPACE_DIRECTORY ? localizedDefault : title;
}

// src/client/rows/Rows.tsx
var import_react7 = require("react");
var import_client5 = require("@deepseek-ai/dsh-client-ui-primitives/client");

// ws-css-module:./Rows.module.css
var Rows_default = Rows;

// src/client/rows/Rows.tsx
var import_jsx_runtime7 = require("react/jsx-runtime");
var DRAG_PREVIEW_PROPERTIES = [
  "--dsh-sidebar-row-padding",
  "--dsh-sidebar-label-gap",
  "--dsh-sidebar-paint-inset"
];
var SESSION_DRAG_TYPE = "application/x-dsh-session";
function displayTitle(node, t) {
  return node.blank ? t("session.new") : node.title || t("session.untitled");
}
function timeLabel(updatedAt, now, t) {
  const { unit, n } = (0, import_client5.relativeTime)(updatedAt, now);
  return unit === "now" ? t("time.now") : t(`time.${unit}`, { n });
}
function hoverTimeLabel(updatedAt, now, t) {
  const { unit, n } = (0, import_client5.relativeTime)(updatedAt, now);
  return unit === "now" ? t("time.now") : t("time.ago", { t: t(`time.${unit}`, { n }) });
}
function createdLabel(createdAt, t) {
  const d = new Date(createdAt);
  const pad2 = (v) => String(v).padStart(2, "0");
  const date = t("date.ymd", { y: d.getFullYear(), m: d.getMonth() + 1, d: d.getDate() });
  return t("hover.created", { time: `${date} ${pad2(d.getHours())}:${pad2(d.getMinutes())}` });
}
function WorkspaceHoverContent({ label, cwd, createdAt, t }) {
  return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: Rows_default.hoverContent, children: [
    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: Rows_default.hoverTitle, children: label }),
    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: Rows_default.hoverPath, children: cwd }),
    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: Rows_default.hoverTime, children: createdLabel(createdAt, t) })
  ] });
}
function rowHalf(e) {
  const rect = e.currentTarget.getBoundingClientRect();
  return e.clientY < rect.top + rect.height / 2 ? "before" : "after";
}
function ProjectRowItem(props) {
  const workspaceId = props.group.workspaceId;
  return workspaceId === void 0 ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(UngroupedProjectRow, { ...props }) : /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(WorkspaceProjectRow, { ...props, workspaceId });
}
function UngroupedProjectRow(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(ProjectRow, { ...props, actions: { reorder: false } });
}
function WorkspaceProjectRow({ workspaceId, ...props }) {
  const { useWorkspaceAccess } = props;
  const create = useWorkspaceAccess(workspaceId, "session/create");
  const actions = {
    create: create ? () => {
      props.onCreate(workspaceId);
    } : void 0,
    reorder: useWorkspaceAccess(workspaceId, "workspace/insertBefore")
  };
  return /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(ProjectRow, { ...props, actions });
}
function ProjectRow({
  group,
  containsCurrentDescendant = false,
  onToggle,
  drag: offeredDrag,
  home,
  newShortcut,
  t,
  actions,
  renderFactorySlot,
  useContextMenuOpener,
  useContextMenu
}) {
  const { getTriggerProps } = useContextMenu();
  const drag = actions.reorder ? offeredDrag : void 0;
  const create = actions.create;
  const row = group;
  const label = row.workspaceId === void 0 ? t("group.ungrouped") : row.label;
  const active = containsCurrentDescendant || group.expanded && group.containsCurrent;
  const menuOpener = (0, import_react7.useId)();
  const menuOpen = useContextMenuOpener((opener) => opener === menuOpener);
  const dragPreview = (0, import_client5.useRowDragPreview)(Rows_default.dragPreview, DRAG_PREVIEW_PROPERTIES);
  const workspaceMenuTarget = row.workspaceId !== void 0 && row.cwd !== void 0 ? { workspaceId: row.workspaceId, path: row.cwd } : void 0;
  const ownRow = /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
    "div",
    {
      className: clsx_default(Rows_default.projectRow, menuOpen && Rows_default.menuOpen),
      "data-row-key": `workspace:${group.key}`,
      role: "treeitem",
      "aria-expanded": row.expanded,
      onClick: onToggle,
      ...getTriggerProps(workspaceMenuTarget === void 0 ? void 0 : { kind: "workspace", value: { ...workspaceMenuTarget, displayTitle: label } }, void 0, menuOpener),
      draggable: drag !== void 0,
      onDragStart: drag === void 0 ? void 0 : (e) => {
        e.dataTransfer.effectAllowed = "move";
        e.dataTransfer.setData("text/plain", row.key);
        drag.start();
        dragPreview.start(e);
      },
      onDragEnd: () => {
        if (dragPreview.clear()) drag?.end();
      },
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: clsx_default(Rows_default.slot, Rows_default.folder, active && Rows_default.folderActive), children: row.expanded ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_client5.IconFolderOpenRegular, {}) : /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_client5.IconFolderCloseRegular, {}) }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: clsx_default(Rows_default.slot, Rows_default.chevron), children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_client5.IconTriangleRightFillRegular, { className: clsx_default(Rows_default.arrow, row.expanded && Rows_default.arrowOpen) }) }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: Rows_default.projectText, children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: Rows_default.title, children: label }) }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { className: Rows_default.rowActions, children: [
          workspaceMenuTarget !== void 0 && renderFactorySlot("contextMenu.button", {
            target: { kind: "workspace", value: { ...workspaceMenuTarget, displayTitle: label } },
            label: t("actions.workspace.aria", { name: label }),
            size: "row",
            opener: menuOpener
          }),
          create !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_client5.Tooltip, { label: t("actions.newSession"), shortcutKeys: newShortcut?.keys, side: "bottom", align: "end", delayMs: 500, portal: true, children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
            "button",
            {
              type: "button",
              className: Rows_default.iconButton,
              "aria-keyshortcuts": newShortcut?.aria,
              "aria-label": t("actions.newSession.aria", { name: label }),
              onClick: (e) => {
                e.stopPropagation();
                create();
              },
              children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_client5.IconNewChatOutlineRegular, { size: 14 })
            }
          ) })
        ] })
      ]
    }
  );
  if (row.createdAt === void 0) return ownRow;
  return /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
    import_client5.HoverCard,
    {
      anchor: ownRow,
      content: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
        WorkspaceHoverContent,
        {
          label: row.label,
          cwd: row.cwd === void 0 ? void 0 : abbreviateHomePath(row.cwd, home),
          createdAt: row.createdAt,
          t
        }
      ),
      openDelayMs: 800,
      grouped: true,
      disabled: menuOpen,
      copyText: row.cwd,
      copyLabel: t("copy"),
      copiedLabel: t("hover.copied")
    }
  );
}
function assertNever2(value) {
  throw new Error(`unknown pending interaction: ${String(value)}`);
}
function sessionStatuses(node, t) {
  const subagents = node.runningSubagentCount === 0 ? void 0 : {
    state: "ongoing",
    label: t(
      node.runningSubagentCount === 1 ? "status.subagentsRunning.one" : "status.subagentsRunning.other",
      { n: node.runningSubagentCount }
    )
  };
  let pending;
  switch (node.pendingInteraction) {
    case "approval":
      pending = {
        state: "warning",
        label: t("status.waitingApproval"),
        trailingLabel: t("status.compact.approval")
      };
      break;
    case "plan-review":
      pending = {
        state: "warning",
        label: t("status.planReview"),
        trailingLabel: t("status.compact.planReview")
      };
      break;
    case "question":
      pending = {
        state: "warning",
        label: t("status.waitingAnswer"),
        trailingLabel: t("status.compact.answer")
      };
      break;
    case void 0:
      break;
    /* v8 ignore next -- closed PendingInteractionStatus union */
    default:
      return assertNever2(node.pendingInteraction);
  }
  const completion = node.failed ? { state: "error", label: t("status.failed") } : { state: "done", label: t("status.unread") };
  const unread = node.completed ? [completion] : [];
  if (pending !== void 0) return subagents === void 0 ? [pending, ...unread] : [pending, subagents, ...unread];
  if (node.running) {
    const primary = { state: "ongoing", label: t("status.running") };
    return subagents === void 0 ? [primary, ...unread] : [primary, subagents, ...unread];
  }
  if (subagents !== void 0) return [subagents, ...unread];
  if (node.completed) return [completion];
  return [{ state: "idle", label: t("status.idle") }];
}
function SessionStatusDots({ statuses }) {
  return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(import_jsx_runtime7.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_client5.StateDot, { state: statuses[0].state }),
    statuses.map((status) => /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: Rows_default.visuallyHidden, children: status.label }, status.label))
  ] });
}
function PinnedIndicator({ t }) {
  const label = t("row.pinned");
  return /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: Rows_default.pinIndicator, role: "img", "aria-label": label, title: label, children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_client5.IconPinFillRegular, { size: 14 }) });
}
function SessionHoverContent({ node, cwd, now, renderSlot, t }) {
  const statuses = sessionStatuses(node.archived ? { ...node, completed: false } : node, t).filter((status) => !(node.archived && status.state === "idle"));
  return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: Rows_default.hoverContent, children: [
    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: Rows_default.hoverTitle, children: displayTitle(node, t) }),
    cwd !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: Rows_default.hoverPath, children: cwd }),
    !node.blank && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: Rows_default.hoverTime, children: hoverTimeLabel(node.updatedAt, now, t) }),
    renderSlot("sidebar.session.row.hover", { sessionId: node.id }),
    statuses.map((status) => /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: Rows_default.hoverStatus, children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_client5.StateDot, { state: status.state }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { children: status.label })
    ] }, status.label)),
    node.archived && /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: clsx_default(Rows_default.hoverStatus, Rows_default.hoverArchived), children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_client5.IconArchiveOutlineRegular, { size: 14 }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { children: t("row.archived") })
    ] })
  ] });
}
function SearchResultItem({
  result,
  currentId,
  onOpen,
  onUnarchive,
  useSessionAccess,
  t
}) {
  const selected = result.id === currentId;
  const canUnarchive = useSessionAccess(result.id, "workspace/unarchiveSession");
  const statuses = sessionStatuses(result, t);
  const primaryStatus = statuses[0];
  return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
    "div",
    {
      className: clsx_default(Rows_default.searchResultRow, selected && Rows_default.selected, result.archived && Rows_default.archived),
      role: "treeitem",
      "aria-selected": selected,
      "aria-description": result.archived ? t("toast.archivedNotOpenable") : void 0,
      onClick: () => {
        onOpen(result.id);
      },
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { className: Rows_default.searchResultHeading, children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: Rows_default.slot, children: !result.archived && primaryStatus.state !== "idle" && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(SessionStatusDots, { statuses }) }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: Rows_default.searchResultTitle, children: result.title || t("session.untitled") }),
          result.archived && canUnarchive && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: Rows_default.rowActions, children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_client5.Tooltip, { label: t("actions.unarchive"), side: "bottom", align: "end", delayMs: 500, portal: true, children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
            "button",
            {
              type: "button",
              className: Rows_default.iconButton,
              "aria-label": t("menu.unarchiveSession"),
              onClick: (e) => {
                e.stopPropagation();
                onUnarchive(result.id);
              },
              children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_client5.IconUnarchiveOutlineRegular, { size: 14 })
            }
          ) }) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { className: Rows_default.searchResultMeta, children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: Rows_default.searchResultWorkspace, children: result.workspace || t("group.ungrouped") }),
          result.snippet !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: Rows_default.searchResultSnippet, children: result.snippet })
        ] })
      ]
    }
  );
}
function SessionNodeItem({
  node,
  currentId,
  now,
  onOpen,
  onRenameRequest,
  renderSlot,
  renderFactorySlot,
  useContextMenuOpener,
  useContextMenu,
  onReveal,
  drag,
  home,
  useSessionAccess,
  issueNumber,
  appearance,
  onTogglePin,
  t
}) {
  const { getTriggerProps } = useContextMenu();
  const row = node;
  const title = displayTitle(node, t);
  const selected = node.id === currentId;
  const statuses = sessionStatuses(node, t);
  const primaryStatus = statuses[0];
  const showStatus = primaryStatus.state !== "idle";
  const renamable = useSessionAccess(node.id, "session/rename");
  const reorderable = useSessionAccess(node.id, "workspace/insertSessionBefore");
  const draggable = !row.blank && !row.archived;
  const reorderDraggable = draggable && drag !== void 0 && reorderable;
  const menuOpener = (0, import_react7.useId)();
  const menuOpen = useContextMenuOpener((opener) => opener === menuOpener);
  const dragPreview = (0, import_client5.useRowDragPreview)(Rows_default.dragPreview, DRAG_PREVIEW_PROPERTIES);
  const rowRef = (0, import_react7.useRef)(null);
  const titleRef = (0, import_react7.useRef)(null);
  const renameArmed = (0, import_react7.useRef)(false);
  const disarmRename = (0, import_react7.useRef)(() => {
    renameArmed.current = false;
  }).current;
  const marquee = (0, import_client5.useHoverMarquee)(titleRef, { hold: menuOpen });
  (0, import_react7.useEffect)(() => {
    if (onReveal === void 0) return;
    rowRef.current?.scrollIntoView({ block: "nearest" });
    onReveal(node);
  }, [node, onReveal]);
  const armRename = (0, import_react7.useCallback)((e) => {
    if (e.detail !== 1) return;
    renameArmed.current = true;
    window.addEventListener("blur", disarmRename, { once: true });
  }, [disarmRename]);
  const requestRename = (0, import_react7.useCallback)((e) => {
    e.stopPropagation();
    if (!renameArmed.current) return;
    renameArmed.current = false;
    onRenameRequest(node.id, row.title);
  }, [node.id, onRenameRequest, row.title]);
  const ownRow = /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
    "div",
    {
      ref: rowRef,
      "data-row-key": `session:${node.id}`,
      className: clsx_default(
        Rows_default.sessionRow,
        selected && Rows_default.selected,
        menuOpen && Rows_default.menuOpen,
        row.archived && Rows_default.archived,
        appearance?.color !== void 0 && Rows_default.tinted,
        drag?.marker === "before" && Rows_default.dropBefore,
        drag?.marker === "after" && Rows_default.dropAfter
      ),
      style: appearance?.color === void 0 ? void 0 : { "--dsh-session-tint": appearance.color },
      role: "treeitem",
      "aria-selected": selected,
      "aria-description": row.archived ? t("toast.archivedNotOpenable") : void 0,
      tabIndex: 0,
      onClick: () => {
        onOpen(node.id);
      },
      ...getTriggerProps(row.blank ? void 0 : { kind: "session", value: { sessionId: node.id, displayTitle: row.title } }, { onKeyDown: (event) => {
        if (event.target !== event.currentTarget || event.key !== "Enter" && event.key !== " ") return;
        if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
        event.preventDefault();
        onOpen(node.id);
      } }, menuOpener),
      onPointerEnter: marquee.onPointerEnter,
      onPointerLeave: marquee.onPointerLeave,
      draggable,
      onDragStart: !draggable ? void 0 : (e) => {
        e.dataTransfer.effectAllowed = reorderDraggable ? "copyMove" : "copy";
        e.dataTransfer.setData(SESSION_DRAG_TYPE, node.id);
        if (reorderDraggable) {
          e.dataTransfer.setData("text/plain", node.id);
          drag.start();
        }
        dragPreview.start(e);
      },
      onDragEnd: (e) => {
        if (dragPreview.clear()) drag?.end(e.dataTransfer.dropEffect === "copy");
      },
      onDragOver: drag === void 0 ? void 0 : (e) => {
        if (!drag.active) return;
        e.preventDefault();
        e.dataTransfer.dropEffect = "move";
        drag.hover(rowHalf(e));
      },
      onDrop: drag === void 0 ? void 0 : (e) => {
        if (!drag.active) return;
        e.preventDefault();
        drag.drop(rowHalf(e));
      },
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
          "span",
          {
            className: Rows_default.slot,
            "data-leading": appearance?.icon !== void 0 || showStatus ? "filled" : "slot",
            children: !row.archived && !row.blank && node.running ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: Rows_default.runningSpinner, role: "img", "aria-label": t("status.running") }) : !row.archived && !row.blank && node.pendingInteraction !== void 0 ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(SessionStatusDots, { statuses }) : appearance?.icon !== void 0 ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: Rows_default.appearanceGlyph, children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(AppearanceGlyph2, { icon: appearance.icon }) }) : !row.archived && !row.blank && (showStatus ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(SessionStatusDots, { statuses }) : renderSlot("sidebar.session.row.leading", { sessionId: node.id }))
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
          import_client5.MarqueeText,
          {
            ref: titleRef,
            className: Rows_default.title,
            onMouseDown: armRename,
            onDoubleClick: row.blank || !renamable ? void 0 : requestRename,
            children: [
              issueNumber !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { className: Rows_default.issuePrefix, children: [
                "#",
                issueNumber,
                " "
              ] }),
              title
            ]
          }
        ),
        !row.blank && /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { className: Rows_default.rowResting, children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
            "span",
            {
              className: clsx_default(Rows_default.time, primaryStatus.trailingLabel === void 0 && Rows_default.timestamp),
              "aria-hidden": primaryStatus.trailingLabel === void 0 ? void 0 : true,
              children: primaryStatus.trailingLabel ?? timeLabel(row.updatedAt, now, t)
            }
          ),
          renderSlot("sidebar.session.row.trailing", { sessionId: node.id }),
          row.pinned && !row.archived && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(PinnedIndicator, { t })
        ] }),
        !row.blank && /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { className: Rows_default.rowActions, onClick: (e) => {
          e.stopPropagation();
        }, children: [
          renderFactorySlot("contextMenu.button", {
            target: { kind: "session", value: { sessionId: node.id, displayTitle: row.title } },
            label: t("actions.session.aria", { name: title }),
            size: "row",
            opener: menuOpener
          }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: Rows_default.rowQuickActions, children: onTogglePin !== void 0 && !row.archived && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
            import_client5.Tooltip,
            {
              label: t(row.pinned ? "actions.unpin" : "actions.pin"),
              side: "bottom",
              align: "end",
              delayMs: 500,
              portal: true,
              children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                "button",
                {
                  type: "button",
                  className: clsx_default(Rows_default.iconButton, row.pinned && Rows_default.pinnedAction),
                  "aria-label": t(row.pinned ? "actions.unpin" : "actions.pin"),
                  onClick: () => {
                    onTogglePin(node.id, !row.pinned);
                  },
                  children: row.pinned ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_client5.IconPinFillRegular, { size: 14 }) : /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(import_client5.IconPinOutlineRegular, { size: 14 })
                }
              )
            }
          ) })
        ] })
      ]
    }
  );
  return /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
    import_client5.HoverCard,
    {
      anchor: ownRow,
      content: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
        SessionHoverContent,
        {
          node,
          cwd: row.cwd === void 0 ? void 0 : abbreviateHomePath(row.cwd, home),
          now,
          renderSlot,
          t
        }
      ),
      openDelayMs: 800,
      grouped: true,
      disabled: menuOpen || drag?.active === true,
      copyText: row.blank || row.title === "" ? void 0 : row.title,
      copyLabel: t("copy"),
      copiedLabel: t("hover.copied")
    }
  );
}

// src/client/rows/WorkSwitcher.tsx
var import_react8 = require("react");
var import_client6 = require("@deepseek-ai/dsh-client-ui-primitives/client");

// src/client/order.ts
var ORDER_KEY = "dsh-workspace-switcher:order:v1";
function load2() {
  try {
    const raw = globalThis.localStorage?.getItem(ORDER_KEY);
    const parsed = raw === null || raw === void 0 ? {} : JSON.parse(raw);
    const byAccount = typeof parsed === "object" && parsed !== null && typeof parsed.byAccount === "object" && parsed.byAccount !== null ? parsed.byAccount : {};
    return { byAccount };
  } catch {
    return { byAccount: {} };
  }
}
var state = load2();
var listeners3 = /* @__PURE__ */ new Set();
function getOrderState() {
  return state;
}
function subscribeOrder(listener) {
  listeners3.add(listener);
  return () => {
    listeners3.delete(listener);
  };
}
function setAccountOrder(accountKey, order) {
  state = { byAccount: { ...state.byAccount, [accountKey]: [...order] } };
  try {
    globalThis.localStorage?.setItem(ORDER_KEY, JSON.stringify(state));
  } catch {
  }
  for (const listener of listeners3) listener();
}

// ws-css-module:./WorkSwitcher.module.css
var WorkSwitcher_default = WorkSwitcher;

// src/client/rows/WorkSwitcher.tsx
var import_jsx_runtime8 = require("react/jsx-runtime");
function tileHalf(e) {
  const rect = e.currentTarget.getBoundingClientRect();
  return e.clientX < rect.left + rect.width / 2 ? "before" : "after";
}
function sessionDragOrder(order, rows, drag, over) {
  const source = rows.find((row) => row.id === drag.sessionId);
  const target = rows.find((row) => row.id === over.id);
  if (source === void 0 || target === void 0 || source.blank || source.pinned !== drag.pinned || target.pinned !== drag.pinned || source.id === target.id || !order.includes(source.id)) return void 0;
  const section = rows.filter((row) => row.pinned === drag.pinned);
  const sourceIndex = section.findIndex((row) => row.id === source.id);
  const withoutSource = section.filter((row) => row.id !== source.id);
  const insertAt = withoutSource.findIndex((row) => row.id === target.id) + (over.half === "after" ? 1 : 0);
  if (insertAt === sourceIndex) return void 0;
  const next = order.filter((id) => id !== source.id);
  const targetIndex = next.indexOf(target.id);
  if (targetIndex === -1) return void 0;
  next.splice(targetIndex + (over.half === "after" ? 1 : 0), 0, source.id);
  return pinCurrentBlank(next, rows.find((row) => row.blank)?.id);
}
function WorkSwitcher2({
  list,
  workspaces,
  rowState,
  sessionIssues,
  sessionAppearance,
  currentId,
  now,
  home,
  activeWorkspaceKey,
  onSelectWorkspace,
  onNewSession,
  onOpen,
  setWorkspaceIcon,
  insertWorkspaceBefore,
  onRenameRequest,
  onTogglePin,
  useSessionStatus,
  useSessionAccess,
  useContextMenu,
  useContextMenuOpener,
  renderSlot,
  renderFactorySlot,
  t
}) {
  const statuses = useSessionStatus((state2) => state2);
  const settings = (0, import_react8.useSyncExternalStore)(subscribeSectionSettings, getSectionSettings, getSectionSettings);
  const { getTriggerProps } = useContextMenu();
  const [tilesExpanded, setTilesExpanded] = (0, import_react8.useState)(false);
  const iconTarget = (0, import_react8.useRef)(null);
  const iconInput = (0, import_react8.useRef)(null);
  const [tileDrag, setTileDrag] = (0, import_react8.useState)(null);
  const tileDropCommitted = (0, import_react8.useRef)(false);
  const visible = (0, import_react8.useMemo)(
    () => visibleSessionIds(list, rowState.archivedSessionIds, rowState.archivedFilter),
    [list, rowState.archivedFilter, rowState.archivedSessionIds]
  );
  const visibleSet = (0, import_react8.useMemo)(() => new Set(visible), [visible]);
  const fallbackKey = activeWorkspaceKey !== ALL_WORKSPACES_KEY && !workspaces.some((workspace) => workspace.workspaceId === activeWorkspaceKey) ? ALL_WORKSPACES_KEY : activeWorkspaceKey;
  const activeWorkspace = workspaces.find((workspace) => workspace.workspaceId === fallbackKey);
  const accountKey = activeWorkspace === void 0 ? FLAT_SESSION_ORDER_KEY : String(activeWorkspace.workspaceId);
  const orderState = (0, import_react8.useSyncExternalStore)(subscribeOrder, getOrderState, getOrderState);
  const scopedMembers = (0, import_react8.useMemo)(() => {
    const members = activeWorkspace === void 0 ? visible : activeWorkspace.sessionIds;
    return members.filter((id) => visibleSet.has(id) && list.byId[id] !== void 0);
  }, [activeWorkspace, list.byId, visible, visibleSet]);
  const scopedIds = (0, import_react8.useMemo)(
    () => reconcileManualOrderFilled(scopedMembers, orderState.byAccount[accountKey], list.byId, rowState),
    [scopedMembers, orderState, accountKey, list.byId, rowState]
  );
  const nodes = (0, import_react8.useMemo)(
    () => deriveFlat(list, scopedIds, rowState, statuses),
    [list, rowState, scopedIds, statuses]
  );
  const [rowDrag, setRowDrag] = (0, import_react8.useState)(null);
  const commitRowDrop = (0, import_react8.useCallback)((overId, half) => {
    if (rowDrag === null) return;
    const next = sessionDragOrder(scopedIds, nodes, rowDrag, { id: overId, half });
    if (next !== void 0) setAccountOrder(accountKey, next);
    setRowDrag(null);
  }, [rowDrag, scopedIds, nodes, accountKey]);
  const dragPropsFor = (node) => ({
    start: () => {
      setRowDrag({ sessionId: node.id, pinned: node.pinned, over: null });
    },
    active: rowDrag !== null && rowDrag.sessionId !== node.id,
    marker: rowDrag?.over?.id === node.id ? rowDrag.over.half : null,
    hover: (half) => {
      setRowDrag((current2) => current2 === null ? current2 : { ...current2, over: { id: node.id, half } });
    },
    drop: (half) => {
      commitRowDrop(node.id, half);
    },
    end: () => {
      setRowDrag(null);
    }
  });
  const pinned = nodes.filter((node) => node.pinned);
  const base = nodes.filter((node) => !node.pinned);
  const needsYou = settings.showNeedsYou ? base.filter((node) => node.pendingInteraction !== void 0) : [];
  const needsYouIds = new Set(needsYou.map((node) => node.id));
  const working = settings.showWorking ? base.filter((node) => (node.running || node.runningSubagentCount > 0 || node.completed || node.failed) && !needsYouIds.has(node.id)) : [];
  const workingIds = new Set(working.map((node) => node.id));
  const today = settings.showToday ? base.filter((node) => !needsYouIds.has(node.id) && !workingIds.has(node.id)) : [];
  const sessionRunning = (id) => {
    if ((statuses.get(id)?.running ?? list.byId[id]?.running) === true) return true;
    const catalog = list.projectionsBySession[id]?.values.subagentCatalog;
    return catalog?.some((child) => (statuses.get(child.id)?.running ?? list.byId[child.id]?.running) === true) ?? false;
  };
  const runningSessionIds = new Set(visible.filter(sessionRunning));
  const tiles = workspaces.map((workspace) => {
    const members = workspace.sessionIds.filter((id) => visibleSet.has(id));
    return {
      key: workspace.workspaceId,
      workspaceId: workspace.workspaceId,
      title: workspace.title,
      path: workspace.path,
      icon: workspace.icon,
      color: workspace.color,
      count: members.length,
      running: members.some((id) => runningSessionIds.has(id)),
      pending: members.some((id) => statuses.get(id)?.pendingInteraction !== void 0),
      unreadDone: members.some((id) => {
        const status = statuses.get(id);
        return status?.completionUnread === true && status.completionFailed !== true;
      }),
      unreadFailed: members.some((id) => statuses.get(id)?.completionFailed === true)
    };
  });
  const tileLimit = Math.max(1, (settings.tileRows ?? 2) * 2 - 1);
  const shownTiles = tilesExpanded ? tiles : tiles.slice(0, tileLimit);
  const hiddenTiles = tiles.length - shownTiles.length;
  const tileMarker = tileDrag?.over ?? null;
  const startTileDrag = (0, import_react8.useCallback)((workspaceId, event) => {
    event.dataTransfer.effectAllowed = "move";
    event.dataTransfer.setData("application/x-dsh-workspace", workspaceId);
    setTileDrag({ workspaceId, over: null });
    tileDropCommitted.current = false;
  }, []);
  const moveTileDrag = (0, import_react8.useCallback)((workspaceId, half) => {
    setTileDrag((drag) => drag === null || drag.workspaceId === workspaceId ? drag : { ...drag, over: { id: workspaceId, half } });
  }, []);
  const commitTileDrag = (0, import_react8.useCallback)((event) => {
    event.preventDefault();
    if (tileDropCommitted.current) return;
    tileDropCommitted.current = true;
    const drag = tileDrag;
    setTileDrag(null);
    if (drag === null || drag.over === null) return;
    const over = drag.over;
    const siblings = tiles;
    const rowIndex = siblings.findIndex((tile) => tile.workspaceId === over.id);
    if (rowIndex === -1) return;
    const anchor = over.half === "before" ? over.id : siblings[rowIndex + 1]?.workspaceId;
    if (anchor === drag.workspaceId) return;
    void insertWorkspaceBefore(drag.workspaceId, anchor).catch((reason) => {
      console.warn("workspace reorder rejected:", reason);
    });
  }, [insertWorkspaceBefore, tileDrag, tiles]);
  const cancelTileDrag = (0, import_react8.useCallback)(() => {
    setTileDrag(null);
  }, []);
  const renderRow = (node) => /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
    SessionNodeItem,
    {
      node,
      currentId,
      now,
      onOpen,
      onRenameRequest,
      onTogglePin,
      drag: dragPropsFor(node),
      renderSlot,
      renderFactorySlot,
      useContextMenu,
      useContextMenuOpener,
      home,
      issueNumber: sessionIssues[node.id],
      appearance: sessionAppearance[node.id],
      useSessionAccess,
      t
    },
    node.id
  );
  return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: WorkSwitcher_default.root, children: [
    /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: WorkSwitcher_default.tiles, children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(
        "button",
        {
          type: "button",
          className: clsx_default(WorkSwitcher_default.tile, fallbackKey === ALL_WORKSPACES_KEY && WorkSwitcher_default.selected),
          onClick: () => {
            onSelectWorkspace(ALL_WORKSPACES_KEY);
          },
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: WorkSwitcher_default.tileIcon, children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_client6.IconFolderCloseRegular, {}) }),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("span", { className: WorkSwitcher_default.tileText, children: [
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: WorkSwitcher_default.tileName, children: t("switcher.all") }),
              /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("span", { className: WorkSwitcher_default.tileMeta, children: [
                /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: WorkSwitcher_default.tileCount, children: visible.length }),
                " ",
                t("section.sessions")
              ] })
            ] })
          ]
        }
      ),
      shownTiles.map((tile) => /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(
        "div",
        {
          role: "button",
          tabIndex: 0,
          className: clsx_default(WorkSwitcher_default.tile, fallbackKey === tile.key && WorkSwitcher_default.selected, tile.color !== void 0 && WorkSwitcher_default.tinted),
          style: tile.color === void 0 ? void 0 : { "--dsh-workspace-tint": tile.color },
          ...getTriggerProps({
            kind: "workspace",
            value: { workspaceId: tile.workspaceId, path: tile.path, displayTitle: tile.title }
          }),
          draggable: true,
          onDragStart: (event) => {
            startTileDrag(tile.workspaceId, event);
          },
          onDragOver: (event) => {
            if (tileDrag === null) return;
            event.preventDefault();
            moveTileDrag(tile.workspaceId, tileHalf(event));
          },
          onDrop: (event) => {
            commitTileDrag(event);
          },
          onDragEnd: (event) => {
            if (event.dataTransfer.dropEffect === "none") cancelTileDrag();
          },
          onClick: () => {
            onSelectWorkspace(tile.key);
          },
          onKeyDown: (event) => {
            if (event.key !== "Enter" && event.key !== " ") return;
            event.preventDefault();
            onSelectWorkspace(tile.key);
          },
          title: tile.title,
          children: [
            tileMarker?.id === tile.workspaceId && tileMarker.half === "before" && /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: WorkSwitcher_default.insertMark, "data-side": "before" }),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
              "button",
              {
                type: "button",
                className: WorkSwitcher_default.tileIcon,
                "aria-label": t("workspace.changeIcon"),
                onClick: (event) => {
                  event.stopPropagation();
                  setWorkspaceAppearanceRequest({ workspaceId: String(tile.workspaceId), title: tile.title, color: tile.color, icon: tile.icon });
                },
                children: tile.icon === void 0 ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_client6.IconFolderCloseRegular, {}) : /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("img", { className: WorkSwitcher_default.tileImage, src: tile.icon, alt: "" })
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("span", { className: WorkSwitcher_default.tileText, children: [
              /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: WorkSwitcher_default.tileName, children: tile.title }),
              /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("span", { className: WorkSwitcher_default.tileMeta, children: [
                tile.running && /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: WorkSwitcher_default.tileSpinner, role: "img", "aria-label": t("status.running") }),
                tile.pending && /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
                  "span",
                  {
                    className: clsx_default(WorkSwitcher_default.statusDot, WorkSwitcher_default.dotPending),
                    role: "img",
                    "aria-label": t("section.needsYou"),
                    title: t("section.needsYou")
                  }
                ),
                tile.unreadDone && /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
                  "span",
                  {
                    className: clsx_default(WorkSwitcher_default.statusDot, WorkSwitcher_default.dotDone),
                    role: "img",
                    "aria-label": t("status.unread"),
                    title: t("status.unread")
                  }
                ),
                tile.unreadFailed && /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
                  "span",
                  {
                    className: clsx_default(WorkSwitcher_default.statusDot, WorkSwitcher_default.dotFailed),
                    role: "img",
                    "aria-label": t("status.failed"),
                    title: t("status.failed")
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: WorkSwitcher_default.tileCount, children: tile.count }),
                " ",
                t("section.sessions")
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
              "button",
              {
                type: "button",
                className: WorkSwitcher_default.tileAdd,
                "aria-label": t("actions.newSession"),
                title: t("actions.newSession"),
                onClick: (event) => {
                  event.stopPropagation();
                  onNewSession?.(tile.workspaceId);
                },
                onKeyDown: (event) => {
                  event.stopPropagation();
                },
                children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_client6.IconPlusOutlineRegular, { size: 14 })
              }
            )
          ]
        },
        tile.key
      ))
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
      "input",
      {
        ref: iconInput,
        type: "file",
        accept: "image/*",
        hidden: true,
        onChange: (event) => {
          const file = event.target.files?.[0];
          const workspaceId = iconTarget.current ?? event.target.dataset.workspaceId ?? null;
          event.target.value = "";
          if (file === void 0 || workspaceId === null) return;
          encodeWorkspaceIcon(file).then((icon) => {
            return setWorkspaceIcon(workspaceId, icon);
          }).catch((reason) => {
            console.warn("workspace icon rejected:", reason);
          });
        }
      }
    ),
    (hiddenTiles > 0 || tilesExpanded && tiles.length > tileLimit) && /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
      "button",
      {
        type: "button",
        className: WorkSwitcher_default.more,
        onClick: () => {
          setTilesExpanded((value) => !value);
        },
        children: tilesExpanded ? t("sessions.collapse") : t("switcher.more", { n: hiddenTiles })
      }
    ),
    nodes.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: WorkSwitcher_default.empty, children: t("empty.none") }) : /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: WorkSwitcher_default.sections, children: [
      pinned.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("section", { className: WorkSwitcher_default.section, children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("h3", { className: WorkSwitcher_default.sectionLabel, children: t("row.pinned") }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: WorkSwitcher_default.rows, children: pinned.map(renderRow) })
      ] }),
      needsYou.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("section", { className: WorkSwitcher_default.section, children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("h3", { className: WorkSwitcher_default.sectionLabel, children: t("section.needsYou") }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: WorkSwitcher_default.rows, children: needsYou.map(renderRow) })
      ] }),
      working.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("section", { className: WorkSwitcher_default.section, children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("h3", { className: WorkSwitcher_default.sectionLabel, children: t("status.running") }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: WorkSwitcher_default.rows, children: working.map(renderRow) })
      ] }),
      today.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("section", { className: WorkSwitcher_default.section, children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("h3", { className: WorkSwitcher_default.sectionLabel, children: t("section.sessions") }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: WorkSwitcher_default.rows, children: today.map(renderRow) })
      ] })
    ] })
  ] });
}

// src/client/WorkspacePicker.tsx
var import_react9 = require("react");
var import_client7 = require("@deepseek-ai/dsh-client-ui-primitives/client");

// src/client/path-suffix.ts
function distinguishingPathSuffixes(workspaces) {
  const rows = workspaces.map((workspace) => ({ ...workspace, parts: workspace.path.split(/([\\/])/) }));
  const suffix = (parts, count) => parts.slice(-(2 * count - 1)).join("");
  const suffixes = /* @__PURE__ */ new Map();
  for (const row of rows) {
    const peers = rows.filter((other) => other !== row && other.title === row.title);
    if (peers.length === 0) continue;
    let count = 1;
    while (2 * count - 1 < row.parts.length && (suffix(row.parts, count) === "" || peers.some((peer) => suffix(peer.parts, count) === suffix(row.parts, count)))) count++;
    suffixes.set(row.id, suffix(row.parts, count));
  }
  return suffixes;
}

// ws-css-module:./WorkspacePicker.module.css
var WorkspacePicker_default = WorkspacePicker;

// src/client/WorkspacePicker.tsx
var import_jsx_runtime9 = require("react/jsx-runtime");
var ADD_WORKSPACE = "::add-workspace";
var VISIBLE_WORKSPACE_ROWS = 6;
function WorkspacePickFlow({
  t,
  open,
  anchorRef,
  useWorkspaces,
  createWorkspace,
  useDirectoryFlow,
  renderDirectoryFlow,
  onPick,
  onClose,
  addOnly = false,
  onBusyChange,
  side = "bottom",
  selectedId
}) {
  const absentAnchor = (0, import_react9.useRef)(null);
  const workspaceSnapshot = useWorkspaces((state2) => state2);
  const workspaces = workspaceSnapshot.items;
  const showSearch = !addOnly && workspaces.length > 1;
  const [query, setQuery] = (0, import_react9.useState)("");
  if ((!open || !showSearch) && query !== "") setQuery("");
  const [errorOpen, setErrorOpen] = (0, import_react9.useState)(false);
  const [modalError, setModalError] = (0, import_react9.useState)(null);
  const [flowOpen, setFlowOpen] = (0, import_react9.useState)(false);
  const [pickingFolder, setPickingFolder] = (0, import_react9.useState)(false);
  const flowBusy = flowOpen || pickingFolder;
  (0, import_react9.useEffect)(() => {
    onBusyChange?.(flowBusy);
  }, [flowBusy, onBusyChange]);
  const flowAvailable = useDirectoryFlow((occupied) => occupied);
  (0, import_react9.useEffect)(() => {
    if (flowOpen && !flowAvailable) setFlowOpen(false);
  }, [flowOpen, flowAvailable]);
  const addEntries = flowAvailable ? [{ id: ADD_WORKSPACE, label: t("menu.addWorkspace"), icon: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_client7.IconPlusOutlineRegular, { size: 16 }), disabled: flowBusy }] : [];
  const pinAdd = !addOnly && workspaces.length > 0;
  const defaultWorkspaceName = t("workspace.defaultName");
  const listed = (0, import_react9.useMemo)(() => {
    if (!pinAdd) return [];
    const rows = workspaces.map((workspace) => ({
      id: workspace.workspaceId,
      title: workspaceDisplayTitle(workspace.title, defaultWorkspaceName),
      path: workspace.path
    }));
    const suffixes = distinguishingPathSuffixes(rows);
    return rows.map((row) => ({ ...row, suffix: suffixes.get(row.id) }));
  }, [pinAdd, workspaces, defaultWorkspaceName]);
  const searchIndex = (0, import_react9.useMemo)(() => open && showSearch ? new TextSearchIndex(listed, ({ title, path }) => ({ fuzzy: [title], substring: [path] })) : void 0, [open, showSearch, listed]);
  const matching = searchIndex?.search(query) ?? listed;
  const items = pinAdd ? matching.map(({ id, title, path, suffix }) => ({
    id,
    // The title gives way first, so the suffix that tells the rows apart
    // stays visible; the native tooltip carries the full path.
    label: suffix === void 0 ? title : /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("span", { className: WorkspacePicker_default.disambiguated, title: path, children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: WorkspacePicker_default.title, children: title }),
      " ",
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: WorkspacePicker_default.pathSuffix, children: suffix })
    ] }),
    icon: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_client7.IconFolderCloseRegular, { size: 16 }),
    disabled: flowBusy
  })) : addEntries;
  const menuIsEmpty = !pinAdd && addEntries.length === 0;
  const closeModal = (0, import_react9.useCallback)(() => {
    setErrorOpen(false);
    setModalError(null);
  }, []);
  const adoptDirectory = (path) => createWorkspace({ path }).then((workspace) => {
    setFlowOpen(false);
    onPick(workspace.workspaceId);
  }).catch((reason) => {
    setModalError(reason instanceof Error ? reason.message : String(reason));
    setFlowOpen(false);
    setErrorOpen(true);
  });
  const openDirectoryFlow = (0, import_react9.useCallback)(() => {
    onClose();
    setErrorOpen(false);
    setModalError(null);
    setFlowOpen(true);
  }, [onClose]);
  const listSettled = addOnly || workspaceSnapshot.phase === "ready";
  const addIsTheOnlyEntry = !pinAdd && listSettled && addEntries.length === 1;
  (0, import_react9.useEffect)(() => {
    if (open && addIsTheOnlyEntry && !flowBusy) openDirectoryFlow();
  }, [open, addIsTheOnlyEntry, flowBusy, openDirectoryFlow]);
  const flowOwner = {
    open: flowOpen,
    busy: pickingFolder,
    onPicked: (path) => {
      setPickingFolder(true);
      void adoptDirectory(path).finally(() => {
        setPickingFolder(false);
      });
    },
    onCancel: () => {
      setFlowOpen(false);
    },
    onError: (message) => {
      setFlowOpen(false);
      setModalError(message);
      setErrorOpen(true);
    }
  };
  const handleSelect = (0, import_react9.useCallback)((id) => {
    if (id === ADD_WORKSPACE) {
      openDirectoryFlow();
      return;
    }
    onPick(id);
  }, [onPick, openDirectoryFlow]);
  return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
      import_client7.Menu,
      {
        open: open && !addIsTheOnlyEntry && !menuIsEmpty,
        anchor: null,
        items,
        ...pinAdd ? { footer: addEntries } : {},
        search: showSearch ? {
          label: t("picker.search"),
          value: query,
          onChange: setQuery,
          emptyMessage: t("picker.noResults"),
          skipAutoFocusOnTouch: true
        } : void 0,
        maxVisibleRows: pinAdd ? VISIBLE_WORKSPACE_ROWS : void 0,
        selectedId,
        onSelect: handleSelect,
        onClose,
        side,
        portal: true,
        anchorRef: anchorRef ?? absentAnchor
      }
    ),
    open && !addIsTheOnlyEntry && !menuIsEmpty && workspaceSnapshot.phase === "pending" && /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: WorkspacePicker_default.menuStatus, role: "status", children: t("picker.loading") }),
    renderDirectoryFlow(flowOwner),
    /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
      import_client7.Modal,
      {
        open: errorOpen,
        onClose: closeModal,
        closeLabel: t("close"),
        title: t("folderError.title"),
        footer: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_client7.Button, { variant: "outline", className: WorkspacePicker_default.modalAction, onClick: closeModal, children: t("cancel") }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_client7.Button, { variant: "primary", className: WorkspacePicker_default.modalAction, disabled: !flowAvailable, onClick: openDirectoryFlow, children: t("folderError.retry") })
        ] }),
        children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: WorkspacePicker_default.modalError, role: "alert", children: modalError })
      }
    )
  ] });
}
function surfaceFlow({ t, open, anchorRef, useWorkspaces, createWorkspace, useDirectoryFlow, selectedId, onPick, onClose }, renderDirectoryFlow) {
  return /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
    WorkspacePickFlow,
    {
      t,
      open,
      anchorRef,
      useWorkspaces,
      createWorkspace,
      useDirectoryFlow,
      renderDirectoryFlow,
      selectedId,
      onPick,
      onClose
    }
  );
}
function WorkspacePicker2(props) {
  const { renderSlot } = props;
  return surfaceFlow(props, (owner) => renderSlot("conversation.hero.workspace.directoryFlow", owner));
}
function WorkspacePickerFactory(props) {
  const { renderSlot } = props;
  return surfaceFlow(props, (owner) => renderSlot("workspace.picker.directoryFlow", owner));
}

// src/client/rows/WorkspaceBrowser.tsx
var import_jsx_runtime10 = require("react/jsx-runtime");
var UNAVAILABLE_ISSUES = async () => ({
  status: "unavailable",
  repo: null,
  reason: "subprocess-unavailable"
});
var NOOP_OPEN_ISSUES = () => {
};
var NOOP_SET_ICON = async () => {
};
var EXPAND_SLIDE_MS = 300;
var SEARCH_DEBOUNCE_MS = 250;
var SEARCH_QUERY_MAX_CODE_UNITS = 500;
var SESSION_WATERMARK_BASE = 5;
var SESSION_WATERMARK_AUTO_MAX = 50;
function watermarkRows(sessions, watermark) {
  let count = 0;
  const rows = sessions.filter((session) => {
    if (session.blank) return true;
    count += 1;
    return count <= watermark;
  });
  return { rows, hiddenCount: sessions.length - rows.length };
}
function requiredWatermark(sessions, current2, revealSessionId) {
  let index = 0;
  let required = 0;
  for (const session of sessions) {
    if (session.blank) continue;
    index += 1;
    const attention = index <= SESSION_WATERMARK_AUTO_MAX && (session.running || session.runningSubagentCount > 0 || session.pendingInteraction !== void 0 || session.completed || session.id === current2);
    if (attention || session.id === revealSessionId) required = index;
  }
  return required;
}
function raiseWatermarks(marks, required) {
  let raised = marks;
  for (const [key, watermark] of required) {
    if (watermark > (raised[key] ?? SESSION_WATERMARK_BASE)) raised = { ...raised, [key]: watermark };
  }
  return raised;
}
function sanitizeSearchQuery(value) {
  const withoutNul = value.replaceAll("\0", "");
  if (withoutNul.length <= SEARCH_QUERY_MAX_CODE_UNITS) return withoutNul;
  let end = SEARCH_QUERY_MAX_CODE_UNITS;
  const last = withoutNul.charCodeAt(end - 1);
  const next = withoutNul.charCodeAt(end);
  if (last >= 55296 && last <= 56319 && next >= 56320 && next <= 57343) end--;
  return withoutNul.slice(0, end);
}
function useNativeDragAcceptance(active) {
  (0, import_react10.useEffect)(() => {
    if (!active) return;
    const acceptDrag = (event) => {
      event.preventDefault();
      if (event.dataTransfer !== null) event.dataTransfer.dropEffect = "move";
    };
    const acceptDrop = (event) => {
      event.preventDefault();
    };
    document.addEventListener("dragover", acceptDrag);
    document.addEventListener("drop", acceptDrop);
    return () => {
      document.removeEventListener("dragover", acceptDrag);
      document.removeEventListener("drop", acceptDrop);
    };
  }, [active]);
}
function ViewOptionsMenu({ groupBy, orderBy, archivedFilter, onGroupPick, onOrderPick, onArchivedFilterPick, t }) {
  const [open, setOpen] = (0, import_react10.useState)(false);
  const closeOptions = (0, import_react10.useCallback)(() => {
    setOpen(false);
  }, []);
  const selectOption = (0, import_react10.useCallback)((id) => {
    if (id === "switcher" || id === "workspace" || id === "workspace-tree" || id === "flat") onGroupPick(id);
    else if (id === "manual" || id === "updated") onOrderPick(id);
    else if (id === "hide-archived") onArchivedFilterPick("default");
    else if (id === "show-archived") onArchivedFilterPick("show");
    else if (id === "only-archived") onArchivedFilterPick("only");
    setOpen(false);
  }, [onArchivedFilterPick, onGroupPick, onOrderPick]);
  return /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
    import_client8.Menu,
    {
      open,
      onClose: closeOptions,
      items: [
        { type: "label", id: "group-by", text: t("groupBy.label") },
        { id: "switcher", label: t("groupBy.switcher"), icon: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_client8.IconFolderOpenRegular, {}) },
        { id: "workspace", label: t("groupBy.workspace"), icon: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_client8.IconFolderCloseRegular, {}) },
        { id: "workspace-tree", label: t("groupBy.workspaceTree"), icon: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_client8.IconWorkspaceTreeOutlineRegular, {}) },
        { id: "flat", label: t("groupBy.flat"), icon: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_client8.IconFlatListOutlineRegular, {}) },
        { type: "separator", id: "order-by-separator" },
        { type: "label", id: "order-by", text: t("orderBy.label") },
        { id: "manual", label: t("orderBy.manual"), icon: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_client8.IconChevronsUpDownOutlineRegular, {}) },
        { id: "updated", label: t("orderBy.updated"), icon: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_client8.IconClockOutlineRegular, {}) },
        { type: "separator", id: "archived-filter-separator" },
        { type: "label", id: "filter-by", text: t("filterBy.label") },
        { id: "hide-archived", label: t("viewOptions.hideArchived"), icon: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_client8.IconArchiveOffOutlineRegular, {}) },
        { id: "show-archived", label: t("viewOptions.showArchived"), icon: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_client8.IconQueueOutlineRegular, {}) },
        { id: "only-archived", label: t("viewOptions.onlyArchived"), icon: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_client8.IconArchiveCheckOutlineRegular, {}) }
      ],
      selectedIds: [
        groupBy,
        orderBy,
        { default: "hide-archived", show: "show-archived", only: "only-archived" }[archivedFilter]
      ],
      onSelect: selectOption,
      align: "end",
      dense: true,
      listClassName: WorkspaceBrowser_default.viewOptionsMenu,
      portal: true,
      anchor: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_client8.Tooltip, { label: t("viewOptions.label"), side: "bottom", delayMs: 500, portal: true, children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
        "button",
        {
          type: "button",
          className: clsx_default(WorkspaceBrowser_default.iconButton, WorkspaceBrowser_default.wide),
          "aria-label": t("viewOptions.label"),
          onClick: () => {
            setOpen((v) => !v);
          },
          children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_client8.IconSlidersTwoOutlineRegular, {})
        }
      ) })
    }
  );
}
function sessionDragOrder2(order, rows, drag, over) {
  const source = rows.find((row) => row.id === drag.sessionId);
  const target = rows.find((row) => row.id === over.id);
  if (source === void 0 || target === void 0 || source.blank || source.pinned !== drag.pinned || target.pinned !== drag.pinned || source.id === target.id || !order.includes(source.id)) return;
  const section = rows.filter((row) => row.pinned === drag.pinned);
  const sourceIndex = section.findIndex((row) => row.id === source.id);
  const withoutSource = section.filter((row) => row.id !== source.id);
  const insertAt = withoutSource.findIndex((row) => row.id === target.id) + (over.half === "after" ? 1 : 0);
  if (insertAt === sourceIndex) return;
  const next = order.filter((id) => id !== source.id);
  const targetIndex = next.indexOf(target.id);
  if (targetIndex === -1) return;
  next.splice(targetIndex + (over.half === "after" ? 1 : 0), 0, source.id);
  return pinCurrentBlank(next, rows.find((row) => row.blank)?.id);
}
function workspaceGroupHalf(e) {
  const rect = e.currentTarget.getBoundingClientRect();
  return e.clientY < rect.top + rect.height / 2 ? "before" : "after";
}
function EmptySessions({ rowState, onLeaveArchivedOnly, t }) {
  const archivedOnly = rowState.archivedFilter === "only";
  return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: WorkspaceBrowser_default.emptyState, "data-row-key": "empty", children: [
    archivedOnly ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_client8.IconArchiveOutlineRegular, { size: 24 }) : /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_client8.IconQueueOutlineRegular, { size: 24 }),
    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { children: archivedOnly ? t("empty.noneArchived") : t("empty.none") }),
    archivedOnly && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("button", { type: "button", className: WorkspaceBrowser_default.emptyAction, onClick: onLeaveArchivedOnly, children: t("empty.viewOthers") })
  ] });
}
function withinGroupOf(parents, key, root) {
  for (let owner = key; owner !== void 0; owner = parents.get(owner)) {
    if (owner === root) return true;
  }
  return false;
}
function GroupProjectRow({ group, parents, dropWatermarks, setGroupExpanded, startSession, ...rest }) {
  const toggle = (0, import_react10.useCallback)(() => {
    if (group.expanded) dropWatermarks((key) => withinGroupOf(parents, key, group.key));
    setGroupExpanded(group.key, !group.expanded);
  }, [dropWatermarks, group.expanded, group.key, parents, setGroupExpanded]);
  const create = (0, import_react10.useCallback)((workspaceId) => {
    setGroupExpanded(group.key, true);
    startSession(workspaceId);
  }, [group.key, setGroupExpanded, startSession]);
  return /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(ProjectRowItem, { ...rest, group, onToggle: toggle, onCreate: create });
}
function SessionTree({
  list,
  useSessionStatus,
  startSession,
  open,
  workspaces,
  ungroupedSessionIds,
  rowState,
  sessionAppearance,
  onLeaveArchivedOnly,
  workspaceReady,
  animationResetKey,
  usePanelInfo,
  useSessionAccess,
  useWorkspaceAccess,
  onSessionRenameRequest,
  renderSlot,
  renderFactorySlot,
  useContextMenuOpener,
  useContextMenu,
  insertWorkspaceBefore,
  nestWorkspaces,
  groupExpansion,
  setGroupExpanded,
  setSessionOrder,
  home,
  t,
  revealSessionId,
  onSessionRevealed,
  shortcuts
}) {
  const panelActive = usePanelInfo((info) => info.activePanelId !== null);
  const statuses = useSessionStatus((s) => s);
  const current2 = panelActive ? void 0 : currentRowSessionId(list);
  const revealGroup = revealSessionId === void 0 || !workspaceReady ? void 0 : owningGroupKey(workspaces, revealSessionId);
  const revealSession = (0, import_react10.useCallback)((node) => {
    onSessionRevealed(node.id);
  }, [onSessionRevealed]);
  const [storedWatermarks, setStoredWatermarks] = (0, import_react10.useState)({});
  const [watermarkMotionKey, setWatermarkMotionKey] = (0, import_react10.useState)(0);
  const [drag, setDrag] = (0, import_react10.useState)(null);
  const sessionDropCommitted = (0, import_react10.useRef)(false);
  const [workspaceDrag, setWorkspaceDrag] = (0, import_react10.useState)(null);
  const workspaceDropCommitted = (0, import_react10.useRef)(false);
  const nativeDragActive = drag !== null || workspaceDrag !== null;
  useNativeDragAcceptance(nativeDragActive);
  const currentGroup = current2 === void 0 || !workspaceReady ? void 0 : owningGroupKey(workspaces, current2);
  (0, import_react10.useEffect)(() => {
    if (current2 === void 0 || currentGroup === void 0 || Object.hasOwn(groupExpansion, currentGroup)) return;
    setGroupExpanded(currentGroup, true);
  }, [current2, currentGroup, setGroupExpanded, groupExpansion]);
  const parents = (0, import_react10.useMemo)(() => {
    if (!nestWorkspaces) return /* @__PURE__ */ new Map();
    const keysByPath = new Map(workspaces.map((workspace) => [workspace.path, workspace.workspaceId]));
    const paths = [...keysByPath.keys()];
    return new Map(workspaces.map((workspace) => {
      const path = owningParentFolder(workspace.path, paths);
      return [workspace.workspaceId, path === void 0 ? void 0 : keysByPath.get(path)];
    }));
  }, [nestWorkspaces, workspaces]);
  const currentAncestors = (0, import_react10.useMemo)(() => {
    const keys = /* @__PURE__ */ new Set();
    for (let key = currentGroup === void 0 ? void 0 : parents.get(currentGroup); key !== void 0; key = parents.get(key)) {
      keys.add(key);
    }
    return keys;
  }, [currentGroup, parents]);
  const expandedGroups = (0, import_react10.useMemo)(() => {
    const ancestorKeys = new Set(parents.values());
    return [...workspaces.map((workspace) => workspace.workspaceId), UNGROUPED_KEY].filter((key) => groupExpansion[key] ?? ancestorKeys.has(key));
  }, [groupExpansion, parents, workspaces]);
  const groups = (0, import_react10.useMemo)(
    () => deriveGroups(list, workspaces, rowState, statuses, {
      expandedGroups,
      ungroupedOrder: ungroupedSessionIds
    }),
    [list, workspaces, rowState, statuses, expandedGroups, ungroupedSessionIds]
  );
  (0, import_react10.useEffect)(() => {
    for (let key = revealGroup; key !== void 0; key = parents.get(key)) {
      if (groupExpansion[key] === false || key === revealGroup && groupExpansion[key] !== true) {
        setGroupExpanded(key, true);
      }
    }
  }, [groupExpansion, parents, revealGroup, setGroupExpanded]);
  const baselines = new Map(groups.map((group) => [group.key, Math.max(SESSION_WATERMARK_BASE, requiredWatermark(
    group.sessions,
    current2,
    group.key === revealGroup ? revealSessionId : void 0
  ))]));
  const foldedKeys = new Set(groups.filter((group) => !group.expanded).map((group) => group.key));
  const underFoldedAncestor = (key) => {
    for (let owner = parents.get(key); owner !== void 0; owner = parents.get(owner)) {
      if (foldedKeys.has(owner)) return true;
    }
    return false;
  };
  const requiredWatermarks = new Map([...baselines].filter(([key]) => !underFoldedAncestor(key)));
  const sessionWatermarks = raiseWatermarks(storedWatermarks, requiredWatermarks);
  if (sessionWatermarks !== storedWatermarks) setStoredWatermarks((marks) => raiseWatermarks(marks, requiredWatermarks));
  const dropWatermarks = (0, import_react10.useCallback)((drop) => {
    if (!Object.keys(storedWatermarks).some(drop)) return;
    setStoredWatermarks((marks) => Object.fromEntries(Object.entries(marks).filter(([key]) => !drop(key))));
    setWatermarkMotionKey((key) => key + 1);
  }, [storedWatermarks]);
  const now = Date.now();
  const commitSessionDrag = (activeDrag, over) => {
    if (sessionDropCommitted.current) return;
    sessionDropCommitted.current = true;
    setDrag(null);
    const group = groups.find((candidate) => candidate.key === activeDrag.accountKey);
    if (group === void 0) return;
    if (over.id === activeDrag.sessionId) return;
    const accountSessionIds = activeDrag.accountKey === UNGROUPED_KEY ? ungroupedSessionIds : workspaces.find((workspace) => workspace.workspaceId === activeDrag.accountKey)?.sessionIds;
    if (accountSessionIds === void 0) return;
    const renderedSessions = watermarkRows(group.sessions, sessionWatermarks[group.key] ?? SESSION_WATERMARK_BASE).rows;
    const nextOrder = sessionDragOrder2(accountSessionIds, renderedSessions, activeDrag, over);
    if (nextOrder !== void 0) setSessionOrder(activeDrag.accountKey, nextOrder);
  };
  const commitWorkspaceDrag = (activeDrag, over) => {
    if (workspaceDropCommitted.current) return;
    workspaceDropCommitted.current = true;
    setWorkspaceDrag(null);
    const owner = parents.get(activeDrag.workspaceId);
    const siblings = workspaces.filter((workspace) => parents.get(workspace.workspaceId) === owner);
    const rowIndex = siblings.findIndex((workspace) => workspace.workspaceId === over.id);
    if (rowIndex === -1) return;
    const anchor = over.half === "before" ? over.id : siblings[rowIndex + 1]?.workspaceId;
    if (anchor === activeDrag.workspaceId) return;
    const sourceIndex = siblings.findIndex((workspace) => workspace.workspaceId === activeDrag.workspaceId);
    const anchorIndex = anchor === void 0 ? siblings.length : siblings.findIndex((workspace) => workspace.workspaceId === anchor);
    if (sourceIndex !== -1 && (anchorIndex === sourceIndex || anchorIndex === sourceIndex + 1)) return;
    insertWorkspaceBefore(activeDrag.workspaceId, anchor).catch((reason) => {
      console.warn("workspace reorder rejected:", reason);
    });
  };
  const childrenByParent = (0, import_react10.useMemo)(() => {
    const rendered = new Set(groups.map((group) => group.key));
    const children = /* @__PURE__ */ new Map();
    for (const group of groups) {
      let parent = parents.get(group.key);
      while (parent !== void 0 && !rendered.has(parent)) parent = parents.get(parent);
      const siblings = children.get(parent);
      if (siblings === void 0) children.set(parent, [group]);
      else siblings.push(group);
    }
    return children;
  }, [groups, parents]);
  const rootGroups = childrenByParent.get(void 0) ?? [];
  const workspaceDropAtListStart = rootGroups[0]?.workspaceId !== void 0 && workspaceDrag?.over?.id === rootGroups[0].workspaceId && workspaceDrag.over.half === "before";
  const rowKeys = groups.length === 0 ? ["empty"] : [];
  const renderGroup = (group, depth) => {
    const workspaceId = group.workspaceId;
    const children = childrenByParent.get(group.key) ?? [];
    const compatibleDrag = workspaceDrag !== null && parents.get(workspaceDrag.workspaceId) === parents.get(group.key);
    const watermark = sessionWatermarks[group.key] ?? SESSION_WATERMARK_BASE;
    const collapsed = watermarkRows(group.sessions, baselines.get(group.key) ?? SESSION_WATERMARK_BASE);
    const visible = watermarkRows(group.sessions, watermark);
    const sessionsExpanded = visible.hiddenCount === 0;
    rowKeys.push(`workspace:${group.key}`);
    const childRows = group.expanded ? children.map((child) => renderGroup(child, depth + 1)) : [];
    const sessions = visible.rows;
    for (const node of sessions) rowKeys.push(`session:${node.id}`);
    if (collapsed.hiddenCount > 0) rowKeys.push(`overflow:${group.key}`);
    const workspaceMarker = workspaceId !== void 0 && workspaceDrag?.over?.id === workspaceId ? workspaceDrag.over.half : null;
    const workspaceDragProps = workspaceId === void 0 ? void 0 : {
      start: () => {
        workspaceDropCommitted.current = false;
        setWorkspaceDrag({ workspaceId, over: null });
      },
      end: () => {
        if (workspaceDrag?.over !== null && workspaceDrag?.over !== void 0) {
          commitWorkspaceDrag(workspaceDrag, workspaceDrag.over);
        } else {
          setWorkspaceDrag(null);
        }
        workspaceDropCommitted.current = false;
      }
    };
    const hoverWorkspace = workspaceId === void 0 || !compatibleDrag ? void 0 : (half) => {
      setWorkspaceDrag((active) => active === null ? active : { ...active, over: { id: workspaceId, half } });
    };
    const dropWorkspace = workspaceId === void 0 || !compatibleDrag ? void 0 : (half) => {
      commitWorkspaceDrag(workspaceDrag, { id: workspaceId, half });
    };
    return (
      // Group section: header, descendant Workspaces, and own Session rows. The
      // inter-group breathing room is the section's own margin
      // (WorkspaceBrowser.module.css).
      /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(
        "div",
        {
          style: { "--dsh-workspace-indent": `${depth * 12}px` },
          className: clsx_default(
            WorkspaceBrowser_default.groupSection,
            workspaceMarker === "before" && WorkspaceBrowser_default.workspaceDropBefore,
            workspaceMarker === "after" && WorkspaceBrowser_default.workspaceDropAfter
          ),
          onDragOver: workspaceDrag === null ? void 0 : (e) => {
            e.preventDefault();
            if (hoverWorkspace === void 0 && parents.get(group.key) !== void 0) return;
            e.stopPropagation();
            if (hoverWorkspace === void 0) {
              e.dataTransfer.dropEffect = "none";
              if (workspaceDrag.over !== null) setWorkspaceDrag({ ...workspaceDrag, over: null });
            } else {
              e.dataTransfer.dropEffect = "move";
              hoverWorkspace(workspaceGroupHalf(e));
            }
          },
          onDrop: workspaceDrag === null ? void 0 : (e) => {
            e.preventDefault();
            if (dropWorkspace === void 0 && parents.get(group.key) !== void 0) return;
            e.stopPropagation();
            if (dropWorkspace === void 0) {
              workspaceDropCommitted.current = true;
              setWorkspaceDrag(null);
            } else {
              dropWorkspace(workspaceGroupHalf(e));
            }
          },
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
              GroupProjectRow,
              {
                newShortcut: shortcuts.find((row) => row.id === "session.new"),
                group,
                renderFactorySlot,
                useContextMenu,
                useContextMenuOpener,
                useWorkspaceAccess,
                containsCurrentDescendant: currentAncestors.has(group.key),
                home,
                t,
                parents,
                dropWatermarks,
                setGroupExpanded,
                startSession,
                drag: workspaceDragProps
              }
            ),
            childRows.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { role: "group", children: childRows }),
            sessions.map((node) => {
              const sameGroupDrag = drag !== null && drag.accountKey === group.key;
              const compatibleTarget = sameGroupDrag && drag.pinned === node.pinned;
              const normalizeHalf = (half) => node.blank ? "after" : half;
              const dragProps = {
                start: () => {
                  sessionDropCommitted.current = false;
                  setDrag({ accountKey: group.key, sessionId: node.id, pinned: node.pinned, over: null });
                },
                active: compatibleTarget,
                marker: sameGroupDrag && drag.over?.id === node.id ? drag.over.half : null,
                hover: (half) => {
                  setDrag((d) => d === null ? d : {
                    ...d,
                    over: { id: node.id, half: normalizeHalf(half) }
                  });
                },
                drop: (half) => {
                  if (drag === null) return;
                  commitSessionDrag(drag, { id: node.id, half: normalizeHalf(half) });
                },
                end: (claimed) => {
                  if (!claimed && drag?.over !== null && drag?.over !== void 0) commitSessionDrag(drag, drag.over);
                  else setDrag(null);
                  sessionDropCommitted.current = false;
                }
              };
              return /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
                SessionNodeItem,
                {
                  node,
                  currentId: current2,
                  now,
                  onOpen: open,
                  onRenameRequest: onSessionRenameRequest,
                  appearance: sessionAppearance[node.id],
                  renderSlot,
                  renderFactorySlot,
                  useContextMenu,
                  useContextMenuOpener,
                  onReveal: node.id === revealSessionId && group.key === revealGroup ? revealSession : void 0,
                  drag: dragProps,
                  home,
                  useSessionAccess,
                  t
                },
                node.id
              );
            }),
            collapsed.hiddenCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
              "button",
              {
                type: "button",
                className: WorkspaceBrowser_default.sessionOverflowButton,
                "data-row-key": `overflow:${group.key}`,
                "aria-expanded": sessionsExpanded,
                onClick: () => {
                  if (sessionsExpanded) {
                    dropWatermarks((key) => key === group.key);
                    return;
                  }
                  setStoredWatermarks((marks) => ({
                    ...marks,
                    [group.key]: visible.hiddenCount <= SESSION_WATERMARK_BASE ? Infinity : watermark + SESSION_WATERMARK_BASE
                  }));
                  setWatermarkMotionKey((key) => key + 1);
                },
                children: sessionsExpanded ? t("sessions.collapse") : t("sessions.expand", { n: visible.hiddenCount })
              }
            )
          ]
        },
        group.key
      )
    );
  };
  const groupRows = rootGroups.map((group) => renderGroup(group, 0));
  return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_client8.HoverCardGroup, { className: clsx_default(WorkspaceBrowser_default.treeBody, WorkspaceBrowser_default.wide), children: [
    workspaceDropAtListStart && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: WorkspaceBrowser_default.listTopDropIndicator, "aria-hidden": "true" }),
    /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(
      import_client8.AnimatedRows,
      {
        className: clsx_default(WorkspaceBrowser_default.list, workspaceDropAtListStart && WorkspaceBrowser_default.listTopDropActive),
        role: "tree",
        label: t("section.sessions"),
        rowKeys,
        ready: list.phase === "ready" && workspaceReady && !nativeDragActive,
        resetKey: JSON.stringify([animationResetKey, watermarkMotionKey]),
        children: [
          groups.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(EmptySessions, { rowState, onLeaveArchivedOnly, t }),
          groupRows
        ]
      }
    )
  ] });
}
function FlatList({
  list,
  sessionIds,
  rowState,
  sessionAppearance,
  onLeaveArchivedOnly,
  useSessionStatus,
  useSessionAccess,
  open,
  onSessionRenameRequest,
  usePanelInfo,
  setSessionOrder,
  workspaceReady,
  animationResetKey,
  revealSessionId,
  onSessionRevealed,
  renderSlot,
  renderFactorySlot,
  useContextMenuOpener,
  useContextMenu,
  home,
  t
}) {
  const revealSession = (0, import_react10.useCallback)((node) => {
    onSessionRevealed(node.id);
  }, [onSessionRevealed]);
  const panelActive = usePanelInfo((info) => info.activePanelId !== null);
  const statuses = useSessionStatus((s) => s);
  const rows = (0, import_react10.useMemo)(
    () => deriveFlat(list, sessionIds, rowState, statuses),
    [list, sessionIds, rowState, statuses]
  );
  const [drag, setDrag] = (0, import_react10.useState)(null);
  const dropCommitted = (0, import_react10.useRef)(false);
  useNativeDragAcceptance(drag !== null);
  const currentId = panelActive ? void 0 : currentRowSessionId(list);
  const commitDrag = (activeDrag, over) => {
    if (dropCommitted.current) return;
    dropCommitted.current = true;
    setDrag(null);
    const nextOrder = sessionDragOrder2(sessionIds, rows, activeDrag, over);
    if (nextOrder !== void 0) setSessionOrder(FLAT_SESSION_ORDER_KEY, nextOrder);
  };
  const now = Date.now();
  return /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_client8.HoverCardGroup, { className: clsx_default(WorkspaceBrowser_default.treeBody, WorkspaceBrowser_default.wide), children: /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(
    import_client8.AnimatedRows,
    {
      className: clsx_default(WorkspaceBrowser_default.list, WorkspaceBrowser_default.flatList),
      role: "tree",
      label: t("section.sessions"),
      rowKeys: rows.length === 0 ? ["empty"] : rows.map((row) => `session:${row.id}`),
      ready: list.phase === "ready" && workspaceReady && drag === null,
      resetKey: animationResetKey,
      children: [
        rows.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(EmptySessions, { rowState, onLeaveArchivedOnly, t }),
        rows.map((node) => {
          const active = drag !== null && drag.pinned === node.pinned;
          const normalizeHalf = (half) => node.blank ? "after" : half;
          return /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
            SessionNodeItem,
            {
              node,
              currentId,
              now,
              onOpen: open,
              onRenameRequest: onSessionRenameRequest,
              appearance: sessionAppearance[node.id],
              renderSlot,
              renderFactorySlot,
              useContextMenu,
              useContextMenuOpener,
              onReveal: node.id === revealSessionId ? revealSession : void 0,
              useSessionAccess,
              drag: {
                start: () => {
                  dropCommitted.current = false;
                  setDrag({ accountKey: FLAT_SESSION_ORDER_KEY, sessionId: node.id, pinned: node.pinned, over: null });
                },
                active,
                marker: active && drag.over?.id === node.id ? drag.over.half : null,
                hover: (half) => {
                  setDrag((current2) => current2 === null ? current2 : {
                    ...current2,
                    over: { id: node.id, half: normalizeHalf(half) }
                  });
                },
                drop: (half) => {
                  if (drag !== null) commitDrag(drag, { id: node.id, half: normalizeHalf(half) });
                },
                end: (claimed) => {
                  if (!claimed && drag?.over !== null && drag?.over !== void 0) commitDrag(drag, drag.over);
                  else setDrag(null);
                  dropCommitted.current = false;
                }
              },
              home,
              t
            },
            node.id
          );
        })
      ]
    }
  ) });
}
function SearchResults({
  useSessions,
  useSessionStatus,
  open,
  onUnarchive,
  workspaces,
  archivedSessionIds,
  archivedFilter,
  query,
  remote,
  resultLimit,
  usePanelInfo,
  useSessionAccess,
  t
}) {
  const panelActive = usePanelInfo((info) => info.activePanelId !== null);
  const list = useSessions((s) => s);
  const statuses = useSessionStatus((s) => s);
  const currentRemote = remote.query === query ? remote : { query, status: "loading", items: [], hasMore: false };
  const [built, setBuilt] = (0, import_react10.useState)(() => ({
    list,
    workspaces,
    archivedSessionIds,
    archivedFilter,
    index: sessionSearchIndex(list, workspaces, archivedSessionIds, archivedFilter)
  }));
  let index = built.index;
  if (built.list !== list || built.workspaces !== workspaces || built.archivedSessionIds !== archivedSessionIds || built.archivedFilter !== archivedFilter) {
    index = sessionSearchIndex(list, workspaces, archivedSessionIds, archivedFilter, built.index);
    setBuilt({ list, workspaces, archivedSessionIds, archivedFilter, index });
  }
  const results = (0, import_react10.useMemo)(
    () => deriveSearchResults(
      list,
      workspaces,
      query,
      archivedSessionIds,
      archivedFilter,
      statuses,
      currentRemote,
      resultLimit,
      index
    ),
    [list, workspaces, query, archivedSessionIds, archivedFilter, statuses, currentRemote, resultLimit, index]
  );
  const pending = currentRemote.status === "loading";
  const currentId = panelActive ? void 0 : currentRowSessionId(list);
  return /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: clsx_default(WorkspaceBrowser_default.treeBody, WorkspaceBrowser_default.wide), children: /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: WorkspaceBrowser_default.list, children: [
    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: WorkspaceBrowser_default.searchTree, role: "tree", "aria-label": t("search.results.aria"), children: results.items.map((result) => /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
      SearchResultItem,
      {
        result,
        currentId,
        onOpen: open,
        onUnarchive,
        useSessionAccess,
        t
      },
      result.id
    )) }),
    pending && /* Two skeleton rows on an empty list, one when local matches already
       show and only the content hits are outstanding. */
    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { role: "status", "aria-label": t("search.pending"), children: (results.items.length === 0 ? [0, 1] : [0]).map((i) => /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: WorkspaceBrowser_default.skeletonRow, "aria-hidden": "true", children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: WorkspaceBrowser_default.skeletonDot }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("span", { className: WorkspaceBrowser_default.skeletonBars, children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: WorkspaceBrowser_default.skeletonBar }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: clsx_default(WorkspaceBrowser_default.skeletonBar, WorkspaceBrowser_default.skeletonBarWide) })
      ] })
    ] }, i)) }),
    !pending && results.items.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: WorkspaceBrowser_default.empty, children: t("search.noMatches") }),
    results.hasMore && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: WorkspaceBrowser_default.searchStatus, children: t("search.hasMore", { n: resultLimit }) })
  ] }) });
}
function WorkspaceBrowser2({
  wide,
  usePanelInfo,
  expandSidebar,
  useSectionScroller,
  useSessions,
  useSessionStatus,
  useSessionAccess,
  useWorkspaceAccess,
  useWorkspaces,
  useStore,
  actions,
  startSession,
  togglePin,
  open,
  requestSessionRename,
  notifyArchivedNotOpenable,
  renameWorkspace,
  useWorkspaceActionRequest,
  settleWorkspaceAction,
  useSessionAppearanceRequest,
  settleSessionAppearance,
  setSessionAppearance,
  deleteWorkspace,
  insertWorkspaceBefore,
  unarchiveSession,
  createWorkspace,
  searchSessions,
  searchResultLimit,
  useDirectoryFlow,
  useHostInfo,
  useShortcuts,
  useWorkspaceShortcuts,
  requestSearch,
  requestAddWorkspace,
  closeAddWorkspace,
  setDirectoryBusy,
  renderSlot,
  renderFactorySlot,
  useContextMenuOpener,
  useContextMenu,
  listIssues,
  openIssuesPanel,
  setWorkspaceIcon,
  t
}) {
  const home = useHostInfo((info) => info.home);
  const shortcuts = useShortcuts((rows) => rows);
  const searchShortcut = shortcuts.find((row) => row.id === "session.search");
  const addShortcut = shortcuts.find((row) => row.id === "workspace.add");
  const shortcutState = useWorkspaceShortcuts((state2) => state2);
  const list = useSessions((state2) => state2);
  const storedWorkspaces = useWorkspaces((state2) => state2.items);
  const defaultWorkspaceName = t("workspace.defaultName");
  const workspaces = (0, import_react10.useMemo)(
    () => storedWorkspaces.map((workspace) => ({
      ...workspace,
      title: workspaceDisplayTitle(workspace.title, defaultWorkspaceName)
    })),
    [storedWorkspaces, defaultWorkspaceName]
  );
  const workspacePhase = useWorkspaces((state2) => state2.phase);
  const workspaceStreamState = useWorkspaces((state2) => state2.state);
  const archivedSessionIds = useWorkspaces((state2) => state2.archivedSessionIds);
  const pinnedSessionIds = useWorkspaces((state2) => state2.pinnedSessionIds);
  const sessionIssues = useWorkspaces((state2) => state2.sessionIssues ?? {});
  const sessionAppearance = useWorkspaces((state2) => state2.sessionAppearance ?? {});
  const directoryFlowAvailable = useDirectoryFlow((occupied) => occupied);
  const groupBy = useStore((s) => s.groupBy);
  const activeWorkspaceKey = useStore((s) => s.activeWorkspaceKey ?? ALL_WORKSPACES_KEY);
  const orderBy = useStore((s) => s.orderBy);
  const archivedFilter = useStore((s) => s.archivedFilter ?? "default");
  const groupExpansion = useStore((s) => s.groupExpansion);
  const sessionOrderByAccount = useStore((s) => s.sessionOrderByAccount);
  const guardedOpen = (0, import_react10.useCallback)((sessionId) => {
    if (archivedSessionIds.includes(sessionId)) {
      notifyArchivedNotOpenable();
      return;
    }
    open(sessionId);
  }, [archivedSessionIds, notifyArchivedNotOpenable, open]);
  const leaveArchivedOnly = (0, import_react10.useCallback)(() => {
    actions.setArchivedFilter("default");
  }, [actions]);
  const workspaceReady = workspacePhase === "ready" && workspaceStreamState !== "loading";
  const now = Date.now();
  const currentRowId = currentRowSessionId(list);
  const currentBlank = currentRowId !== void 0 && list.byId[currentRowId]?.blank === true ? currentRowId : void 0;
  const ungroupedMemberIds = (0, import_react10.useMemo)(() => {
    const accounted = new Set(workspaces.flatMap((workspace) => workspace.sessionIds));
    return list.ids.filter((id) => list.byId[id] !== void 0 && !accounted.has(id));
  }, [list, workspaces]);
  const orderState = (0, import_react10.useMemo)(
    () => ({ pinnedSessionIds, archivedSessionIds }),
    [archivedSessionIds, pinnedSessionIds]
  );
  const rowState = (0, import_react10.useMemo)(
    () => ({ ...orderState, archivedFilter }),
    [orderState, archivedFilter]
  );
  const flatMemberIds = (0, import_react10.useMemo)(() => sessionMemberIds(list), [list]);
  const orderedWorkspaces = (0, import_react10.useMemo)(() => workspaces.map((workspace) => {
    const memberIds = workspace.sessionIds;
    const baseOrder = orderBy === "updated" ? orderByRecency(memberIds, list.byId) : reconcileManualOrder(memberIds, sessionOrderByAccount[workspace.workspaceId], list.byId, orderState);
    return {
      ...workspace,
      sessionIds: pinCurrentBlank(
        baseOrder,
        currentBlank !== void 0 && memberIds.includes(currentBlank) ? currentBlank : void 0
      )
    };
  }), [currentBlank, list.byId, orderBy, orderState, sessionOrderByAccount, workspaces]);
  const orderedUngroupedSessionIds = (0, import_react10.useMemo)(() => {
    const baseOrder = orderBy === "updated" ? orderByRecency(ungroupedMemberIds, list.byId) : reconcileManualOrder(ungroupedMemberIds, sessionOrderByAccount[UNGROUPED_KEY], list.byId, orderState);
    return pinCurrentBlank(
      baseOrder,
      currentBlank !== void 0 && ungroupedMemberIds.includes(currentBlank) ? currentBlank : void 0
    );
  }, [currentBlank, list.byId, orderBy, orderState, sessionOrderByAccount, ungroupedMemberIds]);
  const orderedFlatSessionIds = (0, import_react10.useMemo)(() => {
    const baseOrder = orderBy === "updated" ? orderByRecency(flatMemberIds, list.byId) : reconcileManualOrder(flatMemberIds, sessionOrderByAccount[FLAT_SESSION_ORDER_KEY], list.byId, orderState);
    return pinCurrentBlank(
      baseOrder,
      currentBlank !== void 0 && flatMemberIds.includes(currentBlank) ? currentBlank : void 0
    );
  }, [currentBlank, flatMemberIds, list.byId, orderBy, orderState, sessionOrderByAccount]);
  const activeSessionOrders = (0, import_react10.useMemo)(() => Object.fromEntries([
    ...orderedWorkspaces.map((workspace) => [workspace.workspaceId, workspace.sessionIds]),
    [UNGROUPED_KEY, orderedUngroupedSessionIds],
    [FLAT_SESSION_ORDER_KEY, orderedFlatSessionIds]
  ]), [orderedFlatSessionIds, orderedUngroupedSessionIds, orderedWorkspaces]);
  (0, import_react10.useEffect)(() => {
    if (workspacePhase !== "ready") return;
    actions.retainAccountKeys([
      UNGROUPED_KEY,
      FLAT_SESSION_ORDER_KEY,
      ...workspaces.map((workspace) => workspace.workspaceId)
    ]);
  }, [actions.retainAccountKeys, workspacePhase, workspaces]);
  (0, import_react10.useEffect)(() => {
    if (list.phase !== "ready" || workspaceReady || orderBy !== "manual" || currentBlank === void 0) return;
    const changed = {};
    for (const [key, ids] of Object.entries(activeSessionOrders)) {
      if (key !== FLAT_SESSION_ORDER_KEY && workspacePhase !== "ready") continue;
      const saved = sessionOrderByAccount[key] ?? [];
      if (ids[0] !== currentBlank || saved[0] === currentBlank) continue;
      changed[key] = [currentBlank, ...saved.filter((id) => id !== currentBlank)];
    }
    if (Object.keys(changed).length > 0) actions.syncSessionOrders(changed);
  }, [
    actions.syncSessionOrders,
    activeSessionOrders,
    currentBlank,
    list.phase,
    orderBy,
    sessionOrderByAccount,
    workspacePhase,
    workspaceReady
  ]);
  (0, import_react10.useEffect)(() => {
    if (list.phase !== "ready" || !workspaceReady || orderBy !== "manual" || currentBlank === void 0) return;
    const moved = Object.entries(activeSessionOrders).some(([key, ids]) => ids[0] === currentBlank && sessionOrderByAccount[key]?.[0] !== currentBlank);
    if (moved) actions.syncSessionOrders(activeSessionOrders);
  }, [
    actions.syncSessionOrders,
    activeSessionOrders,
    currentBlank,
    list.phase,
    orderBy,
    sessionOrderByAccount,
    workspaceReady
  ]);
  const saveSessionOrder = (0, import_react10.useCallback)((accountKey, order) => {
    actions.setSessionOrder(accountKey, order, activeSessionOrders);
  }, [actions, activeSessionOrders]);
  const [query, setQuery] = (0, import_react10.useState)("");
  const [searchExpanded, setSearchExpanded] = (0, import_react10.useState)(false);
  const [searchSpacingMotionEnabled, setSearchSpacingMotionEnabled] = (0, import_react10.useState)(false);
  const [searchOnExpand, setSearchOnExpand] = (0, import_react10.useState)(false);
  const [lastSearchRequest, setLastSearchRequest] = (0, import_react10.useState)(0);
  if (lastSearchRequest !== shortcutState.searchRequest) {
    setLastSearchRequest(shortcutState.searchRequest);
    if (shortcutState.searchRequest !== 0) {
      setSearchExpanded(true);
      setSearchSpacingMotionEnabled(wide);
      if (!wide) setSearchOnExpand(true);
    }
  }
  if (!wide && searchSpacingMotionEnabled) setSearchSpacingMotionEnabled(false);
  const changeSearchExpanded = (0, import_react10.useCallback)((expanded) => {
    setSearchSpacingMotionEnabled(wide);
    setSearchExpanded(expanded);
  }, [wide]);
  const [revealSessionId, setRevealSessionId] = (0, import_react10.useState)(void 0);
  const normalizedQuery = sanitizeSearchQuery(query).trim();
  const [remoteSearch, setRemoteSearch] = (0, import_react10.useState)({
    query: "",
    status: "idle",
    items: [],
    hasMore: false
  });
  const searchRoot = (0, import_react10.useRef)(null);
  const searchInput = (0, import_react10.useRef)(null);
  const { bindScrollerRef } = useSectionScroller();
  const focusSearch = (0, import_react10.useCallback)(() => {
    searchInput.current?.focus({ preventScroll: true });
  }, []);
  const wsPickerOpen = shortcutState.addRequested;
  const wsPlusRef = (0, import_react10.useRef)(null);
  const workspaceActionRequest = useWorkspaceActionRequest((value) => value);
  const sessionAppearanceRequest = useSessionAppearanceRequest((value) => value);
  const openSearchResult = (0, import_react10.useCallback)((sessionId) => {
    if (archivedSessionIds.includes(sessionId)) {
      notifyArchivedNotOpenable();
      return;
    }
    setRevealSessionId(sessionId);
    setQuery("");
    changeSearchExpanded(false);
    open(sessionId);
  }, [archivedSessionIds, changeSearchExpanded, notifyArchivedNotOpenable, open]);
  const acknowledgeSessionReveal = (0, import_react10.useCallback)((sessionId) => {
    setRevealSessionId((current2) => current2 === sessionId ? void 0 : current2);
  }, []);
  (0, import_react10.useEffect)(() => {
    if (normalizedQuery !== "") setRevealSessionId(void 0);
  }, [normalizedQuery]);
  (0, import_react10.useEffect)(() => {
    if (wide && searchOnExpand) {
      const timer = window.setTimeout(() => {
        focusSearch();
        setSearchOnExpand(false);
      }, EXPAND_SLIDE_MS);
      return () => {
        window.clearTimeout(timer);
      };
    }
  }, [wide, searchOnExpand, focusSearch]);
  (0, import_react10.useEffect)(() => {
    if (shortcutState.searchRequest === 0) return;
    closeAddWorkspace();
    if (!wide || searchInput.current?.closest("[inert]")) {
      setSearchOnExpand(true);
      expandSidebar();
    } else focusSearch();
  }, [shortcutState.searchRequest, focusSearch]);
  (0, import_react10.useEffect)(() => {
    if (!wide || !searchExpanded || searchOnExpand) return;
    focusSearch();
  }, [wide, searchExpanded, searchOnExpand, focusSearch]);
  (0, import_react10.useEffect)(() => {
    if (!wide || !searchExpanded || searchOnExpand) return;
    const onClick = (event) => {
      if (searchRoot.current?.contains(event.target) === true) return;
      searchInput.current?.blur();
      if (normalizedQuery !== "") return;
      changeSearchExpanded(false);
    };
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("click", onClick);
    };
  }, [normalizedQuery, wide, searchExpanded, searchOnExpand]);
  (0, import_react10.useEffect)(() => {
    if (normalizedQuery === "") {
      setRemoteSearch({ query: "", status: "idle", items: [], hasMore: false });
      return;
    }
    const controller = new AbortController();
    setRemoteSearch({
      query: normalizedQuery,
      status: "loading",
      items: [],
      hasMore: false
    });
    const timer = window.setTimeout(() => {
      searchSessions(normalizedQuery, controller.signal).then((result) => {
        if (controller.signal.aborted) return;
        setRemoteSearch({
          query: normalizedQuery,
          status: "ready",
          items: result.items,
          hasMore: result.hasMore
        });
      }).catch(() => {
        if (controller.signal.aborted) return;
        setRemoteSearch({
          query: normalizedQuery,
          status: "error",
          items: [],
          hasMore: false
        });
      });
    }, SEARCH_DEBOUNCE_MS);
    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [normalizedQuery, searchSessions]);
  const onSessionUnarchive = (0, import_react10.useCallback)((sessionId) => {
    unarchiveSession(sessionId).catch((reason) => {
      console.warn("session unarchive rejected:", reason);
    });
  }, [unarchiveSession]);
  const pickOrder = (0, import_react10.useCallback)((mode) => {
    actions.setOrderBy(mode, activeSessionOrders);
  }, [actions, activeSessionOrders]);
  const renderDirectoryFlow = (0, import_react10.useCallback)(
    (owner) => renderSlot("sidebar.workspaces.directoryFlow", owner),
    [renderSlot]
  );
  const pickWorkspace = (0, import_react10.useCallback)((workspaceId) => {
    closeAddWorkspace();
    startSession(workspaceId, { clearPreviousDraft: false });
  }, [closeAddWorkspace, startSession]);
  const closePicker = (0, import_react10.useCallback)(() => {
    closeAddWorkspace();
  }, [closeAddWorkspace]);
  return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: clsx_default(WorkspaceBrowser_default.root, !wide && WorkspaceBrowser_default.rail), children: [
    /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: clsx_default(WorkspaceBrowser_default.sectionHeader, wide && searchSpacingMotionEnabled && WorkspaceBrowser_default.searchSpacingMotion), "data-sidebar-workspace-header": "", children: [
      wide && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: clsx_default(WorkspaceBrowser_default.sectionLabel, WorkspaceBrowser_default.wide, searchExpanded && WorkspaceBrowser_default.sectionLabelHidden), children: groupBy === "flat" ? t("section.sessions") : t("section.workspaces") }),
      wide && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: clsx_default(WorkspaceBrowser_default.searchSlot, searchExpanded && WorkspaceBrowser_default.searchSlotExpanded), children: /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(
        "div",
        {
          ref: searchRoot,
          className: clsx_default(WorkspaceBrowser_default.search, searchExpanded && WorkspaceBrowser_default.searchExpanded),
          onClick: () => {
            closeAddWorkspace();
            changeSearchExpanded(true);
            focusSearch();
          },
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_client8.Tooltip, { label: t("search"), shortcutKeys: searchShortcut?.keys, side: "bottom", delayMs: 500, disabled: searchExpanded, portal: true, children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
              "button",
              {
                type: "button",
                className: WorkspaceBrowser_default.searchButton,
                "aria-label": t("search.sessions.aria"),
                "aria-keyshortcuts": searchShortcut?.aria,
                "aria-expanded": searchExpanded,
                onClick: () => {
                  requestSearch();
                },
                children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_client8.IconSearchOutlineRegular, { size: searchExpanded ? 11 : 14 })
              }
            ) }),
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
              "input",
              {
                ref: searchInput,
                className: WorkspaceBrowser_default.searchInput,
                type: "text",
                placeholder: t("search.placeholder"),
                maxLength: SEARCH_QUERY_MAX_CODE_UNITS,
                value: query,
                tabIndex: searchExpanded ? 0 : -1,
                onChange: (e) => {
                  setQuery(sanitizeSearchQuery(e.target.value));
                },
                onKeyDown: (e) => {
                  if (e.key !== "Escape") return;
                  setQuery("");
                  changeSearchExpanded(false);
                }
              }
            ),
            searchExpanded && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
              "button",
              {
                type: "button",
                className: WorkspaceBrowser_default.clearButton,
                "aria-label": t("search.clear"),
                onClick: (e) => {
                  e.stopPropagation();
                  setQuery("");
                  changeSearchExpanded(false);
                },
                children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_client8.IconCloseFillRegular, {})
              }
            )
          ]
        }
      ) }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: clsx_default(WorkspaceBrowser_default.headerActions, wide && searchExpanded && WorkspaceBrowser_default.headerActionsHidden), children: [
        wide && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
          ViewOptionsMenu,
          {
            groupBy,
            orderBy,
            archivedFilter,
            onGroupPick: actions.setGroupBy,
            onOrderPick: pickOrder,
            onArchivedFilterPick: actions.setArchivedFilter,
            t
          }
        ),
        directoryFlowAvailable && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_client8.Tooltip, { label: t("workspace.add"), shortcutKeys: addShortcut?.keys, side: "bottom", delayMs: 500, portal: true, children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
          "button",
          {
            ref: wsPlusRef,
            type: "button",
            className: WorkspaceBrowser_default.iconButton,
            "aria-label": t("workspace.add"),
            "aria-keyshortcuts": addShortcut?.aria,
            onClick: () => {
              requestAddWorkspace();
            },
            children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_client8.IconProjectAddOutlineRegular, { size: wide ? 16 : 18 })
          }
        ) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
        WorkspacePickFlow,
        {
          t,
          open: wsPickerOpen,
          anchorRef: wsPlusRef,
          useWorkspaces,
          createWorkspace,
          useDirectoryFlow,
          renderDirectoryFlow,
          addOnly: true,
          onBusyChange: setDirectoryBusy,
          side: "right",
          onPick: pickWorkspace,
          onClose: closePicker
        }
      )
    ] }),
    !wide && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: WorkspaceBrowser_default.search, children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_client8.Tooltip, { label: t("search"), shortcutKeys: searchShortcut?.keys, portal: true, children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
      "button",
      {
        type: "button",
        className: WorkspaceBrowser_default.searchButton,
        "aria-label": t("search.sessions.aria"),
        "aria-keyshortcuts": searchShortcut?.aria,
        onClick: () => {
          requestSearch();
        },
        children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_client8.IconSearchOutlineRegular, { size: 18 })
      }
    ) }) }),
    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { ref: wide ? bindScrollerRef : void 0, className: WorkspaceBrowser_default.listArea, "data-sidebar-list-area": "", children: wide && (normalizedQuery !== "" ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
      SearchResults,
      {
        usePanelInfo,
        useSessionAccess,
        useSessions,
        useSessionStatus,
        open: openSearchResult,
        onUnarchive: onSessionUnarchive,
        workspaces,
        archivedSessionIds,
        archivedFilter,
        query: normalizedQuery,
        remote: remoteSearch,
        resultLimit: searchResultLimit,
        t
      }
    ) : groupBy === "switcher" ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
      WorkSwitcher2,
      {
        list,
        workspaces: orderedWorkspaces,
        rowState,
        sessionIssues,
        sessionAppearance,
        currentId: currentRowId,
        now,
        home,
        activeWorkspaceKey,
        onSelectWorkspace: actions.setActiveWorkspaceKey,
        onOpen: guardedOpen,
        listIssues: listIssues ?? UNAVAILABLE_ISSUES,
        openIssuesPanel: openIssuesPanel ?? NOOP_OPEN_ISSUES,
        setWorkspaceIcon: setWorkspaceIcon ?? NOOP_SET_ICON,
        insertWorkspaceBefore,
        onRenameRequest: requestSessionRename,
        onNewSession: (id) => startSession(id),
        onTogglePin: togglePin ?? (() => {
        }),
        useSessionStatus,
        useSessionAccess,
        useContextMenu,
        useContextMenuOpener,
        renderSlot,
        renderFactorySlot,
        t
      }
    ) : groupBy === "flat" ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
      FlatList,
      {
        useSessionAccess,
        usePanelInfo,
        list,
        sessionIds: orderedFlatSessionIds,
        rowState,
        sessionAppearance,
        onLeaveArchivedOnly: leaveArchivedOnly,
        workspaceReady,
        animationResetKey: `${groupBy}/${orderBy}/${archivedFilter}`,
        useSessionStatus,
        open: guardedOpen,
        onSessionRenameRequest: requestSessionRename,
        renderSlot,
        renderFactorySlot,
        useContextMenu,
        useContextMenuOpener,
        setSessionOrder: saveSessionOrder,
        revealSessionId,
        onSessionRevealed: acknowledgeSessionReveal,
        home,
        t
      }
    ) : /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
      SessionTree,
      {
        useSessionAccess,
        useWorkspaceAccess,
        usePanelInfo,
        list,
        shortcuts,
        useSessionStatus,
        onSessionRenameRequest: requestSessionRename,
        renderSlot,
        renderFactorySlot,
        useContextMenu,
        useContextMenuOpener,
        workspaces: orderedWorkspaces,
        ungroupedSessionIds: orderedUngroupedSessionIds,
        workspaceReady,
        nestWorkspaces: groupBy === "workspace-tree",
        animationResetKey: `${groupBy}/${orderBy}/${archivedFilter}`,
        groupExpansion,
        setGroupExpanded: actions.setGroupExpanded,
        setSessionOrder: saveSessionOrder,
        rowState,
        sessionAppearance,
        onLeaveArchivedOnly: leaveArchivedOnly,
        startSession,
        open: guardedOpen,
        insertWorkspaceBefore,
        revealSessionId,
        onSessionRevealed: acknowledgeSessionReveal,
        home,
        t
      }
    )) }),
    sessionAppearanceRequest !== null && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
      SessionAppearanceEditor2,
      {
        request: sessionAppearanceRequest,
        settle: settleSessionAppearance,
        save: setSessionAppearance,
        t
      },
      sessionAppearanceRequest.sessionId
    ),
    workspaceActionRequest !== null && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
      WorkspaceDialogs,
      {
        request: workspaceActionRequest,
        workspaces,
        renameWorkspace,
        deleteWorkspace,
        settleWorkspaceAction,
        t
      },
      `${workspaceActionRequest.action}/${workspaceActionRequest.workspaceId}`
    )
  ] });
}

// src/client/session-actions/ArchiveSession.tsx
var import_react11 = require("react");
var import_client9 = require("@deepseek-ai/dsh-client-ui-primitives/client");

// ws-css-module:../rows/Rows.module.css
var Rows_default2 = Rows;

// ws-css-module:../rows/WorkspaceBrowser.module.css
var WorkspaceBrowser_default2 = WorkspaceBrowser;

// src/client/session-actions/ArchiveSession.tsx
var import_jsx_runtime11 = require("react/jsx-runtime");
function ArchiveSessionRowButton({
  sessionId,
  useArchived,
  useSessionAccess,
  archiveSession,
  unarchiveSession,
  t
}) {
  const archived = useArchived((set) => set.has(sessionId));
  const allowed = useSessionAccess(sessionId, archived ? "workspace/unarchiveSession" : "workspace/archiveSession");
  if (!allowed) return null;
  return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(import_client9.Tooltip, { label: t(archived ? "actions.unarchive" : "actions.archive"), side: "bottom", align: "end", delayMs: 500, portal: true, children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
    "button",
    {
      type: "button",
      className: Rows_default2.iconButton,
      "aria-label": t(archived ? "menu.unarchiveSession" : "menu.archiveSession"),
      onClick: () => {
        (archived ? unarchiveSession : archiveSession)(sessionId);
      },
      children: archived ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(import_client9.IconUnarchiveOutlineRegular, { size: 14 }) : /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(import_client9.IconArchiveOutlineRegular, { size: 14 })
    }
  ) });
}
function SessionArchiveConfirmDialog({
  useArchiveRequest,
  settleSessionArchive,
  stopAndArchiveSession,
  t
}) {
  const request2 = useArchiveRequest((pending) => pending);
  if (request2 === null) return null;
  return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
    ArchiveConfirmForm,
    {
      request: request2,
      stopAndArchiveSession,
      onSettle: settleSessionArchive,
      t
    },
    request2.sessionId
  );
}
function ArchiveConfirmForm({ request: request2, stopAndArchiveSession, onSettle, t }) {
  const [archiving, setArchiving] = (0, import_react11.useState)(false);
  const [error, setError] = (0, import_react11.useState)(null);
  const close = (0, import_react11.useCallback)(() => {
    if (archiving) return;
    onSettle();
  }, [archiving, onSettle]);
  const confirm = (0, import_react11.useCallback)(() => {
    setArchiving(true);
    setError(null);
    stopAndArchiveSession(request2.sessionId).then(() => {
      setArchiving(false);
      onSettle();
    }).catch((reason) => {
      setArchiving(false);
      setError(reason instanceof Error ? reason.message : String(reason));
    });
  }, [onSettle, request2.sessionId, stopAndArchiveSession]);
  return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(
    import_client9.Modal,
    {
      open: true,
      onClose: close,
      closeLabel: t("close"),
      title: t("archive.confirm.title"),
      description: t("archive.confirm.desc", { title: request2.displayTitle }),
      footer: /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(import_jsx_runtime11.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(import_client9.Button, { variant: "outline", disabled: archiving, onClick: close, children: t("cancel") }),
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
          import_client9.Button,
          {
            variant: "outline",
            className: WorkspaceBrowser_default2.deleteAction,
            disabled: archiving,
            onClick: confirm,
            children: t("archive.confirm.action")
          }
        )
      ] }),
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("ul", { className: WorkspaceBrowser_default2.archiveActivity, "aria-label": t("archive.confirm.activity"), children: request2.activity.map((entry, index) => /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("li", { children: activityLine(entry, t) }, `${entry.kind}-${String(index)}`)) }),
        archiving && /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { className: WorkspaceBrowser_default2.deleteStatus, role: "status", children: t("archive.confirm.pending") }),
        error !== null && /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { className: WorkspaceBrowser_default2.renameError, role: "alert", children: error })
      ]
    }
  );
}
function activityLine(entry, t) {
  const items = entry.items ?? [];
  const n = items.length;
  const names = items.map((item) => item.label ?? item.id).join(t("archive.confirm.listSeparator"));
  const plural = n === 1 ? "one" : "other";
  switch (entry.kind) {
    case "turn":
      return t("archive.confirm.turn");
    case "subagent":
      return t(`archive.confirm.subagents.${plural}`, { n, names });
    case "job":
      return t(`archive.confirm.jobs.${plural}`, { n, names });
    case "schedule":
      return t(`archive.confirm.schedules.${plural}`, { n, names });
    default:
      return t(`archive.confirm.other.${plural}`, { kind: entry.kind, n });
  }
}

// src/client/session-actions/derived.ts
function derive(source, project) {
  let seen2;
  let value;
  return {
    getSnapshot: () => {
      const snapshot2 = source.getSnapshot();
      if (value === void 0 || snapshot2 !== seen2) {
        seen2 = snapshot2;
        value = project(snapshot2);
      }
      return value;
    },
    subscribe: (listener) => source.subscribe(listener)
  };
}

// src/client/session-actions/context-menus.tsx
function registerSessionMenus(ctx, actions, openAppearance) {
  const t = ctx.locale.bind("workspace");
  const register = (id, order, endpoints, resolve, sources = []) => {
    ctx.effect(() => ctx.contextMenus.register({
      id: `session.${id}`,
      target: "session",
      order,
      observe: ({ sessionId }) => [
        ctx.workspaces.list,
        ctx.locale,
        ...sources,
        ...endpoints.map((action) => ctx.remoteAccess.source("session", sessionId, action))
      ],
      resolve
    }), `ui-workspace: ${id} menu`);
  };
  const allowed = (target, action) => ctx.remoteAccess.source("session", target.sessionId, action).getSnapshot();
  const archived = (target) => ctx.workspaces.list.getSnapshot().archivedSessionIds.includes(target.sessionId);
  register("pin", 100, ["workspace/pinSession", "workspace/unpinSession"], (target) => {
    const pinned = ctx.workspaces.list.getSnapshot().pinnedSessionIds.includes(target.sessionId);
    if (archived(target) || !allowed(target, pinned ? "workspace/unpinSession" : "workspace/pinSession")) return [];
    return [{
      id: "pin",
      label: t(pinned ? "menu.unpinSession" : "menu.pinSession"),
      icon: { key: pinned ? "workspace.unpin" : "workspace.pin" },
      run: () => {
        (pinned ? actions.unpinSession : actions.pinSession)(target.sessionId);
      }
    }];
  });
  register("appearance", 260, ["workspace/setSessionAppearance"], (target) => {
    if (archived(target) || !allowed(target, "workspace/setSessionAppearance")) return [];
    const current2 = ctx.workspaces.list.getSnapshot().sessionAppearance?.[target.sessionId];
    return [{
      id: "appearance",
      label: t("menu.appearance"),
      icon: { key: "workspace.appearance" },
      run: () => {
        openAppearance({
          sessionId: target.sessionId,
          displayTitle: target.displayTitle,
          appearance: current2
        });
      }
    }];
  });
  register("rename", 200, ["session/rename"], (target) => allowed(target, "session/rename") ? [{
    id: "rename",
    label: t("rename"),
    icon: { key: "workspace.rename" },
    commandId: "session.rename",
    run: () => {
      actions.requestSessionRename(target.sessionId, target.displayTitle);
    }
  }] : []);
  register("read-state", 250, ["sessionStatus/mark"], (target) => {
    if (archived(target) || !allowed(target, "sessionStatus/mark")) return [];
    const status = ctx.uiSession.sessionStatus;
    const unread = status.getSnapshot().get(target.sessionId)?.completionUnread === true;
    return [{
      id: "mark",
      label: t(unread ? "menu.markRead" : "menu.markUnread"),
      icon: { key: unread ? "workspace.markRead" : "workspace.markUnread" },
      commandId: "session.toggleRead",
      disabled: !status.readingReady.getSnapshot(),
      run: () => {
        actions.markSession(target.sessionId, !unread);
      }
    }];
  }, [ctx.uiSession.sessionStatus, ctx.uiSession.sessionStatus.readingReady]);
  register("fork", 300, ["session/fork"], (target) => allowed(target, "session/fork") ? [{
    id: "fork",
    label: t("menu.fork"),
    icon: { key: "workspace.fork" },
    commandId: "session.fork",
    run: () => {
      actions.forkSession(target.sessionId);
    }
  }] : []);
  const copyId = (sessionId, separatorBefore) => ({
    id: "copy",
    label: t("menu.sessionId"),
    icon: { key: "workspace.copy" },
    separatorBefore,
    run: () => actions.copySessionId(sessionId)
  });
  register("id", 450, [], (target) => [copyId(target.sessionId, true)]);
  ctx.effect(() => ctx.contextMenus.register({
    id: "session.id",
    target: "sessionHeader",
    order: 200,
    observe: () => [ctx.locale],
    resolve: ({ sessionId }) => [copyId(sessionId, false)]
  }), "ui-workspace: header id menu");
  register("archive", 600, ["workspace/archiveSession", "workspace/unarchiveSession"], (target) => {
    const restoring = archived(target);
    if (!allowed(target, restoring ? "workspace/unarchiveSession" : "workspace/archiveSession")) return [];
    return [{
      id: "archive",
      label: t(restoring ? "menu.unarchiveSession" : "menu.archiveSession"),
      icon: { key: restoring ? "workspace.unarchive" : "workspace.archive" },
      separatorBefore: true,
      afterContent: true,
      ...restoring ? {} : { commandId: "session.archive" },
      run: () => {
        (restoring ? actions.unarchiveSession : actions.archiveSession)(target.sessionId);
      }
    }];
  });
}

// src/client/session-actions/PinSession.tsx
var import_client10 = require("@deepseek-ai/dsh-client-ui-primitives/client");
var import_jsx_runtime12 = require("react/jsx-runtime");
function usePinState({ sessionId, usePinned, useArchived, useSessionAccess }) {
  const pinned = usePinned((set) => set.has(sessionId));
  return {
    pinned,
    archived: useArchived((archived) => archived.has(sessionId)),
    allowed: useSessionAccess(sessionId, pinned ? "workspace/unpinSession" : "workspace/pinSession")
  };
}
function PinSessionRowButton(props) {
  const { sessionId, pinSession, unpinSession, t } = props;
  const { pinned, archived, allowed } = usePinState(props);
  if (archived || !allowed) return null;
  return /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_client10.Tooltip, { label: t(pinned ? "actions.unpin" : "actions.pin"), side: "bottom", align: "end", delayMs: 500, portal: true, children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
    "button",
    {
      type: "button",
      className: clsx_default(Rows_default2.iconButton, pinned && Rows_default2.pinnedAction),
      "aria-label": t(pinned ? "menu.unpinSession" : "menu.pinSession"),
      onClick: () => {
        (pinned ? unpinSession : pinSession)(sessionId);
      },
      children: pinned ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_client10.IconPinFillRegular, { size: 14 }) : /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_client10.IconPinOutlineRegular, { size: 14 })
    }
  ) });
}

// src/client/session-actions/RenameSession.tsx
var import_react12 = require("react");
var import_client11 = require("@deepseek-ai/dsh-client-ui-primitives/client");
var import_jsx_runtime13 = require("react/jsx-runtime");
function SessionRenameDialog({ useRenameRequest, settleSessionRename, renameSession, t }) {
  const request2 = useRenameRequest((pending) => pending);
  if (request2 === null) return null;
  return /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
    RenameForm,
    {
      request: request2,
      renameSession,
      onSettle: settleSessionRename,
      t
    },
    request2.sessionId
  );
}
function RenameForm({ request: request2, renameSession, onSettle, t }) {
  const [draft, setDraft] = (0, import_react12.useState)(request2.currentTitle);
  const [renaming, setRenaming] = (0, import_react12.useState)(false);
  const [error, setError] = (0, import_react12.useState)(null);
  const composingRef = (0, import_react12.useRef)(false);
  const trimmed = draft.trim();
  const blocked = renaming || trimmed === "";
  const close = (0, import_react12.useCallback)(() => {
    if (renaming) return;
    onSettle();
  }, [onSettle, renaming]);
  const confirm = (0, import_react12.useCallback)(() => {
    if (blocked) return;
    setRenaming(true);
    setError(null);
    renameSession(request2.sessionId, trimmed).then(() => {
      setRenaming(false);
      onSettle();
    }).catch((reason) => {
      setRenaming(false);
      setError(reason instanceof Error ? reason.message : String(reason));
    });
  }, [blocked, onSettle, renameSession, request2.sessionId, trimmed]);
  return /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(
    import_client11.Modal,
    {
      open: true,
      onClose: close,
      closeLabel: t("close"),
      title: t("rename.session.title"),
      footer: /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(import_jsx_runtime13.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(import_client11.Button, { variant: "outline", disabled: renaming, onClick: close, children: t("cancel") }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(import_client11.Button, { variant: "primary", disabled: blocked, onClick: confirm, children: t("rename") })
      ] }),
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
          "input",
          {
            className: WorkspaceBrowser_default2.renameInput,
            value: draft,
            "aria-label": t("field.sessionName"),
            "data-modal-autofocus": true,
            disabled: renaming,
            onFocus: (e) => {
              e.target.select();
            },
            onChange: (e) => {
              setDraft(e.target.value);
              setError(null);
            },
            onCompositionStart: () => {
              composingRef.current = true;
            },
            onCompositionEnd: () => {
              composingRef.current = false;
            },
            onKeyDown: (e) => {
              if (e.key === "Enter" && !composingRef.current) {
                e.preventDefault();
                confirm();
              }
            }
          }
        ),
        error !== null && /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { className: WorkspaceBrowser_default2.renameError, role: "alert", children: error })
      ]
    }
  );
}

// src/client/session-actions/RowActionToast.tsx
function RowActionToast({ useToast, dismissToast, renderSlot }) {
  const notice = useToast((current2) => current2);
  if (notice === null) return null;
  return renderSlot("workspace.toast", { ...notice, dismissToast }, { entryKey: notice.kind });
}

// src/client/toast/Toast.tsx
var import_client12 = require("@deepseek-ai/dsh-client-ui-primitives/client");
var import_jsx_runtime14 = require("react/jsx-runtime");
function ToastEntry(props) {
  const { dismissToast, display, t, renderFactorySlot, seq } = props;
  return renderFactorySlot("workspace.toast.content", { ...display(props, t, dismissToast), seq, onDone: dismissToast });
}
function ArchiveToastEntry(props) {
  const { dismissToast, display, filterAction, useStore, t, renderFactorySlot, seq } = props;
  const archivedVisible = useStore((state2) => (state2.archivedFilter ?? "default") !== "default");
  const fields = display(props, t, dismissToast);
  return renderFactorySlot("workspace.toast.content", {
    ...fields,
    actions: [...fields.actions ?? [], ...archivedVisible ? [] : [filterAction(props, t, dismissToast)]],
    seq,
    onDone: dismissToast
  });
}
function WorkspaceToast({ seq, text, tone, holdMs, actions, onDone }) {
  return /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(
    import_client12.Toast,
    {
      text,
      onDone,
      ...tone === "success" ? { tone: "success" } : {},
      ...tone === "warning" ? { icon: /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(import_client12.IconWarningOutlineRegular, {}) } : {},
      ...holdMs === void 0 ? {} : { holdMs },
      ...actions === void 0 ? {} : { actions }
    },
    seq
  );
}

// src/client/toast/register.ts
function registerToasts(ctx, viewStore, actions) {
  const archiveInjected = () => ({
    display: (notice, t, dismiss) => {
      switch (notice.kind) {
        case "archived":
        case "stoppedAndArchived":
          return {
            text: notice.message ?? t(`toast.${notice.kind}`),
            tone: notice.tone ?? "success",
            holdMs: 6e3,
            actions: [{ label: t("toast.archivedUndo"), onClick: () => {
              dismiss();
              actions.undoArchive(notice.sessionId);
            } }]
          };
        case "workspaceSessionsArchived":
          return {
            text: t(notice.count === 1 ? "toast.workspaceSessionsArchived.one" : "toast.workspaceSessionsArchived.other", { n: notice.count }),
            tone: "success",
            holdMs: 6e3
          };
        /* v8 ignore next 2 -- closed-union backstop. */
        default:
          return assertNever(notice, "archive notice");
      }
    },
    filterAction: (notice, t, dismiss) => ({
      prefix: t(notice.kind === "workspaceSessionsArchived" ? "toast.workspaceSessionsArchivedFilter" : "toast.archivedOr"),
      label: t("toast.archivedFilter"),
      onClick: () => {
        dismiss();
        actions.showArchived();
      }
    })
  });
  ctx.slots.registerFactory({ name: "workspace.toast.content", scope: "root" }, WorkspaceToast);
  ctx.slots.inject("workspace.toast", function* () {
    yield ctx.slots.register({
      name: "workspace.toast",
      key: "readingFailed",
      locale: "workspace",
      inject: () => ({
        display: (_notice, t) => ({ text: t("toast.readingFailed"), tone: "warning" })
      })
    }, ToastEntry);
    yield ctx.slots.register({
      name: "workspace.toast",
      key: "sessionIdCopied",
      locale: "workspace",
      inject: () => ({
        display: (_notice, t) => ({ text: t("toast.sessionIdCopied"), tone: "success" })
      })
    }, ToastEntry);
    yield ctx.slots.register({
      name: "workspace.toast",
      key: "sessionIdCopyFailed",
      locale: "workspace",
      inject: () => ({
        display: (_notice, t) => ({ text: t("toast.sessionIdCopyFailed"), tone: "warning" })
      })
    }, ToastEntry);
    yield ctx.slots.register({
      name: "workspace.toast",
      key: "pinFailed",
      locale: "workspace",
      inject: () => ({
        display: (_notice, t) => ({ text: t("toast.pinFailed"), tone: "warning" })
      })
    }, ToastEntry);
    yield ctx.slots.register({
      name: "workspace.toast",
      key: "unpinFailed",
      locale: "workspace",
      inject: () => ({
        display: (_notice, t) => ({ text: t("toast.unpinFailed"), tone: "warning" })
      })
    }, ToastEntry);
    yield ctx.slots.register({
      name: "workspace.toast",
      key: "archivedNotOpenable",
      locale: "workspace",
      inject: () => ({
        display: (_notice, t) => ({ text: t("toast.archivedNotOpenable"), tone: "warning" })
      })
    }, ToastEntry);
    yield ctx.slots.register({
      name: "workspace.toast",
      key: "defaultWorkspaceFailed",
      locale: "workspace",
      inject: () => ({
        display: (_notice, t) => ({ text: t("defaultWorkspace.failed"), tone: "warning" })
      })
    }, ToastEntry);
    yield ctx.slots.register({
      name: "workspace.toast",
      key: "shortcutForkFailed",
      locale: "workspace",
      inject: () => ({
        display: (notice, t) => ({
          text: t(notice.reason === "unavailable" ? "shortcut.noCompletedTurn" : "shortcut.forkFailed"),
          tone: "plain"
        })
      })
    }, ToastEntry);
    yield ctx.slots.register({
      name: "workspace.toast",
      key: "createFailed",
      locale: "workspace",
      inject: () => ({
        display: (notice, t) => ({ text: t("toast.createFailed", { message: notice.message }), tone: "warning", holdMs: 6e3 })
      })
    }, ToastEntry);
    yield ctx.slots.register({
      name: "workspace.toast",
      key: "forkRequiresOpen",
      locale: "workspace",
      inject: () => ({
        display: (notice, t, dismiss) => ({
          text: t("toast.forkRequiresOpen"),
          tone: "warning",
          holdMs: 6e3,
          actions: [{ label: t("toast.openForkSource"), onClick: () => {
            dismiss();
            actions.openForkSource(notice.sessionId);
          } }]
        })
      })
    }, ToastEntry);
    for (const key of ["archived", "stoppedAndArchived", "workspaceSessionsArchived"]) {
      yield ctx.slots.register({
        name: "workspace.toast",
        key,
        locale: "workspace",
        store: viewStore,
        inject: archiveInjected
      }, ArchiveToastEntry);
    }
    yield ctx.slots.register({
      name: "workspace.toast",
      key: "workspaceSessionsActive",
      locale: "workspace",
      inject: () => ({
        display: (notice, t) => ({
          text: t(
            notice.count === 1 ? "toast.workspaceSessionsActive.one" : "toast.workspaceSessionsActive.other",
            { n: notice.count }
          ),
          tone: "warning",
          holdMs: 6e3
        })
      })
    }, ToastEntry);
    yield ctx.slots.register({
      name: "workspace.toast",
      key: "workspaceSessionsArchiveFailed",
      locale: "workspace",
      inject: () => ({
        display: (_notice, t) => ({ text: t("toast.workspaceSessionsArchiveFailed"), tone: "warning" })
      })
    }, ToastEntry);
  });
}

// src/client/issues/IssuesPanel.tsx
var import_react13 = require("react");
var import_client13 = require("@deepseek-ai/dsh-client-ui-primitives/client");
var import_client14 = require("@deepseek-ai/dsh-client-ui-primitives/client");

// ws-css-module:./IssuesPanel.module.css
var IssuesPanel_default = IssuesPanel;

// src/client/issues/IssuesPanel.tsx
var import_jsx_runtime15 = require("react/jsx-runtime");
var NO_LABEL = "__no_label__";
var MARKDOWN_IMAGE = /!\[([^\]]*)\]\((https?:\/\/[^\s)]+)(?:\s+"[^"]*")?\)/gu;
function normalizeIssueImages(body) {
  return body.replace(
    /<img\b[^>]*?\bsrc\s*=\s*["'](https?:\/\/[^"']+)["'][^>]*>/giu,
    (_tag, src) => `![](${src})`
  );
}
function IssueBody({ body, t }) {
  const normalized = normalizeIssueImages(body);
  const parts = [];
  let cursor = 0;
  let index = 0;
  for (const match of normalized.matchAll(MARKDOWN_IMAGE)) {
    const start = match.index ?? 0;
    if (start > cursor) parts.push(/* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { className: IssuesPanel_default.bodyText, children: normalized.slice(cursor, start) }, `t${index}`));
    parts.push(
      /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(
        "img",
        {
          className: IssuesPanel_default.bodyImage,
          src: match[2],
          alt: match[1] ?? "",
          loading: "lazy",
          referrerPolicy: "no-referrer"
        },
        `i${index}`
      )
    );
    cursor = start + match[0].length;
    index += 1;
  }
  if (cursor < normalized.length) parts.push(/* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { className: IssuesPanel_default.bodyText, children: normalized.slice(cursor) }, `t${index}`));
  if (parts.length === 0) parts.push(/* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { className: IssuesPanel_default.bodyText, children: t("issues.noBody") }, "empty"));
  return /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(import_jsx_runtime15.Fragment, { children: parts });
}
function IssuesPanel2({
  sessionId,
  useTabInfo,
  useWorkspaces,
  listIssues,
  getIssue,
  bindSessionIssue,
  newSessionForIssue,
  openExternal,
  noLabelText,
  toggleIssuesPin,
  issuesPinOnLabel,
  issuesPinOffLabel,
  useSelectedWorkspaceKey,
  useIssuesPinned,
  t
}) {
  const { tab } = useTabInfo();
  const params = tab.navigation.params;
  const items = useWorkspaces((state2) => state2.items);
  const sessionIssues = useWorkspaces((state2) => state2.sessionIssues ?? {});
  const selectedKey = useSelectedWorkspaceKey((key) => key);
  const issuesPinned = useIssuesPinned((value) => value);
  const followedWorkspaceId = selectedKey !== void 0 && selectedKey !== ALL_WORKSPACES_KEY && items.some((workspace) => workspace.workspaceId === selectedKey) ? selectedKey : void 0;
  const workspaceId = followedWorkspaceId ?? params?.workspaceId ?? items.find((workspace) => workspace.sessionIds.includes(sessionId))?.workspaceId;
  const [page, setPage] = (0, import_react13.useState)(null);
  const [loading, setLoading] = (0, import_react13.useState)(false);
  const [refresh, setRefresh] = (0, import_react13.useState)(0);
  const [selected, setSelected] = (0, import_react13.useState)(null);
  const [excludedLabels, setExcludedLabels] = (0, import_react13.useState)(() => /* @__PURE__ */ new Set());
  const [detail, setDetail] = (0, import_react13.useState)(null);
  const [detailLoading, setDetailLoading] = (0, import_react13.useState)(false);
  const loadDetail = (number) => {
    if (workspaceId === void 0) return;
    setDetailLoading(true);
    setDetail(null);
    getIssue(workspaceId, number).then((value) => {
      setDetail({ number, value });
      setDetailLoading(false);
    }).catch((reason) => {
      console.warn("issue detail lookup failed:", reason);
      setDetail({ number, value: { status: "unavailable", repo: null, reason: "gh-failed" } });
      setDetailLoading(false);
    });
  };
  (0, import_react13.useEffect)(() => {
    if (workspaceId === void 0) {
      setPage(null);
      setLoading(false);
      return;
    }
    let cancelled = false;
    setLoading(true);
    listIssues(workspaceId).then((value) => {
      if (cancelled) return;
      setPage(value);
      setLoading(false);
    }).catch((reason) => {
      if (cancelled) return;
      console.warn("issue panel lookup failed:", reason);
      setPage({ status: "unavailable", repo: null, reason: "gh-failed" });
      setLoading(false);
    });
    return () => {
      cancelled = true;
    };
  }, [workspaceId, refresh, listIssues]);
  (0, import_react13.useEffect)(() => {
    setExcludedLabels(/* @__PURE__ */ new Set());
    setSelected(null);
    setDetail(null);
  }, [workspaceId]);
  const toggleExcluded = (key) => {
    setExcludedLabels((current2) => {
      const next = new Set(current2);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };
  const issues = page?.status === "ok" ? page.issues : [];
  const labels = (0, import_react13.useMemo)(
    () => [...new Set(issues.flatMap((issue) => issue.labels))].sort((a, b) => a.localeCompare(b)),
    [issues]
  );
  const visibleIssues = issues.filter((issue) => issue.labels.length === 0 ? !excludedLabels.has(NO_LABEL) : issue.labels.every((label) => !excludedLabels.has(label)));
  const boundIssue = sessionIssues[sessionId];
  const selectedIssue = issues.find((issue) => issue.number === selected);
  const requestedIssue = params?.issueNumber;
  (0, import_react13.useEffect)(() => {
    if (requestedIssue === void 0 || !issues.some((issue) => issue.number === requestedIssue)) return;
    setSelected(requestedIssue);
    loadDetail(requestedIssue);
  }, [requestedIssue, page]);
  return /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: IssuesPanel_default.root, children: [
    /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: IssuesPanel_default.header, children: [
      /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { className: IssuesPanel_default.repo, children: page?.status === "ok" ? page.repo : t("section.issues") }),
      page?.status === "ok" && /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { className: IssuesPanel_default.count, children: t("issues.openCount", { n: issues.length }) }),
      loading && /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { className: IssuesPanel_default.refreshing, children: t("issues.refreshing") }),
      /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(
        "button",
        {
          type: "button",
          className: clsx_default(IssuesPanel_default.pin, issuesPinned && IssuesPanel_default.pinOn),
          "aria-pressed": issuesPinned,
          "aria-label": issuesPinned ? issuesPinOnLabel : issuesPinOffLabel,
          title: issuesPinned ? issuesPinOnLabel : issuesPinOffLabel,
          onClick: toggleIssuesPin,
          children: issuesPinned ? /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(import_client14.IconPinFillRegular, {}) : /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(import_client14.IconPinOutlineRegular, {})
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(
        "button",
        {
          type: "button",
          className: clsx_default(IssuesPanel_default.refresh, loading && IssuesPanel_default.spinning),
          "aria-label": loading ? t("issues.refreshing") : t("issues.refresh"),
          "aria-busy": loading,
          disabled: loading,
          onClick: () => {
            setRefresh((value) => value + 1);
          },
          children: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(import_client14.IconRefreshOutlineRegular, {})
        }
      )
    ] }),
    page?.status === "ok" && issues.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: IssuesPanel_default.filters, "aria-label": t("issues.filterLabel"), children: [
      /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(
        "button",
        {
          type: "button",
          className: clsx_default(IssuesPanel_default.filter, !excludedLabels.has(NO_LABEL) && IssuesPanel_default.filterActive),
          "aria-pressed": !excludedLabels.has(NO_LABEL),
          onClick: () => {
            toggleExcluded(NO_LABEL);
          },
          children: noLabelText
        }
      ),
      labels.map((label) => /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(
        "button",
        {
          type: "button",
          className: clsx_default(IssuesPanel_default.filter, !excludedLabels.has(label) && IssuesPanel_default.filterActive),
          "aria-pressed": !excludedLabels.has(label),
          onClick: () => {
            toggleExcluded(label);
          },
          children: label
        },
        label
      )),
      excludedLabels.size > 0 && /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(
        "button",
        {
          type: "button",
          className: clsx_default(IssuesPanel_default.filter, IssuesPanel_default.filterReset),
          onClick: () => {
            setExcludedLabels(/* @__PURE__ */ new Set());
          },
          children: t("issues.labelsSelectAll")
        }
      )
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: IssuesPanel_default.list, children: [
      loading && page === null && /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { className: IssuesPanel_default.note, children: "\u2026" }),
      page?.status === "unavailable" && /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { className: IssuesPanel_default.note, children: page.reason === "no-repo" ? t("issues.noRepo") : page.reason === "subprocess-unavailable" ? t("issues.unavailable") : page.message === void 0 ? t("issues.failed") : page.message }),
      page?.status === "ok" && issues.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { className: IssuesPanel_default.note, children: t("issues.empty") }),
      visibleIssues.map((issue) => /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(import_react13.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(
          "button",
          {
            type: "button",
            className: clsx_default(IssuesPanel_default.row, selected === issue.number && IssuesPanel_default.selected),
            "aria-expanded": selected === issue.number,
            onClick: () => {
              if (selected === issue.number) {
                setSelected(null);
                setDetail(null);
                return;
              }
              setSelected(issue.number);
              loadDetail(issue.number);
            },
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("span", { className: IssuesPanel_default.number, children: [
                "#",
                issue.number
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("span", { className: IssuesPanel_default.rowText, children: [
                /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("span", { className: IssuesPanel_default.titleLine, children: [
                  /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { className: IssuesPanel_default.title, children: issue.title }),
                  issue.labels.map((label) => /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(
                    "span",
                    {
                      className: IssuesPanel_default.label,
                      style: issue.labelColors?.[label] === void 0 ? void 0 : { "--dsh-label-color": issue.labelColors[label] },
                      children: label
                    },
                    label
                  ))
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("span", { className: IssuesPanel_default.meta, children: [
                  boundIssue === issue.number && /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("span", { className: IssuesPanel_default.bound, children: [
                    "\u25CF ",
                    t("issues.boundToCurrent")
                  ] }),
                  (() => {
                    const { unit, n } = (0, import_client13.relativeTime)(Date.parse(issue.updatedAt), Date.now());
                    return unit === "now" ? t("time.now") : t(`time.${unit}`, { n });
                  })()
                ] })
              ] })
            ]
          }
        ),
        selected === issue.number && /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: IssuesPanel_default.detail, children: [
          detailLoading && detail === null && /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { className: IssuesPanel_default.detailNote, children: "\u2026" }),
          detail?.number === issue.number && detail.value.status === "unavailable" && /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { className: IssuesPanel_default.detailNote, children: detail.value.reason === "no-repo" ? t("issues.noRepo") : detail.value.reason === "subprocess-unavailable" ? t("issues.unavailable") : detail.value.message ?? t("issues.failed") }),
          detail?.number === issue.number && detail.value.status === "ok" && /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(import_jsx_runtime15.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: IssuesPanel_default.detailMeta, children: [
              detail.value.issue.author,
              " \xB7 ",
              detail.value.issue.state
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { className: IssuesPanel_default.body, children: detail.value.issue.body.trim() === "" ? t("issues.noBody") : /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(IssueBody, { body: detail.value.issue.body, t }) })
          ] })
        ] })
      ] }, issue.number))
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: IssuesPanel_default.footer, children: [
      /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { className: IssuesPanel_default.status, children: boundIssue !== void 0 ? t("issues.panel.current", { n: boundIssue }) : selectedIssue === void 0 ? t("issues.panel.none") : t("issues.panel.selected", { n: selectedIssue.number }) }),
      /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: IssuesPanel_default.actions, children: [
        /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(
          "button",
          {
            type: "button",
            className: IssuesPanel_default.secondary,
            disabled: selectedIssue === void 0,
            onClick: () => {
              if (selectedIssue !== void 0) openExternal(selectedIssue.url);
            },
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(import_client14.IconRightUpOutlineRegular, {}),
              t("issues.openInGitHub")
            ]
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(
          "button",
          {
            type: "button",
            className: IssuesPanel_default.primary,
            disabled: selectedIssue === void 0 || workspaceId === void 0,
            onClick: () => {
              if (selectedIssue !== void 0 && workspaceId !== void 0) {
                newSessionForIssue(workspaceId, selectedIssue.number);
              }
            },
            children: t("issues.newSession")
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(
          "button",
          {
            type: "button",
            className: IssuesPanel_default.secondary,
            disabled: selectedIssue === void 0,
            onClick: () => {
              if (selectedIssue === void 0) return;
              void bindSessionIssue(
                sessionId,
                boundIssue === selectedIssue.number ? null : selectedIssue.number
              );
            },
            children: selectedIssue !== void 0 && boundIssue === selectedIssue.number ? t("issues.unbind") : t("issues.bind")
          }
        )
      ] })
    ] })
  ] });
}

// src/client/issues/definition.ts
var ISSUES_KIND = "workspace-issues";
var ISSUES_ID = "dsh-workspace-switcher#issues";
function issuesDefinition(t) {
  return {
    id: ISSUES_ID,
    kind: ISSUES_KIND,
    priority: "extension",
    title: () => t("section.issues"),
    guide: [{
      id: "workspace-issues",
      order: 40,
      title: () => t("section.issues"),
      description: () => t("issues.guide.description")
    }]
  };
}

// src/client/locales.ts
var zh = {
  "defaultWorkspace.failed": "\u65E0\u6CD5\u521B\u5EFA\u9ED8\u8BA4\u5DE5\u4F5C\u533A\uFF0C\u8BF7\u901A\u8FC7\u201C\u9009\u62E9\u5DE5\u4F5C\u533A\u201D\u9009\u62E9\u6587\u4EF6\u5939",
  "draft.workspaceRequired": "\u8BF7\u5148\u9009\u62E9\u5DE5\u4F5C\u533A",
  "draft.initializationFailed": "\u6682\u65F6\u65E0\u6CD5\u586B\u5165\u8349\u7A3F\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5",
  "group.ungrouped": "\u672A\u5206\u7EC4",
  "session.new": "\u65B0\u4F1A\u8BDD",
  "session.untitled": "\u672A\u547D\u540D",
  "shortcut.noSession": "\u8BF7\u5148\u9009\u62E9\u4E00\u4E2A\u4F1A\u8BDD",
  "shortcut.closeDialog": "\u8BF7\u5148\u5173\u95ED\u6253\u5F00\u7684\u5BF9\u8BDD\u6846",
  "shortcut.closePanel": "\u8BF7\u5148\u5173\u95ED\u6253\u5F00\u7684\u9762\u677F\uFF0C\u8FD4\u56DE\u4F1A\u8BDD",
  "shortcut.archivedReading": "\u5DF2\u5F52\u6863\u7684\u4F1A\u8BDD\u6CA1\u6709\u672A\u8BFB\u63D0\u9192",
  "shortcut.toggleRead": "\u5207\u6362\u5DF2\u8BFB/\u672A\u8BFB",
  "shortcut.readingUnavailable": "\u5F53\u524D\u65E0\u6CD5\u4FEE\u6539\u9605\u8BFB\u72B6\u6001\uFF0C\u8BF7\u5237\u65B0\u9875\u9762\u4EE5\u91CD\u65B0\u8FDE\u63A5",
  "shortcut.noPicker": "\u76EE\u5F55\u9009\u62E9\u5668\u4E0D\u53EF\u7528",
  "shortcut.directoryBusy": "\u6B63\u5728\u9009\u62E9\u6216\u6DFB\u52A0\u5DE5\u4F5C\u533A",
  "shortcut.noCompletedTurn": "\u5F53\u524D\u4F1A\u8BDD\u6CA1\u6709\u5DF2\u7ED3\u675F\u7684\u8F6E\u6B21",
  "shortcut.forkFailed": "\u65E0\u6CD5\u5206\u53C9\u4F1A\u8BDD\uFF0C\u8BF7\u91CD\u8BD5",
  "section.workspaces": "\u5DE5\u4F5C\u533A",
  "section.sessions": "\u4F1A\u8BDD",
  "section.issues": "Issues",
  "issues.openCount": "{n} \u4E2A open",
  "issues.empty": "\u6CA1\u6709 open \u7684 issue",
  "issues.noRepo": "\u8FD9\u4E2A\u5DE5\u4F5C\u533A\u6CA1\u6709 GitHub \u4ED3\u5E93",
  "issues.unavailable": "gh \u4E0D\u53EF\u7528\uFF0C\u65E0\u6CD5\u8BFB\u53D6 issue",
  "issues.failed": "\u8BFB\u53D6 issue \u5931\u8D25",
  "issues.noBody": "\u8FD9\u4E2A issue \u6CA1\u6709\u63CF\u8FF0",
  "issues.refresh": "\u5237\u65B0 issue",
  "issues.labelsMenu": "\u6807\u7B7E",
  "issues.labelsExcluded": "\u5DF2\u6392\u9664 {n} \u4E2A",
  "issues.labelsSelectAll": "\u5168\u9009",
  "issues.boundToCurrent": "\u5DF2\u7ED1\u5B9A\u5F53\u524D\u4F1A\u8BDD",
  "issues.prompt": "\u8BF7\u5904\u7406 issue#{n}",
  "issues.refreshing": "\u5237\u65B0\u4E2D\u2026",
  "issues.allLabels": "\u5168\u90E8",
  "issues.filterLabel": "\u6309\u6807\u7B7E\u7B5B\u9009",
  "issues.emptyLabel": "\u6CA1\u6709\u8BE5\u6807\u7B7E\u7684 issue",
  "issues.viewAll": "\u67E5\u770B\u5168\u90E8 {n} \u6761",
  "issues.bind": "\u7ED1\u5B9A\u5230\u5F53\u524D\u4F1A\u8BDD",
  "issues.unbind": "\u53D6\u6D88\u7ED1\u5B9A",
  "issues.newSession": "\u65B0\u5EFA\u4F1A\u8BDD",
  "issues.openInGitHub": "\u5728 GitHub \u6253\u5F00",
  "issues.panel.none": "\u9009\u62E9\u4E00\u4E2A issue\uFF0C\u7136\u540E\u65B0\u5EFA\u6216\u7ED1\u5B9A\u4F1A\u8BDD",
  "issues.panel.current": "\u5F53\u524D\u4F1A\u8BDD\u5DF2\u7ED1\u5B9A #{n}",
  "issues.panel.selected": "\u5DF2\u9009\u62E9 #{n}\uFF0C\u53EF\u65B0\u5EFA\u4F1A\u8BDD\u6216\u7ED1\u5B9A",
  "issues.guide.description": "\u67E5\u770B\u5F53\u524D\u5DE5\u4F5C\u533A\u7684 GitHub open issues\uFF0C\u5E76\u65B0\u5EFA\u6216\u7ED1\u5B9A\u4F1A\u8BDD",
  "switcher.all": "\u5168\u90E8",
  "switcher.more": "\u8FD8\u6709 {n} \u4E2A",
  "section.today": "\u4ECA\u5929",
  "section.needsYou": "\u5F85\u4F60\u5904\u7406",
  "viewOptions.label": "\u89C6\u56FE\u9009\u9879",
  "groupBy.label": "\u5206\u7EC4\u65B9\u5F0F",
  "groupBy.workspace": "\u6309\u5DE5\u4F5C\u533A",
  "groupBy.workspaceTree": "\u6309\u5DE5\u4F5C\u533A\u6811",
  "groupBy.flat": "\u5355\u5217\u8868",
  "groupBy.switcher": "\u5DE5\u4F5C\u533A\u5207\u6362\u5668",
  "orderBy.label": "\u6392\u5E8F\u65B9\u5F0F",
  "orderBy.manual": "\u624B\u52A8\u6392\u5E8F",
  "orderBy.updated": "\u6700\u8FD1\u66F4\u65B0",
  "filterBy.label": "\u7B5B\u9009\u4F1A\u8BDD",
  "viewOptions.hideArchived": "\u9690\u85CF\u5DF2\u5F52\u6863",
  "viewOptions.showArchived": "\u5168\u90E8\u5BF9\u8BDD\uFF08\u663E\u793A\u5DF2\u5F52\u6863\uFF09",
  "viewOptions.onlyArchived": "\u4EC5\u663E\u793A\u5DF2\u5F52\u6863",
  "sessions.expand": "\u5C55\u5F00\u5176\u4F59 {n} \u4E2A\u4F1A\u8BDD",
  "sessions.collapse": "\u6536\u8D77",
  "empty.none": "\u6682\u65E0\u4F1A\u8BDD",
  "empty.noneArchived": "\u6682\u65E0\u5DF2\u5F52\u6863\u4F1A\u8BDD",
  "empty.viewOthers": "\u67E5\u770B\u5176\u4ED6\u4F1A\u8BDD",
  "empty.noMatches": "\u65E0\u5339\u914D\u7ED3\u679C",
  "workspace.add": "\u6DFB\u52A0\u5DE5\u4F5C\u533A",
  "search.sessions.aria": "\u641C\u7D22\u4F1A\u8BDD",
  "search.placeholder": "\u641C\u7D22\u4F1A\u8BDD\u540D\u79F0",
  "search.clear": "\u6E05\u9664\u641C\u7D22",
  "search.results.aria": "\u641C\u7D22\u7ED3\u679C",
  "search.pending": "\u6B63\u5728\u641C\u7D22\u4F1A\u8BDD\u5386\u53F2\u2026",
  "search.noMatches": "\u65E0\u5339\u914D\u4F1A\u8BDD",
  "search.hasMore": "\u4EC5\u663E\u793A\u524D {n} \u6761\u7ED3\u679C\uFF0C\u8BF7\u7F29\u5C0F\u641C\u7D22\u8303\u56F4\u3002",
  "menu.addWorkspace": "\u6DFB\u52A0\u5DE5\u4F5C\u533A\u2026",
  "picker.loading": "\u6B63\u5728\u52A0\u8F7D\u5DE5\u4F5C\u533A\u2026",
  "picker.search": "\u641C\u7D22\u5DE5\u4F5C\u533A",
  "picker.noResults": "\u672A\u627E\u5230\u5339\u914D\u7684\u5DE5\u4F5C\u533A",
  "conflict.named": "\u5DF2\u5B58\u5728\u540D\u4E3A\u201C{name}\u201D\u7684\u5DE5\u4F5C\u533A\u3002",
  "folderError.title": "\u65E0\u6CD5\u6253\u5F00\u6587\u4EF6\u5939",
  "folderError.retry": "\u91CD\u65B0\u9009\u62E9",
  "rename": "\u91CD\u547D\u540D",
  "workspace.changeIcon": "\u66F4\u6362\u56FE\u6807",
  "menu.appearance": "\u56FE\u6807\u4E0E\u989C\u8272",
  "appearance.color": "\u989C\u8272",
  "appearance.icon": "\u56FE\u6807",
  "appearance.customColor": "\u53D6\u8272\u5668",
  "appearance.search": "\u641C\u7D22\u56FE\u6807\uFF08\u4E2D\u82F1\u6587\uFF09",
  "appearance.customIcon": "\u81EA\u5B9A\u4E49\u56FE\u6807\u6216\u6587\u5B57",
  "appearance.noMatch": "\u6CA1\u6709\u5339\u914D\u7684\u56FE\u6807",
  "appearance.saveFailed": "\u4FDD\u5B58\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5",
  "menu.colorGroup": "\u989C\u8272",
  "menu.iconGroup": "\u56FE\u6807",
  "menu.clearAppearance": "\u6E05\u9664\u5916\u89C2",
  "rename.workspace.title": "\u91CD\u547D\u540D\u5DE5\u4F5C\u533A",
  "rename.session.title": "\u91CD\u547D\u540D\u4F1A\u8BDD",
  "field.workspaceName": "\u5DE5\u4F5C\u533A\u540D\u79F0",
  "field.sessionName": "\u4F1A\u8BDD\u540D\u79F0",
  "delete.workspace": "\u5220\u9664\u5DE5\u4F5C\u533A",
  "delete.desc": "\u5C06\u628A\u201C{name}\u201D\u4ECE\u5DE5\u4F5C\u533A\u5217\u8868\u4E2D\u79FB\u9664\u3002\u6587\u4EF6\u5939\u4E0E\u4F1A\u8BDD\u8BB0\u5F55\u4F1A\u4FDD\u7559\uFF0C\u5176\u4F1A\u8BDD\u5C06\u663E\u793A\u5728\u201C\u672A\u5206\u7EC4\u201D\u4E0B\u3002",
  "delete.pending": "\u6B63\u5728\u5220\u9664\u5DE5\u4F5C\u533A\u2026",
  "menu.fork": "\u5206\u53C9\u4F1A\u8BDD",
  "menu.archiveSession": "\u5F52\u6863\u4F1A\u8BDD",
  "menu.unarchiveSession": "\u53D6\u6D88\u5F52\u6863",
  "menu.archiveAllSessions": "\u5F52\u6863\u6240\u6709\u4F1A\u8BDD",
  "toast.workspaceSessionsArchived.one": "\u5DF2\u5F52\u6863 {n} \u4E2A\u4F1A\u8BDD",
  "toast.workspaceSessionsArchived.other": "\u5DF2\u5F52\u6863 {n} \u4E2A\u4F1A\u8BDD",
  "toast.workspaceSessionsArchivedFilter": "\uFF0C\u53EF",
  "toast.workspaceSessionsActive.one": "\u6709 {n} \u4E2A\u4F1A\u8BDD\u6B63\u5728\u6267\u884C\u4EFB\u52A1\uFF0C\u8BF7\u5148\u505C\u6B62\u540E\u91CD\u8BD5",
  "toast.workspaceSessionsActive.other": "\u6709 {n} \u4E2A\u4F1A\u8BDD\u6B63\u5728\u6267\u884C\u4EFB\u52A1\uFF0C\u8BF7\u5148\u505C\u6B62\u540E\u91CD\u8BD5",
  "toast.workspaceSessionsArchiveFailed": "\u5F52\u6863\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5",
  "menu.pinSession": "\u7F6E\u9876\u4F1A\u8BDD",
  "menu.unpinSession": "\u53D6\u6D88\u7F6E\u9876",
  "menu.sessionId": "\u590D\u5236 Session ID",
  "toast.sessionIdCopied": "Session ID \u5DF2\u590D\u5236",
  "toast.sessionIdCopyFailed": "\u590D\u5236\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5",
  "row.archived": "\u5DF2\u5F52\u6863",
  "row.pinned": "\u5DF2\u7F6E\u9876",
  "toast.archivedNotOpenable": "\u5DF2\u5F52\u6863\u5BF9\u8BDD\u6682\u65F6\u65E0\u6CD5\u67E5\u770B\uFF0C\u8BF7\u53D6\u6D88\u5F52\u6863\u540E\u67E5\u770B",
  "toast.archived": "\u4F1A\u8BDD\u5DF2\u5F52\u6863\uFF0C\u53EF",
  "toast.stoppedAndArchived": "\u5DF2\u505C\u6B62\u5E76\u5F52\u6863\uFF0C\u53EF",
  "archive.confirm.title": "\u505C\u6B62\u5E76\u5F52\u6863\u6B64\u4F1A\u8BDD\uFF1F",
  "archive.confirm.desc": "\u201C{title}\u201D\u4ECD\u6709\u6B63\u5728\u8FDB\u884C\u7684\u5DE5\u4F5C\u3002\u5F52\u6863\u4F1A\u5148\u505C\u6B62\u8FD9\u4E9B\u5DE5\u4F5C\uFF1B\u4E4B\u540E\u53EF\u5728\u4FA7\u680F\u7B5B\u9009\u201C\u5168\u90E8\u5BF9\u8BDD\uFF08\u663E\u793A\u5DF2\u5F52\u6863\uFF09\u201D\u4E2D\u6062\u590D\u4F1A\u8BDD\uFF0C\u88AB\u505C\u6B62\u7684\u5DE5\u4F5C\u4E0D\u4F1A\u81EA\u52A8\u7EE7\u7EED\u3002",
  "archive.confirm.activity": "\u5C06\u88AB\u505C\u6B62\u7684\u5DE5\u4F5C",
  "archive.confirm.turn": "\u8FDB\u884C\u4E2D\u7684\u56DE\u5408",
  "archive.confirm.subagents.one": "{n} \u4E2A\u8FD0\u884C\u4E2D\u7684\u5B50\u667A\u80FD\u4F53\uFF1A{names}",
  "archive.confirm.subagents.other": "{n} \u4E2A\u8FD0\u884C\u4E2D\u7684\u5B50\u667A\u80FD\u4F53\uFF1A{names}",
  "archive.confirm.jobs.one": "{n} \u4E2A\u540E\u53F0\u4EFB\u52A1\uFF1A{names}",
  "archive.confirm.jobs.other": "{n} \u4E2A\u540E\u53F0\u4EFB\u52A1\uFF1A{names}",
  "archive.confirm.schedules.one": "{n} \u6761\u5B9A\u65F6\u63D0\u9192\uFF1A{names}",
  "archive.confirm.schedules.other": "{n} \u6761\u5B9A\u65F6\u63D0\u9192\uFF1A{names}",
  "archive.confirm.other.one": "{n} \u9879\u5176\u4ED6\u5DE5\u4F5C\uFF08{kind}\uFF09",
  "archive.confirm.other.other": "{n} \u9879\u5176\u4ED6\u5DE5\u4F5C\uFF08{kind}\uFF09",
  "archive.confirm.listSeparator": "\u3001",
  "archive.confirm.action": "\u505C\u6B62\u5E76\u5F52\u6863",
  "archive.confirm.pending": "\u6B63\u5728\u505C\u6B62\u5E76\u5F52\u6863\u2026",
  "toast.archivedUndo": "\u64A4\u9500",
  "toast.archivedOr": "\u6216",
  "toast.archivedFilter": "\u7B5B\u9009\u5DF2\u5F52\u6863\u4F1A\u8BDD",
  "toast.pinFailed": "\u7F6E\u9876\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5",
  "toast.unpinFailed": "\u53D6\u6D88\u7F6E\u9876\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5",
  "toast.createFailed": "\u65B0\u5EFA\u4F1A\u8BDD\u5931\u8D25\uFF1A{message}",
  "toast.forkRequiresOpen": "\u8BF7\u5148\u6253\u5F00\u539F\u4F1A\u8BDD\u5B8C\u6210\u8FC1\u79FB\uFF0C\u518D\u521B\u5EFA\u5206\u652F",
  "toast.openForkSource": "\u6253\u5F00\u539F\u4F1A\u8BDD",
  "sessions.count.one": "{n} \u4E2A\u4F1A\u8BDD",
  "sessions.count.other": "{n} \u4E2A\u4F1A\u8BDD",
  "actions.workspace.aria": "\u5DE5\u4F5C\u533A\u201C{name}\u201D\u7684\u64CD\u4F5C",
  "actions.session.aria": "\u4F1A\u8BDD\u201C{name}\u201D\u7684\u64CD\u4F5C",
  "actions.archive": "\u5F52\u6863\u4F1A\u8BDD",
  "actions.unarchive": "\u53D6\u6D88\u5F52\u6863",
  "actions.pin": "\u7F6E\u9876\u4F1A\u8BDD",
  "actions.unpin": "\u53D6\u6D88\u7F6E\u9876",
  "actions.newSession": "\u65B0\u4F1A\u8BDD",
  "actions.newSession.aria": "\u5728\u201C{name}\u201D\u4E2D\u65B0\u5EFA\u4F1A\u8BDD",
  "status.running": "\u8FDB\u884C\u4E2D",
  "status.subagentsRunning.one": "{n} \u4E2A\u5B50\u667A\u80FD\u4F53\u8FD0\u884C\u4E2D",
  "status.subagentsRunning.other": "{n} \u4E2A\u5B50\u667A\u80FD\u4F53\u8FD0\u884C\u4E2D",
  "status.idle": "\u7A7A\u95F2",
  "status.waitingApproval": "\u7B49\u5F85\u5BA1\u6279",
  "status.planReview": "\u8BA1\u5212\u5F85\u5BA1",
  "status.waitingAnswer": "\u7B49\u5F85\u56DE\u7B54",
  "status.compact.approval": "\u5F85\u5BA1\u6279",
  "status.compact.planReview": "\u8BA1\u5212\u5F85\u5BA1",
  "status.compact.answer": "\u5F85\u56DE\u7B54",
  "status.unread": "\u672A\u8BFB",
  "status.failed": "\u8FD0\u884C\u51FA\u9519",
  "menu.markRead": "\u6807\u4E3A\u5DF2\u8BFB",
  "menu.markUnread": "\u6807\u4E3A\u672A\u8BFB",
  "toast.readingFailed": "\u672A\u80FD\u786E\u8BA4\u9605\u8BFB\u72B6\u6001\uFF0C\u8BF7\u91CD\u8BD5",
  "hover.created": "\u521B\u5EFA\u4E8E {time}",
  "hover.copied": "\u5DF2\u590D\u5236",
  "date.ymd": "{y}\u5E74{m}\u6708{d}\u65E5",
  "time.now": "\u521A\u521A",
  "time.minutes": "{n}\u5206\u949F",
  "time.hours": "{n}\u5C0F\u65F6",
  "time.days": "{n}\u5929",
  "time.months": "{n}\u4E2A\u6708",
  "time.years": "{n}\u5E74",
  "time.ago": "{t}\u524D"
};
var en = {
  "defaultWorkspace.failed": "Unable to create default workspace. Use Choose workspace to select a folder.",
  "draft.workspaceRequired": "Choose a workspace first.",
  "draft.initializationFailed": "Could not fill the draft. Please try again shortly.",
  "group.ungrouped": "Ungrouped",
  "session.new": "New Session",
  "session.untitled": "Untitled",
  "shortcut.noSession": "Select a session first",
  "shortcut.closeDialog": "Close the open dialog first",
  "shortcut.closePanel": "Close the open panel to return to the session",
  "shortcut.archivedReading": "Archived sessions have no unread reminders",
  "shortcut.toggleRead": "Toggle read/unread",
  "shortcut.readingUnavailable": "Reading state is unavailable. Reload the page to reconnect.",
  "shortcut.noPicker": "Directory picker unavailable",
  "shortcut.directoryBusy": "Selecting or adding a workspace",
  "shortcut.noCompletedTurn": "This session has no completed turn",
  "shortcut.forkFailed": "Could not fork the session. Try again.",
  "section.workspaces": "Workspaces",
  "section.sessions": "Sessions",
  "section.issues": "Issues",
  "issues.openCount": "{n} open",
  "issues.empty": "No open issues",
  "issues.noRepo": "This workspace has no GitHub repository",
  "issues.unavailable": "gh is unavailable; issues cannot be read",
  "issues.failed": "Reading issues failed",
  "issues.noBody": "This issue has no description",
  "issues.refresh": "Refresh issues",
  "issues.labelsMenu": "Labels",
  "issues.labelsExcluded": "{n} excluded",
  "issues.labelsSelectAll": "Select all",
  "issues.boundToCurrent": "Bound to current session",
  "issues.prompt": "Please handle issue #{n}",
  "issues.refreshing": "Refreshing\u2026",
  "issues.allLabels": "All",
  "issues.filterLabel": "Filter by label",
  "issues.emptyLabel": "No issues with this label",
  "issues.viewAll": "View all {n}",
  "issues.bind": "Bind to current session",
  "issues.unbind": "Unbind",
  "issues.newSession": "New session",
  "issues.openInGitHub": "Open on GitHub",
  "issues.panel.none": "Select an issue to start or bind a session",
  "issues.panel.current": "Current session is bound to #{n}",
  "issues.panel.selected": "Selected #{n}; start a session or bind it",
  "issues.guide.description": "Open GitHub issues for this workspace, and start or bind a session",
  "switcher.all": "All",
  "switcher.more": "{n} more",
  "section.today": "Today",
  "section.needsYou": "Needs you",
  "viewOptions.label": "View options",
  "groupBy.label": "Group by",
  "groupBy.workspace": "WorkSpace",
  "groupBy.workspaceTree": "Workspace Tree",
  "groupBy.flat": "In one list",
  "groupBy.switcher": "Workspace switcher",
  "orderBy.label": "Order by",
  "orderBy.manual": "Manual",
  "orderBy.updated": "Last updated",
  "filterBy.label": "Filter sessions",
  "viewOptions.hideArchived": "Hide archived",
  "viewOptions.showArchived": "All conversations (show archived)",
  "viewOptions.onlyArchived": "Archived only",
  "sessions.expand": "Show {n} more sessions",
  "sessions.collapse": "Show less",
  "empty.none": "No sessions yet",
  "empty.noneArchived": "No archived sessions yet",
  "empty.viewOthers": "View other sessions",
  "empty.noMatches": "No matches",
  "workspace.add": "Add workspace",
  "search.sessions.aria": "Search sessions",
  "search.placeholder": "Search session names",
  "search.clear": "Clear search",
  "search.results.aria": "Search results",
  "search.pending": "Searching session history\u2026",
  "search.noMatches": "No matching sessions",
  "search.hasMore": "Showing the first {n} results. Narrow your search.",
  "menu.addWorkspace": "Add workspace\u2026",
  "picker.loading": "Loading workspaces\u2026",
  "picker.search": "Search workspaces",
  "picker.noResults": "No matching workspaces",
  "conflict.named": "A workspace named \u201C{name}\u201D already exists.",
  "folderError.title": "Couldn\u2019t open folder",
  "folderError.retry": "Choose again",
  "rename": "Rename",
  "workspace.changeIcon": "Change icon",
  "menu.appearance": "Icon and colour",
  "appearance.color": "Colour",
  "appearance.icon": "Icon",
  "appearance.customColor": "System colour picker",
  "appearance.search": "Search icons (English or Chinese)",
  "appearance.customIcon": "Custom icon or text",
  "appearance.noMatch": "No matching icons",
  "appearance.saveFailed": "Saving failed; try again",
  "menu.colorGroup": "Colour",
  "menu.iconGroup": "Icon",
  "menu.clearAppearance": "Clear appearance",
  "rename.workspace.title": "Rename workspace",
  "rename.session.title": "Rename session",
  "field.workspaceName": "Workspace name",
  "field.sessionName": "Session name",
  "delete.workspace": "Delete workspace",
  "delete.desc": "This removes \u201C{name}\u201D from the workspace list. The folder and session logs will be kept. Its sessions will appear under Ungrouped.",
  "delete.pending": "Deleting workspace\u2026",
  "menu.fork": "Fork session",
  "menu.archiveSession": "Archive session",
  "menu.unarchiveSession": "Unarchive session",
  "menu.archiveAllSessions": "Archive all sessions",
  "toast.workspaceSessionsArchived.one": "Archived {n} session",
  "toast.workspaceSessionsArchived.other": "Archived {n} sessions",
  "toast.workspaceSessionsArchivedFilter": ". You can ",
  "toast.workspaceSessionsActive.one": "{n} session is still running. Stop it and try again.",
  "toast.workspaceSessionsActive.other": "{n} sessions are still running. Stop them and try again.",
  "toast.workspaceSessionsArchiveFailed": "Archive failed. Try again later.",
  "menu.pinSession": "Pin session",
  "menu.unpinSession": "Unpin session",
  "menu.sessionId": "Copy Session ID",
  "toast.sessionIdCopied": "Session ID copied",
  "toast.sessionIdCopyFailed": "Copy failed. Try again.",
  "row.archived": "Archived",
  "row.pinned": "Pinned",
  "toast.archivedNotOpenable": "Archived sessions cannot be opened. Unarchive it to view.",
  "toast.archived": "Session archived. You can ",
  "toast.stoppedAndArchived": "Session stopped and archived. You can ",
  "archive.confirm.title": "Stop and archive this session?",
  "archive.confirm.desc": "\u201C{title}\u201D still has work in progress. Archiving stops it first; you can restore the session later from the \u201CAll conversations (show archived)\u201D filter in the sidebar, and the stopped work will not resume on its own.",
  "archive.confirm.activity": "Work that will be stopped",
  "archive.confirm.turn": "The turn in progress",
  "archive.confirm.subagents.one": "{n} running subagent: {names}",
  "archive.confirm.subagents.other": "{n} running subagents: {names}",
  "archive.confirm.jobs.one": "{n} background job: {names}",
  "archive.confirm.jobs.other": "{n} background jobs: {names}",
  "archive.confirm.schedules.one": "{n} scheduled reminder: {names}",
  "archive.confirm.schedules.other": "{n} scheduled reminders: {names}",
  "archive.confirm.other.one": "{n} other item of work ({kind})",
  "archive.confirm.other.other": "{n} other items of work ({kind})",
  "archive.confirm.listSeparator": ", ",
  "archive.confirm.action": "Stop and archive",
  "archive.confirm.pending": "Stopping and archiving\u2026",
  "toast.archivedUndo": "undo",
  "toast.archivedOr": " or ",
  "toast.archivedFilter": "filter archived sessions",
  "toast.pinFailed": "Pin failed. Try again later.",
  "toast.unpinFailed": "Unpin failed. Try again later.",
  "toast.createFailed": "New session failed: {message}",
  "toast.forkRequiresOpen": "Open the original session to complete migration before creating a branch.",
  "toast.openForkSource": "Open original session",
  "sessions.count.one": "{n} session",
  "sessions.count.other": "{n} sessions",
  "actions.workspace.aria": "Workspace actions for {name}",
  "actions.session.aria": "Session actions for {name}",
  "actions.archive": "Archive",
  "actions.unarchive": "Unarchive",
  "actions.pin": "Pin",
  "actions.unpin": "Unpin",
  "actions.newSession": "New session",
  "actions.newSession.aria": "New session in {name}",
  "status.running": "Running",
  "status.subagentsRunning.one": "{n} subagent running",
  "status.subagentsRunning.other": "{n} subagents running",
  "status.idle": "Idle",
  "status.waitingApproval": "Waiting for approval",
  "status.planReview": "Plan awaiting review",
  "status.waitingAnswer": "Waiting for answer",
  "status.compact.approval": "Approval",
  "status.compact.planReview": "Plan review",
  "status.compact.answer": "Answer",
  "status.unread": "Unread",
  "status.failed": "Run failed",
  "menu.markRead": "Mark as read",
  "menu.markUnread": "Mark as unread",
  "toast.readingFailed": "Could not confirm reading state. Try again.",
  "hover.created": "Created {time}",
  "hover.copied": "Copied",
  "date.ymd": "{y}-{m}-{d}",
  "time.now": "now",
  "time.minutes": "{n}min",
  "time.hours": "{n}h",
  "time.days": "{n}d",
  "time.months": "{n}mo",
  "time.years": "{n}y",
  "time.ago": "{t} ago"
};
var ja = {
  "defaultWorkspace.failed": "\u30C7\u30D5\u30A9\u30EB\u30C8\u306E\u30EF\u30FC\u30AF\u30B9\u30DA\u30FC\u30B9\u3092\u4F5C\u6210\u3067\u304D\u307E\u305B\u3093\u3002\u30EF\u30FC\u30AF\u30B9\u30DA\u30FC\u30B9\u3092\u9078\u629E\u3057\u3066\u30D5\u30A9\u30EB\u30C0\u30FC\u3092\u9078\u3093\u3067\u304F\u3060\u3055\u3044\u3002",
  "draft.workspaceRequired": "\u5148\u306B\u30EF\u30FC\u30AF\u30B9\u30DA\u30FC\u30B9\u3092\u9078\u629E\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
  "draft.initializationFailed": "\u4E0B\u66F8\u304D\u3092\u57CB\u3081\u8FBC\u3081\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u3057\u3070\u3089\u304F\u3057\u3066\u304B\u3089\u3082\u3046\u4E00\u5EA6\u304A\u8A66\u3057\u304F\u3060\u3055\u3044\u3002",
  "group.ungrouped": "\u30B0\u30EB\u30FC\u30D7\u306A\u3057",
  "session.new": "\u65B0\u3057\u3044\u30BB\u30C3\u30B7\u30E7\u30F3",
  "session.untitled": "\u7121\u984C",
  "shortcut.noSession": "\u5148\u306B\u30BB\u30C3\u30B7\u30E7\u30F3\u3092\u9078\u629E\u3057\u3066\u304F\u3060\u3055\u3044",
  "shortcut.closeDialog": "\u5148\u306B\u958B\u3044\u3066\u3044\u308B\u30C0\u30A4\u30A2\u30ED\u30B0\u3092\u9589\u3058\u3066\u304F\u3060\u3055\u3044",
  "shortcut.closePanel": "\u958B\u3044\u3066\u3044\u308B\u30D1\u30CD\u30EB\u3092\u9589\u3058\u3066\u30BB\u30C3\u30B7\u30E7\u30F3\u306B\u623B\u3063\u3066\u304F\u3060\u3055\u3044",
  "shortcut.archivedReading": "\u30A2\u30FC\u30AB\u30A4\u30D6\u6E08\u307F\u306E\u30BB\u30C3\u30B7\u30E7\u30F3\u306B\u306F\u672A\u8AAD\u306E\u901A\u77E5\u304C\u3042\u308A\u307E\u305B\u3093",
  "shortcut.toggleRead": "\u65E2\u8AAD\u30FB\u672A\u8AAD\u3092\u5207\u308A\u66FF\u3048",
  "shortcut.readingUnavailable": "\u73FE\u5728\u3001\u65E2\u8AAD\u72B6\u614B\u3092\u5909\u66F4\u3067\u304D\u307E\u305B\u3093\u3002\u30DA\u30FC\u30B8\u3092\u518D\u8AAD\u307F\u8FBC\u307F\u3057\u3066\u63A5\u7D9A\u3057\u76F4\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
  "shortcut.noPicker": "\u30C7\u30A3\u30EC\u30AF\u30C8\u30EA\u30D4\u30C3\u30AB\u30FC\u3092\u5229\u7528\u3067\u304D\u307E\u305B\u3093",
  "shortcut.directoryBusy": "\u30EF\u30FC\u30AF\u30B9\u30DA\u30FC\u30B9\u3092\u9078\u629E\u307E\u305F\u306F\u8FFD\u52A0\u3057\u3066\u3044\u307E\u3059",
  "shortcut.noCompletedTurn": "\u3053\u306E\u30BB\u30C3\u30B7\u30E7\u30F3\u306B\u306F\u5B8C\u4E86\u3057\u305F\u30BF\u30FC\u30F3\u304C\u3042\u308A\u307E\u305B\u3093",
  "shortcut.forkFailed": "\u30BB\u30C3\u30B7\u30E7\u30F3\u3092\u30D5\u30A9\u30FC\u30AF\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u3082\u3046\u4E00\u5EA6\u304A\u8A66\u3057\u304F\u3060\u3055\u3044\u3002",
  "section.workspaces": "\u30EF\u30FC\u30AF\u30B9\u30DA\u30FC\u30B9",
  "section.sessions": "\u30BB\u30C3\u30B7\u30E7\u30F3",
  "section.issues": "Issues",
  "issues.openCount": "open {n} \u4EF6",
  "issues.empty": "open \u306E issue \u306F\u3042\u308A\u307E\u305B\u3093",
  "issues.noRepo": "\u3053\u306E\u30EF\u30FC\u30AF\u30B9\u30DA\u30FC\u30B9\u306B GitHub \u30EA\u30DD\u30B8\u30C8\u30EA\u304C\u3042\u308A\u307E\u305B\u3093",
  "issues.unavailable": "gh \u3092\u5229\u7528\u3067\u304D\u306A\u3044\u305F\u3081 issue \u3092\u53D6\u5F97\u3067\u304D\u307E\u305B\u3093",
  "issues.failed": "issue \u306E\u53D6\u5F97\u306B\u5931\u6557\u3057\u307E\u3057\u305F",
  "issues.noBody": "\u3053\u306E issue \u306B\u306F\u8AAC\u660E\u304C\u3042\u308A\u307E\u305B\u3093",
  "issues.refresh": "issue \u3092\u66F4\u65B0",
  "issues.labelsMenu": "\u30E9\u30D9\u30EB",
  "issues.labelsExcluded": "{n} \u4EF6\u3092\u9664\u5916",
  "issues.labelsSelectAll": "\u3059\u3079\u3066\u9078\u629E",
  "issues.boundToCurrent": "\u73FE\u5728\u306E\u30BB\u30C3\u30B7\u30E7\u30F3\u306B\u30D0\u30A4\u30F3\u30C9\u6E08\u307F",
  "issues.prompt": "issue #{n} \u306B\u5BFE\u5FDC\u3057\u3066\u304F\u3060\u3055\u3044",
  "issues.refreshing": "\u66F4\u65B0\u4E2D\u2026",
  "issues.allLabels": "\u3059\u3079\u3066",
  "issues.filterLabel": "\u30E9\u30D9\u30EB\u3067\u7D5E\u308A\u8FBC\u3080",
  "issues.emptyLabel": "\u3053\u306E\u30E9\u30D9\u30EB\u306E issue \u306F\u3042\u308A\u307E\u305B\u3093",
  "issues.viewAll": "\u3059\u3079\u3066\u8868\u793A\uFF08{n} \u4EF6\uFF09",
  "issues.bind": "\u73FE\u5728\u306E\u30BB\u30C3\u30B7\u30E7\u30F3\u306B\u7D10\u4ED8\u3051",
  "issues.unbind": "\u7D10\u4ED8\u3051\u3092\u89E3\u9664",
  "issues.newSession": "\u65B0\u3057\u3044\u30BB\u30C3\u30B7\u30E7\u30F3",
  "issues.openInGitHub": "GitHub \u3067\u958B\u304F",
  "issues.panel.none": "issue \u3092\u9078\u3093\u3067\u30BB\u30C3\u30B7\u30E7\u30F3\u3092\u4F5C\u6210\u307E\u305F\u306F\u7D10\u4ED8\u3051",
  "issues.panel.current": "\u73FE\u5728\u306E\u30BB\u30C3\u30B7\u30E7\u30F3\u306F #{n} \u306B\u7D10\u4ED8\u3051\u6E08\u307F",
  "issues.panel.selected": "#{n} \u3092\u9078\u629E\u4E2D\u3002\u30BB\u30C3\u30B7\u30E7\u30F3\u3092\u958B\u59CB\u3059\u308B\u304B\u30D0\u30A4\u30F3\u30C9\u3067\u304D\u307E\u3059",
  "issues.guide.description": "\u3053\u306E\u30EF\u30FC\u30AF\u30B9\u30DA\u30FC\u30B9\u306E GitHub open issue \u3092\u8868\u793A\u3057\u3001\u30BB\u30C3\u30B7\u30E7\u30F3\u3092\u4F5C\u6210\u307E\u305F\u306F\u7D10\u4ED8\u3051\u307E\u3059",
  "switcher.all": "\u3059\u3079\u3066",
  "switcher.more": "\u4ED6 {n} \u4EF6",
  "section.today": "\u4ECA\u65E5",
  "section.needsYou": "\u5BFE\u5FDC\u5F85\u3061",
  "viewOptions.label": "\u8868\u793A\u30AA\u30D7\u30B7\u30E7\u30F3",
  "groupBy.label": "\u30B0\u30EB\u30FC\u30D7\u5316",
  "groupBy.workspace": "\u30EF\u30FC\u30AF\u30B9\u30DA\u30FC\u30B9",
  "groupBy.workspaceTree": "\u30EF\u30FC\u30AF\u30B9\u30DA\u30FC\u30B9\u30C4\u30EA\u30FC",
  "groupBy.flat": "1\u3064\u306E\u30EA\u30B9\u30C8",
  "groupBy.switcher": "\u30EF\u30FC\u30AF\u30B9\u30DA\u30FC\u30B9\u5207\u66FF",
  "orderBy.label": "\u4E26\u3073\u9806",
  "orderBy.manual": "\u624B\u52D5",
  "orderBy.updated": "\u6700\u7D42\u66F4\u65B0",
  "filterBy.label": "\u30BB\u30C3\u30B7\u30E7\u30F3\u3092\u7D5E\u308A\u8FBC\u3080",
  "viewOptions.hideArchived": "\u30A2\u30FC\u30AB\u30A4\u30D6\u3092\u975E\u8868\u793A",
  "viewOptions.showArchived": "\u3059\u3079\u3066\u306E\u4F1A\u8A71\uFF08\u30A2\u30FC\u30AB\u30A4\u30D6\u3092\u8868\u793A\uFF09",
  "viewOptions.onlyArchived": "\u30A2\u30FC\u30AB\u30A4\u30D6\u306E\u307F",
  "sessions.expand": "\u3055\u3089\u306B{n}\u4EF6\u306E\u30BB\u30C3\u30B7\u30E7\u30F3\u3092\u8868\u793A",
  "sessions.collapse": "\u6298\u308A\u305F\u305F\u3080",
  "empty.none": "\u30BB\u30C3\u30B7\u30E7\u30F3\u306F\u307E\u3060\u3042\u308A\u307E\u305B\u3093",
  "empty.noneArchived": "\u30A2\u30FC\u30AB\u30A4\u30D6\u3055\u308C\u305F\u30BB\u30C3\u30B7\u30E7\u30F3\u306F\u307E\u3060\u3042\u308A\u307E\u305B\u3093",
  "empty.viewOthers": "\u4ED6\u306E\u30BB\u30C3\u30B7\u30E7\u30F3\u3092\u8868\u793A",
  "empty.noMatches": "\u4E00\u81F4\u306A\u3057",
  "workspace.add": "\u30EF\u30FC\u30AF\u30B9\u30DA\u30FC\u30B9\u3092\u8FFD\u52A0",
  "search.sessions.aria": "\u30BB\u30C3\u30B7\u30E7\u30F3\u3092\u691C\u7D22",
  "search.placeholder": "\u30BB\u30C3\u30B7\u30E7\u30F3\u540D\u3092\u691C\u7D22",
  "search.clear": "\u691C\u7D22\u3092\u30AF\u30EA\u30A2",
  "search.results.aria": "\u691C\u7D22\u7D50\u679C",
  "search.pending": "\u30BB\u30C3\u30B7\u30E7\u30F3\u5C65\u6B74\u3092\u691C\u7D22\u4E2D\u2026",
  "search.noMatches": "\u4E00\u81F4\u3059\u308B\u30BB\u30C3\u30B7\u30E7\u30F3\u306F\u3042\u308A\u307E\u305B\u3093",
  "search.hasMore": "\u6700\u521D\u306E{n}\u4EF6\u306E\u7D50\u679C\u3092\u8868\u793A\u3057\u3066\u3044\u307E\u3059\u3002\u691C\u7D22\u3092\u7D5E\u308A\u8FBC\u3093\u3067\u304F\u3060\u3055\u3044\u3002",
  "menu.addWorkspace": "\u30EF\u30FC\u30AF\u30B9\u30DA\u30FC\u30B9\u3092\u8FFD\u52A0\u2026",
  "picker.loading": "\u30EF\u30FC\u30AF\u30B9\u30DA\u30FC\u30B9\u3092\u8AAD\u307F\u8FBC\u307F\u4E2D\u2026",
  "picker.search": "\u30EF\u30FC\u30AF\u30B9\u30DA\u30FC\u30B9\u3092\u691C\u7D22",
  "picker.noResults": "\u4E00\u81F4\u3059\u308B\u30EF\u30FC\u30AF\u30B9\u30DA\u30FC\u30B9\u304C\u3042\u308A\u307E\u305B\u3093",
  "conflict.named": "\u300C{name}\u300D\u3068\u3044\u3046\u540D\u524D\u306E\u30EF\u30FC\u30AF\u30B9\u30DA\u30FC\u30B9\u306F\u65E2\u306B\u5B58\u5728\u3057\u307E\u3059\u3002",
  "folderError.title": "\u30D5\u30A9\u30EB\u30C0\u30FC\u3092\u958B\u3051\u307E\u305B\u3093\u3067\u3057\u305F",
  "folderError.retry": "\u9078\u3073\u76F4\u3059",
  "rename": "\u540D\u524D\u3092\u5909\u66F4",
  "workspace.changeIcon": "\u30A2\u30A4\u30B3\u30F3\u3092\u5909\u66F4",
  "menu.appearance": "\u30A2\u30A4\u30B3\u30F3\u3068\u8272",
  "appearance.color": "\u8272",
  "appearance.icon": "\u30A2\u30A4\u30B3\u30F3",
  "appearance.customColor": "\u30B7\u30B9\u30C6\u30E0\u30AB\u30E9\u30FC\u30D4\u30C3\u30AB\u30FC",
  "appearance.search": "\u30A2\u30A4\u30B3\u30F3\u3092\u691C\u7D22\uFF08\u65E5\u672C\u8A9E\u30FB\u82F1\u8A9E\uFF09",
  "appearance.customIcon": "\u30AB\u30B9\u30BF\u30E0\u30A2\u30A4\u30B3\u30F3\u307E\u305F\u306F\u6587\u5B57",
  "appearance.noMatch": "\u4E00\u81F4\u3059\u308B\u30A2\u30A4\u30B3\u30F3\u304C\u3042\u308A\u307E\u305B\u3093",
  "appearance.saveFailed": "\u4FDD\u5B58\u306B\u5931\u6557\u3057\u307E\u3057\u305F\u3002\u518D\u8A66\u884C\u3057\u3066\u304F\u3060\u3055\u3044",
  "menu.colorGroup": "\u8272",
  "menu.iconGroup": "\u30A2\u30A4\u30B3\u30F3",
  "menu.clearAppearance": "\u5916\u89B3\u3092\u30AF\u30EA\u30A2",
  "rename.workspace.title": "\u30EF\u30FC\u30AF\u30B9\u30DA\u30FC\u30B9\u540D\u3092\u5909\u66F4",
  "rename.session.title": "\u30BB\u30C3\u30B7\u30E7\u30F3\u540D\u3092\u5909\u66F4",
  "field.workspaceName": "\u30EF\u30FC\u30AF\u30B9\u30DA\u30FC\u30B9\u540D",
  "field.sessionName": "\u30BB\u30C3\u30B7\u30E7\u30F3\u540D",
  "delete.workspace": "\u30EF\u30FC\u30AF\u30B9\u30DA\u30FC\u30B9\u3092\u524A\u9664",
  "delete.desc": "\u300C{name}\u300D\u3092\u30EF\u30FC\u30AF\u30B9\u30DA\u30FC\u30B9\u4E00\u89A7\u304B\u3089\u524A\u9664\u3057\u307E\u3059\u3002\u30D5\u30A9\u30EB\u30C0\u3068\u30BB\u30C3\u30B7\u30E7\u30F3\u30ED\u30B0\u306F\u4FDD\u6301\u3055\u308C\u307E\u3059\u3002\u3053\u306E\u30EF\u30FC\u30AF\u30B9\u30DA\u30FC\u30B9\u306E\u30BB\u30C3\u30B7\u30E7\u30F3\u306F\u300C\u672A\u5206\u985E\u300D\u306B\u8868\u793A\u3055\u308C\u307E\u3059\u3002",
  "delete.pending": "\u30EF\u30FC\u30AF\u30B9\u30DA\u30FC\u30B9\u3092\u524A\u9664\u4E2D\u2026",
  "menu.fork": "\u30BB\u30C3\u30B7\u30E7\u30F3\u3092\u30D5\u30A9\u30FC\u30AF",
  "menu.archiveSession": "\u30BB\u30C3\u30B7\u30E7\u30F3\u3092\u30A2\u30FC\u30AB\u30A4\u30D6",
  "menu.unarchiveSession": "\u30BB\u30C3\u30B7\u30E7\u30F3\u306E\u30A2\u30FC\u30AB\u30A4\u30D6\u3092\u89E3\u9664",
  "menu.archiveAllSessions": "\u3059\u3079\u3066\u306E\u30BB\u30C3\u30B7\u30E7\u30F3\u3092\u30A2\u30FC\u30AB\u30A4\u30D6",
  "toast.workspaceSessionsArchived.one": "{n} \u4EF6\u306E\u30BB\u30C3\u30B7\u30E7\u30F3\u3092\u30A2\u30FC\u30AB\u30A4\u30D6\u3057\u307E\u3057\u305F",
  "toast.workspaceSessionsArchived.other": "{n} \u4EF6\u306E\u30BB\u30C3\u30B7\u30E7\u30F3\u3092\u30A2\u30FC\u30AB\u30A4\u30D6\u3057\u307E\u3057\u305F",
  "toast.workspaceSessionsArchivedFilter": "\u3002",
  "toast.workspaceSessionsActive.one": "{n} \u4EF6\u306E\u30BB\u30C3\u30B7\u30E7\u30F3\u304C\u5B9F\u884C\u4E2D\u3067\u3059\u3002\u505C\u6B62\u3057\u3066\u304B\u3089\u3082\u3046\u4E00\u5EA6\u304A\u8A66\u3057\u304F\u3060\u3055\u3044\u3002",
  "toast.workspaceSessionsActive.other": "{n} \u4EF6\u306E\u30BB\u30C3\u30B7\u30E7\u30F3\u304C\u5B9F\u884C\u4E2D\u3067\u3059\u3002\u505C\u6B62\u3057\u3066\u304B\u3089\u3082\u3046\u4E00\u5EA6\u304A\u8A66\u3057\u304F\u3060\u3055\u3044\u3002",
  "toast.workspaceSessionsArchiveFailed": "\u30A2\u30FC\u30AB\u30A4\u30D6\u306B\u5931\u6557\u3057\u307E\u3057\u305F\u3002\u5F8C\u3067\u3082\u3046\u4E00\u5EA6\u304A\u8A66\u3057\u304F\u3060\u3055\u3044\u3002",
  "menu.pinSession": "\u30BB\u30C3\u30B7\u30E7\u30F3\u3092\u30D4\u30F3\u7559\u3081",
  "menu.unpinSession": "\u30BB\u30C3\u30B7\u30E7\u30F3\u306E\u30D4\u30F3\u7559\u3081\u3092\u89E3\u9664",
  "menu.sessionId": "\u30BB\u30C3\u30B7\u30E7\u30F3ID\u3092\u30B3\u30D4\u30FC",
  "toast.sessionIdCopied": "\u30BB\u30C3\u30B7\u30E7\u30F3ID\u3092\u30B3\u30D4\u30FC\u3057\u307E\u3057\u305F",
  "toast.sessionIdCopyFailed": "\u30B3\u30D4\u30FC\u306B\u5931\u6557\u3057\u307E\u3057\u305F\u3002\u3082\u3046\u4E00\u5EA6\u304A\u8A66\u3057\u304F\u3060\u3055\u3044\u3002",
  "row.archived": "\u30A2\u30FC\u30AB\u30A4\u30D6\u6E08\u307F",
  "row.pinned": "\u30D4\u30F3\u7559\u3081\u6E08\u307F",
  "toast.archivedNotOpenable": "\u30A2\u30FC\u30AB\u30A4\u30D6\u6E08\u307F\u30BB\u30C3\u30B7\u30E7\u30F3\u306F\u958B\u3051\u307E\u305B\u3093\u3002\u30A2\u30FC\u30AB\u30A4\u30D6\u3092\u89E3\u9664\u3057\u3066\u8868\u793A\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
  "toast.archived": "\u30BB\u30C3\u30B7\u30E7\u30F3\u3092\u30A2\u30FC\u30AB\u30A4\u30D6\u3057\u307E\u3057\u305F\u3002",
  "toast.stoppedAndArchived": "\u30BB\u30C3\u30B7\u30E7\u30F3\u3092\u505C\u6B62\u3057\u3066\u30A2\u30FC\u30AB\u30A4\u30D6\u3057\u307E\u3057\u305F\u3002",
  "archive.confirm.title": "\u3053\u306E\u30BB\u30C3\u30B7\u30E7\u30F3\u3092\u505C\u6B62\u3057\u3066\u30A2\u30FC\u30AB\u30A4\u30D6\u3057\u307E\u3059\u304B\uFF1F",
  "archive.confirm.desc": "\u300C{title}\u300D\u306B\u306F\u9032\u884C\u4E2D\u306E\u4F5C\u696D\u304C\u3042\u308A\u307E\u3059\u3002\u30A2\u30FC\u30AB\u30A4\u30D6\u3059\u308B\u3068\u307E\u305A\u505C\u6B62\u3055\u308C\u307E\u3059\u3002\u30BB\u30C3\u30B7\u30E7\u30F3\u306F\u5F8C\u304B\u3089\u30B5\u30A4\u30C9\u30D0\u30FC\u306E\u300C\u3059\u3079\u3066\u306E\u4F1A\u8A71\uFF08\u30A2\u30FC\u30AB\u30A4\u30D6\u3092\u8868\u793A\uFF09\u300D\u30D5\u30A3\u30EB\u30BF\u30FC\u3067\u5FA9\u5143\u3067\u304D\u307E\u3059\u304C\u3001\u505C\u6B62\u3055\u308C\u305F\u4F5C\u696D\u306F\u81EA\u52D5\u7684\u306B\u518D\u958B\u3055\u308C\u307E\u305B\u3093\u3002",
  "archive.confirm.activity": "\u505C\u6B62\u3055\u308C\u308B\u4F5C\u696D",
  "archive.confirm.turn": "\u9032\u884C\u4E2D\u306E\u30BF\u30FC\u30F3",
  "archive.confirm.subagents.one": "\u5B9F\u884C\u4E2D\u306E\u30B5\u30D6\u30A8\u30FC\u30B8\u30A7\u30F3\u30C8 {n} \u4EF6: {names}",
  "archive.confirm.subagents.other": "\u5B9F\u884C\u4E2D\u306E\u30B5\u30D6\u30A8\u30FC\u30B8\u30A7\u30F3\u30C8 {n} \u4EF6: {names}",
  "archive.confirm.jobs.one": "\u30D0\u30C3\u30AF\u30B0\u30E9\u30A6\u30F3\u30C9\u30B8\u30E7\u30D6 {n} \u4EF6: {names}",
  "archive.confirm.jobs.other": "\u30D0\u30C3\u30AF\u30B0\u30E9\u30A6\u30F3\u30C9\u30B8\u30E7\u30D6 {n} \u4EF6: {names}",
  "archive.confirm.schedules.one": "\u30B9\u30B1\u30B8\u30E5\u30FC\u30EB\u3055\u308C\u305F\u30EA\u30DE\u30A4\u30F3\u30C0\u30FC {n} \u4EF6: {names}",
  "archive.confirm.schedules.other": "\u30B9\u30B1\u30B8\u30E5\u30FC\u30EB\u3055\u308C\u305F\u30EA\u30DE\u30A4\u30F3\u30C0\u30FC {n} \u4EF6: {names}",
  "archive.confirm.other.one": "\u305D\u306E\u4ED6\u306E\u4F5C\u696D {n} \u4EF6\uFF08{kind}\uFF09",
  "archive.confirm.other.other": "\u305D\u306E\u4ED6\u306E\u4F5C\u696D {n} \u4EF6\uFF08{kind}\uFF09",
  "archive.confirm.listSeparator": "\u3001",
  "archive.confirm.action": "\u505C\u6B62\u3057\u3066\u30A2\u30FC\u30AB\u30A4\u30D6",
  "archive.confirm.pending": "\u505C\u6B62\u3057\u3066\u30A2\u30FC\u30AB\u30A4\u30D6\u4E2D\u2026",
  "toast.archivedUndo": "\u5143\u306B\u623B\u3059",
  "toast.archivedOr": " \u307E\u305F\u306F ",
  "toast.archivedFilter": "\u30A2\u30FC\u30AB\u30A4\u30D6\u6E08\u307F\u30BB\u30C3\u30B7\u30E7\u30F3\u3092\u7D5E\u308A\u8FBC\u3080",
  "toast.pinFailed": "\u30D4\u30F3\u7559\u3081\u306B\u5931\u6557\u3057\u307E\u3057\u305F\u3002\u5F8C\u3067\u3082\u3046\u4E00\u5EA6\u304A\u8A66\u3057\u304F\u3060\u3055\u3044\u3002",
  "toast.unpinFailed": "\u30D4\u30F3\u7559\u3081\u306E\u89E3\u9664\u306B\u5931\u6557\u3057\u307E\u3057\u305F\u3002\u5F8C\u3067\u3082\u3046\u4E00\u5EA6\u304A\u8A66\u3057\u304F\u3060\u3055\u3044\u3002",
  "toast.createFailed": "\u65B0\u3057\u3044\u30BB\u30C3\u30B7\u30E7\u30F3\u306E\u4F5C\u6210\u306B\u5931\u6557\u3057\u307E\u3057\u305F: {message}",
  "toast.forkRequiresOpen": "\u30D6\u30E9\u30F3\u30C1\u3092\u4F5C\u6210\u3059\u308B\u524D\u306B\u3001\u79FB\u884C\u3092\u5B8C\u4E86\u3059\u308B\u305F\u3081\u5143\u306E\u30BB\u30C3\u30B7\u30E7\u30F3\u3092\u958B\u3044\u3066\u304F\u3060\u3055\u3044\u3002",
  "toast.openForkSource": "\u5143\u306E\u30BB\u30C3\u30B7\u30E7\u30F3\u3092\u958B\u304F",
  "sessions.count.one": "\u30BB\u30C3\u30B7\u30E7\u30F3 {n} \u4EF6",
  "sessions.count.other": "\u30BB\u30C3\u30B7\u30E7\u30F3 {n} \u4EF6",
  "actions.workspace.aria": "{name} \u306E\u30EF\u30FC\u30AF\u30B9\u30DA\u30FC\u30B9\u64CD\u4F5C",
  "actions.session.aria": "{name} \u306E\u30BB\u30C3\u30B7\u30E7\u30F3\u64CD\u4F5C",
  "actions.archive": "\u30A2\u30FC\u30AB\u30A4\u30D6",
  "actions.unarchive": "\u30A2\u30FC\u30AB\u30A4\u30D6\u3092\u89E3\u9664",
  "actions.pin": "\u30D4\u30F3\u7559\u3081",
  "actions.unpin": "\u30D4\u30F3\u7559\u3081\u3092\u89E3\u9664",
  "actions.newSession": "\u65B0\u3057\u3044\u30BB\u30C3\u30B7\u30E7\u30F3",
  "actions.newSession.aria": "{name} \u3067\u65B0\u3057\u3044\u30BB\u30C3\u30B7\u30E7\u30F3",
  "status.running": "\u5B9F\u884C\u4E2D",
  "status.subagentsRunning.one": "\u30B5\u30D6\u30A8\u30FC\u30B8\u30A7\u30F3\u30C8 {n} \u4EF6\u304C\u5B9F\u884C\u4E2D",
  "status.subagentsRunning.other": "\u30B5\u30D6\u30A8\u30FC\u30B8\u30A7\u30F3\u30C8 {n} \u4EF6\u304C\u5B9F\u884C\u4E2D",
  "status.idle": "\u5F85\u6A5F\u4E2D",
  "status.waitingApproval": "\u627F\u8A8D\u5F85\u3061",
  "status.planReview": "\u8A08\u753B\u306E\u30EC\u30D3\u30E5\u30FC\u5F85\u3061",
  "status.waitingAnswer": "\u56DE\u7B54\u5F85\u3061",
  "status.compact.approval": "\u627F\u8A8D",
  "status.compact.planReview": "\u8A08\u753B\u30EC\u30D3\u30E5\u30FC",
  "status.compact.answer": "\u56DE\u7B54",
  "status.unread": "\u672A\u8AAD",
  "status.failed": "\u5B9F\u884C\u30A8\u30E9\u30FC",
  "menu.markRead": "\u65E2\u8AAD\u306B\u3059\u308B",
  "menu.markUnread": "\u672A\u8AAD\u306B\u3059\u308B",
  "toast.readingFailed": "\u65E2\u8AAD\u72B6\u614B\u3092\u78BA\u8A8D\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u518D\u8A66\u884C\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
  "hover.created": "\u4F5C\u6210\u65E5\u6642 {time}",
  "hover.copied": "\u30B3\u30D4\u30FC\u3057\u307E\u3057\u305F",
  "date.ymd": "{y}-{m}-{d}",
  "time.now": "\u4ECA",
  "time.minutes": "{n}\u5206",
  "time.hours": "{n}\u6642\u9593",
  "time.days": "{n}\u65E5",
  "time.months": "{n}\u304B\u6708",
  "time.years": "{n}\u5E74",
  "time.ago": "{t}\u524D"
};
var es = {
  "defaultWorkspace.failed": "No se puede crear el espacio de trabajo predeterminado. Utilice Elegir espacio de trabajo para seleccionar una carpeta.",
  "draft.workspaceRequired": "Elija un espacio de trabajo primero.",
  "draft.initializationFailed": "No se pudo completar el borrador. Int\xE9ntelo de nuevo en breve.",
  "group.ungrouped": "Desagrupados",
  "session.new": "Nueva sesi\xF3n",
  "session.untitled": "Sin t\xEDtulo",
  "shortcut.noSession": "Seleccione una sesi\xF3n primero",
  "shortcut.closeDialog": "Cierre primero el cuadro de di\xE1logo abierto",
  "shortcut.closePanel": "Cierre el panel abierto para volver a la sesi\xF3n",
  "shortcut.archivedReading": "Las sesiones archivadas no tienen avisos de no le\xEDdo",
  "shortcut.toggleRead": "Alternar le\xEDdo/no le\xEDdo",
  "shortcut.readingUnavailable": "El estado de lectura no est\xE1 disponible. Recarga la p\xE1gina para volver a conectarte.",
  "shortcut.noPicker": "Selector de directorio no disponible",
  "shortcut.directoryBusy": "Seleccionar o agregar un espacio de trabajo",
  "shortcut.noCompletedTurn": "Esta sesi\xF3n no tiene turno completo",
  "shortcut.forkFailed": "No se pudo bifurcar la sesi\xF3n. Intentar otra vez.",
  "section.workspaces": "Espacios de trabajo",
  "section.sessions": "Sesiones",
  "section.issues": "Issues",
  "issues.openCount": "{n} abiertos",
  "issues.empty": "No hay issues abiertos",
  "issues.noRepo": "Este espacio de trabajo no tiene repositorio de GitHub",
  "issues.unavailable": "gh no est\xE1 disponible; no se pueden leer los issues",
  "issues.failed": "No se pudieron leer los issues",
  "issues.noBody": "Este issue no tiene descripci\xF3n",
  "issues.refresh": "Actualizar issues",
  "issues.labelsMenu": "Etiquetas",
  "issues.labelsExcluded": "{n} excluidas",
  "issues.labelsSelectAll": "Seleccionar todo",
  "issues.boundToCurrent": "Vinculado a la sesi\xF3n actual",
  "issues.prompt": "Gestiona el issue #{n}",
  "issues.refreshing": "Actualizando\u2026",
  "issues.allLabels": "Todos",
  "issues.filterLabel": "Filtrar por etiqueta",
  "issues.emptyLabel": "No hay issues con esta etiqueta",
  "issues.viewAll": "Ver todos ({n})",
  "issues.bind": "Vincular a la sesi\xF3n actual",
  "issues.unbind": "Desvincular",
  "issues.newSession": "Nueva sesi\xF3n",
  "issues.openInGitHub": "Abrir en GitHub",
  "issues.panel.none": "Selecciona un issue para crear o vincular una sesi\xF3n",
  "issues.panel.current": "La sesi\xF3n actual est\xE1 vinculada a #{n}",
  "issues.panel.selected": "Seleccionado #{n}; inicia una sesi\xF3n o vinc\xFAlalo",
  "issues.guide.description": "Consulta los issues abiertos de GitHub de este espacio y crea o vincula una sesi\xF3n",
  "switcher.all": "Todo",
  "switcher.more": "{n} m\xE1s",
  "section.today": "Hoy",
  "section.needsYou": "Te necesita",
  "viewOptions.label": "Ver opciones",
  "groupBy.label": "Agrupar por",
  "groupBy.workspace": "Espacio de trabajo",
  "groupBy.workspaceTree": "\xC1rbol del espacio de trabajo",
  "groupBy.flat": "en una lista",
  "groupBy.switcher": "Selector de espacios",
  "orderBy.label": "Ordenar por",
  "orderBy.manual": "manuales",
  "orderBy.updated": "\xDAltima actualizaci\xF3n",
  "filterBy.label": "Filtrar sesiones",
  "viewOptions.hideArchived": "Ocultar archivado",
  "viewOptions.showArchived": "Todas las conversaciones (mostrar archivadas)",
  "viewOptions.onlyArchived": "S\xF3lo archivado",
  "sessions.expand": "Mostrar {n} m\xE1s sesiones",
  "sessions.collapse": "Mostrar menos",
  "empty.none": "A\xFAn no hay sesiones",
  "empty.noneArchived": "A\xFAn no hay sesiones archivadas",
  "empty.viewOthers": "Ver otras sesiones",
  "empty.noMatches": "No hay coincidencias",
  "workspace.add": "Agregar espacio de trabajo",
  "search.sessions.aria": "Buscar sesiones",
  "search.placeholder": "Buscar nombres de sesiones",
  "search.clear": "Borrar b\xFAsqueda",
  "search.results.aria": "Resultados de la b\xFAsqueda",
  "search.pending": "Buscando el historial de sesiones\u2026",
  "search.noMatches": "No hay sesiones coincidentes",
  "search.hasMore": "Mostrando los primeros resultados de {n}. Limita tu b\xFAsqueda.",
  "menu.addWorkspace": "Agregar espacio de trabajo\u2026",
  "picker.loading": "Cargando espacios de trabajo\u2026",
  "picker.search": "Buscar espacios de trabajo",
  "picker.noResults": "No se encontraron espacios de trabajo",
  "conflict.named": 'Ya existe un espacio de trabajo denominado "{name}".',
  "folderError.title": "No se pudo abrir la carpeta",
  "folderError.retry": "Elige de nuevo",
  "rename": "Cambiar nombre",
  "workspace.changeIcon": "Cambiar icono",
  "menu.appearance": "Icono y color",
  "appearance.color": "Color",
  "appearance.icon": "Icono",
  "appearance.customColor": "Selector de color del sistema",
  "appearance.search": "Buscar iconos (ingl\xE9s o chino)",
  "appearance.customIcon": "Icono o texto personalizado",
  "appearance.noMatch": "No hay iconos coincidentes",
  "appearance.saveFailed": "Error al guardar; int\xE9ntalo de nuevo",
  "menu.colorGroup": "Color",
  "menu.iconGroup": "Icono",
  "menu.clearAppearance": "Quitar apariencia",
  "rename.workspace.title": "Cambiar nombre del espacio de trabajo",
  "rename.session.title": "Cambiar nombre de sesi\xF3n",
  "field.workspaceName": "Nombre del espacio de trabajo",
  "field.sessionName": "Nombre de la sesi\xF3n",
  "delete.workspace": "Eliminar espacio de trabajo",
  "delete.desc": 'Esto elimina "{name}" de la lista de espacios de trabajo. Se conservar\xE1n los registros de carpetas y sesiones. Sus sesiones aparecer\xE1n en Desagrupadas.',
  "delete.pending": "Eliminando espacio de trabajo\u2026",
  "menu.fork": "Crear una bifurcaci\xF3n de la sesi\xF3n",
  "menu.archiveSession": "Sesi\xF3n de archivo",
  "menu.unarchiveSession": "Desarchivar sesi\xF3n",
  "menu.archiveAllSessions": "Archivar todas las sesiones",
  "toast.workspaceSessionsArchived.one": "Se archiv\xF3 {n} sesi\xF3n",
  "toast.workspaceSessionsArchived.other": "Se archivaron {n} sesiones",
  "toast.workspaceSessionsArchivedFilter": ". Puedes ",
  "toast.workspaceSessionsActive.one": "{n} sesi\xF3n sigue en ejecuci\xF3n. Detenla e int\xE9ntalo de nuevo.",
  "toast.workspaceSessionsActive.other": "{n} sesiones siguen en ejecuci\xF3n. Detenlas e int\xE9ntalo de nuevo.",
  "toast.workspaceSessionsArchiveFailed": "No se pudo archivar. Int\xE9ntalo de nuevo m\xE1s tarde.",
  "menu.pinSession": "Fijar sesi\xF3n",
  "menu.unpinSession": "Desfijar sesi\xF3n",
  "menu.sessionId": "Copiar ID de sesi\xF3n",
  "toast.sessionIdCopied": "ID de sesi\xF3n copiada",
  "toast.sessionIdCopyFailed": "La copia fall\xF3. Intentar otra vez.",
  "row.archived": "Archivado",
  "row.pinned": "Fijado",
  "toast.archivedNotOpenable": "Las sesiones archivadas no se pueden abrir. Desarchivarlo para verlo.",
  "toast.archived": "Sesi\xF3n archivada. tu puedes ",
  "toast.stoppedAndArchived": "Sesi\xF3n detenida y archivada. tu puedes ",
  "archive.confirm.title": "\xBFDetener y archivar esta sesi\xF3n?",
  "archive.confirm.desc": "\u201C{title}\u201D todav\xEDa tiene trabajo en progreso. Archivarlo lo detiene primero; puedes restaurar la sesi\xF3n m\xE1s tarde desde el filtro \u201CTodas las conversaciones (mostrar archivadas)\u201D en la barra lateral, y el trabajo detenido no se reanudar\xE1 por s\xED solo.",
  "archive.confirm.activity": "Trabajo que ser\xE1 detenido",
  "archive.confirm.turn": "El turno en curso",
  "archive.confirm.subagents.one": "{n} ejecutando subagente: {names}",
  "archive.confirm.subagents.other": "{n} ejecutando subagentes: {names}",
  "archive.confirm.jobs.one": "Trabajo en segundo plano {n}: {names}",
  "archive.confirm.jobs.other": "Trabajos en segundo plano {n}: {names}",
  "archive.confirm.schedules.one": "Recordatorio programado {n}: {names}",
  "archive.confirm.schedules.other": "{n} recordatorios programados: {names}",
  "archive.confirm.other.one": "{n} otro elemento de trabajo ({kind})",
  "archive.confirm.other.other": "{n} otros elementos de trabajo ({kind})",
  "archive.confirm.listSeparator": ", ",
  "archive.confirm.action": "Detener y archivar",
  "archive.confirm.pending": "Deteniendo y archivando\u2026",
  "toast.archivedUndo": "deshacer",
  "toast.archivedOr": " o ",
  "toast.archivedFilter": "filtrar sesiones archivadas",
  "toast.pinFailed": "No se pudo fijar. Int\xE9ntalo de nuevo m\xE1s tarde.",
  "toast.unpinFailed": "No se pudo desfijar. Int\xE9ntalo de nuevo m\xE1s tarde.",
  "toast.createFailed": "Nueva sesi\xF3n fall\xF3: {message}",
  "toast.forkRequiresOpen": "Abra la sesi\xF3n original para completar la migraci\xF3n antes de crear una rama.",
  "toast.openForkSource": "Abrir sesi\xF3n original",
  "sessions.count.one": "Sesi\xF3n {n}",
  "sessions.count.other": "Sesiones {n}",
  "actions.workspace.aria": "Acciones del espacio de trabajo para {name}",
  "actions.session.aria": "Acciones de sesi\xF3n para {name}",
  "actions.archive": "Archivo",
  "actions.unarchive": "Desarchivar",
  "actions.pin": "Fijar",
  "actions.unpin": "Desfijar",
  "actions.newSession": "Nueva sesi\xF3n",
  "actions.newSession.aria": "Nueva sesi\xF3n en {name}",
  "status.running": "corriendo",
  "status.subagentsRunning.one": "Subagente {n} ejecut\xE1ndose",
  "status.subagentsRunning.other": "Subagentes {n} ejecut\xE1ndose",
  "status.idle": "inactivo",
  "status.waitingApproval": "Esperando aprobaci\xF3n",
  "status.planReview": "Plan pendiente de revisi\xF3n",
  "status.waitingAnswer": "esperando respuesta",
  "status.compact.approval": "Aprobaci\xF3n",
  "status.compact.planReview": "Revisi\xF3n del plan",
  "status.compact.answer": "respuesta",
  "status.unread": "No le\xEDdo",
  "status.failed": "La ejecuci\xF3n ha fallado",
  "menu.markRead": "Marcar como le\xEDdo",
  "menu.markUnread": "Marcar como no le\xEDdo",
  "toast.readingFailed": "No se pudo confirmar el estado de lectura. Int\xE9ntalo de nuevo.",
  "hover.created": "Creado {time}",
  "hover.copied": "Copiado",
  "date.ymd": "{y}-{m}-{d}",
  "time.now": "ahora",
  "time.minutes": "{n}min",
  "time.hours": "{n}h",
  "time.days": "{n}d",
  "time.months": "{n}mo",
  "time.years": "{n}y",
  "time.ago": "Hace {t}"
};
var fr = {
  "defaultWorkspace.failed": "Impossible de cr\xE9er un espace de travail par d\xE9faut. Utilisez Choisir un espace de travail pour s\xE9lectionner un dossier.",
  "draft.workspaceRequired": "Choisissez d'abord un espace de travail.",
  "draft.initializationFailed": "Impossible de remplir le projet. Veuillez r\xE9essayer sous peu.",
  "group.ungrouped": "Non group\xE9",
  "session.new": "Nouvelle s\xE9ance",
  "session.untitled": "Sans titre",
  "shortcut.noSession": "S\xE9lectionnez d'abord une session",
  "shortcut.closeDialog": "Fermez d'abord la bo\xEEte de dialogue ouverte",
  "shortcut.closePanel": "Fermez le panneau ouvert pour revenir \xE0 la session",
  "shortcut.archivedReading": "Les sessions archiv\xE9es n'ont pas de rappel non lu",
  "shortcut.toggleRead": "Basculer lu/non lu",
  "shortcut.readingUnavailable": "Le statut de lecture est indisponible. Rechargez la page pour vous reconnecter.",
  "shortcut.noPicker": "S\xE9lecteur de r\xE9pertoire indisponible",
  "shortcut.directoryBusy": "S\xE9lection ou ajout d'un espace de travail",
  "shortcut.noCompletedTurn": "Cette session n'a pas de tour termin\xE9",
  "shortcut.forkFailed": "Impossible de bifurquer la session. Essayer \xE0 nouveau.",
  "section.workspaces": "Espaces de travail",
  "section.sessions": "S\xE9ances",
  "section.issues": "Issues",
  "issues.openCount": "{n} ouverts",
  "issues.empty": "Aucun issue ouvert",
  "issues.noRepo": "Cet espace de travail n'a pas de d\xE9p\xF4t GitHub",
  "issues.unavailable": "gh est indisponible ; impossible de lire les issues",
  "issues.failed": "\xC9chec de la lecture des issues",
  "issues.noBody": "Cet issue n'a pas de description",
  "issues.refresh": "Actualiser les issues",
  "issues.labelsMenu": "Labels",
  "issues.labelsExcluded": "{n} exclus",
  "issues.labelsSelectAll": "Tout s\xE9lectionner",
  "issues.boundToCurrent": "Li\xE9 \xE0 la session actuelle",
  "issues.prompt": "Veuillez traiter l'issue #{n}",
  "issues.refreshing": "Actualisation\u2026",
  "issues.allLabels": "Tous",
  "issues.filterLabel": "Filtrer par label",
  "issues.emptyLabel": "Aucun issue avec ce label",
  "issues.viewAll": "Tout afficher ({n})",
  "issues.bind": "Lier \xE0 la session actuelle",
  "issues.unbind": "D\xE9lier",
  "issues.newSession": "Nouvelle session",
  "issues.openInGitHub": "Ouvrir sur GitHub",
  "issues.panel.none": "S\xE9lectionnez un issue pour cr\xE9er ou lier une session",
  "issues.panel.current": "La session actuelle est li\xE9e \xE0 #{n}",
  "issues.panel.selected": "#{n} s\xE9lectionn\xE9 ; d\xE9marrez une session ou liez-la",
  "issues.guide.description": "Affichez les issues GitHub ouvertes de cet espace et cr\xE9ez ou liez une session",
  "switcher.all": "Tout",
  "switcher.more": "{n} de plus",
  "section.today": "Aujourd'hui",
  "section.needsYou": "\xC0 traiter",
  "viewOptions.label": "Afficher les options",
  "groupBy.label": "Regrouper par",
  "groupBy.workspace": "Espace de travail",
  "groupBy.workspaceTree": "Arborescence de l'espace de travail",
  "groupBy.flat": "Dans une liste",
  "groupBy.switcher": "S\xE9lecteur d'espaces",
  "orderBy.label": "Commander par",
  "orderBy.manual": "Manuel",
  "orderBy.updated": "Derni\xE8re mise \xE0 jour",
  "filterBy.label": "Filtrer les sessions",
  "viewOptions.hideArchived": "Masquer les archives",
  "viewOptions.showArchived": "Toutes les conversations (afficher les archives)",
  "viewOptions.onlyArchived": "Archiv\xE9 uniquement",
  "sessions.expand": "Afficher {n} plus de sessions",
  "sessions.collapse": "Afficher moins",
  "empty.none": "Aucune s\xE9ance pour l'instant",
  "empty.noneArchived": "Aucune session archiv\xE9e pour l'instant",
  "empty.viewOthers": "Voir les autres s\xE9ances",
  "empty.noMatches": "Aucune correspondance",
  "workspace.add": "Ajouter un espace de travail",
  "search.sessions.aria": "Rechercher des sessions",
  "search.placeholder": "Rechercher des noms de sessions",
  "search.clear": "Effacer la recherche",
  "search.results.aria": "R\xE9sultats de la recherche",
  "search.pending": "Recherche dans l'historique des sessions\u2026",
  "search.noMatches": "Aucune session correspondante",
  "search.hasMore": "Affichage des premiers r\xE9sultats {n}. Affinez votre recherche.",
  "menu.addWorkspace": "Ajouter un espace de travail\u2026",
  "picker.loading": "Chargement des espaces de travail\u2026",
  "picker.search": "Rechercher des espaces de travail",
  "picker.noResults": "Aucun espace de travail correspondant",
  "conflict.named": "Un espace de travail nomm\xE9 \xAB\xA0{name}\xA0\xBB existe d\xE9j\xE0.",
  "folderError.title": "Impossible d'ouvrir le dossier",
  "folderError.retry": "Choisir \xE0 nouveau",
  "rename": "Renommer",
  "workspace.changeIcon": "Changer l'ic\xF4ne",
  "menu.appearance": "Ic\xF4ne et couleur",
  "appearance.color": "Couleur",
  "appearance.icon": "Ic\xF4ne",
  "appearance.customColor": "S\xE9lecteur de couleur syst\xE8me",
  "appearance.search": "Rechercher des ic\xF4nes (fran\xE7ais ou anglais)",
  "appearance.customIcon": "Ic\xF4ne ou texte personnalis\xE9",
  "appearance.noMatch": "Aucune ic\xF4ne correspondante",
  "appearance.saveFailed": "\xC9chec de l'enregistrement ; r\xE9essayez",
  "menu.colorGroup": "Couleur",
  "menu.iconGroup": "Ic\xF4ne",
  "menu.clearAppearance": "Effacer l'apparence",
  "rename.workspace.title": "Renommer l'espace de travail",
  "rename.session.title": "Renommer la session",
  "field.workspaceName": "Nom de l'espace de travail",
  "field.sessionName": "Nom de la s\xE9ance",
  "delete.workspace": "Supprimer l'espace de travail",
  "delete.desc": "Cela supprime \xAB\xA0{name}\xA0\xBB de la liste des espaces de travail. Les journaux de dossiers et de sessions seront conserv\xE9s. Ses sessions appara\xEEtront sous Non group\xE9es.",
  "delete.pending": "Suppression de l'espace de travail\u2026",
  "menu.fork": "Cr\xE9er une branche de la session",
  "menu.archiveSession": "S\xE9ance d'archivage",
  "menu.unarchiveSession": "Session de d\xE9sarchivage",
  "menu.archiveAllSessions": "Archiver toutes les sessions",
  "toast.workspaceSessionsArchived.one": "{n} session archiv\xE9e",
  "toast.workspaceSessionsArchived.other": "{n} sessions archiv\xE9es",
  "toast.workspaceSessionsArchivedFilter": ". Vous pouvez ",
  "toast.workspaceSessionsActive.one": "{n} session est encore en cours. Arr\xEAtez-la puis r\xE9essayez.",
  "toast.workspaceSessionsActive.other": "{n} sessions sont encore en cours. Arr\xEAtez-les puis r\xE9essayez.",
  "toast.workspaceSessionsArchiveFailed": "L\u2019archivage a \xE9chou\xE9. R\xE9essayez plus tard.",
  "menu.pinSession": "\xC9pingler la session",
  "menu.unpinSession": "D\xE9s\xE9pingler la session",
  "menu.sessionId": "Copier l'ID de session",
  "toast.sessionIdCopied": "ID de session copi\xE9",
  "toast.sessionIdCopyFailed": "La copie a \xE9chou\xE9. Essayer \xE0 nouveau.",
  "row.archived": "Archiv\xE9",
  "row.pinned": "\xC9pingl\xE9",
  "toast.archivedNotOpenable": "Les sessions archiv\xE9es ne peuvent pas \xEAtre ouvertes. D\xE9sarchivez-le pour le visualiser.",
  "toast.archived": "S\xE9ance archiv\xE9e. Vous pouvez ",
  "toast.stoppedAndArchived": "Session arr\xEAt\xE9e et archiv\xE9e. Vous pouvez ",
  "archive.confirm.title": "Arr\xEAter et archiver cette session\xA0?",
  "archive.confirm.desc": "\xAB\xA0{title}\xA0\xBB a encore des travaux en cours. L'archivage l'arr\xEAte en premier\xA0; vous pouvez restaurer la session plus tard \xE0 partir du filtre \xAB Toutes les conversations (afficher les archives) \xBB dans la barre lat\xE9rale, et le travail arr\xEAt\xE9 ne reprendra pas de lui-m\xEAme.",
  "archive.confirm.activity": "Travaux qui seront arr\xEAt\xE9s",
  "archive.confirm.turn": "Le tour en cours",
  "archive.confirm.subagents.one": "Sous-agent en cours d'ex\xE9cution {n}\xA0: {names}",
  "archive.confirm.subagents.other": "{n} ex\xE9cutant des sous-agents\xA0: {names}",
  "archive.confirm.jobs.one": "Travail en arri\xE8re-plan {n}\xA0: {names}",
  "archive.confirm.jobs.other": "Travaux en arri\xE8re-plan {n}\xA0: {names}",
  "archive.confirm.schedules.one": "Rappel programm\xE9 {n}\xA0: {names}",
  "archive.confirm.schedules.other": "Rappels programm\xE9s {n}\xA0: {names}",
  "archive.confirm.other.one": "{n} autre \xE9l\xE9ment de travail ({kind})",
  "archive.confirm.other.other": "{n} autres \xE9l\xE9ments de travail ({kind})",
  "archive.confirm.listSeparator": ", ",
  "archive.confirm.action": "Arr\xEAter et archiver",
  "archive.confirm.pending": "Arr\xEAt et archivage\u2026",
  "toast.archivedUndo": "annuler",
  "toast.archivedOr": " ou ",
  "toast.archivedFilter": "filtrer les sessions archiv\xE9es",
  "toast.pinFailed": "L\u2019\xE9pinglage a \xE9chou\xE9. R\xE9essayez plus tard.",
  "toast.unpinFailed": "Impossible de d\xE9s\xE9pingler. R\xE9essayez plus tard.",
  "toast.createFailed": "\xC9chec de la nouvelle session\xA0: {message}",
  "toast.forkRequiresOpen": "Ouvrez la session d'origine pour terminer la migration avant de cr\xE9er une branche.",
  "toast.openForkSource": "Ouvrir la session originale",
  "sessions.count.one": "S\xE9ance {n}",
  "sessions.count.other": "S\xE9ances {n}",
  "actions.workspace.aria": "Actions de l'espace de travail pour {name}",
  "actions.session.aria": "Actions de session pour {name}",
  "actions.archive": "Archiver",
  "actions.unarchive": "D\xE9sarchiver",
  "actions.pin": "\xC9pingler",
  "actions.unpin": "D\xE9s\xE9pingler",
  "actions.newSession": "Nouvelle s\xE9ance",
  "actions.newSession.aria": "Nouvelle s\xE9ance dans {name}",
  "status.running": "Courir",
  "status.subagentsRunning.one": "Sous-agent {n} en cours d'ex\xE9cution",
  "status.subagentsRunning.other": "Sous-agents {n} en cours d'ex\xE9cution",
  "status.idle": "Inactif",
  "status.waitingApproval": "En attente d'approbation",
  "status.planReview": "Plan en attente d'examen",
  "status.waitingAnswer": "En attente de r\xE9ponse",
  "status.compact.approval": "Approbation",
  "status.compact.planReview": "R\xE9vision des plans",
  "status.compact.answer": "R\xE9ponse",
  "status.unread": "Non lu",
  "status.failed": "\xC9chec de l\u2019ex\xE9cution",
  "menu.markRead": "Marquer comme lu",
  "menu.markUnread": "Marquer comme non lu",
  "toast.readingFailed": "Impossible de confirmer le statut de lecture. R\xE9essayez.",
  "hover.created": "Cr\xE9\xE9 {time}",
  "hover.copied": "Copi\xE9",
  "date.ymd": "{y}-{m}-{d}",
  "time.now": "maintenant",
  "time.minutes": "{n}min",
  "time.hours": "{n}h",
  "time.days": "{n}d",
  "time.months": "{n}mo",
  "time.years": "{n}y",
  "time.ago": "Il y a {t}"
};
var de = {
  "defaultWorkspace.failed": "Der Standardarbeitsbereich kann nicht erstellt werden. Verwenden Sie \u201EArbeitsbereich ausw\xE4hlen\u201C, um einen Ordner auszuw\xE4hlen.",
  "draft.workspaceRequired": "W\xE4hlen Sie zun\xE4chst einen Arbeitsbereich.",
  "draft.initializationFailed": "Der Entwurf konnte nicht ausgef\xFCllt werden. Bitte versuchen Sie es in K\xFCrze noch einmal.",
  "group.ungrouped": "Nicht gruppiert",
  "session.new": "Neue Sitzung",
  "session.untitled": "Ohne Titel",
  "shortcut.noSession": "W\xE4hlen Sie zun\xE4chst eine Sitzung aus",
  "shortcut.closeDialog": "Schlie\xDFen Sie zuerst den ge\xF6ffneten Dialog",
  "shortcut.closePanel": "Schlie\xDFen Sie das ge\xF6ffnete Panel, um zur Sitzung zur\xFCckzukehren",
  "shortcut.archivedReading": "Archivierte Sitzungen haben keine Ungelesen-Hinweise",
  "shortcut.toggleRead": "Gelesen/ungelesen umschalten",
  "shortcut.readingUnavailable": "Der Lesestatus ist nicht verf\xFCgbar. Lade die Seite neu, um die Verbindung wiederherzustellen.",
  "shortcut.noPicker": "Verzeichnisauswahl nicht verf\xFCgbar",
  "shortcut.directoryBusy": "Ausw\xE4hlen oder Hinzuf\xFCgen eines Arbeitsbereichs",
  "shortcut.noCompletedTurn": "Diese Sitzung hat keine abgeschlossene Runde",
  "shortcut.forkFailed": "Die Sitzung konnte nicht aufgeteilt werden. Versuchen Sie es erneut.",
  "section.workspaces": "Arbeitsbereiche",
  "section.sessions": "Sitzungen",
  "section.issues": "Issues",
  "issues.openCount": "{n} offen",
  "issues.empty": "Keine offenen Issues",
  "issues.noRepo": "Dieser Arbeitsbereich hat kein GitHub-Repository",
  "issues.unavailable": "gh ist nicht verf\xFCgbar; Issues k\xF6nnen nicht gelesen werden",
  "issues.failed": "Issues konnten nicht gelesen werden",
  "issues.noBody": "Dieses Issue hat keine Beschreibung",
  "issues.refresh": "Issues aktualisieren",
  "issues.labelsMenu": "Labels",
  "issues.labelsExcluded": "{n} ausgeschlossen",
  "issues.labelsSelectAll": "Alle ausw\xE4hlen",
  "issues.boundToCurrent": "An aktuelle Session gebunden",
  "issues.prompt": "Bitte Issue #{n} bearbeiten",
  "issues.refreshing": "Wird aktualisiert\u2026",
  "issues.allLabels": "Alle",
  "issues.filterLabel": "Nach Label filtern",
  "issues.emptyLabel": "Keine Issues mit diesem Label",
  "issues.viewAll": "Alle {n} anzeigen",
  "issues.bind": "Mit aktueller Sitzung verkn\xFCpfen",
  "issues.unbind": "Verkn\xFCpfung l\xF6sen",
  "issues.newSession": "Neue Sitzung",
  "issues.openInGitHub": "Auf GitHub \xF6ffnen",
  "issues.panel.none": "W\xE4hlen Sie ein Issue, um eine Sitzung zu starten oder zu verkn\xFCpfen",
  "issues.panel.current": "Aktuelle Sitzung ist mit #{n} verkn\xFCpft",
  "issues.panel.selected": "#{n} ausgew\xE4hlt; Session starten oder binden",
  "issues.guide.description": "Offene GitHub-Issues dieses Arbeitsbereichs anzeigen und eine Sitzung starten oder verkn\xFCpfen",
  "switcher.all": "Alle",
  "switcher.more": "{n} weitere",
  "section.today": "Heute",
  "section.needsYou": "Braucht dich",
  "viewOptions.label": "Optionen anzeigen",
  "groupBy.label": "Gruppieren nach",
  "groupBy.workspace": "WorkSpace",
  "groupBy.workspaceTree": "Arbeitsbereichsbaum",
  "groupBy.flat": "In einer Liste",
  "groupBy.switcher": "Arbeitsbereichsauswahl",
  "orderBy.label": "Bestellen nach",
  "orderBy.manual": "Handbuch",
  "orderBy.updated": "Zuletzt aktualisiert",
  "filterBy.label": "Sitzungen filtern",
  "viewOptions.hideArchived": "Archiviert ausblenden",
  "viewOptions.showArchived": "Alle Gespr\xE4che (archiviert anzeigen)",
  "viewOptions.onlyArchived": "Nur archiviert",
  "sessions.expand": "Weitere Sitzungen anzeigen {n}",
  "sessions.collapse": "Weniger anzeigen",
  "empty.none": "Noch keine Sitzungen",
  "empty.noneArchived": "Noch keine archivierten Sitzungen",
  "empty.viewOthers": "Andere Sitzungen anzeigen",
  "empty.noMatches": "Keine \xDCbereinstimmungen",
  "workspace.add": "Arbeitsbereich hinzuf\xFCgen",
  "search.sessions.aria": "Sitzungen suchen",
  "search.placeholder": "Suchen Sie nach Sitzungsnamen",
  "search.clear": "Suche l\xF6schen",
  "search.results.aria": "Suchergebnisse",
  "search.pending": "Sitzungsverlauf wird durchsucht\u2026",
  "search.noMatches": "Keine passenden Sitzungen",
  "search.hasMore": "Zeigt die ersten {n}-Ergebnisse. Grenzen Sie Ihre Suche ein.",
  "menu.addWorkspace": "Arbeitsbereich hinzuf\xFCgen\u2026",
  "picker.loading": "Arbeitsbereiche werden geladen\u2026",
  "picker.search": "Arbeitsbereiche suchen",
  "picker.noResults": "Keine passenden Arbeitsbereiche",
  "conflict.named": "Ein Arbeitsbereich mit dem Namen \u201E{name}\u201C ist bereits vorhanden.",
  "folderError.title": "Der Ordner konnte nicht ge\xF6ffnet werden",
  "folderError.retry": "W\xE4hlen Sie erneut",
  "rename": "Umbenennen",
  "workspace.changeIcon": "Symbol \xE4ndern",
  "menu.appearance": "Symbol und Farbe",
  "appearance.color": "Farbe",
  "appearance.icon": "Symbol",
  "appearance.customColor": "System-Farbw\xE4hler",
  "appearance.search": "Symbole suchen (Deutsch oder Englisch)",
  "appearance.customIcon": "Eigenes Symbol oder Text",
  "appearance.noMatch": "Keine passenden Symbole",
  "appearance.saveFailed": "Speichern fehlgeschlagen; erneut versuchen",
  "menu.colorGroup": "Farbe",
  "menu.iconGroup": "Symbol",
  "menu.clearAppearance": "Darstellung entfernen",
  "rename.workspace.title": "Arbeitsbereich umbenennen",
  "rename.session.title": "Sitzung umbenennen",
  "field.workspaceName": "Name des Arbeitsbereichs",
  "field.sessionName": "Sitzungsname",
  "delete.workspace": "Arbeitsbereich l\xF6schen",
  "delete.desc": "Dadurch wird \u201E{name}\u201C aus der Arbeitsbereichsliste entfernt. Die Ordner- und Sitzungsprotokolle werden aufbewahrt. Seine Sitzungen werden unter \u201ENicht gruppiert\u201C angezeigt.",
  "delete.pending": "Arbeitsbereich wird gel\xF6scht\u2026",
  "menu.fork": "Sitzung abzweigen",
  "menu.archiveSession": "Archivsitzung",
  "menu.unarchiveSession": "Sitzung dearchivieren",
  "menu.archiveAllSessions": "Alle Sitzungen archivieren",
  "toast.workspaceSessionsArchived.one": "{n} Sitzung archiviert",
  "toast.workspaceSessionsArchived.other": "{n} Sitzungen archiviert",
  "toast.workspaceSessionsArchivedFilter": ". Du kannst ",
  "toast.workspaceSessionsActive.one": "{n} Sitzung l\xE4uft noch. Beende sie und versuche es erneut.",
  "toast.workspaceSessionsActive.other": "{n} Sitzungen laufen noch. Beende sie und versuche es erneut.",
  "toast.workspaceSessionsArchiveFailed": "Archivieren fehlgeschlagen. Versuchen Sie es sp\xE4ter erneut.",
  "menu.pinSession": "Sitzung anheften",
  "menu.unpinSession": "Sitzung l\xF6sen",
  "menu.sessionId": "Sitzungs-ID kopieren",
  "toast.sessionIdCopied": "Sitzungs-ID kopiert",
  "toast.sessionIdCopyFailed": "Der Kopiervorgang ist fehlgeschlagen. Versuchen Sie es erneut.",
  "row.archived": "Archiviert",
  "row.pinned": "Angepinnt",
  "toast.archivedNotOpenable": "Archivierte Sitzungen k\xF6nnen nicht ge\xF6ffnet werden. Entpacken Sie es zur Ansicht.",
  "toast.archived": "Sitzung archiviert. Du kannst ",
  "toast.stoppedAndArchived": "Sitzung gestoppt und archiviert. Du kannst ",
  "archive.confirm.title": "Diese Sitzung stoppen und archivieren?",
  "archive.confirm.desc": "\u201E{title}\u201C ist noch in Arbeit. Die Archivierung stoppt es zun\xE4chst; Sie k\xF6nnen die Sitzung sp\xE4ter \xFCber den Filter \u201EAlle Konversationen (archivierte anzeigen)\u201C in der Seitenleiste wiederherstellen, und die angehaltene Arbeit wird nicht von alleine fortgesetzt.",
  "archive.confirm.activity": "Arbeiten, die gestoppt werden",
  "archive.confirm.turn": "Die laufende Runde",
  "archive.confirm.subagents.one": "{n}, laufender Subagent: {names}",
  "archive.confirm.subagents.other": "{n}, auf dem Subagenten ausgef\xFChrt werden: {names}",
  "archive.confirm.jobs.one": "{n} Hintergrundjob: {names}",
  "archive.confirm.jobs.other": "{n} Hintergrundjobs: {names}",
  "archive.confirm.schedules.one": "{n} geplante Erinnerung: {names}",
  "archive.confirm.schedules.other": "{n} geplante Erinnerungen: {names}",
  "archive.confirm.other.one": "{n} sonstiger Arbeitsgegenstand ({kind})",
  "archive.confirm.other.other": "{n} sonstige Arbeiten ({kind})",
  "archive.confirm.listSeparator": ", ",
  "archive.confirm.action": "Stoppen und archivieren",
  "archive.confirm.pending": "Stoppen und archivieren\u2026",
  "toast.archivedUndo": "r\xFCckg\xE4ngig machen",
  "toast.archivedOr": " oder ",
  "toast.archivedFilter": "Archivierte Sitzungen filtern",
  "toast.pinFailed": "Anheften fehlgeschlagen. Versuchen Sie es sp\xE4ter erneut.",
  "toast.unpinFailed": "L\xF6sen fehlgeschlagen. Versuchen Sie es sp\xE4ter erneut.",
  "toast.createFailed": "Neue Sitzung fehlgeschlagen: {message}",
  "toast.forkRequiresOpen": "\xD6ffnen Sie die urspr\xFCngliche Sitzung, um die Migration abzuschlie\xDFen, bevor Sie einen Zweig erstellen.",
  "toast.openForkSource": "\xD6ffnen Sie die urspr\xFCngliche Sitzung",
  "sessions.count.one": "{n}-Sitzung",
  "sessions.count.other": "{n}-Sitzungen",
  "actions.workspace.aria": "Arbeitsbereichsaktionen f\xFCr {name}",
  "actions.session.aria": "Sitzungsaktionen f\xFCr {name}",
  "actions.archive": "Archiv",
  "actions.unarchive": "Dearchivieren",
  "actions.pin": "Anheften",
  "actions.unpin": "L\xF6sen",
  "actions.newSession": "Neue Sitzung",
  "actions.newSession.aria": "Neue Sitzung in {name}",
  "status.running": "Laufen",
  "status.subagentsRunning.one": "{n}-Subagent l\xE4uft",
  "status.subagentsRunning.other": "{n} Subagenten laufen",
  "status.idle": "Leerlauf",
  "status.waitingApproval": "Warten auf Genehmigung",
  "status.planReview": "Plan wartet auf \xDCberpr\xFCfung",
  "status.waitingAnswer": "Warte auf Antwort",
  "status.compact.approval": "Zustimmung",
  "status.compact.planReview": "Plan\xFCberpr\xFCfung",
  "status.compact.answer": "Antwort",
  "status.unread": "Ungelesen",
  "status.failed": "Ausf\xFChrung fehlgeschlagen",
  "menu.markRead": "Als gelesen markieren",
  "menu.markUnread": "Als ungelesen markieren",
  "toast.readingFailed": "Der Lesestatus konnte nicht best\xE4tigt werden. Versuche es erneut.",
  "hover.created": "Erstellt {time}",
  "hover.copied": "Kopiert",
  "date.ymd": "{y}-{m}-{d}",
  "time.now": "jetzt",
  "time.minutes": "{n}min",
  "time.hours": "{n}h",
  "time.days": "{n}d",
  "time.months": "{n}mo",
  "time.years": "{n}y",
  "time.ago": "Vor {t}"
};
var ru = {
  "defaultWorkspace.failed": "\u041D\u0435\u0432\u043E\u0437\u043C\u043E\u0436\u043D\u043E \u0441\u043E\u0437\u0434\u0430\u0442\u044C \u0440\u0430\u0431\u043E\u0447\u0443\u044E \u043E\u0431\u043B\u0430\u0441\u0442\u044C \u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E. \u0418\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0439\u0442\u0435 \xAB\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u0440\u0430\u0431\u043E\u0447\u0435\u0435 \u043F\u0440\u043E\u0441\u0442\u0440\u0430\u043D\u0441\u0442\u0432\u043E\xBB, \u0447\u0442\u043E\u0431\u044B \u0432\u044B\u0431\u0440\u0430\u0442\u044C \u043F\u0430\u043F\u043A\u0443.",
  "draft.workspaceRequired": "\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u0432\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0440\u0430\u0431\u043E\u0447\u0435\u0435 \u043C\u0435\u0441\u0442\u043E.",
  "draft.initializationFailed": "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u043F\u043E\u043B\u043D\u0438\u0442\u044C \u0447\u0435\u0440\u043D\u043E\u0432\u0438\u043A. \u041F\u043E\u0436\u0430\u043B\u0443\u0439\u0441\u0442\u0430, \u043F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435 \u043F\u043E\u043F\u044B\u0442\u043A\u0443 \u0432 \u0431\u043B\u0438\u0436\u0430\u0439\u0448\u0435\u0435 \u0432\u0440\u0435\u043C\u044F.",
  "group.ungrouped": "\u0420\u0430\u0437\u0433\u0440\u0443\u043F\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u043E",
  "session.new": "\u041D\u043E\u0432\u0430\u044F \u0441\u0435\u0441\u0441\u0438\u044F",
  "session.untitled": "\u0411\u0435\u0437 \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u044F",
  "shortcut.noSession": "\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u0432\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0441\u0435\u0430\u043D\u0441",
  "shortcut.closeDialog": "\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u0437\u0430\u043A\u0440\u043E\u0439\u0442\u0435 \u043E\u0442\u043A\u0440\u044B\u0442\u043E\u0435 \u0434\u0438\u0430\u043B\u043E\u0433\u043E\u0432\u043E\u0435 \u043E\u043A\u043D\u043E",
  "shortcut.closePanel": "\u0417\u0430\u043A\u0440\u043E\u0439\u0442\u0435 \u043E\u0442\u043A\u0440\u044B\u0442\u0443\u044E \u043F\u0430\u043D\u0435\u043B\u044C, \u0447\u0442\u043E\u0431\u044B \u0432\u0435\u0440\u043D\u0443\u0442\u044C\u0441\u044F \u043A \u0441\u0435\u0430\u043D\u0441\u0443",
  "shortcut.archivedReading": "\u0423 \u0430\u0440\u0445\u0438\u0432\u043D\u044B\u0445 \u0441\u0435\u0430\u043D\u0441\u043E\u0432 \u043D\u0435\u0442 \u043D\u0430\u043F\u043E\u043C\u0438\u043D\u0430\u043D\u0438\u0439 \u043E \u043D\u0435\u043F\u0440\u043E\u0447\u0438\u0442\u0430\u043D\u043D\u043E\u043C",
  "shortcut.toggleRead": "\u041F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043F\u0440\u043E\u0447\u0438\u0442\u0430\u043D\u043E/\u043D\u0435 \u043F\u0440\u043E\u0447\u0438\u0442\u0430\u043D\u043E",
  "shortcut.readingUnavailable": "\u0421\u0442\u0430\u0442\u0443\u0441 \u043F\u0440\u043E\u0447\u0442\u0435\u043D\u0438\u044F \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D. \u041F\u0435\u0440\u0435\u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u0435 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443 \u0434\u043B\u044F \u043F\u043E\u0432\u0442\u043E\u0440\u043D\u043E\u0433\u043E \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u044F.",
  "shortcut.noPicker": "\u0412\u044B\u0431\u043E\u0440 \u043A\u0430\u0442\u0430\u043B\u043E\u0433\u0430 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D.",
  "shortcut.directoryBusy": "\u0412\u044B\u0431\u043E\u0440 \u0438\u043B\u0438 \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \u0440\u0430\u0431\u043E\u0447\u0435\u0433\u043E \u043F\u0440\u043E\u0441\u0442\u0440\u0430\u043D\u0441\u0442\u0432\u0430",
  "shortcut.noCompletedTurn": "\u0412 \u044D\u0442\u043E\u0439 \u0441\u0435\u0441\u0441\u0438\u0438 \u043D\u0435\u0442 \u0437\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u043D\u044B\u0445 \u0445\u043E\u0434\u043E\u0432",
  "shortcut.forkFailed": "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0440\u0430\u0437\u0432\u0435\u0442\u0432\u0438\u0442\u044C \u0441\u0435\u0430\u043D\u0441. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \u0435\u0449\u0435 \u0440\u0430\u0437.",
  "section.workspaces": "\u0420\u0430\u0431\u043E\u0447\u0438\u0435 \u043F\u0440\u043E\u0441\u0442\u0440\u0430\u043D\u0441\u0442\u0432\u0430",
  "section.sessions": "\u0421\u0435\u0441\u0441\u0438\u0438",
  "section.issues": "Issues",
  "issues.openCount": "{n} \u043E\u0442\u043A\u0440\u044B\u0442\u043E",
  "issues.empty": "\u041D\u0435\u0442 \u043E\u0442\u043A\u0440\u044B\u0442\u044B\u0445 issues",
  "issues.noRepo": "\u0423 \u044D\u0442\u043E\u0433\u043E \u0440\u0430\u0431\u043E\u0447\u0435\u0433\u043E \u043F\u0440\u043E\u0441\u0442\u0440\u0430\u043D\u0441\u0442\u0432\u0430 \u043D\u0435\u0442 \u0440\u0435\u043F\u043E\u0437\u0438\u0442\u043E\u0440\u0438\u044F GitHub",
  "issues.unavailable": "gh \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D; \u043D\u0435\u0432\u043E\u0437\u043C\u043E\u0436\u043D\u043E \u043F\u0440\u043E\u0447\u0438\u0442\u0430\u0442\u044C issues",
  "issues.failed": "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u0440\u043E\u0447\u0438\u0442\u0430\u0442\u044C issues",
  "issues.noBody": "\u0423 \u044D\u0442\u043E\u0433\u043E issue \u043D\u0435\u0442 \u043E\u043F\u0438\u0441\u0430\u043D\u0438\u044F",
  "issues.refresh": "\u041E\u0431\u043D\u043E\u0432\u0438\u0442\u044C issues",
  "issues.labelsMenu": "\u041C\u0435\u0442\u043A\u0438",
  "issues.labelsExcluded": "\u0418\u0441\u043A\u043B\u044E\u0447\u0435\u043D\u043E: {n}",
  "issues.labelsSelectAll": "\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u0432\u0441\u0435",
  "issues.boundToCurrent": "\u041F\u0440\u0438\u0432\u044F\u0437\u0430\u043D\u043E \u043A \u0442\u0435\u043A\u0443\u0449\u0435\u0439 \u0441\u0435\u0441\u0441\u0438\u0438",
  "issues.prompt": "\u041F\u043E\u0436\u0430\u043B\u0443\u0439\u0441\u0442\u0430, \u043E\u0431\u0440\u0430\u0431\u043E\u0442\u0430\u0439\u0442\u0435 issue #{n}",
  "issues.refreshing": "\u041E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u0435\u2026",
  "issues.allLabels": "\u0412\u0441\u0435",
  "issues.filterLabel": "\u0424\u0438\u043B\u044C\u0442\u0440 \u043F\u043E \u043C\u0435\u0442\u043A\u0435",
  "issues.emptyLabel": "\u041D\u0435\u0442 issues \u0441 \u044D\u0442\u043E\u0439 \u043C\u0435\u0442\u043A\u043E\u0439",
  "issues.viewAll": "\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u0432\u0441\u0435 ({n})",
  "issues.bind": "\u041F\u0440\u0438\u0432\u044F\u0437\u0430\u0442\u044C \u043A \u0442\u0435\u043A\u0443\u0449\u0435\u0439 \u0441\u0435\u0441\u0441\u0438\u0438",
  "issues.unbind": "\u041E\u0442\u0432\u044F\u0437\u0430\u0442\u044C",
  "issues.newSession": "\u041D\u043E\u0432\u0430\u044F \u0441\u0435\u0441\u0441\u0438\u044F",
  "issues.openInGitHub": "\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u043D\u0430 GitHub",
  "issues.panel.none": "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 issue, \u0447\u0442\u043E\u0431\u044B \u0441\u043E\u0437\u0434\u0430\u0442\u044C \u0438\u043B\u0438 \u043F\u0440\u0438\u0432\u044F\u0437\u0430\u0442\u044C \u0441\u0435\u0441\u0441\u0438\u044E",
  "issues.panel.current": "\u0422\u0435\u043A\u0443\u0449\u0430\u044F \u0441\u0435\u0441\u0441\u0438\u044F \u043F\u0440\u0438\u0432\u044F\u0437\u0430\u043D\u0430 \u043A #{n}",
  "issues.panel.selected": "\u0412\u044B\u0431\u0440\u0430\u043D #{n}; \u0437\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u0435 \u0441\u0435\u0441\u0441\u0438\u044E \u0438\u043B\u0438 \u043F\u0440\u0438\u0432\u044F\u0436\u0438\u0442\u0435",
  "issues.guide.description": "\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u043E\u0442\u043A\u0440\u044B\u0442\u044B\u0435 issues GitHub \u044D\u0442\u043E\u0433\u043E \u043F\u0440\u043E\u0441\u0442\u0440\u0430\u043D\u0441\u0442\u0432\u0430 \u0438 \u0441\u043E\u0437\u0434\u0430\u0442\u044C \u0438\u043B\u0438 \u043F\u0440\u0438\u0432\u044F\u0437\u0430\u0442\u044C \u0441\u0435\u0441\u0441\u0438\u044E",
  "switcher.all": "\u0412\u0441\u0435",
  "switcher.more": "\u0435\u0449\u0451 {n}",
  "section.today": "\u0421\u0435\u0433\u043E\u0434\u043D\u044F",
  "section.needsYou": "\u041D\u0443\u0436\u0435\u043D \u043E\u0442\u0432\u0435\u0442",
  "viewOptions.label": "\u041F\u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u0432\u0430\u0440\u0438\u0430\u043D\u0442\u044B",
  "groupBy.label": "\u0413\u0440\u0443\u043F\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u043F\u043E",
  "groupBy.workspace": "\u0420\u0430\u0431\u043E\u0447\u0435\u0435 \u043F\u0440\u043E\u0441\u0442\u0440\u0430\u043D\u0441\u0442\u0432\u043E",
  "groupBy.workspaceTree": "\u0414\u0435\u0440\u0435\u0432\u043E \u0440\u0430\u0431\u043E\u0447\u0435\u0439 \u043E\u0431\u043B\u0430\u0441\u0442\u0438",
  "groupBy.flat": "\u0412 \u043E\u0434\u043D\u043E\u043C \u0441\u043F\u0438\u0441\u043A\u0435",
  "groupBy.switcher": "\u041F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0430\u0442\u0435\u043B\u044C \u043F\u0440\u043E\u0441\u0442\u0440\u0430\u043D\u0441\u0442\u0432",
  "orderBy.label": "\u0417\u0430\u043A\u0430\u0437\u0430\u0442\u044C \u043F\u043E",
  "orderBy.manual": "\u0420\u0443\u043A\u043E\u0432\u043E\u0434\u0441\u0442\u0432\u043E",
  "orderBy.updated": "\u041F\u043E\u0441\u043B\u0435\u0434\u043D\u0435\u0435 \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u0435",
  "filterBy.label": "\u0424\u0438\u043B\u044C\u0442\u0440\u043E\u0432\u0430\u0442\u044C \u0441\u0435\u0430\u043D\u0441\u044B",
  "viewOptions.hideArchived": "\u0421\u043A\u0440\u044B\u0442\u044C \u0432 \u0430\u0440\u0445\u0438\u0432\u0435",
  "viewOptions.showArchived": "\u0412\u0441\u0435 \u0440\u0430\u0437\u0433\u043E\u0432\u043E\u0440\u044B (\u043F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u0432 \u0430\u0440\u0445\u0438\u0432\u0435)",
  "viewOptions.onlyArchived": "\u0422\u043E\u043B\u044C\u043A\u043E \u0432 \u0430\u0440\u0445\u0438\u0432\u0435",
  "sessions.expand": "\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u0431\u043E\u043B\u044C\u0448\u0435 \u0441\u0435\u0430\u043D\u0441\u043E\u0432 {n}",
  "sessions.collapse": "\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u043C\u0435\u043D\u044C\u0448\u0435",
  "empty.none": "\u0421\u0435\u0430\u043D\u0441\u043E\u0432 \u043F\u043E\u043A\u0430 \u043D\u0435\u0442",
  "empty.noneArchived": "\u0410\u0440\u0445\u0438\u0432\u0438\u0440\u043E\u0432\u0430\u043D\u043D\u044B\u0445 \u0441\u0435\u0441\u0441\u0438\u0439 \u043F\u043E\u043A\u0430 \u043D\u0435\u0442",
  "empty.viewOthers": "\u041F\u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u0434\u0440\u0443\u0433\u0438\u0435 \u0441\u0435\u0441\u0441\u0438\u0438",
  "empty.noMatches": "\u041D\u0435\u0442 \u0441\u043E\u0432\u043F\u0430\u0434\u0435\u043D\u0438\u0439",
  "workspace.add": "\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u0440\u0430\u0431\u043E\u0447\u0443\u044E \u043E\u0431\u043B\u0430\u0441\u0442\u044C",
  "search.sessions.aria": "\u041F\u043E\u0438\u0441\u043A \u0441\u0435\u0430\u043D\u0441\u043E\u0432",
  "search.placeholder": "\u041F\u043E\u0438\u0441\u043A \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u0439 \u0441\u0435\u0430\u043D\u0441\u043E\u0432",
  "search.clear": "\u041E\u0447\u0438\u0441\u0442\u0438\u0442\u044C \u043F\u043E\u0438\u0441\u043A",
  "search.results.aria": "\u0420\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u044B \u043F\u043E\u0438\u0441\u043A\u0430",
  "search.pending": "\u041F\u043E\u0438\u0441\u043A \u0438\u0441\u0442\u043E\u0440\u0438\u0438 \u0441\u0435\u0430\u043D\u0441\u043E\u0432\u2026",
  "search.noMatches": "\u041D\u0435\u0442 \u043F\u043E\u0434\u0445\u043E\u0434\u044F\u0449\u0438\u0445 \u0441\u0435\u0430\u043D\u0441\u043E\u0432",
  "search.hasMore": "\u041F\u043E\u043A\u0430\u0437\u0430\u043D\u044B \u043F\u0435\u0440\u0432\u044B\u0435 \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u044B {n}. \u0421\u0443\u0437\u044C\u0442\u0435 \u043E\u0431\u043B\u0430\u0441\u0442\u044C \u043F\u043E\u0438\u0441\u043A\u0430.",
  "menu.addWorkspace": "\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u0440\u0430\u0431\u043E\u0447\u0435\u0435 \u043F\u0440\u043E\u0441\u0442\u0440\u0430\u043D\u0441\u0442\u0432\u043E\u2026",
  "picker.loading": "\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u0440\u0430\u0431\u043E\u0447\u0438\u0445 \u043E\u0431\u043B\u0430\u0441\u0442\u0435\u0439\u2026",
  "picker.search": "\u041F\u043E\u0438\u0441\u043A \u0440\u0430\u0431\u043E\u0447\u0438\u0445 \u043E\u0431\u043B\u0430\u0441\u0442\u0435\u0439",
  "picker.noResults": "\u041F\u043E\u0434\u0445\u043E\u0434\u044F\u0449\u0438\u0435 \u0440\u0430\u0431\u043E\u0447\u0438\u0435 \u043E\u0431\u043B\u0430\u0441\u0442\u0438 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u044B",
  "conflict.named": "\u0420\u0430\u0431\u043E\u0447\u0430\u044F \u043E\u0431\u043B\u0430\u0441\u0442\u044C \u0441 \u0438\u043C\u0435\u043D\u0435\u043C \xAB{name}\xBB \u0443\u0436\u0435 \u0441\u0443\u0449\u0435\u0441\u0442\u0432\u0443\u0435\u0442.",
  "folderError.title": "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u043F\u0430\u043F\u043A\u0443",
  "folderError.retry": "\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u0435\u0449\u0435 \u0440\u0430\u0437",
  "rename": "\u041F\u0435\u0440\u0435\u0438\u043C\u0435\u043D\u043E\u0432\u0430\u0442\u044C",
  "workspace.changeIcon": "\u0421\u043C\u0435\u043D\u0438\u0442\u044C \u0437\u043D\u0430\u0447\u043E\u043A",
  "menu.appearance": "\u0417\u043D\u0430\u0447\u043E\u043A \u0438 \u0446\u0432\u0435\u0442",
  "appearance.color": "\u0426\u0432\u0435\u0442",
  "appearance.icon": "\u0417\u043D\u0430\u0447\u043E\u043A",
  "appearance.customColor": "\u0421\u0438\u0441\u0442\u0435\u043C\u043D\u044B\u0439 \u0432\u044B\u0431\u043E\u0440 \u0446\u0432\u0435\u0442\u0430",
  "appearance.search": "\u041F\u043E\u0438\u0441\u043A \u0437\u043D\u0430\u0447\u043A\u043E\u0432 (\u0440\u0443\u0441\u0441\u043A\u0438\u0439 \u0438\u043B\u0438 \u0430\u043D\u0433\u043B\u0438\u0439\u0441\u043A\u0438\u0439)",
  "appearance.customIcon": "\u0421\u0432\u043E\u0439 \u0437\u043D\u0430\u0447\u043E\u043A \u0438\u043B\u0438 \u0442\u0435\u043A\u0441\u0442",
  "appearance.noMatch": "\u041D\u0435\u0442 \u043F\u043E\u0434\u0445\u043E\u0434\u044F\u0449\u0438\u0445 \u0437\u043D\u0430\u0447\u043A\u043E\u0432",
  "appearance.saveFailed": "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C; \u043F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435",
  "menu.colorGroup": "\u0426\u0432\u0435\u0442",
  "menu.iconGroup": "\u0417\u043D\u0430\u0447\u043E\u043A",
  "menu.clearAppearance": "\u041E\u0447\u0438\u0441\u0442\u0438\u0442\u044C \u043E\u0444\u043E\u0440\u043C\u043B\u0435\u043D\u0438\u0435",
  "rename.workspace.title": "\u041F\u0435\u0440\u0435\u0438\u043C\u0435\u043D\u043E\u0432\u0430\u0442\u044C \u0440\u0430\u0431\u043E\u0447\u0443\u044E \u043E\u0431\u043B\u0430\u0441\u0442\u044C",
  "rename.session.title": "\u041F\u0435\u0440\u0435\u0438\u043C\u0435\u043D\u043E\u0432\u0430\u0442\u044C \u0441\u0435\u0430\u043D\u0441",
  "field.workspaceName": "\u0418\u043C\u044F \u0440\u0430\u0431\u043E\u0447\u0435\u0439 \u043E\u0431\u043B\u0430\u0441\u0442\u0438",
  "field.sessionName": "\u0418\u043C\u044F \u0441\u0435\u0430\u043D\u0441\u0430",
  "delete.workspace": "\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u0440\u0430\u0431\u043E\u0447\u0443\u044E \u043E\u0431\u043B\u0430\u0441\u0442\u044C",
  "delete.desc": "\u042D\u0442\u043E \u0443\u0434\u0430\u043B\u0438\u0442 \xAB{name}\xBB \u0438\u0437 \u0441\u043F\u0438\u0441\u043A\u0430 \u0440\u0430\u0431\u043E\u0447\u0435\u0439 \u043E\u0431\u043B\u0430\u0441\u0442\u0438. \u0416\u0443\u0440\u043D\u0430\u043B\u044B \u043F\u0430\u043F\u043E\u043A \u0438 \u0441\u0435\u0430\u043D\u0441\u043E\u0432 \u0431\u0443\u0434\u0443\u0442 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u044B. \u0415\u0433\u043E \u0441\u0435\u0430\u043D\u0441\u044B \u043F\u043E\u044F\u0432\u044F\u0442\u0441\u044F \u0432 \u0440\u0430\u0437\u0434\u0435\u043B\u0435 \xAB\u0420\u0430\u0437\u0433\u0440\u0443\u043F\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u043E\xBB.",
  "delete.pending": "\u0423\u0434\u0430\u043B\u0435\u043D\u0438\u0435 \u0440\u0430\u0431\u043E\u0447\u0435\u0439 \u043E\u0431\u043B\u0430\u0441\u0442\u0438\u2026",
  "menu.fork": "\u0421\u043E\u0437\u0434\u0430\u0442\u044C \u043E\u0442\u0432\u0435\u0442\u0432\u043B\u0435\u043D\u0438\u0435 \u0441\u0435\u0430\u043D\u0441\u0430",
  "menu.archiveSession": "\u0410\u0440\u0445\u0438\u0432 \u0441\u0435\u0430\u043D\u0441\u0430",
  "menu.unarchiveSession": "\u0420\u0430\u0437\u0430\u0440\u0445\u0438\u0432\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0441\u0435\u0430\u043D\u0441",
  "menu.archiveAllSessions": "\u0410\u0440\u0445\u0438\u0432\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0432\u0441\u0435 \u0441\u0435\u0430\u043D\u0441\u044B",
  "toast.workspaceSessionsArchived.one": "\u0417\u0430\u0430\u0440\u0445\u0438\u0432\u0438\u0440\u043E\u0432\u0430\u043D\u043E \u0441\u0435\u0430\u043D\u0441\u043E\u0432: {n}",
  "toast.workspaceSessionsArchived.other": "\u0417\u0430\u0430\u0440\u0445\u0438\u0432\u0438\u0440\u043E\u0432\u0430\u043D\u043E \u0441\u0435\u0430\u043D\u0441\u043E\u0432: {n}",
  "toast.workspaceSessionsArchivedFilter": ". \u0412\u044B \u043C\u043E\u0436\u0435\u0442\u0435 ",
  "toast.workspaceSessionsActive.one": "\u0412\u044B\u043F\u043E\u043B\u043D\u044F\u0435\u0442\u0441\u044F \u0441\u0435\u0430\u043D\u0441\u043E\u0432: {n}. \u041E\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u0435 \u0438\u0445 \u0438 \u043F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435 \u043F\u043E\u043F\u044B\u0442\u043A\u0443.",
  "toast.workspaceSessionsActive.other": "\u0412\u044B\u043F\u043E\u043B\u043D\u044F\u0435\u0442\u0441\u044F \u0441\u0435\u0430\u043D\u0441\u043E\u0432: {n}. \u041E\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u0435 \u0438\u0445 \u0438 \u043F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435 \u043F\u043E\u043F\u044B\u0442\u043A\u0443.",
  "toast.workspaceSessionsArchiveFailed": "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0430\u0440\u0445\u0438\u0432\u0438\u0440\u043E\u0432\u0430\u0442\u044C. \u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435 \u043F\u043E\u043F\u044B\u0442\u043A\u0443 \u043F\u043E\u0437\u0436\u0435.",
  "menu.pinSession": "\u0417\u0430\u043A\u0440\u0435\u043F\u0438\u0442\u044C \u0441\u0435\u0430\u043D\u0441",
  "menu.unpinSession": "\u041E\u0442\u043A\u0440\u0435\u043F\u0438\u0442\u044C \u0441\u0435\u0430\u043D\u0441",
  "menu.sessionId": "\u041A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u0441\u0435\u0430\u043D\u0441\u0430",
  "toast.sessionIdCopied": "\u0418\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u0441\u0435\u0430\u043D\u0441\u0430 \u0441\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D.",
  "toast.sessionIdCopyFailed": "\u041A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u043D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \u0435\u0449\u0435 \u0440\u0430\u0437.",
  "row.archived": "\u0412 \u0430\u0440\u0445\u0438\u0432\u0435",
  "row.pinned": "\u0417\u0430\u043A\u0440\u0435\u043F\u043B\u0435\u043D\u043E",
  "toast.archivedNotOpenable": "\u0410\u0440\u0445\u0438\u0432\u0438\u0440\u043E\u0432\u0430\u043D\u043D\u044B\u0435 \u0441\u0435\u0430\u043D\u0441\u044B \u043D\u0435\u0432\u043E\u0437\u043C\u043E\u0436\u043D\u043E \u043E\u0442\u043A\u0440\u044B\u0442\u044C. \u0420\u0430\u0437\u0430\u0440\u0445\u0438\u0432\u0438\u0440\u0443\u0439\u0442\u0435 \u0435\u0433\u043E \u0434\u043B\u044F \u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440\u0430.",
  "toast.archived": "\u0421\u0435\u0441\u0441\u0438\u044F \u0437\u0430\u0430\u0440\u0445\u0438\u0432\u0438\u0440\u043E\u0432\u0430\u043D\u0430. \u0412\u044B \u043C\u043E\u0436\u0435\u0442\u0435 ",
  "toast.stoppedAndArchived": "\u0421\u0435\u0430\u043D\u0441 \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D \u0438 \u0437\u0430\u0430\u0440\u0445\u0438\u0432\u0438\u0440\u043E\u0432\u0430\u043D. \u0412\u044B \u043C\u043E\u0436\u0435\u0442\u0435 ",
  "archive.confirm.title": "\u041E\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C \u0438 \u0437\u0430\u0430\u0440\u0445\u0438\u0432\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u044D\u0442\u043E\u0442 \u0441\u0435\u0430\u043D\u0441?",
  "archive.confirm.desc": "\u041D\u0430\u0434 \xAB{title}\xBB \u0432\u0441\u0435 \u0435\u0449\u0435 \u0432\u0435\u0434\u0435\u0442\u0441\u044F \u0440\u0430\u0431\u043E\u0442\u0430. \u0410\u0440\u0445\u0438\u0432\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435 \u043E\u0441\u0442\u0430\u043D\u0430\u0432\u043B\u0438\u0432\u0430\u0435\u0442 \u0435\u0433\u043E \u043F\u0435\u0440\u0432\u044B\u043C; \u0432\u043E\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C \u0441\u0435\u0441\u0441\u0438\u044E \u043C\u043E\u0436\u043D\u043E \u043F\u043E\u0437\u0436\u0435 \u0438\u0437 \u0444\u0438\u043B\u044C\u0442\u0440\u0430 \xAB\u0412\u0441\u0435 \u0440\u0430\u0437\u0433\u043E\u0432\u043E\u0440\u044B (\u043F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u0432 \u0430\u0440\u0445\u0438\u0432\u0435)\xBB \u0432 \u0431\u043E\u043A\u043E\u0432\u043E\u0439 \u043F\u0430\u043D\u0435\u043B\u0438, \u043F\u0440\u0438 \u044D\u0442\u043E\u043C \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u043D\u0430\u044F \u0440\u0430\u0431\u043E\u0442\u0430 \u043D\u0435 \u0432\u043E\u0437\u043E\u0431\u043D\u043E\u0432\u0438\u0442\u0441\u044F \u0441\u0430\u043C\u0430 \u043F\u043E \u0441\u0435\u0431\u0435.",
  "archive.confirm.activity": "\u0420\u0430\u0431\u043E\u0442\u0430, \u043A\u043E\u0442\u043E\u0440\u0430\u044F \u0431\u0443\u0434\u0435\u0442 \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u0430",
  "archive.confirm.turn": "\u0422\u0435\u043A\u0443\u0449\u0438\u0439 \u0445\u043E\u0434",
  "archive.confirm.subagents.one": "{n} \u0440\u0430\u0431\u043E\u0442\u0430\u044E\u0449\u0438\u0439 \u0441\u0443\u0431\u0430\u0433\u0435\u043D\u0442: {names}",
  "archive.confirm.subagents.other": "{n} \u0440\u0430\u0431\u043E\u0442\u0430\u044E\u0449\u0438\u0435 \u0441\u0443\u0431\u0430\u0433\u0435\u043D\u0442\u044B: {names}",
  "archive.confirm.jobs.one": "{n} \u0444\u043E\u043D\u043E\u0432\u043E\u0435 \u0437\u0430\u0434\u0430\u043D\u0438\u0435: {names}",
  "archive.confirm.jobs.other": "{n} \u0444\u043E\u043D\u043E\u0432\u044B\u0435 \u0437\u0430\u0434\u0430\u043D\u0438\u044F: {names}",
  "archive.confirm.schedules.one": "\u0417\u0430\u043F\u043B\u0430\u043D\u0438\u0440\u043E\u0432\u0430\u043D\u043D\u043E\u0435 \u043D\u0430\u043F\u043E\u043C\u0438\u043D\u0430\u043D\u0438\u0435 {n}: {names}",
  "archive.confirm.schedules.other": "\u0417\u0430\u043F\u043B\u0430\u043D\u0438\u0440\u043E\u0432\u0430\u043D\u043D\u044B\u0435 \u043D\u0430\u043F\u043E\u043C\u0438\u043D\u0430\u043D\u0438\u044F {n}: {names}",
  "archive.confirm.other.one": "{n} \u0434\u0440\u0443\u0433\u043E\u0439 \u044D\u043B\u0435\u043C\u0435\u043D\u0442 \u0440\u0430\u0431\u043E\u0442\u044B ({kind})",
  "archive.confirm.other.other": "{n} \u043F\u0440\u043E\u0447\u0438\u0435 \u0440\u0430\u0431\u043E\u0442\u044B ({kind})",
  "archive.confirm.listSeparator": ", ",
  "archive.confirm.action": "\u041E\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C \u0438 \u0437\u0430\u0430\u0440\u0445\u0438\u0432\u0438\u0440\u043E\u0432\u0430\u0442\u044C",
  "archive.confirm.pending": "\u041E\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0430 \u0438 \u0430\u0440\u0445\u0438\u0432\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435\u2026",
  "toast.archivedUndo": "\u043E\u0442\u043C\u0435\u043D\u0438\u0442\u044C",
  "toast.archivedOr": " \u0438\u043B\u0438 ",
  "toast.archivedFilter": "\u0444\u0438\u043B\u044C\u0442\u0440\u043E\u0432\u0430\u0442\u044C \u0430\u0440\u0445\u0438\u0432\u0438\u0440\u043E\u0432\u0430\u043D\u043D\u044B\u0435 \u0441\u0435\u0430\u043D\u0441\u044B",
  "toast.pinFailed": "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u043A\u0440\u0435\u043F\u0438\u0442\u044C. \u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435 \u043F\u043E\u043F\u044B\u0442\u043A\u0443 \u043F\u043E\u0437\u0436\u0435.",
  "toast.unpinFailed": "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0442\u043A\u0440\u0435\u043F\u0438\u0442\u044C. \u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435 \u043F\u043E\u043F\u044B\u0442\u043A\u0443 \u043F\u043E\u0437\u0436\u0435.",
  "toast.createFailed": "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0441\u043E\u0437\u0434\u0430\u0442\u044C \u043D\u043E\u0432\u044B\u0439 \u0441\u0435\u0430\u043D\u0441: {message}.",
  "toast.forkRequiresOpen": "\u041E\u0442\u043A\u0440\u043E\u0439\u0442\u0435 \u0438\u0441\u0445\u043E\u0434\u043D\u044B\u0439 \u0441\u0435\u0430\u043D\u0441, \u0447\u0442\u043E\u0431\u044B \u0437\u0430\u0432\u0435\u0440\u0448\u0438\u0442\u044C \u043C\u0438\u0433\u0440\u0430\u0446\u0438\u044E, \u043F\u0440\u0435\u0436\u0434\u0435 \u0447\u0435\u043C \u0441\u043E\u0437\u0434\u0430\u0432\u0430\u0442\u044C \u0432\u0435\u0442\u043A\u0443.",
  "toast.openForkSource": "\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0438\u0441\u0445\u043E\u0434\u043D\u044B\u0439 \u0441\u0435\u0430\u043D\u0441",
  "sessions.count.one": "\u0421\u0435\u0430\u043D\u0441 {n}",
  "sessions.count.other": "\u0421\u0435\u0441\u0441\u0438\u0438 {n}",
  "actions.workspace.aria": "\u0414\u0435\u0439\u0441\u0442\u0432\u0438\u044F \u0440\u0430\u0431\u043E\u0447\u0435\u0439 \u043E\u0431\u043B\u0430\u0441\u0442\u0438 \u0434\u043B\u044F {name}",
  "actions.session.aria": "\u0414\u0435\u0439\u0441\u0442\u0432\u0438\u044F \u0441\u0435\u0430\u043D\u0441\u0430 \u0434\u043B\u044F {name}",
  "actions.archive": "\u0410\u0440\u0445\u0438\u0432",
  "actions.unarchive": "\u0420\u0430\u0437\u0430\u0440\u0445\u0438\u0432\u0438\u0440\u043E\u0432\u0430\u0442\u044C",
  "actions.pin": "\u0417\u0430\u043A\u0440\u0435\u043F\u0438\u0442\u044C",
  "actions.unpin": "\u041E\u0442\u043A\u0440\u0435\u043F\u0438\u0442\u044C",
  "actions.newSession": "\u041D\u043E\u0432\u0430\u044F \u0441\u0435\u0441\u0441\u0438\u044F",
  "actions.newSession.aria": "\u041D\u043E\u0432\u0430\u044F \u0441\u0435\u0441\u0441\u0438\u044F \u0432 {name}",
  "status.running": "\u0411\u0435\u0433",
  "status.subagentsRunning.one": "\u0421\u0443\u0431\u0430\u0433\u0435\u043D\u0442 {n} \u0440\u0430\u0431\u043E\u0442\u0430\u0435\u0442",
  "status.subagentsRunning.other": "\u0421\u0443\u0431\u0430\u0433\u0435\u043D\u0442\u044B {n} \u0440\u0430\u0431\u043E\u0442\u0430\u044E\u0442",
  "status.idle": "\u041F\u0440\u043E\u0441\u0442\u043E\u0439",
  "status.waitingApproval": "\u041E\u0436\u0438\u0434\u0430\u043D\u0438\u0435 \u043E\u0434\u043E\u0431\u0440\u0435\u043D\u0438\u044F",
  "status.planReview": "\u041F\u043B\u0430\u043D \u043E\u0436\u0438\u0434\u0430\u0435\u0442 \u0440\u0430\u0441\u0441\u043C\u043E\u0442\u0440\u0435\u043D\u0438\u044F",
  "status.waitingAnswer": "\u041E\u0436\u0438\u0434\u0430\u043D\u0438\u0435 \u043E\u0442\u0432\u0435\u0442\u0430",
  "status.compact.approval": "\u041E\u0434\u043E\u0431\u0440\u0435\u043D\u0438\u0435",
  "status.compact.planReview": "\u041E\u0431\u0437\u043E\u0440 \u043F\u043B\u0430\u043D\u0430",
  "status.compact.answer": "\u041E\u0442\u0432\u0435\u0442",
  "status.unread": "\u041D\u0435 \u043F\u0440\u043E\u0447\u0438\u0442\u0430\u043D\u043E",
  "status.failed": "\u041E\u0448\u0438\u0431\u043A\u0430 \u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D\u0438\u044F",
  "menu.markRead": "\u041E\u0442\u043C\u0435\u0442\u0438\u0442\u044C \u043A\u0430\u043A \u043F\u0440\u043E\u0447\u0438\u0442\u0430\u043D\u043D\u043E\u0435",
  "menu.markUnread": "\u041E\u0442\u043C\u0435\u0442\u0438\u0442\u044C \u043A\u0430\u043A \u043D\u0435\u043F\u0440\u043E\u0447\u0438\u0442\u0430\u043D\u043D\u043E\u0435",
  "toast.readingFailed": "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0434\u0438\u0442\u044C \u0441\u0442\u0430\u0442\u0443\u0441 \u043F\u0440\u043E\u0447\u0442\u0435\u043D\u0438\u044F. \u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435 \u043F\u043E\u043F\u044B\u0442\u043A\u0443.",
  "hover.created": "\u0421\u043E\u0437\u0434\u0430\u043D\u043E {time}",
  "hover.copied": "\u0421\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u043E",
  "date.ymd": "{y}-{m}-{d}",
  "time.now": "\u0441\u0435\u0439\u0447\u0430\u0441",
  "time.minutes": "{n}\u043C\u0438\u043D",
  "time.hours": "{n}h",
  "time.days": "{n}d",
  "time.months": "{n}mo",
  "time.years": "{n}y",
  "time.ago": "{t} \u043D\u0430\u0437\u0430\u0434"
};
var pt = {
  "defaultWorkspace.failed": "N\xE3o foi poss\xEDvel criar o espa\xE7o de trabalho padr\xE3o. Use Escolher espa\xE7o de trabalho para selecionar uma pasta.",
  "draft.workspaceRequired": "Escolha um espa\xE7o de trabalho primeiro.",
  "draft.initializationFailed": "N\xE3o foi poss\xEDvel preencher o rascunho. Por favor, tente novamente em breve.",
  "group.ungrouped": "Desagrupado",
  "session.new": "Nova sess\xE3o",
  "session.untitled": "Sem t\xEDtulo",
  "shortcut.noSession": "Selecione uma sess\xE3o primeiro",
  "shortcut.closeDialog": "Feche primeiro a caixa de di\xE1logo aberta",
  "shortcut.closePanel": "Feche o painel aberto para voltar \xE0 sess\xE3o",
  "shortcut.archivedReading": "Sess\xF5es arquivadas n\xE3o t\xEAm avisos de n\xE3o lido",
  "shortcut.toggleRead": "Alternar lido/n\xE3o lido",
  "shortcut.readingUnavailable": "O estado de leitura est\xE1 indispon\xEDvel. Recarregue a p\xE1gina para voltar a conectar.",
  "shortcut.noPicker": "Seletor de diret\xF3rio indispon\xEDvel",
  "shortcut.directoryBusy": "Selecionando ou adicionando um espa\xE7o de trabalho",
  "shortcut.noCompletedTurn": "Esta sess\xE3o n\xE3o tem turno conclu\xEDdo",
  "shortcut.forkFailed": "N\xE3o foi poss\xEDvel bifurcar a sess\xE3o. Tente novamente.",
  "section.workspaces": "Espa\xE7os de trabalho",
  "section.sessions": "Sess\xF5es",
  "section.issues": "Issues",
  "issues.openCount": "{n} abertos",
  "issues.empty": "Nenhum issue aberto",
  "issues.noRepo": "Este espa\xE7o de trabalho n\xE3o tem reposit\xF3rio do GitHub",
  "issues.unavailable": "gh indispon\xEDvel; n\xE3o \xE9 poss\xEDvel ler os issues",
  "issues.failed": "Falha ao ler os issues",
  "issues.noBody": "Este issue n\xE3o tem descri\xE7\xE3o",
  "issues.refresh": "Atualizar issues",
  "issues.labelsMenu": "R\xF3tulos",
  "issues.labelsExcluded": "{n} exclu\xEDdos",
  "issues.labelsSelectAll": "Selecionar tudo",
  "issues.boundToCurrent": "Vinculado \xE0 sess\xE3o atual",
  "issues.prompt": "Por favor, trate o issue #{n}",
  "issues.refreshing": "Atualizando\u2026",
  "issues.allLabels": "Todos",
  "issues.filterLabel": "Filtrar por r\xF3tulo",
  "issues.emptyLabel": "Nenhum issue com este r\xF3tulo",
  "issues.viewAll": "Ver todos ({n})",
  "issues.bind": "Vincular \xE0 sess\xE3o atual",
  "issues.unbind": "Desvincular",
  "issues.newSession": "Nova sess\xE3o",
  "issues.openInGitHub": "Abrir no GitHub",
  "issues.panel.none": "Selecione um issue para criar ou vincular uma sess\xE3o",
  "issues.panel.current": "A sess\xE3o atual est\xE1 vinculada a #{n}",
  "issues.panel.selected": "Selecionado #{n}; inicie uma sess\xE3o ou vincule",
  "issues.guide.description": "Veja os issues abertos do GitHub deste espa\xE7o e crie ou vincule uma sess\xE3o",
  "switcher.all": "Tudo",
  "switcher.more": "mais {n}",
  "section.today": "Hoje",
  "section.needsYou": "Precisa de voc\xEA",
  "viewOptions.label": "Ver op\xE7\xF5es",
  "groupBy.label": "Agrupar por",
  "groupBy.workspace": "Espa\xE7o de trabalho",
  "groupBy.workspaceTree": "\xC1rvore do espa\xE7o de trabalho",
  "groupBy.flat": "Em uma lista",
  "groupBy.switcher": "Seletor de espa\xE7os",
  "orderBy.label": "Encomendar por",
  "orderBy.manual": "Manuais",
  "orderBy.updated": "\xDAltima atualiza\xE7\xE3o",
  "filterBy.label": "Filtrar sess\xF5es",
  "viewOptions.hideArchived": "Ocultar arquivado",
  "viewOptions.showArchived": "Todas as conversas (mostrar arquivadas)",
  "viewOptions.onlyArchived": "Somente arquivado",
  "sessions.expand": "Mostrar mais {n} sess\xF5es",
  "sessions.collapse": "Mostrar menos",
  "empty.none": "Ainda n\xE3o h\xE1 sess\xF5es",
  "empty.noneArchived": "Ainda n\xE3o h\xE1 sess\xF5es arquivadas",
  "empty.viewOthers": "Ver outras sess\xF5es",
  "empty.noMatches": "Nenhuma correspond\xEAncia",
  "workspace.add": "Adicionar espa\xE7o de trabalho",
  "search.sessions.aria": "Buscar sess\xF5es",
  "search.placeholder": "Pesquisar nomes de sess\xF5es",
  "search.clear": "Limpar pesquisa",
  "search.results.aria": "Resultados da pesquisa",
  "search.pending": "Pesquisando hist\xF3rico da sess\xE3o\u2026",
  "search.noMatches": "Nenhuma sess\xE3o correspondente",
  "search.hasMore": "Mostrando os primeiros {n} resultados. Restrinja sua pesquisa.",
  "menu.addWorkspace": "Adicionar espa\xE7o de trabalho\u2026",
  "picker.loading": "Carregando \xE1reas de trabalho\u2026",
  "picker.search": "Buscar espa\xE7os de trabalho",
  "picker.noResults": "Nenhum espa\xE7o de trabalho correspondente",
  "conflict.named": "J\xE1 existe um espa\xE7o de trabalho chamado \u201C{name}\u201D.",
  "folderError.title": "N\xE3o foi poss\xEDvel abrir a pasta",
  "folderError.retry": "Escolha novamente",
  "rename": "Renomear",
  "workspace.changeIcon": "Alterar \xEDcone",
  "menu.appearance": "\xCDcone e cor",
  "appearance.color": "Cor",
  "appearance.icon": "\xCDcone",
  "appearance.customColor": "Seletor de cor do sistema",
  "appearance.search": "Pesquisar \xEDcones (portugu\xEAs ou ingl\xEAs)",
  "appearance.customIcon": "\xCDcone ou texto personalizado",
  "appearance.noMatch": "Nenhum \xEDcone correspondente",
  "appearance.saveFailed": "Falha ao salvar; tente novamente",
  "menu.colorGroup": "Cor",
  "menu.iconGroup": "\xCDcone",
  "menu.clearAppearance": "Limpar apar\xEAncia",
  "rename.workspace.title": "Renomear espa\xE7o de trabalho",
  "rename.session.title": "Renomear sess\xE3o",
  "field.workspaceName": "Nome do espa\xE7o de trabalho",
  "field.sessionName": "Nome da sess\xE3o",
  "delete.workspace": "Excluir espa\xE7o de trabalho",
  "delete.desc": "Isso remove \u201C{name}\u201D da lista de espa\xE7os de trabalho. A pasta e os logs de sess\xE3o ser\xE3o mantidos. Suas sess\xF5es aparecer\xE3o em Desagrupado.",
  "delete.pending": "Excluindo espa\xE7o de trabalho\u2026",
  "menu.fork": "Bifurcar sess\xE3o",
  "menu.archiveSession": "Sess\xE3o de arquivamento",
  "menu.unarchiveSession": "Desarquivar sess\xE3o",
  "menu.archiveAllSessions": "Arquivar todas as sess\xF5es",
  "toast.workspaceSessionsArchived.one": "{n} sess\xE3o arquivada",
  "toast.workspaceSessionsArchived.other": "{n} sess\xF5es arquivadas",
  "toast.workspaceSessionsArchivedFilter": ". Voc\xEA pode ",
  "toast.workspaceSessionsActive.one": "{n} sess\xE3o ainda est\xE1 em execu\xE7\xE3o. Pare-a e tente novamente.",
  "toast.workspaceSessionsActive.other": "{n} sess\xF5es ainda est\xE3o em execu\xE7\xE3o. Pare-as e tente novamente.",
  "toast.workspaceSessionsArchiveFailed": "N\xE3o foi poss\xEDvel arquivar. Tente novamente mais tarde.",
  "menu.pinSession": "Fixar sess\xE3o",
  "menu.unpinSession": "Desafixar sess\xE3o",
  "menu.sessionId": "Copiar ID da sess\xE3o",
  "toast.sessionIdCopied": "ID da sess\xE3o copiado",
  "toast.sessionIdCopyFailed": "Falha na c\xF3pia. Tente novamente.",
  "row.archived": "Arquivado",
  "row.pinned": "Fixado",
  "toast.archivedNotOpenable": "As sess\xF5es arquivadas n\xE3o podem ser abertas. Desarquive-o para visualizar.",
  "toast.archived": "Sess\xE3o arquivada. Voc\xEA pode ",
  "toast.stoppedAndArchived": "Sess\xE3o interrompida e arquivada. Voc\xEA pode ",
  "archive.confirm.title": "Parar e arquivar esta sess\xE3o?",
  "archive.confirm.desc": "\u201C{title}\u201D ainda tem trabalho em andamento. O arquivamento interrompe primeiro; voc\xEA pode restaurar a sess\xE3o posteriormente a partir do filtro \u201CTodas as conversas (mostrar arquivadas)\u201D na barra lateral, e o trabalho interrompido n\xE3o ser\xE1 retomado por conta pr\xF3pria.",
  "archive.confirm.activity": "Obra que ser\xE1 interrompida",
  "archive.confirm.turn": "O turno em andamento",
  "archive.confirm.subagents.one": "{n} subagente em execu\xE7\xE3o: {names}",
  "archive.confirm.subagents.other": "{n} executando subagentes: {names}",
  "archive.confirm.jobs.one": "{n} trabalho em segundo plano: {names}",
  "archive.confirm.jobs.other": "{n} trabalhos em segundo plano: {names}",
  "archive.confirm.schedules.one": "{n} lembrete programado: {names}",
  "archive.confirm.schedules.other": "{n} lembretes programados: {names}",
  "archive.confirm.other.one": "{n} outro item de trabalho ({kind})",
  "archive.confirm.other.other": "{n} outros itens de trabalho ({kind})",
  "archive.confirm.listSeparator": ", ",
  "archive.confirm.action": "Pare e arquive",
  "archive.confirm.pending": "Parando e arquivando\u2026",
  "toast.archivedUndo": "desfazer",
  "toast.archivedOr": " ou ",
  "toast.archivedFilter": "filtrar sess\xF5es arquivadas",
  "toast.pinFailed": "N\xE3o foi poss\xEDvel fixar. Tente novamente mais tarde.",
  "toast.unpinFailed": "N\xE3o foi poss\xEDvel desafixar. Tente novamente mais tarde.",
  "toast.createFailed": "Falha na nova sess\xE3o: {message}",
  "toast.forkRequiresOpen": "Abra a sess\xE3o original para concluir a migra\xE7\xE3o antes de criar uma ramifica\xE7\xE3o.",
  "toast.openForkSource": "Abrir sess\xE3o original",
  "sessions.count.one": "{n} sess\xE3o",
  "sessions.count.other": "{n} sess\xF5es",
  "actions.workspace.aria": "A\xE7\xF5es do espa\xE7o de trabalho para {name}",
  "actions.session.aria": "A\xE7\xF5es de sess\xE3o para {name}",
  "actions.archive": "Arquivo",
  "actions.unarchive": "Desarquivar",
  "actions.pin": "Fixar",
  "actions.unpin": "Desafixar",
  "actions.newSession": "Nova sess\xE3o",
  "actions.newSession.aria": "Nova sess\xE3o em {name}",
  "status.running": "Correndo",
  "status.subagentsRunning.one": "{n} subagente em execu\xE7\xE3o",
  "status.subagentsRunning.other": "{n} subagentes em execu\xE7\xE3o",
  "status.idle": "Inativo",
  "status.waitingApproval": "Aguardando aprova\xE7\xE3o",
  "status.planReview": "Plano aguardando revis\xE3o",
  "status.waitingAnswer": "Esperando por resposta",
  "status.compact.approval": "Aprova\xE7\xE3o",
  "status.compact.planReview": "Revis\xE3o do plano",
  "status.compact.answer": "Resposta",
  "status.unread": "N\xE3o lido",
  "status.failed": "Falha na execu\xE7\xE3o",
  "menu.markRead": "Marcar como lido",
  "menu.markUnread": "Marcar como n\xE3o lido",
  "toast.readingFailed": "N\xE3o foi poss\xEDvel confirmar o estado de leitura. Tente novamente.",
  "hover.created": "Criado {time}",
  "hover.copied": "Copiado",
  "date.ymd": "{y}-{m}-{d}",
  "time.now": "agora",
  "time.minutes": "{n}min",
  "time.hours": "{n}h",
  "time.days": "{n}d",
  "time.months": "{n} m\xEAs",
  "time.years": "{n}s",
  "time.ago": "{t} atr\xE1s"
};

// src/client/index.tsx
var NS = "workspace";
var inject = [
  "contextMenus",
  "slots",
  "sessions",
  "workspaces",
  "locale",
  "remote",
  "remote.directoryPicker",
  "layout",
  "shortcuts",
  "remoteAccess",
  "uiSession",
  "uiSession.sessionStatus"
];
function apply(ctx, config) {
  injectStyles();
  const constObs = (value) => ({ getSnapshot: () => value, subscribe: (_l) => () => {
  } });
  const sessions = ctx.get("sessions");
  const workspaces = ctx.get("workspaces");
  const viewHandle = createWorkspaceViewStore();
  const viewInstance = viewHandle.create();
  const viewStore = { ...viewHandle, create: () => viewInstance };
  const rowToast = (0, import_dsh_client_store4.createSnapshotStore)(null);
  let toastSeq = 0;
  const notify = (toast) => {
    rowToast.set({ ...toast, seq: ++toastSeq });
  };
  const uiWorkspace = new UiWorkspaceService(
    ctx,
    ctx.remote.directoryPicker,
    workspaces,
    sessions,
    viewInstance.actions,
    notify,
    config?.recentViewLimit ?? 5
  );
  ctx.effect(() => ctx.slots.inject("settings.section", () => ctx.slots.register({
    name: "settings.section",
    id: "dsh-workspace-switcher",
    order: 50,
    label: () => "\u5DE5\u4F5C\u533A\u5207\u6362\u5668"
  }, SwitcherSettingsSection)), "dsh-workspace-switcher: settings section");
  ctx.effect(() => ctx.contextMenus.register({
    id: "workspace.dsw-appearance",
    target: "workspace",
    order: 155,
    resolve: ({ workspaceId }) => {
      const item = workspaces.list.getSnapshot().items.find((row) => row.workspaceId === workspaceId);
      return [{
        id: "dsw-appearance",
        label: ctx.locale.bind("workspace")("menu.appearance"),
        icon: { key: "workspace.appearance" },
        run: () => {
          setWorkspaceAppearanceRequest({ workspaceId: String(workspaceId), title: item?.title, color: item?.color, icon: item?.icon });
        }
      }];
    }
  }), "dsh-workspace-switcher: workspace appearance menu");
  ctx.slots.inject("shell.overlay", () => ctx.slots.register({
    name: "shell.overlay",
    id: "dsh-workspace-appearance",
    locale: "workspace",
    inject: () => ({
      settle: () => {
        setWorkspaceAppearanceRequest(null);
      },
      save: async (workspaceId, patch) => {
        const work = [];
        if (patch.color !== void 0) work.push(workspaces.setWorkspaceColor(workspaceId, patch.color));
        if (patch.icon !== void 0) work.push(workspaces.setWorkspaceIcon(workspaceId, patch.icon));
        await Promise.all(work);
      }
    })
  }, WorkspaceAppearanceOverlay));
  const selectedWorkspaceId = () => {
    const key = viewInstance.getSnapshot().activeWorkspaceKey;
    if (key === void 0 || key === ALL_WORKSPACES_KEY) return void 0;
    const items = workspaces.list.getSnapshot().items;
    return items.some((row) => row.workspaceId === key) ? key : void 0;
  };
  const originalStartSession = uiWorkspace.startSession.bind(uiWorkspace);
  const patchedStartSession = (workspaceId, options) => {
    originalStartSession(workspaceId ?? (options === void 0 ? selectedWorkspaceId() : void 0), options);
  };
  try {
    uiWorkspace.startSession = patchedStartSession;
  } catch (reason) {
    console.warn("new-session routing skipped:", reason);
  }
  ctx.effect(() => () => {
    try {
      if (uiWorkspace.startSession === patchedStartSession) delete uiWorkspace.startSession;
    } catch {
    }
  }, "dsh-workspace-switcher: new-session workspace");
  ctx.slots.provideRoot({
    hooks: { workspaces: workspaces.list },
    keyedHooks: {
      workspaceAccess: (workspaceId, action) => action === void 0 ? void 0 : ctx.remoteAccess.source("workspace", workspaceId, action)
    }
  });
  ctx.effect(() => ctx.locale.register(NS, { zh, en, ja, es, fr, de, ru, pt }), "ui-workspace: dictionaries");
  const shortcutControls = createWorkspaceShortcutControls();
  const searchSessions = async (query, signal) => {
    const result = await sessions.search(query, signal);
    if (!result.ok) throw new Error(result.error.message);
    return result.value;
  };
  const flowSource = (hole) => ({
    getSnapshot: () => ctx.slots.entries(hole).length > 0,
    subscribe: (listener) => ctx.slots.subscribe(hole, listener)
  });
  const browserFlowSource = flowSource("sidebar.workspaces.directoryFlow");
  const hostInfo = {
    getSnapshot: () => ctx.remote.$host,
    subscribe: (listener) => ctx.on("connection/reset", listener)
  };
  const pickerFlowSource = flowSource("conversation.hero.workspace.directoryFlow");
  const factoryFlowSource = flowSource("workspace.picker.directoryFlow");
  const openSession = (sessionId) => {
    uiWorkspace.openSession(sessionId);
  };
  const pinnedSet = derive(workspaces.list, (snapshot2) => new Set(snapshot2.pinnedSessionIds));
  const archivedSet = derive(workspaces.list, (snapshot2) => new Set(snapshot2.archivedSessionIds));
  const markSession = (sessionId, unread) => {
    ctx.uiSession.sessionStatus.mark(sessionId, unread).catch(() => {
      notify({ kind: "readingFailed" });
    });
  };
  const renameRequest = derive(shortcutControls.state, (state2) => state2.renameTarget);
  const archiveRequest = (0, import_dsh_client_store4.createSnapshotStore)(null);
  const requestSessionRename = shortcutControls.rename;
  const unarchiveSession = (sessionId) => {
    uiWorkspace.unarchiveSession(sessionId).catch((reason) => {
      console.warn("session unarchive rejected:", reason);
    });
  };
  const renameSession = async (sessionId, title) => {
    const result = await sessions.using(
      sessionId,
      { source: "workspaceOperation" },
      (reference) => reference.binding.session.rename(title)
    );
    if (!result.ok) throw new Error(result.error.message);
  };
  const pinInjected = () => ({
    hooks: { pinned: pinnedSet, archived: archivedSet },
    // Pin failures surface as a notice: nothing else on the surface moves, so
    // a silent failure would read as a dead action.
    pinSession: (sessionId) => {
      uiWorkspace.pinSession(sessionId).catch(() => {
        notify({ kind: "pinFailed" });
      });
    },
    unpinSession: (sessionId) => {
      uiWorkspace.unpinSession(sessionId).catch(() => {
        notify({ kind: "unpinFailed" });
      });
    }
  });
  ctx.on("workspace/archive-followup-failed", (sessionId, text) => {
    if (archivedSet.getSnapshot().has(sessionId)) notify({ kind: "archived", sessionId, message: text, tone: "warning" });
  });
  ctx.on("workspace/archive-followup-settled", (sessionId) => {
    if (archivedSet.getSnapshot().has(sessionId)) notify({ kind: "archived", sessionId });
  });
  const archiveNotice = async (sessionId, kind) => {
    let message;
    try {
      message = await ctx.waterfall("workspace/archive-notice", sessionId, () => Promise.resolve(void 0));
    } catch (error) {
      console.warn("session archive notice unavailable:", error);
    }
    notify({ kind, sessionId, ...message === void 0 ? {} : { message: message.text, tone: message.tone } });
  };
  const archiveInjected = () => ({
    hooks: { archived: archivedSet },
    // Archive preserves the log and the account position, so a quiet Session
    // needs no confirmation; the notice offers undo and the archived filter.
    // The Host's refusal for running work is the one case that asks first:
    // the confirmation names that work and offers to stop it.
    archiveSession: (sessionId) => {
      uiWorkspace.archiveSession(sessionId).then(() => archiveNotice(sessionId, "archived")).catch((reason) => {
        const activity = activeSessionRefusal(reason);
        if (activity === void 0) {
          console.warn("session archive rejected:", reason);
          return;
        }
        const displayTitle2 = sessions.list.getSnapshot().byId[sessionId]?.displayTitle ?? sessionId;
        archiveRequest.set({ sessionId, displayTitle: displayTitle2, activity });
      });
    },
    unarchiveSession
  });
  installWorkspaceShortcuts(
    ctx,
    uiWorkspace,
    shortcutControls,
    archiveInjected().archiveSession,
    (reason) => {
      notify({ kind: "shortcutForkFailed", reason });
    },
    markSession
  );
  const archiveConfirmInjected = () => ({
    hooks: { archiveRequest },
    settleSessionArchive: () => {
      archiveRequest.set(null);
    },
    stopAndArchiveSession: async (sessionId) => {
      await uiWorkspace.archiveSession(sessionId, { stopActivity: true });
      await archiveNotice(sessionId, "stoppedAndArchived");
    }
  });
  const forkInjected = () => ({
    forkSession: (sessionId) => {
      uiWorkspace.forkSession(sessionId, (childId) => {
        ctx.get("productAnalytics")?.track("branch_session_click", { session_id: childId, parent_session_id: sessionId, click_position: "sidebar" });
      }, { allowMigration: false }).catch((error) => {
        if (error instanceof Error && error.name === "SessionForkError" && error.rpcError.code === "session/migration-required") {
          notify({ kind: "forkRequiresOpen", sessionId });
        }
      });
    }
  });
  const sessionIdInjected = () => ({
    copySessionId: async (sessionId) => {
      const copied = await (0, import_client16.writeClipboard)(sessionId);
      notify({ kind: copied ? "sessionIdCopied" : "sessionIdCopyFailed" });
    }
  });
  const renameInjected = () => ({ requestSessionRename });
  const renameDialogInjected = () => ({
    hooks: { renameRequest },
    settleSessionRename: shortcutControls.closeRename,
    renameSession
  });
  const toastActions = {
    undoArchive: unarchiveSession,
    showArchived: () => {
      viewInstance.actions.setArchivedFilter("show");
    },
    openForkSource: (sessionId) => {
      if (workspaces.list.getSnapshot().archivedSessionIds.includes(sessionId)) {
        notify({ kind: "archivedNotOpenable" });
        return;
      }
      openSession(sessionId);
    }
  };
  registerToasts(ctx, viewStore, toastActions);
  const rowToastInjected = () => ({
    hooks: { toast: rowToast },
    dismissToast: () => {
      rowToast.set(null);
    }
  });
  const workspaceActionRequest = (0, import_dsh_client_store4.createSnapshotStore)(null);
  const sessionAppearanceRequest = (0, import_dsh_client_store4.createSnapshotStore)(null);
  const requestWorkspaceAction = (workspaceId, displayTitle2, action) => {
    const workspace = workspaces.list.getSnapshot().items.find((row) => row.workspaceId === workspaceId);
    if (workspace === void 0 || !ctx.remoteAccess.source("workspace", workspaceId, `workspace/${action}`).getSnapshot()) return;
    workspaceActionRequest.set({ action, workspaceId, displayTitle: displayTitle2, storedTitle: workspace.title });
  };
  ctx.slots.inject("contextMenu.icon", function* () {
    for (const [key, Icon] of Object.entries({
      "workspace.rename": import_client15.IconEditOutlineRegular,
      "workspace.delete": import_client15.IconTrashOutlineRegular,
      "workspace.pin": import_client15.IconPinOutlineRegular,
      "workspace.unpin": import_client15.IconPinFillRegular,
      "workspace.archive": import_client15.IconArchiveOutlineRegular,
      "workspace.unarchive": import_client15.IconUnarchiveOutlineRegular,
      "workspace.fork": import_client15.IconBranchOutlineRegular,
      "workspace.copy": import_client15.IconCopyOutlineRegular,
      "workspace.markRead": import_client15.IconMailReadOutlineRegular,
      "workspace.markUnread": import_client15.IconMailUnreadOutlineRegular,
      "workspace.appearance": import_client15.IconSparkleRegular
    })) yield ctx.slots.register({ name: "contextMenu.icon", key }, Icon);
  });
  ctx.effect(() => ctx.contextMenus.register({
    id: "workspace.rename",
    target: "workspace",
    order: 100,
    resolve: ({ workspaceId, displayTitle: displayTitle2 }) => ctx.remoteAccess.source("workspace", workspaceId, "workspace/rename").getSnapshot() ? [{ id: "rename", label: ctx.locale.bind(NS)("rename"), icon: { key: "workspace.rename" }, run: () => {
      requestWorkspaceAction(workspaceId, displayTitle2, "rename");
    } }] : []
  }), "workspace: rename menu action");
  const colorSwatch = (color) => "data:image/svg+xml," + encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12"><circle cx="6" cy="6" r="5" fill="${color}"/></svg>`
  );
  ctx.effect(() => ctx.contextMenus.register({
    id: "workspace.delete",
    target: "workspace",
    order: 300,
    resolve: ({ workspaceId, displayTitle: displayTitle2 }) => ctx.remoteAccess.source("workspace", workspaceId, "workspace/delete").getSnapshot() ? [{
      id: "delete",
      label: ctx.locale.bind(NS)("delete.workspace"),
      icon: { key: "workspace.delete" },
      danger: true,
      separatorBefore: true,
      run: () => {
        requestWorkspaceAction(workspaceId, displayTitle2, "delete");
      }
    }] : []
  }), "workspace: delete menu action");
  const archiveAllSessions = (workspaceId) => {
    uiWorkspace.archiveAllSessions(workspaceId).then((archived) => {
      notify({ kind: "workspaceSessionsArchived", count: archived.length });
      if (archived.length > 0) ctx.emit("workspace/sessions-archived", archived);
    }).catch((reason) => {
      const failure = reason instanceof Error && reason.name === "WorkspaceArchiveError" ? reason.rpcError : void 0;
      if (failure?.code === "workspace/sessions-active") {
        notify({ kind: "workspaceSessionsActive", count: failure.details.sessions.length });
        return;
      }
      console.warn("workspace sessions archive rejected:", reason);
      notify({ kind: "workspaceSessionsArchiveFailed" });
    });
  };
  ctx.effect(() => ctx.contextMenus.register({
    id: "workspace.archiveAllSessions",
    target: "workspace",
    order: 250,
    resolve: ({ workspaceId }) => {
      if (!ctx.remoteAccess.source("workspace", workspaceId, "workspace/archiveAllSessions").getSnapshot()) return [];
      const snapshot2 = workspaces.list.getSnapshot();
      const archived = new Set(snapshot2.archivedSessionIds);
      const members = snapshot2.items.find((row) => row.workspaceId === workspaceId)?.sessionIds ?? [];
      return [{
        id: "archiveAllSessions",
        label: ctx.locale.bind(NS)("menu.archiveAllSessions"),
        icon: { key: "workspace.archive" },
        disabled: members.every((id) => archived.has(id)),
        run: () => {
          archiveAllSessions(workspaceId);
        }
      }];
    }
  }), "workspace: archive sessions menu action");
  const sidebarRight = ctx.get("sidebarRight");
  const sidebarRightTabs = ctx.get("sidebarRightTabs");
  if (sidebarRight !== void 0 && sidebarRightTabs !== void 0) {
    const issuePanelInjected = () => ({
      hooks: { selectedWorkspaceKey: constObs(void 0), issuesPinned: constObs(false) },
      toggleIssuesPin: () => {
      },
      noLabelText: "\u65E0\u6807\u7B7E",
      issuesPinOnLabel: "",
      issuesPinOffLabel: "",
      listIssues: (workspaceId) => workspaces.listIssues(workspaceId),
      getIssue: (workspaceId, number) => workspaces.getIssue(workspaceId, number),
      bindSessionIssue: (sessionId, issue) => workspaces.setSessionIssue(sessionId, issue),
      newSessionForIssue: (workspaceId, issue) => {
        void uiWorkspace.openWorkspace(workspaceId, (sessionId) => {
          void workspaces.setSessionIssue(sessionId, issue);
        }, {
          prompt: ctx.locale.bind("workspace")("issues.prompt", { n: issue })
        });
      },
      openExternal: (url) => {
        window.open(url, "_blank", "noopener");
      }
    });
    ctx.effect(
      () => sidebarRightTabs.register(issuesDefinition(ctx.locale.bind("workspace"))),
      "ui-workspace: issues type"
    );
    ctx.effect(() => ctx.slots.inject("sidebar.right.pane.tab", () => ctx.slots.register({
      name: "sidebar.right.pane.tab",
      key: ISSUES_ID,
      locale: "workspace",
      inject: issuePanelInjected
    }, IssuesPanel2)), "ui-workspace: issues body");
  }
  const browserInjected = () => ({
    togglePin: (sessionId, pinned) => {
      void (pinned ? uiWorkspace.pinSession(sessionId) : uiWorkspace.unpinSession(sessionId));
    },
    settleWorkspaceAction: () => {
      workspaceActionRequest.set(null);
    },
    settleSessionAppearance: () => {
      sessionAppearanceRequest.set(null);
    },
    setSessionAppearance: async (sessionId, appearance) => {
      await workspaces.setSessionAppearance(sessionId, appearance);
    },
    // Explicit group actions keep their target; unscoped New Session inherits
    // the current Session Workspace before the recent-Workspace fallback.
    startSession: (workspaceId, options) => {
      uiWorkspace.startSession(workspaceId, options);
    },
    open: openSession,
    listIssues: (workspaceId, limit) => workspaces.listIssues(workspaceId, limit),
    bindSessionIssue: (sessionId, issue) => workspaces.setSessionIssue(sessionId, issue),
    openIssuesPanel: (workspaceId, issueNumber) => {
      sidebarRight?.openTab(ISSUES_KIND, {
        params: issueNumber === void 0 ? { workspaceId } : { workspaceId, issueNumber }
      });
    },
    setWorkspaceIcon: async (workspaceId, icon) => {
      await workspaces.setWorkspaceIcon(workspaceId, icon);
    },
    searchSessions,
    searchResultLimit: sessions.searchResultLimit,
    requestSessionRename,
    notifyArchivedNotOpenable: () => {
      notify({ kind: "archivedNotOpenable" });
    },
    renameWorkspace: async (workspaceId, title) => {
      await workspaces.rename(workspaceId, title);
    },
    deleteWorkspace: async (workspaceId) => {
      await workspaces.delete(workspaceId);
    },
    insertWorkspaceBefore: async (workspaceId, beforeWorkspaceId) => {
      await workspaces.insertBefore(workspaceId, beforeWorkspaceId);
    },
    unarchiveSession: async (sessionId) => {
      await uiWorkspace.unarchiveSession(sessionId);
    },
    createWorkspace: (input) => workspaces.create(input),
    requestSearch: shortcutControls.search,
    requestAddWorkspace: shortcutControls.add,
    closeAddWorkspace: shortcutControls.closeAdd,
    setDirectoryBusy: shortcutControls.directoryBusy,
    hooks: {
      workspaceActionRequest,
      sessionAppearanceRequest,
      contextMenuOpener: ctx.contextMenus.opener,
      directoryFlow: browserFlowSource,
      hostInfo,
      workspaceShortcuts: shortcutControls.state,
      shortcuts: ctx.shortcuts.catalog
    }
  });
  const pickerInjected = (directoryFlow) => () => ({
    createWorkspace: (input) => workspaces.create(input),
    hooks: { directoryFlow }
  });
  ctx.slots.inject("sidebar.workspaces", () => ctx.slots.register(
    {
      name: "sidebar.workspaces",
      children: {
        "sidebar.workspaces.directoryFlow": { kind: "single", scope: "root" },
        "sidebar.workspaces.session.row.action": { kind: "list", scope: "root" },
        "sidebar.session.row.leading": { kind: "list", scope: "root", inline: true },
        "sidebar.session.row.trailing": { kind: "list", scope: "root", inline: true },
        "sidebar.session.row.hover": { kind: "list", scope: "root" }
      },
      store: viewStore,
      inject: browserInjected,
      locale: NS
    },
    WorkspaceBrowser2
  ));
  ctx.slots.inject("contextMenu.content", () => ctx.slots.register({
    name: "contextMenu.content",
    key: "session",
    children: { "sidebar.workspaces.session.menu.item": {
      kind: "list",
      scope: "root",
      inject: { hooks: { menuOpenState: menuOpenStateFactory, shortcuts: ctx.shortcuts.catalog } }
    } }
  }, SessionMenu));
  registerSessionMenus(ctx, {
    ...pinInjected(),
    ...archiveInjected(),
    ...renameInjected(),
    ...forkInjected(),
    ...sessionIdInjected(),
    markSession
  }, (request2) => {
    sessionAppearanceRequest.set(request2);
  });
  ctx.slots.inject("sidebar.workspaces.session.row.action", function* () {
    yield ctx.slots.register({ name: "sidebar.workspaces.session.row.action", id: "archive", order: 100, locale: NS, inject: archiveInjected }, ArchiveSessionRowButton);
    yield ctx.slots.register({ name: "sidebar.workspaces.session.row.action", id: "pin", order: 200, locale: NS, inject: pinInjected }, PinSessionRowButton);
  });
  ctx.slots.inject("shell.overlay", function* () {
    yield ctx.slots.register({
      name: "shell.overlay",
      id: "workspace.session-rename",
      locale: NS,
      inject: renameDialogInjected
    }, SessionRenameDialog);
    yield ctx.slots.register({
      name: "shell.overlay",
      id: "workspace.session-archive",
      locale: NS,
      inject: archiveConfirmInjected
    }, SessionArchiveConfirmDialog);
    yield ctx.slots.register({
      name: "shell.overlay",
      id: "workspace.row-toast",
      inject: rowToastInjected,
      children: { "workspace.toast": { kind: "keyed", scope: "root" } }
    }, RowActionToast);
  });
  ctx.slots.inject("conversation.hero.workspace", () => ctx.slots.register(
    {
      name: "conversation.hero.workspace",
      children: { "conversation.hero.workspace.directoryFlow": { kind: "single", scope: "root" } },
      inject: pickerInjected(pickerFlowSource),
      locale: NS
    },
    WorkspacePicker2
  ));
  ctx.slots.registerFactory({
    name: "workspace.picker",
    scope: "root",
    children: { "workspace.picker.directoryFlow": { kind: "single", scope: "root" } },
    inject: pickerInjected(factoryFlowSource),
    locale: NS
  }, WorkspacePickerFactory);
}
function activeSessionRefusal(reason) {
  if (!(reason instanceof Error) || reason.name !== "WorkspaceArchiveError") return void 0;
  const { rpcError } = reason;
  return rpcError.code === "workspace/session-active" ? rpcError.details.activity : void 0;
}

    return module.exports;
  }
});
