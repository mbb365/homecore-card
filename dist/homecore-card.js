var g0 = Object.defineProperty;
var b0 = (r, n, i) => n in r ? g0(r, n, { enumerable: !0, configurable: !0, writable: !0, value: i }) : r[n] = i;
var Yp = (r, n, i) => b0(r, typeof n != "symbol" ? n + "" : n, i);
const v0 = ':host{display:flex;flex-direction:column;min-height:calc(100dvh - var(--header-height,0px));position:relative;background:#050505;color-scheme:dark;--color-bg-ground:#090909;--color-bg-card:#222222;--color-bg-tile:#2b2b2b;--color-fill-bright:#f1f1f1;--color-text-primary:#d9d9d9;--color-text-muted:#969696;--color-text-on-bright:#090909;--color-line:rgba(255,255,255,.14);--color-border-focus:#03a9f4;--color-accent-primary:#03a9f4;--color-text-on-accent:#090909;--color-bg-danger:#311313;--color-bg-danger-fill:#d53d3d;--color-border-danger:#8c2e2e;--color-text-danger:#ff7777;--color-text-on-danger:#ffffff;--color-state-hover:rgba(255,255,255,.08);--color-bg-chip:#090909;--color-fill-selected:#f1f1f1;--color-text-on-selected:#090909;--color-bg-segment-selected:#2b2b2b;--wx-clear:#03a9f4;--wx-cloudy:#d8d6d6;--wx-night:#1d2b4f;--wx-cloud-bright:#f1f1f1;--color-state-pressed:rgba(255,255,255,.14);--color-state-hover-on-bright:rgba(0,0,0,.06);--color-state-pressed-on-bright:rgba(0,0,0,.12);--scrim:rgba(0,0,0,.66);--lift:rgba(0,0,0,.5)}*{box-sizing:border-box}#app{color:var(--text);font-family:Inter,system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,sans-serif;transition:background .25s ease,color .25s ease;-webkit-font-smoothing:antialiased}[hidden]{display:none!important}button,input{font:inherit}#app{flex:1;display:flex;flex-direction:column;width:100%;margin:0;padding:0;background:var(--bg);text-align:left}#app{--bg:var(--color-bg-ground);--page:var(--color-bg-ground);--card:var(--color-bg-card);--card2:var(--color-bg-card);--modal:var(--color-bg-card);--timer:var(--color-bg-ground);--tile:var(--color-bg-tile);--tile-2:var(--color-bg-tile);--row:var(--color-bg-tile);--row-rest:var(--color-bg-tile);--raised:var(--color-bg-tile);--chip:var(--color-bg-tile);--segment:var(--color-bg-tile);--seg-on:var(--color-bg-segment-selected);--scroll-thumb:var(--color-bg-tile);--control:var(--color-bg-ground);--control-2:var(--color-bg-ground);--sunken:var(--color-bg-ground);--input:var(--color-bg-ground);--track:var(--color-bg-ground);--icon-bg:var(--color-bg-chip);--seg-bg:var(--color-bg-ground);--switch-off:var(--color-bg-ground);--stage:var(--color-bg-ground);--text:var(--color-text-primary);--soft:var(--color-text-primary);--muted:var(--color-text-muted);--border-hover:var(--color-text-muted);--knob-off:var(--color-text-muted);--today-ring:var(--color-text-muted);--line:var(--color-line);--lineb:var(--color-line);--field-line:var(--color-line);--divider:var(--color-line);--bright:var(--color-fill-bright);--slider-fill:var(--color-fill-bright);--segment-fill:var(--color-fill-bright);--timer-fill:var(--color-fill-bright);--on-bright:var(--color-text-on-bright);--hover:var(--color-state-hover);--wash-2:var(--color-state-hover);--danger:var(--color-text-danger);--danger-bg:var(--color-bg-danger);--danger-line:var(--color-border-danger);--danger-fill:var(--color-bg-danger-fill);--on-danger-fill:var(--color-text-on-danger);--primary:var(--color-accent-primary)}.shell{flex:1;display:flex;flex-direction:column;position:relative;width:100%;background:var(--page);border-radius:0;overflow:visible;transition:background .28s ease}#app.paused .shell{background:var(--primary)}#app.light.paused .shell{background:color-mix(in srgb,var(--primary) 55%,var(--color-bg-card))}#app.light{--color-bg-ground:#eeebe8;--color-bg-card:#fbf9f6;--color-bg-tile:#f3efea;--color-fill-bright:#26221e;--color-text-primary:#26221e;--color-text-muted:#6a625a;--color-text-on-bright:#fbf9f6;--color-text-on-accent:#26221e;--color-line:rgba(38,34,30,.12);--color-bg-danger:#f5dede;--color-border-danger:#e3a0a0;--color-text-danger:#b42a2a;--color-state-hover:rgba(38,34,30,.06);--color-state-pressed:rgba(38,34,30,.12);--color-bg-chip:#fbf9f6;--color-fill-selected:#26221e;--color-text-on-selected:#fbf9f6;--color-bg-segment-selected:#fbf9f6;--color-accent-primary:#03a9f4;--color-border-focus:#03a9f4;--scrim:rgba(38,34,30,.32);--lift:rgba(38,34,30,.16)}.view{display:none;width:100%;max-width:1184px;margin:0 auto;padding:var(--ha-space-6, 24px) var(--ha-space-6, 24px) 76.8px}.view.active{display:block;flex:1 0 auto}.card,.panel,.tile{position:relative;background:var(--card);border-radius:36px;padding:var(--ha-space-6, 24px);border-top:.32px solid var(--line);border-left:.32px solid var(--line);border-right:.32px solid var(--line);border-bottom:.16px solid var(--lineb)}.grid{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:var(--ha-space-4, 16px)}.pill,.primary,.navBtn,.tab,.back{cursor:pointer}.pill{min-height:0;padding:var(--ha-space-1, 4px) 0;border:0;border-radius:0;background:transparent;color:var(--text);text-decoration-line:underline;text-decoration-thickness:.8px;text-underline-offset:3.2px}.tab,.back{border-radius:799.2px;min-height:44px;padding:0 var(--ha-space-4, 16px);background:var(--control);border:.32px solid var(--line);color:var(--text)}.primary{border-radius:799.2px;min-height:44px;padding:0 var(--ha-space-4, 16px);border:0;background:var(--bright);color:var(--on-bright)}.hcAreaGallery{grid-column:span 12;display:flex;gap:var(--ha-space-4, 16px);height:288px;overflow:hidden}.hcAreaPanel{position:relative;height:288px;flex:1 1 72px;min-width:70.4px;background:var(--card);border-radius:28.8px;padding:var(--ha-space-6, 24px);border-top:.32px solid var(--line);border-left:.32px solid var(--line);border-right:.32px solid var(--line);border-bottom:.16px solid var(--lineb);overflow:hidden;box-sizing:border-box;transition:flex .32s ease;cursor:pointer}.hcAreaPanel.active{flex:7 1 0;min-width:0;cursor:default}.hcAreaPanel{--edge-proximity:0;--cursor-angle:45deg;--edge-sensitivity:36;--color-sensitivity:56;--cone-spread:25;--fill-opacity:.18;--glow-color-60:hsl(199deg 97% 68% / 60%);--glow-color-40:hsl(199deg 97% 68% / 40%);--glow-color-30:hsl(199deg 97% 68% / 30%);--glow-color-20:hsl(199deg 97% 68% / 20%);--glow-color-10:hsl(199deg 97% 68% / 10%);--gradient-one:radial-gradient(at 80% 55%,#c084fc 0px,transparent 50%);--gradient-two:radial-gradient(at 69% 34%,#f472b6 0px,transparent 50%);--gradient-three:radial-gradient(at 8% 6%,#38bdf8 0px,transparent 50%);--gradient-four:radial-gradient(at 41% 38%,#c084fc 0px,transparent 50%);--gradient-five:radial-gradient(at 86% 85%,#f472b6 0px,transparent 50%);--gradient-six:radial-gradient(at 82% 18%,#38bdf8 0px,transparent 50%);--gradient-seven:radial-gradient(at 51% 4%,#f472b6 0px,transparent 50%);isolation:isolate}.hcAreaPanel:before,.hcAreaPanel:after{content:"";position:absolute;top:0;right:0;bottom:0;left:0;border-radius:inherit;pointer-events:none;transition:opacity .18s ease-out}.hcAreaPanel:before{z-index:2;border:.8px solid transparent;background:linear-gradient(var(--card) 0 100%) padding-box,linear-gradient(#fff0 0,#fff0) border-box,var(--gradient-one) border-box,var(--gradient-two) border-box,var(--gradient-three) border-box,var(--gradient-four) border-box,var(--gradient-five) border-box,var(--gradient-six) border-box,var(--gradient-seven) border-box;opacity:clamp(0,calc(.72 * (var(--edge-proximity) - var(--color-sensitivity)) / (100 - var(--color-sensitivity))),.72);-webkit-mask-image:conic-gradient(from var(--cursor-angle) at center,black calc(var(--cone-spread) * 1%),transparent calc((var(--cone-spread) + 15) * 1%),transparent calc((100 - var(--cone-spread) - 15) * 1%),black calc((100 - var(--cone-spread)) * 1%));mask-image:conic-gradient(from var(--cursor-angle) at center,black calc(var(--cone-spread) * 1%),transparent calc((var(--cone-spread) + 15) * 1%),transparent calc((100 - var(--cone-spread) - 15) * 1%),black calc((100 - var(--cone-spread)) * 1%))}.hcAreaPanel:after{z-index:1;border:.8px solid transparent;background:var(--gradient-one) padding-box,var(--gradient-two) padding-box,var(--gradient-three) padding-box,var(--gradient-four) padding-box,var(--gradient-five) padding-box,var(--gradient-six) padding-box,var(--gradient-seven) padding-box;opacity:clamp(0,calc(var(--fill-opacity) * (var(--edge-proximity) - var(--color-sensitivity)) / (100 - var(--color-sensitivity))),.18);mix-blend-mode:soft-light;-webkit-mask-image:conic-gradient(from var(--cursor-angle) at center,transparent 5%,black 15%,black 85%,transparent 95%);mask-image:conic-gradient(from var(--cursor-angle) at center,transparent 5%,black 15%,black 85%,transparent 95%)}#app.light .hcAreaPanel{--glow-color-40:hsl(199deg 97% 48% / 40%);--glow-color-30:hsl(199deg 97% 48% / 30%);--glow-color-20:hsl(199deg 97% 48% / 20%);--glow-color-10:hsl(199deg 97% 48% / 10%)}.hcAreaPanel:not(.active) .panelExpanded{opacity:0;filter:blur(8px);pointer-events:none}.hcAreaPanel:not(.active) .panelCollapsed{opacity:1;filter:blur(0)}.hcAreaPanel.active .panelExpanded{opacity:1;filter:blur(0);pointer-events:auto}.hcAreaPanel.active .panelCollapsed{opacity:0;filter:blur(6.4px);pointer-events:none}.panelExpanded{position:relative;z-index:4;width:100%;height:100%;min-width:0;box-sizing:border-box;display:flex;flex-direction:column;justify-content:space-between;transition:opacity .22s ease,filter .22s ease}.panelCollapsed{position:absolute;top:0;right:0;bottom:0;left:0;z-index:4;display:flex;align-items:center;justify-content:center;opacity:0;filter:blur(6.4px);transition:opacity .22s ease,filter .22s ease}.hcAreaPanelTop{display:flex;justify-content:space-between;align-items:flex-start;gap:var(--ha-space-6, 24px);width:100%;min-width:0;box-sizing:border-box}@media (max-width:900px){.hcAreaGallery{overflow-x:auto;scroll-snap-type:x mandatory;padding-bottom:var(--ha-space-1, 4px)}.hcAreaPanel,.hcAreaPanel.active{height:288px;flex:0 0 min(68.8vw,544px);min-width:min(68.8vw,544px);scroll-snap-align:start}.panelCollapsed{display:none}.hcAreaPanel:not(.active) .panelExpanded{opacity:1;filter:none;pointer-events:auto}}.activityHeader{display:flex;align-items:center;gap:var(--inset);margin-bottom:var(--inset)}.icon{width:var(--glyph-size);height:var(--glyph-size);flex:none;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}.icon *{vector-effect:non-scaling-stroke}.activityRows{display:grid;gap:var(--ha-space-2, 8px)}.activityRow{display:grid;grid-template-columns:44px minmax(0,1fr);align-items:center;gap:var(--ha-space-3, 12px);background:var(--tile-2);border-radius:24px;padding:var(--ha-space-3, 12px) var(--ha-space-4, 16px)}.activityRowMeta{color:var(--soft);margin-top:var(--ha-space-1, 4px)}.toast{position:absolute;right:20.8px;top:20.8px;z-index:60;background:var(--bright);color:var(--on-bright);border-radius:799.2px;padding:var(--ha-space-2, 8px) var(--ha-space-3, 12px);opacity:0;transform:translateY(-6.4px);pointer-events:none;transition:opacity .18s ease,transform .18s ease}.toast.show{opacity:1;transform:none}.sectionLabel{margin:0 0 var(--ha-space-2, 8px) var(--ha-space-6, 24px)}.settingsHeader{display:flex;align-items:center;gap:var(--ha-space-3, 12px);margin-bottom:var(--ha-space-6, 24px)}.back{width:44px;padding:0;font-size:24px}.tabs.rubberTabs{position:relative;display:inline-flex;gap:0;padding:var(--ha-space-1, 4px);margin-bottom:var(--ha-space-4, 16px);border-radius:12.8px;background:var(--control);border:.32px solid var(--line);overflow:hidden}.rubberIndicator{position:absolute;top:3.2px;left:3.2px;height:calc(100% - 6.4px);width:0;border-radius:12.8px;background:var(--bright);transition:left .34s cubic-bezier(.2,1.35,.4,1),width .34s cubic-bezier(.2,1.35,.4,1),transform .18s ease;transform-origin:center;z-index:0}.tabs.rubberTabs .tab{position:relative;z-index:1;min-height:44px;padding:0 var(--ha-space-4, 16px);border:0;background:transparent;color:var(--text)}.tabs.rubberTabs .tab.active{color:var(--on-bright)}.settingsPane{display:none}.settingsPane.active{display:block}.toggleList{display:grid;gap:var(--ha-space-2, 8px)}.toggleRow{display:flex;justify-content:space-between;align-items:center;gap:var(--ha-space-4, 16px);background:var(--raised);border-radius:22.4px;padding:var(--ha-space-4, 16px) var(--ha-space-4, 16px)}.status{color:var(--muted);margin-top:var(--ha-space-1, 4px)}.note{color:var(--muted);line-height:1.5;max-width:688px}.switch{position:relative;width:40px;height:24px;padding:0;border-radius:var(--r-inner);background:var(--line);border:.4px solid var(--line);opacity:1;flex:0 0 auto;cursor:pointer;transition:background .18s ease,opacity .18s ease}.switch:after{content:"";position:absolute;width:20px;height:20px;top:50%;left:1.6px;border-radius:10px 4px 4px 10px;background:var(--text);transform:translateY(-50%);transition:left .18s ease,border-radius .18s ease,background .18s ease}.switch.on{background:var(--color-accent-primary);opacity:1}.switch.on:after{left:calc(100% - 21.6px);border-radius:4px 10px 10px 4px;background:#fff}.themeChoice{display:flex;gap:var(--ha-space-2, 8px);flex-wrap:wrap;align-items:center;margin:0}.themeBtn{min-height:32px;padding:0 var(--ha-space-3, 12px);border:.32px solid var(--field-line);background:var(--control-2);color:var(--text);cursor:pointer}.themeBtn.active{background:var(--bright);color:var(--on-bright);border-color:var(--bright)}.wxLayoutBtn{min-height:32px;padding:0 var(--ha-space-3, 12px);border:.32px solid var(--field-line);background:var(--control-2);color:var(--text);cursor:pointer}.wxLayoutBtn[aria-pressed=true]{background:var(--bright);color:var(--on-bright);border-color:var(--bright)}.settingsSelect{min-width:96px;min-height:32px;padding:0 var(--ha-space-6, 24px) 0 var(--ha-space-3, 12px);border-radius:var(--r-inner);border:.32px solid var(--field-line);background:var(--control-2);color:var(--text);font:inherit}.bottomNav{position:sticky;bottom:22.4px;display:flex;gap:var(--ha-space-6, 24px);z-index:100;width:max-content;margin:-65.6px 0 0 22.4px}.navBtn{width:44px;height:44px;padding:0;border-radius:16px;background:var(--control);border:.32px solid var(--line);color:var(--text)}.navBtn.active{background:var(--color-fill-selected);color:var(--color-text-on-selected)}@media (max-width:900px){.grid{grid-template-columns:1fr}}@media (max-width:620px){#app{padding:0}.shell{border-radius:0}.view{padding:var(--ha-space-4, 16px) var(--ha-space-4, 16px) 75.2px}}.card,.panel,.tile{border-radius:var(--r-card)}:host(:fullscreen){overflow:auto;width:100vw;height:100vh}#app :focus{outline:none}#app :focus-visible{outline:2.4px solid var(--primary);outline-offset:2.4px}#app .hcAreaPanel:focus-visible{outline-offset:-2.4px}@media (max-width:620px){.bottomNav{margin-left:var(--ha-space-4, 16px)}}.grid>*{min-width:0}.activityRowMeta{color:var(--text);margin-top:1.6px;font-variant-numeric:tabular-nums}:host{--primary:#03A9F4;--font:Inter,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;--font-tile:Geist,var(--font);--w-regular:400;--w-medium:500;--w-semibold:600;--w-bold:700;--w-heavy:800;--t-display:52px;--t-title:22px;--t-card-title:18px;--t-value:16px;--t-section:18px;--t-strong:14px;--t-body:12px;--t-caption:12px;--lh-display:1.05;--lh-title:1;--t-wx-temp:64px;--t-wx-range:24px;--t-tile-title:14px;--lh-tile-title:20px;--t-tile-detail:16px;--lh-tile-detail:20px;--inset:var(--ha-space-3, 12px);--r-card:36px;--r-tile:24px;--r-inner:16px;--r-fine:12px;--tile-min:56px;--chip-size:40px;--glyph-size:32px;--gutter:var(--ha-space-6, 24px);--grid-gap:var(--ha-space-4, 16px)}@media (max-width:620px){:host{--t-display:46px;--t-title:20px;--t-value:20px;--t-section:16px;--t-strong:15px;--t-body:14px;--t-caption:11px;--lh-display:.92;--lh-title:1.05}}#app{font-family:var(--font);font-size:var(--t-body);font-weight:var(--w-regular);line-height:1.4}#app button,#app input,#app select,#app textarea{font-family:inherit}:where(#app) strong,:where(#app) b{font-weight:var(--w-bold)}.settingsTitle{font-size:var(--t-display);font-weight:var(--w-heavy);line-height:var(--lh-display);letter-spacing:-.055em}.activityTitle{font-size:var(--t-card-title);font-weight:var(--w-medium);font-style:italic;line-height:1.1;letter-spacing:-.02em;text-box:trim-both cap alphabetic}.activityRowMeta{font-size:var(--t-value);font-weight:var(--w-regular);line-height:1.15;letter-spacing:-.02em}.sectionLabel{font-size:var(--t-section);font-weight:var(--w-regular);line-height:1.2;letter-spacing:-.01em}.activityRowName,.timeLabel{font-family:var(--font-tile);font-size:var(--t-tile-title);font-weight:var(--w-semibold);line-height:var(--lh-tile-title);letter-spacing:0}.toggleRow strong,.primary,.tab,.themeBtn,.wxLayoutBtn,.toast{font-size:var(--t-strong);font-weight:var(--w-semibold);line-height:1.25;letter-spacing:-.01em}.status,.note,.settingsSelect,.pill{font-size:var(--t-body);font-weight:var(--w-regular);line-height:1.4;letter-spacing:0}.metaTable th,#app code{font-size:var(--t-caption);font-weight:var(--w-regular);line-height:1.35;letter-spacing:0}.hcAreaGallery,.hcAreaPanel{height:340px}@media (max-width:900px){.hcAreaPanel,.hcAreaPanel.active{height:320px}}@media (max-width:900px){.hcAreaGallery{height:auto}.hcAreaPanel,.hcAreaPanel.active{height:auto;min-height:320px}}@media (max-width:620px){.view{padding-left:0;padding-right:0}.settingsHeader{margin-left:var(--ha-space-4, 16px);margin-right:var(--ha-space-4, 16px)}.tabs.rubberTabs,.sectionLabel{margin-left:var(--ha-space-4, 16px)}.grid{gap:var(--ha-space-2, 8px)}.sectionLabel{margin-bottom:var(--ha-space-2, 8px)}.hcAreaGallery{gap:var(--ha-space-2, 8px)}.hcAreaPanel,.hcAreaPanel.active{flex:0 0 100%;min-width:100%}.card,.hcAreaPanel{padding:var(--ha-space-4, 16px)}.activityRows{gap:var(--ha-space-2, 8px)}.activityRow{padding:var(--ha-space-3, 12px) var(--ha-space-3, 12px)}}.tabs.rubberTabs .tab{white-space:nowrap}@media (max-width:620px){.tabs.rubberTabs{display:flex;width:max-content;max-width:calc(100% - 32px);overflow-x:auto;scrollbar-width:none}.tabs.rubberTabs::-webkit-scrollbar{display:none}.tabs.rubberTabs .tab{flex:0 0 auto}}.toast{position:fixed;z-index:400;display:flex;align-items:center;gap:var(--ha-space-3, 12px)}.toast.withAction{pointer-events:auto}.toastAction{border:0;padding:0;background:none;color:inherit;font:inherit;text-decoration:underline;text-underline-offset:3px;cursor:pointer}.metaTableWrap{overflow-x:auto}.metaTable{width:100%;border-collapse:collapse}.metaTable th{text-align:left;color:var(--muted);padding:var(--ha-space-3, 12px) var(--ha-space-4, 16px);border-bottom:.32px solid var(--divider);text-transform:uppercase;letter-spacing:.1em}.metaTable td{padding:var(--ha-space-3, 12px) var(--ha-space-4, 16px);border-top:.32px solid var(--divider);vertical-align:middle;color:var(--soft)}.metaTable tbody tr:first-child td{border-top:0}.metaTable :is(th,td):first-child{padding-left:var(--ha-space-1, 4px)}.metaTable :is(th,td):last-child{padding-right:var(--ha-space-1, 4px)}.metaTable .metaSwitchCol{width:1%;white-space:nowrap;text-align:right}.metaTable .metaSwitchCol .switch{display:inline-block;vertical-align:middle}.sheet{position:absolute;left:0;right:0;bottom:0;z-index:31;display:grid;gap:var(--ha-space-4, 16px);max-height:88%;overflow-y:auto;overscroll-behavior:contain;padding:var(--ha-space-3, 12px) var(--ha-space-4, 16px) calc(var(--ha-space-6, 24px) + env(safe-area-inset-bottom,0px));border-radius:var(--r-card) var(--r-card) 0 0;background:var(--modal);box-shadow:0 -.5px 0 var(--divider),0 -18px 40px var(--lift);transform:translateY(105%);visibility:hidden;transition:transform .42s cubic-bezier(.2,.9,.25,1.06),visibility 0s linear .42s}.sheet.open{transform:none;visibility:visible;transition:transform .42s cubic-bezier(.2,.9,.25,1.06)}@media (prefers-reduced-motion: reduce){.sheet{transition:none}}.card,.panel,.hcAreaPanel.active{padding:var(--inset)}.hcAreaPanel{border-radius:var(--r-tile);padding:var(--inset)}.hcAreaPanel.active,.activityRow{border-radius:var(--r-tile)}.activityRow{min-height:var(--tile-min);padding:var(--ha-space-2, 8px) var(--inset);gap:var(--inset)}.activityRow{grid-template-columns:var(--chip-size) minmax(0,1fr)}.activityRows{gap:var(--ha-space-3, 12px)}.activityRowMeta{color:var(--text)}.activityRowMeta{margin-top:0}.navBtn,.back{display:grid;place-items:center;width:var(--chip-size);height:var(--chip-size);min-height:0;padding:0;border-radius:var(--r-inner)}.segBtn{min-height:40px;padding:0 var(--ha-space-6, 24px);border:0;border-radius:var(--r-fine);background:transparent;color:var(--text);cursor:pointer}.segBtn:hover{background:var(--hover)}.tabs.rubberTabs{padding:var(--ha-space-1, 4px);gap:var(--ha-space-1, 4px);border:0;border-radius:var(--r-inner);background:var(--seg-bg)}.rubberIndicator{top:4px;left:4px;height:calc(100% - 8px);border-radius:var(--r-fine);background:var(--seg-on)}.tabs.rubberTabs .tab{min-height:40px;padding:0 var(--ha-space-6, 24px)}.tabs.rubberTabs .tab.active{color:var(--text)}#app.light .rubberIndicator{box-shadow:0 1px 3px var(--lift)}@media (max-width:620px){:host{--gutter:0px;--grid-gap:var(--ha-space-4, 16px)}}#app{--group-bg:var(--card)}.sheet{--group-bg:var(--tile)}.view{padding-left:var(--gutter);padding-right:var(--gutter)}.grid{gap:var(--grid-gap)}#settingsView .toggleList{display:grid;gap:0;border-radius:var(--r-tile);background:var(--group-bg);overflow:hidden}#settingsView .toggleRow{position:relative;display:flex;align-items:center;justify-content:space-between;gap:var(--ha-space-4, 16px);min-height:56px;padding:var(--ha-space-3, 12px) var(--ha-space-4, 16px);border-radius:0;background:transparent}#settingsView .status{color:var(--muted);margin-top:0;font-variant-numeric:tabular-nums}#settingsView .card{display:grid;gap:var(--ha-space-3, 12px);padding:0;border:0;border-radius:0;background:none}#settingsView .card+.card{margin-top:var(--ha-space-8, 32px)}#settingsView .note{margin:0 var(--ha-space-1, 4px) var(--ha-space-1, 4px)}#settingsView .toggleRow>div:first-child{display:grid;gap:2px;min-width:0}@keyframes wxBreathe{50%{transform:scale(1.03)}}@keyframes wxBob{50%{transform:translateY(-1px)}}@keyframes wxDrift{0%,to{transform:translate(-1.5px)}50%{transform:translate(1.5px)}}@keyframes wxFall{0%{transform:translateY(-5px);opacity:0}18%,72%{opacity:1}to{transform:translateY(9px);opacity:0}}@keyframes wxSnow{0%{transform:translateY(-6px);opacity:0}20%,75%{opacity:1}to{transform:translate(1.5px,8px);opacity:0}}@keyframes wxTwinkle{50%{opacity:.35}}.segBtn{transition:background .15s ease,transform .18s cubic-bezier(.34,1.46,.64,1),box-shadow .15s ease,color .15s ease}.segBtn:hover{background:transparent}@media (hover:hover){.segBtn:hover{background:var(--color-state-hover)}}.tabs.rubberTabs .tab.active:hover{background:transparent}.segBtn:active{background:var(--color-state-pressed);transform:scale(.97)}.segBtn:focus-visible{outline:none;box-shadow:inset 0 0 0 2px var(--color-border-focus)}.segBtn:disabled{opacity:.4;cursor:default}', w0 = `#app{--hc-on-accent:#f4f3f3;--hc-open-edge:rgba(255,255,255,.1);--hc-hair:inset 0 0 0 .2px var(--line),inset 0 -.2px 0 var(--line);--hc-hair-all:inset 0 0 0 .4px var(--line)}#app.light{--hc-open-edge:#e3e3e3}#homeView .card{padding:var(--inset);border-radius:var(--r-card);box-shadow:var(--hc-hair)}#homeView .card:has(>.activityHeader){padding-top:var(--ha-space-4, 16px);box-shadow:var(--hc-hair-all)}#homeView .activityHeader{height:28px;padding:0 var(--ha-space-4, 16px);gap:var(--ha-space-6, 24px);margin-bottom:var(--ha-space-4, 16px)}#homeView .activityHeader .activityIcon{display:none}:is(#homeView,.tfMoreBackdrop,.tfEditTray,.tfMiniPhone) .activityTitle{font:italic 500 18px/1.1 var(--font-tile);letter-spacing:-.02em;text-box:none}#homeView .card .activityRows{gap:0}#homeView .card .jointRows{padding:0;background:transparent}#homeView .card .activityRow{min-height:var(--tile-min);padding:var(--ha-space-2, 8px) var(--inset);gap:var(--ha-space-3, 12px);border-radius:var(--r-tile);grid-template-columns:var(--chip-size) minmax(0,1fr);background:transparent}#homeView .activityRowName{font:600 14px/20px var(--font-tile)}#homeView .activityRowMeta{font:400 16px/1.15 var(--font);margin:0}#homeView .card .activityRow.tap{cursor:pointer}#homeView .card .activityRow:is(.tap,:has(.tfName)){transition:background .15s ease,box-shadow .15s ease}#homeView .card .activityRow:is(.tap,:has(.tfName)):hover{background:var(--tile)}#homeView .wxWide{gap:var(--ha-space-4, 16px)}#homeView .wxCondition{display:flex;flex-direction:column;justify-content:space-between;gap:var(--ha-space-3, 12px);padding:var(--ha-space-3, 12px) var(--ha-space-4, 16px);border-radius:28px}#homeView .wxCondName{font:400 18px/1.2 var(--font)}@media (max-width:620px){#homeView .wxDeg{font-size:46px}#homeView .wxRange{font-size:20px}}.tfLabel{grid-column:1/-1}.tfCard{grid-column:span 6;align-self:start;display:flex;flex-direction:column}.tfIcon{display:grid;place-items:center;width:var(--chip-size);height:var(--chip-size);border-radius:var(--r-inner);flex:none;--mdc-icon-size:var(--glyph-size)}#app.house{--hc-icon:#3a3a3a;--hc-icon-ink:var(--text)}#app.house.light{--hc-icon:#e6e6e6;--hc-icon-ink:var(--title)}@media (max-width:620px){#app.house{--grid-gap:var(--ha-space-4, 16px)}#app.house .settingsTitle{font-size:32px}#app.house :is(.tfAreaHead,#settingsView>.settingsHeader) .back{margin-block:calc((32px * .92 - 40px) / 2)}#app.house :is(.tfAreaHead,#settingsView>.settingsHeader) .back svg{width:24px;height:24px}}@container wb-bento (width < 652px){#app.house .wbBento{gap:var(--grid-gap)}#app.house .wbItem[data-size=tile]{width:calc((100% - var(--grid-gap)) / 2)}}#app.house #homeView{overflow-anchor:none}.tfCard .activityRow .tfIcon{background:var(--hc-icon);color:var(--hc-icon-ink)}.tfCard .activityRow{display:grid;align-items:center}.tfBack{display:grid;place-items:center;width:36px;height:36px;padding:0;border:0;background:transparent;color:var(--text);cursor:pointer}.tfBack .icon{width:36px;height:36px}.tfGraph{display:block;width:100%;flex:1;min-height:80px}.tfGraph text{fill:var(--muted);font:400 11px var(--font)}.tfAction{display:flex;flex-direction:column;gap:var(--ha-space-3, 12px);padding:var(--ha-space-4, 16px);border-radius:28px;background:var(--card);box-shadow:var(--hc-hair)}.tfActionHead{display:flex;align-items:center;gap:var(--ha-space-3, 12px);min-width:0}.tfAction>.tfActionHead{margin-bottom:auto}.tfActionHead>:is(div,.tfName){min-width:0}.tfAction .tfIcon{border:0;padding:0;background:var(--hc-icon);color:var(--hc-icon-ink);cursor:pointer}.tfAction.on[data-light] .tfIcon{background:var(--light-soft);color:var(--light-ink)}.tfBar{position:relative;height:44px;border-radius:16px;background:var(--tile);overflow:hidden;cursor:pointer;touch-action:pan-y;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}:is(.tfBar,.tfTilt).held{outline:2px solid var(--primary);outline-offset:-2px}.tfBar i{position:absolute;inset:0 auto 0 0;background:linear-gradient(90deg,#ffc247,#fa0)}.tfBar .was{position:absolute;top:12px;bottom:12px;width:2px;margin-left:-1px;border-radius:1px;background:var(--text);opacity:.22}.tfBar:is(.ct,.hue) .was{width:3px;margin-left:-1.5px;border-radius:2px;background:#fff;box-shadow:0 0 0 1px #00000073;opacity:1}.tfBar:focus-visible{outline:2px solid var(--primary);outline-offset:2px}.tfBlock{grid-column:span 6;align-self:start;display:grid;align-content:start;min-width:0;container-type:inline-size}.tfActions{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:var(--ha-space-3, 12px)}.tfAction{grid-column:span 2}@container (max-width:289px){.tfActions{grid-template-columns:1fr}.tfAction{grid-column:auto}}.tfBar:after{content:"";position:absolute;top:0;right:0;bottom:0;left:0;border-radius:inherit;box-shadow:var(--hc-hair-all);pointer-events:none}.tfAction :is(.activityRowName,.activityRowMeta){white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#app.house #settingsView :is(.rubberTabs:not(.houseTabs),.settingsPane:not(#housePane)){display:none}#app.house #housePane{display:block}#housePane .houseTab{display:none}#housePane .houseTab.active{display:block}#housePane .toggleRow:has(>.switch){flex-direction:row-reverse;justify-content:flex-end}#housePane .toggleRow:has(>.switch)>div:first-child{flex:1}#housePane .toggleRow:has(>.themeChoice,>.settingsSelect){flex-direction:column;align-items:stretch;gap:var(--ha-space-3, 12px)}#housePane .toggleRow>.settingsSelect{width:100%}#housePane .themeChoice[hidden]{display:none}#housePane .houseTab>.card:has(>.tfSetGroup){gap:var(--ha-space-6, 24px)}#housePane .tfSetGroup{display:grid;gap:var(--ha-space-2, 8px)}#housePane .tfSetGroup>.sectionLabel{margin:0 var(--ha-space-4, 16px)}#housePane{container:housepane/inline-size}#housePane .tfLightCards{display:none}@container housepane (width < 720px){#housePane .houseTab .metaTableWrap{display:none}#housePane .tfLightCards{display:grid;gap:var(--ha-space-2, 8px)}}#housePane .wxLayoutBtn:disabled{opacity:.4;cursor:default}.tfTableNote{margin:0 0 var(--ha-space-3, 12px);padding:var(--ha-space-3, 12px) var(--ha-space-4, 16px);border-radius:var(--r-inner);background:color-mix(in srgb,var(--primary) 14%,transparent);color:var(--text)}.tfLightTable td{white-space:nowrap}.tfLightTable td strong{font:600 14px/20px var(--font-tile)}.tfLightTable .settingsSelect{min-width:150px}.tfLightTable .settingsSelect:disabled{opacity:.4}.tfDacPad{min-width:0}.tfDacPad>dual-controller-v3{display:block}.tfBento{grid-column:1/-1;min-width:0}.tfIcon.art{background-size:cover;background-position:center}.tfBar.ct{background:linear-gradient(90deg,#ff9e45,#ffd3a3 32%,#fff7ee 55%,#d7e7ff)}.tfBar.hue{background:linear-gradient(90deg,red,#ff0 17%,#0f0 33%,#0ff,#00f 67%,#f0f 83%,red)}.tfBar b{position:absolute;top:8px;bottom:8px;width:4px;margin-left:-2px;border-radius:2px;background:#fff;box-shadow:0 0 0 .5px #0006,0 1px 3px #00000040}.tfAction:not(.on) .tfBar:is(.ct,.hue){opacity:.45}.tfBar:is(.pos,.vol) i{background:var(--primary)}:is(.tfStep,.tfSeg,.tfBlocks,.tfTilt,.tfChips){font-family:var(--font-tile)}.tfStep{display:flex;align-items:center;height:44px;border-radius:16px;background:var(--tile);box-shadow:var(--hc-hair-all)}.tfStep button{flex:0 1 44px;min-width:32px;height:44px;min-height:0;padding:0;border:0;border-radius:16px;background:transparent;color:var(--text);cursor:pointer}.tfStep svg{display:block;width:22px;height:22px;margin:auto;fill:currentColor}.tfStep output{flex:1 0 auto;white-space:nowrap;text-align:center;font:500 20px/1.2 var(--font-tile);font-variant-numeric:tabular-nums}.tfSeg{display:flex;gap:var(--ha-space-1, 4px);height:44px;padding:var(--ha-space-1, 4px);border-radius:16px;background:var(--tile);box-shadow:var(--hc-hair-all)}.tfSeg button{flex:1;min-width:0;min-height:0;padding:0 var(--ha-space-2, 8px);border:0;border-radius:12px;background:transparent;color:var(--muted);font:600 14px/20px var(--font-tile);cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tfSeg button[aria-pressed=true]{background:var(--bright);color:var(--on-bright)}.tfSeg button:not([aria-pressed]){color:var(--text)}.tfSeg button:disabled{opacity:.4;cursor:default}.tfSeg svg{display:block;width:22px;height:22px;margin:auto;fill:currentColor}#housePane .themeChoice,.tfBoardMenu .tfHeightTabs,.wb .wbSegments{gap:var(--ha-space-1, 4px);padding:var(--ha-space-1, 4px);border:0;border-radius:16px;background:var(--tile);box-shadow:var(--hc-hair-all)}#housePane .themeChoice{display:flex;flex-wrap:nowrap;width:100%}#housePane .themeChoice>button{flex:1 1 0;overflow:hidden;text-overflow:ellipsis}:is(#housePane .themeChoice :is(.wxLayoutBtn,.themeBtn),.tfBoardMenu .tfHeightTabs button,.wb .wbSegments button){height:32px;min-width:0;min-height:0;padding:0 var(--ha-space-3, 12px);border:0;border-radius:12px!important;background:transparent;color:var(--muted);font:600 14px/20px var(--font-tile)!important;white-space:nowrap;cursor:pointer}:is(#housePane .themeChoice :is(.wxLayoutBtn,.themeBtn),.tfBoardMenu .tfHeightTabs button,.wb .wbSegments button):hover:not(:disabled):not([aria-pressed=true]):not([aria-checked=true]):not(.active){background:transparent;color:var(--text)}:is(#housePane .themeChoice :is(.wxLayoutBtn[aria-pressed=true],.themeBtn.active),.tfBoardMenu .tfHeightTabs button[aria-checked=true],.wb .wbSegments button[aria-pressed=true]){background:var(--bright);color:var(--on-bright)}.tfChips{display:flex;flex-wrap:wrap;gap:var(--ha-space-2, 8px)}.tfChips button{height:40px;min-height:0;padding:0 var(--ha-space-4, 16px);border:0;border-radius:16px;background:var(--tile);color:var(--text);font:600 14px/20px var(--font-tile);cursor:pointer;box-shadow:var(--hc-hair-all)}.tfChips button[aria-pressed=true]{background:var(--bright);color:var(--on-bright)}.tfCard .tfPlug .tfIcon{border:0;padding:0;cursor:pointer}.tfCardGraph{height:120px;padding:0 var(--inset)}.tfCardGraph .tfGraph{height:100%}.tfAction.on[data-tone=alarm] .tfIcon{background:#e53935;color:#fff}.tfName{flex:1;display:block;min-width:0;min-height:0;padding:0;border:0;border-radius:0;background:none;color:inherit;font:inherit;text-align:left;cursor:pointer}.tfName>span{display:block}.tfTitleBtn{min-height:0;padding:0;border:0;border-radius:0;background:none;color:inherit;text-align:left;cursor:pointer}.tfAreas{grid-column:1/-1;min-width:0}.tfBlocks{position:relative;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:var(--ha-space-1, 4px);height:44px;padding:var(--ha-space-1, 4px);border-radius:16px;background:var(--tile);box-shadow:var(--hc-hair-all);cursor:pointer;touch-action:none;-webkit-user-select:none;user-select:none;container:blocks/inline-size}.tfBlocks>span{position:relative;display:grid;place-items:center;overflow:hidden;border-radius:4px;transition:background .12s}.tfBlocks>span:first-child{border-radius:12px 4px 4px 12px}.tfBlocks>span:nth-child(4){border-radius:4px 12px 12px 4px}.tfBlocks:not(.fine)>span:hover{background:color-mix(in srgb,var(--text) 7%,transparent)}.tfBlocks i{position:absolute;inset:0 auto 0 0;border-radius:inherit;background:var(--primary)}.tfBlocks b{position:relative;color:var(--text);font:600 14px/1 var(--font-tile);transition:opacity .15s}.tfBlocks b small{font:inherit}@container blocks (width < 164px){.tfBlocks b small{display:none}}.tfBlocks b.lit{color:#fff}.tfBlocks.fine b{opacity:0}.tfTip{position:absolute;bottom:calc(100% + 8px);z-index:2;transform:translate(-50%);padding:var(--ha-space-1, 4px) var(--ha-space-2, 8px);border-radius:7px;background:var(--text);color:var(--card);font:700 12px/16px var(--font-tile);white-space:nowrap;pointer-events:none;opacity:0;transition:opacity .12s}.tfBlocks.fine .tfTip{opacity:1}.tfTilt{position:relative;display:flex;align-items:center;justify-content:space-between;height:44px;border-radius:16px;background:var(--tile);box-shadow:var(--hc-hair-all);cursor:pointer;touch-action:pan-y;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}.tfTilt i{position:absolute;top:4px;bottom:4px;left:4px;border-radius:12px;background:var(--primary)}.tfTilt span{position:relative;padding:0 var(--ha-space-4, 16px);color:var(--text);font:600 14px/1 var(--font-tile)}.tfTilt span.lit{color:#fff}:is(.tfBlocks,.tfTilt):focus-visible{outline:2px solid var(--primary);outline-offset:2px}.tfCoverBtns svg{fill:none}.tfCoverArt{align-self:center;width:min(294px,100%,max(150px,100vh - 520px));aspect-ratio:1;border-radius:24px;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent}.tfCoverArt.x{cursor:ew-resize}.tfCoverArt.y{cursor:ns-resize}.tfCoverArt:focus-visible{outline:none;box-shadow:0 0 0 3px var(--primary)}.tfCoverArt svg{display:block;width:100%;height:100%}.tfSide{grid-column:1/-1;align-self:start;min-width:0}.tfSideLabel{display:flex;align-items:baseline;justify-content:space-between;gap:var(--ha-space-4, 16px);margin-right:var(--ha-space-6, 24px)}#homeView .tfSide.tfSums .card .activityRows{grid-template-columns:repeat(auto-fill,minmax(min(150px,calc(50% - 10px)),1fr))}#homeView .tfSide.tfFavs .card .activityRows{grid-template-columns:repeat(auto-fill,minmax(min(240px,calc(50% - 10px)),1fr))}#homeView .tfSum .tfIcon{background:var(--sum,var(--hc-icon));color:var(--sum-ink,var(--hc-icon-ink))}#app.house .tfSum{--sum-ink:var(--sum-d,var(--hc-icon-ink))}#app.house.light .tfSum{--sum-ink:var(--sum-l,var(--hc-icon-ink))}#app.house .tfSum[data-summary=climate]{--g0:var(--g0-d);--g1:var(--g1-d);--g2:var(--g2-d)}#app.house.light .tfSum[data-summary=climate]{--g0:var(--g0-l);--g1:var(--g1-l);--g2:var(--g2-l)}#app.house .tfSum[data-summary=climate] .tfIcon svg :is(path,circle,rect):not(mask *){fill:url(#hcClimateGrad)}.tfGradDefs{position:absolute;width:0;height:0;overflow:hidden;pointer-events:none}.tfSide :is(.activityRowName,.activityRowMeta){white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tfSide .activityRow>div{min-width:0}:is(.tfCard,.tfMoreList,.tfMoreActions) .tfPlug.on[data-light] .tfIcon{background:var(--light-soft);color:var(--light-ink)}:is(.tfCard,.tfMoreList,.tfMoreActions) .tfPlug.on[data-tone=alarm] .tfIcon{background:#e53935;color:#fff}.tfMoreList{display:flex;flex-direction:column;gap:var(--ha-space-4, 16px)}.tfMoreGroupName{margin:0 0 var(--ha-space-1, 4px) var(--ha-space-3, 12px);color:var(--muted);font:500 13px/18px var(--font)}.tfMoreTiles{display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}.tfMoreTiles.single{grid-template-columns:1fr}.tfMoreList .activityRow{display:grid;grid-template-columns:var(--chip-size) minmax(0,1fr);align-items:center;gap:var(--ha-space-3, 12px);min-height:var(--tile-min);padding:var(--ha-space-2, 8px) var(--inset);border-radius:var(--r-tile);transition:background .15s ease}.tfMoreList .activityRow:hover{background:var(--tile)}.tfMoreList .activityRow .tfIcon{background:var(--hc-icon);color:var(--hc-icon-ink)}.tfMoreList .tfPlug .tfIcon{border:0;padding:0;cursor:pointer}.tfMoreList .tfPick{grid-template-columns:var(--chip-size) minmax(0,1fr) auto}.tfMoreList :is(.activityRowName,.activityRowMeta){white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tfStar{display:grid;place-items:center;width:36px;height:36px;min-height:0;padding:0;border:0;background:none;color:var(--muted);cursor:pointer}.tfStar[aria-pressed=true]{color:#fa0}.tfStar svg{width:24px;height:24px}.tfMoreHead .activityTitle{flex:1;min-width:0}.tfMoreBackdrop{position:fixed;top:0;right:0;bottom:0;left:0;z-index:180;display:grid;place-items:center;padding:var(--ha-space-4, 16px);background:#00000073}.tfMoreBackdrop,.tfMore,.tfMoreSideInner,.tfMoreSideBody{overscroll-behavior:contain}.tfMoreBackdrop[hidden]{display:none}.tfMoreBackdrop.tfMoreUnder{z-index:179;pointer-events:none}.tfMore{flex:none;width:440px;max-width:100%;min-height:0;overflow:auto;display:flex;flex-direction:column;gap:var(--ha-space-4, 16px);padding:var(--ha-space-5, 20px);border-radius:var(--r-card);background:var(--card);box-shadow:var(--hc-hair-all)}.tfMoreHead{display:flex;align-items:center;justify-content:space-between;gap:var(--ha-space-3, 12px);min-height:36px}.tfMoreState{font:500 28px/1.15 var(--font-tile);letter-spacing:-.01em}.tfMoreSub{margin-top:var(--ha-space-1, 4px);color:var(--muted);font:500 13px/18px var(--font)}.tfMoreState.live{color:var(--primary)}.tfMoreRows{display:flex;flex-direction:column}.tfMoreRow{display:flex;justify-content:space-between;gap:var(--ha-space-4, 16px);padding:var(--ha-space-3, 12px) 0;box-shadow:inset 0 -.4px 0 var(--line);font:400 14px/20px var(--font)}.tfMoreRow span:first-child{color:var(--muted)}.tfMoreNote{color:var(--muted);font:400 12px/16px var(--font)}@media (max-width:1199px) and (min-width:901px){.tfCard{grid-column:span 6}.tfBlock{grid-column:span 12}}@media (max-width:900px){.tfCard,.tfBlock{grid-column:auto}}.tfMoreTileHead .tfName{display:grid;flex:1;min-width:0;cursor:default}.tfMoreTileHead :is(.activityRowName,.activityRowMeta){white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tfMoreTileHead .tfIcon{border:0;padding:0;background:var(--hc-icon);color:var(--hc-icon-ink);cursor:pointer}.tfMoreTileHead div.tfIcon{cursor:default}.tfMoreTileHead.on[data-light] .tfIcon{background:var(--light-soft);color:var(--light-ink)}.tfMoreTileHead.on[data-tone=alarm] .tfIcon{background:#e53935;color:#fff}.tfMorePages{display:grid;grid-auto-flow:column;grid-auto-columns:100%;align-items:start;gap:var(--ha-space-4, 16px);flex:none;overflow-x:auto;overflow-y:hidden;overscroll-behavior-x:contain;scroll-snap-type:x mandatory;scrollbar-width:none;transition:height .25s cubic-bezier(.2,.7,.3,1)}@media (prefers-reduced-motion:reduce){.tfMorePages{transition:none}}.tfMorePages::-webkit-scrollbar{display:none}.tfMorePage{display:flex;flex-direction:column;gap:var(--ha-space-4, 16px);min-width:0;scroll-snap-align:start;scroll-snap-stop:always}.tfMoreSpace{flex:none;display:flex;flex-direction:column;justify-content:space-between;gap:var(--ha-space-3, 12px);height:224px;padding:var(--ha-space-4, 16px);border-radius:16px;background:var(--tile);overflow:hidden}.tfMoreSpace.tfMoreFill{justify-content:center;align-items:center;height:auto;padding:0;background:none;border-radius:0}.tfMoreSpace.tfMoreFill>.tfCoverArt{width:100%;height:auto;max-width:none;align-self:center}.tfMoreSpace.tfMoreFill>.tfDacPad{width:100%;height:100%}.tfMoreBig{display:flex;align-items:baseline;min-width:0;font:500 64px/1 var(--font-tile);letter-spacing:-.03em;white-space:nowrap}.tfMoreBig.live{color:var(--primary)}.tfMoreNum{overflow:hidden;text-overflow:ellipsis}.tfMoreUnit{margin-inline-start:var(--ha-space-2, 8px);font-size:24px;letter-spacing:0}.tfMoreFacts{display:flex;flex:1;flex-direction:column;justify-content:space-evenly;min-height:0}.tfMoreFact{display:flex;justify-content:space-between;gap:var(--ha-space-4, 16px);font:400 14px/20px var(--font)}.tfMoreFact span:first-child{color:var(--muted)}.tfMoreFact span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tfMoreGraph{display:flex;flex:none;flex-direction:column;gap:var(--ha-space-2, 8px)}.tfMoreGraph .tfMoreGroupName{margin:0}.tfMoreGraph .tfGraph.tfDay{width:100%}.tfMoreDots{display:flex;flex:none;justify-content:center;gap:var(--ha-space-1, 4px);margin-top:calc(var(--ha-space-1, 4px) * -1)}.tfMoreDots button{display:grid;place-items:center;width:24px;height:24px;min-height:0;padding:0;border:0;background:none;cursor:pointer}.tfMoreDots button:before{content:"";width:8px;height:8px;border-radius:50%;background:var(--muted);opacity:.45;transition:opacity .15s ease,background .15s ease}.tfMoreDots button[aria-selected=true]:before{background:var(--text);opacity:1}.tfMoreDots.tfMorePageIcons{gap:var(--ha-space-1, 4px);align-self:center;margin-top:0;padding:var(--ha-space-1, 4px);border-radius:20px;background:var(--tile)}.tfMoreDots.tfMorePageIcons button{width:48px;height:32px;border-radius:16px;color:var(--muted);transition:background .15s ease,color .15s ease}.tfMoreDots.tfMorePageIcons button:before{display:none}.tfMoreDots.tfMorePageIcons button svg{width:20px;height:20px;fill:currentColor}.tfMoreDots.tfMorePageIcons button[aria-selected=true]{background:var(--text);color:var(--card)}.tfMoreDots.tfMorePageIcons button:not([aria-selected=true]):hover{color:var(--text)}#homeView .grid>.tfDashTiles>.tfAction.tfHeadOnly,#homeView .grid .tfAction.tfHeadOnly{align-self:start}.tfMoreLink{margin-top:auto}.tfMoreLink svg{transform:none!important}.tfMorePage .tfMoreRows{flex:none}#app.showDensity #homeView :is(.card,.tfAction){position:relative;outline:1px dashed color-mix(in srgb,var(--primary) 70%,transparent);outline-offset:-1px}#app.showDensity #homeView :is(.card,.tfAction):after{content:attr(data-h);position:absolute;top:6px;right:12px;z-index:5;padding:2px var(--ha-space-2, 8px);border-radius:99px;background:var(--primary);color:#fff;font:600 11px/16px var(--font);pointer-events:none}.densityBadge{position:fixed;left:50%;bottom:calc(16px + env(safe-area-inset-bottom,0px));z-index:80;transform:translate(-50%);display:flex;align-items:center;gap:var(--ha-space-3, 12px);padding:var(--ha-space-2, 8px) var(--ha-space-4, 16px);border-radius:99px;background:var(--bright);color:var(--on-bright);font:600 13px/18px var(--font);box-shadow:0 6px 20px #00000040;pointer-events:none;white-space:nowrap}.densityBadge[hidden]{display:none}.densityBadge b{font-variant-numeric:tabular-nums}.densityBadge small{font-weight:400;opacity:.75}#homeView .card.tfCard{container-type:inline-size}#homeView .card.tfCard .activityRows{grid-template-columns:repeat(2,minmax(0,1fr));gap:0}@container (max-width:279px){#homeView .card .activityRows{grid-template-columns:1fr}}.tfMorePair{position:relative;display:flex;align-items:stretch;max-width:100%;max-height:calc(100vh - 32px);max-height:calc(100dvh - 32px)}#app[data-more=sheet] .tfMoreBackdrop{place-items:end center;padding:0}#app[data-more=sheet] .tfMorePair{max-height:85vh;animation:tfSheetIn .28s cubic-bezier(.2,.7,.3,1)}#app[data-more=sheet] .tfMorePair.still{animation:none}#app[data-more=sheet] .tfMore{width:min(640px,100vw)}#app[data-more=sheet] :is(.tfMore,.tfMoreSideInner){border-radius:var(--r-card) var(--r-card) 0 0}@keyframes tfSheetIn{0%{transform:translateY(100%)}}.tfDetailsBtn{display:flex;flex:none;align-items:center;justify-content:space-between;gap:var(--ha-space-3, 12px);width:100%;height:44px;min-height:0;padding:0 var(--ha-space-3, 12px) 0 var(--ha-space-4, 16px);border:0;border-radius:16px;background:var(--tile);color:var(--text);font:600 14px/20px var(--font-tile);cursor:pointer}.tfDetailsBtn svg{width:20px;height:20px;transition:transform .2s ease}.tfDetailsBtn[aria-expanded=true] svg{transform:rotate(180deg)}.tfMoreSide{position:absolute;top:0;bottom:0;left:100%;width:0;overflow:hidden;visibility:hidden;transition:width .28s cubic-bezier(.2,.7,.3,1),visibility 0s linear .28s}.tfMorePair.details .tfMoreSide{width:312px;visibility:visible;transition:width .28s cubic-bezier(.2,.7,.3,1)}.tfMoreSideInner{box-sizing:border-box;display:flex;flex-direction:column;gap:var(--ha-space-4, 16px);width:300px;height:100%;margin-left:var(--ha-space-3, 12px);padding:var(--ha-space-5, 20px);overflow:auto;border-radius:var(--r-card);background:var(--card);box-shadow:var(--hc-hair-all)}.tfMoreSideInner .tfMoreHead{justify-content:flex-start}.tfMorePair.over .tfMoreSide{position:absolute;top:0;right:0;bottom:0;left:0;z-index:1;width:auto;transform:translate(24px);opacity:0;transition:transform .25s cubic-bezier(.2,.7,.3,1),opacity .2s ease,visibility 0s linear .25s}.tfMorePair.over.details .tfMoreSide{width:auto;transform:none;opacity:1;transition:transform .25s cubic-bezier(.2,.7,.3,1),opacity .2s ease}.tfMorePair.over .tfMoreSideInner{width:100%;margin:0}@media (max-width:620px){.tfMoreSideInner{border-radius:var(--r-card) var(--r-card) 0 0}}@media (prefers-reduced-motion:reduce){.tfMorePair,.tfMoreSide{animation:none!important;transition:none!important}}.tfAreaPanel .icon{width:22px;height:22px}#app .hcAreaPanel.tfAreaPanel{padding:0}#app .hcAreaPanel.tfAreaPanel.active{border-radius:28px}.tfAreaPanel .panelExpanded>.tfRoomTile{height:100%;box-sizing:border-box;background:none;box-shadow:none}#app.tfBoard .tfAreaPanel .tfRoomTile[data-rows="1"]{padding:var(--ha-space-2, 8px)}#app.tfBoard .tfAreas[data-rows="1"] .hcAreaPanel.tfAreaPanel.active{border-radius:24px}.tfAreaIcon{flex:none;border:0;padding:0;background:var(--hc-icon);color:var(--hc-icon-ink);--mdc-icon-size:22px}button.tfAreaIcon{cursor:pointer}.tfAreaGlyph{display:grid;place-items:center}.tfAreaHead{grid-column:1/-1;margin-bottom:0}#app.tfAreaOpen:not(.tfWeatherOpen) #homeView .grid>.tfBento{display:none}#app.tfWeatherOpen #homeView .grid>.tfBento .wbBento{margin:0;padding:0;justify-content:flex-start}#app.tfWeatherOpen .tfBento.tfPegs .wbBento{display:grid;grid-template-columns:repeat(var(--peg-n),var(--peg-w));grid-auto-rows:var(--tile-min);grid-auto-flow:row dense;align-items:stretch;gap:var(--ha-space-4, 16px);max-width:none}#app.tfWeatherOpen .tfBento.tfPegs .wbItem{width:auto;min-height:0;align-self:stretch;display:flex;flex-direction:column}#app.tfWeatherOpen .tfBento.tfPegs .wbItem>*{flex:1;min-height:0}#app.tfWeatherOpen .tfBento.tfPegs .wbItem[data-size=wide]{grid-column:span 2;grid-row:span 5}#app.tfWeatherOpen .tfBento.tfPegs .wbItem[data-size=double]{grid-column:span 2;grid-row:span 4}#app.tfWeatherOpen .tfBento.tfPegs .wbItem[data-size=tile]{grid-column:span 1;grid-row:span 4}#app.tfWeatherOpen .tfBento.tfPegs .wbCard.wbSquare{aspect-ratio:auto}#app.tfWeatherOpen .tfBento.tfPegs .wbWeather .wbNow{margin-bottom:auto}#app.tfWeatherOpen .tfBento.tfPegs :is(.wbStripScroll,.wbBars .wbDayBars,.wbBars.wbTabbed .wbDayBars){min-height:0}#app.tfBoard .tfAreas[data-rows="5"] .tfACMain{position:absolute;left:10px;right:10px;bottom:170.3px;max-width:none;text-align:center}#app.tfBoard .tfAreas[data-rows="4"] .tfACMain{position:absolute;left:10px;right:10px;bottom:164.1px;max-width:none;text-align:center}.tfACollapsed{flex-direction:column;justify-content:space-between;padding:var(--ha-space-4, 16px) 0 var(--ha-space-3, 12px);container-type:inline-size}.tfACTop{display:flex;flex-direction:column;align-items:center;gap:var(--ha-space-2, 8px);max-width:calc(100% - 20px)}.tfACMain{max-width:calc(100% - 20px);font:200 32px/1.2 var(--font-tile);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tfACName{max-width:100%;font:600 16px/17.5px var(--font);letter-spacing:-.1px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tfACTiles{display:grid;grid-template-columns:repeat(2,var(--tile-min));min-height:var(--tile-min)}.tfACTiles:has(>:nth-child(3)){margin-top:calc(var(--tile-min) * -1)}.tfACTile{display:grid;place-items:center;width:var(--tile-min);height:var(--tile-min)}.tfACTile .tfIcon{background:var(--hc-icon);color:var(--hc-icon-ink)}.tfACTile .tfIcon[data-light]{background:var(--light-soft);color:var(--light-ink)}.tfACTile .tfIcon.alert{background:#e53935;color:#fff}@container (max-width:119px){.tfACTiles{grid-template-columns:var(--tile-min)}.tfACTile:nth-child(n+3){display:none}.tfACTiles:has(>:nth-child(2)){margin-top:calc(var(--tile-min) * -1)}}.tfMore.wide{width:min(1040px,100vw - 32px);padding:40px;gap:var(--ha-space-8, 32px);background:var(--bg)}#app[data-more=sheet] .tfMore.wide{width:min(1040px,100vw)}.tfMorePair.over .tfMore.wide+.tfMoreSide .tfMoreSideInner{gap:var(--ha-space-8, 32px);padding:40px;background:var(--bg)}#app :is(.tfMore.wide>.tfMoreHead,.tfMorePair.over .tfMore.wide+.tfMoreSide .tfMoreHead){margin:-20px -20px 0 0}#app :is(.tfMore.wide>.tfMoreHead,.tfMorePair.over .tfMore.wide+.tfMoreSide .tfMoreHead) .activityTitle{font-size:24px}@media (max-width:620px){#app :is(.tfMore.wide>.tfMoreHead,.tfMorePair.over .tfMore.wide+.tfMoreSide .tfMoreHead){margin:0}}@media (min-width:621px){#app:not([data-more=sheet]) .tfMoreBackdrop.wide{place-items:start center}}.tfMoreNowRow{display:flex;align-items:center;justify-content:space-between;gap:var(--ha-space-4, 16px)}.tfMore.wide .tfMoreGroup{display:flex;flex-direction:column;gap:var(--ha-space-4, 16px)}.tfMore.wide .tfMoreGroupName{margin:0;color:var(--text);font:400 18px/1.2 var(--font);letter-spacing:-.01em}.tfMoreActions{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(260px,100%),1fr));gap:var(--ha-space-4, 16px)}.tfMoreActions .tfAction{grid-column:auto}.tfMoreBackdrop{grid-template-columns:minmax(0,1fr)}.tfMoreActions .tfAction{min-width:0}.tfMoreActions>.activityRow{align-self:start;display:grid;grid-auto-flow:column;grid-template-columns:auto minmax(0,1fr);align-items:center;align-content:start;gap:var(--ha-space-3, 12px);min-width:0;padding:var(--ha-space-4, 16px);border-radius:28px;background:var(--card);box-shadow:var(--hc-hair)}.tfMoreActions>.activityRow .tfIcon{background:var(--hc-icon);color:var(--hc-icon-ink)}.tfMoreActions>.tfPlug .tfIcon{border:0;padding:0;cursor:pointer}.tfMoreActions>.activityRow :is(.activityRowName,.activityRowMeta){display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tfMoreActions>.activityRow.alert .activityRowMeta{color:var(--danger)}@media (max-width:620px){.tfMore.wide,.tfMorePair.over .tfMore.wide+.tfMoreSide .tfMoreSideInner{width:100%;padding:var(--ha-space-5, 20px) var(--ha-space-4, 16px);gap:var(--ha-space-6, 24px)}}#app.tfDash #homeView{max-width:none;container:tfdash/inline-size}#app.tfDash #homeView .grid{display:flex;flex-wrap:wrap;align-items:flex-start;align-content:flex-start}#app.tfDash .tfDashTitle{order:1!important;flex:0 0 100%;margin:0}#app.tfDash .tfDashBarRow{order:2!important;flex:0 0 100%;display:flex;min-width:0}#app.tfDash .tfDash-wx{order:var(--o,3)!important}#app.tfDash .tfAreas{order:var(--o,4)!important}#app.tfDash .tfDash-favs{order:var(--o,5)!important}#app.tfDash .tfDash-act{order:var(--o,6)!important}#app.tfDash .tfDash-energy{order:var(--o,7)!important}#app.tfDash .tfDash-avg{order:var(--o,8)!important}#app.tfDash :is(.tfDash-aq,.tfDash-pollen,.tfDash-radar,.tfDash-hourly,.tfDash-sun,.tfDash-moon,.tfDash-uv,.tfDash-humidity,.tfDash-pressure,.tfDash-wind,.tfDash-visibility){order:var(--o,8)!important}#app.tfDash .tfDashTiles>*{order:var(--o,9)}#app.tfDash :is(.tfDash-wx,.tfDash-favs,.tfDash-act,.tfDash-energy,.tfDash-avg){flex:1 1 460px;max-width:520px;min-width:0}@container tfdash (width < 640px){#app.tfDash :is(.tfDash-wx,.tfDash-favs,.tfDash-act,.tfDash-energy,.tfDash-avg){flex-basis:100%;max-width:none}}#app .tfNotAdded{display:none!important}#app.tfDash .tfAreas{flex:none;width:min(var(--areas-w,1131px),100%)}@media (min-width:901px){#app.tfDash .tfAreaGallery{overflow-x:auto;scrollbar-width:none}#app.tfDash .tfAreaGallery::-webkit-scrollbar{display:none}#app.tfDash .tfAreaPanel.active{flex:0 0 var(--area-open,409px)}#app.tfDash .tfAreaPanel:not(.active){flex:1 0 128px}}.tfAreaPhone{display:none}@media (max-width:620px){#app .tfAreas .tfAreaGallery{display:none}#app .tfAreas .tfAreaPhone{display:flex;flex-direction:column;gap:var(--ha-space-4, 16px)}.tfAreaStage{position:relative;flex:none;aspect-ratio:1325/982;min-height:0;overflow:clip;touch-action:pan-y}.tfAreaStage>.tfRoomTile{height:100%;box-sizing:border-box;overflow:hidden}.tfAreaPicks{display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:var(--ha-space-2, 8px);padding:0 var(--ha-space-4, 16px)}#app .tfAreaPick{width:100%;height:auto;aspect-ratio:1;border:0;padding:0;border-radius:40%;background:var(--hc-icon);color:var(--hc-icon-ink);cursor:pointer}#app .tfAreaPick.on[data-light]{background:var(--light-soft);color:var(--light-ink)}.tfAreaStage>.tfAreaGoing{position:absolute;top:0;right:0;bottom:0;left:0;pointer-events:none;animation:tfAreaOut .32s cubic-bezier(.2,.7,.3,1) forwards}.tfAreaStage>.tfAreaLand{animation:tfAreaIn .32s cubic-bezier(.2,.7,.3,1) backwards}}@keyframes tfAreaOut{to{translate:calc(var(--dir,1) * (-100% - 16px)) 0}}@keyframes tfAreaIn{0%{translate:calc(var(--dir,1) * (100% + 16px)) 0}}@media (prefers-reduced-motion:reduce){.tfAreaStage>*{animation:none!important}}#app.tfDash .tfDash-bar{flex:none;max-width:100%}#app.tfDash #homeView .card.tfDash-bar{container-type:normal}#homeView .card.tfDash-bar .activityRows{display:grid;grid-template-columns:repeat(var(--bar-cols,6),240px);gap:var(--ha-space-2, 8px)}#homeView .card.tfDash-bar .activityRow{min-width:0}@container tfdash (width < 640px){#app.tfDash .tfDash-bar{width:100%}#homeView .card.tfDash-bar .activityRows{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--ha-space-2, 8px)}#homeView .card.tfDash-bar .activityRow{min-width:0}#app.tfDash .tfDash-bar :is(.activityRowName,.activityRowMeta){overflow:hidden;text-overflow:ellipsis}#app.tfDash .tfDashTitle{padding:0 var(--ha-space-4, 16px);box-sizing:border-box}}#app.tfDash .tfDashCard:not(.tfDash-bar){container-type:inline-size}#homeView .card.tfDash-act .activityRows{grid-template-columns:minmax(0,1fr)}#homeView .card.tfDash-act>.activityRows{flex:none;margin-top:auto;max-height:300px;overflow-y:auto;overscroll-behavior:contain;scroll-snap-type:y mandatory;scroll-behavior:smooth;scrollbar-width:thin;scrollbar-color:color-mix(in srgb,var(--text) 25%,transparent) transparent}#homeView .card.tfDash-act>.activityRows>.activityRow{scroll-snap-align:start}#homeView .card.tfDash-energy .activityRows{grid-template-columns:repeat(2,minmax(0,1fr))}.tfDashCard :is(.activityRowName,.activityRowMeta){white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tfDashCard .activityRow>*{min-width:0}.tfDashNone{margin:0;padding:var(--inset) var(--ha-space-4, 16px);color:var(--muted)}.tfDashBento{display:flex;flex-direction:column;min-width:0}#app:not(.tfDash) .tfDashBento{display:none}.tfDashBento:not(:has(.wbItem:not([hidden]))){display:none}.tfDashBento .wb{flex:1;display:flex;flex-direction:column;min-width:0}.tfDashBento .wbBento{flex:1;max-width:none;margin:0;padding:0;display:flex;align-items:stretch}#app .tfDashBento .wbItem{width:100%;align-self:stretch;display:flex;flex-direction:column}#app.house .tfDashBento .wbItem[data-size]{width:100%}#app .tfDashBento .wbItem>.wbCard{flex:1;min-height:0}.tfDash-wx .wbCondition{display:none}#app.tfDash .tfDashTiles{display:contents}.tfDashTiles>:is(.tfAction,.tfDac){flex:none;align-self:stretch;width:calc((100% - var(--grid-gap,8px)) / 2);min-width:0;grid-column:auto}#app.tfBoard #homeView .grid{display:block;position:relative}#app.tfBoard .tfBoardItem{position:absolute;z-index:1;margin:0;max-width:none;min-height:0;box-sizing:border-box}#app.tfEditing.tfBoardReady .tfBoardItem{transition:left .25s cubic-bezier(.2,.7,.3,1),top .25s cubic-bezier(.2,.7,.3,1),height .25s cubic-bezier(.2,.7,.3,1)}#app.tfBoard .tfBoardHidden{display:none!important}#app.tfBoard .tfDashBento .wbWeather .wbNow{margin-bottom:auto}#app.tfBoard .tfDashBento .wbCard.wbSquare{aspect-ratio:auto}#app.tfBoard .tfAreas .hcAreaGallery,#app.tfBoard .tfAreas .hcAreaPanel{height:100%;min-height:0}.tfBoardCells{position:absolute;top:0;left:0;z-index:0;pointer-events:none;color:var(--text)}.tfBoardCells svg{display:block;overflow:visible}.tfBoardCells pattern circle{fill:currentColor;fill-opacity:.16}.tfBoardCells .tfGridCross{fill:none;stroke:currentColor;stroke-opacity:.45;stroke-width:1.5;stroke-linecap:round}#app.tfEditing .tfBoardItem:not(.tfDashTitle,.tfDashBarRow,.tfDashBento){outline:1.5px solid var(--primary);outline-offset:-1.5px;border-radius:var(--r-card)}#app.tfEditing .tfBoardItem:is(.tfAction,.tfDac){border-radius:28px}#app.tfEditing .tfAreas{border-radius:24px}#app.tfEditing .tfDashBento .wbCard{outline:1.5px solid var(--primary);outline-offset:-1.5px}#app.tfEditing .tfBoardItem:not(.tfDashTitle,.tfDashBarRow){cursor:grab;overflow:visible;-webkit-user-select:none;user-select:none;touch-action:none}.tfEditChips{position:absolute;inset:-8px -8px auto -8px;z-index:5;height:40px;display:flex;justify-content:flex-end;pointer-events:none}.tfEditGrip{position:absolute;top:-10px;left:50%;display:grid;place-items:center;width:80px;height:40px;border-radius:var(--r-inner);background:var(--text);color:var(--card);transform:translate(-50%);pointer-events:auto;cursor:grab}.tfEditGrip svg{width:24px;height:24px;fill:currentColor}.tfEditChip{display:grid;place-items:center;width:28px;height:28px;min-height:0;padding:0;border:0;border-radius:50%;background:var(--text);color:var(--card);pointer-events:auto;cursor:pointer}.tfEditChip svg{width:18px;height:18px;fill:currentColor}.tfEditChip:focus-visible{outline:2px solid var(--primary);outline-offset:2px}#app.tfEditing .tfBoardItem.tfDragging{z-index:20;transition:none!important;scale:1.02;cursor:grabbing;filter:drop-shadow(0 10px 30px rgba(0,0,0,.35))}.tfBoardLand{position:absolute;z-index:1;box-sizing:border-box;border:1.5px dashed var(--primary);border-radius:28px;background:color-mix(in srgb,var(--primary) 8%,transparent);pointer-events:none;transition:left .2s,top .2s,width .2s,height .2s}.tfBoardMenu{position:absolute;z-index:30;display:grid;gap:2px;min-width:200px;padding:var(--ha-space-2, 8px);border-radius:var(--r-tile);background:var(--card);box-shadow:var(--hc-hair-all),0 10px 30px #00000059}.tfBoardMenu button{display:flex;align-items:center;min-height:40px;padding:0 var(--ha-space-3, 12px);border:0;border-radius:var(--r-inner);background:transparent;color:var(--text);font:500 14px/20px var(--font);text-align:start;cursor:pointer}.tfBoardMenu button:hover:not(:disabled),.tfBoardMenu button:focus-visible{background:var(--tile);outline:none}.tfBoardMenu button:disabled{opacity:.4;cursor:default}.tfHeight{display:grid;gap:var(--ha-space-2, 8px);padding:var(--ha-space-2, 8px) var(--ha-space-2, 8px) var(--ha-space-2, 8px)}.tfHeightLabel{padding:0 var(--ha-space-2, 8px);color:var(--muted);font:500 12px/16px var(--font)}.tfHeightTabs{display:grid;grid-template-columns:repeat(5,1fr)}.tfBoardMenu .tfHeightTabs button{justify-content:center}.tfBoardMenu .tfHeightTabs button:disabled{opacity:.35}.tfWidth{padding-top:0}.tfWidth .tfHeightTabs{grid-template-columns:repeat(3,auto)}.tfShow .tfHeightTabs{grid-template-columns:repeat(2,1fr)}.tfBoardMenu .tfCalloutPick{width:100%;max-width:240px}.tfSourceList{display:grid;gap:2px}.tfBoardMenu .tfSourceList button[aria-checked=true]{background:var(--bright);color:var(--on-bright)}.tfBoardMenu .tfSourceList button[aria-checked=true]:hover{background:var(--bright)}.tfBoardMenu .tfWidth .tfHeightTabs button{white-space:nowrap}#app.tfBoard .tfBoardItem:is(.tfDash-favs,.tfDash-act)>.activityRows{grid-auto-rows:var(--fill-row,var(--tile-min));row-gap:var(--fill-gap,0px);column-gap:var(--ha-space-2, 8px);margin-top:0}#app.tfBoard .tfBoardItem:is(.tfDash-favs,.tfDash-act)>.activityRows>.activityRow{min-height:0;height:var(--fill-row,var(--tile-min));box-sizing:border-box}#app.tfBoard .tfBoardItem.tfDashCard[data-rows="1"]{padding:0;gap:0}#app.tfBoard .tfBoardItem.tfDashCard[data-rows="1"]>.activityHeader,#app.tfBoard .tfBoardItem.tfDashCard[data-rows="1"]>.tfDashGraph{display:none}#app.tfBoard .tfBoardItem.tfDashCard[data-rows="1"]>.activityRows{margin:0;flex:1;grid-auto-rows:100%}#app.tfBoard .tfBoardItem.tfDashCard[data-rows="1"]>.activityRows>.activityRow{height:100%;min-height:0;padding-block:0}#app.tfBoard .tfBoardItem.tfAction[data-rows="1"]{padding:var(--ha-space-2, 8px);border-radius:24px}.tfRoomTile{cursor:pointer}.tfRoomTile .tfRoomIcon{border:0;padding:0;background:var(--hc-icon);color:var(--hc-icon-ink)}.tfRoomTile button.tfRoomIcon{cursor:pointer}#app .tfRoomTile .tfIcon.tfIconOpen{border:0;padding:0;background-color:transparent!important;color:var(--hc-icon-ink);cursor:pointer}.tfRoomInline,.tfRoomSub{display:none}.tfRoomReading{display:flex;flex-direction:column;align-items:flex-start;align-self:flex-start;gap:var(--ha-space-1, 4px);min-width:0;max-width:100%;padding:0;border:0;border-radius:8px;background:none;color:inherit;font:inherit;text-align:start;cursor:pointer}.tfRoomBig{overflow:hidden;color:var(--text);font:300 36.8px/36.8px var(--font-tile);letter-spacing:-.74px;white-space:nowrap;text-overflow:ellipsis}#app.tfBoard .tfRoomTile[data-rows="4"] .tfRoomBig{font-size:41.6px;line-height:41.6px;letter-spacing:-1.54px}#app.tfBoard .tfRoomTile[data-rows="5"] .tfRoomBig{font-size:51.2px;line-height:51.2px;letter-spacing:-1.54px}.tfRoomTile:not([data-rows="1"]) :is(.tfRoomDevices,.tfRoomHeads){margin-top:auto}.tfRoomTile>.tfActionHead{margin-bottom:0}.tfRoomSub{overflow:hidden;color:var(--text);font:400 16px/1.15 var(--font);letter-spacing:-.02em;white-space:nowrap;text-overflow:ellipsis}.tfRoomDevices{display:flex;gap:var(--ha-space-3, 12px)}.tfRoomDevices .tfIcon{border:0;padding:0;background:var(--hc-icon);color:var(--hc-icon-ink);cursor:pointer}.tfRoomDevices .tfIcon.on[data-light]{background:var(--light-soft);color:var(--light-ink)}#app.tfBoard .tfRoomTile[data-rows="1"] .tfRoomInline{display:inline}#app.tfBoard .tfRoomTile[data-rows="1"] :is(.tfRoomReading,.tfRoomDevices),#app.tfBoard .tfRoomTile[data-rows="2"] .tfRoomDevices{display:none}#app.tfBoard .tfRoomTile:is([data-rows="4"],[data-rows="5"]) .tfActionHead .activityRowMeta{display:none}#app.tfBoard .tfRoomTile:is([data-rows="4"],[data-rows="5"]) .tfRoomSub{display:block}#app.tfBoard .tfRoomTile[data-cols="1"]:is([data-rows="3"],[data-rows="4"],[data-rows="5"]) .tfRoomDevices{display:flex;flex-wrap:wrap}.tfRoomHeads{display:none;gap:0;margin:auto calc(var(--ha-space-3, 12px) * -1) calc(var(--ha-space-3, 12px) * -1)}.tfRoomDev{position:relative;isolation:isolate;display:flex;align-items:center;gap:var(--ha-space-3, 12px);min-width:0;height:var(--tile-min);padding:var(--ha-space-2, 8px) var(--ha-space-3, 12px);box-sizing:border-box;border-radius:var(--r-tile);cursor:pointer}.tfRoomDev:before{content:"";position:absolute;z-index:-1;top:0;right:0;bottom:0;left:0;border-radius:inherit;pointer-events:none;transition:background .15s ease,box-shadow .15s ease}#app.tfBoard .tfRoomTile:not([data-cols="1"])[data-rows="2"]{gap:var(--ha-space-3, 12px)}@media (hover:hover){.tfRoomDev:hover:before{background:var(--tile)}}.tfRoomDevName{padding:0;border:0;background:none;color:inherit;font:inherit;text-align:start;cursor:pointer}.tfRoomDev .tfIcon{border:0;padding:0;background:var(--hc-icon);color:var(--hc-icon-ink);cursor:pointer}.tfRoomDev .tfIcon.on[data-light]{background:var(--light-soft);color:var(--light-ink)}.tfRoomDevName{display:flex;flex-direction:column;min-width:0}.tfRoomDevName>span{overflow:hidden;white-space:nowrap;text-overflow:ellipsis}#app.tfBoard .tfRoomTile[data-rows="1"]:not([data-cols="1"]){flex-direction:row;align-items:center;gap:var(--ha-space-3, 12px)}#app.tfBoard .tfRoomTile[data-rows="1"]:not([data-cols="1"])>.tfActionHead{flex:1;margin-bottom:0}#app.tfBoard .tfRoomTile[data-rows="1"][data-show=devices]{flex-direction:row;align-items:center;gap:var(--ha-space-3, 12px)}#app.tfBoard .tfRoomTile[data-rows="1"][data-show=devices]>.tfActionHead{flex:1 1 0;min-width:72px;margin-bottom:0}#app.tfBoard .tfRoomTile[data-show=devices] .tfActionHead .activityRowMeta,#app.tfBoard .tfRoomTile[data-show=devices] .tfRoomReading{display:none}#app.tfBoard .tfRoomTile[data-show=devices][data-status=on] .tfActionHead .activityRowMeta{display:block}#app.tfBoard .tfRoomTile[data-show=devices][data-status=on] .tfRoomInline{display:inline}#app.tfBoard .tfRoomTile[data-rows="1"][data-show=devices] .tfRoomDevices{display:flex;flex:0 1 auto;flex-wrap:wrap;justify-content:flex-end;height:var(--chip-size);overflow:hidden;min-width:var(--chip-size)}#app.tfBoard .tfRoomTile[data-cols="1"][data-show=devices]:not([data-rows="1"]) .tfRoomDevices{display:flex;flex-wrap:wrap;justify-content:space-between;gap:var(--ha-space-1, 4px);height:var(--chip-size);overflow:hidden;margin-top:auto}#app.tfBoard .tfAreas[data-show=devices]:not([data-rows="1"]) .tfACMain{display:none}#app.tfBoard .tfAreas[data-show=devices]:not([data-rows="1"]) .tfACTiles{display:flex;flex-wrap:wrap;justify-content:center;gap:var(--ha-space-1, 4px);width:100%;height:var(--chip-size);min-height:0;margin-top:0;overflow:hidden}#app.tfBoard .tfAreas[data-show=devices]:not([data-rows="1"]) .tfACTile{display:grid;width:auto;height:auto}#app.tfBoard .tfAreas[data-show=devices]:not([data-rows="1"]) .tfACTiles{justify-content:space-evenly;gap:0}#app.tfBoard .tfRoomTile:not([data-cols="1"]):not([data-rows="1"]) .tfRoomDevices{display:none}#app.tfBoard .tfRoomTile:not([data-cols="1"]):not([data-rows="1"]) .tfRoomHeads{display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}#app.tfBoard .tfRoomTile:not([data-cols="1"]):not([data-cols="2"]):not([data-rows="1"]) .tfRoomHeads{grid-template-columns:repeat(4,minmax(0,1fr))}#app.tfBoard .tfRoomTile[data-cols="2"][data-rows="2"] .tfRoomDev:nth-child(n+3){display:none}#app.tfBoard .tfRoomTile:not([data-cols="1"]):is([data-rows="2"],[data-cols="2"][data-rows="3"]):has(.tfRoomDevices) .tfRoomInline{display:inline}#app.tfBoard .tfRoomTile:not([data-cols="1"]):is([data-rows="2"],[data-cols="2"][data-rows="3"]):has(.tfRoomDevices) .tfRoomReading{display:none}#app.tfBoard .tfDashBento[data-rows="1"] .wbCard{padding:var(--ha-space-2, 8px);border-radius:24px}#app.tfBoard .tfDashBento[data-rows="1"] .wbVisual{display:none}#app.tfBoard .tfDash-wx[data-rows="1"] .wbNow{margin:0}#app.tfBoard .tfDash-wx[data-rows="1"] .wbWx.wbS90{width:var(--chip-size);height:var(--chip-size);border-radius:var(--r-inner)}#app.tfBoard .tfDashBento[data-rows] :is(.wb,.wbBento,.wbItem){height:100%;min-height:0}#app.tfBoard .tfDashBento[data-rows] .wbCard{height:100%;min-height:0;box-sizing:border-box;aspect-ratio:auto}#app.tfBoard .tfDash-wx[data-rows="1"] .wbTempBlock{display:flex;flex-direction:column;gap:0;min-width:0}#app.tfBoard .tfDash-wx[data-rows="1"] .wbPlace{order:-1;font:600 var(--t-tile-title)/var(--lh-tile-title) var(--font-tile);letter-spacing:0;color:var(--title);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#app.tfBoard .tfDash-wx[data-rows="1"] :is(.wbDeg,.wbUnit){font:400 16px/1.15 var(--font);letter-spacing:-.02em}#app.tfBoard .tfDash-wx[data-rows="2"] .wbWx.wbS90{width:100px;height:100px;border-radius:31px}#app.tfBoard .tfDash-wx[data-rows="2"] .wbDeg{font-size:80px;line-height:80px}#app.tfBoard .tfDash-wx[data-rows="2"] .wbUnit{font-size:30px;line-height:38px}#app.tfBoard .tfDash-wx[data-rows="2"] .wbTempBlock{gap:0}#app.tfBoard .tfDash-wx[data-rows="2"]:not([data-narrow]) .wbWeather{flex-direction:row;align-items:center;gap:var(--ha-space-4, 16px)}#app.tfBoard .tfDash-wx[data-rows="2"]:not([data-narrow]) .wbNow{flex:none}#app.tfBoard .tfDash-wx[data-rows="2"]:not([data-narrow]) .wbNextHours{display:flex;flex:1 1 0}#app.tfBoard .tfDash-wx[data-rows="3"]:not([data-narrow]) .wbWeather{justify-content:center;padding-top:0;padding-bottom:0}#app.tfBoard .tfDash-wx[data-rows="3"]:not([data-narrow]) :is(.wbNow,.wbSummary){display:none}#app.tfBoard .tfDash-wx[data-rows="3"]:not([data-narrow]) .wbColumns{display:flex;flex:none;height:185px}#app.tfBoard .tfDash-wx[data-rows="3"]:not([data-narrow]) .wbAsDay{display:none}#app.tfBoard .tfDash-wx[data-rows="3"]:not([data-narrow]) .wbAsNow{display:inline}#app.tfBoard .tfDash-wx[data-narrow] .wbCard.wbWeather{gap:var(--ha-space-3, 12px);padding:var(--ha-space-4, 16px)}#app.tfBoard .tfDash-wx[data-narrow]:not([data-rows="1"]) .wbWx.wbS90{width:64px;height:64px;border-radius:20px}#app.tfBoard .tfDash-wx[data-narrow]:not([data-rows="1"]) .wbDeg{font-size:46px;line-height:46px;letter-spacing:-.92px}#app.tfBoard .tfDash-wx[data-narrow]:not([data-rows="1"]) .wbUnit{font-size:20px;line-height:26px}#app.tfBoard .tfDash-wx[data-narrow]:not([data-rows="1"]) .wbTempBlock{gap:0}#app.tfBoard .tfDash-wx[data-narrow] .wbHalves{display:none}#app.tfBoard .tfDash-wx[data-narrow][data-rows="3"] .wbNextHours{display:flex;margin-top:auto}#app.tfBoard .tfDash-wx[data-narrow] .wbHour:nth-child(n+4){display:none}#app.tfBoard .tfDash-wx[data-narrow]:is([data-rows="4"],[data-rows="5"]) .wbColumns{display:flex;flex:none;height:auto;margin-top:auto}#app.tfBoard .tfDash-wx[data-narrow]:is([data-rows="4"],[data-rows="5"]) .wbColumn:nth-child(n+4){display:none}#app.tfBoard .tfDash-wx[data-narrow][data-rows="5"] .wbSummary{display:block}#app.tfBoard .tfDash-wx:not([data-narrow]):is([data-rows="4"],[data-rows="5"]) .wbHalves{display:none}#app.tfBoard .tfDash-wx:not([data-narrow]):is([data-rows="4"],[data-rows="5"]) .wbColumns{display:flex;margin-top:auto}#app.tfBoard .tfDash-wx:not([data-narrow])[data-rows="5"] .wbSummary{display:block}#app.tfBoard .tfDash-wx:is([data-rows="1"],[data-rows="2"],[data-rows="4"]) .wbSummary{display:none}#app.tfBoard .tfDash-wx:is([data-rows="1"],[data-rows="2"],[data-rows="3"]) :is(.wbColumns,.wbHalves){display:none}#app.tfBoard .tfDash-wx[data-rows="4"] .wbColumns{flex:1 1 0;height:auto;min-height:0;margin-top:0}#app.tfBoard .tfDash-wx:is([data-rows="4"],[data-narrow][data-rows="5"]) .wbColumn{justify-content:flex-start;gap:var(--ha-space-2, 8px);padding:var(--ha-space-3, 12px) 0 var(--ha-space-4, 16px)}#app.tfBoard .tfDash-wx:is([data-rows="4"],[data-narrow][data-rows="5"]) .wbColumn .wbWx{width:40px;height:40px;border-radius:16px}#app.tfBoard .tfDash-wx:is([data-rows="4"],[data-narrow][data-rows="5"]) .wbTemps{gap:var(--ha-space-1, 4px)}#app.tfBoard .tfDash-wx[data-rows="4"] .wbHalves>:nth-child(n+5){display:none}#app.tfBoard .tfDash-energy[data-rows="2"] .tfDashGraph{display:none}#app.tfBoard .tfDash-energy:is([data-rows="1"],[data-rows="2"],[data-rows="3"]) .activityRows{grid-template-columns:none;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr)}#app.tfBoard .tfDash-energy[data-rows="3"] .tfDashGraph{min-height:0}#app.tfBoard .tfDashBento[data-rows="2"] .wbBaseRows{display:none}#app.tfBoard .tfDashBento[data-rows="2"] :is(.wbRadar,.wbCompareBars,.wbCompareWords,.wbCompareTemps){display:none}#app.tfBoard .tfDashBento[data-rows="3"] :is(.wbCompareWords,.wbCompareTemps){display:none}#app.tfBoard .tfAreas[data-rows="1"] .tfACTop{display:contents}#app.tfBoard .tfAreas[data-rows="1"] .tfACTiles{display:none}#app.tfBoard .tfAreas[data-rows="1"] .tfACollapsed{display:grid;grid-template-columns:40px minmax(0,1fr);column-gap:var(--ha-space-3, 12px);align-content:center;padding:0}#app.tfBoard .tfAreas[data-rows="1"] .tfACollapsed .tfAreaIcon{grid-row:span 2}#app.tfBoard .tfAreas[data-rows="1"] :is(.tfACName,.tfACMain){margin:0;font-size:14px;line-height:18px;text-align:start;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#app.tfBoard .tfAreas[data-rows="2"] .tfACTiles{display:none}#app.tfBoard .tfAreas:is([data-rows="3"],[data-rows="4"]) .tfACTile:nth-child(n+3){display:none}#app.tfBoard .tfAreas:is([data-rows="3"],[data-rows="4"]) .tfACollapsed{justify-content:flex-start;gap:var(--ha-space-3, 12px)}#app.tfBoard .tfAreas:is([data-rows="3"],[data-rows="4"]) .tfACTiles{margin-top:auto}.tfEditTray{position:fixed;top:calc(var(--header-height,0px) + env(safe-area-inset-top,0px));right:0;bottom:0;z-index:160;display:flex;width:576px;max-width:calc(100vw - 56px);transform:translate(100%);transition:transform .25s cubic-bezier(.2,.7,.3,1);pointer-events:none}.tfEditTray.open{transform:none}.tfEditTray.open.tucked{transform:translate(100%)}.tfEditTray.open :is(.tfTrayInner,.tfTrayTuck){pointer-events:auto}.tfTrayTuck{position:absolute;top:20px;left:-52px;display:grid;place-items:center;width:var(--chip-size);height:var(--chip-size);min-height:0;padding:0;border:0;border-radius:var(--r-inner);background:var(--card);color:var(--text);box-shadow:var(--hc-hair-all);cursor:pointer;--mdc-icon-size:22px}.tfTrayTuck svg{width:22px;height:22px}.tfEditTray:not(.open) .tfTrayTuck{visibility:hidden}.tfTrayInner{flex:1;min-width:0;display:flex;flex-direction:column;gap:var(--ha-space-4, 16px);overflow:auto;overscroll-behavior:contain;padding:var(--ha-space-4, 16px);border-radius:var(--r-card) 0 0 var(--r-card);background:var(--card);box-shadow:var(--hc-hair-all),0 0 40px #0000004d}.tfTrayHead{display:flex;align-items:center;justify-content:space-between;gap:var(--ha-space-3, 12px)}.tfTraySection{display:flex;flex-direction:column;gap:var(--ha-space-2, 8px)}.tfTraySection .sectionLabel{margin:0}.tfTrayNote{margin:0;color:var(--muted);font:400 14px/1.3 var(--font)}.tfTrayCards{display:flex;flex-direction:column;gap:var(--ha-space-2, 8px)}.tfTrayCard{display:flex;align-items:center;gap:var(--ha-space-3, 12px);min-height:var(--tile-min);padding:0 var(--ha-space-4, 16px) 0 var(--ha-space-3, 12px);border:0;border-radius:var(--r-tile);background:var(--tile);color:var(--text);font:600 14px/20px var(--font-tile);text-align:start;cursor:grab;touch-action:none}.tfTrayList{display:flex;flex-direction:column;margin:0;padding:0;list-style:none}.tfTrayFav{display:grid;grid-template-columns:22px var(--chip-size) minmax(0,1fr) 36px 36px;align-items:center;gap:var(--ha-space-2, 8px);min-height:var(--tile-min);padding:0 var(--ha-space-1, 4px) 0 var(--ha-space-2, 8px);border-radius:var(--r-tile)}.tfTrayFav.off{cursor:grab;touch-action:none}.tfTrayFav.off :is(.tfIcon,.tfTrayName){opacity:.5}.tfTrayFav.moving{background:var(--tile)}.tfTrayGrip{display:grid;place-items:center;color:var(--muted);cursor:grab;touch-action:none}.tfTrayGrip svg{width:20px;height:20px;fill:currentColor}:is(.tfTrayFav,.tfTrayPickItem) .tfIcon{background:var(--hc-icon);color:var(--hc-icon-ink)}.tfTrayName{display:flex;flex-direction:column;min-width:0}.tfTrayName>*{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tfTrayBtn{display:grid;place-items:center;width:36px;height:36px;min-height:0;padding:0;border:0;border-radius:12px;background:none;color:var(--text);cursor:pointer}.tfTrayBtn svg{width:20px;height:20px;fill:currentColor}.tfTrayBtn:hover{background:var(--tile)}.tfTrayAdd{align-self:flex-start}.tfTrayPick{display:flex;flex-direction:column;gap:var(--ha-space-2, 8px)}.tfTrayPick[hidden]{display:none}.tfTrayPickItem{display:grid;grid-template-columns:var(--chip-size) minmax(0,1fr);align-items:center;gap:var(--ha-space-3, 12px);width:100%;min-height:var(--tile-min);padding:0 var(--ha-space-3, 12px);border:0;border-radius:var(--r-tile);background:none;color:var(--text);text-align:start;cursor:pointer}.tfTrayPickItem:hover{background:var(--tile)}.tfTraySuggest{margin-top:var(--ha-space-2, 8px)}.tfMiniPhone{position:fixed;top:calc(var(--header-height,0px) + env(safe-area-inset-top,0px) + 20px);bottom:20px;left:max(16px,calc(100vw - min(608px,100vw - 56px) - 380px));z-index:160;display:flex;flex-direction:column;gap:var(--ha-space-2, 8px);width:324px;padding:var(--ha-space-3, 12px);border-radius:44px;background:var(--card);box-shadow:var(--hc-hair-all),0 0 40px #0000004d;opacity:0;transform:translate(16px);transition:opacity .2s ease,transform .25s cubic-bezier(.2,.7,.3,1);pointer-events:none}.tfMiniPhone.open{opacity:1;transform:none;pointer-events:auto}.tfPhoneHead{display:flex;align-items:center;justify-content:space-between;gap:var(--ha-space-3, 12px);padding:var(--ha-space-2, 8px) var(--ha-space-1, 4px) 0 var(--ha-space-3, 12px)}.tfMiniPhone>.tfTrayNote{padding:0 var(--ha-space-3, 12px) var(--ha-space-1, 4px)}.tfLinkBtn{min-height:0;padding:0;border:0;background:none;color:var(--primary);font:inherit;text-decoration:underline;cursor:pointer}.tfPhoneScreen{flex:1;min-height:0;overflow:auto;overscroll-behavior:contain;scrollbar-width:thin;border-radius:32px;background:var(--bg);box-shadow:var(--hc-hair-all);padding:var(--ha-space-4, 16px) 0 var(--ha-space-6, 24px)}.tfPhoneList{display:flex;flex-wrap:wrap;gap:var(--ha-space-3, 12px)}.tfPhoneTitle{width:100%;padding:0 var(--ha-space-3, 12px);color:var(--text);font:800 25.6px/1 var(--font);letter-spacing:-.055em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tfPhoneBlock{display:flex;align-items:flex-start;gap:var(--ha-space-3, 12px);width:100%;min-height:0;padding:var(--ha-space-3, 12px);border:0;border-radius:27px;background:var(--card);box-shadow:var(--hc-hair);color:var(--text);font:600 14px/20px var(--font-tile);text-align:start;cursor:grab;touch-action:none;-webkit-user-select:none;user-select:none}.tfPhoneBlock.tile{width:calc((100% - 12.8px)/2);border-radius:22.4px}.tfPhoneBlock.fixed{align-items:center;color:var(--muted);cursor:default}.tfPhoneBlock.moving{box-shadow:var(--hc-hair),0 0 0 2px var(--primary);cursor:grabbing}.tfPhoneBlock:focus-visible{outline:2px solid var(--primary);outline-offset:2px}.tfPhoneBlock .tfIcon{width:32px;height:32px;border-radius:13px;background:var(--hc-icon);color:var(--hc-icon-ink);--mdc-icon-size:22px}.tfPhoneName{min-width:0;padding-top:var(--ha-space-2, 8px);overflow:hidden;white-space:nowrap;text-overflow:ellipsis}.tfTrayGhost{position:fixed;top:0;left:0;z-index:200;margin:0;pointer-events:none;opacity:.9;background:var(--tile);border-radius:var(--r-tile);box-shadow:0 8px 24px #00000059}.tfFavDrop{position:fixed;z-index:200;width:4px;border-radius:2px;background:var(--primary);pointer-events:none}.tfFavHides{position:absolute;top:0;right:0;bottom:0;left:0;z-index:4;pointer-events:none}.tfFavHide{position:absolute;display:grid;place-items:center;width:32px;height:32px;min-height:0;padding:0;border:0;border-radius:12px;background:var(--card);color:var(--text);box-shadow:var(--hc-hair-all);cursor:pointer;pointer-events:auto}.tfFavHide svg{width:18px;height:18px;fill:currentColor}.tfDash-energy .tfDashGraph{flex:1;min-height:80px;height:auto;margin:var(--inset) 0 0}.tfDash-energy.graphAbove>.activityHeader{order:-2}.tfDash-energy.graphAbove>.tfDashGraph{order:-1;margin:0 0 var(--inset)}#homeView .card.tfDash-energy .activityRow.picked{background:var(--tile);box-shadow:inset 0 0 0 .2px var(--line),inset 0 -.4px 0 var(--line)}.toast.tfToast{top:auto;right:auto;max-width:calc(100vw - 32px);transform:translate(-50%,6px)}.toast.tfToast.show{transform:translate(-50%)}.tfDash-act .activityRow.alert .activityRowName{color:var(--danger)}.activityRow .tfIcon.alert{background:#e53935;color:#fff}.tfGraph.tfDay{flex:none;height:62px;min-height:0}.tfGraph.tfDay text{font-size:10px}#housePane .rubberIndicator{background:var(--bright)}#housePane .tab.active{color:var(--on-bright)}#app.house .settingsSelect{border:1px solid var(--muted)}#app.house .addInput{display:block;width:100%;height:44px;min-height:0;box-sizing:border-box;margin:0;padding:0 var(--ha-space-3, 12px);border:0;border-radius:var(--r-inner)!important;background:var(--tile);box-shadow:var(--hc-hair-all);color:var(--text);font:400 16px/18.4px Inter,system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,sans-serif;letter-spacing:-.32px;-webkit-appearance:none;-moz-appearance:none;appearance:none;outline:none}#app.house .addInput:hover{background:color-mix(in srgb,var(--text) 6%,var(--tile))}#app.house .addInput:focus-visible,#app.house .addInput:focus{background:var(--tile);box-shadow:inset 0 0 0 1.6px var(--primary)}#app.house .addInput::-webkit-search-decoration,#app.house .addInput::-webkit-search-cancel-button{-webkit-appearance:none;-moz-appearance:none;appearance:none}#app.house{--select-chev:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='M3.5 6l4.5 4.5L12.5 6' fill='none' stroke='%23d9d9d9' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")}#app.house.light{--select-chev:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='M3.5 6l4.5 4.5L12.5 6' fill='none' stroke='%2326221e' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")}#app.house select.settingsSelect{-webkit-appearance:none;-moz-appearance:none;appearance:none;padding:0 var(--ha-space-12, 48px) 0 var(--ha-space-4, 16px);background-image:var(--select-chev);background-repeat:no-repeat;background-position:right 16px center;background-size:16px 16px}#app.house .addInput::placeholder{color:var(--muted);opacity:1}#app .activityRows :focus-visible{outline-offset:-2.4px}#app.house :is(button,a,input,select,[tabindex]){scroll-margin-bottom:96px}@media (max-width:620px){#app.house :is(.activityRowName,.activityRowMeta){white-space:normal;text-overflow:clip;overflow:visible;overflow-wrap:break-word;-webkit-hyphens:auto;hyphens:auto}}.tfTooltip{position:fixed;z-index:500;max-width:min(320px,calc(100vw - 16px));padding:var(--ha-space-2, 8px) var(--ha-space-3, 12px);border-radius:10px;background:var(--bright);color:var(--on-bright);font:500 14px/18px var(--font);overflow-wrap:break-word;box-shadow:0 4px 16px #00000040}.tfTooltip[hidden]{display:none}.tfDashGraph rect{transform-box:fill-box;transform-origin:50% 100%}#app.house:is([data-names=cut],[data-names=scroll]) :is(.activityRowName,.activityRowMeta){white-space:nowrap;overflow:hidden;text-overflow:ellipsis;overflow-wrap:normal}#app.house[data-names=wrap] :is(.activityRowName,.activityRowMeta){display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;white-space:normal;overflow:hidden;text-overflow:ellipsis;overflow-wrap:break-word;-webkit-hyphens:auto;hyphens:auto}#app.tfBoard .tfDash-favs>.activityRows{min-height:0;overflow-y:auto;scrollbar-width:thin}#app.house :is(.tfIcon,.tfAreaIcon,.tfRoomIcon){--chip-hi:.0375;background-image:linear-gradient(180deg,#ffffff08,#fff0)!important;box-shadow:inset 0 1px rgba(255,255,255,var(--chip-hi)),inset 0 -1px color-mix(in srgb,currentColor 3%,transparent),inset 0 -3px 6px color-mix(in srgb,currentColor 3.5%,transparent)}#app.house :is(.on[data-light] .tfIcon,.tfIcon.on[data-light],.tfACTile .tfIcon[data-light],.on[data-tone=alarm] .tfIcon,.tfIcon[data-light]){--chip-hi:.1375}#app.tfWeatherOpen .tfBento.tfPegs .wbItem[data-xl]{grid-row:span 5}#app.tfBoard .tfDashBento:not([data-rows="5"]) .wbItem[data-xl] .wbCallouts{display:none}#app.tfBoard .tfDashBento:is([data-rows="2"],[data-rows="3"]) .wbZone{flex:1;height:auto;background:none;box-shadow:none;padding:0;align-items:flex-start}#app.tfBoard .tfDashBento[data-rows="3"] .wbItem[data-xl] .wbCallouts{display:flex;margin-top:0}#app.tfBoard .tfDashBento[data-rows="1"] :is(.wbZone,.wbCallouts){display:none}#app .wbZoneM{display:none}:is(#app.tfBoard .tfDashBento:is([data-rows="2"],[data-rows="3"]),#app.tfWeatherOpen .tfBento.tfPhonePegs) .wbZone:has(>.wbZoneM){display:flex;align-items:flex-start;justify-content:flex-start}:is(#app.tfBoard .tfDashBento:is([data-rows="2"],[data-rows="3"]),#app.tfWeatherOpen .tfBento.tfPhonePegs) .wbZone:has(>.wbZoneM)>:not(.wbZoneM){display:none}:is(#app.tfBoard .tfDashBento:is([data-rows="2"],[data-rows="3"]),#app.tfWeatherOpen .tfBento.tfPhonePegs) .wbZoneM{display:flex}#app.tfWeatherOpen .tfBento.tfPegs .wbBento{grid-auto-flow:row}#app.tfWeatherOpen .tfBento.tfPegs .wbItem[data-break]{grid-column-start:1}#app.house.tfWeatherOpen #homeView{max-width:none}#app.house #settingsView .toggleList{border-radius:var(--r-card);padding-block:var(--ha-space-1, 4px)}#app.house #settingsView .toggleRow{padding-left:var(--ha-space-4, 16px);padding-right:var(--ha-space-4, 16px)}#app.house #settingsView .toggleRow:not([hidden])~.toggleRow:before{left:18px}#app.house .view{margin-left:0}#app.house #settingsView .toggleList>.tfCardTitle{display:flex;align-items:center;min-height:28px;padding:var(--ha-space-4, 16px) var(--ha-space-4, 16px) 2px;font:500 18px/1.2 var(--font-tile);letter-spacing:-.01em;color:var(--text)}.tfLightView{display:flex;padding:var(--ha-space-1, 4px) 0 var(--ha-space-4, 16px)}#housePane.tfLightCardsOn .houseTab .metaTableWrap,#housePane.tfLightCardsOn .houseTab .tfTableNote{display:none}#housePane.tfLightCardsOn .tfLightCards{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:var(--ha-space-2, 8px)}#housePane:not(.tfLightCardsOn) .tfLightCards{display:none}@container housepane (width < 720px){#housePane:not(.tfLightCardsOn) .houseTab .metaTableWrap{display:none}#housePane:not(.tfLightCardsOn) .tfLightCards{display:grid}}#app.house.light .tfSum{--sum-ink:var(--sum-d,var(--hc-icon-ink))}#app.house.light .tfSum[data-summary=climate]{--g0:var(--g0-d);--g1:var(--g1-d);--g2:var(--g2-d)}#app.house .tfTrayInner{gap:var(--ha-space-8, 32px)}#app.house .tfTraySection{gap:var(--ha-space-3, 12px)}#app.house{--font:Geist,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;font-family:var(--font)}#app.house #housePane .toggleRow>:is(.themeChoice,.settingsSelect){align-self:flex-start;width:auto;max-width:100%}#app.house #housePane .themeChoice{display:inline-flex}#app.house #housePane .themeChoice>button{flex:0 1 auto;min-width:0;padding:0 var(--ha-space-4, 16px);overflow:hidden;text-overflow:ellipsis}#app.house #housePane .toggleRow{min-width:0}#app.house #housePane .toggleRow>.settingsSelect{min-width:200px}#app.house :is(.tfBoardMenu .tfHeightTabs,.wb .wbSegments){display:inline-flex;width:auto;align-self:flex-start}#app.house :is(.tfBoardMenu .tfHeightTabs,.wb .wbSegments) button{flex:0 0 auto;padding:0 var(--ha-space-4, 16px)}@media (max-width:620px){#app.house.tfDash:not(.tfEditing):not(.tfOverview) #homeView>.grid{display:flex!important;flex-wrap:wrap;align-items:flex-start;gap:var(--grid-gap);height:auto!important}#app.house.tfDash:not(.tfEditing):not(.tfOverview) #homeView>.grid .tfBoardItem{position:relative!important;left:auto!important;top:auto!important}#app.house.tfDash:not(.tfEditing):not(.tfOverview) #homeView>.grid>.tfBoardItem:not(.tfDash-favs){height:auto!important}#app.house.tfDash:not(.tfEditing) .tfDash-wx .wbSummary{flex:none;margin-top:0;container-type:normal}#app.house.tfDash:not(.tfEditing) .tfDash-wx .wbSummaryText{position:static}}#app.house :is(#housePane .themeChoice,.wb .wbSegments,.tfBoardMenu .tfHeightTabs){height:32px;padding:var(--ha-space-1, 4px);gap:var(--ha-space-1, 4px);box-sizing:border-box}#app.house :is(#housePane .themeChoice>button,.wb .wbSegments button,.tfBoardMenu .tfHeightTabs button){height:24px!important;padding:0 var(--ha-space-3, 12px);border-radius:12px!important;font:600 12px/16px var(--font-tile)!important}.tfPlantProblem{flex:1 1 0;min-height:184px;flex-direction:column}.tfGraph.tfPlantGraph{flex:1 1 0;width:calc(100% - 20px);height:auto;min-height:160px;margin:0 var(--ha-space-3, 12px)}.tfGraph .tfGuide{stroke:var(--muted);stroke-width:1;stroke-dasharray:3 4;vector-effect:non-scaling-stroke}.tfGraph .tfGuideWord{font-size:11px}#app .tfMoreBackdrop :is(.tfMore,.tfMoreSideInner){box-shadow:inset 0 0 0 1px var(--line)}.tfDashTitle .tfGreeting{display:block;margin-bottom:var(--ha-space-2, 8px);font:400 16px/18px var(--font-tile);letter-spacing:0;color:var(--muted)}#app.light{--title:#55504a}#app.light :is(.activityTitle,.hcCardTitle,.wbTitle,.activityRowName,.hcRowName,.wbName){color:var(--title)}#app.light .tfRoomTile .tfActionHead .activityRowName{color:var(--text)}#app.light .tfRoomBig{color:var(--title)}#app.tfOverview.tfDash #homeView .tfSum:not([data-summary=alerts]) .tfIcon{background:none}#app.tfOverview.tfDash #homeView .card.tfDash-bar{width:100%;max-width:none}#app.tfOverview.tfDash #homeView .card.tfDash-bar .activityRows{display:flex;justify-content:space-between;gap:var(--ha-space-2, 8px)}#app.tfOverview.tfDash #homeView .card.tfDash-bar .activityRow{flex:none}#app.tfOverview.tfDash #homeView .card.tfDash-bar .activityRows.hcBarRows{display:grid;grid-template-columns:repeat(var(--bar-cols,3),minmax(0,1fr))}#app.tfOverview.tfDash #homeView .card.tfDash-bar .activityRows.hcBarRows>.activityRow{min-width:0}@media (max-width:620px){#app.tfOverview.tfDash #homeView .card.tfDash-bar .activityRows{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--ha-space-2, 8px)}}#app.tfOverview.tfDash #homeView .tfDash-favs{padding:var(--ha-space-3, 12px);border-radius:var(--r-card)}#app.tfOverview.tfDash #homeView .tfDash-favs>.activityRows{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));grid-auto-rows:var(--tile-min);gap:var(--ha-space-2, 8px);max-height:100%;margin:0;overflow-y:auto;scrollbar-width:none}#app.tfOverview.tfDash #homeView .tfDash-favs>.activityRows::-webkit-scrollbar{display:none}.hcFadeList.hcMore{-webkit-mask-image:linear-gradient(to bottom,#000 calc(100% - 40px),transparent);mask-image:linear-gradient(to bottom,#000 calc(100% - 40px),transparent)}#app.tfOverview.tfDash #homeView .tfDash-favs>.activityRows>.activityRow{height:var(--tile-min);min-height:0;padding:var(--ha-space-2, 8px) var(--ha-space-3, 12px);box-sizing:border-box}#app.tfOverview.tfDash #homeView .tfDash-wx .wbCard.wbWeather{gap:0;padding:var(--ha-space-4, 16px)}#app.tfOverview.tfDash #homeView .tfDash-wx .wbCondition,#app.tfOverview.tfDash #homeView .tfDash-wx .wbNextHours,#app.tfOverview.tfDash #homeView .tfDash-wx .wbHalves{display:none!important}#app.tfOverview.tfDash #homeView .tfDash-wx .wbSummary{flex:none;height:auto;margin:var(--ha-space-4, 16px) 0 0;container:none}#app.tfOverview.tfDash #homeView .tfDash-wx .wbSummaryText{position:static;-webkit-line-clamp:1}#app.tfOverview.tfDash #homeView .tfDash-wx .wbColumns{display:flex!important;height:159px;margin-top:auto;border-radius:var(--r-tile)}#app.tfOverview.tfDash #homeView .tfDash-wx .wbColumn{padding:var(--ha-space-2, 8px) 0;background:none}#app.tfOverview.tfDash #homeView .tfDash-wx .wbColumn:hover{background:var(--tile)}#app.tfOverview.tfDash #homeView .tfDash-wx .wbColumn .wbWx.wbS60{width:60px;height:60px;border-radius:20px}#app.tfOverview.hcSumsFit.tfDash #homeView .card.tfDash-bar{width:max-content;max-width:100%}#app.tfOverview.hcSumsFit.tfDash #homeView .card.tfDash-bar .activityRows{justify-content:flex-start}#app.tfOverview.hcSumsFit.tfDash #homeView .card.tfDash-bar .activityRows.hcBarRows{grid-template-columns:repeat(var(--bar-cols,3),auto)}#app.tfOverview.hcFavStrip.tfDash #homeView .tfDash-favs{height:auto!important;padding:var(--ha-space-3, 12px);container-type:normal}#app.tfOverview.hcFavStrip.tfDash #homeView .tfDash-favs>.activityRows{display:flex;justify-content:space-between;grid-auto-rows:auto;gap:var(--ha-space-2, 8px);max-height:none}#app.tfOverview.hcFavStrip.tfDash #homeView .tfDash-favs>.activityRows>.activityRow{flex:none;width:240px;height:var(--tile-min)}#app.tfOverview.hcFavStrip.tfDash #homeView .tfDash-favs>.activityRows.hcBarRows{display:grid;grid-template-columns:repeat(var(--bar-cols,3),minmax(0,1fr))}#app.tfOverview.hcFavStrip.tfDash #homeView .tfDash-favs>.activityRows.hcBarRows>.activityRow{width:auto;min-width:0}#app.tfOverview.hcFavStrip.hcSumsFit.tfDash #homeView .tfDash-favs{width:max-content!important;max-width:100%}#app.tfOverview.hcFavStrip.hcSumsFit.tfDash #homeView .tfDash-favs>.activityRows{justify-content:flex-start}#app.tfOverview.hcFavStrip.hcSumsFit.tfDash #homeView .tfDash-favs>.activityRows.hcBarRows{grid-template-columns:repeat(var(--bar-cols,3),240px)}@media (max-width:620px){#app.tfOverview.hcFavStrip.tfDash #homeView .tfDash-favs>.activityRows{display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}#app.tfOverview.hcFavStrip.tfDash #homeView .tfDash-favs>.activityRows>.activityRow{width:auto;min-width:0}}#app.tfOverview.tfBoard #homeView .hcFloor{position:absolute;z-index:1;display:flex;align-items:center;height:24px;margin:0;box-sizing:border-box}#app.tfOverview.tfBoard #homeView .hcFloorBox{position:absolute;z-index:0;border-radius:40px;background:color-mix(in srgb,var(--text) 5%,transparent);box-sizing:border-box;pointer-events:none}#app.tfOverview #homeView .hcFloorName{margin:0;font:500 16px/24px var(--font);color:var(--title,var(--text));white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#app.hcHomeEditing.tfOverview #homeView .tfBoardItem.tfRoomTile{cursor:default;outline:0}#app.hcHomeEditing.tfOverview #homeView .tfBoardItem:not(.tfDashTitle,.tfDashBarRow,.tfRoomTile){cursor:grab;-webkit-user-select:none;user-select:none;touch-action:none;outline:1.5px solid var(--primary);outline-offset:-1.5px}#app.hcHomeEditing.tfBoardReady #homeView .tfBoardItem{transition:left .34s cubic-bezier(.2,1.35,.4,1),top .34s cubic-bezier(.2,1.35,.4,1)}@media (prefers-reduced-motion:reduce){#app.hcHomeEditing.tfBoardReady #homeView .tfBoardItem{transition:none}}#app.hcHomeEditing #homeView .tfBoardItem.tfDragging{z-index:20;transition:none!important;scale:1.02;cursor:grabbing;filter:drop-shadow(0 10px 30px rgba(0,0,0,.35))}.tfEditTray .tfTrayInner{scrollbar-width:none}.tfEditTray .tfTrayInner::-webkit-scrollbar{display:none}.hcHeChoiceLine{flex-wrap:wrap;gap:var(--ha-space-2, 8px) var(--ha-space-3, 12px)}.hcHeChoiceLine>.hcHeChoice{margin-left:auto}.hcHeChoice.themeChoice{display:inline-flex;flex-wrap:nowrap;height:32px;padding:var(--ha-space-1, 4px);gap:var(--ha-space-1, 4px);box-sizing:border-box;border-radius:16px;background:var(--control-2,var(--hc-icon))}#app .hcHeChoice>button{height:24px!important;min-height:0;padding:0 var(--ha-space-3, 12px);border:0;border-radius:12px!important;background:none;color:var(--text);font:600 12px/16px var(--font-tile)!important;white-space:nowrap}#app .hcHeChoice>button[aria-pressed=true]{background:var(--card);color:var(--text);box-shadow:var(--hc-hair-all)}.hcHeBody{display:flex;flex-direction:column;gap:var(--ha-space-3, 12px)}.hcHeBody>.tfTrayNote{margin:0 0 var(--ha-space-2, 8px)}.hcHeLabel{display:flex;align-items:center;gap:var(--ha-space-1, 4px)}.hcHeLine{display:flex;align-items:center;gap:var(--ha-space-1, 4px);min-height:44px}.hcHeLine>.activityRowName{min-width:0}.hcHeLine>.switch{margin-left:auto}.hcHeLink{display:inline;min-height:0;padding:0;border:0;background:none;font:inherit;color:var(--primary);text-decoration:underline;cursor:pointer}.hcHeList{display:flex;flex-direction:column;gap:2px;margin:0;padding:0;list-style:none}.hcHeRow{display:grid;grid-template-columns:36px var(--chip-size) minmax(0,1fr) auto;align-items:center;gap:var(--ha-space-3, 12px);min-height:var(--tile-min);padding:0 var(--ha-space-1, 4px);border-radius:var(--r-tile)}.hcHeRow .tfIcon{background:var(--hc-icon);color:var(--hc-icon-ink)}.hcHeRow.moving{background:var(--card);box-shadow:var(--hc-hair-all)}:is(.hcHeRow,.tfTrayFav):is(.hcListDragging,.hcListLanding){position:relative;z-index:5;background:var(--card)}:is(.hcHeRow,.tfTrayFav).hcListDragging{filter:drop-shadow(0 10px 30px rgba(0,0,0,.35));cursor:grabbing}.hcHeGrip{color:var(--muted);cursor:grab;touch-action:none}.hcHeSum .tfIcon{color:var(--sum-ink,var(--hc-icon-ink))}#app .hcHeRow.hcHeSum .tfIcon{background-color:transparent}#app.house .hcHeSum{--sum-ink:var(--sum-d,var(--hc-icon-ink))}#app.house.light .hcHeSum{--sum-ink:var(--sum-l,var(--hc-icon-ink))}.hcInfoBtn{display:grid;place-items:center;flex:none;width:28px;height:28px;min-height:0;padding:0;border:0;border-radius:var(--r-fine,12px);background:none;color:var(--muted);cursor:pointer}.hcInfoBtn svg{width:18px;height:18px;fill:currentColor}.hcInfoBtn:hover,.hcInfoBtn[aria-expanded=true]{background:var(--tile);color:var(--text)}.hcInfoPop{position:fixed;z-index:320;width:280px;max-width:calc(100vw - 16px);display:flex;flex-direction:column;gap:var(--ha-space-2, 8px);padding:var(--ha-space-4, 16px);border-radius:var(--r-inner);box-shadow:var(--hc-hair-all),0 8px 28px #0000002e}.hcInfoPop[hidden]{display:none}.hcInfoTitle{font:600 14px/20px var(--font-tile);color:var(--text)}.hcInfoText{font:400 14px/1.45 var(--font);color:var(--text)}.hcInfoText p{margin:0}.hcInfoText ul{margin:var(--ha-space-2, 8px) 0 0;padding-left:var(--ha-space-4, 16px)}.hcInfoMore{align-self:flex-start;font:600 14px/20px var(--font-tile);color:var(--primary);text-decoration:underline}#app .tfTrayAdd.hcAddBtn{display:inline-flex;align-items:center;gap:var(--ha-space-2, 8px);height:32px;min-height:0;margin:var(--ha-space-3, 12px) 0 var(--ha-space-3, 12px);padding:0 var(--ha-space-4, 16px) 0 var(--ha-space-3, 12px);border:0;border-radius:16px!important;background:#03a9f4;color:#fff;font:600 14px/20px var(--font-tile);text-decoration:none!important}#app .tfTrayAdd.hcAddBtn svg{width:18px;height:18px;flex:none;fill:currentColor}#app .tfTrayAdd.hcAddBtn:hover{background:#0398dc}#app .tfTrayAdd.hcAddBtn[aria-expanded=true]{background:#0288d1}.tfEditTray:not(.hcHomeTray) .tfTraySection:not(.hcFirst){padding-top:var(--ha-space-4, 16px);border-top:1px solid var(--line)}#app.house .tfEditTray:not(.hcHomeTray) .tfTrayInner{gap:var(--ha-space-6, 24px)}.hcHeRule{width:100%;height:0;margin:var(--ha-space-2, 8px) 0;border:0;border-top:1px solid var(--line)}.tfEditTray .hcTrayTabs{display:flex;align-self:stretch;margin:0 0 var(--ha-space-1, 4px);flex:none}.tfEditTray .hcTrayTabs .tab{flex:1 1 0;min-height:36px;padding:0 var(--ha-space-3, 12px);font:600 14px/20px var(--font-tile)}.tfEditTray .hcTrayTabs .rubberIndicator{background:var(--text)}.tfEditTray .hcTrayTabs .tab.active{color:var(--card)}.tfEditTray .tfTraySection[hidden]{display:none!important}.hcTrayList{display:grid;gap:0;padding:0}.hcTrayList .hcRow{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:var(--ha-space-3, 12px);width:100%;min-height:var(--tile-min);padding:var(--ha-space-2, 8px) var(--ha-space-4, 16px);border:0;border-radius:0;background:transparent;color:var(--text);font:600 14px/20px var(--font-tile);text-align:start;cursor:pointer;box-sizing:border-box}.hcTrayList .hcRow+.hcRow{box-shadow:inset 0 1px var(--line)}.hcTrayList .hcRowText{display:grid;min-width:0}.hcTrayList .hcRowName{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.hcTrayList .hcRowEnd{display:grid;place-items:center;width:24px;height:24px;color:var(--muted)}.hcTrayList .hcRowEnd svg{display:block;width:20px;height:20px}#app .tfEditTray :is(.hcTrayList,.hcTrayBack){display:none}@media (max-width:620px){#app .tfEditTray .hcTrayTabs{display:none}#app .tfEditTray:not(.hcTrayIn) .hcTrayList{display:grid;flex:none;padding:0}#app .tfEditTray .hcTrayList .hcConfigRow{grid-template-columns:minmax(0,1fr) auto;margin-inline:calc(var(--ha-space-3, 12px) * -1);width:calc(100% + 2 * var(--inset))}#app .tfEditTray:not(.hcTrayIn) :is(.tfTraySection,.hcHeTabBody){display:none!important}#app .tfEditTray.hcTrayIn .hcHeAreasNote{display:none}#app .tfEditTray.hcTrayIn .hcTrayBack{display:inline-flex;flex:none;width:40px;height:40px;margin-block:calc(var(--ha-space-1, 4px) * -1)}#app .tfEditTray.hcTrayIn .tfTrayHead{justify-content:flex-start;gap:var(--ha-space-3, 12px)}#app .tfEditTray.hcTrayIn .tfTrayHead>:last-child:not(.activityTitle){margin-left:auto}}.hcHeTabBody{display:flex;flex-direction:column;gap:var(--ha-space-2, 8px)}.hcHomeTray .hcTrayTabs{margin:0 0 var(--ha-space-2, 8px)}#homeView .grid.tfStack{grid-auto-rows:1px;row-gap:0}#homeView .grid.tfStack>*{align-self:start}.tfTrayPop{position:fixed;z-index:260;right:calc(min(608px,100vw - 56px) + 12px);width:300px;max-width:calc(100vw - 80px);display:grid;gap:2px;padding:var(--ha-space-3, 12px)!important;background:var(--card);box-shadow:var(--hc-hair-all),0 10px 30px #00000059}.tfTrayPop[hidden]{display:none}.tfTrayPopTitle{padding:var(--ha-space-1, 4px) var(--ha-space-2, 8px) var(--ha-space-2, 8px);font:500 18px/1.2 var(--font-tile);letter-spacing:-.01em;color:var(--text)}.tfTrayPopRow{display:flex;align-items:center;gap:var(--ha-space-3, 12px);min-height:var(--tile-min);padding:0 var(--ha-space-2, 8px)}.tfTrayPopRow .tfIcon{background-color:var(--hc-icon)}.tfTrayPopName{flex:1;min-width:0;font:600 14px/20px var(--font-tile);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#app .tfMoreBackdrop:not(.wide) .tfMore{height:min(600px,85dvh)}#app .tfMoreBackdrop:not(.wide) .tfMorePages{flex:1 1 auto;min-height:0;height:auto!important;align-items:stretch}#app .tfMoreBackdrop:not(.wide) .tfMorePage{overflow-y:auto;overscroll-behavior:contain;scrollbar-width:none}#app .tfMoreBackdrop:not(.wide) .tfMorePage[aria-label=Control]>:first-child{margin-top:auto}#app .tfMoreBackdrop:not(.wide) .tfMoreSpace{flex:1 1 auto;height:auto;min-height:224px}#app .tfMoreBackdrop:not(.wide) .tfMoreSpace.tfMoreFill{min-height:0;container-type:size}#app .tfMoreBackdrop:not(.wide) .tfMoreSpace.tfMoreFill>.tfCoverArt{width:min(100%,100cqh);height:auto}.tfMorePage[aria-label=Control]>:not(.tfMoreSpace,.tfPlantProblem,.tfMoreLink)+:not(.tfMoreSpace,.tfPlantProblem,.tfMoreLink){margin-top:var(--ha-space-4, 16px)}.tfMoreSwitch{display:flex;align-items:center;justify-content:center;min-height:0;padding:0;border-radius:0;background:none}.tfMoreSwitch .tfIcon{width:min(240px,100%);height:min(240px,100%);aspect-ratio:1;min-height:0;border:0;padding:0;border-radius:40%;background:var(--hc-icon);color:var(--hc-icon-ink);cursor:pointer;--mdc-icon-size:204px}.tfMoreSwitch.on[data-light] .tfIcon{background:var(--light-soft);color:var(--light-ink)}.tfMoreSwitch.on[data-tone=alarm] .tfIcon{background:#e53935;color:#fff}@media (max-width:620px){#app .tfMoreBackdrop{place-items:end center;padding:0 var(--ha-space-4, 16px) max(var(--ha-space-4, 16px),env(safe-area-inset-bottom,0px))}#app .tfMoreBackdrop .tfMorePair{width:100%;max-height:85dvh}#app .tfMoreBackdrop :is(.tfMore,.tfMoreSideInner){width:100%;border-radius:var(--r-card);box-shadow:inset 0 0 0 1px var(--line),0 10px 30px #00000047}#app .tfMoreBackdrop .tfMore{padding-top:var(--ha-space-3, 12px);outline:none}#app .tfMoreBackdrop .tfMore:before{content:"";display:block;position:sticky;top:10px;z-index:2;flex:none;width:36px;height:5px;margin:0 auto;border-radius:3px;background:var(--line)}#app .tfMoreBackdrop .tfMore [data-more-close]{display:none}}#app .tfMoreBackdrop:not(.wide) .tfMore{height:min(604.4px,calc(100dvh - 32px))}#app .tfMoreBackdrop:not(.wide) .tfMorePages{transition:none}#app .tfMoreBackdrop:not(.wide) .tfMorePop>.tfMorePage:not([aria-label=Info]){display:flex;flex-direction:column;gap:var(--ha-space-4, 16px);overflow:hidden}#app .tfMoreBackdrop:not(.wide) .tfMorePop>.tfMorePage>.tfMoreSpace{flex:1 0 224px;min-height:224px;margin-top:0}.tfMoreCtl{display:flex;flex-direction:column;gap:var(--ha-space-4, 16px);flex:0 1 auto;min-height:0;overflow-y:auto;overscroll-behavior:contain;scrollbar-width:none}.tfMoreCtl::-webkit-scrollbar{display:none}.tfMoreCtl:empty{display:none}#app .tfMoreBackdrop:not(.wide) .tfMorePages{margin:calc(var(--ha-space-4, 16px) * -1);padding:var(--ha-space-4, 16px);gap:var(--ha-space-8, 32px);scroll-padding-inline:var(--ha-space-4, 16px)}#app .tfMoreBackdrop:not(.wide) .tfMorePop>.tfMorePage:not([aria-label=Info]){overflow:visible;min-height:0}#app .tfMoreBackdrop:not(.wide) :is(.tfMorePages:not(.tfMorePop)>.tfMorePage,.tfMorePop>.tfMorePage[aria-label=Info]){margin:calc(var(--ha-space-4, 16px) * -1);padding:var(--ha-space-4, 16px)}.tfMoreCtl{margin:calc(var(--ha-space-4, 16px) * -1);padding:var(--ha-space-4, 16px)}.tfMoreSwap{display:grid}.tfMoreSwap>*{grid-area:1/1}#app .tfMoreSwap>.tfBar{transition:opacity .26s cubic-bezier(.2,0,0,1),translate .32s cubic-bezier(.34,1.2,.64,1),visibility .32s,box-shadow var(--ab-out) var(--ab-ease),transform var(--ab-out) var(--ab-ease)}.tfMorePage[data-mode=colour] .tfMoreSwap>:not(.hue){opacity:0;translate:28px 0;visibility:hidden;pointer-events:none}.tfMorePage:not([data-mode=colour]) .tfMoreSwap>.hue{opacity:0;translate:-28px 0;visibility:hidden;pointer-events:none}@media (prefers-reduced-motion:reduce){#app .tfMoreSwap>.tfBar{transition:none}}#app .tfMorePages.tfMoreHold{overflow-x:hidden}#app .tfMoreBackdrop:not(.wide) .tfMorePop>.tfMorePage>.tfMoreSpace.tfLightSpace{position:relative;flex:1 0 224px;display:flex;align-items:center;justify-content:center;padding:0;border-radius:0;background:none;overflow:visible}.tfVCols{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--ha-space-4, 16px);width:calc((100% - 16px)*.7 + 16px);height:70%;transition:opacity .22s ease,visibility .22s}.tfVCols:has(>:only-child){width:calc((100% - 16px)*.35)}.tfVCols:has(>:only-child){grid-template-columns:minmax(0,1fr)}.tfVCol,.tfVSwap>*{display:flex;flex-direction:column;gap:var(--ha-space-2, 8px);min-height:0}.tfVSwap{display:grid;min-height:0}.tfVSwap>*{grid-area:1/1}#app .tfVBar{flex:1;height:auto;min-height:0;border-radius:24px;touch-action:none;box-shadow:var(--hc-hair-all)}#app .tfVBar.bright{background:var(--tile)}#app .tfVBar.bright i{inset:auto 0 0 0;width:auto;background:linear-gradient(180deg,#ffc247,#fa0)}.tfVBar .tfBarIcon{position:absolute;left:14px;top:14px;width:22px;height:22px;color:var(--text);pointer-events:none;--mdc-icon-size:22px}.tfVBar .tfBarIcon>*{width:22px;height:22px}#app .tfVBar.ctf{background:linear-gradient(180deg,#fa0,#ffc247 25%,#fff7ee 55%,#d7e7ff)}#app .tfVBar.huev{background:linear-gradient(180deg,red,#ff0 17%,#0f0 33%,#0ff,#00f 67%,#f0f 83%,red)}#app .tfVBar b{left:50%;right:auto;bottom:auto;width:32px;height:4px;margin:-2px 0 0 -16px;border-radius:2px}#app .tfVSwap>*{transition:opacity .18s ease,visibility .18s}.tfMorePage[data-mode=colour] .tfVSwap>.tfVWarm{opacity:0;visibility:hidden;pointer-events:none}.tfMorePage:not([data-mode=colour]) .tfVSwap>.tfVColour{opacity:0;visibility:hidden;pointer-events:none}@keyframes tfVLand{0%{opacity:0;scale:.94}55%{opacity:1;scale:1.035}to{opacity:1;scale:1}}.tfMorePage[data-mode=colour] .tfVSwap>.tfVColour,.tfMorePage:not([data-mode=colour]):not([data-mode=dac]) .tfVSwap>.tfVWarm,.tfMorePage[data-mode=dac] .tfLightPad,.tfMorePage:not([data-mode=dac]) .tfVCols{animation:tfVLand .42s cubic-bezier(.34,1.46,.64,1) backwards}.tfVSwap>.tfVColour:only-child{opacity:1!important;translate:0 0!important;visibility:visible!important;pointer-events:auto!important}.tfLightPad{position:absolute;top:0;right:0;bottom:0;left:0;border-radius:24px;overflow:hidden;--tf-dac-pad:100cqh;--tf-dac-max:none;container-type:size;transition:opacity .22s ease,visibility .22s}.tfLightPad>.tfDacPad{width:100%;height:100%}.tfMorePage:not([data-mode=dac]) .tfLightPad,.tfMorePage[data-mode=dac] .tfVCols{opacity:0;visibility:hidden;pointer-events:none}@media (prefers-reduced-motion:reduce){#app .tfVSwap>*,.tfVCols,.tfLightPad{transition:none;animation:none!important}}.tfMoreFoot{display:flex;flex:none;align-items:center;justify-content:space-between;height:40px;container-type:inline-size}.tfMoreFootGap{flex:none;width:40px}.tfMoreFoot .tfMoreDots{margin:0}.tfMoreDrop{display:none;position:relative;flex:none}@container (max-width:263.98px){.tfMoreFoot .tfMorePageIcons[data-n="3"]{display:none}.tfMoreFoot .tfMoreDrop[data-n="3"]{display:block}}@container (max-width:315.98px){.tfMoreFoot .tfMorePageIcons[data-n="4"]{display:none}.tfMoreFoot .tfMoreDrop[data-n="4"]{display:block}}@container (max-width:367.98px){.tfMoreFoot .tfMorePageIcons[data-n="5"]{display:none}.tfMoreFoot .tfMoreDrop[data-n="5"]{display:block}}@container (max-width:419.98px){.tfMoreFoot .tfMorePageIcons[data-n="6"]{display:none}.tfMoreFoot .tfMoreDrop[data-n="6"]{display:block}}#app .tfMoreDropBtn{display:flex;align-items:center;gap:var(--ha-space-1, 4px);height:40px;min-height:0;padding:var(--ha-space-1, 4px);border:0;border-radius:20px;background:var(--tile);color:var(--text);cursor:pointer}.tfMoreDropNow{display:grid;place-items:center;width:48px;height:32px;border-radius:16px;background:var(--text);color:var(--card)}.tfMoreDropBtn svg{width:20px;height:20px;fill:currentColor}.tfMoreDropBtn .tfMoreDropArrow{width:24px;height:24px;margin-right:var(--ha-space-1, 4px);fill:none;color:var(--muted);transition:rotate .2s ease}.tfMoreDrop.open .tfMoreDropArrow{rotate:180deg}.tfMoreDropMenu{position:absolute;z-index:5;bottom:calc(100% + var(--ha-space-2, 8px));left:50%;display:flex;flex-direction:column;gap:var(--ha-space-1, 4px);min-width:200px;padding:var(--ha-space-1, 4px);border-radius:24px;background:var(--card);box-shadow:0 0 0 1px var(--line),0 8px 24px var(--lift);translate:-50% 8px;opacity:0;visibility:hidden;transition:opacity .15s ease,translate .2s ease,visibility 0s .2s}.tfMoreDrop.open .tfMoreDropMenu{translate:-50% 0;opacity:1;visibility:visible;transition:opacity .15s ease,translate .2s ease}#app .tfMoreDropMenu button{display:flex;align-items:center;gap:var(--ha-space-3, 12px);height:44px;min-height:0;padding:0 var(--ha-space-4, 16px) 0 var(--ha-space-3, 12px);border:0;border-radius:20px;background:none;color:var(--text);font:500 14px/1.2 var(--font);text-align:left;white-space:nowrap;cursor:pointer}.tfMoreDropMenu button svg{flex:none;width:20px;height:20px;fill:currentColor;color:var(--muted)}#app .tfMoreDropMenu button:hover{background:var(--tile)}#app .tfMoreDropMenu button[aria-selected=true]{background:var(--text);color:var(--card)}.tfMoreDropMenu button[aria-selected=true] svg{color:var(--card)}@media (prefers-reduced-motion:reduce){.tfMoreDropMenu,.tfMoreDropArrow{transition:none}}#app .tfMoreInfoBtn{display:grid;place-items:center;flex:none;width:40px;height:40px;min-height:0;padding:0;border:0;border-radius:20px;background:none;color:var(--muted);cursor:pointer}.tfMoreInfoBtn svg{width:20px;height:20px;fill:currentColor}#app .tfMoreInfoBtn[aria-pressed=true]{background:var(--tile);color:var(--text)}.tfMoreCtl>*{flex:none}.tfMoreField{display:flex;flex-direction:column;gap:var(--ha-space-2, 8px)}.tfMoreLabel{color:var(--muted);font:400 14px/20px var(--font)}.tfMoreRange{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--ha-space-2, 8px)}@media (max-width:620px){.tfMoreRange{grid-template-columns:1fr;gap:var(--ha-space-4, 16px)}}.tfPopBar{box-shadow:var(--hc-hair-all)}.tfPopBar i{overflow:visible}.tfPopBar .tfBarVal{position:absolute;right:14px;top:50%;translate:0 -50%;color:#26221e;font:600 15px/20px var(--font-tile);font-variant-numeric:tabular-nums;white-space:nowrap;pointer-events:none}.tfPopBar .tfBarVal.mid{left:50%;right:auto;translate:-50% -50%;z-index:1}.tfPopBar .tfBarIcon{position:absolute;left:13px;top:12px;width:22px;height:22px;color:#26221e;pointer-events:none;--mdc-icon-size:22px}.tfPopBar .tfBarIcon>*{width:22px;height:22px}.tfPopBar.fan i{background:linear-gradient(90deg,#4dd4ec,#00b2d6)}.tfPopBar.valve i{background:linear-gradient(90deg,#4aa8ff,#1a7fe6)}.tfPopBar.tiltp i{background:linear-gradient(90deg,#c9a7ef,#8e5cd9)}.tfPopBar.ctf{background:linear-gradient(90deg,#d7e7ff,#fff7ee 45%,#ffc247 75%,#fa0)}.tfPopBar.hue{background:linear-gradient(90deg,red,#ff0 17%,#0f0 33%,#0ff,#00f 67%,#f0f 83%,red)}.tfMoreSwitch .tfIcon{width:min(224px,100%);height:min(224px,100%);border-radius:88px;--mdc-icon-size:192px}.tfMoreSwitch:not(.on) .tfIcon{box-shadow:var(--hc-hair-all);color:var(--text)}.tfMorePad{--tf-dac-pad:337px;--tf-dac-max:none}.tfAction.tfDac{--tf-dac-max:none}.tfMoreSpace.tfMoreArt{justify-content:center;align-items:center;padding:var(--ha-space-2, 8px);container-type:size}.tfMoreArt>.tfCoverArt{width:min(100%,100cqh);height:auto;max-width:none}#app .tfMoreCode{width:100%;height:44px;padding:0 var(--ha-space-4, 16px);border:0;border-radius:16px!important;background:var(--tile);color:var(--text);box-shadow:var(--hc-hair-all);font:400 16px/20px var(--font);box-sizing:border-box}#app .tfMoreCode::placeholder{color:var(--muted);opacity:1}#app .tfMoreCode:focus{outline:2px solid var(--primary);outline-offset:-1px}.tfMoreSpace.tfMoreKeypad{justify-content:flex-start;gap:var(--ha-space-2, 8px);padding:var(--ha-space-3, 12px)}.tfMoreKeypad .tfMoreCode{flex:none;background:var(--card)}.tfKeypad{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:var(--ha-space-2, 8px)}.tfKeypad button{height:44px;min-height:0;padding:0;border:0;border-radius:12px;background:var(--card);color:var(--text);box-shadow:var(--hc-hair-all);font:500 18px/1 var(--font-tile);cursor:pointer}.tfKeypad button[data-key=clear]{color:var(--muted);font:400 14px/1 var(--font)}.tfKeypad svg{display:block;width:22px;height:22px;margin:auto;fill:currentColor}.tfKeypad button:active{scale:.96}@media (max-width:620px){.tfMorePop .tfSeg:has(>:nth-child(5)){flex-wrap:wrap;height:auto}.tfMorePop .tfSeg:has(>:nth-child(5)) button{flex:0 0 auto;height:36px;padding:0 var(--ha-space-4, 16px)}}[data-icon-for]>svg.hcGlyph{display:block;flex:none;width:var(--mdc-icon-size,24px);height:var(--mdc-icon-size,24px);overflow:visible}.tfMore,.tfMoreSideInner{--hc-pop-bg:var(--card);--hc-head-top:0px}.tfMore.wide,.tfMorePair.over .tfMore.wide+.tfMoreSide .tfMoreSideInner{--hc-pop-bg:var(--bg);--hc-head-top:-20px}@media (max-width:620px){#app .tfMoreBackdrop .tfMore{--hc-head-top:19px}#app .tfMoreBackdrop .tfMore.wide{--hc-head-top:25px}#app .tfMorePair.over .tfMore.wide+.tfMoreSide .tfMoreSideInner{--hc-head-top:0px}}:is(.tfMore,.tfMoreSideInner)>.tfMoreHead{position:sticky;top:var(--hc-head-top);z-index:1;flex:none;background:var(--hc-pop-bg)}:is(.tfMore,.tfMoreSideInner)>.tfMoreHead:before,:is(.tfMore,.tfMoreSideInner)>.tfMoreHead:after{content:"";position:absolute;left:0;right:0;pointer-events:none}:is(.tfMore,.tfMoreSideInner)>.tfMoreHead:before{bottom:100%;height:80px;background:var(--hc-pop-bg);box-shadow:-40px 0 0 var(--hc-pop-bg),40px 0 0 var(--hc-pop-bg)}:is(.tfMore,.tfMoreSideInner)>.tfMoreHead:after{top:100%;height:24px;background:linear-gradient(var(--hc-pop-bg),color-mix(in srgb,var(--hc-pop-bg) 0%,transparent));opacity:0}@keyframes hcHeadFade{to{opacity:1}}@supports (animation-timeline:scroll()){:is(.tfMore,.tfMoreSideInner)>.tfMoreHead:after{animation:hcHeadFade linear both;animation-timeline:scroll(nearest block);animation-range:0 24px}}@media (min-width:621px){#app .tfMoreBackdrop:not(.wide,.hcOops,.hcSearchPop) .tfMore{width:480px;height:min(660px,calc(100dvh - 32px))}}@media (max-width:620px){#app .tfMoreBackdrop:not(.wide,.hcOops,.hcSearchPop) .tfMore{height:85dvh}}#app .tfMoreBackdrop :is(.tfMore,.tfMoreSideInner){box-shadow:none;border:1px solid var(--line)}@media (max-width:620px){#app .tfMoreBackdrop :is(.tfMore,.tfMoreSideInner){box-shadow:0 10px 30px #00000047}}#app .tfMoreSpace.tfPhys{position:relative;padding:0;display:block;background:none;border-radius:0;--face:var(--card);--shade:var(--muted);--phys-accent:#d0ff00}#app.light .tfMoreSpace.tfPhys{--phys-accent:var(--text)}.tfPhys .iso{position:absolute;top:0;right:0;bottom:0;left:0;width:100%;height:100%;display:block;color:var(--text);touch-action:none;outline:none;-webkit-user-select:none;user-select:none}.tfPhys .iso:focus-visible{box-shadow:inset 0 0 0 2px var(--text);border-radius:16px}.tfPhys .iso .face{fill:var(--face);stroke:var(--face);stroke-width:.9;stroke-linejoin:round}.tfPhys .iso .edge,.tfPhys .iso .accent{fill:none;stroke:currentColor;stroke-width:1;stroke-linecap:round;stroke-linejoin:round}.tfPhys .iso .accent{stroke:var(--phys-accent);stroke-width:1.6}.tfPhys .iso .mark{stroke-width:1.6}.tfPhys .iso .pointer{stroke-width:2}.tfPhys .iso .hatch{stroke:var(--shade);stroke-width:.8}.tfPhys .iso .level,.tfPhys .iso .dotfill{fill:currentColor;stroke:currentColor;stroke-width:1}.tfPhys .iso .st{fill:currentColor;font-family:inherit;font-weight:500}.tfPhys .iso .st.sel{font-weight:600;fill:var(--phys-accent)}.tfPhys .iso [data-part]{cursor:pointer}.tfPhys .iso .deco{pointer-events:none}#app .tfMorePage[data-mode^=phys]>.tfMoreSpace:not(.tfPhys),#app .tfMorePage>.tfMoreSpace.tfPhys{display:none!important}#app .tfMorePage[data-mode=phys]>.tfMoreSpace.tfPhys[data-pv=phys],#app .tfMorePage[data-mode=physon]>.tfMoreSpace.tfPhys[data-pv=physon]{display:block!important}#app .tfPhysPreview{position:fixed;left:50%;bottom:96px;z-index:30;width:min(520px,calc(100vw - 32px));box-sizing:border-box;padding:var(--ha-space-3, 12px);border-radius:var(--r-card);background:var(--card);border:.4px solid var(--line);box-shadow:0 18px 48px #00000059;transform:translate(-50%,16px);opacity:0;transition:opacity .2s ease,transform .26s cubic-bezier(.34,1.3,.64,1)}#app .tfPhysPreview.in{opacity:1;transform:translate(-50%)}#app .tfPhysPreview[hidden]{display:none}.tfPhysPreviewHead{display:flex;align-items:center;justify-content:space-between;gap:var(--ha-space-3, 12px);padding:var(--ha-space-1, 4px) var(--ha-space-1, 4px) var(--ha-space-3, 12px) var(--ha-space-4, 16px)}.tfPhysPreviewRow{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:var(--ha-space-3, 12px);transition:opacity .2s ease,filter .2s ease}.tfPhysPreviewCell{display:flex;flex-direction:column;gap:var(--ha-space-2, 8px);min-width:0}.tfPhysPreviewCell>span{font-size:12px;line-height:16px;color:var(--muted);text-align:center}#app .tfPhysPreview .tfMoreSpace.tfPhys{flex:none;height:auto;min-height:0;aspect-ratio:1/1;width:100%;border-radius:16px}.tfPhysPreviewNote{display:none;padding:var(--ha-space-3, 12px) var(--ha-space-4, 16px) var(--ha-space-1, 4px);font-size:13px;line-height:18px;color:var(--muted)}#app .tfPhysPreview.off .tfPhysPreviewRow{opacity:.3;filter:grayscale(1);pointer-events:none}#app .tfPhysPreview.off .tfPhysPreviewNote{display:block}@media (prefers-reduced-motion:reduce){#app .tfPhysPreview{transition:none}}#app .tfPhysPreview.placed{bottom:auto;transform:translateY(16px)}#app .tfPhysPreview.placed.in{transform:none}#app .tfPhysPreview.dragging{transition:none;box-shadow:0 24px 60px #00000073}.tfPhysPreviewHead{cursor:grab;touch-action:none;-webkit-user-select:none;user-select:none}.tfPhysPreview.dragging .tfPhysPreviewHead{cursor:grabbing}.tfPhysPreviewHead .activityTitle{flex:1}.tfPhysGrip{width:10px;height:16px;flex:none;margin-left:calc(var(--ha-space-1, 4px) * -1);background:radial-gradient(circle,var(--muted) 1.3px,transparent 1.6px) 0 0/5px 5.33px}.tfPhysGrid{position:absolute;top:0;right:0;bottom:0;left:0;display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr;gap:var(--ha-space-1, 4px)}.tfPhysGrid.two{grid-template-rows:1fr}.tfPhysCell{position:relative;min-width:0;min-height:0}.tfPhysCell.bright{grid-row:1/-1}.tfPhys .iso .tint{stroke-width:2.4}.tfPhys .iso .swatch{stroke:currentColor;stroke-width:1}.tfPhysLightDial{position:absolute;top:0;right:0;bottom:0;left:0}.tfPhysLightDial>.tfPhysCell.dial{position:absolute;top:0;right:0;bottom:0;left:0}.tfPhysLightDial>.tfPhysCell.mini{position:absolute;right:0;bottom:0;width:27%;aspect-ratio:1/1;min-width:84px}.tfPhys .iso .dim{opacity:.38}#app.tfOverview .tfDashTitle .hcTitleLine{display:flex;align-items:baseline;justify-content:space-between;gap:var(--ha-space-4, 16px)}#app.tfOverview .tfDashTitle .hcHomeClock{margin-inline-end:var(--sums-end,0px);font:300 20px/1.2 var(--font-tile);letter-spacing:0;white-space:pre;font-variant-numeric:tabular-nums;color:var(--text)}#app.tfOverview .tfDashTitle .hcHomeWx{position:absolute;right:var(--sums-end,0px);bottom:var(--wx-above,40px);display:flex;align-items:center;gap:var(--ha-space-3, 12px);font:300 20px/24px var(--font-tile);letter-spacing:0;color:var(--text);white-space:nowrap}#app.tfOverview .tfDashTitle .hcHomeWxIcon{flex:none;display:block;width:40px;height:40px;border:0;padding:0;border-radius:12px;background:none;cursor:pointer}#app.tfOverview .tfDashTitle .hcHomeWxIcon .wbWx{width:40px;height:40px;border-radius:12px}#app.tfOverview .tfDashTitle .hcHomeWxIcon:focus-visible{outline:2px solid var(--primary);outline-offset:2px}#app.tfOverview .tfDashTitle .hcHomeWxTemp{font-variant-numeric:tabular-nums}@media (max-width:620px){#app .tfDashTitle :is(.hcHomeWx,.hcHomeClock){display:none!important}}.hcBang{display:inline-block;width:auto;height:.8em;fill:currentColor;vertical-align:baseline}.hcSecBack{position:fixed;top:0;right:0;bottom:0;left:0;z-index:300;display:grid;place-items:center;padding:var(--ha-space-4, 16px);background:#00000073}.hcSecDialog{display:flex;flex-direction:column;max-height:calc(100dvh - 32px);background:var(--card);color:var(--text);box-shadow:0 20px 60px #0000004d;overflow:hidden}.hcLeCancel{min-height:44px;padding:0 var(--ha-space-4, 16px);border:0;border-radius:999px;background:var(--tile);color:var(--text);font:600 14px/20px var(--font-tile);cursor:pointer}#app .hcSecDialog.hcSecConfirm{width:min(360px,100%);height:auto;gap:var(--ha-space-4, 16px);padding:var(--ha-space-4, 16px);border-radius:28px}#app .hcSecConfirm .hcSecConfirmBody{display:grid;gap:var(--ha-space-2, 8px);padding:0}#app .hcSecConfirm .hcSecConfirmBody .activityTitle{font:500 18px/1.2 var(--font-tile);font-style:normal;letter-spacing:-.01em;text-box:none}#app .hcSecConfirm .hcSecConfirmBody p{margin:0;color:var(--muted);font:400 14px/20px var(--font)}#app .hcSecConfirm .hcLeFoot{display:grid;grid-template-columns:1fr 1fr;gap:var(--ha-space-3, 12px);padding:0}#app .hcSecConfirm .hcLeFoot>button{width:100%;min-width:0;min-height:44px;border-radius:16px!important}#app .hcSecHold{position:relative;overflow:hidden;min-width:150px;min-height:44px;padding:0 var(--ha-space-4, 16px);border:0;background:color-mix(in srgb,#d32f2f 16%,var(--card));color:#b71c1c;font:600 14px/20px var(--font-tile);cursor:pointer;user-select:none;-webkit-user-select:none;touch-action:none}.hcSecHoldFill{position:absolute;inset:0 auto 0 0;width:0;background:#d32f2f;pointer-events:none}.hcSecHoldLabel{position:relative;z-index:1}.hcSecHold.holding .hcSecHoldLabel{color:#fff}.tfFxSpace{display:grid;gap:var(--ha-space-4, 16px);padding:2px 0 var(--ha-space-2, 8px)}.tfFxGroup .tfMoreGroupName{margin:0 0 var(--ha-space-2, 8px) 2px}.tfFxGrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(96px,1fr));gap:var(--ha-space-3, 12px)}.tfFx{display:flex;flex-direction:column;justify-content:space-between;align-items:flex-start;gap:var(--ha-space-2, 8px);aspect-ratio:1;min-width:0;min-height:0;padding:var(--ha-space-3, 12px);border:0;border-radius:var(--r-inner);background:var(--tile);color:var(--text);text-align:left;cursor:pointer;transition:background .15s ease,color .15s ease,transform .18s cubic-bezier(.34,1.46,.64,1)}.tfFx:active{transform:scale(.96)}.tfFx:focus-visible{outline:none;box-shadow:inset 0 0 0 2px var(--color-border-focus,var(--primary))}.tfFx .tfIcon{background:var(--hc-icon);color:var(--hc-icon-ink)}.tfFxName{display:-webkit-box;width:100%;overflow:hidden;font:600 13px/17px var(--font-tile);-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow-wrap:anywhere}.tfFx[aria-pressed=true]{background:var(--text);color:var(--card)}@media (prefers-reduced-motion:reduce){.tfFx{transition:none}.tfFx:active{transform:none}}.tfMoreDots.tfMorePageIcons{position:relative}.tfMorePageIcons>.rubberIndicator{top:4px;left:4px;height:calc(100% - 8px);border-radius:16px;background:var(--text);box-shadow:none}.tfMoreDots.tfMorePageIcons button{position:relative;z-index:1}.tfMoreDots.tfMorePageIcons button[aria-selected=true]{background:transparent}#app .tfVBar.tfWheel{background-repeat:repeat-y;background-size:100% 400%;background-position:0 calc((var(--f,0) * 2 - .5) / 3 * 100%)}#app .tfVBar.tfWheel.huev{background-repeat:repeat-y;background-size:100% 200%;background-position:0 calc((var(--f,0) * 2 - .5) * 100%)}#app .tfVBar.tfWheel:after{content:"";position:absolute;top:0;right:0;bottom:0;left:0;border-radius:inherit;pointer-events:none;background:linear-gradient(180deg,rgba(0,0,0,.34),rgba(0,0,0,.16) 14%,rgba(0,0,0,.05) 30%,transparent 40% 60%,rgba(0,0,0,.05) 70%,rgba(0,0,0,.16) 86%,rgba(0,0,0,.34)),linear-gradient(90deg,rgba(0,0,0,.06),transparent 18% 82%,rgba(0,0,0,.06))}#app .tfVBar.tfWheel b{z-index:1;top:50%;bottom:auto;left:6px;right:6px;width:auto;height:52px;margin:-26px 0 0;border-radius:18px;background:var(--pick,#fff);border:3px solid #fff;box-shadow:0 0 0 .5px #0000002e,0 4px 14px #00000038;transition:background .08s linear}#app .tfVBar.tfWheel:before{content:"";position:absolute;top:0;right:0;bottom:0;left:0;z-index:0;border-radius:inherit;pointer-events:none;--groove:repeating-linear-gradient(180deg,transparent 0 38%,rgba(0,0,0,.2) 38% 54%,rgba(255,255,255,.45) 54% 68%,transparent 68% 100%);background:var(--groove),var(--groove);background-repeat:repeat-y;background-size:8px calc(100% / 24);background-position:left 4px top calc(var(--f,0) * -4800% / 23),right 4px top calc(var(--f,0) * -4800% / 23)}#app .tfVBar.tfWheel.held{cursor:grabbing}#app .tfVBar.tfWheelOff{filter:saturate(.25);opacity:.55}#app .tfVBar.tfWheelOff b{opacity:.6}.tfVBar .tfVWas{position:absolute;left:12px;right:12px;height:3px;margin-bottom:-1.5px;border-radius:2px;background:var(--text);opacity:.28;pointer-events:none}#app .tfVBar.tfWheel .tfVWasWheel{z-index:2;bottom:50%}#app .tfVBar.tfWheel:not(.tfWheelOff) .tfVWasWheel{display:none}.tfMoreFoot>.tfMoreFootSwitch{flex:none}`, y0 = `.wb{container:wb-bento/inline-size;display:block;color:var(--text);font-family:var(--font);-webkit-font-smoothing:antialiased}.wbBento{box-sizing:content-box;display:flex;flex-wrap:wrap;align-items:flex-start;justify-content:center;gap:var(--ha-space-4, 16px);max-width:1056px;margin:0 auto;padding:var(--ha-space-3, 12px)}.wbItem{container:wb-card/inline-size;min-width:0}.wbItem[hidden]{display:none!important}.wbItem[data-size=wide]{width:520px;align-self:stretch;display:flex;flex-direction:column}.wbItem[data-size=wide]>*{flex:1}.wbItem[data-size=wide]>.wbWeather{flex:none}.wbItem[data-size=tile]{width:252px}.wbItem[data-size=double]{width:520px}@container wb-bento (width < 652px){.wbBento{gap:var(--ha-space-3, 12px);padding:var(--ha-space-3, 12px)}.wbItem:is([data-size=wide],[data-size=double]){width:100%}.wbItem[data-size=tile]{width:calc(50% - 5px)}}.wbCard{position:relative;display:block;box-sizing:border-box;border:0;border-radius:var(--r-card);background:var(--card);color:var(--text);font-family:var(--font);box-shadow:inset 0 0 0 .2px var(--line),inset 0 -.4px 0 var(--line);transition:all .3s ease-out}.wbCard.wbHc{display:flex;flex-direction:column;gap:var(--ha-space-3, 12px);padding:var(--ha-space-4, 16px) var(--inset) var(--inset);box-shadow:var(--hc-hair-all)}.wbHeader{display:flex;align-items:center;justify-content:space-between;gap:var(--ha-space-3, 12px);min-height:28px;padding:0 var(--ha-space-4, 16px)}.wbTitle{margin:0;font:500 18px/1.2 var(--font-tile);letter-spacing:-.18px;color:var(--text);white-space:nowrap}.wbIcon{display:block;flex:none;width:var(--wb-icon,24px);height:var(--wb-icon,24px);fill:currentColor;pointer-events:none}.wbTile{display:flex;align-items:center;gap:var(--ha-space-3, 12px);min-width:0;min-height:var(--tile-min);box-sizing:border-box;padding:var(--inset);border:0;border-radius:var(--r-tile);background:transparent;color:inherit;font:inherit;text-align:start}.wb button.wbTile{border-radius:var(--r-tile)!important;cursor:pointer;transition:background-color .15s ease,box-shadow .15s ease}.wb button.wbTile:hover{background:var(--tile);box-shadow:inset 0 0 0 .2px var(--line),inset 0 -.4px 0 var(--line)}.wb button.wbTile:focus-visible{outline:2px solid var(--primary)!important;outline-offset:2px!important}.wbChip{flex:none;display:grid;place-items:center;width:var(--chip-size);height:var(--chip-size);border-radius:var(--r-inner);background:var(--primary);color:var(--hc-on-accent);--wb-icon:24px}.wbChip.wbPlain{background:var(--icon-bg);color:var(--text)}.wbText{display:flex;flex-direction:column;justify-content:center;flex:1;min-width:0;align-self:stretch;overflow:hidden;white-space:nowrap}.wbName{font:600 14px/20px var(--font-tile);overflow:hidden;text-overflow:ellipsis}.wbSub{font:400 16px/1.15 var(--font);letter-spacing:-.32px;overflow:hidden;text-overflow:ellipsis}.wbCard.wbSquare{display:flex;flex-direction:column;gap:var(--ha-space-4, 16px);aspect-ratio:1;--wb-k:1;box-sizing:border-box;padding:var(--ha-space-4, 16px);border-radius:28px;overflow:hidden}.wbHead{display:flex;align-items:flex-start;gap:var(--ha-space-3, 12px);min-width:0}.wbSquare .wbChip{width:40px;height:40px;border-radius:16px}.wbSquare .wbName{font-size:14px;line-height:1.4}.wbSquare .wbSub{font-size:16px}.wbVisual{position:relative;flex:1;min-height:0;display:flex;flex-direction:column;justify-content:center;gap:var(--ha-space-3, 12px)}.wbCard.wbSquare.wbDouble{aspect-ratio:520/252;--wb-k:.4846;border-radius:var(--r-card)}.wbVisual>svg{display:block;width:100%;height:100%;min-height:0}.wbVisual svg text{font-family:var(--font-tile)}.wbValue{display:flex;align-items:flex-start;gap:2px;white-space:nowrap}.wbValue .wbNum{font:500 clamp(30px,calc(17.5cqw * var(--wb-k,1)),44px)/1 var(--font-tile);letter-spacing:-.02em;font-variant-numeric:tabular-nums}.wbValue .wbUnitV{font:300 clamp(13px,calc(7.1cqw * var(--wb-k,1)),18px)/1.25 var(--font-tile);color:var(--muted)}.wbScaleNote{display:flex;justify-content:space-between;color:var(--muted);font:400 clamp(10px,calc(4.4cqw * var(--wb-k,1)),12px)/1.3 var(--font)}.wbCard.wbSquare.wbHasBackdrop{position:relative;isolation:isolate}.wbBackdrop{position:absolute;top:0;right:0;bottom:0;left:0;z-index:0;overflow:hidden;border-radius:inherit;pointer-events:none}.wbBackdrop~*{position:relative;z-index:1}.wbGraph{position:relative;display:flex;flex-direction:column;justify-content:center;height:120px;box-sizing:border-box;padding:var(--ha-space-3, 12px) var(--ha-space-4, 16px);border-radius:10px 10px 18px 18px;background:var(--tile);overflow:hidden;--wb-scale-edge:var(--tile)}.wbChart{display:block;width:100%;height:100%;overflow:visible}.wbChart .wbLine{fill:none;stroke:var(--primary);stroke-width:1;stroke-linecap:round;stroke-linejoin:round}.wbChart .wbArea{fill:var(--primary);fill-opacity:.14}.wbChart .mvGrid{stroke:var(--divider,rgba(127,127,127,.25));stroke-width:1;vector-effect:non-scaling-stroke}.wbChart .wbBar{fill:var(--muted);opacity:.45}.wbChart .wbBar.wbNowBar{fill:var(--primary);opacity:1}.wbChart .wbGuide{stroke:var(--muted);stroke-width:1;stroke-dasharray:2 4}.wbChart text{fill:var(--muted);font:400 11px var(--font)}.wbGraphNote{display:flex;justify-content:space-between;gap:var(--ha-space-2, 8px);color:var(--muted);font:400 12px/1.4 var(--font)}.wbDayChart{flex:1;min-height:0;display:grid;grid-template-columns:38px minmax(0,1fr);grid-template-rows:24px minmax(0,1fr) 22px;grid-template-areas:". sun" "y plot" ". x";column-gap:var(--ha-space-2, 8px);color:var(--muted);font:400 11px/14px var(--font);font-variant-numeric:tabular-nums}.wbDcSun,.wbDcX,.wbDcY,.wbDcPlot{position:relative;min-width:0}.wbDcSun{grid-area:sun}.wbDcY{grid-area:y}.wbDcPlot{grid-area:plot}.wbDcX{grid-area:x}.wbDcSunMark,.wbDcX span{position:absolute;bottom:0;transform:translate(-50%);white-space:nowrap}.wbDcSunMark{display:flex;align-items:center;gap:2px;bottom:4px;--wb-icon:14px}.wbDcSunMark .wbIcon{fill:#fea916}.wbDcX span{top:4px;bottom:auto}.wbDcY span{position:absolute;right:0;transform:translateY(-50%);white-space:nowrap}.wbDcPlot svg{position:absolute;top:0;right:0;bottom:0;left:0;width:100%;height:100%;overflow:visible}.wbDcNight{fill:var(--page);opacity:.6}.wbDcGrid{stroke:var(--line);stroke-width:1}.wbDcSunLine{stroke:#fea916;stroke-width:1;stroke-dasharray:2 4;opacity:.7}.wbDcNow{stroke:var(--text);stroke-width:1;opacity:.4}.wbDcLine,.wbDcPast{fill:none;stroke:var(--primary);stroke-width:2.5;stroke-linecap:round;stroke-linejoin:round}.wbDcPast{stroke:var(--muted);stroke-width:2}.wbDcArea{fill:var(--primary);opacity:.14}.wbDcBar{position:absolute;bottom:0;min-height:3px;border-radius:4px 4px 1px 1px;background:var(--primary)}.wbDcDot{position:absolute;width:10px;height:10px;margin:-5px 0 0 -5px;border-radius:50%;background:var(--primary);box-shadow:0 0 0 2px var(--card)}.wbDcPeak{position:absolute;transform:translate(-50%,calc(-100% - 6px));color:var(--text);font-weight:500;white-space:nowrap}.wbDcNote{position:absolute;top:0;right:0;bottom:0;left:0;display:grid;place-items:center;padding:0 var(--ha-space-2, 8px);text-align:center;color:var(--muted);font:400 13px/1.4 var(--font)}.wbOpen{flex:1;display:flex;flex-direction:column;gap:var(--ha-space-3, 12px);padding:var(--inset);border-radius:28px;background:var(--tile);box-shadow:inset 0 0 0 .4px var(--hc-open-edge)}.wbOpenHead{display:flex;align-items:center;gap:var(--ha-space-3, 12px)}.wbBack{flex:none;display:grid;place-items:center;width:36px;height:36px;padding:0;border:0;border-radius:var(--r-fine);background:transparent;color:var(--text);cursor:pointer;--wb-icon:24px}.wb button.wbBack{border-radius:var(--r-fine)!important}.wbBack:hover{background:var(--hover)}.wbOpen .wbGraph{flex:1;height:auto;min-height:152.2px;background:var(--card);--wb-scale-edge:var(--tile)}.wbSegments{display:inline-flex;gap:0;padding:var(--ha-space-1, 4px);border-radius:var(--r-inner);background:var(--page)}.wbSegments button{padding:var(--ha-space-1, 4px) var(--ha-space-3, 12px);border:0;border-radius:var(--r-fine);background:transparent;color:var(--muted);font:600 14px/20px var(--font-tile);cursor:pointer}.wb .wbSegments button{border-radius:var(--r-fine)!important;font-family:var(--font-tile)!important}.wbSegments button[aria-pressed=true]{background:var(--tile);color:var(--text)}.wbWx{position:relative;display:block;flex:none;width:40px;height:40px;border-radius:var(--r-inner);background:var(--icon-bg);overflow:hidden}.wbWx>svg,.wbWx>canvas{display:block;width:100%;height:100%}.wbWx>canvas{image-rendering:pixelated}.wbWx.wbS60{width:60px;height:60px;border-radius:20px}.wbWx.wbS90{width:88px;height:88px;border-radius:28px}.wb[data-style=smooth] :is(.wbWx,.wbSky):after{content:"";position:absolute;top:0;right:0;bottom:0;left:0;z-index:1;border-radius:inherit;pointer-events:none;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n' color-interpolation-filters='sRGB'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='1.3 0 0 0 -.15 1.3 0 0 0 -.15 1.3 0 0 0 -.15 0 0 0 0 1'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");background-size:140px 140px;mix-blend-mode:overlay;opacity:.3}.wbBaseRows{display:flex;flex-direction:column;gap:var(--ha-space-1, 4px);width:100%}.wbBaseRow{display:flex;justify-content:space-between;gap:var(--ha-space-3, 12px);color:var(--muted);font:400 14px/20px var(--font)}.wbBaseRow>span:last-child{color:var(--text);white-space:nowrap}.wbBaseRow>span:first-child{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.wbRadar{position:relative;flex:1;align-self:stretch;min-height:80px;border-radius:var(--r-inner);overflow:hidden;background-color:var(--tile);background-image:linear-gradient(color-mix(in srgb,var(--text) 7%,transparent) 1px,transparent 1px),linear-gradient(90deg,color-mix(in srgb,var(--text) 7%,transparent) 1px,transparent 1px);background-size:24px 24px;background-position:center}.wbRadarRing{position:absolute;left:50%;top:50%;width:64%;aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;box-shadow:0 0 0 1px color-mix(in srgb,var(--text) 20%,transparent)}.wbRadarRing:after{content:"";position:absolute;top:25%;right:25%;bottom:25%;left:25%;border-radius:50%;box-shadow:0 0 0 1px color-mix(in srgb,var(--text) 14%,transparent)}.wbRadarHome{position:absolute;left:50%;top:50%;width:10px;height:10px;margin:-5px 0 0 -5px;border-radius:50%;background:var(--primary);box-shadow:0 0 0 3px var(--tile)}.wbRadarMap,.wbRadarCam{background-image:none}.wbRadarLayer{position:absolute;top:0;right:0;bottom:0;left:0;overflow:hidden}.wbRadarLayer img{position:absolute;width:256px;height:256px;max-width:none;pointer-events:none}.wbRadarLayer[hidden]{display:none}.wbRadarRain{opacity:.85}.wbRadarMap .wbRadarHome{z-index:2}.wbRadarTime,.wbRadarCredit{position:absolute;z-index:2;white-space:nowrap}.wbRadarTime{left:8px;bottom:6px;padding:1px var(--ha-space-2, 8px);border-radius:8px;background:color-mix(in srgb,var(--tile) 78%,transparent);color:var(--text);font:600 11px/16px var(--font-tile)}.wbRadarTime:empty{display:none}.wbRadarCredit{right:6px;top:4px;max-width:calc(100% - 12px);overflow:hidden;text-overflow:ellipsis;color:var(--muted);font:400 9px/12px var(--font)}.wbRadarNote{position:absolute;top:0;right:0;bottom:0;left:0;z-index:2;display:grid;place-items:center;padding:0 var(--ha-space-3, 12px);text-align:center;color:var(--muted);font:400 13px/1.4 var(--font)}.wbRadarCam img{position:absolute;top:0;right:0;bottom:0;left:0;width:100%;height:100%;object-fit:cover}.wbWx.wbLineIcon{display:grid;place-items:center;background:var(--tile);color:var(--text)}.wbWx.wbLineIcon>svg{width:64%;height:64%}.wbWx.wbClear,.wbWx.wbPartly{background:var(--wx-clear)}.wbWx.wbCloudy{background:var(--wx-cloudy)}.wbWx.wbRain,.wbWx.wbSnow{background:#969696}.wbWx.wbNight{background:var(--wx-night)}.wbWx .wbBright{fill:var(--wx-cloud-bright)}.wbWx .wbCloudLight{fill:var(--wx-cloudy)}.wbWx .wbAccent{fill:var(--primary)}.wbWx :is(.wbSunDisc,.wbMoonPath,.wbBright,.wbCloudLight,.wbDrop,.wbFlake,.wbTwinkle){transform-box:fill-box;transform-origin:center}.wbMotion .wbWx .wbSunDisc{animation:wxBreathe 3.6s ease-in-out infinite}.wbMotion .wbWx .wbMoonPath{animation:wxBob 5.2s ease-in-out infinite}.wbMotion .wbWx :is(.wbBright,.wbCloudLight){animation:wxDrift 6.4s ease-in-out infinite}.wbMotion .wbWx .wbDrop{animation:wxFall .95s linear infinite}.wbMotion .wbWx .wbFlake{animation:wxSnow 3.2s linear infinite}.wbMotion .wbWx .wbTwinkle{animation:wxTwinkle 2.4s ease-in-out infinite}.wbCard.wbWeather{position:relative;display:flex;flex-direction:column;gap:var(--ha-space-3, 12px);padding:var(--ha-space-4, 16px)}.wbClosed{display:contents}.wbWeather.wbIsOpen .wbClosed{visibility:hidden}.wbWeather .wbOpen{position:absolute;top:10px;right:10px;bottom:10px;left:10px;min-height:0}.wbWeather .wbOpen .wbGraph{min-height:0;padding:var(--ha-space-4, 16px) var(--ha-space-4, 16px) var(--ha-space-3, 12px) var(--ha-space-3, 12px)}.wbDayTabs{display:flex}.wbNow{display:flex;align-items:flex-start;justify-content:space-between;gap:var(--ha-space-4, 16px)}.wbCurrent{display:flex;align-items:flex-start;gap:var(--ha-space-4, 16px);min-width:0}.wb button.wbOpenPage{padding:0;border:0;border-radius:var(--r-tile)!important;background:none;color:inherit;font:inherit;text-align:start;cursor:pointer}.wb button.wbOpenPage:focus-visible{outline:2px solid var(--primary)!important;outline-offset:4px!important}.wbTempBlock{display:flex;flex-direction:column;gap:var(--ha-space-1, 4px);min-width:0}.wbTemp{display:flex;align-items:flex-start;gap:2px;white-space:nowrap}.wbDeg{font:500 64px/1 var(--font-tile);letter-spacing:-1.28px}.wbUnit,.wbRange{font:300 24px/1.25 var(--font-tile);white-space:nowrap}.wbPlace{color:var(--muted);font:600 14px/20px var(--font-tile);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.wbCondition{flex:none;align-self:stretch;display:flex;flex-direction:column;justify-content:space-between;padding:var(--ha-space-3, 12px) var(--ha-space-4, 16px);border-radius:var(--r-tile);background:var(--tile)}.wbCondName{font:400 18px/1.2 var(--font);letter-spacing:-.18px;white-space:nowrap}.wbColumns{display:flex;height:185px;border-radius:28px;overflow:hidden}.wbColumn{flex:1 0 0;min-width:0;display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:var(--ha-space-4, 16px) 0;border:0;border-radius:var(--r-tile);background:var(--tile);color:var(--text);font:inherit;cursor:pointer}.wb button.wbColumn{border-radius:var(--r-tile)!important}.wbColumn:hover{background:var(--hover);box-shadow:inset 0 0 0 .4px var(--line)}.wb button.wbColumn:focus-visible{outline:2px solid var(--primary)!important;outline-offset:-2px!important}.wbDay{font:400 14px/1.4 var(--font);white-space:nowrap}.wbTemps{display:flex;flex-direction:column;align-items:center;gap:var(--ha-space-2, 8px)}.wbHi{font:400 18px/20px var(--font-tile)}.wbLo{color:var(--muted);font:400 18px/1.2 var(--font);letter-spacing:-.18px}.wbAsNow{display:none}.wbHalves{display:none;grid-template-columns:repeat(2,minmax(0,1fr))}.wbNextHours{display:none;justify-content:space-between;align-items:center;gap:var(--ha-space-2, 8px);min-width:0}.wbHour{display:flex;flex-direction:column;align-items:center;gap:var(--ha-space-2, 8px);min-width:0}.wbHourTime{color:var(--muted);font:400 14px/20px var(--font);white-space:nowrap}.wbHourTemp{font:400 18px/20px var(--font-tile);white-space:nowrap}.wbHour .wbWx.wbS40{width:40px;height:40px;border-radius:16px}.wbSummary{position:relative;flex:1 1 0;min-height:0;margin-top:calc(var(--ha-space-3, 12px) * -1);container:wbsum/size}.wbSummaryText{position:absolute;top:12px;left:0;right:0;margin:0;color:var(--text);font:400 16px/22px var(--font);display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden}@container wbsum (height < 56px){.wbSummaryText{-webkit-line-clamp:1}}@container wbsum (height < 34px){.wbSummaryText{display:none}}@container wb-card (width < 480px){.wbColumn .wbWx.wbS60{width:48px;height:48px;border-radius:16px}}@container wb-card (width < 400px){.wbCard.wbWeather{gap:var(--ha-space-4, 16px);padding:var(--ha-space-4, 16px) var(--ha-space-4, 16px) var(--ha-space-3, 12px)}.wbWeather .wbWx.wbS90{width:60px;height:60px;border-radius:20px}.wbDeg{font-size:46px;letter-spacing:-.92px}.wbRange{font-size:20px}.wbCondition{align-self:flex-start;gap:0;border-radius:28px}.wbColumn .wbWx.wbS60{width:40px;height:40px;border-radius:14px}.wbWeather .wbDcX .wbMinor{display:none}}@container wb-card (width < 280px){.wbHalves{grid-template-columns:1fr}}.wbCard.wbHourly{flex:1}.wbTabs{padding:0 var(--ha-space-4, 16px)}.wbStripScroll{flex:1;min-height:160px;display:flex;overflow-x:auto;overflow-y:hidden;scrollbar-width:none;border-radius:var(--r-tile);-webkit-user-select:none;user-select:none}.wbStripScroll::-webkit-scrollbar{display:none}.wbStripScroll.wbDragging{cursor:grabbing}.wbStrip{flex:none;display:flex;flex-direction:column;gap:var(--ha-space-2, 8px);min-width:100%;box-sizing:border-box;padding:0 var(--ha-space-3, 12px)}.wbRow{position:relative;flex:none}.wbTimes{height:20px}.wbValues{height:44px}.wbMark{position:absolute;top:0;display:flex;flex-direction:column;align-items:center;transform:translate(-50%);white-space:nowrap}.wbMark.wbFirst{align-items:flex-start;transform:none}.wbTimes .wbMark{font:400 14px/20px var(--font);font-variant-numeric:tabular-nums}.wbTimes .wbMark.wbFirst{font:600 14px/20px var(--font-tile)}.wbSky{position:relative;flex:1;min-height:72px;border-radius:var(--r-inner);overflow:hidden}.wbStripScroll.wbPaged{container-type:inline-size;scroll-snap-type:x mandatory;overscroll-behavior-x:contain}.wbStripScroll.wbPaged.wbHeld{scroll-snap-type:none}.wbPaged .wbStrip{position:relative;min-width:0;padding:0}.wbSnap{position:absolute;top:0;width:1px;height:1px;scroll-snap-align:start;pointer-events:none}.wbMark.wbLast{align-items:flex-end;transform:translate(-100%)}.wbPaged .wbTimes .wbMark.wbFirst{font:400 14px/20px var(--font)}.wbPaged .wbTimes .wbMark.wbNowMark{font:600 14px/20px var(--font-tile)}.wbSky .wbPast{position:absolute;top:0;bottom:0;left:0;background:var(--card);opacity:.45;pointer-events:none}.wbSky .wbNowLine{position:absolute;top:0;bottom:0;width:2px;margin-left:-1px;background:var(--text);opacity:.55;pointer-events:none}.wbSky.wbLineSky{background:var(--tile);color:var(--text)}.wbLineArt{position:absolute;top:0;right:0;bottom:0;left:0;width:100%;height:100%;overflow:visible}.wbLineArt .wbLineArc{fill:none;stroke:var(--text);stroke-width:1.5;stroke-linejoin:round;vector-effect:non-scaling-stroke;opacity:.7}.wbLineArt .wbLineHorizon{stroke:var(--text);stroke-width:1;vector-effect:non-scaling-stroke;opacity:.35}.wbLineArt .wbLineNight{fill:var(--text);opacity:.07}.wbLineArt .wbLineEdge{stroke:var(--text);stroke-width:1;vector-effect:non-scaling-stroke;opacity:.3}.wbLineTime{position:absolute;top:calc(80% + 4px);transform:translate(-50%);color:var(--muted);font:400 11px/14px var(--font);font-variant-numeric:tabular-nums;white-space:nowrap;pointer-events:none}.wbLineNow{position:absolute;width:26px;height:26px;transform:translate(-50%,-50%);border-radius:50%;background:var(--tile);pointer-events:none}.wbLineNow>svg,.wbLineGlyph>svg{display:block;width:100%;height:100%}.wbLineGlyph{position:absolute;top:calc(50% - 14px);width:28px;height:28px;transform:translate(-50%);pointer-events:none}.wbLineGlyph.wbFirst{transform:none}.wbLineGlyph.wbLast{transform:translate(-100%)}.wbSky .wbMidnight{position:absolute;top:0;bottom:0;width:0;border-left:1.5px dashed var(--text);opacity:.5;pointer-events:none}.wbDays{position:absolute;top:36px;left:0;z-index:1;display:flex;pointer-events:none}.wbDaySpan{flex:none;min-width:0}.wbDayName{position:sticky;left:8px;margin-left:var(--ha-space-2, 8px);height:26px;min-height:0;padding:0 var(--ha-space-3, 12px);border:0;background:color-mix(in srgb,var(--card) 82%,transparent);color:var(--text);font:600 13px/26px var(--font-tile);white-space:nowrap;cursor:pointer;pointer-events:auto}.wb .wbDayName{border-radius:13px!important;font-family:var(--font-tile)!important}.wbViews button{padding:2px var(--ha-space-3, 12px);font-size:13px}.wbBars .wbDayBars{flex:1 1 0;min-height:160px;display:flex;flex-direction:column;padding:0 var(--ha-space-4, 16px);overflow-y:auto;overscroll-behavior:contain;scrollbar-width:thin}.wbBars.wbTabbed .wbDayBars{min-height:206px}.wbDayBar{flex:1 0 auto;display:grid;grid-template-columns:minmax(56px,auto) 40px 36px minmax(0,1fr) 36px;align-items:center;column-gap:var(--ha-space-3, 12px);min-height:48px;box-shadow:inset 0 -.4px 0 var(--line)}.wbDayBar:last-child{box-shadow:none}.wbRangeDay{color:var(--text);font:600 14px/20px var(--font-tile);white-space:nowrap}.wbRangeLo{color:var(--muted);text-align:right;font:400 16px/20px var(--font);font-variant-numeric:tabular-nums}.wbRangeHi{color:var(--text);text-align:right;font:400 16px/20px var(--font-tile);font-variant-numeric:tabular-nums}.wbRangeTrack{position:relative;height:6px;border-radius:3px;background:var(--tile)}.wbRangeFill{position:absolute;top:0;right:0;bottom:0;left:0;border-radius:3px}.wbRangeNow{position:absolute;top:50%;width:10px;height:10px;margin:-5px 0 0 -5px;border-radius:50%;background:#fff;box-shadow:0 0 0 2px var(--card)}.wbSkyArt{position:absolute;top:0;height:100%}.wbSkyArt>canvas{display:block;width:100%;height:100%}.wbSkyArt>canvas.wbPixels{image-rendering:pixelated}.wbPrimaryV{font:400 18px/20px var(--font-tile);font-variant-numeric:tabular-nums}.wbSecondary{min-height:20px;color:var(--muted);font:400 15px/20px var(--font)}@container wb-card (width < 480px){.wbHourly :is(.wbHeader,.wbTabs){padding:0 var(--ha-space-2, 8px)}.wbBars .wbDayBars{padding:0 var(--ha-space-2, 8px);min-height:380px}.wbBars.wbTabbed .wbDayBars{min-height:426px}.wbDayBar{column-gap:var(--ha-space-2, 8px)}.wbStripScroll{min-height:380px}}.wbSunSky{flex:1;min-height:0;display:flex;border-radius:16px;overflow:hidden;transition:background 1s ease}.wbSunSky svg{display:block;width:100%;height:100%;overflow:visible}.wbSunPath{fill:none;stroke:var(--wb-sun-line);stroke-opacity:.4;stroke-width:28.3}.wbHorizon{stroke:var(--wb-sun-line);stroke-opacity:.3;stroke-width:1}.wbSunTime{fill:var(--wb-sun-line);font-size:13px;font-weight:600;text-anchor:middle}.wbSunTime.wbNoon{dominant-baseline:central}.wbSunTile .wbZone{display:block}.wbSunZone{position:absolute;top:0;right:0;bottom:0;left:0;color:#fff;transition:background 1s ease}.wbSunTrack{position:absolute;top:0;right:0;bottom:0;left:0;width:100%;height:100%;display:block}.wbSunBand{fill:#fff;fill-opacity:.1}.wbSunBand.wbSunDay{fill-opacity:.14}.wbSunBand.wbSunDone{fill-opacity:.85}.wbSunDot{fill:#ffd84a}.wbSunDot.wbSunNight{fill:#9aa3c7}.wbSunCount{position:absolute;top:22px;right:22px;bottom:22px;left:22px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;padding-bottom:var(--ha-space-4, 16px)}.wbSunLeft{font:500 clamp(28px,calc(16cqw * var(--wb-k,1)),36px)/1.1 var(--font-tile);letter-spacing:-.02em;font-variant-numeric:tabular-nums;white-space:nowrap}.wbSunWord{font:400 13px/18px var(--font);opacity:.85}.wbSunAt{position:absolute;bottom:32px;font:500 12px/16px var(--font);opacity:.85;font-variant-numeric:tabular-nums}.wbSunRise{left:32px}.wbSunSet{right:32px}.wbMoonBox{flex:1;min-height:0;display:flex;justify-content:center}.wbMoonArt{display:block;flex:none;width:auto;height:100%;max-width:100%}.wbMoonCaption{gap:var(--ha-space-2, 8px)}.wbMoonCaption span:first-child{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.wbMoonCaption span:last-child{flex:none}.wbMaria{fill:#7d7d78}.wbCrater{fill:#00000017}.wbRays{stroke:#fff;stroke-width:1.2;stroke-linecap:round;opacity:.16}.wbBrightSpots{fill:#fff;opacity:.25}.wbBrightCenter{fill:#f6f6f2;opacity:.75}.wbMottle{opacity:.3;mix-blend-mode:multiply}.wbGrain{opacity:.12;mix-blend-mode:multiply}.wbMoonNight{fill:#0a0a0ebf}.wbWind .wbVisual>svg{overflow:visible}.wbTick{stroke:var(--muted);stroke-width:2.5;stroke-linecap:round}.wbTick.wbMajor{stroke:var(--text);stroke-width:3}.wbLetter{fill:var(--muted);font-size:15px;font-weight:600;text-anchor:middle;dominant-baseline:central}.wbLetter.wbNorth{fill:var(--text)}.wbMarker{fill:var(--primary)}.wbDisc{fill:var(--text)}.wbSpeed{fill:var(--card);font-size:34px;font-weight:500;letter-spacing:-.5px;text-anchor:middle;dominant-baseline:central}.wbSpeedUnit{fill:var(--card);font-size:12px;font-weight:600;text-anchor:middle;dominant-baseline:central;opacity:.7}.wbWater{position:absolute;left:0;right:0;bottom:0;transition:height 1.2s ease}.wbWater .wbBody{position:absolute;top:0;right:0;bottom:0;left:0;background:linear-gradient(180deg,#b2e5fc2e,#81d4fa52,#4fc3f76b 70%,#03a9f48c);-webkit-mask-image:linear-gradient(180deg,transparent,#000 26px);mask-image:linear-gradient(180deg,transparent,#000 26px)}.wbWater .wbMist{position:absolute;left:-10%;right:-10%;bottom:calc(100% - 26px);height:60px;background:radial-gradient(ellipse at 50% 100%,#b2e5fc4d,#b2e5fc00 70%);filter:blur(8px)}.wbWater .wbHaze{position:absolute;width:80%;height:45%;border-radius:50%;background:radial-gradient(closest-side,#ffffff38,#fff0);filter:blur(10px);animation:wbDrift 16s ease-in-out infinite alternate}.wbWater .wbHaze.wbOne{left:-15%;top:8%}.wbWater .wbHaze.wbTwo{right:-20%;top:40%;animation-duration:21s;animation-direction:alternate-reverse}@keyframes wbDrift{0%{transform:translate(-12%)}to{transform:translate(18%)}}.wbWaterValue{flex:1;display:flex;align-items:flex-end}.wbSea{position:relative;flex:1;min-height:0;border-radius:16px;overflow:hidden;--wb-sea-inset:clamp(8.88px,calc(4.76cqw * var(--wb-k,1)),12px)}.wbSeaArt{position:absolute;top:0;right:0;bottom:0;left:0;display:block;width:100%;height:100%;image-rendering:pixelated}.wbSeaFact{position:absolute;top:clamp(7px,calc(3.97cqw * var(--wb-k,1)),10px);inset-inline:var(--wb-sea-inset);color:#26221e;font:600 clamp(9.44px,calc(5.47cqw * var(--wb-k,1)),13.78px)/1.23 var(--font-tile)}.wbSeaValue{position:absolute;bottom:var(--wb-sea-inset);inset-inline-start:var(--wb-sea-inset);color:#fff;text-shadow:0 0 2px rgba(0,0,0,.6),0 1px 3px rgba(0,0,0,.5)}.wbSeaValue .wbUnitV{color:inherit}.wbVu{display:block;width:100%;height:100%;min-height:0;overflow:visible}.wbVuZone{fill:none;stroke-width:12.3;stroke-linecap:butt}.wbVuTick{stroke:var(--muted);stroke-width:.95;stroke-linecap:round}.wbVuTick.wbMajor{stroke:var(--text);stroke-width:1.9}.wbVisual svg text.wbVuLabel{fill:var(--muted);font-family:"Alfarn",var(--font-tile);font-size:18.9px;font-weight:600;letter-spacing:.08em;text-anchor:middle;dominant-baseline:central}.wbVuNeedle{transform-box:view-box;transform-origin:100px 130px;transform:rotate(var(--wb-angle));animation:wbSwing 1.4s cubic-bezier(.3,1.6,.5,1);transition:transform 1s cubic-bezier(.3,1.6,.5,1)}.wbVuNeedle line{stroke:#e0574d;stroke-width:2;stroke-linecap:round}@keyframes wbSwing{0%{transform:rotate(-48deg)}}.wbVuHousing{fill:var(--tile)}.wbVuValue{fill:var(--text);font-size:30.2px;font-weight:600;text-anchor:middle;dominant-baseline:central}@media (prefers-reduced-motion:reduce){.wbWater .wbHaze,.wbVuNeedle{animation:none}}.wbTapeRow{flex:1;min-height:0;display:flex;align-items:stretch;gap:var(--ha-space-2, 8px)}.wbTapeValue{flex:1;display:flex;flex-direction:column;justify-content:center;min-width:0}.wbTapeUnit{color:var(--muted);font:300 clamp(13px,7.1cqw,18px)/1.25 var(--font-tile)}.wbTape{flex:none;width:40%;height:100%}.wbTapeTick{stroke:var(--text);stroke-width:2;stroke-linecap:round}.wbTapeLabel{fill:var(--text);font-size:15px;dominant-baseline:central}.wbTapeEnd{fill:var(--muted);font-size:14px;font-weight:600;text-anchor:middle;dominant-baseline:central}.wbTapeMarker{stroke:#e0574d;stroke-width:4;stroke-linecap:round}.wbCompare{flex:1;min-height:0;display:grid;grid-template-columns:minmax(0,1fr) calc(50% - 28px * var(--wb-k));grid-template-rows:minmax(0,1fr);gap:var(--ha-space-4, 16px);align-items:stretch}.wbCompareText{display:flex;flex-direction:column;justify-content:flex-end;gap:var(--ha-space-1, 4px);min-width:0}.wbCompareNumber{font:500 calc(26.4cqw * var(--wb-k)) / 1 var(--font-tile);letter-spacing:-.02em;white-space:nowrap}.wbCompareWords{color:var(--muted);font:300 clamp(14px,calc(7.1cqw * var(--wb-k)),18px) / 1.25 var(--font-tile)}.wbCompareTemps{margin-top:var(--ha-space-2, 8px);font:400 clamp(12px,calc(5.6cqw * var(--wb-k)),14px) / 1.4 var(--font)}.wbTrend{position:relative;width:100%;height:100%;min-height:0}.wbTrendPlot{position:absolute;top:22px;right:0;bottom:24px;left:0}.wbTrendPlot svg{position:absolute;top:0;right:0;bottom:0;left:0;width:100%;height:100%;overflow:visible}.wbTrendLine{fill:none;stroke:var(--text);stroke-width:2;stroke-linejoin:round;stroke-linecap:round;opacity:.8}.wbTrendDot{position:absolute;width:7px;height:7px;margin:-3.5px 0 0 -3.5px;border-radius:50%;background:var(--card);box-shadow:0 0 0 2px var(--text)}.wbTrendDot.wbToday{width:11px;height:11px;margin:-5.5px 0 0 -5.5px;background:var(--primary);box-shadow:0 0 0 3px var(--card)}.wbAvgValue{position:absolute;transform:translate(-50%,calc(-100% - 8px));color:var(--muted);font:400 10px/1 var(--font-tile);white-space:nowrap}.wbAvgValue.wbToday{color:var(--text);font-size:12px;font-weight:600}.wbTrendAvg{position:absolute;right:0;transform:translateY(4px);color:var(--muted);font:400 10px/1 var(--font-tile)}.wbTrendDays{position:absolute;left:0;right:0;bottom:0;height:16px}.wbAvgDay{position:absolute;bottom:0;transform:translate(-50%);color:var(--muted);font:400 11px/16px var(--font-tile)}.wbAvgDay.wbToday{color:var(--text);font-weight:600}.wbAvgLine{stroke:var(--text);stroke-width:1;stroke-dasharray:3 4;opacity:.6}.wbCard.wbHc.wbAqOpen{padding:var(--inset);min-height:243px}.wbAqTiles{display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}@container wb-card (width < 280px){.wbAqTiles{grid-template-columns:1fr}}.wbAq .wbGraph{gap:var(--ha-space-3, 12px)}.wbScale{position:relative;height:4px;border-radius:9999px}.wbScale i{position:absolute;top:50%;box-sizing:content-box;width:10px;height:10px;border-radius:50%;background-color:var(--text);border:2px solid var(--wb-scale-edge);transform:translate(-50%,-50%)}.wbZoned{gap:var(--ha-space-4, 16px)}.wbZone{position:relative;flex:0 1 198px;min-height:0;height:auto;display:flex;align-items:center;justify-content:center;border-radius:16px;overflow:hidden}.wbCallouts{display:none;flex-direction:column;gap:var(--ha-space-1, 4px);margin-top:calc(var(--ha-space-2, 8px) * -1)}.wbCallout{display:flex;justify-content:space-between;gap:var(--ha-space-3, 12px);color:var(--muted);font:400 14px/20px var(--font)}.wbCallout>span:first-child{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.wbCallout>span:last-child{flex:none;color:var(--text);white-space:nowrap}.wbZone>.wbSunSky{flex:1;align-self:stretch;border-radius:0}.wbZone>.wbMoonBox{flex:none;height:150px}.wbBase .wbZone{align-items:flex-end;justify-content:flex-start}.wbZone>.wbTapeRow{align-self:stretch;height:100%}.wbItem[data-xl] .wbCallouts{display:flex}.wbUv .wbZone{display:block}.wbUvArt{position:absolute;top:0;right:0;bottom:0;left:0;width:100%;height:100%;display:block}.wbUvBig{position:absolute;right:0;bottom:0;display:flex;flex-direction:column;align-items:flex-end}.wbUvNum{font:500 64px/.9 var(--font-tile);letter-spacing:-.03em;color:var(--text);font-variant-numeric:tabular-nums}.wbUvWord{margin-top:var(--ha-space-2, 8px);font:400 14px/20px var(--font);color:var(--muted)}.wbAqSmile .wbZone{display:block}.wbAqFill{position:absolute;top:0;right:0;bottom:0;left:0;color:#fff}.wbAqFace{position:absolute;left:12px;top:12px;width:min(140px,calc(100% - 60px));height:auto;aspect-ratio:1;fill:none;stroke:currentColor;stroke-width:3.4;stroke-linecap:round;stroke-linejoin:round}.wbAqFace .wbAqEyes{stroke-width:5}.wbAqBig{position:absolute;right:14px;bottom:12px;display:flex;flex-direction:column;align-items:flex-end}.wbAqNum{font:500 56px/.9 var(--font-tile);letter-spacing:-.03em;font-variant-numeric:tabular-nums}.wbAqUnit{margin-top:var(--ha-space-1, 4px);font:500 14px/20px var(--font)}.wbPollenAir{position:absolute;top:0;right:0;bottom:62px;left:0;overflow:hidden;pointer-events:none}.wbFloat{position:absolute;left:-12%;animation:wbFloat linear infinite}.wbBob{display:block;animation:wbBob ease-in-out infinite alternate}@keyframes wbFloat{0%{left:-12%}to{left:106%}}@keyframes wbBob{0%{transform:translateY(-6px) rotate(-14deg)}to{transform:translateY(8px) rotate(16deg)}}.wbFloat svg{display:block}.wbSeed svg{width:calc(20px * var(--s));height:calc(28px * var(--s))}.wbGrain svg{width:calc(10px * var(--s));height:calc(10px * var(--s))}.wbStem svg{width:calc(9px * var(--s));height:calc(26px * var(--s))}.wbSeed{color:var(--text);opacity:.7}.wbGrain{color:#e9c46a;opacity:.85}.wbStem{color:#a3b18a;opacity:.75}#app.light .wbGrain{color:#c99a1e}#app.light .wbStem{color:#7d8c5f}@media (prefers-reduced-motion:reduce){.wbFloat,.wbBob{animation:none}.wbFloat{left:var(--x)}}.wbPush{display:block;transition:transform .35s cubic-bezier(.2,.8,.3,1)}.wbCallout.wbAdvice>span:first-child{color:var(--text)}.wbCard.wbSquare.wbGraphCard{height:100%;min-height:0}.wbGraphCard .wbHead .wbBack{margin:calc(var(--ha-space-1, 4px) * -1) calc(var(--ha-space-2, 8px) * -1) 0 auto}.wbGraphCard .wbRangeBtn{align-self:flex-start;display:inline-flex;align-items:center;gap:var(--ha-space-2, 8px);max-width:100%;height:32px;padding:0 var(--ha-space-2, 8px) 0 var(--ha-space-3, 12px);border:0;border-radius:12px;background:var(--tile);box-shadow:var(--hc-hair-all);color:var(--text);font:600 12px/16px var(--font-tile);cursor:pointer}.wb button.wbRangeBtn{border-radius:12px!important}.wbRangeBtn>span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.wbRangeBtn .wbIcon{flex:none;width:16px;height:16px;fill:currentColor}.wbRangeBtn[aria-expanded=true]{background:var(--bright);color:var(--on-bright)}.wbItem:has(.wbRangePick){position:relative;z-index:30}.wbRangePick{position:absolute;top:116px;left:18px;z-index:30;display:flex;flex-direction:column;gap:var(--ha-space-3, 12px);width:248px;box-sizing:border-box;padding:var(--ha-space-3, 12px);border-radius:24px;background:var(--card);box-shadow:var(--hc-hair-all),0 18px 40px #00000059}.wbRangePick.wbPickRight{left:auto;right:18px}.wbRangePresets{display:flex;flex-direction:column;gap:2px}.wb .wbRangePreset{height:32px;padding:0 var(--ha-space-3, 12px);border:0;border-radius:12px!important;background:transparent;color:var(--text);font:400 14px/20px var(--font);text-align:left;cursor:pointer}.wb .wbRangePreset:hover{background:var(--tile)}.wb .wbRangePreset[aria-pressed=true]{background:var(--bright);color:var(--on-bright);font-weight:600}.wbRangeDates{display:grid;grid-template-columns:1fr 1fr;gap:var(--ha-space-2, 8px);padding-top:var(--ha-space-3, 12px);box-shadow:inset 0 .4px 0 var(--line)}.wbRangeDates label{display:grid;gap:var(--ha-space-1, 4px);min-width:0;color:var(--muted);font:400 12px/16px var(--font)}.wbRangeDates input{width:100%;min-width:0;height:32px;box-sizing:border-box;padding:0 var(--ha-space-2, 8px);border:0;border-radius:12px;background:var(--tile);box-shadow:var(--hc-hair-all);color:var(--text);font:400 12px/16px var(--font);color-scheme:inherit}.wb .wbRangeApply{height:32px;padding:0 var(--ha-space-4, 16px);border:0;border-radius:999px!important;background:var(--bright);color:var(--on-bright);font:600 12px/16px var(--font-tile);cursor:pointer}.wbGraphCard .wbGraph{flex:1;height:auto;min-height:0}.wb.wbPopup{position:fixed;top:0;right:0;bottom:0;left:0;z-index:180;display:grid;place-items:center;padding:var(--ha-space-4, 16px);background:#00000073;overscroll-behavior:contain;container-type:normal}.wb.wbPopup[hidden]{display:none}.wbPopupBox{position:relative;width:520px;max-width:100%}.wbPopup .wbCard.wbSquare.wbGraphCard{height:auto;aspect-ratio:auto;box-shadow:var(--hc-hair-all)}.wbPopup .wbGraphCard .wbGraph{flex:none;height:auto}@media (max-width:620px){.wb.wbPopup{place-items:end stretch;padding:0}.wbPopupBox{width:100%}.wbPopup .wbCard.wbSquare.wbGraphCard{border-radius:28px 28px 0 0}}`, x0 = '#app .mvPv{position:relative;transform:perspective(var(--pv-persp)) rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg)) scale(var(--sc,1));transition:transform var(--pv-ret) var(--pv-ease)}#app .mvPv.mvMoving{transition:transform 70ms linear}#app .mvPv:after{content:"";position:absolute;top:0;right:0;bottom:0;left:0;border-radius:inherit;pointer-events:none;opacity:0;mix-blend-mode:soft-light;background:radial-gradient(circle at var(--mx,50%) var(--my,50%),rgba(255,255,255,var(--pv-shine)),transparent var(--pv-size));transition:opacity var(--pv-ret) ease}#app .mvPv.mvLit:after{opacity:1}#app .tfBar{--mv-c:var(--light-soft,var(--primary));transform-origin:center;transition:box-shadow var(--ab-out) var(--ab-ease),transform var(--ab-out) var(--ab-ease)}#app .tfBar.mvHover{box-shadow:0 0 var(--ab-blur) var(--ab-spread) color-mix(in srgb,var(--mv-c) var(--ab-str),transparent);transition-duration:var(--ab-in)}#app .tfBar.mvHold{box-shadow:0 0 var(--ab-blur2) var(--ab-spread2) color-mix(in srgb,var(--mv-c) var(--ab-str2),transparent);transform:var(--ab-grow);transition-duration:var(--ab-in)}#app :is(button.tfIcon,.tfBack,.tfEditChip,.tfTrayBtn,[data-wb=graph-close])>:is(svg,ha-icon,ha-state-icon,span){transition:scale var(--ih-dur) var(--ih-ease)}@media (hover:hover){#app :is(button.tfIcon,.tfBack,.tfEditChip,.tfTrayBtn,[data-wb=graph-close]):hover>:is(svg,ha-icon,ha-state-icon,span){scale:var(--ih-s)}#app :is(button.tfIcon,.tfBack,.tfEditChip,.tfTrayBtn,[data-wb=graph-close]):hover:before{opacity:1}}:where(#app button.tfIcon,#app .tfBack,#app .tfEditChip,#app .tfTrayBtn,#app [data-wb=graph-close]){position:relative}#app :is(button.tfIcon,.tfBack,.tfEditChip,.tfTrayBtn,[data-wb=graph-close]):before{content:"";position:absolute;top:0;right:0;bottom:0;left:0;border-radius:inherit;pointer-events:none;background:color-mix(in srgb,currentColor var(--ih-tint),transparent);opacity:0;transition:opacity var(--ih-dur) var(--ih-ease)}#app :is(button.tfIcon,.tfBack,.tfEditChip,.tfTrayBtn,[data-wb=graph-close]):active>:is(svg,ha-icon,ha-state-icon,span){scale:var(--ih-p)}#app .mvSegInd{position:absolute;z-index:0;pointer-events:none}#app .mvSegMoving>button{position:relative;z-index:1;background-color:transparent!important;box-shadow:none!important;transition:none!important}#app .tfMoreBackdrop{-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px)}#app .toast.tfToast{min-height:58px;box-sizing:border-box;padding:var(--ha-space-2, 8px) var(--ha-space-4, 16px) var(--ha-space-2, 8px) var(--ha-space-2, 8px);gap:var(--ha-space-4, 16px);border-radius:29px;font-size:18px;line-height:1.2}#app .toast .mvTick{display:grid;place-items:center;flex:none;width:40px;height:40px;border-radius:var(--r-inner);background:var(--mv-ok);color:#fff}#app .toast .mvTick svg{width:26px;height:26px;fill:none;stroke:currentColor;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}#app .toast .mvToastText{font-weight:600}#app .toast .toastAction{font-size:16px;margin-left:2px}#app .mvGrid{stroke:var(--divider,rgba(127,127,127,.25));stroke-width:1;vector-effect:non-scaling-stroke}#app{--ol-l:68%;--mv-ok:#4cc38a}#app.light{--ol-l:48%;--mv-ok:#1f7a4d}#app .tfAreaPanel:has(>.mvEdge){isolation:isolate;position:relative}#app .tfRoomTile.tfBoardItem:has(>.mvEdge){isolation:isolate}#app .mvEdge,#app .mvEdgeFill{position:absolute;top:0;right:0;bottom:0;left:0;border-radius:inherit;pointer-events:none;transition:opacity var(--ol-in) ease-out}#app .mvEdgeFill{z-index:-1;background:hsl(var(--ol-h) 97% var(--ol-l));mix-blend-mode:soft-light;opacity:clamp(0,calc(var(--ol-fill) * (var(--edge-proximity,0) - var(--ol-csens)) / (100 - var(--ol-csens))),var(--ol-fill));-webkit-mask-image:conic-gradient(from var(--cursor-angle,45deg) at center,transparent 5%,black 15%,black 85%,transparent 95%);mask-image:conic-gradient(from var(--cursor-angle,45deg) at center,transparent 5%,black 15%,black 85%,transparent 95%)}#app .mvEdge{z-index:5}#app .mvEdge:before{content:"";position:absolute;top:0;right:0;bottom:0;left:0;border-radius:inherit;box-shadow:inset 0 0 0 .8px hsl(var(--ol-h) 97% var(--ol-l));opacity:clamp(0,calc(var(--ol-border) * (var(--edge-proximity,0) - var(--ol-csens)) / (100 - var(--ol-csens))),var(--ol-border));-webkit-mask-image:conic-gradient(from var(--cursor-angle,45deg) at center,black calc(var(--ol-cone) * 1%),transparent calc((var(--ol-cone) + 15) * 1%),transparent calc((100 - var(--ol-cone) - 15) * 1%),black calc((100 - var(--ol-cone)) * 1%));mask-image:conic-gradient(from var(--cursor-angle,45deg) at center,black calc(var(--ol-cone) * 1%),transparent calc((var(--ol-cone) + 15) * 1%),transparent calc((100 - var(--ol-cone) - 15) * 1%),black calc((100 - var(--ol-cone)) * 1%))}#app .mvEdge>i{position:absolute;top:-19.2px;right:-19.2px;bottom:-19.2px;left:-19.2px;border-radius:inherit;mix-blend-mode:plus-lighter;opacity:clamp(0,calc(var(--ol-glow) * (var(--edge-proximity,0) - var(--ol-esens)) / (100 - var(--ol-esens))),var(--ol-glow));-webkit-mask-image:conic-gradient(from var(--cursor-angle,45deg) at center,black 2.5%,transparent 10%,transparent 90%,black 97.5%);mask-image:conic-gradient(from var(--cursor-angle,45deg) at center,black 2.5%,transparent 10%,transparent 90%,black 97.5%)}#app .mvEdge>i:before{content:"";position:absolute;top:19.2px;right:19.2px;bottom:19.2px;left:19.2px;border-radius:inherit;--s:var(--ol-size);box-shadow:inset 0 0 0 .8px hsl(var(--ol-h) 97% var(--ol-l) / 60%),inset 0 0 calc(2.4px*var(--s)) 0 hsl(var(--ol-h) 97% var(--ol-l) / 40%),inset 0 0 calc(6.4px*var(--s)) 0 hsl(var(--ol-h) 97% var(--ol-l) / 30%),inset 0 0 calc(12.8px*var(--s)) 0 hsl(var(--ol-h) 97% var(--ol-l) / 20%),0 0 calc(2.4px*var(--s)) 0 hsl(var(--ol-h) 97% var(--ol-l) / 40%),0 0 calc(6.4px*var(--s)) 0 hsl(var(--ol-h) 97% var(--ol-l) / 30%),0 0 calc(12.8px*var(--s)) 0 hsl(var(--ol-h) 97% var(--ol-l) / 20%),0 0 calc(22.4px*var(--s)) calc(1.6px*var(--s)) hsl(var(--ol-h) 97% var(--ol-l) / 10%)}#app :not(.mvLitEdge)>:is(.mvEdge,.mvEdgeFill){opacity:0;transition:opacity var(--ol-out) ease-out}@media (prefers-reduced-motion:reduce){#app .mvPv{transform:none!important}#app .mvPv:after{display:none}#app .tfBar.mvHold{transform:none}#app :is(button.tfIcon,.tfBack,.tfEditChip,.tfTrayBtn,[data-wb=graph-close])>*{scale:none!important}}#app .tfBoardItem.mvDrag{scale:none}#app.tfEditing.tfBoardReady .tfBoardItem:not(.tfDragging){transition:left .42s cubic-bezier(.34,1.46,.64,1),top .42s cubic-bezier(.34,1.46,.64,1),height .42s cubic-bezier(.34,1.46,.64,1)}', M0 = `<main id="app"><div class="shell">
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
`, Zp = "homecore-theme", k0 = {
  home: '<path d="M3 10.5L12 3L21 10.5V21H3V10.5Z"/>',
  settings: '<path d="M21 4H14"/><path d="M10 4H3"/><path d="M21 12H12"/><path d="M8 12H3"/><path d="M21 20H16"/><path d="M12 20H3"/><path d="M14 2V6"/><path d="M8 10V14"/><path d="M16 18V22"/>',
  fullscreen: '<path d="M8 3H5C3.9 3 3 3.9 3 5V8"/><path d="M21 8V5C21 3.9 20.1 3 19 3H16"/><path d="M3 16V19C3 20.1 3.9 21 5 21H8"/><path d="M16 21H19C20.1 21 21 20.1 21 19V16"/>',
  back: '<path d="M15 18L9 12L15 6"/>'
}, S0 = (r) => '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">' + (k0[r] || "") + "</svg>", Kp = {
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
function _0(r, { setLight: n, fullscreenSupported: i, toggleFullscreen: l }) {
  const u = (U) => r.getElementById(U), b = u("app");
  r.querySelectorAll("[data-icon]").forEach((U) => {
    U.innerHTML = S0(U.dataset.icon);
  });
  const m = { home: u("homeView"), settings: u("settingsView") }, w = u("homeNav"), T = u("settingsNav");
  function E(U) {
    Object.entries(m).forEach(([K, j]) => j.classList.toggle("active", K === U)), w.classList.toggle("active", U === "home"), T.classList.toggle("active", U === "settings");
  }
  w.addEventListener("click", () => E("home")), T.addEventListener("click", () => E("settings")), u("settingsBack").addEventListener("click", () => E("home"));
  function _(U) {
    const K = U === "light";
    r.querySelectorAll(".themeBtn").forEach((j) => j.classList.toggle("active", j.dataset.theme === U)), b.classList.toggle("light", K), n(K);
  }
  _(Kp.get(Zp) === "light" ? "light" : "dark"), r.querySelectorAll(".themeBtn").forEach((U) => U.addEventListener("click", () => {
    _(U.dataset.theme), Kp.set(Zp, U.dataset.theme);
  }));
  const D = u("tvNav");
  i || (D.hidden = !0), D.addEventListener("click", () => l());
  let F;
  function k(U) {
    const K = u("toast");
    K && (K.textContent = U, K.classList.add("show"), clearTimeout(F), F = setTimeout(() => K.classList.remove("show"), 2600));
  }
  return { showView: E, toast: k };
}
const C0 = /* @__PURE__ */ new Set(["roaming", "test_area"]), A0 = {
  living_room: { climate: !0, cover: ["Curtains", "curtain", 62], temperature: 20.5, humidity: 44, motion: "Living room motion", plant: ["Monstera", 32, 4200, 21.4, 580] },
  kitchen: { temperature: 21.2, humidity: 48, door: "Back door", plant: ["Basil", 55, 900, 22.1, 910] },
  balcony: { solar: !0, door: "Balcony door", doorOpen: !0, valve: "Watering", valvePos: ["Garden valve", 40], plant: ["Tomatoes", 61, 18500, 14.2, 1240] },
  bedroom: { cover: ["Roller blind", "shade", 0], humidifier: !0, temperature: 18.9, humidity: 38, window: "Bedroom window", fan: ["Ceiling fan", 60] },
  office: { cover: ["Blinds", "blind", 60, 45], vacuum: !0, temperature: 21.8, humidity: 41, plant: ["Pothos", 47, 2600, 21.6, 640] },
  bathroom: { temperature: 22.4, humidity: 62, fan: ["Extractor fan"], waterHeater: !0, valvePos: ["Water valve", null] }
}, mn = { moisture: [40, 70], light: [1500, 6e4], temperature: [10, 32], fertility: [350, 2e3] }, Oe = "made_up_", xo = (r) => {
  var n;
  return (n = String(r).split(".")[1]) == null ? void 0 : n.startsWith(Oe);
}, pn = (r) => r.toLowerCase().replace(/[^a-z0-9]+/g, "_");
function rd(r) {
  const n = r.getHours() + r.getMinutes() / 60, i = Math.max(0, Math.sin((n - 7) / 13 * Math.PI));
  return 2.4 * i * i;
}
function L0(r) {
  const n = new Date(r.getFullYear(), r.getMonth(), r.getDate());
  let i = 0;
  for (let l = +n; l < +r; l += 10 * 60 * 1e3) i += rd(new Date(l)) / 6;
  return i;
}
function Xp(r = /* @__PURE__ */ new Date()) {
  const n = [];
  for (let i = 0; i <= 96; i++) {
    const l = +r - (96 - i) * 15 * 60 * 1e3;
    n.push([l, rd(new Date(l))]);
  }
  return n;
}
function T0({ onChange: r }) {
  const n = {}, i = {}, l = (j, O, et, ot) => {
    n[j] = { entity_id: j, state: et, attributes: ot, last_changed: new Date(Date.now() - 18e6).toISOString() }, i[j] = O;
  }, u = (j, O, et) => {
    const ot = n[j], ft = O ?? ot.state;
    n[j] = { ...ot, state: ft, attributes: { ...ot.attributes, ...et }, last_changed: ft === ot.state ? ot.last_changed : (/* @__PURE__ */ new Date()).toISOString() };
  }, b = (j, O, et, ot) => l("binary_sensor." + Oe + (j ? j + "_" : "") + pn(O), j, ot ? "on" : "off", { friendly_name: O, device_class: et });
  Object.entries(A0).forEach(([j, O]) => {
    if (O.temperature != null && l("sensor." + Oe + j + "_temperature", j, String(O.temperature), { friendly_name: "Temperature", device_class: "temperature", state_class: "measurement", unit_of_measurement: "°C" }), O.humidity != null && l("sensor." + Oe + j + "_humidity", j, String(O.humidity), { friendly_name: "Humidity", device_class: "humidity", state_class: "measurement", unit_of_measurement: "%" }), O.vacuum && l("vacuum." + Oe + "robot", j, "docked", { friendly_name: "Robot vacuum", battery_level: 100, fan_speed: "standard", rooms: [] }), O.climate && l("climate." + Oe + j, j, "heat", {
      friendly_name: "Thermostat",
      hvac_modes: ["off", "heat", "cool", "auto"],
      hvac_action: "heating",
      current_temperature: O.temperature,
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
      current_humidity: O.humidity,
      humidity: 45,
      min_humidity: 30,
      max_humidity: 70
    }), O.fan) {
      const [et, ot] = O.fan;
      l("fan." + Oe + j + "_" + pn(et), j, "on", ot != null ? { friendly_name: et, percentage: ot, percentage_step: 10, oscillating: !0, direction: "forward", supported_features: 55 } : { friendly_name: et, supported_features: 48 });
    }
    if (O.waterHeater && l("water_heater." + Oe + j, j, "eco", { friendly_name: "Water heater", current_temperature: 55, temperature: 60, min_temp: 40, max_temp: 75, target_temp_step: 1, operation_mode: "eco", operation_list: ["off", "eco", "electric", "gas"], away_mode: "off" }), O.valvePos) {
      const [et, ot] = O.valvePos;
      l("valve." + Oe + j + "_" + pn(et), j, ot == null || ot ? "open" : "closed", { friendly_name: et, device_class: "water", supported_features: 3 | (ot == null ? 0 : 12), ...ot == null ? {} : { current_position: ot } });
    }
    if (O.garage && l("cover." + Oe + j + "_" + pn(O.garage), j, "closed", { friendly_name: O.garage, device_class: "garage", supported_features: 3 }), O.cover) {
      const [et, ot, ft, tt] = O.cover;
      l("cover." + Oe + j + "_" + pn(et), j, ft ? "open" : "closed", { friendly_name: et, device_class: ot, current_position: ft, ...tt != null ? { current_tilt_position: tt } : {} });
    }
    if (O.humidifier && l("humidifier." + Oe + j, j, "on", { friendly_name: "Humidifier", device_class: "humidifier", humidity: 45, current_humidity: O.humidity, action: "humidifying", mode: "normal", available_modes: ["normal", "eco", "sleep", "boost"], min_humidity: 30, max_humidity: 70 }), O.solar && (l("sensor." + Oe + j + "_solar_power", j, "0", { friendly_name: "Solar now", device_class: "power", state_class: "measurement", unit_of_measurement: "kW" }), l("sensor." + Oe + j + "_solar_today", j, "0", { friendly_name: "Solar today", device_class: "energy", state_class: "total_increasing", unit_of_measurement: "kWh" })), O.valve && l("valve." + Oe + j + "_" + pn(O.valve), j, "closed", { friendly_name: O.valve, device_class: "water" }), O.door && b(j, O.door, "door", O.doorOpen), O.window && b(j, O.window, "window", !1), O.motion && b(j, O.motion, "motion", !1), O.plant) {
      const [et, ot, ft, tt, q] = O.plant, z = Oe + pn(et), nt = (Dt, dt, $, Wt, Z) => l("sensor." + z + "_" + Dt, j, String($), { friendly_name: dt, device_class: Z, state_class: "measurement", unit_of_measurement: Wt, plant_low: $ < mn[Dt][0], plant_high: $ > mn[Dt][1], icon: { moisture: "mdi:water", light: "mdi:white-balance-sunny", temperature: "mdi:thermometer", fertility: "mdi:emoticon-poop" }[Dt] });
      nt("moisture", "Moisture", ot, "%", "moisture"), nt("light", "Light", ft, "lx", "illuminance"), nt("temperature", "Temperature", tt, "°C", "temperature"), nt("fertility", "Fertility", q, "µS/cm", "conductivity");
      const gt = Object.entries({ moisture: ot, light: ft, temperature: tt, fertility: q }).filter(([Dt, dt]) => dt < mn[Dt][0] || dt > mn[Dt][1]).map(([Dt, dt]) => Dt + (dt < mn[Dt][0] ? " low" : " high"));
      l("plant." + z, j, gt.length ? "problem" : "ok", { friendly_name: et, moisture: ot, brightness: ft, temperature: tt, conductivity: q, problem: gt.join(", ") || "none" });
    }
  }), l("alarm_control_panel." + Oe + "house", null, "disarmed", { friendly_name: "Alarm", supported_features: 39, code_format: "number", code_arm_required: !1, changed_by: "Matt" }), b(null, "Front door", "door", !1), b(null, "Smoke alarm", "smoke", !1), l("sensor." + Oe + "doorbell", null, "", { friendly_name: "Doorbell", device_class: "timestamp", rang: Date.now() - 47 * 60 * 1e3 });
  const m = {}, w = {};
  let T = null;
  function E() {
    const j = /* @__PURE__ */ new Date();
    Object.keys(n).forEach((O) => {
      O.endsWith("_solar_power") && (n[O] = { ...n[O], state: rd(j).toFixed(2) }), O.endsWith("_solar_today") && (n[O] = { ...n[O], state: L0(j).toFixed(1) });
    });
  }
  E();
  let _ = 0;
  function D() {
    let j = !1;
    const O = ++_ % 10 === 0, et = (tt, q, z) => {
      u(tt, q, z), j = !0;
    };
    Object.entries(m).forEach(([tt, q]) => {
      const z = n[tt].attributes.current_position, nt = z < q ? Math.min(q, z + 10) : Math.max(q, z - 10);
      nt === q && delete m[tt], et(tt, nt === q ? nt === 0 ? "closed" : "open" : q > z ? "opening" : "closing", { current_position: nt });
    }), Object.entries(w).forEach(([tt, q]) => {
      const z = n[tt].attributes.current_tilt_position, nt = z < q ? Math.min(q, z + 25) : Math.max(q, z - 25);
      nt === q && delete w[tt], et(tt, null, { current_tilt_position: nt });
    }), Object.keys(n).filter((tt) => tt.startsWith("climate.")).forEach((tt) => {
      const q = n[tt], z = q.attributes, nt = z.current_temperature, gt = (q.state === "heat" || q.state === "auto") && nt < z.temperature - 0.05, Dt = (q.state === "cool" || q.state === "auto") && nt > z.temperature + 0.05, dt = q.state === "off" ? "off" : gt ? "heating" : Dt ? "cooling" : "idle", $ = O ? Math.round((nt + (gt ? 0.1 : Dt ? -0.1 : 0)) * 10) / 10 : nt;
      ($ !== nt || dt !== z.hvac_action) && et(tt, null, { current_temperature: $, hvac_action: dt });
    }), Object.keys(n).filter((tt) => tt.startsWith("humidifier.")).forEach((tt) => {
      const q = n[tt], z = q.attributes, nt = z.current_humidity, gt = q.state === "on" && nt < z.humidity, Dt = gt && O ? nt + 1 : nt, dt = q.state !== "on" ? "off" : gt ? "humidifying" : "idle";
      if (Dt !== nt || dt !== z.action) {
        et(tt, null, { current_humidity: Dt, action: dt });
        const $ = "sensor." + Oe + i[tt] + "_humidity";
        n[$] && et($, String(Dt));
      }
    });
    const ot = n["vacuum." + Oe + "robot"], ft = ot.attributes;
    ot.state === "cleaning" && O && et(ot.entity_id, null, { battery_level: Math.max(5, ft.battery_level - 1) }), ot.state === "returning" && et(ot.entity_id, "docked", {}), ot.state === "docked" && ft.battery_level < 100 && et(ot.entity_id, null, { battery_level: Math.min(100, ft.battery_level + 2) }), T && Date.now() - T.at > 5e3 && (et("alarm_control_panel." + Oe + "house", "armed_" + T.mode, {}), T = null), j && r();
  }
  const F = setInterval(D, 1e3), k = setInterval(() => {
    E(), r();
  }, 60 * 1e3);
  function U(j, O, et) {
    const ot = et == null ? void 0 : et.entity_id;
    if (!n[ot]) return !1;
    const ft = n[ot], tt = ft.attributes, q = (z, nt) => u(ot, z, nt);
    if (j === "climate" && (O === "set_temperature" && et.temperature != null && q(null, { temperature: Math.max(tt.min_temp, Math.min(tt.max_temp, et.temperature)) }), O === "set_hvac_mode" && q(et.hvac_mode, et.hvac_mode === "off" ? { hvac_action: "off" } : {}), O === "toggle" && q(ft.state === "off" ? "heat" : "off", ft.state === "off" ? {} : { hvac_action: "off" }), O === "set_temperature" && et.target_temp_low != null && q(null, { target_temp_low: et.target_temp_low, target_temp_high: et.target_temp_high }), O === "set_fan_mode" && q(null, { fan_mode: et.fan_mode }), O === "set_swing_mode" && q(null, { swing_mode: et.swing_mode }), O === "set_preset_mode" && q(null, { preset_mode: et.preset_mode }), O === "set_humidity" && q(null, { humidity: Math.max(tt.min_humidity, Math.min(tt.max_humidity, et.humidity)) })), j === "fan" && (O === "set_percentage" && q(et.percentage > 0 ? "on" : "off", { percentage: et.percentage }), O === "oscillate" && q(null, { oscillating: et.oscillating }), O === "set_direction" && q(null, { direction: et.direction }), (O === "turn_on" || O === "turn_off" || O === "toggle") && q(O === "turn_on" || O === "toggle" && ft.state !== "on" ? "on" : "off")), j === "water_heater" && (O === "set_temperature" && q(null, { temperature: Math.max(tt.min_temp, Math.min(tt.max_temp, et.temperature)) }), O === "set_operation_mode" && q(et.operation_mode, { operation_mode: et.operation_mode }), O === "set_away_mode" && q(null, { away_mode: et.away_mode ? "on" : "off" }), O === "turn_on" || O === "turn_off" || O === "toggle")) {
      const z = O === "turn_on" || O === "toggle" && ft.state === "off";
      q(z ? "eco" : "off", { operation_mode: z ? "eco" : "off" });
    }
    if (j === "cover") {
      const z = O === "open_cover" ? 100 : O === "close_cover" ? 0 : O === "set_cover_position" ? et.position : O === "toggle" ? tt.current_position > 0 ? 0 : 100 : null;
      O === "stop_cover" && (delete m[ot], delete w[ot], q(tt.current_position === 0 ? "closed" : "open")), z != null && tt.current_position == null ? q(z > 0 ? "open" : "closed") : z != null && z !== tt.current_position && (m[ot] = z, q(z > tt.current_position ? "opening" : "closing"));
      const nt = O === "open_cover_tilt" ? 100 : O === "close_cover_tilt" ? 0 : O === "set_cover_tilt_position" ? et.tilt_position : null;
      O === "stop_cover_tilt" && delete w[ot], nt != null && tt.current_tilt_position != null && nt !== tt.current_tilt_position && (w[ot] = nt);
    }
    if (j === "humidifier" && (O === "set_humidity" && q(null, { humidity: Math.max(tt.min_humidity, Math.min(tt.max_humidity, et.humidity)) }), O === "set_mode" && q(null, { mode: et.mode }), O === "turn_on" || O === "turn_off" || O === "toggle")) {
      const z = O === "turn_on" || O === "toggle" && ft.state !== "on";
      q(z ? "on" : "off", { action: z ? "idle" : "off" });
    }
    if (j === "vacuum" && (O === "start" && q("cleaning", { rooms: et.rooms || tt.rooms }), O === "pause" && q("paused"), O === "return_to_base" && q("returning", { rooms: [] }), O === "locate" && q(null, { located: Date.now() }), O === "set_rooms" && q(null, { rooms: et.rooms })), j === "valve") {
      const z = O === "open_valve" || O === "toggle" && ft.state !== "open";
      ["open_valve", "close_valve", "toggle"].includes(O) && q(z ? "open" : "closed", tt.current_position != null ? { current_position: z ? 100 : 0 } : {}), O === "set_valve_position" && q(et.position > 0 ? "open" : "closed", { current_position: et.position });
    }
    if (j === "alarm_control_panel") {
      O === "alarm_disarm" && (T = null, q("disarmed", { changed_by: "Matt" }));
      const z = { alarm_arm_home: "home", alarm_arm_away: "away", alarm_arm_night: "night", alarm_arm_vacation: "vacation" }[O];
      z && (T = { mode: z, at: Date.now() }, q("arming", { changed_by: "Matt" }));
    }
    return r(), !0;
  }
  function K(j, { madeUp: O = !0 } = {}) {
    const et = O ? n : {}, ot = (j == null ? void 0 : j.states) || {}, ft = (j == null ? void 0 : j.entities) || {}, tt = (j == null ? void 0 : j.devices) || {}, q = (st) => {
      var xt;
      const ht = ft[st];
      return ht && (ht.area_id || ht.device_id && ((xt = tt[ht.device_id]) == null ? void 0 : xt.area_id)) || null;
    }, z = (st) => {
      const ht = ft[st];
      return ot[st] && ot[st].state !== "unavailable" && !(ht != null && ht.hidden) && !(ht != null && ht.entity_category);
    }, nt = {};
    Object.keys(ot).forEach((st) => {
      const ht = q(st);
      ht && z(st) && (nt[ht] || (nt[ht] = [])).push(st);
    });
    const gt = {};
    Object.keys(ot).forEach((st) => {
      var _t;
      const ht = q(st), xt = ft[st];
      ht && st.startsWith("sensor.") && ot[st].state === "unavailable" && ((_t = ot[st].attributes) == null ? void 0 : _t.device_class) === "temperature" && !(xt != null && xt.hidden) && !(xt != null && xt.entity_category) && (gt[ht] || (gt[ht] = [])).push(st);
    });
    const Dt = { ...ot, ...et }, dt = (st) => {
      var ht, xt;
      return (xt = (ht = Dt[st]) == null ? void 0 : ht.attributes) == null ? void 0 : xt.device_class;
    }, $ = ["door", "window", "garage_door", "opening", "motion", "occupancy", "smoke", "gas"], Wt = Object.keys(ot).filter((st) => st.startsWith("vacuum.") && z(st)), Z = Object.values((j == null ? void 0 : j.areas) || {}).filter((st) => !C0.has(st.area_id)).map((st) => {
      const ht = st.area_id, xt = nt[ht] || [], _t = (Vt) => xt.filter((xe) => xe.startsWith(Vt + ".")), Ut = (Vt) => _t("sensor").filter((xe) => dt(xe) === Vt), ee = (Vt) => Object.keys(et).filter((xe) => i[xe] === ht && Vt(xe)), _e = (Vt, xe) => Vt.length ? Vt : ee(xe), ut = Ut("temperature").length ? Ut("temperature") : (gt[ht] || []).length ? gt[ht] : ee((Vt) => Vt.endsWith(ht + "_temperature")), Br = _e(Ut("humidity"), (Vt) => Vt.endsWith(ht + "_humidity")), Pr = Ut("power").filter((Vt) => /^(W|kW)$/.test(Dt[Vt].attributes.unit_of_measurement || "")), za = _t("binary_sensor").filter((Vt) => dt(Vt) === "moisture"), ba = _e(_t("plant"), (Vt) => Vt.startsWith("plant.")).map((Vt) => ({ id: Vt, readings: ee((xe) => xe.startsWith("sensor." + Vt.split(".")[1] + "_")) })), Ga = [..._t("binary_sensor").filter((Vt) => $.includes(dt(Vt))), ...ee((Vt) => Vt.startsWith("binary_sensor."))];
      return {
        id: ht,
        name: st.name,
        icon: st.icon,
        floor: st.floor_id || null,
        readings: [...ut.slice(0, 1), ...Br.slice(0, 1), ...za],
        power: Pr.length ? Pr.reduce((Vt, xe) => Vt + Number(Dt[xe].state) * (Dt[xe].attributes.unit_of_measurement === "kW" ? 1e3 : 1), 0) : null,
        plugs: _t("switch"),
        lights: _t("light"),
        actions: [
          ..._t("light"),
          ..._e(_t("climate"), (Vt) => Vt.startsWith("climate.")),
          ..._e(_t("cover"), (Vt) => Vt.startsWith("cover.")),
          ..._e(_t("humidifier"), (Vt) => Vt.startsWith("humidifier.")),
          ..._e(_t("valve"), (Vt) => Vt.startsWith("valve.")),
          ..._t("media_player"),
          ..._t("vacuum"),
          ...Wt.length ? [] : ee((Vt) => Vt.startsWith("vacuum.")),
          ..._t("fan"),
          ...ee((Vt) => Vt.startsWith("fan.")),
          ..._t("water_heater"),
          ...ee((Vt) => Vt.startsWith("water_heater."))
        ],
        solar: ee((Vt) => Vt.includes("_solar_")),
        plants: ba,
        openings: Ga,
        alerts: [...za, ...Ga].filter((Vt) => {
          var xe;
          return ((xe = Dt[Vt]) == null ? void 0 : xe.state) === "on";
        })
      };
    }).filter((st) => st.readings.length || st.plugs.length || st.actions.length || st.solar.length || st.plants.length), it = Object.keys(ot).find((st) => /^sensor\..*(p1_meter_power|grid_power)$/.test(st) && ot[st].state !== "unavailable") || null, ct = (st) => Object.keys(ot).filter((ht) => ht.startsWith(st + ".") && z(ht)), wt = ct("alarm_control_panel"), N = Wt.length ? Wt : O ? ["vacuum." + Oe + "robot"] : [];
    return {
      states: Dt,
      rooms: Z,
      grid: it,
      // any device's room, hidden ones too (Maintenance's batteries are mostly diagnostic)
      areaOf: (st) => et[st] ? i[st] : q(st),
      vacuums: N,
      homeVacuums: N.filter((st) => !Z.some((ht) => ht.actions.includes(st))),
      security: {
        alarms: wt.length ? wt : O ? ["alarm_control_panel." + Oe + "house"] : [],
        locks: ct("lock"),
        openings: [...Object.keys(et).filter((st) => st.startsWith("binary_sensor.")), ...O ? ["sensor." + Oe + "doorbell"] : []]
      }
    };
  }
  return { model: K, call: U, stop() {
    clearInterval(F), clearInterval(k);
  } };
}
const Jp = (r) => +r.toFixed(2), Qp = (r) => r * Math.PI / 180, Vi = (r, n, i, l) => [Jp(r + i * Math.cos(Qp(l))), Jp(n + i * Math.sin(Qp(l)))], Un = (r, n, i, l, u) => {
  const [b, m] = Vi(r, n, i, l), [w, T] = Vi(r, n, i, u);
  return `M${b} ${m}A${i} ${i} 0 ${u - l > 180 ? 1 : 0} 1 ${w} ${T}`;
}, da = (r, n, i, l, u, b = "") => `<rect x="${r}" y="${n}" width="${i}" height="${l}" rx="${u}"${b}/>`, ja = (r, n, i, l = "") => `<circle cx="${r}" cy="${n}" r="${i}"${l}/>`, Ba = (r, n = "") => `<path d="${r}"${n}/>`, Gs = (r, n = 2.5) => Ba(r, ` fill="none" stroke="currentColor" stroke-width="${n}" stroke-linecap="round" stroke-linejoin="round"`), hn = (r, n = 1.5) => Ba(r, ` stroke="currentColor" stroke-width="${n}" stroke-linejoin="round"`), un = (r) => r.replace(/\/>$/, ' fill="#000" stroke="none"/>'), D0 = (r, n, i, l = 0) => Array.from({ length: r }, (u, b) => {
  const m = l + 360 / r * b, [w, T] = Vi(12, 12, n, m), [E, _] = Vi(12, 12, i, m);
  return Gs(`M${w} ${T}L${E} ${_}`, 2.2);
}).join(""), E0 = "M12 10.4C10.2 8.6 9.7 5 11.6 3.3C13.6 1.6 17.4 2.6 17.3 5.6C17.2 7.6 15.2 9.6 13.6 10.6Z", B0 = [
  {
    id: "light",
    name: "Light",
    use: "lights, lamps",
    colour: "#ffc107",
    s: Ba("M8.6 15.6A7 7 0 1 1 15.4 15.6V16.6Q15.4 17.6 14.4 17.6H9.6Q8.6 17.6 8.6 16.6Z") + da(9.4, 19.2, 5.2, 2.6, 1.3),
    c: Ba(Un(12, 9.6, 3.6, 180, 270))
  },
  {
    id: "plug",
    name: "Plug",
    use: "switches, sockets",
    colour: "#ffc107",
    s: da(3, 3, 18, 18, 6),
    c: un(da(8.2, 8.8, 2.2, 6.4, 1.1)) + un(da(13.6, 8.8, 2.2, 6.4, 1.1))
  },
  {
    id: "thermostat",
    name: "Thermostat",
    use: "climate, heating",
    colour: "#ff5722",
    s: ja(12, 12, 9.6),
    c: Ba(Un(12, 12, 6.2, 135, 405)) + Ba(`M12 12L${Vi(12, 12, 3.4, 300).join(" ")}`)
  },
  {
    id: "temperature",
    name: "Temperature",
    use: "temperature sensors",
    colour: "#ff5722",
    s: da(9.2, 2.4, 5.6, 14, 2.8) + ja(12, 17.4, 4.4),
    c: Ba("M12 6.4V14")
  },
  {
    id: "humidity",
    name: "Humidity",
    use: "humidity, leaks, water",
    colour: "#2196f3",
    s: hn("M12 3.1C12 3.1 5.2 10.2 5.2 15A6.8 6.8 0 0 0 18.8 15C18.8 10.2 12 3.1 12 3.1Z", 1.2),
    c: Ba(Un(12, 15, 3.6, 90, 180))
  },
  {
    id: "fan",
    name: "Fan",
    use: "fans, ventilation",
    colour: "#03a9f4",
    s: [0, 120, 240].map((r) => Ba(E0, ` transform="rotate(${r} 12 12)"`)).join("") + ja(12, 12, 2.6),
    c: ja(12, 12, 3.6)
  },
  {
    id: "blinds",
    name: "Blinds",
    use: "covers, shades, shutters",
    colour: "#9c27b0",
    s: da(2.5, 2.5, 19, 3, 1.5) + [7, 11, 15, 19].map((r) => da(4, r, 16, 2.5, 1.25)).join(""),
    c: ""
  },
  {
    id: "lock",
    name: "Lock",
    use: "locks",
    colour: "#4caf50",
    s: Gs("M7.6 10.4V7.6A4.4 4.4 0 0 1 16.4 7.6V10.4") + da(4, 10, 16, 11.6, 4.2),
    c: un(ja(12, 14.9, 1.7)) + Ba("M12 15.2V17.9", ' stroke-width="1.9"')
  },
  {
    id: "door",
    name: "Door",
    use: "doors, openings",
    colour: "#ff9800",
    s: da(5, 2.4, 14, 19.2, 3.6),
    c: un(ja(15.2, 12.4, 1.5))
  },
  {
    id: "window",
    name: "Window",
    use: "windows, openings",
    colour: "#ff9800",
    s: da(3, 3, 18, 18, 4.4),
    c: Ba("M12 3V21M3 12H21")
  },
  {
    id: "motion",
    name: "Motion",
    use: "motion, occupancy",
    colour: "#03a9f4",
    s: hn("M7.6 21.2V18.6A4.4 4.4 0 0 1 16.4 18.6V21.2Z", 1.2) + Gs(Un(12, 18.6, 8, 230, 310), 2.4) + Gs(Un(12, 18.6, 12.4, 240, 300), 2.4),
    c: ""
  },
  {
    id: "person",
    name: "Person",
    use: "people, presence",
    colour: "#03a9f4",
    s: ja(12, 7.2, 4.2) + hn("M4.6 20.6A7.4 6.6 0 0 1 19.4 20.6V20.8H4.6Z", 1.4),
    c: ""
  },
  {
    id: "camera",
    name: "Camera",
    use: "cameras, doorbells",
    colour: "#607d8b",
    s: da(2.6, 5.4, 13.4, 8.6, 3.4) + hn("M17.8 8.2L21.4 6.4V13L17.8 11.2Z", 1.4) + da(7.2, 14.6, 2.4, 4.2, 1.2) + da(3.4, 18.6, 10, 2.6, 1.3),
    c: un(ja(6.8, 9.7, 1.4))
  },
  {
    id: "speaker",
    name: "Speaker",
    use: "media players, music",
    colour: "#2196f3",
    s: da(5, 2.4, 14, 19.2, 4.2),
    c: ja(12, 14.6, 3.6) + un(ja(12, 7.4, 1.5))
  },
  {
    id: "tv",
    name: "TV",
    use: "TVs, displays",
    colour: "#2196f3",
    s: da(2.4, 3.6, 19.2, 13.4, 3.4) + da(7.6, 18.8, 8.8, 2.6, 1.3),
    c: Ba(Un(18.2, 7.2, 2.4, 270, 360))
  },
  {
    id: "vacuum",
    name: "Vacuum",
    use: "robot vacuums",
    colour: "#4caf50",
    s: ja(12, 12, 9.6),
    c: Ba("M5.6 8.6H18.4") + ja(12, 14.4, 2.4)
  },
  {
    id: "energy",
    name: "Energy",
    use: "power, energy",
    colour: "#ffc107",
    s: hn("M13.8 2.8L5.6 13.4H11.2L10.2 21.2L18.4 10.6H12.8Z", 1.6),
    c: ""
  },
  {
    id: "sun",
    name: "Sun",
    use: "brightness, solar, weather",
    colour: "#ffc107",
    s: ja(12, 12, 4.4) + D0(8, 7.4, 9.6),
    c: ""
  },
  {
    id: "alarm",
    name: "Alarm",
    use: "security, alarm panels",
    colour: "#607d8b",
    s: hn("M12 2.8L19.4 5.6V11C19.4 15.8 16.2 19.6 12 21.2C7.8 19.6 4.6 15.8 4.6 11V5.6Z", 1.4),
    c: Ba("M8.6 11.8L11 14.2L15.4 9.6")
  },
  {
    id: "home",
    name: "Home",
    use: "home, areas",
    colour: "#03a9f4",
    s: hn("M3.6 10.6L12 3.4L20.4 10.6V18.8A2.6 2.6 0 0 1 17.8 21.4H6.2A2.6 2.6 0 0 1 3.6 18.8Z", 1.4),
    c: un(da(9.8, 14.2, 4.4, 10, 2.2))
  }
];
let P0 = 0;
function R0(r, n = 24, i = `hc${++P0}`) {
  const l = r.c ? `<defs><mask id="${i}" maskUnits="userSpaceOnUse" x="-2" y="-2" width="28" height="28"><rect x="-2" y="-2" width="28" height="28" fill="#fff"/><g fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${r.c.replace(/currentColor/g, "#fff")}</g></mask></defs>` : "";
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="${n}" height="${n}" aria-hidden="true">${l}<g fill="currentColor"${r.c ? ` mask="url(#${i})"` : ""}>${r.s}</g>${r.t ? `<g fill="currentColor">${r.t}</g>` : ""}</svg>`;
}
const so = {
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
}, Pi = (r) => r < 0 ? 0 : r > 1 ? 1 : r, Kc = (r) => {
  const n = String(r || "#000000").trim().replace("#", ""), i = n.length === 3 ? n.split("").map((l) => l + l).join("") : n;
  return [0, 2, 4].map((l) => parseInt(i.slice(l, l + 2), 16) || 0);
}, H0 = (r) => "#" + r.map((n) => Math.round(Math.max(0, Math.min(255, n))).toString(16).padStart(2, "0")).join(""), th = {}, no = (r, n, i) => {
  const l = r + n + i;
  return th[l] || (th[l] = H0(Kc(r).map((u, b) => u + (Kc(n)[b] - u) * i)));
}, eh = {}, kc = (r) => eh[r] || (eh[r] = Kc(r));
function hu(r, n) {
  const i = String(r || "");
  return (i === "sunny" || i === "clear-night" ? "clear" : i === "partlycloudy" ? "partly" : i === "fog" ? "fog" : i === "lightning" || i === "lightning-rainy" ? "storm" : i === "snowy" || i === "snowy-rainy" ? "snow" : i === "rainy" || i === "pouring" || i === "hail" ? "rain" : "cloudy") + "/" + (i === "clear-night" || n ? "night" : "day");
}
function O0(r) {
  const n = { clear: [r.skyClearDay, r.skyClearNight], cloudy: [r.skyCloudyDay, r.skyCloudyNight], rain: [r.skyRainDay, r.skyRainNight], snow: [r.skySnowDay, r.skySnowNight], fog: [r.skyFogDay, r.skyFogNight] };
  return n.partly = [no(n.clear[0], n.cloudy[0], 0.12), no(n.clear[1], n.cloudy[1], 0.12)], n.storm = [no(n.rain[0], "#000000", 0.22), no(n.rain[1], "#000000", 0.22)], n;
}
const Xc = [[61, 29, 4.4], [73, 16, 2.9], [79, 57, 3.3], [21, 77, 2.5], [13, 20, 2.3]], Jc = [[29.35, 60.65], [43.04, 60.65], [56.74, 60.65]], Qc = [[30, 64], [44, 61], [58, 64], [37, 74], [51, 74]];
function N0(r, n = so) {
  const i = { ...so, ...n }, l = O0(i), u = String(r).split("/"), b = l[u[0]] ? u[0] : "clear", m = u[1] === "night", w = l[b][m ? 1 : 0], T = {
    night: m,
    clearness: b === "clear" ? 1 : b === "partly" ? 0.7 : 0.25,
    sky: w,
    skyStops: [w],
    skyT: 0,
    sun: { x: 45, y: m ? 134 : 45, r: 33.26, o: 0 },
    moon: { x: 45, y: m ? 45 : 134, d: 64, o: 0 },
    cloud: { x: 134, y: 52.83, w: 58.7, o: 0, f: m ? 1 : 0 },
    stars: Xc.map(() => ({ o: 0 })),
    rain: Jc.map(() => ({ o: 0, dy: -16 })),
    snow: Qc.map(() => ({ o: 0, dy: -16 })),
    bolt: { o: 0, dy: -10 }
  }, E = (_) => Xc.map(() => ({ o: _ }));
  return b === "clear" ? m ? (T.moon.o = 1, T.stars = E(1)) : T.sun.o = 1 : b === "partly" ? (T.cloud = { x: 52.83, y: 52.83, w: 58.7, o: 1, f: m ? 1 : 0 }, m ? (T.moon = { x: 34, y: 33, d: 48, o: 1 }, T.stars = E(0.7)) : T.sun = { x: 35.22, y: 33.26, r: 23.48, o: 1 }) : b === "cloudy" || b === "fog" ? (T.cloud = { x: 45, y: 42.99, w: 66.52, o: 1, f: m ? 1 : 0 }, m ? T.moon = { x: 40, y: 36, d: 40, o: 0 } : T.sun = { x: 40, y: 36, r: 20, o: 0 }) : (T.cloud = { x: 45, y: 33.26, w: 58.7, o: 1, f: 1 }, m ? T.moon = { x: 38, y: 28, d: 36, o: 0 } : T.sun = { x: 38, y: 28, r: 18, o: 0 }, b === "snow" ? T.snow = Qc.map(() => ({ o: 1, dy: 0 })) : T.rain = Jc.map((_, D) => ({ o: b === "storm" && D === 1 ? 0 : 1, dy: 0 })), b === "storm" && (T.bolt = { o: 1, dy: 0 })), T;
}
const I0 = [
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
], fn = (r, n) => (I0[(n & 7) * 8 + (r & 7)] + 0.5) / 64, F0 = 0, uu = 1, fu = 2, mu = 3, gu = 4, Oo = 5, Ks = 6, Jn = 7, bu = 8, ah = (r, n) => n <= 0.6665 && ((r - 0.5) * (r - 0.5) + (n - 0.2877) * (n - 0.2877) <= 0.0824 || (r - 0.25) * (r - 0.25) + (n - 0.416) * (n - 0.416) <= 0.0625 || (r - 0.791) * (r - 0.791) + (n - 0.458) * (n - 0.458) <= 0.0437 || r >= 0.25 && r <= 0.791 && n >= 0.416), W0 = ["...##", "..##.", ".##..", "#####", "..##.", ".##..", ".#..."], q0 = [[7, 0], [0, 13], [5, 13], [2, 24], [11, 9], [6, 9], [9, 0]].map((r) => [r[0] * 13 / 11, r[1] * 28 / 24]), V0 = (r, n, i) => {
  let l = !1;
  for (let u = 0, b = r.length - 1; u < r.length; b = u++) {
    const m = r[u], w = r[b];
    m[1] > i != w[1] > i && n < (w[0] - m[0]) * (i - m[1]) / (w[1] - m[1]) + m[0] && (l = !l);
  }
  return l;
};
function j0(r, { size: n = 90, px: i = 2, oneBit: l = !1, colors: u = so, ink: b = "#26221e", paper: m = "#fbf9f6", clock: w = 0, idle: T = !1 } = {}) {
  const E = { ...so, ...u }, _ = Math.sin, D = Math.PI * 2, F = Math.max(6, Math.round(n / i)), k = F / 90, U = T ? Math.floor(w / 100) * 100 : 0, K = T ? _(D * U / 3600) : 0, j = T ? 1.8 * _(D * U / 6400) : 0, O = T ? 0.9 * _(D * U / 4100) : 0, et = T ? 0.8 * _(D * U / 5200) : 0, ot = U / 3400 % 1, ft = T && r.bolt.o > 0.5 && (ot < 0.04 || ot > 0.08 && ot < 0.11), tt = new Array(F * F), q = new Uint8Array(F * F), z = (Z, it, ct, wt, N) => {
    ct == null || Z < 0 || it < 0 || Z >= F || it >= F || (wt >= 1 || wt > fn(Z + 5, it + 3)) && (tt[it * F + Z] = ct, q[it * F + Z] = N);
  }, nt = (Z, it, ct, wt) => {
    for (let N = Math.max(0, Math.floor(it - ct) - 1); N <= Math.min(F - 1, it + ct + 1); N++) for (let st = Math.max(0, Math.floor(Z - ct) - 1); st <= Math.min(F - 1, Z + ct + 1); st++) wt(st, N, st + 0.5 - Z, N + 0.5 - it);
  }, gt = r.skyStops || [r.sky], Dt = r.skyT || 0;
  for (let Z = 0; Z < F; Z++) {
    const it = r.night ? Pi(1 - (Z + 0.5) / (F * 0.7)) * 0.85 : Pi(((Z + 0.5) / F - 0.35) / 0.65) * 0.85;
    for (let ct = 0; ct < F; ct++) {
      let wt = gt[0];
      if (gt.length > 1) {
        const N = Dt * (gt.length - 1), st = Math.min(gt.length - 2, Math.floor(N));
        wt = N - st > fn(ct, Z) ? gt[st + 1] : gt[st];
      }
      it > fn(ct + 2, Z + 5) && (wt = r.night ? no(wt, "#000000", 0.28) : no(wt, "#ffffff", 0.2)), tt[Z * F + ct] = ft ? no(wt, "#ffffff", 0.25) : wt;
    }
  }
  if (r.sun.o > 0.01) {
    const Z = r.sun.x * k, it = r.sun.y * k, ct = Math.max(1, r.sun.r * k);
    if (T) {
      const wt = ct * (1.45 + 0.06 * K), N = no(E.sun, "#ffffff", 0.55);
      if (nt(Z, it, wt, (st, ht, xt, _t) => {
        const Ut = Math.sqrt(xt * xt + _t * _t);
        Ut > ct && Ut < wt && z(st, ht, N, 0.26 * (1 - (Ut - ct) / (wt - ct)) * r.sun.o, F0);
      }), r.sun.o > 0.5) {
        const st = Math.floor(U / 500) % 2, ht = Math.max(1, ct * 0.22);
        for (let xt = 0; xt < 8; xt++) if (xt % 2 === st) for (let _t = ct + 1.5; _t < ct + 1.5 + ht; _t += 0.7) z(Math.floor(Z + Math.cos(xt * Math.PI / 4) * _t), Math.floor(it + Math.sin(xt * Math.PI / 4) * _t), E.sun, r.sun.o, bu);
      }
    }
    nt(Z, it, ct, (wt, N, st, ht) => {
      if (st * st + ht * ht > ct * ct) return;
      const xt = ((st * 0.643 + ht * 0.766) / ct + 1) / 2;
      z(wt, N, Pi((xt - 0.62) / 0.38) > fn(wt, N) ? E.sunEdge : E.sun, r.sun.o, uu);
    });
  }
  if (Xc.forEach((Z, it) => {
    const ct = r.stars[it].o;
    if (ct < 0.01) return;
    const wt = Math.floor(Z[0] * k), N = Math.floor(Z[1] * k), st = T ? (Math.floor(U / 300) + it * 3) % 6 : 0;
    if (st === 5) return;
    const ht = Math.round(Z[2] * k * (st === 4 ? 0.3 : st < 2 ? 1 : 0.6));
    z(wt, N, E.star, ct, Jn);
    for (let xt = 1; xt <= ht; xt++) {
      const _t = xt === ht && ht > 1 ? no(E.star, r.sky, 0.5) : E.star;
      z(wt - xt, N, _t, ct, Jn), z(wt + xt, N, _t, ct, Jn), z(wt, N - xt, _t, ct, Jn), z(wt, N + xt, _t, ct, Jn);
    }
  }), r.moon.o > 0.01) {
    const Z = Math.max(1.5, r.moon.d * k * 0.37), it = r.moon.x * k, ct = r.moon.y * k + (T && et > 0.4 ? -1 : 0), wt = it + 0.547 * Z, N = ct - 0.503 * Z, st = 0.82 * Z, ht = no(E.moon, "#ffffff", 0.6);
    nt(it, ct, Z, (xt, _t, Ut, ee) => {
      if (Ut * Ut + ee * ee > Z * Z) return;
      const _e = xt + 0.5 - wt, ut = _t + 0.5 - N;
      _e * _e + ut * ut <= st * st || z(xt, _t, Pi((ee + Z) / (2 * Z) * 1.1 - 0.1) > fn(xt, _t) ? E.moon : ht, r.moon.o, fu);
    });
  }
  const dt = Math.max(2, Math.round(15.65 * k)), $ = Math.max(1, Math.round(5.87 * k * 0.5));
  Jc.forEach((Z, it) => {
    const ct = r.rain[it];
    let wt = ct.dy, N = ct.o;
    if (N < 0.01) return;
    if (T) {
      const xt = (U / 950 + it / 3) % 1;
      wt += -5 + xt * 14, N *= xt < 0.18 ? xt / 0.18 : xt > 0.72 ? (1 - xt) / 0.28 : 1;
    }
    const st = (Z[0] + 3 + j) * k, ht = (Z[1] + wt) * k;
    for (let xt = 0; xt < dt; xt++) for (let _t = 0; _t < $; _t++) z(Math.floor(st - 0.208 * xt) + _t, Math.floor(ht) + xt, E.rain, N, gu);
  });
  const Wt = Math.max(0, Math.round(7.34 * k / 2.6));
  if (Qc.forEach((Z, it) => {
    const ct = r.snow[it];
    let wt = ct.dy, N = 0, st = ct.o;
    if (st < 0.01) return;
    if (T) {
      const _t = (U / 3200 + it / 5) % 1;
      wt += -6 + _t * 14, N = 1.5 * _(D * (_t * 1.5 + it / 5)), st *= _t < 0.2 ? _t / 0.2 : _t > 0.75 ? (1 - _t) / 0.25 : 1;
    }
    const ht = Math.floor((Z[0] + 3.67 + N + j) * k), xt = Math.floor((Z[1] + 3.67 + wt) * k);
    z(ht, xt, E.snow, st, Oo);
    for (let _t = 1; _t <= Wt; _t++)
      z(ht - _t, xt, E.snow, st, Oo), z(ht + _t, xt, E.snow, st, Oo), z(ht, xt - _t, E.snow, st, Oo), z(ht, xt + _t, E.snow, st, Oo), Wt > 1 && _t < Wt && (z(ht - _t, xt - _t, E.snow, st, Oo), z(ht + _t, xt - _t, E.snow, st, Oo), z(ht - _t, xt + _t, E.snow, st, Oo), z(ht + _t, xt + _t, E.snow, st, Oo));
  }), r.bolt.o > 0.01)
    if (F >= 30) {
      const Z = 39 + j, it = 50 + r.bolt.dy;
      for (let ct = Math.floor(it * k); ct <= (it + 28) * k; ct++) for (let wt = Math.floor(Z * k); wt <= (Z + 13) * k; wt++)
        V0(q0, (wt + 0.5) / k - Z, (ct + 0.5) / k - it) && z(wt, ct, E.sun, r.bolt.o, Ks);
    } else {
      const Z = F / 18, it = 7, ct = 10 + Math.round(r.bolt.dy * 0.2);
      W0.forEach((wt, N) => wt.split("").forEach((st, ht) => {
        if (st !== "#") return;
        const xt = Math.floor((it + ht) * Z), _t = Math.floor((ct + N) * Z);
        for (let Ut = _t; Ut < Math.max(_t + 1, Math.floor((ct + N + 1) * Z)); Ut++) for (let ee = xt; ee < Math.max(xt + 1, Math.floor((it + ht + 1) * Z)); ee++) z(ee, Ut, E.sun, r.bolt.o, Ks);
      }));
    }
  if (r.cloud.o > 0.01) {
    const Z = Math.max(3, r.cloud.w * k), it = Z * 0.6665, ct = (r.cloud.x + j) * k - Z / 2, wt = (r.cloud.y + O) * k - it / 2, N = no(E.cloudDay, E.cloudNight, Math.round(r.cloud.f * 4) / 4), st = no(N, "#000000", 0.16);
    for (let ht = Math.max(0, Math.floor(wt) - 1); ht <= Math.min(F - 1, wt + it + 1); ht++) for (let xt = Math.max(0, Math.floor(ct) - 1); xt <= Math.min(F - 1, ct + Z + 1); xt++) {
      const _t = (xt + 0.5 - ct) / Z, Ut = (ht + 0.5 - wt) / Z;
      ah(_t, Ut) && z(xt, ht, !ah(_t, Ut + 1 / Z) || Pi((Ut - 0.42) / 0.25) * 0.8 > fn(xt, ht) ? st : N, r.cloud.o, mu);
    }
  }
  return z0(tt, q, F, F, { oneBit: l, ink: b, paper: m, snowInk: !r.night });
}
function z0(r, n, i, l, { oneBit: u, ink: b, paper: m, snowInk: w }) {
  const T = new Uint8ClampedArray(i * l * 4), E = kc(b), _ = kc(m);
  for (let D = 0; D < l; D++) for (let F = 0; F < i; F++) {
    const k = D * i + F, U = n[k];
    if (r[k] == null) continue;
    let K = kc(r[k]);
    if (u) {
      let j;
      U === gu || U === bu ? j = !0 : U === Oo ? j = w : U === Jn || U === Ks ? j = !1 : j = Math.round((0.2126 * K[0] + 0.7152 * K[1] + 0.0722 * K[2]) / 255 * 4) / 4 <= fn(F, D), (U === uu || U === fu || U === mu || U === Ks) && (F > 0 && n[k - 1] !== U || F < i - 1 && n[k + 1] !== U || D > 0 && n[k - i] !== U || D < l - 1 && n[k + i] !== U) && (j = !0), K = j ? E : _;
    }
    T[k * 4] = K[0], T[k * 4 + 1] = K[1], T[k * 4 + 2] = K[2], T[k * 4 + 3] = 255;
  }
  return { w: i, h: l, data: T };
}
const cr = (r) => r < 0 ? 0 : r > 1 ? 1 : r, td = (r) => {
  const n = String(r || "#000000").trim().replace("#", ""), i = n.length === 3 ? n.split("").map((l) => l + l).join("") : n;
  return [0, 2, 4].map((l) => parseInt(i.slice(l, l + 2), 16) || 0);
}, G0 = (r) => "#" + r.map((n) => Math.round(Math.max(0, Math.min(255, n))).toString(16).padStart(2, "0")).join(""), oh = {}, io = (r, n, i) => {
  const l = r + n + i;
  return oh[l] || (oh[l] = G0(td(r).map((u, b) => u + (td(n)[b] - u) * i)));
}, rh = {}, $s = (r) => rh[r] || (rh[r] = td(r));
function $0(r) {
  const n = { clear: [r.skyClearDay, r.skyClearNight], cloudy: [r.skyCloudyDay, r.skyCloudyNight], rain: [r.skyRainDay, r.skyRainNight], snow: [r.skySnowDay, r.skySnowNight], fog: [r.skyFogDay, r.skyFogNight] };
  return n.partly = [io(n.clear[0], n.cloudy[0], 0.12), io(n.clear[1], n.cloudy[1], 0.12)], n.storm = [io(n.rain[0], "#000000", 0.22), io(n.rain[1], "#000000", 0.22)], n;
}
const U0 = [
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
], sr = (r, n) => (U0[(n & 7) * 8 + (r & 7)] + 0.5) / 64, vu = 1, wu = 2, yu = 3, xu = 4, Qn = 5, Xs = 6, ed = 7, Mu = 8, nh = (r, n) => n <= 0.6665 && ((r - 0.5) * (r - 0.5) + (n - 0.2877) * (n - 0.2877) <= 0.0824 || (r - 0.25) * (r - 0.25) + (n - 0.416) * (n - 0.416) <= 0.0625 || (r - 0.791) * (r - 0.791) + (n - 0.458) * (n - 0.458) <= 0.0437 || r >= 0.25 && r <= 0.791 && n >= 0.416), Y0 = (r, n, i) => {
  let l = !1;
  for (let u = 0, b = r.length - 1; u < r.length; b = u++) {
    const m = r[u], w = r[b];
    m[1] > i != w[1] > i && n < (w[0] - m[0]) * (i - m[1]) / (w[1] - m[1]) + m[0] && (l = !l);
  }
  return l;
};
function Z0(r, n, i, l, { oneBit: u, ink: b, paper: m, snowInk: w }) {
  const T = new Uint8ClampedArray(i * l * 4), E = $s(b), _ = $s(m);
  for (let D = 0; D < l; D++) for (let F = 0; F < i; F++) {
    const k = D * i + F, U = n[k];
    if (r[k] == null) continue;
    let K = $s(r[k]);
    if (u) {
      let j;
      U === xu || U === Mu ? j = !0 : U === Qn ? j = w : U === ed || U === Xs ? j = !1 : j = Math.round((0.2126 * K[0] + 0.7152 * K[1] + 0.0722 * K[2]) / 255 * 4) / 4 <= sr(F, D), (U === vu || U === wu || U === yu || U === Xs) && (F > 0 && n[k - 1] !== U || F < i - 1 && n[k + 1] !== U || D > 0 && n[k - i] !== U || D < l - 1 && n[k + i] !== U) && (j = !0), K = j ? E : _;
    }
    T[k * 4] = K[0], T[k * 4 + 1] = K[1], T[k * 4 + 2] = K[2], T[k * 4 + 3] = 255;
  }
  return { w: i, h: l, data: T };
}
const K0 = { clear: 0, partly: 0.35, cloudy: 0.85, fog: 0.9, rain: 1, storm: 1, snow: 0.9 }, X0 = (r) => hu(r, !1).split("/")[0], Sc = (r) => () => {
  r |= 0, r = r + 1831565813 | 0;
  let n = Math.imul(r ^ r >>> 15, 1 | r);
  return n = n + Math.imul(n ^ n >>> 7, 61 | n) ^ n, ((n ^ n >>> 14) >>> 0) / 4294967296;
}, J0 = "M41.0875 21.224C40.4398 17.9648 38.6815 15.0313 36.1125 12.9237C33.5435 10.816 30.3229 9.66488 27 9.66651C21.4608 9.66651 16.65 12.8098 14.2542 17.3907C11.4355 17.6995 8.83007 19.0382 6.93769 21.1499C5.0453 23.2616 3.99919 25.9976 4 28.8332C4 31.8832 5.2116 34.8082 7.36827 36.9649C9.52494 39.1216 12.45 40.3332 15.5 40.3332H40.4167C41.6752 40.3332 42.9213 40.0853 44.084 39.6037C45.2468 39.1221 46.3032 38.4162 47.1931 37.5263C48.083 36.6364 48.7889 35.5799 49.2705 34.4172C49.7521 33.2545 50 32.0083 50 30.7498C50 25.6898 46.0708 21.5882 41.0875 21.224Z", Q0 = "M21.0459 6.11182C19.2847 8.44583 18.2402 11.3513 18.2402 14.5005C18.2405 22.199 24.4811 28.4398 32.1797 28.4399C34.9446 28.4399 37.5211 27.634 39.6885 26.2456C38.1734 34.0818 31.2788 40.0005 23 40.0005C13.6113 40.0005 6.00026 32.3891 6 23.0005C6 14.2725 12.5775 7.08102 21.0459 6.11182Z", t1 = "M0 -1L0.2687 -0.2687L1 0L0.2687 0.2687L0 1L-0.2687 0.2687L-1 0L-0.2687 -0.2687Z", e1 = "M7 0L0 13L5 13L2 24L11 9L6 9L9 0Z", a1 = [[7, 0], [0, 13], [5, 13], [2, 24], [11, 9], [6, 9], [9, 0]], o1 = [".##", "##.", ".#.", "#.."];
function ku(r, { width: n, height: i, colors: l, wave: u = 0.38, soft: b = 6, glow: m = 0.6, columns: w = 6 }) {
  const T = { ...so, dawn: "#e5a77e", ...l }, E = $0(T), _ = n, D = i, F = _ / w, k = F / 2, U = Math.PI * 2, K = r.length ? r : [{ cond: "cloudy", night: !1 }], j = [...Array(w * 2)].map((ft, tt) => {
    const q = K[Math.min(tt, K.length - 1)], z = X0(q.cond), nt = tt % 2 === 1;
    return { cond: q.cond, k: z, night: nt, sky: E[z][nt ? 1 : 0], cover: K0[z] };
  }), O = (ft) => D * (0.5 - u * Math.cos(U * (ft / F - 0.25)));
  return { C: T, S: j, W: _, H: D, cw: F, sw: k, TAU: U, yb: O, side: (ft, tt, q) => {
    const z = (ft ? O(tt) - q : q - O(tt)) / Math.max(3, b * 1.4) + 0.5;
    return z <= 0 ? 0 : z >= 1 ? 1 : z;
  }, glowAt: (ft) => {
    const tt = ((ft / F - 0.25) % 1 + 1) % 1, q = Math.max(0, Math.min(w - 1, Math.round(ft / F - 0.25))), z = Math.max(0, Math.min(w - 1, Math.round(ft / F - 0.75))), nt = 1 - (j[2 * q].cover + j[2 * z + 1].cover) / 2, gt = Math.sin(Math.PI * Math.min(1, Math.max(0, O(ft) / D)));
    return { c: tt < 0.5 ? T.dusk : T.dawn, a: m * (0.2 + 0.8 * nt) * gt * gt };
  }, soft: b, tw: F * 0.3, sy: D / 90 };
}
function Su(r, { clock: n = 0, ambient: i = !1, seed: l = 1 }) {
  const { S: u, sw: b, side: m, C: w, TAU: T, sy: E, H: _ } = r, D = n, F = { stars: [], suns: [], moons: [], clouds: [], drops: [], flakes: [], fogs: [], bolts: [] };
  u.forEach((K, j) => {
    const O = Sc(l * 977 + j * 131 + 7), et = (j + 0.5) * b, ot = K.night ? { clear: 9, partly: 5, cloudy: 2, fog: 0, rain: 0, storm: 0, snow: 1 }[K.k] : 0;
    for (let ft = 0; ft < ot; ft++) {
      const tt = et + (O() - 0.5) * b * 1.6, q = (6 + O() * 76) * E, z = O() < 0.35, nt = 1.8 + O() * 1.6, gt = m(!0, tt, q) * (z ? 0.95 : 0.7) * (i ? 0.6 + 0.4 * Math.sin(T * D / 2600 + ft * 1.7 + j) : 1);
      gt >= 0.03 && F.stars.push({ x: tt, y: q, big: z, size: nt, o: gt });
    }
    if (!K.night && (K.k === "clear" || K.k === "partly")) {
      const ft = et + (O() - 0.5) * b * 0.3, tt = Math.min(15, b * 0.29);
      F.suns.push({ x: ft, y: 32 * E, rad: tt, halo: tt * 2.8 * (i ? 1 + 0.07 * Math.sin(T * D / 3600 + j) : 1) });
    }
    if (K.night && (K.k === "clear" || K.k === "partly")) {
      const ft = Math.min(0.78, b * 0.55 / 34), tt = et - 23 * ft + (O() - 0.5) * b * 0.2;
      F.moons.push({ x: tt + 23 * ft, y: (4 + (i ? 0.8 * Math.sin(T * D / 5200 + j) : 0)) * E + 23 * ft, d: 46 * ft });
    }
  });
  const k = Math.max(56, Math.min(100, _ * 0.45)), U = Math.max(1, b / (k * 2.4));
  return u.forEach((K, j) => {
    const O = { clear: 0, partly: 1, cloudy: 3, fog: 0, rain: 3, storm: 3, snow: 2 }[K.k];
    if (!O) return;
    const et = K.k === "partly" ? 1 : Math.round(O * U), ot = Sc(l * 577 + j * 71 + 3), ft = (j + 0.5) * b, tt = K.k === "rain" || K.k === "storm" || K.night ? w.cloudNight : w.cloudDay, q = K.night ? 0.82 : K.k === "storm" ? 0.75 : 1;
    for (let z = 0; z < et; z++) {
      const nt = k / 46 * (K.k === "partly" ? 1 : 0.8 + ot() * 0.4), gt = ft + (K.k === "partly" ? b * 0.12 : ((z + 0.5) / et - 0.5) * b * 0.95 + (ot() - 0.5) * b * 0.5 / et), Dt = (K.k === "partly" ? 40 : 6 + ot() * 26) * E, dt = i ? 2.5 * Math.sin(T * D / 9e3 + j * 1.3 + z * 2.1) : 0, $ = i ? 0.9 * Math.sin(T * D / 6100 + j + z) : 0;
      F.clouds.push({ x: gt - 23 * nt + dt, y: Dt - 15.33 * nt + $, w: 46 * nt, h: 30.66 * nt, fill: tt, o: q * (et > 1 && z === 0 ? 0.85 : 1) });
    }
  }), u.forEach((K, j) => {
    const O = Sc(l * 313 + j * 29 + 11), et = (j + 0.5) * b, ot = K.cond === "pouring" ? 16 : K.cond === "rainy" || K.cond === "hail" ? 9 : K.cond === "lightning-rainy" ? 12 : K.cond === "snowy-rainy" ? 5 : 0;
    for (let tt = 0; tt < ot; tt++) {
      let q = et + (O() - 0.5) * b * 1.05, z = 44 + O() * 36, nt = 1;
      if (i) {
        const Dt = ((z - 44 + D * 0.04) % 36 + 36) % 36;
        q -= 0.21 * (Dt - (z - 44)), z = 44 + Dt, nt = Math.min(1, Dt / 6, (36 - Dt) / 6);
      }
      z *= E;
      const gt = m(K.night, q, z) * nt;
      gt >= 0.05 && F.drops.push({ x: q, y: z, o: gt });
    }
    const ft = K.cond === "snowy" ? 11 : K.cond === "snowy-rainy" ? 6 : 0;
    for (let tt = 0; tt < ft; tt++) {
      let q = et + (O() - 0.5) * b * 1.05, z = 40 + O() * 44, nt = 1;
      if (i) {
        const Dt = ((z - 40 + D * 9e-3) % 44 + 44) % 44;
        z = 40 + Dt, q += 1.6 * Math.sin(T * D / 2800 + tt * 1.9 + j), nt = Math.min(1, Dt / 6, (44 - Dt) / 6);
      }
      z *= E;
      const gt = m(K.night, q, z) * nt;
      gt >= 0.05 && F.flakes.push({ x: q, y: z, o: gt });
    }
    if (K.k === "fog") {
      const tt = K.night ? "#c8ccd6" : "#ffffff", q = K.night ? 0.28 : 0.62, z = i ? 4 * Math.sin(T * D / 8e3 + j) : 0;
      for (let nt = 0; nt < 4; nt++) F.fogs.push({ x: et - b * 0.75 + nt % 2 * b * 0.18 + (nt % 2 ? z : -z), y: (30 + nt * 13) * E, w: b * 1.3, c: tt, a: q });
    }
    if (K.k === "storm") {
      const tt = (D / 3400 + j * 0.37) % 1;
      F.bolts.push({ x: et + (O() - 0.5) * b * 0.3 - 5, y: 36 * E, o: i && !(tt < 0.05 || tt > 0.09 && tt < 0.12) ? 0.8 : 1 });
    }
  }), F;
}
function r1(r, n, i, l, u, b, m, w) {
  const { S: T, C: E, cw: _, yb: D, glowAt: F, soft: k, tw: U, sy: K } = r, j = new Array(i * l), O = new Uint8Array(i * l), et = new Uint8Array(i * l), ot = (Z, it, ct, wt, N) => {
    ct == null || Z < 0 || it < 0 || Z >= i || it >= l || (wt >= 1 || wt > sr(Z + 5, it + 3)) && (j[it * i + Z] = ct, O[it * i + Z] = N);
  }, ft = (Z, it, ct, wt) => {
    for (let N = Math.max(0, Math.floor(it - ct) - 1); N <= Math.min(l - 1, it + ct + 1); N++) for (let st = Math.max(0, Math.floor(Z - ct) - 1); st <= Math.min(i - 1, Z + ct + 1); st++) wt(st, N, st + 0.5 - Z, N + 0.5 - it);
  }, tt = (Z, it, ct) => {
    for (let N = 0; N < Z.length - 1; N++) {
      const st = (N + it) * _;
      if (ct < st - U / 2) return [Z[N], Z[N], 0];
      if (ct <= st + U / 2) return [Z[N], Z[N + 1], (ct - st + U / 2) / U];
    }
    const wt = Z[Z.length - 1];
    return [wt, wt, 0];
  }, q = T.filter((Z) => !Z.night).map((Z) => Z.sky), z = T.filter((Z) => Z.night).map((Z) => Z.sky), nt = k / b, gt = 16 * K / b;
  for (let Z = 0; Z < i; Z++) {
    const it = (Z + 0.5) * u, ct = D(it) / b, wt = tt(q, 0.75, it), N = tt(z, 1.25, it), st = F(it);
    for (let ht = 0; ht < l; ht++) {
      const xt = sr(Z, ht), _t = ht + 0.5 - ct, Ut = (nt > 0.01 ? cr(0.5 + _t / nt) : _t > 0 ? 1 : 0) > xt;
      let ee = Ut ? wt[2] > xt ? wt[1] : wt[0] : N[2] > xt ? N[1] : N[0];
      (Ut ? cr(((ht + 0.5) / l - 0.45) / 0.55) * 0.7 : cr(1 - (ht + 0.5) / (l * 0.55)) * 0.7) > sr(Z + 2, ht + 5) && (ee = Ut ? io(ee, "#ffffff", 0.18) : io(ee, "#000000", 0.25)), Ut && _t >= 0 && _t < gt && st.a * 1.3 * (1 - _t / gt) > sr(Z + 6, ht + 1) && (ee = st.c), j[ht * i + Z] = ee, et[ht * i + Z] = Ut ? 0 : 1;
    }
  }
  const Dt = io(E.sun, "#ffffff", 0.55), dt = io(E.moon, "#ffffff", 0.6);
  n.stars.forEach((Z) => {
    const it = Math.floor(Z.x / u), ct = Math.floor(Z.y / b);
    if (it < 0 || ct < 0 || it >= i || ct >= l || !et[ct * i + it] || Z.o < 0.15) return;
    const wt = Z.o > 0.45 ? E.star : io(E.star, j[ct * i + it], 0.5), N = Z.big && Z.o > 0.6 ? Math.floor(Z.size / u) : 0;
    ot(it, ct, wt, 1, ed);
    for (let st = 1; st <= N; st++) [[it - st, ct], [it + st, ct], [it, ct - st], [it, ct + st]].forEach((ht) => {
      ht[0] >= 0 && ht[1] >= 0 && ht[0] < i && ht[1] < l && et[ht[1] * i + ht[0]] && ot(ht[0], ht[1], wt, 1, ed);
    });
  }), n.suns.forEach((Z) => {
    const it = Math.max(1.5, Z.rad / u), ct = Z.x / u, wt = Z.y / b, N = Z.halo / u * 0.85;
    if (ft(ct, wt, N, (st, ht, xt, _t) => {
      const Ut = Math.sqrt(xt * xt + _t * _t);
      Ut > it && Ut < N && !et[ht * i + st] && ot(st, ht, Dt, 0.3 * (1 - (Ut - it) / (N - it)), 0);
    }), w) {
      const st = Math.floor(m / 500) % 2, ht = Math.max(1, it * 0.3);
      for (let xt = 0; xt < 8; xt++) if (xt % 2 === st) for (let _t = it + 1.2; _t < it + 1.2 + ht; _t += 0.7) ot(Math.floor(ct + Math.cos(xt * Math.PI / 4) * _t), Math.floor(wt + Math.sin(xt * Math.PI / 4) * _t), E.sun, 1, Mu);
    }
    ft(ct, wt, it, (st, ht, xt, _t) => {
      xt * xt + _t * _t <= it * it && ot(st, ht, cr(((_t / it + 1) / 2 - 0.6) / 0.4) > sr(st, ht) ? E.sunEdge : E.sun, 1, vu);
    });
  }), n.moons.forEach((Z) => {
    const it = Math.max(1.5, Z.d * 0.37 / u), ct = Z.x / u, wt = Z.y / b, N = ct + 0.547 * it, st = wt - 0.503 * it, ht = 0.82 * it;
    ft(ct, wt, it, (xt, _t, Ut, ee) => {
      if (Ut * Ut + ee * ee > it * it) return;
      const _e = xt + 0.5 - N, ut = _t + 0.5 - st;
      _e * _e + ut * ut > ht * ht && ot(xt, _t, cr((ee + it) / (2 * it) * 1.1 - 0.1) > sr(xt, _t) ? E.moon : dt, 1, wu);
    });
  }), n.clouds.forEach((Z) => {
    const it = Math.max(3, Z.w / u), ct = it * 0.6665, wt = Z.x / u, N = Z.y / b, st = io(Z.fill, "#000000", 0.16);
    for (let ht = Math.max(0, Math.floor(N) - 1); ht <= Math.min(l - 1, N + ct + 1); ht++) for (let xt = Math.max(0, Math.floor(wt) - 1); xt <= Math.min(i - 1, wt + it + 1); xt++) {
      const _t = (xt + 0.5 - wt) / it, Ut = (ht + 0.5 - N) / it;
      nh(_t, Ut) && ot(xt, ht, !nh(_t, Ut + 1 / it) || cr((Ut - 0.42) / 0.25) * 0.8 > sr(xt, ht) ? st : Z.fill, Z.o, yu);
    }
  }), n.fogs.forEach((Z) => {
    const it = Math.floor(Z.y / b), ct = Math.max(it, Math.floor((Z.y + 6 * K) / b) - 1), wt = Math.floor(Z.x / u), N = Math.floor((Z.x + Z.w) / u);
    for (let st = it; st <= ct; st++) for (let ht = wt; ht <= N; ht++) {
      const xt = (ht - wt) / Math.max(1, N - wt);
      ot(ht, st, Z.c, Z.a * (xt < 0.25 ? xt / 0.25 : xt > 0.75 ? (1 - xt) / 0.25 : 1), 0);
    }
  });
  const $ = Math.max(2, Math.round(9 / b));
  n.drops.forEach((Z) => {
    const it = Z.x / u, ct = Math.floor(Z.y / b);
    for (let wt = 0; wt < $; wt++) ot(Math.floor(it - 0.208 * wt * b / u), ct + wt, E.rain, Z.o, xu);
  });
  const Wt = Math.max(0, Math.round(4.4 / u / 2.6));
  return n.flakes.forEach((Z) => {
    const it = Math.floor(Z.x / u), ct = Math.floor(Z.y / b);
    ot(it, ct, E.snow, Z.o, Qn);
    for (let wt = 1; wt <= Wt; wt++)
      ot(it - wt, ct, E.snow, Z.o, Qn), ot(it + wt, ct, E.snow, Z.o, Qn), ot(it, ct - wt, E.snow, Z.o, Qn), ot(it, ct + wt, E.snow, Z.o, Qn);
  }), n.bolts.forEach((Z) => {
    if (u <= 3.5)
      for (let it = Math.floor(Z.y / b); it <= (Z.y + 24) / b; it++) for (let ct = Math.floor(Z.x / u); ct <= (Z.x + 11) / u; ct++)
        Y0(a1, (ct + 0.5) * u - Z.x, (it + 0.5) * b - Z.y) && ot(ct, it, E.sun, 1, Xs);
    else {
      const it = Math.round(Z.x / u), ct = Math.round(Z.y / b);
      o1.forEach((wt, N) => wt.split("").forEach((st, ht) => {
        st === "#" && ot(it + ht, ct + N, E.sun, 1, Xs);
      }));
    }
  }), { col: j, ids: O };
}
function n1(r, n) {
  const i = n.px, l = Math.max(6, Math.round(n.width / i)), u = Math.max(6, Math.round(n.height / i)), b = n.width / l, m = n.height / u, w = n.ambient ? Math.floor((n.clock || 0) / 100) * 100 : 0, T = (k) => {
    const U = ku(k, n);
    return r1(U, Su(U, { clock: w, ambient: n.ambient, seed: n.seed }), l, u, b, m, w, n.ambient);
  }, E = T(r), _ = n.reveal == null ? 1 : cr(n.reveal);
  let D = E.col, F = E.ids;
  if (_ < 1) {
    const k = n.prev ? T(n.prev) : null, U = _ * (l + 12);
    D = new Array(l * u), F = new Uint8Array(l * u);
    for (let K = 0; K < l * u; K++) {
      const j = K % l, O = K / l | 0;
      (n.reduce ? _ : cr((U - j) / 12)) > sr(j, O) ? (D[K] = E.col[K], F[K] = E.ids[K]) : k ? (D[K] = k.col[K], F[K] = k.ids[K]) : (D[K] = null, F[K] = 255);
    }
  }
  return Z0(D, F, l, u, { oneBit: n.oneBit, ink: n.ink || "#26221e", paper: n.paper || "#fbf9f6", snowInk: !1 });
}
function i1(r, n, i) {
  const l = i.width, u = i.height, b = i.reveal == null ? 1 : cr(i.reveal), m = (F, k) => {
    const U = ku(k, i);
    s1(F, U, Su(U, i));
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
  const _ = b * (l + 64) - 64, D = E.createLinearGradient(_, 0, _ + 64, 0);
  D.addColorStop(0, "rgba(0,0,0,1)"), D.addColorStop(1, "rgba(0,0,0,0)"), E.globalCompositeOperation = "destination-in", E.fillStyle = D, E.fillRect(0, 0, l, u), E.globalCompositeOperation = "source-over", r.save(), r.setTransform(1, 0, 0, 1, 0, 0), r.drawImage(T, 0, 0), r.restore();
}
function s1(r, n, i) {
  const { W: l, H: u, S: b, C: m, cw: w, yb: T, glowAt: E, soft: _, tw: D, sy: F } = n, k = r.getTransform().a || 1, U = ($) => {
    r.shadowColor = $ ? "rgba(28,18,8,.22)" : "transparent", r.shadowBlur = $ ? 4 * k : 0, r.shadowOffsetY = $ ? 1.5 * k : 0;
  }, K = ($, Wt) => {
    const Z = $s($);
    return "rgba(" + Z[0] + "," + Z[1] + "," + Z[2] + "," + Math.max(0, Math.min(1, Wt)).toFixed(3) + ")";
  }, j = ($, Wt) => {
    const Z = r.createLinearGradient(0, 0, l, 0);
    Z.addColorStop(0, $[0]);
    for (let it = 0; it < $.length - 1; it++) {
      const ct = (it + Wt) * w, wt = (ct - D / 2) / l, N = (ct + D / 2) / l;
      wt > 0 && wt < 1 && Z.addColorStop(wt, $[it]), N > 0 && N < 1 && Z.addColorStop(N, $[it + 1]);
    }
    return Z.addColorStop(1, $[$.length - 1]), Z;
  }, O = Math.max(24, Math.ceil(l / 4)), et = ($, Wt) => {
    r.beginPath();
    for (let Z = 0; Z <= O; Z++) {
      const it = l * Z / O, ct = $ == null ? 0 : T(it) + $;
      Z ? r.lineTo(it, ct) : r.moveTo(it, ct);
    }
    for (let Z = O; Z >= 0; Z--) {
      const it = l * Z / O;
      r.lineTo(it, T(it) + Wt);
    }
    r.closePath(), r.fill();
  };
  r.save(), r.fillStyle = j(b.filter(($) => !$.night).map(($) => $.sky), 0.75), r.fillRect(0, 0, l, u);
  const ot = r.createLinearGradient(0, 0, l, 0);
  for (let $ = 0; $ <= 64; $++) {
    const Wt = E(l * $ / 64);
    ot.addColorStop($ / 64, K(Wt.c, Math.min(1, Wt.a)));
  }
  r.fillStyle = ot;
  for (let $ = 0; $ < 8; $++)
    r.globalAlpha = 1 - $ / 8, et($ * 2 * F, ($ + 1) * 2 * F);
  r.fillStyle = j(b.filter(($) => $.night).map(($) => $.sky), 1.25);
  const ft = Math.max(0.5, _), tt = 6;
  r.globalAlpha = 1, et(null, -ft);
  for (let $ = 0; $ < tt; $++)
    r.globalAlpha = 1 - ($ + 0.5) / tt, et(-ft + 2 * ft * $ / tt, -ft + 2 * ft * ($ + 1) / tt);
  r.globalAlpha = 1;
  const q = new Path2D(t1), z = new Path2D(Q0), nt = new Path2D(J0), gt = new Path2D(e1);
  r.fillStyle = m.star, i.stars.forEach(($) => {
    r.globalAlpha = $.o, $.big ? (r.save(), r.translate($.x, $.y), r.scale($.size, $.size), r.fill(q), r.restore()) : (r.beginPath(), r.arc($.x, $.y, 0.8, 0, Math.PI * 2), r.fill());
  }), r.globalAlpha = 1;
  const Dt = io(m.sun, "#ffffff", 0.55);
  i.suns.forEach(($) => {
    const Wt = r.createRadialGradient($.x, $.y, 0, $.x, $.y, $.halo);
    Wt.addColorStop(0, K(Dt, 0.42)), Wt.addColorStop(0.7, K(Dt, 0)), r.fillStyle = Wt, r.beginPath(), r.arc($.x, $.y, $.halo, 0, Math.PI * 2), r.fill();
    const Z = r.createLinearGradient(0, $.y - $.rad, 0, $.y + $.rad);
    Z.addColorStop(0.6, m.sun), Z.addColorStop(1, m.sunEdge), r.fillStyle = Z, U(!0), r.beginPath(), r.arc($.x, $.y, $.rad, 0, Math.PI * 2), r.fill(), U(!1);
  });
  const dt = io(m.moon, "#ffffff", 0.6);
  i.moons.forEach(($) => {
    r.save(), r.translate($.x - $.d / 2, $.y - $.d / 2), r.scale($.d / 46, $.d / 46);
    const Wt = r.createLinearGradient(0, 6, 0, 40);
    Wt.addColorStop(0, dt), Wt.addColorStop(1, m.moon), r.fillStyle = Wt, U(!0), r.fill(z), U(!1), r.restore();
  }), i.clouds.forEach(($) => {
    r.save(), r.globalAlpha = $.o, r.translate($.x, $.y), r.scale($.w / 46, $.h / 30.66), r.translate(-4, -9.67), r.fillStyle = $.fill, U(!0), r.fill(nt), U(!1), r.restore();
  }), i.fogs.forEach(($) => {
    const Wt = r.createLinearGradient($.x, 0, $.x + $.w, 0);
    Wt.addColorStop(0, K($.c, 0)), Wt.addColorStop(0.25, K($.c, $.a)), Wt.addColorStop(0.75, K($.c, $.a)), Wt.addColorStop(1, K($.c, 0)), r.fillStyle = Wt, r.fillRect($.x, $.y, $.w, 6 * F);
  }), r.fillStyle = m.rain, i.drops.forEach(($) => {
    r.save(), r.globalAlpha = $.o, r.translate($.x, $.y), r.rotate(12 * Math.PI / 180), r.fillRect(-1.5, 0, 3, 9), r.restore();
  }), r.fillStyle = m.snow, i.flakes.forEach(($) => {
    r.globalAlpha = $.o, r.beginPath(), r.arc($.x, $.y, 2.2, 0, Math.PI * 2), r.fill();
  }), r.fillStyle = m.sun, i.bolts.forEach(($) => {
    r.save(), r.globalAlpha = $.o, r.translate($.x, $.y), r.fill(gt), r.restore();
  }), r.restore();
}
const l1 = (r) => r === "sunny" ? "clear" : r === "clear-night" ? "night" : r === "partlycloudy" ? "partly" : ["rainy", "pouring", "lightning", "lightning-rainy", "hail"].includes(r) ? "rain" : ["snowy", "snowy-rainy"].includes(r) ? "snow" : "cloudy", Yn = { s: "M41.0875 21.224C40.4398 17.9648 38.6815 15.0313 36.1125 12.9237C33.5435 10.816 30.3229 9.66488 27 9.66651C21.4608 9.66651 16.65 12.8098 14.2542 17.3907C11.4355 17.6995 8.83007 19.0382 6.93769 21.1499C5.0453 23.2616 3.99919 25.9976 4 28.8332C4 31.8832 5.2116 34.8082 7.36827 36.9649C9.52494 39.1216 12.45 40.3332 15.5 40.3332H40.4167C41.6752 40.3332 42.9213 40.0853 44.084 39.6037C45.2468 39.1221 46.3032 38.4162 47.1931 37.5263C48.083 36.6364 48.7889 35.5799 49.2705 34.4172C49.7521 33.2545 50 32.0083 50 30.7498C50 25.6898 46.0708 21.5882 41.0875 21.224Z", sp: "M41.025 27.045C40.5181 24.4943 39.142 22.1985 37.1315 20.5491C35.121 18.8996 32.6005 17.9987 30 18C25.665 18 21.9 20.46 20.025 24.045C17.8191 24.2867 15.7801 25.3344 14.2991 26.987C12.8181 28.6396 11.9994 30.7809 12 33C12 35.3869 12.9482 37.6761 14.636 39.364C16.3239 41.0518 18.6131 42 21 42H40.5C41.4849 42 42.4602 41.806 43.3701 41.4291C44.2801 41.0522 45.1069 40.4997 45.8033 39.8033C46.4997 39.1069 47.0522 38.2801 47.4291 37.3701C47.806 36.4602 48 35.4849 48 34.5C48 30.54 44.925 27.33 41.025 27.045Z", lp: "M70.8016 48.008C69.9751 43.8493 67.7316 40.1062 64.4536 37.4168C61.1755 34.7275 57.0661 33.2587 52.8261 33.2607C45.7581 33.2607 39.6196 37.2716 36.5625 43.1167C32.9659 43.5108 29.6414 45.219 27.2267 47.9135C24.8121 50.608 23.4772 54.0991 23.4783 57.7173C23.4783 61.609 25.0243 65.3414 27.7761 68.0933C30.528 70.8452 34.2604 72.3912 38.1522 72.3912H69.9456C71.5515 72.3912 73.1416 72.0749 74.6252 71.4604C76.1088 70.8458 77.4568 69.9451 78.5923 68.8096C79.7278 67.6741 80.6286 66.3261 81.2431 64.8425C81.8576 63.3589 82.1739 61.7688 82.1739 60.1629C82.1739 53.7064 77.1603 48.4727 70.8016 48.008Z", lc: "M65.3723 37.5398C64.4356 32.8266 61.8929 28.5843 58.1778 25.5364C54.4627 22.4885 49.8054 20.8238 45 20.8262C36.9897 20.8262 30.0326 25.3718 26.5679 31.9963C22.4918 32.4429 18.724 34.3788 15.9874 37.4326C13.2508 40.4864 11.738 44.443 11.7391 48.5436C11.7391 52.9542 13.4913 57.1842 16.6101 60.3031C19.7289 63.4219 23.9589 65.174 28.3696 65.174H64.4022C66.2221 65.174 68.0243 64.8155 69.7057 64.1191C71.3871 63.4226 72.9149 62.4018 74.2018 61.1149C75.4887 59.828 76.5095 58.3002 77.2059 56.6188C77.9024 54.9374 78.2609 53.1353 78.2609 51.3153C78.2609 43.9979 72.5788 38.0664 65.3723 37.5398Z", lr: "M62.9755 28.4431C62.149 24.2844 59.9055 20.5412 56.6275 17.8519C53.3494 15.1626 49.24 13.6937 45 13.6958C37.9321 13.6958 31.7935 17.7067 28.7364 23.5518C25.1398 23.9459 21.8153 25.654 19.4006 28.3485C16.986 31.043 15.6511 34.5342 15.6522 38.1523C15.6522 42.0441 17.1982 45.7765 19.9501 48.5284C22.7019 51.2802 26.4343 52.8262 30.3261 52.8262H62.1196C63.7254 52.8262 65.3155 52.5099 66.7991 51.8954C68.2827 51.2809 69.6307 50.3802 70.7662 49.2447C71.9017 48.1092 72.8025 46.7611 73.417 45.2775C74.0315 43.7939 74.3478 42.2038 74.3478 40.598C74.3478 34.1415 69.3342 28.9078 62.9755 28.4431Z" }, Ps = {
  s: ["M21.0459 6.11182C19.2847 8.44583 18.2402 11.3513 18.2402 14.5005C18.2405 22.199 24.4811 28.4398 32.1797 28.4399C34.9446 28.4399 37.5211 27.634 39.6885 26.2456C38.1734 34.0818 31.2788 40.0005 23 40.0005C13.6113 40.0005 6.00026 32.3891 6 23.0005C6 14.2725 12.5775 7.08102 21.0459 6.11182Z", 6.11, 40],
  l: ["M41.1747 11.959C37.7298 16.5251 35.6875 22.2086 35.6874 28.3691C35.6874 43.4321 47.8979 55.6435 62.9608 55.6436C68.3701 55.6436 73.411 54.0676 77.6512 51.3516C74.6865 66.6826 61.197 78.2607 44.9999 78.2607C26.6305 78.2607 11.7391 63.3694 11.7391 45C11.7392 27.9244 24.6071 13.8562 41.1747 11.959Z", 11.96, 78.26],
  sp: ["M16.6201 5.0791C15.3771 6.72655 14.6397 8.7772 14.6396 11C14.6396 16.4345 19.046 20.8398 24.4805 20.8398C26.4326 20.8398 28.2502 20.2686 29.7803 19.2881C28.7119 24.821 23.8449 29 18 29C11.3726 29 6 23.6274 6 17C6 10.8393 10.6426 5.76349 16.6201 5.0791Z", 5.08, 29],
  lp: ["M32.5175 9.93848C30.0859 13.1616 28.6435 17.1729 28.6434 21.5215C28.6434 32.1541 37.2628 40.7733 47.8954 40.7734C51.7136 40.7734 55.2724 39.6622 58.2655 37.7451C56.1724 48.5666 46.6506 56.7391 35.2177 56.7393C22.251 56.7393 11.7391 46.2274 11.7391 33.2607C11.7393 21.2073 20.8226 11.2776 32.5175 9.93848Z", 9.94, 56.74]
}, _c = (r, n) => '<path class="' + n + '" d="' + r + '"/>', c1 = (r, n) => ' style="animation-delay:-' + Math.round(r * 137 % n) + 'ms"', oo = (r, n, i, l) => {
  const u = i * 0.2687;
  return '<path class="wbTwinkle" fill="#fff"' + (l < 1 ? ' opacity="' + l + '"' : "") + c1(r, 2400) + ' d="M' + r + " " + (n - i) + "L" + (r + u) + " " + (n - u) + "L" + (r + i) + " " + n + "L" + (r + u) + " " + (n + u) + "L" + r + " " + (n + i) + "L" + (r - u) + " " + (n + u) + "L" + (r - i) + " " + n + "L" + (r - u) + " " + (n - u) + 'Z"/>';
}, ih = ([r, n, i], l) => '<path class="wbMoonPath" d="' + r + '" fill="url(#' + l + ')"/><defs><linearGradient id="' + l + '" x1="0" y1="' + n + '" x2="0" y2="' + i + '" gradientUnits="userSpaceOnUse"><stop stop-color="#FFF4C7"/><stop offset="1" stop-color="#F2C95E"/></linearGradient></defs>', d1 = (r, n) => n ? '<circle class="wbSunDisc" cx="45" cy="45" r="33.26" fill="url(#' + r + ')"/><defs><linearGradient id="' + r + '" x1="12" y1="8.5" x2="67" y2="73.5" gradientUnits="userSpaceOnUse"><stop offset=".653" stop-color="#FFE100"/><stop offset="1" stop-color="#F2C159"/></linearGradient></defs>' : '<circle class="wbSunDisc" cx="23" cy="23" r="17" fill="url(#' + r + ')"/><defs><linearGradient id="' + r + '" x1="23" y1="6" x2="23" y2="40" gradientUnits="userSpaceOnUse"><stop offset=".606" stop-color="#FFE100"/><stop offset="1" stop-color="#FFAA00"/></linearGradient></defs>', p1 = (r) => (r ? ["29.35", "43.04", "56.74"].map((n, i) => '<g class="wbDrop" style="animation-delay:-' + i * 317 + 'ms"><rect class="wbAccent" x="' + n + '" y="60.65" width="5.87" height="15.65" rx="2.93" transform="rotate(12 ' + n + ' 60.65)"/></g>') : [19, 26, 33].map((n, i) => '<g class="wbDrop" style="animation-delay:-' + i * 317 + 'ms"><rect class="wbAccent" width="3.03" height="9.41" rx="1.51" transform="matrix(0.9698 0.244 -0.1768 0.9843 ' + n + ' 38)"/></g>')).join(""), h1 = (r) => (r ? [[33.67, 67.67], [47.67, 64.67], [61.67, 67.67], [40.67, 77.67], [54.67, 77.67]] : [[21.2, 42.2], [29.2, 40.2], [37.2, 42.2], [25.2, 48.2], [33.2, 48.2]]).map(([n, i], l) => '<circle class="wbFlake" style="animation-delay:-' + l * 640 + 'ms" cx="' + n + '" cy="' + i + '" r="' + (r ? 3.67 : 2.2) + '" fill="#fff"/>').join("");
function u1(r, n, i, l) {
  const u = (b) => '<g filter="url(#' + l + '-sh)">' + b + "</g>";
  return r === "clear" ? n ? u(ih(i ? Ps.l : Ps.s, l)) + (i ? oo(70, 20, 5.83, 1) + oo(78.33, 41.67, 3.75, 0.8) + oo(60, 71.67, 3.33, 0.6) : oo(42, 12, 3.5, 1) + oo(47, 25, 2.25, 0.8) + oo(36, 43, 2, 0.6)) : u(d1(l, i)) : r === "partly" ? u(n ? ih(i ? Ps.lp : Ps.sp, l) : i ? '<circle class="wbSunDisc" cx="35.22" cy="33.26" r="23.48" fill="#FFE100"/>' : '<circle class="wbSunDisc" cx="18" cy="17" r="12" fill="#FFE100"/>') + u(_c(i ? Yn.lp : Yn.sp, n ? "wbCloudLight" : "wbBright")) + (n ? i ? oo(73.33, 16.67, 4.17, 0.9) : oo(44, 10, 2.5, 0.9) : "") : r === "cloudy" ? u(_c(i ? Yn.lc : Yn.s, n ? "wbCloudLight" : "wbBright")) + (n ? i ? oo(15, 15, 3.75, 0.8) + oo(76.67, 13.33, 2.92, 0.6) : oo(9, 9, 2.25, 0.8) + oo(46, 8, 1.75, 0.6) : "") : u(_c(i ? Yn.lr : Yn.s, "wbCloudLight")) + (r === "rain" ? p1(i) : h1(i));
}
const f1 = (r, n) => '<defs><filter id="' + r + '-sh" x="-25%" y="-25%" width="150%" height="160%"><feDropShadow dx="0" dy="' + (n ? 1.6 : 1) + '" stdDeviation="' + (n ? 1.8 : 1.1) + '" flood-color="#1c1208" flood-opacity=".22"/></filter></defs>';
function _u(r, n, i, l) {
  let u = l1(r);
  const b = u === "night" || !!i;
  u === "night" && (u = "clear");
  const m = n ? 90 : 54;
  return { k: u, night: b, svg: '<svg viewBox="0 0 ' + m + " " + m + '">' + f1(l, n) + u1(u, b, n, l) + "</svg>" };
}
const m1 = [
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
], Rs = (r, n) => (m1[n % 8 * 8 + r % 8] + 0.5) / 64, So = (r) => [parseInt(r.slice(1, 3), 16), parseInt(r.slice(3, 5), 16), parseInt(r.slice(5, 7), 16)], ma = (r, n, i) => [Math.round(r[0] + (n[0] - r[0]) * i), Math.round(r[1] + (n[1] - r[1]) * i), Math.round(r[2] + (n[2] - r[2]) * i)], Ri = (r) => r < 0 ? 0 : r > 1 ? 1 : r, sh = (r, n) => {
  let i = r * 374761393 + n * 668265263 ^ 1540483477;
  return i = Math.imul(i ^ i >>> 13, 1274126177), ((i ^ i >>> 16) >>> 0) / 4294967296;
}, gn = [255, 255, 255], xa = So("#26221e"), lh = So("#0288d1"), g1 = So("#01579b"), Cc = So(so.cloudDay), Ac = So(so.cloudNight), Hs = So(so.dusk), Lc = So(so.sunEdge), b1 = So(so.sun), v1 = 10, ch = 0.3, dr = 56, Cu = 21;
function w1(r) {
  const n = Array.from({ length: Cu }, () => new Array(dr).fill(void 0)), i = (m, w, T) => {
    n[w][m] = T;
  }, l = ma(Hs, xa, 0.35), u = ma(xa, gn, 0.22);
  for (let m = 0; m <= 6; m++) {
    const w = m < 2 ? dr - 2 : dr - 1;
    for (let T = 6 - m; T <= w; T++) i(T, m, m < 2 ? l : m === 6 ? u : xa);
  }
  const b = [Hs, Lc, Ac, So(so.skyRainDay), ma(Hs, xa, 0.2), ma(r, xa, 0.35)];
  [2, 3, 2, 3, 3].forEach((m, w) => {
    const T = 9 + w * 6;
    for (let E = 0; E < m; E++) {
      const _ = b[(w * 2 + E * 3) % b.length];
      for (let D = T; D < T + 5; D++)
        i(D, 7 + E * 2, ma(_, xa, 0.12)), i(D, 8 + E * 2, E === m - 1 ? ma(_, gn, 0.3) : _);
      i(T + 5, 7 + E * 2, xa), i(T + 5, 8 + E * 2, xa);
    }
  });
  for (let m = 7; m <= 12; m++) i(5, m, xa);
  i(5, 13, Lc);
  for (let m = 7; m <= 14; m++) for (let w = 42; w <= 51; w++) i(w, m, w === 51 ? Ac : Cc);
  for (let m = 43; m <= 50; m += 2)
    i(m, 12, xa), i(m, 9, ma(xa, Cc, 0.4));
  for (let m = 40; m <= 53; m++) i(m, 14, m === 40 || m === 53 ? Ac : Cc);
  for (let m = 15; m <= 18; m++) for (let w = 46; w <= 49; w++) i(w, m, m === 18 ? xa : m === 16 ? Lc : Hs);
  for (let m = 15; m <= 19; m++) i(44, m, xa);
  return i(44, 20, b1), n;
}
function y1(r, n, i, l) {
  const u = Math.max(1, Math.round(r)), b = Math.max(1, Math.round(n)), m = new Uint8ClampedArray(u * b * 4), w = So(l.skyClearDay), T = So(l.skyFogDay), E = w1(w), _ = Math.round(b * 0.55), D = Ri(1 - Math.log(i / ch) / Math.log(v1 / ch)), F = ma(w, T, D), k = (O) => Ri((O - 0.1) / 0.9), U = Ri((1 - Math.exp(-2 / i) - 0.2) / 0.8), K = Math.round(u / 2 - dr / 2), j = _ + 3;
  for (let O = 0; O < b; O++) {
    const et = j - 1 - O, ot = O - j;
    for (let ft = 0; ft < u; ft++) {
      const tt = ft - K;
      let q, z;
      const nt = et >= 0 && et < Cu && tt >= 0 && tt < dr ? E[et][tt] : void 0;
      if (nt)
        q = nt, z = U;
      else if (et >= 0 && et <= 1 && tt >= 4 - et && tt <= 5 - et)
        q = ma(gn, lh, 0.15), z = U;
      else if (O < _) {
        const dt = Ri(((O + 0.5) / _ - 0.15) / 0.85) * 3, $ = Math.min(3, Math.floor(dt + Rs(ft + 2, O + 5)));
        q = ma(F, gn, $ * 0.1), z = D * 0.95;
      } else {
        const dt = (O - _ + 0.5) / (b - _), $ = Math.min(1.5, 6e-3 / (dt * dt)), Wt = Ri(dt * 1.4) * 3, Z = Math.min(3, Math.floor(Wt + Rs(ft + 1, O + 6)));
        q = ma(lh, g1, Z / 3);
        const it = 1 + Math.round(dt * 7), ct = Math.floor(ft / (it * 3)), wt = 0.06 + 0.16 * dt, N = ft % (it * 3) < it;
        N && sh(ct, O) < wt ? q = ma(q, gn, 0.18 + 0.1 * (1 - dt)) : N && dt > 0.5 && sh(ct, O - 1) < wt && (q = ma(q, xa, 0.12)), z = k(1 - Math.exp(-$ / i)), ot === 0 && tt >= 3 && tt <= 8 ? (q = ma(q, gn, tt < 6 ? 0.8 : 0.45), z = U) : ot >= 0 && ot <= 2 && tt >= dr && tt < dr + 40 ? ((1 - (tt - dr) / 40) * (ot === 1 ? 0.9 : 0.5) > Rs(ft, O + 3) && (q = ma(q, gn, 0.5)), z = U) : ot === 0 && tt >= 6 && tt < dr && (q = ma(q, xa, tt % 2 === 0 ? 0.35 : 0.2), z = U);
      }
      const gt = z > Rs(ft, O) ? T : q, Dt = (O * u + ft) * 4;
      m[Dt] = gt[0], m[Dt + 1] = gt[1], m[Dt + 2] = gt[2], m[Dt + 3] = 255;
    }
  }
  return { data: m, w: u, h: b };
}
const x1 = {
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
}, M1 = 1.6;
function k1(r, n) {
  const i = r ? x1[String(r).toUpperCase()] : void 0;
  if (!i || !(n > 0)) return;
  const l = (b) => Math.abs(Math.log(b[2] / n)), u = i.reduce((b, m) => l(m) < l(b) ? m : b);
  return l(u) <= Math.log(M1) ? { from: u[0], to: u[1], km: u[2] } : void 0;
}
const S1 = (r, n) => n === "mi" ? r * 1.609344 : n === "m" ? r / 1e3 : n === "ft" ? r * 3048e-7 : n === "yd" ? r * 9144e-7 : r, _1 = (r) => r < 1 ? "very_poor" : r < 4 ? "poor" : r < 10 ? "moderate" : r < 20 ? "good" : r < 40 ? "very_good" : "excellent", je = {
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
}, ze = { standard: "cubic-bezier(.2,0,0,1)", land: "cubic-bezier(.34,1.46,.64,1)", spring: "cubic-bezier(.2,1.2,.4,1)", soft: "cubic-bezier(.4,0,.2,1)", exit: "cubic-bezier(.4,0,1,1)" }, Ze = () => {
  var r;
  return !!((r = window.matchMedia) != null && r.call(window, "(prefers-reduced-motion: reduce)").matches);
};
function C1() {
  const { pivot: r, slider: n, iconbtn: i, warp: l, outline: u } = je;
  return [
    ["--pv-persp", r.persp + "px"],
    ["--pv-shine", r.shine / 100],
    ["--pv-size", r.size + "%"],
    ["--pv-ret", r.ret + "ms"],
    ["--pv-ease", ze[r.ease]],
    ["--ab-blur", n.glow + "px"],
    ["--ab-spread", n.spread + "px"],
    ["--ab-str", n.strength + "%"],
    ["--ab-blur2", n.glow + n.hold + "px"],
    ["--ab-spread2", n.spread + n.hold / 4 + "px"],
    ["--ab-str2", n.holdStrength + "%"],
    ["--ab-grow", "scaleY(" + (1 + (n.grow / 100 - 1) * 3) + ")"],
    ["--ab-in", n.ein + "ms"],
    ["--ab-out", n.eout + "ms"],
    ["--ab-ease", ze[n.ease]],
    ["--ih-s", i.scale / 100],
    ["--ih-p", i.press / 100],
    ["--ih-dur", i.dur + "ms"],
    ["--ih-ease", ze[i.ease]],
    ["--ih-tint", "8%"],
    ["--wc-dur", l.cdur + "ms"],
    ["--wc-delay", l.cdelay + "ms"],
    ["--wc-ease", ze[l.ease]],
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
const Tc = ":is(button.primary,button.pill,.hcBtn,.wbRangeBtn,.activityRow.tap,.hcRow,a.hcRow)", A1 = "#homeView :is(.tfAreaPanel,.tfRoomTile.tfBoardItem)", L1 = 300, Us = (r) => Math.min(1, L1 / Math.max(1, r)), Dc = (r, n) => 1 + (n / 100 - 1) * Us(r.offsetWidth);
function T1(r, n) {
  n.style.cssText += ";" + C1();
  let i = null;
  const l = (_) => {
    _.classList.remove("mvMoving", "mvLit"), _.style.setProperty("--rx", "0deg"), _.style.setProperty("--ry", "0deg"), _.style.setProperty("--sc", 1), _._down = !1;
  };
  r.addEventListener("pointermove", (_) => {
    var O, et;
    const D = _.pointerType === "touch" || Ze() ? null : (et = (O = _.target).closest) == null ? void 0 : et.call(O, Tc);
    if (i && i !== D && l(i), i = D, !D || D.disabled) return;
    const F = je.pivot, k = D.getBoundingClientRect(), U = (_.clientX - k.left) / k.width, K = (_.clientY - k.top) / k.height, j = 1;
    D.classList.add("mvPv", "mvMoving", "mvLit"), D.style.setProperty("--pv-persp", F.persp / Us(Math.max(D.offsetWidth, D.offsetHeight)) + "px"), D.style.setProperty("--ry", (j * (U - 0.5) * 2 * F.tilt * Us(D.offsetWidth)).toFixed(3) + "deg"), D.style.setProperty("--rx", (j * -(K - 0.5) * 2 * F.tilt * Us(D.offsetHeight)).toFixed(3) + "deg"), D.style.setProperty("--mx", (U * 100).toFixed(1) + "%"), D.style.setProperty("--my", (K * 100).toFixed(1) + "%"), D._down || D.style.setProperty("--sc", Dc(D, F.lift));
  }, { passive: !0 }), r.addEventListener("pointerout", (_) => {
    i && !i.contains(_.relatedTarget) && (l(i), i = null);
  }), r.addEventListener("pointerdown", (_) => {
    var F, k;
    const D = Ze() ? null : (k = (F = _.target).closest) == null ? void 0 : k.call(F, Tc);
    D && (D._down = !0, D.classList.add("mvPv"), D.classList.remove("mvMoving"), D.style.setProperty("--sc", Dc(D, je.pivot.press)));
  }), r.addEventListener("pointerup", (_) => {
    var F, k;
    const D = (k = (F = _.target).closest) == null ? void 0 : k.call(F, Tc);
    D && (D._down = !1, D.style.setProperty("--sc", _.pointerType === "touch" ? 1 : Dc(D, je.pivot.lift)));
  });
  let u = null;
  r.addEventListener("pointerover", (_) => {
    var D, F, k;
    _.pointerType !== "touch" && ((k = (F = (D = _.target).closest) == null ? void 0 : F.call(D, ".tfBar")) == null || k.classList.add("mvHover"));
  }), r.addEventListener("pointerout", (_) => {
    var F, k;
    const D = (k = (F = _.target).closest) == null ? void 0 : k.call(F, ".tfBar");
    D && !D.contains(_.relatedTarget) && D !== u && D.classList.remove("mvHover");
  }), r.addEventListener("pointerdown", (_) => {
    var F, k;
    const D = (k = (F = _.target).closest) == null ? void 0 : k.call(F, ".tfBar");
    D && (u = D, D.classList.add("mvHold"));
  });
  const b = (_) => {
    if (!u) return;
    u.classList.remove("mvHold");
    const D = u.getBoundingClientRect();
    (_.pointerType === "touch" || _.clientX < D.left || _.clientX > D.right || _.clientY < D.top || _.clientY > D.bottom) && u.classList.remove("mvHover"), u = null;
  };
  window.addEventListener("pointerup", b, !0), window.addEventListener("pointercancel", b, !0), r.addEventListener("focusin", (_) => {
    var D, F;
    (F = (D = _.target).matches) != null && F.call(D, ".tfBar:focus-visible") && _.target.classList.add("mvHover");
  }), r.addEventListener("focusout", (_) => {
    var D;
    (D = _.target.classList) == null || D.remove("mvHover", "mvHold");
  }), r.addEventListener("keydown", (_) => {
    var F, k;
    const D = (k = (F = _.target).closest) == null ? void 0 : k.call(F, ".tfBar");
    !D || !["ArrowRight", "ArrowUp", "ArrowLeft", "ArrowDown", "PageUp", "PageDown", "Home", "End"].includes(_.key) || (D.classList.add("mvHold"), clearTimeout(D._k), D._k = setTimeout(() => D.classList.remove("mvHold"), 350));
  }), r.addEventListener("click", (_) => {
    var F, k;
    const D = (k = (F = _.target).closest) == null ? void 0 : k.call(F, "button.tfIcon[data-act]");
    D && D1(D);
  });
  let m = null;
  const w = (_, D, F) => {
    _.querySelector(":scope>.mvEdge") || _.insertAdjacentHTML("afterbegin", '<span class="mvEdgeFill" aria-hidden="true"></span><span class="mvEdge" aria-hidden="true"><i></i></span>');
    const k = _.getBoundingClientRect(), U = k.width / 2, K = k.height / 2, j = D.clientX - k.left - U, O = D.clientY - k.top - K, et = j ? U / Math.abs(j) : 1 / 0, ot = O ? K / Math.abs(O) : 1 / 0, ft = Math.min(Math.max(1 / Math.min(et, ot), 0), 1);
    let tt = Math.atan2(O, j) * 180 / Math.PI + 90;
    tt < 0 && (tt += 360);
    const q = F ? 100 : ft * 100;
    _.style.setProperty("--edge-proximity", q.toFixed(3)), _.style.setProperty("--cursor-angle", tt.toFixed(3) + "deg"), _.classList.toggle("mvLitEdge", F || q >= je.outline.lightAt);
  }, T = (_) => {
    _.classList.remove("mvLitEdge"), _.style.setProperty("--edge-proximity", "0"), _._down = !1;
  }, E = (_) => {
    var F;
    const D = (F = _.closest) == null ? void 0 : F.call(_, A1);
    return D && !n.classList.contains("tfEditing") ? D : null;
  };
  r.addEventListener("pointermove", (_) => {
    if (_.pointerType === "touch") return;
    const D = E(_.target);
    m && m !== D && T(m), m = D, D && !D._down && w(D, _, !1);
  }, { passive: !0 }), r.addEventListener("pointerout", (_) => {
    m && !m.contains(_.relatedTarget) && (T(m), m = null);
  }), r.addEventListener("pointerdown", (_) => {
    const D = E(_.target);
    D && je.outline.press && (D._down = !0, w(D, _, !0));
  }), r.addEventListener("pointerup", (_) => {
    const D = E(_.target);
    D && (D._down = !1, _.pointerType === "touch" ? T(D) : w(D, _, !1));
  }), new MutationObserver((_) => {
    var D;
    for (const F of _) {
      const k = F.target;
      if (F.type === "attributes") {
        (D = k.classList) != null && D.contains("tfMoreBackdrop") && !k.hidden && F.oldValue !== null && dh(k);
        continue;
      }
      F.addedNodes.forEach((U) => {
        U.nodeType === 1 && U.classList.contains("tfMoreBackdrop") && !U.hidden && dh(U);
      });
    }
  }).observe(n, { childList: !0, subtree: !0, attributes: !0, attributeFilter: ["hidden"], attributeOldValue: !0 });
}
const Au = (r) => r.closest("[data-k],.tfMore,.tfMorePair") || r.getRootNode();
function Lu(r, n) {
  const i = [];
  for (let l = r; l && l !== n && l.parentNode; l = l.parentNode) i.unshift([...l.parentNode.children].indexOf(l));
  return i;
}
const Tu = (r, n) => n.reduce((i, l) => i == null ? void 0 : i.children[l], r);
function D1(r) {
  var k;
  if (Ze() || r._warp) return;
  const n = je.warp, i = n.amount / 100, l = r.firstElementChild;
  if (!l) return;
  const u = { squash: { scale: 1 + 0.35 * i + " " + (1 - 0.55 * i) }, pinch: { scale: String(1 - 0.5 * i) }, twist: { rotate: 140 * i + "deg", scale: String(1 - 0.35 * i) }, flip: { rotate: "y 90deg" } }[n.style], b = "blur(" + 2 * i + "px)", m = r.getRootNode(), w = Au(r), T = (k = w.dataset) == null ? void 0 : k.k, E = Lu(r, w), _ = r.getAttribute("aria-pressed") + "|" + r.dataset.act;
  r._warp = 1;
  const D = l.animate([{ scale: "1", rotate: "none", filter: "blur(0px)" }, { ...u, filter: b }], { duration: n.win, easing: ze.exit, fill: "forwards" }), F = performance.now();
  D.finished.then(() => {
    const U = () => {
      var ft, tt;
      const K = T ? w.isConnected ? w : (ft = m.querySelector) == null ? void 0 : ft.call(m, '[data-k="' + CSS.escape(T) + '"]') : w, j = K && Tu(K, E);
      if (j === r && r.getAttribute("aria-pressed") + "|" + r.dataset.act === _ && performance.now() - F < 420) {
        requestAnimationFrame(U);
        return;
      }
      (((tt = j == null ? void 0 : j.matches) != null && tt.call(j, "button.tfIcon") ? j : r).firstElementChild || l).animate([{ ...u, filter: b }, { scale: "1", rotate: "none", filter: "blur(0px)" }], { duration: n.wout, easing: ze[n.ease] }), D.cancel(), r._warp = 0;
    };
    U();
  });
}
const Du = (r) => {
  let n = "M" + r[0][0].toFixed(1) + " " + r[0][1].toFixed(1);
  for (let i = 0; i < r.length - 1; i++) {
    const l = r[i - 1] || r[i], u = r[i], b = r[i + 1], m = r[i + 2] || b, w = [u[0] + (b[0] - l[0]) / 6, u[1] + (b[1] - l[1]) / 6], T = [b[0] - (m[0] - u[0]) / 6, b[1] - (m[1] - u[1]) / 6];
    n += "C" + w.map((E) => E.toFixed(1)).join(" ") + " " + T.map((E) => E.toFixed(1)).join(" ") + " " + b.map((E) => E.toFixed(1)).join(" ");
  }
  return n;
}, Eu = (r, n, i, l = "mvGrid") => [0, 1, 2].map((u) => {
  const b = (n + (i - n) * u / 2).toFixed(1);
  return '<line class="' + l + '" x1="0" x2="' + r + '" y1="' + b + '" y2="' + b + '"/>';
}).join("");
function Bu(r, n = r.querySelector(".mvLine"), i = r.querySelectorAll(".mvArea,.mvDot")) {
  if (Ze() || !(n != null && n.getTotalLength)) return;
  const l = je.graphs, u = n.getTotalLength();
  n.animate([{ strokeDasharray: u, strokeDashoffset: u }, { strokeDasharray: u, strokeDashoffset: 0 }], { duration: l.draw, easing: ze.standard }), [...i].forEach((b, m) => b.animate([{ opacity: 0 }, { opacity: 1 }], { duration: l.draw * 0.6, delay: l.draw * 0.3 + m * 12, easing: ze.standard, fill: "backwards" }));
}
function Fi(r, n, i, l, u) {
  if (r.getAnimations().forEach((_) => _.cancel()), r.style.left = l + "px", r.style.width = u + "px", Ze() || n === l && i === u) return;
  const b = je.tabs, m = b.stretch / 100, w = (_, D) => ({ left: _ + "px", width: D + "px" }), E = l > n ? w(n + (l - n) * (0.15 * (1 - m)), l + u - (n + (l - n) * (0.15 * (1 - m)))) : w(l, n + i - l - (n - l) * (0.15 * (1 - m)));
  r.animate([w(n, i), { offset: 0.5, ...E }, w(l, u)], { duration: b.dur, easing: ze.standard });
}
function E1(r) {
  const n = ":is(.themeChoice,.wbSegments,.tfHeightTabs,.hcSeg,.tfSeg)", i = (u) => u.querySelector(':scope>[aria-pressed="true"],:scope>[aria-checked="true"],:scope>.active'), l = (u, b) => b ? [...u.children].indexOf(b) : -1;
  r.addEventListener("click", (u) => {
    var et, ot, ft;
    const b = (ot = (et = u.target).closest) == null ? void 0 : ot.call(et, n + ">button"), m = b == null ? void 0 : b.parentElement;
    if (!m || Ze() || b.disabled) return;
    const w = i(m);
    if (!w || w === b) return;
    const T = l(m, w), E = m.getBoundingClientRect(), _ = w.getBoundingClientRect(), D = getComputedStyle(w).borderRadius, F = m.getRootNode(), k = Au(m), U = (ft = k.dataset) == null ? void 0 : ft.k, K = Lu(m, k), j = performance.now(), O = () => {
      var $, Wt, Z;
      const tt = U && !k.isConnected ? ($ = F.querySelector) == null ? void 0 : $.call(F, '[data-k="' + CSS.escape(U) + '"]') : k, q = tt && Tu(tt, K), z = (Wt = q == null ? void 0 : q.matches) != null && Wt.call(q, n) ? i(q) : null;
      if (!z || l(q, z) === T) {
        performance.now() - j < 700 && requestAnimationFrame(O);
        return;
      }
      const nt = q.getBoundingClientRect(), gt = z.getBoundingClientRect(), Dt = getComputedStyle(z);
      (Z = q.querySelector(":scope>.mvSegInd")) == null || Z.remove();
      const dt = document.createElement("span");
      dt.className = "mvSegInd", dt.style.cssText = "top:" + (gt.top - nt.top - q.clientTop) + "px;height:" + gt.height + "px;border-radius:" + D + ";background:" + Dt.backgroundColor + ";box-shadow:" + Dt.boxShadow, getComputedStyle(q).position === "static" && (q.style.position = "relative"), q.prepend(dt), q.classList.add("mvSegMoving"), Fi(dt, _.left - E.left - q.clientLeft, _.width, gt.left - nt.left - q.clientLeft, gt.width), clearTimeout(q._seg), q._seg = setTimeout(() => {
        dt.remove(), q.classList.remove("mvSegMoving");
      }, je.tabs.dur + 20);
    };
    requestAnimationFrame(O);
  }, !0);
}
const Pu = (r) => getComputedStyle(r).placeItems.startsWith("end");
function dh(r) {
  const n = r.firstElementChild;
  if (Ze() || !n || n.classList.contains("still")) return;
  const i = je.dialog;
  r.animate([{ opacity: 0, backdropFilter: "blur(0px)" }, { opacity: 1, backdropFilter: "blur(" + i.blur + "px)" }], { duration: i.open, easing: ze.standard }), n.style.animation = "none", n.animate(Pu(r) ? [{ transform: "translateY(100%)" }, { transform: "none" }] : [{ opacity: 0, transform: "scale(" + i.from / 100 + ")" }, { opacity: 1, transform: "none" }], { duration: i.open, easing: ze[i.ease] }), [...(n.classList.contains("tfMorePair") && n.querySelector(".tfMore") || n).children].forEach((u, b) => u.animate([{ opacity: 0 }, { opacity: 1 }], { duration: i.open * 0.6, delay: i.open * 0.35 + b * 40, easing: ze.standard, fill: "backwards" }));
}
function B1(r, n) {
  const i = r == null ? void 0 : r.firstElementChild;
  if (Ze() || !i || r.hidden || r._closing) {
    n();
    return;
  }
  const l = je.dialog;
  r._closing = !0, r.style.pointerEvents = "none", r.animate([{ opacity: 1, backdropFilter: "blur(" + l.blur + "px)" }, { opacity: 0, backdropFilter: "blur(0px)" }], { duration: l.close, easing: ze.exit, fill: "forwards" });
  const u = i.animate(Pu(r) ? [{ transform: "none" }, { transform: "translateY(100%)" }] : [{ opacity: 1, transform: "none" }, { opacity: 0, transform: "scale(" + l.from / 100 + ")" }], { duration: l.close, easing: ze.exit, fill: "forwards" });
  let b = !1;
  const m = () => {
    b || (b = !0, r._closing = !1, r.style.pointerEvents = "", r.getAnimations().forEach((w) => w.cancel()), i.getAnimations().forEach((w) => w.cancel()), n());
  };
  u.finished.then(m, m), setTimeout(m, l.close + 80);
}
const P1 = '<span class="mvTick" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M20 6L9 17L4 12" pathLength="1"/></svg></span>';
function R1(r, n) {
  r.replaceChildren(), r.insertAdjacentHTML("afterbegin", P1), r.appendChild(Object.assign(document.createElement("span"), { className: "mvToastText", textContent: n }));
}
function H1(r) {
  if (Ze()) return;
  const n = je.confirm;
  r.animate([{ opacity: 0, translate: "0 18px" }, { opacity: 1, translate: "0 0" }], { duration: n.dur, easing: ze.spring });
  const i = r.querySelector(".mvTick path");
  i && n.draw && i.animate([{ strokeDasharray: "1", strokeDashoffset: "1" }, { strokeDasharray: "1", strokeDashoffset: "0" }], { duration: 420, delay: n.dur * 0.5, easing: ze.standard, fill: "backwards" });
}
const Ec = (r, n, i, l, u = 1) => (r + n * i * u) * Math.pow(l, u);
function Bc(r) {
  const n = je.drag.squash / 100;
  !r || Ze() || !n || r.animate([{ transform: "scale(" + (1 + n * 0.4) + "," + (1 - n) + ")" }, { transform: "scale(" + (1 - n * 0.1) + "," + (1 + n * 0.24) + ")" }, { transform: "none" }], { duration: 340, easing: "ease-out" });
}
function ph(r) {
  if (!r || Ze()) return;
  const n = je.expand;
  [...r.children].slice(1).forEach((i, l) => i.animate([{ opacity: 0, transform: "translateY(6px)" }, { opacity: 1, transform: "none" }], { duration: 260, delay: n.delay + l * n.stagger, easing: "cubic-bezier(.2,0,0,1)", fill: "backwards" }));
}
const oa = 6e4, de = 36e5, Pa = 864e5, Wi = 1440, O1 = 6, N1 = 10 * oa, hh = 3, I1 = 3, Os = { day: [6, 22], waking: [7, 23], all: [0, 24] }, F1 = [[-5, [91, 141, 239]], [5, [79, 195, 230]], [12, [95, 211, 160]], [18, [255, 211, 77]], [24, [255, 159, 67]], [30, [255, 91, 79]]], W1 = "M6.5 18.5h11a4 4 0 0 0 .4-7.98 5.5 5.5 0 0 0-10.6-1.1A4.5 4.5 0 0 0 6.5 18.5Z", uh = (r, n, i, l) => '<circle cx="' + r + '" cy="' + n + '" r="' + i + '"/><path d="' + [0, 45, 90, 135, 180, 225, 270, 315].map((u) => {
  const b = Math.cos(u * Math.PI / 180), m = Math.sin(u * Math.PI / 180), w = i + 2, T = i + 2 + l;
  return "M" + (r + b * w).toFixed(2) + " " + (n + m * w).toFixed(2) + "L" + (r + b * T).toFixed(2) + " " + (n + m * T).toFixed(2);
}).join("") + '"/>', or = (r) => '<path d="' + W1 + '"' + (r ? ' transform="' + r + '"' : "") + "/>", rr = (r) => '<path d="' + r + '"/>', fh = '<path d="M19.5 14.5A7.5 7.5 0 1 1 9.5 4.5a6 6 0 0 0 10 10Z"/>';
function q1(r, n) {
  const i = "translate(0,-3)";
  switch (r) {
    case "sunny":
      return n ? fh : uh(12, 12, 4, 2.5);
    case "clear-night":
      return fh;
    case "partlycloudy":
      return (n ? '<path d="M11.5 9.5A4.5 4.5 0 1 1 6 4a3.6 3.6 0 0 0 5.5 5.5Z"/>' : uh(7.5, 7.5, 2.6, 1.4)) + or("translate(3.6,3) scale(.85)");
    case "cloudy":
      return or();
    case "fog":
      return rr("M4 8.5h16M3 12.5h18M5 16.5h14");
    case "rainy":
      return or(i) + rr("M8.5 18.5 7.5 21M12.5 18.5l-1 2.5M16.5 18.5l-1 2.5");
    case "pouring":
      return or(i) + rr("M7.5 18.5 6 22M11 18.5 9.5 22M14.5 18.5 13 22M18 18.5 16.5 22");
    case "snowy":
      return or(i) + rr("M8 20h.01M12 21.5h.01M16 20h.01");
    case "snowy-rainy":
      return or(i) + rr("M8.5 18.5 7.5 21M12 21h.01M16.5 18.5l-1 2.5");
    case "hail":
      return or(i) + '<circle cx="8" cy="20.5" r="1"/><circle cx="12" cy="21.5" r="1"/><circle cx="16" cy="20.5" r="1"/>';
    case "lightning":
      return or(i) + rr("M12.5 16 10.5 19.5h3l-2 3");
    case "lightning-rainy":
      return or(i) + rr("M12.5 16 10.5 19.5h3l-2 3M7.5 18.5l-1 2.5M17.5 18.5l-1 2.5");
    case "windy":
    case "windy-variant":
      return rr("M3 8.5h10.5a2.5 2.5 0 1 0-2.5-2.5M3 12h15.5a2.5 2.5 0 1 1-2.5 2.5M3 15.5h8");
    default:
      return '<circle cx="12" cy="12" r="8"/>' + rr("M12 8v5M12 16h.01");
  }
}
const Pc = (r, n) => '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + q1(r, n) + "</svg>", V1 = /* @__PURE__ */ new Set(["rainy", "pouring", "lightning", "lightning-rainy", "hail", "snowy", "snowy-rainy"]), j1 = 30 * oa, z1 = 7, G1 = 3, mh = 1, $1 = oa, U1 = 15 * oa, Y1 = 5, pe = {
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
}, St = {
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
}, ad = 7, ir = 256, Z1 = 3, gh = 700, K1 = 1800, Ru = 5 * oa;
let Ns = null, bh = 0, Hi = null;
function X1() {
  return Ns && Date.now() - bh < Ru ? Promise.resolve(Ns) : Hi || (Hi = fetch("https://api.rainviewer.com/public/weather-maps.json").then((r) => r.ok ? r.json() : Promise.reject(new Error(String(r.status)))).then((r) => {
    var l, u;
    const n = (((l = r.radar) == null ? void 0 : l.past) || []).slice(-6), i = (((u = r.radar) == null ? void 0 : u.nowcast) || []).slice(0, Z1);
    return Ns = { host: r.host, frames: [...n.map((b) => ({ ...b, past: !0 })), ...i] }, bh = Date.now(), Ns;
  }).finally(() => {
    Hi = null;
  }), Hi);
}
function J1(r, n, i, l) {
  const u = ad, b = 2 ** u, m = r * Math.PI / 180, w = (n + 180) / 360 * b * ir, T = (1 - Math.log(Math.tan(m) + 1 / Math.cos(m)) / Math.PI) / 2 * b * ir, E = w - i / 2, _ = T - l / 2, D = [];
  for (let F = Math.floor(E / ir); F <= Math.floor((E + i - 1) / ir); F++) for (let k = Math.floor(_ / ir); k <= Math.floor((_ + l - 1) / ir); k++)
    k < 0 || k >= b || D.push({ x: (F % b + b) % b, y: k, left: F * ir - E, top: k * ir - _ });
  return D;
}
const Q1 = {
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
}, tg = ["n", "nne", "ne", "ene", "e", "ese", "se", "sse", "s", "ssw", "sw", "wsw", "w", "wnw", "nw", "nnw"], eg = Object.keys(St.phases), ag = { low: "var(--success-color, #43a047)", moderate: "var(--warning-color, #ffa600)", high: "var(--orange-color, #ff9800)", very_high: "var(--error-color, #db4437)", extreme: "var(--purple-color, #926bc7)" }, vh = { good: "var(--success-color, #43a047)", fair: "var(--lime-color, #cddc39)", moderate: "var(--warning-color, #ffa600)", poor: "var(--orange-color, #ff9800)", very_poor: "var(--error-color, #db4437)", extremely_poor: "var(--purple-color, #926bc7)" }, Hu = [["good", 15], ["fair", 25], ["moderate", 37.5], ["poor", 50], ["very_poor", 75], ["extremely_poor", 1 / 0]], Is = 100, wh = "µg/m³", og = "weather_alerts.air_quality_pollen", Js = ["aqi", "pm25", "pm10", "nitrogen_dioxide", "ozone"], rg = { "m/s": 1, "km/h": 1 / 3.6, mph: 0.44704, kn: 0.514444, "ft/s": 0.3048 }, ng = [0.5, 1.6, 3.4, 5.5, 8, 10.8, 13.9, 17.2, 20.8, 24.5, 28.5, 32.7], ig = { hPa: 1, mbar: 1, kPa: 10, inHg: 33.8639, mmHg: 1.33322 }, sg = { daily: 1, hourly: 2 }, Tt = (r) => String(r ?? "").replace(/[&<>"']/g, (n) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[n]), ua = (r, n) => r.replace(/\{(\w+)\}/g, (i, l) => n[l] ?? ""), lr = (r) => '<svg class="wbIcon" viewBox="0 0 24 24" aria-hidden="true"><path d="' + r + '"/></svg>', yh = /* @__PURE__ */ new Map();
function Ou(r) {
  let n = yh.get(r);
  if (n === void 0) {
    const i = "http://www.w3.org/2000/svg", l = document.createElementNS(i, "svg"), u = document.createElementNS(i, "path");
    l.setAttribute("viewBox", "0 0 24 24"), l.style.cssText = "position:absolute;width:24px;height:24px;visibility:hidden;pointer-events:none", u.setAttribute("d", r), l.append(u), document.body.append(l);
    const b = u.getBBox();
    l.remove();
    const m = Math.max(b.width, b.height), w = m ? 26 * 24 / m : 0, T = w / 24;
    n = m ? "width:" + w.toFixed(2) + "px;height:" + w.toFixed(2) + "px;translate:" + ((12 - b.x - b.width / 2) * T).toFixed(2) + "px " + ((12 - b.y - b.height / 2) * T).toFixed(2) + "px" : "", yh.set(r, n);
  }
  return n ? '<svg class="wbIcon" viewBox="0 0 24 24" aria-hidden="true" style="' + n + '"><path d="' + r + '"/></svg>' : lr(r);
}
const lg = () => {
  var r;
  return !!((r = window.matchMedia) != null && r.call(window, "(prefers-reduced-motion: reduce)").matches);
}, ye = (r) => r != null && r !== "" && Number.isFinite(Number(r)), xh = /* @__PURE__ */ new Map(), Mh = /* @__PURE__ */ new Map(), Rc = /* @__PURE__ */ new WeakMap(), cg = (r) => {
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
function oe(r, n, i) {
  const l = Number(r);
  if (Number.isNaN(l)) return String(r);
  const u = (n == null ? void 0 : n.number_format) === "none", b = { maximumFractionDigits: 2, ...i, ...u ? { useGrouping: !1 } : {} }, m = u ? "en-US" : cg(n), w = JSON.stringify([m, b]);
  let T = xh.get(w);
  if (!T) {
    try {
      T = new Intl.NumberFormat(m, b);
    } catch {
      T = new Intl.NumberFormat(void 0, b);
    }
    xh.set(w, T);
  }
  return T.format(l);
}
const nd = (r) => {
  var n;
  return ((n = r == null ? void 0 : r.locale) == null ? void 0 : n.language) || (r == null ? void 0 : r.language) || void 0;
};
function dg(r) {
  if (!r) return (/* @__PURE__ */ new Date("January 1, 2023 22:00:00")).toLocaleString().includes("10");
  if (Rc.has(r)) return Rc.get(r);
  const n = r.time_format, i = n === "language" || n === "system" || !n ? (/* @__PURE__ */ new Date("January 1, 2023 22:00:00")).toLocaleString(n === "language" ? r.language : void 0).includes("10") : n === "12";
  return Rc.set(r, i), i;
}
const Nu = (r) => {
  var n, i;
  return ((n = r == null ? void 0 : r.locale) == null ? void 0 : n.time_zone) === "server" && ((i = r == null ? void 0 : r.config) != null && i.time_zone) ? r.config.time_zone : void 0;
};
function Iu(r, n) {
  const i = JSON.stringify([r, n]);
  let l = Mh.get(i);
  if (!l) {
    try {
      l = new Intl.DateTimeFormat(r, n);
    } catch {
      l = new Intl.DateTimeFormat(void 0, { ...n, timeZone: void 0 });
    }
    Mh.set(i, l);
  }
  return l;
}
const pa = (r, n) => Iu(nd(n), { hour: "numeric", minute: "2-digit", hourCycle: dg(n == null ? void 0 : n.locale) ? "h12" : "h23", timeZone: Nu(n) }).format(r), kh = (r, n) => Iu(nd(n), { weekday: "short", timeZone: Nu(n) }).format(r), pg = (r, n) => r.toLocaleDateString(nd(n), { weekday: "narrow" }), Te = (r, n) => ye(n) ? oe(Math.round(Number(n)), r.locale) + "°" : "–", Lr = (r) => {
  const n = new Date(r);
  return n.setHours(0, 0, 0, 0), n;
}, Zn = (r, n) => r.getFullYear() === n.getFullYear() && r.getMonth() === n.getMonth() && r.getDate() === n.getDate(), Ma = Math.PI / 180, hg = 2440588, ug = 2451545, Qs = Ma * 23.4397, fg = 149598e3, mg = -0.833 * Ma, gg = 0.133 * Ma, Sh = 5 * oa, Fu = (r) => r.getTime() / Pa - 0.5 + hg - ug, Wu = (r, n) => Math.atan2(Math.sin(r) * Math.cos(Qs) - Math.tan(n) * Math.sin(Qs), Math.cos(r)), qu = (r, n) => Math.asin(Math.sin(n) * Math.cos(Qs) + Math.cos(n) * Math.sin(Qs) * Math.sin(r)), bg = (r, n) => Ma * (280.16 + 360.9856235 * r) - n, vg = (r, n, i) => Math.asin(Math.sin(n) * Math.sin(i) + Math.cos(n) * Math.cos(i) * Math.cos(r));
function Vu(r) {
  const n = Ma * (357.5291 + 0.98560028 * r), i = Ma * (1.9148 * Math.sin(n) + 0.02 * Math.sin(2 * n) + 3e-4 * Math.sin(3 * n)), l = n + i + Ma * 102.9372 + Math.PI;
  return { ra: Wu(l, 0), dec: qu(l, 0), dist: fg };
}
function ju(r) {
  const n = Ma * (218.316 + 13.176396 * r), i = Ma * (134.963 + 13.064993 * r), l = Ma * (93.272 + 13.22935 * r), u = n + Ma * 6.289 * Math.sin(i), b = Ma * 5.128 * Math.sin(l);
  return { ra: Wu(u, b), dec: qu(u, b), dist: 385001 - 20905 * Math.cos(i) };
}
const zu = (r, n, i, l) => {
  const u = Fu(n), b = r(u);
  return vg(bg(u, Ma * -l) - b.ra, Ma * i, b.dec);
}, tl = (r, n, i) => zu(Vu, r, n, i), wg = (r, n, i) => zu(ju, r, n, i);
function Gu(r, n, i, l) {
  const u = {};
  let b = i.getTime(), m = r(i) - n;
  for (let w = b + Sh; w <= l.getTime(); w += Sh) {
    const T = r(new Date(w)) - n;
    if (m < 0 != T < 0) {
      const E = new Date(b + (w - b) * m / (m - T));
      T > 0 ? u.rise ?? (u.rise = E) : u.set ?? (u.set = E);
    }
    b = w, m = T;
  }
  return u;
}
const $u = (r) => {
  const n = Lr(r);
  return [n, new Date(n.getTime() + Pa)];
}, yg = (r, n, i) => Gu((l) => tl(l, n, i), mg, ...$u(r)), xg = (r, n, i) => Gu((l) => wg(l, n, i), gg, ...$u(r));
function Hc(r) {
  const n = Fu(r), i = Vu(n), l = ju(n), u = Math.acos(Math.sin(i.dec) * Math.sin(l.dec) + Math.cos(i.dec) * Math.cos(l.dec) * Math.cos(i.ra - l.ra)), b = Math.atan2(i.dist * Math.sin(u), l.dist - i.dist * Math.cos(u)), m = Math.atan2(Math.cos(i.dec) * Math.sin(i.ra - l.ra), Math.sin(i.dec) * Math.cos(l.dec) - Math.cos(i.dec) * Math.sin(l.dec) * Math.cos(i.ra - l.ra));
  return { fraction: (1 + Math.cos(b)) / 2, phase: 0.5 + 0.5 * b * (m < 0 ? -1 : 1) / Math.PI };
}
const Mg = (r) => {
  const n = r * 28;
  return n < 0.5 || n > 27.5 ? "new_moon" : n < 6.5 ? "waxing_crescent" : n < 7.5 ? "first_quarter" : n < 13.5 ? "waxing_gibbous" : n < 14.5 ? "full_moon" : n < 20.5 ? "waning_gibbous" : n < 21.5 ? "last_quarter" : "waning_crescent";
}, ti = (r) => {
  const n = r == null ? void 0 : r.config;
  return n && ye(n.latitude) && ye(n.longitude) ? { lat: Number(n.latitude), lon: Number(n.longitude) } : null;
};
function Kn(r, n) {
  var E, _, D;
  const i = ti(r), l = i ? yg(n, i.lat, i.lon) : {}, u = (E = r == null ? void 0 : r.states) == null ? void 0 : E["sun.sun"], b = Lr(n).getTime(), m = (F) => {
    const k = F ? new Date(F) : null;
    return k && Number.isFinite(k.getTime()) && Lr(k).getTime() === b ? k : null;
  }, w = m((_ = u == null ? void 0 : u.attributes) == null ? void 0 : _.next_rising), T = m((D = u == null ? void 0 : u.attributes) == null ? void 0 : D.next_setting);
  return w && (l.rise = w), T && (l.set = T), l;
}
function kg(r) {
  var l;
  const n = (l = r == null ? void 0 : r.states) == null ? void 0 : l["sun.sun"];
  if ((n == null ? void 0 : n.state) === "below_horizon" || (n == null ? void 0 : n.state) === "above_horizon") return n.state === "below_horizon";
  const i = ti(r);
  return i ? tl(/* @__PURE__ */ new Date(), i.lat, i.lon) < 0 : !1;
}
const bn = (r) => !!r && r.state !== "unavailable" && r.state !== "unknown", ei = (r, n) => {
  var l;
  const i = (l = r.entities) == null ? void 0 : l[n];
  return !i || !i.hidden && !i.entity_category;
}, Ge = (r, n, i) => {
  var l, u;
  for (const b of n) {
    const m = (l = r.states) == null ? void 0 : l[b];
    if (!bn(m)) continue;
    const w = (u = m.attributes) == null ? void 0 : u[i];
    if (w != null && w !== "") return { stateObj: m, value: w };
  }
}, Sg = (r, n) => n.map((i) => {
  var l;
  return (l = r.states) == null ? void 0 : l[i];
}).find(bn), _g = (r, n, i) => n.map((l) => {
  var u;
  return (u = r.states) == null ? void 0 : u[l];
}).find((l) => {
  var u;
  return bn(l) && (((u = l.attributes) == null ? void 0 : u.supported_features) == null || Number(l.attributes.supported_features) & sg[i]);
});
function Ar(r, n, i) {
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
function Ys(r, n, i, l) {
  try {
    if (typeof r.formatEntityAttributeValueToParts == "function") {
      const [u, ...b] = r.formatEntityAttributeValueToParts(n, i, l).map((m) => m.value);
      return { number: u, unit: b.join("").trim() };
    }
  } catch {
  }
  return { number: oe(l, r.locale), unit: Ar(r, n, i) };
}
function _h(r, n, i, l) {
  try {
    if (typeof r.formatEntityAttributeValue == "function") return r.formatEntityAttributeValue(n, i, l);
  } catch {
  }
  const u = Ys(r, n, i, l);
  return (u.number + " " + u.unit).trim();
}
function nr(r, n) {
  var l;
  try {
    if (typeof r.formatEntityState == "function") return r.formatEntityState(n);
  } catch {
  }
  const i = (l = n.attributes) == null ? void 0 : l.unit_of_measurement;
  return Q1[n.state] || (i && ye(n.state) ? oe(n.state, r.locale) + " " + i : n.state);
}
function _r(r, n) {
  var i;
  try {
    if (typeof r.formatEntityName == "function") return r.formatEntityName(n, { type: "entity" });
  } catch {
  }
  return ((i = n.attributes) == null ? void 0 : i.friendly_name) || n.entity_id;
}
const Ch = (r) => r < 3 ? "low" : r < 6 ? "moderate" : r < 8 ? "high" : r < 11 ? "very_high" : "extreme", Fs = (r) => Hu.find(([, n]) => r <= n)[0];
function Cg(r, n) {
  if (n === "Beaufort") return Math.round(r);
  const i = n ? rg[n] : void 0;
  if (i === void 0) return;
  const l = ng.findIndex((u) => r * i < u);
  return l === -1 ? 12 : l;
}
const Ah = (r, n) => {
  const i = n ? ig[n] : void 0;
  return i === void 0 ? void 0 : r * i;
}, Lh = (r) => Object.keys(r.states || {}).find((n) => {
  var i, l;
  return n.startsWith("sensor.") && ((l = (i = r.entities) == null ? void 0 : i[n]) == null ? void 0 : l.platform) === "moon";
}), Oc = (r) => Object.values(r.states || {}).filter((n) => {
  var i, l;
  return n.entity_id.startsWith("sensor.") && ((i = n.attributes) == null ? void 0 : i.device_class) === "precipitation" && ["total", "total_increasing"].includes(((l = n.attributes) == null ? void 0 : l.state_class) ?? "") && ei(r, n.entity_id);
}).map((n) => n.entity_id).sort()[0];
function Ag(r) {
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
const Uu = (r, n, i) => {
  var u, b, m;
  const l = (b = (u = r.entities) == null ? void 0 : u[i]) == null ? void 0 : b.platform;
  return !!l && !!((m = n[l]) != null && m.includes(og));
};
function Lg(r, n) {
  const i = /* @__PURE__ */ new Map();
  return Object.values(r.states || {}).filter((l) => {
    var u;
    return l.entity_id.startsWith("sensor.") && Js.includes(((u = l.attributes) == null ? void 0 : u.device_class) ?? "") && ei(r, l.entity_id) && Uu(r, n, l.entity_id);
  }).sort((l, u) => l.entity_id.localeCompare(u.entity_id)).forEach((l) => {
    i.has(l.attributes.device_class) || i.set(l.attributes.device_class, l.entity_id);
  }), Js.map((l) => i.get(l)).filter(Boolean);
}
const Tg = (r, n) => Object.values(r.states || {}).filter((i) => {
  var l, u;
  return i.entity_id.startsWith("sensor.") && ei(r, i.entity_id) && Uu(r, n, i.entity_id) && (((u = (l = r.entities) == null ? void 0 : l[i.entity_id]) == null ? void 0 : u.translation_key) ?? i.entity_id).toLowerCase().includes("pollen");
}).map((i) => i.entity_id).sort();
function Th(r, n, i) {
  const l = Math.max(n - r, 1e-6), u = i[i.length - 1], b = i.find((E) => l / E <= 4) ?? u * Math.ceil(l / (4 * u)), m = Math.floor(r / b) * b;
  let w = Math.ceil(n / b) * b;
  w === m && (w = m + b);
  const T = [];
  for (let E = m; E <= w + b / 1e3; E += b) T.push(E);
  return { min: m, max: w, ticks: T };
}
const Dg = (r, n, i) => {
  const l = (m) => [1, 3, 5].map((w) => parseInt(m.slice(w, w + 2), 16)), u = l(r), b = l(n);
  return "rgb(" + u.map((m, w) => Math.round(m + (b[w] - m) * i)).join(", ") + ")";
}, Eg = (r, n, i, l) => {
  const u = i * Math.abs(1 - 2 * l), b = l < 0.5 ? 0 : 1;
  return "M " + r + " " + (n - i) + " A " + i + " " + i + " 0 0 0 " + r + " " + (n + i) + " A " + u + " " + i + " 0 0 " + b + " " + r + " " + (n - i) + " Z";
}, ya = ({ icon: r, name: n, sub: i, visual: l, double: u, backdrop: b, cls: m, zone: w, callouts: T }) => '<div class="wbCard wbSquare' + (u ? " wbDouble" : "") + (b ? " wbHasBackdrop" : "") + (w != null ? " wbZoned" : "") + (m ? " " + m : "") + '">' + (b ? '<div class="wbBackdrop" aria-hidden="true">' + b + "</div>" : "") + '<div class="wbHead"><div class="wbChip wbPlain">' + Ou(r) + '</div><div class="wbText"><span class="wbName">' + Tt(n) + "</span>" + (i ? '<span class="wbSub">' + Tt(i) + "</span>" : "") + "</div></div>" + (w != null ? '<div class="wbZone">' + w + "</div>" + (T != null && T.length ? '<div class="wbCallouts">' + T.slice(0, 3).map((E) => Array.isArray(E) ? '<span class="wbCallout"><span>' + Tt(E[0]) + "</span><span>" + Tt(E[1]) + "</span></span>" : '<span class="wbCallout wbAdvice"><span>' + Tt(E) + "</span></span>").join("") + "</div>" : "") : '<div class="wbVisual">' + l + "</div>") + "</div>", Ws = (r) => '<div class="wbZoneM">' + r + "</div>", ro = (r, n) => '<div class="wbValue"><span class="wbNum">' + Tt(r) + "</span>" + (n ? '<span class="wbUnitV">' + Tt(n) + "</span>" : "") + "</div>";
function Bg(r) {
  const n = r.max - r.min || 1, i = (w) => 100 - (Math.min(r.max, Math.max(r.min, w)) - r.min) / n * 100, l = (w) => w / Wi * 100 + "%", u = (w) => w.map((T) => T.t + "," + i(T.v)).join(" "), b = r.kind === "line" ? r.points : [];
  let m = '<div class="wbDayChart"><div class="wbDcSun">' + r.sun.map((w) => '<span class="wbDcSunMark" style="left:' + l(w.t) + '">' + lr(w.rise ? pe.sunsetUp : pe.sunsetDown) + Tt(w.label) + "</span>").join("") + "</div>";
  return m += '<div class="wbDcY">' + r.ticks.map((w) => '<span style="top:' + i(w) + '%">' + Tt(r.format(w)) + "</span>").join("") + "</div>", m += '<div class="wbDcPlot"><svg viewBox="0 0 ' + Wi + ' 100" preserveAspectRatio="none">' + r.night.map(([w, T]) => '<rect class="wbDcNight" x="' + w + '" y="0" width="' + (T - w) + '" height="100"></rect>').join("") + r.ticks.map((w) => '<line class="wbDcGrid" x1="0" x2="' + Wi + '" y1="' + i(w) + '" y2="' + i(w) + '" vector-effect="non-scaling-stroke"></line>').join("") + r.sun.map((w) => '<line class="wbDcSunLine" x1="' + w.t + '" x2="' + w.t + '" y1="0" y2="100" vector-effect="non-scaling-stroke"></line>').join("") + (r.past && r.past.length > 1 ? '<polyline class="wbDcPast" points="' + u(r.past) + '" vector-effect="non-scaling-stroke"></polyline>' : "") + (b.length > 1 ? '<polygon class="wbDcArea" points="' + b[0].t + ",100 " + u(b) + " " + b[b.length - 1].t + ',100"></polygon><polyline class="wbDcLine" points="' + u(b) + '" vector-effect="non-scaling-stroke"></polyline>' : "") + (r.now ? '<line class="wbDcNow" x1="' + r.now.t + '" x2="' + r.now.t + '" y1="0" y2="100" vector-effect="non-scaling-stroke"></line>' : "") + "</svg>" + (r.kind === "bars" ? r.points.filter((w) => w.v > 0).map((w) => '<i class="wbDcBar" style="left:' + l(w.t + 12) + ";width:" + l(36) + ";height:" + (100 - i(w.v)) + '%"></i>').join("") : "") + (r.now && r.kind === "line" ? '<i class="wbDcDot" style="left:' + l(r.now.t) + ";top:" + i(r.now.v) + '%"></i>' : "") + (r.peak ? '<span class="wbDcPeak" style="left:' + l(r.peak.t) + ";top:" + i(r.peak.v) + '%">' + Tt(r.peak.label) + "</span>" : "") + (r.note ? '<span class="wbDcNote">' + Tt(r.note) + "</span>" : "") + "</div>", m += '<div class="wbDcX">' + r.hours.map((w) => '<span class="' + (w.minor ? "wbMinor" : "") + '" style="left:' + l(w.t) + '">' + Tt(w.label) + "</span>").join("") + "</div></div>", m;
}
function Dh(r, n, i = 120, l = 300) {
  const m = r.map((O) => O.value), w = Math.min(...m), T = Math.max(...m), E = T - w || 1, _ = (O) => O / (r.length - 1) * l, D = (O) => 18 + (1 - (O - w) / E) * (i - 18 - 18), F = r.map((O, et) => [_(et), D(O.value)]), k = F.length > 2 ? Du(F) : "M" + F.map((O) => O[0].toFixed(1) + " " + O[1].toFixed(1)).join("L"), U = m.indexOf(T), K = m.indexOf(w), j = (O) => O === 0 ? "start" : O === r.length - 1 ? "end" : "middle";
  return '<svg class="wbChart" viewBox="0 0 ' + l + " " + i + '" aria-hidden="true">' + Eu(l, 18, i - 18) + ('<path class="wbArea" d="' + k + "L" + l + " " + (i - 18) + "L0 " + (i - 18) + 'Z"></path>') + '<path class="wbLine" d="' + k + '" vector-effect="non-scaling-stroke"></path><text x="' + _(U) + '" y="' + (D(T) - 6) + '" text-anchor="' + j(U) + '">' + Tt(n(T)) + '</text><text x="' + _(K) + '" y="' + (D(w) + 14) + '" text-anchor="' + j(K) + '">' + Tt(n(w)) + '</text><text x="0" y="' + i + '" text-anchor="start">' + Tt(r[0].label) + '</text><text x="' + l + '" y="' + i + '" text-anchor="end">' + Tt(r[r.length - 1].label) + "</text></svg>";
}
function Pg(r, n) {
  const b = r.map((D) => D.value).concat([]), m = Math.min(...b) - 2, w = Math.max(...b) + 1, T = w - m || 1, E = 300 / r.length, _ = (D) => (1 - (D - m) / T) * 104;
  return '<svg class="wbChart" viewBox="0 0 300 120" aria-hidden="true">' + r.map((D, F) => '<rect class="wbBar' + (D.now ? " wbNowBar" : "") + '" x="' + (F * E + E * 0.2) + '" y="' + _(D.value) + '" width="' + E * 0.6 + '" height="' + (104 - _(D.value)) + '" rx="6"></rect><text x="' + (F * E + E / 2) + '" y="120" text-anchor="middle">' + Tt(D.label) + "</text>").join("") + "</svg>";
}
const Rg = [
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
], Hg = [[60, 92, 2.2], [72, 98, 1.6], [48, 100, 1.5], [85, 88, 1.8], [38, 92, 1.3], [66, 84, 1.2], [95, 80, 1.3], [25, 40, 1.4], [82, 30, 1.3], [55, 108, 1.2]], Eh = [[54.4, 95, 1.8], [44.5, 56.6, 1.5], [33.5, 56.6, 1.1], [23.7, 40.1, 1.1]], Og = [[30, 62], [48, 48], [72, 60], [96, 82], [86, 112], [30, 108], [16, 86]];
let Ng = 0;
function Bh(r, { getHass: n, entityId: i, style: l = "bitmap", motion: u = !0, cards: b, onOpen: m, hoursWindow: w, radarSource: T } = {}) {
  var ls, En;
  const E = "wb" + ++Ng + "-", _ = document.createElement("div");
  _.className = "wb", _.dataset.style = l;
  const D = document.createElement("div");
  D.className = "wbBento", _.appendChild(D), r.replaceChildren(_);
  const F = document.createElement("div");
  F.className = "wb wbPopup", F.dataset.style = l, F.hidden = !0;
  const k = ["aq_tile", "pollen_tile", "radar_tile"], U = ["current", "hourly", "sun", "pollen_tile", "moon", "uv_index", "aq_tile", "humidity", "pressure", "wind", "visibility", "radar_tile", "compared_to_average", "precipitation", "air_quality"].filter((p) => !b || b.includes(p)), K = { current: "wide", hourly: "wide", compared_to_average: "double" }, j = ["sun", "moon", "uv_index", "aq_tile", "pollen_tile", "humidity", "pressure", "wind"], O = {};
  U.forEach((p) => {
    const g = document.createElement("div");
    g.className = "wbItem", g.dataset.card = p, g.dataset.size = K[p] || "tile", g.hidden = !0, j.includes(p) && (g.dataset.xl = ""), D.appendChild(g), O[p] = { el: g, html: null };
  });
  let et = !1, ot = null, ft = 0, tt = -1, q = !1, z = null, nt = "";
  const gt = "homecore-next-view", Dt = (() => {
    try {
      return localStorage.getItem(gt);
    } catch {
      return null;
    }
  })(), dt = { graph: void 0, range: { preset: "day" }, picking: !1, openDay: void 0, opener: void 0, dayMode: "temperature", hourlyMode: "temperature", hourlyView: Dt === "bars" ? "bars" : "strip", aq: void 0 }, $ = { todayHistory: void 0, rain: void 0, temperatureHistory: void 0, pressureHistory: void 0, aqHistory: void 0, categories: void 0, lastFetch: 0 };
  let Wt = /* @__PURE__ */ new Date(), Z = /* @__PURE__ */ new Date();
  const it = {}, ct = {}, wt = {}, N = (p) => {
    var g;
    return ((g = wt[p]) == null ? void 0 : g.forecast) ?? [];
  }, st = (p, g) => {
    var v;
    return wt[g] ? (v = p.states) == null ? void 0 : v[wt[g].entityId] : void 0;
  };
  function ht(p) {
    const g = ct[p];
    g && (g.unsub.then((v) => {
      typeof v == "function" && v();
    }).catch(() => {
    }), delete ct[p]), wt[p] && delete wt[p];
  }
  function xt(p, g, v) {
    var B;
    if (typeof ((B = p.connection) == null ? void 0 : B.subscribeMessage) != "function") return;
    const x = { entityId: v };
    try {
      x.unsub = Promise.resolve(p.connection.subscribeMessage((V) => {
        et || ct[g] !== x || (V != null && V.forecast ? wt[g] = { entityId: v, forecast: V.forecast } : delete wt[g], jr());
      }, { type: "weather/subscribe_forecast", forecast_type: g, entity_id: v }));
    } catch (V) {
      x.unsub = Promise.reject(V);
    }
    x.unsub.catch(() => {
      ct[g] === x && delete ct[g];
    }), ct[g] = x;
  }
  function _t(p, g) {
    var v;
    for (const x of ["daily", "hourly"]) {
      const B = _g(p, g, x);
      ((v = ct[x]) == null ? void 0 : v.entityId) !== (B == null ? void 0 : B.entity_id) && (ht(x), B && xt(p, x, B.entity_id));
    }
  }
  const Ut = (p, g, v, x = !1) => p.callWS({
    type: "history/history_during_period",
    start_time: v.toISOString(),
    end_time: (/* @__PURE__ */ new Date()).toISOString(),
    entity_ids: [g],
    minimal_response: x,
    no_attributes: x,
    significant_changes_only: !1
  });
  async function ee(p, g) {
    var Y, X, G;
    const v = Ge(p, g, "pressure");
    if (!v) return;
    const x = v.stateObj.entity_id, B = await Ut(p, x, new Date(Date.now() - 3 * de)), V = (G = (X = (Y = B == null ? void 0 : B[x]) == null ? void 0 : Y.find((at) => {
      var lt;
      return typeof ((lt = at.a) == null ? void 0 : lt.pressure) == "number";
    })) == null ? void 0 : X.a) == null ? void 0 : G.pressure;
    $.pressureHistory = typeof V == "number" ? { entityId: x, value: V } : void 0;
  }
  async function _e(p, g) {
    var X;
    const v = Ge(p, g, "temperature");
    if (!v) return;
    const x = v.stateObj.entity_id, B = Lr(/* @__PURE__ */ new Date()), V = await Ut(p, x, new Date(B.getTime() - z1 * Pa)), Y = /* @__PURE__ */ new Map();
    for (const G of (V == null ? void 0 : V[x]) ?? []) {
      const at = (X = G.a) == null ? void 0 : X.temperature, lt = new Date((G.lc ?? G.lu) * 1e3);
      if (typeof at != "number" || lt >= B) continue;
      const kt = lt.toDateString();
      Y.set(kt, Math.max(Y.get(kt) ?? -1 / 0, at));
    }
    $.temperatureHistory = { entityId: x, dailyHighs: [...Y.values()], days: [...Y.entries()].map(([G, at]) => ({ date: new Date(G), high: at })) };
  }
  async function ut(p) {
    const g = Oc(p);
    if (!g) return;
    const v = await p.callWS({ type: "recorder/statistic_during_period", statistic_id: g, rolling_window: { duration: { hours: 24 } } });
    $.rain = { entityId: g, change: (v == null ? void 0 : v.change) ?? void 0 };
  }
  function Br() {
    const p = n == null ? void 0 : n();
    if (!p || et || typeof p.callWS != "function") return;
    const g = Ga(p);
    $.lastFetch = Date.now(), [ee(p, g), _e(p, g), ut(p)].forEach((v) => v.then(() => jr(), () => {
    }));
  }
  async function Pr() {
    const p = n == null ? void 0 : n();
    if (!p) return;
    const g = Ge(p, Ga(p), "temperature");
    if (!g) return;
    const v = g.stateObj.entity_id, x = Lr(/* @__PURE__ */ new Date());
    try {
      const B = await Ut(p, v, x), V = (Y) => ((B == null ? void 0 : B[v]) ?? []).map((X) => {
        var G;
        return { time: X.lu * 1e3, value: (G = X.a) == null ? void 0 : G[Y] };
      }).filter((X) => typeof X.value == "number");
      $.todayHistory = { day: x.toDateString(), fetched: Date.now(), temperature: V("temperature"), humidity: V("humidity") }, jr();
    } catch {
    }
  }
  async function za(p) {
    const g = n == null ? void 0 : n();
    if (g)
      try {
        const v = await Ut(g, p, new Date(Date.now() - 24 * de), !0), x = ((v == null ? void 0 : v[p]) ?? []).filter((V) => ye(V.s)), B = Math.max(1, Math.ceil(x.length / 48));
        $.aqHistory = { entityId: p, points: x.filter((V, Y) => Y % B === 0).map((V) => ({ label: pa(new Date(V.lu * 1e3), g), value: Number(V.s) })) }, jr();
      } catch {
      }
  }
  function ba(p) {
    $.categories === void 0 && ($.categories = null, Promise.resolve().then(() => p.callWS({ type: "integration/descriptions" })).then((g) => {
      $.categories = Ag(g);
    }, () => {
      $.categories = {};
    }).then(() => jr()));
  }
  function Ga(p) {
    var v;
    const g = Object.keys(p.states || {}).filter((x) => x.startsWith("weather.") && ei(p, x)).sort();
    return i && ((v = p.states) != null && v[i]) ? [i, ...g.filter((x) => x !== i)] : g;
  }
  const Vt = (p) => $.categories ? { air: Lg(p, $.categories), pollen: Tg(p, $.categories) } : { air: [], pollen: [] };
  function xe(p, g, v, x) {
    if (l === "line") return '<span class="wbWx wbS' + g + ' wbLineIcon" aria-hidden="true">' + Pc(p, v || p === "clear-night") + "</span>";
    if (l === "smooth") {
      const B = _u(p, g === 90, v, E + "g-" + x);
      return '<span class="wbWx wbS' + g + " wb" + B.k[0].toUpperCase() + B.k.slice(1) + (B.night ? " wbNight" : "") + '" aria-hidden="true">' + B.svg + "</span>";
    }
    return '<span class="wbWx wbS' + g + '" aria-hidden="true"><canvas data-wb-wx="' + Tt(hu(p, v)) + '" data-size="' + g + '"></canvas></span>';
  }
  const _o = () => N("daily").filter((p) => p.templow != null).slice(0, O1);
  function lo(p, g) {
    const v = new Date(g.datetime), x = /* @__PURE__ */ new Date();
    return Zn(v, x) ? St.today : Zn(v, new Date(x.getTime() + Pa)) ? St.tomorrow : kh(v, p);
  }
  const zi = (p, g, v) => v === 0 ? lo(p, g) : kh(new Date(g.datetime), p);
  function wn(p, g) {
    var lt, kt, Nt, Ot;
    const v = Sg(p, g);
    if (!v) return "";
    const x = _o(), B = dt.openDay !== void 0 ? x[dt.openDay] : void 0, V = Ge(p, g, "temperature"), Y = x[0], X = Y && Zn(new Date(Y.datetime), /* @__PURE__ */ new Date()), G = ((kt = (lt = p.config) == null ? void 0 : lt.unit_system) == null ? void 0 : kt.temperature) || ((Nt = v.attributes) == null ? void 0 : Nt.temperature_unit) || "";
    let at = '<div class="wbCard wbWeather' + (B ? " wbIsOpen" : "") + '"><div class="wbClosed"' + (B ? " inert" : "") + '><div class="wbNow">' + (m ? '<button class="wbCurrent wbOpenPage" data-wb="open-page" data-wb-focus="open-page" aria-label="' + Tt(St.openPage) + '">' : '<div class="wbCurrent">') + xe(v.state, 90, kg(p), "now") + '<div class="wbTempBlock">' + (V && ye(V.value) ? '<div class="wbTemp"><span class="wbDeg">' + Tt(oe(Math.round(Number(V.value)), p.locale)) + '</span><span class="wbUnit">' + Tt(G) + "</span></div>" : "") + '<div class="wbPlace">' + Tt(((Ot = p.config) == null ? void 0 : Ot.location_name) ?? "") + "</div></div>" + (m ? "</button>" : "</div>") + '<div class="wbCondition"><div class="wbCondName">' + Tt(nr(p, v)) + "</div>" + (X && Y.templow != null ? '<div class="wbRange">' + Tt(ua(St.range, { high: Te(p, Y.temperature), low: Te(p, Y.templow) })) + "</div>" : "") + "</div></div>";
    if (at += Mt(p) + Rr(p), x.length) {
      const Et = X && V && ye(V.value) ? Te(p, V.value) : "", $t = (Bt, mt, It) => Bt === 0 && Et ? '<span class="wbAsDay">' + Tt(mt) + '</span><span class="wbAsNow">' + Tt(It) + "</span>" : Tt(mt);
      at += '<div class="wbColumns" role="list">' + x.map((Bt, mt) => '<button class="wbColumn" role="listitem" data-wb="day" data-index="' + mt + '" data-wb-focus="col-' + mt + '"><span class="wbDay">' + $t(mt, zi(p, Bt, mt), St.now) + "</span>" + xe(Bt.condition ?? "cloudy", 60, !1, "col" + mt) + '<span class="wbTemps"><span class="wbHi">' + $t(mt, Te(p, Bt.temperature), Et) + '</span><span class="wbLo">' + Tt(Te(p, Bt.templow)) + "</span></span></button>").join("") + "</div>", at += '<div class="wbHalves" role="list">' + x.map((Bt, mt) => '<button class="wbTile" role="listitem" data-wb="day" data-index="' + mt + '" data-wb-focus="half-' + mt + '">' + xe(Bt.condition ?? "cloudy", 40, !1, "half" + mt) + '<span class="wbText"><span class="wbName">' + Tt(lo(p, Bt)) + '</span><span class="wbSub">' + Tt(ua(St.highLow, { high: Te(p, Bt.temperature), low: Te(p, Bt.templow) })) + "</span></span></button>").join("") + "</div>";
    }
    return at + "</div>" + (B ? yn(p, g, B) : "") + "</div>";
  }
  const Fo = {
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
  }, $a = {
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
  function Gi(p) {
    const g = Date.now(), v = N("hourly").filter((kt) => new Date(kt.datetime).getTime() > g - de).slice(0, 13);
    if (v.length < 2) return "";
    const x = (kt) => pa(new Date(kt.datetime), p), B = (kt) => Fo[kt.condition] || "", V = (kt) => $a[kt.condition] || kt.condition;
    let Y = B(v[0]);
    if (!Y) return "";
    let X = v[0], G = 0;
    for (const kt of v.slice(1))
      G === 2 || V(kt) === V(X) || !B(kt) || (Y += (G ? " and " : ", ") + B(kt) + " from " + x(kt), X = kt, G++);
    const at = Number(v[0].temperature), lt = v.filter((kt) => ye(kt.temperature));
    if (ye(at) && lt.length) {
      const kt = lt.reduce((Ot, Et) => Number(Et.temperature) < Number(Ot.temperature) ? Et : Ot), Nt = lt.reduce((Ot, Et) => Number(Et.temperature) > Number(Ot.temperature) ? Et : Ot);
      at - Number(kt.temperature) >= 3 ? Y += ", down to " + Te(p, kt.temperature) + " by " + x(kt) : Number(Nt.temperature) - at >= 3 && (Y += ", up to " + Te(p, Nt.temperature) + " by " + x(Nt));
    }
    return Y[0].toUpperCase() + Y.slice(1) + ".";
  }
  const Mt = (p) => {
    const g = Gi(p);
    return g ? '<div class="wbSummary"><p class="wbSummaryText">' + Tt(g) + "</p></div>" : "";
  };
  function Rr(p) {
    const [g, v] = Os[w == null ? void 0 : w()] || Os.day, x = Date.now(), B = N("hourly").filter((V) => {
      const Y = new Date(V.datetime), X = Y.getHours();
      return Y.getTime() > x - de / 2 && X >= g && X < v && ye(V.temperature);
    }).slice(0, 4);
    return B.length ? '<div class="wbNextHours" role="list">' + B.map((V, Y) => '<div class="wbHour" role="listitem"><span class="wbHourTime">' + Tt(pa(new Date(V.datetime), p)) + "</span>" + xe(V.condition ?? "cloudy", 40, V.is_daytime === !1, "hr" + Y) + '<span class="wbHourTemp">' + Tt(Te(p, V.temperature)) + "</span></div>").join("") + "</div>" : "";
  }
  function ai(p) {
    const g = p.getTime(), v = Date.now() - de;
    return N("hourly").filter((x) => {
      const B = new Date(x.datetime).getTime();
      return B >= g && B < g + Pa && B > v;
    });
  }
  function $i(p) {
    if (!p.length) return ["temperature"];
    const g = ["temperature"];
    return p.some((v) => v.precipitation != null || v.precipitation_probability != null) && g.push("precipitation"), p.some((v) => v.humidity != null) && g.push("humidity"), g;
  }
  function yn(p, g, v) {
    const x = Lr(new Date(v.datetime)), B = ai(x), V = $i(B), Y = V.includes(dt.dayMode) ? dt.dayMode : "temperature", X = (G) => G === "humidity" ? St.humidity : St.modes[G];
    return '<div class="wbOpen" data-wb-open="day"><div class="wbOpenHead">' + xe(v.condition ?? "cloudy", 40, !1, "open") + '<div class="wbText"><span class="wbName">' + Tt(lo(p, v)) + '</span><span class="wbSub">' + Tt(ua(St.highLow, { high: Te(p, v.temperature), low: Te(p, v.templow) })) + '</span></div><button class="wbBack" title="' + Tt(St.back) + '" data-wb="close-day" data-wb-focus="back-day">' + lr(pe.back) + "</button></div>" + (V.length > 1 ? '<div class="wbDayTabs"><div class="wbSegments" role="group">' + V.map((G) => '<button aria-pressed="' + (G === Y) + '" data-wb="day-mode" data-mode="' + G + '" data-wb-focus="day-mode-' + G + '">' + Tt(X(G)) + "</button>").join("") + "</div></div>" : "") + '<div class="wbGraph">' + Bg(Hr(p, g, x, B, Y)) + "</div></div>";
  }
  function Hr(p, g, v, x, B) {
    var cs;
    const V = v.getTime(), Y = Date.now(), X = Zn(v, /* @__PURE__ */ new Date()), G = (re) => (re - V) / oa, at = (re) => pa(new Date(re), p), lt = (re) => new Date(re.datetime).getTime(), kt = [0, 3, 6, 9, 12, 15, 18, 21].map((re) => ({ t: re * 60, label: at(V + re * de), minor: re % 6 !== 0 })), { rise: Nt, set: Ot } = Kn(p, v), Et = [], $t = [];
    Nt && (Et.push({ t: G(Nt.getTime()), label: at(Nt.getTime()), rise: !0 }), $t.push([0, G(Nt.getTime())])), Ot && (Et.push({ t: G(Ot.getTime()), label: at(Ot.getTime()), rise: !1 }), $t.push([G(Ot.getTime()), Wi]));
    const Bt = ti(p);
    !Nt && !Ot && Bt && tl(new Date(V + Pa / 2), Bt.lat, Bt.lon) < 0 && $t.push([0, Wi]);
    const mt = X ? G(Y) : void 0, It = { hours: kt, sun: Et, night: $t };
    if (!x.length && !X) return { ...It, kind: "line", points: [], min: 0, max: 1, ticks: [], format: String, note: St.noHourly };
    if (B === "precipitation") {
      const re = x.some((We) => We.precipitation_probability != null), Ye = x.map((We) => ({ t: G(lt(We)), v: Number((re ? We.precipitation_probability : We.precipitation) ?? 0) })), Xa = Ar(p, st(p, "hourly"), "precipitation"), uo = Math.max(0, ...Ye.map((We) => We.v)), gi = re ? 100 : Th(0, Math.max(uo, 1), [0.5, 1, 2, 5, 10]).max, ds = (We) => re ? oe(We, p.locale) + "%" : oe(We, p.locale, { maximumFractionDigits: 1 }) + " " + Xa, yr = Ye.find((We) => We.v === uo);
      return {
        ...It,
        kind: "bars",
        points: Ye,
        min: 0,
        max: gi,
        ticks: [0, gi / 2, gi],
        format: ds,
        now: mt !== void 0 ? { t: mt, v: 0 } : void 0,
        peak: yr && uo > 0 ? { t: yr.t + 30, v: yr.v, label: ds(yr.v) } : void 0,
        note: uo > 0 ? void 0 : St.noRain
      };
    }
    const qt = B === "humidity" ? "humidity" : "temperature", De = x.filter((re) => re[qt] != null && (!X || lt(re) >= Y)).map((re) => ({ t: G(lt(re)), v: Number(re[qt]) }));
    let Pt, ge = [];
    if (mt !== void 0) {
      const re = Ge(p, g, qt);
      re && ye(re.value) && (Pt = { t: mt, v: Number(re.value) }, De.unshift(Pt)), ge = (((cs = $.todayHistory) == null ? void 0 : cs.day) === v.toDateString() ? $.todayHistory[qt] : []).filter((Xa) => Xa.time <= Y).map((Xa) => ({ t: Math.max(0, G(Xa.time)), v: Xa.value })), Pt && ge.length && ge.push(Pt);
    }
    const ve = [...ge, ...De];
    if (!ve.length) return { ...It, kind: "line", points: [], min: 0, max: 1, ticks: [], format: String, note: St.noHourly };
    const Fa = ve.map((re) => re.v), Do = Th(Math.min(...Fa), Math.max(...Fa), qt === "humidity" ? [5, 10, 20, 25] : [1, 2, 5, 10]);
    qt === "humidity" && (Do.min = Math.max(0, Do.min), Do.max = Math.min(100, Do.max), Do.ticks = Do.ticks.filter((re) => re >= 0 && re <= 100));
    const Bn = qt === "humidity" ? (re) => oe(re, p.locale) + "%" : (re) => Te(p, re), Pn = qt === "temperature" ? ve.reduce((re, Ye) => Ye.v > re.v ? Ye : re) : void 0;
    return { ...It, kind: "line", points: De, past: ge, ...Do, format: Bn, now: Pt, peak: Pn ? { ...Pn, label: Bn(Pn.v) } : void 0 };
  }
  function Ce(p) {
    const g = ["temperature"];
    return p.some((v) => v.precipitation_probability != null || v.precipitation != null) && g.push("precipitation"), p.some((v) => v.wind_speed != null) && g.push("wind"), g;
  }
  function xn(p, g, v = hh) {
    var V, Y;
    const x = N("daily"), B = [];
    for (let X = 0; X < v; X++) for (const G of [!1, !0]) {
      const at = p.getTime() + (X * 24 + (G ? 12 : 0)) * de, lt = at + 12 * de, kt = {};
      g.forEach((Ot) => {
        const Et = new Date(Ot.datetime).getTime();
        Ot.condition && Et >= at && Et < lt && (kt[Ot.condition] = (kt[Ot.condition] ?? 0) + (V1.has(Ot.condition) ? 2 : 1));
      });
      let Nt = (V = Object.entries(kt).sort((Ot, Et) => Et[1] - Ot[1])[0]) == null ? void 0 : V[0];
      if (!Nt) {
        const Ot = new Date(at).toDateString();
        Nt = ((Y = x.find((Et) => new Date(Et.datetime).toDateString() === Ot)) == null ? void 0 : Y.condition) ?? "cloudy";
      }
      B.push({ cond: G && Nt === "sunny" ? "clear-night" : Nt, night: G });
    }
    return B;
  }
  function Ra(p, g, v) {
    const x = st(p, "hourly"), B = g.precipitation_probability != null ? oe(g.precipitation_probability, p.locale) + "%" : "", V = g.precipitation ? oe(g.precipitation, p.locale) + " " + Ar(p, x, "precipitation") : "";
    switch (v) {
      case "precipitation":
        return B ? [B, V] : [V || "–", ""];
      case "wind":
        return g.wind_speed != null ? [oe(Math.round(g.wind_speed), p.locale), Ar(p, x, "wind_speed")] : ["–", ""];
      default:
        return [Te(p, g.temperature), (g.precipitation_probability ?? 0) >= 20 ? B : ""];
    }
  }
  function ae(p, g, v) {
    const [x, B] = Os[w == null ? void 0 : w()] || Os.day, V = [];
    for (let Y = 0; Y < 4 && V.length < 3; Y++) {
      const X = /* @__PURE__ */ new Date();
      X.setHours(0, 0, 0, 0), X.setDate(X.getDate() + Y);
      const G = new Date(X);
      G.setHours(B, 0, 0, 0), X.setHours(x, 0, 0, 0), !(G.getTime() <= v || !g.some((at) => {
        const lt = new Date(at.datetime).getTime();
        return lt >= X.getTime() && lt <= G.getTime();
      })) && V.push({ a: X.getTime(), b: G.getTime(), label: lo(p, { datetime: X.toISOString() }) });
    }
    return V;
  }
  function Wo(p, g, v, x, B, V) {
    const Y = (v.b - g.a) / de, X = (mt) => ((mt - g.a) / de).toFixed(3), G = 80, at = 32, lt = [];
    for (const mt = new Date(g.a - Pa); mt.getTime() < v.b + Pa; mt.setDate(mt.getDate() + 1)) {
      const { rise: It, set: qt } = Kn(p, new Date(mt));
      It && qt && lt.push({ rise: It.getTime(), set: qt.getTime() });
    }
    const kt = (mt, It) => G - (G - at) * Math.sin(Math.PI * (It - mt.rise) / (mt.set - mt.rise)), Nt = (mt) => !lt.some((It) => mt >= It.rise && mt <= It.set);
    let Ot = "", Et = "", $t = "";
    lt.forEach((mt, It) => {
      const qt = [];
      for (let Pt = mt.rise; Pt <= mt.set; Pt += 15 * oa) qt.push(X(Pt) + "," + kt(mt, Pt).toFixed(2));
      qt.push(X(mt.set) + "," + G), Ot += '<polyline class="wbLineArc" points="' + qt.join(" ") + '"/>';
      const De = lt[It + 1];
      De && (Ot += '<rect class="wbLineNight" x="' + X(mt.set) + '" y="0" width="' + ((De.rise - mt.set) / de).toFixed(3) + '" height="100"/>'), [[mt.rise, "↑"], [mt.set, "↓"]].forEach(([Pt, ge]) => {
        Pt < g.a || Pt > v.b || (Et += '<line class="wbLineEdge" x1="' + X(Pt) + '" x2="' + X(Pt) + '" y1="0" y2="100"/>', $t += '<span class="wbLineTime" style="left:' + V(Pt) + '">' + ge + " " + Tt(pa(new Date(Pt), p)) + "</span>");
      });
    });
    const Bt = lt.find((mt) => B >= mt.rise && B <= mt.set);
    return '<svg class="wbLineArt" viewBox="0 0 ' + Y + ' 100" preserveAspectRatio="none" aria-hidden="true">' + Ot + Et + '<line class="wbLineHorizon" x1="0" x2="' + Y + '" y1="' + G + '" y2="' + G + '"/></svg>' + $t + (Bt ? '<span class="wbLineNow" style="left:' + V(B) + ";top:" + kt(Bt, B) + '%">' + Pc("sunny", !1) + "</span>" : "") + x.filter((mt) => mt.entry && !mt.now).map((mt) => '<span class="wbLineGlyph' + mt.edge + '" style="left:' + V(mt.t) + '">' + Pc(mt.entry.condition ?? "cloudy", Nt(mt.t)) + "</span>").join("");
  }
  function oi(p, g) {
    delete it.hourly;
    const v = dt.hourlyView === "bars" ? "bars" : "strip", x = '<div class="wbHeader"><h2 class="wbTitle">' + Tt(v === "bars" ? St.nextDays : St.nextHours) + '</h2><div class="wbSegments wbViews" role="group" aria-label="' + Tt(St.showAs) + '">' + ["strip", "bars"].map((Pt) => '<button aria-pressed="' + (Pt === v) + '" data-wb="hourly-view" data-view="' + Pt + '" data-wb-focus="hourly-view-' + Pt + '">' + Tt(St.views[Pt]) + "</button>").join("") + "</div></div>";
    if (v === "bars") return Ha(p, g, x);
    const B = N("hourly"), V = Math.floor(Date.now() / oa) * oa, Y = B.filter((Pt) => new Date(Pt.datetime).getTime() > V - de);
    if (!Y.length) return "";
    const X = Ce(Y), G = X.includes(dt.hourlyMode) ? dt.hourlyMode : "temperature", at = ae(p, B, V);
    if (!at.length) return "";
    const lt = at[0], kt = at[at.length - 1], Nt = (lt.b - lt.a) / de, Ot = (Pt) => "calc(var(--wb-u) * " + ((Pt - lt.a) / de).toFixed(3) + ")", Et = new Date(lt.a);
    Et.setHours(6, 0, 0, 0), Et.getTime() > lt.a && Et.setDate(Et.getDate() - 1);
    const $t = Math.ceil((kt.b - Et.getTime()) / Pa);
    l !== "line" && (it.hourly = { segs: xn(Et, B, $t), seed: Et.getDate(), columns: $t });
    const Bt = (Pt) => Pt === lt.a ? " wbFirst" : Pt === kt.b ? " wbLast" : "", mt = [];
    for (let Pt = lt.a; Pt < kt.b; ) {
      const ge = new Date(Pt);
      ge.setHours(24, 0, 0, 0);
      const ve = Math.min(ge.getTime(), kt.b);
      mt.push({ a: Pt, b: ve, label: lo(p, { datetime: new Date(Pt).toISOString() }), page: at.find((Fa) => Fa.a >= Pt && Fa.a < ve) || at.find((Fa) => Fa.a < ve && Fa.b > Pt) }), Pt = ve;
    }
    const It = V > lt.a && V < kt.b ? Math.floor((V - lt.a) / (2 * de)) * 2 : 0, qt = [];
    for (let Pt = lt.a; Pt <= kt.b; Pt += de) {
      const ge = new Date(Pt), ve = Bt(Pt);
      !ve && ge.getHours() % I1 || !ve && (Math.abs(lt.a - Pt) < 2 * de || Math.abs(kt.b - Pt) < 2 * de) || V >= lt.a && Math.abs(Pt - V) < 1.5 * de && !ve || qt.push({ t: Pt, edge: ve, label: pa(ge, p), entry: Pt >= V - de ? B.find((Fa) => new Date(Fa.datetime).getTime() === Pt) : void 0 });
    }
    V > lt.a && V < lt.b && qt.push({ t: V, edge: V - lt.a < de ? " wbFirst" : lt.b - V < de ? " wbLast" : "", label: St.now, entry: Y[0], now: !0 });
    const De = (Pt, ge) => '<span class="wbMark' + Pt.edge + (Pt.now ? " wbNowMark" : "") + '" style="left:' + Ot(Pt.t) + '">' + ge + "</span>";
    return '<div class="wbCard wbHc wbHourly">' + x + (X.length > 1 ? '<div class="wbTabs"><div class="wbSegments" role="group">' + X.map((Pt) => '<button aria-pressed="' + (Pt === G) + '" data-wb="hourly-mode" data-mode="' + Pt + '" data-wb-focus="hourly-mode-' + Pt + '">' + Tt(St.modes[Pt]) + "</button>").join("") + "</div></div>" : "") + '<div class="wbStripScroll wbPaged" tabindex="0" aria-label="' + Tt(St.nextHours) + '" data-span="' + Nt + '" data-start="' + It + '"><div class="wbStrip" style="--wb-u:calc(100cqw / ' + Nt + ");width:calc(var(--wb-u) * " + (kt.b - lt.a) / de + ')">' + // a stop every two hours (Matt, 1 Nov): a swipe settles on one, a flick runs on past several
    [...Array(Math.floor((kt.b - lt.a) / (2 * de)) + 1)].map((Pt, ge) => '<i class="wbSnap" style="left:' + Ot(lt.a + ge * 2 * de) + '"></i>').join("") + '<div class="wbDays">' + mt.map((Pt, ge) => {
      var ve;
      return '<span class="wbDaySpan" style="width:calc(var(--wb-u) * ' + ((Pt.b - Pt.a) / de).toFixed(3) + ')"><button class="wbDayName" data-wb="hours-day" data-hours="' + (ge === 0 ? It : ((((ve = Pt.page) == null ? void 0 : ve.a) ?? Pt.a) - lt.a) / de) + '" data-wb-focus="hours-day-' + ge + '">' + Tt(Pt.label) + "</button></span>";
    }).join("") + '</div><div class="wbRow wbTimes">' + qt.map((Pt) => De(Pt, Tt(Pt.label))).join("") + "</div>" + (l === "line" ? '<div class="wbSky wbLineSky">' + Wo(p, lt, kt, qt, V, Ot) : '<div class="wbSky"><div class="wbSkyArt" style="left:' + Ot(Et.getTime()) + ";width:calc(var(--wb-u) * " + $t * 24 + ')"><canvas data-wb-strip="hourly"' + (l === "smooth" ? "" : ' class="wbPixels"') + "></canvas></div>") + (V > lt.a ? '<i class="wbPast" style="width:' + Ot(Math.min(V, kt.b)) + '"></i><i class="wbNowLine" style="left:' + Ot(V) + '"></i>' : "") + mt.slice(1).map((Pt) => '<i class="wbMidnight" style="left:' + Ot(Pt.a) + '"></i>').join("") + '</div><div class="wbRow wbValues">' + qt.map((Pt) => {
      if (!Pt.entry) return "";
      const [ge, ve] = Ra(p, Pt.entry, G);
      return De(Pt, '<span class="wbPrimaryV">' + Tt(ge) + '</span><span class="wbSecondary">' + Tt(ve) + "</span>");
    }).join("") + "</div></div></div></div>";
  }
  function zt(p) {
    const g = F1, v = g.findIndex(([G]) => G >= p);
    if (v <= 0) return "rgb(" + g[v < 0 ? g.length - 1 : 0][1].join(",") + ")";
    const [x, B] = g[v - 1], [V, Y] = g[v], X = (p - x) / (V - x);
    return "rgb(" + B.map((G, at) => Math.round(G + (Y[at] - G) * X)).join(",") + ")";
  }
  function Ha(p, g, v) {
    var Ot;
    const x = N("daily").filter((Et) => ye(Et.templow) && ye(Et.temperature)).slice(0, 7);
    if (!x.length) return "";
    const B = Math.min(...x.map((Et) => Number(Et.templow))), V = Math.max(...x.map((Et) => Number(Et.temperature))), Y = Math.max(1, V - B), X = (Et) => Math.max(0, Math.min(100, (Et - B) / Y * 100)).toFixed(2), G = /F/.test(Ar(p, st(p, "daily"), "temperature")), at = (Et) => G ? (Et - 32) / 1.8 : Et, lt = "linear-gradient(90deg," + [0, 0.25, 0.5, 0.75, 1].map((Et) => zt(at(B + Et * Y)) + " " + Et * 100 + "%").join(",") + ")", kt = (Ot = Ge(p, g, "temperature")) == null ? void 0 : Ot.value;
    return '<div class="wbCard wbHc wbHourly wbBars' + (Ce(N("hourly").filter((Et) => new Date(Et.datetime).getTime() > Date.now() - de)).length > 1 ? " wbTabbed" : "") + '">' + v + '<div class="wbDayBars" role="list">' + x.map((Et, $t) => {
      const Bt = lo(p, Et), mt = Zn(new Date(Et.datetime), /* @__PURE__ */ new Date()), It = Number(Et.templow), qt = Number(Et.temperature);
      return '<div class="wbDayBar" role="listitem" aria-label="' + Tt(ua(St.rangeRow, { day: Bt, low: Te(p, It), high: Te(p, qt) })) + '"><span class="wbRangeDay">' + Tt(Bt) + "</span>" + xe(Et.condition, 40, !1, "r" + $t) + '<span class="wbRangeLo">' + Tt(Te(p, It)) + '</span><span class="wbRangeTrack"><i class="wbRangeFill" style="background:' + lt + ";clip-path:inset(0 " + (100 - X(qt)) + "% 0 " + X(It) + '% round 4px)"></i>' + (mt && ye(kt) ? '<i class="wbRangeNow" style="left:' + X(Number(kt)) + '%"></i>' : "") + '</span><span class="wbRangeHi">' + Tt(Te(p, qt)) + "</span></div>";
    }).join("") + "</div></div>";
  }
  const ri = [[-120, "#0d1530"], [-60, "#1c2550"], [-15, "#c9707a"], [30, "#f2a46a"], [60, "#b49bc8"], [90, "#5aa5e6"]], Ui = [[-90, "#5aa5e6"], [-60, "#a99bd0"], [-30, "#f0a54a"], [15, "#c45a5a"], [60, "#3a2a5c"], [120, "#0d1530"]], Oa = (p, g) => {
    if (g <= p[0][0]) return p[0][1];
    for (let v = 1; v < p.length; v++) if (g <= p[v][0]) {
      const [x, B] = p[v - 1], [V, Y] = p[v];
      return Dg(B, Y, (g - x) / (V - x));
    }
    return p[p.length - 1][1];
  }, Ne = (p, g, v) => {
    if (!g || !v) return ri[5][1];
    const x = (p.getTime() - v.getTime()) / oa;
    return x >= -90 ? Oa(Ui, x) : Oa(ri, (p.getTime() - g.getTime()) / oa);
  }, Yi = (p) => (p >= 60 ? Math.floor(p / 60) + "h " : "") + p % 60 + "m";
  function Or(p) {
    const g = Wt, { rise: v, set: x } = Kn(p, g), B = v && x ? Math.round((x.getTime() - v.getTime()) / oa) : 0, V = Math.floor(B / 60), Y = B % 60, X = (De) => De ? pa(De, p) : "–", G = new Date(g);
    G.setDate(G.getDate() + 1);
    const at = Kn(p, G), lt = at.rise && at.set ? Math.round((at.set.getTime() - at.rise.getTime()) / oa) : 0, kt = new Date(g);
    kt.setDate(kt.getDate() - 1);
    const Nt = !!(v && x && g >= v && g <= x), Ot = !!(v && g < v), Et = Nt ? v : Ot ? Kn(p, kt).set : x, $t = Nt ? x : Ot ? v : at.rise, Bt = Et && $t ? Math.min(1, Math.max(0, (g.getTime() - Et.getTime()) / ($t.getTime() - Et.getTime()))) : 0, mt = $t ? Math.max(0, Math.round(($t.getTime() - g.getTime()) / oa)) : 0, It = $t ? Yi(mt) : "–", qt = Nt ? St.untilSunset : St.untilSunrise;
    return ya({
      icon: pe.sunny,
      name: St.sun,
      sub: B ? ua(St.daylightShort, { hours: V, minutes: Y }) : void 0,
      cls: "wbSunTile",
      callouts: [[St.callout.riseTomorrow, X(at.rise)], [St.callout.setTomorrow, X(at.set)], ...lt ? [[St.callout.dayTomorrow, Math.floor(lt / 60) + "h " + lt % 60 + "m"]] : []],
      zone: '<div class="wbSunZone" style="background:' + Ne(g, v, x) + '"><svg class="wbSunTrack" data-up="' + (Nt ? 1 : 0) + '" data-f="' + Bt.toFixed(4) + '" aria-hidden="true"></svg><div class="wbSunCount"><span class="wbSunLeft">' + Tt(It) + '</span><span class="wbSunWord">' + Tt(qt) + '</span></div><span class="wbSunAt wbSunRise">' + Tt(X(v)) + '</span><span class="wbSunAt wbSunSet">' + Tt(X(x)) + "</span></div>" + // at M, the countdown alone (Matt, 10 Nov): M's zone has room for one line
      Ws(ro(It, ""))
    });
  }
  const Zi = 22;
  function Mn(p) {
    const g = Math.round(p.clientWidth), v = Math.round(p.clientHeight), x = Zi, B = x / 2, V = g + "x" + v + ":" + p.dataset.f + ":" + p.dataset.up;
    if (g < x * 3 || v < x * 3 || p.dataset.drawn === V) return;
    p.dataset.drawn = V;
    const Y = "M" + B + " " + (v - x) + "V" + x + "A" + B + " " + B + " 0 0 1 " + x + " " + B + "H" + (g - x) + "A" + B + " " + B + " 0 0 1 " + (g - B) + " " + x + "V" + (v - x), X = "M" + (g - B) + " " + (v - x) + "A" + B + " " + B + " 0 0 1 " + (g - x) + " " + (v - B) + "H" + x + "A" + B + " " + B + " 0 0 1 " + B + " " + (v - x), G = 16, at = 6, lt = "M" + G + " 0H" + (g - G) + "A" + G + " " + G + " 0 0 1 " + g + " " + G + "V" + (v - G) + "A" + G + " " + G + " 0 0 1 " + (g - G) + " " + v + "H" + G + "A" + G + " " + G + " 0 0 1 0 " + (v - G) + "V" + G + "A" + G + " " + G + " 0 0 1 " + G + " 0ZM" + (x + at) + " " + x + "A" + at + " " + at + " 0 0 0 " + x + " " + (x + at) + "V" + (v - x - at) + "A" + at + " " + at + " 0 0 0 " + (x + at) + " " + (v - x) + "H" + (g - x - at) + "A" + at + " " + at + " 0 0 0 " + (g - x) + " " + (v - x - at) + "V" + (x + at) + "A" + at + " " + at + " 0 0 0 " + (g - x - at) + " " + x + "Z", kt = p.dataset.up === "1", Nt = Number(p.dataset.f) || 0, Ot = "http://www.w3.org/2000/svg";
    p.setAttribute("viewBox", "0 0 " + g + " " + v);
    const Et = document.createElementNS(Ot, "path");
    Et.setAttribute("d", kt ? Y : X), p.replaceChildren(Et);
    const $t = Et.getTotalLength(), Bt = Et.getPointAtLength($t * Nt), mt = kt ? $t : 0;
    p.innerHTML = '<defs><mask id="' + E + 'sun-day"><path d="' + Y + '" fill="none" stroke="#fff" stroke-width="' + x * 2 + '"></path></mask><mask id="' + E + 'sun-done"><path d="' + Y + '" fill="none" stroke="#fff" stroke-width="' + x * 2 + '" stroke-dasharray="' + (kt ? (mt * Nt).toFixed(1) + " " + (mt + 1).toFixed(1) : "0 99999") + '"></path></mask></defs><path class="wbSunBand" fill-rule="evenodd" d="' + lt + '"></path><path class="wbSunBand wbSunDay" fill-rule="evenodd" d="' + lt + '" mask="url(#' + E + 'sun-day)"></path><path class="wbSunBand wbSunDone" fill-rule="evenodd" d="' + lt + '" mask="url(#' + E + 'sun-done)"></path><circle class="wbSunDot' + (kt ? "" : " wbSunNight") + '" cx="' + Bt.x.toFixed(1) + '" cy="' + Bt.y.toFixed(1) + '" r="' + B + '"></circle>';
  }
  const qo = typeof ResizeObserver == "function" ? new ResizeObserver((p) => p.forEach((g) => Mn(g.target))) : null;
  function ur() {
    qo == null || qo.disconnect(), _.querySelectorAll("svg.wbSunTrack").forEach((p) => {
      Mn(p), qo == null || qo.observe(p);
    });
  }
  function el(p, g, v) {
    const x = (Y) => E + "moon-" + Y, B = p > 0.995 ? "" : '<path class="wbMoonNight" filter="url(#' + x("terminator") + ')" d="' + Eg(61, 61, 57.9, p) + '"' + (g ? ' transform="translate(122 0) scale(-1 1)"' : "") + "></path>", V = (Y, X, G, at, lt, kt) => '<filter id="' + x(Y) + '" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="' + X + '" numOctaves="' + G + '" seed="' + at + '"></feTurbulence><feColorMatrix values="0.33 0.33 0.33 0 0 0.33 0.33 0.33 0 0 0.33 0.33 0.33 0 0 0 0 0 0 1"></feColorMatrix><feComponentTransfer>' + ["R", "G", "B"].map((Nt) => "<feFunc" + Nt + ' type="linear" slope="' + lt + '" intercept="' + kt + '"></feFunc' + Nt + ">").join("") + "</feComponentTransfer></filter>";
    return '<svg class="wbMoonArt" width="122" height="122" viewBox="0 0 122 122" aria-hidden="true"><defs><radialGradient id="' + x("fill") + '" cx="0.42" cy="0.38" r="0.68"><stop offset="0" stop-color="#ECECE8"></stop><stop offset="0.7" stop-color="#D2D2CD"></stop><stop offset="1" stop-color="#ACACA7"></stop></radialGradient><clipPath id="' + x("clip") + '"><circle cx="61" cy="61" r="54.9"></circle></clipPath><filter id="' + x("soften") + '" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2.6"></feGaussianBlur></filter><filter id="' + x("glow") + '" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.2"></feGaussianBlur></filter><filter id="' + x("terminator") + '" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="1"></feGaussianBlur></filter>' + V("mottle", "0.045", 4, 3, 1.8, -0.4) + V("grain", "1.2", 2, 7, 2, -0.5) + '</defs><g clip-path="url(#' + x("clip") + ')"><circle cx="61" cy="61" r="54.9" fill="url(#' + x("fill") + ')"></circle><g' + (v ? ' transform="rotate(180 61 61)"' : "") + '><g class="wbMaria" filter="url(#' + x("soften") + ')">' + Rg.map(([Y, X, G, at, lt, kt]) => '<ellipse cx="' + Y + '" cy="' + X + '" rx="' + G + '" ry="' + at + '" fill-opacity="' + kt + '" transform="rotate(' + lt + " " + Y + " " + X + ')"></ellipse>').join("") + "</g>" + Hg.map(([Y, X, G]) => '<circle class="wbCrater" cx="' + Y + '" cy="' + X + '" r="' + G + '"></circle>').join("") + '<g class="wbRays" filter="url(#' + x("glow") + ')">' + Og.map(([Y, X]) => '<line x1="54.4" y1="95" x2="' + Y + '" y2="' + X + '"></line>').join("") + '</g><g class="wbBrightSpots" filter="url(#' + x("glow") + ')">' + Eh.map(([Y, X, G]) => '<circle cx="' + Y + '" cy="' + X + '" r="' + G * 2 + '"></circle>').join("") + "</g>" + Eh.map(([Y, X, G]) => '<circle class="wbBrightCenter" cx="' + Y + '" cy="' + X + '" r="' + G + '"></circle>').join("") + '</g><rect class="wbMottle" width="122" height="122" filter="url(#' + x("mottle") + ')"></rect><rect class="wbGrain" width="122" height="122" filter="url(#' + x("grain") + ')"></rect>' + B + '</g><circle cx="61" cy="61" r="54.9" fill="none" stroke="#B4B4B4" stroke-width="0.2"></circle></svg>';
  }
  function Co(p) {
    const g = Z, v = ti(p), x = (v == null ? void 0 : v.lat) ?? 0, B = Hc(g), V = Lh(p), Y = V ? p.states[V] : void 0, X = bn(Y) && eg.includes(Y.state) ? Y.state : Mg(B.phase), { rise: G, set: at } = v ? xg(g, v.lat, v.lon) : {}, lt = B.phase > 0.5 != x < 0, kt = oe(Math.round(B.fraction * 100), p.locale) + "%", Nt = G ?? at;
    return Nt && pa(Nt, p), ya({
      icon: pe.night,
      name: St.moon,
      sub: St.phases[X],
      callouts: [...G ? [[St.callout.moonrise, pa(G, p)]] : [], ...at ? [[St.callout.moonset, pa(at, p)]] : [], [St.callout.lit, kt]],
      // at M, how much of it is lit (Matt, 10 Nov)
      zone: '<div class="wbMoonBox">' + el(B.fraction, lt, x < 0) + "</div>" + Ws(ro(oe(Math.round(B.fraction * 100), p.locale), "%"))
    });
  }
  function Ie(p, g) {
    var Et;
    const v = Ge(p, g, "wind_speed");
    if (!v || !ye(v.value)) return "";
    const x = Ge(p, g, "wind_gust_speed"), B = Ge(p, g, "wind_bearing"), V = B && ye(B.value) ? Number(B.value) : void 0, Y = Cg(Number(v.value), (Et = v.stateObj.attributes) == null ? void 0 : Et.wind_speed_unit), X = Ys(p, v.stateObj, "wind_speed", v.value), G = V !== void 0 ? St.cardinal[tg[((V + 11.25) / 22.5 | 0) % 16]] : void 0, at = x ? _h(p, x.stateObj, "wind_gust_speed", x.value) : void 0, lt = [G ? ua(St.windFrom, { direction: G }) : void 0, Y !== void 0 ? Y + " " + St.beaufort : void 0].filter(Boolean).join(" · ") || at, kt = ($t, Bt) => {
      const mt = ($t - 90) * Math.PI / 180;
      return [100 + Bt * Math.cos(mt), 100 + Bt * Math.sin(mt)];
    }, Nt = Array.from({ length: 36 }, ($t, Bt) => Bt * 10).map(($t) => {
      const Bt = $t % 90 === 0, [mt, It] = kt($t, 97), [qt, De] = kt($t, Bt ? 83 : 89);
      return '<line class="wbTick' + (Bt ? " wbMajor" : "") + '" x1="' + mt + '" y1="' + It + '" x2="' + qt + '" y2="' + De + '"></line>';
    }).join(""), Ot = [["n", 0], ["e", 90], ["s", 180], ["w", 270]].map(([$t, Bt]) => {
      const [mt, It] = kt(Bt, 64);
      return '<text class="wbLetter' + ($t === "n" ? " wbNorth" : "") + '" x="' + mt + '" y="' + It + '">' + Tt(St.cardinal[$t]) + "</text>";
    }).join("");
    return ya({ icon: pe.windy, name: St.wind, sub: lt, cls: "wbWind", visual: '<svg viewBox="0 0 200 200" aria-hidden="true">' + Nt + Ot + (V !== void 0 ? '<path class="wbMarker" transform="rotate(' + V + ' 100 100)" d="M 100 24 L 91 5 L 109 5 Z"></path>' : "") + '<circle class="wbDisc" cx="100" cy="100" r="46"></circle><text class="wbSpeed" x="100" y="102">' + Tt(X.number) + '</text><text class="wbSpeedUnit" x="100" y="124">' + Tt(X.unit) + "</text></svg>" });
  }
  const ni = (p, g) => {
    if (p < 3) return St.advice.fine;
    if (p < 8) return St.advice.sunblock;
    const v = Date.now(), x = N("hourly").find((B) => B.uv_index != null && new Date(B.datetime).getTime() > v && B.uv_index < 6);
    return x && new Date(x.datetime).toDateString() === (/* @__PURE__ */ new Date()).toDateString() ? ua(St.advice.avoidUntil, { time: pa(new Date(x.datetime), g) }) : St.advice.avoidToday;
  };
  function Ki(p, g) {
    const v = Ge(p, g, "uv_index");
    if (!v || !ye(v.value)) return "";
    const x = Number(v.value), B = St.uvLevel[Ch(x)], V = /* @__PURE__ */ new Date();
    V.setHours(23, 59, 59, 999);
    const Y = N("hourly").filter((lt) => lt.uv_index != null && new Date(lt.datetime) > /* @__PURE__ */ new Date() && new Date(lt.datetime) <= V).reduce((lt, kt) => !lt || kt.uv_index > lt.uv ? { uv: kt.uv_index, time: new Date(kt.datetime) } : lt, void 0), X = ag[Ch(x)], G = 216 * Math.min(1, Math.max(0.08, 0.4 + (x - 4.5) * (0.5 / 5.5))), at = '<svg class="wbUvArt" viewBox="0 0 216 198" preserveAspectRatio="xMinYMin slice" aria-hidden="true"><defs><radialGradient id="' + E + 'uv-sun" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="' + G.toFixed(1) + '"><stop offset="0" style="stop-color:color-mix(in srgb, ' + X + ' 28%, #fff6dd)"></stop><stop offset=".62" style="stop-color:color-mix(in srgb, ' + X + ' 62%, #fff6dd)"></stop><stop offset="1" style="stop-color:' + X + '"></stop></radialGradient></defs><circle class="wbUvSun" cx="0" cy="0" r="' + G.toFixed(1) + '" fill="url(#' + E + 'uv-sun)"></circle></svg><div class="wbUvBig"><span class="wbUvNum">' + Tt(oe(Math.round(x), p.locale)) + '</span><span class="wbUvWord">' + Tt(B) + "</span></div>" + Ws(ro(oe(Math.round(x), p.locale), ""));
    return ya({
      icon: pe.sunnyAlert,
      name: St.metrics.uv_index,
      sub: Y && Y.uv > x ? ua(St.uvPeak, { level: B, uv_index: oe(Math.round(Y.uv), p.locale), time: pa(Y.time, p) }) : B,
      zone: at,
      cls: "wbUv",
      callouts: [ni(x, p), [St.callout.now, oe(Math.round(x), p.locale) + " · " + B], [St.callout.peak, Y && Y.uv > x ? oe(Math.round(Y.uv), p.locale) + " at " + pa(Y.time, p) : St.callout.now]]
    });
  }
  function ii(p) {
    const g = N("daily")[0], v = $.temperatureHistory;
    if (!g || new Date(g.datetime).toDateString() !== (/* @__PURE__ */ new Date()).toDateString() || !ye(g.temperature) || !v || v.dailyHighs.length < G1) return "";
    const x = Number(g.temperature), B = v.dailyHighs.reduce((Bt, mt) => Bt + mt, 0) / v.dailyHighs.length, V = Math.round(x - B) || 0, Y = V > 0 ? "above" : V < 0 ? "below" : "same", X = [...v.days, { date: /* @__PURE__ */ new Date(), high: x, today: !0 }], G = X.map((Bt) => Bt.high).concat(B), at = Math.min(...G) - 1, lt = Math.max(...G) + 1, kt = (Bt) => (1 - (Bt - at) / (lt - at)) * 100, Nt = (Bt) => (Bt + 0.5) / X.length * 100, Ot = X.map((Bt, mt) => [Nt(mt), kt(Bt.high)]), Et = Ot.map(([Bt, mt], It) => (It ? "L" : "M") + Bt.toFixed(2) + " " + mt.toFixed(2)).join(""), $t = '<div class="wbCompareBars wbTrend" aria-hidden="true"><div class="wbTrendPlot"><svg viewBox="0 0 100 100" preserveAspectRatio="none"><defs><linearGradient id="' + E + 'trend" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--primary)" stop-opacity=".28"></stop><stop offset="1" style="stop-color:var(--primary)" stop-opacity="0"></stop></linearGradient></defs><path class="wbTrendArea" d="' + Et + "L" + Ot[Ot.length - 1][0].toFixed(2) + " 100L" + Ot[0][0].toFixed(2) + ' 100Z" fill="url(#' + E + 'trend)"></path><line class="wbAvgLine" x1="0" x2="100" y1="' + kt(B).toFixed(2) + '" y2="' + kt(B).toFixed(2) + '" vector-effect="non-scaling-stroke"></line><path class="wbTrendLine" d="' + Et + '" vector-effect="non-scaling-stroke"></path></svg><span class="wbTrendAvg" style="top:' + kt(B).toFixed(2) + '%">' + Tt(Te(p, B)) + "</span>" + X.map((Bt, mt) => {
      const It = Bt.today ? " wbToday" : "", qt = "left:" + Nt(mt).toFixed(2) + "%;top:" + kt(Bt.high).toFixed(2) + "%";
      return '<i class="wbTrendDot' + It + '" style="' + qt + '"></i><span class="wbAvgValue' + It + '" style="' + qt + '">' + Tt(Te(p, Bt.high)) + "</span>";
    }).join("") + '</div><div class="wbTrendDays">' + X.map((Bt, mt) => '<span class="wbAvgDay' + (Bt.today ? " wbToday" : "") + '" style="left:' + Nt(mt).toFixed(2) + '%">' + Tt(pg(Bt.date, p)) + "</span>").join("") + "</div></div>";
    return ya({
      icon: pe.chartLine,
      name: St.metrics.compared_to_average,
      double: !0,
      sub: ua(St.highsLastDays, { days: v.days.length }),
      visual: '<div class="wbCompare"><div class="wbCompareText"><div class="wbCompareNumber">' + (V > 0 ? "+" : "") + Tt(Te(p, V)) + '</div><div class="wbCompareWords">' + Tt(St.average[Y]) + '</div><div class="wbCompareTemps">' + Tt(ua(St.todayVsAverage, { today: Te(p, x), average: Te(p, B) })) + "</div></div>" + $t + "</div>"
    });
  }
  function al(p, g) {
    const v = Ge(p, g, "humidity");
    if (!v || !ye(v.value)) return "";
    const x = Ge(p, g, "dew_point"), B = Math.max(0, Math.min(100, Number(v.value)));
    return ya({
      icon: pe.waterPercent,
      name: St.metrics.humidity,
      sub: x && ye(x.value) ? ua(St.dewPoint, { dew_point: Te(p, x.value) }) : void 0,
      backdrop: '<div class="wbWater" style="height:' + B + '%"><div class="wbMist"></div><div class="wbBody"></div><div class="wbHaze wbOne"></div><div class="wbHaze wbTwo"></div></div>',
      visual: '<div class="wbWaterValue">' + ro(oe(Math.round(Number(v.value)), p.locale), "%") + "</div>"
    });
  }
  function Xi(p, g) {
    var Bt, mt, It;
    const v = Ge(p, g, "pressure");
    if (!v || !ye(v.value)) return "";
    const x = Number(v.value), B = (Bt = v.stateObj.attributes) == null ? void 0 : Bt.pressure_unit, V = Ah(x, B), Y = ((mt = $.pressureHistory) == null ? void 0 : mt.entityId) === v.stateObj.entity_id ? Ah($.pressureHistory.value, B) : void 0;
    let X;
    if (V !== void 0 && Y !== void 0) {
      const qt = V - Y;
      X = qt >= mh ? "rising" : qt <= -mh ? "falling" : "steady";
    }
    const G = Ys(p, v.stateObj, "pressure", Math.round(x)), at = v.stateObj, lt = (qt) => B === "inHg" ? Math.round(qt * 100) / 100 : Math.round(qt), kt = (qt) => _h(p, at, "pressure", lt(qt)), Nt = Y !== void 0 ? $.pressureHistory.value : void 0, Ot = Nt !== void 0 ? lt(x - Nt) : void 0, Et = (It = at.entity_id) != null && It.startsWith("weather.") ? N("hourly").find((qt) => ye(qt.pressure) && new Date(qt.datetime).getTime() >= Date.now() + 3 * de - 30 * oa) : void 0, $t = [
      ...X ? [St.advice[X]] : [],
      ...Nt !== void 0 ? [[St.callout.hoursAgo, kt(Nt)], [St.callout.change, (Ot > 0 ? "+" : Ot < 0 ? "−" : "") + kt(Math.abs(Ot))]] : [],
      ...Et ? [[St.callout.inHours, kt(Number(Et.pressure))]] : []
    ];
    return ya({
      icon: pe.gauge,
      name: St.metrics.pressure,
      sub: X ? St.pressure[X] : void 0,
      cls: "wbPressure",
      callouts: $t,
      zone: '<div class="wbTapeRow"><div class="wbTapeValue">' + ro(G.number) + '<span class="wbTapeUnit">' + Tt(G.unit) + "</span></div>" + (V !== void 0 ? Gt(p, V) : "") + "</div>"
    });
  }
  function Gt(p, g) {
    const B = Math.floor(g) - 11;
    return '<svg class="wbTape" viewBox="0 0 76 200" preserveAspectRatio="xMaxYMid meet" aria-hidden="true">' + Array.from({ length: 24 }, (V, Y) => B + Y).map((V) => {
      const Y = 100 - (V - g) * 9;
      if (Y < 22 || Y > 178) return "";
      const X = V % 5 === 0;
      return '<g opacity="' + Math.max(0.15, 1 - Math.abs(Y - 100) / 100) + '"><line class="wbTapeTick" x1="' + (X ? 2 : 8) + '" x2="26" y1="' + Y + '" y2="' + Y + '"></line>' + (X ? '<text class="wbTapeLabel" x="33" y="' + Y + '">' + Tt(oe(V, p.locale, { useGrouping: !1 })) + "</text>" : "") + "</g>";
    }).join("") + '<text class="wbTapeEnd" x="14" y="8">' + Tt(St.high) + '</text><text class="wbTapeEnd" x="14" y="192">' + Tt(St.low) + '</text><line class="wbTapeMarker" x1="0" x2="30" y1="100" y2="100"></line></svg>';
  }
  function yt(p) {
    var G, at;
    const g = Oc(p), v = g ? p.states[g] : void 0;
    if (!v || ((G = $.rain) == null ? void 0 : G.entityId) !== g || !ye($.rain.change)) return "";
    const x = ((at = v.attributes) == null ? void 0 : at.unit_of_measurement) ?? "", B = st(p, "hourly"), V = Date.now() + Pa, Y = N("hourly").filter((lt) => lt.precipitation != null && new Date(lt.datetime).getTime() <= V), X = Y.reduce((lt, kt) => lt + Number(kt.precipitation), 0);
    return ya({
      icon: pe.rainy,
      name: St.metrics.precipitation,
      sub: B && Y.length ? ua(St.rainExpected, { amount: oe(X, p.locale, { maximumFractionDigits: 1 }) + " " + Ar(p, B, "precipitation") }) : St.rainLast24h,
      visual: ro(oe($.rain.change, p.locale, { maximumFractionDigits: 1 }), x) + (Y.length > 1 ? Pg(Y.map((lt) => ({ label: "", value: Number(lt.precipitation) }))) : "")
    });
  }
  function Me(p, g) {
    const v = Ge(p, g, "visibility");
    if (!v || !ye(v.value)) return "";
    const x = Ys(p, v.stateObj, "visibility", v.value), B = S1(Number(v.value), Ar(p, v.stateObj, "visibility"));
    return ya({
      icon: pe.eyeOutline,
      name: St.metrics.visibility,
      sub: St.visibilityLevel[_1(B)],
      visual: '<div class="wbSea"><canvas class="wbSeaArt" data-wb-sea="' + B + '" aria-hidden="true"></canvas><div class="wbSeaFact">' + Tt(jt(p, B)) + '</div><div class="wbSeaValue">' + ro(x.number, x.unit) + "</div></div>"
    });
  }
  function jt(p, g) {
    var V;
    const v = k1((V = p.config) == null ? void 0 : V.country, g);
    if (v) return ua(St.visibilityLandmarks, { from: v.from, to: v.to });
    const x = g / Y1 * 60;
    if (x < 60) {
      const Y = x < 5 ? Math.max(1, Math.round(x)) : 5 * Math.round(x / 5);
      if (Y < 60) return ua(St.walkMinutes, { minutes: oe(Y, p.locale) });
    }
    const B = Math.max(1, Math.round(x / 30) / 2);
    return B < 8 ? ua(St.walkHours, { hours: oe(B, p.locale) }) : St.walkDay;
  }
  function Ue(p) {
    $.categories === void 0 && ba(p);
    const g = Vt(p), v = (G) => G.map((at) => p.states[at]).filter(bn), x = v(g.air), B = v(g.pollen);
    if (!x.length && !B.length) return "";
    const V = [...x, ...B], Y = (G) => B.includes(G) ? pe.flower : pe.airFilter, X = V.find((G) => G.entity_id === dt.aq);
    return X ? co(p, X, Y(X)) : '<div class="wbCard wbHc wbAq"><div class="wbHeader"><h2 class="wbTitle">' + Tt(St.airQuality) + '</h2></div><div class="wbAqTiles">' + V.map((G) => '<button class="wbTile" data-wb="aq-open" data-entity="' + Tt(G.entity_id) + '"><span class="wbChip">' + lr(Y(G)) + '</span><span class="wbText"><span class="wbName">' + Tt(_r(p, G)) + '</span><span class="wbSub">' + Tt(nr(p, G)) + "</span></span></button>").join("") + "</div></div>";
  }
  function co(p, g, v) {
    var lt, kt, Nt;
    const x = ((lt = g.attributes) == null ? void 0 : lt.unit_of_measurement) ?? "", B = ((kt = g.attributes) == null ? void 0 : kt.device_class) === "pm25" && x === wh && ye(g.state), V = Number(g.state), Y = B ? Fs(V) : void 0, X = ((Nt = $.aqHistory) == null ? void 0 : Nt.entityId) === g.entity_id ? $.aqHistory.points : void 0, G = (Ot) => Math.min(100, Math.max(0, Ot / Is * 100));
    let at;
    if (X && X.length > 1) at = Dh(X, (Ot) => (oe(Ot, p.locale, { maximumFractionDigits: 1 }) + " " + x).trim());
    else if (Y) {
      let Ot = 0;
      const Et = Hu.map(([$t, Bt]) => {
        const mt = G(Math.min(Bt, Is)), It = vh[$t] + " " + Ot + "% " + mt + "%";
        return Ot = mt, It;
      });
      at = '<div class="wbScale" role="meter" aria-label="' + Tt(St.fineParticles) + '" aria-valuemin="0" aria-valuemax="' + Is + '" aria-valuenow="' + V + '" style="background:linear-gradient(to right, ' + Et.join(", ") + ')"><i style="left:' + G(V) + '%"></i></div><div class="wbGraphNote"><span>0</span><span>' + Is + " " + wh + "</span></div>";
    } else at = '<span class="wbGraphNote"><span>' + Tt(nr(p, g)) + "</span></span>";
    return '<div class="wbCard wbHc wbAq wbAqOpen"><div class="wbOpen"><div class="wbOpenHead"><span class="wbChip">' + lr(v) + '</span><span class="wbText"><span class="wbName">' + Tt(_r(p, g)) + '</span><span class="wbSub">' + Tt(nr(p, g)) + (Y ? " · " + Tt(St.aqLevel[Y]) : "") + '</span></span><button class="wbBack" title="' + Tt(St.back) + '" data-wb="aq-close">' + lr(pe.back) + '</button></div><div class="wbGraph">' + at + "</div></div></div>";
  }
  const Nr = { good: "Good", fair: "Fair", moderate: "Moderate", poor: "Poor", very_poor: "Very poor", extremely_poor: "Extremely poor" }, ol = (p) => p <= 50 ? "Good" : p <= 100 ? "Moderate" : p <= 150 ? "Unhealthy for some" : p <= 200 ? "Unhealthy" : p <= 300 ? "Very unhealthy" : "Hazardous";
  function po(p) {
    const g = /* @__PURE__ */ new Map();
    return Object.values(p.states || {}).filter((v) => {
      var x;
      return v.entity_id.startsWith("sensor.") && Js.includes(((x = v.attributes) == null ? void 0 : x.device_class) ?? "") && bn(v) && ei(p, v.entity_id);
    }).sort((v, x) => v.entity_id.localeCompare(x.entity_id)).forEach((v) => {
      g.has(v.attributes.device_class) || g.set(v.attributes.device_class, v);
    }), Js.map((v) => g.get(v)).filter(Boolean);
  }
  const kn = (p) => Object.values(p.states || {}).filter((g) => {
    var v, x;
    return g.entity_id.startsWith("sensor.") && bn(g) && ei(p, g.entity_id) && (((x = (v = p.entities) == null ? void 0 : v[g.entity_id]) == null ? void 0 : x.translation_key) ?? g.entity_id).toLowerCase().includes("pollen");
  }), Ji = ["none", "very_low", "low", "moderate", "high", "very_high"], fr = (p) => ye(p.state) ? Number(p.state) : Ji.indexOf(String(p.state).toLowerCase().replace(/ /g, "_")), Sa = (p) => {
    const g = String(p).replace(/_/g, " ");
    return g[0].toUpperCase() + g.slice(1);
  }, si = (p, g, v) => {
    const x = v ? p === "aqi" ? g <= 50 ? "good" : g <= 100 ? "moderate" : "poor" : p === "pm25" ? Fs(g) : null : null;
    return x === "good" || x === "fair" ? St.advice.window : x === "moderate" || x === null ? St.advice.fine : St.advice.closed;
  }, rl = ["good", "fair", "moderate", "poor", "very_poor", "extremely_poor"], Ir = (p) => rl[p <= 50 ? 0 : p <= 100 ? 1 : p <= 150 ? 2 : p <= 200 ? 3 : p <= 300 ? 4 : 5], mr = "M43 43q1 8 0 10M77 42q1 8 -1 10", Fr = {
    good: [mr, "M34 69Q61 98 86 67"],
    fair: [mr, "M40 74Q61 89 81 72"],
    moderate: [mr, "M41 79Q60 76 80 81"],
    poor: [mr, "M41 85Q60 73 80 86"],
    very_poor: ["M36 38l13 5M84 37l-13 5M43 48q1 7 0 9M77 47q1 7 -1 9", "M37 90Q60 64 84 89"],
    extremely_poor: ["M37 41l12 11M49 41l-12 11M71 40l12 11M83 40l-12 11", "M36 84q6 -8 12 0t12 0t12 0t12 0"]
  }, Qi = (p) => '<svg class="wbAqFace" viewBox="0 0 120 120" aria-hidden="true"><path d="M60 9C89 8 112 32 110 61C109 90 87 112 58 111C30 110 9 88 10 59C11 31 33 10 63 12"></path><path class="wbAqEyes" d="' + Fr[p][0] + '"></path><path d="' + Fr[p][1] + '"></path></svg>';
  function nl(p) {
    const g = po(p), v = g[0];
    if (!v) return ya({ icon: pe.airFilter, name: St.airQuality, sub: St.noAir, visual: ro("–", ""), cls: "wbBase" });
    const x = v.attributes.device_class, B = Number(v.state), V = ye(v.state), Y = x === "aqi" && V ? ol(B) : x === "pm25" && V ? Nr[Fs(B)] : nr(p, v), X = V ? oe(Math.round(B), p.locale) : String(v.state), G = x === "aqi" ? "AQI" : v.attributes.unit_of_measurement || "", at = V && x === "aqi" ? Ir(B) : V && x === "pm25" ? Fs(B) : null;
    return ya(at ? {
      icon: pe.airFilter,
      name: St.airQuality,
      sub: Y,
      cls: "wbAqSmile",
      zone: '<div class="wbAqFill" style="background:' + vh[at] + '">' + Qi(at) + '<div class="wbAqBig"><span class="wbAqNum">' + Tt(X) + "</span>" + (G ? '<span class="wbAqUnit">' + Tt(G) + "</span>" : "") + "</div></div>" + Ws(ro(X, G)),
      callouts: [si(x, B, V), ...g.slice(1, 3).map((lt) => [_r(p, lt), nr(p, lt)])]
    } : {
      icon: pe.airFilter,
      name: St.airQuality,
      sub: Y,
      cls: "wbBase",
      zone: ro(X, G),
      callouts: [si(x, B, V), ...g.slice(1, 3).map((lt) => [_r(p, lt), nr(p, lt)])]
    });
  }
  const il = [
    ["wbSeed", '<svg viewBox="0 0 22 30" aria-hidden="true"><path d="M11 28V11" fill="none" stroke="currentColor" stroke-width="1"></path><path d="M11 11L3 6M11 11L5 2.5M11 11L8.5 1M11 11L13.5 1M11 11L17 2.5M11 11L19 6" fill="none" stroke="currentColor" stroke-width=".8" stroke-linecap="round"></path><circle cx="11" cy="28.5" r="1.4" fill="currentColor"></circle></svg>'],
    ["wbGrain", '<svg viewBox="0 0 12 12" aria-hidden="true"><circle cx="6" cy="6" r="3.3" fill="currentColor"></circle><path d="M6 1.2v1.4M6 9.4v1.4M1.2 6h1.4M9.4 6h1.4M2.6 2.6l1 1M8.4 8.4l1 1M2.6 9.4l1-1M8.4 3.6l1-1" stroke="currentColor" stroke-width=".9" stroke-linecap="round"></path></svg>'],
    ["wbStem", '<svg viewBox="0 0 10 30" aria-hidden="true"><path d="M5 29Q3.6 18 5 8" fill="none" stroke="currentColor" stroke-width="1"></path><ellipse cx="5" cy="6" rx="2.3" ry="4.6" fill="currentColor"></ellipse></svg>']
  ], Ao = (p) => {
    const g = [1, 3, 5, 7, 10, 13][Math.max(0, Math.min(5, Number.isFinite(p) ? Math.round(p) : 0))];
    return '<div class="wbPollenAir" aria-hidden="true">' + Array.from({ length: g }, (v, x) => {
      const [B, V] = il[x % 3], Y = 10 + x * 7 % 9, X = 2.6 + x * 5 % 4 * 0.4;
      return '<span class="wbFloat ' + B + '" style="top:' + (4 + x * 37 % 52) + "%;--x:" + (x * 29 % 90 + 4) + "%;--s:" + (0.8 + x * 13 % 5 / 10).toFixed(1) + ";animation-duration:" + Y + "s;animation-delay:-" + (x * 2.3 % Y).toFixed(1) + 's"><span class="wbPush"><span class="wbBob" style="animation-duration:' + X.toFixed(1) + "s;animation-delay:-" + (x * 0.7 % X).toFixed(1) + 's">' + V + "</span></span></span>";
    }).join("") + "</div>";
  };
  function sl(p) {
    const g = kn(p).sort((B, V) => fr(V) - fr(B));
    if (!g.length) return ya({ icon: pe.flower, name: St.pollen, sub: St.noPollen, visual: ro("–", ""), cls: "wbBase" });
    const v = g[0], x = (B) => ye(B.state) ? nr(p, B) : Sa(B.state);
    return ya({
      icon: pe.flower,
      name: St.pollen,
      sub: _r(p, v) + " · " + x(v),
      cls: "wbBase wbPollen",
      zone: Ao(fr(v)) + ro(x(v), ""),
      callouts: g.slice(0, 3).map((B) => [_r(p, B), x(B)])
    });
  }
  function gr(p) {
    var X;
    const g = Date.now(), v = N("hourly").filter((G) => {
      const at = new Date(G.datetime).getTime();
      return at > g - de && at < g + 12 * de;
    }), x = v.find((G) => (G.precipitation_probability ?? 0) >= 50 || (G.precipitation ?? 0) >= 0.2), B = x ? ua(St.rainFrom, { time: pa(new Date(Math.max(g, new Date(x.datetime).getTime())), p) }) : v.length ? St.noRain12 : void 0, V = (T == null ? void 0 : T()) || "rainviewer";
    let Y;
    if (V.startsWith("camera:")) {
      const G = p.states[V.slice(7)], at = G && G.state !== "unavailable" && ((X = G.attributes) == null ? void 0 : X.entity_picture);
      Y = at ? '<div class="wbRadar wbRadarCam" aria-hidden="true"><img class="wbRadarImg" src="' + Tt(at) + '" data-src="' + Tt(at) + '" alt=""></div>' : '<div class="wbRadar" aria-hidden="true"><span class="wbRadarNote">' + Tt(St.cameraOff) + "</span></div>";
    } else {
      const G = ti(p);
      Y = G ? '<div class="wbRadar wbRadarMap" aria-hidden="true" data-lat="' + G.lat + '" data-lon="' + G.lon + '"><i class="wbRadarHome"></i></div>' : '<div class="wbRadar" aria-hidden="true"><i class="wbRadarRing"></i><i class="wbRadarHome"></i><span class="wbRadarNote">' + Tt(St.noLocation) + "</span></div>";
    }
    return ya({ icon: pe.radar, name: St.rainRadar, sub: B, cls: "wbBase wbRadarTile", visual: Y });
  }
  const Vo = {
    current: wn,
    hourly: oi,
    sun: Or,
    moon: Co,
    wind: Ie,
    uv_index: Ki,
    compared_to_average: ii,
    humidity: al,
    pressure: Xi,
    precipitation: yt,
    visibility: Me,
    air_quality: Ue,
    aq_tile: nl,
    pollen_tile: sl,
    radar_tile: gr
  }, Lo = [["day", "Last 24 hours", 1], ["week", "Last 7 days", 7], ["month", "Last 30 days", 30]], _a = (p, g) => {
    var v;
    return g.toLocaleDateString((v = p.locale) == null ? void 0 : v.language, { day: "numeric", month: "short" });
  }, li = (p) => {
    const g = new Date(p);
    return g.setMinutes(g.getMinutes() - g.getTimezoneOffset()), g.toISOString().slice(0, 10);
  }, Ca = () => {
    const p = dt.range, g = Date.now();
    if (p.preset !== "custom") {
      const B = Lo.find(([V]) => V === p.preset)[2];
      return [g - B * Pa, g];
    }
    const v = Lr(/* @__PURE__ */ new Date(p.from + "T00:00")).getTime(), x = Math.min(g, Lr(/* @__PURE__ */ new Date(p.to + "T00:00")).getTime() + Pa);
    return [Math.min(v, x - de), x];
  }, Wr = (p) => {
    const g = dt.range;
    if (g.preset !== "custom") return Lo.find(([B]) => B === g.preset)[1];
    const [v, x] = Ca();
    return g.from === g.to ? _a(p, new Date(v)) : _a(p, new Date(v)) + " – " + _a(p, new Date(x - 1));
  }, qr = () => dt.range.preset === "custom" ? dt.range.from + "_" + dt.range.to : dt.range.preset, Fe = (p, g) => g - p <= 2 * Pa, Sn = (p, g, v, x) => Fe(v, x) ? pa(g, p) : _a(p, g), ci = (p, g = 60) => {
    const v = Math.max(1, Math.ceil(p.length / g));
    return p.filter((x, B) => B % v === 0 || B === p.length - 1);
  }, ts = (p, g, v, x, B = !1) => p.callWS({
    type: "history/history_during_period",
    start_time: new Date(v).toISOString(),
    end_time: new Date(x).toISOString(),
    entity_ids: [g],
    minimal_response: B,
    no_attributes: B,
    significant_changes_only: !1
  }), br = (p) => async (g, v, x, B) => {
    const V = Ge(g, v, p);
    if (!V) return [];
    const Y = V.stateObj.entity_id, X = await ts(g, Y, x, B);
    return ci(((X == null ? void 0 : X[Y]) ?? []).map((G) => {
      var kt;
      const at = ((kt = G.a) == null ? void 0 : kt[p]) ?? (ye(G.s) ? Number(G.s) : void 0), lt = (G.lu ?? G.lc) * 1e3;
      return typeof at == "number" && lt >= x && lt <= B ? { t: new Date(lt), value: at } : null;
    }).filter(Boolean)).map((G) => ({ label: Sn(g, G.t, x, B), value: G.value }));
  }, es = (p, g) => async (v, x, B, V) => {
    const Y = p(v);
    if (!Y) return [];
    const X = Y.entity_id, G = await ts(v, X, B, V, !0);
    return ci(((G == null ? void 0 : G[X]) ?? []).map((at) => {
      const lt = g(at.s), kt = at.lu * 1e3;
      return lt == null || !Number.isFinite(lt) || kt < B || kt > V ? null : { t: new Date(kt), value: lt };
    }).filter(Boolean)).map((at) => ({ label: Sn(v, at.t, B, V), value: at.value }));
  }, as = (p, g) => async (v, x, B, V) => {
    const Y = ti(v);
    if (!Y) return [];
    const X = [];
    if (Fe(B, V)) for (let G = B; G <= V; G += de / 2) X.push({ label: pa(new Date(G), v), value: p(new Date(G), Y) });
    else for (let G = V; G >= B; G -= Pa) {
      const at = new Date(G), lt = g(at, Y, v);
      lt != null && X.unshift({ label: _a(v, at), value: lt });
    }
    return ci(X);
  }, Ua = (p) => kn(p).sort((g, v) => fr(v) - fr(g))[0], jo = (p, g, v) => {
    const x = Ge(p, g, v);
    return x ? Ar(p, x.stateObj, v) : "";
  }, Vr = {
    current: { name: () => St.modes.temperature, icon: () => pe.sunny, load: br("temperature"), fmt: (p, g, v) => Te(p, v), now: (p, g) => {
      var v;
      return Te(p, (v = Ge(p, g, "temperature")) == null ? void 0 : v.value);
    } },
    sun: {
      name: () => St.sun,
      icon: () => pe.sunny,
      load: as((p, g) => Math.round(tl(p, g.lat, g.lon) / Ma), (p, g, v) => {
        const x = Kn(v, p);
        return x.rise && x.set ? Math.round((x.set - x.rise) / de * 10) / 10 : null;
      }),
      fmt: (p, g, v, x) => x ? oe(v, p.locale) + "°" : oe(v, p.locale) + " h",
      sub: (p) => p ? "How high the sun was" : "Hours of daylight a day"
    },
    moon: {
      name: () => St.moon,
      icon: () => pe.night,
      load: as((p) => Math.round(Hc(p).fraction * 100), (p) => Math.round(Hc(p).fraction * 100)),
      fmt: (p, g, v) => oe(v, p.locale) + "%",
      sub: () => "How much of it was lit"
    },
    uv_index: { name: () => St.metrics.uv_index, icon: () => pe.sunnyAlert, load: br("uv_index"), fmt: (p, g, v) => oe(Math.round(v * 10) / 10, p.locale), now: (p, g) => {
      const v = Ge(p, g, "uv_index");
      return v ? oe(Number(v.value), p.locale) : "";
    } },
    humidity: { name: () => St.metrics.humidity, icon: () => pe.waterPercent, load: br("humidity"), fmt: (p, g, v) => oe(Math.round(v), p.locale) + "%", now: (p, g) => {
      const v = Ge(p, g, "humidity");
      return v ? oe(Math.round(Number(v.value)), p.locale) + "%" : "";
    } },
    pressure: { name: () => St.metrics.pressure, icon: () => pe.gauge, load: br("pressure"), fmt: (p, g, v) => oe(Math.round(v), p.locale) + " " + jo(p, g, "pressure"), now: (p, g) => {
      const v = Ge(p, g, "pressure");
      return v ? oe(Math.round(Number(v.value)), p.locale) + " " + jo(p, g, "pressure") : "";
    } },
    wind: { name: () => St.wind, icon: () => pe.windy, load: br("wind_speed"), fmt: (p, g, v) => oe(Math.round(v), p.locale) + " " + jo(p, g, "wind_speed"), now: (p, g) => {
      const v = Ge(p, g, "wind_speed");
      return v ? oe(Math.round(Number(v.value)), p.locale) + " " + jo(p, g, "wind_speed") : "";
    } },
    visibility: { name: () => St.metrics.visibility, icon: () => pe.eyeOutline, load: br("visibility"), fmt: (p, g, v) => oe(Math.round(v * 10) / 10, p.locale) + " " + jo(p, g, "visibility"), now: (p, g) => {
      const v = Ge(p, g, "visibility");
      return v ? oe(Number(v.value), p.locale) + " " + jo(p, g, "visibility") : "";
    } },
    aq_tile: {
      name: (p) => po(p)[0] ? _r(p, po(p)[0]) : St.airQuality,
      icon: () => pe.airFilter,
      load: es((p) => po(p)[0], (p) => ye(p) ? Number(p) : null),
      fmt: (p, g, v) => {
        var V, Y;
        const x = po(p)[0], B = (V = x == null ? void 0 : x.attributes) == null ? void 0 : V.device_class;
        return oe(Math.round(v * 10) / 10, p.locale) + (B === "aqi" ? " AQI" : (Y = x == null ? void 0 : x.attributes) != null && Y.unit_of_measurement ? " " + x.attributes.unit_of_measurement : "");
      },
      now: (p) => {
        const g = po(p)[0];
        return g ? nr(p, g) : "";
      }
    },
    pollen_tile: {
      name: (p) => Ua(p) ? _r(p, Ua(p)) : St.pollen,
      icon: () => pe.flower,
      load: es(Ua, (p) => {
        const g = fr({ state: p });
        return g < 0 ? null : g;
      }),
      fmt: (p, g, v) => Sa(Ji[Math.round(v)] || ""),
      now: (p) => {
        const g = Ua(p);
        return g ? Sa(g.state) : "";
      }
    }
  }, zo = {};
  let di = null;
  async function pi(p) {
    const g = n == null ? void 0 : n();
    if (!g || !Vr[p]) return;
    const v = p + "|" + qr(), [x, B] = Ca();
    if (zo[v] && Date.now() - zo[v].at < 5 * oa) return;
    zo[v] = { at: Date.now(), points: null };
    try {
      zo[v].points = await Vr[p].load(g, Ga(g), x, B);
    } catch {
      zo[v].points = [];
    }
    na(!0), di === p && dt.graph === p && (di = null, ph(F.querySelector(".wbGraphCard")));
    const V = dt.graph === p && F.querySelector(".wbGraph .wbChart");
    V && Bu(V, V.querySelector(".wbLine"), V.querySelectorAll(".wbArea"));
  }
  function _n(p, g) {
    const v = dt.range, x = li(Date.now()), [B, V] = Ca(), Y = v.pickFrom || li(B), X = v.pickTo || li(V - 1);
    return '<div class="wbRangePick" role="dialog" aria-label="Choose date range"><div class="wbRangePresets">' + Lo.map(([G, at]) => '<button class="wbRangePreset" aria-pressed="' + (v.preset === G) + '" data-wb="graph-preset" data-range="' + G + '" data-wb-focus="graph-preset-' + G + '">' + Tt(at) + "</button>").join("") + '</div><div class="wbRangeDates"><label><span>From</span><input type="date" data-range-from value="' + Y + '" max="' + x + '"></label><label><span>To</span><input type="date" data-range-to value="' + X + '" max="' + x + '"></label></div><button class="wbRangeApply" data-wb="graph-apply" data-wb-focus="graph-apply">Show these dates</button></div>';
  }
  function os(p, g, v) {
    var kt;
    const x = Vr[v], [B, V] = Ca(), Y = Fe(B, V), X = (kt = zo[v + "|" + qr()]) == null ? void 0 : kt.points, G = Math.max(120, Math.min(520, innerWidth - (innerWidth <= 620 ? 0 : 32)) - 2 * 18 - 32), lt = X ? X.length > 1 ? Dh(X, (Nt) => x.fmt(p, g, Nt, Y), 220, G) : '<span class="wbGraphNote"><span>No history for these dates</span></span>' : '<span class="wbGraphNote"><span>Loading…</span></span>';
    return '<div class="wbPopupBox"><div class="wbCard wbSquare wbGraphCard" role="dialog" aria-modal="true" aria-label="' + Tt(x.name(p)) + '"><div class="wbHead"><div class="wbChip wbPlain">' + Ou(x.icon(p)) + '</div><div class="wbText"><span class="wbName">' + Tt(x.name(p)) + '</span><span class="wbSub">' + Tt(x.sub ? x.sub(Y) : x.now ? x.now(p, g) : "") + '</span></div><button class="wbBack" title="Close" data-wb="graph-close" data-wb-focus="graph-close">' + lr(pe.close) + '</button></div><button class="wbRangeBtn" aria-haspopup="dialog" aria-expanded="' + !!dt.picking + '" title="Choose date range" data-wb="graph-pick" data-wb-focus="graph-pick">' + lr(pe.calendar) + "<span>" + Tt(Wr(p)) + "</span>" + lr(pe.chevronDown) + '</button><div class="wbGraph">' + lt + "</div></div>" + (dt.picking ? _n() : "") + "</div>";
  }
  function na(p) {
    var Nt, Ot, Et, $t, Bt;
    const g = n == null ? void 0 : n();
    if (!g || et) return;
    const v = Ga(g);
    _t(g, v), $.lastFetch || Br();
    const x = Vt(g), B = Lh(g), V = Oc(g), Y = [
      ...v.map((mt) => g.states[mt]),
      g.states["sun.sun"],
      B && g.states[B],
      V && g.states[V],
      ...x.air.map((mt) => g.states[mt]),
      ...x.pollen.map((mt) => g.states[mt]),
      ...U.some((mt) => k.includes(mt)) ? [...po(g), ...kn(g)] : [],
      g.locale,
      g.config,
      g.entities,
      Math.floor(Date.now() / oa)
    ];
    if (!p && ot && Y.length === ot.length && Y.every((mt, It) => mt === ot[It])) return;
    ot = Y;
    const X = _.getRootNode(), G = X.activeElement || document.activeElement;
    for (const mt of U) {
      const It = O[mt];
      let qt = "";
      try {
        qt = Vo[mt](g, v) || "";
      } catch {
        qt = "";
      }
      if (qt === It.html) continue;
      const De = G && It.el.contains(G) ? (Nt = G.dataset) == null ? void 0 : Nt.wbFocus : void 0, Pt = It.el.querySelector(".wbStripScroll"), ge = Pt ? Pt.scrollLeft : null;
      It.html = qt, It.el.hidden = !qt, It.el.innerHTML = qt;
      const ve = It.el.querySelector(".wbStripScroll");
      ve && ge != null ? ve.scrollTo({ left: ge }) : ve != null && ve.dataset.start && ve.scrollTo({ left: Number(ve.dataset.start) * ve.clientWidth / Number(ve.dataset.span) }), De && !z && ((Ot = It.el.querySelector('[data-wb-focus="' + De + '"]')) == null || Ot.focus());
    }
    let at = "";
    if (dt.graph)
      try {
        at = os(g, v, dt.graph) || "";
      } catch {
        at = "";
      }
    if (at !== nt) {
      const mt = G && F.contains(G) ? (Et = G.dataset) == null ? void 0 : Et.wbFocus : void 0;
      nt = at, F.innerHTML = at, F.hidden = !at, at && !F.isConnected && (_.closest("#app") || _).appendChild(F), mt && !z && (($t = F.querySelector('[data-wb-focus="' + mt + '"]')) == null || $t.focus({ preventScroll: !0 }));
    }
    ur(), _.querySelectorAll(".wbRadarMap").forEach((mt) => {
      mt._tiles || Aa(mt);
    }), z && ((Bt = _.querySelector('[data-wb-focus="' + z + '"]') || F.querySelector('[data-wb-focus="' + z + '"]')) == null || Bt.focus({ preventScroll: !0 }), z = null);
    let lt = !1, kt = !1;
    for (const mt of U) {
      const It = O[mt], qt = !It.el.hidden, De = K[mt] === "wide" || j.includes(mt), Pt = U.indexOf(mt) >= U.indexOf("moon"), ge = qt && (Pt && De && !lt || !De && !kt);
      ge && De && (lt = !0), ge && !De && (kt = !0), It.el.toggleAttribute("data-break", ge);
    }
    Gr(performance.now());
  }
  function jr() {
    q || et || (q = !0, queueMicrotask(() => {
      q = !1, na(!0);
    }));
  }
  function ke() {
    const p = getComputedStyle(_), g = (Y) => p.getPropertyValue(Y).trim(), v = {};
    [["skyClearDay", "--wx-clear"], ["skyClearNight", "--wx-night"], ["skyCloudyDay", "--wx-cloudy"], ["cloudDay", "--wx-cloud-bright"], ["cloudNight", "--wx-cloudy"], ["rain", "--primary"]].forEach(([Y, X]) => {
      g(X) && (v[Y] = g(X));
    });
    const x = g("--color-text-primary") || "#f1f1f1", B = g("--color-bg-card") || "#222222", V = !!_.closest(".light");
    return { colors: { ...so, ...v }, ink: V ? x : B, paper: V ? B : x };
  }
  const Ya = (p, g) => {
    var v;
    p.width !== g.w && (p.width = g.w), p.height !== g.h && (p.height = g.h), (v = p.getContext("2d")) == null || v.putImageData(new ImageData(g.data, g.w, g.h), 0, 0);
  }, Ht = () => u && !lg();
  function zr(p, g) {
    _.querySelectorAll("canvas[data-wb-strip]").forEach((v) => Cn(v, it[v.dataset.wbStrip], p, g));
  }
  function Cn(p, g, v, x) {
    if (!g || !p.getClientRects().length) return;
    const B = p.clientWidth, V = p.clientHeight;
    if (!B || !V) return;
    const Y = { width: B, height: V, columns: g.columns || hh, colors: x.colors, clock: v, ambient: Ht(), seed: g.seed, soft: 1.5 };
    if (l === "smooth") {
      const X = Math.min(2, window.devicePixelRatio || 1), G = Math.round(B * X), at = Math.round(V * X);
      p.width !== G && (p.width = G), p.height !== at && (p.height = at);
      const lt = p.getContext("2d");
      if (!lt) return;
      lt.setTransform(X, 0, 0, X, 0, 0), i1(lt, g.segs, Y);
    } else Ya(p, n1(g.segs, { ...Y, px: 2, oneBit: l === "onebit", ink: x.ink, paper: x.paper }));
  }
  function Gr(p) {
    if (et) return;
    const g = ke();
    if (l !== "smooth") {
      const v = Ht();
      _.querySelectorAll("canvas[data-wb-wx]").forEach((x) => {
        x.getClientRects().length && Ya(x, j0(N0(x.dataset.wbWx, g.colors), { size: Number(x.dataset.size) || 40, px: 2, oneBit: l === "onebit", colors: g.colors, ink: g.ink, paper: g.paper, clock: p, idle: v }));
      });
    }
    _.querySelectorAll("canvas[data-wb-sea]").forEach((v) => {
      const x = v.clientWidth, B = v.clientHeight, V = Number(v.dataset.wbSea), Y = x + "x" + B + ":" + V + ":" + g.colors.skyClearDay;
      !x || !B || !(V > 0) || v.dataset.painted === Y || (v.dataset.painted = Y, Ya(v, y1(x, B, V, g.colors)));
    }), zr(p, g);
  }
  function vr(p) {
    if (ft = 0, !(et || !Ht())) {
      if (!document.hidden)
        if (l === "smooth") zr(p, ke());
        else {
          const g = Math.floor(p / 100);
          g !== tt && (tt = g, Gr(p));
        }
      ft = requestAnimationFrame(vr);
    }
  }
  function hi() {
    _.classList.toggle("wbMotion", Ht()), !ft && !et && Ht() && (ft = requestAnimationFrame(vr));
  }
  function An(p) {
    var v, x, B, V, Y, X, G;
    if (p.target === F) {
      dt.graph = void 0, dt.picking = !1, na(!0);
      return;
    }
    const g = (x = (v = p.target).closest) == null ? void 0 : x.call(v, "[data-wb]");
    if (!g || !(_.contains(g) || F.contains(g))) {
      const at = (V = (B = p.target).closest) == null ? void 0 : V.call(B, ".wbItem"), lt = at == null ? void 0 : at.dataset.card;
      if (!at || !_.contains(at) || !Vr[lt] || dt.graph === lt || _.closest(".tfEditing") || lt === "current" && m) return;
      dt.graph = lt, dt.picking = !1, z = "graph-close", na(!0), (Y = zo[lt + "|" + qr()]) != null && Y.points ? ph(F.querySelector(".wbGraphCard")) : di = lt, pi(lt);
      return;
    }
    switch (g.dataset.wb) {
      case "day": {
        dt.openDay = Number(g.dataset.index), dt.opener = g.dataset.wbFocus, z = "back-day";
        const at = _o()[dt.openDay], lt = !$.todayHistory || $.todayHistory.day !== (/* @__PURE__ */ new Date()).toDateString() || Date.now() - $.todayHistory.fetched > N1;
        at && Zn(new Date(at.datetime), /* @__PURE__ */ new Date()) && lt && Pr();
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
        const at = _.querySelector(".wbStripScroll");
        at && at.scrollTo({ left: Number(g.dataset.hours) * at.clientWidth / Number(at.dataset.span), behavior: "smooth" });
        return;
      }
      case "aq-open":
        dt.aq = g.dataset.entity, za(dt.aq);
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
        dt.range = { preset: g.dataset.range }, dt.picking = !1, z = "graph-pick", na(!0), pi(dt.graph);
        return;
      case "graph-apply": {
        let at = dt.range.pickFrom || ((X = _.querySelector("[data-range-from]")) == null ? void 0 : X.value), lt = dt.range.pickTo || ((G = _.querySelector("[data-range-to]")) == null ? void 0 : G.value);
        if (!at || !lt) return;
        at > lt && ([at, lt] = [lt, at]), dt.range = { preset: "custom", from: at, to: lt }, dt.picking = !1, z = "graph-pick", na(!0), pi(dt.graph);
        return;
      }
      default:
        return;
    }
    na(!0);
  }
  function Ln(p) {
    var g, v, x, B, V, Y;
    p.key === "Escape" && dt.openDay !== void 0 && ((v = (g = p.target).closest) != null && v.call(g, '[data-wb-open="day"]')) ? (dt.openDay = void 0, z = dt.opener, dt.opener = void 0, na(!0)) : p.key === "Escape" && dt.picking && ((B = (x = p.target).closest) != null && B.call(x, ".wbGraphCard")) ? (dt.picking = !1, z = "graph-pick", na(!0)) : p.key === "Escape" && dt.graph && ((Y = (V = p.target).closest) != null && Y.call(V, ".wbGraphCard")) && (dt.graph = void 0, na(!0));
  }
  let Za = null;
  function ui(p) {
    var v, x;
    const g = (x = (v = p.target).closest) == null ? void 0 : x.call(v, ".wbStripScroll");
    !g || p.button !== 0 || (Za = { startX: p.pageX, left: g.scrollLeft, moved: !1 }, g.classList.add("wbHeld"), window.addEventListener("mousemove", Ka), window.addEventListener("mouseup", fi, { once: !0 }));
  }
  function Ka(p) {
    const g = _.querySelector(".wbStripScroll");
    if (!Za || !g) return;
    const v = p.pageX - Za.startX;
    !Za.moved && Math.abs(v) > 1 && (Za.moved = !0, g.classList.add("wbDragging")), g.scrollLeft = Za.left - v;
  }
  function fi() {
    Za = null, window.removeEventListener("mousemove", Ka);
    const p = _.querySelector(".wbStripScroll");
    if (!p) return;
    p.classList.remove("wbDragging", "wbHeld");
    const g = [...p.querySelectorAll(".wbSnap")];
    if (g.length) {
      const v = g.reduce((x, B) => Math.abs(B.offsetLeft - p.scrollLeft) < Math.abs(x.offsetLeft - p.scrollLeft) ? B : x);
      p.scrollTo({ left: v.offsetLeft, behavior: "smooth" });
    }
  }
  const $r = (p) => {
    var v, x;
    const g = p.target;
    (v = g.matches) != null && v.call(g, "[data-range-from]") ? dt.range.pickFrom = g.value : (x = g.matches) != null && x.call(g, "[data-range-to]") && (dt.range.pickTo = g.value);
  };
  _.addEventListener("change", $r), _.addEventListener("click", An), _.addEventListener("keydown", Ln), F.addEventListener("change", $r), F.addEventListener("click", An), F.addEventListener("keydown", Ln), _.addEventListener("mousedown", ui);
  const mi = 64, Ur = 30;
  let ho = null, Na = 0;
  const To = () => {
    Na = 0, _.querySelectorAll(".wbPollen .wbPush").forEach((p) => {
      let g = 0, v = 0;
      if (ho) {
        const x = p.parentElement.getBoundingClientRect(), B = x.left + x.width / 2 - ho.x, V = x.top + x.height / 2 - ho.y, Y = Math.hypot(B, V) || 1;
        if (Y < mi) {
          const X = (1 - Y / mi) * Ur;
          g = B / Y * X, v = V / Y * X;
        }
      }
      p.style.transform = g || v ? "translate(" + g.toFixed(1) + "px," + v.toFixed(1) + "px)" : "";
    }), ho && (Na = requestAnimationFrame(To));
  }, Tn = (p) => {
    var v, x;
    if (!((x = (v = p.target).closest) == null ? void 0 : x.call(v, ".wbPollen")) || ia != null && ia.matches) {
      ho && (ho = null, Na || (Na = requestAnimationFrame(To)));
      return;
    }
    ho = { x: p.clientX, y: p.clientY }, Na || (Na = requestAnimationFrame(To));
  }, Yr = () => {
    ho = null, Na || (Na = requestAnimationFrame(To));
  };
  _.addEventListener("pointermove", Tn), _.addEventListener("pointerleave", Yr);
  const Go = typeof ResizeObserver == "function" ? new ResizeObserver(() => Gr(performance.now())) : null;
  Go == null || Go.observe(_);
  const wr = typeof ResizeObserver == "function" ? new ResizeObserver((p) => p.forEach((g) => {
    const v = g.target;
    v._tiles && (v.clientWidth !== v._w || v.clientHeight !== v._h) && Aa(v);
  })) : null;
  function Aa(p) {
    var Y;
    const g = p.clientWidth, v = p.clientHeight;
    if (!g || !v || et) return;
    const x = J1(Number(p.dataset.lat), Number(p.dataset.lon), g, v), B = !!((Y = _.closest("#app")) != null && Y.classList.contains("light")), V = (X) => ' style="left:' + X.left + "px;top:" + X.top + 'px"';
    p._tiles = x, p._w = g, p._h = v, p._frames = null, p._built = Date.now(), p.innerHTML = '<div class="wbRadarLayer wbRadarBase">' + x.map((X) => '<img src="https://' + "abcd"[(X.x + X.y) % 4] + ".basemaps.cartocdn.com/" + (B ? "light_all" : "dark_all") + "/" + ad + "/" + X.x + "/" + X.y + '.png"' + V(X) + ' alt="">').join("") + '</div><div class="wbRadarFrames"></div><i class="wbRadarHome"></i><span class="wbRadarTime"></span><span class="wbRadarCredit">© OpenStreetMap · CARTO · RainViewer</span>', wr == null || wr.observe(p), X1().then((X) => {
      !p.isConnected || et || p._tiles !== x || (p.querySelector(".wbRadarFrames").innerHTML = X.frames.map((G, at) => '<div class="wbRadarLayer wbRadarRain" data-i="' + at + '" hidden>' + x.map((lt) => '<img src="' + X.host + G.path + "/" + ir + "/" + ad + "/" + lt.x + "/" + lt.y + '/2/1_1.png"' + V(lt) + ' alt="">').join("") + "</div>").join(""), p._frames = X.frames, p._hold = 0, Ia(p, X.frames.findLastIndex((G) => G.past)));
    }).catch(() => {
      p.isConnected && (p.querySelector(".wbRadarTime").textContent = St.radarOff);
    });
  }
  function Ia(p, g) {
    const v = p._frames;
    if (!(v != null && v.length)) return;
    p._i = g, p.querySelectorAll(".wbRadarRain").forEach((B) => {
      B.hidden = Number(B.dataset.i) !== g;
    });
    const x = v[g];
    p.querySelector(".wbRadarTime").textContent = pa(new Date(x.time * 1e3), n == null ? void 0 : n()) + (x.past ? "" : " · " + St.forecastTag);
  }
  function rs() {
    _.querySelectorAll(".wbRadarMap").forEach((p) => {
      if (!p._frames) return;
      if (Date.now() - p._built > Ru) {
        Aa(p);
        return;
      }
      if (ia != null && ia.matches) return;
      if (p._hold > 0) {
        p._hold -= gh;
        return;
      }
      const g = p._frames.length - 1, v = p._frames.findLastIndex((B) => B.past), x = p._i >= g ? 0 : p._i + 1;
      Ia(p, x), (x === v || x === g) && (p._hold = K1);
    });
  }
  const ns = () => _.querySelectorAll(".wbRadarImg").forEach((p) => {
    const g = p.dataset.src;
    p.src = g + (g.includes("?") ? "&" : "?") + "hc=" + Date.now();
  }), $o = typeof MutationObserver == "function" ? new MutationObserver(() => _.querySelectorAll(".wbRadarMap").forEach((p) => {
    p._tiles && Aa(p);
  })) : null, is = _.closest("#app");
  is && ($o == null || $o.observe(is, { attributes: !0, attributeFilter: ["class"] }));
  const ia = (ls = window.matchMedia) == null ? void 0 : ls.call(window, "(prefers-reduced-motion: reduce)"), ss = () => {
    hi(), Gr(performance.now());
  };
  (En = ia == null ? void 0 : ia.addEventListener) == null || En.call(ia, "change", ss);
  const Dn = [
    setInterval(() => {
      Wt = /* @__PURE__ */ new Date(), na(!0);
    }, $1),
    setInterval(() => {
      Z = /* @__PURE__ */ new Date(), na(!0);
    }, U1),
    setInterval(Br, j1),
    setInterval(rs, gh),
    setInterval(ns, oa)
  ];
  return na(!0), hi(), {
    update() {
      na(!1);
    },
    // a choice in Settings changed (Next hours' window)
    refresh() {
      na(!0);
    },
    setStyle(p) {
      !p || p === l || (l = p, _.dataset.style = l, F.dataset.style = l, na(!0), hi());
    },
    destroy() {
      var p;
      cancelAnimationFrame(Na), _.removeEventListener("pointermove", Tn), _.removeEventListener("pointerleave", Yr), et = !0, Dn.forEach(clearInterval), ft && cancelAnimationFrame(ft), ft = 0, Go == null || Go.disconnect(), wr == null || wr.disconnect(), $o == null || $o.disconnect(), (p = ia == null ? void 0 : ia.removeEventListener) == null || p.call(ia, "change", ss), fi(), _.removeEventListener("click", An), _.removeEventListener("change", $r), _.removeEventListener("keydown", Ln), _.removeEventListener("mousedown", ui), F.removeEventListener("click", An), F.removeEventListener("change", $r), F.removeEventListener("keydown", Ln), ["daily", "hourly"].forEach(ht), _.remove(), F.remove();
    }
  };
}
const ji = "#E1E1E1", Ph = "#F7F4F0", Nc = "#03a9f4", ie = 14, ce = 172;
let Ig = 0;
const Ee = (r) => Math.round(r * 100) / 100, No = (r, n, i) => Math.max(n, Math.min(i, r)), pr = (r, n, i, l, u, b) => '<rect x="' + Ee(r) + '" y="' + Ee(n) + '" width="' + Ee(i) + '" height="' + Ee(l) + '" fill="' + u + '"' + (b != null ? ' opacity="' + b + '"' : "") + "/>", Ic = (r) => r.map((n, i) => (i ? "L" : "M") + Ee(n[0]) + " " + Ee(n[1])).join("");
function Fc(r) {
  const n = (r == null ? void 0 : r.attributes) || {};
  return n.device_class === "curtain" ? "curtain" : n.device_class === "blind" || n.current_tilt_position != null ? "venetian" : "blind";
}
const Cr = [
  [2, ["#070B16", "#0E2447", "#1B3A6B", "#0A1733", 0.9]],
  [6.5, ["#0B0F1C", "#2E7FD6", "#F2743B", "#F1B6C8", 0.95]],
  [9.5, ["#8FC4EC", "#4DA3E8", "#F4FAFF", "#2F7FCF", 0.7]],
  [13, ["#9ED3F6", "#3F97E6", "#FFFFFF", "#2B86D9", 0.65]],
  [17, ["#9FC2E4", "#4A8ED4", "#FFD9B8", "#5E8FD6", 0.75]],
  [19, ["#4B5E86", "#3B86E0", "#FF6A3D", "#B07CE8", 0.95]],
  [21.5, ["#1A2140", "#1F3F7A", "#B4506E", "#3E59A6", 0.8]],
  [26, ["#070B16", "#0E2447", "#1B3A6B", "#0A1733", 0.9]]
];
function Fg(r) {
  const n = r < 2 ? r + 24 : r;
  let i = Cr[0], l = Cr[Cr.length - 1];
  for (let w = 0; w < Cr.length - 1; w++) if (n >= Cr[w][0] && n <= Cr[w + 1][0]) {
    i = Cr[w], l = Cr[w + 1];
    break;
  }
  const u = (n - i[0]) / (l[0] - i[0]), b = u * u * (3 - 2 * u), m = (w, T) => {
    const E = parseInt(w.slice(1), 16), _ = parseInt(T.slice(1), 16);
    return "#" + [16, 8, 0].map((D) => Math.round((E >> D & 255) + ((_ >> D & 255) - (E >> D & 255)) * b).toString(16).padStart(2, "0")).join("");
  };
  return { top: m(i[1][0], l[1][0]), bot: m(i[1][1], l[1][1]), warm: m(i[1][2], l[1][2]), cool: m(i[1][3], l[1][3]), op: i[1][4] + (l[1][4] - i[1][4]) * b, t: n };
}
function Wg(r) {
  const n = parseInt(r.slice(1), 16), i = (n >> 16 & 255) / 255, l = (n >> 8 & 255) / 255, u = (n & 255) / 255, b = Math.max(i, l, u), m = Math.min(i, l, u);
  let w = 0, T = 0;
  const E = (b + m) / 2;
  if (b !== m) {
    const _ = b - m;
    T = E > 0.5 ? _ / (2 - b - m) : _ / (b + m), w = (b === i ? (l - u) / _ + (l < u ? 6 : 0) : b === l ? (u - i) / _ + 2 : (i - l) / _ + 4) / 6;
  }
  return [w * 360, T * 100, E * 100];
}
function Yu(r, n, i) {
  n = No(n, 0, 100) / 100, i = No(i, 0, 100) / 100;
  const l = (m) => (m + r / 30) % 12, u = n * Math.min(i, 1 - i), b = (m) => i - u * Math.max(-1, Math.min(l(m) - 3, Math.min(9 - l(m), 1)));
  return "#" + [b(0), b(8), b(4)].map((m) => Math.round(m * 255).toString(16).padStart(2, "0")).join("");
}
const [Zu, Ku, Xu] = Wg(ji), Rh = Yu(Zu, Ku, Math.max(6, Xu - 14)), qg = Yu(Zu, Ku, Math.min(96, Xu + 16));
function Vg(r, n, i, l, u) {
  const b = ce / 2, m = ce * 0.12, w = b - (b - m) * r, T = (U) => U ** 1.3, E = No(i, -1.5, 1.5), _ = (U) => -(Math.abs(E) * 4.6 * U ** 1.5) * Math.sign(E), D = r * 1.4, F = (U, K) => {
    const j = Math.min(4.8, Math.abs(i) * 2.6) * (K ? 1 : -1) * Math.sign(i || 1), O = K ? U + w : U, et = K ? U : U + w, ot = (gt) => O + _(gt) + j * Math.sin(gt * Math.PI * 1.2 + l) * T(gt) * 1.4 + D * Math.sin(gt * Math.PI * 2 + l * 0.6) * T(gt) * (K ? 1 : -1), ft = [[et, ie]];
    for (let gt = 0; gt <= 12; gt++) ft.push([ot(gt / 12), ie + ce * gt / 12]);
    ft.push([et, ie + ce]);
    let tt = '<path d="' + Ic(ft) + 'Z" fill="' + ji + '"/>';
    if (u) return tt;
    const q = 1.35 + ((K ? i > 0 : i < 0) ? 0.35 : 0), z = (gt) => {
      const Dt = gt / 7, dt = K ? 1 - Dt : Dt, $ = (1 - dt) ** 1.3, Wt = U + w * Dt;
      return Array.from({ length: 13 }, (Z, it) => {
        const ct = it / 12;
        return [Wt + _(ct) * $ + j * q * Math.sin(ct * Math.PI * 1.2 + l - dt * 3.2) * T(ct) * 1.4 * $ + D * 1.6 * Math.sin(ct * Math.PI * 2 + l * 0.6 - dt * 2.5) * T(ct) * r * (0.4 + 0.6 * $), ie + ce * ct];
      });
    }, nt = [1, 2, 3, 4, 5, 6].map(z);
    for (let gt = 0; gt < 6; gt += 2) tt += '<path d="' + Ic(nt[gt]) + Ic(nt[gt + 1].slice().reverse()).replace("M", "L") + 'Z" fill="#fff"/>';
    return tt;
  }, k = b - (b - m) * n;
  return { body: F(ie, !0) + F(ie + ce - w, !1), rails: [{ x: ie + k - 4, y: ie, w: 4, h: ce }, { x: ie + ce - k, y: ie, w: 4, h: ce }], head: 6.4 };
}
function jg(r, n, i) {
  const l = ce * (1 - r);
  let u = "";
  if (l > 1 && (u += pr(ie, ie, ce, l, ji), !i))
    for (let b = 1; b < 7; b += 2) u += pr(ie + ce * b / 7, ie, ce / 7, l, "#fff");
  return { body: u, rails: [{ x: ie, y: ie + ce * (1 - n) - 7, w: ce, h: 11 }], head: 10.4 };
}
function zg(r, n, i, l) {
  const u = 9 - 7 * (i / 100), b = ie + ce * (1 - r), m = Math.ceil(ce / 10) + 1, w = ie + u / 2, T = (ie + ce - u / 2 - w) / (m - 1), E = 0.8, _ = 0.6, D = Array.from({ length: m }, (U, K) => Math.max(w + K * _, Math.min(w + K * T, b - u / 2 - (m - 1 - K) * _))), F = D.slice(0, -1).map((U, K) => No((D[K + 1] - U - _) / (T - _), 0, 1));
  F.push(F[m - 2]);
  let k = "";
  return D.forEach((U, K) => {
    const j = E + (u - E) * F[K], O = Math.max(0.5, j / 2), et = Math.max(0.4, j * 0.114);
    k += pr(ie, U - O, ce, Math.max(1, j), ji), !l && j > 2.2 && (k += pr(ie, U + O - et, ce, et, Rh) + pr(ie, U - O, ce, et * 0.55, qg, 0.75));
  }), l || [0.22, 0.78].forEach((U) => {
    k += pr(ie + ce * U - 0.7, ie, 1.4, Math.max(0, D[m - 1] + 1 - ie), Rh, 0.85);
  }), { body: k, rails: [{ x: ie, y: ie + ce * (1 - n) - 8, w: ce, h: 8 }], head: 8.8 };
}
const Hh = (r, n, i, l, u, b, m) => r === "curtain" ? Vg(n, i, u, b, m) : r === "venetian" ? zg(n, i, l, m) : jg(n, i, m);
function Gg(r, n) {
  let i = "", l = "";
  return n.forEach((u) => {
    const b = u.w > u.h, m = No(b ? ie + ce / 2 : u.x + u.w / 2, 17, 183), w = No(b ? u.y + u.h / 2 : ie + ce / 2, 17, 183);
    i += b ? pr(ie, No(u.y + u.h / 2, ie, ie + ce) - 1, ce, 2, Nc) : pr(No(u.x + u.w / 2, ie, ie + ce) - 1, ie, 2, ce, Nc);
    const T = b ? "M" + Ee(m - 4) + " " + Ee(w - 3) + "l4 -3l4 3M" + Ee(m - 4) + " " + Ee(w + 3) + "l4 3l4 -3" : "M" + Ee(m - 3) + " " + Ee(w - 4) + "l-3 4l3 4M" + Ee(m + 3) + " " + Ee(w - 4) + "l3 4l-3 4";
    l += '<circle cx="' + Ee(m) + '" cy="' + Ee(w) + '" r="11" fill="' + Nc + '" filter="url(#' + r + 's)"/><path d="' + T + '" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>';
  }), { lines: i, knobs: l };
}
function $g(r, n) {
  const i = /* @__PURE__ */ new Date(), l = Fg(i.getHours() + i.getMinutes() / 60), u = 42 + 18 * Math.sin(l.t * 0.5), b = l.t >= 5 && l.t <= 20 ? 40 - 48 * Math.sin(Math.PI * (l.t - 5) / 15) : 80, m = Hh(n.kind, n.pos / 100, n.bar / 100, n.tilt, n.vel, n.ph, !1), w = n.ghostAlpha > 4e-3 && n.ghost != null ? Hh(n.kind, n.ghost / 100, n.ghost / 100, n.tilt, 0, 0, !0).body : "", T = n.grip > 4e-3 ? Gg(r, m.rails) : null, E = (_) => pr(ie, ie, ce, ce, _);
  return '<svg viewBox="0 0 200 200" aria-hidden="true" focusable="false"><defs><clipPath id="' + r + 'c"><rect x="14" y="14" width="172" height="172" rx="8"/></clipPath><linearGradient id="' + r + 'l" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + l.top + '"/><stop offset="1" stop-color="' + l.bot + '"/></linearGradient><radialGradient id="' + r + 'w" cx="' + Ee(u) + '%" cy="' + Ee(b) + '%" r="58%"><stop offset="0" stop-color="' + l.warm + '" stop-opacity="' + Ee(l.op * 0.8) + '"/><stop offset="1" stop-color="' + l.warm + '" stop-opacity="0"/></radialGradient><radialGradient id="' + r + 'k" cx="' + Ee(100 - u * 0.8) + '%" cy="' + Ee(100 - b * 0.6) + '%" r="62%"><stop offset="0" stop-color="' + l.cool + '" stop-opacity="' + Ee(l.op * 0.64) + '"/><stop offset="1" stop-color="' + l.cool + '" stop-opacity="0"/></radialGradient><filter id="' + r + 's" x="-5%" y="-50%" width="110%" height="300%"><feDropShadow dx="0" dy="1.2" stdDeviation="1.2" flood-color="#000" flood-opacity=".18"/></filter></defs><rect x="6" y="6" width="188" height="188" rx="16" fill="' + Ph + '" stroke="#E3E3E3" stroke-width=".4"/><g clip-path="url(#' + r + 'c)">' + E("url(#" + r + "l)") + E("url(#" + r + "w)") + E("url(#" + r + "k)") + (w ? '<g opacity="' + Ee(n.ghostAlpha) + '">' + w + "</g>" : "") + m.body + '<rect x="14" y="14" width="172" height="' + m.head + '" fill="' + ji + '" filter="url(#' + r + 's)"/></g>' + (T ? '<g clip-path="url(#' + r + 'c)" opacity="' + Ee(n.grip) + '">' + T.lines + "</g>" : "") + '<rect x="13.5" y="13.5" width="173" height="173" rx="8.5" fill="none" stroke="' + Ph + '" stroke-width="3"/>' + (T ? '<g opacity="' + Ee(n.grip) + '">' + T.knobs + "</g>" : "") + "</svg>";
}
function Ug({ onMove: r, onSet: n }) {
  var tt;
  const i = "cv" + ++Ig, l = document.createElement("div");
  l.className = "tfCoverArt";
  const u = (tt = window.matchMedia) == null ? void 0 : tt.call(window, "(pointer: coarse)").matches;
  let b = null;
  const m = { pos: 0, tilt: 0, vel: 0, ph: 0, grip: 0, ghost: 0, gpos: null, last: 0 };
  let w = 0, T = !1, E = !1, _ = null, D = 0, F = 0;
  const k = () => (b == null ? void 0 : b.kind) === "curtain" ? "x" : "y", U = () => _ || T || E || b.moving || b.target != null ? 1 : u ? performance.now() < F ? 1 : 0.4 : 0, K = () => {
    l.innerHTML = $g(i, { kind: b.kind, pos: m.pos, bar: b.target ?? m.pos, tilt: m.tilt, vel: m.vel, ph: m.ph, ghost: m.gpos, ghostAlpha: m.ghost, grip: m.grip });
  };
  function j(q) {
    w = 0;
    const z = m.last ? Math.min(0.064, (q - m.last) / 1e3) : 1 / 60, nt = z * 60;
    m.last = q;
    const gt = b.pos - m.pos, Dt = m.pos;
    m.pos += Math.sign(gt) * Math.min(Math.abs(gt), Math.max(10.5, Math.abs(gt) * 1.4) * z), Math.abs(b.pos - m.pos) < 0.03 && (m.pos = b.pos), m.vel = m.vel * 0.86 + (m.pos - Dt) / nt * 0.14, Math.abs(m.vel) < 0.015 && m.pos === b.pos && (m.vel = 0), (m.pos !== Dt || m.vel) && (m.ph += (0.06 + Math.abs(m.vel) * 0.03) * nt);
    const dt = b.tilt - m.tilt;
    m.tilt += Math.sign(dt) * Math.min(Math.abs(dt), Math.max(60, Math.abs(dt) * 4) * z);
    const $ = U();
    m.grip += ($ - m.grip) * Math.min(1, z * ($ > m.grip ? 11 : 3.5)), Math.abs($ - m.grip) < 0.01 && (m.grip = $);
    const Wt = b.target != null && Math.abs(b.target - m.pos) > 0.5 ? 0.22 : 0;
    b.target != null && (m.gpos = b.target), m.ghost += (Wt - m.ghost) * Math.min(1, z * (Wt > m.ghost ? 16 : 3)), Math.abs(Wt - m.ghost) < 4e-3 && (m.ghost = Wt), K(), m.pos !== b.pos || m.vel || m.tilt !== b.tilt || m.grip !== $ || m.ghost !== Wt ? w = requestAnimationFrame(j) : m.last = 0;
  }
  const O = () => {
    b && !w && (w = requestAnimationFrame(j));
  }, et = setInterval(() => {
    b && !w && K();
  }, 60 * 1e3), ot = (q) => {
    const z = l.getBoundingClientRect();
    return k() === "x" ? (q.clientX - z.left) / z.width : (q.clientY - z.top) / z.height;
  };
  l.addEventListener("pointerdown", (q) => {
    var gt;
    if (!(b != null && b.canSet) || q.button > 0) return;
    q.preventDefault(), (gt = l.setPointerCapture) == null || gt.call(l, q.pointerId);
    const z = b.target ?? b.pos, nt = l.getBoundingClientRect();
    _ = { p0: ot(q), from: z, x0: q.clientX, value: null, side: null }, b.kind === "curtain" && z > 0 && (_.side = (q.clientX - nt.left) / nt.width < 0.5 ? "L" : "R"), O();
  }), l.addEventListener("pointermove", (q) => {
    if (!_) return;
    let z;
    if (b.kind === "curtain") {
      if (!_.side) {
        const gt = q.clientX - _.x0;
        if (Math.abs(gt) < 4) return;
        _.side = gt < 0 ? "L" : "R";
      }
      const nt = (ce / 2 - ce * 0.12) / 200;
      z = _.from + (_.side === "L" ? -1 : 1) * ((ot(q) - _.p0) / nt) * 100;
    } else z = _.from - (ot(q) - _.p0) / (ce / 200) * 100;
    _.value = No(z, 0, 100), r(_.value);
  });
  const ft = () => {
    if (!_) return;
    const q = _.value;
    _ = null, q != null && n(Math.round(q)), O();
  };
  return l.addEventListener("pointerup", ft), l.addEventListener("pointercancel", ft), l.addEventListener("lostpointercapture", ft), l.addEventListener("pointerenter", () => {
    T = !0, O();
  }), l.addEventListener("pointerleave", () => {
    T = !1, O();
  }), l.addEventListener("focus", () => {
    E = l.matches(":focus-visible"), O();
  }), l.addEventListener("blur", () => {
    E = !1, O();
  }), l.addEventListener("keydown", (q) => {
    if (!(b != null && b.canSet)) return;
    const z = Math.round(b.target ?? b.pos), nt = q.shiftKey ? 10 : 1, gt = { ArrowUp: z + nt, ArrowRight: z + nt, ArrowDown: z - nt, ArrowLeft: z - nt, PageUp: z + 25, PageDown: z - 25, Home: 0, End: 100 }[q.key];
    if (gt == null) return;
    q.preventDefault();
    const Dt = No(gt, 0, 100);
    r(Dt), clearTimeout(D), D = setTimeout(() => n(Dt), 500);
  }), {
    el: l,
    update(q) {
      const z = !b;
      b = q, z && (m.pos = b.pos, m.tilt = b.tilt, F = performance.now() + 1500, u && setTimeout(O, 1600)), l.classList.toggle("x", k() === "x"), l.classList.toggle("y", k() === "y"), b.canSet ? (l.tabIndex = 0, l.setAttribute("role", "slider"), l.setAttribute("aria-valuemin", "0"), l.setAttribute("aria-valuemax", "100"), l.setAttribute("aria-valuenow", String(Math.round(b.target ?? b.pos))), l.setAttribute("aria-orientation", k() === "x" ? "horizontal" : "vertical")) : l.setAttribute("role", "img"), l.setAttribute("aria-label", b.name + (b.canSet ? " position" : "")), l.setAttribute("aria-valuetext", b.text), O();
    },
    destroy() {
      cancelAnimationFrame(w), w = 0, clearInterval(et), clearTimeout(D), l.remove();
    }
  };
}
const ga = (r) => Math.round(r * 100) / 100, Qe = (r) => r * Math.PI / 180, Tr = (r, n, i) => r + (n - r) * i, Wc = {
  iso: { yaw: 45, pitch: 35.26, label: "Isometric" },
  three: { yaw: 22, pitch: 50, label: "Three-quarter" },
  tilted: { yaw: 7, pitch: 66, label: "Tilted" },
  front: { yaw: 0, pitch: 60, label: "Front" },
  // straight on, angled up 30° from Flat so the front edges show it is 3D
  flat: { yaw: 0, pitch: 90, label: "Flat" }
  // dead straight on; only the shadows show depth
};
function Oh(r, n, i, l = 45, u = 35.26) {
  const b = r * Math.sqrt(1.5), m = Math.cos(Qe(l)), w = Math.sin(Qe(l)), T = Math.cos(Qe(u)), E = Math.sin(Qe(u)), _ = 0.68, D = 0.12;
  return {
    U: r,
    ox: n,
    oy: i,
    yaw: l,
    V: [w * T, m * T, E],
    L: [_ * m + D * w, -_ * w + D * m],
    k: b,
    cy: m,
    sy: w,
    sp: E,
    cp: T,
    p: ([F, k, U]) => {
      const K = F * m - k * w, j = F * w + k * m;
      return [n + K * b, i + (j * E - U * T) * b];
    },
    // screen point → world x, y on the plane at height z
    ground(F, k, U) {
      const K = (F - n) / b, j = ((k - i) / b + U * T) / E;
      return [K * m + j * w, -K * w + j * m];
    }
  };
}
const hr = (r, n = !0) => "M" + r.map(([i, l]) => `${ga(i)} ${ga(l)}`).join("L") + (n ? "Z" : "");
function Mo(r, n, i, l = 7) {
  const u = [], b = [[r / 2 - i, n / 2 - i, 0], [-(r / 2 - i), n / 2 - i, 90], [-(r / 2 - i), -(n / 2 - i), 180], [r / 2 - i, -(n / 2 - i), 270]];
  for (const [m, w, T] of b)
    for (let E = 0; E <= l; E++) {
      const _ = Qe(T + 90 * E / l);
      u.push([m + i * Math.cos(_), w + i * Math.sin(_)]);
    }
  return u;
}
const Ke = (r, n = 56) => Array.from({ length: n }, (i, l) => [r * Math.cos(2 * Math.PI * l / n), r * Math.sin(2 * Math.PI * l / n)]);
function Be(r, n, i, l = !0, u = (b, m, w) => [b, m, w]) {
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
const Io = (r, n) => ({ ...r, verts: r.verts.map(n) }), qi = (r, n, i) => ([l, u, b]) => [l + r, u + n, b + i], Zs = (r, n = 0, i = 0) => {
  const l = Math.cos(Qe(r)), u = Math.sin(Qe(r));
  return ([b, m, w]) => [n + (b - n) * l - (m - i) * u, i + (b - n) * u + (m - i) * l, w];
}, od = (r, n = 0, i = 0) => {
  const l = Math.cos(Qe(r)), u = Math.sin(Qe(r));
  return ([b, m, w]) => [b, n + (m - n) * l + (w - i) * u, i - (m - n) * u + (w - i) * l];
}, Yg = (r, n) => [r[0] - n[0], r[1] - n[1], r[2] - n[2]], Nh = (r, n) => r[0] * n[0] + r[1] * n[1] + r[2] * n[2], Ih = (r) => r.reduce((n, i) => [n[0] + i[0] / r.length, n[1] + i[1] / r.length, n[2] + i[2] / r.length], [0, 0, 0]);
function Zg(r) {
  const n = [0, 0, 0];
  for (let i = 0; i < r.length; i++) {
    const l = r[i], u = r[(i + 1) % r.length];
    n[0] += (l[1] - u[1]) * (l[2] + u[2]), n[1] += (l[2] - u[2]) * (l[0] + u[0]), n[2] += (l[0] - u[0]) * (l[1] + u[1]);
  }
  return n;
}
function Ju(r, n = [1, 1, 1]) {
  const i = Ih(r.verts);
  return r.faces.map((l) => {
    const u = l.idx.map((m) => r.verts[m]);
    let b = Zg(u);
    return Nh(b, Yg(Ih(u), i)) < 0 && (b = [-b[0], -b[1], -b[2]]), Nh(b, n) > 1e-6 * Math.hypot(...b);
  });
}
const ko = (r, n, i) => hr(n.faces[i].idx.map((l) => r.p(n.verts[l])));
function Pe(r, n, i = "", l = "") {
  const u = n.verts.map(r.p), b = Ju(n, r.V);
  let m = "";
  n.faces.forEach((E, _) => {
    b[_] && (m += hr(E.idx.map((D) => u[D])));
  });
  const w = /* @__PURE__ */ new Map();
  n.faces.forEach((E, _) => {
    for (let D = 0; D < E.idx.length; D++) {
      const F = E.idx[D], k = E.idx[(D + 1) % E.idx.length], U = F < k ? `${F}-${k}` : `${k}-${F}`;
      w.has(U) || w.set(U, { a: F, b: k, fs: [] }), w.get(U).fs.push(_);
    }
  });
  let T = "";
  for (const { a: E, b: _, fs: D } of w.values()) {
    const [F, k] = D, U = b[F], K = k === void 0 ? !1 : b[k], j = k !== void 0 && n.faces[F].smooth && n.faces[k].smooth;
    (U !== K || U && K && !j) && (T += `M${ga(u[E][0])} ${ga(u[E][1])}L${ga(u[_][0])} ${ga(u[_][1])}`);
  }
  return `<g${i ? ` data-part="${i}"` : ""}${l ? ` class="${l}"` : ""}><path class="face" d="${m}"/><path class="edge" d="${T}"/></g>`;
}
function Kg(r) {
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
let Xg = 0;
function ra(r, n, i, l, u = "") {
  const b = n.verts.filter((T) => T[2] >= i - 0.01).map(([T, E, _]) => r.p([T + (_ - i) * r.L[0], E + (_ - i) * r.L[1], i]));
  if (b.length < 3) return "";
  const m = hr(Kg(b));
  if (!u) return `<path class="shade" fill="url(#${l})" d="${m}"/>`;
  const w = `clip${++Xg}`;
  return `<clipPath id="${w}"><path d="${u}"/></clipPath><path class="shade" fill="url(#${l})" clip-path="url(#${w})" d="${m}"/>`;
}
const Dr = (r, n, i = "edge", l = !0) => `<path class="${i}" d="${hr(n.map(r.p), l)}"/>`, ka = (r, n, i, l = "edge") => {
  const [u, b] = r.p(n), [m, w] = r.p(i);
  return `<path class="${l}" d="M${ga(u)} ${ga(b)}L${ga(m)} ${ga(w)}"/>`;
};
function vn(r, n, i, l, { part: u = "", cls: b = "", w: m = 0 } = {}) {
  const [w, T] = r.p(n), E = r.k, _ = `matrix(${ga(E * r.cy)} ${ga(E * r.sy * r.sp)} ${ga(-E * r.sy)} ${ga(E * r.cy * r.sp)} ${ga(w)} ${ga(T)})`, D = m ? `<rect x="${-m / 2}" y="${-l * 0.9}" width="${m}" height="${l * 1.8}" fill="transparent"/>` : "";
  return `<g transform="${_}"${u ? ` data-part="${u}"` : ""}>${D}<text class="st ${b}" font-size="${l}" text-anchor="middle" dominant-baseline="central">${i}</text></g>`;
}
class Jg {
  constructor(n, i = 0.24, l = 0.62) {
    this.x = n, this.t = n, this.v = 0, this.k = i, this.d = l;
  }
  step() {
    return this.v = (this.v + (this.t - this.x) * this.k) * this.d, this.x += this.v, Math.abs(this.v) < 1e-3 && Math.abs(this.t - this.x) < 1e-3 ? (this.x = this.t, this.v = 0, !1) : !0;
  }
}
const Qg = "http://www.w3.org/2000/svg", tb = matchMedia("(prefers-reduced-motion: reduce)");
let eb = 0;
class Er {
  constructor(n, i = {}) {
    Yp(this, "tick", () => {
      let n = !1;
      for (const i of this.springs) n = i.step() || n;
      this.paint(), this.raf = n ? requestAnimationFrame(this.tick) : 0;
    });
    this.id = `ctl${++eb}`, this.opts = i, this.onChange = i.onChange || (() => {
    }), this.springs = [];
    const l = Wc[i.camera] || Wc.iso;
    this.yaw = this.spring(l.yaw, 0.12, 0.7), this.pitch = this.spring(l.pitch, 0.12, 0.7), this.fillAmt = this.spring(i.fill ? 1 : 0, 0.14, 0.7), this.lift = 20;
    const u = this.svg = document.createElementNS(Qg, "svg");
    this.box = [400, 400], u.setAttribute("viewBox", "0 0 400 400"), u.setAttribute("class", "iso"), u.tabIndex = 0, n.prepend(u), u.addEventListener("pointerdown", (m) => {
      var T, E, _, D;
      const w = (_ = (E = (T = m.target).closest) == null ? void 0 : E.call(T, "[data-part]")) == null ? void 0 : _.dataset.part;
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
    const [n, i, l] = this.base, [u, b] = this.box, m = this.fillAmt.x, w = i + (u - 400) / 2, T = l + (b - 400) / 2, E = Oh(n, w, T, this.yaw.x, this.pitch.x);
    return m < 1e-3 ? E : Oh(n, Tr(w, u / 2, m), Tr(T, b / 2 + this.lift * E.cp * E.k / 2, m), this.yaw.x, this.pitch.x);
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
    const T = (this.box[0] - 48) / u.k, E = ((this.box[1] - 48) / u.k - this.lift * u.cp) / u.sp, _ = Math.max(n * 0.6, (T * b - E * m) / w), D = Math.max(i * 0.6, (E * b - T * m) / w);
    return [Tr(n, _, l), Tr(i, D, l)];
  }
  setCamera(n) {
    const i = Wc[n];
    i && (this.yaw.t = i.yaw, this.pitch.t = i.pitch, this.kick());
  }
  spring(n, i, l) {
    const u = new Jg(n, i, l);
    return this.springs.push(u), u;
  }
  kick() {
    if (tb.matches) {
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
class ab extends Er {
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
    const i = this.v, l = 11 + this.h.x, [u, b] = this.size(68, 68), m = Math.min(u, b) / 68, w = Be(Mo(u, b, 18 * m), 0, 8), T = Be(Ke(25 * m), 8, 11), E = Be(Ke(18.5 * m), 11, l), _ = Ke(12.5 * m).map(([F, k]) => [F, k, l]), D = Math.max(0, Math.min(1, this.glow.x));
    return ra(i, w, 0, n) + Pe(i, w) + Pe(i, T, "cap") + ra(i, E, 11, n, ko(i, T, 1)) + Pe(i, E, "cap") + Dr(i, _) + (D > 0.01 ? `<g style="opacity:${D.toFixed(3)}">${Dr(i, _, "accent")}</g>` : "");
  }
}
class qc extends Er {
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
    const i = this.v, l = this.t.x, u = !!this.opts.bare, [b, m] = u ? this.size(48, 72) : this.size(72, 96), w = u ? b / 48 : b / 72, T = u ? m / 72 : m / 96, E = Math.min(w, T), _ = u ? 0 : 6, D = _ + 3, F = Tr(3, 12, l), k = Tr(12, 3, l), U = (F + k) / 2 - 1.4, K = 31 * T, j = Be(Mo(b, m, 16 * E), 0, 6), O = Be(Mo(48 * w, 72 * T, 9 * E), _, D), et = [[-K, D], [K, D], [K, D + k], [0, D + U], [-K, D + F]], ot = Be(et, -20 * w, 20 * w, !1, (z, nt, gt) => [gt, z, nt]), ft = (z) => D + (z < 0 ? Tr(F, U, (z + K) / K) : Tr(U, k, z / K)) + 0.05, tt = Ke(4.2 * E, 36).map(([z, nt]) => [z, nt - K / 2, ft(nt - K / 2)]), q = [[0, K * 0.32], [0, K * 0.68]].map(([z, nt]) => [z, nt, ft(nt)]);
    return (u ? ra(i, O, 0, n) : ra(i, j, 0, n) + Pe(i, j)) + Pe(i, O, "paddle") + ra(i, ot, D, n, ko(i, O, 1)) + Pe(i, ot, "paddle") + // words in place of O and I when it's given them (the light dial's Colour / White rocker, Matt 25 Nov): the
    // pressed half's word is the choice. labels[0] is On, at the front; labels[1] Off, at the back
    (this.opts.labels ? vn(i, [0, K / 2, ft(K / 2)], this.opts.labels[0], (this.opts.textSize || 6) * E, { part: "paddle", cls: this.on ? "sel" : "", w: 40 }) + vn(i, [0, -K / 2, ft(-K / 2)], this.opts.labels[1], (this.opts.textSize || 6) * E, { part: "paddle", cls: this.on ? "" : "sel", w: 40 }) : Dr(i, tt, this.on ? "edge mark" : "accent mark") + ka(i, q[0], q[1], this.on ? "accent mark" : "edge mark"));
  }
}
class ob extends Er {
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
    const i = this.v, l = this.size(44, 136)[1], u = 44, b = 1, m = l / 136, w = 1, T = 48 * m, E = 6 + this.kh.x, _ = T - this.L.x * 2 * T;
    this.travel = 2 * T;
    const D = Math.min(32 * b, u - 12), F = D / 32, k = Be(Mo(u, l, 16 * w), 0, 6), U = Io(Be(Mo(D, 16 * w, 5 * w), 6, E), qi(0, _, 0));
    let K = "";
    for (let et = 0; et <= 10; et++) {
      const ot = T - et * (2 * T) / 10, ft = (et % 5 === 0 ? 7 : 4) * b, tt = 9 * w;
      K += ka(i, [tt, ot, 6], [tt + ft, ot, 6]) + ka(i, [-tt, ot, 6], [-tt - ft, ot, 6]);
    }
    const j = Mo(6 * w, 2 * T + 6 * w, 3 * w).map(([et, ot]) => [et, ot, 6]), O = [[-3 * w, T + 3 * w, 6], [3 * w, T + 3 * w, 6], [3 * w, _, 6], [-3 * w, _, 6]];
    return ra(i, k, 0, n) + Pe(i, k, "plate") + `<g class="deco">${K}${Dr(i, j)}<path class="level" d="${hr(O.map(i.p))}"/></g>` + ra(i, U, 6, n, ko(i, k, 1)) + Pe(i, U, "knob") + `<g class="deco">${ka(i, [-12 * F, _, E], [12 * F, _, E])}${ka(i, [-8 * F, _ - 3.5 * w, E], [8 * F, _ - 3.5 * w, E])}${ka(i, [-8 * F, _ + 3.5 * w, E], [8 * F, _ + 3.5 * w, E])}</g>`;
  }
}
class Fh extends Er {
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
    const i = this.v, l = 7 + this.kh.x, u = this.ang(this.val.x), [b, m] = this.size(92, 92), w = Math.min(b, m) / 92, T = w, E = w, _ = (tt, q, z) => [tt * Math.cos(q) * T, tt * Math.sin(q) * E, z], D = Be(Ke(46 * w, 72), 0, 7), F = Be(Ke(22 * w, 64), 7, l), k = Math.min(this.now ?? this.value, this.value), U = Math.max(this.now ?? this.value, this.value);
    let K = "";
    const j = Math.round((this.max - this.min) / this.tickStep), O = Math.max(1, Math.round(this.major / 2));
    for (let tt = 0; tt <= j; tt++) {
      const q = this.min + tt * this.tickStep, z = Qe(this.ang(q)), nt = tt % this.major === 0, gt = nt ? 36.5 : tt % O === 0 ? 34.5 : 33.2, Dt = !this.tint && this.now != null && q >= k && q <= U && this.value > this.now, dt = this.tint ? 'edge tint" style="stroke:' + this.tint(q) : Dt ? "accent" : "edge";
      K += ka(i, _(30, z, 7), _(this.tint ? 37 : gt, z, 7), dt);
      const $ = nt ? this.labelOf(q) : null;
      $ != null && $ !== "" && (K += vn(i, _(41.5, z, 7), $, 4 * w));
    }
    let et = "";
    for (let tt = 0; tt < 40; tt++) {
      const q = Qe(u + tt * 9), z = Math.cos(q), nt = Math.sin(q), gt = 22 * w;
      z * i.V[0] + nt * i.V[1] > 0.12 * Math.hypot(i.V[0], i.V[1]) && (et += ka(i, [gt * z, gt * nt, 9], [gt * z, gt * nt, l - 2.2]));
    }
    this.title && (K += vn(i, _(37, Qe(90 - this.yaw.x), 7), this.title, 4.6 * w, { cls: "sel" }));
    const ot = Qe(u), ft = Ke(18.5 * w, 64).map(([tt, q]) => [tt, q, l]);
    return ra(i, D, 0, n) + Pe(i, D, "knob") + `<g class="deco">${K}</g>` + ra(i, F, 7, n, ko(i, D, 1)) + Pe(i, F, "knob") + `<g class="deco">${et}${Dr(i, ft)}` + (this.tint ? `<path class="swatch" style="fill:${this.tint(this.value)}" d="${hr(Ke(8 * w, 40).map(([tt, q]) => i.p([tt, q, l])))}"/>` : "") + `${ka(i, [(this.tint ? 10 : 5) * w * Math.cos(ot), (this.tint ? 10 : 5) * w * Math.sin(ot), l], [15.5 * w * Math.cos(ot), 15.5 * w * Math.sin(ot), l], "edge pointer")}</g>`;
  }
}
class rb extends Er {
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
    const i = this.v, l = this.A.x - this.yaw.x, u = 12 + this.ph.x, [b, m] = this.size(92, 92), w = b / 92, T = m / 92, E = Math.min(w, T), _ = Be(Mo(b, m, 20 * E), 0, 7), D = Be(Ke(15 * E, 48), 7, 12), F = Io(Be([[-12, -5], [16, -5], [24, 0], [16, 5], [-12, 5]].map(([U, K]) => [U * E, K * E]), 12, u, !1), Zs(l));
    let k = "";
    return this.positions.forEach((U, K) => {
      const j = Qe(U.a - this.yaw.x), O = K === this.index, et = Math.cos(j), ot = Math.sin(j), ft = Ke(1.7 * E, 20).map(([tt, q]) => [tt + 26.5 * et * w, q + 26.5 * ot * T, 7]);
      k += O ? `<path class="dotfill" d="${hr(ft.map(i.p))}"/>` : Dr(i, ft), k += vn(i, [37.5 * et * w, 37.5 * ot * T, 7], U.label, 5.6 * E, { part: `pos-${K}`, cls: O ? "sel" : "", w: 26 });
    }), ra(i, _, 0, n) + Pe(i, _) + k + ra(i, F, 7, n, ko(i, _, 1)) + Pe(i, D, "knob") + Pe(i, F, "knob") + `<g class="deco">${ka(i, Zs(l)([6 * E, 0, u]), Zs(l)([19 * E, 0, u]))}</g>`;
  }
}
class nb extends Er {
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
    const i = this.v, l = 6, u = l - 23, b = 6, [m, w] = this.size(86, 104), T = Math.min(m / 86, w / 104), E = ([q, z, nt]) => [q * T, z * T, 6 + (nt - 6) * T], _ = Be(Mo(m, w, 18 * T), 0, 6), D = Io(Be(Ke(8, 40), 6, 10), (q) => E(qi(0, l, 0)(q))), F = (q) => E(qi(0, l, 10)(od(this.phi.x)(q))), k = Io(Be(Ke(2.2, 20), 0, 13.5), F), U = Io(Be(Ke(3.8, 24), 12.5, 17.5), F), K = (q) => E(od(-this.lid.x, u, b)(q)), j = Io(Be(Mo(40, 46, 7), 6, 30), (q) => K(qi(0, l, 0)(q))), O = Ju(j, i.V);
    let et = "";
    if (O[1]) {
      let q = "";
      for (let nt = -84; nt <= 84; nt += 12) {
        const gt = [[nt - 40, l - 40], [nt - 34, l - 40], [nt + 46, l + 40], [nt + 40, l + 40]].map(([Dt, dt]) => i.p(K([Dt, dt, 30])));
        q += `<path class="level" d="${hr(gt)}"/>`;
      }
      const z = `${this.id}s`;
      et += `<clipPath id="${z}"><path d="${ko(i, j, 1)}"/></clipPath><g clip-path="url(#${z})">${q}</g>`;
    }
    O[0] && (et += Dr(i, Mo(32, 38, 4).map(([q, z]) => K([q, z + l, 6]))));
    const ot = `<g data-part="toggle">${Pe(i, D)}${Pe(i, k)}${Pe(i, U)}</g>`, ft = `<g data-part="cover">${Pe(i, j)}<g class="deco">${et}</g></g>`, tt = this.lid.x > 45;
    return ra(i, _, 0, n) + Pe(i, _) + ra(i, j, 6, n, ko(i, _, 1)) + ra(i, U, 6, n, ko(i, _, 1)) + (tt ? ft + ot : ot + ft);
  }
}
class Wh extends Er {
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
    const i = this.v, [l, u] = this.size(64, 84), b = Math.min(l / 64, u / 84), m = ([j, O, et]) => [j * b, O * b, 6 + (et - 6) * b], w = this.press.x * 1.2, T = Be(Mo(l, u, 16 * b), 0, 6), E = Io(Be(Ke(10, 6).map(([j, O]) => [j, O]), 6, 9 - w, !1), (j) => m(Zs(30)(j))), _ = Io(Be(Ke(6.5, 36), 9 - w, 12 - w), m), D = (j) => m(qi(0, 0, 12 - w)(od(this.phi.x)(j))), F = Io(Be(Ke(2.3, 20), 0, 15), D), k = Io(Be(Ke(4, 24), 14, 19), D), U = u / 2 - 13 * b, K = (j, O, et) => vn(i, [0, O, 6], j, (this.opts.textSize || 6) * b, { part: "lever", cls: et ? "sel" : "", w: 30 });
    return ra(i, T, 0, n) + Pe(i, T) + K(this.labels[0], -U, this.on) + K(this.labels[1], U, !this.on) + ra(i, k, 6, n, ko(i, T, 1)) + ra(i, F, 6, n, ko(i, T, 1)) + `<g data-part="lever">${Pe(i, E)}${Pe(i, _)}${Pe(i, F)}${Pe(i, k)}</g>`;
  }
}
class ib extends Er {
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
    const i = this.v, l = 7 + this.kh.x, [u, b] = this.size(100, 100), m = Math.min(u, b) / 100, w = (nt, gt, Dt) => [nt * m * Math.cos(gt), nt * m * Math.sin(gt), Dt], T = Be(Ke(50 * m, 80), 0, 7), E = Be(Ke(19 * m, 64), 7, l), _ = this.rings.bright, D = this.rings.second, F = this.active === "bright";
    let k = "";
    const U = this.vals.bright.x, K = Math.round((_.max - _.min) / _.tick);
    for (let nt = 0; nt <= K; nt++) {
      const gt = _.min + nt * _.tick, Dt = Qe(this.angF(this.frac("bright", gt))), dt = nt % _.major === 0;
      k += ka(i, w(22, Dt, 7), w(dt ? 28.5 : 27, Dt, 7), gt <= U + 1e-6 && U > _.min ? "accent" : "edge");
    }
    let j = "";
    if (D) {
      const nt = Math.round((D.max - D.min) / D.tick);
      for (let Dt = 0; Dt <= nt; Dt++) {
        const dt = D.min + Dt * D.tick, $ = Qe(this.angF(this.frac("second", dt)));
        Dt % D.major, j += ka(i, w(34, $, 7), w(47, $, 7), D.tint ? 'edge tint" style="stroke-width:' + (3.4 * Math.min(1.6, m)).toFixed(2) + ";stroke:" + D.tint(dt) : "edge");
      }
      const gt = Qe(this.angF(this.frac("second", this.vals.second.x)));
      j += ka(i, w(32, gt, 7), w(48.5, gt, 7), "edge pointer");
    }
    const O = (nt, gt) => gt ? nt : '<g class="dim">' + nt + "</g>", et = vn(i, w(40, Qe(90 - this.yaw.x), 7), (F ? _ : D || _).title, 4.4 * m, { cls: "sel" });
    let ot = "";
    const ft = this.angF(this.knobF.x);
    for (let nt = 0; nt < 40; nt++) {
      const gt = Qe(ft + nt * 9), Dt = Math.cos(gt), dt = Math.sin(gt), $ = 19 * m;
      Dt * i.V[0] + dt * i.V[1] > 0.12 * Math.hypot(i.V[0], i.V[1]) && (ot += ka(i, [$ * Dt, $ * dt, 9], [$ * Dt, $ * dt, l - 2.2]));
    }
    const tt = Qe(ft), q = Ke(15.5 * m, 64).map(([nt, gt]) => [nt, gt, l]), z = D != null && D.tint ? `<path class="swatch" style="fill:${D.tint(D.value)}" d="${hr(Ke(6.5 * m, 40).map(([nt, gt]) => i.p([nt, gt, l])))}"/>` : "";
    return ra(i, T, 0, n) + Pe(i, T, "knob") + `<g class="deco">${O(k, F)}${O(j, !F)}${et}</g>` + ra(i, E, 7, n, ko(i, T, 1)) + Pe(i, E, "knob") + `<g class="deco">${ot}${Dr(i, q)}${z}${ka(i, [(z ? 8 : 4) * m * Math.cos(tt), (z ? 8 : 4) * m * Math.sin(tt), l], [13 * m * Math.cos(tt), 13 * m * Math.sin(tt), l], "edge pointer")}</g>`;
  }
}
const qh = "homecore-density", Vh = "homecore-physical", jh = "homecore-physical-view", zh = "homecore-physical-fit", Gh = "homecore-physical-binary", $h = "homecore-physical-preview-at", $e = {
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
}, W = (r) => String(r ?? "").replace(/[&<>"']/g, (n) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[n]), Uh = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5"/><path d="M12 19L5 12L12 5"/></svg>', Vc = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 18L9 12L15 6"/></svg>', jc = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6L18 18"/><path d="M18 6L6 18"/></svg>', qs = {
  prev: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6h2v12H6zM9.5 12L18 18V6z"/></svg>',
  next: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16 6h2v12h-2zM6 18l8.5-6L6 6z"/></svg>',
  play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>',
  pause: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 5h4v14H6zM14 5h4v14h-4z"/></svg>'
}, Yh = {
  down: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 11h14v2H5z"/></svg>',
  up: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5h2v6h6v2h-6v6h-2v-6H5v-2h6z"/></svg>'
}, Zh = 1, sb = 4, Kh = 16, Xh = 32, lb = 128, cb = 256, Jh = 16384, Qh = 1, tu = 2, zc = 4, eu = 8, db = {
  open: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 7l-5 5 5 5"/><path d="M16 7l5 5-5 5"/></svg>',
  stop: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="7" width="10" height="10" rx="2.5" fill="currentColor"/></svg>',
  close: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7l5 5-5 5"/><path d="M21 7l-5 5 5 5"/></svg>'
}, au = { curtain: ["mdi:curtains", "mdi:curtains-closed"], blind: ["mdi:roller-shade", "mdi:roller-shade-closed"], venetian: ["mdi:blinds-horizontal", "mdi:blinds-horizontal-closed"] }, pb = { curtain: "curtains", blind: "blind", venetian: "blinds" }, Oi = {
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
}, ou = ["covers", "people", "openings", "leaks", "vacuum"], Gc = "homecore_house", ru = "homecore-house-used", Ni = ["switch", "fan", "input_boolean", "automation"], nu = "homecore-house-look", hb = [["look", "Look"], ["house", "House page"], ["weather", "Weather"]], ub = [["popup", "Popup"], ["sheet", "Sheet"]], fb = [["auto", "Automatic"], ["cut", "Cut short"], ["wrap", "Two lines"], ["scroll", "Scroll"]], mb = [["day", "Daytime 06–22"], ["waking", "Waking 07–23"], ["all", "All day"]], gb = [["bitmap", "Pixel"], ["onebit", "1-bit"], ["smooth", "Smooth"], ["line", "Line"]], Ii = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7,19V17H9V19H7M11,19V17H13V19H11M15,19V17H17V19H15M7,15V13H9V15H7M11,15V13H13V15H11M15,15V13H17V15H15M7,11V9H9V11H7M11,11V9H13V11H11M15,11V9H17V11H15M7,7V5H9V7H7M11,7V5H13V7H11M15,7V5H17V7H15Z"/></svg>', bb = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16,12A2,2 0 0,1 18,10A2,2 0 0,1 20,12A2,2 0 0,1 18,14A2,2 0 0,1 16,12M10,12A2,2 0 0,1 12,10A2,2 0 0,1 14,12A2,2 0 0,1 12,14A2,2 0 0,1 10,12M4,12A2,2 0 0,1 6,10A2,2 0 0,1 8,12A2,2 0 0,1 6,14A2,2 0 0,1 4,12Z"/></svg>', vb = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12,9A3,3 0 0,0 9,12A3,3 0 0,0 12,15A3,3 0 0,0 15,12A3,3 0 0,0 12,9M12,17A5,5 0 0,1 7,12A5,5 0 0,1 12,7A5,5 0 0,1 17,12A5,5 0 0,1 12,17M12,4.5C7,4.5 2.73,7.61 1,12C2.73,16.39 7,19.5 12,19.5C17,19.5 21.27,16.39 23,12C21.27,7.61 17,4.5 12,4.5Z"/></svg>', iu = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11.83,9L15,12.16C15,12.11 15,12.05 15,12A3,3 0 0,0 12,9C11.94,9 11.89,9 11.83,9M7.53,9.8L9.08,11.35C9.03,11.56 9,11.77 9,12A3,3 0 0,0 12,15C12.22,15 12.44,14.97 12.65,14.92L14.2,16.47C13.53,16.8 12.79,17 12,17A5,5 0 0,1 7,12C7,11.21 7.2,10.47 7.53,9.8M2,4.27L4.28,6.55L4.73,7C3.08,8.3 1.78,10 1,12C2.73,16.39 7,19.5 12,19.5C13.55,19.5 15.03,19.2 16.38,18.66L16.81,19.08L19.73,22L21,20.73L3.27,3M12,7A5,5 0 0,1 17,12C17,12.64 16.87,13.26 16.64,13.82L19.57,16.75C21.07,15.5 22.27,13.86 23,12C21.27,7.61 17,4.5 12,4.5C10.6,4.5 9.26,4.75 8,5.2L10.17,7.35C10.74,7.13 11.35,7 12,7Z"/></svg>', $c = '<svg class="hcBang" viewBox="2 2 20 20" aria-hidden="true"><path d="M11,15H13V17H11V15M11,7H13V13H11V7M12,2C6.47,2 2,6.5 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20Z"/></svg>', Uc = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z"/></svg>', fa = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 13C6.14 13 4.59 14.28 4.14 16H2V18H4.14C4.59 19.72 6.14 21 8 21S11.41 19.72 11.86 18H22V16H11.86C11.41 14.28 9.86 13 8 13M8 19C6.9 19 6 18.1 6 17C6 15.9 6.9 15 8 15S10 15.9 10 17C10 18.1 9.1 19 8 19M19.86 6C19.41 4.28 17.86 3 16 3S12.59 4.28 12.14 6H2V8H12.14C12.59 9.72 14.14 11 16 11S19.41 9.72 19.86 8H22V6H19.86M16 9C14.9 9 14 8.1 14 7C14 5.9 14.9 5 16 5S18 5.9 18 7C18 8.1 17.1 9 16 9Z"/></svg>', Yc = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11,9H13V7H11M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M11,17H13V11H11V17Z"/></svg>', Vs = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z"/></svg>', wb = '<svg class="tfMoreDropArrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 14l5-5 5 5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>', Zc = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>', Qu = (r) => '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">' + r.map((n) => '<path d="' + n + '"/>').join("") + "</svg>", js = Qu(["M12 20H21", "M16.5 3.5C17.33 2.67 18.67 2.67 19.5 3.5C20.33 4.33 20.33 5.67 19.5 6.5L7 19L3 20L4 16L16.5 3.5Z"]), su = Qu(["M20 6L9 17L4 12"]), Ho = (r, n = "") => '<span class="tfAreaGlyph" data-icon-for="' + W(r || "") + '"' + (n ? ' data-icon-name="' + W(n) + '"' : "") + "></span>", yb = (r) => '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8l2.8 6 6.6.6-5 4.4 1.5 6.5L12 17l-5.9 3.3 1.5-6.5-5-4.4 6.6-.6z" fill="' + (r ? "currentColor" : "none") + '" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>', lu = 1, cu = [["disarmed", "Off", "alarm_disarm", 0], ["armed_home", "Home", "alarm_arm_home", 1], ["armed_away", "Away", "alarm_arm_away", 2], ["armed_night", "Night", "alarm_arm_night", 4]], du = { disarmed: "Disarmed", armed_home: "Armed home", armed_away: "Armed away", armed_night: "Armed night", armed_vacation: "Armed vacation", arming: "Arming", pending: "Pending", triggered: "Triggered", disarming: "Disarming" }, zs = ["door", "window", "garage_door", "opening"], pu = { moisture: ["detected water", "dry"], smoke: ["detected smoke", "clear"], gas: ["detected gas", "clear"], carbon_monoxide: ["detected carbon monoxide", "clear"], safety: ["became unsafe", "safe"] }, Xn = ["light", "climate", "cover", "humidifier", "media_player", "vacuum", "lock", "alarm_control_panel", "valve", "water_heater"], xb = ["light", "switch", "fan", "lock", "cover", "climate", "humidifier", "media_player", "alarm_control_panel", "vacuum", "valve", "binary_sensor"], Mb = 10, kb = 20, Sb = { electricity: "mdi:lightning-bolt", solar: "mdi:solar-power-variant", gas: "mdi:fire", water: "mdi:water" }, _b = ["living room", "bedroom", "office"];
function Cb(r, { config: n, getHass: i }) {
  var jp, zp, Gp;
  const l = (t) => r.getElementById(t), u = l("app"), b = n || {}, m = String(b.layout || "").toLowerCase().replace("_", "-") === "test-focus", w = String(b.page || "").toLowerCase() === "overview";
  let T = $e.get(qh) === "1", E = $e.get(Vh) === "1", _ = $e.get(jh) || "front", D = $e.get(zh) || "fill", F = $e.get(Gh) || "toggle", k = {};
  const U = (t) => {
    var e;
    return (e = i()) == null ? void 0 : e.callWS(t);
  }, K = (t, e, a) => U({ type: "call_service", domain: t, service: e, service_data: a }), j = r.querySelector("#appearancePane .toggleList");
  j && !l("densityToggle") && (j.insertAdjacentHTML(
    "afterbegin",
    '<div class="toggleRow"><div><strong>Show density</strong><div class="status">Each card’s height, and how many readings fit on the screen.</div></div><button class="switch" id="densityToggle" type="button" aria-label="Show density"></button></div>'
  ), l("densityToggle").addEventListener("click", () => {
    T = !T, $e.set(qh, T ? "1" : "0"), wt();
  }));
  const O = [
    ["weather", "Weather", "The forecast under Home.", (t) => t.startsWith("weather.")],
    ["grid", "Energy", "Power from the grid, for Energy.", (t) => t.startsWith("sensor.") && Gt(t).device_class === "power" && /^(W|kW)$/.test(Gt(t).unit_of_measurement || "")],
    ["alarm", "Alarm", "The alarm in the Security popup.", (t) => t.startsWith("alarm_control_panel.")]
  ], et = (t, e, a, o) => '<div class="themeChoice" id="' + t + '" role="group" aria-label="' + e + '">' + o.map(([s, c]) => '<button class="wxLayoutBtn" type="button" aria-pressed="false" ' + a + '="' + s + '">' + c + "</button>").join("") + "</div>", ot = (t, e, a, o) => '<div class="toggleRow"' + (o ? ' id="' + o + '"' : "") + "><div><strong>" + t + "</strong>" + (e ? '<div class="status">' + e + "</div>" : "") + "</div>" + a + "</div>", ft = "homecore-card-reset-done", tt = "homecore-card-reset-copy", q = "homecore-card-reset-undone", z = (t) => /^homecore[-_]/.test(t) && !t.startsWith("homecore-dev:"), nt = (t) => Promise.race([Promise.resolve(U({ type: "frontend/set_user_data", key: Gc, value: t })), new Promise((e) => setTimeout(e, 3e3))]).catch(() => {
  });
  function gt(t) {
    var M;
    (M = u.querySelector(".hcResetBack")) == null || M.remove(), u.insertAdjacentHTML("beforeend", '<div class="hcSecBack hcResetBack"><div class="hcSecDialog hcSecConfirm" role="alertdialog" aria-modal="true" aria-labelledby="hcResetTitle" aria-describedby="hcResetText"><div class="hcSecConfirmBody"><div class="activityTitle" id="hcResetTitle">Are you sure?</div><p id="hcResetText">Home, the dashboard and these settings go back to how HomeCore was when it was installed.</p></div><div class="hcLeFoot"><button class="hcLeCancel" type="button" data-reset-cancel>Cancel</button><button class="hcSecHold" type="button" data-reset-hold><span class="hcSecHoldFill"></span><span class="hcSecHoldLabel">Hold to reset</span></button></div></div></div>');
    const e = u.querySelector(".hcResetBack"), a = e.querySelector("[data-reset-hold]"), o = a.querySelector(".hcSecHoldFill");
    let s = null, c = !1;
    const d = () => {
      var C;
      y(), r.removeEventListener("keydown", S, !0), e.remove(), (C = t == null ? void 0 : t.focus) == null || C.call(t, { preventScroll: !0 });
    }, f = async () => {
      if (!c) {
        c = !0, clearTimeout(xn);
        try {
          const C = Object.keys(localStorage).filter(z);
          sessionStorage.setItem(tt, JSON.stringify({ local: Object.fromEntries(C.map((A) => [A, localStorage.getItem(A)])), house: Mt })), C.forEach((A) => localStorage.removeItem(A)), sessionStorage.setItem(ft, "1");
        } catch {
        }
        await nt({}), location.reload();
      }
    }, h = () => {
      if (s) return;
      const C = performance.now();
      a.classList.add("holding");
      const A = (H) => {
        s && (o.style.width = Math.min(1, (H - C) / 1200) * 100 + "%", s.frame = requestAnimationFrame(A));
      };
      s = { done: setTimeout(() => {
        o.style.width = "100%", f();
      }, 1200), frame: requestAnimationFrame(A) };
    };
    function y() {
      !s || c || (clearTimeout(s.done), cancelAnimationFrame(s.frame), s = null, a.classList.remove("holding"), o.style.width = "0%");
    }
    const S = (C) => {
      C.key === "Escape" && (C.preventDefault(), C.stopPropagation(), d());
    };
    r.addEventListener("keydown", S, !0), a.addEventListener("pointerdown", (C) => {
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
      t = sessionStorage.getItem(ft), e = sessionStorage.getItem(q) === "1", sessionStorage.removeItem(ft), sessionStorage.removeItem(q);
    } catch {
    }
    if (!t) return;
    const a = async () => {
      let o;
      try {
        o = JSON.parse(sessionStorage.getItem(tt) || "null");
      } catch {
      }
      if (o) {
        clearTimeout(xn);
        try {
          Object.keys(localStorage).filter(z).forEach((s) => localStorage.removeItem(s)), Object.entries(o.local || {}).forEach(([s, c]) => {
            c != null && localStorage.setItem(s, c);
          }), sessionStorage.removeItem(tt), sessionStorage.setItem(ft, "1"), sessionStorage.setItem(q, "1");
        } catch {
          return;
        }
        await nt(o.house || {}), location.reload();
      }
    };
    setTimeout(() => {
      var o;
      return (o = l("settingsNav")) == null ? void 0 : o.click();
    }, 0), setTimeout(() => e ? Ta("Reset undone") : Ta("HomeCore reset", a, 4e3), 800);
  })();
  function Dt() {
    var J, rt;
    if (!m || l("housePane")) return;
    const t = l("settingsView");
    t.querySelector(".settingsTitle").textContent = "HomeCore settings";
    const e = [["look", "Appearance"], ["lights", "Lights"], ["sources", "Sources"], ["sums", "Summaries"], ["phys", "Physical"]], a = (Q, R) => '<div class="houseTab' + (Q === "look" ? " active" : "") + '" data-house-pane="' + Q + '"><section class="card">' + R + "</section></div>";
    t.querySelector(".rubberTabs").insertAdjacentHTML("afterend", '<div class="settingsPane active" id="housePane"><div class="tabs rubberTabs houseTabs"><div class="rubberIndicator" aria-hidden="true"></div>' + e.map(([Q, R]) => '<button class="tab segBtn' + (Q === "look" ? " active" : "") + '" type="button" data-house-tab="' + Q + '">' + R + "</button>").join("") + "</div>" + // Appearance in groups (Matt, 8 Nov), each one's title inside its card as a card header (Matt, 9 Nov)
    a("look", hb.map(([Q, R]) => '<div class="tfSetGroup"><div class="toggleList" data-look-group="' + Q + '"><div class="tfCardTitle">' + R + "</div></div></div>").join("")) + // Lights as cards by default, with a Cards | Table choice (Matt, 9 Nov)
    a("lights", '<div class="tfLightView"><div class="themeChoice" role="group" aria-label="Show lights as"><button class="wxLayoutBtn" type="button" data-light-view="cards">Cards</button><button class="wxLayoutBtn" type="button" data-light-view="table">Table</button></div></div><p class="note tfTableNote">This is an example of a table. It is not how to control features in lights.</p><div class="metaTableWrap"><table class="metaTable tfLightTable"><thead><tr><th>Light</th><th>Room</th><th>Now</th><th class="metaSwitchCol">Favourite</th><th>Tile</th><th>Pad</th></tr></thead><tbody id="lightRows"></tbody></table></div><div class="tfLightCards" id="lightCards"></div>') + a("phys", '<div class="toggleList" data-phys-list></div>') + a("sources", '<div class="toggleList">' + O.map(([Q, R, bt]) => ot(R, bt, '<select class="settingsSelect" data-source="' + Q + '" aria-label="' + R + '"></select>')).join("") + "</div>") + a("sums", '<div class="toggleList">' + Object.entries(Oi).map(([Q, R]) => ot(R.name, "", '<button class="switch" type="button" role="switch" data-sum-toggle="' + Q + '" aria-label="' + R.name + ' summary"></button>')).join("") + "</div>") + "</div>");
    const o = (Q) => t.querySelector('[data-look-group="' + Q + '"]'), s = (Q) => Q == null ? void 0 : Q.closest(".toggleRow");
    [s(t.querySelector(".themeBtn"))].forEach((Q) => Q && o("look").appendChild(Q));
    const c = s(l("densityToggle"));
    c && (c.hidden = !0), [s(l("moreInfoChoice")), s(l("namesChoice"))].forEach((Q) => Q && o("house").appendChild(Q)), o("house").insertAdjacentHTML("beforeend", ot("Lights", "How lights show on the house page.", et("lightsChoice", "Lights", "data-lights", [["tile", "HomeCore tile"], ["dac", "Dual Axis Controller"]]), "lightsRow") + ot("Pad", "What the Dual Axis Controller’s pad sets on its tile.", et("dacPadChoice", "Pad", "data-dac-pad", [["temperature", "Temperature"], ["colour", "Colour"]]), "dacPadRow"));
    const d = t.querySelector("[data-phys-list]");
    d.insertAdjacentHTML("beforeend", ot("Physical controls", "Buttons, rockers, faders, dials and switches you press, drawn in lines, in the more info space.", '<button class="switch" type="button" role="switch" id="physToggle" aria-label="Physical controls"></button>') + ot("Angle", "Where the physical controls are seen from.", et("physViewChoice", "Angle", "data-phys-view", [["iso", "Isometric"], ["three", "Three-quarter"], ["tilted", "Tilted"], ["front", "Front"], ["flat", "Flat"]]), "physViewRow") + ot("Fit", "Keep each control’s drawn size, or stretch it to fill the space.", et("physFitChoice", "Fit", "data-phys-fit", [["drawn", "As drawn"], ["fill", "Fill"]]), "physFitRow") + ot("On and off", "How anything that is only on or off shows: switches, plugs, locks, simple lights and fans.", et("physBinaryChoice", "On and off", "data-phys-binary", [["toggle", "Toggle"], ["rocker", "Rocker"]]), "physBinaryRow"));
    const f = () => {
      const Q = l("physToggle");
      Q.classList.toggle("on", E), Q.setAttribute("aria-checked", String(E)), l("physViewRow").hidden = l("physFitRow").hidden = l("physBinaryRow").hidden = !E, t.querySelectorAll("[data-phys-view]").forEach((R) => R.setAttribute("aria-pressed", String(R.dataset.physView === _))), t.querySelectorAll("[data-phys-fit]").forEach((R) => R.setAttribute("aria-pressed", String(R.dataset.physFit === D))), t.querySelectorAll("[data-phys-binary]").forEach((R) => R.setAttribute("aria-pressed", String(R.dataset.physBinary === F)));
    };
    d.addEventListener("click", (Q) => {
      const R = Q.target.closest("#physToggle,[data-phys-view],[data-phys-fit],[data-phys-binary]");
      R && (R.id === "physToggle" && (E = !E, $e.set(Vh, E ? "1" : "0"), Mr.clear()), R.dataset.physView && (_ = R.dataset.physView, $e.set(jh, _), Mr.forEach((bt) => bt.ctls.forEach((Lt) => Lt.setCamera(_)))), R.dataset.physFit && (D = R.dataset.physFit, $e.set(zh, D), Mr.forEach((bt) => bt.ctls.forEach((Lt) => Lt.setFill(D === "fill")))), R.dataset.physBinary && (F = R.dataset.physBinary, $e.set(Gh, F), Mr.clear()), f(), (R.id === "physToggle" || R.dataset.physBinary) && eo(), M(R.closest(".toggleRow")));
    }), f();
    let h = null;
    const y = () => {
      !h || h.hidden || (h.classList.remove("in"), setTimeout(() => {
        h.classList.contains("in") || (h.hidden = !0);
      }, 220));
    };
    function S(Q, R) {
      const bt = h.offsetWidth, Lt = h.offsetHeight;
      h.style.left = Math.max(8, Math.min(window.innerWidth - bt - 8, Q)) + "px", h.style.top = Math.max(8, Math.min(window.innerHeight - Lt - 8, R)) + "px", h.classList.add("placed");
    }
    function M(Q) {
      const R = r.querySelector("#app");
      if (!R) return;
      if (!h) {
        h = document.createElement("div"), h.className = "tfPhysPreview", h.hidden = !0, h.setAttribute("role", "dialog"), h.setAttribute("aria-label", "Physical controls preview"), h.innerHTML = '<div class="tfPhysPreviewHead" title="Drag to move"><span class="tfPhysGrip" aria-hidden="true"></span><span class="activityTitle">Preview</span><button class="tfBack" type="button" data-preview-close aria-label="Close preview">' + jc + '</button></div><div class="tfPhysPreviewRow"></div><div class="tfPhysPreviewNote">Off: popups show their usual controls.</div>', R.appendChild(h), h.querySelector("[data-preview-close]").addEventListener("click", y);
        const pt = h.querySelector(".tfPhysPreviewHead");
        pt.addEventListener("pointerdown", (Ct) => {
          if (Ct.button > 0 || Ct.target.closest("button")) return;
          Ct.preventDefault();
          const Zt = h.getBoundingClientRect(), Xt = Ct.clientX - Zt.left, fe = Ct.clientY - Zt.top;
          try {
            pt.setPointerCapture(Ct.pointerId);
          } catch {
          }
          h.classList.add("dragging");
          const be = (le) => S(le.clientX - Xt, le.clientY - fe), Kt = () => {
            pt.removeEventListener("pointermove", be), pt.removeEventListener("pointerup", Kt), pt.removeEventListener("pointercancel", Kt), h.classList.remove("dragging");
            const le = h.getBoundingClientRect();
            $e.set($h, JSON.stringify([Math.round(le.left), Math.round(le.top)]));
          };
          pt.addEventListener("pointermove", be), pt.addEventListener("pointerup", Kt), pt.addEventListener("pointercancel", Kt);
        }), window.addEventListener("resize", () => {
          if (h.classList.contains("placed")) {
            const Ct = h.getBoundingClientRect();
            S(Ct.left, Ct.top);
          }
        });
      }
      const bt = (() => {
        try {
          return JSON.parse($e.get($h) || "null");
        } catch {
          return null;
        }
      })(), Lt = h.querySelector(".tfPhysPreviewRow");
      if (h.dataset.binary !== F) {
        h.dataset.binary = F;
        const pt = [[F === "rocker" ? "Rocker" : "Toggle", "Switch"], ["Fader", "Light"], ["Dial", "Thermostat"]];
        Lt.innerHTML = pt.map(([, Xt]) => '<div class="tfPhysPreviewCell"><div class="tfMoreSpace tfPhys"></div><span>' + Xt + "</span></div>").join("");
        const Ct = Lt.querySelectorAll(".tfPhys"), Zt = { camera: _, fill: D === "fill" };
        h.ctls = [
          F === "rocker" ? new qc(Ct[0], { ...Zt, on: !0, label: "Sample switch" }) : new Wh(Ct[0], { ...Zt, on: !0, label: "Sample switch" }),
          ...Ap(Ct[1], { ...Zt, label: "Sample light" }, null, () => {
          }).ctls,
          new Fh(Ct[2], { ...Zt, value: 21.5, now: 19.5, min: 10, max: 30, label: "Sample thermostat target" })
        ];
      } else h.ctls.forEach((pt) => {
        pt.setCamera(_), pt.setFill(D === "fill");
      });
      h.classList.toggle("off", !E), h.hidden && (h.hidden = !1, bt && S(bt[0], bt[1]), h.offsetWidth), h.classList.add("in"), (Q && !h.classList.contains("placed") ? Q.getBoundingClientRect().bottom - (h.getBoundingClientRect().top - 16) : 0) > 0 && Q.scrollIntoView({ block: "center", behavior: Ze() ? "instant" : "smooth" });
    }
    ["#homeNav", "#settingsBack", "#tvNav"].forEach((Q) => {
      var R;
      return (R = r.querySelector(Q)) == null ? void 0 : R.addEventListener("click", y);
    }), [s(l("hoursChoice")), s(l("wxStyleChoice"))].forEach((Q) => Q && o("weather").appendChild(Q)), o("weather").closest(".tfSetGroup").insertAdjacentHTML("afterend", '<div class="tfSetGroup"><div class="toggleList"><div class="tfCardTitle">Reset</div>' + ot("Back to the start", "Home, the dashboard and these settings go back to how HomeCore was when it was installed.", '<button class="pill" type="button" data-card-reset>Reset</button>') + "</div></div>"), t.querySelector("[data-card-reset]").addEventListener("click", (Q) => gt(Q.currentTarget));
    const C = l("housePane"), A = C.querySelector(".houseTabs"), H = A.querySelector(".rubberIndicator"), I = "homecore-light-view", P = (Q) => {
      C.classList.toggle("tfLightCardsOn", Q === "cards"), C.querySelectorAll("[data-light-view]").forEach((R) => R.setAttribute("aria-pressed", String(R.dataset.lightView === Q))), $e.set(I, Q);
    };
    P($e.get(I) === "table" ? "table" : "cards"), C.querySelector(".tfLightView").addEventListener("click", (Q) => {
      const R = Q.target.closest("[data-light-view]");
      R && P(R.dataset.lightView);
    }), new ResizeObserver(() => $()).observe(C), (rt = (J = document.fonts) == null ? void 0 : J.ready) == null || rt.then(() => $());
    const L = (Q) => {
      const R = A.querySelector(".tab.active");
      H.style.transition = "none", Q ? Fi(H, H.offsetLeft, H.offsetWidth, R.offsetLeft, R.offsetWidth) : (H.style.left = R.offsetLeft + "px", H.style.width = R.offsetWidth + "px");
    };
    new ResizeObserver(() => L(!1)).observe(A), C.addEventListener("click", (Q) => {
      const R = Q.target.closest("[data-house-tab]");
      if (R) {
        A.querySelectorAll(".tab").forEach((pt) => pt.classList.toggle("active", pt === R)), C.querySelectorAll(".houseTab").forEach((pt) => pt.classList.toggle("active", pt.dataset.housePane === R.dataset.houseTab)), R.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "smooth" }), L(!0), $();
        return;
      }
      const bt = Q.target.closest("[data-light-fav]");
      if (bt) {
        cd(bt.dataset.lightFav);
        return;
      }
      const Lt = Q.target.closest("[data-light-pick]");
      if (Lt) {
        const [pt, Ct] = Lt.dataset.lightPick.split("|"), Zt = { ...ae[pt] };
        Lt.dataset.v ? Zt[Ct] = Lt.dataset.v : delete Zt[Ct], ae[pt] = Zt, Wo(), [...B.keys()].filter((Xt) => Xt.endsWith(":" + Ct)).forEach((Xt) => B.delete(Xt)), eo();
        return;
      }
      const Rt = Q.target.closest("[data-lights],[data-dac-pad],[data-sum-toggle]");
      if (!(!Rt || Rt.disabled)) {
        if (Rt.dataset.lights && (ae.lights = Rt.dataset.lights), Rt.dataset.dacPad && (ae.dacPad = Rt.dataset.dacPad), (Rt.dataset.lights || Rt.dataset.dacPad) && (Wo(), B.clear()), Rt.dataset.sumToggle) {
          const pt = Rt.dataset.sumToggle, Ct = new Set(Mt.hiddenSums || []);
          Ct.has(pt) ? Ct.delete(pt) : Ct.add(pt), Mt = { ...Mt, hiddenSums: [...Ct] }, Ra();
        }
        eo();
      }
    }), C.addEventListener("change", (Q) => {
      const R = Q.target;
      R.dataset.source && (Mt = { ...Mt, sources: { ...Mt.sources || {}, [R.dataset.source]: R.value || void 0 } }, Ra());
      const bt = R.dataset.lightStyle || R.dataset.lightPad;
      if (bt) {
        const Lt = R.dataset.lightStyle ? "lightStyles" : "lightPads", Rt = { ...ae[Lt] };
        R.value ? Rt[bt] = R.value : delete Rt[bt], ae[Lt] = Rt, Wo(), [...B.keys()].filter((pt) => pt.endsWith(":" + bt)).forEach((pt) => B.delete(pt));
      }
      eo();
    });
  }
  function dt() {
    var M, C;
    Y() && x();
    const t = l("housePane");
    if (!t) return;
    const e = !!customElements.get(p);
    t.querySelectorAll("[data-lights]").forEach((A) => A.setAttribute("aria-pressed", String(A.dataset.lights === ae.lights))), l("lightsRow").querySelector(".status").textContent = e || !Y() ? "How lights show on the house page." : v === "failed" ? "The Dual Axis Controller didn't load. Check the connection, or install it from HACS." : "Getting the Dual Axis Controller…", t.querySelectorAll("[data-dac-pad]").forEach((A) => A.setAttribute("aria-pressed", String(A.dataset.dacPad === ae.dacPad))), l("dacPadRow").hidden = !Y();
    for (const A of t.querySelectorAll("[data-source]")) {
      if (A === r.activeElement) continue;
      const [H] = O.find(([P]) => P === A.dataset.source), I = Object.keys(k).filter(O.find(([P]) => P === H)[3]).sort((P, L) => yt(P).localeCompare(yt(L)));
      A.dataset.sig !== I.join(",") && (A.innerHTML = '<option value="">Automatic</option>' + I.map((P) => '<option value="' + W(P) + '">' + W(yt(P)) + "</option>").join(""), A.dataset.sig = I.join(",")), A.value = I.includes((M = Mt.sources) == null ? void 0 : M[H]) ? Mt.sources[H] : "";
    }
    t.querySelectorAll("[data-sum-toggle]").forEach((A) => {
      const H = !(Mt.hiddenSums || []).includes(A.dataset.sumToggle);
      A.classList.toggle("on", H), A.setAttribute("aria-checked", String(H));
    });
    const a = l("lightRows"), o = l("lightCards"), s = r.activeElement, c = a != null && a.contains(s) || o != null && o.contains(s) ? s : null;
    if (!a || c != null && c.matches("select")) {
      $();
      return;
    }
    const d = new Set(ha()), f = (A, H, I, P) => '<option value="' + A + '"' + (A === I ? " selected" : "") + ">" + H + "</option>", h = Object.keys(k).filter((A) => A.startsWith("light.")).sort((A, H) => !Ce.get(A) - !Ce.get(H) || (Ce.get(A) || "").localeCompare(Ce.get(H) || "") || yt(A).localeCompare(yt(H))).map((A) => {
      const H = ae.lightStyles[A] || "", I = ae.lightPads[A] || "", P = d.has(A), L = W(yt(A));
      return "<tr><td><strong>" + L + "</strong></td><td>" + W(Ce.get(A) || "—") + "</td><td>" + W(Fe(A)) + '</td><td class="metaSwitchCol"><button class="switch' + (P ? " on" : "") + '" type="button" role="switch" aria-checked="' + P + '" data-light-fav="' + W(A) + '" aria-label="' + L + ' is a favourite"></button></td><td><select class="settingsSelect" data-light-style="' + W(A) + '" aria-label="' + L + ' tile">' + f("", "Default", H) + f("tile", "HomeCore tile", H) + f("dac", "Dual Axis Controller", H) + '</select></td><td><select class="settingsSelect" data-light-pad="' + W(A) + '" aria-label="' + L + ' pad"' + (V(A) ? "" : " disabled") + ">" + f("", "Default", I) + f("temperature", "Temperature", I) + f("colour", "Colour", I) + "</select></td></tr>";
    }).join(""), y = (A, H, I, P, L) => '<div class="themeChoice" role="group" aria-label="' + I + '">' + P.map(([J, rt]) => '<button class="wxLayoutBtn" type="button" aria-pressed="' + (J === L) + '" data-light-pick="' + A + "|" + W(H) + '" data-v="' + J + '">' + rt + "</button>").join("") + "</div>", S = Object.keys(k).filter((A) => A.startsWith("light.")).sort((A, H) => !Ce.get(A) - !Ce.get(H) || (Ce.get(A) || "").localeCompare(Ce.get(H) || "") || yt(A).localeCompare(yt(H))).map((A) => {
      const H = d.has(A), I = W(yt(A)), P = [Ce.get(A), Fe(A)].filter(Boolean).map(W).join(" · ");
      return '<div class="toggleList"><div class="toggleRow"><div><strong>' + I + '</strong><div class="status">' + P + "</div></div></div>" + ot("Favourite", "", '<button class="switch' + (H ? " on" : "") + '" type="button" role="switch" aria-checked="' + H + '" data-light-fav="' + W(A) + '" aria-label="' + I + ' is a favourite"></button>') + ot("Tile", "", y("lightStyles", A, I + " tile", [["", "Default"], ["tile", "HomeCore tile"], ["dac", "Dual Axis Controller"]], ae.lightStyles[A] || "")) + (V(A) ? ot("Pad", "", y("lightPads", A, I + " pad", [["", "Default"], ["temperature", "Temperature"], ["colour", "Colour"]], ae.lightPads[A] || "")) : "") + "</div>";
    }).join("");
    a.dataset.html !== h && (a.innerHTML = h, a.dataset.html = h), o.dataset.html !== S && (o.innerHTML = S, o.dataset.html = S), c != null && c.dataset.lightFav && ((C = (o.contains(c) ? o : a).querySelector('[data-light-fav="' + CSS.escape(c.dataset.lightFav) + '"]')) == null || C.focus({ preventScroll: !0 })), $();
  }
  function $() {
    var e, a, o;
    const t = l("housePane");
    if (t)
      for (const s of t.querySelectorAll(".themeChoice")) {
        const c = [...s.querySelectorAll("button")];
        let d = (e = s.nextElementSibling) != null && e.classList.contains("tfChoiceList") ? s.nextElementSibling : null;
        if (!d) {
          d = document.createElement("select"), d.className = "settingsSelect tfChoiceList", d.setAttribute("aria-label", s.getAttribute("aria-label") || ((o = (a = s.closest(".toggleRow")) == null ? void 0 : a.querySelector("strong")) == null ? void 0 : o.textContent) || ""), d.addEventListener("change", () => {
            var M;
            return (M = c[Number(d.value)]) == null ? void 0 : M.click();
          }), s.after(d);
          const S = () => {
            d.innerHTML = c.map((C, A) => '<option value="' + A + '"' + (C.disabled ? " disabled" : "") + ">" + W(C.textContent) + "</option>").join("");
            const M = c.findIndex((C) => C.getAttribute("aria-pressed") === "true" || C.classList.contains("active"));
            M >= 0 && (d.value = String(M));
          };
          new MutationObserver(S).observe(s, { subtree: !0, attributes: !0, attributeFilter: ["aria-pressed", "class", "disabled"] }), S();
        }
        const f = (S) => {
          s.hidden !== !S && (s.hidden = !S), d.hidden !== S && (d.hidden = S);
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
        const y = c.every((S) => S.scrollWidth <= S.clientWidth + 1);
        s.hidden = h, f(y), d.dataset.fit = "1";
      }
  }
  const Wt = document.createElement("div");
  Wt.className = "densityBadge", Wt.setAttribute("aria-live", "polite"), Wt.hidden = !0, u.appendChild(Wt);
  let Z = 0;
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
    Wt.hidden = !t.classList.contains("active"), Wt.innerHTML = "<b>" + s + "</b><small>of " + a.length + " readings on screen</small>";
  }
  const ct = () => {
    T && requestAnimationFrame(it);
  };
  function wt() {
    var t;
    u.classList.toggle("showDensity", T), (t = l("densityToggle")) == null || t.classList.toggle("on", T), Wt.hidden = !T, clearInterval(Z), T && (Z = setInterval(it, 1e3), it());
  }
  window.addEventListener("scroll", ct, { capture: !0, passive: !0 }), window.addEventListener("resize", ct, { passive: !0 });
  const N = r.querySelector("#homeView .grid"), st = document.createElement("style");
  r.appendChild(st);
  const ht = new ResizeObserver(() => Ut()), xt = /* @__PURE__ */ new Set(), _t = (t) => {
    const e = t.getBoundingClientRect().height;
    return Math.abs(e - t.offsetHeight) < 1 ? e : t.offsetHeight;
  };
  function Ut() {
    const t = u.classList.contains("tfAreaOpen") && !u.classList.contains("tfWeatherOpen");
    if (N.classList.toggle("tfStack", t), xt.forEach((h) => {
      (!t || !h.isConnected) && (ht.unobserve(h), xt.delete(h));
    }), !t) {
      st.textContent = "";
      return;
    }
    const e = getComputedStyle(N), a = parseFloat(e.columnGap) || 0, o = e.gridTemplateColumns.split(" ").length, s = [...N.children].filter((h) => h.dataset.k && h.offsetParent);
    st.disabled = !0;
    const c = s.map((h) => {
      const y = getComputedStyle(h), S = /span (\d+)/.exec(y.gridColumnStart + " " + y.gridColumnEnd);
      return Math.min(o, S ? +S[1] : y.gridColumnEnd === "-1" ? o : 1);
    });
    st.disabled = !1;
    let d = 0;
    const f = s.map((h, y) => {
      xt.has(h) || (xt.add(h), ht.observe(h));
      const S = c[y];
      d + S > o && (d = 0);
      const M = d + 1;
      return d = (d + S) % o, '#homeView .grid.tfStack>[data-k="' + CSS.escape(h.dataset.k) + '"]{grid-column:' + M + " / span " + S + ";grid-row-end:span " + Math.max(1, Math.ceil(_t(h) + a)) + "}";
    }).join(`
`);
    st.textContent !== f && (st.textContent = f);
  }
  new MutationObserver(Ut).observe(N, { childList: !0 }), new MutationObserver(Ut).observe(u, { attributes: !0, attributeFilter: ["class"] });
  let ee = null, _e = null, ut = null;
  const Br = /* @__PURE__ */ new Map(), Pr = /* @__PURE__ */ new Map(), za = /* @__PURE__ */ new Map(), ba = /* @__PURE__ */ new Set(), Ga = /* @__PURE__ */ new Map(), Vt = (t) => Ga.set(t, (Ga.get(t) || 0) + 1), xe = () => [.../* @__PURE__ */ new Set([...za.keys(), ...ba])];
  let _o = !1, lo = 0;
  const zi = 6;
  let wn = null;
  const Fo = /* @__PURE__ */ new Map(), $a = /* @__PURE__ */ new Map(), Gi = /* @__PURE__ */ new Map();
  let Mt = { favourites: null }, Rr = {}, ai = {}, $i = [], yn = null;
  const Hr = (() => {
    try {
      return JSON.parse($e.get(ru)) || {};
    } catch {
      return {};
    }
  })();
  let Ce = /* @__PURE__ */ new Map(), xn = 0;
  function Ra() {
    clearTimeout(xn), xn = setTimeout(() => Promise.resolve(U({ type: "frontend/set_user_data", key: Gc, value: Mt })).catch(() => {
    }), 400);
  }
  const ae = (() => {
    let t = {};
    try {
      t = JSON.parse($e.get(nu)) || {};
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
  })(), Wo = () => $e.set(nu, JSON.stringify(ae)), oi = () => {
    u.dataset.more = ae.more, u.dataset.names = ae.names, ac();
  };
  m && j && !l("moreInfoChoice") && (l("densityToggle").closest(".toggleRow").insertAdjacentHTML(
    "afterend",
    '<div class="toggleRow"><div><strong>More info</strong><div class="status">How a device opens on the house page.</div></div><div class="themeChoice" id="moreInfoChoice" role="group" aria-label="More info">' + ub.map(([t, e]) => '<button class="wxLayoutBtn" type="button" aria-pressed="' + (ae.more === t) + '" data-more-style="' + t + '">' + e + "</button>").join("") + "</div></div>"
  ), l("moreInfoChoice").addEventListener("click", (t) => {
    const e = t.target.closest("[data-more-style]");
    e && (ae.more = e.dataset.moreStyle, Wo(), oi(), l("moreInfoChoice").querySelectorAll("[data-more-style]").forEach((a) => a.setAttribute("aria-pressed", String(a === e))));
  }), l("moreInfoChoice").closest(".toggleRow").insertAdjacentHTML(
    "afterend",
    '<div class="toggleRow"><div><strong>Long names</strong><div class="status">How a name or state too long for its space shows.</div></div><div class="themeChoice" id="namesChoice" role="group" aria-label="Long names">' + fb.map(([t, e]) => '<button class="wxLayoutBtn" type="button" aria-pressed="' + (ae.names === t) + '" data-names-style="' + t + '">' + e + "</button>").join("") + "</div></div>"
  ), l("namesChoice").addEventListener("click", (t) => {
    const e = t.target.closest("[data-names-style]");
    e && (ae.names = e.dataset.namesStyle, ae.namesPicked = !0, Wo(), oi(), l("namesChoice").querySelectorAll("[data-names-style]").forEach((a) => a.setAttribute("aria-pressed", String(a === e))));
  }), l("namesChoice").closest(".toggleRow").insertAdjacentHTML(
    "afterend",
    '<div class="toggleRow"><div><strong>Next hours</strong><div class="status">The hours each day shows on the Weather page.</div></div><div class="themeChoice" id="hoursChoice" role="group" aria-label="Next hours">' + mb.map(([t, e]) => '<button class="wxLayoutBtn" type="button" aria-pressed="' + (ae.hoursWindow === t) + '" data-hours-window="' + t + '">' + e + "</button>").join("") + "</div></div>"
  ), l("hoursChoice").addEventListener("click", (t) => {
    const e = t.target.closest("[data-hours-window]");
    e && (ae.hoursWindow = e.dataset.hoursWindow, Wo(), Ne == null || Ne.refresh(), l("hoursChoice").querySelectorAll("[data-hours-window]").forEach((a) => a.setAttribute("aria-pressed", String(a === e))));
  }), l("hoursChoice").closest(".toggleRow").insertAdjacentHTML(
    "afterend",
    '<div class="toggleRow"><div><strong>Weather art</strong><div class="status">How the weather and the sky are drawn.</div></div><div class="themeChoice" id="wxStyleChoice" role="group" aria-label="Weather art">' + gb.map(([t, e]) => '<button class="wxLayoutBtn" type="button" aria-pressed="' + (ae.wxStyle === t) + '" data-wx-style="' + t + '">' + e + "</button>").join("") + "</div></div>"
  ), l("wxStyleChoice").addEventListener("click", (t) => {
    const e = t.target.closest("[data-wx-style]");
    e && (ae.wxStyle = e.dataset.wxStyle, Wo(), Ne == null || Ne.setStyle(ae.wxStyle), Ie == null || Ie.forEach((a) => a.setStyle(ae.wxStyle)), l("wxStyleChoice").querySelectorAll("[data-wx-style]").forEach((a) => a.setAttribute("aria-pressed", String(a === e))));
  })), Dt();
  let zt = { rooms: [], vacuums: [], homeVacuums: [], grid: null, security: { alarms: [], locks: [], openings: [] } };
  const Ha = /* @__PURE__ */ new Map();
  let ri = "";
  const Ui = m ? T0({ onChange: () => He() }) : null;
  m && u.classList.add("house");
  const Oa = Object.assign(document.createElement("div"), { className: "tfBento" });
  let Ne = null, Yi = null, Or = !1;
  function Zi(t) {
    const e = bi();
    if (u.classList.toggle("houseBento", !!e), Ne && (Yi !== e || t == null) && (Ne.destroy(), Ne = null), !e || t == null) {
      Oa.remove();
      return;
    }
    Oa.isConnected || N.append(Oa), Oa.style.order = t, !Ne && !Or && (Ne = Bh(Oa, { getHass: i, entityId: e, style: ae.wxStyle, hoursWindow: () => ae.hoursWindow, radarSource: ii }), Yi = e);
  }
  const Mn = [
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
  ], qo = Mn.map(([t]) => t), ur = ["aq", "pollen", "radar", "hourly", "sun", "moon", "uv", "humidity", "pressure", "wind", "visibility"], el = { hourly: 2 }, Co = Object.fromEntries(Mn.map(([t]) => [t, Object.assign(document.createElement("div"), { className: "tfDashBento tfDash-" + t })]));
  let Ie = null, ni = null;
  function Ki(t) {
    const e = bi();
    Ie && ni !== e && (Ie.forEach((a) => a.destroy()), Ie = null), Object.values(Co).forEach((a) => e ? !a.isConnected && N.append(a) : a.remove()), e && !Ie && !Or && (Ie = /* @__PURE__ */ new Map(), ni = e), Xi();
  }
  const ii = () => {
    var t;
    return ((t = se().opts.radar) == null ? void 0 : t.source) || "rainviewer";
  }, al = () => [["rainviewer", "RainViewer"], ...Object.values(k).filter((t) => t.entity_id.startsWith("camera.")).sort((t, e) => yt(t.entity_id).localeCompare(yt(e.entity_id))).map((t) => ["camera:" + t.entity_id, yt(t.entity_id)])];
  function Xi() {
    if (!Ie || Or) return;
    const t = new Set(se().hidden);
    Mn.forEach(([e, a]) => {
      Ie.has(e) || t.has(e) && !(ne != null && ne.fromTray && ne.key === e) || Ie.set(e, Bh(Co[e], { getHass: i, entityId: ni, style: ae.wxStyle, cards: a, onOpen: e === "wx" ? () => Xl("weather") : void 0, radarSource: ii }));
    });
  }
  const Gt = (t) => {
    var e;
    return ((e = k[t]) == null ? void 0 : e.attributes) || {};
  }, yt = (t) => Gt(t).friendly_name || t, Me = (t, e) => xo(t) || (Number(Gt(t).supported_features) & e) === e, jt = (t) => {
    const e = String(t ?? "").replace(/_/g, " ");
    return e.charAt(0).toUpperCase() + e.slice(1);
  }, Ue = (t, e = 1) => Number(t).toLocaleString(void 0, { minimumFractionDigits: e, maximumFractionDigits: e }), co = (t) => (t == null ? void 0 : t.state) === "on" ? t.attributes.brightness != null ? Math.max(1, Math.round(t.attributes.brightness / 2.55)) : 100 : 0, Nr = (t) => Gt(t).supported_color_modes || [], ol = (t, e) => [5, 3, 1].map((a) => {
    const o = (a + t / 60) % 6;
    return 255 * (1 - e / 100 * Math.max(0, Math.min(o, 4 - o, 1)));
  }), po = (t) => (t /= 255, t <= 0.03928 ? t / 12.92 : Math.pow((t + 0.055) / 1.055, 2.4)), kn = (t) => 0.2126 * po(t[0]) + 0.7152 * po(t[1]) + 0.0722 * po(t[2]), Ji = (t, e) => {
    const a = kn(t), o = kn(e);
    return (Math.max(a, o) + 0.05) / (Math.min(a, o) + 0.05);
  }, fr = 0.55, Sa = ["hs", "xy", "rgb", "rgbw", "rgbww"], si = (t) => {
    const e = Gt(t), a = Sa.includes(e.color_mode);
    return (a && e.rgb_color ? e.rgb_color : a && e.hs_color ? ol(...e.hs_color) : [255, 170, 0]).map((o) => Math.round(Math.max(0, Math.min(255, o))));
  }, rl = { heat: [255, 111, 34], cool: [33, 150, 243], heat_cool: [255, 193, 7], auto: [76, 175, 80], dry: [255, 152, 0], fan_only: [0, 188, 212] };
  function Ir(t) {
    var o;
    const e = t.split(".")[0], a = (o = k[t]) == null ? void 0 : o.state;
    return !a || a === "unavailable" || a === "unknown" ? null : e === "light" ? a === "on" ? si(t) : null : e === "climate" ? rl[a] || null : e === "cover" ? a !== "closed" ? [146, 107, 199] : null : e === "lock" ? a !== "locked" ? [244, 67, 54] : null : e === "media_player" ? ["playing", "paused", "on", "buffering"].includes(a) ? [3, 169, 244] : null : e === "humidifier" || e === "valve" ? ["on", "open", "opening", "closing"].includes(a) ? [33, 150, 243] : null : e === "vacuum" ? ["cleaning", "returning"].includes(a) ? [0, 150, 136] : null : e === "alarm_control_panel" ? a !== "disarmed" && a !== "triggered" ? [76, 175, 80] : null : e === "fan" ? a === "on" ? [0, 188, 212] : null : (e === "switch" || e === "input_boolean") && a === "on" ? [255, 193, 7] : null;
  }
  function mr(t, e, a = !1) {
    const [o, s, c] = t.map((H) => H / 255), d = Math.max(o, s, c), f = Math.min(o, s, c), h = d - f, y = h ? (d === o ? (s - c) / h + (s < c ? 6 : 0) : d === s ? (c - o) / h + 2 : (o - s) / h + 4) * 60 : 0, S = (d + f) / 2, M = h ? h / (1 - Math.abs(2 * S - 1)) : 0, C = h < 0.1 ? Math.min(M, 0.25) : 1, A = (H) => {
      const I = (L) => (L + y / 30) % 12, P = C * Math.min(H, 1 - H);
      return [0, 8, 4].map((L) => Math.round(255 * (H - P * Math.max(-1, Math.min(I(L) - 3, 9 - I(L), 1)))));
    };
    for (let H = 0.5; a ? H < 0.96 : H > 0.04; H += a ? 0.01 : -0.01) {
      const I = A(H);
      if (Ji(I, e) >= 3) return "rgb(" + I.join(",") + ")";
    }
    return a ? "#ffffff" : "#26221e";
  }
  const Fr = (t) => {
    const e = [1, 3, 5].map((a) => parseInt(t.slice(a, a + 2), 16));
    return Math.max(...e) - Math.min(...e) < 26 ? "" : ";--sum-d:" + mr(e, [58, 58, 58], !0) + ";--sum-l:" + mr(e, [230, 230, 230]);
  }, Qi = { d: ["#ffb894", "#d2b4ff", "#9dcbff"], l: ["#f0946a", "#b48ae6", "#6fa8e8"] }, nl = () => [0, 1, 2].map((t) => "--g" + t + "-d:" + Qi.d[t] + ";--g" + t + "-l:" + Qi.l[t]).join(";"), il = '<svg class="tfGradDefs" aria-hidden="true" focusable="false"><defs><linearGradient id="hcClimateGrad" x1="0" y1="0" x2="0" y2="1">' + [0.15, 0.5, 0.85].map((t, e) => '<stop offset="' + t + '" style="stop-color:var(--g' + e + ')"/>').join("") + "</linearGradient></defs></svg>", Ao = (t) => {
    const e = t.map((a) => Math.round(a + (255 - a) * fr));
    return "--light-soft:rgb(" + e.join(",") + ");--light-ink:" + mr(t, e);
  }, sl = (t) => Ao(si(t)), gr = (t) => {
    const e = Ir(t);
    return e ? ' data-light style="' + Ao(e) + '"' : "";
  }, Vo = (t) => {
    const e = Nr(t);
    return e.length ? e.some((a) => a !== "onoff") : Gt(t).brightness != null;
  }, Lo = (t) => [Gt(t).min_color_temp_kelvin || 2e3, Gt(t).max_color_temp_kelvin || 6500], _a = (t) => new Date(t).toLocaleTimeString(void 0, { hour: "2-digit", minute: "2-digit" });
  function li(t) {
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
  const Ca = (t) => {
    var e;
    return Gt(t).current_position ?? (((e = k[t]) == null ? void 0 : e.state) === "closed" ? 0 : 100);
  }, Wr = (t) => {
    var e;
    return Bt("pos", t, ((e = Fo.get(t)) == null ? void 0 : e.pos) ?? Ca(t));
  }, qr = (t) => {
    var e;
    return Bt("tilt", t, ((e = Fo.get(t)) == null ? void 0 : e.tilt) ?? Gt(t).current_tilt_position);
  };
  function Fe(t) {
    var d;
    const e = k[t];
    if (!e) return "Not found";
    if (e.state === "unavailable") return "Unavailable";
    const a = e.attributes, o = t.split(".")[0];
    if (o === "light") {
      if (e.state !== "on") return "Off";
      const f = a.color_temp_kelvin;
      return (Vo(t) ? co(e) + "%" : "On") + (a.color_mode === "color_temp" && f ? " · " + Number(f).toLocaleString() + "k" : Sa.includes(a.color_mode) ? " · Colour" : "");
    }
    if (o === "climate") return (e.state === "off" ? "Off" : jt(a.hvac_action || e.state)) + " · " + Ue(a.current_temperature) + " °C now";
    if (o === "cover") {
      const f = Ca(t), h = a.current_tilt_position;
      return e.state === "opening" || e.state === "closing" ? jt(e.state) + " - " + f + "%" : (f <= 0 ? "Closed" : f >= 100 ? "Open" : "Partially open") + (h > 0 && h < 100 ? " · tilted" : "");
    }
    if (o === "humidifier") return e.state !== "on" ? "Off" : jt(a.action || "on") + " · " + a.current_humidity + "% now";
    if (o === "vacuum") return jt(e.state) + (e.state === "cleaning" && ((d = a.rooms) != null && d.length) ? " · " + a.rooms.join(", ") : "") + (a.battery_level != null ? " · " + a.battery_level + "%" : "");
    if (o === "media_player") return e.state === "playing" || e.state === "paused" ? (e.state === "paused" ? "Paused · " : "") + (a.media_title || "Playing") : jt(e.state);
    if (o === "alarm_control_panel") return du[e.state] || jt(e.state);
    if (o === "lock" || o === "valve") return jt(e.state);
    if (o === "switch") return e.state === "on" ? "On" : "Off";
    if (o === "plant") return e.state === "ok" ? "Healthy" : jt(a.problem);
    if (o === "binary_sensor")
      return a.device_class === "battery" ? e.state === "on" ? "Low" : "Normal" : a.device_class === "problem" ? e.state === "on" ? "Problem" : "OK" : a.device_class === "moisture" ? e.state === "on" ? "Wet" : "Dry" : zs.includes(a.device_class) ? e.state === "on" ? "Open" : "Closed" : e.state === "on" ? "Detected" : "Clear";
    if (a.rang) return "Rang at " + _a(a.rang);
    const s = i();
    if (s != null && s.formatEntityState && !xo(t))
      try {
        return s.formatEntityState(e);
      } catch {
      }
    const c = Number(e.state);
    if (e.state !== "" && Number.isFinite(c)) {
      const f = Math.abs(c) >= 100 ? 0 : Math.abs(c) >= 10 ? 1 : 2, h = a.unit_of_measurement ? a.unit_of_measurement === "%" ? "%" : " " + a.unit_of_measurement : "";
      return c.toLocaleString(void 0, { maximumFractionDigits: f }) + h + (a.plant_low ? " · Low" : a.plant_high ? " · High" : "");
    }
    return jt(e.state);
  }
  const Sn = (t) => t >= 1e3 ? Ue(t / 1e3, 2) + " kW" : Math.round(t).toLocaleString() + " W", ci = Object.fromEntries(B0.map((t) => [t.id, t])), ts = {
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
  }, br = (t) => {
    var o;
    const e = t.entity_id.split(".")[0], a = (o = t.attributes) == null ? void 0 : o.device_class;
    return e === "light" ? "light" : e === "switch" ? "plug" : e === "climate" ? "thermostat" : e === "fan" ? "fan" : e === "cover" ? ["door", "garage", "gate"].includes(a) ? "door" : a === "window" ? "window" : "blinds" : e === "lock" ? "lock" : e === "camera" ? "camera" : e === "media_player" ? a === "tv" ? "tv" : "speaker" : e === "vacuum" ? "vacuum" : e === "alarm_control_panel" ? "alarm" : e === "person" ? "person" : e === "sun" ? "sun" : e === "binary_sensor" ? { door: "door", garage_door: "door", opening: "door", window: "window", motion: "motion", occupancy: "motion", presence: "motion", moisture: "humidity" }[a] || null : e === "sensor" && { temperature: "temperature", humidity: "humidity", moisture: "humidity", power: "energy", energy: "energy", illuminance: "sun" }[a] || null;
  }, es = (t, e) => {
    var a, o, s, c;
    return e ? ts[e] || null : !t || (a = t.attributes) != null && a.icon || (c = (s = (o = i()) == null ? void 0 : o.entities) == null ? void 0 : s[t.entity_id]) != null && c.icon ? null : br(t);
  };
  let as = 0;
  function Ua(t) {
    var a, o;
    const e = i();
    t.querySelectorAll("[data-icon-for]").forEach((s) => {
      var h;
      const c = k[s.dataset.iconFor], d = s.dataset.iconName || "", f = es(c, d);
      if (f) {
        (s.dataset.hc !== f || !s.querySelector(":scope>svg.hcGlyph")) && (s.innerHTML = R0(ci[f], 24, "hcg" + ++as).replace("<svg ", '<svg class="hcGlyph" '), s.dataset.hc = f);
        return;
      }
      if (s.dataset.hc && (delete s.dataset.hc, s.textContent = ""), customElements.get("ha-state-icon") && c && !d) {
        let y = s.firstElementChild;
        (!y || y.localName !== "ha-state-icon") && (s.textContent = "", y = document.createElement("ha-state-icon"), s.appendChild(y)), y.hass = e, y.stateObj = c;
      } else if (customElements.get("ha-icon")) {
        let y = s.firstElementChild;
        (!y || y.localName !== "ha-icon") && (s.textContent = "", y = document.createElement("ha-icon"), s.appendChild(y)), y.icon = d || ((h = c == null ? void 0 : c.attributes) == null ? void 0 : h.icon) || "mdi:circle-medium";
      } else s.textContent || (s.textContent = (s.dataset.letter || yt(s.dataset.iconFor) || "?").trim().charAt(0).toUpperCase());
    }), (a = t.querySelectorAll) == null || a.call(t, ".tfIcon").forEach(Vr), (o = t.classList) != null && o.contains("tfIcon") && Vr(t), na();
  }
  const jo = /* @__PURE__ */ new Map();
  function Vr(t) {
    var c, d, f;
    const e = (((c = t.closest("[data-k]")) == null ? void 0 : c.dataset.k) || "") + "|" + (t.dataset.iconFor || ((d = t.querySelector("[data-icon-for]")) == null ? void 0 : d.dataset.iconFor) || t.getAttribute("aria-label") || ""), a = getComputedStyle(t), o = { backgroundColor: a.backgroundColor, color: a.color }, s = jo.get(e);
    jo.set(e, o), !(!s || s.backgroundColor === o.backgroundColor && s.color === o.color || (f = window.matchMedia) != null && f.call(window, "(prefers-reduced-motion: reduce)").matches) && t.animate([s, o], { duration: je.warp.cdur, delay: je.warp.cdelay, easing: ze[je.warp.ease], fill: "backwards" });
  }
  const zo = "[data-icon-for]>:is(ha-state-icon,ha-icon,svg.hcGlyph),.tfIcon>svg", di = (t) => {
    const e = [t];
    for (; e.length; ) {
      const a = e.shift();
      if (a.localName === "svg") return a;
      a.shadowRoot && e.push(...a.shadowRoot.children), e.push(...a.children);
    }
    return null;
  };
  function pi(t) {
    var A, H, I, P, L, J, rt;
    const e = t.localName === "svg" ? t : di(t), a = e ? [...e.querySelectorAll("path,rect,circle,ellipse,polygon,polyline,line")].filter((Q) => !Q.closest("defs,mask")) : [];
    if (!a.length) return !e;
    const o = (A = t.closest(".tfIcon")) == null ? void 0 : A.offsetWidth;
    if (o === void 0) return !0;
    if (!o) return !1;
    const s = o + "|" + a.map((Q) => Q.getAttribute("d") || Q.localName).join("|");
    if (t.dataset.fitted === s) return !0;
    let c = 1 / 0, d = 1 / 0, f = -1 / 0, h = -1 / 0;
    for (const Q of a) {
      const R = Q.getBBox(), bt = getComputedStyle(Q), Lt = bt.stroke !== "none" ? (parseFloat(bt.strokeWidth) || 0) / 2 : 0;
      if (!R.width && !R.height) continue;
      const Rt = (L = (P = (I = (H = Q.transform) == null ? void 0 : H.baseVal) == null ? void 0 : I.consolidate) == null ? void 0 : P.call(I)) == null ? void 0 : L.matrix, pt = Rt ? (() => {
        const Ct = [[R.x, R.y], [R.x + R.width, R.y], [R.x, R.y + R.height], [R.x + R.width, R.y + R.height]].map(([fe, be]) => [Rt.a * fe + Rt.c * be + Rt.e, Rt.b * fe + Rt.d * be + Rt.f]), Zt = Ct.map((fe) => fe[0]), Xt = Ct.map((fe) => fe[1]);
        return { x: Math.min(...Zt), y: Math.min(...Xt), width: Math.max(...Zt) - Math.min(...Zt), height: Math.max(...Xt) - Math.min(...Xt) };
      })() : R;
      c = Math.min(c, pt.x - Lt), d = Math.min(d, pt.y - Lt), f = Math.max(f, pt.x + pt.width + Lt), h = Math.max(h, pt.y + pt.height + Lt);
    }
    if (!(f > c)) return !1;
    const y = (rt = (J = e.viewBox) == null ? void 0 : J.baseVal) != null && rt.width ? e.viewBox.baseVal : { x: 0, y: 0, width: 24, height: 24 }, S = o > 40 ? o * (26 / 40) : o - 14, M = S * y.width / Math.max(f - c, h - d), C = M / y.width;
    return t.localName === "svg" ? (t.style.width = M + "px", t.style.height = M + "px") : t.style.setProperty("--mdc-icon-size", M + "px"), e.style.translate = ((y.x + y.width / 2 - (c + f) / 2) * C).toFixed(2) + "px " + ((y.y + y.height / 2 - (d + h) / 2) * C).toFixed(2) + "px", t.dataset.fitted = s, !0;
  }
  let _n = 0;
  function os(t = 0) {
    clearTimeout(_n), [...r.querySelectorAll(zo)].filter((a) => !pi(a)).length && t < 5 && (_n = setTimeout(() => os(t + 1), 300));
  }
  function na() {
    clearTimeout(_n), _n = setTimeout(() => os(), 60);
  }
  const jr = (t) => {
    var e, a, o;
    return t.startsWith("light.") && k[t] && !Gt(t).icon && !((o = (a = (e = i()) == null ? void 0 : e.entities) == null ? void 0 : a[t]) != null && o.icon) ? "mdi:lightbulb" : "";
  }, ke = (t, e, a) => (e = e || jr(t), ' data-icon-for="' + W(t) + '"' + (e ? ' data-icon-name="' + W(e) + '"' : "") + (a ? ' data-letter="' + W(a) + '"' : "")), Ya = (t) => t.endsWith("_solar_power") ? "mdi:solar-power-variant" : Gt(t).rang ? "mdi:doorbell" : "", Ht = (t, e, a, o) => W([t, e, a, o ? JSON.stringify(o) : ""].join("|")), zr = (t) => W(JSON.stringify(t));
  function Cn(t) {
    const e = W(yt(t) + ", " + Fe(t));
    return '<div class="activityRow tap" role="button" tabindex="0" data-more="' + W(t) + '" aria-label="' + e + '. More info"><div class="tfIcon" aria-hidden="true"' + ke(t, Ya(t)) + '></div><div><div class="activityRowName">' + W(yt(t)) + '</div><div class="activityRowMeta">' + W(Fe(t)) + "</div></div></div>";
  }
  const Gr = (t, e, a) => '<div class="activityRow" aria-label="' + W(t + ", " + e) + '"><div class="tfIcon" aria-hidden="true"' + ke("", a, t) + '></div><div><div class="activityRowName">' + W(t) + '</div><div class="activityRowMeta">' + W(e) + "</div></div></div>";
  function vr(t, e, a, o, s = "", c = null, d = "") {
    return '<section class="card tfCard' + (d ? " " + d : "") + '" data-tf data-k="' + W(t) + '" style="order:' + e + '" aria-label="' + W(a) + '"><div class="activityHeader">' + (c ? '<button class="activityTitle tfTitleBtn" type="button" data-more="' + W(c) + '" aria-label="' + W(a + (k[c] ? ", " + Fe(c) : "") + ". More info") + '">' + W(a) + "</button>" : '<div class="activityTitle">' + W(a) + "</div>") + '</div><div class="activityRows">' + o.join("") + "</div>" + s + "</section>";
  }
  function hi(t, e) {
    const a = "readings:" + t.id, o = t.readings.map((s) => Cn(s));
    return t.power != null && o.push(Gr("Power now", Sn(t.power), "mdi:flash")), vr(a, e, "Readings", o);
  }
  function An(t, e) {
    var f;
    const a = "energy:" + t.id, [o, s] = [t.solar.find((h) => h.endsWith("_power")), t.solar.find((h) => h.endsWith("_today"))], c = [o, s].filter(Boolean).map((h) => Cn(h)), d = Number(((f = k[o]) == null ? void 0 : f.state) || 0) * 1e3;
    return zt.grid && (c.push(Cn(zt.grid)), c.push(Gr("House use", Sn(d + Number(k[zt.grid].state)), "mdi:home-lightning-bolt"))), vr(a, e, "Energy", c, '<div class="tfCardGraph"><svg class="tfGraph" data-solar role="img" aria-label="Solar, last 24 hours"></svg></div>');
  }
  const Ln = (t, e) => vr("plant:" + t.id, e, yt(t.id), t.readings.map((a) => Cn(a)), "", t.id);
  function Za(t, e, a, o, s, c, d = null) {
    const f = a == null ? null : Math.max(0, Math.min(1, a)), h = f == null ? 0 : Math.round(f * 100);
    return '<div class="tfBar ' + t + '" role="slider" tabindex="0" aria-label="' + W(o) + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + h + '"' + (s ? ' aria-valuetext="' + W(s) + '"' : "") + ' data-drag="' + W(t + "|" + e) + '">' + (d != null ? '<span class="was" aria-hidden="true" style="left:' + d + '%"></span>' : "") + (c ? f == null ? "" : '<b style="left:' + h + '%"></b>' : '<i style="width:' + h + '%"></i>') + "</div>";
  }
  const ui = "homecore-house-last-bright", Ka = (() => {
    try {
      return JSON.parse($e.get(ui)) || {};
    } catch {
      return {};
    }
  })();
  let fi = 0;
  const $r = (t, e) => {
    !e || Ka[t] === e || (Ka[t] = e, clearTimeout(fi), fi = setTimeout(() => $e.set(ui, JSON.stringify(Ka)), 500));
  }, mi = "homecore-house-last-look", Ur = (() => {
    try {
      return JSON.parse($e.get(mi)) || {};
    } catch {
      return {};
    }
  })();
  let ho = 0;
  const Na = (t, e, a) => {
    const o = Ur[t] || {}, s = { k: e ?? o.k, h: a ?? o.h };
    s.k === o.k && s.h === o.h || (Ur[t] = s, clearTimeout(ho), ho = setTimeout(() => $e.set(mi, JSON.stringify(Ur)), 500));
  }, To = [[0, [255, 196, 114]], [0.2, [255, 210, 150]], [0.38, [255, 230, 196]], [0.53, [255, 246, 236]], [0.68, [238, 243, 255]], [0.83, [219, 231, 255]], [1, [201, 220, 255]]], Tn = [[78, 76], [85, 74], [80, 72], [60, 72], [50, 72], [50, 72], [55, 72], [65, 76], [70, 79], [60, 80], [58, 79], [70, 78], [78, 76]], Yr = (t) => {
    const e = (t % 2 + 2) % 2;
    return e <= 1 ? e : 2 - e;
  }, Go = (t, e) => {
    if (t === "huev") {
      const y = (e % 1 + 1) % 1 * 12, S = Math.min(11, Math.floor(y)), M = y - S, [C, A] = Tn[S], [H, I] = Tn[S + 1];
      return "hsl(" + Math.round(y * 30) + " " + Math.round(C + (H - C) * M) + "% " + Math.round(A + (I - A) * M) + "%)";
    }
    const a = Yr(e), o = Math.max(1, To.findIndex(([y]) => y >= a)), [s, c] = To[o], [d, f] = To[o - 1], h = (a - d) / (s - d || 1);
    return "rgb(" + f.map((y, S) => Math.round(y + (c[S] - y) * h)).join(" ") + ")";
  }, wr = (t) => t === "huev" ? "linear-gradient(180deg," + Tn.map(([e, a], o) => "hsl(" + o * 30 + " " + e + "% " + a + "%) " + Math.round(o / 12 * 1e4) / 100 + "%").join(",") + ")" : "linear-gradient(180deg," + [...To.map(([e, a]) => [e / 2, a]), ...To.slice(0, -1).reverse().map(([e, a]) => [1 - e / 2, a])].map(([e, a]) => "rgb(" + a.join(" ") + ") " + Math.round(e * 1e4) / 100 + "%").join(",") + ")", Aa = (t, e, a, o) => '<div class="tfStep" role="group" aria-label="' + W(t) + '"><button type="button" data-act="' + a + '" aria-label="Lower ' + W(t.toLowerCase()) + '">' + Yh.down + "</button><output>" + W(e) + '</output><button type="button" data-act="' + o + '" aria-label="Raise ' + W(t.toLowerCase()) + '">' + Yh.up + "</button></div>", Ia = (t, e, a) => '<div class="' + t + '" role="group" aria-label="' + W(e) + '">' + a.filter(Boolean).map((o) => '<button type="button" data-act="' + o.act + '"' + (o.pressed != null ? ' aria-pressed="' + o.pressed + '"' : "") + (o.disabled ? " disabled" : "") + (o.aria ? ' aria-label="' + W(o.aria) + '"' : "") + ">" + (o.html || W(o.label)) + "</button>").join("") + "</div>", rs = (t, e) => "width:" + Math.round(Math.max(0, Math.min(1, (t - e * 25) / 25)) * 1e3) / 10 + "%;opacity:" + (0.6 + 0.4 * e / 3).toFixed(2), ns = (t) => "left:calc(4px + " + t / 100 + " * (100% - 8px))", $o = (t, e) => '<div class="tfBlocks" role="slider" tabindex="0" aria-label="' + W(yt(t)) + ' position" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + Math.round(e) + '" aria-valuetext="' + Math.round(e) + '% open" data-blocks="' + W(t) + '">' + [0, 1, 2, 3].map((a) => '<span><i style="' + rs(e, a) + '"></i><b' + (e >= (a + 1) * 25 - 12 ? ' class="lit"' : "") + ">" + (a + 1) * 25 + "<small>%</small></b></span>").join("") + '<output class="tfTip" aria-hidden="true" style="' + ns(e) + '">' + Math.round(e) + "%</output></div>";
  function is(t, e) {
    t.querySelectorAll(":scope>span").forEach((o, s) => {
      o.firstElementChild.setAttribute("style", rs(e, s)), o.lastElementChild.classList.toggle("lit", e >= (s + 1) * 25 - 12);
    });
    const a = t.querySelector(".tfTip");
    a.setAttribute("style", ns(e)), a.textContent = Math.round(e) + "%", t.setAttribute("aria-valuenow", String(Math.round(e))), t.setAttribute("aria-valuetext", Math.round(e) + "% open");
  }
  const ia = (t, e) => '<div class="tfTilt" role="slider" tabindex="0" aria-label="' + W(yt(t)) + ' tilt" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + Math.round(e) + '" aria-valuetext="' + Math.round(e) + '% open" data-drag="tilt|' + W(t) + '"><i style="width:calc((100% - 8px) * ' + e / 100 + ')"></i><span' + (e > 8 ? ' class="lit"' : "") + ">Shut</span><span" + (e > 92 ? ' class="lit"' : "") + ">Open</span></div>", ss = (t, e, a) => '<div class="tfSeg tfCoverBtns" role="group" aria-label="' + W(yt(t)) + '">' + [
    Me(t, Qh) && ["open", "Open", "open_cover", e >= 100 && !a],
    Me(t, eu) && ["stop", "Stop", "stop_cover", !1],
    Me(t, tu) && ["close", "Close", "close_cover", e <= 0 && !a]
  ].filter(Boolean).map(([o, s, c, d]) => '<button type="button" data-act="' + Ht("cover", c, t) + '" aria-label="' + s + '"' + (d ? " disabled" : "") + ">" + db[o] + "</button>").join("") + "</div>", Dn = (t, e) => '<button class="tfIcon' + (e.art ? " art" : "") + '" type="button" data-act="' + e.button.act + '" aria-label="' + W(e.button.label) + '"' + (e.art ? ' style="background-image:url(&quot;' + W(e.art) + '&quot;)"' : ke(t, e.icon)) + "></button>", ls = (t) => '<button class="tfName" type="button" data-more="' + W(t) + '" aria-label="' + W(yt(t) + ", " + Fe(t) + ". More info") + '"><span class="activityRowName">' + W(yt(t)) + '</span><span class="activityRowMeta">' + W(Fe(t)) + "</span></button>";
  function En(t, e = !1, a = null) {
    const o = mt(t), s = t.startsWith("light.") && X(t) && !(a && Zr(t) < 3), c = a || (e && t.startsWith("light.") ? ["bright"] : null), d = s ? ['<div class="tfDacPad" data-dac="' + (e ? "more:" : a ? "dash:" : "tile:") + W(t) + '"></div>'] : o.sections.map((f, h) => f && (!c || c.includes((o.parts || [])[h])) ? f : "").filter(Boolean);
    return '<div class="tfAction' + (s ? " tfDac" : "") + (o.on ? " on" : "") + (!s && !d.length ? " tfHeadOnly" : "") + '" data-k="' + W(t) + '"' + (o.tone ? ' data-tone="' + o.tone + '"' : "") + gr(t) + '><div class="tfActionHead">' + Dn(t, o) + ls(t) + "</div>" + d.join("") + "</div>";
  }
  const p = "dual-controller-v3", g = "https://cdn.jsdelivr.net/gh/mbb365/Dual-Axis-Controller-v4@v9.0.5/dist/dual-axis-controller-v4.js";
  let v = null;
  async function x() {
    if (v || customElements.get(p)) return;
    v = "loading";
    const t = await Promise.resolve().then(() => U({ type: "lovelace/resources" })).catch(() => null), e = Array.isArray(t) && t.some((o) => /dual-axis-controller/i.test(o.url || ""));
    if (await Promise.race([customElements.whenDefined(p), new Promise((o) => setTimeout(o, e ? 8e3 : 0))]), customElements.get(p)) return;
    const a = Object.assign(document.createElement("script"), { src: g });
    a.onerror = () => {
      v = "failed", dt();
    }, document.head.appendChild(a);
  }
  const B = /* @__PURE__ */ new Map(), V = (t) => (ae.lightStyles[t] || ae.lights) === "dac", Y = () => ae.lights === "dac" || Object.values(ae.lightStyles).includes("dac");
  function X(t) {
    return V(t) && !!customElements.get(p);
  }
  const G = (t) => ae.lightPads[t] || ae.dacPad, at = () => {
    const t = i();
    return t && {
      ...t,
      themes: { ...t.themes || {}, darkMode: !u.classList.contains("light") },
      callService: (e, a, o, ...s) => t.callService(e, ...Fp(e, a, o), ...s)
    };
  }, lt = "ha-card,.hc.hcTile{padding:0!important;border:0!important;border-radius:0!important;background:none!important;box-shadow:none!important}.hcTileHead{display:none!important}.hc--dark{--hc-text:var(--color-text-primary,#f1f1f1)}.halo.is-size-tile .halo__pad-shell{height:var(--tf-dac-pad,198px)!important;transition:height .25s cubic-bezier(.2,.7,.3,1)}.hc.hcTile{max-width:var(--tf-dac-max,280px)!important}", kt = (t) => {
    !t.shadowRoot || t.shadowRoot.querySelector("style[data-tf]") || (t.shadowRoot.appendChild(Object.assign(document.createElement("style"), { textContent: lt })).dataset.tf = "");
  }, Nt = /* @__PURE__ */ new Map(), Ot = new ResizeObserver((t) => t.forEach(({ target: e }) => {
    const a = e.parentElement;
    !a || !e.offsetHeight || (a.style.removeProperty("min-height"), Nt.set(a.dataset.dac, a.offsetHeight));
  }));
  function Et(t) {
    t.querySelectorAll("[data-dac]").forEach((e) => {
      const a = e.dataset.dac;
      let o = B.get(a);
      if (!o) {
        const s = a.slice(a.indexOf(":") + 1);
        o = document.createElement(p), o.setConfig({ type: "custom:" + p, entity: s, pad: G(s), tap_action: { action: "none" } }), B.set(a, o);
      }
      o.hass = at(), o.parentNode !== e && e.replaceChildren(o), !o.offsetHeight && Nt.has(a) && (e.style.minHeight = Nt.get(a) + "px"), Ot.observe(o), kt(o);
    });
  }
  function $t() {
    const t = at();
    B.forEach((e, a) => {
      e.isConnected ? e.hass = t : B.delete(a);
    });
  }
  customElements.whenDefined(p).then(() => {
    m && (N != null && N.querySelector("[data-tf]")) && mp(eo);
  });
  const Bt = (t, e, a) => za.has(t + "|" + e) ? za.get(t + "|" + e) : a;
  function mt(t) {
    var c, d;
    const e = k[t], a = e.attributes, o = t.split(".")[0], s = (f, h) => ({ act: Ht(f, "toggle", t), label: h });
    if (o === "light") {
      const f = e.state === "on", h = Nr(t), [y, S] = Lo(t), M = Bt("bright", t, co(e));
      f && ($r(t, co(e)), Na(t, a.color_mode === "color_temp" ? a.color_temp_kelvin : null, Sa.includes(a.color_mode) && a.hs_color ? a.hs_color[0] : null));
      const C = Bt("ct", t, f && a.color_mode === "color_temp" ? a.color_temp_kelvin : null), A = Bt("hue", t, f && Sa.includes(a.color_mode) && a.hs_color ? a.hs_color[0] : null), H = f ? {} : Ur[t] || {}, I = (J) => Math.round(Math.max(0, Math.min(1, J)) * 100), P = H.k != null ? I((H.k - y) / Math.max(1, S - y)) : null, L = H.h != null ? I(H.h / 360) : null;
      return { on: f, button: s("light", "Turn " + yt(t) + (f ? " off" : " on")), parts: ["bright", "ct", "hue"], sections: [
        Vo(t) && Za("bright", t, M / 100, yt(t) + " brightness", M + "%", !1, f ? null : Ka[t] ?? null),
        h.includes("color_temp") && Za("ct", t, C == null ? null : (C - y) / (S - y), yt(t) + " warm to cool", C == null ? "" : Math.round(C) + " kelvin", !0, C == null ? P : null),
        h.some((J) => Sa.includes(J)) && Za("hue", t, A == null ? null : A / 360, yt(t) + " colour", "", !0, A == null ? L : null)
      ] };
    }
    if (o === "climate") {
      const f = a.target_temp_step || 0.5, h = Number(a.temperature);
      return { on: e.state !== "off", tone: e.state === "cool" || a.hvac_action === "cooling" ? "cool" : "heat", button: s("climate", "Turn " + yt(t) + (e.state === "off" ? " on" : " off")), parts: ["step", "modes"], sections: [
        Number.isFinite(h) && Aa("Target temperature", Ue(h) + " °C", Ht("climate", "set_temperature", t, { temperature: h - f }), Ht("climate", "set_temperature", t, { temperature: h + f })),
        Ia("tfSeg", "Mode", (a.hvac_modes || []).map((y) => ({ label: jt(y), act: Ht("climate", "set_hvac_mode", t, { hvac_mode: y }), pressed: e.state === y })))
      ] };
    }
    if (o === "cover") {
      const f = e.state === "opening" || e.state === "closing", h = e.state === "closed", y = Wr(t), S = qr(t);
      return { on: !h, tone: "blue", icon: au[Fc(e)][h ? 1 : 0], button: s("cover", (h ? "Open " : "Close ") + yt(t)), parts: ["blocks", "tilt", "buttons"], sections: [
        Me(t, zc) && $o(t, y),
        S != null && ia(t, S),
        ss(t, y, f)
      ] };
    }
    if (o === "humidifier") {
      const f = Number(a.humidity);
      return { on: e.state === "on", tone: "blue", icon: "mdi:air-humidifier", button: s("humidifier", "Turn " + yt(t) + (e.state === "on" ? " off" : " on")), parts: ["step", "modes"], sections: [
        Number.isFinite(f) && Aa("Target humidity", f + "%", Ht("humidifier", "set_humidity", t, { humidity: f - 1 }), Ht("humidifier", "set_humidity", t, { humidity: f + 1 })),
        ((c = a.available_modes) == null ? void 0 : c.length) && Ia("tfSeg", "Mode", a.available_modes.map((h) => ({ label: jt(h), act: Ht("humidifier", "set_mode", t, { mode: h }), pressed: a.mode === h })))
      ] };
    }
    if (o === "media_player") {
      const f = e.state === "playing", h = e.state === "off" || e.state === "standby", y = Bt("vol", t, a.volume_level), S = h ? { act: Ht("media_player", Me(t, lb) ? "turn_on" : "toggle", t), label: "Turn " + yt(t) + " on" } : e.state === "playing" || e.state === "paused" ? { act: Ht("media_player", "media_play_pause", t), label: (f ? "Pause " : "Play ") + yt(t) } : { act: Ht("media_player", Me(t, cb) ? "turn_off" : "toggle", t), label: "Turn " + yt(t) + " off" };
      return { on: !h, tone: "blue", art: !h && a.entity_picture ? a.entity_picture : null, button: S, parts: ["playback", "volume"], sections: h ? [] : [
        (Me(t, Kh) || Me(t, Xh) || Me(t, Zh) || Me(t, Jh)) && Ia("tfSeg", "Playback", [
          { html: qs.prev, aria: "Previous", act: Ht("media_player", "media_previous_track", t), disabled: !Me(t, Kh) },
          { html: f ? qs.pause : qs.play, aria: f ? "Pause" : "Play", act: Ht("media_player", "media_play_pause", t), disabled: !(Me(t, Zh) || Me(t, Jh)) },
          { html: qs.next, aria: "Next", act: Ht("media_player", "media_next_track", t), disabled: !Me(t, Xh) }
        ]),
        Me(t, sb) && y != null && Za("vol", t, y, yt(t) + " volume", Math.round(y * 100) + "%")
      ] };
    }
    if (o === "vacuum") {
      const f = e.state === "cleaning", h = a.rooms || [], y = (M) => h.includes(M) ? h.filter((C) => C !== M) : h.concat(M), S = Ht("vacuum", f ? "pause" : "start", t, xo(t) ? { rooms: h } : null);
      return { on: f || e.state === "returning", tone: "blue", button: { act: S, label: (f ? "Pause " : "Start ") + yt(t) }, parts: ["controls", "rooms"], sections: [
        Ia("tfSeg", yt(t), [
          { label: f ? "Pause" : "Start", act: S },
          { label: "Dock", act: Ht("vacuum", "return_to_base", t), disabled: e.state === "docked" },
          { label: "Locate", act: Ht("vacuum", "locate", t) }
        ]),
        xo(t) && Ia("tfChips", "Rooms to clean", zt.rooms.filter((M) => M.id !== "balcony").map((M) => ({ label: M.name, act: Ht("vacuum", "set_rooms", t, { rooms: y(M.name) }), pressed: h.includes(M.name) })))
      ] };
    }
    if (o === "lock") {
      const f = e.state === "locked";
      return { on: !f, tone: "heat", button: { act: Ht("lock", f ? "unlock" : "lock", t), label: (f ? "Unlock " : "Lock ") + yt(t) }, parts: ["controls"], sections: [
        Ia("tfSeg", yt(t), [
          { label: "Lock", act: Ht("lock", "lock", t), pressed: f },
          { label: "Unlock", act: Ht("lock", "unlock", t), pressed: e.state === "unlocked" },
          Me(t, lu) && { label: "Open", act: Ht("lock", "open", t), pressed: e.state === "open" }
        ])
      ] };
    }
    if (o === "alarm_control_panel") {
      const f = e.state === "disarmed";
      return { on: !f, tone: e.state === "triggered" ? "alarm" : "blue", button: { act: Ht("alarm_control_panel", f ? "alarm_arm_away" : "alarm_disarm", t), label: f ? "Arm " + yt(t) + ", away" : "Disarm " + yt(t) }, parts: ["controls"], sections: [
        Ia("tfSeg", yt(t), cu.filter(([, , , h]) => !h || Me(t, h)).map(([h, y, S]) => ({ label: y, act: Ht("alarm_control_panel", S, t), pressed: e.state === h })))
      ] };
    }
    if (o === "valve") {
      const f = e.state === "open";
      return { on: f, tone: "blue", icon: "mdi:sprinkler-variant", button: s("valve", (f ? "Close " : "Open ") + yt(t)), parts: ["controls"], sections: [
        Ia("tfSeg", yt(t), [
          { label: "Open", act: Ht("valve", "open_valve", t), pressed: f },
          { label: "Close", act: Ht("valve", "close_valve", t), pressed: !f }
        ])
      ] };
    }
    if (o === "water_heater") {
      const f = Number(a.temperature), h = a.target_temp_step || 1, y = e.state !== "off";
      return { on: y, tone: "heat", icon: "mdi:water-boiler", button: { act: Ht("water_heater", y ? "turn_off" : "turn_on", t), label: "Turn " + yt(t) + (y ? " off" : " on") }, parts: ["step", "modes"], sections: [
        Number.isFinite(f) && Aa("Target temperature", f + " °C", Ht("water_heater", "set_temperature", t, { temperature: f - h }), Ht("water_heater", "set_temperature", t, { temperature: f + h })),
        ((d = a.operation_list) == null ? void 0 : d.length) && Ia("tfSeg", "Mode", a.operation_list.map((S) => ({ label: jt(S), act: Ht("water_heater", "set_operation_mode", t, { operation_mode: S }), pressed: (a.operation_mode || e.state) === S })))
      ] };
    }
    if (Ni.includes(o)) {
      const f = e.state === "on";
      return { on: f, button: s(o, "Turn " + yt(t) + (f ? " off" : " on")), parts: [], sections: [] };
    }
    return { on: !1, button: { act: "", label: yt(t) }, sections: [] };
  }
  const It = (t) => (Number.isInteger(Number(t)) ? String(Number(t)) : Ue(t)) + "°";
  function qt(t) {
    var P;
    const e = (L) => t.readings.find((J) => Gt(J).device_class === L), a = e("temperature"), o = e("humidity"), s = (L) => {
      var J;
      return Number((J = k[L]) == null ? void 0 : J.state);
    }, c = (L) => t.actions.filter((J) => L.test(J)), d = t.lights.filter((L) => {
      var J;
      return ((J = k[L]) == null ? void 0 : J.state) === "on";
    }), f = c(/^cover\./), h = f.filter((L) => {
      var J;
      return ((J = k[L]) == null ? void 0 : J.state) !== "closed";
    }), y = [...new Set(f.map((L) => Fc(k[L])))], S = c(/^climate\./)[0], M = c(/^humidifier\./)[0], C = c(/^media_player\./), A = C.find((L) => {
      var J;
      return ((J = k[L]) == null ? void 0 : J.state) === "playing";
    }) || C.find((L) => {
      var J;
      return ((J = k[L]) == null ? void 0 : J.state) === "paused";
    }), H = t.plugs.filter((L) => {
      var J;
      return ((J = k[L]) == null ? void 0 : J.state) === "on";
    }), I = [];
    if (a && Number.isFinite(s(a)) && I.push({ key: "temp", id: a, kind: "reading", icon: Ho(a), label: "Temperature", value: Ue(s(a)) + "°" }), o && Number.isFinite(s(o)) && I.push({ key: "hum", id: o, kind: "reading", icon: Ho(o), label: "Humidity", value: Math.round(s(o)) + "%" }), t.lights.length && I.push({
      key: "lights",
      kind: "control",
      tone: "light",
      icon: Ho("", "mdi:lightbulb"),
      label: "Lights",
      value: d.length ? d.length + " of " + t.lights.length + " on" : "All off",
      short: d.length ? d.length + " on" : "Off",
      on: d.length > 0,
      light: d.length ? sl(d[0]) : "",
      acts: t.lights.map((L) => ["light", d.length ? "turn_off" : "turn_on", L]),
      aria: (d.length ? "Turn off" : "Turn on") + " the lights in " + t.name
    }), f.length) {
      const L = y.length === 1 ? pb[y[0]] : "covers", J = Math.round(f.reduce((rt, Q) => rt + Ca(Q), 0) / f.length);
      I.push({
        key: "covers",
        kind: "control",
        tone: "blue",
        light: h.length ? Ao([146, 107, 199]) : "",
        icon: Ho("", ((P = au[y[0]]) == null ? void 0 : P[h.length ? 0 : 1]) || "mdi:window-shutter"),
        label: jt(L),
        value: J <= 0 ? "Closed" : J >= 100 ? "Open" : J + "% open",
        short: J <= 0 ? "Closed" : J + "%",
        on: h.length > 0,
        acts: f.map((rt) => ["cover", h.length ? "close_cover" : "open_cover", rt]),
        aria: (h.length ? "Close the " : "Open the ") + L + " in " + t.name
      });
    }
    if (S) {
      const L = Gt(S), J = k[S].state === "off";
      I.push({
        key: "climate",
        kind: "control",
        tone: L.hvac_action === "cooling" ? "cool" : "heat",
        light: Ir(S) ? Ao(Ir(S)) : "",
        icon: Ho(S),
        label: yt(S),
        value: J ? "Off" : jt(L.hvac_action || k[S].state) + " · " + It(L.temperature),
        short: J ? "Off" : It(L.temperature),
        on: !J,
        acts: [["climate", "toggle", S]],
        aria: "Turn " + yt(S) + (J ? " on" : " off")
      });
    }
    if (M) {
      const L = k[M].state === "on";
      I.push({
        key: "humidifier",
        kind: "control",
        tone: "blue",
        light: L ? Ao([33, 150, 243]) : "",
        icon: Ho("", "mdi:air-humidifier"),
        label: yt(M),
        value: L ? "On · " + Gt(M).humidity + "%" : "Off",
        short: L ? Gt(M).humidity + "%" : "Off",
        on: L,
        acts: [["humidifier", "toggle", M]],
        aria: "Turn " + yt(M) + (L ? " off" : " on")
      });
    }
    if (C.length) {
      const L = A || C[0], J = k[L], rt = J.state === "playing";
      I.push({
        key: "media",
        kind: "control",
        tone: "blue",
        light: Ir(L) ? Ao(Ir(L)) : "",
        icon: Ho(L),
        label: yt(L),
        value: Fe(L),
        short: rt ? "Playing" : J.state === "paused" ? "Paused" : jt(J.state),
        on: rt,
        acts: [["media_player", J.state === "playing" || J.state === "paused" ? "media_play_pause" : "toggle", L]],
        aria: (rt ? "Pause " : "Play ") + yt(L)
      });
    }
    return t.plugs.length && I.push({
      key: "plugs",
      kind: "control",
      tone: "blue",
      light: H.length ? Ao([255, 193, 7]) : "",
      icon: Ho("", "mdi:power-plug"),
      label: "Plugs",
      value: H.length ? H.length + " of " + t.plugs.length + " on" : "All off",
      short: H.length ? H.length + " on" : "Off",
      on: H.length > 0,
      acts: t.plugs.map((L) => ["switch", H.length ? "turn_off" : "turn_on", L]),
      aria: (H.length ? "Turn off" : "Turn on") + " the plugs in " + t.name
    }), t.alerts.forEach((L) => I.push(Gt(L).device_class === "moisture" ? { key: "alert:" + L, kind: "alert", icon: Ho(L), label: "Water leak" } : { key: "note:" + L, kind: "note", icon: Ho(L), label: yt(L) + " " + Fe(L).toLowerCase() })), I;
  }
  const De = (t, e) => {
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
          return ((c = k[s]) == null ? void 0 : c.state) === "playing";
        }) || o.find((s) => {
          var c;
          return ((c = k[s]) == null ? void 0 : c.state) === "paused";
        }) || o[0]].filter(Boolean);
      })()
    }[e] || [];
  };
  function Pt(t, e, a = !1) {
    const o = e.find((f) => f.key === "lights"), s = !!(o != null && o.on), c = "", d = '<span class="tfAreaGlyph"' + ke("area:" + t.id, t.icon || "mdi:texture-box", t.name) + "></span>";
    return a || !o ? '<span class="tfIcon tfAreaIcon' + (s ? " on" : "") + '"' + c + ' aria-hidden="true">' + d + "</span>" : '<button class="tfIcon tfAreaIcon' + (s ? " on" : "") + '" type="button"' + c + ' data-acts="' + zr(o.acts) + '" aria-label="' + W(o.aria) + '" aria-pressed="' + s + '">' + d + "</button>";
  }
  const ge = (t) => {
    var a, o, s;
    const e = (s = (o = (a = i()) == null ? void 0 : a.entities) == null ? void 0 : o[t]) == null ? void 0 : s.device_id;
    return e ? "/config/devices/device/" + e : null;
  }, ve = (t, e) => {
    const a = ge(t), o = yt(t);
    return '<button class="tfRoomReading hcDown" type="button" ' + (a ? 'data-path="' + W(a) + '"' : 'data-more="' + W(t) + '"') + ' title="' + W(o) + ' is unavailable" aria-label="' + W(o + " is unavailable. " + (a ? "Open its device page" : "More info")) + '"><span class="tfRoomBig">' + $c + "</span>" + (e ? '<span class="tfRoomSub">' + W(e) + "</span>" : "") + "</button>";
  }, Fa = (t) => [.../* @__PURE__ */ new Set([...t.readings, ...t.solar, ...t.openings, ...t.actions, ...t.plugs])].filter((e) => k[e]), Do = (t) => {
    var e;
    return ((e = Mt.areaMain) != null && e[t.id] && k[Mt.areaMain[t.id]] ? Mt.areaMain[t.id] : null) || t.readings.find((a) => Gt(a).device_class === "temperature") || [...t.readings, ...t.solar, ...t.openings, ...t.actions, ...t.plugs].find((a) => k[a]) || null;
  }, Bn = (t, e) => {
    const a = yt(e);
    return a.toLowerCase().startsWith(t.name.toLowerCase() + " ") ? jt(a.slice(t.name.length + 1)) : a;
  };
  function Pn(t) {
    const e = k[t], a = Gt(t), o = t.split(".")[0], s = Number(e.state);
    if (e.state === "unavailable") return { text: "", down: !0 };
    if (o === "sensor" && Number.isFinite(s)) {
      if (a.device_class === "temperature") return { text: It(s) };
      const c = a.unit_of_measurement || "";
      return c === "%" ? { text: Math.round(s) + "%" } : { text: Ue(s, Number.isInteger(s) ? 0 : 1), unit: c };
    }
    if (o === "climate" && (a.current_temperature ?? a.temperature) != null) return { text: It(a.current_temperature ?? a.temperature) };
    if (o === "light") return { text: e.state !== "on" ? "Off" : Vo(t) ? co(e) + "%" : "On" };
    if (o === "cover") {
      const c = Ca(t);
      return { text: c <= 0 ? "Closed" : c >= 100 ? "Open" : c + "%" };
    }
    return o === "humidifier" ? { text: e.state === "on" ? a.humidity + "%" : "Off" } : o === "media_player" ? { text: e.state === "playing" ? "Playing" : e.state === "paused" ? "Paused" : jt(e.state) } : { text: Fe(t) };
  }
  const cs = (t, e, a) => {
    const o = a.find((f) => f.key === "temp"), s = a.find((f) => f.key === "hum"), c = Gt(e), d = k[e].state === "off";
    return e.startsWith("climate.") ? [Bn(t, e), d ? "Off" : jt(c.hvac_action || k[e].state) + (c.temperature != null ? " · " + It(c.temperature) : ""), s && s.value].filter(Boolean).join(" · ") : [!(o && o.id === e) && Bn(t, e), o && o.id !== e && o.value, s && s.id !== e && s.value + (o ? "" : " humidity")].filter(Boolean).join(" · ");
  };
  function re(t) {
    const e = t.id === ee, a = qt(t), o = Do(t), s = o && Pn(o), c = [...a.filter((d) => d.kind === "control"), ...a.filter((d) => d.kind !== "control" && d.kind !== "reading")].slice(0, 4);
    return '<article class="hcAreaPanel tfAreaPanel' + (e ? " active" : "") + '" data-area="' + W(t.id) + '" tabindex="0" aria-expanded="' + e + '" aria-label="' + W(t.name) + '"><div class="panelExpanded"' + (e ? "" : " inert") + ">" + hs(t, null, ' data-cols="2" data-rows="' + Zr("areas") + '"') + '</div><div class="panelCollapsed tfACollapsed"><div class="tfACTop">' + Pt(t, a, !0) + '<span class="tfACName">' + W(t.name) + '</span></div><span class="tfACMain">' + (s ? s.down ? $c : W(s.text + (s.unit ? " " + s.unit : "")) : "") + '</span><span class="tfACTiles" aria-hidden="true">' + c.map((d) => '<span class="tfACTile"><span class="tfIcon' + (d.kind === "alert" ? " alert" : "") + '"' + (d.on && d.light ? ' data-light style="' + d.light + '"' : "") + ">" + d.icon + "</span></span>").join("") + "</span></div></article>";
  }
  let Ye = [];
  const Xa = (t) => {
    const e = Mt.areaOrder || [], a = (o) => {
      const s = e.indexOf(o.id);
      return s < 0 ? e.length + t.indexOf(o) : s;
    };
    return [...t].sort((o, s) => a(o) - a(s));
  }, uo = () => {
    var e;
    const t = new Set(((e = Mt.dash) == null ? void 0 : e.areasOff) || []);
    return Xa(Ye).filter((a) => !t.has(a.id));
  }, gi = Ao([255, 162, 75]), ds = (t) => {
    const e = t.id === ee;
    return '<button class="tfIcon tfAreaPick' + (e ? " on" : "") + '" type="button" data-area-pick="' + W(t.id) + '"' + (e ? ' data-light style="' + gi + '"' : "") + ' aria-label="' + W(t.name) + '" aria-pressed="' + e + '"><span class="tfAreaGlyph"' + ke("area:" + t.id, t.icon || "mdi:texture-box", t.name) + "></span></button>";
  }, yr = (t) => {
    var o;
    const e = uo();
    e.some((s) => s.id === ee) || (ee = ((o = e[0]) == null ? void 0 : o.id) || null);
    const a = e.find((s) => s.id === ee);
    return '<div class="tfAreas" data-tf data-k="areas" style="order:' + t + '"><section class="hcAreaGallery tfAreaGallery" aria-label="Areas">' + e.map(re).join("") + '</section><div class="tfAreaPhone"><div class="tfAreaStage">' + (a ? hs(a, null, ' data-cols="2" data-rows="' + Zr("areas") + '"') : "") + '</div><div class="tfAreaPicks" role="group" aria-label="Areas">' + e.map(ds).join("") + "</div></div></div>";
  }, We = (t) => t.startsWith("room:"), ps = (t) => Ye.find((e) => "room:" + e.id === t);
  function hs(t, e, a = "") {
    const o = qt(t), s = Do(t), c = s && Pn(s), d = s ? cs(t, s, o) : "", f = c ? c.text + (c.unit ? " " + c.unit : "") : "", h = (L) => {
      const J = De(t, L.key);
      return J.length === 1 ? J[0] : "group:" + t.id + ":" + L.key;
    }, y = o.filter((L) => L.kind === "control").slice(0, 4), S = (L) => L.on && L.light ? ' data-light style="' + L.light + '"' : "", M = (L) => '<button class="tfIcon' + (L.on ? " on" : "") + '" type="button" data-tone="' + L.tone + '"' + S(L) + ' data-acts="' + zr(L.acts) + '" aria-label="' + W(L.aria) + '" aria-pressed="' + L.on + '">' + L.icon + "</button>", C = (L) => '<button class="tfIcon' + (L.on ? " on" : "") + '" type="button" data-tone="' + L.tone + '"' + S(L) + ' data-more="' + W(h(L)) + '" aria-label="' + W(t.name + " " + L.label.toLowerCase() + ", " + L.value + ". Open") + '">' + L.icon + "</button>", A = y.map(C), H = y.map((L) => '<div class="tfRoomDev' + (L.on ? " on" : "") + '" data-more="' + W(h(L)) + '">' + (L.acts ? M(L) : C(L)) + '<button class="tfName tfRoomDevName" type="button" data-more="' + W(h(L)) + '" aria-label="' + W(t.name + " " + L.label.toLowerCase() + ", " + L.value + ". Open") + '"><span class="activityRowName">' + W(L.label) + '</span><span class="activityRowMeta">' + W(L.value) + "</span></button></div>"), I = '<span class="tfAreaGlyph"' + ke("area:" + t.id, t.icon || "mdi:texture-box", t.name) + "></span>", P = '<button class="tfIcon tfIconOpen tfRoomIcon" type="button" data-go="' + W(t.id) + '" aria-label="Open ' + W(t.name) + '">' + I + "</button>";
    return '<div class="tfAction tfRoomTile"' + (e ? ' data-k="' + W(e) + '"' : "") + a + ' data-go="' + W(t.id) + '"><div class="tfActionHead">' + P + '<button class="tfName" type="button" data-go="' + W(t.id) + '" aria-label="Open ' + W(t.name) + '"><span class="activityRowName">' + W(t.name) + "</span>" + (f || d || c != null && c.down ? '<span class="activityRowMeta">' + (f || c != null && c.down ? '<span class="tfRoomInline">' + (c != null && c.down ? $c : W(f)) + (d ? " · " : "") + "</span>" : "") + W(d) + "</span>" : "") + "</button></div>" + // the reading opens its more-info (the thermometer's, say); unavailable, the device's page
    (c != null && c.down ? ve(s, d) : f ? '<button class="tfRoomReading" type="button" data-more="' + W(s) + '" aria-label="' + W(yt(s) + ", " + Fe(s) + ". More info") + '"><span class="tfRoomBig">' + W(f) + "</span>" + (d ? '<span class="tfRoomSub">' + W(d) + "</span>" : "") + "</button>" : "") + (A.length ? '<div class="tfRoomDevices">' + A.join("") + '</div><div class="tfRoomHeads">' + H.join("") + "</div>" : "") + "</div>";
  }
  const tf = () => [
    { key: "home", name: "Home", ids: zt.homeVacuums },
    ...zt.rooms.map((t) => ({ key: "room:" + t.id, name: t.name, room: t, ids: t.actions }))
  ], Rn = (t, e, a) => t + " " + (t === 1 ? e : a), ha = () => (Mt.favourites ?? Rr.favorite_entities ?? []).filter((t) => k[t]);
  function ef() {
    if (!yn) {
      const e = Object.entries(Hr).sort((o, s) => s[1] - o[1]).map(([o]) => o), a = zt.rooms.flatMap((o) => o.actions);
      yn = [.../* @__PURE__ */ new Set([...$i, ...e, ...a.filter((o) => mt(o).on), ...a])];
    }
    const t = ha();
    return yn.filter((e) => k[e] && k[e].state !== "unavailable" && !t.includes(e));
  }
  let id = !1;
  const sd = 6;
  function ld() {
    if (!id || Mt.favSeeded || !zt.rooms.length || w) return;
    const t = (a) => Object.keys(k).find((o) => xo(o) && a(o)), e = [t((a) => a.startsWith("climate.")), t((a) => a.startsWith("cover.") && /curtain/.test(a)), t((a) => a.startsWith("valve.")), zt.security.locks[0]];
    Mt = { ...Mt, favourites: [.../* @__PURE__ */ new Set([...Mt.favourites ?? Rr.favorite_entities ?? [], ...e.filter(Boolean)])].slice(0, sd), favSeeded: !0 }, Ra();
  }
  const Hn = () => Mt.suggest ?? !Rr.hide_suggested_entities;
  function af() {
    const t = new Set(w ? [] : Mt.favHidden || []), e = ha().filter((s) => !t.has(s)), a = Hn() ? ef().filter((s) => !t.has(s) && gl(s)) : [], o = Math.max(sd, e.length);
    return [...e, ...a].slice(0, w && !_s() ? o : Math.min(Mb, o));
  }
  const of = (t) => {
    const e = ha().includes(t);
    return '<button class="tfStar" type="button" data-star="' + W(t) + '" aria-pressed="' + e + '" aria-label="Favourite: ' + W(yt(t)) + '">' + yb(e) + "</button>";
  };
  function ll(t, { area: e = !1, star: a = !1, plain: o = !1, say: s = null, alert: c = !1 } = {}) {
    var H, I, P, L, J, rt;
    const d = o && ((J = (H = i()) == null ? void 0 : H.devices) == null ? void 0 : J[(L = (P = (I = i()) == null ? void 0 : I.entities) == null ? void 0 : P[t]) == null ? void 0 : L.device_id]), f = d && (d.name_by_user || d.name) || yt(t), h = t.split(".")[0], y = !o && Xn.includes(h) ? mt(t) : null, S = y ? y.on : ["on", "open", "playing"].includes((rt = k[t]) == null ? void 0 : rt.state), M = o ? null : y ? y.button : Ni.includes(h) ? { act: Ht(h, "toggle", t), label: "Turn " + yt(t) + (S ? " off" : " on") } : h === "scene" || h === "script" ? { act: Ht(h, "turn_on", t), label: "Run " + yt(t) } : null, C = (s ?? Fe(t)) + (e && Ce.get(t) ? " · " + Ce.get(t) : ""), A = (y == null ? void 0 : y.icon) || Ya(t);
    return '<div class="activityRow' + (M ? " tfPlug" : "") + (S ? " on" : "") + (a ? " tfPick" : "") + (c ? " alert" : "") + '" data-k="' + W((e ? "fav:" : "row:") + t) + '" data-tone="' + (h === "light" ? "light" : (y == null ? void 0 : y.tone) || "blue") + '"' + gr(t) + ">" + (M && !a ? '<button class="tfIcon" type="button" data-act="' + M.act + '" aria-label="' + W(M.label) + '"' + ke(t, A) + "></button>" : '<div class="tfIcon" aria-hidden="true"' + ke(t, A) + "></div>") + '<button class="tfName" type="button" data-more="' + W(t) + '" aria-label="' + W(f + ", " + C + ". More info") + '"><span class="activityRowName">' + W(f) + '</span><span class="activityRowMeta">' + W(C) + "</span></button>" + (a ? of(t) : "") + "</div>";
  }
  const bi = () => {
    var t;
    return k[(t = Mt.sources) == null ? void 0 : t.weather] ? Mt.sources.weather : k["weather.forecast_home"] ? "weather.forecast_home" : Object.keys(k).find((e) => e.startsWith("weather."));
  };
  function rf() {
    var a;
    const t = (o) => Object.keys(k).filter((s) => s.startsWith("binary_sensor.") && o.includes(Gt(s).device_class));
    return ((a = ai.alert_entities) != null && a.length ? ai.alert_entities : [...t(["moisture", "smoke", "gas"]).map((o) => ({ entity: o, severity: "alert" })), ...t(zs).map((o) => ({ entity: o, severity: "warning" }))]).filter((o) => k[o.entity]).map((o) => ({ ...o, on: ["on", "open", "unlocked", "triggered", "problem"].includes(k[o.entity].state) }));
  }
  function nf() {
    const t = Object.keys(Oi), e = /* @__PURE__ */ new Set(), a = [];
    (Rr.shortcuts || []).forEach((c) => {
      if (c.type === "summary") {
        if (!t.includes(c.key) || e.has(c.key)) return;
        e.add(c.key);
      }
      a.push(c);
    }), t.forEach((c) => {
      e.has(c) || a.push({ type: "summary", key: c });
    });
    const o = cl().sumOrder || [], s = (c) => c.type === "summary" && o.includes(c.key) ? o.indexOf(c.key) : o.length;
    return o.length ? a.map((c, d) => [c, d]).sort((c, d) => s(c[0]) - s(d[0]) || c[1] - d[1]).map(([c]) => c) : a;
  }
  function sf() {
    var P;
    const t = ((P = i()) == null ? void 0 : P.entities) || {}, e = (L) => Gt(L).device_class, a = Object.keys(k).filter((L) => L.startsWith("sensor.") && e(L) === "battery" || L.startsWith("binary_sensor.") && ["battery", "problem"].includes(e(L))), o = zt.rooms.flatMap((L) => L.plants.map((J) => J.id));
    if (!a.length && !o.length) return null;
    const s = (L) => {
      var rt;
      const J = (rt = t[L]) == null ? void 0 : rt.device_id;
      return !!J && Object.keys(k).some((Q) => {
        var R;
        return Q.startsWith("binary_sensor.") && ((R = t[Q]) == null ? void 0 : R.device_id) === J && e(Q) === "battery_charging" && k[Q].state === "on";
      });
    }, c = (L) => L.startsWith("vacuum.") ? Gt(L).battery_level <= 20 && k[L].state !== "docked" : L.startsWith("binary_sensor.") ? e(L) === "battery" && k[L].state === "on" : parseFloat(k[L].state) <= 20 && !s(L), d = [...a, ...zt.vacuums].filter((L) => k[L] && c(L)), f = [...a.filter((L) => e(L) === "problem" && k[L].state === "on"), ...o.filter((L) => {
      var J;
      return ((J = k[L]) == null ? void 0 : J.state) === "problem";
    })], h = a.filter((L) => k[L].state === "unavailable"), y = [.../* @__PURE__ */ new Set([...d, ...f, ...h])], S = (L) => {
      const J = parseFloat(k[L].state);
      return e(L) === "battery" && Number.isFinite(J) ? J : 101;
    }, M = [...o, ...zt.vacuums, ...[...a].sort((L, J) => S(L) - S(J))].filter((L) => k[L] && !y.includes(L)), C = /* @__PURE__ */ new Map();
    M.forEach((L) => {
      var rt;
      const J = ((rt = zt.areaOf) == null ? void 0 : rt.call(zt, L)) || "";
      C.set(J, [...C.get(J) || [], L]);
    });
    const A = (L) => {
      const J = zt.rooms.findIndex((rt) => rt.id === L);
      return L === "" ? 1 / 0 : J < 0 ? zt.rooms.length : J;
    }, H = [...C.keys()].sort((L, J) => A(L) - A(J)), I = (L) => {
      var J, rt, Q, R;
      return ((J = zt.rooms.find((bt) => bt.id === L)) == null ? void 0 : J.name) || ((R = (Q = (rt = i()) == null ? void 0 : rt.areas) == null ? void 0 : Q[L]) == null ? void 0 : R.name) || L;
    };
    return {
      value: [d.length && Rn(d.length, "low battery", "low batteries"), f.length && Rn(f.length, "problem", "problems"), h.length && Rn(h.length, "unavailable device", "unavailable devices")].filter(Boolean).join(", ") || "All good",
      plain: !0,
      groups: [{ name: "Needs attention", ids: y, alert: !0 }, ...H.map((L) => ({ name: L ? I(L) : H.length > 1 ? "Other devices" : "Devices", ids: C.get(L) }))].filter((L) => L.ids.length)
    };
  }
  const cl = () => w ? Mt.home || {} : Mt, dl = (t) => ou.includes(t) ? (cl().shownSums || []).includes(t) : !(cl().hiddenSums || []).includes(t);
  function lf(t, e, a) {
    const o = t.flatMap((C) => a(C, /^cover\./)), s = o.filter((C) => {
      var A;
      return ["open", "opening"].includes((A = k[C]) == null ? void 0 : A.state);
    }).length, c = Object.keys(k).filter((C) => C.startsWith("person.")), d = c.filter((C) => {
      var A;
      return ((A = k[C]) == null ? void 0 : A.state) === "home";
    }).length, f = zt.security.openings.filter((C) => k[C]), h = f.filter((C) => k[C].state === "on").length, y = Object.keys(k).filter((C) => C.startsWith("binary_sensor.") && Gt(C).device_class === "moisture"), S = y.filter((C) => k[C].state === "on").length, M = zt.vacuums.filter((C) => k[C]);
    return {
      covers: o.length && { value: s ? s + " open" : "All closed", groups: e((C) => a(C, /^cover\./)) },
      people: c.length && { value: d ? d + " home" : "Nobody home", groups: [{ name: "People", ids: c }] },
      openings: f.length && { value: h ? h + " open" : "All closed", groups: [{ name: "Doors and windows", ids: f }] },
      leaks: y.length && { value: S ? Rn(S, "leak", "leaks") : "All dry", groups: [{ name: "Leak sensors", ids: y }] },
      vacuum: M.length && { value: jt(k[M[0]].state), groups: [{ name: "Vacuum", ids: M }] }
    };
  }
  function us(t = !1) {
    var Rt;
    const e = zt.rooms, a = zt.security, o = (pt, Ct) => pt.actions.filter((Zt) => Ct.test(Zt)), s = (pt) => e.map((Ct) => ({ name: Ct.name, ids: pt(Ct) })).filter((Ct) => Ct.ids.length), c = e.flatMap((pt) => pt.lights), d = c.filter((pt) => {
      var Ct;
      return ((Ct = k[pt]) == null ? void 0 : Ct.state) === "on";
    }).length, f = e.map((pt) => pt.readings.find((Ct) => Gt(Ct).device_class === "temperature")).filter(Boolean).map((pt) => Number(k[pt].state)).filter(Number.isFinite), [h, y] = [Ue(Math.min(...f)), Ue(Math.max(...f))], S = e.flatMap((pt) => o(pt, /^media_player\./)), M = S.filter((pt) => {
      var Ct;
      return ((Ct = k[pt]) == null ? void 0 : Ct.state) === "playing";
    }).length, C = rf(), A = C.filter((pt) => pt.severity === "warning" && pt.on).length, H = a.locks.filter((pt) => {
      var Ct;
      return ["unlocked", "jammed", "open"].includes((Ct = k[pt]) == null ? void 0 : Ct.state);
    }).length, I = a.alarms.filter((pt) => {
      var Ct;
      return ((Ct = k[pt]) == null ? void 0 : Ct.state) === "disarmed";
    }).length, P = A ? Rn(A, "warning", "warnings") : null, L = H ? H + " unlocked" : I ? I + " disarmed" : P ? null : "All secure", J = sf(), rt = e.flatMap((pt) => pt.solar), Q = rt.find((pt) => pt.endsWith("_power")), R = {
      light: c.length && { value: d ? d + " on" : "All off", groups: s((pt) => pt.lights) },
      climate: f.length && { value: h === y ? h + "°" : h + " - " + y + "°", groups: s((pt) => [...pt.readings.filter((Ct) => ["temperature", "humidity"].includes(Gt(Ct).device_class)), ...o(pt, /^(climate|humidifier)\./)]) },
      security: (a.alarms.length || a.locks.length) && { value: [P, L].filter(Boolean).join(", "), groups: [{ name: "Alarm and locks", ids: [...a.alarms, ...a.locks] }, { name: "Doors and windows", ids: a.openings }].filter((pt) => pt.ids.length) },
      media_players: S.length && { value: M ? M + " playing" : "No media playing", groups: s((pt) => o(pt, /^media_player\./)) },
      maintenance: J,
      energy: zt.grid && { value: Sn(Number(((Rt = k[Q]) == null ? void 0 : Rt.state) || 0) * 1e3 + Number(k[zt.grid].state)) + " now", groups: [{ name: "Energy", ids: [...rt, zt.grid] }] },
      ...lf(e, s, o)
    }, bt = [], Lt = C.filter((pt) => pt.severity !== "warning" && pt.on);
    return Lt.length && bt.push({ key: "alerts", name: "Alerts", icon: "mdi:alarm-plus", colour: "#f44336", value: Rn(Lt.length, "active alert", "active alerts"), groups: [{ name: "Active", ids: Lt.map((pt) => pt.entity) }] }), nf().forEach((pt) => {
      pt.type !== "summary" ? bt.push({ key: "path:" + pt.path, name: pt.label || pt.path, icon: pt.icon || "mdi:link-variant", colour: "", value: "" }) : !pt.hidden && R[pt.key] && (t || dl(pt.key)) && bt.push({ key: pt.key, ...Oi[pt.key], ...R[pt.key] });
    }), bt;
  }
  const cf = (t) => '<div class="activityRow tap tfSum" role="button" tabindex="0" data-summary="' + W(t.key) + '" data-k="sum:' + W(t.key) + '" aria-label="' + W(t.name + (t.value ? ", " + t.value : "")) + '"' + (t.key === "alerts" ? ' style="--sum:' + t.colour + ';--sum-ink:#ffffff"' : t.key === "climate" ? ' style="' + nl() + '"' : t.colour && Fr(t.colour) ? ' style="' + Fr(t.colour).slice(1) + '"' : "") + ">" + (t.key === "climate" ? il : "") + '<div class="tfIcon" aria-hidden="true"' + ke(t.id || "", t.icon, t.name) + '></div><div><div class="activityRowName">' + W(t.name) + "</div>" + (t.value ? '<div class="activityRowMeta">' + W(t.value) + "</div>" : "") + "</div></div>";
  function cd(t) {
    const e = ha();
    Mt = { ...Mt, favourites: e.includes(t) ? e.filter((a) => a !== t) : [...e, t], favHidden: (Mt.favHidden || []).filter((a) => a !== t) }, Ra(), He();
  }
  function dd(t) {
    document.querySelector("home-assistant") && (window.history.pushState(null, "", t), window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: !1 } })));
  }
  function pd(t, e) {
    if (t.startsWith("path:")) {
      dd(t.slice(5));
      return;
    }
    Ds("summary:" + t, e);
  }
  async function df() {
    const t = (d) => Promise.resolve().then(() => U(d)).catch(() => null), [e, a, o, s] = await Promise.all([
      t({ type: "frontend/get_user_data", key: Gc }),
      t({ type: "frontend/get_system_data", key: "home" }),
      t({ type: "frontend/get_system_data", key: "security" }),
      t({ type: "usage_prediction/common_control" })
    ]), c = (e == null ? void 0 : e.value) || {};
    Mt = { favourites: c.favourites ?? null, sources: c.sources, hiddenSums: c.hiddenSums, shownSums: c.shownSums, home: c.home, dash: c.dash, named: c.named, favHidden: c.favHidden, suggest: c.suggest, favSeeded: c.favSeeded, favsTitle: c.favsTitle, areaOrder: c.areaOrder }, Rr = (a == null ? void 0 : a.value) || {}, ai = (o == null ? void 0 : o.value) || {}, $i = Array.isArray(s == null ? void 0 : s.entities) ? s.entities : [], yn = null, Object.keys(k).length && He(), pf(), id = !0, ld();
  }
  const hd = "HomeCore";
  async function pf() {
    var o, s, c;
    const t = location.pathname.split("/")[1], e = Mt.named || [];
    if (!((s = (o = i()) == null ? void 0 : o.user) != null && s.is_admin) || !t || e.includes(t)) return;
    const a = () => {
      Mt = { ...Mt, named: [...e, t] }, Ra();
    };
    try {
      const d = (c = await U({ type: "lovelace/dashboards/list" })) == null ? void 0 : c.find((y) => y.url_path === t);
      if (!d || d.mode === "yaml") return;
      if (d.title === hd) {
        a();
        return;
      }
      const f = await U({ type: "lovelace/config", url_path: t }), h = ((f == null ? void 0 : f.views) || []).flatMap((y) => [...y.cards || [], ...(y.sections || []).flatMap((S) => S.cards || [])]);
      if (!h.length || !h.every((y) => (y == null ? void 0 : y.type) === "custom:homecore-card" && !y.page)) return;
      await U({ type: "lovelace/dashboards/update", dashboard_id: d.id, title: hd }), a();
    } catch {
    }
  }
  let vi = null, pl = 0, hl = !1;
  const ud = (t) => {
    const e = t.split(".")[0], a = Gt(t).device_class;
    return xb.includes(e) && (e !== "binary_sensor" || zs.includes(a) || !!pu[a]);
  }, ul = (t) => t.startsWith("binary_sensor.") ? pu[Gt(t).device_class] : null;
  async function hf() {
    var t;
    if (!(hl || Date.now() - pl < 30 * 1e3)) {
      hl = !0, pl = Date.now();
      try {
        const e = Object.keys(((t = i()) == null ? void 0 : t.states) || {}).filter(ud), a = e.length ? await U({ type: "logbook/get_events", start_time: new Date(Date.now() - 24 * 3600 * 1e3).toISOString(), end_time: (/* @__PURE__ */ new Date()).toISOString(), entity_ids: e }) : null;
        vi = Array.isArray(a) ? a.filter((o) => o.entity_id && o.state != null && o.when) : null;
      } catch {
        vi = null;
      }
      hl = !1, He();
    }
  }
  function uf() {
    const t = /* @__PURE__ */ new Map(), e = /* @__PURE__ */ new Map(), a = (s) => {
      if (!k[s.entity_id] || !ud(s.entity_id) || !gl(s.entity_id) || ["unavailable", "unknown"].includes(s.state)) return;
      if (ul(s.entity_id)) {
        const d = e.get(s.entity_id);
        s.state === "on" ? (!d || s.when > d.when + 1) && e.set(s.entity_id, { ...s, alarm: !0, cleared: null }) : d && !d.cleared && s.when > d.when && (d.cleared = s.when);
        return;
      }
      const c = t.get(s.entity_id);
      (!c || s.when > c.when + 1) && t.set(s.entity_id, s);
    };
    [...vi || []].sort((s, c) => s.when - c.when).forEach(a);
    const o = vi ? pl / 1e3 - 5 : 0;
    return Object.keys(k).forEach((s) => {
      var f;
      const c = k[s], d = c.last_changed ? Date.parse(c.last_changed) / 1e3 : 0;
      d > o && a({ entity_id: s, state: c.state, when: d, context_user_id: (f = c.context) == null ? void 0 : f.user_id });
    }), [...t.values(), ...e.values()].sort((s, c) => c.when - s.when).slice(0, kb);
  }
  function ff(t) {
    var o;
    const e = t.context_user_id && Object.keys(k).find((s) => s.startsWith("person.") && Gt(s).user_id === t.context_user_id);
    if (e) return yt(e);
    const a = (o = i()) == null ? void 0 : o.user;
    return a && t.context_user_id === a.id ? a.name : ["automation", "script"].includes(t.context_domain) || t.context_event_type === "automation_triggered" ? t.context_name || "Home Assistant" : "";
  }
  function mf(t) {
    const e = t.entity_id.split(".")[0], a = String(t.state);
    return e === "lock" ? { locked: "locked", unlocked: "unlocked", open: "opened", jammed: "jammed", locking: "locking", unlocking: "unlocking" }[a] || jt(a).toLowerCase() : e === "cover" || e === "valve" ? { open: "opened", closed: "closed", opening: "opening", closing: "closing" }[a] || jt(a).toLowerCase() : e === "binary_sensor" ? a === "on" ? "opened" : "closed" : e === "climate" ? a === "off" ? "turned off" : "set to " + jt(a).toLowerCase() : e === "media_player" ? { playing: "started playing", paused: "paused", idle: "stopped", off: "turned off", standby: "turned off", on: "turned on" }[a] || jt(a).toLowerCase() : e === "alarm_control_panel" ? (du[a] || jt(a)).toLowerCase() : e === "vacuum" ? { cleaning: "started cleaning", docked: "docked", returning: "went home", paused: "paused", idle: "stopped" }[a] || jt(a).toLowerCase() : a === "on" ? "turned on" : a === "off" ? "turned off" : jt(a).toLowerCase();
  }
  function gf(t) {
    const e = t.entity_id, a = t.alarm && ul(e), o = yt(e) + " " + (a ? a[0] : mf(t)), s = a ? _a(t.when * 1e3) + (t.cleared ? " · " + a[1] + " since " + _a(t.cleared * 1e3) : "") : [ff(t), _a(t.when * 1e3)].filter(Boolean).join(" · ");
    return '<div class="activityRow' + (a ? " alert" : "") + '"><div class="tfIcon' + (a ? " alert" : "") + '" aria-hidden="true"' + ke(e, Ya(e)) + '></div><button class="tfName" type="button" data-more="' + W(e) + '" data-at="' + Math.round(t.when * 1e3) + '" aria-label="' + W(o + ", " + s + ". More info") + '"><span class="activityRowName">' + W(o) + '</span><span class="activityRowMeta">' + W(s) + "</span></button></div>";
  }
  let fo = null, fd = 0;
  const bf = [["electricity", "Electricity", 4.3, "kWh"], ["solar", "Solar", 2.3, "kWh"], ["gas", "Gas", 0.21, "m³"], ["water", "Water", 0.2, "m³"]];
  async function md() {
    var e;
    if (Date.now() - fd < 5 * 60 * 1e3) return;
    fd = Date.now();
    const t = [];
    try {
      const a = ((e = await U({ type: "energy/get_prefs" })) == null ? void 0 : e.energy_sources) || [], o = (s) => a.filter((c) => c.type === s).flatMap((c) => s === "grid" ? (c.flow_from || []).map((d) => d.stat_energy_from) : [c.stat_energy_from]).filter(Boolean);
      for (const [s, c, d] of [["electricity", "Electricity", o("grid")], ["solar", "Solar", o("solar")], ["gas", "Gas", o("gas")], ["water", "Water", o("water")]]) {
        if (!d.length) continue;
        const f = await Promise.all(d.map((h) => Promise.resolve(U({ type: "recorder/statistic_during_period", statistic_id: h, calendar: { period: "day" }, types: ["change"] })).then((y) => Number(y == null ? void 0 : y.change) || 0, () => 0)));
        t.push({ key: s, name: c, id: d[0], ids: d, value: f.reduce((h, y) => h + y, 0), unit: Gt(d[0]).unit_of_measurement || (s === "gas" || s === "water" ? "m³" : "kWh") });
      }
    } catch {
    }
    fo = t, He();
  }
  let On = null, gd = [];
  function fl() {
    var c;
    const t = gd = fo != null && fo.length ? fo : bf.map(([d, f, h, y]) => {
      if (d === "solar") {
        const M = Object.keys(k).find((C) => C.endsWith("_solar_today") && !C.includes("made_up_energy"));
        M && Number.isFinite(Number(k[M].state)) && (h = Number(k[M].state));
      }
      const S = "sensor.made_up_energy_" + d;
      return k[S] = { entity_id: S, state: String(h), last_changed: (/* @__PURE__ */ new Date()).toISOString(), attributes: { friendly_name: f + " today", unit_of_measurement: y, state_class: "total_increasing" } }, { key: d, name: f, id: S, value: h, unit: y };
    });
    Pr.clear(), t.some((d) => d.id === On) || (On = t[0].id);
    const e = t.map((d) => {
      const f = Number(d.value).toLocaleString(void 0, { maximumFractionDigits: d.value < 10 ? 2 : 1 }) + " " + d.unit, h = Sb[d.key], y = d.id === On;
      return Pr.set(d.id, { name: d.name, text: f, icon: h }), '<div class="activityRow tap' + (y ? " picked" : "") + '" role="button" tabindex="0" data-energy-pick="' + W(d.id) + '" aria-pressed="' + y + '" aria-label="' + W(d.name + ", " + f) + '. Show its day in the graph"><div class="tfIcon" aria-hidden="true"' + ke("", h, d.name) + '></div><div><div class="activityRowName">' + W(d.name) + '</div><div class="activityRowMeta">' + W(f) + "</div></div></div>";
    }), a = t.find((d) => d.id === On), o = (((c = se().opts.energy) == null ? void 0 : c.graph) || "above") === "below", s = '<div class="tfCardGraph tfDashGraph"><svg class="tfGraph" data-graph="' + W(a.id) + '" role="img" aria-label="' + W(a.name) + ', last 24 hours"></svg></div>';
    return vr("dash:energy", 0, "Energy today", e, s, us().some((d) => d.key === "energy") ? "summary:energy" : null, "tfDashCard tfDash-energy" + (o ? "" : " graphAbove"));
  }
  function bd(t) {
    const e = N.querySelector(".tfDash-energy"), a = e == null ? void 0 : e.querySelector(".tfDashGraph svg");
    !a || t === On || (On = t, e.querySelectorAll("[data-energy-pick]").forEach((o) => {
      const s = o.dataset.energyPick === t;
      o.classList.toggle("picked", s), o.setAttribute("aria-pressed", String(s));
    }), a.dataset.graph = t, a.dataset.drawn = "", Ha.set("dash:energy", fl()), cp(!0));
  }
  const vd = {
    electricity: [15, 12, 10, 10, 10, 12, 25, 45, 40, 30, 25, 30, 35, 30, 25, 25, 35, 60, 80, 70, 55, 45, 30, 20],
    gas: [2, 2, 2, 2, 3, 8, 18, 20, 12, 6, 4, 4, 4, 4, 4, 5, 8, 14, 16, 14, 10, 6, 3, 2],
    water: [0, 0, 0, 0, 0, 2, 12, 18, 8, 4, 3, 4, 6, 3, 2, 3, 4, 6, 10, 8, 5, 5, 3, 1]
  }, wd = /* @__PURE__ */ new Map();
  async function vf(t) {
    const e = /* @__PURE__ */ new Date(), a = new Date(e).setHours(0, 0, 0, 0), o = e.getHours(), s = e.getMinutes() / 60, c = Array.from({ length: 24 }, (f, h) => h <= o ? 0 : null);
    if (!t.ids) {
      const f = vd[t.key] || vd.electricity, h = f.map((S, M) => M < o ? S : M === o ? S * s : 0), y = h.reduce((S, M) => S + M, 0) || 1;
      return c.map((S, M) => S == null ? null : t.value * h[M] / y);
    }
    const d = wd.get(t.id);
    if (d && d.day === a && Date.now() - d.at < 5 * 60 * 1e3) return d.hours;
    try {
      const f = await U({ type: "recorder/statistics_during_period", start_time: new Date(a).toISOString(), end_time: e.toISOString(), statistic_ids: t.ids, period: "hour", types: ["change"] });
      t.ids.forEach((S) => ((f == null ? void 0 : f[S]) || []).forEach((M) => {
        const C = typeof M.start == "number" ? M.start : Date.parse(M.start), A = new Date(C).getHours();
        C >= a && A < o && (c[A] += Number(M.change) || 0);
      }));
      const h = new Date(e).setMinutes(0, 0, 0), y = await Promise.all(t.ids.map((S) => Promise.resolve(U({ type: "recorder/statistic_during_period", statistic_id: S, fixed_period: { start_time: new Date(h).toISOString(), end_time: e.toISOString() }, types: ["change"] })).then((M) => Number(M == null ? void 0 : M.change) || 0, () => 0)));
      c[o] = y.reduce((S, M) => S + M, 0);
    } catch {
    }
    return wd.set(t.id, { at: Date.now(), day: a, hours: c }), c;
  }
  async function wf(t, e) {
    const a = await vf(e);
    if (!t.isConnected) return;
    const o = Math.max(120, t.clientWidth || 260), s = Math.max(60, t.clientHeight || 130), c = 18, d = s - 18, f = o / 24, h = f * 0.72, y = (/* @__PURE__ */ new Date()).getHours(), S = a.map((P) => P ?? 0), M = Math.max(0, ...S), C = (P) => d - (M > 0 ? P / M * (d - c) : 0), A = (P) => P.toLocaleString(void 0, { maximumFractionDigits: P < 10 ? 2 : 1 }) + " " + e.unit, H = (P) => String(P).padStart(2, "0") + ":00", I = M > 0 ? S.indexOf(M) : -1;
    t.setAttribute("viewBox", "0 0 " + o + " " + s), t.setAttribute("aria-label", e.name + " today by the hour: " + A(e.value) + (I >= 0 ? ", most " + A(M) + " at " + H(I) : "")), t.innerHTML = [c, (c + d) / 2, d].map((P) => '<line x1="0" x2="' + o + '" y1="' + P + '" y2="' + P + '" stroke="var(--line)" stroke-width="1"/>').join("") + a.map((P, L) => P > 0 ? '<rect x="' + (L * f + (f - h) / 2).toFixed(1) + '" y="' + C(P).toFixed(1) + '" width="' + h.toFixed(1) + '" height="' + (d - C(P)).toFixed(1) + '" rx="2" fill="' + (L === y ? "var(--primary)" : "var(--text)") + '"' + (L === y ? "" : ' fill-opacity=".5"') + "/>" : "").join("") + [0, 6, 12, 18].map((P) => '<text x="' + (P * f).toFixed(1) + '" y="' + (s - 3) + '">' + String(P).padStart(2, "0") + "</text>").join("") + (I >= 0 ? '<text x="0" y="11">Most: ' + W(A(M)) + " at " + H(I) + "</text>" : "");
  }
  function yf(t) {
    var e;
    (e = window.matchMedia) != null && e.call(window, "(prefers-reduced-motion: reduce)").matches || t.querySelectorAll("rect").forEach((a, o) => a.animate([{ transform: "scaleY(0)" }, { transform: "scaleY(1)" }], { duration: 500, delay: o * 18, easing: "cubic-bezier(.2,.7,.3,1)", fill: "backwards" }));
  }
  function yd(t) {
    var o;
    if ((o = window.matchMedia) != null && o.call(window, "(prefers-reduced-motion: reduce)").matches) return;
    const [e, a] = t.querySelectorAll("path");
    Bu(t, a, [e].filter(Boolean));
  }
  let fs = null, ml = 0;
  const gl = (t) => !t.startsWith("light.") || _b.includes((Ce.get(t) || "").toLowerCase()), bl = () => Math.max(2, Xr((N == null ? void 0 : N.clientWidth) || 0).n), xd = (t) => {
    const e = mt(t);
    return e.sections.map((a, o) => a && (e.parts || [])[o]).filter(Boolean);
  }, xf = (t) => xd(t).slice(0, Zr(t) - 1);
  function Md(t) {
    const e = se().tiles;
    if (e) return e.filter((o) => k[o] || ps(o));
    if (!fs) {
      const o = (s) => {
        var c;
        return (((c = k[s]) == null ? void 0 : c.state) === "on" ? 1e6 : 0) + (Hr[s] || 0);
      };
      fs = {
        lights: zt.rooms.flatMap((s) => s.lights).filter((s) => {
          var c;
          return gl(s) && ((c = k[s]) == null ? void 0 : c.state) !== "unavailable";
        }).sort((s, c) => o(c) - o(s) || yt(s).localeCompare(yt(c))),
        climates: zt.rooms.flatMap((s) => s.actions.filter((c) => c.startsWith("climate.")))
      };
    }
    const a = fs.climates.filter((o) => k[o]).slice(0, t > 3 ? 2 : 1);
    return [...fs.lights.filter((o) => k[o]).slice(0, Math.max(0, t - a.length)), ...a];
  }
  const vl = () => {
    var t;
    return ((t = Mt.home) == null ? void 0 : t.welcome) ?? !0;
  }, Mf = () => {
    var e, a;
    const t = (e = i()) == null ? void 0 : e.user;
    return (t == null ? void 0 : t.name) || ((a = Object.values(k).find((o) => {
      var s;
      return o.entity_id.startsWith("person.") && (t == null ? void 0 : t.id) && ((s = o.attributes) == null ? void 0 : s.user_id) === t.id;
    })) == null ? void 0 : a.attributes.friendly_name) || "";
  }, kd = () => {
    var a, o;
    const t = /* @__PURE__ */ new Date(), e = ((o = (a = i()) == null ? void 0 : a.locale) == null ? void 0 : o.language) || void 0;
    return t.toLocaleTimeString(e, { hour: "2-digit", minute: "2-digit" }) + "  " + t.toLocaleDateString(e, { weekday: "long", day: "numeric", month: "long" });
  };
  setInterval(() => {
    N == null || N.querySelectorAll("[data-wx-clock]").forEach((t) => {
      const e = kd();
      t.textContent !== e && (t.textContent = e);
    });
  }, 1e4);
  const kf = {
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
  function Sf() {
    var d, f;
    const t = bi(), e = t && k[t];
    if (!e) return "";
    const a = (d = e.attributes) == null ? void 0 : d.temperature, o = ((f = e.attributes) == null ? void 0 : f.temperature_unit) || "", s = _u(e.state, !1, e.state === "clear-night", "homewx");
    return '<span class="hcHomeWx"><button class="hcHomeWxIcon" type="button" data-hc-home-wx aria-label="Open the Weather page" title="Weather"><span class="wbWx ' + ("wb" + s.k[0].toUpperCase() + s.k.slice(1) + (s.night ? " wbNight" : "")) + '" aria-hidden="true">' + s.svg + '</span></button><span class="hcHomeWxWords">' + W(kf[e.state] || e.state) + "</span>" + (a != null ? '<span class="hcHomeWxTemp">' + W(Math.round(a) + o) + "</span>" : "") + "</span>";
  }
  function Sd() {
    const t = N == null ? void 0 : N.querySelector(".tfDashTitle"), e = N == null ? void 0 : N.querySelector(".tfDashBarRow > *");
    if (!w || !t || !e) return;
    t.style.setProperty("--sums-end", Math.max(0, Math.round(t.getBoundingClientRect().right - e.getBoundingClientRect().right)) + "px");
    const a = t.querySelector(".hcHomeClock");
    a && t.style.setProperty("--wx-above", Math.round(t.getBoundingClientRect().bottom - a.getBoundingClientRect().top + 8) + "px");
  }
  const _f = () => {
    const t = (/* @__PURE__ */ new Date()).getHours(), e = Mf();
    return (t >= 5 && t < 12 ? "Good morning" : t >= 12 && t < 18 ? "Good afternoon" : "Good evening") + (e ? ", " + e : "");
  }, _d = (t, e, a, o) => (s) => '<section class="card tfCard tfDashCard ' + t + '" data-tf data-k="' + e + '" aria-label="' + a + '">' + (o ? '<div class="activityHeader">' + (e === "favs" ? '<button class="activityTitle tfTitleBtn" type="button" data-more="favourites" aria-label="Favourites. More info">' + a + "</button>" : '<div class="activityTitle">' + a + "</div>") + "</div>" : "") + '<div class="activityRows">' + s + "</div></section>";
  function Cf(t, e) {
    var d, f;
    t.dash = !0;
    const a = W(((f = (d = i()) == null ? void 0 : d.config) == null ? void 0 : f.location_name) || "Home");
    t.push({ key: "dash:title", html: '<h1 class="settingsTitle tfDashTitle" data-tf data-k="dash:title">' + ((w ? vl() : se().welcome) ? '<span class="tfGreeting">' + W(_f()) + "</span>" : "") + (w ? '<span class="hcTitleLine"><span>' + a + '</span><span class="hcHomeClock" data-wx-clock>' + W(kd()) + "</span></span>" + Sf() : a) + "</h1>" }), e.length && t.push({ key: "sums", wrap: (h) => '<div class="tfDashBarRow" data-tf data-k="sums">' + _d("tfDash-bar", "sums-bar", "Summaries", !1)(h).replace(" data-tf", "") + "</div>", tiles: e.map((h) => ({ key: "sum:" + h.key, html: cf(h) })) }), !w && uo().length && t.push({ key: "areas", html: yr(0) });
    const o = af();
    if (o.length && t.push({ key: "favs", wrap: _d("tfDash-favs", "favs", "Favourites", gs()), tiles: o.map((h) => ({ key: "fav:" + h, html: ll(h, { area: !0 }) })) }), w)
      return md(), Wd() && t.push({ key: "dash:energy", html: fl() }), ml = bl(), Md(0).forEach((h) => t.push({
        key: "dash:tile:" + h,
        wrap: (y) => '<div class="tfDashTiles" data-tf data-k="dash:tile:' + W(h) + '">' + y + "</div>",
        tiles: [{ key: h, html: hs(ps(h), h) }]
      })), t;
    const s = uf();
    t.push({ key: "dash:act", html: vr("dash:act", 0, "Activity", s.length ? s.map(gf) : ['<p class="tfDashNone">Nothing has changed in the last day.</p>'], "", null, "tfDashCard tfDash-act") }), t.push({ key: "dash:energy", html: fl() });
    const c = bl();
    return ml = c, Md(c >= 3 ? c : c * 2).forEach((h) => t.push({
      key: "dash:tile:" + h,
      wrap: (y) => '<div class="tfDashTiles" data-tf data-k="dash:tile:' + W(h) + '">' + y + "</div>",
      tiles: [{ key: h, html: We(h) ? hs(ps(h), h) : En(h, !1, xf(h)) }]
    })), hf(), md(), t;
  }
  const wi = 252, Xe = 16, Af = 200, Lf = Math.round(wi * 1.25), Tf = 56, Ja = Tf + Xe, Df = 3, Cd = {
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
  }, Ef = ["wx", "favs", "act", "energy", "avg"], Ad = ["XS", "S", "M", "L", "XL"], Ld = Ad.length, Bf = ["Narrow", "Wide", "Really wide"], Pf = { wx: 5, areas: 5, favs: 5, act: 5, energy: 4, avg: 4, aq: 4, pollen: 4, radar: 4, hourly: 4, sun: 4, moon: 4, uv: 4, humidity: 4, pressure: 4, wind: 4, visibility: 4 }, Td = (t) => !t.includes(".") || !k[t] || t.startsWith("light.") && V(t) ? Ld : Math.min(Ld, xd(t).length + 1), Zr = (t) => {
    const e = se().opts[t] || {}, a = Td(t), o = Number(e.h) || (e.tall ? 5 : Pf[t] || Dd);
    return Math.max(1, Math.min(a, o));
  }, Dd = 2, Rf = 90, Hf = 56, Qa = (t) => {
    var e;
    return Cd[t] || (t.startsWith("room:") ? ((e = Ye.find((a) => "room:" + a.id === t)) == null ? void 0 : e.name) || "Area" : yt(t));
  }, Of = 128;
  let La = !1, ne = null, Se = null, wl = !1, Kr = /* @__PURE__ */ new Map(), ms = 0, xr = 0;
  const Uo = ["title", "sums"], Ed = (t) => {
    const e = Math.max(1, Math.floor((t + Xe) / (Af + Xe)));
    return { n: e, w: Math.max(1, Math.min(Lf, Math.floor((t - (e - 1) * Xe) / e))) };
  }, mo = 8, Nf = 320, Bd = 32, If = 246, Xr = (t) => {
    const e = 2 * Math.max(1, Math.min(4, Math.floor((t + Bd) / (Nf + Bd))));
    return { n: e, w: Math.max(1, Math.min(If, Math.floor((t - (e - 1) * mo) / e))) };
  }, yl = (t) => t >= 3 ? 4 : t, xl = () => Xa(Ye), Ff = () => {
    var e;
    const t = new Set(((e = Mt.home) == null ? void 0 : e.areasOff) || []);
    return xl().filter((a) => !t.has(a.id)).map((a) => "room:" + a.id);
  };
  function Wf() {
    const t = Ff();
    return {
      cells: {},
      spans: { favs: 2 },
      hidden: Object.keys(Cd).filter((e) => {
        var a, o;
        return !["title", ...((a = Mt.home) == null ? void 0 : a.sums) === !1 ? [] : ["sums"], ...((o = Mt.home) == null ? void 0 : o.favs) === !1 ? [] : ["favs"], ...Gf() ? ["wx"] : [], ...Wd() ? ["energy"] : []].includes(e);
      }),
      opts: { favs: { h: 5 }, ...Object.fromEntries(t.map((e) => [e, { h: 5 }])) },
      tiles: t,
      known: ur,
      areasOff: []
    };
  }
  const se = () => w ? Wf() : Ml(), Ml = () => {
    let t = { cells: {}, spans: {}, hidden: [], opts: {}, ...Mt.dash || {} };
    t.sumsOff && (t = { ...t, hidden: [...t.hidden, "sums"] });
    const e = ur.filter((a) => !(t.known || []).includes(a) && !t.hidden.includes(a));
    return e.length ? { ...t, hidden: [...t.hidden, ...e] } : t;
  };
  function Jr(t) {
    w || (Mt = { ...Mt, dash: { ...t, known: ur } }, Ra());
  }
  function Qr() {
    const t = (e) => N.querySelector(e);
    return [
      ["title", t(".tfDashTitle"), "full"],
      ["sums", t(".tfDashBarRow"), "full"],
      ["wx", Co.wx, 2],
      ["areas", t(".tfAreas"), "areas"],
      ["favs", t(".tfDash-favs"), 2],
      ["act", t(".tfDash-act"), 2],
      ["energy", t(".tfDash-energy"), 2],
      ["avg", Co.avg, 2],
      ...ur.map((e) => [e, Co[e], el[e] || 1]),
      ...[...N.querySelectorAll(".tfDashTiles > [data-k]")].map((e) => [e.dataset.k, e, 1, !0])
    ].filter(([, e]) => e == null ? void 0 : e.isConnected).map(([e, a, o, s = !1]) => ({ key: e, el: a, span: o, tile: s }));
  }
  const Pd = (t, e, a) => {
    var s;
    if (t.span === "full") return e;
    if (t.span === "areas") {
      const c = w ? Xe : mo, d = 2 * a + c;
      t.el.style.setProperty("--area-open", d + "px");
      const f = Math.ceil((d + Math.max(0, uo().length - 1) * (Of + Xe) + c) / (a + c));
      return Math.max(Math.min(e, 2), Math.min(f, e - (((s = se().cells.areas) == null ? void 0 : s.col) || 0)));
    }
    const o = se().spans[t.key] ?? t.span;
    return Math.min(e, w ? o : yl(o));
  }, Rd = (t) => Zr(t.key), Hd = window.matchMedia("(max-width: 620px)"), qf = (t) => {
    const e = (t - 32 - 56) / 8, a = Math.ceil(uo().length / 8);
    return Math.max(1, Math.ceil((t * 982 / 1325 + 14 + a * e + (a - 1) * 8 + Xe) / Ja));
  };
  function Od(t, e, a = null) {
    const o = se().cells, s = t.every((f) => !o[f.key] || o[f.key].col + f.cols <= e), c = (f) => o[f.key] || { row: 1e9, col: 0 };
    return (() => {
      const f = /* @__PURE__ */ new Set(), h = /* @__PURE__ */ new Map(), y = (I, P, L, J) => {
        for (let rt = P; rt < P + J; rt++) for (let Q = I; Q < I + L; Q++) if (f.has(Q + "," + rt)) return !1;
        return !0;
      }, S = (I, P, L) => {
        for (let J = L; J < L + I.rows; J++) for (let rt = P; rt < P + I.cols; rt++) f.add(rt + "," + J);
        h.set(I.key, { col: P, row: L, cols: I.cols, rows: I.rows });
      }, M = (I, P, L) => {
        for (P = Math.max(0, Math.min(e - I.cols, P)), L = Math.max(0, L); !y(P, L, I.cols, I.rows); ) L++;
        S(I, P, L);
      }, C = (I) => {
        for (let P = 0; ; P++) for (let L = 0; L <= e - I.cols; L++) if (y(L, P, I.cols, I.rows)) {
          S(I, L, P);
          return;
        }
      };
      a && M(a, ne.col, ne.row);
      const A = t.filter((I) => I !== a), H = (I, P) => c(I).row - c(P).row || c(I).col - c(P).col;
      return s ? (A.filter((I) => o[I.key]).sort(H).forEach((I) => M(I, o[I.key].col, o[I.key].row)), A.filter((I) => !o[I.key]).forEach(C), h) : ([...A].sort(H).forEach(C), h);
    })();
  }
  function Vf(t, e) {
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
  function kl() {
    const t = se(), e = new Set(t.hidden), a = Qr().filter((d) => !Uo.includes(d.key));
    let o = Kr;
    if (!o.size) {
      const d = t.pegs || 4, f = a.filter((h) => !e.has(h.key));
      f.forEach((h) => {
        h.cols = Pd(h, d, wi), h.rows = Rd(h) ?? Dd;
      }), o = Od(f, d);
    }
    const s = (d) => !e.has(d.key) && o.get(d.key) || { row: 1e9, col: 0 };
    a.sort((d, f) => s(d).row - s(f).row || s(d).col - s(f).col);
    const c = (t.phone || []).map((d) => a.find((f) => f.key === d && !e.has(d))).filter(Boolean);
    return [...c, ...a.filter((d) => !c.includes(d))];
  }
  const jf = () => {
    const t = kl();
    t.forEach((e, a) => e.el.style.setProperty("--o", String(3 + a))), Sl([...Qr().filter((e) => Uo.includes(e.key)), ...t].map((e) => e.el));
  };
  function Sl(t) {
    if (ne) return;
    const e = r.activeElement;
    let a = null;
    for (const o of new Set(t.map((s) => {
      for (; s && s.parentElement !== N; ) s = s.parentElement;
      return s;
    }).filter(Boolean))) {
      const s = a ? a.nextSibling : N.querySelector(":scope > [data-tf]");
      if (o !== s)
        try {
          N.moveBefore ? N.moveBefore(o, s) : N.insertBefore(o, s);
        } catch {
          N.insertBefore(o, s);
        }
      a = o;
    }
    e && e !== r.activeElement && e.isConnected && e.focus({ preventScroll: !0 });
  }
  const Nn = (t, e) => Jr({ ...t, cells: e, pegs: Xr(N.clientWidth).n });
  function _l(t) {
    const e = N == null ? void 0 : N.querySelector('.tfAreas[data-k="areas"] .tfAreaGallery'), a = e == null ? void 0 : e.querySelector(".tfAreaPanel.active");
    if (!a || e.scrollWidth <= e.clientWidth) return;
    const o = e.getBoundingClientRect(), s = a.getBoundingClientRect(), c = s.right > o.right ? s.right - o.right : s.left < o.left ? s.left - o.left : 0;
    c && e.scrollBy({ left: c, behavior: t ? "smooth" : "auto" });
  }
  function ta() {
    var Q;
    if (requestAnimationFrame(() => _l(!1)), setTimeout(() => _l(!1), 360), !m || !N) return;
    const t = N.clientWidth, e = t < 2 * wi + Xe, a = u.classList.contains("tfDash");
    w && (La = !1), u.classList.toggle("tfOverview", w);
    const o = e ? { n: 2, w: Math.floor((t - Xe) / 2) } : Ed(t), s = e ? Xe : mo, { n: c, w: d } = e ? o : Xr(t);
    Oa.classList.add("tfPegs"), Oa.style.setProperty("--peg-n", o.n), Oa.style.setProperty("--peg-w", o.w + "px");
    const f = new Set(se().hidden);
    ur.forEach((R) => {
      var bt;
      return (bt = Co[R]) == null ? void 0 : bt.classList.toggle("tfNotAdded", f.has(R) && !(ne != null && ne.fromTray && ne.key === R));
    }), Xi(), u.classList.toggle("tfBoard", a), u.classList.toggle("tfEditing", a && La && !e);
    const h = l("dashEditNav");
    !a && Eo && $l(!1), h && w ? (h.hidden = !a, Eo || (h.classList.remove("active"), h.setAttribute("aria-pressed", "false"), h.setAttribute("aria-label", "Edit Home page"), h.title = "Edit", h.innerHTML = js)) : h && (h.hidden = !a || e, h.classList.toggle("active", La), h.setAttribute("aria-pressed", String(La)), h.setAttribute("aria-label", La ? "Done editing" : "Edit custom dashboard"), h.title = La ? "Done" : "Edit", h.innerHTML = La ? su : js);
    const y = a ? Qr() : [];
    if ((!a || !w) && N.querySelectorAll(":scope > :is(.hcFloor,.hcFloorBox)").forEach((R) => R.remove()), !a) {
      N.style.height = "", N.querySelectorAll(".tfBoardItem").forEach((R) => {
        R.classList.remove("tfBoardItem", "tfBoardHidden"), R.style.left = R.style.top = R.style.width = R.style.height = "";
      }), (Q = N.querySelector(".tfDash-act > .activityRows")) == null || Q.style.removeProperty("max-height"), Tl(!1), u.classList.contains("tfDash") && jf(), qe();
      return;
    }
    if (w) {
      Yf(y, t, e), Sd(), requestAnimationFrame(Sd);
      return;
    }
    N.style.setProperty("--peg-w", d + "px");
    const S = new Set(se().hidden), M = d + s;
    ne != null && ne.fromTray && S.delete(ne.key), y.forEach((R) => R.el.classList.toggle("tfBoardHidden", S.has(R.key)));
    const C = y.filter((R) => !S.has(R.key) && getComputedStyle(R.el).display !== "none");
    let A = 0;
    C.filter((R) => Uo.includes(R.key)).forEach((R) => {
      R.el.classList.add("tfBoardItem"), Object.assign(R.el.style, { width: t + "px", height: "", left: "0px", top: A + "px" });
      const bt = R.key === "sums" && R.el.querySelector(".tfDash-bar"), Lt = bt ? bt.querySelectorAll(".activityRow").length : 0;
      bt && (bt.style.maxWidth = "none");
      for (let Rt = 1; bt && Rt <= Lt && (bt.style.setProperty("--bar-cols", String(Math.ceil(Lt / Rt))), !(bt.offsetWidth <= t)); Rt++)
        ;
      bt && (bt.style.maxWidth = ""), A += R.el.offsetHeight + Xe;
    }), xr = A;
    const H = C.filter((R) => !Uo.includes(R.key));
    H.forEach((R) => {
      R.cols = Pd(R, c, d), R.el.classList.add("tfBoardItem"), R.el.style.width = (R.cols === c ? t : R.cols * d + (R.cols - 1) * s) + "px", R.el.style.height = "", R.rows = Rd(R) ?? Math.max(1, Math.ceil((R.el.offsetHeight + Xe - 6) / Ja)), R.key === "areas" && Hd.matches && (R.rows = qf(parseFloat(R.el.style.width)));
    });
    const I = ne && H.find((R) => R.key === ne.key), P = e && kl().map((R) => R.key), L = (R) => P.includes(R.key) ? P.indexOf(R.key) : -1, J = e ? Vf([...H].sort((R, bt) => L(R) - L(bt)), c) : Od(H, c, I);
    J.forEach((R) => Object.assign(R, { x: R.cols === c ? 0 : R.col * M, y: xr + R.row * Ja, w: R.cols === c ? t : R.cols * d + (R.cols - 1) * s, h: R.rows * Ja - Xe })), H.forEach((R) => {
      var Lt, Rt;
      const bt = J.get(R.key);
      R.el.style.height = bt.h + "px", R.el.dataset.rows = e && R.key === "wx" ? 5 : Zr(R.key), R.key === "areas" && R.el.querySelectorAll(".tfAreaPanel .tfRoomTile, .tfAreaStage>.tfRoomTile").forEach((pt) => {
        pt.dataset.rows = R.el.dataset.rows;
      }), R.el.toggleAttribute("data-narrow", !e && bt.cols === 1 && c > 1), R.el.dataset.cols = bt.cols, (We(R.key) || R.key === "areas") && (R.el.dataset.show = ((Lt = se().opts[R.key]) == null ? void 0 : Lt.show) || "callout"), We(R.key) && (R.el.dataset.status = ((Rt = se().opts[R.key]) == null ? void 0 : Rt.status) || "off"), R.el.classList.contains("tfDac") && R.el.style.setProperty("--tf-dac-pad", bt.h - Rf + "px"), !(R === I && !ne.fromTray) && (R.el.style.left = bt.x + "px", R.el.style.top = bt.y + "px");
    }), e || (Kr = J), Sl([...C.filter((R) => Uo.includes(R.key)), ...H.slice().sort((R, bt) => J.get(R.key).row - J.get(bt.key).row || J.get(R.key).col - J.get(bt.key).col)].map((R) => R.el)), [["favs", ".tfDash-favs"], ["act", ".tfDash-act"]].forEach(([R, bt]) => {
      const Lt = J.get(R), Rt = Lt && N.querySelector(bt), pt = Rt == null ? void 0 : Rt.querySelector(":scope > .activityRows"), Ct = Rt == null ? void 0 : Rt.querySelector(":scope > .activityHeader");
      if (!pt || !Ct) return;
      const Zt = pt.getBoundingClientRect().top - Rt.getBoundingClientRect().top, Xt = Lt.rows === 1 ? Lt.h : Math.floor(Lt.h - Zt - parseFloat(getComputedStyle(Rt).paddingBottom));
      pt.style.setProperty("--fill-gap", "8px"), pt.style.setProperty("--fill-row", Hf + "px"), pt.style.maxHeight = Xt + "px";
    }), ms = Math.max(0, ...[...J.values()].map((R) => R.row + R.rows));
    let rt = xr + ms * Ja - Xe;
    rt = Tl(La && !e, H, J, rt, c, d), N.style.height = rt + "px", requestAnimationFrame(() => u.classList.add("tfBoardReady")), y.forEach((R) => Ll.observe(R.el)), cp(), qe();
  }
  const Yo = { row: 337, nameGap: 16, sumsGap: 16, full: 1336, floorTop: 12, floorHead: 24, floorGap: 16 }, Nd = { s: { w: 252, h: 128, rows: 2 }, m: { w: 252, h: 200, rows: 3 }, l: { w: 252, h: 272, rows: 4 } }, Id = () => {
    var t;
    return Nd[(t = Mt.home) == null ? void 0 : t.areaSize] ? Mt.home.areaSize : "s";
  }, Cl = () => {
    var t;
    return ["rows", "columns", "bento"].includes((t = Mt.home) == null ? void 0 : t.areaLayout) ? Mt.home.areaLayout : "bento";
  }, Fd = () => {
    var t;
    return ((t = Mt.home) == null ? void 0 : t.cardsAs) === "rows" ? "rows" : "stacked";
  }, zf = { byFloor: !0, bentoBoxes: !0, bentoMixed: !1, favsTitle: !1 }, gs = () => w ? Zo("favsTitle") : Mt.favsTitle !== !1, Gf = () => {
    var t;
    return !!((t = Mt.home) != null && t.weather && bi());
  }, Wd = () => {
    var t;
    return !!((t = Mt.home) != null && t.energy && (fo != null && fo.length));
  }, Zo = (t) => {
    var e;
    return ((e = Mt.home) == null ? void 0 : e[t]) ?? zf[t];
  };
  function $f() {
    var s;
    const t = Object.values(((s = i()) == null ? void 0 : s.floors) || {}), e = new Set(t.map((c) => c.floor_id)), a = t.map((c) => ({ id: c.floor_id, name: c.name, rooms: Ye.filter((d) => d.floor === c.floor_id) })), o = Ye.filter((c) => !e.has(c.floor));
    return o.length && a.push({ id: "", name: t.length ? "Other areas" : "", rooms: o }), a;
  }
  const qd = (t) => t.classList.toggle("hcMore", t.scrollHeight - t.scrollTop - t.clientHeight > 1);
  let Re = null, Vd = [], yi = /* @__PURE__ */ new Map();
  function Al(t) {
    let e = N.querySelector(".hcHomeLand");
    if (!t) {
      e == null || e.remove();
      return;
    }
    e || (e = Object.assign(document.createElement("div"), { className: "tfBoardLand hcHomeLand" }), N.appendChild(e)), Object.assign(e.style, { left: t.x + "px", top: t.y + "px", width: t.w + "px", height: t.h + "px" });
  }
  function Uf(t) {
    if (!w || !Eo || t.button !== 0 || N.clientWidth < 2 * wi + Xe) return;
    const e = t.target.closest(".tfBoardItem"), a = e && Qr().find((f) => f.el === e);
    if (!a || Uo.includes(a.key) || We(a.key)) return;
    t.preventDefault();
    const o = N.getBoundingClientRect(), s = yi.get(a.key);
    Re = { key: a.key, el: e, on: !1, x0: t.clientX, y0: t.clientY, left: s.x, top: s.y, order: [...Vd] };
    const c = (f) => {
      const h = f.clientX - Re.x0, y = f.clientY - Re.y0;
      if (!Re.on && Math.hypot(h, y) < 5) return;
      Re.on || (Re.on = !0, e.classList.add("tfDragging"), Ze() || e.animate([{ scale: "1" }, { scale: "1.05" }, { scale: "1.02" }], { duration: 260, easing: "cubic-bezier(.2,1.35,.4,1)" })), Object.assign(e.style, { left: Re.left + h + "px", top: Re.top + y + "px" });
      const S = f.clientX - o.left, M = f.clientY - o.top + N.scrollTop;
      let C = null, A = 1 / 0;
      if (yi.forEach((L, J) => {
        if (J === a.key || !Re.order.includes(J)) return;
        const rt = Math.hypot(S - (L.x + L.w / 2), M - (L.y + L.h / 2));
        rt < A && (A = rt, C = { key: J, b: L });
      }), !C) return;
      const H = Re.order.filter((L) => L !== a.key), I = H.indexOf(C.key) + (S > C.b.x + C.b.w / 2 ? 1 : 0), P = [...H.slice(0, I), a.key, ...H.slice(I)];
      P.join() !== Re.order.join() ? (Re.order = P, ta()) : Al(yi.get(a.key));
    }, d = () => {
      removeEventListener("pointermove", c), removeEventListener("pointerup", d), removeEventListener("pointercancel", d);
      const f = Re;
      Re = null, e.classList.remove("tfDragging"), f.on && wa({ order: f.order }), ta(), f.on && !Ze() && setTimeout(() => Bc(e), 340);
    };
    addEventListener("pointermove", c), addEventListener("pointerup", d), addEventListener("pointercancel", d);
  }
  function Yf(t, e, a) {
    var Up;
    const o = new Set(se().hidden);
    t.forEach((vt) => vt.el.classList.toggle("tfBoardHidden", o.has(vt.key)));
    const s = t.filter((vt) => !o.has(vt.key) && getComputedStyle(vt.el).display !== "none"), c = Xe, d = a ? { w: Math.floor((e - c) / 2) } : Ed(e), f = Math.min(e, Yo.full);
    let h = 0;
    const y = _s();
    u.classList.toggle("hcSumsFit", Xd()), u.classList.toggle("hcFavStrip", y);
    const S = s.filter((vt) => Uo.includes(vt.key) || y && vt.key === "favs");
    S.sort((vt, Ft) => ["title", "sums", "favs"].indexOf(vt.key) - ["title", "sums", "favs"].indexOf(Ft.key)), S.forEach((vt) => {
      vt.el.classList.add("tfBoardItem"), vt.el.toggleAttribute("data-narrow", !1), Object.assign(vt.el.style, { width: (vt.key === "title" ? e : f) + "px", height: "", left: "0px", top: h + "px" });
      const Ft = vt.key !== "title" && (vt.el.querySelector(".tfDash-bar>.activityRows") || vt.key === "favs" && vt.el.querySelector(":scope>.activityRows")), Ve = Ft ? Ft.children.length : 0;
      if (Ft && (Ft.classList.remove("hcBarRows"), !a && Ft.scrollWidth > Ft.clientWidth + 1))
        for (let Jt = 2; Jt <= Ve && (Ft.classList.add("hcBarRows"), Ft.style.setProperty("--bar-cols", String(Math.ceil(Ve / Jt))), !(Ft.scrollWidth <= Ft.clientWidth + 1)); Jt++)
          ;
      h += vt.el.offsetHeight + (vt.key === "title" ? Yo.nameGap : Yo.sumsGap);
    });
    const M = ["favs", "wx", "energy"], C = (Re == null ? void 0 : Re.order) || ((Up = Mt.home) == null ? void 0 : Up.order), A = C ? [...C.filter((vt) => M.includes(vt)), ...M.filter((vt) => !C.includes(vt))] : M;
    Vd = A;
    const H = s.filter((vt) => M.includes(vt.key) && !(y && vt.key === "favs")).sort((vt, Ft) => A.indexOf(vt.key) - A.indexOf(Ft.key));
    yi = /* @__PURE__ */ new Map();
    const I = (vt, Ft) => {
      if (yi.set(vt.key, Ft), Object.assign(vt.el.style, { width: Ft.w + "px", height: Ft.h + "px" }), Re != null && Re.on && Re.key === vt.key) {
        Al(Ft);
        return;
      }
      Object.assign(vt.el.style, { left: Ft.x + "px", top: Ft.y + "px" });
    }, P = a ? e : 2 * d.w + c, L = Yo.row, J = Fd() === "stacked" && !a && H.length > 0;
    let rt = 0, Q = 0, R = h;
    H.forEach((vt) => {
      vt.el.classList.add("tfBoardItem"), vt.el.dataset.rows = 5, vt.el.dataset.cols = 2, vt.el.toggleAttribute("data-narrow", !1), !J && rt && rt + P > e && (h += Q + c, rt = 0, Q = 0);
      let Ft = L;
      if ((a || vt.key === "favs") && (Object.assign(vt.el.style, { width: P + "px", height: "" }), Ft = vt.el.offsetHeight), J) {
        I(vt, { x: 0, y: R, w: P, h: Ft }), R += Ft + c;
        return;
      }
      I(vt, { x: rt, y: h, w: P, h: Ft }), rt += P + c, Q = Math.max(Q, Ft);
    }), H.length && !J && (h += Q + c);
    const bt = J ? P + c : 0, Lt = J ? e - P - c : e, Rt = a ? "l" : Id(), pt = Nd[Rt], Ct = Cl(), Zt = Zo("byFloor"), Xt = d.w, fe = pt.h, be = a ? 2 : Math.max(1, Math.floor((Lt + c) / (Xt + c))), Kt = new Map(s.filter((vt) => We(vt.key)).map((vt) => [vt.key, vt])), Je = (Zt ? $f() : [{ id: "", name: "", icon: "", rooms: Ye }]).map((vt) => ({ ...vt, cards: vt.rooms.map((Ft) => Kt.get("room:" + Ft.id)).filter(Boolean) })).filter((vt) => vt.cards.length), aa = Ct === "bento", qa = aa && Zo("bentoMixed"), me = aa && Zt && Zo("bentoBoxes"), we = Ct === "columns" && Zt && !a, la = 12, Di = (vt) => vt.name ? Yo.floorHead + Yo.floorGap : 0, Ei = (vt, Ft, Ve) => {
      const Jt = /* @__PURE__ */ new Set(), he = [];
      vt.cards.forEach((te, Ro) => {
        const Sr = qa && Ro === 0 && Ft >= 2 && vt.cards.length > 1, ca = Sr ? 2 : 1, ar = Sr && !a ? 2 : 1;
        te.el.classList.add("tfBoardItem"), te.el.dataset.cols = ca, te.el.toggleAttribute("data-narrow", !1), te.el.dataset.show = Gl(), te.el.dataset.status = Jd();
        for (let cn = 0; ; cn++) {
          const dn = [...Array(Math.max(0, Ft - ca + 1)).keys()].find((Bi) => [...Array(ca).keys()].every((yo) => [...Array(ar).keys()].every((Bs) => !Jt.has(cn + Bs + "," + (Bi + yo)))));
          if (dn != null) {
            [...Array(ca).keys()].forEach((Bi) => [...Array(ar).keys()].forEach((yo) => Jt.add(cn + yo + "," + (dn + Bi)))), he.push({ it: te, r: cn, c: dn, sc: ca, sr: ar });
            break;
          }
        }
      });
      const ue = Math.max(0, ...he.map((te) => te.r + te.sr));
      aa && !a && he.forEach((te) => {
        for (; te.r + te.sr < ue && !Jt.has(te.r + te.sr + "," + te.c) && te.sc === 1; )
          Jt.add(te.r + te.sr + "," + te.c), te.sr++;
      }), he.forEach((te) => {
        te.it.el.dataset.rows = Math.min(5, te.sr * pt.rows), Object.assign(te.it.el.style, { width: te.sc * Ve + (te.sc - 1) * c + "px", height: te.sr * fe + (te.sr - 1) * c + "px" });
      });
      const Qt = [...Array(ue)].map(() => fe), Le = [];
      let Va = Di(vt);
      return Qt.forEach((te, Ro) => {
        Le[Ro] = Va, Va += te + c;
      }), { h: Va - (ue ? c : 0), places: he.map((te) => ({ it: te.it, x: te.c * (Ve + c), y: Le[te.r], w: te.sc * Ve + (te.sc - 1) * c, h: Qt.slice(te.r, te.r + te.sr).reduce((Ro, Sr) => Ro + Sr, 0) + (te.sr - 1) * c })) };
    }, wc = new Map([...N.querySelectorAll(":scope > .hcFloor")].map((vt) => [vt.dataset.floor, vt])), yc = new Map([...N.querySelectorAll(":scope > .hcFloorBox")].map((vt) => [vt.dataset.floor, vt])), $p = [], u0 = (vt, Ft, Ve, Jt) => {
      if (!vt.name) return;
      let he = wc.get(vt.id);
      wc.delete(vt.id), he || (he = Object.assign(document.createElement("div"), { className: "hcFloor" }), he.dataset.floor = vt.id, N.appendChild(he)), he.dataset.sig !== vt.name && (he.dataset.sig = vt.name, he.innerHTML = '<h2 class="hcFloorName">' + W(vt.name) + "</h2>"), Object.assign(he.style, { left: Ft + "px", top: Ve + "px", width: Jt + "px" }), $p.push(he);
    }, f0 = (vt, Ft, Ve, Jt, he) => {
      let ue = yc.get(vt.id);
      yc.delete(vt.id), ue || (ue = Object.assign(document.createElement("div"), { className: "hcFloorBox" }), ue.dataset.floor = vt.id, ue.setAttribute("aria-hidden", "true"), N.prepend(ue)), Object.assign(ue.style, { left: Ft + "px", top: Ve + "px", width: Jt + "px", height: he + "px" });
    }, m0 = (vt) => parseFloat(getComputedStyle(vt.cards[0].el).paddingLeft) || 0, xc = (vt, Ft, Ve, Jt, he = 0) => {
      u0(vt, Ve + he, Jt, (Ft.w ?? e) - he), Ft.places.forEach((ue) => I(ue.it, { x: Ve + ue.x, y: Jt + ue.y, w: ue.w, h: ue.h }));
    };
    if (Je.length && H.length && !J && (h += Yo.floorTop), we) {
      let vt = 0, Ft = h;
      Je.forEach((Ve) => {
        const Jt = { ...Ei(Ve, 1, Xt), w: Xt };
        vt && vt + Xt > Lt && (h = Ft + c + Yo.floorTop, vt = 0), xc(Ve, Jt, bt + vt, h), Ft = Math.max(Ft, h + Jt.h), vt += Xt + c;
      }), h = Ft + c;
    } else if (me) {
      let vt = [{ x0: 0, x1: Lt, t: h }];
      const Ft = (Jt, he) => Math.max(...vt.filter((ue) => ue.x1 > Jt && ue.x0 < he).map((ue) => ue.t)), Ve = (Jt, he, ue) => {
        const Qt = [];
        vt.forEach((Le) => {
          Le.x1 <= Jt || Le.x0 >= he ? Qt.push(Le) : (Le.x0 < Jt && Qt.push({ x0: Le.x0, x1: Jt, t: Le.t }), Le.x1 > he && Qt.push({ x0: he, x1: Le.x1, t: Le.t }));
        }), Qt.push({ x0: Jt, x1: he, t: ue }), vt = Qt.sort((Le, Va) => Le.x0 - Va.x0);
      };
      Je.forEach((Jt) => {
        const he = Jt.cards.length + (qa && Jt.cards.length > 1 ? 3 : 0);
        let ue = a ? 2 : Math.min(be, Math.max(qa && Jt.cards.length > 1 ? 2 : 1, he <= 3 ? he : Math.ceil(he / 2)));
        for (; !a && ue > 1 && ue * Xt + (ue - 1) * c + 2 * la > Lt; ) ue--;
        let Qt = null;
        for (let ca = ue; ca >= (a ? ue : 1); ca--) {
          const ar = Math.min(Xt, Math.floor((Lt - 2 * la - (ca - 1) * c) / ca)), cn = { ...Ei(Jt, ca, ar), w: ca * ar + (ca - 1) * c }, dn = cn.w + 2 * la, Bi = cn.h + 2 * la;
          vt.map((yo) => yo.x0).filter((yo) => yo + dn <= Lt + 0.5).forEach((yo) => {
            const Bs = Ft(yo, yo + dn);
            (!Qt || Bs < Qt.t - 0.5) && (Qt = { cc: ca, inner: ar, bw: dn, h: Bi, t: Bs, x: yo });
          });
        }
        if (!Qt) {
          const ca = Math.min(Xt, Lt - 2 * la), ar = Ei(Jt, 1, ca);
          Qt = { cc: 1, inner: ca, bw: ca + 2 * la, h: ar.h + 2 * la, t: Ft(0, Lt), x: 0 };
        }
        const Le = { ...Ei(Jt, Qt.cc, Qt.inner), w: Qt.cc * Qt.inner + (Qt.cc - 1) * c }, Va = Qt.bw, te = Qt.h, Ro = Qt.x, Sr = Qt.t;
        f0(Jt, bt + Ro, Sr, Va, te), xc(Jt, Le, bt + Ro + la, Sr + la, m0(Jt)), Ve(Ro, Math.min(Lt, Ro + Va + c), Sr + te + c);
      }), h = Math.max(...vt.map((Jt) => Jt.t));
    } else {
      const vt = (Ft) => {
        var ue;
        if (!((ue = Mt.home) != null && ue.fitTogether) || a) return be;
        const Ve = J ? R - c - h : null, Jt = (Qt) => {
          const Le = Ft.cards.length + (qa && Ft.cards.length > 1 && Qt >= 2 ? 3 : 0), Va = Math.ceil(Le / Qt);
          return { holes: Va * Qt - Le, rows: Va, h: Di(Ft) + Va * fe + (Va - 1) * c, w: Qt * Xt + (Qt - 1) * c };
        }, he = (Qt) => Qt.holes === 0 || aa && Qt.holes === 1 && Qt.rows > 1;
        for (let Qt = 1; Qt <= be; Qt++) {
          const Le = Jt(Qt);
          if (he(Le) && Le.h <= (Ve ?? Le.w)) return Qt;
        }
        for (let Qt = 1; Qt <= be; Qt++) {
          const Le = Jt(Qt);
          if (Le.h <= (Ve ?? Le.w)) return Qt;
        }
        return be;
      };
      Je.forEach((Ft, Ve) => {
        Ve && (h += Yo.floorTop);
        const Jt = Ei(Ft, vt(Ft), Xt);
        xc(Ft, { ...Jt, w: Lt }, bt, h), h += Jt.h + c;
      });
    }
    J && (h = Math.max(h, R)), wc.forEach((vt) => vt.remove()), yc.forEach((vt) => vt.remove()), Re != null && Re.on || Al(null), N.style.height = Math.max(0, h - c) + "px", Sl([...S.map((vt) => vt.el), ...H.map((vt) => vt.el), ...$p, ...Je.flatMap((vt) => vt.cards.map((Ft) => Ft.el))]), Tl(!1), t.forEach((vt) => [...vt.el.children].forEach((Ft) => Ft.toggleAttribute("inert", Eo)));
    const Mc = N.querySelector(".tfDash-favs>.activityRows");
    Mc && (Mc.classList.toggle("hcFadeList", !y), qd(Mc)), requestAnimationFrame(() => u.classList.add("tfBoardReady")), t.forEach((vt) => Ll.observe(vt.el)), qe();
  }
  const bs = () => {
    wl || (wl = !0, requestAnimationFrame(() => {
      wl = !1, ta();
    }));
  }, Ll = new ResizeObserver(() => {
    ne || bs();
  });
  function Zf(t, e, a) {
    const o = a + mo, s = t * a + (t - 1) * mo, c = e * Ja - Xe, d = Xe / 2, f = mo / 2, h = o / Math.max(1, Math.round(o / (Ja / 4))), y = Ja / 4, S = 6;
    let M = "";
    for (let C = 0; C <= t; C++) for (let A = 0; A <= e; A++) {
      const H = C * o - f, I = A * Ja - d;
      M += "M" + (H - S) + " " + I + "H" + (H + S) + "M" + H + " " + (I - S) + "V" + (I + S);
    }
    return '<svg width="' + s + '" height="' + c + '" viewBox="0 0 ' + s + " " + c + '"><defs><pattern id="tfGridDots" patternUnits="userSpaceOnUse" x="' + -f + '" y="' + -d + '" width="' + h.toFixed(3) + '" height="' + y + '"><circle cx="0" cy="0" r="1.4"></circle><circle cx="' + h.toFixed(3) + '" cy="0" r="1.4"></circle><circle cx="0" cy="' + y + '" r="1.4"></circle><circle cx="' + h.toFixed(3) + '" cy="' + y + '" r="1.4"></circle></pattern></defs><rect class="tfGridDots" x="' + -f + '" y="' + -d + '" width="' + (s + mo) + '" height="' + (c + Xe) + '" fill="url(#tfGridDots)"></rect><path class="tfGridCross" d="' + M + '"></path></svg>';
  }
  function Tl(t, e = [], a = /* @__PURE__ */ new Map(), o = 0, s = 1, c = wi) {
    N.querySelectorAll(".tfEditChips").forEach((S) => {
      (!t || !S.closest(".tfBoardItem")) && S.remove();
    }), N.querySelectorAll(".tfFavHides").forEach((S) => S.remove()), N.querySelectorAll(".tfBoardItem").forEach((S) => [...S.children].forEach((M) => {
      M.classList.contains("tfEditChips") || M.toggleAttribute("inert", t);
    }));
    let d = N.querySelector(".tfBoardCells"), f = N.querySelector(".tfBoardLand");
    if (!t)
      return d == null || d.remove(), f == null || f.remove(), Ko(), o;
    const h = ms + Df;
    if (d || (d = Object.assign(document.createElement("div"), { className: "tfBoardCells" }), d.setAttribute("aria-hidden", "true"), N.prepend(d)), d.style.top = xr + "px", d.dataset.size !== s + "x" + h + "x" + c && (d.dataset.size = s + "x" + h + "x" + c, d.innerHTML = Zf(s, h, c)), o = Math.max(o, xr + h * Ja - Xe), e.forEach((S) => {
      const M = S.el;
      !M || M.querySelector(":scope > .tfEditChips") || M.insertAdjacentHTML("beforeend", '<div class="tfEditChips"><span class="tfEditGrip" aria-hidden="true">' + Ii + '</span><button class="tfEditChip" type="button" data-board-more="' + W(S.key) + '" aria-label="' + W(Qa(S.key)) + ' options" aria-haspopup="menu">' + bb + "</button></div>");
    }), ne && a.has(ne.key)) {
      f || (f = Object.assign(document.createElement("div"), { className: "tfBoardLand" }), N.appendChild(f));
      const S = a.get(ne.key);
      Object.assign(f.style, { left: S.x + "px", top: S.y + "px", width: S.w + "px", height: S.h + "px" });
    } else f == null || f.remove();
    const y = N.querySelector(".tfDash-favs.tfBoardItem:not(.tfBoardHidden)");
    if (y) {
      const S = y.getBoundingClientRect();
      y.insertAdjacentHTML("beforeend", '<div class="tfFavHides">' + [...y.querySelectorAll('[data-k^="fav:"]')].map((M) => {
        const C = M.getBoundingClientRect(), A = M.dataset.k.slice(4);
        return '<button class="tfFavHide" type="button" data-fav-hide="' + W(A) + '" aria-label="Hide ' + W(yt(A)) + ' from the dashboard" style="left:' + Math.round(C.right - S.left - 42) + "px;top:" + Math.round(C.top - S.top + (C.height - 32) / 2) + 'px">' + iu + "</button>";
      }).join("") + "</div>");
    }
    return o;
  }
  let Dl = "";
  function El(t) {
    La = t, t || (ne = null, Xo = Jo = !1, Ko()), ta(), t ? (Dl = JSON.stringify(Mt), Fn(Yt, "Edit custom dashboard", null)) : Dl && JSON.stringify(Mt) !== Dl && Ta("Changes saved");
  }
  function vs(t, e) {
    var be, Kt, le, Je, aa, qa;
    Ko();
    const a = Kr.get(t), { n: o } = Xr(N.clientWidth), s = se(), c = s.spans[t] ?? (We(t) ? 1 : 2);
    if (!a) return;
    const d = a.cols >= o, f = (me, we, la) => '<button type="button" role="menuitem" data-board-act="' + me + '"' + (la ? " disabled" : "") + ">" + we + "</button>", h = Object.assign(document.createElement("div"), { className: "tfBoardMenu" });
    h.setAttribute("role", "menu"), h.setAttribute("aria-label", Qa(t) + " options");
    const y = N.querySelector('.tfDashTiles > [data-k="' + CSS.escape(t) + '"]'), S = Td(t), M = Zr(t), C = '<div class="tfHeight" role="group" aria-label="Height"><span class="tfHeightLabel" aria-hidden="true">Height</span><div class="tfHeightTabs">' + Ad.map((me, we) => '<button type="button" role="menuitemradio" aria-checked="' + (we + 1 === M) + '" aria-label="' + me + ", " + (we + 1) + (we ? " rows" : " row") + '" data-board-act="h:' + (we + 1) + '"' + (we < S ? "" : " disabled") + ">" + me + "</button>").join("") + "</div></div>", A = Ef.includes(t) || We(t) ? '<div class="tfHeight tfWidth" role="group" aria-label="Width"><span class="tfHeightLabel" aria-hidden="true">Width</span><div class="tfHeightTabs">' + Bf.map((me, we) => '<button type="button" role="menuitemradio" aria-checked="' + (we + 1 === c) + '" aria-label="' + me + ", " + yl(we + 1) + (we ? " columns" : " column") + '" data-board-act="w:' + (we + 1) + '"' + (yl(we + 1) <= o ? "" : " disabled") + ">" + me + "</button>").join("") + "</div></div>" : "", H = t === "radar" ? '<div class="tfHeight tfSource" role="group" aria-label="Source"><span class="tfHeightLabel" aria-hidden="true">Source</span><div class="tfSourceList">' + al().map(([me, we]) => '<button type="button" role="menuitemradio" aria-checked="' + (me === ii()) + '" data-board-act="src:' + W(me) + '">' + W(we) + "</button>").join("") + "</div></div>" : "", I = We(t) || t === "areas" && M > 1 ? ((be = s.opts[t]) == null ? void 0 : be.show) || "callout" : null, P = I ? '<div class="tfHeight tfWidth tfShow" role="group" aria-label="Show"><span class="tfHeightLabel" aria-hidden="true">Show</span><div class="tfHeightTabs">' + [["callout", "Callout"], ["devices", "Devices"]].map(([me, we]) => '<button type="button" role="menuitemradio" aria-checked="' + (me === I) + '" data-board-act="show:' + me + '">' + we + "</button>").join("") + "</div></div>" : "", L = I === "devices" && We(t) ? ((Kt = s.opts[t]) == null ? void 0 : Kt.status) || "off" : null, J = L ? '<div class="tfHeight tfWidth tfShow" role="group" aria-label="Status"><span class="tfHeightLabel" aria-hidden="true">Status</span><div class="tfHeightTabs">' + [["off", "Off"], ["on", "On"]].map(([me, we]) => '<button type="button" role="menuitemradio" aria-checked="' + (me === L) + '" data-board-act="status:' + me + '">' + we + "</button>").join("") + "</div></div>" : "", rt = I === "callout" && We(t) ? ps(t) : null, Q = rt && ((le = Mt.areaMain) == null ? void 0 : le[rt.id]), R = rt ? '<div class="tfHeight tfWidth" role="group" aria-label="Callout"><span class="tfHeightLabel" aria-hidden="true">Callout</span><select class="settingsSelect tfCalloutPick" aria-label="' + W(rt.name) + ' callout" data-callout-area="' + W(rt.id) + '"><option value="">Automatic</option>' + Fa(rt).map((me) => '<option value="' + W(me) + '"' + (me === Q ? " selected" : "") + ">" + W(Bn(rt, me) + " · " + Fe(me)) + "</option>").join("") + "</select></div>" : "";
    h.innerHTML = C + A + P + R + J + H + (t === "energy" ? f("graph", (((Je = s.opts.energy) == null ? void 0 : Je.graph) || "above") === "above" ? "Graph below" : "Graph above") : "") + f("left", "Move left", d || a.col === 0) + f("right", "Move right", d || a.col + a.cols >= o) + f("up", "Move up", a.row <= 0) + f("down", "Move down") + (y ? f("remove", "Remove") : f("hide", "Hide")), N.appendChild(h), (aa = h.querySelector("[data-callout-area]")) == null || aa.addEventListener("change", (me) => {
      var Di;
      const we = me.target, la = { ...Mt.areaMain || {} };
      we.value ? la[we.dataset.calloutArea] = we.value : delete la[we.dataset.calloutArea], Mt = { ...Mt, areaMain: la }, Ra(), He(), ta(), vs(t, e), (Di = Se == null ? void 0 : Se.menu.querySelector("[data-callout-area]")) == null || Di.focus();
    });
    const bt = N.getBoundingClientRect(), Lt = Yt.classList.contains("open") && !go, Rt = h.offsetWidth, pt = 8, Ct = Lt ? Math.min(N.clientWidth, Yt.getBoundingClientRect().left - bt.left - pt) : N.clientWidth, Zt = a.x + a.w + pt + Rt <= Ct, Xt = a.x - pt - Rt >= 0, fe = Zt ? a.x + a.w + pt : Xt ? a.x - pt - Rt : Math.min(a.x + a.w - Rt, Ct - Rt);
    Object.assign(h.style, { left: Math.max(0, fe) + "px", top: (Zt || Xt ? a.y : a.y + a.h + pt) + "px" }), Se = { key: t, menu: h, opener: e }, (qa = h.querySelector("button:not([disabled])")) == null || qa.focus();
  }
  function Ko(t) {
    if (!Se) return;
    const { menu: e, opener: a } = Se;
    Se = null, e.remove(), t && (a == null || a.focus());
  }
  const tn = () => Object.fromEntries([...Kr].map(([t, e]) => [t, { col: e.col, row: e.row }]));
  function Kf(t, e) {
    var y, S, M, C;
    if (e === "remove") {
      Ko(), Xf(t);
      return;
    }
    const a = Mt, o = se(), s = tn(), c = s[t] || { col: 0, row: 0 };
    e.startsWith("w:") && (o.spans = { ...o.spans, [t]: e === "w:full" ? "full" : Number(e.slice(2)) }), e.startsWith("h:") && (o.opts = { ...o.opts, [t]: { ...o.opts[t] || {}, h: Number(e.slice(2)), tall: void 0 } }), e.startsWith("status:") && (o.opts = { ...o.opts, [t]: { ...o.opts[t] || {}, status: e.slice(7) } }), e.startsWith("show:") && (o.opts = { ...o.opts, [t]: { ...o.opts[t] || {}, show: e.slice(5) } }), e.startsWith("src:") && (o.opts = { ...o.opts, radar: { ...o.opts.radar || {}, source: e.slice(4) } }), e === "graph" && (o.opts = { ...o.opts, energy: { ...o.opts.energy || {}, graph: (((y = o.opts.energy) == null ? void 0 : y.graph) || "above") === "above" ? "below" : "above" } }), e === "left" && (s[t] = { ...c, col: c.col - 1 }), e === "right" && (s[t] = { ...c, col: c.col + 1 }), e === "up" && (s[t] = { ...c, row: c.row - 1 }), e === "down" && (s[t] = { ...c, row: c.row + 1 }), e === "hide" && (o.hidden = [.../* @__PURE__ */ new Set([...o.hidden, t])]), ["left", "right", "up", "down"].includes(e) && (ne = { key: t, col: s[t].col, row: s[t].row }), Nn(o, s), ne && (ta(), ne = null, Nn(se(), tn()));
    const d = /^([hw]|show|status|src):/.test(e) || e === "graph", f = Se == null ? void 0 : Se.opener, h = d && !Ze() && (Se == null ? void 0 : Se.menu.querySelector('[data-board-act="' + CSS.escape(e) + '"]'));
    if (h) {
      const A = Se;
      h.parentElement.querySelectorAll("[aria-checked]").forEach((H) => H.setAttribute("aria-checked", String(H === h))), setTimeout(() => {
        var H;
        Se === A && (vs(t, f), (H = Se == null ? void 0 : Se.menu.querySelector('[data-board-act="' + CSS.escape(e) + '"]')) == null || H.focus());
      }, je.tabs.dur);
    } else Ko();
    e === "graph" && (Ha.delete("dash:energy"), He()), e.startsWith("src:") && ((S = Ie == null ? void 0 : Ie.get("radar")) == null || S.refresh(), Ne == null || Ne.refresh()), e.startsWith("h:") && t.includes(".") && He(), ta(), d && !h ? (vs(t, f), (M = Se == null ? void 0 : Se.menu.querySelector('[data-board-act="' + CSS.escape(e) + '"]')) == null || M.focus()) : d || (e !== "hide" ? (C = N.querySelector('[data-board-more="' + CSS.escape(t) + '"]')) == null || C.focus() : Ta(Qa(t) + " hidden", Ss(a)));
  }
  const jd = (t) => {
    var e;
    return ur.includes(t) && !(((e = Mt.dash) == null ? void 0 : e.cells) || {})[t] ? " added" : " put back";
  };
  function Bl(t) {
    const e = se(), a = Qa(t) + jd(t);
    Jr({ ...e, hidden: e.hidden.filter((o) => o !== t) }), ta(), Ta(a);
  }
  const ws = () => se().tiles || [...N.querySelectorAll(".tfDashTiles > [data-k]")].map((t) => t.dataset.k).filter((t) => !se().hidden.includes(t));
  function zd(t, e) {
    const a = se();
    Nn({ ...a, tiles: t, hidden: a.hidden.filter((o) => !o.includes(".")) }, e), He(), qe();
  }
  const Gd = (t) => {
    zd([...ws().filter((e) => e !== t), t], tn()), Ta(Qa(t) + " added"), em(t);
  }, Xf = (t) => {
    const e = Mt, a = tn();
    delete a[t], zd(ws().filter((o) => o !== t), a), Ta(Qa(t) + " removed", Ss(e));
  };
  let Pl = 0;
  function Ta(t, e = null, a = null) {
    var f;
    const o = l("toast");
    if (!o) return;
    if (R1(o, t), e) {
      const h = Object.assign(document.createElement("button"), { type: "button", className: "toastAction", textContent: "Undo" });
      h.addEventListener("click", () => {
        clearTimeout(Pl), o.classList.remove("show", "withAction"), e();
      }), o.appendChild(h);
    }
    const s = u.getBoundingClientRect(), c = (f = r.querySelector(".bottomNav")) == null ? void 0 : f.getBoundingClientRect(), d = Yt.classList.contains("open") && !go ? Math.min(s.right, Yt.getBoundingClientRect().left) : s.right;
    o.style.left = (s.left + d) / 2 + "px", o.style.bottom = (c != null && c.height ? window.innerHeight - c.top + 12 : 26) + "px", o.classList.add("tfToast", "show"), o.classList.toggle("withAction", !!e), H1(o), clearTimeout(Pl), Pl = setTimeout(() => o.classList.remove("show", "withAction"), a ?? (e ? 5e3 : je.confirm.stay));
  }
  const Jf = 700, Qf = 1e3, Da = Object.assign(document.createElement("div"), { className: "tfTooltip", hidden: !0 });
  Da.setAttribute("role", "tooltip"), Da.setAttribute("aria-hidden", "true"), u.appendChild(Da);
  let xi = null, Mi = 0, en = 0, $d = -1 / 0;
  const Rl = (t) => {
    if (t.nodeType !== 1) return !1;
    const e = getComputedStyle(t);
    return e.textOverflow === "ellipsis" && t.scrollWidth > t.clientWidth + 1 || e.webkitLineClamp !== "none" && t.scrollHeight > t.clientHeight + 1;
  }, tm = (t) => {
    for (let e = t; e && e !== u; e = e.parentElement) if (Rl(e)) return e;
    return null;
  };
  function ys(t, e) {
    clearTimeout(Mi), clearTimeout(en);
    const a = () => {
      if (!t.isConnected) return;
      xi = t, Da.textContent = e, Da.hidden = !1;
      const o = t.getBoundingClientRect(), s = Da.getBoundingClientRect(), c = o.top - s.height - 8 >= 8 ? o.top - s.height - 8 : o.bottom + 8;
      Da.style.left = Math.max(8, Math.min(window.innerWidth - s.width - 8, o.left + o.width / 2 - s.width / 2)) + "px", Da.style.top = c + "px";
    };
    !Da.hidden || performance.now() - $d < Qf ? a() : Mi = setTimeout(a, Jf);
  }
  function xs() {
    clearTimeout(Mi), clearTimeout(en), Da.hidden || ($d = performance.now()), Da.hidden = !0, xi = null;
  }
  r.addEventListener("pointerover", (t) => {
    var o, s;
    if (t.pointerType === "touch") return;
    if (Da.contains(t.target)) {
      clearTimeout(en);
      return;
    }
    const e = (s = (o = t.target).closest) == null ? void 0 : s.call(o, ".tfAreaPick");
    if (e) {
      e !== xi ? ys(e, e.getAttribute("aria-label")) : clearTimeout(en);
      return;
    }
    const a = tm(t.target);
    if (a && ae.names === "scroll" && a.matches(Ms)) {
      Hl(a);
      return;
    }
    if (a) {
      a !== xi ? ys(a, a.textContent.trim()) : clearTimeout(en);
      return;
    }
    clearTimeout(Mi), clearTimeout(en), en = setTimeout(xs, 120);
  }), r.addEventListener("focusin", (t) => {
    var o;
    const e = t.target;
    if (!((o = e.matches) != null && o.call(e, ":focus-visible"))) return;
    if (e.classList.contains("tfAreaPick")) {
      ys(e, e.getAttribute("aria-label"));
      return;
    }
    let a = [e, ...e.querySelectorAll("*")].filter(Rl);
    ae.names === "scroll" && (a.filter((s) => s.matches(Ms)).forEach(Hl), a = a.filter((s) => !s.matches(Ms))), a.length && ys(e, a.map((s) => s.textContent.trim()).join(" · "));
  }), r.addEventListener("focusout", (t) => {
    t.target === xi && xs();
  }), r.addEventListener("keydown", (t) => {
    t.key === "Escape" && !Da.hidden && (t.stopPropagation(), xs());
  }, !0), window.addEventListener("scroll", () => {
    (!Da.hidden || Mi) && xs();
  }, { capture: !0, passive: !0 });
  const Ms = ".activityRowName,.activityRowMeta", ks = /* @__PURE__ */ new WeakSet();
  function Hl(t) {
    var a;
    if (ae.names !== "scroll" || ks.has(t) || t.closest("[inert]") || (a = window.matchMedia) != null && a.call(window, "(prefers-reduced-motion: reduce)").matches) return;
    ks.add(t);
    const e = () => Promise.all([t.closest(".hcAreaPanel"), t.closest(".panelExpanded")].filter(Boolean).flatMap((o) => o.getAnimations()).map((o) => o.finished.catch(() => {
    })));
    setTimeout(async () => {
      await e();
      const o = t.isConnected && !t.closest("[inert]") ? t.scrollWidth - t.clientWidth : 0;
      if (o < 2) {
        ks.delete(t);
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
        t.style.textOverflow = "", ks.delete(t);
      };
    }, 600);
  }
  const Ud = new IntersectionObserver((t) => t.forEach((e) => {
    e.isIntersecting && !e.target.closest("[inert]") && (Ud.unobserve(e.target), Hl(e.target));
  }), { threshold: 1 });
  let Ol = !1;
  new MutationObserver(() => {
    Ol || ae.names !== "scroll" || (Ol = !0, setTimeout(() => {
      Ol = !1, r.querySelectorAll(Ms).forEach((t) => {
        !t.dataset.glided && Rl(t) && (t.dataset.glided = "1", Ud.observe(t));
      });
    }, 300));
  }).observe(r, { childList: !0, subtree: !0 });
  const Ss = (t) => () => {
    Mt = t, Ra(), He(), ta(), qe();
  };
  function em(t) {
    const e = () => N.querySelector('.tfDashTiles > [data-k="' + CSS.escape(t) + '"]');
    setTimeout(() => {
      var d;
      const a = e();
      if (!a) return;
      const o = (d = window.matchMedia) == null ? void 0 : d.call(window, "(prefers-reduced-motion: reduce)").matches, s = a.getBoundingClientRect();
      (s.top < 0 || s.bottom > window.innerHeight) && a.scrollIntoView({ behavior: o ? "auto" : "smooth", block: "center" });
      const c = (f) => "0 0 0 4px color-mix(in srgb,var(--primary) " + f + "%,transparent),0 0 24px color-mix(in srgb,var(--primary) " + f + "%,transparent)";
      a.animate([{ boxShadow: c(55) }, { boxShadow: c(0) }], { duration: 1500, easing: o ? "steps(1, end)" : "ease-out" });
    }, am(t) ? 260 : 0);
  }
  function am(t) {
    const e = Kr.get(t);
    if (!e || !Yt.classList.contains("open") || go) return !1;
    const { n: a, w: o } = Xr(N.clientWidth), s = Yt.getBoundingClientRect().left - N.getBoundingClientRect().left, c = (h) => h * (o + mo) + e.cols * o + (e.cols - 1) * mo <= s;
    if (c(e.col)) return !1;
    const d = /* @__PURE__ */ new Set();
    Kr.forEach((h, y) => {
      if (y !== t) for (let S = h.row; S < h.row + h.rows; S++) for (let M = h.col; M < h.col + h.cols; M++) d.add(M + "," + S);
    });
    const f = (h, y) => {
      for (let S = y; S < y + e.rows; S++) for (let M = h; M < h + e.cols; M++) if (d.has(M + "," + S)) return !1;
      return !0;
    };
    for (let h = 0; h <= ms; h++) for (let y = 0; y + e.cols <= a && c(y); y++)
      if (f(y, h))
        return Nn(se(), { ...tn(), [t]: { col: y, row: h } }), ta(), !0;
    return !1;
  }
  const Yd = /^(light|switch|cover|climate|fan|lock|valve|media_player|humidifier|vacuum|scene|script|alarm_control_panel|water_heater|input_boolean)\./, Zd = [["page", "Page"], ["cards", "Cards"], ["areas", "Areas"], ["favs", "Favourites"]];
  let In = "page";
  const om = (t, e) => '<section class="hcRowsCard hcTrayList">' + t.map(([a, o]) => '<button class="hcRow hcConfigRow" type="button" ' + e + '="' + a + '"><span class="hcRowText"><span class="hcRowName">' + W(o) + '</span></span><span class="hcRowEnd">' + Zc + "</span></button>").join("") + "</section>", Fn = (t, e, a, o) => {
    t.classList.toggle("hcTrayIn", !!a), t.querySelector(".tfTrayHead .activityTitle").textContent = a ? o : e, t.querySelector(".tfTrayInner").scrollTop = 0;
  }, rm = '<button class="back hcTrayBack" type="button" data-tray-back aria-label="Back">' + Vc + "</button>", nm = (t) => t.matches('[data-tray="welcome"],[data-tray="phone"]') ? "page" : t.querySelector("[data-room-add]") ? "areas" : t.querySelector('[data-tray="favs"]') ? "favs" : "cards";
  function Nl(t = !1) {
    const e = Yt.querySelector(".tfTrayInner"), a = Yt.querySelector(".hcTrayTabs"), o = a.querySelector(".rubberIndicator");
    let s = !0;
    e.querySelectorAll(":scope>.tfTraySection").forEach((d) => {
      d.hidden = nm(d) !== In, d.classList.toggle("hcFirst", !d.hidden && s), d.hidden || (s = !1);
    }), a.querySelectorAll("[data-tray-tab]").forEach((d) => {
      const f = d.dataset.trayTab === In;
      d.classList.toggle("active", f), d.setAttribute("aria-selected", String(f));
    });
    const c = a.querySelector(".tab.active");
    c != null && c.offsetWidth && (o.style.transition = "none", t ? Fi(o, o.offsetLeft, o.offsetWidth, c.offsetLeft, c.offsetWidth) : (o.style.left = c.offsetLeft + "px", o.style.width = c.offsetWidth + "px"));
  }
  const Yt = Object.assign(document.createElement("aside"), { className: "tfEditTray" });
  Yt.setAttribute("aria-label", "Edit custom dashboard"), Yt.innerHTML = '<button class="tfTrayTuck" type="button" data-tray-tuck></button><div class="tfTrayInner"><div class="tfTrayHead"><div class="activityTitle">Edit custom dashboard</div><button class="pill" type="button" data-tray-done>Done</button></div><div class="tabs rubberTabs hcTrayTabs" role="tablist" aria-label="Edit custom dashboard"><div class="rubberIndicator" aria-hidden="true"></div>' + Zd.map(([t, e], a) => '<button class="tab segBtn' + (a ? "" : " active") + '" type="button" role="tab" aria-selected="' + !a + '" data-tray-tab="' + t + '">' + e + "</button>").join("") + '</div><section class="tfTraySection" data-tray="welcome"></section><section class="tfTraySection" data-tray="cards"></section><section class="tfTraySection" data-tray="weather"></section><section class="tfTraySection"><div class="sectionLabel">Tiles</div><p class="tfTrayNote">Remove a tile from its ⋯.</p><button class="pill tfTrayAdd hcAddBtn" type="button" data-tile-add aria-expanded="false">' + Vs + '<span>Add tile</span></button><div class="tfTrayPick" data-pick="tiles" hidden><input class="addInput" type="search" placeholder="Search devices" aria-label="Search devices" autocomplete="off" data-tile-search><ul class="tfTrayList" data-tray="tilepick"></ul></div></section><section class="tfTraySection"><div class="sectionLabel">Areas</div><p class="tfTrayNote">Which areas the Areas card shows. Drag to change their order, here and on Home.</p><button class="pill tfTrayAdd hcAddBtn" type="button" data-room-add aria-expanded="false">' + Vs + '<span>Add area</span></button><ul class="tfTrayList" data-tray="roompick" hidden></ul><ul class="tfTrayList hcHeList" data-tray="areas"></ul></section><section class="tfTraySection" data-tray="phone"></section><section class="tfTraySection"><div class="sectionLabel">Favourites</div><ul class="tfTrayList" data-tray="favs"></ul><button class="pill tfTrayAdd hcAddBtn" type="button" data-fav-add aria-expanded="false">' + Vs + '<span>Add favourite</span></button><div class="tfTrayPick" data-pick="favs" hidden><input class="addInput" type="search" placeholder="Search devices" aria-label="Search devices" autocomplete="off" data-fav-search><ul class="tfTrayList" data-tray="pick"></ul></div><div class="toggleRow tfTraySuggest" data-tray="favtitle"></div><div class="toggleRow tfTraySuggest" data-tray="suggest"></div></section></div>', u.appendChild(Yt);
  let go = !1, Xo = !1, Jo = !1, ki = !1, va = null, Qo = !1;
  const Il = {}, bo = (t, e) => {
    if (Il[t] === e) return;
    Il[t] = e;
    const a = Yt.querySelector('[data-tray="' + t + '"]');
    a.innerHTML = e, Ua(a);
  }, Fl = (t, e) => '<span class="tfTrayName"><span class="activityRowName">' + W(yt(t)) + '</span><span class="activityRowMeta">' + W(e) + "</span></span>", im = (t, e, a) => '<li class="tfTrayFav' + (e ? " off" : "") + '" data-tray-fav="' + W(t) + '"><span class="tfTrayGrip" aria-hidden="true">' + Ii + '</span><span class="tfIcon"' + ke(t, Ya(t)) + "></span>" + Fl(t, e ? "Hidden" + (Ce.get(t) ? " · " + Ce.get(t) : "") : Ce.get(t) || Fe(t)) + '<button class="tfTrayBtn" type="button" data-fav-eye="' + W(t) + '" aria-pressed="' + !e + '" aria-label="' + (e ? "Show " : "Hide ") + W(yt(t)) + ' on the dashboard">' + (e ? iu : vb) + "</button>" + (a ? '<button class="tfTrayBtn" type="button" data-fav-remove="' + W(t) + '" aria-label="Remove ' + W(yt(t)) + ' from favourites">' + Uc + "</button>" : "<span></span>") + "</li>";
  function Wl(t, e, a, o) {
    const s = t.trim().toLowerCase().split(/\s+/).filter(Boolean);
    return Object.keys(k).filter((d) => e(d) && !a.has(d) && k[d].state !== "unavailable").filter((d) => {
      const f = (yt(d) + " " + (Ce.get(d) || "") + " " + d).toLowerCase();
      return s.every((h) => f.includes(h));
    }).sort((d, f) => (Ce.get(d) || "~").localeCompare(Ce.get(f) || "~") || yt(d).localeCompare(yt(f))).slice(0, 40).map((d) => '<li><button class="tfTrayPickItem" type="button" ' + o + '="' + W(d) + '"><span class="tfIcon"' + ke(d, Ya(d)) + "></span>" + Fl(d, Ce.get(d) || "—") + "</button></li>").join("") || '<li class="tfTrayNote">Nothing matches.</li>';
  }
  const sm = "https://www.home-assistant.io/dashboards/", Kd = {
    welcome: ["Welcome message", "<p>Shows a <strong>greeting</strong> above your home's name: good morning, afternoon or evening, then your name.</p>"],
    weather: ["Weather", "<p>The forecast card: now, the next hours in a sentence and the week ahead. Its <strong>Now</strong> opens the Weather page.</p>"],
    energy: ["Energy today", "<p>What your home has used and made today, hour by hour, with <strong>Electricity</strong>, <strong>Solar</strong>, <strong>Gas</strong> and <strong>Water</strong> under it. From your Energy dashboard.</p>"],
    favs: ["Favourite entities", "<p>The devices you use most, at the top of Home.</p><ul><li><strong>Drag</strong> one to change the order</li><li>Press <strong>×</strong> to take it off</li></ul>"],
    suggest: ["Suggested entities", "<p>Fills Favourites with devices you often use, after your own. They change as you use your home.</p>"],
    sums: ["Summaries", "<p>Each summary sums up one kind of thing across your home, like <strong>Lights</strong>: how many are on.</p><ul><li>Switch one off to hide it</li><li><strong>Drag</strong> one to change the order</li></ul>"]
  }, Ae = Object.assign(document.createElement("aside"), { className: "tfEditTray hcHomeTray" });
  Ae.setAttribute("aria-label", "Edit Home page"), Ae.toggleAttribute("inert", !0);
  let Eo = !1, to = !1, ql = "", Vl = null, Wn = "page";
  function jl(t, e) {
    const a = Ae.querySelector(".hcTrayTabs"), o = a == null ? void 0 : a.querySelector(".rubberIndicator"), s = a == null ? void 0 : a.querySelector(".tab.active");
    if (!(s != null && s.offsetWidth)) {
      requestAnimationFrame(() => {
        var c;
        return ((c = Ae.querySelector(".hcTrayTabs .tab.active")) == null ? void 0 : c.offsetWidth) && jl(t, e);
      });
      return;
    }
    o.style.transition = "none", t && e ? Fi(o, e.left, e.width, s.offsetLeft, s.offsetWidth) : (o.style.left = s.offsetLeft + "px", o.style.width = s.offsetWidth + "px");
  }
  const an = (t) => '<button class="hcInfoBtn" type="button" data-info="' + t + '" aria-expanded="false" aria-label="About ' + W(Kd[t][0]) + '">' + Yc + "</button>", Wa = (t, e, a) => '<button class="switch' + (t ? " on" : "") + '" type="button" role="switch" aria-checked="' + t + '" aria-label="' + W(e) + '" ' + a + "></button>", zl = (t) => '<button class="tfTrayBtn hcHeGrip" type="button" data-he-grip aria-label="Move ' + W(t) + '. Use the up and down arrows">' + Ii + "</button>", Xd = () => {
    var t;
    return ((t = Mt.home) == null ? void 0 : t.sumsWidth) === "fit";
  }, Gl = () => {
    var t;
    return ((t = Mt.home) == null ? void 0 : t.areaShow) || "callout";
  }, Jd = () => {
    var t;
    return ((t = Mt.home) == null ? void 0 : t.areaStatus) || "off";
  }, _s = () => {
    var t;
    return ((t = Mt.home) == null ? void 0 : t.favsAs) === "strip";
  }, on = (t, e, a, o) => '<div class="hcHeLine hcHeChoiceLine"><span class="activityRowName">' + t + '</span><div class="themeChoice hcHeChoice" role="group" aria-label="' + W(t) + '">' + o.map(([s, c]) => '<button class="wxLayoutBtn" type="button" ' + e + '="' + s + '" aria-pressed="' + (a === s) + '">' + c + "</button>").join("") + "</div></div>", Qd = () => us(!0).filter((t) => Oi[t.key]).map((t) => t.key);
  function rn() {
    var h, y, S, M, C, A, H;
    if (!Eo) return;
    const t = ha(), e = (I) => '<li class="hcHeRow" data-he-id="' + W(I) + '">' + zl(yt(I)) + '<span class="tfIcon"' + ke(I, Ya(I)) + "></span>" + Fl(I, Ce.get(I) || Fe(I)) + '<button class="tfTrayBtn" type="button" data-he-remove="' + W(I) + '" aria-label="Take ' + W(yt(I)) + ' off Favourites">' + Uc + "</button></li>", a = (I) => {
      const P = Oi[I];
      return '<li class="hcHeRow hcHeSum" data-he-id="' + W(I) + '"' + (P.colour && Fr(P.colour) ? ' style="' + Fr(P.colour).slice(1) + '"' : "") + ">" + zl(P.name) + '<span class="tfIcon"' + ke("", P.icon, P.name) + '></span><span class="activityRowName">' + W(P.name) + "</span>" + Wa(dl(I), P.name, 'data-he-sum="' + W(I) + '"') + "</li>";
    }, o = ((h = Ae.querySelector("[data-he-search]")) == null ? void 0 : h.value) || "", s = [["page", "Page"], ["favs", "Favourites"], ["sums", "Summaries"], ["areas", "Areas"]], c = new Set(((y = Mt.home) == null ? void 0 : y.areasOff) || []), d = (I) => '<li class="hcHeRow" data-he-id="' + W(I.id) + '">' + zl(I.name) + '<span class="tfIcon"><span class="tfAreaGlyph"' + ke("area:" + I.id, I.icon || "mdi:texture-box", I.name) + '></span></span><span class="activityRowName">' + W(I.name) + "</span>" + Wa(!c.has(I.id), "Show " + I.name + " on Home", 'data-he-area="' + W(I.id) + '"') + "</li>", f = {
      page: '<div class="hcHeLine"><span class="activityRowName">Welcome message</span>' + an("welcome") + Wa(vl(), "Welcome message", "data-he-welcome") + "</div>" + // the weather card and Energy today, where the house has them
      (bi() ? '<div class="hcHeLine"><span class="activityRowName">Weather</span>' + an("weather") + Wa(!!((S = Mt.home) != null && S.weather), "Weather", 'data-he-card="weather"') + "</div>" : "") + (fo != null && fo.length ? '<div class="hcHeLine"><span class="activityRowName">Energy today</span>' + an("energy") + Wa(!!((M = Mt.home) != null && M.energy), "Energy today", 'data-he-card="energy"') + "</div>" : "") + on("Cards", "data-he-cards-as", Fd(), [["stacked", "Stacked"], ["rows", "Rows"]]) + '<hr class="hcHeRule"><div class="hcHeLine"><span class="activityRowName">Group by floor</span>' + Wa(Zo("byFloor"), "Group by floor", 'data-he-flag="byFloor"') + "</div>" + on("Layout", "data-he-area-layout", Cl(), [["rows", "Rows"], ["columns", "Columns"], ["bento", "Bento"]]) + (Cl() === "bento" ? '<div class="hcHeLine"><span class="activityRowName">Floors as boxes</span>' + Wa(Zo("bentoBoxes"), "Floors as boxes", 'data-he-flag="bentoBoxes"') + '</div><div class="hcHeLine"><span class="activityRowName">Mixed sizes</span>' + Wa(Zo("bentoMixed"), "Mixed sizes", 'data-he-flag="bentoMixed"') + "</div>" : "") + on("Area cards", "data-he-area-size", Id(), [["s", "Small"], ["m", "Medium"], ["l", "Large"]]) + // the areas' callout (the big reading) or their devices' icons in its place, and then their reading as a status
      // under the name, as the custom dashboard's ⋯ has them (Matt, 8 Dec)
      on("Show", "data-he-area-show", Gl(), [["callout", "Callout"], ["devices", "Devices"]]) + (Gl() === "devices" ? on("Status", "data-he-area-status", Jd(), [["off", "Off"], ["on", "On"]]) : "") + // Fit together (Matt, 17 Nov): the areas as a neat block, not spread over every column that fits
      '<div class="hcHeLine"><span class="activityRowName">Fit together</span>' + Wa(!!((C = Mt.home) != null && C.fitTogether), "Fit together", "data-he-fit") + "</div>",
      favs: '<div class="hcHeLine"><span class="activityRowName">Show favourites</span>' + Wa(((A = Mt.home) == null ? void 0 : A.favs) !== !1, "Show favourites", 'data-he-card="favs"') + '</div><hr class="hcHeRule"><div class="hcHeLabel"><span class="activityRowName">Favourite entities</span>' + an("favs") + "</div>" + on("Show as", "data-he-favs-as", _s() ? "strip" : "card", [["card", "Card"], ["strip", "Strip"]]) + (_s() ? "" : '<div class="hcHeLine"><span class="activityRowName">Title</span>' + Wa(Zo("favsTitle"), "Title", 'data-he-flag="favsTitle"') + "</div>") + '<ul class="tfTrayList hcHeList" data-he-list="favs">' + (t.map(e).join("") || '<li class="tfTrayNote">No favourites yet.</li>') + '</ul><button class="pill tfTrayAdd hcAddBtn" type="button" data-he-add aria-expanded="' + to + '">' + Vs + '<span>Add favourite</span></button><div class="tfTrayPick" data-he-pick' + (to ? "" : " hidden") + '><input class="addInput" type="search" placeholder="Search devices" aria-label="Search devices" autocomplete="off" data-he-search value="' + W(o) + '"><ul class="tfTrayList">' + (to ? Wl(o, (I) => Yd.test(I), new Set(t), "data-he-pick-id") : "") + '</ul></div><hr class="hcHeRule"><div class="hcHeLine"><span class="activityRowName">Suggested entities</span>' + an("suggest") + Wa(Hn(), "Suggested entities", "data-he-suggest") + "</div>",
      sums: '<div class="hcHeLine"><span class="activityRowName">Show summaries</span>' + an("sums") + Wa(((H = Mt.home) == null ? void 0 : H.sums) !== !1, "Show summaries", 'data-he-card="sums"') + "</div>" + on("Width", "data-he-sums-width", Xd() ? "fit" : "match", [["match", "Match the cards"], ["fit", "Fit the summaries"]]) + '<hr class="hcHeRule"><ul class="tfTrayList hcHeList" data-he-list="sums">' + Qd().map(a).join("") + "</ul>",
      areas: '<p class="tfTrayNote">Which areas show on Home. Drag to change their order, here and on the custom dashboard.</p><ul class="tfTrayList hcHeList" data-he-list="areas">' + xl().map(d).join("") + "</ul>"
    };
    Ae.querySelector("[data-he-body]").innerHTML = // the note about the areas page first (Matt, 12 Nov: "to the top of the rollover"), as Home Assistant's dialog has it
    '<p class="tfTrayNote hcHeAreasNote">You can rearrange your floors and areas in the order that best represents your house on the <button type="button" class="hcHeLink" data-path="/config/areas/dashboard">areas page</button>.</p><div class="tabs rubberTabs hcTrayTabs" role="tablist" aria-label="Edit Home page"><div class="rubberIndicator" aria-hidden="true"></div>' + s.map(([I, P]) => '<button class="tab segBtn' + (I === Wn ? " active" : "") + '" type="button" role="tab" aria-selected="' + (I === Wn) + '" data-he-tab="' + I + '">' + P + "</button>").join("") + "</div>" + om(s, "data-he-go") + '<div class="hcHeTabBody" role="tabpanel">' + f[Wn] + "</div>", jl(!1), Ua(Ae);
  }
  const qn = (t) => {
    Mt = { ...Mt, ...t }, Ra(), He(), rn();
  }, wa = (t) => qn({ home: { ...Mt.home || {}, ...t } });
  function $l(t) {
    nn(), Eo = t, to = !1, Ae.classList.toggle("open", t), Ae.toggleAttribute("inert", !t), u.classList.toggle("hcHomeEditing", t), m && N && ta();
    const e = l("dashEditNav"), a = Ae.querySelector(".tfTrayHead");
    e && t && (Vl = e.parentElement, a.appendChild(e)), e && !t && Vl && Vl.appendChild(e), e && (e.classList.toggle("active", t), e.setAttribute("aria-pressed", String(t)), e.setAttribute("aria-label", t ? "Done editing Home" : "Edit Home page"), e.title = t ? "Done" : "Edit", e.innerHTML = t ? su : js), t ? (ql = JSON.stringify(Mt), rn(), Fn(Ae, "Edit Home page", null)) : ql && JSON.stringify(Mt) !== ql && Ta("Changes saved");
  }
  Ae.innerHTML = '<div class="tfTrayInner"><div class="tfTrayHead">' + rm + '<div class="activityTitle">Edit Home page</div></div><div class="hcHeBody" data-he-body></div></div>', u.appendChild(Ae);
  let tr = null;
  const vo = Object.assign(document.createElement("div"), { className: "card hcInfoPop", hidden: !0 });
  vo.setAttribute("role", "dialog"), u.appendChild(vo);
  function nn() {
    tr && (tr.setAttribute("aria-expanded", "false"), tr = null, vo.hidden = !0);
  }
  function tp(t) {
    const e = tr;
    if (nn(), e === t) return;
    const [a, o] = Kd[t.dataset.info];
    vo.setAttribute("aria-label", a), vo.innerHTML = '<div class="hcInfoTitle">' + W(a) + '</div><div class="hcInfoText">' + o + '</div><a class="hcInfoMore" href="' + sm + '" target="_blank" rel="noopener">Learn more</a>', vo.hidden = !1, tr = t, t.setAttribute("aria-expanded", "true");
    const s = t.getBoundingClientRect(), c = vo.offsetWidth, d = vo.offsetHeight;
    vo.style.left = Math.max(8, Math.min(innerWidth - c - 8, s.left + s.width / 2 - c / 2)) + "px", vo.style.top = (s.bottom + 8 + d > innerHeight - 8 ? Math.max(8, s.top - 8 - d) : s.bottom + 8) + "px";
  }
  r.addEventListener("pointerdown", (t) => {
    tr && !t.composedPath().some((e) => e === vo || e === tr) && nn();
  }, !0), r.addEventListener("keydown", (t) => {
    var e;
    if (t.key === "Escape") {
      if (tr) {
        t.stopPropagation();
        const a = tr;
        nn(), a.focus();
        return;
      }
      if (to) {
        t.stopPropagation(), to = !1, rn();
        return;
      }
      Eo && (t.stopPropagation(), $l(!1), (e = l("dashEditNav")) == null || e.focus());
    }
  }, !0);
  const lm = (t) => t.dataset.heList === "favs" ? ha() : t.dataset.heList === "areas" ? xl().map((e) => e.id) : Qd(), ep = (t, e) => t.dataset.heList === "favs" ? qn({ favourites: e }) : t.dataset.heList === "areas" ? (qn({ areaOrder: e }), ta()) : wa({ sumOrder: e });
  Ae.addEventListener("keydown", (t) => {
    var f;
    const e = t.target.closest("[data-he-grip]");
    if (!e || !["ArrowUp", "ArrowDown"].includes(t.key)) return;
    t.preventDefault();
    const a = e.closest("[data-he-id]"), o = a.parentElement, s = lm(o), c = s.indexOf(a.dataset.heId), d = c + (t.key === "ArrowUp" ? -1 : 1);
    d < 0 || d >= s.length || (s.splice(d, 0, s.splice(c, 1)[0]), ep(o, s), (f = Ae.querySelector('[data-he-list="' + o.dataset.heList + '"] [data-he-id="' + CSS.escape(a.dataset.heId) + '"] [data-he-grip]')) == null || f.focus());
  }), Ae.addEventListener("pointerdown", (t) => {
    const e = t.target.closest("[data-he-grip]");
    if (!e || t.button !== 0) return;
    const a = e.closest("[data-he-list]"), o = a.dataset.heList;
    Kl(t, e.closest("[data-he-id]"), "heId", (s) => ep(a, s), (s) => Ae.querySelector('[data-he-list="' + o + '"] [data-he-id="' + CSS.escape(s) + '"]'));
  }), Ae.addEventListener("input", (t) => {
    if (t.target.matches("[data-he-search]")) {
      const e = t.target.selectionStart;
      rn();
      const a = Ae.querySelector("[data-he-search]");
      a.focus(), a.setSelectionRange(e, e);
    }
  }), Ae.addEventListener("click", (t) => {
    var J, rt, Q, R;
    const e = t.target, a = e.closest("[data-info]");
    if (a) {
      tp(a);
      return;
    }
    const o = e.closest("[data-he-go]");
    if (o) {
      Wn = o.dataset.heGo, to = !1, nn(), rn(), Fn(Ae, "Edit Home page", Wn, o.textContent);
      return;
    }
    if (e.closest("[data-tray-back]")) {
      nn(), Fn(Ae, "Edit Home page", null);
      return;
    }
    const s = e.closest("[data-he-tab]");
    if (s) {
      const bt = Ae.querySelector(".hcTrayTabs .rubberIndicator"), Lt = { left: bt.offsetLeft, width: bt.offsetWidth };
      Wn = s.dataset.heTab, to = !1, nn(), rn(), jl(!0, Lt), Ae.querySelector(".tfTrayInner").scrollTop = 0;
      return;
    }
    if (e.closest("[data-he-welcome]")) {
      wa({ welcome: !vl() });
      return;
    }
    const c = e.closest("[data-he-card]");
    if (c) {
      const bt = c.dataset.heCard, Lt = ["sums", "favs"].includes(bt) ? ((J = Mt.home) == null ? void 0 : J[bt]) !== !1 : !!((rt = Mt.home) != null && rt[bt]);
      wa({ [bt]: !Lt });
      return;
    }
    const d = e.closest("[data-he-favs-as]");
    if (d) {
      wa({ favsAs: d.dataset.heFavsAs });
      return;
    }
    const f = e.closest("[data-he-sums-width]");
    if (f) {
      wa({ sumsWidth: f.dataset.heSumsWidth });
      return;
    }
    const h = e.closest("[data-he-area-size]");
    if (h) {
      wa({ areaSize: h.dataset.heAreaSize });
      return;
    }
    const y = e.closest("[data-he-area-show]");
    if (y) {
      wa({ areaShow: y.dataset.heAreaShow });
      return;
    }
    const S = e.closest("[data-he-area-status]");
    if (S) {
      wa({ areaStatus: S.dataset.heAreaStatus });
      return;
    }
    const M = e.closest("[data-he-area-layout]");
    if (M) {
      wa({ areaLayout: M.dataset.heAreaLayout });
      return;
    }
    if (e.closest("[data-he-fit]")) {
      wa({ fitTogether: !((Q = Mt.home) != null && Q.fitTogether) });
      return;
    }
    const C = e.closest("[data-he-cards-as]");
    if (C) {
      wa({ cardsAs: C.dataset.heCardsAs });
      return;
    }
    const A = e.closest("[data-he-flag]");
    if (A) {
      const bt = A.dataset.heFlag;
      wa({ [bt]: !Zo(bt) }), bt === "favsTitle" && eo();
      return;
    }
    if (e.closest("[data-he-suggest]")) {
      qn({ suggest: !Hn() });
      return;
    }
    const H = e.closest("[data-he-area]");
    if (H) {
      const bt = new Set(((R = Mt.home) == null ? void 0 : R.areasOff) || []), Lt = H.dataset.heArea;
      bt.has(Lt) ? bt.delete(Lt) : bt.add(Lt), wa({ areasOff: [...bt] });
      return;
    }
    const I = e.closest("[data-he-sum]");
    if (I) {
      const bt = I.dataset.heSum, Lt = !dl(bt), Rt = Mt.home || {};
      wa(ou.includes(bt) ? { shownSums: Lt ? [...Rt.shownSums || [], bt] : (Rt.shownSums || []).filter((pt) => pt !== bt) } : { hiddenSums: Lt ? (Rt.hiddenSums || []).filter((pt) => pt !== bt) : [...Rt.hiddenSums || [], bt] });
      return;
    }
    const P = e.closest("[data-he-remove]");
    if (P) {
      qn({ favourites: ha().filter((bt) => bt !== P.dataset.heRemove) });
      return;
    }
    if (e.closest("[data-he-add]")) {
      to = !to, rn(), to && Ae.querySelector("[data-he-search]").focus({ preventScroll: !0 });
      return;
    }
    const L = e.closest("[data-he-pick-id]");
    L && (to = !1, Ae.querySelector("[data-he-search]").value = "", qn({ favourites: [...ha(), L.dataset.hePickId] }));
  });
  function qe() {
    var S, M, C;
    const t = La && u.classList.contains("tfBoard");
    if (Yt.classList.toggle("open", t), Yt.classList.toggle("tucked", t && go), Yt.toggleAttribute("inert", !t), t || (Qo = !1), sp(), !t) return;
    const e = Yt.querySelector("[data-tray-tuck]");
    e.innerHTML = go ? Vc : Zc, e.setAttribute("aria-expanded", String(!go)), e.setAttribute("aria-label", go ? "Show the edit tray" : "Tuck the edit tray away");
    const a = se().hidden.filter((A) => !Uo.includes(A) && Qr().some((H) => H.key === A)), o = (A, H) => '<button class="tfTrayCard" type="button" data-tray-card="' + W(A) + '" aria-label="' + W(Qa(A)) + ": drag it onto the board, or press to " + H + '"><span class="tfTrayGrip" aria-hidden="true">' + Ii + "</span>" + W(Qa(A)) + "</button>", s = a.filter((A) => !qo.includes(A)), c = qo.filter((A) => a.includes(A));
    bo("welcome", '<div class="hcHeLine"><span class="activityRowName">Welcome message</span>' + an("welcome") + '<button class="switch' + (se().welcome ? " on" : "") + '" type="button" role="switch" aria-checked="' + !!se().welcome + '" aria-label="Welcome message" data-dash-welcome></button></div><div class="hcHeLine"><span class="activityRowName">Show summaries</span><button class="switch' + ((S = Mt.dash) != null && S.sumsOff ? "" : " on") + '" type="button" role="switch" aria-checked="' + !((M = Mt.dash) != null && M.sumsOff) + '" aria-label="Show summaries" data-dash-sums></button></div>'), requestAnimationFrame(() => Nl(!1)), bo("cards", '<div class="sectionLabel">Hidden and new cards</div>' + (s.length ? '<div class="tfTrayCards">' + s.map((A) => o(A, "put it back")).join("") + "</div>" : '<p class="tfTrayNote">Cards you hide, and new ones, wait here.</p>')), bo("weather", '<div class="sectionLabel">Weather</div>' + (c.length ? `<p class="tfTrayNote">The Weather page's widgets. Drag one onto the board, or press to add it.</p><div class="tfTrayCards">` + c.map((A) => o(A, "add it")).join("") + "</div>" : '<p class="tfTrayNote">Every weather widget is on the board.</p>')), bo("phone", '<div class="sectionLabel">Phone</div><p class="tfTrayNote">' + (se().phone ? "Phones have an order of their own." : "Phones follow the board's order.") + '</p><button class="pill tfTrayAdd" type="button" data-phone-toggle aria-pressed="' + Qo + '">' + (Qo ? "Hide the phone" : "Show the phone") + "</button>");
    const d = new Set(Mt.favHidden || []), f = ha(), h = [...f, ...[...d].filter((A) => !f.includes(A) && k[A])];
    bo("favs", h.map((A) => im(A, d.has(A), f.includes(A))).join("") || '<li class="tfTrayNote">No favourites yet.</li>'), Yt.querySelector('[data-pick="tiles"]').hidden = !Jo, Yt.querySelector("[data-tile-add]").setAttribute("aria-expanded", String(Jo)), Jo && bo("tilepick", Wl(Yt.querySelector("[data-tile-search]").value, (A) => Xn.includes(A.split(".")[0]), new Set(ws()), "data-tile-pick")), Yt.querySelector('[data-tray="roompick"]').hidden = !ki, Yt.querySelector("[data-room-add]").setAttribute("aria-expanded", String(ki));
    const y = new Set(((C = Mt.dash) == null ? void 0 : C.areasOff) || []);
    if (bo("areas", Xa(Ye).map((A) => '<li class="hcHeRow" data-area-id="' + W(A.id) + '"><button class="tfTrayBtn hcHeGrip" type="button" data-area-grip aria-label="Move ' + W(A.name) + '. Use the up and down arrows">' + Ii + '</button><span class="tfIcon"><span class="tfAreaGlyph"' + ke("area:" + A.id, A.icon || "mdi:texture-box", A.name) + '></span></span><span class="activityRowName">' + W(A.name) + '</span><button class="switch' + (y.has(A.id) ? "" : " on") + '" type="button" role="switch" aria-checked="' + !y.has(A.id) + '" aria-label="Show ' + W(A.name) + ' in the Areas card" data-area-on="' + W(A.id) + '"></button></li>').join("")), ki) {
      const A = new Set(ws());
      bo("roompick", Xa(Ye).filter((H) => !A.has("room:" + H.id)).map((H) => '<li><button class="tfTrayPickItem" type="button" data-room-pick="' + W(H.id) + '"><span class="tfIcon"><span class="tfAreaGlyph"' + ke("area:" + H.id, H.icon || "mdi:texture-box", H.name) + '></span></span><span class="tfTrayName"><span class="activityRowName">' + W(H.name) + "</span></span></button></li>").join("") || '<li class="tfTrayNote">Every area is on the board.</li>');
    }
    Yt.querySelector('[data-pick="favs"]').hidden = !Xo, Yt.querySelector("[data-fav-add]").setAttribute("aria-expanded", String(Xo)), Xo && bo("pick", Wl(Yt.querySelector("[data-fav-search]").value, (A) => Yd.test(A), new Set(ha()), "data-fav-pick")), bo("favtitle", '<div><strong>Title</strong><div class="status">Favourites, at the top of the card.</div></div><button class="switch' + (gs() ? " on" : "") + '" type="button" role="switch" aria-checked="' + gs() + '" data-fav-title aria-label="Title"></button>'), bo("suggest", '<div><strong>Show suggestions</strong><div class="status">Fills the card after your favourites.</div></div><button class="switch' + (Hn() ? " on" : "") + '" type="button" role="switch" aria-checked="' + Hn() + '" data-fav-suggest aria-label="Show suggestions"></button>');
  }
  const sn = (t) => {
    Mt = { ...Mt, ...t }, Ra(), He(), qe();
  };
  function ap(t, e) {
    const a = Mt, o = new Set(Mt.favHidden || []);
    e ? o.delete(t) : o.add(t), sn({ favHidden: [...o] }), e ? Ta(yt(t) + " put back") : Ta(yt(t) + " hidden", Ss(a));
  }
  const cm = (t) => {
    const e = Mt;
    sn({ favourites: ha().filter((a) => a !== t), favHidden: (Mt.favHidden || []).filter((a) => a !== t) }), Ta(yt(t) + " removed from favourites", Ss(e));
  }, dm = (t) => {
    sn({ favourites: [...ha().filter((e) => e !== t), t], favHidden: (Mt.favHidden || []).filter((e) => e !== t) }), Ta(yt(t) + " added to favourites");
  };
  Yt.addEventListener("click", (t) => {
    var a, o, s;
    const e = t.target.closest("button");
    if (e) {
      if (e.hasAttribute("data-tray-tab")) {
        In = e.dataset.trayTab, Nl(!0), Yt.querySelector(".tfTrayInner").scrollTop = 0;
        return;
      }
      if (e.hasAttribute("data-tray-go")) {
        In = e.dataset.trayGo, Nl(!1), Fn(Yt, "Edit custom dashboard", In, Zd.find(([c]) => c === In)[1]);
        return;
      }
      if (e.hasAttribute("data-tray-back")) {
        Fn(Yt, "Edit custom dashboard", null);
        return;
      }
      if (e.hasAttribute("data-tray-done")) El(!1);
      else if (e.hasAttribute("data-info")) tp(e);
      else if (e.hasAttribute("data-dash-sums"))
        Jr({ ...Ml(), hidden: Ml().hidden.filter((c) => c !== "sums"), sumsOff: !((a = Mt.dash) != null && a.sumsOff) }), He(), qe();
      else if (e.hasAttribute("data-dash-welcome")) {
        const c = se();
        Jr({ ...c, welcome: !c.welcome }), He(), qe();
      } else if (e.hasAttribute("data-tray-tuck"))
        go = !go, qe();
      else if (e.hasAttribute("data-phone-toggle"))
        Qo = !Qo, qe(), Qo && ((o = Ea.querySelector("[data-phone-key]")) == null || o.focus({ preventScroll: !0 }));
      else if (e.dataset.trayCard)
        t.detail === 0 && (Bl(e.dataset.trayCard), qe());
      else if (e.dataset.favEye) ap(e.dataset.favEye, e.getAttribute("aria-pressed") !== "true");
      else if (e.dataset.favRemove) cm(e.dataset.favRemove);
      else if (e.hasAttribute("data-fav-add"))
        Xo = !Xo, qe(), Xo && Yt.querySelector("[data-fav-search]").focus({ preventScroll: !0 });
      else if (e.dataset.favPick) dm(e.dataset.favPick);
      else if (e.hasAttribute("data-tile-add"))
        Jo = !Jo, qe(), Jo && Yt.querySelector("[data-tile-search]").focus({ preventScroll: !0 });
      else if (e.dataset.tilePick) Gd(e.dataset.tilePick);
      else if (e.hasAttribute("data-room-add"))
        ki = !ki, qe();
      else if (e.dataset.roomPick) Gd("room:" + e.dataset.roomPick);
      else if (e.dataset.areaOn) {
        const c = new Set(((s = Mt.dash) == null ? void 0 : s.areasOff) || []);
        c.has(e.dataset.areaOn) ? c.delete(e.dataset.areaOn) : c.add(e.dataset.areaOn), Jr({ ...se(), areasOff: [...c] }), He(), qe();
      } else e.hasAttribute("data-fav-suggest") ? sn({ suggest: !Hn() }) : e.hasAttribute("data-fav-title") && (sn({ favsTitle: !gs() }), eo());
    }
  }), Yt.addEventListener("input", (t) => {
    t.target.matches("[data-fav-search],[data-tile-search]") && qe();
  });
  const op = (t) => {
    Mt = { ...Mt, areaOrder: t }, Ra(), He(), qe();
  };
  Yt.addEventListener("keydown", (t) => {
    var d, f, h;
    const e = (f = (d = t.target).closest) == null ? void 0 : f.call(d, "[data-area-grip]");
    if (!e || !["ArrowUp", "ArrowDown"].includes(t.key)) return;
    t.preventDefault();
    const a = e.closest("[data-area-id]").dataset.areaId, o = Xa(Ye).map((y) => y.id), s = o.indexOf(a), c = s + (t.key === "ArrowUp" ? -1 : 1);
    c < 0 || c >= o.length || (o.splice(c, 0, o.splice(s, 1)[0]), op(o), (h = Yt.querySelector('[data-area-id="' + CSS.escape(a) + '"] [data-area-grip]')) == null || h.focus());
  }), Yt.addEventListener("pointerdown", (t) => {
    const e = t.target.closest("[data-area-grip]");
    !e || t.button !== 0 || Kl(t, e.closest("[data-area-id]"), "areaId", op, (a) => Yt.querySelector('[data-area-id="' + CSS.escape(a) + '"]'));
  });
  const er = window.visualViewport, Ul = () => {
    if (!er) return;
    const t = Math.max(0, Math.round(window.innerHeight - er.height - er.offsetTop));
    Yt.style.bottom = t > 40 ? t + "px" : "";
  };
  er == null || er.addEventListener("resize", Ul), er == null || er.addEventListener("scroll", Ul), Yt.addEventListener("focusin", (t) => {
    var e, a;
    (a = (e = t.target).matches) != null && a.call(e, "input") && setTimeout(() => {
      Ul(), t.target.scrollIntoView({ block: "center", behavior: "smooth" });
    }, 350);
  }), Yt.addEventListener("keydown", (t) => {
    var a, o;
    const e = !!((o = (a = t.target).closest) != null && o.call(a, '[data-pick="tiles"],[data-tile-add]'));
    t.key !== "Escape" || !(e ? Jo : Xo) || (t.stopPropagation(), e ? Jo = !1 : Xo = !1, qe(), Yt.querySelector(e ? "[data-tile-add]" : "[data-fav-add]").focus({ preventScroll: !0 }));
  });
  function rp(t, e, a, o) {
    t.preventDefault();
    const s = t.clientX, c = t.clientY;
    let d = null, f = 0;
    const h = Object.assign(document.createElement("div"), { className: "tfFavDrop" }), y = (M) => {
      if (!d) {
        if (Math.hypot(M.clientX - s, M.clientY - c) < 4) return;
        d = e.cloneNode(!0), d.classList.add("tfTrayGhost"), d.style.width = e.offsetWidth + "px", u.appendChild(d);
      }
      d.style.transform = "translate(" + (M.clientX - 24) + "px," + (M.clientY - 24) + "px)";
      const C = !go && M.clientX >= Yt.getBoundingClientRect().left;
      if (a === "card") {
        const I = N.getBoundingClientRect(), { w: P } = Xr(N.clientWidth);
        ne = !C && M.clientX >= I.left && M.clientX <= I.right && M.clientY >= I.top + xr ? { key: o, col: Math.max(0, Math.floor((M.clientX - I.left) / (P + mo))), row: Math.max(0, Math.floor((M.clientY - I.top - xr) / Ja)), fromTray: !0 } : null, f || (f = requestAnimationFrame(() => {
          f = 0, ta();
        }));
        return;
      }
      const A = N.querySelector(".tfDash-favs"), H = A == null ? void 0 : A.getBoundingClientRect();
      if (va = null, H && !C && M.clientX >= H.left && M.clientX <= H.right && M.clientY >= H.top && M.clientY <= H.bottom) {
        let I = 1 / 0;
        A.querySelectorAll('[data-k^="fav:"]').forEach((P, L) => {
          const J = P.getBoundingClientRect(), rt = Math.hypot(M.clientX - (J.left + J.width / 2), M.clientY - (J.top + J.height / 2));
          rt < I && (I = rt, va = { i: L, r: J, after: M.clientX > J.left + J.width / 2 });
        }), va || (va = { i: 0, r: null, after: !1 });
      }
      va != null && va.r ? (h.isConnected || u.appendChild(h), Object.assign(h.style, { left: (va.after ? va.r.right : va.r.left) - 2 + "px", top: va.r.top + 8 + "px", height: va.r.height - 16 + "px" })) : h.remove();
    }, S = () => {
      if (window.removeEventListener("pointermove", y), window.removeEventListener("pointerup", S), window.removeEventListener("pointercancel", S), cancelAnimationFrame(f), d == null || d.remove(), h.remove(), a === "card") {
        if (!d) Bl(o);
        else if (ne != null && ne.fromTray) {
          ta();
          const I = Qa(o) + jd(o), P = se(), L = tn();
          ne = null, Nn({ ...P, hidden: P.hidden.filter((J) => J !== o) }, L), Ta(I);
        }
        ne = null, ta(), He(), qe();
        return;
      }
      if (!va) return;
      const M = new Set(Mt.favHidden || []);
      M.delete(o);
      const C = ha().filter((I) => I !== o), A = C.filter((I) => !M.has(I)), H = A[Math.min(va.i + (va.after ? 1 : 0), A.length)];
      C.splice(H ? C.indexOf(H) : C.length, 0, o), va = null, sn({ favourites: C, favHidden: [...M] }), Ta(yt(o) + " put back");
    };
    window.addEventListener("pointermove", y), window.addEventListener("pointerup", S), window.addEventListener("pointercancel", S);
  }
  const np = {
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
  }, ip = 128, pm = 272, hm = 0.8, um = { wx: "mdi:weather-partly-cloudy", areas: "mdi:home", favs: "mdi:star", act: "mdi:history", energy: "mdi:lightning-bolt", avg: "mdi:chart-line", aq: "mdi:air-filter", pollen: "mdi:flower-pollen", radar: "mdi:radar" }, Ea = Object.assign(document.createElement("aside"), { className: "tfMiniPhone" });
  Ea.setAttribute("aria-label", "Phone order"), Ea.innerHTML = '<div class="tfPhoneHead"><div class="activityTitle">Phone</div><button class="tfTrayBtn" type="button" data-phone-close aria-label="Close the phone">' + Uc + '</button></div><p class="tfTrayNote" data-phone="note"></p><div class="tfPhoneScreen"><div class="tfPhoneList" data-phone="list"></div></div>', u.appendChild(Ea);
  let Yl = "";
  function sp() {
    var f;
    const t = Qo && La && u.classList.contains("tfBoard") && !go;
    if (Ea.classList.toggle("open", t), Ea.toggleAttribute("inert", !t), !t) return;
    const e = kl().filter((h) => !se().hidden.includes(h.key)), a = e.length, o = (h) => Math.round(h * hm * 10) / 10 + "px", s = (h, y) => {
      const S = h.el.classList.contains("tfDac"), M = h.tile ? S ? pm : ip : np[h.key] || ip;
      return '<button class="tfPhoneBlock' + (h.tile ? " tile" : "") + '" type="button" data-phone-key="' + W(h.key) + '" style="min-height:' + o(M) + '" aria-label="' + W(Qa(h.key) + ", " + (y + 1) + " of " + a + ". Drag, or use the arrow keys, to move it") + '"><span class="tfIcon"' + (h.tile ? ke(h.key, Ya(h.key)) : ke(h.key, um[h.key])) + '></span><span class="tfPhoneName">' + W(Qa(h.key)) + "</span></button>";
    }, c = '<div class="tfPhoneTitle">' + W(((f = N.querySelector(".tfDashTitle")) == null ? void 0 : f.textContent) || "") + '</div><div class="tfPhoneBlock fixed" style="min-height:' + o(np.sums) + '"><span class="tfPhoneName">' + W(Qa("sums")) + "</span></div>" + e.map(s).join("");
    if (Ea.querySelector('[data-phone="note"]').innerHTML = se().phone ? 'Phones use this order. <button class="tfLinkBtn" type="button" data-phone-reset>Follow the board</button>' : "Phones follow the board. Drag a card to give them an order of their own.", c === Yl) return;
    Yl = c;
    const d = Ea.querySelector('[data-phone="list"]');
    d.innerHTML = c, Ua(d);
  }
  function lp(t, e) {
    var a;
    Jr({ ...se(), phone: t }), qe(), e && ((a = Ea.querySelector('[data-phone-key="' + CSS.escape(e) + '"]')) == null || a.focus({ preventScroll: !0 }));
  }
  const Zl = () => [...Ea.querySelectorAll("[data-phone-key]")].map((t) => t.dataset.phoneKey);
  function fm(t, e) {
    t.preventDefault();
    const a = e.parentElement, o = Ea.querySelector(".tfPhoneScreen"), s = Zl().join();
    e.classList.add("moving");
    const c = (f) => {
      const h = o.getBoundingClientRect();
      f.clientY > h.bottom - 40 ? o.scrollTop += 12 : f.clientY < h.top + 40 && (o.scrollTop -= 12);
      const y = [...a.querySelectorAll("[data-phone-key]")].find((C) => {
        const A = C.getBoundingClientRect();
        return C !== e && f.clientX >= A.left && f.clientX <= A.right && f.clientY >= A.top && f.clientY <= A.bottom;
      });
      if (!y) return;
      const S = y.getBoundingClientRect(), M = y.classList.contains("tile") ? f.clientX < S.left + S.width / 2 : f.clientY < S.top + S.height / 2;
      a.insertBefore(e, M ? y : y.nextSibling);
    }, d = () => {
      window.removeEventListener("pointermove", c), window.removeEventListener("pointerup", d), window.removeEventListener("pointercancel", d), e.classList.remove("moving");
      const f = Zl();
      Yl = "", f.join() !== s ? lp(f) : sp();
    };
    window.addEventListener("pointermove", c), window.addEventListener("pointerup", d), window.addEventListener("pointercancel", d);
  }
  Ea.addEventListener("pointerdown", (t) => {
    const e = t.target.closest("[data-phone-key]");
    e && t.button <= 0 && fm(t, e);
  }), Ea.addEventListener("click", (t) => {
    var a;
    const e = t.target.closest("button");
    if (e != null && e.hasAttribute("data-phone-close"))
      Qo = !1, qe(), (a = Yt.querySelector("[data-phone-toggle]")) == null || a.focus({ preventScroll: !0 });
    else if (e != null && e.hasAttribute("data-phone-reset")) {
      const { phone: o, ...s } = se();
      Jr(s), qe();
    }
  }), Ea.addEventListener("keydown", (t) => {
    var d, f, h, y;
    if (t.key === "Escape") {
      t.stopPropagation(), Qo = !1, qe(), (d = Yt.querySelector("[data-phone-toggle]")) == null || d.focus({ preventScroll: !0 });
      return;
    }
    const e = (y = (h = (f = t.target).closest) == null ? void 0 : h.call(f, "[data-phone-key]")) == null ? void 0 : y.dataset.phoneKey, a = { ArrowUp: -1, ArrowLeft: -1, ArrowDown: 1, ArrowRight: 1 }[t.key];
    if (!e || !a) return;
    t.preventDefault();
    const o = Zl(), s = o.indexOf(e), c = s + a;
    c < 0 || c >= o.length || ([o[s], o[c]] = [o[c], o[s]], lp(o, e));
  });
  function Kl(t, e, a, o, s) {
    t.preventDefault();
    const c = je.drag, d = Ze(), f = 1 + c.lift / 100, h = [...e.parentElement.children].filter((Ct) => Ct.dataset[a]), y = h.indexOf(e), S = h.map((Ct) => Ct.getBoundingClientRect()), M = h.length - 1, C = S[y].height + (h.length > 1 ? S[1].top - S[0].bottom : 0), A = (Ct) => S[Ct].top + S[Ct].height / 2, H = t.clientY, I = S[0].top - S[y].top, P = S[M].top - S[y].top;
    let L = 0, J = 0, rt = 0, Q = 1, R = y, bt = 0;
    e.classList.add("hcListDragging"), h.forEach((Ct) => {
      Ct !== e && (Ct.style.transition = d ? "none" : "transform " + c.gap + "ms " + ze.land);
    });
    const Lt = () => {
      if (bt = requestAnimationFrame(Lt), d) {
        J = L, e.style.transform = "translateY(" + J + "px)";
        return;
      }
      rt = Ec(rt, L - J, c.pull / 100, c.keep / 100), J += rt, Q += (f - Q) * 0.25;
      const Ct = Math.min(Math.abs(rt) / 48, 1);
      e.style.transform = "translateY(" + J.toFixed(2) + "px) scale(" + (Q * (1 - 0.063 * Ct)).toFixed(4) + "," + (Q * (1 + 0.1 * Ct)).toFixed(4) + ")";
    };
    bt = requestAnimationFrame(Lt);
    const Rt = (Ct) => {
      L = Math.max(I, Math.min(P, Ct.clientY - H));
      const Zt = A(y) + L, Xt = h.filter((fe, be) => be !== y && A(be) < Zt).length;
      Xt !== R && (R = Xt, h.forEach((fe, be) => {
        fe !== e && (fe.style.transform = y < R && be > y && be <= R ? "translateY(" + -C + "px)" : R < y && be >= R && be < y ? "translateY(" + C + "px)" : "");
      }));
    }, pt = () => {
      window.removeEventListener("pointermove", Rt), window.removeEventListener("pointerup", pt), window.removeEventListener("pointercancel", pt), cancelAnimationFrame(bt);
      const Ct = e.getBoundingClientRect(), Zt = e.dataset[a];
      h.forEach((Je) => {
        Je.style.transition = "none", Je.style.transform = "";
      }), e.classList.remove("hcListDragging");
      const Xt = h.map((Je) => Je.dataset[a]);
      Xt.splice(R, 0, Xt.splice(y, 1)[0]), o(Xt);
      const fe = s(Zt) || e;
      if (requestAnimationFrame(() => h.forEach((Je) => {
        Je.style.transition = "";
      })), d) return;
      const be = fe.getBoundingClientRect(), Kt = Ct.top + Ct.height / 2 - (be.top + be.height / 2);
      fe.classList.add("hcListLanding"), fe.animate([{ transform: "translateY(" + Kt + "px) scale(" + Q + ")", filter: "drop-shadow(0 10px 30px rgba(0,0,0,.35))" }, { transform: "none", filter: "drop-shadow(0 0 0 rgba(0,0,0,0))" }], { duration: c.slide, easing: ze.land }).finished.then(() => {
        fe.classList.remove("hcListLanding"), Bc(fe);
      }, () => fe.classList.remove("hcListLanding"));
    };
    window.addEventListener("pointermove", Rt), window.addEventListener("pointerup", pt), window.addEventListener("pointercancel", pt);
  }
  function mm(t, e) {
    Kl(
      t,
      e,
      "trayFav",
      (a) => {
        const o = new Set(ha());
        Il.favs = null, sn({ favourites: a.filter((s) => o.has(s)) });
      },
      (a) => Yt.querySelector('[data-tray-fav="' + CSS.escape(a) + '"]')
    );
  }
  Yt.addEventListener("pointerdown", (t) => {
    if (t.button > 0) return;
    const e = t.target.closest("[data-tray-card]"), a = t.target.closest(".tfTrayFav");
    e ? rp(t, e, "card", e.dataset.trayCard) : a && t.target.closest(".tfTrayGrip") ? mm(t, a) : a != null && a.classList.contains("off") && !t.target.closest("button") && rp(t, a, "fav", a.dataset.trayFav);
  });
  function gm(t) {
    if (!La || t.button !== 0 || t.target.closest("[data-board-more],.tfBoardMenu,.tfFavHides")) return;
    const e = t.target.closest(".tfBoardItem"), a = e && Qr().find((Lt) => Lt.el === e);
    if (!a || Uo.includes(a.key)) return;
    const o = Kr.get(a.key), { w: s } = Xr(N.clientWidth);
    if (!o) return;
    t.preventDefault(), Ko();
    const c = t.clientX, d = t.clientY;
    let f = !1, h = 0;
    const y = je.drag, S = Ze();
    let M = 0, C = 0, A = 0, H = 0, I = 0, P = 0, L = S || y.stick === 0, J = 0;
    const rt = (Lt, Rt, pt, Ct) => {
      e.style.transform = "translate(" + A.toFixed(2) + "px," + H.toFixed(2) + "px) rotate(" + Lt.toFixed(2) + "deg) rotate(" + Rt + "rad) scale(" + pt.toFixed(4) + "," + Ct.toFixed(4) + ") rotate(" + -Rt + "rad)";
    }, Q = () => {
      if (J = requestAnimationFrame(Q), S) {
        A = M, H = C, rt(0, 0, 1, 1);
        return;
      }
      if (!L) {
        const Zt = Math.min(Math.hypot(M, C) / Math.max(1, y.stick), 1);
        A = M * 0.35, H = C * 0.35, rt(0, Math.atan2(C, M), 1 + 0.155 * Zt, 1 - 0.1 * Zt);
        return;
      }
      I = Ec(I, M - A, y.pull / 100, y.keep / 100), P = Ec(P, C - H, y.pull / 100, y.keep / 100), A += I, H += P;
      const Lt = Math.hypot(I, P), Rt = Math.min(Lt / 48, 1), pt = Math.max(-5, Math.min(y.tilt, I * 0.32)), Ct = 1 + y.lift / 100;
      rt(pt, Math.atan2(P, I), Ct * (1 + 0.1 * Rt), Ct * (1 - 0.063 * Rt));
    }, R = (Lt) => {
      if (M = Lt.clientX - c, C = Lt.clientY - d, !f) {
        if (Math.hypot(M, C) < 4) return;
        f = !0, ne = { key: a.key, col: o.col, row: o.row }, e.classList.add("tfDragging", "mvDrag"), J = requestAnimationFrame(Q);
      }
      !L && Math.hypot(M, C) > y.stick && (L = !0, I = M * 0.085, P = C * 0.085), ne.col = Math.round((o.x + M) / (s + mo)), ne.row = Math.round((o.y + C - xr) / Ja), h || (h = requestAnimationFrame(() => {
        h = 0, ta();
      }));
    }, bt = () => {
      var Kt;
      if (window.removeEventListener("pointermove", R), window.removeEventListener("pointerup", bt), window.removeEventListener("pointercancel", bt), !f) return;
      const Lt = (le) => {
        le.preventDefault(), le.stopImmediatePropagation();
      };
      window.addEventListener("click", Lt, { capture: !0, once: !0 }), setTimeout(() => window.removeEventListener("click", Lt, { capture: !0 }), 300), cancelAnimationFrame(h), cancelAnimationFrame(J);
      const Rt = e.getBoundingClientRect(), pt = a.key;
      e.style.transition = "none", ta(), e.classList.remove("tfDragging", "mvDrag"), e.style.transform = "", ne = null, Nn(se(), tn()), ta(), He();
      const Ct = (Kt = Qr().find((le) => le.key === pt)) == null ? void 0 : Kt.el;
      if (requestAnimationFrame(() => {
        e.style.transition = "", Ct && (Ct.style.transition = "");
      }), !Ct || S) return;
      Ct.style.transition = "none";
      const Zt = Ct.getBoundingClientRect(), Xt = Rt.left + Rt.width / 2 - (Zt.left + Zt.width / 2), fe = Rt.top + Rt.height / 2 - (Zt.top + Zt.height / 2);
      Ct.style.zIndex = "20", Ct.animate([{ transform: "translate(" + Xt + "px," + fe + "px) scale(" + (1 + y.lift / 100) + ")" }, { transform: "none" }], { duration: y.slide, easing: ze.land }).finished.then(() => {
        Ct.style.zIndex = "", Bc(Ct);
      }, () => {
        Ct.style.zIndex = "";
      });
    };
    window.addEventListener("pointermove", R), window.addEventListener("pointerup", bt), window.addEventListener("pointercancel", bt);
  }
  function cp(t = !1) {
    const e = N == null ? void 0 : N.querySelector(".tfDashGraph svg[data-graph]");
    if (!(e != null && e.clientWidth)) return;
    const a = e.dataset.graph + "@" + e.clientWidth + "x" + e.clientHeight + "@" + Math.floor(Date.now() / 3e5);
    if (e.dataset.drawn === a) return;
    const o = !e.dataset.drawn;
    e.dataset.drawn = a;
    const s = gd.find((c) => c.id === e.dataset.graph);
    s ? wf(e, s).then(() => {
      (t || o) && yf(e);
    }) : Np(e.dataset.graph, e).then(() => {
      t && yd(e);
    });
  }
  function dp() {
    var h, y, S;
    zt = Ui.model(i(), { madeUp: !w }), ld(), k = zt.states, k[(h = Mt.sources) == null ? void 0 : h.grid] && (zt.grid = Mt.sources.grid), k[(y = Mt.sources) == null ? void 0 : y.alarm] && (zt.security.alarms = [Mt.sources.alarm]), Fo.forEach((M, C) => {
      const A = k[C], H = (A == null ? void 0 : A.attributes) || {};
      if (!A || Date.now() - M.at > 2 * 60 * 1e3) {
        Fo.delete(C);
        return;
      }
      M.pos != null && A.state !== "opening" && A.state !== "closing" && Math.abs(Ca(C) - M.pos) < 1 && delete M.pos, M.tilt != null && Math.abs((H.current_tilt_position ?? -1) - M.tilt) < 1 && delete M.tilt, M.pos == null && M.tilt == null && Fo.delete(C);
    });
    const t = [];
    let e = 0;
    const a = tf();
    Ye = a.filter((M) => M.room).map((M) => M.room), Ye.some((M) => M.id === ee) || (ee = ((S = Ye[0]) == null ? void 0 : S.id) || null);
    const o = _e === "weather" ? { key: "weather", name: "Weather" } : _e && a.find((M) => M.key === _e);
    if (o || (_e = null), u.classList.toggle("tfAreaOpen", !!o), u.classList.toggle("tfWeatherOpen", (o == null ? void 0 : o.key) === "weather"), u.classList.toggle("tfDash", !o), Ce = /* @__PURE__ */ new Map(), zt.rooms.forEach((M) => [...M.actions, ...M.plugs, ...M.readings, ...M.openings, ...M.solar, ...M.plants.flatMap((C) => [C.id, ...C.readings])].forEach((C) => Ce.set(C, M.name))), !o) return Cf(t, us());
    if (t.push({ key: "areahead", html: bm(o, ++e) }), o.key === "weather")
      return t.weather = ++e, t;
    const s = o.ids, c = o.room ? o.room.id : o.key, d = o.room;
    d != null && d.solar.length && t.push({ key: "energy:" + d.id, html: An(d, ++e) }), d && (d.readings.length || d.power != null) && t.push({ key: "readings:" + d.id, html: hi(d, ++e) }), d == null || d.plants.forEach((M) => t.push({ key: "plant:" + M.id, html: Ln(M, ++e) }));
    const f = [...s, ...((d == null ? void 0 : d.plugs) || []).filter((M) => !s.includes(M))];
    return f.length && t.push({ key: "block:" + c, order: ++e, tiles: f.map((M) => ({ key: M, html: En(M) })) }), t;
  }
  const bm = (t, e) => '<div class="settingsHeader tfAreaHead" data-tf data-k="areahead" style="order:' + e + '"><button class="back" type="button" data-area-back aria-label="Back to the house">' + Vc + '</button><div class="settingsTitle">' + W(t.name) + "</div></div>";
  let pp = 0, hp = null;
  const up = (t) => t === "weather" ? Co.wx : t.startsWith("room:") && N.querySelector('.tfRoomTile[data-k="' + CSS.escape(t) + '"]') || N.querySelector(".tfAreas");
  function Xl(t) {
    var e, a;
    _e || (pp = _i().scrollTop, hp = ((e = up(t)) == null ? void 0 : e.getBoundingClientRect().top) ?? null), _e = t, t.startsWith("room:") && (ee = t.slice(5)), eo(), _i().scrollTop = 0, (a = N.querySelector("[data-area-back]")) == null || a.focus({ preventScroll: !0 });
  }
  let Si = null;
  function vm(t, e) {
    if (Si == null || Si(), e == null) return;
    const a = _i(), o = performance.now() + 1500, s = ["wheel", "touchstart", "pointerdown", "keydown"];
    let c = 0;
    const d = () => {
      cancelAnimationFrame(c), s.forEach((h) => window.removeEventListener(h, d, !0)), Si = null;
    }, f = () => {
      const h = t();
      if (h != null && h.isConnected) {
        const y = h.getBoundingClientRect().top - e;
        Math.abs(y) > 0.5 && (a.scrollTop += y);
      }
      performance.now() < o ? c = requestAnimationFrame(f) : d();
    };
    s.forEach((h) => window.addEventListener(h, d, { capture: !0, passive: !0 })), Si = d, f();
  }
  function Jl() {
    var a;
    const t = _e;
    _e = null, eo(), _i().scrollTop = pp, vm(() => up(t), hp);
    const e = t.startsWith("room:") ? N.querySelector('.tfRoomTile[data-k="' + CSS.escape(t) + '"]') || N.querySelector('.tfAreaPanel[data-area="' + CSS.escape(t.slice(5)) + '"]') : t === "weather" ? Co.wx.querySelector(".wbOpenPage") : N.querySelector('[data-k="sum:' + CSS.escape(t) + '"]');
    (a = (e == null ? void 0 : e.querySelector("[data-go]")) || e) == null || a.focus({ preventScroll: !0 });
  }
  const wm = (t) => t.wrap ? t.wrap(t.tiles.map((e) => e.html).join(""), t) : '<div class="tfBlock" data-tf data-k="' + W(t.key) + '" style="order:' + t.order + '"><div class="tfActions">' + t.tiles.map((e) => e.html).join("") + "</div></div>", fp = (t) => t.map((e) => e.key + (e.tiles ? "(" + e.tiles.map((a) => a.key).join(",") + ")" : "")).join(";");
  function _i() {
    for (let t = u.parentElement || u.getRootNode().host; t; t = t.parentElement || t.getRootNode().host) {
      const e = getComputedStyle(t).overflowY;
      if ((e === "auto" || e === "scroll") && t.scrollHeight > t.clientHeight) return t;
    }
    return document.scrollingElement;
  }
  function mp(t) {
    const e = _i(), a = (f) => {
      const h = f.getBoundingClientRect();
      return h.height && h.bottom > 0 && h.top < window.innerHeight;
    }, o = [...N.children, ...N.querySelectorAll(".tfDashTiles > *")].find((f) => !f.matches(".tfDashTiles") && a(f)), s = o == null ? void 0 : o.dataset.k, c = o == null ? void 0 : o.getBoundingClientRect().top;
    t();
    const d = o != null && o.isConnected ? o : s && N.querySelector('[data-k="' + CSS.escape(s) + '"]');
    d != null && d.isConnected && c != null && (e.scrollTop += d.getBoundingClientRect().top - c);
  }
  function eo() {
    if (!m || !N) return;
    const t = dp(), e = (s) => {
      var c;
      return (((c = s.closest("[data-k]")) == null ? void 0 : c.dataset.k) || "") + "|" + s.dataset.iconFor + "|" + (s.dataset.iconName || "");
    }, a = /* @__PURE__ */ new Map();
    N.querySelectorAll("[data-tf] [data-icon-for]").forEach((s) => {
      s.firstElementChild && (a.get(e(s)) || a.set(e(s), []).get(e(s))).push(s.firstElementChild);
    }), N.querySelectorAll("[data-tf]").forEach((s) => s.remove()), Ha.clear();
    const o = document.createElement("div");
    o.innerHTML = t.map((s) => s.tiles ? wm(s) : s.html).join(""), t.forEach((s) => s.tiles ? s.tiles.forEach((c) => Ha.set(c.key, c.html)) : Ha.set(s.key, s.html)), ri = fp(t), o.querySelectorAll("[data-icon-for]").forEach((s) => {
      var d;
      const c = !s.firstElementChild && ((d = a.get(e(s))) == null ? void 0 : d.shift());
      c && s.appendChild(c);
    }), N.append(...o.children), Zi(t.weather), Ki(), Ll.disconnect(), ta(), Ua(N), cc(N), Et(N), dt(), Ip(), zn(), Tp(), Cp(), requestAnimationFrame(it);
  }
  const gp = (t) => {
    var a;
    const e = r.activeElement && t.contains(r.activeElement) ? r.activeElement : null;
    return e && { label: e.getAttribute("aria-label"), act: (a = e.dataset) == null ? void 0 : a.act };
  }, Ql = (t, e) => {
    var a;
    e && ((a = e.label && t.querySelector('[aria-label="' + CSS.escape(e.label) + '"]') || e.act && t.querySelector('[data-act="' + CSS.escape(e.act) + '"]')) == null || a.focus({ preventScroll: !0 }));
  };
  function tc(t, e) {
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
    return [...t.children].forEach((d, f) => tc(d, c[f])), t;
  }
  function bp(t, e) {
    const a = document.createElement("div");
    a.innerHTML = e;
    const o = gp(t), s = tc(t, a.firstElementChild);
    Ua(s), cc(s), Et(s), Ql(s, o);
  }
  function He() {
    !m || !N || ne || mp(ym);
  }
  function ym() {
    if (_o = !1, !N.querySelector("[data-tf]")) {
      eo();
      return;
    }
    const t = dp();
    if (fp(t) !== ri) {
      eo();
      return;
    }
    const e = (a) => xe().some((o) => {
      const s = o.slice(o.indexOf("|") + 1);
      return a === s || a.endsWith(":" + s);
    });
    t.forEach((a) => (a.tiles || [a]).forEach((o) => {
      if (Ha.get(o.key) === o.html) return;
      if (e(o.key) || o.key === "areas" && lo) {
        _o = !0;
        return;
      }
      const s = N.querySelector('[data-k="' + CSS.escape(o.key) + '"]');
      s && (Ha.set(o.key, o.html), bp(s, o.html), o.key.startsWith("energy:") && Ip());
    })), zn(), Tp(), Cp(), $t(), dt(), Ne == null || Ne.update(), Ie == null || Ie.forEach((a) => a.update()), u.classList.contains("tfDash") && bs(), requestAnimationFrame(it);
  }
  const Vn = {
    light: (t) => [["Brightness", t.brightness != null ? Math.round(t.brightness / 2.55) + "%" : null], ["Colour temperature", t.color_temp_kelvin ? Number(t.color_temp_kelvin).toLocaleString() + " K" : null], ["Colour mode", t.color_mode && jt(t.color_mode)]],
    climate: (t) => [["Current temperature", Ue(t.current_temperature) + " °C"], ["Target", Ue(t.temperature) + " °C"], ["Action", jt(t.hvac_action)]],
    cover: (t) => [["Position", t.current_position != null ? t.current_position + "% open" : null], ["Tilt", t.current_tilt_position != null ? t.current_tilt_position + "% open" : null]],
    humidifier: (t) => [["Current humidity", t.current_humidity + "%"], ["Target", t.humidity + "%"], ["Mode", jt(t.mode)]],
    media_player: (t) => [["Title", t.media_title], ["Artist", t.media_artist], ["Volume", t.volume_level != null ? Math.round(t.volume_level * 100) + "%" : null], ["Source", t.source]],
    vacuum: (t) => [["Battery", t.battery_level + "%"], ["Fan speed", jt(t.fan_speed)], ["Rooms", (t.rooms || []).join(", ") || null]],
    lock: (t) => [["Changed by", t.changed_by]],
    alarm_control_panel: (t) => [["Changed by", t.changed_by]],
    valve: (t) => [["Position", t.current_position != null ? t.current_position + "% open" : null]],
    fan: (t) => [["Speed", t.percentage != null ? t.percentage + "%" : null], ["Oscillating", t.oscillating != null ? t.oscillating ? "Yes" : "No" : null], ["Direction", t.direction && jt(t.direction)]],
    water_heater: (t) => [["Current temperature", t.current_temperature != null ? t.current_temperature + " °C" : null], ["Target", t.temperature != null ? t.temperature + " °C" : null], ["Mode", t.operation_mode && jt(t.operation_mode)], ["Away", t.away_mode && jt(t.away_mode)]],
    plant: (t) => [["Moisture", t.moisture + "%"], ["Light", Number(t.brightness).toLocaleString() + " lx"], ["Temperature", Ue(t.temperature) + " °C"], ["Fertility", t.conductivity + " µS/cm"], ["Problems", t.problem === "none" ? "None" : jt(t.problem)]],
    weather: (t) => [["Temperature", t.temperature != null ? t.temperature + " " + (t.temperature_unit || "°C") : null], ["Humidity", t.humidity != null ? t.humidity + "%" : null], ["Wind", t.wind_speed != null ? t.wind_speed + " " + (t.wind_speed_unit || "km/h") : null], ["Pressure", t.pressure != null ? t.pressure + " " + (t.pressure_unit || "hPa") : null]]
  }, xm = (t) => xo(t) ? '<div class="tfMoreNote">Made up for this page</div>' : "";
  function Mm(t, e = {}, a = !1) {
    return '<div class="tfMoreList">' + t.map((o) => '<div class="tfMoreGroup"><div class="tfMoreGroupName">' + W(o.name) + '</div><div class="tfMoreTiles' + (a ? " single" : "") + '">' + o.ids.map((s) => ll(s, e)).join("") + "</div></div>").join("") + "</div>";
  }
  const At = document.createElement("div");
  At.className = "tfMoreBackdrop", At.hidden = !0, u.appendChild(At);
  const wo = document.createElement("div");
  wo.className = "tfMoreBackdrop tfMoreUnder", wo.hidden = !0, u.insertBefore(wo, At);
  const ec = (t, e) => {
    for (let a = t; a && a !== At; a = a.parentElement) {
      const o = getComputedStyle(a).overflowY;
      if ((o === "auto" || o === "scroll") && a.scrollHeight > a.clientHeight + 1 && (e < 0 ? a.scrollTop > 0 : a.scrollTop + a.clientHeight < a.scrollHeight - 1)) return !0;
    }
    return !1;
  };
  let Ci = null;
  At.addEventListener("touchstart", (t) => {
    Ci = { x: t.touches[0].clientX, y: t.touches[0].clientY };
  }, { passive: !0 }), At.addEventListener("touchmove", (t) => {
    var s, c;
    if (!Ci || t.touches.length > 1 || (c = (s = t.target).closest) != null && c.call(s, "input,textarea,select")) return;
    const e = t.touches[0], a = Ci.x - e.clientX, o = Ci.y - e.clientY;
    Ci = { x: e.clientX, y: e.clientY }, Math.abs(o) >= Math.abs(a) && !ec(t.target, o) && t.preventDefault();
  }, { passive: !1 }), At.addEventListener("wheel", (t) => {
    var e, a;
    Math.abs(t.deltaX) > Math.abs(t.deltaY) && ((a = (e = t.target).closest) != null && a.call(e, "[data-more-pages]")) || ec(t.target, t.deltaY) || t.preventDefault();
  }, { passive: !1 });
  const km = () => window.innerWidth <= 620;
  let sa = null;
  At.addEventListener("pointerdown", (t) => {
    const e = At.querySelector(".tfMorePair");
    !km() || !e || !e.contains(t.target) || !t.isPrimary || At._closing || t.target.closest("input,textarea,select,.tfDacPad,[data-cover-art],.tfPhys,.tfMoreSide,[data-drag],[data-blocks],.tfLightSpace") || (sa = { x: t.clientX, y: t.clientY, t: performance.now(), dy: 0, v: 0, pair: e, from: t.target, grab: t.target.matches(".tfMore") || !!t.target.closest(".tfMoreHead") });
  }, !0), At.addEventListener("pointermove", (t) => {
    if (!sa || !t.isPrimary) return;
    const e = t.clientY - sa.y, a = performance.now();
    if (!sa.on) {
      if (Math.abs(t.clientX - sa.x) > 8 || e < -8 || !sa.grab && ec(sa.from, -1)) {
        sa = null;
        return;
      }
      if (e < 8) return;
      sa.on = !0;
      try {
        At.setPointerCapture(t.pointerId);
      } catch {
      }
    }
    sa.v = (e - sa.dy) / Math.max(1, a - sa.t), sa.dy = e, sa.t = a, sa.pair.style.transform = "translateY(" + Math.max(0, e) + "px)";
  });
  const vp = (t) => {
    if (!sa || !t.isPrimary) return;
    const e = sa;
    if (sa = null, !e.on) return;
    const a = (y) => {
      y.preventDefault(), y.stopImmediatePropagation();
    };
    window.addEventListener("click", a, { capture: !0, once: !0 }), setTimeout(() => window.removeEventListener("click", a, { capture: !0 }), 300);
    const o = t.type === "pointerup" && (e.dy > 120 || e.v > 0.5), s = "translateY(" + Math.max(0, e.dy) + "px)";
    if (e.pair.style.transform = "", !o || Ze()) {
      o ? gc() : e.pair.animate([{ transform: s }, { transform: "none" }], { duration: 320, easing: ze.spring });
      return;
    }
    const c = ut;
    At._closing = !0, At.style.pointerEvents = "none", At.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 220, easing: ze.exit, fill: "forwards" });
    const d = e.pair.animate([{ transform: s }, { transform: "translateY(calc(100% + 40px))" }], { duration: 220, easing: ze.exit, fill: "forwards" });
    let f = !1;
    const h = () => {
      f || (f = !0, At._closing = !1, At.style.pointerEvents = "", At.getAnimations().forEach((y) => y.cancel()), e.pair.getAnimations().forEach((y) => y.cancel()), ut === c && gc());
    };
    d.finished.then(h, h), setTimeout(h, 300);
  };
  At.addEventListener("pointerup", vp), At.addEventListener("pointercancel", vp);
  function ac() {
    const t = At.querySelector(".tfMorePair"), e = At.querySelector(".tfMore");
    t == null || t.classList.toggle("over", window.innerWidth <= 620 || (window.innerWidth - e.offsetWidth) / 2 < 328);
  }
  window.addEventListener("resize", ac, { passive: !0 }), m && oi();
  let Bo = [];
  const Sm = (t) => t === "favourites" || t.startsWith("summary:") || t.startsWith("group:");
  function _m(t) {
    const e = (P, L = "") => '<div class="tfMoreHead">' + (ut != null && ut.back ? '<button class="tfBack" type="button" data-more-back aria-label="Back">' + Uh + "</button>" : "") + '<div class="activityTitle" id="tfMoreTitle">' + W(P) + "</div>" + L + '<button class="tfBack" type="button" data-more-close aria-label="Close">' + jc + "</button></div>", a = (P, L) => '<div class="tfMoreNow"><div class="tfMoreState">' + W(P) + "</div></div>", o = Mm;
    if (t === "favourites") {
      const P = ha(), L = new Set(P), J = [{ name: "Starred", ids: P }, { name: "Home", ids: zt.homeVacuums }, { name: "Security", ids: [...zt.security.alarms, ...zt.security.locks] }, ...zt.rooms.map((rt) => ({ name: rt.name, ids: [...rt.actions, ...rt.plugs] }))].map((rt, Q) => Q ? { ...rt, ids: rt.ids.filter((R) => !L.has(R)) } : rt).filter((rt) => rt.ids.length);
      return [e("Favourites"), a(P.length ? P.length + " starred" : "None starred"), o(J, { star: !0 }, !0)];
    }
    const s = (P, { name: L = "", alert: J = !1, plain: rt = !1 } = {}) => {
      const Q = rt ? [] : P.filter((Lt) => Xn.includes(Lt.split(".")[0])), R = P.filter((Lt) => !Q.includes(Lt)), bt = (Lt) => Lt.startsWith("vacuum.") && Gt(Lt).battery_level != null ? Gt(Lt).battery_level + "%" : null;
      return '<div class="tfMoreGroup">' + (L ? '<div class="tfMoreGroupName">' + W(L) + "</div>" : "") + '<div class="tfMoreActions">' + Q.map((Lt) => En(Lt, !0)).join("") + R.map((Lt) => ll(Lt, { plain: rt, alert: J, say: rt ? bt(Lt) : null })).join("") + "</div></div>";
    };
    if (t.startsWith("summary:")) {
      const P = us().find((Q) => Q.key === t.slice(8));
      if (!P) return null;
      const L = P.key === "light" ? (P.groups || []).flatMap((Q) => Q.ids) : [], J = L.some((Q) => {
        var R;
        return ((R = k[Q]) == null ? void 0 : R.state) === "on";
      }), rt = L.length ? '<button class="primary" type="button" data-acts="' + zr(L.map((Q) => ["light", J ? "turn_off" : "turn_on", Q])) + '">' + (J ? "Turn all off" : "Turn all on") + "</button>" : "";
      return [e(P.name), '<div class="tfMoreNowRow">' + a(P.value) + rt + "</div>", ...(P.groups || []).map((Q) => s(Q.ids, { name: Q.name === P.name ? "" : Q.name, alert: Q.alert, plain: P.plain }))];
    }
    if (t.startsWith("group:")) {
      const [, P, L] = t.split(":"), J = zt.rooms.find((R) => R.id === P), rt = J && qt(J).find((R) => R.key === L);
      if (!rt) return null;
      const Q = rt.acts ? '<button class="primary" type="button" data-acts="' + zr(rt.acts) + '">' + (rt.on ? "Turn all off" : "Turn all on") + "</button>" : "";
      return [e(J.name + " " + rt.label.toLowerCase()), '<div class="tfMoreNowRow">' + a(rt.value) + Q + "</div>", s(De(J, L))];
    }
    const c = t.split(".")[0], d = k[t], f = Xn.includes(c) || Ni.includes(c) ? mt(t) : oc(t), h = $m(t), y = [...h ? h.pages.map((P) => ({ name: P.name, svg: P.svg, tabs: P.tabs, html: P.space + '<div class="tfMoreCtl"' + gr(t).replace(" data-light", "") + ">" + P.rows.filter(Boolean).join("") + "</div>" })) : [{ name: "Control", svg: fa, ...kr(t) ? { tabs: kp() } : {}, html: Tm(t) + (kr(t) ? As(t) : "") + (c === "plant" ? a0(t).join("") : "") + f.sections.filter(Boolean).join("") }], { name: "Info", svg: Yc, html: Jm(t) }];
    ut && ut.page == null && (ut.page = 0), ut && (ut.pages = y.length);
    const S = (ut == null ? void 0 : ut.page) || 0, M = (ut == null ? void 0 : ut.mode) || "", C = y.length - 1, A = !!(h != null && h.infoButton), H = y.flatMap((P, L) => (A && L === C ? [] : P.tabs || [{ name: P.name, svg: P.svg }]).map((J) => ({ ...J, page: L }))), I = (P) => P.page === S && (P.mode == null || P.mode === M);
    return [
      Am(t, f),
      '<div class="tfMorePages' + (h ? " tfMorePop" : "") + (M && S === 0 ? " tfMoreHold" : "") + '" data-more-pages>' + y.map((P) => '<section class="tfMorePage" aria-label="' + P.name + '" data-mode="' + M + '">' + P.html + "</section>").join("") + "</div>",
      // the pages' icons in place of their dots (Matt, 12 Nov): Control's sliders and Info's (i); a light's Colour its palette first
      // a light's switch at the foot's left, opposite its (i) (Matt, 2 Dec); the head's icon still turns it on and off too
      (A ? '<div class="tfMoreFoot">' + (c === "light" ? '<button class="switch tfMoreFootSwitch' + ((d == null ? void 0 : d.state) === "on" ? " on" : "") + '" type="button" role="switch" aria-checked="' + ((d == null ? void 0 : d.state) === "on") + '" aria-label="' + W(yt(t)) + '" data-act="' + Ht("light", "toggle", t) + '"></button>' : '<span class="tfMoreFootGap"></span>') : "") + (H.length ? '<div class="tfMoreDots tfMorePageIcons" data-n="' + H.length + '" role="tablist" aria-label="' + (A ? "Views" : "Pages") + '"><div class="rubberIndicator" aria-hidden="true"></div>' + H.map((P) => '<button type="button" role="tab" aria-selected="' + I(P) + '" aria-label="' + P.name + '" title="' + P.name + '" data-more-page="' + P.page + '"' + (P.mode != null ? ' data-more-mode="' + P.mode + '"' : "") + (I(P) ? "" : ' tabindex="-1"') + ">" + P.svg + "</button>").join("") + "</div>" : "") + /* when the tabs don't fit the foot (a phone, four views): one button shows the view you're on, and a menu rises
         from it with each view's icon and name (Matt, 3 Dec: "a drop-up menu where you click on it and it would show
         the options"). CSS picks the pill or this by the foot's width */
      (H.length > 2 ? '<div class="tfMoreDrop" data-n="' + H.length + '"><button class="tfMoreDropBtn" type="button" aria-haspopup="listbox" aria-expanded="false" aria-label="' + (A ? "Views" : "Pages") + '"><span class="tfMoreDropNow">' + (H.find(I) || H[0]).svg + "</span>" + wb + '</button><div class="tfMoreDropMenu" role="listbox" aria-label="' + (A ? "Views" : "Pages") + '">' + H.map((P) => '<button type="button" role="option" aria-selected="' + I(P) + '" data-more-page="' + P.page + '"' + (P.mode != null ? ' data-more-mode="' + P.mode + '"' : "") + ">" + P.svg + "<span>" + W(P.name) + "</span></button>").join("") + "</div></div>" : "") + (A ? '<button class="tfMoreInfoBtn" type="button" aria-label="Info" title="Info" aria-pressed="' + (S === C) + '" data-more-page="' + C + '" data-more-toggle>' + Yc + "</button></div>" : "")
    ];
  }
  const Cm = (t, e) => {
    const a = t.split(".")[0], o = k[t], s = o.attributes;
    if (a === "light") return Fe(t);
    const c = a === "climate" ? jt(s.hvac_action || o.state) : a === "humidifier" ? jt(s.action || o.state) : a === "water_heater" ? jt(s.operation_mode || o.state) : a === "fan" && o.state === "on" && s.percentage != null ? s.percentage + "%" : (a === "valve" || a === "cover") && s.current_position != null && o.state !== "closed" ? s.current_position + "%" : Fe(t);
    return [e, c].filter(Boolean).join(" · ");
  };
  function Am(t, e, a) {
    var d, f, h, y, S;
    const o = (d = zt.areaOf) == null ? void 0 : d.call(zt, t), s = o && (((f = zt.rooms.find((M) => M.id === o)) == null ? void 0 : f.name) || ((S = (y = (h = i()) == null ? void 0 : h.areas) == null ? void 0 : y[o]) == null ? void 0 : S.name)) || "", c = e.button ? Dn(t, e) : '<div class="tfIcon"' + ke(t, e.icon) + "></div>";
    return '<div class="tfMoreHead tfMoreTileHead' + (e.on ? " on" : "") + '"' + (e.tone ? ' data-tone="' + e.tone + '"' : "") + gr(t) + ">" + (ut != null && ut.back ? '<button class="tfBack" type="button" data-more-back aria-label="Back">' + Uh + "</button>" : "") + c + '<div class="tfName"><span class="activityRowName" id="tfMoreTitle">' + W(yt(t)) + '</span><span class="activityRowMeta">' + W(Cm(t, s)) + '</span></div><button class="tfBack" type="button" data-more-close aria-label="Close">' + jc + "</button></div>";
  }
  const Lm = ["lock", "alarm_control_panel", "switch", "input_boolean", "fan", "valve", "media_player", "automation", "script", "scene", "button"];
  function oc(t) {
    var s;
    const e = t.split(".")[0], a = ((s = k[t]) == null ? void 0 : s.state) === "on", o = Ni.includes(e) ? { act: Ht(e, "toggle", t), label: "Turn " + yt(t) + (a ? " off" : " on") } : e === "scene" || e === "script" ? { act: Ht(e, "turn_on", t), label: "Run " + yt(t) } : null;
    return { sections: [], on: a, button: o, icon: Ya(t) };
  }
  function Tm(t) {
    const e = t.split(".")[0];
    if (Lm.includes(e) || e === "light" && !X(t)) {
      const s = Xn.includes(e) ? mt(t) : oc(t);
      return s != null && s.button ? '<div class="tfMoreSpace tfMoreSwitch' + (s.on ? " on" : "") + '"' + (s.tone ? ' data-tone="' + s.tone + '"' : "") + gr(t) + ">" + Dn(t, s) + "</div>" : "";
    }
    if (e === "cover") return '<div class="tfMoreSpace tfMoreFill"><div data-cover-art="' + W(t) + '"></div></div>';
    if (e === "light" && X(t)) return '<div class="tfMoreSpace tfMoreFill"><div class="tfDacPad" data-dac="more:' + W(t) + '"></div></div>';
    const { big: a, lines: o } = Xm(t);
    return '<div class="tfMoreSpace"><div class="tfMoreBig' + (Bt("pos", t) != null ? " live" : "") + '"><span class="tfMoreNum">' + W(a[0]) + "</span>" + (a[1] ? '<span class="tfMoreUnit">' + W(a[1]) + "</span>" : "") + '</div><div class="tfMoreFacts">' + o.map(([s, c]) => '<div class="tfMoreFact"><span>' + W(s) + "</span><span>" + W(c) + "</span></div>").join("") + "</div></div>";
  }
  const Dm = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19,1L17.74,3.75L15,5L17.74,6.26L19,9L20.25,6.26L23,5L20.25,3.75M9,4L6.5,9.5L1,12L6.5,14.5L9,20L11.5,14.5L17,12L11.5,9.5M19,15L17.74,17.74L15,19L17.74,20.25L19,23L20.25,20.25L23,19L20.25,17.74"/></svg>', Em = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.5,12A1.5,1.5 0 0,1 16,10.5A1.5,1.5 0 0,1 17.5,9A1.5,1.5 0 0,1 19,10.5A1.5,1.5 0 0,1 17.5,12M14.5,8A1.5,1.5 0 0,1 13,6.5A1.5,1.5 0 0,1 14.5,5A1.5,1.5 0 0,1 16,6.5A1.5,1.5 0 0,1 14.5,8M9.5,8A1.5,1.5 0 0,1 8,6.5A1.5,1.5 0 0,1 9.5,5A1.5,1.5 0 0,1 11,6.5A1.5,1.5 0 0,1 9.5,8M6.5,12A1.5,1.5 0 0,1 5,10.5A1.5,1.5 0 0,1 6.5,9A1.5,1.5 0 0,1 8,10.5A1.5,1.5 0 0,1 6.5,12M12,3A9,9 0 0,0 3,12A9,9 0 0,0 12,21A1.5,1.5 0 0,0 13.5,19.5C13.5,19.11 13.35,18.76 13.11,18.5C12.88,18.23 12.73,17.88 12.73,17.5A1.5,1.5 0 0,1 14.23,16H16A5,5 0 0,0 21,11C21,6.58 16.97,3 12,3Z"/></svg>', Bm = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="5" width="14" height="14" rx="4"/></svg>', Pm = ["light", "climate", "fan", "humidifier", "water_heater", "alarm_control_panel", "cover", "lock", "valve", "switch", "input_boolean"], Po = (t, e) => '<div class="tfMoreField"><div class="tfMoreLabel">' + W(t) + "</div>" + e + "</div>", ao = (t, e) => Ia("tfSeg", t, e), rc = (t, e, a, o, s, c) => '<div class="tfBar tfPopBar ' + t + '" role="slider" tabindex="0" aria-label="' + W(o) + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + Math.round(a) + '" aria-valuetext="' + W(s) + '" data-drag="' + W(t + "|" + e) + '"><i style="width:' + Math.max(0, Math.min(100, a)) + '%"><output class="tfBarVal">' + W(s) + "</output></i>" + (c ? '<span class="tfBarIcon"' + ke("", c, o) + "></span>" : "") + "</div>", jn = (t, e) => '<div class="tfMoreSpace tfMoreSwitch' + (e.on ? " on" : "") + '"' + (e.tone ? ' data-tone="' + e.tone + '"' : "") + gr(t) + ">" + Dn(t, e) + "</div>", nc = (t, e, a) => '<div class="tfMoreSpace"><div class="tfMoreBig"><span class="tfMoreNum">' + W(t) + "</span>" + (e ? '<span class="tfMoreUnit">' + W(e) + "</span>" : "") + '</div><div class="tfMoreFacts">' + a.filter(([, o]) => o != null && o !== "").map(([o, s]) => '<div class="tfMoreFact"><span>' + W(o) + "</span><span>" + W(s) + "</span></div>").join("") + "</div></div>", wp = () => '<input class="tfMoreCode" type="password" inputmode="numeric" autocomplete="off" placeholder="Code" aria-label="Code" data-code value="' + W((ut == null ? void 0 : ut.code) || "") + '">', Cs = (t, e, a, o, s) => ({ label: o, pressed: s, html: null, coded: [t, e, a].join("|") }), yp = (t, e) => '<div class="tfSeg" role="group" aria-label="' + W(t) + '">' + e.map((a) => '<button type="button" data-coded="' + W(a.coded) + '" aria-pressed="' + !!a.pressed + '">' + W(a.label) + "</button>").join("") + "</div>", xp = (t, e, a) => ao(yt(t), [{ label: "Off", act: Ht(e, "turn_off", t), pressed: !a }, { label: "On", act: Ht(e, "turn_on", t), pressed: a }]), Mr = /* @__PURE__ */ new Map(), Rm = [0, 33, 67, 100], Hm = [{ label: "Off", a: 180 }, { label: "Low", a: 240 }, { label: "Medium", a: 300 }, { label: "High", a: 360 }];
  function kr(t, e = "phys") {
    if (!E || !k[t]) return null;
    const a = t.split(".")[0], o = k[t].attributes, s = F === "rocker" ? "rocker" : "toggle";
    return a === "light" ? e === "physon" ? s : Nr(t).some((c) => c !== "onoff") ? "lightdial" : s : a === "climate" ? Number.isFinite(Number(o.temperature)) ? "dial" : null : a === "fan" ? o.percentage != null ? "rotary" : s : ["switch", "input_boolean", "lock", "automation", "siren"].includes(a) ? s : a === "cover" ? o.current_position == null ? s : null : a === "valve" ? "guarded" : a === "scene" || a === "script" || a === "button" ? "push" : null;
  }
  const As = (t, e = "phys") => '<div class="tfMoreSpace tfPhys" data-pv="' + e + '" data-phys="' + W(t) + '"></div>', ic = (t) => {
    const e = t.split(".")[0], a = k[t].state;
    return e === "lock" ? a === "locked" : e === "cover" ? a !== "closed" : a === "on";
  }, Mp = (t, e, a) => (t === "lock" ? ea("lock", a ? "lock" : "unlock", e) : t === "cover" ? ea("cover", a ? "open_cover" : "close_cover", e) : ea(t, a ? "turn_on" : "turn_off", e)).catch(() => {
  }), Om = (t) => t === "lock" ? ["Locked", "Unlocked"] : t === "cover" ? ["Open", "Closed"] : ["On", "Off"], Nm = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21,16.5C21,16.88 20.79,17.21 20.47,17.38L12.57,21.82C12.41,21.94 12.21,22 12,22C11.79,22 11.59,21.94 11.43,21.82L3.53,17.38C3.21,17.21 3,16.88 3,16.5V7.5C3,7.12 3.21,6.79 3.53,6.62L11.43,2.18C11.59,2.06 11.79,2 12,2C12.21,2 12.41,2.06 12.57,2.18L20.47,6.62C20.79,6.79 21,7.12 21,7.5V16.5M12,4.15L6.04,7.5L12,10.85L17.96,7.5L12,4.15M5,15.91L11,19.29V12.58L5,9.21V15.91M19,15.91V9.21L13,12.58V19.29L19,15.91Z"/></svg>', kp = (t) => [{ name: "Physical", svg: Nm, mode: "phys" }, ...t != null && t.length ? t : [{ name: "Control", svg: fa, mode: "" }]], Im = (t) => t <= 0 ? 0 : t <= 33 ? 1 : t <= 67 ? 2 : 3;
  function Ai(t, e) {
    const a = k[t], o = a.attributes, s = a.state === "on";
    return e === "fader" ? [s ? co(a) / 100 : 0] : e === "dial" ? [Number(o.temperature), Number.isFinite(Number(o.current_temperature)) ? Number(o.current_temperature) : null] : e === "rotary" ? [s ? Im(Number(o.percentage) || 0) : 0] : e === "guarded" ? [a.state === "open" || a.state === "opening"] : [ic(t)];
  }
  function Fm(t, e, a = "phys") {
    const o = document.createElement("div");
    o.className = "tfMoreSpace tfPhys";
    const s = t.split(".")[0], c = k[t].attributes, d = { id: t, kind: e, pv: a, el: o, quiet: 0, timers: {} }, f = (C, A = 260, H = "one") => {
      d.quiet = performance.now() + 2500, clearTimeout(d.timers[H]), d.timers[H] = setTimeout(C, A);
    }, h = { camera: _, fill: D === "fill", label: yt(t) };
    if (e === "push" && (d.ctl = new ab(o, { ...h, onChange: () => ea(s, s === "button" ? "press" : "turn_on", t).catch(() => {
    }) })), e === "rocker" && (d.ctl = new qc(o, { ...h, on: ic(t), onChange: (C) => f(() => Mp(s, t, C), 0) })), e === "toggle" && (d.ctl = new Wh(o, { ...h, on: ic(t), labels: Om(s), onChange: (C) => f(() => Mp(s, t, C), 0) })), e === "lightdial") {
      const C = Ap(o, h, t, (A, H) => f(() => qm(t, A, H).catch(() => {
      }), A === "bright" ? 260 : 300, A));
      d.ctls = C.ctls, d.sync = C.sync;
    }
    if (e === "fader" && (d.ctl = new ob(o, { ...h, value: Ai(t, e)[0], onChange: (C) => f(() => (Math.round(C * 100) ? ea("light", "turn_on", t, { brightness_pct: Math.round(C * 100) }) : ea("light", "turn_off", t)).catch(() => {
    })) })), e === "dial") {
      const [C, A] = Ai(t, e), H = Number(c.min_temp), I = Number(c.max_temp);
      d.ctl = new Fh(o, { ...h, value: C, now: A ?? C, min: Number.isFinite(H) ? H : 7, max: Number.isFinite(I) ? I : 35, onChange: (P) => f(() => ea("climate", "set_temperature", t, { temperature: P }).catch(() => {
      }), 450) });
    }
    e === "rotary" && (d.ctl = new rb(o, { ...h, positions: Hm, index: Ai(t, e)[0], onChange: (C) => f(() => (C ? ea("fan", "set_percentage", t, { percentage: Rm[C] }) : ea("fan", "turn_off", t)).catch(() => {
    })) })), e === "guarded" && (d.ctl = new nb(o, { ...h, on: Ai(t, e)[0], onChange: (C) => f(() => ea("valve", C ? "open_valve" : "close_valve", t).catch(() => {
    }), 0) })), d.ctls || (d.ctls = [d.ctl], d.sync = () => d.ctl.show(...Ai(t, e))), d.fit = () => d.ctls.forEach((C) => {
      const A = C.svg.parentElement.getBoundingClientRect();
      C.setBox(A.width, A.height);
    });
    const y = new ResizeObserver(d.fit);
    d.ctls.forEach((C) => y.observe(C.svg.parentElement)), d.ro = y;
    const S = "phys|" + t;
    o.addEventListener("pointerdown", () => {
      ba.add(S), Vt(S);
    });
    const M = () => {
      ba.has(S) && (ba.delete(S), _o && He());
    };
    return o.addEventListener("pointerup", M), o.addEventListener("pointercancel", M), d;
  }
  function Sp(t) {
    t.querySelectorAll("[data-phys]").forEach((e) => {
      const a = e.dataset.phys, o = e.dataset.pv || "phys", s = kr(a, o), c = a + "|" + o;
      if (!s) {
        e.remove();
        return;
      }
      let d = Mr.get(c);
      (!d || d.kind !== s) && (d = Fm(a, s, o), Mr.set(c, d)), d.el.dataset.pv = o, e.replaceWith(d.el), d.fit(), _p(d);
    });
  }
  function _p(t) {
    !k[t.id] || performance.now() < t.quiet || t.sync();
  }
  const Cp = () => {
    Mr.forEach((t, e) => {
      var a;
      t.el.isConnected ? _p(t) : ((a = t.ro) == null || a.disconnect(), Mr.delete(e));
    });
  }, Wm = {
    bright: () => ({ min: 0, max: 100, step: 1, tick: 2, major: 25, now: 0, labelOf: (t) => t % 50 === 0 ? t + "%" : null, title: "Brightness" }),
    colour: () => ({ min: 0, max: 360, step: 5, tick: 10, major: 3, tint: (t) => "hsl(" + t + ",100%,55%)", labelOf: () => null, title: "Colour" }),
    warm: (t) => {
      const [e, a] = Lo(t);
      return { min: e, max: a, step: 50, tick: 100, major: 5, tint: Gm, labelOf: () => null, title: "Tone", reverse: !0 };
    }
    // white on the left to orange on the right // no numbers on it (Matt, 25 Nov): the colours say it
  };
  function Ap(t, e, a, o) {
    const s = a ? Nr(a) : ["hs", "color_temp"], c = s.some((H) => Sa.includes(H)), d = s.includes("color_temp"), f = (H) => {
      if (!a) return { bright: 64, colour: 30, warm: 3e3 }[H];
      const [I, , P, L] = zm(a);
      return H === "bright" ? Math.round(I * 100) : H === "colour" ? P ?? 30 : L ?? Math.round(Lo(a).reduce((J, rt) => J + rt) / 2);
    };
    let h = c ? "colour" : d ? "warm" : null;
    const y = (H) => ({ ...Wm[H](a), value: f(H) }), S = document.createElement("div");
    S.className = "tfPhysLightDial", t.appendChild(S);
    const M = document.createElement("div");
    M.className = "tfPhysCell dial", S.appendChild(M);
    const C = new ib(M, {
      ...e,
      bright: y("bright"),
      second: h ? y(h) : null,
      onChange: (H, I) => o(H === "bright" ? "bright" : h, I)
    }), A = [C];
    if (c && d) {
      const H = document.createElement("div");
      H.className = "tfPhysCell mini", S.appendChild(H);
      const I = new qc(H, {
        ...e,
        label: "Outer ring sets colour or tone",
        on: !0,
        labels: ["Colour", "Tone"],
        textSize: 9,
        bare: !0,
        onChange: (P) => {
          h = P ? "colour" : "warm", C.setSecond(y(h));
        }
      });
      A.push(I);
    }
    return { ctls: A, sync: () => {
      a && (C.show("bright", f("bright")), h && C.show("second", f(h)));
    } };
  }
  const qm = (t, e, a) => {
    var o;
    return e === "bright" ? a ? ea("light", "turn_on", t, { brightness_pct: a }) : ea("light", "turn_off", t) : e === "colour" ? ea("light", "turn_on", t, { hs_color: [a % 360, ((o = k[t].attributes.hs_color) == null ? void 0 : o[1]) || 100] }) : ea("light", "turn_on", t, { color_temp_kelvin: a });
  }, Vm = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="M12 2a10 10 0 1 1 0 20a10 10 0 0 1 0-20Zm0 3a7 7 0 1 0 0 14a7 7 0 0 0 0-14Zm-1 2h2v5h-2Z"/></svg>', jm = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 15h12a3 3 0 0 1 0 6H6a3 3 0 0 1 0-6Zm5-11h2v10h-2Zm1-2a2.5 2.5 0 1 1 0 5a2.5 2.5 0 0 1 0-5Z"/></svg>', zm = (t) => {
    const e = k[t], a = e.attributes, o = e.state === "on", s = a.hs_color ? Math.round(a.hs_color[0] / 5) * 5 : null, c = a.color_temp_kelvin ? Math.round(a.color_temp_kelvin / 50) * 50 : null;
    return [co(e) / 100, o, s, c];
  }, Gm = (t) => {
    const e = t / 100, a = (d) => Math.max(0, Math.min(255, Math.round(d))), o = e <= 66 ? 255 : 329.698727446 * Math.pow(e - 60, -0.1332047592), s = e <= 66 ? 99.4708025861 * Math.log(e) - 161.1195681661 : 288.1221695283 * Math.pow(e - 60, -0.0755148492), c = e >= 66 ? 255 : e <= 19 ? 0 : 138.5177312231 * Math.log(e - 10) - 305.0447927307;
    return "rgb(" + a(o) + "," + a(s) + "," + a(c) + ")";
  };
  function $m(t) {
    const e = Km(t);
    if (e && kr(t) && t.startsWith("light.") && kr(t) === "lightdial") {
      const a = e.pages[0].tabs || [], o = (s) => a.find((c) => c.mode === s);
      e.pages[0].space += As(t, "phys") + As(t, "physon"), e.pages[0].tabs = [{ name: "Dial", svg: Vm, mode: "phys" }, { name: "On and off", svg: jm, mode: "physon" }, o("dac"), o("") || { name: "Sliders", svg: fa, mode: "" }, o("colour")].filter(Boolean);
    } else e && kr(t) && (e.pages[0].space += As(t), e.pages[0].tabs = kp(e.pages[0].tabs));
    return e;
  }
  const Um = [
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
  ], Ym = (t) => {
    var e;
    return ((e = Um.find(([a]) => a.test(t.toLowerCase()))) == null ? void 0 : e[1]) || "mdi:creation";
  };
  function Zm(t) {
    var f;
    const e = Gt(t), a = ((f = k[t]) == null ? void 0 : f.state) === "on", o = (e.effect_list || []).filter((h) => h && !/^(none|off)$/i.test(h)), s = Object.keys(k).filter((h) => h.startsWith("scene.") && (Gt(h).entity_id || []).includes(t)).sort((h, y) => yt(h).localeCompare(yt(y)));
    if (!o.length && !s.length) return "";
    const c = (h, y, S, M, C) => '<button class="tfFx" type="button" aria-pressed="' + C + '" data-act="' + M + '"><span class="tfIcon"' + ke(S, y, h) + '></span><span class="tfFxName">' + W(h) + "</span></button>", d = (h, y) => '<div class="tfFxGroup"><div class="tfMoreGroupName">' + h + '</div><div class="tfFxGrid">' + y.join("") + "</div></div>";
    return '<div class="tfFxSpace">' + (o.length ? d("Effects", o.map((h) => c(h, Ym(h), "", Ht("light", "turn_on", t, { effect: h }), a && e.effect === h))) : "") + (s.length ? d("Scenes", s.map((h) => c(yt(h), Gt(h).icon || "mdi:palette", h, Ht("scene", "turn_on", h), !1))) : "") + "</div>";
  }
  function Km(t) {
    var c, d, f;
    const e = t.split(".")[0], a = k[t], o = a.attributes;
    if (!Pm.includes(e)) return null;
    const s = Xn.includes(e) || Ni.includes(e) ? mt(t) : oc(t);
    if (e === "light") {
      const h = a.state === "on", y = Nr(t), [S, M] = Lo(t), C = Bt("bright", t, h ? co(a) : 0), A = Bt("ctf", t, h && o.color_mode === "color_temp" ? o.color_temp_kelvin : null), H = Bt("huev", t, h && Sa.includes(o.color_mode) && o.hs_color ? o.hs_color[0] : null), I = y.includes("color_temp"), P = y.some((aa) => Sa.includes(aa)), L = X(t), J = (aa, qa, me, we) => '<div class="tfBar tfVBar ' + aa + '" data-axis="y" role="slider" tabindex="0" aria-orientation="vertical" aria-label="' + W(yt(t) + " " + qa.toLowerCase()) + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + Math.round(me) + '" data-drag="' + aa + "|" + W(t) + '">' + we + "</div>", rt = (aa, qa, me = "") => '<div class="tfVCol' + me + '">' + qa + "</div>", Q = !h && Ka[t] != null ? '<span class="tfVWas" aria-hidden="true" style="bottom:' + Ka[t] + '%"></span>' : "", R = rt("Brightness", J("bright", "Brightness", C, '<i style="height:' + C + '%"></i>' + Q + '<span class="tfBarIcon"' + ke("", "mdi:white-balance-sunny", "Brightness") + "></span>"));
      h && Na(t, o.color_mode === "color_temp" ? o.color_temp_kelvin : null, Sa.includes(o.color_mode) && o.hs_color ? o.hs_color[0] : null);
      const bt = Ur[t] || {}, Lt = A ?? bt.k ?? Math.round((S + M) / 2), Rt = H ?? bt.h ?? 0, pt = Math.max(0, Math.min(1, (Lt - S) / Math.max(1, M - S))), Ct = (aa, qa, me, we, la) => '<div class="tfBar tfVBar tfWheel ' + aa + (la ? "" : " tfWheelOff") + '" style="--f:' + Math.round(me * 1e4) / 1e4 + ";--pick:" + Go(aa, me) + ";background-image:" + wr(aa) + '" data-axis="y" role="slider" tabindex="0" aria-orientation="vertical" aria-label="' + W(yt(t) + " " + qa.toLowerCase()) + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + Math.round(we) + '" data-drag="' + aa + "|" + W(t) + '"><b></b>' + // off, Warmth keeps the same thin line as Brightness, across its marker where it was last (Matt, 8 Dec)
      (!la && aa === "ctf" ? '<span class="tfVWas tfVWasWheel" aria-hidden="true"></span>' : "") + "</div>", Zt = I ? rt("Warmth", Ct("ctf", "Warmth", pt, pt * 100, h && A != null), " tfVWarm") : "", Xt = P ? rt("Colour", Ct("huev", "Colour", Rt / 360, Rt / 3.6, h && H != null), " tfVColour") : "", fe = '<div class="tfVCols">' + R + (Zt || Xt ? '<div class="tfVSwap">' + Zt + Xt + "</div>" : "") + "</div>", be = L ? '<div class="tfLightPad"><div class="tfDacPad" data-dac="more:' + W(t) + '"></div></div>' : "", Kt = [P && { name: "Colour", svg: Em, mode: "colour" }, L && { name: "Dual Axis Controller", svg: Bm, mode: "dac" }, { name: "Sliders", svg: fa, mode: "" }].filter(Boolean), le = Zm(t), Je = { name: "Control", svg: fa, space: '<div class="tfMoreSpace tfLightSpace">' + fe + be + "</div>", rows: [], tabs: Kt.length > 1 || le ? Kt : [] };
      return { infoButton: !0, pages: le ? [Je, { name: "Effects", svg: Dm, space: le, rows: [] }] : [Je] };
    }
    if (e === "climate") {
      const h = o.target_temp_step || 0.5, y = Number(o.temperature), S = Number(o.target_temp_low), M = Number(o.target_temp_high), C = (P) => Ht("climate", "set_temperature", t, P), A = (P, L, J, rt, Q) => (L == null ? void 0 : L.length) && Po(P, ao(P, L.map((R) => ({ label: jt(R), act: Ht("climate", rt, t, { [Q]: R }), pressed: (J === "state" ? a.state : o[J]) === R })))), H = Number.isFinite(S) && Number.isFinite(M) && Po("Range", '<div class="tfMoreRange">' + Aa("Low", Ue(S) + " °C", C({ target_temp_low: S - h, target_temp_high: M }), C({ target_temp_low: S + h, target_temp_high: M })) + Aa("High", Ue(M) + " °C", C({ target_temp_low: S, target_temp_high: M - h }), C({ target_temp_low: S, target_temp_high: M + h })) + "</div>"), I = Number(o.humidity);
      return { pages: [{
        name: "Control",
        svg: fa,
        space: nc(Ue(o.current_temperature), "°C", [["Target", Number.isFinite(y) ? Ue(y) + " °C" : null], ["Humidity", o.current_humidity != null ? o.current_humidity + "%" : null], ["Action", o.hvac_action && jt(o.hvac_action)]]),
        rows: [
          Number.isFinite(y) && Aa("Target temperature", Ue(y) + " °C", C({ temperature: y - h }), C({ temperature: y + h })),
          H,
          A("Mode", o.hvac_modes, "state", "set_hvac_mode", "hvac_mode"),
          A("Fan", o.fan_modes, "fan_mode", "set_fan_mode", "fan_mode"),
          A("Swing", o.swing_modes, "swing_mode", "set_swing_mode", "swing_mode"),
          A("Preset", o.preset_modes, "preset_mode", "set_preset_mode", "preset_mode"),
          Number.isFinite(I) && o.min_humidity != null && Po("Humidity", Aa("Target humidity", I + "%", Ht("climate", "set_humidity", t, { humidity: I - 1 }), Ht("climate", "set_humidity", t, { humidity: I + 1 })))
        ]
      }] };
    }
    if (e === "fan") {
      const h = a.state === "on", y = Bt("fan", t, h && Number(o.percentage) || 0), S = o.percentage != null;
      return { pages: [{ name: "Control", svg: fa, space: jn(t, s), rows: S ? [
        rc("fan", t, y, yt(t) + " speed", y + "%", "mdi:fan"),
        o.oscillating != null && Po("Oscillate", ao("Oscillate", [{ label: "Off", act: Ht("fan", "oscillate", t, { oscillating: !1 }), pressed: !o.oscillating }, { label: "On", act: Ht("fan", "oscillate", t, { oscillating: !0 }), pressed: !!o.oscillating }])),
        o.direction && Po("Direction", ao("Direction", [["forward", "Forward"], ["reverse", "Reverse"]].map(([M, C]) => ({ label: C, act: Ht("fan", "set_direction", t, { direction: M }), pressed: o.direction === M })))),
        ((c = o.preset_modes) == null ? void 0 : c.length) && Po("Preset", ao("Preset", o.preset_modes.map((M) => ({ label: jt(M), act: Ht("fan", "set_preset_mode", t, { preset_mode: M }), pressed: o.preset_mode === M }))))
      ] : [xp(t, "fan", h)] }] };
    }
    if (e === "humidifier") {
      const h = Number(o.humidity);
      return { pages: [{ name: "Control", svg: fa, space: nc(String(o.current_humidity), "%", [["Target", Number.isFinite(h) ? h + "%" : null], ["Action", o.action && jt(o.action)]]), rows: [
        Number.isFinite(h) && Aa("Target humidity", h + "%", Ht("humidifier", "set_humidity", t, { humidity: h - 1 }), Ht("humidifier", "set_humidity", t, { humidity: h + 1 })),
        ((d = o.available_modes) == null ? void 0 : d.length) && Po("Mode", ao("Mode", o.available_modes.map((y) => ({ label: jt(y), act: Ht("humidifier", "set_mode", t, { mode: y }), pressed: o.mode === y }))))
      ] }] };
    }
    if (e === "water_heater") {
      const h = Number(o.temperature), y = o.target_temp_step || 1;
      return { pages: [{ name: "Control", svg: fa, space: nc(Ue(o.current_temperature).replace(/\.0$/, ""), "°C", [["Target", Number.isFinite(h) ? String(h).replace(/\.0$/, "") + " °C" : null], ["Mode", jt(o.operation_mode || a.state)]]), rows: [
        Number.isFinite(h) && Aa("Target temperature", h + " °C", Ht("water_heater", "set_temperature", t, { temperature: h - y }), Ht("water_heater", "set_temperature", t, { temperature: h + y })),
        ((f = o.operation_list) == null ? void 0 : f.length) && Po("Mode", ao("Mode", o.operation_list.map((S) => ({ label: jt(S), act: Ht("water_heater", "set_operation_mode", t, { operation_mode: S }), pressed: (o.operation_mode || a.state) === S })))),
        o.away_mode != null && Po("Away", ao("Away", [{ label: "Off", act: Ht("water_heater", "set_away_mode", t, { away_mode: !1 }), pressed: o.away_mode !== "on" }, { label: "On", act: Ht("water_heater", "set_away_mode", t, { away_mode: !0 }), pressed: o.away_mode === "on" }]))
      ] }] };
    }
    if (e === "alarm_control_panel") {
      const h = [...cu, ["armed_vacation", "Vacation", "alarm_arm_vacation", 32]].filter(([, , , M]) => !M || Me(t, M)), y = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "clear", "0", "back"], S = '<div class="tfMoreSpace tfMoreKeypad">' + wp() + '<div class="tfKeypad">' + y.map((M) => '<button type="button" data-key="' + M + '"' + (M === "back" ? ' aria-label="Delete"' : "") + ">" + (M === "clear" ? "Clear" : M === "back" ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22,3H7C6.31,3 5.77,3.35 5.41,3.88L0,12L5.41,20.11C5.77,20.64 6.31,21 7,21H22A2,2 0 0,0 24,19V5A2,2 0 0,0 22,3M22,19H7.07L2.4,12L7.06,5H22V19M10.41,17L14,13.41L17.59,17L19,15.59L15.41,12L19,8.41L17.59,7L14,10.59L10.41,7L9,8.41L12.59,12L9,15.59L10.41,17Z"/></svg>' : M) + "</button>").join("") + "</div></div>";
      return { pages: [{ name: "Control", svg: fa, space: S, rows: [yp(yt(t), h.map(([M, C, A]) => Cs("alarm_control_panel", A, t, C, a.state === M)))] }] };
    }
    if (e === "cover") {
      if (o.current_position == null) return { pages: [{ name: "Control", svg: fa, space: jn(t, s), rows: [ao(yt(t), [{ label: "Open", act: Ht("cover", "open_cover", t), pressed: a.state !== "closed" }, { label: "Close", act: Ht("cover", "close_cover", t), pressed: a.state === "closed" }])] }] };
      const h = a.state === "opening" || a.state === "closing", y = Wr(t), S = qr(t);
      return { pages: [{ name: "Control", svg: fa, space: '<div class="tfMoreSpace tfMoreArt"><div data-cover-art="' + W(t) + '"></div></div>', rows: [
        Me(t, zc) && $o(t, y),
        S != null && Po("Tilt", rc("tiltp", t, Bt("tiltp", t, S), yt(t) + " tilt", Math.round(Bt("tiltp", t, S)) + "%")),
        ao(yt(t), [Me(t, Qh) && { label: "Open", act: Ht("cover", "open_cover", t), disabled: y >= 100 && !h }, Me(t, eu) && { label: "Stop", act: Ht("cover", "stop_cover", t) }, Me(t, tu) && { label: "Close", act: Ht("cover", "close_cover", t), disabled: y <= 0 && !h }])
      ] }] };
    }
    if (e === "lock")
      return { pages: [{ name: "Control", svg: fa, space: jn(t, s), rows: [
        wp(),
        yp(yt(t), [Cs("lock", "lock", t, "Lock", a.state === "locked"), Cs("lock", "unlock", t, "Unlock", a.state === "unlocked"), Me(t, lu) && Cs("lock", "open", t, "Open", a.state === "open")].filter(Boolean))
      ] }] };
    if (e === "valve") {
      const h = a.state === "open";
      if (o.current_position == null) return { pages: [{ name: "Control", svg: fa, space: jn(t, s), rows: [ao(yt(t), [{ label: "Open", act: Ht("valve", "open_valve", t), pressed: h }, { label: "Close", act: Ht("valve", "close_valve", t), pressed: !h }])] }] };
      const y = Bt("valve", t, Number(o.current_position) || 0);
      return { pages: [{ name: "Control", svg: fa, space: jn(t, s), rows: [
        rc("valve", t, y, yt(t) + " position", Math.round(y) + "%", "mdi:valve"),
        ao(yt(t), [{ label: "Open", act: Ht("valve", "open_valve", t) }, Me(t, 8) && { label: "Stop", act: Ht("valve", "stop_valve", t) }, { label: "Close", act: Ht("valve", "close_valve", t) }])
      ] }] };
    }
    return { pages: [{ name: "Control", svg: fa, space: jn(t, s), rows: [xp(t, e, a.state === "on")] }] };
  }
  function Xm(t) {
    var S;
    const e = k[t], a = Gt(t), o = t.split(".")[0], s = (((S = Vn[o]) == null ? void 0 : S.call(Vn, a)) || []).filter(([, M]) => M != null && M !== ""), c = (M) => {
      const C = s.findIndex(([A]) => A === M);
      return C < 0 ? null : s.splice(C, 1)[0][1];
    }, d = (M) => {
      const C = String(M).match(/^(-?[\d.,]+)\s*(.*)$/);
      return C ? [C[1], C[2]] : [String(M), ""];
    }, f = () => [jt(String(e.state).replace(/_/g, " ")), ""];
    let h;
    o === "light" ? (c("Brightness"), h = e.state === "on" && Vo(t) ? [String(co(e)), "%"] : f()) : o === "climate" ? h = d(c("Current temperature") || Ue(a.current_temperature) + " °C") : o === "cover" ? (c("Position"), h = a.current_position != null ? [String(Ca(t)), "%"] : f()) : o === "humidifier" ? h = d(c("Current humidity") || e.state) : o === "vacuum" ? h = d(c("Battery") || e.state) : o === "plant" ? h = d(c("Moisture") || e.state) : ["media_player", "lock", "alarm_control_panel", "valve"].includes(o) ? h = f() : h = d(e.state + (a.unit_of_measurement ? " " + a.unit_of_measurement : ""));
    const y = s.length ? s.slice(0, 4) : [["State", Fe(t)]];
    return { big: h, lines: y };
  }
  function Jm(t) {
    var y, S, M, C, A, H, I;
    const e = k[t], a = i(), o = (y = a == null ? void 0 : a.entities) == null ? void 0 : y[t], s = o != null && o.device_id ? (S = a == null ? void 0 : a.devices) == null ? void 0 : S[o.device_id] : null, c = '<div class="tfMoreGraph"><div class="tfMoreGroupName">Last 24 hours</div><svg class="tfGraph tfDay" data-day="' + W(t) + '" role="img" aria-label="' + W(yt(t)) + ', last 24 hours"></svg></div>', d = (M = zt.areaOf) == null ? void 0 : M.call(zt, t), f = d && (((C = zt.rooms.find((P) => P.id === d)) == null ? void 0 : C.name) || ((H = (A = a == null ? void 0 : a.areas) == null ? void 0 : A[d]) == null ? void 0 : H.name)) || "", h = [
      ...((I = Vn[t.split(".")[0]]) == null ? void 0 : I.call(Vn, Gt(t))) || [],
      ["Changed", e.last_changed && li(Date.parse(e.last_changed))],
      ["Area", f],
      ["Device", s && (s.name_by_user || s.name)],
      ["Integration", (o == null ? void 0 : o.platform) && jt(o.platform.replace(/_/g, " "))],
      ["Entity", t]
    ].filter(([, P]) => P != null && P !== "");
    return c + '<div class="tfMoreRows">' + h.map(([P, L]) => '<div class="tfMoreRow"><span>' + W(P) + "</span><span>" + W(L) + "</span></div>").join("") + "</div>" + xm(t) + (s ? '<button class="tfDetailsBtn tfMoreLink" type="button" data-path="/config/devices/device/' + W(o.device_id) + '"><span>Device page</span>' + Zc + "</button>" : "");
  }
  const Qm = () => "";
  let sc = "";
  function lc(t) {
    var e;
    ut && (ut.details = t, zn(), (e = At.querySelector(t ? "[data-details-close]" : "[data-details]")) == null || e.focus({ preventScroll: !0 }));
  }
  const Ls = (t) => {
    const e = k[t], a = Ca(t), o = Wr(t);
    return { kind: Fc(e), name: yt(t), text: Fe(t), pos: a, target: Math.abs(o - a) > 0.5 ? o : null, moving: e.state === "opening" || e.state === "closing", tilt: qr(t) ?? 100, canSet: Me(t, zc) };
  };
  function cc(t) {
    t.querySelectorAll("[data-cover-art]").forEach((e) => {
      const a = e.dataset.coverArt, o = e.dataset.artKey || "more:" + a;
      let s = $a.get(o);
      s || (s = Ug({ onMove: (c) => Li(a, c), onSet: (c) => {
        Li(a, c), $n("pos", a);
      } }), s.coverId = a, $a.set(o, s)), e.replaceWith(s.el), s.update(Ls(a));
    });
  }
  const Lp = (t) => [...$a.values()].filter((e) => e.coverId === t), dc = () => $a.forEach((t) => {
    k[t.coverId] && t.update(Ls(t.coverId));
  }), Tp = () => {
    $a.forEach((t, e) => {
      t.el.isConnected || (t.destroy(), $a.delete(e));
    }), dc();
  };
  function zn() {
    var c, d;
    if (!ut || !(Sm(ut.id) || k[ut.id])) {
      At.hidden = !0;
      return;
    }
    if (xe().some((f) => f.endsWith("|" + ut.id))) {
      _o = !0, dc();
      return;
    }
    const t = _m(ut.id), e = At.querySelector(".tfMore");
    if (!t) {
      Es();
      return;
    }
    const a = gp(At), o = Qm(ut.id), s = ut.frame ? ut.frame.wide : ut.id.startsWith("summary:") || ut.id.startsWith("group:");
    if (At.hidden || !e || t.length !== Bo.length || e.classList.contains("wide") !== s) {
      const f = fc ? ut.scroll || 0 : !At.hidden && e ? e.scrollTop : 0;
      if (At.innerHTML = '<div class="tfMorePair' + (At.hidden ? "" : " still") + '" role="dialog" aria-modal="true" aria-labelledby="tfMoreTitle"><section class="tfMore' + (s ? " wide" : "") + '"' + (ut.frame ? ' style="height:' + ut.frame.h + 'px"' : "") + ' tabindex="-1">' + t.join("") + "</section></div>", sc = o, At.classList.toggle("wide", s), At.hidden = !1, ac(), cc(At), Sp(At), Et(At), Ua(At), At.querySelectorAll("[data-day]").forEach((h) => Hp(h.dataset.day, h, ut.at)), Bp(At), f && (At.querySelector(".tfMore").scrollTop = f), Dp(), Ql(At, a), !At.contains(r.activeElement)) {
        const h = At.querySelector("[data-more-close]");
        (c = h != null && h.offsetParent ? h : At.querySelector(".tfMore")) == null || c.focus({ preventScroll: !0 });
      }
    } else {
      if (t.forEach((f, h) => {
        var C, A;
        if (f === Bo[h] || f.includes("data-cover-art") || e.children[h].contains((A = (C = r.activeElement) == null ? void 0 : C.matches) != null && A.call(C, "input,select") ? r.activeElement : null)) return;
        if (xe().some((H) => e.children[h].querySelector('[data-drag="' + CSS.escape(H) + '"]'))) {
          _o = !0;
          return;
        }
        const y = document.createElement("div");
        y.innerHTML = f;
        const S = [...e.children[h].querySelectorAll(".tfMoreCtl,.tfMorePage")].map((H) => H.scrollTop), M = tc(e.children[h], y.firstElementChild);
        M.querySelectorAll(".tfMoreCtl,.tfMorePage").forEach((H, I) => {
          S[I] && (H.scrollTop = S[I]);
        }), Ua(M), Bp(M), Sp(M), Et(M);
      }), o !== sc) {
        const f = At.querySelector(".tfMoreSideBody");
        f && (f.innerHTML = o), sc = o;
      }
      e.querySelectorAll("[data-day]").forEach((f) => {
        f.innerHTML || Hp(f.dataset.day, f, ut.at);
      }), Dp(), At.contains(r.activeElement) || Ql(At, a);
    }
    (d = At.querySelector(".tfMorePair")) == null || d.classList.toggle("details", !!(ut.details && o)), Bo = t, dc();
  }
  function Dp() {
    const t = At.querySelector("[data-more-pages]");
    !t || !ut || (t.scrollTo({ left: (ut.page || 0) * t.clientWidth, behavior: "instant" }), hc(), pc(t));
  }
  function pc(t) {
    const e = t.children[(ut == null ? void 0 : ut.page) || 0];
    e && (t.style.height = e.scrollHeight + "px");
  }
  function hc() {
    var c;
    const t = (ut == null ? void 0 : ut.page) || 0;
    At.querySelectorAll("[data-more-page]").forEach((d) => {
      const f = Number(d.dataset.morePage) === t && (d.dataset.moreMode == null || d.dataset.moreMode === (ut.mode || ""));
      if (d.hasAttribute("data-more-toggle")) {
        d.setAttribute("aria-pressed", String(f));
        return;
      }
      d.setAttribute("aria-selected", String(f)), d.tabIndex = f ? 0 : -1;
    }), (c = At.querySelector("[data-more-pages]")) == null || c.classList.toggle("tfMoreHold", !!ut.mode && t === 0);
    const e = At.querySelector(".tfMoreDrop"), a = e == null ? void 0 : e.querySelector('.tfMoreDropMenu [aria-selected="true"] svg');
    a && (e.querySelector(".tfMoreDropNow").innerHTML = a.outerHTML);
    const o = At.querySelector(".tfMorePageIcons>.rubberIndicator"), s = At.querySelector('.tfMorePageIcons>[aria-selected="true"]');
    o && (s != null && s.offsetWidth) ? (o.style.transition = "none", o.style.left ? Fi(o, o.offsetLeft, o.offsetWidth, s.offsetLeft, s.offsetWidth) : (o.style.left = s.offsetLeft + "px", o.style.width = s.offsetWidth + "px")) : o && (o.style.width = "0");
  }
  function t0(t, e) {
    var o, s;
    const a = At.querySelector("[data-more-pages]");
    !a || !ut || (ut.page = Math.max(0, Math.min((ut.pages || 2) - 1, t)), a.scrollTo({ left: ut.page * a.clientWidth, behavior: (o = window.matchMedia) != null && o.call(window, "(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" }), hc(), pc(a), e && ((s = At.querySelector('.tfMoreDots [aria-selected="true"]')) == null || s.focus({ preventScroll: !0 })));
  }
  function Ts(t, e, a) {
    ut && (e != null && e !== (ut.mode || "") && (ut.mode = e, At.querySelectorAll(".tfMorePage").forEach((o) => {
      o.dataset.mode = e;
    })), t0(t, a));
  }
  let Gn = null;
  At.addEventListener("touchstart", (t) => {
    var a, o, s, c;
    const e = t.touches[0];
    Gn = (o = (a = t.target).closest) != null && o.call(a, "[data-more-pages]") && !((c = (s = t.target).closest) != null && c.call(s, "[data-drag],[data-blocks],.tfDacPad,[data-cover-art],.tfPhys")) && t.touches.length === 1 ? { x: e.clientX, y: e.clientY } : null;
  }, { passive: !0 }), At.addEventListener("touchend", (t) => {
    if (!Gn || !ut || (ut.page || 0) !== 0 || !At.querySelector("[data-more-mode]")) {
      Gn = null;
      return;
    }
    const e = t.changedTouches[0], a = e.clientX - Gn.x, o = e.clientY - Gn.y;
    if (Gn = null, Math.abs(a) < 40 || Math.abs(a) < Math.abs(o) * 1.5) return;
    const s = [...At.querySelectorAll(".tfMoreDots [data-more-mode]")].map((d) => d.dataset.moreMode), c = s.indexOf(ut.mode || "");
    a > 0 && c > 0 ? Ts(0, s[c - 1]) : a < 0 && ut.mode && c < s.length - 1 && Ts(0, s[c + 1]);
  }, { passive: !0 });
  let Ep = 0;
  At.addEventListener("scroll", (t) => {
    var a;
    const e = t.target;
    !((a = e.matches) != null && a.call(e, "[data-more-pages]")) || !ut || (clearTimeout(Ep), Ep = setTimeout(() => {
      if (!ut) return;
      const o = Math.round(e.scrollLeft / Math.max(1, e.clientWidth));
      o !== (ut.page || 0) && (ut.page = o, hc(), pc(e));
    }, 80));
  }, !0);
  function uc(t) {
    var a;
    const e = At.querySelector(".tfMoreDrop");
    e && (e.classList.toggle("open", t), e.querySelector(".tfMoreDropBtn").setAttribute("aria-expanded", String(t)), t && ((a = e.querySelector('.tfMoreDropMenu [aria-selected="true"]')) == null || a.focus({ preventScroll: !0 })));
  }
  At.addEventListener("click", (t) => {
    var a, o;
    const e = (o = (a = t.target).closest) == null ? void 0 : o.call(a, ".tfMoreDropBtn");
    if (e) {
      t.stopPropagation(), uc(!e.parentElement.classList.contains("open"));
      return;
    }
    uc(!1);
  }, !0), At.addEventListener("input", (t) => {
    var e, a;
    (a = (e = t.target).matches) != null && a.call(e, "[data-code]") && ut && (ut.code = t.target.value);
  }), At.addEventListener("click", (t) => {
    const e = t.target.closest("[data-key]"), a = t.target.closest("[data-coded]");
    if (!ut || !(e || a)) return;
    const o = At.querySelector("[data-code]");
    if (e) {
      const h = e.dataset.key, y = ut.code || "";
      ut.code = h === "clear" ? "" : h === "back" ? y.slice(0, -1) : (y + h).slice(0, 12), o && (o.value = ut.code);
      return;
    }
    const [s, c, d] = a.dataset.coded.split("|"), f = ut.code;
    ut.code = "", o && (o.value = ""), ea(s, c, d, f ? { code: f } : null).catch(() => {
    });
  }), setInterval(() => {
    ut && zn();
  }, 15 * 1e3);
  function Ds(t, e) {
    var s, c;
    const a = !!(ut && e && At.contains(e)), o = a && At.querySelector(".tfMore");
    if (a && (ut.scroll = o.scrollTop), a && !ut.under) {
      const d = At.querySelector(".tfMorePair"), f = { more: ut, parts: Bo, opener: e };
      d.classList.add("still"), d.style.transform = "", d.inert = !0, wo.innerHTML = "", wo.appendChild(d), wo.classList.toggle("wide", At.classList.contains("wide")), wo.hidden = !1, At.hidden = !0, At.innerHTML = "", ut = { id: t, opener: e, back: null, frame: null, under: f, at: Number((s = e == null ? void 0 : e.dataset) == null ? void 0 : s.at) || null, mode: kr(t) ? "phys" : "" }, mc();
      return;
    }
    ut = { id: t, opener: a ? ut.opener : e, back: a ? ut : null, frame: a ? ut.frame || { wide: o.classList.contains("wide"), h: o.offsetHeight } : null, under: a ? ut.under : null, at: Number((c = e == null ? void 0 : e.dataset) == null ? void 0 : c.at) || null, mode: kr(t) ? "phys" : "" }, mc();
  }
  let fc = !1;
  function mc() {
    Bo = [], fc = !At.hidden, $a.forEach((t, e) => {
      e !== ut.id && At.contains(t.el) && (t.destroy(), $a.delete(e));
    }), zn(), fc = !1;
  }
  function Es() {
    if (!ut) return;
    const t = ut;
    B1(At, () => {
      ut === t && gc();
    });
  }
  function gc() {
    var o, s, c, d, f, h, y, S;
    const t = ut == null ? void 0 : ut.opener, e = ut == null ? void 0 : ut.under;
    ut = null, $a.forEach((M, C) => {
      At.contains(M.el) && (M.destroy(), $a.delete(C));
    }), B.forEach((M, C) => {
      /^more2?:/.test(C) && B.delete(C);
    }), At.hidden = !0, At.innerHTML = "";
    const a = { preventScroll: !0 };
    if (e) {
      const M = wo.firstElementChild;
      ut = e.more, Bo = e.parts, M && (M.inert = !1, At.appendChild(M)), At.classList.toggle("wide", wo.classList.contains("wide")), wo.hidden = !0, wo.innerHTML = "", At.hidden = !1;
      const C = At.querySelector(".tfMore");
      C && (C.scrollTop = ut.scroll || 0), zn(), (s = (o = e.opener) != null && o.isConnected ? e.opener : At.querySelector("[data-more-close]")) == null || s.focus(a);
      return;
    }
    t != null && t.isConnected ? t.focus(a) : (c = t == null ? void 0 : t.dataset) != null && c.more ? (d = N.querySelector('[data-more="' + CSS.escape(t.dataset.more) + '"]')) == null || d.focus(a) : (f = t == null ? void 0 : t.dataset) != null && f.summary ? (h = N.querySelector('[data-summary="' + CSS.escape(t.dataset.summary) + '"]')) == null || h.focus(a) : (y = t == null ? void 0 : t.hasAttribute) != null && y.call(t, "data-favs-edit") && ((S = N.querySelector("[data-favs-edit]")) == null || S.focus(a));
  }
  const e0 = { moisture: "moisture", light: "light", brightness: "light", temperature: "temperature", fertility: "fertility", conductivity: "fertility" };
  function a0(t) {
    const e = String(Gt(t).problem || ""), a = "sensor." + t.split(".")[1] + "_";
    return e === "none" ? [] : e.split(",").map((o) => o.trim().split(" ")).map(([o, s]) => {
      const c = e0[o], d = a + c;
      if (!c || !k[d] || !mn[c]) return "";
      const f = Gt(d).unit_of_measurement || "", [h, y] = mn[c], S = s === "low";
      return '<div class="tfMoreGroup tfPlantProblem"><div class="tfMoreGroupName">' + W(yt(d)) + '</div><svg class="tfGraph tfPlantGraph" data-plant-graph="' + W(d) + '" data-guide="' + (S ? h : y) + '" data-guide-word="' + W("Wants " + (S ? "" : "up to ") + (S ? h : y).toLocaleString() + (f === "%" ? "%" : f ? " " + f : "") + (S ? " or more" : "")) + '" role="img" aria-label="' + W(yt(d)) + ', last 24 hours"></svg></div>';
    }).filter(Boolean);
  }
  const Bp = (t) => t.querySelectorAll("[data-plant-graph]").forEach((e) => Np(e.dataset.plantGraph, e, { guide: Number(e.dataset.guide), guideWord: e.dataset.guideWord }).then(() => yd(e)));
  function bc(t, e, a, o = {}) {
    const s = e.map((P) => P[1]).concat(o.guide != null ? [o.guide] : []), c = o.zero ? 0 : Math.min(...s), d = Math.max(...s), f = Math.max(120, t.clientWidth || 260), h = Math.max(60, t.clientHeight || 130), y = 8, S = h - 20, M = Date.now() - 24 * 3600 * 1e3, C = 24 * 3600 * 1e3, A = (P) => Math.max(0, Math.min(f, (P - M) / C * f)), H = (P) => d === c ? (y + S) / 2 : S - (P - c) / (d - c) * (S - y);
    let I = "M" + A(e[0][0]).toFixed(1) + " " + H(e[0][1]).toFixed(1);
    if (e.length > 2) I = Du(e.map((P) => [A(P[0]), H(P[1])]));
    else for (let P = 1; P < e.length; P++) I += o.smooth ? "L" + A(e[P][0]).toFixed(1) + " " + H(e[P][1]).toFixed(1) : "H" + A(e[P][0]).toFixed(1) + "V" + H(e[P][1]).toFixed(1);
    t.setAttribute("viewBox", "0 0 " + f + " " + h), t.setAttribute("aria-label", a), t.innerHTML = Eu(f, y, S) + '<path d="' + I + "V" + S + "H" + A(e[0][0]).toFixed(1) + 'Z" fill="' + (o.colour || "var(--primary)") + '" fill-opacity=".14"/><path d="' + I + '" fill="none" stroke="' + (o.colour || "var(--primary)") + '" stroke-width="' + je.graphs.weight + '" stroke-linejoin="round" stroke-linecap="round"/><text x="0" y="' + (h - 4) + '">24 h ago</text><text x="' + f + '" y="' + (h - 4) + '" text-anchor="end">Now</text>' + (o.guide != null ? '<line class="tfGuide" x1="0" x2="' + f + '" y1="' + H(o.guide).toFixed(1) + '" y2="' + H(o.guide).toFixed(1) + '"/><text class="tfGuideWord" x="' + f + '" y="' + (H(o.guide) < 20 ? H(o.guide) + 14 : H(o.guide) - 5).toFixed(1) + '" text-anchor="end">' + W(o.guideWord || "") + "</text>" : "");
  }
  const Pp = { lock: ["unlocked", "open", "opening"], cover: ["open", "opening", "closing"], valve: ["open", "opening", "closing"], vacuum: ["cleaning", "returning"] }, o0 = (t, e) => {
    const a = t.split(".")[0];
    return Pp[a] ? Pp[a].includes(e) : a === "alarm_control_panel" || a === "climate" || a === "media_player" ? !["off", "standby", "disarmed", "unavailable", "unknown"].includes(e) : e === "on";
  }, r0 = (t) => {
    const e = t.split(".")[0], a = Gt(t).device_class;
    return e === "binary_sensor" ? { moisture: "Wet", smoke: "Smoke", gas: "Gas", carbon_monoxide: "Carbon monoxide", safety: "Unsafe" }[a] || (zs.includes(a) ? "Open" : "On") : { lock: "Unlocked", cover: "Open", valve: "Open", vacuum: "Cleaning", alarm_control_panel: "Armed" }[e] || "On";
  }, Rp = /* @__PURE__ */ new Map();
  let n0 = 0;
  async function i0(t) {
    var s;
    let e = Rp.get(t);
    if (!e || Date.now() - e.at > 60 * 1e3) {
      let c = [];
      if (xo(t) && Number.isFinite(Number((s = k[t]) == null ? void 0 : s.state))) c = Op(t).map(([d, f]) => [d, String(f)]);
      else try {
        const d = await U({ type: "history/history_during_period", start_time: new Date(Date.now() - 864e5).toISOString(), entity_ids: [t], minimal_response: !0, no_attributes: !0, significant_changes_only: !1 });
        c = ((d == null ? void 0 : d[t]) || []).map((f) => [f.lu != null ? f.lu * 1e3 : Date.parse(f.last_updated || f.last_changed), String(f.s ?? f.state)]).filter(([f]) => Number.isFinite(f));
      } catch {
      }
      c.length || (c = (vi || []).filter((d) => d.entity_id === t).map((d) => [d.when * 1e3, String(d.state)])), e = { at: Date.now(), pts: c }, Rp.set(t, e);
    }
    const a = k[t], o = e.pts.slice().sort((c, d) => c[0] - d[0]);
    return a && (!o.length || o[o.length - 1][1] !== a.state) && o.push([Date.parse(a.last_changed) || Date.now(), a.state]), o;
  }
  async function Hp(t, e, a) {
    const o = await i0(t);
    if (!e.isConnected) return;
    const s = o.map(([rt, Q]) => [rt, Number(Q)]);
    if (o.length > 1 && s.every(([, rt]) => Number.isFinite(rt))) {
      bc(e, s, yt(t) + ", last 24 hours");
      return;
    }
    const c = Date.now(), d = c - 864e5, f = Math.max(200, e.clientWidth || 360), h = 62, y = (rt) => Math.max(0, Math.min(f, (rt - d) / 864e5 * f)), S = [];
    let M = null;
    o.forEach(([rt, Q]) => {
      const R = o0(t, Q);
      R && M == null ? M = Math.max(rt, d) : !R && M != null && (S.push([M, Math.max(rt, d)]), M = null);
    }), M != null && S.push([M, c]);
    const C = ul(t) ? "var(--danger)" : t.startsWith("light.") ? "#ffaa00" : "var(--primary)", A = r0(t), H = "tfDayClip" + ++n0, I = S.map(([rt, Q]) => A + (Q >= c - 1e3 && rt <= d + 1e3 ? " all day" : Q >= c - 1e3 ? " since " + _a(rt) : rt <= d + 1e3 ? " until " + _a(Q) : " " + _a(rt) + "–" + _a(Q)));
    let P = "", L = -1 / 0;
    S.forEach(([rt], Q) => {
      const R = I[Q].length * 5.4, bt = Math.min(y(rt), f - R);
      bt < L + 8 || (P += '<text x="' + bt.toFixed(1) + '" y="10">' + W(I[Q]) + "</text>", L = bt + R);
    });
    let J = '<text x="' + f + '" y="' + (h - 2) + '" text-anchor="end">Now</text>';
    [0, 6, 12, 18].forEach((rt) => {
      let Q = new Date(c).setHours(rt, 0, 0, 0);
      Q > c && (Q -= 864e5), y(Q) > 8 && y(Q) < f - 34 && (J += '<text x="' + y(Q).toFixed(1) + '" y="' + (h - 2) + '" text-anchor="middle">' + String(rt).padStart(2, "0") + "</text>");
    }), e.setAttribute("viewBox", "0 0 " + f + " " + h), e.setAttribute("aria-label", yt(t) + ", last 24 hours: " + (I.length ? I.join(", ") : "no changes")), e.innerHTML = '<clipPath id="' + H + '"><rect x="0" y="18" width="' + f + '" height="26" rx="8"/></clipPath>' + P + '<rect x="0" y="18" width="' + f + '" height="26" rx="8" fill="var(--text)" fill-opacity=".1"/><g clip-path="url(#' + H + ')">' + S.map(([rt, Q]) => '<rect x="' + y(rt).toFixed(1) + '" y="18" width="' + Math.max(2, y(Q) - y(rt)).toFixed(1) + '" height="26" fill="' + C + '"/>').join("") + "</g>" + (a && a >= d ? '<line x1="' + y(a).toFixed(1) + '" x2="' + y(a).toFixed(1) + '" y1="13" y2="49" stroke="var(--text)" stroke-width="2" stroke-linecap="round"/>' : "") + J;
  }
  function Op(t) {
    var o;
    const e = Number((o = k[t]) == null ? void 0 : o.state), a = Date.now();
    if (Gt(t).state_class === "total_increasing") {
      const s = (/* @__PURE__ */ new Date()).setHours(0, 0, 0, 0), c = Math.max(1, a - s);
      return [...Array(49)].map((d, f) => s + c * f / 48).map((d) => [d, Math.round(e * Math.pow((d - s) / c, 1.3) * 100) / 100]);
    }
    if (xo(t) && t.endsWith("_moisture")) return [...Array(48)].map((s, c) => [a - (48 - c) * 30 * 60 * 1e3, Math.round((e + 22 * Math.pow(1 - c / 48, 1.2)) * 10) / 10]);
    if (xo(t) && t.endsWith("_light")) {
      const s = (d) => {
        const f = new Date(d).getHours() + new Date(d).getMinutes() / 60;
        return Math.max(0, Math.sin((f - 6) / 14 * Math.PI));
      }, c = (d) => 0.8 + 0.2 * s(d);
      return [...Array(48)].map((d, f) => a - (48 - f) * 30 * 60 * 1e3).map((d) => [d, Math.round(e * c(d) / c(a))]);
    }
    return [...Array(48)].map((s, c) => [a - (48 - c) * 30 * 60 * 1e3, Math.round(e * (0.96 + 0.04 * Math.sin(c / 6)) * 10) / 10]);
  }
  async function Np(t, e, a = {}) {
    var H, I;
    let o = Br.get(t);
    if (t.endsWith("_solar_power")) o = { at: Date.now(), points: Xp() };
    else if (xo(t)) o = { at: Date.now(), points: Op(t) };
    else if (!o || Date.now() - o.at > 5 * 60 * 1e3) {
      try {
        const P = new Date(Date.now() - 864e5).toISOString(), L = await U({ type: "history/history_during_period", start_time: P, entity_ids: [t], minimal_response: !0, no_attributes: !0, significant_changes_only: !1 }), J = ((L == null ? void 0 : L[t]) || []).map((rt) => [rt.lu != null ? rt.lu * 1e3 : Date.parse(rt.last_updated || rt.last_changed), Number(rt.s ?? rt.state)]).filter(([rt, Q]) => Number.isFinite(rt) && Number.isFinite(Q));
        o = { at: Date.now(), points: J };
      } catch {
        o = { at: Date.now(), points: [] };
      }
      Br.set(t, o);
    }
    const s = e || N.querySelector('[data-graph="' + CSS.escape(t) + '"]');
    if (!s) return;
    const c = k[t], d = ((H = c == null ? void 0 : c.attributes) == null ? void 0 : H.unit_of_measurement) || "", f = o.points.slice(), h = Number(c == null ? void 0 : c.state);
    if (Number.isFinite(h) && !t.endsWith("_solar_power") && f.push([Date.now(), h]), f.length < 2) {
      s.setAttribute("aria-label", yt(t) + ": no history for the last 24 hours"), s.innerHTML = '<text x="0" y="16">No history for the last 24 hours</text>';
      return;
    }
    const y = f.map((P) => P[1]), S = Math.min(...y), M = Math.max(...y), C = (P) => P.toLocaleString(void 0, { maximumFractionDigits: Math.abs(P) >= 100 ? 0 : 1 }), A = ((I = c == null ? void 0 : c.attributes) == null ? void 0 : I.state_class) === "total_increasing";
    bc(s, f, yt(t) + ", last 24 hours: " + (A ? "+" + C(y[y.length - 1] - y[0]) : S === M ? C(S) : C(S) + " to " + C(M)) + (d ? " " + d : ""), { smooth: t.endsWith("_solar_power"), zero: t.endsWith("_solar_power"), ...a });
  }
  function Ip() {
    const t = N == null ? void 0 : N.querySelector("[data-solar]");
    if (!t) return;
    const e = Xp();
    bc(t, e, "Solar, last 24 hours: up to " + Ue(Math.max(...e.map((a) => a[1])), 1) + " kW", { smooth: !0, zero: !0, colour: "#ffaa00" });
  }
  function s0(t, e) {
    const a = e.entity_id, o = Fo.get(a) || {}, s = { open_cover: 100, close_cover: 0, set_cover_position: e.position, toggle: Ca(a) > 0 ? 0 : 100 }[t], c = { open_cover_tilt: 100, close_cover_tilt: 0, set_cover_tilt_position: e.tilt_position }[t];
    s != null && (o.pos = s), c != null && (o.tilt = c), t === "stop_cover" && (delete o.pos, delete o.tilt), t === "stop_cover_tilt" && delete o.tilt, o.at = Date.now(), Fo.set(a, o);
  }
  function Fp(t, e, a) {
    var s;
    const o = a == null ? void 0 : a.entity_id;
    return t !== "light" || typeof o != "string" || !Ka[o] || !Vo(o) || a.brightness_pct != null || a.brightness != null ? [e, a] : e !== "turn_on" && !(e === "toggle" && ((s = k[o]) == null ? void 0 : s.state) !== "on") ? [e, a] : ["turn_on", { ...a, brightness_pct: Ka[o] }];
  }
  function ea(t, e, a, o) {
    let s = { entity_id: a, ...o || {} };
    return [e, s] = Fp(t, e, s), t === "cover" && s0(e, s), Hr[a] = (Hr[a] || 0) + 1, $e.set(ru, JSON.stringify(Hr)), Ui.call(t, e, s) ? Promise.resolve() : Promise.resolve(K(t, e, s));
  }
  function vc(t) {
    const [e, a, o, s] = t.split("|");
    ea(e, a, o, s ? JSON.parse(s) : null).catch(() => {
    });
  }
  function Li(t, e) {
    za.set("pos|" + t, e), Vt("pos|" + t), Ha.delete(t), Bo = Bo.map(() => ""), [N, At].forEach((o) => o.querySelectorAll('[data-blocks="' + CSS.escape(t) + '"]').forEach((s) => is(s, e)));
    const a = N.querySelector('.tfAction[data-k="' + CSS.escape(t) + '"] .tfName .activityRowMeta');
    if (a && (a.textContent = Math.round(e) + "%"), (ut == null ? void 0 : ut.id) === t) {
      const o = At.querySelector(".tfMoreState"), s = At.querySelector(".tfMoreSub");
      o && (o.textContent = Math.round(e) + "%", o.classList.add("live")), s && (s.textContent = "Currently " + Ca(t) + "%");
    }
    Lp(t).forEach((o) => o.update(Ls(t)));
  }
  const l0 = (t, e) => {
    const a = t.shiftKey ? 10 : 1, o = { ArrowUp: e + a, ArrowRight: e + a, ArrowDown: e - a, ArrowLeft: e - a, PageUp: e + 25, PageDown: e - 25, Home: 0, End: 100 }[t.key];
    return o == null ? null : Math.max(0, Math.min(100, Math.round(o)));
  };
  function c0(t, e) {
    var I;
    const a = t.dataset.blocks;
    (I = t.setPointerCapture) == null || I.call(t, e.pointerId), ba.add("pos|" + a), C("pos|" + a);
    const o = (P) => {
      const L = t.getBoundingClientRect();
      return Math.max(0, Math.min(100, (P.clientX - L.left) / L.width * 100));
    }, s = o(e), c = e.clientX;
    let d = !1, f = Wr(a), h = s, y = 0;
    const S = () => {
      f = Math.abs(h - f) < 0.2 ? h : f + (h - f) * 0.14, Li(a, f), y = requestAnimationFrame(S);
    }, M = () => {
      d || (d = !0, t.classList.add("fine"), y = requestAnimationFrame(S));
    }, C = setTimeout(M, 350), A = (P) => {
      h = o(P), Math.abs(P.clientX - c) > 6 && (clearTimeout(C), M());
    }, H = () => {
      clearTimeout(C), cancelAnimationFrame(y), t.removeEventListener("pointermove", A), t.removeEventListener("pointerup", H), t.removeEventListener("pointercancel", H), t.classList.remove("fine"), ba.delete("pos|" + a), Li(a, d ? Math.round(f) : (Math.min(3, Math.floor(s / 25)) + 1) * 25), $n("pos", a);
    };
    t.addEventListener("pointermove", A), t.addEventListener("pointerup", H), t.addEventListener("pointercancel", H);
  }
  function Wp(t) {
    var e;
    ee = t.dataset.area, N.querySelectorAll(".tfAreaPanel").forEach((a) => {
      var s;
      const o = a === t;
      a.classList.toggle("active", o), a.setAttribute("aria-expanded", String(o)), (s = a.querySelector(".panelExpanded")) == null || s.toggleAttribute("inert", !o);
    }), Ha.set("areas", yr(((e = N.querySelector('[data-k="areas"]')) == null ? void 0 : e.style.order) || 1)), setTimeout(() => _l(!0), 340);
  }
  function qp(t) {
    const e = N.querySelector('.tfAreas[data-k="areas"]');
    if (!e || !t || t === ee) return;
    const a = e.querySelector(".tfAreaStage>.tfRoomTile"), o = a && !Ze() ? a.cloneNode(!0) : null, s = uo().map((y) => y.id), c = s.indexOf(t) > s.indexOf(ee) ? 1 : -1;
    ee = t;
    const d = yr(e.style.order || 1);
    Ha.set("areas", d), bp(e, d);
    const f = N.querySelector('.tfAreas[data-k="areas"] .tfAreaStage'), h = f == null ? void 0 : f.querySelector(":scope>.tfRoomTile");
    !f || Ze() || (f.style.setProperty("--dir", c), o && (o.classList.add("tfAreaGoing"), o.inert = !0, o.setAttribute("aria-hidden", "true"), f.appendChild(o), setTimeout(() => o.remove(), 340), clearTimeout(lo), lo = setTimeout(() => {
      lo = 0, _o && He();
    }, 340)), h && (h.classList.add("tfAreaLand"), h.addEventListener("animationend", () => h.classList.remove("tfAreaLand"), { once: !0 })));
  }
  const d0 = 40;
  function p0(t) {
    var f, h;
    if (t.pointerType === "mouse" || !t.isPrimary || !((h = (f = t.target).closest) != null && h.call(f, ".tfAreaStage")) || !Hd.matches) return;
    const e = t.clientX, a = t.clientY, o = t.pointerId;
    let s = null;
    const c = (y) => {
      y.pointerId === o && !s && Math.hypot(y.clientX - e, y.clientY - a) >= zi && (s = Math.abs(y.clientX - e) > Math.abs(y.clientY - a) ? "x" : "y");
    }, d = (y) => {
      if (y.pointerId !== o) return;
      removeEventListener("pointermove", c, !0), removeEventListener("pointerup", d, !0), removeEventListener("pointercancel", d, !0);
      const S = y.clientX - e;
      if (y.type !== "pointerup" || s !== "x" || Math.abs(S) < d0) return;
      const M = (H) => {
        H.stopPropagation(), H.preventDefault();
      };
      r.addEventListener("click", M, { capture: !0, once: !0 }), setTimeout(() => r.removeEventListener("click", M, !0), 400);
      const C = uo(), A = C[C.findIndex((H) => H.id === ee) + (S < 0 ? 1 : -1)];
      A && qp(A.id);
    };
    addEventListener("pointermove", c, !0), addEventListener("pointerup", d, !0), addEventListener("pointercancel", d, !0);
  }
  const ln = {
    bright: { value: (t, e) => Math.round(e * 100), text: (t, e) => e ? e + "%" : "Off", send: (t, e) => e > 0 ? ["light", "turn_on", { brightness_pct: e }] : ["light", "turn_off", {}] },
    ct: { value: (t, e) => {
      const [a, o] = Lo(t);
      return Math.round(a + e * (o - a));
    }, text: (t, e) => e.toLocaleString() + "k", send: (t, e) => ["light", "turn_on", { color_temp_kelvin: e }] },
    hue: { value: (t, e) => Math.round(e * 360), text: () => "Colour", send: (t, e) => {
      var a;
      return ["light", "turn_on", { hs_color: [e, Math.max(60, ((a = Gt(t).hs_color) == null ? void 0 : a[1]) || 100)] }];
    } },
    pos: { value: (t, e) => Math.round(e * 100), text: (t, e) => Math.round(e) + "%", send: (t, e) => ["cover", "set_cover_position", { position: Math.round(e) }] },
    tilt: { value: (t, e) => Math.round(e * 100), text: (t, e) => "Tilt " + e + "%", send: (t, e) => ["cover", "set_cover_tilt_position", { tilt_position: e }] },
    vol: { value: (t, e) => Math.round(e * 100) / 100, text: (t, e) => Math.round(e * 100) + "%", send: (t, e) => ["media_player", "volume_set", { volume_level: e }] },
    // the redrawn popups' tracks (17 Nov): warmth flipped (cold at the left), a fan's speed, a valve's position, a
    // cover's tilt as a level
    ctf: {
      value: (t, e) => {
        const [a, o] = Lo(t);
        return Math.round(a + Yr(e) * (o - a));
      },
      /* the wheel: 0 the warmest, 1 the coolest, 2 the warmest again */
      text: (t, e) => e.toLocaleString() + "k",
      send: (t, e) => ["light", "turn_on", { color_temp_kelvin: e }]
    },
    fan: { value: (t, e) => {
      const a = Gt(t).percentage_step || 1;
      return Math.round(e * 100 / a) * a;
    }, text: (t, e) => Math.round(e) + "%", send: (t, e) => ["fan", "set_percentage", { percentage: Math.round(e) }] },
    valve: { value: (t, e) => Math.round(e * 100), text: (t, e) => e + "%", send: (t, e) => ["valve", "set_valve_position", { position: e }] },
    tiltp: { value: (t, e) => Math.round(e * 100), text: (t, e) => e + "%", send: (t, e) => ["cover", "set_cover_tilt_position", { tilt_position: e }] },
    // the light popup's vertical colour (17 Nov): red at the top, through the spectrum, to red at the bottom
    huev: { value: (t, e) => Math.round((e % 1 + 1) % 1 * 360) % 360, text: () => "Colour", send: (t, e) => {
      var a;
      return ["light", "turn_on", { hs_color: [e, Math.max(60, ((a = Gt(t).hs_color) == null ? void 0 : a[1]) || 100)] }];
    } }
  };
  function h0(t, e, a, o, s, c) {
    const d = e + "|" + a;
    ba.add(d), Vt(d);
    const f = Number(t.style.getPropertyValue("--f")) || 0, h = -Math.log(0.9) / 16, y = performance.now(), S = Math.max(0, Math.log(Math.abs(o) / 0.02) / h);
    let M = !1, C = f;
    const A = () => {
      M || (M = !0, t._stopCoast = null, clearTimeout(I), ba.delete(d), $n(e, a));
    };
    t._stopCoast = () => {
      M = !0, clearTimeout(I), ba.delete(d), t._stopCoast = null;
    };
    const H = (P) => {
      if (M) return;
      const L = Math.min(S, P - y);
      C = c(f + o / h * (1 - Math.exp(-h * L)) / s), t.isConnected && Ti(t, e, a, C), L >= S || !t.isConnected ? A() : requestAnimationFrame(H);
    }, I = setTimeout(() => H(y + S), S + 50);
    requestAnimationFrame(H);
  }
  function Ti(t, e, a, o) {
    var y, S;
    const s = ln[e].value(a, o);
    za.set(e + "|" + a, s), Vt(e + "|" + a);
    const c = Math.round(o * 100) + "%", d = t.querySelector("i");
    if (e === "tilt") {
      d.style.width = "calc((100% - 8px) * " + o + ")";
      const [M, C] = t.querySelectorAll("span");
      M.classList.toggle("lit", o > 0.08), C.classList.toggle("lit", o > 0.92), Ha.delete(a), Bo = Bo.map(() => ""), Lp(a).forEach((A) => A.update(Ls(a)));
    } else if (t.classList.contains("tfWheel")) {
      t.style.setProperty("--f", String(Math.round(o * 1e4) / 1e4)), t.style.setProperty("--pick", Go(e, o)), t.classList.remove("tfWheelOff"), t.setAttribute("aria-valuenow", String(Math.round((e === "ctf" ? Yr(o) : (o % 1 + 1) % 1) * 100)));
      const M = (y = t.closest(".tfMore")) == null ? void 0 : y.querySelector(".tfMoreState");
      M && (M.textContent = ln[e].text(a, s));
      return;
    } else if (t.dataset.axis === "y")
      if (d) d.style.height = c;
      else {
        let M = t.querySelector("b");
        M || (M = document.createElement("b"), t.appendChild(M)), M.style.top = Math.round((1 - o) * 1e3) / 10 + "%";
      }
    else if (d) d.style.width = c;
    else {
      let M = t.querySelector("b");
      M || (M = document.createElement("b"), t.appendChild(M)), M.style.left = c;
    }
    t.setAttribute("aria-valuenow", String(Math.round(o * 100)));
    const f = t.querySelector(".tfBarVal");
    f && (f.textContent = ln[e].text(a, s));
    const h = t.closest(".tfMore") ? t.closest(".tfMore").querySelector(".tfMoreState") : (S = t.closest(".tfAction")) == null ? void 0 : S.querySelector(".tfName .activityRowMeta");
    h && (h.textContent = ln[e].text(a, s));
  }
  function $n(t, e) {
    const a = t + "|" + e, o = za.get(a), s = Ga.get(a), [c, d, f] = ln[t].send(e, o), h = () => setTimeout(() => {
      Ga.get(a) === s && za.delete(a), He();
    }, 1500);
    ea(c, d, e, f).then(h, h);
  }
  function Vp(t) {
    t.addEventListener("click", (e) => {
      var o;
      const a = e.target.closest("[data-act],[data-acts],[data-more],[data-more-close],[data-more-back],[data-details],[data-details-close],[data-go],[data-summary],[data-star],[data-favs-edit],[data-area-back],[data-board-more],[data-board-act],[data-board-show],[data-fav-hide],[data-energy-pick],[data-more-page],[data-path],[data-area-pick],.tfAreaPanel");
      if (Se && !e.target.closest(".tfBoardMenu,[data-board-more]") && Ko(), !(!a || !t.contains(a) || a.disabled))
        if (a.dataset.boardMore)
          (Se == null ? void 0 : Se.key) === a.dataset.boardMore ? Ko(!0) : vs(a.dataset.boardMore, a);
        else if (a.dataset.boardAct) Kf(Se.key, a.dataset.boardAct);
        else if (a.dataset.boardShow) Bl(a.dataset.boardShow);
        else if (a.dataset.favHide) ap(a.dataset.favHide, !1);
        else if (a.dataset.energyPick) bd(a.dataset.energyPick);
        else if (a.dataset.areaPick) qp(a.dataset.areaPick);
        else if (a.dataset.act) vc(a.dataset.act);
        else if (a.hasAttribute("data-details")) lc(!(ut != null && ut.details));
        else if (a.hasAttribute("data-details-close")) lc(!1);
        else if (a.dataset.summary) pd(a.dataset.summary, a);
        else if (a.dataset.star) cd(a.dataset.star);
        else if (a.hasAttribute("data-more-back")) {
          const s = ut.id;
          ut = ut.back, mc(), (o = At.querySelector('.tfMore [data-more="' + CSS.escape(s) + '"]')) == null || o.focus({ preventScroll: !0 });
        } else a.hasAttribute("data-favs-edit") ? Ds("favourites", a) : a.dataset.acts ? JSON.parse(a.dataset.acts).forEach(([s, c, d, f]) => ea(s, c, d, f).catch(() => {
        })) : a.dataset.more ? Ds(a.dataset.more, a) : a.hasAttribute("data-more-close") ? Es() : a.dataset.morePage ? Ts(a.hasAttribute("data-more-toggle") && ((ut == null ? void 0 : ut.page) || 0) === Number(a.dataset.morePage) ? 0 : Number(a.dataset.morePage), a.dataset.moreMode ?? null, !0) : a.dataset.path ? dd(a.dataset.path) : a.dataset.go ? Xl("room:" + a.dataset.go) : a.hasAttribute("data-area-back") ? Jl() : a.classList.contains("tfAreaPanel") && !a.classList.contains("active") && Wp(a);
    }), t.addEventListener("keydown", (e) => {
      var o, s, c, d, f, h, y;
      const a = e.target;
      if ((o = a.dataset) != null && o.more && a.tagName !== "BUTTON" && (e.key === "Enter" || e.key === " ") && (e.preventDefault(), Ds(a.dataset.more, a)), (s = a.dataset) != null && s.energyPick && (e.key === "Enter" || e.key === " ") && (e.preventDefault(), bd(a.dataset.energyPick)), (c = a.classList) != null && c.contains("tfAreaPanel") && (e.key === "Enter" || e.key === " ") && (e.preventDefault(), Wp(a)), (d = a.dataset) != null && d.summary && (e.key === "Enter" || e.key === " ") && (e.preventDefault(), pd(a.dataset.summary, a)), e.key === "Escape" && Se && t === N) {
        e.preventDefault(), Ko(!0);
        return;
      }
      if (e.key === "Escape" && La && t === N) {
        e.preventDefault(), El(!1), (f = l("dashEditNav")) == null || f.focus();
        return;
      }
      if (e.key === "Escape" && _e && t === N && (e.preventDefault(), Jl()), (h = a.dataset) != null && h.blocks) {
        const S = a.dataset.blocks, M = l0(e, Math.round(Wr(S)));
        if (M == null) return;
        e.preventDefault(), Li(S, M), clearTimeout(Gi.get(S)), Gi.set(S, setTimeout(() => $n("pos", S), 500));
        return;
      }
      if ((y = a.dataset) != null && y.drag && ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"].includes(e.key)) {
        e.preventDefault();
        const [S, M] = a.dataset.drag.split("|"), C = a.classList.contains("tfWheel") ? Number(a.style.getPropertyValue("--f")) || 0 : null, A = C == null ? Number(a.getAttribute("aria-valuenow")) / 100 : S === "ctf" ? Yr(C) : C, H = e.key === "ArrowLeft" || e.key === "ArrowDown" ? -0.05 : 0.05, I = e.key === "Home" ? 0 : e.key === "End" ? 1 : S === "huev" ? A + H : Math.max(0, Math.min(1, A + H));
        Ti(a, S, M, I), $n(S, M);
      }
    }), t.addEventListener("pointerdown", (e) => {
      var fe, be;
      const a = e.target.closest("[data-blocks]");
      if (a && e.button === 0) {
        e.preventDefault(), c0(a, e);
        return;
      }
      const o = e.target.closest("[data-drag]");
      if (!o || e.button > 0) return;
      const [s, c] = o.dataset.drag.split("|"), d = s === "bright" && !Vo(c), f = e.pointerType !== "mouse";
      if (d && !f) {
        vc(Ht("light", "toggle", c));
        return;
      }
      const h = o.classList.contains("tfWheel"), y = h;
      (fe = o._stopCoast) == null || fe.call(o);
      const S = (s === "bright" || h) && ((be = k[c]) == null ? void 0 : be.state) !== "on", M = s + "|" + c;
      ba.add(M), Vt(M);
      const C = s === "tilt" ? 4 : 0, A = o.dataset.axis === "y", H = () => A ? o.getBoundingClientRect().height * (h ? 2 : 1) : o.getBoundingClientRect().width - C * 2, I = (Kt) => y ? Kt : Math.max(0, Math.min(1, Kt));
      let P = e.clientY, L = performance.now(), J = 0;
      const rt = (Kt) => {
        const le = o.getBoundingClientRect();
        return Math.max(0, Math.min(1, A ? 1 - (Kt.clientY - le.top) / H() : (Kt.clientX - le.left - C) / H()));
      };
      let Q = f ? "waiting" : S || h ? "pressed" : "dragging", R = 0;
      const bt = e.clientX, Lt = e.clientY, Rt = (Kt, le) => Math.hypot(Kt.clientX - bt, Kt.clientY - Lt) > le, pt = () => {
        try {
          o.setPointerCapture(e.pointerId);
        } catch {
        }
      };
      f || (e.preventDefault(), pt()), Q === "dragging" && Ti(o, s, c, rt(e));
      const Ct = () => {
        var Kt, le;
        Q = "sliding", wn = o, o.classList.add("held"), pt(), (Kt = navigator.userActivation) != null && Kt.hasBeenActive && ((le = navigator.vibrate) == null || le.call(navigator, 8)), R = h ? Number(o.style.getPropertyValue("--f")) || 0 : S ? (Ka[c] ?? 100) / 100 : Number(o.getAttribute("aria-valuenow")) / 100;
      }, Zt = (Kt) => {
        if (Q === "waiting" && Rt(Kt, zi) ? !d && (A ? Math.abs(Kt.clientY - Lt) > Math.abs(Kt.clientX - bt) : Math.abs(Kt.clientX - bt) > Math.abs(Kt.clientY - Lt)) ? Ct() : Q = "gone" : Q === "pressed" && Rt(Kt, 4) && (h ? Ct() : Q = "dragging"), h) {
          const le = performance.now();
          le > L && (J = J * 0.4 + (P - Kt.clientY) / (le - L) * 0.6), P = Kt.clientY, L = le;
        }
        Q === "sliding" ? Ti(o, s, c, (h ? I : (le) => Math.max(0, Math.min(1, le)))(R + (A ? Lt - Kt.clientY : Kt.clientX - bt) / H())) : Q === "dragging" && Ti(o, s, c, rt(Kt));
      }, Xt = (Kt) => {
        ["pointermove", "pointerup", "pointercancel"].forEach((le, Je) => o.removeEventListener(le, Je ? Xt : Zt)), o.classList.remove("held"), wn === o && (wn = null), ba.delete(M), Q === "sliding" && h && Math.abs(J) > 0.25 && performance.now() - L < 80 && !Ze() ? h0(o, s, c, J, H(), I) : Q === "sliding" || Q === "dragging" ? $n(s, c) : Kt.type === "pointerup" && d ? vc(Ht("light", "toggle", c)) : Kt.type === "pointerup" && S && (Q === "waiting" || Q === "pressed") && ea("light", "turn_on", c, h ? ln[s].send(c, ln[s].value(c, Number(o.style.getPropertyValue("--f")) || 0))[2] : void 0).catch(() => {
        }), _o && Q !== "sliding" && Q !== "dragging" && He();
      };
      o.addEventListener("pointermove", Zt), o.addEventListener("pointerup", Xt), o.addEventListener("pointercancel", Xt);
    }), t.addEventListener("touchmove", (e) => {
      wn && e.cancelable && e.preventDefault();
    }, { passive: !1 });
  }
  return N && m && (df(), Vp(N), N.addEventListener("pointerdown", p0), Vp(At), At.addEventListener("click", (t) => {
    t.target === At && Es();
  }), (jp = r.getElementById("homeNav")) == null || jp.addEventListener("click", () => {
    _e && Jl();
  }), (zp = r.querySelector(".bottomNav")) == null || zp.insertAdjacentHTML("beforeend", '<button class="navBtn" id="dashEditNav" type="button" title="Edit" aria-label="Edit the dashboard" aria-pressed="false" hidden>' + js + "</button>"), (Gp = l("dashEditNav")) == null || Gp.addEventListener("click", () => w ? $l(!Eo) : El(!La)), N.addEventListener("pointerdown", gm), N.addEventListener("pointerdown", Uf), N.addEventListener("click", (t) => {
    w && Eo && t.target.closest(".tfBoardItem") && (t.preventDefault(), t.stopPropagation());
  }, !0), N.addEventListener("click", (t) => {
    t.target.closest("[data-hc-home-wx]") && !Eo && Xl("weather");
  }), N.addEventListener("scroll", (t) => {
    var e;
    (e = t.target.classList) != null && e.contains("hcFadeList") && qd(t.target);
  }, !0), new ResizeObserver(() => {
    u.classList.contains("tfDash") && bl() !== ml ? He() : bs();
  }).observe(N), window.addEventListener("resize", bs, { passive: !0 }), At.addEventListener("keydown", (t) => {
    var a, o, s;
    const e = At.querySelector(".tfMoreDrop.open");
    if (e && t.key === "Escape") {
      t.stopPropagation(), uc(!1), e.querySelector(".tfMoreDropBtn").focus();
      return;
    }
    if (e && (t.key === "ArrowUp" || t.key === "ArrowDown")) {
      t.preventDefault();
      const c = [...e.querySelectorAll('[role="option"]')], d = c.indexOf(document.activeElement) >= 0 ? c.indexOf(document.activeElement) : c.indexOf(At.getRootNode().activeElement);
      (a = c[Math.max(0, Math.min(c.length - 1, d + (t.key === "ArrowDown" ? 1 : -1)))]) == null || a.focus();
      return;
    }
    if (t.key === "Escape")
      t.stopPropagation(), ut != null && ut.details ? lc(!1) : Es();
    else if ((t.key === "ArrowLeft" || t.key === "ArrowRight") && ((s = (o = t.target).closest) != null && s.call(o, ".tfMoreDots"))) {
      t.preventDefault();
      const c = [...At.querySelectorAll(".tfMoreDots [data-more-page]")], d = c.findIndex((h) => h.getAttribute("aria-selected") === "true"), f = c[Math.max(0, Math.min(c.length - 1, d + (t.key === "ArrowRight" ? 1 : -1)))];
      f && Ts(Number(f.dataset.morePage), f.dataset.moreMode ?? null, !0);
    }
  })), wt(), {
    update(t) {
      if (!m) return;
      const e = !Object.keys(k).length;
      k = { ...Object.fromEntries(Object.entries(k).filter(([o]) => xo(o))), ...t || {} };
      for (const o in k) if (o.startsWith("light.") && k[o].state === "on") {
        Vo(o) && $r(o, co(k[o]));
        const s = k[o].attributes;
        Na(o, s.color_mode === "color_temp" ? s.color_temp_kelvin : null, Sa.includes(s.color_mode) && s.hs_color ? s.hs_color[0] : null);
      }
      e ? eo() : He();
    },
    // the bento's animation runs while it's mounted, so it goes while the card is away
    suspend() {
      Or = !0, Ne == null || Ne.destroy(), Ne = null, Ie == null || Ie.forEach((t) => t.destroy()), Ie = null;
    },
    resume() {
      Or = !1, !(!m || !(N != null && N.querySelector("[data-tf]"))) && (Oa.isConnected && Zi(Oa.style.order), Ki());
    }
  };
}
const Ab = "0.26.0";
function Lb() {
  if (document.getElementById("homecore-fonts")) return;
  const r = document.createElement("link");
  r.id = "homecore-fonts", r.rel = "stylesheet", r.href = "https://fonts.googleapis.com/css2?family=Geist:wght@200;300;400;500;600;700&family=Inter:ital,wght@0,400;0,500;0,600;0,700;0,800;1,500&display=swap", document.head.appendChild(r);
}
class Tb extends HTMLElement {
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
    Lb();
    const n = this.shadowRoot || this.attachShadow({ mode: "open" });
    n.innerHTML = `<style>${v0}${w0}${y0}${x0}</style>${M0}`;
    const i = n.getElementById("app");
    i.style.opacity = "0", this._shell = _0(n, {
      setLight: (l) => this.classList.toggle("lightBody", l),
      fullscreenSupported: !!(this.requestFullscreen || this.webkitRequestFullscreen),
      toggleFullscreen: () => this._toggleFullscreen()
    }), this._lastStates = this._hass.states, this._test = Cb(n, { config: this._config, getHass: () => this._hass }), this._test.update(this._hass.states), T1(n, i), E1(n), this.isConnected || this._test.suspend(), i.style.transition = "opacity .2s ease", i.style.opacity = "";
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
customElements.get("homecore-card") || (customElements.define("homecore-card", Tb), window.customCards = window.customCards || [], window.customCards.push({
  type: "homecore-card",
  name: "HomeCore",
  description: "A test environment for the HomeCore design language.",
  preview: !1
}), console.info(`%c HOMECORE %c ${Ab} `, "background:#03a9f4;color:#090909;font-weight:700", ""));
