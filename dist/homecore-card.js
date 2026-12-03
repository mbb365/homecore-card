var i0 = Object.defineProperty;
var s0 = (r, n, i) => n in r ? i0(r, n, { enumerable: !0, configurable: !0, writable: !0, value: i }) : r[n] = i;
var qp = (r, n, i) => s0(r, typeof n != "symbol" ? n + "" : n, i);
const l0 = ':host{display:flex;flex-direction:column;min-height:calc(100dvh - var(--header-height,0px));position:relative;background:#050505;color-scheme:dark;--color-bg-ground:#090909;--color-bg-card:#222222;--color-bg-tile:#2b2b2b;--color-fill-bright:#f1f1f1;--color-text-primary:#d9d9d9;--color-text-muted:#969696;--color-text-on-bright:#090909;--color-line:rgba(255,255,255,.14);--color-border-focus:#03a9f4;--color-accent-primary:#03a9f4;--color-text-on-accent:#090909;--color-bg-danger:#311313;--color-bg-danger-fill:#d53d3d;--color-border-danger:#8c2e2e;--color-text-danger:#ff7777;--color-text-on-danger:#ffffff;--color-state-hover:rgba(255,255,255,.08);--color-bg-chip:#090909;--color-fill-selected:#f1f1f1;--color-text-on-selected:#090909;--color-bg-segment-selected:#2b2b2b;--wx-clear:#03a9f4;--wx-cloudy:#d8d6d6;--wx-night:#1d2b4f;--wx-cloud-bright:#f1f1f1;--color-state-pressed:rgba(255,255,255,.14);--color-state-hover-on-bright:rgba(0,0,0,.06);--color-state-pressed-on-bright:rgba(0,0,0,.12);--scrim:rgba(0,0,0,.66);--lift:rgba(0,0,0,.5)}*{box-sizing:border-box}#app{color:var(--text);font-family:Inter,system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,sans-serif;transition:background .25s ease,color .25s ease;-webkit-font-smoothing:antialiased}[hidden]{display:none!important}button,input{font:inherit}#app{flex:1;display:flex;flex-direction:column;width:100%;margin:0;padding:0;background:var(--bg);text-align:left}#app{--bg:var(--color-bg-ground);--page:var(--color-bg-ground);--card:var(--color-bg-card);--card2:var(--color-bg-card);--modal:var(--color-bg-card);--timer:var(--color-bg-ground);--tile:var(--color-bg-tile);--tile-2:var(--color-bg-tile);--row:var(--color-bg-tile);--row-rest:var(--color-bg-tile);--raised:var(--color-bg-tile);--chip:var(--color-bg-tile);--segment:var(--color-bg-tile);--seg-on:var(--color-bg-segment-selected);--scroll-thumb:var(--color-bg-tile);--control:var(--color-bg-ground);--control-2:var(--color-bg-ground);--sunken:var(--color-bg-ground);--input:var(--color-bg-ground);--track:var(--color-bg-ground);--icon-bg:var(--color-bg-chip);--seg-bg:var(--color-bg-ground);--switch-off:var(--color-bg-ground);--stage:var(--color-bg-ground);--text:var(--color-text-primary);--soft:var(--color-text-primary);--muted:var(--color-text-muted);--border-hover:var(--color-text-muted);--knob-off:var(--color-text-muted);--today-ring:var(--color-text-muted);--line:var(--color-line);--lineb:var(--color-line);--field-line:var(--color-line);--divider:var(--color-line);--bright:var(--color-fill-bright);--slider-fill:var(--color-fill-bright);--segment-fill:var(--color-fill-bright);--timer-fill:var(--color-fill-bright);--on-bright:var(--color-text-on-bright);--hover:var(--color-state-hover);--wash-2:var(--color-state-hover);--danger:var(--color-text-danger);--danger-bg:var(--color-bg-danger);--danger-line:var(--color-border-danger);--danger-fill:var(--color-bg-danger-fill);--on-danger-fill:var(--color-text-on-danger);--primary:var(--color-accent-primary)}.shell{flex:1;display:flex;flex-direction:column;position:relative;width:100%;background:var(--page);border-radius:0;overflow:visible;transition:background .28s ease}#app.paused .shell{background:var(--primary)}#app.light.paused .shell{background:color-mix(in srgb,var(--primary) 55%,var(--color-bg-card))}#app.light{--color-bg-ground:#eeebe8;--color-bg-card:#fbf9f6;--color-bg-tile:#f3efea;--color-fill-bright:#26221e;--color-text-primary:#26221e;--color-text-muted:#6a625a;--color-text-on-bright:#fbf9f6;--color-text-on-accent:#26221e;--color-line:rgba(38,34,30,.12);--color-bg-danger:#f5dede;--color-border-danger:#e3a0a0;--color-text-danger:#b42a2a;--color-state-hover:rgba(38,34,30,.06);--color-state-pressed:rgba(38,34,30,.12);--color-bg-chip:#fbf9f6;--color-fill-selected:#26221e;--color-text-on-selected:#fbf9f6;--color-bg-segment-selected:#fbf9f6;--color-accent-primary:#0288d1;--color-border-focus:#0288d1;--scrim:rgba(38,34,30,.32);--lift:rgba(38,34,30,.16)}.view{display:none;width:100%;max-width:1184px;margin:0 auto;padding:var(--ha-space-6, 24px) var(--ha-space-6, 24px) 76.8px}.view.active{display:block;flex:1 0 auto}.card,.panel,.tile{position:relative;background:var(--card);border-radius:36px;padding:var(--ha-space-6, 24px);border-top:.32px solid var(--line);border-left:.32px solid var(--line);border-right:.32px solid var(--line);border-bottom:.16px solid var(--lineb)}.grid{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:var(--ha-space-4, 16px)}.pill,.primary,.navBtn,.tab,.back{cursor:pointer}.pill{min-height:0;padding:var(--ha-space-1, 4px) 0;border:0;border-radius:0;background:transparent;color:var(--text);text-decoration-line:underline;text-decoration-thickness:.8px;text-underline-offset:3.2px}.tab,.back{border-radius:799.2px;min-height:44px;padding:0 var(--ha-space-4, 16px);background:var(--control);border:.32px solid var(--line);color:var(--text)}.primary{border-radius:799.2px;min-height:44px;padding:0 var(--ha-space-4, 16px);border:0;background:var(--bright);color:var(--on-bright)}.hcAreaGallery{grid-column:span 12;display:flex;gap:var(--ha-space-4, 16px);height:288px;overflow:hidden}.hcAreaPanel{position:relative;height:288px;flex:1 1 72px;min-width:70.4px;background:var(--card);border-radius:28.8px;padding:var(--ha-space-6, 24px);border-top:.32px solid var(--line);border-left:.32px solid var(--line);border-right:.32px solid var(--line);border-bottom:.16px solid var(--lineb);overflow:hidden;box-sizing:border-box;transition:flex .32s ease;cursor:pointer}.hcAreaPanel.active{flex:7 1 0;min-width:0;cursor:default}.hcAreaPanel{--edge-proximity:0;--cursor-angle:45deg;--edge-sensitivity:36;--color-sensitivity:56;--cone-spread:25;--fill-opacity:.18;--glow-color-60:hsl(199deg 97% 68% / 60%);--glow-color-40:hsl(199deg 97% 68% / 40%);--glow-color-30:hsl(199deg 97% 68% / 30%);--glow-color-20:hsl(199deg 97% 68% / 20%);--glow-color-10:hsl(199deg 97% 68% / 10%);--gradient-one:radial-gradient(at 80% 55%,#c084fc 0px,transparent 50%);--gradient-two:radial-gradient(at 69% 34%,#f472b6 0px,transparent 50%);--gradient-three:radial-gradient(at 8% 6%,#38bdf8 0px,transparent 50%);--gradient-four:radial-gradient(at 41% 38%,#c084fc 0px,transparent 50%);--gradient-five:radial-gradient(at 86% 85%,#f472b6 0px,transparent 50%);--gradient-six:radial-gradient(at 82% 18%,#38bdf8 0px,transparent 50%);--gradient-seven:radial-gradient(at 51% 4%,#f472b6 0px,transparent 50%);isolation:isolate}.hcAreaPanel:before,.hcAreaPanel:after{content:"";position:absolute;top:0;right:0;bottom:0;left:0;border-radius:inherit;pointer-events:none;transition:opacity .18s ease-out}.hcAreaPanel:before{z-index:2;border:.8px solid transparent;background:linear-gradient(var(--card) 0 100%) padding-box,linear-gradient(#fff0 0,#fff0) border-box,var(--gradient-one) border-box,var(--gradient-two) border-box,var(--gradient-three) border-box,var(--gradient-four) border-box,var(--gradient-five) border-box,var(--gradient-six) border-box,var(--gradient-seven) border-box;opacity:clamp(0,calc(.72 * (var(--edge-proximity) - var(--color-sensitivity)) / (100 - var(--color-sensitivity))),.72);-webkit-mask-image:conic-gradient(from var(--cursor-angle) at center,black calc(var(--cone-spread) * 1%),transparent calc((var(--cone-spread) + 15) * 1%),transparent calc((100 - var(--cone-spread) - 15) * 1%),black calc((100 - var(--cone-spread)) * 1%));mask-image:conic-gradient(from var(--cursor-angle) at center,black calc(var(--cone-spread) * 1%),transparent calc((var(--cone-spread) + 15) * 1%),transparent calc((100 - var(--cone-spread) - 15) * 1%),black calc((100 - var(--cone-spread)) * 1%))}.hcAreaPanel:after{z-index:1;border:.8px solid transparent;background:var(--gradient-one) padding-box,var(--gradient-two) padding-box,var(--gradient-three) padding-box,var(--gradient-four) padding-box,var(--gradient-five) padding-box,var(--gradient-six) padding-box,var(--gradient-seven) padding-box;opacity:clamp(0,calc(var(--fill-opacity) * (var(--edge-proximity) - var(--color-sensitivity)) / (100 - var(--color-sensitivity))),.18);mix-blend-mode:soft-light;-webkit-mask-image:conic-gradient(from var(--cursor-angle) at center,transparent 5%,black 15%,black 85%,transparent 95%);mask-image:conic-gradient(from var(--cursor-angle) at center,transparent 5%,black 15%,black 85%,transparent 95%)}#app.light .hcAreaPanel{--glow-color-40:hsl(199deg 97% 48% / 40%);--glow-color-30:hsl(199deg 97% 48% / 30%);--glow-color-20:hsl(199deg 97% 48% / 20%);--glow-color-10:hsl(199deg 97% 48% / 10%)}.hcAreaPanel:not(.active) .panelExpanded{opacity:0;filter:blur(8px);pointer-events:none}.hcAreaPanel:not(.active) .panelCollapsed{opacity:1;filter:blur(0)}.hcAreaPanel.active .panelExpanded{opacity:1;filter:blur(0);pointer-events:auto}.hcAreaPanel.active .panelCollapsed{opacity:0;filter:blur(6.4px);pointer-events:none}.panelExpanded{position:relative;z-index:4;width:100%;height:100%;min-width:0;box-sizing:border-box;display:flex;flex-direction:column;justify-content:space-between;transition:opacity .22s ease,filter .22s ease}.panelCollapsed{position:absolute;top:0;right:0;bottom:0;left:0;z-index:4;display:flex;align-items:center;justify-content:center;opacity:0;filter:blur(6.4px);transition:opacity .22s ease,filter .22s ease}.hcAreaPanelTop{display:flex;justify-content:space-between;align-items:flex-start;gap:var(--ha-space-6, 24px);width:100%;min-width:0;box-sizing:border-box}@media (max-width:900px){.hcAreaGallery{overflow-x:auto;scroll-snap-type:x mandatory;padding-bottom:var(--ha-space-1, 4px)}.hcAreaPanel,.hcAreaPanel.active{height:288px;flex:0 0 min(68.8vw,544px);min-width:min(68.8vw,544px);scroll-snap-align:start}.panelCollapsed{display:none}.hcAreaPanel:not(.active) .panelExpanded{opacity:1;filter:none;pointer-events:auto}}.activityHeader{display:flex;align-items:center;gap:var(--inset);margin-bottom:var(--inset)}.icon{width:var(--glyph-size);height:var(--glyph-size);flex:none;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}.icon *{vector-effect:non-scaling-stroke}.activityRows{display:grid;gap:var(--ha-space-2, 8px)}.activityRow{display:grid;grid-template-columns:44px minmax(0,1fr);align-items:center;gap:var(--ha-space-3, 12px);background:var(--tile-2);border-radius:24px;padding:var(--ha-space-3, 12px) var(--ha-space-4, 16px)}.activityRowMeta{color:var(--soft);margin-top:var(--ha-space-1, 4px)}.toast{position:absolute;right:20.8px;top:20.8px;z-index:60;background:var(--bright);color:var(--on-bright);border-radius:799.2px;padding:var(--ha-space-2, 8px) var(--ha-space-3, 12px);opacity:0;transform:translateY(-6.4px);pointer-events:none;transition:opacity .18s ease,transform .18s ease}.toast.show{opacity:1;transform:none}.sectionLabel{margin:0 0 var(--ha-space-2, 8px) var(--ha-space-6, 24px)}.settingsHeader{display:flex;align-items:center;gap:var(--ha-space-3, 12px);margin-bottom:var(--ha-space-6, 24px)}.back{width:44px;padding:0;font-size:24px}.tabs.rubberTabs{position:relative;display:inline-flex;gap:0;padding:var(--ha-space-1, 4px);margin-bottom:var(--ha-space-4, 16px);border-radius:12.8px;background:var(--control);border:.32px solid var(--line);overflow:hidden}.rubberIndicator{position:absolute;top:3.2px;left:3.2px;height:calc(100% - 6.4px);width:0;border-radius:12.8px;background:var(--bright);transition:left .34s cubic-bezier(.2,1.35,.4,1),width .34s cubic-bezier(.2,1.35,.4,1),transform .18s ease;transform-origin:center;z-index:0}.tabs.rubberTabs .tab{position:relative;z-index:1;min-height:44px;padding:0 var(--ha-space-4, 16px);border:0;background:transparent;color:var(--text)}.tabs.rubberTabs .tab.active{color:var(--on-bright)}.settingsPane{display:none}.settingsPane.active{display:block}.toggleList{display:grid;gap:var(--ha-space-2, 8px)}.toggleRow{display:flex;justify-content:space-between;align-items:center;gap:var(--ha-space-4, 16px);background:var(--raised);border-radius:22.4px;padding:var(--ha-space-4, 16px) var(--ha-space-4, 16px)}.status{color:var(--muted);margin-top:var(--ha-space-1, 4px)}.note{color:var(--muted);line-height:1.5;max-width:688px}.switch{position:relative;width:40px;height:24px;padding:0;border-radius:var(--r-inner);background:var(--line);border:.4px solid var(--line);opacity:1;flex:0 0 auto;cursor:pointer;transition:background .18s ease,opacity .18s ease}.switch:after{content:"";position:absolute;width:20px;height:20px;top:50%;left:1.6px;border-radius:10px 4px 4px 10px;background:var(--text);transform:translateY(-50%);transition:left .18s ease,border-radius .18s ease,background .18s ease}.switch.on{background:var(--color-accent-primary);opacity:1}.switch.on:after{left:calc(100% - 21.6px);border-radius:4px 10px 10px 4px;background:var(--color-text-on-accent)}.themeChoice{display:flex;gap:var(--ha-space-2, 8px);flex-wrap:wrap;align-items:center;margin:0}.themeBtn{min-height:32px;padding:0 var(--ha-space-3, 12px);border:.32px solid var(--field-line);background:var(--control-2);color:var(--text);cursor:pointer}.themeBtn.active{background:var(--bright);color:var(--on-bright);border-color:var(--bright)}.wxLayoutBtn{min-height:32px;padding:0 var(--ha-space-3, 12px);border:.32px solid var(--field-line);background:var(--control-2);color:var(--text);cursor:pointer}.wxLayoutBtn[aria-pressed=true]{background:var(--bright);color:var(--on-bright);border-color:var(--bright)}.settingsSelect{min-width:96px;min-height:32px;padding:0 var(--ha-space-6, 24px) 0 var(--ha-space-3, 12px);border-radius:var(--r-inner);border:.32px solid var(--field-line);background:var(--control-2);color:var(--text);font:inherit}.bottomNav{position:sticky;bottom:22.4px;display:flex;gap:var(--ha-space-6, 24px);z-index:100;width:max-content;margin:-65.6px 0 0 22.4px}.navBtn{width:44px;height:44px;padding:0;border-radius:16px;background:var(--control);border:.32px solid var(--line);color:var(--text)}.navBtn.active{background:var(--color-fill-selected);color:var(--color-text-on-selected)}@media (max-width:900px){.grid{grid-template-columns:1fr}}@media (max-width:620px){#app{padding:0}.shell{border-radius:0}.view{padding:var(--ha-space-4, 16px) var(--ha-space-4, 16px) 75.2px}}.card,.panel,.tile{border-radius:var(--r-card)}:host(:fullscreen){overflow:auto;width:100vw;height:100vh}#app :focus{outline:none}#app :focus-visible{outline:2.4px solid var(--primary);outline-offset:2.4px}#app .hcAreaPanel:focus-visible{outline-offset:-2.4px}@media (max-width:620px){.bottomNav{margin-left:var(--ha-space-4, 16px)}}.grid>*{min-width:0}.activityRowMeta{color:var(--text);margin-top:1.6px;font-variant-numeric:tabular-nums}:host{--primary:#03A9F4;--font:Inter,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;--font-tile:Geist,var(--font);--w-regular:400;--w-medium:500;--w-semibold:600;--w-bold:700;--w-heavy:800;--t-display:52px;--t-title:22px;--t-card-title:18px;--t-value:16px;--t-section:18px;--t-strong:14px;--t-body:12px;--t-caption:12px;--lh-display:1.05;--lh-title:1;--t-wx-temp:64px;--t-wx-range:24px;--t-tile-title:14px;--lh-tile-title:20px;--t-tile-detail:16px;--lh-tile-detail:20px;--inset:var(--ha-space-3, 12px);--r-card:36px;--r-tile:24px;--r-inner:16px;--r-fine:12px;--tile-min:56px;--chip-size:40px;--glyph-size:32px;--gutter:var(--ha-space-6, 24px);--grid-gap:var(--ha-space-4, 16px)}@media (max-width:620px){:host{--t-display:46px;--t-title:20px;--t-value:20px;--t-section:16px;--t-strong:15px;--t-body:14px;--t-caption:11px;--lh-display:.92;--lh-title:1.05}}#app{font-family:var(--font);font-size:var(--t-body);font-weight:var(--w-regular);line-height:1.4}#app button,#app input,#app select,#app textarea{font-family:inherit}:where(#app) strong,:where(#app) b{font-weight:var(--w-bold)}.settingsTitle{font-size:var(--t-display);font-weight:var(--w-heavy);line-height:var(--lh-display);letter-spacing:-.055em}.activityTitle{font-size:var(--t-card-title);font-weight:var(--w-medium);font-style:italic;line-height:1.1;letter-spacing:-.02em;text-box:trim-both cap alphabetic}.activityRowMeta{font-size:var(--t-value);font-weight:var(--w-regular);line-height:1.15;letter-spacing:-.02em}.sectionLabel{font-size:var(--t-section);font-weight:var(--w-regular);line-height:1.2;letter-spacing:-.01em}.activityRowName,.timeLabel{font-family:var(--font-tile);font-size:var(--t-tile-title);font-weight:var(--w-semibold);line-height:var(--lh-tile-title);letter-spacing:0}.toggleRow strong,.primary,.tab,.themeBtn,.wxLayoutBtn,.toast{font-size:var(--t-strong);font-weight:var(--w-semibold);line-height:1.25;letter-spacing:-.01em}.status,.note,.settingsSelect,.pill{font-size:var(--t-body);font-weight:var(--w-regular);line-height:1.4;letter-spacing:0}.metaTable th,#app code{font-size:var(--t-caption);font-weight:var(--w-regular);line-height:1.35;letter-spacing:0}.hcAreaGallery,.hcAreaPanel{height:340px}@media (max-width:900px){.hcAreaPanel,.hcAreaPanel.active{height:320px}}@media (max-width:900px){.hcAreaGallery{height:auto}.hcAreaPanel,.hcAreaPanel.active{height:auto;min-height:320px}}@media (max-width:620px){.view{padding-left:0;padding-right:0}.settingsHeader{margin-left:var(--ha-space-4, 16px);margin-right:var(--ha-space-4, 16px)}.tabs.rubberTabs,.sectionLabel{margin-left:var(--ha-space-4, 16px)}.grid{gap:var(--ha-space-2, 8px)}.sectionLabel{margin-bottom:var(--ha-space-2, 8px)}.hcAreaGallery{gap:var(--ha-space-2, 8px)}.hcAreaPanel,.hcAreaPanel.active{flex:0 0 100%;min-width:100%}.card,.hcAreaPanel{padding:var(--ha-space-4, 16px)}.activityRows{gap:var(--ha-space-2, 8px)}.activityRow{padding:var(--ha-space-3, 12px) var(--ha-space-3, 12px)}}.tabs.rubberTabs .tab{white-space:nowrap}@media (max-width:620px){.tabs.rubberTabs{display:flex;width:max-content;max-width:calc(100% - 32px);overflow-x:auto;scrollbar-width:none}.tabs.rubberTabs::-webkit-scrollbar{display:none}.tabs.rubberTabs .tab{flex:0 0 auto}}.toast{position:fixed;z-index:400;display:flex;align-items:center;gap:var(--ha-space-3, 12px)}.toast.withAction{pointer-events:auto}.toastAction{border:0;padding:0;background:none;color:inherit;font:inherit;text-decoration:underline;text-underline-offset:3px;cursor:pointer}.metaTableWrap{overflow-x:auto}.metaTable{width:100%;border-collapse:collapse}.metaTable th{text-align:left;color:var(--muted);padding:var(--ha-space-3, 12px) var(--ha-space-4, 16px);border-bottom:.32px solid var(--divider);text-transform:uppercase;letter-spacing:.1em}.metaTable td{padding:var(--ha-space-3, 12px) var(--ha-space-4, 16px);border-top:.32px solid var(--divider);vertical-align:middle;color:var(--soft)}.metaTable tbody tr:first-child td{border-top:0}.metaTable :is(th,td):first-child{padding-left:var(--ha-space-1, 4px)}.metaTable :is(th,td):last-child{padding-right:var(--ha-space-1, 4px)}.metaTable .metaSwitchCol{width:1%;white-space:nowrap;text-align:right}.metaTable .metaSwitchCol .switch{display:inline-block;vertical-align:middle}.sheet{position:absolute;left:0;right:0;bottom:0;z-index:31;display:grid;gap:var(--ha-space-4, 16px);max-height:88%;overflow-y:auto;overscroll-behavior:contain;padding:var(--ha-space-3, 12px) var(--ha-space-4, 16px) calc(var(--ha-space-6, 24px) + env(safe-area-inset-bottom,0px));border-radius:var(--r-card) var(--r-card) 0 0;background:var(--modal);box-shadow:0 -.5px 0 var(--divider),0 -18px 40px var(--lift);transform:translateY(105%);visibility:hidden;transition:transform .42s cubic-bezier(.2,.9,.25,1.06),visibility 0s linear .42s}.sheet.open{transform:none;visibility:visible;transition:transform .42s cubic-bezier(.2,.9,.25,1.06)}@media (prefers-reduced-motion: reduce){.sheet{transition:none}}.card,.panel,.hcAreaPanel.active{padding:var(--inset)}.hcAreaPanel{border-radius:var(--r-tile);padding:var(--inset)}.hcAreaPanel.active,.activityRow{border-radius:var(--r-tile)}.activityRow{min-height:var(--tile-min);padding:var(--ha-space-2, 8px) var(--inset);gap:var(--inset)}.activityRow{grid-template-columns:var(--chip-size) minmax(0,1fr)}.activityRows{gap:var(--ha-space-3, 12px)}.activityRowMeta{color:var(--text)}.activityRowMeta{margin-top:0}.navBtn,.back{display:grid;place-items:center;width:var(--chip-size);height:var(--chip-size);min-height:0;padding:0;border-radius:var(--r-inner)}.segBtn{min-height:40px;padding:0 var(--ha-space-6, 24px);border:0;border-radius:var(--r-fine);background:transparent;color:var(--text);cursor:pointer}.segBtn:hover{background:var(--hover)}.tabs.rubberTabs{padding:var(--ha-space-1, 4px);gap:var(--ha-space-1, 4px);border:0;border-radius:var(--r-inner);background:var(--seg-bg)}.rubberIndicator{top:4px;left:4px;height:calc(100% - 8px);border-radius:var(--r-fine);background:var(--seg-on)}.tabs.rubberTabs .tab{min-height:40px;padding:0 var(--ha-space-6, 24px)}.tabs.rubberTabs .tab.active{color:var(--text)}#app.light .rubberIndicator{box-shadow:0 1px 3px var(--lift)}@media (max-width:620px){:host{--gutter:0px;--grid-gap:var(--ha-space-4, 16px)}}#app{--group-bg:var(--card)}.sheet{--group-bg:var(--tile)}.view{padding-left:var(--gutter);padding-right:var(--gutter)}.grid{gap:var(--grid-gap)}#settingsView .toggleList{display:grid;gap:0;border-radius:var(--r-tile);background:var(--group-bg);overflow:hidden}#settingsView .toggleRow{position:relative;display:flex;align-items:center;justify-content:space-between;gap:var(--ha-space-4, 16px);min-height:56px;padding:var(--ha-space-3, 12px) var(--ha-space-4, 16px);border-radius:0;background:transparent}#settingsView .status{color:var(--muted);margin-top:0;font-variant-numeric:tabular-nums}#settingsView .card{display:grid;gap:var(--ha-space-3, 12px);padding:0;border:0;border-radius:0;background:none}#settingsView .card+.card{margin-top:var(--ha-space-8, 32px)}#settingsView .note{margin:0 var(--ha-space-1, 4px) var(--ha-space-1, 4px)}#settingsView .toggleRow>div:first-child{display:grid;gap:2px;min-width:0}@keyframes wxBreathe{50%{transform:scale(1.03)}}@keyframes wxBob{50%{transform:translateY(-1px)}}@keyframes wxDrift{0%,to{transform:translate(-1.5px)}50%{transform:translate(1.5px)}}@keyframes wxFall{0%{transform:translateY(-5px);opacity:0}18%,72%{opacity:1}to{transform:translateY(9px);opacity:0}}@keyframes wxSnow{0%{transform:translateY(-6px);opacity:0}20%,75%{opacity:1}to{transform:translate(1.5px,8px);opacity:0}}@keyframes wxTwinkle{50%{opacity:.35}}.segBtn{transition:background .15s ease,transform .18s cubic-bezier(.34,1.46,.64,1),box-shadow .15s ease,color .15s ease}.segBtn:hover{background:transparent}@media (hover:hover){.segBtn:hover{background:var(--color-state-hover)}}.tabs.rubberTabs .tab.active:hover{background:transparent}.segBtn:active{background:var(--color-state-pressed);transform:scale(.97)}.segBtn:focus-visible{outline:none;box-shadow:inset 0 0 0 2px var(--color-border-focus)}.segBtn:disabled{opacity:.4;cursor:default}', c0 = `#app{--hc-on-accent:#f4f3f3;--hc-open-edge:rgba(255,255,255,.1);--hc-hair:inset 0 0 0 .2px var(--line),inset 0 -.2px 0 var(--line);--hc-hair-all:inset 0 0 0 .4px var(--line)}#app.light{--hc-open-edge:#e3e3e3}#homeView .card{padding:var(--inset);border-radius:var(--r-card);box-shadow:var(--hc-hair)}#homeView .card:has(>.activityHeader){padding-top:var(--ha-space-4, 16px);box-shadow:var(--hc-hair-all)}#homeView .activityHeader{height:28px;padding:0 var(--ha-space-4, 16px);gap:var(--ha-space-6, 24px);margin-bottom:var(--ha-space-3, 12px)}#homeView .activityHeader .activityIcon{display:none}:is(#homeView,.tfMoreBackdrop,.tfEditTray,.tfMiniPhone) .activityTitle{font:500 18px/1.2 var(--font-tile);font-style:normal;letter-spacing:-.01em;text-box:none}#homeView .card .activityRows{gap:0}#homeView .card .jointRows{padding:0;background:transparent}#homeView .card .activityRow{min-height:var(--tile-min);padding:var(--ha-space-2, 8px) var(--inset);gap:var(--ha-space-3, 12px);border-radius:var(--r-tile);grid-template-columns:var(--chip-size) minmax(0,1fr);background:transparent}#homeView .activityRowName{font:600 14px/20px var(--font-tile)}#homeView .activityRowMeta{font:400 16px/1.15 var(--font);margin:0}#homeView .card .activityRow.tap{cursor:pointer}#homeView .card .activityRow:is(.tap,:has(.tfName)){transition:background .15s ease,box-shadow .15s ease}#homeView .card .activityRow:is(.tap,:has(.tfName)):hover{background:var(--tile);box-shadow:inset 0 0 0 .2px var(--line),inset 0 -.4px 0 var(--line)}#homeView .wxWide{gap:var(--ha-space-4, 16px)}#homeView .wxCondition{display:flex;flex-direction:column;justify-content:space-between;gap:var(--ha-space-3, 12px);padding:var(--ha-space-3, 12px) var(--ha-space-4, 16px);border-radius:28px}#homeView .wxCondName{font:400 18px/1.2 var(--font)}@media (max-width:620px){#homeView .wxDeg{font-size:46px}#homeView .wxRange{font-size:20px}}.tfLabel{grid-column:1/-1}.tfCard{grid-column:span 6;align-self:start;display:flex;flex-direction:column}.tfIcon{display:grid;place-items:center;width:var(--chip-size);height:var(--chip-size);border-radius:var(--r-inner);flex:none;--mdc-icon-size:var(--glyph-size)}#app.house{--hc-icon:#3a3a3a;--hc-icon-ink:var(--text)}#app.house.light{--hc-icon:#e6e6e6;--hc-icon-ink:var(--title)}@media (max-width:620px){#app.house{--grid-gap:var(--ha-space-4, 16px)}#app.house .settingsTitle{font-size:32px}#app.house :is(.tfAreaHead,#settingsView>.settingsHeader) .back{margin-block:calc((32px * .92 - 40px) / 2)}#app.house :is(.tfAreaHead,#settingsView>.settingsHeader) .back svg{width:24px;height:24px}}@container wb-bento (width < 652px){#app.house .wbBento{gap:var(--grid-gap)}#app.house .wbItem[data-size=tile]{width:calc((100% - var(--grid-gap)) / 2)}}#app.house #homeView{overflow-anchor:none}.tfCard .activityRow .tfIcon{background:var(--hc-icon);color:var(--hc-icon-ink)}.tfCard .activityRow{display:grid;align-items:center}.tfBack{display:grid;place-items:center;width:36px;height:36px;padding:0;border:0;background:transparent;color:var(--text);cursor:pointer}.tfBack .icon{width:36px;height:36px}.tfGraph{display:block;width:100%;flex:1;min-height:80px}.tfGraph text{fill:var(--muted);font:400 11px var(--font)}.tfAction{display:flex;flex-direction:column;gap:var(--ha-space-3, 12px);padding:var(--ha-space-4, 16px);border-radius:28px;background:var(--card);box-shadow:var(--hc-hair)}.tfActionHead{display:flex;align-items:center;gap:var(--ha-space-3, 12px);min-width:0}.tfAction>.tfActionHead{margin-bottom:auto}.tfActionHead>:is(div,.tfName){min-width:0}.tfAction .tfIcon{border:0;padding:0;background:var(--hc-icon);color:var(--hc-icon-ink);cursor:pointer}.tfAction.on[data-light] .tfIcon{background:var(--light-soft);color:var(--light-ink)}.tfBar{position:relative;height:44px;border-radius:16px;background:var(--tile);overflow:hidden;cursor:pointer;touch-action:pan-y;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}:is(.tfBar,.tfTilt).held{outline:2px solid var(--primary);outline-offset:-2px}.tfBar i{position:absolute;inset:0 auto 0 0;background:linear-gradient(90deg,#ffc247,#fa0)}.tfBar .was{position:absolute;top:12px;bottom:12px;width:2px;margin-left:-1px;border-radius:1px;background:var(--text);opacity:.22}.tfBar:focus-visible{outline:2px solid var(--primary);outline-offset:2px}.tfBlock{grid-column:span 6;align-self:start;display:grid;align-content:start;min-width:0;container-type:inline-size}.tfActions{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:var(--ha-space-3, 12px)}.tfAction{grid-column:span 2}@container (max-width:289px){.tfActions{grid-template-columns:1fr}.tfAction{grid-column:auto}}.tfBar:after{content:"";position:absolute;top:0;right:0;bottom:0;left:0;border-radius:inherit;box-shadow:var(--hc-hair-all);pointer-events:none}.tfAction :is(.activityRowName,.activityRowMeta){white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#app.house #settingsView :is(.rubberTabs:not(.houseTabs),.settingsPane:not(#housePane)){display:none}#app.house #housePane{display:block}#housePane .houseTab{display:none}#housePane .houseTab.active{display:block}#housePane .toggleRow:has(>.switch){flex-direction:row-reverse;justify-content:flex-end}#housePane .toggleRow:has(>.switch)>div:first-child{flex:1}#housePane .toggleRow:has(>.themeChoice,>.settingsSelect){flex-direction:column;align-items:stretch;gap:var(--ha-space-3, 12px)}#housePane .toggleRow>.settingsSelect{width:100%}#housePane .themeChoice[hidden]{display:none}#housePane .houseTab>.card:has(>.tfSetGroup){gap:var(--ha-space-6, 24px)}#housePane .tfSetGroup{display:grid;gap:var(--ha-space-2, 8px)}#housePane .tfSetGroup>.sectionLabel{margin:0 var(--ha-space-4, 16px)}#housePane{container:housepane/inline-size}#housePane .tfLightCards{display:none}@container housepane (width < 720px){#housePane .houseTab .metaTableWrap{display:none}#housePane .tfLightCards{display:grid;gap:var(--ha-space-2, 8px)}}#housePane .wxLayoutBtn:disabled{opacity:.4;cursor:default}.tfTableNote{margin:0 0 var(--ha-space-3, 12px);padding:var(--ha-space-3, 12px) var(--ha-space-4, 16px);border-radius:var(--r-inner);background:color-mix(in srgb,var(--primary) 14%,transparent);color:var(--text)}.tfLightTable td{white-space:nowrap}.tfLightTable td strong{font:600 14px/20px var(--font-tile)}.tfLightTable .settingsSelect{min-width:150px}.tfLightTable .settingsSelect:disabled{opacity:.4}.tfDacPad{min-width:0}.tfDacPad>dual-controller-v3{display:block}.tfBento{grid-column:1/-1;min-width:0}.tfIcon.art{background-size:cover;background-position:center}.tfBar.ct{background:linear-gradient(90deg,#ff9e45,#ffd3a3 32%,#fff7ee 55%,#d7e7ff)}.tfBar.hue{background:linear-gradient(90deg,red,#ff0 17%,#0f0 33%,#0ff,#00f 67%,#f0f 83%,red)}.tfBar b{position:absolute;top:8px;bottom:8px;width:4px;margin-left:-2px;border-radius:2px;background:#fff;box-shadow:0 0 0 .5px #0006,0 1px 3px #00000040}.tfAction:not(.on) .tfBar:is(.ct,.hue){opacity:.45}.tfBar:is(.pos,.vol) i{background:var(--primary)}:is(.tfStep,.tfSeg,.tfBlocks,.tfTilt,.tfChips){font-family:var(--font-tile)}.tfStep{display:flex;align-items:center;height:44px;border-radius:16px;background:var(--tile);box-shadow:var(--hc-hair-all)}.tfStep button{flex:0 1 44px;min-width:32px;height:44px;min-height:0;padding:0;border:0;border-radius:16px;background:transparent;color:var(--text);cursor:pointer}.tfStep svg{display:block;width:22px;height:22px;margin:auto;fill:currentColor}.tfStep output{flex:1 0 auto;white-space:nowrap;text-align:center;font:500 20px/1.2 var(--font-tile);font-variant-numeric:tabular-nums}.tfSeg{display:flex;gap:var(--ha-space-1, 4px);height:44px;padding:var(--ha-space-1, 4px);border-radius:16px;background:var(--tile);box-shadow:var(--hc-hair-all)}.tfSeg button{flex:1;min-width:0;min-height:0;padding:0 var(--ha-space-2, 8px);border:0;border-radius:12px;background:transparent;color:var(--muted);font:600 14px/20px var(--font-tile);cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tfSeg button[aria-pressed=true]{background:var(--bright);color:var(--on-bright)}.tfSeg button:not([aria-pressed]){color:var(--text)}.tfSeg button:disabled{opacity:.4;cursor:default}.tfSeg svg{display:block;width:22px;height:22px;margin:auto;fill:currentColor}#housePane .themeChoice,.tfBoardMenu .tfHeightTabs,.wb .wbSegments{gap:var(--ha-space-1, 4px);padding:var(--ha-space-1, 4px);border:0;border-radius:16px;background:var(--tile);box-shadow:var(--hc-hair-all)}#housePane .themeChoice{display:flex;flex-wrap:nowrap;width:100%}#housePane .themeChoice>button{flex:1 1 0;overflow:hidden;text-overflow:ellipsis}:is(#housePane .themeChoice :is(.wxLayoutBtn,.themeBtn),.tfBoardMenu .tfHeightTabs button,.wb .wbSegments button){height:32px;min-width:0;min-height:0;padding:0 var(--ha-space-3, 12px);border:0;border-radius:12px!important;background:transparent;color:var(--muted);font:600 14px/20px var(--font-tile)!important;white-space:nowrap;cursor:pointer}:is(#housePane .themeChoice :is(.wxLayoutBtn,.themeBtn),.tfBoardMenu .tfHeightTabs button,.wb .wbSegments button):hover:not(:disabled):not([aria-pressed=true]):not([aria-checked=true]):not(.active){background:transparent;color:var(--text)}:is(#housePane .themeChoice :is(.wxLayoutBtn[aria-pressed=true],.themeBtn.active),.tfBoardMenu .tfHeightTabs button[aria-checked=true],.wb .wbSegments button[aria-pressed=true]){background:var(--bright);color:var(--on-bright)}.tfChips{display:flex;flex-wrap:wrap;gap:var(--ha-space-2, 8px)}.tfChips button{height:40px;min-height:0;padding:0 var(--ha-space-4, 16px);border:0;border-radius:16px;background:var(--tile);color:var(--text);font:600 14px/20px var(--font-tile);cursor:pointer;box-shadow:var(--hc-hair-all)}.tfChips button[aria-pressed=true]{background:var(--bright);color:var(--on-bright)}.tfCard .tfPlug .tfIcon{border:0;padding:0;cursor:pointer}.tfCardGraph{height:120px;padding:0 var(--inset)}.tfCardGraph .tfGraph{height:100%}.tfAction.on[data-tone=alarm] .tfIcon{background:#e53935;color:#fff}.tfName{flex:1;display:block;min-width:0;min-height:0;padding:0;border:0;border-radius:0;background:none;color:inherit;font:inherit;text-align:left;cursor:pointer}.tfName>span{display:block}.tfTitleBtn{min-height:0;padding:0;border:0;border-radius:0;background:none;color:inherit;text-align:left;cursor:pointer}.tfAreas{grid-column:1/-1;min-width:0}.tfBlocks{position:relative;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:var(--ha-space-1, 4px);height:44px;padding:var(--ha-space-1, 4px);border-radius:16px;background:var(--tile);box-shadow:var(--hc-hair-all);cursor:pointer;touch-action:none;-webkit-user-select:none;user-select:none;container:blocks/inline-size}.tfBlocks>span{position:relative;display:grid;place-items:center;overflow:hidden;border-radius:4px;transition:background .12s}.tfBlocks>span:first-child{border-radius:12px 4px 4px 12px}.tfBlocks>span:nth-child(4){border-radius:4px 12px 12px 4px}.tfBlocks:not(.fine)>span:hover{background:color-mix(in srgb,var(--text) 7%,transparent)}.tfBlocks i{position:absolute;inset:0 auto 0 0;border-radius:inherit;background:var(--primary)}.tfBlocks b{position:relative;color:var(--text);font:600 14px/1 var(--font-tile);transition:opacity .15s}.tfBlocks b small{font:inherit}@container blocks (width < 164px){.tfBlocks b small{display:none}}.tfBlocks b.lit{color:#fff}.tfBlocks.fine b{opacity:0}.tfTip{position:absolute;bottom:calc(100% + 8px);z-index:2;transform:translate(-50%);padding:var(--ha-space-1, 4px) var(--ha-space-2, 8px);border-radius:7px;background:var(--text);color:var(--card);font:700 12px/16px var(--font-tile);white-space:nowrap;pointer-events:none;opacity:0;transition:opacity .12s}.tfBlocks.fine .tfTip{opacity:1}.tfTilt{position:relative;display:flex;align-items:center;justify-content:space-between;height:44px;border-radius:16px;background:var(--tile);box-shadow:var(--hc-hair-all);cursor:pointer;touch-action:pan-y;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}.tfTilt i{position:absolute;top:4px;bottom:4px;left:4px;border-radius:12px;background:var(--primary)}.tfTilt span{position:relative;padding:0 var(--ha-space-4, 16px);color:var(--text);font:600 14px/1 var(--font-tile)}.tfTilt span.lit{color:#fff}:is(.tfBlocks,.tfTilt):focus-visible{outline:2px solid var(--primary);outline-offset:2px}.tfCoverBtns svg{fill:none}.tfCoverArt{align-self:center;width:min(294px,100%,max(150px,100vh - 520px));aspect-ratio:1;border-radius:24px;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent}.tfCoverArt.x{cursor:ew-resize}.tfCoverArt.y{cursor:ns-resize}.tfCoverArt:focus-visible{outline:none;box-shadow:0 0 0 3px var(--primary)}.tfCoverArt svg{display:block;width:100%;height:100%}.tfSide{grid-column:1/-1;align-self:start;min-width:0}.tfSideLabel{display:flex;align-items:baseline;justify-content:space-between;gap:var(--ha-space-4, 16px);margin-right:var(--ha-space-6, 24px)}#homeView .tfSide.tfSums .card .activityRows{grid-template-columns:repeat(auto-fill,minmax(min(150px,calc(50% - 10px)),1fr))}#homeView .tfSide.tfFavs .card .activityRows{grid-template-columns:repeat(auto-fill,minmax(min(240px,calc(50% - 10px)),1fr))}#homeView .tfSum .tfIcon{background:var(--sum,var(--hc-icon));color:var(--sum-ink,var(--hc-icon-ink))}#app.house .tfSum{--sum-ink:var(--sum-d,var(--hc-icon-ink))}#app.house.light .tfSum{--sum-ink:var(--sum-l,var(--hc-icon-ink))}#app.house .tfSum[data-summary=climate]{--g0:var(--g0-d);--g1:var(--g1-d);--g2:var(--g2-d)}#app.house.light .tfSum[data-summary=climate]{--g0:var(--g0-l);--g1:var(--g1-l);--g2:var(--g2-l)}#app.house .tfSum[data-summary=climate] .tfIcon svg :is(path,circle,rect):not(mask *){fill:url(#hcClimateGrad)}.tfGradDefs{position:absolute;width:0;height:0;overflow:hidden;pointer-events:none}.tfSide :is(.activityRowName,.activityRowMeta){white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tfSide .activityRow>div{min-width:0}:is(.tfCard,.tfMoreList,.tfMoreActions) .tfPlug.on[data-light] .tfIcon{background:var(--light-soft);color:var(--light-ink)}:is(.tfCard,.tfMoreList,.tfMoreActions) .tfPlug.on[data-tone=alarm] .tfIcon{background:#e53935;color:#fff}.tfMoreList{display:flex;flex-direction:column;gap:var(--ha-space-4, 16px)}.tfMoreGroupName{margin:0 0 var(--ha-space-1, 4px) var(--ha-space-3, 12px);color:var(--muted);font:500 13px/18px var(--font)}.tfMoreTiles{display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}.tfMoreTiles.single{grid-template-columns:1fr}.tfMoreList .activityRow{display:grid;grid-template-columns:var(--chip-size) minmax(0,1fr);align-items:center;gap:var(--ha-space-3, 12px);min-height:var(--tile-min);padding:var(--ha-space-2, 8px) var(--inset);border-radius:var(--r-tile);transition:background .15s ease}.tfMoreList .activityRow:hover{background:var(--tile)}.tfMoreList .activityRow .tfIcon{background:var(--hc-icon);color:var(--hc-icon-ink)}.tfMoreList .tfPlug .tfIcon{border:0;padding:0;cursor:pointer}.tfMoreList .tfPick{grid-template-columns:var(--chip-size) minmax(0,1fr) auto}.tfMoreList :is(.activityRowName,.activityRowMeta){white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tfStar{display:grid;place-items:center;width:36px;height:36px;min-height:0;padding:0;border:0;background:none;color:var(--muted);cursor:pointer}.tfStar[aria-pressed=true]{color:#fa0}.tfStar svg{width:24px;height:24px}.tfMoreHead .activityTitle{flex:1;min-width:0}.tfMoreBackdrop{position:fixed;top:0;right:0;bottom:0;left:0;z-index:180;display:grid;place-items:center;padding:var(--ha-space-4, 16px);background:#00000073}.tfMoreBackdrop,.tfMore,.tfMoreSideInner,.tfMoreSideBody{overscroll-behavior:contain}.tfMoreBackdrop[hidden]{display:none}.tfMoreBackdrop.tfMoreUnder{z-index:179;pointer-events:none}.tfMore{flex:none;width:440px;max-width:100%;min-height:0;overflow:auto;display:flex;flex-direction:column;gap:var(--ha-space-4, 16px);padding:var(--ha-space-5, 20px);border-radius:var(--r-card);background:var(--card);box-shadow:var(--hc-hair-all)}.tfMoreHead{display:flex;align-items:center;justify-content:space-between;gap:var(--ha-space-3, 12px);min-height:36px}.tfMoreState{font:500 28px/1.15 var(--font-tile);letter-spacing:-.01em}.tfMoreSub{margin-top:var(--ha-space-1, 4px);color:var(--muted);font:500 13px/18px var(--font)}.tfMoreState.live{color:var(--primary)}.tfMoreRows{display:flex;flex-direction:column}.tfMoreRow{display:flex;justify-content:space-between;gap:var(--ha-space-4, 16px);padding:var(--ha-space-3, 12px) 0;box-shadow:inset 0 -.4px 0 var(--line);font:400 14px/20px var(--font)}.tfMoreRow span:first-child{color:var(--muted)}.tfMoreNote{color:var(--muted);font:400 12px/16px var(--font)}@media (max-width:1199px) and (min-width:901px){.tfCard{grid-column:span 6}.tfBlock{grid-column:span 12}}@media (max-width:900px){.tfCard,.tfBlock{grid-column:auto}}.tfMoreTileHead .tfName{display:grid;flex:1;min-width:0;cursor:default}.tfMoreTileHead :is(.activityRowName,.activityRowMeta){white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tfMoreTileHead .tfIcon{border:0;padding:0;background:var(--hc-icon);color:var(--hc-icon-ink);cursor:pointer}.tfMoreTileHead div.tfIcon{cursor:default}.tfMoreTileHead.on[data-light] .tfIcon{background:var(--light-soft);color:var(--light-ink)}.tfMoreTileHead.on[data-tone=alarm] .tfIcon{background:#e53935;color:#fff}.tfMorePages{display:grid;grid-auto-flow:column;grid-auto-columns:100%;align-items:start;gap:var(--ha-space-6, 24px);flex:none;overflow-x:auto;overflow-y:hidden;overscroll-behavior-x:contain;scroll-snap-type:x mandatory;scrollbar-width:none;transition:height .25s cubic-bezier(.2,.7,.3,1)}@media (prefers-reduced-motion:reduce){.tfMorePages{transition:none}}.tfMorePages::-webkit-scrollbar{display:none}.tfMorePage{display:flex;flex-direction:column;gap:var(--ha-space-4, 16px);min-width:0;scroll-snap-align:start;scroll-snap-stop:always}.tfMoreSpace{flex:none;display:flex;flex-direction:column;justify-content:space-between;gap:var(--ha-space-3, 12px);height:224px;padding:var(--ha-space-4, 16px);border-radius:16px;background:var(--tile);overflow:hidden}.tfMoreSpace.tfMoreFill{justify-content:center;align-items:center;height:auto;padding:0;background:none;border-radius:0}.tfMoreSpace.tfMoreFill>.tfCoverArt{width:100%;height:auto;max-width:none;align-self:center}.tfMoreSpace.tfMoreFill>.tfDacPad{width:100%;height:100%}.tfMoreBig{display:flex;align-items:baseline;min-width:0;font:500 64px/1 var(--font-tile);letter-spacing:-.03em;white-space:nowrap}.tfMoreBig.live{color:var(--primary)}.tfMoreNum{overflow:hidden;text-overflow:ellipsis}.tfMoreUnit{margin-inline-start:var(--ha-space-2, 8px);font-size:24px;letter-spacing:0}.tfMoreFacts{display:flex;flex:1;flex-direction:column;justify-content:space-evenly;min-height:0}.tfMoreFact{display:flex;justify-content:space-between;gap:var(--ha-space-4, 16px);font:400 14px/20px var(--font)}.tfMoreFact span:first-child{color:var(--muted)}.tfMoreFact span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tfMoreGraph{display:flex;flex:none;flex-direction:column;gap:var(--ha-space-2, 8px)}.tfMoreGraph .tfMoreGroupName{margin:0}.tfMoreGraph .tfGraph.tfDay{width:100%}.tfMoreDots{display:flex;flex:none;justify-content:center;gap:var(--ha-space-1, 4px);margin-top:calc(var(--ha-space-1, 4px) * -1)}.tfMoreDots button{display:grid;place-items:center;width:24px;height:24px;min-height:0;padding:0;border:0;background:none;cursor:pointer}.tfMoreDots button:before{content:"";width:8px;height:8px;border-radius:50%;background:var(--muted);opacity:.45;transition:opacity .15s ease,background .15s ease}.tfMoreDots button[aria-selected=true]:before{background:var(--text);opacity:1}.tfMoreDots.tfMorePageIcons{gap:var(--ha-space-1, 4px);align-self:center;margin-top:0;padding:var(--ha-space-1, 4px);border-radius:20px;background:var(--tile)}.tfMoreDots.tfMorePageIcons button{width:48px;height:32px;border-radius:16px;color:var(--muted);transition:background .15s ease,color .15s ease}.tfMoreDots.tfMorePageIcons button:before{display:none}.tfMoreDots.tfMorePageIcons button svg{width:20px;height:20px;fill:currentColor}.tfMoreDots.tfMorePageIcons button[aria-selected=true]{background:var(--text);color:var(--card)}.tfMoreDots.tfMorePageIcons button:not([aria-selected=true]):hover{color:var(--text)}#homeView .grid>.tfDashTiles>.tfAction.tfHeadOnly,#homeView .grid .tfAction.tfHeadOnly{align-self:start}.tfMoreLink{margin-top:auto}.tfMoreLink svg{transform:none!important}.tfMorePage .tfMoreRows{flex:none}#app.showDensity #homeView :is(.card,.tfAction){position:relative;outline:1px dashed color-mix(in srgb,var(--primary) 70%,transparent);outline-offset:-1px}#app.showDensity #homeView :is(.card,.tfAction):after{content:attr(data-h);position:absolute;top:6px;right:12px;z-index:5;padding:2px var(--ha-space-2, 8px);border-radius:99px;background:var(--primary);color:#fff;font:600 11px/16px var(--font);pointer-events:none}.densityBadge{position:fixed;left:50%;bottom:calc(16px + env(safe-area-inset-bottom,0px));z-index:80;transform:translate(-50%);display:flex;align-items:center;gap:var(--ha-space-3, 12px);padding:var(--ha-space-2, 8px) var(--ha-space-4, 16px);border-radius:99px;background:var(--bright);color:var(--on-bright);font:600 13px/18px var(--font);box-shadow:0 6px 20px #00000040;pointer-events:none;white-space:nowrap}.densityBadge[hidden]{display:none}.densityBadge b{font-variant-numeric:tabular-nums}.densityBadge small{font-weight:400;opacity:.75}#homeView .card.tfCard{container-type:inline-size}#homeView .card.tfCard .activityRows{grid-template-columns:repeat(2,minmax(0,1fr));gap:0}@container (max-width:279px){#homeView .card .activityRows{grid-template-columns:1fr}}.tfMorePair{position:relative;display:flex;align-items:stretch;max-width:100%;max-height:calc(100vh - 32px);max-height:calc(100dvh - 32px)}#app[data-more=sheet] .tfMoreBackdrop{place-items:end center;padding:0}#app[data-more=sheet] .tfMorePair{max-height:85vh;animation:tfSheetIn .28s cubic-bezier(.2,.7,.3,1)}#app[data-more=sheet] .tfMorePair.still{animation:none}#app[data-more=sheet] .tfMore{width:min(640px,100vw)}#app[data-more=sheet] :is(.tfMore,.tfMoreSideInner){border-radius:var(--r-card) var(--r-card) 0 0}@keyframes tfSheetIn{0%{transform:translateY(100%)}}.tfDetailsBtn{display:flex;flex:none;align-items:center;justify-content:space-between;gap:var(--ha-space-3, 12px);width:100%;height:44px;min-height:0;padding:0 var(--ha-space-3, 12px) 0 var(--ha-space-4, 16px);border:0;border-radius:16px;background:var(--tile);color:var(--text);font:600 14px/20px var(--font-tile);cursor:pointer}.tfDetailsBtn svg{width:20px;height:20px;transition:transform .2s ease}.tfDetailsBtn[aria-expanded=true] svg{transform:rotate(180deg)}.tfMoreSide{position:absolute;top:0;bottom:0;left:100%;width:0;overflow:hidden;visibility:hidden;transition:width .28s cubic-bezier(.2,.7,.3,1),visibility 0s linear .28s}.tfMorePair.details .tfMoreSide{width:312px;visibility:visible;transition:width .28s cubic-bezier(.2,.7,.3,1)}.tfMoreSideInner{box-sizing:border-box;display:flex;flex-direction:column;gap:var(--ha-space-4, 16px);width:300px;height:100%;margin-left:var(--ha-space-3, 12px);padding:var(--ha-space-5, 20px);overflow:auto;border-radius:var(--r-card);background:var(--card);box-shadow:var(--hc-hair-all)}.tfMoreSideInner .tfMoreHead{justify-content:flex-start}.tfMorePair.over .tfMoreSide{position:absolute;top:0;right:0;bottom:0;left:0;z-index:1;width:auto;transform:translate(24px);opacity:0;transition:transform .25s cubic-bezier(.2,.7,.3,1),opacity .2s ease,visibility 0s linear .25s}.tfMorePair.over.details .tfMoreSide{width:auto;transform:none;opacity:1;transition:transform .25s cubic-bezier(.2,.7,.3,1),opacity .2s ease}.tfMorePair.over .tfMoreSideInner{width:100%;margin:0}@media (max-width:620px){.tfMoreSideInner{border-radius:var(--r-card) var(--r-card) 0 0}}@media (prefers-reduced-motion:reduce){.tfMorePair,.tfMoreSide{animation:none!important;transition:none!important}}.tfAreaPanel .icon{width:22px;height:22px}#app .hcAreaPanel.tfAreaPanel{padding:0}#app .hcAreaPanel.tfAreaPanel.active{border-radius:28px}.tfAreaPanel .panelExpanded>.tfRoomTile{height:100%;box-sizing:border-box;background:none;box-shadow:none}#app.tfBoard .tfAreaPanel .tfRoomTile[data-rows="1"]{padding:var(--ha-space-2, 8px) var(--ha-space-3, 12px)}#app.tfBoard .tfAreas[data-rows="1"] .hcAreaPanel.tfAreaPanel.active{border-radius:24px}.tfAreaIcon{flex:none;border:0;padding:0;background:var(--hc-icon);color:var(--hc-icon-ink);--mdc-icon-size:22px}button.tfAreaIcon{cursor:pointer}.tfAreaGlyph{display:grid;place-items:center}.tfAreaHead{grid-column:1/-1;margin-bottom:0}#app.tfAreaOpen:not(.tfWeatherOpen) #homeView .grid>.tfBento{display:none}#app.tfWeatherOpen #homeView .grid>.tfBento .wbBento{margin:0;padding:0;justify-content:flex-start}#app.tfWeatherOpen .tfBento.tfPegs .wbBento{display:grid;grid-template-columns:repeat(var(--peg-n),var(--peg-w));grid-auto-rows:var(--tile-min);grid-auto-flow:row dense;align-items:stretch;gap:var(--ha-space-4, 16px);max-width:none}#app.tfWeatherOpen .tfBento.tfPegs .wbItem{width:auto;min-height:0;align-self:stretch;display:flex;flex-direction:column}#app.tfWeatherOpen .tfBento.tfPegs .wbItem>*{flex:1;min-height:0}#app.tfWeatherOpen .tfBento.tfPegs .wbItem[data-size=wide]{grid-column:span 2;grid-row:span 5}#app.tfWeatherOpen .tfBento.tfPegs .wbItem[data-size=double]{grid-column:span 2;grid-row:span 4}#app.tfWeatherOpen .tfBento.tfPegs .wbItem[data-size=tile]{grid-column:span 1;grid-row:span 4}#app.tfWeatherOpen .tfBento.tfPegs .wbCard.wbSquare{aspect-ratio:auto}#app.tfWeatherOpen .tfBento.tfPegs .wbWeather .wbNow{margin-bottom:auto}#app.tfWeatherOpen .tfBento.tfPegs :is(.wbStripScroll,.wbBars .wbDayBars,.wbBars.wbTabbed .wbDayBars){min-height:0}#app.tfBoard .tfAreas[data-rows="5"] .tfACMain{position:absolute;left:10px;right:10px;bottom:170.3px;max-width:none;text-align:center}#app.tfBoard .tfAreas[data-rows="4"] .tfACMain{position:absolute;left:10px;right:10px;bottom:164.1px;max-width:none;text-align:center}.tfACollapsed{flex-direction:column;justify-content:space-between;padding:var(--ha-space-4, 16px) 0 var(--ha-space-3, 12px);container-type:inline-size}.tfACTop{display:flex;flex-direction:column;align-items:center;gap:var(--ha-space-2, 8px);max-width:calc(100% - 20px)}.tfACMain{max-width:calc(100% - 20px);font:200 32px/1.2 var(--font-tile);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tfACName{max-width:100%;font:600 16px/17.5px var(--font);letter-spacing:-.1px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tfACTiles{display:grid;grid-template-columns:repeat(2,var(--tile-min));min-height:var(--tile-min)}.tfACTiles:has(>:nth-child(3)){margin-top:calc(var(--tile-min) * -1)}.tfACTile{display:grid;place-items:center;width:var(--tile-min);height:var(--tile-min)}.tfACTile .tfIcon{background:var(--hc-icon);color:var(--hc-icon-ink)}.tfACTile .tfIcon[data-light]{background:var(--light-soft);color:var(--light-ink)}.tfACTile .tfIcon.alert{background:#e53935;color:#fff}@container (max-width:119px){.tfACTiles{grid-template-columns:var(--tile-min)}.tfACTile:nth-child(n+3){display:none}.tfACTiles:has(>:nth-child(2)){margin-top:calc(var(--tile-min) * -1)}}.tfMore.wide{width:min(1040px,100vw - 32px);padding:var(--ha-space-12, 48px);gap:var(--ha-space-8, 32px);background:var(--bg)}#app[data-more=sheet] .tfMore.wide{width:min(1040px,100vw)}.tfMorePair.over .tfMore.wide+.tfMoreSide .tfMoreSideInner{gap:var(--ha-space-8, 32px);padding:var(--ha-space-12, 48px);background:var(--bg)}#app :is(.tfMore.wide>.tfMoreHead,.tfMorePair.over .tfMore.wide+.tfMoreSide .tfMoreHead){margin:calc(var(--ha-space-5, 20px) - var(--ha-space-12, 48px)) calc(var(--ha-space-5, 20px) - var(--ha-space-12, 48px)) 0 0}#app :is(.tfMore.wide>.tfMoreHead,.tfMorePair.over .tfMore.wide+.tfMoreSide .tfMoreHead) .activityTitle{font-size:24px}@media (max-width:620px){#app :is(.tfMore.wide>.tfMoreHead,.tfMorePair.over .tfMore.wide+.tfMoreSide .tfMoreHead){margin:0}}@media (min-width:621px){#app:not([data-more=sheet]) .tfMoreBackdrop.wide{place-items:start center}}.tfMoreNowRow{display:flex;align-items:center;justify-content:space-between;gap:var(--ha-space-4, 16px)}.tfMore.wide .tfMoreGroup{display:flex;flex-direction:column;gap:var(--ha-space-4, 16px)}.tfMore.wide .tfMoreGroupName{margin:0;color:var(--text);font:400 18px/1.2 var(--font);letter-spacing:-.01em}.tfMoreActions{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(260px,100%),1fr));gap:var(--ha-space-6, 24px)}.tfMoreActions .tfAction{grid-column:auto}.tfMoreBackdrop{grid-template-columns:minmax(0,1fr)}.tfMoreActions .tfAction{min-width:0}.tfMoreActions>.activityRow{align-self:start;display:grid;grid-auto-flow:column;grid-template-columns:auto minmax(0,1fr);align-items:center;align-content:start;gap:var(--ha-space-3, 12px);min-width:0;padding:var(--ha-space-4, 16px);border-radius:28px;background:var(--card);box-shadow:var(--hc-hair)}.tfMoreActions>.activityRow .tfIcon{background:var(--hc-icon);color:var(--hc-icon-ink)}.tfMoreActions>.tfPlug .tfIcon{border:0;padding:0;cursor:pointer}.tfMoreActions>.activityRow :is(.activityRowName,.activityRowMeta){display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tfMoreActions>.activityRow.alert .activityRowMeta{color:var(--danger)}@media (max-width:620px){.tfMore.wide,.tfMorePair.over .tfMore.wide+.tfMoreSide .tfMoreSideInner{width:100%;padding:var(--ha-space-5, 20px) var(--ha-space-4, 16px);gap:var(--ha-space-6, 24px)}}#app.tfDash #homeView{max-width:none;container:tfdash/inline-size}#app.tfDash #homeView .grid{display:flex;flex-wrap:wrap;align-items:flex-start;align-content:flex-start}#app.tfDash .tfDashTitle{order:1!important;flex:0 0 100%;margin:0}#app.tfDash .tfDashBarRow{order:2!important;flex:0 0 100%;display:flex;min-width:0}#app.tfDash .tfDash-wx{order:var(--o,3)!important}#app.tfDash .tfAreas{order:var(--o,4)!important}#app.tfDash .tfDash-favs{order:var(--o,5)!important}#app.tfDash .tfDash-act{order:var(--o,6)!important}#app.tfDash .tfDash-energy{order:var(--o,7)!important}#app.tfDash .tfDash-avg{order:var(--o,8)!important}#app.tfDash :is(.tfDash-aq,.tfDash-pollen,.tfDash-radar,.tfDash-hourly,.tfDash-sun,.tfDash-moon,.tfDash-uv,.tfDash-humidity,.tfDash-pressure,.tfDash-wind,.tfDash-visibility){order:var(--o,8)!important}#app.tfDash .tfDashTiles>*{order:var(--o,9)}#app.tfDash :is(.tfDash-wx,.tfDash-favs,.tfDash-act,.tfDash-energy,.tfDash-avg){flex:1 1 460px;max-width:520px;min-width:0}@container tfdash (width < 640px){#app.tfDash :is(.tfDash-wx,.tfDash-favs,.tfDash-act,.tfDash-energy,.tfDash-avg){flex-basis:100%;max-width:none}}#app .tfNotAdded{display:none!important}#app.tfDash .tfAreas{flex:none;width:min(var(--areas-w,1131px),100%)}@media (min-width:901px){#app.tfDash .tfAreaGallery{overflow-x:auto;scrollbar-width:none}#app.tfDash .tfAreaGallery::-webkit-scrollbar{display:none}#app.tfDash .tfAreaPanel.active{flex:0 0 var(--area-open,409px)}#app.tfDash .tfAreaPanel:not(.active){flex:1 0 128px}}.tfAreaPhone{display:none}@media (max-width:620px){#app .tfAreas .tfAreaGallery{display:none}#app .tfAreas .tfAreaPhone{display:flex;flex-direction:column;gap:var(--ha-space-4, 16px)}.tfAreaStage{position:relative;flex:none;aspect-ratio:1325/982;min-height:0;overflow:clip;touch-action:pan-y}.tfAreaStage>.tfRoomTile{height:100%;box-sizing:border-box;overflow:hidden}.tfAreaPicks{display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:var(--ha-space-2, 8px);padding:0 var(--ha-space-4, 16px)}#app .tfAreaPick{width:100%;height:auto;aspect-ratio:1;border:0;padding:0;border-radius:40%;background:var(--hc-icon);color:var(--hc-icon-ink);cursor:pointer}#app .tfAreaPick.on[data-light]{background:var(--light-soft);color:var(--light-ink)}.tfAreaStage>.tfAreaGoing{position:absolute;top:0;right:0;bottom:0;left:0;pointer-events:none;animation:tfAreaOut .32s cubic-bezier(.2,.7,.3,1) forwards}.tfAreaStage>.tfAreaLand{animation:tfAreaIn .32s cubic-bezier(.2,.7,.3,1) backwards}}@keyframes tfAreaOut{to{translate:calc(var(--dir,1) * (-100% - 16px)) 0}}@keyframes tfAreaIn{0%{translate:calc(var(--dir,1) * (100% + 16px)) 0}}@media (prefers-reduced-motion:reduce){.tfAreaStage>*{animation:none!important}}#app.tfDash .tfDash-bar{flex:none;max-width:100%}#app.tfDash #homeView .card.tfDash-bar{container-type:normal}#homeView .card.tfDash-bar .activityRows{display:grid;grid-template-columns:repeat(var(--bar-cols,6),auto)}#homeView .card.tfDash-bar .activityRow{min-width:200px}#app.tfDash .tfDash-bar :is(.activityRowName,.activityRowMeta){overflow:visible;text-overflow:clip}@container tfdash (width < 640px){#app.tfDash .tfDash-bar{width:100%}#homeView .card.tfDash-bar .activityRows{display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}#homeView .card.tfDash-bar .activityRow{min-width:0}#app.tfDash .tfDash-bar :is(.activityRowName,.activityRowMeta){overflow:hidden;text-overflow:ellipsis}#app.tfDash .tfDashTitle{padding:0 var(--ha-space-4, 16px);box-sizing:border-box}}#app.tfDash .tfDashCard:not(.tfDash-bar){container-type:inline-size}#homeView .card.tfDash-act .activityRows{grid-template-columns:minmax(0,1fr)}#homeView .card.tfDash-act>.activityRows{flex:none;margin-top:auto;max-height:300px;overflow-y:auto;overscroll-behavior:contain;scroll-snap-type:y mandatory;scroll-behavior:smooth;scrollbar-width:thin;scrollbar-color:color-mix(in srgb,var(--text) 25%,transparent) transparent}#homeView .card.tfDash-act>.activityRows>.activityRow{scroll-snap-align:start}#homeView .card.tfDash-energy .activityRows{grid-template-columns:repeat(2,minmax(0,1fr))}.tfDashCard :is(.activityRowName,.activityRowMeta){white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tfDashCard .activityRow>*{min-width:0}.tfDashNone{margin:0;padding:var(--inset) var(--ha-space-4, 16px);color:var(--muted)}.tfDashBento{display:flex;flex-direction:column;min-width:0}#app:not(.tfDash) .tfDashBento{display:none}.tfDashBento:not(:has(.wbItem:not([hidden]))){display:none}.tfDashBento .wb{flex:1;display:flex;flex-direction:column;min-width:0}.tfDashBento .wbBento{flex:1;max-width:none;margin:0;padding:0;display:flex;align-items:stretch}#app .tfDashBento .wbItem{width:100%;align-self:stretch;display:flex;flex-direction:column}#app.house .tfDashBento .wbItem[data-size]{width:100%}#app .tfDashBento .wbItem>.wbCard{flex:1;min-height:0}.tfDash-wx .wbCondition{display:none}#app.tfDash .tfDashTiles{display:contents}.tfDashTiles>:is(.tfAction,.tfDac){flex:none;align-self:stretch;width:calc((100% - var(--grid-gap,8px)) / 2);min-width:0;grid-column:auto}#app.tfBoard #homeView .grid{display:block;position:relative}#app.tfBoard .tfBoardItem{position:absolute;z-index:1;margin:0;max-width:none;min-height:0;box-sizing:border-box}#app.tfEditing.tfBoardReady .tfBoardItem{transition:left .25s cubic-bezier(.2,.7,.3,1),top .25s cubic-bezier(.2,.7,.3,1),height .25s cubic-bezier(.2,.7,.3,1)}#app.tfBoard .tfBoardHidden{display:none!important}#app.tfBoard .tfDashBento .wbWeather .wbNow{margin-bottom:auto}#app.tfBoard .tfDashBento .wbCard.wbSquare{aspect-ratio:auto}#app.tfBoard .tfAreas .hcAreaGallery,#app.tfBoard .tfAreas .hcAreaPanel{height:100%;min-height:0}.tfBoardCells{position:absolute;top:0;left:0;z-index:0;pointer-events:none;color:var(--text)}.tfBoardCells svg{display:block;overflow:visible}.tfBoardCells pattern circle{fill:currentColor;fill-opacity:.16}.tfBoardCells .tfGridCross{fill:none;stroke:currentColor;stroke-opacity:.45;stroke-width:1.5;stroke-linecap:round}#app.tfEditing .tfBoardItem:not(.tfDashTitle,.tfDashBarRow,.tfDashBento){outline:1.5px solid var(--primary);outline-offset:-1.5px;border-radius:var(--r-card)}#app.tfEditing .tfBoardItem:is(.tfAction,.tfDac){border-radius:28px}#app.tfEditing .tfAreas{border-radius:24px}#app.tfEditing .tfDashBento .wbCard{outline:1.5px solid var(--primary);outline-offset:-1.5px}#app.tfEditing .tfBoardItem:not(.tfDashTitle,.tfDashBarRow){cursor:grab;overflow:visible;-webkit-user-select:none;user-select:none;touch-action:none}.tfEditChips{position:absolute;inset:-8px -8px auto -8px;z-index:5;height:40px;display:flex;justify-content:flex-end;pointer-events:none}.tfEditGrip{position:absolute;top:-10px;left:50%;display:grid;place-items:center;width:80px;height:40px;border-radius:var(--r-inner);background:var(--text);color:var(--card);transform:translate(-50%);pointer-events:auto;cursor:grab}.tfEditGrip svg{width:24px;height:24px;fill:currentColor}.tfEditChip{display:grid;place-items:center;width:28px;height:28px;min-height:0;padding:0;border:0;border-radius:50%;background:var(--text);color:var(--card);pointer-events:auto;cursor:pointer}.tfEditChip svg{width:18px;height:18px;fill:currentColor}.tfEditChip:focus-visible{outline:2px solid var(--primary);outline-offset:2px}#app.tfEditing .tfBoardItem.tfDragging{z-index:20;transition:none!important;scale:1.02;cursor:grabbing;filter:drop-shadow(0 10px 30px rgba(0,0,0,.35))}.tfBoardLand{position:absolute;z-index:1;box-sizing:border-box;border:1.5px dashed var(--primary);border-radius:28px;background:color-mix(in srgb,var(--primary) 8%,transparent);pointer-events:none;transition:left .2s,top .2s,width .2s,height .2s}.tfBoardMenu{position:absolute;z-index:30;display:grid;gap:2px;min-width:200px;padding:var(--ha-space-2, 8px);border-radius:var(--r-tile);background:var(--card);box-shadow:var(--hc-hair-all),0 10px 30px #00000059}.tfBoardMenu button{display:flex;align-items:center;min-height:40px;padding:0 var(--ha-space-3, 12px);border:0;border-radius:var(--r-inner);background:transparent;color:var(--text);font:500 14px/20px var(--font);text-align:start;cursor:pointer}.tfBoardMenu button:hover:not(:disabled),.tfBoardMenu button:focus-visible{background:var(--tile);outline:none}.tfBoardMenu button:disabled{opacity:.4;cursor:default}.tfHeight{display:grid;gap:var(--ha-space-2, 8px);padding:var(--ha-space-2, 8px) var(--ha-space-2, 8px) var(--ha-space-2, 8px)}.tfHeightLabel{padding:0 var(--ha-space-2, 8px);color:var(--muted);font:500 12px/16px var(--font)}.tfHeightTabs{display:grid;grid-template-columns:repeat(5,1fr)}.tfBoardMenu .tfHeightTabs button{justify-content:center}.tfBoardMenu .tfHeightTabs button:disabled{opacity:.35}.tfWidth{padding-top:0}.tfWidth .tfHeightTabs{grid-template-columns:repeat(3,auto)}.tfSourceList{display:grid;gap:2px}.tfBoardMenu .tfSourceList button[aria-checked=true]{background:var(--bright);color:var(--on-bright)}.tfBoardMenu .tfSourceList button[aria-checked=true]:hover{background:var(--bright)}.tfBoardMenu .tfWidth .tfHeightTabs button{white-space:nowrap}#app.tfBoard .tfBoardItem:is(.tfDash-favs,.tfDash-act)>.activityRows{grid-auto-rows:var(--tile-min);row-gap:var(--fill-gap,0px);margin-top:0}#app.tfBoard .tfBoardItem:is(.tfDash-favs,.tfDash-act)>.activityRows>.activityRow{min-height:0;height:var(--tile-min);box-sizing:border-box}#app.tfBoard .tfBoardItem.tfDashCard[data-rows="1"]{padding:0;gap:0}#app.tfBoard .tfBoardItem.tfDashCard[data-rows="1"]>.activityHeader,#app.tfBoard .tfBoardItem.tfDashCard[data-rows="1"]>.tfDashGraph{display:none}#app.tfBoard .tfBoardItem.tfDashCard[data-rows="1"]>.activityRows{margin:0;flex:1;grid-auto-rows:100%}#app.tfBoard .tfBoardItem.tfDashCard[data-rows="1"]>.activityRows>.activityRow{height:100%;min-height:0;padding-block:0}#app.tfBoard .tfBoardItem.tfAction[data-rows="1"]{padding:var(--ha-space-2, 8px) var(--ha-space-3, 12px);border-radius:24px}.tfRoomTile{cursor:pointer}.tfRoomTile .tfRoomIcon{border:0;padding:0;background:var(--hc-icon);color:var(--hc-icon-ink)}.tfRoomTile button.tfRoomIcon{cursor:pointer}#app .tfRoomTile .tfIcon.tfIconOpen{border:0;padding:0;background-color:transparent!important;color:var(--hc-icon-ink);cursor:pointer}.tfRoomInline,.tfRoomSub{display:none}.tfRoomReading{display:flex;flex-direction:column;align-items:flex-start;align-self:flex-start;gap:var(--ha-space-1, 4px);min-width:0;max-width:100%;padding:0;border:0;border-radius:8px;background:none;color:inherit;font:inherit;text-align:start;cursor:pointer}.tfRoomBig{overflow:hidden;color:var(--text);font:300 36.8px/36.8px var(--font-tile);letter-spacing:-.74px;white-space:nowrap;text-overflow:ellipsis}#app.tfBoard .tfRoomTile[data-rows="4"] .tfRoomBig{font-size:41.6px;line-height:41.6px;letter-spacing:-1.54px}#app.tfBoard .tfRoomTile[data-rows="5"] .tfRoomBig{font-size:51.2px;line-height:51.2px;letter-spacing:-1.54px}.tfRoomTile:not([data-rows="1"]) :is(.tfRoomDevices,.tfRoomHeads){margin-top:auto}.tfRoomTile>.tfActionHead{margin-bottom:0}.tfRoomSub{overflow:hidden;color:var(--muted);font:400 16px/19px var(--font);white-space:nowrap;text-overflow:ellipsis}.tfRoomDevices{display:flex;gap:var(--ha-space-3, 12px)}.tfRoomDevices .tfIcon{border:0;padding:0;background:var(--hc-icon);color:var(--hc-icon-ink);cursor:pointer}.tfRoomDevices .tfIcon.on[data-light]{background:var(--light-soft);color:var(--light-ink)}#app.tfBoard .tfRoomTile[data-rows="1"] .tfRoomInline{display:inline}#app.tfBoard .tfRoomTile[data-rows="1"] :is(.tfRoomReading,.tfRoomDevices),#app.tfBoard .tfRoomTile[data-rows="2"] .tfRoomDevices{display:none}#app.tfBoard .tfRoomTile:is([data-rows="4"],[data-rows="5"]) .tfActionHead .activityRowMeta{display:none}#app.tfBoard .tfRoomTile:is([data-rows="4"],[data-rows="5"]) .tfRoomSub{display:block}#app.tfBoard .tfRoomTile[data-cols="1"]:is([data-rows="3"],[data-rows="4"],[data-rows="5"]) .tfRoomDevices{display:flex;flex-wrap:wrap}.tfRoomHeads{display:none;gap:0;margin:auto calc(var(--ha-space-3, 12px) * -1) calc(var(--ha-space-3, 12px) * -1)}.tfRoomDev{position:relative;isolation:isolate;display:flex;align-items:center;gap:var(--ha-space-3, 12px);min-width:0;height:var(--tile-min);padding:var(--ha-space-2, 8px) var(--ha-space-3, 12px);box-sizing:border-box;border-radius:20px;cursor:pointer}.tfRoomDev:before{content:"";position:absolute;z-index:-1;top:0;right:0;bottom:0;left:0;border-radius:inherit;pointer-events:none;transition:background .15s ease,box-shadow .15s ease}#app.tfBoard .tfRoomTile:not([data-cols="1"])[data-rows="2"]{gap:var(--ha-space-3, 12px)}@media (hover:hover){.tfRoomDev:hover:before{background:var(--tile);box-shadow:inset 0 0 0 .2px var(--line),inset 0 -.4px 0 var(--line)}}.tfRoomDevName{padding:0;border:0;background:none;color:inherit;font:inherit;text-align:start;cursor:pointer}.tfRoomDev .tfIcon{border:0;padding:0;background:var(--hc-icon);color:var(--hc-icon-ink);cursor:pointer}.tfRoomDev .tfIcon.on[data-light]{background:var(--light-soft);color:var(--light-ink)}.tfRoomDevName{display:flex;flex-direction:column;min-width:0}.tfRoomDevName>span{overflow:hidden;white-space:nowrap;text-overflow:ellipsis}#app.tfBoard .tfRoomTile[data-rows="1"]:not([data-cols="1"]){flex-direction:row;align-items:center;gap:var(--ha-space-3, 12px)}#app.tfBoard .tfRoomTile[data-rows="1"]:not([data-cols="1"])>.tfActionHead{flex:1;margin-bottom:0}#app.tfBoard .tfRoomTile[data-rows="1"]:not([data-cols="1"]) .tfRoomDevices{display:flex}#app.tfBoard .tfRoomTile:not([data-cols="1"]):not([data-rows="1"]) .tfRoomDevices{display:none}#app.tfBoard .tfRoomTile:not([data-cols="1"]):not([data-rows="1"]) .tfRoomHeads{display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}#app.tfBoard .tfRoomTile:not([data-cols="1"]):not([data-cols="2"]):not([data-rows="1"]) .tfRoomHeads{grid-template-columns:repeat(4,minmax(0,1fr))}#app.tfBoard .tfRoomTile[data-cols="2"][data-rows="2"] .tfRoomDev:nth-child(n+3){display:none}#app.tfBoard .tfRoomTile:not([data-cols="1"]):is([data-rows="2"],[data-cols="2"][data-rows="3"]):has(.tfRoomDevices) .tfRoomInline{display:inline}#app.tfBoard .tfRoomTile:not([data-cols="1"]):is([data-rows="2"],[data-cols="2"][data-rows="3"]):has(.tfRoomDevices) .tfRoomReading{display:none}#app.tfBoard .tfDashBento[data-rows="1"] .wbCard{padding:var(--ha-space-2, 8px) var(--ha-space-3, 12px);border-radius:24px}#app.tfBoard .tfDashBento[data-rows="1"] .wbVisual{display:none}#app.tfBoard .tfDash-wx[data-rows="1"] .wbNow{margin:0}#app.tfBoard .tfDash-wx[data-rows="1"] .wbWx.wbS90{width:var(--chip-size);height:var(--chip-size);border-radius:var(--r-inner)}#app.tfBoard .tfDashBento[data-rows] :is(.wb,.wbBento,.wbItem){height:100%;min-height:0}#app.tfBoard .tfDashBento[data-rows] .wbCard{height:100%;min-height:0;box-sizing:border-box;aspect-ratio:auto}#app.tfBoard .tfDash-wx[data-rows="1"] .wbTempBlock{display:flex;flex-direction:column;gap:0;min-width:0}#app.tfBoard .tfDash-wx[data-rows="1"] .wbPlace{order:-1;font:600 var(--t-tile-title)/var(--lh-tile-title) var(--font-tile);letter-spacing:0;color:var(--title);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#app.tfBoard .tfDash-wx[data-rows="1"] :is(.wbDeg,.wbUnit){font:400 16px/1.15 var(--font);letter-spacing:-.02em}#app.tfBoard .tfDash-wx[data-rows="2"] .wbWx.wbS90{width:100px;height:100px;border-radius:31px}#app.tfBoard .tfDash-wx[data-rows="2"] .wbDeg{font-size:80px;line-height:80px}#app.tfBoard .tfDash-wx[data-rows="2"] .wbUnit{font-size:30px;line-height:38px}#app.tfBoard .tfDash-wx[data-rows="2"] .wbTempBlock{gap:0}#app.tfBoard .tfDash-wx[data-rows="2"]:not([data-narrow]) .wbWeather{flex-direction:row;align-items:center;gap:var(--ha-space-4, 16px)}#app.tfBoard .tfDash-wx[data-rows="2"]:not([data-narrow]) .wbNow{flex:none}#app.tfBoard .tfDash-wx[data-rows="2"]:not([data-narrow]) .wbNextHours{display:flex;flex:1 1 0}#app.tfBoard .tfDash-wx[data-rows="3"]:not([data-narrow]) .wbWeather{justify-content:center;padding-top:0;padding-bottom:0}#app.tfBoard .tfDash-wx[data-rows="3"]:not([data-narrow]) :is(.wbNow,.wbSummary){display:none}#app.tfBoard .tfDash-wx[data-rows="3"]:not([data-narrow]) .wbColumns{display:flex;flex:none;height:185px}#app.tfBoard .tfDash-wx[data-rows="3"]:not([data-narrow]) .wbAsDay{display:none}#app.tfBoard .tfDash-wx[data-rows="3"]:not([data-narrow]) .wbAsNow{display:inline}#app.tfBoard .tfDash-wx[data-narrow] .wbCard.wbWeather{gap:var(--ha-space-3, 12px);padding:var(--ha-space-4, 16px)}#app.tfBoard .tfDash-wx[data-narrow]:not([data-rows="1"]) .wbWx.wbS90{width:64px;height:64px;border-radius:20px}#app.tfBoard .tfDash-wx[data-narrow]:not([data-rows="1"]) .wbDeg{font-size:46px;line-height:46px;letter-spacing:-.92px}#app.tfBoard .tfDash-wx[data-narrow]:not([data-rows="1"]) .wbUnit{font-size:20px;line-height:26px}#app.tfBoard .tfDash-wx[data-narrow]:not([data-rows="1"]) .wbTempBlock{gap:0}#app.tfBoard .tfDash-wx[data-narrow] .wbHalves{display:none}#app.tfBoard .tfDash-wx[data-narrow][data-rows="3"] .wbNextHours{display:flex;margin-top:auto}#app.tfBoard .tfDash-wx[data-narrow] .wbHour:nth-child(n+4){display:none}#app.tfBoard .tfDash-wx[data-narrow]:is([data-rows="4"],[data-rows="5"]) .wbColumns{display:flex;flex:none;height:auto;margin-top:auto}#app.tfBoard .tfDash-wx[data-narrow]:is([data-rows="4"],[data-rows="5"]) .wbColumn:nth-child(n+4){display:none}#app.tfBoard .tfDash-wx[data-narrow][data-rows="5"] .wbSummary{display:block}#app.tfBoard .tfDash-wx:not([data-narrow]):is([data-rows="4"],[data-rows="5"]) .wbHalves{display:none}#app.tfBoard .tfDash-wx:not([data-narrow]):is([data-rows="4"],[data-rows="5"]) .wbColumns{display:flex;margin-top:auto}#app.tfBoard .tfDash-wx:not([data-narrow])[data-rows="5"] .wbSummary{display:block}#app.tfBoard .tfDash-wx:is([data-rows="1"],[data-rows="2"],[data-rows="4"]) .wbSummary{display:none}#app.tfBoard .tfDash-wx:is([data-rows="1"],[data-rows="2"],[data-rows="3"]) :is(.wbColumns,.wbHalves){display:none}#app.tfBoard .tfDash-wx[data-rows="4"] .wbColumns{flex:1 1 0;height:auto;min-height:0;margin-top:0}#app.tfBoard .tfDash-wx:is([data-rows="4"],[data-narrow][data-rows="5"]) .wbColumn{justify-content:flex-start;gap:var(--ha-space-2, 8px);padding:var(--ha-space-3, 12px) 0 var(--ha-space-4, 16px)}#app.tfBoard .tfDash-wx:is([data-rows="4"],[data-narrow][data-rows="5"]) .wbColumn .wbWx{width:40px;height:40px;border-radius:16px}#app.tfBoard .tfDash-wx:is([data-rows="4"],[data-narrow][data-rows="5"]) .wbTemps{gap:var(--ha-space-1, 4px)}#app.tfBoard .tfDash-wx[data-rows="4"] .wbHalves>:nth-child(n+5){display:none}#app.tfBoard .tfDash-energy[data-rows="2"] .tfDashGraph{display:none}#app.tfBoard .tfDash-energy:is([data-rows="1"],[data-rows="2"],[data-rows="3"]) .activityRows{grid-template-columns:none;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr)}#app.tfBoard .tfDash-energy[data-rows="3"] .tfDashGraph{min-height:0}#app.tfBoard .tfDashBento[data-rows="2"] .wbBaseRows{display:none}#app.tfBoard .tfDashBento[data-rows="2"] :is(.wbRadar,.wbCompareBars,.wbCompareWords,.wbCompareTemps){display:none}#app.tfBoard .tfDashBento[data-rows="3"] :is(.wbCompareWords,.wbCompareTemps){display:none}#app.tfBoard .tfAreas[data-rows="1"] .tfACTop{display:contents}#app.tfBoard .tfAreas[data-rows="1"] .tfACTiles{display:none}#app.tfBoard .tfAreas[data-rows="1"] .tfACollapsed{display:grid;grid-template-columns:40px minmax(0,1fr);column-gap:var(--ha-space-3, 12px);align-content:center;padding:0}#app.tfBoard .tfAreas[data-rows="1"] .tfACollapsed .tfAreaIcon{grid-row:span 2}#app.tfBoard .tfAreas[data-rows="1"] :is(.tfACName,.tfACMain){margin:0;font-size:14px;line-height:18px;text-align:start;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#app.tfBoard .tfAreas[data-rows="2"] .tfACTiles{display:none}#app.tfBoard .tfAreas:is([data-rows="3"],[data-rows="4"]) .tfACTile:nth-child(n+3){display:none}#app.tfBoard .tfAreas:is([data-rows="3"],[data-rows="4"]) .tfACollapsed{justify-content:flex-start;gap:var(--ha-space-3, 12px)}#app.tfBoard .tfAreas:is([data-rows="3"],[data-rows="4"]) .tfACTiles{margin-top:auto}.tfEditTray{position:fixed;top:calc(var(--header-height,0px) + env(safe-area-inset-top,0px));right:0;bottom:0;z-index:160;display:flex;width:608px;max-width:calc(100vw - 56px);transform:translate(100%);transition:transform .25s cubic-bezier(.2,.7,.3,1);pointer-events:none}.tfEditTray.open{transform:none}.tfEditTray.open.tucked{transform:translate(100%)}.tfEditTray.open :is(.tfTrayInner,.tfTrayTuck){pointer-events:auto}.tfTrayTuck{position:absolute;top:20px;left:-52px;display:grid;place-items:center;width:var(--chip-size);height:var(--chip-size);min-height:0;padding:0;border:0;border-radius:var(--r-inner);background:var(--card);color:var(--text);box-shadow:var(--hc-hair-all);cursor:pointer;--mdc-icon-size:22px}.tfTrayTuck svg{width:22px;height:22px}.tfEditTray:not(.open) .tfTrayTuck{visibility:hidden}.tfTrayInner{flex:1;min-width:0;display:flex;flex-direction:column;gap:var(--ha-space-6, 24px);overflow:auto;overscroll-behavior:contain;padding:var(--ha-space-6, 24px);border-radius:var(--r-card) 0 0 var(--r-card);background:var(--card);box-shadow:var(--hc-hair-all),0 0 40px #0000004d}.tfTrayHead{display:flex;align-items:center;justify-content:space-between;gap:var(--ha-space-3, 12px)}.tfTraySection{display:flex;flex-direction:column;gap:var(--ha-space-2, 8px)}.tfTraySection .sectionLabel{margin:0}.tfTrayNote{margin:0;color:var(--muted);font:400 14px/1.3 var(--font)}.tfTrayCards{display:flex;flex-direction:column;gap:var(--ha-space-2, 8px)}.tfTrayCard{display:flex;align-items:center;gap:var(--ha-space-3, 12px);min-height:var(--tile-min);padding:0 var(--ha-space-4, 16px) 0 var(--ha-space-3, 12px);border:0;border-radius:var(--r-tile);background:var(--tile);color:var(--text);font:600 14px/20px var(--font-tile);text-align:start;cursor:grab;touch-action:none}.tfTrayList{display:flex;flex-direction:column;margin:0;padding:0;list-style:none}.tfTrayFav{display:grid;grid-template-columns:22px var(--chip-size) minmax(0,1fr) 36px 36px;align-items:center;gap:var(--ha-space-2, 8px);min-height:var(--tile-min);padding:0 var(--ha-space-1, 4px) 0 var(--ha-space-2, 8px);border-radius:var(--r-tile)}.tfTrayFav.off{cursor:grab;touch-action:none}.tfTrayFav.off :is(.tfIcon,.tfTrayName){opacity:.5}.tfTrayFav.moving{background:var(--tile)}.tfTrayGrip{display:grid;place-items:center;color:var(--muted);cursor:grab;touch-action:none}.tfTrayGrip svg{width:20px;height:20px;fill:currentColor}:is(.tfTrayFav,.tfTrayPickItem) .tfIcon{background:var(--hc-icon);color:var(--hc-icon-ink)}.tfTrayName{display:flex;flex-direction:column;min-width:0}.tfTrayName>*{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tfTrayBtn{display:grid;place-items:center;width:36px;height:36px;min-height:0;padding:0;border:0;border-radius:12px;background:none;color:var(--text);cursor:pointer}.tfTrayBtn svg{width:20px;height:20px;fill:currentColor}.tfTrayBtn:hover{background:var(--tile)}.tfTrayAdd{align-self:flex-start}.tfTrayPick{display:flex;flex-direction:column;gap:var(--ha-space-2, 8px)}.tfTrayPick[hidden]{display:none}.tfTrayPickItem{display:grid;grid-template-columns:var(--chip-size) minmax(0,1fr);align-items:center;gap:var(--ha-space-3, 12px);width:100%;min-height:var(--tile-min);padding:0 var(--ha-space-3, 12px);border:0;border-radius:var(--r-tile);background:none;color:var(--text);text-align:start;cursor:pointer}.tfTrayPickItem:hover{background:var(--tile)}.tfTraySuggest{margin-top:var(--ha-space-2, 8px)}.tfMiniPhone{position:fixed;top:calc(var(--header-height,0px) + env(safe-area-inset-top,0px) + 20px);bottom:20px;left:max(16px,calc(100vw - min(608px,100vw - 56px) - 380px));z-index:160;display:flex;flex-direction:column;gap:var(--ha-space-2, 8px);width:324px;padding:var(--ha-space-3, 12px);border-radius:44px;background:var(--card);box-shadow:var(--hc-hair-all),0 0 40px #0000004d;opacity:0;transform:translate(16px);transition:opacity .2s ease,transform .25s cubic-bezier(.2,.7,.3,1);pointer-events:none}.tfMiniPhone.open{opacity:1;transform:none;pointer-events:auto}.tfPhoneHead{display:flex;align-items:center;justify-content:space-between;gap:var(--ha-space-3, 12px);padding:var(--ha-space-2, 8px) var(--ha-space-1, 4px) 0 var(--ha-space-3, 12px)}.tfMiniPhone>.tfTrayNote{padding:0 var(--ha-space-3, 12px) var(--ha-space-1, 4px)}.tfLinkBtn{min-height:0;padding:0;border:0;background:none;color:var(--primary);font:inherit;text-decoration:underline;cursor:pointer}.tfPhoneScreen{flex:1;min-height:0;overflow:auto;overscroll-behavior:contain;scrollbar-width:thin;border-radius:32px;background:var(--bg);box-shadow:var(--hc-hair-all);padding:var(--ha-space-4, 16px) 0 var(--ha-space-6, 24px)}.tfPhoneList{display:flex;flex-wrap:wrap;gap:var(--ha-space-3, 12px)}.tfPhoneTitle{width:100%;padding:0 var(--ha-space-3, 12px);color:var(--text);font:800 25.6px/1 var(--font);letter-spacing:-.055em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tfPhoneBlock{display:flex;align-items:flex-start;gap:var(--ha-space-3, 12px);width:100%;min-height:0;padding:var(--ha-space-3, 12px);border:0;border-radius:27px;background:var(--card);box-shadow:var(--hc-hair);color:var(--text);font:600 14px/20px var(--font-tile);text-align:start;cursor:grab;touch-action:none;-webkit-user-select:none;user-select:none}.tfPhoneBlock.tile{width:calc((100% - 12.8px)/2);border-radius:22.4px}.tfPhoneBlock.fixed{align-items:center;color:var(--muted);cursor:default}.tfPhoneBlock.moving{box-shadow:var(--hc-hair),0 0 0 2px var(--primary);cursor:grabbing}.tfPhoneBlock:focus-visible{outline:2px solid var(--primary);outline-offset:2px}.tfPhoneBlock .tfIcon{width:32px;height:32px;border-radius:13px;background:var(--hc-icon);color:var(--hc-icon-ink);--mdc-icon-size:22px}.tfPhoneName{min-width:0;padding-top:var(--ha-space-2, 8px);overflow:hidden;white-space:nowrap;text-overflow:ellipsis}.tfTrayGhost{position:fixed;top:0;left:0;z-index:200;margin:0;pointer-events:none;opacity:.9;background:var(--tile);border-radius:var(--r-tile);box-shadow:0 8px 24px #00000059}.tfFavDrop{position:fixed;z-index:200;width:4px;border-radius:2px;background:var(--primary);pointer-events:none}.tfFavHides{position:absolute;top:0;right:0;bottom:0;left:0;z-index:4;pointer-events:none}.tfFavHide{position:absolute;display:grid;place-items:center;width:32px;height:32px;min-height:0;padding:0;border:0;border-radius:12px;background:var(--card);color:var(--text);box-shadow:var(--hc-hair-all);cursor:pointer;pointer-events:auto}.tfFavHide svg{width:18px;height:18px;fill:currentColor}.tfDash-energy .tfDashGraph{flex:1;min-height:80px;height:auto;margin:var(--inset) 0 0}.tfDash-energy.graphAbove>.activityHeader{order:-2}.tfDash-energy.graphAbove>.tfDashGraph{order:-1;margin:0 0 var(--inset)}#homeView .card.tfDash-energy .activityRow.picked{background:var(--tile);box-shadow:inset 0 0 0 .2px var(--line),inset 0 -.4px 0 var(--line)}.toast.tfToast{top:auto;right:auto;max-width:calc(100vw - 32px);transform:translate(-50%,6px)}.toast.tfToast.show{transform:translate(-50%)}.tfDash-act .activityRow.alert .activityRowName{color:var(--danger)}.activityRow .tfIcon.alert{background:#e53935;color:#fff}.tfGraph.tfDay{flex:none;height:62px;min-height:0}.tfGraph.tfDay text{font-size:10px}#housePane .rubberIndicator{background:var(--bright)}#housePane .tab.active{color:var(--on-bright)}#app.house .settingsSelect{border:1px solid var(--muted)}#app.house .addInput{display:block;width:100%;height:44px;min-height:0;box-sizing:border-box;margin:0;padding:0 var(--ha-space-3, 12px);border:0;border-radius:var(--r-inner)!important;background:var(--tile);box-shadow:var(--hc-hair-all);color:var(--text);font:400 16px/18.4px Inter,system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,sans-serif;letter-spacing:-.32px;-webkit-appearance:none;-moz-appearance:none;appearance:none;outline:none}#app.house .addInput:hover{background:color-mix(in srgb,var(--text) 6%,var(--tile))}#app.house .addInput:focus-visible,#app.house .addInput:focus{background:var(--tile);box-shadow:inset 0 0 0 1.6px var(--primary)}#app.house .addInput::-webkit-search-decoration,#app.house .addInput::-webkit-search-cancel-button{-webkit-appearance:none;-moz-appearance:none;appearance:none}#app.house{--select-chev:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='M3.5 6l4.5 4.5L12.5 6' fill='none' stroke='%23d9d9d9' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")}#app.house.light{--select-chev:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='M3.5 6l4.5 4.5L12.5 6' fill='none' stroke='%2326221e' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")}#app.house select.settingsSelect{-webkit-appearance:none;-moz-appearance:none;appearance:none;padding:0 var(--ha-space-12, 48px) 0 var(--ha-space-4, 16px);background-image:var(--select-chev);background-repeat:no-repeat;background-position:right 16px center;background-size:16px 16px}#app.house .addInput::placeholder{color:var(--muted);opacity:1}#app .activityRows :focus-visible{outline-offset:-2.4px}#app.house :is(button,a,input,select,[tabindex]){scroll-margin-bottom:96px}@media (max-width:620px){#app.house :is(.activityRowName,.activityRowMeta){white-space:normal;text-overflow:clip;overflow:visible;overflow-wrap:break-word;-webkit-hyphens:auto;hyphens:auto}}.tfTooltip{position:fixed;z-index:500;max-width:min(320px,calc(100vw - 16px));padding:var(--ha-space-2, 8px) var(--ha-space-3, 12px);border-radius:10px;background:var(--bright);color:var(--on-bright);font:500 14px/18px var(--font);overflow-wrap:break-word;box-shadow:0 4px 16px #00000040}.tfTooltip[hidden]{display:none}.tfDashGraph rect{transform-box:fill-box;transform-origin:50% 100%}#app.house:is([data-names=cut],[data-names=scroll]) :is(.activityRowName,.activityRowMeta){white-space:nowrap;overflow:hidden;text-overflow:ellipsis;overflow-wrap:normal}#app.house[data-names=wrap] :is(.activityRowName,.activityRowMeta){display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;white-space:normal;overflow:hidden;text-overflow:ellipsis;overflow-wrap:break-word;-webkit-hyphens:auto;hyphens:auto}#app.tfBoard .tfDash-favs>.activityRows{min-height:0;overflow-y:auto;scrollbar-width:thin}#app.house :is(.tfIcon,.tfAreaIcon,.tfRoomIcon){--chip-hi:.0375;background-image:linear-gradient(180deg,#ffffff08,#fff0)!important;box-shadow:inset 0 1px rgba(255,255,255,var(--chip-hi)),inset 0 -1px color-mix(in srgb,currentColor 3%,transparent),inset 0 -3px 6px color-mix(in srgb,currentColor 3.5%,transparent)}#app.house :is(.on[data-light] .tfIcon,.tfIcon.on[data-light],.tfACTile .tfIcon[data-light],.on[data-tone=alarm] .tfIcon,.tfIcon[data-light]){--chip-hi:.1375}#app.tfWeatherOpen .tfBento.tfPegs .wbItem[data-xl]{grid-row:span 5}#app.tfBoard .tfDashBento:not([data-rows="5"]) .wbItem[data-xl] .wbCallouts{display:none}#app.tfBoard .tfDashBento:is([data-rows="2"],[data-rows="3"]) .wbZone{flex:1;height:auto;background:none;box-shadow:none;padding:0;align-items:flex-start}#app.tfBoard .tfDashBento[data-rows="3"] .wbItem[data-xl] .wbCallouts{display:flex;margin-top:0}#app.tfBoard .tfDashBento[data-rows="1"] :is(.wbZone,.wbCallouts){display:none}#app .wbZoneM{display:none}:is(#app.tfBoard .tfDashBento:is([data-rows="2"],[data-rows="3"]),#app.tfWeatherOpen .tfBento.tfPhonePegs) .wbZone:has(>.wbZoneM){display:flex;align-items:flex-start;justify-content:flex-start}:is(#app.tfBoard .tfDashBento:is([data-rows="2"],[data-rows="3"]),#app.tfWeatherOpen .tfBento.tfPhonePegs) .wbZone:has(>.wbZoneM)>:not(.wbZoneM){display:none}:is(#app.tfBoard .tfDashBento:is([data-rows="2"],[data-rows="3"]),#app.tfWeatherOpen .tfBento.tfPhonePegs) .wbZoneM{display:flex}#app.tfWeatherOpen .tfBento.tfPegs .wbBento{grid-auto-flow:row}#app.tfWeatherOpen .tfBento.tfPegs .wbItem[data-break]{grid-column-start:1}#app.house.tfWeatherOpen #homeView{max-width:none}#app.house #settingsView .toggleList{border-radius:var(--r-card);padding-block:var(--ha-space-1, 4px)}#app.house #settingsView .toggleRow{padding-left:var(--ha-space-4, 16px);padding-right:var(--ha-space-4, 16px)}#app.house #settingsView .toggleRow:not([hidden])~.toggleRow:before{left:18px}#app.house .view{margin-left:0}#app.house #settingsView .toggleList>.tfCardTitle{display:flex;align-items:center;min-height:28px;padding:var(--ha-space-4, 16px) var(--ha-space-4, 16px) 2px;font:500 18px/1.2 var(--font-tile);letter-spacing:-.01em;color:var(--text)}.tfLightView{display:flex;padding:var(--ha-space-1, 4px) 0 var(--ha-space-4, 16px)}#housePane.tfLightCardsOn .houseTab .metaTableWrap,#housePane.tfLightCardsOn .houseTab .tfTableNote{display:none}#housePane.tfLightCardsOn .tfLightCards{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:var(--ha-space-2, 8px)}#housePane:not(.tfLightCardsOn) .tfLightCards{display:none}@container housepane (width < 720px){#housePane:not(.tfLightCardsOn) .houseTab .metaTableWrap{display:none}#housePane:not(.tfLightCardsOn) .tfLightCards{display:grid}}#app.house.light .tfSum{--sum-ink:var(--sum-d,var(--hc-icon-ink))}#app.house.light .tfSum[data-summary=climate]{--g0:var(--g0-d);--g1:var(--g1-d);--g2:var(--g2-d)}#app.house .tfTrayInner{gap:var(--ha-space-8, 32px)}#app.house .tfTraySection{gap:var(--ha-space-3, 12px)}#app.house{--font:Geist,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;font-family:var(--font)}#app.house #housePane .toggleRow>:is(.themeChoice,.settingsSelect){align-self:flex-start;width:auto;max-width:100%}#app.house #housePane .themeChoice{display:inline-flex}#app.house #housePane .themeChoice>button{flex:0 1 auto;min-width:0;padding:0 var(--ha-space-4, 16px);overflow:hidden;text-overflow:ellipsis}#app.house #housePane .toggleRow{min-width:0}#app.house #housePane .toggleRow>.settingsSelect{min-width:200px}#app.house :is(.tfBoardMenu .tfHeightTabs,.wb .wbSegments){display:inline-flex;width:auto;align-self:flex-start}#app.house :is(.tfBoardMenu .tfHeightTabs,.wb .wbSegments) button{flex:0 0 auto;padding:0 var(--ha-space-4, 16px)}@media (max-width:620px){#app.house.tfDash:not(.tfEditing):not(.tfOverview) #homeView>.grid{display:flex!important;flex-wrap:wrap;align-items:flex-start;gap:var(--grid-gap);height:auto!important}#app.house.tfDash:not(.tfEditing):not(.tfOverview) #homeView>.grid .tfBoardItem{position:relative!important;left:auto!important;top:auto!important}#app.house.tfDash:not(.tfEditing):not(.tfOverview) #homeView>.grid>.tfBoardItem:not(.tfDash-favs){height:auto!important}#app.house.tfDash:not(.tfEditing) .tfDash-wx .wbSummary{flex:none;margin-top:0;container-type:normal}#app.house.tfDash:not(.tfEditing) .tfDash-wx .wbSummaryText{position:static}}#app.house :is(#housePane .themeChoice,.wb .wbSegments,.tfBoardMenu .tfHeightTabs){height:32px;padding:var(--ha-space-1, 4px);gap:var(--ha-space-1, 4px);box-sizing:border-box}#app.house :is(#housePane .themeChoice>button,.wb .wbSegments button,.tfBoardMenu .tfHeightTabs button){height:24px!important;padding:0 var(--ha-space-3, 12px);border-radius:12px!important;font:600 12px/16px var(--font-tile)!important}.tfPlantProblem{flex:1 1 0;min-height:184px;flex-direction:column}.tfGraph.tfPlantGraph{flex:1 1 0;width:calc(100% - 20px);height:auto;min-height:160px;margin:0 var(--ha-space-3, 12px)}.tfGraph .tfGuide{stroke:var(--muted);stroke-width:1;stroke-dasharray:3 4;vector-effect:non-scaling-stroke}.tfGraph .tfGuideWord{font-size:11px}#app .tfMoreBackdrop :is(.tfMore,.tfMoreSideInner){box-shadow:inset 0 0 0 1px var(--line)}.tfDashTitle .tfGreeting{display:block;margin-bottom:var(--ha-space-2, 8px);font:500 20px/1.2 var(--font-tile);letter-spacing:0;color:var(--muted)}#app.light{--title:#55504a}#app.light :is(.activityTitle,.hcCardTitle,.wbTitle,.activityRowName,.hcRowName,.wbName){color:var(--title)}#app.light .tfRoomTile .tfActionHead .activityRowName{color:var(--text)}#app.light .tfRoomBig{color:var(--title)}#app.tfOverview.tfDash #homeView .tfSum:not([data-summary=alerts]) .tfIcon{background:none}#app.tfOverview.tfDash #homeView .card.tfDash-bar{width:100%;max-width:none}#app.tfOverview.tfDash #homeView .card.tfDash-bar .activityRows{display:flex;justify-content:space-between}#app.tfOverview.tfDash #homeView .card.tfDash-bar .activityRow{flex:none}#app.tfOverview.tfDash #homeView .card.tfDash-bar .activityRows.hcBarRows{display:grid;grid-template-columns:repeat(var(--bar-cols,3),minmax(0,1fr))}#app.tfOverview.tfDash #homeView .card.tfDash-bar .activityRows.hcBarRows>.activityRow{min-width:0}@media (max-width:620px){#app.tfOverview.tfDash #homeView .card.tfDash-bar .activityRows{display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}}#app.tfOverview.tfDash #homeView .tfDash-favs{padding:var(--ha-space-3, 12px);border-radius:var(--r-card)}#app.tfOverview.tfDash #homeView .tfDash-favs>.activityRows{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));grid-auto-rows:var(--tile-min);row-gap:var(--ha-space-6, 24px);max-height:100%;margin:0;overflow-y:auto;scrollbar-width:none}#app.tfOverview.tfDash #homeView .tfDash-favs>.activityRows::-webkit-scrollbar{display:none}.hcFadeList.hcMore{-webkit-mask-image:linear-gradient(to bottom,#000 calc(100% - 40px),transparent);mask-image:linear-gradient(to bottom,#000 calc(100% - 40px),transparent)}#app.tfOverview.tfDash #homeView .tfDash-favs>.activityRows>.activityRow{height:var(--tile-min);min-height:0;padding:var(--ha-space-2, 8px) var(--ha-space-3, 12px);box-sizing:border-box}#app.tfOverview.tfDash #homeView .tfDash-wx .wbCard.wbWeather{gap:0;padding:var(--ha-space-4, 16px)}#app.tfOverview.tfDash #homeView .tfDash-wx .wbCondition,#app.tfOverview.tfDash #homeView .tfDash-wx .wbNextHours,#app.tfOverview.tfDash #homeView .tfDash-wx .wbHalves{display:none!important}#app.tfOverview.tfDash #homeView .tfDash-wx .wbSummary{flex:none;height:auto;margin:var(--ha-space-4, 16px) 0 0;container:none}#app.tfOverview.tfDash #homeView .tfDash-wx .wbSummaryText{position:static;-webkit-line-clamp:1}#app.tfOverview.tfDash #homeView .tfDash-wx .wbColumns{display:flex!important;height:159px;margin-top:auto;border-radius:var(--r-tile)}#app.tfOverview.tfDash #homeView .tfDash-wx .wbColumn{padding:var(--ha-space-2, 8px) 0;background:none}#app.tfOverview.tfDash #homeView .tfDash-wx .wbColumn:hover{background:var(--tile)}#app.tfOverview.tfDash #homeView .tfDash-wx .wbColumn .wbWx.wbS60{width:60px;height:60px;border-radius:20px}#app.tfOverview.hcSumsFit.tfDash #homeView .card.tfDash-bar{width:max-content;max-width:100%}#app.tfOverview.hcSumsFit.tfDash #homeView .card.tfDash-bar .activityRows{justify-content:flex-start}#app.tfOverview.hcSumsFit.tfDash #homeView .card.tfDash-bar .activityRows.hcBarRows{grid-template-columns:repeat(var(--bar-cols,3),auto)}#app.tfOverview.hcFavStrip.tfDash #homeView .tfDash-favs{height:auto!important;padding:var(--ha-space-3, 12px);container-type:normal}#app.tfOverview.hcFavStrip.tfDash #homeView .tfDash-favs>.activityRows{display:flex;justify-content:space-between;grid-auto-rows:auto;row-gap:0;max-height:none}#app.tfOverview.hcFavStrip.tfDash #homeView .tfDash-favs>.activityRows>.activityRow{flex:none;width:240px;height:var(--tile-min)}#app.tfOverview.hcFavStrip.tfDash #homeView .tfDash-favs>.activityRows.hcBarRows{display:grid;grid-template-columns:repeat(var(--bar-cols,3),minmax(0,1fr))}#app.tfOverview.hcFavStrip.tfDash #homeView .tfDash-favs>.activityRows.hcBarRows>.activityRow{width:auto;min-width:0}#app.tfOverview.hcFavStrip.hcSumsFit.tfDash #homeView .tfDash-favs{width:max-content!important;max-width:100%}#app.tfOverview.hcFavStrip.hcSumsFit.tfDash #homeView .tfDash-favs>.activityRows{justify-content:flex-start}#app.tfOverview.hcFavStrip.hcSumsFit.tfDash #homeView .tfDash-favs>.activityRows.hcBarRows{grid-template-columns:repeat(var(--bar-cols,3),240px)}@media (max-width:620px){#app.tfOverview.hcFavStrip.tfDash #homeView .tfDash-favs>.activityRows{display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}#app.tfOverview.hcFavStrip.tfDash #homeView .tfDash-favs>.activityRows>.activityRow{width:auto;min-width:0}}#app.tfOverview.tfBoard #homeView .hcFloor{position:absolute;z-index:1;display:flex;align-items:center;height:24px;margin:0;box-sizing:border-box}#app.tfOverview.tfBoard #homeView .hcFloorBox{position:absolute;z-index:0;border-radius:40px;background:color-mix(in srgb,var(--text) 5%,transparent);box-sizing:border-box;pointer-events:none}#app.tfOverview #homeView .hcFloorName{margin:0;font:500 16px/24px var(--font);color:var(--title,var(--text));white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#app.hcHomeEditing.tfOverview #homeView .tfBoardItem.tfRoomTile{cursor:default;outline:0}#app.hcHomeEditing.tfOverview #homeView .tfBoardItem:not(.tfDashTitle,.tfDashBarRow,.tfRoomTile){cursor:grab;-webkit-user-select:none;user-select:none;touch-action:none;outline:1.5px solid var(--primary);outline-offset:-1.5px}#app.hcHomeEditing.tfBoardReady #homeView .tfBoardItem{transition:left .34s cubic-bezier(.2,1.35,.4,1),top .34s cubic-bezier(.2,1.35,.4,1)}@media (prefers-reduced-motion:reduce){#app.hcHomeEditing.tfBoardReady #homeView .tfBoardItem{transition:none}}#app.hcHomeEditing #homeView .tfBoardItem.tfDragging{z-index:20;transition:none!important;scale:1.02;cursor:grabbing;filter:drop-shadow(0 10px 30px rgba(0,0,0,.35))}.tfEditTray .tfTrayInner{scrollbar-width:none}.tfEditTray .tfTrayInner::-webkit-scrollbar{display:none}.hcHeChoiceLine{flex-wrap:wrap;gap:var(--ha-space-2, 8px) var(--ha-space-3, 12px)}.hcHeChoiceLine>.hcHeChoice{margin-left:auto}.hcHeChoice.themeChoice{display:inline-flex;flex-wrap:nowrap;height:32px;padding:var(--ha-space-1, 4px);gap:var(--ha-space-1, 4px);box-sizing:border-box;border-radius:16px;background:var(--control-2,var(--hc-icon))}#app .hcHeChoice>button{height:24px!important;min-height:0;padding:0 var(--ha-space-3, 12px);border:0;border-radius:12px!important;background:none;color:var(--text);font:600 12px/16px var(--font-tile)!important;white-space:nowrap}#app .hcHeChoice>button[aria-pressed=true]{background:var(--card);color:var(--text);box-shadow:var(--hc-hair-all)}.hcHeBody{display:flex;flex-direction:column;gap:var(--ha-space-3, 12px)}.hcHeBody>.tfTrayNote{margin:0 0 var(--ha-space-2, 8px)}.hcHeLabel{display:flex;align-items:center;gap:var(--ha-space-1, 4px)}.hcHeLine{display:flex;align-items:center;gap:var(--ha-space-1, 4px);min-height:44px}.hcHeLine>.activityRowName{min-width:0}.hcHeLine>.switch{margin-left:auto}.hcHeLink{display:inline;min-height:0;padding:0;border:0;background:none;font:inherit;color:var(--primary);text-decoration:underline;cursor:pointer}.hcHeList{display:flex;flex-direction:column;gap:2px;margin:0;padding:0;list-style:none}.hcHeRow{display:grid;grid-template-columns:36px var(--chip-size) minmax(0,1fr) auto;align-items:center;gap:var(--ha-space-3, 12px);min-height:var(--tile-min);padding:0 var(--ha-space-1, 4px);border-radius:var(--r-tile)}.hcHeRow .tfIcon{background:var(--hc-icon);color:var(--hc-icon-ink)}.hcHeRow.moving{background:var(--card);box-shadow:var(--hc-hair-all)}:is(.hcHeRow,.tfTrayFav):is(.hcListDragging,.hcListLanding){position:relative;z-index:5;background:var(--card)}:is(.hcHeRow,.tfTrayFav).hcListDragging{filter:drop-shadow(0 10px 30px rgba(0,0,0,.35));cursor:grabbing}.hcHeGrip{color:var(--muted);cursor:grab;touch-action:none}.hcHeSum .tfIcon{color:var(--sum-ink,var(--hc-icon-ink))}#app .hcHeRow.hcHeSum .tfIcon{background-color:transparent}#app.house .hcHeSum{--sum-ink:var(--sum-d,var(--hc-icon-ink))}#app.house.light .hcHeSum{--sum-ink:var(--sum-l,var(--hc-icon-ink))}.hcInfoBtn{display:grid;place-items:center;flex:none;width:28px;height:28px;min-height:0;padding:0;border:0;border-radius:var(--r-fine,12px);background:none;color:var(--muted);cursor:pointer}.hcInfoBtn svg{width:18px;height:18px;fill:currentColor}.hcInfoBtn:hover,.hcInfoBtn[aria-expanded=true]{background:var(--tile);color:var(--text)}.hcInfoPop{position:fixed;z-index:320;width:280px;max-width:calc(100vw - 16px);display:flex;flex-direction:column;gap:var(--ha-space-2, 8px);padding:var(--ha-space-4, 16px);border-radius:var(--r-inner);box-shadow:var(--hc-hair-all),0 8px 28px #0000002e}.hcInfoPop[hidden]{display:none}.hcInfoTitle{font:600 14px/20px var(--font-tile);color:var(--text)}.hcInfoText{font:400 14px/1.45 var(--font);color:var(--text)}.hcInfoText p{margin:0}.hcInfoText ul{margin:var(--ha-space-2, 8px) 0 0;padding-left:var(--ha-space-4, 16px)}.hcInfoMore{align-self:flex-start;font:600 14px/20px var(--font-tile);color:var(--primary);text-decoration:underline}#app .tfTrayAdd.hcAddBtn{display:inline-flex;align-items:center;gap:var(--ha-space-2, 8px);height:32px;min-height:0;margin:var(--ha-space-3, 12px) 0 var(--ha-space-3, 12px);padding:0 var(--ha-space-4, 16px) 0 var(--ha-space-3, 12px);border:0;border-radius:16px!important;background:#03a9f4;color:#fff;font:600 14px/20px var(--font-tile);text-decoration:none!important}#app .tfTrayAdd.hcAddBtn svg{width:18px;height:18px;flex:none;fill:currentColor}#app .tfTrayAdd.hcAddBtn:hover{background:#0398dc}#app .tfTrayAdd.hcAddBtn[aria-expanded=true]{background:#0288d1}.tfEditTray:not(.hcHomeTray) .tfTraySection:not(.hcFirst){padding-top:var(--ha-space-6, 24px);border-top:1px solid var(--line)}#app.house .tfEditTray:not(.hcHomeTray) .tfTrayInner{gap:var(--ha-space-6, 24px)}.hcHeRule{width:100%;height:0;margin:var(--ha-space-2, 8px) 0;border:0;border-top:1px solid var(--line)}.tfEditTray .hcTrayTabs{display:flex;align-self:stretch;margin:0 0 var(--ha-space-1, 4px);flex:none}.tfEditTray .hcTrayTabs .tab{flex:1 1 0;min-height:36px;padding:0 var(--ha-space-3, 12px);font:600 14px/20px var(--font-tile)}.tfEditTray .hcTrayTabs .rubberIndicator{background:var(--text)}.tfEditTray .hcTrayTabs .tab.active{color:var(--card)}.tfEditTray .tfTraySection[hidden]{display:none!important}.hcTrayList{display:grid;gap:0;padding:0}.hcTrayList .hcRow{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:var(--ha-space-3, 12px);width:100%;min-height:var(--tile-min);padding:var(--ha-space-2, 8px) var(--ha-space-4, 16px);border:0;border-radius:0;background:transparent;color:var(--text);font:600 14px/20px var(--font-tile);text-align:start;cursor:pointer;box-sizing:border-box}.hcTrayList .hcRow+.hcRow{box-shadow:inset 0 1px var(--line)}.hcTrayList .hcRowText{display:grid;min-width:0}.hcTrayList .hcRowName{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.hcTrayList .hcRowEnd{display:grid;place-items:center;width:24px;height:24px;color:var(--muted)}.hcTrayList .hcRowEnd svg{display:block;width:20px;height:20px}#app .tfEditTray :is(.hcTrayList,.hcTrayBack){display:none}@media (max-width:620px){#app .tfEditTray .hcTrayTabs{display:none}#app .tfEditTray:not(.hcTrayIn) .hcTrayList{display:grid;flex:none;padding:0}#app .tfEditTray .hcTrayList .hcConfigRow{grid-template-columns:minmax(0,1fr) auto;margin-inline:calc(var(--ha-space-3, 12px) * -1);width:calc(100% + 2 * var(--inset))}#app .tfEditTray:not(.hcTrayIn) :is(.tfTraySection,.hcHeTabBody){display:none!important}#app .tfEditTray.hcTrayIn .hcHeAreasNote{display:none}#app .tfEditTray.hcTrayIn .hcTrayBack{display:inline-flex;flex:none;width:40px;height:40px;margin-block:calc(var(--ha-space-1, 4px) * -1)}#app .tfEditTray.hcTrayIn .tfTrayHead{justify-content:flex-start;gap:var(--ha-space-3, 12px)}#app .tfEditTray.hcTrayIn .tfTrayHead>:last-child:not(.activityTitle){margin-left:auto}}.hcHeTabBody{display:flex;flex-direction:column;gap:var(--ha-space-2, 8px)}.hcHomeTray .hcTrayTabs{margin:0 0 var(--ha-space-2, 8px)}#homeView .grid.tfStack{grid-auto-rows:1px;row-gap:0}#homeView .grid.tfStack>*{align-self:start}.tfTrayPop{position:fixed;z-index:260;right:calc(min(608px,100vw - 56px) + 12px);width:300px;max-width:calc(100vw - 80px);display:grid;gap:2px;padding:var(--ha-space-3, 12px)!important;background:var(--card);box-shadow:var(--hc-hair-all),0 10px 30px #00000059}.tfTrayPop[hidden]{display:none}.tfTrayPopTitle{padding:var(--ha-space-1, 4px) var(--ha-space-2, 8px) var(--ha-space-2, 8px);font:500 18px/1.2 var(--font-tile);letter-spacing:-.01em;color:var(--text)}.tfTrayPopRow{display:flex;align-items:center;gap:var(--ha-space-3, 12px);min-height:var(--tile-min);padding:0 var(--ha-space-2, 8px)}.tfTrayPopRow .tfIcon{background-color:var(--hc-icon)}.tfTrayPopName{flex:1;min-width:0;font:600 14px/20px var(--font-tile);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#app .tfMoreBackdrop:not(.wide) .tfMore{height:min(600px,85dvh)}#app .tfMoreBackdrop:not(.wide) .tfMorePages{flex:1 1 auto;min-height:0;height:auto!important;align-items:stretch}#app .tfMoreBackdrop:not(.wide) .tfMorePage{overflow-y:auto;overscroll-behavior:contain;scrollbar-width:none}#app .tfMoreBackdrop:not(.wide) .tfMorePage[aria-label=Control]>:first-child{margin-top:auto}#app .tfMoreBackdrop:not(.wide) .tfMoreSpace{flex:1 1 auto;height:auto;min-height:224px}#app .tfMoreBackdrop:not(.wide) .tfMoreSpace.tfMoreFill{min-height:0;container-type:size}#app .tfMoreBackdrop:not(.wide) .tfMoreSpace.tfMoreFill>.tfCoverArt{width:min(100%,100cqh);height:auto}.tfMorePage[aria-label=Control]>:not(.tfMoreSpace,.tfPlantProblem,.tfMoreLink)+:not(.tfMoreSpace,.tfPlantProblem,.tfMoreLink){margin-top:var(--ha-space-4, 16px)}.tfMoreSwitch{display:flex;align-items:center;justify-content:center;min-height:0;padding:0;border-radius:0;background:none}.tfMoreSwitch .tfIcon{width:min(240px,100%);height:min(240px,100%);aspect-ratio:1;min-height:0;border:0;padding:0;border-radius:40%;background:var(--hc-icon);color:var(--hc-icon-ink);cursor:pointer;--mdc-icon-size:204px}.tfMoreSwitch.on[data-light] .tfIcon{background:var(--light-soft);color:var(--light-ink)}.tfMoreSwitch.on[data-tone=alarm] .tfIcon{background:#e53935;color:#fff}@media (max-width:620px){#app .tfMoreBackdrop{place-items:end center;padding:0 var(--ha-space-4, 16px) max(var(--ha-space-4, 16px),env(safe-area-inset-bottom,0px))}#app .tfMoreBackdrop .tfMorePair{width:100%;max-height:85dvh}#app .tfMoreBackdrop :is(.tfMore,.tfMoreSideInner){width:100%;border-radius:var(--r-card);box-shadow:inset 0 0 0 1px var(--line),0 10px 30px #00000047}#app .tfMoreBackdrop .tfMore{padding-top:var(--ha-space-3, 12px);outline:none}#app .tfMoreBackdrop .tfMore:before{content:"";display:block;position:sticky;top:10px;z-index:2;flex:none;width:36px;height:5px;margin:0 auto;border-radius:3px;background:var(--line)}#app .tfMoreBackdrop .tfMore [data-more-close]{display:none}}#app .tfMoreBackdrop:not(.wide) .tfMore{height:min(604.4px,calc(100dvh - 32px))}#app .tfMoreBackdrop:not(.wide) .tfMorePages{transition:none}#app .tfMoreBackdrop:not(.wide) .tfMorePop>.tfMorePage:not([aria-label=Info]){display:flex;flex-direction:column;gap:var(--ha-space-4, 16px);overflow:hidden}#app .tfMoreBackdrop:not(.wide) .tfMorePop>.tfMorePage>.tfMoreSpace{flex:1 0 224px;min-height:224px;margin-top:0}.tfMoreCtl{display:flex;flex-direction:column;gap:var(--ha-space-4, 16px);flex:0 1 auto;min-height:0;overflow-y:auto;overscroll-behavior:contain;scrollbar-width:none}.tfMoreCtl::-webkit-scrollbar{display:none}.tfMoreCtl:empty{display:none}#app .tfMoreBackdrop:not(.wide) .tfMorePages{margin:calc(var(--ha-space-4, 16px) * -1);padding:var(--ha-space-4, 16px);gap:var(--ha-space-8, 32px);scroll-padding-inline:var(--ha-space-4, 16px)}#app .tfMoreBackdrop:not(.wide) .tfMorePop>.tfMorePage:not([aria-label=Info]){overflow:visible;min-height:0}#app .tfMoreBackdrop:not(.wide) :is(.tfMorePages:not(.tfMorePop)>.tfMorePage,.tfMorePop>.tfMorePage[aria-label=Info]){margin:calc(var(--ha-space-4, 16px) * -1);padding:var(--ha-space-4, 16px)}.tfMoreCtl{margin:calc(var(--ha-space-4, 16px) * -1);padding:var(--ha-space-4, 16px)}.tfMoreSwap{display:grid}.tfMoreSwap>*{grid-area:1/1}#app .tfMoreSwap>.tfBar{transition:opacity .26s cubic-bezier(.2,0,0,1),translate .32s cubic-bezier(.34,1.2,.64,1),visibility .32s,box-shadow var(--ab-out) var(--ab-ease),transform var(--ab-out) var(--ab-ease)}.tfMorePage[data-mode=colour] .tfMoreSwap>:not(.hue){opacity:0;translate:28px 0;visibility:hidden;pointer-events:none}.tfMorePage:not([data-mode=colour]) .tfMoreSwap>.hue{opacity:0;translate:-28px 0;visibility:hidden;pointer-events:none}@media (prefers-reduced-motion:reduce){#app .tfMoreSwap>.tfBar{transition:none}}#app .tfMorePages.tfMoreHold{overflow-x:hidden}#app .tfMoreBackdrop:not(.wide) .tfMorePop>.tfMorePage>.tfMoreSpace.tfLightSpace{position:relative;flex:1 0 224px;display:flex;align-items:center;justify-content:center;padding:0;border-radius:0;background:none;overflow:visible}.tfVCols{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--ha-space-4, 16px);width:calc((100% - 16px)*.7 + 16px);height:70%;transition:opacity .22s ease,visibility .22s}.tfVCols:has(>:only-child){width:calc((100% - 16px)*.35)}.tfVCols:has(>:only-child){grid-template-columns:minmax(0,1fr)}.tfVCol,.tfVSwap>*{display:flex;flex-direction:column;gap:var(--ha-space-2, 8px);min-height:0}.tfVSwap{display:grid;min-height:0}.tfVSwap>*{grid-area:1/1}#app .tfVBar{flex:1;height:auto;min-height:0;border-radius:24px;touch-action:none;box-shadow:var(--hc-hair-all)}#app .tfVBar.bright{background:var(--tile)}#app .tfVBar.bright i{inset:auto 0 0 0;width:auto;background:linear-gradient(180deg,#ffc247,#fa0)}.tfVBar .tfBarIcon{position:absolute;left:14px;top:14px;width:22px;height:22px;color:var(--text);pointer-events:none;--mdc-icon-size:22px}.tfVBar .tfBarIcon>*{width:22px;height:22px}#app .tfVBar.ctf{background:linear-gradient(180deg,#fa0,#ffc247 25%,#fff7ee 55%,#d7e7ff)}#app .tfVBar.huev{background:linear-gradient(180deg,red,#ff0 17%,#0f0 33%,#0ff,#00f 67%,#f0f 83%,red)}#app .tfVBar b{left:50%;right:auto;bottom:auto;width:32px;height:4px;margin:-2px 0 0 -16px;border-radius:2px}#app .tfVSwap>*{transition:opacity .18s ease,visibility .18s}.tfMorePage[data-mode=colour] .tfVSwap>.tfVWarm{opacity:0;visibility:hidden;pointer-events:none}.tfMorePage:not([data-mode=colour]) .tfVSwap>.tfVColour{opacity:0;visibility:hidden;pointer-events:none}@keyframes tfVLand{0%{opacity:0;scale:.94}55%{opacity:1;scale:1.035}to{opacity:1;scale:1}}.tfMorePage[data-mode=colour] .tfVSwap>.tfVColour,.tfMorePage:not([data-mode=colour]):not([data-mode=dac]) .tfVSwap>.tfVWarm,.tfMorePage[data-mode=dac] .tfLightPad,.tfMorePage:not([data-mode=dac]) .tfVCols{animation:tfVLand .42s cubic-bezier(.34,1.46,.64,1) backwards}.tfVSwap>.tfVColour:only-child{opacity:1!important;translate:0 0!important;visibility:visible!important;pointer-events:auto!important}.tfLightPad{position:absolute;top:0;right:0;bottom:0;left:0;border-radius:24px;overflow:hidden;--tf-dac-pad:100cqh;--tf-dac-max:none;container-type:size;transition:opacity .22s ease,visibility .22s}.tfLightPad>.tfDacPad{width:100%;height:100%}.tfMorePage:not([data-mode=dac]) .tfLightPad,.tfMorePage[data-mode=dac] .tfVCols{opacity:0;visibility:hidden;pointer-events:none}@media (prefers-reduced-motion:reduce){#app .tfVSwap>*,.tfVCols,.tfLightPad{transition:none;animation:none!important}}.tfMoreFoot{display:flex;flex:none;align-items:center;justify-content:space-between;height:40px;container-type:inline-size}.tfMoreFootGap{flex:none;width:40px}.tfMoreFoot .tfMoreDots{margin:0}.tfMoreDrop{display:none;position:relative;flex:none}@container (max-width:263.98px){.tfMoreFoot .tfMorePageIcons[data-n="3"]{display:none}.tfMoreFoot .tfMoreDrop[data-n="3"]{display:block}}@container (max-width:315.98px){.tfMoreFoot .tfMorePageIcons[data-n="4"]{display:none}.tfMoreFoot .tfMoreDrop[data-n="4"]{display:block}}@container (max-width:367.98px){.tfMoreFoot .tfMorePageIcons[data-n="5"]{display:none}.tfMoreFoot .tfMoreDrop[data-n="5"]{display:block}}@container (max-width:419.98px){.tfMoreFoot .tfMorePageIcons[data-n="6"]{display:none}.tfMoreFoot .tfMoreDrop[data-n="6"]{display:block}}#app .tfMoreDropBtn{display:flex;align-items:center;gap:var(--ha-space-1, 4px);height:40px;min-height:0;padding:var(--ha-space-1, 4px);border:0;border-radius:20px;background:var(--tile);color:var(--text);cursor:pointer}.tfMoreDropNow{display:grid;place-items:center;width:48px;height:32px;border-radius:16px;background:var(--text);color:var(--card)}.tfMoreDropBtn svg{width:20px;height:20px;fill:currentColor}.tfMoreDropBtn .tfMoreDropArrow{width:24px;height:24px;margin-right:var(--ha-space-1, 4px);fill:none;color:var(--muted);transition:rotate .2s ease}.tfMoreDrop.open .tfMoreDropArrow{rotate:180deg}.tfMoreDropMenu{position:absolute;z-index:5;bottom:calc(100% + var(--ha-space-2, 8px));left:50%;display:flex;flex-direction:column;gap:var(--ha-space-1, 4px);min-width:200px;padding:var(--ha-space-1, 4px);border-radius:24px;background:var(--card);box-shadow:0 0 0 1px var(--line),0 8px 24px var(--lift);translate:-50% 8px;opacity:0;visibility:hidden;transition:opacity .15s ease,translate .2s ease,visibility 0s .2s}.tfMoreDrop.open .tfMoreDropMenu{translate:-50% 0;opacity:1;visibility:visible;transition:opacity .15s ease,translate .2s ease}#app .tfMoreDropMenu button{display:flex;align-items:center;gap:var(--ha-space-3, 12px);height:44px;min-height:0;padding:0 var(--ha-space-4, 16px) 0 var(--ha-space-3, 12px);border:0;border-radius:20px;background:none;color:var(--text);font:500 14px/1.2 var(--font);text-align:left;white-space:nowrap;cursor:pointer}.tfMoreDropMenu button svg{flex:none;width:20px;height:20px;fill:currentColor;color:var(--muted)}#app .tfMoreDropMenu button:hover{background:var(--tile)}#app .tfMoreDropMenu button[aria-selected=true]{background:var(--text);color:var(--card)}.tfMoreDropMenu button[aria-selected=true] svg{color:var(--card)}@media (prefers-reduced-motion:reduce){.tfMoreDropMenu,.tfMoreDropArrow{transition:none}}#app .tfMoreInfoBtn{display:grid;place-items:center;flex:none;width:40px;height:40px;min-height:0;padding:0;border:0;border-radius:20px;background:none;color:var(--muted);cursor:pointer}.tfMoreInfoBtn svg{width:20px;height:20px;fill:currentColor}#app .tfMoreInfoBtn[aria-pressed=true]{background:var(--tile);color:var(--text)}.tfMoreCtl>*{flex:none}.tfMoreField{display:flex;flex-direction:column;gap:var(--ha-space-2, 8px)}.tfMoreLabel{color:var(--muted);font:400 14px/20px var(--font)}.tfMoreRange{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--ha-space-2, 8px)}@media (max-width:620px){.tfMoreRange{grid-template-columns:1fr;gap:var(--ha-space-4, 16px)}}.tfPopBar{box-shadow:var(--hc-hair-all)}.tfPopBar i{overflow:visible}.tfPopBar .tfBarVal{position:absolute;right:14px;top:50%;translate:0 -50%;color:#26221e;font:600 15px/20px var(--font-tile);font-variant-numeric:tabular-nums;white-space:nowrap;pointer-events:none}.tfPopBar .tfBarVal.mid{left:50%;right:auto;translate:-50% -50%;z-index:1}.tfPopBar .tfBarIcon{position:absolute;left:13px;top:12px;width:22px;height:22px;color:#26221e;pointer-events:none;--mdc-icon-size:22px}.tfPopBar .tfBarIcon>*{width:22px;height:22px}.tfPopBar.fan i{background:linear-gradient(90deg,#4dd4ec,#00b2d6)}.tfPopBar.valve i{background:linear-gradient(90deg,#4aa8ff,#1a7fe6)}.tfPopBar.tiltp i{background:linear-gradient(90deg,#c9a7ef,#8e5cd9)}.tfPopBar.ctf{background:linear-gradient(90deg,#d7e7ff,#fff7ee 45%,#ffc247 75%,#fa0)}.tfPopBar.hue{background:linear-gradient(90deg,red,#ff0 17%,#0f0 33%,#0ff,#00f 67%,#f0f 83%,red)}.tfMoreSwitch .tfIcon{width:min(224px,100%);height:min(224px,100%);border-radius:88px;--mdc-icon-size:192px}.tfMoreSwitch:not(.on) .tfIcon{box-shadow:var(--hc-hair-all);color:var(--text)}.tfMorePad{--tf-dac-pad:337px;--tf-dac-max:none}.tfAction.tfDac{--tf-dac-max:none}.tfMoreSpace.tfMoreArt{justify-content:center;align-items:center;padding:var(--ha-space-2, 8px);container-type:size}.tfMoreArt>.tfCoverArt{width:min(100%,100cqh);height:auto;max-width:none}#app .tfMoreCode{width:100%;height:44px;padding:0 var(--ha-space-4, 16px);border:0;border-radius:16px!important;background:var(--tile);color:var(--text);box-shadow:var(--hc-hair-all);font:400 16px/20px var(--font);box-sizing:border-box}#app .tfMoreCode::placeholder{color:var(--muted);opacity:1}#app .tfMoreCode:focus{outline:2px solid var(--primary);outline-offset:-1px}.tfMoreSpace.tfMoreKeypad{justify-content:flex-start;gap:var(--ha-space-2, 8px);padding:var(--ha-space-3, 12px)}.tfMoreKeypad .tfMoreCode{flex:none;background:var(--card)}.tfKeypad{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:var(--ha-space-2, 8px)}.tfKeypad button{height:44px;min-height:0;padding:0;border:0;border-radius:12px;background:var(--card);color:var(--text);box-shadow:var(--hc-hair-all);font:500 18px/1 var(--font-tile);cursor:pointer}.tfKeypad button[data-key=clear]{color:var(--muted);font:400 14px/1 var(--font)}.tfKeypad svg{display:block;width:22px;height:22px;margin:auto;fill:currentColor}.tfKeypad button:active{scale:.96}@media (max-width:620px){.tfMorePop .tfSeg:has(>:nth-child(5)){flex-wrap:wrap;height:auto}.tfMorePop .tfSeg:has(>:nth-child(5)) button{flex:0 0 auto;height:36px;padding:0 var(--ha-space-4, 16px)}}[data-icon-for]>svg.hcGlyph{display:block;flex:none;width:var(--mdc-icon-size,24px);height:var(--mdc-icon-size,24px);overflow:visible}.tfMore,.tfMoreSideInner{--hc-pop-bg:var(--card);--hc-head-top:0px}.tfMore.wide,.tfMorePair.over .tfMore.wide+.tfMoreSide .tfMoreSideInner{--hc-pop-bg:var(--bg);--hc-head-top:calc(var(--ha-space-5, 20px) - var(--ha-space-12, 48px))}@media (max-width:620px){#app .tfMoreBackdrop .tfMore{--hc-head-top:19px}#app .tfMoreBackdrop .tfMore.wide{--hc-head-top:25px}#app .tfMorePair.over .tfMore.wide+.tfMoreSide .tfMoreSideInner{--hc-head-top:0px}}:is(.tfMore,.tfMoreSideInner)>.tfMoreHead{position:sticky;top:var(--hc-head-top);z-index:1;flex:none;background:var(--hc-pop-bg)}:is(.tfMore,.tfMoreSideInner)>.tfMoreHead:before,:is(.tfMore,.tfMoreSideInner)>.tfMoreHead:after{content:"";position:absolute;left:0;right:0;pointer-events:none}:is(.tfMore,.tfMoreSideInner)>.tfMoreHead:before{bottom:100%;height:80px;background:var(--hc-pop-bg);box-shadow:-40px 0 0 var(--hc-pop-bg),40px 0 0 var(--hc-pop-bg)}:is(.tfMore,.tfMoreSideInner)>.tfMoreHead:after{top:100%;height:24px;background:linear-gradient(var(--hc-pop-bg),color-mix(in srgb,var(--hc-pop-bg) 0%,transparent));opacity:0}@keyframes hcHeadFade{to{opacity:1}}@supports (animation-timeline:scroll()){:is(.tfMore,.tfMoreSideInner)>.tfMoreHead:after{animation:hcHeadFade linear both;animation-timeline:scroll(nearest block);animation-range:0 24px}}@media (min-width:621px){#app .tfMoreBackdrop:not(.wide,.hcOops,.hcSearchPop) .tfMore{width:480px;height:min(660px,calc(100dvh - 32px))}}@media (max-width:620px){#app .tfMoreBackdrop:not(.wide,.hcOops,.hcSearchPop) .tfMore{height:85dvh}}#app .tfMoreBackdrop :is(.tfMore,.tfMoreSideInner){box-shadow:none;border:1px solid var(--line)}@media (max-width:620px){#app .tfMoreBackdrop :is(.tfMore,.tfMoreSideInner){box-shadow:0 10px 30px #00000047}}#app .tfMoreSpace.tfPhys{position:relative;padding:0;display:block;background:none;border-radius:0;--face:var(--card);--shade:var(--muted);--phys-accent:#d0ff00}#app.light .tfMoreSpace.tfPhys{--phys-accent:var(--text)}.tfPhys .iso{position:absolute;top:0;right:0;bottom:0;left:0;width:100%;height:100%;display:block;color:var(--text);touch-action:none;outline:none;-webkit-user-select:none;user-select:none}.tfPhys .iso:focus-visible{box-shadow:inset 0 0 0 2px var(--text);border-radius:16px}.tfPhys .iso .face{fill:var(--face);stroke:var(--face);stroke-width:.9;stroke-linejoin:round}.tfPhys .iso .edge,.tfPhys .iso .accent{fill:none;stroke:currentColor;stroke-width:1;stroke-linecap:round;stroke-linejoin:round}.tfPhys .iso .accent{stroke:var(--phys-accent);stroke-width:1.6}.tfPhys .iso .mark{stroke-width:1.6}.tfPhys .iso .pointer{stroke-width:2}.tfPhys .iso .hatch{stroke:var(--shade);stroke-width:.8}.tfPhys .iso .level,.tfPhys .iso .dotfill{fill:currentColor;stroke:currentColor;stroke-width:1}.tfPhys .iso .st{fill:currentColor;font-family:inherit;font-weight:500}.tfPhys .iso .st.sel{font-weight:600;fill:var(--phys-accent)}.tfPhys .iso [data-part]{cursor:pointer}.tfPhys .iso .deco{pointer-events:none}#app .tfMorePage[data-mode^=phys]>.tfMoreSpace:not(.tfPhys),#app .tfMorePage>.tfMoreSpace.tfPhys{display:none!important}#app .tfMorePage[data-mode=phys]>.tfMoreSpace.tfPhys[data-pv=phys],#app .tfMorePage[data-mode=physon]>.tfMoreSpace.tfPhys[data-pv=physon]{display:block!important}#app .tfPhysPreview{position:fixed;left:50%;bottom:96px;z-index:30;width:min(520px,calc(100vw - 32px));box-sizing:border-box;padding:var(--ha-space-3, 12px);border-radius:var(--r-card);background:var(--card);border:.4px solid var(--line);box-shadow:0 18px 48px #00000059;transform:translate(-50%,16px);opacity:0;transition:opacity .2s ease,transform .26s cubic-bezier(.34,1.3,.64,1)}#app .tfPhysPreview.in{opacity:1;transform:translate(-50%)}#app .tfPhysPreview[hidden]{display:none}.tfPhysPreviewHead{display:flex;align-items:center;justify-content:space-between;gap:var(--ha-space-3, 12px);padding:var(--ha-space-1, 4px) var(--ha-space-1, 4px) var(--ha-space-3, 12px) var(--ha-space-4, 16px)}.tfPhysPreviewRow{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:var(--ha-space-3, 12px);transition:opacity .2s ease,filter .2s ease}.tfPhysPreviewCell{display:flex;flex-direction:column;gap:var(--ha-space-2, 8px);min-width:0}.tfPhysPreviewCell>span{font-size:12px;line-height:16px;color:var(--muted);text-align:center}#app .tfPhysPreview .tfMoreSpace.tfPhys{flex:none;height:auto;min-height:0;aspect-ratio:1/1;width:100%;border-radius:16px}.tfPhysPreviewNote{display:none;padding:var(--ha-space-3, 12px) var(--ha-space-4, 16px) var(--ha-space-1, 4px);font-size:13px;line-height:18px;color:var(--muted)}#app .tfPhysPreview.off .tfPhysPreviewRow{opacity:.3;filter:grayscale(1);pointer-events:none}#app .tfPhysPreview.off .tfPhysPreviewNote{display:block}@media (prefers-reduced-motion:reduce){#app .tfPhysPreview{transition:none}}#app .tfPhysPreview.placed{bottom:auto;transform:translateY(16px)}#app .tfPhysPreview.placed.in{transform:none}#app .tfPhysPreview.dragging{transition:none;box-shadow:0 24px 60px #00000073}.tfPhysPreviewHead{cursor:grab;touch-action:none;-webkit-user-select:none;user-select:none}.tfPhysPreview.dragging .tfPhysPreviewHead{cursor:grabbing}.tfPhysPreviewHead .activityTitle{flex:1}.tfPhysGrip{width:10px;height:16px;flex:none;margin-left:calc(var(--ha-space-1, 4px) * -1);background:radial-gradient(circle,var(--muted) 1.3px,transparent 1.6px) 0 0/5px 5.33px}.tfPhysGrid{position:absolute;top:0;right:0;bottom:0;left:0;display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr;gap:var(--ha-space-1, 4px)}.tfPhysGrid.two{grid-template-rows:1fr}.tfPhysCell{position:relative;min-width:0;min-height:0}.tfPhysCell.bright{grid-row:1/-1}.tfPhys .iso .tint{stroke-width:2.4}.tfPhys .iso .swatch{stroke:currentColor;stroke-width:1}.tfPhysLightDial{position:absolute;top:0;right:0;bottom:0;left:0}.tfPhysLightDial>.tfPhysCell.dial{position:absolute;top:0;right:0;bottom:0;left:0}.tfPhysLightDial>.tfPhysCell.mini{position:absolute;right:0;bottom:0;width:27%;aspect-ratio:1/1;min-width:84px}.tfPhys .iso .dim{opacity:.38}#app.tfOverview .tfDashTitle .hcTitleLine{display:flex;align-items:baseline;justify-content:space-between;gap:var(--ha-space-4, 16px)}#app.tfOverview .tfDashTitle .hcHomeClock{margin-inline-end:var(--sums-end,0px);font:300 20px/1.2 var(--font-tile);letter-spacing:0;white-space:pre;font-variant-numeric:tabular-nums;color:var(--text)}#app.tfOverview .tfDashTitle .hcHomeWx{position:absolute;right:var(--sums-end,0px);bottom:var(--wx-above,40px);display:flex;align-items:center;gap:var(--ha-space-3, 12px);font:300 20px/24px var(--font-tile);letter-spacing:0;color:var(--text);white-space:nowrap}#app.tfOverview .tfDashTitle .hcHomeWxIcon{flex:none;display:block;width:40px;height:40px;border:0;padding:0;border-radius:12px;background:none;cursor:pointer}#app.tfOverview .tfDashTitle .hcHomeWxIcon .wbWx{width:40px;height:40px;border-radius:12px}#app.tfOverview .tfDashTitle .hcHomeWxIcon:focus-visible{outline:2px solid var(--primary);outline-offset:2px}#app.tfOverview .tfDashTitle .hcHomeWxTemp{font-variant-numeric:tabular-nums}@media (max-width:620px){#app .tfDashTitle :is(.hcHomeWx,.hcHomeClock){display:none!important}}.hcBang{display:inline-block;width:auto;height:.8em;fill:currentColor;vertical-align:baseline}.hcSecBack{position:fixed;top:0;right:0;bottom:0;left:0;z-index:300;display:grid;place-items:center;padding:var(--ha-space-4, 16px);background:#00000073}.hcSecDialog{display:flex;flex-direction:column;max-height:calc(100dvh - 32px);background:var(--card);color:var(--text);box-shadow:0 20px 60px #0000004d;overflow:hidden}.hcLeCancel{min-height:44px;padding:0 var(--ha-space-4, 16px);border:0;border-radius:999px;background:var(--tile);color:var(--text);font:600 14px/20px var(--font-tile);cursor:pointer}#app .hcSecDialog.hcSecConfirm{width:min(360px,100%);height:auto;gap:var(--ha-space-4, 16px);padding:var(--ha-space-4, 16px);border-radius:28px}#app .hcSecConfirm .hcSecConfirmBody{display:grid;gap:var(--ha-space-2, 8px);padding:0}#app .hcSecConfirm .hcSecConfirmBody .activityTitle{font:500 18px/1.2 var(--font-tile);font-style:normal;letter-spacing:-.01em;text-box:none}#app .hcSecConfirm .hcSecConfirmBody p{margin:0;color:var(--muted);font:400 14px/20px var(--font)}#app .hcSecConfirm .hcLeFoot{display:grid;grid-template-columns:1fr 1fr;gap:var(--ha-space-3, 12px);padding:0}#app .hcSecConfirm .hcLeFoot>button{width:100%;min-width:0;min-height:44px;border-radius:16px!important}#app .hcSecHold{position:relative;overflow:hidden;min-width:150px;min-height:44px;padding:0 var(--ha-space-4, 16px);border:0;background:color-mix(in srgb,#d32f2f 16%,var(--card));color:#b71c1c;font:600 14px/20px var(--font-tile);cursor:pointer;user-select:none;-webkit-user-select:none;touch-action:none}.hcSecHoldFill{position:absolute;inset:0 auto 0 0;width:0;background:#d32f2f;pointer-events:none}.hcSecHoldLabel{position:relative;z-index:1}.hcSecHold.holding .hcSecHoldLabel{color:#fff}.tfFxSpace{display:grid;gap:var(--ha-space-4, 16px);padding:2px 0 var(--ha-space-2, 8px)}.tfFxGroup .tfMoreGroupName{margin:0 0 var(--ha-space-2, 8px) 2px}.tfFxGrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(96px,1fr));gap:var(--ha-space-3, 12px)}.tfFx{display:flex;flex-direction:column;justify-content:space-between;align-items:flex-start;gap:var(--ha-space-2, 8px);aspect-ratio:1;min-width:0;min-height:0;padding:var(--ha-space-3, 12px);border:0;border-radius:var(--r-inner);background:var(--tile);color:var(--text);text-align:left;cursor:pointer;transition:background .15s ease,color .15s ease,transform .18s cubic-bezier(.34,1.46,.64,1)}.tfFx:active{transform:scale(.96)}.tfFx:focus-visible{outline:none;box-shadow:inset 0 0 0 2px var(--color-border-focus,var(--primary))}.tfFx .tfIcon{background:var(--hc-icon);color:var(--hc-icon-ink)}.tfFxName{display:-webkit-box;width:100%;overflow:hidden;font:600 13px/17px var(--font-tile);-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow-wrap:anywhere}.tfFx[aria-pressed=true]{background:var(--text);color:var(--card)}@media (prefers-reduced-motion:reduce){.tfFx{transition:none}.tfFx:active{transform:none}}.tfMoreDots.tfMorePageIcons{position:relative}.tfMorePageIcons>.rubberIndicator{top:4px;left:4px;height:calc(100% - 8px);border-radius:16px;background:var(--text);box-shadow:none}.tfMoreDots.tfMorePageIcons button{position:relative;z-index:1}.tfMoreDots.tfMorePageIcons button[aria-selected=true]{background:transparent}#app .tfVBar.tfWheel{background-repeat:no-repeat;background-size:100% 300%;background-position:0 calc(var(--f,0) * 100%)}#app .tfVBar.tfWheel.huev{background-repeat:repeat-y;background-size:100% 200%;background-position:0 calc((var(--f,0) * 2 - .5) * 100%)}#app .tfVBar.tfWheel:after{content:"";position:absolute;top:0;right:0;bottom:0;left:0;border-radius:inherit;pointer-events:none;background:linear-gradient(180deg,rgba(0,0,0,.34),rgba(0,0,0,.16) 14%,rgba(0,0,0,.05) 30%,transparent 40% 60%,rgba(0,0,0,.05) 70%,rgba(0,0,0,.16) 86%,rgba(0,0,0,.34)),linear-gradient(90deg,rgba(0,0,0,.06),transparent 18% 82%,rgba(0,0,0,.06))}#app .tfVBar.tfWheel b{z-index:1;top:50%;bottom:auto;left:6px;right:6px;width:auto;height:52px;margin:-26px 0 0;border-radius:18px;background:var(--pick,#fff);border:3px solid #fff;box-shadow:0 0 0 .5px #0000002e,0 4px 14px #00000038;transition:background .08s linear}#app .tfVBar.tfWheel:before{content:"";position:absolute;top:0;right:0;bottom:0;left:0;z-index:0;border-radius:inherit;pointer-events:none;--groove:repeating-linear-gradient(180deg,transparent 0 38%,rgba(0,0,0,.2) 38% 54%,rgba(255,255,255,.45) 54% 68%,transparent 68% 100%);background:var(--groove),var(--groove);background-repeat:repeat-y;background-size:8px calc(100% / 24);background-position:left 4px top calc(var(--f,0) * -4800% / 23),right 4px top calc(var(--f,0) * -4800% / 23)}#app .tfVBar.tfWheel.held{cursor:grabbing}#app .tfVBar.tfWheelOff{filter:saturate(.25);opacity:.55}#app .tfVBar.tfWheelOff b{opacity:.6}.tfVBar .tfVWas{position:absolute;left:12px;right:12px;height:3px;margin-bottom:-1.5px;border-radius:2px;background:var(--text);opacity:.28;pointer-events:none}.tfMoreFoot>.tfMoreFootSwitch{flex:none}`, d0 = `.wb{container:wb-bento/inline-size;display:block;color:var(--text);font-family:var(--font);-webkit-font-smoothing:antialiased}.wbBento{box-sizing:content-box;display:flex;flex-wrap:wrap;align-items:flex-start;justify-content:center;gap:var(--ha-space-4, 16px);max-width:1056px;margin:0 auto;padding:var(--ha-space-3, 12px)}.wbItem{container:wb-card/inline-size;min-width:0}.wbItem[hidden]{display:none!important}.wbItem[data-size=wide]{width:520px;align-self:stretch;display:flex;flex-direction:column}.wbItem[data-size=wide]>*{flex:1}.wbItem[data-size=wide]>.wbWeather{flex:none}.wbItem[data-size=tile]{width:252px}.wbItem[data-size=double]{width:520px}@container wb-bento (width < 652px){.wbBento{gap:var(--ha-space-3, 12px);padding:var(--ha-space-3, 12px)}.wbItem:is([data-size=wide],[data-size=double]){width:100%}.wbItem[data-size=tile]{width:calc(50% - 5px)}}.wbCard{position:relative;display:block;box-sizing:border-box;border:0;border-radius:var(--r-card);background:var(--card);color:var(--text);font-family:var(--font);box-shadow:inset 0 0 0 .2px var(--line),inset 0 -.4px 0 var(--line);transition:all .3s ease-out}.wbCard.wbHc{display:flex;flex-direction:column;gap:var(--ha-space-3, 12px);padding:var(--ha-space-4, 16px) var(--inset) var(--inset);box-shadow:var(--hc-hair-all)}.wbHeader{display:flex;align-items:center;justify-content:space-between;gap:var(--ha-space-3, 12px);min-height:28px;padding:0 var(--ha-space-4, 16px)}.wbTitle{margin:0;font:500 18px/1.2 var(--font-tile);letter-spacing:-.18px;color:var(--text);white-space:nowrap}.wbIcon{display:block;flex:none;width:var(--wb-icon,24px);height:var(--wb-icon,24px);fill:currentColor;pointer-events:none}.wbTile{display:flex;align-items:center;gap:var(--ha-space-3, 12px);min-width:0;min-height:var(--tile-min);box-sizing:border-box;padding:var(--inset);border:0;border-radius:var(--r-tile);background:transparent;color:inherit;font:inherit;text-align:start}.wb button.wbTile{border-radius:var(--r-tile)!important;cursor:pointer;transition:background-color .15s ease,box-shadow .15s ease}.wb button.wbTile:hover{background:var(--tile);box-shadow:inset 0 0 0 .2px var(--line),inset 0 -.4px 0 var(--line)}.wb button.wbTile:focus-visible{outline:2px solid var(--primary)!important;outline-offset:2px!important}.wbChip{flex:none;display:grid;place-items:center;width:var(--chip-size);height:var(--chip-size);border-radius:var(--r-inner);background:var(--primary);color:var(--hc-on-accent);--wb-icon:24px}.wbChip.wbPlain{background:var(--icon-bg);color:var(--text)}.wbText{display:flex;flex-direction:column;justify-content:center;flex:1;min-width:0;align-self:stretch;overflow:hidden;white-space:nowrap}.wbName{font:600 14px/20px var(--font-tile);overflow:hidden;text-overflow:ellipsis}.wbSub{font:400 16px/1.15 var(--font);letter-spacing:-.32px;overflow:hidden;text-overflow:ellipsis}.wbCard.wbSquare{display:flex;flex-direction:column;gap:var(--ha-space-4, 16px);aspect-ratio:1;--wb-k:1;box-sizing:border-box;padding:var(--ha-space-4, 16px);border-radius:28px;overflow:hidden}.wbHead{display:flex;align-items:flex-start;gap:var(--ha-space-3, 12px);min-width:0}.wbSquare .wbChip{width:40px;height:40px;border-radius:16px}.wbSquare .wbName{font-size:14px;line-height:1.4}.wbSquare .wbSub{font-size:16px}.wbVisual{position:relative;flex:1;min-height:0;display:flex;flex-direction:column;justify-content:center;gap:var(--ha-space-3, 12px)}.wbCard.wbSquare.wbDouble{aspect-ratio:520/252;--wb-k:.4846;border-radius:var(--r-card)}.wbVisual>svg{display:block;width:100%;height:100%;min-height:0}.wbVisual svg text{font-family:var(--font-tile)}.wbValue{display:flex;align-items:flex-start;gap:2px;white-space:nowrap}.wbValue .wbNum{font:500 clamp(30px,calc(17.5cqw * var(--wb-k,1)),44px)/1 var(--font-tile);letter-spacing:-.02em;font-variant-numeric:tabular-nums}.wbValue .wbUnitV{font:300 clamp(13px,calc(7.1cqw * var(--wb-k,1)),18px)/1.25 var(--font-tile);color:var(--muted)}.wbScaleNote{display:flex;justify-content:space-between;color:var(--muted);font:400 clamp(10px,calc(4.4cqw * var(--wb-k,1)),12px)/1.3 var(--font)}.wbCard.wbSquare.wbHasBackdrop{position:relative;isolation:isolate}.wbBackdrop{position:absolute;top:0;right:0;bottom:0;left:0;z-index:0;overflow:hidden;border-radius:inherit;pointer-events:none}.wbBackdrop~*{position:relative;z-index:1}.wbGraph{position:relative;display:flex;flex-direction:column;justify-content:center;height:120px;box-sizing:border-box;padding:var(--ha-space-3, 12px) var(--ha-space-4, 16px);border-radius:10px 10px 18px 18px;background:var(--tile);overflow:hidden;--wb-scale-edge:var(--tile)}.wbChart{display:block;width:100%;height:100%;overflow:visible}.wbChart .wbLine{fill:none;stroke:var(--primary);stroke-width:1;stroke-linecap:round;stroke-linejoin:round}.wbChart .wbArea{fill:var(--primary);fill-opacity:.14}.wbChart .mvGrid{stroke:var(--divider,rgba(127,127,127,.25));stroke-width:1;vector-effect:non-scaling-stroke}.wbChart .wbBar{fill:var(--muted);opacity:.45}.wbChart .wbBar.wbNowBar{fill:var(--primary);opacity:1}.wbChart .wbGuide{stroke:var(--muted);stroke-width:1;stroke-dasharray:2 4}.wbChart text{fill:var(--muted);font:400 11px var(--font)}.wbGraphNote{display:flex;justify-content:space-between;gap:var(--ha-space-2, 8px);color:var(--muted);font:400 12px/1.4 var(--font)}.wbDayChart{flex:1;min-height:0;display:grid;grid-template-columns:38px minmax(0,1fr);grid-template-rows:24px minmax(0,1fr) 22px;grid-template-areas:". sun" "y plot" ". x";column-gap:var(--ha-space-2, 8px);color:var(--muted);font:400 11px/14px var(--font);font-variant-numeric:tabular-nums}.wbDcSun,.wbDcX,.wbDcY,.wbDcPlot{position:relative;min-width:0}.wbDcSun{grid-area:sun}.wbDcY{grid-area:y}.wbDcPlot{grid-area:plot}.wbDcX{grid-area:x}.wbDcSunMark,.wbDcX span{position:absolute;bottom:0;transform:translate(-50%);white-space:nowrap}.wbDcSunMark{display:flex;align-items:center;gap:2px;bottom:4px;--wb-icon:14px}.wbDcSunMark .wbIcon{fill:#fea916}.wbDcX span{top:4px;bottom:auto}.wbDcY span{position:absolute;right:0;transform:translateY(-50%);white-space:nowrap}.wbDcPlot svg{position:absolute;top:0;right:0;bottom:0;left:0;width:100%;height:100%;overflow:visible}.wbDcNight{fill:var(--page);opacity:.6}.wbDcGrid{stroke:var(--line);stroke-width:1}.wbDcSunLine{stroke:#fea916;stroke-width:1;stroke-dasharray:2 4;opacity:.7}.wbDcNow{stroke:var(--text);stroke-width:1;opacity:.4}.wbDcLine,.wbDcPast{fill:none;stroke:var(--primary);stroke-width:2.5;stroke-linecap:round;stroke-linejoin:round}.wbDcPast{stroke:var(--muted);stroke-width:2}.wbDcArea{fill:var(--primary);opacity:.14}.wbDcBar{position:absolute;bottom:0;min-height:3px;border-radius:4px 4px 1px 1px;background:var(--primary)}.wbDcDot{position:absolute;width:10px;height:10px;margin:-5px 0 0 -5px;border-radius:50%;background:var(--primary);box-shadow:0 0 0 2px var(--card)}.wbDcPeak{position:absolute;transform:translate(-50%,calc(-100% - 6px));color:var(--text);font-weight:500;white-space:nowrap}.wbDcNote{position:absolute;top:0;right:0;bottom:0;left:0;display:grid;place-items:center;padding:0 var(--ha-space-2, 8px);text-align:center;color:var(--muted);font:400 13px/1.4 var(--font)}.wbOpen{flex:1;display:flex;flex-direction:column;gap:var(--ha-space-3, 12px);padding:var(--inset);border-radius:28px;background:var(--tile);box-shadow:inset 0 0 0 .4px var(--hc-open-edge)}.wbOpenHead{display:flex;align-items:center;gap:var(--ha-space-3, 12px)}.wbBack{flex:none;display:grid;place-items:center;width:36px;height:36px;padding:0;border:0;border-radius:var(--r-fine);background:transparent;color:var(--text);cursor:pointer;--wb-icon:24px}.wb button.wbBack{border-radius:var(--r-fine)!important}.wbBack:hover{background:var(--hover)}.wbOpen .wbGraph{flex:1;height:auto;min-height:152.2px;background:var(--card);--wb-scale-edge:var(--tile)}.wbSegments{display:inline-flex;gap:0;padding:var(--ha-space-1, 4px);border-radius:var(--r-inner);background:var(--page)}.wbSegments button{padding:var(--ha-space-1, 4px) var(--ha-space-3, 12px);border:0;border-radius:var(--r-fine);background:transparent;color:var(--muted);font:600 14px/20px var(--font-tile);cursor:pointer}.wb .wbSegments button{border-radius:var(--r-fine)!important;font-family:var(--font-tile)!important}.wbSegments button[aria-pressed=true]{background:var(--tile);color:var(--text)}.wbWx{position:relative;display:block;flex:none;width:40px;height:40px;border-radius:var(--r-inner);background:var(--icon-bg);overflow:hidden}.wbWx>svg,.wbWx>canvas{display:block;width:100%;height:100%}.wbWx>canvas{image-rendering:pixelated}.wbWx.wbS60{width:60px;height:60px;border-radius:20px}.wbWx.wbS90{width:88px;height:88px;border-radius:28px}.wb[data-style=smooth] :is(.wbWx,.wbSky):after{content:"";position:absolute;top:0;right:0;bottom:0;left:0;z-index:1;border-radius:inherit;pointer-events:none;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n' color-interpolation-filters='sRGB'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='1.3 0 0 0 -.15 1.3 0 0 0 -.15 1.3 0 0 0 -.15 0 0 0 0 1'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");background-size:140px 140px;mix-blend-mode:overlay;opacity:.3}.wbBaseRows{display:flex;flex-direction:column;gap:var(--ha-space-1, 4px);width:100%}.wbBaseRow{display:flex;justify-content:space-between;gap:var(--ha-space-3, 12px);color:var(--muted);font:400 14px/20px var(--font)}.wbBaseRow>span:last-child{color:var(--text);white-space:nowrap}.wbBaseRow>span:first-child{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.wbRadar{position:relative;flex:1;align-self:stretch;min-height:80px;border-radius:var(--r-inner);overflow:hidden;background-color:var(--tile);background-image:linear-gradient(color-mix(in srgb,var(--text) 7%,transparent) 1px,transparent 1px),linear-gradient(90deg,color-mix(in srgb,var(--text) 7%,transparent) 1px,transparent 1px);background-size:24px 24px;background-position:center}.wbRadarRing{position:absolute;left:50%;top:50%;width:64%;aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;box-shadow:0 0 0 1px color-mix(in srgb,var(--text) 20%,transparent)}.wbRadarRing:after{content:"";position:absolute;top:25%;right:25%;bottom:25%;left:25%;border-radius:50%;box-shadow:0 0 0 1px color-mix(in srgb,var(--text) 14%,transparent)}.wbRadarHome{position:absolute;left:50%;top:50%;width:10px;height:10px;margin:-5px 0 0 -5px;border-radius:50%;background:var(--primary);box-shadow:0 0 0 3px var(--tile)}.wbRadarMap,.wbRadarCam{background-image:none}.wbRadarLayer{position:absolute;top:0;right:0;bottom:0;left:0;overflow:hidden}.wbRadarLayer img{position:absolute;width:256px;height:256px;max-width:none;pointer-events:none}.wbRadarLayer[hidden]{display:none}.wbRadarRain{opacity:.85}.wbRadarMap .wbRadarHome{z-index:2}.wbRadarTime,.wbRadarCredit{position:absolute;z-index:2;white-space:nowrap}.wbRadarTime{left:8px;bottom:6px;padding:1px var(--ha-space-2, 8px);border-radius:8px;background:color-mix(in srgb,var(--tile) 78%,transparent);color:var(--text);font:600 11px/16px var(--font-tile)}.wbRadarTime:empty{display:none}.wbRadarCredit{right:6px;top:4px;max-width:calc(100% - 12px);overflow:hidden;text-overflow:ellipsis;color:var(--muted);font:400 9px/12px var(--font)}.wbRadarNote{position:absolute;top:0;right:0;bottom:0;left:0;z-index:2;display:grid;place-items:center;padding:0 var(--ha-space-3, 12px);text-align:center;color:var(--muted);font:400 13px/1.4 var(--font)}.wbRadarCam img{position:absolute;top:0;right:0;bottom:0;left:0;width:100%;height:100%;object-fit:cover}.wbWx.wbLineIcon{display:grid;place-items:center;background:var(--tile);color:var(--text)}.wbWx.wbLineIcon>svg{width:64%;height:64%}.wbWx.wbClear,.wbWx.wbPartly{background:var(--wx-clear)}.wbWx.wbCloudy{background:var(--wx-cloudy)}.wbWx.wbRain,.wbWx.wbSnow{background:#969696}.wbWx.wbNight{background:var(--wx-night)}.wbWx .wbBright{fill:var(--wx-cloud-bright)}.wbWx .wbCloudLight{fill:var(--wx-cloudy)}.wbWx .wbAccent{fill:var(--primary)}.wbWx :is(.wbSunDisc,.wbMoonPath,.wbBright,.wbCloudLight,.wbDrop,.wbFlake,.wbTwinkle){transform-box:fill-box;transform-origin:center}.wbMotion .wbWx .wbSunDisc{animation:wxBreathe 3.6s ease-in-out infinite}.wbMotion .wbWx .wbMoonPath{animation:wxBob 5.2s ease-in-out infinite}.wbMotion .wbWx :is(.wbBright,.wbCloudLight){animation:wxDrift 6.4s ease-in-out infinite}.wbMotion .wbWx .wbDrop{animation:wxFall .95s linear infinite}.wbMotion .wbWx .wbFlake{animation:wxSnow 3.2s linear infinite}.wbMotion .wbWx .wbTwinkle{animation:wxTwinkle 2.4s ease-in-out infinite}.wbCard.wbWeather{position:relative;display:flex;flex-direction:column;gap:var(--ha-space-3, 12px);padding:var(--ha-space-4, 16px)}.wbClosed{display:contents}.wbWeather.wbIsOpen .wbClosed{visibility:hidden}.wbWeather .wbOpen{position:absolute;top:10px;right:10px;bottom:10px;left:10px;min-height:0}.wbWeather .wbOpen .wbGraph{min-height:0;padding:var(--ha-space-4, 16px) var(--ha-space-4, 16px) var(--ha-space-3, 12px) var(--ha-space-3, 12px)}.wbDayTabs{display:flex}.wbNow{display:flex;align-items:flex-start;justify-content:space-between;gap:var(--ha-space-4, 16px)}.wbCurrent{display:flex;align-items:flex-start;gap:var(--ha-space-4, 16px);min-width:0}.wb button.wbOpenPage{padding:0;border:0;border-radius:var(--r-tile)!important;background:none;color:inherit;font:inherit;text-align:start;cursor:pointer}.wb button.wbOpenPage:focus-visible{outline:2px solid var(--primary)!important;outline-offset:4px!important}.wbTempBlock{display:flex;flex-direction:column;gap:var(--ha-space-1, 4px);min-width:0}.wbTemp{display:flex;align-items:flex-start;gap:2px;white-space:nowrap}.wbDeg{font:500 64px/1 var(--font-tile);letter-spacing:-1.28px}.wbUnit,.wbRange{font:300 24px/1.25 var(--font-tile);white-space:nowrap}.wbPlace{color:var(--muted);font:600 14px/20px var(--font-tile);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.wbCondition{flex:none;align-self:stretch;display:flex;flex-direction:column;justify-content:space-between;padding:var(--ha-space-3, 12px) var(--ha-space-4, 16px);border-radius:var(--r-tile);background:var(--tile)}.wbCondName{font:400 18px/1.2 var(--font);letter-spacing:-.18px;white-space:nowrap}.wbColumns{display:flex;height:185px;border-radius:28px;overflow:hidden}.wbColumn{flex:1 0 0;min-width:0;display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:var(--ha-space-4, 16px) 0;border:0;border-radius:var(--r-tile);background:var(--tile);color:var(--text);font:inherit;cursor:pointer}.wb button.wbColumn{border-radius:var(--r-tile)!important}.wbColumn:hover{background:var(--hover);box-shadow:inset 0 0 0 .4px var(--line)}.wb button.wbColumn:focus-visible{outline:2px solid var(--primary)!important;outline-offset:-2px!important}.wbDay{font:400 14px/1.4 var(--font);white-space:nowrap}.wbTemps{display:flex;flex-direction:column;align-items:center;gap:var(--ha-space-2, 8px)}.wbHi{font:400 18px/20px var(--font-tile)}.wbLo{color:var(--muted);font:400 18px/1.2 var(--font);letter-spacing:-.18px}.wbAsNow{display:none}.wbHalves{display:none;grid-template-columns:repeat(2,minmax(0,1fr))}.wbNextHours{display:none;justify-content:space-between;align-items:center;gap:var(--ha-space-2, 8px);min-width:0}.wbHour{display:flex;flex-direction:column;align-items:center;gap:var(--ha-space-2, 8px);min-width:0}.wbHourTime{color:var(--muted);font:400 14px/20px var(--font);white-space:nowrap}.wbHourTemp{font:400 18px/20px var(--font-tile);white-space:nowrap}.wbHour .wbWx.wbS40{width:40px;height:40px;border-radius:16px}.wbSummary{position:relative;flex:1 1 0;min-height:0;margin-top:calc(var(--ha-space-3, 12px) * -1);container:wbsum/size}.wbSummaryText{position:absolute;top:12px;left:0;right:0;margin:0;color:var(--text);font:400 16px/22px var(--font);display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden}@container wbsum (height < 56px){.wbSummaryText{-webkit-line-clamp:1}}@container wbsum (height < 34px){.wbSummaryText{display:none}}@container wb-card (width < 480px){.wbColumn .wbWx.wbS60{width:48px;height:48px;border-radius:16px}}@container wb-card (width < 400px){.wbCard.wbWeather{gap:var(--ha-space-4, 16px);padding:var(--ha-space-4, 16px) var(--ha-space-4, 16px) var(--ha-space-3, 12px)}.wbWeather .wbWx.wbS90{width:60px;height:60px;border-radius:20px}.wbDeg{font-size:46px;letter-spacing:-.92px}.wbRange{font-size:20px}.wbCondition{align-self:flex-start;gap:0;border-radius:28px}.wbColumn .wbWx.wbS60{width:40px;height:40px;border-radius:14px}.wbWeather .wbDcX .wbMinor{display:none}}@container wb-card (width < 280px){.wbHalves{grid-template-columns:1fr}}.wbCard.wbHourly{flex:1}.wbTabs{padding:0 var(--ha-space-4, 16px)}.wbStripScroll{flex:1;min-height:160px;display:flex;overflow-x:auto;overflow-y:hidden;scrollbar-width:none;border-radius:var(--r-tile);-webkit-user-select:none;user-select:none}.wbStripScroll::-webkit-scrollbar{display:none}.wbStripScroll.wbDragging{cursor:grabbing}.wbStrip{flex:none;display:flex;flex-direction:column;gap:var(--ha-space-2, 8px);min-width:100%;box-sizing:border-box;padding:0 var(--ha-space-3, 12px)}.wbRow{position:relative;flex:none}.wbTimes{height:20px}.wbValues{height:44px}.wbMark{position:absolute;top:0;display:flex;flex-direction:column;align-items:center;transform:translate(-50%);white-space:nowrap}.wbMark.wbFirst{align-items:flex-start;transform:none}.wbTimes .wbMark{font:400 14px/20px var(--font);font-variant-numeric:tabular-nums}.wbTimes .wbMark.wbFirst{font:600 14px/20px var(--font-tile)}.wbSky{position:relative;flex:1;min-height:72px;border-radius:var(--r-inner);overflow:hidden}.wbStripScroll.wbPaged{container-type:inline-size;scroll-snap-type:x mandatory;overscroll-behavior-x:contain}.wbStripScroll.wbPaged.wbHeld{scroll-snap-type:none}.wbPaged .wbStrip{position:relative;min-width:0;padding:0}.wbSnap{position:absolute;top:0;width:1px;height:1px;scroll-snap-align:start;pointer-events:none}.wbMark.wbLast{align-items:flex-end;transform:translate(-100%)}.wbPaged .wbTimes .wbMark.wbFirst{font:400 14px/20px var(--font)}.wbPaged .wbTimes .wbMark.wbNowMark{font:600 14px/20px var(--font-tile)}.wbSky .wbPast{position:absolute;top:0;bottom:0;left:0;background:var(--card);opacity:.45;pointer-events:none}.wbSky .wbNowLine{position:absolute;top:0;bottom:0;width:2px;margin-left:-1px;background:var(--text);opacity:.55;pointer-events:none}.wbSky.wbLineSky{background:var(--tile);color:var(--text)}.wbLineArt{position:absolute;top:0;right:0;bottom:0;left:0;width:100%;height:100%;overflow:visible}.wbLineArt .wbLineArc{fill:none;stroke:var(--text);stroke-width:1.5;stroke-linejoin:round;vector-effect:non-scaling-stroke;opacity:.7}.wbLineArt .wbLineHorizon{stroke:var(--text);stroke-width:1;vector-effect:non-scaling-stroke;opacity:.35}.wbLineArt .wbLineNight{fill:var(--text);opacity:.07}.wbLineArt .wbLineEdge{stroke:var(--text);stroke-width:1;vector-effect:non-scaling-stroke;opacity:.3}.wbLineTime{position:absolute;top:calc(80% + 4px);transform:translate(-50%);color:var(--muted);font:400 11px/14px var(--font);font-variant-numeric:tabular-nums;white-space:nowrap;pointer-events:none}.wbLineNow{position:absolute;width:26px;height:26px;transform:translate(-50%,-50%);border-radius:50%;background:var(--tile);pointer-events:none}.wbLineNow>svg,.wbLineGlyph>svg{display:block;width:100%;height:100%}.wbLineGlyph{position:absolute;top:calc(50% - 14px);width:28px;height:28px;transform:translate(-50%);pointer-events:none}.wbLineGlyph.wbFirst{transform:none}.wbLineGlyph.wbLast{transform:translate(-100%)}.wbSky .wbMidnight{position:absolute;top:0;bottom:0;width:0;border-left:1.5px dashed var(--text);opacity:.5;pointer-events:none}.wbDays{position:absolute;top:36px;left:0;z-index:1;display:flex;pointer-events:none}.wbDaySpan{flex:none;min-width:0}.wbDayName{position:sticky;left:8px;margin-left:var(--ha-space-2, 8px);height:26px;min-height:0;padding:0 var(--ha-space-3, 12px);border:0;background:color-mix(in srgb,var(--card) 82%,transparent);color:var(--text);font:600 13px/26px var(--font-tile);white-space:nowrap;cursor:pointer;pointer-events:auto}.wb .wbDayName{border-radius:13px!important;font-family:var(--font-tile)!important}.wbViews button{padding:2px var(--ha-space-3, 12px);font-size:13px}.wbBars .wbDayBars{flex:1 1 0;min-height:160px;display:flex;flex-direction:column;padding:0 var(--ha-space-4, 16px);overflow-y:auto;overscroll-behavior:contain;scrollbar-width:thin}.wbBars.wbTabbed .wbDayBars{min-height:206px}.wbDayBar{flex:1 0 auto;display:grid;grid-template-columns:minmax(56px,auto) 40px 36px minmax(0,1fr) 36px;align-items:center;column-gap:var(--ha-space-3, 12px);min-height:48px;box-shadow:inset 0 -.4px 0 var(--line)}.wbDayBar:last-child{box-shadow:none}.wbRangeDay{color:var(--text);font:600 14px/20px var(--font-tile);white-space:nowrap}.wbRangeLo{color:var(--muted);text-align:right;font:400 16px/20px var(--font);font-variant-numeric:tabular-nums}.wbRangeHi{color:var(--text);text-align:right;font:400 16px/20px var(--font-tile);font-variant-numeric:tabular-nums}.wbRangeTrack{position:relative;height:6px;border-radius:3px;background:var(--tile)}.wbRangeFill{position:absolute;top:0;right:0;bottom:0;left:0;border-radius:3px}.wbRangeNow{position:absolute;top:50%;width:10px;height:10px;margin:-5px 0 0 -5px;border-radius:50%;background:#fff;box-shadow:0 0 0 2px var(--card)}.wbSkyArt{position:absolute;top:0;height:100%}.wbSkyArt>canvas{display:block;width:100%;height:100%}.wbSkyArt>canvas.wbPixels{image-rendering:pixelated}.wbPrimaryV{font:400 18px/20px var(--font-tile);font-variant-numeric:tabular-nums}.wbSecondary{min-height:20px;color:var(--muted);font:400 15px/20px var(--font)}@container wb-card (width < 480px){.wbHourly :is(.wbHeader,.wbTabs){padding:0 var(--ha-space-2, 8px)}.wbBars .wbDayBars{padding:0 var(--ha-space-2, 8px);min-height:380px}.wbBars.wbTabbed .wbDayBars{min-height:426px}.wbDayBar{column-gap:var(--ha-space-2, 8px)}.wbStripScroll{min-height:380px}}.wbSunSky{flex:1;min-height:0;display:flex;border-radius:16px;overflow:hidden;transition:background 1s ease}.wbSunSky svg{display:block;width:100%;height:100%;overflow:visible}.wbSunPath{fill:none;stroke:var(--wb-sun-line);stroke-opacity:.4;stroke-width:28.3}.wbHorizon{stroke:var(--wb-sun-line);stroke-opacity:.3;stroke-width:1}.wbSunTime{fill:var(--wb-sun-line);font-size:13px;font-weight:600;text-anchor:middle}.wbSunTime.wbNoon{dominant-baseline:central}.wbSunTile .wbZone{display:block}.wbSunZone{position:absolute;top:0;right:0;bottom:0;left:0;color:#fff;transition:background 1s ease}.wbSunTrack{position:absolute;top:0;right:0;bottom:0;left:0;width:100%;height:100%;display:block}.wbSunBand{fill:#fff;fill-opacity:.1}.wbSunBand.wbSunDay{fill-opacity:.14}.wbSunBand.wbSunDone{fill-opacity:.85}.wbSunDot{fill:#ffd84a}.wbSunDot.wbSunNight{fill:#9aa3c7}.wbSunCount{position:absolute;top:22px;right:22px;bottom:22px;left:22px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;padding-bottom:var(--ha-space-4, 16px)}.wbSunLeft{font:500 clamp(28px,calc(16cqw * var(--wb-k,1)),36px)/1.1 var(--font-tile);letter-spacing:-.02em;font-variant-numeric:tabular-nums;white-space:nowrap}.wbSunWord{font:400 13px/18px var(--font);opacity:.85}.wbSunAt{position:absolute;bottom:32px;font:500 12px/16px var(--font);opacity:.85;font-variant-numeric:tabular-nums}.wbSunRise{left:32px}.wbSunSet{right:32px}.wbMoonBox{flex:1;min-height:0;display:flex;justify-content:center}.wbMoonArt{display:block;flex:none;width:auto;height:100%;max-width:100%}.wbMoonCaption{gap:var(--ha-space-2, 8px)}.wbMoonCaption span:first-child{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.wbMoonCaption span:last-child{flex:none}.wbMaria{fill:#7d7d78}.wbCrater{fill:#00000017}.wbRays{stroke:#fff;stroke-width:1.2;stroke-linecap:round;opacity:.16}.wbBrightSpots{fill:#fff;opacity:.25}.wbBrightCenter{fill:#f6f6f2;opacity:.75}.wbMottle{opacity:.3;mix-blend-mode:multiply}.wbGrain{opacity:.12;mix-blend-mode:multiply}.wbMoonNight{fill:#0a0a0ebf}.wbWind .wbVisual>svg{overflow:visible}.wbTick{stroke:var(--muted);stroke-width:2.5;stroke-linecap:round}.wbTick.wbMajor{stroke:var(--text);stroke-width:3}.wbLetter{fill:var(--muted);font-size:15px;font-weight:600;text-anchor:middle;dominant-baseline:central}.wbLetter.wbNorth{fill:var(--text)}.wbMarker{fill:var(--primary)}.wbDisc{fill:var(--text)}.wbSpeed{fill:var(--card);font-size:34px;font-weight:500;letter-spacing:-.5px;text-anchor:middle;dominant-baseline:central}.wbSpeedUnit{fill:var(--card);font-size:12px;font-weight:600;text-anchor:middle;dominant-baseline:central;opacity:.7}.wbWater{position:absolute;left:0;right:0;bottom:0;transition:height 1.2s ease}.wbWater .wbBody{position:absolute;top:0;right:0;bottom:0;left:0;background:linear-gradient(180deg,#b2e5fc2e,#81d4fa52,#4fc3f76b 70%,#03a9f48c);-webkit-mask-image:linear-gradient(180deg,transparent,#000 26px);mask-image:linear-gradient(180deg,transparent,#000 26px)}.wbWater .wbMist{position:absolute;left:-10%;right:-10%;bottom:calc(100% - 26px);height:60px;background:radial-gradient(ellipse at 50% 100%,#b2e5fc4d,#b2e5fc00 70%);filter:blur(8px)}.wbWater .wbHaze{position:absolute;width:80%;height:45%;border-radius:50%;background:radial-gradient(closest-side,#ffffff38,#fff0);filter:blur(10px);animation:wbDrift 16s ease-in-out infinite alternate}.wbWater .wbHaze.wbOne{left:-15%;top:8%}.wbWater .wbHaze.wbTwo{right:-20%;top:40%;animation-duration:21s;animation-direction:alternate-reverse}@keyframes wbDrift{0%{transform:translate(-12%)}to{transform:translate(18%)}}.wbWaterValue{flex:1;display:flex;align-items:flex-end}.wbSea{position:relative;flex:1;min-height:0;border-radius:16px;overflow:hidden;--wb-sea-inset:clamp(8.88px,calc(4.76cqw * var(--wb-k,1)),12px)}.wbSeaArt{position:absolute;top:0;right:0;bottom:0;left:0;display:block;width:100%;height:100%;image-rendering:pixelated}.wbSeaFact{position:absolute;top:clamp(7px,calc(3.97cqw * var(--wb-k,1)),10px);inset-inline:var(--wb-sea-inset);color:#26221e;font:600 clamp(9.44px,calc(5.47cqw * var(--wb-k,1)),13.78px)/1.23 var(--font-tile)}.wbSeaValue{position:absolute;bottom:var(--wb-sea-inset);inset-inline-start:var(--wb-sea-inset);color:#fff;text-shadow:0 0 2px rgba(0,0,0,.6),0 1px 3px rgba(0,0,0,.5)}.wbSeaValue .wbUnitV{color:inherit}.wbVu{display:block;width:100%;height:100%;min-height:0;overflow:visible}.wbVuZone{fill:none;stroke-width:12.3;stroke-linecap:butt}.wbVuTick{stroke:var(--muted);stroke-width:.95;stroke-linecap:round}.wbVuTick.wbMajor{stroke:var(--text);stroke-width:1.9}.wbVisual svg text.wbVuLabel{fill:var(--muted);font-family:"Alfarn",var(--font-tile);font-size:18.9px;font-weight:600;letter-spacing:.08em;text-anchor:middle;dominant-baseline:central}.wbVuNeedle{transform-box:view-box;transform-origin:100px 130px;transform:rotate(var(--wb-angle));animation:wbSwing 1.4s cubic-bezier(.3,1.6,.5,1);transition:transform 1s cubic-bezier(.3,1.6,.5,1)}.wbVuNeedle line{stroke:#e0574d;stroke-width:2;stroke-linecap:round}@keyframes wbSwing{0%{transform:rotate(-48deg)}}.wbVuHousing{fill:var(--tile)}.wbVuValue{fill:var(--text);font-size:30.2px;font-weight:600;text-anchor:middle;dominant-baseline:central}@media (prefers-reduced-motion:reduce){.wbWater .wbHaze,.wbVuNeedle{animation:none}}.wbTapeRow{flex:1;min-height:0;display:flex;align-items:stretch;gap:var(--ha-space-2, 8px)}.wbTapeValue{flex:1;display:flex;flex-direction:column;justify-content:center;min-width:0}.wbTapeUnit{color:var(--muted);font:300 clamp(13px,7.1cqw,18px)/1.25 var(--font-tile)}.wbTape{flex:none;width:40%;height:100%}.wbTapeTick{stroke:var(--text);stroke-width:2;stroke-linecap:round}.wbTapeLabel{fill:var(--text);font-size:15px;dominant-baseline:central}.wbTapeEnd{fill:var(--muted);font-size:14px;font-weight:600;text-anchor:middle;dominant-baseline:central}.wbTapeMarker{stroke:#e0574d;stroke-width:4;stroke-linecap:round}.wbCompare{flex:1;min-height:0;display:grid;grid-template-columns:minmax(0,1fr) calc(50% - 28px * var(--wb-k));grid-template-rows:minmax(0,1fr);gap:var(--ha-space-4, 16px);align-items:stretch}.wbCompareText{display:flex;flex-direction:column;justify-content:flex-end;gap:var(--ha-space-1, 4px);min-width:0}.wbCompareNumber{font:500 calc(26.4cqw * var(--wb-k)) / 1 var(--font-tile);letter-spacing:-.02em;white-space:nowrap}.wbCompareWords{color:var(--muted);font:300 clamp(14px,calc(7.1cqw * var(--wb-k)),18px) / 1.25 var(--font-tile)}.wbCompareTemps{margin-top:var(--ha-space-2, 8px);font:400 clamp(12px,calc(5.6cqw * var(--wb-k)),14px) / 1.4 var(--font)}.wbTrend{position:relative;width:100%;height:100%;min-height:0}.wbTrendPlot{position:absolute;top:22px;right:0;bottom:24px;left:0}.wbTrendPlot svg{position:absolute;top:0;right:0;bottom:0;left:0;width:100%;height:100%;overflow:visible}.wbTrendLine{fill:none;stroke:var(--text);stroke-width:2;stroke-linejoin:round;stroke-linecap:round;opacity:.8}.wbTrendDot{position:absolute;width:7px;height:7px;margin:-3.5px 0 0 -3.5px;border-radius:50%;background:var(--card);box-shadow:0 0 0 2px var(--text)}.wbTrendDot.wbToday{width:11px;height:11px;margin:-5.5px 0 0 -5.5px;background:var(--primary);box-shadow:0 0 0 3px var(--card)}.wbAvgValue{position:absolute;transform:translate(-50%,calc(-100% - 8px));color:var(--muted);font:400 10px/1 var(--font-tile);white-space:nowrap}.wbAvgValue.wbToday{color:var(--text);font-size:12px;font-weight:600}.wbTrendAvg{position:absolute;right:0;transform:translateY(4px);color:var(--muted);font:400 10px/1 var(--font-tile)}.wbTrendDays{position:absolute;left:0;right:0;bottom:0;height:16px}.wbAvgDay{position:absolute;bottom:0;transform:translate(-50%);color:var(--muted);font:400 11px/16px var(--font-tile)}.wbAvgDay.wbToday{color:var(--text);font-weight:600}.wbAvgLine{stroke:var(--text);stroke-width:1;stroke-dasharray:3 4;opacity:.6}.wbCard.wbHc.wbAqOpen{padding:var(--inset);min-height:243px}.wbAqTiles{display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}@container wb-card (width < 280px){.wbAqTiles{grid-template-columns:1fr}}.wbAq .wbGraph{gap:var(--ha-space-3, 12px)}.wbScale{position:relative;height:4px;border-radius:9999px}.wbScale i{position:absolute;top:50%;box-sizing:content-box;width:10px;height:10px;border-radius:50%;background-color:var(--text);border:2px solid var(--wb-scale-edge);transform:translate(-50%,-50%)}.wbZoned{gap:var(--ha-space-4, 16px)}.wbZone{position:relative;flex:none;height:198px;display:flex;align-items:center;justify-content:center;border-radius:16px;overflow:hidden}.wbCallouts{display:none;flex-direction:column;gap:var(--ha-space-1, 4px);margin-top:calc(var(--ha-space-2, 8px) * -1)}.wbCallout{display:flex;justify-content:space-between;gap:var(--ha-space-3, 12px);color:var(--muted);font:400 14px/20px var(--font)}.wbCallout>span:first-child{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.wbCallout>span:last-child{flex:none;color:var(--text);white-space:nowrap}.wbZone>.wbSunSky{flex:1;align-self:stretch;border-radius:0}.wbZone>.wbMoonBox{flex:none;height:150px}.wbBase .wbZone{align-items:flex-end;justify-content:flex-start}.wbZone>.wbTapeRow{align-self:stretch;height:100%}.wbItem[data-xl] .wbCallouts{display:flex}.wbUv .wbZone{display:block}.wbUvArt{position:absolute;top:0;right:0;bottom:0;left:0;width:100%;height:100%;display:block}.wbUvBig{position:absolute;right:0;bottom:0;display:flex;flex-direction:column;align-items:flex-end}.wbUvNum{font:500 64px/.9 var(--font-tile);letter-spacing:-.03em;color:var(--text);font-variant-numeric:tabular-nums}.wbUvWord{margin-top:var(--ha-space-2, 8px);font:400 14px/20px var(--font);color:var(--muted)}.wbAqSmile .wbZone{display:block}.wbAqFill{position:absolute;top:0;right:0;bottom:0;left:0;color:#fff}.wbAqFace{position:absolute;left:12px;top:12px;width:min(140px,calc(100% - 60px));height:auto;aspect-ratio:1;fill:none;stroke:currentColor;stroke-width:3.4;stroke-linecap:round;stroke-linejoin:round}.wbAqFace .wbAqEyes{stroke-width:5}.wbAqBig{position:absolute;right:14px;bottom:12px;display:flex;flex-direction:column;align-items:flex-end}.wbAqNum{font:500 56px/.9 var(--font-tile);letter-spacing:-.03em;font-variant-numeric:tabular-nums}.wbAqUnit{margin-top:var(--ha-space-1, 4px);font:500 14px/20px var(--font)}.wbPollenAir{position:absolute;top:0;right:0;bottom:62px;left:0;overflow:hidden;pointer-events:none}.wbFloat{position:absolute;left:-12%;animation:wbFloat linear infinite}.wbBob{display:block;animation:wbBob ease-in-out infinite alternate}@keyframes wbFloat{0%{left:-12%}to{left:106%}}@keyframes wbBob{0%{transform:translateY(-6px) rotate(-14deg)}to{transform:translateY(8px) rotate(16deg)}}.wbFloat svg{display:block}.wbSeed svg{width:calc(20px * var(--s));height:calc(28px * var(--s))}.wbGrain svg{width:calc(10px * var(--s));height:calc(10px * var(--s))}.wbStem svg{width:calc(9px * var(--s));height:calc(26px * var(--s))}.wbSeed{color:var(--text);opacity:.7}.wbGrain{color:#e9c46a;opacity:.85}.wbStem{color:#a3b18a;opacity:.75}#app.light .wbGrain{color:#c99a1e}#app.light .wbStem{color:#7d8c5f}@media (prefers-reduced-motion:reduce){.wbFloat,.wbBob{animation:none}.wbFloat{left:var(--x)}}.wbPush{display:block;transition:transform .35s cubic-bezier(.2,.8,.3,1)}.wbCallout.wbAdvice>span:first-child{color:var(--text)}.wbCard.wbSquare.wbGraphCard{height:100%;min-height:0}.wbGraphCard .wbHead .wbBack{margin:calc(var(--ha-space-1, 4px) * -1) calc(var(--ha-space-2, 8px) * -1) 0 auto}.wbGraphCard .wbRangeBtn{align-self:flex-start;display:inline-flex;align-items:center;gap:var(--ha-space-2, 8px);max-width:100%;height:32px;padding:0 var(--ha-space-2, 8px) 0 var(--ha-space-3, 12px);border:0;border-radius:12px;background:var(--tile);box-shadow:var(--hc-hair-all);color:var(--text);font:600 12px/16px var(--font-tile);cursor:pointer}.wb button.wbRangeBtn{border-radius:12px!important}.wbRangeBtn>span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.wbRangeBtn .wbIcon{flex:none;width:16px;height:16px;fill:currentColor}.wbRangeBtn[aria-expanded=true]{background:var(--bright);color:var(--on-bright)}.wbItem:has(.wbRangePick){position:relative;z-index:30}.wbRangePick{position:absolute;top:116px;left:18px;z-index:30;display:flex;flex-direction:column;gap:var(--ha-space-3, 12px);width:248px;box-sizing:border-box;padding:var(--ha-space-3, 12px);border-radius:24px;background:var(--card);box-shadow:var(--hc-hair-all),0 18px 40px #00000059}.wbRangePick.wbPickRight{left:auto;right:18px}.wbRangePresets{display:flex;flex-direction:column;gap:2px}.wb .wbRangePreset{height:32px;padding:0 var(--ha-space-3, 12px);border:0;border-radius:12px!important;background:transparent;color:var(--text);font:400 14px/20px var(--font);text-align:left;cursor:pointer}.wb .wbRangePreset:hover{background:var(--tile)}.wb .wbRangePreset[aria-pressed=true]{background:var(--bright);color:var(--on-bright);font-weight:600}.wbRangeDates{display:grid;grid-template-columns:1fr 1fr;gap:var(--ha-space-2, 8px);padding-top:var(--ha-space-3, 12px);box-shadow:inset 0 .4px 0 var(--line)}.wbRangeDates label{display:grid;gap:var(--ha-space-1, 4px);min-width:0;color:var(--muted);font:400 12px/16px var(--font)}.wbRangeDates input{width:100%;min-width:0;height:32px;box-sizing:border-box;padding:0 var(--ha-space-2, 8px);border:0;border-radius:12px;background:var(--tile);box-shadow:var(--hc-hair-all);color:var(--text);font:400 12px/16px var(--font);color-scheme:inherit}.wb .wbRangeApply{height:32px;padding:0 var(--ha-space-4, 16px);border:0;border-radius:999px!important;background:var(--bright);color:var(--on-bright);font:600 12px/16px var(--font-tile);cursor:pointer}.wbGraphCard .wbGraph{flex:1;height:auto;min-height:0}.wb.wbPopup{position:fixed;top:0;right:0;bottom:0;left:0;z-index:180;display:grid;place-items:center;padding:var(--ha-space-4, 16px);background:#00000073;overscroll-behavior:contain;container-type:normal}.wb.wbPopup[hidden]{display:none}.wbPopupBox{position:relative;width:520px;max-width:100%}.wbPopup .wbCard.wbSquare.wbGraphCard{height:auto;aspect-ratio:auto;box-shadow:var(--hc-hair-all)}.wbPopup .wbGraphCard .wbGraph{flex:none;height:auto}@media (max-width:620px){.wb.wbPopup{place-items:end stretch;padding:0}.wbPopupBox{width:100%}.wbPopup .wbCard.wbSquare.wbGraphCard{border-radius:28px 28px 0 0}}`, p0 = '#app .mvPv{position:relative;transform:perspective(var(--pv-persp)) rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg)) scale(var(--sc,1));transition:transform var(--pv-ret) var(--pv-ease)}#app .mvPv.mvMoving{transition:transform 70ms linear}#app .mvPv:after{content:"";position:absolute;top:0;right:0;bottom:0;left:0;border-radius:inherit;pointer-events:none;opacity:0;mix-blend-mode:soft-light;background:radial-gradient(circle at var(--mx,50%) var(--my,50%),rgba(255,255,255,var(--pv-shine)),transparent var(--pv-size));transition:opacity var(--pv-ret) ease}#app .mvPv.mvLit:after{opacity:1}#app .tfBar{--mv-c:var(--light-soft,var(--primary));transform-origin:center;transition:box-shadow var(--ab-out) var(--ab-ease),transform var(--ab-out) var(--ab-ease)}#app .tfBar.mvHover{box-shadow:0 0 var(--ab-blur) var(--ab-spread) color-mix(in srgb,var(--mv-c) var(--ab-str),transparent);transition-duration:var(--ab-in)}#app .tfBar.mvHold{box-shadow:0 0 var(--ab-blur2) var(--ab-spread2) color-mix(in srgb,var(--mv-c) var(--ab-str2),transparent);transform:var(--ab-grow);transition-duration:var(--ab-in)}#app :is(button.tfIcon,.tfBack,.tfEditChip,.tfTrayBtn,[data-wb=graph-close])>:is(svg,ha-icon,ha-state-icon,span){transition:scale var(--ih-dur) var(--ih-ease)}@media (hover:hover){#app :is(button.tfIcon,.tfBack,.tfEditChip,.tfTrayBtn,[data-wb=graph-close]):hover>:is(svg,ha-icon,ha-state-icon,span){scale:var(--ih-s)}#app :is(button.tfIcon,.tfBack,.tfEditChip,.tfTrayBtn,[data-wb=graph-close]):hover:before{opacity:1}}:where(#app button.tfIcon,#app .tfBack,#app .tfEditChip,#app .tfTrayBtn,#app [data-wb=graph-close]){position:relative}#app :is(button.tfIcon,.tfBack,.tfEditChip,.tfTrayBtn,[data-wb=graph-close]):before{content:"";position:absolute;top:0;right:0;bottom:0;left:0;border-radius:inherit;pointer-events:none;background:color-mix(in srgb,currentColor var(--ih-tint),transparent);opacity:0;transition:opacity var(--ih-dur) var(--ih-ease)}#app :is(button.tfIcon,.tfBack,.tfEditChip,.tfTrayBtn,[data-wb=graph-close]):active>:is(svg,ha-icon,ha-state-icon,span){scale:var(--ih-p)}#app .mvSegInd{position:absolute;z-index:0;pointer-events:none}#app .mvSegMoving>button{position:relative;z-index:1;background-color:transparent!important;box-shadow:none!important;transition:none!important}#app .tfMoreBackdrop{-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px)}#app .toast.tfToast{min-height:58px;box-sizing:border-box;padding:var(--ha-space-2, 8px) var(--ha-space-4, 16px) var(--ha-space-2, 8px) var(--ha-space-2, 8px);gap:var(--ha-space-4, 16px);border-radius:29px;font-size:18px;line-height:1.2}#app .toast .mvTick{display:grid;place-items:center;flex:none;width:40px;height:40px;border-radius:var(--r-inner);background:var(--mv-ok);color:#fff}#app .toast .mvTick svg{width:26px;height:26px;fill:none;stroke:currentColor;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}#app .toast .mvToastText{font-weight:600}#app .toast .toastAction{font-size:16px;margin-left:2px}#app .mvGrid{stroke:var(--divider,rgba(127,127,127,.25));stroke-width:1;vector-effect:non-scaling-stroke}#app{--ol-l:68%;--mv-ok:#4cc38a}#app.light{--ol-l:48%;--mv-ok:#1f7a4d}#app .tfAreaPanel:has(>.mvEdge){isolation:isolate;position:relative}#app .tfRoomTile.tfBoardItem:has(>.mvEdge){isolation:isolate}#app .mvEdge,#app .mvEdgeFill{position:absolute;top:0;right:0;bottom:0;left:0;border-radius:inherit;pointer-events:none;transition:opacity var(--ol-in) ease-out}#app .mvEdgeFill{z-index:-1;background:hsl(var(--ol-h) 97% var(--ol-l));mix-blend-mode:soft-light;opacity:clamp(0,calc(var(--ol-fill) * (var(--edge-proximity,0) - var(--ol-csens)) / (100 - var(--ol-csens))),var(--ol-fill));-webkit-mask-image:conic-gradient(from var(--cursor-angle,45deg) at center,transparent 5%,black 15%,black 85%,transparent 95%);mask-image:conic-gradient(from var(--cursor-angle,45deg) at center,transparent 5%,black 15%,black 85%,transparent 95%)}#app .mvEdge{z-index:5}#app .mvEdge:before{content:"";position:absolute;top:0;right:0;bottom:0;left:0;border-radius:inherit;box-shadow:inset 0 0 0 .8px hsl(var(--ol-h) 97% var(--ol-l));opacity:clamp(0,calc(var(--ol-border) * (var(--edge-proximity,0) - var(--ol-csens)) / (100 - var(--ol-csens))),var(--ol-border));-webkit-mask-image:conic-gradient(from var(--cursor-angle,45deg) at center,black calc(var(--ol-cone) * 1%),transparent calc((var(--ol-cone) + 15) * 1%),transparent calc((100 - var(--ol-cone) - 15) * 1%),black calc((100 - var(--ol-cone)) * 1%));mask-image:conic-gradient(from var(--cursor-angle,45deg) at center,black calc(var(--ol-cone) * 1%),transparent calc((var(--ol-cone) + 15) * 1%),transparent calc((100 - var(--ol-cone) - 15) * 1%),black calc((100 - var(--ol-cone)) * 1%))}#app .mvEdge>i{position:absolute;top:-19.2px;right:-19.2px;bottom:-19.2px;left:-19.2px;border-radius:inherit;mix-blend-mode:plus-lighter;opacity:clamp(0,calc(var(--ol-glow) * (var(--edge-proximity,0) - var(--ol-esens)) / (100 - var(--ol-esens))),var(--ol-glow));-webkit-mask-image:conic-gradient(from var(--cursor-angle,45deg) at center,black 2.5%,transparent 10%,transparent 90%,black 97.5%);mask-image:conic-gradient(from var(--cursor-angle,45deg) at center,black 2.5%,transparent 10%,transparent 90%,black 97.5%)}#app .mvEdge>i:before{content:"";position:absolute;top:19.2px;right:19.2px;bottom:19.2px;left:19.2px;border-radius:inherit;--s:var(--ol-size);box-shadow:inset 0 0 0 .8px hsl(var(--ol-h) 97% var(--ol-l) / 60%),inset 0 0 calc(2.4px*var(--s)) 0 hsl(var(--ol-h) 97% var(--ol-l) / 40%),inset 0 0 calc(6.4px*var(--s)) 0 hsl(var(--ol-h) 97% var(--ol-l) / 30%),inset 0 0 calc(12.8px*var(--s)) 0 hsl(var(--ol-h) 97% var(--ol-l) / 20%),0 0 calc(2.4px*var(--s)) 0 hsl(var(--ol-h) 97% var(--ol-l) / 40%),0 0 calc(6.4px*var(--s)) 0 hsl(var(--ol-h) 97% var(--ol-l) / 30%),0 0 calc(12.8px*var(--s)) 0 hsl(var(--ol-h) 97% var(--ol-l) / 20%),0 0 calc(22.4px*var(--s)) calc(1.6px*var(--s)) hsl(var(--ol-h) 97% var(--ol-l) / 10%)}#app :not(.mvLitEdge)>:is(.mvEdge,.mvEdgeFill){opacity:0;transition:opacity var(--ol-out) ease-out}@media (prefers-reduced-motion:reduce){#app .mvPv{transform:none!important}#app .mvPv:after{display:none}#app .tfBar.mvHold{transform:none}#app :is(button.tfIcon,.tfBack,.tfEditChip,.tfTrayBtn,[data-wb=graph-close])>*{scale:none!important}}#app .tfBoardItem.mvDrag{scale:none}#app.tfEditing.tfBoardReady .tfBoardItem:not(.tfDragging){transition:left .42s cubic-bezier(.34,1.46,.64,1),top .42s cubic-bezier(.34,1.46,.64,1),height .42s cubic-bezier(.34,1.46,.64,1)}', h0 = `<main id="app"><div class="shell">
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
`, Wp = "homecore-theme", u0 = {
  home: '<path d="M3 10.5L12 3L21 10.5V21H3V10.5Z"/>',
  settings: '<path d="M21 4H14"/><path d="M10 4H3"/><path d="M21 12H12"/><path d="M8 12H3"/><path d="M21 20H16"/><path d="M12 20H3"/><path d="M14 2V6"/><path d="M8 10V14"/><path d="M16 18V22"/>',
  fullscreen: '<path d="M8 3H5C3.9 3 3 3.9 3 5V8"/><path d="M21 8V5C21 3.9 20.1 3 19 3H16"/><path d="M3 16V19C3 20.1 3.9 21 5 21H8"/><path d="M16 21H19C20.1 21 21 20.1 21 19V16"/>',
  back: '<path d="M15 18L9 12L15 6"/>'
}, f0 = (r) => '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">' + (u0[r] || "") + "</svg>", Vp = {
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
function m0(r, { setLight: n, fullscreenSupported: i, toggleFullscreen: l }) {
  const u = (Y) => r.getElementById(Y), b = u("app");
  r.querySelectorAll("[data-icon]").forEach((Y) => {
    Y.innerHTML = f0(Y.dataset.icon);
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
  S(Vp.get(Wp) === "light" ? "light" : "dark"), r.querySelectorAll(".themeBtn").forEach((Y) => Y.addEventListener("click", () => {
    S(Y.dataset.theme), Vp.set(Wp, Y.dataset.theme);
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
const g0 = /* @__PURE__ */ new Set(["roaming", "test_area"]), b0 = {
  living_room: { climate: !0, cover: ["Curtains", "curtain", 62], temperature: 20.5, humidity: 44, motion: "Living room motion", plant: ["Monstera", 32, 4200, 21.4, 580] },
  kitchen: { temperature: 21.2, humidity: 48, door: "Back door", plant: ["Basil", 55, 900, 22.1, 910] },
  balcony: { solar: !0, door: "Balcony door", doorOpen: !0, valve: "Watering", valvePos: ["Garden valve", 40], plant: ["Tomatoes", 61, 18500, 14.2, 1240] },
  bedroom: { cover: ["Roller blind", "shade", 0], humidifier: !0, temperature: 18.9, humidity: 38, window: "Bedroom window", fan: ["Ceiling fan", 60] },
  office: { cover: ["Blinds", "blind", 60, 45], vacuum: !0, temperature: 21.8, humidity: 41, plant: ["Pothos", 47, 2600, 21.6, 640] },
  bathroom: { temperature: 22.4, humidity: 62, fan: ["Extractor fan"], waterHeater: !0, valvePos: ["Water valve", null] }
}, un = { moisture: [40, 70], light: [1500, 6e4], temperature: [10, 32], fertility: [350, 2e3] }, Pe = "made_up_", bo = (r) => {
  var n;
  return (n = String(r).split(".")[1]) == null ? void 0 : n.startsWith(Pe);
}, cn = (r) => r.toLowerCase().replace(/[^a-z0-9]+/g, "_");
function Xc(r) {
  const n = r.getHours() + r.getMinutes() / 60, i = Math.max(0, Math.sin((n - 7) / 13 * Math.PI));
  return 2.4 * i * i;
}
function v0(r) {
  const n = new Date(r.getFullYear(), r.getMonth(), r.getDate());
  let i = 0;
  for (let l = +n; l < +r; l += 10 * 60 * 1e3) i += Xc(new Date(l)) / 6;
  return i;
}
function jp(r = /* @__PURE__ */ new Date()) {
  const n = [];
  for (let i = 0; i <= 96; i++) {
    const l = +r - (96 - i) * 15 * 60 * 1e3;
    n.push([l, Xc(new Date(l))]);
  }
  return n;
}
function w0({ onChange: r }) {
  const n = {}, i = {}, l = (j, H, et, rt) => {
    n[j] = { entity_id: j, state: et, attributes: rt, last_changed: new Date(Date.now() - 18e6).toISOString() }, i[j] = H;
  }, u = (j, H, et) => {
    const rt = n[j], ut = H ?? rt.state;
    n[j] = { ...rt, state: ut, attributes: { ...rt.attributes, ...et }, last_changed: ut === rt.state ? rt.last_changed : (/* @__PURE__ */ new Date()).toISOString() };
  }, b = (j, H, et, rt) => l("binary_sensor." + Pe + (j ? j + "_" : "") + cn(H), j, rt ? "on" : "off", { friendly_name: H, device_class: et });
  Object.entries(b0).forEach(([j, H]) => {
    if (H.temperature != null && l("sensor." + Pe + j + "_temperature", j, String(H.temperature), { friendly_name: "Temperature", device_class: "temperature", state_class: "measurement", unit_of_measurement: "°C" }), H.humidity != null && l("sensor." + Pe + j + "_humidity", j, String(H.humidity), { friendly_name: "Humidity", device_class: "humidity", state_class: "measurement", unit_of_measurement: "%" }), H.vacuum && l("vacuum." + Pe + "robot", j, "docked", { friendly_name: "Robot vacuum", battery_level: 100, fan_speed: "standard", rooms: [] }), H.climate && l("climate." + Pe + j, j, "heat", {
      friendly_name: "Thermostat",
      hvac_modes: ["off", "heat", "cool", "auto"],
      hvac_action: "heating",
      current_temperature: H.temperature,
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
      current_humidity: H.humidity,
      humidity: 45,
      min_humidity: 30,
      max_humidity: 70
    }), H.fan) {
      const [et, rt] = H.fan;
      l("fan." + Pe + j + "_" + cn(et), j, "on", rt != null ? { friendly_name: et, percentage: rt, percentage_step: 10, oscillating: !0, direction: "forward", supported_features: 55 } : { friendly_name: et, supported_features: 48 });
    }
    if (H.waterHeater && l("water_heater." + Pe + j, j, "eco", { friendly_name: "Water heater", current_temperature: 55, temperature: 60, min_temp: 40, max_temp: 75, target_temp_step: 1, operation_mode: "eco", operation_list: ["off", "eco", "electric", "gas"], away_mode: "off" }), H.valvePos) {
      const [et, rt] = H.valvePos;
      l("valve." + Pe + j + "_" + cn(et), j, rt == null || rt ? "open" : "closed", { friendly_name: et, device_class: "water", supported_features: 3 | (rt == null ? 0 : 12), ...rt == null ? {} : { current_position: rt } });
    }
    if (H.garage && l("cover." + Pe + j + "_" + cn(H.garage), j, "closed", { friendly_name: H.garage, device_class: "garage", supported_features: 3 }), H.cover) {
      const [et, rt, ut, tt] = H.cover;
      l("cover." + Pe + j + "_" + cn(et), j, ut ? "open" : "closed", { friendly_name: et, device_class: rt, current_position: ut, ...tt != null ? { current_tilt_position: tt } : {} });
    }
    if (H.humidifier && l("humidifier." + Pe + j, j, "on", { friendly_name: "Humidifier", device_class: "humidifier", humidity: 45, current_humidity: H.humidity, action: "humidifying", mode: "normal", available_modes: ["normal", "eco", "sleep", "boost"], min_humidity: 30, max_humidity: 70 }), H.solar && (l("sensor." + Pe + j + "_solar_power", j, "0", { friendly_name: "Solar now", device_class: "power", state_class: "measurement", unit_of_measurement: "kW" }), l("sensor." + Pe + j + "_solar_today", j, "0", { friendly_name: "Solar today", device_class: "energy", state_class: "total_increasing", unit_of_measurement: "kWh" })), H.valve && l("valve." + Pe + j + "_" + cn(H.valve), j, "closed", { friendly_name: H.valve, device_class: "water" }), H.door && b(j, H.door, "door", H.doorOpen), H.window && b(j, H.window, "window", !1), H.motion && b(j, H.motion, "motion", !1), H.plant) {
      const [et, rt, ut, tt, V] = H.plant, z = Pe + cn(et), nt = (Lt, dt, U, It, K) => l("sensor." + z + "_" + Lt, j, String(U), { friendly_name: dt, device_class: K, state_class: "measurement", unit_of_measurement: It, plant_low: U < un[Lt][0], plant_high: U > un[Lt][1], icon: { moisture: "mdi:water", light: "mdi:white-balance-sunny", temperature: "mdi:thermometer", fertility: "mdi:emoticon-poop" }[Lt] });
      nt("moisture", "Moisture", rt, "%", "moisture"), nt("light", "Light", ut, "lx", "illuminance"), nt("temperature", "Temperature", tt, "°C", "temperature"), nt("fertility", "Fertility", V, "µS/cm", "conductivity");
      const mt = Object.entries({ moisture: rt, light: ut, temperature: tt, fertility: V }).filter(([Lt, dt]) => dt < un[Lt][0] || dt > un[Lt][1]).map(([Lt, dt]) => Lt + (dt < un[Lt][0] ? " low" : " high"));
      l("plant." + z, j, mt.length ? "problem" : "ok", { friendly_name: et, moisture: rt, brightness: ut, temperature: tt, conductivity: V, problem: mt.join(", ") || "none" });
    }
  }), l("alarm_control_panel." + Pe + "house", null, "disarmed", { friendly_name: "Alarm", supported_features: 39, code_format: "number", code_arm_required: !1, changed_by: "Matt" }), b(null, "Front door", "door", !1), b(null, "Smoke alarm", "smoke", !1), l("sensor." + Pe + "doorbell", null, "", { friendly_name: "Doorbell", device_class: "timestamp", rang: Date.now() - 47 * 60 * 1e3 });
  const m = {}, w = {};
  let T = null;
  function E() {
    const j = /* @__PURE__ */ new Date();
    Object.keys(n).forEach((H) => {
      H.endsWith("_solar_power") && (n[H] = { ...n[H], state: Xc(j).toFixed(2) }), H.endsWith("_solar_today") && (n[H] = { ...n[H], state: v0(j).toFixed(1) });
    });
  }
  E();
  let S = 0;
  function D() {
    let j = !1;
    const H = ++S % 10 === 0, et = (tt, V, z) => {
      u(tt, V, z), j = !0;
    };
    Object.entries(m).forEach(([tt, V]) => {
      const z = n[tt].attributes.current_position, nt = z < V ? Math.min(V, z + 10) : Math.max(V, z - 10);
      nt === V && delete m[tt], et(tt, nt === V ? nt === 0 ? "closed" : "open" : V > z ? "opening" : "closing", { current_position: nt });
    }), Object.entries(w).forEach(([tt, V]) => {
      const z = n[tt].attributes.current_tilt_position, nt = z < V ? Math.min(V, z + 25) : Math.max(V, z - 25);
      nt === V && delete w[tt], et(tt, null, { current_tilt_position: nt });
    }), Object.keys(n).filter((tt) => tt.startsWith("climate.")).forEach((tt) => {
      const V = n[tt], z = V.attributes, nt = z.current_temperature, mt = (V.state === "heat" || V.state === "auto") && nt < z.temperature - 0.05, Lt = (V.state === "cool" || V.state === "auto") && nt > z.temperature + 0.05, dt = V.state === "off" ? "off" : mt ? "heating" : Lt ? "cooling" : "idle", U = H ? Math.round((nt + (mt ? 0.1 : Lt ? -0.1 : 0)) * 10) / 10 : nt;
      (U !== nt || dt !== z.hvac_action) && et(tt, null, { current_temperature: U, hvac_action: dt });
    }), Object.keys(n).filter((tt) => tt.startsWith("humidifier.")).forEach((tt) => {
      const V = n[tt], z = V.attributes, nt = z.current_humidity, mt = V.state === "on" && nt < z.humidity, Lt = mt && H ? nt + 1 : nt, dt = V.state !== "on" ? "off" : mt ? "humidifying" : "idle";
      if (Lt !== nt || dt !== z.action) {
        et(tt, null, { current_humidity: Lt, action: dt });
        const U = "sensor." + Pe + i[tt] + "_humidity";
        n[U] && et(U, String(Lt));
      }
    });
    const rt = n["vacuum." + Pe + "robot"], ut = rt.attributes;
    rt.state === "cleaning" && H && et(rt.entity_id, null, { battery_level: Math.max(5, ut.battery_level - 1) }), rt.state === "returning" && et(rt.entity_id, "docked", {}), rt.state === "docked" && ut.battery_level < 100 && et(rt.entity_id, null, { battery_level: Math.min(100, ut.battery_level + 2) }), T && Date.now() - T.at > 5e3 && (et("alarm_control_panel." + Pe + "house", "armed_" + T.mode, {}), T = null), j && r();
  }
  const N = setInterval(D, 1e3), M = setInterval(() => {
    E(), r();
  }, 60 * 1e3);
  function Y(j, H, et) {
    const rt = et == null ? void 0 : et.entity_id;
    if (!n[rt]) return !1;
    const ut = n[rt], tt = ut.attributes, V = (z, nt) => u(rt, z, nt);
    if (j === "climate" && (H === "set_temperature" && et.temperature != null && V(null, { temperature: Math.max(tt.min_temp, Math.min(tt.max_temp, et.temperature)) }), H === "set_hvac_mode" && V(et.hvac_mode, et.hvac_mode === "off" ? { hvac_action: "off" } : {}), H === "toggle" && V(ut.state === "off" ? "heat" : "off", ut.state === "off" ? {} : { hvac_action: "off" }), H === "set_temperature" && et.target_temp_low != null && V(null, { target_temp_low: et.target_temp_low, target_temp_high: et.target_temp_high }), H === "set_fan_mode" && V(null, { fan_mode: et.fan_mode }), H === "set_swing_mode" && V(null, { swing_mode: et.swing_mode }), H === "set_preset_mode" && V(null, { preset_mode: et.preset_mode }), H === "set_humidity" && V(null, { humidity: Math.max(tt.min_humidity, Math.min(tt.max_humidity, et.humidity)) })), j === "fan" && (H === "set_percentage" && V(et.percentage > 0 ? "on" : "off", { percentage: et.percentage }), H === "oscillate" && V(null, { oscillating: et.oscillating }), H === "set_direction" && V(null, { direction: et.direction }), (H === "turn_on" || H === "turn_off" || H === "toggle") && V(H === "turn_on" || H === "toggle" && ut.state !== "on" ? "on" : "off")), j === "water_heater" && (H === "set_temperature" && V(null, { temperature: Math.max(tt.min_temp, Math.min(tt.max_temp, et.temperature)) }), H === "set_operation_mode" && V(et.operation_mode, { operation_mode: et.operation_mode }), H === "set_away_mode" && V(null, { away_mode: et.away_mode ? "on" : "off" }), H === "turn_on" || H === "turn_off" || H === "toggle")) {
      const z = H === "turn_on" || H === "toggle" && ut.state === "off";
      V(z ? "eco" : "off", { operation_mode: z ? "eco" : "off" });
    }
    if (j === "cover") {
      const z = H === "open_cover" ? 100 : H === "close_cover" ? 0 : H === "set_cover_position" ? et.position : H === "toggle" ? tt.current_position > 0 ? 0 : 100 : null;
      H === "stop_cover" && (delete m[rt], delete w[rt], V(tt.current_position === 0 ? "closed" : "open")), z != null && tt.current_position == null ? V(z > 0 ? "open" : "closed") : z != null && z !== tt.current_position && (m[rt] = z, V(z > tt.current_position ? "opening" : "closing"));
      const nt = H === "open_cover_tilt" ? 100 : H === "close_cover_tilt" ? 0 : H === "set_cover_tilt_position" ? et.tilt_position : null;
      H === "stop_cover_tilt" && delete w[rt], nt != null && tt.current_tilt_position != null && nt !== tt.current_tilt_position && (w[rt] = nt);
    }
    if (j === "humidifier" && (H === "set_humidity" && V(null, { humidity: Math.max(tt.min_humidity, Math.min(tt.max_humidity, et.humidity)) }), H === "set_mode" && V(null, { mode: et.mode }), H === "turn_on" || H === "turn_off" || H === "toggle")) {
      const z = H === "turn_on" || H === "toggle" && ut.state !== "on";
      V(z ? "on" : "off", { action: z ? "idle" : "off" });
    }
    if (j === "vacuum" && (H === "start" && V("cleaning", { rooms: et.rooms || tt.rooms }), H === "pause" && V("paused"), H === "return_to_base" && V("returning", { rooms: [] }), H === "locate" && V(null, { located: Date.now() }), H === "set_rooms" && V(null, { rooms: et.rooms })), j === "valve") {
      const z = H === "open_valve" || H === "toggle" && ut.state !== "open";
      ["open_valve", "close_valve", "toggle"].includes(H) && V(z ? "open" : "closed", tt.current_position != null ? { current_position: z ? 100 : 0 } : {}), H === "set_valve_position" && V(et.position > 0 ? "open" : "closed", { current_position: et.position });
    }
    if (j === "alarm_control_panel") {
      H === "alarm_disarm" && (T = null, V("disarmed", { changed_by: "Matt" }));
      const z = { alarm_arm_home: "home", alarm_arm_away: "away", alarm_arm_night: "night", alarm_arm_vacation: "vacation" }[H];
      z && (T = { mode: z, at: Date.now() }, V("arming", { changed_by: "Matt" }));
    }
    return r(), !0;
  }
  function X(j, { madeUp: H = !0 } = {}) {
    const et = H ? n : {}, rt = (j == null ? void 0 : j.states) || {}, ut = (j == null ? void 0 : j.entities) || {}, tt = (j == null ? void 0 : j.devices) || {}, V = (st) => {
      var yt;
      const pt = ut[st];
      return pt && (pt.area_id || pt.device_id && ((yt = tt[pt.device_id]) == null ? void 0 : yt.area_id)) || null;
    }, z = (st) => {
      const pt = ut[st];
      return rt[st] && rt[st].state !== "unavailable" && !(pt != null && pt.hidden) && !(pt != null && pt.entity_category);
    }, nt = {};
    Object.keys(rt).forEach((st) => {
      const pt = V(st);
      pt && z(st) && (nt[pt] || (nt[pt] = [])).push(st);
    });
    const mt = {};
    Object.keys(rt).forEach((st) => {
      var Mt;
      const pt = V(st), yt = ut[st];
      pt && st.startsWith("sensor.") && rt[st].state === "unavailable" && ((Mt = rt[st].attributes) == null ? void 0 : Mt.device_class) === "temperature" && !(yt != null && yt.hidden) && !(yt != null && yt.entity_category) && (mt[pt] || (mt[pt] = [])).push(st);
    });
    const Lt = { ...rt, ...et }, dt = (st) => {
      var pt, yt;
      return (yt = (pt = Lt[st]) == null ? void 0 : pt.attributes) == null ? void 0 : yt.device_class;
    }, U = ["door", "window", "garage_door", "opening", "motion", "occupancy", "smoke", "gas"], It = Object.keys(rt).filter((st) => st.startsWith("vacuum.") && z(st)), K = Object.values((j == null ? void 0 : j.areas) || {}).filter((st) => !g0.has(st.area_id)).map((st) => {
      const pt = st.area_id, yt = nt[pt] || [], Mt = (Vt) => yt.filter((ye) => ye.startsWith(Vt + ".")), Ut = (Vt) => Mt("sensor").filter((ye) => dt(ye) === Vt), Jt = (Vt) => Object.keys(et).filter((ye) => i[ye] === pt && Vt(ye)), Me = (Vt, ye) => Vt.length ? Vt : Jt(ye), ht = Ut("temperature").length ? Ut("temperature") : (mt[pt] || []).length ? mt[pt] : Jt((Vt) => Vt.endsWith(pt + "_temperature")), Br = Me(Ut("humidity"), (Vt) => Vt.endsWith(pt + "_humidity")), Pr = Ut("power").filter((Vt) => /^(W|kW)$/.test(Lt[Vt].attributes.unit_of_measurement || "")), Ia = Mt("binary_sensor").filter((Vt) => dt(Vt) === "moisture"), ua = Me(Mt("plant"), (Vt) => Vt.startsWith("plant.")).map((Vt) => ({ id: Vt, readings: Jt((ye) => ye.startsWith("sensor." + Vt.split(".")[1] + "_")) })), Fa = [...Mt("binary_sensor").filter((Vt) => U.includes(dt(Vt))), ...Jt((Vt) => Vt.startsWith("binary_sensor."))];
      return {
        id: pt,
        name: st.name,
        icon: st.icon,
        floor: st.floor_id || null,
        readings: [...ht.slice(0, 1), ...Br.slice(0, 1), ...Ia],
        power: Pr.length ? Pr.reduce((Vt, ye) => Vt + Number(Lt[ye].state) * (Lt[ye].attributes.unit_of_measurement === "kW" ? 1e3 : 1), 0) : null,
        plugs: Mt("switch"),
        lights: Mt("light"),
        actions: [
          ...Mt("light"),
          ...Me(Mt("climate"), (Vt) => Vt.startsWith("climate.")),
          ...Me(Mt("cover"), (Vt) => Vt.startsWith("cover.")),
          ...Me(Mt("humidifier"), (Vt) => Vt.startsWith("humidifier.")),
          ...Me(Mt("valve"), (Vt) => Vt.startsWith("valve.")),
          ...Mt("media_player"),
          ...Mt("vacuum"),
          ...It.length ? [] : Jt((Vt) => Vt.startsWith("vacuum.")),
          ...Mt("fan"),
          ...Jt((Vt) => Vt.startsWith("fan.")),
          ...Mt("water_heater"),
          ...Jt((Vt) => Vt.startsWith("water_heater."))
        ],
        solar: Jt((Vt) => Vt.includes("_solar_")),
        plants: ua,
        openings: Fa,
        alerts: [...Ia, ...Fa].filter((Vt) => {
          var ye;
          return ((ye = Lt[Vt]) == null ? void 0 : ye.state) === "on";
        })
      };
    }).filter((st) => st.readings.length || st.plugs.length || st.actions.length || st.solar.length || st.plants.length), it = Object.keys(rt).find((st) => /^sensor\..*(p1_meter_power|grid_power)$/.test(st) && rt[st].state !== "unavailable") || null, ct = (st) => Object.keys(rt).filter((pt) => pt.startsWith(st + ".") && z(pt)), vt = ct("alarm_control_panel"), O = It.length ? It : H ? ["vacuum." + Pe + "robot"] : [];
    return {
      states: Lt,
      rooms: K,
      grid: it,
      // any device's room, hidden ones too (Maintenance's batteries are mostly diagnostic)
      areaOf: (st) => et[st] ? i[st] : V(st),
      vacuums: O,
      homeVacuums: O.filter((st) => !K.some((pt) => pt.actions.includes(st))),
      security: {
        alarms: vt.length ? vt : H ? ["alarm_control_panel." + Pe + "house"] : [],
        locks: ct("lock"),
        openings: [...Object.keys(et).filter((st) => st.startsWith("binary_sensor.")), ...H ? ["sensor." + Pe + "doorbell"] : []]
      }
    };
  }
  return { model: X, call: Y, stop() {
    clearInterval(N), clearInterval(M);
  } };
}
const zp = (r) => +r.toFixed(2), Gp = (r) => r * Math.PI / 180, Vi = (r, n, i, l) => [zp(r + i * Math.cos(Gp(l))), zp(n + i * Math.sin(Gp(l)))], zn = (r, n, i, l, u) => {
  const [b, m] = Vi(r, n, i, l), [w, T] = Vi(r, n, i, u);
  return `M${b} ${m}A${i} ${i} 0 ${u - l > 180 ? 1 : 0} 1 ${w} ${T}`;
}, ra = (r, n, i, l, u, b = "") => `<rect x="${r}" y="${n}" width="${i}" height="${l}" rx="${u}"${b}/>`, Na = (r, n, i, l = "") => `<circle cx="${r}" cy="${n}" r="${i}"${l}/>`, Da = (r, n = "") => `<path d="${r}"${n}/>`, Fs = (r, n = 2.5) => Da(r, ` fill="none" stroke="currentColor" stroke-width="${n}" stroke-linecap="round" stroke-linejoin="round"`), dn = (r, n = 1.5) => Da(r, ` stroke="currentColor" stroke-width="${n}" stroke-linejoin="round"`), pn = (r) => r.replace(/\/>$/, ' fill="#000" stroke="none"/>'), y0 = (r, n, i, l = 0) => Array.from({ length: r }, (u, b) => {
  const m = l + 360 / r * b, [w, T] = Vi(12, 12, n, m), [E, S] = Vi(12, 12, i, m);
  return Fs(`M${w} ${T}L${E} ${S}`, 2.2);
}).join(""), x0 = "M12 10.4C10.2 8.6 9.7 5 11.6 3.3C13.6 1.6 17.4 2.6 17.3 5.6C17.2 7.6 15.2 9.6 13.6 10.6Z", k0 = [
  {
    id: "light",
    name: "Light",
    use: "lights, lamps",
    colour: "#ffc107",
    s: Da("M8.6 15.6A7 7 0 1 1 15.4 15.6V16.6Q15.4 17.6 14.4 17.6H9.6Q8.6 17.6 8.6 16.6Z") + ra(9.4, 19.2, 5.2, 2.6, 1.3),
    c: Da(zn(12, 9.6, 3.6, 180, 270))
  },
  {
    id: "plug",
    name: "Plug",
    use: "switches, sockets",
    colour: "#ffc107",
    s: ra(3, 3, 18, 18, 6),
    c: pn(ra(8.2, 8.8, 2.2, 6.4, 1.1)) + pn(ra(13.6, 8.8, 2.2, 6.4, 1.1))
  },
  {
    id: "thermostat",
    name: "Thermostat",
    use: "climate, heating",
    colour: "#ff5722",
    s: Na(12, 12, 9.6),
    c: Da(zn(12, 12, 6.2, 135, 405)) + Da(`M12 12L${Vi(12, 12, 3.4, 300).join(" ")}`)
  },
  {
    id: "temperature",
    name: "Temperature",
    use: "temperature sensors",
    colour: "#ff5722",
    s: ra(9.2, 2.4, 5.6, 14, 2.8) + Na(12, 17.4, 4.4),
    c: Da("M12 6.4V14")
  },
  {
    id: "humidity",
    name: "Humidity",
    use: "humidity, leaks, water",
    colour: "#2196f3",
    s: dn("M12 3.1C12 3.1 5.2 10.2 5.2 15A6.8 6.8 0 0 0 18.8 15C18.8 10.2 12 3.1 12 3.1Z", 1.2),
    c: Da(zn(12, 15, 3.6, 90, 180))
  },
  {
    id: "fan",
    name: "Fan",
    use: "fans, ventilation",
    colour: "#03a9f4",
    s: [0, 120, 240].map((r) => Da(x0, ` transform="rotate(${r} 12 12)"`)).join("") + Na(12, 12, 2.6),
    c: Na(12, 12, 3.6)
  },
  {
    id: "blinds",
    name: "Blinds",
    use: "covers, shades, shutters",
    colour: "#9c27b0",
    s: ra(2.5, 2.5, 19, 3, 1.5) + [7, 11, 15, 19].map((r) => ra(4, r, 16, 2.5, 1.25)).join(""),
    c: ""
  },
  {
    id: "lock",
    name: "Lock",
    use: "locks",
    colour: "#4caf50",
    s: Fs("M7.6 10.4V7.6A4.4 4.4 0 0 1 16.4 7.6V10.4") + ra(4, 10, 16, 11.6, 4.2),
    c: pn(Na(12, 14.9, 1.7)) + Da("M12 15.2V17.9", ' stroke-width="1.9"')
  },
  {
    id: "door",
    name: "Door",
    use: "doors, openings",
    colour: "#ff9800",
    s: ra(5, 2.4, 14, 19.2, 3.6),
    c: pn(Na(15.2, 12.4, 1.5))
  },
  {
    id: "window",
    name: "Window",
    use: "windows, openings",
    colour: "#ff9800",
    s: ra(3, 3, 18, 18, 4.4),
    c: Da("M12 3V21M3 12H21")
  },
  {
    id: "motion",
    name: "Motion",
    use: "motion, occupancy",
    colour: "#03a9f4",
    s: dn("M7.6 21.2V18.6A4.4 4.4 0 0 1 16.4 18.6V21.2Z", 1.2) + Fs(zn(12, 18.6, 8, 230, 310), 2.4) + Fs(zn(12, 18.6, 12.4, 240, 300), 2.4),
    c: ""
  },
  {
    id: "person",
    name: "Person",
    use: "people, presence",
    colour: "#03a9f4",
    s: Na(12, 7.2, 4.2) + dn("M4.6 20.6A7.4 6.6 0 0 1 19.4 20.6V20.8H4.6Z", 1.4),
    c: ""
  },
  {
    id: "camera",
    name: "Camera",
    use: "cameras, doorbells",
    colour: "#607d8b",
    s: ra(2.6, 5.4, 13.4, 8.6, 3.4) + dn("M17.8 8.2L21.4 6.4V13L17.8 11.2Z", 1.4) + ra(7.2, 14.6, 2.4, 4.2, 1.2) + ra(3.4, 18.6, 10, 2.6, 1.3),
    c: pn(Na(6.8, 9.7, 1.4))
  },
  {
    id: "speaker",
    name: "Speaker",
    use: "media players, music",
    colour: "#2196f3",
    s: ra(5, 2.4, 14, 19.2, 4.2),
    c: Na(12, 14.6, 3.6) + pn(Na(12, 7.4, 1.5))
  },
  {
    id: "tv",
    name: "TV",
    use: "TVs, displays",
    colour: "#2196f3",
    s: ra(2.4, 3.6, 19.2, 13.4, 3.4) + ra(7.6, 18.8, 8.8, 2.6, 1.3),
    c: Da(zn(18.2, 7.2, 2.4, 270, 360))
  },
  {
    id: "vacuum",
    name: "Vacuum",
    use: "robot vacuums",
    colour: "#4caf50",
    s: Na(12, 12, 9.6),
    c: Da("M5.6 8.6H18.4") + Na(12, 14.4, 2.4)
  },
  {
    id: "energy",
    name: "Energy",
    use: "power, energy",
    colour: "#ffc107",
    s: dn("M13.8 2.8L5.6 13.4H11.2L10.2 21.2L18.4 10.6H12.8Z", 1.6),
    c: ""
  },
  {
    id: "sun",
    name: "Sun",
    use: "brightness, solar, weather",
    colour: "#ffc107",
    s: Na(12, 12, 4.4) + y0(8, 7.4, 9.6),
    c: ""
  },
  {
    id: "alarm",
    name: "Alarm",
    use: "security, alarm panels",
    colour: "#607d8b",
    s: dn("M12 2.8L19.4 5.6V11C19.4 15.8 16.2 19.6 12 21.2C7.8 19.6 4.6 15.8 4.6 11V5.6Z", 1.4),
    c: Da("M8.6 11.8L11 14.2L15.4 9.6")
  },
  {
    id: "home",
    name: "Home",
    use: "home, areas",
    colour: "#03a9f4",
    s: dn("M3.6 10.6L12 3.4L20.4 10.6V18.8A2.6 2.6 0 0 1 17.8 21.4H6.2A2.6 2.6 0 0 1 3.6 18.8Z", 1.4),
    c: pn(ra(9.8, 14.2, 4.4, 10, 2.2))
  }
];
let M0 = 0;
function S0(r, n = 24, i = `hc${++M0}`) {
  const l = r.c ? `<defs><mask id="${i}" maskUnits="userSpaceOnUse" x="-2" y="-2" width="28" height="28"><rect x="-2" y="-2" width="28" height="28" fill="#fff"/><g fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${r.c.replace(/currentColor/g, "#fff")}</g></mask></defs>` : "";
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="${n}" height="${n}" aria-hidden="true">${l}<g fill="currentColor"${r.c ? ` mask="url(#${i})"` : ""}>${r.s}</g>${r.t ? `<g fill="currentColor">${r.t}</g>` : ""}</svg>`;
}
const ao = {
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
}, Pi = (r) => r < 0 ? 0 : r > 1 ? 1 : r, jc = (r) => {
  const n = String(r || "#000000").trim().replace("#", ""), i = n.length === 3 ? n.split("").map((l) => l + l).join("") : n;
  return [0, 2, 4].map((l) => parseInt(i.slice(l, l + 2), 16) || 0);
}, _0 = (r) => "#" + r.map((n) => Math.round(Math.max(0, Math.min(255, n))).toString(16).padStart(2, "0")).join(""), $p = {}, to = (r, n, i) => {
  const l = r + n + i;
  return $p[l] || ($p[l] = _0(jc(r).map((u, b) => u + (jc(n)[b] - u) * i)));
}, Up = {}, gc = (r) => Up[r] || (Up[r] = jc(r));
function ru(r, n) {
  const i = String(r || "");
  return (i === "sunny" || i === "clear-night" ? "clear" : i === "partlycloudy" ? "partly" : i === "fog" ? "fog" : i === "lightning" || i === "lightning-rainy" ? "storm" : i === "snowy" || i === "snowy-rainy" ? "snow" : i === "rainy" || i === "pouring" || i === "hail" ? "rain" : "cloudy") + "/" + (i === "clear-night" || n ? "night" : "day");
}
function C0(r) {
  const n = { clear: [r.skyClearDay, r.skyClearNight], cloudy: [r.skyCloudyDay, r.skyCloudyNight], rain: [r.skyRainDay, r.skyRainNight], snow: [r.skySnowDay, r.skySnowNight], fog: [r.skyFogDay, r.skyFogNight] };
  return n.partly = [to(n.clear[0], n.cloudy[0], 0.12), to(n.clear[1], n.cloudy[1], 0.12)], n.storm = [to(n.rain[0], "#000000", 0.22), to(n.rain[1], "#000000", 0.22)], n;
}
const zc = [[61, 29, 4.4], [73, 16, 2.9], [79, 57, 3.3], [21, 77, 2.5], [13, 20, 2.3]], Gc = [[29.35, 60.65], [43.04, 60.65], [56.74, 60.65]], $c = [[30, 64], [44, 61], [58, 64], [37, 74], [51, 74]];
function A0(r, n = ao) {
  const i = { ...ao, ...n }, l = C0(i), u = String(r).split("/"), b = l[u[0]] ? u[0] : "clear", m = u[1] === "night", w = l[b][m ? 1 : 0], T = {
    night: m,
    clearness: b === "clear" ? 1 : b === "partly" ? 0.7 : 0.25,
    sky: w,
    skyStops: [w],
    skyT: 0,
    sun: { x: 45, y: m ? 134 : 45, r: 33.26, o: 0 },
    moon: { x: 45, y: m ? 45 : 134, d: 64, o: 0 },
    cloud: { x: 134, y: 52.83, w: 58.7, o: 0, f: m ? 1 : 0 },
    stars: zc.map(() => ({ o: 0 })),
    rain: Gc.map(() => ({ o: 0, dy: -16 })),
    snow: $c.map(() => ({ o: 0, dy: -16 })),
    bolt: { o: 0, dy: -10 }
  }, E = (S) => zc.map(() => ({ o: S }));
  return b === "clear" ? m ? (T.moon.o = 1, T.stars = E(1)) : T.sun.o = 1 : b === "partly" ? (T.cloud = { x: 52.83, y: 52.83, w: 58.7, o: 1, f: m ? 1 : 0 }, m ? (T.moon = { x: 34, y: 33, d: 48, o: 1 }, T.stars = E(0.7)) : T.sun = { x: 35.22, y: 33.26, r: 23.48, o: 1 }) : b === "cloudy" || b === "fog" ? (T.cloud = { x: 45, y: 42.99, w: 66.52, o: 1, f: m ? 1 : 0 }, m ? T.moon = { x: 40, y: 36, d: 40, o: 0 } : T.sun = { x: 40, y: 36, r: 20, o: 0 }) : (T.cloud = { x: 45, y: 33.26, w: 58.7, o: 1, f: 1 }, m ? T.moon = { x: 38, y: 28, d: 36, o: 0 } : T.sun = { x: 38, y: 28, r: 18, o: 0 }, b === "snow" ? T.snow = $c.map(() => ({ o: 1, dy: 0 })) : T.rain = Gc.map((S, D) => ({ o: b === "storm" && D === 1 ? 0 : 1, dy: 0 })), b === "storm" && (T.bolt = { o: 1, dy: 0 })), T;
}
const L0 = [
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
], hn = (r, n) => (L0[(n & 7) * 8 + (r & 7)] + 0.5) / 64, T0 = 0, nu = 1, iu = 2, su = 3, lu = 4, Ro = 5, zs = 6, Zn = 7, cu = 8, Yp = (r, n) => n <= 0.6665 && ((r - 0.5) * (r - 0.5) + (n - 0.2877) * (n - 0.2877) <= 0.0824 || (r - 0.25) * (r - 0.25) + (n - 0.416) * (n - 0.416) <= 0.0625 || (r - 0.791) * (r - 0.791) + (n - 0.458) * (n - 0.458) <= 0.0437 || r >= 0.25 && r <= 0.791 && n >= 0.416), D0 = ["...##", "..##.", ".##..", "#####", "..##.", ".##..", ".#..."], E0 = [[7, 0], [0, 13], [5, 13], [2, 24], [11, 9], [6, 9], [9, 0]].map((r) => [r[0] * 13 / 11, r[1] * 28 / 24]), B0 = (r, n, i) => {
  let l = !1;
  for (let u = 0, b = r.length - 1; u < r.length; b = u++) {
    const m = r[u], w = r[b];
    m[1] > i != w[1] > i && n < (w[0] - m[0]) * (i - m[1]) / (w[1] - m[1]) + m[0] && (l = !l);
  }
  return l;
};
function P0(r, { size: n = 90, px: i = 2, oneBit: l = !1, colors: u = ao, ink: b = "#26221e", paper: m = "#fbf9f6", clock: w = 0, idle: T = !1 } = {}) {
  const E = { ...ao, ...u }, S = Math.sin, D = Math.PI * 2, N = Math.max(6, Math.round(n / i)), M = N / 90, Y = T ? Math.floor(w / 100) * 100 : 0, X = T ? S(D * Y / 3600) : 0, j = T ? 1.8 * S(D * Y / 6400) : 0, H = T ? 0.9 * S(D * Y / 4100) : 0, et = T ? 0.8 * S(D * Y / 5200) : 0, rt = Y / 3400 % 1, ut = T && r.bolt.o > 0.5 && (rt < 0.04 || rt > 0.08 && rt < 0.11), tt = new Array(N * N), V = new Uint8Array(N * N), z = (K, it, ct, vt, O) => {
    ct == null || K < 0 || it < 0 || K >= N || it >= N || (vt >= 1 || vt > hn(K + 5, it + 3)) && (tt[it * N + K] = ct, V[it * N + K] = O);
  }, nt = (K, it, ct, vt) => {
    for (let O = Math.max(0, Math.floor(it - ct) - 1); O <= Math.min(N - 1, it + ct + 1); O++) for (let st = Math.max(0, Math.floor(K - ct) - 1); st <= Math.min(N - 1, K + ct + 1); st++) vt(st, O, st + 0.5 - K, O + 0.5 - it);
  }, mt = r.skyStops || [r.sky], Lt = r.skyT || 0;
  for (let K = 0; K < N; K++) {
    const it = r.night ? Pi(1 - (K + 0.5) / (N * 0.7)) * 0.85 : Pi(((K + 0.5) / N - 0.35) / 0.65) * 0.85;
    for (let ct = 0; ct < N; ct++) {
      let vt = mt[0];
      if (mt.length > 1) {
        const O = Lt * (mt.length - 1), st = Math.min(mt.length - 2, Math.floor(O));
        vt = O - st > hn(ct, K) ? mt[st + 1] : mt[st];
      }
      it > hn(ct + 2, K + 5) && (vt = r.night ? to(vt, "#000000", 0.28) : to(vt, "#ffffff", 0.2)), tt[K * N + ct] = ut ? to(vt, "#ffffff", 0.25) : vt;
    }
  }
  if (r.sun.o > 0.01) {
    const K = r.sun.x * M, it = r.sun.y * M, ct = Math.max(1, r.sun.r * M);
    if (T) {
      const vt = ct * (1.45 + 0.06 * X), O = to(E.sun, "#ffffff", 0.55);
      if (nt(K, it, vt, (st, pt, yt, Mt) => {
        const Ut = Math.sqrt(yt * yt + Mt * Mt);
        Ut > ct && Ut < vt && z(st, pt, O, 0.26 * (1 - (Ut - ct) / (vt - ct)) * r.sun.o, T0);
      }), r.sun.o > 0.5) {
        const st = Math.floor(Y / 500) % 2, pt = Math.max(1, ct * 0.22);
        for (let yt = 0; yt < 8; yt++) if (yt % 2 === st) for (let Mt = ct + 1.5; Mt < ct + 1.5 + pt; Mt += 0.7) z(Math.floor(K + Math.cos(yt * Math.PI / 4) * Mt), Math.floor(it + Math.sin(yt * Math.PI / 4) * Mt), E.sun, r.sun.o, cu);
      }
    }
    nt(K, it, ct, (vt, O, st, pt) => {
      if (st * st + pt * pt > ct * ct) return;
      const yt = ((st * 0.643 + pt * 0.766) / ct + 1) / 2;
      z(vt, O, Pi((yt - 0.62) / 0.38) > hn(vt, O) ? E.sunEdge : E.sun, r.sun.o, nu);
    });
  }
  if (zc.forEach((K, it) => {
    const ct = r.stars[it].o;
    if (ct < 0.01) return;
    const vt = Math.floor(K[0] * M), O = Math.floor(K[1] * M), st = T ? (Math.floor(Y / 300) + it * 3) % 6 : 0;
    if (st === 5) return;
    const pt = Math.round(K[2] * M * (st === 4 ? 0.3 : st < 2 ? 1 : 0.6));
    z(vt, O, E.star, ct, Zn);
    for (let yt = 1; yt <= pt; yt++) {
      const Mt = yt === pt && pt > 1 ? to(E.star, r.sky, 0.5) : E.star;
      z(vt - yt, O, Mt, ct, Zn), z(vt + yt, O, Mt, ct, Zn), z(vt, O - yt, Mt, ct, Zn), z(vt, O + yt, Mt, ct, Zn);
    }
  }), r.moon.o > 0.01) {
    const K = Math.max(1.5, r.moon.d * M * 0.37), it = r.moon.x * M, ct = r.moon.y * M + (T && et > 0.4 ? -1 : 0), vt = it + 0.547 * K, O = ct - 0.503 * K, st = 0.82 * K, pt = to(E.moon, "#ffffff", 0.6);
    nt(it, ct, K, (yt, Mt, Ut, Jt) => {
      if (Ut * Ut + Jt * Jt > K * K) return;
      const Me = yt + 0.5 - vt, ht = Mt + 0.5 - O;
      Me * Me + ht * ht <= st * st || z(yt, Mt, Pi((Jt + K) / (2 * K) * 1.1 - 0.1) > hn(yt, Mt) ? E.moon : pt, r.moon.o, iu);
    });
  }
  const dt = Math.max(2, Math.round(15.65 * M)), U = Math.max(1, Math.round(5.87 * M * 0.5));
  Gc.forEach((K, it) => {
    const ct = r.rain[it];
    let vt = ct.dy, O = ct.o;
    if (O < 0.01) return;
    if (T) {
      const yt = (Y / 950 + it / 3) % 1;
      vt += -5 + yt * 14, O *= yt < 0.18 ? yt / 0.18 : yt > 0.72 ? (1 - yt) / 0.28 : 1;
    }
    const st = (K[0] + 3 + j) * M, pt = (K[1] + vt) * M;
    for (let yt = 0; yt < dt; yt++) for (let Mt = 0; Mt < U; Mt++) z(Math.floor(st - 0.208 * yt) + Mt, Math.floor(pt) + yt, E.rain, O, lu);
  });
  const It = Math.max(0, Math.round(7.34 * M / 2.6));
  if ($c.forEach((K, it) => {
    const ct = r.snow[it];
    let vt = ct.dy, O = 0, st = ct.o;
    if (st < 0.01) return;
    if (T) {
      const Mt = (Y / 3200 + it / 5) % 1;
      vt += -6 + Mt * 14, O = 1.5 * S(D * (Mt * 1.5 + it / 5)), st *= Mt < 0.2 ? Mt / 0.2 : Mt > 0.75 ? (1 - Mt) / 0.25 : 1;
    }
    const pt = Math.floor((K[0] + 3.67 + O + j) * M), yt = Math.floor((K[1] + 3.67 + vt) * M);
    z(pt, yt, E.snow, st, Ro);
    for (let Mt = 1; Mt <= It; Mt++)
      z(pt - Mt, yt, E.snow, st, Ro), z(pt + Mt, yt, E.snow, st, Ro), z(pt, yt - Mt, E.snow, st, Ro), z(pt, yt + Mt, E.snow, st, Ro), It > 1 && Mt < It && (z(pt - Mt, yt - Mt, E.snow, st, Ro), z(pt + Mt, yt - Mt, E.snow, st, Ro), z(pt - Mt, yt + Mt, E.snow, st, Ro), z(pt + Mt, yt + Mt, E.snow, st, Ro));
  }), r.bolt.o > 0.01)
    if (N >= 30) {
      const K = 39 + j, it = 50 + r.bolt.dy;
      for (let ct = Math.floor(it * M); ct <= (it + 28) * M; ct++) for (let vt = Math.floor(K * M); vt <= (K + 13) * M; vt++)
        B0(E0, (vt + 0.5) / M - K, (ct + 0.5) / M - it) && z(vt, ct, E.sun, r.bolt.o, zs);
    } else {
      const K = N / 18, it = 7, ct = 10 + Math.round(r.bolt.dy * 0.2);
      D0.forEach((vt, O) => vt.split("").forEach((st, pt) => {
        if (st !== "#") return;
        const yt = Math.floor((it + pt) * K), Mt = Math.floor((ct + O) * K);
        for (let Ut = Mt; Ut < Math.max(Mt + 1, Math.floor((ct + O + 1) * K)); Ut++) for (let Jt = yt; Jt < Math.max(yt + 1, Math.floor((it + pt + 1) * K)); Jt++) z(Jt, Ut, E.sun, r.bolt.o, zs);
      }));
    }
  if (r.cloud.o > 0.01) {
    const K = Math.max(3, r.cloud.w * M), it = K * 0.6665, ct = (r.cloud.x + j) * M - K / 2, vt = (r.cloud.y + H) * M - it / 2, O = to(E.cloudDay, E.cloudNight, Math.round(r.cloud.f * 4) / 4), st = to(O, "#000000", 0.16);
    for (let pt = Math.max(0, Math.floor(vt) - 1); pt <= Math.min(N - 1, vt + it + 1); pt++) for (let yt = Math.max(0, Math.floor(ct) - 1); yt <= Math.min(N - 1, ct + K + 1); yt++) {
      const Mt = (yt + 0.5 - ct) / K, Ut = (pt + 0.5 - vt) / K;
      Yp(Mt, Ut) && z(yt, pt, !Yp(Mt, Ut + 1 / K) || Pi((Ut - 0.42) / 0.25) * 0.8 > hn(yt, pt) ? st : O, r.cloud.o, su);
    }
  }
  return R0(tt, V, N, N, { oneBit: l, ink: b, paper: m, snowInk: !r.night });
}
function R0(r, n, i, l, { oneBit: u, ink: b, paper: m, snowInk: w }) {
  const T = new Uint8ClampedArray(i * l * 4), E = gc(b), S = gc(m);
  for (let D = 0; D < l; D++) for (let N = 0; N < i; N++) {
    const M = D * i + N, Y = n[M];
    if (r[M] == null) continue;
    let X = gc(r[M]);
    if (u) {
      let j;
      Y === lu || Y === cu ? j = !0 : Y === Ro ? j = w : Y === Zn || Y === zs ? j = !1 : j = Math.round((0.2126 * X[0] + 0.7152 * X[1] + 0.0722 * X[2]) / 255 * 4) / 4 <= hn(N, D), (Y === nu || Y === iu || Y === su || Y === zs) && (N > 0 && n[M - 1] !== Y || N < i - 1 && n[M + 1] !== Y || D > 0 && n[M - i] !== Y || D < l - 1 && n[M + i] !== Y) && (j = !0), X = j ? E : S;
    }
    T[M * 4] = X[0], T[M * 4 + 1] = X[1], T[M * 4 + 2] = X[2], T[M * 4 + 3] = 255;
  }
  return { w: i, h: l, data: T };
}
const rr = (r) => r < 0 ? 0 : r > 1 ? 1 : r, Uc = (r) => {
  const n = String(r || "#000000").trim().replace("#", ""), i = n.length === 3 ? n.split("").map((l) => l + l).join("") : n;
  return [0, 2, 4].map((l) => parseInt(i.slice(l, l + 2), 16) || 0);
}, H0 = (r) => "#" + r.map((n) => Math.round(Math.max(0, Math.min(255, n))).toString(16).padStart(2, "0")).join(""), Zp = {}, eo = (r, n, i) => {
  const l = r + n + i;
  return Zp[l] || (Zp[l] = H0(Uc(r).map((u, b) => u + (Uc(n)[b] - u) * i)));
}, Kp = {}, qs = (r) => Kp[r] || (Kp[r] = Uc(r));
function O0(r) {
  const n = { clear: [r.skyClearDay, r.skyClearNight], cloudy: [r.skyCloudyDay, r.skyCloudyNight], rain: [r.skyRainDay, r.skyRainNight], snow: [r.skySnowDay, r.skySnowNight], fog: [r.skyFogDay, r.skyFogNight] };
  return n.partly = [eo(n.clear[0], n.cloudy[0], 0.12), eo(n.clear[1], n.cloudy[1], 0.12)], n.storm = [eo(n.rain[0], "#000000", 0.22), eo(n.rain[1], "#000000", 0.22)], n;
}
const N0 = [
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
], ar = (r, n) => (N0[(n & 7) * 8 + (r & 7)] + 0.5) / 64, du = 1, pu = 2, hu = 3, uu = 4, Kn = 5, Gs = 6, Yc = 7, fu = 8, Xp = (r, n) => n <= 0.6665 && ((r - 0.5) * (r - 0.5) + (n - 0.2877) * (n - 0.2877) <= 0.0824 || (r - 0.25) * (r - 0.25) + (n - 0.416) * (n - 0.416) <= 0.0625 || (r - 0.791) * (r - 0.791) + (n - 0.458) * (n - 0.458) <= 0.0437 || r >= 0.25 && r <= 0.791 && n >= 0.416), I0 = (r, n, i) => {
  let l = !1;
  for (let u = 0, b = r.length - 1; u < r.length; b = u++) {
    const m = r[u], w = r[b];
    m[1] > i != w[1] > i && n < (w[0] - m[0]) * (i - m[1]) / (w[1] - m[1]) + m[0] && (l = !l);
  }
  return l;
};
function F0(r, n, i, l, { oneBit: u, ink: b, paper: m, snowInk: w }) {
  const T = new Uint8ClampedArray(i * l * 4), E = qs(b), S = qs(m);
  for (let D = 0; D < l; D++) for (let N = 0; N < i; N++) {
    const M = D * i + N, Y = n[M];
    if (r[M] == null) continue;
    let X = qs(r[M]);
    if (u) {
      let j;
      Y === uu || Y === fu ? j = !0 : Y === Kn ? j = w : Y === Yc || Y === Gs ? j = !1 : j = Math.round((0.2126 * X[0] + 0.7152 * X[1] + 0.0722 * X[2]) / 255 * 4) / 4 <= ar(N, D), (Y === du || Y === pu || Y === hu || Y === Gs) && (N > 0 && n[M - 1] !== Y || N < i - 1 && n[M + 1] !== Y || D > 0 && n[M - i] !== Y || D < l - 1 && n[M + i] !== Y) && (j = !0), X = j ? E : S;
    }
    T[M * 4] = X[0], T[M * 4 + 1] = X[1], T[M * 4 + 2] = X[2], T[M * 4 + 3] = 255;
  }
  return { w: i, h: l, data: T };
}
const q0 = { clear: 0, partly: 0.35, cloudy: 0.85, fog: 0.9, rain: 1, storm: 1, snow: 0.9 }, W0 = (r) => ru(r, !1).split("/")[0], bc = (r) => () => {
  r |= 0, r = r + 1831565813 | 0;
  let n = Math.imul(r ^ r >>> 15, 1 | r);
  return n = n + Math.imul(n ^ n >>> 7, 61 | n) ^ n, ((n ^ n >>> 14) >>> 0) / 4294967296;
}, V0 = "M41.0875 21.224C40.4398 17.9648 38.6815 15.0313 36.1125 12.9237C33.5435 10.816 30.3229 9.66488 27 9.66651C21.4608 9.66651 16.65 12.8098 14.2542 17.3907C11.4355 17.6995 8.83007 19.0382 6.93769 21.1499C5.0453 23.2616 3.99919 25.9976 4 28.8332C4 31.8832 5.2116 34.8082 7.36827 36.9649C9.52494 39.1216 12.45 40.3332 15.5 40.3332H40.4167C41.6752 40.3332 42.9213 40.0853 44.084 39.6037C45.2468 39.1221 46.3032 38.4162 47.1931 37.5263C48.083 36.6364 48.7889 35.5799 49.2705 34.4172C49.7521 33.2545 50 32.0083 50 30.7498C50 25.6898 46.0708 21.5882 41.0875 21.224Z", j0 = "M21.0459 6.11182C19.2847 8.44583 18.2402 11.3513 18.2402 14.5005C18.2405 22.199 24.4811 28.4398 32.1797 28.4399C34.9446 28.4399 37.5211 27.634 39.6885 26.2456C38.1734 34.0818 31.2788 40.0005 23 40.0005C13.6113 40.0005 6.00026 32.3891 6 23.0005C6 14.2725 12.5775 7.08102 21.0459 6.11182Z", z0 = "M0 -1L0.2687 -0.2687L1 0L0.2687 0.2687L0 1L-0.2687 0.2687L-1 0L-0.2687 -0.2687Z", G0 = "M7 0L0 13L5 13L2 24L11 9L6 9L9 0Z", $0 = [[7, 0], [0, 13], [5, 13], [2, 24], [11, 9], [6, 9], [9, 0]], U0 = [".##", "##.", ".#.", "#.."];
function mu(r, { width: n, height: i, colors: l, wave: u = 0.38, soft: b = 6, glow: m = 0.6, columns: w = 6 }) {
  const T = { ...ao, dawn: "#e5a77e", ...l }, E = O0(T), S = n, D = i, N = S / w, M = N / 2, Y = Math.PI * 2, X = r.length ? r : [{ cond: "cloudy", night: !1 }], j = [...Array(w * 2)].map((ut, tt) => {
    const V = X[Math.min(tt, X.length - 1)], z = W0(V.cond), nt = tt % 2 === 1;
    return { cond: V.cond, k: z, night: nt, sky: E[z][nt ? 1 : 0], cover: q0[z] };
  }), H = (ut) => D * (0.5 - u * Math.cos(Y * (ut / N - 0.25)));
  return { C: T, S: j, W: S, H: D, cw: N, sw: M, TAU: Y, yb: H, side: (ut, tt, V) => {
    const z = (ut ? H(tt) - V : V - H(tt)) / Math.max(3, b * 1.4) + 0.5;
    return z <= 0 ? 0 : z >= 1 ? 1 : z;
  }, glowAt: (ut) => {
    const tt = ((ut / N - 0.25) % 1 + 1) % 1, V = Math.max(0, Math.min(w - 1, Math.round(ut / N - 0.25))), z = Math.max(0, Math.min(w - 1, Math.round(ut / N - 0.75))), nt = 1 - (j[2 * V].cover + j[2 * z + 1].cover) / 2, mt = Math.sin(Math.PI * Math.min(1, Math.max(0, H(ut) / D)));
    return { c: tt < 0.5 ? T.dusk : T.dawn, a: m * (0.2 + 0.8 * nt) * mt * mt };
  }, soft: b, tw: N * 0.3, sy: D / 90 };
}
function gu(r, { clock: n = 0, ambient: i = !1, seed: l = 1 }) {
  const { S: u, sw: b, side: m, C: w, TAU: T, sy: E, H: S } = r, D = n, N = { stars: [], suns: [], moons: [], clouds: [], drops: [], flakes: [], fogs: [], bolts: [] };
  u.forEach((X, j) => {
    const H = bc(l * 977 + j * 131 + 7), et = (j + 0.5) * b, rt = X.night ? { clear: 9, partly: 5, cloudy: 2, fog: 0, rain: 0, storm: 0, snow: 1 }[X.k] : 0;
    for (let ut = 0; ut < rt; ut++) {
      const tt = et + (H() - 0.5) * b * 1.6, V = (6 + H() * 76) * E, z = H() < 0.35, nt = 1.8 + H() * 1.6, mt = m(!0, tt, V) * (z ? 0.95 : 0.7) * (i ? 0.6 + 0.4 * Math.sin(T * D / 2600 + ut * 1.7 + j) : 1);
      mt >= 0.03 && N.stars.push({ x: tt, y: V, big: z, size: nt, o: mt });
    }
    if (!X.night && (X.k === "clear" || X.k === "partly")) {
      const ut = et + (H() - 0.5) * b * 0.3, tt = Math.min(15, b * 0.29);
      N.suns.push({ x: ut, y: 32 * E, rad: tt, halo: tt * 2.8 * (i ? 1 + 0.07 * Math.sin(T * D / 3600 + j) : 1) });
    }
    if (X.night && (X.k === "clear" || X.k === "partly")) {
      const ut = Math.min(0.78, b * 0.55 / 34), tt = et - 23 * ut + (H() - 0.5) * b * 0.2;
      N.moons.push({ x: tt + 23 * ut, y: (4 + (i ? 0.8 * Math.sin(T * D / 5200 + j) : 0)) * E + 23 * ut, d: 46 * ut });
    }
  });
  const M = Math.max(56, Math.min(100, S * 0.45)), Y = Math.max(1, b / (M * 2.4));
  return u.forEach((X, j) => {
    const H = { clear: 0, partly: 1, cloudy: 3, fog: 0, rain: 3, storm: 3, snow: 2 }[X.k];
    if (!H) return;
    const et = X.k === "partly" ? 1 : Math.round(H * Y), rt = bc(l * 577 + j * 71 + 3), ut = (j + 0.5) * b, tt = X.k === "rain" || X.k === "storm" || X.night ? w.cloudNight : w.cloudDay, V = X.night ? 0.82 : X.k === "storm" ? 0.75 : 1;
    for (let z = 0; z < et; z++) {
      const nt = M / 46 * (X.k === "partly" ? 1 : 0.8 + rt() * 0.4), mt = ut + (X.k === "partly" ? b * 0.12 : ((z + 0.5) / et - 0.5) * b * 0.95 + (rt() - 0.5) * b * 0.5 / et), Lt = (X.k === "partly" ? 40 : 6 + rt() * 26) * E, dt = i ? 2.5 * Math.sin(T * D / 9e3 + j * 1.3 + z * 2.1) : 0, U = i ? 0.9 * Math.sin(T * D / 6100 + j + z) : 0;
      N.clouds.push({ x: mt - 23 * nt + dt, y: Lt - 15.33 * nt + U, w: 46 * nt, h: 30.66 * nt, fill: tt, o: V * (et > 1 && z === 0 ? 0.85 : 1) });
    }
  }), u.forEach((X, j) => {
    const H = bc(l * 313 + j * 29 + 11), et = (j + 0.5) * b, rt = X.cond === "pouring" ? 16 : X.cond === "rainy" || X.cond === "hail" ? 9 : X.cond === "lightning-rainy" ? 12 : X.cond === "snowy-rainy" ? 5 : 0;
    for (let tt = 0; tt < rt; tt++) {
      let V = et + (H() - 0.5) * b * 1.05, z = 44 + H() * 36, nt = 1;
      if (i) {
        const Lt = ((z - 44 + D * 0.04) % 36 + 36) % 36;
        V -= 0.21 * (Lt - (z - 44)), z = 44 + Lt, nt = Math.min(1, Lt / 6, (36 - Lt) / 6);
      }
      z *= E;
      const mt = m(X.night, V, z) * nt;
      mt >= 0.05 && N.drops.push({ x: V, y: z, o: mt });
    }
    const ut = X.cond === "snowy" ? 11 : X.cond === "snowy-rainy" ? 6 : 0;
    for (let tt = 0; tt < ut; tt++) {
      let V = et + (H() - 0.5) * b * 1.05, z = 40 + H() * 44, nt = 1;
      if (i) {
        const Lt = ((z - 40 + D * 9e-3) % 44 + 44) % 44;
        z = 40 + Lt, V += 1.6 * Math.sin(T * D / 2800 + tt * 1.9 + j), nt = Math.min(1, Lt / 6, (44 - Lt) / 6);
      }
      z *= E;
      const mt = m(X.night, V, z) * nt;
      mt >= 0.05 && N.flakes.push({ x: V, y: z, o: mt });
    }
    if (X.k === "fog") {
      const tt = X.night ? "#c8ccd6" : "#ffffff", V = X.night ? 0.28 : 0.62, z = i ? 4 * Math.sin(T * D / 8e3 + j) : 0;
      for (let nt = 0; nt < 4; nt++) N.fogs.push({ x: et - b * 0.75 + nt % 2 * b * 0.18 + (nt % 2 ? z : -z), y: (30 + nt * 13) * E, w: b * 1.3, c: tt, a: V });
    }
    if (X.k === "storm") {
      const tt = (D / 3400 + j * 0.37) % 1;
      N.bolts.push({ x: et + (H() - 0.5) * b * 0.3 - 5, y: 36 * E, o: i && !(tt < 0.05 || tt > 0.09 && tt < 0.12) ? 0.8 : 1 });
    }
  }), N;
}
function Y0(r, n, i, l, u, b, m, w) {
  const { S: T, C: E, cw: S, yb: D, glowAt: N, soft: M, tw: Y, sy: X } = r, j = new Array(i * l), H = new Uint8Array(i * l), et = new Uint8Array(i * l), rt = (K, it, ct, vt, O) => {
    ct == null || K < 0 || it < 0 || K >= i || it >= l || (vt >= 1 || vt > ar(K + 5, it + 3)) && (j[it * i + K] = ct, H[it * i + K] = O);
  }, ut = (K, it, ct, vt) => {
    for (let O = Math.max(0, Math.floor(it - ct) - 1); O <= Math.min(l - 1, it + ct + 1); O++) for (let st = Math.max(0, Math.floor(K - ct) - 1); st <= Math.min(i - 1, K + ct + 1); st++) vt(st, O, st + 0.5 - K, O + 0.5 - it);
  }, tt = (K, it, ct) => {
    for (let O = 0; O < K.length - 1; O++) {
      const st = (O + it) * S;
      if (ct < st - Y / 2) return [K[O], K[O], 0];
      if (ct <= st + Y / 2) return [K[O], K[O + 1], (ct - st + Y / 2) / Y];
    }
    const vt = K[K.length - 1];
    return [vt, vt, 0];
  }, V = T.filter((K) => !K.night).map((K) => K.sky), z = T.filter((K) => K.night).map((K) => K.sky), nt = M / b, mt = 16 * X / b;
  for (let K = 0; K < i; K++) {
    const it = (K + 0.5) * u, ct = D(it) / b, vt = tt(V, 0.75, it), O = tt(z, 1.25, it), st = N(it);
    for (let pt = 0; pt < l; pt++) {
      const yt = ar(K, pt), Mt = pt + 0.5 - ct, Ut = (nt > 0.01 ? rr(0.5 + Mt / nt) : Mt > 0 ? 1 : 0) > yt;
      let Jt = Ut ? vt[2] > yt ? vt[1] : vt[0] : O[2] > yt ? O[1] : O[0];
      (Ut ? rr(((pt + 0.5) / l - 0.45) / 0.55) * 0.7 : rr(1 - (pt + 0.5) / (l * 0.55)) * 0.7) > ar(K + 2, pt + 5) && (Jt = Ut ? eo(Jt, "#ffffff", 0.18) : eo(Jt, "#000000", 0.25)), Ut && Mt >= 0 && Mt < mt && st.a * 1.3 * (1 - Mt / mt) > ar(K + 6, pt + 1) && (Jt = st.c), j[pt * i + K] = Jt, et[pt * i + K] = Ut ? 0 : 1;
    }
  }
  const Lt = eo(E.sun, "#ffffff", 0.55), dt = eo(E.moon, "#ffffff", 0.6);
  n.stars.forEach((K) => {
    const it = Math.floor(K.x / u), ct = Math.floor(K.y / b);
    if (it < 0 || ct < 0 || it >= i || ct >= l || !et[ct * i + it] || K.o < 0.15) return;
    const vt = K.o > 0.45 ? E.star : eo(E.star, j[ct * i + it], 0.5), O = K.big && K.o > 0.6 ? Math.floor(K.size / u) : 0;
    rt(it, ct, vt, 1, Yc);
    for (let st = 1; st <= O; st++) [[it - st, ct], [it + st, ct], [it, ct - st], [it, ct + st]].forEach((pt) => {
      pt[0] >= 0 && pt[1] >= 0 && pt[0] < i && pt[1] < l && et[pt[1] * i + pt[0]] && rt(pt[0], pt[1], vt, 1, Yc);
    });
  }), n.suns.forEach((K) => {
    const it = Math.max(1.5, K.rad / u), ct = K.x / u, vt = K.y / b, O = K.halo / u * 0.85;
    if (ut(ct, vt, O, (st, pt, yt, Mt) => {
      const Ut = Math.sqrt(yt * yt + Mt * Mt);
      Ut > it && Ut < O && !et[pt * i + st] && rt(st, pt, Lt, 0.3 * (1 - (Ut - it) / (O - it)), 0);
    }), w) {
      const st = Math.floor(m / 500) % 2, pt = Math.max(1, it * 0.3);
      for (let yt = 0; yt < 8; yt++) if (yt % 2 === st) for (let Mt = it + 1.2; Mt < it + 1.2 + pt; Mt += 0.7) rt(Math.floor(ct + Math.cos(yt * Math.PI / 4) * Mt), Math.floor(vt + Math.sin(yt * Math.PI / 4) * Mt), E.sun, 1, fu);
    }
    ut(ct, vt, it, (st, pt, yt, Mt) => {
      yt * yt + Mt * Mt <= it * it && rt(st, pt, rr(((Mt / it + 1) / 2 - 0.6) / 0.4) > ar(st, pt) ? E.sunEdge : E.sun, 1, du);
    });
  }), n.moons.forEach((K) => {
    const it = Math.max(1.5, K.d * 0.37 / u), ct = K.x / u, vt = K.y / b, O = ct + 0.547 * it, st = vt - 0.503 * it, pt = 0.82 * it;
    ut(ct, vt, it, (yt, Mt, Ut, Jt) => {
      if (Ut * Ut + Jt * Jt > it * it) return;
      const Me = yt + 0.5 - O, ht = Mt + 0.5 - st;
      Me * Me + ht * ht > pt * pt && rt(yt, Mt, rr((Jt + it) / (2 * it) * 1.1 - 0.1) > ar(yt, Mt) ? E.moon : dt, 1, pu);
    });
  }), n.clouds.forEach((K) => {
    const it = Math.max(3, K.w / u), ct = it * 0.6665, vt = K.x / u, O = K.y / b, st = eo(K.fill, "#000000", 0.16);
    for (let pt = Math.max(0, Math.floor(O) - 1); pt <= Math.min(l - 1, O + ct + 1); pt++) for (let yt = Math.max(0, Math.floor(vt) - 1); yt <= Math.min(i - 1, vt + it + 1); yt++) {
      const Mt = (yt + 0.5 - vt) / it, Ut = (pt + 0.5 - O) / it;
      Xp(Mt, Ut) && rt(yt, pt, !Xp(Mt, Ut + 1 / it) || rr((Ut - 0.42) / 0.25) * 0.8 > ar(yt, pt) ? st : K.fill, K.o, hu);
    }
  }), n.fogs.forEach((K) => {
    const it = Math.floor(K.y / b), ct = Math.max(it, Math.floor((K.y + 6 * X) / b) - 1), vt = Math.floor(K.x / u), O = Math.floor((K.x + K.w) / u);
    for (let st = it; st <= ct; st++) for (let pt = vt; pt <= O; pt++) {
      const yt = (pt - vt) / Math.max(1, O - vt);
      rt(pt, st, K.c, K.a * (yt < 0.25 ? yt / 0.25 : yt > 0.75 ? (1 - yt) / 0.25 : 1), 0);
    }
  });
  const U = Math.max(2, Math.round(9 / b));
  n.drops.forEach((K) => {
    const it = K.x / u, ct = Math.floor(K.y / b);
    for (let vt = 0; vt < U; vt++) rt(Math.floor(it - 0.208 * vt * b / u), ct + vt, E.rain, K.o, uu);
  });
  const It = Math.max(0, Math.round(4.4 / u / 2.6));
  return n.flakes.forEach((K) => {
    const it = Math.floor(K.x / u), ct = Math.floor(K.y / b);
    rt(it, ct, E.snow, K.o, Kn);
    for (let vt = 1; vt <= It; vt++)
      rt(it - vt, ct, E.snow, K.o, Kn), rt(it + vt, ct, E.snow, K.o, Kn), rt(it, ct - vt, E.snow, K.o, Kn), rt(it, ct + vt, E.snow, K.o, Kn);
  }), n.bolts.forEach((K) => {
    if (u <= 3.5)
      for (let it = Math.floor(K.y / b); it <= (K.y + 24) / b; it++) for (let ct = Math.floor(K.x / u); ct <= (K.x + 11) / u; ct++)
        I0($0, (ct + 0.5) * u - K.x, (it + 0.5) * b - K.y) && rt(ct, it, E.sun, 1, Gs);
    else {
      const it = Math.round(K.x / u), ct = Math.round(K.y / b);
      U0.forEach((vt, O) => vt.split("").forEach((st, pt) => {
        st === "#" && rt(it + pt, ct + O, E.sun, 1, Gs);
      }));
    }
  }), { col: j, ids: H };
}
function Z0(r, n) {
  const i = n.px, l = Math.max(6, Math.round(n.width / i)), u = Math.max(6, Math.round(n.height / i)), b = n.width / l, m = n.height / u, w = n.ambient ? Math.floor((n.clock || 0) / 100) * 100 : 0, T = (M) => {
    const Y = mu(M, n);
    return Y0(Y, gu(Y, { clock: w, ambient: n.ambient, seed: n.seed }), l, u, b, m, w, n.ambient);
  }, E = T(r), S = n.reveal == null ? 1 : rr(n.reveal);
  let D = E.col, N = E.ids;
  if (S < 1) {
    const M = n.prev ? T(n.prev) : null, Y = S * (l + 12);
    D = new Array(l * u), N = new Uint8Array(l * u);
    for (let X = 0; X < l * u; X++) {
      const j = X % l, H = X / l | 0;
      (n.reduce ? S : rr((Y - j) / 12)) > ar(j, H) ? (D[X] = E.col[X], N[X] = E.ids[X]) : M ? (D[X] = M.col[X], N[X] = M.ids[X]) : (D[X] = null, N[X] = 255);
    }
  }
  return F0(D, N, l, u, { oneBit: n.oneBit, ink: n.ink || "#26221e", paper: n.paper || "#fbf9f6", snowInk: !1 });
}
function K0(r, n, i) {
  const l = i.width, u = i.height, b = i.reveal == null ? 1 : rr(i.reveal), m = (N, M) => {
    const Y = mu(M, i);
    X0(N, Y, gu(Y, i));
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
function X0(r, n, i) {
  const { W: l, H: u, S: b, C: m, cw: w, yb: T, glowAt: E, soft: S, tw: D, sy: N } = n, M = r.getTransform().a || 1, Y = (U) => {
    r.shadowColor = U ? "rgba(28,18,8,.22)" : "transparent", r.shadowBlur = U ? 4 * M : 0, r.shadowOffsetY = U ? 1.5 * M : 0;
  }, X = (U, It) => {
    const K = qs(U);
    return "rgba(" + K[0] + "," + K[1] + "," + K[2] + "," + Math.max(0, Math.min(1, It)).toFixed(3) + ")";
  }, j = (U, It) => {
    const K = r.createLinearGradient(0, 0, l, 0);
    K.addColorStop(0, U[0]);
    for (let it = 0; it < U.length - 1; it++) {
      const ct = (it + It) * w, vt = (ct - D / 2) / l, O = (ct + D / 2) / l;
      vt > 0 && vt < 1 && K.addColorStop(vt, U[it]), O > 0 && O < 1 && K.addColorStop(O, U[it + 1]);
    }
    return K.addColorStop(1, U[U.length - 1]), K;
  }, H = Math.max(24, Math.ceil(l / 4)), et = (U, It) => {
    r.beginPath();
    for (let K = 0; K <= H; K++) {
      const it = l * K / H, ct = U == null ? 0 : T(it) + U;
      K ? r.lineTo(it, ct) : r.moveTo(it, ct);
    }
    for (let K = H; K >= 0; K--) {
      const it = l * K / H;
      r.lineTo(it, T(it) + It);
    }
    r.closePath(), r.fill();
  };
  r.save(), r.fillStyle = j(b.filter((U) => !U.night).map((U) => U.sky), 0.75), r.fillRect(0, 0, l, u);
  const rt = r.createLinearGradient(0, 0, l, 0);
  for (let U = 0; U <= 64; U++) {
    const It = E(l * U / 64);
    rt.addColorStop(U / 64, X(It.c, Math.min(1, It.a)));
  }
  r.fillStyle = rt;
  for (let U = 0; U < 8; U++)
    r.globalAlpha = 1 - U / 8, et(U * 2 * N, (U + 1) * 2 * N);
  r.fillStyle = j(b.filter((U) => U.night).map((U) => U.sky), 1.25);
  const ut = Math.max(0.5, S), tt = 6;
  r.globalAlpha = 1, et(null, -ut);
  for (let U = 0; U < tt; U++)
    r.globalAlpha = 1 - (U + 0.5) / tt, et(-ut + 2 * ut * U / tt, -ut + 2 * ut * (U + 1) / tt);
  r.globalAlpha = 1;
  const V = new Path2D(z0), z = new Path2D(j0), nt = new Path2D(V0), mt = new Path2D(G0);
  r.fillStyle = m.star, i.stars.forEach((U) => {
    r.globalAlpha = U.o, U.big ? (r.save(), r.translate(U.x, U.y), r.scale(U.size, U.size), r.fill(V), r.restore()) : (r.beginPath(), r.arc(U.x, U.y, 0.8, 0, Math.PI * 2), r.fill());
  }), r.globalAlpha = 1;
  const Lt = eo(m.sun, "#ffffff", 0.55);
  i.suns.forEach((U) => {
    const It = r.createRadialGradient(U.x, U.y, 0, U.x, U.y, U.halo);
    It.addColorStop(0, X(Lt, 0.42)), It.addColorStop(0.7, X(Lt, 0)), r.fillStyle = It, r.beginPath(), r.arc(U.x, U.y, U.halo, 0, Math.PI * 2), r.fill();
    const K = r.createLinearGradient(0, U.y - U.rad, 0, U.y + U.rad);
    K.addColorStop(0.6, m.sun), K.addColorStop(1, m.sunEdge), r.fillStyle = K, Y(!0), r.beginPath(), r.arc(U.x, U.y, U.rad, 0, Math.PI * 2), r.fill(), Y(!1);
  });
  const dt = eo(m.moon, "#ffffff", 0.6);
  i.moons.forEach((U) => {
    r.save(), r.translate(U.x - U.d / 2, U.y - U.d / 2), r.scale(U.d / 46, U.d / 46);
    const It = r.createLinearGradient(0, 6, 0, 40);
    It.addColorStop(0, dt), It.addColorStop(1, m.moon), r.fillStyle = It, Y(!0), r.fill(z), Y(!1), r.restore();
  }), i.clouds.forEach((U) => {
    r.save(), r.globalAlpha = U.o, r.translate(U.x, U.y), r.scale(U.w / 46, U.h / 30.66), r.translate(-4, -9.67), r.fillStyle = U.fill, Y(!0), r.fill(nt), Y(!1), r.restore();
  }), i.fogs.forEach((U) => {
    const It = r.createLinearGradient(U.x, 0, U.x + U.w, 0);
    It.addColorStop(0, X(U.c, 0)), It.addColorStop(0.25, X(U.c, U.a)), It.addColorStop(0.75, X(U.c, U.a)), It.addColorStop(1, X(U.c, 0)), r.fillStyle = It, r.fillRect(U.x, U.y, U.w, 6 * N);
  }), r.fillStyle = m.rain, i.drops.forEach((U) => {
    r.save(), r.globalAlpha = U.o, r.translate(U.x, U.y), r.rotate(12 * Math.PI / 180), r.fillRect(-1.5, 0, 3, 9), r.restore();
  }), r.fillStyle = m.snow, i.flakes.forEach((U) => {
    r.globalAlpha = U.o, r.beginPath(), r.arc(U.x, U.y, 2.2, 0, Math.PI * 2), r.fill();
  }), r.fillStyle = m.sun, i.bolts.forEach((U) => {
    r.save(), r.globalAlpha = U.o, r.translate(U.x, U.y), r.fill(mt), r.restore();
  }), r.restore();
}
const J0 = (r) => r === "sunny" ? "clear" : r === "clear-night" ? "night" : r === "partlycloudy" ? "partly" : ["rainy", "pouring", "lightning", "lightning-rainy", "hail"].includes(r) ? "rain" : ["snowy", "snowy-rainy"].includes(r) ? "snow" : "cloudy", Gn = { s: "M41.0875 21.224C40.4398 17.9648 38.6815 15.0313 36.1125 12.9237C33.5435 10.816 30.3229 9.66488 27 9.66651C21.4608 9.66651 16.65 12.8098 14.2542 17.3907C11.4355 17.6995 8.83007 19.0382 6.93769 21.1499C5.0453 23.2616 3.99919 25.9976 4 28.8332C4 31.8832 5.2116 34.8082 7.36827 36.9649C9.52494 39.1216 12.45 40.3332 15.5 40.3332H40.4167C41.6752 40.3332 42.9213 40.0853 44.084 39.6037C45.2468 39.1221 46.3032 38.4162 47.1931 37.5263C48.083 36.6364 48.7889 35.5799 49.2705 34.4172C49.7521 33.2545 50 32.0083 50 30.7498C50 25.6898 46.0708 21.5882 41.0875 21.224Z", sp: "M41.025 27.045C40.5181 24.4943 39.142 22.1985 37.1315 20.5491C35.121 18.8996 32.6005 17.9987 30 18C25.665 18 21.9 20.46 20.025 24.045C17.8191 24.2867 15.7801 25.3344 14.2991 26.987C12.8181 28.6396 11.9994 30.7809 12 33C12 35.3869 12.9482 37.6761 14.636 39.364C16.3239 41.0518 18.6131 42 21 42H40.5C41.4849 42 42.4602 41.806 43.3701 41.4291C44.2801 41.0522 45.1069 40.4997 45.8033 39.8033C46.4997 39.1069 47.0522 38.2801 47.4291 37.3701C47.806 36.4602 48 35.4849 48 34.5C48 30.54 44.925 27.33 41.025 27.045Z", lp: "M70.8016 48.008C69.9751 43.8493 67.7316 40.1062 64.4536 37.4168C61.1755 34.7275 57.0661 33.2587 52.8261 33.2607C45.7581 33.2607 39.6196 37.2716 36.5625 43.1167C32.9659 43.5108 29.6414 45.219 27.2267 47.9135C24.8121 50.608 23.4772 54.0991 23.4783 57.7173C23.4783 61.609 25.0243 65.3414 27.7761 68.0933C30.528 70.8452 34.2604 72.3912 38.1522 72.3912H69.9456C71.5515 72.3912 73.1416 72.0749 74.6252 71.4604C76.1088 70.8458 77.4568 69.9451 78.5923 68.8096C79.7278 67.6741 80.6286 66.3261 81.2431 64.8425C81.8576 63.3589 82.1739 61.7688 82.1739 60.1629C82.1739 53.7064 77.1603 48.4727 70.8016 48.008Z", lc: "M65.3723 37.5398C64.4356 32.8266 61.8929 28.5843 58.1778 25.5364C54.4627 22.4885 49.8054 20.8238 45 20.8262C36.9897 20.8262 30.0326 25.3718 26.5679 31.9963C22.4918 32.4429 18.724 34.3788 15.9874 37.4326C13.2508 40.4864 11.738 44.443 11.7391 48.5436C11.7391 52.9542 13.4913 57.1842 16.6101 60.3031C19.7289 63.4219 23.9589 65.174 28.3696 65.174H64.4022C66.2221 65.174 68.0243 64.8155 69.7057 64.1191C71.3871 63.4226 72.9149 62.4018 74.2018 61.1149C75.4887 59.828 76.5095 58.3002 77.2059 56.6188C77.9024 54.9374 78.2609 53.1353 78.2609 51.3153C78.2609 43.9979 72.5788 38.0664 65.3723 37.5398Z", lr: "M62.9755 28.4431C62.149 24.2844 59.9055 20.5412 56.6275 17.8519C53.3494 15.1626 49.24 13.6937 45 13.6958C37.9321 13.6958 31.7935 17.7067 28.7364 23.5518C25.1398 23.9459 21.8153 25.654 19.4006 28.3485C16.986 31.043 15.6511 34.5342 15.6522 38.1523C15.6522 42.0441 17.1982 45.7765 19.9501 48.5284C22.7019 51.2802 26.4343 52.8262 30.3261 52.8262H62.1196C63.7254 52.8262 65.3155 52.5099 66.7991 51.8954C68.2827 51.2809 69.6307 50.3802 70.7662 49.2447C71.9017 48.1092 72.8025 46.7611 73.417 45.2775C74.0315 43.7939 74.3478 42.2038 74.3478 40.598C74.3478 34.1415 69.3342 28.9078 62.9755 28.4431Z" }, As = {
  s: ["M21.0459 6.11182C19.2847 8.44583 18.2402 11.3513 18.2402 14.5005C18.2405 22.199 24.4811 28.4398 32.1797 28.4399C34.9446 28.4399 37.5211 27.634 39.6885 26.2456C38.1734 34.0818 31.2788 40.0005 23 40.0005C13.6113 40.0005 6.00026 32.3891 6 23.0005C6 14.2725 12.5775 7.08102 21.0459 6.11182Z", 6.11, 40],
  l: ["M41.1747 11.959C37.7298 16.5251 35.6875 22.2086 35.6874 28.3691C35.6874 43.4321 47.8979 55.6435 62.9608 55.6436C68.3701 55.6436 73.411 54.0676 77.6512 51.3516C74.6865 66.6826 61.197 78.2607 44.9999 78.2607C26.6305 78.2607 11.7391 63.3694 11.7391 45C11.7392 27.9244 24.6071 13.8562 41.1747 11.959Z", 11.96, 78.26],
  sp: ["M16.6201 5.0791C15.3771 6.72655 14.6397 8.7772 14.6396 11C14.6396 16.4345 19.046 20.8398 24.4805 20.8398C26.4326 20.8398 28.2502 20.2686 29.7803 19.2881C28.7119 24.821 23.8449 29 18 29C11.3726 29 6 23.6274 6 17C6 10.8393 10.6426 5.76349 16.6201 5.0791Z", 5.08, 29],
  lp: ["M32.5175 9.93848C30.0859 13.1616 28.6435 17.1729 28.6434 21.5215C28.6434 32.1541 37.2628 40.7733 47.8954 40.7734C51.7136 40.7734 55.2724 39.6622 58.2655 37.7451C56.1724 48.5666 46.6506 56.7391 35.2177 56.7393C22.251 56.7393 11.7391 46.2274 11.7391 33.2607C11.7393 21.2073 20.8226 11.2776 32.5175 9.93848Z", 9.94, 56.74]
}, vc = (r, n) => '<path class="' + n + '" d="' + r + '"/>', Q0 = (r, n) => ' style="animation-delay:-' + Math.round(r * 137 % n) + 'ms"', Ja = (r, n, i, l) => {
  const u = i * 0.2687;
  return '<path class="wbTwinkle" fill="#fff"' + (l < 1 ? ' opacity="' + l + '"' : "") + Q0(r, 2400) + ' d="M' + r + " " + (n - i) + "L" + (r + u) + " " + (n - u) + "L" + (r + i) + " " + n + "L" + (r + u) + " " + (n + u) + "L" + r + " " + (n + i) + "L" + (r - u) + " " + (n + u) + "L" + (r - i) + " " + n + "L" + (r - u) + " " + (n - u) + 'Z"/>';
}, Jp = ([r, n, i], l) => '<path class="wbMoonPath" d="' + r + '" fill="url(#' + l + ')"/><defs><linearGradient id="' + l + '" x1="0" y1="' + n + '" x2="0" y2="' + i + '" gradientUnits="userSpaceOnUse"><stop stop-color="#FFF4C7"/><stop offset="1" stop-color="#F2C95E"/></linearGradient></defs>', t1 = (r, n) => n ? '<circle class="wbSunDisc" cx="45" cy="45" r="33.26" fill="url(#' + r + ')"/><defs><linearGradient id="' + r + '" x1="12" y1="8.5" x2="67" y2="73.5" gradientUnits="userSpaceOnUse"><stop offset=".653" stop-color="#FFE100"/><stop offset="1" stop-color="#F2C159"/></linearGradient></defs>' : '<circle class="wbSunDisc" cx="23" cy="23" r="17" fill="url(#' + r + ')"/><defs><linearGradient id="' + r + '" x1="23" y1="6" x2="23" y2="40" gradientUnits="userSpaceOnUse"><stop offset=".606" stop-color="#FFE100"/><stop offset="1" stop-color="#FFAA00"/></linearGradient></defs>', e1 = (r) => (r ? ["29.35", "43.04", "56.74"].map((n, i) => '<g class="wbDrop" style="animation-delay:-' + i * 317 + 'ms"><rect class="wbAccent" x="' + n + '" y="60.65" width="5.87" height="15.65" rx="2.93" transform="rotate(12 ' + n + ' 60.65)"/></g>') : [19, 26, 33].map((n, i) => '<g class="wbDrop" style="animation-delay:-' + i * 317 + 'ms"><rect class="wbAccent" width="3.03" height="9.41" rx="1.51" transform="matrix(0.9698 0.244 -0.1768 0.9843 ' + n + ' 38)"/></g>')).join(""), a1 = (r) => (r ? [[33.67, 67.67], [47.67, 64.67], [61.67, 67.67], [40.67, 77.67], [54.67, 77.67]] : [[21.2, 42.2], [29.2, 40.2], [37.2, 42.2], [25.2, 48.2], [33.2, 48.2]]).map(([n, i], l) => '<circle class="wbFlake" style="animation-delay:-' + l * 640 + 'ms" cx="' + n + '" cy="' + i + '" r="' + (r ? 3.67 : 2.2) + '" fill="#fff"/>').join("");
function o1(r, n, i, l) {
  const u = (b) => '<g filter="url(#' + l + '-sh)">' + b + "</g>";
  return r === "clear" ? n ? u(Jp(i ? As.l : As.s, l)) + (i ? Ja(70, 20, 5.83, 1) + Ja(78.33, 41.67, 3.75, 0.8) + Ja(60, 71.67, 3.33, 0.6) : Ja(42, 12, 3.5, 1) + Ja(47, 25, 2.25, 0.8) + Ja(36, 43, 2, 0.6)) : u(t1(l, i)) : r === "partly" ? u(n ? Jp(i ? As.lp : As.sp, l) : i ? '<circle class="wbSunDisc" cx="35.22" cy="33.26" r="23.48" fill="#FFE100"/>' : '<circle class="wbSunDisc" cx="18" cy="17" r="12" fill="#FFE100"/>') + u(vc(i ? Gn.lp : Gn.sp, n ? "wbCloudLight" : "wbBright")) + (n ? i ? Ja(73.33, 16.67, 4.17, 0.9) : Ja(44, 10, 2.5, 0.9) : "") : r === "cloudy" ? u(vc(i ? Gn.lc : Gn.s, n ? "wbCloudLight" : "wbBright")) + (n ? i ? Ja(15, 15, 3.75, 0.8) + Ja(76.67, 13.33, 2.92, 0.6) : Ja(9, 9, 2.25, 0.8) + Ja(46, 8, 1.75, 0.6) : "") : u(vc(i ? Gn.lr : Gn.s, "wbCloudLight")) + (r === "rain" ? e1(i) : a1(i));
}
const r1 = (r, n) => '<defs><filter id="' + r + '-sh" x="-25%" y="-25%" width="150%" height="160%"><feDropShadow dx="0" dy="' + (n ? 1.6 : 1) + '" stdDeviation="' + (n ? 1.8 : 1.1) + '" flood-color="#1c1208" flood-opacity=".22"/></filter></defs>';
function bu(r, n, i, l) {
  let u = J0(r);
  const b = u === "night" || !!i;
  u === "night" && (u = "clear");
  const m = n ? 90 : 54;
  return { k: u, night: b, svg: '<svg viewBox="0 0 ' + m + " " + m + '">' + r1(l, n) + o1(u, b, n, l) + "</svg>" };
}
const n1 = [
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
], Ls = (r, n) => (n1[n % 8 * 8 + r % 8] + 0.5) / 64, yo = (r) => [parseInt(r.slice(1, 3), 16), parseInt(r.slice(3, 5), 16), parseInt(r.slice(5, 7), 16)], pa = (r, n, i) => [Math.round(r[0] + (n[0] - r[0]) * i), Math.round(r[1] + (n[1] - r[1]) * i), Math.round(r[2] + (n[2] - r[2]) * i)], Ri = (r) => r < 0 ? 0 : r > 1 ? 1 : r, Qp = (r, n) => {
  let i = r * 374761393 + n * 668265263 ^ 1540483477;
  return i = Math.imul(i ^ i >>> 13, 1274126177), ((i ^ i >>> 16) >>> 0) / 4294967296;
}, fn = [255, 255, 255], wa = yo("#26221e"), th = yo("#0288d1"), i1 = yo("#01579b"), wc = yo(ao.cloudDay), yc = yo(ao.cloudNight), Ts = yo(ao.dusk), xc = yo(ao.sunEdge), s1 = yo(ao.sun), l1 = 10, eh = 0.3, nr = 56, vu = 21;
function c1(r) {
  const n = Array.from({ length: vu }, () => new Array(nr).fill(void 0)), i = (m, w, T) => {
    n[w][m] = T;
  }, l = pa(Ts, wa, 0.35), u = pa(wa, fn, 0.22);
  for (let m = 0; m <= 6; m++) {
    const w = m < 2 ? nr - 2 : nr - 1;
    for (let T = 6 - m; T <= w; T++) i(T, m, m < 2 ? l : m === 6 ? u : wa);
  }
  const b = [Ts, xc, yc, yo(ao.skyRainDay), pa(Ts, wa, 0.2), pa(r, wa, 0.35)];
  [2, 3, 2, 3, 3].forEach((m, w) => {
    const T = 9 + w * 6;
    for (let E = 0; E < m; E++) {
      const S = b[(w * 2 + E * 3) % b.length];
      for (let D = T; D < T + 5; D++)
        i(D, 7 + E * 2, pa(S, wa, 0.12)), i(D, 8 + E * 2, E === m - 1 ? pa(S, fn, 0.3) : S);
      i(T + 5, 7 + E * 2, wa), i(T + 5, 8 + E * 2, wa);
    }
  });
  for (let m = 7; m <= 12; m++) i(5, m, wa);
  i(5, 13, xc);
  for (let m = 7; m <= 14; m++) for (let w = 42; w <= 51; w++) i(w, m, w === 51 ? yc : wc);
  for (let m = 43; m <= 50; m += 2)
    i(m, 12, wa), i(m, 9, pa(wa, wc, 0.4));
  for (let m = 40; m <= 53; m++) i(m, 14, m === 40 || m === 53 ? yc : wc);
  for (let m = 15; m <= 18; m++) for (let w = 46; w <= 49; w++) i(w, m, m === 18 ? wa : m === 16 ? xc : Ts);
  for (let m = 15; m <= 19; m++) i(44, m, wa);
  return i(44, 20, s1), n;
}
function d1(r, n, i, l) {
  const u = Math.max(1, Math.round(r)), b = Math.max(1, Math.round(n)), m = new Uint8ClampedArray(u * b * 4), w = yo(l.skyClearDay), T = yo(l.skyFogDay), E = c1(w), S = Math.round(b * 0.55), D = Ri(1 - Math.log(i / eh) / Math.log(l1 / eh)), N = pa(w, T, D), M = (H) => Ri((H - 0.1) / 0.9), Y = Ri((1 - Math.exp(-2 / i) - 0.2) / 0.8), X = Math.round(u / 2 - nr / 2), j = S + 3;
  for (let H = 0; H < b; H++) {
    const et = j - 1 - H, rt = H - j;
    for (let ut = 0; ut < u; ut++) {
      const tt = ut - X;
      let V, z;
      const nt = et >= 0 && et < vu && tt >= 0 && tt < nr ? E[et][tt] : void 0;
      if (nt)
        V = nt, z = Y;
      else if (et >= 0 && et <= 1 && tt >= 4 - et && tt <= 5 - et)
        V = pa(fn, th, 0.15), z = Y;
      else if (H < S) {
        const dt = Ri(((H + 0.5) / S - 0.15) / 0.85) * 3, U = Math.min(3, Math.floor(dt + Ls(ut + 2, H + 5)));
        V = pa(N, fn, U * 0.1), z = D * 0.95;
      } else {
        const dt = (H - S + 0.5) / (b - S), U = Math.min(1.5, 6e-3 / (dt * dt)), It = Ri(dt * 1.4) * 3, K = Math.min(3, Math.floor(It + Ls(ut + 1, H + 6)));
        V = pa(th, i1, K / 3);
        const it = 1 + Math.round(dt * 7), ct = Math.floor(ut / (it * 3)), vt = 0.06 + 0.16 * dt, O = ut % (it * 3) < it;
        O && Qp(ct, H) < vt ? V = pa(V, fn, 0.18 + 0.1 * (1 - dt)) : O && dt > 0.5 && Qp(ct, H - 1) < vt && (V = pa(V, wa, 0.12)), z = M(1 - Math.exp(-U / i)), rt === 0 && tt >= 3 && tt <= 8 ? (V = pa(V, fn, tt < 6 ? 0.8 : 0.45), z = Y) : rt >= 0 && rt <= 2 && tt >= nr && tt < nr + 40 ? ((1 - (tt - nr) / 40) * (rt === 1 ? 0.9 : 0.5) > Ls(ut, H + 3) && (V = pa(V, fn, 0.5)), z = Y) : rt === 0 && tt >= 6 && tt < nr && (V = pa(V, wa, tt % 2 === 0 ? 0.35 : 0.2), z = Y);
      }
      const mt = z > Ls(ut, H) ? T : V, Lt = (H * u + ut) * 4;
      m[Lt] = mt[0], m[Lt + 1] = mt[1], m[Lt + 2] = mt[2], m[Lt + 3] = 255;
    }
  }
  return { data: m, w: u, h: b };
}
const p1 = {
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
}, h1 = 1.6;
function u1(r, n) {
  const i = r ? p1[String(r).toUpperCase()] : void 0;
  if (!i || !(n > 0)) return;
  const l = (b) => Math.abs(Math.log(b[2] / n)), u = i.reduce((b, m) => l(m) < l(b) ? m : b);
  return l(u) <= Math.log(h1) ? { from: u[0], to: u[1], km: u[2] } : void 0;
}
const f1 = (r, n) => n === "mi" ? r * 1.609344 : n === "m" ? r / 1e3 : n === "ft" ? r * 3048e-7 : n === "yd" ? r * 9144e-7 : r, m1 = (r) => r < 1 ? "very_poor" : r < 4 ? "poor" : r < 10 ? "moderate" : r < 20 ? "good" : r < 40 ? "very_good" : "excellent", Fe = {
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
}, qe = { standard: "cubic-bezier(.2,0,0,1)", land: "cubic-bezier(.34,1.46,.64,1)", spring: "cubic-bezier(.2,1.2,.4,1)", soft: "cubic-bezier(.4,0,.2,1)", exit: "cubic-bezier(.4,0,1,1)" }, Ge = () => {
  var r;
  return !!((r = window.matchMedia) != null && r.call(window, "(prefers-reduced-motion: reduce)").matches);
};
function g1() {
  const { pivot: r, slider: n, iconbtn: i, warp: l, outline: u } = Fe;
  return [
    ["--pv-persp", r.persp + "px"],
    ["--pv-shine", r.shine / 100],
    ["--pv-size", r.size + "%"],
    ["--pv-ret", r.ret + "ms"],
    ["--pv-ease", qe[r.ease]],
    ["--ab-blur", n.glow + "px"],
    ["--ab-spread", n.spread + "px"],
    ["--ab-str", n.strength + "%"],
    ["--ab-blur2", n.glow + n.hold + "px"],
    ["--ab-spread2", n.spread + n.hold / 4 + "px"],
    ["--ab-str2", n.holdStrength + "%"],
    ["--ab-grow", "scaleY(" + (1 + (n.grow / 100 - 1) * 3) + ")"],
    ["--ab-in", n.ein + "ms"],
    ["--ab-out", n.eout + "ms"],
    ["--ab-ease", qe[n.ease]],
    ["--ih-s", i.scale / 100],
    ["--ih-p", i.press / 100],
    ["--ih-dur", i.dur + "ms"],
    ["--ih-ease", qe[i.ease]],
    ["--ih-tint", "8%"],
    ["--wc-dur", l.cdur + "ms"],
    ["--wc-delay", l.cdelay + "ms"],
    ["--wc-ease", qe[l.ease]],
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
const kc = ":is(button.primary,button.pill,.hcBtn,.wbRangeBtn,.activityRow.tap,.hcRow,a.hcRow)", b1 = "#homeView :is(.tfAreaPanel,.tfRoomTile.tfBoardItem)", v1 = 300, Ws = (r) => Math.min(1, v1 / Math.max(1, r)), Mc = (r, n) => 1 + (n / 100 - 1) * Ws(r.offsetWidth);
function w1(r, n) {
  n.style.cssText += ";" + g1();
  let i = null;
  const l = (S) => {
    S.classList.remove("mvMoving", "mvLit"), S.style.setProperty("--rx", "0deg"), S.style.setProperty("--ry", "0deg"), S.style.setProperty("--sc", 1), S._down = !1;
  };
  r.addEventListener("pointermove", (S) => {
    var H, et;
    const D = S.pointerType === "touch" || Ge() ? null : (et = (H = S.target).closest) == null ? void 0 : et.call(H, kc);
    if (i && i !== D && l(i), i = D, !D || D.disabled) return;
    const N = Fe.pivot, M = D.getBoundingClientRect(), Y = (S.clientX - M.left) / M.width, X = (S.clientY - M.top) / M.height, j = 1;
    D.classList.add("mvPv", "mvMoving", "mvLit"), D.style.setProperty("--pv-persp", N.persp / Ws(Math.max(D.offsetWidth, D.offsetHeight)) + "px"), D.style.setProperty("--ry", (j * (Y - 0.5) * 2 * N.tilt * Ws(D.offsetWidth)).toFixed(3) + "deg"), D.style.setProperty("--rx", (j * -(X - 0.5) * 2 * N.tilt * Ws(D.offsetHeight)).toFixed(3) + "deg"), D.style.setProperty("--mx", (Y * 100).toFixed(1) + "%"), D.style.setProperty("--my", (X * 100).toFixed(1) + "%"), D._down || D.style.setProperty("--sc", Mc(D, N.lift));
  }, { passive: !0 }), r.addEventListener("pointerout", (S) => {
    i && !i.contains(S.relatedTarget) && (l(i), i = null);
  }), r.addEventListener("pointerdown", (S) => {
    var N, M;
    const D = Ge() ? null : (M = (N = S.target).closest) == null ? void 0 : M.call(N, kc);
    D && (D._down = !0, D.classList.add("mvPv"), D.classList.remove("mvMoving"), D.style.setProperty("--sc", Mc(D, Fe.pivot.press)));
  }), r.addEventListener("pointerup", (S) => {
    var N, M;
    const D = (M = (N = S.target).closest) == null ? void 0 : M.call(N, kc);
    D && (D._down = !1, D.style.setProperty("--sc", S.pointerType === "touch" ? 1 : Mc(D, Fe.pivot.lift)));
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
    D && y1(D);
  });
  let m = null;
  const w = (S, D, N) => {
    S.querySelector(":scope>.mvEdge") || S.insertAdjacentHTML("afterbegin", '<span class="mvEdgeFill" aria-hidden="true"></span><span class="mvEdge" aria-hidden="true"><i></i></span>');
    const M = S.getBoundingClientRect(), Y = M.width / 2, X = M.height / 2, j = D.clientX - M.left - Y, H = D.clientY - M.top - X, et = j ? Y / Math.abs(j) : 1 / 0, rt = H ? X / Math.abs(H) : 1 / 0, ut = Math.min(Math.max(1 / Math.min(et, rt), 0), 1);
    let tt = Math.atan2(H, j) * 180 / Math.PI + 90;
    tt < 0 && (tt += 360);
    const V = N ? 100 : ut * 100;
    S.style.setProperty("--edge-proximity", V.toFixed(3)), S.style.setProperty("--cursor-angle", tt.toFixed(3) + "deg"), S.classList.toggle("mvLitEdge", N || V >= Fe.outline.lightAt);
  }, T = (S) => {
    S.classList.remove("mvLitEdge"), S.style.setProperty("--edge-proximity", "0"), S._down = !1;
  }, E = (S) => {
    var N;
    const D = (N = S.closest) == null ? void 0 : N.call(S, b1);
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
        (D = M.classList) != null && D.contains("tfMoreBackdrop") && !M.hidden && N.oldValue !== null && ah(M);
        continue;
      }
      N.addedNodes.forEach((Y) => {
        Y.nodeType === 1 && Y.classList.contains("tfMoreBackdrop") && !Y.hidden && ah(Y);
      });
    }
  }).observe(n, { childList: !0, subtree: !0, attributes: !0, attributeFilter: ["hidden"], attributeOldValue: !0 });
}
const wu = (r) => r.closest("[data-k],.tfMore,.tfMorePair") || r.getRootNode();
function yu(r, n) {
  const i = [];
  for (let l = r; l && l !== n && l.parentNode; l = l.parentNode) i.unshift([...l.parentNode.children].indexOf(l));
  return i;
}
const xu = (r, n) => n.reduce((i, l) => i == null ? void 0 : i.children[l], r);
function y1(r) {
  var M;
  if (Ge() || r._warp) return;
  const n = Fe.warp, i = n.amount / 100, l = r.firstElementChild;
  if (!l) return;
  const u = { squash: { scale: 1 + 0.35 * i + " " + (1 - 0.55 * i) }, pinch: { scale: String(1 - 0.5 * i) }, twist: { rotate: 140 * i + "deg", scale: String(1 - 0.35 * i) }, flip: { rotate: "y 90deg" } }[n.style], b = "blur(" + 2 * i + "px)", m = r.getRootNode(), w = wu(r), T = (M = w.dataset) == null ? void 0 : M.k, E = yu(r, w), S = r.getAttribute("aria-pressed") + "|" + r.dataset.act;
  r._warp = 1;
  const D = l.animate([{ scale: "1", rotate: "none", filter: "blur(0px)" }, { ...u, filter: b }], { duration: n.win, easing: qe.exit, fill: "forwards" }), N = performance.now();
  D.finished.then(() => {
    const Y = () => {
      var ut, tt;
      const X = T ? w.isConnected ? w : (ut = m.querySelector) == null ? void 0 : ut.call(m, '[data-k="' + CSS.escape(T) + '"]') : w, j = X && xu(X, E);
      if (j === r && r.getAttribute("aria-pressed") + "|" + r.dataset.act === S && performance.now() - N < 420) {
        requestAnimationFrame(Y);
        return;
      }
      (((tt = j == null ? void 0 : j.matches) != null && tt.call(j, "button.tfIcon") ? j : r).firstElementChild || l).animate([{ ...u, filter: b }, { scale: "1", rotate: "none", filter: "blur(0px)" }], { duration: n.wout, easing: qe[n.ease] }), D.cancel(), r._warp = 0;
    };
    Y();
  });
}
const ku = (r) => {
  let n = "M" + r[0][0].toFixed(1) + " " + r[0][1].toFixed(1);
  for (let i = 0; i < r.length - 1; i++) {
    const l = r[i - 1] || r[i], u = r[i], b = r[i + 1], m = r[i + 2] || b, w = [u[0] + (b[0] - l[0]) / 6, u[1] + (b[1] - l[1]) / 6], T = [b[0] - (m[0] - u[0]) / 6, b[1] - (m[1] - u[1]) / 6];
    n += "C" + w.map((E) => E.toFixed(1)).join(" ") + " " + T.map((E) => E.toFixed(1)).join(" ") + " " + b.map((E) => E.toFixed(1)).join(" ");
  }
  return n;
}, Mu = (r, n, i, l = "mvGrid") => [0, 1, 2].map((u) => {
  const b = (n + (i - n) * u / 2).toFixed(1);
  return '<line class="' + l + '" x1="0" x2="' + r + '" y1="' + b + '" y2="' + b + '"/>';
}).join("");
function Su(r, n = r.querySelector(".mvLine"), i = r.querySelectorAll(".mvArea,.mvDot")) {
  if (Ge() || !(n != null && n.getTotalLength)) return;
  const l = Fe.graphs, u = n.getTotalLength();
  n.animate([{ strokeDasharray: u, strokeDashoffset: u }, { strokeDasharray: u, strokeDashoffset: 0 }], { duration: l.draw, easing: qe.standard }), [...i].forEach((b, m) => b.animate([{ opacity: 0 }, { opacity: 1 }], { duration: l.draw * 0.6, delay: l.draw * 0.3 + m * 12, easing: qe.standard, fill: "backwards" }));
}
function Fi(r, n, i, l, u) {
  if (r.getAnimations().forEach((S) => S.cancel()), r.style.left = l + "px", r.style.width = u + "px", Ge() || n === l && i === u) return;
  const b = Fe.tabs, m = b.stretch / 100, w = (S, D) => ({ left: S + "px", width: D + "px" }), E = l > n ? w(n + (l - n) * (0.15 * (1 - m)), l + u - (n + (l - n) * (0.15 * (1 - m)))) : w(l, n + i - l - (n - l) * (0.15 * (1 - m)));
  r.animate([w(n, i), { offset: 0.5, ...E }, w(l, u)], { duration: b.dur, easing: qe.standard });
}
function x1(r) {
  const n = ":is(.themeChoice,.wbSegments,.tfHeightTabs,.hcSeg,.tfSeg)", i = (u) => u.querySelector(':scope>[aria-pressed="true"],:scope>[aria-checked="true"],:scope>.active'), l = (u, b) => b ? [...u.children].indexOf(b) : -1;
  r.addEventListener("click", (u) => {
    var et, rt, ut;
    const b = (rt = (et = u.target).closest) == null ? void 0 : rt.call(et, n + ">button"), m = b == null ? void 0 : b.parentElement;
    if (!m || Ge() || b.disabled) return;
    const w = i(m);
    if (!w || w === b) return;
    const T = l(m, w), E = m.getBoundingClientRect(), S = w.getBoundingClientRect(), D = getComputedStyle(w).borderRadius, N = m.getRootNode(), M = wu(m), Y = (ut = M.dataset) == null ? void 0 : ut.k, X = yu(m, M), j = performance.now(), H = () => {
      var U, It, K;
      const tt = Y && !M.isConnected ? (U = N.querySelector) == null ? void 0 : U.call(N, '[data-k="' + CSS.escape(Y) + '"]') : M, V = tt && xu(tt, X), z = (It = V == null ? void 0 : V.matches) != null && It.call(V, n) ? i(V) : null;
      if (!z || l(V, z) === T) {
        performance.now() - j < 700 && requestAnimationFrame(H);
        return;
      }
      const nt = V.getBoundingClientRect(), mt = z.getBoundingClientRect(), Lt = getComputedStyle(z);
      (K = V.querySelector(":scope>.mvSegInd")) == null || K.remove();
      const dt = document.createElement("span");
      dt.className = "mvSegInd", dt.style.cssText = "top:" + (mt.top - nt.top - V.clientTop) + "px;height:" + mt.height + "px;border-radius:" + D + ";background:" + Lt.backgroundColor + ";box-shadow:" + Lt.boxShadow, getComputedStyle(V).position === "static" && (V.style.position = "relative"), V.prepend(dt), V.classList.add("mvSegMoving"), Fi(dt, S.left - E.left - V.clientLeft, S.width, mt.left - nt.left - V.clientLeft, mt.width), clearTimeout(V._seg), V._seg = setTimeout(() => {
        dt.remove(), V.classList.remove("mvSegMoving");
      }, Fe.tabs.dur + 20);
    };
    requestAnimationFrame(H);
  }, !0);
}
const _u = (r) => getComputedStyle(r).placeItems.startsWith("end");
function ah(r) {
  const n = r.firstElementChild;
  if (Ge() || !n || n.classList.contains("still")) return;
  const i = Fe.dialog;
  r.animate([{ opacity: 0, backdropFilter: "blur(0px)" }, { opacity: 1, backdropFilter: "blur(" + i.blur + "px)" }], { duration: i.open, easing: qe.standard }), n.style.animation = "none", n.animate(_u(r) ? [{ transform: "translateY(100%)" }, { transform: "none" }] : [{ opacity: 0, transform: "scale(" + i.from / 100 + ")" }, { opacity: 1, transform: "none" }], { duration: i.open, easing: qe[i.ease] }), [...(n.classList.contains("tfMorePair") && n.querySelector(".tfMore") || n).children].forEach((u, b) => u.animate([{ opacity: 0 }, { opacity: 1 }], { duration: i.open * 0.6, delay: i.open * 0.35 + b * 40, easing: qe.standard, fill: "backwards" }));
}
function k1(r, n) {
  const i = r == null ? void 0 : r.firstElementChild;
  if (Ge() || !i || r.hidden || r._closing) {
    n();
    return;
  }
  const l = Fe.dialog;
  r._closing = !0, r.style.pointerEvents = "none", r.animate([{ opacity: 1, backdropFilter: "blur(" + l.blur + "px)" }, { opacity: 0, backdropFilter: "blur(0px)" }], { duration: l.close, easing: qe.exit, fill: "forwards" });
  const u = i.animate(_u(r) ? [{ transform: "none" }, { transform: "translateY(100%)" }] : [{ opacity: 1, transform: "none" }, { opacity: 0, transform: "scale(" + l.from / 100 + ")" }], { duration: l.close, easing: qe.exit, fill: "forwards" });
  let b = !1;
  const m = () => {
    b || (b = !0, r._closing = !1, r.style.pointerEvents = "", r.getAnimations().forEach((w) => w.cancel()), i.getAnimations().forEach((w) => w.cancel()), n());
  };
  u.finished.then(m, m), setTimeout(m, l.close + 80);
}
const M1 = '<span class="mvTick" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M20 6L9 17L4 12" pathLength="1"/></svg></span>';
function S1(r, n) {
  r.replaceChildren(), r.insertAdjacentHTML("afterbegin", M1), r.appendChild(Object.assign(document.createElement("span"), { className: "mvToastText", textContent: n }));
}
function _1(r) {
  if (Ge()) return;
  const n = Fe.confirm;
  r.animate([{ opacity: 0, translate: "0 18px" }, { opacity: 1, translate: "0 0" }], { duration: n.dur, easing: qe.spring });
  const i = r.querySelector(".mvTick path");
  i && n.draw && i.animate([{ strokeDasharray: "1", strokeDashoffset: "1" }, { strokeDasharray: "1", strokeDashoffset: "0" }], { duration: 420, delay: n.dur * 0.5, easing: qe.standard, fill: "backwards" });
}
const Sc = (r, n, i, l, u = 1) => (r + n * i * u) * Math.pow(l, u);
function _c(r) {
  const n = Fe.drag.squash / 100;
  !r || Ge() || !n || r.animate([{ transform: "scale(" + (1 + n * 0.4) + "," + (1 - n) + ")" }, { transform: "scale(" + (1 - n * 0.1) + "," + (1 + n * 0.24) + ")" }, { transform: "none" }], { duration: 340, easing: "ease-out" });
}
function oh(r) {
  if (!r || Ge()) return;
  const n = Fe.expand;
  [...r.children].slice(1).forEach((i, l) => i.animate([{ opacity: 0, transform: "translateY(6px)" }, { opacity: 1, transform: "none" }], { duration: 260, delay: n.delay + l * n.stagger, easing: "cubic-bezier(.2,0,0,1)", fill: "backwards" }));
}
const Ze = 6e4, le = 36e5, Ea = 864e5, qi = 1440, C1 = 6, A1 = 10 * Ze, rh = 3, L1 = 3, Ds = { day: [6, 22], waking: [7, 23], all: [0, 24] }, T1 = [[-5, [91, 141, 239]], [5, [79, 195, 230]], [12, [95, 211, 160]], [18, [255, 211, 77]], [24, [255, 159, 67]], [30, [255, 91, 79]]], D1 = "M6.5 18.5h11a4 4 0 0 0 .4-7.98 5.5 5.5 0 0 0-10.6-1.1A4.5 4.5 0 0 0 6.5 18.5Z", nh = (r, n, i, l) => '<circle cx="' + r + '" cy="' + n + '" r="' + i + '"/><path d="' + [0, 45, 90, 135, 180, 225, 270, 315].map((u) => {
  const b = Math.cos(u * Math.PI / 180), m = Math.sin(u * Math.PI / 180), w = i + 2, T = i + 2 + l;
  return "M" + (r + b * w).toFixed(2) + " " + (n + m * w).toFixed(2) + "L" + (r + b * T).toFixed(2) + " " + (n + m * T).toFixed(2);
}).join("") + '"/>', Jo = (r) => '<path d="' + D1 + '"' + (r ? ' transform="' + r + '"' : "") + "/>", Qo = (r) => '<path d="' + r + '"/>', ih = '<path d="M19.5 14.5A7.5 7.5 0 1 1 9.5 4.5a6 6 0 0 0 10 10Z"/>';
function E1(r, n) {
  const i = "translate(0,-3)";
  switch (r) {
    case "sunny":
      return n ? ih : nh(12, 12, 4, 2.5);
    case "clear-night":
      return ih;
    case "partlycloudy":
      return (n ? '<path d="M11.5 9.5A4.5 4.5 0 1 1 6 4a3.6 3.6 0 0 0 5.5 5.5Z"/>' : nh(7.5, 7.5, 2.6, 1.4)) + Jo("translate(3.6,3) scale(.85)");
    case "cloudy":
      return Jo();
    case "fog":
      return Qo("M4 8.5h16M3 12.5h18M5 16.5h14");
    case "rainy":
      return Jo(i) + Qo("M8.5 18.5 7.5 21M12.5 18.5l-1 2.5M16.5 18.5l-1 2.5");
    case "pouring":
      return Jo(i) + Qo("M7.5 18.5 6 22M11 18.5 9.5 22M14.5 18.5 13 22M18 18.5 16.5 22");
    case "snowy":
      return Jo(i) + Qo("M8 20h.01M12 21.5h.01M16 20h.01");
    case "snowy-rainy":
      return Jo(i) + Qo("M8.5 18.5 7.5 21M12 21h.01M16.5 18.5l-1 2.5");
    case "hail":
      return Jo(i) + '<circle cx="8" cy="20.5" r="1"/><circle cx="12" cy="21.5" r="1"/><circle cx="16" cy="20.5" r="1"/>';
    case "lightning":
      return Jo(i) + Qo("M12.5 16 10.5 19.5h3l-2 3");
    case "lightning-rainy":
      return Jo(i) + Qo("M12.5 16 10.5 19.5h3l-2 3M7.5 18.5l-1 2.5M17.5 18.5l-1 2.5");
    case "windy":
    case "windy-variant":
      return Qo("M3 8.5h10.5a2.5 2.5 0 1 0-2.5-2.5M3 12h15.5a2.5 2.5 0 1 1-2.5 2.5M3 15.5h8");
    default:
      return '<circle cx="12" cy="12" r="8"/>' + Qo("M12 8v5M12 16h.01");
  }
}
const Cc = (r, n) => '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + E1(r, n) + "</svg>", B1 = /* @__PURE__ */ new Set(["rainy", "pouring", "lightning", "lightning-rainy", "hail", "snowy", "snowy-rainy"]), P1 = 30 * Ze, R1 = 7, H1 = 3, sh = 1, O1 = Ze, N1 = 15 * Ze, I1 = 5, ce = {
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
}, kt = {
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
}, Zc = 7, er = 256, F1 = 3, lh = 700, q1 = 1800, Cu = 5 * Ze;
let Es = null, ch = 0, Hi = null;
function W1() {
  return Es && Date.now() - ch < Cu ? Promise.resolve(Es) : Hi || (Hi = fetch("https://api.rainviewer.com/public/weather-maps.json").then((r) => r.ok ? r.json() : Promise.reject(new Error(String(r.status)))).then((r) => {
    var l, u;
    const n = (((l = r.radar) == null ? void 0 : l.past) || []).slice(-6), i = (((u = r.radar) == null ? void 0 : u.nowcast) || []).slice(0, F1);
    return Es = { host: r.host, frames: [...n.map((b) => ({ ...b, past: !0 })), ...i] }, ch = Date.now(), Es;
  }).finally(() => {
    Hi = null;
  }), Hi);
}
function V1(r, n, i, l) {
  const u = Zc, b = 2 ** u, m = r * Math.PI / 180, w = (n + 180) / 360 * b * er, T = (1 - Math.log(Math.tan(m) + 1 / Math.cos(m)) / Math.PI) / 2 * b * er, E = w - i / 2, S = T - l / 2, D = [];
  for (let N = Math.floor(E / er); N <= Math.floor((E + i - 1) / er); N++) for (let M = Math.floor(S / er); M <= Math.floor((S + l - 1) / er); M++)
    M < 0 || M >= b || D.push({ x: (N % b + b) % b, y: M, left: N * er - E, top: M * er - S });
  return D;
}
const j1 = {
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
}, z1 = ["n", "nne", "ne", "ene", "e", "ese", "se", "sse", "s", "ssw", "sw", "wsw", "w", "wnw", "nw", "nnw"], G1 = Object.keys(kt.phases), $1 = { low: "var(--success-color, #43a047)", moderate: "var(--warning-color, #ffa600)", high: "var(--orange-color, #ff9800)", very_high: "var(--error-color, #db4437)", extreme: "var(--purple-color, #926bc7)" }, dh = { good: "var(--success-color, #43a047)", fair: "var(--lime-color, #cddc39)", moderate: "var(--warning-color, #ffa600)", poor: "var(--orange-color, #ff9800)", very_poor: "var(--error-color, #db4437)", extremely_poor: "var(--purple-color, #926bc7)" }, Au = [["good", 15], ["fair", 25], ["moderate", 37.5], ["poor", 50], ["very_poor", 75], ["extremely_poor", 1 / 0]], Bs = 100, ph = "µg/m³", U1 = "weather_alerts.air_quality_pollen", $s = ["aqi", "pm25", "pm10", "nitrogen_dioxide", "ozone"], Y1 = { "m/s": 1, "km/h": 1 / 3.6, mph: 0.44704, kn: 0.514444, "ft/s": 0.3048 }, Z1 = [0.5, 1.6, 3.4, 5.5, 8, 10.8, 13.9, 17.2, 20.8, 24.5, 28.5, 32.7], K1 = { hPa: 1, mbar: 1, kPa: 10, inHg: 33.8639, mmHg: 1.33322 }, X1 = { daily: 1, hourly: 2 }, At = (r) => String(r ?? "").replace(/[&<>"']/g, (n) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[n]), ca = (r, n) => r.replace(/\{(\w+)\}/g, (i, l) => n[l] ?? ""), or = (r) => '<svg class="wbIcon" viewBox="0 0 24 24" aria-hidden="true"><path d="' + r + '"/></svg>', hh = /* @__PURE__ */ new Map();
function Lu(r) {
  let n = hh.get(r);
  if (n === void 0) {
    const i = "http://www.w3.org/2000/svg", l = document.createElementNS(i, "svg"), u = document.createElementNS(i, "path");
    l.setAttribute("viewBox", "0 0 24 24"), l.style.cssText = "position:absolute;width:24px;height:24px;visibility:hidden;pointer-events:none", u.setAttribute("d", r), l.append(u), document.body.append(l);
    const b = u.getBBox();
    l.remove();
    const m = Math.max(b.width, b.height), w = m ? 26 * 24 / m : 0, T = w / 24;
    n = m ? "width:" + w.toFixed(2) + "px;height:" + w.toFixed(2) + "px;translate:" + ((12 - b.x - b.width / 2) * T).toFixed(2) + "px " + ((12 - b.y - b.height / 2) * T).toFixed(2) + "px" : "", hh.set(r, n);
  }
  return n ? '<svg class="wbIcon" viewBox="0 0 24 24" aria-hidden="true" style="' + n + '"><path d="' + r + '"/></svg>' : or(r);
}
const J1 = () => {
  var r;
  return !!((r = window.matchMedia) != null && r.call(window, "(prefers-reduced-motion: reduce)").matches);
}, ve = (r) => r != null && r !== "" && Number.isFinite(Number(r)), uh = /* @__PURE__ */ new Map(), fh = /* @__PURE__ */ new Map(), Ac = /* @__PURE__ */ new WeakMap(), Q1 = (r) => {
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
  const u = (n == null ? void 0 : n.number_format) === "none", b = { maximumFractionDigits: 2, ...i, ...u ? { useGrouping: !1 } : {} }, m = u ? "en-US" : Q1(n), w = JSON.stringify([m, b]);
  let T = uh.get(w);
  if (!T) {
    try {
      T = new Intl.NumberFormat(m, b);
    } catch {
      T = new Intl.NumberFormat(void 0, b);
    }
    uh.set(w, T);
  }
  return T.format(l);
}
const Jc = (r) => {
  var n;
  return ((n = r == null ? void 0 : r.locale) == null ? void 0 : n.language) || (r == null ? void 0 : r.language) || void 0;
};
function tg(r) {
  if (!r) return (/* @__PURE__ */ new Date("January 1, 2023 22:00:00")).toLocaleString().includes("10");
  if (Ac.has(r)) return Ac.get(r);
  const n = r.time_format, i = n === "language" || n === "system" || !n ? (/* @__PURE__ */ new Date("January 1, 2023 22:00:00")).toLocaleString(n === "language" ? r.language : void 0).includes("10") : n === "12";
  return Ac.set(r, i), i;
}
const Tu = (r) => {
  var n, i;
  return ((n = r == null ? void 0 : r.locale) == null ? void 0 : n.time_zone) === "server" && ((i = r == null ? void 0 : r.config) != null && i.time_zone) ? r.config.time_zone : void 0;
};
function Du(r, n) {
  const i = JSON.stringify([r, n]);
  let l = fh.get(i);
  if (!l) {
    try {
      l = new Intl.DateTimeFormat(r, n);
    } catch {
      l = new Intl.DateTimeFormat(void 0, { ...n, timeZone: void 0 });
    }
    fh.set(i, l);
  }
  return l;
}
const na = (r, n) => Du(Jc(n), { hour: "numeric", minute: "2-digit", hourCycle: tg(n == null ? void 0 : n.locale) ? "h12" : "h23", timeZone: Tu(n) }).format(r), mh = (r, n) => Du(Jc(n), { weekday: "short", timeZone: Tu(n) }).format(r), eg = (r, n) => r.toLocaleDateString(Jc(n), { weekday: "narrow" }), Ae = (r, n) => ve(n) ? oe(Math.round(Number(n)), r.locale) + "°" : "–", Lr = (r) => {
  const n = new Date(r);
  return n.setHours(0, 0, 0, 0), n;
}, $n = (r, n) => r.getFullYear() === n.getFullYear() && r.getMonth() === n.getMonth() && r.getDate() === n.getDate(), ya = Math.PI / 180, ag = 2440588, og = 2451545, Us = ya * 23.4397, rg = 149598e3, ng = -0.833 * ya, ig = 0.133 * ya, gh = 5 * Ze, Eu = (r) => r.getTime() / Ea - 0.5 + ag - og, Bu = (r, n) => Math.atan2(Math.sin(r) * Math.cos(Us) - Math.tan(n) * Math.sin(Us), Math.cos(r)), Pu = (r, n) => Math.asin(Math.sin(n) * Math.cos(Us) + Math.cos(n) * Math.sin(Us) * Math.sin(r)), sg = (r, n) => ya * (280.16 + 360.9856235 * r) - n, lg = (r, n, i) => Math.asin(Math.sin(n) * Math.sin(i) + Math.cos(n) * Math.cos(i) * Math.cos(r));
function Ru(r) {
  const n = ya * (357.5291 + 0.98560028 * r), i = ya * (1.9148 * Math.sin(n) + 0.02 * Math.sin(2 * n) + 3e-4 * Math.sin(3 * n)), l = n + i + ya * 102.9372 + Math.PI;
  return { ra: Bu(l, 0), dec: Pu(l, 0), dist: rg };
}
function Hu(r) {
  const n = ya * (218.316 + 13.176396 * r), i = ya * (134.963 + 13.064993 * r), l = ya * (93.272 + 13.22935 * r), u = n + ya * 6.289 * Math.sin(i), b = ya * 5.128 * Math.sin(l);
  return { ra: Bu(u, b), dec: Pu(u, b), dist: 385001 - 20905 * Math.cos(i) };
}
const Ou = (r, n, i, l) => {
  const u = Eu(n), b = r(u);
  return lg(sg(u, ya * -l) - b.ra, ya * i, b.dec);
}, Ys = (r, n, i) => Ou(Ru, r, n, i), cg = (r, n, i) => Ou(Hu, r, n, i);
function Nu(r, n, i, l) {
  const u = {};
  let b = i.getTime(), m = r(i) - n;
  for (let w = b + gh; w <= l.getTime(); w += gh) {
    const T = r(new Date(w)) - n;
    if (m < 0 != T < 0) {
      const E = new Date(b + (w - b) * m / (m - T));
      T > 0 ? u.rise ?? (u.rise = E) : u.set ?? (u.set = E);
    }
    b = w, m = T;
  }
  return u;
}
const Iu = (r) => {
  const n = Lr(r);
  return [n, new Date(n.getTime() + Ea)];
}, dg = (r, n, i) => Nu((l) => Ys(l, n, i), ng, ...Iu(r)), pg = (r, n, i) => Nu((l) => cg(l, n, i), ig, ...Iu(r));
function Lc(r) {
  const n = Eu(r), i = Ru(n), l = Hu(n), u = Math.acos(Math.sin(i.dec) * Math.sin(l.dec) + Math.cos(i.dec) * Math.cos(l.dec) * Math.cos(i.ra - l.ra)), b = Math.atan2(i.dist * Math.sin(u), l.dist - i.dist * Math.cos(u)), m = Math.atan2(Math.cos(i.dec) * Math.sin(i.ra - l.ra), Math.sin(i.dec) * Math.cos(l.dec) - Math.cos(i.dec) * Math.sin(l.dec) * Math.cos(i.ra - l.ra));
  return { fraction: (1 + Math.cos(b)) / 2, phase: 0.5 + 0.5 * b * (m < 0 ? -1 : 1) / Math.PI };
}
const hg = (r) => {
  const n = r * 28;
  return n < 0.5 || n > 27.5 ? "new_moon" : n < 6.5 ? "waxing_crescent" : n < 7.5 ? "first_quarter" : n < 13.5 ? "waxing_gibbous" : n < 14.5 ? "full_moon" : n < 20.5 ? "waning_gibbous" : n < 21.5 ? "last_quarter" : "waning_crescent";
}, Xn = (r) => {
  const n = r == null ? void 0 : r.config;
  return n && ve(n.latitude) && ve(n.longitude) ? { lat: Number(n.latitude), lon: Number(n.longitude) } : null;
};
function Un(r, n) {
  var E, S, D;
  const i = Xn(r), l = i ? dg(n, i.lat, i.lon) : {}, u = (E = r == null ? void 0 : r.states) == null ? void 0 : E["sun.sun"], b = Lr(n).getTime(), m = (N) => {
    const M = N ? new Date(N) : null;
    return M && Number.isFinite(M.getTime()) && Lr(M).getTime() === b ? M : null;
  }, w = m((S = u == null ? void 0 : u.attributes) == null ? void 0 : S.next_rising), T = m((D = u == null ? void 0 : u.attributes) == null ? void 0 : D.next_setting);
  return w && (l.rise = w), T && (l.set = T), l;
}
function ug(r) {
  var l;
  const n = (l = r == null ? void 0 : r.states) == null ? void 0 : l["sun.sun"];
  if ((n == null ? void 0 : n.state) === "below_horizon" || (n == null ? void 0 : n.state) === "above_horizon") return n.state === "below_horizon";
  const i = Xn(r);
  return i ? Ys(/* @__PURE__ */ new Date(), i.lat, i.lon) < 0 : !1;
}
const mn = (r) => !!r && r.state !== "unavailable" && r.state !== "unknown", Jn = (r, n) => {
  var l;
  const i = (l = r.entities) == null ? void 0 : l[n];
  return !i || !i.hidden && !i.entity_category;
}, Ve = (r, n, i) => {
  var l, u;
  for (const b of n) {
    const m = (l = r.states) == null ? void 0 : l[b];
    if (!mn(m)) continue;
    const w = (u = m.attributes) == null ? void 0 : u[i];
    if (w != null && w !== "") return { stateObj: m, value: w };
  }
}, fg = (r, n) => n.map((i) => {
  var l;
  return (l = r.states) == null ? void 0 : l[i];
}).find(mn), mg = (r, n, i) => n.map((l) => {
  var u;
  return (u = r.states) == null ? void 0 : u[l];
}).find((l) => {
  var u;
  return mn(l) && (((u = l.attributes) == null ? void 0 : u.supported_features) == null || Number(l.attributes.supported_features) & X1[i]);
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
function Vs(r, n, i, l) {
  try {
    if (typeof r.formatEntityAttributeValueToParts == "function") {
      const [u, ...b] = r.formatEntityAttributeValueToParts(n, i, l).map((m) => m.value);
      return { number: u, unit: b.join("").trim() };
    }
  } catch {
  }
  return { number: oe(l, r.locale), unit: Ar(r, n, i) };
}
function bh(r, n, i, l) {
  try {
    if (typeof r.formatEntityAttributeValue == "function") return r.formatEntityAttributeValue(n, i, l);
  } catch {
  }
  const u = Vs(r, n, i, l);
  return (u.number + " " + u.unit).trim();
}
function tr(r, n) {
  var l;
  try {
    if (typeof r.formatEntityState == "function") return r.formatEntityState(n);
  } catch {
  }
  const i = (l = n.attributes) == null ? void 0 : l.unit_of_measurement;
  return j1[n.state] || (i && ve(n.state) ? oe(n.state, r.locale) + " " + i : n.state);
}
function _r(r, n) {
  var i;
  try {
    if (typeof r.formatEntityName == "function") return r.formatEntityName(n, { type: "entity" });
  } catch {
  }
  return ((i = n.attributes) == null ? void 0 : i.friendly_name) || n.entity_id;
}
const vh = (r) => r < 3 ? "low" : r < 6 ? "moderate" : r < 8 ? "high" : r < 11 ? "very_high" : "extreme", Ps = (r) => Au.find(([, n]) => r <= n)[0];
function gg(r, n) {
  if (n === "Beaufort") return Math.round(r);
  const i = n ? Y1[n] : void 0;
  if (i === void 0) return;
  const l = Z1.findIndex((u) => r * i < u);
  return l === -1 ? 12 : l;
}
const wh = (r, n) => {
  const i = n ? K1[n] : void 0;
  return i === void 0 ? void 0 : r * i;
}, yh = (r) => Object.keys(r.states || {}).find((n) => {
  var i, l;
  return n.startsWith("sensor.") && ((l = (i = r.entities) == null ? void 0 : i[n]) == null ? void 0 : l.platform) === "moon";
}), Tc = (r) => Object.values(r.states || {}).filter((n) => {
  var i, l;
  return n.entity_id.startsWith("sensor.") && ((i = n.attributes) == null ? void 0 : i.device_class) === "precipitation" && ["total", "total_increasing"].includes(((l = n.attributes) == null ? void 0 : l.state_class) ?? "") && Jn(r, n.entity_id);
}).map((n) => n.entity_id).sort()[0];
function bg(r) {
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
const Fu = (r, n, i) => {
  var u, b, m;
  const l = (b = (u = r.entities) == null ? void 0 : u[i]) == null ? void 0 : b.platform;
  return !!l && !!((m = n[l]) != null && m.includes(U1));
};
function vg(r, n) {
  const i = /* @__PURE__ */ new Map();
  return Object.values(r.states || {}).filter((l) => {
    var u;
    return l.entity_id.startsWith("sensor.") && $s.includes(((u = l.attributes) == null ? void 0 : u.device_class) ?? "") && Jn(r, l.entity_id) && Fu(r, n, l.entity_id);
  }).sort((l, u) => l.entity_id.localeCompare(u.entity_id)).forEach((l) => {
    i.has(l.attributes.device_class) || i.set(l.attributes.device_class, l.entity_id);
  }), $s.map((l) => i.get(l)).filter(Boolean);
}
const wg = (r, n) => Object.values(r.states || {}).filter((i) => {
  var l, u;
  return i.entity_id.startsWith("sensor.") && Jn(r, i.entity_id) && Fu(r, n, i.entity_id) && (((u = (l = r.entities) == null ? void 0 : l[i.entity_id]) == null ? void 0 : u.translation_key) ?? i.entity_id).toLowerCase().includes("pollen");
}).map((i) => i.entity_id).sort();
function xh(r, n, i) {
  const l = Math.max(n - r, 1e-6), u = i[i.length - 1], b = i.find((E) => l / E <= 4) ?? u * Math.ceil(l / (4 * u)), m = Math.floor(r / b) * b;
  let w = Math.ceil(n / b) * b;
  w === m && (w = m + b);
  const T = [];
  for (let E = m; E <= w + b / 1e3; E += b) T.push(E);
  return { min: m, max: w, ticks: T };
}
const yg = (r, n, i) => {
  const l = (m) => [1, 3, 5].map((w) => parseInt(m.slice(w, w + 2), 16)), u = l(r), b = l(n);
  return "rgb(" + u.map((m, w) => Math.round(m + (b[w] - m) * i)).join(", ") + ")";
}, xg = (r, n, i, l) => {
  const u = i * Math.abs(1 - 2 * l), b = l < 0.5 ? 0 : 1;
  return "M " + r + " " + (n - i) + " A " + i + " " + i + " 0 0 0 " + r + " " + (n + i) + " A " + u + " " + i + " 0 0 " + b + " " + r + " " + (n - i) + " Z";
}, va = ({ icon: r, name: n, sub: i, visual: l, double: u, backdrop: b, cls: m, zone: w, callouts: T }) => '<div class="wbCard wbSquare' + (u ? " wbDouble" : "") + (b ? " wbHasBackdrop" : "") + (w != null ? " wbZoned" : "") + (m ? " " + m : "") + '">' + (b ? '<div class="wbBackdrop" aria-hidden="true">' + b + "</div>" : "") + '<div class="wbHead"><div class="wbChip wbPlain">' + Lu(r) + '</div><div class="wbText"><span class="wbName">' + At(n) + "</span>" + (i ? '<span class="wbSub">' + At(i) + "</span>" : "") + "</div></div>" + (w != null ? '<div class="wbZone">' + w + "</div>" + (T != null && T.length ? '<div class="wbCallouts">' + T.slice(0, 3).map((E) => Array.isArray(E) ? '<span class="wbCallout"><span>' + At(E[0]) + "</span><span>" + At(E[1]) + "</span></span>" : '<span class="wbCallout wbAdvice"><span>' + At(E) + "</span></span>").join("") + "</div>" : "") : '<div class="wbVisual">' + l + "</div>") + "</div>", Rs = (r) => '<div class="wbZoneM">' + r + "</div>", Qa = (r, n) => '<div class="wbValue"><span class="wbNum">' + At(r) + "</span>" + (n ? '<span class="wbUnitV">' + At(n) + "</span>" : "") + "</div>";
function kg(r) {
  const n = r.max - r.min || 1, i = (w) => 100 - (Math.min(r.max, Math.max(r.min, w)) - r.min) / n * 100, l = (w) => w / qi * 100 + "%", u = (w) => w.map((T) => T.t + "," + i(T.v)).join(" "), b = r.kind === "line" ? r.points : [];
  let m = '<div class="wbDayChart"><div class="wbDcSun">' + r.sun.map((w) => '<span class="wbDcSunMark" style="left:' + l(w.t) + '">' + or(w.rise ? ce.sunsetUp : ce.sunsetDown) + At(w.label) + "</span>").join("") + "</div>";
  return m += '<div class="wbDcY">' + r.ticks.map((w) => '<span style="top:' + i(w) + '%">' + At(r.format(w)) + "</span>").join("") + "</div>", m += '<div class="wbDcPlot"><svg viewBox="0 0 ' + qi + ' 100" preserveAspectRatio="none">' + r.night.map(([w, T]) => '<rect class="wbDcNight" x="' + w + '" y="0" width="' + (T - w) + '" height="100"></rect>').join("") + r.ticks.map((w) => '<line class="wbDcGrid" x1="0" x2="' + qi + '" y1="' + i(w) + '" y2="' + i(w) + '" vector-effect="non-scaling-stroke"></line>').join("") + r.sun.map((w) => '<line class="wbDcSunLine" x1="' + w.t + '" x2="' + w.t + '" y1="0" y2="100" vector-effect="non-scaling-stroke"></line>').join("") + (r.past && r.past.length > 1 ? '<polyline class="wbDcPast" points="' + u(r.past) + '" vector-effect="non-scaling-stroke"></polyline>' : "") + (b.length > 1 ? '<polygon class="wbDcArea" points="' + b[0].t + ",100 " + u(b) + " " + b[b.length - 1].t + ',100"></polygon><polyline class="wbDcLine" points="' + u(b) + '" vector-effect="non-scaling-stroke"></polyline>' : "") + (r.now ? '<line class="wbDcNow" x1="' + r.now.t + '" x2="' + r.now.t + '" y1="0" y2="100" vector-effect="non-scaling-stroke"></line>' : "") + "</svg>" + (r.kind === "bars" ? r.points.filter((w) => w.v > 0).map((w) => '<i class="wbDcBar" style="left:' + l(w.t + 12) + ";width:" + l(36) + ";height:" + (100 - i(w.v)) + '%"></i>').join("") : "") + (r.now && r.kind === "line" ? '<i class="wbDcDot" style="left:' + l(r.now.t) + ";top:" + i(r.now.v) + '%"></i>' : "") + (r.peak ? '<span class="wbDcPeak" style="left:' + l(r.peak.t) + ";top:" + i(r.peak.v) + '%">' + At(r.peak.label) + "</span>" : "") + (r.note ? '<span class="wbDcNote">' + At(r.note) + "</span>" : "") + "</div>", m += '<div class="wbDcX">' + r.hours.map((w) => '<span class="' + (w.minor ? "wbMinor" : "") + '" style="left:' + l(w.t) + '">' + At(w.label) + "</span>").join("") + "</div></div>", m;
}
function kh(r, n, i = 120, l = 300) {
  const m = r.map((H) => H.value), w = Math.min(...m), T = Math.max(...m), E = T - w || 1, S = (H) => H / (r.length - 1) * l, D = (H) => 18 + (1 - (H - w) / E) * (i - 18 - 18), N = r.map((H, et) => [S(et), D(H.value)]), M = N.length > 2 ? ku(N) : "M" + N.map((H) => H[0].toFixed(1) + " " + H[1].toFixed(1)).join("L"), Y = m.indexOf(T), X = m.indexOf(w), j = (H) => H === 0 ? "start" : H === r.length - 1 ? "end" : "middle";
  return '<svg class="wbChart" viewBox="0 0 ' + l + " " + i + '" aria-hidden="true">' + Mu(l, 18, i - 18) + ('<path class="wbArea" d="' + M + "L" + l + " " + (i - 18) + "L0 " + (i - 18) + 'Z"></path>') + '<path class="wbLine" d="' + M + '" vector-effect="non-scaling-stroke"></path><text x="' + S(Y) + '" y="' + (D(T) - 6) + '" text-anchor="' + j(Y) + '">' + At(n(T)) + '</text><text x="' + S(X) + '" y="' + (D(w) + 14) + '" text-anchor="' + j(X) + '">' + At(n(w)) + '</text><text x="0" y="' + i + '" text-anchor="start">' + At(r[0].label) + '</text><text x="' + l + '" y="' + i + '" text-anchor="end">' + At(r[r.length - 1].label) + "</text></svg>";
}
function Mg(r, n) {
  const b = r.map((D) => D.value).concat([]), m = Math.min(...b) - 2, w = Math.max(...b) + 1, T = w - m || 1, E = 300 / r.length, S = (D) => (1 - (D - m) / T) * 104;
  return '<svg class="wbChart" viewBox="0 0 300 120" aria-hidden="true">' + r.map((D, N) => '<rect class="wbBar' + (D.now ? " wbNowBar" : "") + '" x="' + (N * E + E * 0.2) + '" y="' + S(D.value) + '" width="' + E * 0.6 + '" height="' + (104 - S(D.value)) + '" rx="6"></rect><text x="' + (N * E + E / 2) + '" y="120" text-anchor="middle">' + At(D.label) + "</text>").join("") + "</svg>";
}
const Sg = [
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
], _g = [[60, 92, 2.2], [72, 98, 1.6], [48, 100, 1.5], [85, 88, 1.8], [38, 92, 1.3], [66, 84, 1.2], [95, 80, 1.3], [25, 40, 1.4], [82, 30, 1.3], [55, 108, 1.2]], Mh = [[54.4, 95, 1.8], [44.5, 56.6, 1.5], [33.5, 56.6, 1.1], [23.7, 40.1, 1.1]], Cg = [[30, 62], [48, 48], [72, 60], [96, 82], [86, 112], [30, 108], [16, 86]];
let Ag = 0;
function Sh(r, { getHass: n, entityId: i, style: l = "bitmap", motion: u = !0, cards: b, onOpen: m, hoursWindow: w, radarSource: T } = {}) {
  var Tn, co;
  const E = "wb" + ++Ag + "-", S = document.createElement("div");
  S.className = "wb", S.dataset.style = l;
  const D = document.createElement("div");
  D.className = "wbBento", S.appendChild(D), r.replaceChildren(S);
  const N = document.createElement("div");
  N.className = "wb wbPopup", N.dataset.style = l, N.hidden = !0;
  const M = ["aq_tile", "pollen_tile", "radar_tile"], Y = ["current", "hourly", "sun", "pollen_tile", "moon", "uv_index", "aq_tile", "humidity", "pressure", "wind", "visibility", "radar_tile", "compared_to_average", "precipitation", "air_quality"].filter((p) => !b || b.includes(p)), X = { current: "wide", hourly: "wide", compared_to_average: "double" }, j = ["sun", "moon", "uv_index", "aq_tile", "pollen_tile", "humidity", "pressure", "wind"], H = {};
  Y.forEach((p) => {
    const g = document.createElement("div");
    g.className = "wbItem", g.dataset.card = p, g.dataset.size = X[p] || "tile", g.hidden = !0, j.includes(p) && (g.dataset.xl = ""), D.appendChild(g), H[p] = { el: g, html: null };
  });
  let et = !1, rt = null, ut = 0, tt = -1, V = !1, z = null, nt = "";
  const mt = "homecore-next-view", Lt = (() => {
    try {
      return localStorage.getItem(mt);
    } catch {
      return null;
    }
  })(), dt = { graph: void 0, range: { preset: "day" }, picking: !1, openDay: void 0, opener: void 0, dayMode: "temperature", hourlyMode: "temperature", hourlyView: Lt === "bars" ? "bars" : "strip", aq: void 0 }, U = { todayHistory: void 0, rain: void 0, temperatureHistory: void 0, pressureHistory: void 0, aqHistory: void 0, categories: void 0, lastFetch: 0 };
  let It = /* @__PURE__ */ new Date(), K = /* @__PURE__ */ new Date();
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
  function yt(p, g, v) {
    var P;
    if (typeof ((P = p.connection) == null ? void 0 : P.subscribeMessage) != "function") return;
    const x = { entityId: v };
    try {
      x.unsub = Promise.resolve(p.connection.subscribeMessage((G) => {
        et || ct[g] !== x || (G != null && G.forecast ? vt[g] = { entityId: v, forecast: G.forecast } : delete vt[g], jr());
      }, { type: "weather/subscribe_forecast", forecast_type: g, entity_id: v }));
    } catch (G) {
      x.unsub = Promise.reject(G);
    }
    x.unsub.catch(() => {
      ct[g] === x && delete ct[g];
    }), ct[g] = x;
  }
  function Mt(p, g) {
    var v;
    for (const x of ["daily", "hourly"]) {
      const P = mg(p, g, x);
      ((v = ct[x]) == null ? void 0 : v.entityId) !== (P == null ? void 0 : P.entity_id) && (pt(x), P && yt(p, x, P.entity_id));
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
  async function Jt(p, g) {
    var Z, Q, $;
    const v = Ve(p, g, "pressure");
    if (!v) return;
    const x = v.stateObj.entity_id, P = await Ut(p, x, new Date(Date.now() - 3 * le)), G = ($ = (Q = (Z = P == null ? void 0 : P[x]) == null ? void 0 : Z.find((at) => {
      var lt;
      return typeof ((lt = at.a) == null ? void 0 : lt.pressure) == "number";
    })) == null ? void 0 : Q.a) == null ? void 0 : $.pressure;
    U.pressureHistory = typeof G == "number" ? { entityId: x, value: G } : void 0;
  }
  async function Me(p, g) {
    var Q;
    const v = Ve(p, g, "temperature");
    if (!v) return;
    const x = v.stateObj.entity_id, P = Lr(/* @__PURE__ */ new Date()), G = await Ut(p, x, new Date(P.getTime() - R1 * Ea)), Z = /* @__PURE__ */ new Map();
    for (const $ of (G == null ? void 0 : G[x]) ?? []) {
      const at = (Q = $.a) == null ? void 0 : Q.temperature, lt = new Date(($.lc ?? $.lu) * 1e3);
      if (typeof at != "number" || lt >= P) continue;
      const xt = lt.toDateString();
      Z.set(xt, Math.max(Z.get(xt) ?? -1 / 0, at));
    }
    U.temperatureHistory = { entityId: x, dailyHighs: [...Z.values()], days: [...Z.entries()].map(([$, at]) => ({ date: new Date($), high: at })) };
  }
  async function ht(p) {
    const g = Tc(p);
    if (!g) return;
    const v = await p.callWS({ type: "recorder/statistic_during_period", statistic_id: g, rolling_window: { duration: { hours: 24 } } });
    U.rain = { entityId: g, change: (v == null ? void 0 : v.change) ?? void 0 };
  }
  function Br() {
    const p = n == null ? void 0 : n();
    if (!p || et || typeof p.callWS != "function") return;
    const g = Fa(p);
    U.lastFetch = Date.now(), [Jt(p, g), Me(p, g), ht(p)].forEach((v) => v.then(() => jr(), () => {
    }));
  }
  async function Pr() {
    const p = n == null ? void 0 : n();
    if (!p) return;
    const g = Ve(p, Fa(p), "temperature");
    if (!g) return;
    const v = g.stateObj.entity_id, x = Lr(/* @__PURE__ */ new Date());
    try {
      const P = await Ut(p, v, x), G = (Z) => ((P == null ? void 0 : P[v]) ?? []).map((Q) => {
        var $;
        return { time: Q.lu * 1e3, value: ($ = Q.a) == null ? void 0 : $[Z] };
      }).filter((Q) => typeof Q.value == "number");
      U.todayHistory = { day: x.toDateString(), fetched: Date.now(), temperature: G("temperature"), humidity: G("humidity") }, jr();
    } catch {
    }
  }
  async function Ia(p) {
    const g = n == null ? void 0 : n();
    if (g)
      try {
        const v = await Ut(g, p, new Date(Date.now() - 24 * le), !0), x = ((v == null ? void 0 : v[p]) ?? []).filter((G) => ve(G.s)), P = Math.max(1, Math.ceil(x.length / 48));
        U.aqHistory = { entityId: p, points: x.filter((G, Z) => Z % P === 0).map((G) => ({ label: na(new Date(G.lu * 1e3), g), value: Number(G.s) })) }, jr();
      } catch {
      }
  }
  function ua(p) {
    U.categories === void 0 && (U.categories = null, Promise.resolve().then(() => p.callWS({ type: "integration/descriptions" })).then((g) => {
      U.categories = bg(g);
    }, () => {
      U.categories = {};
    }).then(() => jr()));
  }
  function Fa(p) {
    var v;
    const g = Object.keys(p.states || {}).filter((x) => x.startsWith("weather.") && Jn(p, x)).sort();
    return i && ((v = p.states) != null && v[i]) ? [i, ...g.filter((x) => x !== i)] : g;
  }
  const Vt = (p) => U.categories ? { air: vg(p, U.categories), pollen: wg(p, U.categories) } : { air: [], pollen: [] };
  function ye(p, g, v, x) {
    if (l === "line") return '<span class="wbWx wbS' + g + ' wbLineIcon" aria-hidden="true">' + Cc(p, v || p === "clear-night") + "</span>";
    if (l === "smooth") {
      const P = bu(p, g === 90, v, E + "g-" + x);
      return '<span class="wbWx wbS' + g + " wb" + P.k[0].toUpperCase() + P.k.slice(1) + (P.night ? " wbNight" : "") + '" aria-hidden="true">' + P.svg + "</span>";
    }
    return '<span class="wbWx wbS' + g + '" aria-hidden="true"><canvas data-wb-wx="' + At(ru(p, v)) + '" data-size="' + g + '"></canvas></span>';
  }
  const xo = () => O("daily").filter((p) => p.templow != null).slice(0, C1);
  function oo(p, g) {
    const v = new Date(g.datetime), x = /* @__PURE__ */ new Date();
    return $n(v, x) ? kt.today : $n(v, new Date(x.getTime() + Ea)) ? kt.tomorrow : mh(v, p);
  }
  const zi = (p, g, v) => v === 0 ? oo(p, g) : mh(new Date(g.datetime), p);
  function bn(p, g) {
    var lt, xt, Ft, Ht;
    const v = fg(p, g);
    if (!v) return "";
    const x = xo(), P = dt.openDay !== void 0 ? x[dt.openDay] : void 0, G = Ve(p, g, "temperature"), Z = x[0], Q = Z && $n(new Date(Z.datetime), /* @__PURE__ */ new Date()), $ = ((xt = (lt = p.config) == null ? void 0 : lt.unit_system) == null ? void 0 : xt.temperature) || ((Ft = v.attributes) == null ? void 0 : Ft.temperature_unit) || "";
    let at = '<div class="wbCard wbWeather' + (P ? " wbIsOpen" : "") + '"><div class="wbClosed"' + (P ? " inert" : "") + '><div class="wbNow">' + (m ? '<button class="wbCurrent wbOpenPage" data-wb="open-page" data-wb-focus="open-page" aria-label="' + At(kt.openPage) + '">' : '<div class="wbCurrent">') + ye(v.state, 90, ug(p), "now") + '<div class="wbTempBlock">' + (G && ve(G.value) ? '<div class="wbTemp"><span class="wbDeg">' + At(oe(Math.round(Number(G.value)), p.locale)) + '</span><span class="wbUnit">' + At($) + "</span></div>" : "") + '<div class="wbPlace">' + At(((Ht = p.config) == null ? void 0 : Ht.location_name) ?? "") + "</div></div>" + (m ? "</button>" : "</div>") + '<div class="wbCondition"><div class="wbCondName">' + At(tr(p, v)) + "</div>" + (Q && Z.templow != null ? '<div class="wbRange">' + At(ca(kt.range, { high: Ae(p, Z.temperature), low: Ae(p, Z.templow) })) + "</div>" : "") + "</div></div>";
    if (at += _t(p) + Rr(p), x.length) {
      const Et = Q && G && ve(G.value) ? Ae(p, G.value) : "", Ot = (Rt, ft, qt) => Rt === 0 && Et ? '<span class="wbAsDay">' + At(ft) + '</span><span class="wbAsNow">' + At(qt) + "</span>" : At(ft);
      at += '<div class="wbColumns" role="list">' + x.map((Rt, ft) => '<button class="wbColumn" role="listitem" data-wb="day" data-index="' + ft + '" data-wb-focus="col-' + ft + '"><span class="wbDay">' + Ot(ft, zi(p, Rt, ft), kt.now) + "</span>" + ye(Rt.condition ?? "cloudy", 60, !1, "col" + ft) + '<span class="wbTemps"><span class="wbHi">' + Ot(ft, Ae(p, Rt.temperature), Et) + '</span><span class="wbLo">' + At(Ae(p, Rt.templow)) + "</span></span></button>").join("") + "</div>", at += '<div class="wbHalves" role="list">' + x.map((Rt, ft) => '<button class="wbTile" role="listitem" data-wb="day" data-index="' + ft + '" data-wb-focus="half-' + ft + '">' + ye(Rt.condition ?? "cloudy", 40, !1, "half" + ft) + '<span class="wbText"><span class="wbName">' + At(oo(p, Rt)) + '</span><span class="wbSub">' + At(ca(kt.highLow, { high: Ae(p, Rt.temperature), low: Ae(p, Rt.templow) })) + "</span></span></button>").join("") + "</div>";
    }
    return at + "</div>" + (P ? vn(p, g, P) : "") + "</div>";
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
  }, qa = {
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
    const g = Date.now(), v = O("hourly").filter((xt) => new Date(xt.datetime).getTime() > g - le).slice(0, 13);
    if (v.length < 2) return "";
    const x = (xt) => na(new Date(xt.datetime), p), P = (xt) => No[xt.condition] || "", G = (xt) => qa[xt.condition] || xt.condition;
    let Z = P(v[0]);
    if (!Z) return "";
    let Q = v[0], $ = 0;
    for (const xt of v.slice(1))
      $ === 2 || G(xt) === G(Q) || !P(xt) || (Z += ($ ? " and " : ", ") + P(xt) + " from " + x(xt), Q = xt, $++);
    const at = Number(v[0].temperature), lt = v.filter((xt) => ve(xt.temperature));
    if (ve(at) && lt.length) {
      const xt = lt.reduce((Ht, Et) => Number(Et.temperature) < Number(Ht.temperature) ? Et : Ht), Ft = lt.reduce((Ht, Et) => Number(Et.temperature) > Number(Ht.temperature) ? Et : Ht);
      at - Number(xt.temperature) >= 3 ? Z += ", down to " + Ae(p, xt.temperature) + " by " + x(xt) : Number(Ft.temperature) - at >= 3 && (Z += ", up to " + Ae(p, Ft.temperature) + " by " + x(Ft));
    }
    return Z[0].toUpperCase() + Z.slice(1) + ".";
  }
  const _t = (p) => {
    const g = Gi(p);
    return g ? '<div class="wbSummary"><p class="wbSummaryText">' + At(g) + "</p></div>" : "";
  };
  function Rr(p) {
    const [g, v] = Ds[w == null ? void 0 : w()] || Ds.day, x = Date.now(), P = O("hourly").filter((G) => {
      const Z = new Date(G.datetime), Q = Z.getHours();
      return Z.getTime() > x - le / 2 && Q >= g && Q < v && ve(G.temperature);
    }).slice(0, 4);
    return P.length ? '<div class="wbNextHours" role="list">' + P.map((G, Z) => '<div class="wbHour" role="listitem"><span class="wbHourTime">' + At(na(new Date(G.datetime), p)) + "</span>" + ye(G.condition ?? "cloudy", 40, G.is_daytime === !1, "hr" + Z) + '<span class="wbHourTemp">' + At(Ae(p, G.temperature)) + "</span></div>").join("") + "</div>" : "";
  }
  function Qn(p) {
    const g = p.getTime(), v = Date.now() - le;
    return O("hourly").filter((x) => {
      const P = new Date(x.datetime).getTime();
      return P >= g && P < g + Ea && P > v;
    });
  }
  function $i(p) {
    if (!p.length) return ["temperature"];
    const g = ["temperature"];
    return p.some((v) => v.precipitation != null || v.precipitation_probability != null) && g.push("precipitation"), p.some((v) => v.humidity != null) && g.push("humidity"), g;
  }
  function vn(p, g, v) {
    const x = Lr(new Date(v.datetime)), P = Qn(x), G = $i(P), Z = G.includes(dt.dayMode) ? dt.dayMode : "temperature", Q = ($) => $ === "humidity" ? kt.humidity : kt.modes[$];
    return '<div class="wbOpen" data-wb-open="day"><div class="wbOpenHead">' + ye(v.condition ?? "cloudy", 40, !1, "open") + '<div class="wbText"><span class="wbName">' + At(oo(p, v)) + '</span><span class="wbSub">' + At(ca(kt.highLow, { high: Ae(p, v.temperature), low: Ae(p, v.templow) })) + '</span></div><button class="wbBack" title="' + At(kt.back) + '" data-wb="close-day" data-wb-focus="back-day">' + or(ce.back) + "</button></div>" + (G.length > 1 ? '<div class="wbDayTabs"><div class="wbSegments" role="group">' + G.map(($) => '<button aria-pressed="' + ($ === Z) + '" data-wb="day-mode" data-mode="' + $ + '" data-wb-focus="day-mode-' + $ + '">' + At(Q($)) + "</button>").join("") + "</div></div>" : "") + '<div class="wbGraph">' + kg(Hr(p, g, x, P, Z)) + "</div></div>";
  }
  function Hr(p, g, v, x, P) {
    var sa;
    const G = v.getTime(), Z = Date.now(), Q = $n(v, /* @__PURE__ */ new Date()), $ = (te) => (te - G) / Ze, at = (te) => na(new Date(te), p), lt = (te) => new Date(te.datetime).getTime(), xt = [0, 3, 6, 9, 12, 15, 18, 21].map((te) => ({ t: te * 60, label: at(G + te * le), minor: te % 6 !== 0 })), { rise: Ft, set: Ht } = Un(p, v), Et = [], Ot = [];
    Ft && (Et.push({ t: $(Ft.getTime()), label: at(Ft.getTime()), rise: !0 }), Ot.push([0, $(Ft.getTime())])), Ht && (Et.push({ t: $(Ht.getTime()), label: at(Ht.getTime()), rise: !1 }), Ot.push([$(Ht.getTime()), qi]));
    const Rt = Xn(p);
    !Ft && !Ht && Rt && Ys(new Date(G + Ea / 2), Rt.lat, Rt.lon) < 0 && Ot.push([0, qi]);
    const ft = Q ? $(Z) : void 0, qt = { hours: xt, sun: Et, night: Ot };
    if (!x.length && !Q) return { ...qt, kind: "line", points: [], min: 0, max: 1, ticks: [], format: String, note: kt.noHourly };
    if (P === "precipitation") {
      const te = x.some((aa) => aa.precipitation_probability != null), _a = x.map((aa) => ({ t: $(lt(aa)), v: Number((te ? aa.precipitation_probability : aa.precipitation) ?? 0) })), gr = Ar(p, st(p, "hourly"), "precipitation"), Dn = Math.max(0, ..._a.map((aa) => aa.v)), Yr = te ? 100 : xh(0, Math.max(Dn, 1), [0.5, 1, 2, 5, 10]).max, br = (aa) => te ? oe(aa, p.locale) + "%" : oe(aa, p.locale, { maximumFractionDigits: 1 }) + " " + gr, vr = _a.find((aa) => aa.v === Dn);
      return {
        ...qt,
        kind: "bars",
        points: _a,
        min: 0,
        max: Yr,
        ticks: [0, Yr / 2, Yr],
        format: br,
        now: ft !== void 0 ? { t: ft, v: 0 } : void 0,
        peak: vr && Dn > 0 ? { t: vr.t + 30, v: vr.v, label: br(vr.v) } : void 0,
        note: Dn > 0 ? void 0 : kt.noRain
      };
    }
    const Wt = P === "humidity" ? "humidity" : "temperature", Ee = x.filter((te) => te[Wt] != null && (!Q || lt(te) >= Z)).map((te) => ({ t: $(lt(te)), v: Number(te[Wt]) }));
    let Tt, fe = [];
    if (ft !== void 0) {
      const te = Ve(p, g, Wt);
      te && ve(te.value) && (Tt = { t: ft, v: Number(te.value) }, Ee.unshift(Tt)), fe = (((sa = U.todayHistory) == null ? void 0 : sa.day) === v.toDateString() ? U.todayHistory[Wt] : []).filter((gr) => gr.time <= Z).map((gr) => ({ t: Math.max(0, $(gr.time)), v: gr.value })), Tt && fe.length && fe.push(Tt);
    }
    const me = [...fe, ...Ee];
    if (!me.length) return { ...qt, kind: "line", points: [], min: 0, max: 1, ticks: [], format: String, note: kt.noHourly };
    const Sa = me.map((te) => te.v), _o = xh(Math.min(...Sa), Math.max(...Sa), Wt === "humidity" ? [5, 10, 20, 25] : [1, 2, 5, 10]);
    Wt === "humidity" && (_o.min = Math.max(0, _o.min), _o.max = Math.min(100, _o.max), _o.ticks = _o.ticks.filter((te) => te >= 0 && te <= 100));
    const ss = Wt === "humidity" ? (te) => oe(te, p.locale) + "%" : (te) => Ae(p, te), mi = Wt === "temperature" ? me.reduce((te, _a) => _a.v > te.v ? _a : te) : void 0;
    return { ...qt, kind: "line", points: Ee, past: fe, ..._o, format: ss, now: Tt, peak: mi ? { ...mi, label: ss(mi.v) } : void 0 };
  }
  function Se(p) {
    const g = ["temperature"];
    return p.some((v) => v.precipitation_probability != null || v.precipitation != null) && g.push("precipitation"), p.some((v) => v.wind_speed != null) && g.push("wind"), g;
  }
  function wn(p, g, v = rh) {
    var G, Z;
    const x = O("daily"), P = [];
    for (let Q = 0; Q < v; Q++) for (const $ of [!1, !0]) {
      const at = p.getTime() + (Q * 24 + ($ ? 12 : 0)) * le, lt = at + 12 * le, xt = {};
      g.forEach((Ht) => {
        const Et = new Date(Ht.datetime).getTime();
        Ht.condition && Et >= at && Et < lt && (xt[Ht.condition] = (xt[Ht.condition] ?? 0) + (B1.has(Ht.condition) ? 2 : 1));
      });
      let Ft = (G = Object.entries(xt).sort((Ht, Et) => Et[1] - Ht[1])[0]) == null ? void 0 : G[0];
      if (!Ft) {
        const Ht = new Date(at).toDateString();
        Ft = ((Z = x.find((Et) => new Date(Et.datetime).toDateString() === Ht)) == null ? void 0 : Z.condition) ?? "cloudy";
      }
      P.push({ cond: $ && Ft === "sunny" ? "clear-night" : Ft, night: $ });
    }
    return P;
  }
  function Wa(p, g, v) {
    const x = st(p, "hourly"), P = g.precipitation_probability != null ? oe(g.precipitation_probability, p.locale) + "%" : "", G = g.precipitation ? oe(g.precipitation, p.locale) + " " + Ar(p, x, "precipitation") : "";
    switch (v) {
      case "precipitation":
        return P ? [P, G] : [G || "–", ""];
      case "wind":
        return g.wind_speed != null ? [oe(Math.round(g.wind_speed), p.locale), Ar(p, x, "wind_speed")] : ["–", ""];
      default:
        return [Ae(p, g.temperature), (g.precipitation_probability ?? 0) >= 20 ? P : ""];
    }
  }
  function Qt(p, g, v) {
    const [x, P] = Ds[w == null ? void 0 : w()] || Ds.day, G = [];
    for (let Z = 0; Z < 4 && G.length < 3; Z++) {
      const Q = /* @__PURE__ */ new Date();
      Q.setHours(0, 0, 0, 0), Q.setDate(Q.getDate() + Z);
      const $ = new Date(Q);
      $.setHours(P, 0, 0, 0), Q.setHours(x, 0, 0, 0), !($.getTime() <= v || !g.some((at) => {
        const lt = new Date(at.datetime).getTime();
        return lt >= Q.getTime() && lt <= $.getTime();
      })) && G.push({ a: Q.getTime(), b: $.getTime(), label: oo(p, { datetime: Q.toISOString() }) });
    }
    return G;
  }
  function Io(p, g, v, x, P, G) {
    const Z = (v.b - g.a) / le, Q = (ft) => ((ft - g.a) / le).toFixed(3), $ = 80, at = 32, lt = [];
    for (const ft = new Date(g.a - Ea); ft.getTime() < v.b + Ea; ft.setDate(ft.getDate() + 1)) {
      const { rise: qt, set: Wt } = Un(p, new Date(ft));
      qt && Wt && lt.push({ rise: qt.getTime(), set: Wt.getTime() });
    }
    const xt = (ft, qt) => $ - ($ - at) * Math.sin(Math.PI * (qt - ft.rise) / (ft.set - ft.rise)), Ft = (ft) => !lt.some((qt) => ft >= qt.rise && ft <= qt.set);
    let Ht = "", Et = "", Ot = "";
    lt.forEach((ft, qt) => {
      const Wt = [];
      for (let Tt = ft.rise; Tt <= ft.set; Tt += 15 * Ze) Wt.push(Q(Tt) + "," + xt(ft, Tt).toFixed(2));
      Wt.push(Q(ft.set) + "," + $), Ht += '<polyline class="wbLineArc" points="' + Wt.join(" ") + '"/>';
      const Ee = lt[qt + 1];
      Ee && (Ht += '<rect class="wbLineNight" x="' + Q(ft.set) + '" y="0" width="' + ((Ee.rise - ft.set) / le).toFixed(3) + '" height="100"/>'), [[ft.rise, "↑"], [ft.set, "↓"]].forEach(([Tt, fe]) => {
        Tt < g.a || Tt > v.b || (Et += '<line class="wbLineEdge" x1="' + Q(Tt) + '" x2="' + Q(Tt) + '" y1="0" y2="100"/>', Ot += '<span class="wbLineTime" style="left:' + G(Tt) + '">' + fe + " " + At(na(new Date(Tt), p)) + "</span>");
      });
    });
    const Rt = lt.find((ft) => P >= ft.rise && P <= ft.set);
    return '<svg class="wbLineArt" viewBox="0 0 ' + Z + ' 100" preserveAspectRatio="none" aria-hidden="true">' + Ht + Et + '<line class="wbLineHorizon" x1="0" x2="' + Z + '" y1="' + $ + '" y2="' + $ + '"/></svg>' + Ot + (Rt ? '<span class="wbLineNow" style="left:' + G(P) + ";top:" + xt(Rt, P) + '%">' + Cc("sunny", !1) + "</span>" : "") + x.filter((ft) => ft.entry && !ft.now).map((ft) => '<span class="wbLineGlyph' + ft.edge + '" style="left:' + G(ft.t) + '">' + Cc(ft.entry.condition ?? "cloudy", Ft(ft.t)) + "</span>").join("");
  }
  function ti(p, g) {
    delete it.hourly;
    const v = dt.hourlyView === "bars" ? "bars" : "strip", x = '<div class="wbHeader"><h2 class="wbTitle">' + At(v === "bars" ? kt.nextDays : kt.nextHours) + '</h2><div class="wbSegments wbViews" role="group" aria-label="' + At(kt.showAs) + '">' + ["strip", "bars"].map((Tt) => '<button aria-pressed="' + (Tt === v) + '" data-wb="hourly-view" data-view="' + Tt + '" data-wb-focus="hourly-view-' + Tt + '">' + At(kt.views[Tt]) + "</button>").join("") + "</div></div>";
    if (v === "bars") return Ba(p, g, x);
    const P = O("hourly"), G = Math.floor(Date.now() / Ze) * Ze, Z = P.filter((Tt) => new Date(Tt.datetime).getTime() > G - le);
    if (!Z.length) return "";
    const Q = Se(Z), $ = Q.includes(dt.hourlyMode) ? dt.hourlyMode : "temperature", at = Qt(p, P, G);
    if (!at.length) return "";
    const lt = at[0], xt = at[at.length - 1], Ft = (lt.b - lt.a) / le, Ht = (Tt) => "calc(var(--wb-u) * " + ((Tt - lt.a) / le).toFixed(3) + ")", Et = new Date(lt.a);
    Et.setHours(6, 0, 0, 0), Et.getTime() > lt.a && Et.setDate(Et.getDate() - 1);
    const Ot = Math.ceil((xt.b - Et.getTime()) / Ea);
    l !== "line" && (it.hourly = { segs: wn(Et, P, Ot), seed: Et.getDate(), columns: Ot });
    const Rt = (Tt) => Tt === lt.a ? " wbFirst" : Tt === xt.b ? " wbLast" : "", ft = [];
    for (let Tt = lt.a; Tt < xt.b; ) {
      const fe = new Date(Tt);
      fe.setHours(24, 0, 0, 0);
      const me = Math.min(fe.getTime(), xt.b);
      ft.push({ a: Tt, b: me, label: oo(p, { datetime: new Date(Tt).toISOString() }), page: at.find((Sa) => Sa.a >= Tt && Sa.a < me) || at.find((Sa) => Sa.a < me && Sa.b > Tt) }), Tt = me;
    }
    const qt = G > lt.a && G < xt.b ? Math.floor((G - lt.a) / (2 * le)) * 2 : 0, Wt = [];
    for (let Tt = lt.a; Tt <= xt.b; Tt += le) {
      const fe = new Date(Tt), me = Rt(Tt);
      !me && fe.getHours() % L1 || !me && (Math.abs(lt.a - Tt) < 2 * le || Math.abs(xt.b - Tt) < 2 * le) || G >= lt.a && Math.abs(Tt - G) < 1.5 * le && !me || Wt.push({ t: Tt, edge: me, label: na(fe, p), entry: Tt >= G - le ? P.find((Sa) => new Date(Sa.datetime).getTime() === Tt) : void 0 });
    }
    G > lt.a && G < lt.b && Wt.push({ t: G, edge: G - lt.a < le ? " wbFirst" : lt.b - G < le ? " wbLast" : "", label: kt.now, entry: Z[0], now: !0 });
    const Ee = (Tt, fe) => '<span class="wbMark' + Tt.edge + (Tt.now ? " wbNowMark" : "") + '" style="left:' + Ht(Tt.t) + '">' + fe + "</span>";
    return '<div class="wbCard wbHc wbHourly">' + x + (Q.length > 1 ? '<div class="wbTabs"><div class="wbSegments" role="group">' + Q.map((Tt) => '<button aria-pressed="' + (Tt === $) + '" data-wb="hourly-mode" data-mode="' + Tt + '" data-wb-focus="hourly-mode-' + Tt + '">' + At(kt.modes[Tt]) + "</button>").join("") + "</div></div>" : "") + '<div class="wbStripScroll wbPaged" tabindex="0" aria-label="' + At(kt.nextHours) + '" data-span="' + Ft + '" data-start="' + qt + '"><div class="wbStrip" style="--wb-u:calc(100cqw / ' + Ft + ");width:calc(var(--wb-u) * " + (xt.b - lt.a) / le + ')">' + // a stop every two hours (Matt, 1 Nov): a swipe settles on one, a flick runs on past several
    [...Array(Math.floor((xt.b - lt.a) / (2 * le)) + 1)].map((Tt, fe) => '<i class="wbSnap" style="left:' + Ht(lt.a + fe * 2 * le) + '"></i>').join("") + '<div class="wbDays">' + ft.map((Tt, fe) => {
      var me;
      return '<span class="wbDaySpan" style="width:calc(var(--wb-u) * ' + ((Tt.b - Tt.a) / le).toFixed(3) + ')"><button class="wbDayName" data-wb="hours-day" data-hours="' + (fe === 0 ? qt : ((((me = Tt.page) == null ? void 0 : me.a) ?? Tt.a) - lt.a) / le) + '" data-wb-focus="hours-day-' + fe + '">' + At(Tt.label) + "</button></span>";
    }).join("") + '</div><div class="wbRow wbTimes">' + Wt.map((Tt) => Ee(Tt, At(Tt.label))).join("") + "</div>" + (l === "line" ? '<div class="wbSky wbLineSky">' + Io(p, lt, xt, Wt, G, Ht) : '<div class="wbSky"><div class="wbSkyArt" style="left:' + Ht(Et.getTime()) + ";width:calc(var(--wb-u) * " + Ot * 24 + ')"><canvas data-wb-strip="hourly"' + (l === "smooth" ? "" : ' class="wbPixels"') + "></canvas></div>") + (G > lt.a ? '<i class="wbPast" style="width:' + Ht(Math.min(G, xt.b)) + '"></i><i class="wbNowLine" style="left:' + Ht(G) + '"></i>' : "") + ft.slice(1).map((Tt) => '<i class="wbMidnight" style="left:' + Ht(Tt.a) + '"></i>').join("") + '</div><div class="wbRow wbValues">' + Wt.map((Tt) => {
      if (!Tt.entry) return "";
      const [fe, me] = Wa(p, Tt.entry, $);
      return Ee(Tt, '<span class="wbPrimaryV">' + At(fe) + '</span><span class="wbSecondary">' + At(me) + "</span>");
    }).join("") + "</div></div></div></div>";
  }
  function Gt(p) {
    const g = T1, v = g.findIndex(([$]) => $ >= p);
    if (v <= 0) return "rgb(" + g[v < 0 ? g.length - 1 : 0][1].join(",") + ")";
    const [x, P] = g[v - 1], [G, Z] = g[v], Q = (p - x) / (G - x);
    return "rgb(" + P.map(($, at) => Math.round($ + (Z[at] - $) * Q)).join(",") + ")";
  }
  function Ba(p, g, v) {
    var Ht;
    const x = O("daily").filter((Et) => ve(Et.templow) && ve(Et.temperature)).slice(0, 7);
    if (!x.length) return "";
    const P = Math.min(...x.map((Et) => Number(Et.templow))), G = Math.max(...x.map((Et) => Number(Et.temperature))), Z = Math.max(1, G - P), Q = (Et) => Math.max(0, Math.min(100, (Et - P) / Z * 100)).toFixed(2), $ = /F/.test(Ar(p, st(p, "daily"), "temperature")), at = (Et) => $ ? (Et - 32) / 1.8 : Et, lt = "linear-gradient(90deg," + [0, 0.25, 0.5, 0.75, 1].map((Et) => Gt(at(P + Et * Z)) + " " + Et * 100 + "%").join(",") + ")", xt = (Ht = Ve(p, g, "temperature")) == null ? void 0 : Ht.value;
    return '<div class="wbCard wbHc wbHourly wbBars' + (Se(O("hourly").filter((Et) => new Date(Et.datetime).getTime() > Date.now() - le)).length > 1 ? " wbTabbed" : "") + '">' + v + '<div class="wbDayBars" role="list">' + x.map((Et, Ot) => {
      const Rt = oo(p, Et), ft = $n(new Date(Et.datetime), /* @__PURE__ */ new Date()), qt = Number(Et.templow), Wt = Number(Et.temperature);
      return '<div class="wbDayBar" role="listitem" aria-label="' + At(ca(kt.rangeRow, { day: Rt, low: Ae(p, qt), high: Ae(p, Wt) })) + '"><span class="wbRangeDay">' + At(Rt) + "</span>" + ye(Et.condition, 40, !1, "r" + Ot) + '<span class="wbRangeLo">' + At(Ae(p, qt)) + '</span><span class="wbRangeTrack"><i class="wbRangeFill" style="background:' + lt + ";clip-path:inset(0 " + (100 - Q(Wt)) + "% 0 " + Q(qt) + '% round 4px)"></i>' + (ft && ve(xt) ? '<i class="wbRangeNow" style="left:' + Q(Number(xt)) + '%"></i>' : "") + '</span><span class="wbRangeHi">' + At(Ae(p, Wt)) + "</span></div>";
    }).join("") + "</div></div>";
  }
  const ei = [[-120, "#0d1530"], [-60, "#1c2550"], [-15, "#c9707a"], [30, "#f2a46a"], [60, "#b49bc8"], [90, "#5aa5e6"]], Ui = [[-90, "#5aa5e6"], [-60, "#a99bd0"], [-30, "#f0a54a"], [15, "#c45a5a"], [60, "#3a2a5c"], [120, "#0d1530"]], Pa = (p, g) => {
    if (g <= p[0][0]) return p[0][1];
    for (let v = 1; v < p.length; v++) if (g <= p[v][0]) {
      const [x, P] = p[v - 1], [G, Z] = p[v];
      return yg(P, Z, (g - x) / (G - x));
    }
    return p[p.length - 1][1];
  }, Re = (p, g, v) => {
    if (!g || !v) return ei[5][1];
    const x = (p.getTime() - v.getTime()) / Ze;
    return x >= -90 ? Pa(Ui, x) : Pa(ei, (p.getTime() - g.getTime()) / Ze);
  }, Yi = (p) => (p >= 60 ? Math.floor(p / 60) + "h " : "") + p % 60 + "m";
  function Or(p) {
    const g = It, { rise: v, set: x } = Un(p, g), P = v && x ? Math.round((x.getTime() - v.getTime()) / Ze) : 0, G = Math.floor(P / 60), Z = P % 60, Q = (Ee) => Ee ? na(Ee, p) : "–", $ = new Date(g);
    $.setDate($.getDate() + 1);
    const at = Un(p, $), lt = at.rise && at.set ? Math.round((at.set.getTime() - at.rise.getTime()) / Ze) : 0, xt = new Date(g);
    xt.setDate(xt.getDate() - 1);
    const Ft = !!(v && x && g >= v && g <= x), Ht = !!(v && g < v), Et = Ft ? v : Ht ? Un(p, xt).set : x, Ot = Ft ? x : Ht ? v : at.rise, Rt = Et && Ot ? Math.min(1, Math.max(0, (g.getTime() - Et.getTime()) / (Ot.getTime() - Et.getTime()))) : 0, ft = Ot ? Math.max(0, Math.round((Ot.getTime() - g.getTime()) / Ze)) : 0, qt = Ot ? Yi(ft) : "–", Wt = Ft ? kt.untilSunset : kt.untilSunrise;
    return va({
      icon: ce.sunny,
      name: kt.sun,
      sub: P ? ca(kt.daylightShort, { hours: G, minutes: Z }) : void 0,
      cls: "wbSunTile",
      callouts: [[kt.callout.riseTomorrow, Q(at.rise)], [kt.callout.setTomorrow, Q(at.set)], ...lt ? [[kt.callout.dayTomorrow, Math.floor(lt / 60) + "h " + lt % 60 + "m"]] : []],
      zone: '<div class="wbSunZone" style="background:' + Re(g, v, x) + '"><svg class="wbSunTrack" data-up="' + (Ft ? 1 : 0) + '" data-f="' + Rt.toFixed(4) + '" aria-hidden="true"></svg><div class="wbSunCount"><span class="wbSunLeft">' + At(qt) + '</span><span class="wbSunWord">' + At(Wt) + '</span></div><span class="wbSunAt wbSunRise">' + At(Q(v)) + '</span><span class="wbSunAt wbSunSet">' + At(Q(x)) + "</span></div>" + // at M, the countdown alone (Matt, 10 Nov): M's zone has room for one line
      Rs(Qa(qt, ""))
    });
  }
  const Zi = 22;
  function yn(p) {
    const g = Math.round(p.clientWidth), v = Math.round(p.clientHeight), x = Zi, P = x / 2, G = g + "x" + v + ":" + p.dataset.f + ":" + p.dataset.up;
    if (g < x * 3 || v < x * 3 || p.dataset.drawn === G) return;
    p.dataset.drawn = G;
    const Z = "M" + P + " " + (v - x) + "V" + x + "A" + P + " " + P + " 0 0 1 " + x + " " + P + "H" + (g - x) + "A" + P + " " + P + " 0 0 1 " + (g - P) + " " + x + "V" + (v - x), Q = "M" + (g - P) + " " + (v - x) + "A" + P + " " + P + " 0 0 1 " + (g - x) + " " + (v - P) + "H" + x + "A" + P + " " + P + " 0 0 1 " + P + " " + (v - x), $ = 16, at = 6, lt = "M" + $ + " 0H" + (g - $) + "A" + $ + " " + $ + " 0 0 1 " + g + " " + $ + "V" + (v - $) + "A" + $ + " " + $ + " 0 0 1 " + (g - $) + " " + v + "H" + $ + "A" + $ + " " + $ + " 0 0 1 0 " + (v - $) + "V" + $ + "A" + $ + " " + $ + " 0 0 1 " + $ + " 0ZM" + (x + at) + " " + x + "A" + at + " " + at + " 0 0 0 " + x + " " + (x + at) + "V" + (v - x - at) + "A" + at + " " + at + " 0 0 0 " + (x + at) + " " + (v - x) + "H" + (g - x - at) + "A" + at + " " + at + " 0 0 0 " + (g - x) + " " + (v - x - at) + "V" + (x + at) + "A" + at + " " + at + " 0 0 0 " + (g - x - at) + " " + x + "Z", xt = p.dataset.up === "1", Ft = Number(p.dataset.f) || 0, Ht = "http://www.w3.org/2000/svg";
    p.setAttribute("viewBox", "0 0 " + g + " " + v);
    const Et = document.createElementNS(Ht, "path");
    Et.setAttribute("d", xt ? Z : Q), p.replaceChildren(Et);
    const Ot = Et.getTotalLength(), Rt = Et.getPointAtLength(Ot * Ft), ft = xt ? Ot : 0;
    p.innerHTML = '<defs><mask id="' + E + 'sun-day"><path d="' + Z + '" fill="none" stroke="#fff" stroke-width="' + x * 2 + '"></path></mask><mask id="' + E + 'sun-done"><path d="' + Z + '" fill="none" stroke="#fff" stroke-width="' + x * 2 + '" stroke-dasharray="' + (xt ? (ft * Ft).toFixed(1) + " " + (ft + 1).toFixed(1) : "0 99999") + '"></path></mask></defs><path class="wbSunBand" fill-rule="evenodd" d="' + lt + '"></path><path class="wbSunBand wbSunDay" fill-rule="evenodd" d="' + lt + '" mask="url(#' + E + 'sun-day)"></path><path class="wbSunBand wbSunDone" fill-rule="evenodd" d="' + lt + '" mask="url(#' + E + 'sun-done)"></path><circle class="wbSunDot' + (xt ? "" : " wbSunNight") + '" cx="' + Rt.x.toFixed(1) + '" cy="' + Rt.y.toFixed(1) + '" r="' + P + '"></circle>';
  }
  const Fo = typeof ResizeObserver == "function" ? new ResizeObserver((p) => p.forEach((g) => yn(g.target))) : null;
  function lr() {
    Fo == null || Fo.disconnect(), S.querySelectorAll("svg.wbSunTrack").forEach((p) => {
      yn(p), Fo == null || Fo.observe(p);
    });
  }
  function Zs(p, g, v) {
    const x = (Z) => E + "moon-" + Z, P = p > 0.995 ? "" : '<path class="wbMoonNight" filter="url(#' + x("terminator") + ')" d="' + xg(61, 61, 57.9, p) + '"' + (g ? ' transform="translate(122 0) scale(-1 1)"' : "") + "></path>", G = (Z, Q, $, at, lt, xt) => '<filter id="' + x(Z) + '" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="' + Q + '" numOctaves="' + $ + '" seed="' + at + '"></feTurbulence><feColorMatrix values="0.33 0.33 0.33 0 0 0.33 0.33 0.33 0 0 0.33 0.33 0.33 0 0 0 0 0 0 1"></feColorMatrix><feComponentTransfer>' + ["R", "G", "B"].map((Ft) => "<feFunc" + Ft + ' type="linear" slope="' + lt + '" intercept="' + xt + '"></feFunc' + Ft + ">").join("") + "</feComponentTransfer></filter>";
    return '<svg class="wbMoonArt" width="122" height="122" viewBox="0 0 122 122" aria-hidden="true"><defs><radialGradient id="' + x("fill") + '" cx="0.42" cy="0.38" r="0.68"><stop offset="0" stop-color="#ECECE8"></stop><stop offset="0.7" stop-color="#D2D2CD"></stop><stop offset="1" stop-color="#ACACA7"></stop></radialGradient><clipPath id="' + x("clip") + '"><circle cx="61" cy="61" r="54.9"></circle></clipPath><filter id="' + x("soften") + '" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2.6"></feGaussianBlur></filter><filter id="' + x("glow") + '" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.2"></feGaussianBlur></filter><filter id="' + x("terminator") + '" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="1"></feGaussianBlur></filter>' + G("mottle", "0.045", 4, 3, 1.8, -0.4) + G("grain", "1.2", 2, 7, 2, -0.5) + '</defs><g clip-path="url(#' + x("clip") + ')"><circle cx="61" cy="61" r="54.9" fill="url(#' + x("fill") + ')"></circle><g' + (v ? ' transform="rotate(180 61 61)"' : "") + '><g class="wbMaria" filter="url(#' + x("soften") + ')">' + Sg.map(([Z, Q, $, at, lt, xt]) => '<ellipse cx="' + Z + '" cy="' + Q + '" rx="' + $ + '" ry="' + at + '" fill-opacity="' + xt + '" transform="rotate(' + lt + " " + Z + " " + Q + ')"></ellipse>').join("") + "</g>" + _g.map(([Z, Q, $]) => '<circle class="wbCrater" cx="' + Z + '" cy="' + Q + '" r="' + $ + '"></circle>').join("") + '<g class="wbRays" filter="url(#' + x("glow") + ')">' + Cg.map(([Z, Q]) => '<line x1="54.4" y1="95" x2="' + Z + '" y2="' + Q + '"></line>').join("") + '</g><g class="wbBrightSpots" filter="url(#' + x("glow") + ')">' + Mh.map(([Z, Q, $]) => '<circle cx="' + Z + '" cy="' + Q + '" r="' + $ * 2 + '"></circle>').join("") + "</g>" + Mh.map(([Z, Q, $]) => '<circle class="wbBrightCenter" cx="' + Z + '" cy="' + Q + '" r="' + $ + '"></circle>').join("") + '</g><rect class="wbMottle" width="122" height="122" filter="url(#' + x("mottle") + ')"></rect><rect class="wbGrain" width="122" height="122" filter="url(#' + x("grain") + ')"></rect>' + P + '</g><circle cx="61" cy="61" r="54.9" fill="none" stroke="#B4B4B4" stroke-width="0.2"></circle></svg>';
  }
  function ko(p) {
    const g = K, v = Xn(p), x = (v == null ? void 0 : v.lat) ?? 0, P = Lc(g), G = yh(p), Z = G ? p.states[G] : void 0, Q = mn(Z) && G1.includes(Z.state) ? Z.state : hg(P.phase), { rise: $, set: at } = v ? pg(g, v.lat, v.lon) : {}, lt = P.phase > 0.5 != x < 0, xt = oe(Math.round(P.fraction * 100), p.locale) + "%", Ft = $ ?? at;
    return Ft && na(Ft, p), va({
      icon: ce.night,
      name: kt.moon,
      sub: kt.phases[Q],
      callouts: [...$ ? [[kt.callout.moonrise, na($, p)]] : [], ...at ? [[kt.callout.moonset, na(at, p)]] : [], [kt.callout.lit, xt]],
      // at M, how much of it is lit (Matt, 10 Nov)
      zone: '<div class="wbMoonBox">' + Zs(P.fraction, lt, x < 0) + "</div>" + Rs(Qa(oe(Math.round(P.fraction * 100), p.locale), "%"))
    });
  }
  function He(p, g) {
    var Et;
    const v = Ve(p, g, "wind_speed");
    if (!v || !ve(v.value)) return "";
    const x = Ve(p, g, "wind_gust_speed"), P = Ve(p, g, "wind_bearing"), G = P && ve(P.value) ? Number(P.value) : void 0, Z = gg(Number(v.value), (Et = v.stateObj.attributes) == null ? void 0 : Et.wind_speed_unit), Q = Vs(p, v.stateObj, "wind_speed", v.value), $ = G !== void 0 ? kt.cardinal[z1[((G + 11.25) / 22.5 | 0) % 16]] : void 0, at = x ? bh(p, x.stateObj, "wind_gust_speed", x.value) : void 0, lt = [$ ? ca(kt.windFrom, { direction: $ }) : void 0, Z !== void 0 ? Z + " " + kt.beaufort : void 0].filter(Boolean).join(" · ") || at, xt = (Ot, Rt) => {
      const ft = (Ot - 90) * Math.PI / 180;
      return [100 + Rt * Math.cos(ft), 100 + Rt * Math.sin(ft)];
    }, Ft = Array.from({ length: 36 }, (Ot, Rt) => Rt * 10).map((Ot) => {
      const Rt = Ot % 90 === 0, [ft, qt] = xt(Ot, 97), [Wt, Ee] = xt(Ot, Rt ? 83 : 89);
      return '<line class="wbTick' + (Rt ? " wbMajor" : "") + '" x1="' + ft + '" y1="' + qt + '" x2="' + Wt + '" y2="' + Ee + '"></line>';
    }).join(""), Ht = [["n", 0], ["e", 90], ["s", 180], ["w", 270]].map(([Ot, Rt]) => {
      const [ft, qt] = xt(Rt, 64);
      return '<text class="wbLetter' + (Ot === "n" ? " wbNorth" : "") + '" x="' + ft + '" y="' + qt + '">' + At(kt.cardinal[Ot]) + "</text>";
    }).join("");
    return va({ icon: ce.windy, name: kt.wind, sub: lt, cls: "wbWind", visual: '<svg viewBox="0 0 200 200" aria-hidden="true">' + Ft + Ht + (G !== void 0 ? '<path class="wbMarker" transform="rotate(' + G + ' 100 100)" d="M 100 24 L 91 5 L 109 5 Z"></path>' : "") + '<circle class="wbDisc" cx="100" cy="100" r="46"></circle><text class="wbSpeed" x="100" y="102">' + At(Q.number) + '</text><text class="wbSpeedUnit" x="100" y="124">' + At(Q.unit) + "</text></svg>" });
  }
  const ai = (p, g) => {
    if (p < 3) return kt.advice.fine;
    if (p < 8) return kt.advice.sunblock;
    const v = Date.now(), x = O("hourly").find((P) => P.uv_index != null && new Date(P.datetime).getTime() > v && P.uv_index < 6);
    return x && new Date(x.datetime).toDateString() === (/* @__PURE__ */ new Date()).toDateString() ? ca(kt.advice.avoidUntil, { time: na(new Date(x.datetime), g) }) : kt.advice.avoidToday;
  };
  function Ki(p, g) {
    const v = Ve(p, g, "uv_index");
    if (!v || !ve(v.value)) return "";
    const x = Number(v.value), P = kt.uvLevel[vh(x)], G = /* @__PURE__ */ new Date();
    G.setHours(23, 59, 59, 999);
    const Z = O("hourly").filter((lt) => lt.uv_index != null && new Date(lt.datetime) > /* @__PURE__ */ new Date() && new Date(lt.datetime) <= G).reduce((lt, xt) => !lt || xt.uv_index > lt.uv ? { uv: xt.uv_index, time: new Date(xt.datetime) } : lt, void 0), Q = $1[vh(x)], $ = 216 * Math.min(1, Math.max(0.08, 0.4 + (x - 4.5) * (0.5 / 5.5))), at = '<svg class="wbUvArt" viewBox="0 0 216 198" preserveAspectRatio="xMinYMin slice" aria-hidden="true"><defs><radialGradient id="' + E + 'uv-sun" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="' + $.toFixed(1) + '"><stop offset="0" style="stop-color:color-mix(in srgb, ' + Q + ' 28%, #fff6dd)"></stop><stop offset=".62" style="stop-color:color-mix(in srgb, ' + Q + ' 62%, #fff6dd)"></stop><stop offset="1" style="stop-color:' + Q + '"></stop></radialGradient></defs><circle class="wbUvSun" cx="0" cy="0" r="' + $.toFixed(1) + '" fill="url(#' + E + 'uv-sun)"></circle></svg><div class="wbUvBig"><span class="wbUvNum">' + At(oe(Math.round(x), p.locale)) + '</span><span class="wbUvWord">' + At(P) + "</span></div>" + Rs(Qa(oe(Math.round(x), p.locale), ""));
    return va({
      icon: ce.sunnyAlert,
      name: kt.metrics.uv_index,
      sub: Z && Z.uv > x ? ca(kt.uvPeak, { level: P, uv_index: oe(Math.round(Z.uv), p.locale), time: na(Z.time, p) }) : P,
      zone: at,
      cls: "wbUv",
      callouts: [ai(x, p), [kt.callout.now, oe(Math.round(x), p.locale) + " · " + P], [kt.callout.peak, Z && Z.uv > x ? oe(Math.round(Z.uv), p.locale) + " at " + na(Z.time, p) : kt.callout.now]]
    });
  }
  function oi(p) {
    const g = O("daily")[0], v = U.temperatureHistory;
    if (!g || new Date(g.datetime).toDateString() !== (/* @__PURE__ */ new Date()).toDateString() || !ve(g.temperature) || !v || v.dailyHighs.length < H1) return "";
    const x = Number(g.temperature), P = v.dailyHighs.reduce((Rt, ft) => Rt + ft, 0) / v.dailyHighs.length, G = Math.round(x - P) || 0, Z = G > 0 ? "above" : G < 0 ? "below" : "same", Q = [...v.days, { date: /* @__PURE__ */ new Date(), high: x, today: !0 }], $ = Q.map((Rt) => Rt.high).concat(P), at = Math.min(...$) - 1, lt = Math.max(...$) + 1, xt = (Rt) => (1 - (Rt - at) / (lt - at)) * 100, Ft = (Rt) => (Rt + 0.5) / Q.length * 100, Ht = Q.map((Rt, ft) => [Ft(ft), xt(Rt.high)]), Et = Ht.map(([Rt, ft], qt) => (qt ? "L" : "M") + Rt.toFixed(2) + " " + ft.toFixed(2)).join(""), Ot = '<div class="wbCompareBars wbTrend" aria-hidden="true"><div class="wbTrendPlot"><svg viewBox="0 0 100 100" preserveAspectRatio="none"><defs><linearGradient id="' + E + 'trend" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--primary)" stop-opacity=".28"></stop><stop offset="1" style="stop-color:var(--primary)" stop-opacity="0"></stop></linearGradient></defs><path class="wbTrendArea" d="' + Et + "L" + Ht[Ht.length - 1][0].toFixed(2) + " 100L" + Ht[0][0].toFixed(2) + ' 100Z" fill="url(#' + E + 'trend)"></path><line class="wbAvgLine" x1="0" x2="100" y1="' + xt(P).toFixed(2) + '" y2="' + xt(P).toFixed(2) + '" vector-effect="non-scaling-stroke"></line><path class="wbTrendLine" d="' + Et + '" vector-effect="non-scaling-stroke"></path></svg><span class="wbTrendAvg" style="top:' + xt(P).toFixed(2) + '%">' + At(Ae(p, P)) + "</span>" + Q.map((Rt, ft) => {
      const qt = Rt.today ? " wbToday" : "", Wt = "left:" + Ft(ft).toFixed(2) + "%;top:" + xt(Rt.high).toFixed(2) + "%";
      return '<i class="wbTrendDot' + qt + '" style="' + Wt + '"></i><span class="wbAvgValue' + qt + '" style="' + Wt + '">' + At(Ae(p, Rt.high)) + "</span>";
    }).join("") + '</div><div class="wbTrendDays">' + Q.map((Rt, ft) => '<span class="wbAvgDay' + (Rt.today ? " wbToday" : "") + '" style="left:' + Ft(ft).toFixed(2) + '%">' + At(eg(Rt.date, p)) + "</span>").join("") + "</div></div>";
    return va({
      icon: ce.chartLine,
      name: kt.metrics.compared_to_average,
      double: !0,
      sub: ca(kt.highsLastDays, { days: v.days.length }),
      visual: '<div class="wbCompare"><div class="wbCompareText"><div class="wbCompareNumber">' + (G > 0 ? "+" : "") + At(Ae(p, G)) + '</div><div class="wbCompareWords">' + At(kt.average[Z]) + '</div><div class="wbCompareTemps">' + At(ca(kt.todayVsAverage, { today: Ae(p, x), average: Ae(p, P) })) + "</div></div>" + Ot + "</div>"
    });
  }
  function Ks(p, g) {
    const v = Ve(p, g, "humidity");
    if (!v || !ve(v.value)) return "";
    const x = Ve(p, g, "dew_point"), P = Math.max(0, Math.min(100, Number(v.value)));
    return va({
      icon: ce.waterPercent,
      name: kt.metrics.humidity,
      sub: x && ve(x.value) ? ca(kt.dewPoint, { dew_point: Ae(p, x.value) }) : void 0,
      backdrop: '<div class="wbWater" style="height:' + P + '%"><div class="wbMist"></div><div class="wbBody"></div><div class="wbHaze wbOne"></div><div class="wbHaze wbTwo"></div></div>',
      visual: '<div class="wbWaterValue">' + Qa(oe(Math.round(Number(v.value)), p.locale), "%") + "</div>"
    });
  }
  function Xi(p, g) {
    var Rt, ft, qt;
    const v = Ve(p, g, "pressure");
    if (!v || !ve(v.value)) return "";
    const x = Number(v.value), P = (Rt = v.stateObj.attributes) == null ? void 0 : Rt.pressure_unit, G = wh(x, P), Z = ((ft = U.pressureHistory) == null ? void 0 : ft.entityId) === v.stateObj.entity_id ? wh(U.pressureHistory.value, P) : void 0;
    let Q;
    if (G !== void 0 && Z !== void 0) {
      const Wt = G - Z;
      Q = Wt >= sh ? "rising" : Wt <= -sh ? "falling" : "steady";
    }
    const $ = Vs(p, v.stateObj, "pressure", Math.round(x)), at = v.stateObj, lt = (Wt) => P === "inHg" ? Math.round(Wt * 100) / 100 : Math.round(Wt), xt = (Wt) => bh(p, at, "pressure", lt(Wt)), Ft = Z !== void 0 ? U.pressureHistory.value : void 0, Ht = Ft !== void 0 ? lt(x - Ft) : void 0, Et = (qt = at.entity_id) != null && qt.startsWith("weather.") ? O("hourly").find((Wt) => ve(Wt.pressure) && new Date(Wt.datetime).getTime() >= Date.now() + 3 * le - 30 * Ze) : void 0, Ot = [
      ...Q ? [kt.advice[Q]] : [],
      ...Ft !== void 0 ? [[kt.callout.hoursAgo, xt(Ft)], [kt.callout.change, (Ht > 0 ? "+" : Ht < 0 ? "−" : "") + xt(Math.abs(Ht))]] : [],
      ...Et ? [[kt.callout.inHours, xt(Number(Et.pressure))]] : []
    ];
    return va({
      icon: ce.gauge,
      name: kt.metrics.pressure,
      sub: Q ? kt.pressure[Q] : void 0,
      cls: "wbPressure",
      callouts: Ot,
      zone: '<div class="wbTapeRow"><div class="wbTapeValue">' + Qa($.number) + '<span class="wbTapeUnit">' + At($.unit) + "</span></div>" + (G !== void 0 ? $t(p, G) : "") + "</div>"
    });
  }
  function $t(p, g) {
    const P = Math.floor(g) - 11;
    return '<svg class="wbTape" viewBox="0 0 76 200" preserveAspectRatio="xMaxYMid meet" aria-hidden="true">' + Array.from({ length: 24 }, (G, Z) => P + Z).map((G) => {
      const Z = 100 - (G - g) * 9;
      if (Z < 22 || Z > 178) return "";
      const Q = G % 5 === 0;
      return '<g opacity="' + Math.max(0.15, 1 - Math.abs(Z - 100) / 100) + '"><line class="wbTapeTick" x1="' + (Q ? 2 : 8) + '" x2="26" y1="' + Z + '" y2="' + Z + '"></line>' + (Q ? '<text class="wbTapeLabel" x="33" y="' + Z + '">' + At(oe(G, p.locale, { useGrouping: !1 })) + "</text>" : "") + "</g>";
    }).join("") + '<text class="wbTapeEnd" x="14" y="8">' + At(kt.high) + '</text><text class="wbTapeEnd" x="14" y="192">' + At(kt.low) + '</text><line class="wbTapeMarker" x1="0" x2="30" y1="100" y2="100"></line></svg>';
  }
  function wt(p) {
    var $, at;
    const g = Tc(p), v = g ? p.states[g] : void 0;
    if (!v || (($ = U.rain) == null ? void 0 : $.entityId) !== g || !ve(U.rain.change)) return "";
    const x = ((at = v.attributes) == null ? void 0 : at.unit_of_measurement) ?? "", P = st(p, "hourly"), G = Date.now() + Ea, Z = O("hourly").filter((lt) => lt.precipitation != null && new Date(lt.datetime).getTime() <= G), Q = Z.reduce((lt, xt) => lt + Number(xt.precipitation), 0);
    return va({
      icon: ce.rainy,
      name: kt.metrics.precipitation,
      sub: P && Z.length ? ca(kt.rainExpected, { amount: oe(Q, p.locale, { maximumFractionDigits: 1 }) + " " + Ar(p, P, "precipitation") }) : kt.rainLast24h,
      visual: Qa(oe(U.rain.change, p.locale, { maximumFractionDigits: 1 }), x) + (Z.length > 1 ? Mg(Z.map((lt) => ({ label: "", value: Number(lt.precipitation) }))) : "")
    });
  }
  function xe(p, g) {
    const v = Ve(p, g, "visibility");
    if (!v || !ve(v.value)) return "";
    const x = Vs(p, v.stateObj, "visibility", v.value), P = f1(Number(v.value), Ar(p, v.stateObj, "visibility"));
    return va({
      icon: ce.eyeOutline,
      name: kt.metrics.visibility,
      sub: kt.visibilityLevel[m1(P)],
      visual: '<div class="wbSea"><canvas class="wbSeaArt" data-wb-sea="' + P + '" aria-hidden="true"></canvas><div class="wbSeaFact">' + At(zt(p, P)) + '</div><div class="wbSeaValue">' + Qa(x.number, x.unit) + "</div></div>"
    });
  }
  function zt(p, g) {
    var G;
    const v = u1((G = p.config) == null ? void 0 : G.country, g);
    if (v) return ca(kt.visibilityLandmarks, { from: v.from, to: v.to });
    const x = g / I1 * 60;
    if (x < 60) {
      const Z = x < 5 ? Math.max(1, Math.round(x)) : 5 * Math.round(x / 5);
      if (Z < 60) return ca(kt.walkMinutes, { minutes: oe(Z, p.locale) });
    }
    const P = Math.max(1, Math.round(x / 30) / 2);
    return P < 8 ? ca(kt.walkHours, { hours: oe(P, p.locale) }) : kt.walkDay;
  }
  function ze(p) {
    U.categories === void 0 && ua(p);
    const g = Vt(p), v = ($) => $.map((at) => p.states[at]).filter(mn), x = v(g.air), P = v(g.pollen);
    if (!x.length && !P.length) return "";
    const G = [...x, ...P], Z = ($) => P.includes($) ? ce.flower : ce.airFilter, Q = G.find(($) => $.entity_id === dt.aq);
    return Q ? ro(p, Q, Z(Q)) : '<div class="wbCard wbHc wbAq"><div class="wbHeader"><h2 class="wbTitle">' + At(kt.airQuality) + '</h2></div><div class="wbAqTiles">' + G.map(($) => '<button class="wbTile" data-wb="aq-open" data-entity="' + At($.entity_id) + '"><span class="wbChip">' + or(Z($)) + '</span><span class="wbText"><span class="wbName">' + At(_r(p, $)) + '</span><span class="wbSub">' + At(tr(p, $)) + "</span></span></button>").join("") + "</div></div>";
  }
  function ro(p, g, v) {
    var lt, xt, Ft;
    const x = ((lt = g.attributes) == null ? void 0 : lt.unit_of_measurement) ?? "", P = ((xt = g.attributes) == null ? void 0 : xt.device_class) === "pm25" && x === ph && ve(g.state), G = Number(g.state), Z = P ? Ps(G) : void 0, Q = ((Ft = U.aqHistory) == null ? void 0 : Ft.entityId) === g.entity_id ? U.aqHistory.points : void 0, $ = (Ht) => Math.min(100, Math.max(0, Ht / Bs * 100));
    let at;
    if (Q && Q.length > 1) at = kh(Q, (Ht) => (oe(Ht, p.locale, { maximumFractionDigits: 1 }) + " " + x).trim());
    else if (Z) {
      let Ht = 0;
      const Et = Au.map(([Ot, Rt]) => {
        const ft = $(Math.min(Rt, Bs)), qt = dh[Ot] + " " + Ht + "% " + ft + "%";
        return Ht = ft, qt;
      });
      at = '<div class="wbScale" role="meter" aria-label="' + At(kt.fineParticles) + '" aria-valuemin="0" aria-valuemax="' + Bs + '" aria-valuenow="' + G + '" style="background:linear-gradient(to right, ' + Et.join(", ") + ')"><i style="left:' + $(G) + '%"></i></div><div class="wbGraphNote"><span>0</span><span>' + Bs + " " + ph + "</span></div>";
    } else at = '<span class="wbGraphNote"><span>' + At(tr(p, g)) + "</span></span>";
    return '<div class="wbCard wbHc wbAq wbAqOpen"><div class="wbOpen"><div class="wbOpenHead"><span class="wbChip">' + or(v) + '</span><span class="wbText"><span class="wbName">' + At(_r(p, g)) + '</span><span class="wbSub">' + At(tr(p, g)) + (Z ? " · " + At(kt.aqLevel[Z]) : "") + '</span></span><button class="wbBack" title="' + At(kt.back) + '" data-wb="aq-close">' + or(ce.back) + '</button></div><div class="wbGraph">' + at + "</div></div></div>";
  }
  const Nr = { good: "Good", fair: "Fair", moderate: "Moderate", poor: "Poor", very_poor: "Very poor", extremely_poor: "Extremely poor" }, Xs = (p) => p <= 50 ? "Good" : p <= 100 ? "Moderate" : p <= 150 ? "Unhealthy for some" : p <= 200 ? "Unhealthy" : p <= 300 ? "Very unhealthy" : "Hazardous";
  function no(p) {
    const g = /* @__PURE__ */ new Map();
    return Object.values(p.states || {}).filter((v) => {
      var x;
      return v.entity_id.startsWith("sensor.") && $s.includes(((x = v.attributes) == null ? void 0 : x.device_class) ?? "") && mn(v) && Jn(p, v.entity_id);
    }).sort((v, x) => v.entity_id.localeCompare(x.entity_id)).forEach((v) => {
      g.has(v.attributes.device_class) || g.set(v.attributes.device_class, v);
    }), $s.map((v) => g.get(v)).filter(Boolean);
  }
  const xn = (p) => Object.values(p.states || {}).filter((g) => {
    var v, x;
    return g.entity_id.startsWith("sensor.") && mn(g) && Jn(p, g.entity_id) && (((x = (v = p.entities) == null ? void 0 : v[g.entity_id]) == null ? void 0 : x.translation_key) ?? g.entity_id).toLowerCase().includes("pollen");
  }), Ji = ["none", "very_low", "low", "moderate", "high", "very_high"], cr = (p) => ve(p.state) ? Number(p.state) : Ji.indexOf(String(p.state).toLowerCase().replace(/ /g, "_")), Va = (p) => {
    const g = String(p).replace(/_/g, " ");
    return g[0].toUpperCase() + g.slice(1);
  }, ri = (p, g, v) => {
    const x = v ? p === "aqi" ? g <= 50 ? "good" : g <= 100 ? "moderate" : "poor" : p === "pm25" ? Ps(g) : null : null;
    return x === "good" || x === "fair" ? kt.advice.window : x === "moderate" || x === null ? kt.advice.fine : kt.advice.closed;
  }, Js = ["good", "fair", "moderate", "poor", "very_poor", "extremely_poor"], Ir = (p) => Js[p <= 50 ? 0 : p <= 100 ? 1 : p <= 150 ? 2 : p <= 200 ? 3 : p <= 300 ? 4 : 5], dr = "M43 43q1 8 0 10M77 42q1 8 -1 10", Fr = {
    good: [dr, "M34 69Q61 98 86 67"],
    fair: [dr, "M40 74Q61 89 81 72"],
    moderate: [dr, "M41 79Q60 76 80 81"],
    poor: [dr, "M41 85Q60 73 80 86"],
    very_poor: ["M36 38l13 5M84 37l-13 5M43 48q1 7 0 9M77 47q1 7 -1 9", "M37 90Q60 64 84 89"],
    extremely_poor: ["M37 41l12 11M49 41l-12 11M71 40l12 11M83 40l-12 11", "M36 84q6 -8 12 0t12 0t12 0t12 0"]
  }, Qi = (p) => '<svg class="wbAqFace" viewBox="0 0 120 120" aria-hidden="true"><path d="M60 9C89 8 112 32 110 61C109 90 87 112 58 111C30 110 9 88 10 59C11 31 33 10 63 12"></path><path class="wbAqEyes" d="' + Fr[p][0] + '"></path><path d="' + Fr[p][1] + '"></path></svg>';
  function Qs(p) {
    const g = no(p), v = g[0];
    if (!v) return va({ icon: ce.airFilter, name: kt.airQuality, sub: kt.noAir, visual: Qa("–", ""), cls: "wbBase" });
    const x = v.attributes.device_class, P = Number(v.state), G = ve(v.state), Z = x === "aqi" && G ? Xs(P) : x === "pm25" && G ? Nr[Ps(P)] : tr(p, v), Q = G ? oe(Math.round(P), p.locale) : String(v.state), $ = x === "aqi" ? "AQI" : v.attributes.unit_of_measurement || "", at = G && x === "aqi" ? Ir(P) : G && x === "pm25" ? Ps(P) : null;
    return va(at ? {
      icon: ce.airFilter,
      name: kt.airQuality,
      sub: Z,
      cls: "wbAqSmile",
      zone: '<div class="wbAqFill" style="background:' + dh[at] + '">' + Qi(at) + '<div class="wbAqBig"><span class="wbAqNum">' + At(Q) + "</span>" + ($ ? '<span class="wbAqUnit">' + At($) + "</span>" : "") + "</div></div>" + Rs(Qa(Q, $)),
      callouts: [ri(x, P, G), ...g.slice(1, 3).map((lt) => [_r(p, lt), tr(p, lt)])]
    } : {
      icon: ce.airFilter,
      name: kt.airQuality,
      sub: Z,
      cls: "wbBase",
      zone: Qa(Q, $),
      callouts: [ri(x, P, G), ...g.slice(1, 3).map((lt) => [_r(p, lt), tr(p, lt)])]
    });
  }
  const tl = [
    ["wbSeed", '<svg viewBox="0 0 22 30" aria-hidden="true"><path d="M11 28V11" fill="none" stroke="currentColor" stroke-width="1"></path><path d="M11 11L3 6M11 11L5 2.5M11 11L8.5 1M11 11L13.5 1M11 11L17 2.5M11 11L19 6" fill="none" stroke="currentColor" stroke-width=".8" stroke-linecap="round"></path><circle cx="11" cy="28.5" r="1.4" fill="currentColor"></circle></svg>'],
    ["wbGrain", '<svg viewBox="0 0 12 12" aria-hidden="true"><circle cx="6" cy="6" r="3.3" fill="currentColor"></circle><path d="M6 1.2v1.4M6 9.4v1.4M1.2 6h1.4M9.4 6h1.4M2.6 2.6l1 1M8.4 8.4l1 1M2.6 9.4l1-1M8.4 3.6l1-1" stroke="currentColor" stroke-width=".9" stroke-linecap="round"></path></svg>'],
    ["wbStem", '<svg viewBox="0 0 10 30" aria-hidden="true"><path d="M5 29Q3.6 18 5 8" fill="none" stroke="currentColor" stroke-width="1"></path><ellipse cx="5" cy="6" rx="2.3" ry="4.6" fill="currentColor"></ellipse></svg>']
  ], Mo = (p) => {
    const g = [1, 3, 5, 7, 10, 13][Math.max(0, Math.min(5, Number.isFinite(p) ? Math.round(p) : 0))];
    return '<div class="wbPollenAir" aria-hidden="true">' + Array.from({ length: g }, (v, x) => {
      const [P, G] = tl[x % 3], Z = 10 + x * 7 % 9, Q = 2.6 + x * 5 % 4 * 0.4;
      return '<span class="wbFloat ' + P + '" style="top:' + (4 + x * 37 % 52) + "%;--x:" + (x * 29 % 90 + 4) + "%;--s:" + (0.8 + x * 13 % 5 / 10).toFixed(1) + ";animation-duration:" + Z + "s;animation-delay:-" + (x * 2.3 % Z).toFixed(1) + 's"><span class="wbPush"><span class="wbBob" style="animation-duration:' + Q.toFixed(1) + "s;animation-delay:-" + (x * 0.7 % Q).toFixed(1) + 's">' + G + "</span></span></span>";
    }).join("") + "</div>";
  };
  function el(p) {
    const g = xn(p).sort((P, G) => cr(G) - cr(P));
    if (!g.length) return va({ icon: ce.flower, name: kt.pollen, sub: kt.noPollen, visual: Qa("–", ""), cls: "wbBase" });
    const v = g[0], x = (P) => ve(P.state) ? tr(p, P) : Va(P.state);
    return va({
      icon: ce.flower,
      name: kt.pollen,
      sub: _r(p, v) + " · " + x(v),
      cls: "wbBase wbPollen",
      zone: Mo(cr(v)) + Qa(x(v), ""),
      callouts: g.slice(0, 3).map((P) => [_r(p, P), x(P)])
    });
  }
  function pr(p) {
    var Q;
    const g = Date.now(), v = O("hourly").filter(($) => {
      const at = new Date($.datetime).getTime();
      return at > g - le && at < g + 12 * le;
    }), x = v.find(($) => ($.precipitation_probability ?? 0) >= 50 || ($.precipitation ?? 0) >= 0.2), P = x ? ca(kt.rainFrom, { time: na(new Date(Math.max(g, new Date(x.datetime).getTime())), p) }) : v.length ? kt.noRain12 : void 0, G = (T == null ? void 0 : T()) || "rainviewer";
    let Z;
    if (G.startsWith("camera:")) {
      const $ = p.states[G.slice(7)], at = $ && $.state !== "unavailable" && ((Q = $.attributes) == null ? void 0 : Q.entity_picture);
      Z = at ? '<div class="wbRadar wbRadarCam" aria-hidden="true"><img class="wbRadarImg" src="' + At(at) + '" data-src="' + At(at) + '" alt=""></div>' : '<div class="wbRadar" aria-hidden="true"><span class="wbRadarNote">' + At(kt.cameraOff) + "</span></div>";
    } else {
      const $ = Xn(p);
      Z = $ ? '<div class="wbRadar wbRadarMap" aria-hidden="true" data-lat="' + $.lat + '" data-lon="' + $.lon + '"><i class="wbRadarHome"></i></div>' : '<div class="wbRadar" aria-hidden="true"><i class="wbRadarRing"></i><i class="wbRadarHome"></i><span class="wbRadarNote">' + At(kt.noLocation) + "</span></div>";
    }
    return va({ icon: ce.radar, name: kt.rainRadar, sub: P, cls: "wbBase wbRadarTile", visual: Z });
  }
  const qo = {
    current: bn,
    hourly: ti,
    sun: Or,
    moon: ko,
    wind: He,
    uv_index: Ki,
    compared_to_average: oi,
    humidity: Ks,
    pressure: Xi,
    precipitation: wt,
    visibility: xe,
    air_quality: ze,
    aq_tile: Qs,
    pollen_tile: el,
    radar_tile: pr
  }, So = [["day", "Last 24 hours", 1], ["week", "Last 7 days", 7], ["month", "Last 30 days", 30]], ka = (p, g) => {
    var v;
    return g.toLocaleDateString((v = p.locale) == null ? void 0 : v.language, { day: "numeric", month: "short" });
  }, ni = (p) => {
    const g = new Date(p);
    return g.setMinutes(g.getMinutes() - g.getTimezoneOffset()), g.toISOString().slice(0, 10);
  }, Ma = () => {
    const p = dt.range, g = Date.now();
    if (p.preset !== "custom") {
      const P = So.find(([G]) => G === p.preset)[2];
      return [g - P * Ea, g];
    }
    const v = Lr(/* @__PURE__ */ new Date(p.from + "T00:00")).getTime(), x = Math.min(g, Lr(/* @__PURE__ */ new Date(p.to + "T00:00")).getTime() + Ea);
    return [Math.min(v, x - le), x];
  }, qr = (p) => {
    const g = dt.range;
    if (g.preset !== "custom") return So.find(([P]) => P === g.preset)[1];
    const [v, x] = Ma();
    return g.from === g.to ? ka(p, new Date(v)) : ka(p, new Date(v)) + " – " + ka(p, new Date(x - 1));
  }, Wr = () => dt.range.preset === "custom" ? dt.range.from + "_" + dt.range.to : dt.range.preset, We = (p, g) => g - p <= 2 * Ea, kn = (p, g, v, x) => We(v, x) ? na(g, p) : ka(p, g), ii = (p, g = 60) => {
    const v = Math.max(1, Math.ceil(p.length / g));
    return p.filter((x, P) => P % v === 0 || P === p.length - 1);
  }, ts = (p, g, v, x, P = !1) => p.callWS({
    type: "history/history_during_period",
    start_time: new Date(v).toISOString(),
    end_time: new Date(x).toISOString(),
    entity_ids: [g],
    minimal_response: P,
    no_attributes: P,
    significant_changes_only: !1
  }), hr = (p) => async (g, v, x, P) => {
    const G = Ve(g, v, p);
    if (!G) return [];
    const Z = G.stateObj.entity_id, Q = await ts(g, Z, x, P);
    return ii(((Q == null ? void 0 : Q[Z]) ?? []).map(($) => {
      var xt;
      const at = ((xt = $.a) == null ? void 0 : xt[p]) ?? (ve($.s) ? Number($.s) : void 0), lt = ($.lu ?? $.lc) * 1e3;
      return typeof at == "number" && lt >= x && lt <= P ? { t: new Date(lt), value: at } : null;
    }).filter(Boolean)).map(($) => ({ label: kn(g, $.t, x, P), value: $.value }));
  }, es = (p, g) => async (v, x, P, G) => {
    const Z = p(v);
    if (!Z) return [];
    const Q = Z.entity_id, $ = await ts(v, Q, P, G, !0);
    return ii((($ == null ? void 0 : $[Q]) ?? []).map((at) => {
      const lt = g(at.s), xt = at.lu * 1e3;
      return lt == null || !Number.isFinite(lt) || xt < P || xt > G ? null : { t: new Date(xt), value: lt };
    }).filter(Boolean)).map((at) => ({ label: kn(v, at.t, P, G), value: at.value }));
  }, as = (p, g) => async (v, x, P, G) => {
    const Z = Xn(v);
    if (!Z) return [];
    const Q = [];
    if (We(P, G)) for (let $ = P; $ <= G; $ += le / 2) Q.push({ label: na(new Date($), v), value: p(new Date($), Z) });
    else for (let $ = G; $ >= P; $ -= Ea) {
      const at = new Date($), lt = g(at, Z, v);
      lt != null && Q.unshift({ label: ka(v, at), value: lt });
    }
    return ii(Q);
  }, ja = (p) => xn(p).sort((g, v) => cr(v) - cr(g))[0], Wo = (p, g, v) => {
    const x = Ve(p, g, v);
    return x ? Ar(p, x.stateObj, v) : "";
  }, Vr = {
    current: { name: () => kt.modes.temperature, icon: () => ce.sunny, load: hr("temperature"), fmt: (p, g, v) => Ae(p, v), now: (p, g) => {
      var v;
      return Ae(p, (v = Ve(p, g, "temperature")) == null ? void 0 : v.value);
    } },
    sun: {
      name: () => kt.sun,
      icon: () => ce.sunny,
      load: as((p, g) => Math.round(Ys(p, g.lat, g.lon) / ya), (p, g, v) => {
        const x = Un(v, p);
        return x.rise && x.set ? Math.round((x.set - x.rise) / le * 10) / 10 : null;
      }),
      fmt: (p, g, v, x) => x ? oe(v, p.locale) + "°" : oe(v, p.locale) + " h",
      sub: (p) => p ? "How high the sun was" : "Hours of daylight a day"
    },
    moon: {
      name: () => kt.moon,
      icon: () => ce.night,
      load: as((p) => Math.round(Lc(p).fraction * 100), (p) => Math.round(Lc(p).fraction * 100)),
      fmt: (p, g, v) => oe(v, p.locale) + "%",
      sub: () => "How much of it was lit"
    },
    uv_index: { name: () => kt.metrics.uv_index, icon: () => ce.sunnyAlert, load: hr("uv_index"), fmt: (p, g, v) => oe(Math.round(v * 10) / 10, p.locale), now: (p, g) => {
      const v = Ve(p, g, "uv_index");
      return v ? oe(Number(v.value), p.locale) : "";
    } },
    humidity: { name: () => kt.metrics.humidity, icon: () => ce.waterPercent, load: hr("humidity"), fmt: (p, g, v) => oe(Math.round(v), p.locale) + "%", now: (p, g) => {
      const v = Ve(p, g, "humidity");
      return v ? oe(Math.round(Number(v.value)), p.locale) + "%" : "";
    } },
    pressure: { name: () => kt.metrics.pressure, icon: () => ce.gauge, load: hr("pressure"), fmt: (p, g, v) => oe(Math.round(v), p.locale) + " " + Wo(p, g, "pressure"), now: (p, g) => {
      const v = Ve(p, g, "pressure");
      return v ? oe(Math.round(Number(v.value)), p.locale) + " " + Wo(p, g, "pressure") : "";
    } },
    wind: { name: () => kt.wind, icon: () => ce.windy, load: hr("wind_speed"), fmt: (p, g, v) => oe(Math.round(v), p.locale) + " " + Wo(p, g, "wind_speed"), now: (p, g) => {
      const v = Ve(p, g, "wind_speed");
      return v ? oe(Math.round(Number(v.value)), p.locale) + " " + Wo(p, g, "wind_speed") : "";
    } },
    visibility: { name: () => kt.metrics.visibility, icon: () => ce.eyeOutline, load: hr("visibility"), fmt: (p, g, v) => oe(Math.round(v * 10) / 10, p.locale) + " " + Wo(p, g, "visibility"), now: (p, g) => {
      const v = Ve(p, g, "visibility");
      return v ? oe(Number(v.value), p.locale) + " " + Wo(p, g, "visibility") : "";
    } },
    aq_tile: {
      name: (p) => no(p)[0] ? _r(p, no(p)[0]) : kt.airQuality,
      icon: () => ce.airFilter,
      load: es((p) => no(p)[0], (p) => ve(p) ? Number(p) : null),
      fmt: (p, g, v) => {
        var G, Z;
        const x = no(p)[0], P = (G = x == null ? void 0 : x.attributes) == null ? void 0 : G.device_class;
        return oe(Math.round(v * 10) / 10, p.locale) + (P === "aqi" ? " AQI" : (Z = x == null ? void 0 : x.attributes) != null && Z.unit_of_measurement ? " " + x.attributes.unit_of_measurement : "");
      },
      now: (p) => {
        const g = no(p)[0];
        return g ? tr(p, g) : "";
      }
    },
    pollen_tile: {
      name: (p) => ja(p) ? _r(p, ja(p)) : kt.pollen,
      icon: () => ce.flower,
      load: es(ja, (p) => {
        const g = cr({ state: p });
        return g < 0 ? null : g;
      }),
      fmt: (p, g, v) => Va(Ji[Math.round(v)] || ""),
      now: (p) => {
        const g = ja(p);
        return g ? Va(g.state) : "";
      }
    }
  }, Vo = {};
  let si = null;
  async function li(p) {
    const g = n == null ? void 0 : n();
    if (!g || !Vr[p]) return;
    const v = p + "|" + Wr(), [x, P] = Ma();
    if (Vo[v] && Date.now() - Vo[v].at < 5 * Ze) return;
    Vo[v] = { at: Date.now(), points: null };
    try {
      Vo[v].points = await Vr[p].load(g, Fa(g), x, P);
    } catch {
      Vo[v].points = [];
    }
    Xe(!0), si === p && dt.graph === p && (si = null, oh(N.querySelector(".wbGraphCard")));
    const G = dt.graph === p && N.querySelector(".wbGraph .wbChart");
    G && Su(G, G.querySelector(".wbLine"), G.querySelectorAll(".wbArea"));
  }
  function Mn(p, g) {
    const v = dt.range, x = ni(Date.now()), [P, G] = Ma(), Z = v.pickFrom || ni(P), Q = v.pickTo || ni(G - 1);
    return '<div class="wbRangePick" role="dialog" aria-label="Choose date range"><div class="wbRangePresets">' + So.map(([$, at]) => '<button class="wbRangePreset" aria-pressed="' + (v.preset === $) + '" data-wb="graph-preset" data-range="' + $ + '" data-wb-focus="graph-preset-' + $ + '">' + At(at) + "</button>").join("") + '</div><div class="wbRangeDates"><label><span>From</span><input type="date" data-range-from value="' + Z + '" max="' + x + '"></label><label><span>To</span><input type="date" data-range-to value="' + Q + '" max="' + x + '"></label></div><button class="wbRangeApply" data-wb="graph-apply" data-wb-focus="graph-apply">Show these dates</button></div>';
  }
  function os(p, g, v) {
    var xt;
    const x = Vr[v], [P, G] = Ma(), Z = We(P, G), Q = (xt = Vo[v + "|" + Wr()]) == null ? void 0 : xt.points, $ = Math.max(120, Math.min(520, innerWidth - (innerWidth <= 620 ? 0 : 32)) - 2 * 18 - 32), lt = Q ? Q.length > 1 ? kh(Q, (Ft) => x.fmt(p, g, Ft, Z), 220, $) : '<span class="wbGraphNote"><span>No history for these dates</span></span>' : '<span class="wbGraphNote"><span>Loading…</span></span>';
    return '<div class="wbPopupBox"><div class="wbCard wbSquare wbGraphCard" role="dialog" aria-modal="true" aria-label="' + At(x.name(p)) + '"><div class="wbHead"><div class="wbChip wbPlain">' + Lu(x.icon(p)) + '</div><div class="wbText"><span class="wbName">' + At(x.name(p)) + '</span><span class="wbSub">' + At(x.sub ? x.sub(Z) : x.now ? x.now(p, g) : "") + '</span></div><button class="wbBack" title="Close" data-wb="graph-close" data-wb-focus="graph-close">' + or(ce.close) + '</button></div><button class="wbRangeBtn" aria-haspopup="dialog" aria-expanded="' + !!dt.picking + '" title="Choose date range" data-wb="graph-pick" data-wb-focus="graph-pick">' + or(ce.calendar) + "<span>" + At(qr(p)) + "</span>" + or(ce.chevronDown) + '</button><div class="wbGraph">' + lt + "</div></div>" + (dt.picking ? Mn() : "") + "</div>";
  }
  function Xe(p) {
    var Ft, Ht, Et, Ot, Rt;
    const g = n == null ? void 0 : n();
    if (!g || et) return;
    const v = Fa(g);
    Mt(g, v), U.lastFetch || Br();
    const x = Vt(g), P = yh(g), G = Tc(g), Z = [
      ...v.map((ft) => g.states[ft]),
      g.states["sun.sun"],
      P && g.states[P],
      G && g.states[G],
      ...x.air.map((ft) => g.states[ft]),
      ...x.pollen.map((ft) => g.states[ft]),
      ...Y.some((ft) => M.includes(ft)) ? [...no(g), ...xn(g)] : [],
      g.locale,
      g.config,
      g.entities,
      Math.floor(Date.now() / Ze)
    ];
    if (!p && rt && Z.length === rt.length && Z.every((ft, qt) => ft === rt[qt])) return;
    rt = Z;
    const Q = S.getRootNode(), $ = Q.activeElement || document.activeElement;
    for (const ft of Y) {
      const qt = H[ft];
      let Wt = "";
      try {
        Wt = qo[ft](g, v) || "";
      } catch {
        Wt = "";
      }
      if (Wt === qt.html) continue;
      const Ee = $ && qt.el.contains($) ? (Ft = $.dataset) == null ? void 0 : Ft.wbFocus : void 0, Tt = qt.el.querySelector(".wbStripScroll"), fe = Tt ? Tt.scrollLeft : null;
      qt.html = Wt, qt.el.hidden = !Wt, qt.el.innerHTML = Wt;
      const me = qt.el.querySelector(".wbStripScroll");
      me && fe != null ? me.scrollTo({ left: fe }) : me != null && me.dataset.start && me.scrollTo({ left: Number(me.dataset.start) * me.clientWidth / Number(me.dataset.span) }), Ee && !z && ((Ht = qt.el.querySelector('[data-wb-focus="' + Ee + '"]')) == null || Ht.focus());
    }
    let at = "";
    if (dt.graph)
      try {
        at = os(g, v, dt.graph) || "";
      } catch {
        at = "";
      }
    if (at !== nt) {
      const ft = $ && N.contains($) ? (Et = $.dataset) == null ? void 0 : Et.wbFocus : void 0;
      nt = at, N.innerHTML = at, N.hidden = !at, at && !N.isConnected && (S.closest("#app") || S).appendChild(N), ft && !z && ((Ot = N.querySelector('[data-wb-focus="' + ft + '"]')) == null || Ot.focus({ preventScroll: !0 }));
    }
    lr(), S.querySelectorAll(".wbRadarMap").forEach((ft) => {
      ft._tiles || fa(ft);
    }), z && ((Rt = S.querySelector('[data-wb-focus="' + z + '"]') || N.querySelector('[data-wb-focus="' + z + '"]')) == null || Rt.focus({ preventScroll: !0 }), z = null);
    let lt = !1, xt = !1;
    for (const ft of Y) {
      const qt = H[ft], Wt = !qt.el.hidden, Ee = X[ft] === "wide" || j.includes(ft), Tt = Y.indexOf(ft) >= Y.indexOf("moon"), fe = Wt && (Tt && Ee && !lt || !Ee && !xt);
      fe && Ee && (lt = !0), fe && !Ee && (xt = !0), qt.el.toggleAttribute("data-break", fe);
    }
    Gr(performance.now());
  }
  function jr() {
    V || et || (V = !0, queueMicrotask(() => {
      V = !1, Xe(!0);
    }));
  }
  function ke() {
    const p = getComputedStyle(S), g = (Z) => p.getPropertyValue(Z).trim(), v = {};
    [["skyClearDay", "--wx-clear"], ["skyClearNight", "--wx-night"], ["skyCloudyDay", "--wx-cloudy"], ["cloudDay", "--wx-cloud-bright"], ["cloudNight", "--wx-cloudy"], ["rain", "--primary"]].forEach(([Z, Q]) => {
      g(Q) && (v[Z] = g(Q));
    });
    const x = g("--color-text-primary") || "#f1f1f1", P = g("--color-bg-card") || "#222222", G = !!S.closest(".light");
    return { colors: { ...ao, ...v }, ink: G ? x : P, paper: G ? P : x };
  }
  const za = (p, g) => {
    var v;
    p.width !== g.w && (p.width = g.w), p.height !== g.h && (p.height = g.h), (v = p.getContext("2d")) == null || v.putImageData(new ImageData(g.data, g.w, g.h), 0, 0);
  }, Pt = () => u && !J1();
  function zr(p, g) {
    S.querySelectorAll("canvas[data-wb-strip]").forEach((v) => Sn(v, it[v.dataset.wbStrip], p, g));
  }
  function Sn(p, g, v, x) {
    if (!g || !p.getClientRects().length) return;
    const P = p.clientWidth, G = p.clientHeight;
    if (!P || !G) return;
    const Z = { width: P, height: G, columns: g.columns || rh, colors: x.colors, clock: v, ambient: Pt(), seed: g.seed, soft: 1.5 };
    if (l === "smooth") {
      const Q = Math.min(2, window.devicePixelRatio || 1), $ = Math.round(P * Q), at = Math.round(G * Q);
      p.width !== $ && (p.width = $), p.height !== at && (p.height = at);
      const lt = p.getContext("2d");
      if (!lt) return;
      lt.setTransform(Q, 0, 0, Q, 0, 0), K0(lt, g.segs, Z);
    } else za(p, Z0(g.segs, { ...Z, px: 2, oneBit: l === "onebit", ink: x.ink, paper: x.paper }));
  }
  function Gr(p) {
    if (et) return;
    const g = ke();
    if (l !== "smooth") {
      const v = Pt();
      S.querySelectorAll("canvas[data-wb-wx]").forEach((x) => {
        x.getClientRects().length && za(x, P0(A0(x.dataset.wbWx, g.colors), { size: Number(x.dataset.size) || 40, px: 2, oneBit: l === "onebit", colors: g.colors, ink: g.ink, paper: g.paper, clock: p, idle: v }));
      });
    }
    S.querySelectorAll("canvas[data-wb-sea]").forEach((v) => {
      const x = v.clientWidth, P = v.clientHeight, G = Number(v.dataset.wbSea), Z = x + "x" + P + ":" + G + ":" + g.colors.skyClearDay;
      !x || !P || !(G > 0) || v.dataset.painted === Z || (v.dataset.painted = Z, za(v, d1(x, P, G, g.colors)));
    }), zr(p, g);
  }
  function ur(p) {
    if (ut = 0, !(et || !Pt())) {
      if (!document.hidden)
        if (l === "smooth") zr(p, ke());
        else {
          const g = Math.floor(p / 100);
          g !== tt && (tt = g, Gr(p));
        }
      ut = requestAnimationFrame(ur);
    }
  }
  function ci() {
    S.classList.toggle("wbMotion", Pt()), !ut && !et && Pt() && (ut = requestAnimationFrame(ur));
  }
  function _n(p) {
    var v, x, P, G, Z, Q, $;
    if (p.target === N) {
      dt.graph = void 0, dt.picking = !1, Xe(!0);
      return;
    }
    const g = (x = (v = p.target).closest) == null ? void 0 : x.call(v, "[data-wb]");
    if (!g || !(S.contains(g) || N.contains(g))) {
      const at = (G = (P = p.target).closest) == null ? void 0 : G.call(P, ".wbItem"), lt = at == null ? void 0 : at.dataset.card;
      if (!at || !S.contains(at) || !Vr[lt] || dt.graph === lt || S.closest(".tfEditing") || lt === "current" && m) return;
      dt.graph = lt, dt.picking = !1, z = "graph-close", Xe(!0), (Z = Vo[lt + "|" + Wr()]) != null && Z.points ? oh(N.querySelector(".wbGraphCard")) : si = lt, li(lt);
      return;
    }
    switch (g.dataset.wb) {
      case "day": {
        dt.openDay = Number(g.dataset.index), dt.opener = g.dataset.wbFocus, z = "back-day";
        const at = xo()[dt.openDay], lt = !U.todayHistory || U.todayHistory.day !== (/* @__PURE__ */ new Date()).toDateString() || Date.now() - U.todayHistory.fetched > A1;
        at && $n(new Date(at.datetime), /* @__PURE__ */ new Date()) && lt && Pr();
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
          localStorage.setItem(mt, dt.hourlyView);
        } catch {
        }
        break;
      case "hours-day": {
        const at = S.querySelector(".wbStripScroll");
        at && at.scrollTo({ left: Number(g.dataset.hours) * at.clientWidth / Number(at.dataset.span), behavior: "smooth" });
        return;
      }
      case "aq-open":
        dt.aq = g.dataset.entity, Ia(dt.aq);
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
        dt.range = { preset: g.dataset.range }, dt.picking = !1, z = "graph-pick", Xe(!0), li(dt.graph);
        return;
      case "graph-apply": {
        let at = dt.range.pickFrom || ((Q = S.querySelector("[data-range-from]")) == null ? void 0 : Q.value), lt = dt.range.pickTo || (($ = S.querySelector("[data-range-to]")) == null ? void 0 : $.value);
        if (!at || !lt) return;
        at > lt && ([at, lt] = [lt, at]), dt.range = { preset: "custom", from: at, to: lt }, dt.picking = !1, z = "graph-pick", Xe(!0), li(dt.graph);
        return;
      }
      default:
        return;
    }
    Xe(!0);
  }
  function Cn(p) {
    var g, v, x, P, G, Z;
    p.key === "Escape" && dt.openDay !== void 0 && ((v = (g = p.target).closest) != null && v.call(g, '[data-wb-open="day"]')) ? (dt.openDay = void 0, z = dt.opener, dt.opener = void 0, Xe(!0)) : p.key === "Escape" && dt.picking && ((P = (x = p.target).closest) != null && P.call(x, ".wbGraphCard")) ? (dt.picking = !1, z = "graph-pick", Xe(!0)) : p.key === "Escape" && dt.graph && ((Z = (G = p.target).closest) != null && Z.call(G, ".wbGraphCard")) && (dt.graph = void 0, Xe(!0));
  }
  let Ga = null;
  function di(p) {
    var v, x;
    const g = (x = (v = p.target).closest) == null ? void 0 : x.call(v, ".wbStripScroll");
    !g || p.button !== 0 || (Ga = { startX: p.pageX, left: g.scrollLeft, moved: !1 }, g.classList.add("wbHeld"), window.addEventListener("mousemove", $a), window.addEventListener("mouseup", pi, { once: !0 }));
  }
  function $a(p) {
    const g = S.querySelector(".wbStripScroll");
    if (!Ga || !g) return;
    const v = p.pageX - Ga.startX;
    !Ga.moved && Math.abs(v) > 1 && (Ga.moved = !0, g.classList.add("wbDragging")), g.scrollLeft = Ga.left - v;
  }
  function pi() {
    Ga = null, window.removeEventListener("mousemove", $a);
    const p = S.querySelector(".wbStripScroll");
    if (!p) return;
    p.classList.remove("wbDragging", "wbHeld");
    const g = [...p.querySelectorAll(".wbSnap")];
    if (g.length) {
      const v = g.reduce((x, P) => Math.abs(P.offsetLeft - p.scrollLeft) < Math.abs(x.offsetLeft - p.scrollLeft) ? P : x);
      p.scrollTo({ left: v.offsetLeft, behavior: "smooth" });
    }
  }
  const $r = (p) => {
    var v, x;
    const g = p.target;
    (v = g.matches) != null && v.call(g, "[data-range-from]") ? dt.range.pickFrom = g.value : (x = g.matches) != null && x.call(g, "[data-range-to]") && (dt.range.pickTo = g.value);
  };
  S.addEventListener("change", $r), S.addEventListener("click", _n), S.addEventListener("keydown", Cn), N.addEventListener("change", $r), N.addEventListener("click", _n), N.addEventListener("keydown", Cn), S.addEventListener("mousedown", di);
  const hi = 64, An = 30;
  let io = null, so = 0;
  const lo = () => {
    so = 0, S.querySelectorAll(".wbPollen .wbPush").forEach((p) => {
      let g = 0, v = 0;
      if (io) {
        const x = p.parentElement.getBoundingClientRect(), P = x.left + x.width / 2 - io.x, G = x.top + x.height / 2 - io.y, Z = Math.hypot(P, G) || 1;
        if (Z < hi) {
          const Q = (1 - Z / hi) * An;
          g = P / Z * Q, v = G / Z * Q;
        }
      }
      p.style.transform = g || v ? "translate(" + g.toFixed(1) + "px," + v.toFixed(1) + "px)" : "";
    }), io && (so = requestAnimationFrame(lo));
  }, Ln = (p) => {
    var v, x;
    if (!((x = (v = p.target).closest) == null ? void 0 : x.call(v, ".wbPollen")) || Je != null && Je.matches) {
      io && (io = null, so || (so = requestAnimationFrame(lo)));
      return;
    }
    io = { x: p.clientX, y: p.clientY }, so || (so = requestAnimationFrame(lo));
  }, ui = () => {
    io = null, so || (so = requestAnimationFrame(lo));
  };
  S.addEventListener("pointermove", Ln), S.addEventListener("pointerleave", ui);
  const fr = typeof ResizeObserver == "function" ? new ResizeObserver(() => Gr(performance.now())) : null;
  fr == null || fr.observe(S);
  const ia = typeof ResizeObserver == "function" ? new ResizeObserver((p) => p.forEach((g) => {
    const v = g.target;
    v._tiles && (v.clientWidth !== v._w || v.clientHeight !== v._h) && fa(v);
  })) : null;
  function fa(p) {
    var Z;
    const g = p.clientWidth, v = p.clientHeight;
    if (!g || !v || et) return;
    const x = V1(Number(p.dataset.lat), Number(p.dataset.lon), g, v), P = !!((Z = S.closest("#app")) != null && Z.classList.contains("light")), G = (Q) => ' style="left:' + Q.left + "px;top:" + Q.top + 'px"';
    p._tiles = x, p._w = g, p._h = v, p._frames = null, p._built = Date.now(), p.innerHTML = '<div class="wbRadarLayer wbRadarBase">' + x.map((Q) => '<img src="https://' + "abcd"[(Q.x + Q.y) % 4] + ".basemaps.cartocdn.com/" + (P ? "light_all" : "dark_all") + "/" + Zc + "/" + Q.x + "/" + Q.y + '.png"' + G(Q) + ' alt="">').join("") + '</div><div class="wbRadarFrames"></div><i class="wbRadarHome"></i><span class="wbRadarTime"></span><span class="wbRadarCredit">© OpenStreetMap · CARTO · RainViewer</span>', ia == null || ia.observe(p), W1().then((Q) => {
      !p.isConnected || et || p._tiles !== x || (p.querySelector(".wbRadarFrames").innerHTML = Q.frames.map(($, at) => '<div class="wbRadarLayer wbRadarRain" data-i="' + at + '" hidden>' + x.map((lt) => '<img src="' + Q.host + $.path + "/" + er + "/" + Zc + "/" + lt.x + "/" + lt.y + '/2/1_1.png"' + G(lt) + ' alt="">').join("") + "</div>").join(""), p._frames = Q.frames, p._hold = 0, fi(p, Q.frames.findLastIndex(($) => $.past)));
    }).catch(() => {
      p.isConnected && (p.querySelector(".wbRadarTime").textContent = kt.radarOff);
    });
  }
  function fi(p, g) {
    const v = p._frames;
    if (!(v != null && v.length)) return;
    p._i = g, p.querySelectorAll(".wbRadarRain").forEach((P) => {
      P.hidden = Number(P.dataset.i) !== g;
    });
    const x = v[g];
    p.querySelector(".wbRadarTime").textContent = na(new Date(x.time * 1e3), n == null ? void 0 : n()) + (x.past ? "" : " · " + kt.forecastTag);
  }
  function rs() {
    S.querySelectorAll(".wbRadarMap").forEach((p) => {
      if (!p._frames) return;
      if (Date.now() - p._built > Cu) {
        fa(p);
        return;
      }
      if (Je != null && Je.matches) return;
      if (p._hold > 0) {
        p._hold -= lh;
        return;
      }
      const g = p._frames.length - 1, v = p._frames.findLastIndex((P) => P.past), x = p._i >= g ? 0 : p._i + 1;
      fi(p, x), (x === v || x === g) && (p._hold = q1);
    });
  }
  const ns = () => S.querySelectorAll(".wbRadarImg").forEach((p) => {
    const g = p.dataset.src;
    p.src = g + (g.includes("?") ? "&" : "?") + "hc=" + Date.now();
  }), mr = typeof MutationObserver == "function" ? new MutationObserver(() => S.querySelectorAll(".wbRadarMap").forEach((p) => {
    p._tiles && fa(p);
  })) : null, is = S.closest("#app");
  is && (mr == null || mr.observe(is, { attributes: !0, attributeFilter: ["class"] }));
  const Je = (Tn = window.matchMedia) == null ? void 0 : Tn.call(window, "(prefers-reduced-motion: reduce)"), Ur = () => {
    ci(), Gr(performance.now());
  };
  (co = Je == null ? void 0 : Je.addEventListener) == null || co.call(Je, "change", Ur);
  const al = [
    setInterval(() => {
      It = /* @__PURE__ */ new Date(), Xe(!0);
    }, O1),
    setInterval(() => {
      K = /* @__PURE__ */ new Date(), Xe(!0);
    }, N1),
    setInterval(Br, P1),
    setInterval(rs, lh),
    setInterval(ns, Ze)
  ];
  return Xe(!0), ci(), {
    update() {
      Xe(!1);
    },
    // a choice in Settings changed (Next hours' window)
    refresh() {
      Xe(!0);
    },
    setStyle(p) {
      !p || p === l || (l = p, S.dataset.style = l, N.dataset.style = l, Xe(!0), ci());
    },
    destroy() {
      var p;
      cancelAnimationFrame(so), S.removeEventListener("pointermove", Ln), S.removeEventListener("pointerleave", ui), et = !0, al.forEach(clearInterval), ut && cancelAnimationFrame(ut), ut = 0, fr == null || fr.disconnect(), ia == null || ia.disconnect(), mr == null || mr.disconnect(), (p = Je == null ? void 0 : Je.removeEventListener) == null || p.call(Je, "change", Ur), pi(), S.removeEventListener("click", _n), S.removeEventListener("change", $r), S.removeEventListener("keydown", Cn), S.removeEventListener("mousedown", di), N.removeEventListener("click", _n), N.removeEventListener("change", $r), N.removeEventListener("keydown", Cn), ["daily", "hourly"].forEach(pt), S.remove(), N.remove();
    }
  };
}
const ji = "#E1E1E1", _h = "#F7F4F0", Dc = "#03a9f4", ie = 14, se = 172;
let Lg = 0;
const Le = (r) => Math.round(r * 100) / 100, Ho = (r, n, i) => Math.max(n, Math.min(i, r)), ir = (r, n, i, l, u, b) => '<rect x="' + Le(r) + '" y="' + Le(n) + '" width="' + Le(i) + '" height="' + Le(l) + '" fill="' + u + '"' + (b != null ? ' opacity="' + b + '"' : "") + "/>", Ec = (r) => r.map((n, i) => (i ? "L" : "M") + Le(n[0]) + " " + Le(n[1])).join("");
function Bc(r) {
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
function Tg(r) {
  const n = r < 2 ? r + 24 : r;
  let i = Cr[0], l = Cr[Cr.length - 1];
  for (let w = 0; w < Cr.length - 1; w++) if (n >= Cr[w][0] && n <= Cr[w + 1][0]) {
    i = Cr[w], l = Cr[w + 1];
    break;
  }
  const u = (n - i[0]) / (l[0] - i[0]), b = u * u * (3 - 2 * u), m = (w, T) => {
    const E = parseInt(w.slice(1), 16), S = parseInt(T.slice(1), 16);
    return "#" + [16, 8, 0].map((D) => Math.round((E >> D & 255) + ((S >> D & 255) - (E >> D & 255)) * b).toString(16).padStart(2, "0")).join("");
  };
  return { top: m(i[1][0], l[1][0]), bot: m(i[1][1], l[1][1]), warm: m(i[1][2], l[1][2]), cool: m(i[1][3], l[1][3]), op: i[1][4] + (l[1][4] - i[1][4]) * b, t: n };
}
function Dg(r) {
  const n = parseInt(r.slice(1), 16), i = (n >> 16 & 255) / 255, l = (n >> 8 & 255) / 255, u = (n & 255) / 255, b = Math.max(i, l, u), m = Math.min(i, l, u);
  let w = 0, T = 0;
  const E = (b + m) / 2;
  if (b !== m) {
    const S = b - m;
    T = E > 0.5 ? S / (2 - b - m) : S / (b + m), w = (b === i ? (l - u) / S + (l < u ? 6 : 0) : b === l ? (u - i) / S + 2 : (i - l) / S + 4) / 6;
  }
  return [w * 360, T * 100, E * 100];
}
function qu(r, n, i) {
  n = Ho(n, 0, 100) / 100, i = Ho(i, 0, 100) / 100;
  const l = (m) => (m + r / 30) % 12, u = n * Math.min(i, 1 - i), b = (m) => i - u * Math.max(-1, Math.min(l(m) - 3, Math.min(9 - l(m), 1)));
  return "#" + [b(0), b(8), b(4)].map((m) => Math.round(m * 255).toString(16).padStart(2, "0")).join("");
}
const [Wu, Vu, ju] = Dg(ji), Ch = qu(Wu, Vu, Math.max(6, ju - 14)), Eg = qu(Wu, Vu, Math.min(96, ju + 16));
function Bg(r, n, i, l, u) {
  const b = se / 2, m = se * 0.12, w = b - (b - m) * r, T = (Y) => Y ** 1.3, E = Ho(i, -1.5, 1.5), S = (Y) => -(Math.abs(E) * 4.6 * Y ** 1.5) * Math.sign(E), D = r * 1.4, N = (Y, X) => {
    const j = Math.min(4.8, Math.abs(i) * 2.6) * (X ? 1 : -1) * Math.sign(i || 1), H = X ? Y + w : Y, et = X ? Y : Y + w, rt = (mt) => H + S(mt) + j * Math.sin(mt * Math.PI * 1.2 + l) * T(mt) * 1.4 + D * Math.sin(mt * Math.PI * 2 + l * 0.6) * T(mt) * (X ? 1 : -1), ut = [[et, ie]];
    for (let mt = 0; mt <= 12; mt++) ut.push([rt(mt / 12), ie + se * mt / 12]);
    ut.push([et, ie + se]);
    let tt = '<path d="' + Ec(ut) + 'Z" fill="' + ji + '"/>';
    if (u) return tt;
    const V = 1.35 + ((X ? i > 0 : i < 0) ? 0.35 : 0), z = (mt) => {
      const Lt = mt / 7, dt = X ? 1 - Lt : Lt, U = (1 - dt) ** 1.3, It = Y + w * Lt;
      return Array.from({ length: 13 }, (K, it) => {
        const ct = it / 12;
        return [It + S(ct) * U + j * V * Math.sin(ct * Math.PI * 1.2 + l - dt * 3.2) * T(ct) * 1.4 * U + D * 1.6 * Math.sin(ct * Math.PI * 2 + l * 0.6 - dt * 2.5) * T(ct) * r * (0.4 + 0.6 * U), ie + se * ct];
      });
    }, nt = [1, 2, 3, 4, 5, 6].map(z);
    for (let mt = 0; mt < 6; mt += 2) tt += '<path d="' + Ec(nt[mt]) + Ec(nt[mt + 1].slice().reverse()).replace("M", "L") + 'Z" fill="#fff"/>';
    return tt;
  }, M = b - (b - m) * n;
  return { body: N(ie, !0) + N(ie + se - w, !1), rails: [{ x: ie + M - 4, y: ie, w: 4, h: se }, { x: ie + se - M, y: ie, w: 4, h: se }], head: 6.4 };
}
function Pg(r, n, i) {
  const l = se * (1 - r);
  let u = "";
  if (l > 1 && (u += ir(ie, ie, se, l, ji), !i))
    for (let b = 1; b < 7; b += 2) u += ir(ie + se * b / 7, ie, se / 7, l, "#fff");
  return { body: u, rails: [{ x: ie, y: ie + se * (1 - n) - 7, w: se, h: 11 }], head: 10.4 };
}
function Rg(r, n, i, l) {
  const u = 9 - 7 * (i / 100), b = ie + se * (1 - r), m = Math.ceil(se / 10) + 1, w = ie + u / 2, T = (ie + se - u / 2 - w) / (m - 1), E = 0.8, S = 0.6, D = Array.from({ length: m }, (Y, X) => Math.max(w + X * S, Math.min(w + X * T, b - u / 2 - (m - 1 - X) * S))), N = D.slice(0, -1).map((Y, X) => Ho((D[X + 1] - Y - S) / (T - S), 0, 1));
  N.push(N[m - 2]);
  let M = "";
  return D.forEach((Y, X) => {
    const j = E + (u - E) * N[X], H = Math.max(0.5, j / 2), et = Math.max(0.4, j * 0.114);
    M += ir(ie, Y - H, se, Math.max(1, j), ji), !l && j > 2.2 && (M += ir(ie, Y + H - et, se, et, Ch) + ir(ie, Y - H, se, et * 0.55, Eg, 0.75));
  }), l || [0.22, 0.78].forEach((Y) => {
    M += ir(ie + se * Y - 0.7, ie, 1.4, Math.max(0, D[m - 1] + 1 - ie), Ch, 0.85);
  }), { body: M, rails: [{ x: ie, y: ie + se * (1 - n) - 8, w: se, h: 8 }], head: 8.8 };
}
const Ah = (r, n, i, l, u, b, m) => r === "curtain" ? Bg(n, i, u, b, m) : r === "venetian" ? Rg(n, i, l, m) : Pg(n, i, m);
function Hg(r, n) {
  let i = "", l = "";
  return n.forEach((u) => {
    const b = u.w > u.h, m = Ho(b ? ie + se / 2 : u.x + u.w / 2, 17, 183), w = Ho(b ? u.y + u.h / 2 : ie + se / 2, 17, 183);
    i += b ? ir(ie, Ho(u.y + u.h / 2, ie, ie + se) - 1, se, 2, Dc) : ir(Ho(u.x + u.w / 2, ie, ie + se) - 1, ie, 2, se, Dc);
    const T = b ? "M" + Le(m - 4) + " " + Le(w - 3) + "l4 -3l4 3M" + Le(m - 4) + " " + Le(w + 3) + "l4 3l4 -3" : "M" + Le(m - 3) + " " + Le(w - 4) + "l-3 4l3 4M" + Le(m + 3) + " " + Le(w - 4) + "l3 4l-3 4";
    l += '<circle cx="' + Le(m) + '" cy="' + Le(w) + '" r="11" fill="' + Dc + '" filter="url(#' + r + 's)"/><path d="' + T + '" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>';
  }), { lines: i, knobs: l };
}
function Og(r, n) {
  const i = /* @__PURE__ */ new Date(), l = Tg(i.getHours() + i.getMinutes() / 60), u = 42 + 18 * Math.sin(l.t * 0.5), b = l.t >= 5 && l.t <= 20 ? 40 - 48 * Math.sin(Math.PI * (l.t - 5) / 15) : 80, m = Ah(n.kind, n.pos / 100, n.bar / 100, n.tilt, n.vel, n.ph, !1), w = n.ghostAlpha > 4e-3 && n.ghost != null ? Ah(n.kind, n.ghost / 100, n.ghost / 100, n.tilt, 0, 0, !0).body : "", T = n.grip > 4e-3 ? Hg(r, m.rails) : null, E = (S) => ir(ie, ie, se, se, S);
  return '<svg viewBox="0 0 200 200" aria-hidden="true" focusable="false"><defs><clipPath id="' + r + 'c"><rect x="14" y="14" width="172" height="172" rx="8"/></clipPath><linearGradient id="' + r + 'l" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + l.top + '"/><stop offset="1" stop-color="' + l.bot + '"/></linearGradient><radialGradient id="' + r + 'w" cx="' + Le(u) + '%" cy="' + Le(b) + '%" r="58%"><stop offset="0" stop-color="' + l.warm + '" stop-opacity="' + Le(l.op * 0.8) + '"/><stop offset="1" stop-color="' + l.warm + '" stop-opacity="0"/></radialGradient><radialGradient id="' + r + 'k" cx="' + Le(100 - u * 0.8) + '%" cy="' + Le(100 - b * 0.6) + '%" r="62%"><stop offset="0" stop-color="' + l.cool + '" stop-opacity="' + Le(l.op * 0.64) + '"/><stop offset="1" stop-color="' + l.cool + '" stop-opacity="0"/></radialGradient><filter id="' + r + 's" x="-5%" y="-50%" width="110%" height="300%"><feDropShadow dx="0" dy="1.2" stdDeviation="1.2" flood-color="#000" flood-opacity=".18"/></filter></defs><rect x="6" y="6" width="188" height="188" rx="16" fill="' + _h + '" stroke="#E3E3E3" stroke-width=".4"/><g clip-path="url(#' + r + 'c)">' + E("url(#" + r + "l)") + E("url(#" + r + "w)") + E("url(#" + r + "k)") + (w ? '<g opacity="' + Le(n.ghostAlpha) + '">' + w + "</g>" : "") + m.body + '<rect x="14" y="14" width="172" height="' + m.head + '" fill="' + ji + '" filter="url(#' + r + 's)"/></g>' + (T ? '<g clip-path="url(#' + r + 'c)" opacity="' + Le(n.grip) + '">' + T.lines + "</g>" : "") + '<rect x="13.5" y="13.5" width="173" height="173" rx="8.5" fill="none" stroke="' + _h + '" stroke-width="3"/>' + (T ? '<g opacity="' + Le(n.grip) + '">' + T.knobs + "</g>" : "") + "</svg>";
}
function Ng({ onMove: r, onSet: n }) {
  var tt;
  const i = "cv" + ++Lg, l = document.createElement("div");
  l.className = "tfCoverArt";
  const u = (tt = window.matchMedia) == null ? void 0 : tt.call(window, "(pointer: coarse)").matches;
  let b = null;
  const m = { pos: 0, tilt: 0, vel: 0, ph: 0, grip: 0, ghost: 0, gpos: null, last: 0 };
  let w = 0, T = !1, E = !1, S = null, D = 0, N = 0;
  const M = () => (b == null ? void 0 : b.kind) === "curtain" ? "x" : "y", Y = () => S || T || E || b.moving || b.target != null ? 1 : u ? performance.now() < N ? 1 : 0.4 : 0, X = () => {
    l.innerHTML = Og(i, { kind: b.kind, pos: m.pos, bar: b.target ?? m.pos, tilt: m.tilt, vel: m.vel, ph: m.ph, ghost: m.gpos, ghostAlpha: m.ghost, grip: m.grip });
  };
  function j(V) {
    w = 0;
    const z = m.last ? Math.min(0.064, (V - m.last) / 1e3) : 1 / 60, nt = z * 60;
    m.last = V;
    const mt = b.pos - m.pos, Lt = m.pos;
    m.pos += Math.sign(mt) * Math.min(Math.abs(mt), Math.max(10.5, Math.abs(mt) * 1.4) * z), Math.abs(b.pos - m.pos) < 0.03 && (m.pos = b.pos), m.vel = m.vel * 0.86 + (m.pos - Lt) / nt * 0.14, Math.abs(m.vel) < 0.015 && m.pos === b.pos && (m.vel = 0), (m.pos !== Lt || m.vel) && (m.ph += (0.06 + Math.abs(m.vel) * 0.03) * nt);
    const dt = b.tilt - m.tilt;
    m.tilt += Math.sign(dt) * Math.min(Math.abs(dt), Math.max(60, Math.abs(dt) * 4) * z);
    const U = Y();
    m.grip += (U - m.grip) * Math.min(1, z * (U > m.grip ? 11 : 3.5)), Math.abs(U - m.grip) < 0.01 && (m.grip = U);
    const It = b.target != null && Math.abs(b.target - m.pos) > 0.5 ? 0.22 : 0;
    b.target != null && (m.gpos = b.target), m.ghost += (It - m.ghost) * Math.min(1, z * (It > m.ghost ? 16 : 3)), Math.abs(It - m.ghost) < 4e-3 && (m.ghost = It), X(), m.pos !== b.pos || m.vel || m.tilt !== b.tilt || m.grip !== U || m.ghost !== It ? w = requestAnimationFrame(j) : m.last = 0;
  }
  const H = () => {
    b && !w && (w = requestAnimationFrame(j));
  }, et = setInterval(() => {
    b && !w && X();
  }, 60 * 1e3), rt = (V) => {
    const z = l.getBoundingClientRect();
    return M() === "x" ? (V.clientX - z.left) / z.width : (V.clientY - z.top) / z.height;
  };
  l.addEventListener("pointerdown", (V) => {
    var mt;
    if (!(b != null && b.canSet) || V.button > 0) return;
    V.preventDefault(), (mt = l.setPointerCapture) == null || mt.call(l, V.pointerId);
    const z = b.target ?? b.pos, nt = l.getBoundingClientRect();
    S = { p0: rt(V), from: z, x0: V.clientX, value: null, side: null }, b.kind === "curtain" && z > 0 && (S.side = (V.clientX - nt.left) / nt.width < 0.5 ? "L" : "R"), H();
  }), l.addEventListener("pointermove", (V) => {
    if (!S) return;
    let z;
    if (b.kind === "curtain") {
      if (!S.side) {
        const mt = V.clientX - S.x0;
        if (Math.abs(mt) < 4) return;
        S.side = mt < 0 ? "L" : "R";
      }
      const nt = (se / 2 - se * 0.12) / 200;
      z = S.from + (S.side === "L" ? -1 : 1) * ((rt(V) - S.p0) / nt) * 100;
    } else z = S.from - (rt(V) - S.p0) / (se / 200) * 100;
    S.value = Ho(z, 0, 100), r(S.value);
  });
  const ut = () => {
    if (!S) return;
    const V = S.value;
    S = null, V != null && n(Math.round(V)), H();
  };
  return l.addEventListener("pointerup", ut), l.addEventListener("pointercancel", ut), l.addEventListener("lostpointercapture", ut), l.addEventListener("pointerenter", () => {
    T = !0, H();
  }), l.addEventListener("pointerleave", () => {
    T = !1, H();
  }), l.addEventListener("focus", () => {
    E = l.matches(":focus-visible"), H();
  }), l.addEventListener("blur", () => {
    E = !1, H();
  }), l.addEventListener("keydown", (V) => {
    if (!(b != null && b.canSet)) return;
    const z = Math.round(b.target ?? b.pos), nt = V.shiftKey ? 10 : 1, mt = { ArrowUp: z + nt, ArrowRight: z + nt, ArrowDown: z - nt, ArrowLeft: z - nt, PageUp: z + 25, PageDown: z - 25, Home: 0, End: 100 }[V.key];
    if (mt == null) return;
    V.preventDefault();
    const Lt = Ho(mt, 0, 100);
    r(Lt), clearTimeout(D), D = setTimeout(() => n(Lt), 500);
  }), {
    el: l,
    update(V) {
      const z = !b;
      b = V, z && (m.pos = b.pos, m.tilt = b.tilt, N = performance.now() + 1500, u && setTimeout(H, 1600)), l.classList.toggle("x", M() === "x"), l.classList.toggle("y", M() === "y"), b.canSet ? (l.tabIndex = 0, l.setAttribute("role", "slider"), l.setAttribute("aria-valuemin", "0"), l.setAttribute("aria-valuemax", "100"), l.setAttribute("aria-valuenow", String(Math.round(b.target ?? b.pos))), l.setAttribute("aria-orientation", M() === "x" ? "horizontal" : "vertical")) : l.setAttribute("role", "img"), l.setAttribute("aria-label", b.name + (b.canSet ? " position" : "")), l.setAttribute("aria-valuetext", b.text), H();
    },
    destroy() {
      cancelAnimationFrame(w), w = 0, clearInterval(et), clearTimeout(D), l.remove();
    }
  };
}
const ha = (r) => Math.round(r * 100) / 100, Ue = (r) => r * Math.PI / 180, Tr = (r, n, i) => r + (n - r) * i, Pc = {
  iso: { yaw: 45, pitch: 35.26, label: "Isometric" },
  three: { yaw: 22, pitch: 50, label: "Three-quarter" },
  tilted: { yaw: 7, pitch: 66, label: "Tilted" },
  front: { yaw: 0, pitch: 60, label: "Front" },
  // straight on, angled up 30° from Flat so the front edges show it is 3D
  flat: { yaw: 0, pitch: 90, label: "Flat" }
  // dead straight on; only the shadows show depth
};
function Lh(r, n, i, l = 45, u = 35.26) {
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
const sr = (r, n = !0) => "M" + r.map(([i, l]) => `${ha(i)} ${ha(l)}`).join("L") + (n ? "Z" : "");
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
function Te(r, n, i, l = !0, u = (b, m, w) => [b, m, w]) {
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
const Oo = (r, n) => ({ ...r, verts: r.verts.map(n) }), Wi = (r, n, i) => ([l, u, b]) => [l + r, u + n, b + i], js = (r, n = 0, i = 0) => {
  const l = Math.cos(Ue(r)), u = Math.sin(Ue(r));
  return ([b, m, w]) => [n + (b - n) * l - (m - i) * u, i + (b - n) * u + (m - i) * l, w];
}, Kc = (r, n = 0, i = 0) => {
  const l = Math.cos(Ue(r)), u = Math.sin(Ue(r));
  return ([b, m, w]) => [b, n + (m - n) * l + (w - i) * u, i - (m - n) * u + (w - i) * l];
}, Ig = (r, n) => [r[0] - n[0], r[1] - n[1], r[2] - n[2]], Th = (r, n) => r[0] * n[0] + r[1] * n[1] + r[2] * n[2], Dh = (r) => r.reduce((n, i) => [n[0] + i[0] / r.length, n[1] + i[1] / r.length, n[2] + i[2] / r.length], [0, 0, 0]);
function Fg(r) {
  const n = [0, 0, 0];
  for (let i = 0; i < r.length; i++) {
    const l = r[i], u = r[(i + 1) % r.length];
    n[0] += (l[1] - u[1]) * (l[2] + u[2]), n[1] += (l[2] - u[2]) * (l[0] + u[0]), n[2] += (l[0] - u[0]) * (l[1] + u[1]);
  }
  return n;
}
function zu(r, n = [1, 1, 1]) {
  const i = Dh(r.verts);
  return r.faces.map((l) => {
    const u = l.idx.map((m) => r.verts[m]);
    let b = Fg(u);
    return Th(b, Ig(Dh(u), i)) < 0 && (b = [-b[0], -b[1], -b[2]]), Th(b, n) > 1e-6 * Math.hypot(...b);
  });
}
const wo = (r, n, i) => sr(n.faces[i].idx.map((l) => r.p(n.verts[l])));
function De(r, n, i = "", l = "") {
  const u = n.verts.map(r.p), b = zu(n, r.V);
  let m = "";
  n.faces.forEach((E, S) => {
    b[S] && (m += sr(E.idx.map((D) => u[D])));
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
    (Y !== X || Y && X && !j) && (T += `M${ha(u[E][0])} ${ha(u[E][1])}L${ha(u[S][0])} ${ha(u[S][1])}`);
  }
  return `<g${i ? ` data-part="${i}"` : ""}${l ? ` class="${l}"` : ""}><path class="face" d="${m}"/><path class="edge" d="${T}"/></g>`;
}
function qg(r) {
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
let Wg = 0;
function Ke(r, n, i, l, u = "") {
  const b = n.verts.filter((T) => T[2] >= i - 0.01).map(([T, E, S]) => r.p([T + (S - i) * r.L[0], E + (S - i) * r.L[1], i]));
  if (b.length < 3) return "";
  const m = sr(qg(b));
  if (!u) return `<path class="shade" fill="url(#${l})" d="${m}"/>`;
  const w = `clip${++Wg}`;
  return `<clipPath id="${w}"><path d="${u}"/></clipPath><path class="shade" fill="url(#${l})" clip-path="url(#${w})" d="${m}"/>`;
}
const Dr = (r, n, i = "edge", l = !0) => `<path class="${i}" d="${sr(n.map(r.p), l)}"/>`, xa = (r, n, i, l = "edge") => {
  const [u, b] = r.p(n), [m, w] = r.p(i);
  return `<path class="${l}" d="M${ha(u)} ${ha(b)}L${ha(m)} ${ha(w)}"/>`;
};
function gn(r, n, i, l, { part: u = "", cls: b = "", w: m = 0 } = {}) {
  const [w, T] = r.p(n), E = r.k, S = `matrix(${ha(E * r.cy)} ${ha(E * r.sy * r.sp)} ${ha(-E * r.sy)} ${ha(E * r.cy * r.sp)} ${ha(w)} ${ha(T)})`, D = m ? `<rect x="${-m / 2}" y="${-l * 0.9}" width="${m}" height="${l * 1.8}" fill="transparent"/>` : "";
  return `<g transform="${S}"${u ? ` data-part="${u}"` : ""}>${D}<text class="st ${b}" font-size="${l}" text-anchor="middle" dominant-baseline="central">${i}</text></g>`;
}
class Vg {
  constructor(n, i = 0.24, l = 0.62) {
    this.x = n, this.t = n, this.v = 0, this.k = i, this.d = l;
  }
  step() {
    return this.v = (this.v + (this.t - this.x) * this.k) * this.d, this.x += this.v, Math.abs(this.v) < 1e-3 && Math.abs(this.t - this.x) < 1e-3 ? (this.x = this.t, this.v = 0, !1) : !0;
  }
}
const jg = "http://www.w3.org/2000/svg", zg = matchMedia("(prefers-reduced-motion: reduce)");
let Gg = 0;
class Er {
  constructor(n, i = {}) {
    qp(this, "tick", () => {
      let n = !1;
      for (const i of this.springs) n = i.step() || n;
      this.paint(), this.raf = n ? requestAnimationFrame(this.tick) : 0;
    });
    this.id = `ctl${++Gg}`, this.opts = i, this.onChange = i.onChange || (() => {
    }), this.springs = [];
    const l = Pc[i.camera] || Pc.iso;
    this.yaw = this.spring(l.yaw, 0.12, 0.7), this.pitch = this.spring(l.pitch, 0.12, 0.7), this.fillAmt = this.spring(i.fill ? 1 : 0, 0.14, 0.7), this.lift = 20;
    const u = this.svg = document.createElementNS(jg, "svg");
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
    const [n, i, l] = this.base, [u, b] = this.box, m = this.fillAmt.x, w = i + (u - 400) / 2, T = l + (b - 400) / 2, E = Lh(n, w, T, this.yaw.x, this.pitch.x);
    return m < 1e-3 ? E : Lh(n, Tr(w, u / 2, m), Tr(T, b / 2 + this.lift * E.cp * E.k / 2, m), this.yaw.x, this.pitch.x);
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
    return [Tr(n, S, l), Tr(i, D, l)];
  }
  setCamera(n) {
    const i = Pc[n];
    i && (this.yaw.t = i.yaw, this.pitch.t = i.pitch, this.kick());
  }
  spring(n, i, l) {
    const u = new Vg(n, i, l);
    return this.springs.push(u), u;
  }
  kick() {
    if (zg.matches) {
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
class $g extends Er {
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
    const i = this.v, l = 11 + this.h.x, [u, b] = this.size(68, 68), m = Math.min(u, b) / 68, w = Te(vo(u, b, 18 * m), 0, 8), T = Te($e(25 * m), 8, 11), E = Te($e(18.5 * m), 11, l), S = $e(12.5 * m).map(([N, M]) => [N, M, l]), D = Math.max(0, Math.min(1, this.glow.x));
    return Ke(i, w, 0, n) + De(i, w) + De(i, T, "cap") + Ke(i, E, 11, n, wo(i, T, 1)) + De(i, E, "cap") + Dr(i, S) + (D > 0.01 ? `<g style="opacity:${D.toFixed(3)}">${Dr(i, S, "accent")}</g>` : "");
  }
}
class Rc extends Er {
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
    const i = this.v, l = this.t.x, u = !!this.opts.bare, [b, m] = u ? this.size(48, 72) : this.size(72, 96), w = u ? b / 48 : b / 72, T = u ? m / 72 : m / 96, E = Math.min(w, T), S = u ? 0 : 6, D = S + 3, N = Tr(3, 12, l), M = Tr(12, 3, l), Y = (N + M) / 2 - 1.4, X = 31 * T, j = Te(vo(b, m, 16 * E), 0, 6), H = Te(vo(48 * w, 72 * T, 9 * E), S, D), et = [[-X, D], [X, D], [X, D + M], [0, D + Y], [-X, D + N]], rt = Te(et, -20 * w, 20 * w, !1, (z, nt, mt) => [mt, z, nt]), ut = (z) => D + (z < 0 ? Tr(N, Y, (z + X) / X) : Tr(Y, M, z / X)) + 0.05, tt = $e(4.2 * E, 36).map(([z, nt]) => [z, nt - X / 2, ut(nt - X / 2)]), V = [[0, X * 0.32], [0, X * 0.68]].map(([z, nt]) => [z, nt, ut(nt)]);
    return (u ? Ke(i, H, 0, n) : Ke(i, j, 0, n) + De(i, j)) + De(i, H, "paddle") + Ke(i, rt, D, n, wo(i, H, 1)) + De(i, rt, "paddle") + // words in place of O and I when it's given them (the light dial's Colour / White rocker, Matt 25 Nov): the
    // pressed half's word is the choice. labels[0] is On, at the front; labels[1] Off, at the back
    (this.opts.labels ? gn(i, [0, X / 2, ut(X / 2)], this.opts.labels[0], (this.opts.textSize || 6) * E, { part: "paddle", cls: this.on ? "sel" : "", w: 40 }) + gn(i, [0, -X / 2, ut(-X / 2)], this.opts.labels[1], (this.opts.textSize || 6) * E, { part: "paddle", cls: this.on ? "" : "sel", w: 40 }) : Dr(i, tt, this.on ? "edge mark" : "accent mark") + xa(i, V[0], V[1], this.on ? "accent mark" : "edge mark"));
  }
}
class Ug extends Er {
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
    const D = Math.min(32 * b, u - 12), N = D / 32, M = Te(vo(u, l, 16 * w), 0, 6), Y = Oo(Te(vo(D, 16 * w, 5 * w), 6, E), Wi(0, S, 0));
    let X = "";
    for (let et = 0; et <= 10; et++) {
      const rt = T - et * (2 * T) / 10, ut = (et % 5 === 0 ? 7 : 4) * b, tt = 9 * w;
      X += xa(i, [tt, rt, 6], [tt + ut, rt, 6]) + xa(i, [-tt, rt, 6], [-tt - ut, rt, 6]);
    }
    const j = vo(6 * w, 2 * T + 6 * w, 3 * w).map(([et, rt]) => [et, rt, 6]), H = [[-3 * w, T + 3 * w, 6], [3 * w, T + 3 * w, 6], [3 * w, S, 6], [-3 * w, S, 6]];
    return Ke(i, M, 0, n) + De(i, M, "plate") + `<g class="deco">${X}${Dr(i, j)}<path class="level" d="${sr(H.map(i.p))}"/></g>` + Ke(i, Y, 6, n, wo(i, M, 1)) + De(i, Y, "knob") + `<g class="deco">${xa(i, [-12 * N, S, E], [12 * N, S, E])}${xa(i, [-8 * N, S - 3.5 * w, E], [8 * N, S - 3.5 * w, E])}${xa(i, [-8 * N, S + 3.5 * w, E], [8 * N, S + 3.5 * w, E])}</g>`;
  }
}
class Eh extends Er {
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
    const i = this.v, l = 7 + this.kh.x, u = this.ang(this.val.x), [b, m] = this.size(92, 92), w = Math.min(b, m) / 92, T = w, E = w, S = (tt, V, z) => [tt * Math.cos(V) * T, tt * Math.sin(V) * E, z], D = Te($e(46 * w, 72), 0, 7), N = Te($e(22 * w, 64), 7, l), M = Math.min(this.now ?? this.value, this.value), Y = Math.max(this.now ?? this.value, this.value);
    let X = "";
    const j = Math.round((this.max - this.min) / this.tickStep), H = Math.max(1, Math.round(this.major / 2));
    for (let tt = 0; tt <= j; tt++) {
      const V = this.min + tt * this.tickStep, z = Ue(this.ang(V)), nt = tt % this.major === 0, mt = nt ? 36.5 : tt % H === 0 ? 34.5 : 33.2, Lt = !this.tint && this.now != null && V >= M && V <= Y && this.value > this.now, dt = this.tint ? 'edge tint" style="stroke:' + this.tint(V) : Lt ? "accent" : "edge";
      X += xa(i, S(30, z, 7), S(this.tint ? 37 : mt, z, 7), dt);
      const U = nt ? this.labelOf(V) : null;
      U != null && U !== "" && (X += gn(i, S(41.5, z, 7), U, 4 * w));
    }
    let et = "";
    for (let tt = 0; tt < 40; tt++) {
      const V = Ue(u + tt * 9), z = Math.cos(V), nt = Math.sin(V), mt = 22 * w;
      z * i.V[0] + nt * i.V[1] > 0.12 * Math.hypot(i.V[0], i.V[1]) && (et += xa(i, [mt * z, mt * nt, 9], [mt * z, mt * nt, l - 2.2]));
    }
    this.title && (X += gn(i, S(37, Ue(90 - this.yaw.x), 7), this.title, 4.6 * w, { cls: "sel" }));
    const rt = Ue(u), ut = $e(18.5 * w, 64).map(([tt, V]) => [tt, V, l]);
    return Ke(i, D, 0, n) + De(i, D, "knob") + `<g class="deco">${X}</g>` + Ke(i, N, 7, n, wo(i, D, 1)) + De(i, N, "knob") + `<g class="deco">${et}${Dr(i, ut)}` + (this.tint ? `<path class="swatch" style="fill:${this.tint(this.value)}" d="${sr($e(8 * w, 40).map(([tt, V]) => i.p([tt, V, l])))}"/>` : "") + `${xa(i, [(this.tint ? 10 : 5) * w * Math.cos(rt), (this.tint ? 10 : 5) * w * Math.sin(rt), l], [15.5 * w * Math.cos(rt), 15.5 * w * Math.sin(rt), l], "edge pointer")}</g>`;
  }
}
class Yg extends Er {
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
    const i = this.v, l = this.A.x - this.yaw.x, u = 12 + this.ph.x, [b, m] = this.size(92, 92), w = b / 92, T = m / 92, E = Math.min(w, T), S = Te(vo(b, m, 20 * E), 0, 7), D = Te($e(15 * E, 48), 7, 12), N = Oo(Te([[-12, -5], [16, -5], [24, 0], [16, 5], [-12, 5]].map(([Y, X]) => [Y * E, X * E]), 12, u, !1), js(l));
    let M = "";
    return this.positions.forEach((Y, X) => {
      const j = Ue(Y.a - this.yaw.x), H = X === this.index, et = Math.cos(j), rt = Math.sin(j), ut = $e(1.7 * E, 20).map(([tt, V]) => [tt + 26.5 * et * w, V + 26.5 * rt * T, 7]);
      M += H ? `<path class="dotfill" d="${sr(ut.map(i.p))}"/>` : Dr(i, ut), M += gn(i, [37.5 * et * w, 37.5 * rt * T, 7], Y.label, 5.6 * E, { part: `pos-${X}`, cls: H ? "sel" : "", w: 26 });
    }), Ke(i, S, 0, n) + De(i, S) + M + Ke(i, N, 7, n, wo(i, S, 1)) + De(i, D, "knob") + De(i, N, "knob") + `<g class="deco">${xa(i, js(l)([6 * E, 0, u]), js(l)([19 * E, 0, u]))}</g>`;
  }
}
class Zg extends Er {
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
    const i = this.v, l = 6, u = l - 23, b = 6, [m, w] = this.size(86, 104), T = Math.min(m / 86, w / 104), E = ([V, z, nt]) => [V * T, z * T, 6 + (nt - 6) * T], S = Te(vo(m, w, 18 * T), 0, 6), D = Oo(Te($e(8, 40), 6, 10), (V) => E(Wi(0, l, 0)(V))), N = (V) => E(Wi(0, l, 10)(Kc(this.phi.x)(V))), M = Oo(Te($e(2.2, 20), 0, 13.5), N), Y = Oo(Te($e(3.8, 24), 12.5, 17.5), N), X = (V) => E(Kc(-this.lid.x, u, b)(V)), j = Oo(Te(vo(40, 46, 7), 6, 30), (V) => X(Wi(0, l, 0)(V))), H = zu(j, i.V);
    let et = "";
    if (H[1]) {
      let V = "";
      for (let nt = -84; nt <= 84; nt += 12) {
        const mt = [[nt - 40, l - 40], [nt - 34, l - 40], [nt + 46, l + 40], [nt + 40, l + 40]].map(([Lt, dt]) => i.p(X([Lt, dt, 30])));
        V += `<path class="level" d="${sr(mt)}"/>`;
      }
      const z = `${this.id}s`;
      et += `<clipPath id="${z}"><path d="${wo(i, j, 1)}"/></clipPath><g clip-path="url(#${z})">${V}</g>`;
    }
    H[0] && (et += Dr(i, vo(32, 38, 4).map(([V, z]) => X([V, z + l, 6]))));
    const rt = `<g data-part="toggle">${De(i, D)}${De(i, M)}${De(i, Y)}</g>`, ut = `<g data-part="cover">${De(i, j)}<g class="deco">${et}</g></g>`, tt = this.lid.x > 45;
    return Ke(i, S, 0, n) + De(i, S) + Ke(i, j, 6, n, wo(i, S, 1)) + Ke(i, Y, 6, n, wo(i, S, 1)) + (tt ? ut + rt : rt + ut);
  }
}
class Bh extends Er {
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
    const i = this.v, [l, u] = this.size(64, 84), b = Math.min(l / 64, u / 84), m = ([j, H, et]) => [j * b, H * b, 6 + (et - 6) * b], w = this.press.x * 1.2, T = Te(vo(l, u, 16 * b), 0, 6), E = Oo(Te($e(10, 6).map(([j, H]) => [j, H]), 6, 9 - w, !1), (j) => m(js(30)(j))), S = Oo(Te($e(6.5, 36), 9 - w, 12 - w), m), D = (j) => m(Wi(0, 0, 12 - w)(Kc(this.phi.x)(j))), N = Oo(Te($e(2.3, 20), 0, 15), D), M = Oo(Te($e(4, 24), 14, 19), D), Y = u / 2 - 13 * b, X = (j, H, et) => gn(i, [0, H, 6], j, (this.opts.textSize || 6) * b, { part: "lever", cls: et ? "sel" : "", w: 30 });
    return Ke(i, T, 0, n) + De(i, T) + X(this.labels[0], -Y, this.on) + X(this.labels[1], Y, !this.on) + Ke(i, M, 6, n, wo(i, T, 1)) + Ke(i, N, 6, n, wo(i, T, 1)) + `<g data-part="lever">${De(i, E)}${De(i, S)}${De(i, N)}${De(i, M)}</g>`;
  }
}
class Kg extends Er {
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
    const i = this.v, l = 7 + this.kh.x, [u, b] = this.size(100, 100), m = Math.min(u, b) / 100, w = (nt, mt, Lt) => [nt * m * Math.cos(mt), nt * m * Math.sin(mt), Lt], T = Te($e(50 * m, 80), 0, 7), E = Te($e(19 * m, 64), 7, l), S = this.rings.bright, D = this.rings.second, N = this.active === "bright";
    let M = "";
    const Y = this.vals.bright.x, X = Math.round((S.max - S.min) / S.tick);
    for (let nt = 0; nt <= X; nt++) {
      const mt = S.min + nt * S.tick, Lt = Ue(this.angF(this.frac("bright", mt))), dt = nt % S.major === 0;
      M += xa(i, w(22, Lt, 7), w(dt ? 28.5 : 27, Lt, 7), mt <= Y + 1e-6 && Y > S.min ? "accent" : "edge");
    }
    let j = "";
    if (D) {
      const nt = Math.round((D.max - D.min) / D.tick);
      for (let Lt = 0; Lt <= nt; Lt++) {
        const dt = D.min + Lt * D.tick, U = Ue(this.angF(this.frac("second", dt)));
        Lt % D.major, j += xa(i, w(34, U, 7), w(47, U, 7), D.tint ? 'edge tint" style="stroke-width:' + (3.4 * Math.min(1.6, m)).toFixed(2) + ";stroke:" + D.tint(dt) : "edge");
      }
      const mt = Ue(this.angF(this.frac("second", this.vals.second.x)));
      j += xa(i, w(32, mt, 7), w(48.5, mt, 7), "edge pointer");
    }
    const H = (nt, mt) => mt ? nt : '<g class="dim">' + nt + "</g>", et = gn(i, w(40, Ue(90 - this.yaw.x), 7), (N ? S : D || S).title, 4.4 * m, { cls: "sel" });
    let rt = "";
    const ut = this.angF(this.knobF.x);
    for (let nt = 0; nt < 40; nt++) {
      const mt = Ue(ut + nt * 9), Lt = Math.cos(mt), dt = Math.sin(mt), U = 19 * m;
      Lt * i.V[0] + dt * i.V[1] > 0.12 * Math.hypot(i.V[0], i.V[1]) && (rt += xa(i, [U * Lt, U * dt, 9], [U * Lt, U * dt, l - 2.2]));
    }
    const tt = Ue(ut), V = $e(15.5 * m, 64).map(([nt, mt]) => [nt, mt, l]), z = D != null && D.tint ? `<path class="swatch" style="fill:${D.tint(D.value)}" d="${sr($e(6.5 * m, 40).map(([nt, mt]) => i.p([nt, mt, l])))}"/>` : "";
    return Ke(i, T, 0, n) + De(i, T, "knob") + `<g class="deco">${H(M, N)}${H(j, !N)}${et}</g>` + Ke(i, E, 7, n, wo(i, T, 1)) + De(i, E, "knob") + `<g class="deco">${rt}${Dr(i, V)}${z}${xa(i, [(z ? 8 : 4) * m * Math.cos(tt), (z ? 8 : 4) * m * Math.sin(tt), l], [13 * m * Math.cos(tt), 13 * m * Math.sin(tt), l], "edge pointer")}</g>`;
  }
}
const Ph = "homecore-density", Rh = "homecore-physical", Hh = "homecore-physical-view", Oh = "homecore-physical-fit", Nh = "homecore-physical-binary", Ih = "homecore-physical-preview-at", je = {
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
}, F = (r) => String(r ?? "").replace(/[&<>"']/g, (n) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[n]), Fh = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5"/><path d="M12 19L5 12L12 5"/></svg>', Hc = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 18L9 12L15 6"/></svg>', Oc = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6L18 18"/><path d="M18 6L6 18"/></svg>', Hs = {
  prev: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6h2v12H6zM9.5 12L18 18V6z"/></svg>',
  next: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16 6h2v12h-2zM6 18l8.5-6L6 6z"/></svg>',
  play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>',
  pause: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 5h4v14H6zM14 5h4v14h-4z"/></svg>'
}, qh = {
  down: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 11h14v2H5z"/></svg>',
  up: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5h2v6h6v2h-6v6h-2v-6H5v-2h6z"/></svg>'
}, Wh = 1, Xg = 4, Vh = 16, jh = 32, Jg = 128, Qg = 256, zh = 16384, Gh = 1, $h = 2, Nc = 4, Uh = 8, tb = {
  open: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 7l-5 5 5 5"/><path d="M16 7l5 5-5 5"/></svg>',
  stop: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="7" width="10" height="10" rx="2.5" fill="currentColor"/></svg>',
  close: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7l5 5-5 5"/><path d="M21 7l-5 5 5 5"/></svg>'
}, Yh = { curtain: ["mdi:curtains", "mdi:curtains-closed"], blind: ["mdi:roller-shade", "mdi:roller-shade-closed"], venetian: ["mdi:blinds-horizontal", "mdi:blinds-horizontal-closed"] }, eb = { curtain: "curtains", blind: "blind", venetian: "blinds" }, Oi = {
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
}, Zh = ["covers", "people", "openings", "leaks", "vacuum"], Ic = "homecore_house", Kh = "homecore-house-used", Ni = ["switch", "fan", "input_boolean", "automation"], Xh = "homecore-house-look", ab = [["look", "Look"], ["house", "House page"], ["weather", "Weather"]], ob = [["popup", "Popup"], ["sheet", "Sheet"]], rb = [["auto", "Automatic"], ["cut", "Cut short"], ["wrap", "Two lines"], ["scroll", "Scroll"]], nb = [["day", "Daytime 06–22"], ["waking", "Waking 07–23"], ["all", "All day"]], ib = [["bitmap", "Pixel"], ["onebit", "1-bit"], ["smooth", "Smooth"], ["line", "Line"]], Ii = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7,19V17H9V19H7M11,19V17H13V19H11M15,19V17H17V19H15M7,15V13H9V15H7M11,15V13H13V15H11M15,15V13H17V15H15M7,11V9H9V11H7M11,11V9H13V11H11M15,11V9H17V11H15M7,7V5H9V7H7M11,7V5H13V7H11M15,7V5H17V7H15Z"/></svg>', sb = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16,12A2,2 0 0,1 18,10A2,2 0 0,1 20,12A2,2 0 0,1 18,14A2,2 0 0,1 16,12M10,12A2,2 0 0,1 12,10A2,2 0 0,1 14,12A2,2 0 0,1 12,14A2,2 0 0,1 10,12M4,12A2,2 0 0,1 6,10A2,2 0 0,1 8,12A2,2 0 0,1 6,14A2,2 0 0,1 4,12Z"/></svg>', lb = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12,9A3,3 0 0,0 9,12A3,3 0 0,0 12,15A3,3 0 0,0 15,12A3,3 0 0,0 12,9M12,17A5,5 0 0,1 7,12A5,5 0 0,1 12,7A5,5 0 0,1 17,12A5,5 0 0,1 12,17M12,4.5C7,4.5 2.73,7.61 1,12C2.73,16.39 7,19.5 12,19.5C17,19.5 21.27,16.39 23,12C21.27,7.61 17,4.5 12,4.5Z"/></svg>', Jh = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11.83,9L15,12.16C15,12.11 15,12.05 15,12A3,3 0 0,0 12,9C11.94,9 11.89,9 11.83,9M7.53,9.8L9.08,11.35C9.03,11.56 9,11.77 9,12A3,3 0 0,0 12,15C12.22,15 12.44,14.97 12.65,14.92L14.2,16.47C13.53,16.8 12.79,17 12,17A5,5 0 0,1 7,12C7,11.21 7.2,10.47 7.53,9.8M2,4.27L4.28,6.55L4.73,7C3.08,8.3 1.78,10 1,12C2.73,16.39 7,19.5 12,19.5C13.55,19.5 15.03,19.2 16.38,18.66L16.81,19.08L19.73,22L21,20.73L3.27,3M12,7A5,5 0 0,1 17,12C17,12.64 16.87,13.26 16.64,13.82L19.57,16.75C21.07,15.5 22.27,13.86 23,12C21.27,7.61 17,4.5 12,4.5C10.6,4.5 9.26,4.75 8,5.2L10.17,7.35C10.74,7.13 11.35,7 12,7Z"/></svg>', Fc = '<svg class="hcBang" viewBox="2 2 20 20" aria-hidden="true"><path d="M11,15H13V17H11V15M11,7H13V13H11V7M12,2C6.47,2 2,6.5 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20Z"/></svg>', qc = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z"/></svg>', da = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 13C6.14 13 4.59 14.28 4.14 16H2V18H4.14C4.59 19.72 6.14 21 8 21S11.41 19.72 11.86 18H22V16H11.86C11.41 14.28 9.86 13 8 13M8 19C6.9 19 6 18.1 6 17C6 15.9 6.9 15 8 15S10 15.9 10 17C10 18.1 9.1 19 8 19M19.86 6C19.41 4.28 17.86 3 16 3S12.59 4.28 12.14 6H2V8H12.14C12.59 9.72 14.14 11 16 11S19.41 9.72 19.86 8H22V6H19.86M16 9C14.9 9 14 8.1 14 7C14 5.9 14.9 5 16 5S18 5.9 18 7C18 8.1 17.1 9 16 9Z"/></svg>', Wc = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11,9H13V7H11M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M11,17H13V11H11V17Z"/></svg>', Os = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z"/></svg>', cb = '<svg class="tfMoreDropArrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 14l5-5 5 5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>', Vc = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>', Gu = (r) => '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">' + r.map((n) => '<path d="' + n + '"/>').join("") + "</svg>", Ns = Gu(["M12 20H21", "M16.5 3.5C17.33 2.67 18.67 2.67 19.5 3.5C20.33 4.33 20.33 5.67 19.5 6.5L7 19L3 20L4 16L16.5 3.5Z"]), Qh = Gu(["M20 6L9 17L4 12"]), Po = (r, n = "") => '<span class="tfAreaGlyph" data-icon-for="' + F(r || "") + '"' + (n ? ' data-icon-name="' + F(n) + '"' : "") + "></span>", db = (r) => '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8l2.8 6 6.6.6-5 4.4 1.5 6.5L12 17l-5.9 3.3 1.5-6.5-5-4.4 6.6-.6z" fill="' + (r ? "currentColor" : "none") + '" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>', tu = 1, eu = [["disarmed", "Off", "alarm_disarm", 0], ["armed_home", "Home", "alarm_arm_home", 1], ["armed_away", "Away", "alarm_arm_away", 2], ["armed_night", "Night", "alarm_arm_night", 4]], au = { disarmed: "Disarmed", armed_home: "Armed home", armed_away: "Armed away", armed_night: "Armed night", armed_vacation: "Armed vacation", arming: "Arming", pending: "Pending", triggered: "Triggered", disarming: "Disarming" }, Is = ["door", "window", "garage_door", "opening"], ou = { moisture: ["detected water", "dry"], smoke: ["detected smoke", "clear"], gas: ["detected gas", "clear"], carbon_monoxide: ["detected carbon monoxide", "clear"], safety: ["became unsafe", "safe"] }, Yn = ["light", "climate", "cover", "humidifier", "media_player", "vacuum", "lock", "alarm_control_panel", "valve", "water_heater"], pb = ["light", "switch", "fan", "lock", "cover", "climate", "humidifier", "media_player", "alarm_control_panel", "vacuum", "valve", "binary_sensor"], hb = 10, ub = 20, fb = { electricity: "mdi:lightning-bolt", solar: "mdi:solar-power-variant", gas: "mdi:fire", water: "mdi:water" }, mb = ["living room", "bedroom", "office"];
function gb(r, { config: n, getHass: i }) {
  var Rp, Hp, Op;
  const l = (t) => r.getElementById(t), u = l("app"), b = n || {}, m = String(b.layout || "").toLowerCase().replace("_", "-") === "test-focus", w = String(b.page || "").toLowerCase() === "overview";
  let T = je.get(Ph) === "1", E = je.get(Rh) === "1", S = je.get(Hh) || "front", D = je.get(Oh) || "fill", N = je.get(Nh) || "toggle", M = {};
  const Y = (t) => {
    var e;
    return (e = i()) == null ? void 0 : e.callWS(t);
  }, X = (t, e, a) => Y({ type: "call_service", domain: t, service: e, service_data: a }), j = r.querySelector("#appearancePane .toggleList");
  j && !l("densityToggle") && (j.insertAdjacentHTML(
    "afterbegin",
    '<div class="toggleRow"><div><strong>Show density</strong><div class="status">Each card’s height, and how many readings fit on the screen.</div></div><button class="switch" id="densityToggle" type="button" aria-label="Show density"></button></div>'
  ), l("densityToggle").addEventListener("click", () => {
    T = !T, je.set(Ph, T ? "1" : "0"), vt();
  }));
  const H = [
    ["weather", "Weather", "The forecast under Home.", (t) => t.startsWith("weather.")],
    ["grid", "Energy", "Power from the grid, for Energy.", (t) => t.startsWith("sensor.") && $t(t).device_class === "power" && /^(W|kW)$/.test($t(t).unit_of_measurement || "")],
    ["alarm", "Alarm", "The alarm in the Security popup.", (t) => t.startsWith("alarm_control_panel.")]
  ], et = (t, e, a, o) => '<div class="themeChoice" id="' + t + '" role="group" aria-label="' + e + '">' + o.map(([s, c]) => '<button class="wxLayoutBtn" type="button" aria-pressed="false" ' + a + '="' + s + '">' + c + "</button>").join("") + "</div>", rt = (t, e, a, o) => '<div class="toggleRow"' + (o ? ' id="' + o + '"' : "") + "><div><strong>" + t + "</strong>" + (e ? '<div class="status">' + e + "</div>" : "") + "</div>" + a + "</div>", ut = "homecore-card-reset-done", tt = "homecore-card-reset-copy", V = "homecore-card-reset-undone", z = (t) => /^homecore[-_]/.test(t) && !t.startsWith("homecore-dev:"), nt = (t) => Promise.race([Promise.resolve(Y({ type: "frontend/set_user_data", key: Ic, value: t })), new Promise((e) => setTimeout(e, 3e3))]).catch(() => {
  });
  function mt(t) {
    var k;
    (k = u.querySelector(".hcResetBack")) == null || k.remove(), u.insertAdjacentHTML("beforeend", '<div class="hcSecBack hcResetBack"><div class="hcSecDialog hcSecConfirm" role="alertdialog" aria-modal="true" aria-labelledby="hcResetTitle" aria-describedby="hcResetText"><div class="hcSecConfirmBody"><div class="activityTitle" id="hcResetTitle">Are you sure?</div><p id="hcResetText">Home, the dashboard and these settings go back to how HomeCore was when it was installed.</p></div><div class="hcLeFoot"><button class="hcLeCancel" type="button" data-reset-cancel>Cancel</button><button class="hcSecHold" type="button" data-reset-hold><span class="hcSecHoldFill"></span><span class="hcSecHoldLabel">Hold to reset</span></button></div></div></div>');
    const e = u.querySelector(".hcResetBack"), a = e.querySelector("[data-reset-hold]"), o = a.querySelector(".hcSecHoldFill");
    let s = null, c = !1;
    const d = () => {
      var C;
      y(), r.removeEventListener("keydown", _, !0), e.remove(), (C = t == null ? void 0 : t.focus) == null || C.call(t, { preventScroll: !0 });
    }, f = async () => {
      if (!c) {
        c = !0, clearTimeout(wn);
        try {
          const C = Object.keys(localStorage).filter(z);
          sessionStorage.setItem(tt, JSON.stringify({ local: Object.fromEntries(C.map((A) => [A, localStorage.getItem(A)])), house: _t })), C.forEach((A) => localStorage.removeItem(A)), sessionStorage.setItem(ut, "1");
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
      t = sessionStorage.getItem(ut), e = sessionStorage.getItem(V) === "1", sessionStorage.removeItem(ut), sessionStorage.removeItem(V);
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
        clearTimeout(wn);
        try {
          Object.keys(localStorage).filter(z).forEach((s) => localStorage.removeItem(s)), Object.entries(o.local || {}).forEach(([s, c]) => {
            c != null && localStorage.setItem(s, c);
          }), sessionStorage.removeItem(tt), sessionStorage.setItem(ut, "1"), sessionStorage.setItem(V, "1");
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
  function Lt() {
    var J, R;
    if (!m || l("housePane")) return;
    const t = l("settingsView");
    t.querySelector(".settingsTitle").textContent = "HomeCore settings";
    const e = [["look", "Appearance"], ["lights", "Lights"], ["sources", "Sources"], ["sums", "Summaries"], ["phys", "Physical"]], a = (q, ot) => '<div class="houseTab' + (q === "look" ? " active" : "") + '" data-house-pane="' + q + '"><section class="card">' + ot + "</section></div>";
    t.querySelector(".rubberTabs").insertAdjacentHTML("afterend", '<div class="settingsPane active" id="housePane"><div class="tabs rubberTabs houseTabs"><div class="rubberIndicator" aria-hidden="true"></div>' + e.map(([q, ot]) => '<button class="tab segBtn' + (q === "look" ? " active" : "") + '" type="button" data-house-tab="' + q + '">' + ot + "</button>").join("") + "</div>" + // Appearance in groups (Matt, 8 Nov), each one's title inside its card as a card header (Matt, 9 Nov)
    a("look", ab.map(([q, ot]) => '<div class="tfSetGroup"><div class="toggleList" data-look-group="' + q + '"><div class="tfCardTitle">' + ot + "</div></div></div>").join("")) + // Lights as cards by default, with a Cards | Table choice (Matt, 9 Nov)
    a("lights", '<div class="tfLightView"><div class="themeChoice" role="group" aria-label="Show lights as"><button class="wxLayoutBtn" type="button" data-light-view="cards">Cards</button><button class="wxLayoutBtn" type="button" data-light-view="table">Table</button></div></div><p class="note tfTableNote">This is an example of a table. It is not how to control features in lights.</p><div class="metaTableWrap"><table class="metaTable tfLightTable"><thead><tr><th>Light</th><th>Room</th><th>Now</th><th class="metaSwitchCol">Favourite</th><th>Tile</th><th>Pad</th></tr></thead><tbody id="lightRows"></tbody></table></div><div class="tfLightCards" id="lightCards"></div>') + a("phys", '<div class="toggleList" data-phys-list></div>') + a("sources", '<div class="toggleList">' + H.map(([q, ot, Bt]) => rt(ot, Bt, '<select class="settingsSelect" data-source="' + q + '" aria-label="' + ot + '"></select>')).join("") + "</div>") + a("sums", '<div class="toggleList">' + Object.entries(Oi).map(([q, ot]) => rt(ot.name, "", '<button class="switch" type="button" role="switch" data-sum-toggle="' + q + '" aria-label="' + ot.name + ' summary"></button>')).join("") + "</div>") + "</div>");
    const o = (q) => t.querySelector('[data-look-group="' + q + '"]'), s = (q) => q == null ? void 0 : q.closest(".toggleRow");
    [s(t.querySelector(".themeBtn"))].forEach((q) => q && o("look").appendChild(q));
    const c = s(l("densityToggle"));
    c && (c.hidden = !0), [s(l("moreInfoChoice")), s(l("namesChoice"))].forEach((q) => q && o("house").appendChild(q)), o("house").insertAdjacentHTML("beforeend", rt("Lights", "How lights show on the house page.", et("lightsChoice", "Lights", "data-lights", [["tile", "HomeCore tile"], ["dac", "Dual Axis Controller"]]), "lightsRow") + rt("Pad", "What the Dual Axis Controller’s pad sets on its tile.", et("dacPadChoice", "Pad", "data-dac-pad", [["temperature", "Temperature"], ["colour", "Colour"]]), "dacPadRow"));
    const d = t.querySelector("[data-phys-list]");
    d.insertAdjacentHTML("beforeend", rt("Physical controls", "Buttons, rockers, faders, dials and switches you press, drawn in lines, in the more info space.", '<button class="switch" type="button" role="switch" id="physToggle" aria-label="Physical controls"></button>') + rt("Angle", "Where the physical controls are seen from.", et("physViewChoice", "Angle", "data-phys-view", [["iso", "Isometric"], ["three", "Three-quarter"], ["tilted", "Tilted"], ["front", "Front"], ["flat", "Flat"]]), "physViewRow") + rt("Fit", "Keep each control’s drawn size, or stretch it to fill the space.", et("physFitChoice", "Fit", "data-phys-fit", [["drawn", "As drawn"], ["fill", "Fill"]]), "physFitRow") + rt("On and off", "How anything that is only on or off shows: switches, plugs, locks, simple lights and fans.", et("physBinaryChoice", "On and off", "data-phys-binary", [["toggle", "Toggle"], ["rocker", "Rocker"]]), "physBinaryRow"));
    const f = () => {
      const q = l("physToggle");
      q.classList.toggle("on", E), q.setAttribute("aria-checked", String(E)), l("physViewRow").hidden = l("physFitRow").hidden = l("physBinaryRow").hidden = !E, t.querySelectorAll("[data-phys-view]").forEach((ot) => ot.setAttribute("aria-pressed", String(ot.dataset.physView === S))), t.querySelectorAll("[data-phys-fit]").forEach((ot) => ot.setAttribute("aria-pressed", String(ot.dataset.physFit === D))), t.querySelectorAll("[data-phys-binary]").forEach((ot) => ot.setAttribute("aria-pressed", String(ot.dataset.physBinary === N)));
    };
    d.addEventListener("click", (q) => {
      const ot = q.target.closest("#physToggle,[data-phys-view],[data-phys-fit],[data-phys-binary]");
      ot && (ot.id === "physToggle" && (E = !E, je.set(Rh, E ? "1" : "0"), xr.clear()), ot.dataset.physView && (S = ot.dataset.physView, je.set(Hh, S), xr.forEach((Bt) => Bt.ctls.forEach((Dt) => Dt.setCamera(S)))), ot.dataset.physFit && (D = ot.dataset.physFit, je.set(Oh, D), xr.forEach((Bt) => Bt.ctls.forEach((Dt) => Dt.setFill(D === "fill")))), ot.dataset.physBinary && (N = ot.dataset.physBinary, je.set(Nh, N), xr.clear()), f(), (ot.id === "physToggle" || ot.dataset.physBinary) && Ka(), k(ot.closest(".toggleRow")));
    }), f();
    let h = null;
    const y = () => {
      !h || h.hidden || (h.classList.remove("in"), setTimeout(() => {
        h.classList.contains("in") || (h.hidden = !0);
      }, 220));
    };
    function _(q, ot) {
      const Bt = h.offsetWidth, Dt = h.offsetHeight;
      h.style.left = Math.max(8, Math.min(window.innerWidth - Bt - 8, q)) + "px", h.style.top = Math.max(8, Math.min(window.innerHeight - Dt - 8, ot)) + "px", h.classList.add("placed");
    }
    function k(q) {
      const ot = r.querySelector("#app");
      if (!ot) return;
      if (!h) {
        h = document.createElement("div"), h.className = "tfPhysPreview", h.hidden = !0, h.setAttribute("role", "dialog"), h.setAttribute("aria-label", "Physical controls preview"), h.innerHTML = '<div class="tfPhysPreviewHead" title="Drag to move"><span class="tfPhysGrip" aria-hidden="true"></span><span class="activityTitle">Preview</span><button class="tfBack" type="button" data-preview-close aria-label="Close preview">' + Oc + '</button></div><div class="tfPhysPreviewRow"></div><div class="tfPhysPreviewNote">Off: popups show their usual controls.</div>', ot.appendChild(h), h.querySelector("[data-preview-close]").addEventListener("click", y);
        const gt = h.querySelector(".tfPhysPreviewHead");
        gt.addEventListener("pointerdown", (St) => {
          if (St.button > 0 || St.target.closest("button")) return;
          St.preventDefault();
          const Zt = h.getBoundingClientRect(), re = St.clientX - Zt.left, be = St.clientY - Zt.top;
          try {
            gt.setPointerCapture(St.pointerId);
          } catch {
          }
          h.classList.add("dragging");
          const we = (ue) => _(ue.clientX - re, ue.clientY - be), ee = () => {
            gt.removeEventListener("pointermove", we), gt.removeEventListener("pointerup", ee), gt.removeEventListener("pointercancel", ee), h.classList.remove("dragging");
            const ue = h.getBoundingClientRect();
            je.set(Ih, JSON.stringify([Math.round(ue.left), Math.round(ue.top)]));
          };
          gt.addEventListener("pointermove", we), gt.addEventListener("pointerup", ee), gt.addEventListener("pointercancel", ee);
        }), window.addEventListener("resize", () => {
          if (h.classList.contains("placed")) {
            const St = h.getBoundingClientRect();
            _(St.left, St.top);
          }
        });
      }
      const Bt = (() => {
        try {
          return JSON.parse(je.get(Ih) || "null");
        } catch {
          return null;
        }
      })(), Dt = h.querySelector(".tfPhysPreviewRow");
      if (h.dataset.binary !== N) {
        h.dataset.binary = N;
        const gt = [[N === "rocker" ? "Rocker" : "Toggle", "Switch"], ["Fader", "Light"], ["Dial", "Thermostat"]];
        Dt.innerHTML = gt.map(([, re]) => '<div class="tfPhysPreviewCell"><div class="tfMoreSpace tfPhys"></div><span>' + re + "</span></div>").join("");
        const St = Dt.querySelectorAll(".tfPhys"), Zt = { camera: S, fill: D === "fill" };
        h.ctls = [
          N === "rocker" ? new Rc(St[0], { ...Zt, on: !0, label: "Sample switch" }) : new Bh(St[0], { ...Zt, on: !0, label: "Sample switch" }),
          ...vp(St[1], { ...Zt, label: "Sample light" }, null, () => {
          }).ctls,
          new Eh(St[2], { ...Zt, value: 21.5, now: 19.5, min: 10, max: 30, label: "Sample thermostat target" })
        ];
      } else h.ctls.forEach((gt) => {
        gt.setCamera(S), gt.setFill(D === "fill");
      });
      h.classList.toggle("off", !E), h.hidden && (h.hidden = !1, Bt && _(Bt[0], Bt[1]), h.offsetWidth), h.classList.add("in"), (q && !h.classList.contains("placed") ? q.getBoundingClientRect().bottom - (h.getBoundingClientRect().top - 16) : 0) > 0 && q.scrollIntoView({ block: "center", behavior: Ge() ? "instant" : "smooth" });
    }
    ["#homeNav", "#settingsBack", "#tvNav"].forEach((q) => {
      var ot;
      return (ot = r.querySelector(q)) == null ? void 0 : ot.addEventListener("click", y);
    }), [s(l("hoursChoice")), s(l("wxStyleChoice"))].forEach((q) => q && o("weather").appendChild(q)), o("weather").closest(".tfSetGroup").insertAdjacentHTML("afterend", '<div class="tfSetGroup"><div class="toggleList"><div class="tfCardTitle">Reset</div>' + rt("Back to the start", "Home, the dashboard and these settings go back to how HomeCore was when it was installed.", '<button class="pill" type="button" data-card-reset>Reset</button>') + "</div></div>"), t.querySelector("[data-card-reset]").addEventListener("click", (q) => mt(q.currentTarget));
    const C = l("housePane"), A = C.querySelector(".houseTabs"), I = A.querySelector(".rubberIndicator"), W = "homecore-light-view", B = (q) => {
      C.classList.toggle("tfLightCardsOn", q === "cards"), C.querySelectorAll("[data-light-view]").forEach((ot) => ot.setAttribute("aria-pressed", String(ot.dataset.lightView === q))), je.set(W, q);
    };
    B(je.get(W) === "table" ? "table" : "cards"), C.querySelector(".tfLightView").addEventListener("click", (q) => {
      const ot = q.target.closest("[data-light-view]");
      ot && B(ot.dataset.lightView);
    }), new ResizeObserver(() => U()).observe(C), (R = (J = document.fonts) == null ? void 0 : J.ready) == null || R.then(() => U());
    const L = (q) => {
      const ot = A.querySelector(".tab.active");
      I.style.transition = "none", q ? Fi(I, I.offsetLeft, I.offsetWidth, ot.offsetLeft, ot.offsetWidth) : (I.style.left = ot.offsetLeft + "px", I.style.width = ot.offsetWidth + "px");
    };
    new ResizeObserver(() => L(!1)).observe(A), C.addEventListener("click", (q) => {
      const ot = q.target.closest("[data-house-tab]");
      if (ot) {
        A.querySelectorAll(".tab").forEach((gt) => gt.classList.toggle("active", gt === ot)), C.querySelectorAll(".houseTab").forEach((gt) => gt.classList.toggle("active", gt.dataset.housePane === ot.dataset.houseTab)), ot.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "smooth" }), L(!0), U();
        return;
      }
      const Bt = q.target.closest("[data-light-fav]");
      if (Bt) {
        ad(Bt.dataset.lightFav);
        return;
      }
      const Dt = q.target.closest("[data-light-pick]");
      if (Dt) {
        const [gt, St] = Dt.dataset.lightPick.split("|"), Zt = { ...Qt[gt] };
        Dt.dataset.v ? Zt[St] = Dt.dataset.v : delete Zt[St], Qt[gt] = Zt, Io(), [...x.keys()].filter((re) => re.endsWith(":" + St)).forEach((re) => x.delete(re)), Ka();
        return;
      }
      const jt = q.target.closest("[data-lights],[data-dac-pad],[data-sum-toggle]");
      if (!(!jt || jt.disabled)) {
        if (jt.dataset.lights && (Qt.lights = jt.dataset.lights), jt.dataset.dacPad && (Qt.dacPad = jt.dataset.dacPad), (jt.dataset.lights || jt.dataset.dacPad) && (Io(), x.clear()), jt.dataset.sumToggle) {
          const gt = jt.dataset.sumToggle, St = new Set(_t.hiddenSums || []);
          St.has(gt) ? St.delete(gt) : St.add(gt), _t = { ..._t, hiddenSums: [...St] }, Wa();
        }
        Ka();
      }
    }), C.addEventListener("change", (q) => {
      const ot = q.target;
      ot.dataset.source && (_t = { ..._t, sources: { ..._t.sources || {}, [ot.dataset.source]: ot.value || void 0 } }, Wa());
      const Bt = ot.dataset.lightStyle || ot.dataset.lightPad;
      if (Bt) {
        const Dt = ot.dataset.lightStyle ? "lightStyles" : "lightPads", jt = { ...Qt[Dt] };
        ot.value ? jt[Bt] = ot.value : delete jt[Bt], Qt[Dt] = jt, Io(), [...x.keys()].filter((gt) => gt.endsWith(":" + Bt)).forEach((gt) => x.delete(gt));
      }
      Ka();
    });
  }
  function dt() {
    var k, C;
    G() && v();
    const t = l("housePane");
    if (!t) return;
    const e = !!customElements.get(co);
    t.querySelectorAll("[data-lights]").forEach((A) => A.setAttribute("aria-pressed", String(A.dataset.lights === Qt.lights))), l("lightsRow").querySelector(".status").textContent = e || !G() ? "How lights show on the house page." : g === "failed" ? "The Dual Axis Controller didn't load. Check the connection, or install it from HACS." : "Getting the Dual Axis Controller…", t.querySelectorAll("[data-dac-pad]").forEach((A) => A.setAttribute("aria-pressed", String(A.dataset.dacPad === Qt.dacPad))), l("dacPadRow").hidden = !G();
    for (const A of t.querySelectorAll("[data-source]")) {
      if (A === r.activeElement) continue;
      const [I] = H.find(([B]) => B === A.dataset.source), W = Object.keys(M).filter(H.find(([B]) => B === I)[3]).sort((B, L) => wt(B).localeCompare(wt(L)));
      A.dataset.sig !== W.join(",") && (A.innerHTML = '<option value="">Automatic</option>' + W.map((B) => '<option value="' + F(B) + '">' + F(wt(B)) + "</option>").join(""), A.dataset.sig = W.join(",")), A.value = W.includes((k = _t.sources) == null ? void 0 : k[I]) ? _t.sources[I] : "";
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
    const d = new Set(la()), f = (A, I, W, B) => '<option value="' + A + '"' + (A === W ? " selected" : "") + ">" + I + "</option>", h = Object.keys(M).filter((A) => A.startsWith("light.")).sort((A, I) => !Se.get(A) - !Se.get(I) || (Se.get(A) || "").localeCompare(Se.get(I) || "") || wt(A).localeCompare(wt(I))).map((A) => {
      const I = Qt.lightStyles[A] || "", W = Qt.lightPads[A] || "", B = d.has(A), L = F(wt(A));
      return "<tr><td><strong>" + L + "</strong></td><td>" + F(Se.get(A) || "—") + "</td><td>" + F(We(A)) + '</td><td class="metaSwitchCol"><button class="switch' + (B ? " on" : "") + '" type="button" role="switch" aria-checked="' + B + '" data-light-fav="' + F(A) + '" aria-label="' + L + ' is a favourite"></button></td><td><select class="settingsSelect" data-light-style="' + F(A) + '" aria-label="' + L + ' tile">' + f("", "Default", I) + f("tile", "HomeCore tile", I) + f("dac", "Dual Axis Controller", I) + '</select></td><td><select class="settingsSelect" data-light-pad="' + F(A) + '" aria-label="' + L + ' pad"' + (P(A) ? "" : " disabled") + ">" + f("", "Default", W) + f("temperature", "Temperature", W) + f("colour", "Colour", W) + "</select></td></tr>";
    }).join(""), y = (A, I, W, B, L) => '<div class="themeChoice" role="group" aria-label="' + W + '">' + B.map(([J, R]) => '<button class="wxLayoutBtn" type="button" aria-pressed="' + (J === L) + '" data-light-pick="' + A + "|" + F(I) + '" data-v="' + J + '">' + R + "</button>").join("") + "</div>", _ = Object.keys(M).filter((A) => A.startsWith("light.")).sort((A, I) => !Se.get(A) - !Se.get(I) || (Se.get(A) || "").localeCompare(Se.get(I) || "") || wt(A).localeCompare(wt(I))).map((A) => {
      const I = d.has(A), W = F(wt(A)), B = [Se.get(A), We(A)].filter(Boolean).map(F).join(" · ");
      return '<div class="toggleList"><div class="toggleRow"><div><strong>' + W + '</strong><div class="status">' + B + "</div></div></div>" + rt("Favourite", "", '<button class="switch' + (I ? " on" : "") + '" type="button" role="switch" aria-checked="' + I + '" data-light-fav="' + F(A) + '" aria-label="' + W + ' is a favourite"></button>') + rt("Tile", "", y("lightStyles", A, W + " tile", [["", "Default"], ["tile", "HomeCore tile"], ["dac", "Dual Axis Controller"]], Qt.lightStyles[A] || "")) + (P(A) ? rt("Pad", "", y("lightPads", A, W + " pad", [["", "Default"], ["temperature", "Temperature"], ["colour", "Colour"]], Qt.lightPads[A] || "")) : "") + "</div>";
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
            var k;
            return (k = c[Number(d.value)]) == null ? void 0 : k.click();
          }), s.after(d);
          const _ = () => {
            d.innerHTML = c.map((C, A) => '<option value="' + A + '"' + (C.disabled ? " disabled" : "") + ">" + F(C.textContent) + "</option>").join("");
            const k = c.findIndex((C) => C.getAttribute("aria-pressed") === "true" || C.classList.contains("active"));
            k >= 0 && (d.value = String(k));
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
  const It = document.createElement("div");
  It.className = "densityBadge", It.setAttribute("aria-live", "polite"), It.hidden = !0, u.appendChild(It);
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
    It.hidden = !t.classList.contains("active"), It.innerHTML = "<b>" + s + "</b><small>of " + a.length + " readings on screen</small>";
  }
  const ct = () => {
    T && requestAnimationFrame(it);
  };
  function vt() {
    var t;
    u.classList.toggle("showDensity", T), (t = l("densityToggle")) == null || t.classList.toggle("on", T), It.hidden = !T, clearInterval(K), T && (K = setInterval(it, 1e3), it());
  }
  window.addEventListener("scroll", ct, { capture: !0, passive: !0 }), window.addEventListener("resize", ct, { passive: !0 });
  const O = r.querySelector("#homeView .grid"), st = document.createElement("style");
  r.appendChild(st);
  const pt = new ResizeObserver(() => Ut()), yt = /* @__PURE__ */ new Set(), Mt = (t) => {
    const e = t.getBoundingClientRect().height;
    return Math.abs(e - t.offsetHeight) < 1 ? e : t.offsetHeight;
  };
  function Ut() {
    const t = u.classList.contains("tfAreaOpen") && !u.classList.contains("tfWeatherOpen");
    if (O.classList.toggle("tfStack", t), yt.forEach((h) => {
      (!t || !h.isConnected) && (pt.unobserve(h), yt.delete(h));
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
      yt.has(h) || (yt.add(h), pt.observe(h));
      const _ = c[y];
      d + _ > o && (d = 0);
      const k = d + 1;
      return d = (d + _) % o, '#homeView .grid.tfStack>[data-k="' + CSS.escape(h.dataset.k) + '"]{grid-column:' + k + " / span " + _ + ";grid-row-end:span " + Math.max(1, Math.ceil(Mt(h) + a)) + "}";
    }).join(`
`);
    st.textContent !== f && (st.textContent = f);
  }
  new MutationObserver(Ut).observe(O, { childList: !0 }), new MutationObserver(Ut).observe(u, { attributes: !0, attributeFilter: ["class"] });
  let Jt = null, Me = null, ht = null;
  const Br = /* @__PURE__ */ new Map(), Pr = /* @__PURE__ */ new Map(), Ia = /* @__PURE__ */ new Map(), ua = /* @__PURE__ */ new Set(), Fa = /* @__PURE__ */ new Map(), Vt = (t) => Fa.set(t, (Fa.get(t) || 0) + 1), ye = () => [.../* @__PURE__ */ new Set([...Ia.keys(), ...ua])];
  let xo = !1, oo = 0;
  const zi = 6;
  let bn = null;
  const No = /* @__PURE__ */ new Map(), qa = /* @__PURE__ */ new Map(), Gi = /* @__PURE__ */ new Map();
  let _t = { favourites: null }, Rr = {}, Qn = {}, $i = [], vn = null;
  const Hr = (() => {
    try {
      return JSON.parse(je.get(Kh)) || {};
    } catch {
      return {};
    }
  })();
  let Se = /* @__PURE__ */ new Map(), wn = 0;
  function Wa() {
    clearTimeout(wn), wn = setTimeout(() => Promise.resolve(Y({ type: "frontend/set_user_data", key: Ic, value: _t })).catch(() => {
    }), 400);
  }
  const Qt = (() => {
    let t = {};
    try {
      t = JSON.parse(je.get(Xh)) || {};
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
  })(), Io = () => je.set(Xh, JSON.stringify(Qt)), ti = () => {
    u.dataset.more = Qt.more, u.dataset.names = Qt.names, Zl();
  };
  m && j && !l("moreInfoChoice") && (l("densityToggle").closest(".toggleRow").insertAdjacentHTML(
    "afterend",
    '<div class="toggleRow"><div><strong>More info</strong><div class="status">How a device opens on the house page.</div></div><div class="themeChoice" id="moreInfoChoice" role="group" aria-label="More info">' + ob.map(([t, e]) => '<button class="wxLayoutBtn" type="button" aria-pressed="' + (Qt.more === t) + '" data-more-style="' + t + '">' + e + "</button>").join("") + "</div></div>"
  ), l("moreInfoChoice").addEventListener("click", (t) => {
    const e = t.target.closest("[data-more-style]");
    e && (Qt.more = e.dataset.moreStyle, Io(), ti(), l("moreInfoChoice").querySelectorAll("[data-more-style]").forEach((a) => a.setAttribute("aria-pressed", String(a === e))));
  }), l("moreInfoChoice").closest(".toggleRow").insertAdjacentHTML(
    "afterend",
    '<div class="toggleRow"><div><strong>Long names</strong><div class="status">How a name or state too long for its space shows.</div></div><div class="themeChoice" id="namesChoice" role="group" aria-label="Long names">' + rb.map(([t, e]) => '<button class="wxLayoutBtn" type="button" aria-pressed="' + (Qt.names === t) + '" data-names-style="' + t + '">' + e + "</button>").join("") + "</div></div>"
  ), l("namesChoice").addEventListener("click", (t) => {
    const e = t.target.closest("[data-names-style]");
    e && (Qt.names = e.dataset.namesStyle, Qt.namesPicked = !0, Io(), ti(), l("namesChoice").querySelectorAll("[data-names-style]").forEach((a) => a.setAttribute("aria-pressed", String(a === e))));
  }), l("namesChoice").closest(".toggleRow").insertAdjacentHTML(
    "afterend",
    '<div class="toggleRow"><div><strong>Next hours</strong><div class="status">The hours each day shows on the Weather page.</div></div><div class="themeChoice" id="hoursChoice" role="group" aria-label="Next hours">' + nb.map(([t, e]) => '<button class="wxLayoutBtn" type="button" aria-pressed="' + (Qt.hoursWindow === t) + '" data-hours-window="' + t + '">' + e + "</button>").join("") + "</div></div>"
  ), l("hoursChoice").addEventListener("click", (t) => {
    const e = t.target.closest("[data-hours-window]");
    e && (Qt.hoursWindow = e.dataset.hoursWindow, Io(), Re == null || Re.refresh(), l("hoursChoice").querySelectorAll("[data-hours-window]").forEach((a) => a.setAttribute("aria-pressed", String(a === e))));
  }), l("hoursChoice").closest(".toggleRow").insertAdjacentHTML(
    "afterend",
    '<div class="toggleRow"><div><strong>Weather art</strong><div class="status">How the weather and the sky are drawn.</div></div><div class="themeChoice" id="wxStyleChoice" role="group" aria-label="Weather art">' + ib.map(([t, e]) => '<button class="wxLayoutBtn" type="button" aria-pressed="' + (Qt.wxStyle === t) + '" data-wx-style="' + t + '">' + e + "</button>").join("") + "</div></div>"
  ), l("wxStyleChoice").addEventListener("click", (t) => {
    const e = t.target.closest("[data-wx-style]");
    e && (Qt.wxStyle = e.dataset.wxStyle, Io(), Re == null || Re.setStyle(Qt.wxStyle), He == null || He.forEach((a) => a.setStyle(Qt.wxStyle)), l("wxStyleChoice").querySelectorAll("[data-wx-style]").forEach((a) => a.setAttribute("aria-pressed", String(a === e))));
  })), Lt();
  let Gt = { rooms: [], vacuums: [], homeVacuums: [], grid: null, security: { alarms: [], locks: [], openings: [] } };
  const Ba = /* @__PURE__ */ new Map();
  let ei = "";
  const Ui = m ? w0({ onChange: () => Ne() }) : null;
  m && u.classList.add("house");
  const Pa = Object.assign(document.createElement("div"), { className: "tfBento" });
  let Re = null, Yi = null, Or = !1;
  function Zi(t) {
    const e = gi();
    if (u.classList.toggle("houseBento", !!e), Re && (Yi !== e || t == null) && (Re.destroy(), Re = null), !e || t == null) {
      Pa.remove();
      return;
    }
    Pa.isConnected || O.append(Pa), Pa.style.order = t, !Re && !Or && (Re = Sh(Pa, { getHass: i, entityId: e, style: Qt.wxStyle, hoursWindow: () => Qt.hoursWindow, radarSource: oi }), Yi = e);
  }
  const yn = [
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
  ], Fo = yn.map(([t]) => t), lr = ["aq", "pollen", "radar", "hourly", "sun", "moon", "uv", "humidity", "pressure", "wind", "visibility"], Zs = { hourly: 2 }, ko = Object.fromEntries(yn.map(([t]) => [t, Object.assign(document.createElement("div"), { className: "tfDashBento tfDash-" + t })]));
  let He = null, ai = null;
  function Ki(t) {
    const e = gi();
    He && ai !== e && (He.forEach((a) => a.destroy()), He = null), Object.values(ko).forEach((a) => e ? !a.isConnected && O.append(a) : a.remove()), e && !He && !Or && (He = /* @__PURE__ */ new Map(), ai = e), Xi();
  }
  const oi = () => {
    var t;
    return ((t = de().opts.radar) == null ? void 0 : t.source) || "rainviewer";
  }, Ks = () => [["rainviewer", "RainViewer"], ...Object.values(M).filter((t) => t.entity_id.startsWith("camera.")).sort((t, e) => wt(t.entity_id).localeCompare(wt(e.entity_id))).map((t) => ["camera:" + t.entity_id, wt(t.entity_id)])];
  function Xi() {
    if (!He || Or) return;
    const t = new Set(de().hidden);
    yn.forEach(([e, a]) => {
      He.has(e) || t.has(e) && !(ne != null && ne.fromTray && ne.key === e) || He.set(e, Sh(ko[e], { getHass: i, entityId: ai, style: Qt.wxStyle, cards: a, onOpen: e === "wx" ? () => zl("weather") : void 0, radarSource: oi }));
    });
  }
  const $t = (t) => {
    var e;
    return ((e = M[t]) == null ? void 0 : e.attributes) || {};
  }, wt = (t) => $t(t).friendly_name || t, xe = (t, e) => bo(t) || (Number($t(t).supported_features) & e) === e, zt = (t) => {
    const e = String(t ?? "").replace(/_/g, " ");
    return e.charAt(0).toUpperCase() + e.slice(1);
  }, ze = (t, e = 1) => Number(t).toLocaleString(void 0, { minimumFractionDigits: e, maximumFractionDigits: e }), ro = (t) => (t == null ? void 0 : t.state) === "on" ? t.attributes.brightness != null ? Math.max(1, Math.round(t.attributes.brightness / 2.55)) : 100 : 0, Nr = (t) => $t(t).supported_color_modes || [], Xs = (t, e) => [5, 3, 1].map((a) => {
    const o = (a + t / 60) % 6;
    return 255 * (1 - e / 100 * Math.max(0, Math.min(o, 4 - o, 1)));
  }), no = (t) => (t /= 255, t <= 0.03928 ? t / 12.92 : Math.pow((t + 0.055) / 1.055, 2.4)), xn = (t) => 0.2126 * no(t[0]) + 0.7152 * no(t[1]) + 0.0722 * no(t[2]), Ji = (t, e) => {
    const a = xn(t), o = xn(e);
    return (Math.max(a, o) + 0.05) / (Math.min(a, o) + 0.05);
  }, cr = 0.55, Va = ["hs", "xy", "rgb", "rgbw", "rgbww"], ri = (t) => {
    const e = $t(t), a = Va.includes(e.color_mode);
    return (a && e.rgb_color ? e.rgb_color : a && e.hs_color ? Xs(...e.hs_color) : [255, 170, 0]).map((o) => Math.round(Math.max(0, Math.min(255, o))));
  }, Js = { heat: [255, 111, 34], cool: [33, 150, 243], heat_cool: [255, 193, 7], auto: [76, 175, 80], dry: [255, 152, 0], fan_only: [0, 188, 212] };
  function Ir(t) {
    var o;
    const e = t.split(".")[0], a = (o = M[t]) == null ? void 0 : o.state;
    return !a || a === "unavailable" || a === "unknown" ? null : e === "light" ? a === "on" ? ri(t) : null : e === "climate" ? Js[a] || null : e === "cover" ? a !== "closed" ? [146, 107, 199] : null : e === "lock" ? a !== "locked" ? [244, 67, 54] : null : e === "media_player" ? ["playing", "paused", "on", "buffering"].includes(a) ? [3, 169, 244] : null : e === "humidifier" || e === "valve" ? ["on", "open", "opening", "closing"].includes(a) ? [33, 150, 243] : null : e === "vacuum" ? ["cleaning", "returning"].includes(a) ? [0, 150, 136] : null : e === "alarm_control_panel" ? a !== "disarmed" && a !== "triggered" ? [76, 175, 80] : null : e === "fan" ? a === "on" ? [0, 188, 212] : null : (e === "switch" || e === "input_boolean") && a === "on" ? [255, 193, 7] : null;
  }
  function dr(t, e, a = !1) {
    const [o, s, c] = t.map((I) => I / 255), d = Math.max(o, s, c), f = Math.min(o, s, c), h = d - f, y = h ? (d === o ? (s - c) / h + (s < c ? 6 : 0) : d === s ? (c - o) / h + 2 : (o - s) / h + 4) * 60 : 0, _ = (d + f) / 2, k = h ? h / (1 - Math.abs(2 * _ - 1)) : 0, C = h < 0.1 ? Math.min(k, 0.25) : 1, A = (I) => {
      const W = (L) => (L + y / 30) % 12, B = C * Math.min(I, 1 - I);
      return [0, 8, 4].map((L) => Math.round(255 * (I - B * Math.max(-1, Math.min(W(L) - 3, 9 - W(L), 1)))));
    };
    for (let I = 0.5; a ? I < 0.96 : I > 0.04; I += a ? 0.01 : -0.01) {
      const W = A(I);
      if (Ji(W, e) >= 3) return "rgb(" + W.join(",") + ")";
    }
    return a ? "#ffffff" : "#26221e";
  }
  const Fr = (t) => {
    const e = [1, 3, 5].map((a) => parseInt(t.slice(a, a + 2), 16));
    return Math.max(...e) - Math.min(...e) < 26 ? "" : ";--sum-d:" + dr(e, [58, 58, 58], !0) + ";--sum-l:" + dr(e, [230, 230, 230]);
  }, Qi = { d: ["#ffb894", "#d2b4ff", "#9dcbff"], l: ["#f0946a", "#b48ae6", "#6fa8e8"] }, Qs = () => [0, 1, 2].map((t) => "--g" + t + "-d:" + Qi.d[t] + ";--g" + t + "-l:" + Qi.l[t]).join(";"), tl = '<svg class="tfGradDefs" aria-hidden="true" focusable="false"><defs><linearGradient id="hcClimateGrad" x1="0" y1="0" x2="0" y2="1">' + [0.15, 0.5, 0.85].map((t, e) => '<stop offset="' + t + '" style="stop-color:var(--g' + e + ')"/>').join("") + "</linearGradient></defs></svg>", Mo = (t) => {
    const e = t.map((a) => Math.round(a + (255 - a) * cr));
    return "--light-soft:rgb(" + e.join(",") + ");--light-ink:" + dr(t, e);
  }, el = (t) => Mo(ri(t)), pr = (t) => {
    const e = Ir(t);
    return e ? ' data-light style="' + Mo(e) + '"' : "";
  }, qo = (t) => {
    const e = Nr(t);
    return e.length ? e.some((a) => a !== "onoff") : $t(t).brightness != null;
  }, So = (t) => [$t(t).min_color_temp_kelvin || 2e3, $t(t).max_color_temp_kelvin || 6500], ka = (t) => new Date(t).toLocaleTimeString(void 0, { hour: "2-digit", minute: "2-digit" });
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
  const Ma = (t) => {
    var e;
    return $t(t).current_position ?? (((e = M[t]) == null ? void 0 : e.state) === "closed" ? 0 : 100);
  }, qr = (t) => {
    var e;
    return Ot("pos", t, ((e = No.get(t)) == null ? void 0 : e.pos) ?? Ma(t));
  }, Wr = (t) => {
    var e;
    return Ot("tilt", t, ((e = No.get(t)) == null ? void 0 : e.tilt) ?? $t(t).current_tilt_position);
  };
  function We(t) {
    var d;
    const e = M[t];
    if (!e) return "Not found";
    if (e.state === "unavailable") return "Unavailable";
    const a = e.attributes, o = t.split(".")[0];
    if (o === "light") {
      if (e.state !== "on") return "Off";
      const f = a.color_temp_kelvin;
      return (qo(t) ? ro(e) + "%" : "On") + (a.color_mode === "color_temp" && f ? " · " + Number(f).toLocaleString() + "k" : Va.includes(a.color_mode) ? " · Colour" : "");
    }
    if (o === "climate") return (e.state === "off" ? "Off" : zt(a.hvac_action || e.state)) + " · " + ze(a.current_temperature) + " °C now";
    if (o === "cover") {
      const f = Ma(t), h = a.current_tilt_position;
      return e.state === "opening" || e.state === "closing" ? zt(e.state) + " - " + f + "%" : (f <= 0 ? "Closed" : f >= 100 ? "Open" : "Partially open") + (h > 0 && h < 100 ? " · tilted" : "");
    }
    if (o === "humidifier") return e.state !== "on" ? "Off" : zt(a.action || "on") + " · " + a.current_humidity + "% now";
    if (o === "vacuum") return zt(e.state) + (e.state === "cleaning" && ((d = a.rooms) != null && d.length) ? " · " + a.rooms.join(", ") : "") + (a.battery_level != null ? " · " + a.battery_level + "%" : "");
    if (o === "media_player") return e.state === "playing" || e.state === "paused" ? (e.state === "paused" ? "Paused · " : "") + (a.media_title || "Playing") : zt(e.state);
    if (o === "alarm_control_panel") return au[e.state] || zt(e.state);
    if (o === "lock" || o === "valve") return zt(e.state);
    if (o === "switch") return e.state === "on" ? "On" : "Off";
    if (o === "plant") return e.state === "ok" ? "Healthy" : zt(a.problem);
    if (o === "binary_sensor")
      return a.device_class === "battery" ? e.state === "on" ? "Low" : "Normal" : a.device_class === "problem" ? e.state === "on" ? "Problem" : "OK" : a.device_class === "moisture" ? e.state === "on" ? "Wet" : "Dry" : Is.includes(a.device_class) ? e.state === "on" ? "Open" : "Closed" : e.state === "on" ? "Detected" : "Clear";
    if (a.rang) return "Rang at " + ka(a.rang);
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
    return zt(e.state);
  }
  const kn = (t) => t >= 1e3 ? ze(t / 1e3, 2) + " kW" : Math.round(t).toLocaleString() + " W", ii = Object.fromEntries(k0.map((t) => [t.id, t])), ts = {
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
  }, hr = (t) => {
    var o;
    const e = t.entity_id.split(".")[0], a = (o = t.attributes) == null ? void 0 : o.device_class;
    return e === "light" ? "light" : e === "switch" ? "plug" : e === "climate" ? "thermostat" : e === "fan" ? "fan" : e === "cover" ? ["door", "garage", "gate"].includes(a) ? "door" : a === "window" ? "window" : "blinds" : e === "lock" ? "lock" : e === "camera" ? "camera" : e === "media_player" ? a === "tv" ? "tv" : "speaker" : e === "vacuum" ? "vacuum" : e === "alarm_control_panel" ? "alarm" : e === "person" ? "person" : e === "sun" ? "sun" : e === "binary_sensor" ? { door: "door", garage_door: "door", opening: "door", window: "window", motion: "motion", occupancy: "motion", presence: "motion", moisture: "humidity" }[a] || null : e === "sensor" && { temperature: "temperature", humidity: "humidity", moisture: "humidity", power: "energy", energy: "energy", illuminance: "sun" }[a] || null;
  }, es = (t, e) => {
    var a, o, s, c;
    return e ? ts[e] || null : !t || (a = t.attributes) != null && a.icon || (c = (s = (o = i()) == null ? void 0 : o.entities) == null ? void 0 : s[t.entity_id]) != null && c.icon ? null : hr(t);
  };
  let as = 0;
  function ja(t) {
    var a, o;
    const e = i();
    t.querySelectorAll("[data-icon-for]").forEach((s) => {
      var h;
      const c = M[s.dataset.iconFor], d = s.dataset.iconName || "", f = es(c, d);
      if (f) {
        (s.dataset.hc !== f || !s.querySelector(":scope>svg.hcGlyph")) && (s.innerHTML = S0(ii[f], 24, "hcg" + ++as).replace("<svg ", '<svg class="hcGlyph" '), s.dataset.hc = f);
        return;
      }
      if (s.dataset.hc && (delete s.dataset.hc, s.textContent = ""), customElements.get("ha-state-icon") && c && !d) {
        let y = s.firstElementChild;
        (!y || y.localName !== "ha-state-icon") && (s.textContent = "", y = document.createElement("ha-state-icon"), s.appendChild(y)), y.hass = e, y.stateObj = c;
      } else if (customElements.get("ha-icon")) {
        let y = s.firstElementChild;
        (!y || y.localName !== "ha-icon") && (s.textContent = "", y = document.createElement("ha-icon"), s.appendChild(y)), y.icon = d || ((h = c == null ? void 0 : c.attributes) == null ? void 0 : h.icon) || "mdi:circle-medium";
      } else s.textContent || (s.textContent = (s.dataset.letter || wt(s.dataset.iconFor) || "?").trim().charAt(0).toUpperCase());
    }), (a = t.querySelectorAll) == null || a.call(t, ".tfIcon").forEach(Vr), (o = t.classList) != null && o.contains("tfIcon") && Vr(t), Xe();
  }
  const Wo = /* @__PURE__ */ new Map();
  function Vr(t) {
    var c, d, f;
    const e = (((c = t.closest("[data-k]")) == null ? void 0 : c.dataset.k) || "") + "|" + (t.dataset.iconFor || ((d = t.querySelector("[data-icon-for]")) == null ? void 0 : d.dataset.iconFor) || t.getAttribute("aria-label") || ""), a = getComputedStyle(t), o = { backgroundColor: a.backgroundColor, color: a.color }, s = Wo.get(e);
    Wo.set(e, o), !(!s || s.backgroundColor === o.backgroundColor && s.color === o.color || (f = window.matchMedia) != null && f.call(window, "(prefers-reduced-motion: reduce)").matches) && t.animate([s, o], { duration: Fe.warp.cdur, delay: Fe.warp.cdelay, easing: qe[Fe.warp.ease], fill: "backwards" });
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
    var A, I, W, B, L, J, R;
    const e = t.localName === "svg" ? t : si(t), a = e ? [...e.querySelectorAll("path,rect,circle,ellipse,polygon,polyline,line")].filter((q) => !q.closest("defs,mask")) : [];
    if (!a.length) return !e;
    const o = (A = t.closest(".tfIcon")) == null ? void 0 : A.offsetWidth;
    if (o === void 0) return !0;
    if (!o) return !1;
    const s = o + "|" + a.map((q) => q.getAttribute("d") || q.localName).join("|");
    if (t.dataset.fitted === s) return !0;
    let c = 1 / 0, d = 1 / 0, f = -1 / 0, h = -1 / 0;
    for (const q of a) {
      const ot = q.getBBox(), Bt = getComputedStyle(q), Dt = Bt.stroke !== "none" ? (parseFloat(Bt.strokeWidth) || 0) / 2 : 0;
      if (!ot.width && !ot.height) continue;
      const jt = (L = (B = (W = (I = q.transform) == null ? void 0 : I.baseVal) == null ? void 0 : W.consolidate) == null ? void 0 : B.call(W)) == null ? void 0 : L.matrix, gt = jt ? (() => {
        const St = [[ot.x, ot.y], [ot.x + ot.width, ot.y], [ot.x, ot.y + ot.height], [ot.x + ot.width, ot.y + ot.height]].map(([be, we]) => [jt.a * be + jt.c * we + jt.e, jt.b * be + jt.d * we + jt.f]), Zt = St.map((be) => be[0]), re = St.map((be) => be[1]);
        return { x: Math.min(...Zt), y: Math.min(...re), width: Math.max(...Zt) - Math.min(...Zt), height: Math.max(...re) - Math.min(...re) };
      })() : ot;
      c = Math.min(c, gt.x - Dt), d = Math.min(d, gt.y - Dt), f = Math.max(f, gt.x + gt.width + Dt), h = Math.max(h, gt.y + gt.height + Dt);
    }
    if (!(f > c)) return !1;
    const y = (R = (J = e.viewBox) == null ? void 0 : J.baseVal) != null && R.width ? e.viewBox.baseVal : { x: 0, y: 0, width: 24, height: 24 }, _ = o > 40 ? o * (26 / 40) : o - 14, k = _ * y.width / Math.max(f - c, h - d), C = k / y.width;
    return t.localName === "svg" ? (t.style.width = k + "px", t.style.height = k + "px") : t.style.setProperty("--mdc-icon-size", k + "px"), e.style.translate = ((y.x + y.width / 2 - (c + f) / 2) * C).toFixed(2) + "px " + ((y.y + y.height / 2 - (d + h) / 2) * C).toFixed(2) + "px", t.dataset.fitted = s, !0;
  }
  let Mn = 0;
  function os(t = 0) {
    clearTimeout(Mn), [...r.querySelectorAll(Vo)].filter((a) => !li(a)).length && t < 5 && (Mn = setTimeout(() => os(t + 1), 300));
  }
  function Xe() {
    clearTimeout(Mn), Mn = setTimeout(() => os(), 60);
  }
  const jr = (t) => {
    var e, a, o;
    return t.startsWith("light.") && M[t] && !$t(t).icon && !((o = (a = (e = i()) == null ? void 0 : e.entities) == null ? void 0 : a[t]) != null && o.icon) ? "mdi:lightbulb" : "";
  }, ke = (t, e, a) => (e = e || jr(t), ' data-icon-for="' + F(t) + '"' + (e ? ' data-icon-name="' + F(e) + '"' : "") + (a ? ' data-letter="' + F(a) + '"' : "")), za = (t) => t.endsWith("_solar_power") ? "mdi:solar-power-variant" : $t(t).rang ? "mdi:doorbell" : "", Pt = (t, e, a, o) => F([t, e, a, o ? JSON.stringify(o) : ""].join("|")), zr = (t) => F(JSON.stringify(t));
  function Sn(t) {
    const e = F(wt(t) + ", " + We(t));
    return '<div class="activityRow tap" role="button" tabindex="0" data-more="' + F(t) + '" aria-label="' + e + '. More info"><div class="tfIcon" aria-hidden="true"' + ke(t, za(t)) + '></div><div><div class="activityRowName">' + F(wt(t)) + '</div><div class="activityRowMeta">' + F(We(t)) + "</div></div></div>";
  }
  const Gr = (t, e, a) => '<div class="activityRow" aria-label="' + F(t + ", " + e) + '"><div class="tfIcon" aria-hidden="true"' + ke("", a, t) + '></div><div><div class="activityRowName">' + F(t) + '</div><div class="activityRowMeta">' + F(e) + "</div></div></div>";
  function ur(t, e, a, o, s = "", c = null, d = "") {
    return '<section class="card tfCard' + (d ? " " + d : "") + '" data-tf data-k="' + F(t) + '" style="order:' + e + '" aria-label="' + F(a) + '"><div class="activityHeader">' + (c ? '<button class="activityTitle tfTitleBtn" type="button" data-more="' + F(c) + '" aria-label="' + F(a + (M[c] ? ", " + We(c) : "") + ". More info") + '">' + F(a) + "</button>" : '<div class="activityTitle">' + F(a) + "</div>") + '</div><div class="activityRows">' + o.join("") + "</div>" + s + "</section>";
  }
  function ci(t, e) {
    const a = "readings:" + t.id, o = t.readings.map((s) => Sn(s));
    return t.power != null && o.push(Gr("Power now", kn(t.power), "mdi:flash")), ur(a, e, "Readings", o);
  }
  function _n(t, e) {
    var f;
    const a = "energy:" + t.id, [o, s] = [t.solar.find((h) => h.endsWith("_power")), t.solar.find((h) => h.endsWith("_today"))], c = [o, s].filter(Boolean).map((h) => Sn(h)), d = Number(((f = M[o]) == null ? void 0 : f.state) || 0) * 1e3;
    return Gt.grid && (c.push(Sn(Gt.grid)), c.push(Gr("House use", kn(d + Number(M[Gt.grid].state)), "mdi:home-lightning-bolt"))), ur(a, e, "Energy", c, '<div class="tfCardGraph"><svg class="tfGraph" data-solar role="img" aria-label="Solar, last 24 hours"></svg></div>');
  }
  const Cn = (t, e) => ur("plant:" + t.id, e, wt(t.id), t.readings.map((a) => Sn(a)), "", t.id);
  function Ga(t, e, a, o, s, c, d = null) {
    const f = a == null ? null : Math.max(0, Math.min(1, a)), h = f == null ? 0 : Math.round(f * 100);
    return '<div class="tfBar ' + t + '" role="slider" tabindex="0" aria-label="' + F(o) + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + h + '"' + (s ? ' aria-valuetext="' + F(s) + '"' : "") + ' data-drag="' + F(t + "|" + e) + '">' + (d != null ? '<span class="was" aria-hidden="true" style="left:' + d + '%"></span>' : "") + (c ? f == null ? "" : '<b style="left:' + h + '%"></b>' : '<i style="width:' + h + '%"></i>') + "</div>";
  }
  const di = "homecore-house-last-bright", $a = (() => {
    try {
      return JSON.parse(je.get(di)) || {};
    } catch {
      return {};
    }
  })();
  let pi = 0;
  const $r = (t, e) => {
    !e || $a[t] === e || ($a[t] = e, clearTimeout(pi), pi = setTimeout(() => je.set(di, JSON.stringify($a)), 500));
  }, hi = "homecore-house-last-look", An = (() => {
    try {
      return JSON.parse(je.get(hi)) || {};
    } catch {
      return {};
    }
  })();
  let io = 0;
  const so = (t, e, a) => {
    const o = An[t] || {}, s = { k: e ?? o.k, h: a ?? o.h };
    s.k === o.k && s.h === o.h || (An[t] = s, clearTimeout(io), io = setTimeout(() => je.set(hi, JSON.stringify(An)), 500));
  }, lo = [[0, [255, 196, 114]], [0.2, [255, 210, 150]], [0.38, [255, 230, 196]], [0.53, [255, 246, 236]], [0.68, [238, 243, 255]], [0.83, [219, 231, 255]], [1, [201, 220, 255]]], Ln = [[78, 76], [85, 74], [80, 72], [60, 72], [50, 72], [50, 72], [55, 72], [65, 76], [70, 79], [60, 80], [58, 79], [70, 78], [78, 76]], ui = (t, e) => {
    if (t === "huev") {
      const y = (e % 1 + 1) % 1 * 12, _ = Math.min(11, Math.floor(y)), k = y - _, [C, A] = Ln[_], [I, W] = Ln[_ + 1];
      return "hsl(" + Math.round(y * 30) + " " + Math.round(C + (I - C) * k) + "% " + Math.round(A + (W - A) * k) + "%)";
    }
    const a = Math.max(0, Math.min(1, e)), o = Math.max(1, lo.findIndex(([y]) => y >= a)), [s, c] = lo[o], [d, f] = lo[o - 1], h = (a - d) / (s - d || 1);
    return "rgb(" + f.map((y, _) => Math.round(y + (c[_] - y) * h)).join(" ") + ")";
  }, fr = (t) => t === "huev" ? "linear-gradient(180deg," + Ln.map(([e, a], o) => "hsl(" + o * 30 + " " + e + "% " + a + "%) " + Math.round(o / 12 * 1e4) / 100 + "%").join(",") + ")" : "linear-gradient(180deg,rgb(" + lo[0][1].join(" ") + ") 0 16.667%," + lo.map(([e, a]) => "rgb(" + a.join(" ") + ") " + Math.round((16.667 + e * 66.667) * 100) / 100 + "%").join(",") + ",rgb(" + lo.at(-1)[1].join(" ") + ") 83.333% 100%)", ia = (t, e, a, o) => '<div class="tfStep" role="group" aria-label="' + F(t) + '"><button type="button" data-act="' + a + '" aria-label="Lower ' + F(t.toLowerCase()) + '">' + qh.down + "</button><output>" + F(e) + '</output><button type="button" data-act="' + o + '" aria-label="Raise ' + F(t.toLowerCase()) + '">' + qh.up + "</button></div>", fa = (t, e, a) => '<div class="' + t + '" role="group" aria-label="' + F(e) + '">' + a.filter(Boolean).map((o) => '<button type="button" data-act="' + o.act + '"' + (o.pressed != null ? ' aria-pressed="' + o.pressed + '"' : "") + (o.disabled ? " disabled" : "") + (o.aria ? ' aria-label="' + F(o.aria) + '"' : "") + ">" + (o.html || F(o.label)) + "</button>").join("") + "</div>", fi = (t, e) => "width:" + Math.round(Math.max(0, Math.min(1, (t - e * 25) / 25)) * 1e3) / 10 + "%;opacity:" + (0.6 + 0.4 * e / 3).toFixed(2), rs = (t) => "left:calc(4px + " + t / 100 + " * (100% - 8px))", ns = (t, e) => '<div class="tfBlocks" role="slider" tabindex="0" aria-label="' + F(wt(t)) + ' position" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + Math.round(e) + '" aria-valuetext="' + Math.round(e) + '% open" data-blocks="' + F(t) + '">' + [0, 1, 2, 3].map((a) => '<span><i style="' + fi(e, a) + '"></i><b' + (e >= (a + 1) * 25 - 12 ? ' class="lit"' : "") + ">" + (a + 1) * 25 + "<small>%</small></b></span>").join("") + '<output class="tfTip" aria-hidden="true" style="' + rs(e) + '">' + Math.round(e) + "%</output></div>";
  function mr(t, e) {
    t.querySelectorAll(":scope>span").forEach((o, s) => {
      o.firstElementChild.setAttribute("style", fi(e, s)), o.lastElementChild.classList.toggle("lit", e >= (s + 1) * 25 - 12);
    });
    const a = t.querySelector(".tfTip");
    a.setAttribute("style", rs(e)), a.textContent = Math.round(e) + "%", t.setAttribute("aria-valuenow", String(Math.round(e))), t.setAttribute("aria-valuetext", Math.round(e) + "% open");
  }
  const is = (t, e) => '<div class="tfTilt" role="slider" tabindex="0" aria-label="' + F(wt(t)) + ' tilt" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + Math.round(e) + '" aria-valuetext="' + Math.round(e) + '% open" data-drag="tilt|' + F(t) + '"><i style="width:calc((100% - 8px) * ' + e / 100 + ')"></i><span' + (e > 8 ? ' class="lit"' : "") + ">Shut</span><span" + (e > 92 ? ' class="lit"' : "") + ">Open</span></div>", Je = (t, e, a) => '<div class="tfSeg tfCoverBtns" role="group" aria-label="' + F(wt(t)) + '">' + [
    xe(t, Gh) && ["open", "Open", "open_cover", e >= 100 && !a],
    xe(t, Uh) && ["stop", "Stop", "stop_cover", !1],
    xe(t, $h) && ["close", "Close", "close_cover", e <= 0 && !a]
  ].filter(Boolean).map(([o, s, c, d]) => '<button type="button" data-act="' + Pt("cover", c, t) + '" aria-label="' + s + '"' + (d ? " disabled" : "") + ">" + tb[o] + "</button>").join("") + "</div>", Ur = (t, e) => '<button class="tfIcon' + (e.art ? " art" : "") + '" type="button" data-act="' + e.button.act + '" aria-label="' + F(e.button.label) + '"' + (e.art ? ' style="background-image:url(&quot;' + F(e.art) + '&quot;)"' : ke(t, e.icon)) + "></button>", al = (t) => '<button class="tfName" type="button" data-more="' + F(t) + '" aria-label="' + F(wt(t) + ", " + We(t) + ". More info") + '"><span class="activityRowName">' + F(wt(t)) + '</span><span class="activityRowMeta">' + F(We(t)) + "</span></button>";
  function Tn(t, e = !1, a = null) {
    const o = Rt(t), s = t.startsWith("light.") && Z(t) && !(a && Zr(t) < 3), c = a || (e && t.startsWith("light.") ? ["bright"] : null), d = s ? ['<div class="tfDacPad" data-dac="' + (e ? "more:" : a ? "dash:" : "tile:") + F(t) + '"></div>'] : o.sections.map((f, h) => f && (!c || c.includes((o.parts || [])[h])) ? f : "").filter(Boolean);
    return '<div class="tfAction' + (s ? " tfDac" : "") + (o.on ? " on" : "") + (!s && !d.length ? " tfHeadOnly" : "") + '" data-k="' + F(t) + '"' + (o.tone ? ' data-tone="' + o.tone + '"' : "") + pr(t) + '><div class="tfActionHead">' + Ur(t, o) + al(t) + "</div>" + d.join("") + "</div>";
  }
  const co = "dual-controller-v3", p = "https://cdn.jsdelivr.net/gh/mbb365/Dual-Axis-Controller-v4@v9.0.5/dist/dual-axis-controller-v4.js";
  let g = null;
  async function v() {
    if (g || customElements.get(co)) return;
    g = "loading";
    const t = await Promise.resolve().then(() => Y({ type: "lovelace/resources" })).catch(() => null), e = Array.isArray(t) && t.some((o) => /dual-axis-controller/i.test(o.url || ""));
    if (await Promise.race([customElements.whenDefined(co), new Promise((o) => setTimeout(o, e ? 8e3 : 0))]), customElements.get(co)) return;
    const a = Object.assign(document.createElement("script"), { src: p });
    a.onerror = () => {
      g = "failed", dt();
    }, document.head.appendChild(a);
  }
  const x = /* @__PURE__ */ new Map(), P = (t) => (Qt.lightStyles[t] || Qt.lights) === "dac", G = () => Qt.lights === "dac" || Object.values(Qt.lightStyles).includes("dac");
  function Z(t) {
    return P(t) && !!customElements.get(co);
  }
  const Q = (t) => Qt.lightPads[t] || Qt.dacPad, $ = () => {
    const t = i();
    return t && {
      ...t,
      themes: { ...t.themes || {}, darkMode: !u.classList.contains("light") },
      callService: (e, a, o, ...s) => t.callService(e, ...Dp(e, a, o), ...s)
    };
  }, at = "ha-card,.hc.hcTile{padding:0!important;border:0!important;border-radius:0!important;background:none!important;box-shadow:none!important}.hcTileHead{display:none!important}.hc--dark{--hc-text:var(--color-text-primary,#f1f1f1)}.halo.is-size-tile .halo__pad-shell{height:var(--tf-dac-pad,198px)!important;transition:height .25s cubic-bezier(.2,.7,.3,1)}.hc.hcTile{max-width:var(--tf-dac-max,280px)!important}", lt = (t) => {
    !t.shadowRoot || t.shadowRoot.querySelector("style[data-tf]") || (t.shadowRoot.appendChild(Object.assign(document.createElement("style"), { textContent: at })).dataset.tf = "");
  }, xt = /* @__PURE__ */ new Map(), Ft = new ResizeObserver((t) => t.forEach(({ target: e }) => {
    const a = e.parentElement;
    !a || !e.offsetHeight || (a.style.removeProperty("min-height"), xt.set(a.dataset.dac, a.offsetHeight));
  }));
  function Ht(t) {
    t.querySelectorAll("[data-dac]").forEach((e) => {
      const a = e.dataset.dac;
      let o = x.get(a);
      if (!o) {
        const s = a.slice(a.indexOf(":") + 1);
        o = document.createElement(co), o.setConfig({ type: "custom:" + co, entity: s, pad: Q(s), tap_action: { action: "none" } }), x.set(a, o);
      }
      o.hass = $(), o.parentNode !== e && e.replaceChildren(o), !o.offsetHeight && xt.has(a) && (e.style.minHeight = xt.get(a) + "px"), Ft.observe(o), lt(o);
    });
  }
  function Et() {
    const t = $();
    x.forEach((e, a) => {
      e.isConnected ? e.hass = t : x.delete(a);
    });
  }
  customElements.whenDefined(co).then(() => {
    m && (O != null && O.querySelector("[data-tf]")) && ip(Ka);
  });
  const Ot = (t, e, a) => Ia.has(t + "|" + e) ? Ia.get(t + "|" + e) : a;
  function Rt(t) {
    var c, d;
    const e = M[t], a = e.attributes, o = t.split(".")[0], s = (f, h) => ({ act: Pt(f, "toggle", t), label: h });
    if (o === "light") {
      const f = e.state === "on", h = Nr(t), [y, _] = So(t), k = Ot("bright", t, ro(e));
      f && $r(t, ro(e));
      const C = Ot("ct", t, f && a.color_mode === "color_temp" ? a.color_temp_kelvin : null), A = Ot("hue", t, f && Va.includes(a.color_mode) && a.hs_color ? a.hs_color[0] : null);
      return { on: f, button: s("light", "Turn " + wt(t) + (f ? " off" : " on")), parts: ["bright", "ct", "hue"], sections: [
        qo(t) && Ga("bright", t, k / 100, wt(t) + " brightness", k + "%", !1, f ? null : $a[t] ?? null),
        h.includes("color_temp") && Ga("ct", t, C == null ? null : (C - y) / (_ - y), wt(t) + " warm to cool", C == null ? "" : Math.round(C) + " kelvin", !0),
        h.some((I) => Va.includes(I)) && Ga("hue", t, A == null ? null : A / 360, wt(t) + " colour", "", !0)
      ] };
    }
    if (o === "climate") {
      const f = a.target_temp_step || 0.5, h = Number(a.temperature);
      return { on: e.state !== "off", tone: e.state === "cool" || a.hvac_action === "cooling" ? "cool" : "heat", button: s("climate", "Turn " + wt(t) + (e.state === "off" ? " on" : " off")), parts: ["step", "modes"], sections: [
        Number.isFinite(h) && ia("Target temperature", ze(h) + " °C", Pt("climate", "set_temperature", t, { temperature: h - f }), Pt("climate", "set_temperature", t, { temperature: h + f })),
        fa("tfSeg", "Mode", (a.hvac_modes || []).map((y) => ({ label: zt(y), act: Pt("climate", "set_hvac_mode", t, { hvac_mode: y }), pressed: e.state === y })))
      ] };
    }
    if (o === "cover") {
      const f = e.state === "opening" || e.state === "closing", h = e.state === "closed", y = qr(t), _ = Wr(t);
      return { on: !h, tone: "blue", icon: Yh[Bc(e)][h ? 1 : 0], button: s("cover", (h ? "Open " : "Close ") + wt(t)), parts: ["blocks", "tilt", "buttons"], sections: [
        xe(t, Nc) && ns(t, y),
        _ != null && is(t, _),
        Je(t, y, f)
      ] };
    }
    if (o === "humidifier") {
      const f = Number(a.humidity);
      return { on: e.state === "on", tone: "blue", icon: "mdi:air-humidifier", button: s("humidifier", "Turn " + wt(t) + (e.state === "on" ? " off" : " on")), parts: ["step", "modes"], sections: [
        Number.isFinite(f) && ia("Target humidity", f + "%", Pt("humidifier", "set_humidity", t, { humidity: f - 1 }), Pt("humidifier", "set_humidity", t, { humidity: f + 1 })),
        ((c = a.available_modes) == null ? void 0 : c.length) && fa("tfSeg", "Mode", a.available_modes.map((h) => ({ label: zt(h), act: Pt("humidifier", "set_mode", t, { mode: h }), pressed: a.mode === h })))
      ] };
    }
    if (o === "media_player") {
      const f = e.state === "playing", h = e.state === "off" || e.state === "standby", y = Ot("vol", t, a.volume_level), _ = h ? { act: Pt("media_player", xe(t, Jg) ? "turn_on" : "toggle", t), label: "Turn " + wt(t) + " on" } : e.state === "playing" || e.state === "paused" ? { act: Pt("media_player", "media_play_pause", t), label: (f ? "Pause " : "Play ") + wt(t) } : { act: Pt("media_player", xe(t, Qg) ? "turn_off" : "toggle", t), label: "Turn " + wt(t) + " off" };
      return { on: !h, tone: "blue", art: !h && a.entity_picture ? a.entity_picture : null, button: _, parts: ["playback", "volume"], sections: h ? [] : [
        (xe(t, Vh) || xe(t, jh) || xe(t, Wh) || xe(t, zh)) && fa("tfSeg", "Playback", [
          { html: Hs.prev, aria: "Previous", act: Pt("media_player", "media_previous_track", t), disabled: !xe(t, Vh) },
          { html: f ? Hs.pause : Hs.play, aria: f ? "Pause" : "Play", act: Pt("media_player", "media_play_pause", t), disabled: !(xe(t, Wh) || xe(t, zh)) },
          { html: Hs.next, aria: "Next", act: Pt("media_player", "media_next_track", t), disabled: !xe(t, jh) }
        ]),
        xe(t, Xg) && y != null && Ga("vol", t, y, wt(t) + " volume", Math.round(y * 100) + "%")
      ] };
    }
    if (o === "vacuum") {
      const f = e.state === "cleaning", h = a.rooms || [], y = (k) => h.includes(k) ? h.filter((C) => C !== k) : h.concat(k), _ = Pt("vacuum", f ? "pause" : "start", t, bo(t) ? { rooms: h } : null);
      return { on: f || e.state === "returning", tone: "blue", button: { act: _, label: (f ? "Pause " : "Start ") + wt(t) }, parts: ["controls", "rooms"], sections: [
        fa("tfSeg", wt(t), [
          { label: f ? "Pause" : "Start", act: _ },
          { label: "Dock", act: Pt("vacuum", "return_to_base", t), disabled: e.state === "docked" },
          { label: "Locate", act: Pt("vacuum", "locate", t) }
        ]),
        bo(t) && fa("tfChips", "Rooms to clean", Gt.rooms.filter((k) => k.id !== "balcony").map((k) => ({ label: k.name, act: Pt("vacuum", "set_rooms", t, { rooms: y(k.name) }), pressed: h.includes(k.name) })))
      ] };
    }
    if (o === "lock") {
      const f = e.state === "locked";
      return { on: !f, tone: "heat", button: { act: Pt("lock", f ? "unlock" : "lock", t), label: (f ? "Unlock " : "Lock ") + wt(t) }, parts: ["controls"], sections: [
        fa("tfSeg", wt(t), [
          { label: "Lock", act: Pt("lock", "lock", t), pressed: f },
          { label: "Unlock", act: Pt("lock", "unlock", t), pressed: e.state === "unlocked" },
          xe(t, tu) && { label: "Open", act: Pt("lock", "open", t), pressed: e.state === "open" }
        ])
      ] };
    }
    if (o === "alarm_control_panel") {
      const f = e.state === "disarmed";
      return { on: !f, tone: e.state === "triggered" ? "alarm" : "blue", button: { act: Pt("alarm_control_panel", f ? "alarm_arm_away" : "alarm_disarm", t), label: f ? "Arm " + wt(t) + ", away" : "Disarm " + wt(t) }, parts: ["controls"], sections: [
        fa("tfSeg", wt(t), eu.filter(([, , , h]) => !h || xe(t, h)).map(([h, y, _]) => ({ label: y, act: Pt("alarm_control_panel", _, t), pressed: e.state === h })))
      ] };
    }
    if (o === "valve") {
      const f = e.state === "open";
      return { on: f, tone: "blue", icon: "mdi:sprinkler-variant", button: s("valve", (f ? "Close " : "Open ") + wt(t)), parts: ["controls"], sections: [
        fa("tfSeg", wt(t), [
          { label: "Open", act: Pt("valve", "open_valve", t), pressed: f },
          { label: "Close", act: Pt("valve", "close_valve", t), pressed: !f }
        ])
      ] };
    }
    if (o === "water_heater") {
      const f = Number(a.temperature), h = a.target_temp_step || 1, y = e.state !== "off";
      return { on: y, tone: "heat", icon: "mdi:water-boiler", button: { act: Pt("water_heater", y ? "turn_off" : "turn_on", t), label: "Turn " + wt(t) + (y ? " off" : " on") }, parts: ["step", "modes"], sections: [
        Number.isFinite(f) && ia("Target temperature", f + " °C", Pt("water_heater", "set_temperature", t, { temperature: f - h }), Pt("water_heater", "set_temperature", t, { temperature: f + h })),
        ((d = a.operation_list) == null ? void 0 : d.length) && fa("tfSeg", "Mode", a.operation_list.map((_) => ({ label: zt(_), act: Pt("water_heater", "set_operation_mode", t, { operation_mode: _ }), pressed: (a.operation_mode || e.state) === _ })))
      ] };
    }
    if (Ni.includes(o)) {
      const f = e.state === "on";
      return { on: f, button: s(o, "Turn " + wt(t) + (f ? " off" : " on")), parts: [], sections: [] };
    }
    return { on: !1, button: { act: "", label: wt(t) }, sections: [] };
  }
  const ft = (t) => (Number.isInteger(Number(t)) ? String(Number(t)) : ze(t)) + "°";
  function qt(t) {
    var B;
    const e = (L) => t.readings.find((J) => $t(J).device_class === L), a = e("temperature"), o = e("humidity"), s = (L) => {
      var J;
      return Number((J = M[L]) == null ? void 0 : J.state);
    }, c = (L) => t.actions.filter((J) => L.test(J)), d = t.lights.filter((L) => {
      var J;
      return ((J = M[L]) == null ? void 0 : J.state) === "on";
    }), f = c(/^cover\./), h = f.filter((L) => {
      var J;
      return ((J = M[L]) == null ? void 0 : J.state) !== "closed";
    }), y = [...new Set(f.map((L) => Bc(M[L])))], _ = c(/^climate\./)[0], k = c(/^humidifier\./)[0], C = c(/^media_player\./), A = C.find((L) => {
      var J;
      return ((J = M[L]) == null ? void 0 : J.state) === "playing";
    }) || C.find((L) => {
      var J;
      return ((J = M[L]) == null ? void 0 : J.state) === "paused";
    }), I = t.plugs.filter((L) => {
      var J;
      return ((J = M[L]) == null ? void 0 : J.state) === "on";
    }), W = [];
    if (a && Number.isFinite(s(a)) && W.push({ key: "temp", id: a, kind: "reading", icon: Po(a), label: "Temperature", value: ze(s(a)) + "°" }), o && Number.isFinite(s(o)) && W.push({ key: "hum", id: o, kind: "reading", icon: Po(o), label: "Humidity", value: Math.round(s(o)) + "%" }), t.lights.length && W.push({
      key: "lights",
      kind: "control",
      tone: "light",
      icon: Po("", "mdi:lightbulb"),
      label: "Lights",
      value: d.length ? d.length + " of " + t.lights.length + " on" : "All off",
      short: d.length ? d.length + " on" : "Off",
      on: d.length > 0,
      light: d.length ? el(d[0]) : "",
      acts: t.lights.map((L) => ["light", d.length ? "turn_off" : "turn_on", L]),
      aria: (d.length ? "Turn off" : "Turn on") + " the lights in " + t.name
    }), f.length) {
      const L = y.length === 1 ? eb[y[0]] : "covers", J = Math.round(f.reduce((R, q) => R + Ma(q), 0) / f.length);
      W.push({
        key: "covers",
        kind: "control",
        tone: "blue",
        light: h.length ? Mo([146, 107, 199]) : "",
        icon: Po("", ((B = Yh[y[0]]) == null ? void 0 : B[h.length ? 0 : 1]) || "mdi:window-shutter"),
        label: zt(L),
        value: J <= 0 ? "Closed" : J >= 100 ? "Open" : J + "% open",
        short: J <= 0 ? "Closed" : J + "%",
        on: h.length > 0,
        acts: f.map((R) => ["cover", h.length ? "close_cover" : "open_cover", R]),
        aria: (h.length ? "Close the " : "Open the ") + L + " in " + t.name
      });
    }
    if (_) {
      const L = $t(_), J = M[_].state === "off";
      W.push({
        key: "climate",
        kind: "control",
        tone: L.hvac_action === "cooling" ? "cool" : "heat",
        light: Ir(_) ? Mo(Ir(_)) : "",
        icon: Po(_),
        label: wt(_),
        value: J ? "Off" : zt(L.hvac_action || M[_].state) + " · " + ft(L.temperature),
        short: J ? "Off" : ft(L.temperature),
        on: !J,
        acts: [["climate", "toggle", _]],
        aria: "Turn " + wt(_) + (J ? " on" : " off")
      });
    }
    if (k) {
      const L = M[k].state === "on";
      W.push({
        key: "humidifier",
        kind: "control",
        tone: "blue",
        light: L ? Mo([33, 150, 243]) : "",
        icon: Po("", "mdi:air-humidifier"),
        label: wt(k),
        value: L ? "On · " + $t(k).humidity + "%" : "Off",
        short: L ? $t(k).humidity + "%" : "Off",
        on: L,
        acts: [["humidifier", "toggle", k]],
        aria: "Turn " + wt(k) + (L ? " off" : " on")
      });
    }
    if (C.length) {
      const L = A || C[0], J = M[L], R = J.state === "playing";
      W.push({
        key: "media",
        kind: "control",
        tone: "blue",
        light: Ir(L) ? Mo(Ir(L)) : "",
        icon: Po(L),
        label: wt(L),
        value: We(L),
        short: R ? "Playing" : J.state === "paused" ? "Paused" : zt(J.state),
        on: R,
        acts: [["media_player", J.state === "playing" || J.state === "paused" ? "media_play_pause" : "toggle", L]],
        aria: (R ? "Pause " : "Play ") + wt(L)
      });
    }
    return t.plugs.length && W.push({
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
    }), t.alerts.forEach((L) => W.push($t(L).device_class === "moisture" ? { key: "alert:" + L, kind: "alert", icon: Po(L), label: "Water leak" } : { key: "note:" + L, kind: "note", icon: Po(L), label: wt(L) + " " + We(L).toLowerCase() })), W;
  }
  const Wt = (t, e) => {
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
  function Ee(t, e, a = !1) {
    const o = e.find((f) => f.key === "lights"), s = !!(o != null && o.on), c = "", d = '<span class="tfAreaGlyph"' + ke("area:" + t.id, t.icon || "mdi:texture-box", t.name) + "></span>";
    return a || !o ? '<span class="tfIcon tfAreaIcon' + (s ? " on" : "") + '"' + c + ' aria-hidden="true">' + d + "</span>" : '<button class="tfIcon tfAreaIcon' + (s ? " on" : "") + '" type="button"' + c + ' data-acts="' + zr(o.acts) + '" aria-label="' + F(o.aria) + '" aria-pressed="' + s + '">' + d + "</button>";
  }
  const Tt = (t) => {
    var a, o, s;
    const e = (s = (o = (a = i()) == null ? void 0 : a.entities) == null ? void 0 : o[t]) == null ? void 0 : s.device_id;
    return e ? "/config/devices/device/" + e : null;
  }, fe = (t, e) => {
    const a = Tt(t), o = wt(t);
    return '<button class="tfRoomReading hcDown" type="button" ' + (a ? 'data-path="' + F(a) + '"' : 'data-more="' + F(t) + '"') + ' title="' + F(o) + ' is unavailable" aria-label="' + F(o + " is unavailable. " + (a ? "Open its device page" : "More info")) + '"><span class="tfRoomBig">' + Fc + "</span>" + (e ? '<span class="tfRoomSub">' + F(e) + "</span>" : "") + "</button>";
  }, me = (t) => t.readings.find((e) => $t(e).device_class === "temperature") || [...t.readings, ...t.solar, ...t.openings, ...t.actions, ...t.plugs].find((e) => M[e]) || null, Sa = (t, e) => {
    const a = wt(e);
    return a.toLowerCase().startsWith(t.name.toLowerCase() + " ") ? zt(a.slice(t.name.length + 1)) : a;
  };
  function _o(t) {
    const e = M[t], a = $t(t), o = t.split(".")[0], s = Number(e.state);
    if (e.state === "unavailable") return { text: "", down: !0 };
    if (o === "sensor" && Number.isFinite(s)) {
      if (a.device_class === "temperature") return { text: ft(s) };
      const c = a.unit_of_measurement || "";
      return c === "%" ? { text: Math.round(s) + "%" } : { text: ze(s, Number.isInteger(s) ? 0 : 1), unit: c };
    }
    if (o === "climate" && (a.current_temperature ?? a.temperature) != null) return { text: ft(a.current_temperature ?? a.temperature) };
    if (o === "light") return { text: e.state !== "on" ? "Off" : qo(t) ? ro(e) + "%" : "On" };
    if (o === "cover") {
      const c = Ma(t);
      return { text: c <= 0 ? "Closed" : c >= 100 ? "Open" : c + "%" };
    }
    return o === "humidifier" ? { text: e.state === "on" ? a.humidity + "%" : "Off" } : o === "media_player" ? { text: e.state === "playing" ? "Playing" : e.state === "paused" ? "Paused" : zt(e.state) } : { text: We(t) };
  }
  const ss = (t, e, a) => {
    const o = a.find((f) => f.key === "temp"), s = a.find((f) => f.key === "hum"), c = $t(e), d = M[e].state === "off";
    return e.startsWith("climate.") ? [Sa(t, e), d ? "Off" : zt(c.hvac_action || M[e].state) + (c.temperature != null ? " · " + ft(c.temperature) : ""), s && s.value].filter(Boolean).join(" · ") : [!(o && o.id === e) && Sa(t, e), o && o.id !== e && o.value, s && s.id !== e && s.value + (o ? "" : " humidity")].filter(Boolean).join(" · ");
  };
  function mi(t) {
    const e = t.id === Jt, a = qt(t), o = me(t), s = o && _o(o), c = [...a.filter((d) => d.kind === "control"), ...a.filter((d) => d.kind !== "control" && d.kind !== "reading")].slice(0, 4);
    return '<article class="hcAreaPanel tfAreaPanel' + (e ? " active" : "") + '" data-area="' + F(t.id) + '" tabindex="0" aria-expanded="' + e + '" aria-label="' + F(t.name) + '"><div class="panelExpanded"' + (e ? "" : " inert") + ">" + aa(t, null, ' data-cols="2" data-rows="' + Zr("areas") + '"') + '</div><div class="panelCollapsed tfACollapsed"><div class="tfACTop">' + Ee(t, a, !0) + '<span class="tfACName">' + F(t.name) + '</span></div><span class="tfACMain">' + (s ? s.down ? Fc : F(s.text + (s.unit ? " " + s.unit : "")) : "") + '</span><span class="tfACTiles" aria-hidden="true">' + c.map((d) => '<span class="tfACTile"><span class="tfIcon' + (d.kind === "alert" ? " alert" : "") + '"' + (d.on && d.light ? ' data-light style="' + d.light + '"' : "") + ">" + d.icon + "</span></span>").join("") + "</span></div></article>";
  }
  let sa = [];
  const te = (t) => {
    const e = _t.areaOrder || [], a = (o) => {
      const s = e.indexOf(o.id);
      return s < 0 ? e.length + t.indexOf(o) : s;
    };
    return [...t].sort((o, s) => a(o) - a(s));
  }, _a = () => {
    var e;
    const t = new Set(((e = _t.dash) == null ? void 0 : e.areasOff) || []);
    return te(sa).filter((a) => !t.has(a.id));
  }, gr = Mo([255, 162, 75]), Dn = (t) => {
    const e = t.id === Jt;
    return '<button class="tfIcon tfAreaPick' + (e ? " on" : "") + '" type="button" data-area-pick="' + F(t.id) + '"' + (e ? ' data-light style="' + gr + '"' : "") + ' aria-label="' + F(t.name) + '" aria-pressed="' + e + '"><span class="tfAreaGlyph"' + ke("area:" + t.id, t.icon || "mdi:texture-box", t.name) + "></span></button>";
  }, Yr = (t) => {
    var o;
    const e = _a();
    e.some((s) => s.id === Jt) || (Jt = ((o = e[0]) == null ? void 0 : o.id) || null);
    const a = e.find((s) => s.id === Jt);
    return '<div class="tfAreas" data-tf data-k="areas" style="order:' + t + '"><section class="hcAreaGallery tfAreaGallery" aria-label="Areas">' + e.map(mi).join("") + '</section><div class="tfAreaPhone"><div class="tfAreaStage">' + (a ? aa(a, null, ' data-cols="2" data-rows="' + Zr("areas") + '"') : "") + '</div><div class="tfAreaPicks" role="group" aria-label="Areas">' + e.map(Dn).join("") + "</div></div></div>";
  }, br = (t) => t.startsWith("room:"), vr = (t) => sa.find((e) => "room:" + e.id === t);
  function aa(t, e, a = "") {
    const o = qt(t), s = me(t), c = s && _o(s), d = s ? ss(t, s, o) : "", f = c ? c.text + (c.unit ? " " + c.unit : "") : "", h = (L) => {
      const J = Wt(t, L.key);
      return J.length === 1 ? J[0] : "group:" + t.id + ":" + L.key;
    }, y = o.filter((L) => L.kind === "control").slice(0, 4), _ = (L) => L.on && L.light ? ' data-light style="' + L.light + '"' : "", k = (L) => '<button class="tfIcon' + (L.on ? " on" : "") + '" type="button" data-tone="' + L.tone + '"' + _(L) + ' data-acts="' + zr(L.acts) + '" aria-label="' + F(L.aria) + '" aria-pressed="' + L.on + '">' + L.icon + "</button>", C = (L) => '<button class="tfIcon' + (L.on ? " on" : "") + '" type="button" data-tone="' + L.tone + '"' + _(L) + ' data-more="' + F(h(L)) + '" aria-label="' + F(t.name + " " + L.label.toLowerCase() + ", " + L.value + ". Open") + '">' + L.icon + "</button>", A = y.map(C), I = y.map((L) => '<div class="tfRoomDev' + (L.on ? " on" : "") + '" data-more="' + F(h(L)) + '">' + (L.acts ? k(L) : C(L)) + '<button class="tfName tfRoomDevName" type="button" data-more="' + F(h(L)) + '" aria-label="' + F(t.name + " " + L.label.toLowerCase() + ", " + L.value + ". Open") + '"><span class="activityRowName">' + F(L.label) + '</span><span class="activityRowMeta">' + F(L.value) + "</span></button></div>"), W = '<span class="tfAreaGlyph"' + ke("area:" + t.id, t.icon || "mdi:texture-box", t.name) + "></span>", B = '<button class="tfIcon tfIconOpen tfRoomIcon" type="button" data-go="' + F(t.id) + '" aria-label="Open ' + F(t.name) + '">' + W + "</button>";
    return '<div class="tfAction tfRoomTile"' + (e ? ' data-k="' + F(e) + '"' : "") + a + ' data-go="' + F(t.id) + '"><div class="tfActionHead">' + B + '<button class="tfName" type="button" data-go="' + F(t.id) + '" aria-label="Open ' + F(t.name) + '"><span class="activityRowName">' + F(t.name) + "</span>" + (f || d || c != null && c.down ? '<span class="activityRowMeta">' + (f || c != null && c.down ? '<span class="tfRoomInline">' + (c != null && c.down ? Fc : F(f)) + (d ? " · " : "") + "</span>" : "") + F(d) + "</span>" : "") + "</button></div>" + // the reading opens its more-info (the thermometer's, say); unavailable, the device's page
    (c != null && c.down ? fe(s, d) : f ? '<button class="tfRoomReading" type="button" data-more="' + F(s) + '" aria-label="' + F(wt(s) + ", " + We(s) + ". More info") + '"><span class="tfRoomBig">' + F(f) + "</span>" + (d ? '<span class="tfRoomSub">' + F(d) + "</span>" : "") + "</button>" : "") + (A.length ? '<div class="tfRoomDevices">' + A.join("") + '</div><div class="tfRoomHeads">' + I.join("") + "</div>" : "") + "</div>";
  }
  const $u = () => [
    { key: "home", name: "Home", ids: Gt.homeVacuums },
    ...Gt.rooms.map((t) => ({ key: "room:" + t.id, name: t.name, room: t, ids: t.actions }))
  ], En = (t, e, a) => t + " " + (t === 1 ? e : a), la = () => (_t.favourites ?? Rr.favorite_entities ?? []).filter((t) => M[t]);
  function Uu() {
    if (!vn) {
      const e = Object.entries(Hr).sort((o, s) => s[1] - o[1]).map(([o]) => o), a = Gt.rooms.flatMap((o) => o.actions);
      vn = [.../* @__PURE__ */ new Set([...$i, ...e, ...a.filter((o) => Rt(o).on), ...a])];
    }
    const t = la();
    return vn.filter((e) => M[e] && M[e].state !== "unavailable" && !t.includes(e));
  }
  let Qc = !1;
  const td = 6;
  function ed() {
    if (!Qc || _t.favSeeded || !Gt.rooms.length || w) return;
    const t = (a) => Object.keys(M).find((o) => bo(o) && a(o)), e = [t((a) => a.startsWith("climate.")), t((a) => a.startsWith("cover.") && /curtain/.test(a)), t((a) => a.startsWith("valve.")), Gt.security.locks[0]];
    _t = { ..._t, favourites: [.../* @__PURE__ */ new Set([..._t.favourites ?? Rr.favorite_entities ?? [], ...e.filter(Boolean)])].slice(0, td), favSeeded: !0 }, Wa();
  }
  const Bn = () => _t.suggest ?? !Rr.hide_suggested_entities;
  function Yu() {
    const t = new Set(w ? [] : _t.favHidden || []), e = la().filter((s) => !t.has(s)), a = Bn() ? Uu().filter((s) => !t.has(s) && pl(s)) : [], o = Math.max(td, e.length);
    return [...e, ...a].slice(0, w && !ws() ? o : Math.min(hb, o));
  }
  const Zu = (t) => {
    const e = la().includes(t);
    return '<button class="tfStar" type="button" data-star="' + F(t) + '" aria-pressed="' + e + '" aria-label="Favourite: ' + F(wt(t)) + '">' + db(e) + "</button>";
  };
  function ol(t, { area: e = !1, star: a = !1, plain: o = !1, say: s = null, alert: c = !1 } = {}) {
    var I, W, B, L, J, R;
    const d = o && ((J = (I = i()) == null ? void 0 : I.devices) == null ? void 0 : J[(L = (B = (W = i()) == null ? void 0 : W.entities) == null ? void 0 : B[t]) == null ? void 0 : L.device_id]), f = d && (d.name_by_user || d.name) || wt(t), h = t.split(".")[0], y = !o && Yn.includes(h) ? Rt(t) : null, _ = y ? y.on : ["on", "open", "playing"].includes((R = M[t]) == null ? void 0 : R.state), k = o ? null : y ? y.button : Ni.includes(h) ? { act: Pt(h, "toggle", t), label: "Turn " + wt(t) + (_ ? " off" : " on") } : h === "scene" || h === "script" ? { act: Pt(h, "turn_on", t), label: "Run " + wt(t) } : null, C = (s ?? We(t)) + (e && Se.get(t) ? " · " + Se.get(t) : ""), A = (y == null ? void 0 : y.icon) || za(t);
    return '<div class="activityRow' + (k ? " tfPlug" : "") + (_ ? " on" : "") + (a ? " tfPick" : "") + (c ? " alert" : "") + '" data-k="' + F((e ? "fav:" : "row:") + t) + '" data-tone="' + (h === "light" ? "light" : (y == null ? void 0 : y.tone) || "blue") + '"' + pr(t) + ">" + (k && !a ? '<button class="tfIcon" type="button" data-act="' + k.act + '" aria-label="' + F(k.label) + '"' + ke(t, A) + "></button>" : '<div class="tfIcon" aria-hidden="true"' + ke(t, A) + "></div>") + '<button class="tfName" type="button" data-more="' + F(t) + '" aria-label="' + F(f + ", " + C + ". More info") + '"><span class="activityRowName">' + F(f) + '</span><span class="activityRowMeta">' + F(C) + "</span></button>" + (a ? Zu(t) : "") + "</div>";
  }
  const gi = () => {
    var t;
    return M[(t = _t.sources) == null ? void 0 : t.weather] ? _t.sources.weather : M["weather.forecast_home"] ? "weather.forecast_home" : Object.keys(M).find((e) => e.startsWith("weather."));
  };
  function Ku() {
    var a;
    const t = (o) => Object.keys(M).filter((s) => s.startsWith("binary_sensor.") && o.includes($t(s).device_class));
    return ((a = Qn.alert_entities) != null && a.length ? Qn.alert_entities : [...t(["moisture", "smoke", "gas"]).map((o) => ({ entity: o, severity: "alert" })), ...t(Is).map((o) => ({ entity: o, severity: "warning" }))]).filter((o) => M[o.entity]).map((o) => ({ ...o, on: ["on", "open", "unlocked", "triggered", "problem"].includes(M[o.entity].state) }));
  }
  function Xu() {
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
    const o = rl().sumOrder || [], s = (c) => c.type === "summary" && o.includes(c.key) ? o.indexOf(c.key) : o.length;
    return o.length ? a.map((c, d) => [c, d]).sort((c, d) => s(c[0]) - s(d[0]) || c[1] - d[1]).map(([c]) => c) : a;
  }
  function Ju() {
    var B;
    const t = ((B = i()) == null ? void 0 : B.entities) || {}, e = (L) => $t(L).device_class, a = Object.keys(M).filter((L) => L.startsWith("sensor.") && e(L) === "battery" || L.startsWith("binary_sensor.") && ["battery", "problem"].includes(e(L))), o = Gt.rooms.flatMap((L) => L.plants.map((J) => J.id));
    if (!a.length && !o.length) return null;
    const s = (L) => {
      var R;
      const J = (R = t[L]) == null ? void 0 : R.device_id;
      return !!J && Object.keys(M).some((q) => {
        var ot;
        return q.startsWith("binary_sensor.") && ((ot = t[q]) == null ? void 0 : ot.device_id) === J && e(q) === "battery_charging" && M[q].state === "on";
      });
    }, c = (L) => L.startsWith("vacuum.") ? $t(L).battery_level <= 20 && M[L].state !== "docked" : L.startsWith("binary_sensor.") ? e(L) === "battery" && M[L].state === "on" : parseFloat(M[L].state) <= 20 && !s(L), d = [...a, ...Gt.vacuums].filter((L) => M[L] && c(L)), f = [...a.filter((L) => e(L) === "problem" && M[L].state === "on"), ...o.filter((L) => {
      var J;
      return ((J = M[L]) == null ? void 0 : J.state) === "problem";
    })], h = a.filter((L) => M[L].state === "unavailable"), y = [.../* @__PURE__ */ new Set([...d, ...f, ...h])], _ = (L) => {
      const J = parseFloat(M[L].state);
      return e(L) === "battery" && Number.isFinite(J) ? J : 101;
    }, k = [...o, ...Gt.vacuums, ...[...a].sort((L, J) => _(L) - _(J))].filter((L) => M[L] && !y.includes(L)), C = /* @__PURE__ */ new Map();
    k.forEach((L) => {
      var R;
      const J = ((R = Gt.areaOf) == null ? void 0 : R.call(Gt, L)) || "";
      C.set(J, [...C.get(J) || [], L]);
    });
    const A = (L) => {
      const J = Gt.rooms.findIndex((R) => R.id === L);
      return L === "" ? 1 / 0 : J < 0 ? Gt.rooms.length : J;
    }, I = [...C.keys()].sort((L, J) => A(L) - A(J)), W = (L) => {
      var J, R, q, ot;
      return ((J = Gt.rooms.find((Bt) => Bt.id === L)) == null ? void 0 : J.name) || ((ot = (q = (R = i()) == null ? void 0 : R.areas) == null ? void 0 : q[L]) == null ? void 0 : ot.name) || L;
    };
    return {
      value: [d.length && En(d.length, "low battery", "low batteries"), f.length && En(f.length, "problem", "problems"), h.length && En(h.length, "unavailable device", "unavailable devices")].filter(Boolean).join(", ") || "All good",
      plain: !0,
      groups: [{ name: "Needs attention", ids: y, alert: !0 }, ...I.map((L) => ({ name: L ? W(L) : I.length > 1 ? "Other devices" : "Devices", ids: C.get(L) }))].filter((L) => L.ids.length)
    };
  }
  const rl = () => w ? _t.home || {} : _t, nl = (t) => Zh.includes(t) ? (rl().shownSums || []).includes(t) : !(rl().hiddenSums || []).includes(t);
  function Qu(t, e, a) {
    const o = t.flatMap((C) => a(C, /^cover\./)), s = o.filter((C) => {
      var A;
      return ["open", "opening"].includes((A = M[C]) == null ? void 0 : A.state);
    }).length, c = Object.keys(M).filter((C) => C.startsWith("person.")), d = c.filter((C) => {
      var A;
      return ((A = M[C]) == null ? void 0 : A.state) === "home";
    }).length, f = Gt.security.openings.filter((C) => M[C]), h = f.filter((C) => M[C].state === "on").length, y = Object.keys(M).filter((C) => C.startsWith("binary_sensor.") && $t(C).device_class === "moisture"), _ = y.filter((C) => M[C].state === "on").length, k = Gt.vacuums.filter((C) => M[C]);
    return {
      covers: o.length && { value: s ? s + " open" : "All closed", groups: e((C) => a(C, /^cover\./)) },
      people: c.length && { value: d ? d + " home" : "Nobody home", groups: [{ name: "People", ids: c }] },
      openings: f.length && { value: h ? h + " open" : "All closed", groups: [{ name: "Doors and windows", ids: f }] },
      leaks: y.length && { value: _ ? En(_, "leak", "leaks") : "All dry", groups: [{ name: "Leak sensors", ids: y }] },
      vacuum: k.length && { value: zt(M[k[0]].state), groups: [{ name: "Vacuum", ids: k }] }
    };
  }
  function ls(t = !1) {
    var jt;
    const e = Gt.rooms, a = Gt.security, o = (gt, St) => gt.actions.filter((Zt) => St.test(Zt)), s = (gt) => e.map((St) => ({ name: St.name, ids: gt(St) })).filter((St) => St.ids.length), c = e.flatMap((gt) => gt.lights), d = c.filter((gt) => {
      var St;
      return ((St = M[gt]) == null ? void 0 : St.state) === "on";
    }).length, f = e.map((gt) => gt.readings.find((St) => $t(St).device_class === "temperature")).filter(Boolean).map((gt) => Number(M[gt].state)).filter(Number.isFinite), [h, y] = [ze(Math.min(...f)), ze(Math.max(...f))], _ = e.flatMap((gt) => o(gt, /^media_player\./)), k = _.filter((gt) => {
      var St;
      return ((St = M[gt]) == null ? void 0 : St.state) === "playing";
    }).length, C = Ku(), A = C.filter((gt) => gt.severity === "warning" && gt.on).length, I = a.locks.filter((gt) => {
      var St;
      return ["unlocked", "jammed", "open"].includes((St = M[gt]) == null ? void 0 : St.state);
    }).length, W = a.alarms.filter((gt) => {
      var St;
      return ((St = M[gt]) == null ? void 0 : St.state) === "disarmed";
    }).length, B = A ? En(A, "warning", "warnings") : null, L = I ? I + " unlocked" : W ? W + " disarmed" : B ? null : "All secure", J = Ju(), R = e.flatMap((gt) => gt.solar), q = R.find((gt) => gt.endsWith("_power")), ot = {
      light: c.length && { value: d ? d + " on" : "All off", groups: s((gt) => gt.lights) },
      climate: f.length && { value: h === y ? h + "°" : h + " - " + y + "°", groups: s((gt) => [...gt.readings.filter((St) => ["temperature", "humidity"].includes($t(St).device_class)), ...o(gt, /^(climate|humidifier)\./)]) },
      security: (a.alarms.length || a.locks.length) && { value: [B, L].filter(Boolean).join(", "), groups: [{ name: "Alarm and locks", ids: [...a.alarms, ...a.locks] }, { name: "Doors and windows", ids: a.openings }].filter((gt) => gt.ids.length) },
      media_players: _.length && { value: k ? k + " playing" : "No media playing", groups: s((gt) => o(gt, /^media_player\./)) },
      maintenance: J,
      energy: Gt.grid && { value: kn(Number(((jt = M[q]) == null ? void 0 : jt.state) || 0) * 1e3 + Number(M[Gt.grid].state)) + " now", groups: [{ name: "Energy", ids: [...R, Gt.grid] }] },
      ...Qu(e, s, o)
    }, Bt = [], Dt = C.filter((gt) => gt.severity !== "warning" && gt.on);
    return Dt.length && Bt.push({ key: "alerts", name: "Alerts", icon: "mdi:alarm-plus", colour: "#f44336", value: En(Dt.length, "active alert", "active alerts"), groups: [{ name: "Active", ids: Dt.map((gt) => gt.entity) }] }), Xu().forEach((gt) => {
      gt.type !== "summary" ? Bt.push({ key: "path:" + gt.path, name: gt.label || gt.path, icon: gt.icon || "mdi:link-variant", colour: "", value: "" }) : !gt.hidden && ot[gt.key] && (t || nl(gt.key)) && Bt.push({ key: gt.key, ...Oi[gt.key], ...ot[gt.key] });
    }), Bt;
  }
  const tf = (t) => '<div class="activityRow tap tfSum" role="button" tabindex="0" data-summary="' + F(t.key) + '" data-k="sum:' + F(t.key) + '" aria-label="' + F(t.name + (t.value ? ", " + t.value : "")) + '"' + (t.key === "alerts" ? ' style="--sum:' + t.colour + ';--sum-ink:#ffffff"' : t.key === "climate" ? ' style="' + Qs() + '"' : t.colour && Fr(t.colour) ? ' style="' + Fr(t.colour).slice(1) + '"' : "") + ">" + (t.key === "climate" ? tl : "") + '<div class="tfIcon" aria-hidden="true"' + ke(t.id || "", t.icon, t.name) + '></div><div><div class="activityRowName">' + F(t.name) + "</div>" + (t.value ? '<div class="activityRowMeta">' + F(t.value) + "</div>" : "") + "</div></div>";
  function ad(t) {
    const e = la();
    _t = { ..._t, favourites: e.includes(t) ? e.filter((a) => a !== t) : [...e, t], favHidden: (_t.favHidden || []).filter((a) => a !== t) }, Wa(), Ne();
  }
  function od(t) {
    document.querySelector("home-assistant") && (window.history.pushState(null, "", t), window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: !1 } })));
  }
  function rd(t, e) {
    if (t.startsWith("path:")) {
      od(t.slice(5));
      return;
    }
    Ss("summary:" + t, e);
  }
  async function ef() {
    const t = (d) => Promise.resolve().then(() => Y(d)).catch(() => null), [e, a, o, s] = await Promise.all([
      t({ type: "frontend/get_user_data", key: Ic }),
      t({ type: "frontend/get_system_data", key: "home" }),
      t({ type: "frontend/get_system_data", key: "security" }),
      t({ type: "usage_prediction/common_control" })
    ]), c = (e == null ? void 0 : e.value) || {};
    _t = { favourites: c.favourites ?? null, sources: c.sources, hiddenSums: c.hiddenSums, shownSums: c.shownSums, home: c.home, dash: c.dash, named: c.named, favHidden: c.favHidden, suggest: c.suggest, favSeeded: c.favSeeded, favsTitle: c.favsTitle, areaOrder: c.areaOrder }, Rr = (a == null ? void 0 : a.value) || {}, Qn = (o == null ? void 0 : o.value) || {}, $i = Array.isArray(s == null ? void 0 : s.entities) ? s.entities : [], vn = null, Object.keys(M).length && Ne(), af(), Qc = !0, ed();
  }
  const nd = "HomeCore";
  async function af() {
    var o, s, c;
    const t = location.pathname.split("/")[1], e = _t.named || [];
    if (!((s = (o = i()) == null ? void 0 : o.user) != null && s.is_admin) || !t || e.includes(t)) return;
    const a = () => {
      _t = { ..._t, named: [...e, t] }, Wa();
    };
    try {
      const d = (c = await Y({ type: "lovelace/dashboards/list" })) == null ? void 0 : c.find((y) => y.url_path === t);
      if (!d || d.mode === "yaml") return;
      if (d.title === nd) {
        a();
        return;
      }
      const f = await Y({ type: "lovelace/config", url_path: t }), h = ((f == null ? void 0 : f.views) || []).flatMap((y) => [...y.cards || [], ...(y.sections || []).flatMap((_) => _.cards || [])]);
      if (!h.length || !h.every((y) => (y == null ? void 0 : y.type) === "custom:homecore-card" && !y.page)) return;
      await Y({ type: "lovelace/dashboards/update", dashboard_id: d.id, title: nd }), a();
    } catch {
    }
  }
  let bi = null, il = 0, sl = !1;
  const id = (t) => {
    const e = t.split(".")[0], a = $t(t).device_class;
    return pb.includes(e) && (e !== "binary_sensor" || Is.includes(a) || !!ou[a]);
  }, ll = (t) => t.startsWith("binary_sensor.") ? ou[$t(t).device_class] : null;
  async function of() {
    var t;
    if (!(sl || Date.now() - il < 30 * 1e3)) {
      sl = !0, il = Date.now();
      try {
        const e = Object.keys(((t = i()) == null ? void 0 : t.states) || {}).filter(id), a = e.length ? await Y({ type: "logbook/get_events", start_time: new Date(Date.now() - 24 * 3600 * 1e3).toISOString(), end_time: (/* @__PURE__ */ new Date()).toISOString(), entity_ids: e }) : null;
        bi = Array.isArray(a) ? a.filter((o) => o.entity_id && o.state != null && o.when) : null;
      } catch {
        bi = null;
      }
      sl = !1, Ne();
    }
  }
  function rf() {
    const t = /* @__PURE__ */ new Map(), e = /* @__PURE__ */ new Map(), a = (s) => {
      if (!M[s.entity_id] || !id(s.entity_id) || !pl(s.entity_id) || ["unavailable", "unknown"].includes(s.state)) return;
      if (ll(s.entity_id)) {
        const d = e.get(s.entity_id);
        s.state === "on" ? (!d || s.when > d.when + 1) && e.set(s.entity_id, { ...s, alarm: !0, cleared: null }) : d && !d.cleared && s.when > d.when && (d.cleared = s.when);
        return;
      }
      const c = t.get(s.entity_id);
      (!c || s.when > c.when + 1) && t.set(s.entity_id, s);
    };
    [...bi || []].sort((s, c) => s.when - c.when).forEach(a);
    const o = bi ? il / 1e3 - 5 : 0;
    return Object.keys(M).forEach((s) => {
      var f;
      const c = M[s], d = c.last_changed ? Date.parse(c.last_changed) / 1e3 : 0;
      d > o && a({ entity_id: s, state: c.state, when: d, context_user_id: (f = c.context) == null ? void 0 : f.user_id });
    }), [...t.values(), ...e.values()].sort((s, c) => c.when - s.when).slice(0, ub);
  }
  function nf(t) {
    var o;
    const e = t.context_user_id && Object.keys(M).find((s) => s.startsWith("person.") && $t(s).user_id === t.context_user_id);
    if (e) return wt(e);
    const a = (o = i()) == null ? void 0 : o.user;
    return a && t.context_user_id === a.id ? a.name : ["automation", "script"].includes(t.context_domain) || t.context_event_type === "automation_triggered" ? t.context_name || "Home Assistant" : "";
  }
  function sf(t) {
    const e = t.entity_id.split(".")[0], a = String(t.state);
    return e === "lock" ? { locked: "locked", unlocked: "unlocked", open: "opened", jammed: "jammed", locking: "locking", unlocking: "unlocking" }[a] || zt(a).toLowerCase() : e === "cover" || e === "valve" ? { open: "opened", closed: "closed", opening: "opening", closing: "closing" }[a] || zt(a).toLowerCase() : e === "binary_sensor" ? a === "on" ? "opened" : "closed" : e === "climate" ? a === "off" ? "turned off" : "set to " + zt(a).toLowerCase() : e === "media_player" ? { playing: "started playing", paused: "paused", idle: "stopped", off: "turned off", standby: "turned off", on: "turned on" }[a] || zt(a).toLowerCase() : e === "alarm_control_panel" ? (au[a] || zt(a)).toLowerCase() : e === "vacuum" ? { cleaning: "started cleaning", docked: "docked", returning: "went home", paused: "paused", idle: "stopped" }[a] || zt(a).toLowerCase() : a === "on" ? "turned on" : a === "off" ? "turned off" : zt(a).toLowerCase();
  }
  function lf(t) {
    const e = t.entity_id, a = t.alarm && ll(e), o = wt(e) + " " + (a ? a[0] : sf(t)), s = a ? ka(t.when * 1e3) + (t.cleared ? " · " + a[1] + " since " + ka(t.cleared * 1e3) : "") : [nf(t), ka(t.when * 1e3)].filter(Boolean).join(" · ");
    return '<div class="activityRow' + (a ? " alert" : "") + '"><div class="tfIcon' + (a ? " alert" : "") + '" aria-hidden="true"' + ke(e, za(e)) + '></div><button class="tfName" type="button" data-more="' + F(e) + '" data-at="' + Math.round(t.when * 1e3) + '" aria-label="' + F(o + ", " + s + ". More info") + '"><span class="activityRowName">' + F(o) + '</span><span class="activityRowMeta">' + F(s) + "</span></button></div>";
  }
  let po = null, sd = 0;
  const cf = [["electricity", "Electricity", 4.3, "kWh"], ["solar", "Solar", 2.3, "kWh"], ["gas", "Gas", 0.21, "m³"], ["water", "Water", 0.2, "m³"]];
  async function ld() {
    var e;
    if (Date.now() - sd < 5 * 60 * 1e3) return;
    sd = Date.now();
    const t = [];
    try {
      const a = ((e = await Y({ type: "energy/get_prefs" })) == null ? void 0 : e.energy_sources) || [], o = (s) => a.filter((c) => c.type === s).flatMap((c) => s === "grid" ? (c.flow_from || []).map((d) => d.stat_energy_from) : [c.stat_energy_from]).filter(Boolean);
      for (const [s, c, d] of [["electricity", "Electricity", o("grid")], ["solar", "Solar", o("solar")], ["gas", "Gas", o("gas")], ["water", "Water", o("water")]]) {
        if (!d.length) continue;
        const f = await Promise.all(d.map((h) => Promise.resolve(Y({ type: "recorder/statistic_during_period", statistic_id: h, calendar: { period: "day" }, types: ["change"] })).then((y) => Number(y == null ? void 0 : y.change) || 0, () => 0)));
        t.push({ key: s, name: c, id: d[0], ids: d, value: f.reduce((h, y) => h + y, 0), unit: $t(d[0]).unit_of_measurement || (s === "gas" || s === "water" ? "m³" : "kWh") });
      }
    } catch {
    }
    po = t, Ne();
  }
  let Pn = null, cd = [];
  function cl() {
    var c;
    const t = cd = po != null && po.length ? po : cf.map(([d, f, h, y]) => {
      if (d === "solar") {
        const k = Object.keys(M).find((C) => C.endsWith("_solar_today") && !C.includes("made_up_energy"));
        k && Number.isFinite(Number(M[k].state)) && (h = Number(M[k].state));
      }
      const _ = "sensor.made_up_energy_" + d;
      return M[_] = { entity_id: _, state: String(h), last_changed: (/* @__PURE__ */ new Date()).toISOString(), attributes: { friendly_name: f + " today", unit_of_measurement: y, state_class: "total_increasing" } }, { key: d, name: f, id: _, value: h, unit: y };
    });
    Pr.clear(), t.some((d) => d.id === Pn) || (Pn = t[0].id);
    const e = t.map((d) => {
      const f = Number(d.value).toLocaleString(void 0, { maximumFractionDigits: d.value < 10 ? 2 : 1 }) + " " + d.unit, h = fb[d.key], y = d.id === Pn;
      return Pr.set(d.id, { name: d.name, text: f, icon: h }), '<div class="activityRow tap' + (y ? " picked" : "") + '" role="button" tabindex="0" data-energy-pick="' + F(d.id) + '" aria-pressed="' + y + '" aria-label="' + F(d.name + ", " + f) + '. Show its day in the graph"><div class="tfIcon" aria-hidden="true"' + ke("", h, d.name) + '></div><div><div class="activityRowName">' + F(d.name) + '</div><div class="activityRowMeta">' + F(f) + "</div></div></div>";
    }), a = t.find((d) => d.id === Pn), o = (((c = de().opts.energy) == null ? void 0 : c.graph) || "above") === "below", s = '<div class="tfCardGraph tfDashGraph"><svg class="tfGraph" data-graph="' + F(a.id) + '" role="img" aria-label="' + F(a.name) + ', last 24 hours"></svg></div>';
    return ur("dash:energy", 0, "Energy today", e, s, ls().some((d) => d.key === "energy") ? "summary:energy" : null, "tfDashCard tfDash-energy" + (o ? "" : " graphAbove"));
  }
  function dd(t) {
    const e = O.querySelector(".tfDash-energy"), a = e == null ? void 0 : e.querySelector(".tfDashGraph svg");
    !a || t === Pn || (Pn = t, e.querySelectorAll("[data-energy-pick]").forEach((o) => {
      const s = o.dataset.energyPick === t;
      o.classList.toggle("picked", s), o.setAttribute("aria-pressed", String(s));
    }), a.dataset.graph = t, a.dataset.drawn = "", Ba.set("dash:energy", cl()), tp(!0));
  }
  const pd = {
    electricity: [15, 12, 10, 10, 10, 12, 25, 45, 40, 30, 25, 30, 35, 30, 25, 25, 35, 60, 80, 70, 55, 45, 30, 20],
    gas: [2, 2, 2, 2, 3, 8, 18, 20, 12, 6, 4, 4, 4, 4, 4, 5, 8, 14, 16, 14, 10, 6, 3, 2],
    water: [0, 0, 0, 0, 0, 2, 12, 18, 8, 4, 3, 4, 6, 3, 2, 3, 4, 6, 10, 8, 5, 5, 3, 1]
  }, hd = /* @__PURE__ */ new Map();
  async function df(t) {
    const e = /* @__PURE__ */ new Date(), a = new Date(e).setHours(0, 0, 0, 0), o = e.getHours(), s = e.getMinutes() / 60, c = Array.from({ length: 24 }, (f, h) => h <= o ? 0 : null);
    if (!t.ids) {
      const f = pd[t.key] || pd.electricity, h = f.map((_, k) => k < o ? _ : k === o ? _ * s : 0), y = h.reduce((_, k) => _ + k, 0) || 1;
      return c.map((_, k) => _ == null ? null : t.value * h[k] / y);
    }
    const d = hd.get(t.id);
    if (d && d.day === a && Date.now() - d.at < 5 * 60 * 1e3) return d.hours;
    try {
      const f = await Y({ type: "recorder/statistics_during_period", start_time: new Date(a).toISOString(), end_time: e.toISOString(), statistic_ids: t.ids, period: "hour", types: ["change"] });
      t.ids.forEach((_) => ((f == null ? void 0 : f[_]) || []).forEach((k) => {
        const C = typeof k.start == "number" ? k.start : Date.parse(k.start), A = new Date(C).getHours();
        C >= a && A < o && (c[A] += Number(k.change) || 0);
      }));
      const h = new Date(e).setMinutes(0, 0, 0), y = await Promise.all(t.ids.map((_) => Promise.resolve(Y({ type: "recorder/statistic_during_period", statistic_id: _, fixed_period: { start_time: new Date(h).toISOString(), end_time: e.toISOString() }, types: ["change"] })).then((k) => Number(k == null ? void 0 : k.change) || 0, () => 0)));
      c[o] = y.reduce((_, k) => _ + k, 0);
    } catch {
    }
    return hd.set(t.id, { at: Date.now(), day: a, hours: c }), c;
  }
  async function pf(t, e) {
    const a = await df(e);
    if (!t.isConnected) return;
    const o = Math.max(120, t.clientWidth || 260), s = Math.max(60, t.clientHeight || 130), c = 18, d = s - 18, f = o / 24, h = f * 0.72, y = (/* @__PURE__ */ new Date()).getHours(), _ = a.map((B) => B ?? 0), k = Math.max(0, ..._), C = (B) => d - (k > 0 ? B / k * (d - c) : 0), A = (B) => B.toLocaleString(void 0, { maximumFractionDigits: B < 10 ? 2 : 1 }) + " " + e.unit, I = (B) => String(B).padStart(2, "0") + ":00", W = k > 0 ? _.indexOf(k) : -1;
    t.setAttribute("viewBox", "0 0 " + o + " " + s), t.setAttribute("aria-label", e.name + " today by the hour: " + A(e.value) + (W >= 0 ? ", most " + A(k) + " at " + I(W) : "")), t.innerHTML = [c, (c + d) / 2, d].map((B) => '<line x1="0" x2="' + o + '" y1="' + B + '" y2="' + B + '" stroke="var(--line)" stroke-width="1"/>').join("") + a.map((B, L) => B > 0 ? '<rect x="' + (L * f + (f - h) / 2).toFixed(1) + '" y="' + C(B).toFixed(1) + '" width="' + h.toFixed(1) + '" height="' + (d - C(B)).toFixed(1) + '" rx="2" fill="' + (L === y ? "var(--primary)" : "var(--text)") + '"' + (L === y ? "" : ' fill-opacity=".5"') + "/>" : "").join("") + [0, 6, 12, 18].map((B) => '<text x="' + (B * f).toFixed(1) + '" y="' + (s - 3) + '">' + String(B).padStart(2, "0") + "</text>").join("") + (W >= 0 ? '<text x="0" y="11">Most: ' + F(A(k)) + " at " + I(W) + "</text>" : "");
  }
  function hf(t) {
    var e;
    (e = window.matchMedia) != null && e.call(window, "(prefers-reduced-motion: reduce)").matches || t.querySelectorAll("rect").forEach((a, o) => a.animate([{ transform: "scaleY(0)" }, { transform: "scaleY(1)" }], { duration: 500, delay: o * 18, easing: "cubic-bezier(.2,.7,.3,1)", fill: "backwards" }));
  }
  function ud(t) {
    var o;
    if ((o = window.matchMedia) != null && o.call(window, "(prefers-reduced-motion: reduce)").matches) return;
    const [e, a] = t.querySelectorAll("path");
    Su(t, a, [e].filter(Boolean));
  }
  let cs = null, dl = 0;
  const pl = (t) => !t.startsWith("light.") || mb.includes((Se.get(t) || "").toLowerCase()), hl = () => Math.max(2, yr((O == null ? void 0 : O.clientWidth) || 0).n), fd = (t) => {
    const e = Rt(t);
    return e.sections.map((a, o) => a && (e.parts || [])[o]).filter(Boolean);
  }, uf = (t) => fd(t).slice(0, Zr(t) - 1);
  function md(t) {
    const e = de().tiles;
    if (e) return e.filter((o) => M[o] || vr(o));
    if (!cs) {
      const o = (s) => {
        var c;
        return (((c = M[s]) == null ? void 0 : c.state) === "on" ? 1e6 : 0) + (Hr[s] || 0);
      };
      cs = {
        lights: Gt.rooms.flatMap((s) => s.lights).filter((s) => {
          var c;
          return pl(s) && ((c = M[s]) == null ? void 0 : c.state) !== "unavailable";
        }).sort((s, c) => o(c) - o(s) || wt(s).localeCompare(wt(c))),
        climates: Gt.rooms.flatMap((s) => s.actions.filter((c) => c.startsWith("climate.")))
      };
    }
    const a = cs.climates.filter((o) => M[o]).slice(0, t > 3 ? 2 : 1);
    return [...cs.lights.filter((o) => M[o]).slice(0, Math.max(0, t - a.length)), ...a];
  }
  const ul = () => {
    var t;
    return ((t = _t.home) == null ? void 0 : t.welcome) ?? !0;
  }, ff = () => {
    var e, a;
    const t = (e = i()) == null ? void 0 : e.user;
    return (t == null ? void 0 : t.name) || ((a = Object.values(M).find((o) => {
      var s;
      return o.entity_id.startsWith("person.") && (t == null ? void 0 : t.id) && ((s = o.attributes) == null ? void 0 : s.user_id) === t.id;
    })) == null ? void 0 : a.attributes.friendly_name) || "";
  }, gd = () => {
    var a, o;
    const t = /* @__PURE__ */ new Date(), e = ((o = (a = i()) == null ? void 0 : a.locale) == null ? void 0 : o.language) || void 0;
    return t.toLocaleTimeString(e, { hour: "2-digit", minute: "2-digit" }) + "  " + t.toLocaleDateString(e, { weekday: "long", day: "numeric", month: "long" });
  };
  setInterval(() => {
    O == null || O.querySelectorAll("[data-wx-clock]").forEach((t) => {
      const e = gd();
      t.textContent !== e && (t.textContent = e);
    });
  }, 1e4);
  const mf = {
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
  function gf() {
    var d, f;
    const t = gi(), e = t && M[t];
    if (!e) return "";
    const a = (d = e.attributes) == null ? void 0 : d.temperature, o = ((f = e.attributes) == null ? void 0 : f.temperature_unit) || "", s = bu(e.state, !1, e.state === "clear-night", "homewx");
    return '<span class="hcHomeWx"><button class="hcHomeWxIcon" type="button" data-hc-home-wx aria-label="Open the Weather page" title="Weather"><span class="wbWx ' + ("wb" + s.k[0].toUpperCase() + s.k.slice(1) + (s.night ? " wbNight" : "")) + '" aria-hidden="true">' + s.svg + '</span></button><span class="hcHomeWxWords">' + F(mf[e.state] || e.state) + "</span>" + (a != null ? '<span class="hcHomeWxTemp">' + F(Math.round(a) + o) + "</span>" : "") + "</span>";
  }
  function bd() {
    const t = O == null ? void 0 : O.querySelector(".tfDashTitle"), e = O == null ? void 0 : O.querySelector(".tfDashBarRow > *");
    if (!w || !t || !e) return;
    t.style.setProperty("--sums-end", Math.max(0, Math.round(t.getBoundingClientRect().right - e.getBoundingClientRect().right)) + "px");
    const a = t.querySelector(".hcHomeClock");
    a && t.style.setProperty("--wx-above", Math.round(t.getBoundingClientRect().bottom - a.getBoundingClientRect().top + 8) + "px");
  }
  const bf = () => {
    const t = (/* @__PURE__ */ new Date()).getHours(), e = ff();
    return (t >= 5 && t < 12 ? "Good morning" : t >= 12 && t < 18 ? "Good afternoon" : "Good evening") + (e ? ", " + e : "");
  }, vd = (t, e, a, o) => (s) => '<section class="card tfCard tfDashCard ' + t + '" data-tf data-k="' + e + '" aria-label="' + a + '">' + (o ? '<div class="activityHeader">' + (e === "favs" ? '<button class="activityTitle tfTitleBtn" type="button" data-more="favourites" aria-label="Favourites. More info">' + a + "</button>" : '<div class="activityTitle">' + a + "</div>") + "</div>" : "") + '<div class="activityRows">' + s + "</div></section>";
  function vf(t, e) {
    var d, f;
    t.dash = !0;
    const a = F(((f = (d = i()) == null ? void 0 : d.config) == null ? void 0 : f.location_name) || "Home");
    t.push({ key: "dash:title", html: '<h1 class="settingsTitle tfDashTitle" data-tf data-k="dash:title">' + ((w ? ul() : de().welcome) ? '<span class="tfGreeting">' + F(bf()) + "</span>" : "") + (w ? '<span class="hcTitleLine"><span>' + a + '</span><span class="hcHomeClock" data-wx-clock>' + F(gd()) + "</span></span>" + gf() : a) + "</h1>" }), e.length && t.push({ key: "sums", wrap: (h) => '<div class="tfDashBarRow" data-tf data-k="sums">' + vd("tfDash-bar", "sums-bar", "Summaries", !1)(h).replace(" data-tf", "") + "</div>", tiles: e.map((h) => ({ key: "sum:" + h.key, html: tf(h) })) }), !w && _a().length && t.push({ key: "areas", html: Yr(0) });
    const o = Yu();
    if (o.length && t.push({ key: "favs", wrap: vd("tfDash-favs", "favs", "Favourites", ps()), tiles: o.map((h) => ({ key: "fav:" + h, html: ol(h, { area: !0 }) })) }), w)
      return ld(), Bd() && t.push({ key: "dash:energy", html: cl() }), dl = hl(), md(0).forEach((h) => t.push({
        key: "dash:tile:" + h,
        wrap: (y) => '<div class="tfDashTiles" data-tf data-k="dash:tile:' + F(h) + '">' + y + "</div>",
        tiles: [{ key: h, html: aa(vr(h), h) }]
      })), t;
    const s = rf();
    t.push({ key: "dash:act", html: ur("dash:act", 0, "Activity", s.length ? s.map(lf) : ['<p class="tfDashNone">Nothing has changed in the last day.</p>'], "", null, "tfDashCard tfDash-act") }), t.push({ key: "dash:energy", html: cl() });
    const c = hl();
    return dl = c, md(c >= 3 ? c : c * 2).forEach((h) => t.push({
      key: "dash:tile:" + h,
      wrap: (y) => '<div class="tfDashTiles" data-tf data-k="dash:tile:' + F(h) + '">' + y + "</div>",
      tiles: [{ key: h, html: br(h) ? aa(vr(h), h) : Tn(h, !1, uf(h)) }]
    })), of(), ld(), t;
  }
  const vi = 252, ge = 16, wf = 200, yf = Math.round(vi * 1.25), xf = 56, Ua = xf + ge, kf = 3, wd = {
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
  }, Mf = ["wx", "favs", "act", "energy", "avg"], yd = ["XS", "S", "M", "L", "XL"], xd = yd.length, Sf = ["Narrow", "Wide", "Really wide"], _f = { wx: 5, areas: 5, favs: 5, act: 5, energy: 4, avg: 4, aq: 4, pollen: 4, radar: 4, hourly: 4, sun: 4, moon: 4, uv: 4, humidity: 4, pressure: 4, wind: 4, visibility: 4 }, kd = (t) => !t.includes(".") || !M[t] || t.startsWith("light.") && P(t) ? xd : Math.min(xd, fd(t).length + 1), Zr = (t) => {
    const e = de().opts[t] || {}, a = kd(t), o = Number(e.h) || (e.tall ? 5 : _f[t] || Md);
    return Math.max(1, Math.min(a, o));
  }, Md = 2, Cf = 90, Sd = 56, Ya = (t) => {
    var e;
    return wd[t] || (t.startsWith("room:") ? ((e = sa.find((a) => "room:" + a.id === t)) == null ? void 0 : e.name) || "Area" : wt(t));
  }, Af = 128;
  let Ca = !1, ne = null, ma = null, fl = !1, Kr = /* @__PURE__ */ new Map(), ds = 0, wr = 0;
  const jo = ["title", "sums"], yr = (t) => {
    const e = Math.max(1, Math.floor((t + ge) / (wf + ge)));
    return { n: e, w: Math.max(1, Math.min(yf, Math.floor((t - (e - 1) * ge) / e))) };
  }, ml = () => te(sa), Lf = () => {
    var e;
    const t = new Set(((e = _t.home) == null ? void 0 : e.areasOff) || []);
    return ml().filter((a) => !t.has(a.id)).map((a) => "room:" + a.id);
  };
  function Tf() {
    const t = Lf();
    return {
      cells: {},
      spans: { favs: 2 },
      hidden: Object.keys(wd).filter((e) => {
        var a, o;
        return !["title", ...((a = _t.home) == null ? void 0 : a.sums) === !1 ? [] : ["sums"], ...((o = _t.home) == null ? void 0 : o.favs) === !1 ? [] : ["favs"], ...Rf() ? ["wx"] : [], ...Bd() ? ["energy"] : []].includes(e);
      }),
      opts: { favs: { h: 5 }, ...Object.fromEntries(t.map((e) => [e, { h: 5 }])) },
      tiles: t,
      known: lr,
      areasOff: []
    };
  }
  const de = () => w ? Tf() : gl(), gl = () => {
    let t = { cells: {}, spans: {}, hidden: [], opts: {}, ..._t.dash || {} };
    t.sumsOff && (t = { ...t, hidden: [...t.hidden, "sums"] });
    const e = lr.filter((a) => !(t.known || []).includes(a) && !t.hidden.includes(a));
    return e.length ? { ...t, hidden: [...t.hidden, ...e] } : t;
  };
  function Xr(t) {
    w || (_t = { ..._t, dash: { ...t, known: lr } }, Wa());
  }
  function Jr() {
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
      ...lr.map((e) => [e, ko[e], Zs[e] || 1]),
      ...[...O.querySelectorAll(".tfDashTiles > [data-k]")].map((e) => [e.dataset.k, e, 1, !0])
    ].filter(([, e]) => e == null ? void 0 : e.isConnected).map(([e, a, o, s = !1]) => ({ key: e, el: a, span: o, tile: s }));
  }
  const _d = (t, e, a) => {
    var o;
    if (t.span === "full") return e;
    if (t.span === "areas") {
      const s = 2 * a + ge;
      t.el.style.setProperty("--area-open", s + "px");
      const c = Math.ceil((s + Math.max(0, _a().length - 1) * (Af + ge) + ge) / (a + ge));
      return Math.max(Math.min(e, 2), Math.min(c, e - (((o = de().cells.areas) == null ? void 0 : o.col) || 0)));
    }
    return Math.min(e, de().spans[t.key] ?? t.span);
  }, Cd = (t) => Zr(t.key), Ad = window.matchMedia("(max-width: 620px)"), Df = (t) => {
    const e = (t - 32 - 56) / 8, a = Math.ceil(_a().length / 8);
    return Math.max(1, Math.ceil((t * 982 / 1325 + 14 + a * e + (a - 1) * 8 + ge) / Ua));
  };
  function Ld(t, e, a = null) {
    const o = de().cells, s = t.every((f) => !o[f.key] || o[f.key].col + f.cols <= e), c = (f) => o[f.key] || { row: 1e9, col: 0 };
    return (() => {
      const f = /* @__PURE__ */ new Set(), h = /* @__PURE__ */ new Map(), y = (W, B, L, J) => {
        for (let R = B; R < B + J; R++) for (let q = W; q < W + L; q++) if (f.has(q + "," + R)) return !1;
        return !0;
      }, _ = (W, B, L) => {
        for (let J = L; J < L + W.rows; J++) for (let R = B; R < B + W.cols; R++) f.add(R + "," + J);
        h.set(W.key, { col: B, row: L, cols: W.cols, rows: W.rows });
      }, k = (W, B, L) => {
        for (B = Math.max(0, Math.min(e - W.cols, B)), L = Math.max(0, L); !y(B, L, W.cols, W.rows); ) L++;
        _(W, B, L);
      }, C = (W) => {
        for (let B = 0; ; B++) for (let L = 0; L <= e - W.cols; L++) if (y(L, B, W.cols, W.rows)) {
          _(W, L, B);
          return;
        }
      };
      a && k(a, ne.col, ne.row);
      const A = t.filter((W) => W !== a), I = (W, B) => c(W).row - c(B).row || c(W).col - c(B).col;
      return s ? (A.filter((W) => o[W.key]).sort(I).forEach((W) => k(W, o[W.key].col, o[W.key].row)), A.filter((W) => !o[W.key]).forEach(C), h) : ([...A].sort(I).forEach(C), h);
    })();
  }
  function Ef(t, e) {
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
  function bl() {
    const t = de(), e = new Set(t.hidden), a = Jr().filter((d) => !jo.includes(d.key));
    let o = Kr;
    if (!o.size) {
      const d = t.pegs || 4, f = a.filter((h) => !e.has(h.key));
      f.forEach((h) => {
        h.cols = _d(h, d, vi), h.rows = Cd(h) ?? Md;
      }), o = Ld(f, d);
    }
    const s = (d) => !e.has(d.key) && o.get(d.key) || { row: 1e9, col: 0 };
    a.sort((d, f) => s(d).row - s(f).row || s(d).col - s(f).col);
    const c = (t.phone || []).map((d) => a.find((f) => f.key === d && !e.has(d))).filter(Boolean);
    return [...c, ...a.filter((d) => !c.includes(d))];
  }
  const Bf = () => {
    const t = bl();
    t.forEach((e, a) => e.el.style.setProperty("--o", String(3 + a))), vl([...Jr().filter((e) => jo.includes(e.key)), ...t].map((e) => e.el));
  };
  function vl(t) {
    if (ne) return;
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
  const Rn = (t, e) => Xr({ ...t, cells: e, pegs: yr(O.clientWidth).n });
  function wl(t) {
    const e = O == null ? void 0 : O.querySelector('.tfAreas[data-k="areas"] .tfAreaGallery'), a = e == null ? void 0 : e.querySelector(".tfAreaPanel.active");
    if (!a || e.scrollWidth <= e.clientWidth) return;
    const o = e.getBoundingClientRect(), s = a.getBoundingClientRect(), c = s.right > o.right ? s.right - o.right : s.left < o.left ? s.left - o.left : 0;
    c && e.scrollBy({ left: c, behavior: t ? "smooth" : "auto" });
  }
  function Qe() {
    var J;
    if (requestAnimationFrame(() => wl(!1)), setTimeout(() => wl(!1), 360), !m || !O) return;
    const t = O.clientWidth, e = t < 2 * vi + ge, a = u.classList.contains("tfDash");
    w && (Ca = !1), u.classList.toggle("tfOverview", w);
    const { n: o, w: s } = e ? { n: 2, w: Math.floor((t - ge) / 2) } : yr(t);
    Pa.classList.add("tfPegs"), Pa.style.setProperty("--peg-n", o), Pa.style.setProperty("--peg-w", s + "px");
    const c = new Set(de().hidden);
    lr.forEach((R) => {
      var q;
      return (q = ko[R]) == null ? void 0 : q.classList.toggle("tfNotAdded", c.has(R) && !(ne != null && ne.fromTray && ne.key === R));
    }), Xi(), u.classList.toggle("tfBoard", a), u.classList.toggle("tfEditing", a && Ca && !e);
    const d = l("dashEditNav");
    !a && Lo && Fl(!1), d && w ? (d.hidden = !a, Lo || (d.classList.remove("active"), d.setAttribute("aria-pressed", "false"), d.setAttribute("aria-label", "Edit Home page"), d.title = "Edit", d.innerHTML = Ns)) : d && (d.hidden = !a || e, d.classList.toggle("active", Ca), d.setAttribute("aria-pressed", String(Ca)), d.setAttribute("aria-label", Ca ? "Done editing" : "Edit custom dashboard"), d.title = Ca ? "Done" : "Edit", d.innerHTML = Ca ? Qh : Ns);
    const f = a ? Jr() : [];
    if ((!a || !w) && O.querySelectorAll(":scope > :is(.hcFloor,.hcFloorBox)").forEach((R) => R.remove()), !a) {
      O.style.height = "", O.querySelectorAll(".tfBoardItem").forEach((R) => {
        R.classList.remove("tfBoardItem", "tfBoardHidden"), R.style.left = R.style.top = R.style.width = R.style.height = "";
      }), (J = O.querySelector(".tfDash-act > .activityRows")) == null || J.style.removeProperty("max-height"), Ml(!1), u.classList.contains("tfDash") && Bf(), Oe();
      return;
    }
    if (w) {
      Nf(f, t, e), bd(), requestAnimationFrame(bd);
      return;
    }
    O.style.setProperty("--peg-w", s + "px");
    const h = new Set(de().hidden), y = s + ge;
    ne != null && ne.fromTray && h.delete(ne.key), f.forEach((R) => R.el.classList.toggle("tfBoardHidden", h.has(R.key)));
    const _ = f.filter((R) => !h.has(R.key) && getComputedStyle(R.el).display !== "none");
    let k = 0;
    _.filter((R) => jo.includes(R.key)).forEach((R) => {
      R.el.classList.add("tfBoardItem"), Object.assign(R.el.style, { width: t + "px", height: "", left: "0px", top: k + "px" });
      const q = R.key === "sums" && R.el.querySelector(".tfDash-bar"), ot = q ? q.querySelectorAll(".activityRow").length : 0;
      q && (q.style.maxWidth = "none");
      for (let Bt = 1; q && Bt <= ot && (q.style.setProperty("--bar-cols", String(Math.ceil(ot / Bt))), !(q.offsetWidth <= t)); Bt++)
        ;
      q && (q.style.maxWidth = ""), k += R.el.offsetHeight + ge;
    }), wr = k;
    const C = _.filter((R) => !jo.includes(R.key));
    C.forEach((R) => {
      R.cols = _d(R, o, s), R.el.classList.add("tfBoardItem"), R.el.style.width = (R.cols === o ? t : R.cols * s + (R.cols - 1) * ge) + "px", R.el.style.height = "", R.rows = Cd(R) ?? Math.max(1, Math.ceil((R.el.offsetHeight + ge - 6) / Ua)), R.key === "areas" && Ad.matches && (R.rows = Df(parseFloat(R.el.style.width)));
    });
    const A = ne && C.find((R) => R.key === ne.key), I = e && bl().map((R) => R.key), W = (R) => I.includes(R.key) ? I.indexOf(R.key) : -1, B = e ? Ef([...C].sort((R, q) => W(R) - W(q)), o) : Ld(C, o, A);
    B.forEach((R) => Object.assign(R, { x: R.cols === o ? 0 : R.col * y, y: wr + R.row * Ua, w: R.cols === o ? t : R.cols * s + (R.cols - 1) * ge, h: R.rows * Ua - ge })), C.forEach((R) => {
      const q = B.get(R.key);
      R.el.style.height = q.h + "px", R.el.dataset.rows = e && R.key === "wx" ? 5 : Zr(R.key), R.key === "areas" && R.el.querySelectorAll(".tfAreaPanel .tfRoomTile, .tfAreaStage>.tfRoomTile").forEach((ot) => {
        ot.dataset.rows = R.el.dataset.rows;
      }), R.el.toggleAttribute("data-narrow", !e && q.cols === 1 && o > 1), R.el.dataset.cols = q.cols, R.el.classList.contains("tfDac") && R.el.style.setProperty("--tf-dac-pad", q.h - Cf + "px"), !(R === A && !ne.fromTray) && (R.el.style.left = q.x + "px", R.el.style.top = q.y + "px");
    }), e || (Kr = B), vl([..._.filter((R) => jo.includes(R.key)), ...C.slice().sort((R, q) => B.get(R.key).row - B.get(q.key).row || B.get(R.key).col - B.get(q.key).col)].map((R) => R.el)), [["favs", ".tfDash-favs"], ["act", ".tfDash-act"]].forEach(([R, q]) => {
      const ot = B.get(R), Bt = ot && O.querySelector(q), Dt = Bt == null ? void 0 : Bt.querySelector(":scope > .activityRows"), jt = Bt == null ? void 0 : Bt.querySelector(":scope > .activityHeader");
      if (!Dt || !jt) return;
      const gt = Dt.getBoundingClientRect().top - Bt.getBoundingClientRect().top, St = ot.rows === 1 ? ot.h : Math.floor(ot.h - gt - parseFloat(getComputedStyle(Bt).paddingBottom)), Zt = Math.max(1, Math.floor(St / Sd));
      Dt.style.setProperty("--fill-gap", (Zt > 1 ? (St - Zt * Sd) / (Zt - 1) : 0).toFixed(2) + "px"), Dt.style.maxHeight = St + "px";
    }), ds = Math.max(0, ...[...B.values()].map((R) => R.row + R.rows));
    let L = wr + ds * Ua - ge;
    L = Ml(Ca && !e, C, B, L, o, s), O.style.height = L + "px", requestAnimationFrame(() => u.classList.add("tfBoardReady")), f.forEach((R) => kl.observe(R.el)), tp(), Oe();
  }
  const zo = { row: 337, nameGap: 16, sumsGap: 16, full: 1336, floorTop: 12, floorHead: 24, floorGap: 16 }, Td = { s: { w: 252, h: 128, rows: 2 }, m: { w: 252, h: 200, rows: 3 }, l: { w: 252, h: 272, rows: 4 } }, Dd = () => {
    var t;
    return Td[(t = _t.home) == null ? void 0 : t.areaSize] ? _t.home.areaSize : "s";
  }, yl = () => {
    var t;
    return ["rows", "columns", "bento"].includes((t = _t.home) == null ? void 0 : t.areaLayout) ? _t.home.areaLayout : "bento";
  }, Ed = () => {
    var t;
    return ((t = _t.home) == null ? void 0 : t.cardsAs) === "rows" ? "rows" : "stacked";
  }, Pf = { byFloor: !0, bentoBoxes: !0, bentoMixed: !1, favsTitle: !1 }, ps = () => w ? Go("favsTitle") : _t.favsTitle !== !1, Rf = () => {
    var t;
    return !!((t = _t.home) != null && t.weather && gi());
  }, Bd = () => {
    var t;
    return !!((t = _t.home) != null && t.energy && (po != null && po.length));
  }, Go = (t) => {
    var e;
    return ((e = _t.home) == null ? void 0 : e[t]) ?? Pf[t];
  };
  function Hf() {
    var s;
    const t = Object.values(((s = i()) == null ? void 0 : s.floors) || {}), e = new Set(t.map((c) => c.floor_id)), a = t.map((c) => ({ id: c.floor_id, name: c.name, rooms: sa.filter((d) => d.floor === c.floor_id) })), o = sa.filter((c) => !e.has(c.floor));
    return o.length && a.push({ id: "", name: t.length ? "Other areas" : "", rooms: o }), a;
  }
  const Pd = (t) => t.classList.toggle("hcMore", t.scrollHeight - t.scrollTop - t.clientHeight > 1);
  let Be = null, Rd = [], wi = /* @__PURE__ */ new Map();
  function xl(t) {
    let e = O.querySelector(".hcHomeLand");
    if (!t) {
      e == null || e.remove();
      return;
    }
    e || (e = Object.assign(document.createElement("div"), { className: "tfBoardLand hcHomeLand" }), O.appendChild(e)), Object.assign(e.style, { left: t.x + "px", top: t.y + "px", width: t.w + "px", height: t.h + "px" });
  }
  function Of(t) {
    if (!w || !Lo || t.button !== 0 || O.clientWidth < 2 * vi + ge) return;
    const e = t.target.closest(".tfBoardItem"), a = e && Jr().find((f) => f.el === e);
    if (!a || jo.includes(a.key) || br(a.key)) return;
    t.preventDefault();
    const o = O.getBoundingClientRect(), s = wi.get(a.key);
    Be = { key: a.key, el: e, on: !1, x0: t.clientX, y0: t.clientY, left: s.x, top: s.y, order: [...Rd] };
    const c = (f) => {
      const h = f.clientX - Be.x0, y = f.clientY - Be.y0;
      if (!Be.on && Math.hypot(h, y) < 5) return;
      Be.on || (Be.on = !0, e.classList.add("tfDragging"), Ge() || e.animate([{ scale: "1" }, { scale: "1.05" }, { scale: "1.02" }], { duration: 260, easing: "cubic-bezier(.2,1.35,.4,1)" })), Object.assign(e.style, { left: Be.left + h + "px", top: Be.top + y + "px" });
      const _ = f.clientX - o.left, k = f.clientY - o.top + O.scrollTop;
      let C = null, A = 1 / 0;
      if (wi.forEach((L, J) => {
        if (J === a.key || !Be.order.includes(J)) return;
        const R = Math.hypot(_ - (L.x + L.w / 2), k - (L.y + L.h / 2));
        R < A && (A = R, C = { key: J, b: L });
      }), !C) return;
      const I = Be.order.filter((L) => L !== a.key), W = I.indexOf(C.key) + (_ > C.b.x + C.b.w / 2 ? 1 : 0), B = [...I.slice(0, W), a.key, ...I.slice(W)];
      B.join() !== Be.order.join() ? (Be.order = B, Qe()) : xl(wi.get(a.key));
    }, d = () => {
      removeEventListener("pointermove", c), removeEventListener("pointerup", d), removeEventListener("pointercancel", d);
      const f = Be;
      Be = null, e.classList.remove("tfDragging"), f.on && Ha({ order: f.order }), Qe(), f.on && !Ge() && setTimeout(() => _c(e), 340);
    };
    addEventListener("pointermove", c), addEventListener("pointerup", d), addEventListener("pointercancel", d);
  }
  function Nf(t, e, a) {
    var Fp;
    const o = new Set(de().hidden);
    t.forEach((bt) => bt.el.classList.toggle("tfBoardHidden", o.has(bt.key)));
    const s = t.filter((bt) => !o.has(bt.key) && getComputedStyle(bt.el).display !== "none"), c = ge, d = a ? { w: Math.floor((e - c) / 2) } : yr(e), f = Math.min(e, zo.full);
    let h = 0;
    const y = ws();
    u.classList.toggle("hcSumsFit", jd()), u.classList.toggle("hcFavStrip", y);
    const _ = s.filter((bt) => jo.includes(bt.key) || y && bt.key === "favs");
    _.sort((bt, Nt) => ["title", "sums", "favs"].indexOf(bt.key) - ["title", "sums", "favs"].indexOf(Nt.key)), _.forEach((bt) => {
      bt.el.classList.add("tfBoardItem"), bt.el.toggleAttribute("data-narrow", !1), Object.assign(bt.el.style, { width: (bt.key === "title" ? e : f) + "px", height: "", left: "0px", top: h + "px" });
      const Nt = bt.key !== "title" && (bt.el.querySelector(".tfDash-bar>.activityRows") || bt.key === "favs" && bt.el.querySelector(":scope>.activityRows")), Ie = Nt ? Nt.children.length : 0;
      if (Nt && (Nt.classList.remove("hcBarRows"), !a && Nt.scrollWidth > Nt.clientWidth + 1))
        for (let Kt = 2; Kt <= Ie && (Nt.classList.add("hcBarRows"), Nt.style.setProperty("--bar-cols", String(Math.ceil(Ie / Kt))), !(Nt.scrollWidth <= Nt.clientWidth + 1)); Kt++)
          ;
      h += bt.el.offsetHeight + (bt.key === "title" ? zo.nameGap : zo.sumsGap);
    });
    const k = ["favs", "wx", "energy"], C = (Be == null ? void 0 : Be.order) || ((Fp = _t.home) == null ? void 0 : Fp.order), A = C ? [...C.filter((bt) => k.includes(bt)), ...k.filter((bt) => !C.includes(bt))] : k;
    Rd = A;
    const I = s.filter((bt) => k.includes(bt.key) && !(y && bt.key === "favs")).sort((bt, Nt) => A.indexOf(bt.key) - A.indexOf(Nt.key));
    wi = /* @__PURE__ */ new Map();
    const W = (bt, Nt) => {
      if (wi.set(bt.key, Nt), Object.assign(bt.el.style, { width: Nt.w + "px", height: Nt.h + "px" }), Be != null && Be.on && Be.key === bt.key) {
        xl(Nt);
        return;
      }
      Object.assign(bt.el.style, { left: Nt.x + "px", top: Nt.y + "px" });
    }, B = a ? e : 2 * d.w + c, L = zo.row, J = Ed() === "stacked" && !a && I.length > 0;
    let R = 0, q = 0, ot = h;
    I.forEach((bt) => {
      bt.el.classList.add("tfBoardItem"), bt.el.dataset.rows = 5, bt.el.dataset.cols = 2, bt.el.toggleAttribute("data-narrow", !1), !J && R && R + B > e && (h += q + c, R = 0, q = 0);
      let Nt = L;
      if ((a || bt.key === "favs") && (Object.assign(bt.el.style, { width: B + "px", height: "" }), Nt = bt.el.offsetHeight), J) {
        W(bt, { x: 0, y: ot, w: B, h: Nt }), ot += Nt + c;
        return;
      }
      W(bt, { x: R, y: h, w: B, h: Nt }), R += B + c, q = Math.max(q, Nt);
    }), I.length && !J && (h += q + c);
    const Bt = J ? B + c : 0, Dt = J ? e - B - c : e, jt = a ? "l" : Dd(), gt = Td[jt], St = yl(), Zt = Go("byFloor"), re = d.w, be = gt.h, we = a ? 2 : Math.max(1, Math.floor((Dt + c) / (re + c))), ee = new Map(s.filter((bt) => br(bt.key)).map((bt) => [bt.key, bt])), oa = (Zt ? Hf() : [{ id: "", name: "", icon: "", rooms: sa }]).map((bt) => ({ ...bt, cards: bt.rooms.map((Nt) => ee.get("room:" + Nt.id)).filter(Boolean) })).filter((bt) => bt.cards.length), ba = St === "bento", Eo = ba && Go("bentoMixed"), Mr = ba && Zt && Go("bentoBoxes"), Di = St === "columns" && Zt && !a, mo = 12, Np = (bt) => bt.name ? zo.floorHead + zo.floorGap : 0, Ei = (bt, Nt, Ie) => {
      const Kt = /* @__PURE__ */ new Set(), pe = [];
      bt.cards.forEach((ae, Bo) => {
        const Sr = Eo && Bo === 0 && Nt >= 2 && bt.cards.length > 1, ea = Sr ? 2 : 1, Xo = Sr && !a ? 2 : 1;
        ae.el.classList.add("tfBoardItem"), ae.el.dataset.cols = ea, ae.el.toggleAttribute("data-narrow", !1);
        for (let sn = 0; ; sn++) {
          const ln = [...Array(Math.max(0, Nt - ea + 1)).keys()].find((Bi) => [...Array(ea).keys()].every((go) => [...Array(Xo).keys()].every((Cs) => !Kt.has(sn + Cs + "," + (Bi + go)))));
          if (ln != null) {
            [...Array(ea).keys()].forEach((Bi) => [...Array(Xo).keys()].forEach((go) => Kt.add(sn + go + "," + (ln + Bi)))), pe.push({ it: ae, r: sn, c: ln, sc: ea, sr: Xo });
            break;
          }
        }
      });
      const he = Math.max(0, ...pe.map((ae) => ae.r + ae.sr));
      ba && !a && pe.forEach((ae) => {
        for (; ae.r + ae.sr < he && !Kt.has(ae.r + ae.sr + "," + ae.c) && ae.sc === 1; )
          Kt.add(ae.r + ae.sr + "," + ae.c), ae.sr++;
      }), pe.forEach((ae) => {
        ae.it.el.dataset.rows = Math.min(5, ae.sr * gt.rows), Object.assign(ae.it.el.style, { width: ae.sc * Ie + (ae.sc - 1) * c + "px", height: ae.sr * be + (ae.sr - 1) * c + "px" });
      });
      const Xt = [...Array(he)].map(() => be), Ce = [];
      let Oa = Np(bt);
      return Xt.forEach((ae, Bo) => {
        Ce[Bo] = Oa, Oa += ae + c;
      }), { h: Oa - (he ? c : 0), places: pe.map((ae) => ({ it: ae.it, x: ae.c * (Ie + c), y: Ce[ae.r], w: ae.sc * Ie + (ae.sc - 1) * c, h: Xt.slice(ae.r, ae.r + ae.sr).reduce((Bo, Sr) => Bo + Sr, 0) + (ae.sr - 1) * c })) };
    }, hc = new Map([...O.querySelectorAll(":scope > .hcFloor")].map((bt) => [bt.dataset.floor, bt])), uc = new Map([...O.querySelectorAll(":scope > .hcFloorBox")].map((bt) => [bt.dataset.floor, bt])), Ip = [], o0 = (bt, Nt, Ie, Kt) => {
      if (!bt.name) return;
      let pe = hc.get(bt.id);
      hc.delete(bt.id), pe || (pe = Object.assign(document.createElement("div"), { className: "hcFloor" }), pe.dataset.floor = bt.id, O.appendChild(pe)), pe.dataset.sig !== bt.name && (pe.dataset.sig = bt.name, pe.innerHTML = '<h2 class="hcFloorName">' + F(bt.name) + "</h2>"), Object.assign(pe.style, { left: Nt + "px", top: Ie + "px", width: Kt + "px" }), Ip.push(pe);
    }, r0 = (bt, Nt, Ie, Kt, pe) => {
      let he = uc.get(bt.id);
      uc.delete(bt.id), he || (he = Object.assign(document.createElement("div"), { className: "hcFloorBox" }), he.dataset.floor = bt.id, he.setAttribute("aria-hidden", "true"), O.prepend(he)), Object.assign(he.style, { left: Nt + "px", top: Ie + "px", width: Kt + "px", height: pe + "px" });
    }, n0 = (bt) => parseFloat(getComputedStyle(bt.cards[0].el).paddingLeft) || 0, fc = (bt, Nt, Ie, Kt, pe = 0) => {
      o0(bt, Ie + pe, Kt, (Nt.w ?? e) - pe), Nt.places.forEach((he) => W(he.it, { x: Ie + he.x, y: Kt + he.y, w: he.w, h: he.h }));
    };
    if (oa.length && I.length && !J && (h += zo.floorTop), Di) {
      let bt = 0, Nt = h;
      oa.forEach((Ie) => {
        const Kt = { ...Ei(Ie, 1, re), w: re };
        bt && bt + re > Dt && (h = Nt + c + zo.floorTop, bt = 0), fc(Ie, Kt, Bt + bt, h), Nt = Math.max(Nt, h + Kt.h), bt += re + c;
      }), h = Nt + c;
    } else if (Mr) {
      let bt = [{ x0: 0, x1: Dt, t: h }];
      const Nt = (Kt, pe) => Math.max(...bt.filter((he) => he.x1 > Kt && he.x0 < pe).map((he) => he.t)), Ie = (Kt, pe, he) => {
        const Xt = [];
        bt.forEach((Ce) => {
          Ce.x1 <= Kt || Ce.x0 >= pe ? Xt.push(Ce) : (Ce.x0 < Kt && Xt.push({ x0: Ce.x0, x1: Kt, t: Ce.t }), Ce.x1 > pe && Xt.push({ x0: pe, x1: Ce.x1, t: Ce.t }));
        }), Xt.push({ x0: Kt, x1: pe, t: he }), bt = Xt.sort((Ce, Oa) => Ce.x0 - Oa.x0);
      };
      oa.forEach((Kt) => {
        const pe = Kt.cards.length + (Eo && Kt.cards.length > 1 ? 3 : 0);
        let he = a ? 2 : Math.min(we, Math.max(Eo && Kt.cards.length > 1 ? 2 : 1, pe <= 3 ? pe : Math.ceil(pe / 2)));
        for (; !a && he > 1 && he * re + (he - 1) * c + 2 * mo > Dt; ) he--;
        let Xt = null;
        for (let ea = he; ea >= (a ? he : 1); ea--) {
          const Xo = Math.min(re, Math.floor((Dt - 2 * mo - (ea - 1) * c) / ea)), sn = { ...Ei(Kt, ea, Xo), w: ea * Xo + (ea - 1) * c }, ln = sn.w + 2 * mo, Bi = sn.h + 2 * mo;
          bt.map((go) => go.x0).filter((go) => go + ln <= Dt + 0.5).forEach((go) => {
            const Cs = Nt(go, go + ln);
            (!Xt || Cs < Xt.t - 0.5) && (Xt = { cc: ea, inner: Xo, bw: ln, h: Bi, t: Cs, x: go });
          });
        }
        if (!Xt) {
          const ea = Math.min(re, Dt - 2 * mo), Xo = Ei(Kt, 1, ea);
          Xt = { cc: 1, inner: ea, bw: ea + 2 * mo, h: Xo.h + 2 * mo, t: Nt(0, Dt), x: 0 };
        }
        const Ce = { ...Ei(Kt, Xt.cc, Xt.inner), w: Xt.cc * Xt.inner + (Xt.cc - 1) * c }, Oa = Xt.bw, ae = Xt.h, Bo = Xt.x, Sr = Xt.t;
        r0(Kt, Bt + Bo, Sr, Oa, ae), fc(Kt, Ce, Bt + Bo + mo, Sr + mo, n0(Kt)), Ie(Bo, Math.min(Dt, Bo + Oa + c), Sr + ae + c);
      }), h = Math.max(...bt.map((Kt) => Kt.t));
    } else {
      const bt = (Nt) => {
        var he;
        if (!((he = _t.home) != null && he.fitTogether) || a) return we;
        const Ie = J ? ot - c - h : null, Kt = (Xt) => {
          const Ce = Nt.cards.length + (Eo && Nt.cards.length > 1 && Xt >= 2 ? 3 : 0), Oa = Math.ceil(Ce / Xt);
          return { holes: Oa * Xt - Ce, rows: Oa, h: Np(Nt) + Oa * be + (Oa - 1) * c, w: Xt * re + (Xt - 1) * c };
        }, pe = (Xt) => Xt.holes === 0 || ba && Xt.holes === 1 && Xt.rows > 1;
        for (let Xt = 1; Xt <= we; Xt++) {
          const Ce = Kt(Xt);
          if (pe(Ce) && Ce.h <= (Ie ?? Ce.w)) return Xt;
        }
        for (let Xt = 1; Xt <= we; Xt++) {
          const Ce = Kt(Xt);
          if (Ce.h <= (Ie ?? Ce.w)) return Xt;
        }
        return we;
      };
      oa.forEach((Nt, Ie) => {
        Ie && (h += zo.floorTop);
        const Kt = Ei(Nt, bt(Nt), re);
        fc(Nt, { ...Kt, w: Dt }, Bt, h), h += Kt.h + c;
      });
    }
    J && (h = Math.max(h, ot)), hc.forEach((bt) => bt.remove()), uc.forEach((bt) => bt.remove()), Be != null && Be.on || xl(null), O.style.height = Math.max(0, h - c) + "px", vl([..._.map((bt) => bt.el), ...I.map((bt) => bt.el), ...Ip, ...oa.flatMap((bt) => bt.cards.map((Nt) => Nt.el))]), Ml(!1), t.forEach((bt) => [...bt.el.children].forEach((Nt) => Nt.toggleAttribute("inert", Lo)));
    const mc = O.querySelector(".tfDash-favs>.activityRows");
    mc && (mc.classList.toggle("hcFadeList", !y), Pd(mc)), requestAnimationFrame(() => u.classList.add("tfBoardReady")), t.forEach((bt) => kl.observe(bt.el)), Oe();
  }
  const hs = () => {
    fl || (fl = !0, requestAnimationFrame(() => {
      fl = !1, Qe();
    }));
  }, kl = new ResizeObserver(() => {
    ne || hs();
  });
  function If(t, e, a) {
    const o = a + ge, s = t * a + (t - 1) * ge, c = e * Ua - ge, d = ge / 2, f = o / Math.max(1, Math.round(o / (Ua / 4))), h = Ua / 4, y = 6;
    let _ = "";
    for (let k = 0; k <= t; k++) for (let C = 0; C <= e; C++) {
      const A = k * o - d, I = C * Ua - d;
      _ += "M" + (A - y) + " " + I + "H" + (A + y) + "M" + A + " " + (I - y) + "V" + (I + y);
    }
    return '<svg width="' + s + '" height="' + c + '" viewBox="0 0 ' + s + " " + c + '"><defs><pattern id="tfGridDots" patternUnits="userSpaceOnUse" x="' + -d + '" y="' + -d + '" width="' + f.toFixed(3) + '" height="' + h + '"><circle cx="0" cy="0" r="1.4"></circle><circle cx="' + f.toFixed(3) + '" cy="0" r="1.4"></circle><circle cx="0" cy="' + h + '" r="1.4"></circle><circle cx="' + f.toFixed(3) + '" cy="' + h + '" r="1.4"></circle></pattern></defs><rect class="tfGridDots" x="' + -d + '" y="' + -d + '" width="' + (s + ge) + '" height="' + (c + ge) + '" fill="url(#tfGridDots)"></rect><path class="tfGridCross" d="' + _ + '"></path></svg>';
  }
  function Ml(t, e = [], a = /* @__PURE__ */ new Map(), o = 0, s = 1, c = vi) {
    O.querySelectorAll(".tfEditChips").forEach((_) => {
      (!t || !_.closest(".tfBoardItem")) && _.remove();
    }), O.querySelectorAll(".tfFavHides").forEach((_) => _.remove()), O.querySelectorAll(".tfBoardItem").forEach((_) => [..._.children].forEach((k) => {
      k.classList.contains("tfEditChips") || k.toggleAttribute("inert", t);
    }));
    let d = O.querySelector(".tfBoardCells"), f = O.querySelector(".tfBoardLand");
    if (!t)
      return d == null || d.remove(), f == null || f.remove(), Co(), o;
    const h = ds + kf;
    if (d || (d = Object.assign(document.createElement("div"), { className: "tfBoardCells" }), d.setAttribute("aria-hidden", "true"), O.prepend(d)), d.style.top = wr + "px", d.dataset.size !== s + "x" + h + "x" + c && (d.dataset.size = s + "x" + h + "x" + c, d.innerHTML = If(s, h, c)), o = Math.max(o, wr + h * Ua - ge), e.forEach((_) => {
      const k = _.el;
      !k || k.querySelector(":scope > .tfEditChips") || k.insertAdjacentHTML("beforeend", '<div class="tfEditChips"><span class="tfEditGrip" aria-hidden="true">' + Ii + '</span><button class="tfEditChip" type="button" data-board-more="' + F(_.key) + '" aria-label="' + F(Ya(_.key)) + ' options" aria-haspopup="menu">' + sb + "</button></div>");
    }), ne && a.has(ne.key)) {
      f || (f = Object.assign(document.createElement("div"), { className: "tfBoardLand" }), O.appendChild(f));
      const _ = a.get(ne.key);
      Object.assign(f.style, { left: _.x + "px", top: _.y + "px", width: _.w + "px", height: _.h + "px" });
    } else f == null || f.remove();
    const y = O.querySelector(".tfDash-favs.tfBoardItem:not(.tfBoardHidden)");
    if (y) {
      const _ = y.getBoundingClientRect();
      y.insertAdjacentHTML("beforeend", '<div class="tfFavHides">' + [...y.querySelectorAll('[data-k^="fav:"]')].map((k) => {
        const C = k.getBoundingClientRect(), A = k.dataset.k.slice(4);
        return '<button class="tfFavHide" type="button" data-fav-hide="' + F(A) + '" aria-label="Hide ' + F(wt(A)) + ' from the dashboard" style="left:' + Math.round(C.right - _.left - 42) + "px;top:" + Math.round(C.top - _.top + (C.height - 32) / 2) + 'px">' + Jh + "</button>";
      }).join("") + "</div>");
    }
    return o;
  }
  let Sl = "";
  function _l(t) {
    Ca = t, t || (ne = null, $o = Uo = !1, Co()), Qe(), t ? (Sl = JSON.stringify(_t), On(Yt, "Edit custom dashboard", null)) : Sl && JSON.stringify(_t) !== Sl && Aa("Changes saved");
  }
  function Ff(t, e) {
    var B, L;
    Co();
    const a = Kr.get(t), { n: o } = yr(O.clientWidth), s = de(), c = s.spans[t] ?? (br(t) ? 1 : 2);
    if (!a) return;
    const d = a.cols >= o, f = (J, R, q) => '<button type="button" role="menuitem" data-board-act="' + J + '"' + (q ? " disabled" : "") + ">" + R + "</button>", h = Object.assign(document.createElement("div"), { className: "tfBoardMenu" });
    h.setAttribute("role", "menu"), h.setAttribute("aria-label", Ya(t) + " options");
    const y = O.querySelector('.tfDashTiles > [data-k="' + CSS.escape(t) + '"]'), _ = kd(t), k = Zr(t), C = '<div class="tfHeight" role="group" aria-label="Height"><span class="tfHeightLabel" aria-hidden="true">Height</span><div class="tfHeightTabs">' + yd.map((J, R) => '<button type="button" role="menuitemradio" aria-checked="' + (R + 1 === k) + '" aria-label="' + J + ", " + (R + 1) + (R ? " rows" : " row") + '" data-board-act="h:' + (R + 1) + '"' + (R < _ ? "" : " disabled") + ">" + J + "</button>").join("") + "</div></div>", A = Mf.includes(t) || br(t) ? '<div class="tfHeight tfWidth" role="group" aria-label="Width"><span class="tfHeightLabel" aria-hidden="true">Width</span><div class="tfHeightTabs">' + Sf.map((J, R) => '<button type="button" role="menuitemradio" aria-checked="' + (R + 1 === Math.min(c, o)) + '" aria-label="' + J + ", " + (R + 1) + (R ? " columns" : " column") + '" data-board-act="w:' + (R + 1) + '"' + (R < o ? "" : " disabled") + ">" + J + "</button>").join("") + "</div></div>" : "", I = t === "radar" ? '<div class="tfHeight tfSource" role="group" aria-label="Source"><span class="tfHeightLabel" aria-hidden="true">Source</span><div class="tfSourceList">' + Ks().map(([J, R]) => '<button type="button" role="menuitemradio" aria-checked="' + (J === oi()) + '" data-board-act="src:' + F(J) + '">' + F(R) + "</button>").join("") + "</div></div>" : "";
    h.innerHTML = C + A + I + (t === "energy" ? f("graph", (((B = s.opts.energy) == null ? void 0 : B.graph) || "above") === "above" ? "Graph below" : "Graph above") : "") + f("left", "Move left", d || a.col === 0) + f("right", "Move right", d || a.col + a.cols >= o) + f("up", "Move up", a.row <= 0) + f("down", "Move down") + (y ? f("remove", "Remove") : f("hide", "Hide")), O.appendChild(h);
    const W = Math.min(a.x + a.w - h.offsetWidth, O.clientWidth - h.offsetWidth);
    Object.assign(h.style, { left: Math.max(0, W) + "px", top: a.y + 28 + "px" }), ma = { key: t, menu: h, opener: e }, (L = h.querySelector("button:not([disabled])")) == null || L.focus();
  }
  function Co(t) {
    if (!ma) return;
    const { menu: e, opener: a } = ma;
    ma = null, e.remove(), t && (a == null || a.focus());
  }
  const Qr = () => Object.fromEntries([...Kr].map(([t, e]) => [t, { col: e.col, row: e.row }]));
  function qf(t, e) {
    var f, h, y;
    if (e === "remove") {
      Co(), Wf(t);
      return;
    }
    const a = _t, o = de(), s = Qr(), c = s[t] || { col: 0, row: 0 };
    e.startsWith("w:") && (o.spans = { ...o.spans, [t]: e === "w:full" ? "full" : Number(e.slice(2)) }), e.startsWith("h:") && (o.opts = { ...o.opts, [t]: { ...o.opts[t] || {}, h: Number(e.slice(2)), tall: void 0 } }), e.startsWith("src:") && (o.opts = { ...o.opts, radar: { ...o.opts.radar || {}, source: e.slice(4) } }), e === "graph" && (o.opts = { ...o.opts, energy: { ...o.opts.energy || {}, graph: (((f = o.opts.energy) == null ? void 0 : f.graph) || "above") === "above" ? "below" : "above" } }), e === "left" && (s[t] = { ...c, col: c.col - 1 }), e === "right" && (s[t] = { ...c, col: c.col + 1 }), e === "up" && (s[t] = { ...c, row: c.row - 1 }), e === "down" && (s[t] = { ...c, row: c.row + 1 }), e === "hide" && (o.hidden = [.../* @__PURE__ */ new Set([...o.hidden, t])]), ["left", "right", "up", "down"].includes(e) && (ne = { key: t, col: s[t].col, row: s[t].row }), Rn(o, s), ne && (Qe(), ne = null, Rn(de(), Qr()));
    const d = /^[hw]:/.test(e) && !Ge() && (ma == null ? void 0 : ma.menu.querySelector('[data-board-act="' + CSS.escape(e) + '"]'));
    if (d) {
      const _ = ma;
      d.parentElement.querySelectorAll("[aria-checked]").forEach((k) => k.setAttribute("aria-checked", String(k === d))), setTimeout(() => {
        ma === _ && Co();
      }, Fe.tabs.dur);
    } else Co();
    e === "graph" && (Ba.delete("dash:energy"), Ne()), e.startsWith("src:") && ((h = He == null ? void 0 : He.get("radar")) == null || h.refresh(), Re == null || Re.refresh()), e.startsWith("h:") && t.includes(".") && Ne(), Qe(), e !== "hide" ? (y = O.querySelector('[data-board-more="' + CSS.escape(t) + '"]')) == null || y.focus() : Aa(Ya(t) + " hidden", vs(a));
  }
  const Hd = (t) => {
    var e;
    return lr.includes(t) && !(((e = _t.dash) == null ? void 0 : e.cells) || {})[t] ? " added" : " put back";
  };
  function Cl(t) {
    const e = de(), a = Ya(t) + Hd(t);
    Xr({ ...e, hidden: e.hidden.filter((o) => o !== t) }), Qe(), Aa(a);
  }
  const us = () => de().tiles || [...O.querySelectorAll(".tfDashTiles > [data-k]")].map((t) => t.dataset.k).filter((t) => !de().hidden.includes(t));
  function Od(t, e) {
    const a = de();
    Rn({ ...a, tiles: t, hidden: a.hidden.filter((o) => !o.includes(".")) }, e), Ne(), Oe();
  }
  const Nd = (t) => {
    Od([...us().filter((e) => e !== t), t], Qr()), Aa(Ya(t) + " added"), Gf(t);
  }, Wf = (t) => {
    const e = _t, a = Qr();
    delete a[t], Od(us().filter((o) => o !== t), a), Aa(Ya(t) + " removed", vs(e));
  };
  let Al = 0;
  function Aa(t, e = null, a = null) {
    var f;
    const o = l("toast");
    if (!o) return;
    if (S1(o, t), e) {
      const h = Object.assign(document.createElement("button"), { type: "button", className: "toastAction", textContent: "Undo" });
      h.addEventListener("click", () => {
        clearTimeout(Al), o.classList.remove("show", "withAction"), e();
      }), o.appendChild(h);
    }
    const s = u.getBoundingClientRect(), c = (f = r.querySelector(".bottomNav")) == null ? void 0 : f.getBoundingClientRect(), d = Yt.classList.contains("open") && !Ao ? Math.min(s.right, Yt.getBoundingClientRect().left) : s.right;
    o.style.left = (s.left + d) / 2 + "px", o.style.bottom = (c != null && c.height ? window.innerHeight - c.top + 12 : 26) + "px", o.classList.add("tfToast", "show"), o.classList.toggle("withAction", !!e), _1(o), clearTimeout(Al), Al = setTimeout(() => o.classList.remove("show", "withAction"), a ?? (e ? 5e3 : Fe.confirm.stay));
  }
  const Vf = 700, jf = 1e3, La = Object.assign(document.createElement("div"), { className: "tfTooltip", hidden: !0 });
  La.setAttribute("role", "tooltip"), La.setAttribute("aria-hidden", "true"), u.appendChild(La);
  let yi = null, xi = 0, tn = 0, Id = -1 / 0;
  const Ll = (t) => {
    if (t.nodeType !== 1) return !1;
    const e = getComputedStyle(t);
    return e.textOverflow === "ellipsis" && t.scrollWidth > t.clientWidth + 1 || e.webkitLineClamp !== "none" && t.scrollHeight > t.clientHeight + 1;
  }, zf = (t) => {
    for (let e = t; e && e !== u; e = e.parentElement) if (Ll(e)) return e;
    return null;
  };
  function fs(t, e) {
    clearTimeout(xi), clearTimeout(tn);
    const a = () => {
      if (!t.isConnected) return;
      yi = t, La.textContent = e, La.hidden = !1;
      const o = t.getBoundingClientRect(), s = La.getBoundingClientRect(), c = o.top - s.height - 8 >= 8 ? o.top - s.height - 8 : o.bottom + 8;
      La.style.left = Math.max(8, Math.min(window.innerWidth - s.width - 8, o.left + o.width / 2 - s.width / 2)) + "px", La.style.top = c + "px";
    };
    !La.hidden || performance.now() - Id < jf ? a() : xi = setTimeout(a, Vf);
  }
  function ms() {
    clearTimeout(xi), clearTimeout(tn), La.hidden || (Id = performance.now()), La.hidden = !0, yi = null;
  }
  r.addEventListener("pointerover", (t) => {
    var o, s;
    if (t.pointerType === "touch") return;
    if (La.contains(t.target)) {
      clearTimeout(tn);
      return;
    }
    const e = (s = (o = t.target).closest) == null ? void 0 : s.call(o, ".tfAreaPick");
    if (e) {
      e !== yi ? fs(e, e.getAttribute("aria-label")) : clearTimeout(tn);
      return;
    }
    const a = zf(t.target);
    if (a && Qt.names === "scroll" && a.matches(gs)) {
      Tl(a);
      return;
    }
    if (a) {
      a !== yi ? fs(a, a.textContent.trim()) : clearTimeout(tn);
      return;
    }
    clearTimeout(xi), clearTimeout(tn), tn = setTimeout(ms, 120);
  }), r.addEventListener("focusin", (t) => {
    var o;
    const e = t.target;
    if (!((o = e.matches) != null && o.call(e, ":focus-visible"))) return;
    if (e.classList.contains("tfAreaPick")) {
      fs(e, e.getAttribute("aria-label"));
      return;
    }
    let a = [e, ...e.querySelectorAll("*")].filter(Ll);
    Qt.names === "scroll" && (a.filter((s) => s.matches(gs)).forEach(Tl), a = a.filter((s) => !s.matches(gs))), a.length && fs(e, a.map((s) => s.textContent.trim()).join(" · "));
  }), r.addEventListener("focusout", (t) => {
    t.target === yi && ms();
  }), r.addEventListener("keydown", (t) => {
    t.key === "Escape" && !La.hidden && (t.stopPropagation(), ms());
  }, !0), window.addEventListener("scroll", () => {
    (!La.hidden || xi) && ms();
  }, { capture: !0, passive: !0 });
  const gs = ".activityRowName,.activityRowMeta", bs = /* @__PURE__ */ new WeakSet();
  function Tl(t) {
    var a;
    if (Qt.names !== "scroll" || bs.has(t) || t.closest("[inert]") || (a = window.matchMedia) != null && a.call(window, "(prefers-reduced-motion: reduce)").matches) return;
    bs.add(t);
    const e = () => Promise.all([t.closest(".hcAreaPanel"), t.closest(".panelExpanded")].filter(Boolean).flatMap((o) => o.getAnimations()).map((o) => o.finished.catch(() => {
    })));
    setTimeout(async () => {
      await e();
      const o = t.isConnected && !t.closest("[inert]") ? t.scrollWidth - t.clientWidth : 0;
      if (o < 2) {
        bs.delete(t);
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
        t.style.textOverflow = "", bs.delete(t);
      };
    }, 600);
  }
  const Fd = new IntersectionObserver((t) => t.forEach((e) => {
    e.isIntersecting && !e.target.closest("[inert]") && (Fd.unobserve(e.target), Tl(e.target));
  }), { threshold: 1 });
  let Dl = !1;
  new MutationObserver(() => {
    Dl || Qt.names !== "scroll" || (Dl = !0, setTimeout(() => {
      Dl = !1, r.querySelectorAll(gs).forEach((t) => {
        !t.dataset.glided && Ll(t) && (t.dataset.glided = "1", Fd.observe(t));
      });
    }, 300));
  }).observe(r, { childList: !0, subtree: !0 });
  const vs = (t) => () => {
    _t = t, Wa(), Ne(), Qe(), Oe();
  };
  function Gf(t) {
    const e = () => O.querySelector('.tfDashTiles > [data-k="' + CSS.escape(t) + '"]');
    setTimeout(() => {
      var d;
      const a = e();
      if (!a) return;
      const o = (d = window.matchMedia) == null ? void 0 : d.call(window, "(prefers-reduced-motion: reduce)").matches, s = a.getBoundingClientRect();
      (s.top < 0 || s.bottom > window.innerHeight) && a.scrollIntoView({ behavior: o ? "auto" : "smooth", block: "center" });
      const c = (f) => "0 0 0 4px color-mix(in srgb,var(--primary) " + f + "%,transparent),0 0 24px color-mix(in srgb,var(--primary) " + f + "%,transparent)";
      a.animate([{ boxShadow: c(55) }, { boxShadow: c(0) }], { duration: 1500, easing: o ? "steps(1, end)" : "ease-out" });
    }, $f(t) ? 260 : 0);
  }
  function $f(t) {
    const e = Kr.get(t);
    if (!e || !Yt.classList.contains("open") || Ao) return !1;
    const { n: a, w: o } = yr(O.clientWidth), s = Yt.getBoundingClientRect().left - O.getBoundingClientRect().left, c = (h) => h * (o + ge) + e.cols * o + (e.cols - 1) * ge <= s;
    if (c(e.col)) return !1;
    const d = /* @__PURE__ */ new Set();
    Kr.forEach((h, y) => {
      if (y !== t) for (let _ = h.row; _ < h.row + h.rows; _++) for (let k = h.col; k < h.col + h.cols; k++) d.add(k + "," + _);
    });
    const f = (h, y) => {
      for (let _ = y; _ < y + e.rows; _++) for (let k = h; k < h + e.cols; k++) if (d.has(k + "," + _)) return !1;
      return !0;
    };
    for (let h = 0; h <= ds; h++) for (let y = 0; y + e.cols <= a && c(y); y++)
      if (f(y, h))
        return Rn(de(), { ...Qr(), [t]: { col: y, row: h } }), Qe(), !0;
    return !1;
  }
  const qd = /^(light|switch|cover|climate|fan|lock|valve|media_player|humidifier|vacuum|scene|script|alarm_control_panel|water_heater|input_boolean)\./, Wd = [["page", "Page"], ["cards", "Cards"], ["areas", "Areas"], ["favs", "Favourites"]];
  let Hn = "page";
  const Uf = (t, e) => '<section class="hcRowsCard hcTrayList">' + t.map(([a, o]) => '<button class="hcRow hcConfigRow" type="button" ' + e + '="' + a + '"><span class="hcRowText"><span class="hcRowName">' + F(o) + '</span></span><span class="hcRowEnd">' + Vc + "</span></button>").join("") + "</section>", On = (t, e, a, o) => {
    t.classList.toggle("hcTrayIn", !!a), t.querySelector(".tfTrayHead .activityTitle").textContent = a ? o : e, t.querySelector(".tfTrayInner").scrollTop = 0;
  }, Yf = '<button class="back hcTrayBack" type="button" data-tray-back aria-label="Back">' + Hc + "</button>", Zf = (t) => t.matches('[data-tray="welcome"],[data-tray="phone"]') ? "page" : t.querySelector("[data-room-add]") ? "areas" : t.querySelector('[data-tray="favs"]') ? "favs" : "cards";
  function El(t = !1) {
    const e = Yt.querySelector(".tfTrayInner"), a = Yt.querySelector(".hcTrayTabs"), o = a.querySelector(".rubberIndicator");
    let s = !0;
    e.querySelectorAll(":scope>.tfTraySection").forEach((d) => {
      d.hidden = Zf(d) !== Hn, d.classList.toggle("hcFirst", !d.hidden && s), d.hidden || (s = !1);
    }), a.querySelectorAll("[data-tray-tab]").forEach((d) => {
      const f = d.dataset.trayTab === Hn;
      d.classList.toggle("active", f), d.setAttribute("aria-selected", String(f));
    });
    const c = a.querySelector(".tab.active");
    c != null && c.offsetWidth && (o.style.transition = "none", t ? Fi(o, o.offsetLeft, o.offsetWidth, c.offsetLeft, c.offsetWidth) : (o.style.left = c.offsetLeft + "px", o.style.width = c.offsetWidth + "px"));
  }
  const Yt = Object.assign(document.createElement("aside"), { className: "tfEditTray" });
  Yt.setAttribute("aria-label", "Edit custom dashboard"), Yt.innerHTML = '<button class="tfTrayTuck" type="button" data-tray-tuck></button><div class="tfTrayInner"><div class="tfTrayHead"><div class="activityTitle">Edit custom dashboard</div><button class="pill" type="button" data-tray-done>Done</button></div><div class="tabs rubberTabs hcTrayTabs" role="tablist" aria-label="Edit custom dashboard"><div class="rubberIndicator" aria-hidden="true"></div>' + Wd.map(([t, e], a) => '<button class="tab segBtn' + (a ? "" : " active") + '" type="button" role="tab" aria-selected="' + !a + '" data-tray-tab="' + t + '">' + e + "</button>").join("") + '</div><section class="tfTraySection" data-tray="welcome"></section><section class="tfTraySection" data-tray="cards"></section><section class="tfTraySection" data-tray="weather"></section><section class="tfTraySection"><div class="sectionLabel">Tiles</div><p class="tfTrayNote">Remove a tile from its ⋯.</p><button class="pill tfTrayAdd hcAddBtn" type="button" data-tile-add aria-expanded="false">' + Os + '<span>Add tile</span></button><div class="tfTrayPick" data-pick="tiles" hidden><input class="addInput" type="search" placeholder="Search devices" aria-label="Search devices" autocomplete="off" data-tile-search><ul class="tfTrayList" data-tray="tilepick"></ul></div></section><section class="tfTraySection"><div class="sectionLabel">Areas</div><p class="tfTrayNote">Which areas the Areas card shows. Drag to change their order, here and on Home.</p><button class="pill tfTrayAdd hcAddBtn" type="button" data-room-add aria-expanded="false">' + Os + '<span>Add area</span></button><ul class="tfTrayList" data-tray="roompick" hidden></ul><ul class="tfTrayList hcHeList" data-tray="areas"></ul></section><section class="tfTraySection" data-tray="phone"></section><section class="tfTraySection"><div class="sectionLabel">Favourites</div><ul class="tfTrayList" data-tray="favs"></ul><button class="pill tfTrayAdd hcAddBtn" type="button" data-fav-add aria-expanded="false">' + Os + '<span>Add favourite</span></button><div class="tfTrayPick" data-pick="favs" hidden><input class="addInput" type="search" placeholder="Search devices" aria-label="Search devices" autocomplete="off" data-fav-search><ul class="tfTrayList" data-tray="pick"></ul></div><div class="toggleRow tfTraySuggest" data-tray="favtitle"></div><div class="toggleRow tfTraySuggest" data-tray="suggest"></div></section></div>', u.appendChild(Yt);
  let Ao = !1, $o = !1, Uo = !1, ki = !1, ga = null, Yo = !1;
  const Bl = {}, ho = (t, e) => {
    if (Bl[t] === e) return;
    Bl[t] = e;
    const a = Yt.querySelector('[data-tray="' + t + '"]');
    a.innerHTML = e, ja(a);
  }, Pl = (t, e) => '<span class="tfTrayName"><span class="activityRowName">' + F(wt(t)) + '</span><span class="activityRowMeta">' + F(e) + "</span></span>", Kf = (t, e, a) => '<li class="tfTrayFav' + (e ? " off" : "") + '" data-tray-fav="' + F(t) + '"><span class="tfTrayGrip" aria-hidden="true">' + Ii + '</span><span class="tfIcon"' + ke(t, za(t)) + "></span>" + Pl(t, e ? "Hidden" + (Se.get(t) ? " · " + Se.get(t) : "") : Se.get(t) || We(t)) + '<button class="tfTrayBtn" type="button" data-fav-eye="' + F(t) + '" aria-pressed="' + !e + '" aria-label="' + (e ? "Show " : "Hide ") + F(wt(t)) + ' on the dashboard">' + (e ? Jh : lb) + "</button>" + (a ? '<button class="tfTrayBtn" type="button" data-fav-remove="' + F(t) + '" aria-label="Remove ' + F(wt(t)) + ' from favourites">' + qc + "</button>" : "<span></span>") + "</li>";
  function Rl(t, e, a, o) {
    const s = t.trim().toLowerCase().split(/\s+/).filter(Boolean);
    return Object.keys(M).filter((d) => e(d) && !a.has(d) && M[d].state !== "unavailable").filter((d) => {
      const f = (wt(d) + " " + (Se.get(d) || "") + " " + d).toLowerCase();
      return s.every((h) => f.includes(h));
    }).sort((d, f) => (Se.get(d) || "~").localeCompare(Se.get(f) || "~") || wt(d).localeCompare(wt(f))).slice(0, 40).map((d) => '<li><button class="tfTrayPickItem" type="button" ' + o + '="' + F(d) + '"><span class="tfIcon"' + ke(d, za(d)) + "></span>" + Pl(d, Se.get(d) || "—") + "</button></li>").join("") || '<li class="tfTrayNote">Nothing matches.</li>';
  }
  const Xf = "https://www.home-assistant.io/dashboards/", Vd = {
    welcome: ["Welcome message", "<p>Shows a <strong>greeting</strong> above your home's name: good morning, afternoon or evening, then your name.</p>"],
    weather: ["Weather", "<p>The forecast card: now, the next hours in a sentence and the week ahead. Its <strong>Now</strong> opens the Weather page.</p>"],
    energy: ["Energy today", "<p>What your home has used and made today, hour by hour, with <strong>Electricity</strong>, <strong>Solar</strong>, <strong>Gas</strong> and <strong>Water</strong> under it. From your Energy dashboard.</p>"],
    favs: ["Favourite entities", "<p>The devices you use most, at the top of Home.</p><ul><li><strong>Drag</strong> one to change the order</li><li>Press <strong>×</strong> to take it off</li></ul>"],
    suggest: ["Suggested entities", "<p>Fills Favourites with devices you often use, after your own. They change as you use your home.</p>"],
    sums: ["Summaries", "<p>Each summary sums up one kind of thing across your home, like <strong>Lights</strong>: how many are on.</p><ul><li>Switch one off to hide it</li><li><strong>Drag</strong> one to change the order</li></ul>"]
  }, _e = Object.assign(document.createElement("aside"), { className: "tfEditTray hcHomeTray" });
  _e.setAttribute("aria-label", "Edit Home page"), _e.toggleAttribute("inert", !0);
  let Lo = !1, Za = !1, Hl = "", Ol = null, Nn = "page";
  function Nl(t, e) {
    const a = _e.querySelector(".hcTrayTabs"), o = a == null ? void 0 : a.querySelector(".rubberIndicator"), s = a == null ? void 0 : a.querySelector(".tab.active");
    if (!(s != null && s.offsetWidth)) {
      requestAnimationFrame(() => {
        var c;
        return ((c = _e.querySelector(".hcTrayTabs .tab.active")) == null ? void 0 : c.offsetWidth) && Nl(t, e);
      });
      return;
    }
    o.style.transition = "none", t && e ? Fi(o, e.left, e.width, s.offsetLeft, s.offsetWidth) : (o.style.left = s.offsetLeft + "px", o.style.width = s.offsetWidth + "px");
  }
  const en = (t) => '<button class="hcInfoBtn" type="button" data-info="' + t + '" aria-expanded="false" aria-label="About ' + F(Vd[t][0]) + '">' + Wc + "</button>", Ra = (t, e, a) => '<button class="switch' + (t ? " on" : "") + '" type="button" role="switch" aria-checked="' + t + '" aria-label="' + F(e) + '" ' + a + "></button>", Il = (t) => '<button class="tfTrayBtn hcHeGrip" type="button" data-he-grip aria-label="Move ' + F(t) + '. Use the up and down arrows">' + Ii + "</button>", jd = () => {
    var t;
    return ((t = _t.home) == null ? void 0 : t.sumsWidth) === "fit";
  }, ws = () => {
    var t;
    return ((t = _t.home) == null ? void 0 : t.favsAs) === "strip";
  }, Mi = (t, e, a, o) => '<div class="hcHeLine hcHeChoiceLine"><span class="activityRowName">' + t + '</span><div class="themeChoice hcHeChoice" role="group" aria-label="' + F(t) + '">' + o.map(([s, c]) => '<button class="wxLayoutBtn" type="button" ' + e + '="' + s + '" aria-pressed="' + (a === s) + '">' + c + "</button>").join("") + "</div></div>", zd = () => ls(!0).filter((t) => Oi[t.key]).map((t) => t.key);
  function an() {
    var h, y, _, k, C, A, I;
    if (!Lo) return;
    const t = la(), e = (W) => '<li class="hcHeRow" data-he-id="' + F(W) + '">' + Il(wt(W)) + '<span class="tfIcon"' + ke(W, za(W)) + "></span>" + Pl(W, Se.get(W) || We(W)) + '<button class="tfTrayBtn" type="button" data-he-remove="' + F(W) + '" aria-label="Take ' + F(wt(W)) + ' off Favourites">' + qc + "</button></li>", a = (W) => {
      const B = Oi[W];
      return '<li class="hcHeRow hcHeSum" data-he-id="' + F(W) + '"' + (B.colour && Fr(B.colour) ? ' style="' + Fr(B.colour).slice(1) + '"' : "") + ">" + Il(B.name) + '<span class="tfIcon"' + ke("", B.icon, B.name) + '></span><span class="activityRowName">' + F(B.name) + "</span>" + Ra(nl(W), B.name, 'data-he-sum="' + F(W) + '"') + "</li>";
    }, o = ((h = _e.querySelector("[data-he-search]")) == null ? void 0 : h.value) || "", s = [["page", "Page"], ["favs", "Favourites"], ["sums", "Summaries"], ["areas", "Areas"]], c = new Set(((y = _t.home) == null ? void 0 : y.areasOff) || []), d = (W) => '<li class="hcHeRow" data-he-id="' + F(W.id) + '">' + Il(W.name) + '<span class="tfIcon"><span class="tfAreaGlyph"' + ke("area:" + W.id, W.icon || "mdi:texture-box", W.name) + '></span></span><span class="activityRowName">' + F(W.name) + "</span>" + Ra(!c.has(W.id), "Show " + W.name + " on Home", 'data-he-area="' + F(W.id) + '"') + "</li>", f = {
      page: '<div class="hcHeLine"><span class="activityRowName">Welcome message</span>' + en("welcome") + Ra(ul(), "Welcome message", "data-he-welcome") + "</div>" + // the weather card and Energy today, where the house has them
      (gi() ? '<div class="hcHeLine"><span class="activityRowName">Weather</span>' + en("weather") + Ra(!!((_ = _t.home) != null && _.weather), "Weather", 'data-he-card="weather"') + "</div>" : "") + (po != null && po.length ? '<div class="hcHeLine"><span class="activityRowName">Energy today</span>' + en("energy") + Ra(!!((k = _t.home) != null && k.energy), "Energy today", 'data-he-card="energy"') + "</div>" : "") + Mi("Cards", "data-he-cards-as", Ed(), [["stacked", "Stacked"], ["rows", "Rows"]]) + '<hr class="hcHeRule"><div class="hcHeLine"><span class="activityRowName">Group by floor</span>' + Ra(Go("byFloor"), "Group by floor", 'data-he-flag="byFloor"') + "</div>" + Mi("Layout", "data-he-area-layout", yl(), [["rows", "Rows"], ["columns", "Columns"], ["bento", "Bento"]]) + (yl() === "bento" ? '<div class="hcHeLine"><span class="activityRowName">Floors as boxes</span>' + Ra(Go("bentoBoxes"), "Floors as boxes", 'data-he-flag="bentoBoxes"') + '</div><div class="hcHeLine"><span class="activityRowName">Mixed sizes</span>' + Ra(Go("bentoMixed"), "Mixed sizes", 'data-he-flag="bentoMixed"') + "</div>" : "") + Mi("Area cards", "data-he-area-size", Dd(), [["s", "Small"], ["m", "Medium"], ["l", "Large"]]) + // Fit together (Matt, 17 Nov): the areas as a neat block, not spread over every column that fits
      '<div class="hcHeLine"><span class="activityRowName">Fit together</span>' + Ra(!!((C = _t.home) != null && C.fitTogether), "Fit together", "data-he-fit") + "</div>",
      favs: '<div class="hcHeLine"><span class="activityRowName">Show favourites</span>' + Ra(((A = _t.home) == null ? void 0 : A.favs) !== !1, "Show favourites", 'data-he-card="favs"') + '</div><hr class="hcHeRule"><div class="hcHeLabel"><span class="activityRowName">Favourite entities</span>' + en("favs") + "</div>" + Mi("Show as", "data-he-favs-as", ws() ? "strip" : "card", [["card", "Card"], ["strip", "Strip"]]) + (ws() ? "" : '<div class="hcHeLine"><span class="activityRowName">Title</span>' + Ra(Go("favsTitle"), "Title", 'data-he-flag="favsTitle"') + "</div>") + '<ul class="tfTrayList hcHeList" data-he-list="favs">' + (t.map(e).join("") || '<li class="tfTrayNote">No favourites yet.</li>') + '</ul><button class="pill tfTrayAdd hcAddBtn" type="button" data-he-add aria-expanded="' + Za + '">' + Os + '<span>Add favourite</span></button><div class="tfTrayPick" data-he-pick' + (Za ? "" : " hidden") + '><input class="addInput" type="search" placeholder="Search devices" aria-label="Search devices" autocomplete="off" data-he-search value="' + F(o) + '"><ul class="tfTrayList">' + (Za ? Rl(o, (W) => qd.test(W), new Set(t), "data-he-pick-id") : "") + '</ul></div><hr class="hcHeRule"><div class="hcHeLine"><span class="activityRowName">Suggested entities</span>' + en("suggest") + Ra(Bn(), "Suggested entities", "data-he-suggest") + "</div>",
      sums: '<div class="hcHeLine"><span class="activityRowName">Show summaries</span>' + en("sums") + Ra(((I = _t.home) == null ? void 0 : I.sums) !== !1, "Show summaries", 'data-he-card="sums"') + "</div>" + Mi("Width", "data-he-sums-width", jd() ? "fit" : "match", [["match", "Match the cards"], ["fit", "Fit the summaries"]]) + '<hr class="hcHeRule"><ul class="tfTrayList hcHeList" data-he-list="sums">' + zd().map(a).join("") + "</ul>",
      areas: '<p class="tfTrayNote">Which areas show on Home. Drag to change their order, here and on the custom dashboard.</p><ul class="tfTrayList hcHeList" data-he-list="areas">' + ml().map(d).join("") + "</ul>"
    };
    _e.querySelector("[data-he-body]").innerHTML = // the note about the areas page first (Matt, 12 Nov: "to the top of the rollover"), as Home Assistant's dialog has it
    '<p class="tfTrayNote hcHeAreasNote">You can rearrange your floors and areas in the order that best represents your house on the <button type="button" class="hcHeLink" data-path="/config/areas/dashboard">areas page</button>.</p><div class="tabs rubberTabs hcTrayTabs" role="tablist" aria-label="Edit Home page"><div class="rubberIndicator" aria-hidden="true"></div>' + s.map(([W, B]) => '<button class="tab segBtn' + (W === Nn ? " active" : "") + '" type="button" role="tab" aria-selected="' + (W === Nn) + '" data-he-tab="' + W + '">' + B + "</button>").join("") + "</div>" + Uf(s, "data-he-go") + '<div class="hcHeTabBody" role="tabpanel">' + f[Nn] + "</div>", Nl(!1), ja(_e);
  }
  const In = (t) => {
    _t = { ..._t, ...t }, Wa(), Ne(), an();
  }, Ha = (t) => In({ home: { ..._t.home || {}, ...t } });
  function Fl(t) {
    on(), Lo = t, Za = !1, _e.classList.toggle("open", t), _e.toggleAttribute("inert", !t), u.classList.toggle("hcHomeEditing", t), m && O && Qe();
    const e = l("dashEditNav"), a = _e.querySelector(".tfTrayHead");
    e && t && (Ol = e.parentElement, a.appendChild(e)), e && !t && Ol && Ol.appendChild(e), e && (e.classList.toggle("active", t), e.setAttribute("aria-pressed", String(t)), e.setAttribute("aria-label", t ? "Done editing Home" : "Edit Home page"), e.title = t ? "Done" : "Edit", e.innerHTML = t ? Qh : Ns), t ? (Hl = JSON.stringify(_t), an(), On(_e, "Edit Home page", null)) : Hl && JSON.stringify(_t) !== Hl && Aa("Changes saved");
  }
  _e.innerHTML = '<div class="tfTrayInner"><div class="tfTrayHead">' + Yf + '<div class="activityTitle">Edit Home page</div></div><div class="hcHeBody" data-he-body></div></div>', u.appendChild(_e);
  let Zo = null;
  const uo = Object.assign(document.createElement("div"), { className: "card hcInfoPop", hidden: !0 });
  uo.setAttribute("role", "dialog"), u.appendChild(uo);
  function on() {
    Zo && (Zo.setAttribute("aria-expanded", "false"), Zo = null, uo.hidden = !0);
  }
  function Gd(t) {
    const e = Zo;
    if (on(), e === t) return;
    const [a, o] = Vd[t.dataset.info];
    uo.setAttribute("aria-label", a), uo.innerHTML = '<div class="hcInfoTitle">' + F(a) + '</div><div class="hcInfoText">' + o + '</div><a class="hcInfoMore" href="' + Xf + '" target="_blank" rel="noopener">Learn more</a>', uo.hidden = !1, Zo = t, t.setAttribute("aria-expanded", "true");
    const s = t.getBoundingClientRect(), c = uo.offsetWidth, d = uo.offsetHeight;
    uo.style.left = Math.max(8, Math.min(innerWidth - c - 8, s.left + s.width / 2 - c / 2)) + "px", uo.style.top = (s.bottom + 8 + d > innerHeight - 8 ? Math.max(8, s.top - 8 - d) : s.bottom + 8) + "px";
  }
  r.addEventListener("pointerdown", (t) => {
    Zo && !t.composedPath().some((e) => e === uo || e === Zo) && on();
  }, !0), r.addEventListener("keydown", (t) => {
    var e;
    if (t.key === "Escape") {
      if (Zo) {
        t.stopPropagation();
        const a = Zo;
        on(), a.focus();
        return;
      }
      if (Za) {
        t.stopPropagation(), Za = !1, an();
        return;
      }
      Lo && (t.stopPropagation(), Fl(!1), (e = l("dashEditNav")) == null || e.focus());
    }
  }, !0);
  const Jf = (t) => t.dataset.heList === "favs" ? la() : t.dataset.heList === "areas" ? ml().map((e) => e.id) : zd(), $d = (t, e) => t.dataset.heList === "favs" ? In({ favourites: e }) : t.dataset.heList === "areas" ? (In({ areaOrder: e }), Qe()) : Ha({ sumOrder: e });
  _e.addEventListener("keydown", (t) => {
    var f;
    const e = t.target.closest("[data-he-grip]");
    if (!e || !["ArrowUp", "ArrowDown"].includes(t.key)) return;
    t.preventDefault();
    const a = e.closest("[data-he-id]"), o = a.parentElement, s = Jf(o), c = s.indexOf(a.dataset.heId), d = c + (t.key === "ArrowUp" ? -1 : 1);
    d < 0 || d >= s.length || (s.splice(d, 0, s.splice(c, 1)[0]), $d(o, s), (f = _e.querySelector('[data-he-list="' + o.dataset.heList + '"] [data-he-id="' + CSS.escape(a.dataset.heId) + '"] [data-he-grip]')) == null || f.focus());
  }), _e.addEventListener("pointerdown", (t) => {
    const e = t.target.closest("[data-he-grip]");
    if (!e || t.button !== 0) return;
    const a = e.closest("[data-he-list]"), o = a.dataset.heList;
    jl(t, e.closest("[data-he-id]"), "heId", (s) => $d(a, s), (s) => _e.querySelector('[data-he-list="' + o + '"] [data-he-id="' + CSS.escape(s) + '"]'));
  }), _e.addEventListener("input", (t) => {
    if (t.target.matches("[data-he-search]")) {
      const e = t.target.selectionStart;
      an();
      const a = _e.querySelector("[data-he-search]");
      a.focus(), a.setSelectionRange(e, e);
    }
  }), _e.addEventListener("click", (t) => {
    var B, L, J, R;
    const e = t.target, a = e.closest("[data-info]");
    if (a) {
      Gd(a);
      return;
    }
    const o = e.closest("[data-he-go]");
    if (o) {
      Nn = o.dataset.heGo, Za = !1, on(), an(), On(_e, "Edit Home page", Nn, o.textContent);
      return;
    }
    if (e.closest("[data-tray-back]")) {
      on(), On(_e, "Edit Home page", null);
      return;
    }
    const s = e.closest("[data-he-tab]");
    if (s) {
      const q = _e.querySelector(".hcTrayTabs .rubberIndicator"), ot = { left: q.offsetLeft, width: q.offsetWidth };
      Nn = s.dataset.heTab, Za = !1, on(), an(), Nl(!0, ot), _e.querySelector(".tfTrayInner").scrollTop = 0;
      return;
    }
    if (e.closest("[data-he-welcome]")) {
      Ha({ welcome: !ul() });
      return;
    }
    const c = e.closest("[data-he-card]");
    if (c) {
      const q = c.dataset.heCard, ot = ["sums", "favs"].includes(q) ? ((B = _t.home) == null ? void 0 : B[q]) !== !1 : !!((L = _t.home) != null && L[q]);
      Ha({ [q]: !ot });
      return;
    }
    const d = e.closest("[data-he-favs-as]");
    if (d) {
      Ha({ favsAs: d.dataset.heFavsAs });
      return;
    }
    const f = e.closest("[data-he-sums-width]");
    if (f) {
      Ha({ sumsWidth: f.dataset.heSumsWidth });
      return;
    }
    const h = e.closest("[data-he-area-size]");
    if (h) {
      Ha({ areaSize: h.dataset.heAreaSize });
      return;
    }
    const y = e.closest("[data-he-area-layout]");
    if (y) {
      Ha({ areaLayout: y.dataset.heAreaLayout });
      return;
    }
    if (e.closest("[data-he-fit]")) {
      Ha({ fitTogether: !((J = _t.home) != null && J.fitTogether) });
      return;
    }
    const _ = e.closest("[data-he-cards-as]");
    if (_) {
      Ha({ cardsAs: _.dataset.heCardsAs });
      return;
    }
    const k = e.closest("[data-he-flag]");
    if (k) {
      const q = k.dataset.heFlag;
      Ha({ [q]: !Go(q) }), q === "favsTitle" && Ka();
      return;
    }
    if (e.closest("[data-he-suggest]")) {
      In({ suggest: !Bn() });
      return;
    }
    const C = e.closest("[data-he-area]");
    if (C) {
      const q = new Set(((R = _t.home) == null ? void 0 : R.areasOff) || []), ot = C.dataset.heArea;
      q.has(ot) ? q.delete(ot) : q.add(ot), Ha({ areasOff: [...q] });
      return;
    }
    const A = e.closest("[data-he-sum]");
    if (A) {
      const q = A.dataset.heSum, ot = !nl(q), Bt = _t.home || {};
      Ha(Zh.includes(q) ? { shownSums: ot ? [...Bt.shownSums || [], q] : (Bt.shownSums || []).filter((Dt) => Dt !== q) } : { hiddenSums: ot ? (Bt.hiddenSums || []).filter((Dt) => Dt !== q) : [...Bt.hiddenSums || [], q] });
      return;
    }
    const I = e.closest("[data-he-remove]");
    if (I) {
      In({ favourites: la().filter((q) => q !== I.dataset.heRemove) });
      return;
    }
    if (e.closest("[data-he-add]")) {
      Za = !Za, an(), Za && _e.querySelector("[data-he-search]").focus({ preventScroll: !0 });
      return;
    }
    const W = e.closest("[data-he-pick-id]");
    W && (Za = !1, _e.querySelector("[data-he-search]").value = "", In({ favourites: [...la(), W.dataset.hePickId] }));
  });
  function Oe() {
    var _, k, C;
    const t = Ca && u.classList.contains("tfBoard");
    if (Yt.classList.toggle("open", t), Yt.classList.toggle("tucked", t && Ao), Yt.toggleAttribute("inert", !t), t || (Yo = !1), Jd(), !t) return;
    const e = Yt.querySelector("[data-tray-tuck]");
    e.innerHTML = Ao ? Hc : Vc, e.setAttribute("aria-expanded", String(!Ao)), e.setAttribute("aria-label", Ao ? "Show the edit tray" : "Tuck the edit tray away");
    const a = de().hidden.filter((A) => !jo.includes(A) && Jr().some((I) => I.key === A)), o = (A, I) => '<button class="tfTrayCard" type="button" data-tray-card="' + F(A) + '" aria-label="' + F(Ya(A)) + ": drag it onto the board, or press to " + I + '"><span class="tfTrayGrip" aria-hidden="true">' + Ii + "</span>" + F(Ya(A)) + "</button>", s = a.filter((A) => !Fo.includes(A)), c = Fo.filter((A) => a.includes(A));
    ho("welcome", '<div class="hcHeLine"><span class="activityRowName">Welcome message</span>' + en("welcome") + '<button class="switch' + (de().welcome ? " on" : "") + '" type="button" role="switch" aria-checked="' + !!de().welcome + '" aria-label="Welcome message" data-dash-welcome></button></div><div class="hcHeLine"><span class="activityRowName">Show summaries</span><button class="switch' + ((_ = _t.dash) != null && _.sumsOff ? "" : " on") + '" type="button" role="switch" aria-checked="' + !((k = _t.dash) != null && k.sumsOff) + '" aria-label="Show summaries" data-dash-sums></button></div>'), requestAnimationFrame(() => El(!1)), ho("cards", '<div class="sectionLabel">Hidden and new cards</div>' + (s.length ? '<div class="tfTrayCards">' + s.map((A) => o(A, "put it back")).join("") + "</div>" : '<p class="tfTrayNote">Cards you hide, and new ones, wait here.</p>')), ho("weather", '<div class="sectionLabel">Weather</div>' + (c.length ? `<p class="tfTrayNote">The Weather page's widgets. Drag one onto the board, or press to add it.</p><div class="tfTrayCards">` + c.map((A) => o(A, "add it")).join("") + "</div>" : '<p class="tfTrayNote">Every weather widget is on the board.</p>')), ho("phone", '<div class="sectionLabel">Phone</div><p class="tfTrayNote">' + (de().phone ? "Phones have an order of their own." : "Phones follow the board's order.") + '</p><button class="pill tfTrayAdd" type="button" data-phone-toggle aria-pressed="' + Yo + '">' + (Yo ? "Hide the phone" : "Show the phone") + "</button>");
    const d = new Set(_t.favHidden || []), f = la(), h = [...f, ...[...d].filter((A) => !f.includes(A) && M[A])];
    ho("favs", h.map((A) => Kf(A, d.has(A), f.includes(A))).join("") || '<li class="tfTrayNote">No favourites yet.</li>'), Yt.querySelector('[data-pick="tiles"]').hidden = !Uo, Yt.querySelector("[data-tile-add]").setAttribute("aria-expanded", String(Uo)), Uo && ho("tilepick", Rl(Yt.querySelector("[data-tile-search]").value, (A) => Yn.includes(A.split(".")[0]), new Set(us()), "data-tile-pick")), Yt.querySelector('[data-tray="roompick"]').hidden = !ki, Yt.querySelector("[data-room-add]").setAttribute("aria-expanded", String(ki));
    const y = new Set(((C = _t.dash) == null ? void 0 : C.areasOff) || []);
    if (ho("areas", te(sa).map((A) => '<li class="hcHeRow" data-area-id="' + F(A.id) + '"><button class="tfTrayBtn hcHeGrip" type="button" data-area-grip aria-label="Move ' + F(A.name) + '. Use the up and down arrows">' + Ii + '</button><span class="tfIcon"><span class="tfAreaGlyph"' + ke("area:" + A.id, A.icon || "mdi:texture-box", A.name) + '></span></span><span class="activityRowName">' + F(A.name) + '</span><button class="switch' + (y.has(A.id) ? "" : " on") + '" type="button" role="switch" aria-checked="' + !y.has(A.id) + '" aria-label="Show ' + F(A.name) + ' in the Areas card" data-area-on="' + F(A.id) + '"></button></li>').join("")), ki) {
      const A = new Set(us());
      ho("roompick", te(sa).filter((I) => !A.has("room:" + I.id)).map((I) => '<li><button class="tfTrayPickItem" type="button" data-room-pick="' + F(I.id) + '"><span class="tfIcon"><span class="tfAreaGlyph"' + ke("area:" + I.id, I.icon || "mdi:texture-box", I.name) + '></span></span><span class="tfTrayName"><span class="activityRowName">' + F(I.name) + "</span></span></button></li>").join("") || '<li class="tfTrayNote">Every area is on the board.</li>');
    }
    Yt.querySelector('[data-pick="favs"]').hidden = !$o, Yt.querySelector("[data-fav-add]").setAttribute("aria-expanded", String($o)), $o && ho("pick", Rl(Yt.querySelector("[data-fav-search]").value, (A) => qd.test(A), new Set(la()), "data-fav-pick")), ho("favtitle", '<div><strong>Title</strong><div class="status">Favourites, at the top of the card.</div></div><button class="switch' + (ps() ? " on" : "") + '" type="button" role="switch" aria-checked="' + ps() + '" data-fav-title aria-label="Title"></button>'), ho("suggest", '<div><strong>Show suggestions</strong><div class="status">Fills the card after your favourites.</div></div><button class="switch' + (Bn() ? " on" : "") + '" type="button" role="switch" aria-checked="' + Bn() + '" data-fav-suggest aria-label="Show suggestions"></button>');
  }
  const rn = (t) => {
    _t = { ..._t, ...t }, Wa(), Ne(), Oe();
  };
  function Ud(t, e) {
    const a = _t, o = new Set(_t.favHidden || []);
    e ? o.delete(t) : o.add(t), rn({ favHidden: [...o] }), e ? Aa(wt(t) + " put back") : Aa(wt(t) + " hidden", vs(a));
  }
  const Qf = (t) => {
    const e = _t;
    rn({ favourites: la().filter((a) => a !== t), favHidden: (_t.favHidden || []).filter((a) => a !== t) }), Aa(wt(t) + " removed from favourites", vs(e));
  }, tm = (t) => {
    rn({ favourites: [...la().filter((e) => e !== t), t], favHidden: (_t.favHidden || []).filter((e) => e !== t) }), Aa(wt(t) + " added to favourites");
  };
  Yt.addEventListener("click", (t) => {
    var a, o, s;
    const e = t.target.closest("button");
    if (e) {
      if (e.hasAttribute("data-tray-tab")) {
        Hn = e.dataset.trayTab, El(!0), Yt.querySelector(".tfTrayInner").scrollTop = 0;
        return;
      }
      if (e.hasAttribute("data-tray-go")) {
        Hn = e.dataset.trayGo, El(!1), On(Yt, "Edit custom dashboard", Hn, Wd.find(([c]) => c === Hn)[1]);
        return;
      }
      if (e.hasAttribute("data-tray-back")) {
        On(Yt, "Edit custom dashboard", null);
        return;
      }
      if (e.hasAttribute("data-tray-done")) _l(!1);
      else if (e.hasAttribute("data-info")) Gd(e);
      else if (e.hasAttribute("data-dash-sums"))
        Xr({ ...gl(), hidden: gl().hidden.filter((c) => c !== "sums"), sumsOff: !((a = _t.dash) != null && a.sumsOff) }), Ne(), Oe();
      else if (e.hasAttribute("data-dash-welcome")) {
        const c = de();
        Xr({ ...c, welcome: !c.welcome }), Ne(), Oe();
      } else if (e.hasAttribute("data-tray-tuck"))
        Ao = !Ao, Oe();
      else if (e.hasAttribute("data-phone-toggle"))
        Yo = !Yo, Oe(), Yo && ((o = Ta.querySelector("[data-phone-key]")) == null || o.focus({ preventScroll: !0 }));
      else if (e.dataset.trayCard)
        t.detail === 0 && (Cl(e.dataset.trayCard), Oe());
      else if (e.dataset.favEye) Ud(e.dataset.favEye, e.getAttribute("aria-pressed") !== "true");
      else if (e.dataset.favRemove) Qf(e.dataset.favRemove);
      else if (e.hasAttribute("data-fav-add"))
        $o = !$o, Oe(), $o && Yt.querySelector("[data-fav-search]").focus({ preventScroll: !0 });
      else if (e.dataset.favPick) tm(e.dataset.favPick);
      else if (e.hasAttribute("data-tile-add"))
        Uo = !Uo, Oe(), Uo && Yt.querySelector("[data-tile-search]").focus({ preventScroll: !0 });
      else if (e.dataset.tilePick) Nd(e.dataset.tilePick);
      else if (e.hasAttribute("data-room-add"))
        ki = !ki, Oe();
      else if (e.dataset.roomPick) Nd("room:" + e.dataset.roomPick);
      else if (e.dataset.areaOn) {
        const c = new Set(((s = _t.dash) == null ? void 0 : s.areasOff) || []);
        c.has(e.dataset.areaOn) ? c.delete(e.dataset.areaOn) : c.add(e.dataset.areaOn), Xr({ ...de(), areasOff: [...c] }), Ne(), Oe();
      } else e.hasAttribute("data-fav-suggest") ? rn({ suggest: !Bn() }) : e.hasAttribute("data-fav-title") && (rn({ favsTitle: !ps() }), Ka());
    }
  }), Yt.addEventListener("input", (t) => {
    t.target.matches("[data-fav-search],[data-tile-search]") && Oe();
  });
  const Yd = (t) => {
    _t = { ..._t, areaOrder: t }, Wa(), Ne(), Oe();
  };
  Yt.addEventListener("keydown", (t) => {
    var d, f, h;
    const e = (f = (d = t.target).closest) == null ? void 0 : f.call(d, "[data-area-grip]");
    if (!e || !["ArrowUp", "ArrowDown"].includes(t.key)) return;
    t.preventDefault();
    const a = e.closest("[data-area-id]").dataset.areaId, o = te(sa).map((y) => y.id), s = o.indexOf(a), c = s + (t.key === "ArrowUp" ? -1 : 1);
    c < 0 || c >= o.length || (o.splice(c, 0, o.splice(s, 1)[0]), Yd(o), (h = Yt.querySelector('[data-area-id="' + CSS.escape(a) + '"] [data-area-grip]')) == null || h.focus());
  }), Yt.addEventListener("pointerdown", (t) => {
    const e = t.target.closest("[data-area-grip]");
    !e || t.button !== 0 || jl(t, e.closest("[data-area-id]"), "areaId", Yd, (a) => Yt.querySelector('[data-area-id="' + CSS.escape(a) + '"]'));
  });
  const Ko = window.visualViewport, ql = () => {
    if (!Ko) return;
    const t = Math.max(0, Math.round(window.innerHeight - Ko.height - Ko.offsetTop));
    Yt.style.bottom = t > 40 ? t + "px" : "";
  };
  Ko == null || Ko.addEventListener("resize", ql), Ko == null || Ko.addEventListener("scroll", ql), Yt.addEventListener("focusin", (t) => {
    var e, a;
    (a = (e = t.target).matches) != null && a.call(e, "input") && setTimeout(() => {
      ql(), t.target.scrollIntoView({ block: "center", behavior: "smooth" });
    }, 350);
  }), Yt.addEventListener("keydown", (t) => {
    var a, o;
    const e = !!((o = (a = t.target).closest) != null && o.call(a, '[data-pick="tiles"],[data-tile-add]'));
    t.key !== "Escape" || !(e ? Uo : $o) || (t.stopPropagation(), e ? Uo = !1 : $o = !1, Oe(), Yt.querySelector(e ? "[data-tile-add]" : "[data-fav-add]").focus({ preventScroll: !0 }));
  });
  function Zd(t, e, a, o) {
    t.preventDefault();
    const s = t.clientX, c = t.clientY;
    let d = null, f = 0;
    const h = Object.assign(document.createElement("div"), { className: "tfFavDrop" }), y = (k) => {
      if (!d) {
        if (Math.hypot(k.clientX - s, k.clientY - c) < 4) return;
        d = e.cloneNode(!0), d.classList.add("tfTrayGhost"), d.style.width = e.offsetWidth + "px", u.appendChild(d);
      }
      d.style.transform = "translate(" + (k.clientX - 24) + "px," + (k.clientY - 24) + "px)";
      const C = !Ao && k.clientX >= Yt.getBoundingClientRect().left;
      if (a === "card") {
        const W = O.getBoundingClientRect(), { w: B } = yr(O.clientWidth);
        ne = !C && k.clientX >= W.left && k.clientX <= W.right && k.clientY >= W.top + wr ? { key: o, col: Math.max(0, Math.floor((k.clientX - W.left) / (B + ge))), row: Math.max(0, Math.floor((k.clientY - W.top - wr) / Ua)), fromTray: !0 } : null, f || (f = requestAnimationFrame(() => {
          f = 0, Qe();
        }));
        return;
      }
      const A = O.querySelector(".tfDash-favs"), I = A == null ? void 0 : A.getBoundingClientRect();
      if (ga = null, I && !C && k.clientX >= I.left && k.clientX <= I.right && k.clientY >= I.top && k.clientY <= I.bottom) {
        let W = 1 / 0;
        A.querySelectorAll('[data-k^="fav:"]').forEach((B, L) => {
          const J = B.getBoundingClientRect(), R = Math.hypot(k.clientX - (J.left + J.width / 2), k.clientY - (J.top + J.height / 2));
          R < W && (W = R, ga = { i: L, r: J, after: k.clientX > J.left + J.width / 2 });
        }), ga || (ga = { i: 0, r: null, after: !1 });
      }
      ga != null && ga.r ? (h.isConnected || u.appendChild(h), Object.assign(h.style, { left: (ga.after ? ga.r.right : ga.r.left) - 2 + "px", top: ga.r.top + 8 + "px", height: ga.r.height - 16 + "px" })) : h.remove();
    }, _ = () => {
      if (window.removeEventListener("pointermove", y), window.removeEventListener("pointerup", _), window.removeEventListener("pointercancel", _), cancelAnimationFrame(f), d == null || d.remove(), h.remove(), a === "card") {
        if (!d) Cl(o);
        else if (ne != null && ne.fromTray) {
          Qe();
          const W = Ya(o) + Hd(o), B = de(), L = Qr();
          ne = null, Rn({ ...B, hidden: B.hidden.filter((J) => J !== o) }, L), Aa(W);
        }
        ne = null, Qe(), Ne(), Oe();
        return;
      }
      if (!ga) return;
      const k = new Set(_t.favHidden || []);
      k.delete(o);
      const C = la().filter((W) => W !== o), A = C.filter((W) => !k.has(W)), I = A[Math.min(ga.i + (ga.after ? 1 : 0), A.length)];
      C.splice(I ? C.indexOf(I) : C.length, 0, o), ga = null, rn({ favourites: C, favHidden: [...k] }), Aa(wt(o) + " put back");
    };
    window.addEventListener("pointermove", y), window.addEventListener("pointerup", _), window.addEventListener("pointercancel", _);
  }
  const Kd = {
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
  }, Xd = 128, em = 272, am = 0.8, om = { wx: "mdi:weather-partly-cloudy", areas: "mdi:home", favs: "mdi:star", act: "mdi:history", energy: "mdi:lightning-bolt", avg: "mdi:chart-line", aq: "mdi:air-filter", pollen: "mdi:flower-pollen", radar: "mdi:radar" }, Ta = Object.assign(document.createElement("aside"), { className: "tfMiniPhone" });
  Ta.setAttribute("aria-label", "Phone order"), Ta.innerHTML = '<div class="tfPhoneHead"><div class="activityTitle">Phone</div><button class="tfTrayBtn" type="button" data-phone-close aria-label="Close the phone">' + qc + '</button></div><p class="tfTrayNote" data-phone="note"></p><div class="tfPhoneScreen"><div class="tfPhoneList" data-phone="list"></div></div>', u.appendChild(Ta);
  let Wl = "";
  function Jd() {
    var f;
    const t = Yo && Ca && u.classList.contains("tfBoard") && !Ao;
    if (Ta.classList.toggle("open", t), Ta.toggleAttribute("inert", !t), !t) return;
    const e = bl().filter((h) => !de().hidden.includes(h.key)), a = e.length, o = (h) => Math.round(h * am * 10) / 10 + "px", s = (h, y) => {
      const _ = h.el.classList.contains("tfDac"), k = h.tile ? _ ? em : Xd : Kd[h.key] || Xd;
      return '<button class="tfPhoneBlock' + (h.tile ? " tile" : "") + '" type="button" data-phone-key="' + F(h.key) + '" style="min-height:' + o(k) + '" aria-label="' + F(Ya(h.key) + ", " + (y + 1) + " of " + a + ". Drag, or use the arrow keys, to move it") + '"><span class="tfIcon"' + (h.tile ? ke(h.key, za(h.key)) : ke(h.key, om[h.key])) + '></span><span class="tfPhoneName">' + F(Ya(h.key)) + "</span></button>";
    }, c = '<div class="tfPhoneTitle">' + F(((f = O.querySelector(".tfDashTitle")) == null ? void 0 : f.textContent) || "") + '</div><div class="tfPhoneBlock fixed" style="min-height:' + o(Kd.sums) + '"><span class="tfPhoneName">' + F(Ya("sums")) + "</span></div>" + e.map(s).join("");
    if (Ta.querySelector('[data-phone="note"]').innerHTML = de().phone ? 'Phones use this order. <button class="tfLinkBtn" type="button" data-phone-reset>Follow the board</button>' : "Phones follow the board. Drag a card to give them an order of their own.", c === Wl) return;
    Wl = c;
    const d = Ta.querySelector('[data-phone="list"]');
    d.innerHTML = c, ja(d);
  }
  function Qd(t, e) {
    var a;
    Xr({ ...de(), phone: t }), Oe(), e && ((a = Ta.querySelector('[data-phone-key="' + CSS.escape(e) + '"]')) == null || a.focus({ preventScroll: !0 }));
  }
  const Vl = () => [...Ta.querySelectorAll("[data-phone-key]")].map((t) => t.dataset.phoneKey);
  function rm(t, e) {
    t.preventDefault();
    const a = e.parentElement, o = Ta.querySelector(".tfPhoneScreen"), s = Vl().join();
    e.classList.add("moving");
    const c = (f) => {
      const h = o.getBoundingClientRect();
      f.clientY > h.bottom - 40 ? o.scrollTop += 12 : f.clientY < h.top + 40 && (o.scrollTop -= 12);
      const y = [...a.querySelectorAll("[data-phone-key]")].find((C) => {
        const A = C.getBoundingClientRect();
        return C !== e && f.clientX >= A.left && f.clientX <= A.right && f.clientY >= A.top && f.clientY <= A.bottom;
      });
      if (!y) return;
      const _ = y.getBoundingClientRect(), k = y.classList.contains("tile") ? f.clientX < _.left + _.width / 2 : f.clientY < _.top + _.height / 2;
      a.insertBefore(e, k ? y : y.nextSibling);
    }, d = () => {
      window.removeEventListener("pointermove", c), window.removeEventListener("pointerup", d), window.removeEventListener("pointercancel", d), e.classList.remove("moving");
      const f = Vl();
      Wl = "", f.join() !== s ? Qd(f) : Jd();
    };
    window.addEventListener("pointermove", c), window.addEventListener("pointerup", d), window.addEventListener("pointercancel", d);
  }
  Ta.addEventListener("pointerdown", (t) => {
    const e = t.target.closest("[data-phone-key]");
    e && t.button <= 0 && rm(t, e);
  }), Ta.addEventListener("click", (t) => {
    var a;
    const e = t.target.closest("button");
    if (e != null && e.hasAttribute("data-phone-close"))
      Yo = !1, Oe(), (a = Yt.querySelector("[data-phone-toggle]")) == null || a.focus({ preventScroll: !0 });
    else if (e != null && e.hasAttribute("data-phone-reset")) {
      const { phone: o, ...s } = de();
      Xr(s), Oe();
    }
  }), Ta.addEventListener("keydown", (t) => {
    var d, f, h, y;
    if (t.key === "Escape") {
      t.stopPropagation(), Yo = !1, Oe(), (d = Yt.querySelector("[data-phone-toggle]")) == null || d.focus({ preventScroll: !0 });
      return;
    }
    const e = (y = (h = (f = t.target).closest) == null ? void 0 : h.call(f, "[data-phone-key]")) == null ? void 0 : y.dataset.phoneKey, a = { ArrowUp: -1, ArrowLeft: -1, ArrowDown: 1, ArrowRight: 1 }[t.key];
    if (!e || !a) return;
    t.preventDefault();
    const o = Vl(), s = o.indexOf(e), c = s + a;
    c < 0 || c >= o.length || ([o[s], o[c]] = [o[c], o[s]], Qd(o, e));
  });
  function jl(t, e, a, o, s) {
    t.preventDefault();
    const c = Fe.drag, d = Ge(), f = 1 + c.lift / 100, h = [...e.parentElement.children].filter((St) => St.dataset[a]), y = h.indexOf(e), _ = h.map((St) => St.getBoundingClientRect()), k = h.length - 1, C = _[y].height + (h.length > 1 ? _[1].top - _[0].bottom : 0), A = (St) => _[St].top + _[St].height / 2, I = t.clientY, W = _[0].top - _[y].top, B = _[k].top - _[y].top;
    let L = 0, J = 0, R = 0, q = 1, ot = y, Bt = 0;
    e.classList.add("hcListDragging"), h.forEach((St) => {
      St !== e && (St.style.transition = d ? "none" : "transform " + c.gap + "ms " + qe.land);
    });
    const Dt = () => {
      if (Bt = requestAnimationFrame(Dt), d) {
        J = L, e.style.transform = "translateY(" + J + "px)";
        return;
      }
      R = Sc(R, L - J, c.pull / 100, c.keep / 100), J += R, q += (f - q) * 0.25;
      const St = Math.min(Math.abs(R) / 48, 1);
      e.style.transform = "translateY(" + J.toFixed(2) + "px) scale(" + (q * (1 - 0.063 * St)).toFixed(4) + "," + (q * (1 + 0.1 * St)).toFixed(4) + ")";
    };
    Bt = requestAnimationFrame(Dt);
    const jt = (St) => {
      L = Math.max(W, Math.min(B, St.clientY - I));
      const Zt = A(y) + L, re = h.filter((be, we) => we !== y && A(we) < Zt).length;
      re !== ot && (ot = re, h.forEach((be, we) => {
        be !== e && (be.style.transform = y < ot && we > y && we <= ot ? "translateY(" + -C + "px)" : ot < y && we >= ot && we < y ? "translateY(" + C + "px)" : "");
      }));
    }, gt = () => {
      window.removeEventListener("pointermove", jt), window.removeEventListener("pointerup", gt), window.removeEventListener("pointercancel", gt), cancelAnimationFrame(Bt);
      const St = e.getBoundingClientRect(), Zt = e.dataset[a];
      h.forEach((oa) => {
        oa.style.transition = "none", oa.style.transform = "";
      }), e.classList.remove("hcListDragging");
      const re = h.map((oa) => oa.dataset[a]);
      re.splice(ot, 0, re.splice(y, 1)[0]), o(re);
      const be = s(Zt) || e;
      if (requestAnimationFrame(() => h.forEach((oa) => {
        oa.style.transition = "";
      })), d) return;
      const we = be.getBoundingClientRect(), ee = St.top + St.height / 2 - (we.top + we.height / 2);
      be.classList.add("hcListLanding"), be.animate([{ transform: "translateY(" + ee + "px) scale(" + q + ")", filter: "drop-shadow(0 10px 30px rgba(0,0,0,.35))" }, { transform: "none", filter: "drop-shadow(0 0 0 rgba(0,0,0,0))" }], { duration: c.slide, easing: qe.land }).finished.then(() => {
        be.classList.remove("hcListLanding"), _c(be);
      }, () => be.classList.remove("hcListLanding"));
    };
    window.addEventListener("pointermove", jt), window.addEventListener("pointerup", gt), window.addEventListener("pointercancel", gt);
  }
  function nm(t, e) {
    jl(
      t,
      e,
      "trayFav",
      (a) => {
        const o = new Set(la());
        Bl.favs = null, rn({ favourites: a.filter((s) => o.has(s)) });
      },
      (a) => Yt.querySelector('[data-tray-fav="' + CSS.escape(a) + '"]')
    );
  }
  Yt.addEventListener("pointerdown", (t) => {
    if (t.button > 0) return;
    const e = t.target.closest("[data-tray-card]"), a = t.target.closest(".tfTrayFav");
    e ? Zd(t, e, "card", e.dataset.trayCard) : a && t.target.closest(".tfTrayGrip") ? nm(t, a) : a != null && a.classList.contains("off") && !t.target.closest("button") && Zd(t, a, "fav", a.dataset.trayFav);
  });
  function im(t) {
    if (!Ca || t.button !== 0 || t.target.closest("[data-board-more],.tfBoardMenu,.tfFavHides")) return;
    const e = t.target.closest(".tfBoardItem"), a = e && Jr().find((Dt) => Dt.el === e);
    if (!a || jo.includes(a.key)) return;
    const o = Kr.get(a.key), { w: s } = yr(O.clientWidth);
    if (!o) return;
    t.preventDefault(), Co();
    const c = t.clientX, d = t.clientY;
    let f = !1, h = 0;
    const y = Fe.drag, _ = Ge();
    let k = 0, C = 0, A = 0, I = 0, W = 0, B = 0, L = _ || y.stick === 0, J = 0;
    const R = (Dt, jt, gt, St) => {
      e.style.transform = "translate(" + A.toFixed(2) + "px," + I.toFixed(2) + "px) rotate(" + Dt.toFixed(2) + "deg) rotate(" + jt + "rad) scale(" + gt.toFixed(4) + "," + St.toFixed(4) + ") rotate(" + -jt + "rad)";
    }, q = () => {
      if (J = requestAnimationFrame(q), _) {
        A = k, I = C, R(0, 0, 1, 1);
        return;
      }
      if (!L) {
        const Zt = Math.min(Math.hypot(k, C) / Math.max(1, y.stick), 1);
        A = k * 0.35, I = C * 0.35, R(0, Math.atan2(C, k), 1 + 0.155 * Zt, 1 - 0.1 * Zt);
        return;
      }
      W = Sc(W, k - A, y.pull / 100, y.keep / 100), B = Sc(B, C - I, y.pull / 100, y.keep / 100), A += W, I += B;
      const Dt = Math.hypot(W, B), jt = Math.min(Dt / 48, 1), gt = Math.max(-5, Math.min(y.tilt, W * 0.32)), St = 1 + y.lift / 100;
      R(gt, Math.atan2(B, W), St * (1 + 0.1 * jt), St * (1 - 0.063 * jt));
    }, ot = (Dt) => {
      if (k = Dt.clientX - c, C = Dt.clientY - d, !f) {
        if (Math.hypot(k, C) < 4) return;
        f = !0, ne = { key: a.key, col: o.col, row: o.row }, e.classList.add("tfDragging", "mvDrag"), J = requestAnimationFrame(q);
      }
      !L && Math.hypot(k, C) > y.stick && (L = !0, W = k * 0.085, B = C * 0.085), ne.col = Math.round((o.x + k) / (s + ge)), ne.row = Math.round((o.y + C - wr) / Ua), h || (h = requestAnimationFrame(() => {
        h = 0, Qe();
      }));
    }, Bt = () => {
      var ee;
      if (window.removeEventListener("pointermove", ot), window.removeEventListener("pointerup", Bt), window.removeEventListener("pointercancel", Bt), !f) return;
      const Dt = (ue) => {
        ue.preventDefault(), ue.stopImmediatePropagation();
      };
      window.addEventListener("click", Dt, { capture: !0, once: !0 }), setTimeout(() => window.removeEventListener("click", Dt, { capture: !0 }), 300), cancelAnimationFrame(h), cancelAnimationFrame(J);
      const jt = e.getBoundingClientRect(), gt = a.key;
      e.style.transition = "none", Qe(), e.classList.remove("tfDragging", "mvDrag"), e.style.transform = "", ne = null, Rn(de(), Qr()), Qe(), Ne();
      const St = (ee = Jr().find((ue) => ue.key === gt)) == null ? void 0 : ee.el;
      if (requestAnimationFrame(() => {
        e.style.transition = "", St && (St.style.transition = "");
      }), !St || _) return;
      St.style.transition = "none";
      const Zt = St.getBoundingClientRect(), re = jt.left + jt.width / 2 - (Zt.left + Zt.width / 2), be = jt.top + jt.height / 2 - (Zt.top + Zt.height / 2);
      St.style.zIndex = "20", St.animate([{ transform: "translate(" + re + "px," + be + "px) scale(" + (1 + y.lift / 100) + ")" }, { transform: "none" }], { duration: y.slide, easing: qe.land }).finished.then(() => {
        St.style.zIndex = "", _c(St);
      }, () => {
        St.style.zIndex = "";
      });
    };
    window.addEventListener("pointermove", ot), window.addEventListener("pointerup", Bt), window.addEventListener("pointercancel", Bt);
  }
  function tp(t = !1) {
    const e = O == null ? void 0 : O.querySelector(".tfDashGraph svg[data-graph]");
    if (!(e != null && e.clientWidth)) return;
    const a = e.dataset.graph + "@" + e.clientWidth + "x" + e.clientHeight + "@" + Math.floor(Date.now() / 3e5);
    if (e.dataset.drawn === a) return;
    const o = !e.dataset.drawn;
    e.dataset.drawn = a;
    const s = cd.find((c) => c.id === e.dataset.graph);
    s ? pf(e, s).then(() => {
      (t || o) && hf(e);
    }) : Lp(e.dataset.graph, e).then(() => {
      t && ud(e);
    });
  }
  function ep() {
    var h, y, _;
    Gt = Ui.model(i(), { madeUp: !w }), ed(), M = Gt.states, M[(h = _t.sources) == null ? void 0 : h.grid] && (Gt.grid = _t.sources.grid), M[(y = _t.sources) == null ? void 0 : y.alarm] && (Gt.security.alarms = [_t.sources.alarm]), No.forEach((k, C) => {
      const A = M[C], I = (A == null ? void 0 : A.attributes) || {};
      if (!A || Date.now() - k.at > 2 * 60 * 1e3) {
        No.delete(C);
        return;
      }
      k.pos != null && A.state !== "opening" && A.state !== "closing" && Math.abs(Ma(C) - k.pos) < 1 && delete k.pos, k.tilt != null && Math.abs((I.current_tilt_position ?? -1) - k.tilt) < 1 && delete k.tilt, k.pos == null && k.tilt == null && No.delete(C);
    });
    const t = [];
    let e = 0;
    const a = $u();
    sa = a.filter((k) => k.room).map((k) => k.room), sa.some((k) => k.id === Jt) || (Jt = ((_ = sa[0]) == null ? void 0 : _.id) || null);
    const o = Me === "weather" ? { key: "weather", name: "Weather" } : Me && a.find((k) => k.key === Me);
    if (o || (Me = null), u.classList.toggle("tfAreaOpen", !!o), u.classList.toggle("tfWeatherOpen", (o == null ? void 0 : o.key) === "weather"), u.classList.toggle("tfDash", !o), Se = /* @__PURE__ */ new Map(), Gt.rooms.forEach((k) => [...k.actions, ...k.plugs, ...k.readings, ...k.openings, ...k.solar, ...k.plants.flatMap((C) => [C.id, ...C.readings])].forEach((C) => Se.set(C, k.name))), !o) return vf(t, ls());
    if (t.push({ key: "areahead", html: sm(o, ++e) }), o.key === "weather")
      return t.weather = ++e, t;
    const s = o.ids, c = o.room ? o.room.id : o.key, d = o.room;
    d != null && d.solar.length && t.push({ key: "energy:" + d.id, html: _n(d, ++e) }), d && (d.readings.length || d.power != null) && t.push({ key: "readings:" + d.id, html: ci(d, ++e) }), d == null || d.plants.forEach((k) => t.push({ key: "plant:" + k.id, html: Cn(k, ++e) }));
    const f = [...s, ...((d == null ? void 0 : d.plugs) || []).filter((k) => !s.includes(k))];
    return f.length && t.push({ key: "block:" + c, order: ++e, tiles: f.map((k) => ({ key: k, html: Tn(k) })) }), t;
  }
  const sm = (t, e) => '<div class="settingsHeader tfAreaHead" data-tf data-k="areahead" style="order:' + e + '"><button class="back" type="button" data-area-back aria-label="Back to the house">' + Hc + '</button><div class="settingsTitle">' + F(t.name) + "</div></div>";
  let ap = 0, op = null;
  const rp = (t) => t === "weather" ? ko.wx : t.startsWith("room:") && O.querySelector('.tfRoomTile[data-k="' + CSS.escape(t) + '"]') || O.querySelector(".tfAreas");
  function zl(t) {
    var e, a;
    Me || (ap = _i().scrollTop, op = ((e = rp(t)) == null ? void 0 : e.getBoundingClientRect().top) ?? null), Me = t, t.startsWith("room:") && (Jt = t.slice(5)), Ka(), _i().scrollTop = 0, (a = O.querySelector("[data-area-back]")) == null || a.focus({ preventScroll: !0 });
  }
  let Si = null;
  function lm(t, e) {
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
  function Gl() {
    var a;
    const t = Me;
    Me = null, Ka(), _i().scrollTop = ap, lm(() => rp(t), op);
    const e = t.startsWith("room:") ? O.querySelector('.tfRoomTile[data-k="' + CSS.escape(t) + '"]') || O.querySelector('.tfAreaPanel[data-area="' + CSS.escape(t.slice(5)) + '"]') : t === "weather" ? ko.wx.querySelector(".wbOpenPage") : O.querySelector('[data-k="sum:' + CSS.escape(t) + '"]');
    (a = (e == null ? void 0 : e.querySelector("[data-go]")) || e) == null || a.focus({ preventScroll: !0 });
  }
  const cm = (t) => t.wrap ? t.wrap(t.tiles.map((e) => e.html).join(""), t) : '<div class="tfBlock" data-tf data-k="' + F(t.key) + '" style="order:' + t.order + '"><div class="tfActions">' + t.tiles.map((e) => e.html).join("") + "</div></div>", np = (t) => t.map((e) => e.key + (e.tiles ? "(" + e.tiles.map((a) => a.key).join(",") + ")" : "")).join(";");
  function _i() {
    for (let t = u.parentElement || u.getRootNode().host; t; t = t.parentElement || t.getRootNode().host) {
      const e = getComputedStyle(t).overflowY;
      if ((e === "auto" || e === "scroll") && t.scrollHeight > t.clientHeight) return t;
    }
    return document.scrollingElement;
  }
  function ip(t) {
    const e = _i(), a = (f) => {
      const h = f.getBoundingClientRect();
      return h.height && h.bottom > 0 && h.top < window.innerHeight;
    }, o = [...O.children, ...O.querySelectorAll(".tfDashTiles > *")].find((f) => !f.matches(".tfDashTiles") && a(f)), s = o == null ? void 0 : o.dataset.k, c = o == null ? void 0 : o.getBoundingClientRect().top;
    t();
    const d = o != null && o.isConnected ? o : s && O.querySelector('[data-k="' + CSS.escape(s) + '"]');
    d != null && d.isConnected && c != null && (e.scrollTop += d.getBoundingClientRect().top - c);
  }
  function Ka() {
    if (!m || !O) return;
    const t = ep(), e = (s) => {
      var c;
      return (((c = s.closest("[data-k]")) == null ? void 0 : c.dataset.k) || "") + "|" + s.dataset.iconFor + "|" + (s.dataset.iconName || "");
    }, a = /* @__PURE__ */ new Map();
    O.querySelectorAll("[data-tf] [data-icon-for]").forEach((s) => {
      s.firstElementChild && (a.get(e(s)) || a.set(e(s), []).get(e(s))).push(s.firstElementChild);
    }), O.querySelectorAll("[data-tf]").forEach((s) => s.remove()), Ba.clear();
    const o = document.createElement("div");
    o.innerHTML = t.map((s) => s.tiles ? cm(s) : s.html).join(""), t.forEach((s) => s.tiles ? s.tiles.forEach((c) => Ba.set(c.key, c.html)) : Ba.set(s.key, s.html)), ei = np(t), o.querySelectorAll("[data-icon-for]").forEach((s) => {
      var d;
      const c = !s.firstElementChild && ((d = a.get(e(s))) == null ? void 0 : d.shift());
      c && s.appendChild(c);
    }), O.append(...o.children), Zi(t.weather), Ki(), kl.disconnect(), Qe(), ja(O), ac(O), Ht(O), dt(), Tp(), Wn(), yp(), bp(), requestAnimationFrame(it);
  }
  const sp = (t) => {
    var a;
    const e = r.activeElement && t.contains(r.activeElement) ? r.activeElement : null;
    return e && { label: e.getAttribute("aria-label"), act: (a = e.dataset) == null ? void 0 : a.act };
  }, $l = (t, e) => {
    var a;
    e && ((a = e.label && t.querySelector('[aria-label="' + CSS.escape(e.label) + '"]') || e.act && t.querySelector('[data-act="' + CSS.escape(e.act) + '"]')) == null || a.focus({ preventScroll: !0 }));
  };
  function Ul(t, e) {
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
    return [...t.children].forEach((d, f) => Ul(d, c[f])), t;
  }
  function lp(t, e) {
    const a = document.createElement("div");
    a.innerHTML = e;
    const o = sp(t), s = Ul(t, a.firstElementChild);
    ja(s), ac(s), Ht(s), $l(s, o);
  }
  function Ne() {
    !m || !O || ne || ip(dm);
  }
  function dm() {
    if (xo = !1, !O.querySelector("[data-tf]")) {
      Ka();
      return;
    }
    const t = ep();
    if (np(t) !== ei) {
      Ka();
      return;
    }
    const e = (a) => ye().some((o) => {
      const s = o.slice(o.indexOf("|") + 1);
      return a === s || a.endsWith(":" + s);
    });
    t.forEach((a) => (a.tiles || [a]).forEach((o) => {
      if (Ba.get(o.key) === o.html) return;
      if (e(o.key) || o.key === "areas" && oo) {
        xo = !0;
        return;
      }
      const s = O.querySelector('[data-k="' + CSS.escape(o.key) + '"]');
      s && (Ba.set(o.key, o.html), lp(s, o.html), o.key.startsWith("energy:") && Tp());
    })), Wn(), yp(), bp(), Et(), dt(), Re == null || Re.update(), He == null || He.forEach((a) => a.update()), u.classList.contains("tfDash") && hs(), requestAnimationFrame(it);
  }
  const Fn = {
    light: (t) => [["Brightness", t.brightness != null ? Math.round(t.brightness / 2.55) + "%" : null], ["Colour temperature", t.color_temp_kelvin ? Number(t.color_temp_kelvin).toLocaleString() + " K" : null], ["Colour mode", t.color_mode && zt(t.color_mode)]],
    climate: (t) => [["Current temperature", ze(t.current_temperature) + " °C"], ["Target", ze(t.temperature) + " °C"], ["Action", zt(t.hvac_action)]],
    cover: (t) => [["Position", t.current_position != null ? t.current_position + "% open" : null], ["Tilt", t.current_tilt_position != null ? t.current_tilt_position + "% open" : null]],
    humidifier: (t) => [["Current humidity", t.current_humidity + "%"], ["Target", t.humidity + "%"], ["Mode", zt(t.mode)]],
    media_player: (t) => [["Title", t.media_title], ["Artist", t.media_artist], ["Volume", t.volume_level != null ? Math.round(t.volume_level * 100) + "%" : null], ["Source", t.source]],
    vacuum: (t) => [["Battery", t.battery_level + "%"], ["Fan speed", zt(t.fan_speed)], ["Rooms", (t.rooms || []).join(", ") || null]],
    lock: (t) => [["Changed by", t.changed_by]],
    alarm_control_panel: (t) => [["Changed by", t.changed_by]],
    valve: (t) => [["Position", t.current_position != null ? t.current_position + "% open" : null]],
    fan: (t) => [["Speed", t.percentage != null ? t.percentage + "%" : null], ["Oscillating", t.oscillating != null ? t.oscillating ? "Yes" : "No" : null], ["Direction", t.direction && zt(t.direction)]],
    water_heater: (t) => [["Current temperature", t.current_temperature != null ? t.current_temperature + " °C" : null], ["Target", t.temperature != null ? t.temperature + " °C" : null], ["Mode", t.operation_mode && zt(t.operation_mode)], ["Away", t.away_mode && zt(t.away_mode)]],
    plant: (t) => [["Moisture", t.moisture + "%"], ["Light", Number(t.brightness).toLocaleString() + " lx"], ["Temperature", ze(t.temperature) + " °C"], ["Fertility", t.conductivity + " µS/cm"], ["Problems", t.problem === "none" ? "None" : zt(t.problem)]],
    weather: (t) => [["Temperature", t.temperature != null ? t.temperature + " " + (t.temperature_unit || "°C") : null], ["Humidity", t.humidity != null ? t.humidity + "%" : null], ["Wind", t.wind_speed != null ? t.wind_speed + " " + (t.wind_speed_unit || "km/h") : null], ["Pressure", t.pressure != null ? t.pressure + " " + (t.pressure_unit || "hPa") : null]]
  }, pm = (t) => bo(t) ? '<div class="tfMoreNote">Made up for this page</div>' : "";
  function hm(t, e = {}, a = !1) {
    return '<div class="tfMoreList">' + t.map((o) => '<div class="tfMoreGroup"><div class="tfMoreGroupName">' + F(o.name) + '</div><div class="tfMoreTiles' + (a ? " single" : "") + '">' + o.ids.map((s) => ol(s, e)).join("") + "</div></div>").join("") + "</div>";
  }
  const Ct = document.createElement("div");
  Ct.className = "tfMoreBackdrop", Ct.hidden = !0, u.appendChild(Ct);
  const fo = document.createElement("div");
  fo.className = "tfMoreBackdrop tfMoreUnder", fo.hidden = !0, u.insertBefore(fo, Ct);
  const Yl = (t, e) => {
    for (let a = t; a && a !== Ct; a = a.parentElement) {
      const o = getComputedStyle(a).overflowY;
      if ((o === "auto" || o === "scroll") && a.scrollHeight > a.clientHeight + 1 && (e < 0 ? a.scrollTop > 0 : a.scrollTop + a.clientHeight < a.scrollHeight - 1)) return !0;
    }
    return !1;
  };
  let Ci = null;
  Ct.addEventListener("touchstart", (t) => {
    Ci = { x: t.touches[0].clientX, y: t.touches[0].clientY };
  }, { passive: !0 }), Ct.addEventListener("touchmove", (t) => {
    var s, c;
    if (!Ci || t.touches.length > 1 || (c = (s = t.target).closest) != null && c.call(s, "input,textarea,select")) return;
    const e = t.touches[0], a = Ci.x - e.clientX, o = Ci.y - e.clientY;
    Ci = { x: e.clientX, y: e.clientY }, Math.abs(o) >= Math.abs(a) && !Yl(t.target, o) && t.preventDefault();
  }, { passive: !1 }), Ct.addEventListener("wheel", (t) => {
    var e, a;
    Math.abs(t.deltaX) > Math.abs(t.deltaY) && ((a = (e = t.target).closest) != null && a.call(e, "[data-more-pages]")) || Yl(t.target, t.deltaY) || t.preventDefault();
  }, { passive: !1 });
  const um = () => window.innerWidth <= 620;
  let ta = null;
  Ct.addEventListener("pointerdown", (t) => {
    const e = Ct.querySelector(".tfMorePair");
    !um() || !e || !e.contains(t.target) || !t.isPrimary || Ct._closing || t.target.closest("input,textarea,select,.tfDacPad,[data-cover-art],.tfPhys,.tfMoreSide,[data-drag],[data-blocks],.tfLightSpace") || (ta = { x: t.clientX, y: t.clientY, t: performance.now(), dy: 0, v: 0, pair: e, from: t.target, grab: t.target.matches(".tfMore") || !!t.target.closest(".tfMoreHead") });
  }, !0), Ct.addEventListener("pointermove", (t) => {
    if (!ta || !t.isPrimary) return;
    const e = t.clientY - ta.y, a = performance.now();
    if (!ta.on) {
      if (Math.abs(t.clientX - ta.x) > 8 || e < -8 || !ta.grab && Yl(ta.from, -1)) {
        ta = null;
        return;
      }
      if (e < 8) return;
      ta.on = !0;
      try {
        Ct.setPointerCapture(t.pointerId);
      } catch {
      }
    }
    ta.v = (e - ta.dy) / Math.max(1, a - ta.t), ta.dy = e, ta.t = a, ta.pair.style.transform = "translateY(" + Math.max(0, e) + "px)";
  });
  const cp = (t) => {
    if (!ta || !t.isPrimary) return;
    const e = ta;
    if (ta = null, !e.on) return;
    const a = (y) => {
      y.preventDefault(), y.stopImmediatePropagation();
    };
    window.addEventListener("click", a, { capture: !0, once: !0 }), setTimeout(() => window.removeEventListener("click", a, { capture: !0 }), 300);
    const o = t.type === "pointerup" && (e.dy > 120 || e.v > 0.5), s = "translateY(" + Math.max(0, e.dy) + "px)";
    if (e.pair.style.transform = "", !o || Ge()) {
      o ? cc() : e.pair.animate([{ transform: s }, { transform: "none" }], { duration: 320, easing: qe.spring });
      return;
    }
    const c = ht;
    Ct._closing = !0, Ct.style.pointerEvents = "none", Ct.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 220, easing: qe.exit, fill: "forwards" });
    const d = e.pair.animate([{ transform: s }, { transform: "translateY(calc(100% + 40px))" }], { duration: 220, easing: qe.exit, fill: "forwards" });
    let f = !1;
    const h = () => {
      f || (f = !0, Ct._closing = !1, Ct.style.pointerEvents = "", Ct.getAnimations().forEach((y) => y.cancel()), e.pair.getAnimations().forEach((y) => y.cancel()), ht === c && cc());
    };
    d.finished.then(h, h), setTimeout(h, 300);
  };
  Ct.addEventListener("pointerup", cp), Ct.addEventListener("pointercancel", cp);
  function Zl() {
    const t = Ct.querySelector(".tfMorePair"), e = Ct.querySelector(".tfMore");
    t == null || t.classList.toggle("over", window.innerWidth <= 620 || (window.innerWidth - e.offsetWidth) / 2 < 328);
  }
  window.addEventListener("resize", Zl, { passive: !0 }), m && ti();
  let To = [];
  const fm = (t) => t === "favourites" || t.startsWith("summary:") || t.startsWith("group:");
  function mm(t) {
    const e = (B, L = "") => '<div class="tfMoreHead">' + (ht != null && ht.back ? '<button class="tfBack" type="button" data-more-back aria-label="Back">' + Fh + "</button>" : "") + '<div class="activityTitle" id="tfMoreTitle">' + F(B) + "</div>" + L + '<button class="tfBack" type="button" data-more-close aria-label="Close">' + Oc + "</button></div>", a = (B, L) => '<div class="tfMoreNow"><div class="tfMoreState">' + F(B) + "</div></div>", o = hm;
    if (t === "favourites") {
      const B = la(), L = new Set(B), J = [{ name: "Starred", ids: B }, { name: "Home", ids: Gt.homeVacuums }, { name: "Security", ids: [...Gt.security.alarms, ...Gt.security.locks] }, ...Gt.rooms.map((R) => ({ name: R.name, ids: [...R.actions, ...R.plugs] }))].map((R, q) => q ? { ...R, ids: R.ids.filter((ot) => !L.has(ot)) } : R).filter((R) => R.ids.length);
      return [e("Favourites"), a(B.length ? B.length + " starred" : "None starred"), o(J, { star: !0 }, !0)];
    }
    const s = (B, { name: L = "", alert: J = !1, plain: R = !1 } = {}) => {
      const q = R ? [] : B.filter((Dt) => Yn.includes(Dt.split(".")[0])), ot = B.filter((Dt) => !q.includes(Dt)), Bt = (Dt) => Dt.startsWith("vacuum.") && $t(Dt).battery_level != null ? $t(Dt).battery_level + "%" : null;
      return '<div class="tfMoreGroup">' + (L ? '<div class="tfMoreGroupName">' + F(L) + "</div>" : "") + '<div class="tfMoreActions">' + q.map((Dt) => Tn(Dt, !0)).join("") + ot.map((Dt) => ol(Dt, { plain: R, alert: J, say: R ? Bt(Dt) : null })).join("") + "</div></div>";
    };
    if (t.startsWith("summary:")) {
      const B = ls().find((q) => q.key === t.slice(8));
      if (!B) return null;
      const L = B.key === "light" ? (B.groups || []).flatMap((q) => q.ids) : [], J = L.some((q) => {
        var ot;
        return ((ot = M[q]) == null ? void 0 : ot.state) === "on";
      }), R = L.length ? '<button class="primary" type="button" data-acts="' + zr(L.map((q) => ["light", J ? "turn_off" : "turn_on", q])) + '">' + (J ? "Turn all off" : "Turn all on") + "</button>" : "";
      return [e(B.name), '<div class="tfMoreNowRow">' + a(B.value) + R + "</div>", ...(B.groups || []).map((q) => s(q.ids, { name: q.name === B.name ? "" : q.name, alert: q.alert, plain: B.plain }))];
    }
    if (t.startsWith("group:")) {
      const [, B, L] = t.split(":"), J = Gt.rooms.find((ot) => ot.id === B), R = J && qt(J).find((ot) => ot.key === L);
      if (!R) return null;
      const q = R.acts ? '<button class="primary" type="button" data-acts="' + zr(R.acts) + '">' + (R.on ? "Turn all off" : "Turn all on") + "</button>" : "";
      return [e(J.name + " " + R.label.toLowerCase()), '<div class="tfMoreNowRow">' + a(R.value) + q + "</div>", s(Wt(J, L))];
    }
    const c = t.split(".")[0], d = M[t], f = Yn.includes(c) || Ni.includes(c) ? Rt(t) : Kl(t), h = Om(t), y = [...h ? h.pages.map((B) => ({ name: B.name, svg: B.svg, tabs: B.tabs, html: B.space + '<div class="tfMoreCtl"' + pr(t).replace(" data-light", "") + ">" + B.rows.filter(Boolean).join("") + "</div>" })) : [{ name: "Control", svg: da, ...kr(t) ? { tabs: fp() } : {}, html: wm(t) + (kr(t) ? xs(t) : "") + (c === "plant" ? $m(t).join("") : "") + f.sections.filter(Boolean).join("") }], { name: "Info", svg: Wc, html: Vm(t) }];
    ht && ht.page == null && (ht.page = 0), ht && (ht.pages = y.length);
    const _ = (ht == null ? void 0 : ht.page) || 0, k = (ht == null ? void 0 : ht.mode) || "", C = y.length - 1, A = !!(h != null && h.infoButton), I = y.flatMap((B, L) => (A && L === C ? [] : B.tabs || [{ name: B.name, svg: B.svg }]).map((J) => ({ ...J, page: L }))), W = (B) => B.page === _ && (B.mode == null || B.mode === k);
    return [
      bm(t, f),
      '<div class="tfMorePages' + (h ? " tfMorePop" : "") + (k && _ === 0 ? " tfMoreHold" : "") + '" data-more-pages>' + y.map((B) => '<section class="tfMorePage" aria-label="' + B.name + '" data-mode="' + k + '">' + B.html + "</section>").join("") + "</div>",
      // the pages' icons in place of their dots (Matt, 12 Nov): Control's sliders and Info's (i); a light's Colour its palette first
      // a light's switch at the foot's left, opposite its (i) (Matt, 2 Dec); the head's icon still turns it on and off too
      (A ? '<div class="tfMoreFoot">' + (c === "light" ? '<button class="switch tfMoreFootSwitch' + ((d == null ? void 0 : d.state) === "on" ? " on" : "") + '" type="button" role="switch" aria-checked="' + ((d == null ? void 0 : d.state) === "on") + '" aria-label="' + F(wt(t)) + '" data-act="' + Pt("light", "toggle", t) + '"></button>' : '<span class="tfMoreFootGap"></span>') : "") + (I.length ? '<div class="tfMoreDots tfMorePageIcons" data-n="' + I.length + '" role="tablist" aria-label="' + (A ? "Views" : "Pages") + '"><div class="rubberIndicator" aria-hidden="true"></div>' + I.map((B) => '<button type="button" role="tab" aria-selected="' + W(B) + '" aria-label="' + B.name + '" title="' + B.name + '" data-more-page="' + B.page + '"' + (B.mode != null ? ' data-more-mode="' + B.mode + '"' : "") + (W(B) ? "" : ' tabindex="-1"') + ">" + B.svg + "</button>").join("") + "</div>" : "") + /* when the tabs don't fit the foot (a phone, four views): one button shows the view you're on, and a menu rises
         from it with each view's icon and name (Matt, 3 Dec: "a drop-up menu where you click on it and it would show
         the options"). CSS picks the pill or this by the foot's width */
      (I.length > 2 ? '<div class="tfMoreDrop" data-n="' + I.length + '"><button class="tfMoreDropBtn" type="button" aria-haspopup="listbox" aria-expanded="false" aria-label="' + (A ? "Views" : "Pages") + '"><span class="tfMoreDropNow">' + (I.find(W) || I[0]).svg + "</span>" + cb + '</button><div class="tfMoreDropMenu" role="listbox" aria-label="' + (A ? "Views" : "Pages") + '">' + I.map((B) => '<button type="button" role="option" aria-selected="' + W(B) + '" data-more-page="' + B.page + '"' + (B.mode != null ? ' data-more-mode="' + B.mode + '"' : "") + ">" + B.svg + "<span>" + F(B.name) + "</span></button>").join("") + "</div></div>" : "") + (A ? '<button class="tfMoreInfoBtn" type="button" aria-label="Info" title="Info" aria-pressed="' + (_ === C) + '" data-more-page="' + C + '" data-more-toggle>' + Wc + "</button></div>" : "")
    ];
  }
  const gm = (t, e) => {
    const a = t.split(".")[0], o = M[t], s = o.attributes;
    if (a === "light") return We(t);
    const c = a === "climate" ? zt(s.hvac_action || o.state) : a === "humidifier" ? zt(s.action || o.state) : a === "water_heater" ? zt(s.operation_mode || o.state) : a === "fan" && o.state === "on" && s.percentage != null ? s.percentage + "%" : (a === "valve" || a === "cover") && s.current_position != null && o.state !== "closed" ? s.current_position + "%" : We(t);
    return [e, c].filter(Boolean).join(" · ");
  };
  function bm(t, e, a) {
    var d, f, h, y, _;
    const o = (d = Gt.areaOf) == null ? void 0 : d.call(Gt, t), s = o && (((f = Gt.rooms.find((k) => k.id === o)) == null ? void 0 : f.name) || ((_ = (y = (h = i()) == null ? void 0 : h.areas) == null ? void 0 : y[o]) == null ? void 0 : _.name)) || "", c = e.button ? Ur(t, e) : '<div class="tfIcon"' + ke(t, e.icon) + "></div>";
    return '<div class="tfMoreHead tfMoreTileHead' + (e.on ? " on" : "") + '"' + (e.tone ? ' data-tone="' + e.tone + '"' : "") + pr(t) + ">" + (ht != null && ht.back ? '<button class="tfBack" type="button" data-more-back aria-label="Back">' + Fh + "</button>" : "") + c + '<div class="tfName"><span class="activityRowName" id="tfMoreTitle">' + F(wt(t)) + '</span><span class="activityRowMeta">' + F(gm(t, s)) + '</span></div><button class="tfBack" type="button" data-more-close aria-label="Close">' + Oc + "</button></div>";
  }
  const vm = ["lock", "alarm_control_panel", "switch", "input_boolean", "fan", "valve", "media_player", "automation", "script", "scene", "button"];
  function Kl(t) {
    var s;
    const e = t.split(".")[0], a = ((s = M[t]) == null ? void 0 : s.state) === "on", o = Ni.includes(e) ? { act: Pt(e, "toggle", t), label: "Turn " + wt(t) + (a ? " off" : " on") } : e === "scene" || e === "script" ? { act: Pt(e, "turn_on", t), label: "Run " + wt(t) } : null;
    return { sections: [], on: a, button: o, icon: za(t) };
  }
  function wm(t) {
    const e = t.split(".")[0];
    if (vm.includes(e) || e === "light" && !Z(t)) {
      const s = Yn.includes(e) ? Rt(t) : Kl(t);
      return s != null && s.button ? '<div class="tfMoreSpace tfMoreSwitch' + (s.on ? " on" : "") + '"' + (s.tone ? ' data-tone="' + s.tone + '"' : "") + pr(t) + ">" + Ur(t, s) + "</div>" : "";
    }
    if (e === "cover") return '<div class="tfMoreSpace tfMoreFill"><div data-cover-art="' + F(t) + '"></div></div>';
    if (e === "light" && Z(t)) return '<div class="tfMoreSpace tfMoreFill"><div class="tfDacPad" data-dac="more:' + F(t) + '"></div></div>';
    const { big: a, lines: o } = Wm(t);
    return '<div class="tfMoreSpace"><div class="tfMoreBig' + (Ot("pos", t) != null ? " live" : "") + '"><span class="tfMoreNum">' + F(a[0]) + "</span>" + (a[1] ? '<span class="tfMoreUnit">' + F(a[1]) + "</span>" : "") + '</div><div class="tfMoreFacts">' + o.map(([s, c]) => '<div class="tfMoreFact"><span>' + F(s) + "</span><span>" + F(c) + "</span></div>").join("") + "</div></div>";
  }
  const ym = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19,1L17.74,3.75L15,5L17.74,6.26L19,9L20.25,6.26L23,5L20.25,3.75M9,4L6.5,9.5L1,12L6.5,14.5L9,20L11.5,14.5L17,12L11.5,9.5M19,15L17.74,17.74L15,19L17.74,20.25L19,23L20.25,20.25L23,19L20.25,17.74"/></svg>', xm = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.5,12A1.5,1.5 0 0,1 16,10.5A1.5,1.5 0 0,1 17.5,9A1.5,1.5 0 0,1 19,10.5A1.5,1.5 0 0,1 17.5,12M14.5,8A1.5,1.5 0 0,1 13,6.5A1.5,1.5 0 0,1 14.5,5A1.5,1.5 0 0,1 16,6.5A1.5,1.5 0 0,1 14.5,8M9.5,8A1.5,1.5 0 0,1 8,6.5A1.5,1.5 0 0,1 9.5,5A1.5,1.5 0 0,1 11,6.5A1.5,1.5 0 0,1 9.5,8M6.5,12A1.5,1.5 0 0,1 5,10.5A1.5,1.5 0 0,1 6.5,9A1.5,1.5 0 0,1 8,10.5A1.5,1.5 0 0,1 6.5,12M12,3A9,9 0 0,0 3,12A9,9 0 0,0 12,21A1.5,1.5 0 0,0 13.5,19.5C13.5,19.11 13.35,18.76 13.11,18.5C12.88,18.23 12.73,17.88 12.73,17.5A1.5,1.5 0 0,1 14.23,16H16A5,5 0 0,0 21,11C21,6.58 16.97,3 12,3Z"/></svg>', km = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="5" width="14" height="14" rx="4"/></svg>', Mm = ["light", "climate", "fan", "humidifier", "water_heater", "alarm_control_panel", "cover", "lock", "valve", "switch", "input_boolean"], Do = (t, e) => '<div class="tfMoreField"><div class="tfMoreLabel">' + F(t) + "</div>" + e + "</div>", Xa = (t, e) => fa("tfSeg", t, e), Xl = (t, e, a, o, s, c) => '<div class="tfBar tfPopBar ' + t + '" role="slider" tabindex="0" aria-label="' + F(o) + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + Math.round(a) + '" aria-valuetext="' + F(s) + '" data-drag="' + F(t + "|" + e) + '"><i style="width:' + Math.max(0, Math.min(100, a)) + '%"><output class="tfBarVal">' + F(s) + "</output></i>" + (c ? '<span class="tfBarIcon"' + ke("", c, o) + "></span>" : "") + "</div>", qn = (t, e) => '<div class="tfMoreSpace tfMoreSwitch' + (e.on ? " on" : "") + '"' + (e.tone ? ' data-tone="' + e.tone + '"' : "") + pr(t) + ">" + Ur(t, e) + "</div>", Jl = (t, e, a) => '<div class="tfMoreSpace"><div class="tfMoreBig"><span class="tfMoreNum">' + F(t) + "</span>" + (e ? '<span class="tfMoreUnit">' + F(e) + "</span>" : "") + '</div><div class="tfMoreFacts">' + a.filter(([, o]) => o != null && o !== "").map(([o, s]) => '<div class="tfMoreFact"><span>' + F(o) + "</span><span>" + F(s) + "</span></div>").join("") + "</div></div>", dp = () => '<input class="tfMoreCode" type="password" inputmode="numeric" autocomplete="off" placeholder="Code" aria-label="Code" data-code value="' + F((ht == null ? void 0 : ht.code) || "") + '">', ys = (t, e, a, o, s) => ({ label: o, pressed: s, html: null, coded: [t, e, a].join("|") }), pp = (t, e) => '<div class="tfSeg" role="group" aria-label="' + F(t) + '">' + e.map((a) => '<button type="button" data-coded="' + F(a.coded) + '" aria-pressed="' + !!a.pressed + '">' + F(a.label) + "</button>").join("") + "</div>", hp = (t, e, a) => Xa(wt(t), [{ label: "Off", act: Pt(e, "turn_off", t), pressed: !a }, { label: "On", act: Pt(e, "turn_on", t), pressed: a }]), xr = /* @__PURE__ */ new Map(), Sm = [0, 33, 67, 100], _m = [{ label: "Off", a: 180 }, { label: "Low", a: 240 }, { label: "Medium", a: 300 }, { label: "High", a: 360 }];
  function kr(t, e = "phys") {
    if (!E || !M[t]) return null;
    const a = t.split(".")[0], o = M[t].attributes, s = N === "rocker" ? "rocker" : "toggle";
    return a === "light" ? e === "physon" ? s : Nr(t).some((c) => c !== "onoff") ? "lightdial" : s : a === "climate" ? Number.isFinite(Number(o.temperature)) ? "dial" : null : a === "fan" ? o.percentage != null ? "rotary" : s : ["switch", "input_boolean", "lock", "automation", "siren"].includes(a) ? s : a === "cover" ? o.current_position == null ? s : null : a === "valve" ? "guarded" : a === "scene" || a === "script" || a === "button" ? "push" : null;
  }
  const xs = (t, e = "phys") => '<div class="tfMoreSpace tfPhys" data-pv="' + e + '" data-phys="' + F(t) + '"></div>', Ql = (t) => {
    const e = t.split(".")[0], a = M[t].state;
    return e === "lock" ? a === "locked" : e === "cover" ? a !== "closed" : a === "on";
  }, up = (t, e, a) => (t === "lock" ? Ye("lock", a ? "lock" : "unlock", e) : t === "cover" ? Ye("cover", a ? "open_cover" : "close_cover", e) : Ye(t, a ? "turn_on" : "turn_off", e)).catch(() => {
  }), Cm = (t) => t === "lock" ? ["Locked", "Unlocked"] : t === "cover" ? ["Open", "Closed"] : ["On", "Off"], Am = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21,16.5C21,16.88 20.79,17.21 20.47,17.38L12.57,21.82C12.41,21.94 12.21,22 12,22C11.79,22 11.59,21.94 11.43,21.82L3.53,17.38C3.21,17.21 3,16.88 3,16.5V7.5C3,7.12 3.21,6.79 3.53,6.62L11.43,2.18C11.59,2.06 11.79,2 12,2C12.21,2 12.41,2.06 12.57,2.18L20.47,6.62C20.79,6.79 21,7.12 21,7.5V16.5M12,4.15L6.04,7.5L12,10.85L17.96,7.5L12,4.15M5,15.91L11,19.29V12.58L5,9.21V15.91M19,15.91V9.21L13,12.58V19.29L19,15.91Z"/></svg>', fp = (t) => [{ name: "Physical", svg: Am, mode: "phys" }, ...t != null && t.length ? t : [{ name: "Control", svg: da, mode: "" }]], Lm = (t) => t <= 0 ? 0 : t <= 33 ? 1 : t <= 67 ? 2 : 3;
  function Ai(t, e) {
    const a = M[t], o = a.attributes, s = a.state === "on";
    return e === "fader" ? [s ? ro(a) / 100 : 0] : e === "dial" ? [Number(o.temperature), Number.isFinite(Number(o.current_temperature)) ? Number(o.current_temperature) : null] : e === "rotary" ? [s ? Lm(Number(o.percentage) || 0) : 0] : e === "guarded" ? [a.state === "open" || a.state === "opening"] : [Ql(t)];
  }
  function Tm(t, e, a = "phys") {
    const o = document.createElement("div");
    o.className = "tfMoreSpace tfPhys";
    const s = t.split(".")[0], c = M[t].attributes, d = { id: t, kind: e, pv: a, el: o, quiet: 0, timers: {} }, f = (C, A = 260, I = "one") => {
      d.quiet = performance.now() + 2500, clearTimeout(d.timers[I]), d.timers[I] = setTimeout(C, A);
    }, h = { camera: S, fill: D === "fill", label: wt(t) };
    if (e === "push" && (d.ctl = new $g(o, { ...h, onChange: () => Ye(s, s === "button" ? "press" : "turn_on", t).catch(() => {
    }) })), e === "rocker" && (d.ctl = new Rc(o, { ...h, on: Ql(t), onChange: (C) => f(() => up(s, t, C), 0) })), e === "toggle" && (d.ctl = new Bh(o, { ...h, on: Ql(t), labels: Cm(s), onChange: (C) => f(() => up(s, t, C), 0) })), e === "lightdial") {
      const C = vp(o, h, t, (A, I) => f(() => Em(t, A, I).catch(() => {
      }), A === "bright" ? 260 : 300, A));
      d.ctls = C.ctls, d.sync = C.sync;
    }
    if (e === "fader" && (d.ctl = new Ug(o, { ...h, value: Ai(t, e)[0], onChange: (C) => f(() => (Math.round(C * 100) ? Ye("light", "turn_on", t, { brightness_pct: Math.round(C * 100) }) : Ye("light", "turn_off", t)).catch(() => {
    })) })), e === "dial") {
      const [C, A] = Ai(t, e), I = Number(c.min_temp), W = Number(c.max_temp);
      d.ctl = new Eh(o, { ...h, value: C, now: A ?? C, min: Number.isFinite(I) ? I : 7, max: Number.isFinite(W) ? W : 35, onChange: (B) => f(() => Ye("climate", "set_temperature", t, { temperature: B }).catch(() => {
      }), 450) });
    }
    e === "rotary" && (d.ctl = new Yg(o, { ...h, positions: _m, index: Ai(t, e)[0], onChange: (C) => f(() => (C ? Ye("fan", "set_percentage", t, { percentage: Sm[C] }) : Ye("fan", "turn_off", t)).catch(() => {
    })) })), e === "guarded" && (d.ctl = new Zg(o, { ...h, on: Ai(t, e)[0], onChange: (C) => f(() => Ye("valve", C ? "open_valve" : "close_valve", t).catch(() => {
    }), 0) })), d.ctls || (d.ctls = [d.ctl], d.sync = () => d.ctl.show(...Ai(t, e))), d.fit = () => d.ctls.forEach((C) => {
      const A = C.svg.parentElement.getBoundingClientRect();
      C.setBox(A.width, A.height);
    });
    const y = new ResizeObserver(d.fit);
    d.ctls.forEach((C) => y.observe(C.svg.parentElement)), d.ro = y;
    const _ = "phys|" + t;
    o.addEventListener("pointerdown", () => {
      ua.add(_), Vt(_);
    });
    const k = () => {
      ua.has(_) && (ua.delete(_), xo && Ne());
    };
    return o.addEventListener("pointerup", k), o.addEventListener("pointercancel", k), d;
  }
  function mp(t) {
    t.querySelectorAll("[data-phys]").forEach((e) => {
      const a = e.dataset.phys, o = e.dataset.pv || "phys", s = kr(a, o), c = a + "|" + o;
      if (!s) {
        e.remove();
        return;
      }
      let d = xr.get(c);
      (!d || d.kind !== s) && (d = Tm(a, s, o), xr.set(c, d)), d.el.dataset.pv = o, e.replaceWith(d.el), d.fit(), gp(d);
    });
  }
  function gp(t) {
    !M[t.id] || performance.now() < t.quiet || t.sync();
  }
  const bp = () => {
    xr.forEach((t, e) => {
      var a;
      t.el.isConnected ? gp(t) : ((a = t.ro) == null || a.disconnect(), xr.delete(e));
    });
  }, Dm = {
    bright: () => ({ min: 0, max: 100, step: 1, tick: 2, major: 25, now: 0, labelOf: (t) => t % 50 === 0 ? t + "%" : null, title: "Brightness" }),
    colour: () => ({ min: 0, max: 360, step: 5, tick: 10, major: 3, tint: (t) => "hsl(" + t + ",100%,55%)", labelOf: () => null, title: "Colour" }),
    warm: (t) => {
      const [e, a] = So(t);
      return { min: e, max: a, step: 50, tick: 100, major: 5, tint: Hm, labelOf: () => null, title: "Tone", reverse: !0 };
    }
    // white on the left to orange on the right // no numbers on it (Matt, 25 Nov): the colours say it
  };
  function vp(t, e, a, o) {
    const s = a ? Nr(a) : ["hs", "color_temp"], c = s.some((I) => Va.includes(I)), d = s.includes("color_temp"), f = (I) => {
      if (!a) return { bright: 64, colour: 30, warm: 3e3 }[I];
      const [W, , B, L] = Rm(a);
      return I === "bright" ? Math.round(W * 100) : I === "colour" ? B ?? 30 : L ?? Math.round(So(a).reduce((J, R) => J + R) / 2);
    };
    let h = c ? "colour" : d ? "warm" : null;
    const y = (I) => ({ ...Dm[I](a), value: f(I) }), _ = document.createElement("div");
    _.className = "tfPhysLightDial", t.appendChild(_);
    const k = document.createElement("div");
    k.className = "tfPhysCell dial", _.appendChild(k);
    const C = new Kg(k, {
      ...e,
      bright: y("bright"),
      second: h ? y(h) : null,
      onChange: (I, W) => o(I === "bright" ? "bright" : h, W)
    }), A = [C];
    if (c && d) {
      const I = document.createElement("div");
      I.className = "tfPhysCell mini", _.appendChild(I);
      const W = new Rc(I, {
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
      A.push(W);
    }
    return { ctls: A, sync: () => {
      a && (C.show("bright", f("bright")), h && C.show("second", f(h)));
    } };
  }
  const Em = (t, e, a) => {
    var o;
    return e === "bright" ? a ? Ye("light", "turn_on", t, { brightness_pct: a }) : Ye("light", "turn_off", t) : e === "colour" ? Ye("light", "turn_on", t, { hs_color: [a % 360, ((o = M[t].attributes.hs_color) == null ? void 0 : o[1]) || 100] }) : Ye("light", "turn_on", t, { color_temp_kelvin: a });
  }, Bm = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="M12 2a10 10 0 1 1 0 20a10 10 0 0 1 0-20Zm0 3a7 7 0 1 0 0 14a7 7 0 0 0 0-14Zm-1 2h2v5h-2Z"/></svg>', Pm = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 15h12a3 3 0 0 1 0 6H6a3 3 0 0 1 0-6Zm5-11h2v10h-2Zm1-2a2.5 2.5 0 1 1 0 5a2.5 2.5 0 0 1 0-5Z"/></svg>', Rm = (t) => {
    const e = M[t], a = e.attributes, o = e.state === "on", s = a.hs_color ? Math.round(a.hs_color[0] / 5) * 5 : null, c = a.color_temp_kelvin ? Math.round(a.color_temp_kelvin / 50) * 50 : null;
    return [ro(e) / 100, o, s, c];
  }, Hm = (t) => {
    const e = t / 100, a = (d) => Math.max(0, Math.min(255, Math.round(d))), o = e <= 66 ? 255 : 329.698727446 * Math.pow(e - 60, -0.1332047592), s = e <= 66 ? 99.4708025861 * Math.log(e) - 161.1195681661 : 288.1221695283 * Math.pow(e - 60, -0.0755148492), c = e >= 66 ? 255 : e <= 19 ? 0 : 138.5177312231 * Math.log(e - 10) - 305.0447927307;
    return "rgb(" + a(o) + "," + a(s) + "," + a(c) + ")";
  };
  function Om(t) {
    const e = qm(t);
    if (e && kr(t) && t.startsWith("light.") && kr(t) === "lightdial") {
      const a = e.pages[0].tabs || [], o = (s) => a.find((c) => c.mode === s);
      e.pages[0].space += xs(t, "phys") + xs(t, "physon"), e.pages[0].tabs = [{ name: "Dial", svg: Bm, mode: "phys" }, { name: "On and off", svg: Pm, mode: "physon" }, o("dac"), o("") || { name: "Sliders", svg: da, mode: "" }, o("colour")].filter(Boolean);
    } else e && kr(t) && (e.pages[0].space += xs(t), e.pages[0].tabs = fp(e.pages[0].tabs));
    return e;
  }
  const Nm = [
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
  ], Im = (t) => {
    var e;
    return ((e = Nm.find(([a]) => a.test(t.toLowerCase()))) == null ? void 0 : e[1]) || "mdi:creation";
  };
  function Fm(t) {
    var f;
    const e = $t(t), a = ((f = M[t]) == null ? void 0 : f.state) === "on", o = (e.effect_list || []).filter((h) => h && !/^(none|off)$/i.test(h)), s = Object.keys(M).filter((h) => h.startsWith("scene.") && ($t(h).entity_id || []).includes(t)).sort((h, y) => wt(h).localeCompare(wt(y)));
    if (!o.length && !s.length) return "";
    const c = (h, y, _, k, C) => '<button class="tfFx" type="button" aria-pressed="' + C + '" data-act="' + k + '"><span class="tfIcon"' + ke(_, y, h) + '></span><span class="tfFxName">' + F(h) + "</span></button>", d = (h, y) => '<div class="tfFxGroup"><div class="tfMoreGroupName">' + h + '</div><div class="tfFxGrid">' + y.join("") + "</div></div>";
    return '<div class="tfFxSpace">' + (o.length ? d("Effects", o.map((h) => c(h, Im(h), "", Pt("light", "turn_on", t, { effect: h }), a && e.effect === h))) : "") + (s.length ? d("Scenes", s.map((h) => c(wt(h), $t(h).icon || "mdi:palette", h, Pt("scene", "turn_on", h), !1))) : "") + "</div>";
  }
  function qm(t) {
    var c, d, f;
    const e = t.split(".")[0], a = M[t], o = a.attributes;
    if (!Mm.includes(e)) return null;
    const s = Yn.includes(e) || Ni.includes(e) ? Rt(t) : Kl(t);
    if (e === "light") {
      const h = a.state === "on", y = Nr(t), [_, k] = So(t), C = Ot("bright", t, h ? ro(a) : 0), A = Ot("ctf", t, h && o.color_mode === "color_temp" ? o.color_temp_kelvin : null), I = Ot("huev", t, h && Va.includes(o.color_mode) && o.hs_color ? o.hs_color[0] : null), W = y.includes("color_temp"), B = y.some((ba) => Va.includes(ba)), L = Z(t), J = (ba, Eo, Mr, Di) => '<div class="tfBar tfVBar ' + ba + '" data-axis="y" role="slider" tabindex="0" aria-orientation="vertical" aria-label="' + F(wt(t) + " " + Eo.toLowerCase()) + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + Math.round(Mr) + '" data-drag="' + ba + "|" + F(t) + '">' + Di + "</div>", R = (ba, Eo, Mr = "") => '<div class="tfVCol' + Mr + '">' + Eo + "</div>", q = !h && $a[t] != null ? '<span class="tfVWas" aria-hidden="true" style="bottom:' + $a[t] + '%"></span>' : "", ot = R("Brightness", J("bright", "Brightness", C, '<i style="height:' + C + '%"></i>' + q + '<span class="tfBarIcon"' + ke("", "mdi:white-balance-sunny", "Brightness") + "></span>"));
      h && so(t, o.color_mode === "color_temp" ? o.color_temp_kelvin : null, Va.includes(o.color_mode) && o.hs_color ? o.hs_color[0] : null);
      const Bt = An[t] || {}, Dt = A ?? Bt.k ?? Math.round((_ + k) / 2), jt = I ?? Bt.h ?? 0, gt = Math.max(0, Math.min(1, (Dt - _) / Math.max(1, k - _))), St = (ba, Eo, Mr, Di, mo) => '<div class="tfBar tfVBar tfWheel ' + ba + (mo ? "" : " tfWheelOff") + '" style="--f:' + Math.round(Mr * 1e4) / 1e4 + ";--pick:" + ui(ba, Mr) + ";background-image:" + fr(ba) + '" data-axis="y" role="slider" tabindex="0" aria-orientation="vertical" aria-label="' + F(wt(t) + " " + Eo.toLowerCase()) + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + Math.round(Di) + '" data-drag="' + ba + "|" + F(t) + '"><b></b></div>', Zt = W ? R("Warmth", St("ctf", "Warmth", gt, gt * 100, h && A != null), " tfVWarm") : "", re = B ? R("Colour", St("huev", "Colour", jt / 360, jt / 3.6, h && I != null), " tfVColour") : "", be = '<div class="tfVCols">' + ot + (Zt || re ? '<div class="tfVSwap">' + Zt + re + "</div>" : "") + "</div>", we = L ? '<div class="tfLightPad"><div class="tfDacPad" data-dac="more:' + F(t) + '"></div></div>' : "", ee = [B && { name: "Colour", svg: xm, mode: "colour" }, L && { name: "Dual Axis Controller", svg: km, mode: "dac" }, { name: "Sliders", svg: da, mode: "" }].filter(Boolean), ue = Fm(t), oa = { name: "Control", svg: da, space: '<div class="tfMoreSpace tfLightSpace">' + be + we + "</div>", rows: [], tabs: ee.length > 1 || ue ? ee : [] };
      return { infoButton: !0, pages: ue ? [oa, { name: "Effects", svg: ym, space: ue, rows: [] }] : [oa] };
    }
    if (e === "climate") {
      const h = o.target_temp_step || 0.5, y = Number(o.temperature), _ = Number(o.target_temp_low), k = Number(o.target_temp_high), C = (B) => Pt("climate", "set_temperature", t, B), A = (B, L, J, R, q) => (L == null ? void 0 : L.length) && Do(B, Xa(B, L.map((ot) => ({ label: zt(ot), act: Pt("climate", R, t, { [q]: ot }), pressed: (J === "state" ? a.state : o[J]) === ot })))), I = Number.isFinite(_) && Number.isFinite(k) && Do("Range", '<div class="tfMoreRange">' + ia("Low", ze(_) + " °C", C({ target_temp_low: _ - h, target_temp_high: k }), C({ target_temp_low: _ + h, target_temp_high: k })) + ia("High", ze(k) + " °C", C({ target_temp_low: _, target_temp_high: k - h }), C({ target_temp_low: _, target_temp_high: k + h })) + "</div>"), W = Number(o.humidity);
      return { pages: [{
        name: "Control",
        svg: da,
        space: Jl(ze(o.current_temperature), "°C", [["Target", Number.isFinite(y) ? ze(y) + " °C" : null], ["Humidity", o.current_humidity != null ? o.current_humidity + "%" : null], ["Action", o.hvac_action && zt(o.hvac_action)]]),
        rows: [
          Number.isFinite(y) && ia("Target temperature", ze(y) + " °C", C({ temperature: y - h }), C({ temperature: y + h })),
          I,
          A("Mode", o.hvac_modes, "state", "set_hvac_mode", "hvac_mode"),
          A("Fan", o.fan_modes, "fan_mode", "set_fan_mode", "fan_mode"),
          A("Swing", o.swing_modes, "swing_mode", "set_swing_mode", "swing_mode"),
          A("Preset", o.preset_modes, "preset_mode", "set_preset_mode", "preset_mode"),
          Number.isFinite(W) && o.min_humidity != null && Do("Humidity", ia("Target humidity", W + "%", Pt("climate", "set_humidity", t, { humidity: W - 1 }), Pt("climate", "set_humidity", t, { humidity: W + 1 })))
        ]
      }] };
    }
    if (e === "fan") {
      const h = a.state === "on", y = Ot("fan", t, h && Number(o.percentage) || 0), _ = o.percentage != null;
      return { pages: [{ name: "Control", svg: da, space: qn(t, s), rows: _ ? [
        Xl("fan", t, y, wt(t) + " speed", y + "%", "mdi:fan"),
        o.oscillating != null && Do("Oscillate", Xa("Oscillate", [{ label: "Off", act: Pt("fan", "oscillate", t, { oscillating: !1 }), pressed: !o.oscillating }, { label: "On", act: Pt("fan", "oscillate", t, { oscillating: !0 }), pressed: !!o.oscillating }])),
        o.direction && Do("Direction", Xa("Direction", [["forward", "Forward"], ["reverse", "Reverse"]].map(([k, C]) => ({ label: C, act: Pt("fan", "set_direction", t, { direction: k }), pressed: o.direction === k })))),
        ((c = o.preset_modes) == null ? void 0 : c.length) && Do("Preset", Xa("Preset", o.preset_modes.map((k) => ({ label: zt(k), act: Pt("fan", "set_preset_mode", t, { preset_mode: k }), pressed: o.preset_mode === k }))))
      ] : [hp(t, "fan", h)] }] };
    }
    if (e === "humidifier") {
      const h = Number(o.humidity);
      return { pages: [{ name: "Control", svg: da, space: Jl(String(o.current_humidity), "%", [["Target", Number.isFinite(h) ? h + "%" : null], ["Action", o.action && zt(o.action)]]), rows: [
        Number.isFinite(h) && ia("Target humidity", h + "%", Pt("humidifier", "set_humidity", t, { humidity: h - 1 }), Pt("humidifier", "set_humidity", t, { humidity: h + 1 })),
        ((d = o.available_modes) == null ? void 0 : d.length) && Do("Mode", Xa("Mode", o.available_modes.map((y) => ({ label: zt(y), act: Pt("humidifier", "set_mode", t, { mode: y }), pressed: o.mode === y }))))
      ] }] };
    }
    if (e === "water_heater") {
      const h = Number(o.temperature), y = o.target_temp_step || 1;
      return { pages: [{ name: "Control", svg: da, space: Jl(ze(o.current_temperature).replace(/\.0$/, ""), "°C", [["Target", Number.isFinite(h) ? String(h).replace(/\.0$/, "") + " °C" : null], ["Mode", zt(o.operation_mode || a.state)]]), rows: [
        Number.isFinite(h) && ia("Target temperature", h + " °C", Pt("water_heater", "set_temperature", t, { temperature: h - y }), Pt("water_heater", "set_temperature", t, { temperature: h + y })),
        ((f = o.operation_list) == null ? void 0 : f.length) && Do("Mode", Xa("Mode", o.operation_list.map((_) => ({ label: zt(_), act: Pt("water_heater", "set_operation_mode", t, { operation_mode: _ }), pressed: (o.operation_mode || a.state) === _ })))),
        o.away_mode != null && Do("Away", Xa("Away", [{ label: "Off", act: Pt("water_heater", "set_away_mode", t, { away_mode: !1 }), pressed: o.away_mode !== "on" }, { label: "On", act: Pt("water_heater", "set_away_mode", t, { away_mode: !0 }), pressed: o.away_mode === "on" }]))
      ] }] };
    }
    if (e === "alarm_control_panel") {
      const h = [...eu, ["armed_vacation", "Vacation", "alarm_arm_vacation", 32]].filter(([, , , k]) => !k || xe(t, k)), y = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "clear", "0", "back"], _ = '<div class="tfMoreSpace tfMoreKeypad">' + dp() + '<div class="tfKeypad">' + y.map((k) => '<button type="button" data-key="' + k + '"' + (k === "back" ? ' aria-label="Delete"' : "") + ">" + (k === "clear" ? "Clear" : k === "back" ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22,3H7C6.31,3 5.77,3.35 5.41,3.88L0,12L5.41,20.11C5.77,20.64 6.31,21 7,21H22A2,2 0 0,0 24,19V5A2,2 0 0,0 22,3M22,19H7.07L2.4,12L7.06,5H22V19M10.41,17L14,13.41L17.59,17L19,15.59L15.41,12L19,8.41L17.59,7L14,10.59L10.41,7L9,8.41L12.59,12L9,15.59L10.41,17Z"/></svg>' : k) + "</button>").join("") + "</div></div>";
      return { pages: [{ name: "Control", svg: da, space: _, rows: [pp(wt(t), h.map(([k, C, A]) => ys("alarm_control_panel", A, t, C, a.state === k)))] }] };
    }
    if (e === "cover") {
      if (o.current_position == null) return { pages: [{ name: "Control", svg: da, space: qn(t, s), rows: [Xa(wt(t), [{ label: "Open", act: Pt("cover", "open_cover", t), pressed: a.state !== "closed" }, { label: "Close", act: Pt("cover", "close_cover", t), pressed: a.state === "closed" }])] }] };
      const h = a.state === "opening" || a.state === "closing", y = qr(t), _ = Wr(t);
      return { pages: [{ name: "Control", svg: da, space: '<div class="tfMoreSpace tfMoreArt"><div data-cover-art="' + F(t) + '"></div></div>', rows: [
        xe(t, Nc) && ns(t, y),
        _ != null && Do("Tilt", Xl("tiltp", t, Ot("tiltp", t, _), wt(t) + " tilt", Math.round(Ot("tiltp", t, _)) + "%")),
        Xa(wt(t), [xe(t, Gh) && { label: "Open", act: Pt("cover", "open_cover", t), disabled: y >= 100 && !h }, xe(t, Uh) && { label: "Stop", act: Pt("cover", "stop_cover", t) }, xe(t, $h) && { label: "Close", act: Pt("cover", "close_cover", t), disabled: y <= 0 && !h }])
      ] }] };
    }
    if (e === "lock")
      return { pages: [{ name: "Control", svg: da, space: qn(t, s), rows: [
        dp(),
        pp(wt(t), [ys("lock", "lock", t, "Lock", a.state === "locked"), ys("lock", "unlock", t, "Unlock", a.state === "unlocked"), xe(t, tu) && ys("lock", "open", t, "Open", a.state === "open")].filter(Boolean))
      ] }] };
    if (e === "valve") {
      const h = a.state === "open";
      if (o.current_position == null) return { pages: [{ name: "Control", svg: da, space: qn(t, s), rows: [Xa(wt(t), [{ label: "Open", act: Pt("valve", "open_valve", t), pressed: h }, { label: "Close", act: Pt("valve", "close_valve", t), pressed: !h }])] }] };
      const y = Ot("valve", t, Number(o.current_position) || 0);
      return { pages: [{ name: "Control", svg: da, space: qn(t, s), rows: [
        Xl("valve", t, y, wt(t) + " position", Math.round(y) + "%", "mdi:valve"),
        Xa(wt(t), [{ label: "Open", act: Pt("valve", "open_valve", t) }, xe(t, 8) && { label: "Stop", act: Pt("valve", "stop_valve", t) }, { label: "Close", act: Pt("valve", "close_valve", t) }])
      ] }] };
    }
    return { pages: [{ name: "Control", svg: da, space: qn(t, s), rows: [hp(t, e, a.state === "on")] }] };
  }
  function Wm(t) {
    var _;
    const e = M[t], a = $t(t), o = t.split(".")[0], s = (((_ = Fn[o]) == null ? void 0 : _.call(Fn, a)) || []).filter(([, k]) => k != null && k !== ""), c = (k) => {
      const C = s.findIndex(([A]) => A === k);
      return C < 0 ? null : s.splice(C, 1)[0][1];
    }, d = (k) => {
      const C = String(k).match(/^(-?[\d.,]+)\s*(.*)$/);
      return C ? [C[1], C[2]] : [String(k), ""];
    }, f = () => [zt(String(e.state).replace(/_/g, " ")), ""];
    let h;
    o === "light" ? (c("Brightness"), h = e.state === "on" && qo(t) ? [String(ro(e)), "%"] : f()) : o === "climate" ? h = d(c("Current temperature") || ze(a.current_temperature) + " °C") : o === "cover" ? (c("Position"), h = a.current_position != null ? [String(Ma(t)), "%"] : f()) : o === "humidifier" ? h = d(c("Current humidity") || e.state) : o === "vacuum" ? h = d(c("Battery") || e.state) : o === "plant" ? h = d(c("Moisture") || e.state) : ["media_player", "lock", "alarm_control_panel", "valve"].includes(o) ? h = f() : h = d(e.state + (a.unit_of_measurement ? " " + a.unit_of_measurement : ""));
    const y = s.length ? s.slice(0, 4) : [["State", We(t)]];
    return { big: h, lines: y };
  }
  function Vm(t) {
    var y, _, k, C, A, I, W;
    const e = M[t], a = i(), o = (y = a == null ? void 0 : a.entities) == null ? void 0 : y[t], s = o != null && o.device_id ? (_ = a == null ? void 0 : a.devices) == null ? void 0 : _[o.device_id] : null, c = '<div class="tfMoreGraph"><div class="tfMoreGroupName">Last 24 hours</div><svg class="tfGraph tfDay" data-day="' + F(t) + '" role="img" aria-label="' + F(wt(t)) + ', last 24 hours"></svg></div>', d = (k = Gt.areaOf) == null ? void 0 : k.call(Gt, t), f = d && (((C = Gt.rooms.find((B) => B.id === d)) == null ? void 0 : C.name) || ((I = (A = a == null ? void 0 : a.areas) == null ? void 0 : A[d]) == null ? void 0 : I.name)) || "", h = [
      ...((W = Fn[t.split(".")[0]]) == null ? void 0 : W.call(Fn, $t(t))) || [],
      ["Changed", e.last_changed && ni(Date.parse(e.last_changed))],
      ["Area", f],
      ["Device", s && (s.name_by_user || s.name)],
      ["Integration", (o == null ? void 0 : o.platform) && zt(o.platform.replace(/_/g, " "))],
      ["Entity", t]
    ].filter(([, B]) => B != null && B !== "");
    return c + '<div class="tfMoreRows">' + h.map(([B, L]) => '<div class="tfMoreRow"><span>' + F(B) + "</span><span>" + F(L) + "</span></div>").join("") + "</div>" + pm(t) + (s ? '<button class="tfDetailsBtn tfMoreLink" type="button" data-path="/config/devices/device/' + F(o.device_id) + '"><span>Device page</span>' + Vc + "</button>" : "");
  }
  const jm = () => "";
  let tc = "";
  function ec(t) {
    var e;
    ht && (ht.details = t, Wn(), (e = Ct.querySelector(t ? "[data-details-close]" : "[data-details]")) == null || e.focus({ preventScroll: !0 }));
  }
  const ks = (t) => {
    const e = M[t], a = Ma(t), o = qr(t);
    return { kind: Bc(e), name: wt(t), text: We(t), pos: a, target: Math.abs(o - a) > 0.5 ? o : null, moving: e.state === "opening" || e.state === "closing", tilt: Wr(t) ?? 100, canSet: xe(t, Nc) };
  };
  function ac(t) {
    t.querySelectorAll("[data-cover-art]").forEach((e) => {
      const a = e.dataset.coverArt, o = e.dataset.artKey || "more:" + a;
      let s = qa.get(o);
      s || (s = Ng({ onMove: (c) => Li(a, c), onSet: (c) => {
        Li(a, c), jn("pos", a);
      } }), s.coverId = a, qa.set(o, s)), e.replaceWith(s.el), s.update(ks(a));
    });
  }
  const wp = (t) => [...qa.values()].filter((e) => e.coverId === t), oc = () => qa.forEach((t) => {
    M[t.coverId] && t.update(ks(t.coverId));
  }), yp = () => {
    qa.forEach((t, e) => {
      t.el.isConnected || (t.destroy(), qa.delete(e));
    }), oc();
  };
  function Wn() {
    var c, d;
    if (!ht || !(fm(ht.id) || M[ht.id])) {
      Ct.hidden = !0;
      return;
    }
    if (ye().some((f) => f.endsWith("|" + ht.id))) {
      xo = !0, oc();
      return;
    }
    const t = mm(ht.id), e = Ct.querySelector(".tfMore");
    if (!t) {
      _s();
      return;
    }
    const a = sp(Ct), o = jm(ht.id), s = ht.frame ? ht.frame.wide : ht.id.startsWith("summary:") || ht.id.startsWith("group:");
    if (Ct.hidden || !e || t.length !== To.length || e.classList.contains("wide") !== s) {
      const f = sc ? ht.scroll || 0 : !Ct.hidden && e ? e.scrollTop : 0;
      if (Ct.innerHTML = '<div class="tfMorePair' + (Ct.hidden ? "" : " still") + '" role="dialog" aria-modal="true" aria-labelledby="tfMoreTitle"><section class="tfMore' + (s ? " wide" : "") + '"' + (ht.frame ? ' style="height:' + ht.frame.h + 'px"' : "") + ' tabindex="-1">' + t.join("") + "</section></div>", tc = o, Ct.classList.toggle("wide", s), Ct.hidden = !1, Zl(), ac(Ct), mp(Ct), Ht(Ct), ja(Ct), Ct.querySelectorAll("[data-day]").forEach((h) => Cp(h.dataset.day, h, ht.at)), Mp(Ct), f && (Ct.querySelector(".tfMore").scrollTop = f), xp(), $l(Ct, a), !Ct.contains(r.activeElement)) {
        const h = Ct.querySelector("[data-more-close]");
        (c = h != null && h.offsetParent ? h : Ct.querySelector(".tfMore")) == null || c.focus({ preventScroll: !0 });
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
        const _ = [...e.children[h].querySelectorAll(".tfMoreCtl,.tfMorePage")].map((I) => I.scrollTop), k = Ul(e.children[h], y.firstElementChild);
        k.querySelectorAll(".tfMoreCtl,.tfMorePage").forEach((I, W) => {
          _[W] && (I.scrollTop = _[W]);
        }), ja(k), Mp(k), mp(k), Ht(k);
      }), o !== tc) {
        const f = Ct.querySelector(".tfMoreSideBody");
        f && (f.innerHTML = o), tc = o;
      }
      e.querySelectorAll("[data-day]").forEach((f) => {
        f.innerHTML || Cp(f.dataset.day, f, ht.at);
      }), xp(), Ct.contains(r.activeElement) || $l(Ct, a);
    }
    (d = Ct.querySelector(".tfMorePair")) == null || d.classList.toggle("details", !!(ht.details && o)), To = t, oc();
  }
  function xp() {
    const t = Ct.querySelector("[data-more-pages]");
    !t || !ht || (t.scrollTo({ left: (ht.page || 0) * t.clientWidth, behavior: "instant" }), nc(), rc(t));
  }
  function rc(t) {
    const e = t.children[(ht == null ? void 0 : ht.page) || 0];
    e && (t.style.height = e.scrollHeight + "px");
  }
  function nc() {
    var c;
    const t = (ht == null ? void 0 : ht.page) || 0;
    Ct.querySelectorAll("[data-more-page]").forEach((d) => {
      const f = Number(d.dataset.morePage) === t && (d.dataset.moreMode == null || d.dataset.moreMode === (ht.mode || ""));
      if (d.hasAttribute("data-more-toggle")) {
        d.setAttribute("aria-pressed", String(f));
        return;
      }
      d.setAttribute("aria-selected", String(f)), d.tabIndex = f ? 0 : -1;
    }), (c = Ct.querySelector("[data-more-pages]")) == null || c.classList.toggle("tfMoreHold", !!ht.mode && t === 0);
    const e = Ct.querySelector(".tfMoreDrop"), a = e == null ? void 0 : e.querySelector('.tfMoreDropMenu [aria-selected="true"] svg');
    a && (e.querySelector(".tfMoreDropNow").innerHTML = a.outerHTML);
    const o = Ct.querySelector(".tfMorePageIcons>.rubberIndicator"), s = Ct.querySelector('.tfMorePageIcons>[aria-selected="true"]');
    o && (s != null && s.offsetWidth) ? (o.style.transition = "none", o.style.left ? Fi(o, o.offsetLeft, o.offsetWidth, s.offsetLeft, s.offsetWidth) : (o.style.left = s.offsetLeft + "px", o.style.width = s.offsetWidth + "px")) : o && (o.style.width = "0");
  }
  function zm(t, e) {
    var o, s;
    const a = Ct.querySelector("[data-more-pages]");
    !a || !ht || (ht.page = Math.max(0, Math.min((ht.pages || 2) - 1, t)), a.scrollTo({ left: ht.page * a.clientWidth, behavior: (o = window.matchMedia) != null && o.call(window, "(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" }), nc(), rc(a), e && ((s = Ct.querySelector('.tfMoreDots [aria-selected="true"]')) == null || s.focus({ preventScroll: !0 })));
  }
  function Ms(t, e, a) {
    ht && (e != null && e !== (ht.mode || "") && (ht.mode = e, Ct.querySelectorAll(".tfMorePage").forEach((o) => {
      o.dataset.mode = e;
    })), zm(t, a));
  }
  let Vn = null;
  Ct.addEventListener("touchstart", (t) => {
    var a, o, s, c;
    const e = t.touches[0];
    Vn = (o = (a = t.target).closest) != null && o.call(a, "[data-more-pages]") && !((c = (s = t.target).closest) != null && c.call(s, "[data-drag],[data-blocks],.tfDacPad,[data-cover-art],.tfPhys")) && t.touches.length === 1 ? { x: e.clientX, y: e.clientY } : null;
  }, { passive: !0 }), Ct.addEventListener("touchend", (t) => {
    if (!Vn || !ht || (ht.page || 0) !== 0 || !Ct.querySelector("[data-more-mode]")) {
      Vn = null;
      return;
    }
    const e = t.changedTouches[0], a = e.clientX - Vn.x, o = e.clientY - Vn.y;
    if (Vn = null, Math.abs(a) < 40 || Math.abs(a) < Math.abs(o) * 1.5) return;
    const s = [...Ct.querySelectorAll(".tfMoreDots [data-more-mode]")].map((d) => d.dataset.moreMode), c = s.indexOf(ht.mode || "");
    a > 0 && c > 0 ? Ms(0, s[c - 1]) : a < 0 && ht.mode && c < s.length - 1 && Ms(0, s[c + 1]);
  }, { passive: !0 });
  let kp = 0;
  Ct.addEventListener("scroll", (t) => {
    var a;
    const e = t.target;
    !((a = e.matches) != null && a.call(e, "[data-more-pages]")) || !ht || (clearTimeout(kp), kp = setTimeout(() => {
      if (!ht) return;
      const o = Math.round(e.scrollLeft / Math.max(1, e.clientWidth));
      o !== (ht.page || 0) && (ht.page = o, nc(), rc(e));
    }, 80));
  }, !0);
  function ic(t) {
    var a;
    const e = Ct.querySelector(".tfMoreDrop");
    e && (e.classList.toggle("open", t), e.querySelector(".tfMoreDropBtn").setAttribute("aria-expanded", String(t)), t && ((a = e.querySelector('.tfMoreDropMenu [aria-selected="true"]')) == null || a.focus({ preventScroll: !0 })));
  }
  Ct.addEventListener("click", (t) => {
    var a, o;
    const e = (o = (a = t.target).closest) == null ? void 0 : o.call(a, ".tfMoreDropBtn");
    if (e) {
      t.stopPropagation(), ic(!e.parentElement.classList.contains("open"));
      return;
    }
    ic(!1);
  }, !0), Ct.addEventListener("input", (t) => {
    var e, a;
    (a = (e = t.target).matches) != null && a.call(e, "[data-code]") && ht && (ht.code = t.target.value);
  }), Ct.addEventListener("click", (t) => {
    const e = t.target.closest("[data-key]"), a = t.target.closest("[data-coded]");
    if (!ht || !(e || a)) return;
    const o = Ct.querySelector("[data-code]");
    if (e) {
      const h = e.dataset.key, y = ht.code || "";
      ht.code = h === "clear" ? "" : h === "back" ? y.slice(0, -1) : (y + h).slice(0, 12), o && (o.value = ht.code);
      return;
    }
    const [s, c, d] = a.dataset.coded.split("|"), f = ht.code;
    ht.code = "", o && (o.value = ""), Ye(s, c, d, f ? { code: f } : null).catch(() => {
    });
  }), setInterval(() => {
    ht && Wn();
  }, 15 * 1e3);
  function Ss(t, e) {
    var s, c;
    const a = !!(ht && e && Ct.contains(e)), o = a && Ct.querySelector(".tfMore");
    if (a && (ht.scroll = o.scrollTop), a && !ht.under) {
      const d = Ct.querySelector(".tfMorePair"), f = { more: ht, parts: To, opener: e };
      d.classList.add("still"), d.style.transform = "", d.inert = !0, fo.innerHTML = "", fo.appendChild(d), fo.classList.toggle("wide", Ct.classList.contains("wide")), fo.hidden = !1, Ct.hidden = !0, Ct.innerHTML = "", ht = { id: t, opener: e, back: null, frame: null, under: f, at: Number((s = e == null ? void 0 : e.dataset) == null ? void 0 : s.at) || null, mode: kr(t) ? "phys" : "" }, lc();
      return;
    }
    ht = { id: t, opener: a ? ht.opener : e, back: a ? ht : null, frame: a ? ht.frame || { wide: o.classList.contains("wide"), h: o.offsetHeight } : null, under: a ? ht.under : null, at: Number((c = e == null ? void 0 : e.dataset) == null ? void 0 : c.at) || null, mode: kr(t) ? "phys" : "" }, lc();
  }
  let sc = !1;
  function lc() {
    To = [], sc = !Ct.hidden, qa.forEach((t, e) => {
      e !== ht.id && Ct.contains(t.el) && (t.destroy(), qa.delete(e));
    }), Wn(), sc = !1;
  }
  function _s() {
    if (!ht) return;
    const t = ht;
    k1(Ct, () => {
      ht === t && cc();
    });
  }
  function cc() {
    var o, s, c, d, f, h, y, _;
    const t = ht == null ? void 0 : ht.opener, e = ht == null ? void 0 : ht.under;
    ht = null, qa.forEach((k, C) => {
      Ct.contains(k.el) && (k.destroy(), qa.delete(C));
    }), x.forEach((k, C) => {
      /^more2?:/.test(C) && x.delete(C);
    }), Ct.hidden = !0, Ct.innerHTML = "";
    const a = { preventScroll: !0 };
    if (e) {
      const k = fo.firstElementChild;
      ht = e.more, To = e.parts, k && (k.inert = !1, Ct.appendChild(k)), Ct.classList.toggle("wide", fo.classList.contains("wide")), fo.hidden = !0, fo.innerHTML = "", Ct.hidden = !1;
      const C = Ct.querySelector(".tfMore");
      C && (C.scrollTop = ht.scroll || 0), Wn(), (s = (o = e.opener) != null && o.isConnected ? e.opener : Ct.querySelector("[data-more-close]")) == null || s.focus(a);
      return;
    }
    t != null && t.isConnected ? t.focus(a) : (c = t == null ? void 0 : t.dataset) != null && c.more ? (d = O.querySelector('[data-more="' + CSS.escape(t.dataset.more) + '"]')) == null || d.focus(a) : (f = t == null ? void 0 : t.dataset) != null && f.summary ? (h = O.querySelector('[data-summary="' + CSS.escape(t.dataset.summary) + '"]')) == null || h.focus(a) : (y = t == null ? void 0 : t.hasAttribute) != null && y.call(t, "data-favs-edit") && ((_ = O.querySelector("[data-favs-edit]")) == null || _.focus(a));
  }
  const Gm = { moisture: "moisture", light: "light", brightness: "light", temperature: "temperature", fertility: "fertility", conductivity: "fertility" };
  function $m(t) {
    const e = String($t(t).problem || ""), a = "sensor." + t.split(".")[1] + "_";
    return e === "none" ? [] : e.split(",").map((o) => o.trim().split(" ")).map(([o, s]) => {
      const c = Gm[o], d = a + c;
      if (!c || !M[d] || !un[c]) return "";
      const f = $t(d).unit_of_measurement || "", [h, y] = un[c], _ = s === "low";
      return '<div class="tfMoreGroup tfPlantProblem"><div class="tfMoreGroupName">' + F(wt(d)) + '</div><svg class="tfGraph tfPlantGraph" data-plant-graph="' + F(d) + '" data-guide="' + (_ ? h : y) + '" data-guide-word="' + F("Wants " + (_ ? "" : "up to ") + (_ ? h : y).toLocaleString() + (f === "%" ? "%" : f ? " " + f : "") + (_ ? " or more" : "")) + '" role="img" aria-label="' + F(wt(d)) + ', last 24 hours"></svg></div>';
    }).filter(Boolean);
  }
  const Mp = (t) => t.querySelectorAll("[data-plant-graph]").forEach((e) => Lp(e.dataset.plantGraph, e, { guide: Number(e.dataset.guide), guideWord: e.dataset.guideWord }).then(() => ud(e)));
  function dc(t, e, a, o = {}) {
    const s = e.map((B) => B[1]).concat(o.guide != null ? [o.guide] : []), c = o.zero ? 0 : Math.min(...s), d = Math.max(...s), f = Math.max(120, t.clientWidth || 260), h = Math.max(60, t.clientHeight || 130), y = 8, _ = h - 20, k = Date.now() - 24 * 3600 * 1e3, C = 24 * 3600 * 1e3, A = (B) => Math.max(0, Math.min(f, (B - k) / C * f)), I = (B) => d === c ? (y + _) / 2 : _ - (B - c) / (d - c) * (_ - y);
    let W = "M" + A(e[0][0]).toFixed(1) + " " + I(e[0][1]).toFixed(1);
    if (e.length > 2) W = ku(e.map((B) => [A(B[0]), I(B[1])]));
    else for (let B = 1; B < e.length; B++) W += o.smooth ? "L" + A(e[B][0]).toFixed(1) + " " + I(e[B][1]).toFixed(1) : "H" + A(e[B][0]).toFixed(1) + "V" + I(e[B][1]).toFixed(1);
    t.setAttribute("viewBox", "0 0 " + f + " " + h), t.setAttribute("aria-label", a), t.innerHTML = Mu(f, y, _) + '<path d="' + W + "V" + _ + "H" + A(e[0][0]).toFixed(1) + 'Z" fill="' + (o.colour || "var(--primary)") + '" fill-opacity=".14"/><path d="' + W + '" fill="none" stroke="' + (o.colour || "var(--primary)") + '" stroke-width="' + Fe.graphs.weight + '" stroke-linejoin="round" stroke-linecap="round"/><text x="0" y="' + (h - 4) + '">24 h ago</text><text x="' + f + '" y="' + (h - 4) + '" text-anchor="end">Now</text>' + (o.guide != null ? '<line class="tfGuide" x1="0" x2="' + f + '" y1="' + I(o.guide).toFixed(1) + '" y2="' + I(o.guide).toFixed(1) + '"/><text class="tfGuideWord" x="' + f + '" y="' + (I(o.guide) < 20 ? I(o.guide) + 14 : I(o.guide) - 5).toFixed(1) + '" text-anchor="end">' + F(o.guideWord || "") + "</text>" : "");
  }
  const Sp = { lock: ["unlocked", "open", "opening"], cover: ["open", "opening", "closing"], valve: ["open", "opening", "closing"], vacuum: ["cleaning", "returning"] }, Um = (t, e) => {
    const a = t.split(".")[0];
    return Sp[a] ? Sp[a].includes(e) : a === "alarm_control_panel" || a === "climate" || a === "media_player" ? !["off", "standby", "disarmed", "unavailable", "unknown"].includes(e) : e === "on";
  }, Ym = (t) => {
    const e = t.split(".")[0], a = $t(t).device_class;
    return e === "binary_sensor" ? { moisture: "Wet", smoke: "Smoke", gas: "Gas", carbon_monoxide: "Carbon monoxide", safety: "Unsafe" }[a] || (Is.includes(a) ? "Open" : "On") : { lock: "Unlocked", cover: "Open", valve: "Open", vacuum: "Cleaning", alarm_control_panel: "Armed" }[e] || "On";
  }, _p = /* @__PURE__ */ new Map();
  let Zm = 0;
  async function Km(t) {
    var s;
    let e = _p.get(t);
    if (!e || Date.now() - e.at > 60 * 1e3) {
      let c = [];
      if (bo(t) && Number.isFinite(Number((s = M[t]) == null ? void 0 : s.state))) c = Ap(t).map(([d, f]) => [d, String(f)]);
      else try {
        const d = await Y({ type: "history/history_during_period", start_time: new Date(Date.now() - 864e5).toISOString(), entity_ids: [t], minimal_response: !0, no_attributes: !0, significant_changes_only: !1 });
        c = ((d == null ? void 0 : d[t]) || []).map((f) => [f.lu != null ? f.lu * 1e3 : Date.parse(f.last_updated || f.last_changed), String(f.s ?? f.state)]).filter(([f]) => Number.isFinite(f));
      } catch {
      }
      c.length || (c = (bi || []).filter((d) => d.entity_id === t).map((d) => [d.when * 1e3, String(d.state)])), e = { at: Date.now(), pts: c }, _p.set(t, e);
    }
    const a = M[t], o = e.pts.slice().sort((c, d) => c[0] - d[0]);
    return a && (!o.length || o[o.length - 1][1] !== a.state) && o.push([Date.parse(a.last_changed) || Date.now(), a.state]), o;
  }
  async function Cp(t, e, a) {
    const o = await Km(t);
    if (!e.isConnected) return;
    const s = o.map(([R, q]) => [R, Number(q)]);
    if (o.length > 1 && s.every(([, R]) => Number.isFinite(R))) {
      dc(e, s, wt(t) + ", last 24 hours");
      return;
    }
    const c = Date.now(), d = c - 864e5, f = Math.max(200, e.clientWidth || 360), h = 62, y = (R) => Math.max(0, Math.min(f, (R - d) / 864e5 * f)), _ = [];
    let k = null;
    o.forEach(([R, q]) => {
      const ot = Um(t, q);
      ot && k == null ? k = Math.max(R, d) : !ot && k != null && (_.push([k, Math.max(R, d)]), k = null);
    }), k != null && _.push([k, c]);
    const C = ll(t) ? "var(--danger)" : t.startsWith("light.") ? "#ffaa00" : "var(--primary)", A = Ym(t), I = "tfDayClip" + ++Zm, W = _.map(([R, q]) => A + (q >= c - 1e3 && R <= d + 1e3 ? " all day" : q >= c - 1e3 ? " since " + ka(R) : R <= d + 1e3 ? " until " + ka(q) : " " + ka(R) + "–" + ka(q)));
    let B = "", L = -1 / 0;
    _.forEach(([R], q) => {
      const ot = W[q].length * 5.4, Bt = Math.min(y(R), f - ot);
      Bt < L + 8 || (B += '<text x="' + Bt.toFixed(1) + '" y="10">' + F(W[q]) + "</text>", L = Bt + ot);
    });
    let J = '<text x="' + f + '" y="' + (h - 2) + '" text-anchor="end">Now</text>';
    [0, 6, 12, 18].forEach((R) => {
      let q = new Date(c).setHours(R, 0, 0, 0);
      q > c && (q -= 864e5), y(q) > 8 && y(q) < f - 34 && (J += '<text x="' + y(q).toFixed(1) + '" y="' + (h - 2) + '" text-anchor="middle">' + String(R).padStart(2, "0") + "</text>");
    }), e.setAttribute("viewBox", "0 0 " + f + " " + h), e.setAttribute("aria-label", wt(t) + ", last 24 hours: " + (W.length ? W.join(", ") : "no changes")), e.innerHTML = '<clipPath id="' + I + '"><rect x="0" y="18" width="' + f + '" height="26" rx="8"/></clipPath>' + B + '<rect x="0" y="18" width="' + f + '" height="26" rx="8" fill="var(--text)" fill-opacity=".1"/><g clip-path="url(#' + I + ')">' + _.map(([R, q]) => '<rect x="' + y(R).toFixed(1) + '" y="18" width="' + Math.max(2, y(q) - y(R)).toFixed(1) + '" height="26" fill="' + C + '"/>').join("") + "</g>" + (a && a >= d ? '<line x1="' + y(a).toFixed(1) + '" x2="' + y(a).toFixed(1) + '" y1="13" y2="49" stroke="var(--text)" stroke-width="2" stroke-linecap="round"/>' : "") + J;
  }
  function Ap(t) {
    var o;
    const e = Number((o = M[t]) == null ? void 0 : o.state), a = Date.now();
    if ($t(t).state_class === "total_increasing") {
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
  async function Lp(t, e, a = {}) {
    var I, W;
    let o = Br.get(t);
    if (t.endsWith("_solar_power")) o = { at: Date.now(), points: jp() };
    else if (bo(t)) o = { at: Date.now(), points: Ap(t) };
    else if (!o || Date.now() - o.at > 5 * 60 * 1e3) {
      try {
        const B = new Date(Date.now() - 864e5).toISOString(), L = await Y({ type: "history/history_during_period", start_time: B, entity_ids: [t], minimal_response: !0, no_attributes: !0, significant_changes_only: !1 }), J = ((L == null ? void 0 : L[t]) || []).map((R) => [R.lu != null ? R.lu * 1e3 : Date.parse(R.last_updated || R.last_changed), Number(R.s ?? R.state)]).filter(([R, q]) => Number.isFinite(R) && Number.isFinite(q));
        o = { at: Date.now(), points: J };
      } catch {
        o = { at: Date.now(), points: [] };
      }
      Br.set(t, o);
    }
    const s = e || O.querySelector('[data-graph="' + CSS.escape(t) + '"]');
    if (!s) return;
    const c = M[t], d = ((I = c == null ? void 0 : c.attributes) == null ? void 0 : I.unit_of_measurement) || "", f = o.points.slice(), h = Number(c == null ? void 0 : c.state);
    if (Number.isFinite(h) && !t.endsWith("_solar_power") && f.push([Date.now(), h]), f.length < 2) {
      s.setAttribute("aria-label", wt(t) + ": no history for the last 24 hours"), s.innerHTML = '<text x="0" y="16">No history for the last 24 hours</text>';
      return;
    }
    const y = f.map((B) => B[1]), _ = Math.min(...y), k = Math.max(...y), C = (B) => B.toLocaleString(void 0, { maximumFractionDigits: Math.abs(B) >= 100 ? 0 : 1 }), A = ((W = c == null ? void 0 : c.attributes) == null ? void 0 : W.state_class) === "total_increasing";
    dc(s, f, wt(t) + ", last 24 hours: " + (A ? "+" + C(y[y.length - 1] - y[0]) : _ === k ? C(_) : C(_) + " to " + C(k)) + (d ? " " + d : ""), { smooth: t.endsWith("_solar_power"), zero: t.endsWith("_solar_power"), ...a });
  }
  function Tp() {
    const t = O == null ? void 0 : O.querySelector("[data-solar]");
    if (!t) return;
    const e = jp();
    dc(t, e, "Solar, last 24 hours: up to " + ze(Math.max(...e.map((a) => a[1])), 1) + " kW", { smooth: !0, zero: !0, colour: "#ffaa00" });
  }
  function Xm(t, e) {
    const a = e.entity_id, o = No.get(a) || {}, s = { open_cover: 100, close_cover: 0, set_cover_position: e.position, toggle: Ma(a) > 0 ? 0 : 100 }[t], c = { open_cover_tilt: 100, close_cover_tilt: 0, set_cover_tilt_position: e.tilt_position }[t];
    s != null && (o.pos = s), c != null && (o.tilt = c), t === "stop_cover" && (delete o.pos, delete o.tilt), t === "stop_cover_tilt" && delete o.tilt, o.at = Date.now(), No.set(a, o);
  }
  function Dp(t, e, a) {
    var s;
    const o = a == null ? void 0 : a.entity_id;
    return t !== "light" || typeof o != "string" || !$a[o] || !qo(o) || a.brightness_pct != null || a.brightness != null ? [e, a] : e !== "turn_on" && !(e === "toggle" && ((s = M[o]) == null ? void 0 : s.state) !== "on") ? [e, a] : ["turn_on", { ...a, brightness_pct: $a[o] }];
  }
  function Ye(t, e, a, o) {
    let s = { entity_id: a, ...o || {} };
    return [e, s] = Dp(t, e, s), t === "cover" && Xm(e, s), Hr[a] = (Hr[a] || 0) + 1, je.set(Kh, JSON.stringify(Hr)), Ui.call(t, e, s) ? Promise.resolve() : Promise.resolve(X(t, e, s));
  }
  function pc(t) {
    const [e, a, o, s] = t.split("|");
    Ye(e, a, o, s ? JSON.parse(s) : null).catch(() => {
    });
  }
  function Li(t, e) {
    Ia.set("pos|" + t, e), Vt("pos|" + t), Ba.delete(t), To = To.map(() => ""), [O, Ct].forEach((o) => o.querySelectorAll('[data-blocks="' + CSS.escape(t) + '"]').forEach((s) => mr(s, e)));
    const a = O.querySelector('.tfAction[data-k="' + CSS.escape(t) + '"] .tfName .activityRowMeta');
    if (a && (a.textContent = Math.round(e) + "%"), (ht == null ? void 0 : ht.id) === t) {
      const o = Ct.querySelector(".tfMoreState"), s = Ct.querySelector(".tfMoreSub");
      o && (o.textContent = Math.round(e) + "%", o.classList.add("live")), s && (s.textContent = "Currently " + Ma(t) + "%");
    }
    wp(t).forEach((o) => o.update(ks(t)));
  }
  const Jm = (t, e) => {
    const a = t.shiftKey ? 10 : 1, o = { ArrowUp: e + a, ArrowRight: e + a, ArrowDown: e - a, ArrowLeft: e - a, PageUp: e + 25, PageDown: e - 25, Home: 0, End: 100 }[t.key];
    return o == null ? null : Math.max(0, Math.min(100, Math.round(o)));
  };
  function Qm(t, e) {
    var W;
    const a = t.dataset.blocks;
    (W = t.setPointerCapture) == null || W.call(t, e.pointerId), ua.add("pos|" + a), C("pos|" + a);
    const o = (B) => {
      const L = t.getBoundingClientRect();
      return Math.max(0, Math.min(100, (B.clientX - L.left) / L.width * 100));
    }, s = o(e), c = e.clientX;
    let d = !1, f = qr(a), h = s, y = 0;
    const _ = () => {
      f = Math.abs(h - f) < 0.2 ? h : f + (h - f) * 0.14, Li(a, f), y = requestAnimationFrame(_);
    }, k = () => {
      d || (d = !0, t.classList.add("fine"), y = requestAnimationFrame(_));
    }, C = setTimeout(k, 350), A = (B) => {
      h = o(B), Math.abs(B.clientX - c) > 6 && (clearTimeout(C), k());
    }, I = () => {
      clearTimeout(C), cancelAnimationFrame(y), t.removeEventListener("pointermove", A), t.removeEventListener("pointerup", I), t.removeEventListener("pointercancel", I), t.classList.remove("fine"), ua.delete("pos|" + a), Li(a, d ? Math.round(f) : (Math.min(3, Math.floor(s / 25)) + 1) * 25), jn("pos", a);
    };
    t.addEventListener("pointermove", A), t.addEventListener("pointerup", I), t.addEventListener("pointercancel", I);
  }
  function Ep(t) {
    var e;
    Jt = t.dataset.area, O.querySelectorAll(".tfAreaPanel").forEach((a) => {
      var s;
      const o = a === t;
      a.classList.toggle("active", o), a.setAttribute("aria-expanded", String(o)), (s = a.querySelector(".panelExpanded")) == null || s.toggleAttribute("inert", !o);
    }), Ba.set("areas", Yr(((e = O.querySelector('[data-k="areas"]')) == null ? void 0 : e.style.order) || 1)), setTimeout(() => wl(!0), 340);
  }
  function Bp(t) {
    const e = O.querySelector('.tfAreas[data-k="areas"]');
    if (!e || !t || t === Jt) return;
    const a = e.querySelector(".tfAreaStage>.tfRoomTile"), o = a && !Ge() ? a.cloneNode(!0) : null, s = _a().map((y) => y.id), c = s.indexOf(t) > s.indexOf(Jt) ? 1 : -1;
    Jt = t;
    const d = Yr(e.style.order || 1);
    Ba.set("areas", d), lp(e, d);
    const f = O.querySelector('.tfAreas[data-k="areas"] .tfAreaStage'), h = f == null ? void 0 : f.querySelector(":scope>.tfRoomTile");
    !f || Ge() || (f.style.setProperty("--dir", c), o && (o.classList.add("tfAreaGoing"), o.inert = !0, o.setAttribute("aria-hidden", "true"), f.appendChild(o), setTimeout(() => o.remove(), 340), clearTimeout(oo), oo = setTimeout(() => {
      oo = 0, xo && Ne();
    }, 340)), h && (h.classList.add("tfAreaLand"), h.addEventListener("animationend", () => h.classList.remove("tfAreaLand"), { once: !0 })));
  }
  const t0 = 40;
  function e0(t) {
    var f, h;
    if (t.pointerType === "mouse" || !t.isPrimary || !((h = (f = t.target).closest) != null && h.call(f, ".tfAreaStage")) || !Ad.matches) return;
    const e = t.clientX, a = t.clientY, o = t.pointerId;
    let s = null;
    const c = (y) => {
      y.pointerId === o && !s && Math.hypot(y.clientX - e, y.clientY - a) >= zi && (s = Math.abs(y.clientX - e) > Math.abs(y.clientY - a) ? "x" : "y");
    }, d = (y) => {
      if (y.pointerId !== o) return;
      removeEventListener("pointermove", c, !0), removeEventListener("pointerup", d, !0), removeEventListener("pointercancel", d, !0);
      const _ = y.clientX - e;
      if (y.type !== "pointerup" || s !== "x" || Math.abs(_) < t0) return;
      const k = (I) => {
        I.stopPropagation(), I.preventDefault();
      };
      r.addEventListener("click", k, { capture: !0, once: !0 }), setTimeout(() => r.removeEventListener("click", k, !0), 400);
      const C = _a(), A = C[C.findIndex((I) => I.id === Jt) + (_ < 0 ? 1 : -1)];
      A && Bp(A.id);
    };
    addEventListener("pointermove", c, !0), addEventListener("pointerup", d, !0), addEventListener("pointercancel", d, !0);
  }
  const nn = {
    bright: { value: (t, e) => Math.round(e * 100), text: (t, e) => e ? e + "%" : "Off", send: (t, e) => e > 0 ? ["light", "turn_on", { brightness_pct: e }] : ["light", "turn_off", {}] },
    ct: { value: (t, e) => {
      const [a, o] = So(t);
      return Math.round(a + e * (o - a));
    }, text: (t, e) => e.toLocaleString() + "k", send: (t, e) => ["light", "turn_on", { color_temp_kelvin: e }] },
    hue: { value: (t, e) => Math.round(e * 360), text: () => "Colour", send: (t, e) => {
      var a;
      return ["light", "turn_on", { hs_color: [e, Math.max(60, ((a = $t(t).hs_color) == null ? void 0 : a[1]) || 100)] }];
    } },
    pos: { value: (t, e) => Math.round(e * 100), text: (t, e) => Math.round(e) + "%", send: (t, e) => ["cover", "set_cover_position", { position: Math.round(e) }] },
    tilt: { value: (t, e) => Math.round(e * 100), text: (t, e) => "Tilt " + e + "%", send: (t, e) => ["cover", "set_cover_tilt_position", { tilt_position: e }] },
    vol: { value: (t, e) => Math.round(e * 100) / 100, text: (t, e) => Math.round(e * 100) + "%", send: (t, e) => ["media_player", "volume_set", { volume_level: e }] },
    // the redrawn popups' tracks (17 Nov): warmth flipped (cold at the left), a fan's speed, a valve's position, a
    // cover's tilt as a level
    ctf: {
      value: (t, e) => {
        const [a, o] = So(t);
        return Math.round(a + Math.max(0, Math.min(1, e)) * (o - a));
      },
      /* the wheel: 0 the warmest */
      text: (t, e) => e.toLocaleString() + "k",
      send: (t, e) => ["light", "turn_on", { color_temp_kelvin: e }]
    },
    fan: { value: (t, e) => {
      const a = $t(t).percentage_step || 1;
      return Math.round(e * 100 / a) * a;
    }, text: (t, e) => Math.round(e) + "%", send: (t, e) => ["fan", "set_percentage", { percentage: Math.round(e) }] },
    valve: { value: (t, e) => Math.round(e * 100), text: (t, e) => e + "%", send: (t, e) => ["valve", "set_valve_position", { position: e }] },
    tiltp: { value: (t, e) => Math.round(e * 100), text: (t, e) => e + "%", send: (t, e) => ["cover", "set_cover_tilt_position", { tilt_position: e }] },
    // the light popup's vertical colour (17 Nov): red at the top, through the spectrum, to red at the bottom
    huev: { value: (t, e) => Math.round((e % 1 + 1) % 1 * 360) % 360, text: () => "Colour", send: (t, e) => {
      var a;
      return ["light", "turn_on", { hs_color: [e, Math.max(60, ((a = $t(t).hs_color) == null ? void 0 : a[1]) || 100)] }];
    } }
  };
  function a0(t, e, a, o, s, c) {
    const d = e + "|" + a;
    ua.add(d), Vt(d);
    const f = Number(t.style.getPropertyValue("--f")) || 0, h = -Math.log(0.9) / 16, y = performance.now(), _ = Math.max(0, Math.log(Math.abs(o) / 0.02) / h);
    let k = !1, C = f;
    const A = () => {
      k || (k = !0, t._stopCoast = null, clearTimeout(W), ua.delete(d), jn(e, a));
    };
    t._stopCoast = () => {
      k = !0, clearTimeout(W), ua.delete(d), t._stopCoast = null;
    };
    const I = (B) => {
      if (k) return;
      const L = Math.min(_, B - y), J = c(f + o / h * (1 - Math.exp(-h * L)) / s), R = J === C && L > 0 && e !== "huev";
      C = J, t.isConnected && Ti(t, e, a, C), L >= _ || R || !t.isConnected ? A() : requestAnimationFrame(I);
    }, W = setTimeout(() => I(y + _), _ + 50);
    requestAnimationFrame(I);
  }
  function Ti(t, e, a, o) {
    var y, _;
    const s = nn[e].value(a, o);
    Ia.set(e + "|" + a, s), Vt(e + "|" + a);
    const c = Math.round(o * 100) + "%", d = t.querySelector("i");
    if (e === "tilt") {
      d.style.width = "calc((100% - 8px) * " + o + ")";
      const [k, C] = t.querySelectorAll("span");
      k.classList.toggle("lit", o > 0.08), C.classList.toggle("lit", o > 0.92), Ba.delete(a), To = To.map(() => ""), wp(a).forEach((A) => A.update(ks(a)));
    } else if (t.classList.contains("tfWheel")) {
      t.style.setProperty("--f", String(Math.round(o * 1e4) / 1e4)), t.style.setProperty("--pick", ui(e, o)), t.classList.remove("tfWheelOff"), t.setAttribute("aria-valuenow", String(Math.round((o % 1 + 1) % 1 * 100)));
      const k = (y = t.closest(".tfMore")) == null ? void 0 : y.querySelector(".tfMoreState");
      k && (k.textContent = nn[e].text(a, s));
      return;
    } else if (t.dataset.axis === "y")
      if (d) d.style.height = c;
      else {
        let k = t.querySelector("b");
        k || (k = document.createElement("b"), t.appendChild(k)), k.style.top = Math.round((1 - o) * 1e3) / 10 + "%";
      }
    else if (d) d.style.width = c;
    else {
      let k = t.querySelector("b");
      k || (k = document.createElement("b"), t.appendChild(k)), k.style.left = c;
    }
    t.setAttribute("aria-valuenow", String(Math.round(o * 100)));
    const f = t.querySelector(".tfBarVal");
    f && (f.textContent = nn[e].text(a, s));
    const h = t.closest(".tfMore") ? t.closest(".tfMore").querySelector(".tfMoreState") : (_ = t.closest(".tfAction")) == null ? void 0 : _.querySelector(".tfName .activityRowMeta");
    h && (h.textContent = nn[e].text(a, s));
  }
  function jn(t, e) {
    const a = t + "|" + e, o = Ia.get(a), s = Fa.get(a), [c, d, f] = nn[t].send(e, o), h = () => setTimeout(() => {
      Fa.get(a) === s && Ia.delete(a), Ne();
    }, 1500);
    Ye(c, d, e, f).then(h, h);
  }
  function Pp(t) {
    t.addEventListener("click", (e) => {
      var o;
      const a = e.target.closest("[data-act],[data-acts],[data-more],[data-more-close],[data-more-back],[data-details],[data-details-close],[data-go],[data-summary],[data-star],[data-favs-edit],[data-area-back],[data-board-more],[data-board-act],[data-board-show],[data-fav-hide],[data-energy-pick],[data-more-page],[data-path],[data-area-pick],.tfAreaPanel");
      if (ma && !e.target.closest(".tfBoardMenu,[data-board-more]") && Co(), !(!a || !t.contains(a) || a.disabled))
        if (a.dataset.boardMore)
          (ma == null ? void 0 : ma.key) === a.dataset.boardMore ? Co(!0) : Ff(a.dataset.boardMore, a);
        else if (a.dataset.boardAct) qf(ma.key, a.dataset.boardAct);
        else if (a.dataset.boardShow) Cl(a.dataset.boardShow);
        else if (a.dataset.favHide) Ud(a.dataset.favHide, !1);
        else if (a.dataset.energyPick) dd(a.dataset.energyPick);
        else if (a.dataset.areaPick) Bp(a.dataset.areaPick);
        else if (a.dataset.act) pc(a.dataset.act);
        else if (a.hasAttribute("data-details")) ec(!(ht != null && ht.details));
        else if (a.hasAttribute("data-details-close")) ec(!1);
        else if (a.dataset.summary) rd(a.dataset.summary, a);
        else if (a.dataset.star) ad(a.dataset.star);
        else if (a.hasAttribute("data-more-back")) {
          const s = ht.id;
          ht = ht.back, lc(), (o = Ct.querySelector('.tfMore [data-more="' + CSS.escape(s) + '"]')) == null || o.focus({ preventScroll: !0 });
        } else a.hasAttribute("data-favs-edit") ? Ss("favourites", a) : a.dataset.acts ? JSON.parse(a.dataset.acts).forEach(([s, c, d, f]) => Ye(s, c, d, f).catch(() => {
        })) : a.dataset.more ? Ss(a.dataset.more, a) : a.hasAttribute("data-more-close") ? _s() : a.dataset.morePage ? Ms(a.hasAttribute("data-more-toggle") && ((ht == null ? void 0 : ht.page) || 0) === Number(a.dataset.morePage) ? 0 : Number(a.dataset.morePage), a.dataset.moreMode ?? null, !0) : a.dataset.path ? od(a.dataset.path) : a.dataset.go ? zl("room:" + a.dataset.go) : a.hasAttribute("data-area-back") ? Gl() : a.classList.contains("tfAreaPanel") && !a.classList.contains("active") && Ep(a);
    }), t.addEventListener("keydown", (e) => {
      var o, s, c, d, f, h, y;
      const a = e.target;
      if ((o = a.dataset) != null && o.more && a.tagName !== "BUTTON" && (e.key === "Enter" || e.key === " ") && (e.preventDefault(), Ss(a.dataset.more, a)), (s = a.dataset) != null && s.energyPick && (e.key === "Enter" || e.key === " ") && (e.preventDefault(), dd(a.dataset.energyPick)), (c = a.classList) != null && c.contains("tfAreaPanel") && (e.key === "Enter" || e.key === " ") && (e.preventDefault(), Ep(a)), (d = a.dataset) != null && d.summary && (e.key === "Enter" || e.key === " ") && (e.preventDefault(), rd(a.dataset.summary, a)), e.key === "Escape" && ma && t === O) {
        e.preventDefault(), Co(!0);
        return;
      }
      if (e.key === "Escape" && Ca && t === O) {
        e.preventDefault(), _l(!1), (f = l("dashEditNav")) == null || f.focus();
        return;
      }
      if (e.key === "Escape" && Me && t === O && (e.preventDefault(), Gl()), (h = a.dataset) != null && h.blocks) {
        const _ = a.dataset.blocks, k = Jm(e, Math.round(qr(_)));
        if (k == null) return;
        e.preventDefault(), Li(_, k), clearTimeout(Gi.get(_)), Gi.set(_, setTimeout(() => jn("pos", _), 500));
        return;
      }
      if ((y = a.dataset) != null && y.drag && ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"].includes(e.key)) {
        e.preventDefault();
        const [_, k] = a.dataset.drag.split("|"), C = a.classList.contains("tfWheel") ? Number(a.style.getPropertyValue("--f")) || 0 : Number(a.getAttribute("aria-valuenow")) / 100, A = e.key === "Home" ? 0 : e.key === "End" ? 1 : Math.max(0, Math.min(1, C + (e.key === "ArrowLeft" || e.key === "ArrowDown" ? -0.05 : 0.05)));
        Ti(a, _, k, A), jn(_, k);
      }
    }), t.addEventListener("pointerdown", (e) => {
      var be, we;
      const a = e.target.closest("[data-blocks]");
      if (a && e.button === 0) {
        e.preventDefault(), Qm(a, e);
        return;
      }
      const o = e.target.closest("[data-drag]");
      if (!o || e.button > 0) return;
      const [s, c] = o.dataset.drag.split("|"), d = s === "bright" && !qo(c), f = e.pointerType !== "mouse";
      if (d && !f) {
        pc(Pt("light", "toggle", c));
        return;
      }
      const h = o.classList.contains("tfWheel"), y = s === "huev";
      (be = o._stopCoast) == null || be.call(o);
      const _ = (s === "bright" || h) && ((we = M[c]) == null ? void 0 : we.state) !== "on", k = s + "|" + c;
      ua.add(k), Vt(k);
      const C = s === "tilt" ? 4 : 0, A = o.dataset.axis === "y", I = () => A ? o.getBoundingClientRect().height * (h ? 2 : 1) : o.getBoundingClientRect().width - C * 2, W = (ee) => y ? ee : Math.max(0, Math.min(1, ee));
      let B = e.clientY, L = performance.now(), J = 0;
      const R = (ee) => {
        const ue = o.getBoundingClientRect();
        return Math.max(0, Math.min(1, A ? 1 - (ee.clientY - ue.top) / I() : (ee.clientX - ue.left - C) / I()));
      };
      let q = f ? "waiting" : _ || h ? "pressed" : "dragging", ot = 0;
      const Bt = e.clientX, Dt = e.clientY, jt = (ee, ue) => Math.hypot(ee.clientX - Bt, ee.clientY - Dt) > ue, gt = () => {
        try {
          o.setPointerCapture(e.pointerId);
        } catch {
        }
      };
      f || (e.preventDefault(), gt()), q === "dragging" && Ti(o, s, c, R(e));
      const St = () => {
        var ee, ue;
        q = "sliding", bn = o, o.classList.add("held"), gt(), (ee = navigator.userActivation) != null && ee.hasBeenActive && ((ue = navigator.vibrate) == null || ue.call(navigator, 8)), ot = h ? Number(o.style.getPropertyValue("--f")) || 0 : _ ? ($a[c] ?? 100) / 100 : Number(o.getAttribute("aria-valuenow")) / 100;
      }, Zt = (ee) => {
        if (q === "waiting" && jt(ee, zi) ? !d && (A ? Math.abs(ee.clientY - Dt) > Math.abs(ee.clientX - Bt) : Math.abs(ee.clientX - Bt) > Math.abs(ee.clientY - Dt)) ? St() : q = "gone" : q === "pressed" && jt(ee, 4) && (h ? St() : q = "dragging"), h) {
          const ue = performance.now();
          ue > L && (J = J * 0.4 + (B - ee.clientY) / (ue - L) * 0.6), B = ee.clientY, L = ue;
        }
        q === "sliding" ? Ti(o, s, c, (h ? W : (ue) => Math.max(0, Math.min(1, ue)))(ot + (A ? Dt - ee.clientY : ee.clientX - Bt) / I())) : q === "dragging" && Ti(o, s, c, R(ee));
      }, re = (ee) => {
        ["pointermove", "pointerup", "pointercancel"].forEach((ue, oa) => o.removeEventListener(ue, oa ? re : Zt)), o.classList.remove("held"), bn === o && (bn = null), ua.delete(k), q === "sliding" && h && Math.abs(J) > 0.25 && performance.now() - L < 80 && !Ge() ? a0(o, s, c, J, I(), W) : q === "sliding" || q === "dragging" ? jn(s, c) : ee.type === "pointerup" && d ? pc(Pt("light", "toggle", c)) : ee.type === "pointerup" && _ && (q === "waiting" || q === "pressed") && Ye("light", "turn_on", c, h ? nn[s].send(c, nn[s].value(c, Number(o.style.getPropertyValue("--f")) || 0))[2] : void 0).catch(() => {
        }), xo && q !== "sliding" && q !== "dragging" && Ne();
      };
      o.addEventListener("pointermove", Zt), o.addEventListener("pointerup", re), o.addEventListener("pointercancel", re);
    }), t.addEventListener("touchmove", (e) => {
      bn && e.cancelable && e.preventDefault();
    }, { passive: !1 });
  }
  return O && m && (ef(), Pp(O), O.addEventListener("pointerdown", e0), Pp(Ct), Ct.addEventListener("click", (t) => {
    t.target === Ct && _s();
  }), (Rp = r.getElementById("homeNav")) == null || Rp.addEventListener("click", () => {
    Me && Gl();
  }), (Hp = r.querySelector(".bottomNav")) == null || Hp.insertAdjacentHTML("beforeend", '<button class="navBtn" id="dashEditNav" type="button" title="Edit" aria-label="Edit the dashboard" aria-pressed="false" hidden>' + Ns + "</button>"), (Op = l("dashEditNav")) == null || Op.addEventListener("click", () => w ? Fl(!Lo) : _l(!Ca)), O.addEventListener("pointerdown", im), O.addEventListener("pointerdown", Of), O.addEventListener("click", (t) => {
    w && Lo && t.target.closest(".tfBoardItem") && (t.preventDefault(), t.stopPropagation());
  }, !0), O.addEventListener("click", (t) => {
    t.target.closest("[data-hc-home-wx]") && !Lo && zl("weather");
  }), O.addEventListener("scroll", (t) => {
    var e;
    (e = t.target.classList) != null && e.contains("hcFadeList") && Pd(t.target);
  }, !0), new ResizeObserver(() => {
    u.classList.contains("tfDash") && hl() !== dl ? Ne() : hs();
  }).observe(O), window.addEventListener("resize", hs, { passive: !0 }), Ct.addEventListener("keydown", (t) => {
    var a, o, s;
    const e = Ct.querySelector(".tfMoreDrop.open");
    if (e && t.key === "Escape") {
      t.stopPropagation(), ic(!1), e.querySelector(".tfMoreDropBtn").focus();
      return;
    }
    if (e && (t.key === "ArrowUp" || t.key === "ArrowDown")) {
      t.preventDefault();
      const c = [...e.querySelectorAll('[role="option"]')], d = c.indexOf(document.activeElement) >= 0 ? c.indexOf(document.activeElement) : c.indexOf(Ct.getRootNode().activeElement);
      (a = c[Math.max(0, Math.min(c.length - 1, d + (t.key === "ArrowDown" ? 1 : -1)))]) == null || a.focus();
      return;
    }
    if (t.key === "Escape")
      t.stopPropagation(), ht != null && ht.details ? ec(!1) : _s();
    else if ((t.key === "ArrowLeft" || t.key === "ArrowRight") && ((s = (o = t.target).closest) != null && s.call(o, ".tfMoreDots"))) {
      t.preventDefault();
      const c = [...Ct.querySelectorAll(".tfMoreDots [data-more-page]")], d = c.findIndex((h) => h.getAttribute("aria-selected") === "true"), f = c[Math.max(0, Math.min(c.length - 1, d + (t.key === "ArrowRight" ? 1 : -1)))];
      f && Ms(Number(f.dataset.morePage), f.dataset.moreMode ?? null, !0);
    }
  })), vt(), {
    update(t) {
      if (!m) return;
      const e = !Object.keys(M).length;
      M = { ...Object.fromEntries(Object.entries(M).filter(([o]) => bo(o))), ...t || {} };
      for (const o in M) o.startsWith("light.") && M[o].state === "on" && qo(o) && $r(o, ro(M[o]));
      e ? Ka() : Ne();
    },
    // the bento's animation runs while it's mounted, so it goes while the card is away
    suspend() {
      Or = !0, Re == null || Re.destroy(), Re = null, He == null || He.forEach((t) => t.destroy()), He = null;
    },
    resume() {
      Or = !1, !(!m || !(O != null && O.querySelector("[data-tf]"))) && (Pa.isConnected && Zi(Pa.style.order), Ki());
    }
  };
}
const bb = "0.24.0";
function vb() {
  if (document.getElementById("homecore-fonts")) return;
  const r = document.createElement("link");
  r.id = "homecore-fonts", r.rel = "stylesheet", r.href = "https://fonts.googleapis.com/css2?family=Geist:wght@200;300;400;500;600;700&family=Inter:ital,wght@0,400;0,500;0,600;0,700;0,800;1,500&display=swap", document.head.appendChild(r);
}
class wb extends HTMLElement {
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
    vb();
    const n = this.shadowRoot || this.attachShadow({ mode: "open" });
    n.innerHTML = `<style>${l0}${c0}${d0}${p0}</style>${h0}`;
    const i = n.getElementById("app");
    i.style.opacity = "0", this._shell = m0(n, {
      setLight: (l) => this.classList.toggle("lightBody", l),
      fullscreenSupported: !!(this.requestFullscreen || this.webkitRequestFullscreen),
      toggleFullscreen: () => this._toggleFullscreen()
    }), this._lastStates = this._hass.states, this._test = gb(n, { config: this._config, getHass: () => this._hass }), this._test.update(this._hass.states), w1(n, i), x1(n), this.isConnected || this._test.suspend(), i.style.transition = "opacity .2s ease", i.style.opacity = "";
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
customElements.get("homecore-card") || (customElements.define("homecore-card", wb), window.customCards = window.customCards || [], window.customCards.push({
  type: "homecore-card",
  name: "HomeCore",
  description: "A test environment for the HomeCore design language.",
  preview: !1
}), console.info(`%c HOMECORE %c ${bb} `, "background:#03a9f4;color:#090909;font-weight:700", ""));
