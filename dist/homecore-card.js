var c0 = Object.defineProperty;
var d0 = (r, n, i) => n in r ? c0(r, n, { enumerable: !0, configurable: !0, writable: !0, value: i }) : r[n] = i;
var Vp = (r, n, i) => d0(r, typeof n != "symbol" ? n + "" : n, i);
const p0 = ':host{display:flex;flex-direction:column;min-height:calc(100dvh - var(--header-height,0px));position:relative;background:#050505;color-scheme:dark;--color-bg-ground:#090909;--color-bg-card:#222222;--color-bg-tile:#2b2b2b;--color-fill-bright:#f1f1f1;--color-text-primary:#d9d9d9;--color-text-muted:#969696;--color-text-on-bright:#090909;--color-line:rgba(255,255,255,.14);--color-border-focus:#03a9f4;--color-accent-primary:#03a9f4;--color-text-on-accent:#090909;--color-bg-danger:#311313;--color-bg-danger-fill:#d53d3d;--color-border-danger:#8c2e2e;--color-text-danger:#ff7777;--color-text-on-danger:#ffffff;--color-state-hover:rgba(255,255,255,.08);--color-bg-chip:#090909;--color-fill-selected:#f1f1f1;--color-text-on-selected:#090909;--color-bg-segment-selected:#2b2b2b;--wx-clear:#03a9f4;--wx-cloudy:#d8d6d6;--wx-night:#1d2b4f;--wx-cloud-bright:#f1f1f1;--color-state-pressed:rgba(255,255,255,.14);--color-state-hover-on-bright:rgba(0,0,0,.06);--color-state-pressed-on-bright:rgba(0,0,0,.12);--scrim:rgba(0,0,0,.66);--lift:rgba(0,0,0,.5)}*{box-sizing:border-box}#app{color:var(--text);font-family:Inter,system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,sans-serif;transition:background .25s ease,color .25s ease;-webkit-font-smoothing:antialiased}[hidden]{display:none!important}button,input{font:inherit}#app{flex:1;display:flex;flex-direction:column;width:100%;margin:0;padding:0;background:var(--bg);text-align:left}#app{--bg:var(--color-bg-ground);--page:var(--color-bg-ground);--card:var(--color-bg-card);--card2:var(--color-bg-card);--modal:var(--color-bg-card);--timer:var(--color-bg-ground);--tile:var(--color-bg-tile);--tile-2:var(--color-bg-tile);--row:var(--color-bg-tile);--row-rest:var(--color-bg-tile);--raised:var(--color-bg-tile);--chip:var(--color-bg-tile);--segment:var(--color-bg-tile);--seg-on:var(--color-bg-segment-selected);--scroll-thumb:var(--color-bg-tile);--control:var(--color-bg-ground);--control-2:var(--color-bg-ground);--sunken:var(--color-bg-ground);--input:var(--color-bg-ground);--track:var(--color-bg-ground);--icon-bg:var(--color-bg-chip);--seg-bg:var(--color-bg-ground);--switch-off:var(--color-bg-ground);--stage:var(--color-bg-ground);--text:var(--color-text-primary);--soft:var(--color-text-primary);--muted:var(--color-text-muted);--border-hover:var(--color-text-muted);--knob-off:var(--color-text-muted);--today-ring:var(--color-text-muted);--line:var(--color-line);--lineb:var(--color-line);--field-line:var(--color-line);--divider:var(--color-line);--bright:var(--color-fill-bright);--slider-fill:var(--color-fill-bright);--segment-fill:var(--color-fill-bright);--timer-fill:var(--color-fill-bright);--on-bright:var(--color-text-on-bright);--hover:var(--color-state-hover);--wash-2:var(--color-state-hover);--danger:var(--color-text-danger);--danger-bg:var(--color-bg-danger);--danger-line:var(--color-border-danger);--danger-fill:var(--color-bg-danger-fill);--on-danger-fill:var(--color-text-on-danger);--primary:var(--color-accent-primary)}.shell{flex:1;display:flex;flex-direction:column;position:relative;width:100%;background:var(--page);border-radius:0;overflow:visible;transition:background .28s ease}#app.paused .shell{background:var(--primary)}#app.light.paused .shell{background:color-mix(in srgb,var(--primary) 55%,var(--color-bg-card))}#app.light{--color-bg-ground:#eeebe8;--color-bg-card:#fbf9f6;--color-bg-tile:#f3efea;--color-fill-bright:#26221e;--color-text-primary:#26221e;--color-text-muted:#6a625a;--color-text-on-bright:#fbf9f6;--color-text-on-accent:#26221e;--color-line:rgba(38,34,30,.12);--color-bg-danger:#f5dede;--color-border-danger:#e3a0a0;--color-text-danger:#b42a2a;--color-state-hover:rgba(38,34,30,.06);--color-state-pressed:rgba(38,34,30,.12);--color-bg-chip:#fbf9f6;--color-fill-selected:#26221e;--color-text-on-selected:#fbf9f6;--color-bg-segment-selected:#fbf9f6;--color-accent-primary:#03a9f4;--color-border-focus:#03a9f4;--scrim:rgba(38,34,30,.32);--lift:rgba(38,34,30,.16)}.view{display:none;width:100%;max-width:1184px;margin:0 auto;padding:var(--ha-space-6, 24px) var(--ha-space-6, 24px) 76.8px}.view.active{display:block;flex:1 0 auto}.card,.panel,.tile{position:relative;background:var(--card);border-radius:36px;padding:var(--ha-space-6, 24px);border-top:.32px solid var(--line);border-left:.32px solid var(--line);border-right:.32px solid var(--line);border-bottom:.16px solid var(--lineb)}.grid{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:var(--ha-space-4, 16px)}.pill,.primary,.navBtn,.tab,.back{cursor:pointer}.pill{min-height:0;padding:var(--ha-space-1, 4px) 0;border:0;border-radius:0;background:transparent;color:var(--text);text-decoration-line:underline;text-decoration-thickness:.8px;text-underline-offset:3.2px}.tab,.back{border-radius:799.2px;min-height:44px;padding:0 var(--ha-space-4, 16px);background:var(--control);border:.32px solid var(--line);color:var(--text)}.primary{border-radius:799.2px;min-height:44px;padding:0 var(--ha-space-4, 16px);border:0;background:var(--bright);color:var(--on-bright)}.hcAreaGallery{grid-column:span 12;display:flex;gap:var(--ha-space-4, 16px);height:288px;overflow:hidden}.hcAreaPanel{position:relative;height:288px;flex:1 1 72px;min-width:70.4px;background:var(--card);border-radius:28.8px;padding:var(--ha-space-6, 24px);border-top:.32px solid var(--line);border-left:.32px solid var(--line);border-right:.32px solid var(--line);border-bottom:.16px solid var(--lineb);overflow:hidden;box-sizing:border-box;transition:flex .32s ease;cursor:pointer}.hcAreaPanel.active{flex:7 1 0;min-width:0;cursor:default}.hcAreaPanel{--edge-proximity:0;--cursor-angle:45deg;--edge-sensitivity:36;--color-sensitivity:56;--cone-spread:25;--fill-opacity:.18;--glow-color-60:hsl(199deg 97% 68% / 60%);--glow-color-40:hsl(199deg 97% 68% / 40%);--glow-color-30:hsl(199deg 97% 68% / 30%);--glow-color-20:hsl(199deg 97% 68% / 20%);--glow-color-10:hsl(199deg 97% 68% / 10%);--gradient-one:radial-gradient(at 80% 55%,#c084fc 0px,transparent 50%);--gradient-two:radial-gradient(at 69% 34%,#f472b6 0px,transparent 50%);--gradient-three:radial-gradient(at 8% 6%,#38bdf8 0px,transparent 50%);--gradient-four:radial-gradient(at 41% 38%,#c084fc 0px,transparent 50%);--gradient-five:radial-gradient(at 86% 85%,#f472b6 0px,transparent 50%);--gradient-six:radial-gradient(at 82% 18%,#38bdf8 0px,transparent 50%);--gradient-seven:radial-gradient(at 51% 4%,#f472b6 0px,transparent 50%);isolation:isolate}.hcAreaPanel:before,.hcAreaPanel:after{content:"";position:absolute;top:0;right:0;bottom:0;left:0;border-radius:inherit;pointer-events:none;transition:opacity .18s ease-out}.hcAreaPanel:before{z-index:2;border:.8px solid transparent;background:linear-gradient(var(--card) 0 100%) padding-box,linear-gradient(#fff0 0,#fff0) border-box,var(--gradient-one) border-box,var(--gradient-two) border-box,var(--gradient-three) border-box,var(--gradient-four) border-box,var(--gradient-five) border-box,var(--gradient-six) border-box,var(--gradient-seven) border-box;opacity:clamp(0,calc(.72 * (var(--edge-proximity) - var(--color-sensitivity)) / (100 - var(--color-sensitivity))),.72);-webkit-mask-image:conic-gradient(from var(--cursor-angle) at center,black calc(var(--cone-spread) * 1%),transparent calc((var(--cone-spread) + 15) * 1%),transparent calc((100 - var(--cone-spread) - 15) * 1%),black calc((100 - var(--cone-spread)) * 1%));mask-image:conic-gradient(from var(--cursor-angle) at center,black calc(var(--cone-spread) * 1%),transparent calc((var(--cone-spread) + 15) * 1%),transparent calc((100 - var(--cone-spread) - 15) * 1%),black calc((100 - var(--cone-spread)) * 1%))}.hcAreaPanel:after{z-index:1;border:.8px solid transparent;background:var(--gradient-one) padding-box,var(--gradient-two) padding-box,var(--gradient-three) padding-box,var(--gradient-four) padding-box,var(--gradient-five) padding-box,var(--gradient-six) padding-box,var(--gradient-seven) padding-box;opacity:clamp(0,calc(var(--fill-opacity) * (var(--edge-proximity) - var(--color-sensitivity)) / (100 - var(--color-sensitivity))),.18);mix-blend-mode:soft-light;-webkit-mask-image:conic-gradient(from var(--cursor-angle) at center,transparent 5%,black 15%,black 85%,transparent 95%);mask-image:conic-gradient(from var(--cursor-angle) at center,transparent 5%,black 15%,black 85%,transparent 95%)}#app.light .hcAreaPanel{--glow-color-40:hsl(199deg 97% 48% / 40%);--glow-color-30:hsl(199deg 97% 48% / 30%);--glow-color-20:hsl(199deg 97% 48% / 20%);--glow-color-10:hsl(199deg 97% 48% / 10%)}.hcAreaPanel:not(.active) .panelExpanded{opacity:0;filter:blur(8px);pointer-events:none}.hcAreaPanel:not(.active) .panelCollapsed{opacity:1;filter:blur(0)}.hcAreaPanel.active .panelExpanded{opacity:1;filter:blur(0);pointer-events:auto}.hcAreaPanel.active .panelCollapsed{opacity:0;filter:blur(6.4px);pointer-events:none}.panelExpanded{position:relative;z-index:4;width:100%;height:100%;min-width:0;box-sizing:border-box;display:flex;flex-direction:column;justify-content:space-between;transition:opacity .22s ease,filter .22s ease}.panelCollapsed{position:absolute;top:0;right:0;bottom:0;left:0;z-index:4;display:flex;align-items:center;justify-content:center;opacity:0;filter:blur(6.4px);transition:opacity .22s ease,filter .22s ease}.hcAreaPanelTop{display:flex;justify-content:space-between;align-items:flex-start;gap:var(--ha-space-6, 24px);width:100%;min-width:0;box-sizing:border-box}@media (max-width:900px){.hcAreaGallery{overflow-x:auto;scroll-snap-type:x mandatory;padding-bottom:var(--ha-space-1, 4px)}.hcAreaPanel,.hcAreaPanel.active{height:288px;flex:0 0 min(68.8vw,544px);min-width:min(68.8vw,544px);scroll-snap-align:start}.panelCollapsed{display:none}.hcAreaPanel:not(.active) .panelExpanded{opacity:1;filter:none;pointer-events:auto}}.activityHeader{display:flex;align-items:center;gap:var(--inset);margin-bottom:var(--inset)}.icon{width:var(--glyph-size);height:var(--glyph-size);flex:none;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}.icon *{vector-effect:non-scaling-stroke}.activityRows{display:grid;gap:var(--ha-space-2, 8px)}.activityRow{display:grid;grid-template-columns:44px minmax(0,1fr);align-items:center;gap:var(--ha-space-3, 12px);background:var(--tile-2);border-radius:24px;padding:var(--ha-space-3, 12px) var(--ha-space-4, 16px)}.activityRowMeta{color:var(--soft);margin-top:var(--ha-space-1, 4px)}.toast{position:absolute;right:20.8px;top:20.8px;z-index:60;background:var(--bright);color:var(--on-bright);border-radius:799.2px;padding:var(--ha-space-2, 8px) var(--ha-space-3, 12px);opacity:0;transform:translateY(-6.4px);pointer-events:none;transition:opacity .18s ease,transform .18s ease}.toast.show{opacity:1;transform:none}.sectionLabel{margin:0 0 var(--ha-space-2, 8px) var(--ha-space-6, 24px)}.settingsHeader{display:flex;align-items:center;gap:var(--ha-space-3, 12px);margin-bottom:var(--ha-space-6, 24px)}.back{width:44px;padding:0;font-size:24px}.tabs.rubberTabs{position:relative;display:inline-flex;gap:0;padding:var(--ha-space-1, 4px);margin-bottom:var(--ha-space-4, 16px);border-radius:12.8px;background:var(--control);border:.32px solid var(--line);overflow:hidden}.rubberIndicator{position:absolute;top:3.2px;left:3.2px;height:calc(100% - 6.4px);width:0;border-radius:12.8px;background:var(--bright);transition:left .34s cubic-bezier(.2,1.35,.4,1),width .34s cubic-bezier(.2,1.35,.4,1),transform .18s ease;transform-origin:center;z-index:0}.tabs.rubberTabs .tab{position:relative;z-index:1;min-height:44px;padding:0 var(--ha-space-4, 16px);border:0;background:transparent;color:var(--text)}.tabs.rubberTabs .tab.active{color:var(--on-bright)}.settingsPane{display:none}.settingsPane.active{display:block}.toggleList{display:grid;gap:var(--ha-space-2, 8px)}.toggleRow{display:flex;justify-content:space-between;align-items:center;gap:var(--ha-space-4, 16px);background:var(--raised);border-radius:22.4px;padding:var(--ha-space-4, 16px) var(--ha-space-4, 16px)}.status{color:var(--muted);margin-top:var(--ha-space-1, 4px)}.note{color:var(--muted);line-height:1.5;max-width:688px}.switch{position:relative;width:40px;height:24px;padding:0;border-radius:var(--r-inner);background:var(--line);border:.4px solid var(--line);opacity:1;flex:0 0 auto;cursor:pointer;transition:background .18s ease,opacity .18s ease}.switch:after{content:"";position:absolute;width:20px;height:20px;top:50%;left:1.6px;border-radius:10px 4px 4px 10px;background:var(--text);transform:translateY(-50%);transition:left .18s ease,border-radius .18s ease,background .18s ease}.switch.on{background:var(--color-accent-primary);opacity:1}.switch.on:after{left:calc(100% - 21.6px);border-radius:4px 10px 10px 4px;background:#fff}.themeChoice{display:flex;gap:var(--ha-space-2, 8px);flex-wrap:wrap;align-items:center;margin:0}.themeBtn{min-height:32px;padding:0 var(--ha-space-3, 12px);border:.32px solid var(--field-line);background:var(--control-2);color:var(--text);cursor:pointer}.themeBtn.active{background:var(--bright);color:var(--on-bright);border-color:var(--bright)}.wxLayoutBtn{min-height:32px;padding:0 var(--ha-space-3, 12px);border:.32px solid var(--field-line);background:var(--control-2);color:var(--text);cursor:pointer}.wxLayoutBtn[aria-pressed=true]{background:var(--bright);color:var(--on-bright);border-color:var(--bright)}.settingsSelect{min-width:96px;min-height:32px;padding:0 var(--ha-space-6, 24px) 0 var(--ha-space-3, 12px);border-radius:var(--r-inner);border:.32px solid var(--field-line);background:var(--control-2);color:var(--text);font:inherit}.bottomNav{position:sticky;bottom:22.4px;display:flex;gap:var(--ha-space-6, 24px);z-index:100;width:max-content;margin:-65.6px 0 0 22.4px}.navBtn{width:44px;height:44px;padding:0;border-radius:16px;background:var(--control);border:.32px solid var(--line);color:var(--text)}.navBtn.active{background:var(--color-fill-selected);color:var(--color-text-on-selected)}@media (max-width:900px){.grid{grid-template-columns:1fr}}@media (max-width:620px){#app{padding:0}.shell{border-radius:0}.view{padding:var(--ha-space-4, 16px) var(--ha-space-4, 16px) 75.2px}}.card,.panel,.tile{border-radius:var(--r-card)}:host(:fullscreen){overflow:auto;width:100vw;height:100vh}#app :focus{outline:none}#app :focus-visible{outline:2.4px solid var(--primary);outline-offset:2.4px}#app .hcAreaPanel:focus-visible{outline-offset:-2.4px}@media (max-width:620px){.bottomNav{margin-left:var(--ha-space-4, 16px)}}.grid>*{min-width:0}.activityRowMeta{color:var(--text);margin-top:1.6px;font-variant-numeric:tabular-nums}:host{--primary:#03A9F4;--font:Inter,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;--font-tile:Geist,var(--font);--w-regular:400;--w-medium:500;--w-semibold:600;--w-bold:700;--w-heavy:800;--t-display:52px;--t-title:22px;--t-card-title:18px;--t-value:16px;--t-section:18px;--t-strong:14px;--t-body:12px;--t-caption:12px;--lh-display:1.05;--lh-title:1;--t-wx-temp:64px;--t-wx-range:24px;--t-tile-title:14px;--lh-tile-title:20px;--t-tile-detail:16px;--lh-tile-detail:20px;--inset:var(--ha-space-3, 12px);--r-card:36px;--r-tile:24px;--r-inner:16px;--r-fine:12px;--tile-min:56px;--chip-size:40px;--glyph-size:32px;--gutter:var(--ha-space-6, 24px);--grid-gap:var(--ha-space-4, 16px)}@media (max-width:620px){:host{--t-display:46px;--t-title:20px;--t-value:20px;--t-section:16px;--t-strong:15px;--t-body:14px;--t-caption:11px;--lh-display:.92;--lh-title:1.05}}#app{font-family:var(--font);font-size:var(--t-body);font-weight:var(--w-regular);line-height:1.4}#app button,#app input,#app select,#app textarea{font-family:inherit}:where(#app) strong,:where(#app) b{font-weight:var(--w-bold)}.settingsTitle{font-size:var(--t-display);font-weight:var(--w-heavy);line-height:var(--lh-display);letter-spacing:-.055em}.activityTitle{font-size:var(--t-card-title);font-weight:var(--w-medium);font-style:italic;line-height:1.1;letter-spacing:-.02em;text-box:trim-both cap alphabetic}.activityRowMeta{font-size:var(--t-value);font-weight:var(--w-regular);line-height:1.15;letter-spacing:-.02em}.sectionLabel{font-size:var(--t-section);font-weight:var(--w-regular);line-height:1.2;letter-spacing:-.01em}.activityRowName,.timeLabel{font-family:var(--font-tile);font-size:var(--t-tile-title);font-weight:var(--w-semibold);line-height:var(--lh-tile-title);letter-spacing:0}.toggleRow strong,.primary,.tab,.themeBtn,.wxLayoutBtn,.toast{font-size:var(--t-strong);font-weight:var(--w-semibold);line-height:1.25;letter-spacing:-.01em}.status,.note,.settingsSelect,.pill{font-size:var(--t-body);font-weight:var(--w-regular);line-height:1.4;letter-spacing:0}.metaTable th,#app code{font-size:var(--t-caption);font-weight:var(--w-regular);line-height:1.35;letter-spacing:0}.hcAreaGallery,.hcAreaPanel{height:340px}@media (max-width:900px){.hcAreaPanel,.hcAreaPanel.active{height:320px}}@media (max-width:900px){.hcAreaGallery{height:auto}.hcAreaPanel,.hcAreaPanel.active{height:auto;min-height:320px}}@media (max-width:620px){.view{padding-left:0;padding-right:0}.settingsHeader{margin-left:var(--ha-space-4, 16px);margin-right:var(--ha-space-4, 16px)}.tabs.rubberTabs,.sectionLabel{margin-left:var(--ha-space-4, 16px)}.grid{gap:var(--ha-space-2, 8px)}.sectionLabel{margin-bottom:var(--ha-space-2, 8px)}.hcAreaGallery{gap:var(--ha-space-2, 8px)}.hcAreaPanel,.hcAreaPanel.active{flex:0 0 100%;min-width:100%}.card,.hcAreaPanel{padding:var(--ha-space-4, 16px)}.activityRows{gap:var(--ha-space-2, 8px)}.activityRow{padding:var(--ha-space-3, 12px) var(--ha-space-3, 12px)}}.tabs.rubberTabs .tab{white-space:nowrap}@media (max-width:620px){.tabs.rubberTabs{display:flex;width:max-content;max-width:calc(100% - 32px);overflow-x:auto;scrollbar-width:none}.tabs.rubberTabs::-webkit-scrollbar{display:none}.tabs.rubberTabs .tab{flex:0 0 auto}}.toast{position:fixed;z-index:400;display:flex;align-items:center;gap:var(--ha-space-3, 12px)}.toast.withAction{pointer-events:auto}.toastAction{border:0;padding:0;background:none;color:inherit;font:inherit;text-decoration:underline;text-underline-offset:3px;cursor:pointer}.metaTableWrap{overflow-x:auto}.metaTable{width:100%;border-collapse:collapse}.metaTable th{text-align:left;color:var(--muted);padding:var(--ha-space-3, 12px) var(--ha-space-4, 16px);border-bottom:.32px solid var(--divider);text-transform:uppercase;letter-spacing:.1em}.metaTable td{padding:var(--ha-space-3, 12px) var(--ha-space-4, 16px);border-top:.32px solid var(--divider);vertical-align:middle;color:var(--soft)}.metaTable tbody tr:first-child td{border-top:0}.metaTable :is(th,td):first-child{padding-left:var(--ha-space-1, 4px)}.metaTable :is(th,td):last-child{padding-right:var(--ha-space-1, 4px)}.metaTable .metaSwitchCol{width:1%;white-space:nowrap;text-align:right}.metaTable .metaSwitchCol .switch{display:inline-block;vertical-align:middle}.sheet{position:absolute;left:0;right:0;bottom:0;z-index:31;display:grid;gap:var(--ha-space-4, 16px);max-height:88%;overflow-y:auto;overscroll-behavior:contain;padding:var(--ha-space-3, 12px) var(--ha-space-4, 16px) calc(var(--ha-space-6, 24px) + env(safe-area-inset-bottom,0px));border-radius:var(--r-card) var(--r-card) 0 0;background:var(--modal);box-shadow:0 -.5px 0 var(--divider),0 -18px 40px var(--lift);transform:translateY(105%);visibility:hidden;transition:transform .42s cubic-bezier(.2,.9,.25,1.06),visibility 0s linear .42s}.sheet.open{transform:none;visibility:visible;transition:transform .42s cubic-bezier(.2,.9,.25,1.06)}@media (prefers-reduced-motion: reduce){.sheet{transition:none}}.card,.panel,.hcAreaPanel.active{padding:var(--inset)}.hcAreaPanel{border-radius:var(--r-tile);padding:var(--inset)}.hcAreaPanel.active,.activityRow{border-radius:var(--r-tile)}.activityRow{min-height:var(--tile-min);padding:var(--ha-space-2, 8px) var(--inset);gap:var(--inset)}.activityRow{grid-template-columns:var(--chip-size) minmax(0,1fr)}.activityRows{gap:var(--ha-space-3, 12px)}.activityRowMeta{color:var(--text)}.activityRowMeta{margin-top:0}.navBtn,.back{display:grid;place-items:center;width:var(--chip-size);height:var(--chip-size);min-height:0;padding:0;border-radius:var(--r-inner)}.segBtn{min-height:40px;padding:0 var(--ha-space-6, 24px);border:0;border-radius:var(--r-fine);background:transparent;color:var(--text);cursor:pointer}.segBtn:hover{background:var(--hover)}.tabs.rubberTabs{padding:var(--ha-space-1, 4px);gap:var(--ha-space-1, 4px);border:0;border-radius:var(--r-inner);background:var(--seg-bg)}.rubberIndicator{top:4px;left:4px;height:calc(100% - 8px);border-radius:var(--r-fine);background:var(--seg-on)}.tabs.rubberTabs .tab{min-height:40px;padding:0 var(--ha-space-6, 24px)}.tabs.rubberTabs .tab.active{color:var(--text)}#app.light .rubberIndicator{box-shadow:0 1px 3px var(--lift)}@media (max-width:620px){:host{--gutter:0px;--grid-gap:var(--ha-space-4, 16px)}}#app{--group-bg:var(--card)}.sheet{--group-bg:var(--tile)}.view{padding-left:var(--gutter);padding-right:var(--gutter)}.grid{gap:var(--grid-gap)}#settingsView .toggleList{display:grid;gap:0;border-radius:var(--r-tile);background:var(--group-bg);overflow:hidden}#settingsView .toggleRow{position:relative;display:flex;align-items:center;justify-content:space-between;gap:var(--ha-space-4, 16px);min-height:56px;padding:var(--ha-space-3, 12px) var(--ha-space-4, 16px);border-radius:0;background:transparent}#settingsView .status{color:var(--muted);margin-top:0;font-variant-numeric:tabular-nums}#settingsView .card{display:grid;gap:var(--ha-space-3, 12px);padding:0;border:0;border-radius:0;background:none}#settingsView .card+.card{margin-top:var(--ha-space-8, 32px)}#settingsView .note{margin:0 var(--ha-space-1, 4px) var(--ha-space-1, 4px)}#settingsView .toggleRow>div:first-child{display:grid;gap:2px;min-width:0}@keyframes wxBreathe{50%{transform:scale(1.03)}}@keyframes wxBob{50%{transform:translateY(-1px)}}@keyframes wxDrift{0%,to{transform:translate(-1.5px)}50%{transform:translate(1.5px)}}@keyframes wxFall{0%{transform:translateY(-5px);opacity:0}18%,72%{opacity:1}to{transform:translateY(9px);opacity:0}}@keyframes wxSnow{0%{transform:translateY(-6px);opacity:0}20%,75%{opacity:1}to{transform:translate(1.5px,8px);opacity:0}}@keyframes wxTwinkle{50%{opacity:.35}}.segBtn{transition:background .15s ease,transform .18s cubic-bezier(.34,1.46,.64,1),box-shadow .15s ease,color .15s ease}.segBtn:hover{background:transparent}@media (hover:hover){.segBtn:hover{background:var(--color-state-hover)}}.tabs.rubberTabs .tab.active:hover{background:transparent}.segBtn:active{background:var(--color-state-pressed);transform:scale(.97)}.segBtn:focus-visible{outline:none;box-shadow:inset 0 0 0 2px var(--color-border-focus)}.segBtn:disabled{opacity:.4;cursor:default}', h0 = `#app{--hc-on-accent:#f4f3f3;--hc-open-edge:rgba(255,255,255,.1);--hc-hair:inset 0 0 0 .2px var(--line),inset 0 -.2px 0 var(--line);--hc-hair-all:inset 0 0 0 .4px var(--line)}#app.light{--hc-open-edge:#e3e3e3}#homeView .card{padding:var(--inset);border-radius:var(--r-card);box-shadow:var(--hc-hair)}#homeView .card:has(>.activityHeader){padding-top:var(--ha-space-4, 16px);box-shadow:var(--hc-hair-all)}#homeView .activityHeader{height:28px;padding:0 var(--ha-space-4, 16px);gap:var(--ha-space-6, 24px);margin-bottom:var(--ha-space-4, 16px)}#homeView .activityHeader .activityIcon{display:none}:is(#homeView,.tfMoreBackdrop,.tfEditTray,.tfMiniPhone) .activityTitle{font:italic 500 18px/1.1 var(--font-tile);letter-spacing:-.02em;text-box:none}#homeView .card .activityRows{gap:0}#homeView .card .jointRows{padding:0;background:transparent}#homeView .card .activityRow{min-height:var(--tile-min);padding:var(--ha-space-2, 8px) var(--inset);gap:var(--ha-space-3, 12px);border-radius:var(--r-tile);grid-template-columns:var(--chip-size) minmax(0,1fr);background:transparent}#homeView .activityRowName{font:600 14px/20px var(--font-tile)}#homeView .activityRowMeta{font:400 16px/1.15 var(--font);margin:0}#homeView .card .activityRow.tap{cursor:pointer}#homeView .card .activityRow:is(.tap,:has(.tfName)){transition:background .15s ease,box-shadow .15s ease}#homeView .card .activityRow:is(.tap,:has(.tfName)):hover{background:var(--tile)}#homeView .wxWide{gap:var(--ha-space-4, 16px)}#homeView .wxCondition{display:flex;flex-direction:column;justify-content:space-between;gap:var(--ha-space-3, 12px);padding:var(--ha-space-3, 12px) var(--ha-space-4, 16px);border-radius:28px}#homeView .wxCondName{font:400 18px/1.2 var(--font)}@media (max-width:620px){#homeView .wxDeg{font-size:46px}#homeView .wxRange{font-size:20px}}.tfLabel{grid-column:1/-1}.tfCard{grid-column:span 6;align-self:start;display:flex;flex-direction:column}.tfIcon{display:grid;place-items:center;width:var(--chip-size);height:var(--chip-size);border-radius:var(--r-inner);flex:none;--mdc-icon-size:var(--glyph-size)}#app.house{--hc-icon:#3a3a3a;--hc-icon-ink:var(--text)}#app.house.light{--hc-icon:#e6e6e6;--hc-icon-ink:var(--title)}@media (max-width:620px){#app.house{--grid-gap:var(--ha-space-4, 16px)}#app.house .settingsTitle{font-size:32px}#app.house :is(.tfAreaHead,#settingsView>.settingsHeader) .back{margin-block:calc((32px * .92 - 40px) / 2)}#app.house :is(.tfAreaHead,#settingsView>.settingsHeader) .back svg{width:24px;height:24px}}@container wb-bento (width < 652px){#app.house .wbBento{gap:var(--grid-gap)}#app.house .wbItem[data-size=tile]{width:calc((100% - var(--grid-gap)) / 2)}}#app.house #homeView{overflow-anchor:none}.tfCard .activityRow .tfIcon{background:var(--hc-icon);color:var(--hc-icon-ink)}.tfCard .activityRow{display:grid;align-items:center}.tfBack{display:grid;place-items:center;width:36px;height:36px;padding:0;border:0;background:transparent;color:var(--text);cursor:pointer}.tfBack .icon{width:36px;height:36px}.tfGraph{display:block;width:100%;flex:1;min-height:80px}.tfGraph text{fill:var(--muted);font:400 11px var(--font)}.tfAction{display:flex;flex-direction:column;gap:var(--ha-space-3, 12px);padding:var(--ha-space-4, 16px);border-radius:28px;background:var(--card);box-shadow:var(--hc-hair)}.tfActionHead{display:flex;align-items:center;gap:var(--ha-space-3, 12px);min-width:0}.tfAction>.tfActionHead{margin-bottom:auto}.tfActionHead>:is(div,.tfName){min-width:0}.tfAction .tfIcon{border:0;padding:0;background:var(--hc-icon);color:var(--hc-icon-ink);cursor:pointer}.tfAction.on[data-light] .tfIcon{background:var(--light-soft);color:var(--light-ink)}.tfBar{position:relative;height:44px;border-radius:16px;background:var(--tile);overflow:hidden;cursor:pointer;touch-action:pan-y;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}:is(.tfBar,.tfTilt).held{outline:2px solid var(--primary);outline-offset:-2px}.tfBar i{position:absolute;inset:0 auto 0 0;background:linear-gradient(90deg,#ffc247,#fa0)}.tfBar .was{position:absolute;top:12px;bottom:12px;width:2px;margin-left:-1px;border-radius:1px;background:var(--text);opacity:.22}.tfBar:is(.ct,.hue) .was{width:3px;margin-left:-1.5px;border-radius:2px;background:#fff;box-shadow:0 0 0 1px #00000073;opacity:1}.tfBar:focus-visible{outline:2px solid var(--primary);outline-offset:2px}.tfBlock{grid-column:span 6;align-self:start;display:grid;align-content:start;min-width:0;container-type:inline-size}.tfActions{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:var(--ha-space-3, 12px)}.tfAction{grid-column:span 2}@container (max-width:289px){.tfActions{grid-template-columns:1fr}.tfAction{grid-column:auto}}.tfBar:after{content:"";position:absolute;top:0;right:0;bottom:0;left:0;border-radius:inherit;box-shadow:var(--hc-hair-all);pointer-events:none}.tfAction :is(.activityRowName,.activityRowMeta){white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#app.house #settingsView :is(.rubberTabs:not(.houseTabs),.settingsPane:not(#housePane)){display:none}#app.house #housePane{display:block}#housePane .houseTab{display:none}#housePane .houseTab.active{display:block}#housePane .toggleRow:has(>.switch){flex-direction:row-reverse;justify-content:flex-end}#housePane .toggleRow:has(>.switch)>div:first-child{flex:1}#housePane .toggleRow:has(>.themeChoice,>.settingsSelect){flex-direction:column;align-items:stretch;gap:var(--ha-space-3, 12px)}#housePane .toggleRow>.settingsSelect{width:100%}#housePane .themeChoice[hidden]{display:none}#housePane .houseTab>.card:has(>.tfSetGroup){gap:var(--ha-space-6, 24px)}#housePane .tfSetGroup{display:grid;gap:var(--ha-space-2, 8px)}#housePane .tfSetGroup>.sectionLabel{margin:0 var(--ha-space-4, 16px)}#housePane{container:housepane/inline-size}#housePane .tfLightCards{display:none}@container housepane (width < 720px){#housePane .houseTab .metaTableWrap{display:none}#housePane .tfLightCards{display:grid;gap:var(--ha-space-2, 8px)}}#housePane .wxLayoutBtn:disabled{opacity:.4;cursor:default}.tfTableNote{margin:0 0 var(--ha-space-3, 12px);padding:var(--ha-space-3, 12px) var(--ha-space-4, 16px);border-radius:var(--r-inner);background:color-mix(in srgb,var(--primary) 14%,transparent);color:var(--text)}.tfLightTable td{white-space:nowrap}.tfLightTable td strong{font:600 14px/20px var(--font-tile)}.tfLightTable .settingsSelect{min-width:150px}.tfLightTable .settingsSelect:disabled{opacity:.4}.tfDacPad{min-width:0}.tfDacPad>dual-controller-v3{display:block}.tfBento{grid-column:1/-1;min-width:0}.tfIcon.art{background-size:cover;background-position:center}.tfBar.ct{background:linear-gradient(90deg,#ff9e45,#ffd3a3 32%,#fff7ee 55%,#d7e7ff)}.tfBar.hue{background:linear-gradient(90deg,red,#ff0 17%,#0f0 33%,#0ff,#00f 67%,#f0f 83%,red)}.tfBar b{position:absolute;top:8px;bottom:8px;width:4px;margin-left:-2px;border-radius:2px;background:#fff;box-shadow:0 0 0 .5px #0006,0 1px 3px #00000040}.tfAction:not(.on) .tfBar:is(.ct,.hue){opacity:.45}.tfBar:is(.pos,.vol) i{background:var(--primary)}:is(.tfStep,.tfSeg,.tfBlocks,.tfTilt,.tfChips){font-family:var(--font-tile)}.tfStep{display:flex;align-items:center;height:44px;border-radius:16px;background:var(--tile);box-shadow:var(--hc-hair-all)}.tfStep button{flex:0 1 44px;min-width:32px;height:44px;min-height:0;padding:0;border:0;border-radius:16px;background:transparent;color:var(--text);cursor:pointer}.tfStep svg{display:block;width:22px;height:22px;margin:auto;fill:currentColor}.tfStep output{flex:1 0 auto;white-space:nowrap;text-align:center;font:500 20px/1.2 var(--font-tile);font-variant-numeric:tabular-nums}.tfSeg{display:flex;gap:var(--ha-space-1, 4px);height:44px;padding:var(--ha-space-1, 4px);border-radius:16px;background:var(--tile);box-shadow:var(--hc-hair-all)}.tfSeg button{flex:1;min-width:0;min-height:0;padding:0 var(--ha-space-2, 8px);border:0;border-radius:12px;background:transparent;color:var(--muted);font:600 14px/20px var(--font-tile);cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tfSeg button[aria-pressed=true]{background:var(--bright);color:var(--on-bright)}.tfSeg button:not([aria-pressed]){color:var(--text)}.tfSeg button:disabled{opacity:.4;cursor:default}.tfSeg svg{display:block;width:22px;height:22px;margin:auto;fill:currentColor}#housePane .themeChoice,.tfBoardMenu .tfHeightTabs,.wb .wbSegments{gap:var(--ha-space-1, 4px);padding:var(--ha-space-1, 4px);border:0;border-radius:16px;background:var(--tile);box-shadow:var(--hc-hair-all)}#housePane .themeChoice{display:flex;flex-wrap:nowrap;width:100%}#housePane .themeChoice>button{flex:1 1 0;overflow:hidden;text-overflow:ellipsis}:is(#housePane .themeChoice :is(.wxLayoutBtn,.themeBtn),.tfBoardMenu .tfHeightTabs button,.wb .wbSegments button){height:32px;min-width:0;min-height:0;padding:0 var(--ha-space-3, 12px);border:0;border-radius:12px!important;background:transparent;color:var(--muted);font:600 14px/20px var(--font-tile)!important;white-space:nowrap;cursor:pointer}:is(#housePane .themeChoice :is(.wxLayoutBtn,.themeBtn),.tfBoardMenu .tfHeightTabs button,.wb .wbSegments button):hover:not(:disabled):not([aria-pressed=true]):not([aria-checked=true]):not(.active){background:transparent;color:var(--text)}:is(#housePane .themeChoice :is(.wxLayoutBtn[aria-pressed=true],.themeBtn.active),.tfBoardMenu .tfHeightTabs button[aria-checked=true],.wb .wbSegments button[aria-pressed=true]){background:var(--bright);color:var(--on-bright)}.tfChips{display:flex;flex-wrap:wrap;gap:var(--ha-space-2, 8px)}.tfChips button{height:40px;min-height:0;padding:0 var(--ha-space-4, 16px);border:0;border-radius:16px;background:var(--tile);color:var(--text);font:600 14px/20px var(--font-tile);cursor:pointer;box-shadow:var(--hc-hair-all)}.tfChips button[aria-pressed=true]{background:var(--bright);color:var(--on-bright)}.tfCard .tfPlug .tfIcon{border:0;padding:0;cursor:pointer}.tfCardGraph{height:120px;padding:0 var(--inset)}.tfCardGraph .tfGraph{height:100%}.tfAction.on[data-tone=alarm] .tfIcon{background:#e53935;color:#fff}.tfName{flex:1;display:block;min-width:0;min-height:0;padding:0;border:0;border-radius:0;background:none;color:inherit;font:inherit;text-align:left;cursor:pointer}.tfName>span{display:block}.tfTitleBtn{min-height:0;padding:0;border:0;border-radius:0;background:none;color:inherit;text-align:left;cursor:pointer}.tfAreas{grid-column:1/-1;min-width:0}.tfBlocks{position:relative;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:var(--ha-space-1, 4px);height:44px;padding:var(--ha-space-1, 4px);border-radius:16px;background:var(--tile);box-shadow:var(--hc-hair-all);cursor:pointer;touch-action:none;-webkit-user-select:none;user-select:none;container:blocks/inline-size}.tfBlocks>span{position:relative;display:grid;place-items:center;overflow:hidden;border-radius:4px;transition:background .12s}.tfBlocks>span:first-child{border-radius:12px 4px 4px 12px}.tfBlocks>span:nth-child(4){border-radius:4px 12px 12px 4px}.tfBlocks:not(.fine)>span:hover{background:color-mix(in srgb,var(--text) 7%,transparent)}.tfBlocks i{position:absolute;inset:0 auto 0 0;border-radius:inherit;background:var(--primary)}.tfBlocks b{position:relative;color:var(--text);font:600 14px/1 var(--font-tile);transition:opacity .15s}.tfBlocks b small{font:inherit}@container blocks (width < 164px){.tfBlocks b small{display:none}}.tfBlocks b.lit{color:#fff}.tfBlocks.fine b{opacity:0}.tfTip{position:absolute;bottom:calc(100% + 8px);z-index:2;transform:translate(-50%);padding:var(--ha-space-1, 4px) var(--ha-space-2, 8px);border-radius:7px;background:var(--text);color:var(--card);font:700 12px/16px var(--font-tile);white-space:nowrap;pointer-events:none;opacity:0;transition:opacity .12s}.tfBlocks.fine .tfTip{opacity:1}.tfTilt{position:relative;display:flex;align-items:center;justify-content:space-between;height:44px;border-radius:16px;background:var(--tile);box-shadow:var(--hc-hair-all);cursor:pointer;touch-action:pan-y;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}.tfTilt i{position:absolute;top:4px;bottom:4px;left:4px;border-radius:12px;background:var(--primary)}.tfTilt span{position:relative;padding:0 var(--ha-space-4, 16px);color:var(--text);font:600 14px/1 var(--font-tile)}.tfTilt span.lit{color:#fff}:is(.tfBlocks,.tfTilt):focus-visible{outline:2px solid var(--primary);outline-offset:2px}.tfCoverBtns svg{fill:none}.tfCoverArt{align-self:center;width:min(294px,100%,max(150px,100vh - 520px));aspect-ratio:1;border-radius:24px;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent}.tfCoverArt.x{cursor:ew-resize}.tfCoverArt.y{cursor:ns-resize}.tfCoverArt:focus-visible{outline:none;box-shadow:0 0 0 3px var(--primary)}.tfCoverArt svg{display:block;width:100%;height:100%}.tfSide{grid-column:1/-1;align-self:start;min-width:0}.tfSideLabel{display:flex;align-items:baseline;justify-content:space-between;gap:var(--ha-space-4, 16px);margin-right:var(--ha-space-6, 24px)}#homeView .tfSide.tfSums .card .activityRows{grid-template-columns:repeat(auto-fill,minmax(min(150px,calc(50% - 10px)),1fr))}#homeView .tfSide.tfFavs .card .activityRows{grid-template-columns:repeat(auto-fill,minmax(min(240px,calc(50% - 10px)),1fr))}#homeView .tfSum .tfIcon{background:var(--sum,var(--hc-icon));color:var(--sum-ink,var(--hc-icon-ink))}#app.house .tfSum{--sum-ink:var(--sum-d,var(--hc-icon-ink))}#app.house.light .tfSum{--sum-ink:var(--sum-l,var(--hc-icon-ink))}#app.house .tfSum[data-summary=climate]{--g0:var(--g0-d);--g1:var(--g1-d);--g2:var(--g2-d)}#app.house.light .tfSum[data-summary=climate]{--g0:var(--g0-l);--g1:var(--g1-l);--g2:var(--g2-l)}#app.house .tfSum[data-summary=climate] .tfIcon svg :is(path,circle,rect):not(mask *){fill:url(#hcClimateGrad)}.tfGradDefs{position:absolute;width:0;height:0;overflow:hidden;pointer-events:none}.tfSide :is(.activityRowName,.activityRowMeta){white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tfSide .activityRow>div{min-width:0}:is(.tfCard,.tfMoreList,.tfMoreActions) .tfPlug.on[data-light] .tfIcon{background:var(--light-soft);color:var(--light-ink)}:is(.tfCard,.tfMoreList,.tfMoreActions) .tfPlug.on[data-tone=alarm] .tfIcon{background:#e53935;color:#fff}.tfMoreList{display:flex;flex-direction:column;gap:var(--ha-space-4, 16px)}.tfMoreGroupName{margin:0 0 var(--ha-space-1, 4px) var(--ha-space-3, 12px);color:var(--muted);font:500 13px/18px var(--font)}.tfMoreTiles{display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}.tfMoreTiles.single{grid-template-columns:1fr}.tfMoreList .activityRow{display:grid;grid-template-columns:var(--chip-size) minmax(0,1fr);align-items:center;gap:var(--ha-space-3, 12px);min-height:var(--tile-min);padding:var(--ha-space-2, 8px) var(--inset);border-radius:var(--r-tile);transition:background .15s ease}.tfMoreList .activityRow:hover{background:var(--tile)}.tfMoreList .activityRow .tfIcon{background:var(--hc-icon);color:var(--hc-icon-ink)}.tfMoreList .tfPlug .tfIcon{border:0;padding:0;cursor:pointer}.tfMoreList .tfPick{grid-template-columns:var(--chip-size) minmax(0,1fr) auto}.tfMoreList :is(.activityRowName,.activityRowMeta){white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tfStar{display:grid;place-items:center;width:36px;height:36px;min-height:0;padding:0;border:0;background:none;color:var(--muted);cursor:pointer}.tfStar[aria-pressed=true]{color:#fa0}.tfStar svg{width:24px;height:24px}.tfMoreHead .activityTitle{flex:1;min-width:0}.tfMoreBackdrop{position:fixed;top:0;right:0;bottom:0;left:0;z-index:180;display:grid;place-items:center;padding:var(--ha-space-4, 16px);background:#00000073}.tfMoreBackdrop,.tfMore,.tfMoreSideInner,.tfMoreSideBody{overscroll-behavior:contain}.tfMoreBackdrop[hidden]{display:none}.tfMoreBackdrop.tfMoreUnder{z-index:179;pointer-events:none}.tfMore{flex:none;width:440px;max-width:100%;min-height:0;overflow:auto;display:flex;flex-direction:column;gap:var(--ha-space-4, 16px);padding:var(--ha-space-5, 20px);border-radius:var(--r-card);background:var(--card);box-shadow:var(--hc-hair-all)}.tfMoreHead{display:flex;align-items:center;justify-content:space-between;gap:var(--ha-space-3, 12px);min-height:36px}.tfMoreState{font:500 28px/1.15 var(--font-tile);letter-spacing:-.01em}.tfMoreSub{margin-top:var(--ha-space-1, 4px);color:var(--muted);font:500 13px/18px var(--font)}.tfMoreState.live{color:var(--primary)}.tfMoreRows{display:flex;flex-direction:column}.tfMoreRow{display:flex;justify-content:space-between;gap:var(--ha-space-4, 16px);padding:var(--ha-space-3, 12px) 0;box-shadow:inset 0 -.4px 0 var(--line);font:400 14px/20px var(--font)}.tfMoreRow span:first-child{color:var(--muted)}.tfMoreNote{color:var(--muted);font:400 12px/16px var(--font)}@media (max-width:1199px) and (min-width:901px){.tfCard{grid-column:span 6}.tfBlock{grid-column:span 12}}@media (max-width:900px){.tfCard,.tfBlock{grid-column:auto}}.tfMoreTileHead .tfName{display:grid;flex:1;min-width:0;cursor:default}.tfMoreTileHead :is(.activityRowName,.activityRowMeta){white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tfMoreTileHead .tfIcon{border:0;padding:0;background:var(--hc-icon);color:var(--hc-icon-ink);cursor:pointer}.tfMoreTileHead div.tfIcon{cursor:default}.tfMoreTileHead.on[data-light] .tfIcon{background:var(--light-soft);color:var(--light-ink)}.tfMoreTileHead.on[data-tone=alarm] .tfIcon{background:#e53935;color:#fff}.tfMorePages{display:grid;grid-auto-flow:column;grid-auto-columns:100%;align-items:start;gap:var(--ha-space-4, 16px);flex:none;overflow-x:auto;overflow-y:hidden;overscroll-behavior-x:contain;scroll-snap-type:x mandatory;scrollbar-width:none;transition:height .25s cubic-bezier(.2,.7,.3,1)}@media (prefers-reduced-motion:reduce){.tfMorePages{transition:none}}.tfMorePages::-webkit-scrollbar{display:none}.tfMorePage{display:flex;flex-direction:column;gap:var(--ha-space-4, 16px);min-width:0;scroll-snap-align:start;scroll-snap-stop:always}.tfMoreSpace{flex:none;display:flex;flex-direction:column;justify-content:space-between;gap:var(--ha-space-3, 12px);height:224px;padding:var(--ha-space-4, 16px);border-radius:16px;background:var(--tile);overflow:hidden}.tfMoreSpace.tfMoreFill{justify-content:center;align-items:center;height:auto;padding:0;background:none;border-radius:0}.tfMoreSpace.tfMoreFill>.tfCoverArt{width:100%;height:auto;max-width:none;align-self:center}.tfMoreSpace.tfMoreFill>.tfDacPad{width:100%;height:100%}.tfMoreBig{display:flex;align-items:baseline;min-width:0;font:500 64px/1 var(--font-tile);letter-spacing:-.03em;white-space:nowrap}.tfMoreBig.live{color:var(--primary)}.tfMoreNum{overflow:hidden;text-overflow:ellipsis}.tfMoreUnit{margin-inline-start:var(--ha-space-2, 8px);font-size:24px;letter-spacing:0}.tfMoreFacts{display:flex;flex:1;flex-direction:column;justify-content:space-evenly;min-height:0}.tfMoreFact{display:flex;justify-content:space-between;gap:var(--ha-space-4, 16px);font:400 14px/20px var(--font)}.tfMoreFact span:first-child{color:var(--muted)}.tfMoreFact span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tfMoreGraph{display:flex;flex:none;flex-direction:column;gap:var(--ha-space-2, 8px)}.tfMoreGraph .tfMoreGroupName{margin:0}.tfMoreGraph .tfGraph.tfDay{width:100%}.tfMoreDots{display:flex;flex:none;justify-content:center;gap:var(--ha-space-1, 4px);margin-top:calc(var(--ha-space-1, 4px) * -1)}.tfMoreDots button{display:grid;place-items:center;width:24px;height:24px;min-height:0;padding:0;border:0;background:none;cursor:pointer}.tfMoreDots button:before{content:"";width:8px;height:8px;border-radius:50%;background:var(--muted);opacity:.45;transition:opacity .15s ease,background .15s ease}.tfMoreDots button[aria-selected=true]:before{background:var(--text);opacity:1}.tfMoreDots.tfMorePageIcons{gap:var(--ha-space-1, 4px);align-self:center;margin-top:0;padding:var(--ha-space-1, 4px);border-radius:20px;background:var(--tile)}.tfMoreDots.tfMorePageIcons button{width:48px;height:32px;border-radius:16px;color:var(--muted);transition:background .15s ease,color .15s ease}.tfMoreDots.tfMorePageIcons button:before{display:none}.tfMoreDots.tfMorePageIcons button svg{width:20px;height:20px;fill:currentColor}.tfMoreDots.tfMorePageIcons button[aria-selected=true]{background:var(--text);color:var(--card)}.tfMoreDots.tfMorePageIcons button:not([aria-selected=true]):hover{color:var(--text)}#homeView .grid>.tfDashTiles>.tfAction.tfHeadOnly,#homeView .grid .tfAction.tfHeadOnly{align-self:start}.tfMoreLink{margin-top:auto}.tfMoreLink svg{transform:none!important}.tfMorePage .tfMoreRows{flex:none}#app.showDensity #homeView :is(.card,.tfAction){position:relative;outline:1px dashed color-mix(in srgb,var(--primary) 70%,transparent);outline-offset:-1px}#app.showDensity #homeView :is(.card,.tfAction):after{content:attr(data-h);position:absolute;top:6px;right:12px;z-index:5;padding:2px var(--ha-space-2, 8px);border-radius:99px;background:var(--primary);color:#fff;font:600 11px/16px var(--font);pointer-events:none}.densityBadge{position:fixed;left:50%;bottom:calc(16px + env(safe-area-inset-bottom,0px));z-index:80;transform:translate(-50%);display:flex;align-items:center;gap:var(--ha-space-3, 12px);padding:var(--ha-space-2, 8px) var(--ha-space-4, 16px);border-radius:99px;background:var(--bright);color:var(--on-bright);font:600 13px/18px var(--font);box-shadow:0 6px 20px #00000040;pointer-events:none;white-space:nowrap}.densityBadge[hidden]{display:none}.densityBadge b{font-variant-numeric:tabular-nums}.densityBadge small{font-weight:400;opacity:.75}#homeView .card.tfCard{container-type:inline-size}#homeView .card.tfCard .activityRows{grid-template-columns:repeat(2,minmax(0,1fr));gap:0}@container (max-width:279px){#homeView .card .activityRows{grid-template-columns:1fr}}.tfMorePair{position:relative;display:flex;align-items:stretch;max-width:100%;max-height:calc(100vh - 32px);max-height:calc(100dvh - 32px)}#app[data-more=sheet] .tfMoreBackdrop{place-items:end center;padding:0}#app[data-more=sheet] .tfMorePair{max-height:85vh;animation:tfSheetIn .28s cubic-bezier(.2,.7,.3,1)}#app[data-more=sheet] .tfMorePair.still{animation:none}#app[data-more=sheet] .tfMore{width:min(640px,100vw)}#app[data-more=sheet] :is(.tfMore,.tfMoreSideInner){border-radius:var(--r-card) var(--r-card) 0 0}@keyframes tfSheetIn{0%{transform:translateY(100%)}}.tfDetailsBtn{display:flex;flex:none;align-items:center;justify-content:space-between;gap:var(--ha-space-3, 12px);width:100%;height:44px;min-height:0;padding:0 var(--ha-space-3, 12px) 0 var(--ha-space-4, 16px);border:0;border-radius:16px;background:var(--tile);color:var(--text);font:600 14px/20px var(--font-tile);cursor:pointer}.tfDetailsBtn svg{width:20px;height:20px;transition:transform .2s ease}.tfDetailsBtn[aria-expanded=true] svg{transform:rotate(180deg)}.tfMoreSide{position:absolute;top:0;bottom:0;left:100%;width:0;overflow:hidden;visibility:hidden;transition:width .28s cubic-bezier(.2,.7,.3,1),visibility 0s linear .28s}.tfMorePair.details .tfMoreSide{width:312px;visibility:visible;transition:width .28s cubic-bezier(.2,.7,.3,1)}.tfMoreSideInner{box-sizing:border-box;display:flex;flex-direction:column;gap:var(--ha-space-4, 16px);width:300px;height:100%;margin-left:var(--ha-space-3, 12px);padding:var(--ha-space-5, 20px);overflow:auto;border-radius:var(--r-card);background:var(--card);box-shadow:var(--hc-hair-all)}.tfMoreSideInner .tfMoreHead{justify-content:flex-start}.tfMorePair.over .tfMoreSide{position:absolute;top:0;right:0;bottom:0;left:0;z-index:1;width:auto;transform:translate(24px);opacity:0;transition:transform .25s cubic-bezier(.2,.7,.3,1),opacity .2s ease,visibility 0s linear .25s}.tfMorePair.over.details .tfMoreSide{width:auto;transform:none;opacity:1;transition:transform .25s cubic-bezier(.2,.7,.3,1),opacity .2s ease}.tfMorePair.over .tfMoreSideInner{width:100%;margin:0}@media (max-width:620px){.tfMoreSideInner{border-radius:var(--r-card) var(--r-card) 0 0}}@media (prefers-reduced-motion:reduce){.tfMorePair,.tfMoreSide{animation:none!important;transition:none!important}}.tfAreaPanel .icon{width:22px;height:22px}#app .hcAreaPanel.tfAreaPanel{padding:0}#app .hcAreaPanel.tfAreaPanel.active{border-radius:28px}.tfAreaPanel .panelExpanded>.tfRoomTile{height:100%;box-sizing:border-box;background:none;box-shadow:none}#app.tfBoard .tfAreaPanel .tfRoomTile[data-rows="1"]{padding:var(--ha-space-2, 8px)}#app.tfBoard .tfAreas[data-rows="1"] .hcAreaPanel.tfAreaPanel.active{border-radius:24px}.tfAreaIcon{flex:none;border:0;padding:0;background:var(--hc-icon);color:var(--hc-icon-ink);--mdc-icon-size:22px}button.tfAreaIcon{cursor:pointer}.tfAreaGlyph{display:grid;place-items:center}.tfAreaHead{grid-column:1/-1;margin-bottom:0}#app.tfAreaOpen:not(.tfWeatherOpen) #homeView .grid>.tfBento{display:none}#app.tfWeatherOpen #homeView .grid>.tfBento .wbBento{margin:0;padding:0;justify-content:flex-start}#app.tfWeatherOpen .tfBento.tfPegs .wbBento{display:grid;grid-template-columns:repeat(var(--peg-n),var(--peg-w));grid-auto-rows:var(--tile-min);grid-auto-flow:row dense;align-items:stretch;gap:var(--ha-space-4, 16px);max-width:none}#app.tfWeatherOpen .tfBento.tfPegs .wbItem{width:auto;min-height:0;align-self:stretch;display:flex;flex-direction:column}#app.tfWeatherOpen .tfBento.tfPegs .wbItem>*{flex:1;min-height:0}#app.tfWeatherOpen .tfBento.tfPegs .wbItem[data-size=wide]{grid-column:span 2;grid-row:span 5}#app.tfWeatherOpen .tfBento.tfPegs .wbItem[data-size=double]{grid-column:span 2;grid-row:span 4}#app.tfWeatherOpen .tfBento.tfPegs .wbItem[data-size=tile]{grid-column:span 1;grid-row:span 4}#app.tfWeatherOpen .tfBento.tfPegs .wbCard.wbSquare{aspect-ratio:auto}#app.tfWeatherOpen .tfBento.tfPegs .wbWeather .wbNow{margin-bottom:auto}#app.tfWeatherOpen .tfBento.tfPegs :is(.wbStripScroll,.wbBars .wbDayBars,.wbBars.wbTabbed .wbDayBars){min-height:0}#app.tfBoard .tfAreas[data-rows="5"] .tfACMain{position:absolute;left:10px;right:10px;bottom:170.3px;max-width:none;text-align:center}#app.tfBoard .tfAreas[data-rows="4"] .tfACMain{position:absolute;left:10px;right:10px;bottom:164.1px;max-width:none;text-align:center}.tfACollapsed{flex-direction:column;justify-content:space-between;padding:var(--ha-space-4, 16px) 0 var(--ha-space-3, 12px);container-type:inline-size}.tfACTop{display:flex;flex-direction:column;align-items:center;gap:var(--ha-space-2, 8px);max-width:calc(100% - 20px)}.tfACMain{max-width:calc(100% - 20px);font:200 32px/1.2 var(--font-tile);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tfACName{max-width:100%;font:600 16px/17.5px var(--font);letter-spacing:-.1px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tfACTiles{display:grid;grid-template-columns:repeat(2,var(--tile-min));min-height:var(--tile-min)}.tfACTiles:has(>:nth-child(3)){margin-top:calc(var(--tile-min) * -1)}.tfACTile{display:grid;place-items:center;width:var(--tile-min);height:var(--tile-min)}.tfACTile .tfIcon{background:var(--hc-icon);color:var(--hc-icon-ink)}.tfACTile .tfIcon[data-light]{background:var(--light-soft);color:var(--light-ink)}.tfACTile .tfIcon.alert{background:#e53935;color:#fff}@container (max-width:119px){.tfACTiles{grid-template-columns:var(--tile-min)}.tfACTile:nth-child(n+3){display:none}.tfACTiles:has(>:nth-child(2)){margin-top:calc(var(--tile-min) * -1)}}.tfMore.wide{width:min(1040px,100vw - 32px);padding:40px;gap:var(--ha-space-8, 32px);background:var(--bg)}#app[data-more=sheet] .tfMore.wide{width:min(1040px,100vw)}.tfMorePair.over .tfMore.wide+.tfMoreSide .tfMoreSideInner{gap:var(--ha-space-8, 32px);padding:40px;background:var(--bg)}#app :is(.tfMore.wide>.tfMoreHead,.tfMorePair.over .tfMore.wide+.tfMoreSide .tfMoreHead){margin:-20px -20px 0 0}#app :is(.tfMore.wide>.tfMoreHead,.tfMorePair.over .tfMore.wide+.tfMoreSide .tfMoreHead) .activityTitle{font-size:24px}@media (max-width:620px){#app :is(.tfMore.wide>.tfMoreHead,.tfMorePair.over .tfMore.wide+.tfMoreSide .tfMoreHead){margin:0}}@media (min-width:621px){#app:not([data-more=sheet]) .tfMoreBackdrop.wide{place-items:start center}}.tfMoreNowRow{display:flex;align-items:center;justify-content:space-between;gap:var(--ha-space-4, 16px)}.tfMore.wide .tfMoreGroup{display:flex;flex-direction:column;gap:var(--ha-space-4, 16px)}.tfMore.wide .tfMoreGroupName{margin:0;color:var(--text);font:400 18px/1.2 var(--font);letter-spacing:-.01em}.tfMoreActions{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(260px,100%),1fr));gap:var(--ha-space-4, 16px)}.tfMoreActions .tfAction{grid-column:auto}.tfMoreBackdrop{grid-template-columns:minmax(0,1fr)}.tfMoreActions .tfAction{min-width:0}.tfMoreActions>.activityRow{align-self:start;display:grid;grid-auto-flow:column;grid-template-columns:auto minmax(0,1fr);align-items:center;align-content:start;gap:var(--ha-space-3, 12px);min-width:0;padding:var(--ha-space-4, 16px);border-radius:28px;background:var(--card);box-shadow:var(--hc-hair)}.tfMoreActions>.activityRow .tfIcon{background:var(--hc-icon);color:var(--hc-icon-ink)}.tfMoreActions>.tfPlug .tfIcon{border:0;padding:0;cursor:pointer}.tfMoreActions>.activityRow :is(.activityRowName,.activityRowMeta){display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tfMoreActions>.activityRow.alert .activityRowMeta{color:var(--danger)}@media (max-width:620px){.tfMore.wide,.tfMorePair.over .tfMore.wide+.tfMoreSide .tfMoreSideInner{width:100%;padding:var(--ha-space-5, 20px) var(--ha-space-4, 16px);gap:var(--ha-space-6, 24px)}}#app.tfDash #homeView{max-width:none;container:tfdash/inline-size}#app.tfDash #homeView .grid{display:flex;flex-wrap:wrap;align-items:flex-start;align-content:flex-start}#app.tfDash .tfDashTitle{order:1!important;flex:0 0 100%;margin:0}#app.tfDash .tfDashBarRow{order:2!important;flex:0 0 100%;display:flex;min-width:0}#app.tfDash .tfDash-wx{order:var(--o,3)!important}#app.tfDash .tfAreas{order:var(--o,4)!important}#app.tfDash .tfDash-favs{order:var(--o,5)!important}#app.tfDash .tfDash-act{order:var(--o,6)!important}#app.tfDash .tfDash-energy{order:var(--o,7)!important}#app.tfDash .tfDash-avg{order:var(--o,8)!important}#app.tfDash :is(.tfDash-aq,.tfDash-pollen,.tfDash-radar,.tfDash-hourly,.tfDash-sun,.tfDash-moon,.tfDash-uv,.tfDash-humidity,.tfDash-pressure,.tfDash-wind,.tfDash-visibility){order:var(--o,8)!important}#app.tfDash .tfDashTiles>*{order:var(--o,9)}#app.tfDash :is(.tfDash-wx,.tfDash-favs,.tfDash-act,.tfDash-energy,.tfDash-avg){flex:1 1 460px;max-width:520px;min-width:0}@container tfdash (width < 640px){#app.tfDash :is(.tfDash-wx,.tfDash-favs,.tfDash-act,.tfDash-energy,.tfDash-avg){flex-basis:100%;max-width:none}}#app .tfNotAdded{display:none!important}#app.tfDash .tfAreas{flex:none;width:min(var(--areas-w,1131px),100%)}@media (min-width:901px){#app.tfDash .tfAreaGallery{overflow-x:auto;scrollbar-width:none}#app.tfDash .tfAreaGallery::-webkit-scrollbar{display:none}#app.tfDash .tfAreaPanel.active{flex:0 0 var(--area-open,409px)}#app.tfDash .tfAreaPanel:not(.active){flex:1 0 128px}}.tfAreaPhone{display:none}@media (max-width:620px){#app .tfAreas .tfAreaGallery{display:none}#app .tfAreas .tfAreaPhone{display:flex;flex-direction:column;gap:var(--ha-space-4, 16px)}.tfAreaStage{position:relative;flex:none;aspect-ratio:1325/982;min-height:0;overflow:clip;touch-action:pan-y}.tfAreaStage>.tfRoomTile{height:100%;box-sizing:border-box;overflow:hidden}.tfAreaPicks{display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:var(--ha-space-2, 8px);padding:0 var(--ha-space-4, 16px)}#app .tfAreaPick{width:100%;height:auto;aspect-ratio:1;border:0;padding:0;border-radius:40%;background:var(--hc-icon);color:var(--hc-icon-ink);cursor:pointer}#app .tfAreaPick.on[data-light]{background:var(--light-soft);color:var(--light-ink)}.tfAreaStage>.tfAreaGoing{position:absolute;top:0;right:0;bottom:0;left:0;pointer-events:none;animation:tfAreaOut .32s cubic-bezier(.2,.7,.3,1) forwards}.tfAreaStage>.tfAreaLand{animation:tfAreaIn .32s cubic-bezier(.2,.7,.3,1) backwards}}@keyframes tfAreaOut{to{translate:calc(var(--dir,1) * (-100% - 16px)) 0}}@keyframes tfAreaIn{0%{translate:calc(var(--dir,1) * (100% + 16px)) 0}}@media (prefers-reduced-motion:reduce){.tfAreaStage>*{animation:none!important}}#app.tfDash .tfDash-bar{flex:none;max-width:100%}#app.tfDash #homeView .card.tfDash-bar{container-type:normal}#homeView .card.tfDash-bar .activityRows{display:grid;grid-template-columns:repeat(var(--bar-cols,6),240px);gap:var(--ha-space-2, 8px)}#homeView .card.tfDash-bar .activityRow{min-width:0}@container tfdash (width < 640px){#app.tfDash .tfDash-bar{width:100%}#homeView .card.tfDash-bar .activityRows{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--ha-space-2, 8px)}#homeView .card.tfDash-bar .activityRow{min-width:0}#app.tfDash .tfDash-bar :is(.activityRowName,.activityRowMeta){overflow:hidden;text-overflow:ellipsis}#app.tfDash .tfDashTitle{padding:0 var(--ha-space-4, 16px);box-sizing:border-box}}#app.tfDash .tfDashCard:not(.tfDash-bar){container-type:inline-size}#homeView .card.tfDash-act .activityRows{grid-template-columns:minmax(0,1fr)}#homeView .card.tfDash-act>.activityRows{flex:none;margin-top:auto;max-height:300px;overflow-y:auto;overscroll-behavior:contain;scroll-snap-type:y mandatory;scroll-behavior:smooth;scrollbar-width:thin;scrollbar-color:color-mix(in srgb,var(--text) 25%,transparent) transparent}#homeView .card.tfDash-act>.activityRows>.activityRow{scroll-snap-align:start}#homeView .card.tfDash-energy .activityRows{grid-template-columns:repeat(2,minmax(0,1fr))}.tfDashCard :is(.activityRowName,.activityRowMeta){white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tfDashCard .activityRow>*{min-width:0}.tfDashNone{margin:0;padding:var(--inset) var(--ha-space-4, 16px);color:var(--muted)}.tfDashBento{display:flex;flex-direction:column;min-width:0}#app:not(.tfDash) .tfDashBento{display:none}.tfDashBento:not(:has(.wbItem:not([hidden]))){display:none}.tfDashBento .wb{flex:1;display:flex;flex-direction:column;min-width:0}.tfDashBento .wbBento{flex:1;max-width:none;margin:0;padding:0;display:flex;align-items:stretch}#app .tfDashBento .wbItem{width:100%;align-self:stretch;display:flex;flex-direction:column}#app.house .tfDashBento .wbItem[data-size]{width:100%}#app .tfDashBento .wbItem>.wbCard{flex:1;min-height:0}.tfDash-wx .wbCondition{display:none}#app.tfDash .tfDashTiles{display:contents}.tfDashTiles>:is(.tfAction,.tfDac){flex:none;align-self:stretch;width:calc((100% - var(--grid-gap,8px)) / 2);min-width:0;grid-column:auto}#app.tfBoard #homeView .grid{display:block;position:relative}#app.tfBoard .tfBoardItem{position:absolute;z-index:1;margin:0;max-width:none;min-height:0;box-sizing:border-box}#app.tfEditing.tfBoardReady .tfBoardItem{transition:left .25s cubic-bezier(.2,.7,.3,1),top .25s cubic-bezier(.2,.7,.3,1),height .25s cubic-bezier(.2,.7,.3,1)}#app.tfBoard .tfBoardHidden{display:none!important}#app.tfBoard .tfDashBento .wbWeather .wbNow{margin-bottom:auto}#app.tfBoard .tfDashBento .wbCard.wbSquare{aspect-ratio:auto}#app.tfBoard .tfAreas .hcAreaGallery,#app.tfBoard .tfAreas .hcAreaPanel{height:100%;min-height:0}.tfBoardCells{position:absolute;top:0;left:0;z-index:0;pointer-events:none;color:var(--text)}.tfBoardCells svg{display:block;overflow:visible}.tfBoardCells pattern circle{fill:currentColor;fill-opacity:.16}.tfBoardCells .tfGridCross{fill:none;stroke:currentColor;stroke-opacity:.45;stroke-width:1.5;stroke-linecap:round}#app.tfEditing .tfBoardItem:not(.tfDashTitle,.tfDashBarRow,.tfDashBento){outline:1.5px solid var(--primary);outline-offset:-1.5px;border-radius:var(--r-card)}#app.tfEditing .tfBoardItem:is(.tfAction,.tfDac){border-radius:28px}#app.tfEditing .tfAreas{border-radius:24px}#app.tfEditing .tfDashBento .wbCard{outline:1.5px solid var(--primary);outline-offset:-1.5px}#app.tfEditing .tfBoardItem:not(.tfDashTitle,.tfDashBarRow){cursor:grab;overflow:visible;-webkit-user-select:none;user-select:none;touch-action:none}.tfEditChips{position:absolute;inset:-8px -8px auto -8px;z-index:5;height:40px;display:flex;justify-content:flex-end;pointer-events:none}.tfEditGrip{position:absolute;top:-10px;left:50%;display:grid;place-items:center;width:80px;height:40px;border-radius:var(--r-inner);background:var(--text);color:var(--card);transform:translate(-50%);pointer-events:auto;cursor:grab}.tfEditGrip svg{width:24px;height:24px;fill:currentColor}.tfEditChip{display:grid;place-items:center;width:28px;height:28px;min-height:0;padding:0;border:0;border-radius:50%;background:var(--text);color:var(--card);pointer-events:auto;cursor:pointer}.tfEditChip svg{width:18px;height:18px;fill:currentColor}.tfEditChip:focus-visible{outline:2px solid var(--primary);outline-offset:2px}#app.tfEditing .tfBoardItem.tfDragging{z-index:20;transition:none!important;scale:1.02;cursor:grabbing;filter:drop-shadow(0 10px 30px rgba(0,0,0,.35))}.tfBoardLand{position:absolute;z-index:1;box-sizing:border-box;border:1.5px dashed var(--primary);border-radius:28px;background:color-mix(in srgb,var(--primary) 8%,transparent);pointer-events:none;transition:left .2s,top .2s,width .2s,height .2s}.tfBoardMenu{position:absolute;z-index:30;display:grid;gap:2px;min-width:200px;padding:var(--ha-space-2, 8px);border-radius:var(--r-tile);background:var(--card);box-shadow:var(--hc-hair-all),0 10px 30px #00000059}.tfBoardMenu button{display:flex;align-items:center;min-height:40px;padding:0 var(--ha-space-3, 12px);border:0;border-radius:var(--r-inner);background:transparent;color:var(--text);font:500 14px/20px var(--font);text-align:start;cursor:pointer}.tfBoardMenu button:hover:not(:disabled),.tfBoardMenu button:focus-visible{background:var(--tile);outline:none}.tfBoardMenu button:disabled{opacity:.4;cursor:default}.tfHeight{display:grid;gap:var(--ha-space-2, 8px);padding:var(--ha-space-2, 8px) var(--ha-space-2, 8px) var(--ha-space-2, 8px)}.tfHeightLabel{padding:0 var(--ha-space-2, 8px);color:var(--muted);font:500 12px/16px var(--font)}.tfHeightTabs{display:grid;grid-template-columns:repeat(5,1fr)}.tfBoardMenu .tfHeightTabs button{justify-content:center}.tfBoardMenu .tfHeightTabs button:disabled{opacity:.35}.tfWidth{padding-top:0}.tfWidth .tfHeightTabs{grid-template-columns:repeat(3,auto)}.tfShow .tfHeightTabs{grid-template-columns:repeat(2,1fr)}.tfSourceList{display:grid;gap:2px}.tfBoardMenu .tfSourceList button[aria-checked=true]{background:var(--bright);color:var(--on-bright)}.tfBoardMenu .tfSourceList button[aria-checked=true]:hover{background:var(--bright)}.tfBoardMenu .tfWidth .tfHeightTabs button{white-space:nowrap}#app.tfBoard .tfBoardItem:is(.tfDash-favs,.tfDash-act)>.activityRows{grid-auto-rows:var(--fill-row,var(--tile-min));row-gap:var(--fill-gap,0px);column-gap:var(--ha-space-2, 8px);margin-top:0}#app.tfBoard .tfBoardItem:is(.tfDash-favs,.tfDash-act)>.activityRows>.activityRow{min-height:0;height:var(--fill-row,var(--tile-min));box-sizing:border-box}#app.tfBoard .tfBoardItem.tfDashCard[data-rows="1"]{padding:0;gap:0}#app.tfBoard .tfBoardItem.tfDashCard[data-rows="1"]>.activityHeader,#app.tfBoard .tfBoardItem.tfDashCard[data-rows="1"]>.tfDashGraph{display:none}#app.tfBoard .tfBoardItem.tfDashCard[data-rows="1"]>.activityRows{margin:0;flex:1;grid-auto-rows:100%}#app.tfBoard .tfBoardItem.tfDashCard[data-rows="1"]>.activityRows>.activityRow{height:100%;min-height:0;padding-block:0}#app.tfBoard .tfBoardItem.tfAction[data-rows="1"]{padding:var(--ha-space-2, 8px);border-radius:24px}.tfRoomTile{cursor:pointer}.tfRoomTile .tfRoomIcon{border:0;padding:0;background:var(--hc-icon);color:var(--hc-icon-ink)}.tfRoomTile button.tfRoomIcon{cursor:pointer}#app .tfRoomTile .tfIcon.tfIconOpen{border:0;padding:0;background-color:transparent!important;color:var(--hc-icon-ink);cursor:pointer}.tfRoomInline,.tfRoomSub{display:none}.tfRoomReading{display:flex;flex-direction:column;align-items:flex-start;align-self:flex-start;gap:var(--ha-space-1, 4px);min-width:0;max-width:100%;padding:0;border:0;border-radius:8px;background:none;color:inherit;font:inherit;text-align:start;cursor:pointer}.tfRoomBig{overflow:hidden;color:var(--text);font:300 36.8px/36.8px var(--font-tile);letter-spacing:-.74px;white-space:nowrap;text-overflow:ellipsis}#app.tfBoard .tfRoomTile[data-rows="4"] .tfRoomBig{font-size:41.6px;line-height:41.6px;letter-spacing:-1.54px}#app.tfBoard .tfRoomTile[data-rows="5"] .tfRoomBig{font-size:51.2px;line-height:51.2px;letter-spacing:-1.54px}.tfRoomTile:not([data-rows="1"]) :is(.tfRoomDevices,.tfRoomHeads){margin-top:auto}.tfRoomTile>.tfActionHead{margin-bottom:0}.tfRoomSub{overflow:hidden;color:var(--text);font:400 16px/1.15 var(--font);letter-spacing:-.02em;white-space:nowrap;text-overflow:ellipsis}.tfRoomDevices{display:flex;gap:var(--ha-space-3, 12px)}.tfRoomDevices .tfIcon{border:0;padding:0;background:var(--hc-icon);color:var(--hc-icon-ink);cursor:pointer}.tfRoomDevices .tfIcon.on[data-light]{background:var(--light-soft);color:var(--light-ink)}#app.tfBoard .tfRoomTile[data-rows="1"] .tfRoomInline{display:inline}#app.tfBoard .tfRoomTile[data-rows="1"] :is(.tfRoomReading,.tfRoomDevices),#app.tfBoard .tfRoomTile[data-rows="2"] .tfRoomDevices{display:none}#app.tfBoard .tfRoomTile:is([data-rows="4"],[data-rows="5"]) .tfActionHead .activityRowMeta{display:none}#app.tfBoard .tfRoomTile:is([data-rows="4"],[data-rows="5"]) .tfRoomSub{display:block}#app.tfBoard .tfRoomTile[data-cols="1"]:is([data-rows="3"],[data-rows="4"],[data-rows="5"]) .tfRoomDevices{display:flex;flex-wrap:wrap}.tfRoomHeads{display:none;gap:0;margin:auto calc(var(--ha-space-3, 12px) * -1) calc(var(--ha-space-3, 12px) * -1)}.tfRoomDev{position:relative;isolation:isolate;display:flex;align-items:center;gap:var(--ha-space-3, 12px);min-width:0;height:var(--tile-min);padding:var(--ha-space-2, 8px) var(--ha-space-3, 12px);box-sizing:border-box;border-radius:var(--r-tile);cursor:pointer}.tfRoomDev:before{content:"";position:absolute;z-index:-1;top:0;right:0;bottom:0;left:0;border-radius:inherit;pointer-events:none;transition:background .15s ease,box-shadow .15s ease}#app.tfBoard .tfRoomTile:not([data-cols="1"])[data-rows="2"]{gap:var(--ha-space-3, 12px)}@media (hover:hover){.tfRoomDev:hover:before{background:var(--tile)}}.tfRoomDevName{padding:0;border:0;background:none;color:inherit;font:inherit;text-align:start;cursor:pointer}.tfRoomDev .tfIcon{border:0;padding:0;background:var(--hc-icon);color:var(--hc-icon-ink);cursor:pointer}.tfRoomDev .tfIcon.on[data-light]{background:var(--light-soft);color:var(--light-ink)}.tfRoomDevName{display:flex;flex-direction:column;min-width:0}.tfRoomDevName>span{overflow:hidden;white-space:nowrap;text-overflow:ellipsis}#app.tfBoard .tfRoomTile[data-rows="1"]:not([data-cols="1"]){flex-direction:row;align-items:center;gap:var(--ha-space-3, 12px)}#app.tfBoard .tfRoomTile[data-rows="1"]:not([data-cols="1"])>.tfActionHead{flex:1;margin-bottom:0}#app.tfBoard .tfRoomTile[data-rows="1"][data-show=devices]{flex-direction:row;align-items:center;gap:var(--ha-space-3, 12px)}#app.tfBoard .tfRoomTile[data-rows="1"][data-show=devices]>.tfActionHead{flex:1 1 0;min-width:72px;margin-bottom:0}#app.tfBoard .tfRoomTile[data-show=devices] .tfActionHead .activityRowMeta,#app.tfBoard .tfRoomTile[data-show=devices] .tfRoomReading{display:none}#app.tfBoard .tfRoomTile[data-show=devices][data-status=on] .tfActionHead .activityRowMeta{display:block}#app.tfBoard .tfRoomTile[data-show=devices][data-status=on] .tfRoomInline{display:inline}#app.tfBoard .tfRoomTile[data-rows="1"][data-show=devices] .tfRoomDevices{display:flex;flex:0 1 auto;flex-wrap:wrap;justify-content:flex-end;height:var(--chip-size);overflow:hidden;min-width:var(--chip-size)}#app.tfBoard .tfRoomTile[data-cols="1"][data-show=devices]:not([data-rows="1"]) .tfRoomDevices{display:flex;flex-wrap:wrap;justify-content:space-between;gap:var(--ha-space-1, 4px);height:var(--chip-size);overflow:hidden;margin-top:auto}#app.tfBoard .tfAreas[data-show=devices]:not([data-rows="1"]) .tfACMain{display:none}#app.tfBoard .tfAreas[data-show=devices]:not([data-rows="1"]) .tfACTiles{display:flex;flex-wrap:wrap;justify-content:center;gap:var(--ha-space-1, 4px);width:100%;height:var(--chip-size);min-height:0;margin-top:0;overflow:hidden}#app.tfBoard .tfAreas[data-show=devices]:not([data-rows="1"]) .tfACTile{display:grid;width:auto;height:auto}#app.tfBoard .tfAreas[data-show=devices]:not([data-rows="1"]) .tfACTiles{justify-content:space-evenly;gap:0}#app.tfBoard .tfRoomTile:not([data-cols="1"]):not([data-rows="1"]) .tfRoomDevices{display:none}#app.tfBoard .tfRoomTile:not([data-cols="1"]):not([data-rows="1"]) .tfRoomHeads{display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}#app.tfBoard .tfRoomTile:not([data-cols="1"]):not([data-cols="2"]):not([data-rows="1"]) .tfRoomHeads{grid-template-columns:repeat(4,minmax(0,1fr))}#app.tfBoard .tfRoomTile[data-cols="2"][data-rows="2"] .tfRoomDev:nth-child(n+3){display:none}#app.tfBoard .tfRoomTile:not([data-cols="1"]):is([data-rows="2"],[data-cols="2"][data-rows="3"]):has(.tfRoomDevices) .tfRoomInline{display:inline}#app.tfBoard .tfRoomTile:not([data-cols="1"]):is([data-rows="2"],[data-cols="2"][data-rows="3"]):has(.tfRoomDevices) .tfRoomReading{display:none}#app.tfBoard .tfDashBento[data-rows="1"] .wbCard{padding:var(--ha-space-2, 8px);border-radius:24px}#app.tfBoard .tfDashBento[data-rows="1"] .wbVisual{display:none}#app.tfBoard .tfDash-wx[data-rows="1"] .wbNow{margin:0}#app.tfBoard .tfDash-wx[data-rows="1"] .wbWx.wbS90{width:var(--chip-size);height:var(--chip-size);border-radius:var(--r-inner)}#app.tfBoard .tfDashBento[data-rows] :is(.wb,.wbBento,.wbItem){height:100%;min-height:0}#app.tfBoard .tfDashBento[data-rows] .wbCard{height:100%;min-height:0;box-sizing:border-box;aspect-ratio:auto}#app.tfBoard .tfDash-wx[data-rows="1"] .wbTempBlock{display:flex;flex-direction:column;gap:0;min-width:0}#app.tfBoard .tfDash-wx[data-rows="1"] .wbPlace{order:-1;font:600 var(--t-tile-title)/var(--lh-tile-title) var(--font-tile);letter-spacing:0;color:var(--title);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#app.tfBoard .tfDash-wx[data-rows="1"] :is(.wbDeg,.wbUnit){font:400 16px/1.15 var(--font);letter-spacing:-.02em}#app.tfBoard .tfDash-wx[data-rows="2"] .wbWx.wbS90{width:100px;height:100px;border-radius:31px}#app.tfBoard .tfDash-wx[data-rows="2"] .wbDeg{font-size:80px;line-height:80px}#app.tfBoard .tfDash-wx[data-rows="2"] .wbUnit{font-size:30px;line-height:38px}#app.tfBoard .tfDash-wx[data-rows="2"] .wbTempBlock{gap:0}#app.tfBoard .tfDash-wx[data-rows="2"]:not([data-narrow]) .wbWeather{flex-direction:row;align-items:center;gap:var(--ha-space-4, 16px)}#app.tfBoard .tfDash-wx[data-rows="2"]:not([data-narrow]) .wbNow{flex:none}#app.tfBoard .tfDash-wx[data-rows="2"]:not([data-narrow]) .wbNextHours{display:flex;flex:1 1 0}#app.tfBoard .tfDash-wx[data-rows="3"]:not([data-narrow]) .wbWeather{justify-content:center;padding-top:0;padding-bottom:0}#app.tfBoard .tfDash-wx[data-rows="3"]:not([data-narrow]) :is(.wbNow,.wbSummary){display:none}#app.tfBoard .tfDash-wx[data-rows="3"]:not([data-narrow]) .wbColumns{display:flex;flex:none;height:185px}#app.tfBoard .tfDash-wx[data-rows="3"]:not([data-narrow]) .wbAsDay{display:none}#app.tfBoard .tfDash-wx[data-rows="3"]:not([data-narrow]) .wbAsNow{display:inline}#app.tfBoard .tfDash-wx[data-narrow] .wbCard.wbWeather{gap:var(--ha-space-3, 12px);padding:var(--ha-space-4, 16px)}#app.tfBoard .tfDash-wx[data-narrow]:not([data-rows="1"]) .wbWx.wbS90{width:64px;height:64px;border-radius:20px}#app.tfBoard .tfDash-wx[data-narrow]:not([data-rows="1"]) .wbDeg{font-size:46px;line-height:46px;letter-spacing:-.92px}#app.tfBoard .tfDash-wx[data-narrow]:not([data-rows="1"]) .wbUnit{font-size:20px;line-height:26px}#app.tfBoard .tfDash-wx[data-narrow]:not([data-rows="1"]) .wbTempBlock{gap:0}#app.tfBoard .tfDash-wx[data-narrow] .wbHalves{display:none}#app.tfBoard .tfDash-wx[data-narrow][data-rows="3"] .wbNextHours{display:flex;margin-top:auto}#app.tfBoard .tfDash-wx[data-narrow] .wbHour:nth-child(n+4){display:none}#app.tfBoard .tfDash-wx[data-narrow]:is([data-rows="4"],[data-rows="5"]) .wbColumns{display:flex;flex:none;height:auto;margin-top:auto}#app.tfBoard .tfDash-wx[data-narrow]:is([data-rows="4"],[data-rows="5"]) .wbColumn:nth-child(n+4){display:none}#app.tfBoard .tfDash-wx[data-narrow][data-rows="5"] .wbSummary{display:block}#app.tfBoard .tfDash-wx:not([data-narrow]):is([data-rows="4"],[data-rows="5"]) .wbHalves{display:none}#app.tfBoard .tfDash-wx:not([data-narrow]):is([data-rows="4"],[data-rows="5"]) .wbColumns{display:flex;margin-top:auto}#app.tfBoard .tfDash-wx:not([data-narrow])[data-rows="5"] .wbSummary{display:block}#app.tfBoard .tfDash-wx:is([data-rows="1"],[data-rows="2"],[data-rows="4"]) .wbSummary{display:none}#app.tfBoard .tfDash-wx:is([data-rows="1"],[data-rows="2"],[data-rows="3"]) :is(.wbColumns,.wbHalves){display:none}#app.tfBoard .tfDash-wx[data-rows="4"] .wbColumns{flex:1 1 0;height:auto;min-height:0;margin-top:0}#app.tfBoard .tfDash-wx:is([data-rows="4"],[data-narrow][data-rows="5"]) .wbColumn{justify-content:flex-start;gap:var(--ha-space-2, 8px);padding:var(--ha-space-3, 12px) 0 var(--ha-space-4, 16px)}#app.tfBoard .tfDash-wx:is([data-rows="4"],[data-narrow][data-rows="5"]) .wbColumn .wbWx{width:40px;height:40px;border-radius:16px}#app.tfBoard .tfDash-wx:is([data-rows="4"],[data-narrow][data-rows="5"]) .wbTemps{gap:var(--ha-space-1, 4px)}#app.tfBoard .tfDash-wx[data-rows="4"] .wbHalves>:nth-child(n+5){display:none}#app.tfBoard .tfDash-energy[data-rows="2"] .tfDashGraph{display:none}#app.tfBoard .tfDash-energy:is([data-rows="1"],[data-rows="2"],[data-rows="3"]) .activityRows{grid-template-columns:none;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr)}#app.tfBoard .tfDash-energy[data-rows="3"] .tfDashGraph{min-height:0}#app.tfBoard .tfDashBento[data-rows="2"] .wbBaseRows{display:none}#app.tfBoard .tfDashBento[data-rows="2"] :is(.wbRadar,.wbCompareBars,.wbCompareWords,.wbCompareTemps){display:none}#app.tfBoard .tfDashBento[data-rows="3"] :is(.wbCompareWords,.wbCompareTemps){display:none}#app.tfBoard .tfAreas[data-rows="1"] .tfACTop{display:contents}#app.tfBoard .tfAreas[data-rows="1"] .tfACTiles{display:none}#app.tfBoard .tfAreas[data-rows="1"] .tfACollapsed{display:grid;grid-template-columns:40px minmax(0,1fr);column-gap:var(--ha-space-3, 12px);align-content:center;padding:0}#app.tfBoard .tfAreas[data-rows="1"] .tfACollapsed .tfAreaIcon{grid-row:span 2}#app.tfBoard .tfAreas[data-rows="1"] :is(.tfACName,.tfACMain){margin:0;font-size:14px;line-height:18px;text-align:start;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#app.tfBoard .tfAreas[data-rows="2"] .tfACTiles{display:none}#app.tfBoard .tfAreas:is([data-rows="3"],[data-rows="4"]) .tfACTile:nth-child(n+3){display:none}#app.tfBoard .tfAreas:is([data-rows="3"],[data-rows="4"]) .tfACollapsed{justify-content:flex-start;gap:var(--ha-space-3, 12px)}#app.tfBoard .tfAreas:is([data-rows="3"],[data-rows="4"]) .tfACTiles{margin-top:auto}.tfEditTray{position:fixed;top:calc(var(--header-height,0px) + env(safe-area-inset-top,0px));right:0;bottom:0;z-index:160;display:flex;width:576px;max-width:calc(100vw - 56px);transform:translate(100%);transition:transform .25s cubic-bezier(.2,.7,.3,1);pointer-events:none}.tfEditTray.open{transform:none}.tfEditTray.open.tucked{transform:translate(100%)}.tfEditTray.open :is(.tfTrayInner,.tfTrayTuck){pointer-events:auto}.tfTrayTuck{position:absolute;top:20px;left:-52px;display:grid;place-items:center;width:var(--chip-size);height:var(--chip-size);min-height:0;padding:0;border:0;border-radius:var(--r-inner);background:var(--card);color:var(--text);box-shadow:var(--hc-hair-all);cursor:pointer;--mdc-icon-size:22px}.tfTrayTuck svg{width:22px;height:22px}.tfEditTray:not(.open) .tfTrayTuck{visibility:hidden}.tfTrayInner{flex:1;min-width:0;display:flex;flex-direction:column;gap:var(--ha-space-4, 16px);overflow:auto;overscroll-behavior:contain;padding:var(--ha-space-4, 16px);border-radius:var(--r-card) 0 0 var(--r-card);background:var(--card);box-shadow:var(--hc-hair-all),0 0 40px #0000004d}.tfTrayHead{display:flex;align-items:center;justify-content:space-between;gap:var(--ha-space-3, 12px)}.tfTraySection{display:flex;flex-direction:column;gap:var(--ha-space-2, 8px)}.tfTraySection .sectionLabel{margin:0}.tfTrayNote{margin:0;color:var(--muted);font:400 14px/1.3 var(--font)}.tfTrayCards{display:flex;flex-direction:column;gap:var(--ha-space-2, 8px)}.tfTrayCard{display:flex;align-items:center;gap:var(--ha-space-3, 12px);min-height:var(--tile-min);padding:0 var(--ha-space-4, 16px) 0 var(--ha-space-3, 12px);border:0;border-radius:var(--r-tile);background:var(--tile);color:var(--text);font:600 14px/20px var(--font-tile);text-align:start;cursor:grab;touch-action:none}.tfTrayList{display:flex;flex-direction:column;margin:0;padding:0;list-style:none}.tfTrayFav{display:grid;grid-template-columns:22px var(--chip-size) minmax(0,1fr) 36px 36px;align-items:center;gap:var(--ha-space-2, 8px);min-height:var(--tile-min);padding:0 var(--ha-space-1, 4px) 0 var(--ha-space-2, 8px);border-radius:var(--r-tile)}.tfTrayFav.off{cursor:grab;touch-action:none}.tfTrayFav.off :is(.tfIcon,.tfTrayName){opacity:.5}.tfTrayFav.moving{background:var(--tile)}.tfTrayGrip{display:grid;place-items:center;color:var(--muted);cursor:grab;touch-action:none}.tfTrayGrip svg{width:20px;height:20px;fill:currentColor}:is(.tfTrayFav,.tfTrayPickItem) .tfIcon{background:var(--hc-icon);color:var(--hc-icon-ink)}.tfTrayName{display:flex;flex-direction:column;min-width:0}.tfTrayName>*{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tfTrayBtn{display:grid;place-items:center;width:36px;height:36px;min-height:0;padding:0;border:0;border-radius:12px;background:none;color:var(--text);cursor:pointer}.tfTrayBtn svg{width:20px;height:20px;fill:currentColor}.tfTrayBtn:hover{background:var(--tile)}.tfTrayAdd{align-self:flex-start}.tfTrayPick{display:flex;flex-direction:column;gap:var(--ha-space-2, 8px)}.tfTrayPick[hidden]{display:none}.tfTrayPickItem{display:grid;grid-template-columns:var(--chip-size) minmax(0,1fr);align-items:center;gap:var(--ha-space-3, 12px);width:100%;min-height:var(--tile-min);padding:0 var(--ha-space-3, 12px);border:0;border-radius:var(--r-tile);background:none;color:var(--text);text-align:start;cursor:pointer}.tfTrayPickItem:hover{background:var(--tile)}.tfTraySuggest{margin-top:var(--ha-space-2, 8px)}.tfMiniPhone{position:fixed;top:calc(var(--header-height,0px) + env(safe-area-inset-top,0px) + 20px);bottom:20px;left:max(16px,calc(100vw - min(608px,100vw - 56px) - 380px));z-index:160;display:flex;flex-direction:column;gap:var(--ha-space-2, 8px);width:324px;padding:var(--ha-space-3, 12px);border-radius:44px;background:var(--card);box-shadow:var(--hc-hair-all),0 0 40px #0000004d;opacity:0;transform:translate(16px);transition:opacity .2s ease,transform .25s cubic-bezier(.2,.7,.3,1);pointer-events:none}.tfMiniPhone.open{opacity:1;transform:none;pointer-events:auto}.tfPhoneHead{display:flex;align-items:center;justify-content:space-between;gap:var(--ha-space-3, 12px);padding:var(--ha-space-2, 8px) var(--ha-space-1, 4px) 0 var(--ha-space-3, 12px)}.tfMiniPhone>.tfTrayNote{padding:0 var(--ha-space-3, 12px) var(--ha-space-1, 4px)}.tfLinkBtn{min-height:0;padding:0;border:0;background:none;color:var(--primary);font:inherit;text-decoration:underline;cursor:pointer}.tfPhoneScreen{flex:1;min-height:0;overflow:auto;overscroll-behavior:contain;scrollbar-width:thin;border-radius:32px;background:var(--bg);box-shadow:var(--hc-hair-all);padding:var(--ha-space-4, 16px) 0 var(--ha-space-6, 24px)}.tfPhoneList{display:flex;flex-wrap:wrap;gap:var(--ha-space-3, 12px)}.tfPhoneTitle{width:100%;padding:0 var(--ha-space-3, 12px);color:var(--text);font:800 25.6px/1 var(--font);letter-spacing:-.055em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tfPhoneBlock{display:flex;align-items:flex-start;gap:var(--ha-space-3, 12px);width:100%;min-height:0;padding:var(--ha-space-3, 12px);border:0;border-radius:27px;background:var(--card);box-shadow:var(--hc-hair);color:var(--text);font:600 14px/20px var(--font-tile);text-align:start;cursor:grab;touch-action:none;-webkit-user-select:none;user-select:none}.tfPhoneBlock.tile{width:calc((100% - 12.8px)/2);border-radius:22.4px}.tfPhoneBlock.fixed{align-items:center;color:var(--muted);cursor:default}.tfPhoneBlock.moving{box-shadow:var(--hc-hair),0 0 0 2px var(--primary);cursor:grabbing}.tfPhoneBlock:focus-visible{outline:2px solid var(--primary);outline-offset:2px}.tfPhoneBlock .tfIcon{width:32px;height:32px;border-radius:13px;background:var(--hc-icon);color:var(--hc-icon-ink);--mdc-icon-size:22px}.tfPhoneName{min-width:0;padding-top:var(--ha-space-2, 8px);overflow:hidden;white-space:nowrap;text-overflow:ellipsis}.tfTrayGhost{position:fixed;top:0;left:0;z-index:200;margin:0;pointer-events:none;opacity:.9;background:var(--tile);border-radius:var(--r-tile);box-shadow:0 8px 24px #00000059}.tfFavDrop{position:fixed;z-index:200;width:4px;border-radius:2px;background:var(--primary);pointer-events:none}.tfFavHides{position:absolute;top:0;right:0;bottom:0;left:0;z-index:4;pointer-events:none}.tfFavHide{position:absolute;display:grid;place-items:center;width:32px;height:32px;min-height:0;padding:0;border:0;border-radius:12px;background:var(--card);color:var(--text);box-shadow:var(--hc-hair-all);cursor:pointer;pointer-events:auto}.tfFavHide svg{width:18px;height:18px;fill:currentColor}.tfDash-energy .tfDashGraph{flex:1;min-height:80px;height:auto;margin:var(--inset) 0 0}.tfDash-energy.graphAbove>.activityHeader{order:-2}.tfDash-energy.graphAbove>.tfDashGraph{order:-1;margin:0 0 var(--inset)}#homeView .card.tfDash-energy .activityRow.picked{background:var(--tile);box-shadow:inset 0 0 0 .2px var(--line),inset 0 -.4px 0 var(--line)}.toast.tfToast{top:auto;right:auto;max-width:calc(100vw - 32px);transform:translate(-50%,6px)}.toast.tfToast.show{transform:translate(-50%)}.tfDash-act .activityRow.alert .activityRowName{color:var(--danger)}.activityRow .tfIcon.alert{background:#e53935;color:#fff}.tfGraph.tfDay{flex:none;height:62px;min-height:0}.tfGraph.tfDay text{font-size:10px}#housePane .rubberIndicator{background:var(--bright)}#housePane .tab.active{color:var(--on-bright)}#app.house .settingsSelect{border:1px solid var(--muted)}#app.house .addInput{display:block;width:100%;height:44px;min-height:0;box-sizing:border-box;margin:0;padding:0 var(--ha-space-3, 12px);border:0;border-radius:var(--r-inner)!important;background:var(--tile);box-shadow:var(--hc-hair-all);color:var(--text);font:400 16px/18.4px Inter,system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,sans-serif;letter-spacing:-.32px;-webkit-appearance:none;-moz-appearance:none;appearance:none;outline:none}#app.house .addInput:hover{background:color-mix(in srgb,var(--text) 6%,var(--tile))}#app.house .addInput:focus-visible,#app.house .addInput:focus{background:var(--tile);box-shadow:inset 0 0 0 1.6px var(--primary)}#app.house .addInput::-webkit-search-decoration,#app.house .addInput::-webkit-search-cancel-button{-webkit-appearance:none;-moz-appearance:none;appearance:none}#app.house{--select-chev:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='M3.5 6l4.5 4.5L12.5 6' fill='none' stroke='%23d9d9d9' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")}#app.house.light{--select-chev:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='M3.5 6l4.5 4.5L12.5 6' fill='none' stroke='%2326221e' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")}#app.house select.settingsSelect{-webkit-appearance:none;-moz-appearance:none;appearance:none;padding:0 var(--ha-space-12, 48px) 0 var(--ha-space-4, 16px);background-image:var(--select-chev);background-repeat:no-repeat;background-position:right 16px center;background-size:16px 16px}#app.house .addInput::placeholder{color:var(--muted);opacity:1}#app .activityRows :focus-visible{outline-offset:-2.4px}#app.house :is(button,a,input,select,[tabindex]){scroll-margin-bottom:96px}@media (max-width:620px){#app.house :is(.activityRowName,.activityRowMeta){white-space:normal;text-overflow:clip;overflow:visible;overflow-wrap:break-word;-webkit-hyphens:auto;hyphens:auto}}.tfTooltip{position:fixed;z-index:500;max-width:min(320px,calc(100vw - 16px));padding:var(--ha-space-2, 8px) var(--ha-space-3, 12px);border-radius:10px;background:var(--bright);color:var(--on-bright);font:500 14px/18px var(--font);overflow-wrap:break-word;box-shadow:0 4px 16px #00000040}.tfTooltip[hidden]{display:none}.tfDashGraph rect{transform-box:fill-box;transform-origin:50% 100%}#app.house:is([data-names=cut],[data-names=scroll]) :is(.activityRowName,.activityRowMeta){white-space:nowrap;overflow:hidden;text-overflow:ellipsis;overflow-wrap:normal}#app.house[data-names=wrap] :is(.activityRowName,.activityRowMeta){display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;white-space:normal;overflow:hidden;text-overflow:ellipsis;overflow-wrap:break-word;-webkit-hyphens:auto;hyphens:auto}#app.tfBoard .tfDash-favs>.activityRows{min-height:0;overflow-y:auto;scrollbar-width:thin}#app.house :is(.tfIcon,.tfAreaIcon,.tfRoomIcon){--chip-hi:.0375;background-image:linear-gradient(180deg,#ffffff08,#fff0)!important;box-shadow:inset 0 1px rgba(255,255,255,var(--chip-hi)),inset 0 -1px color-mix(in srgb,currentColor 3%,transparent),inset 0 -3px 6px color-mix(in srgb,currentColor 3.5%,transparent)}#app.house :is(.on[data-light] .tfIcon,.tfIcon.on[data-light],.tfACTile .tfIcon[data-light],.on[data-tone=alarm] .tfIcon,.tfIcon[data-light]){--chip-hi:.1375}#app.tfWeatherOpen .tfBento.tfPegs .wbItem[data-xl]{grid-row:span 5}#app.tfBoard .tfDashBento:not([data-rows="5"]) .wbItem[data-xl] .wbCallouts{display:none}#app.tfBoard .tfDashBento:is([data-rows="2"],[data-rows="3"]) .wbZone{flex:1;height:auto;background:none;box-shadow:none;padding:0;align-items:flex-start}#app.tfBoard .tfDashBento[data-rows="3"] .wbItem[data-xl] .wbCallouts{display:flex;margin-top:0}#app.tfBoard .tfDashBento[data-rows="1"] :is(.wbZone,.wbCallouts){display:none}#app .wbZoneM{display:none}:is(#app.tfBoard .tfDashBento:is([data-rows="2"],[data-rows="3"]),#app.tfWeatherOpen .tfBento.tfPhonePegs) .wbZone:has(>.wbZoneM){display:flex;align-items:flex-start;justify-content:flex-start}:is(#app.tfBoard .tfDashBento:is([data-rows="2"],[data-rows="3"]),#app.tfWeatherOpen .tfBento.tfPhonePegs) .wbZone:has(>.wbZoneM)>:not(.wbZoneM){display:none}:is(#app.tfBoard .tfDashBento:is([data-rows="2"],[data-rows="3"]),#app.tfWeatherOpen .tfBento.tfPhonePegs) .wbZoneM{display:flex}#app.tfWeatherOpen .tfBento.tfPegs .wbBento{grid-auto-flow:row}#app.tfWeatherOpen .tfBento.tfPegs .wbItem[data-break]{grid-column-start:1}#app.house.tfWeatherOpen #homeView{max-width:none}#app.house #settingsView .toggleList{border-radius:var(--r-card);padding-block:var(--ha-space-1, 4px)}#app.house #settingsView .toggleRow{padding-left:var(--ha-space-4, 16px);padding-right:var(--ha-space-4, 16px)}#app.house #settingsView .toggleRow:not([hidden])~.toggleRow:before{left:18px}#app.house .view{margin-left:0}#app.house #settingsView .toggleList>.tfCardTitle{display:flex;align-items:center;min-height:28px;padding:var(--ha-space-4, 16px) var(--ha-space-4, 16px) 2px;font:500 18px/1.2 var(--font-tile);letter-spacing:-.01em;color:var(--text)}.tfLightView{display:flex;padding:var(--ha-space-1, 4px) 0 var(--ha-space-4, 16px)}#housePane.tfLightCardsOn .houseTab .metaTableWrap,#housePane.tfLightCardsOn .houseTab .tfTableNote{display:none}#housePane.tfLightCardsOn .tfLightCards{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:var(--ha-space-2, 8px)}#housePane:not(.tfLightCardsOn) .tfLightCards{display:none}@container housepane (width < 720px){#housePane:not(.tfLightCardsOn) .houseTab .metaTableWrap{display:none}#housePane:not(.tfLightCardsOn) .tfLightCards{display:grid}}#app.house.light .tfSum{--sum-ink:var(--sum-d,var(--hc-icon-ink))}#app.house.light .tfSum[data-summary=climate]{--g0:var(--g0-d);--g1:var(--g1-d);--g2:var(--g2-d)}#app.house .tfTrayInner{gap:var(--ha-space-8, 32px)}#app.house .tfTraySection{gap:var(--ha-space-3, 12px)}#app.house{--font:Geist,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;font-family:var(--font)}#app.house #housePane .toggleRow>:is(.themeChoice,.settingsSelect){align-self:flex-start;width:auto;max-width:100%}#app.house #housePane .themeChoice{display:inline-flex}#app.house #housePane .themeChoice>button{flex:0 1 auto;min-width:0;padding:0 var(--ha-space-4, 16px);overflow:hidden;text-overflow:ellipsis}#app.house #housePane .toggleRow{min-width:0}#app.house #housePane .toggleRow>.settingsSelect{min-width:200px}#app.house :is(.tfBoardMenu .tfHeightTabs,.wb .wbSegments){display:inline-flex;width:auto;align-self:flex-start}#app.house :is(.tfBoardMenu .tfHeightTabs,.wb .wbSegments) button{flex:0 0 auto;padding:0 var(--ha-space-4, 16px)}@media (max-width:620px){#app.house.tfDash:not(.tfEditing):not(.tfOverview) #homeView>.grid{display:flex!important;flex-wrap:wrap;align-items:flex-start;gap:var(--grid-gap);height:auto!important}#app.house.tfDash:not(.tfEditing):not(.tfOverview) #homeView>.grid .tfBoardItem{position:relative!important;left:auto!important;top:auto!important}#app.house.tfDash:not(.tfEditing):not(.tfOverview) #homeView>.grid>.tfBoardItem:not(.tfDash-favs){height:auto!important}#app.house.tfDash:not(.tfEditing) .tfDash-wx .wbSummary{flex:none;margin-top:0;container-type:normal}#app.house.tfDash:not(.tfEditing) .tfDash-wx .wbSummaryText{position:static}}#app.house :is(#housePane .themeChoice,.wb .wbSegments,.tfBoardMenu .tfHeightTabs){height:32px;padding:var(--ha-space-1, 4px);gap:var(--ha-space-1, 4px);box-sizing:border-box}#app.house :is(#housePane .themeChoice>button,.wb .wbSegments button,.tfBoardMenu .tfHeightTabs button){height:24px!important;padding:0 var(--ha-space-3, 12px);border-radius:12px!important;font:600 12px/16px var(--font-tile)!important}.tfPlantProblem{flex:1 1 0;min-height:184px;flex-direction:column}.tfGraph.tfPlantGraph{flex:1 1 0;width:calc(100% - 20px);height:auto;min-height:160px;margin:0 var(--ha-space-3, 12px)}.tfGraph .tfGuide{stroke:var(--muted);stroke-width:1;stroke-dasharray:3 4;vector-effect:non-scaling-stroke}.tfGraph .tfGuideWord{font-size:11px}#app .tfMoreBackdrop :is(.tfMore,.tfMoreSideInner){box-shadow:inset 0 0 0 1px var(--line)}.tfDashTitle .tfGreeting{display:block;margin-bottom:var(--ha-space-2, 8px);font:400 16px/18px var(--font-tile);letter-spacing:0;color:var(--muted)}#app.light{--title:#55504a}#app.light :is(.activityTitle,.hcCardTitle,.wbTitle,.activityRowName,.hcRowName,.wbName){color:var(--title)}#app.light .tfRoomTile .tfActionHead .activityRowName{color:var(--text)}#app.light .tfRoomBig{color:var(--title)}#app.tfOverview.tfDash #homeView .tfSum:not([data-summary=alerts]) .tfIcon{background:none}#app.tfOverview.tfDash #homeView .card.tfDash-bar{width:100%;max-width:none}#app.tfOverview.tfDash #homeView .card.tfDash-bar .activityRows{display:flex;justify-content:space-between;gap:var(--ha-space-2, 8px)}#app.tfOverview.tfDash #homeView .card.tfDash-bar .activityRow{flex:none}#app.tfOverview.tfDash #homeView .card.tfDash-bar .activityRows.hcBarRows{display:grid;grid-template-columns:repeat(var(--bar-cols,3),minmax(0,1fr))}#app.tfOverview.tfDash #homeView .card.tfDash-bar .activityRows.hcBarRows>.activityRow{min-width:0}@media (max-width:620px){#app.tfOverview.tfDash #homeView .card.tfDash-bar .activityRows{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--ha-space-2, 8px)}}#app.tfOverview.tfDash #homeView .tfDash-favs{padding:var(--ha-space-3, 12px);border-radius:var(--r-card)}#app.tfOverview.tfDash #homeView .tfDash-favs>.activityRows{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));grid-auto-rows:var(--tile-min);gap:var(--ha-space-2, 8px);max-height:100%;margin:0;overflow-y:auto;scrollbar-width:none}#app.tfOverview.tfDash #homeView .tfDash-favs>.activityRows::-webkit-scrollbar{display:none}.hcFadeList.hcMore{-webkit-mask-image:linear-gradient(to bottom,#000 calc(100% - 40px),transparent);mask-image:linear-gradient(to bottom,#000 calc(100% - 40px),transparent)}#app.tfOverview.tfDash #homeView .tfDash-favs>.activityRows>.activityRow{height:var(--tile-min);min-height:0;padding:var(--ha-space-2, 8px) var(--ha-space-3, 12px);box-sizing:border-box}#app.tfOverview.tfDash #homeView .tfDash-wx .wbCard.wbWeather{gap:0;padding:var(--ha-space-4, 16px)}#app.tfOverview.tfDash #homeView .tfDash-wx .wbCondition,#app.tfOverview.tfDash #homeView .tfDash-wx .wbNextHours,#app.tfOverview.tfDash #homeView .tfDash-wx .wbHalves{display:none!important}#app.tfOverview.tfDash #homeView .tfDash-wx .wbSummary{flex:none;height:auto;margin:var(--ha-space-4, 16px) 0 0;container:none}#app.tfOverview.tfDash #homeView .tfDash-wx .wbSummaryText{position:static;-webkit-line-clamp:1}#app.tfOverview.tfDash #homeView .tfDash-wx .wbColumns{display:flex!important;height:159px;margin-top:auto;border-radius:var(--r-tile)}#app.tfOverview.tfDash #homeView .tfDash-wx .wbColumn{padding:var(--ha-space-2, 8px) 0;background:none}#app.tfOverview.tfDash #homeView .tfDash-wx .wbColumn:hover{background:var(--tile)}#app.tfOverview.tfDash #homeView .tfDash-wx .wbColumn .wbWx.wbS60{width:60px;height:60px;border-radius:20px}#app.tfOverview.hcSumsFit.tfDash #homeView .card.tfDash-bar{width:max-content;max-width:100%}#app.tfOverview.hcSumsFit.tfDash #homeView .card.tfDash-bar .activityRows{justify-content:flex-start}#app.tfOverview.hcSumsFit.tfDash #homeView .card.tfDash-bar .activityRows.hcBarRows{grid-template-columns:repeat(var(--bar-cols,3),auto)}#app.tfOverview.hcFavStrip.tfDash #homeView .tfDash-favs{height:auto!important;padding:var(--ha-space-3, 12px);container-type:normal}#app.tfOverview.hcFavStrip.tfDash #homeView .tfDash-favs>.activityRows{display:flex;justify-content:space-between;grid-auto-rows:auto;gap:var(--ha-space-2, 8px);max-height:none}#app.tfOverview.hcFavStrip.tfDash #homeView .tfDash-favs>.activityRows>.activityRow{flex:none;width:240px;height:var(--tile-min)}#app.tfOverview.hcFavStrip.tfDash #homeView .tfDash-favs>.activityRows.hcBarRows{display:grid;grid-template-columns:repeat(var(--bar-cols,3),minmax(0,1fr))}#app.tfOverview.hcFavStrip.tfDash #homeView .tfDash-favs>.activityRows.hcBarRows>.activityRow{width:auto;min-width:0}#app.tfOverview.hcFavStrip.hcSumsFit.tfDash #homeView .tfDash-favs{width:max-content!important;max-width:100%}#app.tfOverview.hcFavStrip.hcSumsFit.tfDash #homeView .tfDash-favs>.activityRows{justify-content:flex-start}#app.tfOverview.hcFavStrip.hcSumsFit.tfDash #homeView .tfDash-favs>.activityRows.hcBarRows{grid-template-columns:repeat(var(--bar-cols,3),240px)}@media (max-width:620px){#app.tfOverview.hcFavStrip.tfDash #homeView .tfDash-favs>.activityRows{display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}#app.tfOverview.hcFavStrip.tfDash #homeView .tfDash-favs>.activityRows>.activityRow{width:auto;min-width:0}}#app.tfOverview.tfBoard #homeView .hcFloor{position:absolute;z-index:1;display:flex;align-items:center;height:24px;margin:0;box-sizing:border-box}#app.tfOverview.tfBoard #homeView .hcFloorBox{position:absolute;z-index:0;border-radius:40px;background:color-mix(in srgb,var(--text) 5%,transparent);box-sizing:border-box;pointer-events:none}#app.tfOverview #homeView .hcFloorName{margin:0;font:500 16px/24px var(--font);color:var(--title,var(--text));white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#app.hcHomeEditing.tfOverview #homeView .tfBoardItem.tfRoomTile{cursor:default;outline:0}#app.hcHomeEditing.tfOverview #homeView .tfBoardItem:not(.tfDashTitle,.tfDashBarRow,.tfRoomTile){cursor:grab;-webkit-user-select:none;user-select:none;touch-action:none;outline:1.5px solid var(--primary);outline-offset:-1.5px}#app.hcHomeEditing.tfBoardReady #homeView .tfBoardItem{transition:left .34s cubic-bezier(.2,1.35,.4,1),top .34s cubic-bezier(.2,1.35,.4,1)}@media (prefers-reduced-motion:reduce){#app.hcHomeEditing.tfBoardReady #homeView .tfBoardItem{transition:none}}#app.hcHomeEditing #homeView .tfBoardItem.tfDragging{z-index:20;transition:none!important;scale:1.02;cursor:grabbing;filter:drop-shadow(0 10px 30px rgba(0,0,0,.35))}.tfEditTray .tfTrayInner{scrollbar-width:none}.tfEditTray .tfTrayInner::-webkit-scrollbar{display:none}.hcHeChoiceLine{flex-wrap:wrap;gap:var(--ha-space-2, 8px) var(--ha-space-3, 12px)}.hcHeChoiceLine>.hcHeChoice{margin-left:auto}.hcHeChoice.themeChoice{display:inline-flex;flex-wrap:nowrap;height:32px;padding:var(--ha-space-1, 4px);gap:var(--ha-space-1, 4px);box-sizing:border-box;border-radius:16px;background:var(--control-2,var(--hc-icon))}#app .hcHeChoice>button{height:24px!important;min-height:0;padding:0 var(--ha-space-3, 12px);border:0;border-radius:12px!important;background:none;color:var(--text);font:600 12px/16px var(--font-tile)!important;white-space:nowrap}#app .hcHeChoice>button[aria-pressed=true]{background:var(--card);color:var(--text);box-shadow:var(--hc-hair-all)}.hcHeBody{display:flex;flex-direction:column;gap:var(--ha-space-3, 12px)}.hcHeBody>.tfTrayNote{margin:0 0 var(--ha-space-2, 8px)}.hcHeLabel{display:flex;align-items:center;gap:var(--ha-space-1, 4px)}.hcHeLine{display:flex;align-items:center;gap:var(--ha-space-1, 4px);min-height:44px}.hcHeLine>.activityRowName{min-width:0}.hcHeLine>.switch{margin-left:auto}.hcHeLink{display:inline;min-height:0;padding:0;border:0;background:none;font:inherit;color:var(--primary);text-decoration:underline;cursor:pointer}.hcHeList{display:flex;flex-direction:column;gap:2px;margin:0;padding:0;list-style:none}.hcHeRow{display:grid;grid-template-columns:36px var(--chip-size) minmax(0,1fr) auto;align-items:center;gap:var(--ha-space-3, 12px);min-height:var(--tile-min);padding:0 var(--ha-space-1, 4px);border-radius:var(--r-tile)}.hcHeRow .tfIcon{background:var(--hc-icon);color:var(--hc-icon-ink)}.hcHeRow.moving{background:var(--card);box-shadow:var(--hc-hair-all)}:is(.hcHeRow,.tfTrayFav):is(.hcListDragging,.hcListLanding){position:relative;z-index:5;background:var(--card)}:is(.hcHeRow,.tfTrayFav).hcListDragging{filter:drop-shadow(0 10px 30px rgba(0,0,0,.35));cursor:grabbing}.hcHeGrip{color:var(--muted);cursor:grab;touch-action:none}.hcHeSum .tfIcon{color:var(--sum-ink,var(--hc-icon-ink))}#app .hcHeRow.hcHeSum .tfIcon{background-color:transparent}#app.house .hcHeSum{--sum-ink:var(--sum-d,var(--hc-icon-ink))}#app.house.light .hcHeSum{--sum-ink:var(--sum-l,var(--hc-icon-ink))}.hcInfoBtn{display:grid;place-items:center;flex:none;width:28px;height:28px;min-height:0;padding:0;border:0;border-radius:var(--r-fine,12px);background:none;color:var(--muted);cursor:pointer}.hcInfoBtn svg{width:18px;height:18px;fill:currentColor}.hcInfoBtn:hover,.hcInfoBtn[aria-expanded=true]{background:var(--tile);color:var(--text)}.hcInfoPop{position:fixed;z-index:320;width:280px;max-width:calc(100vw - 16px);display:flex;flex-direction:column;gap:var(--ha-space-2, 8px);padding:var(--ha-space-4, 16px);border-radius:var(--r-inner);box-shadow:var(--hc-hair-all),0 8px 28px #0000002e}.hcInfoPop[hidden]{display:none}.hcInfoTitle{font:600 14px/20px var(--font-tile);color:var(--text)}.hcInfoText{font:400 14px/1.45 var(--font);color:var(--text)}.hcInfoText p{margin:0}.hcInfoText ul{margin:var(--ha-space-2, 8px) 0 0;padding-left:var(--ha-space-4, 16px)}.hcInfoMore{align-self:flex-start;font:600 14px/20px var(--font-tile);color:var(--primary);text-decoration:underline}#app .tfTrayAdd.hcAddBtn{display:inline-flex;align-items:center;gap:var(--ha-space-2, 8px);height:32px;min-height:0;margin:var(--ha-space-3, 12px) 0 var(--ha-space-3, 12px);padding:0 var(--ha-space-4, 16px) 0 var(--ha-space-3, 12px);border:0;border-radius:16px!important;background:#03a9f4;color:#fff;font:600 14px/20px var(--font-tile);text-decoration:none!important}#app .tfTrayAdd.hcAddBtn svg{width:18px;height:18px;flex:none;fill:currentColor}#app .tfTrayAdd.hcAddBtn:hover{background:#0398dc}#app .tfTrayAdd.hcAddBtn[aria-expanded=true]{background:#0288d1}.tfEditTray:not(.hcHomeTray) .tfTraySection:not(.hcFirst){padding-top:var(--ha-space-4, 16px);border-top:1px solid var(--line)}#app.house .tfEditTray:not(.hcHomeTray) .tfTrayInner{gap:var(--ha-space-6, 24px)}.hcHeRule{width:100%;height:0;margin:var(--ha-space-2, 8px) 0;border:0;border-top:1px solid var(--line)}.tfEditTray .hcTrayTabs{display:flex;align-self:stretch;margin:0 0 var(--ha-space-1, 4px);flex:none}.tfEditTray .hcTrayTabs .tab{flex:1 1 0;min-height:36px;padding:0 var(--ha-space-3, 12px);font:600 14px/20px var(--font-tile)}.tfEditTray .hcTrayTabs .rubberIndicator{background:var(--text)}.tfEditTray .hcTrayTabs .tab.active{color:var(--card)}.tfEditTray .tfTraySection[hidden]{display:none!important}.hcTrayList{display:grid;gap:0;padding:0}.hcTrayList .hcRow{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:var(--ha-space-3, 12px);width:100%;min-height:var(--tile-min);padding:var(--ha-space-2, 8px) var(--ha-space-4, 16px);border:0;border-radius:0;background:transparent;color:var(--text);font:600 14px/20px var(--font-tile);text-align:start;cursor:pointer;box-sizing:border-box}.hcTrayList .hcRow+.hcRow{box-shadow:inset 0 1px var(--line)}.hcTrayList .hcRowText{display:grid;min-width:0}.hcTrayList .hcRowName{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.hcTrayList .hcRowEnd{display:grid;place-items:center;width:24px;height:24px;color:var(--muted)}.hcTrayList .hcRowEnd svg{display:block;width:20px;height:20px}#app .tfEditTray :is(.hcTrayList,.hcTrayBack){display:none}@media (max-width:620px){#app .tfEditTray .hcTrayTabs{display:none}#app .tfEditTray:not(.hcTrayIn) .hcTrayList{display:grid;flex:none;padding:0}#app .tfEditTray .hcTrayList .hcConfigRow{grid-template-columns:minmax(0,1fr) auto;margin-inline:calc(var(--ha-space-3, 12px) * -1);width:calc(100% + 2 * var(--inset))}#app .tfEditTray:not(.hcTrayIn) :is(.tfTraySection,.hcHeTabBody){display:none!important}#app .tfEditTray.hcTrayIn .hcHeAreasNote{display:none}#app .tfEditTray.hcTrayIn .hcTrayBack{display:inline-flex;flex:none;width:40px;height:40px;margin-block:calc(var(--ha-space-1, 4px) * -1)}#app .tfEditTray.hcTrayIn .tfTrayHead{justify-content:flex-start;gap:var(--ha-space-3, 12px)}#app .tfEditTray.hcTrayIn .tfTrayHead>:last-child:not(.activityTitle){margin-left:auto}}.hcHeTabBody{display:flex;flex-direction:column;gap:var(--ha-space-2, 8px)}.hcHomeTray .hcTrayTabs{margin:0 0 var(--ha-space-2, 8px)}#homeView .grid.tfStack{grid-auto-rows:1px;row-gap:0}#homeView .grid.tfStack>*{align-self:start}.tfTrayPop{position:fixed;z-index:260;right:calc(min(608px,100vw - 56px) + 12px);width:300px;max-width:calc(100vw - 80px);display:grid;gap:2px;padding:var(--ha-space-3, 12px)!important;background:var(--card);box-shadow:var(--hc-hair-all),0 10px 30px #00000059}.tfTrayPop[hidden]{display:none}.tfTrayPopTitle{padding:var(--ha-space-1, 4px) var(--ha-space-2, 8px) var(--ha-space-2, 8px);font:500 18px/1.2 var(--font-tile);letter-spacing:-.01em;color:var(--text)}.tfTrayPopRow{display:flex;align-items:center;gap:var(--ha-space-3, 12px);min-height:var(--tile-min);padding:0 var(--ha-space-2, 8px)}.tfTrayPopRow .tfIcon{background-color:var(--hc-icon)}.tfTrayPopName{flex:1;min-width:0;font:600 14px/20px var(--font-tile);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#app .tfMoreBackdrop:not(.wide) .tfMore{height:min(600px,85dvh)}#app .tfMoreBackdrop:not(.wide) .tfMorePages{flex:1 1 auto;min-height:0;height:auto!important;align-items:stretch}#app .tfMoreBackdrop:not(.wide) .tfMorePage{overflow-y:auto;overscroll-behavior:contain;scrollbar-width:none}#app .tfMoreBackdrop:not(.wide) .tfMorePage[aria-label=Control]>:first-child{margin-top:auto}#app .tfMoreBackdrop:not(.wide) .tfMoreSpace{flex:1 1 auto;height:auto;min-height:224px}#app .tfMoreBackdrop:not(.wide) .tfMoreSpace.tfMoreFill{min-height:0;container-type:size}#app .tfMoreBackdrop:not(.wide) .tfMoreSpace.tfMoreFill>.tfCoverArt{width:min(100%,100cqh);height:auto}.tfMorePage[aria-label=Control]>:not(.tfMoreSpace,.tfPlantProblem,.tfMoreLink)+:not(.tfMoreSpace,.tfPlantProblem,.tfMoreLink){margin-top:var(--ha-space-4, 16px)}.tfMoreSwitch{display:flex;align-items:center;justify-content:center;min-height:0;padding:0;border-radius:0;background:none}.tfMoreSwitch .tfIcon{width:min(240px,100%);height:min(240px,100%);aspect-ratio:1;min-height:0;border:0;padding:0;border-radius:40%;background:var(--hc-icon);color:var(--hc-icon-ink);cursor:pointer;--mdc-icon-size:204px}.tfMoreSwitch.on[data-light] .tfIcon{background:var(--light-soft);color:var(--light-ink)}.tfMoreSwitch.on[data-tone=alarm] .tfIcon{background:#e53935;color:#fff}@media (max-width:620px){#app .tfMoreBackdrop{place-items:end center;padding:0 var(--ha-space-4, 16px) max(var(--ha-space-4, 16px),env(safe-area-inset-bottom,0px))}#app .tfMoreBackdrop .tfMorePair{width:100%;max-height:85dvh}#app .tfMoreBackdrop :is(.tfMore,.tfMoreSideInner){width:100%;border-radius:var(--r-card);box-shadow:inset 0 0 0 1px var(--line),0 10px 30px #00000047}#app .tfMoreBackdrop .tfMore{padding-top:var(--ha-space-3, 12px);outline:none}#app .tfMoreBackdrop .tfMore:before{content:"";display:block;position:sticky;top:10px;z-index:2;flex:none;width:36px;height:5px;margin:0 auto;border-radius:3px;background:var(--line)}#app .tfMoreBackdrop .tfMore [data-more-close]{display:none}}#app .tfMoreBackdrop:not(.wide) .tfMore{height:min(604.4px,calc(100dvh - 32px))}#app .tfMoreBackdrop:not(.wide) .tfMorePages{transition:none}#app .tfMoreBackdrop:not(.wide) .tfMorePop>.tfMorePage:not([aria-label=Info]){display:flex;flex-direction:column;gap:var(--ha-space-4, 16px);overflow:hidden}#app .tfMoreBackdrop:not(.wide) .tfMorePop>.tfMorePage>.tfMoreSpace{flex:1 0 224px;min-height:224px;margin-top:0}.tfMoreCtl{display:flex;flex-direction:column;gap:var(--ha-space-4, 16px);flex:0 1 auto;min-height:0;overflow-y:auto;overscroll-behavior:contain;scrollbar-width:none}.tfMoreCtl::-webkit-scrollbar{display:none}.tfMoreCtl:empty{display:none}#app .tfMoreBackdrop:not(.wide) .tfMorePages{margin:calc(var(--ha-space-4, 16px) * -1);padding:var(--ha-space-4, 16px);gap:var(--ha-space-8, 32px);scroll-padding-inline:var(--ha-space-4, 16px)}#app .tfMoreBackdrop:not(.wide) .tfMorePop>.tfMorePage:not([aria-label=Info]){overflow:visible;min-height:0}#app .tfMoreBackdrop:not(.wide) :is(.tfMorePages:not(.tfMorePop)>.tfMorePage,.tfMorePop>.tfMorePage[aria-label=Info]){margin:calc(var(--ha-space-4, 16px) * -1);padding:var(--ha-space-4, 16px)}.tfMoreCtl{margin:calc(var(--ha-space-4, 16px) * -1);padding:var(--ha-space-4, 16px)}.tfMoreSwap{display:grid}.tfMoreSwap>*{grid-area:1/1}#app .tfMoreSwap>.tfBar{transition:opacity .26s cubic-bezier(.2,0,0,1),translate .32s cubic-bezier(.34,1.2,.64,1),visibility .32s,box-shadow var(--ab-out) var(--ab-ease),transform var(--ab-out) var(--ab-ease)}.tfMorePage[data-mode=colour] .tfMoreSwap>:not(.hue){opacity:0;translate:28px 0;visibility:hidden;pointer-events:none}.tfMorePage:not([data-mode=colour]) .tfMoreSwap>.hue{opacity:0;translate:-28px 0;visibility:hidden;pointer-events:none}@media (prefers-reduced-motion:reduce){#app .tfMoreSwap>.tfBar{transition:none}}#app .tfMorePages.tfMoreHold{overflow-x:hidden}#app .tfMoreBackdrop:not(.wide) .tfMorePop>.tfMorePage>.tfMoreSpace.tfLightSpace{position:relative;flex:1 0 224px;display:flex;align-items:center;justify-content:center;padding:0;border-radius:0;background:none;overflow:visible}.tfVCols{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--ha-space-4, 16px);width:calc((100% - 16px)*.7 + 16px);height:70%;transition:opacity .22s ease,visibility .22s}.tfVCols:has(>:only-child){width:calc((100% - 16px)*.35)}.tfVCols:has(>:only-child){grid-template-columns:minmax(0,1fr)}.tfVCol,.tfVSwap>*{display:flex;flex-direction:column;gap:var(--ha-space-2, 8px);min-height:0}.tfVSwap{display:grid;min-height:0}.tfVSwap>*{grid-area:1/1}#app .tfVBar{flex:1;height:auto;min-height:0;border-radius:24px;touch-action:none;box-shadow:var(--hc-hair-all)}#app .tfVBar.bright{background:var(--tile)}#app .tfVBar.bright i{inset:auto 0 0 0;width:auto;background:linear-gradient(180deg,#ffc247,#fa0)}.tfVBar .tfBarIcon{position:absolute;left:14px;top:14px;width:22px;height:22px;color:var(--text);pointer-events:none;--mdc-icon-size:22px}.tfVBar .tfBarIcon>*{width:22px;height:22px}#app .tfVBar.ctf{background:linear-gradient(180deg,#fa0,#ffc247 25%,#fff7ee 55%,#d7e7ff)}#app .tfVBar.huev{background:linear-gradient(180deg,red,#ff0 17%,#0f0 33%,#0ff,#00f 67%,#f0f 83%,red)}#app .tfVBar b{left:50%;right:auto;bottom:auto;width:32px;height:4px;margin:-2px 0 0 -16px;border-radius:2px}#app .tfVSwap>*{transition:opacity .18s ease,visibility .18s}.tfMorePage[data-mode=colour] .tfVSwap>.tfVWarm{opacity:0;visibility:hidden;pointer-events:none}.tfMorePage:not([data-mode=colour]) .tfVSwap>.tfVColour{opacity:0;visibility:hidden;pointer-events:none}@keyframes tfVLand{0%{opacity:0;scale:.94}55%{opacity:1;scale:1.035}to{opacity:1;scale:1}}.tfMorePage[data-mode=colour] .tfVSwap>.tfVColour,.tfMorePage:not([data-mode=colour]):not([data-mode=dac]) .tfVSwap>.tfVWarm,.tfMorePage[data-mode=dac] .tfLightPad,.tfMorePage:not([data-mode=dac]) .tfVCols{animation:tfVLand .42s cubic-bezier(.34,1.46,.64,1) backwards}.tfVSwap>.tfVColour:only-child{opacity:1!important;translate:0 0!important;visibility:visible!important;pointer-events:auto!important}.tfLightPad{position:absolute;top:0;right:0;bottom:0;left:0;border-radius:24px;overflow:hidden;--tf-dac-pad:100cqh;--tf-dac-max:none;container-type:size;transition:opacity .22s ease,visibility .22s}.tfLightPad>.tfDacPad{width:100%;height:100%}.tfMorePage:not([data-mode=dac]) .tfLightPad,.tfMorePage[data-mode=dac] .tfVCols{opacity:0;visibility:hidden;pointer-events:none}@media (prefers-reduced-motion:reduce){#app .tfVSwap>*,.tfVCols,.tfLightPad{transition:none;animation:none!important}}.tfMoreFoot{display:flex;flex:none;align-items:center;justify-content:space-between;height:40px;container-type:inline-size}.tfMoreFootGap{flex:none;width:40px}.tfMoreFoot .tfMoreDots{margin:0}.tfMoreDrop{display:none;position:relative;flex:none}@container (max-width:263.98px){.tfMoreFoot .tfMorePageIcons[data-n="3"]{display:none}.tfMoreFoot .tfMoreDrop[data-n="3"]{display:block}}@container (max-width:315.98px){.tfMoreFoot .tfMorePageIcons[data-n="4"]{display:none}.tfMoreFoot .tfMoreDrop[data-n="4"]{display:block}}@container (max-width:367.98px){.tfMoreFoot .tfMorePageIcons[data-n="5"]{display:none}.tfMoreFoot .tfMoreDrop[data-n="5"]{display:block}}@container (max-width:419.98px){.tfMoreFoot .tfMorePageIcons[data-n="6"]{display:none}.tfMoreFoot .tfMoreDrop[data-n="6"]{display:block}}#app .tfMoreDropBtn{display:flex;align-items:center;gap:var(--ha-space-1, 4px);height:40px;min-height:0;padding:var(--ha-space-1, 4px);border:0;border-radius:20px;background:var(--tile);color:var(--text);cursor:pointer}.tfMoreDropNow{display:grid;place-items:center;width:48px;height:32px;border-radius:16px;background:var(--text);color:var(--card)}.tfMoreDropBtn svg{width:20px;height:20px;fill:currentColor}.tfMoreDropBtn .tfMoreDropArrow{width:24px;height:24px;margin-right:var(--ha-space-1, 4px);fill:none;color:var(--muted);transition:rotate .2s ease}.tfMoreDrop.open .tfMoreDropArrow{rotate:180deg}.tfMoreDropMenu{position:absolute;z-index:5;bottom:calc(100% + var(--ha-space-2, 8px));left:50%;display:flex;flex-direction:column;gap:var(--ha-space-1, 4px);min-width:200px;padding:var(--ha-space-1, 4px);border-radius:24px;background:var(--card);box-shadow:0 0 0 1px var(--line),0 8px 24px var(--lift);translate:-50% 8px;opacity:0;visibility:hidden;transition:opacity .15s ease,translate .2s ease,visibility 0s .2s}.tfMoreDrop.open .tfMoreDropMenu{translate:-50% 0;opacity:1;visibility:visible;transition:opacity .15s ease,translate .2s ease}#app .tfMoreDropMenu button{display:flex;align-items:center;gap:var(--ha-space-3, 12px);height:44px;min-height:0;padding:0 var(--ha-space-4, 16px) 0 var(--ha-space-3, 12px);border:0;border-radius:20px;background:none;color:var(--text);font:500 14px/1.2 var(--font);text-align:left;white-space:nowrap;cursor:pointer}.tfMoreDropMenu button svg{flex:none;width:20px;height:20px;fill:currentColor;color:var(--muted)}#app .tfMoreDropMenu button:hover{background:var(--tile)}#app .tfMoreDropMenu button[aria-selected=true]{background:var(--text);color:var(--card)}.tfMoreDropMenu button[aria-selected=true] svg{color:var(--card)}@media (prefers-reduced-motion:reduce){.tfMoreDropMenu,.tfMoreDropArrow{transition:none}}#app .tfMoreInfoBtn{display:grid;place-items:center;flex:none;width:40px;height:40px;min-height:0;padding:0;border:0;border-radius:20px;background:none;color:var(--muted);cursor:pointer}.tfMoreInfoBtn svg{width:20px;height:20px;fill:currentColor}#app .tfMoreInfoBtn[aria-pressed=true]{background:var(--tile);color:var(--text)}.tfMoreCtl>*{flex:none}.tfMoreField{display:flex;flex-direction:column;gap:var(--ha-space-2, 8px)}.tfMoreLabel{color:var(--muted);font:400 14px/20px var(--font)}.tfMoreRange{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--ha-space-2, 8px)}@media (max-width:620px){.tfMoreRange{grid-template-columns:1fr;gap:var(--ha-space-4, 16px)}}.tfPopBar{box-shadow:var(--hc-hair-all)}.tfPopBar i{overflow:visible}.tfPopBar .tfBarVal{position:absolute;right:14px;top:50%;translate:0 -50%;color:#26221e;font:600 15px/20px var(--font-tile);font-variant-numeric:tabular-nums;white-space:nowrap;pointer-events:none}.tfPopBar .tfBarVal.mid{left:50%;right:auto;translate:-50% -50%;z-index:1}.tfPopBar .tfBarIcon{position:absolute;left:13px;top:12px;width:22px;height:22px;color:#26221e;pointer-events:none;--mdc-icon-size:22px}.tfPopBar .tfBarIcon>*{width:22px;height:22px}.tfPopBar.fan i{background:linear-gradient(90deg,#4dd4ec,#00b2d6)}.tfPopBar.valve i{background:linear-gradient(90deg,#4aa8ff,#1a7fe6)}.tfPopBar.tiltp i{background:linear-gradient(90deg,#c9a7ef,#8e5cd9)}.tfPopBar.ctf{background:linear-gradient(90deg,#d7e7ff,#fff7ee 45%,#ffc247 75%,#fa0)}.tfPopBar.hue{background:linear-gradient(90deg,red,#ff0 17%,#0f0 33%,#0ff,#00f 67%,#f0f 83%,red)}.tfMoreSwitch .tfIcon{width:min(224px,100%);height:min(224px,100%);border-radius:88px;--mdc-icon-size:192px}.tfMoreSwitch:not(.on) .tfIcon{box-shadow:var(--hc-hair-all);color:var(--text)}.tfMorePad{--tf-dac-pad:337px;--tf-dac-max:none}.tfAction.tfDac{--tf-dac-max:none}.tfMoreSpace.tfMoreArt{justify-content:center;align-items:center;padding:var(--ha-space-2, 8px);container-type:size}.tfMoreArt>.tfCoverArt{width:min(100%,100cqh);height:auto;max-width:none}#app .tfMoreCode{width:100%;height:44px;padding:0 var(--ha-space-4, 16px);border:0;border-radius:16px!important;background:var(--tile);color:var(--text);box-shadow:var(--hc-hair-all);font:400 16px/20px var(--font);box-sizing:border-box}#app .tfMoreCode::placeholder{color:var(--muted);opacity:1}#app .tfMoreCode:focus{outline:2px solid var(--primary);outline-offset:-1px}.tfMoreSpace.tfMoreKeypad{justify-content:flex-start;gap:var(--ha-space-2, 8px);padding:var(--ha-space-3, 12px)}.tfMoreKeypad .tfMoreCode{flex:none;background:var(--card)}.tfKeypad{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:var(--ha-space-2, 8px)}.tfKeypad button{height:44px;min-height:0;padding:0;border:0;border-radius:12px;background:var(--card);color:var(--text);box-shadow:var(--hc-hair-all);font:500 18px/1 var(--font-tile);cursor:pointer}.tfKeypad button[data-key=clear]{color:var(--muted);font:400 14px/1 var(--font)}.tfKeypad svg{display:block;width:22px;height:22px;margin:auto;fill:currentColor}.tfKeypad button:active{scale:.96}@media (max-width:620px){.tfMorePop .tfSeg:has(>:nth-child(5)){flex-wrap:wrap;height:auto}.tfMorePop .tfSeg:has(>:nth-child(5)) button{flex:0 0 auto;height:36px;padding:0 var(--ha-space-4, 16px)}}[data-icon-for]>svg.hcGlyph{display:block;flex:none;width:var(--mdc-icon-size,24px);height:var(--mdc-icon-size,24px);overflow:visible}.tfMore,.tfMoreSideInner{--hc-pop-bg:var(--card);--hc-head-top:0px}.tfMore.wide,.tfMorePair.over .tfMore.wide+.tfMoreSide .tfMoreSideInner{--hc-pop-bg:var(--bg);--hc-head-top:-20px}@media (max-width:620px){#app .tfMoreBackdrop .tfMore{--hc-head-top:19px}#app .tfMoreBackdrop .tfMore.wide{--hc-head-top:25px}#app .tfMorePair.over .tfMore.wide+.tfMoreSide .tfMoreSideInner{--hc-head-top:0px}}:is(.tfMore,.tfMoreSideInner)>.tfMoreHead{position:sticky;top:var(--hc-head-top);z-index:1;flex:none;background:var(--hc-pop-bg)}:is(.tfMore,.tfMoreSideInner)>.tfMoreHead:before,:is(.tfMore,.tfMoreSideInner)>.tfMoreHead:after{content:"";position:absolute;left:0;right:0;pointer-events:none}:is(.tfMore,.tfMoreSideInner)>.tfMoreHead:before{bottom:100%;height:80px;background:var(--hc-pop-bg);box-shadow:-40px 0 0 var(--hc-pop-bg),40px 0 0 var(--hc-pop-bg)}:is(.tfMore,.tfMoreSideInner)>.tfMoreHead:after{top:100%;height:24px;background:linear-gradient(var(--hc-pop-bg),color-mix(in srgb,var(--hc-pop-bg) 0%,transparent));opacity:0}@keyframes hcHeadFade{to{opacity:1}}@supports (animation-timeline:scroll()){:is(.tfMore,.tfMoreSideInner)>.tfMoreHead:after{animation:hcHeadFade linear both;animation-timeline:scroll(nearest block);animation-range:0 24px}}@media (min-width:621px){#app .tfMoreBackdrop:not(.wide,.hcOops,.hcSearchPop) .tfMore{width:480px;height:min(660px,calc(100dvh - 32px))}}@media (max-width:620px){#app .tfMoreBackdrop:not(.wide,.hcOops,.hcSearchPop) .tfMore{height:85dvh}}#app .tfMoreBackdrop :is(.tfMore,.tfMoreSideInner){box-shadow:none;border:1px solid var(--line)}@media (max-width:620px){#app .tfMoreBackdrop :is(.tfMore,.tfMoreSideInner){box-shadow:0 10px 30px #00000047}}#app .tfMoreSpace.tfPhys{position:relative;padding:0;display:block;background:none;border-radius:0;--face:var(--card);--shade:var(--muted);--phys-accent:#d0ff00}#app.light .tfMoreSpace.tfPhys{--phys-accent:var(--text)}.tfPhys .iso{position:absolute;top:0;right:0;bottom:0;left:0;width:100%;height:100%;display:block;color:var(--text);touch-action:none;outline:none;-webkit-user-select:none;user-select:none}.tfPhys .iso:focus-visible{box-shadow:inset 0 0 0 2px var(--text);border-radius:16px}.tfPhys .iso .face{fill:var(--face);stroke:var(--face);stroke-width:.9;stroke-linejoin:round}.tfPhys .iso .edge,.tfPhys .iso .accent{fill:none;stroke:currentColor;stroke-width:1;stroke-linecap:round;stroke-linejoin:round}.tfPhys .iso .accent{stroke:var(--phys-accent);stroke-width:1.6}.tfPhys .iso .mark{stroke-width:1.6}.tfPhys .iso .pointer{stroke-width:2}.tfPhys .iso .hatch{stroke:var(--shade);stroke-width:.8}.tfPhys .iso .level,.tfPhys .iso .dotfill{fill:currentColor;stroke:currentColor;stroke-width:1}.tfPhys .iso .st{fill:currentColor;font-family:inherit;font-weight:500}.tfPhys .iso .st.sel{font-weight:600;fill:var(--phys-accent)}.tfPhys .iso [data-part]{cursor:pointer}.tfPhys .iso .deco{pointer-events:none}#app .tfMorePage[data-mode^=phys]>.tfMoreSpace:not(.tfPhys),#app .tfMorePage>.tfMoreSpace.tfPhys{display:none!important}#app .tfMorePage[data-mode=phys]>.tfMoreSpace.tfPhys[data-pv=phys],#app .tfMorePage[data-mode=physon]>.tfMoreSpace.tfPhys[data-pv=physon]{display:block!important}#app .tfPhysPreview{position:fixed;left:50%;bottom:96px;z-index:30;width:min(520px,calc(100vw - 32px));box-sizing:border-box;padding:var(--ha-space-3, 12px);border-radius:var(--r-card);background:var(--card);border:.4px solid var(--line);box-shadow:0 18px 48px #00000059;transform:translate(-50%,16px);opacity:0;transition:opacity .2s ease,transform .26s cubic-bezier(.34,1.3,.64,1)}#app .tfPhysPreview.in{opacity:1;transform:translate(-50%)}#app .tfPhysPreview[hidden]{display:none}.tfPhysPreviewHead{display:flex;align-items:center;justify-content:space-between;gap:var(--ha-space-3, 12px);padding:var(--ha-space-1, 4px) var(--ha-space-1, 4px) var(--ha-space-3, 12px) var(--ha-space-4, 16px)}.tfPhysPreviewRow{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:var(--ha-space-3, 12px);transition:opacity .2s ease,filter .2s ease}.tfPhysPreviewCell{display:flex;flex-direction:column;gap:var(--ha-space-2, 8px);min-width:0}.tfPhysPreviewCell>span{font-size:12px;line-height:16px;color:var(--muted);text-align:center}#app .tfPhysPreview .tfMoreSpace.tfPhys{flex:none;height:auto;min-height:0;aspect-ratio:1/1;width:100%;border-radius:16px}.tfPhysPreviewNote{display:none;padding:var(--ha-space-3, 12px) var(--ha-space-4, 16px) var(--ha-space-1, 4px);font-size:13px;line-height:18px;color:var(--muted)}#app .tfPhysPreview.off .tfPhysPreviewRow{opacity:.3;filter:grayscale(1);pointer-events:none}#app .tfPhysPreview.off .tfPhysPreviewNote{display:block}@media (prefers-reduced-motion:reduce){#app .tfPhysPreview{transition:none}}#app .tfPhysPreview.placed{bottom:auto;transform:translateY(16px)}#app .tfPhysPreview.placed.in{transform:none}#app .tfPhysPreview.dragging{transition:none;box-shadow:0 24px 60px #00000073}.tfPhysPreviewHead{cursor:grab;touch-action:none;-webkit-user-select:none;user-select:none}.tfPhysPreview.dragging .tfPhysPreviewHead{cursor:grabbing}.tfPhysPreviewHead .activityTitle{flex:1}.tfPhysGrip{width:10px;height:16px;flex:none;margin-left:calc(var(--ha-space-1, 4px) * -1);background:radial-gradient(circle,var(--muted) 1.3px,transparent 1.6px) 0 0/5px 5.33px}.tfPhysGrid{position:absolute;top:0;right:0;bottom:0;left:0;display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr;gap:var(--ha-space-1, 4px)}.tfPhysGrid.two{grid-template-rows:1fr}.tfPhysCell{position:relative;min-width:0;min-height:0}.tfPhysCell.bright{grid-row:1/-1}.tfPhys .iso .tint{stroke-width:2.4}.tfPhys .iso .swatch{stroke:currentColor;stroke-width:1}.tfPhysLightDial{position:absolute;top:0;right:0;bottom:0;left:0}.tfPhysLightDial>.tfPhysCell.dial{position:absolute;top:0;right:0;bottom:0;left:0}.tfPhysLightDial>.tfPhysCell.mini{position:absolute;right:0;bottom:0;width:27%;aspect-ratio:1/1;min-width:84px}.tfPhys .iso .dim{opacity:.38}#app.tfOverview .tfDashTitle .hcTitleLine{display:flex;align-items:baseline;justify-content:space-between;gap:var(--ha-space-4, 16px)}#app.tfOverview .tfDashTitle .hcHomeClock{margin-inline-end:var(--sums-end,0px);font:300 20px/1.2 var(--font-tile);letter-spacing:0;white-space:pre;font-variant-numeric:tabular-nums;color:var(--text)}#app.tfOverview .tfDashTitle .hcHomeWx{position:absolute;right:var(--sums-end,0px);bottom:var(--wx-above,40px);display:flex;align-items:center;gap:var(--ha-space-3, 12px);font:300 20px/24px var(--font-tile);letter-spacing:0;color:var(--text);white-space:nowrap}#app.tfOverview .tfDashTitle .hcHomeWxIcon{flex:none;display:block;width:40px;height:40px;border:0;padding:0;border-radius:12px;background:none;cursor:pointer}#app.tfOverview .tfDashTitle .hcHomeWxIcon .wbWx{width:40px;height:40px;border-radius:12px}#app.tfOverview .tfDashTitle .hcHomeWxIcon:focus-visible{outline:2px solid var(--primary);outline-offset:2px}#app.tfOverview .tfDashTitle .hcHomeWxTemp{font-variant-numeric:tabular-nums}@media (max-width:620px){#app .tfDashTitle :is(.hcHomeWx,.hcHomeClock){display:none!important}}.hcBang{display:inline-block;width:auto;height:.8em;fill:currentColor;vertical-align:baseline}.hcSecBack{position:fixed;top:0;right:0;bottom:0;left:0;z-index:300;display:grid;place-items:center;padding:var(--ha-space-4, 16px);background:#00000073}.hcSecDialog{display:flex;flex-direction:column;max-height:calc(100dvh - 32px);background:var(--card);color:var(--text);box-shadow:0 20px 60px #0000004d;overflow:hidden}.hcLeCancel{min-height:44px;padding:0 var(--ha-space-4, 16px);border:0;border-radius:999px;background:var(--tile);color:var(--text);font:600 14px/20px var(--font-tile);cursor:pointer}#app .hcSecDialog.hcSecConfirm{width:min(360px,100%);height:auto;gap:var(--ha-space-4, 16px);padding:var(--ha-space-4, 16px);border-radius:28px}#app .hcSecConfirm .hcSecConfirmBody{display:grid;gap:var(--ha-space-2, 8px);padding:0}#app .hcSecConfirm .hcSecConfirmBody .activityTitle{font:500 18px/1.2 var(--font-tile);font-style:normal;letter-spacing:-.01em;text-box:none}#app .hcSecConfirm .hcSecConfirmBody p{margin:0;color:var(--muted);font:400 14px/20px var(--font)}#app .hcSecConfirm .hcLeFoot{display:grid;grid-template-columns:1fr 1fr;gap:var(--ha-space-3, 12px);padding:0}#app .hcSecConfirm .hcLeFoot>button{width:100%;min-width:0;min-height:44px;border-radius:16px!important}#app .hcSecHold{position:relative;overflow:hidden;min-width:150px;min-height:44px;padding:0 var(--ha-space-4, 16px);border:0;background:color-mix(in srgb,#d32f2f 16%,var(--card));color:#b71c1c;font:600 14px/20px var(--font-tile);cursor:pointer;user-select:none;-webkit-user-select:none;touch-action:none}.hcSecHoldFill{position:absolute;inset:0 auto 0 0;width:0;background:#d32f2f;pointer-events:none}.hcSecHoldLabel{position:relative;z-index:1}.hcSecHold.holding .hcSecHoldLabel{color:#fff}.tfFxSpace{display:grid;gap:var(--ha-space-4, 16px);padding:2px 0 var(--ha-space-2, 8px)}.tfFxGroup .tfMoreGroupName{margin:0 0 var(--ha-space-2, 8px) 2px}.tfFxGrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(96px,1fr));gap:var(--ha-space-3, 12px)}.tfFx{display:flex;flex-direction:column;justify-content:space-between;align-items:flex-start;gap:var(--ha-space-2, 8px);aspect-ratio:1;min-width:0;min-height:0;padding:var(--ha-space-3, 12px);border:0;border-radius:var(--r-inner);background:var(--tile);color:var(--text);text-align:left;cursor:pointer;transition:background .15s ease,color .15s ease,transform .18s cubic-bezier(.34,1.46,.64,1)}.tfFx:active{transform:scale(.96)}.tfFx:focus-visible{outline:none;box-shadow:inset 0 0 0 2px var(--color-border-focus,var(--primary))}.tfFx .tfIcon{background:var(--hc-icon);color:var(--hc-icon-ink)}.tfFxName{display:-webkit-box;width:100%;overflow:hidden;font:600 13px/17px var(--font-tile);-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow-wrap:anywhere}.tfFx[aria-pressed=true]{background:var(--text);color:var(--card)}@media (prefers-reduced-motion:reduce){.tfFx{transition:none}.tfFx:active{transform:none}}.tfMoreDots.tfMorePageIcons{position:relative}.tfMorePageIcons>.rubberIndicator{top:4px;left:4px;height:calc(100% - 8px);border-radius:16px;background:var(--text);box-shadow:none}.tfMoreDots.tfMorePageIcons button{position:relative;z-index:1}.tfMoreDots.tfMorePageIcons button[aria-selected=true]{background:transparent}#app .tfVBar.tfWheel{background-repeat:repeat-y;background-size:100% 400%;background-position:0 calc((var(--f,0) * 2 - .5) / 3 * 100%)}#app .tfVBar.tfWheel.huev{background-repeat:repeat-y;background-size:100% 200%;background-position:0 calc((var(--f,0) * 2 - .5) * 100%)}#app .tfVBar.tfWheel:after{content:"";position:absolute;top:0;right:0;bottom:0;left:0;border-radius:inherit;pointer-events:none;background:linear-gradient(180deg,rgba(0,0,0,.34),rgba(0,0,0,.16) 14%,rgba(0,0,0,.05) 30%,transparent 40% 60%,rgba(0,0,0,.05) 70%,rgba(0,0,0,.16) 86%,rgba(0,0,0,.34)),linear-gradient(90deg,rgba(0,0,0,.06),transparent 18% 82%,rgba(0,0,0,.06))}#app .tfVBar.tfWheel b{z-index:1;top:50%;bottom:auto;left:6px;right:6px;width:auto;height:52px;margin:-26px 0 0;border-radius:18px;background:var(--pick,#fff);border:3px solid #fff;box-shadow:0 0 0 .5px #0000002e,0 4px 14px #00000038;transition:background .08s linear}#app .tfVBar.tfWheel:before{content:"";position:absolute;top:0;right:0;bottom:0;left:0;z-index:0;border-radius:inherit;pointer-events:none;--groove:repeating-linear-gradient(180deg,transparent 0 38%,rgba(0,0,0,.2) 38% 54%,rgba(255,255,255,.45) 54% 68%,transparent 68% 100%);background:var(--groove),var(--groove);background-repeat:repeat-y;background-size:8px calc(100% / 24);background-position:left 4px top calc(var(--f,0) * -4800% / 23),right 4px top calc(var(--f,0) * -4800% / 23)}#app .tfVBar.tfWheel.held{cursor:grabbing}#app .tfVBar.tfWheelOff{filter:saturate(.25);opacity:.55}#app .tfVBar.tfWheelOff b{opacity:.6}.tfVBar .tfVWas{position:absolute;left:12px;right:12px;height:3px;margin-bottom:-1.5px;border-radius:2px;background:var(--text);opacity:.28;pointer-events:none}#app .tfVBar.tfWheel .tfVWasWheel{z-index:2;bottom:50%}#app .tfVBar.tfWheel:not(.tfWheelOff) .tfVWasWheel{display:none}.tfMoreFoot>.tfMoreFootSwitch{flex:none}`, u0 = `.wb{container:wb-bento/inline-size;display:block;color:var(--text);font-family:var(--font);-webkit-font-smoothing:antialiased}.wbBento{box-sizing:content-box;display:flex;flex-wrap:wrap;align-items:flex-start;justify-content:center;gap:var(--ha-space-4, 16px);max-width:1056px;margin:0 auto;padding:var(--ha-space-3, 12px)}.wbItem{container:wb-card/inline-size;min-width:0}.wbItem[hidden]{display:none!important}.wbItem[data-size=wide]{width:520px;align-self:stretch;display:flex;flex-direction:column}.wbItem[data-size=wide]>*{flex:1}.wbItem[data-size=wide]>.wbWeather{flex:none}.wbItem[data-size=tile]{width:252px}.wbItem[data-size=double]{width:520px}@container wb-bento (width < 652px){.wbBento{gap:var(--ha-space-3, 12px);padding:var(--ha-space-3, 12px)}.wbItem:is([data-size=wide],[data-size=double]){width:100%}.wbItem[data-size=tile]{width:calc(50% - 5px)}}.wbCard{position:relative;display:block;box-sizing:border-box;border:0;border-radius:var(--r-card);background:var(--card);color:var(--text);font-family:var(--font);box-shadow:inset 0 0 0 .2px var(--line),inset 0 -.4px 0 var(--line);transition:all .3s ease-out}.wbCard.wbHc{display:flex;flex-direction:column;gap:var(--ha-space-3, 12px);padding:var(--ha-space-4, 16px) var(--inset) var(--inset);box-shadow:var(--hc-hair-all)}.wbHeader{display:flex;align-items:center;justify-content:space-between;gap:var(--ha-space-3, 12px);min-height:28px;padding:0 var(--ha-space-4, 16px)}.wbTitle{margin:0;font:500 18px/1.2 var(--font-tile);letter-spacing:-.18px;color:var(--text);white-space:nowrap}.wbIcon{display:block;flex:none;width:var(--wb-icon,24px);height:var(--wb-icon,24px);fill:currentColor;pointer-events:none}.wbTile{display:flex;align-items:center;gap:var(--ha-space-3, 12px);min-width:0;min-height:var(--tile-min);box-sizing:border-box;padding:var(--inset);border:0;border-radius:var(--r-tile);background:transparent;color:inherit;font:inherit;text-align:start}.wb button.wbTile{border-radius:var(--r-tile)!important;cursor:pointer;transition:background-color .15s ease,box-shadow .15s ease}.wb button.wbTile:hover{background:var(--tile);box-shadow:inset 0 0 0 .2px var(--line),inset 0 -.4px 0 var(--line)}.wb button.wbTile:focus-visible{outline:2px solid var(--primary)!important;outline-offset:2px!important}.wbChip{flex:none;display:grid;place-items:center;width:var(--chip-size);height:var(--chip-size);border-radius:var(--r-inner);background:var(--primary);color:var(--hc-on-accent);--wb-icon:24px}.wbChip.wbPlain{background:var(--icon-bg);color:var(--text)}.wbText{display:flex;flex-direction:column;justify-content:center;flex:1;min-width:0;align-self:stretch;overflow:hidden;white-space:nowrap}.wbName{font:600 14px/20px var(--font-tile);overflow:hidden;text-overflow:ellipsis}.wbSub{font:400 16px/1.15 var(--font);letter-spacing:-.32px;overflow:hidden;text-overflow:ellipsis}.wbCard.wbSquare{display:flex;flex-direction:column;gap:var(--ha-space-4, 16px);aspect-ratio:1;--wb-k:1;box-sizing:border-box;padding:var(--ha-space-4, 16px);border-radius:28px;overflow:hidden}.wbHead{display:flex;align-items:flex-start;gap:var(--ha-space-3, 12px);min-width:0}.wbSquare .wbChip{width:40px;height:40px;border-radius:16px}.wbSquare .wbName{font-size:14px;line-height:1.4}.wbSquare .wbSub{font-size:16px}.wbVisual{position:relative;flex:1;min-height:0;display:flex;flex-direction:column;justify-content:center;gap:var(--ha-space-3, 12px)}.wbCard.wbSquare.wbDouble{aspect-ratio:520/252;--wb-k:.4846;border-radius:var(--r-card)}.wbVisual>svg{display:block;width:100%;height:100%;min-height:0}.wbVisual svg text{font-family:var(--font-tile)}.wbValue{display:flex;align-items:flex-start;gap:2px;white-space:nowrap}.wbValue .wbNum{font:500 clamp(30px,calc(17.5cqw * var(--wb-k,1)),44px)/1 var(--font-tile);letter-spacing:-.02em;font-variant-numeric:tabular-nums}.wbValue .wbUnitV{font:300 clamp(13px,calc(7.1cqw * var(--wb-k,1)),18px)/1.25 var(--font-tile);color:var(--muted)}.wbScaleNote{display:flex;justify-content:space-between;color:var(--muted);font:400 clamp(10px,calc(4.4cqw * var(--wb-k,1)),12px)/1.3 var(--font)}.wbCard.wbSquare.wbHasBackdrop{position:relative;isolation:isolate}.wbBackdrop{position:absolute;top:0;right:0;bottom:0;left:0;z-index:0;overflow:hidden;border-radius:inherit;pointer-events:none}.wbBackdrop~*{position:relative;z-index:1}.wbGraph{position:relative;display:flex;flex-direction:column;justify-content:center;height:120px;box-sizing:border-box;padding:var(--ha-space-3, 12px) var(--ha-space-4, 16px);border-radius:10px 10px 18px 18px;background:var(--tile);overflow:hidden;--wb-scale-edge:var(--tile)}.wbChart{display:block;width:100%;height:100%;overflow:visible}.wbChart .wbLine{fill:none;stroke:var(--primary);stroke-width:1;stroke-linecap:round;stroke-linejoin:round}.wbChart .wbArea{fill:var(--primary);fill-opacity:.14}.wbChart .mvGrid{stroke:var(--divider,rgba(127,127,127,.25));stroke-width:1;vector-effect:non-scaling-stroke}.wbChart .wbBar{fill:var(--muted);opacity:.45}.wbChart .wbBar.wbNowBar{fill:var(--primary);opacity:1}.wbChart .wbGuide{stroke:var(--muted);stroke-width:1;stroke-dasharray:2 4}.wbChart text{fill:var(--muted);font:400 11px var(--font)}.wbGraphNote{display:flex;justify-content:space-between;gap:var(--ha-space-2, 8px);color:var(--muted);font:400 12px/1.4 var(--font)}.wbDayChart{flex:1;min-height:0;display:grid;grid-template-columns:38px minmax(0,1fr);grid-template-rows:24px minmax(0,1fr) 22px;grid-template-areas:". sun" "y plot" ". x";column-gap:var(--ha-space-2, 8px);color:var(--muted);font:400 11px/14px var(--font);font-variant-numeric:tabular-nums}.wbDcSun,.wbDcX,.wbDcY,.wbDcPlot{position:relative;min-width:0}.wbDcSun{grid-area:sun}.wbDcY{grid-area:y}.wbDcPlot{grid-area:plot}.wbDcX{grid-area:x}.wbDcSunMark,.wbDcX span{position:absolute;bottom:0;transform:translate(-50%);white-space:nowrap}.wbDcSunMark{display:flex;align-items:center;gap:2px;bottom:4px;--wb-icon:14px}.wbDcSunMark .wbIcon{fill:#fea916}.wbDcX span{top:4px;bottom:auto}.wbDcY span{position:absolute;right:0;transform:translateY(-50%);white-space:nowrap}.wbDcPlot svg{position:absolute;top:0;right:0;bottom:0;left:0;width:100%;height:100%;overflow:visible}.wbDcNight{fill:var(--page);opacity:.6}.wbDcGrid{stroke:var(--line);stroke-width:1}.wbDcSunLine{stroke:#fea916;stroke-width:1;stroke-dasharray:2 4;opacity:.7}.wbDcNow{stroke:var(--text);stroke-width:1;opacity:.4}.wbDcLine,.wbDcPast{fill:none;stroke:var(--primary);stroke-width:2.5;stroke-linecap:round;stroke-linejoin:round}.wbDcPast{stroke:var(--muted);stroke-width:2}.wbDcArea{fill:var(--primary);opacity:.14}.wbDcBar{position:absolute;bottom:0;min-height:3px;border-radius:4px 4px 1px 1px;background:var(--primary)}.wbDcDot{position:absolute;width:10px;height:10px;margin:-5px 0 0 -5px;border-radius:50%;background:var(--primary);box-shadow:0 0 0 2px var(--card)}.wbDcPeak{position:absolute;transform:translate(-50%,calc(-100% - 6px));color:var(--text);font-weight:500;white-space:nowrap}.wbDcNote{position:absolute;top:0;right:0;bottom:0;left:0;display:grid;place-items:center;padding:0 var(--ha-space-2, 8px);text-align:center;color:var(--muted);font:400 13px/1.4 var(--font)}.wbOpen{flex:1;display:flex;flex-direction:column;gap:var(--ha-space-3, 12px);padding:var(--inset);border-radius:28px;background:var(--tile);box-shadow:inset 0 0 0 .4px var(--hc-open-edge)}.wbOpenHead{display:flex;align-items:center;gap:var(--ha-space-3, 12px)}.wbBack{flex:none;display:grid;place-items:center;width:36px;height:36px;padding:0;border:0;border-radius:var(--r-fine);background:transparent;color:var(--text);cursor:pointer;--wb-icon:24px}.wb button.wbBack{border-radius:var(--r-fine)!important}.wbBack:hover{background:var(--hover)}.wbOpen .wbGraph{flex:1;height:auto;min-height:152.2px;background:var(--card);--wb-scale-edge:var(--tile)}.wbSegments{display:inline-flex;gap:0;padding:var(--ha-space-1, 4px);border-radius:var(--r-inner);background:var(--page)}.wbSegments button{padding:var(--ha-space-1, 4px) var(--ha-space-3, 12px);border:0;border-radius:var(--r-fine);background:transparent;color:var(--muted);font:600 14px/20px var(--font-tile);cursor:pointer}.wb .wbSegments button{border-radius:var(--r-fine)!important;font-family:var(--font-tile)!important}.wbSegments button[aria-pressed=true]{background:var(--tile);color:var(--text)}.wbWx{position:relative;display:block;flex:none;width:40px;height:40px;border-radius:var(--r-inner);background:var(--icon-bg);overflow:hidden}.wbWx>svg,.wbWx>canvas{display:block;width:100%;height:100%}.wbWx>canvas{image-rendering:pixelated}.wbWx.wbS60{width:60px;height:60px;border-radius:20px}.wbWx.wbS90{width:88px;height:88px;border-radius:28px}.wb[data-style=smooth] :is(.wbWx,.wbSky):after{content:"";position:absolute;top:0;right:0;bottom:0;left:0;z-index:1;border-radius:inherit;pointer-events:none;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n' color-interpolation-filters='sRGB'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='1.3 0 0 0 -.15 1.3 0 0 0 -.15 1.3 0 0 0 -.15 0 0 0 0 1'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");background-size:140px 140px;mix-blend-mode:overlay;opacity:.3}.wbBaseRows{display:flex;flex-direction:column;gap:var(--ha-space-1, 4px);width:100%}.wbBaseRow{display:flex;justify-content:space-between;gap:var(--ha-space-3, 12px);color:var(--muted);font:400 14px/20px var(--font)}.wbBaseRow>span:last-child{color:var(--text);white-space:nowrap}.wbBaseRow>span:first-child{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.wbRadar{position:relative;flex:1;align-self:stretch;min-height:80px;border-radius:var(--r-inner);overflow:hidden;background-color:var(--tile);background-image:linear-gradient(color-mix(in srgb,var(--text) 7%,transparent) 1px,transparent 1px),linear-gradient(90deg,color-mix(in srgb,var(--text) 7%,transparent) 1px,transparent 1px);background-size:24px 24px;background-position:center}.wbRadarRing{position:absolute;left:50%;top:50%;width:64%;aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;box-shadow:0 0 0 1px color-mix(in srgb,var(--text) 20%,transparent)}.wbRadarRing:after{content:"";position:absolute;top:25%;right:25%;bottom:25%;left:25%;border-radius:50%;box-shadow:0 0 0 1px color-mix(in srgb,var(--text) 14%,transparent)}.wbRadarHome{position:absolute;left:50%;top:50%;width:10px;height:10px;margin:-5px 0 0 -5px;border-radius:50%;background:var(--primary);box-shadow:0 0 0 3px var(--tile)}.wbRadarMap,.wbRadarCam{background-image:none}.wbRadarLayer{position:absolute;top:0;right:0;bottom:0;left:0;overflow:hidden}.wbRadarLayer img{position:absolute;width:256px;height:256px;max-width:none;pointer-events:none}.wbRadarLayer[hidden]{display:none}.wbRadarRain{opacity:.85}.wbRadarMap .wbRadarHome{z-index:2}.wbRadarTime,.wbRadarCredit{position:absolute;z-index:2;white-space:nowrap}.wbRadarTime{left:8px;bottom:6px;padding:1px var(--ha-space-2, 8px);border-radius:8px;background:color-mix(in srgb,var(--tile) 78%,transparent);color:var(--text);font:600 11px/16px var(--font-tile)}.wbRadarTime:empty{display:none}.wbRadarCredit{right:6px;top:4px;max-width:calc(100% - 12px);overflow:hidden;text-overflow:ellipsis;color:var(--muted);font:400 9px/12px var(--font)}.wbRadarNote{position:absolute;top:0;right:0;bottom:0;left:0;z-index:2;display:grid;place-items:center;padding:0 var(--ha-space-3, 12px);text-align:center;color:var(--muted);font:400 13px/1.4 var(--font)}.wbRadarCam img{position:absolute;top:0;right:0;bottom:0;left:0;width:100%;height:100%;object-fit:cover}.wbWx.wbLineIcon{display:grid;place-items:center;background:var(--tile);color:var(--text)}.wbWx.wbLineIcon>svg{width:64%;height:64%}.wbWx.wbClear,.wbWx.wbPartly{background:var(--wx-clear)}.wbWx.wbCloudy{background:var(--wx-cloudy)}.wbWx.wbRain,.wbWx.wbSnow{background:#969696}.wbWx.wbNight{background:var(--wx-night)}.wbWx .wbBright{fill:var(--wx-cloud-bright)}.wbWx .wbCloudLight{fill:var(--wx-cloudy)}.wbWx .wbAccent{fill:var(--primary)}.wbWx :is(.wbSunDisc,.wbMoonPath,.wbBright,.wbCloudLight,.wbDrop,.wbFlake,.wbTwinkle){transform-box:fill-box;transform-origin:center}.wbMotion .wbWx .wbSunDisc{animation:wxBreathe 3.6s ease-in-out infinite}.wbMotion .wbWx .wbMoonPath{animation:wxBob 5.2s ease-in-out infinite}.wbMotion .wbWx :is(.wbBright,.wbCloudLight){animation:wxDrift 6.4s ease-in-out infinite}.wbMotion .wbWx .wbDrop{animation:wxFall .95s linear infinite}.wbMotion .wbWx .wbFlake{animation:wxSnow 3.2s linear infinite}.wbMotion .wbWx .wbTwinkle{animation:wxTwinkle 2.4s ease-in-out infinite}.wbCard.wbWeather{position:relative;display:flex;flex-direction:column;gap:var(--ha-space-3, 12px);padding:var(--ha-space-4, 16px)}.wbClosed{display:contents}.wbWeather.wbIsOpen .wbClosed{visibility:hidden}.wbWeather .wbOpen{position:absolute;top:10px;right:10px;bottom:10px;left:10px;min-height:0}.wbWeather .wbOpen .wbGraph{min-height:0;padding:var(--ha-space-4, 16px) var(--ha-space-4, 16px) var(--ha-space-3, 12px) var(--ha-space-3, 12px)}.wbDayTabs{display:flex}.wbNow{display:flex;align-items:flex-start;justify-content:space-between;gap:var(--ha-space-4, 16px)}.wbCurrent{display:flex;align-items:flex-start;gap:var(--ha-space-4, 16px);min-width:0}.wb button.wbOpenPage{padding:0;border:0;border-radius:var(--r-tile)!important;background:none;color:inherit;font:inherit;text-align:start;cursor:pointer}.wb button.wbOpenPage:focus-visible{outline:2px solid var(--primary)!important;outline-offset:4px!important}.wbTempBlock{display:flex;flex-direction:column;gap:var(--ha-space-1, 4px);min-width:0}.wbTemp{display:flex;align-items:flex-start;gap:2px;white-space:nowrap}.wbDeg{font:500 64px/1 var(--font-tile);letter-spacing:-1.28px}.wbUnit,.wbRange{font:300 24px/1.25 var(--font-tile);white-space:nowrap}.wbPlace{color:var(--muted);font:600 14px/20px var(--font-tile);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.wbCondition{flex:none;align-self:stretch;display:flex;flex-direction:column;justify-content:space-between;padding:var(--ha-space-3, 12px) var(--ha-space-4, 16px);border-radius:var(--r-tile);background:var(--tile)}.wbCondName{font:400 18px/1.2 var(--font);letter-spacing:-.18px;white-space:nowrap}.wbColumns{display:flex;height:185px;border-radius:28px;overflow:hidden}.wbColumn{flex:1 0 0;min-width:0;display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:var(--ha-space-4, 16px) 0;border:0;border-radius:var(--r-tile);background:var(--tile);color:var(--text);font:inherit;cursor:pointer}.wb button.wbColumn{border-radius:var(--r-tile)!important}.wbColumn:hover{background:var(--hover);box-shadow:inset 0 0 0 .4px var(--line)}.wb button.wbColumn:focus-visible{outline:2px solid var(--primary)!important;outline-offset:-2px!important}.wbDay{font:400 14px/1.4 var(--font);white-space:nowrap}.wbTemps{display:flex;flex-direction:column;align-items:center;gap:var(--ha-space-2, 8px)}.wbHi{font:400 18px/20px var(--font-tile)}.wbLo{color:var(--muted);font:400 18px/1.2 var(--font);letter-spacing:-.18px}.wbAsNow{display:none}.wbHalves{display:none;grid-template-columns:repeat(2,minmax(0,1fr))}.wbNextHours{display:none;justify-content:space-between;align-items:center;gap:var(--ha-space-2, 8px);min-width:0}.wbHour{display:flex;flex-direction:column;align-items:center;gap:var(--ha-space-2, 8px);min-width:0}.wbHourTime{color:var(--muted);font:400 14px/20px var(--font);white-space:nowrap}.wbHourTemp{font:400 18px/20px var(--font-tile);white-space:nowrap}.wbHour .wbWx.wbS40{width:40px;height:40px;border-radius:16px}.wbSummary{position:relative;flex:1 1 0;min-height:0;margin-top:calc(var(--ha-space-3, 12px) * -1);container:wbsum/size}.wbSummaryText{position:absolute;top:12px;left:0;right:0;margin:0;color:var(--text);font:400 16px/22px var(--font);display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden}@container wbsum (height < 56px){.wbSummaryText{-webkit-line-clamp:1}}@container wbsum (height < 34px){.wbSummaryText{display:none}}@container wb-card (width < 480px){.wbColumn .wbWx.wbS60{width:48px;height:48px;border-radius:16px}}@container wb-card (width < 400px){.wbCard.wbWeather{gap:var(--ha-space-4, 16px);padding:var(--ha-space-4, 16px) var(--ha-space-4, 16px) var(--ha-space-3, 12px)}.wbWeather .wbWx.wbS90{width:60px;height:60px;border-radius:20px}.wbDeg{font-size:46px;letter-spacing:-.92px}.wbRange{font-size:20px}.wbCondition{align-self:flex-start;gap:0;border-radius:28px}.wbColumn .wbWx.wbS60{width:40px;height:40px;border-radius:14px}.wbWeather .wbDcX .wbMinor{display:none}}@container wb-card (width < 280px){.wbHalves{grid-template-columns:1fr}}.wbCard.wbHourly{flex:1}.wbTabs{padding:0 var(--ha-space-4, 16px)}.wbStripScroll{flex:1;min-height:160px;display:flex;overflow-x:auto;overflow-y:hidden;scrollbar-width:none;border-radius:var(--r-tile);-webkit-user-select:none;user-select:none}.wbStripScroll::-webkit-scrollbar{display:none}.wbStripScroll.wbDragging{cursor:grabbing}.wbStrip{flex:none;display:flex;flex-direction:column;gap:var(--ha-space-2, 8px);min-width:100%;box-sizing:border-box;padding:0 var(--ha-space-3, 12px)}.wbRow{position:relative;flex:none}.wbTimes{height:20px}.wbValues{height:44px}.wbMark{position:absolute;top:0;display:flex;flex-direction:column;align-items:center;transform:translate(-50%);white-space:nowrap}.wbMark.wbFirst{align-items:flex-start;transform:none}.wbTimes .wbMark{font:400 14px/20px var(--font);font-variant-numeric:tabular-nums}.wbTimes .wbMark.wbFirst{font:600 14px/20px var(--font-tile)}.wbSky{position:relative;flex:1;min-height:72px;border-radius:var(--r-inner);overflow:hidden}.wbStripScroll.wbPaged{container-type:inline-size;scroll-snap-type:x mandatory;overscroll-behavior-x:contain}.wbStripScroll.wbPaged.wbHeld{scroll-snap-type:none}.wbPaged .wbStrip{position:relative;min-width:0;padding:0}.wbSnap{position:absolute;top:0;width:1px;height:1px;scroll-snap-align:start;pointer-events:none}.wbMark.wbLast{align-items:flex-end;transform:translate(-100%)}.wbPaged .wbTimes .wbMark.wbFirst{font:400 14px/20px var(--font)}.wbPaged .wbTimes .wbMark.wbNowMark{font:600 14px/20px var(--font-tile)}.wbSky .wbPast{position:absolute;top:0;bottom:0;left:0;background:var(--card);opacity:.45;pointer-events:none}.wbSky .wbNowLine{position:absolute;top:0;bottom:0;width:2px;margin-left:-1px;background:var(--text);opacity:.55;pointer-events:none}.wbSky.wbLineSky{background:var(--tile);color:var(--text)}.wbLineArt{position:absolute;top:0;right:0;bottom:0;left:0;width:100%;height:100%;overflow:visible}.wbLineArt .wbLineArc{fill:none;stroke:var(--text);stroke-width:1.5;stroke-linejoin:round;vector-effect:non-scaling-stroke;opacity:.7}.wbLineArt .wbLineHorizon{stroke:var(--text);stroke-width:1;vector-effect:non-scaling-stroke;opacity:.35}.wbLineArt .wbLineNight{fill:var(--text);opacity:.07}.wbLineArt .wbLineEdge{stroke:var(--text);stroke-width:1;vector-effect:non-scaling-stroke;opacity:.3}.wbLineTime{position:absolute;top:calc(80% + 4px);transform:translate(-50%);color:var(--muted);font:400 11px/14px var(--font);font-variant-numeric:tabular-nums;white-space:nowrap;pointer-events:none}.wbLineNow{position:absolute;width:26px;height:26px;transform:translate(-50%,-50%);border-radius:50%;background:var(--tile);pointer-events:none}.wbLineNow>svg,.wbLineGlyph>svg{display:block;width:100%;height:100%}.wbLineGlyph{position:absolute;top:calc(50% - 14px);width:28px;height:28px;transform:translate(-50%);pointer-events:none}.wbLineGlyph.wbFirst{transform:none}.wbLineGlyph.wbLast{transform:translate(-100%)}.wbSky .wbMidnight{position:absolute;top:0;bottom:0;width:0;border-left:1.5px dashed var(--text);opacity:.5;pointer-events:none}.wbDays{position:absolute;top:36px;left:0;z-index:1;display:flex;pointer-events:none}.wbDaySpan{flex:none;min-width:0}.wbDayName{position:sticky;left:8px;margin-left:var(--ha-space-2, 8px);height:26px;min-height:0;padding:0 var(--ha-space-3, 12px);border:0;background:color-mix(in srgb,var(--card) 82%,transparent);color:var(--text);font:600 13px/26px var(--font-tile);white-space:nowrap;cursor:pointer;pointer-events:auto}.wb .wbDayName{border-radius:13px!important;font-family:var(--font-tile)!important}.wbViews button{padding:2px var(--ha-space-3, 12px);font-size:13px}.wbBars .wbDayBars{flex:1 1 0;min-height:160px;display:flex;flex-direction:column;padding:0 var(--ha-space-4, 16px);overflow-y:auto;overscroll-behavior:contain;scrollbar-width:thin}.wbBars.wbTabbed .wbDayBars{min-height:206px}.wbDayBar{flex:1 0 auto;display:grid;grid-template-columns:minmax(56px,auto) 40px 36px minmax(0,1fr) 36px;align-items:center;column-gap:var(--ha-space-3, 12px);min-height:48px;box-shadow:inset 0 -.4px 0 var(--line)}.wbDayBar:last-child{box-shadow:none}.wbRangeDay{color:var(--text);font:600 14px/20px var(--font-tile);white-space:nowrap}.wbRangeLo{color:var(--muted);text-align:right;font:400 16px/20px var(--font);font-variant-numeric:tabular-nums}.wbRangeHi{color:var(--text);text-align:right;font:400 16px/20px var(--font-tile);font-variant-numeric:tabular-nums}.wbRangeTrack{position:relative;height:6px;border-radius:3px;background:var(--tile)}.wbRangeFill{position:absolute;top:0;right:0;bottom:0;left:0;border-radius:3px}.wbRangeNow{position:absolute;top:50%;width:10px;height:10px;margin:-5px 0 0 -5px;border-radius:50%;background:#fff;box-shadow:0 0 0 2px var(--card)}.wbSkyArt{position:absolute;top:0;height:100%}.wbSkyArt>canvas{display:block;width:100%;height:100%}.wbSkyArt>canvas.wbPixels{image-rendering:pixelated}.wbPrimaryV{font:400 18px/20px var(--font-tile);font-variant-numeric:tabular-nums}.wbSecondary{min-height:20px;color:var(--muted);font:400 15px/20px var(--font)}@container wb-card (width < 480px){.wbHourly :is(.wbHeader,.wbTabs){padding:0 var(--ha-space-2, 8px)}.wbBars .wbDayBars{padding:0 var(--ha-space-2, 8px);min-height:380px}.wbBars.wbTabbed .wbDayBars{min-height:426px}.wbDayBar{column-gap:var(--ha-space-2, 8px)}.wbStripScroll{min-height:380px}}.wbSunSky{flex:1;min-height:0;display:flex;border-radius:16px;overflow:hidden;transition:background 1s ease}.wbSunSky svg{display:block;width:100%;height:100%;overflow:visible}.wbSunPath{fill:none;stroke:var(--wb-sun-line);stroke-opacity:.4;stroke-width:28.3}.wbHorizon{stroke:var(--wb-sun-line);stroke-opacity:.3;stroke-width:1}.wbSunTime{fill:var(--wb-sun-line);font-size:13px;font-weight:600;text-anchor:middle}.wbSunTime.wbNoon{dominant-baseline:central}.wbSunTile .wbZone{display:block}.wbSunZone{position:absolute;top:0;right:0;bottom:0;left:0;color:#fff;transition:background 1s ease}.wbSunTrack{position:absolute;top:0;right:0;bottom:0;left:0;width:100%;height:100%;display:block}.wbSunBand{fill:#fff;fill-opacity:.1}.wbSunBand.wbSunDay{fill-opacity:.14}.wbSunBand.wbSunDone{fill-opacity:.85}.wbSunDot{fill:#ffd84a}.wbSunDot.wbSunNight{fill:#9aa3c7}.wbSunCount{position:absolute;top:22px;right:22px;bottom:22px;left:22px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;padding-bottom:var(--ha-space-4, 16px)}.wbSunLeft{font:500 clamp(28px,calc(16cqw * var(--wb-k,1)),36px)/1.1 var(--font-tile);letter-spacing:-.02em;font-variant-numeric:tabular-nums;white-space:nowrap}.wbSunWord{font:400 13px/18px var(--font);opacity:.85}.wbSunAt{position:absolute;bottom:32px;font:500 12px/16px var(--font);opacity:.85;font-variant-numeric:tabular-nums}.wbSunRise{left:32px}.wbSunSet{right:32px}.wbMoonBox{flex:1;min-height:0;display:flex;justify-content:center}.wbMoonArt{display:block;flex:none;width:auto;height:100%;max-width:100%}.wbMoonCaption{gap:var(--ha-space-2, 8px)}.wbMoonCaption span:first-child{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.wbMoonCaption span:last-child{flex:none}.wbMaria{fill:#7d7d78}.wbCrater{fill:#00000017}.wbRays{stroke:#fff;stroke-width:1.2;stroke-linecap:round;opacity:.16}.wbBrightSpots{fill:#fff;opacity:.25}.wbBrightCenter{fill:#f6f6f2;opacity:.75}.wbMottle{opacity:.3;mix-blend-mode:multiply}.wbGrain{opacity:.12;mix-blend-mode:multiply}.wbMoonNight{fill:#0a0a0ebf}.wbWind .wbVisual>svg{overflow:visible}.wbTick{stroke:var(--muted);stroke-width:2.5;stroke-linecap:round}.wbTick.wbMajor{stroke:var(--text);stroke-width:3}.wbLetter{fill:var(--muted);font-size:15px;font-weight:600;text-anchor:middle;dominant-baseline:central}.wbLetter.wbNorth{fill:var(--text)}.wbMarker{fill:var(--primary)}.wbDisc{fill:var(--text)}.wbSpeed{fill:var(--card);font-size:34px;font-weight:500;letter-spacing:-.5px;text-anchor:middle;dominant-baseline:central}.wbSpeedUnit{fill:var(--card);font-size:12px;font-weight:600;text-anchor:middle;dominant-baseline:central;opacity:.7}.wbWater{position:absolute;left:0;right:0;bottom:0;transition:height 1.2s ease}.wbWater .wbBody{position:absolute;top:0;right:0;bottom:0;left:0;background:linear-gradient(180deg,#b2e5fc2e,#81d4fa52,#4fc3f76b 70%,#03a9f48c);-webkit-mask-image:linear-gradient(180deg,transparent,#000 26px);mask-image:linear-gradient(180deg,transparent,#000 26px)}.wbWater .wbMist{position:absolute;left:-10%;right:-10%;bottom:calc(100% - 26px);height:60px;background:radial-gradient(ellipse at 50% 100%,#b2e5fc4d,#b2e5fc00 70%);filter:blur(8px)}.wbWater .wbHaze{position:absolute;width:80%;height:45%;border-radius:50%;background:radial-gradient(closest-side,#ffffff38,#fff0);filter:blur(10px);animation:wbDrift 16s ease-in-out infinite alternate}.wbWater .wbHaze.wbOne{left:-15%;top:8%}.wbWater .wbHaze.wbTwo{right:-20%;top:40%;animation-duration:21s;animation-direction:alternate-reverse}@keyframes wbDrift{0%{transform:translate(-12%)}to{transform:translate(18%)}}.wbWaterValue{flex:1;display:flex;align-items:flex-end}.wbSea{position:relative;flex:1;min-height:0;border-radius:16px;overflow:hidden;--wb-sea-inset:clamp(8.88px,calc(4.76cqw * var(--wb-k,1)),12px)}.wbSeaArt{position:absolute;top:0;right:0;bottom:0;left:0;display:block;width:100%;height:100%;image-rendering:pixelated}.wbSeaFact{position:absolute;top:clamp(7px,calc(3.97cqw * var(--wb-k,1)),10px);inset-inline:var(--wb-sea-inset);color:#26221e;font:600 clamp(9.44px,calc(5.47cqw * var(--wb-k,1)),13.78px)/1.23 var(--font-tile)}.wbSeaValue{position:absolute;bottom:var(--wb-sea-inset);inset-inline-start:var(--wb-sea-inset);color:#fff;text-shadow:0 0 2px rgba(0,0,0,.6),0 1px 3px rgba(0,0,0,.5)}.wbSeaValue .wbUnitV{color:inherit}.wbVu{display:block;width:100%;height:100%;min-height:0;overflow:visible}.wbVuZone{fill:none;stroke-width:12.3;stroke-linecap:butt}.wbVuTick{stroke:var(--muted);stroke-width:.95;stroke-linecap:round}.wbVuTick.wbMajor{stroke:var(--text);stroke-width:1.9}.wbVisual svg text.wbVuLabel{fill:var(--muted);font-family:"Alfarn",var(--font-tile);font-size:18.9px;font-weight:600;letter-spacing:.08em;text-anchor:middle;dominant-baseline:central}.wbVuNeedle{transform-box:view-box;transform-origin:100px 130px;transform:rotate(var(--wb-angle));animation:wbSwing 1.4s cubic-bezier(.3,1.6,.5,1);transition:transform 1s cubic-bezier(.3,1.6,.5,1)}.wbVuNeedle line{stroke:#e0574d;stroke-width:2;stroke-linecap:round}@keyframes wbSwing{0%{transform:rotate(-48deg)}}.wbVuHousing{fill:var(--tile)}.wbVuValue{fill:var(--text);font-size:30.2px;font-weight:600;text-anchor:middle;dominant-baseline:central}@media (prefers-reduced-motion:reduce){.wbWater .wbHaze,.wbVuNeedle{animation:none}}.wbTapeRow{flex:1;min-height:0;display:flex;align-items:stretch;gap:var(--ha-space-2, 8px)}.wbTapeValue{flex:1;display:flex;flex-direction:column;justify-content:center;min-width:0}.wbTapeUnit{color:var(--muted);font:300 clamp(13px,7.1cqw,18px)/1.25 var(--font-tile)}.wbTape{flex:none;width:40%;height:100%}.wbTapeTick{stroke:var(--text);stroke-width:2;stroke-linecap:round}.wbTapeLabel{fill:var(--text);font-size:15px;dominant-baseline:central}.wbTapeEnd{fill:var(--muted);font-size:14px;font-weight:600;text-anchor:middle;dominant-baseline:central}.wbTapeMarker{stroke:#e0574d;stroke-width:4;stroke-linecap:round}.wbCompare{flex:1;min-height:0;display:grid;grid-template-columns:minmax(0,1fr) calc(50% - 28px * var(--wb-k));grid-template-rows:minmax(0,1fr);gap:var(--ha-space-4, 16px);align-items:stretch}.wbCompareText{display:flex;flex-direction:column;justify-content:flex-end;gap:var(--ha-space-1, 4px);min-width:0}.wbCompareNumber{font:500 calc(26.4cqw * var(--wb-k)) / 1 var(--font-tile);letter-spacing:-.02em;white-space:nowrap}.wbCompareWords{color:var(--muted);font:300 clamp(14px,calc(7.1cqw * var(--wb-k)),18px) / 1.25 var(--font-tile)}.wbCompareTemps{margin-top:var(--ha-space-2, 8px);font:400 clamp(12px,calc(5.6cqw * var(--wb-k)),14px) / 1.4 var(--font)}.wbTrend{position:relative;width:100%;height:100%;min-height:0}.wbTrendPlot{position:absolute;top:22px;right:0;bottom:24px;left:0}.wbTrendPlot svg{position:absolute;top:0;right:0;bottom:0;left:0;width:100%;height:100%;overflow:visible}.wbTrendLine{fill:none;stroke:var(--text);stroke-width:2;stroke-linejoin:round;stroke-linecap:round;opacity:.8}.wbTrendDot{position:absolute;width:7px;height:7px;margin:-3.5px 0 0 -3.5px;border-radius:50%;background:var(--card);box-shadow:0 0 0 2px var(--text)}.wbTrendDot.wbToday{width:11px;height:11px;margin:-5.5px 0 0 -5.5px;background:var(--primary);box-shadow:0 0 0 3px var(--card)}.wbAvgValue{position:absolute;transform:translate(-50%,calc(-100% - 8px));color:var(--muted);font:400 10px/1 var(--font-tile);white-space:nowrap}.wbAvgValue.wbToday{color:var(--text);font-size:12px;font-weight:600}.wbTrendAvg{position:absolute;right:0;transform:translateY(4px);color:var(--muted);font:400 10px/1 var(--font-tile)}.wbTrendDays{position:absolute;left:0;right:0;bottom:0;height:16px}.wbAvgDay{position:absolute;bottom:0;transform:translate(-50%);color:var(--muted);font:400 11px/16px var(--font-tile)}.wbAvgDay.wbToday{color:var(--text);font-weight:600}.wbAvgLine{stroke:var(--text);stroke-width:1;stroke-dasharray:3 4;opacity:.6}.wbCard.wbHc.wbAqOpen{padding:var(--inset);min-height:243px}.wbAqTiles{display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}@container wb-card (width < 280px){.wbAqTiles{grid-template-columns:1fr}}.wbAq .wbGraph{gap:var(--ha-space-3, 12px)}.wbScale{position:relative;height:4px;border-radius:9999px}.wbScale i{position:absolute;top:50%;box-sizing:content-box;width:10px;height:10px;border-radius:50%;background-color:var(--text);border:2px solid var(--wb-scale-edge);transform:translate(-50%,-50%)}.wbZoned{gap:var(--ha-space-4, 16px)}.wbZone{position:relative;flex:0 1 198px;min-height:0;height:auto;display:flex;align-items:center;justify-content:center;border-radius:16px;overflow:hidden}.wbCallouts{display:none;flex-direction:column;gap:var(--ha-space-1, 4px);margin-top:calc(var(--ha-space-2, 8px) * -1)}.wbCallout{display:flex;justify-content:space-between;gap:var(--ha-space-3, 12px);color:var(--muted);font:400 14px/20px var(--font)}.wbCallout>span:first-child{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.wbCallout>span:last-child{flex:none;color:var(--text);white-space:nowrap}.wbZone>.wbSunSky{flex:1;align-self:stretch;border-radius:0}.wbZone>.wbMoonBox{flex:none;height:150px}.wbBase .wbZone{align-items:flex-end;justify-content:flex-start}.wbZone>.wbTapeRow{align-self:stretch;height:100%}.wbItem[data-xl] .wbCallouts{display:flex}.wbUv .wbZone{display:block}.wbUvArt{position:absolute;top:0;right:0;bottom:0;left:0;width:100%;height:100%;display:block}.wbUvBig{position:absolute;right:0;bottom:0;display:flex;flex-direction:column;align-items:flex-end}.wbUvNum{font:500 64px/.9 var(--font-tile);letter-spacing:-.03em;color:var(--text);font-variant-numeric:tabular-nums}.wbUvWord{margin-top:var(--ha-space-2, 8px);font:400 14px/20px var(--font);color:var(--muted)}.wbAqSmile .wbZone{display:block}.wbAqFill{position:absolute;top:0;right:0;bottom:0;left:0;color:#fff}.wbAqFace{position:absolute;left:12px;top:12px;width:min(140px,calc(100% - 60px));height:auto;aspect-ratio:1;fill:none;stroke:currentColor;stroke-width:3.4;stroke-linecap:round;stroke-linejoin:round}.wbAqFace .wbAqEyes{stroke-width:5}.wbAqBig{position:absolute;right:14px;bottom:12px;display:flex;flex-direction:column;align-items:flex-end}.wbAqNum{font:500 56px/.9 var(--font-tile);letter-spacing:-.03em;font-variant-numeric:tabular-nums}.wbAqUnit{margin-top:var(--ha-space-1, 4px);font:500 14px/20px var(--font)}.wbPollenAir{position:absolute;top:0;right:0;bottom:62px;left:0;overflow:hidden;pointer-events:none}.wbFloat{position:absolute;left:-12%;animation:wbFloat linear infinite}.wbBob{display:block;animation:wbBob ease-in-out infinite alternate}@keyframes wbFloat{0%{left:-12%}to{left:106%}}@keyframes wbBob{0%{transform:translateY(-6px) rotate(-14deg)}to{transform:translateY(8px) rotate(16deg)}}.wbFloat svg{display:block}.wbSeed svg{width:calc(20px * var(--s));height:calc(28px * var(--s))}.wbGrain svg{width:calc(10px * var(--s));height:calc(10px * var(--s))}.wbStem svg{width:calc(9px * var(--s));height:calc(26px * var(--s))}.wbSeed{color:var(--text);opacity:.7}.wbGrain{color:#e9c46a;opacity:.85}.wbStem{color:#a3b18a;opacity:.75}#app.light .wbGrain{color:#c99a1e}#app.light .wbStem{color:#7d8c5f}@media (prefers-reduced-motion:reduce){.wbFloat,.wbBob{animation:none}.wbFloat{left:var(--x)}}.wbPush{display:block;transition:transform .35s cubic-bezier(.2,.8,.3,1)}.wbCallout.wbAdvice>span:first-child{color:var(--text)}.wbCard.wbSquare.wbGraphCard{height:100%;min-height:0}.wbGraphCard .wbHead .wbBack{margin:calc(var(--ha-space-1, 4px) * -1) calc(var(--ha-space-2, 8px) * -1) 0 auto}.wbGraphCard .wbRangeBtn{align-self:flex-start;display:inline-flex;align-items:center;gap:var(--ha-space-2, 8px);max-width:100%;height:32px;padding:0 var(--ha-space-2, 8px) 0 var(--ha-space-3, 12px);border:0;border-radius:12px;background:var(--tile);box-shadow:var(--hc-hair-all);color:var(--text);font:600 12px/16px var(--font-tile);cursor:pointer}.wb button.wbRangeBtn{border-radius:12px!important}.wbRangeBtn>span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.wbRangeBtn .wbIcon{flex:none;width:16px;height:16px;fill:currentColor}.wbRangeBtn[aria-expanded=true]{background:var(--bright);color:var(--on-bright)}.wbItem:has(.wbRangePick){position:relative;z-index:30}.wbRangePick{position:absolute;top:116px;left:18px;z-index:30;display:flex;flex-direction:column;gap:var(--ha-space-3, 12px);width:248px;box-sizing:border-box;padding:var(--ha-space-3, 12px);border-radius:24px;background:var(--card);box-shadow:var(--hc-hair-all),0 18px 40px #00000059}.wbRangePick.wbPickRight{left:auto;right:18px}.wbRangePresets{display:flex;flex-direction:column;gap:2px}.wb .wbRangePreset{height:32px;padding:0 var(--ha-space-3, 12px);border:0;border-radius:12px!important;background:transparent;color:var(--text);font:400 14px/20px var(--font);text-align:left;cursor:pointer}.wb .wbRangePreset:hover{background:var(--tile)}.wb .wbRangePreset[aria-pressed=true]{background:var(--bright);color:var(--on-bright);font-weight:600}.wbRangeDates{display:grid;grid-template-columns:1fr 1fr;gap:var(--ha-space-2, 8px);padding-top:var(--ha-space-3, 12px);box-shadow:inset 0 .4px 0 var(--line)}.wbRangeDates label{display:grid;gap:var(--ha-space-1, 4px);min-width:0;color:var(--muted);font:400 12px/16px var(--font)}.wbRangeDates input{width:100%;min-width:0;height:32px;box-sizing:border-box;padding:0 var(--ha-space-2, 8px);border:0;border-radius:12px;background:var(--tile);box-shadow:var(--hc-hair-all);color:var(--text);font:400 12px/16px var(--font);color-scheme:inherit}.wb .wbRangeApply{height:32px;padding:0 var(--ha-space-4, 16px);border:0;border-radius:999px!important;background:var(--bright);color:var(--on-bright);font:600 12px/16px var(--font-tile);cursor:pointer}.wbGraphCard .wbGraph{flex:1;height:auto;min-height:0}.wb.wbPopup{position:fixed;top:0;right:0;bottom:0;left:0;z-index:180;display:grid;place-items:center;padding:var(--ha-space-4, 16px);background:#00000073;overscroll-behavior:contain;container-type:normal}.wb.wbPopup[hidden]{display:none}.wbPopupBox{position:relative;width:520px;max-width:100%}.wbPopup .wbCard.wbSquare.wbGraphCard{height:auto;aspect-ratio:auto;box-shadow:var(--hc-hair-all)}.wbPopup .wbGraphCard .wbGraph{flex:none;height:auto}@media (max-width:620px){.wb.wbPopup{place-items:end stretch;padding:0}.wbPopupBox{width:100%}.wbPopup .wbCard.wbSquare.wbGraphCard{border-radius:28px 28px 0 0}}`, f0 = '#app .mvPv{position:relative;transform:perspective(var(--pv-persp)) rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg)) scale(var(--sc,1));transition:transform var(--pv-ret) var(--pv-ease)}#app .mvPv.mvMoving{transition:transform 70ms linear}#app .mvPv:after{content:"";position:absolute;top:0;right:0;bottom:0;left:0;border-radius:inherit;pointer-events:none;opacity:0;mix-blend-mode:soft-light;background:radial-gradient(circle at var(--mx,50%) var(--my,50%),rgba(255,255,255,var(--pv-shine)),transparent var(--pv-size));transition:opacity var(--pv-ret) ease}#app .mvPv.mvLit:after{opacity:1}#app .tfBar{--mv-c:var(--light-soft,var(--primary));transform-origin:center;transition:box-shadow var(--ab-out) var(--ab-ease),transform var(--ab-out) var(--ab-ease)}#app .tfBar.mvHover{box-shadow:0 0 var(--ab-blur) var(--ab-spread) color-mix(in srgb,var(--mv-c) var(--ab-str),transparent);transition-duration:var(--ab-in)}#app .tfBar.mvHold{box-shadow:0 0 var(--ab-blur2) var(--ab-spread2) color-mix(in srgb,var(--mv-c) var(--ab-str2),transparent);transform:var(--ab-grow);transition-duration:var(--ab-in)}#app :is(button.tfIcon,.tfBack,.tfEditChip,.tfTrayBtn,[data-wb=graph-close])>:is(svg,ha-icon,ha-state-icon,span){transition:scale var(--ih-dur) var(--ih-ease)}@media (hover:hover){#app :is(button.tfIcon,.tfBack,.tfEditChip,.tfTrayBtn,[data-wb=graph-close]):hover>:is(svg,ha-icon,ha-state-icon,span){scale:var(--ih-s)}#app :is(button.tfIcon,.tfBack,.tfEditChip,.tfTrayBtn,[data-wb=graph-close]):hover:before{opacity:1}}:where(#app button.tfIcon,#app .tfBack,#app .tfEditChip,#app .tfTrayBtn,#app [data-wb=graph-close]){position:relative}#app :is(button.tfIcon,.tfBack,.tfEditChip,.tfTrayBtn,[data-wb=graph-close]):before{content:"";position:absolute;top:0;right:0;bottom:0;left:0;border-radius:inherit;pointer-events:none;background:color-mix(in srgb,currentColor var(--ih-tint),transparent);opacity:0;transition:opacity var(--ih-dur) var(--ih-ease)}#app :is(button.tfIcon,.tfBack,.tfEditChip,.tfTrayBtn,[data-wb=graph-close]):active>:is(svg,ha-icon,ha-state-icon,span){scale:var(--ih-p)}#app .mvSegInd{position:absolute;z-index:0;pointer-events:none}#app .mvSegMoving>button{position:relative;z-index:1;background-color:transparent!important;box-shadow:none!important;transition:none!important}#app .tfMoreBackdrop{-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px)}#app .toast.tfToast{min-height:58px;box-sizing:border-box;padding:var(--ha-space-2, 8px) var(--ha-space-4, 16px) var(--ha-space-2, 8px) var(--ha-space-2, 8px);gap:var(--ha-space-4, 16px);border-radius:29px;font-size:18px;line-height:1.2}#app .toast .mvTick{display:grid;place-items:center;flex:none;width:40px;height:40px;border-radius:var(--r-inner);background:var(--mv-ok);color:#fff}#app .toast .mvTick svg{width:26px;height:26px;fill:none;stroke:currentColor;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}#app .toast .mvToastText{font-weight:600}#app .toast .toastAction{font-size:16px;margin-left:2px}#app .mvGrid{stroke:var(--divider,rgba(127,127,127,.25));stroke-width:1;vector-effect:non-scaling-stroke}#app{--ol-l:68%;--mv-ok:#4cc38a}#app.light{--ol-l:48%;--mv-ok:#1f7a4d}#app .tfAreaPanel:has(>.mvEdge){isolation:isolate;position:relative}#app .tfRoomTile.tfBoardItem:has(>.mvEdge){isolation:isolate}#app .mvEdge,#app .mvEdgeFill{position:absolute;top:0;right:0;bottom:0;left:0;border-radius:inherit;pointer-events:none;transition:opacity var(--ol-in) ease-out}#app .mvEdgeFill{z-index:-1;background:hsl(var(--ol-h) 97% var(--ol-l));mix-blend-mode:soft-light;opacity:clamp(0,calc(var(--ol-fill) * (var(--edge-proximity,0) - var(--ol-csens)) / (100 - var(--ol-csens))),var(--ol-fill));-webkit-mask-image:conic-gradient(from var(--cursor-angle,45deg) at center,transparent 5%,black 15%,black 85%,transparent 95%);mask-image:conic-gradient(from var(--cursor-angle,45deg) at center,transparent 5%,black 15%,black 85%,transparent 95%)}#app .mvEdge{z-index:5}#app .mvEdge:before{content:"";position:absolute;top:0;right:0;bottom:0;left:0;border-radius:inherit;box-shadow:inset 0 0 0 .8px hsl(var(--ol-h) 97% var(--ol-l));opacity:clamp(0,calc(var(--ol-border) * (var(--edge-proximity,0) - var(--ol-csens)) / (100 - var(--ol-csens))),var(--ol-border));-webkit-mask-image:conic-gradient(from var(--cursor-angle,45deg) at center,black calc(var(--ol-cone) * 1%),transparent calc((var(--ol-cone) + 15) * 1%),transparent calc((100 - var(--ol-cone) - 15) * 1%),black calc((100 - var(--ol-cone)) * 1%));mask-image:conic-gradient(from var(--cursor-angle,45deg) at center,black calc(var(--ol-cone) * 1%),transparent calc((var(--ol-cone) + 15) * 1%),transparent calc((100 - var(--ol-cone) - 15) * 1%),black calc((100 - var(--ol-cone)) * 1%))}#app .mvEdge>i{position:absolute;top:-19.2px;right:-19.2px;bottom:-19.2px;left:-19.2px;border-radius:inherit;mix-blend-mode:plus-lighter;opacity:clamp(0,calc(var(--ol-glow) * (var(--edge-proximity,0) - var(--ol-esens)) / (100 - var(--ol-esens))),var(--ol-glow));-webkit-mask-image:conic-gradient(from var(--cursor-angle,45deg) at center,black 2.5%,transparent 10%,transparent 90%,black 97.5%);mask-image:conic-gradient(from var(--cursor-angle,45deg) at center,black 2.5%,transparent 10%,transparent 90%,black 97.5%)}#app .mvEdge>i:before{content:"";position:absolute;top:19.2px;right:19.2px;bottom:19.2px;left:19.2px;border-radius:inherit;--s:var(--ol-size);box-shadow:inset 0 0 0 .8px hsl(var(--ol-h) 97% var(--ol-l) / 60%),inset 0 0 calc(2.4px*var(--s)) 0 hsl(var(--ol-h) 97% var(--ol-l) / 40%),inset 0 0 calc(6.4px*var(--s)) 0 hsl(var(--ol-h) 97% var(--ol-l) / 30%),inset 0 0 calc(12.8px*var(--s)) 0 hsl(var(--ol-h) 97% var(--ol-l) / 20%),0 0 calc(2.4px*var(--s)) 0 hsl(var(--ol-h) 97% var(--ol-l) / 40%),0 0 calc(6.4px*var(--s)) 0 hsl(var(--ol-h) 97% var(--ol-l) / 30%),0 0 calc(12.8px*var(--s)) 0 hsl(var(--ol-h) 97% var(--ol-l) / 20%),0 0 calc(22.4px*var(--s)) calc(1.6px*var(--s)) hsl(var(--ol-h) 97% var(--ol-l) / 10%)}#app :not(.mvLitEdge)>:is(.mvEdge,.mvEdgeFill){opacity:0;transition:opacity var(--ol-out) ease-out}@media (prefers-reduced-motion:reduce){#app .mvPv{transform:none!important}#app .mvPv:after{display:none}#app .tfBar.mvHold{transform:none}#app :is(button.tfIcon,.tfBack,.tfEditChip,.tfTrayBtn,[data-wb=graph-close])>*{scale:none!important}}#app .tfBoardItem.mvDrag{scale:none}#app.tfEditing.tfBoardReady .tfBoardItem:not(.tfDragging){transition:left .42s cubic-bezier(.34,1.46,.64,1),top .42s cubic-bezier(.34,1.46,.64,1),height .42s cubic-bezier(.34,1.46,.64,1)}', m0 = `<main id="app"><div class="shell">
<div class="toast" id="toast" aria-live="polite"></div>

<!-- HOME: the house page, drawn by test-focus.js into the grid -->
<section class="view active" id="homeView">
  <div class="grid"></div>
</section>

<!-- SETTINGS: HomeCore's own tabs are added by test-focus.js; the theme row is moved into its Appearance tab -->
<section class="view" id="settingsView">
  <div class="settingsHeader"><button class="back" id="settingsBack" aria-label="Back" data-icon="back"></button><div class="settingsTitle">HomeCore</div></div>
  <div class="tabs rubberTabs">
    <div class="rubberIndicator" id="rubberIndicator" aria-hidden="true"></div>
    <button class="tab segBtn active" data-pane="appearancePane">Appearance</button>
  </div>
  <div class="settingsPane active" id="appearancePane">
    <section class="card">
      <div class="toggleList">
        <div class="toggleRow">
          <div>
            <strong>Theme</strong>
            <div class="status">Choose the app surface treatment.</div>
          </div>
          <div class="themeChoice">
            <button class="themeBtn active" data-theme="dark">Dark</button>
            <button class="themeBtn" data-theme="light">Light</button>
          </div>
        </div>
      </div>
    </section>
  </div>
</section>
</div>

<!-- NAV -->
<nav class="bottomNav">
  <button class="navBtn active" id="homeNav" title="Home" aria-label="Home" data-icon="home"></button>
  <button class="navBtn" id="settingsNav" title="Settings" aria-label="Settings" data-icon="settings"></button>
  <button class="navBtn" id="tvNav" title="Full screen" aria-label="Full screen" data-icon="fullscreen"></button>
</nav>
</main>
`, jp = "homecore-theme", g0 = {
  home: '<path d="M3 10.5L12 3L21 10.5V21H3V10.5Z"/>',
  settings: '<path d="M21 4H14"/><path d="M10 4H3"/><path d="M21 12H12"/><path d="M8 12H3"/><path d="M21 20H16"/><path d="M12 20H3"/><path d="M14 2V6"/><path d="M8 10V14"/><path d="M16 18V22"/>',
  fullscreen: '<path d="M8 3H5C3.9 3 3 3.9 3 5V8"/><path d="M21 8V5C21 3.9 20.1 3 19 3H16"/><path d="M3 16V19C3 20.1 3.9 21 5 21H8"/><path d="M16 21H19C20.1 21 21 20.1 21 19V16"/>',
  back: '<path d="M15 18L9 12L15 6"/>'
}, b0 = (r) => '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">' + (g0[r] || "") + "</svg>", zp = {
  get: (r) => {
    try {
      return localStorage.getItem(r);
    } catch {
      return null;
    }
  },
  set: (r, n) => {
    try {
      localStorage.setItem(r, n);
    } catch {
    }
  }
};
function v0(r, { setLight: n, fullscreenSupported: i, toggleFullscreen: l }) {
  const u = (Y) => r.getElementById(Y), b = u("app");
  r.querySelectorAll("[data-icon]").forEach((Y) => {
    Y.innerHTML = b0(Y.dataset.icon);
  });
  const m = { home: u("homeView"), settings: u("settingsView") }, w = u("homeNav"), T = u("settingsNav");
  function E(Y) {
    Object.entries(m).forEach(([X, j]) => j.classList.toggle("active", X === Y)), w.classList.toggle("active", Y === "home"), T.classList.toggle("active", Y === "settings");
  }
  w.addEventListener("click", () => E("home")), T.addEventListener("click", () => E("settings")), u("settingsBack").addEventListener("click", () => E("home"));
  function S(Y) {
    const X = Y === "light";
    r.querySelectorAll(".themeBtn").forEach((j) => j.classList.toggle("active", j.dataset.theme === Y)), b.classList.toggle("light", X), n(X);
  }
  S(zp.get(jp) === "light" ? "light" : "dark"), r.querySelectorAll(".themeBtn").forEach((Y) => Y.addEventListener("click", () => {
    S(Y.dataset.theme), zp.set(jp, Y.dataset.theme);
  }));
  const D = u("tvNav");
  i || (D.hidden = !0), D.addEventListener("click", () => l());
  let N;
  function M(Y) {
    const X = u("toast");
    X && (X.textContent = Y, X.classList.add("show"), clearTimeout(N), N = setTimeout(() => X.classList.remove("show"), 2600));
  }
  return { showView: E, toast: M };
}
const w0 = /* @__PURE__ */ new Set(["roaming", "test_area"]), y0 = {
  living_room: { climate: !0, cover: ["Curtains", "curtain", 62], temperature: 20.5, humidity: 44, motion: "Living room motion", plant: ["Monstera", 32, 4200, 21.4, 580] },
  kitchen: { temperature: 21.2, humidity: 48, door: "Back door", plant: ["Basil", 55, 900, 22.1, 910] },
  balcony: { solar: !0, door: "Balcony door", doorOpen: !0, valve: "Watering", valvePos: ["Garden valve", 40], plant: ["Tomatoes", 61, 18500, 14.2, 1240] },
  bedroom: { cover: ["Roller blind", "shade", 0], humidifier: !0, temperature: 18.9, humidity: 38, window: "Bedroom window", fan: ["Ceiling fan", 60] },
  office: { cover: ["Blinds", "blind", 60, 45], vacuum: !0, temperature: 21.8, humidity: 41, plant: ["Pothos", 47, 2600, 21.6, 640] },
  bathroom: { temperature: 22.4, humidity: 62, fan: ["Extractor fan"], waterHeater: !0, valvePos: ["Water valve", null] }
}, hn = { moisture: [40, 70], light: [1500, 6e4], temperature: [10, 32], fertility: [350, 2e3] }, Pe = "made_up_", bo = (r) => {
  var n;
  return (n = String(r).split(".")[1]) == null ? void 0 : n.startsWith(Pe);
}, ln = (r) => r.toLowerCase().replace(/[^a-z0-9]+/g, "_");
function Qc(r) {
  const n = r.getHours() + r.getMinutes() / 60, i = Math.max(0, Math.sin((n - 7) / 13 * Math.PI));
  return 2.4 * i * i;
}
function x0(r) {
  const n = new Date(r.getFullYear(), r.getMonth(), r.getDate());
  let i = 0;
  for (let l = +n; l < +r; l += 10 * 60 * 1e3) i += Qc(new Date(l)) / 6;
  return i;
}
function Gp(r = /* @__PURE__ */ new Date()) {
  const n = [];
  for (let i = 0; i <= 96; i++) {
    const l = +r - (96 - i) * 15 * 60 * 1e3;
    n.push([l, Qc(new Date(l))]);
  }
  return n;
}
function k0({ onChange: r }) {
  const n = {}, i = {}, l = (j, R, et, rt) => {
    n[j] = { entity_id: j, state: et, attributes: rt, last_changed: new Date(Date.now() - 18e6).toISOString() }, i[j] = R;
  }, u = (j, R, et) => {
    const rt = n[j], ut = R ?? rt.state;
    n[j] = { ...rt, state: ut, attributes: { ...rt.attributes, ...et }, last_changed: ut === rt.state ? rt.last_changed : (/* @__PURE__ */ new Date()).toISOString() };
  }, b = (j, R, et, rt) => l("binary_sensor." + Pe + (j ? j + "_" : "") + ln(R), j, rt ? "on" : "off", { friendly_name: R, device_class: et });
  Object.entries(y0).forEach(([j, R]) => {
    if (R.temperature != null && l("sensor." + Pe + j + "_temperature", j, String(R.temperature), { friendly_name: "Temperature", device_class: "temperature", state_class: "measurement", unit_of_measurement: "°C" }), R.humidity != null && l("sensor." + Pe + j + "_humidity", j, String(R.humidity), { friendly_name: "Humidity", device_class: "humidity", state_class: "measurement", unit_of_measurement: "%" }), R.vacuum && l("vacuum." + Pe + "robot", j, "docked", { friendly_name: "Robot vacuum", battery_level: 100, fan_speed: "standard", rooms: [] }), R.climate && l("climate." + Pe + j, j, "heat", {
      friendly_name: "Thermostat",
      hvac_modes: ["off", "heat", "cool", "auto"],
      hvac_action: "heating",
      current_temperature: R.temperature,
      temperature: 21,
      min_temp: 7,
      max_temp: 30,
      target_temp_step: 0.5,
      target_temp_low: 19,
      target_temp_high: 23,
      fan_mode: "auto",
      fan_modes: ["auto", "low", "medium", "high"],
      swing_mode: "off",
      swing_modes: ["off", "on"],
      preset_mode: "home",
      preset_modes: ["home", "away", "eco", "boost"],
      current_humidity: R.humidity,
      humidity: 45,
      min_humidity: 30,
      max_humidity: 70
    }), R.fan) {
      const [et, rt] = R.fan;
      l("fan." + Pe + j + "_" + ln(et), j, "on", rt != null ? { friendly_name: et, percentage: rt, percentage_step: 10, oscillating: !0, direction: "forward", supported_features: 55 } : { friendly_name: et, supported_features: 48 });
    }
    if (R.waterHeater && l("water_heater." + Pe + j, j, "eco", { friendly_name: "Water heater", current_temperature: 55, temperature: 60, min_temp: 40, max_temp: 75, target_temp_step: 1, operation_mode: "eco", operation_list: ["off", "eco", "electric", "gas"], away_mode: "off" }), R.valvePos) {
      const [et, rt] = R.valvePos;
      l("valve." + Pe + j + "_" + ln(et), j, rt == null || rt ? "open" : "closed", { friendly_name: et, device_class: "water", supported_features: 3 | (rt == null ? 0 : 12), ...rt == null ? {} : { current_position: rt } });
    }
    if (R.garage && l("cover." + Pe + j + "_" + ln(R.garage), j, "closed", { friendly_name: R.garage, device_class: "garage", supported_features: 3 }), R.cover) {
      const [et, rt, ut, Q] = R.cover;
      l("cover." + Pe + j + "_" + ln(et), j, ut ? "open" : "closed", { friendly_name: et, device_class: rt, current_position: ut, ...Q != null ? { current_tilt_position: Q } : {} });
    }
    if (R.humidifier && l("humidifier." + Pe + j, j, "on", { friendly_name: "Humidifier", device_class: "humidifier", humidity: 45, current_humidity: R.humidity, action: "humidifying", mode: "normal", available_modes: ["normal", "eco", "sleep", "boost"], min_humidity: 30, max_humidity: 70 }), R.solar && (l("sensor." + Pe + j + "_solar_power", j, "0", { friendly_name: "Solar now", device_class: "power", state_class: "measurement", unit_of_measurement: "kW" }), l("sensor." + Pe + j + "_solar_today", j, "0", { friendly_name: "Solar today", device_class: "energy", state_class: "total_increasing", unit_of_measurement: "kWh" })), R.valve && l("valve." + Pe + j + "_" + ln(R.valve), j, "closed", { friendly_name: R.valve, device_class: "water" }), R.door && b(j, R.door, "door", R.doorOpen), R.window && b(j, R.window, "window", !1), R.motion && b(j, R.motion, "motion", !1), R.plant) {
      const [et, rt, ut, Q, q] = R.plant, z = Pe + ln(et), nt = (Dt, dt, U, Ft, K) => l("sensor." + z + "_" + Dt, j, String(U), { friendly_name: dt, device_class: K, state_class: "measurement", unit_of_measurement: Ft, plant_low: U < hn[Dt][0], plant_high: U > hn[Dt][1], icon: { moisture: "mdi:water", light: "mdi:white-balance-sunny", temperature: "mdi:thermometer", fertility: "mdi:emoticon-poop" }[Dt] });
      nt("moisture", "Moisture", rt, "%", "moisture"), nt("light", "Light", ut, "lx", "illuminance"), nt("temperature", "Temperature", Q, "°C", "temperature"), nt("fertility", "Fertility", q, "µS/cm", "conductivity");
      const gt = Object.entries({ moisture: rt, light: ut, temperature: Q, fertility: q }).filter(([Dt, dt]) => dt < hn[Dt][0] || dt > hn[Dt][1]).map(([Dt, dt]) => Dt + (dt < hn[Dt][0] ? " low" : " high"));
      l("plant." + z, j, gt.length ? "problem" : "ok", { friendly_name: et, moisture: rt, brightness: ut, temperature: Q, conductivity: q, problem: gt.join(", ") || "none" });
    }
  }), l("alarm_control_panel." + Pe + "house", null, "disarmed", { friendly_name: "Alarm", supported_features: 39, code_format: "number", code_arm_required: !1, changed_by: "Matt" }), b(null, "Front door", "door", !1), b(null, "Smoke alarm", "smoke", !1), l("sensor." + Pe + "doorbell", null, "", { friendly_name: "Doorbell", device_class: "timestamp", rang: Date.now() - 47 * 60 * 1e3 });
  const m = {}, w = {};
  let T = null;
  function E() {
    const j = /* @__PURE__ */ new Date();
    Object.keys(n).forEach((R) => {
      R.endsWith("_solar_power") && (n[R] = { ...n[R], state: Qc(j).toFixed(2) }), R.endsWith("_solar_today") && (n[R] = { ...n[R], state: x0(j).toFixed(1) });
    });
  }
  E();
  let S = 0;
  function D() {
    let j = !1;
    const R = ++S % 10 === 0, et = (Q, q, z) => {
      u(Q, q, z), j = !0;
    };
    Object.entries(m).forEach(([Q, q]) => {
      const z = n[Q].attributes.current_position, nt = z < q ? Math.min(q, z + 10) : Math.max(q, z - 10);
      nt === q && delete m[Q], et(Q, nt === q ? nt === 0 ? "closed" : "open" : q > z ? "opening" : "closing", { current_position: nt });
    }), Object.entries(w).forEach(([Q, q]) => {
      const z = n[Q].attributes.current_tilt_position, nt = z < q ? Math.min(q, z + 25) : Math.max(q, z - 25);
      nt === q && delete w[Q], et(Q, null, { current_tilt_position: nt });
    }), Object.keys(n).filter((Q) => Q.startsWith("climate.")).forEach((Q) => {
      const q = n[Q], z = q.attributes, nt = z.current_temperature, gt = (q.state === "heat" || q.state === "auto") && nt < z.temperature - 0.05, Dt = (q.state === "cool" || q.state === "auto") && nt > z.temperature + 0.05, dt = q.state === "off" ? "off" : gt ? "heating" : Dt ? "cooling" : "idle", U = R ? Math.round((nt + (gt ? 0.1 : Dt ? -0.1 : 0)) * 10) / 10 : nt;
      (U !== nt || dt !== z.hvac_action) && et(Q, null, { current_temperature: U, hvac_action: dt });
    }), Object.keys(n).filter((Q) => Q.startsWith("humidifier.")).forEach((Q) => {
      const q = n[Q], z = q.attributes, nt = z.current_humidity, gt = q.state === "on" && nt < z.humidity, Dt = gt && R ? nt + 1 : nt, dt = q.state !== "on" ? "off" : gt ? "humidifying" : "idle";
      if (Dt !== nt || dt !== z.action) {
        et(Q, null, { current_humidity: Dt, action: dt });
        const U = "sensor." + Pe + i[Q] + "_humidity";
        n[U] && et(U, String(Dt));
      }
    });
    const rt = n["vacuum." + Pe + "robot"], ut = rt.attributes;
    rt.state === "cleaning" && R && et(rt.entity_id, null, { battery_level: Math.max(5, ut.battery_level - 1) }), rt.state === "returning" && et(rt.entity_id, "docked", {}), rt.state === "docked" && ut.battery_level < 100 && et(rt.entity_id, null, { battery_level: Math.min(100, ut.battery_level + 2) }), T && Date.now() - T.at > 5e3 && (et("alarm_control_panel." + Pe + "house", "armed_" + T.mode, {}), T = null), j && r();
  }
  const N = setInterval(D, 1e3), M = setInterval(() => {
    E(), r();
  }, 60 * 1e3);
  function Y(j, R, et) {
    const rt = et == null ? void 0 : et.entity_id;
    if (!n[rt]) return !1;
    const ut = n[rt], Q = ut.attributes, q = (z, nt) => u(rt, z, nt);
    if (j === "climate" && (R === "set_temperature" && et.temperature != null && q(null, { temperature: Math.max(Q.min_temp, Math.min(Q.max_temp, et.temperature)) }), R === "set_hvac_mode" && q(et.hvac_mode, et.hvac_mode === "off" ? { hvac_action: "off" } : {}), R === "toggle" && q(ut.state === "off" ? "heat" : "off", ut.state === "off" ? {} : { hvac_action: "off" }), R === "set_temperature" && et.target_temp_low != null && q(null, { target_temp_low: et.target_temp_low, target_temp_high: et.target_temp_high }), R === "set_fan_mode" && q(null, { fan_mode: et.fan_mode }), R === "set_swing_mode" && q(null, { swing_mode: et.swing_mode }), R === "set_preset_mode" && q(null, { preset_mode: et.preset_mode }), R === "set_humidity" && q(null, { humidity: Math.max(Q.min_humidity, Math.min(Q.max_humidity, et.humidity)) })), j === "fan" && (R === "set_percentage" && q(et.percentage > 0 ? "on" : "off", { percentage: et.percentage }), R === "oscillate" && q(null, { oscillating: et.oscillating }), R === "set_direction" && q(null, { direction: et.direction }), (R === "turn_on" || R === "turn_off" || R === "toggle") && q(R === "turn_on" || R === "toggle" && ut.state !== "on" ? "on" : "off")), j === "water_heater" && (R === "set_temperature" && q(null, { temperature: Math.max(Q.min_temp, Math.min(Q.max_temp, et.temperature)) }), R === "set_operation_mode" && q(et.operation_mode, { operation_mode: et.operation_mode }), R === "set_away_mode" && q(null, { away_mode: et.away_mode ? "on" : "off" }), R === "turn_on" || R === "turn_off" || R === "toggle")) {
      const z = R === "turn_on" || R === "toggle" && ut.state === "off";
      q(z ? "eco" : "off", { operation_mode: z ? "eco" : "off" });
    }
    if (j === "cover") {
      const z = R === "open_cover" ? 100 : R === "close_cover" ? 0 : R === "set_cover_position" ? et.position : R === "toggle" ? Q.current_position > 0 ? 0 : 100 : null;
      R === "stop_cover" && (delete m[rt], delete w[rt], q(Q.current_position === 0 ? "closed" : "open")), z != null && Q.current_position == null ? q(z > 0 ? "open" : "closed") : z != null && z !== Q.current_position && (m[rt] = z, q(z > Q.current_position ? "opening" : "closing"));
      const nt = R === "open_cover_tilt" ? 100 : R === "close_cover_tilt" ? 0 : R === "set_cover_tilt_position" ? et.tilt_position : null;
      R === "stop_cover_tilt" && delete w[rt], nt != null && Q.current_tilt_position != null && nt !== Q.current_tilt_position && (w[rt] = nt);
    }
    if (j === "humidifier" && (R === "set_humidity" && q(null, { humidity: Math.max(Q.min_humidity, Math.min(Q.max_humidity, et.humidity)) }), R === "set_mode" && q(null, { mode: et.mode }), R === "turn_on" || R === "turn_off" || R === "toggle")) {
      const z = R === "turn_on" || R === "toggle" && ut.state !== "on";
      q(z ? "on" : "off", { action: z ? "idle" : "off" });
    }
    if (j === "vacuum" && (R === "start" && q("cleaning", { rooms: et.rooms || Q.rooms }), R === "pause" && q("paused"), R === "return_to_base" && q("returning", { rooms: [] }), R === "locate" && q(null, { located: Date.now() }), R === "set_rooms" && q(null, { rooms: et.rooms })), j === "valve") {
      const z = R === "open_valve" || R === "toggle" && ut.state !== "open";
      ["open_valve", "close_valve", "toggle"].includes(R) && q(z ? "open" : "closed", Q.current_position != null ? { current_position: z ? 100 : 0 } : {}), R === "set_valve_position" && q(et.position > 0 ? "open" : "closed", { current_position: et.position });
    }
    if (j === "alarm_control_panel") {
      R === "alarm_disarm" && (T = null, q("disarmed", { changed_by: "Matt" }));
      const z = { alarm_arm_home: "home", alarm_arm_away: "away", alarm_arm_night: "night", alarm_arm_vacation: "vacation" }[R];
      z && (T = { mode: z, at: Date.now() }, q("arming", { changed_by: "Matt" }));
    }
    return r(), !0;
  }
  function X(j, { madeUp: R = !0 } = {}) {
    const et = R ? n : {}, rt = (j == null ? void 0 : j.states) || {}, ut = (j == null ? void 0 : j.entities) || {}, Q = (j == null ? void 0 : j.devices) || {}, q = (st) => {
      var xt;
      const pt = ut[st];
      return pt && (pt.area_id || pt.device_id && ((xt = Q[pt.device_id]) == null ? void 0 : xt.area_id)) || null;
    }, z = (st) => {
      const pt = ut[st];
      return rt[st] && rt[st].state !== "unavailable" && !(pt != null && pt.hidden) && !(pt != null && pt.entity_category);
    }, nt = {};
    Object.keys(rt).forEach((st) => {
      const pt = q(st);
      pt && z(st) && (nt[pt] || (nt[pt] = [])).push(st);
    });
    const gt = {};
    Object.keys(rt).forEach((st) => {
      var St;
      const pt = q(st), xt = ut[st];
      pt && st.startsWith("sensor.") && rt[st].state === "unavailable" && ((St = rt[st].attributes) == null ? void 0 : St.device_class) === "temperature" && !(xt != null && xt.hidden) && !(xt != null && xt.entity_category) && (gt[pt] || (gt[pt] = [])).push(st);
    });
    const Dt = { ...rt, ...et }, dt = (st) => {
      var pt, xt;
      return (xt = (pt = Dt[st]) == null ? void 0 : pt.attributes) == null ? void 0 : xt.device_class;
    }, U = ["door", "window", "garage_door", "opening", "motion", "occupancy", "smoke", "gas"], Ft = Object.keys(rt).filter((st) => st.startsWith("vacuum.") && z(st)), K = Object.values((j == null ? void 0 : j.areas) || {}).filter((st) => !w0.has(st.area_id)).map((st) => {
      const pt = st.area_id, xt = nt[pt] || [], St = (jt) => xt.filter((ye) => ye.startsWith(jt + ".")), Kt = (jt) => St("sensor").filter((ye) => dt(ye) === jt), ee = (jt) => Object.keys(et).filter((ye) => i[ye] === pt && jt(ye)), Me = (jt, ye) => jt.length ? jt : ee(ye), ht = Kt("temperature").length ? Kt("temperature") : (gt[pt] || []).length ? gt[pt] : ee((jt) => jt.endsWith(pt + "_temperature")), Dr = Me(Kt("humidity"), (jt) => jt.endsWith(pt + "_humidity")), Er = Kt("power").filter((jt) => /^(W|kW)$/.test(Dt[jt].attributes.unit_of_measurement || "")), qa = St("binary_sensor").filter((jt) => dt(jt) === "moisture"), ha = Me(St("plant"), (jt) => jt.startsWith("plant.")).map((jt) => ({ id: jt, readings: ee((ye) => ye.startsWith("sensor." + jt.split(".")[1] + "_")) })), Va = [...St("binary_sensor").filter((jt) => U.includes(dt(jt))), ...ee((jt) => jt.startsWith("binary_sensor."))];
      return {
        id: pt,
        name: st.name,
        icon: st.icon,
        floor: st.floor_id || null,
        readings: [...ht.slice(0, 1), ...Dr.slice(0, 1), ...qa],
        power: Er.length ? Er.reduce((jt, ye) => jt + Number(Dt[ye].state) * (Dt[ye].attributes.unit_of_measurement === "kW" ? 1e3 : 1), 0) : null,
        plugs: St("switch"),
        lights: St("light"),
        actions: [
          ...St("light"),
          ...Me(St("climate"), (jt) => jt.startsWith("climate.")),
          ...Me(St("cover"), (jt) => jt.startsWith("cover.")),
          ...Me(St("humidifier"), (jt) => jt.startsWith("humidifier.")),
          ...Me(St("valve"), (jt) => jt.startsWith("valve.")),
          ...St("media_player"),
          ...St("vacuum"),
          ...Ft.length ? [] : ee((jt) => jt.startsWith("vacuum.")),
          ...St("fan"),
          ...ee((jt) => jt.startsWith("fan.")),
          ...St("water_heater"),
          ...ee((jt) => jt.startsWith("water_heater."))
        ],
        solar: ee((jt) => jt.includes("_solar_")),
        plants: ha,
        openings: Va,
        alerts: [...qa, ...Va].filter((jt) => {
          var ye;
          return ((ye = Dt[jt]) == null ? void 0 : ye.state) === "on";
        })
      };
    }).filter((st) => st.readings.length || st.plugs.length || st.actions.length || st.solar.length || st.plants.length), it = Object.keys(rt).find((st) => /^sensor\..*(p1_meter_power|grid_power)$/.test(st) && rt[st].state !== "unavailable") || null, ct = (st) => Object.keys(rt).filter((pt) => pt.startsWith(st + ".") && z(pt)), vt = ct("alarm_control_panel"), O = Ft.length ? Ft : R ? ["vacuum." + Pe + "robot"] : [];
    return {
      states: Dt,
      rooms: K,
      grid: it,
      // any device's room, hidden ones too (Maintenance's batteries are mostly diagnostic)
      areaOf: (st) => et[st] ? i[st] : q(st),
      vacuums: O,
      homeVacuums: O.filter((st) => !K.some((pt) => pt.actions.includes(st))),
      security: {
        alarms: vt.length ? vt : R ? ["alarm_control_panel." + Pe + "house"] : [],
        locks: ct("lock"),
        openings: [...Object.keys(et).filter((st) => st.startsWith("binary_sensor.")), ...R ? ["sensor." + Pe + "doorbell"] : []]
      }
    };
  }
  return { model: X, call: Y, stop() {
    clearInterval(N), clearInterval(M);
  } };
}
const $p = (r) => +r.toFixed(2), Up = (r) => r * Math.PI / 180, qi = (r, n, i, l) => [$p(r + i * Math.cos(Up(l))), $p(n + i * Math.sin(Up(l)))], zn = (r, n, i, l, u) => {
  const [b, m] = qi(r, n, i, l), [w, T] = qi(r, n, i, u);
  return `M${b} ${m}A${i} ${i} 0 ${u - l > 180 ? 1 : 0} 1 ${w} ${T}`;
}, oa = (r, n, i, l, u, b = "") => `<rect x="${r}" y="${n}" width="${i}" height="${l}" rx="${u}"${b}/>`, Wa = (r, n, i, l = "") => `<circle cx="${r}" cy="${n}" r="${i}"${l}/>`, Da = (r, n = "") => `<path d="${r}"${n}/>`, qs = (r, n = 2.5) => Da(r, ` fill="none" stroke="currentColor" stroke-width="${n}" stroke-linecap="round" stroke-linejoin="round"`), cn = (r, n = 1.5) => Da(r, ` stroke="currentColor" stroke-width="${n}" stroke-linejoin="round"`), dn = (r) => r.replace(/\/>$/, ' fill="#000" stroke="none"/>'), M0 = (r, n, i, l = 0) => Array.from({ length: r }, (u, b) => {
  const m = l + 360 / r * b, [w, T] = qi(12, 12, n, m), [E, S] = qi(12, 12, i, m);
  return qs(`M${w} ${T}L${E} ${S}`, 2.2);
}).join(""), S0 = "M12 10.4C10.2 8.6 9.7 5 11.6 3.3C13.6 1.6 17.4 2.6 17.3 5.6C17.2 7.6 15.2 9.6 13.6 10.6Z", _0 = [
  {
    id: "light",
    name: "Light",
    use: "lights, lamps",
    colour: "#ffc107",
    s: Da("M8.6 15.6A7 7 0 1 1 15.4 15.6V16.6Q15.4 17.6 14.4 17.6H9.6Q8.6 17.6 8.6 16.6Z") + oa(9.4, 19.2, 5.2, 2.6, 1.3),
    c: Da(zn(12, 9.6, 3.6, 180, 270))
  },
  {
    id: "plug",
    name: "Plug",
    use: "switches, sockets",
    colour: "#ffc107",
    s: oa(3, 3, 18, 18, 6),
    c: dn(oa(8.2, 8.8, 2.2, 6.4, 1.1)) + dn(oa(13.6, 8.8, 2.2, 6.4, 1.1))
  },
  {
    id: "thermostat",
    name: "Thermostat",
    use: "climate, heating",
    colour: "#ff5722",
    s: Wa(12, 12, 9.6),
    c: Da(zn(12, 12, 6.2, 135, 405)) + Da(`M12 12L${qi(12, 12, 3.4, 300).join(" ")}`)
  },
  {
    id: "temperature",
    name: "Temperature",
    use: "temperature sensors",
    colour: "#ff5722",
    s: oa(9.2, 2.4, 5.6, 14, 2.8) + Wa(12, 17.4, 4.4),
    c: Da("M12 6.4V14")
  },
  {
    id: "humidity",
    name: "Humidity",
    use: "humidity, leaks, water",
    colour: "#2196f3",
    s: cn("M12 3.1C12 3.1 5.2 10.2 5.2 15A6.8 6.8 0 0 0 18.8 15C18.8 10.2 12 3.1 12 3.1Z", 1.2),
    c: Da(zn(12, 15, 3.6, 90, 180))
  },
  {
    id: "fan",
    name: "Fan",
    use: "fans, ventilation",
    colour: "#03a9f4",
    s: [0, 120, 240].map((r) => Da(S0, ` transform="rotate(${r} 12 12)"`)).join("") + Wa(12, 12, 2.6),
    c: Wa(12, 12, 3.6)
  },
  {
    id: "blinds",
    name: "Blinds",
    use: "covers, shades, shutters",
    colour: "#9c27b0",
    s: oa(2.5, 2.5, 19, 3, 1.5) + [7, 11, 15, 19].map((r) => oa(4, r, 16, 2.5, 1.25)).join(""),
    c: ""
  },
  {
    id: "lock",
    name: "Lock",
    use: "locks",
    colour: "#4caf50",
    s: qs("M7.6 10.4V7.6A4.4 4.4 0 0 1 16.4 7.6V10.4") + oa(4, 10, 16, 11.6, 4.2),
    c: dn(Wa(12, 14.9, 1.7)) + Da("M12 15.2V17.9", ' stroke-width="1.9"')
  },
  {
    id: "door",
    name: "Door",
    use: "doors, openings",
    colour: "#ff9800",
    s: oa(5, 2.4, 14, 19.2, 3.6),
    c: dn(Wa(15.2, 12.4, 1.5))
  },
  {
    id: "window",
    name: "Window",
    use: "windows, openings",
    colour: "#ff9800",
    s: oa(3, 3, 18, 18, 4.4),
    c: Da("M12 3V21M3 12H21")
  },
  {
    id: "motion",
    name: "Motion",
    use: "motion, occupancy",
    colour: "#03a9f4",
    s: cn("M7.6 21.2V18.6A4.4 4.4 0 0 1 16.4 18.6V21.2Z", 1.2) + qs(zn(12, 18.6, 8, 230, 310), 2.4) + qs(zn(12, 18.6, 12.4, 240, 300), 2.4),
    c: ""
  },
  {
    id: "person",
    name: "Person",
    use: "people, presence",
    colour: "#03a9f4",
    s: Wa(12, 7.2, 4.2) + cn("M4.6 20.6A7.4 6.6 0 0 1 19.4 20.6V20.8H4.6Z", 1.4),
    c: ""
  },
  {
    id: "camera",
    name: "Camera",
    use: "cameras, doorbells",
    colour: "#607d8b",
    s: oa(2.6, 5.4, 13.4, 8.6, 3.4) + cn("M17.8 8.2L21.4 6.4V13L17.8 11.2Z", 1.4) + oa(7.2, 14.6, 2.4, 4.2, 1.2) + oa(3.4, 18.6, 10, 2.6, 1.3),
    c: dn(Wa(6.8, 9.7, 1.4))
  },
  {
    id: "speaker",
    name: "Speaker",
    use: "media players, music",
    colour: "#2196f3",
    s: oa(5, 2.4, 14, 19.2, 4.2),
    c: Wa(12, 14.6, 3.6) + dn(Wa(12, 7.4, 1.5))
  },
  {
    id: "tv",
    name: "TV",
    use: "TVs, displays",
    colour: "#2196f3",
    s: oa(2.4, 3.6, 19.2, 13.4, 3.4) + oa(7.6, 18.8, 8.8, 2.6, 1.3),
    c: Da(zn(18.2, 7.2, 2.4, 270, 360))
  },
  {
    id: "vacuum",
    name: "Vacuum",
    use: "robot vacuums",
    colour: "#4caf50",
    s: Wa(12, 12, 9.6),
    c: Da("M5.6 8.6H18.4") + Wa(12, 14.4, 2.4)
  },
  {
    id: "energy",
    name: "Energy",
    use: "power, energy",
    colour: "#ffc107",
    s: cn("M13.8 2.8L5.6 13.4H11.2L10.2 21.2L18.4 10.6H12.8Z", 1.6),
    c: ""
  },
  {
    id: "sun",
    name: "Sun",
    use: "brightness, solar, weather",
    colour: "#ffc107",
    s: Wa(12, 12, 4.4) + M0(8, 7.4, 9.6),
    c: ""
  },
  {
    id: "alarm",
    name: "Alarm",
    use: "security, alarm panels",
    colour: "#607d8b",
    s: cn("M12 2.8L19.4 5.6V11C19.4 15.8 16.2 19.6 12 21.2C7.8 19.6 4.6 15.8 4.6 11V5.6Z", 1.4),
    c: Da("M8.6 11.8L11 14.2L15.4 9.6")
  },
  {
    id: "home",
    name: "Home",
    use: "home, areas",
    colour: "#03a9f4",
    s: cn("M3.6 10.6L12 3.4L20.4 10.6V18.8A2.6 2.6 0 0 1 17.8 21.4H6.2A2.6 2.6 0 0 1 3.6 18.8Z", 1.4),
    c: dn(oa(9.8, 14.2, 4.4, 10, 2.2))
  }
];
let C0 = 0;
function A0(r, n = 24, i = `hc${++C0}`) {
  const l = r.c ? `<defs><mask id="${i}" maskUnits="userSpaceOnUse" x="-2" y="-2" width="28" height="28"><rect x="-2" y="-2" width="28" height="28" fill="#fff"/><g fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${r.c.replace(/currentColor/g, "#fff")}</g></mask></defs>` : "";
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="${n}" height="${n}" aria-hidden="true">${l}<g fill="currentColor"${r.c ? ` mask="url(#${i})"` : ""}>${r.s}</g>${r.t ? `<g fill="currentColor">${r.t}</g>` : ""}</svg>`;
}
const no = {
  skyClearDay: "#03a9f4",
  skyClearNight: "#1d2b4f",
  skyCloudyDay: "#d8d6d6",
  skyCloudyNight: "#363a45",
  skyRainDay: "#969696",
  skyRainNight: "#2d3139",
  skySnowDay: "#d4d8df",
  skySnowNight: "#384055",
  skyFogDay: "#dddcda",
  skyFogNight: "#3d4047",
  sun: "#ffe100",
  sunEdge: "#ffaa00",
  moon: "#f2c95e",
  star: "#ffffff",
  cloudDay: "#f1f1f1",
  cloudNight: "#d8d6d6",
  rain: "#03a9f4",
  snow: "#ffffff",
  dusk: "#d9876b"
}, Bi = (r) => r < 0 ? 0 : r > 1 ? 1 : r, Gc = (r) => {
  const n = String(r || "#000000").trim().replace("#", ""), i = n.length === 3 ? n.split("").map((l) => l + l).join("") : n;
  return [0, 2, 4].map((l) => parseInt(i.slice(l, l + 2), 16) || 0);
}, L0 = (r) => "#" + r.map((n) => Math.round(Math.max(0, Math.min(255, n))).toString(16).padStart(2, "0")).join(""), Yp = {}, oo = (r, n, i) => {
  const l = r + n + i;
  return Yp[l] || (Yp[l] = L0(Gc(r).map((u, b) => u + (Gc(n)[b] - u) * i)));
}, Zp = {}, vc = (r) => Zp[r] || (Zp[r] = Gc(r));
function iu(r, n) {
  const i = String(r || "");
  return (i === "sunny" || i === "clear-night" ? "clear" : i === "partlycloudy" ? "partly" : i === "fog" ? "fog" : i === "lightning" || i === "lightning-rainy" ? "storm" : i === "snowy" || i === "snowy-rainy" ? "snow" : i === "rainy" || i === "pouring" || i === "hail" ? "rain" : "cloudy") + "/" + (i === "clear-night" || n ? "night" : "day");
}
function T0(r) {
  const n = { clear: [r.skyClearDay, r.skyClearNight], cloudy: [r.skyCloudyDay, r.skyCloudyNight], rain: [r.skyRainDay, r.skyRainNight], snow: [r.skySnowDay, r.skySnowNight], fog: [r.skyFogDay, r.skyFogNight] };
  return n.partly = [oo(n.clear[0], n.cloudy[0], 0.12), oo(n.clear[1], n.cloudy[1], 0.12)], n.storm = [oo(n.rain[0], "#000000", 0.22), oo(n.rain[1], "#000000", 0.22)], n;
}
const $c = [[61, 29, 4.4], [73, 16, 2.9], [79, 57, 3.3], [21, 77, 2.5], [13, 20, 2.3]], Uc = [[29.35, 60.65], [43.04, 60.65], [56.74, 60.65]], Yc = [[30, 64], [44, 61], [58, 64], [37, 74], [51, 74]];
function D0(r, n = no) {
  const i = { ...no, ...n }, l = T0(i), u = String(r).split("/"), b = l[u[0]] ? u[0] : "clear", m = u[1] === "night", w = l[b][m ? 1 : 0], T = {
    night: m,
    clearness: b === "clear" ? 1 : b === "partly" ? 0.7 : 0.25,
    sky: w,
    skyStops: [w],
    skyT: 0,
    sun: { x: 45, y: m ? 134 : 45, r: 33.26, o: 0 },
    moon: { x: 45, y: m ? 45 : 134, d: 64, o: 0 },
    cloud: { x: 134, y: 52.83, w: 58.7, o: 0, f: m ? 1 : 0 },
    stars: $c.map(() => ({ o: 0 })),
    rain: Uc.map(() => ({ o: 0, dy: -16 })),
    snow: Yc.map(() => ({ o: 0, dy: -16 })),
    bolt: { o: 0, dy: -10 }
  }, E = (S) => $c.map(() => ({ o: S }));
  return b === "clear" ? m ? (T.moon.o = 1, T.stars = E(1)) : T.sun.o = 1 : b === "partly" ? (T.cloud = { x: 52.83, y: 52.83, w: 58.7, o: 1, f: m ? 1 : 0 }, m ? (T.moon = { x: 34, y: 33, d: 48, o: 1 }, T.stars = E(0.7)) : T.sun = { x: 35.22, y: 33.26, r: 23.48, o: 1 }) : b === "cloudy" || b === "fog" ? (T.cloud = { x: 45, y: 42.99, w: 66.52, o: 1, f: m ? 1 : 0 }, m ? T.moon = { x: 40, y: 36, d: 40, o: 0 } : T.sun = { x: 40, y: 36, r: 20, o: 0 }) : (T.cloud = { x: 45, y: 33.26, w: 58.7, o: 1, f: 1 }, m ? T.moon = { x: 38, y: 28, d: 36, o: 0 } : T.sun = { x: 38, y: 28, r: 18, o: 0 }, b === "snow" ? T.snow = Yc.map(() => ({ o: 1, dy: 0 })) : T.rain = Uc.map((S, D) => ({ o: b === "storm" && D === 1 ? 0 : 1, dy: 0 })), b === "storm" && (T.bolt = { o: 1, dy: 0 })), T;
}
const E0 = [
  0,
  32,
  8,
  40,
  2,
  34,
  10,
  42,
  48,
  16,
  56,
  24,
  50,
  18,
  58,
  26,
  12,
  44,
  4,
  36,
  14,
  46,
  6,
  38,
  60,
  28,
  52,
  20,
  62,
  30,
  54,
  22,
  3,
  35,
  11,
  43,
  1,
  33,
  9,
  41,
  51,
  19,
  59,
  27,
  49,
  17,
  57,
  25,
  15,
  47,
  7,
  39,
  13,
  45,
  5,
  37,
  63,
  31,
  55,
  23,
  61,
  29,
  53,
  21
], pn = (r, n) => (E0[(n & 7) * 8 + (r & 7)] + 0.5) / 64, B0 = 0, su = 1, lu = 2, cu = 3, du = 4, Ro = 5, $s = 6, Zn = 7, pu = 8, Kp = (r, n) => n <= 0.6665 && ((r - 0.5) * (r - 0.5) + (n - 0.2877) * (n - 0.2877) <= 0.0824 || (r - 0.25) * (r - 0.25) + (n - 0.416) * (n - 0.416) <= 0.0625 || (r - 0.791) * (r - 0.791) + (n - 0.458) * (n - 0.458) <= 0.0437 || r >= 0.25 && r <= 0.791 && n >= 0.416), P0 = ["...##", "..##.", ".##..", "#####", "..##.", ".##..", ".#..."], R0 = [[7, 0], [0, 13], [5, 13], [2, 24], [11, 9], [6, 9], [9, 0]].map((r) => [r[0] * 13 / 11, r[1] * 28 / 24]), H0 = (r, n, i) => {
  let l = !1;
  for (let u = 0, b = r.length - 1; u < r.length; b = u++) {
    const m = r[u], w = r[b];
    m[1] > i != w[1] > i && n < (w[0] - m[0]) * (i - m[1]) / (w[1] - m[1]) + m[0] && (l = !l);
  }
  return l;
};
function O0(r, { size: n = 90, px: i = 2, oneBit: l = !1, colors: u = no, ink: b = "#26221e", paper: m = "#fbf9f6", clock: w = 0, idle: T = !1 } = {}) {
  const E = { ...no, ...u }, S = Math.sin, D = Math.PI * 2, N = Math.max(6, Math.round(n / i)), M = N / 90, Y = T ? Math.floor(w / 100) * 100 : 0, X = T ? S(D * Y / 3600) : 0, j = T ? 1.8 * S(D * Y / 6400) : 0, R = T ? 0.9 * S(D * Y / 4100) : 0, et = T ? 0.8 * S(D * Y / 5200) : 0, rt = Y / 3400 % 1, ut = T && r.bolt.o > 0.5 && (rt < 0.04 || rt > 0.08 && rt < 0.11), Q = new Array(N * N), q = new Uint8Array(N * N), z = (K, it, ct, vt, O) => {
    ct == null || K < 0 || it < 0 || K >= N || it >= N || (vt >= 1 || vt > pn(K + 5, it + 3)) && (Q[it * N + K] = ct, q[it * N + K] = O);
  }, nt = (K, it, ct, vt) => {
    for (let O = Math.max(0, Math.floor(it - ct) - 1); O <= Math.min(N - 1, it + ct + 1); O++) for (let st = Math.max(0, Math.floor(K - ct) - 1); st <= Math.min(N - 1, K + ct + 1); st++) vt(st, O, st + 0.5 - K, O + 0.5 - it);
  }, gt = r.skyStops || [r.sky], Dt = r.skyT || 0;
  for (let K = 0; K < N; K++) {
    const it = r.night ? Bi(1 - (K + 0.5) / (N * 0.7)) * 0.85 : Bi(((K + 0.5) / N - 0.35) / 0.65) * 0.85;
    for (let ct = 0; ct < N; ct++) {
      let vt = gt[0];
      if (gt.length > 1) {
        const O = Dt * (gt.length - 1), st = Math.min(gt.length - 2, Math.floor(O));
        vt = O - st > pn(ct, K) ? gt[st + 1] : gt[st];
      }
      it > pn(ct + 2, K + 5) && (vt = r.night ? oo(vt, "#000000", 0.28) : oo(vt, "#ffffff", 0.2)), Q[K * N + ct] = ut ? oo(vt, "#ffffff", 0.25) : vt;
    }
  }
  if (r.sun.o > 0.01) {
    const K = r.sun.x * M, it = r.sun.y * M, ct = Math.max(1, r.sun.r * M);
    if (T) {
      const vt = ct * (1.45 + 0.06 * X), O = oo(E.sun, "#ffffff", 0.55);
      if (nt(K, it, vt, (st, pt, xt, St) => {
        const Kt = Math.sqrt(xt * xt + St * St);
        Kt > ct && Kt < vt && z(st, pt, O, 0.26 * (1 - (Kt - ct) / (vt - ct)) * r.sun.o, B0);
      }), r.sun.o > 0.5) {
        const st = Math.floor(Y / 500) % 2, pt = Math.max(1, ct * 0.22);
        for (let xt = 0; xt < 8; xt++) if (xt % 2 === st) for (let St = ct + 1.5; St < ct + 1.5 + pt; St += 0.7) z(Math.floor(K + Math.cos(xt * Math.PI / 4) * St), Math.floor(it + Math.sin(xt * Math.PI / 4) * St), E.sun, r.sun.o, pu);
      }
    }
    nt(K, it, ct, (vt, O, st, pt) => {
      if (st * st + pt * pt > ct * ct) return;
      const xt = ((st * 0.643 + pt * 0.766) / ct + 1) / 2;
      z(vt, O, Bi((xt - 0.62) / 0.38) > pn(vt, O) ? E.sunEdge : E.sun, r.sun.o, su);
    });
  }
  if ($c.forEach((K, it) => {
    const ct = r.stars[it].o;
    if (ct < 0.01) return;
    const vt = Math.floor(K[0] * M), O = Math.floor(K[1] * M), st = T ? (Math.floor(Y / 300) + it * 3) % 6 : 0;
    if (st === 5) return;
    const pt = Math.round(K[2] * M * (st === 4 ? 0.3 : st < 2 ? 1 : 0.6));
    z(vt, O, E.star, ct, Zn);
    for (let xt = 1; xt <= pt; xt++) {
      const St = xt === pt && pt > 1 ? oo(E.star, r.sky, 0.5) : E.star;
      z(vt - xt, O, St, ct, Zn), z(vt + xt, O, St, ct, Zn), z(vt, O - xt, St, ct, Zn), z(vt, O + xt, St, ct, Zn);
    }
  }), r.moon.o > 0.01) {
    const K = Math.max(1.5, r.moon.d * M * 0.37), it = r.moon.x * M, ct = r.moon.y * M + (T && et > 0.4 ? -1 : 0), vt = it + 0.547 * K, O = ct - 0.503 * K, st = 0.82 * K, pt = oo(E.moon, "#ffffff", 0.6);
    nt(it, ct, K, (xt, St, Kt, ee) => {
      if (Kt * Kt + ee * ee > K * K) return;
      const Me = xt + 0.5 - vt, ht = St + 0.5 - O;
      Me * Me + ht * ht <= st * st || z(xt, St, Bi((ee + K) / (2 * K) * 1.1 - 0.1) > pn(xt, St) ? E.moon : pt, r.moon.o, lu);
    });
  }
  const dt = Math.max(2, Math.round(15.65 * M)), U = Math.max(1, Math.round(5.87 * M * 0.5));
  Uc.forEach((K, it) => {
    const ct = r.rain[it];
    let vt = ct.dy, O = ct.o;
    if (O < 0.01) return;
    if (T) {
      const xt = (Y / 950 + it / 3) % 1;
      vt += -5 + xt * 14, O *= xt < 0.18 ? xt / 0.18 : xt > 0.72 ? (1 - xt) / 0.28 : 1;
    }
    const st = (K[0] + 3 + j) * M, pt = (K[1] + vt) * M;
    for (let xt = 0; xt < dt; xt++) for (let St = 0; St < U; St++) z(Math.floor(st - 0.208 * xt) + St, Math.floor(pt) + xt, E.rain, O, du);
  });
  const Ft = Math.max(0, Math.round(7.34 * M / 2.6));
  if (Yc.forEach((K, it) => {
    const ct = r.snow[it];
    let vt = ct.dy, O = 0, st = ct.o;
    if (st < 0.01) return;
    if (T) {
      const St = (Y / 3200 + it / 5) % 1;
      vt += -6 + St * 14, O = 1.5 * S(D * (St * 1.5 + it / 5)), st *= St < 0.2 ? St / 0.2 : St > 0.75 ? (1 - St) / 0.25 : 1;
    }
    const pt = Math.floor((K[0] + 3.67 + O + j) * M), xt = Math.floor((K[1] + 3.67 + vt) * M);
    z(pt, xt, E.snow, st, Ro);
    for (let St = 1; St <= Ft; St++)
      z(pt - St, xt, E.snow, st, Ro), z(pt + St, xt, E.snow, st, Ro), z(pt, xt - St, E.snow, st, Ro), z(pt, xt + St, E.snow, st, Ro), Ft > 1 && St < Ft && (z(pt - St, xt - St, E.snow, st, Ro), z(pt + St, xt - St, E.snow, st, Ro), z(pt - St, xt + St, E.snow, st, Ro), z(pt + St, xt + St, E.snow, st, Ro));
  }), r.bolt.o > 0.01)
    if (N >= 30) {
      const K = 39 + j, it = 50 + r.bolt.dy;
      for (let ct = Math.floor(it * M); ct <= (it + 28) * M; ct++) for (let vt = Math.floor(K * M); vt <= (K + 13) * M; vt++)
        H0(R0, (vt + 0.5) / M - K, (ct + 0.5) / M - it) && z(vt, ct, E.sun, r.bolt.o, $s);
    } else {
      const K = N / 18, it = 7, ct = 10 + Math.round(r.bolt.dy * 0.2);
      P0.forEach((vt, O) => vt.split("").forEach((st, pt) => {
        if (st !== "#") return;
        const xt = Math.floor((it + pt) * K), St = Math.floor((ct + O) * K);
        for (let Kt = St; Kt < Math.max(St + 1, Math.floor((ct + O + 1) * K)); Kt++) for (let ee = xt; ee < Math.max(xt + 1, Math.floor((it + pt + 1) * K)); ee++) z(ee, Kt, E.sun, r.bolt.o, $s);
      }));
    }
  if (r.cloud.o > 0.01) {
    const K = Math.max(3, r.cloud.w * M), it = K * 0.6665, ct = (r.cloud.x + j) * M - K / 2, vt = (r.cloud.y + R) * M - it / 2, O = oo(E.cloudDay, E.cloudNight, Math.round(r.cloud.f * 4) / 4), st = oo(O, "#000000", 0.16);
    for (let pt = Math.max(0, Math.floor(vt) - 1); pt <= Math.min(N - 1, vt + it + 1); pt++) for (let xt = Math.max(0, Math.floor(ct) - 1); xt <= Math.min(N - 1, ct + K + 1); xt++) {
      const St = (xt + 0.5 - ct) / K, Kt = (pt + 0.5 - vt) / K;
      Kp(St, Kt) && z(xt, pt, !Kp(St, Kt + 1 / K) || Bi((Kt - 0.42) / 0.25) * 0.8 > pn(xt, pt) ? st : O, r.cloud.o, cu);
    }
  }
  return N0(Q, q, N, N, { oneBit: l, ink: b, paper: m, snowInk: !r.night });
}
function N0(r, n, i, l, { oneBit: u, ink: b, paper: m, snowInk: w }) {
  const T = new Uint8ClampedArray(i * l * 4), E = vc(b), S = vc(m);
  for (let D = 0; D < l; D++) for (let N = 0; N < i; N++) {
    const M = D * i + N, Y = n[M];
    if (r[M] == null) continue;
    let X = vc(r[M]);
    if (u) {
      let j;
      Y === du || Y === pu ? j = !0 : Y === Ro ? j = w : Y === Zn || Y === $s ? j = !1 : j = Math.round((0.2126 * X[0] + 0.7152 * X[1] + 0.0722 * X[2]) / 255 * 4) / 4 <= pn(N, D), (Y === su || Y === lu || Y === cu || Y === $s) && (N > 0 && n[M - 1] !== Y || N < i - 1 && n[M + 1] !== Y || D > 0 && n[M - i] !== Y || D < l - 1 && n[M + i] !== Y) && (j = !0), X = j ? E : S;
    }
    T[M * 4] = X[0], T[M * 4 + 1] = X[1], T[M * 4 + 2] = X[2], T[M * 4 + 3] = 255;
  }
  return { w: i, h: l, data: T };
}
const ir = (r) => r < 0 ? 0 : r > 1 ? 1 : r, Zc = (r) => {
  const n = String(r || "#000000").trim().replace("#", ""), i = n.length === 3 ? n.split("").map((l) => l + l).join("") : n;
  return [0, 2, 4].map((l) => parseInt(i.slice(l, l + 2), 16) || 0);
}, I0 = (r) => "#" + r.map((n) => Math.round(Math.max(0, Math.min(255, n))).toString(16).padStart(2, "0")).join(""), Xp = {}, ro = (r, n, i) => {
  const l = r + n + i;
  return Xp[l] || (Xp[l] = I0(Zc(r).map((u, b) => u + (Zc(n)[b] - u) * i)));
}, Jp = {}, Vs = (r) => Jp[r] || (Jp[r] = Zc(r));
function F0(r) {
  const n = { clear: [r.skyClearDay, r.skyClearNight], cloudy: [r.skyCloudyDay, r.skyCloudyNight], rain: [r.skyRainDay, r.skyRainNight], snow: [r.skySnowDay, r.skySnowNight], fog: [r.skyFogDay, r.skyFogNight] };
  return n.partly = [ro(n.clear[0], n.cloudy[0], 0.12), ro(n.clear[1], n.cloudy[1], 0.12)], n.storm = [ro(n.rain[0], "#000000", 0.22), ro(n.rain[1], "#000000", 0.22)], n;
}
const W0 = [
  0,
  32,
  8,
  40,
  2,
  34,
  10,
  42,
  48,
  16,
  56,
  24,
  50,
  18,
  58,
  26,
  12,
  44,
  4,
  36,
  14,
  46,
  6,
  38,
  60,
  28,
  52,
  20,
  62,
  30,
  54,
  22,
  3,
  35,
  11,
  43,
  1,
  33,
  9,
  41,
  51,
  19,
  59,
  27,
  49,
  17,
  57,
  25,
  15,
  47,
  7,
  39,
  13,
  45,
  5,
  37,
  63,
  31,
  55,
  23,
  61,
  29,
  53,
  21
], rr = (r, n) => (W0[(n & 7) * 8 + (r & 7)] + 0.5) / 64, hu = 1, uu = 2, fu = 3, mu = 4, Kn = 5, Us = 6, Kc = 7, gu = 8, Qp = (r, n) => n <= 0.6665 && ((r - 0.5) * (r - 0.5) + (n - 0.2877) * (n - 0.2877) <= 0.0824 || (r - 0.25) * (r - 0.25) + (n - 0.416) * (n - 0.416) <= 0.0625 || (r - 0.791) * (r - 0.791) + (n - 0.458) * (n - 0.458) <= 0.0437 || r >= 0.25 && r <= 0.791 && n >= 0.416), q0 = (r, n, i) => {
  let l = !1;
  for (let u = 0, b = r.length - 1; u < r.length; b = u++) {
    const m = r[u], w = r[b];
    m[1] > i != w[1] > i && n < (w[0] - m[0]) * (i - m[1]) / (w[1] - m[1]) + m[0] && (l = !l);
  }
  return l;
};
function V0(r, n, i, l, { oneBit: u, ink: b, paper: m, snowInk: w }) {
  const T = new Uint8ClampedArray(i * l * 4), E = Vs(b), S = Vs(m);
  for (let D = 0; D < l; D++) for (let N = 0; N < i; N++) {
    const M = D * i + N, Y = n[M];
    if (r[M] == null) continue;
    let X = Vs(r[M]);
    if (u) {
      let j;
      Y === mu || Y === gu ? j = !0 : Y === Kn ? j = w : Y === Kc || Y === Us ? j = !1 : j = Math.round((0.2126 * X[0] + 0.7152 * X[1] + 0.0722 * X[2]) / 255 * 4) / 4 <= rr(N, D), (Y === hu || Y === uu || Y === fu || Y === Us) && (N > 0 && n[M - 1] !== Y || N < i - 1 && n[M + 1] !== Y || D > 0 && n[M - i] !== Y || D < l - 1 && n[M + i] !== Y) && (j = !0), X = j ? E : S;
    }
    T[M * 4] = X[0], T[M * 4 + 1] = X[1], T[M * 4 + 2] = X[2], T[M * 4 + 3] = 255;
  }
  return { w: i, h: l, data: T };
}
const j0 = { clear: 0, partly: 0.35, cloudy: 0.85, fog: 0.9, rain: 1, storm: 1, snow: 0.9 }, z0 = (r) => iu(r, !1).split("/")[0], wc = (r) => () => {
  r |= 0, r = r + 1831565813 | 0;
  let n = Math.imul(r ^ r >>> 15, 1 | r);
  return n = n + Math.imul(n ^ n >>> 7, 61 | n) ^ n, ((n ^ n >>> 14) >>> 0) / 4294967296;
}, G0 = "M41.0875 21.224C40.4398 17.9648 38.6815 15.0313 36.1125 12.9237C33.5435 10.816 30.3229 9.66488 27 9.66651C21.4608 9.66651 16.65 12.8098 14.2542 17.3907C11.4355 17.6995 8.83007 19.0382 6.93769 21.1499C5.0453 23.2616 3.99919 25.9976 4 28.8332C4 31.8832 5.2116 34.8082 7.36827 36.9649C9.52494 39.1216 12.45 40.3332 15.5 40.3332H40.4167C41.6752 40.3332 42.9213 40.0853 44.084 39.6037C45.2468 39.1221 46.3032 38.4162 47.1931 37.5263C48.083 36.6364 48.7889 35.5799 49.2705 34.4172C49.7521 33.2545 50 32.0083 50 30.7498C50 25.6898 46.0708 21.5882 41.0875 21.224Z", $0 = "M21.0459 6.11182C19.2847 8.44583 18.2402 11.3513 18.2402 14.5005C18.2405 22.199 24.4811 28.4398 32.1797 28.4399C34.9446 28.4399 37.5211 27.634 39.6885 26.2456C38.1734 34.0818 31.2788 40.0005 23 40.0005C13.6113 40.0005 6.00026 32.3891 6 23.0005C6 14.2725 12.5775 7.08102 21.0459 6.11182Z", U0 = "M0 -1L0.2687 -0.2687L1 0L0.2687 0.2687L0 1L-0.2687 0.2687L-1 0L-0.2687 -0.2687Z", Y0 = "M7 0L0 13L5 13L2 24L11 9L6 9L9 0Z", Z0 = [[7, 0], [0, 13], [5, 13], [2, 24], [11, 9], [6, 9], [9, 0]], K0 = [".##", "##.", ".#.", "#.."];
function bu(r, { width: n, height: i, colors: l, wave: u = 0.38, soft: b = 6, glow: m = 0.6, columns: w = 6 }) {
  const T = { ...no, dawn: "#e5a77e", ...l }, E = F0(T), S = n, D = i, N = S / w, M = N / 2, Y = Math.PI * 2, X = r.length ? r : [{ cond: "cloudy", night: !1 }], j = [...Array(w * 2)].map((ut, Q) => {
    const q = X[Math.min(Q, X.length - 1)], z = z0(q.cond), nt = Q % 2 === 1;
    return { cond: q.cond, k: z, night: nt, sky: E[z][nt ? 1 : 0], cover: j0[z] };
  }), R = (ut) => D * (0.5 - u * Math.cos(Y * (ut / N - 0.25)));
  return { C: T, S: j, W: S, H: D, cw: N, sw: M, TAU: Y, yb: R, side: (ut, Q, q) => {
    const z = (ut ? R(Q) - q : q - R(Q)) / Math.max(3, b * 1.4) + 0.5;
    return z <= 0 ? 0 : z >= 1 ? 1 : z;
  }, glowAt: (ut) => {
    const Q = ((ut / N - 0.25) % 1 + 1) % 1, q = Math.max(0, Math.min(w - 1, Math.round(ut / N - 0.25))), z = Math.max(0, Math.min(w - 1, Math.round(ut / N - 0.75))), nt = 1 - (j[2 * q].cover + j[2 * z + 1].cover) / 2, gt = Math.sin(Math.PI * Math.min(1, Math.max(0, R(ut) / D)));
    return { c: Q < 0.5 ? T.dusk : T.dawn, a: m * (0.2 + 0.8 * nt) * gt * gt };
  }, soft: b, tw: N * 0.3, sy: D / 90 };
}
function vu(r, { clock: n = 0, ambient: i = !1, seed: l = 1 }) {
  const { S: u, sw: b, side: m, C: w, TAU: T, sy: E, H: S } = r, D = n, N = { stars: [], suns: [], moons: [], clouds: [], drops: [], flakes: [], fogs: [], bolts: [] };
  u.forEach((X, j) => {
    const R = wc(l * 977 + j * 131 + 7), et = (j + 0.5) * b, rt = X.night ? { clear: 9, partly: 5, cloudy: 2, fog: 0, rain: 0, storm: 0, snow: 1 }[X.k] : 0;
    for (let ut = 0; ut < rt; ut++) {
      const Q = et + (R() - 0.5) * b * 1.6, q = (6 + R() * 76) * E, z = R() < 0.35, nt = 1.8 + R() * 1.6, gt = m(!0, Q, q) * (z ? 0.95 : 0.7) * (i ? 0.6 + 0.4 * Math.sin(T * D / 2600 + ut * 1.7 + j) : 1);
      gt >= 0.03 && N.stars.push({ x: Q, y: q, big: z, size: nt, o: gt });
    }
    if (!X.night && (X.k === "clear" || X.k === "partly")) {
      const ut = et + (R() - 0.5) * b * 0.3, Q = Math.min(15, b * 0.29);
      N.suns.push({ x: ut, y: 32 * E, rad: Q, halo: Q * 2.8 * (i ? 1 + 0.07 * Math.sin(T * D / 3600 + j) : 1) });
    }
    if (X.night && (X.k === "clear" || X.k === "partly")) {
      const ut = Math.min(0.78, b * 0.55 / 34), Q = et - 23 * ut + (R() - 0.5) * b * 0.2;
      N.moons.push({ x: Q + 23 * ut, y: (4 + (i ? 0.8 * Math.sin(T * D / 5200 + j) : 0)) * E + 23 * ut, d: 46 * ut });
    }
  });
  const M = Math.max(56, Math.min(100, S * 0.45)), Y = Math.max(1, b / (M * 2.4));
  return u.forEach((X, j) => {
    const R = { clear: 0, partly: 1, cloudy: 3, fog: 0, rain: 3, storm: 3, snow: 2 }[X.k];
    if (!R) return;
    const et = X.k === "partly" ? 1 : Math.round(R * Y), rt = wc(l * 577 + j * 71 + 3), ut = (j + 0.5) * b, Q = X.k === "rain" || X.k === "storm" || X.night ? w.cloudNight : w.cloudDay, q = X.night ? 0.82 : X.k === "storm" ? 0.75 : 1;
    for (let z = 0; z < et; z++) {
      const nt = M / 46 * (X.k === "partly" ? 1 : 0.8 + rt() * 0.4), gt = ut + (X.k === "partly" ? b * 0.12 : ((z + 0.5) / et - 0.5) * b * 0.95 + (rt() - 0.5) * b * 0.5 / et), Dt = (X.k === "partly" ? 40 : 6 + rt() * 26) * E, dt = i ? 2.5 * Math.sin(T * D / 9e3 + j * 1.3 + z * 2.1) : 0, U = i ? 0.9 * Math.sin(T * D / 6100 + j + z) : 0;
      N.clouds.push({ x: gt - 23 * nt + dt, y: Dt - 15.33 * nt + U, w: 46 * nt, h: 30.66 * nt, fill: Q, o: q * (et > 1 && z === 0 ? 0.85 : 1) });
    }
  }), u.forEach((X, j) => {
    const R = wc(l * 313 + j * 29 + 11), et = (j + 0.5) * b, rt = X.cond === "pouring" ? 16 : X.cond === "rainy" || X.cond === "hail" ? 9 : X.cond === "lightning-rainy" ? 12 : X.cond === "snowy-rainy" ? 5 : 0;
    for (let Q = 0; Q < rt; Q++) {
      let q = et + (R() - 0.5) * b * 1.05, z = 44 + R() * 36, nt = 1;
      if (i) {
        const Dt = ((z - 44 + D * 0.04) % 36 + 36) % 36;
        q -= 0.21 * (Dt - (z - 44)), z = 44 + Dt, nt = Math.min(1, Dt / 6, (36 - Dt) / 6);
      }
      z *= E;
      const gt = m(X.night, q, z) * nt;
      gt >= 0.05 && N.drops.push({ x: q, y: z, o: gt });
    }
    const ut = X.cond === "snowy" ? 11 : X.cond === "snowy-rainy" ? 6 : 0;
    for (let Q = 0; Q < ut; Q++) {
      let q = et + (R() - 0.5) * b * 1.05, z = 40 + R() * 44, nt = 1;
      if (i) {
        const Dt = ((z - 40 + D * 9e-3) % 44 + 44) % 44;
        z = 40 + Dt, q += 1.6 * Math.sin(T * D / 2800 + Q * 1.9 + j), nt = Math.min(1, Dt / 6, (44 - Dt) / 6);
      }
      z *= E;
      const gt = m(X.night, q, z) * nt;
      gt >= 0.05 && N.flakes.push({ x: q, y: z, o: gt });
    }
    if (X.k === "fog") {
      const Q = X.night ? "#c8ccd6" : "#ffffff", q = X.night ? 0.28 : 0.62, z = i ? 4 * Math.sin(T * D / 8e3 + j) : 0;
      for (let nt = 0; nt < 4; nt++) N.fogs.push({ x: et - b * 0.75 + nt % 2 * b * 0.18 + (nt % 2 ? z : -z), y: (30 + nt * 13) * E, w: b * 1.3, c: Q, a: q });
    }
    if (X.k === "storm") {
      const Q = (D / 3400 + j * 0.37) % 1;
      N.bolts.push({ x: et + (R() - 0.5) * b * 0.3 - 5, y: 36 * E, o: i && !(Q < 0.05 || Q > 0.09 && Q < 0.12) ? 0.8 : 1 });
    }
  }), N;
}
function X0(r, n, i, l, u, b, m, w) {
  const { S: T, C: E, cw: S, yb: D, glowAt: N, soft: M, tw: Y, sy: X } = r, j = new Array(i * l), R = new Uint8Array(i * l), et = new Uint8Array(i * l), rt = (K, it, ct, vt, O) => {
    ct == null || K < 0 || it < 0 || K >= i || it >= l || (vt >= 1 || vt > rr(K + 5, it + 3)) && (j[it * i + K] = ct, R[it * i + K] = O);
  }, ut = (K, it, ct, vt) => {
    for (let O = Math.max(0, Math.floor(it - ct) - 1); O <= Math.min(l - 1, it + ct + 1); O++) for (let st = Math.max(0, Math.floor(K - ct) - 1); st <= Math.min(i - 1, K + ct + 1); st++) vt(st, O, st + 0.5 - K, O + 0.5 - it);
  }, Q = (K, it, ct) => {
    for (let O = 0; O < K.length - 1; O++) {
      const st = (O + it) * S;
      if (ct < st - Y / 2) return [K[O], K[O], 0];
      if (ct <= st + Y / 2) return [K[O], K[O + 1], (ct - st + Y / 2) / Y];
    }
    const vt = K[K.length - 1];
    return [vt, vt, 0];
  }, q = T.filter((K) => !K.night).map((K) => K.sky), z = T.filter((K) => K.night).map((K) => K.sky), nt = M / b, gt = 16 * X / b;
  for (let K = 0; K < i; K++) {
    const it = (K + 0.5) * u, ct = D(it) / b, vt = Q(q, 0.75, it), O = Q(z, 1.25, it), st = N(it);
    for (let pt = 0; pt < l; pt++) {
      const xt = rr(K, pt), St = pt + 0.5 - ct, Kt = (nt > 0.01 ? ir(0.5 + St / nt) : St > 0 ? 1 : 0) > xt;
      let ee = Kt ? vt[2] > xt ? vt[1] : vt[0] : O[2] > xt ? O[1] : O[0];
      (Kt ? ir(((pt + 0.5) / l - 0.45) / 0.55) * 0.7 : ir(1 - (pt + 0.5) / (l * 0.55)) * 0.7) > rr(K + 2, pt + 5) && (ee = Kt ? ro(ee, "#ffffff", 0.18) : ro(ee, "#000000", 0.25)), Kt && St >= 0 && St < gt && st.a * 1.3 * (1 - St / gt) > rr(K + 6, pt + 1) && (ee = st.c), j[pt * i + K] = ee, et[pt * i + K] = Kt ? 0 : 1;
    }
  }
  const Dt = ro(E.sun, "#ffffff", 0.55), dt = ro(E.moon, "#ffffff", 0.6);
  n.stars.forEach((K) => {
    const it = Math.floor(K.x / u), ct = Math.floor(K.y / b);
    if (it < 0 || ct < 0 || it >= i || ct >= l || !et[ct * i + it] || K.o < 0.15) return;
    const vt = K.o > 0.45 ? E.star : ro(E.star, j[ct * i + it], 0.5), O = K.big && K.o > 0.6 ? Math.floor(K.size / u) : 0;
    rt(it, ct, vt, 1, Kc);
    for (let st = 1; st <= O; st++) [[it - st, ct], [it + st, ct], [it, ct - st], [it, ct + st]].forEach((pt) => {
      pt[0] >= 0 && pt[1] >= 0 && pt[0] < i && pt[1] < l && et[pt[1] * i + pt[0]] && rt(pt[0], pt[1], vt, 1, Kc);
    });
  }), n.suns.forEach((K) => {
    const it = Math.max(1.5, K.rad / u), ct = K.x / u, vt = K.y / b, O = K.halo / u * 0.85;
    if (ut(ct, vt, O, (st, pt, xt, St) => {
      const Kt = Math.sqrt(xt * xt + St * St);
      Kt > it && Kt < O && !et[pt * i + st] && rt(st, pt, Dt, 0.3 * (1 - (Kt - it) / (O - it)), 0);
    }), w) {
      const st = Math.floor(m / 500) % 2, pt = Math.max(1, it * 0.3);
      for (let xt = 0; xt < 8; xt++) if (xt % 2 === st) for (let St = it + 1.2; St < it + 1.2 + pt; St += 0.7) rt(Math.floor(ct + Math.cos(xt * Math.PI / 4) * St), Math.floor(vt + Math.sin(xt * Math.PI / 4) * St), E.sun, 1, gu);
    }
    ut(ct, vt, it, (st, pt, xt, St) => {
      xt * xt + St * St <= it * it && rt(st, pt, ir(((St / it + 1) / 2 - 0.6) / 0.4) > rr(st, pt) ? E.sunEdge : E.sun, 1, hu);
    });
  }), n.moons.forEach((K) => {
    const it = Math.max(1.5, K.d * 0.37 / u), ct = K.x / u, vt = K.y / b, O = ct + 0.547 * it, st = vt - 0.503 * it, pt = 0.82 * it;
    ut(ct, vt, it, (xt, St, Kt, ee) => {
      if (Kt * Kt + ee * ee > it * it) return;
      const Me = xt + 0.5 - O, ht = St + 0.5 - st;
      Me * Me + ht * ht > pt * pt && rt(xt, St, ir((ee + it) / (2 * it) * 1.1 - 0.1) > rr(xt, St) ? E.moon : dt, 1, uu);
    });
  }), n.clouds.forEach((K) => {
    const it = Math.max(3, K.w / u), ct = it * 0.6665, vt = K.x / u, O = K.y / b, st = ro(K.fill, "#000000", 0.16);
    for (let pt = Math.max(0, Math.floor(O) - 1); pt <= Math.min(l - 1, O + ct + 1); pt++) for (let xt = Math.max(0, Math.floor(vt) - 1); xt <= Math.min(i - 1, vt + it + 1); xt++) {
      const St = (xt + 0.5 - vt) / it, Kt = (pt + 0.5 - O) / it;
      Qp(St, Kt) && rt(xt, pt, !Qp(St, Kt + 1 / it) || ir((Kt - 0.42) / 0.25) * 0.8 > rr(xt, pt) ? st : K.fill, K.o, fu);
    }
  }), n.fogs.forEach((K) => {
    const it = Math.floor(K.y / b), ct = Math.max(it, Math.floor((K.y + 6 * X) / b) - 1), vt = Math.floor(K.x / u), O = Math.floor((K.x + K.w) / u);
    for (let st = it; st <= ct; st++) for (let pt = vt; pt <= O; pt++) {
      const xt = (pt - vt) / Math.max(1, O - vt);
      rt(pt, st, K.c, K.a * (xt < 0.25 ? xt / 0.25 : xt > 0.75 ? (1 - xt) / 0.25 : 1), 0);
    }
  });
  const U = Math.max(2, Math.round(9 / b));
  n.drops.forEach((K) => {
    const it = K.x / u, ct = Math.floor(K.y / b);
    for (let vt = 0; vt < U; vt++) rt(Math.floor(it - 0.208 * vt * b / u), ct + vt, E.rain, K.o, mu);
  });
  const Ft = Math.max(0, Math.round(4.4 / u / 2.6));
  return n.flakes.forEach((K) => {
    const it = Math.floor(K.x / u), ct = Math.floor(K.y / b);
    rt(it, ct, E.snow, K.o, Kn);
    for (let vt = 1; vt <= Ft; vt++)
      rt(it - vt, ct, E.snow, K.o, Kn), rt(it + vt, ct, E.snow, K.o, Kn), rt(it, ct - vt, E.snow, K.o, Kn), rt(it, ct + vt, E.snow, K.o, Kn);
  }), n.bolts.forEach((K) => {
    if (u <= 3.5)
      for (let it = Math.floor(K.y / b); it <= (K.y + 24) / b; it++) for (let ct = Math.floor(K.x / u); ct <= (K.x + 11) / u; ct++)
        q0(Z0, (ct + 0.5) * u - K.x, (it + 0.5) * b - K.y) && rt(ct, it, E.sun, 1, Us);
    else {
      const it = Math.round(K.x / u), ct = Math.round(K.y / b);
      K0.forEach((vt, O) => vt.split("").forEach((st, pt) => {
        st === "#" && rt(it + pt, ct + O, E.sun, 1, Us);
      }));
    }
  }), { col: j, ids: R };
}
function J0(r, n) {
  const i = n.px, l = Math.max(6, Math.round(n.width / i)), u = Math.max(6, Math.round(n.height / i)), b = n.width / l, m = n.height / u, w = n.ambient ? Math.floor((n.clock || 0) / 100) * 100 : 0, T = (M) => {
    const Y = bu(M, n);
    return X0(Y, vu(Y, { clock: w, ambient: n.ambient, seed: n.seed }), l, u, b, m, w, n.ambient);
  }, E = T(r), S = n.reveal == null ? 1 : ir(n.reveal);
  let D = E.col, N = E.ids;
  if (S < 1) {
    const M = n.prev ? T(n.prev) : null, Y = S * (l + 12);
    D = new Array(l * u), N = new Uint8Array(l * u);
    for (let X = 0; X < l * u; X++) {
      const j = X % l, R = X / l | 0;
      (n.reduce ? S : ir((Y - j) / 12)) > rr(j, R) ? (D[X] = E.col[X], N[X] = E.ids[X]) : M ? (D[X] = M.col[X], N[X] = M.ids[X]) : (D[X] = null, N[X] = 255);
    }
  }
  return V0(D, N, l, u, { oneBit: n.oneBit, ink: n.ink || "#26221e", paper: n.paper || "#fbf9f6", snowInk: !1 });
}
function Q0(r, n, i) {
  const l = i.width, u = i.height, b = i.reveal == null ? 1 : ir(i.reveal), m = (N, M) => {
    const Y = bu(M, i);
    t1(N, Y, vu(Y, i));
  };
  if (r.clearRect(0, 0, l, u), b >= 1) {
    m(r, n);
    return;
  }
  if (i.prev && m(r, i.prev), i.reduce) {
    r.save(), r.globalAlpha = b, m(r, n), r.restore();
    return;
  }
  const w = r.canvas, T = w.__wxOff || (w.__wxOff = document.createElement("canvas"));
  (T.width !== w.width || T.height !== w.height) && (T.width = w.width, T.height = w.height);
  const E = T.getContext("2d");
  E.setTransform(r.getTransform()), E.clearRect(0, 0, l, u), m(E, n);
  const S = b * (l + 64) - 64, D = E.createLinearGradient(S, 0, S + 64, 0);
  D.addColorStop(0, "rgba(0,0,0,1)"), D.addColorStop(1, "rgba(0,0,0,0)"), E.globalCompositeOperation = "destination-in", E.fillStyle = D, E.fillRect(0, 0, l, u), E.globalCompositeOperation = "source-over", r.save(), r.setTransform(1, 0, 0, 1, 0, 0), r.drawImage(T, 0, 0), r.restore();
}
function t1(r, n, i) {
  const { W: l, H: u, S: b, C: m, cw: w, yb: T, glowAt: E, soft: S, tw: D, sy: N } = n, M = r.getTransform().a || 1, Y = (U) => {
    r.shadowColor = U ? "rgba(28,18,8,.22)" : "transparent", r.shadowBlur = U ? 4 * M : 0, r.shadowOffsetY = U ? 1.5 * M : 0;
  }, X = (U, Ft) => {
    const K = Vs(U);
    return "rgba(" + K[0] + "," + K[1] + "," + K[2] + "," + Math.max(0, Math.min(1, Ft)).toFixed(3) + ")";
  }, j = (U, Ft) => {
    const K = r.createLinearGradient(0, 0, l, 0);
    K.addColorStop(0, U[0]);
    for (let it = 0; it < U.length - 1; it++) {
      const ct = (it + Ft) * w, vt = (ct - D / 2) / l, O = (ct + D / 2) / l;
      vt > 0 && vt < 1 && K.addColorStop(vt, U[it]), O > 0 && O < 1 && K.addColorStop(O, U[it + 1]);
    }
    return K.addColorStop(1, U[U.length - 1]), K;
  }, R = Math.max(24, Math.ceil(l / 4)), et = (U, Ft) => {
    r.beginPath();
    for (let K = 0; K <= R; K++) {
      const it = l * K / R, ct = U == null ? 0 : T(it) + U;
      K ? r.lineTo(it, ct) : r.moveTo(it, ct);
    }
    for (let K = R; K >= 0; K--) {
      const it = l * K / R;
      r.lineTo(it, T(it) + Ft);
    }
    r.closePath(), r.fill();
  };
  r.save(), r.fillStyle = j(b.filter((U) => !U.night).map((U) => U.sky), 0.75), r.fillRect(0, 0, l, u);
  const rt = r.createLinearGradient(0, 0, l, 0);
  for (let U = 0; U <= 64; U++) {
    const Ft = E(l * U / 64);
    rt.addColorStop(U / 64, X(Ft.c, Math.min(1, Ft.a)));
  }
  r.fillStyle = rt;
  for (let U = 0; U < 8; U++)
    r.globalAlpha = 1 - U / 8, et(U * 2 * N, (U + 1) * 2 * N);
  r.fillStyle = j(b.filter((U) => U.night).map((U) => U.sky), 1.25);
  const ut = Math.max(0.5, S), Q = 6;
  r.globalAlpha = 1, et(null, -ut);
  for (let U = 0; U < Q; U++)
    r.globalAlpha = 1 - (U + 0.5) / Q, et(-ut + 2 * ut * U / Q, -ut + 2 * ut * (U + 1) / Q);
  r.globalAlpha = 1;
  const q = new Path2D(U0), z = new Path2D($0), nt = new Path2D(G0), gt = new Path2D(Y0);
  r.fillStyle = m.star, i.stars.forEach((U) => {
    r.globalAlpha = U.o, U.big ? (r.save(), r.translate(U.x, U.y), r.scale(U.size, U.size), r.fill(q), r.restore()) : (r.beginPath(), r.arc(U.x, U.y, 0.8, 0, Math.PI * 2), r.fill());
  }), r.globalAlpha = 1;
  const Dt = ro(m.sun, "#ffffff", 0.55);
  i.suns.forEach((U) => {
    const Ft = r.createRadialGradient(U.x, U.y, 0, U.x, U.y, U.halo);
    Ft.addColorStop(0, X(Dt, 0.42)), Ft.addColorStop(0.7, X(Dt, 0)), r.fillStyle = Ft, r.beginPath(), r.arc(U.x, U.y, U.halo, 0, Math.PI * 2), r.fill();
    const K = r.createLinearGradient(0, U.y - U.rad, 0, U.y + U.rad);
    K.addColorStop(0.6, m.sun), K.addColorStop(1, m.sunEdge), r.fillStyle = K, Y(!0), r.beginPath(), r.arc(U.x, U.y, U.rad, 0, Math.PI * 2), r.fill(), Y(!1);
  });
  const dt = ro(m.moon, "#ffffff", 0.6);
  i.moons.forEach((U) => {
    r.save(), r.translate(U.x - U.d / 2, U.y - U.d / 2), r.scale(U.d / 46, U.d / 46);
    const Ft = r.createLinearGradient(0, 6, 0, 40);
    Ft.addColorStop(0, dt), Ft.addColorStop(1, m.moon), r.fillStyle = Ft, Y(!0), r.fill(z), Y(!1), r.restore();
  }), i.clouds.forEach((U) => {
    r.save(), r.globalAlpha = U.o, r.translate(U.x, U.y), r.scale(U.w / 46, U.h / 30.66), r.translate(-4, -9.67), r.fillStyle = U.fill, Y(!0), r.fill(nt), Y(!1), r.restore();
  }), i.fogs.forEach((U) => {
    const Ft = r.createLinearGradient(U.x, 0, U.x + U.w, 0);
    Ft.addColorStop(0, X(U.c, 0)), Ft.addColorStop(0.25, X(U.c, U.a)), Ft.addColorStop(0.75, X(U.c, U.a)), Ft.addColorStop(1, X(U.c, 0)), r.fillStyle = Ft, r.fillRect(U.x, U.y, U.w, 6 * N);
  }), r.fillStyle = m.rain, i.drops.forEach((U) => {
    r.save(), r.globalAlpha = U.o, r.translate(U.x, U.y), r.rotate(12 * Math.PI / 180), r.fillRect(-1.5, 0, 3, 9), r.restore();
  }), r.fillStyle = m.snow, i.flakes.forEach((U) => {
    r.globalAlpha = U.o, r.beginPath(), r.arc(U.x, U.y, 2.2, 0, Math.PI * 2), r.fill();
  }), r.fillStyle = m.sun, i.bolts.forEach((U) => {
    r.save(), r.globalAlpha = U.o, r.translate(U.x, U.y), r.fill(gt), r.restore();
  }), r.restore();
}
const e1 = (r) => r === "sunny" ? "clear" : r === "clear-night" ? "night" : r === "partlycloudy" ? "partly" : ["rainy", "pouring", "lightning", "lightning-rainy", "hail"].includes(r) ? "rain" : ["snowy", "snowy-rainy"].includes(r) ? "snow" : "cloudy", Gn = { s: "M41.0875 21.224C40.4398 17.9648 38.6815 15.0313 36.1125 12.9237C33.5435 10.816 30.3229 9.66488 27 9.66651C21.4608 9.66651 16.65 12.8098 14.2542 17.3907C11.4355 17.6995 8.83007 19.0382 6.93769 21.1499C5.0453 23.2616 3.99919 25.9976 4 28.8332C4 31.8832 5.2116 34.8082 7.36827 36.9649C9.52494 39.1216 12.45 40.3332 15.5 40.3332H40.4167C41.6752 40.3332 42.9213 40.0853 44.084 39.6037C45.2468 39.1221 46.3032 38.4162 47.1931 37.5263C48.083 36.6364 48.7889 35.5799 49.2705 34.4172C49.7521 33.2545 50 32.0083 50 30.7498C50 25.6898 46.0708 21.5882 41.0875 21.224Z", sp: "M41.025 27.045C40.5181 24.4943 39.142 22.1985 37.1315 20.5491C35.121 18.8996 32.6005 17.9987 30 18C25.665 18 21.9 20.46 20.025 24.045C17.8191 24.2867 15.7801 25.3344 14.2991 26.987C12.8181 28.6396 11.9994 30.7809 12 33C12 35.3869 12.9482 37.6761 14.636 39.364C16.3239 41.0518 18.6131 42 21 42H40.5C41.4849 42 42.4602 41.806 43.3701 41.4291C44.2801 41.0522 45.1069 40.4997 45.8033 39.8033C46.4997 39.1069 47.0522 38.2801 47.4291 37.3701C47.806 36.4602 48 35.4849 48 34.5C48 30.54 44.925 27.33 41.025 27.045Z", lp: "M70.8016 48.008C69.9751 43.8493 67.7316 40.1062 64.4536 37.4168C61.1755 34.7275 57.0661 33.2587 52.8261 33.2607C45.7581 33.2607 39.6196 37.2716 36.5625 43.1167C32.9659 43.5108 29.6414 45.219 27.2267 47.9135C24.8121 50.608 23.4772 54.0991 23.4783 57.7173C23.4783 61.609 25.0243 65.3414 27.7761 68.0933C30.528 70.8452 34.2604 72.3912 38.1522 72.3912H69.9456C71.5515 72.3912 73.1416 72.0749 74.6252 71.4604C76.1088 70.8458 77.4568 69.9451 78.5923 68.8096C79.7278 67.6741 80.6286 66.3261 81.2431 64.8425C81.8576 63.3589 82.1739 61.7688 82.1739 60.1629C82.1739 53.7064 77.1603 48.4727 70.8016 48.008Z", lc: "M65.3723 37.5398C64.4356 32.8266 61.8929 28.5843 58.1778 25.5364C54.4627 22.4885 49.8054 20.8238 45 20.8262C36.9897 20.8262 30.0326 25.3718 26.5679 31.9963C22.4918 32.4429 18.724 34.3788 15.9874 37.4326C13.2508 40.4864 11.738 44.443 11.7391 48.5436C11.7391 52.9542 13.4913 57.1842 16.6101 60.3031C19.7289 63.4219 23.9589 65.174 28.3696 65.174H64.4022C66.2221 65.174 68.0243 64.8155 69.7057 64.1191C71.3871 63.4226 72.9149 62.4018 74.2018 61.1149C75.4887 59.828 76.5095 58.3002 77.2059 56.6188C77.9024 54.9374 78.2609 53.1353 78.2609 51.3153C78.2609 43.9979 72.5788 38.0664 65.3723 37.5398Z", lr: "M62.9755 28.4431C62.149 24.2844 59.9055 20.5412 56.6275 17.8519C53.3494 15.1626 49.24 13.6937 45 13.6958C37.9321 13.6958 31.7935 17.7067 28.7364 23.5518C25.1398 23.9459 21.8153 25.654 19.4006 28.3485C16.986 31.043 15.6511 34.5342 15.6522 38.1523C15.6522 42.0441 17.1982 45.7765 19.9501 48.5284C22.7019 51.2802 26.4343 52.8262 30.3261 52.8262H62.1196C63.7254 52.8262 65.3155 52.5099 66.7991 51.8954C68.2827 51.2809 69.6307 50.3802 70.7662 49.2447C71.9017 48.1092 72.8025 46.7611 73.417 45.2775C74.0315 43.7939 74.3478 42.2038 74.3478 40.598C74.3478 34.1415 69.3342 28.9078 62.9755 28.4431Z" }, Ts = {
  s: ["M21.0459 6.11182C19.2847 8.44583 18.2402 11.3513 18.2402 14.5005C18.2405 22.199 24.4811 28.4398 32.1797 28.4399C34.9446 28.4399 37.5211 27.634 39.6885 26.2456C38.1734 34.0818 31.2788 40.0005 23 40.0005C13.6113 40.0005 6.00026 32.3891 6 23.0005C6 14.2725 12.5775 7.08102 21.0459 6.11182Z", 6.11, 40],
  l: ["M41.1747 11.959C37.7298 16.5251 35.6875 22.2086 35.6874 28.3691C35.6874 43.4321 47.8979 55.6435 62.9608 55.6436C68.3701 55.6436 73.411 54.0676 77.6512 51.3516C74.6865 66.6826 61.197 78.2607 44.9999 78.2607C26.6305 78.2607 11.7391 63.3694 11.7391 45C11.7392 27.9244 24.6071 13.8562 41.1747 11.959Z", 11.96, 78.26],
  sp: ["M16.6201 5.0791C15.3771 6.72655 14.6397 8.7772 14.6396 11C14.6396 16.4345 19.046 20.8398 24.4805 20.8398C26.4326 20.8398 28.2502 20.2686 29.7803 19.2881C28.7119 24.821 23.8449 29 18 29C11.3726 29 6 23.6274 6 17C6 10.8393 10.6426 5.76349 16.6201 5.0791Z", 5.08, 29],
  lp: ["M32.5175 9.93848C30.0859 13.1616 28.6435 17.1729 28.6434 21.5215C28.6434 32.1541 37.2628 40.7733 47.8954 40.7734C51.7136 40.7734 55.2724 39.6622 58.2655 37.7451C56.1724 48.5666 46.6506 56.7391 35.2177 56.7393C22.251 56.7393 11.7391 46.2274 11.7391 33.2607C11.7393 21.2073 20.8226 11.2776 32.5175 9.93848Z", 9.94, 56.74]
}, yc = (r, n) => '<path class="' + n + '" d="' + r + '"/>', a1 = (r, n) => ' style="animation-delay:-' + Math.round(r * 137 % n) + 'ms"', eo = (r, n, i, l) => {
  const u = i * 0.2687;
  return '<path class="wbTwinkle" fill="#fff"' + (l < 1 ? ' opacity="' + l + '"' : "") + a1(r, 2400) + ' d="M' + r + " " + (n - i) + "L" + (r + u) + " " + (n - u) + "L" + (r + i) + " " + n + "L" + (r + u) + " " + (n + u) + "L" + r + " " + (n + i) + "L" + (r - u) + " " + (n + u) + "L" + (r - i) + " " + n + "L" + (r - u) + " " + (n - u) + 'Z"/>';
}, th = ([r, n, i], l) => '<path class="wbMoonPath" d="' + r + '" fill="url(#' + l + ')"/><defs><linearGradient id="' + l + '" x1="0" y1="' + n + '" x2="0" y2="' + i + '" gradientUnits="userSpaceOnUse"><stop stop-color="#FFF4C7"/><stop offset="1" stop-color="#F2C95E"/></linearGradient></defs>', o1 = (r, n) => n ? '<circle class="wbSunDisc" cx="45" cy="45" r="33.26" fill="url(#' + r + ')"/><defs><linearGradient id="' + r + '" x1="12" y1="8.5" x2="67" y2="73.5" gradientUnits="userSpaceOnUse"><stop offset=".653" stop-color="#FFE100"/><stop offset="1" stop-color="#F2C159"/></linearGradient></defs>' : '<circle class="wbSunDisc" cx="23" cy="23" r="17" fill="url(#' + r + ')"/><defs><linearGradient id="' + r + '" x1="23" y1="6" x2="23" y2="40" gradientUnits="userSpaceOnUse"><stop offset=".606" stop-color="#FFE100"/><stop offset="1" stop-color="#FFAA00"/></linearGradient></defs>', r1 = (r) => (r ? ["29.35", "43.04", "56.74"].map((n, i) => '<g class="wbDrop" style="animation-delay:-' + i * 317 + 'ms"><rect class="wbAccent" x="' + n + '" y="60.65" width="5.87" height="15.65" rx="2.93" transform="rotate(12 ' + n + ' 60.65)"/></g>') : [19, 26, 33].map((n, i) => '<g class="wbDrop" style="animation-delay:-' + i * 317 + 'ms"><rect class="wbAccent" width="3.03" height="9.41" rx="1.51" transform="matrix(0.9698 0.244 -0.1768 0.9843 ' + n + ' 38)"/></g>')).join(""), n1 = (r) => (r ? [[33.67, 67.67], [47.67, 64.67], [61.67, 67.67], [40.67, 77.67], [54.67, 77.67]] : [[21.2, 42.2], [29.2, 40.2], [37.2, 42.2], [25.2, 48.2], [33.2, 48.2]]).map(([n, i], l) => '<circle class="wbFlake" style="animation-delay:-' + l * 640 + 'ms" cx="' + n + '" cy="' + i + '" r="' + (r ? 3.67 : 2.2) + '" fill="#fff"/>').join("");
function i1(r, n, i, l) {
  const u = (b) => '<g filter="url(#' + l + '-sh)">' + b + "</g>";
  return r === "clear" ? n ? u(th(i ? Ts.l : Ts.s, l)) + (i ? eo(70, 20, 5.83, 1) + eo(78.33, 41.67, 3.75, 0.8) + eo(60, 71.67, 3.33, 0.6) : eo(42, 12, 3.5, 1) + eo(47, 25, 2.25, 0.8) + eo(36, 43, 2, 0.6)) : u(o1(l, i)) : r === "partly" ? u(n ? th(i ? Ts.lp : Ts.sp, l) : i ? '<circle class="wbSunDisc" cx="35.22" cy="33.26" r="23.48" fill="#FFE100"/>' : '<circle class="wbSunDisc" cx="18" cy="17" r="12" fill="#FFE100"/>') + u(yc(i ? Gn.lp : Gn.sp, n ? "wbCloudLight" : "wbBright")) + (n ? i ? eo(73.33, 16.67, 4.17, 0.9) : eo(44, 10, 2.5, 0.9) : "") : r === "cloudy" ? u(yc(i ? Gn.lc : Gn.s, n ? "wbCloudLight" : "wbBright")) + (n ? i ? eo(15, 15, 3.75, 0.8) + eo(76.67, 13.33, 2.92, 0.6) : eo(9, 9, 2.25, 0.8) + eo(46, 8, 1.75, 0.6) : "") : u(yc(i ? Gn.lr : Gn.s, "wbCloudLight")) + (r === "rain" ? r1(i) : n1(i));
}
const s1 = (r, n) => '<defs><filter id="' + r + '-sh" x="-25%" y="-25%" width="150%" height="160%"><feDropShadow dx="0" dy="' + (n ? 1.6 : 1) + '" stdDeviation="' + (n ? 1.8 : 1.1) + '" flood-color="#1c1208" flood-opacity=".22"/></filter></defs>';
function wu(r, n, i, l) {
  let u = e1(r);
  const b = u === "night" || !!i;
  u === "night" && (u = "clear");
  const m = n ? 90 : 54;
  return { k: u, night: b, svg: '<svg viewBox="0 0 ' + m + " " + m + '">' + s1(l, n) + i1(u, b, n, l) + "</svg>" };
}
const l1 = [
  0,
  32,
  8,
  40,
  2,
  34,
  10,
  42,
  48,
  16,
  56,
  24,
  50,
  18,
  58,
  26,
  12,
  44,
  4,
  36,
  14,
  46,
  6,
  38,
  60,
  28,
  52,
  20,
  62,
  30,
  54,
  22,
  3,
  35,
  11,
  43,
  1,
  33,
  9,
  41,
  51,
  19,
  59,
  27,
  49,
  17,
  57,
  25,
  15,
  47,
  7,
  39,
  13,
  45,
  5,
  37,
  63,
  31,
  55,
  23,
  61,
  29,
  53,
  21
], Ds = (r, n) => (l1[n % 8 * 8 + r % 8] + 0.5) / 64, yo = (r) => [parseInt(r.slice(1, 3), 16), parseInt(r.slice(3, 5), 16), parseInt(r.slice(5, 7), 16)], da = (r, n, i) => [Math.round(r[0] + (n[0] - r[0]) * i), Math.round(r[1] + (n[1] - r[1]) * i), Math.round(r[2] + (n[2] - r[2]) * i)], Pi = (r) => r < 0 ? 0 : r > 1 ? 1 : r, eh = (r, n) => {
  let i = r * 374761393 + n * 668265263 ^ 1540483477;
  return i = Math.imul(i ^ i >>> 13, 1274126177), ((i ^ i >>> 16) >>> 0) / 4294967296;
}, un = [255, 255, 255], ba = yo("#26221e"), ah = yo("#0288d1"), c1 = yo("#01579b"), xc = yo(no.cloudDay), kc = yo(no.cloudNight), Es = yo(no.dusk), Mc = yo(no.sunEdge), d1 = yo(no.sun), p1 = 10, oh = 0.3, sr = 56, yu = 21;
function h1(r) {
  const n = Array.from({ length: yu }, () => new Array(sr).fill(void 0)), i = (m, w, T) => {
    n[w][m] = T;
  }, l = da(Es, ba, 0.35), u = da(ba, un, 0.22);
  for (let m = 0; m <= 6; m++) {
    const w = m < 2 ? sr - 2 : sr - 1;
    for (let T = 6 - m; T <= w; T++) i(T, m, m < 2 ? l : m === 6 ? u : ba);
  }
  const b = [Es, Mc, kc, yo(no.skyRainDay), da(Es, ba, 0.2), da(r, ba, 0.35)];
  [2, 3, 2, 3, 3].forEach((m, w) => {
    const T = 9 + w * 6;
    for (let E = 0; E < m; E++) {
      const S = b[(w * 2 + E * 3) % b.length];
      for (let D = T; D < T + 5; D++)
        i(D, 7 + E * 2, da(S, ba, 0.12)), i(D, 8 + E * 2, E === m - 1 ? da(S, un, 0.3) : S);
      i(T + 5, 7 + E * 2, ba), i(T + 5, 8 + E * 2, ba);
    }
  });
  for (let m = 7; m <= 12; m++) i(5, m, ba);
  i(5, 13, Mc);
  for (let m = 7; m <= 14; m++) for (let w = 42; w <= 51; w++) i(w, m, w === 51 ? kc : xc);
  for (let m = 43; m <= 50; m += 2)
    i(m, 12, ba), i(m, 9, da(ba, xc, 0.4));
  for (let m = 40; m <= 53; m++) i(m, 14, m === 40 || m === 53 ? kc : xc);
  for (let m = 15; m <= 18; m++) for (let w = 46; w <= 49; w++) i(w, m, m === 18 ? ba : m === 16 ? Mc : Es);
  for (let m = 15; m <= 19; m++) i(44, m, ba);
  return i(44, 20, d1), n;
}
function u1(r, n, i, l) {
  const u = Math.max(1, Math.round(r)), b = Math.max(1, Math.round(n)), m = new Uint8ClampedArray(u * b * 4), w = yo(l.skyClearDay), T = yo(l.skyFogDay), E = h1(w), S = Math.round(b * 0.55), D = Pi(1 - Math.log(i / oh) / Math.log(p1 / oh)), N = da(w, T, D), M = (R) => Pi((R - 0.1) / 0.9), Y = Pi((1 - Math.exp(-2 / i) - 0.2) / 0.8), X = Math.round(u / 2 - sr / 2), j = S + 3;
  for (let R = 0; R < b; R++) {
    const et = j - 1 - R, rt = R - j;
    for (let ut = 0; ut < u; ut++) {
      const Q = ut - X;
      let q, z;
      const nt = et >= 0 && et < yu && Q >= 0 && Q < sr ? E[et][Q] : void 0;
      if (nt)
        q = nt, z = Y;
      else if (et >= 0 && et <= 1 && Q >= 4 - et && Q <= 5 - et)
        q = da(un, ah, 0.15), z = Y;
      else if (R < S) {
        const dt = Pi(((R + 0.5) / S - 0.15) / 0.85) * 3, U = Math.min(3, Math.floor(dt + Ds(ut + 2, R + 5)));
        q = da(N, un, U * 0.1), z = D * 0.95;
      } else {
        const dt = (R - S + 0.5) / (b - S), U = Math.min(1.5, 6e-3 / (dt * dt)), Ft = Pi(dt * 1.4) * 3, K = Math.min(3, Math.floor(Ft + Ds(ut + 1, R + 6)));
        q = da(ah, c1, K / 3);
        const it = 1 + Math.round(dt * 7), ct = Math.floor(ut / (it * 3)), vt = 0.06 + 0.16 * dt, O = ut % (it * 3) < it;
        O && eh(ct, R) < vt ? q = da(q, un, 0.18 + 0.1 * (1 - dt)) : O && dt > 0.5 && eh(ct, R - 1) < vt && (q = da(q, ba, 0.12)), z = M(1 - Math.exp(-U / i)), rt === 0 && Q >= 3 && Q <= 8 ? (q = da(q, un, Q < 6 ? 0.8 : 0.45), z = Y) : rt >= 0 && rt <= 2 && Q >= sr && Q < sr + 40 ? ((1 - (Q - sr) / 40) * (rt === 1 ? 0.9 : 0.5) > Ds(ut, R + 3) && (q = da(q, un, 0.5)), z = Y) : rt === 0 && Q >= 6 && Q < sr && (q = da(q, ba, Q % 2 === 0 ? 0.35 : 0.2), z = Y);
      }
      const gt = z > Ds(ut, R) ? T : q, Dt = (R * u + ut) * 4;
      m[Dt] = gt[0], m[Dt + 1] = gt[1], m[Dt + 2] = gt[2], m[Dt + 3] = 255;
    }
  }
  return { data: m, w: u, h: b };
}
const f1 = {
  GB: [
    ["Big Ben", "the London Eye", 0.46],
    ["Big Ben", "Trafalgar Square", 0.85],
    ["the London Eye", "Buckingham Palace", 1.58],
    ["Big Ben", "the Shard", 2.66],
    ["Big Ben", "Tower Bridge", 3.45],
    ["Buckingham Palace", "Tower Bridge", 4.64],
    ["Big Ben", "Hampstead Heath", 7.09],
    ["Buckingham Palace", "Canary Wharf", 8.48],
    ["Big Ben", "Wembley Stadium", 12.33],
    ["Big Ben", "Heathrow Airport", 23.47],
    ["Big Ben", "Brighton Palace Pier", 76.25]
  ],
  NL: [
    ["the Rijksmuseum", "the Van Gogh Museum", 0.34],
    ["Dam Square", "the Anne Frank House", 0.64],
    ["Dam Square", "Amsterdam Centraal", 0.83],
    ["Dam Square", "the Rijksmuseum", 1.54],
    ["Dam Square", "the Vondelpark", 2.37],
    ["Dam Square", "the Olympic Stadium", 4.22],
    ["Dam Square", "the Johan Cruyff Arena", 7.35],
    ["Dam Square", "Schiphol Airport", 11.34],
    ["Dam Square", "the Grote Kerk in Haarlem", 17.33],
    ["Dam Square", "Keukenhof", 26.12],
    ["Dam Square", "the Dom Tower in Utrecht", 35.05],
    ["Dam Square", "the Erasmus Bridge in Rotterdam", 58.61]
  ]
}, m1 = 1.6;
function g1(r, n) {
  const i = r ? f1[String(r).toUpperCase()] : void 0;
  if (!i || !(n > 0)) return;
  const l = (b) => Math.abs(Math.log(b[2] / n)), u = i.reduce((b, m) => l(m) < l(b) ? m : b);
  return l(u) <= Math.log(m1) ? { from: u[0], to: u[1], km: u[2] } : void 0;
}
const b1 = (r, n) => n === "mi" ? r * 1.609344 : n === "m" ? r / 1e3 : n === "ft" ? r * 3048e-7 : n === "yd" ? r * 9144e-7 : r, v1 = (r) => r < 1 ? "very_poor" : r < 4 ? "poor" : r < 10 ? "moderate" : r < 20 ? "good" : r < 40 ? "very_good" : "excellent", Fe = {
  pivot: {
    tilt: 2,
    persp: 220,
    lift: 102.4,
    /* 103 in the lab, its lift 20% less (Matt, 10 Nov) */
    press: 98,
    shine: 10,
    size: 80,
    ret: 210,
    ease: "soft"
  },
  slider: { glow: 6, spread: 1, strength: 14, hold: 5, holdStrength: 42, grow: 101, ein: 140, eout: 520, ease: "soft" },
  iconbtn: {
    scale: 108.4,
    // 107 in the lab, its growth 20% bigger (Matt, 10 Nov)
    press: 90,
    dur: 160,
    ease: "soft"
  },
  warp: { style: "pinch", amount: 60, win: 120, cdelay: 0, cdur: 500, wout: 340, ease: "soft" },
  expand: { delay: 140, stagger: 145 },
  graphs: { weight: 1, draw: 1e3 },
  tabs: { dur: 360, stretch: 56 },
  dialog: { open: 380, close: 240, ease: "spring", blur: 12, from: 80 },
  confirm: { stay: 2600, dur: 360, draw: 1 },
  drag: { pull: 17, keep: 70, stick: 44, tilt: 5, lift: 3.5, gap: 420, slide: 420, squash: 5 },
  outline: { lightAt: 30, glowFrom: 20, colourFrom: 50, cone: 20, glow: 15, border: 49, fill: 15, size: 60, hue: 199, press: 1, fin: 180, fout: 350 }
}, We = { standard: "cubic-bezier(.2,0,0,1)", land: "cubic-bezier(.34,1.46,.64,1)", spring: "cubic-bezier(.2,1.2,.4,1)", soft: "cubic-bezier(.4,0,.2,1)", exit: "cubic-bezier(.4,0,1,1)" }, Ge = () => {
  var r;
  return !!((r = window.matchMedia) != null && r.call(window, "(prefers-reduced-motion: reduce)").matches);
};
function w1() {
  const { pivot: r, slider: n, iconbtn: i, warp: l, outline: u } = Fe;
  return [
    ["--pv-persp", r.persp + "px"],
    ["--pv-shine", r.shine / 100],
    ["--pv-size", r.size + "%"],
    ["--pv-ret", r.ret + "ms"],
    ["--pv-ease", We[r.ease]],
    ["--ab-blur", n.glow + "px"],
    ["--ab-spread", n.spread + "px"],
    ["--ab-str", n.strength + "%"],
    ["--ab-blur2", n.glow + n.hold + "px"],
    ["--ab-spread2", n.spread + n.hold / 4 + "px"],
    ["--ab-str2", n.holdStrength + "%"],
    ["--ab-grow", "scaleY(" + (1 + (n.grow / 100 - 1) * 3) + ")"],
    ["--ab-in", n.ein + "ms"],
    ["--ab-out", n.eout + "ms"],
    ["--ab-ease", We[n.ease]],
    ["--ih-s", i.scale / 100],
    ["--ih-p", i.press / 100],
    ["--ih-dur", i.dur + "ms"],
    ["--ih-ease", We[i.ease]],
    ["--ih-tint", "8%"],
    ["--wc-dur", l.cdur + "ms"],
    ["--wc-delay", l.cdelay + "ms"],
    ["--wc-ease", We[l.ease]],
    ["--ol-esens", u.glowFrom],
    ["--ol-csens", u.colourFrom],
    ["--ol-cone", u.cone],
    ["--ol-glow", u.glow / 100],
    ["--ol-border", u.border / 100],
    ["--ol-fill", u.fill / 100],
    ["--ol-size", u.size / 100],
    ["--ol-h", u.hue + "deg"],
    ["--ol-in", u.fin + "ms"],
    ["--ol-out", u.fout + "ms"]
  ].map(([b, m]) => b + ":" + m).join(";");
}
const Sc = ":is(button.primary,button.pill,.hcBtn,.wbRangeBtn,.activityRow.tap,.hcRow,a.hcRow)", y1 = "#homeView :is(.tfAreaPanel,.tfRoomTile.tfBoardItem)", x1 = 300, js = (r) => Math.min(1, x1 / Math.max(1, r)), _c = (r, n) => 1 + (n / 100 - 1) * js(r.offsetWidth);
function k1(r, n) {
  n.style.cssText += ";" + w1();
  let i = null;
  const l = (S) => {
    S.classList.remove("mvMoving", "mvLit"), S.style.setProperty("--rx", "0deg"), S.style.setProperty("--ry", "0deg"), S.style.setProperty("--sc", 1), S._down = !1;
  };
  r.addEventListener("pointermove", (S) => {
    var R, et;
    const D = S.pointerType === "touch" || Ge() ? null : (et = (R = S.target).closest) == null ? void 0 : et.call(R, Sc);
    if (i && i !== D && l(i), i = D, !D || D.disabled) return;
    const N = Fe.pivot, M = D.getBoundingClientRect(), Y = (S.clientX - M.left) / M.width, X = (S.clientY - M.top) / M.height, j = 1;
    D.classList.add("mvPv", "mvMoving", "mvLit"), D.style.setProperty("--pv-persp", N.persp / js(Math.max(D.offsetWidth, D.offsetHeight)) + "px"), D.style.setProperty("--ry", (j * (Y - 0.5) * 2 * N.tilt * js(D.offsetWidth)).toFixed(3) + "deg"), D.style.setProperty("--rx", (j * -(X - 0.5) * 2 * N.tilt * js(D.offsetHeight)).toFixed(3) + "deg"), D.style.setProperty("--mx", (Y * 100).toFixed(1) + "%"), D.style.setProperty("--my", (X * 100).toFixed(1) + "%"), D._down || D.style.setProperty("--sc", _c(D, N.lift));
  }, { passive: !0 }), r.addEventListener("pointerout", (S) => {
    i && !i.contains(S.relatedTarget) && (l(i), i = null);
  }), r.addEventListener("pointerdown", (S) => {
    var N, M;
    const D = Ge() ? null : (M = (N = S.target).closest) == null ? void 0 : M.call(N, Sc);
    D && (D._down = !0, D.classList.add("mvPv"), D.classList.remove("mvMoving"), D.style.setProperty("--sc", _c(D, Fe.pivot.press)));
  }), r.addEventListener("pointerup", (S) => {
    var N, M;
    const D = (M = (N = S.target).closest) == null ? void 0 : M.call(N, Sc);
    D && (D._down = !1, D.style.setProperty("--sc", S.pointerType === "touch" ? 1 : _c(D, Fe.pivot.lift)));
  });
  let u = null;
  r.addEventListener("pointerover", (S) => {
    var D, N, M;
    S.pointerType !== "touch" && ((M = (N = (D = S.target).closest) == null ? void 0 : N.call(D, ".tfBar")) == null || M.classList.add("mvHover"));
  }), r.addEventListener("pointerout", (S) => {
    var N, M;
    const D = (M = (N = S.target).closest) == null ? void 0 : M.call(N, ".tfBar");
    D && !D.contains(S.relatedTarget) && D !== u && D.classList.remove("mvHover");
  }), r.addEventListener("pointerdown", (S) => {
    var N, M;
    const D = (M = (N = S.target).closest) == null ? void 0 : M.call(N, ".tfBar");
    D && (u = D, D.classList.add("mvHold"));
  });
  const b = (S) => {
    if (!u) return;
    u.classList.remove("mvHold");
    const D = u.getBoundingClientRect();
    (S.pointerType === "touch" || S.clientX < D.left || S.clientX > D.right || S.clientY < D.top || S.clientY > D.bottom) && u.classList.remove("mvHover"), u = null;
  };
  window.addEventListener("pointerup", b, !0), window.addEventListener("pointercancel", b, !0), r.addEventListener("focusin", (S) => {
    var D, N;
    (N = (D = S.target).matches) != null && N.call(D, ".tfBar:focus-visible") && S.target.classList.add("mvHover");
  }), r.addEventListener("focusout", (S) => {
    var D;
    (D = S.target.classList) == null || D.remove("mvHover", "mvHold");
  }), r.addEventListener("keydown", (S) => {
    var N, M;
    const D = (M = (N = S.target).closest) == null ? void 0 : M.call(N, ".tfBar");
    !D || !["ArrowRight", "ArrowUp", "ArrowLeft", "ArrowDown", "PageUp", "PageDown", "Home", "End"].includes(S.key) || (D.classList.add("mvHold"), clearTimeout(D._k), D._k = setTimeout(() => D.classList.remove("mvHold"), 350));
  }), r.addEventListener("click", (S) => {
    var N, M;
    const D = (M = (N = S.target).closest) == null ? void 0 : M.call(N, "button.tfIcon[data-act]");
    D && M1(D);
  });
  let m = null;
  const w = (S, D, N) => {
    S.querySelector(":scope>.mvEdge") || S.insertAdjacentHTML("afterbegin", '<span class="mvEdgeFill" aria-hidden="true"></span><span class="mvEdge" aria-hidden="true"><i></i></span>');
    const M = S.getBoundingClientRect(), Y = M.width / 2, X = M.height / 2, j = D.clientX - M.left - Y, R = D.clientY - M.top - X, et = j ? Y / Math.abs(j) : 1 / 0, rt = R ? X / Math.abs(R) : 1 / 0, ut = Math.min(Math.max(1 / Math.min(et, rt), 0), 1);
    let Q = Math.atan2(R, j) * 180 / Math.PI + 90;
    Q < 0 && (Q += 360);
    const q = N ? 100 : ut * 100;
    S.style.setProperty("--edge-proximity", q.toFixed(3)), S.style.setProperty("--cursor-angle", Q.toFixed(3) + "deg"), S.classList.toggle("mvLitEdge", N || q >= Fe.outline.lightAt);
  }, T = (S) => {
    S.classList.remove("mvLitEdge"), S.style.setProperty("--edge-proximity", "0"), S._down = !1;
  }, E = (S) => {
    var N;
    const D = (N = S.closest) == null ? void 0 : N.call(S, y1);
    return D && !n.classList.contains("tfEditing") ? D : null;
  };
  r.addEventListener("pointermove", (S) => {
    if (S.pointerType === "touch") return;
    const D = E(S.target);
    m && m !== D && T(m), m = D, D && !D._down && w(D, S, !1);
  }, { passive: !0 }), r.addEventListener("pointerout", (S) => {
    m && !m.contains(S.relatedTarget) && (T(m), m = null);
  }), r.addEventListener("pointerdown", (S) => {
    const D = E(S.target);
    D && Fe.outline.press && (D._down = !0, w(D, S, !0));
  }), r.addEventListener("pointerup", (S) => {
    const D = E(S.target);
    D && (D._down = !1, S.pointerType === "touch" ? T(D) : w(D, S, !1));
  }), new MutationObserver((S) => {
    var D;
    for (const N of S) {
      const M = N.target;
      if (N.type === "attributes") {
        (D = M.classList) != null && D.contains("tfMoreBackdrop") && !M.hidden && N.oldValue !== null && rh(M);
        continue;
      }
      N.addedNodes.forEach((Y) => {
        Y.nodeType === 1 && Y.classList.contains("tfMoreBackdrop") && !Y.hidden && rh(Y);
      });
    }
  }).observe(n, { childList: !0, subtree: !0, attributes: !0, attributeFilter: ["hidden"], attributeOldValue: !0 });
}
const xu = (r) => r.closest("[data-k],.tfMore,.tfMorePair") || r.getRootNode();
function ku(r, n) {
  const i = [];
  for (let l = r; l && l !== n && l.parentNode; l = l.parentNode) i.unshift([...l.parentNode.children].indexOf(l));
  return i;
}
const Mu = (r, n) => n.reduce((i, l) => i == null ? void 0 : i.children[l], r);
function M1(r) {
  var M;
  if (Ge() || r._warp) return;
  const n = Fe.warp, i = n.amount / 100, l = r.firstElementChild;
  if (!l) return;
  const u = { squash: { scale: 1 + 0.35 * i + " " + (1 - 0.55 * i) }, pinch: { scale: String(1 - 0.5 * i) }, twist: { rotate: 140 * i + "deg", scale: String(1 - 0.35 * i) }, flip: { rotate: "y 90deg" } }[n.style], b = "blur(" + 2 * i + "px)", m = r.getRootNode(), w = xu(r), T = (M = w.dataset) == null ? void 0 : M.k, E = ku(r, w), S = r.getAttribute("aria-pressed") + "|" + r.dataset.act;
  r._warp = 1;
  const D = l.animate([{ scale: "1", rotate: "none", filter: "blur(0px)" }, { ...u, filter: b }], { duration: n.win, easing: We.exit, fill: "forwards" }), N = performance.now();
  D.finished.then(() => {
    const Y = () => {
      var ut, Q;
      const X = T ? w.isConnected ? w : (ut = m.querySelector) == null ? void 0 : ut.call(m, '[data-k="' + CSS.escape(T) + '"]') : w, j = X && Mu(X, E);
      if (j === r && r.getAttribute("aria-pressed") + "|" + r.dataset.act === S && performance.now() - N < 420) {
        requestAnimationFrame(Y);
        return;
      }
      (((Q = j == null ? void 0 : j.matches) != null && Q.call(j, "button.tfIcon") ? j : r).firstElementChild || l).animate([{ ...u, filter: b }, { scale: "1", rotate: "none", filter: "blur(0px)" }], { duration: n.wout, easing: We[n.ease] }), D.cancel(), r._warp = 0;
    };
    Y();
  });
}
const Su = (r) => {
  let n = "M" + r[0][0].toFixed(1) + " " + r[0][1].toFixed(1);
  for (let i = 0; i < r.length - 1; i++) {
    const l = r[i - 1] || r[i], u = r[i], b = r[i + 1], m = r[i + 2] || b, w = [u[0] + (b[0] - l[0]) / 6, u[1] + (b[1] - l[1]) / 6], T = [b[0] - (m[0] - u[0]) / 6, b[1] - (m[1] - u[1]) / 6];
    n += "C" + w.map((E) => E.toFixed(1)).join(" ") + " " + T.map((E) => E.toFixed(1)).join(" ") + " " + b.map((E) => E.toFixed(1)).join(" ");
  }
  return n;
}, _u = (r, n, i, l = "mvGrid") => [0, 1, 2].map((u) => {
  const b = (n + (i - n) * u / 2).toFixed(1);
  return '<line class="' + l + '" x1="0" x2="' + r + '" y1="' + b + '" y2="' + b + '"/>';
}).join("");
function Cu(r, n = r.querySelector(".mvLine"), i = r.querySelectorAll(".mvArea,.mvDot")) {
  if (Ge() || !(n != null && n.getTotalLength)) return;
  const l = Fe.graphs, u = n.getTotalLength();
  n.animate([{ strokeDasharray: u, strokeDashoffset: u }, { strokeDasharray: u, strokeDashoffset: 0 }], { duration: l.draw, easing: We.standard }), [...i].forEach((b, m) => b.animate([{ opacity: 0 }, { opacity: 1 }], { duration: l.draw * 0.6, delay: l.draw * 0.3 + m * 12, easing: We.standard, fill: "backwards" }));
}
function Ii(r, n, i, l, u) {
  if (r.getAnimations().forEach((S) => S.cancel()), r.style.left = l + "px", r.style.width = u + "px", Ge() || n === l && i === u) return;
  const b = Fe.tabs, m = b.stretch / 100, w = (S, D) => ({ left: S + "px", width: D + "px" }), E = l > n ? w(n + (l - n) * (0.15 * (1 - m)), l + u - (n + (l - n) * (0.15 * (1 - m)))) : w(l, n + i - l - (n - l) * (0.15 * (1 - m)));
  r.animate([w(n, i), { offset: 0.5, ...E }, w(l, u)], { duration: b.dur, easing: We.standard });
}
function S1(r) {
  const n = ":is(.themeChoice,.wbSegments,.tfHeightTabs,.hcSeg,.tfSeg)", i = (u) => u.querySelector(':scope>[aria-pressed="true"],:scope>[aria-checked="true"],:scope>.active'), l = (u, b) => b ? [...u.children].indexOf(b) : -1;
  r.addEventListener("click", (u) => {
    var et, rt, ut;
    const b = (rt = (et = u.target).closest) == null ? void 0 : rt.call(et, n + ">button"), m = b == null ? void 0 : b.parentElement;
    if (!m || Ge() || b.disabled) return;
    const w = i(m);
    if (!w || w === b) return;
    const T = l(m, w), E = m.getBoundingClientRect(), S = w.getBoundingClientRect(), D = getComputedStyle(w).borderRadius, N = m.getRootNode(), M = xu(m), Y = (ut = M.dataset) == null ? void 0 : ut.k, X = ku(m, M), j = performance.now(), R = () => {
      var U, Ft, K;
      const Q = Y && !M.isConnected ? (U = N.querySelector) == null ? void 0 : U.call(N, '[data-k="' + CSS.escape(Y) + '"]') : M, q = Q && Mu(Q, X), z = (Ft = q == null ? void 0 : q.matches) != null && Ft.call(q, n) ? i(q) : null;
      if (!z || l(q, z) === T) {
        performance.now() - j < 700 && requestAnimationFrame(R);
        return;
      }
      const nt = q.getBoundingClientRect(), gt = z.getBoundingClientRect(), Dt = getComputedStyle(z);
      (K = q.querySelector(":scope>.mvSegInd")) == null || K.remove();
      const dt = document.createElement("span");
      dt.className = "mvSegInd", dt.style.cssText = "top:" + (gt.top - nt.top - q.clientTop) + "px;height:" + gt.height + "px;border-radius:" + D + ";background:" + Dt.backgroundColor + ";box-shadow:" + Dt.boxShadow, getComputedStyle(q).position === "static" && (q.style.position = "relative"), q.prepend(dt), q.classList.add("mvSegMoving"), Ii(dt, S.left - E.left - q.clientLeft, S.width, gt.left - nt.left - q.clientLeft, gt.width), clearTimeout(q._seg), q._seg = setTimeout(() => {
        dt.remove(), q.classList.remove("mvSegMoving");
      }, Fe.tabs.dur + 20);
    };
    requestAnimationFrame(R);
  }, !0);
}
const Au = (r) => getComputedStyle(r).placeItems.startsWith("end");
function rh(r) {
  const n = r.firstElementChild;
  if (Ge() || !n || n.classList.contains("still")) return;
  const i = Fe.dialog;
  r.animate([{ opacity: 0, backdropFilter: "blur(0px)" }, { opacity: 1, backdropFilter: "blur(" + i.blur + "px)" }], { duration: i.open, easing: We.standard }), n.style.animation = "none", n.animate(Au(r) ? [{ transform: "translateY(100%)" }, { transform: "none" }] : [{ opacity: 0, transform: "scale(" + i.from / 100 + ")" }, { opacity: 1, transform: "none" }], { duration: i.open, easing: We[i.ease] }), [...(n.classList.contains("tfMorePair") && n.querySelector(".tfMore") || n).children].forEach((u, b) => u.animate([{ opacity: 0 }, { opacity: 1 }], { duration: i.open * 0.6, delay: i.open * 0.35 + b * 40, easing: We.standard, fill: "backwards" }));
}
function _1(r, n) {
  const i = r == null ? void 0 : r.firstElementChild;
  if (Ge() || !i || r.hidden || r._closing) {
    n();
    return;
  }
  const l = Fe.dialog;
  r._closing = !0, r.style.pointerEvents = "none", r.animate([{ opacity: 1, backdropFilter: "blur(" + l.blur + "px)" }, { opacity: 0, backdropFilter: "blur(0px)" }], { duration: l.close, easing: We.exit, fill: "forwards" });
  const u = i.animate(Au(r) ? [{ transform: "none" }, { transform: "translateY(100%)" }] : [{ opacity: 1, transform: "none" }, { opacity: 0, transform: "scale(" + l.from / 100 + ")" }], { duration: l.close, easing: We.exit, fill: "forwards" });
  let b = !1;
  const m = () => {
    b || (b = !0, r._closing = !1, r.style.pointerEvents = "", r.getAnimations().forEach((w) => w.cancel()), i.getAnimations().forEach((w) => w.cancel()), n());
  };
  u.finished.then(m, m), setTimeout(m, l.close + 80);
}
const C1 = '<span class="mvTick" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M20 6L9 17L4 12" pathLength="1"/></svg></span>';
function A1(r, n) {
  r.replaceChildren(), r.insertAdjacentHTML("afterbegin", C1), r.appendChild(Object.assign(document.createElement("span"), { className: "mvToastText", textContent: n }));
}
function L1(r) {
  if (Ge()) return;
  const n = Fe.confirm;
  r.animate([{ opacity: 0, translate: "0 18px" }, { opacity: 1, translate: "0 0" }], { duration: n.dur, easing: We.spring });
  const i = r.querySelector(".mvTick path");
  i && n.draw && i.animate([{ strokeDasharray: "1", strokeDashoffset: "1" }, { strokeDasharray: "1", strokeDashoffset: "0" }], { duration: 420, delay: n.dur * 0.5, easing: We.standard, fill: "backwards" });
}
const Cc = (r, n, i, l, u = 1) => (r + n * i * u) * Math.pow(l, u);
function Ac(r) {
  const n = Fe.drag.squash / 100;
  !r || Ge() || !n || r.animate([{ transform: "scale(" + (1 + n * 0.4) + "," + (1 - n) + ")" }, { transform: "scale(" + (1 - n * 0.1) + "," + (1 + n * 0.24) + ")" }, { transform: "none" }], { duration: 340, easing: "ease-out" });
}
function nh(r) {
  if (!r || Ge()) return;
  const n = Fe.expand;
  [...r.children].slice(1).forEach((i, l) => i.animate([{ opacity: 0, transform: "translateY(6px)" }, { opacity: 1, transform: "none" }], { duration: 260, delay: n.delay + l * n.stagger, easing: "cubic-bezier(.2,0,0,1)", fill: "backwards" }));
}
const Ke = 6e4, de = 36e5, Ea = 864e5, Fi = 1440, T1 = 6, D1 = 10 * Ke, ih = 3, E1 = 3, Bs = { day: [6, 22], waking: [7, 23], all: [0, 24] }, B1 = [[-5, [91, 141, 239]], [5, [79, 195, 230]], [12, [95, 211, 160]], [18, [255, 211, 77]], [24, [255, 159, 67]], [30, [255, 91, 79]]], P1 = "M6.5 18.5h11a4 4 0 0 0 .4-7.98 5.5 5.5 0 0 0-10.6-1.1A4.5 4.5 0 0 0 6.5 18.5Z", sh = (r, n, i, l) => '<circle cx="' + r + '" cy="' + n + '" r="' + i + '"/><path d="' + [0, 45, 90, 135, 180, 225, 270, 315].map((u) => {
  const b = Math.cos(u * Math.PI / 180), m = Math.sin(u * Math.PI / 180), w = i + 2, T = i + 2 + l;
  return "M" + (r + b * w).toFixed(2) + " " + (n + m * w).toFixed(2) + "L" + (r + b * T).toFixed(2) + " " + (n + m * T).toFixed(2);
}).join("") + '"/>', tr = (r) => '<path d="' + P1 + '"' + (r ? ' transform="' + r + '"' : "") + "/>", er = (r) => '<path d="' + r + '"/>', lh = '<path d="M19.5 14.5A7.5 7.5 0 1 1 9.5 4.5a6 6 0 0 0 10 10Z"/>';
function R1(r, n) {
  const i = "translate(0,-3)";
  switch (r) {
    case "sunny":
      return n ? lh : sh(12, 12, 4, 2.5);
    case "clear-night":
      return lh;
    case "partlycloudy":
      return (n ? '<path d="M11.5 9.5A4.5 4.5 0 1 1 6 4a3.6 3.6 0 0 0 5.5 5.5Z"/>' : sh(7.5, 7.5, 2.6, 1.4)) + tr("translate(3.6,3) scale(.85)");
    case "cloudy":
      return tr();
    case "fog":
      return er("M4 8.5h16M3 12.5h18M5 16.5h14");
    case "rainy":
      return tr(i) + er("M8.5 18.5 7.5 21M12.5 18.5l-1 2.5M16.5 18.5l-1 2.5");
    case "pouring":
      return tr(i) + er("M7.5 18.5 6 22M11 18.5 9.5 22M14.5 18.5 13 22M18 18.5 16.5 22");
    case "snowy":
      return tr(i) + er("M8 20h.01M12 21.5h.01M16 20h.01");
    case "snowy-rainy":
      return tr(i) + er("M8.5 18.5 7.5 21M12 21h.01M16.5 18.5l-1 2.5");
    case "hail":
      return tr(i) + '<circle cx="8" cy="20.5" r="1"/><circle cx="12" cy="21.5" r="1"/><circle cx="16" cy="20.5" r="1"/>';
    case "lightning":
      return tr(i) + er("M12.5 16 10.5 19.5h3l-2 3");
    case "lightning-rainy":
      return tr(i) + er("M12.5 16 10.5 19.5h3l-2 3M7.5 18.5l-1 2.5M17.5 18.5l-1 2.5");
    case "windy":
    case "windy-variant":
      return er("M3 8.5h10.5a2.5 2.5 0 1 0-2.5-2.5M3 12h15.5a2.5 2.5 0 1 1-2.5 2.5M3 15.5h8");
    default:
      return '<circle cx="12" cy="12" r="8"/>' + er("M12 8v5M12 16h.01");
  }
}
const Lc = (r, n) => '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + R1(r, n) + "</svg>", H1 = /* @__PURE__ */ new Set(["rainy", "pouring", "lightning", "lightning-rainy", "hail", "snowy", "snowy-rainy"]), O1 = 30 * Ke, N1 = 7, I1 = 3, ch = 1, F1 = Ke, W1 = 15 * Ke, q1 = 5, pe = {
  back: "M20,11V13H8L13.5,18.5L12.08,19.92L4.16,12L12.08,4.08L13.5,5.5L8,11H20Z",
  close: "M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z",
  calendar: "M9,10H7V12H9V10M13,10H11V12H13V10M17,10H15V12H17V10M19,3H18V1H16V3H8V1H6V3H5C3.89,3 3,3.9 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5A2,2 0 0,0 19,3M19,19H5V8H19V19Z",
  chevronDown: "M7.41,8.58L12,13.17L16.59,8.58L18,10L12,16L6,10L7.41,8.58Z",
  sunsetUp: "M3,12H7A5,5 0 0,1 12,7A5,5 0 0,1 17,12H21A1,1 0 0,1 22,13A1,1 0 0,1 21,14H3A1,1 0 0,1 2,13A1,1 0 0,1 3,12M15,12A3,3 0 0,0 12,9A3,3 0 0,0 9,12H15M12,2L14.39,5.42C13.65,5.15 12.84,5 12,5C11.16,5 10.35,5.15 9.61,5.42L12,2M3.34,7L7.5,6.65C6.9,7.16 6.36,7.78 5.94,8.5C5.5,9.24 5.25,10 5.11,10.79L3.34,7M20.65,7L18.88,10.79C18.74,10 18.47,9.23 18.05,8.5C17.63,7.78 17.1,7.15 16.5,6.64L20.65,7M12.71,16.3L15.82,19.41C16.21,19.8 16.21,20.43 15.82,20.82C15.43,21.21 14.8,21.21 14.41,20.82L12,18.41L9.59,20.82C9.2,21.21 8.57,21.21 8.18,20.82C7.79,20.43 7.79,19.8 8.18,19.41L11.29,16.3C11.5,16.1 11.74,16 12,16C12.26,16 12.5,16.1 12.71,16.3Z",
  sunsetDown: "M3,12H7A5,5 0 0,1 12,7A5,5 0 0,1 17,12H21A1,1 0 0,1 22,13A1,1 0 0,1 21,14H3A1,1 0 0,1 2,13A1,1 0 0,1 3,12M15,12A3,3 0 0,0 12,9A3,3 0 0,0 9,12H15M12,2L14.39,5.42C13.65,5.15 12.84,5 12,5C11.16,5 10.35,5.15 9.61,5.42L12,2M3.34,7L7.5,6.65C6.9,7.16 6.36,7.78 5.94,8.5C5.5,9.24 5.25,10 5.11,10.79L3.34,7M20.65,7L18.88,10.79C18.74,10 18.47,9.23 18.05,8.5C17.63,7.78 17.1,7.15 16.5,6.64L20.65,7M12.71,20.71L15.82,17.6C16.21,17.21 16.21,16.57 15.82,16.18C15.43,15.79 14.8,15.79 14.41,16.18L12,18.59L9.59,16.18C9.2,15.79 8.57,15.79 8.18,16.18C7.79,16.57 7.79,17.21 8.18,17.6L11.29,20.71C11.5,20.9 11.74,21 12,21C12.26,21 12.5,20.9 12.71,20.71Z",
  chartLine: "M16,11.78L20.24,4.45L21.97,5.45L16.74,14.5L10.23,10.75L5.46,19H22V21H2V3H4V17.54L9.5,8L16,11.78Z",
  gauge: "M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,4A8,8 0 0,1 20,12C20,14.4 19,16.5 17.3,18C15.9,16.7 14,16 12,16C10,16 8.2,16.7 6.7,18C5,16.5 4,14.4 4,12A8,8 0 0,1 12,4M14,5.89C13.62,5.9 13.26,6.15 13.1,6.54L11.81,9.77L11.71,10C11,10.13 10.41,10.6 10.14,11.26C9.73,12.29 10.23,13.45 11.26,13.86C12.29,14.27 13.45,13.77 13.86,12.74C14.12,12.08 14,11.32 13.57,10.76L13.67,10.5L14.96,7.29L14.97,7.26C15.17,6.75 14.92,6.17 14.41,5.96C14.28,5.91 14.15,5.89 14,5.89M10,6A1,1 0 0,0 9,7A1,1 0 0,0 10,8A1,1 0 0,0 11,7A1,1 0 0,0 10,6M7,9A1,1 0 0,0 6,10A1,1 0 0,0 7,11A1,1 0 0,0 8,10A1,1 0 0,0 7,9M17,9A1,1 0 0,0 16,10A1,1 0 0,0 17,11A1,1 0 0,0 18,10A1,1 0 0,0 17,9Z",
  waterPercent: "M12,3.25C12,3.25 6,10 6,14C6,17.32 8.69,20 12,20A6,6 0 0,0 18,14C18,10 12,3.25 12,3.25M14.47,9.97L15.53,11.03L9.53,17.03L8.47,15.97M9.75,10A1.25,1.25 0 0,1 11,11.25A1.25,1.25 0 0,1 9.75,12.5A1.25,1.25 0 0,1 8.5,11.25A1.25,1.25 0 0,1 9.75,10M14.25,14.5A1.25,1.25 0 0,1 15.5,15.75A1.25,1.25 0 0,1 14.25,17A1.25,1.25 0 0,1 13,15.75A1.25,1.25 0 0,1 14.25,14.5Z",
  rainy: "M6,14.03A1,1 0 0,1 7,15.03C7,15.58 6.55,16.03 6,16.03C3.24,16.03 1,13.79 1,11.03C1,8.27 3.24,6.03 6,6.03C7,3.68 9.3,2.03 12,2.03C15.43,2.03 18.24,4.69 18.5,8.06L19,8.03A4,4 0 0,1 23,12.03C23,14.23 21.21,16.03 19,16.03H18C17.45,16.03 17,15.58 17,15.03C17,14.47 17.45,14.03 18,14.03H19A2,2 0 0,0 21,12.03A2,2 0 0,0 19,10.03H17V9.03C17,6.27 14.76,4.03 12,4.03C9.5,4.03 7.45,5.84 7.06,8.21C6.73,8.09 6.37,8.03 6,8.03A3,3 0 0,0 3,11.03A3,3 0 0,0 6,14.03M12,14.15C12.18,14.39 12.37,14.66 12.56,14.94C13,15.56 14,17.03 14,18C14,19.11 13.1,20 12,20A2,2 0 0,1 10,18C10,17.03 11,15.56 11.44,14.94C11.63,14.66 11.82,14.4 12,14.15M12,11.03L11.5,11.59C11.5,11.59 10.65,12.55 9.79,13.81C8.93,15.06 8,16.56 8,18A4,4 0 0,0 12,22A4,4 0 0,0 16,18C16,16.56 15.07,15.06 14.21,13.81C13.35,12.55 12.5,11.59 12.5,11.59",
  sunnyAlert: "M12,7A5,5 0 0,0 7,12A5,5 0 0,0 12,17A5,5 0 0,0 17,12A5,5 0 0,0 12,7M12,15A3,3 0 0,1 9,12A3,3 0 0,1 12,9A3,3 0 0,1 15,12A3,3 0 0,1 12,15M12,2L14.39,5.42C13.65,5.15 12.84,5 12,5C11.16,5 10.35,5.15 9.61,5.42L12,2M3.34,7L7.5,6.65C6.9,7.16 6.36,7.78 5.94,8.5C5.5,9.24 5.25,10 5.11,10.79L3.34,7M3.36,17L5.12,13.23C5.26,14 5.53,14.78 5.95,15.5C6.37,16.24 6.91,16.86 7.5,17.37L3.36,17M12,22L9.59,18.56C10.33,18.83 11.14,19 12,19C12.82,19 13.63,18.83 14.37,18.56M19,13V7H21V13H19M19,17V15H21V17",
  night: "M17.75,4.09L15.22,6.03L16.13,9.09L13.5,7.28L10.87,9.09L11.78,6.03L9.25,4.09L12.44,4L13.5,1L14.56,4L17.75,4.09M21.25,11L19.61,12.25L20.2,14.23L18.5,13.06L16.8,14.23L17.39,12.25L15.75,11L17.81,10.95L18.5,9L19.19,10.95L21.25,11M18.97,15.95C19.8,15.87 20.69,17.05 20.16,17.8C19.84,18.25 19.5,18.67 19.08,19.07C15.17,23 8.84,23 4.94,19.07C1.03,15.17 1.03,8.83 4.94,4.93C5.34,4.53 5.76,4.17 6.21,3.85C6.96,3.32 8.14,4.21 8.06,5.04C7.79,7.9 8.75,10.87 10.95,13.06C13.14,15.26 16.1,16.22 18.97,15.95M17.33,17.97C14.5,17.81 11.7,16.64 9.53,14.5C7.36,12.31 6.2,9.5 6.04,6.68C3.23,9.82 3.34,14.64 6.35,17.66C9.37,20.67 14.19,20.78 17.33,17.97Z",
  sunny: "M12,7A5,5 0 0,1 17,12A5,5 0 0,1 12,17A5,5 0 0,1 7,12A5,5 0 0,1 12,7M12,9A3,3 0 0,0 9,12A3,3 0 0,0 12,15A3,3 0 0,0 15,12A3,3 0 0,0 12,9M12,2L14.39,5.42C13.65,5.15 12.84,5 12,5C11.16,5 10.35,5.15 9.61,5.42L12,2M3.34,7L7.5,6.65C6.9,7.16 6.36,7.78 5.94,8.5C5.5,9.24 5.25,10 5.11,10.79L3.34,7M3.36,17L5.12,13.23C5.26,14 5.53,14.78 5.95,15.5C6.37,16.24 6.91,16.86 7.5,17.37L3.36,17M20.65,7L18.88,10.79C18.74,10 18.47,9.23 18.05,8.5C17.63,7.78 17.1,7.15 16.5,6.64L20.65,7M20.64,17L16.5,17.36C17.09,16.85 17.62,16.22 18.04,15.5C18.46,14.77 18.73,14 18.87,13.21L20.64,17M12,22L9.59,18.56C10.33,18.83 11.14,19 12,19C12.82,19 13.63,18.83 14.37,18.56L12,22Z",
  windy: "M4,10A1,1 0 0,1 3,9A1,1 0 0,1 4,8H12A2,2 0 0,0 14,6A2,2 0 0,0 12,4C11.45,4 10.95,4.22 10.59,4.59C10.2,5 9.56,5 9.17,4.59C8.78,4.2 8.78,3.56 9.17,3.17C9.9,2.45 10.9,2 12,2A4,4 0 0,1 16,6A4,4 0 0,1 12,10H4M19,12A1,1 0 0,0 20,11A1,1 0 0,0 19,10C18.72,10 18.47,10.11 18.29,10.29C17.9,10.68 17.27,10.68 16.88,10.29C16.5,9.9 16.5,9.27 16.88,8.88C17.42,8.34 18.17,8 19,8A3,3 0 0,1 22,11A3,3 0 0,1 19,14H5A1,1 0 0,1 4,13A1,1 0 0,1 5,12H19M18,18H4A1,1 0 0,1 3,17A1,1 0 0,1 4,16H18A3,3 0 0,1 21,19A3,3 0 0,1 18,22C17.17,22 16.42,21.66 15.88,21.12C15.5,20.73 15.5,20.1 15.88,19.71C16.27,19.32 16.9,19.32 17.29,19.71C17.47,19.89 17.72,20 18,20A1,1 0 0,0 19,19A1,1 0 0,0 18,18Z",
  radar: "M19.07,4.93L17.66,6.34C19.1,7.79 20,9.79 20,12A8,8 0 0,1 12,20A8,8 0 0,1 4,12C4,7.92 7.05,4.56 11,4.07V6.09C8.16,6.57 6,9.03 6,12A6,6 0 0,0 12,18A6,6 0 0,0 18,12C18,10.34 17.33,8.84 16.24,7.76L14.83,9.17C15.55,9.9 16,10.9 16,12A4,4 0 0,1 12,16A4,4 0 0,1 8,12C8,10.14 9.28,8.59 11,8.14V10.28C10.4,10.63 10,11.26 10,12A2,2 0 0,0 12,14A2,2 0 0,0 14,12C14,11.26 13.6,10.62 13,10.28V2H12A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12C22,9.24 20.88,6.74 19.07,4.93Z",
  airFilter: "M19,18.31V20A2,2 0 0,1 17,22H7A2,2 0 0,1 5,20V16.3C4.54,16.12 3.95,16 3,16A1,1 0 0,1 2,15A1,1 0 0,1 3,14C3.82,14 4.47,14.08 5,14.21V12.3C4.54,12.12 3.95,12 3,12A1,1 0 0,1 2,11A1,1 0 0,1 3,10C3.82,10 4.47,10.08 5,10.21V8.3C4.54,8.12 3.95,8 3,8A1,1 0 0,1 2,7A1,1 0 0,1 3,6C3.82,6 4.47,6.08 5,6.21V4A2,2 0 0,1 7,2H17A2,2 0 0,1 19,4V6.16C20.78,6.47 21.54,7.13 21.71,7.29C22.1,7.68 22.1,8.32 21.71,8.71C21.32,9.1 20.8,9.09 20.29,8.71V8.71C20.29,8.71 19.25,8 17,8C15.74,8 14.91,8.41 13.95,8.9C12.91,9.41 11.74,10 10,10C9.64,10 9.31,10 9,9.96V7.95C9.3,8 9.63,8 10,8C11.26,8 12.09,7.59 13.05,7.11C14.09,6.59 15.27,6 17,6V4H7V20H17V18C18.5,18 18.97,18.29 19,18.31M17,10C15.27,10 14.09,10.59 13.05,11.11C12.09,11.59 11.26,12 10,12C9.63,12 9.3,12 9,11.95V13.96C9.31,14 9.64,14 10,14C11.74,14 12.91,13.41 13.95,12.9C14.91,12.42 15.74,12 17,12C19.25,12 20.29,12.71 20.29,12.71V12.71C20.8,13.1 21.32,13.1 21.71,12.71C22.1,12.32 22.1,11.69 21.71,11.29C21.5,11.08 20.25,10 17,10M17,14C15.27,14 14.09,14.59 13.05,15.11C12.09,15.59 11.26,16 10,16C9.63,16 9.3,16 9,15.95V17.96C9.31,18 9.64,18 10,18C11.74,18 12.91,17.41 13.95,16.9C14.91,16.42 15.74,16 17,16C19.25,16 20.29,16.71 20.29,16.71V16.71C20.8,17.1 21.32,17.1 21.71,16.71C22.1,16.32 22.1,15.69 21.71,15.29C21.5,15.08 20.25,14 17,14Z",
  eyeOutline: "M12,9A3,3 0 0,1 15,12A3,3 0 0,1 12,15A3,3 0 0,1 9,12A3,3 0 0,1 12,9M12,4.5C17,4.5 21.27,7.61 23,12C21.27,16.39 17,19.5 12,19.5C7,19.5 2.73,16.39 1,12C2.73,7.61 7,4.5 12,4.5M3.18,12C4.83,15.36 8.24,17.5 12,17.5C15.76,17.5 19.17,15.36 20.82,12C19.17,8.64 15.76,6.5 12,6.5C8.24,6.5 4.83,8.64 3.18,12Z",
  flower: "M3,13A9,9 0 0,0 12,22C12,17 7.97,13 3,13M12,5.5A2.5,2.5 0 0,1 14.5,8A2.5,2.5 0 0,1 12,10.5A2.5,2.5 0 0,1 9.5,8A2.5,2.5 0 0,1 12,5.5M5.6,10.25A2.5,2.5 0 0,0 8.1,12.75C8.63,12.75 9.12,12.58 9.5,12.31C9.5,12.37 9.5,12.43 9.5,12.5A2.5,2.5 0 0,0 12,15A2.5,2.5 0 0,0 14.5,12.5C14.5,12.43 14.5,12.37 14.5,12.31C14.88,12.58 15.37,12.75 15.9,12.75C17.28,12.75 18.4,11.63 18.4,10.25C18.4,9.25 17.81,8.4 16.97,8C17.81,7.6 18.4,6.74 18.4,5.75C18.4,4.37 17.28,3.25 15.9,3.25C15.37,3.25 14.88,3.41 14.5,3.69C14.5,3.63 14.5,3.56 14.5,3.5A2.5,2.5 0 0,0 12,1A2.5,2.5 0 0,0 9.5,3.5C9.5,3.56 9.5,3.63 9.5,3.69C9.12,3.41 8.63,3.25 8.1,3.25A2.5,2.5 0 0,0 5.6,5.75C5.6,6.74 6.19,7.6 7.03,8C6.19,8.4 5.6,9.25 5.6,10.25M12,22A9,9 0 0,0 21,13C16,13 12,17 12,22Z"
}, Mt = {
  // the XL widgets' callout rows (Matt, 9 Nov)
  advice: { fine: "We're all good here 🙂", sunblock: "Cover up with sunblock", avoidUntil: "Avoid the sun until {time}", avoidToday: "Stay out of the sun today", window: "Open the window", closed: "Keep the windows closed", rising: "Rising: fine weather ahead", falling: "Falling: unsettled ahead", steady: "Steady: little change" },
  callout: { riseTomorrow: "Sunrise tomorrow", setTomorrow: "Sunset tomorrow", dayTomorrow: "Daylight tomorrow", moonrise: "Moonrise", moonset: "Moonset", lit: "Lit", now: "Now", peak: "Peak today", hoursAgo: "3 hours ago", change: "Change", inHours: "In 3 hours" },
  now: "Now",
  today: "Today",
  tomorrow: "Tomorrow",
  back: "Back",
  nextHours: "Next hours",
  nextDays: "Next days",
  views: { strip: "Hours", bars: "Days" },
  showAs: "Show as",
  rangeRow: "{day}: low {low}, high {high}",
  humidity: "Humidity",
  high: "High",
  low: "Low",
  modes: { temperature: "Temperature", precipitation: "Rain", wind: "Wind" },
  range: "H {high}   L {low}",
  highLow: "{high} / {low}",
  noHourly: "No hourly forecast for this day",
  noRain: "No rain expected",
  sun: "Sun",
  daylightShort: "{hours}h {minutes}m daylight",
  untilSunset: "until sunset",
  untilSunrise: "until sunrise",
  moon: "Moon",
  phases: { new_moon: "New moon", waxing_crescent: "Waxing crescent", first_quarter: "First quarter", waxing_gibbous: "Waxing gibbous", full_moon: "Full moon", waning_gibbous: "Waning gibbous", last_quarter: "Last quarter", waning_crescent: "Waning crescent" },
  wind: "Wind",
  windFrom: "From {direction}",
  beaufort: "Bft",
  cardinal: { n: "N", nne: "NNE", ne: "NE", ene: "ENE", e: "E", ese: "ESE", se: "SE", sse: "SSE", s: "S", ssw: "SSW", sw: "SW", wsw: "WSW", w: "W", wnw: "WNW", nw: "NW", nnw: "NNW" },
  metrics: { humidity: "Humidity", pressure: "Pressure", uv_index: "UV index", precipitation: "Precipitation", compared_to_average: "Compared to average", visibility: "Visibility" },
  dewPoint: "Dew point {dew_point}",
  pressure: { rising: "Rising over 3 hours", falling: "Falling over 3 hours", steady: "Steady over 3 hours" },
  uvLevel: { low: "Low", moderate: "Moderate", high: "High", very_high: "Very high", extreme: "Extreme" },
  visibilityLevel: { very_poor: "Very poor", poor: "Poor", moderate: "Moderate", good: "Good", very_good: "Very good", excellent: "Excellent" },
  visibilityLandmarks: "As far as {from} is from {to}",
  walkMinutes: "A {minutes}-minute walk",
  walkHours: "A {hours}-hour walk",
  walkDay: "A day's walk",
  uvPeak: "{level} · up to {uv_index} at {time}",
  rainExpected: "{amount} in the next 24 hours",
  rainLast24h: "Last 24 hours",
  average: { above: "above the average high", below: "below the average high", same: "same as the average high" },
  highsLastDays: "Highs of the last {days} days",
  openPage: "Open the weather page",
  todayVsAverage: "Today {today} · average {average}",
  airQuality: "Air quality",
  pollen: "Pollen",
  rainRadar: "Rain radar",
  noAir: "No air quality sensor yet",
  noPollen: "No pollen sensor yet",
  rainFrom: "Rain from {time}",
  noRain12: "No rain in the next 12 hours",
  fineParticles: "fine particles",
  noLocation: "Set your home location in Home Assistant",
  radarOff: "Radar not available",
  cameraOff: "Camera not available",
  forecastTag: "forecast",
  aqLevel: { good: "Good", fair: "Fair", moderate: "Moderate", poor: "Poor", very_poor: "Very poor", extremely_poor: "Extremely poor" }
}, Xc = 7, or = 256, V1 = 3, dh = 700, j1 = 1800, Lu = 5 * Ke;
let Ps = null, ph = 0, Ri = null;
function z1() {
  return Ps && Date.now() - ph < Lu ? Promise.resolve(Ps) : Ri || (Ri = fetch("https://api.rainviewer.com/public/weather-maps.json").then((r) => r.ok ? r.json() : Promise.reject(new Error(String(r.status)))).then((r) => {
    var l, u;
    const n = (((l = r.radar) == null ? void 0 : l.past) || []).slice(-6), i = (((u = r.radar) == null ? void 0 : u.nowcast) || []).slice(0, V1);
    return Ps = { host: r.host, frames: [...n.map((b) => ({ ...b, past: !0 })), ...i] }, ph = Date.now(), Ps;
  }).finally(() => {
    Ri = null;
  }), Ri);
}
function G1(r, n, i, l) {
  const u = Xc, b = 2 ** u, m = r * Math.PI / 180, w = (n + 180) / 360 * b * or, T = (1 - Math.log(Math.tan(m) + 1 / Math.cos(m)) / Math.PI) / 2 * b * or, E = w - i / 2, S = T - l / 2, D = [];
  for (let N = Math.floor(E / or); N <= Math.floor((E + i - 1) / or); N++) for (let M = Math.floor(S / or); M <= Math.floor((S + l - 1) / or); M++)
    M < 0 || M >= b || D.push({ x: (N % b + b) % b, y: M, left: N * or - E, top: M * or - S });
  return D;
}
const $1 = {
  "clear-night": "Clear, night",
  cloudy: "Cloudy",
  exceptional: "Exceptional",
  fog: "Fog",
  hail: "Hail",
  lightning: "Lightning",
  "lightning-rainy": "Lightning, rainy",
  partlycloudy: "Partly cloudy",
  pouring: "Pouring",
  rainy: "Rainy",
  snowy: "Snowy",
  "snowy-rainy": "Snowy, rainy",
  sunny: "Sunny",
  windy: "Windy",
  "windy-variant": "Windy, cloudy"
}, U1 = ["n", "nne", "ne", "ene", "e", "ese", "se", "sse", "s", "ssw", "sw", "wsw", "w", "wnw", "nw", "nnw"], Y1 = Object.keys(Mt.phases), Z1 = { low: "var(--success-color, #43a047)", moderate: "var(--warning-color, #ffa600)", high: "var(--orange-color, #ff9800)", very_high: "var(--error-color, #db4437)", extreme: "var(--purple-color, #926bc7)" }, hh = { good: "var(--success-color, #43a047)", fair: "var(--lime-color, #cddc39)", moderate: "var(--warning-color, #ffa600)", poor: "var(--orange-color, #ff9800)", very_poor: "var(--error-color, #db4437)", extremely_poor: "var(--purple-color, #926bc7)" }, Tu = [["good", 15], ["fair", 25], ["moderate", 37.5], ["poor", 50], ["very_poor", 75], ["extremely_poor", 1 / 0]], Rs = 100, uh = "µg/m³", K1 = "weather_alerts.air_quality_pollen", Ys = ["aqi", "pm25", "pm10", "nitrogen_dioxide", "ozone"], X1 = { "m/s": 1, "km/h": 1 / 3.6, mph: 0.44704, kn: 0.514444, "ft/s": 0.3048 }, J1 = [0.5, 1.6, 3.4, 5.5, 8, 10.8, 13.9, 17.2, 20.8, 24.5, 28.5, 32.7], Q1 = { hPa: 1, mbar: 1, kPa: 10, inHg: 33.8639, mmHg: 1.33322 }, tg = { daily: 1, hourly: 2 }, Tt = (r) => String(r ?? "").replace(/[&<>"']/g, (n) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[n]), la = (r, n) => r.replace(/\{(\w+)\}/g, (i, l) => n[l] ?? ""), nr = (r) => '<svg class="wbIcon" viewBox="0 0 24 24" aria-hidden="true"><path d="' + r + '"/></svg>', fh = /* @__PURE__ */ new Map();
function Du(r) {
  let n = fh.get(r);
  if (n === void 0) {
    const i = "http://www.w3.org/2000/svg", l = document.createElementNS(i, "svg"), u = document.createElementNS(i, "path");
    l.setAttribute("viewBox", "0 0 24 24"), l.style.cssText = "position:absolute;width:24px;height:24px;visibility:hidden;pointer-events:none", u.setAttribute("d", r), l.append(u), document.body.append(l);
    const b = u.getBBox();
    l.remove();
    const m = Math.max(b.width, b.height), w = m ? 26 * 24 / m : 0, T = w / 24;
    n = m ? "width:" + w.toFixed(2) + "px;height:" + w.toFixed(2) + "px;translate:" + ((12 - b.x - b.width / 2) * T).toFixed(2) + "px " + ((12 - b.y - b.height / 2) * T).toFixed(2) + "px" : "", fh.set(r, n);
  }
  return n ? '<svg class="wbIcon" viewBox="0 0 24 24" aria-hidden="true" style="' + n + '"><path d="' + r + '"/></svg>' : nr(r);
}
const eg = () => {
  var r;
  return !!((r = window.matchMedia) != null && r.call(window, "(prefers-reduced-motion: reduce)").matches);
}, we = (r) => r != null && r !== "" && Number.isFinite(Number(r)), mh = /* @__PURE__ */ new Map(), gh = /* @__PURE__ */ new Map(), Tc = /* @__PURE__ */ new WeakMap(), ag = (r) => {
  switch (r == null ? void 0 : r.number_format) {
    case "comma_decimal":
      return ["en-US", "en"];
    case "decimal_comma":
      return ["de", "es", "it"];
    case "space_comma":
      return ["fr", "sv", "cs"];
    case "quote_decimal":
      return ["de-CH"];
    case "system":
      return;
    default:
      return r == null ? void 0 : r.language;
  }
};
function ne(r, n, i) {
  const l = Number(r);
  if (Number.isNaN(l)) return String(r);
  const u = (n == null ? void 0 : n.number_format) === "none", b = { maximumFractionDigits: 2, ...i, ...u ? { useGrouping: !1 } : {} }, m = u ? "en-US" : ag(n), w = JSON.stringify([m, b]);
  let T = mh.get(w);
  if (!T) {
    try {
      T = new Intl.NumberFormat(m, b);
    } catch {
      T = new Intl.NumberFormat(void 0, b);
    }
    mh.set(w, T);
  }
  return T.format(l);
}
const td = (r) => {
  var n;
  return ((n = r == null ? void 0 : r.locale) == null ? void 0 : n.language) || (r == null ? void 0 : r.language) || void 0;
};
function og(r) {
  if (!r) return (/* @__PURE__ */ new Date("January 1, 2023 22:00:00")).toLocaleString().includes("10");
  if (Tc.has(r)) return Tc.get(r);
  const n = r.time_format, i = n === "language" || n === "system" || !n ? (/* @__PURE__ */ new Date("January 1, 2023 22:00:00")).toLocaleString(n === "language" ? r.language : void 0).includes("10") : n === "12";
  return Tc.set(r, i), i;
}
const Eu = (r) => {
  var n, i;
  return ((n = r == null ? void 0 : r.locale) == null ? void 0 : n.time_zone) === "server" && ((i = r == null ? void 0 : r.config) != null && i.time_zone) ? r.config.time_zone : void 0;
};
function Bu(r, n) {
  const i = JSON.stringify([r, n]);
  let l = gh.get(i);
  if (!l) {
    try {
      l = new Intl.DateTimeFormat(r, n);
    } catch {
      l = new Intl.DateTimeFormat(void 0, { ...n, timeZone: void 0 });
    }
    gh.set(i, l);
  }
  return l;
}
const ra = (r, n) => Bu(td(n), { hour: "numeric", minute: "2-digit", hourCycle: og(n == null ? void 0 : n.locale) ? "h12" : "h23", timeZone: Eu(n) }).format(r), bh = (r, n) => Bu(td(n), { weekday: "short", timeZone: Eu(n) }).format(r), rg = (r, n) => r.toLocaleDateString(td(n), { weekday: "narrow" }), Ae = (r, n) => we(n) ? ne(Math.round(Number(n)), r.locale) + "°" : "–", Cr = (r) => {
  const n = new Date(r);
  return n.setHours(0, 0, 0, 0), n;
}, $n = (r, n) => r.getFullYear() === n.getFullYear() && r.getMonth() === n.getMonth() && r.getDate() === n.getDate(), va = Math.PI / 180, ng = 2440588, ig = 2451545, Zs = va * 23.4397, sg = 149598e3, lg = -0.833 * va, cg = 0.133 * va, vh = 5 * Ke, Pu = (r) => r.getTime() / Ea - 0.5 + ng - ig, Ru = (r, n) => Math.atan2(Math.sin(r) * Math.cos(Zs) - Math.tan(n) * Math.sin(Zs), Math.cos(r)), Hu = (r, n) => Math.asin(Math.sin(n) * Math.cos(Zs) + Math.cos(n) * Math.sin(Zs) * Math.sin(r)), dg = (r, n) => va * (280.16 + 360.9856235 * r) - n, pg = (r, n, i) => Math.asin(Math.sin(n) * Math.sin(i) + Math.cos(n) * Math.cos(i) * Math.cos(r));
function Ou(r) {
  const n = va * (357.5291 + 0.98560028 * r), i = va * (1.9148 * Math.sin(n) + 0.02 * Math.sin(2 * n) + 3e-4 * Math.sin(3 * n)), l = n + i + va * 102.9372 + Math.PI;
  return { ra: Ru(l, 0), dec: Hu(l, 0), dist: sg };
}
function Nu(r) {
  const n = va * (218.316 + 13.176396 * r), i = va * (134.963 + 13.064993 * r), l = va * (93.272 + 13.22935 * r), u = n + va * 6.289 * Math.sin(i), b = va * 5.128 * Math.sin(l);
  return { ra: Ru(u, b), dec: Hu(u, b), dist: 385001 - 20905 * Math.cos(i) };
}
const Iu = (r, n, i, l) => {
  const u = Pu(n), b = r(u);
  return pg(dg(u, va * -l) - b.ra, va * i, b.dec);
}, Ks = (r, n, i) => Iu(Ou, r, n, i), hg = (r, n, i) => Iu(Nu, r, n, i);
function Fu(r, n, i, l) {
  const u = {};
  let b = i.getTime(), m = r(i) - n;
  for (let w = b + vh; w <= l.getTime(); w += vh) {
    const T = r(new Date(w)) - n;
    if (m < 0 != T < 0) {
      const E = new Date(b + (w - b) * m / (m - T));
      T > 0 ? u.rise ?? (u.rise = E) : u.set ?? (u.set = E);
    }
    b = w, m = T;
  }
  return u;
}
const Wu = (r) => {
  const n = Cr(r);
  return [n, new Date(n.getTime() + Ea)];
}, ug = (r, n, i) => Fu((l) => Ks(l, n, i), lg, ...Wu(r)), fg = (r, n, i) => Fu((l) => hg(l, n, i), cg, ...Wu(r));
function Dc(r) {
  const n = Pu(r), i = Ou(n), l = Nu(n), u = Math.acos(Math.sin(i.dec) * Math.sin(l.dec) + Math.cos(i.dec) * Math.cos(l.dec) * Math.cos(i.ra - l.ra)), b = Math.atan2(i.dist * Math.sin(u), l.dist - i.dist * Math.cos(u)), m = Math.atan2(Math.cos(i.dec) * Math.sin(i.ra - l.ra), Math.sin(i.dec) * Math.cos(l.dec) - Math.cos(i.dec) * Math.sin(l.dec) * Math.cos(i.ra - l.ra));
  return { fraction: (1 + Math.cos(b)) / 2, phase: 0.5 + 0.5 * b * (m < 0 ? -1 : 1) / Math.PI };
}
const mg = (r) => {
  const n = r * 28;
  return n < 0.5 || n > 27.5 ? "new_moon" : n < 6.5 ? "waxing_crescent" : n < 7.5 ? "first_quarter" : n < 13.5 ? "waxing_gibbous" : n < 14.5 ? "full_moon" : n < 20.5 ? "waning_gibbous" : n < 21.5 ? "last_quarter" : "waning_crescent";
}, Xn = (r) => {
  const n = r == null ? void 0 : r.config;
  return n && we(n.latitude) && we(n.longitude) ? { lat: Number(n.latitude), lon: Number(n.longitude) } : null;
};
function Un(r, n) {
  var E, S, D;
  const i = Xn(r), l = i ? ug(n, i.lat, i.lon) : {}, u = (E = r == null ? void 0 : r.states) == null ? void 0 : E["sun.sun"], b = Cr(n).getTime(), m = (N) => {
    const M = N ? new Date(N) : null;
    return M && Number.isFinite(M.getTime()) && Cr(M).getTime() === b ? M : null;
  }, w = m((S = u == null ? void 0 : u.attributes) == null ? void 0 : S.next_rising), T = m((D = u == null ? void 0 : u.attributes) == null ? void 0 : D.next_setting);
  return w && (l.rise = w), T && (l.set = T), l;
}
function gg(r) {
  var l;
  const n = (l = r == null ? void 0 : r.states) == null ? void 0 : l["sun.sun"];
  if ((n == null ? void 0 : n.state) === "below_horizon" || (n == null ? void 0 : n.state) === "above_horizon") return n.state === "below_horizon";
  const i = Xn(r);
  return i ? Ks(/* @__PURE__ */ new Date(), i.lat, i.lon) < 0 : !1;
}
const fn = (r) => !!r && r.state !== "unavailable" && r.state !== "unknown", Jn = (r, n) => {
  var l;
  const i = (l = r.entities) == null ? void 0 : l[n];
  return !i || !i.hidden && !i.entity_category;
}, Ve = (r, n, i) => {
  var l, u;
  for (const b of n) {
    const m = (l = r.states) == null ? void 0 : l[b];
    if (!fn(m)) continue;
    const w = (u = m.attributes) == null ? void 0 : u[i];
    if (w != null && w !== "") return { stateObj: m, value: w };
  }
}, bg = (r, n) => n.map((i) => {
  var l;
  return (l = r.states) == null ? void 0 : l[i];
}).find(fn), vg = (r, n, i) => n.map((l) => {
  var u;
  return (u = r.states) == null ? void 0 : u[l];
}).find((l) => {
  var u;
  return fn(l) && (((u = l.attributes) == null ? void 0 : u.supported_features) == null || Number(l.attributes.supported_features) & tg[i]);
});
function _r(r, n, i) {
  var b, m, w, T;
  const l = ((m = (b = r.config) == null ? void 0 : b.unit_system) == null ? void 0 : m.length) || "", u = (n == null ? void 0 : n.attributes) || {};
  switch (i) {
    case "precipitation":
      return u.precipitation_unit || (l === "km" ? "mm" : "in");
    case "pressure":
      return u.pressure_unit || (l === "km" ? "hPa" : "inHg");
    case "wind_speed":
    case "wind_gust_speed":
      return u.wind_speed_unit || l + "/h";
    case "visibility":
      return u.visibility_unit || l;
    default:
      return u.temperature_unit || ((T = (w = r.config) == null ? void 0 : w.unit_system) == null ? void 0 : T.temperature) || "";
  }
}
function zs(r, n, i, l) {
  try {
    if (typeof r.formatEntityAttributeValueToParts == "function") {
      const [u, ...b] = r.formatEntityAttributeValueToParts(n, i, l).map((m) => m.value);
      return { number: u, unit: b.join("").trim() };
    }
  } catch {
  }
  return { number: ne(l, r.locale), unit: _r(r, n, i) };
}
function wh(r, n, i, l) {
  try {
    if (typeof r.formatEntityAttributeValue == "function") return r.formatEntityAttributeValue(n, i, l);
  } catch {
  }
  const u = zs(r, n, i, l);
  return (u.number + " " + u.unit).trim();
}
function ar(r, n) {
  var l;
  try {
    if (typeof r.formatEntityState == "function") return r.formatEntityState(n);
  } catch {
  }
  const i = (l = n.attributes) == null ? void 0 : l.unit_of_measurement;
  return $1[n.state] || (i && we(n.state) ? ne(n.state, r.locale) + " " + i : n.state);
}
function Mr(r, n) {
  var i;
  try {
    if (typeof r.formatEntityName == "function") return r.formatEntityName(n, { type: "entity" });
  } catch {
  }
  return ((i = n.attributes) == null ? void 0 : i.friendly_name) || n.entity_id;
}
const yh = (r) => r < 3 ? "low" : r < 6 ? "moderate" : r < 8 ? "high" : r < 11 ? "very_high" : "extreme", Hs = (r) => Tu.find(([, n]) => r <= n)[0];
function wg(r, n) {
  if (n === "Beaufort") return Math.round(r);
  const i = n ? X1[n] : void 0;
  if (i === void 0) return;
  const l = J1.findIndex((u) => r * i < u);
  return l === -1 ? 12 : l;
}
const xh = (r, n) => {
  const i = n ? Q1[n] : void 0;
  return i === void 0 ? void 0 : r * i;
}, kh = (r) => Object.keys(r.states || {}).find((n) => {
  var i, l;
  return n.startsWith("sensor.") && ((l = (i = r.entities) == null ? void 0 : i[n]) == null ? void 0 : l.platform) === "moon";
}), Ec = (r) => Object.values(r.states || {}).filter((n) => {
  var i, l;
  return n.entity_id.startsWith("sensor.") && ((i = n.attributes) == null ? void 0 : i.device_class) === "precipitation" && ["total", "total_increasing"].includes(((l = n.attributes) == null ? void 0 : l.state_class) ?? "") && Jn(r, n.entity_id);
}).map((n) => n.entity_id).sort()[0];
function yg(r) {
  var i;
  const n = {};
  for (const [l, u] of Object.entries(((i = r == null ? void 0 : r.core) == null ? void 0 : i.integration) ?? {})) {
    if (u && "integration_type" in u) {
      n[l] = u.categories;
      continue;
    }
    for (const [b, m] of Object.entries((u == null ? void 0 : u.integrations) ?? {})) n[b] = m == null ? void 0 : m.categories;
  }
  return n;
}
const qu = (r, n, i) => {
  var u, b, m;
  const l = (b = (u = r.entities) == null ? void 0 : u[i]) == null ? void 0 : b.platform;
  return !!l && !!((m = n[l]) != null && m.includes(K1));
};
function xg(r, n) {
  const i = /* @__PURE__ */ new Map();
  return Object.values(r.states || {}).filter((l) => {
    var u;
    return l.entity_id.startsWith("sensor.") && Ys.includes(((u = l.attributes) == null ? void 0 : u.device_class) ?? "") && Jn(r, l.entity_id) && qu(r, n, l.entity_id);
  }).sort((l, u) => l.entity_id.localeCompare(u.entity_id)).forEach((l) => {
    i.has(l.attributes.device_class) || i.set(l.attributes.device_class, l.entity_id);
  }), Ys.map((l) => i.get(l)).filter(Boolean);
}
const kg = (r, n) => Object.values(r.states || {}).filter((i) => {
  var l, u;
  return i.entity_id.startsWith("sensor.") && Jn(r, i.entity_id) && qu(r, n, i.entity_id) && (((u = (l = r.entities) == null ? void 0 : l[i.entity_id]) == null ? void 0 : u.translation_key) ?? i.entity_id).toLowerCase().includes("pollen");
}).map((i) => i.entity_id).sort();
function Mh(r, n, i) {
  const l = Math.max(n - r, 1e-6), u = i[i.length - 1], b = i.find((E) => l / E <= 4) ?? u * Math.ceil(l / (4 * u)), m = Math.floor(r / b) * b;
  let w = Math.ceil(n / b) * b;
  w === m && (w = m + b);
  const T = [];
  for (let E = m; E <= w + b / 1e3; E += b) T.push(E);
  return { min: m, max: w, ticks: T };
}
const Mg = (r, n, i) => {
  const l = (m) => [1, 3, 5].map((w) => parseInt(m.slice(w, w + 2), 16)), u = l(r), b = l(n);
  return "rgb(" + u.map((m, w) => Math.round(m + (b[w] - m) * i)).join(", ") + ")";
}, Sg = (r, n, i, l) => {
  const u = i * Math.abs(1 - 2 * l), b = l < 0.5 ? 0 : 1;
  return "M " + r + " " + (n - i) + " A " + i + " " + i + " 0 0 0 " + r + " " + (n + i) + " A " + u + " " + i + " 0 0 " + b + " " + r + " " + (n - i) + " Z";
}, ga = ({ icon: r, name: n, sub: i, visual: l, double: u, backdrop: b, cls: m, zone: w, callouts: T }) => '<div class="wbCard wbSquare' + (u ? " wbDouble" : "") + (b ? " wbHasBackdrop" : "") + (w != null ? " wbZoned" : "") + (m ? " " + m : "") + '">' + (b ? '<div class="wbBackdrop" aria-hidden="true">' + b + "</div>" : "") + '<div class="wbHead"><div class="wbChip wbPlain">' + Du(r) + '</div><div class="wbText"><span class="wbName">' + Tt(n) + "</span>" + (i ? '<span class="wbSub">' + Tt(i) + "</span>" : "") + "</div></div>" + (w != null ? '<div class="wbZone">' + w + "</div>" + (T != null && T.length ? '<div class="wbCallouts">' + T.slice(0, 3).map((E) => Array.isArray(E) ? '<span class="wbCallout"><span>' + Tt(E[0]) + "</span><span>" + Tt(E[1]) + "</span></span>" : '<span class="wbCallout wbAdvice"><span>' + Tt(E) + "</span></span>").join("") + "</div>" : "") : '<div class="wbVisual">' + l + "</div>") + "</div>", Os = (r) => '<div class="wbZoneM">' + r + "</div>", ao = (r, n) => '<div class="wbValue"><span class="wbNum">' + Tt(r) + "</span>" + (n ? '<span class="wbUnitV">' + Tt(n) + "</span>" : "") + "</div>";
function _g(r) {
  const n = r.max - r.min || 1, i = (w) => 100 - (Math.min(r.max, Math.max(r.min, w)) - r.min) / n * 100, l = (w) => w / Fi * 100 + "%", u = (w) => w.map((T) => T.t + "," + i(T.v)).join(" "), b = r.kind === "line" ? r.points : [];
  let m = '<div class="wbDayChart"><div class="wbDcSun">' + r.sun.map((w) => '<span class="wbDcSunMark" style="left:' + l(w.t) + '">' + nr(w.rise ? pe.sunsetUp : pe.sunsetDown) + Tt(w.label) + "</span>").join("") + "</div>";
  return m += '<div class="wbDcY">' + r.ticks.map((w) => '<span style="top:' + i(w) + '%">' + Tt(r.format(w)) + "</span>").join("") + "</div>", m += '<div class="wbDcPlot"><svg viewBox="0 0 ' + Fi + ' 100" preserveAspectRatio="none">' + r.night.map(([w, T]) => '<rect class="wbDcNight" x="' + w + '" y="0" width="' + (T - w) + '" height="100"></rect>').join("") + r.ticks.map((w) => '<line class="wbDcGrid" x1="0" x2="' + Fi + '" y1="' + i(w) + '" y2="' + i(w) + '" vector-effect="non-scaling-stroke"></line>').join("") + r.sun.map((w) => '<line class="wbDcSunLine" x1="' + w.t + '" x2="' + w.t + '" y1="0" y2="100" vector-effect="non-scaling-stroke"></line>').join("") + (r.past && r.past.length > 1 ? '<polyline class="wbDcPast" points="' + u(r.past) + '" vector-effect="non-scaling-stroke"></polyline>' : "") + (b.length > 1 ? '<polygon class="wbDcArea" points="' + b[0].t + ",100 " + u(b) + " " + b[b.length - 1].t + ',100"></polygon><polyline class="wbDcLine" points="' + u(b) + '" vector-effect="non-scaling-stroke"></polyline>' : "") + (r.now ? '<line class="wbDcNow" x1="' + r.now.t + '" x2="' + r.now.t + '" y1="0" y2="100" vector-effect="non-scaling-stroke"></line>' : "") + "</svg>" + (r.kind === "bars" ? r.points.filter((w) => w.v > 0).map((w) => '<i class="wbDcBar" style="left:' + l(w.t + 12) + ";width:" + l(36) + ";height:" + (100 - i(w.v)) + '%"></i>').join("") : "") + (r.now && r.kind === "line" ? '<i class="wbDcDot" style="left:' + l(r.now.t) + ";top:" + i(r.now.v) + '%"></i>' : "") + (r.peak ? '<span class="wbDcPeak" style="left:' + l(r.peak.t) + ";top:" + i(r.peak.v) + '%">' + Tt(r.peak.label) + "</span>" : "") + (r.note ? '<span class="wbDcNote">' + Tt(r.note) + "</span>" : "") + "</div>", m += '<div class="wbDcX">' + r.hours.map((w) => '<span class="' + (w.minor ? "wbMinor" : "") + '" style="left:' + l(w.t) + '">' + Tt(w.label) + "</span>").join("") + "</div></div>", m;
}
function Sh(r, n, i = 120, l = 300) {
  const m = r.map((R) => R.value), w = Math.min(...m), T = Math.max(...m), E = T - w || 1, S = (R) => R / (r.length - 1) * l, D = (R) => 18 + (1 - (R - w) / E) * (i - 18 - 18), N = r.map((R, et) => [S(et), D(R.value)]), M = N.length > 2 ? Su(N) : "M" + N.map((R) => R[0].toFixed(1) + " " + R[1].toFixed(1)).join("L"), Y = m.indexOf(T), X = m.indexOf(w), j = (R) => R === 0 ? "start" : R === r.length - 1 ? "end" : "middle";
  return '<svg class="wbChart" viewBox="0 0 ' + l + " " + i + '" aria-hidden="true">' + _u(l, 18, i - 18) + ('<path class="wbArea" d="' + M + "L" + l + " " + (i - 18) + "L0 " + (i - 18) + 'Z"></path>') + '<path class="wbLine" d="' + M + '" vector-effect="non-scaling-stroke"></path><text x="' + S(Y) + '" y="' + (D(T) - 6) + '" text-anchor="' + j(Y) + '">' + Tt(n(T)) + '</text><text x="' + S(X) + '" y="' + (D(w) + 14) + '" text-anchor="' + j(X) + '">' + Tt(n(w)) + '</text><text x="0" y="' + i + '" text-anchor="start">' + Tt(r[0].label) + '</text><text x="' + l + '" y="' + i + '" text-anchor="end">' + Tt(r[r.length - 1].label) + "</text></svg>";
}
function Cg(r, n) {
  const b = r.map((D) => D.value).concat([]), m = Math.min(...b) - 2, w = Math.max(...b) + 1, T = w - m || 1, E = 300 / r.length, S = (D) => (1 - (D - m) / T) * 104;
  return '<svg class="wbChart" viewBox="0 0 300 120" aria-hidden="true">' + r.map((D, N) => '<rect class="wbBar' + (D.now ? " wbNowBar" : "") + '" x="' + (N * E + E * 0.2) + '" y="' + S(D.value) + '" width="' + E * 0.6 + '" height="' + (104 - S(D.value)) + '" rx="6"></rect><text x="' + (N * E + E / 2) + '" y="120" text-anchor="middle">' + Tt(D.label) + "</text>").join("") + "</svg>";
}
const Ag = [
  [44.5, 40.1, 16.5, 13.2, -15, 0.7],
  [70.9, 41.2, 8.8, 8.2, 0, 0.75],
  [77.5, 56.6, 12.1, 9.3, 20, 0.7],
  [97.2, 44.5, 6.6, 5.2, 0, 0.8],
  [89.5, 67.6, 6.6, 9.9, 10, 0.55],
  [80.8, 75.3, 4.9, 4.9, 0, 0.6],
  [29.2, 59.9, 14.3, 23.1, 10, 0.45],
  [51.1, 76.4, 9.9, 7.1, -10, 0.5],
  [34.6, 78.6, 5.2, 5.2, 0, 0.6],
  [58.3, 23.7, 22, 3.8, -5, 0.4],
  [61, 53.3, 5, 4, 0, 0.55],
  [44.5, 68.7, 6, 5, 0, 0.45]
], Lg = [[60, 92, 2.2], [72, 98, 1.6], [48, 100, 1.5], [85, 88, 1.8], [38, 92, 1.3], [66, 84, 1.2], [95, 80, 1.3], [25, 40, 1.4], [82, 30, 1.3], [55, 108, 1.2]], _h = [[54.4, 95, 1.8], [44.5, 56.6, 1.5], [33.5, 56.6, 1.1], [23.7, 40.1, 1.1]], Tg = [[30, 62], [48, 48], [72, 60], [96, 82], [86, 112], [30, 108], [16, 86]];
let Dg = 0;
function Ch(r, { getHass: n, entityId: i, style: l = "bitmap", motion: u = !0, cards: b, onOpen: m, hoursWindow: w, radarSource: T } = {}) {
  var ss, Ln;
  const E = "wb" + ++Dg + "-", S = document.createElement("div");
  S.className = "wb", S.dataset.style = l;
  const D = document.createElement("div");
  D.className = "wbBento", S.appendChild(D), r.replaceChildren(S);
  const N = document.createElement("div");
  N.className = "wb wbPopup", N.dataset.style = l, N.hidden = !0;
  const M = ["aq_tile", "pollen_tile", "radar_tile"], Y = ["current", "hourly", "sun", "pollen_tile", "moon", "uv_index", "aq_tile", "humidity", "pressure", "wind", "visibility", "radar_tile", "compared_to_average", "precipitation", "air_quality"].filter((p) => !b || b.includes(p)), X = { current: "wide", hourly: "wide", compared_to_average: "double" }, j = ["sun", "moon", "uv_index", "aq_tile", "pollen_tile", "humidity", "pressure", "wind"], R = {};
  Y.forEach((p) => {
    const g = document.createElement("div");
    g.className = "wbItem", g.dataset.card = p, g.dataset.size = X[p] || "tile", g.hidden = !0, j.includes(p) && (g.dataset.xl = ""), D.appendChild(g), R[p] = { el: g, html: null };
  });
  let et = !1, rt = null, ut = 0, Q = -1, q = !1, z = null, nt = "";
  const gt = "homecore-next-view", Dt = (() => {
    try {
      return localStorage.getItem(gt);
    } catch {
      return null;
    }
  })(), dt = { graph: void 0, range: { preset: "day" }, picking: !1, openDay: void 0, opener: void 0, dayMode: "temperature", hourlyMode: "temperature", hourlyView: Dt === "bars" ? "bars" : "strip", aq: void 0 }, U = { todayHistory: void 0, rain: void 0, temperatureHistory: void 0, pressureHistory: void 0, aqHistory: void 0, categories: void 0, lastFetch: 0 };
  let Ft = /* @__PURE__ */ new Date(), K = /* @__PURE__ */ new Date();
  const it = {}, ct = {}, vt = {}, O = (p) => {
    var g;
    return ((g = vt[p]) == null ? void 0 : g.forecast) ?? [];
  }, st = (p, g) => {
    var v;
    return vt[g] ? (v = p.states) == null ? void 0 : v[vt[g].entityId] : void 0;
  };
  function pt(p) {
    const g = ct[p];
    g && (g.unsub.then((v) => {
      typeof v == "function" && v();
    }).catch(() => {
    }), delete ct[p]), vt[p] && delete vt[p];
  }
  function xt(p, g, v) {
    var P;
    if (typeof ((P = p.connection) == null ? void 0 : P.subscribeMessage) != "function") return;
    const k = { entityId: v };
    try {
      k.unsub = Promise.resolve(p.connection.subscribeMessage((V) => {
        et || ct[g] !== k || (V != null && V.forecast ? vt[g] = { entityId: v, forecast: V.forecast } : delete vt[g], qr());
      }, { type: "weather/subscribe_forecast", forecast_type: g, entity_id: v }));
    } catch (V) {
      k.unsub = Promise.reject(V);
    }
    k.unsub.catch(() => {
      ct[g] === k && delete ct[g];
    }), ct[g] = k;
  }
  function St(p, g) {
    var v;
    for (const k of ["daily", "hourly"]) {
      const P = vg(p, g, k);
      ((v = ct[k]) == null ? void 0 : v.entityId) !== (P == null ? void 0 : P.entity_id) && (pt(k), P && xt(p, k, P.entity_id));
    }
  }
  const Kt = (p, g, v, k = !1) => p.callWS({
    type: "history/history_during_period",
    start_time: v.toISOString(),
    end_time: (/* @__PURE__ */ new Date()).toISOString(),
    entity_ids: [g],
    minimal_response: k,
    no_attributes: k,
    significant_changes_only: !1
  });
  async function ee(p, g) {
    var Z, J, G;
    const v = Ve(p, g, "pressure");
    if (!v) return;
    const k = v.stateObj.entity_id, P = await Kt(p, k, new Date(Date.now() - 3 * de)), V = (G = (J = (Z = P == null ? void 0 : P[k]) == null ? void 0 : Z.find((at) => {
      var lt;
      return typeof ((lt = at.a) == null ? void 0 : lt.pressure) == "number";
    })) == null ? void 0 : J.a) == null ? void 0 : G.pressure;
    U.pressureHistory = typeof V == "number" ? { entityId: k, value: V } : void 0;
  }
  async function Me(p, g) {
    var J;
    const v = Ve(p, g, "temperature");
    if (!v) return;
    const k = v.stateObj.entity_id, P = Cr(/* @__PURE__ */ new Date()), V = await Kt(p, k, new Date(P.getTime() - N1 * Ea)), Z = /* @__PURE__ */ new Map();
    for (const G of (V == null ? void 0 : V[k]) ?? []) {
      const at = (J = G.a) == null ? void 0 : J.temperature, lt = new Date((G.lc ?? G.lu) * 1e3);
      if (typeof at != "number" || lt >= P) continue;
      const kt = lt.toDateString();
      Z.set(kt, Math.max(Z.get(kt) ?? -1 / 0, at));
    }
    U.temperatureHistory = { entityId: k, dailyHighs: [...Z.values()], days: [...Z.entries()].map(([G, at]) => ({ date: new Date(G), high: at })) };
  }
  async function ht(p) {
    const g = Ec(p);
    if (!g) return;
    const v = await p.callWS({ type: "recorder/statistic_during_period", statistic_id: g, rolling_window: { duration: { hours: 24 } } });
    U.rain = { entityId: g, change: (v == null ? void 0 : v.change) ?? void 0 };
  }
  function Dr() {
    const p = n == null ? void 0 : n();
    if (!p || et || typeof p.callWS != "function") return;
    const g = Va(p);
    U.lastFetch = Date.now(), [ee(p, g), Me(p, g), ht(p)].forEach((v) => v.then(() => qr(), () => {
    }));
  }
  async function Er() {
    const p = n == null ? void 0 : n();
    if (!p) return;
    const g = Ve(p, Va(p), "temperature");
    if (!g) return;
    const v = g.stateObj.entity_id, k = Cr(/* @__PURE__ */ new Date());
    try {
      const P = await Kt(p, v, k), V = (Z) => ((P == null ? void 0 : P[v]) ?? []).map((J) => {
        var G;
        return { time: J.lu * 1e3, value: (G = J.a) == null ? void 0 : G[Z] };
      }).filter((J) => typeof J.value == "number");
      U.todayHistory = { day: k.toDateString(), fetched: Date.now(), temperature: V("temperature"), humidity: V("humidity") }, qr();
    } catch {
    }
  }
  async function qa(p) {
    const g = n == null ? void 0 : n();
    if (g)
      try {
        const v = await Kt(g, p, new Date(Date.now() - 24 * de), !0), k = ((v == null ? void 0 : v[p]) ?? []).filter((V) => we(V.s)), P = Math.max(1, Math.ceil(k.length / 48));
        U.aqHistory = { entityId: p, points: k.filter((V, Z) => Z % P === 0).map((V) => ({ label: ra(new Date(V.lu * 1e3), g), value: Number(V.s) })) }, qr();
      } catch {
      }
  }
  function ha(p) {
    U.categories === void 0 && (U.categories = null, Promise.resolve().then(() => p.callWS({ type: "integration/descriptions" })).then((g) => {
      U.categories = yg(g);
    }, () => {
      U.categories = {};
    }).then(() => qr()));
  }
  function Va(p) {
    var v;
    const g = Object.keys(p.states || {}).filter((k) => k.startsWith("weather.") && Jn(p, k)).sort();
    return i && ((v = p.states) != null && v[i]) ? [i, ...g.filter((k) => k !== i)] : g;
  }
  const jt = (p) => U.categories ? { air: xg(p, U.categories), pollen: kg(p, U.categories) } : { air: [], pollen: [] };
  function ye(p, g, v, k) {
    if (l === "line") return '<span class="wbWx wbS' + g + ' wbLineIcon" aria-hidden="true">' + Lc(p, v || p === "clear-night") + "</span>";
    if (l === "smooth") {
      const P = wu(p, g === 90, v, E + "g-" + k);
      return '<span class="wbWx wbS' + g + " wb" + P.k[0].toUpperCase() + P.k.slice(1) + (P.night ? " wbNight" : "") + '" aria-hidden="true">' + P.svg + "</span>";
    }
    return '<span class="wbWx wbS' + g + '" aria-hidden="true"><canvas data-wb-wx="' + Tt(iu(p, v)) + '" data-size="' + g + '"></canvas></span>';
  }
  const xo = () => O("daily").filter((p) => p.templow != null).slice(0, T1);
  function io(p, g) {
    const v = new Date(g.datetime), k = /* @__PURE__ */ new Date();
    return $n(v, k) ? Mt.today : $n(v, new Date(k.getTime() + Ea)) ? Mt.tomorrow : bh(v, p);
  }
  const ji = (p, g, v) => v === 0 ? io(p, g) : bh(new Date(g.datetime), p);
  function gn(p, g) {
    var lt, kt, Ot, Ht;
    const v = bg(p, g);
    if (!v) return "";
    const k = xo(), P = dt.openDay !== void 0 ? k[dt.openDay] : void 0, V = Ve(p, g, "temperature"), Z = k[0], J = Z && $n(new Date(Z.datetime), /* @__PURE__ */ new Date()), G = ((kt = (lt = p.config) == null ? void 0 : lt.unit_system) == null ? void 0 : kt.temperature) || ((Ot = v.attributes) == null ? void 0 : Ot.temperature_unit) || "";
    let at = '<div class="wbCard wbWeather' + (P ? " wbIsOpen" : "") + '"><div class="wbClosed"' + (P ? " inert" : "") + '><div class="wbNow">' + (m ? '<button class="wbCurrent wbOpenPage" data-wb="open-page" data-wb-focus="open-page" aria-label="' + Tt(Mt.openPage) + '">' : '<div class="wbCurrent">') + ye(v.state, 90, gg(p), "now") + '<div class="wbTempBlock">' + (V && we(V.value) ? '<div class="wbTemp"><span class="wbDeg">' + Tt(ne(Math.round(Number(V.value)), p.locale)) + '</span><span class="wbUnit">' + Tt(G) + "</span></div>" : "") + '<div class="wbPlace">' + Tt(((Ht = p.config) == null ? void 0 : Ht.location_name) ?? "") + "</div></div>" + (m ? "</button>" : "</div>") + '<div class="wbCondition"><div class="wbCondName">' + Tt(ar(p, v)) + "</div>" + (J && Z.templow != null ? '<div class="wbRange">' + Tt(la(Mt.range, { high: Ae(p, Z.temperature), low: Ae(p, Z.templow) })) + "</div>" : "") + "</div></div>";
    if (at += _t(p) + Br(p), k.length) {
      const Et = J && V && we(V.value) ? Ae(p, V.value) : "", Zt = (Bt, ft, Nt) => Bt === 0 && Et ? '<span class="wbAsDay">' + Tt(ft) + '</span><span class="wbAsNow">' + Tt(Nt) + "</span>" : Tt(ft);
      at += '<div class="wbColumns" role="list">' + k.map((Bt, ft) => '<button class="wbColumn" role="listitem" data-wb="day" data-index="' + ft + '" data-wb-focus="col-' + ft + '"><span class="wbDay">' + Zt(ft, ji(p, Bt, ft), Mt.now) + "</span>" + ye(Bt.condition ?? "cloudy", 60, !1, "col" + ft) + '<span class="wbTemps"><span class="wbHi">' + Zt(ft, Ae(p, Bt.temperature), Et) + '</span><span class="wbLo">' + Tt(Ae(p, Bt.templow)) + "</span></span></button>").join("") + "</div>", at += '<div class="wbHalves" role="list">' + k.map((Bt, ft) => '<button class="wbTile" role="listitem" data-wb="day" data-index="' + ft + '" data-wb-focus="half-' + ft + '">' + ye(Bt.condition ?? "cloudy", 40, !1, "half" + ft) + '<span class="wbText"><span class="wbName">' + Tt(io(p, Bt)) + '</span><span class="wbSub">' + Tt(la(Mt.highLow, { high: Ae(p, Bt.temperature), low: Ae(p, Bt.templow) })) + "</span></span></button>").join("") + "</div>";
    }
    return at + "</div>" + (P ? bn(p, g, P) : "") + "</div>";
  }
  const No = {
    sunny: "sunny",
    "clear-night": "clear",
    partlycloudy: "partly cloudy",
    cloudy: "cloudy",
    fog: "foggy",
    rainy: "rain",
    pouring: "heavy rain",
    snowy: "snow",
    "snowy-rainy": "sleet",
    hail: "hail",
    lightning: "thunder",
    "lightning-rainy": "thunderstorms",
    windy: "windy",
    "windy-variant": "windy",
    exceptional: "unsettled"
  }, ja = {
    sunny: "clear",
    "clear-night": "clear",
    partlycloudy: "partly",
    cloudy: "cloudy",
    windy: "cloudy",
    "windy-variant": "cloudy",
    fog: "fog",
    rainy: "rain",
    pouring: "rain",
    hail: "rain",
    snowy: "snow",
    "snowy-rainy": "snow",
    lightning: "storm",
    "lightning-rainy": "storm"
  };
  function zi(p) {
    const g = Date.now(), v = O("hourly").filter((kt) => new Date(kt.datetime).getTime() > g - de).slice(0, 13);
    if (v.length < 2) return "";
    const k = (kt) => ra(new Date(kt.datetime), p), P = (kt) => No[kt.condition] || "", V = (kt) => ja[kt.condition] || kt.condition;
    let Z = P(v[0]);
    if (!Z) return "";
    let J = v[0], G = 0;
    for (const kt of v.slice(1))
      G === 2 || V(kt) === V(J) || !P(kt) || (Z += (G ? " and " : ", ") + P(kt) + " from " + k(kt), J = kt, G++);
    const at = Number(v[0].temperature), lt = v.filter((kt) => we(kt.temperature));
    if (we(at) && lt.length) {
      const kt = lt.reduce((Ht, Et) => Number(Et.temperature) < Number(Ht.temperature) ? Et : Ht), Ot = lt.reduce((Ht, Et) => Number(Et.temperature) > Number(Ht.temperature) ? Et : Ht);
      at - Number(kt.temperature) >= 3 ? Z += ", down to " + Ae(p, kt.temperature) + " by " + k(kt) : Number(Ot.temperature) - at >= 3 && (Z += ", up to " + Ae(p, Ot.temperature) + " by " + k(Ot));
    }
    return Z[0].toUpperCase() + Z.slice(1) + ".";
  }
  const _t = (p) => {
    const g = zi(p);
    return g ? '<div class="wbSummary"><p class="wbSummaryText">' + Tt(g) + "</p></div>" : "";
  };
  function Br(p) {
    const [g, v] = Bs[w == null ? void 0 : w()] || Bs.day, k = Date.now(), P = O("hourly").filter((V) => {
      const Z = new Date(V.datetime), J = Z.getHours();
      return Z.getTime() > k - de / 2 && J >= g && J < v && we(V.temperature);
    }).slice(0, 4);
    return P.length ? '<div class="wbNextHours" role="list">' + P.map((V, Z) => '<div class="wbHour" role="listitem"><span class="wbHourTime">' + Tt(ra(new Date(V.datetime), p)) + "</span>" + ye(V.condition ?? "cloudy", 40, V.is_daytime === !1, "hr" + Z) + '<span class="wbHourTemp">' + Tt(Ae(p, V.temperature)) + "</span></div>").join("") + "</div>" : "";
  }
  function Qn(p) {
    const g = p.getTime(), v = Date.now() - de;
    return O("hourly").filter((k) => {
      const P = new Date(k.datetime).getTime();
      return P >= g && P < g + Ea && P > v;
    });
  }
  function Gi(p) {
    if (!p.length) return ["temperature"];
    const g = ["temperature"];
    return p.some((v) => v.precipitation != null || v.precipitation_probability != null) && g.push("precipitation"), p.some((v) => v.humidity != null) && g.push("humidity"), g;
  }
  function bn(p, g, v) {
    const k = Cr(new Date(v.datetime)), P = Qn(k), V = Gi(P), Z = V.includes(dt.dayMode) ? dt.dayMode : "temperature", J = (G) => G === "humidity" ? Mt.humidity : Mt.modes[G];
    return '<div class="wbOpen" data-wb-open="day"><div class="wbOpenHead">' + ye(v.condition ?? "cloudy", 40, !1, "open") + '<div class="wbText"><span class="wbName">' + Tt(io(p, v)) + '</span><span class="wbSub">' + Tt(la(Mt.highLow, { high: Ae(p, v.temperature), low: Ae(p, v.templow) })) + '</span></div><button class="wbBack" title="' + Tt(Mt.back) + '" data-wb="close-day" data-wb-focus="back-day">' + nr(pe.back) + "</button></div>" + (V.length > 1 ? '<div class="wbDayTabs"><div class="wbSegments" role="group">' + V.map((G) => '<button aria-pressed="' + (G === Z) + '" data-wb="day-mode" data-mode="' + G + '" data-wb-focus="day-mode-' + G + '">' + Tt(J(G)) + "</button>").join("") + "</div></div>" : "") + '<div class="wbGraph">' + _g(Pr(p, g, k, P, Z)) + "</div></div>";
  }
  function Pr(p, g, v, k, P) {
    var ls;
    const V = v.getTime(), Z = Date.now(), J = $n(v, /* @__PURE__ */ new Date()), G = (Gt) => (Gt - V) / Ke, at = (Gt) => ra(new Date(Gt), p), lt = (Gt) => new Date(Gt.datetime).getTime(), kt = [0, 3, 6, 9, 12, 15, 18, 21].map((Gt) => ({ t: Gt * 60, label: at(V + Gt * de), minor: Gt % 6 !== 0 })), { rise: Ot, set: Ht } = Un(p, v), Et = [], Zt = [];
    Ot && (Et.push({ t: G(Ot.getTime()), label: at(Ot.getTime()), rise: !0 }), Zt.push([0, G(Ot.getTime())])), Ht && (Et.push({ t: G(Ht.getTime()), label: at(Ht.getTime()), rise: !1 }), Zt.push([G(Ht.getTime()), Fi]));
    const Bt = Xn(p);
    !Ot && !Ht && Bt && Ks(new Date(V + Ea / 2), Bt.lat, Bt.lon) < 0 && Zt.push([0, Fi]);
    const ft = J ? G(Z) : void 0, Nt = { hours: kt, sun: Et, night: Zt };
    if (!k.length && !J) return { ...Nt, kind: "line", points: [], min: 0, max: 1, ticks: [], format: String, note: Mt.noHourly };
    if (P === "precipitation") {
      const Gt = k.some((na) => na.precipitation_probability != null), Oa = k.map((na) => ({ t: G(lt(na)), v: Number((Gt ? na.precipitation_probability : na.precipitation) ?? 0) })), Na = _r(p, st(p, "hourly"), "precipitation"), Tn = Math.max(0, ...Oa.map((na) => na.v)), mi = Gt ? 100 : Mh(0, Math.max(Tn, 1), [0.5, 1, 2, 5, 10]).max, Dn = (na) => Gt ? ne(na, p.locale) + "%" : ne(na, p.locale, { maximumFractionDigits: 1 }) + " " + Na, _a = Oa.find((na) => na.v === Tn);
      return {
        ...Nt,
        kind: "bars",
        points: Oa,
        min: 0,
        max: mi,
        ticks: [0, mi / 2, mi],
        format: Dn,
        now: ft !== void 0 ? { t: ft, v: 0 } : void 0,
        peak: _a && Tn > 0 ? { t: _a.t + 30, v: _a.v, label: Dn(_a.v) } : void 0,
        note: Tn > 0 ? void 0 : Mt.noRain
      };
    }
    const Vt = P === "humidity" ? "humidity" : "temperature", Le = k.filter((Gt) => Gt[Vt] != null && (!J || lt(Gt) >= Z)).map((Gt) => ({ t: G(lt(Gt)), v: Number(Gt[Vt]) }));
    let Pt, me = [];
    if (ft !== void 0) {
      const Gt = Ve(p, g, Vt);
      Gt && we(Gt.value) && (Pt = { t: ft, v: Number(Gt.value) }, Le.unshift(Pt)), me = (((ls = U.todayHistory) == null ? void 0 : ls.day) === v.toDateString() ? U.todayHistory[Vt] : []).filter((Na) => Na.time <= Z).map((Na) => ({ t: Math.max(0, G(Na.time)), v: Na.value })), Pt && me.length && me.push(Pt);
    }
    const ve = [...me, ...Le];
    if (!ve.length) return { ...Nt, kind: "line", points: [], min: 0, max: 1, ticks: [], format: String, note: Mt.noHourly };
    const Sa = ve.map((Gt) => Gt.v), Co = Mh(Math.min(...Sa), Math.max(...Sa), Vt === "humidity" ? [5, 10, 20, 25] : [1, 2, 5, 10]);
    Vt === "humidity" && (Co.min = Math.max(0, Co.min), Co.max = Math.min(100, Co.max), Co.ticks = Co.ticks.filter((Gt) => Gt >= 0 && Gt <= 100));
    const ui = Vt === "humidity" ? (Gt) => ne(Gt, p.locale) + "%" : (Gt) => Ae(p, Gt), fi = Vt === "temperature" ? ve.reduce((Gt, Oa) => Oa.v > Gt.v ? Oa : Gt) : void 0;
    return { ...Nt, kind: "line", points: Le, past: me, ...Co, format: ui, now: Pt, peak: fi ? { ...fi, label: ui(fi.v) } : void 0 };
  }
  function Se(p) {
    const g = ["temperature"];
    return p.some((v) => v.precipitation_probability != null || v.precipitation != null) && g.push("precipitation"), p.some((v) => v.wind_speed != null) && g.push("wind"), g;
  }
  function vn(p, g, v = ih) {
    var V, Z;
    const k = O("daily"), P = [];
    for (let J = 0; J < v; J++) for (const G of [!1, !0]) {
      const at = p.getTime() + (J * 24 + (G ? 12 : 0)) * de, lt = at + 12 * de, kt = {};
      g.forEach((Ht) => {
        const Et = new Date(Ht.datetime).getTime();
        Ht.condition && Et >= at && Et < lt && (kt[Ht.condition] = (kt[Ht.condition] ?? 0) + (H1.has(Ht.condition) ? 2 : 1));
      });
      let Ot = (V = Object.entries(kt).sort((Ht, Et) => Et[1] - Ht[1])[0]) == null ? void 0 : V[0];
      if (!Ot) {
        const Ht = new Date(at).toDateString();
        Ot = ((Z = k.find((Et) => new Date(Et.datetime).toDateString() === Ht)) == null ? void 0 : Z.condition) ?? "cloudy";
      }
      P.push({ cond: G && Ot === "sunny" ? "clear-night" : Ot, night: G });
    }
    return P;
  }
  function za(p, g, v) {
    const k = st(p, "hourly"), P = g.precipitation_probability != null ? ne(g.precipitation_probability, p.locale) + "%" : "", V = g.precipitation ? ne(g.precipitation, p.locale) + " " + _r(p, k, "precipitation") : "";
    switch (v) {
      case "precipitation":
        return P ? [P, V] : [V || "–", ""];
      case "wind":
        return g.wind_speed != null ? [ne(Math.round(g.wind_speed), p.locale), _r(p, k, "wind_speed")] : ["–", ""];
      default:
        return [Ae(p, g.temperature), (g.precipitation_probability ?? 0) >= 20 ? P : ""];
    }
  }
  function oe(p, g, v) {
    const [k, P] = Bs[w == null ? void 0 : w()] || Bs.day, V = [];
    for (let Z = 0; Z < 4 && V.length < 3; Z++) {
      const J = /* @__PURE__ */ new Date();
      J.setHours(0, 0, 0, 0), J.setDate(J.getDate() + Z);
      const G = new Date(J);
      G.setHours(P, 0, 0, 0), J.setHours(k, 0, 0, 0), !(G.getTime() <= v || !g.some((at) => {
        const lt = new Date(at.datetime).getTime();
        return lt >= J.getTime() && lt <= G.getTime();
      })) && V.push({ a: J.getTime(), b: G.getTime(), label: io(p, { datetime: J.toISOString() }) });
    }
    return V;
  }
  function Io(p, g, v, k, P, V) {
    const Z = (v.b - g.a) / de, J = (ft) => ((ft - g.a) / de).toFixed(3), G = 80, at = 32, lt = [];
    for (const ft = new Date(g.a - Ea); ft.getTime() < v.b + Ea; ft.setDate(ft.getDate() + 1)) {
      const { rise: Nt, set: Vt } = Un(p, new Date(ft));
      Nt && Vt && lt.push({ rise: Nt.getTime(), set: Vt.getTime() });
    }
    const kt = (ft, Nt) => G - (G - at) * Math.sin(Math.PI * (Nt - ft.rise) / (ft.set - ft.rise)), Ot = (ft) => !lt.some((Nt) => ft >= Nt.rise && ft <= Nt.set);
    let Ht = "", Et = "", Zt = "";
    lt.forEach((ft, Nt) => {
      const Vt = [];
      for (let Pt = ft.rise; Pt <= ft.set; Pt += 15 * Ke) Vt.push(J(Pt) + "," + kt(ft, Pt).toFixed(2));
      Vt.push(J(ft.set) + "," + G), Ht += '<polyline class="wbLineArc" points="' + Vt.join(" ") + '"/>';
      const Le = lt[Nt + 1];
      Le && (Ht += '<rect class="wbLineNight" x="' + J(ft.set) + '" y="0" width="' + ((Le.rise - ft.set) / de).toFixed(3) + '" height="100"/>'), [[ft.rise, "↑"], [ft.set, "↓"]].forEach(([Pt, me]) => {
        Pt < g.a || Pt > v.b || (Et += '<line class="wbLineEdge" x1="' + J(Pt) + '" x2="' + J(Pt) + '" y1="0" y2="100"/>', Zt += '<span class="wbLineTime" style="left:' + V(Pt) + '">' + me + " " + Tt(ra(new Date(Pt), p)) + "</span>");
      });
    });
    const Bt = lt.find((ft) => P >= ft.rise && P <= ft.set);
    return '<svg class="wbLineArt" viewBox="0 0 ' + Z + ' 100" preserveAspectRatio="none" aria-hidden="true">' + Ht + Et + '<line class="wbLineHorizon" x1="0" x2="' + Z + '" y1="' + G + '" y2="' + G + '"/></svg>' + Zt + (Bt ? '<span class="wbLineNow" style="left:' + V(P) + ";top:" + kt(Bt, P) + '%">' + Lc("sunny", !1) + "</span>" : "") + k.filter((ft) => ft.entry && !ft.now).map((ft) => '<span class="wbLineGlyph' + ft.edge + '" style="left:' + V(ft.t) + '">' + Lc(ft.entry.condition ?? "cloudy", Ot(ft.t)) + "</span>").join("");
  }
  function ti(p, g) {
    delete it.hourly;
    const v = dt.hourlyView === "bars" ? "bars" : "strip", k = '<div class="wbHeader"><h2 class="wbTitle">' + Tt(v === "bars" ? Mt.nextDays : Mt.nextHours) + '</h2><div class="wbSegments wbViews" role="group" aria-label="' + Tt(Mt.showAs) + '">' + ["strip", "bars"].map((Pt) => '<button aria-pressed="' + (Pt === v) + '" data-wb="hourly-view" data-view="' + Pt + '" data-wb-focus="hourly-view-' + Pt + '">' + Tt(Mt.views[Pt]) + "</button>").join("") + "</div></div>";
    if (v === "bars") return Ba(p, g, k);
    const P = O("hourly"), V = Math.floor(Date.now() / Ke) * Ke, Z = P.filter((Pt) => new Date(Pt.datetime).getTime() > V - de);
    if (!Z.length) return "";
    const J = Se(Z), G = J.includes(dt.hourlyMode) ? dt.hourlyMode : "temperature", at = oe(p, P, V);
    if (!at.length) return "";
    const lt = at[0], kt = at[at.length - 1], Ot = (lt.b - lt.a) / de, Ht = (Pt) => "calc(var(--wb-u) * " + ((Pt - lt.a) / de).toFixed(3) + ")", Et = new Date(lt.a);
    Et.setHours(6, 0, 0, 0), Et.getTime() > lt.a && Et.setDate(Et.getDate() - 1);
    const Zt = Math.ceil((kt.b - Et.getTime()) / Ea);
    l !== "line" && (it.hourly = { segs: vn(Et, P, Zt), seed: Et.getDate(), columns: Zt });
    const Bt = (Pt) => Pt === lt.a ? " wbFirst" : Pt === kt.b ? " wbLast" : "", ft = [];
    for (let Pt = lt.a; Pt < kt.b; ) {
      const me = new Date(Pt);
      me.setHours(24, 0, 0, 0);
      const ve = Math.min(me.getTime(), kt.b);
      ft.push({ a: Pt, b: ve, label: io(p, { datetime: new Date(Pt).toISOString() }), page: at.find((Sa) => Sa.a >= Pt && Sa.a < ve) || at.find((Sa) => Sa.a < ve && Sa.b > Pt) }), Pt = ve;
    }
    const Nt = V > lt.a && V < kt.b ? Math.floor((V - lt.a) / (2 * de)) * 2 : 0, Vt = [];
    for (let Pt = lt.a; Pt <= kt.b; Pt += de) {
      const me = new Date(Pt), ve = Bt(Pt);
      !ve && me.getHours() % E1 || !ve && (Math.abs(lt.a - Pt) < 2 * de || Math.abs(kt.b - Pt) < 2 * de) || V >= lt.a && Math.abs(Pt - V) < 1.5 * de && !ve || Vt.push({ t: Pt, edge: ve, label: ra(me, p), entry: Pt >= V - de ? P.find((Sa) => new Date(Sa.datetime).getTime() === Pt) : void 0 });
    }
    V > lt.a && V < lt.b && Vt.push({ t: V, edge: V - lt.a < de ? " wbFirst" : lt.b - V < de ? " wbLast" : "", label: Mt.now, entry: Z[0], now: !0 });
    const Le = (Pt, me) => '<span class="wbMark' + Pt.edge + (Pt.now ? " wbNowMark" : "") + '" style="left:' + Ht(Pt.t) + '">' + me + "</span>";
    return '<div class="wbCard wbHc wbHourly">' + k + (J.length > 1 ? '<div class="wbTabs"><div class="wbSegments" role="group">' + J.map((Pt) => '<button aria-pressed="' + (Pt === G) + '" data-wb="hourly-mode" data-mode="' + Pt + '" data-wb-focus="hourly-mode-' + Pt + '">' + Tt(Mt.modes[Pt]) + "</button>").join("") + "</div></div>" : "") + '<div class="wbStripScroll wbPaged" tabindex="0" aria-label="' + Tt(Mt.nextHours) + '" data-span="' + Ot + '" data-start="' + Nt + '"><div class="wbStrip" style="--wb-u:calc(100cqw / ' + Ot + ");width:calc(var(--wb-u) * " + (kt.b - lt.a) / de + ')">' + // a stop every two hours (Matt, 1 Nov): a swipe settles on one, a flick runs on past several
    [...Array(Math.floor((kt.b - lt.a) / (2 * de)) + 1)].map((Pt, me) => '<i class="wbSnap" style="left:' + Ht(lt.a + me * 2 * de) + '"></i>').join("") + '<div class="wbDays">' + ft.map((Pt, me) => {
      var ve;
      return '<span class="wbDaySpan" style="width:calc(var(--wb-u) * ' + ((Pt.b - Pt.a) / de).toFixed(3) + ')"><button class="wbDayName" data-wb="hours-day" data-hours="' + (me === 0 ? Nt : ((((ve = Pt.page) == null ? void 0 : ve.a) ?? Pt.a) - lt.a) / de) + '" data-wb-focus="hours-day-' + me + '">' + Tt(Pt.label) + "</button></span>";
    }).join("") + '</div><div class="wbRow wbTimes">' + Vt.map((Pt) => Le(Pt, Tt(Pt.label))).join("") + "</div>" + (l === "line" ? '<div class="wbSky wbLineSky">' + Io(p, lt, kt, Vt, V, Ht) : '<div class="wbSky"><div class="wbSkyArt" style="left:' + Ht(Et.getTime()) + ";width:calc(var(--wb-u) * " + Zt * 24 + ')"><canvas data-wb-strip="hourly"' + (l === "smooth" ? "" : ' class="wbPixels"') + "></canvas></div>") + (V > lt.a ? '<i class="wbPast" style="width:' + Ht(Math.min(V, kt.b)) + '"></i><i class="wbNowLine" style="left:' + Ht(V) + '"></i>' : "") + ft.slice(1).map((Pt) => '<i class="wbMidnight" style="left:' + Ht(Pt.a) + '"></i>').join("") + '</div><div class="wbRow wbValues">' + Vt.map((Pt) => {
      if (!Pt.entry) return "";
      const [me, ve] = za(p, Pt.entry, G);
      return Le(Pt, '<span class="wbPrimaryV">' + Tt(me) + '</span><span class="wbSecondary">' + Tt(ve) + "</span>");
    }).join("") + "</div></div></div></div>";
  }
  function Ut(p) {
    const g = B1, v = g.findIndex(([G]) => G >= p);
    if (v <= 0) return "rgb(" + g[v < 0 ? g.length - 1 : 0][1].join(",") + ")";
    const [k, P] = g[v - 1], [V, Z] = g[v], J = (p - k) / (V - k);
    return "rgb(" + P.map((G, at) => Math.round(G + (Z[at] - G) * J)).join(",") + ")";
  }
  function Ba(p, g, v) {
    var Ht;
    const k = O("daily").filter((Et) => we(Et.templow) && we(Et.temperature)).slice(0, 7);
    if (!k.length) return "";
    const P = Math.min(...k.map((Et) => Number(Et.templow))), V = Math.max(...k.map((Et) => Number(Et.temperature))), Z = Math.max(1, V - P), J = (Et) => Math.max(0, Math.min(100, (Et - P) / Z * 100)).toFixed(2), G = /F/.test(_r(p, st(p, "daily"), "temperature")), at = (Et) => G ? (Et - 32) / 1.8 : Et, lt = "linear-gradient(90deg," + [0, 0.25, 0.5, 0.75, 1].map((Et) => Ut(at(P + Et * Z)) + " " + Et * 100 + "%").join(",") + ")", kt = (Ht = Ve(p, g, "temperature")) == null ? void 0 : Ht.value;
    return '<div class="wbCard wbHc wbHourly wbBars' + (Se(O("hourly").filter((Et) => new Date(Et.datetime).getTime() > Date.now() - de)).length > 1 ? " wbTabbed" : "") + '">' + v + '<div class="wbDayBars" role="list">' + k.map((Et, Zt) => {
      const Bt = io(p, Et), ft = $n(new Date(Et.datetime), /* @__PURE__ */ new Date()), Nt = Number(Et.templow), Vt = Number(Et.temperature);
      return '<div class="wbDayBar" role="listitem" aria-label="' + Tt(la(Mt.rangeRow, { day: Bt, low: Ae(p, Nt), high: Ae(p, Vt) })) + '"><span class="wbRangeDay">' + Tt(Bt) + "</span>" + ye(Et.condition, 40, !1, "r" + Zt) + '<span class="wbRangeLo">' + Tt(Ae(p, Nt)) + '</span><span class="wbRangeTrack"><i class="wbRangeFill" style="background:' + lt + ";clip-path:inset(0 " + (100 - J(Vt)) + "% 0 " + J(Nt) + '% round 4px)"></i>' + (ft && we(kt) ? '<i class="wbRangeNow" style="left:' + J(Number(kt)) + '%"></i>' : "") + '</span><span class="wbRangeHi">' + Tt(Ae(p, Vt)) + "</span></div>";
    }).join("") + "</div></div>";
  }
  const ei = [[-120, "#0d1530"], [-60, "#1c2550"], [-15, "#c9707a"], [30, "#f2a46a"], [60, "#b49bc8"], [90, "#5aa5e6"]], $i = [[-90, "#5aa5e6"], [-60, "#a99bd0"], [-30, "#f0a54a"], [15, "#c45a5a"], [60, "#3a2a5c"], [120, "#0d1530"]], Pa = (p, g) => {
    if (g <= p[0][0]) return p[0][1];
    for (let v = 1; v < p.length; v++) if (g <= p[v][0]) {
      const [k, P] = p[v - 1], [V, Z] = p[v];
      return Mg(P, Z, (g - k) / (V - k));
    }
    return p[p.length - 1][1];
  }, Re = (p, g, v) => {
    if (!g || !v) return ei[5][1];
    const k = (p.getTime() - v.getTime()) / Ke;
    return k >= -90 ? Pa($i, k) : Pa(ei, (p.getTime() - g.getTime()) / Ke);
  }, Ui = (p) => (p >= 60 ? Math.floor(p / 60) + "h " : "") + p % 60 + "m";
  function Rr(p) {
    const g = Ft, { rise: v, set: k } = Un(p, g), P = v && k ? Math.round((k.getTime() - v.getTime()) / Ke) : 0, V = Math.floor(P / 60), Z = P % 60, J = (Le) => Le ? ra(Le, p) : "–", G = new Date(g);
    G.setDate(G.getDate() + 1);
    const at = Un(p, G), lt = at.rise && at.set ? Math.round((at.set.getTime() - at.rise.getTime()) / Ke) : 0, kt = new Date(g);
    kt.setDate(kt.getDate() - 1);
    const Ot = !!(v && k && g >= v && g <= k), Ht = !!(v && g < v), Et = Ot ? v : Ht ? Un(p, kt).set : k, Zt = Ot ? k : Ht ? v : at.rise, Bt = Et && Zt ? Math.min(1, Math.max(0, (g.getTime() - Et.getTime()) / (Zt.getTime() - Et.getTime()))) : 0, ft = Zt ? Math.max(0, Math.round((Zt.getTime() - g.getTime()) / Ke)) : 0, Nt = Zt ? Ui(ft) : "–", Vt = Ot ? Mt.untilSunset : Mt.untilSunrise;
    return ga({
      icon: pe.sunny,
      name: Mt.sun,
      sub: P ? la(Mt.daylightShort, { hours: V, minutes: Z }) : void 0,
      cls: "wbSunTile",
      callouts: [[Mt.callout.riseTomorrow, J(at.rise)], [Mt.callout.setTomorrow, J(at.set)], ...lt ? [[Mt.callout.dayTomorrow, Math.floor(lt / 60) + "h " + lt % 60 + "m"]] : []],
      zone: '<div class="wbSunZone" style="background:' + Re(g, v, k) + '"><svg class="wbSunTrack" data-up="' + (Ot ? 1 : 0) + '" data-f="' + Bt.toFixed(4) + '" aria-hidden="true"></svg><div class="wbSunCount"><span class="wbSunLeft">' + Tt(Nt) + '</span><span class="wbSunWord">' + Tt(Vt) + '</span></div><span class="wbSunAt wbSunRise">' + Tt(J(v)) + '</span><span class="wbSunAt wbSunSet">' + Tt(J(k)) + "</span></div>" + // at M, the countdown alone (Matt, 10 Nov): M's zone has room for one line
      Os(ao(Nt, ""))
    });
  }
  const Yi = 22;
  function wn(p) {
    const g = Math.round(p.clientWidth), v = Math.round(p.clientHeight), k = Yi, P = k / 2, V = g + "x" + v + ":" + p.dataset.f + ":" + p.dataset.up;
    if (g < k * 3 || v < k * 3 || p.dataset.drawn === V) return;
    p.dataset.drawn = V;
    const Z = "M" + P + " " + (v - k) + "V" + k + "A" + P + " " + P + " 0 0 1 " + k + " " + P + "H" + (g - k) + "A" + P + " " + P + " 0 0 1 " + (g - P) + " " + k + "V" + (v - k), J = "M" + (g - P) + " " + (v - k) + "A" + P + " " + P + " 0 0 1 " + (g - k) + " " + (v - P) + "H" + k + "A" + P + " " + P + " 0 0 1 " + P + " " + (v - k), G = 16, at = 6, lt = "M" + G + " 0H" + (g - G) + "A" + G + " " + G + " 0 0 1 " + g + " " + G + "V" + (v - G) + "A" + G + " " + G + " 0 0 1 " + (g - G) + " " + v + "H" + G + "A" + G + " " + G + " 0 0 1 0 " + (v - G) + "V" + G + "A" + G + " " + G + " 0 0 1 " + G + " 0ZM" + (k + at) + " " + k + "A" + at + " " + at + " 0 0 0 " + k + " " + (k + at) + "V" + (v - k - at) + "A" + at + " " + at + " 0 0 0 " + (k + at) + " " + (v - k) + "H" + (g - k - at) + "A" + at + " " + at + " 0 0 0 " + (g - k) + " " + (v - k - at) + "V" + (k + at) + "A" + at + " " + at + " 0 0 0 " + (g - k - at) + " " + k + "Z", kt = p.dataset.up === "1", Ot = Number(p.dataset.f) || 0, Ht = "http://www.w3.org/2000/svg";
    p.setAttribute("viewBox", "0 0 " + g + " " + v);
    const Et = document.createElementNS(Ht, "path");
    Et.setAttribute("d", kt ? Z : J), p.replaceChildren(Et);
    const Zt = Et.getTotalLength(), Bt = Et.getPointAtLength(Zt * Ot), ft = kt ? Zt : 0;
    p.innerHTML = '<defs><mask id="' + E + 'sun-day"><path d="' + Z + '" fill="none" stroke="#fff" stroke-width="' + k * 2 + '"></path></mask><mask id="' + E + 'sun-done"><path d="' + Z + '" fill="none" stroke="#fff" stroke-width="' + k * 2 + '" stroke-dasharray="' + (kt ? (ft * Ot).toFixed(1) + " " + (ft + 1).toFixed(1) : "0 99999") + '"></path></mask></defs><path class="wbSunBand" fill-rule="evenodd" d="' + lt + '"></path><path class="wbSunBand wbSunDay" fill-rule="evenodd" d="' + lt + '" mask="url(#' + E + 'sun-day)"></path><path class="wbSunBand wbSunDone" fill-rule="evenodd" d="' + lt + '" mask="url(#' + E + 'sun-done)"></path><circle class="wbSunDot' + (kt ? "" : " wbSunNight") + '" cx="' + Bt.x.toFixed(1) + '" cy="' + Bt.y.toFixed(1) + '" r="' + P + '"></circle>';
  }
  const Fo = typeof ResizeObserver == "function" ? new ResizeObserver((p) => p.forEach((g) => wn(g.target))) : null;
  function dr() {
    Fo == null || Fo.disconnect(), S.querySelectorAll("svg.wbSunTrack").forEach((p) => {
      wn(p), Fo == null || Fo.observe(p);
    });
  }
  function Xs(p, g, v) {
    const k = (Z) => E + "moon-" + Z, P = p > 0.995 ? "" : '<path class="wbMoonNight" filter="url(#' + k("terminator") + ')" d="' + Sg(61, 61, 57.9, p) + '"' + (g ? ' transform="translate(122 0) scale(-1 1)"' : "") + "></path>", V = (Z, J, G, at, lt, kt) => '<filter id="' + k(Z) + '" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="' + J + '" numOctaves="' + G + '" seed="' + at + '"></feTurbulence><feColorMatrix values="0.33 0.33 0.33 0 0 0.33 0.33 0.33 0 0 0.33 0.33 0.33 0 0 0 0 0 0 1"></feColorMatrix><feComponentTransfer>' + ["R", "G", "B"].map((Ot) => "<feFunc" + Ot + ' type="linear" slope="' + lt + '" intercept="' + kt + '"></feFunc' + Ot + ">").join("") + "</feComponentTransfer></filter>";
    return '<svg class="wbMoonArt" width="122" height="122" viewBox="0 0 122 122" aria-hidden="true"><defs><radialGradient id="' + k("fill") + '" cx="0.42" cy="0.38" r="0.68"><stop offset="0" stop-color="#ECECE8"></stop><stop offset="0.7" stop-color="#D2D2CD"></stop><stop offset="1" stop-color="#ACACA7"></stop></radialGradient><clipPath id="' + k("clip") + '"><circle cx="61" cy="61" r="54.9"></circle></clipPath><filter id="' + k("soften") + '" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2.6"></feGaussianBlur></filter><filter id="' + k("glow") + '" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.2"></feGaussianBlur></filter><filter id="' + k("terminator") + '" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="1"></feGaussianBlur></filter>' + V("mottle", "0.045", 4, 3, 1.8, -0.4) + V("grain", "1.2", 2, 7, 2, -0.5) + '</defs><g clip-path="url(#' + k("clip") + ')"><circle cx="61" cy="61" r="54.9" fill="url(#' + k("fill") + ')"></circle><g' + (v ? ' transform="rotate(180 61 61)"' : "") + '><g class="wbMaria" filter="url(#' + k("soften") + ')">' + Ag.map(([Z, J, G, at, lt, kt]) => '<ellipse cx="' + Z + '" cy="' + J + '" rx="' + G + '" ry="' + at + '" fill-opacity="' + kt + '" transform="rotate(' + lt + " " + Z + " " + J + ')"></ellipse>').join("") + "</g>" + Lg.map(([Z, J, G]) => '<circle class="wbCrater" cx="' + Z + '" cy="' + J + '" r="' + G + '"></circle>').join("") + '<g class="wbRays" filter="url(#' + k("glow") + ')">' + Tg.map(([Z, J]) => '<line x1="54.4" y1="95" x2="' + Z + '" y2="' + J + '"></line>').join("") + '</g><g class="wbBrightSpots" filter="url(#' + k("glow") + ')">' + _h.map(([Z, J, G]) => '<circle cx="' + Z + '" cy="' + J + '" r="' + G * 2 + '"></circle>').join("") + "</g>" + _h.map(([Z, J, G]) => '<circle class="wbBrightCenter" cx="' + Z + '" cy="' + J + '" r="' + G + '"></circle>').join("") + '</g><rect class="wbMottle" width="122" height="122" filter="url(#' + k("mottle") + ')"></rect><rect class="wbGrain" width="122" height="122" filter="url(#' + k("grain") + ')"></rect>' + P + '</g><circle cx="61" cy="61" r="54.9" fill="none" stroke="#B4B4B4" stroke-width="0.2"></circle></svg>';
  }
  function ko(p) {
    const g = K, v = Xn(p), k = (v == null ? void 0 : v.lat) ?? 0, P = Dc(g), V = kh(p), Z = V ? p.states[V] : void 0, J = fn(Z) && Y1.includes(Z.state) ? Z.state : mg(P.phase), { rise: G, set: at } = v ? fg(g, v.lat, v.lon) : {}, lt = P.phase > 0.5 != k < 0, kt = ne(Math.round(P.fraction * 100), p.locale) + "%", Ot = G ?? at;
    return Ot && ra(Ot, p), ga({
      icon: pe.night,
      name: Mt.moon,
      sub: Mt.phases[J],
      callouts: [...G ? [[Mt.callout.moonrise, ra(G, p)]] : [], ...at ? [[Mt.callout.moonset, ra(at, p)]] : [], [Mt.callout.lit, kt]],
      // at M, how much of it is lit (Matt, 10 Nov)
      zone: '<div class="wbMoonBox">' + Xs(P.fraction, lt, k < 0) + "</div>" + Os(ao(ne(Math.round(P.fraction * 100), p.locale), "%"))
    });
  }
  function He(p, g) {
    var Et;
    const v = Ve(p, g, "wind_speed");
    if (!v || !we(v.value)) return "";
    const k = Ve(p, g, "wind_gust_speed"), P = Ve(p, g, "wind_bearing"), V = P && we(P.value) ? Number(P.value) : void 0, Z = wg(Number(v.value), (Et = v.stateObj.attributes) == null ? void 0 : Et.wind_speed_unit), J = zs(p, v.stateObj, "wind_speed", v.value), G = V !== void 0 ? Mt.cardinal[U1[((V + 11.25) / 22.5 | 0) % 16]] : void 0, at = k ? wh(p, k.stateObj, "wind_gust_speed", k.value) : void 0, lt = [G ? la(Mt.windFrom, { direction: G }) : void 0, Z !== void 0 ? Z + " " + Mt.beaufort : void 0].filter(Boolean).join(" · ") || at, kt = (Zt, Bt) => {
      const ft = (Zt - 90) * Math.PI / 180;
      return [100 + Bt * Math.cos(ft), 100 + Bt * Math.sin(ft)];
    }, Ot = Array.from({ length: 36 }, (Zt, Bt) => Bt * 10).map((Zt) => {
      const Bt = Zt % 90 === 0, [ft, Nt] = kt(Zt, 97), [Vt, Le] = kt(Zt, Bt ? 83 : 89);
      return '<line class="wbTick' + (Bt ? " wbMajor" : "") + '" x1="' + ft + '" y1="' + Nt + '" x2="' + Vt + '" y2="' + Le + '"></line>';
    }).join(""), Ht = [["n", 0], ["e", 90], ["s", 180], ["w", 270]].map(([Zt, Bt]) => {
      const [ft, Nt] = kt(Bt, 64);
      return '<text class="wbLetter' + (Zt === "n" ? " wbNorth" : "") + '" x="' + ft + '" y="' + Nt + '">' + Tt(Mt.cardinal[Zt]) + "</text>";
    }).join("");
    return ga({ icon: pe.windy, name: Mt.wind, sub: lt, cls: "wbWind", visual: '<svg viewBox="0 0 200 200" aria-hidden="true">' + Ot + Ht + (V !== void 0 ? '<path class="wbMarker" transform="rotate(' + V + ' 100 100)" d="M 100 24 L 91 5 L 109 5 Z"></path>' : "") + '<circle class="wbDisc" cx="100" cy="100" r="46"></circle><text class="wbSpeed" x="100" y="102">' + Tt(J.number) + '</text><text class="wbSpeedUnit" x="100" y="124">' + Tt(J.unit) + "</text></svg>" });
  }
  const ai = (p, g) => {
    if (p < 3) return Mt.advice.fine;
    if (p < 8) return Mt.advice.sunblock;
    const v = Date.now(), k = O("hourly").find((P) => P.uv_index != null && new Date(P.datetime).getTime() > v && P.uv_index < 6);
    return k && new Date(k.datetime).toDateString() === (/* @__PURE__ */ new Date()).toDateString() ? la(Mt.advice.avoidUntil, { time: ra(new Date(k.datetime), g) }) : Mt.advice.avoidToday;
  };
  function Zi(p, g) {
    const v = Ve(p, g, "uv_index");
    if (!v || !we(v.value)) return "";
    const k = Number(v.value), P = Mt.uvLevel[yh(k)], V = /* @__PURE__ */ new Date();
    V.setHours(23, 59, 59, 999);
    const Z = O("hourly").filter((lt) => lt.uv_index != null && new Date(lt.datetime) > /* @__PURE__ */ new Date() && new Date(lt.datetime) <= V).reduce((lt, kt) => !lt || kt.uv_index > lt.uv ? { uv: kt.uv_index, time: new Date(kt.datetime) } : lt, void 0), J = Z1[yh(k)], G = 216 * Math.min(1, Math.max(0.08, 0.4 + (k - 4.5) * (0.5 / 5.5))), at = '<svg class="wbUvArt" viewBox="0 0 216 198" preserveAspectRatio="xMinYMin slice" aria-hidden="true"><defs><radialGradient id="' + E + 'uv-sun" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="' + G.toFixed(1) + '"><stop offset="0" style="stop-color:color-mix(in srgb, ' + J + ' 28%, #fff6dd)"></stop><stop offset=".62" style="stop-color:color-mix(in srgb, ' + J + ' 62%, #fff6dd)"></stop><stop offset="1" style="stop-color:' + J + '"></stop></radialGradient></defs><circle class="wbUvSun" cx="0" cy="0" r="' + G.toFixed(1) + '" fill="url(#' + E + 'uv-sun)"></circle></svg><div class="wbUvBig"><span class="wbUvNum">' + Tt(ne(Math.round(k), p.locale)) + '</span><span class="wbUvWord">' + Tt(P) + "</span></div>" + Os(ao(ne(Math.round(k), p.locale), ""));
    return ga({
      icon: pe.sunnyAlert,
      name: Mt.metrics.uv_index,
      sub: Z && Z.uv > k ? la(Mt.uvPeak, { level: P, uv_index: ne(Math.round(Z.uv), p.locale), time: ra(Z.time, p) }) : P,
      zone: at,
      cls: "wbUv",
      callouts: [ai(k, p), [Mt.callout.now, ne(Math.round(k), p.locale) + " · " + P], [Mt.callout.peak, Z && Z.uv > k ? ne(Math.round(Z.uv), p.locale) + " at " + ra(Z.time, p) : Mt.callout.now]]
    });
  }
  function oi(p) {
    const g = O("daily")[0], v = U.temperatureHistory;
    if (!g || new Date(g.datetime).toDateString() !== (/* @__PURE__ */ new Date()).toDateString() || !we(g.temperature) || !v || v.dailyHighs.length < I1) return "";
    const k = Number(g.temperature), P = v.dailyHighs.reduce((Bt, ft) => Bt + ft, 0) / v.dailyHighs.length, V = Math.round(k - P) || 0, Z = V > 0 ? "above" : V < 0 ? "below" : "same", J = [...v.days, { date: /* @__PURE__ */ new Date(), high: k, today: !0 }], G = J.map((Bt) => Bt.high).concat(P), at = Math.min(...G) - 1, lt = Math.max(...G) + 1, kt = (Bt) => (1 - (Bt - at) / (lt - at)) * 100, Ot = (Bt) => (Bt + 0.5) / J.length * 100, Ht = J.map((Bt, ft) => [Ot(ft), kt(Bt.high)]), Et = Ht.map(([Bt, ft], Nt) => (Nt ? "L" : "M") + Bt.toFixed(2) + " " + ft.toFixed(2)).join(""), Zt = '<div class="wbCompareBars wbTrend" aria-hidden="true"><div class="wbTrendPlot"><svg viewBox="0 0 100 100" preserveAspectRatio="none"><defs><linearGradient id="' + E + 'trend" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--primary)" stop-opacity=".28"></stop><stop offset="1" style="stop-color:var(--primary)" stop-opacity="0"></stop></linearGradient></defs><path class="wbTrendArea" d="' + Et + "L" + Ht[Ht.length - 1][0].toFixed(2) + " 100L" + Ht[0][0].toFixed(2) + ' 100Z" fill="url(#' + E + 'trend)"></path><line class="wbAvgLine" x1="0" x2="100" y1="' + kt(P).toFixed(2) + '" y2="' + kt(P).toFixed(2) + '" vector-effect="non-scaling-stroke"></line><path class="wbTrendLine" d="' + Et + '" vector-effect="non-scaling-stroke"></path></svg><span class="wbTrendAvg" style="top:' + kt(P).toFixed(2) + '%">' + Tt(Ae(p, P)) + "</span>" + J.map((Bt, ft) => {
      const Nt = Bt.today ? " wbToday" : "", Vt = "left:" + Ot(ft).toFixed(2) + "%;top:" + kt(Bt.high).toFixed(2) + "%";
      return '<i class="wbTrendDot' + Nt + '" style="' + Vt + '"></i><span class="wbAvgValue' + Nt + '" style="' + Vt + '">' + Tt(Ae(p, Bt.high)) + "</span>";
    }).join("") + '</div><div class="wbTrendDays">' + J.map((Bt, ft) => '<span class="wbAvgDay' + (Bt.today ? " wbToday" : "") + '" style="left:' + Ot(ft).toFixed(2) + '%">' + Tt(rg(Bt.date, p)) + "</span>").join("") + "</div></div>";
    return ga({
      icon: pe.chartLine,
      name: Mt.metrics.compared_to_average,
      double: !0,
      sub: la(Mt.highsLastDays, { days: v.days.length }),
      visual: '<div class="wbCompare"><div class="wbCompareText"><div class="wbCompareNumber">' + (V > 0 ? "+" : "") + Tt(Ae(p, V)) + '</div><div class="wbCompareWords">' + Tt(Mt.average[Z]) + '</div><div class="wbCompareTemps">' + Tt(la(Mt.todayVsAverage, { today: Ae(p, k), average: Ae(p, P) })) + "</div></div>" + Zt + "</div>"
    });
  }
  function Js(p, g) {
    const v = Ve(p, g, "humidity");
    if (!v || !we(v.value)) return "";
    const k = Ve(p, g, "dew_point"), P = Math.max(0, Math.min(100, Number(v.value)));
    return ga({
      icon: pe.waterPercent,
      name: Mt.metrics.humidity,
      sub: k && we(k.value) ? la(Mt.dewPoint, { dew_point: Ae(p, k.value) }) : void 0,
      backdrop: '<div class="wbWater" style="height:' + P + '%"><div class="wbMist"></div><div class="wbBody"></div><div class="wbHaze wbOne"></div><div class="wbHaze wbTwo"></div></div>',
      visual: '<div class="wbWaterValue">' + ao(ne(Math.round(Number(v.value)), p.locale), "%") + "</div>"
    });
  }
  function Ki(p, g) {
    var Bt, ft, Nt;
    const v = Ve(p, g, "pressure");
    if (!v || !we(v.value)) return "";
    const k = Number(v.value), P = (Bt = v.stateObj.attributes) == null ? void 0 : Bt.pressure_unit, V = xh(k, P), Z = ((ft = U.pressureHistory) == null ? void 0 : ft.entityId) === v.stateObj.entity_id ? xh(U.pressureHistory.value, P) : void 0;
    let J;
    if (V !== void 0 && Z !== void 0) {
      const Vt = V - Z;
      J = Vt >= ch ? "rising" : Vt <= -ch ? "falling" : "steady";
    }
    const G = zs(p, v.stateObj, "pressure", Math.round(k)), at = v.stateObj, lt = (Vt) => P === "inHg" ? Math.round(Vt * 100) / 100 : Math.round(Vt), kt = (Vt) => wh(p, at, "pressure", lt(Vt)), Ot = Z !== void 0 ? U.pressureHistory.value : void 0, Ht = Ot !== void 0 ? lt(k - Ot) : void 0, Et = (Nt = at.entity_id) != null && Nt.startsWith("weather.") ? O("hourly").find((Vt) => we(Vt.pressure) && new Date(Vt.datetime).getTime() >= Date.now() + 3 * de - 30 * Ke) : void 0, Zt = [
      ...J ? [Mt.advice[J]] : [],
      ...Ot !== void 0 ? [[Mt.callout.hoursAgo, kt(Ot)], [Mt.callout.change, (Ht > 0 ? "+" : Ht < 0 ? "−" : "") + kt(Math.abs(Ht))]] : [],
      ...Et ? [[Mt.callout.inHours, kt(Number(Et.pressure))]] : []
    ];
    return ga({
      icon: pe.gauge,
      name: Mt.metrics.pressure,
      sub: J ? Mt.pressure[J] : void 0,
      cls: "wbPressure",
      callouts: Zt,
      zone: '<div class="wbTapeRow"><div class="wbTapeValue">' + ao(G.number) + '<span class="wbTapeUnit">' + Tt(G.unit) + "</span></div>" + (V !== void 0 ? Yt(p, V) : "") + "</div>"
    });
  }
  function Yt(p, g) {
    const P = Math.floor(g) - 11;
    return '<svg class="wbTape" viewBox="0 0 76 200" preserveAspectRatio="xMaxYMid meet" aria-hidden="true">' + Array.from({ length: 24 }, (V, Z) => P + Z).map((V) => {
      const Z = 100 - (V - g) * 9;
      if (Z < 22 || Z > 178) return "";
      const J = V % 5 === 0;
      return '<g opacity="' + Math.max(0.15, 1 - Math.abs(Z - 100) / 100) + '"><line class="wbTapeTick" x1="' + (J ? 2 : 8) + '" x2="26" y1="' + Z + '" y2="' + Z + '"></line>' + (J ? '<text class="wbTapeLabel" x="33" y="' + Z + '">' + Tt(ne(V, p.locale, { useGrouping: !1 })) + "</text>" : "") + "</g>";
    }).join("") + '<text class="wbTapeEnd" x="14" y="8">' + Tt(Mt.high) + '</text><text class="wbTapeEnd" x="14" y="192">' + Tt(Mt.low) + '</text><line class="wbTapeMarker" x1="0" x2="30" y1="100" y2="100"></line></svg>';
  }
  function wt(p) {
    var G, at;
    const g = Ec(p), v = g ? p.states[g] : void 0;
    if (!v || ((G = U.rain) == null ? void 0 : G.entityId) !== g || !we(U.rain.change)) return "";
    const k = ((at = v.attributes) == null ? void 0 : at.unit_of_measurement) ?? "", P = st(p, "hourly"), V = Date.now() + Ea, Z = O("hourly").filter((lt) => lt.precipitation != null && new Date(lt.datetime).getTime() <= V), J = Z.reduce((lt, kt) => lt + Number(kt.precipitation), 0);
    return ga({
      icon: pe.rainy,
      name: Mt.metrics.precipitation,
      sub: P && Z.length ? la(Mt.rainExpected, { amount: ne(J, p.locale, { maximumFractionDigits: 1 }) + " " + _r(p, P, "precipitation") }) : Mt.rainLast24h,
      visual: ao(ne(U.rain.change, p.locale, { maximumFractionDigits: 1 }), k) + (Z.length > 1 ? Cg(Z.map((lt) => ({ label: "", value: Number(lt.precipitation) }))) : "")
    });
  }
  function xe(p, g) {
    const v = Ve(p, g, "visibility");
    if (!v || !we(v.value)) return "";
    const k = zs(p, v.stateObj, "visibility", v.value), P = b1(Number(v.value), _r(p, v.stateObj, "visibility"));
    return ga({
      icon: pe.eyeOutline,
      name: Mt.metrics.visibility,
      sub: Mt.visibilityLevel[v1(P)],
      visual: '<div class="wbSea"><canvas class="wbSeaArt" data-wb-sea="' + P + '" aria-hidden="true"></canvas><div class="wbSeaFact">' + Tt($t(p, P)) + '</div><div class="wbSeaValue">' + ao(k.number, k.unit) + "</div></div>"
    });
  }
  function $t(p, g) {
    var V;
    const v = g1((V = p.config) == null ? void 0 : V.country, g);
    if (v) return la(Mt.visibilityLandmarks, { from: v.from, to: v.to });
    const k = g / q1 * 60;
    if (k < 60) {
      const Z = k < 5 ? Math.max(1, Math.round(k)) : 5 * Math.round(k / 5);
      if (Z < 60) return la(Mt.walkMinutes, { minutes: ne(Z, p.locale) });
    }
    const P = Math.max(1, Math.round(k / 30) / 2);
    return P < 8 ? la(Mt.walkHours, { hours: ne(P, p.locale) }) : Mt.walkDay;
  }
  function ze(p) {
    U.categories === void 0 && ha(p);
    const g = jt(p), v = (G) => G.map((at) => p.states[at]).filter(fn), k = v(g.air), P = v(g.pollen);
    if (!k.length && !P.length) return "";
    const V = [...k, ...P], Z = (G) => P.includes(G) ? pe.flower : pe.airFilter, J = V.find((G) => G.entity_id === dt.aq);
    return J ? so(p, J, Z(J)) : '<div class="wbCard wbHc wbAq"><div class="wbHeader"><h2 class="wbTitle">' + Tt(Mt.airQuality) + '</h2></div><div class="wbAqTiles">' + V.map((G) => '<button class="wbTile" data-wb="aq-open" data-entity="' + Tt(G.entity_id) + '"><span class="wbChip">' + nr(Z(G)) + '</span><span class="wbText"><span class="wbName">' + Tt(Mr(p, G)) + '</span><span class="wbSub">' + Tt(ar(p, G)) + "</span></span></button>").join("") + "</div></div>";
  }
  function so(p, g, v) {
    var lt, kt, Ot;
    const k = ((lt = g.attributes) == null ? void 0 : lt.unit_of_measurement) ?? "", P = ((kt = g.attributes) == null ? void 0 : kt.device_class) === "pm25" && k === uh && we(g.state), V = Number(g.state), Z = P ? Hs(V) : void 0, J = ((Ot = U.aqHistory) == null ? void 0 : Ot.entityId) === g.entity_id ? U.aqHistory.points : void 0, G = (Ht) => Math.min(100, Math.max(0, Ht / Rs * 100));
    let at;
    if (J && J.length > 1) at = Sh(J, (Ht) => (ne(Ht, p.locale, { maximumFractionDigits: 1 }) + " " + k).trim());
    else if (Z) {
      let Ht = 0;
      const Et = Tu.map(([Zt, Bt]) => {
        const ft = G(Math.min(Bt, Rs)), Nt = hh[Zt] + " " + Ht + "% " + ft + "%";
        return Ht = ft, Nt;
      });
      at = '<div class="wbScale" role="meter" aria-label="' + Tt(Mt.fineParticles) + '" aria-valuemin="0" aria-valuemax="' + Rs + '" aria-valuenow="' + V + '" style="background:linear-gradient(to right, ' + Et.join(", ") + ')"><i style="left:' + G(V) + '%"></i></div><div class="wbGraphNote"><span>0</span><span>' + Rs + " " + uh + "</span></div>";
    } else at = '<span class="wbGraphNote"><span>' + Tt(ar(p, g)) + "</span></span>";
    return '<div class="wbCard wbHc wbAq wbAqOpen"><div class="wbOpen"><div class="wbOpenHead"><span class="wbChip">' + nr(v) + '</span><span class="wbText"><span class="wbName">' + Tt(Mr(p, g)) + '</span><span class="wbSub">' + Tt(ar(p, g)) + (Z ? " · " + Tt(Mt.aqLevel[Z]) : "") + '</span></span><button class="wbBack" title="' + Tt(Mt.back) + '" data-wb="aq-close">' + nr(pe.back) + '</button></div><div class="wbGraph">' + at + "</div></div></div>";
  }
  const Hr = { good: "Good", fair: "Fair", moderate: "Moderate", poor: "Poor", very_poor: "Very poor", extremely_poor: "Extremely poor" }, Qs = (p) => p <= 50 ? "Good" : p <= 100 ? "Moderate" : p <= 150 ? "Unhealthy for some" : p <= 200 ? "Unhealthy" : p <= 300 ? "Very unhealthy" : "Hazardous";
  function lo(p) {
    const g = /* @__PURE__ */ new Map();
    return Object.values(p.states || {}).filter((v) => {
      var k;
      return v.entity_id.startsWith("sensor.") && Ys.includes(((k = v.attributes) == null ? void 0 : k.device_class) ?? "") && fn(v) && Jn(p, v.entity_id);
    }).sort((v, k) => v.entity_id.localeCompare(k.entity_id)).forEach((v) => {
      g.has(v.attributes.device_class) || g.set(v.attributes.device_class, v);
    }), Ys.map((v) => g.get(v)).filter(Boolean);
  }
  const yn = (p) => Object.values(p.states || {}).filter((g) => {
    var v, k;
    return g.entity_id.startsWith("sensor.") && fn(g) && Jn(p, g.entity_id) && (((k = (v = p.entities) == null ? void 0 : v[g.entity_id]) == null ? void 0 : k.translation_key) ?? g.entity_id).toLowerCase().includes("pollen");
  }), Xi = ["none", "very_low", "low", "moderate", "high", "very_high"], pr = (p) => we(p.state) ? Number(p.state) : Xi.indexOf(String(p.state).toLowerCase().replace(/ /g, "_")), ya = (p) => {
    const g = String(p).replace(/_/g, " ");
    return g[0].toUpperCase() + g.slice(1);
  }, ri = (p, g, v) => {
    const k = v ? p === "aqi" ? g <= 50 ? "good" : g <= 100 ? "moderate" : "poor" : p === "pm25" ? Hs(g) : null : null;
    return k === "good" || k === "fair" ? Mt.advice.window : k === "moderate" || k === null ? Mt.advice.fine : Mt.advice.closed;
  }, tl = ["good", "fair", "moderate", "poor", "very_poor", "extremely_poor"], Or = (p) => tl[p <= 50 ? 0 : p <= 100 ? 1 : p <= 150 ? 2 : p <= 200 ? 3 : p <= 300 ? 4 : 5], hr = "M43 43q1 8 0 10M77 42q1 8 -1 10", Nr = {
    good: [hr, "M34 69Q61 98 86 67"],
    fair: [hr, "M40 74Q61 89 81 72"],
    moderate: [hr, "M41 79Q60 76 80 81"],
    poor: [hr, "M41 85Q60 73 80 86"],
    very_poor: ["M36 38l13 5M84 37l-13 5M43 48q1 7 0 9M77 47q1 7 -1 9", "M37 90Q60 64 84 89"],
    extremely_poor: ["M37 41l12 11M49 41l-12 11M71 40l12 11M83 40l-12 11", "M36 84q6 -8 12 0t12 0t12 0t12 0"]
  }, Ji = (p) => '<svg class="wbAqFace" viewBox="0 0 120 120" aria-hidden="true"><path d="M60 9C89 8 112 32 110 61C109 90 87 112 58 111C30 110 9 88 10 59C11 31 33 10 63 12"></path><path class="wbAqEyes" d="' + Nr[p][0] + '"></path><path d="' + Nr[p][1] + '"></path></svg>';
  function el(p) {
    const g = lo(p), v = g[0];
    if (!v) return ga({ icon: pe.airFilter, name: Mt.airQuality, sub: Mt.noAir, visual: ao("–", ""), cls: "wbBase" });
    const k = v.attributes.device_class, P = Number(v.state), V = we(v.state), Z = k === "aqi" && V ? Qs(P) : k === "pm25" && V ? Hr[Hs(P)] : ar(p, v), J = V ? ne(Math.round(P), p.locale) : String(v.state), G = k === "aqi" ? "AQI" : v.attributes.unit_of_measurement || "", at = V && k === "aqi" ? Or(P) : V && k === "pm25" ? Hs(P) : null;
    return ga(at ? {
      icon: pe.airFilter,
      name: Mt.airQuality,
      sub: Z,
      cls: "wbAqSmile",
      zone: '<div class="wbAqFill" style="background:' + hh[at] + '">' + Ji(at) + '<div class="wbAqBig"><span class="wbAqNum">' + Tt(J) + "</span>" + (G ? '<span class="wbAqUnit">' + Tt(G) + "</span>" : "") + "</div></div>" + Os(ao(J, G)),
      callouts: [ri(k, P, V), ...g.slice(1, 3).map((lt) => [Mr(p, lt), ar(p, lt)])]
    } : {
      icon: pe.airFilter,
      name: Mt.airQuality,
      sub: Z,
      cls: "wbBase",
      zone: ao(J, G),
      callouts: [ri(k, P, V), ...g.slice(1, 3).map((lt) => [Mr(p, lt), ar(p, lt)])]
    });
  }
  const al = [
    ["wbSeed", '<svg viewBox="0 0 22 30" aria-hidden="true"><path d="M11 28V11" fill="none" stroke="currentColor" stroke-width="1"></path><path d="M11 11L3 6M11 11L5 2.5M11 11L8.5 1M11 11L13.5 1M11 11L17 2.5M11 11L19 6" fill="none" stroke="currentColor" stroke-width=".8" stroke-linecap="round"></path><circle cx="11" cy="28.5" r="1.4" fill="currentColor"></circle></svg>'],
    ["wbGrain", '<svg viewBox="0 0 12 12" aria-hidden="true"><circle cx="6" cy="6" r="3.3" fill="currentColor"></circle><path d="M6 1.2v1.4M6 9.4v1.4M1.2 6h1.4M9.4 6h1.4M2.6 2.6l1 1M8.4 8.4l1 1M2.6 9.4l1-1M8.4 3.6l1-1" stroke="currentColor" stroke-width=".9" stroke-linecap="round"></path></svg>'],
    ["wbStem", '<svg viewBox="0 0 10 30" aria-hidden="true"><path d="M5 29Q3.6 18 5 8" fill="none" stroke="currentColor" stroke-width="1"></path><ellipse cx="5" cy="6" rx="2.3" ry="4.6" fill="currentColor"></ellipse></svg>']
  ], Mo = (p) => {
    const g = [1, 3, 5, 7, 10, 13][Math.max(0, Math.min(5, Number.isFinite(p) ? Math.round(p) : 0))];
    return '<div class="wbPollenAir" aria-hidden="true">' + Array.from({ length: g }, (v, k) => {
      const [P, V] = al[k % 3], Z = 10 + k * 7 % 9, J = 2.6 + k * 5 % 4 * 0.4;
      return '<span class="wbFloat ' + P + '" style="top:' + (4 + k * 37 % 52) + "%;--x:" + (k * 29 % 90 + 4) + "%;--s:" + (0.8 + k * 13 % 5 / 10).toFixed(1) + ";animation-duration:" + Z + "s;animation-delay:-" + (k * 2.3 % Z).toFixed(1) + 's"><span class="wbPush"><span class="wbBob" style="animation-duration:' + J.toFixed(1) + "s;animation-delay:-" + (k * 0.7 % J).toFixed(1) + 's">' + V + "</span></span></span>";
    }).join("") + "</div>";
  };
  function ol(p) {
    const g = yn(p).sort((P, V) => pr(V) - pr(P));
    if (!g.length) return ga({ icon: pe.flower, name: Mt.pollen, sub: Mt.noPollen, visual: ao("–", ""), cls: "wbBase" });
    const v = g[0], k = (P) => we(P.state) ? ar(p, P) : ya(P.state);
    return ga({
      icon: pe.flower,
      name: Mt.pollen,
      sub: Mr(p, v) + " · " + k(v),
      cls: "wbBase wbPollen",
      zone: Mo(pr(v)) + ao(k(v), ""),
      callouts: g.slice(0, 3).map((P) => [Mr(p, P), k(P)])
    });
  }
  function ur(p) {
    var J;
    const g = Date.now(), v = O("hourly").filter((G) => {
      const at = new Date(G.datetime).getTime();
      return at > g - de && at < g + 12 * de;
    }), k = v.find((G) => (G.precipitation_probability ?? 0) >= 50 || (G.precipitation ?? 0) >= 0.2), P = k ? la(Mt.rainFrom, { time: ra(new Date(Math.max(g, new Date(k.datetime).getTime())), p) }) : v.length ? Mt.noRain12 : void 0, V = (T == null ? void 0 : T()) || "rainviewer";
    let Z;
    if (V.startsWith("camera:")) {
      const G = p.states[V.slice(7)], at = G && G.state !== "unavailable" && ((J = G.attributes) == null ? void 0 : J.entity_picture);
      Z = at ? '<div class="wbRadar wbRadarCam" aria-hidden="true"><img class="wbRadarImg" src="' + Tt(at) + '" data-src="' + Tt(at) + '" alt=""></div>' : '<div class="wbRadar" aria-hidden="true"><span class="wbRadarNote">' + Tt(Mt.cameraOff) + "</span></div>";
    } else {
      const G = Xn(p);
      Z = G ? '<div class="wbRadar wbRadarMap" aria-hidden="true" data-lat="' + G.lat + '" data-lon="' + G.lon + '"><i class="wbRadarHome"></i></div>' : '<div class="wbRadar" aria-hidden="true"><i class="wbRadarRing"></i><i class="wbRadarHome"></i><span class="wbRadarNote">' + Tt(Mt.noLocation) + "</span></div>";
    }
    return ga({ icon: pe.radar, name: Mt.rainRadar, sub: P, cls: "wbBase wbRadarTile", visual: Z });
  }
  const Wo = {
    current: gn,
    hourly: ti,
    sun: Rr,
    moon: ko,
    wind: He,
    uv_index: Zi,
    compared_to_average: oi,
    humidity: Js,
    pressure: Ki,
    precipitation: wt,
    visibility: xe,
    air_quality: ze,
    aq_tile: el,
    pollen_tile: ol,
    radar_tile: ur
  }, So = [["day", "Last 24 hours", 1], ["week", "Last 7 days", 7], ["month", "Last 30 days", 30]], xa = (p, g) => {
    var v;
    return g.toLocaleDateString((v = p.locale) == null ? void 0 : v.language, { day: "numeric", month: "short" });
  }, ni = (p) => {
    const g = new Date(p);
    return g.setMinutes(g.getMinutes() - g.getTimezoneOffset()), g.toISOString().slice(0, 10);
  }, ka = () => {
    const p = dt.range, g = Date.now();
    if (p.preset !== "custom") {
      const P = So.find(([V]) => V === p.preset)[2];
      return [g - P * Ea, g];
    }
    const v = Cr(/* @__PURE__ */ new Date(p.from + "T00:00")).getTime(), k = Math.min(g, Cr(/* @__PURE__ */ new Date(p.to + "T00:00")).getTime() + Ea);
    return [Math.min(v, k - de), k];
  }, Ir = (p) => {
    const g = dt.range;
    if (g.preset !== "custom") return So.find(([P]) => P === g.preset)[1];
    const [v, k] = ka();
    return g.from === g.to ? xa(p, new Date(v)) : xa(p, new Date(v)) + " – " + xa(p, new Date(k - 1));
  }, Fr = () => dt.range.preset === "custom" ? dt.range.from + "_" + dt.range.to : dt.range.preset, qe = (p, g) => g - p <= 2 * Ea, xn = (p, g, v, k) => qe(v, k) ? ra(g, p) : xa(p, g), ii = (p, g = 60) => {
    const v = Math.max(1, Math.ceil(p.length / g));
    return p.filter((k, P) => P % v === 0 || P === p.length - 1);
  }, Qi = (p, g, v, k, P = !1) => p.callWS({
    type: "history/history_during_period",
    start_time: new Date(v).toISOString(),
    end_time: new Date(k).toISOString(),
    entity_ids: [g],
    minimal_response: P,
    no_attributes: P,
    significant_changes_only: !1
  }), fr = (p) => async (g, v, k, P) => {
    const V = Ve(g, v, p);
    if (!V) return [];
    const Z = V.stateObj.entity_id, J = await Qi(g, Z, k, P);
    return ii(((J == null ? void 0 : J[Z]) ?? []).map((G) => {
      var kt;
      const at = ((kt = G.a) == null ? void 0 : kt[p]) ?? (we(G.s) ? Number(G.s) : void 0), lt = (G.lu ?? G.lc) * 1e3;
      return typeof at == "number" && lt >= k && lt <= P ? { t: new Date(lt), value: at } : null;
    }).filter(Boolean)).map((G) => ({ label: xn(g, G.t, k, P), value: G.value }));
  }, ts = (p, g) => async (v, k, P, V) => {
    const Z = p(v);
    if (!Z) return [];
    const J = Z.entity_id, G = await Qi(v, J, P, V, !0);
    return ii(((G == null ? void 0 : G[J]) ?? []).map((at) => {
      const lt = g(at.s), kt = at.lu * 1e3;
      return lt == null || !Number.isFinite(lt) || kt < P || kt > V ? null : { t: new Date(kt), value: lt };
    }).filter(Boolean)).map((at) => ({ label: xn(v, at.t, P, V), value: at.value }));
  }, es = (p, g) => async (v, k, P, V) => {
    const Z = Xn(v);
    if (!Z) return [];
    const J = [];
    if (qe(P, V)) for (let G = P; G <= V; G += de / 2) J.push({ label: ra(new Date(G), v), value: p(new Date(G), Z) });
    else for (let G = V; G >= P; G -= Ea) {
      const at = new Date(G), lt = g(at, Z, v);
      lt != null && J.unshift({ label: xa(v, at), value: lt });
    }
    return ii(J);
  }, Ga = (p) => yn(p).sort((g, v) => pr(v) - pr(g))[0], qo = (p, g, v) => {
    const k = Ve(p, g, v);
    return k ? _r(p, k.stateObj, v) : "";
  }, Wr = {
    current: { name: () => Mt.modes.temperature, icon: () => pe.sunny, load: fr("temperature"), fmt: (p, g, v) => Ae(p, v), now: (p, g) => {
      var v;
      return Ae(p, (v = Ve(p, g, "temperature")) == null ? void 0 : v.value);
    } },
    sun: {
      name: () => Mt.sun,
      icon: () => pe.sunny,
      load: es((p, g) => Math.round(Ks(p, g.lat, g.lon) / va), (p, g, v) => {
        const k = Un(v, p);
        return k.rise && k.set ? Math.round((k.set - k.rise) / de * 10) / 10 : null;
      }),
      fmt: (p, g, v, k) => k ? ne(v, p.locale) + "°" : ne(v, p.locale) + " h",
      sub: (p) => p ? "How high the sun was" : "Hours of daylight a day"
    },
    moon: {
      name: () => Mt.moon,
      icon: () => pe.night,
      load: es((p) => Math.round(Dc(p).fraction * 100), (p) => Math.round(Dc(p).fraction * 100)),
      fmt: (p, g, v) => ne(v, p.locale) + "%",
      sub: () => "How much of it was lit"
    },
    uv_index: { name: () => Mt.metrics.uv_index, icon: () => pe.sunnyAlert, load: fr("uv_index"), fmt: (p, g, v) => ne(Math.round(v * 10) / 10, p.locale), now: (p, g) => {
      const v = Ve(p, g, "uv_index");
      return v ? ne(Number(v.value), p.locale) : "";
    } },
    humidity: { name: () => Mt.metrics.humidity, icon: () => pe.waterPercent, load: fr("humidity"), fmt: (p, g, v) => ne(Math.round(v), p.locale) + "%", now: (p, g) => {
      const v = Ve(p, g, "humidity");
      return v ? ne(Math.round(Number(v.value)), p.locale) + "%" : "";
    } },
    pressure: { name: () => Mt.metrics.pressure, icon: () => pe.gauge, load: fr("pressure"), fmt: (p, g, v) => ne(Math.round(v), p.locale) + " " + qo(p, g, "pressure"), now: (p, g) => {
      const v = Ve(p, g, "pressure");
      return v ? ne(Math.round(Number(v.value)), p.locale) + " " + qo(p, g, "pressure") : "";
    } },
    wind: { name: () => Mt.wind, icon: () => pe.windy, load: fr("wind_speed"), fmt: (p, g, v) => ne(Math.round(v), p.locale) + " " + qo(p, g, "wind_speed"), now: (p, g) => {
      const v = Ve(p, g, "wind_speed");
      return v ? ne(Math.round(Number(v.value)), p.locale) + " " + qo(p, g, "wind_speed") : "";
    } },
    visibility: { name: () => Mt.metrics.visibility, icon: () => pe.eyeOutline, load: fr("visibility"), fmt: (p, g, v) => ne(Math.round(v * 10) / 10, p.locale) + " " + qo(p, g, "visibility"), now: (p, g) => {
      const v = Ve(p, g, "visibility");
      return v ? ne(Number(v.value), p.locale) + " " + qo(p, g, "visibility") : "";
    } },
    aq_tile: {
      name: (p) => lo(p)[0] ? Mr(p, lo(p)[0]) : Mt.airQuality,
      icon: () => pe.airFilter,
      load: ts((p) => lo(p)[0], (p) => we(p) ? Number(p) : null),
      fmt: (p, g, v) => {
        var V, Z;
        const k = lo(p)[0], P = (V = k == null ? void 0 : k.attributes) == null ? void 0 : V.device_class;
        return ne(Math.round(v * 10) / 10, p.locale) + (P === "aqi" ? " AQI" : (Z = k == null ? void 0 : k.attributes) != null && Z.unit_of_measurement ? " " + k.attributes.unit_of_measurement : "");
      },
      now: (p) => {
        const g = lo(p)[0];
        return g ? ar(p, g) : "";
      }
    },
    pollen_tile: {
      name: (p) => Ga(p) ? Mr(p, Ga(p)) : Mt.pollen,
      icon: () => pe.flower,
      load: ts(Ga, (p) => {
        const g = pr({ state: p });
        return g < 0 ? null : g;
      }),
      fmt: (p, g, v) => ya(Xi[Math.round(v)] || ""),
      now: (p) => {
        const g = Ga(p);
        return g ? ya(g.state) : "";
      }
    }
  }, Vo = {};
  let si = null;
  async function li(p) {
    const g = n == null ? void 0 : n();
    if (!g || !Wr[p]) return;
    const v = p + "|" + Fr(), [k, P] = ka();
    if (Vo[v] && Date.now() - Vo[v].at < 5 * Ke) return;
    Vo[v] = { at: Date.now(), points: null };
    try {
      Vo[v].points = await Wr[p].load(g, Va(g), k, P);
    } catch {
      Vo[v].points = [];
    }
    Je(!0), si === p && dt.graph === p && (si = null, nh(N.querySelector(".wbGraphCard")));
    const V = dt.graph === p && N.querySelector(".wbGraph .wbChart");
    V && Cu(V, V.querySelector(".wbLine"), V.querySelectorAll(".wbArea"));
  }
  function kn(p, g) {
    const v = dt.range, k = ni(Date.now()), [P, V] = ka(), Z = v.pickFrom || ni(P), J = v.pickTo || ni(V - 1);
    return '<div class="wbRangePick" role="dialog" aria-label="Choose date range"><div class="wbRangePresets">' + So.map(([G, at]) => '<button class="wbRangePreset" aria-pressed="' + (v.preset === G) + '" data-wb="graph-preset" data-range="' + G + '" data-wb-focus="graph-preset-' + G + '">' + Tt(at) + "</button>").join("") + '</div><div class="wbRangeDates"><label><span>From</span><input type="date" data-range-from value="' + Z + '" max="' + k + '"></label><label><span>To</span><input type="date" data-range-to value="' + J + '" max="' + k + '"></label></div><button class="wbRangeApply" data-wb="graph-apply" data-wb-focus="graph-apply">Show these dates</button></div>';
  }
  function as(p, g, v) {
    var kt;
    const k = Wr[v], [P, V] = ka(), Z = qe(P, V), J = (kt = Vo[v + "|" + Fr()]) == null ? void 0 : kt.points, G = Math.max(120, Math.min(520, innerWidth - (innerWidth <= 620 ? 0 : 32)) - 2 * 18 - 32), lt = J ? J.length > 1 ? Sh(J, (Ot) => k.fmt(p, g, Ot, Z), 220, G) : '<span class="wbGraphNote"><span>No history for these dates</span></span>' : '<span class="wbGraphNote"><span>Loading…</span></span>';
    return '<div class="wbPopupBox"><div class="wbCard wbSquare wbGraphCard" role="dialog" aria-modal="true" aria-label="' + Tt(k.name(p)) + '"><div class="wbHead"><div class="wbChip wbPlain">' + Du(k.icon(p)) + '</div><div class="wbText"><span class="wbName">' + Tt(k.name(p)) + '</span><span class="wbSub">' + Tt(k.sub ? k.sub(Z) : k.now ? k.now(p, g) : "") + '</span></div><button class="wbBack" title="Close" data-wb="graph-close" data-wb-focus="graph-close">' + nr(pe.close) + '</button></div><button class="wbRangeBtn" aria-haspopup="dialog" aria-expanded="' + !!dt.picking + '" title="Choose date range" data-wb="graph-pick" data-wb-focus="graph-pick">' + nr(pe.calendar) + "<span>" + Tt(Ir(p)) + "</span>" + nr(pe.chevronDown) + '</button><div class="wbGraph">' + lt + "</div></div>" + (dt.picking ? kn() : "") + "</div>";
  }
  function Je(p) {
    var Ot, Ht, Et, Zt, Bt;
    const g = n == null ? void 0 : n();
    if (!g || et) return;
    const v = Va(g);
    St(g, v), U.lastFetch || Dr();
    const k = jt(g), P = kh(g), V = Ec(g), Z = [
      ...v.map((ft) => g.states[ft]),
      g.states["sun.sun"],
      P && g.states[P],
      V && g.states[V],
      ...k.air.map((ft) => g.states[ft]),
      ...k.pollen.map((ft) => g.states[ft]),
      ...Y.some((ft) => M.includes(ft)) ? [...lo(g), ...yn(g)] : [],
      g.locale,
      g.config,
      g.entities,
      Math.floor(Date.now() / Ke)
    ];
    if (!p && rt && Z.length === rt.length && Z.every((ft, Nt) => ft === rt[Nt])) return;
    rt = Z;
    const J = S.getRootNode(), G = J.activeElement || document.activeElement;
    for (const ft of Y) {
      const Nt = R[ft];
      let Vt = "";
      try {
        Vt = Wo[ft](g, v) || "";
      } catch {
        Vt = "";
      }
      if (Vt === Nt.html) continue;
      const Le = G && Nt.el.contains(G) ? (Ot = G.dataset) == null ? void 0 : Ot.wbFocus : void 0, Pt = Nt.el.querySelector(".wbStripScroll"), me = Pt ? Pt.scrollLeft : null;
      Nt.html = Vt, Nt.el.hidden = !Vt, Nt.el.innerHTML = Vt;
      const ve = Nt.el.querySelector(".wbStripScroll");
      ve && me != null ? ve.scrollTo({ left: me }) : ve != null && ve.dataset.start && ve.scrollTo({ left: Number(ve.dataset.start) * ve.clientWidth / Number(ve.dataset.span) }), Le && !z && ((Ht = Nt.el.querySelector('[data-wb-focus="' + Le + '"]')) == null || Ht.focus());
    }
    let at = "";
    if (dt.graph)
      try {
        at = as(g, v, dt.graph) || "";
      } catch {
        at = "";
      }
    if (at !== nt) {
      const ft = G && N.contains(G) ? (Et = G.dataset) == null ? void 0 : Et.wbFocus : void 0;
      nt = at, N.innerHTML = at, N.hidden = !at, at && !N.isConnected && (S.closest("#app") || S).appendChild(N), ft && !z && ((Zt = N.querySelector('[data-wb-focus="' + ft + '"]')) == null || Zt.focus({ preventScroll: !0 }));
    }
    dr(), S.querySelectorAll(".wbRadarMap").forEach((ft) => {
      ft._tiles || Ma(ft);
    }), z && ((Bt = S.querySelector('[data-wb-focus="' + z + '"]') || N.querySelector('[data-wb-focus="' + z + '"]')) == null || Bt.focus({ preventScroll: !0 }), z = null);
    let lt = !1, kt = !1;
    for (const ft of Y) {
      const Nt = R[ft], Vt = !Nt.el.hidden, Le = X[ft] === "wide" || j.includes(ft), Pt = Y.indexOf(ft) >= Y.indexOf("moon"), me = Vt && (Pt && Le && !lt || !Le && !kt);
      me && Le && (lt = !0), me && !Le && (kt = !0), Nt.el.toggleAttribute("data-break", me);
    }
    jr(performance.now());
  }
  function qr() {
    q || et || (q = !0, queueMicrotask(() => {
      q = !1, Je(!0);
    }));
  }
  function ke() {
    const p = getComputedStyle(S), g = (Z) => p.getPropertyValue(Z).trim(), v = {};
    [["skyClearDay", "--wx-clear"], ["skyClearNight", "--wx-night"], ["skyCloudyDay", "--wx-cloudy"], ["cloudDay", "--wx-cloud-bright"], ["cloudNight", "--wx-cloudy"], ["rain", "--primary"]].forEach(([Z, J]) => {
      g(J) && (v[Z] = g(J));
    });
    const k = g("--color-text-primary") || "#f1f1f1", P = g("--color-bg-card") || "#222222", V = !!S.closest(".light");
    return { colors: { ...no, ...v }, ink: V ? k : P, paper: V ? P : k };
  }
  const $a = (p, g) => {
    var v;
    p.width !== g.w && (p.width = g.w), p.height !== g.h && (p.height = g.h), (v = p.getContext("2d")) == null || v.putImageData(new ImageData(g.data, g.w, g.h), 0, 0);
  }, Rt = () => u && !eg();
  function Vr(p, g) {
    S.querySelectorAll("canvas[data-wb-strip]").forEach((v) => Mn(v, it[v.dataset.wbStrip], p, g));
  }
  function Mn(p, g, v, k) {
    if (!g || !p.getClientRects().length) return;
    const P = p.clientWidth, V = p.clientHeight;
    if (!P || !V) return;
    const Z = { width: P, height: V, columns: g.columns || ih, colors: k.colors, clock: v, ambient: Rt(), seed: g.seed, soft: 1.5 };
    if (l === "smooth") {
      const J = Math.min(2, window.devicePixelRatio || 1), G = Math.round(P * J), at = Math.round(V * J);
      p.width !== G && (p.width = G), p.height !== at && (p.height = at);
      const lt = p.getContext("2d");
      if (!lt) return;
      lt.setTransform(J, 0, 0, J, 0, 0), Q0(lt, g.segs, Z);
    } else $a(p, J0(g.segs, { ...Z, px: 2, oneBit: l === "onebit", ink: k.ink, paper: k.paper }));
  }
  function jr(p) {
    if (et) return;
    const g = ke();
    if (l !== "smooth") {
      const v = Rt();
      S.querySelectorAll("canvas[data-wb-wx]").forEach((k) => {
        k.getClientRects().length && $a(k, O0(D0(k.dataset.wbWx, g.colors), { size: Number(k.dataset.size) || 40, px: 2, oneBit: l === "onebit", colors: g.colors, ink: g.ink, paper: g.paper, clock: p, idle: v }));
      });
    }
    S.querySelectorAll("canvas[data-wb-sea]").forEach((v) => {
      const k = v.clientWidth, P = v.clientHeight, V = Number(v.dataset.wbSea), Z = k + "x" + P + ":" + V + ":" + g.colors.skyClearDay;
      !k || !P || !(V > 0) || v.dataset.painted === Z || (v.dataset.painted = Z, $a(v, u1(k, P, V, g.colors)));
    }), Vr(p, g);
  }
  function mr(p) {
    if (ut = 0, !(et || !Rt())) {
      if (!document.hidden)
        if (l === "smooth") Vr(p, ke());
        else {
          const g = Math.floor(p / 100);
          g !== Q && (Q = g, jr(p));
        }
      ut = requestAnimationFrame(mr);
    }
  }
  function ci() {
    S.classList.toggle("wbMotion", Rt()), !ut && !et && Rt() && (ut = requestAnimationFrame(mr));
  }
  function Sn(p) {
    var v, k, P, V, Z, J, G;
    if (p.target === N) {
      dt.graph = void 0, dt.picking = !1, Je(!0);
      return;
    }
    const g = (k = (v = p.target).closest) == null ? void 0 : k.call(v, "[data-wb]");
    if (!g || !(S.contains(g) || N.contains(g))) {
      const at = (V = (P = p.target).closest) == null ? void 0 : V.call(P, ".wbItem"), lt = at == null ? void 0 : at.dataset.card;
      if (!at || !S.contains(at) || !Wr[lt] || dt.graph === lt || S.closest(".tfEditing") || lt === "current" && m) return;
      dt.graph = lt, dt.picking = !1, z = "graph-close", Je(!0), (Z = Vo[lt + "|" + Fr()]) != null && Z.points ? nh(N.querySelector(".wbGraphCard")) : si = lt, li(lt);
      return;
    }
    switch (g.dataset.wb) {
      case "day": {
        dt.openDay = Number(g.dataset.index), dt.opener = g.dataset.wbFocus, z = "back-day";
        const at = xo()[dt.openDay], lt = !U.todayHistory || U.todayHistory.day !== (/* @__PURE__ */ new Date()).toDateString() || Date.now() - U.todayHistory.fetched > D1;
        at && $n(new Date(at.datetime), /* @__PURE__ */ new Date()) && lt && Er();
        break;
      }
      case "close-day":
        dt.openDay = void 0, z = dt.opener, dt.opener = void 0;
        break;
      case "open-page":
        m == null || m();
        return;
      case "day-mode":
        dt.dayMode = g.dataset.mode;
        break;
      case "hourly-mode":
        dt.hourlyMode = g.dataset.mode;
        break;
      case "hourly-view":
        dt.hourlyView = g.dataset.view;
        try {
          localStorage.setItem(gt, dt.hourlyView);
        } catch {
        }
        break;
      case "hours-day": {
        const at = S.querySelector(".wbStripScroll");
        at && at.scrollTo({ left: Number(g.dataset.hours) * at.clientWidth / Number(at.dataset.span), behavior: "smooth" });
        return;
      }
      case "aq-open":
        dt.aq = g.dataset.entity, qa(dt.aq);
        break;
      case "aq-close":
        dt.aq = void 0;
        break;
      case "graph-close":
        dt.graph = void 0, dt.picking = !1;
        break;
      case "graph-pick":
        dt.picking = !dt.picking, z = dt.picking ? "graph-preset-" + (dt.range.preset === "custom" ? "day" : dt.range.preset) : "graph-pick";
        break;
      case "graph-preset":
        dt.range = { preset: g.dataset.range }, dt.picking = !1, z = "graph-pick", Je(!0), li(dt.graph);
        return;
      case "graph-apply": {
        let at = dt.range.pickFrom || ((J = S.querySelector("[data-range-from]")) == null ? void 0 : J.value), lt = dt.range.pickTo || ((G = S.querySelector("[data-range-to]")) == null ? void 0 : G.value);
        if (!at || !lt) return;
        at > lt && ([at, lt] = [lt, at]), dt.range = { preset: "custom", from: at, to: lt }, dt.picking = !1, z = "graph-pick", Je(!0), li(dt.graph);
        return;
      }
      default:
        return;
    }
    Je(!0);
  }
  function _n(p) {
    var g, v, k, P, V, Z;
    p.key === "Escape" && dt.openDay !== void 0 && ((v = (g = p.target).closest) != null && v.call(g, '[data-wb-open="day"]')) ? (dt.openDay = void 0, z = dt.opener, dt.opener = void 0, Je(!0)) : p.key === "Escape" && dt.picking && ((P = (k = p.target).closest) != null && P.call(k, ".wbGraphCard")) ? (dt.picking = !1, z = "graph-pick", Je(!0)) : p.key === "Escape" && dt.graph && ((Z = (V = p.target).closest) != null && Z.call(V, ".wbGraphCard")) && (dt.graph = void 0, Je(!0));
  }
  let Ua = null;
  function di(p) {
    var v, k;
    const g = (k = (v = p.target).closest) == null ? void 0 : k.call(v, ".wbStripScroll");
    !g || p.button !== 0 || (Ua = { startX: p.pageX, left: g.scrollLeft, moved: !1 }, g.classList.add("wbHeld"), window.addEventListener("mousemove", Ya), window.addEventListener("mouseup", pi, { once: !0 }));
  }
  function Ya(p) {
    const g = S.querySelector(".wbStripScroll");
    if (!Ua || !g) return;
    const v = p.pageX - Ua.startX;
    !Ua.moved && Math.abs(v) > 1 && (Ua.moved = !0, g.classList.add("wbDragging")), g.scrollLeft = Ua.left - v;
  }
  function pi() {
    Ua = null, window.removeEventListener("mousemove", Ya);
    const p = S.querySelector(".wbStripScroll");
    if (!p) return;
    p.classList.remove("wbDragging", "wbHeld");
    const g = [...p.querySelectorAll(".wbSnap")];
    if (g.length) {
      const v = g.reduce((k, P) => Math.abs(P.offsetLeft - p.scrollLeft) < Math.abs(k.offsetLeft - p.scrollLeft) ? P : k);
      p.scrollTo({ left: v.offsetLeft, behavior: "smooth" });
    }
  }
  const zr = (p) => {
    var v, k;
    const g = p.target;
    (v = g.matches) != null && v.call(g, "[data-range-from]") ? dt.range.pickFrom = g.value : (k = g.matches) != null && k.call(g, "[data-range-to]") && (dt.range.pickTo = g.value);
  };
  S.addEventListener("change", zr), S.addEventListener("click", Sn), S.addEventListener("keydown", _n), N.addEventListener("change", zr), N.addEventListener("click", Sn), N.addEventListener("keydown", _n), S.addEventListener("mousedown", di);
  const hi = 64, Gr = 30;
  let co = null, Ra = 0;
  const _o = () => {
    Ra = 0, S.querySelectorAll(".wbPollen .wbPush").forEach((p) => {
      let g = 0, v = 0;
      if (co) {
        const k = p.parentElement.getBoundingClientRect(), P = k.left + k.width / 2 - co.x, V = k.top + k.height / 2 - co.y, Z = Math.hypot(P, V) || 1;
        if (Z < hi) {
          const J = (1 - Z / hi) * Gr;
          g = P / Z * J, v = V / Z * J;
        }
      }
      p.style.transform = g || v ? "translate(" + g.toFixed(1) + "px," + v.toFixed(1) + "px)" : "";
    }), co && (Ra = requestAnimationFrame(_o));
  }, Cn = (p) => {
    var v, k;
    if (!((k = (v = p.target).closest) == null ? void 0 : k.call(v, ".wbPollen")) || Qe != null && Qe.matches) {
      co && (co = null, Ra || (Ra = requestAnimationFrame(_o)));
      return;
    }
    co = { x: p.clientX, y: p.clientY }, Ra || (Ra = requestAnimationFrame(_o));
  }, $r = () => {
    co = null, Ra || (Ra = requestAnimationFrame(_o));
  };
  S.addEventListener("pointermove", Cn), S.addEventListener("pointerleave", $r);
  const jo = typeof ResizeObserver == "function" ? new ResizeObserver(() => jr(performance.now())) : null;
  jo == null || jo.observe(S);
  const gr = typeof ResizeObserver == "function" ? new ResizeObserver((p) => p.forEach((g) => {
    const v = g.target;
    v._tiles && (v.clientWidth !== v._w || v.clientHeight !== v._h) && Ma(v);
  })) : null;
  function Ma(p) {
    var Z;
    const g = p.clientWidth, v = p.clientHeight;
    if (!g || !v || et) return;
    const k = G1(Number(p.dataset.lat), Number(p.dataset.lon), g, v), P = !!((Z = S.closest("#app")) != null && Z.classList.contains("light")), V = (J) => ' style="left:' + J.left + "px;top:" + J.top + 'px"';
    p._tiles = k, p._w = g, p._h = v, p._frames = null, p._built = Date.now(), p.innerHTML = '<div class="wbRadarLayer wbRadarBase">' + k.map((J) => '<img src="https://' + "abcd"[(J.x + J.y) % 4] + ".basemaps.cartocdn.com/" + (P ? "light_all" : "dark_all") + "/" + Xc + "/" + J.x + "/" + J.y + '.png"' + V(J) + ' alt="">').join("") + '</div><div class="wbRadarFrames"></div><i class="wbRadarHome"></i><span class="wbRadarTime"></span><span class="wbRadarCredit">© OpenStreetMap · CARTO · RainViewer</span>', gr == null || gr.observe(p), z1().then((J) => {
      !p.isConnected || et || p._tiles !== k || (p.querySelector(".wbRadarFrames").innerHTML = J.frames.map((G, at) => '<div class="wbRadarLayer wbRadarRain" data-i="' + at + '" hidden>' + k.map((lt) => '<img src="' + J.host + G.path + "/" + or + "/" + Xc + "/" + lt.x + "/" + lt.y + '/2/1_1.png"' + V(lt) + ' alt="">').join("") + "</div>").join(""), p._frames = J.frames, p._hold = 0, Ha(p, J.frames.findLastIndex((G) => G.past)));
    }).catch(() => {
      p.isConnected && (p.querySelector(".wbRadarTime").textContent = Mt.radarOff);
    });
  }
  function Ha(p, g) {
    const v = p._frames;
    if (!(v != null && v.length)) return;
    p._i = g, p.querySelectorAll(".wbRadarRain").forEach((P) => {
      P.hidden = Number(P.dataset.i) !== g;
    });
    const k = v[g];
    p.querySelector(".wbRadarTime").textContent = ra(new Date(k.time * 1e3), n == null ? void 0 : n()) + (k.past ? "" : " · " + Mt.forecastTag);
  }
  function os() {
    S.querySelectorAll(".wbRadarMap").forEach((p) => {
      if (!p._frames) return;
      if (Date.now() - p._built > Lu) {
        Ma(p);
        return;
      }
      if (Qe != null && Qe.matches) return;
      if (p._hold > 0) {
        p._hold -= dh;
        return;
      }
      const g = p._frames.length - 1, v = p._frames.findLastIndex((P) => P.past), k = p._i >= g ? 0 : p._i + 1;
      Ha(p, k), (k === v || k === g) && (p._hold = j1);
    });
  }
  const rs = () => S.querySelectorAll(".wbRadarImg").forEach((p) => {
    const g = p.dataset.src;
    p.src = g + (g.includes("?") ? "&" : "?") + "hc=" + Date.now();
  }), zo = typeof MutationObserver == "function" ? new MutationObserver(() => S.querySelectorAll(".wbRadarMap").forEach((p) => {
    p._tiles && Ma(p);
  })) : null, ns = S.closest("#app");
  ns && (zo == null || zo.observe(ns, { attributes: !0, attributeFilter: ["class"] }));
  const Qe = (ss = window.matchMedia) == null ? void 0 : ss.call(window, "(prefers-reduced-motion: reduce)"), is = () => {
    ci(), jr(performance.now());
  };
  (Ln = Qe == null ? void 0 : Qe.addEventListener) == null || Ln.call(Qe, "change", is);
  const An = [
    setInterval(() => {
      Ft = /* @__PURE__ */ new Date(), Je(!0);
    }, F1),
    setInterval(() => {
      K = /* @__PURE__ */ new Date(), Je(!0);
    }, W1),
    setInterval(Dr, O1),
    setInterval(os, dh),
    setInterval(rs, Ke)
  ];
  return Je(!0), ci(), {
    update() {
      Je(!1);
    },
    // a choice in Settings changed (Next hours' window)
    refresh() {
      Je(!0);
    },
    setStyle(p) {
      !p || p === l || (l = p, S.dataset.style = l, N.dataset.style = l, Je(!0), ci());
    },
    destroy() {
      var p;
      cancelAnimationFrame(Ra), S.removeEventListener("pointermove", Cn), S.removeEventListener("pointerleave", $r), et = !0, An.forEach(clearInterval), ut && cancelAnimationFrame(ut), ut = 0, jo == null || jo.disconnect(), gr == null || gr.disconnect(), zo == null || zo.disconnect(), (p = Qe == null ? void 0 : Qe.removeEventListener) == null || p.call(Qe, "change", is), pi(), S.removeEventListener("click", Sn), S.removeEventListener("change", zr), S.removeEventListener("keydown", _n), S.removeEventListener("mousedown", di), N.removeEventListener("click", Sn), N.removeEventListener("change", zr), N.removeEventListener("keydown", _n), ["daily", "hourly"].forEach(pt), S.remove(), N.remove();
    }
  };
}
const Vi = "#E1E1E1", Ah = "#F7F4F0", Bc = "#03a9f4", se = 14, ce = 172;
let Eg = 0;
const Te = (r) => Math.round(r * 100) / 100, Ho = (r, n, i) => Math.max(n, Math.min(i, r)), lr = (r, n, i, l, u, b) => '<rect x="' + Te(r) + '" y="' + Te(n) + '" width="' + Te(i) + '" height="' + Te(l) + '" fill="' + u + '"' + (b != null ? ' opacity="' + b + '"' : "") + "/>", Pc = (r) => r.map((n, i) => (i ? "L" : "M") + Te(n[0]) + " " + Te(n[1])).join("");
function Rc(r) {
  const n = (r == null ? void 0 : r.attributes) || {};
  return n.device_class === "curtain" ? "curtain" : n.device_class === "blind" || n.current_tilt_position != null ? "venetian" : "blind";
}
const Sr = [
  [2, ["#070B16", "#0E2447", "#1B3A6B", "#0A1733", 0.9]],
  [6.5, ["#0B0F1C", "#2E7FD6", "#F2743B", "#F1B6C8", 0.95]],
  [9.5, ["#8FC4EC", "#4DA3E8", "#F4FAFF", "#2F7FCF", 0.7]],
  [13, ["#9ED3F6", "#3F97E6", "#FFFFFF", "#2B86D9", 0.65]],
  [17, ["#9FC2E4", "#4A8ED4", "#FFD9B8", "#5E8FD6", 0.75]],
  [19, ["#4B5E86", "#3B86E0", "#FF6A3D", "#B07CE8", 0.95]],
  [21.5, ["#1A2140", "#1F3F7A", "#B4506E", "#3E59A6", 0.8]],
  [26, ["#070B16", "#0E2447", "#1B3A6B", "#0A1733", 0.9]]
];
function Bg(r) {
  const n = r < 2 ? r + 24 : r;
  let i = Sr[0], l = Sr[Sr.length - 1];
  for (let w = 0; w < Sr.length - 1; w++) if (n >= Sr[w][0] && n <= Sr[w + 1][0]) {
    i = Sr[w], l = Sr[w + 1];
    break;
  }
  const u = (n - i[0]) / (l[0] - i[0]), b = u * u * (3 - 2 * u), m = (w, T) => {
    const E = parseInt(w.slice(1), 16), S = parseInt(T.slice(1), 16);
    return "#" + [16, 8, 0].map((D) => Math.round((E >> D & 255) + ((S >> D & 255) - (E >> D & 255)) * b).toString(16).padStart(2, "0")).join("");
  };
  return { top: m(i[1][0], l[1][0]), bot: m(i[1][1], l[1][1]), warm: m(i[1][2], l[1][2]), cool: m(i[1][3], l[1][3]), op: i[1][4] + (l[1][4] - i[1][4]) * b, t: n };
}
function Pg(r) {
  const n = parseInt(r.slice(1), 16), i = (n >> 16 & 255) / 255, l = (n >> 8 & 255) / 255, u = (n & 255) / 255, b = Math.max(i, l, u), m = Math.min(i, l, u);
  let w = 0, T = 0;
  const E = (b + m) / 2;
  if (b !== m) {
    const S = b - m;
    T = E > 0.5 ? S / (2 - b - m) : S / (b + m), w = (b === i ? (l - u) / S + (l < u ? 6 : 0) : b === l ? (u - i) / S + 2 : (i - l) / S + 4) / 6;
  }
  return [w * 360, T * 100, E * 100];
}
function Vu(r, n, i) {
  n = Ho(n, 0, 100) / 100, i = Ho(i, 0, 100) / 100;
  const l = (m) => (m + r / 30) % 12, u = n * Math.min(i, 1 - i), b = (m) => i - u * Math.max(-1, Math.min(l(m) - 3, Math.min(9 - l(m), 1)));
  return "#" + [b(0), b(8), b(4)].map((m) => Math.round(m * 255).toString(16).padStart(2, "0")).join("");
}
const [ju, zu, Gu] = Pg(Vi), Lh = Vu(ju, zu, Math.max(6, Gu - 14)), Rg = Vu(ju, zu, Math.min(96, Gu + 16));
function Hg(r, n, i, l, u) {
  const b = ce / 2, m = ce * 0.12, w = b - (b - m) * r, T = (Y) => Y ** 1.3, E = Ho(i, -1.5, 1.5), S = (Y) => -(Math.abs(E) * 4.6 * Y ** 1.5) * Math.sign(E), D = r * 1.4, N = (Y, X) => {
    const j = Math.min(4.8, Math.abs(i) * 2.6) * (X ? 1 : -1) * Math.sign(i || 1), R = X ? Y + w : Y, et = X ? Y : Y + w, rt = (gt) => R + S(gt) + j * Math.sin(gt * Math.PI * 1.2 + l) * T(gt) * 1.4 + D * Math.sin(gt * Math.PI * 2 + l * 0.6) * T(gt) * (X ? 1 : -1), ut = [[et, se]];
    for (let gt = 0; gt <= 12; gt++) ut.push([rt(gt / 12), se + ce * gt / 12]);
    ut.push([et, se + ce]);
    let Q = '<path d="' + Pc(ut) + 'Z" fill="' + Vi + '"/>';
    if (u) return Q;
    const q = 1.35 + ((X ? i > 0 : i < 0) ? 0.35 : 0), z = (gt) => {
      const Dt = gt / 7, dt = X ? 1 - Dt : Dt, U = (1 - dt) ** 1.3, Ft = Y + w * Dt;
      return Array.from({ length: 13 }, (K, it) => {
        const ct = it / 12;
        return [Ft + S(ct) * U + j * q * Math.sin(ct * Math.PI * 1.2 + l - dt * 3.2) * T(ct) * 1.4 * U + D * 1.6 * Math.sin(ct * Math.PI * 2 + l * 0.6 - dt * 2.5) * T(ct) * r * (0.4 + 0.6 * U), se + ce * ct];
      });
    }, nt = [1, 2, 3, 4, 5, 6].map(z);
    for (let gt = 0; gt < 6; gt += 2) Q += '<path d="' + Pc(nt[gt]) + Pc(nt[gt + 1].slice().reverse()).replace("M", "L") + 'Z" fill="#fff"/>';
    return Q;
  }, M = b - (b - m) * n;
  return { body: N(se, !0) + N(se + ce - w, !1), rails: [{ x: se + M - 4, y: se, w: 4, h: ce }, { x: se + ce - M, y: se, w: 4, h: ce }], head: 6.4 };
}
function Og(r, n, i) {
  const l = ce * (1 - r);
  let u = "";
  if (l > 1 && (u += lr(se, se, ce, l, Vi), !i))
    for (let b = 1; b < 7; b += 2) u += lr(se + ce * b / 7, se, ce / 7, l, "#fff");
  return { body: u, rails: [{ x: se, y: se + ce * (1 - n) - 7, w: ce, h: 11 }], head: 10.4 };
}
function Ng(r, n, i, l) {
  const u = 9 - 7 * (i / 100), b = se + ce * (1 - r), m = Math.ceil(ce / 10) + 1, w = se + u / 2, T = (se + ce - u / 2 - w) / (m - 1), E = 0.8, S = 0.6, D = Array.from({ length: m }, (Y, X) => Math.max(w + X * S, Math.min(w + X * T, b - u / 2 - (m - 1 - X) * S))), N = D.slice(0, -1).map((Y, X) => Ho((D[X + 1] - Y - S) / (T - S), 0, 1));
  N.push(N[m - 2]);
  let M = "";
  return D.forEach((Y, X) => {
    const j = E + (u - E) * N[X], R = Math.max(0.5, j / 2), et = Math.max(0.4, j * 0.114);
    M += lr(se, Y - R, ce, Math.max(1, j), Vi), !l && j > 2.2 && (M += lr(se, Y + R - et, ce, et, Lh) + lr(se, Y - R, ce, et * 0.55, Rg, 0.75));
  }), l || [0.22, 0.78].forEach((Y) => {
    M += lr(se + ce * Y - 0.7, se, 1.4, Math.max(0, D[m - 1] + 1 - se), Lh, 0.85);
  }), { body: M, rails: [{ x: se, y: se + ce * (1 - n) - 8, w: ce, h: 8 }], head: 8.8 };
}
const Th = (r, n, i, l, u, b, m) => r === "curtain" ? Hg(n, i, u, b, m) : r === "venetian" ? Ng(n, i, l, m) : Og(n, i, m);
function Ig(r, n) {
  let i = "", l = "";
  return n.forEach((u) => {
    const b = u.w > u.h, m = Ho(b ? se + ce / 2 : u.x + u.w / 2, 17, 183), w = Ho(b ? u.y + u.h / 2 : se + ce / 2, 17, 183);
    i += b ? lr(se, Ho(u.y + u.h / 2, se, se + ce) - 1, ce, 2, Bc) : lr(Ho(u.x + u.w / 2, se, se + ce) - 1, se, 2, ce, Bc);
    const T = b ? "M" + Te(m - 4) + " " + Te(w - 3) + "l4 -3l4 3M" + Te(m - 4) + " " + Te(w + 3) + "l4 3l4 -3" : "M" + Te(m - 3) + " " + Te(w - 4) + "l-3 4l3 4M" + Te(m + 3) + " " + Te(w - 4) + "l3 4l-3 4";
    l += '<circle cx="' + Te(m) + '" cy="' + Te(w) + '" r="11" fill="' + Bc + '" filter="url(#' + r + 's)"/><path d="' + T + '" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>';
  }), { lines: i, knobs: l };
}
function Fg(r, n) {
  const i = /* @__PURE__ */ new Date(), l = Bg(i.getHours() + i.getMinutes() / 60), u = 42 + 18 * Math.sin(l.t * 0.5), b = l.t >= 5 && l.t <= 20 ? 40 - 48 * Math.sin(Math.PI * (l.t - 5) / 15) : 80, m = Th(n.kind, n.pos / 100, n.bar / 100, n.tilt, n.vel, n.ph, !1), w = n.ghostAlpha > 4e-3 && n.ghost != null ? Th(n.kind, n.ghost / 100, n.ghost / 100, n.tilt, 0, 0, !0).body : "", T = n.grip > 4e-3 ? Ig(r, m.rails) : null, E = (S) => lr(se, se, ce, ce, S);
  return '<svg viewBox="0 0 200 200" aria-hidden="true" focusable="false"><defs><clipPath id="' + r + 'c"><rect x="14" y="14" width="172" height="172" rx="8"/></clipPath><linearGradient id="' + r + 'l" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + l.top + '"/><stop offset="1" stop-color="' + l.bot + '"/></linearGradient><radialGradient id="' + r + 'w" cx="' + Te(u) + '%" cy="' + Te(b) + '%" r="58%"><stop offset="0" stop-color="' + l.warm + '" stop-opacity="' + Te(l.op * 0.8) + '"/><stop offset="1" stop-color="' + l.warm + '" stop-opacity="0"/></radialGradient><radialGradient id="' + r + 'k" cx="' + Te(100 - u * 0.8) + '%" cy="' + Te(100 - b * 0.6) + '%" r="62%"><stop offset="0" stop-color="' + l.cool + '" stop-opacity="' + Te(l.op * 0.64) + '"/><stop offset="1" stop-color="' + l.cool + '" stop-opacity="0"/></radialGradient><filter id="' + r + 's" x="-5%" y="-50%" width="110%" height="300%"><feDropShadow dx="0" dy="1.2" stdDeviation="1.2" flood-color="#000" flood-opacity=".18"/></filter></defs><rect x="6" y="6" width="188" height="188" rx="16" fill="' + Ah + '" stroke="#E3E3E3" stroke-width=".4"/><g clip-path="url(#' + r + 'c)">' + E("url(#" + r + "l)") + E("url(#" + r + "w)") + E("url(#" + r + "k)") + (w ? '<g opacity="' + Te(n.ghostAlpha) + '">' + w + "</g>" : "") + m.body + '<rect x="14" y="14" width="172" height="' + m.head + '" fill="' + Vi + '" filter="url(#' + r + 's)"/></g>' + (T ? '<g clip-path="url(#' + r + 'c)" opacity="' + Te(n.grip) + '">' + T.lines + "</g>" : "") + '<rect x="13.5" y="13.5" width="173" height="173" rx="8.5" fill="none" stroke="' + Ah + '" stroke-width="3"/>' + (T ? '<g opacity="' + Te(n.grip) + '">' + T.knobs + "</g>" : "") + "</svg>";
}
function Wg({ onMove: r, onSet: n }) {
  var Q;
  const i = "cv" + ++Eg, l = document.createElement("div");
  l.className = "tfCoverArt";
  const u = (Q = window.matchMedia) == null ? void 0 : Q.call(window, "(pointer: coarse)").matches;
  let b = null;
  const m = { pos: 0, tilt: 0, vel: 0, ph: 0, grip: 0, ghost: 0, gpos: null, last: 0 };
  let w = 0, T = !1, E = !1, S = null, D = 0, N = 0;
  const M = () => (b == null ? void 0 : b.kind) === "curtain" ? "x" : "y", Y = () => S || T || E || b.moving || b.target != null ? 1 : u ? performance.now() < N ? 1 : 0.4 : 0, X = () => {
    l.innerHTML = Fg(i, { kind: b.kind, pos: m.pos, bar: b.target ?? m.pos, tilt: m.tilt, vel: m.vel, ph: m.ph, ghost: m.gpos, ghostAlpha: m.ghost, grip: m.grip });
  };
  function j(q) {
    w = 0;
    const z = m.last ? Math.min(0.064, (q - m.last) / 1e3) : 1 / 60, nt = z * 60;
    m.last = q;
    const gt = b.pos - m.pos, Dt = m.pos;
    m.pos += Math.sign(gt) * Math.min(Math.abs(gt), Math.max(10.5, Math.abs(gt) * 1.4) * z), Math.abs(b.pos - m.pos) < 0.03 && (m.pos = b.pos), m.vel = m.vel * 0.86 + (m.pos - Dt) / nt * 0.14, Math.abs(m.vel) < 0.015 && m.pos === b.pos && (m.vel = 0), (m.pos !== Dt || m.vel) && (m.ph += (0.06 + Math.abs(m.vel) * 0.03) * nt);
    const dt = b.tilt - m.tilt;
    m.tilt += Math.sign(dt) * Math.min(Math.abs(dt), Math.max(60, Math.abs(dt) * 4) * z);
    const U = Y();
    m.grip += (U - m.grip) * Math.min(1, z * (U > m.grip ? 11 : 3.5)), Math.abs(U - m.grip) < 0.01 && (m.grip = U);
    const Ft = b.target != null && Math.abs(b.target - m.pos) > 0.5 ? 0.22 : 0;
    b.target != null && (m.gpos = b.target), m.ghost += (Ft - m.ghost) * Math.min(1, z * (Ft > m.ghost ? 16 : 3)), Math.abs(Ft - m.ghost) < 4e-3 && (m.ghost = Ft), X(), m.pos !== b.pos || m.vel || m.tilt !== b.tilt || m.grip !== U || m.ghost !== Ft ? w = requestAnimationFrame(j) : m.last = 0;
  }
  const R = () => {
    b && !w && (w = requestAnimationFrame(j));
  }, et = setInterval(() => {
    b && !w && X();
  }, 60 * 1e3), rt = (q) => {
    const z = l.getBoundingClientRect();
    return M() === "x" ? (q.clientX - z.left) / z.width : (q.clientY - z.top) / z.height;
  };
  l.addEventListener("pointerdown", (q) => {
    var gt;
    if (!(b != null && b.canSet) || q.button > 0) return;
    q.preventDefault(), (gt = l.setPointerCapture) == null || gt.call(l, q.pointerId);
    const z = b.target ?? b.pos, nt = l.getBoundingClientRect();
    S = { p0: rt(q), from: z, x0: q.clientX, value: null, side: null }, b.kind === "curtain" && z > 0 && (S.side = (q.clientX - nt.left) / nt.width < 0.5 ? "L" : "R"), R();
  }), l.addEventListener("pointermove", (q) => {
    if (!S) return;
    let z;
    if (b.kind === "curtain") {
      if (!S.side) {
        const gt = q.clientX - S.x0;
        if (Math.abs(gt) < 4) return;
        S.side = gt < 0 ? "L" : "R";
      }
      const nt = (ce / 2 - ce * 0.12) / 200;
      z = S.from + (S.side === "L" ? -1 : 1) * ((rt(q) - S.p0) / nt) * 100;
    } else z = S.from - (rt(q) - S.p0) / (ce / 200) * 100;
    S.value = Ho(z, 0, 100), r(S.value);
  });
  const ut = () => {
    if (!S) return;
    const q = S.value;
    S = null, q != null && n(Math.round(q)), R();
  };
  return l.addEventListener("pointerup", ut), l.addEventListener("pointercancel", ut), l.addEventListener("lostpointercapture", ut), l.addEventListener("pointerenter", () => {
    T = !0, R();
  }), l.addEventListener("pointerleave", () => {
    T = !1, R();
  }), l.addEventListener("focus", () => {
    E = l.matches(":focus-visible"), R();
  }), l.addEventListener("blur", () => {
    E = !1, R();
  }), l.addEventListener("keydown", (q) => {
    if (!(b != null && b.canSet)) return;
    const z = Math.round(b.target ?? b.pos), nt = q.shiftKey ? 10 : 1, gt = { ArrowUp: z + nt, ArrowRight: z + nt, ArrowDown: z - nt, ArrowLeft: z - nt, PageUp: z + 25, PageDown: z - 25, Home: 0, End: 100 }[q.key];
    if (gt == null) return;
    q.preventDefault();
    const Dt = Ho(gt, 0, 100);
    r(Dt), clearTimeout(D), D = setTimeout(() => n(Dt), 500);
  }), {
    el: l,
    update(q) {
      const z = !b;
      b = q, z && (m.pos = b.pos, m.tilt = b.tilt, N = performance.now() + 1500, u && setTimeout(R, 1600)), l.classList.toggle("x", M() === "x"), l.classList.toggle("y", M() === "y"), b.canSet ? (l.tabIndex = 0, l.setAttribute("role", "slider"), l.setAttribute("aria-valuemin", "0"), l.setAttribute("aria-valuemax", "100"), l.setAttribute("aria-valuenow", String(Math.round(b.target ?? b.pos))), l.setAttribute("aria-orientation", M() === "x" ? "horizontal" : "vertical")) : l.setAttribute("role", "img"), l.setAttribute("aria-label", b.name + (b.canSet ? " position" : "")), l.setAttribute("aria-valuetext", b.text), R();
    },
    destroy() {
      cancelAnimationFrame(w), w = 0, clearInterval(et), clearTimeout(D), l.remove();
    }
  };
}
const pa = (r) => Math.round(r * 100) / 100, Ue = (r) => r * Math.PI / 180, Ar = (r, n, i) => r + (n - r) * i, Hc = {
  iso: { yaw: 45, pitch: 35.26, label: "Isometric" },
  three: { yaw: 22, pitch: 50, label: "Three-quarter" },
  tilted: { yaw: 7, pitch: 66, label: "Tilted" },
  front: { yaw: 0, pitch: 60, label: "Front" },
  // straight on, angled up 30° from Flat so the front edges show it is 3D
  flat: { yaw: 0, pitch: 90, label: "Flat" }
  // dead straight on; only the shadows show depth
};
function Dh(r, n, i, l = 45, u = 35.26) {
  const b = r * Math.sqrt(1.5), m = Math.cos(Ue(l)), w = Math.sin(Ue(l)), T = Math.cos(Ue(u)), E = Math.sin(Ue(u)), S = 0.68, D = 0.12;
  return {
    U: r,
    ox: n,
    oy: i,
    yaw: l,
    V: [w * T, m * T, E],
    L: [S * m + D * w, -S * w + D * m],
    k: b,
    cy: m,
    sy: w,
    sp: E,
    cp: T,
    p: ([N, M, Y]) => {
      const X = N * m - M * w, j = N * w + M * m;
      return [n + X * b, i + (j * E - Y * T) * b];
    },
    // screen point → world x, y on the plane at height z
    ground(N, M, Y) {
      const X = (N - n) / b, j = ((M - i) / b + Y * T) / E;
      return [X * m + j * w, -X * w + j * m];
    }
  };
}
const cr = (r, n = !0) => "M" + r.map(([i, l]) => `${pa(i)} ${pa(l)}`).join("L") + (n ? "Z" : "");
function vo(r, n, i, l = 7) {
  const u = [], b = [[r / 2 - i, n / 2 - i, 0], [-(r / 2 - i), n / 2 - i, 90], [-(r / 2 - i), -(n / 2 - i), 180], [r / 2 - i, -(n / 2 - i), 270]];
  for (const [m, w, T] of b)
    for (let E = 0; E <= l; E++) {
      const S = Ue(T + 90 * E / l);
      u.push([m + i * Math.cos(S), w + i * Math.sin(S)]);
    }
  return u;
}
const $e = (r, n = 56) => Array.from({ length: n }, (i, l) => [r * Math.cos(2 * Math.PI * l / n), r * Math.sin(2 * Math.PI * l / n)]);
function De(r, n, i, l = !0, u = (b, m, w) => [b, m, w]) {
  const b = r.length, m = [...r.map(([T, E]) => u(T, E, n)), ...r.map(([T, E]) => u(T, E, i))], w = [
    { idx: r.map((T, E) => E), smooth: !1 },
    { idx: r.map((T, E) => b + E), smooth: !1 }
  ];
  for (let T = 0; T < b; T++) {
    const E = (T + 1) % b;
    w.push({ idx: [T, E, b + E, b + T], smooth: l });
  }
  return { verts: m, faces: w };
}
const Oo = (r, n) => ({ ...r, verts: r.verts.map(n) }), Wi = (r, n, i) => ([l, u, b]) => [l + r, u + n, b + i], Gs = (r, n = 0, i = 0) => {
  const l = Math.cos(Ue(r)), u = Math.sin(Ue(r));
  return ([b, m, w]) => [n + (b - n) * l - (m - i) * u, i + (b - n) * u + (m - i) * l, w];
}, Jc = (r, n = 0, i = 0) => {
  const l = Math.cos(Ue(r)), u = Math.sin(Ue(r));
  return ([b, m, w]) => [b, n + (m - n) * l + (w - i) * u, i - (m - n) * u + (w - i) * l];
}, qg = (r, n) => [r[0] - n[0], r[1] - n[1], r[2] - n[2]], Eh = (r, n) => r[0] * n[0] + r[1] * n[1] + r[2] * n[2], Bh = (r) => r.reduce((n, i) => [n[0] + i[0] / r.length, n[1] + i[1] / r.length, n[2] + i[2] / r.length], [0, 0, 0]);
function Vg(r) {
  const n = [0, 0, 0];
  for (let i = 0; i < r.length; i++) {
    const l = r[i], u = r[(i + 1) % r.length];
    n[0] += (l[1] - u[1]) * (l[2] + u[2]), n[1] += (l[2] - u[2]) * (l[0] + u[0]), n[2] += (l[0] - u[0]) * (l[1] + u[1]);
  }
  return n;
}
function $u(r, n = [1, 1, 1]) {
  const i = Bh(r.verts);
  return r.faces.map((l) => {
    const u = l.idx.map((m) => r.verts[m]);
    let b = Vg(u);
    return Eh(b, qg(Bh(u), i)) < 0 && (b = [-b[0], -b[1], -b[2]]), Eh(b, n) > 1e-6 * Math.hypot(...b);
  });
}
const wo = (r, n, i) => cr(n.faces[i].idx.map((l) => r.p(n.verts[l])));
function Ee(r, n, i = "", l = "") {
  const u = n.verts.map(r.p), b = $u(n, r.V);
  let m = "";
  n.faces.forEach((E, S) => {
    b[S] && (m += cr(E.idx.map((D) => u[D])));
  });
  const w = /* @__PURE__ */ new Map();
  n.faces.forEach((E, S) => {
    for (let D = 0; D < E.idx.length; D++) {
      const N = E.idx[D], M = E.idx[(D + 1) % E.idx.length], Y = N < M ? `${N}-${M}` : `${M}-${N}`;
      w.has(Y) || w.set(Y, { a: N, b: M, fs: [] }), w.get(Y).fs.push(S);
    }
  });
  let T = "";
  for (const { a: E, b: S, fs: D } of w.values()) {
    const [N, M] = D, Y = b[N], X = M === void 0 ? !1 : b[M], j = M !== void 0 && n.faces[N].smooth && n.faces[M].smooth;
    (Y !== X || Y && X && !j) && (T += `M${pa(u[E][0])} ${pa(u[E][1])}L${pa(u[S][0])} ${pa(u[S][1])}`);
  }
  return `<g${i ? ` data-part="${i}"` : ""}${l ? ` class="${l}"` : ""}><path class="face" d="${m}"/><path class="edge" d="${T}"/></g>`;
}
function jg(r) {
  const n = [...r].sort((b, m) => b[0] - m[0] || b[1] - m[1]), i = (b, m, w) => (m[0] - b[0]) * (w[1] - b[1]) - (m[1] - b[1]) * (w[0] - b[0]), l = [], u = [];
  for (const b of n) {
    for (; l.length >= 2 && i(l[l.length - 2], l[l.length - 1], b) <= 0; ) l.pop();
    l.push(b);
  }
  for (const b of n.reverse()) {
    for (; u.length >= 2 && i(u[u.length - 2], u[u.length - 1], b) <= 0; ) u.pop();
    u.push(b);
  }
  return l.slice(0, -1).concat(u.slice(0, -1));
}
let zg = 0;
function Xe(r, n, i, l, u = "") {
  const b = n.verts.filter((T) => T[2] >= i - 0.01).map(([T, E, S]) => r.p([T + (S - i) * r.L[0], E + (S - i) * r.L[1], i]));
  if (b.length < 3) return "";
  const m = cr(jg(b));
  if (!u) return `<path class="shade" fill="url(#${l})" d="${m}"/>`;
  const w = `clip${++zg}`;
  return `<clipPath id="${w}"><path d="${u}"/></clipPath><path class="shade" fill="url(#${l})" clip-path="url(#${w})" d="${m}"/>`;
}
const Lr = (r, n, i = "edge", l = !0) => `<path class="${i}" d="${cr(n.map(r.p), l)}"/>`, wa = (r, n, i, l = "edge") => {
  const [u, b] = r.p(n), [m, w] = r.p(i);
  return `<path class="${l}" d="M${pa(u)} ${pa(b)}L${pa(m)} ${pa(w)}"/>`;
};
function mn(r, n, i, l, { part: u = "", cls: b = "", w: m = 0 } = {}) {
  const [w, T] = r.p(n), E = r.k, S = `matrix(${pa(E * r.cy)} ${pa(E * r.sy * r.sp)} ${pa(-E * r.sy)} ${pa(E * r.cy * r.sp)} ${pa(w)} ${pa(T)})`, D = m ? `<rect x="${-m / 2}" y="${-l * 0.9}" width="${m}" height="${l * 1.8}" fill="transparent"/>` : "";
  return `<g transform="${S}"${u ? ` data-part="${u}"` : ""}>${D}<text class="st ${b}" font-size="${l}" text-anchor="middle" dominant-baseline="central">${i}</text></g>`;
}
class Gg {
  constructor(n, i = 0.24, l = 0.62) {
    this.x = n, this.t = n, this.v = 0, this.k = i, this.d = l;
  }
  step() {
    return this.v = (this.v + (this.t - this.x) * this.k) * this.d, this.x += this.v, Math.abs(this.v) < 1e-3 && Math.abs(this.t - this.x) < 1e-3 ? (this.x = this.t, this.v = 0, !1) : !0;
  }
}
const $g = "http://www.w3.org/2000/svg", Ug = matchMedia("(prefers-reduced-motion: reduce)");
let Yg = 0;
class Tr {
  constructor(n, i = {}) {
    Vp(this, "tick", () => {
      let n = !1;
      for (const i of this.springs) n = i.step() || n;
      this.paint(), this.raf = n ? requestAnimationFrame(this.tick) : 0;
    });
    this.id = `ctl${++Yg}`, this.opts = i, this.onChange = i.onChange || (() => {
    }), this.springs = [];
    const l = Hc[i.camera] || Hc.iso;
    this.yaw = this.spring(l.yaw, 0.12, 0.7), this.pitch = this.spring(l.pitch, 0.12, 0.7), this.fillAmt = this.spring(i.fill ? 1 : 0, 0.14, 0.7), this.lift = 20;
    const u = this.svg = document.createElementNS($g, "svg");
    this.box = [400, 400], u.setAttribute("viewBox", "0 0 400 400"), u.setAttribute("class", "iso"), u.tabIndex = 0, n.prepend(u), u.addEventListener("pointerdown", (m) => {
      var T, E, S, D;
      const w = (S = (E = (T = m.target).closest) == null ? void 0 : E.call(T, "[data-part]")) == null ? void 0 : S.dataset.part;
      if (w) {
        try {
          u.setPointerCapture(m.pointerId);
        } catch {
        }
        this.held = !0, (D = this.down) == null || D.call(this, w, this.pt(m), m), this.kick();
      }
    }), u.addEventListener("pointermove", (m) => {
      var w;
      this.held && ((w = this.drag) == null || w.call(this, this.pt(m)), this.kick());
    });
    const b = (m) => {
      var w;
      if (this.held) {
        this.held = !1;
        try {
          u.releasePointerCapture(m.pointerId);
        } catch {
        }
        (w = this.up) == null || w.call(this), this.kick();
      }
    };
    u.addEventListener("pointerup", b), u.addEventListener("pointercancel", b), u.addEventListener("keydown", (m) => {
      var w;
      (w = this.key) != null && w.call(this, m, !0) && (m.preventDefault(), this.kick());
    }), u.addEventListener("keyup", (m) => {
      var w;
      (w = this.key) != null && w.call(this, m, !1) && (m.preventDefault(), this.kick());
    });
  }
  pt(n) {
    const i = this.svg.getBoundingClientRect();
    return [(n.clientX - i.left) * this.box[0] / i.width, (n.clientY - i.top) * this.box[1] / i.height];
  }
  // the view is worked out from the camera springs each frame, so a camera change glides
  get v() {
    const [n, i, l] = this.base, [u, b] = this.box, m = this.fillAmt.x, w = i + (u - 400) / 2, T = l + (b - 400) / 2, E = Dh(n, w, T, this.yaw.x, this.pitch.x);
    return m < 1e-3 ? E : Dh(n, Ar(w, u / 2, m), Ar(T, b / 2 + this.lift * E.cp * E.k / 2, m), this.yaw.x, this.pitch.x);
  }
  // the cell it's drawn in (a light's fader is a tall column beside its dial): the short side stays 400 units
  setBox(n, i) {
    if (!(n > 0 && i > 0)) return;
    const l = n >= i ? [Math.round(400 * n / i), 400] : [400, Math.round(400 * i / n)];
    l[0] === this.box[0] && l[1] === this.box[1] || (this.box = l, this.svg.setAttribute("viewBox", "0 0 " + l[0] + " " + l[1]), this.paint());
  }
  setFill(n) {
    this.fillAmt.t = n ? 1 : 0, this.kick();
  }
  // Fill: the plate's width and depth so it fills 352 × 352 of the Space at this camera. Only works while the
  // control faces us (yaw under ~30°); at isometric the corners point at us, so it keeps its drawn size.
  size(n, i) {
    const l = this.fillAmt.x;
    if (l < 1e-3) return [n, i];
    const u = this.v, b = u.cy, m = Math.abs(u.sy), w = b * b - m * m;
    if (w < 0.4) return [n, i];
    const T = (this.box[0] - 48) / u.k, E = ((this.box[1] - 48) / u.k - this.lift * u.cp) / u.sp, S = Math.max(n * 0.6, (T * b - E * m) / w), D = Math.max(i * 0.6, (E * b - T * m) / w);
    return [Ar(n, S, l), Ar(i, D, l)];
  }
  setCamera(n) {
    const i = Hc[n];
    i && (this.yaw.t = i.yaw, this.pitch.t = i.pitch, this.kick());
  }
  spring(n, i, l) {
    const u = new Gg(n, i, l);
    return this.springs.push(u), u;
  }
  kick() {
    if (Ug.matches) {
      this.springs.forEach((n) => {
        n.x = n.t, n.v = 0;
      }), this.paint();
      return;
    }
    this.raf || (this.raf = requestAnimationFrame(this.tick));
  }
  paint() {
    const n = `${this.id}h`;
    this.svg.innerHTML = `<defs><pattern id="${n}" patternUnits="userSpaceOnUse" width="3.4" height="3.4" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="3.4" class="hatch"/></pattern></defs>` + this.render(n);
  }
}
class Zg extends Tr {
  constructor(n, i) {
    super(n, i), this.base = [3.4, 200, 190], this.lift = 21, this.h = this.spring(10, 0.32, 0.55), this.glow = this.spring(0, 0.05, 0.8), this.svg.setAttribute("role", "button"), this.svg.setAttribute("aria-label", i.label), this.paint();
  }
  down(n) {
    n === "cap" && (this.pressing = !0, this.h.t = 2.5);
  }
  up() {
    this.pressing && (this.pressing = !1, this.h.t = 10, this.glow.x = 1, this.glow.t = 0, this.onChange());
  }
  key(n, i) {
    return n.key !== " " && n.key !== "Enter" ? !1 : (i && !this.pressing && this.down("cap"), i || this.up(), !0);
  }
  show() {
  }
  render(n) {
    const i = this.v, l = 11 + this.h.x, [u, b] = this.size(68, 68), m = Math.min(u, b) / 68, w = De(vo(u, b, 18 * m), 0, 8), T = De($e(25 * m), 8, 11), E = De($e(18.5 * m), 11, l), S = $e(12.5 * m).map(([N, M]) => [N, M, l]), D = Math.max(0, Math.min(1, this.glow.x));
    return Xe(i, w, 0, n) + Ee(i, w) + Ee(i, T, "cap") + Xe(i, E, 11, n, wo(i, T, 1)) + Ee(i, E, "cap") + Lr(i, S) + (D > 0.01 ? `<g style="opacity:${D.toFixed(3)}">${Lr(i, S, "accent")}</g>` : "");
  }
}
class Oc extends Tr {
  constructor(n, i) {
    super(n, i), this.on = !!i.on, this.base = [2.75, 200, 186], this.lift = 21, this.t = this.spring(this.on ? 1 : 0, 0.3, 0.5), this.svg.setAttribute("role", "switch"), this.svg.setAttribute("aria-label", i.label), this.paint();
  }
  set(n) {
    this.on = n, this.t.t = n ? 1 : 0, this.svg.setAttribute("aria-checked", n), this.onChange(n);
  }
  down(n) {
    n === "paddle" && this.set(!this.on);
  }
  key(n, i) {
    return n.key !== " " && n.key !== "Enter" ? !1 : (i && !n.repeat && this.set(!this.on), !0);
  }
  // from the device: moves without sending anything back
  show(n) {
    this.held || (this.on = n, this.t.t = n ? 1 : 0, this.svg.setAttribute("aria-checked", n), this.kick());
  }
  render(n) {
    const i = this.v, l = this.t.x, u = !!this.opts.bare, [b, m] = u ? this.size(48, 72) : this.size(72, 96), w = u ? b / 48 : b / 72, T = u ? m / 72 : m / 96, E = Math.min(w, T), S = u ? 0 : 6, D = S + 3, N = Ar(3, 12, l), M = Ar(12, 3, l), Y = (N + M) / 2 - 1.4, X = 31 * T, j = De(vo(b, m, 16 * E), 0, 6), R = De(vo(48 * w, 72 * T, 9 * E), S, D), et = [[-X, D], [X, D], [X, D + M], [0, D + Y], [-X, D + N]], rt = De(et, -20 * w, 20 * w, !1, (z, nt, gt) => [gt, z, nt]), ut = (z) => D + (z < 0 ? Ar(N, Y, (z + X) / X) : Ar(Y, M, z / X)) + 0.05, Q = $e(4.2 * E, 36).map(([z, nt]) => [z, nt - X / 2, ut(nt - X / 2)]), q = [[0, X * 0.32], [0, X * 0.68]].map(([z, nt]) => [z, nt, ut(nt)]);
    return (u ? Xe(i, R, 0, n) : Xe(i, j, 0, n) + Ee(i, j)) + Ee(i, R, "paddle") + Xe(i, rt, D, n, wo(i, R, 1)) + Ee(i, rt, "paddle") + // words in place of O and I when it's given them (the light dial's Colour / White rocker, Matt 25 Nov): the
    // pressed half's word is the choice. labels[0] is On, at the front; labels[1] Off, at the back
    (this.opts.labels ? mn(i, [0, X / 2, ut(X / 2)], this.opts.labels[0], (this.opts.textSize || 6) * E, { part: "paddle", cls: this.on ? "sel" : "", w: 40 }) + mn(i, [0, -X / 2, ut(-X / 2)], this.opts.labels[1], (this.opts.textSize || 6) * E, { part: "paddle", cls: this.on ? "" : "sel", w: 40 }) : Lr(i, Q, this.on ? "edge mark" : "accent mark") + wa(i, q[0], q[1], this.on ? "accent mark" : "edge mark"));
  }
}
class Kg extends Tr {
  constructor(n, i) {
    super(n, i), this.level = i.value ?? 0.6, this.base = [2.35, 200, 190], this.lift = 19, this.L = this.spring(this.level, 0.32, 0.6), this.kh = this.spring(13, 0.3, 0.55), this.svg.setAttribute("role", "slider"), this.svg.setAttribute("aria-label", i.label), this.paint();
  }
  set(n) {
    this.level = Math.max(0, Math.min(1, n)), this.L.t = this.level, this.svg.setAttribute("aria-valuenow", Math.round(this.level * 100)), this.onChange(this.level);
  }
  down(n, i) {
    this.grab = { p: i, level: this.level }, this.kh.t = 9.5;
  }
  drag(n) {
    if (!this.grab) return;
    const i = this.v, l = i.p([0, 0, 0]), u = i.p([0, 1, 0]), b = [u[0] - l[0], u[1] - l[1]], m = ((n[0] - this.grab.p[0]) * b[0] + (n[1] - this.grab.p[1]) * b[1]) / (b[0] ** 2 + b[1] ** 2);
    this.set(this.grab.level - m / (this.travel || 96));
  }
  up() {
    this.grab = null, this.kh.t = 13;
  }
  key(n, i) {
    const l = { ArrowUp: 0.05, ArrowRight: 0.05, ArrowDown: -0.05, ArrowLeft: -0.05 }[n.key];
    return l === void 0 ? !1 : (i ? (this.set(Math.round((this.level + l) * 20) / 20), this.kh.t = 10.5) : this.kh.t = 13, !0);
  }
  show(n) {
    this.held || (this.level = Math.max(0, Math.min(1, n)), this.L.t = this.level, this.svg.setAttribute("aria-valuenow", Math.round(this.level * 100)), this.kick());
  }
  render(n) {
    const i = this.v, l = this.size(44, 136)[1], u = 44, b = 1, m = l / 136, w = 1, T = 48 * m, E = 6 + this.kh.x, S = T - this.L.x * 2 * T;
    this.travel = 2 * T;
    const D = Math.min(32 * b, u - 12), N = D / 32, M = De(vo(u, l, 16 * w), 0, 6), Y = Oo(De(vo(D, 16 * w, 5 * w), 6, E), Wi(0, S, 0));
    let X = "";
    for (let et = 0; et <= 10; et++) {
      const rt = T - et * (2 * T) / 10, ut = (et % 5 === 0 ? 7 : 4) * b, Q = 9 * w;
      X += wa(i, [Q, rt, 6], [Q + ut, rt, 6]) + wa(i, [-Q, rt, 6], [-Q - ut, rt, 6]);
    }
    const j = vo(6 * w, 2 * T + 6 * w, 3 * w).map(([et, rt]) => [et, rt, 6]), R = [[-3 * w, T + 3 * w, 6], [3 * w, T + 3 * w, 6], [3 * w, S, 6], [-3 * w, S, 6]];
    return Xe(i, M, 0, n) + Ee(i, M, "plate") + `<g class="deco">${X}${Lr(i, j)}<path class="level" d="${cr(R.map(i.p))}"/></g>` + Xe(i, Y, 6, n, wo(i, M, 1)) + Ee(i, Y, "knob") + `<g class="deco">${wa(i, [-12 * N, S, E], [12 * N, S, E])}${wa(i, [-8 * N, S - 3.5 * w, E], [8 * N, S - 3.5 * w, E])}${wa(i, [-8 * N, S + 3.5 * w, E], [8 * N, S + 3.5 * w, E])}</g>`;
  }
}
class Ph extends Tr {
  constructor(n, i) {
    super(n, i), this.min = i.min ?? 10, this.max = i.max ?? 30, this.now = "now" in i ? i.now : 19.5, this.value = i.value ?? 21.5, this.step = i.step ?? 0.5, this.tickStep = i.tick ?? 0.5, this.major = i.major ?? 10, this.tint = i.tint || null, this.labelOf = i.labelOf || ((l) => l), this.title = i.title || "", this.base = [2.85, 200, 194], this.lift = 22, this.val = this.spring(this.value, 0.35, 0.5), this.kh = this.spring(15, 0.3, 0.55), this.svg.setAttribute("role", "slider"), this.svg.setAttribute("aria-label", i.label), this.paint();
  }
  // the scale's angle as the viewer sees it: the gap always faces us, min on the left, max on the right
  ang(n) {
    return 135 + (n - this.min) / (this.max - this.min) * 270 - this.yaw.x;
  }
  set(n) {
    const i = Math.max(this.min, Math.min(this.max, Math.round(n / this.step) * this.step));
    i !== this.value && (this.value = i, this.onChange(i)), this.val.t = i, this.svg.setAttribute("aria-valuenow", i);
  }
  // what it sets, swapped in place: the knob turns from where it points now to where the new value sits
  setConfig(n, i) {
    const l = (this.val.x - this.min) / (this.max - this.min || 1);
    Object.assign(this, {
      min: n.min,
      max: n.max,
      step: n.step,
      tickStep: n.tick,
      major: n.major,
      tint: n.tint || null,
      labelOf: n.labelOf || ((u) => u),
      now: "now" in n ? n.now : null,
      title: n.title || ""
    }), this.val.x = this.min + Math.max(0, Math.min(1, l)) * (this.max - this.min), this.value = Math.max(this.min, Math.min(this.max, i)), this.val.t = this.value, this.svg.setAttribute("aria-label", n.label || this.opts.label), this.svg.setAttribute("aria-valuenow", this.value), this.kick();
  }
  angleAt(n) {
    const [i, l] = this.v.ground(n[0], n[1], 7 + this.kh.x);
    return Math.atan2(l, i) * 180 / Math.PI;
  }
  down(n, i) {
    this.grab = { last: this.angleAt(i), raw: this.value, moved: 0 }, this.kh.t = 11.5;
  }
  drag(n) {
    if (!this.grab) return;
    const i = this.angleAt(n);
    let l = i - this.grab.last;
    l > 180 && (l -= 360), l < -180 && (l += 360), this.grab.last = i, this.grab.moved += Math.abs(l), this.grab.raw = Math.max(this.min, Math.min(this.max, this.grab.raw + l / 270 * (this.max - this.min))), this.set(this.grab.raw);
  }
  up() {
    var i, l;
    const n = this.grab;
    this.grab = null, this.kh.t = 15, n && n.moved < 3 && ((l = (i = this.opts).onPress) == null || l.call(i));
  }
  key(n, i) {
    if ((n.key === "Enter" || n.key === " ") && this.opts.onPress)
      return i && !n.repeat && this.opts.onPress(), !0;
    const l = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1 }[n.key];
    return l === void 0 ? !1 : (i ? (this.set(this.value + l * this.step), this.kh.t = 12.5) : this.kh.t = 15, !0);
  }
  show(n, i) {
    this.held || (i != null && (this.now = i), n != null && (this.value = n, this.val.t = n, this.svg.setAttribute("aria-valuenow", n)), this.kick());
  }
  render(n) {
    const i = this.v, l = 7 + this.kh.x, u = this.ang(this.val.x), [b, m] = this.size(92, 92), w = Math.min(b, m) / 92, T = w, E = w, S = (Q, q, z) => [Q * Math.cos(q) * T, Q * Math.sin(q) * E, z], D = De($e(46 * w, 72), 0, 7), N = De($e(22 * w, 64), 7, l), M = Math.min(this.now ?? this.value, this.value), Y = Math.max(this.now ?? this.value, this.value);
    let X = "";
    const j = Math.round((this.max - this.min) / this.tickStep), R = Math.max(1, Math.round(this.major / 2));
    for (let Q = 0; Q <= j; Q++) {
      const q = this.min + Q * this.tickStep, z = Ue(this.ang(q)), nt = Q % this.major === 0, gt = nt ? 36.5 : Q % R === 0 ? 34.5 : 33.2, Dt = !this.tint && this.now != null && q >= M && q <= Y && this.value > this.now, dt = this.tint ? 'edge tint" style="stroke:' + this.tint(q) : Dt ? "accent" : "edge";
      X += wa(i, S(30, z, 7), S(this.tint ? 37 : gt, z, 7), dt);
      const U = nt ? this.labelOf(q) : null;
      U != null && U !== "" && (X += mn(i, S(41.5, z, 7), U, 4 * w));
    }
    let et = "";
    for (let Q = 0; Q < 40; Q++) {
      const q = Ue(u + Q * 9), z = Math.cos(q), nt = Math.sin(q), gt = 22 * w;
      z * i.V[0] + nt * i.V[1] > 0.12 * Math.hypot(i.V[0], i.V[1]) && (et += wa(i, [gt * z, gt * nt, 9], [gt * z, gt * nt, l - 2.2]));
    }
    this.title && (X += mn(i, S(37, Ue(90 - this.yaw.x), 7), this.title, 4.6 * w, { cls: "sel" }));
    const rt = Ue(u), ut = $e(18.5 * w, 64).map(([Q, q]) => [Q, q, l]);
    return Xe(i, D, 0, n) + Ee(i, D, "knob") + `<g class="deco">${X}</g>` + Xe(i, N, 7, n, wo(i, D, 1)) + Ee(i, N, "knob") + `<g class="deco">${et}${Lr(i, ut)}` + (this.tint ? `<path class="swatch" style="fill:${this.tint(this.value)}" d="${cr($e(8 * w, 40).map(([Q, q]) => i.p([Q, q, l])))}"/>` : "") + `${wa(i, [(this.tint ? 10 : 5) * w * Math.cos(rt), (this.tint ? 10 : 5) * w * Math.sin(rt), l], [15.5 * w * Math.cos(rt), 15.5 * w * Math.sin(rt), l], "edge pointer")}</g>`;
  }
}
class Xg extends Tr {
  constructor(n, i) {
    super(n, i), this.positions = i.positions, this.index = i.index ?? 0, this.base = [2.45, 200, 196], this.lift = 21, this.A = this.spring(this.positions[this.index].a, 0.22, 0.6), this.ph = this.spring(9, 0.3, 0.55), this.svg.setAttribute("role", "slider"), this.svg.setAttribute("aria-label", i.label), this.paint();
  }
  set(n) {
    this.index = (n + this.positions.length) % this.positions.length, this.A.t = this.positions[this.index].a, this.svg.setAttribute("aria-valuetext", this.positions[this.index].label), this.onChange(this.index);
  }
  angleAt(n) {
    const [i, l] = this.v.ground(n[0], n[1], 12);
    return Math.atan2(l, i) * 180 / Math.PI + this.yaw.x;
  }
  down(n, i) {
    if (n.startsWith("pos-")) {
      this.set(+n.slice(4)), this.ph.t = 7, this.grab = null;
      return;
    }
    this.grab = { last: this.angleAt(i), moved: 0 }, this.ph.t = 6.5;
  }
  drag(n) {
    if (!this.grab) return;
    const i = this.angleAt(n);
    let l = i - this.grab.last;
    l > 180 && (l -= 360), l < -180 && (l += 360), this.grab.last = i, this.grab.moved += Math.abs(l);
    const u = this.positions[0].a, b = this.positions[this.positions.length - 1].a;
    this.A.t = Math.max(u - 8, Math.min(b + 8, this.A.t + l));
  }
  up() {
    if (this.ph.t = 9, !!this.grab) {
      if (this.grab.moved < 4) this.set(this.index + 1);
      else {
        let n = 0;
        this.positions.forEach((i, l) => {
          Math.abs(i.a - this.A.t) < Math.abs(this.positions[n].a - this.A.t) && (n = l);
        }), this.set(n);
      }
      this.grab = null;
    }
  }
  key(n, i) {
    const l = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1, " ": 1, Enter: 1 }[n.key];
    if (l === void 0) return !1;
    if (i) {
      const u = Math.max(0, Math.min(this.positions.length - 1, this.index + l));
      this.set(n.key === " " || n.key === "Enter" ? this.index + 1 : u), this.ph.t = 7;
    } else this.ph.t = 9;
    return !0;
  }
  show(n) {
    this.held || n === this.index || (this.index = n, this.A.t = this.positions[n].a, this.svg.setAttribute("aria-valuetext", this.positions[n].label), this.kick());
  }
  render(n) {
    const i = this.v, l = this.A.x - this.yaw.x, u = 12 + this.ph.x, [b, m] = this.size(92, 92), w = b / 92, T = m / 92, E = Math.min(w, T), S = De(vo(b, m, 20 * E), 0, 7), D = De($e(15 * E, 48), 7, 12), N = Oo(De([[-12, -5], [16, -5], [24, 0], [16, 5], [-12, 5]].map(([Y, X]) => [Y * E, X * E]), 12, u, !1), Gs(l));
    let M = "";
    return this.positions.forEach((Y, X) => {
      const j = Ue(Y.a - this.yaw.x), R = X === this.index, et = Math.cos(j), rt = Math.sin(j), ut = $e(1.7 * E, 20).map(([Q, q]) => [Q + 26.5 * et * w, q + 26.5 * rt * T, 7]);
      M += R ? `<path class="dotfill" d="${cr(ut.map(i.p))}"/>` : Lr(i, ut), M += mn(i, [37.5 * et * w, 37.5 * rt * T, 7], Y.label, 5.6 * E, { part: `pos-${X}`, cls: R ? "sel" : "", w: 26 });
    }), Xe(i, S, 0, n) + Ee(i, S) + M + Xe(i, N, 7, n, wo(i, S, 1)) + Ee(i, D, "knob") + Ee(i, N, "knob") + `<g class="deco">${wa(i, Gs(l)([6 * E, 0, u]), Gs(l)([19 * E, 0, u]))}</g>`;
  }
}
class Jg extends Tr {
  constructor(n, i) {
    super(n, i), this.on = !!i.on, this.base = [2.4, 206, 214], this.lift = 30, this.phi = this.spring(this.on ? 24 : -24, 0.3, 0.5), this.lid = this.spring(0, 0.16, 0.66), this.svg.setAttribute("role", "switch"), this.svg.setAttribute("aria-label", i.label), this.paint();
  }
  get open() {
    return this.lid.t > 0;
  }
  setLid(n) {
    var i, l;
    this.lid.t = n ? 108 : 0, (l = (i = this.opts).onLid) == null || l.call(i, n);
  }
  flip() {
    this.on = !this.on, this.phi.t = this.on ? 24 : -24, this.svg.setAttribute("aria-checked", this.on), this.onChange(this.on);
  }
  down(n) {
    n === "cover" ? this.setLid(!this.open) : n === "toggle" && this.open && this.flip();
  }
  key(n, i) {
    return n.key === "Escape" ? (i && this.setLid(!1), !0) : n.key !== " " && n.key !== "Enter" ? !1 : (i && !n.repeat && (this.open ? this.flip() : this.setLid(!0)), !0);
  }
  show(n) {
    this.held || (this.on = n, this.phi.t = n ? 24 : -24, this.svg.setAttribute("aria-checked", n), this.kick());
  }
  render(n) {
    const i = this.v, l = 6, u = l - 23, b = 6, [m, w] = this.size(86, 104), T = Math.min(m / 86, w / 104), E = ([q, z, nt]) => [q * T, z * T, 6 + (nt - 6) * T], S = De(vo(m, w, 18 * T), 0, 6), D = Oo(De($e(8, 40), 6, 10), (q) => E(Wi(0, l, 0)(q))), N = (q) => E(Wi(0, l, 10)(Jc(this.phi.x)(q))), M = Oo(De($e(2.2, 20), 0, 13.5), N), Y = Oo(De($e(3.8, 24), 12.5, 17.5), N), X = (q) => E(Jc(-this.lid.x, u, b)(q)), j = Oo(De(vo(40, 46, 7), 6, 30), (q) => X(Wi(0, l, 0)(q))), R = $u(j, i.V);
    let et = "";
    if (R[1]) {
      let q = "";
      for (let nt = -84; nt <= 84; nt += 12) {
        const gt = [[nt - 40, l - 40], [nt - 34, l - 40], [nt + 46, l + 40], [nt + 40, l + 40]].map(([Dt, dt]) => i.p(X([Dt, dt, 30])));
        q += `<path class="level" d="${cr(gt)}"/>`;
      }
      const z = `${this.id}s`;
      et += `<clipPath id="${z}"><path d="${wo(i, j, 1)}"/></clipPath><g clip-path="url(#${z})">${q}</g>`;
    }
    R[0] && (et += Lr(i, vo(32, 38, 4).map(([q, z]) => X([q, z + l, 6]))));
    const rt = `<g data-part="toggle">${Ee(i, D)}${Ee(i, M)}${Ee(i, Y)}</g>`, ut = `<g data-part="cover">${Ee(i, j)}<g class="deco">${et}</g></g>`, Q = this.lid.x > 45;
    return Xe(i, S, 0, n) + Ee(i, S) + Xe(i, j, 6, n, wo(i, S, 1)) + Xe(i, Y, 6, n, wo(i, S, 1)) + (Q ? ut + rt : rt + ut);
  }
}
class Rh extends Tr {
  constructor(n, i) {
    super(n, i), this.on = !!i.on, this.labels = i.labels || ["On", "Off"], this.base = [3.1, 200, 206], this.lift = 24, this.phi = this.spring(this.on ? -28 : 28, 0.3, 0.45), this.press = this.spring(0, 0.3, 0.55), this.svg.setAttribute("role", "switch"), this.svg.setAttribute("aria-label", i.label), this.svg.setAttribute("aria-checked", this.on), this.paint();
  }
  set(n) {
    this.on = n, this.phi.t = n ? -28 : 28, this.svg.setAttribute("aria-checked", n), this.onChange(n);
  }
  show(n) {
    this.held || n === this.on || (this.on = n, this.phi.t = n ? -28 : 28, this.svg.setAttribute("aria-checked", n), this.kick());
  }
  down(n) {
    n === "lever" && (this.press.t = 1, this.set(!this.on));
  }
  up() {
    this.press.t = 0;
  }
  key(n, i) {
    return n.key !== " " && n.key !== "Enter" ? !1 : (i && !n.repeat ? this.down("lever") : i || this.up(), !0);
  }
  render(n) {
    const i = this.v, [l, u] = this.size(64, 84), b = Math.min(l / 64, u / 84), m = ([j, R, et]) => [j * b, R * b, 6 + (et - 6) * b], w = this.press.x * 1.2, T = De(vo(l, u, 16 * b), 0, 6), E = Oo(De($e(10, 6).map(([j, R]) => [j, R]), 6, 9 - w, !1), (j) => m(Gs(30)(j))), S = Oo(De($e(6.5, 36), 9 - w, 12 - w), m), D = (j) => m(Wi(0, 0, 12 - w)(Jc(this.phi.x)(j))), N = Oo(De($e(2.3, 20), 0, 15), D), M = Oo(De($e(4, 24), 14, 19), D), Y = u / 2 - 13 * b, X = (j, R, et) => mn(i, [0, R, 6], j, (this.opts.textSize || 6) * b, { part: "lever", cls: et ? "sel" : "", w: 30 });
    return Xe(i, T, 0, n) + Ee(i, T) + X(this.labels[0], -Y, this.on) + X(this.labels[1], Y, !this.on) + Xe(i, M, 6, n, wo(i, T, 1)) + Xe(i, N, 6, n, wo(i, T, 1)) + `<g data-part="lever">${Ee(i, E)}${Ee(i, S)}${Ee(i, N)}${Ee(i, M)}</g>`;
  }
}
class Qg extends Tr {
  constructor(n, i) {
    var l;
    super(n, i), this.rings = { bright: { ...i.bright }, second: i.second ? { ...i.second } : null }, this.active = "bright", this.vals = { bright: this.spring(this.rings.bright.value, 0.35, 0.5), second: this.spring(((l = this.rings.second) == null ? void 0 : l.value) ?? 0, 0.35, 0.5) }, this.knobF = this.spring(this.frac("bright", this.rings.bright.value), 0.3, 0.55), this.kh = this.spring(15, 0.3, 0.55), this.base = [2.6, 200, 194], this.lift = 22, this.svg.setAttribute("role", "slider"), this.label(), this.paint();
  }
  // a ring can run backwards (reverse): Tone goes white to orange, left to right (Matt, 25 Nov)
  frac(n, i) {
    const l = this.rings[n], u = Math.max(0, Math.min(1, (i - l.min) / (l.max - l.min || 1)));
    return l.reverse ? 1 - u : u;
  }
  label() {
    const n = this.rings[this.active];
    this.svg.setAttribute("aria-label", (this.opts.label || "Light") + " " + n.title.toLowerCase() + (this.rings.second ? ". Press to switch" : "")), this.svg.setAttribute("aria-valuenow", n.value);
  }
  // camera angle of a fraction round the scale: the gap faces you, min on the left, max on the right
  angF(n) {
    return 135 + n * 270 - this.yaw.x;
  }
  set(n) {
    const i = this.rings[this.active], l = Math.max(i.min, Math.min(i.max, Math.round(n / i.step) * i.step));
    this.vals[this.active].t = l, this.knobF.t = this.frac(this.active, l), l !== i.value && (i.value = l, this.label(), this.onChange(this.active, l));
  }
  press() {
    var n, i;
    this.rings.second && (this.active = this.active === "bright" ? "second" : "bright", this.knobF.t = this.frac(this.active, this.rings[this.active].value), this.label(), (i = (n = this.opts).onPress) == null || i.call(n, this.active));
  }
  // the outer ring's kind changed (the Colour / White rocker): its scale and value swap in place
  setSecond(n) {
    this.rings.second = { ...n }, this.vals.second.x = this.vals.second.t = n.value, this.active === "second" && (this.knobF.t = this.frac("second", n.value)), this.label(), this.kick();
  }
  show(n, i) {
    this.held || !this.rings[n] || i == null || (this.rings[n].value = i, this.vals[n].t = i, n === this.active && (this.knobF.t = this.frac(n, i), this.label()), this.kick());
  }
  angleAt(n) {
    const [i, l] = this.v.ground(n[0], n[1], 7 + this.kh.x);
    return Math.atan2(l, i) * 180 / Math.PI;
  }
  down(n, i) {
    this.grab = { last: this.angleAt(i), raw: this.rings[this.active].value, moved: 0 }, this.kh.t = 11.5;
  }
  drag(n) {
    if (!this.grab) return;
    const i = this.angleAt(n), l = this.rings[this.active];
    let u = i - this.grab.last;
    u > 180 && (u -= 360), u < -180 && (u += 360), this.grab.last = i, this.grab.moved += Math.abs(u), this.grab.raw = Math.max(l.min, Math.min(l.max, this.grab.raw + (l.reverse ? -1 : 1) * (u / 270) * (l.max - l.min))), this.set(this.grab.raw);
  }
  up() {
    const n = this.grab;
    this.grab = null, this.kh.t = 15, n && n.moved < 3 && this.press();
  }
  key(n, i) {
    if (n.key === "Enter" || n.key === " ")
      return i && !n.repeat && this.press(), !0;
    const l = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1 }[n.key];
    if (l === void 0) return !1;
    const u = this.rings[this.active];
    return i ? (this.set(u.value + (u.reverse ? -1 : 1) * l * u.step), this.kh.t = 12.5) : this.kh.t = 15, !0;
  }
  render(n) {
    const i = this.v, l = 7 + this.kh.x, [u, b] = this.size(100, 100), m = Math.min(u, b) / 100, w = (nt, gt, Dt) => [nt * m * Math.cos(gt), nt * m * Math.sin(gt), Dt], T = De($e(50 * m, 80), 0, 7), E = De($e(19 * m, 64), 7, l), S = this.rings.bright, D = this.rings.second, N = this.active === "bright";
    let M = "";
    const Y = this.vals.bright.x, X = Math.round((S.max - S.min) / S.tick);
    for (let nt = 0; nt <= X; nt++) {
      const gt = S.min + nt * S.tick, Dt = Ue(this.angF(this.frac("bright", gt))), dt = nt % S.major === 0;
      M += wa(i, w(22, Dt, 7), w(dt ? 28.5 : 27, Dt, 7), gt <= Y + 1e-6 && Y > S.min ? "accent" : "edge");
    }
    let j = "";
    if (D) {
      const nt = Math.round((D.max - D.min) / D.tick);
      for (let Dt = 0; Dt <= nt; Dt++) {
        const dt = D.min + Dt * D.tick, U = Ue(this.angF(this.frac("second", dt)));
        Dt % D.major, j += wa(i, w(34, U, 7), w(47, U, 7), D.tint ? 'edge tint" style="stroke-width:' + (3.4 * Math.min(1.6, m)).toFixed(2) + ";stroke:" + D.tint(dt) : "edge");
      }
      const gt = Ue(this.angF(this.frac("second", this.vals.second.x)));
      j += wa(i, w(32, gt, 7), w(48.5, gt, 7), "edge pointer");
    }
    const R = (nt, gt) => gt ? nt : '<g class="dim">' + nt + "</g>", et = mn(i, w(40, Ue(90 - this.yaw.x), 7), (N ? S : D || S).title, 4.4 * m, { cls: "sel" });
    let rt = "";
    const ut = this.angF(this.knobF.x);
    for (let nt = 0; nt < 40; nt++) {
      const gt = Ue(ut + nt * 9), Dt = Math.cos(gt), dt = Math.sin(gt), U = 19 * m;
      Dt * i.V[0] + dt * i.V[1] > 0.12 * Math.hypot(i.V[0], i.V[1]) && (rt += wa(i, [U * Dt, U * dt, 9], [U * Dt, U * dt, l - 2.2]));
    }
    const Q = Ue(ut), q = $e(15.5 * m, 64).map(([nt, gt]) => [nt, gt, l]), z = D != null && D.tint ? `<path class="swatch" style="fill:${D.tint(D.value)}" d="${cr($e(6.5 * m, 40).map(([nt, gt]) => i.p([nt, gt, l])))}"/>` : "";
    return Xe(i, T, 0, n) + Ee(i, T, "knob") + `<g class="deco">${R(M, N)}${R(j, !N)}${et}</g>` + Xe(i, E, 7, n, wo(i, T, 1)) + Ee(i, E, "knob") + `<g class="deco">${rt}${Lr(i, q)}${z}${wa(i, [(z ? 8 : 4) * m * Math.cos(Q), (z ? 8 : 4) * m * Math.sin(Q), l], [13 * m * Math.cos(Q), 13 * m * Math.sin(Q), l], "edge pointer")}</g>`;
  }
}
const Hh = "homecore-density", Oh = "homecore-physical", Nh = "homecore-physical-view", Ih = "homecore-physical-fit", Fh = "homecore-physical-binary", Wh = "homecore-physical-preview-at", je = {
  get(r) {
    try {
      return localStorage.getItem(r);
    } catch {
      return null;
    }
  },
  set(r, n) {
    try {
      localStorage.setItem(r, n);
    } catch {
    }
  }
}, W = (r) => String(r ?? "").replace(/[&<>"']/g, (n) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[n]), qh = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5"/><path d="M12 19L5 12L12 5"/></svg>', Nc = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 18L9 12L15 6"/></svg>', Ic = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6L18 18"/><path d="M18 6L6 18"/></svg>', Ns = {
  prev: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6h2v12H6zM9.5 12L18 18V6z"/></svg>',
  next: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16 6h2v12h-2zM6 18l8.5-6L6 6z"/></svg>',
  play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>',
  pause: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 5h4v14H6zM14 5h4v14h-4z"/></svg>'
}, Vh = {
  down: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 11h14v2H5z"/></svg>',
  up: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5h2v6h6v2h-6v6h-2v-6H5v-2h6z"/></svg>'
}, jh = 1, tb = 4, zh = 16, Gh = 32, eb = 128, ab = 256, $h = 16384, Uh = 1, Yh = 2, Fc = 4, Zh = 8, ob = {
  open: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 7l-5 5 5 5"/><path d="M16 7l5 5-5 5"/></svg>',
  stop: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="7" width="10" height="10" rx="2.5" fill="currentColor"/></svg>',
  close: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7l5 5-5 5"/><path d="M21 7l-5 5 5 5"/></svg>'
}, Kh = { curtain: ["mdi:curtains", "mdi:curtains-closed"], blind: ["mdi:roller-shade", "mdi:roller-shade-closed"], venetian: ["mdi:blinds-horizontal", "mdi:blinds-horizontal-closed"] }, rb = { curtain: "curtains", blind: "blind", venetian: "blinds" }, Hi = {
  light: { name: "Lights", icon: "mdi:lightbulb", colour: "#ffc107" },
  climate: { name: "Climate", icon: "mdi:home-thermometer", colour: "#ff5722" },
  security: { name: "Security", icon: "mdi:security", colour: "#607d8b" },
  media_players: { name: "Media players", icon: "mdi:multimedia", colour: "#2196f3" },
  maintenance: { name: "Maintenance", icon: "mdi:wrench", colour: "#9e9e9e" },
  energy: { name: "Energy", icon: "mdi:lightning-bolt", colour: "#ffc107" },
  // more to choose from (the leadership demo, Matt, 9 Nov), all off until switched on in Edit Home page
  covers: { name: "Covers", icon: "mdi:blinds-horizontal", colour: "#9c27b0" },
  people: { name: "People", icon: "mdi:account-multiple", colour: "#03a9f4" },
  openings: { name: "Doors and windows", icon: "mdi:door-open", colour: "#ff9800" },
  leaks: { name: "Leaks", icon: "mdi:water", colour: "#2196f3" },
  vacuum: { name: "Vacuum", icon: "mdi:robot-vacuum", colour: "#4caf50" }
}, Xh = ["covers", "people", "openings", "leaks", "vacuum"], Wc = "homecore_house", Jh = "homecore-house-used", Oi = ["switch", "fan", "input_boolean", "automation"], Qh = "homecore-house-look", nb = [["look", "Look"], ["house", "House page"], ["weather", "Weather"]], ib = [["popup", "Popup"], ["sheet", "Sheet"]], sb = [["auto", "Automatic"], ["cut", "Cut short"], ["wrap", "Two lines"], ["scroll", "Scroll"]], lb = [["day", "Daytime 06–22"], ["waking", "Waking 07–23"], ["all", "All day"]], cb = [["bitmap", "Pixel"], ["onebit", "1-bit"], ["smooth", "Smooth"], ["line", "Line"]], Ni = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7,19V17H9V19H7M11,19V17H13V19H11M15,19V17H17V19H15M7,15V13H9V15H7M11,15V13H13V15H11M15,15V13H17V15H15M7,11V9H9V11H7M11,11V9H13V11H11M15,11V9H17V11H15M7,7V5H9V7H7M11,7V5H13V7H11M15,7V5H17V7H15Z"/></svg>', db = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16,12A2,2 0 0,1 18,10A2,2 0 0,1 20,12A2,2 0 0,1 18,14A2,2 0 0,1 16,12M10,12A2,2 0 0,1 12,10A2,2 0 0,1 14,12A2,2 0 0,1 12,14A2,2 0 0,1 10,12M4,12A2,2 0 0,1 6,10A2,2 0 0,1 8,12A2,2 0 0,1 6,14A2,2 0 0,1 4,12Z"/></svg>', pb = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12,9A3,3 0 0,0 9,12A3,3 0 0,0 12,15A3,3 0 0,0 15,12A3,3 0 0,0 12,9M12,17A5,5 0 0,1 7,12A5,5 0 0,1 12,7A5,5 0 0,1 17,12A5,5 0 0,1 12,17M12,4.5C7,4.5 2.73,7.61 1,12C2.73,16.39 7,19.5 12,19.5C17,19.5 21.27,16.39 23,12C21.27,7.61 17,4.5 12,4.5Z"/></svg>', tu = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11.83,9L15,12.16C15,12.11 15,12.05 15,12A3,3 0 0,0 12,9C11.94,9 11.89,9 11.83,9M7.53,9.8L9.08,11.35C9.03,11.56 9,11.77 9,12A3,3 0 0,0 12,15C12.22,15 12.44,14.97 12.65,14.92L14.2,16.47C13.53,16.8 12.79,17 12,17A5,5 0 0,1 7,12C7,11.21 7.2,10.47 7.53,9.8M2,4.27L4.28,6.55L4.73,7C3.08,8.3 1.78,10 1,12C2.73,16.39 7,19.5 12,19.5C13.55,19.5 15.03,19.2 16.38,18.66L16.81,19.08L19.73,22L21,20.73L3.27,3M12,7A5,5 0 0,1 17,12C17,12.64 16.87,13.26 16.64,13.82L19.57,16.75C21.07,15.5 22.27,13.86 23,12C21.27,7.61 17,4.5 12,4.5C10.6,4.5 9.26,4.75 8,5.2L10.17,7.35C10.74,7.13 11.35,7 12,7Z"/></svg>', qc = '<svg class="hcBang" viewBox="2 2 20 20" aria-hidden="true"><path d="M11,15H13V17H11V15M11,7H13V13H11V7M12,2C6.47,2 2,6.5 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20Z"/></svg>', Vc = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z"/></svg>', ca = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 13C6.14 13 4.59 14.28 4.14 16H2V18H4.14C4.59 19.72 6.14 21 8 21S11.41 19.72 11.86 18H22V16H11.86C11.41 14.28 9.86 13 8 13M8 19C6.9 19 6 18.1 6 17C6 15.9 6.9 15 8 15S10 15.9 10 17C10 18.1 9.1 19 8 19M19.86 6C19.41 4.28 17.86 3 16 3S12.59 4.28 12.14 6H2V8H12.14C12.59 9.72 14.14 11 16 11S19.41 9.72 19.86 8H22V6H19.86M16 9C14.9 9 14 8.1 14 7C14 5.9 14.9 5 16 5S18 5.9 18 7C18 8.1 17.1 9 16 9Z"/></svg>', jc = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11,9H13V7H11M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M11,17H13V11H11V17Z"/></svg>', Is = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z"/></svg>', hb = '<svg class="tfMoreDropArrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 14l5-5 5 5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>', zc = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>', Uu = (r) => '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">' + r.map((n) => '<path d="' + n + '"/>').join("") + "</svg>", Fs = Uu(["M12 20H21", "M16.5 3.5C17.33 2.67 18.67 2.67 19.5 3.5C20.33 4.33 20.33 5.67 19.5 6.5L7 19L3 20L4 16L16.5 3.5Z"]), eu = Uu(["M20 6L9 17L4 12"]), Po = (r, n = "") => '<span class="tfAreaGlyph" data-icon-for="' + W(r || "") + '"' + (n ? ' data-icon-name="' + W(n) + '"' : "") + "></span>", ub = (r) => '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8l2.8 6 6.6.6-5 4.4 1.5 6.5L12 17l-5.9 3.3 1.5-6.5-5-4.4 6.6-.6z" fill="' + (r ? "currentColor" : "none") + '" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>', au = 1, ou = [["disarmed", "Off", "alarm_disarm", 0], ["armed_home", "Home", "alarm_arm_home", 1], ["armed_away", "Away", "alarm_arm_away", 2], ["armed_night", "Night", "alarm_arm_night", 4]], ru = { disarmed: "Disarmed", armed_home: "Armed home", armed_away: "Armed away", armed_night: "Armed night", armed_vacation: "Armed vacation", arming: "Arming", pending: "Pending", triggered: "Triggered", disarming: "Disarming" }, Ws = ["door", "window", "garage_door", "opening"], nu = { moisture: ["detected water", "dry"], smoke: ["detected smoke", "clear"], gas: ["detected gas", "clear"], carbon_monoxide: ["detected carbon monoxide", "clear"], safety: ["became unsafe", "safe"] }, Yn = ["light", "climate", "cover", "humidifier", "media_player", "vacuum", "lock", "alarm_control_panel", "valve", "water_heater"], fb = ["light", "switch", "fan", "lock", "cover", "climate", "humidifier", "media_player", "alarm_control_panel", "vacuum", "valve", "binary_sensor"], mb = 10, gb = 20, bb = { electricity: "mdi:lightning-bolt", solar: "mdi:solar-power-variant", gas: "mdi:fire", water: "mdi:water" }, vb = ["living room", "bedroom", "office"];
function wb(r, { config: n, getHass: i }) {
  var Op, Np, Ip;
  const l = (t) => r.getElementById(t), u = l("app"), b = n || {}, m = String(b.layout || "").toLowerCase().replace("_", "-") === "test-focus", w = String(b.page || "").toLowerCase() === "overview";
  let T = je.get(Hh) === "1", E = je.get(Oh) === "1", S = je.get(Nh) || "front", D = je.get(Ih) || "fill", N = je.get(Fh) || "toggle", M = {};
  const Y = (t) => {
    var e;
    return (e = i()) == null ? void 0 : e.callWS(t);
  }, X = (t, e, a) => Y({ type: "call_service", domain: t, service: e, service_data: a }), j = r.querySelector("#appearancePane .toggleList");
  j && !l("densityToggle") && (j.insertAdjacentHTML(
    "afterbegin",
    '<div class="toggleRow"><div><strong>Show density</strong><div class="status">Each card’s height, and how many readings fit on the screen.</div></div><button class="switch" id="densityToggle" type="button" aria-label="Show density"></button></div>'
  ), l("densityToggle").addEventListener("click", () => {
    T = !T, je.set(Hh, T ? "1" : "0"), vt();
  }));
  const R = [
    ["weather", "Weather", "The forecast under Home.", (t) => t.startsWith("weather.")],
    ["grid", "Energy", "Power from the grid, for Energy.", (t) => t.startsWith("sensor.") && Yt(t).device_class === "power" && /^(W|kW)$/.test(Yt(t).unit_of_measurement || "")],
    ["alarm", "Alarm", "The alarm in the Security popup.", (t) => t.startsWith("alarm_control_panel.")]
  ], et = (t, e, a, o) => '<div class="themeChoice" id="' + t + '" role="group" aria-label="' + e + '">' + o.map(([s, c]) => '<button class="wxLayoutBtn" type="button" aria-pressed="false" ' + a + '="' + s + '">' + c + "</button>").join("") + "</div>", rt = (t, e, a, o) => '<div class="toggleRow"' + (o ? ' id="' + o + '"' : "") + "><div><strong>" + t + "</strong>" + (e ? '<div class="status">' + e + "</div>" : "") + "</div>" + a + "</div>", ut = "homecore-card-reset-done", Q = "homecore-card-reset-copy", q = "homecore-card-reset-undone", z = (t) => /^homecore[-_]/.test(t) && !t.startsWith("homecore-dev:"), nt = (t) => Promise.race([Promise.resolve(Y({ type: "frontend/set_user_data", key: Wc, value: t })), new Promise((e) => setTimeout(e, 3e3))]).catch(() => {
  });
  function gt(t) {
    var x;
    (x = u.querySelector(".hcResetBack")) == null || x.remove(), u.insertAdjacentHTML("beforeend", '<div class="hcSecBack hcResetBack"><div class="hcSecDialog hcSecConfirm" role="alertdialog" aria-modal="true" aria-labelledby="hcResetTitle" aria-describedby="hcResetText"><div class="hcSecConfirmBody"><div class="activityTitle" id="hcResetTitle">Are you sure?</div><p id="hcResetText">Home, the dashboard and these settings go back to how HomeCore was when it was installed.</p></div><div class="hcLeFoot"><button class="hcLeCancel" type="button" data-reset-cancel>Cancel</button><button class="hcSecHold" type="button" data-reset-hold><span class="hcSecHoldFill"></span><span class="hcSecHoldLabel">Hold to reset</span></button></div></div></div>');
    const e = u.querySelector(".hcResetBack"), a = e.querySelector("[data-reset-hold]"), o = a.querySelector(".hcSecHoldFill");
    let s = null, c = !1;
    const d = () => {
      var C;
      y(), r.removeEventListener("keydown", _, !0), e.remove(), (C = t == null ? void 0 : t.focus) == null || C.call(t, { preventScroll: !0 });
    }, f = async () => {
      if (!c) {
        c = !0, clearTimeout(vn);
        try {
          const C = Object.keys(localStorage).filter(z);
          sessionStorage.setItem(Q, JSON.stringify({ local: Object.fromEntries(C.map((A) => [A, localStorage.getItem(A)])), house: _t })), C.forEach((A) => localStorage.removeItem(A)), sessionStorage.setItem(ut, "1");
        } catch {
        }
        await nt({}), location.reload();
      }
    }, h = () => {
      if (s) return;
      const C = performance.now();
      a.classList.add("holding");
      const A = (I) => {
        s && (o.style.width = Math.min(1, (I - C) / 1200) * 100 + "%", s.frame = requestAnimationFrame(A));
      };
      s = { done: setTimeout(() => {
        o.style.width = "100%", f();
      }, 1200), frame: requestAnimationFrame(A) };
    };
    function y() {
      !s || c || (clearTimeout(s.done), cancelAnimationFrame(s.frame), s = null, a.classList.remove("holding"), o.style.width = "0%");
    }
    const _ = (C) => {
      C.key === "Escape" && (C.preventDefault(), C.stopPropagation(), d());
    };
    r.addEventListener("keydown", _, !0), a.addEventListener("pointerdown", (C) => {
      if (C.button === 0) {
        C.preventDefault();
        try {
          a.setPointerCapture(C.pointerId);
        } catch {
        }
        h();
      }
    }), a.addEventListener("pointerup", y), a.addEventListener("pointercancel", y), a.addEventListener("pointerleave", y), a.addEventListener("keydown", (C) => {
      (C.key === "Enter" || C.key === " ") && !C.repeat && (C.preventDefault(), h());
    }), a.addEventListener("keyup", (C) => {
      (C.key === "Enter" || C.key === " ") && y();
    }), e.addEventListener("click", (C) => {
      (C.target === e || C.target.closest("[data-reset-cancel]")) && d();
    }), a.focus({ preventScroll: !0 });
  }
  (() => {
    let t = null, e = !1;
    try {
      t = sessionStorage.getItem(ut), e = sessionStorage.getItem(q) === "1", sessionStorage.removeItem(ut), sessionStorage.removeItem(q);
    } catch {
    }
    if (!t) return;
    const a = async () => {
      let o;
      try {
        o = JSON.parse(sessionStorage.getItem(Q) || "null");
      } catch {
      }
      if (o) {
        clearTimeout(vn);
        try {
          Object.keys(localStorage).filter(z).forEach((s) => localStorage.removeItem(s)), Object.entries(o.local || {}).forEach(([s, c]) => {
            c != null && localStorage.setItem(s, c);
          }), sessionStorage.removeItem(Q), sessionStorage.setItem(ut, "1"), sessionStorage.setItem(q, "1");
        } catch {
          return;
        }
        await nt(o.house || {}), location.reload();
      }
    };
    setTimeout(() => {
      var o;
      return (o = l("settingsNav")) == null ? void 0 : o.click();
    }, 0), setTimeout(() => e ? Aa("Reset undone") : Aa("HomeCore reset", a, 4e3), 800);
  })();
  function Dt() {
    var tt, H;
    if (!m || l("housePane")) return;
    const t = l("settingsView");
    t.querySelector(".settingsTitle").textContent = "HomeCore settings";
    const e = [["look", "Appearance"], ["lights", "Lights"], ["sources", "Sources"], ["sums", "Summaries"], ["phys", "Physical"]], a = ($, ot) => '<div class="houseTab' + ($ === "look" ? " active" : "") + '" data-house-pane="' + $ + '"><section class="card">' + ot + "</section></div>";
    t.querySelector(".rubberTabs").insertAdjacentHTML("afterend", '<div class="settingsPane active" id="housePane"><div class="tabs rubberTabs houseTabs"><div class="rubberIndicator" aria-hidden="true"></div>' + e.map(([$, ot]) => '<button class="tab segBtn' + ($ === "look" ? " active" : "") + '" type="button" data-house-tab="' + $ + '">' + ot + "</button>").join("") + "</div>" + // Appearance in groups (Matt, 8 Nov), each one's title inside its card as a card header (Matt, 9 Nov)
    a("look", nb.map(([$, ot]) => '<div class="tfSetGroup"><div class="toggleList" data-look-group="' + $ + '"><div class="tfCardTitle">' + ot + "</div></div></div>").join("")) + // Lights as cards by default, with a Cards | Table choice (Matt, 9 Nov)
    a("lights", '<div class="tfLightView"><div class="themeChoice" role="group" aria-label="Show lights as"><button class="wxLayoutBtn" type="button" data-light-view="cards">Cards</button><button class="wxLayoutBtn" type="button" data-light-view="table">Table</button></div></div><p class="note tfTableNote">This is an example of a table. It is not how to control features in lights.</p><div class="metaTableWrap"><table class="metaTable tfLightTable"><thead><tr><th>Light</th><th>Room</th><th>Now</th><th class="metaSwitchCol">Favourite</th><th>Tile</th><th>Pad</th></tr></thead><tbody id="lightRows"></tbody></table></div><div class="tfLightCards" id="lightCards"></div>') + a("phys", '<div class="toggleList" data-phys-list></div>') + a("sources", '<div class="toggleList">' + R.map(([$, ot, yt]) => rt(ot, yt, '<select class="settingsSelect" data-source="' + $ + '" aria-label="' + ot + '"></select>')).join("") + "</div>") + a("sums", '<div class="toggleList">' + Object.entries(Hi).map(([$, ot]) => rt(ot.name, "", '<button class="switch" type="button" role="switch" data-sum-toggle="' + $ + '" aria-label="' + ot.name + ' summary"></button>')).join("") + "</div>") + "</div>");
    const o = ($) => t.querySelector('[data-look-group="' + $ + '"]'), s = ($) => $ == null ? void 0 : $.closest(".toggleRow");
    [s(t.querySelector(".themeBtn"))].forEach(($) => $ && o("look").appendChild($));
    const c = s(l("densityToggle"));
    c && (c.hidden = !0), [s(l("moreInfoChoice")), s(l("namesChoice"))].forEach(($) => $ && o("house").appendChild($)), o("house").insertAdjacentHTML("beforeend", rt("Lights", "How lights show on the house page.", et("lightsChoice", "Lights", "data-lights", [["tile", "HomeCore tile"], ["dac", "Dual Axis Controller"]]), "lightsRow") + rt("Pad", "What the Dual Axis Controller’s pad sets on its tile.", et("dacPadChoice", "Pad", "data-dac-pad", [["temperature", "Temperature"], ["colour", "Colour"]]), "dacPadRow"));
    const d = t.querySelector("[data-phys-list]");
    d.insertAdjacentHTML("beforeend", rt("Physical controls", "Buttons, rockers, faders, dials and switches you press, drawn in lines, in the more info space.", '<button class="switch" type="button" role="switch" id="physToggle" aria-label="Physical controls"></button>') + rt("Angle", "Where the physical controls are seen from.", et("physViewChoice", "Angle", "data-phys-view", [["iso", "Isometric"], ["three", "Three-quarter"], ["tilted", "Tilted"], ["front", "Front"], ["flat", "Flat"]]), "physViewRow") + rt("Fit", "Keep each control’s drawn size, or stretch it to fill the space.", et("physFitChoice", "Fit", "data-phys-fit", [["drawn", "As drawn"], ["fill", "Fill"]]), "physFitRow") + rt("On and off", "How anything that is only on or off shows: switches, plugs, locks, simple lights and fans.", et("physBinaryChoice", "On and off", "data-phys-binary", [["toggle", "Toggle"], ["rocker", "Rocker"]]), "physBinaryRow"));
    const f = () => {
      const $ = l("physToggle");
      $.classList.toggle("on", E), $.setAttribute("aria-checked", String(E)), l("physViewRow").hidden = l("physFitRow").hidden = l("physBinaryRow").hidden = !E, t.querySelectorAll("[data-phys-view]").forEach((ot) => ot.setAttribute("aria-pressed", String(ot.dataset.physView === S))), t.querySelectorAll("[data-phys-fit]").forEach((ot) => ot.setAttribute("aria-pressed", String(ot.dataset.physFit === D))), t.querySelectorAll("[data-phys-binary]").forEach((ot) => ot.setAttribute("aria-pressed", String(ot.dataset.physBinary === N)));
    };
    d.addEventListener("click", ($) => {
      const ot = $.target.closest("#physToggle,[data-phys-view],[data-phys-fit],[data-phys-binary]");
      ot && (ot.id === "physToggle" && (E = !E, je.set(Oh, E ? "1" : "0"), wr.clear()), ot.dataset.physView && (S = ot.dataset.physView, je.set(Nh, S), wr.forEach((yt) => yt.ctls.forEach((Lt) => Lt.setCamera(S)))), ot.dataset.physFit && (D = ot.dataset.physFit, je.set(Ih, D), wr.forEach((yt) => yt.ctls.forEach((Lt) => Lt.setFill(D === "fill")))), ot.dataset.physBinary && (N = ot.dataset.physBinary, je.set(Fh, N), wr.clear()), f(), (ot.id === "physToggle" || ot.dataset.physBinary) && Ja(), x(ot.closest(".toggleRow")));
    }), f();
    let h = null;
    const y = () => {
      !h || h.hidden || (h.classList.remove("in"), setTimeout(() => {
        h.classList.contains("in") || (h.hidden = !0);
      }, 220));
    };
    function _($, ot) {
      const yt = h.offsetWidth, Lt = h.offsetHeight;
      h.style.left = Math.max(8, Math.min(window.innerWidth - yt - 8, $)) + "px", h.style.top = Math.max(8, Math.min(window.innerHeight - Lt - 8, ot)) + "px", h.classList.add("placed");
    }
    function x($) {
      const ot = r.querySelector("#app");
      if (!ot) return;
      if (!h) {
        h = document.createElement("div"), h.className = "tfPhysPreview", h.hidden = !0, h.setAttribute("role", "dialog"), h.setAttribute("aria-label", "Physical controls preview"), h.innerHTML = '<div class="tfPhysPreviewHead" title="Drag to move"><span class="tfPhysGrip" aria-hidden="true"></span><span class="activityTitle">Preview</span><button class="tfBack" type="button" data-preview-close aria-label="Close preview">' + Ic + '</button></div><div class="tfPhysPreviewRow"></div><div class="tfPhysPreviewNote">Off: popups show their usual controls.</div>', ot.appendChild(h), h.querySelector("[data-preview-close]").addEventListener("click", y);
        const mt = h.querySelector(".tfPhysPreviewHead");
        mt.addEventListener("pointerdown", (Ct) => {
          if (Ct.button > 0 || Ct.target.closest("button")) return;
          Ct.preventDefault();
          const ae = h.getBoundingClientRect(), re = Ct.clientX - ae.left, he = Ct.clientY - ae.top;
          try {
            mt.setPointerCapture(Ct.pointerId);
          } catch {
          }
          h.classList.add("dragging");
          const be = (zt) => _(zt.clientX - re, zt.clientY - he), qt = () => {
            mt.removeEventListener("pointermove", be), mt.removeEventListener("pointerup", qt), mt.removeEventListener("pointercancel", qt), h.classList.remove("dragging");
            const zt = h.getBoundingClientRect();
            je.set(Wh, JSON.stringify([Math.round(zt.left), Math.round(zt.top)]));
          };
          mt.addEventListener("pointermove", be), mt.addEventListener("pointerup", qt), mt.addEventListener("pointercancel", qt);
        }), window.addEventListener("resize", () => {
          if (h.classList.contains("placed")) {
            const Ct = h.getBoundingClientRect();
            _(Ct.left, Ct.top);
          }
        });
      }
      const yt = (() => {
        try {
          return JSON.parse(je.get(Wh) || "null");
        } catch {
          return null;
        }
      })(), Lt = h.querySelector(".tfPhysPreviewRow");
      if (h.dataset.binary !== N) {
        h.dataset.binary = N;
        const mt = [[N === "rocker" ? "Rocker" : "Toggle", "Switch"], ["Fader", "Light"], ["Dial", "Thermostat"]];
        Lt.innerHTML = mt.map(([, re]) => '<div class="tfPhysPreviewCell"><div class="tfMoreSpace tfPhys"></div><span>' + re + "</span></div>").join("");
        const Ct = Lt.querySelectorAll(".tfPhys"), ae = { camera: S, fill: D === "fill" };
        h.ctls = [
          N === "rocker" ? new Oc(Ct[0], { ...ae, on: !0, label: "Sample switch" }) : new Rh(Ct[0], { ...ae, on: !0, label: "Sample switch" }),
          ...yp(Ct[1], { ...ae, label: "Sample light" }, null, () => {
          }).ctls,
          new Ph(Ct[2], { ...ae, value: 21.5, now: 19.5, min: 10, max: 30, label: "Sample thermostat target" })
        ];
      } else h.ctls.forEach((mt) => {
        mt.setCamera(S), mt.setFill(D === "fill");
      });
      h.classList.toggle("off", !E), h.hidden && (h.hidden = !1, yt && _(yt[0], yt[1]), h.offsetWidth), h.classList.add("in"), ($ && !h.classList.contains("placed") ? $.getBoundingClientRect().bottom - (h.getBoundingClientRect().top - 16) : 0) > 0 && $.scrollIntoView({ block: "center", behavior: Ge() ? "instant" : "smooth" });
    }
    ["#homeNav", "#settingsBack", "#tvNav"].forEach(($) => {
      var ot;
      return (ot = r.querySelector($)) == null ? void 0 : ot.addEventListener("click", y);
    }), [s(l("hoursChoice")), s(l("wxStyleChoice"))].forEach(($) => $ && o("weather").appendChild($)), o("weather").closest(".tfSetGroup").insertAdjacentHTML("afterend", '<div class="tfSetGroup"><div class="toggleList"><div class="tfCardTitle">Reset</div>' + rt("Back to the start", "Home, the dashboard and these settings go back to how HomeCore was when it was installed.", '<button class="pill" type="button" data-card-reset>Reset</button>') + "</div></div>"), t.querySelector("[data-card-reset]").addEventListener("click", ($) => gt($.currentTarget));
    const C = l("housePane"), A = C.querySelector(".houseTabs"), I = A.querySelector(".rubberIndicator"), F = "homecore-light-view", B = ($) => {
      C.classList.toggle("tfLightCardsOn", $ === "cards"), C.querySelectorAll("[data-light-view]").forEach((ot) => ot.setAttribute("aria-pressed", String(ot.dataset.lightView === $))), je.set(F, $);
    };
    B(je.get(F) === "table" ? "table" : "cards"), C.querySelector(".tfLightView").addEventListener("click", ($) => {
      const ot = $.target.closest("[data-light-view]");
      ot && B(ot.dataset.lightView);
    }), new ResizeObserver(() => U()).observe(C), (H = (tt = document.fonts) == null ? void 0 : tt.ready) == null || H.then(() => U());
    const L = ($) => {
      const ot = A.querySelector(".tab.active");
      I.style.transition = "none", $ ? Ii(I, I.offsetLeft, I.offsetWidth, ot.offsetLeft, ot.offsetWidth) : (I.style.left = ot.offsetLeft + "px", I.style.width = ot.offsetWidth + "px");
    };
    new ResizeObserver(() => L(!1)).observe(A), C.addEventListener("click", ($) => {
      const ot = $.target.closest("[data-house-tab]");
      if (ot) {
        A.querySelectorAll(".tab").forEach((mt) => mt.classList.toggle("active", mt === ot)), C.querySelectorAll(".houseTab").forEach((mt) => mt.classList.toggle("active", mt.dataset.housePane === ot.dataset.houseTab)), ot.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "smooth" }), L(!0), U();
        return;
      }
      const yt = $.target.closest("[data-light-fav]");
      if (yt) {
        rd(yt.dataset.lightFav);
        return;
      }
      const Lt = $.target.closest("[data-light-pick]");
      if (Lt) {
        const [mt, Ct] = Lt.dataset.lightPick.split("|"), ae = { ...oe[mt] };
        Lt.dataset.v ? ae[Ct] = Lt.dataset.v : delete ae[Ct], oe[mt] = ae, Io(), [...P.keys()].filter((re) => re.endsWith(":" + Ct)).forEach((re) => P.delete(re)), Ja();
        return;
      }
      const Wt = $.target.closest("[data-lights],[data-dac-pad],[data-sum-toggle]");
      if (!(!Wt || Wt.disabled)) {
        if (Wt.dataset.lights && (oe.lights = Wt.dataset.lights), Wt.dataset.dacPad && (oe.dacPad = Wt.dataset.dacPad), (Wt.dataset.lights || Wt.dataset.dacPad) && (Io(), P.clear()), Wt.dataset.sumToggle) {
          const mt = Wt.dataset.sumToggle, Ct = new Set(_t.hiddenSums || []);
          Ct.has(mt) ? Ct.delete(mt) : Ct.add(mt), _t = { ..._t, hiddenSums: [...Ct] }, za();
        }
        Ja();
      }
    }), C.addEventListener("change", ($) => {
      const ot = $.target;
      ot.dataset.source && (_t = { ..._t, sources: { ..._t.sources || {}, [ot.dataset.source]: ot.value || void 0 } }, za());
      const yt = ot.dataset.lightStyle || ot.dataset.lightPad;
      if (yt) {
        const Lt = ot.dataset.lightStyle ? "lightStyles" : "lightPads", Wt = { ...oe[Lt] };
        ot.value ? Wt[yt] = ot.value : delete Wt[yt], oe[Lt] = Wt, Io(), [...P.keys()].filter((mt) => mt.endsWith(":" + yt)).forEach((mt) => P.delete(mt));
      }
      Ja();
    });
  }
  function dt() {
    var x, C;
    Z() && k();
    const t = l("housePane");
    if (!t) return;
    const e = !!customElements.get(p);
    t.querySelectorAll("[data-lights]").forEach((A) => A.setAttribute("aria-pressed", String(A.dataset.lights === oe.lights))), l("lightsRow").querySelector(".status").textContent = e || !Z() ? "How lights show on the house page." : v === "failed" ? "The Dual Axis Controller didn't load. Check the connection, or install it from HACS." : "Getting the Dual Axis Controller…", t.querySelectorAll("[data-dac-pad]").forEach((A) => A.setAttribute("aria-pressed", String(A.dataset.dacPad === oe.dacPad))), l("dacPadRow").hidden = !Z();
    for (const A of t.querySelectorAll("[data-source]")) {
      if (A === r.activeElement) continue;
      const [I] = R.find(([B]) => B === A.dataset.source), F = Object.keys(M).filter(R.find(([B]) => B === I)[3]).sort((B, L) => wt(B).localeCompare(wt(L)));
      A.dataset.sig !== F.join(",") && (A.innerHTML = '<option value="">Automatic</option>' + F.map((B) => '<option value="' + W(B) + '">' + W(wt(B)) + "</option>").join(""), A.dataset.sig = F.join(",")), A.value = F.includes((x = _t.sources) == null ? void 0 : x[I]) ? _t.sources[I] : "";
    }
    t.querySelectorAll("[data-sum-toggle]").forEach((A) => {
      const I = !(_t.hiddenSums || []).includes(A.dataset.sumToggle);
      A.classList.toggle("on", I), A.setAttribute("aria-checked", String(I));
    });
    const a = l("lightRows"), o = l("lightCards"), s = r.activeElement, c = a != null && a.contains(s) || o != null && o.contains(s) ? s : null;
    if (!a || c != null && c.matches("select")) {
      U();
      return;
    }
    const d = new Set(ia()), f = (A, I, F, B) => '<option value="' + A + '"' + (A === F ? " selected" : "") + ">" + I + "</option>", h = Object.keys(M).filter((A) => A.startsWith("light.")).sort((A, I) => !Se.get(A) - !Se.get(I) || (Se.get(A) || "").localeCompare(Se.get(I) || "") || wt(A).localeCompare(wt(I))).map((A) => {
      const I = oe.lightStyles[A] || "", F = oe.lightPads[A] || "", B = d.has(A), L = W(wt(A));
      return "<tr><td><strong>" + L + "</strong></td><td>" + W(Se.get(A) || "—") + "</td><td>" + W(qe(A)) + '</td><td class="metaSwitchCol"><button class="switch' + (B ? " on" : "") + '" type="button" role="switch" aria-checked="' + B + '" data-light-fav="' + W(A) + '" aria-label="' + L + ' is a favourite"></button></td><td><select class="settingsSelect" data-light-style="' + W(A) + '" aria-label="' + L + ' tile">' + f("", "Default", I) + f("tile", "HomeCore tile", I) + f("dac", "Dual Axis Controller", I) + '</select></td><td><select class="settingsSelect" data-light-pad="' + W(A) + '" aria-label="' + L + ' pad"' + (V(A) ? "" : " disabled") + ">" + f("", "Default", F) + f("temperature", "Temperature", F) + f("colour", "Colour", F) + "</select></td></tr>";
    }).join(""), y = (A, I, F, B, L) => '<div class="themeChoice" role="group" aria-label="' + F + '">' + B.map(([tt, H]) => '<button class="wxLayoutBtn" type="button" aria-pressed="' + (tt === L) + '" data-light-pick="' + A + "|" + W(I) + '" data-v="' + tt + '">' + H + "</button>").join("") + "</div>", _ = Object.keys(M).filter((A) => A.startsWith("light.")).sort((A, I) => !Se.get(A) - !Se.get(I) || (Se.get(A) || "").localeCompare(Se.get(I) || "") || wt(A).localeCompare(wt(I))).map((A) => {
      const I = d.has(A), F = W(wt(A)), B = [Se.get(A), qe(A)].filter(Boolean).map(W).join(" · ");
      return '<div class="toggleList"><div class="toggleRow"><div><strong>' + F + '</strong><div class="status">' + B + "</div></div></div>" + rt("Favourite", "", '<button class="switch' + (I ? " on" : "") + '" type="button" role="switch" aria-checked="' + I + '" data-light-fav="' + W(A) + '" aria-label="' + F + ' is a favourite"></button>') + rt("Tile", "", y("lightStyles", A, F + " tile", [["", "Default"], ["tile", "HomeCore tile"], ["dac", "Dual Axis Controller"]], oe.lightStyles[A] || "")) + (V(A) ? rt("Pad", "", y("lightPads", A, F + " pad", [["", "Default"], ["temperature", "Temperature"], ["colour", "Colour"]], oe.lightPads[A] || "")) : "") + "</div>";
    }).join("");
    a.dataset.html !== h && (a.innerHTML = h, a.dataset.html = h), o.dataset.html !== _ && (o.innerHTML = _, o.dataset.html = _), c != null && c.dataset.lightFav && ((C = (o.contains(c) ? o : a).querySelector('[data-light-fav="' + CSS.escape(c.dataset.lightFav) + '"]')) == null || C.focus({ preventScroll: !0 })), U();
  }
  function U() {
    var e, a, o;
    const t = l("housePane");
    if (t)
      for (const s of t.querySelectorAll(".themeChoice")) {
        const c = [...s.querySelectorAll("button")];
        let d = (e = s.nextElementSibling) != null && e.classList.contains("tfChoiceList") ? s.nextElementSibling : null;
        if (!d) {
          d = document.createElement("select"), d.className = "settingsSelect tfChoiceList", d.setAttribute("aria-label", s.getAttribute("aria-label") || ((o = (a = s.closest(".toggleRow")) == null ? void 0 : a.querySelector("strong")) == null ? void 0 : o.textContent) || ""), d.addEventListener("change", () => {
            var x;
            return (x = c[Number(d.value)]) == null ? void 0 : x.click();
          }), s.after(d);
          const _ = () => {
            d.innerHTML = c.map((C, A) => '<option value="' + A + '"' + (C.disabled ? " disabled" : "") + ">" + W(C.textContent) + "</option>").join("");
            const x = c.findIndex((C) => C.getAttribute("aria-pressed") === "true" || C.classList.contains("active"));
            x >= 0 && (d.value = String(x));
          };
          new MutationObserver(_).observe(s, { subtree: !0, attributes: !0, attributeFilter: ["aria-pressed", "class", "disabled"] }), _();
        }
        const f = (_) => {
          s.hidden !== !_ && (s.hidden = !_), d.hidden !== _ && (d.hidden = _);
        };
        if (c.length > 3) {
          f(!1);
          continue;
        }
        if (!s.getClientRects().length && !d.getClientRects().length) {
          d.dataset.fit || f(!0);
          continue;
        }
        const h = s.hidden;
        s.hidden = !1;
        const y = c.every((_) => _.scrollWidth <= _.clientWidth + 1);
        s.hidden = h, f(y), d.dataset.fit = "1";
      }
  }
  const Ft = document.createElement("div");
  Ft.className = "densityBadge", Ft.setAttribute("aria-live", "polite"), Ft.hidden = !0, u.appendChild(Ft);
  let K = 0;
  function it() {
    if (!T) return;
    const t = l("homeView"), e = (c) => c.offsetParent !== null && !c.closest("[hidden]");
    t.querySelectorAll(":scope .card, :scope .tfAction").forEach((c) => {
      e(c) && (c.dataset.h = Math.round(c.getBoundingClientRect().height) + " px");
    });
    const a = [...t.querySelectorAll(".activityRow, .tfAction, .wxNow")].filter(e), o = window.innerHeight, s = a.filter((c) => {
      const d = c.getBoundingClientRect();
      return d.height > 0 && d.top >= 0 && d.bottom <= o + 0.5;
    }).length;
    Ft.hidden = !t.classList.contains("active"), Ft.innerHTML = "<b>" + s + "</b><small>of " + a.length + " readings on screen</small>";
  }
  const ct = () => {
    T && requestAnimationFrame(it);
  };
  function vt() {
    var t;
    u.classList.toggle("showDensity", T), (t = l("densityToggle")) == null || t.classList.toggle("on", T), Ft.hidden = !T, clearInterval(K), T && (K = setInterval(it, 1e3), it());
  }
  window.addEventListener("scroll", ct, { capture: !0, passive: !0 }), window.addEventListener("resize", ct, { passive: !0 });
  const O = r.querySelector("#homeView .grid"), st = document.createElement("style");
  r.appendChild(st);
  const pt = new ResizeObserver(() => Kt()), xt = /* @__PURE__ */ new Set(), St = (t) => {
    const e = t.getBoundingClientRect().height;
    return Math.abs(e - t.offsetHeight) < 1 ? e : t.offsetHeight;
  };
  function Kt() {
    const t = u.classList.contains("tfAreaOpen") && !u.classList.contains("tfWeatherOpen");
    if (O.classList.toggle("tfStack", t), xt.forEach((h) => {
      (!t || !h.isConnected) && (pt.unobserve(h), xt.delete(h));
    }), !t) {
      st.textContent = "";
      return;
    }
    const e = getComputedStyle(O), a = parseFloat(e.columnGap) || 0, o = e.gridTemplateColumns.split(" ").length, s = [...O.children].filter((h) => h.dataset.k && h.offsetParent);
    st.disabled = !0;
    const c = s.map((h) => {
      const y = getComputedStyle(h), _ = /span (\d+)/.exec(y.gridColumnStart + " " + y.gridColumnEnd);
      return Math.min(o, _ ? +_[1] : y.gridColumnEnd === "-1" ? o : 1);
    });
    st.disabled = !1;
    let d = 0;
    const f = s.map((h, y) => {
      xt.has(h) || (xt.add(h), pt.observe(h));
      const _ = c[y];
      d + _ > o && (d = 0);
      const x = d + 1;
      return d = (d + _) % o, '#homeView .grid.tfStack>[data-k="' + CSS.escape(h.dataset.k) + '"]{grid-column:' + x + " / span " + _ + ";grid-row-end:span " + Math.max(1, Math.ceil(St(h) + a)) + "}";
    }).join(`
`);
    st.textContent !== f && (st.textContent = f);
  }
  new MutationObserver(Kt).observe(O, { childList: !0 }), new MutationObserver(Kt).observe(u, { attributes: !0, attributeFilter: ["class"] });
  let ee = null, Me = null, ht = null;
  const Dr = /* @__PURE__ */ new Map(), Er = /* @__PURE__ */ new Map(), qa = /* @__PURE__ */ new Map(), ha = /* @__PURE__ */ new Set(), Va = /* @__PURE__ */ new Map(), jt = (t) => Va.set(t, (Va.get(t) || 0) + 1), ye = () => [.../* @__PURE__ */ new Set([...qa.keys(), ...ha])];
  let xo = !1, io = 0;
  const ji = 6;
  let gn = null;
  const No = /* @__PURE__ */ new Map(), ja = /* @__PURE__ */ new Map(), zi = /* @__PURE__ */ new Map();
  let _t = { favourites: null }, Br = {}, Qn = {}, Gi = [], bn = null;
  const Pr = (() => {
    try {
      return JSON.parse(je.get(Jh)) || {};
    } catch {
      return {};
    }
  })();
  let Se = /* @__PURE__ */ new Map(), vn = 0;
  function za() {
    clearTimeout(vn), vn = setTimeout(() => Promise.resolve(Y({ type: "frontend/set_user_data", key: Wc, value: _t })).catch(() => {
    }), 400);
  }
  const oe = (() => {
    let t = {};
    try {
      t = JSON.parse(je.get(Qh)) || {};
    } catch {
    }
    const e = (a, o) => Object.fromEntries(Object.entries(a || {}).filter(([, s]) => o.includes(s)));
    return {
      more: t.more === "sheet" ? "sheet" : "popup",
      names: t.namesPicked && ["auto", "cut", "wrap", "scroll"].includes(t.names) ? t.names : "scroll",
      namesPicked: !!t.namesPicked,
      hoursWindow: ["day", "waking", "all"].includes(t.hoursWindow) ? t.hoursWindow : "day",
      wxStyle: ["bitmap", "onebit", "smooth", "line"].includes(t.wxStyle) ? t.wxStyle : "bitmap",
      lights: t.lights === "dac" ? "dac" : "tile",
      dacPad: t.dacPad === "colour" ? "colour" : "temperature",
      lightStyles: e(t.lightStyles, ["tile", "dac"]),
      lightPads: e(t.lightPads, ["temperature", "colour"])
    };
  })(), Io = () => je.set(Qh, JSON.stringify(oe)), ti = () => {
    u.dataset.more = oe.more, u.dataset.names = oe.names, Xl();
  };
  m && j && !l("moreInfoChoice") && (l("densityToggle").closest(".toggleRow").insertAdjacentHTML(
    "afterend",
    '<div class="toggleRow"><div><strong>More info</strong><div class="status">How a device opens on the house page.</div></div><div class="themeChoice" id="moreInfoChoice" role="group" aria-label="More info">' + ib.map(([t, e]) => '<button class="wxLayoutBtn" type="button" aria-pressed="' + (oe.more === t) + '" data-more-style="' + t + '">' + e + "</button>").join("") + "</div></div>"
  ), l("moreInfoChoice").addEventListener("click", (t) => {
    const e = t.target.closest("[data-more-style]");
    e && (oe.more = e.dataset.moreStyle, Io(), ti(), l("moreInfoChoice").querySelectorAll("[data-more-style]").forEach((a) => a.setAttribute("aria-pressed", String(a === e))));
  }), l("moreInfoChoice").closest(".toggleRow").insertAdjacentHTML(
    "afterend",
    '<div class="toggleRow"><div><strong>Long names</strong><div class="status">How a name or state too long for its space shows.</div></div><div class="themeChoice" id="namesChoice" role="group" aria-label="Long names">' + sb.map(([t, e]) => '<button class="wxLayoutBtn" type="button" aria-pressed="' + (oe.names === t) + '" data-names-style="' + t + '">' + e + "</button>").join("") + "</div></div>"
  ), l("namesChoice").addEventListener("click", (t) => {
    const e = t.target.closest("[data-names-style]");
    e && (oe.names = e.dataset.namesStyle, oe.namesPicked = !0, Io(), ti(), l("namesChoice").querySelectorAll("[data-names-style]").forEach((a) => a.setAttribute("aria-pressed", String(a === e))));
  }), l("namesChoice").closest(".toggleRow").insertAdjacentHTML(
    "afterend",
    '<div class="toggleRow"><div><strong>Next hours</strong><div class="status">The hours each day shows on the Weather page.</div></div><div class="themeChoice" id="hoursChoice" role="group" aria-label="Next hours">' + lb.map(([t, e]) => '<button class="wxLayoutBtn" type="button" aria-pressed="' + (oe.hoursWindow === t) + '" data-hours-window="' + t + '">' + e + "</button>").join("") + "</div></div>"
  ), l("hoursChoice").addEventListener("click", (t) => {
    const e = t.target.closest("[data-hours-window]");
    e && (oe.hoursWindow = e.dataset.hoursWindow, Io(), Re == null || Re.refresh(), l("hoursChoice").querySelectorAll("[data-hours-window]").forEach((a) => a.setAttribute("aria-pressed", String(a === e))));
  }), l("hoursChoice").closest(".toggleRow").insertAdjacentHTML(
    "afterend",
    '<div class="toggleRow"><div><strong>Weather art</strong><div class="status">How the weather and the sky are drawn.</div></div><div class="themeChoice" id="wxStyleChoice" role="group" aria-label="Weather art">' + cb.map(([t, e]) => '<button class="wxLayoutBtn" type="button" aria-pressed="' + (oe.wxStyle === t) + '" data-wx-style="' + t + '">' + e + "</button>").join("") + "</div></div>"
  ), l("wxStyleChoice").addEventListener("click", (t) => {
    const e = t.target.closest("[data-wx-style]");
    e && (oe.wxStyle = e.dataset.wxStyle, Io(), Re == null || Re.setStyle(oe.wxStyle), He == null || He.forEach((a) => a.setStyle(oe.wxStyle)), l("wxStyleChoice").querySelectorAll("[data-wx-style]").forEach((a) => a.setAttribute("aria-pressed", String(a === e))));
  })), Dt();
  let Ut = { rooms: [], vacuums: [], homeVacuums: [], grid: null, security: { alarms: [], locks: [], openings: [] } };
  const Ba = /* @__PURE__ */ new Map();
  let ei = "";
  const $i = m ? k0({ onChange: () => Ne() }) : null;
  m && u.classList.add("house");
  const Pa = Object.assign(document.createElement("div"), { className: "tfBento" });
  let Re = null, Ui = null, Rr = !1;
  function Yi(t) {
    const e = gi();
    if (u.classList.toggle("houseBento", !!e), Re && (Ui !== e || t == null) && (Re.destroy(), Re = null), !e || t == null) {
      Pa.remove();
      return;
    }
    Pa.isConnected || O.append(Pa), Pa.style.order = t, !Re && !Rr && (Re = Ch(Pa, { getHass: i, entityId: e, style: oe.wxStyle, hoursWindow: () => oe.hoursWindow, radarSource: oi }), Ui = e);
  }
  const wn = [
    ["wx", ["current"]],
    ["avg", ["compared_to_average"]],
    ["aq", ["aq_tile"]],
    ["pollen", ["pollen_tile"]],
    ["radar", ["radar_tile"]],
    ["hourly", ["hourly"]],
    ["sun", ["sun"]],
    ["moon", ["moon"]],
    ["uv", ["uv_index"]],
    ["humidity", ["humidity"]],
    ["pressure", ["pressure"]],
    ["wind", ["wind"]],
    ["visibility", ["visibility"]]
  ], Fo = wn.map(([t]) => t), dr = ["aq", "pollen", "radar", "hourly", "sun", "moon", "uv", "humidity", "pressure", "wind", "visibility"], Xs = { hourly: 2 }, ko = Object.fromEntries(wn.map(([t]) => [t, Object.assign(document.createElement("div"), { className: "tfDashBento tfDash-" + t })]));
  let He = null, ai = null;
  function Zi(t) {
    const e = gi();
    He && ai !== e && (He.forEach((a) => a.destroy()), He = null), Object.values(ko).forEach((a) => e ? !a.isConnected && O.append(a) : a.remove()), e && !He && !Rr && (He = /* @__PURE__ */ new Map(), ai = e), Ki();
  }
  const oi = () => {
    var t;
    return ((t = le().opts.radar) == null ? void 0 : t.source) || "rainviewer";
  }, Js = () => [["rainviewer", "RainViewer"], ...Object.values(M).filter((t) => t.entity_id.startsWith("camera.")).sort((t, e) => wt(t.entity_id).localeCompare(wt(e.entity_id))).map((t) => ["camera:" + t.entity_id, wt(t.entity_id)])];
  function Ki() {
    if (!He || Rr) return;
    const t = new Set(le().hidden);
    wn.forEach(([e, a]) => {
      He.has(e) || t.has(e) && !(ie != null && ie.fromTray && ie.key === e) || He.set(e, Ch(ko[e], { getHass: i, entityId: ai, style: oe.wxStyle, cards: a, onOpen: e === "wx" ? () => $l("weather") : void 0, radarSource: oi }));
    });
  }
  const Yt = (t) => {
    var e;
    return ((e = M[t]) == null ? void 0 : e.attributes) || {};
  }, wt = (t) => Yt(t).friendly_name || t, xe = (t, e) => bo(t) || (Number(Yt(t).supported_features) & e) === e, $t = (t) => {
    const e = String(t ?? "").replace(/_/g, " ");
    return e.charAt(0).toUpperCase() + e.slice(1);
  }, ze = (t, e = 1) => Number(t).toLocaleString(void 0, { minimumFractionDigits: e, maximumFractionDigits: e }), so = (t) => (t == null ? void 0 : t.state) === "on" ? t.attributes.brightness != null ? Math.max(1, Math.round(t.attributes.brightness / 2.55)) : 100 : 0, Hr = (t) => Yt(t).supported_color_modes || [], Qs = (t, e) => [5, 3, 1].map((a) => {
    const o = (a + t / 60) % 6;
    return 255 * (1 - e / 100 * Math.max(0, Math.min(o, 4 - o, 1)));
  }), lo = (t) => (t /= 255, t <= 0.03928 ? t / 12.92 : Math.pow((t + 0.055) / 1.055, 2.4)), yn = (t) => 0.2126 * lo(t[0]) + 0.7152 * lo(t[1]) + 0.0722 * lo(t[2]), Xi = (t, e) => {
    const a = yn(t), o = yn(e);
    return (Math.max(a, o) + 0.05) / (Math.min(a, o) + 0.05);
  }, pr = 0.55, ya = ["hs", "xy", "rgb", "rgbw", "rgbww"], ri = (t) => {
    const e = Yt(t), a = ya.includes(e.color_mode);
    return (a && e.rgb_color ? e.rgb_color : a && e.hs_color ? Qs(...e.hs_color) : [255, 170, 0]).map((o) => Math.round(Math.max(0, Math.min(255, o))));
  }, tl = { heat: [255, 111, 34], cool: [33, 150, 243], heat_cool: [255, 193, 7], auto: [76, 175, 80], dry: [255, 152, 0], fan_only: [0, 188, 212] };
  function Or(t) {
    var o;
    const e = t.split(".")[0], a = (o = M[t]) == null ? void 0 : o.state;
    return !a || a === "unavailable" || a === "unknown" ? null : e === "light" ? a === "on" ? ri(t) : null : e === "climate" ? tl[a] || null : e === "cover" ? a !== "closed" ? [146, 107, 199] : null : e === "lock" ? a !== "locked" ? [244, 67, 54] : null : e === "media_player" ? ["playing", "paused", "on", "buffering"].includes(a) ? [3, 169, 244] : null : e === "humidifier" || e === "valve" ? ["on", "open", "opening", "closing"].includes(a) ? [33, 150, 243] : null : e === "vacuum" ? ["cleaning", "returning"].includes(a) ? [0, 150, 136] : null : e === "alarm_control_panel" ? a !== "disarmed" && a !== "triggered" ? [76, 175, 80] : null : e === "fan" ? a === "on" ? [0, 188, 212] : null : (e === "switch" || e === "input_boolean") && a === "on" ? [255, 193, 7] : null;
  }
  function hr(t, e, a = !1) {
    const [o, s, c] = t.map((I) => I / 255), d = Math.max(o, s, c), f = Math.min(o, s, c), h = d - f, y = h ? (d === o ? (s - c) / h + (s < c ? 6 : 0) : d === s ? (c - o) / h + 2 : (o - s) / h + 4) * 60 : 0, _ = (d + f) / 2, x = h ? h / (1 - Math.abs(2 * _ - 1)) : 0, C = h < 0.1 ? Math.min(x, 0.25) : 1, A = (I) => {
      const F = (L) => (L + y / 30) % 12, B = C * Math.min(I, 1 - I);
      return [0, 8, 4].map((L) => Math.round(255 * (I - B * Math.max(-1, Math.min(F(L) - 3, 9 - F(L), 1)))));
    };
    for (let I = 0.5; a ? I < 0.96 : I > 0.04; I += a ? 0.01 : -0.01) {
      const F = A(I);
      if (Xi(F, e) >= 3) return "rgb(" + F.join(",") + ")";
    }
    return a ? "#ffffff" : "#26221e";
  }
  const Nr = (t) => {
    const e = [1, 3, 5].map((a) => parseInt(t.slice(a, a + 2), 16));
    return Math.max(...e) - Math.min(...e) < 26 ? "" : ";--sum-d:" + hr(e, [58, 58, 58], !0) + ";--sum-l:" + hr(e, [230, 230, 230]);
  }, Ji = { d: ["#ffb894", "#d2b4ff", "#9dcbff"], l: ["#f0946a", "#b48ae6", "#6fa8e8"] }, el = () => [0, 1, 2].map((t) => "--g" + t + "-d:" + Ji.d[t] + ";--g" + t + "-l:" + Ji.l[t]).join(";"), al = '<svg class="tfGradDefs" aria-hidden="true" focusable="false"><defs><linearGradient id="hcClimateGrad" x1="0" y1="0" x2="0" y2="1">' + [0.15, 0.5, 0.85].map((t, e) => '<stop offset="' + t + '" style="stop-color:var(--g' + e + ')"/>').join("") + "</linearGradient></defs></svg>", Mo = (t) => {
    const e = t.map((a) => Math.round(a + (255 - a) * pr));
    return "--light-soft:rgb(" + e.join(",") + ");--light-ink:" + hr(t, e);
  }, ol = (t) => Mo(ri(t)), ur = (t) => {
    const e = Or(t);
    return e ? ' data-light style="' + Mo(e) + '"' : "";
  }, Wo = (t) => {
    const e = Hr(t);
    return e.length ? e.some((a) => a !== "onoff") : Yt(t).brightness != null;
  }, So = (t) => [Yt(t).min_color_temp_kelvin || 2e3, Yt(t).max_color_temp_kelvin || 6500], xa = (t) => new Date(t).toLocaleTimeString(void 0, { hour: "2-digit", minute: "2-digit" });
  function ni(t) {
    const e = Math.max(1, Math.round((Date.now() - t) / 1e3));
    if (e < 10) return "Just now";
    if (e < 60) return e + " seconds ago";
    const a = Math.round(e / 60);
    if (a < 60) return a + (a === 1 ? " minute ago" : " minutes ago");
    const o = Math.round(a / 60);
    if (o < 24) return o + (o === 1 ? " hour ago" : " hours ago");
    const s = Math.round(o / 24);
    return s + (s === 1 ? " day ago" : " days ago");
  }
  const ka = (t) => {
    var e;
    return Yt(t).current_position ?? (((e = M[t]) == null ? void 0 : e.state) === "closed" ? 0 : 100);
  }, Ir = (t) => {
    var e;
    return Bt("pos", t, ((e = No.get(t)) == null ? void 0 : e.pos) ?? ka(t));
  }, Fr = (t) => {
    var e;
    return Bt("tilt", t, ((e = No.get(t)) == null ? void 0 : e.tilt) ?? Yt(t).current_tilt_position);
  };
  function qe(t) {
    var d;
    const e = M[t];
    if (!e) return "Not found";
    if (e.state === "unavailable") return "Unavailable";
    const a = e.attributes, o = t.split(".")[0];
    if (o === "light") {
      if (e.state !== "on") return "Off";
      const f = a.color_temp_kelvin;
      return (Wo(t) ? so(e) + "%" : "On") + (a.color_mode === "color_temp" && f ? " · " + Number(f).toLocaleString() + "k" : ya.includes(a.color_mode) ? " · Colour" : "");
    }
    if (o === "climate") return (e.state === "off" ? "Off" : $t(a.hvac_action || e.state)) + " · " + ze(a.current_temperature) + " °C now";
    if (o === "cover") {
      const f = ka(t), h = a.current_tilt_position;
      return e.state === "opening" || e.state === "closing" ? $t(e.state) + " - " + f + "%" : (f <= 0 ? "Closed" : f >= 100 ? "Open" : "Partially open") + (h > 0 && h < 100 ? " · tilted" : "");
    }
    if (o === "humidifier") return e.state !== "on" ? "Off" : $t(a.action || "on") + " · " + a.current_humidity + "% now";
    if (o === "vacuum") return $t(e.state) + (e.state === "cleaning" && ((d = a.rooms) != null && d.length) ? " · " + a.rooms.join(", ") : "") + (a.battery_level != null ? " · " + a.battery_level + "%" : "");
    if (o === "media_player") return e.state === "playing" || e.state === "paused" ? (e.state === "paused" ? "Paused · " : "") + (a.media_title || "Playing") : $t(e.state);
    if (o === "alarm_control_panel") return ru[e.state] || $t(e.state);
    if (o === "lock" || o === "valve") return $t(e.state);
    if (o === "switch") return e.state === "on" ? "On" : "Off";
    if (o === "plant") return e.state === "ok" ? "Healthy" : $t(a.problem);
    if (o === "binary_sensor")
      return a.device_class === "battery" ? e.state === "on" ? "Low" : "Normal" : a.device_class === "problem" ? e.state === "on" ? "Problem" : "OK" : a.device_class === "moisture" ? e.state === "on" ? "Wet" : "Dry" : Ws.includes(a.device_class) ? e.state === "on" ? "Open" : "Closed" : e.state === "on" ? "Detected" : "Clear";
    if (a.rang) return "Rang at " + xa(a.rang);
    const s = i();
    if (s != null && s.formatEntityState && !bo(t))
      try {
        return s.formatEntityState(e);
      } catch {
      }
    const c = Number(e.state);
    if (e.state !== "" && Number.isFinite(c)) {
      const f = Math.abs(c) >= 100 ? 0 : Math.abs(c) >= 10 ? 1 : 2, h = a.unit_of_measurement ? a.unit_of_measurement === "%" ? "%" : " " + a.unit_of_measurement : "";
      return c.toLocaleString(void 0, { maximumFractionDigits: f }) + h + (a.plant_low ? " · Low" : a.plant_high ? " · High" : "");
    }
    return $t(e.state);
  }
  const xn = (t) => t >= 1e3 ? ze(t / 1e3, 2) + " kW" : Math.round(t).toLocaleString() + " W", ii = Object.fromEntries(_0.map((t) => [t.id, t])), Qi = {
    "mdi:lightbulb": "light",
    "mdi:lamps": "light",
    "mdi:power-plug": "plug",
    "mdi:thermostat": "thermostat",
    "mdi:home-thermometer": "thermostat",
    "mdi:thermometer": "temperature",
    "mdi:water": "humidity",
    "mdi:water-percent": "humidity",
    "mdi:fan": "fan",
    "mdi:blinds-horizontal": "blinds",
    "mdi:blinds-horizontal-closed": "blinds",
    "mdi:roller-shade": "blinds",
    "mdi:roller-shade-closed": "blinds",
    "mdi:window-shutter": "blinds",
    "mdi:curtains": "blinds",
    "mdi:curtains-closed": "blinds",
    "mdi:lock": "lock",
    "mdi:door-open": "door",
    "mdi:door": "door",
    "mdi:window-open": "window",
    "mdi:window-closed": "window",
    "mdi:motion-sensor": "motion",
    "mdi:account": "person",
    "mdi:account-multiple": "person",
    "mdi:cctv": "camera",
    "mdi:doorbell": "camera",
    "mdi:speaker": "speaker",
    "mdi:multimedia": "speaker",
    "mdi:television": "tv",
    "mdi:robot-vacuum": "vacuum",
    "mdi:lightning-bolt": "energy",
    "mdi:flash": "energy",
    "mdi:home-lightning-bolt": "energy",
    "mdi:white-balance-sunny": "sun",
    "mdi:solar-power-variant": "sun",
    "mdi:security": "alarm",
    "mdi:shield-home": "alarm",
    "mdi:home": "home"
  }, fr = (t) => {
    var o;
    const e = t.entity_id.split(".")[0], a = (o = t.attributes) == null ? void 0 : o.device_class;
    return e === "light" ? "light" : e === "switch" ? "plug" : e === "climate" ? "thermostat" : e === "fan" ? "fan" : e === "cover" ? ["door", "garage", "gate"].includes(a) ? "door" : a === "window" ? "window" : "blinds" : e === "lock" ? "lock" : e === "camera" ? "camera" : e === "media_player" ? a === "tv" ? "tv" : "speaker" : e === "vacuum" ? "vacuum" : e === "alarm_control_panel" ? "alarm" : e === "person" ? "person" : e === "sun" ? "sun" : e === "binary_sensor" ? { door: "door", garage_door: "door", opening: "door", window: "window", motion: "motion", occupancy: "motion", presence: "motion", moisture: "humidity" }[a] || null : e === "sensor" && { temperature: "temperature", humidity: "humidity", moisture: "humidity", power: "energy", energy: "energy", illuminance: "sun" }[a] || null;
  }, ts = (t, e) => {
    var a, o, s, c;
    return e ? Qi[e] || null : !t || (a = t.attributes) != null && a.icon || (c = (s = (o = i()) == null ? void 0 : o.entities) == null ? void 0 : s[t.entity_id]) != null && c.icon ? null : fr(t);
  };
  let es = 0;
  function Ga(t) {
    var a, o;
    const e = i();
    t.querySelectorAll("[data-icon-for]").forEach((s) => {
      var h;
      const c = M[s.dataset.iconFor], d = s.dataset.iconName || "", f = ts(c, d);
      if (f) {
        (s.dataset.hc !== f || !s.querySelector(":scope>svg.hcGlyph")) && (s.innerHTML = A0(ii[f], 24, "hcg" + ++es).replace("<svg ", '<svg class="hcGlyph" '), s.dataset.hc = f);
        return;
      }
      if (s.dataset.hc && (delete s.dataset.hc, s.textContent = ""), customElements.get("ha-state-icon") && c && !d) {
        let y = s.firstElementChild;
        (!y || y.localName !== "ha-state-icon") && (s.textContent = "", y = document.createElement("ha-state-icon"), s.appendChild(y)), y.hass = e, y.stateObj = c;
      } else if (customElements.get("ha-icon")) {
        let y = s.firstElementChild;
        (!y || y.localName !== "ha-icon") && (s.textContent = "", y = document.createElement("ha-icon"), s.appendChild(y)), y.icon = d || ((h = c == null ? void 0 : c.attributes) == null ? void 0 : h.icon) || "mdi:circle-medium";
      } else s.textContent || (s.textContent = (s.dataset.letter || wt(s.dataset.iconFor) || "?").trim().charAt(0).toUpperCase());
    }), (a = t.querySelectorAll) == null || a.call(t, ".tfIcon").forEach(Wr), (o = t.classList) != null && o.contains("tfIcon") && Wr(t), Je();
  }
  const qo = /* @__PURE__ */ new Map();
  function Wr(t) {
    var c, d, f;
    const e = (((c = t.closest("[data-k]")) == null ? void 0 : c.dataset.k) || "") + "|" + (t.dataset.iconFor || ((d = t.querySelector("[data-icon-for]")) == null ? void 0 : d.dataset.iconFor) || t.getAttribute("aria-label") || ""), a = getComputedStyle(t), o = { backgroundColor: a.backgroundColor, color: a.color }, s = qo.get(e);
    qo.set(e, o), !(!s || s.backgroundColor === o.backgroundColor && s.color === o.color || (f = window.matchMedia) != null && f.call(window, "(prefers-reduced-motion: reduce)").matches) && t.animate([s, o], { duration: Fe.warp.cdur, delay: Fe.warp.cdelay, easing: We[Fe.warp.ease], fill: "backwards" });
  }
  const Vo = "[data-icon-for]>:is(ha-state-icon,ha-icon,svg.hcGlyph),.tfIcon>svg", si = (t) => {
    const e = [t];
    for (; e.length; ) {
      const a = e.shift();
      if (a.localName === "svg") return a;
      a.shadowRoot && e.push(...a.shadowRoot.children), e.push(...a.children);
    }
    return null;
  };
  function li(t) {
    var A, I, F, B, L, tt, H;
    const e = t.localName === "svg" ? t : si(t), a = e ? [...e.querySelectorAll("path,rect,circle,ellipse,polygon,polyline,line")].filter(($) => !$.closest("defs,mask")) : [];
    if (!a.length) return !e;
    const o = (A = t.closest(".tfIcon")) == null ? void 0 : A.offsetWidth;
    if (o === void 0) return !0;
    if (!o) return !1;
    const s = o + "|" + a.map(($) => $.getAttribute("d") || $.localName).join("|");
    if (t.dataset.fitted === s) return !0;
    let c = 1 / 0, d = 1 / 0, f = -1 / 0, h = -1 / 0;
    for (const $ of a) {
      const ot = $.getBBox(), yt = getComputedStyle($), Lt = yt.stroke !== "none" ? (parseFloat(yt.strokeWidth) || 0) / 2 : 0;
      if (!ot.width && !ot.height) continue;
      const Wt = (L = (B = (F = (I = $.transform) == null ? void 0 : I.baseVal) == null ? void 0 : F.consolidate) == null ? void 0 : B.call(F)) == null ? void 0 : L.matrix, mt = Wt ? (() => {
        const Ct = [[ot.x, ot.y], [ot.x + ot.width, ot.y], [ot.x, ot.y + ot.height], [ot.x + ot.width, ot.y + ot.height]].map(([he, be]) => [Wt.a * he + Wt.c * be + Wt.e, Wt.b * he + Wt.d * be + Wt.f]), ae = Ct.map((he) => he[0]), re = Ct.map((he) => he[1]);
        return { x: Math.min(...ae), y: Math.min(...re), width: Math.max(...ae) - Math.min(...ae), height: Math.max(...re) - Math.min(...re) };
      })() : ot;
      c = Math.min(c, mt.x - Lt), d = Math.min(d, mt.y - Lt), f = Math.max(f, mt.x + mt.width + Lt), h = Math.max(h, mt.y + mt.height + Lt);
    }
    if (!(f > c)) return !1;
    const y = (H = (tt = e.viewBox) == null ? void 0 : tt.baseVal) != null && H.width ? e.viewBox.baseVal : { x: 0, y: 0, width: 24, height: 24 }, _ = o > 40 ? o * (26 / 40) : o - 14, x = _ * y.width / Math.max(f - c, h - d), C = x / y.width;
    return t.localName === "svg" ? (t.style.width = x + "px", t.style.height = x + "px") : t.style.setProperty("--mdc-icon-size", x + "px"), e.style.translate = ((y.x + y.width / 2 - (c + f) / 2) * C).toFixed(2) + "px " + ((y.y + y.height / 2 - (d + h) / 2) * C).toFixed(2) + "px", t.dataset.fitted = s, !0;
  }
  let kn = 0;
  function as(t = 0) {
    clearTimeout(kn), [...r.querySelectorAll(Vo)].filter((a) => !li(a)).length && t < 5 && (kn = setTimeout(() => as(t + 1), 300));
  }
  function Je() {
    clearTimeout(kn), kn = setTimeout(() => as(), 60);
  }
  const qr = (t) => {
    var e, a, o;
    return t.startsWith("light.") && M[t] && !Yt(t).icon && !((o = (a = (e = i()) == null ? void 0 : e.entities) == null ? void 0 : a[t]) != null && o.icon) ? "mdi:lightbulb" : "";
  }, ke = (t, e, a) => (e = e || qr(t), ' data-icon-for="' + W(t) + '"' + (e ? ' data-icon-name="' + W(e) + '"' : "") + (a ? ' data-letter="' + W(a) + '"' : "")), $a = (t) => t.endsWith("_solar_power") ? "mdi:solar-power-variant" : Yt(t).rang ? "mdi:doorbell" : "", Rt = (t, e, a, o) => W([t, e, a, o ? JSON.stringify(o) : ""].join("|")), Vr = (t) => W(JSON.stringify(t));
  function Mn(t) {
    const e = W(wt(t) + ", " + qe(t));
    return '<div class="activityRow tap" role="button" tabindex="0" data-more="' + W(t) + '" aria-label="' + e + '. More info"><div class="tfIcon" aria-hidden="true"' + ke(t, $a(t)) + '></div><div><div class="activityRowName">' + W(wt(t)) + '</div><div class="activityRowMeta">' + W(qe(t)) + "</div></div></div>";
  }
  const jr = (t, e, a) => '<div class="activityRow" aria-label="' + W(t + ", " + e) + '"><div class="tfIcon" aria-hidden="true"' + ke("", a, t) + '></div><div><div class="activityRowName">' + W(t) + '</div><div class="activityRowMeta">' + W(e) + "</div></div></div>";
  function mr(t, e, a, o, s = "", c = null, d = "") {
    return '<section class="card tfCard' + (d ? " " + d : "") + '" data-tf data-k="' + W(t) + '" style="order:' + e + '" aria-label="' + W(a) + '"><div class="activityHeader">' + (c ? '<button class="activityTitle tfTitleBtn" type="button" data-more="' + W(c) + '" aria-label="' + W(a + (M[c] ? ", " + qe(c) : "") + ". More info") + '">' + W(a) + "</button>" : '<div class="activityTitle">' + W(a) + "</div>") + '</div><div class="activityRows">' + o.join("") + "</div>" + s + "</section>";
  }
  function ci(t, e) {
    const a = "readings:" + t.id, o = t.readings.map((s) => Mn(s));
    return t.power != null && o.push(jr("Power now", xn(t.power), "mdi:flash")), mr(a, e, "Readings", o);
  }
  function Sn(t, e) {
    var f;
    const a = "energy:" + t.id, [o, s] = [t.solar.find((h) => h.endsWith("_power")), t.solar.find((h) => h.endsWith("_today"))], c = [o, s].filter(Boolean).map((h) => Mn(h)), d = Number(((f = M[o]) == null ? void 0 : f.state) || 0) * 1e3;
    return Ut.grid && (c.push(Mn(Ut.grid)), c.push(jr("House use", xn(d + Number(M[Ut.grid].state)), "mdi:home-lightning-bolt"))), mr(a, e, "Energy", c, '<div class="tfCardGraph"><svg class="tfGraph" data-solar role="img" aria-label="Solar, last 24 hours"></svg></div>');
  }
  const _n = (t, e) => mr("plant:" + t.id, e, wt(t.id), t.readings.map((a) => Mn(a)), "", t.id);
  function Ua(t, e, a, o, s, c, d = null) {
    const f = a == null ? null : Math.max(0, Math.min(1, a)), h = f == null ? 0 : Math.round(f * 100);
    return '<div class="tfBar ' + t + '" role="slider" tabindex="0" aria-label="' + W(o) + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + h + '"' + (s ? ' aria-valuetext="' + W(s) + '"' : "") + ' data-drag="' + W(t + "|" + e) + '">' + (d != null ? '<span class="was" aria-hidden="true" style="left:' + d + '%"></span>' : "") + (c ? f == null ? "" : '<b style="left:' + h + '%"></b>' : '<i style="width:' + h + '%"></i>') + "</div>";
  }
  const di = "homecore-house-last-bright", Ya = (() => {
    try {
      return JSON.parse(je.get(di)) || {};
    } catch {
      return {};
    }
  })();
  let pi = 0;
  const zr = (t, e) => {
    !e || Ya[t] === e || (Ya[t] = e, clearTimeout(pi), pi = setTimeout(() => je.set(di, JSON.stringify(Ya)), 500));
  }, hi = "homecore-house-last-look", Gr = (() => {
    try {
      return JSON.parse(je.get(hi)) || {};
    } catch {
      return {};
    }
  })();
  let co = 0;
  const Ra = (t, e, a) => {
    const o = Gr[t] || {}, s = { k: e ?? o.k, h: a ?? o.h };
    s.k === o.k && s.h === o.h || (Gr[t] = s, clearTimeout(co), co = setTimeout(() => je.set(hi, JSON.stringify(Gr)), 500));
  }, _o = [[0, [255, 196, 114]], [0.2, [255, 210, 150]], [0.38, [255, 230, 196]], [0.53, [255, 246, 236]], [0.68, [238, 243, 255]], [0.83, [219, 231, 255]], [1, [201, 220, 255]]], Cn = [[78, 76], [85, 74], [80, 72], [60, 72], [50, 72], [50, 72], [55, 72], [65, 76], [70, 79], [60, 80], [58, 79], [70, 78], [78, 76]], $r = (t) => {
    const e = (t % 2 + 2) % 2;
    return e <= 1 ? e : 2 - e;
  }, jo = (t, e) => {
    if (t === "huev") {
      const y = (e % 1 + 1) % 1 * 12, _ = Math.min(11, Math.floor(y)), x = y - _, [C, A] = Cn[_], [I, F] = Cn[_ + 1];
      return "hsl(" + Math.round(y * 30) + " " + Math.round(C + (I - C) * x) + "% " + Math.round(A + (F - A) * x) + "%)";
    }
    const a = $r(e), o = Math.max(1, _o.findIndex(([y]) => y >= a)), [s, c] = _o[o], [d, f] = _o[o - 1], h = (a - d) / (s - d || 1);
    return "rgb(" + f.map((y, _) => Math.round(y + (c[_] - y) * h)).join(" ") + ")";
  }, gr = (t) => t === "huev" ? "linear-gradient(180deg," + Cn.map(([e, a], o) => "hsl(" + o * 30 + " " + e + "% " + a + "%) " + Math.round(o / 12 * 1e4) / 100 + "%").join(",") + ")" : "linear-gradient(180deg," + [..._o.map(([e, a]) => [e / 2, a]), ..._o.slice(0, -1).reverse().map(([e, a]) => [1 - e / 2, a])].map(([e, a]) => "rgb(" + a.join(" ") + ") " + Math.round(e * 1e4) / 100 + "%").join(",") + ")", Ma = (t, e, a, o) => '<div class="tfStep" role="group" aria-label="' + W(t) + '"><button type="button" data-act="' + a + '" aria-label="Lower ' + W(t.toLowerCase()) + '">' + Vh.down + "</button><output>" + W(e) + '</output><button type="button" data-act="' + o + '" aria-label="Raise ' + W(t.toLowerCase()) + '">' + Vh.up + "</button></div>", Ha = (t, e, a) => '<div class="' + t + '" role="group" aria-label="' + W(e) + '">' + a.filter(Boolean).map((o) => '<button type="button" data-act="' + o.act + '"' + (o.pressed != null ? ' aria-pressed="' + o.pressed + '"' : "") + (o.disabled ? " disabled" : "") + (o.aria ? ' aria-label="' + W(o.aria) + '"' : "") + ">" + (o.html || W(o.label)) + "</button>").join("") + "</div>", os = (t, e) => "width:" + Math.round(Math.max(0, Math.min(1, (t - e * 25) / 25)) * 1e3) / 10 + "%;opacity:" + (0.6 + 0.4 * e / 3).toFixed(2), rs = (t) => "left:calc(4px + " + t / 100 + " * (100% - 8px))", zo = (t, e) => '<div class="tfBlocks" role="slider" tabindex="0" aria-label="' + W(wt(t)) + ' position" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + Math.round(e) + '" aria-valuetext="' + Math.round(e) + '% open" data-blocks="' + W(t) + '">' + [0, 1, 2, 3].map((a) => '<span><i style="' + os(e, a) + '"></i><b' + (e >= (a + 1) * 25 - 12 ? ' class="lit"' : "") + ">" + (a + 1) * 25 + "<small>%</small></b></span>").join("") + '<output class="tfTip" aria-hidden="true" style="' + rs(e) + '">' + Math.round(e) + "%</output></div>";
  function ns(t, e) {
    t.querySelectorAll(":scope>span").forEach((o, s) => {
      o.firstElementChild.setAttribute("style", os(e, s)), o.lastElementChild.classList.toggle("lit", e >= (s + 1) * 25 - 12);
    });
    const a = t.querySelector(".tfTip");
    a.setAttribute("style", rs(e)), a.textContent = Math.round(e) + "%", t.setAttribute("aria-valuenow", String(Math.round(e))), t.setAttribute("aria-valuetext", Math.round(e) + "% open");
  }
  const Qe = (t, e) => '<div class="tfTilt" role="slider" tabindex="0" aria-label="' + W(wt(t)) + ' tilt" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + Math.round(e) + '" aria-valuetext="' + Math.round(e) + '% open" data-drag="tilt|' + W(t) + '"><i style="width:calc((100% - 8px) * ' + e / 100 + ')"></i><span' + (e > 8 ? ' class="lit"' : "") + ">Shut</span><span" + (e > 92 ? ' class="lit"' : "") + ">Open</span></div>", is = (t, e, a) => '<div class="tfSeg tfCoverBtns" role="group" aria-label="' + W(wt(t)) + '">' + [
    xe(t, Uh) && ["open", "Open", "open_cover", e >= 100 && !a],
    xe(t, Zh) && ["stop", "Stop", "stop_cover", !1],
    xe(t, Yh) && ["close", "Close", "close_cover", e <= 0 && !a]
  ].filter(Boolean).map(([o, s, c, d]) => '<button type="button" data-act="' + Rt("cover", c, t) + '" aria-label="' + s + '"' + (d ? " disabled" : "") + ">" + ob[o] + "</button>").join("") + "</div>", An = (t, e) => '<button class="tfIcon' + (e.art ? " art" : "") + '" type="button" data-act="' + e.button.act + '" aria-label="' + W(e.button.label) + '"' + (e.art ? ' style="background-image:url(&quot;' + W(e.art) + '&quot;)"' : ke(t, e.icon)) + "></button>", ss = (t) => '<button class="tfName" type="button" data-more="' + W(t) + '" aria-label="' + W(wt(t) + ", " + qe(t) + ". More info") + '"><span class="activityRowName">' + W(wt(t)) + '</span><span class="activityRowMeta">' + W(qe(t)) + "</span></button>";
  function Ln(t, e = !1, a = null) {
    const o = ft(t), s = t.startsWith("light.") && J(t) && !(a && Ur(t) < 3), c = a || (e && t.startsWith("light.") ? ["bright"] : null), d = s ? ['<div class="tfDacPad" data-dac="' + (e ? "more:" : a ? "dash:" : "tile:") + W(t) + '"></div>'] : o.sections.map((f, h) => f && (!c || c.includes((o.parts || [])[h])) ? f : "").filter(Boolean);
    return '<div class="tfAction' + (s ? " tfDac" : "") + (o.on ? " on" : "") + (!s && !d.length ? " tfHeadOnly" : "") + '" data-k="' + W(t) + '"' + (o.tone ? ' data-tone="' + o.tone + '"' : "") + ur(t) + '><div class="tfActionHead">' + An(t, o) + ss(t) + "</div>" + d.join("") + "</div>";
  }
  const p = "dual-controller-v3", g = "https://cdn.jsdelivr.net/gh/mbb365/Dual-Axis-Controller-v4@v9.0.5/dist/dual-axis-controller-v4.js";
  let v = null;
  async function k() {
    if (v || customElements.get(p)) return;
    v = "loading";
    const t = await Promise.resolve().then(() => Y({ type: "lovelace/resources" })).catch(() => null), e = Array.isArray(t) && t.some((o) => /dual-axis-controller/i.test(o.url || ""));
    if (await Promise.race([customElements.whenDefined(p), new Promise((o) => setTimeout(o, e ? 8e3 : 0))]), customElements.get(p)) return;
    const a = Object.assign(document.createElement("script"), { src: g });
    a.onerror = () => {
      v = "failed", dt();
    }, document.head.appendChild(a);
  }
  const P = /* @__PURE__ */ new Map(), V = (t) => (oe.lightStyles[t] || oe.lights) === "dac", Z = () => oe.lights === "dac" || Object.values(oe.lightStyles).includes("dac");
  function J(t) {
    return V(t) && !!customElements.get(p);
  }
  const G = (t) => oe.lightPads[t] || oe.dacPad, at = () => {
    const t = i();
    return t && {
      ...t,
      themes: { ...t.themes || {}, darkMode: !u.classList.contains("light") },
      callService: (e, a, o, ...s) => t.callService(e, ...Bp(e, a, o), ...s)
    };
  }, lt = "ha-card,.hc.hcTile{padding:0!important;border:0!important;border-radius:0!important;background:none!important;box-shadow:none!important}.hcTileHead{display:none!important}.hc--dark{--hc-text:var(--color-text-primary,#f1f1f1)}.halo.is-size-tile .halo__pad-shell{height:var(--tf-dac-pad,198px)!important;transition:height .25s cubic-bezier(.2,.7,.3,1)}.hc.hcTile{max-width:var(--tf-dac-max,280px)!important}", kt = (t) => {
    !t.shadowRoot || t.shadowRoot.querySelector("style[data-tf]") || (t.shadowRoot.appendChild(Object.assign(document.createElement("style"), { textContent: lt })).dataset.tf = "");
  }, Ot = /* @__PURE__ */ new Map(), Ht = new ResizeObserver((t) => t.forEach(({ target: e }) => {
    const a = e.parentElement;
    !a || !e.offsetHeight || (a.style.removeProperty("min-height"), Ot.set(a.dataset.dac, a.offsetHeight));
  }));
  function Et(t) {
    t.querySelectorAll("[data-dac]").forEach((e) => {
      const a = e.dataset.dac;
      let o = P.get(a);
      if (!o) {
        const s = a.slice(a.indexOf(":") + 1);
        o = document.createElement(p), o.setConfig({ type: "custom:" + p, entity: s, pad: G(s), tap_action: { action: "none" } }), P.set(a, o);
      }
      o.hass = at(), o.parentNode !== e && e.replaceChildren(o), !o.offsetHeight && Ot.has(a) && (e.style.minHeight = Ot.get(a) + "px"), Ht.observe(o), kt(o);
    });
  }
  function Zt() {
    const t = at();
    P.forEach((e, a) => {
      e.isConnected ? e.hass = t : P.delete(a);
    });
  }
  customElements.whenDefined(p).then(() => {
    m && (O != null && O.querySelector("[data-tf]")) && lp(Ja);
  });
  const Bt = (t, e, a) => qa.has(t + "|" + e) ? qa.get(t + "|" + e) : a;
  function ft(t) {
    var c, d;
    const e = M[t], a = e.attributes, o = t.split(".")[0], s = (f, h) => ({ act: Rt(f, "toggle", t), label: h });
    if (o === "light") {
      const f = e.state === "on", h = Hr(t), [y, _] = So(t), x = Bt("bright", t, so(e));
      f && (zr(t, so(e)), Ra(t, a.color_mode === "color_temp" ? a.color_temp_kelvin : null, ya.includes(a.color_mode) && a.hs_color ? a.hs_color[0] : null));
      const C = Bt("ct", t, f && a.color_mode === "color_temp" ? a.color_temp_kelvin : null), A = Bt("hue", t, f && ya.includes(a.color_mode) && a.hs_color ? a.hs_color[0] : null), I = f ? {} : Gr[t] || {}, F = (tt) => Math.round(Math.max(0, Math.min(1, tt)) * 100), B = I.k != null ? F((I.k - y) / Math.max(1, _ - y)) : null, L = I.h != null ? F(I.h / 360) : null;
      return { on: f, button: s("light", "Turn " + wt(t) + (f ? " off" : " on")), parts: ["bright", "ct", "hue"], sections: [
        Wo(t) && Ua("bright", t, x / 100, wt(t) + " brightness", x + "%", !1, f ? null : Ya[t] ?? null),
        h.includes("color_temp") && Ua("ct", t, C == null ? null : (C - y) / (_ - y), wt(t) + " warm to cool", C == null ? "" : Math.round(C) + " kelvin", !0, C == null ? B : null),
        h.some((tt) => ya.includes(tt)) && Ua("hue", t, A == null ? null : A / 360, wt(t) + " colour", "", !0, A == null ? L : null)
      ] };
    }
    if (o === "climate") {
      const f = a.target_temp_step || 0.5, h = Number(a.temperature);
      return { on: e.state !== "off", tone: e.state === "cool" || a.hvac_action === "cooling" ? "cool" : "heat", button: s("climate", "Turn " + wt(t) + (e.state === "off" ? " on" : " off")), parts: ["step", "modes"], sections: [
        Number.isFinite(h) && Ma("Target temperature", ze(h) + " °C", Rt("climate", "set_temperature", t, { temperature: h - f }), Rt("climate", "set_temperature", t, { temperature: h + f })),
        Ha("tfSeg", "Mode", (a.hvac_modes || []).map((y) => ({ label: $t(y), act: Rt("climate", "set_hvac_mode", t, { hvac_mode: y }), pressed: e.state === y })))
      ] };
    }
    if (o === "cover") {
      const f = e.state === "opening" || e.state === "closing", h = e.state === "closed", y = Ir(t), _ = Fr(t);
      return { on: !h, tone: "blue", icon: Kh[Rc(e)][h ? 1 : 0], button: s("cover", (h ? "Open " : "Close ") + wt(t)), parts: ["blocks", "tilt", "buttons"], sections: [
        xe(t, Fc) && zo(t, y),
        _ != null && Qe(t, _),
        is(t, y, f)
      ] };
    }
    if (o === "humidifier") {
      const f = Number(a.humidity);
      return { on: e.state === "on", tone: "blue", icon: "mdi:air-humidifier", button: s("humidifier", "Turn " + wt(t) + (e.state === "on" ? " off" : " on")), parts: ["step", "modes"], sections: [
        Number.isFinite(f) && Ma("Target humidity", f + "%", Rt("humidifier", "set_humidity", t, { humidity: f - 1 }), Rt("humidifier", "set_humidity", t, { humidity: f + 1 })),
        ((c = a.available_modes) == null ? void 0 : c.length) && Ha("tfSeg", "Mode", a.available_modes.map((h) => ({ label: $t(h), act: Rt("humidifier", "set_mode", t, { mode: h }), pressed: a.mode === h })))
      ] };
    }
    if (o === "media_player") {
      const f = e.state === "playing", h = e.state === "off" || e.state === "standby", y = Bt("vol", t, a.volume_level), _ = h ? { act: Rt("media_player", xe(t, eb) ? "turn_on" : "toggle", t), label: "Turn " + wt(t) + " on" } : e.state === "playing" || e.state === "paused" ? { act: Rt("media_player", "media_play_pause", t), label: (f ? "Pause " : "Play ") + wt(t) } : { act: Rt("media_player", xe(t, ab) ? "turn_off" : "toggle", t), label: "Turn " + wt(t) + " off" };
      return { on: !h, tone: "blue", art: !h && a.entity_picture ? a.entity_picture : null, button: _, parts: ["playback", "volume"], sections: h ? [] : [
        (xe(t, zh) || xe(t, Gh) || xe(t, jh) || xe(t, $h)) && Ha("tfSeg", "Playback", [
          { html: Ns.prev, aria: "Previous", act: Rt("media_player", "media_previous_track", t), disabled: !xe(t, zh) },
          { html: f ? Ns.pause : Ns.play, aria: f ? "Pause" : "Play", act: Rt("media_player", "media_play_pause", t), disabled: !(xe(t, jh) || xe(t, $h)) },
          { html: Ns.next, aria: "Next", act: Rt("media_player", "media_next_track", t), disabled: !xe(t, Gh) }
        ]),
        xe(t, tb) && y != null && Ua("vol", t, y, wt(t) + " volume", Math.round(y * 100) + "%")
      ] };
    }
    if (o === "vacuum") {
      const f = e.state === "cleaning", h = a.rooms || [], y = (x) => h.includes(x) ? h.filter((C) => C !== x) : h.concat(x), _ = Rt("vacuum", f ? "pause" : "start", t, bo(t) ? { rooms: h } : null);
      return { on: f || e.state === "returning", tone: "blue", button: { act: _, label: (f ? "Pause " : "Start ") + wt(t) }, parts: ["controls", "rooms"], sections: [
        Ha("tfSeg", wt(t), [
          { label: f ? "Pause" : "Start", act: _ },
          { label: "Dock", act: Rt("vacuum", "return_to_base", t), disabled: e.state === "docked" },
          { label: "Locate", act: Rt("vacuum", "locate", t) }
        ]),
        bo(t) && Ha("tfChips", "Rooms to clean", Ut.rooms.filter((x) => x.id !== "balcony").map((x) => ({ label: x.name, act: Rt("vacuum", "set_rooms", t, { rooms: y(x.name) }), pressed: h.includes(x.name) })))
      ] };
    }
    if (o === "lock") {
      const f = e.state === "locked";
      return { on: !f, tone: "heat", button: { act: Rt("lock", f ? "unlock" : "lock", t), label: (f ? "Unlock " : "Lock ") + wt(t) }, parts: ["controls"], sections: [
        Ha("tfSeg", wt(t), [
          { label: "Lock", act: Rt("lock", "lock", t), pressed: f },
          { label: "Unlock", act: Rt("lock", "unlock", t), pressed: e.state === "unlocked" },
          xe(t, au) && { label: "Open", act: Rt("lock", "open", t), pressed: e.state === "open" }
        ])
      ] };
    }
    if (o === "alarm_control_panel") {
      const f = e.state === "disarmed";
      return { on: !f, tone: e.state === "triggered" ? "alarm" : "blue", button: { act: Rt("alarm_control_panel", f ? "alarm_arm_away" : "alarm_disarm", t), label: f ? "Arm " + wt(t) + ", away" : "Disarm " + wt(t) }, parts: ["controls"], sections: [
        Ha("tfSeg", wt(t), ou.filter(([, , , h]) => !h || xe(t, h)).map(([h, y, _]) => ({ label: y, act: Rt("alarm_control_panel", _, t), pressed: e.state === h })))
      ] };
    }
    if (o === "valve") {
      const f = e.state === "open";
      return { on: f, tone: "blue", icon: "mdi:sprinkler-variant", button: s("valve", (f ? "Close " : "Open ") + wt(t)), parts: ["controls"], sections: [
        Ha("tfSeg", wt(t), [
          { label: "Open", act: Rt("valve", "open_valve", t), pressed: f },
          { label: "Close", act: Rt("valve", "close_valve", t), pressed: !f }
        ])
      ] };
    }
    if (o === "water_heater") {
      const f = Number(a.temperature), h = a.target_temp_step || 1, y = e.state !== "off";
      return { on: y, tone: "heat", icon: "mdi:water-boiler", button: { act: Rt("water_heater", y ? "turn_off" : "turn_on", t), label: "Turn " + wt(t) + (y ? " off" : " on") }, parts: ["step", "modes"], sections: [
        Number.isFinite(f) && Ma("Target temperature", f + " °C", Rt("water_heater", "set_temperature", t, { temperature: f - h }), Rt("water_heater", "set_temperature", t, { temperature: f + h })),
        ((d = a.operation_list) == null ? void 0 : d.length) && Ha("tfSeg", "Mode", a.operation_list.map((_) => ({ label: $t(_), act: Rt("water_heater", "set_operation_mode", t, { operation_mode: _ }), pressed: (a.operation_mode || e.state) === _ })))
      ] };
    }
    if (Oi.includes(o)) {
      const f = e.state === "on";
      return { on: f, button: s(o, "Turn " + wt(t) + (f ? " off" : " on")), parts: [], sections: [] };
    }
    return { on: !1, button: { act: "", label: wt(t) }, sections: [] };
  }
  const Nt = (t) => (Number.isInteger(Number(t)) ? String(Number(t)) : ze(t)) + "°";
  function Vt(t) {
    var B;
    const e = (L) => t.readings.find((tt) => Yt(tt).device_class === L), a = e("temperature"), o = e("humidity"), s = (L) => {
      var tt;
      return Number((tt = M[L]) == null ? void 0 : tt.state);
    }, c = (L) => t.actions.filter((tt) => L.test(tt)), d = t.lights.filter((L) => {
      var tt;
      return ((tt = M[L]) == null ? void 0 : tt.state) === "on";
    }), f = c(/^cover\./), h = f.filter((L) => {
      var tt;
      return ((tt = M[L]) == null ? void 0 : tt.state) !== "closed";
    }), y = [...new Set(f.map((L) => Rc(M[L])))], _ = c(/^climate\./)[0], x = c(/^humidifier\./)[0], C = c(/^media_player\./), A = C.find((L) => {
      var tt;
      return ((tt = M[L]) == null ? void 0 : tt.state) === "playing";
    }) || C.find((L) => {
      var tt;
      return ((tt = M[L]) == null ? void 0 : tt.state) === "paused";
    }), I = t.plugs.filter((L) => {
      var tt;
      return ((tt = M[L]) == null ? void 0 : tt.state) === "on";
    }), F = [];
    if (a && Number.isFinite(s(a)) && F.push({ key: "temp", id: a, kind: "reading", icon: Po(a), label: "Temperature", value: ze(s(a)) + "°" }), o && Number.isFinite(s(o)) && F.push({ key: "hum", id: o, kind: "reading", icon: Po(o), label: "Humidity", value: Math.round(s(o)) + "%" }), t.lights.length && F.push({
      key: "lights",
      kind: "control",
      tone: "light",
      icon: Po("", "mdi:lightbulb"),
      label: "Lights",
      value: d.length ? d.length + " of " + t.lights.length + " on" : "All off",
      short: d.length ? d.length + " on" : "Off",
      on: d.length > 0,
      light: d.length ? ol(d[0]) : "",
      acts: t.lights.map((L) => ["light", d.length ? "turn_off" : "turn_on", L]),
      aria: (d.length ? "Turn off" : "Turn on") + " the lights in " + t.name
    }), f.length) {
      const L = y.length === 1 ? rb[y[0]] : "covers", tt = Math.round(f.reduce((H, $) => H + ka($), 0) / f.length);
      F.push({
        key: "covers",
        kind: "control",
        tone: "blue",
        light: h.length ? Mo([146, 107, 199]) : "",
        icon: Po("", ((B = Kh[y[0]]) == null ? void 0 : B[h.length ? 0 : 1]) || "mdi:window-shutter"),
        label: $t(L),
        value: tt <= 0 ? "Closed" : tt >= 100 ? "Open" : tt + "% open",
        short: tt <= 0 ? "Closed" : tt + "%",
        on: h.length > 0,
        acts: f.map((H) => ["cover", h.length ? "close_cover" : "open_cover", H]),
        aria: (h.length ? "Close the " : "Open the ") + L + " in " + t.name
      });
    }
    if (_) {
      const L = Yt(_), tt = M[_].state === "off";
      F.push({
        key: "climate",
        kind: "control",
        tone: L.hvac_action === "cooling" ? "cool" : "heat",
        light: Or(_) ? Mo(Or(_)) : "",
        icon: Po(_),
        label: wt(_),
        value: tt ? "Off" : $t(L.hvac_action || M[_].state) + " · " + Nt(L.temperature),
        short: tt ? "Off" : Nt(L.temperature),
        on: !tt,
        acts: [["climate", "toggle", _]],
        aria: "Turn " + wt(_) + (tt ? " on" : " off")
      });
    }
    if (x) {
      const L = M[x].state === "on";
      F.push({
        key: "humidifier",
        kind: "control",
        tone: "blue",
        light: L ? Mo([33, 150, 243]) : "",
        icon: Po("", "mdi:air-humidifier"),
        label: wt(x),
        value: L ? "On · " + Yt(x).humidity + "%" : "Off",
        short: L ? Yt(x).humidity + "%" : "Off",
        on: L,
        acts: [["humidifier", "toggle", x]],
        aria: "Turn " + wt(x) + (L ? " off" : " on")
      });
    }
    if (C.length) {
      const L = A || C[0], tt = M[L], H = tt.state === "playing";
      F.push({
        key: "media",
        kind: "control",
        tone: "blue",
        light: Or(L) ? Mo(Or(L)) : "",
        icon: Po(L),
        label: wt(L),
        value: qe(L),
        short: H ? "Playing" : tt.state === "paused" ? "Paused" : $t(tt.state),
        on: H,
        acts: [["media_player", tt.state === "playing" || tt.state === "paused" ? "media_play_pause" : "toggle", L]],
        aria: (H ? "Pause " : "Play ") + wt(L)
      });
    }
    return t.plugs.length && F.push({
      key: "plugs",
      kind: "control",
      tone: "blue",
      light: I.length ? Mo([255, 193, 7]) : "",
      icon: Po("", "mdi:power-plug"),
      label: "Plugs",
      value: I.length ? I.length + " of " + t.plugs.length + " on" : "All off",
      short: I.length ? I.length + " on" : "Off",
      on: I.length > 0,
      acts: t.plugs.map((L) => ["switch", I.length ? "turn_off" : "turn_on", L]),
      aria: (I.length ? "Turn off" : "Turn on") + " the plugs in " + t.name
    }), t.alerts.forEach((L) => F.push(Yt(L).device_class === "moisture" ? { key: "alert:" + L, kind: "alert", icon: Po(L), label: "Water leak" } : { key: "note:" + L, kind: "note", icon: Po(L), label: wt(L) + " " + qe(L).toLowerCase() })), F;
  }
  const Le = (t, e) => {
    const a = (o) => t.actions.filter((s) => o.test(s));
    return {
      lights: t.lights,
      covers: a(/^cover\./),
      climate: a(/^climate\./).slice(0, 1),
      humidifier: a(/^humidifier\./).slice(0, 1),
      plugs: t.plugs,
      media: (() => {
        const o = a(/^media_player\./);
        return [o.find((s) => {
          var c;
          return ((c = M[s]) == null ? void 0 : c.state) === "playing";
        }) || o.find((s) => {
          var c;
          return ((c = M[s]) == null ? void 0 : c.state) === "paused";
        }) || o[0]].filter(Boolean);
      })()
    }[e] || [];
  };
  function Pt(t, e, a = !1) {
    const o = e.find((f) => f.key === "lights"), s = !!(o != null && o.on), c = "", d = '<span class="tfAreaGlyph"' + ke("area:" + t.id, t.icon || "mdi:texture-box", t.name) + "></span>";
    return a || !o ? '<span class="tfIcon tfAreaIcon' + (s ? " on" : "") + '"' + c + ' aria-hidden="true">' + d + "</span>" : '<button class="tfIcon tfAreaIcon' + (s ? " on" : "") + '" type="button"' + c + ' data-acts="' + Vr(o.acts) + '" aria-label="' + W(o.aria) + '" aria-pressed="' + s + '">' + d + "</button>";
  }
  const me = (t) => {
    var a, o, s;
    const e = (s = (o = (a = i()) == null ? void 0 : a.entities) == null ? void 0 : o[t]) == null ? void 0 : s.device_id;
    return e ? "/config/devices/device/" + e : null;
  }, ve = (t, e) => {
    const a = me(t), o = wt(t);
    return '<button class="tfRoomReading hcDown" type="button" ' + (a ? 'data-path="' + W(a) + '"' : 'data-more="' + W(t) + '"') + ' title="' + W(o) + ' is unavailable" aria-label="' + W(o + " is unavailable. " + (a ? "Open its device page" : "More info")) + '"><span class="tfRoomBig">' + qc + "</span>" + (e ? '<span class="tfRoomSub">' + W(e) + "</span>" : "") + "</button>";
  }, Sa = (t) => t.readings.find((e) => Yt(e).device_class === "temperature") || [...t.readings, ...t.solar, ...t.openings, ...t.actions, ...t.plugs].find((e) => M[e]) || null, Co = (t, e) => {
    const a = wt(e);
    return a.toLowerCase().startsWith(t.name.toLowerCase() + " ") ? $t(a.slice(t.name.length + 1)) : a;
  };
  function ui(t) {
    const e = M[t], a = Yt(t), o = t.split(".")[0], s = Number(e.state);
    if (e.state === "unavailable") return { text: "", down: !0 };
    if (o === "sensor" && Number.isFinite(s)) {
      if (a.device_class === "temperature") return { text: Nt(s) };
      const c = a.unit_of_measurement || "";
      return c === "%" ? { text: Math.round(s) + "%" } : { text: ze(s, Number.isInteger(s) ? 0 : 1), unit: c };
    }
    if (o === "climate" && (a.current_temperature ?? a.temperature) != null) return { text: Nt(a.current_temperature ?? a.temperature) };
    if (o === "light") return { text: e.state !== "on" ? "Off" : Wo(t) ? so(e) + "%" : "On" };
    if (o === "cover") {
      const c = ka(t);
      return { text: c <= 0 ? "Closed" : c >= 100 ? "Open" : c + "%" };
    }
    return o === "humidifier" ? { text: e.state === "on" ? a.humidity + "%" : "Off" } : o === "media_player" ? { text: e.state === "playing" ? "Playing" : e.state === "paused" ? "Paused" : $t(e.state) } : { text: qe(t) };
  }
  const fi = (t, e, a) => {
    const o = a.find((f) => f.key === "temp"), s = a.find((f) => f.key === "hum"), c = Yt(e), d = M[e].state === "off";
    return e.startsWith("climate.") ? [Co(t, e), d ? "Off" : $t(c.hvac_action || M[e].state) + (c.temperature != null ? " · " + Nt(c.temperature) : ""), s && s.value].filter(Boolean).join(" · ") : [!(o && o.id === e) && Co(t, e), o && o.id !== e && o.value, s && s.id !== e && s.value + (o ? "" : " humidity")].filter(Boolean).join(" · ");
  };
  function ls(t) {
    const e = t.id === ee, a = Vt(t), o = Sa(t), s = o && ui(o), c = [...a.filter((d) => d.kind === "control"), ...a.filter((d) => d.kind !== "control" && d.kind !== "reading")].slice(0, 4);
    return '<article class="hcAreaPanel tfAreaPanel' + (e ? " active" : "") + '" data-area="' + W(t.id) + '" tabindex="0" aria-expanded="' + e + '" aria-label="' + W(t.name) + '"><div class="panelExpanded"' + (e ? "" : " inert") + ">" + cs(t, null, ' data-cols="2" data-rows="' + Ur("areas") + '"') + '</div><div class="panelCollapsed tfACollapsed"><div class="tfACTop">' + Pt(t, a, !0) + '<span class="tfACName">' + W(t.name) + '</span></div><span class="tfACMain">' + (s ? s.down ? qc : W(s.text + (s.unit ? " " + s.unit : "")) : "") + '</span><span class="tfACTiles" aria-hidden="true">' + c.map((d) => '<span class="tfACTile"><span class="tfIcon' + (d.kind === "alert" ? " alert" : "") + '"' + (d.on && d.light ? ' data-light style="' + d.light + '"' : "") + ">" + d.icon + "</span></span>").join("") + "</span></div></article>";
  }
  let Gt = [];
  const Oa = (t) => {
    const e = _t.areaOrder || [], a = (o) => {
      const s = e.indexOf(o.id);
      return s < 0 ? e.length + t.indexOf(o) : s;
    };
    return [...t].sort((o, s) => a(o) - a(s));
  }, Na = () => {
    var e;
    const t = new Set(((e = _t.dash) == null ? void 0 : e.areasOff) || []);
    return Oa(Gt).filter((a) => !t.has(a.id));
  }, Tn = Mo([255, 162, 75]), mi = (t) => {
    const e = t.id === ee;
    return '<button class="tfIcon tfAreaPick' + (e ? " on" : "") + '" type="button" data-area-pick="' + W(t.id) + '"' + (e ? ' data-light style="' + Tn + '"' : "") + ' aria-label="' + W(t.name) + '" aria-pressed="' + e + '"><span class="tfAreaGlyph"' + ke("area:" + t.id, t.icon || "mdi:texture-box", t.name) + "></span></button>";
  }, Dn = (t) => {
    var o;
    const e = Na();
    e.some((s) => s.id === ee) || (ee = ((o = e[0]) == null ? void 0 : o.id) || null);
    const a = e.find((s) => s.id === ee);
    return '<div class="tfAreas" data-tf data-k="areas" style="order:' + t + '"><section class="hcAreaGallery tfAreaGallery" aria-label="Areas">' + e.map(ls).join("") + '</section><div class="tfAreaPhone"><div class="tfAreaStage">' + (a ? cs(a, null, ' data-cols="2" data-rows="' + Ur("areas") + '"') : "") + '</div><div class="tfAreaPicks" role="group" aria-label="Areas">' + e.map(mi).join("") + "</div></div></div>";
  }, _a = (t) => t.startsWith("room:"), na = (t) => Gt.find((e) => "room:" + e.id === t);
  function cs(t, e, a = "") {
    const o = Vt(t), s = Sa(t), c = s && ui(s), d = s ? fi(t, s, o) : "", f = c ? c.text + (c.unit ? " " + c.unit : "") : "", h = (L) => {
      const tt = Le(t, L.key);
      return tt.length === 1 ? tt[0] : "group:" + t.id + ":" + L.key;
    }, y = o.filter((L) => L.kind === "control").slice(0, 4), _ = (L) => L.on && L.light ? ' data-light style="' + L.light + '"' : "", x = (L) => '<button class="tfIcon' + (L.on ? " on" : "") + '" type="button" data-tone="' + L.tone + '"' + _(L) + ' data-acts="' + Vr(L.acts) + '" aria-label="' + W(L.aria) + '" aria-pressed="' + L.on + '">' + L.icon + "</button>", C = (L) => '<button class="tfIcon' + (L.on ? " on" : "") + '" type="button" data-tone="' + L.tone + '"' + _(L) + ' data-more="' + W(h(L)) + '" aria-label="' + W(t.name + " " + L.label.toLowerCase() + ", " + L.value + ". Open") + '">' + L.icon + "</button>", A = y.map(C), I = y.map((L) => '<div class="tfRoomDev' + (L.on ? " on" : "") + '" data-more="' + W(h(L)) + '">' + (L.acts ? x(L) : C(L)) + '<button class="tfName tfRoomDevName" type="button" data-more="' + W(h(L)) + '" aria-label="' + W(t.name + " " + L.label.toLowerCase() + ", " + L.value + ". Open") + '"><span class="activityRowName">' + W(L.label) + '</span><span class="activityRowMeta">' + W(L.value) + "</span></button></div>"), F = '<span class="tfAreaGlyph"' + ke("area:" + t.id, t.icon || "mdi:texture-box", t.name) + "></span>", B = '<button class="tfIcon tfIconOpen tfRoomIcon" type="button" data-go="' + W(t.id) + '" aria-label="Open ' + W(t.name) + '">' + F + "</button>";
    return '<div class="tfAction tfRoomTile"' + (e ? ' data-k="' + W(e) + '"' : "") + a + ' data-go="' + W(t.id) + '"><div class="tfActionHead">' + B + '<button class="tfName" type="button" data-go="' + W(t.id) + '" aria-label="Open ' + W(t.name) + '"><span class="activityRowName">' + W(t.name) + "</span>" + (f || d || c != null && c.down ? '<span class="activityRowMeta">' + (f || c != null && c.down ? '<span class="tfRoomInline">' + (c != null && c.down ? qc : W(f)) + (d ? " · " : "") + "</span>" : "") + W(d) + "</span>" : "") + "</button></div>" + // the reading opens its more-info (the thermometer's, say); unavailable, the device's page
    (c != null && c.down ? ve(s, d) : f ? '<button class="tfRoomReading" type="button" data-more="' + W(s) + '" aria-label="' + W(wt(s) + ", " + qe(s) + ". More info") + '"><span class="tfRoomBig">' + W(f) + "</span>" + (d ? '<span class="tfRoomSub">' + W(d) + "</span>" : "") + "</button>" : "") + (A.length ? '<div class="tfRoomDevices">' + A.join("") + '</div><div class="tfRoomHeads">' + I.join("") + "</div>" : "") + "</div>";
  }
  const Yu = () => [
    { key: "home", name: "Home", ids: Ut.homeVacuums },
    ...Ut.rooms.map((t) => ({ key: "room:" + t.id, name: t.name, room: t, ids: t.actions }))
  ], En = (t, e, a) => t + " " + (t === 1 ? e : a), ia = () => (_t.favourites ?? Br.favorite_entities ?? []).filter((t) => M[t]);
  function Zu() {
    if (!bn) {
      const e = Object.entries(Pr).sort((o, s) => s[1] - o[1]).map(([o]) => o), a = Ut.rooms.flatMap((o) => o.actions);
      bn = [.../* @__PURE__ */ new Set([...Gi, ...e, ...a.filter((o) => ft(o).on), ...a])];
    }
    const t = ia();
    return bn.filter((e) => M[e] && M[e].state !== "unavailable" && !t.includes(e));
  }
  let ed = !1;
  const ad = 6;
  function od() {
    if (!ed || _t.favSeeded || !Ut.rooms.length || w) return;
    const t = (a) => Object.keys(M).find((o) => bo(o) && a(o)), e = [t((a) => a.startsWith("climate.")), t((a) => a.startsWith("cover.") && /curtain/.test(a)), t((a) => a.startsWith("valve.")), Ut.security.locks[0]];
    _t = { ..._t, favourites: [.../* @__PURE__ */ new Set([..._t.favourites ?? Br.favorite_entities ?? [], ...e.filter(Boolean)])].slice(0, ad), favSeeded: !0 }, za();
  }
  const Bn = () => _t.suggest ?? !Br.hide_suggested_entities;
  function Ku() {
    const t = new Set(w ? [] : _t.favHidden || []), e = ia().filter((s) => !t.has(s)), a = Bn() ? Zu().filter((s) => !t.has(s) && hl(s)) : [], o = Math.max(ad, e.length);
    return [...e, ...a].slice(0, w && !xs() ? o : Math.min(mb, o));
  }
  const Xu = (t) => {
    const e = ia().includes(t);
    return '<button class="tfStar" type="button" data-star="' + W(t) + '" aria-pressed="' + e + '" aria-label="Favourite: ' + W(wt(t)) + '">' + ub(e) + "</button>";
  };
  function rl(t, { area: e = !1, star: a = !1, plain: o = !1, say: s = null, alert: c = !1 } = {}) {
    var I, F, B, L, tt, H;
    const d = o && ((tt = (I = i()) == null ? void 0 : I.devices) == null ? void 0 : tt[(L = (B = (F = i()) == null ? void 0 : F.entities) == null ? void 0 : B[t]) == null ? void 0 : L.device_id]), f = d && (d.name_by_user || d.name) || wt(t), h = t.split(".")[0], y = !o && Yn.includes(h) ? ft(t) : null, _ = y ? y.on : ["on", "open", "playing"].includes((H = M[t]) == null ? void 0 : H.state), x = o ? null : y ? y.button : Oi.includes(h) ? { act: Rt(h, "toggle", t), label: "Turn " + wt(t) + (_ ? " off" : " on") } : h === "scene" || h === "script" ? { act: Rt(h, "turn_on", t), label: "Run " + wt(t) } : null, C = (s ?? qe(t)) + (e && Se.get(t) ? " · " + Se.get(t) : ""), A = (y == null ? void 0 : y.icon) || $a(t);
    return '<div class="activityRow' + (x ? " tfPlug" : "") + (_ ? " on" : "") + (a ? " tfPick" : "") + (c ? " alert" : "") + '" data-k="' + W((e ? "fav:" : "row:") + t) + '" data-tone="' + (h === "light" ? "light" : (y == null ? void 0 : y.tone) || "blue") + '"' + ur(t) + ">" + (x && !a ? '<button class="tfIcon" type="button" data-act="' + x.act + '" aria-label="' + W(x.label) + '"' + ke(t, A) + "></button>" : '<div class="tfIcon" aria-hidden="true"' + ke(t, A) + "></div>") + '<button class="tfName" type="button" data-more="' + W(t) + '" aria-label="' + W(f + ", " + C + ". More info") + '"><span class="activityRowName">' + W(f) + '</span><span class="activityRowMeta">' + W(C) + "</span></button>" + (a ? Xu(t) : "") + "</div>";
  }
  const gi = () => {
    var t;
    return M[(t = _t.sources) == null ? void 0 : t.weather] ? _t.sources.weather : M["weather.forecast_home"] ? "weather.forecast_home" : Object.keys(M).find((e) => e.startsWith("weather."));
  };
  function Ju() {
    var a;
    const t = (o) => Object.keys(M).filter((s) => s.startsWith("binary_sensor.") && o.includes(Yt(s).device_class));
    return ((a = Qn.alert_entities) != null && a.length ? Qn.alert_entities : [...t(["moisture", "smoke", "gas"]).map((o) => ({ entity: o, severity: "alert" })), ...t(Ws).map((o) => ({ entity: o, severity: "warning" }))]).filter((o) => M[o.entity]).map((o) => ({ ...o, on: ["on", "open", "unlocked", "triggered", "problem"].includes(M[o.entity].state) }));
  }
  function Qu() {
    const t = Object.keys(Hi), e = /* @__PURE__ */ new Set(), a = [];
    (Br.shortcuts || []).forEach((c) => {
      if (c.type === "summary") {
        if (!t.includes(c.key) || e.has(c.key)) return;
        e.add(c.key);
      }
      a.push(c);
    }), t.forEach((c) => {
      e.has(c) || a.push({ type: "summary", key: c });
    });
    const o = nl().sumOrder || [], s = (c) => c.type === "summary" && o.includes(c.key) ? o.indexOf(c.key) : o.length;
    return o.length ? a.map((c, d) => [c, d]).sort((c, d) => s(c[0]) - s(d[0]) || c[1] - d[1]).map(([c]) => c) : a;
  }
  function tf() {
    var B;
    const t = ((B = i()) == null ? void 0 : B.entities) || {}, e = (L) => Yt(L).device_class, a = Object.keys(M).filter((L) => L.startsWith("sensor.") && e(L) === "battery" || L.startsWith("binary_sensor.") && ["battery", "problem"].includes(e(L))), o = Ut.rooms.flatMap((L) => L.plants.map((tt) => tt.id));
    if (!a.length && !o.length) return null;
    const s = (L) => {
      var H;
      const tt = (H = t[L]) == null ? void 0 : H.device_id;
      return !!tt && Object.keys(M).some(($) => {
        var ot;
        return $.startsWith("binary_sensor.") && ((ot = t[$]) == null ? void 0 : ot.device_id) === tt && e($) === "battery_charging" && M[$].state === "on";
      });
    }, c = (L) => L.startsWith("vacuum.") ? Yt(L).battery_level <= 20 && M[L].state !== "docked" : L.startsWith("binary_sensor.") ? e(L) === "battery" && M[L].state === "on" : parseFloat(M[L].state) <= 20 && !s(L), d = [...a, ...Ut.vacuums].filter((L) => M[L] && c(L)), f = [...a.filter((L) => e(L) === "problem" && M[L].state === "on"), ...o.filter((L) => {
      var tt;
      return ((tt = M[L]) == null ? void 0 : tt.state) === "problem";
    })], h = a.filter((L) => M[L].state === "unavailable"), y = [.../* @__PURE__ */ new Set([...d, ...f, ...h])], _ = (L) => {
      const tt = parseFloat(M[L].state);
      return e(L) === "battery" && Number.isFinite(tt) ? tt : 101;
    }, x = [...o, ...Ut.vacuums, ...[...a].sort((L, tt) => _(L) - _(tt))].filter((L) => M[L] && !y.includes(L)), C = /* @__PURE__ */ new Map();
    x.forEach((L) => {
      var H;
      const tt = ((H = Ut.areaOf) == null ? void 0 : H.call(Ut, L)) || "";
      C.set(tt, [...C.get(tt) || [], L]);
    });
    const A = (L) => {
      const tt = Ut.rooms.findIndex((H) => H.id === L);
      return L === "" ? 1 / 0 : tt < 0 ? Ut.rooms.length : tt;
    }, I = [...C.keys()].sort((L, tt) => A(L) - A(tt)), F = (L) => {
      var tt, H, $, ot;
      return ((tt = Ut.rooms.find((yt) => yt.id === L)) == null ? void 0 : tt.name) || ((ot = ($ = (H = i()) == null ? void 0 : H.areas) == null ? void 0 : $[L]) == null ? void 0 : ot.name) || L;
    };
    return {
      value: [d.length && En(d.length, "low battery", "low batteries"), f.length && En(f.length, "problem", "problems"), h.length && En(h.length, "unavailable device", "unavailable devices")].filter(Boolean).join(", ") || "All good",
      plain: !0,
      groups: [{ name: "Needs attention", ids: y, alert: !0 }, ...I.map((L) => ({ name: L ? F(L) : I.length > 1 ? "Other devices" : "Devices", ids: C.get(L) }))].filter((L) => L.ids.length)
    };
  }
  const nl = () => w ? _t.home || {} : _t, il = (t) => Xh.includes(t) ? (nl().shownSums || []).includes(t) : !(nl().hiddenSums || []).includes(t);
  function ef(t, e, a) {
    const o = t.flatMap((C) => a(C, /^cover\./)), s = o.filter((C) => {
      var A;
      return ["open", "opening"].includes((A = M[C]) == null ? void 0 : A.state);
    }).length, c = Object.keys(M).filter((C) => C.startsWith("person.")), d = c.filter((C) => {
      var A;
      return ((A = M[C]) == null ? void 0 : A.state) === "home";
    }).length, f = Ut.security.openings.filter((C) => M[C]), h = f.filter((C) => M[C].state === "on").length, y = Object.keys(M).filter((C) => C.startsWith("binary_sensor.") && Yt(C).device_class === "moisture"), _ = y.filter((C) => M[C].state === "on").length, x = Ut.vacuums.filter((C) => M[C]);
    return {
      covers: o.length && { value: s ? s + " open" : "All closed", groups: e((C) => a(C, /^cover\./)) },
      people: c.length && { value: d ? d + " home" : "Nobody home", groups: [{ name: "People", ids: c }] },
      openings: f.length && { value: h ? h + " open" : "All closed", groups: [{ name: "Doors and windows", ids: f }] },
      leaks: y.length && { value: _ ? En(_, "leak", "leaks") : "All dry", groups: [{ name: "Leak sensors", ids: y }] },
      vacuum: x.length && { value: $t(M[x[0]].state), groups: [{ name: "Vacuum", ids: x }] }
    };
  }
  function ds(t = !1) {
    var Wt;
    const e = Ut.rooms, a = Ut.security, o = (mt, Ct) => mt.actions.filter((ae) => Ct.test(ae)), s = (mt) => e.map((Ct) => ({ name: Ct.name, ids: mt(Ct) })).filter((Ct) => Ct.ids.length), c = e.flatMap((mt) => mt.lights), d = c.filter((mt) => {
      var Ct;
      return ((Ct = M[mt]) == null ? void 0 : Ct.state) === "on";
    }).length, f = e.map((mt) => mt.readings.find((Ct) => Yt(Ct).device_class === "temperature")).filter(Boolean).map((mt) => Number(M[mt].state)).filter(Number.isFinite), [h, y] = [ze(Math.min(...f)), ze(Math.max(...f))], _ = e.flatMap((mt) => o(mt, /^media_player\./)), x = _.filter((mt) => {
      var Ct;
      return ((Ct = M[mt]) == null ? void 0 : Ct.state) === "playing";
    }).length, C = Ju(), A = C.filter((mt) => mt.severity === "warning" && mt.on).length, I = a.locks.filter((mt) => {
      var Ct;
      return ["unlocked", "jammed", "open"].includes((Ct = M[mt]) == null ? void 0 : Ct.state);
    }).length, F = a.alarms.filter((mt) => {
      var Ct;
      return ((Ct = M[mt]) == null ? void 0 : Ct.state) === "disarmed";
    }).length, B = A ? En(A, "warning", "warnings") : null, L = I ? I + " unlocked" : F ? F + " disarmed" : B ? null : "All secure", tt = tf(), H = e.flatMap((mt) => mt.solar), $ = H.find((mt) => mt.endsWith("_power")), ot = {
      light: c.length && { value: d ? d + " on" : "All off", groups: s((mt) => mt.lights) },
      climate: f.length && { value: h === y ? h + "°" : h + " - " + y + "°", groups: s((mt) => [...mt.readings.filter((Ct) => ["temperature", "humidity"].includes(Yt(Ct).device_class)), ...o(mt, /^(climate|humidifier)\./)]) },
      security: (a.alarms.length || a.locks.length) && { value: [B, L].filter(Boolean).join(", "), groups: [{ name: "Alarm and locks", ids: [...a.alarms, ...a.locks] }, { name: "Doors and windows", ids: a.openings }].filter((mt) => mt.ids.length) },
      media_players: _.length && { value: x ? x + " playing" : "No media playing", groups: s((mt) => o(mt, /^media_player\./)) },
      maintenance: tt,
      energy: Ut.grid && { value: xn(Number(((Wt = M[$]) == null ? void 0 : Wt.state) || 0) * 1e3 + Number(M[Ut.grid].state)) + " now", groups: [{ name: "Energy", ids: [...H, Ut.grid] }] },
      ...ef(e, s, o)
    }, yt = [], Lt = C.filter((mt) => mt.severity !== "warning" && mt.on);
    return Lt.length && yt.push({ key: "alerts", name: "Alerts", icon: "mdi:alarm-plus", colour: "#f44336", value: En(Lt.length, "active alert", "active alerts"), groups: [{ name: "Active", ids: Lt.map((mt) => mt.entity) }] }), Qu().forEach((mt) => {
      mt.type !== "summary" ? yt.push({ key: "path:" + mt.path, name: mt.label || mt.path, icon: mt.icon || "mdi:link-variant", colour: "", value: "" }) : !mt.hidden && ot[mt.key] && (t || il(mt.key)) && yt.push({ key: mt.key, ...Hi[mt.key], ...ot[mt.key] });
    }), yt;
  }
  const af = (t) => '<div class="activityRow tap tfSum" role="button" tabindex="0" data-summary="' + W(t.key) + '" data-k="sum:' + W(t.key) + '" aria-label="' + W(t.name + (t.value ? ", " + t.value : "")) + '"' + (t.key === "alerts" ? ' style="--sum:' + t.colour + ';--sum-ink:#ffffff"' : t.key === "climate" ? ' style="' + el() + '"' : t.colour && Nr(t.colour) ? ' style="' + Nr(t.colour).slice(1) + '"' : "") + ">" + (t.key === "climate" ? al : "") + '<div class="tfIcon" aria-hidden="true"' + ke(t.id || "", t.icon, t.name) + '></div><div><div class="activityRowName">' + W(t.name) + "</div>" + (t.value ? '<div class="activityRowMeta">' + W(t.value) + "</div>" : "") + "</div></div>";
  function rd(t) {
    const e = ia();
    _t = { ..._t, favourites: e.includes(t) ? e.filter((a) => a !== t) : [...e, t], favHidden: (_t.favHidden || []).filter((a) => a !== t) }, za(), Ne();
  }
  function nd(t) {
    document.querySelector("home-assistant") && (window.history.pushState(null, "", t), window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: !1 } })));
  }
  function id(t, e) {
    if (t.startsWith("path:")) {
      nd(t.slice(5));
      return;
    }
    Cs("summary:" + t, e);
  }
  async function of() {
    const t = (d) => Promise.resolve().then(() => Y(d)).catch(() => null), [e, a, o, s] = await Promise.all([
      t({ type: "frontend/get_user_data", key: Wc }),
      t({ type: "frontend/get_system_data", key: "home" }),
      t({ type: "frontend/get_system_data", key: "security" }),
      t({ type: "usage_prediction/common_control" })
    ]), c = (e == null ? void 0 : e.value) || {};
    _t = { favourites: c.favourites ?? null, sources: c.sources, hiddenSums: c.hiddenSums, shownSums: c.shownSums, home: c.home, dash: c.dash, named: c.named, favHidden: c.favHidden, suggest: c.suggest, favSeeded: c.favSeeded, favsTitle: c.favsTitle, areaOrder: c.areaOrder }, Br = (a == null ? void 0 : a.value) || {}, Qn = (o == null ? void 0 : o.value) || {}, Gi = Array.isArray(s == null ? void 0 : s.entities) ? s.entities : [], bn = null, Object.keys(M).length && Ne(), rf(), ed = !0, od();
  }
  const sd = "HomeCore";
  async function rf() {
    var o, s, c;
    const t = location.pathname.split("/")[1], e = _t.named || [];
    if (!((s = (o = i()) == null ? void 0 : o.user) != null && s.is_admin) || !t || e.includes(t)) return;
    const a = () => {
      _t = { ..._t, named: [...e, t] }, za();
    };
    try {
      const d = (c = await Y({ type: "lovelace/dashboards/list" })) == null ? void 0 : c.find((y) => y.url_path === t);
      if (!d || d.mode === "yaml") return;
      if (d.title === sd) {
        a();
        return;
      }
      const f = await Y({ type: "lovelace/config", url_path: t }), h = ((f == null ? void 0 : f.views) || []).flatMap((y) => [...y.cards || [], ...(y.sections || []).flatMap((_) => _.cards || [])]);
      if (!h.length || !h.every((y) => (y == null ? void 0 : y.type) === "custom:homecore-card" && !y.page)) return;
      await Y({ type: "lovelace/dashboards/update", dashboard_id: d.id, title: sd }), a();
    } catch {
    }
  }
  let bi = null, sl = 0, ll = !1;
  const ld = (t) => {
    const e = t.split(".")[0], a = Yt(t).device_class;
    return fb.includes(e) && (e !== "binary_sensor" || Ws.includes(a) || !!nu[a]);
  }, cl = (t) => t.startsWith("binary_sensor.") ? nu[Yt(t).device_class] : null;
  async function nf() {
    var t;
    if (!(ll || Date.now() - sl < 30 * 1e3)) {
      ll = !0, sl = Date.now();
      try {
        const e = Object.keys(((t = i()) == null ? void 0 : t.states) || {}).filter(ld), a = e.length ? await Y({ type: "logbook/get_events", start_time: new Date(Date.now() - 24 * 3600 * 1e3).toISOString(), end_time: (/* @__PURE__ */ new Date()).toISOString(), entity_ids: e }) : null;
        bi = Array.isArray(a) ? a.filter((o) => o.entity_id && o.state != null && o.when) : null;
      } catch {
        bi = null;
      }
      ll = !1, Ne();
    }
  }
  function sf() {
    const t = /* @__PURE__ */ new Map(), e = /* @__PURE__ */ new Map(), a = (s) => {
      if (!M[s.entity_id] || !ld(s.entity_id) || !hl(s.entity_id) || ["unavailable", "unknown"].includes(s.state)) return;
      if (cl(s.entity_id)) {
        const d = e.get(s.entity_id);
        s.state === "on" ? (!d || s.when > d.when + 1) && e.set(s.entity_id, { ...s, alarm: !0, cleared: null }) : d && !d.cleared && s.when > d.when && (d.cleared = s.when);
        return;
      }
      const c = t.get(s.entity_id);
      (!c || s.when > c.when + 1) && t.set(s.entity_id, s);
    };
    [...bi || []].sort((s, c) => s.when - c.when).forEach(a);
    const o = bi ? sl / 1e3 - 5 : 0;
    return Object.keys(M).forEach((s) => {
      var f;
      const c = M[s], d = c.last_changed ? Date.parse(c.last_changed) / 1e3 : 0;
      d > o && a({ entity_id: s, state: c.state, when: d, context_user_id: (f = c.context) == null ? void 0 : f.user_id });
    }), [...t.values(), ...e.values()].sort((s, c) => c.when - s.when).slice(0, gb);
  }
  function lf(t) {
    var o;
    const e = t.context_user_id && Object.keys(M).find((s) => s.startsWith("person.") && Yt(s).user_id === t.context_user_id);
    if (e) return wt(e);
    const a = (o = i()) == null ? void 0 : o.user;
    return a && t.context_user_id === a.id ? a.name : ["automation", "script"].includes(t.context_domain) || t.context_event_type === "automation_triggered" ? t.context_name || "Home Assistant" : "";
  }
  function cf(t) {
    const e = t.entity_id.split(".")[0], a = String(t.state);
    return e === "lock" ? { locked: "locked", unlocked: "unlocked", open: "opened", jammed: "jammed", locking: "locking", unlocking: "unlocking" }[a] || $t(a).toLowerCase() : e === "cover" || e === "valve" ? { open: "opened", closed: "closed", opening: "opening", closing: "closing" }[a] || $t(a).toLowerCase() : e === "binary_sensor" ? a === "on" ? "opened" : "closed" : e === "climate" ? a === "off" ? "turned off" : "set to " + $t(a).toLowerCase() : e === "media_player" ? { playing: "started playing", paused: "paused", idle: "stopped", off: "turned off", standby: "turned off", on: "turned on" }[a] || $t(a).toLowerCase() : e === "alarm_control_panel" ? (ru[a] || $t(a)).toLowerCase() : e === "vacuum" ? { cleaning: "started cleaning", docked: "docked", returning: "went home", paused: "paused", idle: "stopped" }[a] || $t(a).toLowerCase() : a === "on" ? "turned on" : a === "off" ? "turned off" : $t(a).toLowerCase();
  }
  function df(t) {
    const e = t.entity_id, a = t.alarm && cl(e), o = wt(e) + " " + (a ? a[0] : cf(t)), s = a ? xa(t.when * 1e3) + (t.cleared ? " · " + a[1] + " since " + xa(t.cleared * 1e3) : "") : [lf(t), xa(t.when * 1e3)].filter(Boolean).join(" · ");
    return '<div class="activityRow' + (a ? " alert" : "") + '"><div class="tfIcon' + (a ? " alert" : "") + '" aria-hidden="true"' + ke(e, $a(e)) + '></div><button class="tfName" type="button" data-more="' + W(e) + '" data-at="' + Math.round(t.when * 1e3) + '" aria-label="' + W(o + ", " + s + ". More info") + '"><span class="activityRowName">' + W(o) + '</span><span class="activityRowMeta">' + W(s) + "</span></button></div>";
  }
  let po = null, cd = 0;
  const pf = [["electricity", "Electricity", 4.3, "kWh"], ["solar", "Solar", 2.3, "kWh"], ["gas", "Gas", 0.21, "m³"], ["water", "Water", 0.2, "m³"]];
  async function dd() {
    var e;
    if (Date.now() - cd < 5 * 60 * 1e3) return;
    cd = Date.now();
    const t = [];
    try {
      const a = ((e = await Y({ type: "energy/get_prefs" })) == null ? void 0 : e.energy_sources) || [], o = (s) => a.filter((c) => c.type === s).flatMap((c) => s === "grid" ? (c.flow_from || []).map((d) => d.stat_energy_from) : [c.stat_energy_from]).filter(Boolean);
      for (const [s, c, d] of [["electricity", "Electricity", o("grid")], ["solar", "Solar", o("solar")], ["gas", "Gas", o("gas")], ["water", "Water", o("water")]]) {
        if (!d.length) continue;
        const f = await Promise.all(d.map((h) => Promise.resolve(Y({ type: "recorder/statistic_during_period", statistic_id: h, calendar: { period: "day" }, types: ["change"] })).then((y) => Number(y == null ? void 0 : y.change) || 0, () => 0)));
        t.push({ key: s, name: c, id: d[0], ids: d, value: f.reduce((h, y) => h + y, 0), unit: Yt(d[0]).unit_of_measurement || (s === "gas" || s === "water" ? "m³" : "kWh") });
      }
    } catch {
    }
    po = t, Ne();
  }
  let Pn = null, pd = [];
  function dl() {
    var c;
    const t = pd = po != null && po.length ? po : pf.map(([d, f, h, y]) => {
      if (d === "solar") {
        const x = Object.keys(M).find((C) => C.endsWith("_solar_today") && !C.includes("made_up_energy"));
        x && Number.isFinite(Number(M[x].state)) && (h = Number(M[x].state));
      }
      const _ = "sensor.made_up_energy_" + d;
      return M[_] = { entity_id: _, state: String(h), last_changed: (/* @__PURE__ */ new Date()).toISOString(), attributes: { friendly_name: f + " today", unit_of_measurement: y, state_class: "total_increasing" } }, { key: d, name: f, id: _, value: h, unit: y };
    });
    Er.clear(), t.some((d) => d.id === Pn) || (Pn = t[0].id);
    const e = t.map((d) => {
      const f = Number(d.value).toLocaleString(void 0, { maximumFractionDigits: d.value < 10 ? 2 : 1 }) + " " + d.unit, h = bb[d.key], y = d.id === Pn;
      return Er.set(d.id, { name: d.name, text: f, icon: h }), '<div class="activityRow tap' + (y ? " picked" : "") + '" role="button" tabindex="0" data-energy-pick="' + W(d.id) + '" aria-pressed="' + y + '" aria-label="' + W(d.name + ", " + f) + '. Show its day in the graph"><div class="tfIcon" aria-hidden="true"' + ke("", h, d.name) + '></div><div><div class="activityRowName">' + W(d.name) + '</div><div class="activityRowMeta">' + W(f) + "</div></div></div>";
    }), a = t.find((d) => d.id === Pn), o = (((c = le().opts.energy) == null ? void 0 : c.graph) || "above") === "below", s = '<div class="tfCardGraph tfDashGraph"><svg class="tfGraph" data-graph="' + W(a.id) + '" role="img" aria-label="' + W(a.name) + ', last 24 hours"></svg></div>';
    return mr("dash:energy", 0, "Energy today", e, s, ds().some((d) => d.key === "energy") ? "summary:energy" : null, "tfDashCard tfDash-energy" + (o ? "" : " graphAbove"));
  }
  function hd(t) {
    const e = O.querySelector(".tfDash-energy"), a = e == null ? void 0 : e.querySelector(".tfDashGraph svg");
    !a || t === Pn || (Pn = t, e.querySelectorAll("[data-energy-pick]").forEach((o) => {
      const s = o.dataset.energyPick === t;
      o.classList.toggle("picked", s), o.setAttribute("aria-pressed", String(s));
    }), a.dataset.graph = t, a.dataset.drawn = "", Ba.set("dash:energy", dl()), ap(!0));
  }
  const ud = {
    electricity: [15, 12, 10, 10, 10, 12, 25, 45, 40, 30, 25, 30, 35, 30, 25, 25, 35, 60, 80, 70, 55, 45, 30, 20],
    gas: [2, 2, 2, 2, 3, 8, 18, 20, 12, 6, 4, 4, 4, 4, 4, 5, 8, 14, 16, 14, 10, 6, 3, 2],
    water: [0, 0, 0, 0, 0, 2, 12, 18, 8, 4, 3, 4, 6, 3, 2, 3, 4, 6, 10, 8, 5, 5, 3, 1]
  }, fd = /* @__PURE__ */ new Map();
  async function hf(t) {
    const e = /* @__PURE__ */ new Date(), a = new Date(e).setHours(0, 0, 0, 0), o = e.getHours(), s = e.getMinutes() / 60, c = Array.from({ length: 24 }, (f, h) => h <= o ? 0 : null);
    if (!t.ids) {
      const f = ud[t.key] || ud.electricity, h = f.map((_, x) => x < o ? _ : x === o ? _ * s : 0), y = h.reduce((_, x) => _ + x, 0) || 1;
      return c.map((_, x) => _ == null ? null : t.value * h[x] / y);
    }
    const d = fd.get(t.id);
    if (d && d.day === a && Date.now() - d.at < 5 * 60 * 1e3) return d.hours;
    try {
      const f = await Y({ type: "recorder/statistics_during_period", start_time: new Date(a).toISOString(), end_time: e.toISOString(), statistic_ids: t.ids, period: "hour", types: ["change"] });
      t.ids.forEach((_) => ((f == null ? void 0 : f[_]) || []).forEach((x) => {
        const C = typeof x.start == "number" ? x.start : Date.parse(x.start), A = new Date(C).getHours();
        C >= a && A < o && (c[A] += Number(x.change) || 0);
      }));
      const h = new Date(e).setMinutes(0, 0, 0), y = await Promise.all(t.ids.map((_) => Promise.resolve(Y({ type: "recorder/statistic_during_period", statistic_id: _, fixed_period: { start_time: new Date(h).toISOString(), end_time: e.toISOString() }, types: ["change"] })).then((x) => Number(x == null ? void 0 : x.change) || 0, () => 0)));
      c[o] = y.reduce((_, x) => _ + x, 0);
    } catch {
    }
    return fd.set(t.id, { at: Date.now(), day: a, hours: c }), c;
  }
  async function uf(t, e) {
    const a = await hf(e);
    if (!t.isConnected) return;
    const o = Math.max(120, t.clientWidth || 260), s = Math.max(60, t.clientHeight || 130), c = 18, d = s - 18, f = o / 24, h = f * 0.72, y = (/* @__PURE__ */ new Date()).getHours(), _ = a.map((B) => B ?? 0), x = Math.max(0, ..._), C = (B) => d - (x > 0 ? B / x * (d - c) : 0), A = (B) => B.toLocaleString(void 0, { maximumFractionDigits: B < 10 ? 2 : 1 }) + " " + e.unit, I = (B) => String(B).padStart(2, "0") + ":00", F = x > 0 ? _.indexOf(x) : -1;
    t.setAttribute("viewBox", "0 0 " + o + " " + s), t.setAttribute("aria-label", e.name + " today by the hour: " + A(e.value) + (F >= 0 ? ", most " + A(x) + " at " + I(F) : "")), t.innerHTML = [c, (c + d) / 2, d].map((B) => '<line x1="0" x2="' + o + '" y1="' + B + '" y2="' + B + '" stroke="var(--line)" stroke-width="1"/>').join("") + a.map((B, L) => B > 0 ? '<rect x="' + (L * f + (f - h) / 2).toFixed(1) + '" y="' + C(B).toFixed(1) + '" width="' + h.toFixed(1) + '" height="' + (d - C(B)).toFixed(1) + '" rx="2" fill="' + (L === y ? "var(--primary)" : "var(--text)") + '"' + (L === y ? "" : ' fill-opacity=".5"') + "/>" : "").join("") + [0, 6, 12, 18].map((B) => '<text x="' + (B * f).toFixed(1) + '" y="' + (s - 3) + '">' + String(B).padStart(2, "0") + "</text>").join("") + (F >= 0 ? '<text x="0" y="11">Most: ' + W(A(x)) + " at " + I(F) + "</text>" : "");
  }
  function ff(t) {
    var e;
    (e = window.matchMedia) != null && e.call(window, "(prefers-reduced-motion: reduce)").matches || t.querySelectorAll("rect").forEach((a, o) => a.animate([{ transform: "scaleY(0)" }, { transform: "scaleY(1)" }], { duration: 500, delay: o * 18, easing: "cubic-bezier(.2,.7,.3,1)", fill: "backwards" }));
  }
  function md(t) {
    var o;
    if ((o = window.matchMedia) != null && o.call(window, "(prefers-reduced-motion: reduce)").matches) return;
    const [e, a] = t.querySelectorAll("path");
    Cu(t, a, [e].filter(Boolean));
  }
  let ps = null, pl = 0;
  const hl = (t) => !t.startsWith("light.") || vb.includes((Se.get(t) || "").toLowerCase()), ul = () => Math.max(2, vr((O == null ? void 0 : O.clientWidth) || 0).n), gd = (t) => {
    const e = ft(t);
    return e.sections.map((a, o) => a && (e.parts || [])[o]).filter(Boolean);
  }, mf = (t) => gd(t).slice(0, Ur(t) - 1);
  function bd(t) {
    const e = le().tiles;
    if (e) return e.filter((o) => M[o] || na(o));
    if (!ps) {
      const o = (s) => {
        var c;
        return (((c = M[s]) == null ? void 0 : c.state) === "on" ? 1e6 : 0) + (Pr[s] || 0);
      };
      ps = {
        lights: Ut.rooms.flatMap((s) => s.lights).filter((s) => {
          var c;
          return hl(s) && ((c = M[s]) == null ? void 0 : c.state) !== "unavailable";
        }).sort((s, c) => o(c) - o(s) || wt(s).localeCompare(wt(c))),
        climates: Ut.rooms.flatMap((s) => s.actions.filter((c) => c.startsWith("climate.")))
      };
    }
    const a = ps.climates.filter((o) => M[o]).slice(0, t > 3 ? 2 : 1);
    return [...ps.lights.filter((o) => M[o]).slice(0, Math.max(0, t - a.length)), ...a];
  }
  const fl = () => {
    var t;
    return ((t = _t.home) == null ? void 0 : t.welcome) ?? !0;
  }, gf = () => {
    var e, a;
    const t = (e = i()) == null ? void 0 : e.user;
    return (t == null ? void 0 : t.name) || ((a = Object.values(M).find((o) => {
      var s;
      return o.entity_id.startsWith("person.") && (t == null ? void 0 : t.id) && ((s = o.attributes) == null ? void 0 : s.user_id) === t.id;
    })) == null ? void 0 : a.attributes.friendly_name) || "";
  }, vd = () => {
    var a, o;
    const t = /* @__PURE__ */ new Date(), e = ((o = (a = i()) == null ? void 0 : a.locale) == null ? void 0 : o.language) || void 0;
    return t.toLocaleTimeString(e, { hour: "2-digit", minute: "2-digit" }) + "  " + t.toLocaleDateString(e, { weekday: "long", day: "numeric", month: "long" });
  };
  setInterval(() => {
    O == null || O.querySelectorAll("[data-wx-clock]").forEach((t) => {
      const e = vd();
      t.textContent !== e && (t.textContent = e);
    });
  }, 1e4);
  const bf = {
    sunny: "Sunny",
    "clear-night": "Clear",
    partlycloudy: "Partly cloudy",
    cloudy: "Cloudy",
    fog: "Fog",
    rainy: "Rain",
    pouring: "Heavy rain",
    snowy: "Snow",
    "snowy-rainy": "Sleet",
    hail: "Hail",
    lightning: "Thunder",
    "lightning-rainy": "Thunderstorms",
    windy: "Windy",
    "windy-variant": "Windy",
    exceptional: "Unsettled"
  };
  function vf() {
    var d, f;
    const t = gi(), e = t && M[t];
    if (!e) return "";
    const a = (d = e.attributes) == null ? void 0 : d.temperature, o = ((f = e.attributes) == null ? void 0 : f.temperature_unit) || "", s = wu(e.state, !1, e.state === "clear-night", "homewx");
    return '<span class="hcHomeWx"><button class="hcHomeWxIcon" type="button" data-hc-home-wx aria-label="Open the Weather page" title="Weather"><span class="wbWx ' + ("wb" + s.k[0].toUpperCase() + s.k.slice(1) + (s.night ? " wbNight" : "")) + '" aria-hidden="true">' + s.svg + '</span></button><span class="hcHomeWxWords">' + W(bf[e.state] || e.state) + "</span>" + (a != null ? '<span class="hcHomeWxTemp">' + W(Math.round(a) + o) + "</span>" : "") + "</span>";
  }
  function wd() {
    const t = O == null ? void 0 : O.querySelector(".tfDashTitle"), e = O == null ? void 0 : O.querySelector(".tfDashBarRow > *");
    if (!w || !t || !e) return;
    t.style.setProperty("--sums-end", Math.max(0, Math.round(t.getBoundingClientRect().right - e.getBoundingClientRect().right)) + "px");
    const a = t.querySelector(".hcHomeClock");
    a && t.style.setProperty("--wx-above", Math.round(t.getBoundingClientRect().bottom - a.getBoundingClientRect().top + 8) + "px");
  }
  const wf = () => {
    const t = (/* @__PURE__ */ new Date()).getHours(), e = gf();
    return (t >= 5 && t < 12 ? "Good morning" : t >= 12 && t < 18 ? "Good afternoon" : "Good evening") + (e ? ", " + e : "");
  }, yd = (t, e, a, o) => (s) => '<section class="card tfCard tfDashCard ' + t + '" data-tf data-k="' + e + '" aria-label="' + a + '">' + (o ? '<div class="activityHeader">' + (e === "favs" ? '<button class="activityTitle tfTitleBtn" type="button" data-more="favourites" aria-label="Favourites. More info">' + a + "</button>" : '<div class="activityTitle">' + a + "</div>") + "</div>" : "") + '<div class="activityRows">' + s + "</div></section>";
  function yf(t, e) {
    var d, f;
    t.dash = !0;
    const a = W(((f = (d = i()) == null ? void 0 : d.config) == null ? void 0 : f.location_name) || "Home");
    t.push({ key: "dash:title", html: '<h1 class="settingsTitle tfDashTitle" data-tf data-k="dash:title">' + ((w ? fl() : le().welcome) ? '<span class="tfGreeting">' + W(wf()) + "</span>" : "") + (w ? '<span class="hcTitleLine"><span>' + a + '</span><span class="hcHomeClock" data-wx-clock>' + W(vd()) + "</span></span>" + vf() : a) + "</h1>" }), e.length && t.push({ key: "sums", wrap: (h) => '<div class="tfDashBarRow" data-tf data-k="sums">' + yd("tfDash-bar", "sums-bar", "Summaries", !1)(h).replace(" data-tf", "") + "</div>", tiles: e.map((h) => ({ key: "sum:" + h.key, html: af(h) })) }), !w && Na().length && t.push({ key: "areas", html: Dn(0) });
    const o = Ku();
    if (o.length && t.push({ key: "favs", wrap: yd("tfDash-favs", "favs", "Favourites", us()), tiles: o.map((h) => ({ key: "fav:" + h, html: rl(h, { area: !0 }) })) }), w)
      return dd(), Pd() && t.push({ key: "dash:energy", html: dl() }), pl = ul(), bd(0).forEach((h) => t.push({
        key: "dash:tile:" + h,
        wrap: (y) => '<div class="tfDashTiles" data-tf data-k="dash:tile:' + W(h) + '">' + y + "</div>",
        tiles: [{ key: h, html: cs(na(h), h) }]
      })), t;
    const s = sf();
    t.push({ key: "dash:act", html: mr("dash:act", 0, "Activity", s.length ? s.map(df) : ['<p class="tfDashNone">Nothing has changed in the last day.</p>'], "", null, "tfDashCard tfDash-act") }), t.push({ key: "dash:energy", html: dl() });
    const c = ul();
    return pl = c, bd(c >= 3 ? c : c * 2).forEach((h) => t.push({
      key: "dash:tile:" + h,
      wrap: (y) => '<div class="tfDashTiles" data-tf data-k="dash:tile:' + W(h) + '">' + y + "</div>",
      tiles: [{ key: h, html: _a(h) ? cs(na(h), h) : Ln(h, !1, mf(h)) }]
    })), nf(), dd(), t;
  }
  const vi = 252, ge = 16, xf = 200, kf = Math.round(vi * 1.25), Mf = 56, Za = Mf + ge, Sf = 3, xd = {
    title: "The name",
    sums: "Summaries",
    wx: "Weather",
    areas: "Areas",
    favs: "Favourites",
    act: "Activity",
    energy: "Energy today",
    avg: "Compared to average",
    aq: "Air quality",
    pollen: "Pollen",
    radar: "Rain radar",
    hourly: "Next hours",
    sun: "Sun",
    moon: "Moon",
    uv: "UV index",
    humidity: "Humidity",
    pressure: "Pressure",
    wind: "Wind",
    visibility: "Visibility"
  }, _f = ["wx", "favs", "act", "energy", "avg"], kd = ["XS", "S", "M", "L", "XL"], Md = kd.length, Cf = ["Narrow", "Wide", "Really wide"], Af = { wx: 5, areas: 5, favs: 5, act: 5, energy: 4, avg: 4, aq: 4, pollen: 4, radar: 4, hourly: 4, sun: 4, moon: 4, uv: 4, humidity: 4, pressure: 4, wind: 4, visibility: 4 }, Sd = (t) => !t.includes(".") || !M[t] || t.startsWith("light.") && V(t) ? Md : Math.min(Md, gd(t).length + 1), Ur = (t) => {
    const e = le().opts[t] || {}, a = Sd(t), o = Number(e.h) || (e.tall ? 5 : Af[t] || _d);
    return Math.max(1, Math.min(a, o));
  }, _d = 2, Lf = 90, Tf = 56, Ka = (t) => {
    var e;
    return xd[t] || (t.startsWith("room:") ? ((e = Gt.find((a) => "room:" + a.id === t)) == null ? void 0 : e.name) || "Area" : wt(t));
  }, Df = 128;
  let Ca = !1, ie = null, ua = null, ml = !1, Yr = /* @__PURE__ */ new Map(), hs = 0, br = 0;
  const Go = ["title", "sums"], vr = (t) => {
    const e = Math.max(1, Math.floor((t + ge) / (xf + ge)));
    return { n: e, w: Math.max(1, Math.min(kf, Math.floor((t - (e - 1) * ge) / e))) };
  }, gl = () => Oa(Gt), Ef = () => {
    var e;
    const t = new Set(((e = _t.home) == null ? void 0 : e.areasOff) || []);
    return gl().filter((a) => !t.has(a.id)).map((a) => "room:" + a.id);
  };
  function Bf() {
    const t = Ef();
    return {
      cells: {},
      spans: { favs: 2 },
      hidden: Object.keys(xd).filter((e) => {
        var a, o;
        return !["title", ...((a = _t.home) == null ? void 0 : a.sums) === !1 ? [] : ["sums"], ...((o = _t.home) == null ? void 0 : o.favs) === !1 ? [] : ["favs"], ...Nf() ? ["wx"] : [], ...Pd() ? ["energy"] : []].includes(e);
      }),
      opts: { favs: { h: 5 }, ...Object.fromEntries(t.map((e) => [e, { h: 5 }])) },
      tiles: t,
      known: dr,
      areasOff: []
    };
  }
  const le = () => w ? Bf() : bl(), bl = () => {
    let t = { cells: {}, spans: {}, hidden: [], opts: {}, ..._t.dash || {} };
    t.sumsOff && (t = { ...t, hidden: [...t.hidden, "sums"] });
    const e = dr.filter((a) => !(t.known || []).includes(a) && !t.hidden.includes(a));
    return e.length ? { ...t, hidden: [...t.hidden, ...e] } : t;
  };
  function Zr(t) {
    w || (_t = { ..._t, dash: { ...t, known: dr } }, za());
  }
  function Kr() {
    const t = (e) => O.querySelector(e);
    return [
      ["title", t(".tfDashTitle"), "full"],
      ["sums", t(".tfDashBarRow"), "full"],
      ["wx", ko.wx, 2],
      ["areas", t(".tfAreas"), "areas"],
      ["favs", t(".tfDash-favs"), 2],
      ["act", t(".tfDash-act"), 2],
      ["energy", t(".tfDash-energy"), 2],
      ["avg", ko.avg, 2],
      ...dr.map((e) => [e, ko[e], Xs[e] || 1]),
      ...[...O.querySelectorAll(".tfDashTiles > [data-k]")].map((e) => [e.dataset.k, e, 1, !0])
    ].filter(([, e]) => e == null ? void 0 : e.isConnected).map(([e, a, o, s = !1]) => ({ key: e, el: a, span: o, tile: s }));
  }
  const Cd = (t, e, a) => {
    var o;
    if (t.span === "full") return e;
    if (t.span === "areas") {
      const s = 2 * a + ge;
      t.el.style.setProperty("--area-open", s + "px");
      const c = Math.ceil((s + Math.max(0, Na().length - 1) * (Df + ge) + ge) / (a + ge));
      return Math.max(Math.min(e, 2), Math.min(c, e - (((o = le().cells.areas) == null ? void 0 : o.col) || 0)));
    }
    return Math.min(e, le().spans[t.key] ?? t.span);
  }, Ad = (t) => Ur(t.key), Ld = window.matchMedia("(max-width: 620px)"), Pf = (t) => {
    const e = (t - 32 - 56) / 8, a = Math.ceil(Na().length / 8);
    return Math.max(1, Math.ceil((t * 982 / 1325 + 14 + a * e + (a - 1) * 8 + ge) / Za));
  };
  function Td(t, e, a = null) {
    const o = le().cells, s = t.every((f) => !o[f.key] || o[f.key].col + f.cols <= e), c = (f) => o[f.key] || { row: 1e9, col: 0 };
    return (() => {
      const f = /* @__PURE__ */ new Set(), h = /* @__PURE__ */ new Map(), y = (F, B, L, tt) => {
        for (let H = B; H < B + tt; H++) for (let $ = F; $ < F + L; $++) if (f.has($ + "," + H)) return !1;
        return !0;
      }, _ = (F, B, L) => {
        for (let tt = L; tt < L + F.rows; tt++) for (let H = B; H < B + F.cols; H++) f.add(H + "," + tt);
        h.set(F.key, { col: B, row: L, cols: F.cols, rows: F.rows });
      }, x = (F, B, L) => {
        for (B = Math.max(0, Math.min(e - F.cols, B)), L = Math.max(0, L); !y(B, L, F.cols, F.rows); ) L++;
        _(F, B, L);
      }, C = (F) => {
        for (let B = 0; ; B++) for (let L = 0; L <= e - F.cols; L++) if (y(L, B, F.cols, F.rows)) {
          _(F, L, B);
          return;
        }
      };
      a && x(a, ie.col, ie.row);
      const A = t.filter((F) => F !== a), I = (F, B) => c(F).row - c(B).row || c(F).col - c(B).col;
      return s ? (A.filter((F) => o[F.key]).sort(I).forEach((F) => x(F, o[F.key].col, o[F.key].row)), A.filter((F) => !o[F.key]).forEach(C), h) : ([...A].sort(I).forEach(C), h);
    })();
  }
  function Rf(t, e) {
    const a = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Map(), s = (c, d, f) => {
      for (let h = d; h < d + f.rows; h++) for (let y = c; y < c + f.cols; y++) if (a.has(y + "," + h)) return !1;
      return !0;
    };
    return t.forEach((c) => {
      for (let d = 0; ; d++) {
        let f = 0;
        for (; f <= e - c.cols && !s(f, d, c); ) f++;
        if (!(f > e - c.cols)) {
          for (let h = d; h < d + c.rows; h++) for (let y = f; y < f + c.cols; y++) a.add(y + "," + h);
          o.set(c.key, { col: f, row: d, cols: c.cols, rows: c.rows });
          return;
        }
      }
    }), o;
  }
  function vl() {
    const t = le(), e = new Set(t.hidden), a = Kr().filter((d) => !Go.includes(d.key));
    let o = Yr;
    if (!o.size) {
      const d = t.pegs || 4, f = a.filter((h) => !e.has(h.key));
      f.forEach((h) => {
        h.cols = Cd(h, d, vi), h.rows = Ad(h) ?? _d;
      }), o = Td(f, d);
    }
    const s = (d) => !e.has(d.key) && o.get(d.key) || { row: 1e9, col: 0 };
    a.sort((d, f) => s(d).row - s(f).row || s(d).col - s(f).col);
    const c = (t.phone || []).map((d) => a.find((f) => f.key === d && !e.has(d))).filter(Boolean);
    return [...c, ...a.filter((d) => !c.includes(d))];
  }
  const Hf = () => {
    const t = vl();
    t.forEach((e, a) => e.el.style.setProperty("--o", String(3 + a))), wl([...Kr().filter((e) => Go.includes(e.key)), ...t].map((e) => e.el));
  };
  function wl(t) {
    if (ie) return;
    const e = r.activeElement;
    let a = null;
    for (const o of new Set(t.map((s) => {
      for (; s && s.parentElement !== O; ) s = s.parentElement;
      return s;
    }).filter(Boolean))) {
      const s = a ? a.nextSibling : O.querySelector(":scope > [data-tf]");
      if (o !== s)
        try {
          O.moveBefore ? O.moveBefore(o, s) : O.insertBefore(o, s);
        } catch {
          O.insertBefore(o, s);
        }
      a = o;
    }
    e && e !== r.activeElement && e.isConnected && e.focus({ preventScroll: !0 });
  }
  const Rn = (t, e) => Zr({ ...t, cells: e, pegs: vr(O.clientWidth).n });
  function yl(t) {
    const e = O == null ? void 0 : O.querySelector('.tfAreas[data-k="areas"] .tfAreaGallery'), a = e == null ? void 0 : e.querySelector(".tfAreaPanel.active");
    if (!a || e.scrollWidth <= e.clientWidth) return;
    const o = e.getBoundingClientRect(), s = a.getBoundingClientRect(), c = s.right > o.right ? s.right - o.right : s.left < o.left ? s.left - o.left : 0;
    c && e.scrollBy({ left: c, behavior: t ? "smooth" : "auto" });
  }
  function ta() {
    var tt;
    if (requestAnimationFrame(() => yl(!1)), setTimeout(() => yl(!1), 360), !m || !O) return;
    const t = O.clientWidth, e = t < 2 * vi + ge, a = u.classList.contains("tfDash");
    w && (Ca = !1), u.classList.toggle("tfOverview", w);
    const { n: o, w: s } = e ? { n: 2, w: Math.floor((t - ge) / 2) } : vr(t);
    Pa.classList.add("tfPegs"), Pa.style.setProperty("--peg-n", o), Pa.style.setProperty("--peg-w", s + "px");
    const c = new Set(le().hidden);
    dr.forEach((H) => {
      var $;
      return ($ = ko[H]) == null ? void 0 : $.classList.toggle("tfNotAdded", c.has(H) && !(ie != null && ie.fromTray && ie.key === H));
    }), Ki(), u.classList.toggle("tfBoard", a), u.classList.toggle("tfEditing", a && Ca && !e);
    const d = l("dashEditNav");
    !a && Lo && ql(!1), d && w ? (d.hidden = !a, Lo || (d.classList.remove("active"), d.setAttribute("aria-pressed", "false"), d.setAttribute("aria-label", "Edit Home page"), d.title = "Edit", d.innerHTML = Fs)) : d && (d.hidden = !a || e, d.classList.toggle("active", Ca), d.setAttribute("aria-pressed", String(Ca)), d.setAttribute("aria-label", Ca ? "Done editing" : "Edit custom dashboard"), d.title = Ca ? "Done" : "Edit", d.innerHTML = Ca ? eu : Fs);
    const f = a ? Kr() : [];
    if ((!a || !w) && O.querySelectorAll(":scope > :is(.hcFloor,.hcFloorBox)").forEach((H) => H.remove()), !a) {
      O.style.height = "", O.querySelectorAll(".tfBoardItem").forEach((H) => {
        H.classList.remove("tfBoardItem", "tfBoardHidden"), H.style.left = H.style.top = H.style.width = H.style.height = "";
      }), (tt = O.querySelector(".tfDash-act > .activityRows")) == null || tt.style.removeProperty("max-height"), Sl(!1), u.classList.contains("tfDash") && Hf(), Oe();
      return;
    }
    if (w) {
      Wf(f, t, e), wd(), requestAnimationFrame(wd);
      return;
    }
    O.style.setProperty("--peg-w", s + "px");
    const h = new Set(le().hidden), y = s + ge;
    ie != null && ie.fromTray && h.delete(ie.key), f.forEach((H) => H.el.classList.toggle("tfBoardHidden", h.has(H.key)));
    const _ = f.filter((H) => !h.has(H.key) && getComputedStyle(H.el).display !== "none");
    let x = 0;
    _.filter((H) => Go.includes(H.key)).forEach((H) => {
      H.el.classList.add("tfBoardItem"), Object.assign(H.el.style, { width: t + "px", height: "", left: "0px", top: x + "px" });
      const $ = H.key === "sums" && H.el.querySelector(".tfDash-bar"), ot = $ ? $.querySelectorAll(".activityRow").length : 0;
      $ && ($.style.maxWidth = "none");
      for (let yt = 1; $ && yt <= ot && ($.style.setProperty("--bar-cols", String(Math.ceil(ot / yt))), !($.offsetWidth <= t)); yt++)
        ;
      $ && ($.style.maxWidth = ""), x += H.el.offsetHeight + ge;
    }), br = x;
    const C = _.filter((H) => !Go.includes(H.key));
    C.forEach((H) => {
      H.cols = Cd(H, o, s), H.el.classList.add("tfBoardItem"), H.el.style.width = (H.cols === o ? t : H.cols * s + (H.cols - 1) * ge) + "px", H.el.style.height = "", H.rows = Ad(H) ?? Math.max(1, Math.ceil((H.el.offsetHeight + ge - 6) / Za)), H.key === "areas" && Ld.matches && (H.rows = Pf(parseFloat(H.el.style.width)));
    });
    const A = ie && C.find((H) => H.key === ie.key), I = e && vl().map((H) => H.key), F = (H) => I.includes(H.key) ? I.indexOf(H.key) : -1, B = e ? Rf([...C].sort((H, $) => F(H) - F($)), o) : Td(C, o, A);
    B.forEach((H) => Object.assign(H, { x: H.cols === o ? 0 : H.col * y, y: br + H.row * Za, w: H.cols === o ? t : H.cols * s + (H.cols - 1) * ge, h: H.rows * Za - ge })), C.forEach((H) => {
      var ot, yt;
      const $ = B.get(H.key);
      H.el.style.height = $.h + "px", H.el.dataset.rows = e && H.key === "wx" ? 5 : Ur(H.key), H.key === "areas" && H.el.querySelectorAll(".tfAreaPanel .tfRoomTile, .tfAreaStage>.tfRoomTile").forEach((Lt) => {
        Lt.dataset.rows = H.el.dataset.rows;
      }), H.el.toggleAttribute("data-narrow", !e && $.cols === 1 && o > 1), H.el.dataset.cols = $.cols, (_a(H.key) || H.key === "areas") && (H.el.dataset.show = ((ot = le().opts[H.key]) == null ? void 0 : ot.show) || "callout"), _a(H.key) && (H.el.dataset.status = ((yt = le().opts[H.key]) == null ? void 0 : yt.status) || "off"), H.el.classList.contains("tfDac") && H.el.style.setProperty("--tf-dac-pad", $.h - Lf + "px"), !(H === A && !ie.fromTray) && (H.el.style.left = $.x + "px", H.el.style.top = $.y + "px");
    }), e || (Yr = B), wl([..._.filter((H) => Go.includes(H.key)), ...C.slice().sort((H, $) => B.get(H.key).row - B.get($.key).row || B.get(H.key).col - B.get($.key).col)].map((H) => H.el)), [["favs", ".tfDash-favs"], ["act", ".tfDash-act"]].forEach(([H, $]) => {
      const ot = B.get(H), yt = ot && O.querySelector($), Lt = yt == null ? void 0 : yt.querySelector(":scope > .activityRows"), Wt = yt == null ? void 0 : yt.querySelector(":scope > .activityHeader");
      if (!Lt || !Wt) return;
      const mt = Lt.getBoundingClientRect().top - yt.getBoundingClientRect().top, Ct = ot.rows === 1 ? ot.h : Math.floor(ot.h - mt - parseFloat(getComputedStyle(yt).paddingBottom));
      Lt.style.setProperty("--fill-gap", "8px"), Lt.style.setProperty("--fill-row", Tf + "px"), Lt.style.maxHeight = Ct + "px";
    }), hs = Math.max(0, ...[...B.values()].map((H) => H.row + H.rows));
    let L = br + hs * Za - ge;
    L = Sl(Ca && !e, C, B, L, o, s), O.style.height = L + "px", requestAnimationFrame(() => u.classList.add("tfBoardReady")), f.forEach((H) => Ml.observe(H.el)), ap(), Oe();
  }
  const $o = { row: 337, nameGap: 16, sumsGap: 16, full: 1336, floorTop: 12, floorHead: 24, floorGap: 16 }, Dd = { s: { w: 252, h: 128, rows: 2 }, m: { w: 252, h: 200, rows: 3 }, l: { w: 252, h: 272, rows: 4 } }, Ed = () => {
    var t;
    return Dd[(t = _t.home) == null ? void 0 : t.areaSize] ? _t.home.areaSize : "s";
  }, xl = () => {
    var t;
    return ["rows", "columns", "bento"].includes((t = _t.home) == null ? void 0 : t.areaLayout) ? _t.home.areaLayout : "bento";
  }, Bd = () => {
    var t;
    return ((t = _t.home) == null ? void 0 : t.cardsAs) === "rows" ? "rows" : "stacked";
  }, Of = { byFloor: !0, bentoBoxes: !0, bentoMixed: !1, favsTitle: !1 }, us = () => w ? Uo("favsTitle") : _t.favsTitle !== !1, Nf = () => {
    var t;
    return !!((t = _t.home) != null && t.weather && gi());
  }, Pd = () => {
    var t;
    return !!((t = _t.home) != null && t.energy && (po != null && po.length));
  }, Uo = (t) => {
    var e;
    return ((e = _t.home) == null ? void 0 : e[t]) ?? Of[t];
  };
  function If() {
    var s;
    const t = Object.values(((s = i()) == null ? void 0 : s.floors) || {}), e = new Set(t.map((c) => c.floor_id)), a = t.map((c) => ({ id: c.floor_id, name: c.name, rooms: Gt.filter((d) => d.floor === c.floor_id) })), o = Gt.filter((c) => !e.has(c.floor));
    return o.length && a.push({ id: "", name: t.length ? "Other areas" : "", rooms: o }), a;
  }
  const Rd = (t) => t.classList.toggle("hcMore", t.scrollHeight - t.scrollTop - t.clientHeight > 1);
  let Be = null, Hd = [], wi = /* @__PURE__ */ new Map();
  function kl(t) {
    let e = O.querySelector(".hcHomeLand");
    if (!t) {
      e == null || e.remove();
      return;
    }
    e || (e = Object.assign(document.createElement("div"), { className: "tfBoardLand hcHomeLand" }), O.appendChild(e)), Object.assign(e.style, { left: t.x + "px", top: t.y + "px", width: t.w + "px", height: t.h + "px" });
  }
  function Ff(t) {
    if (!w || !Lo || t.button !== 0 || O.clientWidth < 2 * vi + ge) return;
    const e = t.target.closest(".tfBoardItem"), a = e && Kr().find((f) => f.el === e);
    if (!a || Go.includes(a.key) || _a(a.key)) return;
    t.preventDefault();
    const o = O.getBoundingClientRect(), s = wi.get(a.key);
    Be = { key: a.key, el: e, on: !1, x0: t.clientX, y0: t.clientY, left: s.x, top: s.y, order: [...Hd] };
    const c = (f) => {
      const h = f.clientX - Be.x0, y = f.clientY - Be.y0;
      if (!Be.on && Math.hypot(h, y) < 5) return;
      Be.on || (Be.on = !0, e.classList.add("tfDragging"), Ge() || e.animate([{ scale: "1" }, { scale: "1.05" }, { scale: "1.02" }], { duration: 260, easing: "cubic-bezier(.2,1.35,.4,1)" })), Object.assign(e.style, { left: Be.left + h + "px", top: Be.top + y + "px" });
      const _ = f.clientX - o.left, x = f.clientY - o.top + O.scrollTop;
      let C = null, A = 1 / 0;
      if (wi.forEach((L, tt) => {
        if (tt === a.key || !Be.order.includes(tt)) return;
        const H = Math.hypot(_ - (L.x + L.w / 2), x - (L.y + L.h / 2));
        H < A && (A = H, C = { key: tt, b: L });
      }), !C) return;
      const I = Be.order.filter((L) => L !== a.key), F = I.indexOf(C.key) + (_ > C.b.x + C.b.w / 2 ? 1 : 0), B = [...I.slice(0, F), a.key, ...I.slice(F)];
      B.join() !== Be.order.join() ? (Be.order = B, ta()) : kl(wi.get(a.key));
    }, d = () => {
      removeEventListener("pointermove", c), removeEventListener("pointerup", d), removeEventListener("pointercancel", d);
      const f = Be;
      Be = null, e.classList.remove("tfDragging"), f.on && ma({ order: f.order }), ta(), f.on && !Ge() && setTimeout(() => Ac(e), 340);
    };
    addEventListener("pointermove", c), addEventListener("pointerup", d), addEventListener("pointercancel", d);
  }
  function Wf(t, e, a) {
    var qp;
    const o = new Set(le().hidden);
    t.forEach((bt) => bt.el.classList.toggle("tfBoardHidden", o.has(bt.key)));
    const s = t.filter((bt) => !o.has(bt.key) && getComputedStyle(bt.el).display !== "none"), c = ge, d = a ? { w: Math.floor((e - c) / 2) } : vr(e), f = Math.min(e, $o.full);
    let h = 0;
    const y = xs();
    u.classList.toggle("hcSumsFit", zd()), u.classList.toggle("hcFavStrip", y);
    const _ = s.filter((bt) => Go.includes(bt.key) || y && bt.key === "favs");
    _.sort((bt, It) => ["title", "sums", "favs"].indexOf(bt.key) - ["title", "sums", "favs"].indexOf(It.key)), _.forEach((bt) => {
      bt.el.classList.add("tfBoardItem"), bt.el.toggleAttribute("data-narrow", !1), Object.assign(bt.el.style, { width: (bt.key === "title" ? e : f) + "px", height: "", left: "0px", top: h + "px" });
      const It = bt.key !== "title" && (bt.el.querySelector(".tfDash-bar>.activityRows") || bt.key === "favs" && bt.el.querySelector(":scope>.activityRows")), Ie = It ? It.children.length : 0;
      if (It && (It.classList.remove("hcBarRows"), !a && It.scrollWidth > It.clientWidth + 1))
        for (let Jt = 2; Jt <= Ie && (It.classList.add("hcBarRows"), It.style.setProperty("--bar-cols", String(Math.ceil(Ie / Jt))), !(It.scrollWidth <= It.clientWidth + 1)); Jt++)
          ;
      h += bt.el.offsetHeight + (bt.key === "title" ? $o.nameGap : $o.sumsGap);
    });
    const x = ["favs", "wx", "energy"], C = (Be == null ? void 0 : Be.order) || ((qp = _t.home) == null ? void 0 : qp.order), A = C ? [...C.filter((bt) => x.includes(bt)), ...x.filter((bt) => !C.includes(bt))] : x;
    Hd = A;
    const I = s.filter((bt) => x.includes(bt.key) && !(y && bt.key === "favs")).sort((bt, It) => A.indexOf(bt.key) - A.indexOf(It.key));
    wi = /* @__PURE__ */ new Map();
    const F = (bt, It) => {
      if (wi.set(bt.key, It), Object.assign(bt.el.style, { width: It.w + "px", height: It.h + "px" }), Be != null && Be.on && Be.key === bt.key) {
        kl(It);
        return;
      }
      Object.assign(bt.el.style, { left: It.x + "px", top: It.y + "px" });
    }, B = a ? e : 2 * d.w + c, L = $o.row, tt = Bd() === "stacked" && !a && I.length > 0;
    let H = 0, $ = 0, ot = h;
    I.forEach((bt) => {
      bt.el.classList.add("tfBoardItem"), bt.el.dataset.rows = 5, bt.el.dataset.cols = 2, bt.el.toggleAttribute("data-narrow", !1), !tt && H && H + B > e && (h += $ + c, H = 0, $ = 0);
      let It = L;
      if ((a || bt.key === "favs") && (Object.assign(bt.el.style, { width: B + "px", height: "" }), It = bt.el.offsetHeight), tt) {
        F(bt, { x: 0, y: ot, w: B, h: It }), ot += It + c;
        return;
      }
      F(bt, { x: H, y: h, w: B, h: It }), H += B + c, $ = Math.max($, It);
    }), I.length && !tt && (h += $ + c);
    const yt = tt ? B + c : 0, Lt = tt ? e - B - c : e, Wt = a ? "l" : Ed(), mt = Dd[Wt], Ct = xl(), ae = Uo("byFloor"), re = d.w, he = mt.h, be = a ? 2 : Math.max(1, Math.floor((Lt + c) / (re + c))), qt = new Map(s.filter((bt) => _a(bt.key)).map((bt) => [bt.key, bt])), Ze = (ae ? If() : [{ id: "", name: "", icon: "", rooms: Gt }]).map((bt) => ({ ...bt, cards: bt.rooms.map((It) => qt.get("room:" + It.id)).filter(Boolean) })).filter((bt) => bt.cards.length), sa = Ct === "bento", Eo = sa && Uo("bentoMixed"), xr = sa && ae && Uo("bentoBoxes"), Ti = Ct === "columns" && ae && !a, to = 12, Fp = (bt) => bt.name ? $o.floorHead + $o.floorGap : 0, Di = (bt, It, Ie) => {
      const Jt = /* @__PURE__ */ new Set(), ue = [];
      bt.cards.forEach((te, Bo) => {
        const kr = Eo && Bo === 0 && It >= 2 && bt.cards.length > 1, aa = kr ? 2 : 1, Qo = kr && !a ? 2 : 1;
        te.el.classList.add("tfBoardItem"), te.el.dataset.cols = aa, te.el.toggleAttribute("data-narrow", !1), te.el.dataset.show = Wl(), te.el.dataset.status = Gd();
        for (let nn = 0; ; nn++) {
          const sn = [...Array(Math.max(0, It - aa + 1)).keys()].find((Ei) => [...Array(aa).keys()].every((go) => [...Array(Qo).keys()].every((Ls) => !Jt.has(nn + Ls + "," + (Ei + go)))));
          if (sn != null) {
            [...Array(aa).keys()].forEach((Ei) => [...Array(Qo).keys()].forEach((go) => Jt.add(nn + go + "," + (sn + Ei)))), ue.push({ it: te, r: nn, c: sn, sc: aa, sr: Qo });
            break;
          }
        }
      });
      const fe = Math.max(0, ...ue.map((te) => te.r + te.sr));
      sa && !a && ue.forEach((te) => {
        for (; te.r + te.sr < fe && !Jt.has(te.r + te.sr + "," + te.c) && te.sc === 1; )
          Jt.add(te.r + te.sr + "," + te.c), te.sr++;
      }), ue.forEach((te) => {
        te.it.el.dataset.rows = Math.min(5, te.sr * mt.rows), Object.assign(te.it.el.style, { width: te.sc * Ie + (te.sc - 1) * c + "px", height: te.sr * he + (te.sr - 1) * c + "px" });
      });
      const Qt = [...Array(fe)].map(() => he), Ce = [];
      let Fa = Fp(bt);
      return Qt.forEach((te, Bo) => {
        Ce[Bo] = Fa, Fa += te + c;
      }), { h: Fa - (fe ? c : 0), places: ue.map((te) => ({ it: te.it, x: te.c * (Ie + c), y: Ce[te.r], w: te.sc * Ie + (te.sc - 1) * c, h: Qt.slice(te.r, te.r + te.sr).reduce((Bo, kr) => Bo + kr, 0) + (te.sr - 1) * c })) };
    }, fc = new Map([...O.querySelectorAll(":scope > .hcFloor")].map((bt) => [bt.dataset.floor, bt])), mc = new Map([...O.querySelectorAll(":scope > .hcFloorBox")].map((bt) => [bt.dataset.floor, bt])), Wp = [], i0 = (bt, It, Ie, Jt) => {
      if (!bt.name) return;
      let ue = fc.get(bt.id);
      fc.delete(bt.id), ue || (ue = Object.assign(document.createElement("div"), { className: "hcFloor" }), ue.dataset.floor = bt.id, O.appendChild(ue)), ue.dataset.sig !== bt.name && (ue.dataset.sig = bt.name, ue.innerHTML = '<h2 class="hcFloorName">' + W(bt.name) + "</h2>"), Object.assign(ue.style, { left: It + "px", top: Ie + "px", width: Jt + "px" }), Wp.push(ue);
    }, s0 = (bt, It, Ie, Jt, ue) => {
      let fe = mc.get(bt.id);
      mc.delete(bt.id), fe || (fe = Object.assign(document.createElement("div"), { className: "hcFloorBox" }), fe.dataset.floor = bt.id, fe.setAttribute("aria-hidden", "true"), O.prepend(fe)), Object.assign(fe.style, { left: It + "px", top: Ie + "px", width: Jt + "px", height: ue + "px" });
    }, l0 = (bt) => parseFloat(getComputedStyle(bt.cards[0].el).paddingLeft) || 0, gc = (bt, It, Ie, Jt, ue = 0) => {
      i0(bt, Ie + ue, Jt, (It.w ?? e) - ue), It.places.forEach((fe) => F(fe.it, { x: Ie + fe.x, y: Jt + fe.y, w: fe.w, h: fe.h }));
    };
    if (Ze.length && I.length && !tt && (h += $o.floorTop), Ti) {
      let bt = 0, It = h;
      Ze.forEach((Ie) => {
        const Jt = { ...Di(Ie, 1, re), w: re };
        bt && bt + re > Lt && (h = It + c + $o.floorTop, bt = 0), gc(Ie, Jt, yt + bt, h), It = Math.max(It, h + Jt.h), bt += re + c;
      }), h = It + c;
    } else if (xr) {
      let bt = [{ x0: 0, x1: Lt, t: h }];
      const It = (Jt, ue) => Math.max(...bt.filter((fe) => fe.x1 > Jt && fe.x0 < ue).map((fe) => fe.t)), Ie = (Jt, ue, fe) => {
        const Qt = [];
        bt.forEach((Ce) => {
          Ce.x1 <= Jt || Ce.x0 >= ue ? Qt.push(Ce) : (Ce.x0 < Jt && Qt.push({ x0: Ce.x0, x1: Jt, t: Ce.t }), Ce.x1 > ue && Qt.push({ x0: ue, x1: Ce.x1, t: Ce.t }));
        }), Qt.push({ x0: Jt, x1: ue, t: fe }), bt = Qt.sort((Ce, Fa) => Ce.x0 - Fa.x0);
      };
      Ze.forEach((Jt) => {
        const ue = Jt.cards.length + (Eo && Jt.cards.length > 1 ? 3 : 0);
        let fe = a ? 2 : Math.min(be, Math.max(Eo && Jt.cards.length > 1 ? 2 : 1, ue <= 3 ? ue : Math.ceil(ue / 2)));
        for (; !a && fe > 1 && fe * re + (fe - 1) * c + 2 * to > Lt; ) fe--;
        let Qt = null;
        for (let aa = fe; aa >= (a ? fe : 1); aa--) {
          const Qo = Math.min(re, Math.floor((Lt - 2 * to - (aa - 1) * c) / aa)), nn = { ...Di(Jt, aa, Qo), w: aa * Qo + (aa - 1) * c }, sn = nn.w + 2 * to, Ei = nn.h + 2 * to;
          bt.map((go) => go.x0).filter((go) => go + sn <= Lt + 0.5).forEach((go) => {
            const Ls = It(go, go + sn);
            (!Qt || Ls < Qt.t - 0.5) && (Qt = { cc: aa, inner: Qo, bw: sn, h: Ei, t: Ls, x: go });
          });
        }
        if (!Qt) {
          const aa = Math.min(re, Lt - 2 * to), Qo = Di(Jt, 1, aa);
          Qt = { cc: 1, inner: aa, bw: aa + 2 * to, h: Qo.h + 2 * to, t: It(0, Lt), x: 0 };
        }
        const Ce = { ...Di(Jt, Qt.cc, Qt.inner), w: Qt.cc * Qt.inner + (Qt.cc - 1) * c }, Fa = Qt.bw, te = Qt.h, Bo = Qt.x, kr = Qt.t;
        s0(Jt, yt + Bo, kr, Fa, te), gc(Jt, Ce, yt + Bo + to, kr + to, l0(Jt)), Ie(Bo, Math.min(Lt, Bo + Fa + c), kr + te + c);
      }), h = Math.max(...bt.map((Jt) => Jt.t));
    } else {
      const bt = (It) => {
        var fe;
        if (!((fe = _t.home) != null && fe.fitTogether) || a) return be;
        const Ie = tt ? ot - c - h : null, Jt = (Qt) => {
          const Ce = It.cards.length + (Eo && It.cards.length > 1 && Qt >= 2 ? 3 : 0), Fa = Math.ceil(Ce / Qt);
          return { holes: Fa * Qt - Ce, rows: Fa, h: Fp(It) + Fa * he + (Fa - 1) * c, w: Qt * re + (Qt - 1) * c };
        }, ue = (Qt) => Qt.holes === 0 || sa && Qt.holes === 1 && Qt.rows > 1;
        for (let Qt = 1; Qt <= be; Qt++) {
          const Ce = Jt(Qt);
          if (ue(Ce) && Ce.h <= (Ie ?? Ce.w)) return Qt;
        }
        for (let Qt = 1; Qt <= be; Qt++) {
          const Ce = Jt(Qt);
          if (Ce.h <= (Ie ?? Ce.w)) return Qt;
        }
        return be;
      };
      Ze.forEach((It, Ie) => {
        Ie && (h += $o.floorTop);
        const Jt = Di(It, bt(It), re);
        gc(It, { ...Jt, w: Lt }, yt, h), h += Jt.h + c;
      });
    }
    tt && (h = Math.max(h, ot)), fc.forEach((bt) => bt.remove()), mc.forEach((bt) => bt.remove()), Be != null && Be.on || kl(null), O.style.height = Math.max(0, h - c) + "px", wl([..._.map((bt) => bt.el), ...I.map((bt) => bt.el), ...Wp, ...Ze.flatMap((bt) => bt.cards.map((It) => It.el))]), Sl(!1), t.forEach((bt) => [...bt.el.children].forEach((It) => It.toggleAttribute("inert", Lo)));
    const bc = O.querySelector(".tfDash-favs>.activityRows");
    bc && (bc.classList.toggle("hcFadeList", !y), Rd(bc)), requestAnimationFrame(() => u.classList.add("tfBoardReady")), t.forEach((bt) => Ml.observe(bt.el)), Oe();
  }
  const fs = () => {
    ml || (ml = !0, requestAnimationFrame(() => {
      ml = !1, ta();
    }));
  }, Ml = new ResizeObserver(() => {
    ie || fs();
  });
  function qf(t, e, a) {
    const o = a + ge, s = t * a + (t - 1) * ge, c = e * Za - ge, d = ge / 2, f = o / Math.max(1, Math.round(o / (Za / 4))), h = Za / 4, y = 6;
    let _ = "";
    for (let x = 0; x <= t; x++) for (let C = 0; C <= e; C++) {
      const A = x * o - d, I = C * Za - d;
      _ += "M" + (A - y) + " " + I + "H" + (A + y) + "M" + A + " " + (I - y) + "V" + (I + y);
    }
    return '<svg width="' + s + '" height="' + c + '" viewBox="0 0 ' + s + " " + c + '"><defs><pattern id="tfGridDots" patternUnits="userSpaceOnUse" x="' + -d + '" y="' + -d + '" width="' + f.toFixed(3) + '" height="' + h + '"><circle cx="0" cy="0" r="1.4"></circle><circle cx="' + f.toFixed(3) + '" cy="0" r="1.4"></circle><circle cx="0" cy="' + h + '" r="1.4"></circle><circle cx="' + f.toFixed(3) + '" cy="' + h + '" r="1.4"></circle></pattern></defs><rect class="tfGridDots" x="' + -d + '" y="' + -d + '" width="' + (s + ge) + '" height="' + (c + ge) + '" fill="url(#tfGridDots)"></rect><path class="tfGridCross" d="' + _ + '"></path></svg>';
  }
  function Sl(t, e = [], a = /* @__PURE__ */ new Map(), o = 0, s = 1, c = vi) {
    O.querySelectorAll(".tfEditChips").forEach((_) => {
      (!t || !_.closest(".tfBoardItem")) && _.remove();
    }), O.querySelectorAll(".tfFavHides").forEach((_) => _.remove()), O.querySelectorAll(".tfBoardItem").forEach((_) => [..._.children].forEach((x) => {
      x.classList.contains("tfEditChips") || x.toggleAttribute("inert", t);
    }));
    let d = O.querySelector(".tfBoardCells"), f = O.querySelector(".tfBoardLand");
    if (!t)
      return d == null || d.remove(), f == null || f.remove(), Ao(), o;
    const h = hs + Sf;
    if (d || (d = Object.assign(document.createElement("div"), { className: "tfBoardCells" }), d.setAttribute("aria-hidden", "true"), O.prepend(d)), d.style.top = br + "px", d.dataset.size !== s + "x" + h + "x" + c && (d.dataset.size = s + "x" + h + "x" + c, d.innerHTML = qf(s, h, c)), o = Math.max(o, br + h * Za - ge), e.forEach((_) => {
      const x = _.el;
      !x || x.querySelector(":scope > .tfEditChips") || x.insertAdjacentHTML("beforeend", '<div class="tfEditChips"><span class="tfEditGrip" aria-hidden="true">' + Ni + '</span><button class="tfEditChip" type="button" data-board-more="' + W(_.key) + '" aria-label="' + W(Ka(_.key)) + ' options" aria-haspopup="menu">' + db + "</button></div>");
    }), ie && a.has(ie.key)) {
      f || (f = Object.assign(document.createElement("div"), { className: "tfBoardLand" }), O.appendChild(f));
      const _ = a.get(ie.key);
      Object.assign(f.style, { left: _.x + "px", top: _.y + "px", width: _.w + "px", height: _.h + "px" });
    } else f == null || f.remove();
    const y = O.querySelector(".tfDash-favs.tfBoardItem:not(.tfBoardHidden)");
    if (y) {
      const _ = y.getBoundingClientRect();
      y.insertAdjacentHTML("beforeend", '<div class="tfFavHides">' + [...y.querySelectorAll('[data-k^="fav:"]')].map((x) => {
        const C = x.getBoundingClientRect(), A = x.dataset.k.slice(4);
        return '<button class="tfFavHide" type="button" data-fav-hide="' + W(A) + '" aria-label="Hide ' + W(wt(A)) + ' from the dashboard" style="left:' + Math.round(C.right - _.left - 42) + "px;top:" + Math.round(C.top - _.top + (C.height - 32) / 2) + 'px">' + tu + "</button>";
      }).join("") + "</div>");
    }
    return o;
  }
  let _l = "";
  function Cl(t) {
    Ca = t, t || (ie = null, Yo = Zo = !1, Ao()), ta(), t ? (_l = JSON.stringify(_t), On(Xt, "Edit custom dashboard", null)) : _l && JSON.stringify(_t) !== _l && Aa("Changes saved");
  }
  function Vf(t, e) {
    var ae, re, he, be;
    Ao();
    const a = Yr.get(t), { n: o } = vr(O.clientWidth), s = le(), c = s.spans[t] ?? (_a(t) ? 1 : 2);
    if (!a) return;
    const d = a.cols >= o, f = (qt, zt, Ze) => '<button type="button" role="menuitem" data-board-act="' + qt + '"' + (Ze ? " disabled" : "") + ">" + zt + "</button>", h = Object.assign(document.createElement("div"), { className: "tfBoardMenu" });
    h.setAttribute("role", "menu"), h.setAttribute("aria-label", Ka(t) + " options");
    const y = O.querySelector('.tfDashTiles > [data-k="' + CSS.escape(t) + '"]'), _ = Sd(t), x = Ur(t), C = '<div class="tfHeight" role="group" aria-label="Height"><span class="tfHeightLabel" aria-hidden="true">Height</span><div class="tfHeightTabs">' + kd.map((qt, zt) => '<button type="button" role="menuitemradio" aria-checked="' + (zt + 1 === x) + '" aria-label="' + qt + ", " + (zt + 1) + (zt ? " rows" : " row") + '" data-board-act="h:' + (zt + 1) + '"' + (zt < _ ? "" : " disabled") + ">" + qt + "</button>").join("") + "</div></div>", A = _f.includes(t) || _a(t) ? '<div class="tfHeight tfWidth" role="group" aria-label="Width"><span class="tfHeightLabel" aria-hidden="true">Width</span><div class="tfHeightTabs">' + Cf.map((qt, zt) => '<button type="button" role="menuitemradio" aria-checked="' + (zt + 1 === Math.min(c, o)) + '" aria-label="' + qt + ", " + (zt + 1) + (zt ? " columns" : " column") + '" data-board-act="w:' + (zt + 1) + '"' + (zt < o ? "" : " disabled") + ">" + qt + "</button>").join("") + "</div></div>" : "", I = t === "radar" ? '<div class="tfHeight tfSource" role="group" aria-label="Source"><span class="tfHeightLabel" aria-hidden="true">Source</span><div class="tfSourceList">' + Js().map(([qt, zt]) => '<button type="button" role="menuitemradio" aria-checked="' + (qt === oi()) + '" data-board-act="src:' + W(qt) + '">' + W(zt) + "</button>").join("") + "</div></div>" : "", F = _a(t) || t === "areas" && x > 1 ? ((ae = s.opts[t]) == null ? void 0 : ae.show) || "callout" : null, B = F ? '<div class="tfHeight tfWidth tfShow" role="group" aria-label="Show"><span class="tfHeightLabel" aria-hidden="true">Show</span><div class="tfHeightTabs">' + [["callout", "Callout"], ["devices", "Devices"]].map(([qt, zt]) => '<button type="button" role="menuitemradio" aria-checked="' + (qt === F) + '" data-board-act="show:' + qt + '">' + zt + "</button>").join("") + "</div></div>" : "", L = F === "devices" && _a(t) ? ((re = s.opts[t]) == null ? void 0 : re.status) || "off" : null, tt = L ? '<div class="tfHeight tfWidth tfShow" role="group" aria-label="Status"><span class="tfHeightLabel" aria-hidden="true">Status</span><div class="tfHeightTabs">' + [["off", "Off"], ["on", "On"]].map(([qt, zt]) => '<button type="button" role="menuitemradio" aria-checked="' + (qt === L) + '" data-board-act="status:' + qt + '">' + zt + "</button>").join("") + "</div></div>" : "";
    h.innerHTML = C + A + B + tt + I + (t === "energy" ? f("graph", (((he = s.opts.energy) == null ? void 0 : he.graph) || "above") === "above" ? "Graph below" : "Graph above") : "") + f("left", "Move left", d || a.col === 0) + f("right", "Move right", d || a.col + a.cols >= o) + f("up", "Move up", a.row <= 0) + f("down", "Move down") + (y ? f("remove", "Remove") : f("hide", "Hide")), O.appendChild(h);
    const H = O.getBoundingClientRect(), $ = Xt.classList.contains("open") && !ho, ot = h.offsetWidth, yt = 8, Lt = $ ? Math.min(O.clientWidth, Xt.getBoundingClientRect().left - H.left - yt) : O.clientWidth, Wt = a.x + a.w + yt + ot <= Lt, mt = a.x - yt - ot >= 0, Ct = Wt ? a.x + a.w + yt : mt ? a.x - yt - ot : Math.min(a.x + a.w - ot, Lt - ot);
    Object.assign(h.style, { left: Math.max(0, Ct) + "px", top: (Wt || mt ? a.y : a.y + a.h + yt) + "px" }), ua = { key: t, menu: h, opener: e }, (be = h.querySelector("button:not([disabled])")) == null || be.focus();
  }
  function Ao(t) {
    if (!ua) return;
    const { menu: e, opener: a } = ua;
    ua = null, e.remove(), t && (a == null || a.focus());
  }
  const Xr = () => Object.fromEntries([...Yr].map(([t, e]) => [t, { col: e.col, row: e.row }]));
  function jf(t, e) {
    var f, h, y;
    if (e === "remove") {
      Ao(), zf(t);
      return;
    }
    const a = _t, o = le(), s = Xr(), c = s[t] || { col: 0, row: 0 };
    e.startsWith("w:") && (o.spans = { ...o.spans, [t]: e === "w:full" ? "full" : Number(e.slice(2)) }), e.startsWith("h:") && (o.opts = { ...o.opts, [t]: { ...o.opts[t] || {}, h: Number(e.slice(2)), tall: void 0 } }), e.startsWith("status:") && (o.opts = { ...o.opts, [t]: { ...o.opts[t] || {}, status: e.slice(7) } }), e.startsWith("show:") && (o.opts = { ...o.opts, [t]: { ...o.opts[t] || {}, show: e.slice(5) } }), e.startsWith("src:") && (o.opts = { ...o.opts, radar: { ...o.opts.radar || {}, source: e.slice(4) } }), e === "graph" && (o.opts = { ...o.opts, energy: { ...o.opts.energy || {}, graph: (((f = o.opts.energy) == null ? void 0 : f.graph) || "above") === "above" ? "below" : "above" } }), e === "left" && (s[t] = { ...c, col: c.col - 1 }), e === "right" && (s[t] = { ...c, col: c.col + 1 }), e === "up" && (s[t] = { ...c, row: c.row - 1 }), e === "down" && (s[t] = { ...c, row: c.row + 1 }), e === "hide" && (o.hidden = [.../* @__PURE__ */ new Set([...o.hidden, t])]), ["left", "right", "up", "down"].includes(e) && (ie = { key: t, col: s[t].col, row: s[t].row }), Rn(o, s), ie && (ta(), ie = null, Rn(le(), Xr()));
    const d = /^([hw]|show|status):/.test(e) && !Ge() && (ua == null ? void 0 : ua.menu.querySelector('[data-board-act="' + CSS.escape(e) + '"]'));
    if (d) {
      const _ = ua;
      d.parentElement.querySelectorAll("[aria-checked]").forEach((x) => x.setAttribute("aria-checked", String(x === d))), setTimeout(() => {
        ua === _ && Ao();
      }, Fe.tabs.dur);
    } else Ao();
    e === "graph" && (Ba.delete("dash:energy"), Ne()), e.startsWith("src:") && ((h = He == null ? void 0 : He.get("radar")) == null || h.refresh(), Re == null || Re.refresh()), e.startsWith("h:") && t.includes(".") && Ne(), ta(), e !== "hide" ? (y = O.querySelector('[data-board-more="' + CSS.escape(t) + '"]')) == null || y.focus() : Aa(Ka(t) + " hidden", ys(a));
  }
  const Od = (t) => {
    var e;
    return dr.includes(t) && !(((e = _t.dash) == null ? void 0 : e.cells) || {})[t] ? " added" : " put back";
  };
  function Al(t) {
    const e = le(), a = Ka(t) + Od(t);
    Zr({ ...e, hidden: e.hidden.filter((o) => o !== t) }), ta(), Aa(a);
  }
  const ms = () => le().tiles || [...O.querySelectorAll(".tfDashTiles > [data-k]")].map((t) => t.dataset.k).filter((t) => !le().hidden.includes(t));
  function Nd(t, e) {
    const a = le();
    Rn({ ...a, tiles: t, hidden: a.hidden.filter((o) => !o.includes(".")) }, e), Ne(), Oe();
  }
  const Id = (t) => {
    Nd([...ms().filter((e) => e !== t), t], Xr()), Aa(Ka(t) + " added"), Yf(t);
  }, zf = (t) => {
    const e = _t, a = Xr();
    delete a[t], Nd(ms().filter((o) => o !== t), a), Aa(Ka(t) + " removed", ys(e));
  };
  let Ll = 0;
  function Aa(t, e = null, a = null) {
    var f;
    const o = l("toast");
    if (!o) return;
    if (A1(o, t), e) {
      const h = Object.assign(document.createElement("button"), { type: "button", className: "toastAction", textContent: "Undo" });
      h.addEventListener("click", () => {
        clearTimeout(Ll), o.classList.remove("show", "withAction"), e();
      }), o.appendChild(h);
    }
    const s = u.getBoundingClientRect(), c = (f = r.querySelector(".bottomNav")) == null ? void 0 : f.getBoundingClientRect(), d = Xt.classList.contains("open") && !ho ? Math.min(s.right, Xt.getBoundingClientRect().left) : s.right;
    o.style.left = (s.left + d) / 2 + "px", o.style.bottom = (c != null && c.height ? window.innerHeight - c.top + 12 : 26) + "px", o.classList.add("tfToast", "show"), o.classList.toggle("withAction", !!e), L1(o), clearTimeout(Ll), Ll = setTimeout(() => o.classList.remove("show", "withAction"), a ?? (e ? 5e3 : Fe.confirm.stay));
  }
  const Gf = 700, $f = 1e3, La = Object.assign(document.createElement("div"), { className: "tfTooltip", hidden: !0 });
  La.setAttribute("role", "tooltip"), La.setAttribute("aria-hidden", "true"), u.appendChild(La);
  let yi = null, xi = 0, Jr = 0, Fd = -1 / 0;
  const Tl = (t) => {
    if (t.nodeType !== 1) return !1;
    const e = getComputedStyle(t);
    return e.textOverflow === "ellipsis" && t.scrollWidth > t.clientWidth + 1 || e.webkitLineClamp !== "none" && t.scrollHeight > t.clientHeight + 1;
  }, Uf = (t) => {
    for (let e = t; e && e !== u; e = e.parentElement) if (Tl(e)) return e;
    return null;
  };
  function gs(t, e) {
    clearTimeout(xi), clearTimeout(Jr);
    const a = () => {
      if (!t.isConnected) return;
      yi = t, La.textContent = e, La.hidden = !1;
      const o = t.getBoundingClientRect(), s = La.getBoundingClientRect(), c = o.top - s.height - 8 >= 8 ? o.top - s.height - 8 : o.bottom + 8;
      La.style.left = Math.max(8, Math.min(window.innerWidth - s.width - 8, o.left + o.width / 2 - s.width / 2)) + "px", La.style.top = c + "px";
    };
    !La.hidden || performance.now() - Fd < $f ? a() : xi = setTimeout(a, Gf);
  }
  function bs() {
    clearTimeout(xi), clearTimeout(Jr), La.hidden || (Fd = performance.now()), La.hidden = !0, yi = null;
  }
  r.addEventListener("pointerover", (t) => {
    var o, s;
    if (t.pointerType === "touch") return;
    if (La.contains(t.target)) {
      clearTimeout(Jr);
      return;
    }
    const e = (s = (o = t.target).closest) == null ? void 0 : s.call(o, ".tfAreaPick");
    if (e) {
      e !== yi ? gs(e, e.getAttribute("aria-label")) : clearTimeout(Jr);
      return;
    }
    const a = Uf(t.target);
    if (a && oe.names === "scroll" && a.matches(vs)) {
      Dl(a);
      return;
    }
    if (a) {
      a !== yi ? gs(a, a.textContent.trim()) : clearTimeout(Jr);
      return;
    }
    clearTimeout(xi), clearTimeout(Jr), Jr = setTimeout(bs, 120);
  }), r.addEventListener("focusin", (t) => {
    var o;
    const e = t.target;
    if (!((o = e.matches) != null && o.call(e, ":focus-visible"))) return;
    if (e.classList.contains("tfAreaPick")) {
      gs(e, e.getAttribute("aria-label"));
      return;
    }
    let a = [e, ...e.querySelectorAll("*")].filter(Tl);
    oe.names === "scroll" && (a.filter((s) => s.matches(vs)).forEach(Dl), a = a.filter((s) => !s.matches(vs))), a.length && gs(e, a.map((s) => s.textContent.trim()).join(" · "));
  }), r.addEventListener("focusout", (t) => {
    t.target === yi && bs();
  }), r.addEventListener("keydown", (t) => {
    t.key === "Escape" && !La.hidden && (t.stopPropagation(), bs());
  }, !0), window.addEventListener("scroll", () => {
    (!La.hidden || xi) && bs();
  }, { capture: !0, passive: !0 });
  const vs = ".activityRowName,.activityRowMeta", ws = /* @__PURE__ */ new WeakSet();
  function Dl(t) {
    var a;
    if (oe.names !== "scroll" || ws.has(t) || t.closest("[inert]") || (a = window.matchMedia) != null && a.call(window, "(prefers-reduced-motion: reduce)").matches) return;
    ws.add(t);
    const e = () => Promise.all([t.closest(".hcAreaPanel"), t.closest(".panelExpanded")].filter(Boolean).flatMap((o) => o.getAnimations()).map((o) => o.finished.catch(() => {
    })));
    setTimeout(async () => {
      await e();
      const o = t.isConnected && !t.closest("[inert]") ? t.scrollWidth - t.clientWidth : 0;
      if (o < 2) {
        ws.delete(t);
        return;
      }
      const s = o / 30 * 1e3, c = s + 1e3 + s;
      t.style.textOverflow = "clip";
      const d = t.animate([
        { textIndent: "0px", offset: 0, easing: "ease-in-out" },
        { textIndent: -o + "px", offset: s / c },
        { textIndent: -o + "px", offset: (1e3 + s) / c, easing: "ease-in-out" },
        { textIndent: "0px", offset: 1 }
      ], { duration: c });
      d.onfinish = d.oncancel = () => {
        t.style.textOverflow = "", ws.delete(t);
      };
    }, 600);
  }
  const Wd = new IntersectionObserver((t) => t.forEach((e) => {
    e.isIntersecting && !e.target.closest("[inert]") && (Wd.unobserve(e.target), Dl(e.target));
  }), { threshold: 1 });
  let El = !1;
  new MutationObserver(() => {
    El || oe.names !== "scroll" || (El = !0, setTimeout(() => {
      El = !1, r.querySelectorAll(vs).forEach((t) => {
        !t.dataset.glided && Tl(t) && (t.dataset.glided = "1", Wd.observe(t));
      });
    }, 300));
  }).observe(r, { childList: !0, subtree: !0 });
  const ys = (t) => () => {
    _t = t, za(), Ne(), ta(), Oe();
  };
  function Yf(t) {
    const e = () => O.querySelector('.tfDashTiles > [data-k="' + CSS.escape(t) + '"]');
    setTimeout(() => {
      var d;
      const a = e();
      if (!a) return;
      const o = (d = window.matchMedia) == null ? void 0 : d.call(window, "(prefers-reduced-motion: reduce)").matches, s = a.getBoundingClientRect();
      (s.top < 0 || s.bottom > window.innerHeight) && a.scrollIntoView({ behavior: o ? "auto" : "smooth", block: "center" });
      const c = (f) => "0 0 0 4px color-mix(in srgb,var(--primary) " + f + "%,transparent),0 0 24px color-mix(in srgb,var(--primary) " + f + "%,transparent)";
      a.animate([{ boxShadow: c(55) }, { boxShadow: c(0) }], { duration: 1500, easing: o ? "steps(1, end)" : "ease-out" });
    }, Zf(t) ? 260 : 0);
  }
  function Zf(t) {
    const e = Yr.get(t);
    if (!e || !Xt.classList.contains("open") || ho) return !1;
    const { n: a, w: o } = vr(O.clientWidth), s = Xt.getBoundingClientRect().left - O.getBoundingClientRect().left, c = (h) => h * (o + ge) + e.cols * o + (e.cols - 1) * ge <= s;
    if (c(e.col)) return !1;
    const d = /* @__PURE__ */ new Set();
    Yr.forEach((h, y) => {
      if (y !== t) for (let _ = h.row; _ < h.row + h.rows; _++) for (let x = h.col; x < h.col + h.cols; x++) d.add(x + "," + _);
    });
    const f = (h, y) => {
      for (let _ = y; _ < y + e.rows; _++) for (let x = h; x < h + e.cols; x++) if (d.has(x + "," + _)) return !1;
      return !0;
    };
    for (let h = 0; h <= hs; h++) for (let y = 0; y + e.cols <= a && c(y); y++)
      if (f(y, h))
        return Rn(le(), { ...Xr(), [t]: { col: y, row: h } }), ta(), !0;
    return !1;
  }
  const qd = /^(light|switch|cover|climate|fan|lock|valve|media_player|humidifier|vacuum|scene|script|alarm_control_panel|water_heater|input_boolean)\./, Vd = [["page", "Page"], ["cards", "Cards"], ["areas", "Areas"], ["favs", "Favourites"]];
  let Hn = "page";
  const Kf = (t, e) => '<section class="hcRowsCard hcTrayList">' + t.map(([a, o]) => '<button class="hcRow hcConfigRow" type="button" ' + e + '="' + a + '"><span class="hcRowText"><span class="hcRowName">' + W(o) + '</span></span><span class="hcRowEnd">' + zc + "</span></button>").join("") + "</section>", On = (t, e, a, o) => {
    t.classList.toggle("hcTrayIn", !!a), t.querySelector(".tfTrayHead .activityTitle").textContent = a ? o : e, t.querySelector(".tfTrayInner").scrollTop = 0;
  }, Xf = '<button class="back hcTrayBack" type="button" data-tray-back aria-label="Back">' + Nc + "</button>", Jf = (t) => t.matches('[data-tray="welcome"],[data-tray="phone"]') ? "page" : t.querySelector("[data-room-add]") ? "areas" : t.querySelector('[data-tray="favs"]') ? "favs" : "cards";
  function Bl(t = !1) {
    const e = Xt.querySelector(".tfTrayInner"), a = Xt.querySelector(".hcTrayTabs"), o = a.querySelector(".rubberIndicator");
    let s = !0;
    e.querySelectorAll(":scope>.tfTraySection").forEach((d) => {
      d.hidden = Jf(d) !== Hn, d.classList.toggle("hcFirst", !d.hidden && s), d.hidden || (s = !1);
    }), a.querySelectorAll("[data-tray-tab]").forEach((d) => {
      const f = d.dataset.trayTab === Hn;
      d.classList.toggle("active", f), d.setAttribute("aria-selected", String(f));
    });
    const c = a.querySelector(".tab.active");
    c != null && c.offsetWidth && (o.style.transition = "none", t ? Ii(o, o.offsetLeft, o.offsetWidth, c.offsetLeft, c.offsetWidth) : (o.style.left = c.offsetLeft + "px", o.style.width = c.offsetWidth + "px"));
  }
  const Xt = Object.assign(document.createElement("aside"), { className: "tfEditTray" });
  Xt.setAttribute("aria-label", "Edit custom dashboard"), Xt.innerHTML = '<button class="tfTrayTuck" type="button" data-tray-tuck></button><div class="tfTrayInner"><div class="tfTrayHead"><div class="activityTitle">Edit custom dashboard</div><button class="pill" type="button" data-tray-done>Done</button></div><div class="tabs rubberTabs hcTrayTabs" role="tablist" aria-label="Edit custom dashboard"><div class="rubberIndicator" aria-hidden="true"></div>' + Vd.map(([t, e], a) => '<button class="tab segBtn' + (a ? "" : " active") + '" type="button" role="tab" aria-selected="' + !a + '" data-tray-tab="' + t + '">' + e + "</button>").join("") + '</div><section class="tfTraySection" data-tray="welcome"></section><section class="tfTraySection" data-tray="cards"></section><section class="tfTraySection" data-tray="weather"></section><section class="tfTraySection"><div class="sectionLabel">Tiles</div><p class="tfTrayNote">Remove a tile from its ⋯.</p><button class="pill tfTrayAdd hcAddBtn" type="button" data-tile-add aria-expanded="false">' + Is + '<span>Add tile</span></button><div class="tfTrayPick" data-pick="tiles" hidden><input class="addInput" type="search" placeholder="Search devices" aria-label="Search devices" autocomplete="off" data-tile-search><ul class="tfTrayList" data-tray="tilepick"></ul></div></section><section class="tfTraySection"><div class="sectionLabel">Areas</div><p class="tfTrayNote">Which areas the Areas card shows. Drag to change their order, here and on Home.</p><button class="pill tfTrayAdd hcAddBtn" type="button" data-room-add aria-expanded="false">' + Is + '<span>Add area</span></button><ul class="tfTrayList" data-tray="roompick" hidden></ul><ul class="tfTrayList hcHeList" data-tray="areas"></ul></section><section class="tfTraySection" data-tray="phone"></section><section class="tfTraySection"><div class="sectionLabel">Favourites</div><ul class="tfTrayList" data-tray="favs"></ul><button class="pill tfTrayAdd hcAddBtn" type="button" data-fav-add aria-expanded="false">' + Is + '<span>Add favourite</span></button><div class="tfTrayPick" data-pick="favs" hidden><input class="addInput" type="search" placeholder="Search devices" aria-label="Search devices" autocomplete="off" data-fav-search><ul class="tfTrayList" data-tray="pick"></ul></div><div class="toggleRow tfTraySuggest" data-tray="favtitle"></div><div class="toggleRow tfTraySuggest" data-tray="suggest"></div></section></div>', u.appendChild(Xt);
  let ho = !1, Yo = !1, Zo = !1, ki = !1, fa = null, Ko = !1;
  const Pl = {}, uo = (t, e) => {
    if (Pl[t] === e) return;
    Pl[t] = e;
    const a = Xt.querySelector('[data-tray="' + t + '"]');
    a.innerHTML = e, Ga(a);
  }, Rl = (t, e) => '<span class="tfTrayName"><span class="activityRowName">' + W(wt(t)) + '</span><span class="activityRowMeta">' + W(e) + "</span></span>", Qf = (t, e, a) => '<li class="tfTrayFav' + (e ? " off" : "") + '" data-tray-fav="' + W(t) + '"><span class="tfTrayGrip" aria-hidden="true">' + Ni + '</span><span class="tfIcon"' + ke(t, $a(t)) + "></span>" + Rl(t, e ? "Hidden" + (Se.get(t) ? " · " + Se.get(t) : "") : Se.get(t) || qe(t)) + '<button class="tfTrayBtn" type="button" data-fav-eye="' + W(t) + '" aria-pressed="' + !e + '" aria-label="' + (e ? "Show " : "Hide ") + W(wt(t)) + ' on the dashboard">' + (e ? tu : pb) + "</button>" + (a ? '<button class="tfTrayBtn" type="button" data-fav-remove="' + W(t) + '" aria-label="Remove ' + W(wt(t)) + ' from favourites">' + Vc + "</button>" : "<span></span>") + "</li>";
  function Hl(t, e, a, o) {
    const s = t.trim().toLowerCase().split(/\s+/).filter(Boolean);
    return Object.keys(M).filter((d) => e(d) && !a.has(d) && M[d].state !== "unavailable").filter((d) => {
      const f = (wt(d) + " " + (Se.get(d) || "") + " " + d).toLowerCase();
      return s.every((h) => f.includes(h));
    }).sort((d, f) => (Se.get(d) || "~").localeCompare(Se.get(f) || "~") || wt(d).localeCompare(wt(f))).slice(0, 40).map((d) => '<li><button class="tfTrayPickItem" type="button" ' + o + '="' + W(d) + '"><span class="tfIcon"' + ke(d, $a(d)) + "></span>" + Rl(d, Se.get(d) || "—") + "</button></li>").join("") || '<li class="tfTrayNote">Nothing matches.</li>';
  }
  const tm = "https://www.home-assistant.io/dashboards/", jd = {
    welcome: ["Welcome message", "<p>Shows a <strong>greeting</strong> above your home's name: good morning, afternoon or evening, then your name.</p>"],
    weather: ["Weather", "<p>The forecast card: now, the next hours in a sentence and the week ahead. Its <strong>Now</strong> opens the Weather page.</p>"],
    energy: ["Energy today", "<p>What your home has used and made today, hour by hour, with <strong>Electricity</strong>, <strong>Solar</strong>, <strong>Gas</strong> and <strong>Water</strong> under it. From your Energy dashboard.</p>"],
    favs: ["Favourite entities", "<p>The devices you use most, at the top of Home.</p><ul><li><strong>Drag</strong> one to change the order</li><li>Press <strong>×</strong> to take it off</li></ul>"],
    suggest: ["Suggested entities", "<p>Fills Favourites with devices you often use, after your own. They change as you use your home.</p>"],
    sums: ["Summaries", "<p>Each summary sums up one kind of thing across your home, like <strong>Lights</strong>: how many are on.</p><ul><li>Switch one off to hide it</li><li><strong>Drag</strong> one to change the order</li></ul>"]
  }, _e = Object.assign(document.createElement("aside"), { className: "tfEditTray hcHomeTray" });
  _e.setAttribute("aria-label", "Edit Home page"), _e.toggleAttribute("inert", !0);
  let Lo = !1, Xa = !1, Ol = "", Nl = null, Nn = "page";
  function Il(t, e) {
    const a = _e.querySelector(".hcTrayTabs"), o = a == null ? void 0 : a.querySelector(".rubberIndicator"), s = a == null ? void 0 : a.querySelector(".tab.active");
    if (!(s != null && s.offsetWidth)) {
      requestAnimationFrame(() => {
        var c;
        return ((c = _e.querySelector(".hcTrayTabs .tab.active")) == null ? void 0 : c.offsetWidth) && Il(t, e);
      });
      return;
    }
    o.style.transition = "none", t && e ? Ii(o, e.left, e.width, s.offsetLeft, s.offsetWidth) : (o.style.left = s.offsetLeft + "px", o.style.width = s.offsetWidth + "px");
  }
  const Qr = (t) => '<button class="hcInfoBtn" type="button" data-info="' + t + '" aria-expanded="false" aria-label="About ' + W(jd[t][0]) + '">' + jc + "</button>", Ia = (t, e, a) => '<button class="switch' + (t ? " on" : "") + '" type="button" role="switch" aria-checked="' + t + '" aria-label="' + W(e) + '" ' + a + "></button>", Fl = (t) => '<button class="tfTrayBtn hcHeGrip" type="button" data-he-grip aria-label="Move ' + W(t) + '. Use the up and down arrows">' + Ni + "</button>", zd = () => {
    var t;
    return ((t = _t.home) == null ? void 0 : t.sumsWidth) === "fit";
  }, Wl = () => {
    var t;
    return ((t = _t.home) == null ? void 0 : t.areaShow) || "callout";
  }, Gd = () => {
    var t;
    return ((t = _t.home) == null ? void 0 : t.areaStatus) || "off";
  }, xs = () => {
    var t;
    return ((t = _t.home) == null ? void 0 : t.favsAs) === "strip";
  }, tn = (t, e, a, o) => '<div class="hcHeLine hcHeChoiceLine"><span class="activityRowName">' + t + '</span><div class="themeChoice hcHeChoice" role="group" aria-label="' + W(t) + '">' + o.map(([s, c]) => '<button class="wxLayoutBtn" type="button" ' + e + '="' + s + '" aria-pressed="' + (a === s) + '">' + c + "</button>").join("") + "</div></div>", $d = () => ds(!0).filter((t) => Hi[t.key]).map((t) => t.key);
  function en() {
    var h, y, _, x, C, A, I;
    if (!Lo) return;
    const t = ia(), e = (F) => '<li class="hcHeRow" data-he-id="' + W(F) + '">' + Fl(wt(F)) + '<span class="tfIcon"' + ke(F, $a(F)) + "></span>" + Rl(F, Se.get(F) || qe(F)) + '<button class="tfTrayBtn" type="button" data-he-remove="' + W(F) + '" aria-label="Take ' + W(wt(F)) + ' off Favourites">' + Vc + "</button></li>", a = (F) => {
      const B = Hi[F];
      return '<li class="hcHeRow hcHeSum" data-he-id="' + W(F) + '"' + (B.colour && Nr(B.colour) ? ' style="' + Nr(B.colour).slice(1) + '"' : "") + ">" + Fl(B.name) + '<span class="tfIcon"' + ke("", B.icon, B.name) + '></span><span class="activityRowName">' + W(B.name) + "</span>" + Ia(il(F), B.name, 'data-he-sum="' + W(F) + '"') + "</li>";
    }, o = ((h = _e.querySelector("[data-he-search]")) == null ? void 0 : h.value) || "", s = [["page", "Page"], ["favs", "Favourites"], ["sums", "Summaries"], ["areas", "Areas"]], c = new Set(((y = _t.home) == null ? void 0 : y.areasOff) || []), d = (F) => '<li class="hcHeRow" data-he-id="' + W(F.id) + '">' + Fl(F.name) + '<span class="tfIcon"><span class="tfAreaGlyph"' + ke("area:" + F.id, F.icon || "mdi:texture-box", F.name) + '></span></span><span class="activityRowName">' + W(F.name) + "</span>" + Ia(!c.has(F.id), "Show " + F.name + " on Home", 'data-he-area="' + W(F.id) + '"') + "</li>", f = {
      page: '<div class="hcHeLine"><span class="activityRowName">Welcome message</span>' + Qr("welcome") + Ia(fl(), "Welcome message", "data-he-welcome") + "</div>" + // the weather card and Energy today, where the house has them
      (gi() ? '<div class="hcHeLine"><span class="activityRowName">Weather</span>' + Qr("weather") + Ia(!!((_ = _t.home) != null && _.weather), "Weather", 'data-he-card="weather"') + "</div>" : "") + (po != null && po.length ? '<div class="hcHeLine"><span class="activityRowName">Energy today</span>' + Qr("energy") + Ia(!!((x = _t.home) != null && x.energy), "Energy today", 'data-he-card="energy"') + "</div>" : "") + tn("Cards", "data-he-cards-as", Bd(), [["stacked", "Stacked"], ["rows", "Rows"]]) + '<hr class="hcHeRule"><div class="hcHeLine"><span class="activityRowName">Group by floor</span>' + Ia(Uo("byFloor"), "Group by floor", 'data-he-flag="byFloor"') + "</div>" + tn("Layout", "data-he-area-layout", xl(), [["rows", "Rows"], ["columns", "Columns"], ["bento", "Bento"]]) + (xl() === "bento" ? '<div class="hcHeLine"><span class="activityRowName">Floors as boxes</span>' + Ia(Uo("bentoBoxes"), "Floors as boxes", 'data-he-flag="bentoBoxes"') + '</div><div class="hcHeLine"><span class="activityRowName">Mixed sizes</span>' + Ia(Uo("bentoMixed"), "Mixed sizes", 'data-he-flag="bentoMixed"') + "</div>" : "") + tn("Area cards", "data-he-area-size", Ed(), [["s", "Small"], ["m", "Medium"], ["l", "Large"]]) + // the areas' callout (the big reading) or their devices' icons in its place, and then their reading as a status
      // under the name, as the custom dashboard's ⋯ has them (Matt, 8 Dec)
      tn("Show", "data-he-area-show", Wl(), [["callout", "Callout"], ["devices", "Devices"]]) + (Wl() === "devices" ? tn("Status", "data-he-area-status", Gd(), [["off", "Off"], ["on", "On"]]) : "") + // Fit together (Matt, 17 Nov): the areas as a neat block, not spread over every column that fits
      '<div class="hcHeLine"><span class="activityRowName">Fit together</span>' + Ia(!!((C = _t.home) != null && C.fitTogether), "Fit together", "data-he-fit") + "</div>",
      favs: '<div class="hcHeLine"><span class="activityRowName">Show favourites</span>' + Ia(((A = _t.home) == null ? void 0 : A.favs) !== !1, "Show favourites", 'data-he-card="favs"') + '</div><hr class="hcHeRule"><div class="hcHeLabel"><span class="activityRowName">Favourite entities</span>' + Qr("favs") + "</div>" + tn("Show as", "data-he-favs-as", xs() ? "strip" : "card", [["card", "Card"], ["strip", "Strip"]]) + (xs() ? "" : '<div class="hcHeLine"><span class="activityRowName">Title</span>' + Ia(Uo("favsTitle"), "Title", 'data-he-flag="favsTitle"') + "</div>") + '<ul class="tfTrayList hcHeList" data-he-list="favs">' + (t.map(e).join("") || '<li class="tfTrayNote">No favourites yet.</li>') + '</ul><button class="pill tfTrayAdd hcAddBtn" type="button" data-he-add aria-expanded="' + Xa + '">' + Is + '<span>Add favourite</span></button><div class="tfTrayPick" data-he-pick' + (Xa ? "" : " hidden") + '><input class="addInput" type="search" placeholder="Search devices" aria-label="Search devices" autocomplete="off" data-he-search value="' + W(o) + '"><ul class="tfTrayList">' + (Xa ? Hl(o, (F) => qd.test(F), new Set(t), "data-he-pick-id") : "") + '</ul></div><hr class="hcHeRule"><div class="hcHeLine"><span class="activityRowName">Suggested entities</span>' + Qr("suggest") + Ia(Bn(), "Suggested entities", "data-he-suggest") + "</div>",
      sums: '<div class="hcHeLine"><span class="activityRowName">Show summaries</span>' + Qr("sums") + Ia(((I = _t.home) == null ? void 0 : I.sums) !== !1, "Show summaries", 'data-he-card="sums"') + "</div>" + tn("Width", "data-he-sums-width", zd() ? "fit" : "match", [["match", "Match the cards"], ["fit", "Fit the summaries"]]) + '<hr class="hcHeRule"><ul class="tfTrayList hcHeList" data-he-list="sums">' + $d().map(a).join("") + "</ul>",
      areas: '<p class="tfTrayNote">Which areas show on Home. Drag to change their order, here and on the custom dashboard.</p><ul class="tfTrayList hcHeList" data-he-list="areas">' + gl().map(d).join("") + "</ul>"
    };
    _e.querySelector("[data-he-body]").innerHTML = // the note about the areas page first (Matt, 12 Nov: "to the top of the rollover"), as Home Assistant's dialog has it
    '<p class="tfTrayNote hcHeAreasNote">You can rearrange your floors and areas in the order that best represents your house on the <button type="button" class="hcHeLink" data-path="/config/areas/dashboard">areas page</button>.</p><div class="tabs rubberTabs hcTrayTabs" role="tablist" aria-label="Edit Home page"><div class="rubberIndicator" aria-hidden="true"></div>' + s.map(([F, B]) => '<button class="tab segBtn' + (F === Nn ? " active" : "") + '" type="button" role="tab" aria-selected="' + (F === Nn) + '" data-he-tab="' + F + '">' + B + "</button>").join("") + "</div>" + Kf(s, "data-he-go") + '<div class="hcHeTabBody" role="tabpanel">' + f[Nn] + "</div>", Il(!1), Ga(_e);
  }
  const In = (t) => {
    _t = { ..._t, ...t }, za(), Ne(), en();
  }, ma = (t) => In({ home: { ..._t.home || {}, ...t } });
  function ql(t) {
    an(), Lo = t, Xa = !1, _e.classList.toggle("open", t), _e.toggleAttribute("inert", !t), u.classList.toggle("hcHomeEditing", t), m && O && ta();
    const e = l("dashEditNav"), a = _e.querySelector(".tfTrayHead");
    e && t && (Nl = e.parentElement, a.appendChild(e)), e && !t && Nl && Nl.appendChild(e), e && (e.classList.toggle("active", t), e.setAttribute("aria-pressed", String(t)), e.setAttribute("aria-label", t ? "Done editing Home" : "Edit Home page"), e.title = t ? "Done" : "Edit", e.innerHTML = t ? eu : Fs), t ? (Ol = JSON.stringify(_t), en(), On(_e, "Edit Home page", null)) : Ol && JSON.stringify(_t) !== Ol && Aa("Changes saved");
  }
  _e.innerHTML = '<div class="tfTrayInner"><div class="tfTrayHead">' + Xf + '<div class="activityTitle">Edit Home page</div></div><div class="hcHeBody" data-he-body></div></div>', u.appendChild(_e);
  let Xo = null;
  const fo = Object.assign(document.createElement("div"), { className: "card hcInfoPop", hidden: !0 });
  fo.setAttribute("role", "dialog"), u.appendChild(fo);
  function an() {
    Xo && (Xo.setAttribute("aria-expanded", "false"), Xo = null, fo.hidden = !0);
  }
  function Ud(t) {
    const e = Xo;
    if (an(), e === t) return;
    const [a, o] = jd[t.dataset.info];
    fo.setAttribute("aria-label", a), fo.innerHTML = '<div class="hcInfoTitle">' + W(a) + '</div><div class="hcInfoText">' + o + '</div><a class="hcInfoMore" href="' + tm + '" target="_blank" rel="noopener">Learn more</a>', fo.hidden = !1, Xo = t, t.setAttribute("aria-expanded", "true");
    const s = t.getBoundingClientRect(), c = fo.offsetWidth, d = fo.offsetHeight;
    fo.style.left = Math.max(8, Math.min(innerWidth - c - 8, s.left + s.width / 2 - c / 2)) + "px", fo.style.top = (s.bottom + 8 + d > innerHeight - 8 ? Math.max(8, s.top - 8 - d) : s.bottom + 8) + "px";
  }
  r.addEventListener("pointerdown", (t) => {
    Xo && !t.composedPath().some((e) => e === fo || e === Xo) && an();
  }, !0), r.addEventListener("keydown", (t) => {
    var e;
    if (t.key === "Escape") {
      if (Xo) {
        t.stopPropagation();
        const a = Xo;
        an(), a.focus();
        return;
      }
      if (Xa) {
        t.stopPropagation(), Xa = !1, en();
        return;
      }
      Lo && (t.stopPropagation(), ql(!1), (e = l("dashEditNav")) == null || e.focus());
    }
  }, !0);
  const em = (t) => t.dataset.heList === "favs" ? ia() : t.dataset.heList === "areas" ? gl().map((e) => e.id) : $d(), Yd = (t, e) => t.dataset.heList === "favs" ? In({ favourites: e }) : t.dataset.heList === "areas" ? (In({ areaOrder: e }), ta()) : ma({ sumOrder: e });
  _e.addEventListener("keydown", (t) => {
    var f;
    const e = t.target.closest("[data-he-grip]");
    if (!e || !["ArrowUp", "ArrowDown"].includes(t.key)) return;
    t.preventDefault();
    const a = e.closest("[data-he-id]"), o = a.parentElement, s = em(o), c = s.indexOf(a.dataset.heId), d = c + (t.key === "ArrowUp" ? -1 : 1);
    d < 0 || d >= s.length || (s.splice(d, 0, s.splice(c, 1)[0]), Yd(o, s), (f = _e.querySelector('[data-he-list="' + o.dataset.heList + '"] [data-he-id="' + CSS.escape(a.dataset.heId) + '"] [data-he-grip]')) == null || f.focus());
  }), _e.addEventListener("pointerdown", (t) => {
    const e = t.target.closest("[data-he-grip]");
    if (!e || t.button !== 0) return;
    const a = e.closest("[data-he-list]"), o = a.dataset.heList;
    Gl(t, e.closest("[data-he-id]"), "heId", (s) => Yd(a, s), (s) => _e.querySelector('[data-he-list="' + o + '"] [data-he-id="' + CSS.escape(s) + '"]'));
  }), _e.addEventListener("input", (t) => {
    if (t.target.matches("[data-he-search]")) {
      const e = t.target.selectionStart;
      en();
      const a = _e.querySelector("[data-he-search]");
      a.focus(), a.setSelectionRange(e, e);
    }
  }), _e.addEventListener("click", (t) => {
    var tt, H, $, ot;
    const e = t.target, a = e.closest("[data-info]");
    if (a) {
      Ud(a);
      return;
    }
    const o = e.closest("[data-he-go]");
    if (o) {
      Nn = o.dataset.heGo, Xa = !1, an(), en(), On(_e, "Edit Home page", Nn, o.textContent);
      return;
    }
    if (e.closest("[data-tray-back]")) {
      an(), On(_e, "Edit Home page", null);
      return;
    }
    const s = e.closest("[data-he-tab]");
    if (s) {
      const yt = _e.querySelector(".hcTrayTabs .rubberIndicator"), Lt = { left: yt.offsetLeft, width: yt.offsetWidth };
      Nn = s.dataset.heTab, Xa = !1, an(), en(), Il(!0, Lt), _e.querySelector(".tfTrayInner").scrollTop = 0;
      return;
    }
    if (e.closest("[data-he-welcome]")) {
      ma({ welcome: !fl() });
      return;
    }
    const c = e.closest("[data-he-card]");
    if (c) {
      const yt = c.dataset.heCard, Lt = ["sums", "favs"].includes(yt) ? ((tt = _t.home) == null ? void 0 : tt[yt]) !== !1 : !!((H = _t.home) != null && H[yt]);
      ma({ [yt]: !Lt });
      return;
    }
    const d = e.closest("[data-he-favs-as]");
    if (d) {
      ma({ favsAs: d.dataset.heFavsAs });
      return;
    }
    const f = e.closest("[data-he-sums-width]");
    if (f) {
      ma({ sumsWidth: f.dataset.heSumsWidth });
      return;
    }
    const h = e.closest("[data-he-area-size]");
    if (h) {
      ma({ areaSize: h.dataset.heAreaSize });
      return;
    }
    const y = e.closest("[data-he-area-show]");
    if (y) {
      ma({ areaShow: y.dataset.heAreaShow });
      return;
    }
    const _ = e.closest("[data-he-area-status]");
    if (_) {
      ma({ areaStatus: _.dataset.heAreaStatus });
      return;
    }
    const x = e.closest("[data-he-area-layout]");
    if (x) {
      ma({ areaLayout: x.dataset.heAreaLayout });
      return;
    }
    if (e.closest("[data-he-fit]")) {
      ma({ fitTogether: !(($ = _t.home) != null && $.fitTogether) });
      return;
    }
    const C = e.closest("[data-he-cards-as]");
    if (C) {
      ma({ cardsAs: C.dataset.heCardsAs });
      return;
    }
    const A = e.closest("[data-he-flag]");
    if (A) {
      const yt = A.dataset.heFlag;
      ma({ [yt]: !Uo(yt) }), yt === "favsTitle" && Ja();
      return;
    }
    if (e.closest("[data-he-suggest]")) {
      In({ suggest: !Bn() });
      return;
    }
    const I = e.closest("[data-he-area]");
    if (I) {
      const yt = new Set(((ot = _t.home) == null ? void 0 : ot.areasOff) || []), Lt = I.dataset.heArea;
      yt.has(Lt) ? yt.delete(Lt) : yt.add(Lt), ma({ areasOff: [...yt] });
      return;
    }
    const F = e.closest("[data-he-sum]");
    if (F) {
      const yt = F.dataset.heSum, Lt = !il(yt), Wt = _t.home || {};
      ma(Xh.includes(yt) ? { shownSums: Lt ? [...Wt.shownSums || [], yt] : (Wt.shownSums || []).filter((mt) => mt !== yt) } : { hiddenSums: Lt ? (Wt.hiddenSums || []).filter((mt) => mt !== yt) : [...Wt.hiddenSums || [], yt] });
      return;
    }
    const B = e.closest("[data-he-remove]");
    if (B) {
      In({ favourites: ia().filter((yt) => yt !== B.dataset.heRemove) });
      return;
    }
    if (e.closest("[data-he-add]")) {
      Xa = !Xa, en(), Xa && _e.querySelector("[data-he-search]").focus({ preventScroll: !0 });
      return;
    }
    const L = e.closest("[data-he-pick-id]");
    L && (Xa = !1, _e.querySelector("[data-he-search]").value = "", In({ favourites: [...ia(), L.dataset.hePickId] }));
  });
  function Oe() {
    var _, x, C;
    const t = Ca && u.classList.contains("tfBoard");
    if (Xt.classList.toggle("open", t), Xt.classList.toggle("tucked", t && ho), Xt.toggleAttribute("inert", !t), t || (Ko = !1), tp(), !t) return;
    const e = Xt.querySelector("[data-tray-tuck]");
    e.innerHTML = ho ? Nc : zc, e.setAttribute("aria-expanded", String(!ho)), e.setAttribute("aria-label", ho ? "Show the edit tray" : "Tuck the edit tray away");
    const a = le().hidden.filter((A) => !Go.includes(A) && Kr().some((I) => I.key === A)), o = (A, I) => '<button class="tfTrayCard" type="button" data-tray-card="' + W(A) + '" aria-label="' + W(Ka(A)) + ": drag it onto the board, or press to " + I + '"><span class="tfTrayGrip" aria-hidden="true">' + Ni + "</span>" + W(Ka(A)) + "</button>", s = a.filter((A) => !Fo.includes(A)), c = Fo.filter((A) => a.includes(A));
    uo("welcome", '<div class="hcHeLine"><span class="activityRowName">Welcome message</span>' + Qr("welcome") + '<button class="switch' + (le().welcome ? " on" : "") + '" type="button" role="switch" aria-checked="' + !!le().welcome + '" aria-label="Welcome message" data-dash-welcome></button></div><div class="hcHeLine"><span class="activityRowName">Show summaries</span><button class="switch' + ((_ = _t.dash) != null && _.sumsOff ? "" : " on") + '" type="button" role="switch" aria-checked="' + !((x = _t.dash) != null && x.sumsOff) + '" aria-label="Show summaries" data-dash-sums></button></div>'), requestAnimationFrame(() => Bl(!1)), uo("cards", '<div class="sectionLabel">Hidden and new cards</div>' + (s.length ? '<div class="tfTrayCards">' + s.map((A) => o(A, "put it back")).join("") + "</div>" : '<p class="tfTrayNote">Cards you hide, and new ones, wait here.</p>')), uo("weather", '<div class="sectionLabel">Weather</div>' + (c.length ? `<p class="tfTrayNote">The Weather page's widgets. Drag one onto the board, or press to add it.</p><div class="tfTrayCards">` + c.map((A) => o(A, "add it")).join("") + "</div>" : '<p class="tfTrayNote">Every weather widget is on the board.</p>')), uo("phone", '<div class="sectionLabel">Phone</div><p class="tfTrayNote">' + (le().phone ? "Phones have an order of their own." : "Phones follow the board's order.") + '</p><button class="pill tfTrayAdd" type="button" data-phone-toggle aria-pressed="' + Ko + '">' + (Ko ? "Hide the phone" : "Show the phone") + "</button>");
    const d = new Set(_t.favHidden || []), f = ia(), h = [...f, ...[...d].filter((A) => !f.includes(A) && M[A])];
    uo("favs", h.map((A) => Qf(A, d.has(A), f.includes(A))).join("") || '<li class="tfTrayNote">No favourites yet.</li>'), Xt.querySelector('[data-pick="tiles"]').hidden = !Zo, Xt.querySelector("[data-tile-add]").setAttribute("aria-expanded", String(Zo)), Zo && uo("tilepick", Hl(Xt.querySelector("[data-tile-search]").value, (A) => Yn.includes(A.split(".")[0]), new Set(ms()), "data-tile-pick")), Xt.querySelector('[data-tray="roompick"]').hidden = !ki, Xt.querySelector("[data-room-add]").setAttribute("aria-expanded", String(ki));
    const y = new Set(((C = _t.dash) == null ? void 0 : C.areasOff) || []);
    if (uo("areas", Oa(Gt).map((A) => '<li class="hcHeRow" data-area-id="' + W(A.id) + '"><button class="tfTrayBtn hcHeGrip" type="button" data-area-grip aria-label="Move ' + W(A.name) + '. Use the up and down arrows">' + Ni + '</button><span class="tfIcon"><span class="tfAreaGlyph"' + ke("area:" + A.id, A.icon || "mdi:texture-box", A.name) + '></span></span><span class="activityRowName">' + W(A.name) + '</span><button class="switch' + (y.has(A.id) ? "" : " on") + '" type="button" role="switch" aria-checked="' + !y.has(A.id) + '" aria-label="Show ' + W(A.name) + ' in the Areas card" data-area-on="' + W(A.id) + '"></button></li>').join("")), ki) {
      const A = new Set(ms());
      uo("roompick", Oa(Gt).filter((I) => !A.has("room:" + I.id)).map((I) => '<li><button class="tfTrayPickItem" type="button" data-room-pick="' + W(I.id) + '"><span class="tfIcon"><span class="tfAreaGlyph"' + ke("area:" + I.id, I.icon || "mdi:texture-box", I.name) + '></span></span><span class="tfTrayName"><span class="activityRowName">' + W(I.name) + "</span></span></button></li>").join("") || '<li class="tfTrayNote">Every area is on the board.</li>');
    }
    Xt.querySelector('[data-pick="favs"]').hidden = !Yo, Xt.querySelector("[data-fav-add]").setAttribute("aria-expanded", String(Yo)), Yo && uo("pick", Hl(Xt.querySelector("[data-fav-search]").value, (A) => qd.test(A), new Set(ia()), "data-fav-pick")), uo("favtitle", '<div><strong>Title</strong><div class="status">Favourites, at the top of the card.</div></div><button class="switch' + (us() ? " on" : "") + '" type="button" role="switch" aria-checked="' + us() + '" data-fav-title aria-label="Title"></button>'), uo("suggest", '<div><strong>Show suggestions</strong><div class="status">Fills the card after your favourites.</div></div><button class="switch' + (Bn() ? " on" : "") + '" type="button" role="switch" aria-checked="' + Bn() + '" data-fav-suggest aria-label="Show suggestions"></button>');
  }
  const on = (t) => {
    _t = { ..._t, ...t }, za(), Ne(), Oe();
  };
  function Zd(t, e) {
    const a = _t, o = new Set(_t.favHidden || []);
    e ? o.delete(t) : o.add(t), on({ favHidden: [...o] }), e ? Aa(wt(t) + " put back") : Aa(wt(t) + " hidden", ys(a));
  }
  const am = (t) => {
    const e = _t;
    on({ favourites: ia().filter((a) => a !== t), favHidden: (_t.favHidden || []).filter((a) => a !== t) }), Aa(wt(t) + " removed from favourites", ys(e));
  }, om = (t) => {
    on({ favourites: [...ia().filter((e) => e !== t), t], favHidden: (_t.favHidden || []).filter((e) => e !== t) }), Aa(wt(t) + " added to favourites");
  };
  Xt.addEventListener("click", (t) => {
    var a, o, s;
    const e = t.target.closest("button");
    if (e) {
      if (e.hasAttribute("data-tray-tab")) {
        Hn = e.dataset.trayTab, Bl(!0), Xt.querySelector(".tfTrayInner").scrollTop = 0;
        return;
      }
      if (e.hasAttribute("data-tray-go")) {
        Hn = e.dataset.trayGo, Bl(!1), On(Xt, "Edit custom dashboard", Hn, Vd.find(([c]) => c === Hn)[1]);
        return;
      }
      if (e.hasAttribute("data-tray-back")) {
        On(Xt, "Edit custom dashboard", null);
        return;
      }
      if (e.hasAttribute("data-tray-done")) Cl(!1);
      else if (e.hasAttribute("data-info")) Ud(e);
      else if (e.hasAttribute("data-dash-sums"))
        Zr({ ...bl(), hidden: bl().hidden.filter((c) => c !== "sums"), sumsOff: !((a = _t.dash) != null && a.sumsOff) }), Ne(), Oe();
      else if (e.hasAttribute("data-dash-welcome")) {
        const c = le();
        Zr({ ...c, welcome: !c.welcome }), Ne(), Oe();
      } else if (e.hasAttribute("data-tray-tuck"))
        ho = !ho, Oe();
      else if (e.hasAttribute("data-phone-toggle"))
        Ko = !Ko, Oe(), Ko && ((o = Ta.querySelector("[data-phone-key]")) == null || o.focus({ preventScroll: !0 }));
      else if (e.dataset.trayCard)
        t.detail === 0 && (Al(e.dataset.trayCard), Oe());
      else if (e.dataset.favEye) Zd(e.dataset.favEye, e.getAttribute("aria-pressed") !== "true");
      else if (e.dataset.favRemove) am(e.dataset.favRemove);
      else if (e.hasAttribute("data-fav-add"))
        Yo = !Yo, Oe(), Yo && Xt.querySelector("[data-fav-search]").focus({ preventScroll: !0 });
      else if (e.dataset.favPick) om(e.dataset.favPick);
      else if (e.hasAttribute("data-tile-add"))
        Zo = !Zo, Oe(), Zo && Xt.querySelector("[data-tile-search]").focus({ preventScroll: !0 });
      else if (e.dataset.tilePick) Id(e.dataset.tilePick);
      else if (e.hasAttribute("data-room-add"))
        ki = !ki, Oe();
      else if (e.dataset.roomPick) Id("room:" + e.dataset.roomPick);
      else if (e.dataset.areaOn) {
        const c = new Set(((s = _t.dash) == null ? void 0 : s.areasOff) || []);
        c.has(e.dataset.areaOn) ? c.delete(e.dataset.areaOn) : c.add(e.dataset.areaOn), Zr({ ...le(), areasOff: [...c] }), Ne(), Oe();
      } else e.hasAttribute("data-fav-suggest") ? on({ suggest: !Bn() }) : e.hasAttribute("data-fav-title") && (on({ favsTitle: !us() }), Ja());
    }
  }), Xt.addEventListener("input", (t) => {
    t.target.matches("[data-fav-search],[data-tile-search]") && Oe();
  });
  const Kd = (t) => {
    _t = { ..._t, areaOrder: t }, za(), Ne(), Oe();
  };
  Xt.addEventListener("keydown", (t) => {
    var d, f, h;
    const e = (f = (d = t.target).closest) == null ? void 0 : f.call(d, "[data-area-grip]");
    if (!e || !["ArrowUp", "ArrowDown"].includes(t.key)) return;
    t.preventDefault();
    const a = e.closest("[data-area-id]").dataset.areaId, o = Oa(Gt).map((y) => y.id), s = o.indexOf(a), c = s + (t.key === "ArrowUp" ? -1 : 1);
    c < 0 || c >= o.length || (o.splice(c, 0, o.splice(s, 1)[0]), Kd(o), (h = Xt.querySelector('[data-area-id="' + CSS.escape(a) + '"] [data-area-grip]')) == null || h.focus());
  }), Xt.addEventListener("pointerdown", (t) => {
    const e = t.target.closest("[data-area-grip]");
    !e || t.button !== 0 || Gl(t, e.closest("[data-area-id]"), "areaId", Kd, (a) => Xt.querySelector('[data-area-id="' + CSS.escape(a) + '"]'));
  });
  const Jo = window.visualViewport, Vl = () => {
    if (!Jo) return;
    const t = Math.max(0, Math.round(window.innerHeight - Jo.height - Jo.offsetTop));
    Xt.style.bottom = t > 40 ? t + "px" : "";
  };
  Jo == null || Jo.addEventListener("resize", Vl), Jo == null || Jo.addEventListener("scroll", Vl), Xt.addEventListener("focusin", (t) => {
    var e, a;
    (a = (e = t.target).matches) != null && a.call(e, "input") && setTimeout(() => {
      Vl(), t.target.scrollIntoView({ block: "center", behavior: "smooth" });
    }, 350);
  }), Xt.addEventListener("keydown", (t) => {
    var a, o;
    const e = !!((o = (a = t.target).closest) != null && o.call(a, '[data-pick="tiles"],[data-tile-add]'));
    t.key !== "Escape" || !(e ? Zo : Yo) || (t.stopPropagation(), e ? Zo = !1 : Yo = !1, Oe(), Xt.querySelector(e ? "[data-tile-add]" : "[data-fav-add]").focus({ preventScroll: !0 }));
  });
  function Xd(t, e, a, o) {
    t.preventDefault();
    const s = t.clientX, c = t.clientY;
    let d = null, f = 0;
    const h = Object.assign(document.createElement("div"), { className: "tfFavDrop" }), y = (x) => {
      if (!d) {
        if (Math.hypot(x.clientX - s, x.clientY - c) < 4) return;
        d = e.cloneNode(!0), d.classList.add("tfTrayGhost"), d.style.width = e.offsetWidth + "px", u.appendChild(d);
      }
      d.style.transform = "translate(" + (x.clientX - 24) + "px," + (x.clientY - 24) + "px)";
      const C = !ho && x.clientX >= Xt.getBoundingClientRect().left;
      if (a === "card") {
        const F = O.getBoundingClientRect(), { w: B } = vr(O.clientWidth);
        ie = !C && x.clientX >= F.left && x.clientX <= F.right && x.clientY >= F.top + br ? { key: o, col: Math.max(0, Math.floor((x.clientX - F.left) / (B + ge))), row: Math.max(0, Math.floor((x.clientY - F.top - br) / Za)), fromTray: !0 } : null, f || (f = requestAnimationFrame(() => {
          f = 0, ta();
        }));
        return;
      }
      const A = O.querySelector(".tfDash-favs"), I = A == null ? void 0 : A.getBoundingClientRect();
      if (fa = null, I && !C && x.clientX >= I.left && x.clientX <= I.right && x.clientY >= I.top && x.clientY <= I.bottom) {
        let F = 1 / 0;
        A.querySelectorAll('[data-k^="fav:"]').forEach((B, L) => {
          const tt = B.getBoundingClientRect(), H = Math.hypot(x.clientX - (tt.left + tt.width / 2), x.clientY - (tt.top + tt.height / 2));
          H < F && (F = H, fa = { i: L, r: tt, after: x.clientX > tt.left + tt.width / 2 });
        }), fa || (fa = { i: 0, r: null, after: !1 });
      }
      fa != null && fa.r ? (h.isConnected || u.appendChild(h), Object.assign(h.style, { left: (fa.after ? fa.r.right : fa.r.left) - 2 + "px", top: fa.r.top + 8 + "px", height: fa.r.height - 16 + "px" })) : h.remove();
    }, _ = () => {
      if (window.removeEventListener("pointermove", y), window.removeEventListener("pointerup", _), window.removeEventListener("pointercancel", _), cancelAnimationFrame(f), d == null || d.remove(), h.remove(), a === "card") {
        if (!d) Al(o);
        else if (ie != null && ie.fromTray) {
          ta();
          const F = Ka(o) + Od(o), B = le(), L = Xr();
          ie = null, Rn({ ...B, hidden: B.hidden.filter((tt) => tt !== o) }, L), Aa(F);
        }
        ie = null, ta(), Ne(), Oe();
        return;
      }
      if (!fa) return;
      const x = new Set(_t.favHidden || []);
      x.delete(o);
      const C = ia().filter((F) => F !== o), A = C.filter((F) => !x.has(F)), I = A[Math.min(fa.i + (fa.after ? 1 : 0), A.length)];
      C.splice(I ? C.indexOf(I) : C.length, 0, o), fa = null, on({ favourites: C, favHidden: [...x] }), Aa(wt(o) + " put back");
    };
    window.addEventListener("pointermove", y), window.addEventListener("pointerup", _), window.addEventListener("pointercancel", _);
  }
  const Jd = {
    sums: 201,
    wx: 344,
    favs: 344,
    areas: 344,
    act: 344,
    energy: 272,
    avg: 272,
    aq: 272,
    pollen: 272,
    radar: 272,
    hourly: 272,
    sun: 272,
    moon: 272,
    uv: 272,
    humidity: 272,
    pressure: 272,
    wind: 272,
    visibility: 272
  }, Qd = 128, rm = 272, nm = 0.8, im = { wx: "mdi:weather-partly-cloudy", areas: "mdi:home", favs: "mdi:star", act: "mdi:history", energy: "mdi:lightning-bolt", avg: "mdi:chart-line", aq: "mdi:air-filter", pollen: "mdi:flower-pollen", radar: "mdi:radar" }, Ta = Object.assign(document.createElement("aside"), { className: "tfMiniPhone" });
  Ta.setAttribute("aria-label", "Phone order"), Ta.innerHTML = '<div class="tfPhoneHead"><div class="activityTitle">Phone</div><button class="tfTrayBtn" type="button" data-phone-close aria-label="Close the phone">' + Vc + '</button></div><p class="tfTrayNote" data-phone="note"></p><div class="tfPhoneScreen"><div class="tfPhoneList" data-phone="list"></div></div>', u.appendChild(Ta);
  let jl = "";
  function tp() {
    var f;
    const t = Ko && Ca && u.classList.contains("tfBoard") && !ho;
    if (Ta.classList.toggle("open", t), Ta.toggleAttribute("inert", !t), !t) return;
    const e = vl().filter((h) => !le().hidden.includes(h.key)), a = e.length, o = (h) => Math.round(h * nm * 10) / 10 + "px", s = (h, y) => {
      const _ = h.el.classList.contains("tfDac"), x = h.tile ? _ ? rm : Qd : Jd[h.key] || Qd;
      return '<button class="tfPhoneBlock' + (h.tile ? " tile" : "") + '" type="button" data-phone-key="' + W(h.key) + '" style="min-height:' + o(x) + '" aria-label="' + W(Ka(h.key) + ", " + (y + 1) + " of " + a + ". Drag, or use the arrow keys, to move it") + '"><span class="tfIcon"' + (h.tile ? ke(h.key, $a(h.key)) : ke(h.key, im[h.key])) + '></span><span class="tfPhoneName">' + W(Ka(h.key)) + "</span></button>";
    }, c = '<div class="tfPhoneTitle">' + W(((f = O.querySelector(".tfDashTitle")) == null ? void 0 : f.textContent) || "") + '</div><div class="tfPhoneBlock fixed" style="min-height:' + o(Jd.sums) + '"><span class="tfPhoneName">' + W(Ka("sums")) + "</span></div>" + e.map(s).join("");
    if (Ta.querySelector('[data-phone="note"]').innerHTML = le().phone ? 'Phones use this order. <button class="tfLinkBtn" type="button" data-phone-reset>Follow the board</button>' : "Phones follow the board. Drag a card to give them an order of their own.", c === jl) return;
    jl = c;
    const d = Ta.querySelector('[data-phone="list"]');
    d.innerHTML = c, Ga(d);
  }
  function ep(t, e) {
    var a;
    Zr({ ...le(), phone: t }), Oe(), e && ((a = Ta.querySelector('[data-phone-key="' + CSS.escape(e) + '"]')) == null || a.focus({ preventScroll: !0 }));
  }
  const zl = () => [...Ta.querySelectorAll("[data-phone-key]")].map((t) => t.dataset.phoneKey);
  function sm(t, e) {
    t.preventDefault();
    const a = e.parentElement, o = Ta.querySelector(".tfPhoneScreen"), s = zl().join();
    e.classList.add("moving");
    const c = (f) => {
      const h = o.getBoundingClientRect();
      f.clientY > h.bottom - 40 ? o.scrollTop += 12 : f.clientY < h.top + 40 && (o.scrollTop -= 12);
      const y = [...a.querySelectorAll("[data-phone-key]")].find((C) => {
        const A = C.getBoundingClientRect();
        return C !== e && f.clientX >= A.left && f.clientX <= A.right && f.clientY >= A.top && f.clientY <= A.bottom;
      });
      if (!y) return;
      const _ = y.getBoundingClientRect(), x = y.classList.contains("tile") ? f.clientX < _.left + _.width / 2 : f.clientY < _.top + _.height / 2;
      a.insertBefore(e, x ? y : y.nextSibling);
    }, d = () => {
      window.removeEventListener("pointermove", c), window.removeEventListener("pointerup", d), window.removeEventListener("pointercancel", d), e.classList.remove("moving");
      const f = zl();
      jl = "", f.join() !== s ? ep(f) : tp();
    };
    window.addEventListener("pointermove", c), window.addEventListener("pointerup", d), window.addEventListener("pointercancel", d);
  }
  Ta.addEventListener("pointerdown", (t) => {
    const e = t.target.closest("[data-phone-key]");
    e && t.button <= 0 && sm(t, e);
  }), Ta.addEventListener("click", (t) => {
    var a;
    const e = t.target.closest("button");
    if (e != null && e.hasAttribute("data-phone-close"))
      Ko = !1, Oe(), (a = Xt.querySelector("[data-phone-toggle]")) == null || a.focus({ preventScroll: !0 });
    else if (e != null && e.hasAttribute("data-phone-reset")) {
      const { phone: o, ...s } = le();
      Zr(s), Oe();
    }
  }), Ta.addEventListener("keydown", (t) => {
    var d, f, h, y;
    if (t.key === "Escape") {
      t.stopPropagation(), Ko = !1, Oe(), (d = Xt.querySelector("[data-phone-toggle]")) == null || d.focus({ preventScroll: !0 });
      return;
    }
    const e = (y = (h = (f = t.target).closest) == null ? void 0 : h.call(f, "[data-phone-key]")) == null ? void 0 : y.dataset.phoneKey, a = { ArrowUp: -1, ArrowLeft: -1, ArrowDown: 1, ArrowRight: 1 }[t.key];
    if (!e || !a) return;
    t.preventDefault();
    const o = zl(), s = o.indexOf(e), c = s + a;
    c < 0 || c >= o.length || ([o[s], o[c]] = [o[c], o[s]], ep(o, e));
  });
  function Gl(t, e, a, o, s) {
    t.preventDefault();
    const c = Fe.drag, d = Ge(), f = 1 + c.lift / 100, h = [...e.parentElement.children].filter((Ct) => Ct.dataset[a]), y = h.indexOf(e), _ = h.map((Ct) => Ct.getBoundingClientRect()), x = h.length - 1, C = _[y].height + (h.length > 1 ? _[1].top - _[0].bottom : 0), A = (Ct) => _[Ct].top + _[Ct].height / 2, I = t.clientY, F = _[0].top - _[y].top, B = _[x].top - _[y].top;
    let L = 0, tt = 0, H = 0, $ = 1, ot = y, yt = 0;
    e.classList.add("hcListDragging"), h.forEach((Ct) => {
      Ct !== e && (Ct.style.transition = d ? "none" : "transform " + c.gap + "ms " + We.land);
    });
    const Lt = () => {
      if (yt = requestAnimationFrame(Lt), d) {
        tt = L, e.style.transform = "translateY(" + tt + "px)";
        return;
      }
      H = Cc(H, L - tt, c.pull / 100, c.keep / 100), tt += H, $ += (f - $) * 0.25;
      const Ct = Math.min(Math.abs(H) / 48, 1);
      e.style.transform = "translateY(" + tt.toFixed(2) + "px) scale(" + ($ * (1 - 0.063 * Ct)).toFixed(4) + "," + ($ * (1 + 0.1 * Ct)).toFixed(4) + ")";
    };
    yt = requestAnimationFrame(Lt);
    const Wt = (Ct) => {
      L = Math.max(F, Math.min(B, Ct.clientY - I));
      const ae = A(y) + L, re = h.filter((he, be) => be !== y && A(be) < ae).length;
      re !== ot && (ot = re, h.forEach((he, be) => {
        he !== e && (he.style.transform = y < ot && be > y && be <= ot ? "translateY(" + -C + "px)" : ot < y && be >= ot && be < y ? "translateY(" + C + "px)" : "");
      }));
    }, mt = () => {
      window.removeEventListener("pointermove", Wt), window.removeEventListener("pointerup", mt), window.removeEventListener("pointercancel", mt), cancelAnimationFrame(yt);
      const Ct = e.getBoundingClientRect(), ae = e.dataset[a];
      h.forEach((Ze) => {
        Ze.style.transition = "none", Ze.style.transform = "";
      }), e.classList.remove("hcListDragging");
      const re = h.map((Ze) => Ze.dataset[a]);
      re.splice(ot, 0, re.splice(y, 1)[0]), o(re);
      const he = s(ae) || e;
      if (requestAnimationFrame(() => h.forEach((Ze) => {
        Ze.style.transition = "";
      })), d) return;
      const be = he.getBoundingClientRect(), qt = Ct.top + Ct.height / 2 - (be.top + be.height / 2);
      he.classList.add("hcListLanding"), he.animate([{ transform: "translateY(" + qt + "px) scale(" + $ + ")", filter: "drop-shadow(0 10px 30px rgba(0,0,0,.35))" }, { transform: "none", filter: "drop-shadow(0 0 0 rgba(0,0,0,0))" }], { duration: c.slide, easing: We.land }).finished.then(() => {
        he.classList.remove("hcListLanding"), Ac(he);
      }, () => he.classList.remove("hcListLanding"));
    };
    window.addEventListener("pointermove", Wt), window.addEventListener("pointerup", mt), window.addEventListener("pointercancel", mt);
  }
  function lm(t, e) {
    Gl(
      t,
      e,
      "trayFav",
      (a) => {
        const o = new Set(ia());
        Pl.favs = null, on({ favourites: a.filter((s) => o.has(s)) });
      },
      (a) => Xt.querySelector('[data-tray-fav="' + CSS.escape(a) + '"]')
    );
  }
  Xt.addEventListener("pointerdown", (t) => {
    if (t.button > 0) return;
    const e = t.target.closest("[data-tray-card]"), a = t.target.closest(".tfTrayFav");
    e ? Xd(t, e, "card", e.dataset.trayCard) : a && t.target.closest(".tfTrayGrip") ? lm(t, a) : a != null && a.classList.contains("off") && !t.target.closest("button") && Xd(t, a, "fav", a.dataset.trayFav);
  });
  function cm(t) {
    if (!Ca || t.button !== 0 || t.target.closest("[data-board-more],.tfBoardMenu,.tfFavHides")) return;
    const e = t.target.closest(".tfBoardItem"), a = e && Kr().find((Lt) => Lt.el === e);
    if (!a || Go.includes(a.key)) return;
    const o = Yr.get(a.key), { w: s } = vr(O.clientWidth);
    if (!o) return;
    t.preventDefault(), Ao();
    const c = t.clientX, d = t.clientY;
    let f = !1, h = 0;
    const y = Fe.drag, _ = Ge();
    let x = 0, C = 0, A = 0, I = 0, F = 0, B = 0, L = _ || y.stick === 0, tt = 0;
    const H = (Lt, Wt, mt, Ct) => {
      e.style.transform = "translate(" + A.toFixed(2) + "px," + I.toFixed(2) + "px) rotate(" + Lt.toFixed(2) + "deg) rotate(" + Wt + "rad) scale(" + mt.toFixed(4) + "," + Ct.toFixed(4) + ") rotate(" + -Wt + "rad)";
    }, $ = () => {
      if (tt = requestAnimationFrame($), _) {
        A = x, I = C, H(0, 0, 1, 1);
        return;
      }
      if (!L) {
        const ae = Math.min(Math.hypot(x, C) / Math.max(1, y.stick), 1);
        A = x * 0.35, I = C * 0.35, H(0, Math.atan2(C, x), 1 + 0.155 * ae, 1 - 0.1 * ae);
        return;
      }
      F = Cc(F, x - A, y.pull / 100, y.keep / 100), B = Cc(B, C - I, y.pull / 100, y.keep / 100), A += F, I += B;
      const Lt = Math.hypot(F, B), Wt = Math.min(Lt / 48, 1), mt = Math.max(-5, Math.min(y.tilt, F * 0.32)), Ct = 1 + y.lift / 100;
      H(mt, Math.atan2(B, F), Ct * (1 + 0.1 * Wt), Ct * (1 - 0.063 * Wt));
    }, ot = (Lt) => {
      if (x = Lt.clientX - c, C = Lt.clientY - d, !f) {
        if (Math.hypot(x, C) < 4) return;
        f = !0, ie = { key: a.key, col: o.col, row: o.row }, e.classList.add("tfDragging", "mvDrag"), tt = requestAnimationFrame($);
      }
      !L && Math.hypot(x, C) > y.stick && (L = !0, F = x * 0.085, B = C * 0.085), ie.col = Math.round((o.x + x) / (s + ge)), ie.row = Math.round((o.y + C - br) / Za), h || (h = requestAnimationFrame(() => {
        h = 0, ta();
      }));
    }, yt = () => {
      var qt;
      if (window.removeEventListener("pointermove", ot), window.removeEventListener("pointerup", yt), window.removeEventListener("pointercancel", yt), !f) return;
      const Lt = (zt) => {
        zt.preventDefault(), zt.stopImmediatePropagation();
      };
      window.addEventListener("click", Lt, { capture: !0, once: !0 }), setTimeout(() => window.removeEventListener("click", Lt, { capture: !0 }), 300), cancelAnimationFrame(h), cancelAnimationFrame(tt);
      const Wt = e.getBoundingClientRect(), mt = a.key;
      e.style.transition = "none", ta(), e.classList.remove("tfDragging", "mvDrag"), e.style.transform = "", ie = null, Rn(le(), Xr()), ta(), Ne();
      const Ct = (qt = Kr().find((zt) => zt.key === mt)) == null ? void 0 : qt.el;
      if (requestAnimationFrame(() => {
        e.style.transition = "", Ct && (Ct.style.transition = "");
      }), !Ct || _) return;
      Ct.style.transition = "none";
      const ae = Ct.getBoundingClientRect(), re = Wt.left + Wt.width / 2 - (ae.left + ae.width / 2), he = Wt.top + Wt.height / 2 - (ae.top + ae.height / 2);
      Ct.style.zIndex = "20", Ct.animate([{ transform: "translate(" + re + "px," + he + "px) scale(" + (1 + y.lift / 100) + ")" }, { transform: "none" }], { duration: y.slide, easing: We.land }).finished.then(() => {
        Ct.style.zIndex = "", Ac(Ct);
      }, () => {
        Ct.style.zIndex = "";
      });
    };
    window.addEventListener("pointermove", ot), window.addEventListener("pointerup", yt), window.addEventListener("pointercancel", yt);
  }
  function ap(t = !1) {
    const e = O == null ? void 0 : O.querySelector(".tfDashGraph svg[data-graph]");
    if (!(e != null && e.clientWidth)) return;
    const a = e.dataset.graph + "@" + e.clientWidth + "x" + e.clientHeight + "@" + Math.floor(Date.now() / 3e5);
    if (e.dataset.drawn === a) return;
    const o = !e.dataset.drawn;
    e.dataset.drawn = a;
    const s = pd.find((c) => c.id === e.dataset.graph);
    s ? uf(e, s).then(() => {
      (t || o) && ff(e);
    }) : Dp(e.dataset.graph, e).then(() => {
      t && md(e);
    });
  }
  function op() {
    var h, y, _;
    Ut = $i.model(i(), { madeUp: !w }), od(), M = Ut.states, M[(h = _t.sources) == null ? void 0 : h.grid] && (Ut.grid = _t.sources.grid), M[(y = _t.sources) == null ? void 0 : y.alarm] && (Ut.security.alarms = [_t.sources.alarm]), No.forEach((x, C) => {
      const A = M[C], I = (A == null ? void 0 : A.attributes) || {};
      if (!A || Date.now() - x.at > 2 * 60 * 1e3) {
        No.delete(C);
        return;
      }
      x.pos != null && A.state !== "opening" && A.state !== "closing" && Math.abs(ka(C) - x.pos) < 1 && delete x.pos, x.tilt != null && Math.abs((I.current_tilt_position ?? -1) - x.tilt) < 1 && delete x.tilt, x.pos == null && x.tilt == null && No.delete(C);
    });
    const t = [];
    let e = 0;
    const a = Yu();
    Gt = a.filter((x) => x.room).map((x) => x.room), Gt.some((x) => x.id === ee) || (ee = ((_ = Gt[0]) == null ? void 0 : _.id) || null);
    const o = Me === "weather" ? { key: "weather", name: "Weather" } : Me && a.find((x) => x.key === Me);
    if (o || (Me = null), u.classList.toggle("tfAreaOpen", !!o), u.classList.toggle("tfWeatherOpen", (o == null ? void 0 : o.key) === "weather"), u.classList.toggle("tfDash", !o), Se = /* @__PURE__ */ new Map(), Ut.rooms.forEach((x) => [...x.actions, ...x.plugs, ...x.readings, ...x.openings, ...x.solar, ...x.plants.flatMap((C) => [C.id, ...C.readings])].forEach((C) => Se.set(C, x.name))), !o) return yf(t, ds());
    if (t.push({ key: "areahead", html: dm(o, ++e) }), o.key === "weather")
      return t.weather = ++e, t;
    const s = o.ids, c = o.room ? o.room.id : o.key, d = o.room;
    d != null && d.solar.length && t.push({ key: "energy:" + d.id, html: Sn(d, ++e) }), d && (d.readings.length || d.power != null) && t.push({ key: "readings:" + d.id, html: ci(d, ++e) }), d == null || d.plants.forEach((x) => t.push({ key: "plant:" + x.id, html: _n(x, ++e) }));
    const f = [...s, ...((d == null ? void 0 : d.plugs) || []).filter((x) => !s.includes(x))];
    return f.length && t.push({ key: "block:" + c, order: ++e, tiles: f.map((x) => ({ key: x, html: Ln(x) })) }), t;
  }
  const dm = (t, e) => '<div class="settingsHeader tfAreaHead" data-tf data-k="areahead" style="order:' + e + '"><button class="back" type="button" data-area-back aria-label="Back to the house">' + Nc + '</button><div class="settingsTitle">' + W(t.name) + "</div></div>";
  let rp = 0, np = null;
  const ip = (t) => t === "weather" ? ko.wx : t.startsWith("room:") && O.querySelector('.tfRoomTile[data-k="' + CSS.escape(t) + '"]') || O.querySelector(".tfAreas");
  function $l(t) {
    var e, a;
    Me || (rp = Si().scrollTop, np = ((e = ip(t)) == null ? void 0 : e.getBoundingClientRect().top) ?? null), Me = t, t.startsWith("room:") && (ee = t.slice(5)), Ja(), Si().scrollTop = 0, (a = O.querySelector("[data-area-back]")) == null || a.focus({ preventScroll: !0 });
  }
  let Mi = null;
  function pm(t, e) {
    if (Mi == null || Mi(), e == null) return;
    const a = Si(), o = performance.now() + 1500, s = ["wheel", "touchstart", "pointerdown", "keydown"];
    let c = 0;
    const d = () => {
      cancelAnimationFrame(c), s.forEach((h) => window.removeEventListener(h, d, !0)), Mi = null;
    }, f = () => {
      const h = t();
      if (h != null && h.isConnected) {
        const y = h.getBoundingClientRect().top - e;
        Math.abs(y) > 0.5 && (a.scrollTop += y);
      }
      performance.now() < o ? c = requestAnimationFrame(f) : d();
    };
    s.forEach((h) => window.addEventListener(h, d, { capture: !0, passive: !0 })), Mi = d, f();
  }
  function Ul() {
    var a;
    const t = Me;
    Me = null, Ja(), Si().scrollTop = rp, pm(() => ip(t), np);
    const e = t.startsWith("room:") ? O.querySelector('.tfRoomTile[data-k="' + CSS.escape(t) + '"]') || O.querySelector('.tfAreaPanel[data-area="' + CSS.escape(t.slice(5)) + '"]') : t === "weather" ? ko.wx.querySelector(".wbOpenPage") : O.querySelector('[data-k="sum:' + CSS.escape(t) + '"]');
    (a = (e == null ? void 0 : e.querySelector("[data-go]")) || e) == null || a.focus({ preventScroll: !0 });
  }
  const hm = (t) => t.wrap ? t.wrap(t.tiles.map((e) => e.html).join(""), t) : '<div class="tfBlock" data-tf data-k="' + W(t.key) + '" style="order:' + t.order + '"><div class="tfActions">' + t.tiles.map((e) => e.html).join("") + "</div></div>", sp = (t) => t.map((e) => e.key + (e.tiles ? "(" + e.tiles.map((a) => a.key).join(",") + ")" : "")).join(";");
  function Si() {
    for (let t = u.parentElement || u.getRootNode().host; t; t = t.parentElement || t.getRootNode().host) {
      const e = getComputedStyle(t).overflowY;
      if ((e === "auto" || e === "scroll") && t.scrollHeight > t.clientHeight) return t;
    }
    return document.scrollingElement;
  }
  function lp(t) {
    const e = Si(), a = (f) => {
      const h = f.getBoundingClientRect();
      return h.height && h.bottom > 0 && h.top < window.innerHeight;
    }, o = [...O.children, ...O.querySelectorAll(".tfDashTiles > *")].find((f) => !f.matches(".tfDashTiles") && a(f)), s = o == null ? void 0 : o.dataset.k, c = o == null ? void 0 : o.getBoundingClientRect().top;
    t();
    const d = o != null && o.isConnected ? o : s && O.querySelector('[data-k="' + CSS.escape(s) + '"]');
    d != null && d.isConnected && c != null && (e.scrollTop += d.getBoundingClientRect().top - c);
  }
  function Ja() {
    if (!m || !O) return;
    const t = op(), e = (s) => {
      var c;
      return (((c = s.closest("[data-k]")) == null ? void 0 : c.dataset.k) || "") + "|" + s.dataset.iconFor + "|" + (s.dataset.iconName || "");
    }, a = /* @__PURE__ */ new Map();
    O.querySelectorAll("[data-tf] [data-icon-for]").forEach((s) => {
      s.firstElementChild && (a.get(e(s)) || a.set(e(s), []).get(e(s))).push(s.firstElementChild);
    }), O.querySelectorAll("[data-tf]").forEach((s) => s.remove()), Ba.clear();
    const o = document.createElement("div");
    o.innerHTML = t.map((s) => s.tiles ? hm(s) : s.html).join(""), t.forEach((s) => s.tiles ? s.tiles.forEach((c) => Ba.set(c.key, c.html)) : Ba.set(s.key, s.html)), ei = sp(t), o.querySelectorAll("[data-icon-for]").forEach((s) => {
      var d;
      const c = !s.firstElementChild && ((d = a.get(e(s))) == null ? void 0 : d.shift());
      c && s.appendChild(c);
    }), O.append(...o.children), Yi(t.weather), Zi(), Ml.disconnect(), ta(), Ga(O), rc(O), Et(O), dt(), Ep(), qn(), kp(), wp(), requestAnimationFrame(it);
  }
  const cp = (t) => {
    var a;
    const e = r.activeElement && t.contains(r.activeElement) ? r.activeElement : null;
    return e && { label: e.getAttribute("aria-label"), act: (a = e.dataset) == null ? void 0 : a.act };
  }, Yl = (t, e) => {
    var a;
    e && ((a = e.label && t.querySelector('[aria-label="' + CSS.escape(e.label) + '"]') || e.act && t.querySelector('[data-act="' + CSS.escape(e.act) + '"]')) == null || a.focus({ preventScroll: !0 }));
  };
  function Zl(t, e) {
    if (!t.querySelector(".tfDacPad"))
      return t.replaceWith(e), e;
    const a = t.matches(".tfDac") && t.querySelector(":scope > .tfDacPad"), o = e.querySelector(":scope > .tfDacPad");
    if (a)
      return (o == null ? void 0 : o.dataset.dac) !== a.dataset.dac ? (t.replaceWith(e), e) : (t.querySelector(":scope > .tfActionHead").replaceWith(e.querySelector(":scope > .tfActionHead")), t.classList.toggle("on", e.classList.contains("on")), ["data-light", "data-tone"].forEach((d) => e.hasAttribute(d) ? t.setAttribute(d, e.getAttribute(d)) : t.removeAttribute(d)), [...t.style].filter((d) => d.startsWith("--") && !d.startsWith("--tf-")).forEach((d) => t.style.removeProperty(d)), [...e.style].forEach((d) => t.style.setProperty(d, e.style.getPropertyValue(d))), t);
    const s = (d) => {
      var f;
      return ((f = d.dataset) == null ? void 0 : f.iconFor) !== void 0;
    };
    if (s(t) && s(e) && !e.children.length && t.dataset.iconFor === e.dataset.iconFor && t.dataset.iconName === e.dataset.iconName && t.firstElementChild)
      return [...t.attributes].forEach((d) => {
        e.hasAttribute(d.name) || t.removeAttribute(d.name);
      }), [...e.attributes].forEach((d) => {
        t.getAttribute(d.name) !== d.value && t.setAttribute(d.name, d.value);
      }), t;
    if (t.tagName !== e.tagName || t.children.length !== e.children.length)
      return t.replaceWith(e), e;
    [...t.attributes].forEach((d) => {
      e.hasAttribute(d.name) || t.removeAttribute(d.name);
    }), [...e.attributes].forEach((d) => t.setAttribute(d.name, d.value));
    const c = [...e.children];
    return [...t.children].forEach((d, f) => Zl(d, c[f])), t;
  }
  function dp(t, e) {
    const a = document.createElement("div");
    a.innerHTML = e;
    const o = cp(t), s = Zl(t, a.firstElementChild);
    Ga(s), rc(s), Et(s), Yl(s, o);
  }
  function Ne() {
    !m || !O || ie || lp(um);
  }
  function um() {
    if (xo = !1, !O.querySelector("[data-tf]")) {
      Ja();
      return;
    }
    const t = op();
    if (sp(t) !== ei) {
      Ja();
      return;
    }
    const e = (a) => ye().some((o) => {
      const s = o.slice(o.indexOf("|") + 1);
      return a === s || a.endsWith(":" + s);
    });
    t.forEach((a) => (a.tiles || [a]).forEach((o) => {
      if (Ba.get(o.key) === o.html) return;
      if (e(o.key) || o.key === "areas" && io) {
        xo = !0;
        return;
      }
      const s = O.querySelector('[data-k="' + CSS.escape(o.key) + '"]');
      s && (Ba.set(o.key, o.html), dp(s, o.html), o.key.startsWith("energy:") && Ep());
    })), qn(), kp(), wp(), Zt(), dt(), Re == null || Re.update(), He == null || He.forEach((a) => a.update()), u.classList.contains("tfDash") && fs(), requestAnimationFrame(it);
  }
  const Fn = {
    light: (t) => [["Brightness", t.brightness != null ? Math.round(t.brightness / 2.55) + "%" : null], ["Colour temperature", t.color_temp_kelvin ? Number(t.color_temp_kelvin).toLocaleString() + " K" : null], ["Colour mode", t.color_mode && $t(t.color_mode)]],
    climate: (t) => [["Current temperature", ze(t.current_temperature) + " °C"], ["Target", ze(t.temperature) + " °C"], ["Action", $t(t.hvac_action)]],
    cover: (t) => [["Position", t.current_position != null ? t.current_position + "% open" : null], ["Tilt", t.current_tilt_position != null ? t.current_tilt_position + "% open" : null]],
    humidifier: (t) => [["Current humidity", t.current_humidity + "%"], ["Target", t.humidity + "%"], ["Mode", $t(t.mode)]],
    media_player: (t) => [["Title", t.media_title], ["Artist", t.media_artist], ["Volume", t.volume_level != null ? Math.round(t.volume_level * 100) + "%" : null], ["Source", t.source]],
    vacuum: (t) => [["Battery", t.battery_level + "%"], ["Fan speed", $t(t.fan_speed)], ["Rooms", (t.rooms || []).join(", ") || null]],
    lock: (t) => [["Changed by", t.changed_by]],
    alarm_control_panel: (t) => [["Changed by", t.changed_by]],
    valve: (t) => [["Position", t.current_position != null ? t.current_position + "% open" : null]],
    fan: (t) => [["Speed", t.percentage != null ? t.percentage + "%" : null], ["Oscillating", t.oscillating != null ? t.oscillating ? "Yes" : "No" : null], ["Direction", t.direction && $t(t.direction)]],
    water_heater: (t) => [["Current temperature", t.current_temperature != null ? t.current_temperature + " °C" : null], ["Target", t.temperature != null ? t.temperature + " °C" : null], ["Mode", t.operation_mode && $t(t.operation_mode)], ["Away", t.away_mode && $t(t.away_mode)]],
    plant: (t) => [["Moisture", t.moisture + "%"], ["Light", Number(t.brightness).toLocaleString() + " lx"], ["Temperature", ze(t.temperature) + " °C"], ["Fertility", t.conductivity + " µS/cm"], ["Problems", t.problem === "none" ? "None" : $t(t.problem)]],
    weather: (t) => [["Temperature", t.temperature != null ? t.temperature + " " + (t.temperature_unit || "°C") : null], ["Humidity", t.humidity != null ? t.humidity + "%" : null], ["Wind", t.wind_speed != null ? t.wind_speed + " " + (t.wind_speed_unit || "km/h") : null], ["Pressure", t.pressure != null ? t.pressure + " " + (t.pressure_unit || "hPa") : null]]
  }, fm = (t) => bo(t) ? '<div class="tfMoreNote">Made up for this page</div>' : "";
  function mm(t, e = {}, a = !1) {
    return '<div class="tfMoreList">' + t.map((o) => '<div class="tfMoreGroup"><div class="tfMoreGroupName">' + W(o.name) + '</div><div class="tfMoreTiles' + (a ? " single" : "") + '">' + o.ids.map((s) => rl(s, e)).join("") + "</div></div>").join("") + "</div>";
  }
  const At = document.createElement("div");
  At.className = "tfMoreBackdrop", At.hidden = !0, u.appendChild(At);
  const mo = document.createElement("div");
  mo.className = "tfMoreBackdrop tfMoreUnder", mo.hidden = !0, u.insertBefore(mo, At);
  const Kl = (t, e) => {
    for (let a = t; a && a !== At; a = a.parentElement) {
      const o = getComputedStyle(a).overflowY;
      if ((o === "auto" || o === "scroll") && a.scrollHeight > a.clientHeight + 1 && (e < 0 ? a.scrollTop > 0 : a.scrollTop + a.clientHeight < a.scrollHeight - 1)) return !0;
    }
    return !1;
  };
  let _i = null;
  At.addEventListener("touchstart", (t) => {
    _i = { x: t.touches[0].clientX, y: t.touches[0].clientY };
  }, { passive: !0 }), At.addEventListener("touchmove", (t) => {
    var s, c;
    if (!_i || t.touches.length > 1 || (c = (s = t.target).closest) != null && c.call(s, "input,textarea,select")) return;
    const e = t.touches[0], a = _i.x - e.clientX, o = _i.y - e.clientY;
    _i = { x: e.clientX, y: e.clientY }, Math.abs(o) >= Math.abs(a) && !Kl(t.target, o) && t.preventDefault();
  }, { passive: !1 }), At.addEventListener("wheel", (t) => {
    var e, a;
    Math.abs(t.deltaX) > Math.abs(t.deltaY) && ((a = (e = t.target).closest) != null && a.call(e, "[data-more-pages]")) || Kl(t.target, t.deltaY) || t.preventDefault();
  }, { passive: !1 });
  const gm = () => window.innerWidth <= 620;
  let ea = null;
  At.addEventListener("pointerdown", (t) => {
    const e = At.querySelector(".tfMorePair");
    !gm() || !e || !e.contains(t.target) || !t.isPrimary || At._closing || t.target.closest("input,textarea,select,.tfDacPad,[data-cover-art],.tfPhys,.tfMoreSide,[data-drag],[data-blocks],.tfLightSpace") || (ea = { x: t.clientX, y: t.clientY, t: performance.now(), dy: 0, v: 0, pair: e, from: t.target, grab: t.target.matches(".tfMore") || !!t.target.closest(".tfMoreHead") });
  }, !0), At.addEventListener("pointermove", (t) => {
    if (!ea || !t.isPrimary) return;
    const e = t.clientY - ea.y, a = performance.now();
    if (!ea.on) {
      if (Math.abs(t.clientX - ea.x) > 8 || e < -8 || !ea.grab && Kl(ea.from, -1)) {
        ea = null;
        return;
      }
      if (e < 8) return;
      ea.on = !0;
      try {
        At.setPointerCapture(t.pointerId);
      } catch {
      }
    }
    ea.v = (e - ea.dy) / Math.max(1, a - ea.t), ea.dy = e, ea.t = a, ea.pair.style.transform = "translateY(" + Math.max(0, e) + "px)";
  });
  const pp = (t) => {
    if (!ea || !t.isPrimary) return;
    const e = ea;
    if (ea = null, !e.on) return;
    const a = (y) => {
      y.preventDefault(), y.stopImmediatePropagation();
    };
    window.addEventListener("click", a, { capture: !0, once: !0 }), setTimeout(() => window.removeEventListener("click", a, { capture: !0 }), 300);
    const o = t.type === "pointerup" && (e.dy > 120 || e.v > 0.5), s = "translateY(" + Math.max(0, e.dy) + "px)";
    if (e.pair.style.transform = "", !o || Ge()) {
      o ? pc() : e.pair.animate([{ transform: s }, { transform: "none" }], { duration: 320, easing: We.spring });
      return;
    }
    const c = ht;
    At._closing = !0, At.style.pointerEvents = "none", At.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 220, easing: We.exit, fill: "forwards" });
    const d = e.pair.animate([{ transform: s }, { transform: "translateY(calc(100% + 40px))" }], { duration: 220, easing: We.exit, fill: "forwards" });
    let f = !1;
    const h = () => {
      f || (f = !0, At._closing = !1, At.style.pointerEvents = "", At.getAnimations().forEach((y) => y.cancel()), e.pair.getAnimations().forEach((y) => y.cancel()), ht === c && pc());
    };
    d.finished.then(h, h), setTimeout(h, 300);
  };
  At.addEventListener("pointerup", pp), At.addEventListener("pointercancel", pp);
  function Xl() {
    const t = At.querySelector(".tfMorePair"), e = At.querySelector(".tfMore");
    t == null || t.classList.toggle("over", window.innerWidth <= 620 || (window.innerWidth - e.offsetWidth) / 2 < 328);
  }
  window.addEventListener("resize", Xl, { passive: !0 }), m && ti();
  let To = [];
  const bm = (t) => t === "favourites" || t.startsWith("summary:") || t.startsWith("group:");
  function vm(t) {
    const e = (B, L = "") => '<div class="tfMoreHead">' + (ht != null && ht.back ? '<button class="tfBack" type="button" data-more-back aria-label="Back">' + qh + "</button>" : "") + '<div class="activityTitle" id="tfMoreTitle">' + W(B) + "</div>" + L + '<button class="tfBack" type="button" data-more-close aria-label="Close">' + Ic + "</button></div>", a = (B, L) => '<div class="tfMoreNow"><div class="tfMoreState">' + W(B) + "</div></div>", o = mm;
    if (t === "favourites") {
      const B = ia(), L = new Set(B), tt = [{ name: "Starred", ids: B }, { name: "Home", ids: Ut.homeVacuums }, { name: "Security", ids: [...Ut.security.alarms, ...Ut.security.locks] }, ...Ut.rooms.map((H) => ({ name: H.name, ids: [...H.actions, ...H.plugs] }))].map((H, $) => $ ? { ...H, ids: H.ids.filter((ot) => !L.has(ot)) } : H).filter((H) => H.ids.length);
      return [e("Favourites"), a(B.length ? B.length + " starred" : "None starred"), o(tt, { star: !0 }, !0)];
    }
    const s = (B, { name: L = "", alert: tt = !1, plain: H = !1 } = {}) => {
      const $ = H ? [] : B.filter((Lt) => Yn.includes(Lt.split(".")[0])), ot = B.filter((Lt) => !$.includes(Lt)), yt = (Lt) => Lt.startsWith("vacuum.") && Yt(Lt).battery_level != null ? Yt(Lt).battery_level + "%" : null;
      return '<div class="tfMoreGroup">' + (L ? '<div class="tfMoreGroupName">' + W(L) + "</div>" : "") + '<div class="tfMoreActions">' + $.map((Lt) => Ln(Lt, !0)).join("") + ot.map((Lt) => rl(Lt, { plain: H, alert: tt, say: H ? yt(Lt) : null })).join("") + "</div></div>";
    };
    if (t.startsWith("summary:")) {
      const B = ds().find(($) => $.key === t.slice(8));
      if (!B) return null;
      const L = B.key === "light" ? (B.groups || []).flatMap(($) => $.ids) : [], tt = L.some(($) => {
        var ot;
        return ((ot = M[$]) == null ? void 0 : ot.state) === "on";
      }), H = L.length ? '<button class="primary" type="button" data-acts="' + Vr(L.map(($) => ["light", tt ? "turn_off" : "turn_on", $])) + '">' + (tt ? "Turn all off" : "Turn all on") + "</button>" : "";
      return [e(B.name), '<div class="tfMoreNowRow">' + a(B.value) + H + "</div>", ...(B.groups || []).map(($) => s($.ids, { name: $.name === B.name ? "" : $.name, alert: $.alert, plain: B.plain }))];
    }
    if (t.startsWith("group:")) {
      const [, B, L] = t.split(":"), tt = Ut.rooms.find((ot) => ot.id === B), H = tt && Vt(tt).find((ot) => ot.key === L);
      if (!H) return null;
      const $ = H.acts ? '<button class="primary" type="button" data-acts="' + Vr(H.acts) + '">' + (H.on ? "Turn all off" : "Turn all on") + "</button>" : "";
      return [e(tt.name + " " + H.label.toLowerCase()), '<div class="tfMoreNowRow">' + a(H.value) + $ + "</div>", s(Le(tt, L))];
    }
    const c = t.split(".")[0], d = M[t], f = Yn.includes(c) || Oi.includes(c) ? ft(t) : Jl(t), h = Fm(t), y = [...h ? h.pages.map((B) => ({ name: B.name, svg: B.svg, tabs: B.tabs, html: B.space + '<div class="tfMoreCtl"' + ur(t).replace(" data-light", "") + ">" + B.rows.filter(Boolean).join("") + "</div>" })) : [{ name: "Control", svg: ca, ...yr(t) ? { tabs: gp() } : {}, html: km(t) + (yr(t) ? Ms(t) : "") + (c === "plant" ? Zm(t).join("") : "") + f.sections.filter(Boolean).join("") }], { name: "Info", svg: jc, html: Gm(t) }];
    ht && ht.page == null && (ht.page = 0), ht && (ht.pages = y.length);
    const _ = (ht == null ? void 0 : ht.page) || 0, x = (ht == null ? void 0 : ht.mode) || "", C = y.length - 1, A = !!(h != null && h.infoButton), I = y.flatMap((B, L) => (A && L === C ? [] : B.tabs || [{ name: B.name, svg: B.svg }]).map((tt) => ({ ...tt, page: L }))), F = (B) => B.page === _ && (B.mode == null || B.mode === x);
    return [
      ym(t, f),
      '<div class="tfMorePages' + (h ? " tfMorePop" : "") + (x && _ === 0 ? " tfMoreHold" : "") + '" data-more-pages>' + y.map((B) => '<section class="tfMorePage" aria-label="' + B.name + '" data-mode="' + x + '">' + B.html + "</section>").join("") + "</div>",
      // the pages' icons in place of their dots (Matt, 12 Nov): Control's sliders and Info's (i); a light's Colour its palette first
      // a light's switch at the foot's left, opposite its (i) (Matt, 2 Dec); the head's icon still turns it on and off too
      (A ? '<div class="tfMoreFoot">' + (c === "light" ? '<button class="switch tfMoreFootSwitch' + ((d == null ? void 0 : d.state) === "on" ? " on" : "") + '" type="button" role="switch" aria-checked="' + ((d == null ? void 0 : d.state) === "on") + '" aria-label="' + W(wt(t)) + '" data-act="' + Rt("light", "toggle", t) + '"></button>' : '<span class="tfMoreFootGap"></span>') : "") + (I.length ? '<div class="tfMoreDots tfMorePageIcons" data-n="' + I.length + '" role="tablist" aria-label="' + (A ? "Views" : "Pages") + '"><div class="rubberIndicator" aria-hidden="true"></div>' + I.map((B) => '<button type="button" role="tab" aria-selected="' + F(B) + '" aria-label="' + B.name + '" title="' + B.name + '" data-more-page="' + B.page + '"' + (B.mode != null ? ' data-more-mode="' + B.mode + '"' : "") + (F(B) ? "" : ' tabindex="-1"') + ">" + B.svg + "</button>").join("") + "</div>" : "") + /* when the tabs don't fit the foot (a phone, four views): one button shows the view you're on, and a menu rises
         from it with each view's icon and name (Matt, 3 Dec: "a drop-up menu where you click on it and it would show
         the options"). CSS picks the pill or this by the foot's width */
      (I.length > 2 ? '<div class="tfMoreDrop" data-n="' + I.length + '"><button class="tfMoreDropBtn" type="button" aria-haspopup="listbox" aria-expanded="false" aria-label="' + (A ? "Views" : "Pages") + '"><span class="tfMoreDropNow">' + (I.find(F) || I[0]).svg + "</span>" + hb + '</button><div class="tfMoreDropMenu" role="listbox" aria-label="' + (A ? "Views" : "Pages") + '">' + I.map((B) => '<button type="button" role="option" aria-selected="' + F(B) + '" data-more-page="' + B.page + '"' + (B.mode != null ? ' data-more-mode="' + B.mode + '"' : "") + ">" + B.svg + "<span>" + W(B.name) + "</span></button>").join("") + "</div></div>" : "") + (A ? '<button class="tfMoreInfoBtn" type="button" aria-label="Info" title="Info" aria-pressed="' + (_ === C) + '" data-more-page="' + C + '" data-more-toggle>' + jc + "</button></div>" : "")
    ];
  }
  const wm = (t, e) => {
    const a = t.split(".")[0], o = M[t], s = o.attributes;
    if (a === "light") return qe(t);
    const c = a === "climate" ? $t(s.hvac_action || o.state) : a === "humidifier" ? $t(s.action || o.state) : a === "water_heater" ? $t(s.operation_mode || o.state) : a === "fan" && o.state === "on" && s.percentage != null ? s.percentage + "%" : (a === "valve" || a === "cover") && s.current_position != null && o.state !== "closed" ? s.current_position + "%" : qe(t);
    return [e, c].filter(Boolean).join(" · ");
  };
  function ym(t, e, a) {
    var d, f, h, y, _;
    const o = (d = Ut.areaOf) == null ? void 0 : d.call(Ut, t), s = o && (((f = Ut.rooms.find((x) => x.id === o)) == null ? void 0 : f.name) || ((_ = (y = (h = i()) == null ? void 0 : h.areas) == null ? void 0 : y[o]) == null ? void 0 : _.name)) || "", c = e.button ? An(t, e) : '<div class="tfIcon"' + ke(t, e.icon) + "></div>";
    return '<div class="tfMoreHead tfMoreTileHead' + (e.on ? " on" : "") + '"' + (e.tone ? ' data-tone="' + e.tone + '"' : "") + ur(t) + ">" + (ht != null && ht.back ? '<button class="tfBack" type="button" data-more-back aria-label="Back">' + qh + "</button>" : "") + c + '<div class="tfName"><span class="activityRowName" id="tfMoreTitle">' + W(wt(t)) + '</span><span class="activityRowMeta">' + W(wm(t, s)) + '</span></div><button class="tfBack" type="button" data-more-close aria-label="Close">' + Ic + "</button></div>";
  }
  const xm = ["lock", "alarm_control_panel", "switch", "input_boolean", "fan", "valve", "media_player", "automation", "script", "scene", "button"];
  function Jl(t) {
    var s;
    const e = t.split(".")[0], a = ((s = M[t]) == null ? void 0 : s.state) === "on", o = Oi.includes(e) ? { act: Rt(e, "toggle", t), label: "Turn " + wt(t) + (a ? " off" : " on") } : e === "scene" || e === "script" ? { act: Rt(e, "turn_on", t), label: "Run " + wt(t) } : null;
    return { sections: [], on: a, button: o, icon: $a(t) };
  }
  function km(t) {
    const e = t.split(".")[0];
    if (xm.includes(e) || e === "light" && !J(t)) {
      const s = Yn.includes(e) ? ft(t) : Jl(t);
      return s != null && s.button ? '<div class="tfMoreSpace tfMoreSwitch' + (s.on ? " on" : "") + '"' + (s.tone ? ' data-tone="' + s.tone + '"' : "") + ur(t) + ">" + An(t, s) + "</div>" : "";
    }
    if (e === "cover") return '<div class="tfMoreSpace tfMoreFill"><div data-cover-art="' + W(t) + '"></div></div>';
    if (e === "light" && J(t)) return '<div class="tfMoreSpace tfMoreFill"><div class="tfDacPad" data-dac="more:' + W(t) + '"></div></div>';
    const { big: a, lines: o } = zm(t);
    return '<div class="tfMoreSpace"><div class="tfMoreBig' + (Bt("pos", t) != null ? " live" : "") + '"><span class="tfMoreNum">' + W(a[0]) + "</span>" + (a[1] ? '<span class="tfMoreUnit">' + W(a[1]) + "</span>" : "") + '</div><div class="tfMoreFacts">' + o.map(([s, c]) => '<div class="tfMoreFact"><span>' + W(s) + "</span><span>" + W(c) + "</span></div>").join("") + "</div></div>";
  }
  const Mm = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19,1L17.74,3.75L15,5L17.74,6.26L19,9L20.25,6.26L23,5L20.25,3.75M9,4L6.5,9.5L1,12L6.5,14.5L9,20L11.5,14.5L17,12L11.5,9.5M19,15L17.74,17.74L15,19L17.74,20.25L19,23L20.25,20.25L23,19L20.25,17.74"/></svg>', Sm = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.5,12A1.5,1.5 0 0,1 16,10.5A1.5,1.5 0 0,1 17.5,9A1.5,1.5 0 0,1 19,10.5A1.5,1.5 0 0,1 17.5,12M14.5,8A1.5,1.5 0 0,1 13,6.5A1.5,1.5 0 0,1 14.5,5A1.5,1.5 0 0,1 16,6.5A1.5,1.5 0 0,1 14.5,8M9.5,8A1.5,1.5 0 0,1 8,6.5A1.5,1.5 0 0,1 9.5,5A1.5,1.5 0 0,1 11,6.5A1.5,1.5 0 0,1 9.5,8M6.5,12A1.5,1.5 0 0,1 5,10.5A1.5,1.5 0 0,1 6.5,9A1.5,1.5 0 0,1 8,10.5A1.5,1.5 0 0,1 6.5,12M12,3A9,9 0 0,0 3,12A9,9 0 0,0 12,21A1.5,1.5 0 0,0 13.5,19.5C13.5,19.11 13.35,18.76 13.11,18.5C12.88,18.23 12.73,17.88 12.73,17.5A1.5,1.5 0 0,1 14.23,16H16A5,5 0 0,0 21,11C21,6.58 16.97,3 12,3Z"/></svg>', _m = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="5" width="14" height="14" rx="4"/></svg>', Cm = ["light", "climate", "fan", "humidifier", "water_heater", "alarm_control_panel", "cover", "lock", "valve", "switch", "input_boolean"], Do = (t, e) => '<div class="tfMoreField"><div class="tfMoreLabel">' + W(t) + "</div>" + e + "</div>", Qa = (t, e) => Ha("tfSeg", t, e), Ql = (t, e, a, o, s, c) => '<div class="tfBar tfPopBar ' + t + '" role="slider" tabindex="0" aria-label="' + W(o) + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + Math.round(a) + '" aria-valuetext="' + W(s) + '" data-drag="' + W(t + "|" + e) + '"><i style="width:' + Math.max(0, Math.min(100, a)) + '%"><output class="tfBarVal">' + W(s) + "</output></i>" + (c ? '<span class="tfBarIcon"' + ke("", c, o) + "></span>" : "") + "</div>", Wn = (t, e) => '<div class="tfMoreSpace tfMoreSwitch' + (e.on ? " on" : "") + '"' + (e.tone ? ' data-tone="' + e.tone + '"' : "") + ur(t) + ">" + An(t, e) + "</div>", tc = (t, e, a) => '<div class="tfMoreSpace"><div class="tfMoreBig"><span class="tfMoreNum">' + W(t) + "</span>" + (e ? '<span class="tfMoreUnit">' + W(e) + "</span>" : "") + '</div><div class="tfMoreFacts">' + a.filter(([, o]) => o != null && o !== "").map(([o, s]) => '<div class="tfMoreFact"><span>' + W(o) + "</span><span>" + W(s) + "</span></div>").join("") + "</div></div>", hp = () => '<input class="tfMoreCode" type="password" inputmode="numeric" autocomplete="off" placeholder="Code" aria-label="Code" data-code value="' + W((ht == null ? void 0 : ht.code) || "") + '">', ks = (t, e, a, o, s) => ({ label: o, pressed: s, html: null, coded: [t, e, a].join("|") }), up = (t, e) => '<div class="tfSeg" role="group" aria-label="' + W(t) + '">' + e.map((a) => '<button type="button" data-coded="' + W(a.coded) + '" aria-pressed="' + !!a.pressed + '">' + W(a.label) + "</button>").join("") + "</div>", fp = (t, e, a) => Qa(wt(t), [{ label: "Off", act: Rt(e, "turn_off", t), pressed: !a }, { label: "On", act: Rt(e, "turn_on", t), pressed: a }]), wr = /* @__PURE__ */ new Map(), Am = [0, 33, 67, 100], Lm = [{ label: "Off", a: 180 }, { label: "Low", a: 240 }, { label: "Medium", a: 300 }, { label: "High", a: 360 }];
  function yr(t, e = "phys") {
    if (!E || !M[t]) return null;
    const a = t.split(".")[0], o = M[t].attributes, s = N === "rocker" ? "rocker" : "toggle";
    return a === "light" ? e === "physon" ? s : Hr(t).some((c) => c !== "onoff") ? "lightdial" : s : a === "climate" ? Number.isFinite(Number(o.temperature)) ? "dial" : null : a === "fan" ? o.percentage != null ? "rotary" : s : ["switch", "input_boolean", "lock", "automation", "siren"].includes(a) ? s : a === "cover" ? o.current_position == null ? s : null : a === "valve" ? "guarded" : a === "scene" || a === "script" || a === "button" ? "push" : null;
  }
  const Ms = (t, e = "phys") => '<div class="tfMoreSpace tfPhys" data-pv="' + e + '" data-phys="' + W(t) + '"></div>', ec = (t) => {
    const e = t.split(".")[0], a = M[t].state;
    return e === "lock" ? a === "locked" : e === "cover" ? a !== "closed" : a === "on";
  }, mp = (t, e, a) => (t === "lock" ? Ye("lock", a ? "lock" : "unlock", e) : t === "cover" ? Ye("cover", a ? "open_cover" : "close_cover", e) : Ye(t, a ? "turn_on" : "turn_off", e)).catch(() => {
  }), Tm = (t) => t === "lock" ? ["Locked", "Unlocked"] : t === "cover" ? ["Open", "Closed"] : ["On", "Off"], Dm = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21,16.5C21,16.88 20.79,17.21 20.47,17.38L12.57,21.82C12.41,21.94 12.21,22 12,22C11.79,22 11.59,21.94 11.43,21.82L3.53,17.38C3.21,17.21 3,16.88 3,16.5V7.5C3,7.12 3.21,6.79 3.53,6.62L11.43,2.18C11.59,2.06 11.79,2 12,2C12.21,2 12.41,2.06 12.57,2.18L20.47,6.62C20.79,6.79 21,7.12 21,7.5V16.5M12,4.15L6.04,7.5L12,10.85L17.96,7.5L12,4.15M5,15.91L11,19.29V12.58L5,9.21V15.91M19,15.91V9.21L13,12.58V19.29L19,15.91Z"/></svg>', gp = (t) => [{ name: "Physical", svg: Dm, mode: "phys" }, ...t != null && t.length ? t : [{ name: "Control", svg: ca, mode: "" }]], Em = (t) => t <= 0 ? 0 : t <= 33 ? 1 : t <= 67 ? 2 : 3;
  function Ci(t, e) {
    const a = M[t], o = a.attributes, s = a.state === "on";
    return e === "fader" ? [s ? so(a) / 100 : 0] : e === "dial" ? [Number(o.temperature), Number.isFinite(Number(o.current_temperature)) ? Number(o.current_temperature) : null] : e === "rotary" ? [s ? Em(Number(o.percentage) || 0) : 0] : e === "guarded" ? [a.state === "open" || a.state === "opening"] : [ec(t)];
  }
  function Bm(t, e, a = "phys") {
    const o = document.createElement("div");
    o.className = "tfMoreSpace tfPhys";
    const s = t.split(".")[0], c = M[t].attributes, d = { id: t, kind: e, pv: a, el: o, quiet: 0, timers: {} }, f = (C, A = 260, I = "one") => {
      d.quiet = performance.now() + 2500, clearTimeout(d.timers[I]), d.timers[I] = setTimeout(C, A);
    }, h = { camera: S, fill: D === "fill", label: wt(t) };
    if (e === "push" && (d.ctl = new Zg(o, { ...h, onChange: () => Ye(s, s === "button" ? "press" : "turn_on", t).catch(() => {
    }) })), e === "rocker" && (d.ctl = new Oc(o, { ...h, on: ec(t), onChange: (C) => f(() => mp(s, t, C), 0) })), e === "toggle" && (d.ctl = new Rh(o, { ...h, on: ec(t), labels: Tm(s), onChange: (C) => f(() => mp(s, t, C), 0) })), e === "lightdial") {
      const C = yp(o, h, t, (A, I) => f(() => Rm(t, A, I).catch(() => {
      }), A === "bright" ? 260 : 300, A));
      d.ctls = C.ctls, d.sync = C.sync;
    }
    if (e === "fader" && (d.ctl = new Kg(o, { ...h, value: Ci(t, e)[0], onChange: (C) => f(() => (Math.round(C * 100) ? Ye("light", "turn_on", t, { brightness_pct: Math.round(C * 100) }) : Ye("light", "turn_off", t)).catch(() => {
    })) })), e === "dial") {
      const [C, A] = Ci(t, e), I = Number(c.min_temp), F = Number(c.max_temp);
      d.ctl = new Ph(o, { ...h, value: C, now: A ?? C, min: Number.isFinite(I) ? I : 7, max: Number.isFinite(F) ? F : 35, onChange: (B) => f(() => Ye("climate", "set_temperature", t, { temperature: B }).catch(() => {
      }), 450) });
    }
    e === "rotary" && (d.ctl = new Xg(o, { ...h, positions: Lm, index: Ci(t, e)[0], onChange: (C) => f(() => (C ? Ye("fan", "set_percentage", t, { percentage: Am[C] }) : Ye("fan", "turn_off", t)).catch(() => {
    })) })), e === "guarded" && (d.ctl = new Jg(o, { ...h, on: Ci(t, e)[0], onChange: (C) => f(() => Ye("valve", C ? "open_valve" : "close_valve", t).catch(() => {
    }), 0) })), d.ctls || (d.ctls = [d.ctl], d.sync = () => d.ctl.show(...Ci(t, e))), d.fit = () => d.ctls.forEach((C) => {
      const A = C.svg.parentElement.getBoundingClientRect();
      C.setBox(A.width, A.height);
    });
    const y = new ResizeObserver(d.fit);
    d.ctls.forEach((C) => y.observe(C.svg.parentElement)), d.ro = y;
    const _ = "phys|" + t;
    o.addEventListener("pointerdown", () => {
      ha.add(_), jt(_);
    });
    const x = () => {
      ha.has(_) && (ha.delete(_), xo && Ne());
    };
    return o.addEventListener("pointerup", x), o.addEventListener("pointercancel", x), d;
  }
  function bp(t) {
    t.querySelectorAll("[data-phys]").forEach((e) => {
      const a = e.dataset.phys, o = e.dataset.pv || "phys", s = yr(a, o), c = a + "|" + o;
      if (!s) {
        e.remove();
        return;
      }
      let d = wr.get(c);
      (!d || d.kind !== s) && (d = Bm(a, s, o), wr.set(c, d)), d.el.dataset.pv = o, e.replaceWith(d.el), d.fit(), vp(d);
    });
  }
  function vp(t) {
    !M[t.id] || performance.now() < t.quiet || t.sync();
  }
  const wp = () => {
    wr.forEach((t, e) => {
      var a;
      t.el.isConnected ? vp(t) : ((a = t.ro) == null || a.disconnect(), wr.delete(e));
    });
  }, Pm = {
    bright: () => ({ min: 0, max: 100, step: 1, tick: 2, major: 25, now: 0, labelOf: (t) => t % 50 === 0 ? t + "%" : null, title: "Brightness" }),
    colour: () => ({ min: 0, max: 360, step: 5, tick: 10, major: 3, tint: (t) => "hsl(" + t + ",100%,55%)", labelOf: () => null, title: "Colour" }),
    warm: (t) => {
      const [e, a] = So(t);
      return { min: e, max: a, step: 50, tick: 100, major: 5, tint: Im, labelOf: () => null, title: "Tone", reverse: !0 };
    }
    // white on the left to orange on the right // no numbers on it (Matt, 25 Nov): the colours say it
  };
  function yp(t, e, a, o) {
    const s = a ? Hr(a) : ["hs", "color_temp"], c = s.some((I) => ya.includes(I)), d = s.includes("color_temp"), f = (I) => {
      if (!a) return { bright: 64, colour: 30, warm: 3e3 }[I];
      const [F, , B, L] = Nm(a);
      return I === "bright" ? Math.round(F * 100) : I === "colour" ? B ?? 30 : L ?? Math.round(So(a).reduce((tt, H) => tt + H) / 2);
    };
    let h = c ? "colour" : d ? "warm" : null;
    const y = (I) => ({ ...Pm[I](a), value: f(I) }), _ = document.createElement("div");
    _.className = "tfPhysLightDial", t.appendChild(_);
    const x = document.createElement("div");
    x.className = "tfPhysCell dial", _.appendChild(x);
    const C = new Qg(x, {
      ...e,
      bright: y("bright"),
      second: h ? y(h) : null,
      onChange: (I, F) => o(I === "bright" ? "bright" : h, F)
    }), A = [C];
    if (c && d) {
      const I = document.createElement("div");
      I.className = "tfPhysCell mini", _.appendChild(I);
      const F = new Oc(I, {
        ...e,
        label: "Outer ring sets colour or tone",
        on: !0,
        labels: ["Colour", "Tone"],
        textSize: 9,
        bare: !0,
        onChange: (B) => {
          h = B ? "colour" : "warm", C.setSecond(y(h));
        }
      });
      A.push(F);
    }
    return { ctls: A, sync: () => {
      a && (C.show("bright", f("bright")), h && C.show("second", f(h)));
    } };
  }
  const Rm = (t, e, a) => {
    var o;
    return e === "bright" ? a ? Ye("light", "turn_on", t, { brightness_pct: a }) : Ye("light", "turn_off", t) : e === "colour" ? Ye("light", "turn_on", t, { hs_color: [a % 360, ((o = M[t].attributes.hs_color) == null ? void 0 : o[1]) || 100] }) : Ye("light", "turn_on", t, { color_temp_kelvin: a });
  }, Hm = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="M12 2a10 10 0 1 1 0 20a10 10 0 0 1 0-20Zm0 3a7 7 0 1 0 0 14a7 7 0 0 0 0-14Zm-1 2h2v5h-2Z"/></svg>', Om = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 15h12a3 3 0 0 1 0 6H6a3 3 0 0 1 0-6Zm5-11h2v10h-2Zm1-2a2.5 2.5 0 1 1 0 5a2.5 2.5 0 0 1 0-5Z"/></svg>', Nm = (t) => {
    const e = M[t], a = e.attributes, o = e.state === "on", s = a.hs_color ? Math.round(a.hs_color[0] / 5) * 5 : null, c = a.color_temp_kelvin ? Math.round(a.color_temp_kelvin / 50) * 50 : null;
    return [so(e) / 100, o, s, c];
  }, Im = (t) => {
    const e = t / 100, a = (d) => Math.max(0, Math.min(255, Math.round(d))), o = e <= 66 ? 255 : 329.698727446 * Math.pow(e - 60, -0.1332047592), s = e <= 66 ? 99.4708025861 * Math.log(e) - 161.1195681661 : 288.1221695283 * Math.pow(e - 60, -0.0755148492), c = e >= 66 ? 255 : e <= 19 ? 0 : 138.5177312231 * Math.log(e - 10) - 305.0447927307;
    return "rgb(" + a(o) + "," + a(s) + "," + a(c) + ")";
  };
  function Fm(t) {
    const e = jm(t);
    if (e && yr(t) && t.startsWith("light.") && yr(t) === "lightdial") {
      const a = e.pages[0].tabs || [], o = (s) => a.find((c) => c.mode === s);
      e.pages[0].space += Ms(t, "phys") + Ms(t, "physon"), e.pages[0].tabs = [{ name: "Dial", svg: Hm, mode: "phys" }, { name: "On and off", svg: Om, mode: "physon" }, o("dac"), o("") || { name: "Sliders", svg: ca, mode: "" }, o("colour")].filter(Boolean);
    } else e && yr(t) && (e.pages[0].space += Ms(t), e.pages[0].tabs = gp(e.pages[0].tabs));
    return e;
  }
  const Wm = [
    [/rainbow|prism/, "mdi:looks"],
    [/candle/, "mdi:candle"],
    [/fire|flame/, "mdi:fire"],
    [/strobe|flash|lightning/, "mdi:flash"],
    [/loop|cycle|colou?r ?loop|rotate|chase/, "mdi:sync"],
    [/breath|pulse|heart/, "mdi:heart-pulse"],
    [/ocean|sea|wave|water/, "mdi:waves"],
    [/police|siren|alarm/, "mdi:alarm-light"],
    [/christmas|xmas|holiday/, "mdi:pine-tree"],
    [/sunrise|sunset|dawn|dusk/, "mdi:weather-sunset"],
    [/night|moon/, "mdi:weather-night"],
    [/party|disco|dance/, "mdi:party-popper"],
    [/music|beat/, "mdi:music"],
    [/star|twinkle|sparkle|glitter/, "mdi:star-four-points"],
    [/forest|leaf|nature|spring/, "mdi:leaf"],
    [/snow|winter|ice/, "mdi:snowflake"]
  ], qm = (t) => {
    var e;
    return ((e = Wm.find(([a]) => a.test(t.toLowerCase()))) == null ? void 0 : e[1]) || "mdi:creation";
  };
  function Vm(t) {
    var f;
    const e = Yt(t), a = ((f = M[t]) == null ? void 0 : f.state) === "on", o = (e.effect_list || []).filter((h) => h && !/^(none|off)$/i.test(h)), s = Object.keys(M).filter((h) => h.startsWith("scene.") && (Yt(h).entity_id || []).includes(t)).sort((h, y) => wt(h).localeCompare(wt(y)));
    if (!o.length && !s.length) return "";
    const c = (h, y, _, x, C) => '<button class="tfFx" type="button" aria-pressed="' + C + '" data-act="' + x + '"><span class="tfIcon"' + ke(_, y, h) + '></span><span class="tfFxName">' + W(h) + "</span></button>", d = (h, y) => '<div class="tfFxGroup"><div class="tfMoreGroupName">' + h + '</div><div class="tfFxGrid">' + y.join("") + "</div></div>";
    return '<div class="tfFxSpace">' + (o.length ? d("Effects", o.map((h) => c(h, qm(h), "", Rt("light", "turn_on", t, { effect: h }), a && e.effect === h))) : "") + (s.length ? d("Scenes", s.map((h) => c(wt(h), Yt(h).icon || "mdi:palette", h, Rt("scene", "turn_on", h), !1))) : "") + "</div>";
  }
  function jm(t) {
    var c, d, f;
    const e = t.split(".")[0], a = M[t], o = a.attributes;
    if (!Cm.includes(e)) return null;
    const s = Yn.includes(e) || Oi.includes(e) ? ft(t) : Jl(t);
    if (e === "light") {
      const h = a.state === "on", y = Hr(t), [_, x] = So(t), C = Bt("bright", t, h ? so(a) : 0), A = Bt("ctf", t, h && o.color_mode === "color_temp" ? o.color_temp_kelvin : null), I = Bt("huev", t, h && ya.includes(o.color_mode) && o.hs_color ? o.hs_color[0] : null), F = y.includes("color_temp"), B = y.some((sa) => ya.includes(sa)), L = J(t), tt = (sa, Eo, xr, Ti) => '<div class="tfBar tfVBar ' + sa + '" data-axis="y" role="slider" tabindex="0" aria-orientation="vertical" aria-label="' + W(wt(t) + " " + Eo.toLowerCase()) + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + Math.round(xr) + '" data-drag="' + sa + "|" + W(t) + '">' + Ti + "</div>", H = (sa, Eo, xr = "") => '<div class="tfVCol' + xr + '">' + Eo + "</div>", $ = !h && Ya[t] != null ? '<span class="tfVWas" aria-hidden="true" style="bottom:' + Ya[t] + '%"></span>' : "", ot = H("Brightness", tt("bright", "Brightness", C, '<i style="height:' + C + '%"></i>' + $ + '<span class="tfBarIcon"' + ke("", "mdi:white-balance-sunny", "Brightness") + "></span>"));
      h && Ra(t, o.color_mode === "color_temp" ? o.color_temp_kelvin : null, ya.includes(o.color_mode) && o.hs_color ? o.hs_color[0] : null);
      const yt = Gr[t] || {}, Lt = A ?? yt.k ?? Math.round((_ + x) / 2), Wt = I ?? yt.h ?? 0, mt = Math.max(0, Math.min(1, (Lt - _) / Math.max(1, x - _))), Ct = (sa, Eo, xr, Ti, to) => '<div class="tfBar tfVBar tfWheel ' + sa + (to ? "" : " tfWheelOff") + '" style="--f:' + Math.round(xr * 1e4) / 1e4 + ";--pick:" + jo(sa, xr) + ";background-image:" + gr(sa) + '" data-axis="y" role="slider" tabindex="0" aria-orientation="vertical" aria-label="' + W(wt(t) + " " + Eo.toLowerCase()) + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + Math.round(Ti) + '" data-drag="' + sa + "|" + W(t) + '"><b></b>' + // off, Warmth keeps the same thin line as Brightness, across its marker where it was last (Matt, 8 Dec)
      (!to && sa === "ctf" ? '<span class="tfVWas tfVWasWheel" aria-hidden="true"></span>' : "") + "</div>", ae = F ? H("Warmth", Ct("ctf", "Warmth", mt, mt * 100, h && A != null), " tfVWarm") : "", re = B ? H("Colour", Ct("huev", "Colour", Wt / 360, Wt / 3.6, h && I != null), " tfVColour") : "", he = '<div class="tfVCols">' + ot + (ae || re ? '<div class="tfVSwap">' + ae + re + "</div>" : "") + "</div>", be = L ? '<div class="tfLightPad"><div class="tfDacPad" data-dac="more:' + W(t) + '"></div></div>' : "", qt = [B && { name: "Colour", svg: Sm, mode: "colour" }, L && { name: "Dual Axis Controller", svg: _m, mode: "dac" }, { name: "Sliders", svg: ca, mode: "" }].filter(Boolean), zt = Vm(t), Ze = { name: "Control", svg: ca, space: '<div class="tfMoreSpace tfLightSpace">' + he + be + "</div>", rows: [], tabs: qt.length > 1 || zt ? qt : [] };
      return { infoButton: !0, pages: zt ? [Ze, { name: "Effects", svg: Mm, space: zt, rows: [] }] : [Ze] };
    }
    if (e === "climate") {
      const h = o.target_temp_step || 0.5, y = Number(o.temperature), _ = Number(o.target_temp_low), x = Number(o.target_temp_high), C = (B) => Rt("climate", "set_temperature", t, B), A = (B, L, tt, H, $) => (L == null ? void 0 : L.length) && Do(B, Qa(B, L.map((ot) => ({ label: $t(ot), act: Rt("climate", H, t, { [$]: ot }), pressed: (tt === "state" ? a.state : o[tt]) === ot })))), I = Number.isFinite(_) && Number.isFinite(x) && Do("Range", '<div class="tfMoreRange">' + Ma("Low", ze(_) + " °C", C({ target_temp_low: _ - h, target_temp_high: x }), C({ target_temp_low: _ + h, target_temp_high: x })) + Ma("High", ze(x) + " °C", C({ target_temp_low: _, target_temp_high: x - h }), C({ target_temp_low: _, target_temp_high: x + h })) + "</div>"), F = Number(o.humidity);
      return { pages: [{
        name: "Control",
        svg: ca,
        space: tc(ze(o.current_temperature), "°C", [["Target", Number.isFinite(y) ? ze(y) + " °C" : null], ["Humidity", o.current_humidity != null ? o.current_humidity + "%" : null], ["Action", o.hvac_action && $t(o.hvac_action)]]),
        rows: [
          Number.isFinite(y) && Ma("Target temperature", ze(y) + " °C", C({ temperature: y - h }), C({ temperature: y + h })),
          I,
          A("Mode", o.hvac_modes, "state", "set_hvac_mode", "hvac_mode"),
          A("Fan", o.fan_modes, "fan_mode", "set_fan_mode", "fan_mode"),
          A("Swing", o.swing_modes, "swing_mode", "set_swing_mode", "swing_mode"),
          A("Preset", o.preset_modes, "preset_mode", "set_preset_mode", "preset_mode"),
          Number.isFinite(F) && o.min_humidity != null && Do("Humidity", Ma("Target humidity", F + "%", Rt("climate", "set_humidity", t, { humidity: F - 1 }), Rt("climate", "set_humidity", t, { humidity: F + 1 })))
        ]
      }] };
    }
    if (e === "fan") {
      const h = a.state === "on", y = Bt("fan", t, h && Number(o.percentage) || 0), _ = o.percentage != null;
      return { pages: [{ name: "Control", svg: ca, space: Wn(t, s), rows: _ ? [
        Ql("fan", t, y, wt(t) + " speed", y + "%", "mdi:fan"),
        o.oscillating != null && Do("Oscillate", Qa("Oscillate", [{ label: "Off", act: Rt("fan", "oscillate", t, { oscillating: !1 }), pressed: !o.oscillating }, { label: "On", act: Rt("fan", "oscillate", t, { oscillating: !0 }), pressed: !!o.oscillating }])),
        o.direction && Do("Direction", Qa("Direction", [["forward", "Forward"], ["reverse", "Reverse"]].map(([x, C]) => ({ label: C, act: Rt("fan", "set_direction", t, { direction: x }), pressed: o.direction === x })))),
        ((c = o.preset_modes) == null ? void 0 : c.length) && Do("Preset", Qa("Preset", o.preset_modes.map((x) => ({ label: $t(x), act: Rt("fan", "set_preset_mode", t, { preset_mode: x }), pressed: o.preset_mode === x }))))
      ] : [fp(t, "fan", h)] }] };
    }
    if (e === "humidifier") {
      const h = Number(o.humidity);
      return { pages: [{ name: "Control", svg: ca, space: tc(String(o.current_humidity), "%", [["Target", Number.isFinite(h) ? h + "%" : null], ["Action", o.action && $t(o.action)]]), rows: [
        Number.isFinite(h) && Ma("Target humidity", h + "%", Rt("humidifier", "set_humidity", t, { humidity: h - 1 }), Rt("humidifier", "set_humidity", t, { humidity: h + 1 })),
        ((d = o.available_modes) == null ? void 0 : d.length) && Do("Mode", Qa("Mode", o.available_modes.map((y) => ({ label: $t(y), act: Rt("humidifier", "set_mode", t, { mode: y }), pressed: o.mode === y }))))
      ] }] };
    }
    if (e === "water_heater") {
      const h = Number(o.temperature), y = o.target_temp_step || 1;
      return { pages: [{ name: "Control", svg: ca, space: tc(ze(o.current_temperature).replace(/\.0$/, ""), "°C", [["Target", Number.isFinite(h) ? String(h).replace(/\.0$/, "") + " °C" : null], ["Mode", $t(o.operation_mode || a.state)]]), rows: [
        Number.isFinite(h) && Ma("Target temperature", h + " °C", Rt("water_heater", "set_temperature", t, { temperature: h - y }), Rt("water_heater", "set_temperature", t, { temperature: h + y })),
        ((f = o.operation_list) == null ? void 0 : f.length) && Do("Mode", Qa("Mode", o.operation_list.map((_) => ({ label: $t(_), act: Rt("water_heater", "set_operation_mode", t, { operation_mode: _ }), pressed: (o.operation_mode || a.state) === _ })))),
        o.away_mode != null && Do("Away", Qa("Away", [{ label: "Off", act: Rt("water_heater", "set_away_mode", t, { away_mode: !1 }), pressed: o.away_mode !== "on" }, { label: "On", act: Rt("water_heater", "set_away_mode", t, { away_mode: !0 }), pressed: o.away_mode === "on" }]))
      ] }] };
    }
    if (e === "alarm_control_panel") {
      const h = [...ou, ["armed_vacation", "Vacation", "alarm_arm_vacation", 32]].filter(([, , , x]) => !x || xe(t, x)), y = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "clear", "0", "back"], _ = '<div class="tfMoreSpace tfMoreKeypad">' + hp() + '<div class="tfKeypad">' + y.map((x) => '<button type="button" data-key="' + x + '"' + (x === "back" ? ' aria-label="Delete"' : "") + ">" + (x === "clear" ? "Clear" : x === "back" ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22,3H7C6.31,3 5.77,3.35 5.41,3.88L0,12L5.41,20.11C5.77,20.64 6.31,21 7,21H22A2,2 0 0,0 24,19V5A2,2 0 0,0 22,3M22,19H7.07L2.4,12L7.06,5H22V19M10.41,17L14,13.41L17.59,17L19,15.59L15.41,12L19,8.41L17.59,7L14,10.59L10.41,7L9,8.41L12.59,12L9,15.59L10.41,17Z"/></svg>' : x) + "</button>").join("") + "</div></div>";
      return { pages: [{ name: "Control", svg: ca, space: _, rows: [up(wt(t), h.map(([x, C, A]) => ks("alarm_control_panel", A, t, C, a.state === x)))] }] };
    }
    if (e === "cover") {
      if (o.current_position == null) return { pages: [{ name: "Control", svg: ca, space: Wn(t, s), rows: [Qa(wt(t), [{ label: "Open", act: Rt("cover", "open_cover", t), pressed: a.state !== "closed" }, { label: "Close", act: Rt("cover", "close_cover", t), pressed: a.state === "closed" }])] }] };
      const h = a.state === "opening" || a.state === "closing", y = Ir(t), _ = Fr(t);
      return { pages: [{ name: "Control", svg: ca, space: '<div class="tfMoreSpace tfMoreArt"><div data-cover-art="' + W(t) + '"></div></div>', rows: [
        xe(t, Fc) && zo(t, y),
        _ != null && Do("Tilt", Ql("tiltp", t, Bt("tiltp", t, _), wt(t) + " tilt", Math.round(Bt("tiltp", t, _)) + "%")),
        Qa(wt(t), [xe(t, Uh) && { label: "Open", act: Rt("cover", "open_cover", t), disabled: y >= 100 && !h }, xe(t, Zh) && { label: "Stop", act: Rt("cover", "stop_cover", t) }, xe(t, Yh) && { label: "Close", act: Rt("cover", "close_cover", t), disabled: y <= 0 && !h }])
      ] }] };
    }
    if (e === "lock")
      return { pages: [{ name: "Control", svg: ca, space: Wn(t, s), rows: [
        hp(),
        up(wt(t), [ks("lock", "lock", t, "Lock", a.state === "locked"), ks("lock", "unlock", t, "Unlock", a.state === "unlocked"), xe(t, au) && ks("lock", "open", t, "Open", a.state === "open")].filter(Boolean))
      ] }] };
    if (e === "valve") {
      const h = a.state === "open";
      if (o.current_position == null) return { pages: [{ name: "Control", svg: ca, space: Wn(t, s), rows: [Qa(wt(t), [{ label: "Open", act: Rt("valve", "open_valve", t), pressed: h }, { label: "Close", act: Rt("valve", "close_valve", t), pressed: !h }])] }] };
      const y = Bt("valve", t, Number(o.current_position) || 0);
      return { pages: [{ name: "Control", svg: ca, space: Wn(t, s), rows: [
        Ql("valve", t, y, wt(t) + " position", Math.round(y) + "%", "mdi:valve"),
        Qa(wt(t), [{ label: "Open", act: Rt("valve", "open_valve", t) }, xe(t, 8) && { label: "Stop", act: Rt("valve", "stop_valve", t) }, { label: "Close", act: Rt("valve", "close_valve", t) }])
      ] }] };
    }
    return { pages: [{ name: "Control", svg: ca, space: Wn(t, s), rows: [fp(t, e, a.state === "on")] }] };
  }
  function zm(t) {
    var _;
    const e = M[t], a = Yt(t), o = t.split(".")[0], s = (((_ = Fn[o]) == null ? void 0 : _.call(Fn, a)) || []).filter(([, x]) => x != null && x !== ""), c = (x) => {
      const C = s.findIndex(([A]) => A === x);
      return C < 0 ? null : s.splice(C, 1)[0][1];
    }, d = (x) => {
      const C = String(x).match(/^(-?[\d.,]+)\s*(.*)$/);
      return C ? [C[1], C[2]] : [String(x), ""];
    }, f = () => [$t(String(e.state).replace(/_/g, " ")), ""];
    let h;
    o === "light" ? (c("Brightness"), h = e.state === "on" && Wo(t) ? [String(so(e)), "%"] : f()) : o === "climate" ? h = d(c("Current temperature") || ze(a.current_temperature) + " °C") : o === "cover" ? (c("Position"), h = a.current_position != null ? [String(ka(t)), "%"] : f()) : o === "humidifier" ? h = d(c("Current humidity") || e.state) : o === "vacuum" ? h = d(c("Battery") || e.state) : o === "plant" ? h = d(c("Moisture") || e.state) : ["media_player", "lock", "alarm_control_panel", "valve"].includes(o) ? h = f() : h = d(e.state + (a.unit_of_measurement ? " " + a.unit_of_measurement : ""));
    const y = s.length ? s.slice(0, 4) : [["State", qe(t)]];
    return { big: h, lines: y };
  }
  function Gm(t) {
    var y, _, x, C, A, I, F;
    const e = M[t], a = i(), o = (y = a == null ? void 0 : a.entities) == null ? void 0 : y[t], s = o != null && o.device_id ? (_ = a == null ? void 0 : a.devices) == null ? void 0 : _[o.device_id] : null, c = '<div class="tfMoreGraph"><div class="tfMoreGroupName">Last 24 hours</div><svg class="tfGraph tfDay" data-day="' + W(t) + '" role="img" aria-label="' + W(wt(t)) + ', last 24 hours"></svg></div>', d = (x = Ut.areaOf) == null ? void 0 : x.call(Ut, t), f = d && (((C = Ut.rooms.find((B) => B.id === d)) == null ? void 0 : C.name) || ((I = (A = a == null ? void 0 : a.areas) == null ? void 0 : A[d]) == null ? void 0 : I.name)) || "", h = [
      ...((F = Fn[t.split(".")[0]]) == null ? void 0 : F.call(Fn, Yt(t))) || [],
      ["Changed", e.last_changed && ni(Date.parse(e.last_changed))],
      ["Area", f],
      ["Device", s && (s.name_by_user || s.name)],
      ["Integration", (o == null ? void 0 : o.platform) && $t(o.platform.replace(/_/g, " "))],
      ["Entity", t]
    ].filter(([, B]) => B != null && B !== "");
    return c + '<div class="tfMoreRows">' + h.map(([B, L]) => '<div class="tfMoreRow"><span>' + W(B) + "</span><span>" + W(L) + "</span></div>").join("") + "</div>" + fm(t) + (s ? '<button class="tfDetailsBtn tfMoreLink" type="button" data-path="/config/devices/device/' + W(o.device_id) + '"><span>Device page</span>' + zc + "</button>" : "");
  }
  const $m = () => "";
  let ac = "";
  function oc(t) {
    var e;
    ht && (ht.details = t, qn(), (e = At.querySelector(t ? "[data-details-close]" : "[data-details]")) == null || e.focus({ preventScroll: !0 }));
  }
  const Ss = (t) => {
    const e = M[t], a = ka(t), o = Ir(t);
    return { kind: Rc(e), name: wt(t), text: qe(t), pos: a, target: Math.abs(o - a) > 0.5 ? o : null, moving: e.state === "opening" || e.state === "closing", tilt: Fr(t) ?? 100, canSet: xe(t, Fc) };
  };
  function rc(t) {
    t.querySelectorAll("[data-cover-art]").forEach((e) => {
      const a = e.dataset.coverArt, o = e.dataset.artKey || "more:" + a;
      let s = ja.get(o);
      s || (s = Wg({ onMove: (c) => Ai(a, c), onSet: (c) => {
        Ai(a, c), jn("pos", a);
      } }), s.coverId = a, ja.set(o, s)), e.replaceWith(s.el), s.update(Ss(a));
    });
  }
  const xp = (t) => [...ja.values()].filter((e) => e.coverId === t), nc = () => ja.forEach((t) => {
    M[t.coverId] && t.update(Ss(t.coverId));
  }), kp = () => {
    ja.forEach((t, e) => {
      t.el.isConnected || (t.destroy(), ja.delete(e));
    }), nc();
  };
  function qn() {
    var c, d;
    if (!ht || !(bm(ht.id) || M[ht.id])) {
      At.hidden = !0;
      return;
    }
    if (ye().some((f) => f.endsWith("|" + ht.id))) {
      xo = !0, nc();
      return;
    }
    const t = vm(ht.id), e = At.querySelector(".tfMore");
    if (!t) {
      As();
      return;
    }
    const a = cp(At), o = $m(ht.id), s = ht.frame ? ht.frame.wide : ht.id.startsWith("summary:") || ht.id.startsWith("group:");
    if (At.hidden || !e || t.length !== To.length || e.classList.contains("wide") !== s) {
      const f = cc ? ht.scroll || 0 : !At.hidden && e ? e.scrollTop : 0;
      if (At.innerHTML = '<div class="tfMorePair' + (At.hidden ? "" : " still") + '" role="dialog" aria-modal="true" aria-labelledby="tfMoreTitle"><section class="tfMore' + (s ? " wide" : "") + '"' + (ht.frame ? ' style="height:' + ht.frame.h + 'px"' : "") + ' tabindex="-1">' + t.join("") + "</section></div>", ac = o, At.classList.toggle("wide", s), At.hidden = !1, Xl(), rc(At), bp(At), Et(At), Ga(At), At.querySelectorAll("[data-day]").forEach((h) => Lp(h.dataset.day, h, ht.at)), _p(At), f && (At.querySelector(".tfMore").scrollTop = f), Mp(), Yl(At, a), !At.contains(r.activeElement)) {
        const h = At.querySelector("[data-more-close]");
        (c = h != null && h.offsetParent ? h : At.querySelector(".tfMore")) == null || c.focus({ preventScroll: !0 });
      }
    } else {
      if (t.forEach((f, h) => {
        var C, A;
        if (f === To[h] || f.includes("data-cover-art") || e.children[h].contains((A = (C = r.activeElement) == null ? void 0 : C.matches) != null && A.call(C, "input,select") ? r.activeElement : null)) return;
        if (ye().some((I) => e.children[h].querySelector('[data-drag="' + CSS.escape(I) + '"]'))) {
          xo = !0;
          return;
        }
        const y = document.createElement("div");
        y.innerHTML = f;
        const _ = [...e.children[h].querySelectorAll(".tfMoreCtl,.tfMorePage")].map((I) => I.scrollTop), x = Zl(e.children[h], y.firstElementChild);
        x.querySelectorAll(".tfMoreCtl,.tfMorePage").forEach((I, F) => {
          _[F] && (I.scrollTop = _[F]);
        }), Ga(x), _p(x), bp(x), Et(x);
      }), o !== ac) {
        const f = At.querySelector(".tfMoreSideBody");
        f && (f.innerHTML = o), ac = o;
      }
      e.querySelectorAll("[data-day]").forEach((f) => {
        f.innerHTML || Lp(f.dataset.day, f, ht.at);
      }), Mp(), At.contains(r.activeElement) || Yl(At, a);
    }
    (d = At.querySelector(".tfMorePair")) == null || d.classList.toggle("details", !!(ht.details && o)), To = t, nc();
  }
  function Mp() {
    const t = At.querySelector("[data-more-pages]");
    !t || !ht || (t.scrollTo({ left: (ht.page || 0) * t.clientWidth, behavior: "instant" }), sc(), ic(t));
  }
  function ic(t) {
    const e = t.children[(ht == null ? void 0 : ht.page) || 0];
    e && (t.style.height = e.scrollHeight + "px");
  }
  function sc() {
    var c;
    const t = (ht == null ? void 0 : ht.page) || 0;
    At.querySelectorAll("[data-more-page]").forEach((d) => {
      const f = Number(d.dataset.morePage) === t && (d.dataset.moreMode == null || d.dataset.moreMode === (ht.mode || ""));
      if (d.hasAttribute("data-more-toggle")) {
        d.setAttribute("aria-pressed", String(f));
        return;
      }
      d.setAttribute("aria-selected", String(f)), d.tabIndex = f ? 0 : -1;
    }), (c = At.querySelector("[data-more-pages]")) == null || c.classList.toggle("tfMoreHold", !!ht.mode && t === 0);
    const e = At.querySelector(".tfMoreDrop"), a = e == null ? void 0 : e.querySelector('.tfMoreDropMenu [aria-selected="true"] svg');
    a && (e.querySelector(".tfMoreDropNow").innerHTML = a.outerHTML);
    const o = At.querySelector(".tfMorePageIcons>.rubberIndicator"), s = At.querySelector('.tfMorePageIcons>[aria-selected="true"]');
    o && (s != null && s.offsetWidth) ? (o.style.transition = "none", o.style.left ? Ii(o, o.offsetLeft, o.offsetWidth, s.offsetLeft, s.offsetWidth) : (o.style.left = s.offsetLeft + "px", o.style.width = s.offsetWidth + "px")) : o && (o.style.width = "0");
  }
  function Um(t, e) {
    var o, s;
    const a = At.querySelector("[data-more-pages]");
    !a || !ht || (ht.page = Math.max(0, Math.min((ht.pages || 2) - 1, t)), a.scrollTo({ left: ht.page * a.clientWidth, behavior: (o = window.matchMedia) != null && o.call(window, "(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" }), sc(), ic(a), e && ((s = At.querySelector('.tfMoreDots [aria-selected="true"]')) == null || s.focus({ preventScroll: !0 })));
  }
  function _s(t, e, a) {
    ht && (e != null && e !== (ht.mode || "") && (ht.mode = e, At.querySelectorAll(".tfMorePage").forEach((o) => {
      o.dataset.mode = e;
    })), Um(t, a));
  }
  let Vn = null;
  At.addEventListener("touchstart", (t) => {
    var a, o, s, c;
    const e = t.touches[0];
    Vn = (o = (a = t.target).closest) != null && o.call(a, "[data-more-pages]") && !((c = (s = t.target).closest) != null && c.call(s, "[data-drag],[data-blocks],.tfDacPad,[data-cover-art],.tfPhys")) && t.touches.length === 1 ? { x: e.clientX, y: e.clientY } : null;
  }, { passive: !0 }), At.addEventListener("touchend", (t) => {
    if (!Vn || !ht || (ht.page || 0) !== 0 || !At.querySelector("[data-more-mode]")) {
      Vn = null;
      return;
    }
    const e = t.changedTouches[0], a = e.clientX - Vn.x, o = e.clientY - Vn.y;
    if (Vn = null, Math.abs(a) < 40 || Math.abs(a) < Math.abs(o) * 1.5) return;
    const s = [...At.querySelectorAll(".tfMoreDots [data-more-mode]")].map((d) => d.dataset.moreMode), c = s.indexOf(ht.mode || "");
    a > 0 && c > 0 ? _s(0, s[c - 1]) : a < 0 && ht.mode && c < s.length - 1 && _s(0, s[c + 1]);
  }, { passive: !0 });
  let Sp = 0;
  At.addEventListener("scroll", (t) => {
    var a;
    const e = t.target;
    !((a = e.matches) != null && a.call(e, "[data-more-pages]")) || !ht || (clearTimeout(Sp), Sp = setTimeout(() => {
      if (!ht) return;
      const o = Math.round(e.scrollLeft / Math.max(1, e.clientWidth));
      o !== (ht.page || 0) && (ht.page = o, sc(), ic(e));
    }, 80));
  }, !0);
  function lc(t) {
    var a;
    const e = At.querySelector(".tfMoreDrop");
    e && (e.classList.toggle("open", t), e.querySelector(".tfMoreDropBtn").setAttribute("aria-expanded", String(t)), t && ((a = e.querySelector('.tfMoreDropMenu [aria-selected="true"]')) == null || a.focus({ preventScroll: !0 })));
  }
  At.addEventListener("click", (t) => {
    var a, o;
    const e = (o = (a = t.target).closest) == null ? void 0 : o.call(a, ".tfMoreDropBtn");
    if (e) {
      t.stopPropagation(), lc(!e.parentElement.classList.contains("open"));
      return;
    }
    lc(!1);
  }, !0), At.addEventListener("input", (t) => {
    var e, a;
    (a = (e = t.target).matches) != null && a.call(e, "[data-code]") && ht && (ht.code = t.target.value);
  }), At.addEventListener("click", (t) => {
    const e = t.target.closest("[data-key]"), a = t.target.closest("[data-coded]");
    if (!ht || !(e || a)) return;
    const o = At.querySelector("[data-code]");
    if (e) {
      const h = e.dataset.key, y = ht.code || "";
      ht.code = h === "clear" ? "" : h === "back" ? y.slice(0, -1) : (y + h).slice(0, 12), o && (o.value = ht.code);
      return;
    }
    const [s, c, d] = a.dataset.coded.split("|"), f = ht.code;
    ht.code = "", o && (o.value = ""), Ye(s, c, d, f ? { code: f } : null).catch(() => {
    });
  }), setInterval(() => {
    ht && qn();
  }, 15 * 1e3);
  function Cs(t, e) {
    var s, c;
    const a = !!(ht && e && At.contains(e)), o = a && At.querySelector(".tfMore");
    if (a && (ht.scroll = o.scrollTop), a && !ht.under) {
      const d = At.querySelector(".tfMorePair"), f = { more: ht, parts: To, opener: e };
      d.classList.add("still"), d.style.transform = "", d.inert = !0, mo.innerHTML = "", mo.appendChild(d), mo.classList.toggle("wide", At.classList.contains("wide")), mo.hidden = !1, At.hidden = !0, At.innerHTML = "", ht = { id: t, opener: e, back: null, frame: null, under: f, at: Number((s = e == null ? void 0 : e.dataset) == null ? void 0 : s.at) || null, mode: yr(t) ? "phys" : "" }, dc();
      return;
    }
    ht = { id: t, opener: a ? ht.opener : e, back: a ? ht : null, frame: a ? ht.frame || { wide: o.classList.contains("wide"), h: o.offsetHeight } : null, under: a ? ht.under : null, at: Number((c = e == null ? void 0 : e.dataset) == null ? void 0 : c.at) || null, mode: yr(t) ? "phys" : "" }, dc();
  }
  let cc = !1;
  function dc() {
    To = [], cc = !At.hidden, ja.forEach((t, e) => {
      e !== ht.id && At.contains(t.el) && (t.destroy(), ja.delete(e));
    }), qn(), cc = !1;
  }
  function As() {
    if (!ht) return;
    const t = ht;
    _1(At, () => {
      ht === t && pc();
    });
  }
  function pc() {
    var o, s, c, d, f, h, y, _;
    const t = ht == null ? void 0 : ht.opener, e = ht == null ? void 0 : ht.under;
    ht = null, ja.forEach((x, C) => {
      At.contains(x.el) && (x.destroy(), ja.delete(C));
    }), P.forEach((x, C) => {
      /^more2?:/.test(C) && P.delete(C);
    }), At.hidden = !0, At.innerHTML = "";
    const a = { preventScroll: !0 };
    if (e) {
      const x = mo.firstElementChild;
      ht = e.more, To = e.parts, x && (x.inert = !1, At.appendChild(x)), At.classList.toggle("wide", mo.classList.contains("wide")), mo.hidden = !0, mo.innerHTML = "", At.hidden = !1;
      const C = At.querySelector(".tfMore");
      C && (C.scrollTop = ht.scroll || 0), qn(), (s = (o = e.opener) != null && o.isConnected ? e.opener : At.querySelector("[data-more-close]")) == null || s.focus(a);
      return;
    }
    t != null && t.isConnected ? t.focus(a) : (c = t == null ? void 0 : t.dataset) != null && c.more ? (d = O.querySelector('[data-more="' + CSS.escape(t.dataset.more) + '"]')) == null || d.focus(a) : (f = t == null ? void 0 : t.dataset) != null && f.summary ? (h = O.querySelector('[data-summary="' + CSS.escape(t.dataset.summary) + '"]')) == null || h.focus(a) : (y = t == null ? void 0 : t.hasAttribute) != null && y.call(t, "data-favs-edit") && ((_ = O.querySelector("[data-favs-edit]")) == null || _.focus(a));
  }
  const Ym = { moisture: "moisture", light: "light", brightness: "light", temperature: "temperature", fertility: "fertility", conductivity: "fertility" };
  function Zm(t) {
    const e = String(Yt(t).problem || ""), a = "sensor." + t.split(".")[1] + "_";
    return e === "none" ? [] : e.split(",").map((o) => o.trim().split(" ")).map(([o, s]) => {
      const c = Ym[o], d = a + c;
      if (!c || !M[d] || !hn[c]) return "";
      const f = Yt(d).unit_of_measurement || "", [h, y] = hn[c], _ = s === "low";
      return '<div class="tfMoreGroup tfPlantProblem"><div class="tfMoreGroupName">' + W(wt(d)) + '</div><svg class="tfGraph tfPlantGraph" data-plant-graph="' + W(d) + '" data-guide="' + (_ ? h : y) + '" data-guide-word="' + W("Wants " + (_ ? "" : "up to ") + (_ ? h : y).toLocaleString() + (f === "%" ? "%" : f ? " " + f : "") + (_ ? " or more" : "")) + '" role="img" aria-label="' + W(wt(d)) + ', last 24 hours"></svg></div>';
    }).filter(Boolean);
  }
  const _p = (t) => t.querySelectorAll("[data-plant-graph]").forEach((e) => Dp(e.dataset.plantGraph, e, { guide: Number(e.dataset.guide), guideWord: e.dataset.guideWord }).then(() => md(e)));
  function hc(t, e, a, o = {}) {
    const s = e.map((B) => B[1]).concat(o.guide != null ? [o.guide] : []), c = o.zero ? 0 : Math.min(...s), d = Math.max(...s), f = Math.max(120, t.clientWidth || 260), h = Math.max(60, t.clientHeight || 130), y = 8, _ = h - 20, x = Date.now() - 24 * 3600 * 1e3, C = 24 * 3600 * 1e3, A = (B) => Math.max(0, Math.min(f, (B - x) / C * f)), I = (B) => d === c ? (y + _) / 2 : _ - (B - c) / (d - c) * (_ - y);
    let F = "M" + A(e[0][0]).toFixed(1) + " " + I(e[0][1]).toFixed(1);
    if (e.length > 2) F = Su(e.map((B) => [A(B[0]), I(B[1])]));
    else for (let B = 1; B < e.length; B++) F += o.smooth ? "L" + A(e[B][0]).toFixed(1) + " " + I(e[B][1]).toFixed(1) : "H" + A(e[B][0]).toFixed(1) + "V" + I(e[B][1]).toFixed(1);
    t.setAttribute("viewBox", "0 0 " + f + " " + h), t.setAttribute("aria-label", a), t.innerHTML = _u(f, y, _) + '<path d="' + F + "V" + _ + "H" + A(e[0][0]).toFixed(1) + 'Z" fill="' + (o.colour || "var(--primary)") + '" fill-opacity=".14"/><path d="' + F + '" fill="none" stroke="' + (o.colour || "var(--primary)") + '" stroke-width="' + Fe.graphs.weight + '" stroke-linejoin="round" stroke-linecap="round"/><text x="0" y="' + (h - 4) + '">24 h ago</text><text x="' + f + '" y="' + (h - 4) + '" text-anchor="end">Now</text>' + (o.guide != null ? '<line class="tfGuide" x1="0" x2="' + f + '" y1="' + I(o.guide).toFixed(1) + '" y2="' + I(o.guide).toFixed(1) + '"/><text class="tfGuideWord" x="' + f + '" y="' + (I(o.guide) < 20 ? I(o.guide) + 14 : I(o.guide) - 5).toFixed(1) + '" text-anchor="end">' + W(o.guideWord || "") + "</text>" : "");
  }
  const Cp = { lock: ["unlocked", "open", "opening"], cover: ["open", "opening", "closing"], valve: ["open", "opening", "closing"], vacuum: ["cleaning", "returning"] }, Km = (t, e) => {
    const a = t.split(".")[0];
    return Cp[a] ? Cp[a].includes(e) : a === "alarm_control_panel" || a === "climate" || a === "media_player" ? !["off", "standby", "disarmed", "unavailable", "unknown"].includes(e) : e === "on";
  }, Xm = (t) => {
    const e = t.split(".")[0], a = Yt(t).device_class;
    return e === "binary_sensor" ? { moisture: "Wet", smoke: "Smoke", gas: "Gas", carbon_monoxide: "Carbon monoxide", safety: "Unsafe" }[a] || (Ws.includes(a) ? "Open" : "On") : { lock: "Unlocked", cover: "Open", valve: "Open", vacuum: "Cleaning", alarm_control_panel: "Armed" }[e] || "On";
  }, Ap = /* @__PURE__ */ new Map();
  let Jm = 0;
  async function Qm(t) {
    var s;
    let e = Ap.get(t);
    if (!e || Date.now() - e.at > 60 * 1e3) {
      let c = [];
      if (bo(t) && Number.isFinite(Number((s = M[t]) == null ? void 0 : s.state))) c = Tp(t).map(([d, f]) => [d, String(f)]);
      else try {
        const d = await Y({ type: "history/history_during_period", start_time: new Date(Date.now() - 864e5).toISOString(), entity_ids: [t], minimal_response: !0, no_attributes: !0, significant_changes_only: !1 });
        c = ((d == null ? void 0 : d[t]) || []).map((f) => [f.lu != null ? f.lu * 1e3 : Date.parse(f.last_updated || f.last_changed), String(f.s ?? f.state)]).filter(([f]) => Number.isFinite(f));
      } catch {
      }
      c.length || (c = (bi || []).filter((d) => d.entity_id === t).map((d) => [d.when * 1e3, String(d.state)])), e = { at: Date.now(), pts: c }, Ap.set(t, e);
    }
    const a = M[t], o = e.pts.slice().sort((c, d) => c[0] - d[0]);
    return a && (!o.length || o[o.length - 1][1] !== a.state) && o.push([Date.parse(a.last_changed) || Date.now(), a.state]), o;
  }
  async function Lp(t, e, a) {
    const o = await Qm(t);
    if (!e.isConnected) return;
    const s = o.map(([H, $]) => [H, Number($)]);
    if (o.length > 1 && s.every(([, H]) => Number.isFinite(H))) {
      hc(e, s, wt(t) + ", last 24 hours");
      return;
    }
    const c = Date.now(), d = c - 864e5, f = Math.max(200, e.clientWidth || 360), h = 62, y = (H) => Math.max(0, Math.min(f, (H - d) / 864e5 * f)), _ = [];
    let x = null;
    o.forEach(([H, $]) => {
      const ot = Km(t, $);
      ot && x == null ? x = Math.max(H, d) : !ot && x != null && (_.push([x, Math.max(H, d)]), x = null);
    }), x != null && _.push([x, c]);
    const C = cl(t) ? "var(--danger)" : t.startsWith("light.") ? "#ffaa00" : "var(--primary)", A = Xm(t), I = "tfDayClip" + ++Jm, F = _.map(([H, $]) => A + ($ >= c - 1e3 && H <= d + 1e3 ? " all day" : $ >= c - 1e3 ? " since " + xa(H) : H <= d + 1e3 ? " until " + xa($) : " " + xa(H) + "–" + xa($)));
    let B = "", L = -1 / 0;
    _.forEach(([H], $) => {
      const ot = F[$].length * 5.4, yt = Math.min(y(H), f - ot);
      yt < L + 8 || (B += '<text x="' + yt.toFixed(1) + '" y="10">' + W(F[$]) + "</text>", L = yt + ot);
    });
    let tt = '<text x="' + f + '" y="' + (h - 2) + '" text-anchor="end">Now</text>';
    [0, 6, 12, 18].forEach((H) => {
      let $ = new Date(c).setHours(H, 0, 0, 0);
      $ > c && ($ -= 864e5), y($) > 8 && y($) < f - 34 && (tt += '<text x="' + y($).toFixed(1) + '" y="' + (h - 2) + '" text-anchor="middle">' + String(H).padStart(2, "0") + "</text>");
    }), e.setAttribute("viewBox", "0 0 " + f + " " + h), e.setAttribute("aria-label", wt(t) + ", last 24 hours: " + (F.length ? F.join(", ") : "no changes")), e.innerHTML = '<clipPath id="' + I + '"><rect x="0" y="18" width="' + f + '" height="26" rx="8"/></clipPath>' + B + '<rect x="0" y="18" width="' + f + '" height="26" rx="8" fill="var(--text)" fill-opacity=".1"/><g clip-path="url(#' + I + ')">' + _.map(([H, $]) => '<rect x="' + y(H).toFixed(1) + '" y="18" width="' + Math.max(2, y($) - y(H)).toFixed(1) + '" height="26" fill="' + C + '"/>').join("") + "</g>" + (a && a >= d ? '<line x1="' + y(a).toFixed(1) + '" x2="' + y(a).toFixed(1) + '" y1="13" y2="49" stroke="var(--text)" stroke-width="2" stroke-linecap="round"/>' : "") + tt;
  }
  function Tp(t) {
    var o;
    const e = Number((o = M[t]) == null ? void 0 : o.state), a = Date.now();
    if (Yt(t).state_class === "total_increasing") {
      const s = (/* @__PURE__ */ new Date()).setHours(0, 0, 0, 0), c = Math.max(1, a - s);
      return [...Array(49)].map((d, f) => s + c * f / 48).map((d) => [d, Math.round(e * Math.pow((d - s) / c, 1.3) * 100) / 100]);
    }
    if (bo(t) && t.endsWith("_moisture")) return [...Array(48)].map((s, c) => [a - (48 - c) * 30 * 60 * 1e3, Math.round((e + 22 * Math.pow(1 - c / 48, 1.2)) * 10) / 10]);
    if (bo(t) && t.endsWith("_light")) {
      const s = (d) => {
        const f = new Date(d).getHours() + new Date(d).getMinutes() / 60;
        return Math.max(0, Math.sin((f - 6) / 14 * Math.PI));
      }, c = (d) => 0.8 + 0.2 * s(d);
      return [...Array(48)].map((d, f) => a - (48 - f) * 30 * 60 * 1e3).map((d) => [d, Math.round(e * c(d) / c(a))]);
    }
    return [...Array(48)].map((s, c) => [a - (48 - c) * 30 * 60 * 1e3, Math.round(e * (0.96 + 0.04 * Math.sin(c / 6)) * 10) / 10]);
  }
  async function Dp(t, e, a = {}) {
    var I, F;
    let o = Dr.get(t);
    if (t.endsWith("_solar_power")) o = { at: Date.now(), points: Gp() };
    else if (bo(t)) o = { at: Date.now(), points: Tp(t) };
    else if (!o || Date.now() - o.at > 5 * 60 * 1e3) {
      try {
        const B = new Date(Date.now() - 864e5).toISOString(), L = await Y({ type: "history/history_during_period", start_time: B, entity_ids: [t], minimal_response: !0, no_attributes: !0, significant_changes_only: !1 }), tt = ((L == null ? void 0 : L[t]) || []).map((H) => [H.lu != null ? H.lu * 1e3 : Date.parse(H.last_updated || H.last_changed), Number(H.s ?? H.state)]).filter(([H, $]) => Number.isFinite(H) && Number.isFinite($));
        o = { at: Date.now(), points: tt };
      } catch {
        o = { at: Date.now(), points: [] };
      }
      Dr.set(t, o);
    }
    const s = e || O.querySelector('[data-graph="' + CSS.escape(t) + '"]');
    if (!s) return;
    const c = M[t], d = ((I = c == null ? void 0 : c.attributes) == null ? void 0 : I.unit_of_measurement) || "", f = o.points.slice(), h = Number(c == null ? void 0 : c.state);
    if (Number.isFinite(h) && !t.endsWith("_solar_power") && f.push([Date.now(), h]), f.length < 2) {
      s.setAttribute("aria-label", wt(t) + ": no history for the last 24 hours"), s.innerHTML = '<text x="0" y="16">No history for the last 24 hours</text>';
      return;
    }
    const y = f.map((B) => B[1]), _ = Math.min(...y), x = Math.max(...y), C = (B) => B.toLocaleString(void 0, { maximumFractionDigits: Math.abs(B) >= 100 ? 0 : 1 }), A = ((F = c == null ? void 0 : c.attributes) == null ? void 0 : F.state_class) === "total_increasing";
    hc(s, f, wt(t) + ", last 24 hours: " + (A ? "+" + C(y[y.length - 1] - y[0]) : _ === x ? C(_) : C(_) + " to " + C(x)) + (d ? " " + d : ""), { smooth: t.endsWith("_solar_power"), zero: t.endsWith("_solar_power"), ...a });
  }
  function Ep() {
    const t = O == null ? void 0 : O.querySelector("[data-solar]");
    if (!t) return;
    const e = Gp();
    hc(t, e, "Solar, last 24 hours: up to " + ze(Math.max(...e.map((a) => a[1])), 1) + " kW", { smooth: !0, zero: !0, colour: "#ffaa00" });
  }
  function t0(t, e) {
    const a = e.entity_id, o = No.get(a) || {}, s = { open_cover: 100, close_cover: 0, set_cover_position: e.position, toggle: ka(a) > 0 ? 0 : 100 }[t], c = { open_cover_tilt: 100, close_cover_tilt: 0, set_cover_tilt_position: e.tilt_position }[t];
    s != null && (o.pos = s), c != null && (o.tilt = c), t === "stop_cover" && (delete o.pos, delete o.tilt), t === "stop_cover_tilt" && delete o.tilt, o.at = Date.now(), No.set(a, o);
  }
  function Bp(t, e, a) {
    var s;
    const o = a == null ? void 0 : a.entity_id;
    return t !== "light" || typeof o != "string" || !Ya[o] || !Wo(o) || a.brightness_pct != null || a.brightness != null ? [e, a] : e !== "turn_on" && !(e === "toggle" && ((s = M[o]) == null ? void 0 : s.state) !== "on") ? [e, a] : ["turn_on", { ...a, brightness_pct: Ya[o] }];
  }
  function Ye(t, e, a, o) {
    let s = { entity_id: a, ...o || {} };
    return [e, s] = Bp(t, e, s), t === "cover" && t0(e, s), Pr[a] = (Pr[a] || 0) + 1, je.set(Jh, JSON.stringify(Pr)), $i.call(t, e, s) ? Promise.resolve() : Promise.resolve(X(t, e, s));
  }
  function uc(t) {
    const [e, a, o, s] = t.split("|");
    Ye(e, a, o, s ? JSON.parse(s) : null).catch(() => {
    });
  }
  function Ai(t, e) {
    qa.set("pos|" + t, e), jt("pos|" + t), Ba.delete(t), To = To.map(() => ""), [O, At].forEach((o) => o.querySelectorAll('[data-blocks="' + CSS.escape(t) + '"]').forEach((s) => ns(s, e)));
    const a = O.querySelector('.tfAction[data-k="' + CSS.escape(t) + '"] .tfName .activityRowMeta');
    if (a && (a.textContent = Math.round(e) + "%"), (ht == null ? void 0 : ht.id) === t) {
      const o = At.querySelector(".tfMoreState"), s = At.querySelector(".tfMoreSub");
      o && (o.textContent = Math.round(e) + "%", o.classList.add("live")), s && (s.textContent = "Currently " + ka(t) + "%");
    }
    xp(t).forEach((o) => o.update(Ss(t)));
  }
  const e0 = (t, e) => {
    const a = t.shiftKey ? 10 : 1, o = { ArrowUp: e + a, ArrowRight: e + a, ArrowDown: e - a, ArrowLeft: e - a, PageUp: e + 25, PageDown: e - 25, Home: 0, End: 100 }[t.key];
    return o == null ? null : Math.max(0, Math.min(100, Math.round(o)));
  };
  function a0(t, e) {
    var F;
    const a = t.dataset.blocks;
    (F = t.setPointerCapture) == null || F.call(t, e.pointerId), ha.add("pos|" + a), C("pos|" + a);
    const o = (B) => {
      const L = t.getBoundingClientRect();
      return Math.max(0, Math.min(100, (B.clientX - L.left) / L.width * 100));
    }, s = o(e), c = e.clientX;
    let d = !1, f = Ir(a), h = s, y = 0;
    const _ = () => {
      f = Math.abs(h - f) < 0.2 ? h : f + (h - f) * 0.14, Ai(a, f), y = requestAnimationFrame(_);
    }, x = () => {
      d || (d = !0, t.classList.add("fine"), y = requestAnimationFrame(_));
    }, C = setTimeout(x, 350), A = (B) => {
      h = o(B), Math.abs(B.clientX - c) > 6 && (clearTimeout(C), x());
    }, I = () => {
      clearTimeout(C), cancelAnimationFrame(y), t.removeEventListener("pointermove", A), t.removeEventListener("pointerup", I), t.removeEventListener("pointercancel", I), t.classList.remove("fine"), ha.delete("pos|" + a), Ai(a, d ? Math.round(f) : (Math.min(3, Math.floor(s / 25)) + 1) * 25), jn("pos", a);
    };
    t.addEventListener("pointermove", A), t.addEventListener("pointerup", I), t.addEventListener("pointercancel", I);
  }
  function Pp(t) {
    var e;
    ee = t.dataset.area, O.querySelectorAll(".tfAreaPanel").forEach((a) => {
      var s;
      const o = a === t;
      a.classList.toggle("active", o), a.setAttribute("aria-expanded", String(o)), (s = a.querySelector(".panelExpanded")) == null || s.toggleAttribute("inert", !o);
    }), Ba.set("areas", Dn(((e = O.querySelector('[data-k="areas"]')) == null ? void 0 : e.style.order) || 1)), setTimeout(() => yl(!0), 340);
  }
  function Rp(t) {
    const e = O.querySelector('.tfAreas[data-k="areas"]');
    if (!e || !t || t === ee) return;
    const a = e.querySelector(".tfAreaStage>.tfRoomTile"), o = a && !Ge() ? a.cloneNode(!0) : null, s = Na().map((y) => y.id), c = s.indexOf(t) > s.indexOf(ee) ? 1 : -1;
    ee = t;
    const d = Dn(e.style.order || 1);
    Ba.set("areas", d), dp(e, d);
    const f = O.querySelector('.tfAreas[data-k="areas"] .tfAreaStage'), h = f == null ? void 0 : f.querySelector(":scope>.tfRoomTile");
    !f || Ge() || (f.style.setProperty("--dir", c), o && (o.classList.add("tfAreaGoing"), o.inert = !0, o.setAttribute("aria-hidden", "true"), f.appendChild(o), setTimeout(() => o.remove(), 340), clearTimeout(io), io = setTimeout(() => {
      io = 0, xo && Ne();
    }, 340)), h && (h.classList.add("tfAreaLand"), h.addEventListener("animationend", () => h.classList.remove("tfAreaLand"), { once: !0 })));
  }
  const o0 = 40;
  function r0(t) {
    var f, h;
    if (t.pointerType === "mouse" || !t.isPrimary || !((h = (f = t.target).closest) != null && h.call(f, ".tfAreaStage")) || !Ld.matches) return;
    const e = t.clientX, a = t.clientY, o = t.pointerId;
    let s = null;
    const c = (y) => {
      y.pointerId === o && !s && Math.hypot(y.clientX - e, y.clientY - a) >= ji && (s = Math.abs(y.clientX - e) > Math.abs(y.clientY - a) ? "x" : "y");
    }, d = (y) => {
      if (y.pointerId !== o) return;
      removeEventListener("pointermove", c, !0), removeEventListener("pointerup", d, !0), removeEventListener("pointercancel", d, !0);
      const _ = y.clientX - e;
      if (y.type !== "pointerup" || s !== "x" || Math.abs(_) < o0) return;
      const x = (I) => {
        I.stopPropagation(), I.preventDefault();
      };
      r.addEventListener("click", x, { capture: !0, once: !0 }), setTimeout(() => r.removeEventListener("click", x, !0), 400);
      const C = Na(), A = C[C.findIndex((I) => I.id === ee) + (_ < 0 ? 1 : -1)];
      A && Rp(A.id);
    };
    addEventListener("pointermove", c, !0), addEventListener("pointerup", d, !0), addEventListener("pointercancel", d, !0);
  }
  const rn = {
    bright: { value: (t, e) => Math.round(e * 100), text: (t, e) => e ? e + "%" : "Off", send: (t, e) => e > 0 ? ["light", "turn_on", { brightness_pct: e }] : ["light", "turn_off", {}] },
    ct: { value: (t, e) => {
      const [a, o] = So(t);
      return Math.round(a + e * (o - a));
    }, text: (t, e) => e.toLocaleString() + "k", send: (t, e) => ["light", "turn_on", { color_temp_kelvin: e }] },
    hue: { value: (t, e) => Math.round(e * 360), text: () => "Colour", send: (t, e) => {
      var a;
      return ["light", "turn_on", { hs_color: [e, Math.max(60, ((a = Yt(t).hs_color) == null ? void 0 : a[1]) || 100)] }];
    } },
    pos: { value: (t, e) => Math.round(e * 100), text: (t, e) => Math.round(e) + "%", send: (t, e) => ["cover", "set_cover_position", { position: Math.round(e) }] },
    tilt: { value: (t, e) => Math.round(e * 100), text: (t, e) => "Tilt " + e + "%", send: (t, e) => ["cover", "set_cover_tilt_position", { tilt_position: e }] },
    vol: { value: (t, e) => Math.round(e * 100) / 100, text: (t, e) => Math.round(e * 100) + "%", send: (t, e) => ["media_player", "volume_set", { volume_level: e }] },
    // the redrawn popups' tracks (17 Nov): warmth flipped (cold at the left), a fan's speed, a valve's position, a
    // cover's tilt as a level
    ctf: {
      value: (t, e) => {
        const [a, o] = So(t);
        return Math.round(a + $r(e) * (o - a));
      },
      /* the wheel: 0 the warmest, 1 the coolest, 2 the warmest again */
      text: (t, e) => e.toLocaleString() + "k",
      send: (t, e) => ["light", "turn_on", { color_temp_kelvin: e }]
    },
    fan: { value: (t, e) => {
      const a = Yt(t).percentage_step || 1;
      return Math.round(e * 100 / a) * a;
    }, text: (t, e) => Math.round(e) + "%", send: (t, e) => ["fan", "set_percentage", { percentage: Math.round(e) }] },
    valve: { value: (t, e) => Math.round(e * 100), text: (t, e) => e + "%", send: (t, e) => ["valve", "set_valve_position", { position: e }] },
    tiltp: { value: (t, e) => Math.round(e * 100), text: (t, e) => e + "%", send: (t, e) => ["cover", "set_cover_tilt_position", { tilt_position: e }] },
    // the light popup's vertical colour (17 Nov): red at the top, through the spectrum, to red at the bottom
    huev: { value: (t, e) => Math.round((e % 1 + 1) % 1 * 360) % 360, text: () => "Colour", send: (t, e) => {
      var a;
      return ["light", "turn_on", { hs_color: [e, Math.max(60, ((a = Yt(t).hs_color) == null ? void 0 : a[1]) || 100)] }];
    } }
  };
  function n0(t, e, a, o, s, c) {
    const d = e + "|" + a;
    ha.add(d), jt(d);
    const f = Number(t.style.getPropertyValue("--f")) || 0, h = -Math.log(0.9) / 16, y = performance.now(), _ = Math.max(0, Math.log(Math.abs(o) / 0.02) / h);
    let x = !1, C = f;
    const A = () => {
      x || (x = !0, t._stopCoast = null, clearTimeout(F), ha.delete(d), jn(e, a));
    };
    t._stopCoast = () => {
      x = !0, clearTimeout(F), ha.delete(d), t._stopCoast = null;
    };
    const I = (B) => {
      if (x) return;
      const L = Math.min(_, B - y);
      C = c(f + o / h * (1 - Math.exp(-h * L)) / s), t.isConnected && Li(t, e, a, C), L >= _ || !t.isConnected ? A() : requestAnimationFrame(I);
    }, F = setTimeout(() => I(y + _), _ + 50);
    requestAnimationFrame(I);
  }
  function Li(t, e, a, o) {
    var y, _;
    const s = rn[e].value(a, o);
    qa.set(e + "|" + a, s), jt(e + "|" + a);
    const c = Math.round(o * 100) + "%", d = t.querySelector("i");
    if (e === "tilt") {
      d.style.width = "calc((100% - 8px) * " + o + ")";
      const [x, C] = t.querySelectorAll("span");
      x.classList.toggle("lit", o > 0.08), C.classList.toggle("lit", o > 0.92), Ba.delete(a), To = To.map(() => ""), xp(a).forEach((A) => A.update(Ss(a)));
    } else if (t.classList.contains("tfWheel")) {
      t.style.setProperty("--f", String(Math.round(o * 1e4) / 1e4)), t.style.setProperty("--pick", jo(e, o)), t.classList.remove("tfWheelOff"), t.setAttribute("aria-valuenow", String(Math.round((e === "ctf" ? $r(o) : (o % 1 + 1) % 1) * 100)));
      const x = (y = t.closest(".tfMore")) == null ? void 0 : y.querySelector(".tfMoreState");
      x && (x.textContent = rn[e].text(a, s));
      return;
    } else if (t.dataset.axis === "y")
      if (d) d.style.height = c;
      else {
        let x = t.querySelector("b");
        x || (x = document.createElement("b"), t.appendChild(x)), x.style.top = Math.round((1 - o) * 1e3) / 10 + "%";
      }
    else if (d) d.style.width = c;
    else {
      let x = t.querySelector("b");
      x || (x = document.createElement("b"), t.appendChild(x)), x.style.left = c;
    }
    t.setAttribute("aria-valuenow", String(Math.round(o * 100)));
    const f = t.querySelector(".tfBarVal");
    f && (f.textContent = rn[e].text(a, s));
    const h = t.closest(".tfMore") ? t.closest(".tfMore").querySelector(".tfMoreState") : (_ = t.closest(".tfAction")) == null ? void 0 : _.querySelector(".tfName .activityRowMeta");
    h && (h.textContent = rn[e].text(a, s));
  }
  function jn(t, e) {
    const a = t + "|" + e, o = qa.get(a), s = Va.get(a), [c, d, f] = rn[t].send(e, o), h = () => setTimeout(() => {
      Va.get(a) === s && qa.delete(a), Ne();
    }, 1500);
    Ye(c, d, e, f).then(h, h);
  }
  function Hp(t) {
    t.addEventListener("click", (e) => {
      var o;
      const a = e.target.closest("[data-act],[data-acts],[data-more],[data-more-close],[data-more-back],[data-details],[data-details-close],[data-go],[data-summary],[data-star],[data-favs-edit],[data-area-back],[data-board-more],[data-board-act],[data-board-show],[data-fav-hide],[data-energy-pick],[data-more-page],[data-path],[data-area-pick],.tfAreaPanel");
      if (ua && !e.target.closest(".tfBoardMenu,[data-board-more]") && Ao(), !(!a || !t.contains(a) || a.disabled))
        if (a.dataset.boardMore)
          (ua == null ? void 0 : ua.key) === a.dataset.boardMore ? Ao(!0) : Vf(a.dataset.boardMore, a);
        else if (a.dataset.boardAct) jf(ua.key, a.dataset.boardAct);
        else if (a.dataset.boardShow) Al(a.dataset.boardShow);
        else if (a.dataset.favHide) Zd(a.dataset.favHide, !1);
        else if (a.dataset.energyPick) hd(a.dataset.energyPick);
        else if (a.dataset.areaPick) Rp(a.dataset.areaPick);
        else if (a.dataset.act) uc(a.dataset.act);
        else if (a.hasAttribute("data-details")) oc(!(ht != null && ht.details));
        else if (a.hasAttribute("data-details-close")) oc(!1);
        else if (a.dataset.summary) id(a.dataset.summary, a);
        else if (a.dataset.star) rd(a.dataset.star);
        else if (a.hasAttribute("data-more-back")) {
          const s = ht.id;
          ht = ht.back, dc(), (o = At.querySelector('.tfMore [data-more="' + CSS.escape(s) + '"]')) == null || o.focus({ preventScroll: !0 });
        } else a.hasAttribute("data-favs-edit") ? Cs("favourites", a) : a.dataset.acts ? JSON.parse(a.dataset.acts).forEach(([s, c, d, f]) => Ye(s, c, d, f).catch(() => {
        })) : a.dataset.more ? Cs(a.dataset.more, a) : a.hasAttribute("data-more-close") ? As() : a.dataset.morePage ? _s(a.hasAttribute("data-more-toggle") && ((ht == null ? void 0 : ht.page) || 0) === Number(a.dataset.morePage) ? 0 : Number(a.dataset.morePage), a.dataset.moreMode ?? null, !0) : a.dataset.path ? nd(a.dataset.path) : a.dataset.go ? $l("room:" + a.dataset.go) : a.hasAttribute("data-area-back") ? Ul() : a.classList.contains("tfAreaPanel") && !a.classList.contains("active") && Pp(a);
    }), t.addEventListener("keydown", (e) => {
      var o, s, c, d, f, h, y;
      const a = e.target;
      if ((o = a.dataset) != null && o.more && a.tagName !== "BUTTON" && (e.key === "Enter" || e.key === " ") && (e.preventDefault(), Cs(a.dataset.more, a)), (s = a.dataset) != null && s.energyPick && (e.key === "Enter" || e.key === " ") && (e.preventDefault(), hd(a.dataset.energyPick)), (c = a.classList) != null && c.contains("tfAreaPanel") && (e.key === "Enter" || e.key === " ") && (e.preventDefault(), Pp(a)), (d = a.dataset) != null && d.summary && (e.key === "Enter" || e.key === " ") && (e.preventDefault(), id(a.dataset.summary, a)), e.key === "Escape" && ua && t === O) {
        e.preventDefault(), Ao(!0);
        return;
      }
      if (e.key === "Escape" && Ca && t === O) {
        e.preventDefault(), Cl(!1), (f = l("dashEditNav")) == null || f.focus();
        return;
      }
      if (e.key === "Escape" && Me && t === O && (e.preventDefault(), Ul()), (h = a.dataset) != null && h.blocks) {
        const _ = a.dataset.blocks, x = e0(e, Math.round(Ir(_)));
        if (x == null) return;
        e.preventDefault(), Ai(_, x), clearTimeout(zi.get(_)), zi.set(_, setTimeout(() => jn("pos", _), 500));
        return;
      }
      if ((y = a.dataset) != null && y.drag && ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"].includes(e.key)) {
        e.preventDefault();
        const [_, x] = a.dataset.drag.split("|"), C = a.classList.contains("tfWheel") ? Number(a.style.getPropertyValue("--f")) || 0 : null, A = C == null ? Number(a.getAttribute("aria-valuenow")) / 100 : _ === "ctf" ? $r(C) : C, I = e.key === "ArrowLeft" || e.key === "ArrowDown" ? -0.05 : 0.05, F = e.key === "Home" ? 0 : e.key === "End" ? 1 : _ === "huev" ? A + I : Math.max(0, Math.min(1, A + I));
        Li(a, _, x, F), jn(_, x);
      }
    }), t.addEventListener("pointerdown", (e) => {
      var he, be;
      const a = e.target.closest("[data-blocks]");
      if (a && e.button === 0) {
        e.preventDefault(), a0(a, e);
        return;
      }
      const o = e.target.closest("[data-drag]");
      if (!o || e.button > 0) return;
      const [s, c] = o.dataset.drag.split("|"), d = s === "bright" && !Wo(c), f = e.pointerType !== "mouse";
      if (d && !f) {
        uc(Rt("light", "toggle", c));
        return;
      }
      const h = o.classList.contains("tfWheel"), y = h;
      (he = o._stopCoast) == null || he.call(o);
      const _ = (s === "bright" || h) && ((be = M[c]) == null ? void 0 : be.state) !== "on", x = s + "|" + c;
      ha.add(x), jt(x);
      const C = s === "tilt" ? 4 : 0, A = o.dataset.axis === "y", I = () => A ? o.getBoundingClientRect().height * (h ? 2 : 1) : o.getBoundingClientRect().width - C * 2, F = (qt) => y ? qt : Math.max(0, Math.min(1, qt));
      let B = e.clientY, L = performance.now(), tt = 0;
      const H = (qt) => {
        const zt = o.getBoundingClientRect();
        return Math.max(0, Math.min(1, A ? 1 - (qt.clientY - zt.top) / I() : (qt.clientX - zt.left - C) / I()));
      };
      let $ = f ? "waiting" : _ || h ? "pressed" : "dragging", ot = 0;
      const yt = e.clientX, Lt = e.clientY, Wt = (qt, zt) => Math.hypot(qt.clientX - yt, qt.clientY - Lt) > zt, mt = () => {
        try {
          o.setPointerCapture(e.pointerId);
        } catch {
        }
      };
      f || (e.preventDefault(), mt()), $ === "dragging" && Li(o, s, c, H(e));
      const Ct = () => {
        var qt, zt;
        $ = "sliding", gn = o, o.classList.add("held"), mt(), (qt = navigator.userActivation) != null && qt.hasBeenActive && ((zt = navigator.vibrate) == null || zt.call(navigator, 8)), ot = h ? Number(o.style.getPropertyValue("--f")) || 0 : _ ? (Ya[c] ?? 100) / 100 : Number(o.getAttribute("aria-valuenow")) / 100;
      }, ae = (qt) => {
        if ($ === "waiting" && Wt(qt, ji) ? !d && (A ? Math.abs(qt.clientY - Lt) > Math.abs(qt.clientX - yt) : Math.abs(qt.clientX - yt) > Math.abs(qt.clientY - Lt)) ? Ct() : $ = "gone" : $ === "pressed" && Wt(qt, 4) && (h ? Ct() : $ = "dragging"), h) {
          const zt = performance.now();
          zt > L && (tt = tt * 0.4 + (B - qt.clientY) / (zt - L) * 0.6), B = qt.clientY, L = zt;
        }
        $ === "sliding" ? Li(o, s, c, (h ? F : (zt) => Math.max(0, Math.min(1, zt)))(ot + (A ? Lt - qt.clientY : qt.clientX - yt) / I())) : $ === "dragging" && Li(o, s, c, H(qt));
      }, re = (qt) => {
        ["pointermove", "pointerup", "pointercancel"].forEach((zt, Ze) => o.removeEventListener(zt, Ze ? re : ae)), o.classList.remove("held"), gn === o && (gn = null), ha.delete(x), $ === "sliding" && h && Math.abs(tt) > 0.25 && performance.now() - L < 80 && !Ge() ? n0(o, s, c, tt, I(), F) : $ === "sliding" || $ === "dragging" ? jn(s, c) : qt.type === "pointerup" && d ? uc(Rt("light", "toggle", c)) : qt.type === "pointerup" && _ && ($ === "waiting" || $ === "pressed") && Ye("light", "turn_on", c, h ? rn[s].send(c, rn[s].value(c, Number(o.style.getPropertyValue("--f")) || 0))[2] : void 0).catch(() => {
        }), xo && $ !== "sliding" && $ !== "dragging" && Ne();
      };
      o.addEventListener("pointermove", ae), o.addEventListener("pointerup", re), o.addEventListener("pointercancel", re);
    }), t.addEventListener("touchmove", (e) => {
      gn && e.cancelable && e.preventDefault();
    }, { passive: !1 });
  }
  return O && m && (of(), Hp(O), O.addEventListener("pointerdown", r0), Hp(At), At.addEventListener("click", (t) => {
    t.target === At && As();
  }), (Op = r.getElementById("homeNav")) == null || Op.addEventListener("click", () => {
    Me && Ul();
  }), (Np = r.querySelector(".bottomNav")) == null || Np.insertAdjacentHTML("beforeend", '<button class="navBtn" id="dashEditNav" type="button" title="Edit" aria-label="Edit the dashboard" aria-pressed="false" hidden>' + Fs + "</button>"), (Ip = l("dashEditNav")) == null || Ip.addEventListener("click", () => w ? ql(!Lo) : Cl(!Ca)), O.addEventListener("pointerdown", cm), O.addEventListener("pointerdown", Ff), O.addEventListener("click", (t) => {
    w && Lo && t.target.closest(".tfBoardItem") && (t.preventDefault(), t.stopPropagation());
  }, !0), O.addEventListener("click", (t) => {
    t.target.closest("[data-hc-home-wx]") && !Lo && $l("weather");
  }), O.addEventListener("scroll", (t) => {
    var e;
    (e = t.target.classList) != null && e.contains("hcFadeList") && Rd(t.target);
  }, !0), new ResizeObserver(() => {
    u.classList.contains("tfDash") && ul() !== pl ? Ne() : fs();
  }).observe(O), window.addEventListener("resize", fs, { passive: !0 }), At.addEventListener("keydown", (t) => {
    var a, o, s;
    const e = At.querySelector(".tfMoreDrop.open");
    if (e && t.key === "Escape") {
      t.stopPropagation(), lc(!1), e.querySelector(".tfMoreDropBtn").focus();
      return;
    }
    if (e && (t.key === "ArrowUp" || t.key === "ArrowDown")) {
      t.preventDefault();
      const c = [...e.querySelectorAll('[role="option"]')], d = c.indexOf(document.activeElement) >= 0 ? c.indexOf(document.activeElement) : c.indexOf(At.getRootNode().activeElement);
      (a = c[Math.max(0, Math.min(c.length - 1, d + (t.key === "ArrowDown" ? 1 : -1)))]) == null || a.focus();
      return;
    }
    if (t.key === "Escape")
      t.stopPropagation(), ht != null && ht.details ? oc(!1) : As();
    else if ((t.key === "ArrowLeft" || t.key === "ArrowRight") && ((s = (o = t.target).closest) != null && s.call(o, ".tfMoreDots"))) {
      t.preventDefault();
      const c = [...At.querySelectorAll(".tfMoreDots [data-more-page]")], d = c.findIndex((h) => h.getAttribute("aria-selected") === "true"), f = c[Math.max(0, Math.min(c.length - 1, d + (t.key === "ArrowRight" ? 1 : -1)))];
      f && _s(Number(f.dataset.morePage), f.dataset.moreMode ?? null, !0);
    }
  })), vt(), {
    update(t) {
      if (!m) return;
      const e = !Object.keys(M).length;
      M = { ...Object.fromEntries(Object.entries(M).filter(([o]) => bo(o))), ...t || {} };
      for (const o in M) if (o.startsWith("light.") && M[o].state === "on") {
        Wo(o) && zr(o, so(M[o]));
        const s = M[o].attributes;
        Ra(o, s.color_mode === "color_temp" ? s.color_temp_kelvin : null, ya.includes(s.color_mode) && s.hs_color ? s.hs_color[0] : null);
      }
      e ? Ja() : Ne();
    },
    // the bento's animation runs while it's mounted, so it goes while the card is away
    suspend() {
      Rr = !0, Re == null || Re.destroy(), Re = null, He == null || He.forEach((t) => t.destroy()), He = null;
    },
    resume() {
      Rr = !1, !(!m || !(O != null && O.querySelector("[data-tf]"))) && (Pa.isConnected && Yi(Pa.style.order), Zi());
    }
  };
}
const yb = "0.26.0";
function xb() {
  if (document.getElementById("homecore-fonts")) return;
  const r = document.createElement("link");
  r.id = "homecore-fonts", r.rel = "stylesheet", r.href = "https://fonts.googleapis.com/css2?family=Geist:wght@200;300;400;500;600;700&family=Inter:ital,wght@0,400;0,500;0,600;0,700;0,800;1,500&display=swap", document.head.appendChild(r);
}
class kb extends HTMLElement {
  setConfig(n) {
    this._config = { layout: "test-focus", ...n || {} };
  }
  static getStubConfig() {
    return {};
  }
  getCardSize() {
    return 12;
  }
  getGridOptions() {
    return { columns: "full", min_columns: 12 };
  }
  set hass(n) {
    const i = !this._hass;
    if (this._hass = n, i) {
      this._init();
      return;
    }
    this._test && n.states !== this._lastStates && (this._lastStates = n.states, this._test.update(n.states));
  }
  connectedCallback() {
    var n;
    (n = this._test) == null || n.resume();
  }
  disconnectedCallback() {
    var n;
    (n = this._test) == null || n.suspend();
  }
  _init() {
    xb();
    const n = this.shadowRoot || this.attachShadow({ mode: "open" });
    n.innerHTML = `<style>${p0}${h0}${u0}${f0}</style>${m0}`;
    const i = n.getElementById("app");
    i.style.opacity = "0", this._shell = v0(n, {
      setLight: (l) => this.classList.toggle("lightBody", l),
      fullscreenSupported: !!(this.requestFullscreen || this.webkitRequestFullscreen),
      toggleFullscreen: () => this._toggleFullscreen()
    }), this._lastStates = this._hass.states, this._test = wb(n, { config: this._config, getHass: () => this._hass }), this._test.update(this._hass.states), k1(n, i), S1(n), this.isConnected || this._test.suspend(), i.style.transition = "opacity .2s ease", i.style.opacity = "";
  }
  _toggleFullscreen() {
    const n = document;
    if (n.fullscreenElement || n.webkitFullscreenElement) {
      (n.exitFullscreen || n.webkitExitFullscreen).call(n);
      return;
    }
    const i = this.requestFullscreen || this.webkitRequestFullscreen;
    Promise.resolve(i.call(this)).catch(
      () => {
        var l;
        return (l = this._shell) == null ? void 0 : l.toast("Full screen isn't available here");
      }
    );
  }
}
customElements.get("homecore-card") || (customElements.define("homecore-card", kb), window.customCards = window.customCards || [], window.customCards.push({
  type: "homecore-card",
  name: "HomeCore",
  description: "A test environment for the HomeCore design language.",
  preview: !1
}), console.info(`%c HOMECORE %c ${yb} `, "background:#03a9f4;color:#090909;font-weight:700", ""));
