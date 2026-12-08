var k0 = Object.defineProperty;
var S0 = (r, n, i) => n in r ? k0(r, n, { enumerable: !0, configurable: !0, writable: !0, value: i }) : r[n] = i;
var th = (r, n, i) => S0(r, typeof n != "symbol" ? n + "" : n, i);
const _0 = ':host{display:flex;flex-direction:column;min-height:calc(100dvh - var(--header-height,0px));position:relative;background:#050505;color-scheme:dark;--color-bg-ground:#090909;--color-bg-card:#222222;--color-bg-tile:#2b2b2b;--color-fill-bright:#f1f1f1;--color-text-primary:#d9d9d9;--color-text-muted:#969696;--color-text-on-bright:#090909;--color-line:rgba(255,255,255,.14);--color-border-focus:#03a9f4;--color-accent-primary:#03a9f4;--color-text-on-accent:#090909;--color-bg-danger:#311313;--color-bg-danger-fill:#d53d3d;--color-border-danger:#8c2e2e;--color-text-danger:#ff7777;--color-text-on-danger:#ffffff;--color-state-hover:rgba(255,255,255,.08);--color-bg-chip:#090909;--color-fill-selected:#f1f1f1;--color-text-on-selected:#090909;--color-bg-segment-selected:#2b2b2b;--wx-clear:#03a9f4;--wx-cloudy:#d8d6d6;--wx-night:#1d2b4f;--wx-cloud-bright:#f1f1f1;--color-state-pressed:rgba(255,255,255,.14);--color-state-hover-on-bright:rgba(0,0,0,.06);--color-state-pressed-on-bright:rgba(0,0,0,.12);--scrim:rgba(0,0,0,.66);--lift:rgba(0,0,0,.5)}*{box-sizing:border-box}#app{color:var(--text);font-family:Inter,system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,sans-serif;transition:background .25s ease,color .25s ease;-webkit-font-smoothing:antialiased}[hidden]{display:none!important}button,input{font:inherit}#app{flex:1;display:flex;flex-direction:column;width:100%;margin:0;padding:0;background:var(--bg);text-align:left}#app{--bg:var(--color-bg-ground);--page:var(--color-bg-ground);--card:var(--color-bg-card);--card2:var(--color-bg-card);--modal:var(--color-bg-card);--timer:var(--color-bg-ground);--tile:var(--color-bg-tile);--tile-2:var(--color-bg-tile);--row:var(--color-bg-tile);--row-rest:var(--color-bg-tile);--raised:var(--color-bg-tile);--chip:var(--color-bg-tile);--segment:var(--color-bg-tile);--seg-on:var(--color-bg-segment-selected);--scroll-thumb:var(--color-bg-tile);--control:var(--color-bg-ground);--control-2:var(--color-bg-ground);--sunken:var(--color-bg-ground);--input:var(--color-bg-ground);--track:var(--color-bg-ground);--icon-bg:var(--color-bg-chip);--seg-bg:var(--color-bg-ground);--switch-off:var(--color-bg-ground);--stage:var(--color-bg-ground);--text:var(--color-text-primary);--soft:var(--color-text-primary);--muted:var(--color-text-muted);--border-hover:var(--color-text-muted);--knob-off:var(--color-text-muted);--today-ring:var(--color-text-muted);--line:var(--color-line);--lineb:var(--color-line);--field-line:var(--color-line);--divider:var(--color-line);--bright:var(--color-fill-bright);--slider-fill:var(--color-fill-bright);--segment-fill:var(--color-fill-bright);--timer-fill:var(--color-fill-bright);--on-bright:var(--color-text-on-bright);--hover:var(--color-state-hover);--wash-2:var(--color-state-hover);--danger:var(--color-text-danger);--danger-bg:var(--color-bg-danger);--danger-line:var(--color-border-danger);--danger-fill:var(--color-bg-danger-fill);--on-danger-fill:var(--color-text-on-danger);--primary:var(--color-accent-primary)}.shell{flex:1;display:flex;flex-direction:column;position:relative;width:100%;background:var(--page);border-radius:0;overflow:visible;transition:background .28s ease}#app.paused .shell{background:var(--primary)}#app.light.paused .shell{background:color-mix(in srgb,var(--primary) 55%,var(--color-bg-card))}#app.light{--color-bg-ground:#eeebe8;--color-bg-card:#fbf9f6;--color-bg-tile:#f3efea;--color-fill-bright:#26221e;--color-text-primary:#26221e;--color-text-muted:#6a625a;--color-text-on-bright:#fbf9f6;--color-text-on-accent:#26221e;--color-line:rgba(38,34,30,.12);--color-bg-danger:#f5dede;--color-border-danger:#e3a0a0;--color-text-danger:#b42a2a;--color-state-hover:rgba(38,34,30,.06);--color-state-pressed:rgba(38,34,30,.12);--color-bg-chip:#fbf9f6;--color-fill-selected:#26221e;--color-text-on-selected:#fbf9f6;--color-bg-segment-selected:#fbf9f6;--color-accent-primary:#03a9f4;--color-border-focus:#03a9f4;--scrim:rgba(38,34,30,.32);--lift:rgba(38,34,30,.16)}.view{display:none;width:100%;max-width:1184px;margin:0 auto;padding:var(--ha-space-6, 24px) var(--ha-space-6, 24px) 76.8px}.view.active{display:block;flex:1 0 auto}.card,.panel,.tile{position:relative;background:var(--card);border-radius:36px;padding:var(--ha-space-6, 24px);border-top:.32px solid var(--line);border-left:.32px solid var(--line);border-right:.32px solid var(--line);border-bottom:.16px solid var(--lineb)}.grid{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:var(--ha-space-4, 16px)}.pill,.primary,.navBtn,.tab,.back{cursor:pointer}.pill{min-height:0;padding:var(--ha-space-1, 4px) 0;border:0;border-radius:0;background:transparent;color:var(--text);text-decoration-line:underline;text-decoration-thickness:.8px;text-underline-offset:3.2px}.tab,.back{border-radius:799.2px;min-height:44px;padding:0 var(--ha-space-4, 16px);background:var(--control);border:.32px solid var(--line);color:var(--text)}.primary{border-radius:799.2px;min-height:44px;padding:0 var(--ha-space-4, 16px);border:0;background:var(--bright);color:var(--on-bright)}.hcAreaGallery{grid-column:span 12;display:flex;gap:var(--ha-space-4, 16px);height:288px;overflow:hidden}.hcAreaPanel{position:relative;height:288px;flex:1 1 72px;min-width:70.4px;background:var(--card);border-radius:28.8px;padding:var(--ha-space-6, 24px);border-top:.32px solid var(--line);border-left:.32px solid var(--line);border-right:.32px solid var(--line);border-bottom:.16px solid var(--lineb);overflow:hidden;box-sizing:border-box;transition:flex .32s ease;cursor:pointer}.hcAreaPanel.active{flex:7 1 0;min-width:0;cursor:default}.hcAreaPanel{--edge-proximity:0;--cursor-angle:45deg;--edge-sensitivity:36;--color-sensitivity:56;--cone-spread:25;--fill-opacity:.18;--glow-color-60:hsl(199deg 97% 68% / 60%);--glow-color-40:hsl(199deg 97% 68% / 40%);--glow-color-30:hsl(199deg 97% 68% / 30%);--glow-color-20:hsl(199deg 97% 68% / 20%);--glow-color-10:hsl(199deg 97% 68% / 10%);--gradient-one:radial-gradient(at 80% 55%,#c084fc 0px,transparent 50%);--gradient-two:radial-gradient(at 69% 34%,#f472b6 0px,transparent 50%);--gradient-three:radial-gradient(at 8% 6%,#38bdf8 0px,transparent 50%);--gradient-four:radial-gradient(at 41% 38%,#c084fc 0px,transparent 50%);--gradient-five:radial-gradient(at 86% 85%,#f472b6 0px,transparent 50%);--gradient-six:radial-gradient(at 82% 18%,#38bdf8 0px,transparent 50%);--gradient-seven:radial-gradient(at 51% 4%,#f472b6 0px,transparent 50%);isolation:isolate}.hcAreaPanel:before,.hcAreaPanel:after{content:"";position:absolute;top:0;right:0;bottom:0;left:0;border-radius:inherit;pointer-events:none;transition:opacity .18s ease-out}.hcAreaPanel:before{z-index:2;border:.8px solid transparent;background:linear-gradient(var(--card) 0 100%) padding-box,linear-gradient(#fff0 0,#fff0) border-box,var(--gradient-one) border-box,var(--gradient-two) border-box,var(--gradient-three) border-box,var(--gradient-four) border-box,var(--gradient-five) border-box,var(--gradient-six) border-box,var(--gradient-seven) border-box;opacity:clamp(0,calc(.72 * (var(--edge-proximity) - var(--color-sensitivity)) / (100 - var(--color-sensitivity))),.72);-webkit-mask-image:conic-gradient(from var(--cursor-angle) at center,black calc(var(--cone-spread) * 1%),transparent calc((var(--cone-spread) + 15) * 1%),transparent calc((100 - var(--cone-spread) - 15) * 1%),black calc((100 - var(--cone-spread)) * 1%));mask-image:conic-gradient(from var(--cursor-angle) at center,black calc(var(--cone-spread) * 1%),transparent calc((var(--cone-spread) + 15) * 1%),transparent calc((100 - var(--cone-spread) - 15) * 1%),black calc((100 - var(--cone-spread)) * 1%))}.hcAreaPanel:after{z-index:1;border:.8px solid transparent;background:var(--gradient-one) padding-box,var(--gradient-two) padding-box,var(--gradient-three) padding-box,var(--gradient-four) padding-box,var(--gradient-five) padding-box,var(--gradient-six) padding-box,var(--gradient-seven) padding-box;opacity:clamp(0,calc(var(--fill-opacity) * (var(--edge-proximity) - var(--color-sensitivity)) / (100 - var(--color-sensitivity))),.18);mix-blend-mode:soft-light;-webkit-mask-image:conic-gradient(from var(--cursor-angle) at center,transparent 5%,black 15%,black 85%,transparent 95%);mask-image:conic-gradient(from var(--cursor-angle) at center,transparent 5%,black 15%,black 85%,transparent 95%)}#app.light .hcAreaPanel{--glow-color-40:hsl(199deg 97% 48% / 40%);--glow-color-30:hsl(199deg 97% 48% / 30%);--glow-color-20:hsl(199deg 97% 48% / 20%);--glow-color-10:hsl(199deg 97% 48% / 10%)}.hcAreaPanel:not(.active) .panelExpanded{opacity:0;filter:blur(8px);pointer-events:none}.hcAreaPanel:not(.active) .panelCollapsed{opacity:1;filter:blur(0)}.hcAreaPanel.active .panelExpanded{opacity:1;filter:blur(0);pointer-events:auto}.hcAreaPanel.active .panelCollapsed{opacity:0;filter:blur(6.4px);pointer-events:none}.panelExpanded{position:relative;z-index:4;width:100%;height:100%;min-width:0;box-sizing:border-box;display:flex;flex-direction:column;justify-content:space-between;transition:opacity .22s ease,filter .22s ease}.panelCollapsed{position:absolute;top:0;right:0;bottom:0;left:0;z-index:4;display:flex;align-items:center;justify-content:center;opacity:0;filter:blur(6.4px);transition:opacity .22s ease,filter .22s ease}.hcAreaPanelTop{display:flex;justify-content:space-between;align-items:flex-start;gap:var(--ha-space-6, 24px);width:100%;min-width:0;box-sizing:border-box}@media (max-width:900px){.hcAreaGallery{overflow-x:auto;scroll-snap-type:x mandatory;padding-bottom:var(--ha-space-1, 4px)}.hcAreaPanel,.hcAreaPanel.active{height:288px;flex:0 0 min(68.8vw,544px);min-width:min(68.8vw,544px);scroll-snap-align:start}.panelCollapsed{display:none}.hcAreaPanel:not(.active) .panelExpanded{opacity:1;filter:none;pointer-events:auto}}.activityHeader{display:flex;align-items:center;gap:var(--inset);margin-bottom:var(--inset)}.icon{width:var(--glyph-size);height:var(--glyph-size);flex:none;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}.icon *{vector-effect:non-scaling-stroke}.activityRows{display:grid;gap:var(--ha-space-2, 8px)}.activityRow{display:grid;grid-template-columns:44px minmax(0,1fr);align-items:center;gap:var(--ha-space-3, 12px);background:var(--tile-2);border-radius:24px;padding:var(--ha-space-3, 12px) var(--ha-space-4, 16px)}.activityRowMeta{color:var(--soft);margin-top:var(--ha-space-1, 4px)}.toast{position:absolute;right:20.8px;top:20.8px;z-index:60;background:var(--bright);color:var(--on-bright);border-radius:799.2px;padding:var(--ha-space-2, 8px) var(--ha-space-3, 12px);opacity:0;transform:translateY(-6.4px);pointer-events:none;transition:opacity .18s ease,transform .18s ease}.toast.show{opacity:1;transform:none}.sectionLabel{margin:0 0 var(--ha-space-2, 8px) var(--ha-space-6, 24px)}.settingsHeader{display:flex;align-items:center;gap:var(--ha-space-3, 12px);margin-bottom:var(--ha-space-6, 24px)}.back{width:44px;padding:0;font-size:24px}.tabs.rubberTabs{position:relative;display:inline-flex;gap:0;padding:var(--ha-space-1, 4px);margin-bottom:var(--ha-space-4, 16px);border-radius:12.8px;background:var(--control);border:.32px solid var(--line);overflow:hidden}.rubberIndicator{position:absolute;top:3.2px;left:3.2px;height:calc(100% - 6.4px);width:0;border-radius:12.8px;background:var(--bright);transition:left .34s cubic-bezier(.2,1.35,.4,1),width .34s cubic-bezier(.2,1.35,.4,1),transform .18s ease;transform-origin:center;z-index:0}.tabs.rubberTabs .tab{position:relative;z-index:1;min-height:44px;padding:0 var(--ha-space-4, 16px);border:0;background:transparent;color:var(--text)}.tabs.rubberTabs .tab.active{color:var(--on-bright)}.settingsPane{display:none}.settingsPane.active{display:block}.toggleList{display:grid;gap:var(--ha-space-2, 8px)}.toggleRow{display:flex;justify-content:space-between;align-items:center;gap:var(--ha-space-4, 16px);background:var(--raised);border-radius:22.4px;padding:var(--ha-space-4, 16px) var(--ha-space-4, 16px)}.status{color:var(--muted);margin-top:var(--ha-space-1, 4px)}.note{color:var(--muted);line-height:1.5;max-width:688px}.switch{position:relative;width:40px;height:24px;padding:0;border-radius:var(--r-inner);background:var(--line);border:.4px solid var(--line);opacity:1;flex:0 0 auto;cursor:pointer;transition:background .18s ease,opacity .18s ease}.switch:after{content:"";position:absolute;width:20px;height:20px;top:50%;left:1.6px;border-radius:10px 4px 4px 10px;background:var(--text);transform:translateY(-50%);transition:left .18s ease,border-radius .18s ease,background .18s ease}.switch.on{background:var(--color-accent-primary);opacity:1}.switch.on:after{left:calc(100% - 21.6px);border-radius:4px 10px 10px 4px;background:#fff}.themeChoice{display:flex;gap:var(--ha-space-2, 8px);flex-wrap:wrap;align-items:center;margin:0}.themeBtn{min-height:32px;padding:0 var(--ha-space-3, 12px);border:.32px solid var(--field-line);background:var(--control-2);color:var(--text);cursor:pointer}.themeBtn.active{background:var(--bright);color:var(--on-bright);border-color:var(--bright)}.wxLayoutBtn{min-height:32px;padding:0 var(--ha-space-3, 12px);border:.32px solid var(--field-line);background:var(--control-2);color:var(--text);cursor:pointer}.wxLayoutBtn[aria-pressed=true]{background:var(--bright);color:var(--on-bright);border-color:var(--bright)}.settingsSelect{min-width:96px;min-height:32px;padding:0 var(--ha-space-6, 24px) 0 var(--ha-space-3, 12px);border-radius:var(--r-inner);border:.32px solid var(--field-line);background:var(--control-2);color:var(--text);font:inherit}.bottomNav{position:sticky;bottom:22.4px;display:flex;gap:var(--ha-space-6, 24px);z-index:100;width:max-content;margin:-65.6px 0 0 22.4px}.navBtn{width:44px;height:44px;padding:0;border-radius:16px;background:var(--control);border:.32px solid var(--line);color:var(--text)}.navBtn.active{background:var(--color-fill-selected);color:var(--color-text-on-selected)}@media (max-width:900px){.grid{grid-template-columns:1fr}}@media (max-width:620px){#app{padding:0}.shell{border-radius:0}.view{padding:var(--ha-space-4, 16px) var(--ha-space-4, 16px) 75.2px}}.card,.panel,.tile{border-radius:var(--r-card)}:host(:fullscreen){overflow:auto;width:100vw;height:100vh}#app :focus{outline:none}#app :focus-visible{outline:2.4px solid var(--primary);outline-offset:2.4px}#app .hcAreaPanel:focus-visible{outline-offset:-2.4px}@media (max-width:620px){.bottomNav{margin-left:var(--ha-space-4, 16px)}}.grid>*{min-width:0}.activityRowMeta{color:var(--text);margin-top:1.6px;font-variant-numeric:tabular-nums}:host{--primary:#03A9F4;--font:Inter,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;--font-tile:Geist,var(--font);--w-regular:400;--w-medium:500;--w-semibold:600;--w-bold:700;--w-heavy:800;--t-display:52px;--t-title:22px;--t-card-title:18px;--t-value:16px;--t-section:18px;--t-strong:14px;--t-body:12px;--t-caption:12px;--lh-display:1.05;--lh-title:1;--t-wx-temp:64px;--t-wx-range:24px;--t-tile-title:14px;--lh-tile-title:20px;--t-tile-detail:16px;--lh-tile-detail:20px;--inset:var(--ha-space-3, 12px);--r-card:36px;--r-tile:24px;--r-inner:16px;--r-fine:12px;--tile-min:56px;--chip-size:40px;--glyph-size:32px;--gutter:var(--ha-space-6, 24px);--grid-gap:var(--ha-space-4, 16px)}@media (max-width:620px){:host{--t-display:46px;--t-title:20px;--t-value:20px;--t-section:16px;--t-strong:15px;--t-body:14px;--t-caption:11px;--lh-display:.92;--lh-title:1.05}}#app{font-family:var(--font);font-size:var(--t-body);font-weight:var(--w-regular);line-height:1.4}#app button,#app input,#app select,#app textarea{font-family:inherit}:where(#app) strong,:where(#app) b{font-weight:var(--w-bold)}.settingsTitle{font-size:var(--t-display);font-weight:var(--w-heavy);line-height:var(--lh-display);letter-spacing:-.055em}.activityTitle{font-size:var(--t-card-title);font-weight:var(--w-medium);font-style:italic;line-height:1.1;letter-spacing:-.02em;text-box:trim-both cap alphabetic}.activityRowMeta{font-size:var(--t-value);font-weight:var(--w-regular);line-height:1.15;letter-spacing:-.02em}.sectionLabel{font-size:var(--t-section);font-weight:var(--w-regular);line-height:1.2;letter-spacing:-.01em}.activityRowName,.timeLabel{font-family:var(--font-tile);font-size:var(--t-tile-title);font-weight:var(--w-semibold);line-height:var(--lh-tile-title);letter-spacing:0}.toggleRow strong,.primary,.tab,.themeBtn,.wxLayoutBtn,.toast{font-size:var(--t-strong);font-weight:var(--w-semibold);line-height:1.25;letter-spacing:-.01em}.status,.note,.settingsSelect,.pill{font-size:var(--t-body);font-weight:var(--w-regular);line-height:1.4;letter-spacing:0}.metaTable th,#app code{font-size:var(--t-caption);font-weight:var(--w-regular);line-height:1.35;letter-spacing:0}.hcAreaGallery,.hcAreaPanel{height:340px}@media (max-width:900px){.hcAreaPanel,.hcAreaPanel.active{height:320px}}@media (max-width:900px){.hcAreaGallery{height:auto}.hcAreaPanel,.hcAreaPanel.active{height:auto;min-height:320px}}@media (max-width:620px){.view{padding-left:0;padding-right:0}.settingsHeader{margin-left:var(--ha-space-4, 16px);margin-right:var(--ha-space-4, 16px)}.tabs.rubberTabs,.sectionLabel{margin-left:var(--ha-space-4, 16px)}.grid{gap:var(--ha-space-2, 8px)}.sectionLabel{margin-bottom:var(--ha-space-2, 8px)}.hcAreaGallery{gap:var(--ha-space-2, 8px)}.hcAreaPanel,.hcAreaPanel.active{flex:0 0 100%;min-width:100%}.card,.hcAreaPanel{padding:var(--ha-space-4, 16px)}.activityRows{gap:var(--ha-space-2, 8px)}.activityRow{padding:var(--ha-space-3, 12px) var(--ha-space-3, 12px)}}.tabs.rubberTabs .tab{white-space:nowrap}@media (max-width:620px){.tabs.rubberTabs{display:flex;width:max-content;max-width:calc(100% - 32px);overflow-x:auto;scrollbar-width:none}.tabs.rubberTabs::-webkit-scrollbar{display:none}.tabs.rubberTabs .tab{flex:0 0 auto}}.toast{position:fixed;z-index:400;display:flex;align-items:center;gap:var(--ha-space-3, 12px)}.toast.withAction{pointer-events:auto}.toastAction{border:0;padding:0;background:none;color:inherit;font:inherit;text-decoration:underline;text-underline-offset:3px;cursor:pointer}.metaTableWrap{overflow-x:auto}.metaTable{width:100%;border-collapse:collapse}.metaTable th{text-align:left;color:var(--muted);padding:var(--ha-space-3, 12px) var(--ha-space-4, 16px);border-bottom:.32px solid var(--divider);text-transform:uppercase;letter-spacing:.1em}.metaTable td{padding:var(--ha-space-3, 12px) var(--ha-space-4, 16px);border-top:.32px solid var(--divider);vertical-align:middle;color:var(--soft)}.metaTable tbody tr:first-child td{border-top:0}.metaTable :is(th,td):first-child{padding-left:var(--ha-space-1, 4px)}.metaTable :is(th,td):last-child{padding-right:var(--ha-space-1, 4px)}.metaTable .metaSwitchCol{width:1%;white-space:nowrap;text-align:right}.metaTable .metaSwitchCol .switch{display:inline-block;vertical-align:middle}.sheet{position:absolute;left:0;right:0;bottom:0;z-index:31;display:grid;gap:var(--ha-space-4, 16px);max-height:88%;overflow-y:auto;overscroll-behavior:contain;padding:var(--ha-space-3, 12px) var(--ha-space-4, 16px) calc(var(--ha-space-6, 24px) + env(safe-area-inset-bottom,0px));border-radius:var(--r-card) var(--r-card) 0 0;background:var(--modal);box-shadow:0 -.5px 0 var(--divider),0 -18px 40px var(--lift);transform:translateY(105%);visibility:hidden;transition:transform .42s cubic-bezier(.2,.9,.25,1.06),visibility 0s linear .42s}.sheet.open{transform:none;visibility:visible;transition:transform .42s cubic-bezier(.2,.9,.25,1.06)}@media (prefers-reduced-motion: reduce){.sheet{transition:none}}.card,.panel,.hcAreaPanel.active{padding:var(--inset)}.hcAreaPanel{border-radius:var(--r-tile);padding:var(--inset)}.hcAreaPanel.active,.activityRow{border-radius:var(--r-tile)}.activityRow{min-height:var(--tile-min);padding:var(--ha-space-2, 8px) var(--inset);gap:var(--inset)}.activityRow{grid-template-columns:var(--chip-size) minmax(0,1fr)}.activityRows{gap:var(--ha-space-3, 12px)}.activityRowMeta{color:var(--text)}.activityRowMeta{margin-top:0}.navBtn,.back{display:grid;place-items:center;width:var(--chip-size);height:var(--chip-size);min-height:0;padding:0;border-radius:var(--r-inner)}.segBtn{min-height:40px;padding:0 var(--ha-space-6, 24px);border:0;border-radius:var(--r-fine);background:transparent;color:var(--text);cursor:pointer}.segBtn:hover{background:var(--hover)}.tabs.rubberTabs{padding:var(--ha-space-1, 4px);gap:var(--ha-space-1, 4px);border:0;border-radius:var(--r-inner);background:var(--seg-bg)}.rubberIndicator{top:4px;left:4px;height:calc(100% - 8px);border-radius:var(--r-fine);background:var(--seg-on)}.tabs.rubberTabs .tab{min-height:40px;padding:0 var(--ha-space-6, 24px)}.tabs.rubberTabs .tab.active{color:var(--text)}#app.light .rubberIndicator{box-shadow:0 1px 3px var(--lift)}@media (max-width:620px){:host{--gutter:0px;--grid-gap:var(--ha-space-4, 16px)}}#app{--group-bg:var(--card)}.sheet{--group-bg:var(--tile)}.view{padding-left:var(--gutter);padding-right:var(--gutter)}.grid{gap:var(--grid-gap)}#settingsView .toggleList{display:grid;gap:0;border-radius:var(--r-tile);background:var(--group-bg);overflow:hidden}#settingsView .toggleRow{position:relative;display:flex;align-items:center;justify-content:space-between;gap:var(--ha-space-4, 16px);min-height:56px;padding:var(--ha-space-3, 12px) var(--ha-space-4, 16px);border-radius:0;background:transparent}#settingsView .status{color:var(--muted);margin-top:0;font-variant-numeric:tabular-nums}#settingsView .card{display:grid;gap:var(--ha-space-3, 12px);padding:0;border:0;border-radius:0;background:none}#settingsView .card+.card{margin-top:var(--ha-space-8, 32px)}#settingsView .note{margin:0 var(--ha-space-1, 4px) var(--ha-space-1, 4px)}#settingsView .toggleRow>div:first-child{display:grid;gap:2px;min-width:0}@keyframes wxBreathe{50%{transform:scale(1.03)}}@keyframes wxBob{50%{transform:translateY(-1px)}}@keyframes wxDrift{0%,to{transform:translate(-1.5px)}50%{transform:translate(1.5px)}}@keyframes wxFall{0%{transform:translateY(-5px);opacity:0}18%,72%{opacity:1}to{transform:translateY(9px);opacity:0}}@keyframes wxSnow{0%{transform:translateY(-6px);opacity:0}20%,75%{opacity:1}to{transform:translate(1.5px,8px);opacity:0}}@keyframes wxTwinkle{50%{opacity:.35}}.segBtn{transition:background .15s ease,transform .18s cubic-bezier(.34,1.46,.64,1),box-shadow .15s ease,color .15s ease}.segBtn:hover{background:transparent}@media (hover:hover){.segBtn:hover{background:var(--color-state-hover)}}.tabs.rubberTabs .tab.active:hover{background:transparent}.segBtn:active{background:var(--color-state-pressed);transform:scale(.97)}.segBtn:focus-visible{outline:none;box-shadow:inset 0 0 0 2px var(--color-border-focus)}.segBtn:disabled{opacity:.4;cursor:default}', C0 = `#app{--hc-on-accent:#f4f3f3;--hc-open-edge:rgba(255,255,255,.1);--hc-hair:inset 0 0 0 .2px var(--line),inset 0 -.2px 0 var(--line);--hc-hair-all:inset 0 0 0 .4px var(--line)}#app.light{--hc-open-edge:#e3e3e3}#homeView .card{padding:var(--inset);border-radius:var(--r-card);box-shadow:var(--hc-hair)}#homeView .card:has(>.activityHeader){padding-top:var(--ha-space-4, 16px);box-shadow:var(--hc-hair-all)}#homeView .activityHeader{height:28px;padding:0 var(--ha-space-4, 16px);gap:var(--ha-space-6, 24px);margin-bottom:var(--ha-space-4, 16px)}#homeView .activityHeader .activityIcon{display:none}:is(#homeView,.tfMoreBackdrop,.tfEditTray,.tfMiniPhone) .activityTitle{font:italic 500 18px/1.1 var(--font-tile);letter-spacing:-.02em;text-box:none}#homeView .card .activityRows{gap:0}#homeView .card .jointRows{padding:0;background:transparent}#homeView .card .activityRow{min-height:var(--tile-min);padding:var(--ha-space-2, 8px) var(--inset);gap:var(--ha-space-3, 12px);border-radius:var(--r-tile);grid-template-columns:var(--chip-size) minmax(0,1fr);background:transparent}#homeView .activityRowName{font:600 14px/20px var(--font-tile)}#homeView .activityRowMeta{font:400 16px/1.15 var(--font);margin:0}#homeView .card .activityRow.tap{cursor:pointer}#homeView .card .activityRow:is(.tap,:has(.tfName)){transition:background .15s ease,box-shadow .15s ease}#homeView .card .activityRow:is(.tap,:has(.tfName)):hover{background:var(--tile)}#homeView .wxWide{gap:var(--ha-space-4, 16px)}#homeView .wxCondition{display:flex;flex-direction:column;justify-content:space-between;gap:var(--ha-space-3, 12px);padding:var(--ha-space-3, 12px) var(--ha-space-4, 16px);border-radius:28px}#homeView .wxCondName{font:400 18px/1.2 var(--font)}@media (max-width:620px){#homeView .wxDeg{font-size:46px}#homeView .wxRange{font-size:20px}}.tfLabel{grid-column:1/-1}.tfCard{grid-column:span 6;align-self:start;display:flex;flex-direction:column}.tfIcon{display:grid;place-items:center;width:var(--chip-size);height:var(--chip-size);border-radius:var(--r-inner);flex:none;--mdc-icon-size:var(--glyph-size)}#app.house{--hc-icon:#3a3a3a;--hc-icon-ink:var(--text)}#app.house.light{--hc-icon:#e6e6e6;--hc-icon-ink:var(--title)}@media (max-width:620px){#app.house{--grid-gap:var(--ha-space-4, 16px)}#app.house .settingsTitle{font-size:32px}#app.house :is(.tfAreaHead,#settingsView>.settingsHeader) .back{margin-block:calc((32px * .92 - 40px) / 2)}#app.house :is(.tfAreaHead,#settingsView>.settingsHeader) .back svg{width:24px;height:24px}}@container wb-bento (width < 652px){#app.house .wbBento{gap:var(--grid-gap)}#app.house .wbItem[data-size=tile]{width:calc((100% - var(--grid-gap)) / 2)}}#app.house #homeView{overflow-anchor:none}.tfCard .activityRow .tfIcon{background:var(--hc-icon);color:var(--hc-icon-ink)}.tfCard .activityRow{display:grid;align-items:center}.tfBack{display:grid;place-items:center;width:36px;height:36px;padding:0;border:0;background:transparent;color:var(--text);cursor:pointer}.tfBack .icon{width:36px;height:36px}.tfGraph{display:block;width:100%;flex:1;min-height:80px}.tfGraph text{fill:var(--muted);font:400 11px var(--font)}.tfAction{display:flex;flex-direction:column;gap:var(--ha-space-3, 12px);padding:var(--ha-space-4, 16px);border-radius:28px;background:var(--card);box-shadow:var(--hc-hair)}.tfActionHead{display:flex;align-items:center;gap:var(--ha-space-3, 12px);min-width:0}.tfAction>.tfActionHead{margin-bottom:auto}.tfActionHead>:is(div,.tfName){min-width:0}.tfAction .tfIcon{border:0;padding:0;background:var(--hc-icon);color:var(--hc-icon-ink);cursor:pointer}.tfAction.on[data-light] .tfIcon{background:var(--light-soft);color:var(--light-ink)}.tfBar{position:relative;height:44px;border-radius:16px;background:var(--tile);overflow:hidden;cursor:pointer;touch-action:pan-y;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}:is(.tfBar,.tfTilt).held{outline:2px solid var(--primary);outline-offset:-2px}.tfBar i{position:absolute;inset:0 auto 0 0;background:linear-gradient(90deg,#ffc247,#fa0)}.tfBar .was{position:absolute;top:12px;bottom:12px;width:2px;margin-left:-1px;border-radius:1px;background:var(--text);opacity:.22}.tfBar:is(.ct,.hue) .was{width:3px;margin-left:-1.5px;border-radius:2px;background:#fff;box-shadow:0 0 0 1px #00000073;opacity:1}.tfBar:focus-visible{outline:2px solid var(--primary);outline-offset:2px}.tfBlock{grid-column:span 6;align-self:start;display:grid;align-content:start;min-width:0;container-type:inline-size}.tfActions{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:var(--ha-space-3, 12px)}.tfAction{grid-column:span 2}@container (max-width:289px){.tfActions{grid-template-columns:1fr}.tfAction{grid-column:auto}}.tfBar:after{content:"";position:absolute;top:0;right:0;bottom:0;left:0;border-radius:inherit;box-shadow:var(--hc-hair-all);pointer-events:none}.tfAction :is(.activityRowName,.activityRowMeta){white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#app.house #settingsView :is(.rubberTabs:not(.houseTabs),.settingsPane:not(#housePane)){display:none}#app.house #housePane{display:block}#housePane .houseTab{display:none}#housePane .houseTab.active{display:block}#housePane .toggleRow:has(>.switch){flex-direction:row-reverse;justify-content:flex-end}#housePane .toggleRow:has(>.switch)>div:first-child{flex:1}#housePane .toggleRow:has(>.themeChoice,>.settingsSelect){flex-direction:column;align-items:stretch;gap:var(--ha-space-3, 12px)}#housePane .toggleRow>.settingsSelect{width:100%}#housePane .themeChoice[hidden]{display:none}#housePane .houseTab>.card:has(>.tfSetGroup){gap:var(--ha-space-6, 24px)}#housePane .tfSetGroup{display:grid;gap:var(--ha-space-2, 8px)}#housePane .tfSetGroup>.sectionLabel{margin:0 var(--ha-space-4, 16px)}#housePane{container:housepane/inline-size}#housePane .tfLightCards{display:none}@container housepane (width < 720px){#housePane .houseTab .metaTableWrap{display:none}#housePane .tfLightCards{display:grid;gap:var(--ha-space-2, 8px)}}#housePane .wxLayoutBtn:disabled{opacity:.4;cursor:default}.tfTableNote{margin:0 0 var(--ha-space-3, 12px);padding:var(--ha-space-3, 12px) var(--ha-space-4, 16px);border-radius:var(--r-inner);background:color-mix(in srgb,var(--primary) 14%,transparent);color:var(--text)}.tfLightTable td{white-space:nowrap}.tfLightTable td strong{font:600 14px/20px var(--font-tile)}.tfLightTable .settingsSelect{min-width:150px}.tfLightTable .settingsSelect:disabled{opacity:.4}.tfDacPad{min-width:0}.tfDacPad>dual-controller-v3{display:block}.tfBento{grid-column:1/-1;min-width:0}.tfIcon.art{background-size:cover;background-position:center}.tfBar.ct{background:linear-gradient(90deg,#ff9e45,#ffd3a3 32%,#fff7ee 55%,#d7e7ff)}.tfBar.hue{background:linear-gradient(90deg,red,#ff0 17%,#0f0 33%,#0ff,#00f 67%,#f0f 83%,red)}.tfBar b{position:absolute;top:8px;bottom:8px;width:4px;margin-left:-2px;border-radius:2px;background:#fff;box-shadow:0 0 0 .5px #0006,0 1px 3px #00000040}.tfAction:not(.on) .tfBar:is(.ct,.hue){opacity:.45}.tfBar:is(.pos,.vol) i{background:var(--primary)}:is(.tfStep,.tfSeg,.tfBlocks,.tfTilt,.tfChips){font-family:var(--font-tile)}.tfStep{display:flex;align-items:center;height:44px;border-radius:16px;background:var(--tile);box-shadow:var(--hc-hair-all)}.tfStep button{flex:0 1 44px;min-width:32px;height:44px;min-height:0;padding:0;border:0;border-radius:16px;background:transparent;color:var(--text);cursor:pointer}.tfStep svg{display:block;width:22px;height:22px;margin:auto;fill:currentColor}.tfStep output{flex:1 0 auto;white-space:nowrap;text-align:center;font:500 20px/1.2 var(--font-tile);font-variant-numeric:tabular-nums}.tfSeg{display:flex;gap:var(--ha-space-1, 4px);height:44px;padding:var(--ha-space-1, 4px);border-radius:16px;background:var(--tile);box-shadow:var(--hc-hair-all)}.tfSeg button{flex:1;min-width:0;min-height:0;padding:0 var(--ha-space-2, 8px);border:0;border-radius:12px;background:transparent;color:var(--muted);font:600 14px/20px var(--font-tile);cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tfSeg button[aria-pressed=true]{background:var(--bright);color:var(--on-bright)}.tfSeg button:not([aria-pressed]){color:var(--text)}.tfSeg button:disabled{opacity:.4;cursor:default}.tfSeg svg{display:block;width:22px;height:22px;margin:auto;fill:currentColor}#housePane .themeChoice,.tfBoardMenu .tfHeightTabs,.wb .wbSegments{gap:var(--ha-space-1, 4px);padding:var(--ha-space-1, 4px);border:0;border-radius:16px;background:var(--tile);box-shadow:var(--hc-hair-all)}#housePane .themeChoice{display:flex;flex-wrap:nowrap;width:100%}#housePane .themeChoice>button{flex:1 1 0;overflow:hidden;text-overflow:ellipsis}:is(#housePane .themeChoice :is(.wxLayoutBtn,.themeBtn),.tfBoardMenu .tfHeightTabs button,.wb .wbSegments button){height:32px;min-width:0;min-height:0;padding:0 var(--ha-space-3, 12px);border:0;border-radius:12px!important;background:transparent;color:var(--muted);font:600 14px/20px var(--font-tile)!important;white-space:nowrap;cursor:pointer}:is(#housePane .themeChoice :is(.wxLayoutBtn,.themeBtn),.tfBoardMenu .tfHeightTabs button,.wb .wbSegments button):hover:not(:disabled):not([aria-pressed=true]):not([aria-checked=true]):not(.active){background:transparent;color:var(--text)}:is(#housePane .themeChoice :is(.wxLayoutBtn[aria-pressed=true],.themeBtn.active),.tfBoardMenu .tfHeightTabs button[aria-checked=true],.wb .wbSegments button[aria-pressed=true]){background:var(--bright);color:var(--on-bright)}.tfChips{display:flex;flex-wrap:wrap;gap:var(--ha-space-2, 8px)}.tfChips button{height:40px;min-height:0;padding:0 var(--ha-space-4, 16px);border:0;border-radius:16px;background:var(--tile);color:var(--text);font:600 14px/20px var(--font-tile);cursor:pointer;box-shadow:var(--hc-hair-all)}.tfChips button[aria-pressed=true]{background:var(--bright);color:var(--on-bright)}.tfCard .tfPlug .tfIcon{border:0;padding:0;cursor:pointer}.tfCardGraph{height:120px;padding:0 var(--inset)}.tfCardGraph .tfGraph{height:100%}.tfAction.on[data-tone=alarm] .tfIcon{background:#e53935;color:#fff}.tfName{flex:1;display:block;min-width:0;min-height:0;padding:0;border:0;border-radius:0;background:none;color:inherit;font:inherit;text-align:left;cursor:pointer}.tfName>span{display:block}.tfTitleBtn{min-height:0;padding:0;border:0;border-radius:0;background:none;color:inherit;text-align:left;cursor:pointer}.tfAreas{grid-column:1/-1;min-width:0}.tfBlocks{position:relative;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:var(--ha-space-1, 4px);height:44px;padding:var(--ha-space-1, 4px);border-radius:16px;background:var(--tile);box-shadow:var(--hc-hair-all);cursor:pointer;touch-action:none;-webkit-user-select:none;user-select:none;container:blocks/inline-size}.tfBlocks>span{position:relative;display:grid;place-items:center;overflow:hidden;border-radius:4px;transition:background .12s}.tfBlocks>span:first-child{border-radius:12px 4px 4px 12px}.tfBlocks>span:nth-child(4){border-radius:4px 12px 12px 4px}.tfBlocks:not(.fine)>span:hover{background:color-mix(in srgb,var(--text) 7%,transparent)}.tfBlocks i{position:absolute;inset:0 auto 0 0;border-radius:inherit;background:var(--primary)}.tfBlocks b{position:relative;color:var(--text);font:600 14px/1 var(--font-tile);transition:opacity .15s}.tfBlocks b small{font:inherit}@container blocks (width < 164px){.tfBlocks b small{display:none}}.tfBlocks b.lit{color:#fff}.tfBlocks.fine b{opacity:0}.tfTip{position:absolute;bottom:calc(100% + 8px);z-index:2;transform:translate(-50%);padding:var(--ha-space-1, 4px) var(--ha-space-2, 8px);border-radius:7px;background:var(--text);color:var(--card);font:700 12px/16px var(--font-tile);white-space:nowrap;pointer-events:none;opacity:0;transition:opacity .12s}.tfBlocks.fine .tfTip{opacity:1}.tfTilt{position:relative;display:flex;align-items:center;justify-content:space-between;height:44px;border-radius:16px;background:var(--tile);box-shadow:var(--hc-hair-all);cursor:pointer;touch-action:pan-y;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}.tfTilt i{position:absolute;top:4px;bottom:4px;left:4px;border-radius:12px;background:var(--primary)}.tfTilt span{position:relative;padding:0 var(--ha-space-4, 16px);color:var(--text);font:600 14px/1 var(--font-tile)}.tfTilt span.lit{color:#fff}:is(.tfBlocks,.tfTilt):focus-visible{outline:2px solid var(--primary);outline-offset:2px}.tfCoverBtns svg{fill:none}.tfCoverArt{align-self:center;width:min(294px,100%,max(150px,100vh - 520px));aspect-ratio:1;border-radius:24px;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent}.tfCoverArt.x{cursor:ew-resize}.tfCoverArt.y{cursor:ns-resize}.tfCoverArt:focus-visible{outline:none;box-shadow:0 0 0 3px var(--primary)}.tfCoverArt svg{display:block;width:100%;height:100%}.tfSide{grid-column:1/-1;align-self:start;min-width:0}.tfSideLabel{display:flex;align-items:baseline;justify-content:space-between;gap:var(--ha-space-4, 16px);margin-right:var(--ha-space-6, 24px)}#homeView .tfSide.tfSums .card .activityRows{grid-template-columns:repeat(auto-fill,minmax(min(150px,calc(50% - 10px)),1fr))}#homeView .tfSide.tfFavs .card .activityRows{grid-template-columns:repeat(auto-fill,minmax(min(240px,calc(50% - 10px)),1fr))}#homeView .tfSum .tfIcon{background:var(--sum,var(--hc-icon));color:var(--sum-ink,var(--hc-icon-ink))}#app.house .tfSum{--sum-ink:var(--sum-d,var(--hc-icon-ink))}#app.house.light .tfSum{--sum-ink:var(--sum-l,var(--hc-icon-ink))}#app.house .tfSum[data-summary=climate]{--g0:var(--g0-d);--g1:var(--g1-d);--g2:var(--g2-d)}#app.house.light .tfSum[data-summary=climate]{--g0:var(--g0-l);--g1:var(--g1-l);--g2:var(--g2-l)}#app.house .tfSum[data-summary=climate] .tfIcon svg :is(path,circle,rect):not(mask *){fill:url(#hcClimateGrad)}.tfGradDefs{position:absolute;width:0;height:0;overflow:hidden;pointer-events:none}.tfSide :is(.activityRowName,.activityRowMeta){white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tfSide .activityRow>div{min-width:0}:is(.tfCard,.tfMoreList,.tfMoreActions) .tfPlug.on[data-light] .tfIcon{background:var(--light-soft);color:var(--light-ink)}:is(.tfCard,.tfMoreList,.tfMoreActions) .tfPlug.on[data-tone=alarm] .tfIcon{background:#e53935;color:#fff}.tfMoreList{display:flex;flex-direction:column;gap:var(--ha-space-4, 16px)}.tfMoreGroupName{margin:0 0 var(--ha-space-1, 4px) var(--ha-space-3, 12px);color:var(--muted);font:500 13px/18px var(--font)}.tfMoreTiles{display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}.tfMoreTiles.single{grid-template-columns:1fr}.tfMoreList .activityRow{display:grid;grid-template-columns:var(--chip-size) minmax(0,1fr);align-items:center;gap:var(--ha-space-3, 12px);min-height:var(--tile-min);padding:var(--ha-space-2, 8px) var(--inset);border-radius:var(--r-tile);transition:background .15s ease}.tfMoreList .activityRow:hover{background:var(--tile)}.tfMoreList .activityRow .tfIcon{background:var(--hc-icon);color:var(--hc-icon-ink)}.tfMoreList .tfPlug .tfIcon{border:0;padding:0;cursor:pointer}.tfMoreList .tfPick{grid-template-columns:var(--chip-size) minmax(0,1fr) auto}.tfMoreList :is(.activityRowName,.activityRowMeta){white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tfStar{display:grid;place-items:center;width:36px;height:36px;min-height:0;padding:0;border:0;background:none;color:var(--muted);cursor:pointer}.tfStar[aria-pressed=true]{color:#fa0}.tfStar svg{width:24px;height:24px}.tfMoreHead .activityTitle{flex:1;min-width:0}.tfMoreBackdrop{position:fixed;top:0;right:0;bottom:0;left:0;z-index:180;display:grid;place-items:center;padding:var(--ha-space-4, 16px);background:#00000073}.tfMoreBackdrop,.tfMore,.tfMoreSideInner,.tfMoreSideBody{overscroll-behavior:contain}.tfMoreBackdrop[hidden]{display:none}.tfMoreBackdrop.tfMoreUnder{z-index:179;pointer-events:none}.tfMore{flex:none;width:440px;max-width:100%;min-height:0;overflow:auto;display:flex;flex-direction:column;gap:var(--ha-space-4, 16px);padding:var(--ha-space-5, 20px);border-radius:var(--r-card);background:var(--card);box-shadow:var(--hc-hair-all)}.tfMoreHead{display:flex;align-items:center;justify-content:space-between;gap:var(--ha-space-3, 12px);min-height:36px}.tfMoreState{font:500 28px/1.15 var(--font-tile);letter-spacing:-.01em}.tfMoreSub{margin-top:var(--ha-space-1, 4px);color:var(--muted);font:500 13px/18px var(--font)}.tfMoreState.live{color:var(--primary)}.tfMoreRows{display:flex;flex-direction:column}.tfMoreRow{display:flex;justify-content:space-between;gap:var(--ha-space-4, 16px);padding:var(--ha-space-3, 12px) 0;box-shadow:inset 0 -.4px 0 var(--line);font:400 14px/20px var(--font)}.tfMoreRow span:first-child{color:var(--muted)}.tfMoreNote{color:var(--muted);font:400 12px/16px var(--font)}@media (max-width:1199px) and (min-width:901px){.tfCard{grid-column:span 6}.tfBlock{grid-column:span 12}}@media (max-width:900px){.tfCard,.tfBlock{grid-column:auto}}.tfMoreTileHead .tfName{display:grid;flex:1;min-width:0;cursor:default}.tfMoreTileHead :is(.activityRowName,.activityRowMeta){white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tfMoreTileHead .tfIcon{border:0;padding:0;background:var(--hc-icon);color:var(--hc-icon-ink);cursor:pointer}.tfMoreTileHead div.tfIcon{cursor:default}.tfMoreTileHead.on[data-light] .tfIcon{background:var(--light-soft);color:var(--light-ink)}.tfMoreTileHead.on[data-tone=alarm] .tfIcon{background:#e53935;color:#fff}.tfMorePages{display:grid;grid-auto-flow:column;grid-auto-columns:100%;align-items:start;gap:var(--ha-space-4, 16px);flex:none;overflow-x:auto;overflow-y:hidden;overscroll-behavior-x:contain;scroll-snap-type:x mandatory;scrollbar-width:none;transition:height .25s cubic-bezier(.2,.7,.3,1)}@media (prefers-reduced-motion:reduce){.tfMorePages{transition:none}}.tfMorePages::-webkit-scrollbar{display:none}.tfMorePage{display:flex;flex-direction:column;gap:var(--ha-space-4, 16px);min-width:0;scroll-snap-align:start;scroll-snap-stop:always}.tfMoreSpace{flex:none;display:flex;flex-direction:column;justify-content:space-between;gap:var(--ha-space-3, 12px);height:224px;padding:var(--ha-space-4, 16px);border-radius:16px;background:var(--tile);overflow:hidden}.tfMoreSpace.tfMoreFill{justify-content:center;align-items:center;height:auto;padding:0;background:none;border-radius:0}.tfMoreSpace.tfMoreFill>.tfCoverArt{width:100%;height:auto;max-width:none;align-self:center}.tfMoreSpace.tfMoreFill>.tfDacPad{width:100%;height:100%}.tfMoreBig{display:flex;align-items:baseline;min-width:0;font:500 64px/1 var(--font-tile);letter-spacing:-.03em;white-space:nowrap}.tfMoreBig.live{color:var(--primary)}.tfMoreNum{overflow:hidden;text-overflow:ellipsis}.tfMoreUnit{margin-inline-start:var(--ha-space-2, 8px);font-size:24px;letter-spacing:0}.tfMoreFacts{display:flex;flex:1;flex-direction:column;justify-content:space-evenly;min-height:0}.tfMoreFact{display:flex;justify-content:space-between;gap:var(--ha-space-4, 16px);font:400 14px/20px var(--font)}.tfMoreFact span:first-child{color:var(--muted)}.tfMoreFact span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tfMoreGraph{display:flex;flex:none;flex-direction:column;gap:var(--ha-space-2, 8px)}.tfMoreGraph .tfMoreGroupName{margin:0}.tfMoreGraph .tfGraph.tfDay{width:100%}.tfMoreDots{display:flex;flex:none;justify-content:center;gap:var(--ha-space-1, 4px);margin-top:calc(var(--ha-space-1, 4px) * -1)}.tfMoreDots button{display:grid;place-items:center;width:24px;height:24px;min-height:0;padding:0;border:0;background:none;cursor:pointer}.tfMoreDots button:before{content:"";width:8px;height:8px;border-radius:50%;background:var(--muted);opacity:.45;transition:opacity .15s ease,background .15s ease}.tfMoreDots button[aria-selected=true]:before{background:var(--text);opacity:1}.tfMoreDots.tfMorePageIcons{gap:var(--ha-space-1, 4px);align-self:center;margin-top:0;padding:var(--ha-space-1, 4px);border-radius:20px;background:var(--tile)}.tfMoreDots.tfMorePageIcons button{width:48px;height:32px;border-radius:16px;color:var(--muted);transition:background .15s ease,color .15s ease}.tfMoreDots.tfMorePageIcons button:before{display:none}.tfMoreDots.tfMorePageIcons button svg{width:20px;height:20px;fill:currentColor}.tfMoreDots.tfMorePageIcons button[aria-selected=true]{background:var(--text);color:var(--card)}.tfMoreDots.tfMorePageIcons button:not([aria-selected=true]):hover{color:var(--text)}#homeView .grid>.tfDashTiles>.tfAction.tfHeadOnly,#homeView .grid .tfAction.tfHeadOnly{align-self:start}.tfMoreLink{margin-top:auto}.tfMoreLink svg{transform:none!important}.tfMorePage .tfMoreRows{flex:none}#app.showDensity #homeView :is(.card,.tfAction){position:relative;outline:1px dashed color-mix(in srgb,var(--primary) 70%,transparent);outline-offset:-1px}#app.showDensity #homeView :is(.card,.tfAction):after{content:attr(data-h);position:absolute;top:6px;right:12px;z-index:5;padding:2px var(--ha-space-2, 8px);border-radius:99px;background:var(--primary);color:#fff;font:600 11px/16px var(--font);pointer-events:none}.densityBadge{position:fixed;left:50%;bottom:calc(16px + env(safe-area-inset-bottom,0px));z-index:80;transform:translate(-50%);display:flex;align-items:center;gap:var(--ha-space-3, 12px);padding:var(--ha-space-2, 8px) var(--ha-space-4, 16px);border-radius:99px;background:var(--bright);color:var(--on-bright);font:600 13px/18px var(--font);box-shadow:0 6px 20px #00000040;pointer-events:none;white-space:nowrap}.densityBadge[hidden]{display:none}.densityBadge b{font-variant-numeric:tabular-nums}.densityBadge small{font-weight:400;opacity:.75}#homeView .card.tfCard{container-type:inline-size}#homeView .card.tfCard .activityRows{grid-template-columns:repeat(2,minmax(0,1fr));gap:0}@container (max-width:279px){#homeView .card .activityRows{grid-template-columns:1fr}}.tfMorePair{position:relative;display:flex;align-items:stretch;max-width:100%;max-height:calc(100vh - 32px);max-height:calc(100dvh - 32px)}#app[data-more=sheet] .tfMoreBackdrop{place-items:end center;padding:0}#app[data-more=sheet] .tfMorePair{max-height:85vh;animation:tfSheetIn .28s cubic-bezier(.2,.7,.3,1)}#app[data-more=sheet] .tfMorePair.still{animation:none}#app[data-more=sheet] .tfMore{width:min(640px,100vw)}#app[data-more=sheet] :is(.tfMore,.tfMoreSideInner){border-radius:var(--r-card) var(--r-card) 0 0}@keyframes tfSheetIn{0%{transform:translateY(100%)}}.tfDetailsBtn{display:flex;flex:none;align-items:center;justify-content:space-between;gap:var(--ha-space-3, 12px);width:100%;height:44px;min-height:0;padding:0 var(--ha-space-3, 12px) 0 var(--ha-space-4, 16px);border:0;border-radius:16px;background:var(--tile);color:var(--text);font:600 14px/20px var(--font-tile);cursor:pointer}.tfDetailsBtn svg{width:20px;height:20px;transition:transform .2s ease}.tfDetailsBtn[aria-expanded=true] svg{transform:rotate(180deg)}.tfMoreSide{position:absolute;top:0;bottom:0;left:100%;width:0;overflow:hidden;visibility:hidden;transition:width .28s cubic-bezier(.2,.7,.3,1),visibility 0s linear .28s}.tfMorePair.details .tfMoreSide{width:312px;visibility:visible;transition:width .28s cubic-bezier(.2,.7,.3,1)}.tfMoreSideInner{box-sizing:border-box;display:flex;flex-direction:column;gap:var(--ha-space-4, 16px);width:300px;height:100%;margin-left:var(--ha-space-3, 12px);padding:var(--ha-space-5, 20px);overflow:auto;border-radius:var(--r-card);background:var(--card);box-shadow:var(--hc-hair-all)}.tfMoreSideInner .tfMoreHead{justify-content:flex-start}.tfMorePair.over .tfMoreSide{position:absolute;top:0;right:0;bottom:0;left:0;z-index:1;width:auto;transform:translate(24px);opacity:0;transition:transform .25s cubic-bezier(.2,.7,.3,1),opacity .2s ease,visibility 0s linear .25s}.tfMorePair.over.details .tfMoreSide{width:auto;transform:none;opacity:1;transition:transform .25s cubic-bezier(.2,.7,.3,1),opacity .2s ease}.tfMorePair.over .tfMoreSideInner{width:100%;margin:0}@media (max-width:620px){.tfMoreSideInner{border-radius:var(--r-card) var(--r-card) 0 0}}@media (prefers-reduced-motion:reduce){.tfMorePair,.tfMoreSide{animation:none!important;transition:none!important}}.tfAreaPanel .icon{width:22px;height:22px}#app .hcAreaPanel.tfAreaPanel{padding:0}#app .hcAreaPanel.tfAreaPanel.active{border-radius:28px}.tfAreaPanel .panelExpanded>.tfRoomTile{height:100%;box-sizing:border-box;background:none;box-shadow:none}#app.tfBoard .tfAreaPanel .tfRoomTile[data-rows="1"]{padding:var(--ha-space-2, 8px)}#app.tfBoard .tfAreas[data-rows="1"] .hcAreaPanel.tfAreaPanel.active{border-radius:24px}.tfAreaIcon{flex:none;border:0;padding:0;background:var(--hc-icon);color:var(--hc-icon-ink);--mdc-icon-size:22px}button.tfAreaIcon{cursor:pointer}.tfAreaGlyph{display:grid;place-items:center}.tfAreaHead{grid-column:1/-1;margin-bottom:0}#app.tfAreaOpen:not(.tfWeatherOpen) #homeView .grid>.tfBento{display:none}#app.tfWeatherOpen #homeView .grid>.tfBento .wbBento{margin:0;padding:0;justify-content:flex-start}#app.tfWeatherOpen .tfBento.tfPegs .wbBento{display:grid;grid-template-columns:repeat(var(--peg-n),var(--peg-w));grid-auto-rows:var(--tile-min);grid-auto-flow:row dense;align-items:stretch;gap:var(--ha-space-4, 16px);max-width:none}#app.tfWeatherOpen .tfBento.tfPegs .wbItem{width:auto;min-height:0;align-self:stretch;display:flex;flex-direction:column}#app.tfWeatherOpen .tfBento.tfPegs .wbItem>*{flex:1;min-height:0}#app.tfWeatherOpen .tfBento.tfPegs .wbItem[data-size=wide]{grid-column:span 2;grid-row:span 5}#app.tfWeatherOpen .tfBento.tfPegs .wbItem[data-size=double]{grid-column:span 2;grid-row:span 4}#app.tfWeatherOpen .tfBento.tfPegs .wbItem[data-size=tile]{grid-column:span 1;grid-row:span 4}#app.tfWeatherOpen .tfBento.tfPegs .wbCard.wbSquare{aspect-ratio:auto}#app.tfWeatherOpen .tfBento.tfPegs .wbWeather .wbNow{margin-bottom:auto}#app.tfWeatherOpen .tfBento.tfPegs :is(.wbStripScroll,.wbBars .wbDayBars,.wbBars.wbTabbed .wbDayBars){min-height:0}#app.tfBoard .tfAreas[data-rows="5"] .tfACMain{position:absolute;left:10px;right:10px;bottom:170.3px;max-width:none;text-align:center}#app.tfBoard .tfAreas[data-rows="4"] .tfACMain{position:absolute;left:10px;right:10px;bottom:164.1px;max-width:none;text-align:center}.tfACollapsed{flex-direction:column;justify-content:space-between;padding:var(--ha-space-4, 16px) 0 var(--ha-space-3, 12px);container-type:inline-size}.tfACTop{display:flex;flex-direction:column;align-items:center;gap:var(--ha-space-2, 8px);max-width:calc(100% - 20px)}.tfACMain{max-width:calc(100% - 20px);font:200 32px/1.2 var(--font-tile);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tfACName{max-width:100%;font:600 16px/17.5px var(--font);letter-spacing:-.1px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tfACTiles{display:grid;grid-template-columns:repeat(2,var(--tile-min));min-height:var(--tile-min)}.tfACTiles:has(>:nth-child(3)){margin-top:calc(var(--tile-min) * -1)}.tfACTile{display:grid;place-items:center;width:var(--tile-min);height:var(--tile-min)}.tfACTile .tfIcon{background:var(--hc-icon);color:var(--hc-icon-ink)}.tfACTile .tfIcon[data-light]{background:var(--light-soft);color:var(--light-ink)}.tfACTile .tfIcon.alert{background:#e53935;color:#fff}@container (max-width:119px){.tfACTiles{grid-template-columns:var(--tile-min)}.tfACTile:nth-child(n+3){display:none}.tfACTiles:has(>:nth-child(2)){margin-top:calc(var(--tile-min) * -1)}}.tfMore.wide{width:min(1040px,100vw - 32px);padding:40px;gap:var(--ha-space-8, 32px);background:var(--bg)}#app[data-more=sheet] .tfMore.wide{width:min(1040px,100vw)}.tfMorePair.over .tfMore.wide+.tfMoreSide .tfMoreSideInner{gap:var(--ha-space-8, 32px);padding:40px;background:var(--bg)}#app :is(.tfMore.wide>.tfMoreHead,.tfMorePair.over .tfMore.wide+.tfMoreSide .tfMoreHead){margin:-20px -20px 0 0}#app :is(.tfMore.wide>.tfMoreHead,.tfMorePair.over .tfMore.wide+.tfMoreSide .tfMoreHead) .activityTitle{font-size:24px}@media (max-width:620px){#app :is(.tfMore.wide>.tfMoreHead,.tfMorePair.over .tfMore.wide+.tfMoreSide .tfMoreHead){margin:0}}@media (min-width:621px){#app:not([data-more=sheet]) .tfMoreBackdrop.wide{place-items:start center}}.tfMoreNowRow{display:flex;align-items:center;justify-content:space-between;gap:var(--ha-space-4, 16px)}.tfMore.wide .tfMoreGroup{display:flex;flex-direction:column;gap:var(--ha-space-4, 16px)}.tfMore.wide .tfMoreGroupName{margin:0;color:var(--text);font:400 18px/1.2 var(--font);letter-spacing:-.01em}.tfMoreActions{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(260px,100%),1fr));gap:var(--ha-space-4, 16px)}.tfMoreActions .tfAction{grid-column:auto}.tfMoreBackdrop{grid-template-columns:minmax(0,1fr)}.tfMoreActions .tfAction{min-width:0}.tfMoreActions>.activityRow{align-self:start;display:grid;grid-auto-flow:column;grid-template-columns:auto minmax(0,1fr);align-items:center;align-content:start;gap:var(--ha-space-3, 12px);min-width:0;padding:var(--ha-space-4, 16px);border-radius:28px;background:var(--card);box-shadow:var(--hc-hair)}.tfMoreActions>.activityRow .tfIcon{background:var(--hc-icon);color:var(--hc-icon-ink)}.tfMoreActions>.tfPlug .tfIcon{border:0;padding:0;cursor:pointer}.tfMoreActions>.activityRow :is(.activityRowName,.activityRowMeta){display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tfMoreActions>.activityRow.alert .activityRowMeta{color:var(--danger)}@media (max-width:620px){.tfMore.wide,.tfMorePair.over .tfMore.wide+.tfMoreSide .tfMoreSideInner{width:100%;padding:var(--ha-space-5, 20px) var(--ha-space-4, 16px);gap:var(--ha-space-6, 24px)}}#app.tfDash #homeView{max-width:none;container:tfdash/inline-size}#app.tfDash #homeView .grid{display:flex;flex-wrap:wrap;align-items:flex-start;align-content:flex-start}#app.tfDash .tfDashTitle{order:1!important;flex:0 0 100%;margin:0}#app.tfDash .tfDashBarRow{order:2!important;flex:0 0 100%;display:flex;min-width:0}#app.tfDash .tfDash-wx{order:var(--o,3)!important}#app.tfDash .tfAreas{order:var(--o,4)!important}#app.tfDash .tfDash-favs{order:var(--o,5)!important}#app.tfDash .tfDash-act{order:var(--o,6)!important}#app.tfDash .tfDash-energy{order:var(--o,7)!important}#app.tfDash .tfDash-avg{order:var(--o,8)!important}#app.tfDash :is(.tfDash-aq,.tfDash-pollen,.tfDash-radar,.tfDash-hourly,.tfDash-sun,.tfDash-moon,.tfDash-uv,.tfDash-humidity,.tfDash-pressure,.tfDash-wind,.tfDash-visibility){order:var(--o,8)!important}#app.tfDash .tfDashTiles>*{order:var(--o,9)}#app.tfDash :is(.tfDash-wx,.tfDash-favs,.tfDash-act,.tfDash-energy,.tfDash-avg){flex:1 1 460px;max-width:520px;min-width:0}@container tfdash (width < 640px){#app.tfDash :is(.tfDash-wx,.tfDash-favs,.tfDash-act,.tfDash-energy,.tfDash-avg){flex-basis:100%;max-width:none}}#app .tfNotAdded{display:none!important}#app.tfDash .tfAreas{flex:none;width:min(var(--areas-w,1131px),100%)}@media (min-width:901px){#app.tfDash .tfAreaGallery{overflow-x:auto;scrollbar-width:none}#app.tfDash .tfAreaGallery::-webkit-scrollbar{display:none}#app.tfDash .tfAreaPanel.active{flex:0 0 var(--area-open,409px)}#app.tfDash .tfAreaPanel:not(.active){flex:1 0 128px}}.tfAreaPhone{display:none}@media (max-width:620px){#app .tfAreas .tfAreaGallery{display:none}#app .tfAreas .tfAreaPhone{display:flex;flex-direction:column;gap:var(--ha-space-4, 16px)}.tfAreaStage{position:relative;flex:none;aspect-ratio:1325/982;min-height:0;overflow:clip;touch-action:pan-y}.tfAreaStage>.tfRoomTile{height:100%;box-sizing:border-box;overflow:hidden}.tfAreaPicks{display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:var(--ha-space-2, 8px);padding:0 var(--ha-space-4, 16px)}#app .tfAreaPick{width:100%;height:auto;aspect-ratio:1;border:0;padding:0;border-radius:40%;background:var(--hc-icon);color:var(--hc-icon-ink);cursor:pointer}#app .tfAreaPick.on[data-light]{background:var(--light-soft);color:var(--light-ink)}.tfAreaStage>.tfAreaGoing{position:absolute;top:0;right:0;bottom:0;left:0;pointer-events:none;animation:tfAreaOut .32s cubic-bezier(.2,.7,.3,1) forwards}.tfAreaStage>.tfAreaLand{animation:tfAreaIn .32s cubic-bezier(.2,.7,.3,1) backwards}}@keyframes tfAreaOut{to{translate:calc(var(--dir,1) * (-100% - 16px)) 0}}@keyframes tfAreaIn{0%{translate:calc(var(--dir,1) * (100% + 16px)) 0}}@media (prefers-reduced-motion:reduce){.tfAreaStage>*{animation:none!important}}#app.tfDash .tfDash-bar{flex:none;max-width:100%}#app.tfDash #homeView .card.tfDash-bar{container-type:normal}#homeView .card.tfDash-bar .activityRows{display:grid;grid-template-columns:repeat(var(--bar-cols,6),240px);gap:var(--ha-space-2, 8px)}#homeView .card.tfDash-bar .activityRow{min-width:0}@container tfdash (width < 640px){#app.tfDash .tfDash-bar{width:100%}#homeView .card.tfDash-bar .activityRows{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--ha-space-2, 8px)}#homeView .card.tfDash-bar .activityRow{min-width:0}#app.tfDash .tfDash-bar :is(.activityRowName,.activityRowMeta){overflow:hidden;text-overflow:ellipsis}#app.tfDash .tfDashTitle{padding:0 var(--ha-space-4, 16px);box-sizing:border-box}}#app.tfDash .tfDashCard:not(.tfDash-bar){container-type:inline-size}#homeView .card.tfDash-act .activityRows{grid-template-columns:minmax(0,1fr)}#homeView .card.tfDash-act>.activityRows{flex:none;margin-top:auto;max-height:300px;overflow-y:auto;overscroll-behavior:contain;scroll-snap-type:y mandatory;scroll-behavior:smooth;scrollbar-width:thin;scrollbar-color:color-mix(in srgb,var(--text) 25%,transparent) transparent}#homeView .card.tfDash-act>.activityRows>.activityRow{scroll-snap-align:start}#homeView .card.tfDash-energy .activityRows{grid-template-columns:repeat(2,minmax(0,1fr))}.tfDashCard :is(.activityRowName,.activityRowMeta){white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tfDashCard .activityRow>*{min-width:0}.tfDashNone{margin:0;padding:var(--inset) var(--ha-space-4, 16px);color:var(--muted)}.tfDashBento{display:flex;flex-direction:column;min-width:0}#app:not(.tfDash) .tfDashBento{display:none}.tfDashBento:not(:has(.wbItem:not([hidden]))){display:none}.tfDashBento .wb{flex:1;display:flex;flex-direction:column;min-width:0}.tfDashBento .wbBento{flex:1;max-width:none;margin:0;padding:0;display:flex;align-items:stretch}#app .tfDashBento .wbItem{width:100%;align-self:stretch;display:flex;flex-direction:column}#app.house .tfDashBento .wbItem[data-size]{width:100%}#app .tfDashBento .wbItem>.wbCard{flex:1;min-height:0}.tfDash-wx .wbCondition{display:none}#app.tfDash .tfDashTiles{display:contents}.tfDashTiles>:is(.tfAction,.tfDac){flex:none;align-self:stretch;width:calc((100% - var(--grid-gap,8px)) / 2);min-width:0;grid-column:auto}#app.tfBoard #homeView .grid{display:block;position:relative}#app.tfBoard .tfBoardItem{position:absolute;z-index:1;margin:0;max-width:none;min-height:0;box-sizing:border-box}#app.tfEditing.tfBoardReady .tfBoardItem{transition:left .25s cubic-bezier(.2,.7,.3,1),top .25s cubic-bezier(.2,.7,.3,1),height .25s cubic-bezier(.2,.7,.3,1)}#app.tfBoard .tfBoardHidden{display:none!important}#app.tfBoard .tfDashBento .wbWeather .wbNow{margin-bottom:auto}#app.tfBoard .tfDashBento .wbCard.wbSquare{aspect-ratio:auto}#app.tfBoard .tfAreas .hcAreaGallery,#app.tfBoard .tfAreas .hcAreaPanel{height:100%;min-height:0}.tfBoardCells{position:absolute;top:0;left:0;z-index:0;pointer-events:none;color:var(--text)}.tfBoardCells svg{display:block;overflow:visible}.tfBoardCells pattern circle{fill:currentColor;fill-opacity:.16}.tfBoardCells .tfGridCross{fill:none;stroke:currentColor;stroke-opacity:.45;stroke-width:1.5;stroke-linecap:round}#app.tfEditing .tfBoardItem:not(.tfDashTitle,.tfDashBarRow,.tfDashBento){outline:1.5px solid var(--primary);outline-offset:-1.5px;border-radius:var(--r-card)}#app.tfEditing .tfBoardItem:is(.tfAction,.tfDac){border-radius:28px}#app.tfEditing .tfAreas{border-radius:24px}#app.tfEditing .tfDashBento .wbCard{outline:1.5px solid var(--primary);outline-offset:-1.5px}#app.tfEditing .tfBoardItem:not(.tfDashTitle,.tfDashBarRow){cursor:grab;overflow:visible;-webkit-user-select:none;user-select:none;touch-action:none}.tfEditChips{position:absolute;inset:-8px -8px auto -8px;z-index:5;height:40px;display:flex;justify-content:flex-end;pointer-events:none}.tfEditGrip{position:absolute;top:-10px;left:50%;display:grid;place-items:center;width:80px;height:40px;border-radius:var(--r-inner);background:var(--text);color:var(--card);transform:translate(-50%);pointer-events:auto;cursor:grab}.tfEditGrip svg{width:24px;height:24px;fill:currentColor}.tfEditChip{display:grid;place-items:center;width:28px;height:28px;min-height:0;padding:0;border:0;border-radius:50%;background:var(--text);color:var(--card);pointer-events:auto;cursor:pointer}.tfEditChip svg{width:18px;height:18px;fill:currentColor}.tfEditChip:focus-visible{outline:2px solid var(--primary);outline-offset:2px}#app.tfEditing .tfBoardItem.tfDragging{z-index:20;transition:none!important;scale:1.02;cursor:grabbing;filter:drop-shadow(0 10px 30px rgba(0,0,0,.35))}.tfBoardLand{position:absolute;z-index:1;box-sizing:border-box;border:1.5px dashed var(--primary);border-radius:28px;background:color-mix(in srgb,var(--primary) 8%,transparent);pointer-events:none;transition:left .2s,top .2s,width .2s,height .2s}.tfBoardMenu{position:absolute;z-index:30;display:grid;gap:2px;min-width:200px;padding:var(--ha-space-2, 8px);border-radius:var(--r-tile);background:var(--card);box-shadow:var(--hc-hair-all),0 10px 30px #00000059}.tfBoardMenu button{display:flex;align-items:center;min-height:40px;padding:0 var(--ha-space-3, 12px);border:0;border-radius:var(--r-inner);background:transparent;color:var(--text);font:500 14px/20px var(--font);text-align:start;cursor:pointer}.tfBoardMenu button:hover:not(:disabled),.tfBoardMenu button:focus-visible{background:var(--tile);outline:none}.tfBoardMenu button:disabled{opacity:.4;cursor:default}.tfHeight{display:grid;gap:var(--ha-space-2, 8px);padding:var(--ha-space-2, 8px) var(--ha-space-2, 8px) var(--ha-space-2, 8px)}.tfHeightLabel{padding:0 var(--ha-space-2, 8px);color:var(--muted);font:500 12px/16px var(--font)}.tfHeightTabs{display:grid;grid-template-columns:repeat(5,1fr)}.tfBoardMenu .tfHeightTabs button{justify-content:center}.tfBoardMenu .tfHeightTabs button:disabled{opacity:.35}.tfWidth{padding-top:0}.tfWidth .tfHeightTabs{grid-template-columns:repeat(3,auto)}.tfShow .tfHeightTabs{grid-template-columns:repeat(2,1fr)}.tfBoardMenu .tfCalloutPick{width:100%;max-width:240px}.tfSlots{gap:var(--ha-space-1, 4px)}.tfSlotRow{display:grid;grid-template-columns:48px minmax(0,1fr);align-items:center;gap:var(--ha-space-2, 8px);padding:0 var(--ha-space-2, 8px);color:var(--text);font:500 13px/16px var(--font)}.tfBoardMenu{max-height:calc(100vh - 32px);overflow-y:auto}.tfSourceList{display:grid;gap:2px}.tfBoardMenu .tfSourceList button[aria-checked=true]{background:var(--bright);color:var(--on-bright)}.tfBoardMenu .tfSourceList button[aria-checked=true]:hover{background:var(--bright)}.tfBoardMenu .tfWidth .tfHeightTabs button{white-space:nowrap}#app.tfBoard .tfBoardItem:is(.tfDash-favs,.tfDash-act)>.activityRows{grid-auto-rows:var(--fill-row,var(--tile-min));row-gap:var(--fill-gap,0px);column-gap:var(--ha-space-2, 8px);margin-top:0}#app.tfBoard .tfBoardItem:is(.tfDash-favs,.tfDash-act)>.activityRows>.activityRow{min-height:0;height:var(--fill-row,var(--tile-min));box-sizing:border-box}#app.tfBoard .tfBoardItem.tfDashCard[data-rows="1"]{padding:0;gap:0}#app.tfBoard .tfBoardItem.tfDashCard[data-rows="1"]>.activityHeader,#app.tfBoard .tfBoardItem.tfDashCard[data-rows="1"]>.tfDashGraph{display:none}#app.tfBoard .tfBoardItem.tfDashCard[data-rows="1"]>.activityRows{margin:0;flex:1;grid-auto-rows:100%}#app.tfBoard .tfBoardItem.tfDashCard[data-rows="1"]>.activityRows>.activityRow{height:100%;min-height:0;padding-block:0}#app.tfBoard .tfBoardItem.tfAction[data-rows="1"]{padding:var(--ha-space-2, 8px);border-radius:24px}.tfRoomTile{cursor:pointer}.tfRoomTile .tfRoomIcon{border:0;padding:0;background:var(--hc-icon);color:var(--hc-icon-ink)}.tfRoomTile button.tfRoomIcon{cursor:pointer}#app .tfRoomTile .tfIcon.tfIconOpen{border:0;padding:0;background-color:transparent!important;color:var(--hc-icon-ink);cursor:pointer}.tfRoomInline,.tfRoomSub{display:none}.tfRoomReading{display:flex;flex-direction:column;align-items:flex-start;align-self:flex-start;gap:var(--ha-space-1, 4px);min-width:0;max-width:100%;padding:0;border:0;border-radius:8px;background:none;color:inherit;font:inherit;text-align:start;cursor:pointer}.tfRoomBig{overflow:hidden;color:var(--text);font:300 36.8px/36.8px var(--font-tile);letter-spacing:-.74px;white-space:nowrap;text-overflow:ellipsis}#app.tfBoard .tfRoomTile[data-rows="4"] .tfRoomBig{font-size:41.6px;line-height:41.6px;letter-spacing:-1.54px}#app.tfBoard .tfRoomTile[data-rows="5"] .tfRoomBig{font-size:51.2px;line-height:51.2px;letter-spacing:-1.54px}.tfRoomTile:not([data-rows="1"]) :is(.tfRoomDevices,.tfRoomHeads){margin-top:auto}.tfRoomTile>.tfActionHead{margin-bottom:0}.tfRoomSub{overflow:hidden;color:var(--text);font:400 16px/1.15 var(--font);letter-spacing:-.02em;white-space:nowrap;text-overflow:ellipsis}.tfRoomDevices{display:flex;gap:var(--ha-space-3, 12px)}.tfRoomDevices .tfIcon{border:0;padding:0;background:var(--hc-icon);color:var(--hc-icon-ink);cursor:pointer}.tfRoomDevices .tfIcon.on[data-light]{background:var(--light-soft);color:var(--light-ink)}#app.tfBoard .tfRoomTile[data-rows="1"] .tfRoomInline{display:inline}#app.tfBoard .tfRoomTile[data-rows="1"] :is(.tfRoomReading,.tfRoomDevices),#app.tfBoard .tfRoomTile[data-rows="2"] .tfRoomDevices{display:none}#app.tfBoard .tfRoomTile:is([data-rows="4"],[data-rows="5"]) .tfActionHead .activityRowMeta{display:none}#app.tfBoard .tfRoomTile:is([data-rows="4"],[data-rows="5"]) .tfRoomSub{display:block}#app.tfBoard .tfRoomTile[data-cols="1"]:is([data-rows="3"],[data-rows="4"],[data-rows="5"]) .tfRoomDevices{display:flex;flex-wrap:wrap;justify-content:space-between;column-gap:0;row-gap:var(--ha-space-2, 8px)}.tfRoomHeads{display:none;gap:0;margin:auto calc(var(--ha-space-3, 12px) * -1) calc(var(--ha-space-3, 12px) * -1)}.tfRoomDev{position:relative;isolation:isolate;display:flex;align-items:center;gap:var(--ha-space-3, 12px);min-width:0;height:var(--tile-min);padding:var(--ha-space-2, 8px) var(--ha-space-3, 12px);box-sizing:border-box;border-radius:var(--r-tile);cursor:pointer}.tfRoomDev:before{content:"";position:absolute;z-index:-1;top:0;right:0;bottom:0;left:0;border-radius:inherit;pointer-events:none;transition:background .15s ease,box-shadow .15s ease}#app.tfBoard .tfRoomTile:not([data-cols="1"])[data-rows="2"]{gap:var(--ha-space-3, 12px)}@media (hover:hover){.tfRoomDev:hover:before{background:var(--tile)}}.tfRoomDevName{padding:0;border:0;background:none;color:inherit;font:inherit;text-align:start;cursor:pointer}.tfRoomDev .tfIcon{border:0;padding:0;background:var(--hc-icon);color:var(--hc-icon-ink);cursor:pointer}.tfRoomDev .tfIcon.on[data-light]{background:var(--light-soft);color:var(--light-ink)}.tfRoomDevName{display:flex;flex-direction:column;min-width:0}.tfRoomDevName>span{overflow:hidden;white-space:nowrap;text-overflow:ellipsis}#app.tfBoard .tfRoomTile[data-rows="1"]:not([data-cols="1"]){flex-direction:row;align-items:center;gap:var(--ha-space-3, 12px)}#app.tfBoard .tfRoomTile[data-rows="1"]:not([data-cols="1"])>.tfActionHead{flex:1;margin-bottom:0}#app.tfBoard .tfRoomTile[data-rows="1"][data-show=devices]{flex-direction:row;align-items:center;gap:var(--ha-space-3, 12px)}#app.tfBoard .tfRoomTile[data-rows="1"][data-show=devices]>.tfActionHead{flex:1 1 0;min-width:72px;margin-bottom:0}#app.tfBoard .tfRoomTile[data-show=devices] .tfActionHead .activityRowMeta,#app.tfBoard .tfRoomTile[data-show=devices] .tfRoomReading{display:none}#app.tfBoard .tfRoomTile[data-show=devices][data-status=on] .tfActionHead .activityRowMeta{display:block}#app.tfBoard .tfRoomTile[data-show=devices][data-status=on] .tfRoomInline{display:inline}#app.tfBoard .tfRoomTile[data-rows="1"][data-show=devices] .tfRoomDevices{display:flex;flex:0 1 auto;flex-wrap:wrap;justify-content:flex-end;height:var(--chip-size);overflow:hidden;min-width:var(--chip-size)}#app.tfBoard .tfRoomTile[data-cols="1"][data-show=devices]:not([data-rows="1"]) .tfRoomDevices{display:flex;flex-wrap:wrap;justify-content:space-between;column-gap:0;row-gap:var(--ha-space-2, 8px);height:var(--chip-size);overflow:hidden;margin-top:auto}#app.tfBoard .tfRoomTile[data-cols="1"]:is([data-rows="4"],[data-rows="5"]) .tfRoomDevices,#app.tfBoard .tfRoomTile[data-cols="1"][data-show=devices]:is([data-rows="4"],[data-rows="5"]) .tfRoomDevices{height:auto;row-gap:var(--ha-space-2, 8px)}#app.tfBoard .tfAreas[data-show=devices]:not([data-rows="1"]) .tfACMain{display:none}#app.tfBoard .tfAreas[data-show=devices]:not([data-rows="1"]) .tfACTiles{display:flex;flex-wrap:wrap;justify-content:center;gap:var(--ha-space-1, 4px);width:100%;height:var(--chip-size);min-height:0;margin-top:0;overflow:hidden}#app.tfBoard .tfAreas[data-show=devices]:not([data-rows="1"]) .tfACTile{display:grid;width:auto;height:auto}#app.tfBoard .tfAreas[data-show=devices]:not([data-rows="1"]) .tfACTiles{justify-content:space-evenly;gap:0}#app.tfBoard .tfRoomTile:not([data-cols="1"]):not([data-rows="1"]) .tfRoomDevices{display:none}#app.tfBoard .tfRoomTile:not([data-cols="1"]):not([data-rows="1"]) .tfRoomHeads{display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}#app.tfBoard .tfRoomTile:not([data-cols="1"]):not([data-cols="2"]):not([data-rows="1"]) .tfRoomHeads{grid-template-columns:repeat(4,minmax(0,1fr))}#app.tfBoard .tfRoomTile[data-cols="2"][data-rows="2"] .tfRoomDev:nth-child(n+3){display:none}#app.tfBoard .tfRoomTile:not([data-cols="1"]):is([data-rows="2"],[data-cols="2"][data-rows="3"]):has(.tfRoomDevices) .tfRoomInline{display:inline}#app.tfBoard .tfRoomTile:not([data-cols="1"]):is([data-rows="2"],[data-cols="2"][data-rows="3"]):has(.tfRoomDevices) .tfRoomReading{display:none}#app.tfBoard .tfDashBento[data-rows="1"] .wbCard{padding:var(--ha-space-2, 8px);border-radius:24px}#app.tfBoard .tfDashBento[data-rows="1"] .wbVisual{display:none}#app.tfBoard .tfDash-wx[data-rows="1"] .wbNow{margin:0}#app.tfBoard .tfDash-wx[data-rows="1"] .wbWx.wbS90{width:var(--chip-size);height:var(--chip-size);border-radius:var(--r-inner)}#app.tfBoard .tfDashBento[data-rows] :is(.wb,.wbBento,.wbItem){height:100%;min-height:0}#app.tfBoard .tfDashBento[data-rows] .wbCard{height:100%;min-height:0;box-sizing:border-box;aspect-ratio:auto}#app.tfBoard .tfDash-wx[data-rows="1"] .wbTempBlock{display:flex;flex-direction:column;gap:0;min-width:0}#app.tfBoard .tfDash-wx[data-rows="1"] .wbPlace{order:-1;font:600 var(--t-tile-title)/var(--lh-tile-title) var(--font-tile);letter-spacing:0;color:var(--title);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#app.tfBoard .tfDash-wx[data-rows="1"] :is(.wbDeg,.wbUnit){font:400 16px/1.15 var(--font);letter-spacing:-.02em}#app.tfBoard .tfDash-wx[data-rows="2"] .wbWx.wbS90{width:100px;height:100px;border-radius:31px}#app.tfBoard .tfDash-wx[data-rows="2"] .wbDeg{font-size:80px;line-height:80px}#app.tfBoard .tfDash-wx[data-rows="2"] .wbUnit{font-size:30px;line-height:38px}#app.tfBoard .tfDash-wx[data-rows="2"] .wbTempBlock{gap:0}#app.tfBoard .tfDash-wx[data-rows="2"]:not([data-narrow]) .wbWeather{flex-direction:row;align-items:center;gap:var(--ha-space-4, 16px)}#app.tfBoard .tfDash-wx[data-rows="2"]:not([data-narrow]) .wbNow{flex:none}#app.tfBoard .tfDash-wx[data-rows="2"]:not([data-narrow]) .wbNextHours{display:flex;flex:1 1 0}#app.tfBoard .tfDash-wx[data-rows="3"]:not([data-narrow]) .wbWeather{justify-content:center;padding-top:0;padding-bottom:0}#app.tfBoard .tfDash-wx[data-rows="3"]:not([data-narrow]) :is(.wbNow,.wbSummary){display:none}#app.tfBoard .tfDash-wx[data-rows="3"]:not([data-narrow]) .wbColumns{display:flex;flex:none;height:185px}#app.tfBoard .tfDash-wx[data-rows="3"]:not([data-narrow]) .wbAsDay{display:none}#app.tfBoard .tfDash-wx[data-rows="3"]:not([data-narrow]) .wbAsNow{display:inline}#app.tfBoard .tfDash-wx[data-narrow] .wbCard.wbWeather{gap:var(--ha-space-3, 12px);padding:var(--ha-space-4, 16px)}#app.tfBoard .tfDash-wx[data-narrow]:not([data-rows="1"]) .wbWx.wbS90{width:64px;height:64px;border-radius:20px}#app.tfBoard .tfDash-wx[data-narrow]:not([data-rows="1"]) .wbDeg{font-size:46px;line-height:46px;letter-spacing:-.92px}#app.tfBoard .tfDash-wx[data-narrow]:not([data-rows="1"]) .wbUnit{font-size:20px;line-height:26px}#app.tfBoard .tfDash-wx[data-narrow]:not([data-rows="1"]) .wbTempBlock{gap:0}#app.tfBoard .tfDash-wx[data-narrow] .wbHalves{display:none}#app.tfBoard .tfDash-wx[data-narrow][data-rows="3"] .wbNextHours{display:flex;margin-top:auto}#app.tfBoard .tfDash-wx[data-narrow] .wbHour:nth-child(n+4){display:none}#app.tfBoard .tfDash-wx[data-narrow]:is([data-rows="4"],[data-rows="5"]) .wbColumns{display:flex;flex:none;height:auto;margin-top:auto}#app.tfBoard .tfDash-wx[data-narrow]:is([data-rows="4"],[data-rows="5"]) .wbColumn:nth-child(n+4){display:none}#app.tfBoard .tfDash-wx[data-narrow][data-rows="5"] .wbSummary{display:block}#app.tfBoard .tfDash-wx:not([data-narrow]):is([data-rows="4"],[data-rows="5"]) .wbHalves{display:none}#app.tfBoard .tfDash-wx:not([data-narrow]):is([data-rows="4"],[data-rows="5"]) .wbColumns{display:flex;margin-top:auto}#app.tfBoard .tfDash-wx:not([data-narrow])[data-rows="5"] .wbSummary{display:block}#app.tfBoard .tfDash-wx:is([data-rows="1"],[data-rows="2"],[data-rows="4"]) .wbSummary{display:none}#app.tfBoard .tfDash-wx:is([data-rows="1"],[data-rows="2"],[data-rows="3"]) :is(.wbColumns,.wbHalves){display:none}#app.tfBoard .tfDash-wx[data-rows="4"] .wbColumns{flex:1 1 0;height:auto;min-height:0;margin-top:0}#app.tfBoard .tfDash-wx:is([data-rows="4"],[data-narrow][data-rows="5"]) .wbColumn{justify-content:flex-start;gap:var(--ha-space-2, 8px);padding:var(--ha-space-3, 12px) 0 var(--ha-space-4, 16px)}#app.tfBoard .tfDash-wx:is([data-rows="4"],[data-narrow][data-rows="5"]) .wbColumn .wbWx{width:40px;height:40px;border-radius:16px}#app.tfBoard .tfDash-wx:is([data-rows="4"],[data-narrow][data-rows="5"]) .wbTemps{gap:var(--ha-space-1, 4px)}#app.tfBoard .tfDash-wx[data-rows="4"] .wbHalves>:nth-child(n+5){display:none}#app.tfBoard .tfDash-energy[data-rows="2"] .tfDashGraph{display:none}#app.tfBoard .tfDash-energy:is([data-rows="1"],[data-rows="2"],[data-rows="3"]) .activityRows{grid-template-columns:none;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr)}#app.tfBoard .tfDash-energy[data-rows="3"] .tfDashGraph{min-height:0}#app.tfBoard .tfDashBento[data-rows="2"] .wbBaseRows{display:none}#app.tfBoard .tfDashBento[data-rows="2"] :is(.wbRadar,.wbCompareBars,.wbCompareWords,.wbCompareTemps){display:none}#app.tfBoard .tfDashBento[data-rows="3"] :is(.wbCompareWords,.wbCompareTemps){display:none}#app.tfBoard .tfAreas[data-rows="1"] .tfACTop{display:contents}#app.tfBoard .tfAreas[data-rows="1"] .tfACTiles{display:none}#app.tfBoard .tfAreas[data-rows="1"] .tfACollapsed{display:grid;grid-template-columns:40px minmax(0,1fr);column-gap:var(--ha-space-3, 12px);align-content:center;padding:0}#app.tfBoard .tfAreas[data-rows="1"] .tfACollapsed .tfAreaIcon{grid-row:span 2}#app.tfBoard .tfAreas[data-rows="1"] :is(.tfACName,.tfACMain){margin:0;font-size:14px;line-height:18px;text-align:start;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#app.tfBoard .tfAreas[data-rows="2"] .tfACTiles{display:none}#app.tfBoard .tfAreas:is([data-rows="3"],[data-rows="4"]) .tfACTile:nth-child(n+3){display:none}#app.tfBoard .tfAreas:is([data-rows="3"],[data-rows="4"]) .tfACollapsed{justify-content:flex-start;gap:var(--ha-space-3, 12px)}#app.tfBoard .tfAreas:is([data-rows="3"],[data-rows="4"]) .tfACTiles{margin-top:auto}.tfEditTray{position:fixed;top:calc(var(--header-height,0px) + env(safe-area-inset-top,0px));right:0;bottom:0;z-index:160;display:flex;width:576px;max-width:calc(100vw - 56px);transform:translate(100%);transition:transform .25s cubic-bezier(.2,.7,.3,1);pointer-events:none}.tfEditTray.open{transform:none}.tfEditTray.open.tucked{transform:translate(100%)}.tfEditTray.open :is(.tfTrayInner,.tfTrayTuck){pointer-events:auto}.tfTrayTuck{position:absolute;top:20px;left:-52px;display:grid;place-items:center;width:var(--chip-size);height:var(--chip-size);min-height:0;padding:0;border:0;border-radius:var(--r-inner);background:var(--card);color:var(--text);box-shadow:var(--hc-hair-all);cursor:pointer;--mdc-icon-size:22px}.tfTrayTuck svg{width:22px;height:22px}.tfEditTray:not(.open) .tfTrayTuck{visibility:hidden}.tfTrayInner{flex:1;min-width:0;display:flex;flex-direction:column;gap:var(--ha-space-4, 16px);overflow:auto;overscroll-behavior:contain;padding:var(--ha-space-4, 16px);border-radius:var(--r-card) 0 0 var(--r-card);background:var(--card);box-shadow:var(--hc-hair-all),0 0 40px #0000004d}.tfTrayHead{display:flex;align-items:center;justify-content:space-between;gap:var(--ha-space-3, 12px)}.tfTraySection{display:flex;flex-direction:column;gap:var(--ha-space-2, 8px)}.tfTraySection .sectionLabel{margin:0}.tfTrayNote{margin:0;color:var(--muted);font:400 14px/1.3 var(--font)}.tfTrayCards{display:flex;flex-direction:column;gap:var(--ha-space-2, 8px)}.tfTrayCard{display:flex;align-items:center;gap:var(--ha-space-3, 12px);min-height:var(--tile-min);padding:0 var(--ha-space-4, 16px) 0 var(--ha-space-3, 12px);border:0;border-radius:var(--r-tile);background:var(--tile);color:var(--text);font:600 14px/20px var(--font-tile);text-align:start;cursor:grab;touch-action:none}.tfTrayList{display:flex;flex-direction:column;margin:0;padding:0;list-style:none}.tfTrayFav{display:grid;grid-template-columns:22px var(--chip-size) minmax(0,1fr) 36px 36px;align-items:center;gap:var(--ha-space-2, 8px);min-height:var(--tile-min);padding:0 var(--ha-space-1, 4px) 0 var(--ha-space-2, 8px);border-radius:var(--r-tile)}.tfTrayFav.off{cursor:grab;touch-action:none}.tfTrayFav.off :is(.tfIcon,.tfTrayName){opacity:.5}.tfTrayFav.moving{background:var(--tile)}.tfTrayGrip{display:grid;place-items:center;color:var(--muted);cursor:grab;touch-action:none}.tfTrayGrip svg{width:20px;height:20px;fill:currentColor}:is(.tfTrayFav,.tfTrayPickItem) .tfIcon{background:var(--hc-icon);color:var(--hc-icon-ink)}.tfTrayName{display:flex;flex-direction:column;min-width:0}.tfTrayName>*{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tfTrayBtn{display:grid;place-items:center;width:36px;height:36px;min-height:0;padding:0;border:0;border-radius:12px;background:none;color:var(--text);cursor:pointer}.tfTrayBtn svg{width:20px;height:20px;fill:currentColor}.tfTrayBtn:hover{background:var(--tile)}.tfTrayAdd{align-self:flex-start}.tfTrayPick{display:flex;flex-direction:column;gap:var(--ha-space-2, 8px)}.tfTrayPick[hidden]{display:none}.tfTrayPickItem{display:grid;grid-template-columns:var(--chip-size) minmax(0,1fr);align-items:center;gap:var(--ha-space-3, 12px);width:100%;min-height:var(--tile-min);padding:0 var(--ha-space-3, 12px);border:0;border-radius:var(--r-tile);background:none;color:var(--text);text-align:start;cursor:pointer}.tfTrayPickItem:hover{background:var(--tile)}.tfTraySuggest{margin-top:var(--ha-space-2, 8px)}.tfMiniPhone{position:fixed;top:calc(var(--header-height,0px) + env(safe-area-inset-top,0px) + 20px);bottom:20px;left:max(16px,calc(100vw - min(608px,100vw - 56px) - 380px));z-index:160;display:flex;flex-direction:column;gap:var(--ha-space-2, 8px);width:324px;padding:var(--ha-space-3, 12px);border-radius:44px;background:var(--card);box-shadow:var(--hc-hair-all),0 0 40px #0000004d;opacity:0;transform:translate(16px);transition:opacity .2s ease,transform .25s cubic-bezier(.2,.7,.3,1);pointer-events:none}.tfMiniPhone.open{opacity:1;transform:none;pointer-events:auto}.tfPhoneHead{display:flex;align-items:center;justify-content:space-between;gap:var(--ha-space-3, 12px);padding:var(--ha-space-2, 8px) var(--ha-space-1, 4px) 0 var(--ha-space-3, 12px)}.tfMiniPhone>.tfTrayNote{padding:0 var(--ha-space-3, 12px) var(--ha-space-1, 4px)}.tfLinkBtn{min-height:0;padding:0;border:0;background:none;color:var(--primary);font:inherit;text-decoration:underline;cursor:pointer}.tfPhoneScreen{flex:1;min-height:0;overflow:auto;overscroll-behavior:contain;scrollbar-width:thin;border-radius:32px;background:var(--bg);box-shadow:var(--hc-hair-all);padding:var(--ha-space-4, 16px) 0 var(--ha-space-6, 24px)}.tfPhoneList{display:flex;flex-wrap:wrap;gap:var(--ha-space-3, 12px)}.tfPhoneTitle{width:100%;padding:0 var(--ha-space-3, 12px);color:var(--text);font:800 25.6px/1 var(--font);letter-spacing:-.055em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tfPhoneBlock{display:flex;align-items:flex-start;gap:var(--ha-space-3, 12px);width:100%;min-height:0;padding:var(--ha-space-3, 12px);border:0;border-radius:27px;background:var(--card);box-shadow:var(--hc-hair);color:var(--text);font:600 14px/20px var(--font-tile);text-align:start;cursor:grab;touch-action:none;-webkit-user-select:none;user-select:none}.tfPhoneBlock.tile{width:calc((100% - 12.8px)/2);border-radius:22.4px}.tfPhoneBlock.fixed{align-items:center;color:var(--muted);cursor:default}.tfPhoneBlock.moving{box-shadow:var(--hc-hair),0 0 0 2px var(--primary);cursor:grabbing}.tfPhoneBlock:focus-visible{outline:2px solid var(--primary);outline-offset:2px}.tfPhoneBlock .tfIcon{width:32px;height:32px;border-radius:13px;background:var(--hc-icon);color:var(--hc-icon-ink);--mdc-icon-size:22px}.tfPhoneName{min-width:0;padding-top:var(--ha-space-2, 8px);overflow:hidden;white-space:nowrap;text-overflow:ellipsis}.tfTrayGhost{position:fixed;top:0;left:0;z-index:200;margin:0;pointer-events:none;opacity:.9;background:var(--tile);border-radius:var(--r-tile);box-shadow:0 8px 24px #00000059}.tfFavDrop{position:fixed;z-index:200;width:4px;border-radius:2px;background:var(--primary);pointer-events:none}.tfFavHides{position:absolute;top:0;right:0;bottom:0;left:0;z-index:4;pointer-events:none}.tfFavHide{position:absolute;display:grid;place-items:center;width:32px;height:32px;min-height:0;padding:0;border:0;border-radius:12px;background:var(--card);color:var(--text);box-shadow:var(--hc-hair-all);cursor:pointer;pointer-events:auto}.tfFavHide svg{width:18px;height:18px;fill:currentColor}.tfDash-energy .tfDashGraph{flex:1;min-height:80px;height:auto;margin:var(--inset) 0 0}.tfDash-energy.graphAbove>.activityHeader{order:-2}.tfDash-energy.graphAbove>.tfDashGraph{order:-1;margin:0 0 var(--inset)}#homeView .card.tfDash-energy .activityRow.picked{background:var(--tile);box-shadow:inset 0 0 0 .2px var(--line),inset 0 -.4px 0 var(--line)}.toast.tfToast{top:auto;right:auto;max-width:calc(100vw - 32px);transform:translate(-50%,6px)}.toast.tfToast.show{transform:translate(-50%)}.tfDash-act .activityRow.alert .activityRowName{color:var(--danger)}.activityRow .tfIcon.alert{background:#e53935;color:#fff}.tfGraph.tfDay{flex:none;height:62px;min-height:0}.tfGraph.tfDay text{font-size:10px}#housePane .rubberIndicator{background:var(--bright)}#housePane .tab.active{color:var(--on-bright)}#app.house .settingsSelect{border:1px solid var(--muted)}#app.house .addInput{display:block;width:100%;height:44px;min-height:0;box-sizing:border-box;margin:0;padding:0 var(--ha-space-3, 12px);border:0;border-radius:var(--r-inner)!important;background:var(--tile);box-shadow:var(--hc-hair-all);color:var(--text);font:400 16px/18.4px Inter,system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,sans-serif;letter-spacing:-.32px;-webkit-appearance:none;-moz-appearance:none;appearance:none;outline:none}#app.house .addInput:hover{background:color-mix(in srgb,var(--text) 6%,var(--tile))}#app.house .addInput:focus-visible,#app.house .addInput:focus{background:var(--tile);box-shadow:inset 0 0 0 1.6px var(--primary)}#app.house .addInput::-webkit-search-decoration,#app.house .addInput::-webkit-search-cancel-button{-webkit-appearance:none;-moz-appearance:none;appearance:none}#app.house{--select-chev:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='M3.5 6l4.5 4.5L12.5 6' fill='none' stroke='%23d9d9d9' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")}#app.house.light{--select-chev:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='M3.5 6l4.5 4.5L12.5 6' fill='none' stroke='%2326221e' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")}#app.house select.settingsSelect{-webkit-appearance:none;-moz-appearance:none;appearance:none;padding:0 var(--ha-space-12, 48px) 0 var(--ha-space-4, 16px);background-image:var(--select-chev);background-repeat:no-repeat;background-position:right 16px center;background-size:16px 16px}#app.house .addInput::placeholder{color:var(--muted);opacity:1}#app .activityRows :focus-visible{outline-offset:-2.4px}#app.house :is(button,a,input,select,[tabindex]){scroll-margin-bottom:96px}@media (max-width:620px){#app.house :is(.activityRowName,.activityRowMeta){white-space:normal;text-overflow:clip;overflow:visible;overflow-wrap:break-word;-webkit-hyphens:auto;hyphens:auto}}.tfTooltip{position:fixed;z-index:500;max-width:min(320px,calc(100vw - 16px));padding:var(--ha-space-2, 8px) var(--ha-space-3, 12px);border-radius:10px;background:var(--bright);color:var(--on-bright);font:500 14px/18px var(--font);overflow-wrap:break-word;box-shadow:0 4px 16px #00000040}.tfTooltip[hidden]{display:none}.tfDashGraph rect{transform-box:fill-box;transform-origin:50% 100%}#app.house:is([data-names=cut],[data-names=scroll]) :is(.activityRowName,.activityRowMeta){white-space:nowrap;overflow:hidden;text-overflow:ellipsis;overflow-wrap:normal}#app.house[data-names=wrap] :is(.activityRowName,.activityRowMeta){display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;white-space:normal;overflow:hidden;text-overflow:ellipsis;overflow-wrap:break-word;-webkit-hyphens:auto;hyphens:auto}#app.tfBoard .tfDash-favs>.activityRows{min-height:0;overflow-y:auto;scrollbar-width:thin}#app.house :is(.tfIcon,.tfAreaIcon,.tfRoomIcon){--chip-hi:.0375;background-image:linear-gradient(180deg,#ffffff08,#fff0)!important;box-shadow:inset 0 1px rgba(255,255,255,var(--chip-hi)),inset 0 -1px color-mix(in srgb,currentColor 3%,transparent),inset 0 -3px 6px color-mix(in srgb,currentColor 3.5%,transparent)}#app.house :is(.on[data-light] .tfIcon,.tfIcon.on[data-light],.tfACTile .tfIcon[data-light],.on[data-tone=alarm] .tfIcon,.tfIcon[data-light]){--chip-hi:.1375}#app.tfWeatherOpen .tfBento.tfPegs .wbItem[data-xl]{grid-row:span 5}#app.tfBoard .tfDashBento:not([data-rows="5"]) .wbItem[data-xl] .wbCallouts{display:none}#app.tfBoard .tfDashBento:is([data-rows="2"],[data-rows="3"]) .wbZone{flex:1;height:auto;background:none;box-shadow:none;padding:0;align-items:flex-start}#app.tfBoard .tfDashBento[data-rows="3"] .wbItem[data-xl] .wbCallouts{display:flex;margin-top:0}#app.tfBoard .tfDashBento[data-rows="1"] :is(.wbZone,.wbCallouts){display:none}#app .wbZoneM{display:none}:is(#app.tfBoard .tfDashBento:is([data-rows="2"],[data-rows="3"]),#app.tfWeatherOpen .tfBento.tfPhonePegs) .wbZone:has(>.wbZoneM){display:flex;align-items:flex-start;justify-content:flex-start}:is(#app.tfBoard .tfDashBento:is([data-rows="2"],[data-rows="3"]),#app.tfWeatherOpen .tfBento.tfPhonePegs) .wbZone:has(>.wbZoneM)>:not(.wbZoneM){display:none}:is(#app.tfBoard .tfDashBento:is([data-rows="2"],[data-rows="3"]),#app.tfWeatherOpen .tfBento.tfPhonePegs) .wbZoneM{display:flex}#app.tfWeatherOpen .tfBento.tfPegs .wbBento{grid-auto-flow:row}#app.tfWeatherOpen .tfBento.tfPegs .wbItem[data-break]{grid-column-start:1}#app.house.tfWeatherOpen #homeView{max-width:none}#app.house #settingsView .toggleList{border-radius:var(--r-card);padding-block:var(--ha-space-1, 4px)}#app.house #settingsView .toggleRow{padding-left:var(--ha-space-4, 16px);padding-right:var(--ha-space-4, 16px)}#app.house #settingsView .toggleRow:not([hidden])~.toggleRow:before{left:18px}#app.house .view{margin-left:0}#app.house #settingsView .toggleList>.tfCardTitle{display:flex;align-items:center;min-height:28px;padding:var(--ha-space-4, 16px) var(--ha-space-4, 16px) 2px;font:500 18px/1.2 var(--font-tile);letter-spacing:-.01em;color:var(--text)}.tfLightView{display:flex;padding:var(--ha-space-1, 4px) 0 var(--ha-space-4, 16px)}#housePane.tfLightCardsOn .houseTab .metaTableWrap,#housePane.tfLightCardsOn .houseTab .tfTableNote{display:none}#housePane.tfLightCardsOn .tfLightCards{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:var(--ha-space-2, 8px)}#housePane:not(.tfLightCardsOn) .tfLightCards{display:none}@container housepane (width < 720px){#housePane:not(.tfLightCardsOn) .houseTab .metaTableWrap{display:none}#housePane:not(.tfLightCardsOn) .tfLightCards{display:grid}}#app.house.light .tfSum{--sum-ink:var(--sum-d,var(--hc-icon-ink))}#app.house.light .tfSum[data-summary=climate]{--g0:var(--g0-d);--g1:var(--g1-d);--g2:var(--g2-d)}#app.house .tfTrayInner{gap:var(--ha-space-8, 32px)}#app.house .tfTraySection{gap:var(--ha-space-3, 12px)}#app.house{--font:Geist,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;font-family:var(--font)}#app.house #housePane .toggleRow>:is(.themeChoice,.settingsSelect){align-self:flex-start;width:auto;max-width:100%}#app.house #housePane .themeChoice{display:inline-flex}#app.house #housePane .themeChoice>button{flex:0 1 auto;min-width:0;padding:0 var(--ha-space-4, 16px);overflow:hidden;text-overflow:ellipsis}#app.house #housePane .toggleRow{min-width:0}#app.house #housePane .toggleRow>.settingsSelect{min-width:200px}#app.house :is(.tfBoardMenu .tfHeightTabs,.wb .wbSegments){display:inline-flex;width:auto;align-self:flex-start}#app.house :is(.tfBoardMenu .tfHeightTabs,.wb .wbSegments) button{flex:0 0 auto;padding:0 var(--ha-space-4, 16px)}@media (max-width:620px){#app.house.tfDash:not(.tfEditing):not(.tfOverview) #homeView>.grid{display:flex!important;flex-wrap:wrap;align-items:flex-start;gap:var(--grid-gap);height:auto!important}#app.house.tfDash:not(.tfEditing):not(.tfOverview) #homeView>.grid .tfBoardItem{position:relative!important;left:auto!important;top:auto!important}#app.house.tfDash:not(.tfEditing):not(.tfOverview) #homeView>.grid>.tfBoardItem:not(.tfDash-favs){height:auto!important}#app.house.tfDash:not(.tfEditing) .tfDash-wx .wbSummary{flex:none;margin-top:0;container-type:normal}#app.house.tfDash:not(.tfEditing) .tfDash-wx .wbSummaryText{position:static}}#app.house :is(#housePane .themeChoice,.wb .wbSegments,.tfBoardMenu .tfHeightTabs){height:32px;padding:var(--ha-space-1, 4px);gap:var(--ha-space-1, 4px);box-sizing:border-box}#app.house :is(#housePane .themeChoice>button,.wb .wbSegments button,.tfBoardMenu .tfHeightTabs button){height:24px!important;padding:0 var(--ha-space-3, 12px);border-radius:12px!important;font:600 12px/16px var(--font-tile)!important}.tfPlantProblem{flex:1 1 0;min-height:184px;flex-direction:column}.tfGraph.tfPlantGraph{flex:1 1 0;width:calc(100% - 20px);height:auto;min-height:160px;margin:0 var(--ha-space-3, 12px)}.tfGraph .tfGuide{stroke:var(--muted);stroke-width:1;stroke-dasharray:3 4;vector-effect:non-scaling-stroke}.tfGraph .tfGuideWord{font-size:11px}#app .tfMoreBackdrop :is(.tfMore,.tfMoreSideInner){box-shadow:inset 0 0 0 1px var(--line)}.tfDashTitle .tfGreeting{display:block;margin-bottom:var(--ha-space-2, 8px);font:400 16px/18px var(--font-tile);letter-spacing:0;color:var(--muted)}#app.light{--title:#55504a}#app.light :is(.activityTitle,.hcCardTitle,.wbTitle,.activityRowName,.hcRowName,.wbName){color:var(--title)}#app.light .tfRoomTile .tfActionHead .activityRowName{color:var(--text)}#app.light .tfRoomBig{color:var(--title)}#app.tfOverview.tfDash #homeView .tfSum:not([data-summary=alerts]) .tfIcon{background:none}#app.tfOverview.tfDash #homeView .card.tfDash-bar{width:100%;max-width:none}#app.tfOverview.tfDash #homeView .card.tfDash-bar .activityRows{display:flex;justify-content:space-between;gap:var(--ha-space-2, 8px)}#app.tfOverview.tfDash #homeView .card.tfDash-bar .activityRow{flex:none}#app.tfOverview.tfDash #homeView .card.tfDash-bar .activityRows.hcBarRows{display:grid;grid-template-columns:repeat(var(--bar-cols,3),minmax(0,1fr))}#app.tfOverview.tfDash #homeView .card.tfDash-bar .activityRows.hcBarRows>.activityRow{min-width:0}@media (max-width:620px){#app.tfOverview.tfDash #homeView .card.tfDash-bar .activityRows{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--ha-space-2, 8px)}}#app.tfOverview.tfDash #homeView .tfDash-favs{padding:var(--ha-space-3, 12px);border-radius:var(--r-card)}#app.tfOverview.tfDash #homeView .tfDash-favs>.activityRows{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));grid-auto-rows:var(--tile-min);gap:var(--ha-space-2, 8px);max-height:100%;margin:0;overflow-y:auto;scrollbar-width:none}#app.tfOverview.tfDash #homeView .tfDash-favs>.activityRows::-webkit-scrollbar{display:none}.hcFadeList.hcMore{-webkit-mask-image:linear-gradient(to bottom,#000 calc(100% - 40px),transparent);mask-image:linear-gradient(to bottom,#000 calc(100% - 40px),transparent)}#app.tfOverview.tfDash #homeView .tfDash-favs>.activityRows>.activityRow{height:var(--tile-min);min-height:0;padding:var(--ha-space-2, 8px) var(--ha-space-3, 12px);box-sizing:border-box}#app.tfOverview.tfDash #homeView .tfDash-wx .wbCard.wbWeather{gap:0;padding:var(--ha-space-4, 16px)}#app.tfOverview.tfDash #homeView .tfDash-wx .wbCondition,#app.tfOverview.tfDash #homeView .tfDash-wx .wbNextHours,#app.tfOverview.tfDash #homeView .tfDash-wx .wbHalves{display:none!important}#app.tfOverview.tfDash #homeView .tfDash-wx .wbSummary{flex:none;height:auto;margin:var(--ha-space-4, 16px) 0 0;container:none}#app.tfOverview.tfDash #homeView .tfDash-wx .wbSummaryText{position:static;-webkit-line-clamp:1}#app.tfOverview.tfDash #homeView .tfDash-wx .wbColumns{display:flex!important;height:159px;margin-top:auto;border-radius:var(--r-tile)}#app.tfOverview.tfDash #homeView .tfDash-wx .wbColumn{padding:var(--ha-space-2, 8px) 0;background:none}#app.tfOverview.tfDash #homeView .tfDash-wx .wbColumn:hover{background:var(--tile)}#app.tfOverview.tfDash #homeView .tfDash-wx .wbColumn .wbWx.wbS60{width:60px;height:60px;border-radius:20px}#app.tfOverview.hcSumsFit.tfDash #homeView .card.tfDash-bar{width:max-content;max-width:100%}#app.tfOverview.hcSumsFit.tfDash #homeView .card.tfDash-bar .activityRows{justify-content:flex-start}#app.tfOverview.hcSumsFit.tfDash #homeView .card.tfDash-bar .activityRows.hcBarRows{grid-template-columns:repeat(var(--bar-cols,3),auto)}#app.tfOverview.hcFavStrip.tfDash #homeView .tfDash-favs{height:auto!important;padding:var(--ha-space-3, 12px);container-type:normal}#app.tfOverview.hcFavStrip.tfDash #homeView .tfDash-favs>.activityRows{display:flex;justify-content:space-between;grid-auto-rows:auto;gap:var(--ha-space-2, 8px);max-height:none}#app.tfOverview.hcFavStrip.tfDash #homeView .tfDash-favs>.activityRows>.activityRow{flex:none;width:240px;height:var(--tile-min)}#app.tfOverview.hcFavStrip.tfDash #homeView .tfDash-favs>.activityRows.hcBarRows{display:grid;grid-template-columns:repeat(var(--bar-cols,3),minmax(0,1fr))}#app.tfOverview.hcFavStrip.tfDash #homeView .tfDash-favs>.activityRows.hcBarRows>.activityRow{width:auto;min-width:0}#app.tfOverview.hcFavStrip.hcSumsFit.tfDash #homeView .tfDash-favs{width:max-content!important;max-width:100%}#app.tfOverview.hcFavStrip.hcSumsFit.tfDash #homeView .tfDash-favs>.activityRows{justify-content:flex-start}#app.tfOverview.hcFavStrip.hcSumsFit.tfDash #homeView .tfDash-favs>.activityRows.hcBarRows{grid-template-columns:repeat(var(--bar-cols,3),240px)}@media (max-width:620px){#app.tfOverview.hcFavStrip.tfDash #homeView .tfDash-favs>.activityRows{display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}#app.tfOverview.hcFavStrip.tfDash #homeView .tfDash-favs>.activityRows>.activityRow{width:auto;min-width:0}}#app.tfOverview.tfBoard #homeView .hcFloor{position:absolute;z-index:1;display:flex;align-items:center;height:24px;margin:0;box-sizing:border-box}#app.tfOverview.tfBoard #homeView .hcFloorBox{position:absolute;z-index:0;border-radius:40px;background:color-mix(in srgb,var(--text) 5%,transparent);box-sizing:border-box;pointer-events:none}#app.tfOverview #homeView .hcFloorName{margin:0;font:500 16px/24px var(--font);color:var(--title,var(--text));white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#app.hcHomeEditing.tfOverview #homeView .tfBoardItem.tfRoomTile{cursor:default;outline:0}#app.hcHomeEditing.tfOverview #homeView .tfBoardItem:not(.tfDashTitle,.tfDashBarRow,.tfRoomTile){cursor:grab;-webkit-user-select:none;user-select:none;touch-action:none;outline:1.5px solid var(--primary);outline-offset:-1.5px}#app.hcHomeEditing.tfBoardReady #homeView .tfBoardItem{transition:left .34s cubic-bezier(.2,1.35,.4,1),top .34s cubic-bezier(.2,1.35,.4,1)}@media (prefers-reduced-motion:reduce){#app.hcHomeEditing.tfBoardReady #homeView .tfBoardItem{transition:none}}#app.hcHomeEditing #homeView .tfBoardItem.tfDragging{z-index:20;transition:none!important;scale:1.02;cursor:grabbing;filter:drop-shadow(0 10px 30px rgba(0,0,0,.35))}.tfEditTray .tfTrayInner{scrollbar-width:none}.tfEditTray .tfTrayInner::-webkit-scrollbar{display:none}.hcHeChoiceLine{flex-wrap:wrap;gap:var(--ha-space-2, 8px) var(--ha-space-3, 12px)}.hcHeChoiceLine>.hcHeChoice{margin-left:auto}.hcHeChoice.themeChoice{display:inline-flex;flex-wrap:nowrap;height:32px;padding:var(--ha-space-1, 4px);gap:var(--ha-space-1, 4px);box-sizing:border-box;border-radius:16px;background:var(--control-2,var(--hc-icon))}#app .hcHeChoice>button{height:24px!important;min-height:0;padding:0 var(--ha-space-3, 12px);border:0;border-radius:12px!important;background:none;color:var(--text);font:600 12px/16px var(--font-tile)!important;white-space:nowrap}#app .hcHeChoice>button[aria-pressed=true]{background:var(--card);color:var(--text);box-shadow:var(--hc-hair-all)}.hcHeBody{display:flex;flex-direction:column;gap:var(--ha-space-3, 12px)}.hcHeBody>.tfTrayNote{margin:0 0 var(--ha-space-2, 8px)}.hcHeLabel{display:flex;align-items:center;gap:var(--ha-space-1, 4px)}.hcHeLine{display:flex;align-items:center;gap:var(--ha-space-1, 4px);min-height:44px}.hcHeLine>.activityRowName{min-width:0}.hcHeLine>.switch{margin-left:auto}.hcHeLink{display:inline;min-height:0;padding:0;border:0;background:none;font:inherit;color:var(--primary);text-decoration:underline;cursor:pointer}.hcHeList{display:flex;flex-direction:column;gap:2px;margin:0;padding:0;list-style:none}.hcHeRow{display:grid;grid-template-columns:36px var(--chip-size) minmax(0,1fr) auto;align-items:center;gap:var(--ha-space-3, 12px);min-height:var(--tile-min);padding:0 var(--ha-space-1, 4px);border-radius:var(--r-tile)}.hcHeRow .tfIcon{background:var(--hc-icon);color:var(--hc-icon-ink)}.hcHeRow.moving{background:var(--card);box-shadow:var(--hc-hair-all)}:is(.hcHeRow,.tfTrayFav):is(.hcListDragging,.hcListLanding){position:relative;z-index:5;background:var(--card)}:is(.hcHeRow,.tfTrayFav).hcListDragging{filter:drop-shadow(0 10px 30px rgba(0,0,0,.35));cursor:grabbing}.hcHeGrip{color:var(--muted);cursor:grab;touch-action:none}.hcHeSum .tfIcon{color:var(--sum-ink,var(--hc-icon-ink))}#app .hcHeRow.hcHeSum .tfIcon{background-color:transparent}#app.house .hcHeSum{--sum-ink:var(--sum-d,var(--hc-icon-ink))}#app.house.light .hcHeSum{--sum-ink:var(--sum-l,var(--hc-icon-ink))}.hcInfoBtn{display:grid;place-items:center;flex:none;width:28px;height:28px;min-height:0;padding:0;border:0;border-radius:var(--r-fine,12px);background:none;color:var(--muted);cursor:pointer}.hcInfoBtn svg{width:18px;height:18px;fill:currentColor}.hcInfoBtn:hover,.hcInfoBtn[aria-expanded=true]{background:var(--tile);color:var(--text)}.hcInfoPop{position:fixed;z-index:320;width:280px;max-width:calc(100vw - 16px);display:flex;flex-direction:column;gap:var(--ha-space-2, 8px);padding:var(--ha-space-4, 16px);border-radius:var(--r-inner);box-shadow:var(--hc-hair-all),0 8px 28px #0000002e}.hcInfoPop[hidden]{display:none}.hcInfoTitle{font:600 14px/20px var(--font-tile);color:var(--text)}.hcInfoText{font:400 14px/1.45 var(--font);color:var(--text)}.hcInfoText p{margin:0}.hcInfoText ul{margin:var(--ha-space-2, 8px) 0 0;padding-left:var(--ha-space-4, 16px)}.hcInfoMore{align-self:flex-start;font:600 14px/20px var(--font-tile);color:var(--primary);text-decoration:underline}#app .tfTrayAdd.hcAddBtn{display:inline-flex;align-items:center;gap:var(--ha-space-2, 8px);height:32px;min-height:0;margin:var(--ha-space-3, 12px) 0 var(--ha-space-3, 12px);padding:0 var(--ha-space-4, 16px) 0 var(--ha-space-3, 12px);border:0;border-radius:16px!important;background:#03a9f4;color:#fff;font:600 14px/20px var(--font-tile);text-decoration:none!important}#app .tfTrayAdd.hcAddBtn svg{width:18px;height:18px;flex:none;fill:currentColor}#app .tfTrayAdd.hcAddBtn:hover{background:#0398dc}#app .tfTrayAdd.hcAddBtn[aria-expanded=true]{background:#0288d1}.tfEditTray:not(.hcHomeTray) .tfTraySection:not(.hcFirst){padding-top:var(--ha-space-4, 16px);border-top:1px solid var(--line)}#app.house .tfEditTray:not(.hcHomeTray) .tfTrayInner{gap:var(--ha-space-6, 24px)}.hcHeRule{width:100%;height:0;margin:var(--ha-space-2, 8px) 0;border:0;border-top:1px solid var(--line)}.tfEditTray .hcTrayTabs{display:flex;align-self:stretch;margin:0 0 var(--ha-space-1, 4px);flex:none}.tfEditTray .hcTrayTabs .tab{flex:1 1 0;min-height:36px;padding:0 var(--ha-space-3, 12px);font:600 14px/20px var(--font-tile)}.tfEditTray .hcTrayTabs .rubberIndicator{background:var(--text)}.tfEditTray .hcTrayTabs .tab.active{color:var(--card)}.tfEditTray .tfTraySection[hidden]{display:none!important}.hcTrayList{display:grid;gap:0;padding:0}.hcTrayList .hcRow{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:var(--ha-space-3, 12px);width:100%;min-height:var(--tile-min);padding:var(--ha-space-2, 8px) var(--ha-space-4, 16px);border:0;border-radius:0;background:transparent;color:var(--text);font:600 14px/20px var(--font-tile);text-align:start;cursor:pointer;box-sizing:border-box}.hcTrayList .hcRow+.hcRow{box-shadow:inset 0 1px var(--line)}.hcTrayList .hcRowText{display:grid;min-width:0}.hcTrayList .hcRowName{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.hcTrayList .hcRowEnd{display:grid;place-items:center;width:24px;height:24px;color:var(--muted)}.hcTrayList .hcRowEnd svg{display:block;width:20px;height:20px}#app .tfEditTray :is(.hcTrayList,.hcTrayBack){display:none}@media (max-width:620px){#app .tfEditTray .hcTrayTabs{display:none}#app .tfEditTray:not(.hcTrayIn) .hcTrayList{display:grid;flex:none;padding:0}#app .tfEditTray .hcTrayList .hcConfigRow{grid-template-columns:minmax(0,1fr) auto;margin-inline:calc(var(--ha-space-3, 12px) * -1);width:calc(100% + 2 * var(--inset))}#app .tfEditTray:not(.hcTrayIn) :is(.tfTraySection,.hcHeTabBody){display:none!important}#app .tfEditTray.hcTrayIn .hcHeAreasNote{display:none}#app .tfEditTray.hcTrayIn .hcTrayBack{display:inline-flex;flex:none;width:40px;height:40px;margin-block:calc(var(--ha-space-1, 4px) * -1)}#app .tfEditTray.hcTrayIn .tfTrayHead{justify-content:flex-start;gap:var(--ha-space-3, 12px)}#app .tfEditTray.hcTrayIn .tfTrayHead>:last-child:not(.activityTitle){margin-left:auto}}.hcHeTabBody{display:flex;flex-direction:column;gap:var(--ha-space-2, 8px)}.hcHomeTray .hcTrayTabs{margin:0 0 var(--ha-space-2, 8px)}#homeView .grid.tfStack{grid-auto-rows:1px;row-gap:0}#homeView .grid.tfStack>*{align-self:start}.tfTrayPop{position:fixed;z-index:260;right:calc(min(608px,100vw - 56px) + 12px);width:300px;max-width:calc(100vw - 80px);display:grid;gap:2px;padding:var(--ha-space-3, 12px)!important;background:var(--card);box-shadow:var(--hc-hair-all),0 10px 30px #00000059}.tfTrayPop[hidden]{display:none}.tfTrayPopTitle{padding:var(--ha-space-1, 4px) var(--ha-space-2, 8px) var(--ha-space-2, 8px);font:500 18px/1.2 var(--font-tile);letter-spacing:-.01em;color:var(--text)}.tfTrayPopRow{display:flex;align-items:center;gap:var(--ha-space-3, 12px);min-height:var(--tile-min);padding:0 var(--ha-space-2, 8px)}.tfTrayPopRow .tfIcon{background-color:var(--hc-icon)}.tfTrayPopName{flex:1;min-width:0;font:600 14px/20px var(--font-tile);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#app .tfMoreBackdrop:not(.wide) .tfMore{height:min(600px,85dvh)}#app .tfMoreBackdrop:not(.wide) .tfMorePages{flex:1 1 auto;min-height:0;height:auto!important;align-items:stretch}#app .tfMoreBackdrop:not(.wide) .tfMorePage{overflow-y:auto;overscroll-behavior:contain;scrollbar-width:none}#app .tfMoreBackdrop:not(.wide) .tfMorePage[aria-label=Control]>:first-child{margin-top:auto}#app .tfMoreBackdrop:not(.wide) .tfMoreSpace{flex:1 1 auto;height:auto;min-height:224px}#app .tfMoreBackdrop:not(.wide) .tfMoreSpace.tfMoreFill{min-height:0;container-type:size}#app .tfMoreBackdrop:not(.wide) .tfMoreSpace.tfMoreFill>.tfCoverArt{width:min(100%,100cqh);height:auto}.tfMorePage[aria-label=Control]>:not(.tfMoreSpace,.tfPlantProblem,.tfMoreLink)+:not(.tfMoreSpace,.tfPlantProblem,.tfMoreLink){margin-top:var(--ha-space-4, 16px)}.tfMoreSwitch{display:flex;align-items:center;justify-content:center;min-height:0;padding:0;border-radius:0;background:none}.tfMoreSwitch .tfIcon{width:min(240px,100%);height:min(240px,100%);aspect-ratio:1;min-height:0;border:0;padding:0;border-radius:40%;background:var(--hc-icon);color:var(--hc-icon-ink);cursor:pointer;--mdc-icon-size:204px}.tfMoreSwitch.on[data-light] .tfIcon{background:var(--light-soft);color:var(--light-ink)}.tfMoreSwitch.on[data-tone=alarm] .tfIcon{background:#e53935;color:#fff}@media (max-width:620px){#app .tfMoreBackdrop{place-items:end center;padding:0 var(--ha-space-4, 16px) max(var(--ha-space-4, 16px),env(safe-area-inset-bottom,0px))}#app .tfMoreBackdrop .tfMorePair{width:100%;max-height:85dvh}#app .tfMoreBackdrop :is(.tfMore,.tfMoreSideInner){width:100%;border-radius:var(--r-card);box-shadow:inset 0 0 0 1px var(--line),0 10px 30px #00000047}#app .tfMoreBackdrop .tfMore{padding-top:var(--ha-space-3, 12px);outline:none}#app .tfMoreBackdrop .tfMore:before{content:"";display:block;position:sticky;top:10px;z-index:2;flex:none;width:36px;height:5px;margin:0 auto;border-radius:3px;background:var(--line)}#app .tfMoreBackdrop .tfMore [data-more-close]{display:none}}#app .tfMoreBackdrop:not(.wide) .tfMore{height:min(604.4px,calc(100dvh - 32px))}#app .tfMoreBackdrop:not(.wide) .tfMorePages{transition:none}#app .tfMoreBackdrop:not(.wide) .tfMorePop>.tfMorePage:not([aria-label=Info]){display:flex;flex-direction:column;gap:var(--ha-space-4, 16px);overflow:hidden}#app .tfMoreBackdrop:not(.wide) .tfMorePop>.tfMorePage>.tfMoreSpace{flex:1 0 224px;min-height:224px;margin-top:0}.tfMoreCtl{display:flex;flex-direction:column;gap:var(--ha-space-4, 16px);flex:0 1 auto;min-height:0;overflow-y:auto;overscroll-behavior:contain;scrollbar-width:none}.tfMoreCtl::-webkit-scrollbar{display:none}.tfMoreCtl:empty{display:none}#app .tfMoreBackdrop:not(.wide) .tfMorePages{margin:calc(var(--ha-space-4, 16px) * -1);padding:var(--ha-space-4, 16px);gap:var(--ha-space-8, 32px);scroll-padding-inline:var(--ha-space-4, 16px)}#app .tfMoreBackdrop:not(.wide) .tfMorePop>.tfMorePage:not([aria-label=Info]){overflow:visible;min-height:0}#app .tfMoreBackdrop:not(.wide) :is(.tfMorePages:not(.tfMorePop)>.tfMorePage,.tfMorePop>.tfMorePage[aria-label=Info]){margin:calc(var(--ha-space-4, 16px) * -1);padding:var(--ha-space-4, 16px)}.tfMoreCtl{margin:calc(var(--ha-space-4, 16px) * -1);padding:var(--ha-space-4, 16px)}.tfMoreSwap{display:grid}.tfMoreSwap>*{grid-area:1/1}#app .tfMoreSwap>.tfBar{transition:opacity .26s cubic-bezier(.2,0,0,1),translate .32s cubic-bezier(.34,1.2,.64,1),visibility .32s,box-shadow var(--ab-out) var(--ab-ease),transform var(--ab-out) var(--ab-ease)}.tfMorePage[data-mode=colour] .tfMoreSwap>:not(.hue){opacity:0;translate:28px 0;visibility:hidden;pointer-events:none}.tfMorePage:not([data-mode=colour]) .tfMoreSwap>.hue{opacity:0;translate:-28px 0;visibility:hidden;pointer-events:none}@media (prefers-reduced-motion:reduce){#app .tfMoreSwap>.tfBar{transition:none}}#app .tfMorePages.tfMoreHold{overflow-x:hidden}#app .tfMoreBackdrop:not(.wide) .tfMorePop>.tfMorePage>.tfMoreSpace.tfLightSpace{position:relative;flex:1 0 224px;display:flex;align-items:center;justify-content:center;padding:0;border-radius:0;background:none;overflow:visible}.tfVCols{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--ha-space-4, 16px);width:calc((100% - 16px)*.7 + 16px);height:70%;transition:opacity .22s ease,visibility .22s}.tfVCols:has(>:only-child){width:calc((100% - 16px)*.35)}.tfVCols:has(>:only-child){grid-template-columns:minmax(0,1fr)}.tfVCol,.tfVSwap>*{display:flex;flex-direction:column;gap:var(--ha-space-2, 8px);min-height:0}.tfVSwap{display:grid;min-height:0}.tfVSwap>*{grid-area:1/1}#app .tfVBar{flex:1;height:auto;min-height:0;border-radius:24px;touch-action:none;box-shadow:var(--hc-hair-all)}#app .tfVBar.bright{background:var(--tile)}#app .tfVBar.bright i{inset:auto 0 0 0;width:auto;background:linear-gradient(180deg,#ffc247,#fa0)}.tfVBar .tfBarIcon{position:absolute;left:14px;top:14px;width:22px;height:22px;color:var(--text);pointer-events:none;--mdc-icon-size:22px}.tfVBar .tfBarIcon>*{width:22px;height:22px}#app .tfVBar.ctf{background:linear-gradient(180deg,#fa0,#ffc247 25%,#fff7ee 55%,#d7e7ff)}#app .tfVBar.huev{background:linear-gradient(180deg,red,#ff0 17%,#0f0 33%,#0ff,#00f 67%,#f0f 83%,red)}#app .tfVBar b{left:50%;right:auto;bottom:auto;width:32px;height:4px;margin:-2px 0 0 -16px;border-radius:2px}#app .tfVSwap>*{transition:opacity .18s ease,visibility .18s}.tfMorePage[data-mode=colour] .tfVSwap>.tfVWarm{opacity:0;visibility:hidden;pointer-events:none}.tfMorePage:not([data-mode=colour]) .tfVSwap>.tfVColour{opacity:0;visibility:hidden;pointer-events:none}@keyframes tfVLand{0%{opacity:0;scale:.94}55%{opacity:1;scale:1.035}to{opacity:1;scale:1}}.tfMorePage[data-mode=colour] .tfVSwap>.tfVColour,.tfMorePage:not([data-mode=colour]):not([data-mode=dac]) .tfVSwap>.tfVWarm,.tfMorePage[data-mode=dac] .tfLightPad,.tfMorePage:not([data-mode=dac]) .tfVCols{animation:tfVLand .42s cubic-bezier(.34,1.46,.64,1) backwards}.tfVSwap>.tfVColour:only-child{opacity:1!important;translate:0 0!important;visibility:visible!important;pointer-events:auto!important}.tfLightPad{position:absolute;top:0;right:0;bottom:0;left:0;border-radius:24px;overflow:hidden;--tf-dac-pad:100cqh;--tf-dac-max:none;container-type:size;transition:opacity .22s ease,visibility .22s}.tfLightPad>.tfDacPad{width:100%;height:100%}.tfMorePage:not([data-mode=dac]) .tfLightPad,.tfMorePage[data-mode=dac] .tfVCols{opacity:0;visibility:hidden;pointer-events:none}@media (prefers-reduced-motion:reduce){#app .tfVSwap>*,.tfVCols,.tfLightPad{transition:none;animation:none!important}}.tfMoreFoot{display:flex;flex:none;align-items:center;justify-content:space-between;height:40px;container-type:inline-size}.tfMoreFootGap{flex:none;width:40px}.tfMoreFoot .tfMoreDots{margin:0}.tfMoreDrop{display:none;position:relative;flex:none}@container (max-width:263.98px){.tfMoreFoot .tfMorePageIcons[data-n="3"]{display:none}.tfMoreFoot .tfMoreDrop[data-n="3"]{display:block}}@container (max-width:315.98px){.tfMoreFoot .tfMorePageIcons[data-n="4"]{display:none}.tfMoreFoot .tfMoreDrop[data-n="4"]{display:block}}@container (max-width:367.98px){.tfMoreFoot .tfMorePageIcons[data-n="5"]{display:none}.tfMoreFoot .tfMoreDrop[data-n="5"]{display:block}}@container (max-width:419.98px){.tfMoreFoot .tfMorePageIcons[data-n="6"]{display:none}.tfMoreFoot .tfMoreDrop[data-n="6"]{display:block}}#app .tfMoreDropBtn{display:flex;align-items:center;gap:var(--ha-space-1, 4px);height:40px;min-height:0;padding:var(--ha-space-1, 4px);border:0;border-radius:20px;background:var(--tile);color:var(--text);cursor:pointer}.tfMoreDropNow{display:grid;place-items:center;width:48px;height:32px;border-radius:16px;background:var(--text);color:var(--card)}.tfMoreDropBtn svg{width:20px;height:20px;fill:currentColor}.tfMoreDropBtn .tfMoreDropArrow{width:24px;height:24px;margin-right:var(--ha-space-1, 4px);fill:none;color:var(--muted);transition:rotate .2s ease}.tfMoreDrop.open .tfMoreDropArrow{rotate:180deg}.tfMoreDropMenu{position:absolute;z-index:5;bottom:calc(100% + var(--ha-space-2, 8px));left:50%;display:flex;flex-direction:column;gap:var(--ha-space-1, 4px);min-width:200px;padding:var(--ha-space-1, 4px);border-radius:24px;background:var(--card);box-shadow:0 0 0 1px var(--line),0 8px 24px var(--lift);translate:-50% 8px;opacity:0;visibility:hidden;transition:opacity .15s ease,translate .2s ease,visibility 0s .2s}.tfMoreDrop.open .tfMoreDropMenu{translate:-50% 0;opacity:1;visibility:visible;transition:opacity .15s ease,translate .2s ease}#app .tfMoreDropMenu button{display:flex;align-items:center;gap:var(--ha-space-3, 12px);height:44px;min-height:0;padding:0 var(--ha-space-4, 16px) 0 var(--ha-space-3, 12px);border:0;border-radius:20px;background:none;color:var(--text);font:500 14px/1.2 var(--font);text-align:left;white-space:nowrap;cursor:pointer}.tfMoreDropMenu button svg{flex:none;width:20px;height:20px;fill:currentColor;color:var(--muted)}#app .tfMoreDropMenu button:hover{background:var(--tile)}#app .tfMoreDropMenu button[aria-selected=true]{background:var(--text);color:var(--card)}.tfMoreDropMenu button[aria-selected=true] svg{color:var(--card)}@media (prefers-reduced-motion:reduce){.tfMoreDropMenu,.tfMoreDropArrow{transition:none}}#app .tfMoreInfoBtn{display:grid;place-items:center;flex:none;width:40px;height:40px;min-height:0;padding:0;border:0;border-radius:20px;background:none;color:var(--muted);cursor:pointer}.tfMoreInfoBtn svg{width:20px;height:20px;fill:currentColor}#app .tfMoreInfoBtn[aria-pressed=true]{background:var(--tile);color:var(--text)}.tfMoreCtl>*{flex:none}.tfMoreField{display:flex;flex-direction:column;gap:var(--ha-space-2, 8px)}.tfMoreLabel{color:var(--muted);font:400 14px/20px var(--font)}.tfMoreRange{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--ha-space-2, 8px)}@media (max-width:620px){.tfMoreRange{grid-template-columns:1fr;gap:var(--ha-space-4, 16px)}}.tfPopBar{box-shadow:var(--hc-hair-all)}.tfPopBar i{overflow:visible}.tfPopBar .tfBarVal{position:absolute;right:14px;top:50%;translate:0 -50%;color:#26221e;font:600 15px/20px var(--font-tile);font-variant-numeric:tabular-nums;white-space:nowrap;pointer-events:none}.tfPopBar .tfBarVal.mid{left:50%;right:auto;translate:-50% -50%;z-index:1}.tfPopBar .tfBarIcon{position:absolute;left:13px;top:12px;width:22px;height:22px;color:#26221e;pointer-events:none;--mdc-icon-size:22px}.tfPopBar .tfBarIcon>*{width:22px;height:22px}.tfPopBar.fan i{background:linear-gradient(90deg,#4dd4ec,#00b2d6)}.tfPopBar.valve i{background:linear-gradient(90deg,#4aa8ff,#1a7fe6)}.tfPopBar.tiltp i{background:linear-gradient(90deg,#c9a7ef,#8e5cd9)}.tfPopBar.ctf{background:linear-gradient(90deg,#d7e7ff,#fff7ee 45%,#ffc247 75%,#fa0)}.tfPopBar.hue{background:linear-gradient(90deg,red,#ff0 17%,#0f0 33%,#0ff,#00f 67%,#f0f 83%,red)}.tfMoreSwitch .tfIcon{width:min(224px,100%);height:min(224px,100%);border-radius:88px;--mdc-icon-size:192px}.tfMoreSwitch:not(.on) .tfIcon{box-shadow:var(--hc-hair-all);color:var(--text)}.tfMorePad{--tf-dac-pad:337px;--tf-dac-max:none}.tfAction.tfDac{--tf-dac-max:none}.tfMoreSpace.tfMoreArt{justify-content:center;align-items:center;padding:var(--ha-space-2, 8px);container-type:size}.tfMoreArt>.tfCoverArt{width:min(100%,100cqh);height:auto;max-width:none}#app .tfMoreCode{width:100%;height:44px;padding:0 var(--ha-space-4, 16px);border:0;border-radius:16px!important;background:var(--tile);color:var(--text);box-shadow:var(--hc-hair-all);font:400 16px/20px var(--font);box-sizing:border-box}#app .tfMoreCode::placeholder{color:var(--muted);opacity:1}#app .tfMoreCode:focus{outline:2px solid var(--primary);outline-offset:-1px}.tfMoreSpace.tfMoreKeypad{justify-content:flex-start;gap:var(--ha-space-2, 8px);padding:var(--ha-space-3, 12px)}.tfMoreKeypad .tfMoreCode{flex:none;background:var(--card)}.tfKeypad{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:var(--ha-space-2, 8px)}.tfKeypad button{height:44px;min-height:0;padding:0;border:0;border-radius:12px;background:var(--card);color:var(--text);box-shadow:var(--hc-hair-all);font:500 18px/1 var(--font-tile);cursor:pointer}.tfKeypad button[data-key=clear]{color:var(--muted);font:400 14px/1 var(--font)}.tfKeypad svg{display:block;width:22px;height:22px;margin:auto;fill:currentColor}.tfKeypad button:active{scale:.96}@media (max-width:620px){.tfMorePop .tfSeg:has(>:nth-child(5)){flex-wrap:wrap;height:auto}.tfMorePop .tfSeg:has(>:nth-child(5)) button{flex:0 0 auto;height:36px;padding:0 var(--ha-space-4, 16px)}}[data-icon-for]>svg.hcGlyph{display:block;flex:none;width:var(--mdc-icon-size,24px);height:var(--mdc-icon-size,24px);overflow:visible}.tfMore,.tfMoreSideInner{--hc-pop-bg:var(--card);--hc-head-top:0px}.tfMore.wide,.tfMorePair.over .tfMore.wide+.tfMoreSide .tfMoreSideInner{--hc-pop-bg:var(--bg);--hc-head-top:-20px}@media (max-width:620px){#app .tfMoreBackdrop .tfMore{--hc-head-top:19px}#app .tfMoreBackdrop .tfMore.wide{--hc-head-top:25px}#app .tfMorePair.over .tfMore.wide+.tfMoreSide .tfMoreSideInner{--hc-head-top:0px}}:is(.tfMore,.tfMoreSideInner)>.tfMoreHead{position:sticky;top:var(--hc-head-top);z-index:1;flex:none;background:var(--hc-pop-bg)}:is(.tfMore,.tfMoreSideInner)>.tfMoreHead:before,:is(.tfMore,.tfMoreSideInner)>.tfMoreHead:after{content:"";position:absolute;left:0;right:0;pointer-events:none}:is(.tfMore,.tfMoreSideInner)>.tfMoreHead:before{bottom:100%;height:80px;background:var(--hc-pop-bg);box-shadow:-40px 0 0 var(--hc-pop-bg),40px 0 0 var(--hc-pop-bg)}:is(.tfMore,.tfMoreSideInner)>.tfMoreHead:after{top:100%;height:24px;background:linear-gradient(var(--hc-pop-bg),color-mix(in srgb,var(--hc-pop-bg) 0%,transparent));opacity:0}@keyframes hcHeadFade{to{opacity:1}}@supports (animation-timeline:scroll()){:is(.tfMore,.tfMoreSideInner)>.tfMoreHead:after{animation:hcHeadFade linear both;animation-timeline:scroll(nearest block);animation-range:0 24px}}@media (min-width:621px){#app .tfMoreBackdrop:not(.wide,.hcOops,.hcSearchPop) .tfMore{width:480px;height:min(660px,calc(100dvh - 32px))}}@media (max-width:620px){#app .tfMoreBackdrop:not(.wide,.hcOops,.hcSearchPop) .tfMore{height:85dvh}}#app .tfMoreBackdrop :is(.tfMore,.tfMoreSideInner){box-shadow:none;border:1px solid var(--line)}@media (max-width:620px){#app .tfMoreBackdrop :is(.tfMore,.tfMoreSideInner){box-shadow:0 10px 30px #00000047}}#app .tfMoreSpace.tfPhys{position:relative;padding:0;display:block;background:none;border-radius:0;--face:var(--card);--shade:var(--muted);--phys-accent:#d0ff00}#app.light .tfMoreSpace.tfPhys{--phys-accent:var(--text)}.tfPhys .iso{position:absolute;top:0;right:0;bottom:0;left:0;width:100%;height:100%;display:block;color:var(--text);touch-action:none;outline:none;-webkit-user-select:none;user-select:none}.tfPhys .iso:focus-visible{box-shadow:inset 0 0 0 2px var(--text);border-radius:16px}.tfPhys .iso .face{fill:var(--face);stroke:var(--face);stroke-width:.9;stroke-linejoin:round}.tfPhys .iso .edge,.tfPhys .iso .accent{fill:none;stroke:currentColor;stroke-width:1;stroke-linecap:round;stroke-linejoin:round}.tfPhys .iso .accent{stroke:var(--phys-accent);stroke-width:1.6}.tfPhys .iso .mark{stroke-width:1.6}.tfPhys .iso .pointer{stroke-width:2}.tfPhys .iso .hatch{stroke:var(--shade);stroke-width:.8}.tfPhys .iso .level,.tfPhys .iso .dotfill{fill:currentColor;stroke:currentColor;stroke-width:1}.tfPhys .iso .st{fill:currentColor;font-family:inherit;font-weight:500}.tfPhys .iso .st.sel{font-weight:600;fill:var(--phys-accent)}.tfPhys .iso [data-part]{cursor:pointer}.tfPhys .iso .deco{pointer-events:none}#app .tfMorePage[data-mode^=phys]>.tfMoreSpace:not(.tfPhys),#app .tfMorePage>.tfMoreSpace.tfPhys{display:none!important}#app .tfMorePage[data-mode=phys]>.tfMoreSpace.tfPhys[data-pv=phys],#app .tfMorePage[data-mode=physon]>.tfMoreSpace.tfPhys[data-pv=physon]{display:block!important}#app .tfPhysPreview{position:fixed;left:50%;bottom:96px;z-index:30;width:min(520px,calc(100vw - 32px));box-sizing:border-box;padding:var(--ha-space-3, 12px);border-radius:var(--r-card);background:var(--card);border:.4px solid var(--line);box-shadow:0 18px 48px #00000059;transform:translate(-50%,16px);opacity:0;transition:opacity .2s ease,transform .26s cubic-bezier(.34,1.3,.64,1)}#app .tfPhysPreview.in{opacity:1;transform:translate(-50%)}#app .tfPhysPreview[hidden]{display:none}.tfPhysPreviewHead{display:flex;align-items:center;justify-content:space-between;gap:var(--ha-space-3, 12px);padding:var(--ha-space-1, 4px) var(--ha-space-1, 4px) var(--ha-space-3, 12px) var(--ha-space-4, 16px)}.tfPhysPreviewRow{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:var(--ha-space-3, 12px);transition:opacity .2s ease,filter .2s ease}.tfPhysPreviewCell{display:flex;flex-direction:column;gap:var(--ha-space-2, 8px);min-width:0}.tfPhysPreviewCell>span{font-size:12px;line-height:16px;color:var(--muted);text-align:center}#app .tfPhysPreview .tfMoreSpace.tfPhys{flex:none;height:auto;min-height:0;aspect-ratio:1/1;width:100%;border-radius:16px}.tfPhysPreviewNote{display:none;padding:var(--ha-space-3, 12px) var(--ha-space-4, 16px) var(--ha-space-1, 4px);font-size:13px;line-height:18px;color:var(--muted)}#app .tfPhysPreview.off .tfPhysPreviewRow{opacity:.3;filter:grayscale(1);pointer-events:none}#app .tfPhysPreview.off .tfPhysPreviewNote{display:block}@media (prefers-reduced-motion:reduce){#app .tfPhysPreview{transition:none}}#app .tfPhysPreview.placed{bottom:auto;transform:translateY(16px)}#app .tfPhysPreview.placed.in{transform:none}#app .tfPhysPreview.dragging{transition:none;box-shadow:0 24px 60px #00000073}.tfPhysPreviewHead{cursor:grab;touch-action:none;-webkit-user-select:none;user-select:none}.tfPhysPreview.dragging .tfPhysPreviewHead{cursor:grabbing}.tfPhysPreviewHead .activityTitle{flex:1}.tfPhysGrip{width:10px;height:16px;flex:none;margin-left:calc(var(--ha-space-1, 4px) * -1);background:radial-gradient(circle,var(--muted) 1.3px,transparent 1.6px) 0 0/5px 5.33px}.tfPhysGrid{position:absolute;top:0;right:0;bottom:0;left:0;display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr;gap:var(--ha-space-1, 4px)}.tfPhysGrid.two{grid-template-rows:1fr}.tfPhysCell{position:relative;min-width:0;min-height:0}.tfPhysCell.bright{grid-row:1/-1}.tfPhys .iso .tint{stroke-width:2.4}.tfPhys .iso .swatch{stroke:currentColor;stroke-width:1}.tfPhysLightDial{position:absolute;top:0;right:0;bottom:0;left:0}.tfPhysLightDial>.tfPhysCell.dial{position:absolute;top:0;right:0;bottom:0;left:0}.tfPhysLightDial>.tfPhysCell.mini{position:absolute;right:0;bottom:0;width:27%;aspect-ratio:1/1;min-width:84px}.tfPhys .iso .dim{opacity:.38}#app.tfOverview .tfDashTitle .hcTitleLine{display:flex;align-items:baseline;justify-content:space-between;gap:var(--ha-space-4, 16px)}#app.tfOverview .tfDashTitle .hcHomeClock{margin-inline-end:var(--sums-end,0px);font:300 20px/1.2 var(--font-tile);letter-spacing:0;white-space:pre;font-variant-numeric:tabular-nums;color:var(--text)}#app.tfOverview .tfDashTitle .hcHomeWx{position:absolute;right:var(--sums-end,0px);bottom:var(--wx-above,40px);display:flex;align-items:center;gap:var(--ha-space-3, 12px);font:300 20px/24px var(--font-tile);letter-spacing:0;color:var(--text);white-space:nowrap}#app.tfOverview .tfDashTitle .hcHomeWxIcon{flex:none;display:block;width:40px;height:40px;border:0;padding:0;border-radius:12px;background:none;cursor:pointer}#app.tfOverview .tfDashTitle .hcHomeWxIcon .wbWx{width:40px;height:40px;border-radius:12px}#app.tfOverview .tfDashTitle .hcHomeWxIcon:focus-visible{outline:2px solid var(--primary);outline-offset:2px}#app.tfOverview .tfDashTitle .hcHomeWxTemp{font-variant-numeric:tabular-nums}@media (max-width:620px){#app .tfDashTitle :is(.hcHomeWx,.hcHomeClock){display:none!important}}.hcBang{display:inline-block;width:auto;height:.8em;fill:currentColor;vertical-align:baseline}.hcSecBack{position:fixed;top:0;right:0;bottom:0;left:0;z-index:300;display:grid;place-items:center;padding:var(--ha-space-4, 16px);background:#00000073}.hcSecDialog{display:flex;flex-direction:column;max-height:calc(100dvh - 32px);background:var(--card);color:var(--text);box-shadow:0 20px 60px #0000004d;overflow:hidden}.hcLeCancel{min-height:44px;padding:0 var(--ha-space-4, 16px);border:0;border-radius:999px;background:var(--tile);color:var(--text);font:600 14px/20px var(--font-tile);cursor:pointer}#app .hcSecDialog.hcSecConfirm{width:min(360px,100%);height:auto;gap:var(--ha-space-4, 16px);padding:var(--ha-space-4, 16px);border-radius:28px}#app .hcSecConfirm .hcSecConfirmBody{display:grid;gap:var(--ha-space-2, 8px);padding:0}#app .hcSecConfirm .hcSecConfirmBody .activityTitle{font:500 18px/1.2 var(--font-tile);font-style:normal;letter-spacing:-.01em;text-box:none}#app .hcSecConfirm .hcSecConfirmBody p{margin:0;color:var(--muted);font:400 14px/20px var(--font)}#app .hcSecConfirm .hcLeFoot{display:grid;grid-template-columns:1fr 1fr;gap:var(--ha-space-3, 12px);padding:0}#app .hcSecConfirm .hcLeFoot>button{width:100%;min-width:0;min-height:44px;border-radius:16px!important}#app .hcSecHold{position:relative;overflow:hidden;min-width:150px;min-height:44px;padding:0 var(--ha-space-4, 16px);border:0;background:color-mix(in srgb,#d32f2f 16%,var(--card));color:#b71c1c;font:600 14px/20px var(--font-tile);cursor:pointer;user-select:none;-webkit-user-select:none;touch-action:none}.hcSecHoldFill{position:absolute;inset:0 auto 0 0;width:0;background:#d32f2f;pointer-events:none}.hcSecHoldLabel{position:relative;z-index:1}.hcSecHold.holding .hcSecHoldLabel{color:#fff}.tfFxSpace{display:grid;gap:var(--ha-space-4, 16px);padding:2px 0 var(--ha-space-2, 8px)}.tfFxGroup .tfMoreGroupName{margin:0 0 var(--ha-space-2, 8px) 2px}.tfFxGrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(96px,1fr));gap:var(--ha-space-3, 12px)}.tfFx{display:flex;flex-direction:column;justify-content:space-between;align-items:flex-start;gap:var(--ha-space-2, 8px);aspect-ratio:1;min-width:0;min-height:0;padding:var(--ha-space-3, 12px);border:0;border-radius:var(--r-inner);background:var(--tile);color:var(--text);text-align:left;cursor:pointer;transition:background .15s ease,color .15s ease,transform .18s cubic-bezier(.34,1.46,.64,1)}.tfFx:active{transform:scale(.96)}.tfFx:focus-visible{outline:none;box-shadow:inset 0 0 0 2px var(--color-border-focus,var(--primary))}.tfFx .tfIcon{background:var(--hc-icon);color:var(--hc-icon-ink)}.tfFxName{display:-webkit-box;width:100%;overflow:hidden;font:600 13px/17px var(--font-tile);-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow-wrap:anywhere}.tfFx[aria-pressed=true]{background:var(--text);color:var(--card)}@media (prefers-reduced-motion:reduce){.tfFx{transition:none}.tfFx:active{transform:none}}.tfMoreDots.tfMorePageIcons{position:relative}.tfMorePageIcons>.rubberIndicator{top:4px;left:4px;height:calc(100% - 8px);border-radius:16px;background:var(--text);box-shadow:none}.tfMoreDots.tfMorePageIcons button{position:relative;z-index:1}.tfMoreDots.tfMorePageIcons button[aria-selected=true]{background:transparent}#app .tfVBar.tfWheel{background-repeat:repeat-y;background-size:100% 400%;background-position:0 calc((var(--f,0) * 2 - .5) / 3 * 100%)}#app .tfVBar.tfWheel.huev{background-repeat:repeat-y;background-size:100% 200%;background-position:0 calc((var(--f,0) * 2 - .5) * 100%)}#app .tfVBar.tfWheel:after{content:"";position:absolute;top:0;right:0;bottom:0;left:0;border-radius:inherit;pointer-events:none;background:linear-gradient(180deg,rgba(0,0,0,.34),rgba(0,0,0,.16) 14%,rgba(0,0,0,.05) 30%,transparent 40% 60%,rgba(0,0,0,.05) 70%,rgba(0,0,0,.16) 86%,rgba(0,0,0,.34)),linear-gradient(90deg,rgba(0,0,0,.06),transparent 18% 82%,rgba(0,0,0,.06))}#app .tfVBar.tfWheel b{z-index:1;top:50%;bottom:auto;left:6px;right:6px;width:auto;height:52px;margin:-26px 0 0;border-radius:18px;background:var(--pick,#fff);border:3px solid #fff;box-shadow:0 0 0 .5px #0000002e,0 4px 14px #00000038;transition:background .08s linear}#app .tfVBar.tfWheel:before{content:"";position:absolute;top:0;right:0;bottom:0;left:0;z-index:0;border-radius:inherit;pointer-events:none;--groove:repeating-linear-gradient(180deg,transparent 0 38%,rgba(0,0,0,.2) 38% 54%,rgba(255,255,255,.45) 54% 68%,transparent 68% 100%);background:var(--groove),var(--groove);background-repeat:repeat-y;background-size:8px calc(100% / 24);background-position:left 4px top calc(var(--f,0) * -4800% / 23),right 4px top calc(var(--f,0) * -4800% / 23)}#app .tfVBar.tfWheel.held{cursor:grabbing}#app .tfVBar.tfWheelOff{filter:saturate(.25);opacity:.55}#app .tfVBar.tfWheelOff b{opacity:.6}.tfVBar .tfVWas{position:absolute;left:12px;right:12px;height:3px;margin-bottom:-1.5px;border-radius:2px;background:var(--text);opacity:.28;pointer-events:none}#app .tfVBar.tfWheel .tfVWasWheel{z-index:2;bottom:50%}#app .tfVBar.tfWheel:not(.tfWheelOff) .tfVWasWheel{display:none}.tfMoreFoot>.tfMoreFootSwitch{flex:none}`, A0 = `.wb{container:wb-bento/inline-size;display:block;color:var(--text);font-family:var(--font);-webkit-font-smoothing:antialiased}.wbBento{box-sizing:content-box;display:flex;flex-wrap:wrap;align-items:flex-start;justify-content:center;gap:var(--ha-space-4, 16px);max-width:1056px;margin:0 auto;padding:var(--ha-space-3, 12px)}.wbItem{container:wb-card/inline-size;min-width:0}.wbItem[hidden]{display:none!important}.wbItem[data-size=wide]{width:520px;align-self:stretch;display:flex;flex-direction:column}.wbItem[data-size=wide]>*{flex:1}.wbItem[data-size=wide]>.wbWeather{flex:none}.wbItem[data-size=tile]{width:252px}.wbItem[data-size=double]{width:520px}@container wb-bento (width < 652px){.wbBento{gap:var(--ha-space-3, 12px);padding:var(--ha-space-3, 12px)}.wbItem:is([data-size=wide],[data-size=double]){width:100%}.wbItem[data-size=tile]{width:calc(50% - 5px)}}.wbCard{position:relative;display:block;box-sizing:border-box;border:0;border-radius:var(--r-card);background:var(--card);color:var(--text);font-family:var(--font);box-shadow:inset 0 0 0 .2px var(--line),inset 0 -.4px 0 var(--line);transition:all .3s ease-out}.wbCard.wbHc{display:flex;flex-direction:column;gap:var(--ha-space-3, 12px);padding:var(--ha-space-4, 16px) var(--inset) var(--inset);box-shadow:var(--hc-hair-all)}.wbHeader{display:flex;align-items:center;justify-content:space-between;gap:var(--ha-space-3, 12px);min-height:28px;padding:0 var(--ha-space-4, 16px)}.wbTitle{margin:0;font:500 18px/1.2 var(--font-tile);letter-spacing:-.18px;color:var(--text);white-space:nowrap}.wbIcon{display:block;flex:none;width:var(--wb-icon,24px);height:var(--wb-icon,24px);fill:currentColor;pointer-events:none}.wbTile{display:flex;align-items:center;gap:var(--ha-space-3, 12px);min-width:0;min-height:var(--tile-min);box-sizing:border-box;padding:var(--inset);border:0;border-radius:var(--r-tile);background:transparent;color:inherit;font:inherit;text-align:start}.wb button.wbTile{border-radius:var(--r-tile)!important;cursor:pointer;transition:background-color .15s ease,box-shadow .15s ease}.wb button.wbTile:hover{background:var(--tile);box-shadow:inset 0 0 0 .2px var(--line),inset 0 -.4px 0 var(--line)}.wb button.wbTile:focus-visible{outline:2px solid var(--primary)!important;outline-offset:2px!important}.wbChip{flex:none;display:grid;place-items:center;width:var(--chip-size);height:var(--chip-size);border-radius:var(--r-inner);background:var(--primary);color:var(--hc-on-accent);--wb-icon:24px}.wbChip.wbPlain{background:var(--icon-bg);color:var(--text)}.wbText{display:flex;flex-direction:column;justify-content:center;flex:1;min-width:0;align-self:stretch;overflow:hidden;white-space:nowrap}.wbName{font:600 14px/20px var(--font-tile);overflow:hidden;text-overflow:ellipsis}.wbSub{font:400 16px/1.15 var(--font);letter-spacing:-.32px;overflow:hidden;text-overflow:ellipsis}.wbCard.wbSquare{display:flex;flex-direction:column;gap:var(--ha-space-4, 16px);aspect-ratio:1;--wb-k:1;box-sizing:border-box;padding:var(--ha-space-4, 16px);border-radius:28px;overflow:hidden}.wbHead{display:flex;align-items:flex-start;gap:var(--ha-space-3, 12px);min-width:0}.wbSquare .wbChip{width:40px;height:40px;border-radius:16px}.wbSquare .wbName{font-size:14px;line-height:1.4}.wbSquare .wbSub{font-size:16px}.wbVisual{position:relative;flex:1;min-height:0;display:flex;flex-direction:column;justify-content:center;gap:var(--ha-space-3, 12px)}.wbCard.wbSquare.wbDouble{aspect-ratio:520/252;--wb-k:.4846;border-radius:var(--r-card)}.wbVisual>svg{display:block;width:100%;height:100%;min-height:0}.wbVisual svg text{font-family:var(--font-tile)}.wbValue{display:flex;align-items:flex-start;gap:2px;white-space:nowrap}.wbValue .wbNum{font:500 clamp(30px,calc(17.5cqw * var(--wb-k,1)),44px)/1 var(--font-tile);letter-spacing:-.02em;font-variant-numeric:tabular-nums}.wbValue .wbUnitV{font:300 clamp(13px,calc(7.1cqw * var(--wb-k,1)),18px)/1.25 var(--font-tile);color:var(--muted)}.wbScaleNote{display:flex;justify-content:space-between;color:var(--muted);font:400 clamp(10px,calc(4.4cqw * var(--wb-k,1)),12px)/1.3 var(--font)}.wbCard.wbSquare.wbHasBackdrop{position:relative;isolation:isolate}.wbBackdrop{position:absolute;top:0;right:0;bottom:0;left:0;z-index:0;overflow:hidden;border-radius:inherit;pointer-events:none}.wbBackdrop~*{position:relative;z-index:1}.wbGraph{position:relative;display:flex;flex-direction:column;justify-content:center;height:120px;box-sizing:border-box;padding:var(--ha-space-3, 12px) var(--ha-space-4, 16px);border-radius:10px 10px 18px 18px;background:var(--tile);overflow:hidden;--wb-scale-edge:var(--tile)}.wbChart{display:block;width:100%;height:100%;overflow:visible}.wbChart .wbLine{fill:none;stroke:var(--primary);stroke-width:1;stroke-linecap:round;stroke-linejoin:round}.wbChart .wbArea{fill:var(--primary);fill-opacity:.14}.wbChart .mvGrid{stroke:var(--divider,rgba(127,127,127,.25));stroke-width:1;vector-effect:non-scaling-stroke}.wbChart .wbBar{fill:var(--muted);opacity:.45}.wbChart .wbBar.wbNowBar{fill:var(--primary);opacity:1}.wbChart .wbGuide{stroke:var(--muted);stroke-width:1;stroke-dasharray:2 4}.wbChart text{fill:var(--muted);font:400 11px var(--font)}.wbGraphNote{display:flex;justify-content:space-between;gap:var(--ha-space-2, 8px);color:var(--muted);font:400 12px/1.4 var(--font)}.wbDayChart{flex:1;min-height:0;display:grid;grid-template-columns:38px minmax(0,1fr);grid-template-rows:24px minmax(0,1fr) 22px;grid-template-areas:". sun" "y plot" ". x";column-gap:var(--ha-space-2, 8px);color:var(--muted);font:400 11px/14px var(--font);font-variant-numeric:tabular-nums}.wbDcSun,.wbDcX,.wbDcY,.wbDcPlot{position:relative;min-width:0}.wbDcSun{grid-area:sun}.wbDcY{grid-area:y}.wbDcPlot{grid-area:plot}.wbDcX{grid-area:x}.wbDcSunMark,.wbDcX span{position:absolute;bottom:0;transform:translate(-50%);white-space:nowrap}.wbDcSunMark{display:flex;align-items:center;gap:2px;bottom:4px;--wb-icon:14px}.wbDcSunMark .wbIcon{fill:#fea916}.wbDcX span{top:4px;bottom:auto}.wbDcY span{position:absolute;right:0;transform:translateY(-50%);white-space:nowrap}.wbDcPlot svg{position:absolute;top:0;right:0;bottom:0;left:0;width:100%;height:100%;overflow:visible}.wbDcNight{fill:var(--page);opacity:.6}.wbDcGrid{stroke:var(--line);stroke-width:1}.wbDcSunLine{stroke:#fea916;stroke-width:1;stroke-dasharray:2 4;opacity:.7}.wbDcNow{stroke:var(--text);stroke-width:1;opacity:.4}.wbDcLine,.wbDcPast{fill:none;stroke:var(--primary);stroke-width:2.5;stroke-linecap:round;stroke-linejoin:round}.wbDcPast{stroke:var(--muted);stroke-width:2}.wbDcArea{fill:var(--primary);opacity:.14}.wbDcBar{position:absolute;bottom:0;min-height:3px;border-radius:4px 4px 1px 1px;background:var(--primary)}.wbDcDot{position:absolute;width:10px;height:10px;margin:-5px 0 0 -5px;border-radius:50%;background:var(--primary);box-shadow:0 0 0 2px var(--card)}.wbDcPeak{position:absolute;transform:translate(-50%,calc(-100% - 6px));color:var(--text);font-weight:500;white-space:nowrap}.wbDcNote{position:absolute;top:0;right:0;bottom:0;left:0;display:grid;place-items:center;padding:0 var(--ha-space-2, 8px);text-align:center;color:var(--muted);font:400 13px/1.4 var(--font)}.wbOpen{flex:1;display:flex;flex-direction:column;gap:var(--ha-space-3, 12px);padding:var(--inset);border-radius:28px;background:var(--tile);box-shadow:inset 0 0 0 .4px var(--hc-open-edge)}.wbOpenHead{display:flex;align-items:center;gap:var(--ha-space-3, 12px)}.wbBack{flex:none;display:grid;place-items:center;width:36px;height:36px;padding:0;border:0;border-radius:var(--r-fine);background:transparent;color:var(--text);cursor:pointer;--wb-icon:24px}.wb button.wbBack{border-radius:var(--r-fine)!important}.wbBack:hover{background:var(--hover)}.wbOpen .wbGraph{flex:1;height:auto;min-height:152.2px;background:var(--card);--wb-scale-edge:var(--tile)}.wbSegments{display:inline-flex;gap:0;padding:var(--ha-space-1, 4px);border-radius:var(--r-inner);background:var(--page)}.wbSegments button{padding:var(--ha-space-1, 4px) var(--ha-space-3, 12px);border:0;border-radius:var(--r-fine);background:transparent;color:var(--muted);font:600 14px/20px var(--font-tile);cursor:pointer}.wb .wbSegments button{border-radius:var(--r-fine)!important;font-family:var(--font-tile)!important}.wbSegments button[aria-pressed=true]{background:var(--tile);color:var(--text)}.wbWx{position:relative;display:block;flex:none;width:40px;height:40px;border-radius:var(--r-inner);background:var(--icon-bg);overflow:hidden}.wbWx>svg,.wbWx>canvas{display:block;width:100%;height:100%}.wbWx>canvas{image-rendering:pixelated}.wbWx.wbS60{width:60px;height:60px;border-radius:20px}.wbWx.wbS90{width:88px;height:88px;border-radius:28px}.wb[data-style=smooth] :is(.wbWx,.wbSky):after{content:"";position:absolute;top:0;right:0;bottom:0;left:0;z-index:1;border-radius:inherit;pointer-events:none;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n' color-interpolation-filters='sRGB'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='1.3 0 0 0 -.15 1.3 0 0 0 -.15 1.3 0 0 0 -.15 0 0 0 0 1'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");background-size:140px 140px;mix-blend-mode:overlay;opacity:.3}.wbBaseRows{display:flex;flex-direction:column;gap:var(--ha-space-1, 4px);width:100%}.wbBaseRow{display:flex;justify-content:space-between;gap:var(--ha-space-3, 12px);color:var(--muted);font:400 14px/20px var(--font)}.wbBaseRow>span:last-child{color:var(--text);white-space:nowrap}.wbBaseRow>span:first-child{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.wbRadar{position:relative;flex:1;align-self:stretch;min-height:80px;border-radius:var(--r-inner);overflow:hidden;background-color:var(--tile);background-image:linear-gradient(color-mix(in srgb,var(--text) 7%,transparent) 1px,transparent 1px),linear-gradient(90deg,color-mix(in srgb,var(--text) 7%,transparent) 1px,transparent 1px);background-size:24px 24px;background-position:center}.wbRadarRing{position:absolute;left:50%;top:50%;width:64%;aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;box-shadow:0 0 0 1px color-mix(in srgb,var(--text) 20%,transparent)}.wbRadarRing:after{content:"";position:absolute;top:25%;right:25%;bottom:25%;left:25%;border-radius:50%;box-shadow:0 0 0 1px color-mix(in srgb,var(--text) 14%,transparent)}.wbRadarHome{position:absolute;left:50%;top:50%;width:10px;height:10px;margin:-5px 0 0 -5px;border-radius:50%;background:var(--primary);box-shadow:0 0 0 3px var(--tile)}.wbRadarMap,.wbRadarCam{background-image:none}.wbRadarLayer{position:absolute;top:0;right:0;bottom:0;left:0;overflow:hidden}.wbRadarLayer img{position:absolute;width:256px;height:256px;max-width:none;pointer-events:none}.wbRadarLayer[hidden]{display:none}.wbRadarRain{opacity:.85}.wbRadarMap .wbRadarHome{z-index:2}.wbRadarTime,.wbRadarCredit{position:absolute;z-index:2;white-space:nowrap}.wbRadarTime{left:8px;bottom:6px;padding:1px var(--ha-space-2, 8px);border-radius:8px;background:color-mix(in srgb,var(--tile) 78%,transparent);color:var(--text);font:600 11px/16px var(--font-tile)}.wbRadarTime:empty{display:none}.wbRadarCredit{right:6px;top:4px;max-width:calc(100% - 12px);overflow:hidden;text-overflow:ellipsis;color:var(--muted);font:400 9px/12px var(--font)}.wbRadarNote{position:absolute;top:0;right:0;bottom:0;left:0;z-index:2;display:grid;place-items:center;padding:0 var(--ha-space-3, 12px);text-align:center;color:var(--muted);font:400 13px/1.4 var(--font)}.wbRadarCam img{position:absolute;top:0;right:0;bottom:0;left:0;width:100%;height:100%;object-fit:cover}.wbWx.wbLineIcon{display:grid;place-items:center;background:var(--tile);color:var(--text)}.wbWx.wbLineIcon>svg{width:64%;height:64%}.wbWx.wbClear,.wbWx.wbPartly{background:var(--wx-clear)}.wbWx.wbCloudy{background:var(--wx-cloudy)}.wbWx.wbRain,.wbWx.wbSnow{background:#969696}.wbWx.wbNight{background:var(--wx-night)}.wbWx .wbBright{fill:var(--wx-cloud-bright)}.wbWx .wbCloudLight{fill:var(--wx-cloudy)}.wbWx .wbAccent{fill:var(--primary)}.wbWx :is(.wbSunDisc,.wbMoonPath,.wbBright,.wbCloudLight,.wbDrop,.wbFlake,.wbTwinkle){transform-box:fill-box;transform-origin:center}.wbMotion .wbWx .wbSunDisc{animation:wxBreathe 3.6s ease-in-out infinite}.wbMotion .wbWx .wbMoonPath{animation:wxBob 5.2s ease-in-out infinite}.wbMotion .wbWx :is(.wbBright,.wbCloudLight){animation:wxDrift 6.4s ease-in-out infinite}.wbMotion .wbWx .wbDrop{animation:wxFall .95s linear infinite}.wbMotion .wbWx .wbFlake{animation:wxSnow 3.2s linear infinite}.wbMotion .wbWx .wbTwinkle{animation:wxTwinkle 2.4s ease-in-out infinite}.wbCard.wbWeather{position:relative;display:flex;flex-direction:column;gap:var(--ha-space-3, 12px);padding:var(--ha-space-4, 16px)}.wbClosed{display:contents}.wbWeather.wbIsOpen .wbClosed{visibility:hidden}.wbWeather .wbOpen{position:absolute;top:10px;right:10px;bottom:10px;left:10px;min-height:0}.wbWeather .wbOpen .wbGraph{min-height:0;padding:var(--ha-space-4, 16px) var(--ha-space-4, 16px) var(--ha-space-3, 12px) var(--ha-space-3, 12px)}.wbDayTabs{display:flex}.wbNow{display:flex;align-items:flex-start;justify-content:space-between;gap:var(--ha-space-4, 16px)}.wbCurrent{display:flex;align-items:flex-start;gap:var(--ha-space-4, 16px);min-width:0}.wb button.wbOpenPage{padding:0;border:0;border-radius:var(--r-tile)!important;background:none;color:inherit;font:inherit;text-align:start;cursor:pointer}.wb button.wbOpenPage:focus-visible{outline:2px solid var(--primary)!important;outline-offset:4px!important}.wbTempBlock{display:flex;flex-direction:column;gap:var(--ha-space-1, 4px);min-width:0}.wbTemp{display:flex;align-items:flex-start;gap:2px;white-space:nowrap}.wbDeg{font:500 64px/1 var(--font-tile);letter-spacing:-1.28px}.wbUnit,.wbRange{font:300 24px/1.25 var(--font-tile);white-space:nowrap}.wbPlace{color:var(--muted);font:600 14px/20px var(--font-tile);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.wbCondition{flex:none;align-self:stretch;display:flex;flex-direction:column;justify-content:space-between;padding:var(--ha-space-3, 12px) var(--ha-space-4, 16px);border-radius:var(--r-tile);background:var(--tile)}.wbCondName{font:400 18px/1.2 var(--font);letter-spacing:-.18px;white-space:nowrap}.wbColumns{display:flex;height:185px;border-radius:28px;overflow:hidden}.wbColumn{flex:1 0 0;min-width:0;display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:var(--ha-space-4, 16px) 0;border:0;border-radius:var(--r-tile);background:var(--tile);color:var(--text);font:inherit;cursor:pointer}.wb button.wbColumn{border-radius:var(--r-tile)!important}.wbColumn:hover{background:var(--hover);box-shadow:inset 0 0 0 .4px var(--line)}.wb button.wbColumn:focus-visible{outline:2px solid var(--primary)!important;outline-offset:-2px!important}.wbDay{font:400 14px/1.4 var(--font);white-space:nowrap}.wbTemps{display:flex;flex-direction:column;align-items:center;gap:var(--ha-space-2, 8px)}.wbHi{font:400 18px/20px var(--font-tile)}.wbLo{color:var(--muted);font:400 18px/1.2 var(--font);letter-spacing:-.18px}.wbAsNow{display:none}.wbHalves{display:none;grid-template-columns:repeat(2,minmax(0,1fr))}.wbNextHours{display:none;justify-content:space-between;align-items:center;gap:var(--ha-space-2, 8px);min-width:0}.wbHour{display:flex;flex-direction:column;align-items:center;gap:var(--ha-space-2, 8px);min-width:0}.wbHourTime{color:var(--muted);font:400 14px/20px var(--font);white-space:nowrap}.wbHourTemp{font:400 18px/20px var(--font-tile);white-space:nowrap}.wbHour .wbWx.wbS40{width:40px;height:40px;border-radius:16px}.wbSummary{position:relative;flex:1 1 0;min-height:0;margin-top:calc(var(--ha-space-3, 12px) * -1);container:wbsum/size}.wbSummaryText{position:absolute;top:12px;left:0;right:0;margin:0;color:var(--text);font:400 16px/22px var(--font);display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden}@container wbsum (height < 56px){.wbSummaryText{-webkit-line-clamp:1}}@container wbsum (height < 34px){.wbSummaryText{display:none}}@container wb-card (width < 480px){.wbColumn .wbWx.wbS60{width:48px;height:48px;border-radius:16px}}@container wb-card (width < 400px){.wbCard.wbWeather{gap:var(--ha-space-4, 16px);padding:var(--ha-space-4, 16px) var(--ha-space-4, 16px) var(--ha-space-3, 12px)}.wbWeather .wbWx.wbS90{width:60px;height:60px;border-radius:20px}.wbDeg{font-size:46px;letter-spacing:-.92px}.wbRange{font-size:20px}.wbCondition{align-self:flex-start;gap:0;border-radius:28px}.wbColumn .wbWx.wbS60{width:40px;height:40px;border-radius:14px}.wbWeather .wbDcX .wbMinor{display:none}}@container wb-card (width < 280px){.wbHalves{grid-template-columns:1fr}}.wbCard.wbHourly{flex:1}.wbTabs{padding:0 var(--ha-space-4, 16px)}.wbStripScroll{flex:1;min-height:160px;display:flex;overflow-x:auto;overflow-y:hidden;scrollbar-width:none;border-radius:var(--r-tile);-webkit-user-select:none;user-select:none}.wbStripScroll::-webkit-scrollbar{display:none}.wbStripScroll.wbDragging{cursor:grabbing}.wbStrip{flex:none;display:flex;flex-direction:column;gap:var(--ha-space-2, 8px);min-width:100%;box-sizing:border-box;padding:0 var(--ha-space-3, 12px)}.wbRow{position:relative;flex:none}.wbTimes{height:20px}.wbValues{height:44px}.wbMark{position:absolute;top:0;display:flex;flex-direction:column;align-items:center;transform:translate(-50%);white-space:nowrap}.wbMark.wbFirst{align-items:flex-start;transform:none}.wbTimes .wbMark{font:400 14px/20px var(--font);font-variant-numeric:tabular-nums}.wbTimes .wbMark.wbFirst{font:600 14px/20px var(--font-tile)}.wbSky{position:relative;flex:1;min-height:72px;border-radius:var(--r-inner);overflow:hidden}.wbStripScroll.wbPaged{container-type:inline-size;scroll-snap-type:x mandatory;overscroll-behavior-x:contain}.wbStripScroll.wbPaged.wbHeld{scroll-snap-type:none}.wbPaged .wbStrip{position:relative;min-width:0;padding:0}.wbSnap{position:absolute;top:0;width:1px;height:1px;scroll-snap-align:start;pointer-events:none}.wbMark.wbLast{align-items:flex-end;transform:translate(-100%)}.wbPaged .wbTimes .wbMark.wbFirst{font:400 14px/20px var(--font)}.wbPaged .wbTimes .wbMark.wbNowMark{font:600 14px/20px var(--font-tile)}.wbSky .wbPast{position:absolute;top:0;bottom:0;left:0;background:var(--card);opacity:.45;pointer-events:none}.wbSky .wbNowLine{position:absolute;top:0;bottom:0;width:2px;margin-left:-1px;background:var(--text);opacity:.55;pointer-events:none}.wbSky.wbLineSky{background:var(--tile);color:var(--text)}.wbLineArt{position:absolute;top:0;right:0;bottom:0;left:0;width:100%;height:100%;overflow:visible}.wbLineArt .wbLineArc{fill:none;stroke:var(--text);stroke-width:1.5;stroke-linejoin:round;vector-effect:non-scaling-stroke;opacity:.7}.wbLineArt .wbLineHorizon{stroke:var(--text);stroke-width:1;vector-effect:non-scaling-stroke;opacity:.35}.wbLineArt .wbLineNight{fill:var(--text);opacity:.07}.wbLineArt .wbLineEdge{stroke:var(--text);stroke-width:1;vector-effect:non-scaling-stroke;opacity:.3}.wbLineTime{position:absolute;top:calc(80% + 4px);transform:translate(-50%);color:var(--muted);font:400 11px/14px var(--font);font-variant-numeric:tabular-nums;white-space:nowrap;pointer-events:none}.wbLineNow{position:absolute;width:26px;height:26px;transform:translate(-50%,-50%);border-radius:50%;background:var(--tile);pointer-events:none}.wbLineNow>svg,.wbLineGlyph>svg{display:block;width:100%;height:100%}.wbLineGlyph{position:absolute;top:calc(50% - 14px);width:28px;height:28px;transform:translate(-50%);pointer-events:none}.wbLineGlyph.wbFirst{transform:none}.wbLineGlyph.wbLast{transform:translate(-100%)}.wbSky .wbMidnight{position:absolute;top:0;bottom:0;width:0;border-left:1.5px dashed var(--text);opacity:.5;pointer-events:none}.wbDays{position:absolute;top:36px;left:0;z-index:1;display:flex;pointer-events:none}.wbDaySpan{flex:none;min-width:0}.wbDayName{position:sticky;left:8px;margin-left:var(--ha-space-2, 8px);height:26px;min-height:0;padding:0 var(--ha-space-3, 12px);border:0;background:color-mix(in srgb,var(--card) 82%,transparent);color:var(--text);font:600 13px/26px var(--font-tile);white-space:nowrap;cursor:pointer;pointer-events:auto}.wb .wbDayName{border-radius:13px!important;font-family:var(--font-tile)!important}.wbViews button{padding:2px var(--ha-space-3, 12px);font-size:13px}.wbBars .wbDayBars{flex:1 1 0;min-height:160px;display:flex;flex-direction:column;padding:0 var(--ha-space-4, 16px);overflow-y:auto;overscroll-behavior:contain;scrollbar-width:thin}.wbBars.wbTabbed .wbDayBars{min-height:206px}.wbDayBar{flex:1 0 auto;display:grid;grid-template-columns:minmax(56px,auto) 40px 36px minmax(0,1fr) 36px;align-items:center;column-gap:var(--ha-space-3, 12px);min-height:48px;box-shadow:inset 0 -.4px 0 var(--line)}.wbDayBar:last-child{box-shadow:none}.wbRangeDay{color:var(--text);font:600 14px/20px var(--font-tile);white-space:nowrap}.wbRangeLo{color:var(--muted);text-align:right;font:400 16px/20px var(--font);font-variant-numeric:tabular-nums}.wbRangeHi{color:var(--text);text-align:right;font:400 16px/20px var(--font-tile);font-variant-numeric:tabular-nums}.wbRangeTrack{position:relative;height:6px;border-radius:3px;background:var(--tile)}.wbRangeFill{position:absolute;top:0;right:0;bottom:0;left:0;border-radius:3px}.wbRangeNow{position:absolute;top:50%;width:10px;height:10px;margin:-5px 0 0 -5px;border-radius:50%;background:#fff;box-shadow:0 0 0 2px var(--card)}.wbSkyArt{position:absolute;top:0;height:100%}.wbSkyArt>canvas{display:block;width:100%;height:100%}.wbSkyArt>canvas.wbPixels{image-rendering:pixelated}.wbPrimaryV{font:400 18px/20px var(--font-tile);font-variant-numeric:tabular-nums}.wbSecondary{min-height:20px;color:var(--muted);font:400 15px/20px var(--font)}@container wb-card (width < 480px){.wbHourly :is(.wbHeader,.wbTabs){padding:0 var(--ha-space-2, 8px)}.wbBars .wbDayBars{padding:0 var(--ha-space-2, 8px);min-height:380px}.wbBars.wbTabbed .wbDayBars{min-height:426px}.wbDayBar{column-gap:var(--ha-space-2, 8px)}.wbStripScroll{min-height:380px}}.wbSunSky{flex:1;min-height:0;display:flex;border-radius:16px;overflow:hidden;transition:background 1s ease}.wbSunSky svg{display:block;width:100%;height:100%;overflow:visible}.wbSunPath{fill:none;stroke:var(--wb-sun-line);stroke-opacity:.4;stroke-width:28.3}.wbHorizon{stroke:var(--wb-sun-line);stroke-opacity:.3;stroke-width:1}.wbSunTime{fill:var(--wb-sun-line);font-size:13px;font-weight:600;text-anchor:middle}.wbSunTime.wbNoon{dominant-baseline:central}.wbSunTile .wbZone{display:block}.wbSunZone{position:absolute;top:0;right:0;bottom:0;left:0;color:#fff;transition:background 1s ease}.wbSunTrack{position:absolute;top:0;right:0;bottom:0;left:0;width:100%;height:100%;display:block}.wbSunBand{fill:#fff;fill-opacity:.1}.wbSunBand.wbSunDay{fill-opacity:.14}.wbSunBand.wbSunDone{fill-opacity:.85}.wbSunDot{fill:#ffd84a}.wbSunDot.wbSunNight{fill:#9aa3c7}.wbSunCount{position:absolute;top:22px;right:22px;bottom:22px;left:22px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;padding-bottom:var(--ha-space-4, 16px)}.wbSunLeft{font:500 clamp(28px,calc(16cqw * var(--wb-k,1)),36px)/1.1 var(--font-tile);letter-spacing:-.02em;font-variant-numeric:tabular-nums;white-space:nowrap}.wbSunWord{font:400 13px/18px var(--font);opacity:.85}.wbSunAt{position:absolute;bottom:32px;font:500 12px/16px var(--font);opacity:.85;font-variant-numeric:tabular-nums}.wbSunRise{left:32px}.wbSunSet{right:32px}.wbMoonBox{flex:1;min-height:0;display:flex;justify-content:center}.wbMoonArt{display:block;flex:none;width:auto;height:100%;max-width:100%}.wbMoonCaption{gap:var(--ha-space-2, 8px)}.wbMoonCaption span:first-child{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.wbMoonCaption span:last-child{flex:none}.wbMaria{fill:#7d7d78}.wbCrater{fill:#00000017}.wbRays{stroke:#fff;stroke-width:1.2;stroke-linecap:round;opacity:.16}.wbBrightSpots{fill:#fff;opacity:.25}.wbBrightCenter{fill:#f6f6f2;opacity:.75}.wbMottle{opacity:.3;mix-blend-mode:multiply}.wbGrain{opacity:.12;mix-blend-mode:multiply}.wbMoonNight{fill:#0a0a0ebf}.wbWind .wbVisual>svg{overflow:visible}.wbTick{stroke:var(--muted);stroke-width:2.5;stroke-linecap:round}.wbTick.wbMajor{stroke:var(--text);stroke-width:3}.wbLetter{fill:var(--muted);font-size:15px;font-weight:600;text-anchor:middle;dominant-baseline:central}.wbLetter.wbNorth{fill:var(--text)}.wbMarker{fill:var(--primary)}.wbDisc{fill:var(--text)}.wbSpeed{fill:var(--card);font-size:34px;font-weight:500;letter-spacing:-.5px;text-anchor:middle;dominant-baseline:central}.wbSpeedUnit{fill:var(--card);font-size:12px;font-weight:600;text-anchor:middle;dominant-baseline:central;opacity:.7}.wbWater{position:absolute;left:0;right:0;bottom:0;transition:height 1.2s ease}.wbWater .wbBody{position:absolute;top:0;right:0;bottom:0;left:0;background:linear-gradient(180deg,#b2e5fc2e,#81d4fa52,#4fc3f76b 70%,#03a9f48c);-webkit-mask-image:linear-gradient(180deg,transparent,#000 26px);mask-image:linear-gradient(180deg,transparent,#000 26px)}.wbWater .wbMist{position:absolute;left:-10%;right:-10%;bottom:calc(100% - 26px);height:60px;background:radial-gradient(ellipse at 50% 100%,#b2e5fc4d,#b2e5fc00 70%);filter:blur(8px)}.wbWater .wbHaze{position:absolute;width:80%;height:45%;border-radius:50%;background:radial-gradient(closest-side,#ffffff38,#fff0);filter:blur(10px);animation:wbDrift 16s ease-in-out infinite alternate}.wbWater .wbHaze.wbOne{left:-15%;top:8%}.wbWater .wbHaze.wbTwo{right:-20%;top:40%;animation-duration:21s;animation-direction:alternate-reverse}@keyframes wbDrift{0%{transform:translate(-12%)}to{transform:translate(18%)}}.wbWaterValue{flex:1;display:flex;align-items:flex-end}.wbSea{position:relative;flex:1;min-height:0;border-radius:16px;overflow:hidden;--wb-sea-inset:clamp(8.88px,calc(4.76cqw * var(--wb-k,1)),12px)}.wbSeaArt{position:absolute;top:0;right:0;bottom:0;left:0;display:block;width:100%;height:100%;image-rendering:pixelated}.wbSeaFact{position:absolute;top:clamp(7px,calc(3.97cqw * var(--wb-k,1)),10px);inset-inline:var(--wb-sea-inset);color:#26221e;font:600 clamp(9.44px,calc(5.47cqw * var(--wb-k,1)),13.78px)/1.23 var(--font-tile)}.wbSeaValue{position:absolute;bottom:var(--wb-sea-inset);inset-inline-start:var(--wb-sea-inset);color:#fff;text-shadow:0 0 2px rgba(0,0,0,.6),0 1px 3px rgba(0,0,0,.5)}.wbSeaValue .wbUnitV{color:inherit}.wbVu{display:block;width:100%;height:100%;min-height:0;overflow:visible}.wbVuZone{fill:none;stroke-width:12.3;stroke-linecap:butt}.wbVuTick{stroke:var(--muted);stroke-width:.95;stroke-linecap:round}.wbVuTick.wbMajor{stroke:var(--text);stroke-width:1.9}.wbVisual svg text.wbVuLabel{fill:var(--muted);font-family:"Alfarn",var(--font-tile);font-size:18.9px;font-weight:600;letter-spacing:.08em;text-anchor:middle;dominant-baseline:central}.wbVuNeedle{transform-box:view-box;transform-origin:100px 130px;transform:rotate(var(--wb-angle));animation:wbSwing 1.4s cubic-bezier(.3,1.6,.5,1);transition:transform 1s cubic-bezier(.3,1.6,.5,1)}.wbVuNeedle line{stroke:#e0574d;stroke-width:2;stroke-linecap:round}@keyframes wbSwing{0%{transform:rotate(-48deg)}}.wbVuHousing{fill:var(--tile)}.wbVuValue{fill:var(--text);font-size:30.2px;font-weight:600;text-anchor:middle;dominant-baseline:central}@media (prefers-reduced-motion:reduce){.wbWater .wbHaze,.wbVuNeedle{animation:none}}.wbTapeRow{flex:1;min-height:0;display:flex;align-items:stretch;gap:var(--ha-space-2, 8px)}.wbTapeValue{flex:1;display:flex;flex-direction:column;justify-content:center;min-width:0}.wbTapeUnit{color:var(--muted);font:300 clamp(13px,7.1cqw,18px)/1.25 var(--font-tile)}.wbTape{flex:none;width:40%;height:100%}.wbTapeTick{stroke:var(--text);stroke-width:2;stroke-linecap:round}.wbTapeLabel{fill:var(--text);font-size:15px;dominant-baseline:central}.wbTapeEnd{fill:var(--muted);font-size:14px;font-weight:600;text-anchor:middle;dominant-baseline:central}.wbTapeMarker{stroke:#e0574d;stroke-width:4;stroke-linecap:round}.wbCompare{flex:1;min-height:0;display:grid;grid-template-columns:minmax(0,1fr) calc(50% - 28px * var(--wb-k));grid-template-rows:minmax(0,1fr);gap:var(--ha-space-4, 16px);align-items:stretch}.wbCompareText{display:flex;flex-direction:column;justify-content:flex-end;gap:var(--ha-space-1, 4px);min-width:0}.wbCompareNumber{font:500 calc(26.4cqw * var(--wb-k)) / 1 var(--font-tile);letter-spacing:-.02em;white-space:nowrap}.wbCompareWords{color:var(--muted);font:300 clamp(14px,calc(7.1cqw * var(--wb-k)),18px) / 1.25 var(--font-tile)}.wbCompareTemps{margin-top:var(--ha-space-2, 8px);font:400 clamp(12px,calc(5.6cqw * var(--wb-k)),14px) / 1.4 var(--font)}.wbTrend{position:relative;width:100%;height:100%;min-height:0}.wbTrendPlot{position:absolute;top:22px;right:0;bottom:24px;left:0}.wbTrendPlot svg{position:absolute;top:0;right:0;bottom:0;left:0;width:100%;height:100%;overflow:visible}.wbTrendLine{fill:none;stroke:var(--text);stroke-width:2;stroke-linejoin:round;stroke-linecap:round;opacity:.8}.wbTrendDot{position:absolute;width:7px;height:7px;margin:-3.5px 0 0 -3.5px;border-radius:50%;background:var(--card);box-shadow:0 0 0 2px var(--text)}.wbTrendDot.wbToday{width:11px;height:11px;margin:-5.5px 0 0 -5.5px;background:var(--primary);box-shadow:0 0 0 3px var(--card)}.wbAvgValue{position:absolute;transform:translate(-50%,calc(-100% - 8px));color:var(--muted);font:400 10px/1 var(--font-tile);white-space:nowrap}.wbAvgValue.wbToday{color:var(--text);font-size:12px;font-weight:600}.wbTrendAvg{position:absolute;right:0;transform:translateY(4px);color:var(--muted);font:400 10px/1 var(--font-tile)}.wbTrendDays{position:absolute;left:0;right:0;bottom:0;height:16px}.wbAvgDay{position:absolute;bottom:0;transform:translate(-50%);color:var(--muted);font:400 11px/16px var(--font-tile)}.wbAvgDay.wbToday{color:var(--text);font-weight:600}.wbAvgLine{stroke:var(--text);stroke-width:1;stroke-dasharray:3 4;opacity:.6}.wbCard.wbHc.wbAqOpen{padding:var(--inset);min-height:243px}.wbAqTiles{display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}@container wb-card (width < 280px){.wbAqTiles{grid-template-columns:1fr}}.wbAq .wbGraph{gap:var(--ha-space-3, 12px)}.wbScale{position:relative;height:4px;border-radius:9999px}.wbScale i{position:absolute;top:50%;box-sizing:content-box;width:10px;height:10px;border-radius:50%;background-color:var(--text);border:2px solid var(--wb-scale-edge);transform:translate(-50%,-50%)}.wbZoned{gap:var(--ha-space-4, 16px)}.wbZone{position:relative;flex:0 1 198px;min-height:0;height:auto;display:flex;align-items:center;justify-content:center;border-radius:16px;overflow:hidden}.wbCallouts{display:none;flex-direction:column;gap:var(--ha-space-1, 4px);margin-top:calc(var(--ha-space-2, 8px) * -1)}.wbCallout{display:flex;justify-content:space-between;gap:var(--ha-space-3, 12px);color:var(--muted);font:400 14px/20px var(--font)}.wbCallout>span:first-child{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.wbCallout>span:last-child{flex:none;color:var(--text);white-space:nowrap}.wbZone>.wbSunSky{flex:1;align-self:stretch;border-radius:0}.wbZone>.wbMoonBox{flex:none;height:150px}.wbBase .wbZone{align-items:flex-end;justify-content:flex-start}.wbZone>.wbTapeRow{align-self:stretch;height:100%}.wbItem[data-xl] .wbCallouts{display:flex}.wbUv .wbZone{display:block}.wbUvArt{position:absolute;top:0;right:0;bottom:0;left:0;width:100%;height:100%;display:block}.wbUvBig{position:absolute;right:0;bottom:0;display:flex;flex-direction:column;align-items:flex-end}.wbUvNum{font:500 64px/.9 var(--font-tile);letter-spacing:-.03em;color:var(--text);font-variant-numeric:tabular-nums}.wbUvWord{margin-top:var(--ha-space-2, 8px);font:400 14px/20px var(--font);color:var(--muted)}.wbAqSmile .wbZone{display:block}.wbAqFill{position:absolute;top:0;right:0;bottom:0;left:0;color:#fff}.wbAqFace{position:absolute;left:12px;top:12px;width:min(140px,calc(100% - 60px));height:auto;aspect-ratio:1;fill:none;stroke:currentColor;stroke-width:3.4;stroke-linecap:round;stroke-linejoin:round}.wbAqFace .wbAqEyes{stroke-width:5}.wbAqBig{position:absolute;right:14px;bottom:12px;display:flex;flex-direction:column;align-items:flex-end}.wbAqNum{font:500 56px/.9 var(--font-tile);letter-spacing:-.03em;font-variant-numeric:tabular-nums}.wbAqUnit{margin-top:var(--ha-space-1, 4px);font:500 14px/20px var(--font)}.wbPollenAir{position:absolute;top:0;right:0;bottom:62px;left:0;overflow:hidden;pointer-events:none}.wbFloat{position:absolute;left:-12%;animation:wbFloat linear infinite}.wbBob{display:block;animation:wbBob ease-in-out infinite alternate}@keyframes wbFloat{0%{left:-12%}to{left:106%}}@keyframes wbBob{0%{transform:translateY(-6px) rotate(-14deg)}to{transform:translateY(8px) rotate(16deg)}}.wbFloat svg{display:block}.wbSeed svg{width:calc(20px * var(--s));height:calc(28px * var(--s))}.wbGrain svg{width:calc(10px * var(--s));height:calc(10px * var(--s))}.wbStem svg{width:calc(9px * var(--s));height:calc(26px * var(--s))}.wbSeed{color:var(--text);opacity:.7}.wbGrain{color:#e9c46a;opacity:.85}.wbStem{color:#a3b18a;opacity:.75}#app.light .wbGrain{color:#c99a1e}#app.light .wbStem{color:#7d8c5f}@media (prefers-reduced-motion:reduce){.wbFloat,.wbBob{animation:none}.wbFloat{left:var(--x)}}.wbPush{display:block;transition:transform .35s cubic-bezier(.2,.8,.3,1)}.wbCallout.wbAdvice>span:first-child{color:var(--text)}.wbCard.wbSquare.wbGraphCard{height:100%;min-height:0}.wbGraphCard .wbHead .wbBack{margin:calc(var(--ha-space-1, 4px) * -1) calc(var(--ha-space-2, 8px) * -1) 0 auto}.wbGraphCard .wbRangeBtn{align-self:flex-start;display:inline-flex;align-items:center;gap:var(--ha-space-2, 8px);max-width:100%;height:32px;padding:0 var(--ha-space-2, 8px) 0 var(--ha-space-3, 12px);border:0;border-radius:12px;background:var(--tile);box-shadow:var(--hc-hair-all);color:var(--text);font:600 12px/16px var(--font-tile);cursor:pointer}.wb button.wbRangeBtn{border-radius:12px!important}.wbRangeBtn>span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.wbRangeBtn .wbIcon{flex:none;width:16px;height:16px;fill:currentColor}.wbRangeBtn[aria-expanded=true]{background:var(--bright);color:var(--on-bright)}.wbItem:has(.wbRangePick){position:relative;z-index:30}.wbRangePick{position:absolute;top:116px;left:18px;z-index:30;display:flex;flex-direction:column;gap:var(--ha-space-3, 12px);width:248px;box-sizing:border-box;padding:var(--ha-space-3, 12px);border-radius:24px;background:var(--card);box-shadow:var(--hc-hair-all),0 18px 40px #00000059}.wbRangePick.wbPickRight{left:auto;right:18px}.wbRangePresets{display:flex;flex-direction:column;gap:2px}.wb .wbRangePreset{height:32px;padding:0 var(--ha-space-3, 12px);border:0;border-radius:12px!important;background:transparent;color:var(--text);font:400 14px/20px var(--font);text-align:left;cursor:pointer}.wb .wbRangePreset:hover{background:var(--tile)}.wb .wbRangePreset[aria-pressed=true]{background:var(--bright);color:var(--on-bright);font-weight:600}.wbRangeDates{display:grid;grid-template-columns:1fr 1fr;gap:var(--ha-space-2, 8px);padding-top:var(--ha-space-3, 12px);box-shadow:inset 0 .4px 0 var(--line)}.wbRangeDates label{display:grid;gap:var(--ha-space-1, 4px);min-width:0;color:var(--muted);font:400 12px/16px var(--font)}.wbRangeDates input{width:100%;min-width:0;height:32px;box-sizing:border-box;padding:0 var(--ha-space-2, 8px);border:0;border-radius:12px;background:var(--tile);box-shadow:var(--hc-hair-all);color:var(--text);font:400 12px/16px var(--font);color-scheme:inherit}.wb .wbRangeApply{height:32px;padding:0 var(--ha-space-4, 16px);border:0;border-radius:999px!important;background:var(--bright);color:var(--on-bright);font:600 12px/16px var(--font-tile);cursor:pointer}.wbGraphCard .wbGraph{flex:1;height:auto;min-height:0}.wb.wbPopup{position:fixed;top:0;right:0;bottom:0;left:0;z-index:180;display:grid;place-items:center;padding:var(--ha-space-4, 16px);background:#00000073;overscroll-behavior:contain;container-type:normal}.wb.wbPopup[hidden]{display:none}.wbPopupBox{position:relative;width:520px;max-width:100%}.wbPopup .wbCard.wbSquare.wbGraphCard{height:auto;aspect-ratio:auto;box-shadow:var(--hc-hair-all)}.wbPopup .wbGraphCard .wbGraph{flex:none;height:auto}@media (max-width:620px){.wb.wbPopup{place-items:end stretch;padding:0}.wbPopupBox{width:100%}.wbPopup .wbCard.wbSquare.wbGraphCard{border-radius:28px 28px 0 0}}`, L0 = '#app .mvPv{position:relative;transform:perspective(var(--pv-persp)) rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg)) scale(var(--sc,1));transition:transform var(--pv-ret) var(--pv-ease)}#app .mvPv.mvMoving{transition:transform 70ms linear}#app .mvPv:after{content:"";position:absolute;top:0;right:0;bottom:0;left:0;border-radius:inherit;pointer-events:none;opacity:0;mix-blend-mode:soft-light;background:radial-gradient(circle at var(--mx,50%) var(--my,50%),rgba(255,255,255,var(--pv-shine)),transparent var(--pv-size));transition:opacity var(--pv-ret) ease}#app .mvPv.mvLit:after{opacity:1}#app .tfBar{--mv-c:var(--light-soft,var(--primary));transform-origin:center;transition:box-shadow var(--ab-out) var(--ab-ease),transform var(--ab-out) var(--ab-ease)}#app .tfBar.mvHover{box-shadow:0 0 var(--ab-blur) var(--ab-spread) color-mix(in srgb,var(--mv-c) var(--ab-str),transparent);transition-duration:var(--ab-in)}#app .tfBar.mvHold{box-shadow:0 0 var(--ab-blur2) var(--ab-spread2) color-mix(in srgb,var(--mv-c) var(--ab-str2),transparent);transform:var(--ab-grow);transition-duration:var(--ab-in)}#app :is(button.tfIcon,.tfBack,.tfEditChip,.tfTrayBtn,[data-wb=graph-close])>:is(svg,ha-icon,ha-state-icon,span){transition:scale var(--ih-dur) var(--ih-ease)}@media (hover:hover){#app :is(button.tfIcon,.tfBack,.tfEditChip,.tfTrayBtn,[data-wb=graph-close]):hover>:is(svg,ha-icon,ha-state-icon,span){scale:var(--ih-s)}#app :is(button.tfIcon,.tfBack,.tfEditChip,.tfTrayBtn,[data-wb=graph-close]):hover:before{opacity:1}}:where(#app button.tfIcon,#app .tfBack,#app .tfEditChip,#app .tfTrayBtn,#app [data-wb=graph-close]){position:relative}#app :is(button.tfIcon,.tfBack,.tfEditChip,.tfTrayBtn,[data-wb=graph-close]):before{content:"";position:absolute;top:0;right:0;bottom:0;left:0;border-radius:inherit;pointer-events:none;background:color-mix(in srgb,currentColor var(--ih-tint),transparent);opacity:0;transition:opacity var(--ih-dur) var(--ih-ease)}#app :is(button.tfIcon,.tfBack,.tfEditChip,.tfTrayBtn,[data-wb=graph-close]):active>:is(svg,ha-icon,ha-state-icon,span){scale:var(--ih-p)}#app .mvSegInd{position:absolute;z-index:0;pointer-events:none}#app .mvSegMoving>button{position:relative;z-index:1;background-color:transparent!important;box-shadow:none!important;transition:none!important}#app .tfMoreBackdrop{-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px)}#app .toast.tfToast{min-height:58px;box-sizing:border-box;padding:var(--ha-space-2, 8px) var(--ha-space-4, 16px) var(--ha-space-2, 8px) var(--ha-space-2, 8px);gap:var(--ha-space-4, 16px);border-radius:29px;font-size:18px;line-height:1.2}#app .toast .mvTick{display:grid;place-items:center;flex:none;width:40px;height:40px;border-radius:var(--r-inner);background:var(--mv-ok);color:#fff}#app .toast .mvTick svg{width:26px;height:26px;fill:none;stroke:currentColor;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}#app .toast .mvToastText{font-weight:600}#app .toast .toastAction{font-size:16px;margin-left:2px}#app .mvGrid{stroke:var(--divider,rgba(127,127,127,.25));stroke-width:1;vector-effect:non-scaling-stroke}#app{--ol-l:68%;--mv-ok:#4cc38a}#app.light{--ol-l:48%;--mv-ok:#1f7a4d}#app .tfAreaPanel:has(>.mvEdge){isolation:isolate;position:relative}#app .tfRoomTile.tfBoardItem:has(>.mvEdge){isolation:isolate}#app .mvEdge,#app .mvEdgeFill{position:absolute;top:0;right:0;bottom:0;left:0;border-radius:inherit;pointer-events:none;transition:opacity var(--ol-in) ease-out}#app .mvEdgeFill{z-index:-1;background:hsl(var(--ol-h) 97% var(--ol-l));mix-blend-mode:soft-light;opacity:clamp(0,calc(var(--ol-fill) * (var(--edge-proximity,0) - var(--ol-csens)) / (100 - var(--ol-csens))),var(--ol-fill));-webkit-mask-image:conic-gradient(from var(--cursor-angle,45deg) at center,transparent 5%,black 15%,black 85%,transparent 95%);mask-image:conic-gradient(from var(--cursor-angle,45deg) at center,transparent 5%,black 15%,black 85%,transparent 95%)}#app .mvEdge{z-index:5}#app .mvEdge:before{content:"";position:absolute;top:0;right:0;bottom:0;left:0;border-radius:inherit;box-shadow:inset 0 0 0 .8px hsl(var(--ol-h) 97% var(--ol-l));opacity:clamp(0,calc(var(--ol-border) * (var(--edge-proximity,0) - var(--ol-csens)) / (100 - var(--ol-csens))),var(--ol-border));-webkit-mask-image:conic-gradient(from var(--cursor-angle,45deg) at center,black calc(var(--ol-cone) * 1%),transparent calc((var(--ol-cone) + 15) * 1%),transparent calc((100 - var(--ol-cone) - 15) * 1%),black calc((100 - var(--ol-cone)) * 1%));mask-image:conic-gradient(from var(--cursor-angle,45deg) at center,black calc(var(--ol-cone) * 1%),transparent calc((var(--ol-cone) + 15) * 1%),transparent calc((100 - var(--ol-cone) - 15) * 1%),black calc((100 - var(--ol-cone)) * 1%))}#app .mvEdge>i{position:absolute;top:-19.2px;right:-19.2px;bottom:-19.2px;left:-19.2px;border-radius:inherit;mix-blend-mode:plus-lighter;opacity:clamp(0,calc(var(--ol-glow) * (var(--edge-proximity,0) - var(--ol-esens)) / (100 - var(--ol-esens))),var(--ol-glow));-webkit-mask-image:conic-gradient(from var(--cursor-angle,45deg) at center,black 2.5%,transparent 10%,transparent 90%,black 97.5%);mask-image:conic-gradient(from var(--cursor-angle,45deg) at center,black 2.5%,transparent 10%,transparent 90%,black 97.5%)}#app .mvEdge>i:before{content:"";position:absolute;top:19.2px;right:19.2px;bottom:19.2px;left:19.2px;border-radius:inherit;--s:var(--ol-size);box-shadow:inset 0 0 0 .8px hsl(var(--ol-h) 97% var(--ol-l) / 60%),inset 0 0 calc(2.4px*var(--s)) 0 hsl(var(--ol-h) 97% var(--ol-l) / 40%),inset 0 0 calc(6.4px*var(--s)) 0 hsl(var(--ol-h) 97% var(--ol-l) / 30%),inset 0 0 calc(12.8px*var(--s)) 0 hsl(var(--ol-h) 97% var(--ol-l) / 20%),0 0 calc(2.4px*var(--s)) 0 hsl(var(--ol-h) 97% var(--ol-l) / 40%),0 0 calc(6.4px*var(--s)) 0 hsl(var(--ol-h) 97% var(--ol-l) / 30%),0 0 calc(12.8px*var(--s)) 0 hsl(var(--ol-h) 97% var(--ol-l) / 20%),0 0 calc(22.4px*var(--s)) calc(1.6px*var(--s)) hsl(var(--ol-h) 97% var(--ol-l) / 10%)}#app :not(.mvLitEdge)>:is(.mvEdge,.mvEdgeFill){opacity:0;transition:opacity var(--ol-out) ease-out}@media (prefers-reduced-motion:reduce){#app .mvPv{transform:none!important}#app .mvPv:after{display:none}#app .tfBar.mvHold{transform:none}#app :is(button.tfIcon,.tfBack,.tfEditChip,.tfTrayBtn,[data-wb=graph-close])>*{scale:none!important}}#app .tfBoardItem.mvDrag{scale:none}#app.tfEditing.tfBoardReady .tfBoardItem:not(.tfDragging){transition:left .42s cubic-bezier(.34,1.46,.64,1),top .42s cubic-bezier(.34,1.46,.64,1),height .42s cubic-bezier(.34,1.46,.64,1)}', T0 = `<main id="app"><div class="shell">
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
`, eh = "homecore-theme", D0 = {
  home: '<path d="M3 10.5L12 3L21 10.5V21H3V10.5Z"/>',
  settings: '<path d="M21 4H14"/><path d="M10 4H3"/><path d="M21 12H12"/><path d="M8 12H3"/><path d="M21 20H16"/><path d="M12 20H3"/><path d="M14 2V6"/><path d="M8 10V14"/><path d="M16 18V22"/>',
  fullscreen: '<path d="M8 3H5C3.9 3 3 3.9 3 5V8"/><path d="M21 8V5C21 3.9 20.1 3 19 3H16"/><path d="M3 16V19C3 20.1 3.9 21 5 21H8"/><path d="M16 21H19C20.1 21 21 20.1 21 19V16"/>',
  back: '<path d="M15 18L9 12L15 6"/>'
}, E0 = (r) => '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">' + (D0[r] || "") + "</svg>", ah = {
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
function B0(r, { setLight: n, fullscreenSupported: i, toggleFullscreen: l }) {
  const u = (U) => r.getElementById(U), b = u("app");
  r.querySelectorAll("[data-icon]").forEach((U) => {
    U.innerHTML = E0(U.dataset.icon);
  });
  const m = { home: u("homeView"), settings: u("settingsView") }, y = u("homeNav"), T = u("settingsNav");
  function E(U) {
    Object.entries(m).forEach(([K, j]) => j.classList.toggle("active", K === U)), y.classList.toggle("active", U === "home"), T.classList.toggle("active", U === "settings");
  }
  y.addEventListener("click", () => E("home")), T.addEventListener("click", () => E("settings")), u("settingsBack").addEventListener("click", () => E("home"));
  function _(U) {
    const K = U === "light";
    r.querySelectorAll(".themeBtn").forEach((j) => j.classList.toggle("active", j.dataset.theme === U)), b.classList.toggle("light", K), n(K);
  }
  _(ah.get(eh) === "light" ? "light" : "dark"), r.querySelectorAll(".themeBtn").forEach((U) => U.addEventListener("click", () => {
    _(U.dataset.theme), ah.set(eh, U.dataset.theme);
  }));
  const D = u("tvNav");
  i || (D.hidden = !0), D.addEventListener("click", () => l());
  let W;
  function k(U) {
    const K = u("toast");
    K && (K.textContent = U, K.classList.add("show"), clearTimeout(W), W = setTimeout(() => K.classList.remove("show"), 2600));
  }
  return { showView: E, toast: k };
}
const P0 = /* @__PURE__ */ new Set(["roaming", "test_area"]), R0 = {
  living_room: { climate: !0, cover: ["Curtains", "curtain", 62], temperature: 20.5, humidity: 44, motion: "Living room motion", plant: ["Monstera", 32, 4200, 21.4, 580] },
  kitchen: { temperature: 21.2, humidity: 48, door: "Back door", plant: ["Basil", 55, 900, 22.1, 910] },
  balcony: { solar: !0, door: "Balcony door", doorOpen: !0, valve: "Watering", valvePos: ["Garden valve", 40], plant: ["Tomatoes", 61, 18500, 14.2, 1240] },
  bedroom: { cover: ["Roller blind", "shade", 0], humidifier: !0, temperature: 18.9, humidity: 38, window: "Bedroom window", fan: ["Ceiling fan", 60] },
  office: { cover: ["Blinds", "blind", 60, 45], vacuum: !0, temperature: 21.8, humidity: 41, plant: ["Pothos", 47, 2600, 21.6, 640] },
  bathroom: { temperature: 22.4, humidity: 62, fan: ["Extractor fan"], waterHeater: !0, valvePos: ["Water valve", null] }
}, Sn = { moisture: [40, 70], light: [1500, 6e4], temperature: [10, 32], fertility: [350, 2e3] }, Ne = "made_up_", So = (r) => {
  var n;
  return (n = String(r).split(".")[1]) == null ? void 0 : n.startsWith(Ne);
}, yn = (r) => r.toLowerCase().replace(/[^a-z0-9]+/g, "_");
function pd(r) {
  const n = r.getHours() + r.getMinutes() / 60, i = Math.max(0, Math.sin((n - 7) / 13 * Math.PI));
  return 2.4 * i * i;
}
function H0(r) {
  const n = new Date(r.getFullYear(), r.getMonth(), r.getDate());
  let i = 0;
  for (let l = +n; l < +r; l += 10 * 60 * 1e3) i += pd(new Date(l)) / 6;
  return i;
}
function oh(r = /* @__PURE__ */ new Date()) {
  const n = [];
  for (let i = 0; i <= 96; i++) {
    const l = +r - (96 - i) * 15 * 60 * 1e3;
    n.push([l, pd(new Date(l))]);
  }
  return n;
}
function O0({ onChange: r }) {
  const n = {}, i = {}, l = (j, O, et, ot) => {
    n[j] = { entity_id: j, state: et, attributes: ot, last_changed: new Date(Date.now() - 18e6).toISOString() }, i[j] = O;
  }, u = (j, O, et) => {
    const ot = n[j], ft = O ?? ot.state;
    n[j] = { ...ot, state: ft, attributes: { ...ot.attributes, ...et }, last_changed: ft === ot.state ? ot.last_changed : (/* @__PURE__ */ new Date()).toISOString() };
  }, b = (j, O, et, ot) => l("binary_sensor." + Ne + (j ? j + "_" : "") + yn(O), j, ot ? "on" : "off", { friendly_name: O, device_class: et });
  Object.entries(R0).forEach(([j, O]) => {
    if (O.temperature != null && l("sensor." + Ne + j + "_temperature", j, String(O.temperature), { friendly_name: "Temperature", device_class: "temperature", state_class: "measurement", unit_of_measurement: "°C" }), O.humidity != null && l("sensor." + Ne + j + "_humidity", j, String(O.humidity), { friendly_name: "Humidity", device_class: "humidity", state_class: "measurement", unit_of_measurement: "%" }), O.vacuum && l("vacuum." + Ne + "robot", j, "docked", { friendly_name: "Robot vacuum", battery_level: 100, fan_speed: "standard", rooms: [] }), O.climate && l("climate." + Ne + j, j, "heat", {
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
      l("fan." + Ne + j + "_" + yn(et), j, "on", ot != null ? { friendly_name: et, percentage: ot, percentage_step: 10, oscillating: !0, direction: "forward", supported_features: 55 } : { friendly_name: et, supported_features: 48 });
    }
    if (O.waterHeater && l("water_heater." + Ne + j, j, "eco", { friendly_name: "Water heater", current_temperature: 55, temperature: 60, min_temp: 40, max_temp: 75, target_temp_step: 1, operation_mode: "eco", operation_list: ["off", "eco", "electric", "gas"], away_mode: "off" }), O.valvePos) {
      const [et, ot] = O.valvePos;
      l("valve." + Ne + j + "_" + yn(et), j, ot == null || ot ? "open" : "closed", { friendly_name: et, device_class: "water", supported_features: 3 | (ot == null ? 0 : 12), ...ot == null ? {} : { current_position: ot } });
    }
    if (O.garage && l("cover." + Ne + j + "_" + yn(O.garage), j, "closed", { friendly_name: O.garage, device_class: "garage", supported_features: 3 }), O.cover) {
      const [et, ot, ft, tt] = O.cover;
      l("cover." + Ne + j + "_" + yn(et), j, ft ? "open" : "closed", { friendly_name: et, device_class: ot, current_position: ft, ...tt != null ? { current_tilt_position: tt } : {} });
    }
    if (O.humidifier && l("humidifier." + Ne + j, j, "on", { friendly_name: "Humidifier", device_class: "humidifier", humidity: 45, current_humidity: O.humidity, action: "humidifying", mode: "normal", available_modes: ["normal", "eco", "sleep", "boost"], min_humidity: 30, max_humidity: 70 }), O.solar && (l("sensor." + Ne + j + "_solar_power", j, "0", { friendly_name: "Solar now", device_class: "power", state_class: "measurement", unit_of_measurement: "kW" }), l("sensor." + Ne + j + "_solar_today", j, "0", { friendly_name: "Solar today", device_class: "energy", state_class: "total_increasing", unit_of_measurement: "kWh" })), O.valve && l("valve." + Ne + j + "_" + yn(O.valve), j, "closed", { friendly_name: O.valve, device_class: "water" }), O.door && b(j, O.door, "door", O.doorOpen), O.window && b(j, O.window, "window", !1), O.motion && b(j, O.motion, "motion", !1), O.plant) {
      const [et, ot, ft, tt, q] = O.plant, z = Ne + yn(et), nt = (Dt, dt, $, Wt, Z) => l("sensor." + z + "_" + Dt, j, String($), { friendly_name: dt, device_class: Z, state_class: "measurement", unit_of_measurement: Wt, plant_low: $ < Sn[Dt][0], plant_high: $ > Sn[Dt][1], icon: { moisture: "mdi:water", light: "mdi:white-balance-sunny", temperature: "mdi:thermometer", fertility: "mdi:emoticon-poop" }[Dt] });
      nt("moisture", "Moisture", ot, "%", "moisture"), nt("light", "Light", ft, "lx", "illuminance"), nt("temperature", "Temperature", tt, "°C", "temperature"), nt("fertility", "Fertility", q, "µS/cm", "conductivity");
      const bt = Object.entries({ moisture: ot, light: ft, temperature: tt, fertility: q }).filter(([Dt, dt]) => dt < Sn[Dt][0] || dt > Sn[Dt][1]).map(([Dt, dt]) => Dt + (dt < Sn[Dt][0] ? " low" : " high"));
      l("plant." + z, j, bt.length ? "problem" : "ok", { friendly_name: et, moisture: ot, brightness: ft, temperature: tt, conductivity: q, problem: bt.join(", ") || "none" });
    }
  }), l("alarm_control_panel." + Ne + "house", null, "disarmed", { friendly_name: "Alarm", supported_features: 39, code_format: "number", code_arm_required: !1, changed_by: "Matt" }), b(null, "Front door", "door", !1), b(null, "Smoke alarm", "smoke", !1), l("sensor." + Ne + "doorbell", null, "", { friendly_name: "Doorbell", device_class: "timestamp", rang: Date.now() - 47 * 60 * 1e3 });
  const m = {}, y = {};
  let T = null;
  function E() {
    const j = /* @__PURE__ */ new Date();
    Object.keys(n).forEach((O) => {
      O.endsWith("_solar_power") && (n[O] = { ...n[O], state: pd(j).toFixed(2) }), O.endsWith("_solar_today") && (n[O] = { ...n[O], state: H0(j).toFixed(1) });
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
    }), Object.entries(y).forEach(([tt, q]) => {
      const z = n[tt].attributes.current_tilt_position, nt = z < q ? Math.min(q, z + 25) : Math.max(q, z - 25);
      nt === q && delete y[tt], et(tt, null, { current_tilt_position: nt });
    }), Object.keys(n).filter((tt) => tt.startsWith("climate.")).forEach((tt) => {
      const q = n[tt], z = q.attributes, nt = z.current_temperature, bt = (q.state === "heat" || q.state === "auto") && nt < z.temperature - 0.05, Dt = (q.state === "cool" || q.state === "auto") && nt > z.temperature + 0.05, dt = q.state === "off" ? "off" : bt ? "heating" : Dt ? "cooling" : "idle", $ = O ? Math.round((nt + (bt ? 0.1 : Dt ? -0.1 : 0)) * 10) / 10 : nt;
      ($ !== nt || dt !== z.hvac_action) && et(tt, null, { current_temperature: $, hvac_action: dt });
    }), Object.keys(n).filter((tt) => tt.startsWith("humidifier.")).forEach((tt) => {
      const q = n[tt], z = q.attributes, nt = z.current_humidity, bt = q.state === "on" && nt < z.humidity, Dt = bt && O ? nt + 1 : nt, dt = q.state !== "on" ? "off" : bt ? "humidifying" : "idle";
      if (Dt !== nt || dt !== z.action) {
        et(tt, null, { current_humidity: Dt, action: dt });
        const $ = "sensor." + Ne + i[tt] + "_humidity";
        n[$] && et($, String(Dt));
      }
    });
    const ot = n["vacuum." + Ne + "robot"], ft = ot.attributes;
    ot.state === "cleaning" && O && et(ot.entity_id, null, { battery_level: Math.max(5, ft.battery_level - 1) }), ot.state === "returning" && et(ot.entity_id, "docked", {}), ot.state === "docked" && ft.battery_level < 100 && et(ot.entity_id, null, { battery_level: Math.min(100, ft.battery_level + 2) }), T && Date.now() - T.at > 5e3 && (et("alarm_control_panel." + Ne + "house", "armed_" + T.mode, {}), T = null), j && r();
  }
  const W = setInterval(D, 1e3), k = setInterval(() => {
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
      O === "stop_cover" && (delete m[ot], delete y[ot], q(tt.current_position === 0 ? "closed" : "open")), z != null && tt.current_position == null ? q(z > 0 ? "open" : "closed") : z != null && z !== tt.current_position && (m[ot] = z, q(z > tt.current_position ? "opening" : "closing"));
      const nt = O === "open_cover_tilt" ? 100 : O === "close_cover_tilt" ? 0 : O === "set_cover_tilt_position" ? et.tilt_position : null;
      O === "stop_cover_tilt" && delete y[ot], nt != null && tt.current_tilt_position != null && nt !== tt.current_tilt_position && (y[ot] = nt);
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
      var Mt;
      const ht = ft[st];
      return ht && (ht.area_id || ht.device_id && ((Mt = tt[ht.device_id]) == null ? void 0 : Mt.area_id)) || null;
    }, z = (st) => {
      const ht = ft[st];
      return ot[st] && ot[st].state !== "unavailable" && !(ht != null && ht.hidden) && !(ht != null && ht.entity_category);
    }, nt = {};
    Object.keys(ot).forEach((st) => {
      const ht = q(st);
      ht && z(st) && (nt[ht] || (nt[ht] = [])).push(st);
    });
    const bt = {};
    Object.keys(ot).forEach((st) => {
      var Ct;
      const ht = q(st), Mt = ft[st];
      ht && st.startsWith("sensor.") && ot[st].state === "unavailable" && ((Ct = ot[st].attributes) == null ? void 0 : Ct.device_class) === "temperature" && !(Mt != null && Mt.hidden) && !(Mt != null && Mt.entity_category) && (bt[ht] || (bt[ht] = [])).push(st);
    });
    const Dt = { ...ot, ...et }, dt = (st) => {
      var ht, Mt;
      return (Mt = (ht = Dt[st]) == null ? void 0 : ht.attributes) == null ? void 0 : Mt.device_class;
    }, $ = ["door", "window", "garage_door", "opening", "motion", "occupancy", "smoke", "gas"], Wt = Object.keys(ot).filter((st) => st.startsWith("vacuum.") && z(st)), Z = Object.values((j == null ? void 0 : j.areas) || {}).filter((st) => !P0.has(st.area_id)).map((st) => {
      const ht = st.area_id, Mt = nt[ht] || [], Ct = (Vt) => Mt.filter((Me) => Me.startsWith(Vt + ".")), Yt = (Vt) => Ct("sensor").filter((Me) => dt(Me) === Vt), ae = (Vt) => Object.keys(et).filter((Me) => i[Me] === ht && Vt(Me)), _e = (Vt, Me) => Vt.length ? Vt : ae(Me), ut = Yt("temperature").length ? Yt("temperature") : (bt[ht] || []).length ? bt[ht] : ae((Vt) => Vt.endsWith(ht + "_temperature")), qr = _e(Yt("humidity"), (Vt) => Vt.endsWith(ht + "_humidity")), Vr = Yt("power").filter((Vt) => /^(W|kW)$/.test(Dt[Vt].attributes.unit_of_measurement || "")), $a = Ct("binary_sensor").filter((Vt) => dt(Vt) === "moisture"), ba = _e(Ct("plant"), (Vt) => Vt.startsWith("plant.")).map((Vt) => ({ id: Vt, readings: ae((Me) => Me.startsWith("sensor." + Vt.split(".")[1] + "_")) })), Ua = [...Ct("binary_sensor").filter((Vt) => $.includes(dt(Vt))), ...ae((Vt) => Vt.startsWith("binary_sensor."))];
      return {
        id: ht,
        name: st.name,
        icon: st.icon,
        floor: st.floor_id || null,
        readings: [...ut.slice(0, 1), ...qr.slice(0, 1), ...$a],
        power: Vr.length ? Vr.reduce((Vt, Me) => Vt + Number(Dt[Me].state) * (Dt[Me].attributes.unit_of_measurement === "kW" ? 1e3 : 1), 0) : null,
        plugs: Ct("switch"),
        lights: Ct("light"),
        actions: [
          ...Ct("light"),
          ..._e(Ct("climate"), (Vt) => Vt.startsWith("climate.")),
          ..._e(Ct("cover"), (Vt) => Vt.startsWith("cover.")),
          ..._e(Ct("humidifier"), (Vt) => Vt.startsWith("humidifier.")),
          ..._e(Ct("valve"), (Vt) => Vt.startsWith("valve.")),
          ...Ct("media_player"),
          ...Ct("vacuum"),
          ...Wt.length ? [] : ae((Vt) => Vt.startsWith("vacuum.")),
          ...Ct("fan"),
          ...ae((Vt) => Vt.startsWith("fan.")),
          ...Ct("water_heater"),
          ...ae((Vt) => Vt.startsWith("water_heater."))
        ],
        solar: ae((Vt) => Vt.includes("_solar_")),
        plants: ba,
        openings: Ua,
        alerts: [...$a, ...Ua].filter((Vt) => {
          var Me;
          return ((Me = Dt[Vt]) == null ? void 0 : Me.state) === "on";
        })
      };
    }).filter((st) => st.readings.length || st.plugs.length || st.actions.length || st.solar.length || st.plants.length), it = Object.keys(ot).find((st) => /^sensor\..*(p1_meter_power|grid_power)$/.test(st) && ot[st].state !== "unavailable") || null, ct = (st) => Object.keys(ot).filter((ht) => ht.startsWith(st + ".") && z(ht)), xt = ct("alarm_control_panel"), N = Wt.length ? Wt : O ? ["vacuum." + Ne + "robot"] : [];
    return {
      states: Dt,
      rooms: Z,
      grid: it,
      // any device's room, hidden ones too (Maintenance's batteries are mostly diagnostic)
      areaOf: (st) => et[st] ? i[st] : q(st),
      vacuums: N,
      homeVacuums: N.filter((st) => !Z.some((ht) => ht.actions.includes(st))),
      security: {
        alarms: xt.length ? xt : O ? ["alarm_control_panel." + Ne + "house"] : [],
        locks: ct("lock"),
        openings: [...Object.keys(et).filter((st) => st.startsWith("binary_sensor.")), ...O ? ["sensor." + Ne + "doorbell"] : []]
      }
    };
  }
  return { model: K, call: U, stop() {
    clearInterval(W), clearInterval(k);
  } };
}
const rh = (r) => +r.toFixed(2), nh = (r) => r * Math.PI / 180, Qi = (r, n, i, l) => [rh(r + i * Math.cos(nh(l))), rh(n + i * Math.sin(nh(l)))], oi = (r, n, i, l, u) => {
  const [b, m] = Qi(r, n, i, l), [y, T] = Qi(r, n, i, u);
  return `M${b} ${m}A${i} ${i} 0 ${u - l > 180 ? 1 : 0} 1 ${y} ${T}`;
}, la = (r, n, i, l, u, b = "") => `<rect x="${r}" y="${n}" width="${i}" height="${l}" rx="${u}"${b}/>`, Ga = (r, n, i, l = "") => `<circle cx="${r}" cy="${n}" r="${i}"${l}/>`, Ra = (r, n = "") => `<path d="${r}"${n}/>`, el = (r, n = 2.5) => Ra(r, ` fill="none" stroke="currentColor" stroke-width="${n}" stroke-linecap="round" stroke-linejoin="round"`), xn = (r, n = 1.5) => Ra(r, ` stroke="currentColor" stroke-width="${n}" stroke-linejoin="round"`), Mn = (r) => r.replace(/\/>$/, ' fill="#000" stroke="none"/>'), N0 = (r, n, i, l = 0) => Array.from({ length: r }, (u, b) => {
  const m = l + 360 / r * b, [y, T] = Qi(12, 12, n, m), [E, _] = Qi(12, 12, i, m);
  return el(`M${y} ${T}L${E} ${_}`, 2.2);
}).join(""), I0 = "M12 10.4C10.2 8.6 9.7 5 11.6 3.3C13.6 1.6 17.4 2.6 17.3 5.6C17.2 7.6 15.2 9.6 13.6 10.6Z", F0 = [
  {
    id: "light",
    name: "Light",
    use: "lights, lamps",
    colour: "#ffc107",
    s: Ra("M8.6 15.6A7 7 0 1 1 15.4 15.6V16.6Q15.4 17.6 14.4 17.6H9.6Q8.6 17.6 8.6 16.6Z") + la(9.4, 19.2, 5.2, 2.6, 1.3),
    c: Ra(oi(12, 9.6, 3.6, 180, 270))
  },
  {
    id: "plug",
    name: "Plug",
    use: "switches, sockets",
    colour: "#ffc107",
    s: la(3, 3, 18, 18, 6),
    c: Mn(la(8.2, 8.8, 2.2, 6.4, 1.1)) + Mn(la(13.6, 8.8, 2.2, 6.4, 1.1))
  },
  {
    id: "thermostat",
    name: "Thermostat",
    use: "climate, heating",
    colour: "#ff5722",
    s: Ga(12, 12, 9.6),
    c: Ra(oi(12, 12, 6.2, 135, 405)) + Ra(`M12 12L${Qi(12, 12, 3.4, 300).join(" ")}`)
  },
  {
    id: "temperature",
    name: "Temperature",
    use: "temperature sensors",
    colour: "#ff5722",
    s: la(9.2, 2.4, 5.6, 14, 2.8) + Ga(12, 17.4, 4.4),
    c: Ra("M12 6.4V14")
  },
  {
    id: "humidity",
    name: "Humidity",
    use: "humidity, leaks, water",
    colour: "#2196f3",
    s: xn("M12 3.1C12 3.1 5.2 10.2 5.2 15A6.8 6.8 0 0 0 18.8 15C18.8 10.2 12 3.1 12 3.1Z", 1.2),
    c: Ra(oi(12, 15, 3.6, 90, 180))
  },
  {
    id: "fan",
    name: "Fan",
    use: "fans, ventilation",
    colour: "#03a9f4",
    s: [0, 120, 240].map((r) => Ra(I0, ` transform="rotate(${r} 12 12)"`)).join("") + Ga(12, 12, 2.6),
    c: Ga(12, 12, 3.6)
  },
  {
    id: "blinds",
    name: "Blinds",
    use: "covers, shades, shutters",
    colour: "#9c27b0",
    s: la(2.5, 2.5, 19, 3, 1.5) + [7, 11, 15, 19].map((r) => la(4, r, 16, 2.5, 1.25)).join(""),
    c: ""
  },
  {
    id: "lock",
    name: "Lock",
    use: "locks",
    colour: "#4caf50",
    s: el("M7.6 10.4V7.6A4.4 4.4 0 0 1 16.4 7.6V10.4") + la(4, 10, 16, 11.6, 4.2),
    c: Mn(Ga(12, 14.9, 1.7)) + Ra("M12 15.2V17.9", ' stroke-width="1.9"')
  },
  {
    id: "door",
    name: "Door",
    use: "doors, openings",
    colour: "#ff9800",
    s: la(5, 2.4, 14, 19.2, 3.6),
    c: Mn(Ga(15.2, 12.4, 1.5))
  },
  {
    id: "window",
    name: "Window",
    use: "windows, openings",
    colour: "#ff9800",
    s: la(3, 3, 18, 18, 4.4),
    c: Ra("M12 3V21M3 12H21")
  },
  {
    id: "motion",
    name: "Motion",
    use: "motion, occupancy",
    colour: "#03a9f4",
    s: xn("M7.6 21.2V18.6A4.4 4.4 0 0 1 16.4 18.6V21.2Z", 1.2) + el(oi(12, 18.6, 8, 230, 310), 2.4) + el(oi(12, 18.6, 12.4, 240, 300), 2.4),
    c: ""
  },
  {
    id: "person",
    name: "Person",
    use: "people, presence",
    colour: "#03a9f4",
    s: Ga(12, 7.2, 4.2) + xn("M4.6 20.6A7.4 6.6 0 0 1 19.4 20.6V20.8H4.6Z", 1.4),
    c: ""
  },
  {
    id: "camera",
    name: "Camera",
    use: "cameras, doorbells",
    colour: "#607d8b",
    s: la(2.6, 5.4, 13.4, 8.6, 3.4) + xn("M17.8 8.2L21.4 6.4V13L17.8 11.2Z", 1.4) + la(7.2, 14.6, 2.4, 4.2, 1.2) + la(3.4, 18.6, 10, 2.6, 1.3),
    c: Mn(Ga(6.8, 9.7, 1.4))
  },
  {
    id: "speaker",
    name: "Speaker",
    use: "media players, music",
    colour: "#2196f3",
    s: la(5, 2.4, 14, 19.2, 4.2),
    c: Ga(12, 14.6, 3.6) + Mn(Ga(12, 7.4, 1.5))
  },
  {
    id: "tv",
    name: "TV",
    use: "TVs, displays",
    colour: "#2196f3",
    s: la(2.4, 3.6, 19.2, 13.4, 3.4) + la(7.6, 18.8, 8.8, 2.6, 1.3),
    c: Ra(oi(18.2, 7.2, 2.4, 270, 360))
  },
  {
    id: "vacuum",
    name: "Vacuum",
    use: "robot vacuums",
    colour: "#4caf50",
    s: Ga(12, 12, 9.6),
    c: Ra("M5.6 8.6H18.4") + Ga(12, 14.4, 2.4)
  },
  {
    id: "energy",
    name: "Energy",
    use: "power, energy",
    colour: "#ffc107",
    s: xn("M13.8 2.8L5.6 13.4H11.2L10.2 21.2L18.4 10.6H12.8Z", 1.6),
    c: ""
  },
  {
    id: "sun",
    name: "Sun",
    use: "brightness, solar, weather",
    colour: "#ffc107",
    s: Ga(12, 12, 4.4) + N0(8, 7.4, 9.6),
    c: ""
  },
  {
    id: "alarm",
    name: "Alarm",
    use: "security, alarm panels",
    colour: "#607d8b",
    s: xn("M12 2.8L19.4 5.6V11C19.4 15.8 16.2 19.6 12 21.2C7.8 19.6 4.6 15.8 4.6 11V5.6Z", 1.4),
    c: Ra("M8.6 11.8L11 14.2L15.4 9.6")
  },
  {
    id: "home",
    name: "Home",
    use: "home, areas",
    colour: "#03a9f4",
    s: xn("M3.6 10.6L12 3.4L20.4 10.6V18.8A2.6 2.6 0 0 1 17.8 21.4H6.2A2.6 2.6 0 0 1 3.6 18.8Z", 1.4),
    c: Mn(la(9.8, 14.2, 4.4, 10, 2.2))
  }
];
let W0 = 0;
function q0(r, n = 24, i = `hc${++W0}`) {
  const l = r.c ? `<defs><mask id="${i}" maskUnits="userSpaceOnUse" x="-2" y="-2" width="28" height="28"><rect x="-2" y="-2" width="28" height="28" fill="#fff"/><g fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${r.c.replace(/currentColor/g, "#fff")}</g></mask></defs>` : "";
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="${n}" height="${n}" aria-hidden="true">${l}<g fill="currentColor"${r.c ? ` mask="url(#${i})"` : ""}>${r.s}</g>${r.t ? `<g fill="currentColor">${r.t}</g>` : ""}</svg>`;
}
const co = {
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
}, zi = (r) => r < 0 ? 0 : r > 1 ? 1 : r, od = (r) => {
  const n = String(r || "#000000").trim().replace("#", ""), i = n.length === 3 ? n.split("").map((l) => l + l).join("") : n;
  return [0, 2, 4].map((l) => parseInt(i.slice(l, l + 2), 16) || 0);
}, V0 = (r) => "#" + r.map((n) => Math.round(Math.max(0, Math.min(255, n))).toString(16).padStart(2, "0")).join(""), ih = {}, so = (r, n, i) => {
  const l = r + n + i;
  return ih[l] || (ih[l] = V0(od(r).map((u, b) => u + (od(n)[b] - u) * i)));
}, sh = {}, Dc = (r) => sh[r] || (sh[r] = od(r));
function vu(r, n) {
  const i = String(r || "");
  return (i === "sunny" || i === "clear-night" ? "clear" : i === "partlycloudy" ? "partly" : i === "fog" ? "fog" : i === "lightning" || i === "lightning-rainy" ? "storm" : i === "snowy" || i === "snowy-rainy" ? "snow" : i === "rainy" || i === "pouring" || i === "hail" ? "rain" : "cloudy") + "/" + (i === "clear-night" || n ? "night" : "day");
}
function j0(r) {
  const n = { clear: [r.skyClearDay, r.skyClearNight], cloudy: [r.skyCloudyDay, r.skyCloudyNight], rain: [r.skyRainDay, r.skyRainNight], snow: [r.skySnowDay, r.skySnowNight], fog: [r.skyFogDay, r.skyFogNight] };
  return n.partly = [so(n.clear[0], n.cloudy[0], 0.12), so(n.clear[1], n.cloudy[1], 0.12)], n.storm = [so(n.rain[0], "#000000", 0.22), so(n.rain[1], "#000000", 0.22)], n;
}
const rd = [[61, 29, 4.4], [73, 16, 2.9], [79, 57, 3.3], [21, 77, 2.5], [13, 20, 2.3]], nd = [[29.35, 60.65], [43.04, 60.65], [56.74, 60.65]], id = [[30, 64], [44, 61], [58, 64], [37, 74], [51, 74]];
function z0(r, n = co) {
  const i = { ...co, ...n }, l = j0(i), u = String(r).split("/"), b = l[u[0]] ? u[0] : "clear", m = u[1] === "night", y = l[b][m ? 1 : 0], T = {
    night: m,
    clearness: b === "clear" ? 1 : b === "partly" ? 0.7 : 0.25,
    sky: y,
    skyStops: [y],
    skyT: 0,
    sun: { x: 45, y: m ? 134 : 45, r: 33.26, o: 0 },
    moon: { x: 45, y: m ? 45 : 134, d: 64, o: 0 },
    cloud: { x: 134, y: 52.83, w: 58.7, o: 0, f: m ? 1 : 0 },
    stars: rd.map(() => ({ o: 0 })),
    rain: nd.map(() => ({ o: 0, dy: -16 })),
    snow: id.map(() => ({ o: 0, dy: -16 })),
    bolt: { o: 0, dy: -10 }
  }, E = (_) => rd.map(() => ({ o: _ }));
  return b === "clear" ? m ? (T.moon.o = 1, T.stars = E(1)) : T.sun.o = 1 : b === "partly" ? (T.cloud = { x: 52.83, y: 52.83, w: 58.7, o: 1, f: m ? 1 : 0 }, m ? (T.moon = { x: 34, y: 33, d: 48, o: 1 }, T.stars = E(0.7)) : T.sun = { x: 35.22, y: 33.26, r: 23.48, o: 1 }) : b === "cloudy" || b === "fog" ? (T.cloud = { x: 45, y: 42.99, w: 66.52, o: 1, f: m ? 1 : 0 }, m ? T.moon = { x: 40, y: 36, d: 40, o: 0 } : T.sun = { x: 40, y: 36, r: 20, o: 0 }) : (T.cloud = { x: 45, y: 33.26, w: 58.7, o: 1, f: 1 }, m ? T.moon = { x: 38, y: 28, d: 36, o: 0 } : T.sun = { x: 38, y: 28, r: 18, o: 0 }, b === "snow" ? T.snow = id.map(() => ({ o: 1, dy: 0 })) : T.rain = nd.map((_, D) => ({ o: b === "storm" && D === 1 ? 0 : 1, dy: 0 })), b === "storm" && (T.bolt = { o: 1, dy: 0 })), T;
}
const G0 = [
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
], kn = (r, n) => (G0[(n & 7) * 8 + (r & 7)] + 0.5) / 64, $0 = 0, wu = 1, yu = 2, xu = 3, Mu = 4, Io = 5, il = 6, li = 7, ku = 8, lh = (r, n) => n <= 0.6665 && ((r - 0.5) * (r - 0.5) + (n - 0.2877) * (n - 0.2877) <= 0.0824 || (r - 0.25) * (r - 0.25) + (n - 0.416) * (n - 0.416) <= 0.0625 || (r - 0.791) * (r - 0.791) + (n - 0.458) * (n - 0.458) <= 0.0437 || r >= 0.25 && r <= 0.791 && n >= 0.416), U0 = ["...##", "..##.", ".##..", "#####", "..##.", ".##..", ".#..."], Y0 = [[7, 0], [0, 13], [5, 13], [2, 24], [11, 9], [6, 9], [9, 0]].map((r) => [r[0] * 13 / 11, r[1] * 28 / 24]), Z0 = (r, n, i) => {
  let l = !1;
  for (let u = 0, b = r.length - 1; u < r.length; b = u++) {
    const m = r[u], y = r[b];
    m[1] > i != y[1] > i && n < (y[0] - m[0]) * (i - m[1]) / (y[1] - m[1]) + m[0] && (l = !l);
  }
  return l;
};
function K0(r, { size: n = 90, px: i = 2, oneBit: l = !1, colors: u = co, ink: b = "#26221e", paper: m = "#fbf9f6", clock: y = 0, idle: T = !1 } = {}) {
  const E = { ...co, ...u }, _ = Math.sin, D = Math.PI * 2, W = Math.max(6, Math.round(n / i)), k = W / 90, U = T ? Math.floor(y / 100) * 100 : 0, K = T ? _(D * U / 3600) : 0, j = T ? 1.8 * _(D * U / 6400) : 0, O = T ? 0.9 * _(D * U / 4100) : 0, et = T ? 0.8 * _(D * U / 5200) : 0, ot = U / 3400 % 1, ft = T && r.bolt.o > 0.5 && (ot < 0.04 || ot > 0.08 && ot < 0.11), tt = new Array(W * W), q = new Uint8Array(W * W), z = (Z, it, ct, xt, N) => {
    ct == null || Z < 0 || it < 0 || Z >= W || it >= W || (xt >= 1 || xt > kn(Z + 5, it + 3)) && (tt[it * W + Z] = ct, q[it * W + Z] = N);
  }, nt = (Z, it, ct, xt) => {
    for (let N = Math.max(0, Math.floor(it - ct) - 1); N <= Math.min(W - 1, it + ct + 1); N++) for (let st = Math.max(0, Math.floor(Z - ct) - 1); st <= Math.min(W - 1, Z + ct + 1); st++) xt(st, N, st + 0.5 - Z, N + 0.5 - it);
  }, bt = r.skyStops || [r.sky], Dt = r.skyT || 0;
  for (let Z = 0; Z < W; Z++) {
    const it = r.night ? zi(1 - (Z + 0.5) / (W * 0.7)) * 0.85 : zi(((Z + 0.5) / W - 0.35) / 0.65) * 0.85;
    for (let ct = 0; ct < W; ct++) {
      let xt = bt[0];
      if (bt.length > 1) {
        const N = Dt * (bt.length - 1), st = Math.min(bt.length - 2, Math.floor(N));
        xt = N - st > kn(ct, Z) ? bt[st + 1] : bt[st];
      }
      it > kn(ct + 2, Z + 5) && (xt = r.night ? so(xt, "#000000", 0.28) : so(xt, "#ffffff", 0.2)), tt[Z * W + ct] = ft ? so(xt, "#ffffff", 0.25) : xt;
    }
  }
  if (r.sun.o > 0.01) {
    const Z = r.sun.x * k, it = r.sun.y * k, ct = Math.max(1, r.sun.r * k);
    if (T) {
      const xt = ct * (1.45 + 0.06 * K), N = so(E.sun, "#ffffff", 0.55);
      if (nt(Z, it, xt, (st, ht, Mt, Ct) => {
        const Yt = Math.sqrt(Mt * Mt + Ct * Ct);
        Yt > ct && Yt < xt && z(st, ht, N, 0.26 * (1 - (Yt - ct) / (xt - ct)) * r.sun.o, $0);
      }), r.sun.o > 0.5) {
        const st = Math.floor(U / 500) % 2, ht = Math.max(1, ct * 0.22);
        for (let Mt = 0; Mt < 8; Mt++) if (Mt % 2 === st) for (let Ct = ct + 1.5; Ct < ct + 1.5 + ht; Ct += 0.7) z(Math.floor(Z + Math.cos(Mt * Math.PI / 4) * Ct), Math.floor(it + Math.sin(Mt * Math.PI / 4) * Ct), E.sun, r.sun.o, ku);
      }
    }
    nt(Z, it, ct, (xt, N, st, ht) => {
      if (st * st + ht * ht > ct * ct) return;
      const Mt = ((st * 0.643 + ht * 0.766) / ct + 1) / 2;
      z(xt, N, zi((Mt - 0.62) / 0.38) > kn(xt, N) ? E.sunEdge : E.sun, r.sun.o, wu);
    });
  }
  if (rd.forEach((Z, it) => {
    const ct = r.stars[it].o;
    if (ct < 0.01) return;
    const xt = Math.floor(Z[0] * k), N = Math.floor(Z[1] * k), st = T ? (Math.floor(U / 300) + it * 3) % 6 : 0;
    if (st === 5) return;
    const ht = Math.round(Z[2] * k * (st === 4 ? 0.3 : st < 2 ? 1 : 0.6));
    z(xt, N, E.star, ct, li);
    for (let Mt = 1; Mt <= ht; Mt++) {
      const Ct = Mt === ht && ht > 1 ? so(E.star, r.sky, 0.5) : E.star;
      z(xt - Mt, N, Ct, ct, li), z(xt + Mt, N, Ct, ct, li), z(xt, N - Mt, Ct, ct, li), z(xt, N + Mt, Ct, ct, li);
    }
  }), r.moon.o > 0.01) {
    const Z = Math.max(1.5, r.moon.d * k * 0.37), it = r.moon.x * k, ct = r.moon.y * k + (T && et > 0.4 ? -1 : 0), xt = it + 0.547 * Z, N = ct - 0.503 * Z, st = 0.82 * Z, ht = so(E.moon, "#ffffff", 0.6);
    nt(it, ct, Z, (Mt, Ct, Yt, ae) => {
      if (Yt * Yt + ae * ae > Z * Z) return;
      const _e = Mt + 0.5 - xt, ut = Ct + 0.5 - N;
      _e * _e + ut * ut <= st * st || z(Mt, Ct, zi((ae + Z) / (2 * Z) * 1.1 - 0.1) > kn(Mt, Ct) ? E.moon : ht, r.moon.o, yu);
    });
  }
  const dt = Math.max(2, Math.round(15.65 * k)), $ = Math.max(1, Math.round(5.87 * k * 0.5));
  nd.forEach((Z, it) => {
    const ct = r.rain[it];
    let xt = ct.dy, N = ct.o;
    if (N < 0.01) return;
    if (T) {
      const Mt = (U / 950 + it / 3) % 1;
      xt += -5 + Mt * 14, N *= Mt < 0.18 ? Mt / 0.18 : Mt > 0.72 ? (1 - Mt) / 0.28 : 1;
    }
    const st = (Z[0] + 3 + j) * k, ht = (Z[1] + xt) * k;
    for (let Mt = 0; Mt < dt; Mt++) for (let Ct = 0; Ct < $; Ct++) z(Math.floor(st - 0.208 * Mt) + Ct, Math.floor(ht) + Mt, E.rain, N, Mu);
  });
  const Wt = Math.max(0, Math.round(7.34 * k / 2.6));
  if (id.forEach((Z, it) => {
    const ct = r.snow[it];
    let xt = ct.dy, N = 0, st = ct.o;
    if (st < 0.01) return;
    if (T) {
      const Ct = (U / 3200 + it / 5) % 1;
      xt += -6 + Ct * 14, N = 1.5 * _(D * (Ct * 1.5 + it / 5)), st *= Ct < 0.2 ? Ct / 0.2 : Ct > 0.75 ? (1 - Ct) / 0.25 : 1;
    }
    const ht = Math.floor((Z[0] + 3.67 + N + j) * k), Mt = Math.floor((Z[1] + 3.67 + xt) * k);
    z(ht, Mt, E.snow, st, Io);
    for (let Ct = 1; Ct <= Wt; Ct++)
      z(ht - Ct, Mt, E.snow, st, Io), z(ht + Ct, Mt, E.snow, st, Io), z(ht, Mt - Ct, E.snow, st, Io), z(ht, Mt + Ct, E.snow, st, Io), Wt > 1 && Ct < Wt && (z(ht - Ct, Mt - Ct, E.snow, st, Io), z(ht + Ct, Mt - Ct, E.snow, st, Io), z(ht - Ct, Mt + Ct, E.snow, st, Io), z(ht + Ct, Mt + Ct, E.snow, st, Io));
  }), r.bolt.o > 0.01)
    if (W >= 30) {
      const Z = 39 + j, it = 50 + r.bolt.dy;
      for (let ct = Math.floor(it * k); ct <= (it + 28) * k; ct++) for (let xt = Math.floor(Z * k); xt <= (Z + 13) * k; xt++)
        Z0(Y0, (xt + 0.5) / k - Z, (ct + 0.5) / k - it) && z(xt, ct, E.sun, r.bolt.o, il);
    } else {
      const Z = W / 18, it = 7, ct = 10 + Math.round(r.bolt.dy * 0.2);
      U0.forEach((xt, N) => xt.split("").forEach((st, ht) => {
        if (st !== "#") return;
        const Mt = Math.floor((it + ht) * Z), Ct = Math.floor((ct + N) * Z);
        for (let Yt = Ct; Yt < Math.max(Ct + 1, Math.floor((ct + N + 1) * Z)); Yt++) for (let ae = Mt; ae < Math.max(Mt + 1, Math.floor((it + ht + 1) * Z)); ae++) z(ae, Yt, E.sun, r.bolt.o, il);
      }));
    }
  if (r.cloud.o > 0.01) {
    const Z = Math.max(3, r.cloud.w * k), it = Z * 0.6665, ct = (r.cloud.x + j) * k - Z / 2, xt = (r.cloud.y + O) * k - it / 2, N = so(E.cloudDay, E.cloudNight, Math.round(r.cloud.f * 4) / 4), st = so(N, "#000000", 0.16);
    for (let ht = Math.max(0, Math.floor(xt) - 1); ht <= Math.min(W - 1, xt + it + 1); ht++) for (let Mt = Math.max(0, Math.floor(ct) - 1); Mt <= Math.min(W - 1, ct + Z + 1); Mt++) {
      const Ct = (Mt + 0.5 - ct) / Z, Yt = (ht + 0.5 - xt) / Z;
      lh(Ct, Yt) && z(Mt, ht, !lh(Ct, Yt + 1 / Z) || zi((Yt - 0.42) / 0.25) * 0.8 > kn(Mt, ht) ? st : N, r.cloud.o, xu);
    }
  }
  return X0(tt, q, W, W, { oneBit: l, ink: b, paper: m, snowInk: !r.night });
}
function X0(r, n, i, l, { oneBit: u, ink: b, paper: m, snowInk: y }) {
  const T = new Uint8ClampedArray(i * l * 4), E = Dc(b), _ = Dc(m);
  for (let D = 0; D < l; D++) for (let W = 0; W < i; W++) {
    const k = D * i + W, U = n[k];
    if (r[k] == null) continue;
    let K = Dc(r[k]);
    if (u) {
      let j;
      U === Mu || U === ku ? j = !0 : U === Io ? j = y : U === li || U === il ? j = !1 : j = Math.round((0.2126 * K[0] + 0.7152 * K[1] + 0.0722 * K[2]) / 255 * 4) / 4 <= kn(W, D), (U === wu || U === yu || U === xu || U === il) && (W > 0 && n[k - 1] !== U || W < i - 1 && n[k + 1] !== U || D > 0 && n[k - i] !== U || D < l - 1 && n[k + i] !== U) && (j = !0), K = j ? E : _;
    }
    T[k * 4] = K[0], T[k * 4 + 1] = K[1], T[k * 4 + 2] = K[2], T[k * 4 + 3] = 255;
  }
  return { w: i, h: l, data: T };
}
const mr = (r) => r < 0 ? 0 : r > 1 ? 1 : r, sd = (r) => {
  const n = String(r || "#000000").trim().replace("#", ""), i = n.length === 3 ? n.split("").map((l) => l + l).join("") : n;
  return [0, 2, 4].map((l) => parseInt(i.slice(l, l + 2), 16) || 0);
}, J0 = (r) => "#" + r.map((n) => Math.round(Math.max(0, Math.min(255, n))).toString(16).padStart(2, "0")).join(""), ch = {}, lo = (r, n, i) => {
  const l = r + n + i;
  return ch[l] || (ch[l] = J0(sd(r).map((u, b) => u + (sd(n)[b] - u) * i)));
}, dh = {}, al = (r) => dh[r] || (dh[r] = sd(r));
function Q0(r) {
  const n = { clear: [r.skyClearDay, r.skyClearNight], cloudy: [r.skyCloudyDay, r.skyCloudyNight], rain: [r.skyRainDay, r.skyRainNight], snow: [r.skySnowDay, r.skySnowNight], fog: [r.skyFogDay, r.skyFogNight] };
  return n.partly = [lo(n.clear[0], n.cloudy[0], 0.12), lo(n.clear[1], n.cloudy[1], 0.12)], n.storm = [lo(n.rain[0], "#000000", 0.22), lo(n.rain[1], "#000000", 0.22)], n;
}
const t1 = [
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
], ur = (r, n) => (t1[(n & 7) * 8 + (r & 7)] + 0.5) / 64, Su = 1, _u = 2, Cu = 3, Au = 4, ci = 5, sl = 6, ld = 7, Lu = 8, ph = (r, n) => n <= 0.6665 && ((r - 0.5) * (r - 0.5) + (n - 0.2877) * (n - 0.2877) <= 0.0824 || (r - 0.25) * (r - 0.25) + (n - 0.416) * (n - 0.416) <= 0.0625 || (r - 0.791) * (r - 0.791) + (n - 0.458) * (n - 0.458) <= 0.0437 || r >= 0.25 && r <= 0.791 && n >= 0.416), e1 = (r, n, i) => {
  let l = !1;
  for (let u = 0, b = r.length - 1; u < r.length; b = u++) {
    const m = r[u], y = r[b];
    m[1] > i != y[1] > i && n < (y[0] - m[0]) * (i - m[1]) / (y[1] - m[1]) + m[0] && (l = !l);
  }
  return l;
};
function a1(r, n, i, l, { oneBit: u, ink: b, paper: m, snowInk: y }) {
  const T = new Uint8ClampedArray(i * l * 4), E = al(b), _ = al(m);
  for (let D = 0; D < l; D++) for (let W = 0; W < i; W++) {
    const k = D * i + W, U = n[k];
    if (r[k] == null) continue;
    let K = al(r[k]);
    if (u) {
      let j;
      U === Au || U === Lu ? j = !0 : U === ci ? j = y : U === ld || U === sl ? j = !1 : j = Math.round((0.2126 * K[0] + 0.7152 * K[1] + 0.0722 * K[2]) / 255 * 4) / 4 <= ur(W, D), (U === Su || U === _u || U === Cu || U === sl) && (W > 0 && n[k - 1] !== U || W < i - 1 && n[k + 1] !== U || D > 0 && n[k - i] !== U || D < l - 1 && n[k + i] !== U) && (j = !0), K = j ? E : _;
    }
    T[k * 4] = K[0], T[k * 4 + 1] = K[1], T[k * 4 + 2] = K[2], T[k * 4 + 3] = 255;
  }
  return { w: i, h: l, data: T };
}
const o1 = { clear: 0, partly: 0.35, cloudy: 0.85, fog: 0.9, rain: 1, storm: 1, snow: 0.9 }, r1 = (r) => vu(r, !1).split("/")[0], Ec = (r) => () => {
  r |= 0, r = r + 1831565813 | 0;
  let n = Math.imul(r ^ r >>> 15, 1 | r);
  return n = n + Math.imul(n ^ n >>> 7, 61 | n) ^ n, ((n ^ n >>> 14) >>> 0) / 4294967296;
}, n1 = "M41.0875 21.224C40.4398 17.9648 38.6815 15.0313 36.1125 12.9237C33.5435 10.816 30.3229 9.66488 27 9.66651C21.4608 9.66651 16.65 12.8098 14.2542 17.3907C11.4355 17.6995 8.83007 19.0382 6.93769 21.1499C5.0453 23.2616 3.99919 25.9976 4 28.8332C4 31.8832 5.2116 34.8082 7.36827 36.9649C9.52494 39.1216 12.45 40.3332 15.5 40.3332H40.4167C41.6752 40.3332 42.9213 40.0853 44.084 39.6037C45.2468 39.1221 46.3032 38.4162 47.1931 37.5263C48.083 36.6364 48.7889 35.5799 49.2705 34.4172C49.7521 33.2545 50 32.0083 50 30.7498C50 25.6898 46.0708 21.5882 41.0875 21.224Z", i1 = "M21.0459 6.11182C19.2847 8.44583 18.2402 11.3513 18.2402 14.5005C18.2405 22.199 24.4811 28.4398 32.1797 28.4399C34.9446 28.4399 37.5211 27.634 39.6885 26.2456C38.1734 34.0818 31.2788 40.0005 23 40.0005C13.6113 40.0005 6.00026 32.3891 6 23.0005C6 14.2725 12.5775 7.08102 21.0459 6.11182Z", s1 = "M0 -1L0.2687 -0.2687L1 0L0.2687 0.2687L0 1L-0.2687 0.2687L-1 0L-0.2687 -0.2687Z", l1 = "M7 0L0 13L5 13L2 24L11 9L6 9L9 0Z", c1 = [[7, 0], [0, 13], [5, 13], [2, 24], [11, 9], [6, 9], [9, 0]], d1 = [".##", "##.", ".#.", "#.."];
function Tu(r, { width: n, height: i, colors: l, wave: u = 0.38, soft: b = 6, glow: m = 0.6, columns: y = 6 }) {
  const T = { ...co, dawn: "#e5a77e", ...l }, E = Q0(T), _ = n, D = i, W = _ / y, k = W / 2, U = Math.PI * 2, K = r.length ? r : [{ cond: "cloudy", night: !1 }], j = [...Array(y * 2)].map((ft, tt) => {
    const q = K[Math.min(tt, K.length - 1)], z = r1(q.cond), nt = tt % 2 === 1;
    return { cond: q.cond, k: z, night: nt, sky: E[z][nt ? 1 : 0], cover: o1[z] };
  }), O = (ft) => D * (0.5 - u * Math.cos(U * (ft / W - 0.25)));
  return { C: T, S: j, W: _, H: D, cw: W, sw: k, TAU: U, yb: O, side: (ft, tt, q) => {
    const z = (ft ? O(tt) - q : q - O(tt)) / Math.max(3, b * 1.4) + 0.5;
    return z <= 0 ? 0 : z >= 1 ? 1 : z;
  }, glowAt: (ft) => {
    const tt = ((ft / W - 0.25) % 1 + 1) % 1, q = Math.max(0, Math.min(y - 1, Math.round(ft / W - 0.25))), z = Math.max(0, Math.min(y - 1, Math.round(ft / W - 0.75))), nt = 1 - (j[2 * q].cover + j[2 * z + 1].cover) / 2, bt = Math.sin(Math.PI * Math.min(1, Math.max(0, O(ft) / D)));
    return { c: tt < 0.5 ? T.dusk : T.dawn, a: m * (0.2 + 0.8 * nt) * bt * bt };
  }, soft: b, tw: W * 0.3, sy: D / 90 };
}
function Du(r, { clock: n = 0, ambient: i = !1, seed: l = 1 }) {
  const { S: u, sw: b, side: m, C: y, TAU: T, sy: E, H: _ } = r, D = n, W = { stars: [], suns: [], moons: [], clouds: [], drops: [], flakes: [], fogs: [], bolts: [] };
  u.forEach((K, j) => {
    const O = Ec(l * 977 + j * 131 + 7), et = (j + 0.5) * b, ot = K.night ? { clear: 9, partly: 5, cloudy: 2, fog: 0, rain: 0, storm: 0, snow: 1 }[K.k] : 0;
    for (let ft = 0; ft < ot; ft++) {
      const tt = et + (O() - 0.5) * b * 1.6, q = (6 + O() * 76) * E, z = O() < 0.35, nt = 1.8 + O() * 1.6, bt = m(!0, tt, q) * (z ? 0.95 : 0.7) * (i ? 0.6 + 0.4 * Math.sin(T * D / 2600 + ft * 1.7 + j) : 1);
      bt >= 0.03 && W.stars.push({ x: tt, y: q, big: z, size: nt, o: bt });
    }
    if (!K.night && (K.k === "clear" || K.k === "partly")) {
      const ft = et + (O() - 0.5) * b * 0.3, tt = Math.min(15, b * 0.29);
      W.suns.push({ x: ft, y: 32 * E, rad: tt, halo: tt * 2.8 * (i ? 1 + 0.07 * Math.sin(T * D / 3600 + j) : 1) });
    }
    if (K.night && (K.k === "clear" || K.k === "partly")) {
      const ft = Math.min(0.78, b * 0.55 / 34), tt = et - 23 * ft + (O() - 0.5) * b * 0.2;
      W.moons.push({ x: tt + 23 * ft, y: (4 + (i ? 0.8 * Math.sin(T * D / 5200 + j) : 0)) * E + 23 * ft, d: 46 * ft });
    }
  });
  const k = Math.max(56, Math.min(100, _ * 0.45)), U = Math.max(1, b / (k * 2.4));
  return u.forEach((K, j) => {
    const O = { clear: 0, partly: 1, cloudy: 3, fog: 0, rain: 3, storm: 3, snow: 2 }[K.k];
    if (!O) return;
    const et = K.k === "partly" ? 1 : Math.round(O * U), ot = Ec(l * 577 + j * 71 + 3), ft = (j + 0.5) * b, tt = K.k === "rain" || K.k === "storm" || K.night ? y.cloudNight : y.cloudDay, q = K.night ? 0.82 : K.k === "storm" ? 0.75 : 1;
    for (let z = 0; z < et; z++) {
      const nt = k / 46 * (K.k === "partly" ? 1 : 0.8 + ot() * 0.4), bt = ft + (K.k === "partly" ? b * 0.12 : ((z + 0.5) / et - 0.5) * b * 0.95 + (ot() - 0.5) * b * 0.5 / et), Dt = (K.k === "partly" ? 40 : 6 + ot() * 26) * E, dt = i ? 2.5 * Math.sin(T * D / 9e3 + j * 1.3 + z * 2.1) : 0, $ = i ? 0.9 * Math.sin(T * D / 6100 + j + z) : 0;
      W.clouds.push({ x: bt - 23 * nt + dt, y: Dt - 15.33 * nt + $, w: 46 * nt, h: 30.66 * nt, fill: tt, o: q * (et > 1 && z === 0 ? 0.85 : 1) });
    }
  }), u.forEach((K, j) => {
    const O = Ec(l * 313 + j * 29 + 11), et = (j + 0.5) * b, ot = K.cond === "pouring" ? 16 : K.cond === "rainy" || K.cond === "hail" ? 9 : K.cond === "lightning-rainy" ? 12 : K.cond === "snowy-rainy" ? 5 : 0;
    for (let tt = 0; tt < ot; tt++) {
      let q = et + (O() - 0.5) * b * 1.05, z = 44 + O() * 36, nt = 1;
      if (i) {
        const Dt = ((z - 44 + D * 0.04) % 36 + 36) % 36;
        q -= 0.21 * (Dt - (z - 44)), z = 44 + Dt, nt = Math.min(1, Dt / 6, (36 - Dt) / 6);
      }
      z *= E;
      const bt = m(K.night, q, z) * nt;
      bt >= 0.05 && W.drops.push({ x: q, y: z, o: bt });
    }
    const ft = K.cond === "snowy" ? 11 : K.cond === "snowy-rainy" ? 6 : 0;
    for (let tt = 0; tt < ft; tt++) {
      let q = et + (O() - 0.5) * b * 1.05, z = 40 + O() * 44, nt = 1;
      if (i) {
        const Dt = ((z - 40 + D * 9e-3) % 44 + 44) % 44;
        z = 40 + Dt, q += 1.6 * Math.sin(T * D / 2800 + tt * 1.9 + j), nt = Math.min(1, Dt / 6, (44 - Dt) / 6);
      }
      z *= E;
      const bt = m(K.night, q, z) * nt;
      bt >= 0.05 && W.flakes.push({ x: q, y: z, o: bt });
    }
    if (K.k === "fog") {
      const tt = K.night ? "#c8ccd6" : "#ffffff", q = K.night ? 0.28 : 0.62, z = i ? 4 * Math.sin(T * D / 8e3 + j) : 0;
      for (let nt = 0; nt < 4; nt++) W.fogs.push({ x: et - b * 0.75 + nt % 2 * b * 0.18 + (nt % 2 ? z : -z), y: (30 + nt * 13) * E, w: b * 1.3, c: tt, a: q });
    }
    if (K.k === "storm") {
      const tt = (D / 3400 + j * 0.37) % 1;
      W.bolts.push({ x: et + (O() - 0.5) * b * 0.3 - 5, y: 36 * E, o: i && !(tt < 0.05 || tt > 0.09 && tt < 0.12) ? 0.8 : 1 });
    }
  }), W;
}
function p1(r, n, i, l, u, b, m, y) {
  const { S: T, C: E, cw: _, yb: D, glowAt: W, soft: k, tw: U, sy: K } = r, j = new Array(i * l), O = new Uint8Array(i * l), et = new Uint8Array(i * l), ot = (Z, it, ct, xt, N) => {
    ct == null || Z < 0 || it < 0 || Z >= i || it >= l || (xt >= 1 || xt > ur(Z + 5, it + 3)) && (j[it * i + Z] = ct, O[it * i + Z] = N);
  }, ft = (Z, it, ct, xt) => {
    for (let N = Math.max(0, Math.floor(it - ct) - 1); N <= Math.min(l - 1, it + ct + 1); N++) for (let st = Math.max(0, Math.floor(Z - ct) - 1); st <= Math.min(i - 1, Z + ct + 1); st++) xt(st, N, st + 0.5 - Z, N + 0.5 - it);
  }, tt = (Z, it, ct) => {
    for (let N = 0; N < Z.length - 1; N++) {
      const st = (N + it) * _;
      if (ct < st - U / 2) return [Z[N], Z[N], 0];
      if (ct <= st + U / 2) return [Z[N], Z[N + 1], (ct - st + U / 2) / U];
    }
    const xt = Z[Z.length - 1];
    return [xt, xt, 0];
  }, q = T.filter((Z) => !Z.night).map((Z) => Z.sky), z = T.filter((Z) => Z.night).map((Z) => Z.sky), nt = k / b, bt = 16 * K / b;
  for (let Z = 0; Z < i; Z++) {
    const it = (Z + 0.5) * u, ct = D(it) / b, xt = tt(q, 0.75, it), N = tt(z, 1.25, it), st = W(it);
    for (let ht = 0; ht < l; ht++) {
      const Mt = ur(Z, ht), Ct = ht + 0.5 - ct, Yt = (nt > 0.01 ? mr(0.5 + Ct / nt) : Ct > 0 ? 1 : 0) > Mt;
      let ae = Yt ? xt[2] > Mt ? xt[1] : xt[0] : N[2] > Mt ? N[1] : N[0];
      (Yt ? mr(((ht + 0.5) / l - 0.45) / 0.55) * 0.7 : mr(1 - (ht + 0.5) / (l * 0.55)) * 0.7) > ur(Z + 2, ht + 5) && (ae = Yt ? lo(ae, "#ffffff", 0.18) : lo(ae, "#000000", 0.25)), Yt && Ct >= 0 && Ct < bt && st.a * 1.3 * (1 - Ct / bt) > ur(Z + 6, ht + 1) && (ae = st.c), j[ht * i + Z] = ae, et[ht * i + Z] = Yt ? 0 : 1;
    }
  }
  const Dt = lo(E.sun, "#ffffff", 0.55), dt = lo(E.moon, "#ffffff", 0.6);
  n.stars.forEach((Z) => {
    const it = Math.floor(Z.x / u), ct = Math.floor(Z.y / b);
    if (it < 0 || ct < 0 || it >= i || ct >= l || !et[ct * i + it] || Z.o < 0.15) return;
    const xt = Z.o > 0.45 ? E.star : lo(E.star, j[ct * i + it], 0.5), N = Z.big && Z.o > 0.6 ? Math.floor(Z.size / u) : 0;
    ot(it, ct, xt, 1, ld);
    for (let st = 1; st <= N; st++) [[it - st, ct], [it + st, ct], [it, ct - st], [it, ct + st]].forEach((ht) => {
      ht[0] >= 0 && ht[1] >= 0 && ht[0] < i && ht[1] < l && et[ht[1] * i + ht[0]] && ot(ht[0], ht[1], xt, 1, ld);
    });
  }), n.suns.forEach((Z) => {
    const it = Math.max(1.5, Z.rad / u), ct = Z.x / u, xt = Z.y / b, N = Z.halo / u * 0.85;
    if (ft(ct, xt, N, (st, ht, Mt, Ct) => {
      const Yt = Math.sqrt(Mt * Mt + Ct * Ct);
      Yt > it && Yt < N && !et[ht * i + st] && ot(st, ht, Dt, 0.3 * (1 - (Yt - it) / (N - it)), 0);
    }), y) {
      const st = Math.floor(m / 500) % 2, ht = Math.max(1, it * 0.3);
      for (let Mt = 0; Mt < 8; Mt++) if (Mt % 2 === st) for (let Ct = it + 1.2; Ct < it + 1.2 + ht; Ct += 0.7) ot(Math.floor(ct + Math.cos(Mt * Math.PI / 4) * Ct), Math.floor(xt + Math.sin(Mt * Math.PI / 4) * Ct), E.sun, 1, Lu);
    }
    ft(ct, xt, it, (st, ht, Mt, Ct) => {
      Mt * Mt + Ct * Ct <= it * it && ot(st, ht, mr(((Ct / it + 1) / 2 - 0.6) / 0.4) > ur(st, ht) ? E.sunEdge : E.sun, 1, Su);
    });
  }), n.moons.forEach((Z) => {
    const it = Math.max(1.5, Z.d * 0.37 / u), ct = Z.x / u, xt = Z.y / b, N = ct + 0.547 * it, st = xt - 0.503 * it, ht = 0.82 * it;
    ft(ct, xt, it, (Mt, Ct, Yt, ae) => {
      if (Yt * Yt + ae * ae > it * it) return;
      const _e = Mt + 0.5 - N, ut = Ct + 0.5 - st;
      _e * _e + ut * ut > ht * ht && ot(Mt, Ct, mr((ae + it) / (2 * it) * 1.1 - 0.1) > ur(Mt, Ct) ? E.moon : dt, 1, _u);
    });
  }), n.clouds.forEach((Z) => {
    const it = Math.max(3, Z.w / u), ct = it * 0.6665, xt = Z.x / u, N = Z.y / b, st = lo(Z.fill, "#000000", 0.16);
    for (let ht = Math.max(0, Math.floor(N) - 1); ht <= Math.min(l - 1, N + ct + 1); ht++) for (let Mt = Math.max(0, Math.floor(xt) - 1); Mt <= Math.min(i - 1, xt + it + 1); Mt++) {
      const Ct = (Mt + 0.5 - xt) / it, Yt = (ht + 0.5 - N) / it;
      ph(Ct, Yt) && ot(Mt, ht, !ph(Ct, Yt + 1 / it) || mr((Yt - 0.42) / 0.25) * 0.8 > ur(Mt, ht) ? st : Z.fill, Z.o, Cu);
    }
  }), n.fogs.forEach((Z) => {
    const it = Math.floor(Z.y / b), ct = Math.max(it, Math.floor((Z.y + 6 * K) / b) - 1), xt = Math.floor(Z.x / u), N = Math.floor((Z.x + Z.w) / u);
    for (let st = it; st <= ct; st++) for (let ht = xt; ht <= N; ht++) {
      const Mt = (ht - xt) / Math.max(1, N - xt);
      ot(ht, st, Z.c, Z.a * (Mt < 0.25 ? Mt / 0.25 : Mt > 0.75 ? (1 - Mt) / 0.25 : 1), 0);
    }
  });
  const $ = Math.max(2, Math.round(9 / b));
  n.drops.forEach((Z) => {
    const it = Z.x / u, ct = Math.floor(Z.y / b);
    for (let xt = 0; xt < $; xt++) ot(Math.floor(it - 0.208 * xt * b / u), ct + xt, E.rain, Z.o, Au);
  });
  const Wt = Math.max(0, Math.round(4.4 / u / 2.6));
  return n.flakes.forEach((Z) => {
    const it = Math.floor(Z.x / u), ct = Math.floor(Z.y / b);
    ot(it, ct, E.snow, Z.o, ci);
    for (let xt = 1; xt <= Wt; xt++)
      ot(it - xt, ct, E.snow, Z.o, ci), ot(it + xt, ct, E.snow, Z.o, ci), ot(it, ct - xt, E.snow, Z.o, ci), ot(it, ct + xt, E.snow, Z.o, ci);
  }), n.bolts.forEach((Z) => {
    if (u <= 3.5)
      for (let it = Math.floor(Z.y / b); it <= (Z.y + 24) / b; it++) for (let ct = Math.floor(Z.x / u); ct <= (Z.x + 11) / u; ct++)
        e1(c1, (ct + 0.5) * u - Z.x, (it + 0.5) * b - Z.y) && ot(ct, it, E.sun, 1, sl);
    else {
      const it = Math.round(Z.x / u), ct = Math.round(Z.y / b);
      d1.forEach((xt, N) => xt.split("").forEach((st, ht) => {
        st === "#" && ot(it + ht, ct + N, E.sun, 1, sl);
      }));
    }
  }), { col: j, ids: O };
}
function h1(r, n) {
  const i = n.px, l = Math.max(6, Math.round(n.width / i)), u = Math.max(6, Math.round(n.height / i)), b = n.width / l, m = n.height / u, y = n.ambient ? Math.floor((n.clock || 0) / 100) * 100 : 0, T = (k) => {
    const U = Tu(k, n);
    return p1(U, Du(U, { clock: y, ambient: n.ambient, seed: n.seed }), l, u, b, m, y, n.ambient);
  }, E = T(r), _ = n.reveal == null ? 1 : mr(n.reveal);
  let D = E.col, W = E.ids;
  if (_ < 1) {
    const k = n.prev ? T(n.prev) : null, U = _ * (l + 12);
    D = new Array(l * u), W = new Uint8Array(l * u);
    for (let K = 0; K < l * u; K++) {
      const j = K % l, O = K / l | 0;
      (n.reduce ? _ : mr((U - j) / 12)) > ur(j, O) ? (D[K] = E.col[K], W[K] = E.ids[K]) : k ? (D[K] = k.col[K], W[K] = k.ids[K]) : (D[K] = null, W[K] = 255);
    }
  }
  return a1(D, W, l, u, { oneBit: n.oneBit, ink: n.ink || "#26221e", paper: n.paper || "#fbf9f6", snowInk: !1 });
}
function u1(r, n, i) {
  const l = i.width, u = i.height, b = i.reveal == null ? 1 : mr(i.reveal), m = (W, k) => {
    const U = Tu(k, i);
    f1(W, U, Du(U, i));
  };
  if (r.clearRect(0, 0, l, u), b >= 1) {
    m(r, n);
    return;
  }
  if (i.prev && m(r, i.prev), i.reduce) {
    r.save(), r.globalAlpha = b, m(r, n), r.restore();
    return;
  }
  const y = r.canvas, T = y.__wxOff || (y.__wxOff = document.createElement("canvas"));
  (T.width !== y.width || T.height !== y.height) && (T.width = y.width, T.height = y.height);
  const E = T.getContext("2d");
  E.setTransform(r.getTransform()), E.clearRect(0, 0, l, u), m(E, n);
  const _ = b * (l + 64) - 64, D = E.createLinearGradient(_, 0, _ + 64, 0);
  D.addColorStop(0, "rgba(0,0,0,1)"), D.addColorStop(1, "rgba(0,0,0,0)"), E.globalCompositeOperation = "destination-in", E.fillStyle = D, E.fillRect(0, 0, l, u), E.globalCompositeOperation = "source-over", r.save(), r.setTransform(1, 0, 0, 1, 0, 0), r.drawImage(T, 0, 0), r.restore();
}
function f1(r, n, i) {
  const { W: l, H: u, S: b, C: m, cw: y, yb: T, glowAt: E, soft: _, tw: D, sy: W } = n, k = r.getTransform().a || 1, U = ($) => {
    r.shadowColor = $ ? "rgba(28,18,8,.22)" : "transparent", r.shadowBlur = $ ? 4 * k : 0, r.shadowOffsetY = $ ? 1.5 * k : 0;
  }, K = ($, Wt) => {
    const Z = al($);
    return "rgba(" + Z[0] + "," + Z[1] + "," + Z[2] + "," + Math.max(0, Math.min(1, Wt)).toFixed(3) + ")";
  }, j = ($, Wt) => {
    const Z = r.createLinearGradient(0, 0, l, 0);
    Z.addColorStop(0, $[0]);
    for (let it = 0; it < $.length - 1; it++) {
      const ct = (it + Wt) * y, xt = (ct - D / 2) / l, N = (ct + D / 2) / l;
      xt > 0 && xt < 1 && Z.addColorStop(xt, $[it]), N > 0 && N < 1 && Z.addColorStop(N, $[it + 1]);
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
    r.globalAlpha = 1 - $ / 8, et($ * 2 * W, ($ + 1) * 2 * W);
  r.fillStyle = j(b.filter(($) => $.night).map(($) => $.sky), 1.25);
  const ft = Math.max(0.5, _), tt = 6;
  r.globalAlpha = 1, et(null, -ft);
  for (let $ = 0; $ < tt; $++)
    r.globalAlpha = 1 - ($ + 0.5) / tt, et(-ft + 2 * ft * $ / tt, -ft + 2 * ft * ($ + 1) / tt);
  r.globalAlpha = 1;
  const q = new Path2D(s1), z = new Path2D(i1), nt = new Path2D(n1), bt = new Path2D(l1);
  r.fillStyle = m.star, i.stars.forEach(($) => {
    r.globalAlpha = $.o, $.big ? (r.save(), r.translate($.x, $.y), r.scale($.size, $.size), r.fill(q), r.restore()) : (r.beginPath(), r.arc($.x, $.y, 0.8, 0, Math.PI * 2), r.fill());
  }), r.globalAlpha = 1;
  const Dt = lo(m.sun, "#ffffff", 0.55);
  i.suns.forEach(($) => {
    const Wt = r.createRadialGradient($.x, $.y, 0, $.x, $.y, $.halo);
    Wt.addColorStop(0, K(Dt, 0.42)), Wt.addColorStop(0.7, K(Dt, 0)), r.fillStyle = Wt, r.beginPath(), r.arc($.x, $.y, $.halo, 0, Math.PI * 2), r.fill();
    const Z = r.createLinearGradient(0, $.y - $.rad, 0, $.y + $.rad);
    Z.addColorStop(0.6, m.sun), Z.addColorStop(1, m.sunEdge), r.fillStyle = Z, U(!0), r.beginPath(), r.arc($.x, $.y, $.rad, 0, Math.PI * 2), r.fill(), U(!1);
  });
  const dt = lo(m.moon, "#ffffff", 0.6);
  i.moons.forEach(($) => {
    r.save(), r.translate($.x - $.d / 2, $.y - $.d / 2), r.scale($.d / 46, $.d / 46);
    const Wt = r.createLinearGradient(0, 6, 0, 40);
    Wt.addColorStop(0, dt), Wt.addColorStop(1, m.moon), r.fillStyle = Wt, U(!0), r.fill(z), U(!1), r.restore();
  }), i.clouds.forEach(($) => {
    r.save(), r.globalAlpha = $.o, r.translate($.x, $.y), r.scale($.w / 46, $.h / 30.66), r.translate(-4, -9.67), r.fillStyle = $.fill, U(!0), r.fill(nt), U(!1), r.restore();
  }), i.fogs.forEach(($) => {
    const Wt = r.createLinearGradient($.x, 0, $.x + $.w, 0);
    Wt.addColorStop(0, K($.c, 0)), Wt.addColorStop(0.25, K($.c, $.a)), Wt.addColorStop(0.75, K($.c, $.a)), Wt.addColorStop(1, K($.c, 0)), r.fillStyle = Wt, r.fillRect($.x, $.y, $.w, 6 * W);
  }), r.fillStyle = m.rain, i.drops.forEach(($) => {
    r.save(), r.globalAlpha = $.o, r.translate($.x, $.y), r.rotate(12 * Math.PI / 180), r.fillRect(-1.5, 0, 3, 9), r.restore();
  }), r.fillStyle = m.snow, i.flakes.forEach(($) => {
    r.globalAlpha = $.o, r.beginPath(), r.arc($.x, $.y, 2.2, 0, Math.PI * 2), r.fill();
  }), r.fillStyle = m.sun, i.bolts.forEach(($) => {
    r.save(), r.globalAlpha = $.o, r.translate($.x, $.y), r.fill(bt), r.restore();
  }), r.restore();
}
const m1 = (r) => r === "sunny" ? "clear" : r === "clear-night" ? "night" : r === "partlycloudy" ? "partly" : ["rainy", "pouring", "lightning", "lightning-rainy", "hail"].includes(r) ? "rain" : ["snowy", "snowy-rainy"].includes(r) ? "snow" : "cloudy", ri = { s: "M41.0875 21.224C40.4398 17.9648 38.6815 15.0313 36.1125 12.9237C33.5435 10.816 30.3229 9.66488 27 9.66651C21.4608 9.66651 16.65 12.8098 14.2542 17.3907C11.4355 17.6995 8.83007 19.0382 6.93769 21.1499C5.0453 23.2616 3.99919 25.9976 4 28.8332C4 31.8832 5.2116 34.8082 7.36827 36.9649C9.52494 39.1216 12.45 40.3332 15.5 40.3332H40.4167C41.6752 40.3332 42.9213 40.0853 44.084 39.6037C45.2468 39.1221 46.3032 38.4162 47.1931 37.5263C48.083 36.6364 48.7889 35.5799 49.2705 34.4172C49.7521 33.2545 50 32.0083 50 30.7498C50 25.6898 46.0708 21.5882 41.0875 21.224Z", sp: "M41.025 27.045C40.5181 24.4943 39.142 22.1985 37.1315 20.5491C35.121 18.8996 32.6005 17.9987 30 18C25.665 18 21.9 20.46 20.025 24.045C17.8191 24.2867 15.7801 25.3344 14.2991 26.987C12.8181 28.6396 11.9994 30.7809 12 33C12 35.3869 12.9482 37.6761 14.636 39.364C16.3239 41.0518 18.6131 42 21 42H40.5C41.4849 42 42.4602 41.806 43.3701 41.4291C44.2801 41.0522 45.1069 40.4997 45.8033 39.8033C46.4997 39.1069 47.0522 38.2801 47.4291 37.3701C47.806 36.4602 48 35.4849 48 34.5C48 30.54 44.925 27.33 41.025 27.045Z", lp: "M70.8016 48.008C69.9751 43.8493 67.7316 40.1062 64.4536 37.4168C61.1755 34.7275 57.0661 33.2587 52.8261 33.2607C45.7581 33.2607 39.6196 37.2716 36.5625 43.1167C32.9659 43.5108 29.6414 45.219 27.2267 47.9135C24.8121 50.608 23.4772 54.0991 23.4783 57.7173C23.4783 61.609 25.0243 65.3414 27.7761 68.0933C30.528 70.8452 34.2604 72.3912 38.1522 72.3912H69.9456C71.5515 72.3912 73.1416 72.0749 74.6252 71.4604C76.1088 70.8458 77.4568 69.9451 78.5923 68.8096C79.7278 67.6741 80.6286 66.3261 81.2431 64.8425C81.8576 63.3589 82.1739 61.7688 82.1739 60.1629C82.1739 53.7064 77.1603 48.4727 70.8016 48.008Z", lc: "M65.3723 37.5398C64.4356 32.8266 61.8929 28.5843 58.1778 25.5364C54.4627 22.4885 49.8054 20.8238 45 20.8262C36.9897 20.8262 30.0326 25.3718 26.5679 31.9963C22.4918 32.4429 18.724 34.3788 15.9874 37.4326C13.2508 40.4864 11.738 44.443 11.7391 48.5436C11.7391 52.9542 13.4913 57.1842 16.6101 60.3031C19.7289 63.4219 23.9589 65.174 28.3696 65.174H64.4022C66.2221 65.174 68.0243 64.8155 69.7057 64.1191C71.3871 63.4226 72.9149 62.4018 74.2018 61.1149C75.4887 59.828 76.5095 58.3002 77.2059 56.6188C77.9024 54.9374 78.2609 53.1353 78.2609 51.3153C78.2609 43.9979 72.5788 38.0664 65.3723 37.5398Z", lr: "M62.9755 28.4431C62.149 24.2844 59.9055 20.5412 56.6275 17.8519C53.3494 15.1626 49.24 13.6937 45 13.6958C37.9321 13.6958 31.7935 17.7067 28.7364 23.5518C25.1398 23.9459 21.8153 25.654 19.4006 28.3485C16.986 31.043 15.6511 34.5342 15.6522 38.1523C15.6522 42.0441 17.1982 45.7765 19.9501 48.5284C22.7019 51.2802 26.4343 52.8262 30.3261 52.8262H62.1196C63.7254 52.8262 65.3155 52.5099 66.7991 51.8954C68.2827 51.2809 69.6307 50.3802 70.7662 49.2447C71.9017 48.1092 72.8025 46.7611 73.417 45.2775C74.0315 43.7939 74.3478 42.2038 74.3478 40.598C74.3478 34.1415 69.3342 28.9078 62.9755 28.4431Z" }, js = {
  s: ["M21.0459 6.11182C19.2847 8.44583 18.2402 11.3513 18.2402 14.5005C18.2405 22.199 24.4811 28.4398 32.1797 28.4399C34.9446 28.4399 37.5211 27.634 39.6885 26.2456C38.1734 34.0818 31.2788 40.0005 23 40.0005C13.6113 40.0005 6.00026 32.3891 6 23.0005C6 14.2725 12.5775 7.08102 21.0459 6.11182Z", 6.11, 40],
  l: ["M41.1747 11.959C37.7298 16.5251 35.6875 22.2086 35.6874 28.3691C35.6874 43.4321 47.8979 55.6435 62.9608 55.6436C68.3701 55.6436 73.411 54.0676 77.6512 51.3516C74.6865 66.6826 61.197 78.2607 44.9999 78.2607C26.6305 78.2607 11.7391 63.3694 11.7391 45C11.7392 27.9244 24.6071 13.8562 41.1747 11.959Z", 11.96, 78.26],
  sp: ["M16.6201 5.0791C15.3771 6.72655 14.6397 8.7772 14.6396 11C14.6396 16.4345 19.046 20.8398 24.4805 20.8398C26.4326 20.8398 28.2502 20.2686 29.7803 19.2881C28.7119 24.821 23.8449 29 18 29C11.3726 29 6 23.6274 6 17C6 10.8393 10.6426 5.76349 16.6201 5.0791Z", 5.08, 29],
  lp: ["M32.5175 9.93848C30.0859 13.1616 28.6435 17.1729 28.6434 21.5215C28.6434 32.1541 37.2628 40.7733 47.8954 40.7734C51.7136 40.7734 55.2724 39.6622 58.2655 37.7451C56.1724 48.5666 46.6506 56.7391 35.2177 56.7393C22.251 56.7393 11.7391 46.2274 11.7391 33.2607C11.7393 21.2073 20.8226 11.2776 32.5175 9.93848Z", 9.94, 56.74]
}, Bc = (r, n) => '<path class="' + n + '" d="' + r + '"/>', g1 = (r, n) => ' style="animation-delay:-' + Math.round(r * 137 % n) + 'ms"', no = (r, n, i, l) => {
  const u = i * 0.2687;
  return '<path class="wbTwinkle" fill="#fff"' + (l < 1 ? ' opacity="' + l + '"' : "") + g1(r, 2400) + ' d="M' + r + " " + (n - i) + "L" + (r + u) + " " + (n - u) + "L" + (r + i) + " " + n + "L" + (r + u) + " " + (n + u) + "L" + r + " " + (n + i) + "L" + (r - u) + " " + (n + u) + "L" + (r - i) + " " + n + "L" + (r - u) + " " + (n - u) + 'Z"/>';
}, hh = ([r, n, i], l) => '<path class="wbMoonPath" d="' + r + '" fill="url(#' + l + ')"/><defs><linearGradient id="' + l + '" x1="0" y1="' + n + '" x2="0" y2="' + i + '" gradientUnits="userSpaceOnUse"><stop stop-color="#FFF4C7"/><stop offset="1" stop-color="#F2C95E"/></linearGradient></defs>', b1 = (r, n) => n ? '<circle class="wbSunDisc" cx="45" cy="45" r="33.26" fill="url(#' + r + ')"/><defs><linearGradient id="' + r + '" x1="12" y1="8.5" x2="67" y2="73.5" gradientUnits="userSpaceOnUse"><stop offset=".653" stop-color="#FFE100"/><stop offset="1" stop-color="#F2C159"/></linearGradient></defs>' : '<circle class="wbSunDisc" cx="23" cy="23" r="17" fill="url(#' + r + ')"/><defs><linearGradient id="' + r + '" x1="23" y1="6" x2="23" y2="40" gradientUnits="userSpaceOnUse"><stop offset=".606" stop-color="#FFE100"/><stop offset="1" stop-color="#FFAA00"/></linearGradient></defs>', v1 = (r) => (r ? ["29.35", "43.04", "56.74"].map((n, i) => '<g class="wbDrop" style="animation-delay:-' + i * 317 + 'ms"><rect class="wbAccent" x="' + n + '" y="60.65" width="5.87" height="15.65" rx="2.93" transform="rotate(12 ' + n + ' 60.65)"/></g>') : [19, 26, 33].map((n, i) => '<g class="wbDrop" style="animation-delay:-' + i * 317 + 'ms"><rect class="wbAccent" width="3.03" height="9.41" rx="1.51" transform="matrix(0.9698 0.244 -0.1768 0.9843 ' + n + ' 38)"/></g>')).join(""), w1 = (r) => (r ? [[33.67, 67.67], [47.67, 64.67], [61.67, 67.67], [40.67, 77.67], [54.67, 77.67]] : [[21.2, 42.2], [29.2, 40.2], [37.2, 42.2], [25.2, 48.2], [33.2, 48.2]]).map(([n, i], l) => '<circle class="wbFlake" style="animation-delay:-' + l * 640 + 'ms" cx="' + n + '" cy="' + i + '" r="' + (r ? 3.67 : 2.2) + '" fill="#fff"/>').join("");
function y1(r, n, i, l) {
  const u = (b) => '<g filter="url(#' + l + '-sh)">' + b + "</g>";
  return r === "clear" ? n ? u(hh(i ? js.l : js.s, l)) + (i ? no(70, 20, 5.83, 1) + no(78.33, 41.67, 3.75, 0.8) + no(60, 71.67, 3.33, 0.6) : no(42, 12, 3.5, 1) + no(47, 25, 2.25, 0.8) + no(36, 43, 2, 0.6)) : u(b1(l, i)) : r === "partly" ? u(n ? hh(i ? js.lp : js.sp, l) : i ? '<circle class="wbSunDisc" cx="35.22" cy="33.26" r="23.48" fill="#FFE100"/>' : '<circle class="wbSunDisc" cx="18" cy="17" r="12" fill="#FFE100"/>') + u(Bc(i ? ri.lp : ri.sp, n ? "wbCloudLight" : "wbBright")) + (n ? i ? no(73.33, 16.67, 4.17, 0.9) : no(44, 10, 2.5, 0.9) : "") : r === "cloudy" ? u(Bc(i ? ri.lc : ri.s, n ? "wbCloudLight" : "wbBright")) + (n ? i ? no(15, 15, 3.75, 0.8) + no(76.67, 13.33, 2.92, 0.6) : no(9, 9, 2.25, 0.8) + no(46, 8, 1.75, 0.6) : "") : u(Bc(i ? ri.lr : ri.s, "wbCloudLight")) + (r === "rain" ? v1(i) : w1(i));
}
const x1 = (r, n) => '<defs><filter id="' + r + '-sh" x="-25%" y="-25%" width="150%" height="160%"><feDropShadow dx="0" dy="' + (n ? 1.6 : 1) + '" stdDeviation="' + (n ? 1.8 : 1.1) + '" flood-color="#1c1208" flood-opacity=".22"/></filter></defs>';
function Eu(r, n, i, l) {
  let u = m1(r);
  const b = u === "night" || !!i;
  u === "night" && (u = "clear");
  const m = n ? 90 : 54;
  return { k: u, night: b, svg: '<svg viewBox="0 0 ' + m + " " + m + '">' + x1(l, n) + y1(u, b, n, l) + "</svg>" };
}
const M1 = [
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
], zs = (r, n) => (M1[n % 8 * 8 + r % 8] + 0.5) / 64, Lo = (r) => [parseInt(r.slice(1, 3), 16), parseInt(r.slice(3, 5), 16), parseInt(r.slice(5, 7), 16)], ma = (r, n, i) => [Math.round(r[0] + (n[0] - r[0]) * i), Math.round(r[1] + (n[1] - r[1]) * i), Math.round(r[2] + (n[2] - r[2]) * i)], Gi = (r) => r < 0 ? 0 : r > 1 ? 1 : r, uh = (r, n) => {
  let i = r * 374761393 + n * 668265263 ^ 1540483477;
  return i = Math.imul(i ^ i >>> 13, 1274126177), ((i ^ i >>> 16) >>> 0) / 4294967296;
}, _n = [255, 255, 255], xa = Lo("#26221e"), fh = Lo("#0288d1"), k1 = Lo("#01579b"), Pc = Lo(co.cloudDay), Rc = Lo(co.cloudNight), Gs = Lo(co.dusk), Hc = Lo(co.sunEdge), S1 = Lo(co.sun), _1 = 10, mh = 0.3, gr = 56, Bu = 21;
function C1(r) {
  const n = Array.from({ length: Bu }, () => new Array(gr).fill(void 0)), i = (m, y, T) => {
    n[y][m] = T;
  }, l = ma(Gs, xa, 0.35), u = ma(xa, _n, 0.22);
  for (let m = 0; m <= 6; m++) {
    const y = m < 2 ? gr - 2 : gr - 1;
    for (let T = 6 - m; T <= y; T++) i(T, m, m < 2 ? l : m === 6 ? u : xa);
  }
  const b = [Gs, Hc, Rc, Lo(co.skyRainDay), ma(Gs, xa, 0.2), ma(r, xa, 0.35)];
  [2, 3, 2, 3, 3].forEach((m, y) => {
    const T = 9 + y * 6;
    for (let E = 0; E < m; E++) {
      const _ = b[(y * 2 + E * 3) % b.length];
      for (let D = T; D < T + 5; D++)
        i(D, 7 + E * 2, ma(_, xa, 0.12)), i(D, 8 + E * 2, E === m - 1 ? ma(_, _n, 0.3) : _);
      i(T + 5, 7 + E * 2, xa), i(T + 5, 8 + E * 2, xa);
    }
  });
  for (let m = 7; m <= 12; m++) i(5, m, xa);
  i(5, 13, Hc);
  for (let m = 7; m <= 14; m++) for (let y = 42; y <= 51; y++) i(y, m, y === 51 ? Rc : Pc);
  for (let m = 43; m <= 50; m += 2)
    i(m, 12, xa), i(m, 9, ma(xa, Pc, 0.4));
  for (let m = 40; m <= 53; m++) i(m, 14, m === 40 || m === 53 ? Rc : Pc);
  for (let m = 15; m <= 18; m++) for (let y = 46; y <= 49; y++) i(y, m, m === 18 ? xa : m === 16 ? Hc : Gs);
  for (let m = 15; m <= 19; m++) i(44, m, xa);
  return i(44, 20, S1), n;
}
function A1(r, n, i, l) {
  const u = Math.max(1, Math.round(r)), b = Math.max(1, Math.round(n)), m = new Uint8ClampedArray(u * b * 4), y = Lo(l.skyClearDay), T = Lo(l.skyFogDay), E = C1(y), _ = Math.round(b * 0.55), D = Gi(1 - Math.log(i / mh) / Math.log(_1 / mh)), W = ma(y, T, D), k = (O) => Gi((O - 0.1) / 0.9), U = Gi((1 - Math.exp(-2 / i) - 0.2) / 0.8), K = Math.round(u / 2 - gr / 2), j = _ + 3;
  for (let O = 0; O < b; O++) {
    const et = j - 1 - O, ot = O - j;
    for (let ft = 0; ft < u; ft++) {
      const tt = ft - K;
      let q, z;
      const nt = et >= 0 && et < Bu && tt >= 0 && tt < gr ? E[et][tt] : void 0;
      if (nt)
        q = nt, z = U;
      else if (et >= 0 && et <= 1 && tt >= 4 - et && tt <= 5 - et)
        q = ma(_n, fh, 0.15), z = U;
      else if (O < _) {
        const dt = Gi(((O + 0.5) / _ - 0.15) / 0.85) * 3, $ = Math.min(3, Math.floor(dt + zs(ft + 2, O + 5)));
        q = ma(W, _n, $ * 0.1), z = D * 0.95;
      } else {
        const dt = (O - _ + 0.5) / (b - _), $ = Math.min(1.5, 6e-3 / (dt * dt)), Wt = Gi(dt * 1.4) * 3, Z = Math.min(3, Math.floor(Wt + zs(ft + 1, O + 6)));
        q = ma(fh, k1, Z / 3);
        const it = 1 + Math.round(dt * 7), ct = Math.floor(ft / (it * 3)), xt = 0.06 + 0.16 * dt, N = ft % (it * 3) < it;
        N && uh(ct, O) < xt ? q = ma(q, _n, 0.18 + 0.1 * (1 - dt)) : N && dt > 0.5 && uh(ct, O - 1) < xt && (q = ma(q, xa, 0.12)), z = k(1 - Math.exp(-$ / i)), ot === 0 && tt >= 3 && tt <= 8 ? (q = ma(q, _n, tt < 6 ? 0.8 : 0.45), z = U) : ot >= 0 && ot <= 2 && tt >= gr && tt < gr + 40 ? ((1 - (tt - gr) / 40) * (ot === 1 ? 0.9 : 0.5) > zs(ft, O + 3) && (q = ma(q, _n, 0.5)), z = U) : ot === 0 && tt >= 6 && tt < gr && (q = ma(q, xa, tt % 2 === 0 ? 0.35 : 0.2), z = U);
      }
      const bt = z > zs(ft, O) ? T : q, Dt = (O * u + ft) * 4;
      m[Dt] = bt[0], m[Dt + 1] = bt[1], m[Dt + 2] = bt[2], m[Dt + 3] = 255;
    }
  }
  return { data: m, w: u, h: b };
}
const L1 = {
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
}, T1 = 1.6;
function D1(r, n) {
  const i = r ? L1[String(r).toUpperCase()] : void 0;
  if (!i || !(n > 0)) return;
  const l = (b) => Math.abs(Math.log(b[2] / n)), u = i.reduce((b, m) => l(m) < l(b) ? m : b);
  return l(u) <= Math.log(T1) ? { from: u[0], to: u[1], km: u[2] } : void 0;
}
const E1 = (r, n) => n === "mi" ? r * 1.609344 : n === "m" ? r / 1e3 : n === "ft" ? r * 3048e-7 : n === "yd" ? r * 9144e-7 : r, B1 = (r) => r < 1 ? "very_poor" : r < 4 ? "poor" : r < 10 ? "moderate" : r < 20 ? "good" : r < 40 ? "very_good" : "excellent", Ve = {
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
}, je = { standard: "cubic-bezier(.2,0,0,1)", land: "cubic-bezier(.34,1.46,.64,1)", spring: "cubic-bezier(.2,1.2,.4,1)", soft: "cubic-bezier(.4,0,.2,1)", exit: "cubic-bezier(.4,0,1,1)" }, Ue = () => {
  var r;
  return !!((r = window.matchMedia) != null && r.call(window, "(prefers-reduced-motion: reduce)").matches);
};
function P1() {
  const { pivot: r, slider: n, iconbtn: i, warp: l, outline: u } = Ve;
  return [
    ["--pv-persp", r.persp + "px"],
    ["--pv-shine", r.shine / 100],
    ["--pv-size", r.size + "%"],
    ["--pv-ret", r.ret + "ms"],
    ["--pv-ease", je[r.ease]],
    ["--ab-blur", n.glow + "px"],
    ["--ab-spread", n.spread + "px"],
    ["--ab-str", n.strength + "%"],
    ["--ab-blur2", n.glow + n.hold + "px"],
    ["--ab-spread2", n.spread + n.hold / 4 + "px"],
    ["--ab-str2", n.holdStrength + "%"],
    ["--ab-grow", "scaleY(" + (1 + (n.grow / 100 - 1) * 3) + ")"],
    ["--ab-in", n.ein + "ms"],
    ["--ab-out", n.eout + "ms"],
    ["--ab-ease", je[n.ease]],
    ["--ih-s", i.scale / 100],
    ["--ih-p", i.press / 100],
    ["--ih-dur", i.dur + "ms"],
    ["--ih-ease", je[i.ease]],
    ["--ih-tint", "8%"],
    ["--wc-dur", l.cdur + "ms"],
    ["--wc-delay", l.cdelay + "ms"],
    ["--wc-ease", je[l.ease]],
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
const Oc = ":is(button.primary,button.pill,.hcBtn,.wbRangeBtn,.activityRow.tap,.hcRow,a.hcRow)", R1 = "#homeView :is(.tfAreaPanel,.tfRoomTile.tfBoardItem)", H1 = 300, ol = (r) => Math.min(1, H1 / Math.max(1, r)), Nc = (r, n) => 1 + (n / 100 - 1) * ol(r.offsetWidth);
function O1(r, n) {
  n.style.cssText += ";" + P1();
  let i = null;
  const l = (_) => {
    _.classList.remove("mvMoving", "mvLit"), _.style.setProperty("--rx", "0deg"), _.style.setProperty("--ry", "0deg"), _.style.setProperty("--sc", 1), _._down = !1;
  };
  r.addEventListener("pointermove", (_) => {
    var O, et;
    const D = _.pointerType === "touch" || Ue() ? null : (et = (O = _.target).closest) == null ? void 0 : et.call(O, Oc);
    if (i && i !== D && l(i), i = D, !D || D.disabled) return;
    const W = Ve.pivot, k = D.getBoundingClientRect(), U = (_.clientX - k.left) / k.width, K = (_.clientY - k.top) / k.height, j = 1;
    D.classList.add("mvPv", "mvMoving", "mvLit"), D.style.setProperty("--pv-persp", W.persp / ol(Math.max(D.offsetWidth, D.offsetHeight)) + "px"), D.style.setProperty("--ry", (j * (U - 0.5) * 2 * W.tilt * ol(D.offsetWidth)).toFixed(3) + "deg"), D.style.setProperty("--rx", (j * -(K - 0.5) * 2 * W.tilt * ol(D.offsetHeight)).toFixed(3) + "deg"), D.style.setProperty("--mx", (U * 100).toFixed(1) + "%"), D.style.setProperty("--my", (K * 100).toFixed(1) + "%"), D._down || D.style.setProperty("--sc", Nc(D, W.lift));
  }, { passive: !0 }), r.addEventListener("pointerout", (_) => {
    i && !i.contains(_.relatedTarget) && (l(i), i = null);
  }), r.addEventListener("pointerdown", (_) => {
    var W, k;
    const D = Ue() ? null : (k = (W = _.target).closest) == null ? void 0 : k.call(W, Oc);
    D && (D._down = !0, D.classList.add("mvPv"), D.classList.remove("mvMoving"), D.style.setProperty("--sc", Nc(D, Ve.pivot.press)));
  }), r.addEventListener("pointerup", (_) => {
    var W, k;
    const D = (k = (W = _.target).closest) == null ? void 0 : k.call(W, Oc);
    D && (D._down = !1, D.style.setProperty("--sc", _.pointerType === "touch" ? 1 : Nc(D, Ve.pivot.lift)));
  });
  let u = null;
  r.addEventListener("pointerover", (_) => {
    var D, W, k;
    _.pointerType !== "touch" && ((k = (W = (D = _.target).closest) == null ? void 0 : W.call(D, ".tfBar")) == null || k.classList.add("mvHover"));
  }), r.addEventListener("pointerout", (_) => {
    var W, k;
    const D = (k = (W = _.target).closest) == null ? void 0 : k.call(W, ".tfBar");
    D && !D.contains(_.relatedTarget) && D !== u && D.classList.remove("mvHover");
  }), r.addEventListener("pointerdown", (_) => {
    var W, k;
    const D = (k = (W = _.target).closest) == null ? void 0 : k.call(W, ".tfBar");
    D && (u = D, D.classList.add("mvHold"));
  });
  const b = (_) => {
    if (!u) return;
    u.classList.remove("mvHold");
    const D = u.getBoundingClientRect();
    (_.pointerType === "touch" || _.clientX < D.left || _.clientX > D.right || _.clientY < D.top || _.clientY > D.bottom) && u.classList.remove("mvHover"), u = null;
  };
  window.addEventListener("pointerup", b, !0), window.addEventListener("pointercancel", b, !0), r.addEventListener("focusin", (_) => {
    var D, W;
    (W = (D = _.target).matches) != null && W.call(D, ".tfBar:focus-visible") && _.target.classList.add("mvHover");
  }), r.addEventListener("focusout", (_) => {
    var D;
    (D = _.target.classList) == null || D.remove("mvHover", "mvHold");
  }), r.addEventListener("keydown", (_) => {
    var W, k;
    const D = (k = (W = _.target).closest) == null ? void 0 : k.call(W, ".tfBar");
    !D || !["ArrowRight", "ArrowUp", "ArrowLeft", "ArrowDown", "PageUp", "PageDown", "Home", "End"].includes(_.key) || (D.classList.add("mvHold"), clearTimeout(D._k), D._k = setTimeout(() => D.classList.remove("mvHold"), 350));
  }), r.addEventListener("click", (_) => {
    var W, k;
    const D = (k = (W = _.target).closest) == null ? void 0 : k.call(W, "button.tfIcon[data-act]");
    D && N1(D);
  });
  let m = null;
  const y = (_, D, W) => {
    _.querySelector(":scope>.mvEdge") || _.insertAdjacentHTML("afterbegin", '<span class="mvEdgeFill" aria-hidden="true"></span><span class="mvEdge" aria-hidden="true"><i></i></span>');
    const k = _.getBoundingClientRect(), U = k.width / 2, K = k.height / 2, j = D.clientX - k.left - U, O = D.clientY - k.top - K, et = j ? U / Math.abs(j) : 1 / 0, ot = O ? K / Math.abs(O) : 1 / 0, ft = Math.min(Math.max(1 / Math.min(et, ot), 0), 1);
    let tt = Math.atan2(O, j) * 180 / Math.PI + 90;
    tt < 0 && (tt += 360);
    const q = W ? 100 : ft * 100;
    _.style.setProperty("--edge-proximity", q.toFixed(3)), _.style.setProperty("--cursor-angle", tt.toFixed(3) + "deg"), _.classList.toggle("mvLitEdge", W || q >= Ve.outline.lightAt);
  }, T = (_) => {
    _.classList.remove("mvLitEdge"), _.style.setProperty("--edge-proximity", "0"), _._down = !1;
  }, E = (_) => {
    var W;
    const D = (W = _.closest) == null ? void 0 : W.call(_, R1);
    return D && !n.classList.contains("tfEditing") ? D : null;
  };
  r.addEventListener("pointermove", (_) => {
    if (_.pointerType === "touch") return;
    const D = E(_.target);
    m && m !== D && T(m), m = D, D && !D._down && y(D, _, !1);
  }, { passive: !0 }), r.addEventListener("pointerout", (_) => {
    m && !m.contains(_.relatedTarget) && (T(m), m = null);
  }), r.addEventListener("pointerdown", (_) => {
    const D = E(_.target);
    D && Ve.outline.press && (D._down = !0, y(D, _, !0));
  }), r.addEventListener("pointerup", (_) => {
    const D = E(_.target);
    D && (D._down = !1, _.pointerType === "touch" ? T(D) : y(D, _, !1));
  }), new MutationObserver((_) => {
    var D;
    for (const W of _) {
      const k = W.target;
      if (W.type === "attributes") {
        (D = k.classList) != null && D.contains("tfMoreBackdrop") && !k.hidden && W.oldValue !== null && gh(k);
        continue;
      }
      W.addedNodes.forEach((U) => {
        U.nodeType === 1 && U.classList.contains("tfMoreBackdrop") && !U.hidden && gh(U);
      });
    }
  }).observe(n, { childList: !0, subtree: !0, attributes: !0, attributeFilter: ["hidden"], attributeOldValue: !0 });
}
const Pu = (r) => r.closest("[data-k],.tfMore,.tfMorePair") || r.getRootNode();
function Ru(r, n) {
  const i = [];
  for (let l = r; l && l !== n && l.parentNode; l = l.parentNode) i.unshift([...l.parentNode.children].indexOf(l));
  return i;
}
const Hu = (r, n) => n.reduce((i, l) => i == null ? void 0 : i.children[l], r);
function N1(r) {
  var k;
  if (Ue() || r._warp) return;
  const n = Ve.warp, i = n.amount / 100, l = r.firstElementChild;
  if (!l) return;
  const u = { squash: { scale: 1 + 0.35 * i + " " + (1 - 0.55 * i) }, pinch: { scale: String(1 - 0.5 * i) }, twist: { rotate: 140 * i + "deg", scale: String(1 - 0.35 * i) }, flip: { rotate: "y 90deg" } }[n.style], b = "blur(" + 2 * i + "px)", m = r.getRootNode(), y = Pu(r), T = (k = y.dataset) == null ? void 0 : k.k, E = Ru(r, y), _ = r.getAttribute("aria-pressed") + "|" + r.dataset.act;
  r._warp = 1;
  const D = l.animate([{ scale: "1", rotate: "none", filter: "blur(0px)" }, { ...u, filter: b }], { duration: n.win, easing: je.exit, fill: "forwards" }), W = performance.now();
  D.finished.then(() => {
    const U = () => {
      var ft, tt;
      const K = T ? y.isConnected ? y : (ft = m.querySelector) == null ? void 0 : ft.call(m, '[data-k="' + CSS.escape(T) + '"]') : y, j = K && Hu(K, E);
      if (j === r && r.getAttribute("aria-pressed") + "|" + r.dataset.act === _ && performance.now() - W < 420) {
        requestAnimationFrame(U);
        return;
      }
      (((tt = j == null ? void 0 : j.matches) != null && tt.call(j, "button.tfIcon") ? j : r).firstElementChild || l).animate([{ ...u, filter: b }, { scale: "1", rotate: "none", filter: "blur(0px)" }], { duration: n.wout, easing: je[n.ease] }), D.cancel(), r._warp = 0;
    };
    U();
  });
}
const Ou = (r) => {
  let n = "M" + r[0][0].toFixed(1) + " " + r[0][1].toFixed(1);
  for (let i = 0; i < r.length - 1; i++) {
    const l = r[i - 1] || r[i], u = r[i], b = r[i + 1], m = r[i + 2] || b, y = [u[0] + (b[0] - l[0]) / 6, u[1] + (b[1] - l[1]) / 6], T = [b[0] - (m[0] - u[0]) / 6, b[1] - (m[1] - u[1]) / 6];
    n += "C" + y.map((E) => E.toFixed(1)).join(" ") + " " + T.map((E) => E.toFixed(1)).join(" ") + " " + b.map((E) => E.toFixed(1)).join(" ");
  }
  return n;
}, Nu = (r, n, i, l = "mvGrid") => [0, 1, 2].map((u) => {
  const b = (n + (i - n) * u / 2).toFixed(1);
  return '<line class="' + l + '" x1="0" x2="' + r + '" y1="' + b + '" y2="' + b + '"/>';
}).join("");
function Iu(r, n = r.querySelector(".mvLine"), i = r.querySelectorAll(".mvArea,.mvDot")) {
  if (Ue() || !(n != null && n.getTotalLength)) return;
  const l = Ve.graphs, u = n.getTotalLength();
  n.animate([{ strokeDasharray: u, strokeDashoffset: u }, { strokeDasharray: u, strokeDashoffset: 0 }], { duration: l.draw, easing: je.standard }), [...i].forEach((b, m) => b.animate([{ opacity: 0 }, { opacity: 1 }], { duration: l.draw * 0.6, delay: l.draw * 0.3 + m * 12, easing: je.standard, fill: "backwards" }));
}
function Ki(r, n, i, l, u) {
  if (r.getAnimations().forEach((_) => _.cancel()), r.style.left = l + "px", r.style.width = u + "px", Ue() || n === l && i === u) return;
  const b = Ve.tabs, m = b.stretch / 100, y = (_, D) => ({ left: _ + "px", width: D + "px" }), E = l > n ? y(n + (l - n) * (0.15 * (1 - m)), l + u - (n + (l - n) * (0.15 * (1 - m)))) : y(l, n + i - l - (n - l) * (0.15 * (1 - m)));
  r.animate([y(n, i), { offset: 0.5, ...E }, y(l, u)], { duration: b.dur, easing: je.standard });
}
function I1(r) {
  const n = ":is(.themeChoice,.wbSegments,.tfHeightTabs,.hcSeg,.tfSeg)", i = (u) => u.querySelector(':scope>[aria-pressed="true"],:scope>[aria-checked="true"],:scope>.active'), l = (u, b) => b ? [...u.children].indexOf(b) : -1;
  r.addEventListener("click", (u) => {
    var et, ot, ft;
    const b = (ot = (et = u.target).closest) == null ? void 0 : ot.call(et, n + ">button"), m = b == null ? void 0 : b.parentElement;
    if (!m || Ue() || b.disabled) return;
    const y = i(m);
    if (!y || y === b) return;
    const T = l(m, y), E = m.getBoundingClientRect(), _ = y.getBoundingClientRect(), D = getComputedStyle(y).borderRadius, W = m.getRootNode(), k = Pu(m), U = (ft = k.dataset) == null ? void 0 : ft.k, K = Ru(m, k), j = performance.now(), O = () => {
      var $, Wt, Z;
      const tt = U && !k.isConnected ? ($ = W.querySelector) == null ? void 0 : $.call(W, '[data-k="' + CSS.escape(U) + '"]') : k, q = tt && Hu(tt, K), z = (Wt = q == null ? void 0 : q.matches) != null && Wt.call(q, n) ? i(q) : null;
      if (!z || l(q, z) === T) {
        performance.now() - j < 700 && requestAnimationFrame(O);
        return;
      }
      const nt = q.getBoundingClientRect(), bt = z.getBoundingClientRect(), Dt = getComputedStyle(z);
      (Z = q.querySelector(":scope>.mvSegInd")) == null || Z.remove();
      const dt = document.createElement("span");
      dt.className = "mvSegInd", dt.style.cssText = "top:" + (bt.top - nt.top - q.clientTop) + "px;height:" + bt.height + "px;border-radius:" + D + ";background:" + Dt.backgroundColor + ";box-shadow:" + Dt.boxShadow, getComputedStyle(q).position === "static" && (q.style.position = "relative"), q.prepend(dt), q.classList.add("mvSegMoving"), Ki(dt, _.left - E.left - q.clientLeft, _.width, bt.left - nt.left - q.clientLeft, bt.width), clearTimeout(q._seg), q._seg = setTimeout(() => {
        dt.remove(), q.classList.remove("mvSegMoving");
      }, Ve.tabs.dur + 20);
    };
    requestAnimationFrame(O);
  }, !0);
}
const Fu = (r) => getComputedStyle(r).placeItems.startsWith("end");
function gh(r) {
  const n = r.firstElementChild;
  if (Ue() || !n || n.classList.contains("still")) return;
  const i = Ve.dialog;
  r.animate([{ opacity: 0, backdropFilter: "blur(0px)" }, { opacity: 1, backdropFilter: "blur(" + i.blur + "px)" }], { duration: i.open, easing: je.standard }), n.style.animation = "none", n.animate(Fu(r) ? [{ transform: "translateY(100%)" }, { transform: "none" }] : [{ opacity: 0, transform: "scale(" + i.from / 100 + ")" }, { opacity: 1, transform: "none" }], { duration: i.open, easing: je[i.ease] }), [...(n.classList.contains("tfMorePair") && n.querySelector(".tfMore") || n).children].forEach((u, b) => u.animate([{ opacity: 0 }, { opacity: 1 }], { duration: i.open * 0.6, delay: i.open * 0.35 + b * 40, easing: je.standard, fill: "backwards" }));
}
function F1(r, n) {
  const i = r == null ? void 0 : r.firstElementChild;
  if (Ue() || !i || r.hidden || r._closing) {
    n();
    return;
  }
  const l = Ve.dialog;
  r._closing = !0, r.style.pointerEvents = "none", r.animate([{ opacity: 1, backdropFilter: "blur(" + l.blur + "px)" }, { opacity: 0, backdropFilter: "blur(0px)" }], { duration: l.close, easing: je.exit, fill: "forwards" });
  const u = i.animate(Fu(r) ? [{ transform: "none" }, { transform: "translateY(100%)" }] : [{ opacity: 1, transform: "none" }, { opacity: 0, transform: "scale(" + l.from / 100 + ")" }], { duration: l.close, easing: je.exit, fill: "forwards" });
  let b = !1;
  const m = () => {
    b || (b = !0, r._closing = !1, r.style.pointerEvents = "", r.getAnimations().forEach((y) => y.cancel()), i.getAnimations().forEach((y) => y.cancel()), n());
  };
  u.finished.then(m, m), setTimeout(m, l.close + 80);
}
const W1 = '<span class="mvTick" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M20 6L9 17L4 12" pathLength="1"/></svg></span>';
function q1(r, n) {
  r.replaceChildren(), r.insertAdjacentHTML("afterbegin", W1), r.appendChild(Object.assign(document.createElement("span"), { className: "mvToastText", textContent: n }));
}
function V1(r) {
  if (Ue()) return;
  const n = Ve.confirm;
  r.animate([{ opacity: 0, translate: "0 18px" }, { opacity: 1, translate: "0 0" }], { duration: n.dur, easing: je.spring });
  const i = r.querySelector(".mvTick path");
  i && n.draw && i.animate([{ strokeDasharray: "1", strokeDashoffset: "1" }, { strokeDasharray: "1", strokeDashoffset: "0" }], { duration: 420, delay: n.dur * 0.5, easing: je.standard, fill: "backwards" });
}
const Ic = (r, n, i, l, u = 1) => (r + n * i * u) * Math.pow(l, u);
function Fc(r) {
  const n = Ve.drag.squash / 100;
  !r || Ue() || !n || r.animate([{ transform: "scale(" + (1 + n * 0.4) + "," + (1 - n) + ")" }, { transform: "scale(" + (1 - n * 0.1) + "," + (1 + n * 0.24) + ")" }, { transform: "none" }], { duration: 340, easing: "ease-out" });
}
function bh(r) {
  if (!r || Ue()) return;
  const n = Ve.expand;
  [...r.children].slice(1).forEach((i, l) => i.animate([{ opacity: 0, transform: "translateY(6px)" }, { opacity: 1, transform: "none" }], { duration: 260, delay: n.delay + l * n.stagger, easing: "cubic-bezier(.2,0,0,1)", fill: "backwards" }));
}
const ea = 6e4, pe = 36e5, Ha = 864e5, Xi = 1440, j1 = 6, z1 = 10 * ea, vh = 3, G1 = 3, $s = { day: [6, 22], waking: [7, 23], all: [0, 24] }, $1 = [[-5, [91, 141, 239]], [5, [79, 195, 230]], [12, [95, 211, 160]], [18, [255, 211, 77]], [24, [255, 159, 67]], [30, [255, 91, 79]]], U1 = "M6.5 18.5h11a4 4 0 0 0 .4-7.98 5.5 5.5 0 0 0-10.6-1.1A4.5 4.5 0 0 0 6.5 18.5Z", wh = (r, n, i, l) => '<circle cx="' + r + '" cy="' + n + '" r="' + i + '"/><path d="' + [0, 45, 90, 135, 180, 225, 270, 315].map((u) => {
  const b = Math.cos(u * Math.PI / 180), m = Math.sin(u * Math.PI / 180), y = i + 2, T = i + 2 + l;
  return "M" + (r + b * y).toFixed(2) + " " + (n + m * y).toFixed(2) + "L" + (r + b * T).toFixed(2) + " " + (n + m * T).toFixed(2);
}).join("") + '"/>', cr = (r) => '<path d="' + U1 + '"' + (r ? ' transform="' + r + '"' : "") + "/>", dr = (r) => '<path d="' + r + '"/>', yh = '<path d="M19.5 14.5A7.5 7.5 0 1 1 9.5 4.5a6 6 0 0 0 10 10Z"/>';
function Y1(r, n) {
  const i = "translate(0,-3)";
  switch (r) {
    case "sunny":
      return n ? yh : wh(12, 12, 4, 2.5);
    case "clear-night":
      return yh;
    case "partlycloudy":
      return (n ? '<path d="M11.5 9.5A4.5 4.5 0 1 1 6 4a3.6 3.6 0 0 0 5.5 5.5Z"/>' : wh(7.5, 7.5, 2.6, 1.4)) + cr("translate(3.6,3) scale(.85)");
    case "cloudy":
      return cr();
    case "fog":
      return dr("M4 8.5h16M3 12.5h18M5 16.5h14");
    case "rainy":
      return cr(i) + dr("M8.5 18.5 7.5 21M12.5 18.5l-1 2.5M16.5 18.5l-1 2.5");
    case "pouring":
      return cr(i) + dr("M7.5 18.5 6 22M11 18.5 9.5 22M14.5 18.5 13 22M18 18.5 16.5 22");
    case "snowy":
      return cr(i) + dr("M8 20h.01M12 21.5h.01M16 20h.01");
    case "snowy-rainy":
      return cr(i) + dr("M8.5 18.5 7.5 21M12 21h.01M16.5 18.5l-1 2.5");
    case "hail":
      return cr(i) + '<circle cx="8" cy="20.5" r="1"/><circle cx="12" cy="21.5" r="1"/><circle cx="16" cy="20.5" r="1"/>';
    case "lightning":
      return cr(i) + dr("M12.5 16 10.5 19.5h3l-2 3");
    case "lightning-rainy":
      return cr(i) + dr("M12.5 16 10.5 19.5h3l-2 3M7.5 18.5l-1 2.5M17.5 18.5l-1 2.5");
    case "windy":
    case "windy-variant":
      return dr("M3 8.5h10.5a2.5 2.5 0 1 0-2.5-2.5M3 12h15.5a2.5 2.5 0 1 1-2.5 2.5M3 15.5h8");
    default:
      return '<circle cx="12" cy="12" r="8"/>' + dr("M12 8v5M12 16h.01");
  }
}
const Wc = (r, n) => '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + Y1(r, n) + "</svg>", Z1 = /* @__PURE__ */ new Set(["rainy", "pouring", "lightning", "lightning-rainy", "hail", "snowy", "snowy-rainy"]), K1 = 30 * ea, X1 = 7, J1 = 3, xh = 1, Q1 = ea, tg = 15 * ea, eg = 5, he = {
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
}, cd = 7, hr = 256, ag = 3, Mh = 700, og = 1800, Wu = 5 * ea;
let Us = null, kh = 0, $i = null;
function rg() {
  return Us && Date.now() - kh < Wu ? Promise.resolve(Us) : $i || ($i = fetch("https://api.rainviewer.com/public/weather-maps.json").then((r) => r.ok ? r.json() : Promise.reject(new Error(String(r.status)))).then((r) => {
    var l, u;
    const n = (((l = r.radar) == null ? void 0 : l.past) || []).slice(-6), i = (((u = r.radar) == null ? void 0 : u.nowcast) || []).slice(0, ag);
    return Us = { host: r.host, frames: [...n.map((b) => ({ ...b, past: !0 })), ...i] }, kh = Date.now(), Us;
  }).finally(() => {
    $i = null;
  }), $i);
}
function ng(r, n, i, l) {
  const u = cd, b = 2 ** u, m = r * Math.PI / 180, y = (n + 180) / 360 * b * hr, T = (1 - Math.log(Math.tan(m) + 1 / Math.cos(m)) / Math.PI) / 2 * b * hr, E = y - i / 2, _ = T - l / 2, D = [];
  for (let W = Math.floor(E / hr); W <= Math.floor((E + i - 1) / hr); W++) for (let k = Math.floor(_ / hr); k <= Math.floor((_ + l - 1) / hr); k++)
    k < 0 || k >= b || D.push({ x: (W % b + b) % b, y: k, left: W * hr - E, top: k * hr - _ });
  return D;
}
const ig = {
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
}, sg = ["n", "nne", "ne", "ene", "e", "ese", "se", "sse", "s", "ssw", "sw", "wsw", "w", "wnw", "nw", "nnw"], lg = Object.keys(St.phases), cg = { low: "var(--success-color, #43a047)", moderate: "var(--warning-color, #ffa600)", high: "var(--orange-color, #ff9800)", very_high: "var(--error-color, #db4437)", extreme: "var(--purple-color, #926bc7)" }, Sh = { good: "var(--success-color, #43a047)", fair: "var(--lime-color, #cddc39)", moderate: "var(--warning-color, #ffa600)", poor: "var(--orange-color, #ff9800)", very_poor: "var(--error-color, #db4437)", extremely_poor: "var(--purple-color, #926bc7)" }, qu = [["good", 15], ["fair", 25], ["moderate", 37.5], ["poor", 50], ["very_poor", 75], ["extremely_poor", 1 / 0]], Ys = 100, _h = "µg/m³", dg = "weather_alerts.air_quality_pollen", ll = ["aqi", "pm25", "pm10", "nitrogen_dioxide", "ozone"], pg = { "m/s": 1, "km/h": 1 / 3.6, mph: 0.44704, kn: 0.514444, "ft/s": 0.3048 }, hg = [0.5, 1.6, 3.4, 5.5, 8, 10.8, 13.9, 17.2, 20.8, 24.5, 28.5, 32.7], ug = { hPa: 1, mbar: 1, kPa: 10, inHg: 33.8639, mmHg: 1.33322 }, fg = { daily: 1, hourly: 2 }, Tt = (r) => String(r ?? "").replace(/[&<>"']/g, (n) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[n]), ua = (r, n) => r.replace(/\{(\w+)\}/g, (i, l) => n[l] ?? ""), fr = (r) => '<svg class="wbIcon" viewBox="0 0 24 24" aria-hidden="true"><path d="' + r + '"/></svg>', Ch = /* @__PURE__ */ new Map();
function Vu(r) {
  let n = Ch.get(r);
  if (n === void 0) {
    const i = "http://www.w3.org/2000/svg", l = document.createElementNS(i, "svg"), u = document.createElementNS(i, "path");
    l.setAttribute("viewBox", "0 0 24 24"), l.style.cssText = "position:absolute;width:24px;height:24px;visibility:hidden;pointer-events:none", u.setAttribute("d", r), l.append(u), document.body.append(l);
    const b = u.getBBox();
    l.remove();
    const m = Math.max(b.width, b.height), y = m ? 26 * 24 / m : 0, T = y / 24;
    n = m ? "width:" + y.toFixed(2) + "px;height:" + y.toFixed(2) + "px;translate:" + ((12 - b.x - b.width / 2) * T).toFixed(2) + "px " + ((12 - b.y - b.height / 2) * T).toFixed(2) + "px" : "", Ch.set(r, n);
  }
  return n ? '<svg class="wbIcon" viewBox="0 0 24 24" aria-hidden="true" style="' + n + '"><path d="' + r + '"/></svg>' : fr(r);
}
const mg = () => {
  var r;
  return !!((r = window.matchMedia) != null && r.call(window, "(prefers-reduced-motion: reduce)").matches);
}, xe = (r) => r != null && r !== "" && Number.isFinite(Number(r)), Ah = /* @__PURE__ */ new Map(), Lh = /* @__PURE__ */ new Map(), qc = /* @__PURE__ */ new WeakMap(), gg = (r) => {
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
function re(r, n, i) {
  const l = Number(r);
  if (Number.isNaN(l)) return String(r);
  const u = (n == null ? void 0 : n.number_format) === "none", b = { maximumFractionDigits: 2, ...i, ...u ? { useGrouping: !1 } : {} }, m = u ? "en-US" : gg(n), y = JSON.stringify([m, b]);
  let T = Ah.get(y);
  if (!T) {
    try {
      T = new Intl.NumberFormat(m, b);
    } catch {
      T = new Intl.NumberFormat(void 0, b);
    }
    Ah.set(y, T);
  }
  return T.format(l);
}
const hd = (r) => {
  var n;
  return ((n = r == null ? void 0 : r.locale) == null ? void 0 : n.language) || (r == null ? void 0 : r.language) || void 0;
};
function bg(r) {
  if (!r) return (/* @__PURE__ */ new Date("January 1, 2023 22:00:00")).toLocaleString().includes("10");
  if (qc.has(r)) return qc.get(r);
  const n = r.time_format, i = n === "language" || n === "system" || !n ? (/* @__PURE__ */ new Date("January 1, 2023 22:00:00")).toLocaleString(n === "language" ? r.language : void 0).includes("10") : n === "12";
  return qc.set(r, i), i;
}
const ju = (r) => {
  var n, i;
  return ((n = r == null ? void 0 : r.locale) == null ? void 0 : n.time_zone) === "server" && ((i = r == null ? void 0 : r.config) != null && i.time_zone) ? r.config.time_zone : void 0;
};
function zu(r, n) {
  const i = JSON.stringify([r, n]);
  let l = Lh.get(i);
  if (!l) {
    try {
      l = new Intl.DateTimeFormat(r, n);
    } catch {
      l = new Intl.DateTimeFormat(void 0, { ...n, timeZone: void 0 });
    }
    Lh.set(i, l);
  }
  return l;
}
const ca = (r, n) => zu(hd(n), { hour: "numeric", minute: "2-digit", hourCycle: bg(n == null ? void 0 : n.locale) ? "h12" : "h23", timeZone: ju(n) }).format(r), Th = (r, n) => zu(hd(n), { weekday: "short", timeZone: ju(n) }).format(r), vg = (r, n) => r.toLocaleDateString(hd(n), { weekday: "narrow" }), De = (r, n) => xe(n) ? re(Math.round(Number(n)), r.locale) + "°" : "–", Nr = (r) => {
  const n = new Date(r);
  return n.setHours(0, 0, 0, 0), n;
}, ni = (r, n) => r.getFullYear() === n.getFullYear() && r.getMonth() === n.getMonth() && r.getDate() === n.getDate(), Ma = Math.PI / 180, wg = 2440588, yg = 2451545, cl = Ma * 23.4397, xg = 149598e3, Mg = -0.833 * Ma, kg = 0.133 * Ma, Dh = 5 * ea, Gu = (r) => r.getTime() / Ha - 0.5 + wg - yg, $u = (r, n) => Math.atan2(Math.sin(r) * Math.cos(cl) - Math.tan(n) * Math.sin(cl), Math.cos(r)), Uu = (r, n) => Math.asin(Math.sin(n) * Math.cos(cl) + Math.cos(n) * Math.sin(cl) * Math.sin(r)), Sg = (r, n) => Ma * (280.16 + 360.9856235 * r) - n, _g = (r, n, i) => Math.asin(Math.sin(n) * Math.sin(i) + Math.cos(n) * Math.cos(i) * Math.cos(r));
function Yu(r) {
  const n = Ma * (357.5291 + 0.98560028 * r), i = Ma * (1.9148 * Math.sin(n) + 0.02 * Math.sin(2 * n) + 3e-4 * Math.sin(3 * n)), l = n + i + Ma * 102.9372 + Math.PI;
  return { ra: $u(l, 0), dec: Uu(l, 0), dist: xg };
}
function Zu(r) {
  const n = Ma * (218.316 + 13.176396 * r), i = Ma * (134.963 + 13.064993 * r), l = Ma * (93.272 + 13.22935 * r), u = n + Ma * 6.289 * Math.sin(i), b = Ma * 5.128 * Math.sin(l);
  return { ra: $u(u, b), dec: Uu(u, b), dist: 385001 - 20905 * Math.cos(i) };
}
const Ku = (r, n, i, l) => {
  const u = Gu(n), b = r(u);
  return _g(Sg(u, Ma * -l) - b.ra, Ma * i, b.dec);
}, dl = (r, n, i) => Ku(Yu, r, n, i), Cg = (r, n, i) => Ku(Zu, r, n, i);
function Xu(r, n, i, l) {
  const u = {};
  let b = i.getTime(), m = r(i) - n;
  for (let y = b + Dh; y <= l.getTime(); y += Dh) {
    const T = r(new Date(y)) - n;
    if (m < 0 != T < 0) {
      const E = new Date(b + (y - b) * m / (m - T));
      T > 0 ? u.rise ?? (u.rise = E) : u.set ?? (u.set = E);
    }
    b = y, m = T;
  }
  return u;
}
const Ju = (r) => {
  const n = Nr(r);
  return [n, new Date(n.getTime() + Ha)];
}, Ag = (r, n, i) => Xu((l) => dl(l, n, i), Mg, ...Ju(r)), Lg = (r, n, i) => Xu((l) => Cg(l, n, i), kg, ...Ju(r));
function Vc(r) {
  const n = Gu(r), i = Yu(n), l = Zu(n), u = Math.acos(Math.sin(i.dec) * Math.sin(l.dec) + Math.cos(i.dec) * Math.cos(l.dec) * Math.cos(i.ra - l.ra)), b = Math.atan2(i.dist * Math.sin(u), l.dist - i.dist * Math.cos(u)), m = Math.atan2(Math.cos(i.dec) * Math.sin(i.ra - l.ra), Math.sin(i.dec) * Math.cos(l.dec) - Math.cos(i.dec) * Math.sin(l.dec) * Math.cos(i.ra - l.ra));
  return { fraction: (1 + Math.cos(b)) / 2, phase: 0.5 + 0.5 * b * (m < 0 ? -1 : 1) / Math.PI };
}
const Tg = (r) => {
  const n = r * 28;
  return n < 0.5 || n > 27.5 ? "new_moon" : n < 6.5 ? "waxing_crescent" : n < 7.5 ? "first_quarter" : n < 13.5 ? "waxing_gibbous" : n < 14.5 ? "full_moon" : n < 20.5 ? "waning_gibbous" : n < 21.5 ? "last_quarter" : "waning_crescent";
}, di = (r) => {
  const n = r == null ? void 0 : r.config;
  return n && xe(n.latitude) && xe(n.longitude) ? { lat: Number(n.latitude), lon: Number(n.longitude) } : null;
};
function ii(r, n) {
  var E, _, D;
  const i = di(r), l = i ? Ag(n, i.lat, i.lon) : {}, u = (E = r == null ? void 0 : r.states) == null ? void 0 : E["sun.sun"], b = Nr(n).getTime(), m = (W) => {
    const k = W ? new Date(W) : null;
    return k && Number.isFinite(k.getTime()) && Nr(k).getTime() === b ? k : null;
  }, y = m((_ = u == null ? void 0 : u.attributes) == null ? void 0 : _.next_rising), T = m((D = u == null ? void 0 : u.attributes) == null ? void 0 : D.next_setting);
  return y && (l.rise = y), T && (l.set = T), l;
}
function Dg(r) {
  var l;
  const n = (l = r == null ? void 0 : r.states) == null ? void 0 : l["sun.sun"];
  if ((n == null ? void 0 : n.state) === "below_horizon" || (n == null ? void 0 : n.state) === "above_horizon") return n.state === "below_horizon";
  const i = di(r);
  return i ? dl(/* @__PURE__ */ new Date(), i.lat, i.lon) < 0 : !1;
}
const Cn = (r) => !!r && r.state !== "unavailable" && r.state !== "unknown", pi = (r, n) => {
  var l;
  const i = (l = r.entities) == null ? void 0 : l[n];
  return !i || !i.hidden && !i.entity_category;
}, ze = (r, n, i) => {
  var l, u;
  for (const b of n) {
    const m = (l = r.states) == null ? void 0 : l[b];
    if (!Cn(m)) continue;
    const y = (u = m.attributes) == null ? void 0 : u[i];
    if (y != null && y !== "") return { stateObj: m, value: y };
  }
}, Eg = (r, n) => n.map((i) => {
  var l;
  return (l = r.states) == null ? void 0 : l[i];
}).find(Cn), Bg = (r, n, i) => n.map((l) => {
  var u;
  return (u = r.states) == null ? void 0 : u[l];
}).find((l) => {
  var u;
  return Cn(l) && (((u = l.attributes) == null ? void 0 : u.supported_features) == null || Number(l.attributes.supported_features) & fg[i]);
});
function Or(r, n, i) {
  var b, m, y, T;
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
      return u.temperature_unit || ((T = (y = r.config) == null ? void 0 : y.unit_system) == null ? void 0 : T.temperature) || "";
  }
}
function rl(r, n, i, l) {
  try {
    if (typeof r.formatEntityAttributeValueToParts == "function") {
      const [u, ...b] = r.formatEntityAttributeValueToParts(n, i, l).map((m) => m.value);
      return { number: u, unit: b.join("").trim() };
    }
  } catch {
  }
  return { number: re(l, r.locale), unit: Or(r, n, i) };
}
function Eh(r, n, i, l) {
  try {
    if (typeof r.formatEntityAttributeValue == "function") return r.formatEntityAttributeValue(n, i, l);
  } catch {
  }
  const u = rl(r, n, i, l);
  return (u.number + " " + u.unit).trim();
}
function pr(r, n) {
  var l;
  try {
    if (typeof r.formatEntityState == "function") return r.formatEntityState(n);
  } catch {
  }
  const i = (l = n.attributes) == null ? void 0 : l.unit_of_measurement;
  return ig[n.state] || (i && xe(n.state) ? re(n.state, r.locale) + " " + i : n.state);
}
function Rr(r, n) {
  var i;
  try {
    if (typeof r.formatEntityName == "function") return r.formatEntityName(n, { type: "entity" });
  } catch {
  }
  return ((i = n.attributes) == null ? void 0 : i.friendly_name) || n.entity_id;
}
const Bh = (r) => r < 3 ? "low" : r < 6 ? "moderate" : r < 8 ? "high" : r < 11 ? "very_high" : "extreme", Zs = (r) => qu.find(([, n]) => r <= n)[0];
function Pg(r, n) {
  if (n === "Beaufort") return Math.round(r);
  const i = n ? pg[n] : void 0;
  if (i === void 0) return;
  const l = hg.findIndex((u) => r * i < u);
  return l === -1 ? 12 : l;
}
const Ph = (r, n) => {
  const i = n ? ug[n] : void 0;
  return i === void 0 ? void 0 : r * i;
}, Rh = (r) => Object.keys(r.states || {}).find((n) => {
  var i, l;
  return n.startsWith("sensor.") && ((l = (i = r.entities) == null ? void 0 : i[n]) == null ? void 0 : l.platform) === "moon";
}), jc = (r) => Object.values(r.states || {}).filter((n) => {
  var i, l;
  return n.entity_id.startsWith("sensor.") && ((i = n.attributes) == null ? void 0 : i.device_class) === "precipitation" && ["total", "total_increasing"].includes(((l = n.attributes) == null ? void 0 : l.state_class) ?? "") && pi(r, n.entity_id);
}).map((n) => n.entity_id).sort()[0];
function Rg(r) {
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
const Qu = (r, n, i) => {
  var u, b, m;
  const l = (b = (u = r.entities) == null ? void 0 : u[i]) == null ? void 0 : b.platform;
  return !!l && !!((m = n[l]) != null && m.includes(dg));
};
function Hg(r, n) {
  const i = /* @__PURE__ */ new Map();
  return Object.values(r.states || {}).filter((l) => {
    var u;
    return l.entity_id.startsWith("sensor.") && ll.includes(((u = l.attributes) == null ? void 0 : u.device_class) ?? "") && pi(r, l.entity_id) && Qu(r, n, l.entity_id);
  }).sort((l, u) => l.entity_id.localeCompare(u.entity_id)).forEach((l) => {
    i.has(l.attributes.device_class) || i.set(l.attributes.device_class, l.entity_id);
  }), ll.map((l) => i.get(l)).filter(Boolean);
}
const Og = (r, n) => Object.values(r.states || {}).filter((i) => {
  var l, u;
  return i.entity_id.startsWith("sensor.") && pi(r, i.entity_id) && Qu(r, n, i.entity_id) && (((u = (l = r.entities) == null ? void 0 : l[i.entity_id]) == null ? void 0 : u.translation_key) ?? i.entity_id).toLowerCase().includes("pollen");
}).map((i) => i.entity_id).sort();
function Hh(r, n, i) {
  const l = Math.max(n - r, 1e-6), u = i[i.length - 1], b = i.find((E) => l / E <= 4) ?? u * Math.ceil(l / (4 * u)), m = Math.floor(r / b) * b;
  let y = Math.ceil(n / b) * b;
  y === m && (y = m + b);
  const T = [];
  for (let E = m; E <= y + b / 1e3; E += b) T.push(E);
  return { min: m, max: y, ticks: T };
}
const Ng = (r, n, i) => {
  const l = (m) => [1, 3, 5].map((y) => parseInt(m.slice(y, y + 2), 16)), u = l(r), b = l(n);
  return "rgb(" + u.map((m, y) => Math.round(m + (b[y] - m) * i)).join(", ") + ")";
}, Ig = (r, n, i, l) => {
  const u = i * Math.abs(1 - 2 * l), b = l < 0.5 ? 0 : 1;
  return "M " + r + " " + (n - i) + " A " + i + " " + i + " 0 0 0 " + r + " " + (n + i) + " A " + u + " " + i + " 0 0 " + b + " " + r + " " + (n - i) + " Z";
}, ya = ({ icon: r, name: n, sub: i, visual: l, double: u, backdrop: b, cls: m, zone: y, callouts: T }) => '<div class="wbCard wbSquare' + (u ? " wbDouble" : "") + (b ? " wbHasBackdrop" : "") + (y != null ? " wbZoned" : "") + (m ? " " + m : "") + '">' + (b ? '<div class="wbBackdrop" aria-hidden="true">' + b + "</div>" : "") + '<div class="wbHead"><div class="wbChip wbPlain">' + Vu(r) + '</div><div class="wbText"><span class="wbName">' + Tt(n) + "</span>" + (i ? '<span class="wbSub">' + Tt(i) + "</span>" : "") + "</div></div>" + (y != null ? '<div class="wbZone">' + y + "</div>" + (T != null && T.length ? '<div class="wbCallouts">' + T.slice(0, 3).map((E) => Array.isArray(E) ? '<span class="wbCallout"><span>' + Tt(E[0]) + "</span><span>" + Tt(E[1]) + "</span></span>" : '<span class="wbCallout wbAdvice"><span>' + Tt(E) + "</span></span>").join("") + "</div>" : "") : '<div class="wbVisual">' + l + "</div>") + "</div>", Ks = (r) => '<div class="wbZoneM">' + r + "</div>", io = (r, n) => '<div class="wbValue"><span class="wbNum">' + Tt(r) + "</span>" + (n ? '<span class="wbUnitV">' + Tt(n) + "</span>" : "") + "</div>";
function Fg(r) {
  const n = r.max - r.min || 1, i = (y) => 100 - (Math.min(r.max, Math.max(r.min, y)) - r.min) / n * 100, l = (y) => y / Xi * 100 + "%", u = (y) => y.map((T) => T.t + "," + i(T.v)).join(" "), b = r.kind === "line" ? r.points : [];
  let m = '<div class="wbDayChart"><div class="wbDcSun">' + r.sun.map((y) => '<span class="wbDcSunMark" style="left:' + l(y.t) + '">' + fr(y.rise ? he.sunsetUp : he.sunsetDown) + Tt(y.label) + "</span>").join("") + "</div>";
  return m += '<div class="wbDcY">' + r.ticks.map((y) => '<span style="top:' + i(y) + '%">' + Tt(r.format(y)) + "</span>").join("") + "</div>", m += '<div class="wbDcPlot"><svg viewBox="0 0 ' + Xi + ' 100" preserveAspectRatio="none">' + r.night.map(([y, T]) => '<rect class="wbDcNight" x="' + y + '" y="0" width="' + (T - y) + '" height="100"></rect>').join("") + r.ticks.map((y) => '<line class="wbDcGrid" x1="0" x2="' + Xi + '" y1="' + i(y) + '" y2="' + i(y) + '" vector-effect="non-scaling-stroke"></line>').join("") + r.sun.map((y) => '<line class="wbDcSunLine" x1="' + y.t + '" x2="' + y.t + '" y1="0" y2="100" vector-effect="non-scaling-stroke"></line>').join("") + (r.past && r.past.length > 1 ? '<polyline class="wbDcPast" points="' + u(r.past) + '" vector-effect="non-scaling-stroke"></polyline>' : "") + (b.length > 1 ? '<polygon class="wbDcArea" points="' + b[0].t + ",100 " + u(b) + " " + b[b.length - 1].t + ',100"></polygon><polyline class="wbDcLine" points="' + u(b) + '" vector-effect="non-scaling-stroke"></polyline>' : "") + (r.now ? '<line class="wbDcNow" x1="' + r.now.t + '" x2="' + r.now.t + '" y1="0" y2="100" vector-effect="non-scaling-stroke"></line>' : "") + "</svg>" + (r.kind === "bars" ? r.points.filter((y) => y.v > 0).map((y) => '<i class="wbDcBar" style="left:' + l(y.t + 12) + ";width:" + l(36) + ";height:" + (100 - i(y.v)) + '%"></i>').join("") : "") + (r.now && r.kind === "line" ? '<i class="wbDcDot" style="left:' + l(r.now.t) + ";top:" + i(r.now.v) + '%"></i>' : "") + (r.peak ? '<span class="wbDcPeak" style="left:' + l(r.peak.t) + ";top:" + i(r.peak.v) + '%">' + Tt(r.peak.label) + "</span>" : "") + (r.note ? '<span class="wbDcNote">' + Tt(r.note) + "</span>" : "") + "</div>", m += '<div class="wbDcX">' + r.hours.map((y) => '<span class="' + (y.minor ? "wbMinor" : "") + '" style="left:' + l(y.t) + '">' + Tt(y.label) + "</span>").join("") + "</div></div>", m;
}
function Oh(r, n, i = 120, l = 300) {
  const m = r.map((O) => O.value), y = Math.min(...m), T = Math.max(...m), E = T - y || 1, _ = (O) => O / (r.length - 1) * l, D = (O) => 18 + (1 - (O - y) / E) * (i - 18 - 18), W = r.map((O, et) => [_(et), D(O.value)]), k = W.length > 2 ? Ou(W) : "M" + W.map((O) => O[0].toFixed(1) + " " + O[1].toFixed(1)).join("L"), U = m.indexOf(T), K = m.indexOf(y), j = (O) => O === 0 ? "start" : O === r.length - 1 ? "end" : "middle";
  return '<svg class="wbChart" viewBox="0 0 ' + l + " " + i + '" aria-hidden="true">' + Nu(l, 18, i - 18) + ('<path class="wbArea" d="' + k + "L" + l + " " + (i - 18) + "L0 " + (i - 18) + 'Z"></path>') + '<path class="wbLine" d="' + k + '" vector-effect="non-scaling-stroke"></path><text x="' + _(U) + '" y="' + (D(T) - 6) + '" text-anchor="' + j(U) + '">' + Tt(n(T)) + '</text><text x="' + _(K) + '" y="' + (D(y) + 14) + '" text-anchor="' + j(K) + '">' + Tt(n(y)) + '</text><text x="0" y="' + i + '" text-anchor="start">' + Tt(r[0].label) + '</text><text x="' + l + '" y="' + i + '" text-anchor="end">' + Tt(r[r.length - 1].label) + "</text></svg>";
}
function Wg(r, n) {
  const b = r.map((D) => D.value).concat([]), m = Math.min(...b) - 2, y = Math.max(...b) + 1, T = y - m || 1, E = 300 / r.length, _ = (D) => (1 - (D - m) / T) * 104;
  return '<svg class="wbChart" viewBox="0 0 300 120" aria-hidden="true">' + r.map((D, W) => '<rect class="wbBar' + (D.now ? " wbNowBar" : "") + '" x="' + (W * E + E * 0.2) + '" y="' + _(D.value) + '" width="' + E * 0.6 + '" height="' + (104 - _(D.value)) + '" rx="6"></rect><text x="' + (W * E + E / 2) + '" y="120" text-anchor="middle">' + Tt(D.label) + "</text>").join("") + "</svg>";
}
const qg = [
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
], Vg = [[60, 92, 2.2], [72, 98, 1.6], [48, 100, 1.5], [85, 88, 1.8], [38, 92, 1.3], [66, 84, 1.2], [95, 80, 1.3], [25, 40, 1.4], [82, 30, 1.3], [55, 108, 1.2]], Nh = [[54.4, 95, 1.8], [44.5, 56.6, 1.5], [33.5, 56.6, 1.1], [23.7, 40.1, 1.1]], jg = [[30, 62], [48, 48], [72, 60], [96, 82], [86, 112], [30, 108], [16, 86]];
let zg = 0;
function Ih(r, { getHass: n, entityId: i, style: l = "bitmap", motion: u = !0, cards: b, onOpen: m, hoursWindow: y, radarSource: T } = {}) {
  var ys, Wn;
  const E = "wb" + ++zg + "-", _ = document.createElement("div");
  _.className = "wb", _.dataset.style = l;
  const D = document.createElement("div");
  D.className = "wbBento", _.appendChild(D), r.replaceChildren(_);
  const W = document.createElement("div");
  W.className = "wb wbPopup", W.dataset.style = l, W.hidden = !0;
  const k = ["aq_tile", "pollen_tile", "radar_tile"], U = ["current", "hourly", "sun", "pollen_tile", "moon", "uv_index", "aq_tile", "humidity", "pressure", "wind", "visibility", "radar_tile", "compared_to_average", "precipitation", "air_quality"].filter((h) => !b || b.includes(h)), K = { current: "wide", hourly: "wide", compared_to_average: "double" }, j = ["sun", "moon", "uv_index", "aq_tile", "pollen_tile", "humidity", "pressure", "wind"], O = {};
  U.forEach((h) => {
    const g = document.createElement("div");
    g.className = "wbItem", g.dataset.card = h, g.dataset.size = K[h] || "tile", g.hidden = !0, j.includes(h) && (g.dataset.xl = ""), D.appendChild(g), O[h] = { el: g, html: null };
  });
  let et = !1, ot = null, ft = 0, tt = -1, q = !1, z = null, nt = "";
  const bt = "homecore-next-view", Dt = (() => {
    try {
      return localStorage.getItem(bt);
    } catch {
      return null;
    }
  })(), dt = { graph: void 0, range: { preset: "day" }, picking: !1, openDay: void 0, opener: void 0, dayMode: "temperature", hourlyMode: "temperature", hourlyView: Dt === "bars" ? "bars" : "strip", aq: void 0 }, $ = { todayHistory: void 0, rain: void 0, temperatureHistory: void 0, pressureHistory: void 0, aqHistory: void 0, categories: void 0, lastFetch: 0 };
  let Wt = /* @__PURE__ */ new Date(), Z = /* @__PURE__ */ new Date();
  const it = {}, ct = {}, xt = {}, N = (h) => {
    var g;
    return ((g = xt[h]) == null ? void 0 : g.forecast) ?? [];
  }, st = (h, g) => {
    var v;
    return xt[g] ? (v = h.states) == null ? void 0 : v[xt[g].entityId] : void 0;
  };
  function ht(h) {
    const g = ct[h];
    g && (g.unsub.then((v) => {
      typeof v == "function" && v();
    }).catch(() => {
    }), delete ct[h]), xt[h] && delete xt[h];
  }
  function Mt(h, g, v) {
    var B;
    if (typeof ((B = h.connection) == null ? void 0 : B.subscribeMessage) != "function") return;
    const x = { entityId: v };
    try {
      x.unsub = Promise.resolve(h.connection.subscribeMessage((V) => {
        et || ct[g] !== x || (V != null && V.forecast ? xt[g] = { entityId: v, forecast: V.forecast } : delete xt[g], Xr());
      }, { type: "weather/subscribe_forecast", forecast_type: g, entity_id: v }));
    } catch (V) {
      x.unsub = Promise.reject(V);
    }
    x.unsub.catch(() => {
      ct[g] === x && delete ct[g];
    }), ct[g] = x;
  }
  function Ct(h, g) {
    var v;
    for (const x of ["daily", "hourly"]) {
      const B = Bg(h, g, x);
      ((v = ct[x]) == null ? void 0 : v.entityId) !== (B == null ? void 0 : B.entity_id) && (ht(x), B && Mt(h, x, B.entity_id));
    }
  }
  const Yt = (h, g, v, x = !1) => h.callWS({
    type: "history/history_during_period",
    start_time: v.toISOString(),
    end_time: (/* @__PURE__ */ new Date()).toISOString(),
    entity_ids: [g],
    minimal_response: x,
    no_attributes: x,
    significant_changes_only: !1
  });
  async function ae(h, g) {
    var Y, X, G;
    const v = ze(h, g, "pressure");
    if (!v) return;
    const x = v.stateObj.entity_id, B = await Yt(h, x, new Date(Date.now() - 3 * pe)), V = (G = (X = (Y = B == null ? void 0 : B[x]) == null ? void 0 : Y.find((at) => {
      var lt;
      return typeof ((lt = at.a) == null ? void 0 : lt.pressure) == "number";
    })) == null ? void 0 : X.a) == null ? void 0 : G.pressure;
    $.pressureHistory = typeof V == "number" ? { entityId: x, value: V } : void 0;
  }
  async function _e(h, g) {
    var X;
    const v = ze(h, g, "temperature");
    if (!v) return;
    const x = v.stateObj.entity_id, B = Nr(/* @__PURE__ */ new Date()), V = await Yt(h, x, new Date(B.getTime() - X1 * Ha)), Y = /* @__PURE__ */ new Map();
    for (const G of (V == null ? void 0 : V[x]) ?? []) {
      const at = (X = G.a) == null ? void 0 : X.temperature, lt = new Date((G.lc ?? G.lu) * 1e3);
      if (typeof at != "number" || lt >= B) continue;
      const kt = lt.toDateString();
      Y.set(kt, Math.max(Y.get(kt) ?? -1 / 0, at));
    }
    $.temperatureHistory = { entityId: x, dailyHighs: [...Y.values()], days: [...Y.entries()].map(([G, at]) => ({ date: new Date(G), high: at })) };
  }
  async function ut(h) {
    const g = jc(h);
    if (!g) return;
    const v = await h.callWS({ type: "recorder/statistic_during_period", statistic_id: g, rolling_window: { duration: { hours: 24 } } });
    $.rain = { entityId: g, change: (v == null ? void 0 : v.change) ?? void 0 };
  }
  function qr() {
    const h = n == null ? void 0 : n();
    if (!h || et || typeof h.callWS != "function") return;
    const g = Ua(h);
    $.lastFetch = Date.now(), [ae(h, g), _e(h, g), ut(h)].forEach((v) => v.then(() => Xr(), () => {
    }));
  }
  async function Vr() {
    const h = n == null ? void 0 : n();
    if (!h) return;
    const g = ze(h, Ua(h), "temperature");
    if (!g) return;
    const v = g.stateObj.entity_id, x = Nr(/* @__PURE__ */ new Date());
    try {
      const B = await Yt(h, v, x), V = (Y) => ((B == null ? void 0 : B[v]) ?? []).map((X) => {
        var G;
        return { time: X.lu * 1e3, value: (G = X.a) == null ? void 0 : G[Y] };
      }).filter((X) => typeof X.value == "number");
      $.todayHistory = { day: x.toDateString(), fetched: Date.now(), temperature: V("temperature"), humidity: V("humidity") }, Xr();
    } catch {
    }
  }
  async function $a(h) {
    const g = n == null ? void 0 : n();
    if (g)
      try {
        const v = await Yt(g, h, new Date(Date.now() - 24 * pe), !0), x = ((v == null ? void 0 : v[h]) ?? []).filter((V) => xe(V.s)), B = Math.max(1, Math.ceil(x.length / 48));
        $.aqHistory = { entityId: h, points: x.filter((V, Y) => Y % B === 0).map((V) => ({ label: ca(new Date(V.lu * 1e3), g), value: Number(V.s) })) }, Xr();
      } catch {
      }
  }
  function ba(h) {
    $.categories === void 0 && ($.categories = null, Promise.resolve().then(() => h.callWS({ type: "integration/descriptions" })).then((g) => {
      $.categories = Rg(g);
    }, () => {
      $.categories = {};
    }).then(() => Xr()));
  }
  function Ua(h) {
    var v;
    const g = Object.keys(h.states || {}).filter((x) => x.startsWith("weather.") && pi(h, x)).sort();
    return i && ((v = h.states) != null && v[i]) ? [i, ...g.filter((x) => x !== i)] : g;
  }
  const Vt = (h) => $.categories ? { air: Hg(h, $.categories), pollen: Og(h, $.categories) } : { air: [], pollen: [] };
  function Me(h, g, v, x) {
    if (l === "line") return '<span class="wbWx wbS' + g + ' wbLineIcon" aria-hidden="true">' + Wc(h, v || h === "clear-night") + "</span>";
    if (l === "smooth") {
      const B = Eu(h, g === 90, v, E + "g-" + x);
      return '<span class="wbWx wbS' + g + " wb" + B.k[0].toUpperCase() + B.k.slice(1) + (B.night ? " wbNight" : "") + '" aria-hidden="true">' + B.svg + "</span>";
    }
    return '<span class="wbWx wbS' + g + '" aria-hidden="true"><canvas data-wb-wx="' + Tt(vu(h, v)) + '" data-size="' + g + '"></canvas></span>';
  }
  const To = () => N("daily").filter((h) => h.templow != null).slice(0, j1);
  function po(h, g) {
    const v = new Date(g.datetime), x = /* @__PURE__ */ new Date();
    return ni(v, x) ? St.today : ni(v, new Date(x.getTime() + Ha)) ? St.tomorrow : Th(v, h);
  }
  const es = (h, g, v) => v === 0 ? po(h, g) : Th(new Date(g.datetime), h);
  function Ln(h, g) {
    var lt, kt, Nt, Ot;
    const v = Eg(h, g);
    if (!v) return "";
    const x = To(), B = dt.openDay !== void 0 ? x[dt.openDay] : void 0, V = ze(h, g, "temperature"), Y = x[0], X = Y && ni(new Date(Y.datetime), /* @__PURE__ */ new Date()), G = ((kt = (lt = h.config) == null ? void 0 : lt.unit_system) == null ? void 0 : kt.temperature) || ((Nt = v.attributes) == null ? void 0 : Nt.temperature_unit) || "";
    let at = '<div class="wbCard wbWeather' + (B ? " wbIsOpen" : "") + '"><div class="wbClosed"' + (B ? " inert" : "") + '><div class="wbNow">' + (m ? '<button class="wbCurrent wbOpenPage" data-wb="open-page" data-wb-focus="open-page" aria-label="' + Tt(St.openPage) + '">' : '<div class="wbCurrent">') + Me(v.state, 90, Dg(h), "now") + '<div class="wbTempBlock">' + (V && xe(V.value) ? '<div class="wbTemp"><span class="wbDeg">' + Tt(re(Math.round(Number(V.value)), h.locale)) + '</span><span class="wbUnit">' + Tt(G) + "</span></div>" : "") + '<div class="wbPlace">' + Tt(((Ot = h.config) == null ? void 0 : Ot.location_name) ?? "") + "</div></div>" + (m ? "</button>" : "</div>") + '<div class="wbCondition"><div class="wbCondName">' + Tt(pr(h, v)) + "</div>" + (X && Y.templow != null ? '<div class="wbRange">' + Tt(ua(St.range, { high: De(h, Y.temperature), low: De(h, Y.templow) })) + "</div>" : "") + "</div></div>";
    if (at += wt(h) + jr(h), x.length) {
      const Et = X && V && xe(V.value) ? De(h, V.value) : "", Ut = (Bt, mt, It) => Bt === 0 && Et ? '<span class="wbAsDay">' + Tt(mt) + '</span><span class="wbAsNow">' + Tt(It) + "</span>" : Tt(mt);
      at += '<div class="wbColumns" role="list">' + x.map((Bt, mt) => '<button class="wbColumn" role="listitem" data-wb="day" data-index="' + mt + '" data-wb-focus="col-' + mt + '"><span class="wbDay">' + Ut(mt, es(h, Bt, mt), St.now) + "</span>" + Me(Bt.condition ?? "cloudy", 60, !1, "col" + mt) + '<span class="wbTemps"><span class="wbHi">' + Ut(mt, De(h, Bt.temperature), Et) + '</span><span class="wbLo">' + Tt(De(h, Bt.templow)) + "</span></span></button>").join("") + "</div>", at += '<div class="wbHalves" role="list">' + x.map((Bt, mt) => '<button class="wbTile" role="listitem" data-wb="day" data-index="' + mt + '" data-wb-focus="half-' + mt + '">' + Me(Bt.condition ?? "cloudy", 40, !1, "half" + mt) + '<span class="wbText"><span class="wbName">' + Tt(po(h, Bt)) + '</span><span class="wbSub">' + Tt(ua(St.highLow, { high: De(h, Bt.temperature), low: De(h, Bt.templow) })) + "</span></span></button>").join("") + "</div>";
    }
    return at + "</div>" + (B ? Tn(h, g, B) : "") + "</div>";
  }
  const qo = {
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
  }, Ya = {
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
  function as(h) {
    const g = Date.now(), v = N("hourly").filter((kt) => new Date(kt.datetime).getTime() > g - pe).slice(0, 13);
    if (v.length < 2) return "";
    const x = (kt) => ca(new Date(kt.datetime), h), B = (kt) => qo[kt.condition] || "", V = (kt) => Ya[kt.condition] || kt.condition;
    let Y = B(v[0]);
    if (!Y) return "";
    let X = v[0], G = 0;
    for (const kt of v.slice(1))
      G === 2 || V(kt) === V(X) || !B(kt) || (Y += (G ? " and " : ", ") + B(kt) + " from " + x(kt), X = kt, G++);
    const at = Number(v[0].temperature), lt = v.filter((kt) => xe(kt.temperature));
    if (xe(at) && lt.length) {
      const kt = lt.reduce((Ot, Et) => Number(Et.temperature) < Number(Ot.temperature) ? Et : Ot), Nt = lt.reduce((Ot, Et) => Number(Et.temperature) > Number(Ot.temperature) ? Et : Ot);
      at - Number(kt.temperature) >= 3 ? Y += ", down to " + De(h, kt.temperature) + " by " + x(kt) : Number(Nt.temperature) - at >= 3 && (Y += ", up to " + De(h, Nt.temperature) + " by " + x(Nt));
    }
    return Y[0].toUpperCase() + Y.slice(1) + ".";
  }
  const wt = (h) => {
    const g = as(h);
    return g ? '<div class="wbSummary"><p class="wbSummaryText">' + Tt(g) + "</p></div>" : "";
  };
  function jr(h) {
    const [g, v] = $s[y == null ? void 0 : y()] || $s.day, x = Date.now(), B = N("hourly").filter((V) => {
      const Y = new Date(V.datetime), X = Y.getHours();
      return Y.getTime() > x - pe / 2 && X >= g && X < v && xe(V.temperature);
    }).slice(0, 4);
    return B.length ? '<div class="wbNextHours" role="list">' + B.map((V, Y) => '<div class="wbHour" role="listitem"><span class="wbHourTime">' + Tt(ca(new Date(V.datetime), h)) + "</span>" + Me(V.condition ?? "cloudy", 40, V.is_daytime === !1, "hr" + Y) + '<span class="wbHourTemp">' + Tt(De(h, V.temperature)) + "</span></div>").join("") + "</div>" : "";
  }
  function hi(h) {
    const g = h.getTime(), v = Date.now() - pe;
    return N("hourly").filter((x) => {
      const B = new Date(x.datetime).getTime();
      return B >= g && B < g + Ha && B > v;
    });
  }
  function os(h) {
    if (!h.length) return ["temperature"];
    const g = ["temperature"];
    return h.some((v) => v.precipitation != null || v.precipitation_probability != null) && g.push("precipitation"), h.some((v) => v.humidity != null) && g.push("humidity"), g;
  }
  function Tn(h, g, v) {
    const x = Nr(new Date(v.datetime)), B = hi(x), V = os(B), Y = V.includes(dt.dayMode) ? dt.dayMode : "temperature", X = (G) => G === "humidity" ? St.humidity : St.modes[G];
    return '<div class="wbOpen" data-wb-open="day"><div class="wbOpenHead">' + Me(v.condition ?? "cloudy", 40, !1, "open") + '<div class="wbText"><span class="wbName">' + Tt(po(h, v)) + '</span><span class="wbSub">' + Tt(ua(St.highLow, { high: De(h, v.temperature), low: De(h, v.templow) })) + '</span></div><button class="wbBack" title="' + Tt(St.back) + '" data-wb="close-day" data-wb-focus="back-day">' + fr(he.back) + "</button></div>" + (V.length > 1 ? '<div class="wbDayTabs"><div class="wbSegments" role="group">' + V.map((G) => '<button aria-pressed="' + (G === Y) + '" data-wb="day-mode" data-mode="' + G + '" data-wb-focus="day-mode-' + G + '">' + Tt(X(G)) + "</button>").join("") + "</div></div>" : "") + '<div class="wbGraph">' + Fg(zr(h, g, x, B, Y)) + "</div></div>";
  }
  function zr(h, g, v, x, B) {
    var xs;
    const V = v.getTime(), Y = Date.now(), X = ni(v, /* @__PURE__ */ new Date()), G = (ne) => (ne - V) / ea, at = (ne) => ca(new Date(ne), h), lt = (ne) => new Date(ne.datetime).getTime(), kt = [0, 3, 6, 9, 12, 15, 18, 21].map((ne) => ({ t: ne * 60, label: at(V + ne * pe), minor: ne % 6 !== 0 })), { rise: Nt, set: Ot } = ii(h, v), Et = [], Ut = [];
    Nt && (Et.push({ t: G(Nt.getTime()), label: at(Nt.getTime()), rise: !0 }), Ut.push([0, G(Nt.getTime())])), Ot && (Et.push({ t: G(Ot.getTime()), label: at(Ot.getTime()), rise: !1 }), Ut.push([G(Ot.getTime()), Xi]));
    const Bt = di(h);
    !Nt && !Ot && Bt && dl(new Date(V + Ha / 2), Bt.lat, Bt.lon) < 0 && Ut.push([0, Xi]);
    const mt = X ? G(Y) : void 0, It = { hours: kt, sun: Et, night: Ut };
    if (!x.length && !X) return { ...It, kind: "line", points: [], min: 0, max: 1, ticks: [], format: String, note: St.noHourly };
    if (B === "precipitation") {
      const ne = x.some((Ta) => Ta.precipitation_probability != null), Ko = x.map((Ta) => ({ t: G(lt(Ta)), v: Number((ne ? Ta.precipitation_probability : Ta.precipitation) ?? 0) })), Cr = Or(h, st(h, "hourly"), "precipitation"), rn = Math.max(0, ...Ko.map((Ta) => Ta.v)), Ar = ne ? 100 : Hh(0, Math.max(rn, 1), [0.5, 1, 2, 5, 10]).max, Ci = (Ta) => ne ? re(Ta, h.locale) + "%" : re(Ta, h.locale, { maximumFractionDigits: 1 }) + " " + Cr, Vn = Ko.find((Ta) => Ta.v === rn);
      return {
        ...It,
        kind: "bars",
        points: Ko,
        min: 0,
        max: Ar,
        ticks: [0, Ar / 2, Ar],
        format: Ci,
        now: mt !== void 0 ? { t: mt, v: 0 } : void 0,
        peak: Vn && rn > 0 ? { t: Vn.t + 30, v: Vn.v, label: Ci(Vn.v) } : void 0,
        note: rn > 0 ? void 0 : St.noRain
      };
    }
    const qt = B === "humidity" ? "humidity" : "temperature", He = x.filter((ne) => ne[qt] != null && (!X || lt(ne) >= Y)).map((ne) => ({ t: G(lt(ne)), v: Number(ne[qt]) }));
    let Pt, be = [];
    if (mt !== void 0) {
      const ne = ze(h, g, qt);
      ne && xe(ne.value) && (Pt = { t: mt, v: Number(ne.value) }, He.unshift(Pt)), be = (((xs = $.todayHistory) == null ? void 0 : xs.day) === v.toDateString() ? $.todayHistory[qt] : []).filter((Cr) => Cr.time <= Y).map((Cr) => ({ t: Math.max(0, G(Cr.time)), v: Cr.value })), Pt && be.length && be.push(Pt);
    }
    const ve = [...be, ...He];
    if (!ve.length) return { ...It, kind: "line", points: [], min: 0, max: 1, ticks: [], format: String, note: St.noHourly };
    const Wa = ve.map((ne) => ne.v), Po = Hh(Math.min(...Wa), Math.max(...Wa), qt === "humidity" ? [5, 10, 20, 25] : [1, 2, 5, 10]);
    qt === "humidity" && (Po.min = Math.max(0, Po.min), Po.max = Math.min(100, Po.max), Po.ticks = Po.ticks.filter((ne) => ne >= 0 && ne <= 100));
    const on = qt === "humidity" ? (ne) => re(ne, h.locale) + "%" : (ne) => De(h, ne), qn = qt === "temperature" ? ve.reduce((ne, Ko) => Ko.v > ne.v ? Ko : ne) : void 0;
    return { ...It, kind: "line", points: He, past: be, ...Po, format: on, now: Pt, peak: qn ? { ...qn, label: on(qn.v) } : void 0 };
  }
  function Ce(h) {
    const g = ["temperature"];
    return h.some((v) => v.precipitation_probability != null || v.precipitation != null) && g.push("precipitation"), h.some((v) => v.wind_speed != null) && g.push("wind"), g;
  }
  function Dn(h, g, v = vh) {
    var V, Y;
    const x = N("daily"), B = [];
    for (let X = 0; X < v; X++) for (const G of [!1, !0]) {
      const at = h.getTime() + (X * 24 + (G ? 12 : 0)) * pe, lt = at + 12 * pe, kt = {};
      g.forEach((Ot) => {
        const Et = new Date(Ot.datetime).getTime();
        Ot.condition && Et >= at && Et < lt && (kt[Ot.condition] = (kt[Ot.condition] ?? 0) + (Z1.has(Ot.condition) ? 2 : 1));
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
  function Sa(h, g, v) {
    const x = st(h, "hourly"), B = g.precipitation_probability != null ? re(g.precipitation_probability, h.locale) + "%" : "", V = g.precipitation ? re(g.precipitation, h.locale) + " " + Or(h, x, "precipitation") : "";
    switch (v) {
      case "precipitation":
        return B ? [B, V] : [V || "–", ""];
      case "wind":
        return g.wind_speed != null ? [re(Math.round(g.wind_speed), h.locale), Or(h, x, "wind_speed")] : ["–", ""];
      default:
        return [De(h, g.temperature), (g.precipitation_probability ?? 0) >= 20 ? B : ""];
    }
  }
  function oe(h, g, v) {
    const [x, B] = $s[y == null ? void 0 : y()] || $s.day, V = [];
    for (let Y = 0; Y < 4 && V.length < 3; Y++) {
      const X = /* @__PURE__ */ new Date();
      X.setHours(0, 0, 0, 0), X.setDate(X.getDate() + Y);
      const G = new Date(X);
      G.setHours(B, 0, 0, 0), X.setHours(x, 0, 0, 0), !(G.getTime() <= v || !g.some((at) => {
        const lt = new Date(at.datetime).getTime();
        return lt >= X.getTime() && lt <= G.getTime();
      })) && V.push({ a: X.getTime(), b: G.getTime(), label: po(h, { datetime: X.toISOString() }) });
    }
    return V;
  }
  function Vo(h, g, v, x, B, V) {
    const Y = (v.b - g.a) / pe, X = (mt) => ((mt - g.a) / pe).toFixed(3), G = 80, at = 32, lt = [];
    for (const mt = new Date(g.a - Ha); mt.getTime() < v.b + Ha; mt.setDate(mt.getDate() + 1)) {
      const { rise: It, set: qt } = ii(h, new Date(mt));
      It && qt && lt.push({ rise: It.getTime(), set: qt.getTime() });
    }
    const kt = (mt, It) => G - (G - at) * Math.sin(Math.PI * (It - mt.rise) / (mt.set - mt.rise)), Nt = (mt) => !lt.some((It) => mt >= It.rise && mt <= It.set);
    let Ot = "", Et = "", Ut = "";
    lt.forEach((mt, It) => {
      const qt = [];
      for (let Pt = mt.rise; Pt <= mt.set; Pt += 15 * ea) qt.push(X(Pt) + "," + kt(mt, Pt).toFixed(2));
      qt.push(X(mt.set) + "," + G), Ot += '<polyline class="wbLineArc" points="' + qt.join(" ") + '"/>';
      const He = lt[It + 1];
      He && (Ot += '<rect class="wbLineNight" x="' + X(mt.set) + '" y="0" width="' + ((He.rise - mt.set) / pe).toFixed(3) + '" height="100"/>'), [[mt.rise, "↑"], [mt.set, "↓"]].forEach(([Pt, be]) => {
        Pt < g.a || Pt > v.b || (Et += '<line class="wbLineEdge" x1="' + X(Pt) + '" x2="' + X(Pt) + '" y1="0" y2="100"/>', Ut += '<span class="wbLineTime" style="left:' + V(Pt) + '">' + be + " " + Tt(ca(new Date(Pt), h)) + "</span>");
      });
    });
    const Bt = lt.find((mt) => B >= mt.rise && B <= mt.set);
    return '<svg class="wbLineArt" viewBox="0 0 ' + Y + ' 100" preserveAspectRatio="none" aria-hidden="true">' + Ot + Et + '<line class="wbLineHorizon" x1="0" x2="' + Y + '" y1="' + G + '" y2="' + G + '"/></svg>' + Ut + (Bt ? '<span class="wbLineNow" style="left:' + V(B) + ";top:" + kt(Bt, B) + '%">' + Wc("sunny", !1) + "</span>" : "") + x.filter((mt) => mt.entry && !mt.now).map((mt) => '<span class="wbLineGlyph' + mt.edge + '" style="left:' + V(mt.t) + '">' + Wc(mt.entry.condition ?? "cloudy", Nt(mt.t)) + "</span>").join("");
  }
  function ui(h, g) {
    delete it.hourly;
    const v = dt.hourlyView === "bars" ? "bars" : "strip", x = '<div class="wbHeader"><h2 class="wbTitle">' + Tt(v === "bars" ? St.nextDays : St.nextHours) + '</h2><div class="wbSegments wbViews" role="group" aria-label="' + Tt(St.showAs) + '">' + ["strip", "bars"].map((Pt) => '<button aria-pressed="' + (Pt === v) + '" data-wb="hourly-view" data-view="' + Pt + '" data-wb-focus="hourly-view-' + Pt + '">' + Tt(St.views[Pt]) + "</button>").join("") + "</div></div>";
    if (v === "bars") return Oa(h, g, x);
    const B = N("hourly"), V = Math.floor(Date.now() / ea) * ea, Y = B.filter((Pt) => new Date(Pt.datetime).getTime() > V - pe);
    if (!Y.length) return "";
    const X = Ce(Y), G = X.includes(dt.hourlyMode) ? dt.hourlyMode : "temperature", at = oe(h, B, V);
    if (!at.length) return "";
    const lt = at[0], kt = at[at.length - 1], Nt = (lt.b - lt.a) / pe, Ot = (Pt) => "calc(var(--wb-u) * " + ((Pt - lt.a) / pe).toFixed(3) + ")", Et = new Date(lt.a);
    Et.setHours(6, 0, 0, 0), Et.getTime() > lt.a && Et.setDate(Et.getDate() - 1);
    const Ut = Math.ceil((kt.b - Et.getTime()) / Ha);
    l !== "line" && (it.hourly = { segs: Dn(Et, B, Ut), seed: Et.getDate(), columns: Ut });
    const Bt = (Pt) => Pt === lt.a ? " wbFirst" : Pt === kt.b ? " wbLast" : "", mt = [];
    for (let Pt = lt.a; Pt < kt.b; ) {
      const be = new Date(Pt);
      be.setHours(24, 0, 0, 0);
      const ve = Math.min(be.getTime(), kt.b);
      mt.push({ a: Pt, b: ve, label: po(h, { datetime: new Date(Pt).toISOString() }), page: at.find((Wa) => Wa.a >= Pt && Wa.a < ve) || at.find((Wa) => Wa.a < ve && Wa.b > Pt) }), Pt = ve;
    }
    const It = V > lt.a && V < kt.b ? Math.floor((V - lt.a) / (2 * pe)) * 2 : 0, qt = [];
    for (let Pt = lt.a; Pt <= kt.b; Pt += pe) {
      const be = new Date(Pt), ve = Bt(Pt);
      !ve && be.getHours() % G1 || !ve && (Math.abs(lt.a - Pt) < 2 * pe || Math.abs(kt.b - Pt) < 2 * pe) || V >= lt.a && Math.abs(Pt - V) < 1.5 * pe && !ve || qt.push({ t: Pt, edge: ve, label: ca(be, h), entry: Pt >= V - pe ? B.find((Wa) => new Date(Wa.datetime).getTime() === Pt) : void 0 });
    }
    V > lt.a && V < lt.b && qt.push({ t: V, edge: V - lt.a < pe ? " wbFirst" : lt.b - V < pe ? " wbLast" : "", label: St.now, entry: Y[0], now: !0 });
    const He = (Pt, be) => '<span class="wbMark' + Pt.edge + (Pt.now ? " wbNowMark" : "") + '" style="left:' + Ot(Pt.t) + '">' + be + "</span>";
    return '<div class="wbCard wbHc wbHourly">' + x + (X.length > 1 ? '<div class="wbTabs"><div class="wbSegments" role="group">' + X.map((Pt) => '<button aria-pressed="' + (Pt === G) + '" data-wb="hourly-mode" data-mode="' + Pt + '" data-wb-focus="hourly-mode-' + Pt + '">' + Tt(St.modes[Pt]) + "</button>").join("") + "</div></div>" : "") + '<div class="wbStripScroll wbPaged" tabindex="0" aria-label="' + Tt(St.nextHours) + '" data-span="' + Nt + '" data-start="' + It + '"><div class="wbStrip" style="--wb-u:calc(100cqw / ' + Nt + ");width:calc(var(--wb-u) * " + (kt.b - lt.a) / pe + ')">' + // a stop every two hours (Matt, 1 Nov): a swipe settles on one, a flick runs on past several
    [...Array(Math.floor((kt.b - lt.a) / (2 * pe)) + 1)].map((Pt, be) => '<i class="wbSnap" style="left:' + Ot(lt.a + be * 2 * pe) + '"></i>').join("") + '<div class="wbDays">' + mt.map((Pt, be) => {
      var ve;
      return '<span class="wbDaySpan" style="width:calc(var(--wb-u) * ' + ((Pt.b - Pt.a) / pe).toFixed(3) + ')"><button class="wbDayName" data-wb="hours-day" data-hours="' + (be === 0 ? It : ((((ve = Pt.page) == null ? void 0 : ve.a) ?? Pt.a) - lt.a) / pe) + '" data-wb-focus="hours-day-' + be + '">' + Tt(Pt.label) + "</button></span>";
    }).join("") + '</div><div class="wbRow wbTimes">' + qt.map((Pt) => He(Pt, Tt(Pt.label))).join("") + "</div>" + (l === "line" ? '<div class="wbSky wbLineSky">' + Vo(h, lt, kt, qt, V, Ot) : '<div class="wbSky"><div class="wbSkyArt" style="left:' + Ot(Et.getTime()) + ";width:calc(var(--wb-u) * " + Ut * 24 + ')"><canvas data-wb-strip="hourly"' + (l === "smooth" ? "" : ' class="wbPixels"') + "></canvas></div>") + (V > lt.a ? '<i class="wbPast" style="width:' + Ot(Math.min(V, kt.b)) + '"></i><i class="wbNowLine" style="left:' + Ot(V) + '"></i>' : "") + mt.slice(1).map((Pt) => '<i class="wbMidnight" style="left:' + Ot(Pt.a) + '"></i>').join("") + '</div><div class="wbRow wbValues">' + qt.map((Pt) => {
      if (!Pt.entry) return "";
      const [be, ve] = Sa(h, Pt.entry, G);
      return He(Pt, '<span class="wbPrimaryV">' + Tt(be) + '</span><span class="wbSecondary">' + Tt(ve) + "</span>");
    }).join("") + "</div></div></div></div>";
  }
  function Gt(h) {
    const g = $1, v = g.findIndex(([G]) => G >= h);
    if (v <= 0) return "rgb(" + g[v < 0 ? g.length - 1 : 0][1].join(",") + ")";
    const [x, B] = g[v - 1], [V, Y] = g[v], X = (h - x) / (V - x);
    return "rgb(" + B.map((G, at) => Math.round(G + (Y[at] - G) * X)).join(",") + ")";
  }
  function Oa(h, g, v) {
    var Ot;
    const x = N("daily").filter((Et) => xe(Et.templow) && xe(Et.temperature)).slice(0, 7);
    if (!x.length) return "";
    const B = Math.min(...x.map((Et) => Number(Et.templow))), V = Math.max(...x.map((Et) => Number(Et.temperature))), Y = Math.max(1, V - B), X = (Et) => Math.max(0, Math.min(100, (Et - B) / Y * 100)).toFixed(2), G = /F/.test(Or(h, st(h, "daily"), "temperature")), at = (Et) => G ? (Et - 32) / 1.8 : Et, lt = "linear-gradient(90deg," + [0, 0.25, 0.5, 0.75, 1].map((Et) => Gt(at(B + Et * Y)) + " " + Et * 100 + "%").join(",") + ")", kt = (Ot = ze(h, g, "temperature")) == null ? void 0 : Ot.value;
    return '<div class="wbCard wbHc wbHourly wbBars' + (Ce(N("hourly").filter((Et) => new Date(Et.datetime).getTime() > Date.now() - pe)).length > 1 ? " wbTabbed" : "") + '">' + v + '<div class="wbDayBars" role="list">' + x.map((Et, Ut) => {
      const Bt = po(h, Et), mt = ni(new Date(Et.datetime), /* @__PURE__ */ new Date()), It = Number(Et.templow), qt = Number(Et.temperature);
      return '<div class="wbDayBar" role="listitem" aria-label="' + Tt(ua(St.rangeRow, { day: Bt, low: De(h, It), high: De(h, qt) })) + '"><span class="wbRangeDay">' + Tt(Bt) + "</span>" + Me(Et.condition, 40, !1, "r" + Ut) + '<span class="wbRangeLo">' + Tt(De(h, It)) + '</span><span class="wbRangeTrack"><i class="wbRangeFill" style="background:' + lt + ";clip-path:inset(0 " + (100 - X(qt)) + "% 0 " + X(It) + '% round 4px)"></i>' + (mt && xe(kt) ? '<i class="wbRangeNow" style="left:' + X(Number(kt)) + '%"></i>' : "") + '</span><span class="wbRangeHi">' + Tt(De(h, qt)) + "</span></div>";
    }).join("") + "</div></div>";
  }
  const fi = [[-120, "#0d1530"], [-60, "#1c2550"], [-15, "#c9707a"], [30, "#f2a46a"], [60, "#b49bc8"], [90, "#5aa5e6"]], rs = [[-90, "#5aa5e6"], [-60, "#a99bd0"], [-30, "#f0a54a"], [15, "#c45a5a"], [60, "#3a2a5c"], [120, "#0d1530"]], Na = (h, g) => {
    if (g <= h[0][0]) return h[0][1];
    for (let v = 1; v < h.length; v++) if (g <= h[v][0]) {
      const [x, B] = h[v - 1], [V, Y] = h[v];
      return Ng(B, Y, (g - x) / (V - x));
    }
    return h[h.length - 1][1];
  }, Ie = (h, g, v) => {
    if (!g || !v) return fi[5][1];
    const x = (h.getTime() - v.getTime()) / ea;
    return x >= -90 ? Na(rs, x) : Na(fi, (h.getTime() - g.getTime()) / ea);
  }, ns = (h) => (h >= 60 ? Math.floor(h / 60) + "h " : "") + h % 60 + "m";
  function Gr(h) {
    const g = Wt, { rise: v, set: x } = ii(h, g), B = v && x ? Math.round((x.getTime() - v.getTime()) / ea) : 0, V = Math.floor(B / 60), Y = B % 60, X = (He) => He ? ca(He, h) : "–", G = new Date(g);
    G.setDate(G.getDate() + 1);
    const at = ii(h, G), lt = at.rise && at.set ? Math.round((at.set.getTime() - at.rise.getTime()) / ea) : 0, kt = new Date(g);
    kt.setDate(kt.getDate() - 1);
    const Nt = !!(v && x && g >= v && g <= x), Ot = !!(v && g < v), Et = Nt ? v : Ot ? ii(h, kt).set : x, Ut = Nt ? x : Ot ? v : at.rise, Bt = Et && Ut ? Math.min(1, Math.max(0, (g.getTime() - Et.getTime()) / (Ut.getTime() - Et.getTime()))) : 0, mt = Ut ? Math.max(0, Math.round((Ut.getTime() - g.getTime()) / ea)) : 0, It = Ut ? ns(mt) : "–", qt = Nt ? St.untilSunset : St.untilSunrise;
    return ya({
      icon: he.sunny,
      name: St.sun,
      sub: B ? ua(St.daylightShort, { hours: V, minutes: Y }) : void 0,
      cls: "wbSunTile",
      callouts: [[St.callout.riseTomorrow, X(at.rise)], [St.callout.setTomorrow, X(at.set)], ...lt ? [[St.callout.dayTomorrow, Math.floor(lt / 60) + "h " + lt % 60 + "m"]] : []],
      zone: '<div class="wbSunZone" style="background:' + Ie(g, v, x) + '"><svg class="wbSunTrack" data-up="' + (Nt ? 1 : 0) + '" data-f="' + Bt.toFixed(4) + '" aria-hidden="true"></svg><div class="wbSunCount"><span class="wbSunLeft">' + Tt(It) + '</span><span class="wbSunWord">' + Tt(qt) + '</span></div><span class="wbSunAt wbSunRise">' + Tt(X(v)) + '</span><span class="wbSunAt wbSunSet">' + Tt(X(x)) + "</span></div>" + // at M, the countdown alone (Matt, 10 Nov): M's zone has room for one line
      Ks(io(It, ""))
    });
  }
  const is = 22;
  function En(h) {
    const g = Math.round(h.clientWidth), v = Math.round(h.clientHeight), x = is, B = x / 2, V = g + "x" + v + ":" + h.dataset.f + ":" + h.dataset.up;
    if (g < x * 3 || v < x * 3 || h.dataset.drawn === V) return;
    h.dataset.drawn = V;
    const Y = "M" + B + " " + (v - x) + "V" + x + "A" + B + " " + B + " 0 0 1 " + x + " " + B + "H" + (g - x) + "A" + B + " " + B + " 0 0 1 " + (g - B) + " " + x + "V" + (v - x), X = "M" + (g - B) + " " + (v - x) + "A" + B + " " + B + " 0 0 1 " + (g - x) + " " + (v - B) + "H" + x + "A" + B + " " + B + " 0 0 1 " + B + " " + (v - x), G = 16, at = 6, lt = "M" + G + " 0H" + (g - G) + "A" + G + " " + G + " 0 0 1 " + g + " " + G + "V" + (v - G) + "A" + G + " " + G + " 0 0 1 " + (g - G) + " " + v + "H" + G + "A" + G + " " + G + " 0 0 1 0 " + (v - G) + "V" + G + "A" + G + " " + G + " 0 0 1 " + G + " 0ZM" + (x + at) + " " + x + "A" + at + " " + at + " 0 0 0 " + x + " " + (x + at) + "V" + (v - x - at) + "A" + at + " " + at + " 0 0 0 " + (x + at) + " " + (v - x) + "H" + (g - x - at) + "A" + at + " " + at + " 0 0 0 " + (g - x) + " " + (v - x - at) + "V" + (x + at) + "A" + at + " " + at + " 0 0 0 " + (g - x - at) + " " + x + "Z", kt = h.dataset.up === "1", Nt = Number(h.dataset.f) || 0, Ot = "http://www.w3.org/2000/svg";
    h.setAttribute("viewBox", "0 0 " + g + " " + v);
    const Et = document.createElementNS(Ot, "path");
    Et.setAttribute("d", kt ? Y : X), h.replaceChildren(Et);
    const Ut = Et.getTotalLength(), Bt = Et.getPointAtLength(Ut * Nt), mt = kt ? Ut : 0;
    h.innerHTML = '<defs><mask id="' + E + 'sun-day"><path d="' + Y + '" fill="none" stroke="#fff" stroke-width="' + x * 2 + '"></path></mask><mask id="' + E + 'sun-done"><path d="' + Y + '" fill="none" stroke="#fff" stroke-width="' + x * 2 + '" stroke-dasharray="' + (kt ? (mt * Nt).toFixed(1) + " " + (mt + 1).toFixed(1) : "0 99999") + '"></path></mask></defs><path class="wbSunBand" fill-rule="evenodd" d="' + lt + '"></path><path class="wbSunBand wbSunDay" fill-rule="evenodd" d="' + lt + '" mask="url(#' + E + 'sun-day)"></path><path class="wbSunBand wbSunDone" fill-rule="evenodd" d="' + lt + '" mask="url(#' + E + 'sun-done)"></path><circle class="wbSunDot' + (kt ? "" : " wbSunNight") + '" cx="' + Bt.x.toFixed(1) + '" cy="' + Bt.y.toFixed(1) + '" r="' + B + '"></circle>';
  }
  const jo = typeof ResizeObserver == "function" ? new ResizeObserver((h) => h.forEach((g) => En(g.target))) : null;
  function wr() {
    jo == null || jo.disconnect(), _.querySelectorAll("svg.wbSunTrack").forEach((h) => {
      En(h), jo == null || jo.observe(h);
    });
  }
  function pl(h, g, v) {
    const x = (Y) => E + "moon-" + Y, B = h > 0.995 ? "" : '<path class="wbMoonNight" filter="url(#' + x("terminator") + ')" d="' + Ig(61, 61, 57.9, h) + '"' + (g ? ' transform="translate(122 0) scale(-1 1)"' : "") + "></path>", V = (Y, X, G, at, lt, kt) => '<filter id="' + x(Y) + '" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="' + X + '" numOctaves="' + G + '" seed="' + at + '"></feTurbulence><feColorMatrix values="0.33 0.33 0.33 0 0 0.33 0.33 0.33 0 0 0.33 0.33 0.33 0 0 0 0 0 0 1"></feColorMatrix><feComponentTransfer>' + ["R", "G", "B"].map((Nt) => "<feFunc" + Nt + ' type="linear" slope="' + lt + '" intercept="' + kt + '"></feFunc' + Nt + ">").join("") + "</feComponentTransfer></filter>";
    return '<svg class="wbMoonArt" width="122" height="122" viewBox="0 0 122 122" aria-hidden="true"><defs><radialGradient id="' + x("fill") + '" cx="0.42" cy="0.38" r="0.68"><stop offset="0" stop-color="#ECECE8"></stop><stop offset="0.7" stop-color="#D2D2CD"></stop><stop offset="1" stop-color="#ACACA7"></stop></radialGradient><clipPath id="' + x("clip") + '"><circle cx="61" cy="61" r="54.9"></circle></clipPath><filter id="' + x("soften") + '" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2.6"></feGaussianBlur></filter><filter id="' + x("glow") + '" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.2"></feGaussianBlur></filter><filter id="' + x("terminator") + '" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="1"></feGaussianBlur></filter>' + V("mottle", "0.045", 4, 3, 1.8, -0.4) + V("grain", "1.2", 2, 7, 2, -0.5) + '</defs><g clip-path="url(#' + x("clip") + ')"><circle cx="61" cy="61" r="54.9" fill="url(#' + x("fill") + ')"></circle><g' + (v ? ' transform="rotate(180 61 61)"' : "") + '><g class="wbMaria" filter="url(#' + x("soften") + ')">' + qg.map(([Y, X, G, at, lt, kt]) => '<ellipse cx="' + Y + '" cy="' + X + '" rx="' + G + '" ry="' + at + '" fill-opacity="' + kt + '" transform="rotate(' + lt + " " + Y + " " + X + ')"></ellipse>').join("") + "</g>" + Vg.map(([Y, X, G]) => '<circle class="wbCrater" cx="' + Y + '" cy="' + X + '" r="' + G + '"></circle>').join("") + '<g class="wbRays" filter="url(#' + x("glow") + ')">' + jg.map(([Y, X]) => '<line x1="54.4" y1="95" x2="' + Y + '" y2="' + X + '"></line>').join("") + '</g><g class="wbBrightSpots" filter="url(#' + x("glow") + ')">' + Nh.map(([Y, X, G]) => '<circle cx="' + Y + '" cy="' + X + '" r="' + G * 2 + '"></circle>').join("") + "</g>" + Nh.map(([Y, X, G]) => '<circle class="wbBrightCenter" cx="' + Y + '" cy="' + X + '" r="' + G + '"></circle>').join("") + '</g><rect class="wbMottle" width="122" height="122" filter="url(#' + x("mottle") + ')"></rect><rect class="wbGrain" width="122" height="122" filter="url(#' + x("grain") + ')"></rect>' + B + '</g><circle cx="61" cy="61" r="54.9" fill="none" stroke="#B4B4B4" stroke-width="0.2"></circle></svg>';
  }
  function Do(h) {
    const g = Z, v = di(h), x = (v == null ? void 0 : v.lat) ?? 0, B = Vc(g), V = Rh(h), Y = V ? h.states[V] : void 0, X = Cn(Y) && lg.includes(Y.state) ? Y.state : Tg(B.phase), { rise: G, set: at } = v ? Lg(g, v.lat, v.lon) : {}, lt = B.phase > 0.5 != x < 0, kt = re(Math.round(B.fraction * 100), h.locale) + "%", Nt = G ?? at;
    return Nt && ca(Nt, h), ya({
      icon: he.night,
      name: St.moon,
      sub: St.phases[X],
      callouts: [...G ? [[St.callout.moonrise, ca(G, h)]] : [], ...at ? [[St.callout.moonset, ca(at, h)]] : [], [St.callout.lit, kt]],
      // at M, how much of it is lit (Matt, 10 Nov)
      zone: '<div class="wbMoonBox">' + pl(B.fraction, lt, x < 0) + "</div>" + Ks(io(re(Math.round(B.fraction * 100), h.locale), "%"))
    });
  }
  function Fe(h, g) {
    var Et;
    const v = ze(h, g, "wind_speed");
    if (!v || !xe(v.value)) return "";
    const x = ze(h, g, "wind_gust_speed"), B = ze(h, g, "wind_bearing"), V = B && xe(B.value) ? Number(B.value) : void 0, Y = Pg(Number(v.value), (Et = v.stateObj.attributes) == null ? void 0 : Et.wind_speed_unit), X = rl(h, v.stateObj, "wind_speed", v.value), G = V !== void 0 ? St.cardinal[sg[((V + 11.25) / 22.5 | 0) % 16]] : void 0, at = x ? Eh(h, x.stateObj, "wind_gust_speed", x.value) : void 0, lt = [G ? ua(St.windFrom, { direction: G }) : void 0, Y !== void 0 ? Y + " " + St.beaufort : void 0].filter(Boolean).join(" · ") || at, kt = (Ut, Bt) => {
      const mt = (Ut - 90) * Math.PI / 180;
      return [100 + Bt * Math.cos(mt), 100 + Bt * Math.sin(mt)];
    }, Nt = Array.from({ length: 36 }, (Ut, Bt) => Bt * 10).map((Ut) => {
      const Bt = Ut % 90 === 0, [mt, It] = kt(Ut, 97), [qt, He] = kt(Ut, Bt ? 83 : 89);
      return '<line class="wbTick' + (Bt ? " wbMajor" : "") + '" x1="' + mt + '" y1="' + It + '" x2="' + qt + '" y2="' + He + '"></line>';
    }).join(""), Ot = [["n", 0], ["e", 90], ["s", 180], ["w", 270]].map(([Ut, Bt]) => {
      const [mt, It] = kt(Bt, 64);
      return '<text class="wbLetter' + (Ut === "n" ? " wbNorth" : "") + '" x="' + mt + '" y="' + It + '">' + Tt(St.cardinal[Ut]) + "</text>";
    }).join("");
    return ya({ icon: he.windy, name: St.wind, sub: lt, cls: "wbWind", visual: '<svg viewBox="0 0 200 200" aria-hidden="true">' + Nt + Ot + (V !== void 0 ? '<path class="wbMarker" transform="rotate(' + V + ' 100 100)" d="M 100 24 L 91 5 L 109 5 Z"></path>' : "") + '<circle class="wbDisc" cx="100" cy="100" r="46"></circle><text class="wbSpeed" x="100" y="102">' + Tt(X.number) + '</text><text class="wbSpeedUnit" x="100" y="124">' + Tt(X.unit) + "</text></svg>" });
  }
  const mi = (h, g) => {
    if (h < 3) return St.advice.fine;
    if (h < 8) return St.advice.sunblock;
    const v = Date.now(), x = N("hourly").find((B) => B.uv_index != null && new Date(B.datetime).getTime() > v && B.uv_index < 6);
    return x && new Date(x.datetime).toDateString() === (/* @__PURE__ */ new Date()).toDateString() ? ua(St.advice.avoidUntil, { time: ca(new Date(x.datetime), g) }) : St.advice.avoidToday;
  };
  function ss(h, g) {
    const v = ze(h, g, "uv_index");
    if (!v || !xe(v.value)) return "";
    const x = Number(v.value), B = St.uvLevel[Bh(x)], V = /* @__PURE__ */ new Date();
    V.setHours(23, 59, 59, 999);
    const Y = N("hourly").filter((lt) => lt.uv_index != null && new Date(lt.datetime) > /* @__PURE__ */ new Date() && new Date(lt.datetime) <= V).reduce((lt, kt) => !lt || kt.uv_index > lt.uv ? { uv: kt.uv_index, time: new Date(kt.datetime) } : lt, void 0), X = cg[Bh(x)], G = 216 * Math.min(1, Math.max(0.08, 0.4 + (x - 4.5) * (0.5 / 5.5))), at = '<svg class="wbUvArt" viewBox="0 0 216 198" preserveAspectRatio="xMinYMin slice" aria-hidden="true"><defs><radialGradient id="' + E + 'uv-sun" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="' + G.toFixed(1) + '"><stop offset="0" style="stop-color:color-mix(in srgb, ' + X + ' 28%, #fff6dd)"></stop><stop offset=".62" style="stop-color:color-mix(in srgb, ' + X + ' 62%, #fff6dd)"></stop><stop offset="1" style="stop-color:' + X + '"></stop></radialGradient></defs><circle class="wbUvSun" cx="0" cy="0" r="' + G.toFixed(1) + '" fill="url(#' + E + 'uv-sun)"></circle></svg><div class="wbUvBig"><span class="wbUvNum">' + Tt(re(Math.round(x), h.locale)) + '</span><span class="wbUvWord">' + Tt(B) + "</span></div>" + Ks(io(re(Math.round(x), h.locale), ""));
    return ya({
      icon: he.sunnyAlert,
      name: St.metrics.uv_index,
      sub: Y && Y.uv > x ? ua(St.uvPeak, { level: B, uv_index: re(Math.round(Y.uv), h.locale), time: ca(Y.time, h) }) : B,
      zone: at,
      cls: "wbUv",
      callouts: [mi(x, h), [St.callout.now, re(Math.round(x), h.locale) + " · " + B], [St.callout.peak, Y && Y.uv > x ? re(Math.round(Y.uv), h.locale) + " at " + ca(Y.time, h) : St.callout.now]]
    });
  }
  function gi(h) {
    const g = N("daily")[0], v = $.temperatureHistory;
    if (!g || new Date(g.datetime).toDateString() !== (/* @__PURE__ */ new Date()).toDateString() || !xe(g.temperature) || !v || v.dailyHighs.length < J1) return "";
    const x = Number(g.temperature), B = v.dailyHighs.reduce((Bt, mt) => Bt + mt, 0) / v.dailyHighs.length, V = Math.round(x - B) || 0, Y = V > 0 ? "above" : V < 0 ? "below" : "same", X = [...v.days, { date: /* @__PURE__ */ new Date(), high: x, today: !0 }], G = X.map((Bt) => Bt.high).concat(B), at = Math.min(...G) - 1, lt = Math.max(...G) + 1, kt = (Bt) => (1 - (Bt - at) / (lt - at)) * 100, Nt = (Bt) => (Bt + 0.5) / X.length * 100, Ot = X.map((Bt, mt) => [Nt(mt), kt(Bt.high)]), Et = Ot.map(([Bt, mt], It) => (It ? "L" : "M") + Bt.toFixed(2) + " " + mt.toFixed(2)).join(""), Ut = '<div class="wbCompareBars wbTrend" aria-hidden="true"><div class="wbTrendPlot"><svg viewBox="0 0 100 100" preserveAspectRatio="none"><defs><linearGradient id="' + E + 'trend" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--primary)" stop-opacity=".28"></stop><stop offset="1" style="stop-color:var(--primary)" stop-opacity="0"></stop></linearGradient></defs><path class="wbTrendArea" d="' + Et + "L" + Ot[Ot.length - 1][0].toFixed(2) + " 100L" + Ot[0][0].toFixed(2) + ' 100Z" fill="url(#' + E + 'trend)"></path><line class="wbAvgLine" x1="0" x2="100" y1="' + kt(B).toFixed(2) + '" y2="' + kt(B).toFixed(2) + '" vector-effect="non-scaling-stroke"></line><path class="wbTrendLine" d="' + Et + '" vector-effect="non-scaling-stroke"></path></svg><span class="wbTrendAvg" style="top:' + kt(B).toFixed(2) + '%">' + Tt(De(h, B)) + "</span>" + X.map((Bt, mt) => {
      const It = Bt.today ? " wbToday" : "", qt = "left:" + Nt(mt).toFixed(2) + "%;top:" + kt(Bt.high).toFixed(2) + "%";
      return '<i class="wbTrendDot' + It + '" style="' + qt + '"></i><span class="wbAvgValue' + It + '" style="' + qt + '">' + Tt(De(h, Bt.high)) + "</span>";
    }).join("") + '</div><div class="wbTrendDays">' + X.map((Bt, mt) => '<span class="wbAvgDay' + (Bt.today ? " wbToday" : "") + '" style="left:' + Nt(mt).toFixed(2) + '%">' + Tt(vg(Bt.date, h)) + "</span>").join("") + "</div></div>";
    return ya({
      icon: he.chartLine,
      name: St.metrics.compared_to_average,
      double: !0,
      sub: ua(St.highsLastDays, { days: v.days.length }),
      visual: '<div class="wbCompare"><div class="wbCompareText"><div class="wbCompareNumber">' + (V > 0 ? "+" : "") + Tt(De(h, V)) + '</div><div class="wbCompareWords">' + Tt(St.average[Y]) + '</div><div class="wbCompareTemps">' + Tt(ua(St.todayVsAverage, { today: De(h, x), average: De(h, B) })) + "</div></div>" + Ut + "</div>"
    });
  }
  function hl(h, g) {
    const v = ze(h, g, "humidity");
    if (!v || !xe(v.value)) return "";
    const x = ze(h, g, "dew_point"), B = Math.max(0, Math.min(100, Number(v.value)));
    return ya({
      icon: he.waterPercent,
      name: St.metrics.humidity,
      sub: x && xe(x.value) ? ua(St.dewPoint, { dew_point: De(h, x.value) }) : void 0,
      backdrop: '<div class="wbWater" style="height:' + B + '%"><div class="wbMist"></div><div class="wbBody"></div><div class="wbHaze wbOne"></div><div class="wbHaze wbTwo"></div></div>',
      visual: '<div class="wbWaterValue">' + io(re(Math.round(Number(v.value)), h.locale), "%") + "</div>"
    });
  }
  function ls(h, g) {
    var Bt, mt, It;
    const v = ze(h, g, "pressure");
    if (!v || !xe(v.value)) return "";
    const x = Number(v.value), B = (Bt = v.stateObj.attributes) == null ? void 0 : Bt.pressure_unit, V = Ph(x, B), Y = ((mt = $.pressureHistory) == null ? void 0 : mt.entityId) === v.stateObj.entity_id ? Ph($.pressureHistory.value, B) : void 0;
    let X;
    if (V !== void 0 && Y !== void 0) {
      const qt = V - Y;
      X = qt >= xh ? "rising" : qt <= -xh ? "falling" : "steady";
    }
    const G = rl(h, v.stateObj, "pressure", Math.round(x)), at = v.stateObj, lt = (qt) => B === "inHg" ? Math.round(qt * 100) / 100 : Math.round(qt), kt = (qt) => Eh(h, at, "pressure", lt(qt)), Nt = Y !== void 0 ? $.pressureHistory.value : void 0, Ot = Nt !== void 0 ? lt(x - Nt) : void 0, Et = (It = at.entity_id) != null && It.startsWith("weather.") ? N("hourly").find((qt) => xe(qt.pressure) && new Date(qt.datetime).getTime() >= Date.now() + 3 * pe - 30 * ea) : void 0, Ut = [
      ...X ? [St.advice[X]] : [],
      ...Nt !== void 0 ? [[St.callout.hoursAgo, kt(Nt)], [St.callout.change, (Ot > 0 ? "+" : Ot < 0 ? "−" : "") + kt(Math.abs(Ot))]] : [],
      ...Et ? [[St.callout.inHours, kt(Number(Et.pressure))]] : []
    ];
    return ya({
      icon: he.gauge,
      name: St.metrics.pressure,
      sub: X ? St.pressure[X] : void 0,
      cls: "wbPressure",
      callouts: Ut,
      zone: '<div class="wbTapeRow"><div class="wbTapeValue">' + io(G.number) + '<span class="wbTapeUnit">' + Tt(G.unit) + "</span></div>" + (V !== void 0 ? $t(h, V) : "") + "</div>"
    });
  }
  function $t(h, g) {
    const B = Math.floor(g) - 11;
    return '<svg class="wbTape" viewBox="0 0 76 200" preserveAspectRatio="xMaxYMid meet" aria-hidden="true">' + Array.from({ length: 24 }, (V, Y) => B + Y).map((V) => {
      const Y = 100 - (V - g) * 9;
      if (Y < 22 || Y > 178) return "";
      const X = V % 5 === 0;
      return '<g opacity="' + Math.max(0.15, 1 - Math.abs(Y - 100) / 100) + '"><line class="wbTapeTick" x1="' + (X ? 2 : 8) + '" x2="26" y1="' + Y + '" y2="' + Y + '"></line>' + (X ? '<text class="wbTapeLabel" x="33" y="' + Y + '">' + Tt(re(V, h.locale, { useGrouping: !1 })) + "</text>" : "") + "</g>";
    }).join("") + '<text class="wbTapeEnd" x="14" y="8">' + Tt(St.high) + '</text><text class="wbTapeEnd" x="14" y="192">' + Tt(St.low) + '</text><line class="wbTapeMarker" x1="0" x2="30" y1="100" y2="100"></line></svg>';
  }
  function yt(h) {
    var G, at;
    const g = jc(h), v = g ? h.states[g] : void 0;
    if (!v || ((G = $.rain) == null ? void 0 : G.entityId) !== g || !xe($.rain.change)) return "";
    const x = ((at = v.attributes) == null ? void 0 : at.unit_of_measurement) ?? "", B = st(h, "hourly"), V = Date.now() + Ha, Y = N("hourly").filter((lt) => lt.precipitation != null && new Date(lt.datetime).getTime() <= V), X = Y.reduce((lt, kt) => lt + Number(kt.precipitation), 0);
    return ya({
      icon: he.rainy,
      name: St.metrics.precipitation,
      sub: B && Y.length ? ua(St.rainExpected, { amount: re(X, h.locale, { maximumFractionDigits: 1 }) + " " + Or(h, B, "precipitation") }) : St.rainLast24h,
      visual: io(re($.rain.change, h.locale, { maximumFractionDigits: 1 }), x) + (Y.length > 1 ? Wg(Y.map((lt) => ({ label: "", value: Number(lt.precipitation) }))) : "")
    });
  }
  function ke(h, g) {
    const v = ze(h, g, "visibility");
    if (!v || !xe(v.value)) return "";
    const x = rl(h, v.stateObj, "visibility", v.value), B = E1(Number(v.value), Or(h, v.stateObj, "visibility"));
    return ya({
      icon: he.eyeOutline,
      name: St.metrics.visibility,
      sub: St.visibilityLevel[B1(B)],
      visual: '<div class="wbSea"><canvas class="wbSeaArt" data-wb-sea="' + B + '" aria-hidden="true"></canvas><div class="wbSeaFact">' + Tt(jt(h, B)) + '</div><div class="wbSeaValue">' + io(x.number, x.unit) + "</div></div>"
    });
  }
  function jt(h, g) {
    var V;
    const v = D1((V = h.config) == null ? void 0 : V.country, g);
    if (v) return ua(St.visibilityLandmarks, { from: v.from, to: v.to });
    const x = g / eg * 60;
    if (x < 60) {
      const Y = x < 5 ? Math.max(1, Math.round(x)) : 5 * Math.round(x / 5);
      if (Y < 60) return ua(St.walkMinutes, { minutes: re(Y, h.locale) });
    }
    const B = Math.max(1, Math.round(x / 30) / 2);
    return B < 8 ? ua(St.walkHours, { hours: re(B, h.locale) }) : St.walkDay;
  }
  function $e(h) {
    $.categories === void 0 && ba(h);
    const g = Vt(h), v = (G) => G.map((at) => h.states[at]).filter(Cn), x = v(g.air), B = v(g.pollen);
    if (!x.length && !B.length) return "";
    const V = [...x, ...B], Y = (G) => B.includes(G) ? he.flower : he.airFilter, X = V.find((G) => G.entity_id === dt.aq);
    return X ? ho(h, X, Y(X)) : '<div class="wbCard wbHc wbAq"><div class="wbHeader"><h2 class="wbTitle">' + Tt(St.airQuality) + '</h2></div><div class="wbAqTiles">' + V.map((G) => '<button class="wbTile" data-wb="aq-open" data-entity="' + Tt(G.entity_id) + '"><span class="wbChip">' + fr(Y(G)) + '</span><span class="wbText"><span class="wbName">' + Tt(Rr(h, G)) + '</span><span class="wbSub">' + Tt(pr(h, G)) + "</span></span></button>").join("") + "</div></div>";
  }
  function ho(h, g, v) {
    var lt, kt, Nt;
    const x = ((lt = g.attributes) == null ? void 0 : lt.unit_of_measurement) ?? "", B = ((kt = g.attributes) == null ? void 0 : kt.device_class) === "pm25" && x === _h && xe(g.state), V = Number(g.state), Y = B ? Zs(V) : void 0, X = ((Nt = $.aqHistory) == null ? void 0 : Nt.entityId) === g.entity_id ? $.aqHistory.points : void 0, G = (Ot) => Math.min(100, Math.max(0, Ot / Ys * 100));
    let at;
    if (X && X.length > 1) at = Oh(X, (Ot) => (re(Ot, h.locale, { maximumFractionDigits: 1 }) + " " + x).trim());
    else if (Y) {
      let Ot = 0;
      const Et = qu.map(([Ut, Bt]) => {
        const mt = G(Math.min(Bt, Ys)), It = Sh[Ut] + " " + Ot + "% " + mt + "%";
        return Ot = mt, It;
      });
      at = '<div class="wbScale" role="meter" aria-label="' + Tt(St.fineParticles) + '" aria-valuemin="0" aria-valuemax="' + Ys + '" aria-valuenow="' + V + '" style="background:linear-gradient(to right, ' + Et.join(", ") + ')"><i style="left:' + G(V) + '%"></i></div><div class="wbGraphNote"><span>0</span><span>' + Ys + " " + _h + "</span></div>";
    } else at = '<span class="wbGraphNote"><span>' + Tt(pr(h, g)) + "</span></span>";
    return '<div class="wbCard wbHc wbAq wbAqOpen"><div class="wbOpen"><div class="wbOpenHead"><span class="wbChip">' + fr(v) + '</span><span class="wbText"><span class="wbName">' + Tt(Rr(h, g)) + '</span><span class="wbSub">' + Tt(pr(h, g)) + (Y ? " · " + Tt(St.aqLevel[Y]) : "") + '</span></span><button class="wbBack" title="' + Tt(St.back) + '" data-wb="aq-close">' + fr(he.back) + '</button></div><div class="wbGraph">' + at + "</div></div></div>";
  }
  const $r = { good: "Good", fair: "Fair", moderate: "Moderate", poor: "Poor", very_poor: "Very poor", extremely_poor: "Extremely poor" }, ul = (h) => h <= 50 ? "Good" : h <= 100 ? "Moderate" : h <= 150 ? "Unhealthy for some" : h <= 200 ? "Unhealthy" : h <= 300 ? "Very unhealthy" : "Hazardous";
  function uo(h) {
    const g = /* @__PURE__ */ new Map();
    return Object.values(h.states || {}).filter((v) => {
      var x;
      return v.entity_id.startsWith("sensor.") && ll.includes(((x = v.attributes) == null ? void 0 : x.device_class) ?? "") && Cn(v) && pi(h, v.entity_id);
    }).sort((v, x) => v.entity_id.localeCompare(x.entity_id)).forEach((v) => {
      g.has(v.attributes.device_class) || g.set(v.attributes.device_class, v);
    }), ll.map((v) => g.get(v)).filter(Boolean);
  }
  const Bn = (h) => Object.values(h.states || {}).filter((g) => {
    var v, x;
    return g.entity_id.startsWith("sensor.") && Cn(g) && pi(h, g.entity_id) && (((x = (v = h.entities) == null ? void 0 : v[g.entity_id]) == null ? void 0 : x.translation_key) ?? g.entity_id).toLowerCase().includes("pollen");
  }), cs = ["none", "very_low", "low", "moderate", "high", "very_high"], yr = (h) => xe(h.state) ? Number(h.state) : cs.indexOf(String(h.state).toLowerCase().replace(/ /g, "_")), _a = (h) => {
    const g = String(h).replace(/_/g, " ");
    return g[0].toUpperCase() + g.slice(1);
  }, bi = (h, g, v) => {
    const x = v ? h === "aqi" ? g <= 50 ? "good" : g <= 100 ? "moderate" : "poor" : h === "pm25" ? Zs(g) : null : null;
    return x === "good" || x === "fair" ? St.advice.window : x === "moderate" || x === null ? St.advice.fine : St.advice.closed;
  }, fl = ["good", "fair", "moderate", "poor", "very_poor", "extremely_poor"], zo = (h) => fl[h <= 50 ? 0 : h <= 100 ? 1 : h <= 150 ? 2 : h <= 200 ? 3 : h <= 300 ? 4 : 5], xr = "M43 43q1 8 0 10M77 42q1 8 -1 10", Ur = {
    good: [xr, "M34 69Q61 98 86 67"],
    fair: [xr, "M40 74Q61 89 81 72"],
    moderate: [xr, "M41 79Q60 76 80 81"],
    poor: [xr, "M41 85Q60 73 80 86"],
    very_poor: ["M36 38l13 5M84 37l-13 5M43 48q1 7 0 9M77 47q1 7 -1 9", "M37 90Q60 64 84 89"],
    extremely_poor: ["M37 41l12 11M49 41l-12 11M71 40l12 11M83 40l-12 11", "M36 84q6 -8 12 0t12 0t12 0t12 0"]
  }, ds = (h) => '<svg class="wbAqFace" viewBox="0 0 120 120" aria-hidden="true"><path d="M60 9C89 8 112 32 110 61C109 90 87 112 58 111C30 110 9 88 10 59C11 31 33 10 63 12"></path><path class="wbAqEyes" d="' + Ur[h][0] + '"></path><path d="' + Ur[h][1] + '"></path></svg>';
  function ml(h) {
    const g = uo(h), v = g[0];
    if (!v) return ya({ icon: he.airFilter, name: St.airQuality, sub: St.noAir, visual: io("–", ""), cls: "wbBase" });
    const x = v.attributes.device_class, B = Number(v.state), V = xe(v.state), Y = x === "aqi" && V ? ul(B) : x === "pm25" && V ? $r[Zs(B)] : pr(h, v), X = V ? re(Math.round(B), h.locale) : String(v.state), G = x === "aqi" ? "AQI" : v.attributes.unit_of_measurement || "", at = V && x === "aqi" ? zo(B) : V && x === "pm25" ? Zs(B) : null;
    return ya(at ? {
      icon: he.airFilter,
      name: St.airQuality,
      sub: Y,
      cls: "wbAqSmile",
      zone: '<div class="wbAqFill" style="background:' + Sh[at] + '">' + ds(at) + '<div class="wbAqBig"><span class="wbAqNum">' + Tt(X) + "</span>" + (G ? '<span class="wbAqUnit">' + Tt(G) + "</span>" : "") + "</div></div>" + Ks(io(X, G)),
      callouts: [bi(x, B, V), ...g.slice(1, 3).map((lt) => [Rr(h, lt), pr(h, lt)])]
    } : {
      icon: he.airFilter,
      name: St.airQuality,
      sub: Y,
      cls: "wbBase",
      zone: io(X, G),
      callouts: [bi(x, B, V), ...g.slice(1, 3).map((lt) => [Rr(h, lt), pr(h, lt)])]
    });
  }
  const gl = [
    ["wbSeed", '<svg viewBox="0 0 22 30" aria-hidden="true"><path d="M11 28V11" fill="none" stroke="currentColor" stroke-width="1"></path><path d="M11 11L3 6M11 11L5 2.5M11 11L8.5 1M11 11L13.5 1M11 11L17 2.5M11 11L19 6" fill="none" stroke="currentColor" stroke-width=".8" stroke-linecap="round"></path><circle cx="11" cy="28.5" r="1.4" fill="currentColor"></circle></svg>'],
    ["wbGrain", '<svg viewBox="0 0 12 12" aria-hidden="true"><circle cx="6" cy="6" r="3.3" fill="currentColor"></circle><path d="M6 1.2v1.4M6 9.4v1.4M1.2 6h1.4M9.4 6h1.4M2.6 2.6l1 1M8.4 8.4l1 1M2.6 9.4l1-1M8.4 3.6l1-1" stroke="currentColor" stroke-width=".9" stroke-linecap="round"></path></svg>'],
    ["wbStem", '<svg viewBox="0 0 10 30" aria-hidden="true"><path d="M5 29Q3.6 18 5 8" fill="none" stroke="currentColor" stroke-width="1"></path><ellipse cx="5" cy="6" rx="2.3" ry="4.6" fill="currentColor"></ellipse></svg>']
  ], fo = (h) => {
    const g = [1, 3, 5, 7, 10, 13][Math.max(0, Math.min(5, Number.isFinite(h) ? Math.round(h) : 0))];
    return '<div class="wbPollenAir" aria-hidden="true">' + Array.from({ length: g }, (v, x) => {
      const [B, V] = gl[x % 3], Y = 10 + x * 7 % 9, X = 2.6 + x * 5 % 4 * 0.4;
      return '<span class="wbFloat ' + B + '" style="top:' + (4 + x * 37 % 52) + "%;--x:" + (x * 29 % 90 + 4) + "%;--s:" + (0.8 + x * 13 % 5 / 10).toFixed(1) + ";animation-duration:" + Y + "s;animation-delay:-" + (x * 2.3 % Y).toFixed(1) + 's"><span class="wbPush"><span class="wbBob" style="animation-duration:' + X.toFixed(1) + "s;animation-delay:-" + (x * 0.7 % X).toFixed(1) + 's">' + V + "</span></span></span>";
    }).join("") + "</div>";
  };
  function ps(h) {
    const g = Bn(h).sort((B, V) => yr(V) - yr(B));
    if (!g.length) return ya({ icon: he.flower, name: St.pollen, sub: St.noPollen, visual: io("–", ""), cls: "wbBase" });
    const v = g[0], x = (B) => xe(B.state) ? pr(h, B) : _a(B.state);
    return ya({
      icon: he.flower,
      name: St.pollen,
      sub: Rr(h, v) + " · " + x(v),
      cls: "wbBase wbPollen",
      zone: fo(yr(v)) + io(x(v), ""),
      callouts: g.slice(0, 3).map((B) => [Rr(h, B), x(B)])
    });
  }
  function Mr(h) {
    var X;
    const g = Date.now(), v = N("hourly").filter((G) => {
      const at = new Date(G.datetime).getTime();
      return at > g - pe && at < g + 12 * pe;
    }), x = v.find((G) => (G.precipitation_probability ?? 0) >= 50 || (G.precipitation ?? 0) >= 0.2), B = x ? ua(St.rainFrom, { time: ca(new Date(Math.max(g, new Date(x.datetime).getTime())), h) }) : v.length ? St.noRain12 : void 0, V = (T == null ? void 0 : T()) || "rainviewer";
    let Y;
    if (V.startsWith("camera:")) {
      const G = h.states[V.slice(7)], at = G && G.state !== "unavailable" && ((X = G.attributes) == null ? void 0 : X.entity_picture);
      Y = at ? '<div class="wbRadar wbRadarCam" aria-hidden="true"><img class="wbRadarImg" src="' + Tt(at) + '" data-src="' + Tt(at) + '" alt=""></div>' : '<div class="wbRadar" aria-hidden="true"><span class="wbRadarNote">' + Tt(St.cameraOff) + "</span></div>";
    } else {
      const G = di(h);
      Y = G ? '<div class="wbRadar wbRadarMap" aria-hidden="true" data-lat="' + G.lat + '" data-lon="' + G.lon + '"><i class="wbRadarHome"></i></div>' : '<div class="wbRadar" aria-hidden="true"><i class="wbRadarRing"></i><i class="wbRadarHome"></i><span class="wbRadarNote">' + Tt(St.noLocation) + "</span></div>";
    }
    return ya({ icon: he.radar, name: St.rainRadar, sub: B, cls: "wbBase wbRadarTile", visual: Y });
  }
  const Go = {
    current: Ln,
    hourly: ui,
    sun: Gr,
    moon: Do,
    wind: Fe,
    uv_index: ss,
    compared_to_average: gi,
    humidity: hl,
    pressure: ls,
    precipitation: yt,
    visibility: ke,
    air_quality: $e,
    aq_tile: ml,
    pollen_tile: ps,
    radar_tile: Mr
  }, Eo = [["day", "Last 24 hours", 1], ["week", "Last 7 days", 7], ["month", "Last 30 days", 30]], Ca = (h, g) => {
    var v;
    return g.toLocaleDateString((v = h.locale) == null ? void 0 : v.language, { day: "numeric", month: "short" });
  }, vi = (h) => {
    const g = new Date(h);
    return g.setMinutes(g.getMinutes() - g.getTimezoneOffset()), g.toISOString().slice(0, 10);
  }, Aa = () => {
    const h = dt.range, g = Date.now();
    if (h.preset !== "custom") {
      const B = Eo.find(([V]) => V === h.preset)[2];
      return [g - B * Ha, g];
    }
    const v = Nr(/* @__PURE__ */ new Date(h.from + "T00:00")).getTime(), x = Math.min(g, Nr(/* @__PURE__ */ new Date(h.to + "T00:00")).getTime() + Ha);
    return [Math.min(v, x - pe), x];
  }, Yr = (h) => {
    const g = dt.range;
    if (g.preset !== "custom") return Eo.find(([B]) => B === g.preset)[1];
    const [v, x] = Aa();
    return g.from === g.to ? Ca(h, new Date(v)) : Ca(h, new Date(v)) + " – " + Ca(h, new Date(x - 1));
  }, Zr = () => dt.range.preset === "custom" ? dt.range.from + "_" + dt.range.to : dt.range.preset, Ae = (h, g) => g - h <= 2 * Ha, Pn = (h, g, v, x) => Ae(v, x) ? ca(g, h) : Ca(h, g), wi = (h, g = 60) => {
    const v = Math.max(1, Math.ceil(h.length / g));
    return h.filter((x, B) => B % v === 0 || B === h.length - 1);
  }, hs = (h, g, v, x, B = !1) => h.callWS({
    type: "history/history_during_period",
    start_time: new Date(v).toISOString(),
    end_time: new Date(x).toISOString(),
    entity_ids: [g],
    minimal_response: B,
    no_attributes: B,
    significant_changes_only: !1
  }), kr = (h) => async (g, v, x, B) => {
    const V = ze(g, v, h);
    if (!V) return [];
    const Y = V.stateObj.entity_id, X = await hs(g, Y, x, B);
    return wi(((X == null ? void 0 : X[Y]) ?? []).map((G) => {
      var kt;
      const at = ((kt = G.a) == null ? void 0 : kt[h]) ?? (xe(G.s) ? Number(G.s) : void 0), lt = (G.lu ?? G.lc) * 1e3;
      return typeof at == "number" && lt >= x && lt <= B ? { t: new Date(lt), value: at } : null;
    }).filter(Boolean)).map((G) => ({ label: Pn(g, G.t, x, B), value: G.value }));
  }, us = (h, g) => async (v, x, B, V) => {
    const Y = h(v);
    if (!Y) return [];
    const X = Y.entity_id, G = await hs(v, X, B, V, !0);
    return wi(((G == null ? void 0 : G[X]) ?? []).map((at) => {
      const lt = g(at.s), kt = at.lu * 1e3;
      return lt == null || !Number.isFinite(lt) || kt < B || kt > V ? null : { t: new Date(kt), value: lt };
    }).filter(Boolean)).map((at) => ({ label: Pn(v, at.t, B, V), value: at.value }));
  }, fs = (h, g) => async (v, x, B, V) => {
    const Y = di(v);
    if (!Y) return [];
    const X = [];
    if (Ae(B, V)) for (let G = B; G <= V; G += pe / 2) X.push({ label: ca(new Date(G), v), value: h(new Date(G), Y) });
    else for (let G = V; G >= B; G -= Ha) {
      const at = new Date(G), lt = g(at, Y, v);
      lt != null && X.unshift({ label: Ca(v, at), value: lt });
    }
    return wi(X);
  }, Za = (h) => Bn(h).sort((g, v) => yr(v) - yr(g))[0], $o = (h, g, v) => {
    const x = ze(h, g, v);
    return x ? Or(h, x.stateObj, v) : "";
  }, Kr = {
    current: { name: () => St.modes.temperature, icon: () => he.sunny, load: kr("temperature"), fmt: (h, g, v) => De(h, v), now: (h, g) => {
      var v;
      return De(h, (v = ze(h, g, "temperature")) == null ? void 0 : v.value);
    } },
    sun: {
      name: () => St.sun,
      icon: () => he.sunny,
      load: fs((h, g) => Math.round(dl(h, g.lat, g.lon) / Ma), (h, g, v) => {
        const x = ii(v, h);
        return x.rise && x.set ? Math.round((x.set - x.rise) / pe * 10) / 10 : null;
      }),
      fmt: (h, g, v, x) => x ? re(v, h.locale) + "°" : re(v, h.locale) + " h",
      sub: (h) => h ? "How high the sun was" : "Hours of daylight a day"
    },
    moon: {
      name: () => St.moon,
      icon: () => he.night,
      load: fs((h) => Math.round(Vc(h).fraction * 100), (h) => Math.round(Vc(h).fraction * 100)),
      fmt: (h, g, v) => re(v, h.locale) + "%",
      sub: () => "How much of it was lit"
    },
    uv_index: { name: () => St.metrics.uv_index, icon: () => he.sunnyAlert, load: kr("uv_index"), fmt: (h, g, v) => re(Math.round(v * 10) / 10, h.locale), now: (h, g) => {
      const v = ze(h, g, "uv_index");
      return v ? re(Number(v.value), h.locale) : "";
    } },
    humidity: { name: () => St.metrics.humidity, icon: () => he.waterPercent, load: kr("humidity"), fmt: (h, g, v) => re(Math.round(v), h.locale) + "%", now: (h, g) => {
      const v = ze(h, g, "humidity");
      return v ? re(Math.round(Number(v.value)), h.locale) + "%" : "";
    } },
    pressure: { name: () => St.metrics.pressure, icon: () => he.gauge, load: kr("pressure"), fmt: (h, g, v) => re(Math.round(v), h.locale) + " " + $o(h, g, "pressure"), now: (h, g) => {
      const v = ze(h, g, "pressure");
      return v ? re(Math.round(Number(v.value)), h.locale) + " " + $o(h, g, "pressure") : "";
    } },
    wind: { name: () => St.wind, icon: () => he.windy, load: kr("wind_speed"), fmt: (h, g, v) => re(Math.round(v), h.locale) + " " + $o(h, g, "wind_speed"), now: (h, g) => {
      const v = ze(h, g, "wind_speed");
      return v ? re(Math.round(Number(v.value)), h.locale) + " " + $o(h, g, "wind_speed") : "";
    } },
    visibility: { name: () => St.metrics.visibility, icon: () => he.eyeOutline, load: kr("visibility"), fmt: (h, g, v) => re(Math.round(v * 10) / 10, h.locale) + " " + $o(h, g, "visibility"), now: (h, g) => {
      const v = ze(h, g, "visibility");
      return v ? re(Number(v.value), h.locale) + " " + $o(h, g, "visibility") : "";
    } },
    aq_tile: {
      name: (h) => uo(h)[0] ? Rr(h, uo(h)[0]) : St.airQuality,
      icon: () => he.airFilter,
      load: us((h) => uo(h)[0], (h) => xe(h) ? Number(h) : null),
      fmt: (h, g, v) => {
        var V, Y;
        const x = uo(h)[0], B = (V = x == null ? void 0 : x.attributes) == null ? void 0 : V.device_class;
        return re(Math.round(v * 10) / 10, h.locale) + (B === "aqi" ? " AQI" : (Y = x == null ? void 0 : x.attributes) != null && Y.unit_of_measurement ? " " + x.attributes.unit_of_measurement : "");
      },
      now: (h) => {
        const g = uo(h)[0];
        return g ? pr(h, g) : "";
      }
    },
    pollen_tile: {
      name: (h) => Za(h) ? Rr(h, Za(h)) : St.pollen,
      icon: () => he.flower,
      load: us(Za, (h) => {
        const g = yr({ state: h });
        return g < 0 ? null : g;
      }),
      fmt: (h, g, v) => _a(cs[Math.round(v)] || ""),
      now: (h) => {
        const g = Za(h);
        return g ? _a(g.state) : "";
      }
    }
  }, Uo = {};
  let yi = null;
  async function xi(h) {
    const g = n == null ? void 0 : n();
    if (!g || !Kr[h]) return;
    const v = h + "|" + Zr(), [x, B] = Aa();
    if (Uo[v] && Date.now() - Uo[v].at < 5 * ea) return;
    Uo[v] = { at: Date.now(), points: null };
    try {
      Uo[v].points = await Kr[h].load(g, Ua(g), x, B);
    } catch {
      Uo[v].points = [];
    }
    oa(!0), yi === h && dt.graph === h && (yi = null, bh(W.querySelector(".wbGraphCard")));
    const V = dt.graph === h && W.querySelector(".wbGraph .wbChart");
    V && Iu(V, V.querySelector(".wbLine"), V.querySelectorAll(".wbArea"));
  }
  function Rn(h, g) {
    const v = dt.range, x = vi(Date.now()), [B, V] = Aa(), Y = v.pickFrom || vi(B), X = v.pickTo || vi(V - 1);
    return '<div class="wbRangePick" role="dialog" aria-label="Choose date range"><div class="wbRangePresets">' + Eo.map(([G, at]) => '<button class="wbRangePreset" aria-pressed="' + (v.preset === G) + '" data-wb="graph-preset" data-range="' + G + '" data-wb-focus="graph-preset-' + G + '">' + Tt(at) + "</button>").join("") + '</div><div class="wbRangeDates"><label><span>From</span><input type="date" data-range-from value="' + Y + '" max="' + x + '"></label><label><span>To</span><input type="date" data-range-to value="' + X + '" max="' + x + '"></label></div><button class="wbRangeApply" data-wb="graph-apply" data-wb-focus="graph-apply">Show these dates</button></div>';
  }
  function ms(h, g, v) {
    var kt;
    const x = Kr[v], [B, V] = Aa(), Y = Ae(B, V), X = (kt = Uo[v + "|" + Zr()]) == null ? void 0 : kt.points, G = Math.max(120, Math.min(520, innerWidth - (innerWidth <= 620 ? 0 : 32)) - 2 * 18 - 32), lt = X ? X.length > 1 ? Oh(X, (Nt) => x.fmt(h, g, Nt, Y), 220, G) : '<span class="wbGraphNote"><span>No history for these dates</span></span>' : '<span class="wbGraphNote"><span>Loading…</span></span>';
    return '<div class="wbPopupBox"><div class="wbCard wbSquare wbGraphCard" role="dialog" aria-modal="true" aria-label="' + Tt(x.name(h)) + '"><div class="wbHead"><div class="wbChip wbPlain">' + Vu(x.icon(h)) + '</div><div class="wbText"><span class="wbName">' + Tt(x.name(h)) + '</span><span class="wbSub">' + Tt(x.sub ? x.sub(Y) : x.now ? x.now(h, g) : "") + '</span></div><button class="wbBack" title="Close" data-wb="graph-close" data-wb-focus="graph-close">' + fr(he.close) + '</button></div><button class="wbRangeBtn" aria-haspopup="dialog" aria-expanded="' + !!dt.picking + '" title="Choose date range" data-wb="graph-pick" data-wb-focus="graph-pick">' + fr(he.calendar) + "<span>" + Tt(Yr(h)) + "</span>" + fr(he.chevronDown) + '</button><div class="wbGraph">' + lt + "</div></div>" + (dt.picking ? Rn() : "") + "</div>";
  }
  function oa(h) {
    var Nt, Ot, Et, Ut, Bt;
    const g = n == null ? void 0 : n();
    if (!g || et) return;
    const v = Ua(g);
    Ct(g, v), $.lastFetch || qr();
    const x = Vt(g), B = Rh(g), V = jc(g), Y = [
      ...v.map((mt) => g.states[mt]),
      g.states["sun.sun"],
      B && g.states[B],
      V && g.states[V],
      ...x.air.map((mt) => g.states[mt]),
      ...x.pollen.map((mt) => g.states[mt]),
      ...U.some((mt) => k.includes(mt)) ? [...uo(g), ...Bn(g)] : [],
      g.locale,
      g.config,
      g.entities,
      Math.floor(Date.now() / ea)
    ];
    if (!h && ot && Y.length === ot.length && Y.every((mt, It) => mt === ot[It])) return;
    ot = Y;
    const X = _.getRootNode(), G = X.activeElement || document.activeElement;
    for (const mt of U) {
      const It = O[mt];
      let qt = "";
      try {
        qt = Go[mt](g, v) || "";
      } catch {
        qt = "";
      }
      if (qt === It.html) continue;
      const He = G && It.el.contains(G) ? (Nt = G.dataset) == null ? void 0 : Nt.wbFocus : void 0, Pt = It.el.querySelector(".wbStripScroll"), be = Pt ? Pt.scrollLeft : null;
      It.html = qt, It.el.hidden = !qt, It.el.innerHTML = qt;
      const ve = It.el.querySelector(".wbStripScroll");
      ve && be != null ? ve.scrollTo({ left: be }) : ve != null && ve.dataset.start && ve.scrollTo({ left: Number(ve.dataset.start) * ve.clientWidth / Number(ve.dataset.span) }), He && !z && ((Ot = It.el.querySelector('[data-wb-focus="' + He + '"]')) == null || Ot.focus());
    }
    let at = "";
    if (dt.graph)
      try {
        at = ms(g, v, dt.graph) || "";
      } catch {
        at = "";
      }
    if (at !== nt) {
      const mt = G && W.contains(G) ? (Et = G.dataset) == null ? void 0 : Et.wbFocus : void 0;
      nt = at, W.innerHTML = at, W.hidden = !at, at && !W.isConnected && (_.closest("#app") || _).appendChild(W), mt && !z && ((Ut = W.querySelector('[data-wb-focus="' + mt + '"]')) == null || Ut.focus({ preventScroll: !0 }));
    }
    wr(), _.querySelectorAll(".wbRadarMap").forEach((mt) => {
      mt._tiles || La(mt);
    }), z && ((Bt = _.querySelector('[data-wb-focus="' + z + '"]') || W.querySelector('[data-wb-focus="' + z + '"]')) == null || Bt.focus({ preventScroll: !0 }), z = null);
    let lt = !1, kt = !1;
    for (const mt of U) {
      const It = O[mt], qt = !It.el.hidden, He = K[mt] === "wide" || j.includes(mt), Pt = U.indexOf(mt) >= U.indexOf("moon"), be = qt && (Pt && He && !lt || !He && !kt);
      be && He && (lt = !0), be && !He && (kt = !0), It.el.toggleAttribute("data-break", be);
    }
    Qr(performance.now());
  }
  function Xr() {
    q || et || (q = !0, queueMicrotask(() => {
      q = !1, oa(!0);
    }));
  }
  function Se() {
    const h = getComputedStyle(_), g = (Y) => h.getPropertyValue(Y).trim(), v = {};
    [["skyClearDay", "--wx-clear"], ["skyClearNight", "--wx-night"], ["skyCloudyDay", "--wx-cloudy"], ["cloudDay", "--wx-cloud-bright"], ["cloudNight", "--wx-cloudy"], ["rain", "--primary"]].forEach(([Y, X]) => {
      g(X) && (v[Y] = g(X));
    });
    const x = g("--color-text-primary") || "#f1f1f1", B = g("--color-bg-card") || "#222222", V = !!_.closest(".light");
    return { colors: { ...co, ...v }, ink: V ? x : B, paper: V ? B : x };
  }
  const Ka = (h, g) => {
    var v;
    h.width !== g.w && (h.width = g.w), h.height !== g.h && (h.height = g.h), (v = h.getContext("2d")) == null || v.putImageData(new ImageData(g.data, g.w, g.h), 0, 0);
  }, Rt = () => u && !mg();
  function Jr(h, g) {
    _.querySelectorAll("canvas[data-wb-strip]").forEach((v) => Hn(v, it[v.dataset.wbStrip], h, g));
  }
  function Hn(h, g, v, x) {
    if (!g || !h.getClientRects().length) return;
    const B = h.clientWidth, V = h.clientHeight;
    if (!B || !V) return;
    const Y = { width: B, height: V, columns: g.columns || vh, colors: x.colors, clock: v, ambient: Rt(), seed: g.seed, soft: 1.5 };
    if (l === "smooth") {
      const X = Math.min(2, window.devicePixelRatio || 1), G = Math.round(B * X), at = Math.round(V * X);
      h.width !== G && (h.width = G), h.height !== at && (h.height = at);
      const lt = h.getContext("2d");
      if (!lt) return;
      lt.setTransform(X, 0, 0, X, 0, 0), u1(lt, g.segs, Y);
    } else Ka(h, h1(g.segs, { ...Y, px: 2, oneBit: l === "onebit", ink: x.ink, paper: x.paper }));
  }
  function Qr(h) {
    if (et) return;
    const g = Se();
    if (l !== "smooth") {
      const v = Rt();
      _.querySelectorAll("canvas[data-wb-wx]").forEach((x) => {
        x.getClientRects().length && Ka(x, K0(z0(x.dataset.wbWx, g.colors), { size: Number(x.dataset.size) || 40, px: 2, oneBit: l === "onebit", colors: g.colors, ink: g.ink, paper: g.paper, clock: h, idle: v }));
      });
    }
    _.querySelectorAll("canvas[data-wb-sea]").forEach((v) => {
      const x = v.clientWidth, B = v.clientHeight, V = Number(v.dataset.wbSea), Y = x + "x" + B + ":" + V + ":" + g.colors.skyClearDay;
      !x || !B || !(V > 0) || v.dataset.painted === Y || (v.dataset.painted = Y, Ka(v, A1(x, B, V, g.colors)));
    }), Jr(h, g);
  }
  function Sr(h) {
    if (ft = 0, !(et || !Rt())) {
      if (!document.hidden)
        if (l === "smooth") Jr(h, Se());
        else {
          const g = Math.floor(h / 100);
          g !== tt && (tt = g, Qr(h));
        }
      ft = requestAnimationFrame(Sr);
    }
  }
  function Mi() {
    _.classList.toggle("wbMotion", Rt()), !ft && !et && Rt() && (ft = requestAnimationFrame(Sr));
  }
  function On(h) {
    var v, x, B, V, Y, X, G;
    if (h.target === W) {
      dt.graph = void 0, dt.picking = !1, oa(!0);
      return;
    }
    const g = (x = (v = h.target).closest) == null ? void 0 : x.call(v, "[data-wb]");
    if (!g || !(_.contains(g) || W.contains(g))) {
      const at = (V = (B = h.target).closest) == null ? void 0 : V.call(B, ".wbItem"), lt = at == null ? void 0 : at.dataset.card;
      if (!at || !_.contains(at) || !Kr[lt] || dt.graph === lt || _.closest(".tfEditing") || lt === "current" && m) return;
      dt.graph = lt, dt.picking = !1, z = "graph-close", oa(!0), (Y = Uo[lt + "|" + Zr()]) != null && Y.points ? bh(W.querySelector(".wbGraphCard")) : yi = lt, xi(lt);
      return;
    }
    switch (g.dataset.wb) {
      case "day": {
        dt.openDay = Number(g.dataset.index), dt.opener = g.dataset.wbFocus, z = "back-day";
        const at = To()[dt.openDay], lt = !$.todayHistory || $.todayHistory.day !== (/* @__PURE__ */ new Date()).toDateString() || Date.now() - $.todayHistory.fetched > z1;
        at && ni(new Date(at.datetime), /* @__PURE__ */ new Date()) && lt && Vr();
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
          localStorage.setItem(bt, dt.hourlyView);
        } catch {
        }
        break;
      case "hours-day": {
        const at = _.querySelector(".wbStripScroll");
        at && at.scrollTo({ left: Number(g.dataset.hours) * at.clientWidth / Number(at.dataset.span), behavior: "smooth" });
        return;
      }
      case "aq-open":
        dt.aq = g.dataset.entity, $a(dt.aq);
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
        dt.range = { preset: g.dataset.range }, dt.picking = !1, z = "graph-pick", oa(!0), xi(dt.graph);
        return;
      case "graph-apply": {
        let at = dt.range.pickFrom || ((X = _.querySelector("[data-range-from]")) == null ? void 0 : X.value), lt = dt.range.pickTo || ((G = _.querySelector("[data-range-to]")) == null ? void 0 : G.value);
        if (!at || !lt) return;
        at > lt && ([at, lt] = [lt, at]), dt.range = { preset: "custom", from: at, to: lt }, dt.picking = !1, z = "graph-pick", oa(!0), xi(dt.graph);
        return;
      }
      default:
        return;
    }
    oa(!0);
  }
  function Nn(h) {
    var g, v, x, B, V, Y;
    h.key === "Escape" && dt.openDay !== void 0 && ((v = (g = h.target).closest) != null && v.call(g, '[data-wb-open="day"]')) ? (dt.openDay = void 0, z = dt.opener, dt.opener = void 0, oa(!0)) : h.key === "Escape" && dt.picking && ((B = (x = h.target).closest) != null && B.call(x, ".wbGraphCard")) ? (dt.picking = !1, z = "graph-pick", oa(!0)) : h.key === "Escape" && dt.graph && ((Y = (V = h.target).closest) != null && Y.call(V, ".wbGraphCard")) && (dt.graph = void 0, oa(!0));
  }
  let Xa = null;
  function ki(h) {
    var v, x;
    const g = (x = (v = h.target).closest) == null ? void 0 : x.call(v, ".wbStripScroll");
    !g || h.button !== 0 || (Xa = { startX: h.pageX, left: g.scrollLeft, moved: !1 }, g.classList.add("wbHeld"), window.addEventListener("mousemove", Ja), window.addEventListener("mouseup", Si, { once: !0 }));
  }
  function Ja(h) {
    const g = _.querySelector(".wbStripScroll");
    if (!Xa || !g) return;
    const v = h.pageX - Xa.startX;
    !Xa.moved && Math.abs(v) > 1 && (Xa.moved = !0, g.classList.add("wbDragging")), g.scrollLeft = Xa.left - v;
  }
  function Si() {
    Xa = null, window.removeEventListener("mousemove", Ja);
    const h = _.querySelector(".wbStripScroll");
    if (!h) return;
    h.classList.remove("wbDragging", "wbHeld");
    const g = [...h.querySelectorAll(".wbSnap")];
    if (g.length) {
      const v = g.reduce((x, B) => Math.abs(B.offsetLeft - h.scrollLeft) < Math.abs(x.offsetLeft - h.scrollLeft) ? B : x);
      h.scrollTo({ left: v.offsetLeft, behavior: "smooth" });
    }
  }
  const tn = (h) => {
    var v, x;
    const g = h.target;
    (v = g.matches) != null && v.call(g, "[data-range-from]") ? dt.range.pickFrom = g.value : (x = g.matches) != null && x.call(g, "[data-range-to]") && (dt.range.pickTo = g.value);
  };
  _.addEventListener("change", tn), _.addEventListener("click", On), _.addEventListener("keydown", Nn), W.addEventListener("change", tn), W.addEventListener("click", On), W.addEventListener("keydown", Nn), _.addEventListener("mousedown", ki);
  const _i = 64, en = 30;
  let mo = null, Ia = 0;
  const Bo = () => {
    Ia = 0, _.querySelectorAll(".wbPollen .wbPush").forEach((h) => {
      let g = 0, v = 0;
      if (mo) {
        const x = h.parentElement.getBoundingClientRect(), B = x.left + x.width / 2 - mo.x, V = x.top + x.height / 2 - mo.y, Y = Math.hypot(B, V) || 1;
        if (Y < _i) {
          const X = (1 - Y / _i) * en;
          g = B / Y * X, v = V / Y * X;
        }
      }
      h.style.transform = g || v ? "translate(" + g.toFixed(1) + "px," + v.toFixed(1) + "px)" : "";
    }), mo && (Ia = requestAnimationFrame(Bo));
  }, In = (h) => {
    var v, x;
    if (!((x = (v = h.target).closest) == null ? void 0 : x.call(v, ".wbPollen")) || ra != null && ra.matches) {
      mo && (mo = null, Ia || (Ia = requestAnimationFrame(Bo)));
      return;
    }
    mo = { x: h.clientX, y: h.clientY }, Ia || (Ia = requestAnimationFrame(Bo));
  }, an = () => {
    mo = null, Ia || (Ia = requestAnimationFrame(Bo));
  };
  _.addEventListener("pointermove", In), _.addEventListener("pointerleave", an);
  const Yo = typeof ResizeObserver == "function" ? new ResizeObserver(() => Qr(performance.now())) : null;
  Yo == null || Yo.observe(_);
  const _r = typeof ResizeObserver == "function" ? new ResizeObserver((h) => h.forEach((g) => {
    const v = g.target;
    v._tiles && (v.clientWidth !== v._w || v.clientHeight !== v._h) && La(v);
  })) : null;
  function La(h) {
    var Y;
    const g = h.clientWidth, v = h.clientHeight;
    if (!g || !v || et) return;
    const x = ng(Number(h.dataset.lat), Number(h.dataset.lon), g, v), B = !!((Y = _.closest("#app")) != null && Y.classList.contains("light")), V = (X) => ' style="left:' + X.left + "px;top:" + X.top + 'px"';
    h._tiles = x, h._w = g, h._h = v, h._frames = null, h._built = Date.now(), h.innerHTML = '<div class="wbRadarLayer wbRadarBase">' + x.map((X) => '<img src="https://' + "abcd"[(X.x + X.y) % 4] + ".basemaps.cartocdn.com/" + (B ? "light_all" : "dark_all") + "/" + cd + "/" + X.x + "/" + X.y + '.png"' + V(X) + ' alt="">').join("") + '</div><div class="wbRadarFrames"></div><i class="wbRadarHome"></i><span class="wbRadarTime"></span><span class="wbRadarCredit">© OpenStreetMap · CARTO · RainViewer</span>', _r == null || _r.observe(h), rg().then((X) => {
      !h.isConnected || et || h._tiles !== x || (h.querySelector(".wbRadarFrames").innerHTML = X.frames.map((G, at) => '<div class="wbRadarLayer wbRadarRain" data-i="' + at + '" hidden>' + x.map((lt) => '<img src="' + X.host + G.path + "/" + hr + "/" + cd + "/" + lt.x + "/" + lt.y + '/2/1_1.png"' + V(lt) + ' alt="">').join("") + "</div>").join(""), h._frames = X.frames, h._hold = 0, Fa(h, X.frames.findLastIndex((G) => G.past)));
    }).catch(() => {
      h.isConnected && (h.querySelector(".wbRadarTime").textContent = St.radarOff);
    });
  }
  function Fa(h, g) {
    const v = h._frames;
    if (!(v != null && v.length)) return;
    h._i = g, h.querySelectorAll(".wbRadarRain").forEach((B) => {
      B.hidden = Number(B.dataset.i) !== g;
    });
    const x = v[g];
    h.querySelector(".wbRadarTime").textContent = ca(new Date(x.time * 1e3), n == null ? void 0 : n()) + (x.past ? "" : " · " + St.forecastTag);
  }
  function gs() {
    _.querySelectorAll(".wbRadarMap").forEach((h) => {
      if (!h._frames) return;
      if (Date.now() - h._built > Wu) {
        La(h);
        return;
      }
      if (ra != null && ra.matches) return;
      if (h._hold > 0) {
        h._hold -= Mh;
        return;
      }
      const g = h._frames.length - 1, v = h._frames.findLastIndex((B) => B.past), x = h._i >= g ? 0 : h._i + 1;
      Fa(h, x), (x === v || x === g) && (h._hold = og);
    });
  }
  const bs = () => _.querySelectorAll(".wbRadarImg").forEach((h) => {
    const g = h.dataset.src;
    h.src = g + (g.includes("?") ? "&" : "?") + "hc=" + Date.now();
  }), Zo = typeof MutationObserver == "function" ? new MutationObserver(() => _.querySelectorAll(".wbRadarMap").forEach((h) => {
    h._tiles && La(h);
  })) : null, vs = _.closest("#app");
  vs && (Zo == null || Zo.observe(vs, { attributes: !0, attributeFilter: ["class"] }));
  const ra = (ys = window.matchMedia) == null ? void 0 : ys.call(window, "(prefers-reduced-motion: reduce)"), ws = () => {
    Mi(), Qr(performance.now());
  };
  (Wn = ra == null ? void 0 : ra.addEventListener) == null || Wn.call(ra, "change", ws);
  const Fn = [
    setInterval(() => {
      Wt = /* @__PURE__ */ new Date(), oa(!0);
    }, Q1),
    setInterval(() => {
      Z = /* @__PURE__ */ new Date(), oa(!0);
    }, tg),
    setInterval(qr, K1),
    setInterval(gs, Mh),
    setInterval(bs, ea)
  ];
  return oa(!0), Mi(), {
    update() {
      oa(!1);
    },
    // a choice in Settings changed (Next hours' window)
    refresh() {
      oa(!0);
    },
    setStyle(h) {
      !h || h === l || (l = h, _.dataset.style = l, W.dataset.style = l, oa(!0), Mi());
    },
    destroy() {
      var h;
      cancelAnimationFrame(Ia), _.removeEventListener("pointermove", In), _.removeEventListener("pointerleave", an), et = !0, Fn.forEach(clearInterval), ft && cancelAnimationFrame(ft), ft = 0, Yo == null || Yo.disconnect(), _r == null || _r.disconnect(), Zo == null || Zo.disconnect(), (h = ra == null ? void 0 : ra.removeEventListener) == null || h.call(ra, "change", ws), Si(), _.removeEventListener("click", On), _.removeEventListener("change", tn), _.removeEventListener("keydown", Nn), _.removeEventListener("mousedown", ki), W.removeEventListener("click", On), W.removeEventListener("change", tn), W.removeEventListener("keydown", Nn), ["daily", "hourly"].forEach(ht), _.remove(), W.remove();
    }
  };
}
const ts = "#E1E1E1", Fh = "#F7F4F0", zc = "#03a9f4", se = 14, de = 172;
let Gg = 0;
const Be = (r) => Math.round(r * 100) / 100, Fo = (r, n, i) => Math.max(n, Math.min(i, r)), br = (r, n, i, l, u, b) => '<rect x="' + Be(r) + '" y="' + Be(n) + '" width="' + Be(i) + '" height="' + Be(l) + '" fill="' + u + '"' + (b != null ? ' opacity="' + b + '"' : "") + "/>", Gc = (r) => r.map((n, i) => (i ? "L" : "M") + Be(n[0]) + " " + Be(n[1])).join("");
function $c(r) {
  const n = (r == null ? void 0 : r.attributes) || {};
  return n.device_class === "curtain" ? "curtain" : n.device_class === "blind" || n.current_tilt_position != null ? "venetian" : "blind";
}
const Hr = [
  [2, ["#070B16", "#0E2447", "#1B3A6B", "#0A1733", 0.9]],
  [6.5, ["#0B0F1C", "#2E7FD6", "#F2743B", "#F1B6C8", 0.95]],
  [9.5, ["#8FC4EC", "#4DA3E8", "#F4FAFF", "#2F7FCF", 0.7]],
  [13, ["#9ED3F6", "#3F97E6", "#FFFFFF", "#2B86D9", 0.65]],
  [17, ["#9FC2E4", "#4A8ED4", "#FFD9B8", "#5E8FD6", 0.75]],
  [19, ["#4B5E86", "#3B86E0", "#FF6A3D", "#B07CE8", 0.95]],
  [21.5, ["#1A2140", "#1F3F7A", "#B4506E", "#3E59A6", 0.8]],
  [26, ["#070B16", "#0E2447", "#1B3A6B", "#0A1733", 0.9]]
];
function $g(r) {
  const n = r < 2 ? r + 24 : r;
  let i = Hr[0], l = Hr[Hr.length - 1];
  for (let y = 0; y < Hr.length - 1; y++) if (n >= Hr[y][0] && n <= Hr[y + 1][0]) {
    i = Hr[y], l = Hr[y + 1];
    break;
  }
  const u = (n - i[0]) / (l[0] - i[0]), b = u * u * (3 - 2 * u), m = (y, T) => {
    const E = parseInt(y.slice(1), 16), _ = parseInt(T.slice(1), 16);
    return "#" + [16, 8, 0].map((D) => Math.round((E >> D & 255) + ((_ >> D & 255) - (E >> D & 255)) * b).toString(16).padStart(2, "0")).join("");
  };
  return { top: m(i[1][0], l[1][0]), bot: m(i[1][1], l[1][1]), warm: m(i[1][2], l[1][2]), cool: m(i[1][3], l[1][3]), op: i[1][4] + (l[1][4] - i[1][4]) * b, t: n };
}
function Ug(r) {
  const n = parseInt(r.slice(1), 16), i = (n >> 16 & 255) / 255, l = (n >> 8 & 255) / 255, u = (n & 255) / 255, b = Math.max(i, l, u), m = Math.min(i, l, u);
  let y = 0, T = 0;
  const E = (b + m) / 2;
  if (b !== m) {
    const _ = b - m;
    T = E > 0.5 ? _ / (2 - b - m) : _ / (b + m), y = (b === i ? (l - u) / _ + (l < u ? 6 : 0) : b === l ? (u - i) / _ + 2 : (i - l) / _ + 4) / 6;
  }
  return [y * 360, T * 100, E * 100];
}
function tf(r, n, i) {
  n = Fo(n, 0, 100) / 100, i = Fo(i, 0, 100) / 100;
  const l = (m) => (m + r / 30) % 12, u = n * Math.min(i, 1 - i), b = (m) => i - u * Math.max(-1, Math.min(l(m) - 3, Math.min(9 - l(m), 1)));
  return "#" + [b(0), b(8), b(4)].map((m) => Math.round(m * 255).toString(16).padStart(2, "0")).join("");
}
const [ef, af, of] = Ug(ts), Wh = tf(ef, af, Math.max(6, of - 14)), Yg = tf(ef, af, Math.min(96, of + 16));
function Zg(r, n, i, l, u) {
  const b = de / 2, m = de * 0.12, y = b - (b - m) * r, T = (U) => U ** 1.3, E = Fo(i, -1.5, 1.5), _ = (U) => -(Math.abs(E) * 4.6 * U ** 1.5) * Math.sign(E), D = r * 1.4, W = (U, K) => {
    const j = Math.min(4.8, Math.abs(i) * 2.6) * (K ? 1 : -1) * Math.sign(i || 1), O = K ? U + y : U, et = K ? U : U + y, ot = (bt) => O + _(bt) + j * Math.sin(bt * Math.PI * 1.2 + l) * T(bt) * 1.4 + D * Math.sin(bt * Math.PI * 2 + l * 0.6) * T(bt) * (K ? 1 : -1), ft = [[et, se]];
    for (let bt = 0; bt <= 12; bt++) ft.push([ot(bt / 12), se + de * bt / 12]);
    ft.push([et, se + de]);
    let tt = '<path d="' + Gc(ft) + 'Z" fill="' + ts + '"/>';
    if (u) return tt;
    const q = 1.35 + ((K ? i > 0 : i < 0) ? 0.35 : 0), z = (bt) => {
      const Dt = bt / 7, dt = K ? 1 - Dt : Dt, $ = (1 - dt) ** 1.3, Wt = U + y * Dt;
      return Array.from({ length: 13 }, (Z, it) => {
        const ct = it / 12;
        return [Wt + _(ct) * $ + j * q * Math.sin(ct * Math.PI * 1.2 + l - dt * 3.2) * T(ct) * 1.4 * $ + D * 1.6 * Math.sin(ct * Math.PI * 2 + l * 0.6 - dt * 2.5) * T(ct) * r * (0.4 + 0.6 * $), se + de * ct];
      });
    }, nt = [1, 2, 3, 4, 5, 6].map(z);
    for (let bt = 0; bt < 6; bt += 2) tt += '<path d="' + Gc(nt[bt]) + Gc(nt[bt + 1].slice().reverse()).replace("M", "L") + 'Z" fill="#fff"/>';
    return tt;
  }, k = b - (b - m) * n;
  return { body: W(se, !0) + W(se + de - y, !1), rails: [{ x: se + k - 4, y: se, w: 4, h: de }, { x: se + de - k, y: se, w: 4, h: de }], head: 6.4 };
}
function Kg(r, n, i) {
  const l = de * (1 - r);
  let u = "";
  if (l > 1 && (u += br(se, se, de, l, ts), !i))
    for (let b = 1; b < 7; b += 2) u += br(se + de * b / 7, se, de / 7, l, "#fff");
  return { body: u, rails: [{ x: se, y: se + de * (1 - n) - 7, w: de, h: 11 }], head: 10.4 };
}
function Xg(r, n, i, l) {
  const u = 9 - 7 * (i / 100), b = se + de * (1 - r), m = Math.ceil(de / 10) + 1, y = se + u / 2, T = (se + de - u / 2 - y) / (m - 1), E = 0.8, _ = 0.6, D = Array.from({ length: m }, (U, K) => Math.max(y + K * _, Math.min(y + K * T, b - u / 2 - (m - 1 - K) * _))), W = D.slice(0, -1).map((U, K) => Fo((D[K + 1] - U - _) / (T - _), 0, 1));
  W.push(W[m - 2]);
  let k = "";
  return D.forEach((U, K) => {
    const j = E + (u - E) * W[K], O = Math.max(0.5, j / 2), et = Math.max(0.4, j * 0.114);
    k += br(se, U - O, de, Math.max(1, j), ts), !l && j > 2.2 && (k += br(se, U + O - et, de, et, Wh) + br(se, U - O, de, et * 0.55, Yg, 0.75));
  }), l || [0.22, 0.78].forEach((U) => {
    k += br(se + de * U - 0.7, se, 1.4, Math.max(0, D[m - 1] + 1 - se), Wh, 0.85);
  }), { body: k, rails: [{ x: se, y: se + de * (1 - n) - 8, w: de, h: 8 }], head: 8.8 };
}
const qh = (r, n, i, l, u, b, m) => r === "curtain" ? Zg(n, i, u, b, m) : r === "venetian" ? Xg(n, i, l, m) : Kg(n, i, m);
function Jg(r, n) {
  let i = "", l = "";
  return n.forEach((u) => {
    const b = u.w > u.h, m = Fo(b ? se + de / 2 : u.x + u.w / 2, 17, 183), y = Fo(b ? u.y + u.h / 2 : se + de / 2, 17, 183);
    i += b ? br(se, Fo(u.y + u.h / 2, se, se + de) - 1, de, 2, zc) : br(Fo(u.x + u.w / 2, se, se + de) - 1, se, 2, de, zc);
    const T = b ? "M" + Be(m - 4) + " " + Be(y - 3) + "l4 -3l4 3M" + Be(m - 4) + " " + Be(y + 3) + "l4 3l4 -3" : "M" + Be(m - 3) + " " + Be(y - 4) + "l-3 4l3 4M" + Be(m + 3) + " " + Be(y - 4) + "l3 4l-3 4";
    l += '<circle cx="' + Be(m) + '" cy="' + Be(y) + '" r="11" fill="' + zc + '" filter="url(#' + r + 's)"/><path d="' + T + '" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>';
  }), { lines: i, knobs: l };
}
function Qg(r, n) {
  const i = /* @__PURE__ */ new Date(), l = $g(i.getHours() + i.getMinutes() / 60), u = 42 + 18 * Math.sin(l.t * 0.5), b = l.t >= 5 && l.t <= 20 ? 40 - 48 * Math.sin(Math.PI * (l.t - 5) / 15) : 80, m = qh(n.kind, n.pos / 100, n.bar / 100, n.tilt, n.vel, n.ph, !1), y = n.ghostAlpha > 4e-3 && n.ghost != null ? qh(n.kind, n.ghost / 100, n.ghost / 100, n.tilt, 0, 0, !0).body : "", T = n.grip > 4e-3 ? Jg(r, m.rails) : null, E = (_) => br(se, se, de, de, _);
  return '<svg viewBox="0 0 200 200" aria-hidden="true" focusable="false"><defs><clipPath id="' + r + 'c"><rect x="14" y="14" width="172" height="172" rx="8"/></clipPath><linearGradient id="' + r + 'l" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + l.top + '"/><stop offset="1" stop-color="' + l.bot + '"/></linearGradient><radialGradient id="' + r + 'w" cx="' + Be(u) + '%" cy="' + Be(b) + '%" r="58%"><stop offset="0" stop-color="' + l.warm + '" stop-opacity="' + Be(l.op * 0.8) + '"/><stop offset="1" stop-color="' + l.warm + '" stop-opacity="0"/></radialGradient><radialGradient id="' + r + 'k" cx="' + Be(100 - u * 0.8) + '%" cy="' + Be(100 - b * 0.6) + '%" r="62%"><stop offset="0" stop-color="' + l.cool + '" stop-opacity="' + Be(l.op * 0.64) + '"/><stop offset="1" stop-color="' + l.cool + '" stop-opacity="0"/></radialGradient><filter id="' + r + 's" x="-5%" y="-50%" width="110%" height="300%"><feDropShadow dx="0" dy="1.2" stdDeviation="1.2" flood-color="#000" flood-opacity=".18"/></filter></defs><rect x="6" y="6" width="188" height="188" rx="16" fill="' + Fh + '" stroke="#E3E3E3" stroke-width=".4"/><g clip-path="url(#' + r + 'c)">' + E("url(#" + r + "l)") + E("url(#" + r + "w)") + E("url(#" + r + "k)") + (y ? '<g opacity="' + Be(n.ghostAlpha) + '">' + y + "</g>" : "") + m.body + '<rect x="14" y="14" width="172" height="' + m.head + '" fill="' + ts + '" filter="url(#' + r + 's)"/></g>' + (T ? '<g clip-path="url(#' + r + 'c)" opacity="' + Be(n.grip) + '">' + T.lines + "</g>" : "") + '<rect x="13.5" y="13.5" width="173" height="173" rx="8.5" fill="none" stroke="' + Fh + '" stroke-width="3"/>' + (T ? '<g opacity="' + Be(n.grip) + '">' + T.knobs + "</g>" : "") + "</svg>";
}
function tb({ onMove: r, onSet: n }) {
  var tt;
  const i = "cv" + ++Gg, l = document.createElement("div");
  l.className = "tfCoverArt";
  const u = (tt = window.matchMedia) == null ? void 0 : tt.call(window, "(pointer: coarse)").matches;
  let b = null;
  const m = { pos: 0, tilt: 0, vel: 0, ph: 0, grip: 0, ghost: 0, gpos: null, last: 0 };
  let y = 0, T = !1, E = !1, _ = null, D = 0, W = 0;
  const k = () => (b == null ? void 0 : b.kind) === "curtain" ? "x" : "y", U = () => _ || T || E || b.moving || b.target != null ? 1 : u ? performance.now() < W ? 1 : 0.4 : 0, K = () => {
    l.innerHTML = Qg(i, { kind: b.kind, pos: m.pos, bar: b.target ?? m.pos, tilt: m.tilt, vel: m.vel, ph: m.ph, ghost: m.gpos, ghostAlpha: m.ghost, grip: m.grip });
  };
  function j(q) {
    y = 0;
    const z = m.last ? Math.min(0.064, (q - m.last) / 1e3) : 1 / 60, nt = z * 60;
    m.last = q;
    const bt = b.pos - m.pos, Dt = m.pos;
    m.pos += Math.sign(bt) * Math.min(Math.abs(bt), Math.max(10.5, Math.abs(bt) * 1.4) * z), Math.abs(b.pos - m.pos) < 0.03 && (m.pos = b.pos), m.vel = m.vel * 0.86 + (m.pos - Dt) / nt * 0.14, Math.abs(m.vel) < 0.015 && m.pos === b.pos && (m.vel = 0), (m.pos !== Dt || m.vel) && (m.ph += (0.06 + Math.abs(m.vel) * 0.03) * nt);
    const dt = b.tilt - m.tilt;
    m.tilt += Math.sign(dt) * Math.min(Math.abs(dt), Math.max(60, Math.abs(dt) * 4) * z);
    const $ = U();
    m.grip += ($ - m.grip) * Math.min(1, z * ($ > m.grip ? 11 : 3.5)), Math.abs($ - m.grip) < 0.01 && (m.grip = $);
    const Wt = b.target != null && Math.abs(b.target - m.pos) > 0.5 ? 0.22 : 0;
    b.target != null && (m.gpos = b.target), m.ghost += (Wt - m.ghost) * Math.min(1, z * (Wt > m.ghost ? 16 : 3)), Math.abs(Wt - m.ghost) < 4e-3 && (m.ghost = Wt), K(), m.pos !== b.pos || m.vel || m.tilt !== b.tilt || m.grip !== $ || m.ghost !== Wt ? y = requestAnimationFrame(j) : m.last = 0;
  }
  const O = () => {
    b && !y && (y = requestAnimationFrame(j));
  }, et = setInterval(() => {
    b && !y && K();
  }, 60 * 1e3), ot = (q) => {
    const z = l.getBoundingClientRect();
    return k() === "x" ? (q.clientX - z.left) / z.width : (q.clientY - z.top) / z.height;
  };
  l.addEventListener("pointerdown", (q) => {
    var bt;
    if (!(b != null && b.canSet) || q.button > 0) return;
    q.preventDefault(), (bt = l.setPointerCapture) == null || bt.call(l, q.pointerId);
    const z = b.target ?? b.pos, nt = l.getBoundingClientRect();
    _ = { p0: ot(q), from: z, x0: q.clientX, value: null, side: null }, b.kind === "curtain" && z > 0 && (_.side = (q.clientX - nt.left) / nt.width < 0.5 ? "L" : "R"), O();
  }), l.addEventListener("pointermove", (q) => {
    if (!_) return;
    let z;
    if (b.kind === "curtain") {
      if (!_.side) {
        const bt = q.clientX - _.x0;
        if (Math.abs(bt) < 4) return;
        _.side = bt < 0 ? "L" : "R";
      }
      const nt = (de / 2 - de * 0.12) / 200;
      z = _.from + (_.side === "L" ? -1 : 1) * ((ot(q) - _.p0) / nt) * 100;
    } else z = _.from - (ot(q) - _.p0) / (de / 200) * 100;
    _.value = Fo(z, 0, 100), r(_.value);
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
    const z = Math.round(b.target ?? b.pos), nt = q.shiftKey ? 10 : 1, bt = { ArrowUp: z + nt, ArrowRight: z + nt, ArrowDown: z - nt, ArrowLeft: z - nt, PageUp: z + 25, PageDown: z - 25, Home: 0, End: 100 }[q.key];
    if (bt == null) return;
    q.preventDefault();
    const Dt = Fo(bt, 0, 100);
    r(Dt), clearTimeout(D), D = setTimeout(() => n(Dt), 500);
  }), {
    el: l,
    update(q) {
      const z = !b;
      b = q, z && (m.pos = b.pos, m.tilt = b.tilt, W = performance.now() + 1500, u && setTimeout(O, 1600)), l.classList.toggle("x", k() === "x"), l.classList.toggle("y", k() === "y"), b.canSet ? (l.tabIndex = 0, l.setAttribute("role", "slider"), l.setAttribute("aria-valuemin", "0"), l.setAttribute("aria-valuemax", "100"), l.setAttribute("aria-valuenow", String(Math.round(b.target ?? b.pos))), l.setAttribute("aria-orientation", k() === "x" ? "horizontal" : "vertical")) : l.setAttribute("role", "img"), l.setAttribute("aria-label", b.name + (b.canSet ? " position" : "")), l.setAttribute("aria-valuetext", b.text), O();
    },
    destroy() {
      cancelAnimationFrame(y), y = 0, clearInterval(et), clearTimeout(D), l.remove();
    }
  };
}
const ga = (r) => Math.round(r * 100) / 100, Je = (r) => r * Math.PI / 180, Ir = (r, n, i) => r + (n - r) * i, Uc = {
  iso: { yaw: 45, pitch: 35.26, label: "Isometric" },
  three: { yaw: 22, pitch: 50, label: "Three-quarter" },
  tilted: { yaw: 7, pitch: 66, label: "Tilted" },
  front: { yaw: 0, pitch: 60, label: "Front" },
  // straight on, angled up 30° from Flat so the front edges show it is 3D
  flat: { yaw: 0, pitch: 90, label: "Flat" }
  // dead straight on; only the shadows show depth
};
function Vh(r, n, i, l = 45, u = 35.26) {
  const b = r * Math.sqrt(1.5), m = Math.cos(Je(l)), y = Math.sin(Je(l)), T = Math.cos(Je(u)), E = Math.sin(Je(u)), _ = 0.68, D = 0.12;
  return {
    U: r,
    ox: n,
    oy: i,
    yaw: l,
    V: [y * T, m * T, E],
    L: [_ * m + D * y, -_ * y + D * m],
    k: b,
    cy: m,
    sy: y,
    sp: E,
    cp: T,
    p: ([W, k, U]) => {
      const K = W * m - k * y, j = W * y + k * m;
      return [n + K * b, i + (j * E - U * T) * b];
    },
    // screen point → world x, y on the plane at height z
    ground(W, k, U) {
      const K = (W - n) / b, j = ((k - i) / b + U * T) / E;
      return [K * m + j * y, -K * y + j * m];
    }
  };
}
const vr = (r, n = !0) => "M" + r.map(([i, l]) => `${ga(i)} ${ga(l)}`).join("L") + (n ? "Z" : "");
function Co(r, n, i, l = 7) {
  const u = [], b = [[r / 2 - i, n / 2 - i, 0], [-(r / 2 - i), n / 2 - i, 90], [-(r / 2 - i), -(n / 2 - i), 180], [r / 2 - i, -(n / 2 - i), 270]];
  for (const [m, y, T] of b)
    for (let E = 0; E <= l; E++) {
      const _ = Je(T + 90 * E / l);
      u.push([m + i * Math.cos(_), y + i * Math.sin(_)]);
    }
  return u;
}
const Ye = (r, n = 56) => Array.from({ length: n }, (i, l) => [r * Math.cos(2 * Math.PI * l / n), r * Math.sin(2 * Math.PI * l / n)]);
function Pe(r, n, i, l = !0, u = (b, m, y) => [b, m, y]) {
  const b = r.length, m = [...r.map(([T, E]) => u(T, E, n)), ...r.map(([T, E]) => u(T, E, i))], y = [
    { idx: r.map((T, E) => E), smooth: !1 },
    { idx: r.map((T, E) => b + E), smooth: !1 }
  ];
  for (let T = 0; T < b; T++) {
    const E = (T + 1) % b;
    y.push({ idx: [T, E, b + E, b + T], smooth: l });
  }
  return { verts: m, faces: y };
}
const Wo = (r, n) => ({ ...r, verts: r.verts.map(n) }), Ji = (r, n, i) => ([l, u, b]) => [l + r, u + n, b + i], nl = (r, n = 0, i = 0) => {
  const l = Math.cos(Je(r)), u = Math.sin(Je(r));
  return ([b, m, y]) => [n + (b - n) * l - (m - i) * u, i + (b - n) * u + (m - i) * l, y];
}, dd = (r, n = 0, i = 0) => {
  const l = Math.cos(Je(r)), u = Math.sin(Je(r));
  return ([b, m, y]) => [b, n + (m - n) * l + (y - i) * u, i - (m - n) * u + (y - i) * l];
}, eb = (r, n) => [r[0] - n[0], r[1] - n[1], r[2] - n[2]], jh = (r, n) => r[0] * n[0] + r[1] * n[1] + r[2] * n[2], zh = (r) => r.reduce((n, i) => [n[0] + i[0] / r.length, n[1] + i[1] / r.length, n[2] + i[2] / r.length], [0, 0, 0]);
function ab(r) {
  const n = [0, 0, 0];
  for (let i = 0; i < r.length; i++) {
    const l = r[i], u = r[(i + 1) % r.length];
    n[0] += (l[1] - u[1]) * (l[2] + u[2]), n[1] += (l[2] - u[2]) * (l[0] + u[0]), n[2] += (l[0] - u[0]) * (l[1] + u[1]);
  }
  return n;
}
function rf(r, n = [1, 1, 1]) {
  const i = zh(r.verts);
  return r.faces.map((l) => {
    const u = l.idx.map((m) => r.verts[m]);
    let b = ab(u);
    return jh(b, eb(zh(u), i)) < 0 && (b = [-b[0], -b[1], -b[2]]), jh(b, n) > 1e-6 * Math.hypot(...b);
  });
}
const Ao = (r, n, i) => vr(n.faces[i].idx.map((l) => r.p(n.verts[l])));
function Re(r, n, i = "", l = "") {
  const u = n.verts.map(r.p), b = rf(n, r.V);
  let m = "";
  n.faces.forEach((E, _) => {
    b[_] && (m += vr(E.idx.map((D) => u[D])));
  });
  const y = /* @__PURE__ */ new Map();
  n.faces.forEach((E, _) => {
    for (let D = 0; D < E.idx.length; D++) {
      const W = E.idx[D], k = E.idx[(D + 1) % E.idx.length], U = W < k ? `${W}-${k}` : `${k}-${W}`;
      y.has(U) || y.set(U, { a: W, b: k, fs: [] }), y.get(U).fs.push(_);
    }
  });
  let T = "";
  for (const { a: E, b: _, fs: D } of y.values()) {
    const [W, k] = D, U = b[W], K = k === void 0 ? !1 : b[k], j = k !== void 0 && n.faces[W].smooth && n.faces[k].smooth;
    (U !== K || U && K && !j) && (T += `M${ga(u[E][0])} ${ga(u[E][1])}L${ga(u[_][0])} ${ga(u[_][1])}`);
  }
  return `<g${i ? ` data-part="${i}"` : ""}${l ? ` class="${l}"` : ""}><path class="face" d="${m}"/><path class="edge" d="${T}"/></g>`;
}
function ob(r) {
  const n = [...r].sort((b, m) => b[0] - m[0] || b[1] - m[1]), i = (b, m, y) => (m[0] - b[0]) * (y[1] - b[1]) - (m[1] - b[1]) * (y[0] - b[0]), l = [], u = [];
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
let rb = 0;
function aa(r, n, i, l, u = "") {
  const b = n.verts.filter((T) => T[2] >= i - 0.01).map(([T, E, _]) => r.p([T + (_ - i) * r.L[0], E + (_ - i) * r.L[1], i]));
  if (b.length < 3) return "";
  const m = vr(ob(b));
  if (!u) return `<path class="shade" fill="url(#${l})" d="${m}"/>`;
  const y = `clip${++rb}`;
  return `<clipPath id="${y}"><path d="${u}"/></clipPath><path class="shade" fill="url(#${l})" clip-path="url(#${y})" d="${m}"/>`;
}
const Fr = (r, n, i = "edge", l = !0) => `<path class="${i}" d="${vr(n.map(r.p), l)}"/>`, ka = (r, n, i, l = "edge") => {
  const [u, b] = r.p(n), [m, y] = r.p(i);
  return `<path class="${l}" d="M${ga(u)} ${ga(b)}L${ga(m)} ${ga(y)}"/>`;
};
function An(r, n, i, l, { part: u = "", cls: b = "", w: m = 0 } = {}) {
  const [y, T] = r.p(n), E = r.k, _ = `matrix(${ga(E * r.cy)} ${ga(E * r.sy * r.sp)} ${ga(-E * r.sy)} ${ga(E * r.cy * r.sp)} ${ga(y)} ${ga(T)})`, D = m ? `<rect x="${-m / 2}" y="${-l * 0.9}" width="${m}" height="${l * 1.8}" fill="transparent"/>` : "";
  return `<g transform="${_}"${u ? ` data-part="${u}"` : ""}>${D}<text class="st ${b}" font-size="${l}" text-anchor="middle" dominant-baseline="central">${i}</text></g>`;
}
class nb {
  constructor(n, i = 0.24, l = 0.62) {
    this.x = n, this.t = n, this.v = 0, this.k = i, this.d = l;
  }
  step() {
    return this.v = (this.v + (this.t - this.x) * this.k) * this.d, this.x += this.v, Math.abs(this.v) < 1e-3 && Math.abs(this.t - this.x) < 1e-3 ? (this.x = this.t, this.v = 0, !1) : !0;
  }
}
const ib = "http://www.w3.org/2000/svg", sb = matchMedia("(prefers-reduced-motion: reduce)");
let lb = 0;
class Wr {
  constructor(n, i = {}) {
    th(this, "tick", () => {
      let n = !1;
      for (const i of this.springs) n = i.step() || n;
      this.paint(), this.raf = n ? requestAnimationFrame(this.tick) : 0;
    });
    this.id = `ctl${++lb}`, this.opts = i, this.onChange = i.onChange || (() => {
    }), this.springs = [];
    const l = Uc[i.camera] || Uc.iso;
    this.yaw = this.spring(l.yaw, 0.12, 0.7), this.pitch = this.spring(l.pitch, 0.12, 0.7), this.fillAmt = this.spring(i.fill ? 1 : 0, 0.14, 0.7), this.lift = 20;
    const u = this.svg = document.createElementNS(ib, "svg");
    this.box = [400, 400], u.setAttribute("viewBox", "0 0 400 400"), u.setAttribute("class", "iso"), u.tabIndex = 0, n.prepend(u), u.addEventListener("pointerdown", (m) => {
      var T, E, _, D;
      const y = (_ = (E = (T = m.target).closest) == null ? void 0 : E.call(T, "[data-part]")) == null ? void 0 : _.dataset.part;
      if (y) {
        try {
          u.setPointerCapture(m.pointerId);
        } catch {
        }
        this.held = !0, (D = this.down) == null || D.call(this, y, this.pt(m), m), this.kick();
      }
    }), u.addEventListener("pointermove", (m) => {
      var y;
      this.held && ((y = this.drag) == null || y.call(this, this.pt(m)), this.kick());
    });
    const b = (m) => {
      var y;
      if (this.held) {
        this.held = !1;
        try {
          u.releasePointerCapture(m.pointerId);
        } catch {
        }
        (y = this.up) == null || y.call(this), this.kick();
      }
    };
    u.addEventListener("pointerup", b), u.addEventListener("pointercancel", b), u.addEventListener("keydown", (m) => {
      var y;
      (y = this.key) != null && y.call(this, m, !0) && (m.preventDefault(), this.kick());
    }), u.addEventListener("keyup", (m) => {
      var y;
      (y = this.key) != null && y.call(this, m, !1) && (m.preventDefault(), this.kick());
    });
  }
  pt(n) {
    const i = this.svg.getBoundingClientRect();
    return [(n.clientX - i.left) * this.box[0] / i.width, (n.clientY - i.top) * this.box[1] / i.height];
  }
  // the view is worked out from the camera springs each frame, so a camera change glides
  get v() {
    const [n, i, l] = this.base, [u, b] = this.box, m = this.fillAmt.x, y = i + (u - 400) / 2, T = l + (b - 400) / 2, E = Vh(n, y, T, this.yaw.x, this.pitch.x);
    return m < 1e-3 ? E : Vh(n, Ir(y, u / 2, m), Ir(T, b / 2 + this.lift * E.cp * E.k / 2, m), this.yaw.x, this.pitch.x);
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
    const u = this.v, b = u.cy, m = Math.abs(u.sy), y = b * b - m * m;
    if (y < 0.4) return [n, i];
    const T = (this.box[0] - 48) / u.k, E = ((this.box[1] - 48) / u.k - this.lift * u.cp) / u.sp, _ = Math.max(n * 0.6, (T * b - E * m) / y), D = Math.max(i * 0.6, (E * b - T * m) / y);
    return [Ir(n, _, l), Ir(i, D, l)];
  }
  setCamera(n) {
    const i = Uc[n];
    i && (this.yaw.t = i.yaw, this.pitch.t = i.pitch, this.kick());
  }
  spring(n, i, l) {
    const u = new nb(n, i, l);
    return this.springs.push(u), u;
  }
  kick() {
    if (sb.matches) {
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
class cb extends Wr {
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
    const i = this.v, l = 11 + this.h.x, [u, b] = this.size(68, 68), m = Math.min(u, b) / 68, y = Pe(Co(u, b, 18 * m), 0, 8), T = Pe(Ye(25 * m), 8, 11), E = Pe(Ye(18.5 * m), 11, l), _ = Ye(12.5 * m).map(([W, k]) => [W, k, l]), D = Math.max(0, Math.min(1, this.glow.x));
    return aa(i, y, 0, n) + Re(i, y) + Re(i, T, "cap") + aa(i, E, 11, n, Ao(i, T, 1)) + Re(i, E, "cap") + Fr(i, _) + (D > 0.01 ? `<g style="opacity:${D.toFixed(3)}">${Fr(i, _, "accent")}</g>` : "");
  }
}
class Yc extends Wr {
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
    const i = this.v, l = this.t.x, u = !!this.opts.bare, [b, m] = u ? this.size(48, 72) : this.size(72, 96), y = u ? b / 48 : b / 72, T = u ? m / 72 : m / 96, E = Math.min(y, T), _ = u ? 0 : 6, D = _ + 3, W = Ir(3, 12, l), k = Ir(12, 3, l), U = (W + k) / 2 - 1.4, K = 31 * T, j = Pe(Co(b, m, 16 * E), 0, 6), O = Pe(Co(48 * y, 72 * T, 9 * E), _, D), et = [[-K, D], [K, D], [K, D + k], [0, D + U], [-K, D + W]], ot = Pe(et, -20 * y, 20 * y, !1, (z, nt, bt) => [bt, z, nt]), ft = (z) => D + (z < 0 ? Ir(W, U, (z + K) / K) : Ir(U, k, z / K)) + 0.05, tt = Ye(4.2 * E, 36).map(([z, nt]) => [z, nt - K / 2, ft(nt - K / 2)]), q = [[0, K * 0.32], [0, K * 0.68]].map(([z, nt]) => [z, nt, ft(nt)]);
    return (u ? aa(i, O, 0, n) : aa(i, j, 0, n) + Re(i, j)) + Re(i, O, "paddle") + aa(i, ot, D, n, Ao(i, O, 1)) + Re(i, ot, "paddle") + // words in place of O and I when it's given them (the light dial's Colour / White rocker, Matt 25 Nov): the
    // pressed half's word is the choice. labels[0] is On, at the front; labels[1] Off, at the back
    (this.opts.labels ? An(i, [0, K / 2, ft(K / 2)], this.opts.labels[0], (this.opts.textSize || 6) * E, { part: "paddle", cls: this.on ? "sel" : "", w: 40 }) + An(i, [0, -K / 2, ft(-K / 2)], this.opts.labels[1], (this.opts.textSize || 6) * E, { part: "paddle", cls: this.on ? "" : "sel", w: 40 }) : Fr(i, tt, this.on ? "edge mark" : "accent mark") + ka(i, q[0], q[1], this.on ? "accent mark" : "edge mark"));
  }
}
class db extends Wr {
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
    const i = this.v, l = this.size(44, 136)[1], u = 44, b = 1, m = l / 136, y = 1, T = 48 * m, E = 6 + this.kh.x, _ = T - this.L.x * 2 * T;
    this.travel = 2 * T;
    const D = Math.min(32 * b, u - 12), W = D / 32, k = Pe(Co(u, l, 16 * y), 0, 6), U = Wo(Pe(Co(D, 16 * y, 5 * y), 6, E), Ji(0, _, 0));
    let K = "";
    for (let et = 0; et <= 10; et++) {
      const ot = T - et * (2 * T) / 10, ft = (et % 5 === 0 ? 7 : 4) * b, tt = 9 * y;
      K += ka(i, [tt, ot, 6], [tt + ft, ot, 6]) + ka(i, [-tt, ot, 6], [-tt - ft, ot, 6]);
    }
    const j = Co(6 * y, 2 * T + 6 * y, 3 * y).map(([et, ot]) => [et, ot, 6]), O = [[-3 * y, T + 3 * y, 6], [3 * y, T + 3 * y, 6], [3 * y, _, 6], [-3 * y, _, 6]];
    return aa(i, k, 0, n) + Re(i, k, "plate") + `<g class="deco">${K}${Fr(i, j)}<path class="level" d="${vr(O.map(i.p))}"/></g>` + aa(i, U, 6, n, Ao(i, k, 1)) + Re(i, U, "knob") + `<g class="deco">${ka(i, [-12 * W, _, E], [12 * W, _, E])}${ka(i, [-8 * W, _ - 3.5 * y, E], [8 * W, _ - 3.5 * y, E])}${ka(i, [-8 * W, _ + 3.5 * y, E], [8 * W, _ + 3.5 * y, E])}</g>`;
  }
}
class Gh extends Wr {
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
    const i = this.v, l = 7 + this.kh.x, u = this.ang(this.val.x), [b, m] = this.size(92, 92), y = Math.min(b, m) / 92, T = y, E = y, _ = (tt, q, z) => [tt * Math.cos(q) * T, tt * Math.sin(q) * E, z], D = Pe(Ye(46 * y, 72), 0, 7), W = Pe(Ye(22 * y, 64), 7, l), k = Math.min(this.now ?? this.value, this.value), U = Math.max(this.now ?? this.value, this.value);
    let K = "";
    const j = Math.round((this.max - this.min) / this.tickStep), O = Math.max(1, Math.round(this.major / 2));
    for (let tt = 0; tt <= j; tt++) {
      const q = this.min + tt * this.tickStep, z = Je(this.ang(q)), nt = tt % this.major === 0, bt = nt ? 36.5 : tt % O === 0 ? 34.5 : 33.2, Dt = !this.tint && this.now != null && q >= k && q <= U && this.value > this.now, dt = this.tint ? 'edge tint" style="stroke:' + this.tint(q) : Dt ? "accent" : "edge";
      K += ka(i, _(30, z, 7), _(this.tint ? 37 : bt, z, 7), dt);
      const $ = nt ? this.labelOf(q) : null;
      $ != null && $ !== "" && (K += An(i, _(41.5, z, 7), $, 4 * y));
    }
    let et = "";
    for (let tt = 0; tt < 40; tt++) {
      const q = Je(u + tt * 9), z = Math.cos(q), nt = Math.sin(q), bt = 22 * y;
      z * i.V[0] + nt * i.V[1] > 0.12 * Math.hypot(i.V[0], i.V[1]) && (et += ka(i, [bt * z, bt * nt, 9], [bt * z, bt * nt, l - 2.2]));
    }
    this.title && (K += An(i, _(37, Je(90 - this.yaw.x), 7), this.title, 4.6 * y, { cls: "sel" }));
    const ot = Je(u), ft = Ye(18.5 * y, 64).map(([tt, q]) => [tt, q, l]);
    return aa(i, D, 0, n) + Re(i, D, "knob") + `<g class="deco">${K}</g>` + aa(i, W, 7, n, Ao(i, D, 1)) + Re(i, W, "knob") + `<g class="deco">${et}${Fr(i, ft)}` + (this.tint ? `<path class="swatch" style="fill:${this.tint(this.value)}" d="${vr(Ye(8 * y, 40).map(([tt, q]) => i.p([tt, q, l])))}"/>` : "") + `${ka(i, [(this.tint ? 10 : 5) * y * Math.cos(ot), (this.tint ? 10 : 5) * y * Math.sin(ot), l], [15.5 * y * Math.cos(ot), 15.5 * y * Math.sin(ot), l], "edge pointer")}</g>`;
  }
}
class pb extends Wr {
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
    const i = this.v, l = this.A.x - this.yaw.x, u = 12 + this.ph.x, [b, m] = this.size(92, 92), y = b / 92, T = m / 92, E = Math.min(y, T), _ = Pe(Co(b, m, 20 * E), 0, 7), D = Pe(Ye(15 * E, 48), 7, 12), W = Wo(Pe([[-12, -5], [16, -5], [24, 0], [16, 5], [-12, 5]].map(([U, K]) => [U * E, K * E]), 12, u, !1), nl(l));
    let k = "";
    return this.positions.forEach((U, K) => {
      const j = Je(U.a - this.yaw.x), O = K === this.index, et = Math.cos(j), ot = Math.sin(j), ft = Ye(1.7 * E, 20).map(([tt, q]) => [tt + 26.5 * et * y, q + 26.5 * ot * T, 7]);
      k += O ? `<path class="dotfill" d="${vr(ft.map(i.p))}"/>` : Fr(i, ft), k += An(i, [37.5 * et * y, 37.5 * ot * T, 7], U.label, 5.6 * E, { part: `pos-${K}`, cls: O ? "sel" : "", w: 26 });
    }), aa(i, _, 0, n) + Re(i, _) + k + aa(i, W, 7, n, Ao(i, _, 1)) + Re(i, D, "knob") + Re(i, W, "knob") + `<g class="deco">${ka(i, nl(l)([6 * E, 0, u]), nl(l)([19 * E, 0, u]))}</g>`;
  }
}
class hb extends Wr {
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
    const i = this.v, l = 6, u = l - 23, b = 6, [m, y] = this.size(86, 104), T = Math.min(m / 86, y / 104), E = ([q, z, nt]) => [q * T, z * T, 6 + (nt - 6) * T], _ = Pe(Co(m, y, 18 * T), 0, 6), D = Wo(Pe(Ye(8, 40), 6, 10), (q) => E(Ji(0, l, 0)(q))), W = (q) => E(Ji(0, l, 10)(dd(this.phi.x)(q))), k = Wo(Pe(Ye(2.2, 20), 0, 13.5), W), U = Wo(Pe(Ye(3.8, 24), 12.5, 17.5), W), K = (q) => E(dd(-this.lid.x, u, b)(q)), j = Wo(Pe(Co(40, 46, 7), 6, 30), (q) => K(Ji(0, l, 0)(q))), O = rf(j, i.V);
    let et = "";
    if (O[1]) {
      let q = "";
      for (let nt = -84; nt <= 84; nt += 12) {
        const bt = [[nt - 40, l - 40], [nt - 34, l - 40], [nt + 46, l + 40], [nt + 40, l + 40]].map(([Dt, dt]) => i.p(K([Dt, dt, 30])));
        q += `<path class="level" d="${vr(bt)}"/>`;
      }
      const z = `${this.id}s`;
      et += `<clipPath id="${z}"><path d="${Ao(i, j, 1)}"/></clipPath><g clip-path="url(#${z})">${q}</g>`;
    }
    O[0] && (et += Fr(i, Co(32, 38, 4).map(([q, z]) => K([q, z + l, 6]))));
    const ot = `<g data-part="toggle">${Re(i, D)}${Re(i, k)}${Re(i, U)}</g>`, ft = `<g data-part="cover">${Re(i, j)}<g class="deco">${et}</g></g>`, tt = this.lid.x > 45;
    return aa(i, _, 0, n) + Re(i, _) + aa(i, j, 6, n, Ao(i, _, 1)) + aa(i, U, 6, n, Ao(i, _, 1)) + (tt ? ft + ot : ot + ft);
  }
}
class $h extends Wr {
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
    const i = this.v, [l, u] = this.size(64, 84), b = Math.min(l / 64, u / 84), m = ([j, O, et]) => [j * b, O * b, 6 + (et - 6) * b], y = this.press.x * 1.2, T = Pe(Co(l, u, 16 * b), 0, 6), E = Wo(Pe(Ye(10, 6).map(([j, O]) => [j, O]), 6, 9 - y, !1), (j) => m(nl(30)(j))), _ = Wo(Pe(Ye(6.5, 36), 9 - y, 12 - y), m), D = (j) => m(Ji(0, 0, 12 - y)(dd(this.phi.x)(j))), W = Wo(Pe(Ye(2.3, 20), 0, 15), D), k = Wo(Pe(Ye(4, 24), 14, 19), D), U = u / 2 - 13 * b, K = (j, O, et) => An(i, [0, O, 6], j, (this.opts.textSize || 6) * b, { part: "lever", cls: et ? "sel" : "", w: 30 });
    return aa(i, T, 0, n) + Re(i, T) + K(this.labels[0], -U, this.on) + K(this.labels[1], U, !this.on) + aa(i, k, 6, n, Ao(i, T, 1)) + aa(i, W, 6, n, Ao(i, T, 1)) + `<g data-part="lever">${Re(i, E)}${Re(i, _)}${Re(i, W)}${Re(i, k)}</g>`;
  }
}
class ub extends Wr {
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
    const i = this.v, l = 7 + this.kh.x, [u, b] = this.size(100, 100), m = Math.min(u, b) / 100, y = (nt, bt, Dt) => [nt * m * Math.cos(bt), nt * m * Math.sin(bt), Dt], T = Pe(Ye(50 * m, 80), 0, 7), E = Pe(Ye(19 * m, 64), 7, l), _ = this.rings.bright, D = this.rings.second, W = this.active === "bright";
    let k = "";
    const U = this.vals.bright.x, K = Math.round((_.max - _.min) / _.tick);
    for (let nt = 0; nt <= K; nt++) {
      const bt = _.min + nt * _.tick, Dt = Je(this.angF(this.frac("bright", bt))), dt = nt % _.major === 0;
      k += ka(i, y(22, Dt, 7), y(dt ? 28.5 : 27, Dt, 7), bt <= U + 1e-6 && U > _.min ? "accent" : "edge");
    }
    let j = "";
    if (D) {
      const nt = Math.round((D.max - D.min) / D.tick);
      for (let Dt = 0; Dt <= nt; Dt++) {
        const dt = D.min + Dt * D.tick, $ = Je(this.angF(this.frac("second", dt)));
        Dt % D.major, j += ka(i, y(34, $, 7), y(47, $, 7), D.tint ? 'edge tint" style="stroke-width:' + (3.4 * Math.min(1.6, m)).toFixed(2) + ";stroke:" + D.tint(dt) : "edge");
      }
      const bt = Je(this.angF(this.frac("second", this.vals.second.x)));
      j += ka(i, y(32, bt, 7), y(48.5, bt, 7), "edge pointer");
    }
    const O = (nt, bt) => bt ? nt : '<g class="dim">' + nt + "</g>", et = An(i, y(40, Je(90 - this.yaw.x), 7), (W ? _ : D || _).title, 4.4 * m, { cls: "sel" });
    let ot = "";
    const ft = this.angF(this.knobF.x);
    for (let nt = 0; nt < 40; nt++) {
      const bt = Je(ft + nt * 9), Dt = Math.cos(bt), dt = Math.sin(bt), $ = 19 * m;
      Dt * i.V[0] + dt * i.V[1] > 0.12 * Math.hypot(i.V[0], i.V[1]) && (ot += ka(i, [$ * Dt, $ * dt, 9], [$ * Dt, $ * dt, l - 2.2]));
    }
    const tt = Je(ft), q = Ye(15.5 * m, 64).map(([nt, bt]) => [nt, bt, l]), z = D != null && D.tint ? `<path class="swatch" style="fill:${D.tint(D.value)}" d="${vr(Ye(6.5 * m, 40).map(([nt, bt]) => i.p([nt, bt, l])))}"/>` : "";
    return aa(i, T, 0, n) + Re(i, T, "knob") + `<g class="deco">${O(k, W)}${O(j, !W)}${et}</g>` + aa(i, E, 7, n, Ao(i, T, 1)) + Re(i, E, "knob") + `<g class="deco">${ot}${Fr(i, q)}${z}${ka(i, [(z ? 8 : 4) * m * Math.cos(tt), (z ? 8 : 4) * m * Math.sin(tt), l], [13 * m * Math.cos(tt), 13 * m * Math.sin(tt), l], "edge pointer")}</g>`;
  }
}
const Uh = "homecore-density", Yh = "homecore-physical", Zh = "homecore-physical-view", Kh = "homecore-physical-fit", Xh = "homecore-physical-binary", Jh = "homecore-physical-preview-at", Ge = {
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
}, I = (r) => String(r ?? "").replace(/[&<>"']/g, (n) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[n]), Qh = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5"/><path d="M12 19L5 12L12 5"/></svg>', Zc = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 18L9 12L15 6"/></svg>', Kc = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6L18 18"/><path d="M18 6L6 18"/></svg>', Xs = {
  prev: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6h2v12H6zM9.5 12L18 18V6z"/></svg>',
  next: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16 6h2v12h-2zM6 18l8.5-6L6 6z"/></svg>',
  play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>',
  pause: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 5h4v14H6zM14 5h4v14h-4z"/></svg>'
}, tu = {
  down: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 11h14v2H5z"/></svg>',
  up: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5h2v6h6v2h-6v6h-2v-6H5v-2h6z"/></svg>'
}, eu = 1, fb = 4, au = 16, ou = 32, mb = 128, gb = 256, ru = 16384, nu = 1, iu = 2, Xc = 4, su = 8, bb = {
  open: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 7l-5 5 5 5"/><path d="M16 7l5 5-5 5"/></svg>',
  stop: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="7" width="10" height="10" rx="2.5" fill="currentColor"/></svg>',
  close: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7l5 5-5 5"/><path d="M21 7l-5 5 5 5"/></svg>'
}, lu = { curtain: ["mdi:curtains", "mdi:curtains-closed"], blind: ["mdi:roller-shade", "mdi:roller-shade-closed"], venetian: ["mdi:blinds-horizontal", "mdi:blinds-horizontal-closed"] }, vb = { curtain: "curtains", blind: "blind", venetian: "blinds" }, Ui = {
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
}, cu = ["covers", "people", "openings", "leaks", "vacuum"], Jc = "homecore_house", du = "homecore-house-used", Yi = ["switch", "fan", "input_boolean", "automation"], pu = "homecore-house-look", wb = [["look", "Look"], ["house", "House page"], ["weather", "Weather"]], yb = [["popup", "Popup"], ["sheet", "Sheet"]], xb = [["auto", "Automatic"], ["cut", "Cut short"], ["wrap", "Two lines"], ["scroll", "Scroll"]], Mb = [["day", "Daytime 06–22"], ["waking", "Waking 07–23"], ["all", "All day"]], kb = [["bitmap", "Pixel"], ["onebit", "1-bit"], ["smooth", "Smooth"], ["line", "Line"]], Zi = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7,19V17H9V19H7M11,19V17H13V19H11M15,19V17H17V19H15M7,15V13H9V15H7M11,15V13H13V15H11M15,15V13H17V15H15M7,11V9H9V11H7M11,11V9H13V11H11M15,11V9H17V11H15M7,7V5H9V7H7M11,7V5H13V7H11M15,7V5H17V7H15Z"/></svg>', Sb = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16,12A2,2 0 0,1 18,10A2,2 0 0,1 20,12A2,2 0 0,1 18,14A2,2 0 0,1 16,12M10,12A2,2 0 0,1 12,10A2,2 0 0,1 14,12A2,2 0 0,1 12,14A2,2 0 0,1 10,12M4,12A2,2 0 0,1 6,10A2,2 0 0,1 8,12A2,2 0 0,1 6,14A2,2 0 0,1 4,12Z"/></svg>', _b = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12,9A3,3 0 0,0 9,12A3,3 0 0,0 12,15A3,3 0 0,0 15,12A3,3 0 0,0 12,9M12,17A5,5 0 0,1 7,12A5,5 0 0,1 12,7A5,5 0 0,1 17,12A5,5 0 0,1 12,17M12,4.5C7,4.5 2.73,7.61 1,12C2.73,16.39 7,19.5 12,19.5C17,19.5 21.27,16.39 23,12C21.27,7.61 17,4.5 12,4.5Z"/></svg>', hu = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11.83,9L15,12.16C15,12.11 15,12.05 15,12A3,3 0 0,0 12,9C11.94,9 11.89,9 11.83,9M7.53,9.8L9.08,11.35C9.03,11.56 9,11.77 9,12A3,3 0 0,0 12,15C12.22,15 12.44,14.97 12.65,14.92L14.2,16.47C13.53,16.8 12.79,17 12,17A5,5 0 0,1 7,12C7,11.21 7.2,10.47 7.53,9.8M2,4.27L4.28,6.55L4.73,7C3.08,8.3 1.78,10 1,12C2.73,16.39 7,19.5 12,19.5C13.55,19.5 15.03,19.2 16.38,18.66L16.81,19.08L19.73,22L21,20.73L3.27,3M12,7A5,5 0 0,1 17,12C17,12.64 16.87,13.26 16.64,13.82L19.57,16.75C21.07,15.5 22.27,13.86 23,12C21.27,7.61 17,4.5 12,4.5C10.6,4.5 9.26,4.75 8,5.2L10.17,7.35C10.74,7.13 11.35,7 12,7Z"/></svg>', Qc = '<svg class="hcBang" viewBox="2 2 20 20" aria-hidden="true"><path d="M11,15H13V17H11V15M11,7H13V13H11V7M12,2C6.47,2 2,6.5 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20Z"/></svg>', td = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z"/></svg>', fa = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 13C6.14 13 4.59 14.28 4.14 16H2V18H4.14C4.59 19.72 6.14 21 8 21S11.41 19.72 11.86 18H22V16H11.86C11.41 14.28 9.86 13 8 13M8 19C6.9 19 6 18.1 6 17C6 15.9 6.9 15 8 15S10 15.9 10 17C10 18.1 9.1 19 8 19M19.86 6C19.41 4.28 17.86 3 16 3S12.59 4.28 12.14 6H2V8H12.14C12.59 9.72 14.14 11 16 11S19.41 9.72 19.86 8H22V6H19.86M16 9C14.9 9 14 8.1 14 7C14 5.9 14.9 5 16 5S18 5.9 18 7C18 8.1 17.1 9 16 9Z"/></svg>', ed = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11,9H13V7H11M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M11,17H13V11H11V17Z"/></svg>', Js = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z"/></svg>', Cb = '<svg class="tfMoreDropArrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 14l5-5 5 5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>', ad = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>', nf = (r) => '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">' + r.map((n) => '<path d="' + n + '"/>').join("") + "</svg>", Qs = nf(["M12 20H21", "M16.5 3.5C17.33 2.67 18.67 2.67 19.5 3.5C20.33 4.33 20.33 5.67 19.5 6.5L7 19L3 20L4 16L16.5 3.5Z"]), uu = nf(["M20 6L9 17L4 12"]), _o = (r, n = "") => '<span class="tfAreaGlyph" data-icon-for="' + I(r || "") + '"' + (n ? ' data-icon-name="' + I(n) + '"' : "") + "></span>", Ab = (r) => '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8l2.8 6 6.6.6-5 4.4 1.5 6.5L12 17l-5.9 3.3 1.5-6.5-5-4.4 6.6-.6z" fill="' + (r ? "currentColor" : "none") + '" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>', fu = 1, mu = [["disarmed", "Off", "alarm_disarm", 0], ["armed_home", "Home", "alarm_arm_home", 1], ["armed_away", "Away", "alarm_arm_away", 2], ["armed_night", "Night", "alarm_arm_night", 4]], gu = { disarmed: "Disarmed", armed_home: "Armed home", armed_away: "Armed away", armed_night: "Armed night", armed_vacation: "Armed vacation", arming: "Arming", pending: "Pending", triggered: "Triggered", disarming: "Disarming" }, tl = ["door", "window", "garage_door", "opening"], bu = { moisture: ["detected water", "dry"], smoke: ["detected smoke", "clear"], gas: ["detected gas", "clear"], carbon_monoxide: ["detected carbon monoxide", "clear"], safety: ["became unsafe", "safe"] }, si = ["light", "climate", "cover", "humidifier", "media_player", "vacuum", "lock", "alarm_control_panel", "valve", "water_heater"], Lb = ["light", "switch", "fan", "lock", "cover", "climate", "humidifier", "media_player", "alarm_control_panel", "vacuum", "valve", "binary_sensor"], Tb = 10, Db = 20, Eb = { electricity: "mdi:lightning-bolt", solar: "mdi:solar-power-variant", gas: "mdi:fire", water: "mdi:water" }, Bb = ["living room", "bedroom", "office"];
function Pb(r, { config: n, getHass: i }) {
  var Kp, Xp, Jp;
  const l = (t) => r.getElementById(t), u = l("app"), b = n || {}, m = String(b.layout || "").toLowerCase().replace("_", "-") === "test-focus", y = String(b.page || "").toLowerCase() === "overview";
  let T = Ge.get(Uh) === "1", E = Ge.get(Yh) === "1", _ = Ge.get(Zh) || "front", D = Ge.get(Kh) || "fill", W = Ge.get(Xh) || "toggle", k = {};
  const U = (t) => {
    var e;
    return (e = i()) == null ? void 0 : e.callWS(t);
  }, K = (t, e, a) => U({ type: "call_service", domain: t, service: e, service_data: a }), j = r.querySelector("#appearancePane .toggleList");
  j && !l("densityToggle") && (j.insertAdjacentHTML(
    "afterbegin",
    '<div class="toggleRow"><div><strong>Show density</strong><div class="status">Each card’s height, and how many readings fit on the screen.</div></div><button class="switch" id="densityToggle" type="button" aria-label="Show density"></button></div>'
  ), l("densityToggle").addEventListener("click", () => {
    T = !T, Ge.set(Uh, T ? "1" : "0"), xt();
  }));
  const O = [
    ["weather", "Weather", "The forecast under Home.", (t) => t.startsWith("weather.")],
    ["grid", "Energy", "Power from the grid, for Energy.", (t) => t.startsWith("sensor.") && $t(t).device_class === "power" && /^(W|kW)$/.test($t(t).unit_of_measurement || "")],
    ["alarm", "Alarm", "The alarm in the Security popup.", (t) => t.startsWith("alarm_control_panel.")]
  ], et = (t, e, a, o) => '<div class="themeChoice" id="' + t + '" role="group" aria-label="' + e + '">' + o.map(([s, c]) => '<button class="wxLayoutBtn" type="button" aria-pressed="false" ' + a + '="' + s + '">' + c + "</button>").join("") + "</div>", ot = (t, e, a, o) => '<div class="toggleRow"' + (o ? ' id="' + o + '"' : "") + "><div><strong>" + t + "</strong>" + (e ? '<div class="status">' + e + "</div>" : "") + "</div>" + a + "</div>", ft = "homecore-card-reset-done", tt = "homecore-card-reset-copy", q = "homecore-card-reset-undone", z = (t) => /^homecore[-_]/.test(t) && !t.startsWith("homecore-dev:"), nt = (t) => Promise.race([Promise.resolve(U({ type: "frontend/set_user_data", key: Jc, value: t })), new Promise((e) => setTimeout(e, 3e3))]).catch(() => {
  });
  function bt(t) {
    var M;
    (M = u.querySelector(".hcResetBack")) == null || M.remove(), u.insertAdjacentHTML("beforeend", '<div class="hcSecBack hcResetBack"><div class="hcSecDialog hcSecConfirm" role="alertdialog" aria-modal="true" aria-labelledby="hcResetTitle" aria-describedby="hcResetText"><div class="hcSecConfirmBody"><div class="activityTitle" id="hcResetTitle">Are you sure?</div><p id="hcResetText">Home, the dashboard and these settings go back to how HomeCore was when it was installed.</p></div><div class="hcLeFoot"><button class="hcLeCancel" type="button" data-reset-cancel>Cancel</button><button class="hcSecHold" type="button" data-reset-hold><span class="hcSecHoldFill"></span><span class="hcSecHoldLabel">Hold to reset</span></button></div></div></div>');
    const e = u.querySelector(".hcResetBack"), a = e.querySelector("[data-reset-hold]"), o = a.querySelector(".hcSecHoldFill");
    let s = null, c = !1;
    const p = () => {
      var C;
      w(), r.removeEventListener("keydown", S, !0), e.remove(), (C = t == null ? void 0 : t.focus) == null || C.call(t, { preventScroll: !0 });
    }, f = async () => {
      if (!c) {
        c = !0, clearTimeout(Dn);
        try {
          const C = Object.keys(localStorage).filter(z);
          sessionStorage.setItem(tt, JSON.stringify({ local: Object.fromEntries(C.map((A) => [A, localStorage.getItem(A)])), house: wt })), C.forEach((A) => localStorage.removeItem(A)), sessionStorage.setItem(ft, "1");
        } catch {
        }
        await nt({}), location.reload();
      }
    }, d = () => {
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
    function w() {
      !s || c || (clearTimeout(s.done), cancelAnimationFrame(s.frame), s = null, a.classList.remove("holding"), o.style.width = "0%");
    }
    const S = (C) => {
      C.key === "Escape" && (C.preventDefault(), C.stopPropagation(), p());
    };
    r.addEventListener("keydown", S, !0), a.addEventListener("pointerdown", (C) => {
      if (C.button === 0) {
        C.preventDefault();
        try {
          a.setPointerCapture(C.pointerId);
        } catch {
        }
        d();
      }
    }), a.addEventListener("pointerup", w), a.addEventListener("pointercancel", w), a.addEventListener("pointerleave", w), a.addEventListener("keydown", (C) => {
      (C.key === "Enter" || C.key === " ") && !C.repeat && (C.preventDefault(), d());
    }), a.addEventListener("keyup", (C) => {
      (C.key === "Enter" || C.key === " ") && w();
    }), e.addEventListener("click", (C) => {
      (C.target === e || C.target.closest("[data-reset-cancel]")) && p();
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
        clearTimeout(Dn);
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
    }, 0), setTimeout(() => e ? Ea("Reset undone") : Ea("HomeCore reset", a, 4e3), 800);
  })();
  function Dt() {
    var J, rt;
    if (!m || l("housePane")) return;
    const t = l("settingsView");
    t.querySelector(".settingsTitle").textContent = "HomeCore settings";
    const e = [["look", "Appearance"], ["lights", "Lights"], ["sources", "Sources"], ["sums", "Summaries"], ["phys", "Physical"]], a = (Q, R) => '<div class="houseTab' + (Q === "look" ? " active" : "") + '" data-house-pane="' + Q + '"><section class="card">' + R + "</section></div>";
    t.querySelector(".rubberTabs").insertAdjacentHTML("afterend", '<div class="settingsPane active" id="housePane"><div class="tabs rubberTabs houseTabs"><div class="rubberIndicator" aria-hidden="true"></div>' + e.map(([Q, R]) => '<button class="tab segBtn' + (Q === "look" ? " active" : "") + '" type="button" data-house-tab="' + Q + '">' + R + "</button>").join("") + "</div>" + // Appearance in groups (Matt, 8 Nov), each one's title inside its card as a card header (Matt, 9 Nov)
    a("look", wb.map(([Q, R]) => '<div class="tfSetGroup"><div class="toggleList" data-look-group="' + Q + '"><div class="tfCardTitle">' + R + "</div></div></div>").join("")) + // Lights as cards by default, with a Cards | Table choice (Matt, 9 Nov)
    a("lights", '<div class="tfLightView"><div class="themeChoice" role="group" aria-label="Show lights as"><button class="wxLayoutBtn" type="button" data-light-view="cards">Cards</button><button class="wxLayoutBtn" type="button" data-light-view="table">Table</button></div></div><p class="note tfTableNote">This is an example of a table. It is not how to control features in lights.</p><div class="metaTableWrap"><table class="metaTable tfLightTable"><thead><tr><th>Light</th><th>Room</th><th>Now</th><th class="metaSwitchCol">Favourite</th><th>Tile</th><th>Pad</th></tr></thead><tbody id="lightRows"></tbody></table></div><div class="tfLightCards" id="lightCards"></div>') + a("phys", '<div class="toggleList" data-phys-list></div>') + a("sources", '<div class="toggleList">' + O.map(([Q, R, gt]) => ot(R, gt, '<select class="settingsSelect" data-source="' + Q + '" aria-label="' + R + '"></select>')).join("") + "</div>") + a("sums", '<div class="toggleList">' + Object.entries(Ui).map(([Q, R]) => ot(R.name, "", '<button class="switch" type="button" role="switch" data-sum-toggle="' + Q + '" aria-label="' + R.name + ' summary"></button>')).join("") + "</div>") + "</div>");
    const o = (Q) => t.querySelector('[data-look-group="' + Q + '"]'), s = (Q) => Q == null ? void 0 : Q.closest(".toggleRow");
    [s(t.querySelector(".themeBtn"))].forEach((Q) => Q && o("look").appendChild(Q));
    const c = s(l("densityToggle"));
    c && (c.hidden = !0), [s(l("moreInfoChoice")), s(l("namesChoice"))].forEach((Q) => Q && o("house").appendChild(Q)), o("house").insertAdjacentHTML("beforeend", ot("Lights", "How lights show on the house page.", et("lightsChoice", "Lights", "data-lights", [["tile", "HomeCore tile"], ["dac", "Dual Axis Controller"]]), "lightsRow") + ot("Pad", "What the Dual Axis Controller’s pad sets on its tile.", et("dacPadChoice", "Pad", "data-dac-pad", [["temperature", "Temperature"], ["colour", "Colour"]]), "dacPadRow"));
    const p = t.querySelector("[data-phys-list]");
    p.insertAdjacentHTML("beforeend", ot("Physical controls", "Buttons, rockers, faders, dials and switches you press, drawn in lines, in the more info space.", '<button class="switch" type="button" role="switch" id="physToggle" aria-label="Physical controls"></button>') + ot("Angle", "Where the physical controls are seen from.", et("physViewChoice", "Angle", "data-phys-view", [["iso", "Isometric"], ["three", "Three-quarter"], ["tilted", "Tilted"], ["front", "Front"], ["flat", "Flat"]]), "physViewRow") + ot("Fit", "Keep each control’s drawn size, or stretch it to fill the space.", et("physFitChoice", "Fit", "data-phys-fit", [["drawn", "As drawn"], ["fill", "Fill"]]), "physFitRow") + ot("On and off", "How anything that is only on or off shows: switches, plugs, locks, simple lights and fans.", et("physBinaryChoice", "On and off", "data-phys-binary", [["toggle", "Toggle"], ["rocker", "Rocker"]]), "physBinaryRow"));
    const f = () => {
      const Q = l("physToggle");
      Q.classList.toggle("on", E), Q.setAttribute("aria-checked", String(E)), l("physViewRow").hidden = l("physFitRow").hidden = l("physBinaryRow").hidden = !E, t.querySelectorAll("[data-phys-view]").forEach((R) => R.setAttribute("aria-pressed", String(R.dataset.physView === _))), t.querySelectorAll("[data-phys-fit]").forEach((R) => R.setAttribute("aria-pressed", String(R.dataset.physFit === D))), t.querySelectorAll("[data-phys-binary]").forEach((R) => R.setAttribute("aria-pressed", String(R.dataset.physBinary === W)));
    };
    p.addEventListener("click", (Q) => {
      const R = Q.target.closest("#physToggle,[data-phys-view],[data-phys-fit],[data-phys-binary]");
      R && (R.id === "physToggle" && (E = !E, Ge.set(Yh, E ? "1" : "0"), Dr.clear()), R.dataset.physView && (_ = R.dataset.physView, Ge.set(Zh, _), Dr.forEach((gt) => gt.ctls.forEach((Lt) => Lt.setCamera(_)))), R.dataset.physFit && (D = R.dataset.physFit, Ge.set(Kh, D), Dr.forEach((gt) => gt.ctls.forEach((Lt) => Lt.setFill(D === "fill")))), R.dataset.physBinary && (W = R.dataset.physBinary, Ge.set(Xh, W), Dr.clear()), f(), (R.id === "physToggle" || R.dataset.physBinary) && oo(), M(R.closest(".toggleRow")));
    }), f();
    let d = null;
    const w = () => {
      !d || d.hidden || (d.classList.remove("in"), setTimeout(() => {
        d.classList.contains("in") || (d.hidden = !0);
      }, 220));
    };
    function S(Q, R) {
      const gt = d.offsetWidth, Lt = d.offsetHeight;
      d.style.left = Math.max(8, Math.min(window.innerWidth - gt - 8, Q)) + "px", d.style.top = Math.max(8, Math.min(window.innerHeight - Lt - 8, R)) + "px", d.classList.add("placed");
    }
    function M(Q) {
      const R = r.querySelector("#app");
      if (!R) return;
      if (!d) {
        d = document.createElement("div"), d.className = "tfPhysPreview", d.hidden = !0, d.setAttribute("role", "dialog"), d.setAttribute("aria-label", "Physical controls preview"), d.innerHTML = '<div class="tfPhysPreviewHead" title="Drag to move"><span class="tfPhysGrip" aria-hidden="true"></span><span class="activityTitle">Preview</span><button class="tfBack" type="button" data-preview-close aria-label="Close preview">' + Kc + '</button></div><div class="tfPhysPreviewRow"></div><div class="tfPhysPreviewNote">Off: popups show their usual controls.</div>', R.appendChild(d), d.querySelector("[data-preview-close]").addEventListener("click", w);
        const pt = d.querySelector(".tfPhysPreviewHead");
        pt.addEventListener("pointerdown", (_t) => {
          if (_t.button > 0 || _t.target.closest("button")) return;
          _t.preventDefault();
          const zt = d.getBoundingClientRect(), Xt = _t.clientX - zt.left, ue = _t.clientY - zt.top;
          try {
            pt.setPointerCapture(_t.pointerId);
          } catch {
          }
          d.classList.add("dragging");
          const we = (ce) => S(ce.clientX - Xt, ce.clientY - ue), Jt = () => {
            pt.removeEventListener("pointermove", we), pt.removeEventListener("pointerup", Jt), pt.removeEventListener("pointercancel", Jt), d.classList.remove("dragging");
            const ce = d.getBoundingClientRect();
            Ge.set(Jh, JSON.stringify([Math.round(ce.left), Math.round(ce.top)]));
          };
          pt.addEventListener("pointermove", we), pt.addEventListener("pointerup", Jt), pt.addEventListener("pointercancel", Jt);
        }), window.addEventListener("resize", () => {
          if (d.classList.contains("placed")) {
            const _t = d.getBoundingClientRect();
            S(_t.left, _t.top);
          }
        });
      }
      const gt = (() => {
        try {
          return JSON.parse(Ge.get(Jh) || "null");
        } catch {
          return null;
        }
      })(), Lt = d.querySelector(".tfPhysPreviewRow");
      if (d.dataset.binary !== W) {
        d.dataset.binary = W;
        const pt = [[W === "rocker" ? "Rocker" : "Toggle", "Switch"], ["Fader", "Light"], ["Dial", "Thermostat"]];
        Lt.innerHTML = pt.map(([, Xt]) => '<div class="tfPhysPreviewCell"><div class="tfMoreSpace tfPhys"></div><span>' + Xt + "</span></div>").join("");
        const _t = Lt.querySelectorAll(".tfPhys"), zt = { camera: _, fill: D === "fill" };
        d.ctls = [
          W === "rocker" ? new Yc(_t[0], { ...zt, on: !0, label: "Sample switch" }) : new $h(_t[0], { ...zt, on: !0, label: "Sample switch" }),
          ...Rp(_t[1], { ...zt, label: "Sample light" }, null, () => {
          }).ctls,
          new Gh(_t[2], { ...zt, value: 21.5, now: 19.5, min: 10, max: 30, label: "Sample thermostat target" })
        ];
      } else d.ctls.forEach((pt) => {
        pt.setCamera(_), pt.setFill(D === "fill");
      });
      d.classList.toggle("off", !E), d.hidden && (d.hidden = !1, gt && S(gt[0], gt[1]), d.offsetWidth), d.classList.add("in"), (Q && !d.classList.contains("placed") ? Q.getBoundingClientRect().bottom - (d.getBoundingClientRect().top - 16) : 0) > 0 && Q.scrollIntoView({ block: "center", behavior: Ue() ? "instant" : "smooth" });
    }
    ["#homeNav", "#settingsBack", "#tvNav"].forEach((Q) => {
      var R;
      return (R = r.querySelector(Q)) == null ? void 0 : R.addEventListener("click", w);
    }), [s(l("hoursChoice")), s(l("wxStyleChoice"))].forEach((Q) => Q && o("weather").appendChild(Q)), o("weather").closest(".tfSetGroup").insertAdjacentHTML("afterend", '<div class="tfSetGroup"><div class="toggleList"><div class="tfCardTitle">Reset</div>' + ot("Back to the start", "Home, the dashboard and these settings go back to how HomeCore was when it was installed.", '<button class="pill" type="button" data-card-reset>Reset</button>') + "</div></div>"), t.querySelector("[data-card-reset]").addEventListener("click", (Q) => bt(Q.currentTarget));
    const C = l("housePane"), A = C.querySelector(".houseTabs"), H = A.querySelector(".rubberIndicator"), F = "homecore-light-view", P = (Q) => {
      C.classList.toggle("tfLightCardsOn", Q === "cards"), C.querySelectorAll("[data-light-view]").forEach((R) => R.setAttribute("aria-pressed", String(R.dataset.lightView === Q))), Ge.set(F, Q);
    };
    P(Ge.get(F) === "table" ? "table" : "cards"), C.querySelector(".tfLightView").addEventListener("click", (Q) => {
      const R = Q.target.closest("[data-light-view]");
      R && P(R.dataset.lightView);
    }), new ResizeObserver(() => $()).observe(C), (rt = (J = document.fonts) == null ? void 0 : J.ready) == null || rt.then(() => $());
    const L = (Q) => {
      const R = A.querySelector(".tab.active");
      H.style.transition = "none", Q ? Ki(H, H.offsetLeft, H.offsetWidth, R.offsetLeft, R.offsetWidth) : (H.style.left = R.offsetLeft + "px", H.style.width = R.offsetWidth + "px");
    };
    new ResizeObserver(() => L(!1)).observe(A), C.addEventListener("click", (Q) => {
      const R = Q.target.closest("[data-house-tab]");
      if (R) {
        A.querySelectorAll(".tab").forEach((pt) => pt.classList.toggle("active", pt === R)), C.querySelectorAll(".houseTab").forEach((pt) => pt.classList.toggle("active", pt.dataset.housePane === R.dataset.houseTab)), R.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "smooth" }), L(!0), $();
        return;
      }
      const gt = Q.target.closest("[data-light-fav]");
      if (gt) {
        gd(gt.dataset.lightFav);
        return;
      }
      const Lt = Q.target.closest("[data-light-pick]");
      if (Lt) {
        const [pt, _t] = Lt.dataset.lightPick.split("|"), zt = { ...oe[pt] };
        Lt.dataset.v ? zt[_t] = Lt.dataset.v : delete zt[_t], oe[pt] = zt, Vo(), [...B.keys()].filter((Xt) => Xt.endsWith(":" + _t)).forEach((Xt) => B.delete(Xt)), oo();
        return;
      }
      const Ht = Q.target.closest("[data-lights],[data-dac-pad],[data-sum-toggle]");
      if (!(!Ht || Ht.disabled)) {
        if (Ht.dataset.lights && (oe.lights = Ht.dataset.lights), Ht.dataset.dacPad && (oe.dacPad = Ht.dataset.dacPad), (Ht.dataset.lights || Ht.dataset.dacPad) && (Vo(), B.clear()), Ht.dataset.sumToggle) {
          const pt = Ht.dataset.sumToggle, _t = new Set(wt.hiddenSums || []);
          _t.has(pt) ? _t.delete(pt) : _t.add(pt), wt = { ...wt, hiddenSums: [..._t] }, Sa();
        }
        oo();
      }
    }), C.addEventListener("change", (Q) => {
      const R = Q.target;
      R.dataset.source && (wt = { ...wt, sources: { ...wt.sources || {}, [R.dataset.source]: R.value || void 0 } }, Sa());
      const gt = R.dataset.lightStyle || R.dataset.lightPad;
      if (gt) {
        const Lt = R.dataset.lightStyle ? "lightStyles" : "lightPads", Ht = { ...oe[Lt] };
        R.value ? Ht[gt] = R.value : delete Ht[gt], oe[Lt] = Ht, Vo(), [...B.keys()].filter((pt) => pt.endsWith(":" + gt)).forEach((pt) => B.delete(pt));
      }
      oo();
    });
  }
  function dt() {
    var M, C;
    Y() && x();
    const t = l("housePane");
    if (!t) return;
    const e = !!customElements.get(h);
    t.querySelectorAll("[data-lights]").forEach((A) => A.setAttribute("aria-pressed", String(A.dataset.lights === oe.lights))), l("lightsRow").querySelector(".status").textContent = e || !Y() ? "How lights show on the house page." : v === "failed" ? "The Dual Axis Controller didn't load. Check the connection, or install it from HACS." : "Getting the Dual Axis Controller…", t.querySelectorAll("[data-dac-pad]").forEach((A) => A.setAttribute("aria-pressed", String(A.dataset.dacPad === oe.dacPad))), l("dacPadRow").hidden = !Y();
    for (const A of t.querySelectorAll("[data-source]")) {
      if (A === r.activeElement) continue;
      const [H] = O.find(([P]) => P === A.dataset.source), F = Object.keys(k).filter(O.find(([P]) => P === H)[3]).sort((P, L) => yt(P).localeCompare(yt(L)));
      A.dataset.sig !== F.join(",") && (A.innerHTML = '<option value="">Automatic</option>' + F.map((P) => '<option value="' + I(P) + '">' + I(yt(P)) + "</option>").join(""), A.dataset.sig = F.join(",")), A.value = F.includes((M = wt.sources) == null ? void 0 : M[H]) ? wt.sources[H] : "";
    }
    t.querySelectorAll("[data-sum-toggle]").forEach((A) => {
      const H = !(wt.hiddenSums || []).includes(A.dataset.sumToggle);
      A.classList.toggle("on", H), A.setAttribute("aria-checked", String(H));
    });
    const a = l("lightRows"), o = l("lightCards"), s = r.activeElement, c = a != null && a.contains(s) || o != null && o.contains(s) ? s : null;
    if (!a || c != null && c.matches("select")) {
      $();
      return;
    }
    const p = new Set(da()), f = (A, H, F, P) => '<option value="' + A + '"' + (A === F ? " selected" : "") + ">" + H + "</option>", d = Object.keys(k).filter((A) => A.startsWith("light.")).sort((A, H) => !Ce.get(A) - !Ce.get(H) || (Ce.get(A) || "").localeCompare(Ce.get(H) || "") || yt(A).localeCompare(yt(H))).map((A) => {
      const H = oe.lightStyles[A] || "", F = oe.lightPads[A] || "", P = p.has(A), L = I(yt(A));
      return "<tr><td><strong>" + L + "</strong></td><td>" + I(Ce.get(A) || "—") + "</td><td>" + I(Ae(A)) + '</td><td class="metaSwitchCol"><button class="switch' + (P ? " on" : "") + '" type="button" role="switch" aria-checked="' + P + '" data-light-fav="' + I(A) + '" aria-label="' + L + ' is a favourite"></button></td><td><select class="settingsSelect" data-light-style="' + I(A) + '" aria-label="' + L + ' tile">' + f("", "Default", H) + f("tile", "HomeCore tile", H) + f("dac", "Dual Axis Controller", H) + '</select></td><td><select class="settingsSelect" data-light-pad="' + I(A) + '" aria-label="' + L + ' pad"' + (V(A) ? "" : " disabled") + ">" + f("", "Default", F) + f("temperature", "Temperature", F) + f("colour", "Colour", F) + "</select></td></tr>";
    }).join(""), w = (A, H, F, P, L) => '<div class="themeChoice" role="group" aria-label="' + F + '">' + P.map(([J, rt]) => '<button class="wxLayoutBtn" type="button" aria-pressed="' + (J === L) + '" data-light-pick="' + A + "|" + I(H) + '" data-v="' + J + '">' + rt + "</button>").join("") + "</div>", S = Object.keys(k).filter((A) => A.startsWith("light.")).sort((A, H) => !Ce.get(A) - !Ce.get(H) || (Ce.get(A) || "").localeCompare(Ce.get(H) || "") || yt(A).localeCompare(yt(H))).map((A) => {
      const H = p.has(A), F = I(yt(A)), P = [Ce.get(A), Ae(A)].filter(Boolean).map(I).join(" · ");
      return '<div class="toggleList"><div class="toggleRow"><div><strong>' + F + '</strong><div class="status">' + P + "</div></div></div>" + ot("Favourite", "", '<button class="switch' + (H ? " on" : "") + '" type="button" role="switch" aria-checked="' + H + '" data-light-fav="' + I(A) + '" aria-label="' + F + ' is a favourite"></button>') + ot("Tile", "", w("lightStyles", A, F + " tile", [["", "Default"], ["tile", "HomeCore tile"], ["dac", "Dual Axis Controller"]], oe.lightStyles[A] || "")) + (V(A) ? ot("Pad", "", w("lightPads", A, F + " pad", [["", "Default"], ["temperature", "Temperature"], ["colour", "Colour"]], oe.lightPads[A] || "")) : "") + "</div>";
    }).join("");
    a.dataset.html !== d && (a.innerHTML = d, a.dataset.html = d), o.dataset.html !== S && (o.innerHTML = S, o.dataset.html = S), c != null && c.dataset.lightFav && ((C = (o.contains(c) ? o : a).querySelector('[data-light-fav="' + CSS.escape(c.dataset.lightFav) + '"]')) == null || C.focus({ preventScroll: !0 })), $();
  }
  function $() {
    var e, a, o;
    const t = l("housePane");
    if (t)
      for (const s of t.querySelectorAll(".themeChoice")) {
        const c = [...s.querySelectorAll("button")];
        let p = (e = s.nextElementSibling) != null && e.classList.contains("tfChoiceList") ? s.nextElementSibling : null;
        if (!p) {
          p = document.createElement("select"), p.className = "settingsSelect tfChoiceList", p.setAttribute("aria-label", s.getAttribute("aria-label") || ((o = (a = s.closest(".toggleRow")) == null ? void 0 : a.querySelector("strong")) == null ? void 0 : o.textContent) || ""), p.addEventListener("change", () => {
            var M;
            return (M = c[Number(p.value)]) == null ? void 0 : M.click();
          }), s.after(p);
          const S = () => {
            p.innerHTML = c.map((C, A) => '<option value="' + A + '"' + (C.disabled ? " disabled" : "") + ">" + I(C.textContent) + "</option>").join("");
            const M = c.findIndex((C) => C.getAttribute("aria-pressed") === "true" || C.classList.contains("active"));
            M >= 0 && (p.value = String(M));
          };
          new MutationObserver(S).observe(s, { subtree: !0, attributes: !0, attributeFilter: ["aria-pressed", "class", "disabled"] }), S();
        }
        const f = (S) => {
          s.hidden !== !S && (s.hidden = !S), p.hidden !== S && (p.hidden = S);
        };
        if (c.length > 3) {
          f(!1);
          continue;
        }
        if (!s.getClientRects().length && !p.getClientRects().length) {
          p.dataset.fit || f(!0);
          continue;
        }
        const d = s.hidden;
        s.hidden = !1;
        const w = c.every((S) => S.scrollWidth <= S.clientWidth + 1);
        s.hidden = d, f(w), p.dataset.fit = "1";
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
      const p = c.getBoundingClientRect();
      return p.height > 0 && p.top >= 0 && p.bottom <= o + 0.5;
    }).length;
    Wt.hidden = !t.classList.contains("active"), Wt.innerHTML = "<b>" + s + "</b><small>of " + a.length + " readings on screen</small>";
  }
  const ct = () => {
    T && requestAnimationFrame(it);
  };
  function xt() {
    var t;
    u.classList.toggle("showDensity", T), (t = l("densityToggle")) == null || t.classList.toggle("on", T), Wt.hidden = !T, clearInterval(Z), T && (Z = setInterval(it, 1e3), it());
  }
  window.addEventListener("scroll", ct, { capture: !0, passive: !0 }), window.addEventListener("resize", ct, { passive: !0 });
  const N = r.querySelector("#homeView .grid"), st = document.createElement("style");
  r.appendChild(st);
  const ht = new ResizeObserver(() => Yt()), Mt = /* @__PURE__ */ new Set(), Ct = (t) => {
    const e = t.getBoundingClientRect().height;
    return Math.abs(e - t.offsetHeight) < 1 ? e : t.offsetHeight;
  };
  function Yt() {
    const t = u.classList.contains("tfAreaOpen") && !u.classList.contains("tfWeatherOpen");
    if (N.classList.toggle("tfStack", t), Mt.forEach((d) => {
      (!t || !d.isConnected) && (ht.unobserve(d), Mt.delete(d));
    }), !t) {
      st.textContent = "";
      return;
    }
    const e = getComputedStyle(N), a = parseFloat(e.columnGap) || 0, o = e.gridTemplateColumns.split(" ").length, s = [...N.children].filter((d) => d.dataset.k && d.offsetParent);
    st.disabled = !0;
    const c = s.map((d) => {
      const w = getComputedStyle(d), S = /span (\d+)/.exec(w.gridColumnStart + " " + w.gridColumnEnd);
      return Math.min(o, S ? +S[1] : w.gridColumnEnd === "-1" ? o : 1);
    });
    st.disabled = !1;
    let p = 0;
    const f = s.map((d, w) => {
      Mt.has(d) || (Mt.add(d), ht.observe(d));
      const S = c[w];
      p + S > o && (p = 0);
      const M = p + 1;
      return p = (p + S) % o, '#homeView .grid.tfStack>[data-k="' + CSS.escape(d.dataset.k) + '"]{grid-column:' + M + " / span " + S + ";grid-row-end:span " + Math.max(1, Math.ceil(Ct(d) + a)) + "}";
    }).join(`
`);
    st.textContent !== f && (st.textContent = f);
  }
  new MutationObserver(Yt).observe(N, { childList: !0 }), new MutationObserver(Yt).observe(u, { attributes: !0, attributeFilter: ["class"] });
  let ae = null, _e = null, ut = null;
  const qr = /* @__PURE__ */ new Map(), Vr = /* @__PURE__ */ new Map(), $a = /* @__PURE__ */ new Map(), ba = /* @__PURE__ */ new Set(), Ua = /* @__PURE__ */ new Map(), Vt = (t) => Ua.set(t, (Ua.get(t) || 0) + 1), Me = () => [.../* @__PURE__ */ new Set([...$a.keys(), ...ba])];
  let To = !1, po = 0;
  const es = 6;
  let Ln = null;
  const qo = /* @__PURE__ */ new Map(), Ya = /* @__PURE__ */ new Map(), as = /* @__PURE__ */ new Map();
  let wt = { favourites: null }, jr = {}, hi = {}, os = [], Tn = null;
  const zr = (() => {
    try {
      return JSON.parse(Ge.get(du)) || {};
    } catch {
      return {};
    }
  })();
  let Ce = /* @__PURE__ */ new Map(), Dn = 0;
  function Sa() {
    clearTimeout(Dn), Dn = setTimeout(() => Promise.resolve(U({ type: "frontend/set_user_data", key: Jc, value: wt })).catch(() => {
    }), 400);
  }
  const oe = (() => {
    let t = {};
    try {
      t = JSON.parse(Ge.get(pu)) || {};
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
  })(), Vo = () => Ge.set(pu, JSON.stringify(oe)), ui = () => {
    u.dataset.more = oe.more, u.dataset.names = oe.names, pc();
  };
  m && j && !l("moreInfoChoice") && (l("densityToggle").closest(".toggleRow").insertAdjacentHTML(
    "afterend",
    '<div class="toggleRow"><div><strong>More info</strong><div class="status">How a device opens on the house page.</div></div><div class="themeChoice" id="moreInfoChoice" role="group" aria-label="More info">' + yb.map(([t, e]) => '<button class="wxLayoutBtn" type="button" aria-pressed="' + (oe.more === t) + '" data-more-style="' + t + '">' + e + "</button>").join("") + "</div></div>"
  ), l("moreInfoChoice").addEventListener("click", (t) => {
    const e = t.target.closest("[data-more-style]");
    e && (oe.more = e.dataset.moreStyle, Vo(), ui(), l("moreInfoChoice").querySelectorAll("[data-more-style]").forEach((a) => a.setAttribute("aria-pressed", String(a === e))));
  }), l("moreInfoChoice").closest(".toggleRow").insertAdjacentHTML(
    "afterend",
    '<div class="toggleRow"><div><strong>Long names</strong><div class="status">How a name or state too long for its space shows.</div></div><div class="themeChoice" id="namesChoice" role="group" aria-label="Long names">' + xb.map(([t, e]) => '<button class="wxLayoutBtn" type="button" aria-pressed="' + (oe.names === t) + '" data-names-style="' + t + '">' + e + "</button>").join("") + "</div></div>"
  ), l("namesChoice").addEventListener("click", (t) => {
    const e = t.target.closest("[data-names-style]");
    e && (oe.names = e.dataset.namesStyle, oe.namesPicked = !0, Vo(), ui(), l("namesChoice").querySelectorAll("[data-names-style]").forEach((a) => a.setAttribute("aria-pressed", String(a === e))));
  }), l("namesChoice").closest(".toggleRow").insertAdjacentHTML(
    "afterend",
    '<div class="toggleRow"><div><strong>Next hours</strong><div class="status">The hours each day shows on the Weather page.</div></div><div class="themeChoice" id="hoursChoice" role="group" aria-label="Next hours">' + Mb.map(([t, e]) => '<button class="wxLayoutBtn" type="button" aria-pressed="' + (oe.hoursWindow === t) + '" data-hours-window="' + t + '">' + e + "</button>").join("") + "</div></div>"
  ), l("hoursChoice").addEventListener("click", (t) => {
    const e = t.target.closest("[data-hours-window]");
    e && (oe.hoursWindow = e.dataset.hoursWindow, Vo(), Ie == null || Ie.refresh(), l("hoursChoice").querySelectorAll("[data-hours-window]").forEach((a) => a.setAttribute("aria-pressed", String(a === e))));
  }), l("hoursChoice").closest(".toggleRow").insertAdjacentHTML(
    "afterend",
    '<div class="toggleRow"><div><strong>Weather art</strong><div class="status">How the weather and the sky are drawn.</div></div><div class="themeChoice" id="wxStyleChoice" role="group" aria-label="Weather art">' + kb.map(([t, e]) => '<button class="wxLayoutBtn" type="button" aria-pressed="' + (oe.wxStyle === t) + '" data-wx-style="' + t + '">' + e + "</button>").join("") + "</div></div>"
  ), l("wxStyleChoice").addEventListener("click", (t) => {
    const e = t.target.closest("[data-wx-style]");
    e && (oe.wxStyle = e.dataset.wxStyle, Vo(), Ie == null || Ie.setStyle(oe.wxStyle), Fe == null || Fe.forEach((a) => a.setStyle(oe.wxStyle)), l("wxStyleChoice").querySelectorAll("[data-wx-style]").forEach((a) => a.setAttribute("aria-pressed", String(a === e))));
  })), Dt();
  let Gt = { rooms: [], vacuums: [], homeVacuums: [], grid: null, security: { alarms: [], locks: [], openings: [] } };
  const Oa = /* @__PURE__ */ new Map();
  let fi = "";
  const rs = m ? O0({ onChange: () => Ee() }) : null;
  m && u.classList.add("house");
  const Na = Object.assign(document.createElement("div"), { className: "tfBento" });
  let Ie = null, ns = null, Gr = !1;
  function is(t) {
    const e = Ti();
    if (u.classList.toggle("houseBento", !!e), Ie && (ns !== e || t == null) && (Ie.destroy(), Ie = null), !e || t == null) {
      Na.remove();
      return;
    }
    Na.isConnected || N.append(Na), Na.style.order = t, !Ie && !Gr && (Ie = Ih(Na, { getHass: i, entityId: e, style: oe.wxStyle, hoursWindow: () => oe.hoursWindow, radarSource: gi }), ns = e);
  }
  const En = [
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
  ], jo = En.map(([t]) => t), wr = ["aq", "pollen", "radar", "hourly", "sun", "moon", "uv", "humidity", "pressure", "wind", "visibility"], pl = { hourly: 2 }, Do = Object.fromEntries(En.map(([t]) => [t, Object.assign(document.createElement("div"), { className: "tfDashBento tfDash-" + t })]));
  let Fe = null, mi = null;
  function ss(t) {
    const e = Ti();
    Fe && mi !== e && (Fe.forEach((a) => a.destroy()), Fe = null), Object.values(Do).forEach((a) => e ? !a.isConnected && N.append(a) : a.remove()), e && !Fe && !Gr && (Fe = /* @__PURE__ */ new Map(), mi = e), ls();
  }
  const gi = () => {
    var t;
    return ((t = le().opts.radar) == null ? void 0 : t.source) || "rainviewer";
  }, hl = () => [["rainviewer", "RainViewer"], ...Object.values(k).filter((t) => t.entity_id.startsWith("camera.")).sort((t, e) => yt(t.entity_id).localeCompare(yt(e.entity_id))).map((t) => ["camera:" + t.entity_id, yt(t.entity_id)])];
  function ls() {
    if (!Fe || Gr) return;
    const t = new Set(le().hidden);
    En.forEach(([e, a]) => {
      Fe.has(e) || t.has(e) && !(ie != null && ie.fromTray && ie.key === e) || Fe.set(e, Ih(Do[e], { getHass: i, entityId: mi, style: oe.wxStyle, cards: a, onOpen: e === "wx" ? () => ic("weather") : void 0, radarSource: gi }));
    });
  }
  const $t = (t) => {
    var e;
    return ((e = k[t]) == null ? void 0 : e.attributes) || {};
  }, yt = (t) => $t(t).friendly_name || t, ke = (t, e) => So(t) || (Number($t(t).supported_features) & e) === e, jt = (t) => {
    const e = String(t ?? "").replace(/_/g, " ");
    return e.charAt(0).toUpperCase() + e.slice(1);
  }, $e = (t, e = 1) => Number(t).toLocaleString(void 0, { minimumFractionDigits: e, maximumFractionDigits: e }), ho = (t) => (t == null ? void 0 : t.state) === "on" ? t.attributes.brightness != null ? Math.max(1, Math.round(t.attributes.brightness / 2.55)) : 100 : 0, $r = (t) => $t(t).supported_color_modes || [], ul = (t, e) => [5, 3, 1].map((a) => {
    const o = (a + t / 60) % 6;
    return 255 * (1 - e / 100 * Math.max(0, Math.min(o, 4 - o, 1)));
  }), uo = (t) => (t /= 255, t <= 0.03928 ? t / 12.92 : Math.pow((t + 0.055) / 1.055, 2.4)), Bn = (t) => 0.2126 * uo(t[0]) + 0.7152 * uo(t[1]) + 0.0722 * uo(t[2]), cs = (t, e) => {
    const a = Bn(t), o = Bn(e);
    return (Math.max(a, o) + 0.05) / (Math.min(a, o) + 0.05);
  }, yr = 0.55, _a = ["hs", "xy", "rgb", "rgbw", "rgbww"], bi = (t) => {
    const e = $t(t), a = _a.includes(e.color_mode);
    return (a && e.rgb_color ? e.rgb_color : a && e.hs_color ? ul(...e.hs_color) : [255, 170, 0]).map((o) => Math.round(Math.max(0, Math.min(255, o))));
  }, fl = { heat: [255, 111, 34], cool: [33, 150, 243], heat_cool: [255, 193, 7], auto: [76, 175, 80], dry: [255, 152, 0], fan_only: [0, 188, 212] };
  function zo(t) {
    var o;
    const e = t.split(".")[0], a = (o = k[t]) == null ? void 0 : o.state;
    return !a || a === "unavailable" || a === "unknown" ? null : e === "light" ? a === "on" ? bi(t) : null : e === "climate" ? fl[a] || null : e === "cover" ? a !== "closed" ? [146, 107, 199] : null : e === "lock" ? a !== "locked" ? [244, 67, 54] : null : e === "media_player" ? ["playing", "paused", "on", "buffering"].includes(a) ? [3, 169, 244] : null : e === "humidifier" || e === "valve" ? ["on", "open", "opening", "closing"].includes(a) ? [33, 150, 243] : null : e === "vacuum" ? ["cleaning", "returning"].includes(a) ? [0, 150, 136] : null : e === "alarm_control_panel" ? a !== "disarmed" && a !== "triggered" ? [76, 175, 80] : null : e === "fan" ? a === "on" ? [0, 188, 212] : null : (e === "switch" || e === "input_boolean") && a === "on" ? [255, 193, 7] : null;
  }
  function xr(t, e, a = !1) {
    const [o, s, c] = t.map((H) => H / 255), p = Math.max(o, s, c), f = Math.min(o, s, c), d = p - f, w = d ? (p === o ? (s - c) / d + (s < c ? 6 : 0) : p === s ? (c - o) / d + 2 : (o - s) / d + 4) * 60 : 0, S = (p + f) / 2, M = d ? d / (1 - Math.abs(2 * S - 1)) : 0, C = d < 0.1 ? Math.min(M, 0.25) : 1, A = (H) => {
      const F = (L) => (L + w / 30) % 12, P = C * Math.min(H, 1 - H);
      return [0, 8, 4].map((L) => Math.round(255 * (H - P * Math.max(-1, Math.min(F(L) - 3, 9 - F(L), 1)))));
    };
    for (let H = 0.5; a ? H < 0.96 : H > 0.04; H += a ? 0.01 : -0.01) {
      const F = A(H);
      if (cs(F, e) >= 3) return "rgb(" + F.join(",") + ")";
    }
    return a ? "#ffffff" : "#26221e";
  }
  const Ur = (t) => {
    const e = [1, 3, 5].map((a) => parseInt(t.slice(a, a + 2), 16));
    return Math.max(...e) - Math.min(...e) < 26 ? "" : ";--sum-d:" + xr(e, [58, 58, 58], !0) + ";--sum-l:" + xr(e, [230, 230, 230]);
  }, ds = { d: ["#ffb894", "#d2b4ff", "#9dcbff"], l: ["#f0946a", "#b48ae6", "#6fa8e8"] }, ml = () => [0, 1, 2].map((t) => "--g" + t + "-d:" + ds.d[t] + ";--g" + t + "-l:" + ds.l[t]).join(";"), gl = '<svg class="tfGradDefs" aria-hidden="true" focusable="false"><defs><linearGradient id="hcClimateGrad" x1="0" y1="0" x2="0" y2="1">' + [0.15, 0.5, 0.85].map((t, e) => '<stop offset="' + t + '" style="stop-color:var(--g' + e + ')"/>').join("") + "</linearGradient></defs></svg>", fo = (t) => {
    const e = t.map((a) => Math.round(a + (255 - a) * yr));
    return "--light-soft:rgb(" + e.join(",") + ");--light-ink:" + xr(t, e);
  }, ps = (t) => fo(bi(t)), Mr = (t) => {
    const e = zo(t);
    return e ? ' data-light style="' + fo(e) + '"' : "";
  }, Go = (t) => {
    const e = $r(t);
    return e.length ? e.some((a) => a !== "onoff") : $t(t).brightness != null;
  }, Eo = (t) => [$t(t).min_color_temp_kelvin || 2e3, $t(t).max_color_temp_kelvin || 6500], Ca = (t) => new Date(t).toLocaleTimeString(void 0, { hour: "2-digit", minute: "2-digit" });
  function vi(t) {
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
  const Aa = (t) => {
    var e;
    return $t(t).current_position ?? (((e = k[t]) == null ? void 0 : e.state) === "closed" ? 0 : 100);
  }, Yr = (t) => {
    var e;
    return Bt("pos", t, ((e = qo.get(t)) == null ? void 0 : e.pos) ?? Aa(t));
  }, Zr = (t) => {
    var e;
    return Bt("tilt", t, ((e = qo.get(t)) == null ? void 0 : e.tilt) ?? $t(t).current_tilt_position);
  };
  function Ae(t) {
    var p;
    const e = k[t];
    if (!e) return "Not found";
    if (e.state === "unavailable") return "Unavailable";
    const a = e.attributes, o = t.split(".")[0];
    if (o === "light") {
      if (e.state !== "on") return "Off";
      const f = a.color_temp_kelvin;
      return (Go(t) ? ho(e) + "%" : "On") + (a.color_mode === "color_temp" && f ? " · " + Number(f).toLocaleString() + "k" : _a.includes(a.color_mode) ? " · Colour" : "");
    }
    if (o === "climate") return (e.state === "off" ? "Off" : jt(a.hvac_action || e.state)) + " · " + $e(a.current_temperature) + " °C now";
    if (o === "cover") {
      const f = Aa(t), d = a.current_tilt_position;
      return e.state === "opening" || e.state === "closing" ? jt(e.state) + " - " + f + "%" : (f <= 0 ? "Closed" : f >= 100 ? "Open" : "Partially open") + (d > 0 && d < 100 ? " · tilted" : "");
    }
    if (o === "humidifier") return e.state !== "on" ? "Off" : jt(a.action || "on") + " · " + a.current_humidity + "% now";
    if (o === "vacuum") return jt(e.state) + (e.state === "cleaning" && ((p = a.rooms) != null && p.length) ? " · " + a.rooms.join(", ") : "") + (a.battery_level != null ? " · " + a.battery_level + "%" : "");
    if (o === "media_player") return e.state === "playing" || e.state === "paused" ? (e.state === "paused" ? "Paused · " : "") + (a.media_title || "Playing") : jt(e.state);
    if (o === "alarm_control_panel") return gu[e.state] || jt(e.state);
    if (o === "lock" || o === "valve") return jt(e.state);
    if (o === "switch") return e.state === "on" ? "On" : "Off";
    if (o === "plant") return e.state === "ok" ? "Healthy" : jt(a.problem);
    if (o === "binary_sensor")
      return a.device_class === "battery" ? e.state === "on" ? "Low" : "Normal" : a.device_class === "problem" ? e.state === "on" ? "Problem" : "OK" : a.device_class === "moisture" ? e.state === "on" ? "Wet" : "Dry" : tl.includes(a.device_class) ? e.state === "on" ? "Open" : "Closed" : e.state === "on" ? "Detected" : "Clear";
    if (a.rang) return "Rang at " + Ca(a.rang);
    const s = i();
    if (s != null && s.formatEntityState && !So(t))
      try {
        return s.formatEntityState(e);
      } catch {
      }
    const c = Number(e.state);
    if (e.state !== "" && Number.isFinite(c)) {
      const f = Math.abs(c) >= 100 ? 0 : Math.abs(c) >= 10 ? 1 : 2, d = a.unit_of_measurement ? a.unit_of_measurement === "%" ? "%" : " " + a.unit_of_measurement : "";
      return c.toLocaleString(void 0, { maximumFractionDigits: f }) + d + (a.plant_low ? " · Low" : a.plant_high ? " · High" : "");
    }
    return jt(e.state);
  }
  const Pn = (t) => t >= 1e3 ? $e(t / 1e3, 2) + " kW" : Math.round(t).toLocaleString() + " W", wi = Object.fromEntries(F0.map((t) => [t.id, t])), hs = {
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
  }, kr = (t) => {
    var o;
    const e = t.entity_id.split(".")[0], a = (o = t.attributes) == null ? void 0 : o.device_class;
    return e === "light" ? "light" : e === "switch" ? "plug" : e === "climate" ? "thermostat" : e === "fan" ? "fan" : e === "cover" ? ["door", "garage", "gate"].includes(a) ? "door" : a === "window" ? "window" : "blinds" : e === "lock" ? "lock" : e === "camera" ? "camera" : e === "media_player" ? a === "tv" ? "tv" : "speaker" : e === "vacuum" ? "vacuum" : e === "alarm_control_panel" ? "alarm" : e === "person" ? "person" : e === "sun" ? "sun" : e === "binary_sensor" ? { door: "door", garage_door: "door", opening: "door", window: "window", motion: "motion", occupancy: "motion", presence: "motion", moisture: "humidity" }[a] || null : e === "sensor" && { temperature: "temperature", humidity: "humidity", moisture: "humidity", power: "energy", energy: "energy", illuminance: "sun" }[a] || null;
  }, us = (t, e) => {
    var a, o, s, c;
    return e ? hs[e] || null : !t || (a = t.attributes) != null && a.icon || (c = (s = (o = i()) == null ? void 0 : o.entities) == null ? void 0 : s[t.entity_id]) != null && c.icon ? null : kr(t);
  };
  let fs = 0;
  function Za(t) {
    var a, o;
    const e = i();
    t.querySelectorAll("[data-icon-for]").forEach((s) => {
      var d;
      const c = k[s.dataset.iconFor], p = s.dataset.iconName || "", f = us(c, p);
      if (f) {
        (s.dataset.hc !== f || !s.querySelector(":scope>svg.hcGlyph")) && (s.innerHTML = q0(wi[f], 24, "hcg" + ++fs).replace("<svg ", '<svg class="hcGlyph" '), s.dataset.hc = f);
        return;
      }
      if (s.dataset.hc && (delete s.dataset.hc, s.textContent = ""), customElements.get("ha-state-icon") && c && !p) {
        let w = s.firstElementChild;
        (!w || w.localName !== "ha-state-icon") && (s.textContent = "", w = document.createElement("ha-state-icon"), s.appendChild(w)), w.hass = e, w.stateObj = c;
      } else if (customElements.get("ha-icon")) {
        let w = s.firstElementChild;
        (!w || w.localName !== "ha-icon") && (s.textContent = "", w = document.createElement("ha-icon"), s.appendChild(w)), w.icon = p || ((d = c == null ? void 0 : c.attributes) == null ? void 0 : d.icon) || "mdi:circle-medium";
      } else s.textContent || (s.textContent = (s.dataset.letter || yt(s.dataset.iconFor) || "?").trim().charAt(0).toUpperCase());
    }), (a = t.querySelectorAll) == null || a.call(t, ".tfIcon").forEach(Kr), (o = t.classList) != null && o.contains("tfIcon") && Kr(t), oa();
  }
  const $o = /* @__PURE__ */ new Map();
  function Kr(t) {
    var c, p, f;
    const e = (((c = t.closest("[data-k]")) == null ? void 0 : c.dataset.k) || "") + "|" + (t.dataset.iconFor || ((p = t.querySelector("[data-icon-for]")) == null ? void 0 : p.dataset.iconFor) || t.getAttribute("aria-label") || ""), a = getComputedStyle(t), o = { backgroundColor: a.backgroundColor, color: a.color }, s = $o.get(e);
    $o.set(e, o), !(!s || s.backgroundColor === o.backgroundColor && s.color === o.color || (f = window.matchMedia) != null && f.call(window, "(prefers-reduced-motion: reduce)").matches) && t.animate([s, o], { duration: Ve.warp.cdur, delay: Ve.warp.cdelay, easing: je[Ve.warp.ease], fill: "backwards" });
  }
  const Uo = "[data-icon-for]>:is(ha-state-icon,ha-icon,svg.hcGlyph),.tfIcon>svg", yi = (t) => {
    const e = [t];
    for (; e.length; ) {
      const a = e.shift();
      if (a.localName === "svg") return a;
      a.shadowRoot && e.push(...a.shadowRoot.children), e.push(...a.children);
    }
    return null;
  };
  function xi(t) {
    var A, H, F, P, L, J, rt;
    const e = t.localName === "svg" ? t : yi(t), a = e ? [...e.querySelectorAll("path,rect,circle,ellipse,polygon,polyline,line")].filter((Q) => !Q.closest("defs,mask")) : [];
    if (!a.length) return !e;
    const o = (A = t.closest(".tfIcon")) == null ? void 0 : A.offsetWidth;
    if (o === void 0) return !0;
    if (!o) return !1;
    const s = o + "|" + a.map((Q) => Q.getAttribute("d") || Q.localName).join("|");
    if (t.dataset.fitted === s) return !0;
    let c = 1 / 0, p = 1 / 0, f = -1 / 0, d = -1 / 0;
    for (const Q of a) {
      const R = Q.getBBox(), gt = getComputedStyle(Q), Lt = gt.stroke !== "none" ? (parseFloat(gt.strokeWidth) || 0) / 2 : 0;
      if (!R.width && !R.height) continue;
      const Ht = (L = (P = (F = (H = Q.transform) == null ? void 0 : H.baseVal) == null ? void 0 : F.consolidate) == null ? void 0 : P.call(F)) == null ? void 0 : L.matrix, pt = Ht ? (() => {
        const _t = [[R.x, R.y], [R.x + R.width, R.y], [R.x, R.y + R.height], [R.x + R.width, R.y + R.height]].map(([ue, we]) => [Ht.a * ue + Ht.c * we + Ht.e, Ht.b * ue + Ht.d * we + Ht.f]), zt = _t.map((ue) => ue[0]), Xt = _t.map((ue) => ue[1]);
        return { x: Math.min(...zt), y: Math.min(...Xt), width: Math.max(...zt) - Math.min(...zt), height: Math.max(...Xt) - Math.min(...Xt) };
      })() : R;
      c = Math.min(c, pt.x - Lt), p = Math.min(p, pt.y - Lt), f = Math.max(f, pt.x + pt.width + Lt), d = Math.max(d, pt.y + pt.height + Lt);
    }
    if (!(f > c)) return !1;
    const w = (rt = (J = e.viewBox) == null ? void 0 : J.baseVal) != null && rt.width ? e.viewBox.baseVal : { x: 0, y: 0, width: 24, height: 24 }, S = o > 40 ? o * (26 / 40) : o - 14, M = S * w.width / Math.max(f - c, d - p), C = M / w.width;
    return t.localName === "svg" ? (t.style.width = M + "px", t.style.height = M + "px") : t.style.setProperty("--mdc-icon-size", M + "px"), e.style.translate = ((w.x + w.width / 2 - (c + f) / 2) * C).toFixed(2) + "px " + ((w.y + w.height / 2 - (p + d) / 2) * C).toFixed(2) + "px", t.dataset.fitted = s, !0;
  }
  let Rn = 0;
  function ms(t = 0) {
    clearTimeout(Rn), [...r.querySelectorAll(Uo)].filter((a) => !xi(a)).length && t < 5 && (Rn = setTimeout(() => ms(t + 1), 300));
  }
  function oa() {
    clearTimeout(Rn), Rn = setTimeout(() => ms(), 60);
  }
  const Xr = (t) => {
    var e, a, o;
    return t.startsWith("light.") && k[t] && !$t(t).icon && !((o = (a = (e = i()) == null ? void 0 : e.entities) == null ? void 0 : a[t]) != null && o.icon) ? "mdi:lightbulb" : "";
  }, Se = (t, e, a) => (e = e || Xr(t), ' data-icon-for="' + I(t) + '"' + (e ? ' data-icon-name="' + I(e) + '"' : "") + (a ? ' data-letter="' + I(a) + '"' : "")), Ka = (t) => t.endsWith("_solar_power") ? "mdi:solar-power-variant" : $t(t).rang ? "mdi:doorbell" : "", Rt = (t, e, a, o) => I([t, e, a, o ? JSON.stringify(o) : ""].join("|")), Jr = (t) => I(JSON.stringify(t));
  function Hn(t) {
    const e = I(yt(t) + ", " + Ae(t));
    return '<div class="activityRow tap" role="button" tabindex="0" data-more="' + I(t) + '" aria-label="' + e + '. More info"><div class="tfIcon" aria-hidden="true"' + Se(t, Ka(t)) + '></div><div><div class="activityRowName">' + I(yt(t)) + '</div><div class="activityRowMeta">' + I(Ae(t)) + "</div></div></div>";
  }
  const Qr = (t, e, a) => '<div class="activityRow" aria-label="' + I(t + ", " + e) + '"><div class="tfIcon" aria-hidden="true"' + Se("", a, t) + '></div><div><div class="activityRowName">' + I(t) + '</div><div class="activityRowMeta">' + I(e) + "</div></div></div>";
  function Sr(t, e, a, o, s = "", c = null, p = "") {
    return '<section class="card tfCard' + (p ? " " + p : "") + '" data-tf data-k="' + I(t) + '" style="order:' + e + '" aria-label="' + I(a) + '"><div class="activityHeader">' + (c ? '<button class="activityTitle tfTitleBtn" type="button" data-more="' + I(c) + '" aria-label="' + I(a + (k[c] ? ", " + Ae(c) : "") + ". More info") + '">' + I(a) + "</button>" : '<div class="activityTitle">' + I(a) + "</div>") + '</div><div class="activityRows">' + o.join("") + "</div>" + s + "</section>";
  }
  function Mi(t, e) {
    const a = "readings:" + t.id, o = t.readings.map((s) => Hn(s));
    return t.power != null && o.push(Qr("Power now", Pn(t.power), "mdi:flash")), Sr(a, e, "Readings", o);
  }
  function On(t, e) {
    var f;
    const a = "energy:" + t.id, [o, s] = [t.solar.find((d) => d.endsWith("_power")), t.solar.find((d) => d.endsWith("_today"))], c = [o, s].filter(Boolean).map((d) => Hn(d)), p = Number(((f = k[o]) == null ? void 0 : f.state) || 0) * 1e3;
    return Gt.grid && (c.push(Hn(Gt.grid)), c.push(Qr("House use", Pn(p + Number(k[Gt.grid].state)), "mdi:home-lightning-bolt"))), Sr(a, e, "Energy", c, '<div class="tfCardGraph"><svg class="tfGraph" data-solar role="img" aria-label="Solar, last 24 hours"></svg></div>');
  }
  const Nn = (t, e) => Sr("plant:" + t.id, e, yt(t.id), t.readings.map((a) => Hn(a)), "", t.id);
  function Xa(t, e, a, o, s, c, p = null) {
    const f = a == null ? null : Math.max(0, Math.min(1, a)), d = f == null ? 0 : Math.round(f * 100);
    return '<div class="tfBar ' + t + '" role="slider" tabindex="0" aria-label="' + I(o) + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + d + '"' + (s ? ' aria-valuetext="' + I(s) + '"' : "") + ' data-drag="' + I(t + "|" + e) + '">' + (p != null ? '<span class="was" aria-hidden="true" style="left:' + p + '%"></span>' : "") + (c ? f == null ? "" : '<b style="left:' + d + '%"></b>' : '<i style="width:' + d + '%"></i>') + "</div>";
  }
  const ki = "homecore-house-last-bright", Ja = (() => {
    try {
      return JSON.parse(Ge.get(ki)) || {};
    } catch {
      return {};
    }
  })();
  let Si = 0;
  const tn = (t, e) => {
    !e || Ja[t] === e || (Ja[t] = e, clearTimeout(Si), Si = setTimeout(() => Ge.set(ki, JSON.stringify(Ja)), 500));
  }, _i = "homecore-house-last-look", en = (() => {
    try {
      return JSON.parse(Ge.get(_i)) || {};
    } catch {
      return {};
    }
  })();
  let mo = 0;
  const Ia = (t, e, a) => {
    const o = en[t] || {}, s = { k: e ?? o.k, h: a ?? o.h };
    s.k === o.k && s.h === o.h || (en[t] = s, clearTimeout(mo), mo = setTimeout(() => Ge.set(_i, JSON.stringify(en)), 500));
  }, Bo = [[0, [255, 196, 114]], [0.2, [255, 210, 150]], [0.38, [255, 230, 196]], [0.53, [255, 246, 236]], [0.68, [238, 243, 255]], [0.83, [219, 231, 255]], [1, [201, 220, 255]]], In = [[78, 76], [85, 74], [80, 72], [60, 72], [50, 72], [50, 72], [55, 72], [65, 76], [70, 79], [60, 80], [58, 79], [70, 78], [78, 76]], an = (t) => {
    const e = (t % 2 + 2) % 2;
    return e <= 1 ? e : 2 - e;
  }, Yo = (t, e) => {
    if (t === "huev") {
      const w = (e % 1 + 1) % 1 * 12, S = Math.min(11, Math.floor(w)), M = w - S, [C, A] = In[S], [H, F] = In[S + 1];
      return "hsl(" + Math.round(w * 30) + " " + Math.round(C + (H - C) * M) + "% " + Math.round(A + (F - A) * M) + "%)";
    }
    const a = an(e), o = Math.max(1, Bo.findIndex(([w]) => w >= a)), [s, c] = Bo[o], [p, f] = Bo[o - 1], d = (a - p) / (s - p || 1);
    return "rgb(" + f.map((w, S) => Math.round(w + (c[S] - w) * d)).join(" ") + ")";
  }, _r = (t) => t === "huev" ? "linear-gradient(180deg," + In.map(([e, a], o) => "hsl(" + o * 30 + " " + e + "% " + a + "%) " + Math.round(o / 12 * 1e4) / 100 + "%").join(",") + ")" : "linear-gradient(180deg," + [...Bo.map(([e, a]) => [e / 2, a]), ...Bo.slice(0, -1).reverse().map(([e, a]) => [1 - e / 2, a])].map(([e, a]) => "rgb(" + a.join(" ") + ") " + Math.round(e * 1e4) / 100 + "%").join(",") + ")", La = (t, e, a, o) => '<div class="tfStep" role="group" aria-label="' + I(t) + '"><button type="button" data-act="' + a + '" aria-label="Lower ' + I(t.toLowerCase()) + '">' + tu.down + "</button><output>" + I(e) + '</output><button type="button" data-act="' + o + '" aria-label="Raise ' + I(t.toLowerCase()) + '">' + tu.up + "</button></div>", Fa = (t, e, a) => '<div class="' + t + '" role="group" aria-label="' + I(e) + '">' + a.filter(Boolean).map((o) => '<button type="button" data-act="' + o.act + '"' + (o.pressed != null ? ' aria-pressed="' + o.pressed + '"' : "") + (o.disabled ? " disabled" : "") + (o.aria ? ' aria-label="' + I(o.aria) + '"' : "") + ">" + (o.html || I(o.label)) + "</button>").join("") + "</div>", gs = (t, e) => "width:" + Math.round(Math.max(0, Math.min(1, (t - e * 25) / 25)) * 1e3) / 10 + "%;opacity:" + (0.6 + 0.4 * e / 3).toFixed(2), bs = (t) => "left:calc(4px + " + t / 100 + " * (100% - 8px))", Zo = (t, e) => '<div class="tfBlocks" role="slider" tabindex="0" aria-label="' + I(yt(t)) + ' position" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + Math.round(e) + '" aria-valuetext="' + Math.round(e) + '% open" data-blocks="' + I(t) + '">' + [0, 1, 2, 3].map((a) => '<span><i style="' + gs(e, a) + '"></i><b' + (e >= (a + 1) * 25 - 12 ? ' class="lit"' : "") + ">" + (a + 1) * 25 + "<small>%</small></b></span>").join("") + '<output class="tfTip" aria-hidden="true" style="' + bs(e) + '">' + Math.round(e) + "%</output></div>";
  function vs(t, e) {
    t.querySelectorAll(":scope>span").forEach((o, s) => {
      o.firstElementChild.setAttribute("style", gs(e, s)), o.lastElementChild.classList.toggle("lit", e >= (s + 1) * 25 - 12);
    });
    const a = t.querySelector(".tfTip");
    a.setAttribute("style", bs(e)), a.textContent = Math.round(e) + "%", t.setAttribute("aria-valuenow", String(Math.round(e))), t.setAttribute("aria-valuetext", Math.round(e) + "% open");
  }
  const ra = (t, e) => '<div class="tfTilt" role="slider" tabindex="0" aria-label="' + I(yt(t)) + ' tilt" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + Math.round(e) + '" aria-valuetext="' + Math.round(e) + '% open" data-drag="tilt|' + I(t) + '"><i style="width:calc((100% - 8px) * ' + e / 100 + ')"></i><span' + (e > 8 ? ' class="lit"' : "") + ">Shut</span><span" + (e > 92 ? ' class="lit"' : "") + ">Open</span></div>", ws = (t, e, a) => '<div class="tfSeg tfCoverBtns" role="group" aria-label="' + I(yt(t)) + '">' + [
    ke(t, nu) && ["open", "Open", "open_cover", e >= 100 && !a],
    ke(t, su) && ["stop", "Stop", "stop_cover", !1],
    ke(t, iu) && ["close", "Close", "close_cover", e <= 0 && !a]
  ].filter(Boolean).map(([o, s, c, p]) => '<button type="button" data-act="' + Rt("cover", c, t) + '" aria-label="' + s + '"' + (p ? " disabled" : "") + ">" + bb[o] + "</button>").join("") + "</div>", Fn = (t, e) => '<button class="tfIcon' + (e.art ? " art" : "") + '" type="button" data-act="' + e.button.act + '" aria-label="' + I(e.button.label) + '"' + (e.art ? ' style="background-image:url(&quot;' + I(e.art) + '&quot;)"' : Se(t, e.icon)) + "></button>", ys = (t) => '<button class="tfName" type="button" data-more="' + I(t) + '" aria-label="' + I(yt(t) + ", " + Ae(t) + ". More info") + '"><span class="activityRowName">' + I(yt(t)) + '</span><span class="activityRowMeta">' + I(Ae(t)) + "</span></button>";
  function Wn(t, e = !1, a = null) {
    const o = mt(t), s = t.startsWith("light.") && X(t) && !(a && Lr(t) < 3), c = a || (e && t.startsWith("light.") ? ["bright"] : null), p = s ? ['<div class="tfDacPad" data-dac="' + (e ? "more:" : a ? "dash:" : "tile:") + I(t) + '"></div>'] : o.sections.map((f, d) => f && (!c || c.includes((o.parts || [])[d])) ? f : "").filter(Boolean);
    return '<div class="tfAction' + (s ? " tfDac" : "") + (o.on ? " on" : "") + (!s && !p.length ? " tfHeadOnly" : "") + '" data-k="' + I(t) + '"' + (o.tone ? ' data-tone="' + o.tone + '"' : "") + Mr(t) + '><div class="tfActionHead">' + Fn(t, o) + ys(t) + "</div>" + p.join("") + "</div>";
  }
  const h = "dual-controller-v3", g = "https://cdn.jsdelivr.net/gh/mbb365/Dual-Axis-Controller-v4@v9.0.5/dist/dual-axis-controller-v4.js";
  let v = null;
  async function x() {
    if (v || customElements.get(h)) return;
    v = "loading";
    const t = await Promise.resolve().then(() => U({ type: "lovelace/resources" })).catch(() => null), e = Array.isArray(t) && t.some((o) => /dual-axis-controller/i.test(o.url || ""));
    if (await Promise.race([customElements.whenDefined(h), new Promise((o) => setTimeout(o, e ? 8e3 : 0))]), customElements.get(h)) return;
    const a = Object.assign(document.createElement("script"), { src: g });
    a.onerror = () => {
      v = "failed", dt();
    }, document.head.appendChild(a);
  }
  const B = /* @__PURE__ */ new Map(), V = (t) => (oe.lightStyles[t] || oe.lights) === "dac", Y = () => oe.lights === "dac" || Object.values(oe.lightStyles).includes("dac");
  function X(t) {
    return V(t) && !!customElements.get(h);
  }
  const G = (t) => oe.lightPads[t] || oe.dacPad, at = () => {
    const t = i();
    return t && {
      ...t,
      themes: { ...t.themes || {}, darkMode: !u.classList.contains("light") },
      callService: (e, a, o, ...s) => t.callService(e, ...$p(e, a, o), ...s)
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
        o = document.createElement(h), o.setConfig({ type: "custom:" + h, entity: s, pad: G(s), tap_action: { action: "none" } }), B.set(a, o);
      }
      o.hass = at(), o.parentNode !== e && e.replaceChildren(o), !o.offsetHeight && Nt.has(a) && (e.style.minHeight = Nt.get(a) + "px"), Ot.observe(o), kt(o);
    });
  }
  function Ut() {
    const t = at();
    B.forEach((e, a) => {
      e.isConnected ? e.hass = t : B.delete(a);
    });
  }
  customElements.whenDefined(h).then(() => {
    m && (N != null && N.querySelector("[data-tf]")) && Mp(oo);
  });
  const Bt = (t, e, a) => $a.has(t + "|" + e) ? $a.get(t + "|" + e) : a;
  function mt(t) {
    var c, p;
    const e = k[t], a = e.attributes, o = t.split(".")[0], s = (f, d) => ({ act: Rt(f, "toggle", t), label: d });
    if (o === "light") {
      const f = e.state === "on", d = $r(t), [w, S] = Eo(t), M = Bt("bright", t, ho(e));
      f && (tn(t, ho(e)), Ia(t, a.color_mode === "color_temp" ? a.color_temp_kelvin : null, _a.includes(a.color_mode) && a.hs_color ? a.hs_color[0] : null));
      const C = Bt("ct", t, f && a.color_mode === "color_temp" ? a.color_temp_kelvin : null), A = Bt("hue", t, f && _a.includes(a.color_mode) && a.hs_color ? a.hs_color[0] : null), H = f ? {} : en[t] || {}, F = (J) => Math.round(Math.max(0, Math.min(1, J)) * 100), P = H.k != null ? F((H.k - w) / Math.max(1, S - w)) : null, L = H.h != null ? F(H.h / 360) : null;
      return { on: f, button: s("light", "Turn " + yt(t) + (f ? " off" : " on")), parts: ["bright", "ct", "hue"], sections: [
        Go(t) && Xa("bright", t, M / 100, yt(t) + " brightness", M + "%", !1, f ? null : Ja[t] ?? null),
        d.includes("color_temp") && Xa("ct", t, C == null ? null : (C - w) / (S - w), yt(t) + " warm to cool", C == null ? "" : Math.round(C) + " kelvin", !0, C == null ? P : null),
        d.some((J) => _a.includes(J)) && Xa("hue", t, A == null ? null : A / 360, yt(t) + " colour", "", !0, A == null ? L : null)
      ] };
    }
    if (o === "climate") {
      const f = a.target_temp_step || 0.5, d = Number(a.temperature);
      return { on: e.state !== "off", tone: e.state === "cool" || a.hvac_action === "cooling" ? "cool" : "heat", button: s("climate", "Turn " + yt(t) + (e.state === "off" ? " on" : " off")), parts: ["step", "modes"], sections: [
        Number.isFinite(d) && La("Target temperature", $e(d) + " °C", Rt("climate", "set_temperature", t, { temperature: d - f }), Rt("climate", "set_temperature", t, { temperature: d + f })),
        Fa("tfSeg", "Mode", (a.hvac_modes || []).map((w) => ({ label: jt(w), act: Rt("climate", "set_hvac_mode", t, { hvac_mode: w }), pressed: e.state === w })))
      ] };
    }
    if (o === "cover") {
      const f = e.state === "opening" || e.state === "closing", d = e.state === "closed", w = Yr(t), S = Zr(t);
      return { on: !d, tone: "blue", icon: lu[$c(e)][d ? 1 : 0], button: s("cover", (d ? "Open " : "Close ") + yt(t)), parts: ["blocks", "tilt", "buttons"], sections: [
        ke(t, Xc) && Zo(t, w),
        S != null && ra(t, S),
        ws(t, w, f)
      ] };
    }
    if (o === "humidifier") {
      const f = Number(a.humidity);
      return { on: e.state === "on", tone: "blue", icon: "mdi:air-humidifier", button: s("humidifier", "Turn " + yt(t) + (e.state === "on" ? " off" : " on")), parts: ["step", "modes"], sections: [
        Number.isFinite(f) && La("Target humidity", f + "%", Rt("humidifier", "set_humidity", t, { humidity: f - 1 }), Rt("humidifier", "set_humidity", t, { humidity: f + 1 })),
        ((c = a.available_modes) == null ? void 0 : c.length) && Fa("tfSeg", "Mode", a.available_modes.map((d) => ({ label: jt(d), act: Rt("humidifier", "set_mode", t, { mode: d }), pressed: a.mode === d })))
      ] };
    }
    if (o === "media_player") {
      const f = e.state === "playing", d = e.state === "off" || e.state === "standby", w = Bt("vol", t, a.volume_level), S = d ? { act: Rt("media_player", ke(t, mb) ? "turn_on" : "toggle", t), label: "Turn " + yt(t) + " on" } : e.state === "playing" || e.state === "paused" ? { act: Rt("media_player", "media_play_pause", t), label: (f ? "Pause " : "Play ") + yt(t) } : { act: Rt("media_player", ke(t, gb) ? "turn_off" : "toggle", t), label: "Turn " + yt(t) + " off" };
      return { on: !d, tone: "blue", art: !d && a.entity_picture ? a.entity_picture : null, button: S, parts: ["playback", "volume"], sections: d ? [] : [
        (ke(t, au) || ke(t, ou) || ke(t, eu) || ke(t, ru)) && Fa("tfSeg", "Playback", [
          { html: Xs.prev, aria: "Previous", act: Rt("media_player", "media_previous_track", t), disabled: !ke(t, au) },
          { html: f ? Xs.pause : Xs.play, aria: f ? "Pause" : "Play", act: Rt("media_player", "media_play_pause", t), disabled: !(ke(t, eu) || ke(t, ru)) },
          { html: Xs.next, aria: "Next", act: Rt("media_player", "media_next_track", t), disabled: !ke(t, ou) }
        ]),
        ke(t, fb) && w != null && Xa("vol", t, w, yt(t) + " volume", Math.round(w * 100) + "%")
      ] };
    }
    if (o === "vacuum") {
      const f = e.state === "cleaning", d = a.rooms || [], w = (M) => d.includes(M) ? d.filter((C) => C !== M) : d.concat(M), S = Rt("vacuum", f ? "pause" : "start", t, So(t) ? { rooms: d } : null);
      return { on: f || e.state === "returning", tone: "blue", button: { act: S, label: (f ? "Pause " : "Start ") + yt(t) }, parts: ["controls", "rooms"], sections: [
        Fa("tfSeg", yt(t), [
          { label: f ? "Pause" : "Start", act: S },
          { label: "Dock", act: Rt("vacuum", "return_to_base", t), disabled: e.state === "docked" },
          { label: "Locate", act: Rt("vacuum", "locate", t) }
        ]),
        So(t) && Fa("tfChips", "Rooms to clean", Gt.rooms.filter((M) => M.id !== "balcony").map((M) => ({ label: M.name, act: Rt("vacuum", "set_rooms", t, { rooms: w(M.name) }), pressed: d.includes(M.name) })))
      ] };
    }
    if (o === "lock") {
      const f = e.state === "locked";
      return { on: !f, tone: "heat", button: { act: Rt("lock", f ? "unlock" : "lock", t), label: (f ? "Unlock " : "Lock ") + yt(t) }, parts: ["controls"], sections: [
        Fa("tfSeg", yt(t), [
          { label: "Lock", act: Rt("lock", "lock", t), pressed: f },
          { label: "Unlock", act: Rt("lock", "unlock", t), pressed: e.state === "unlocked" },
          ke(t, fu) && { label: "Open", act: Rt("lock", "open", t), pressed: e.state === "open" }
        ])
      ] };
    }
    if (o === "alarm_control_panel") {
      const f = e.state === "disarmed";
      return { on: !f, tone: e.state === "triggered" ? "alarm" : "blue", button: { act: Rt("alarm_control_panel", f ? "alarm_arm_away" : "alarm_disarm", t), label: f ? "Arm " + yt(t) + ", away" : "Disarm " + yt(t) }, parts: ["controls"], sections: [
        Fa("tfSeg", yt(t), mu.filter(([, , , d]) => !d || ke(t, d)).map(([d, w, S]) => ({ label: w, act: Rt("alarm_control_panel", S, t), pressed: e.state === d })))
      ] };
    }
    if (o === "valve") {
      const f = e.state === "open";
      return { on: f, tone: "blue", icon: "mdi:sprinkler-variant", button: s("valve", (f ? "Close " : "Open ") + yt(t)), parts: ["controls"], sections: [
        Fa("tfSeg", yt(t), [
          { label: "Open", act: Rt("valve", "open_valve", t), pressed: f },
          { label: "Close", act: Rt("valve", "close_valve", t), pressed: !f }
        ])
      ] };
    }
    if (o === "water_heater") {
      const f = Number(a.temperature), d = a.target_temp_step || 1, w = e.state !== "off";
      return { on: w, tone: "heat", icon: "mdi:water-boiler", button: { act: Rt("water_heater", w ? "turn_off" : "turn_on", t), label: "Turn " + yt(t) + (w ? " off" : " on") }, parts: ["step", "modes"], sections: [
        Number.isFinite(f) && La("Target temperature", f + " °C", Rt("water_heater", "set_temperature", t, { temperature: f - d }), Rt("water_heater", "set_temperature", t, { temperature: f + d })),
        ((p = a.operation_list) == null ? void 0 : p.length) && Fa("tfSeg", "Mode", a.operation_list.map((S) => ({ label: jt(S), act: Rt("water_heater", "set_operation_mode", t, { operation_mode: S }), pressed: (a.operation_mode || e.state) === S })))
      ] };
    }
    if (Yi.includes(o)) {
      const f = e.state === "on";
      return { on: f, button: s(o, "Turn " + yt(t) + (f ? " off" : " on")), parts: [], sections: [] };
    }
    return { on: !1, button: { act: "", label: yt(t) }, sections: [] };
  }
  const It = (t) => (Number.isInteger(Number(t)) ? String(Number(t)) : $e(t)) + "°", qt = 4, He = /^(light|cover|media_player|switch|climate|humidifier|fan|vacuum)\./, Pt = (t) => [.../* @__PURE__ */ new Set([...t.lights, ...t.actions, ...t.plugs])].filter((e) => He.test(e) && k[e]);
  function be(t) {
    const e = k[t], a = t.split(".")[0], o = !["off", "closed", "idle", "standby", "paused", "unavailable", "docked"].includes(e.state), s = a === "cover" ? ["cover", o ? "close_cover" : "open_cover", t] : a === "media_player" ? ["media_player", "media_play_pause", t] : [a, "toggle", t];
    return {
      key: "id:" + t,
      id: t,
      kind: "control",
      tone: a === "light" ? "light" : "blue",
      light: o ? a === "light" ? ps(t) : zo(t) ? fo(zo(t)) : "" : "",
      icon: _o(t),
      label: yt(t),
      value: Ae(t),
      short: Ae(t),
      on: o,
      acts: [s],
      aria: "Turn " + yt(t) + (o ? " off" : " on")
    };
  }
  function ve(t, e, a) {
    var f;
    const o = e.filter((d) => d.kind === "control"), s = ((f = wt.areaSlots) == null ? void 0 : f[t.id]) || [], c = s.slice(0, a).map((d) => !d || d === "none" ? null : d.startsWith("id:") ? k[d.slice(3)] ? be(d.slice(3)) : null : o.find((w) => w.key === d) || null), p = o.filter((d) => !c.some((w) => w && w.key === d.key));
    return [...Array(a)].map((d, w) => s[w] === "none" ? null : c[w] || p.shift()).filter(Boolean);
  }
  const Wa = { 1: [2, 4, 4, 8, 8], 2: [4, 2, 4, 4, 6], 4: [4, 4, 4, 8, 8] }, Po = (t) => t ? Wa[Cs(le().spans[t] ?? 1)][Lr(t) - 1] : qt;
  function on(t) {
    var P;
    const e = (L) => t.readings.find((J) => $t(J).device_class === L), a = e("temperature"), o = e("humidity"), s = (L) => {
      var J;
      return Number((J = k[L]) == null ? void 0 : J.state);
    }, c = (L) => t.actions.filter((J) => L.test(J)), p = t.lights.filter((L) => {
      var J;
      return ((J = k[L]) == null ? void 0 : J.state) === "on";
    }), f = c(/^cover\./), d = f.filter((L) => {
      var J;
      return ((J = k[L]) == null ? void 0 : J.state) !== "closed";
    }), w = [...new Set(f.map((L) => $c(k[L])))], S = c(/^climate\./)[0], M = c(/^humidifier\./)[0], C = c(/^media_player\./), A = C.find((L) => {
      var J;
      return ((J = k[L]) == null ? void 0 : J.state) === "playing";
    }) || C.find((L) => {
      var J;
      return ((J = k[L]) == null ? void 0 : J.state) === "paused";
    }), H = t.plugs.filter((L) => {
      var J;
      return ((J = k[L]) == null ? void 0 : J.state) === "on";
    }), F = [];
    if (a && Number.isFinite(s(a)) && F.push({ key: "temp", id: a, kind: "reading", icon: _o(a), label: "Temperature", value: $e(s(a)) + "°" }), o && Number.isFinite(s(o)) && F.push({ key: "hum", id: o, kind: "reading", icon: _o(o), label: "Humidity", value: Math.round(s(o)) + "%" }), t.lights.length && F.push({
      key: "lights",
      kind: "control",
      tone: "light",
      icon: _o("", "mdi:lightbulb"),
      label: "Lights",
      value: p.length ? p.length + " of " + t.lights.length + " on" : "All off",
      short: p.length ? p.length + " on" : "Off",
      on: p.length > 0,
      light: p.length ? ps(p[0]) : "",
      acts: t.lights.map((L) => ["light", p.length ? "turn_off" : "turn_on", L]),
      aria: (p.length ? "Turn off" : "Turn on") + " the lights in " + t.name
    }), f.length) {
      const L = w.length === 1 ? vb[w[0]] : "covers", J = Math.round(f.reduce((rt, Q) => rt + Aa(Q), 0) / f.length);
      F.push({
        key: "covers",
        kind: "control",
        tone: "blue",
        light: d.length ? fo([146, 107, 199]) : "",
        icon: _o("", ((P = lu[w[0]]) == null ? void 0 : P[d.length ? 0 : 1]) || "mdi:window-shutter"),
        label: jt(L),
        value: J <= 0 ? "Closed" : J >= 100 ? "Open" : J + "% open",
        short: J <= 0 ? "Closed" : J + "%",
        on: d.length > 0,
        acts: f.map((rt) => ["cover", d.length ? "close_cover" : "open_cover", rt]),
        aria: (d.length ? "Close the " : "Open the ") + L + " in " + t.name
      });
    }
    if (S) {
      const L = $t(S), J = k[S].state === "off";
      F.push({
        key: "climate",
        kind: "control",
        tone: L.hvac_action === "cooling" ? "cool" : "heat",
        light: zo(S) ? fo(zo(S)) : "",
        icon: _o(S),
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
      F.push({
        key: "humidifier",
        kind: "control",
        tone: "blue",
        light: L ? fo([33, 150, 243]) : "",
        icon: _o("", "mdi:air-humidifier"),
        label: yt(M),
        value: L ? "On · " + $t(M).humidity + "%" : "Off",
        short: L ? $t(M).humidity + "%" : "Off",
        on: L,
        acts: [["humidifier", "toggle", M]],
        aria: "Turn " + yt(M) + (L ? " off" : " on")
      });
    }
    if (C.length) {
      const L = A || C[0], J = k[L], rt = J.state === "playing";
      F.push({
        key: "media",
        kind: "control",
        tone: "blue",
        light: zo(L) ? fo(zo(L)) : "",
        icon: _o(L),
        label: yt(L),
        value: Ae(L),
        short: rt ? "Playing" : J.state === "paused" ? "Paused" : jt(J.state),
        on: rt,
        acts: [["media_player", J.state === "playing" || J.state === "paused" ? "media_play_pause" : "toggle", L]],
        aria: (rt ? "Pause " : "Play ") + yt(L)
      });
    }
    return t.plugs.length && F.push({
      key: "plugs",
      kind: "control",
      tone: "blue",
      light: H.length ? fo([255, 193, 7]) : "",
      icon: _o("", "mdi:power-plug"),
      label: "Plugs",
      value: H.length ? H.length + " of " + t.plugs.length + " on" : "All off",
      short: H.length ? H.length + " on" : "Off",
      on: H.length > 0,
      acts: t.plugs.map((L) => ["switch", H.length ? "turn_off" : "turn_on", L]),
      aria: (H.length ? "Turn off" : "Turn on") + " the plugs in " + t.name
    }), t.alerts.forEach((L) => F.push($t(L).device_class === "moisture" ? { key: "alert:" + L, kind: "alert", icon: _o(L), label: "Water leak" } : { key: "note:" + L, kind: "note", icon: _o(L), label: yt(L) + " " + Ae(L).toLowerCase() })), F;
  }
  const qn = (t, e) => {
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
  function xs(t, e, a = !1) {
    const o = e.find((f) => f.key === "lights"), s = !!(o != null && o.on), c = "", p = '<span class="tfAreaGlyph"' + Se("area:" + t.id, t.icon || "mdi:texture-box", t.name) + "></span>";
    return a || !o ? '<span class="tfIcon tfAreaIcon' + (s ? " on" : "") + '"' + c + ' aria-hidden="true">' + p + "</span>" : '<button class="tfIcon tfAreaIcon' + (s ? " on" : "") + '" type="button"' + c + ' data-acts="' + Jr(o.acts) + '" aria-label="' + I(o.aria) + '" aria-pressed="' + s + '">' + p + "</button>";
  }
  const ne = (t) => {
    var a, o, s;
    const e = (s = (o = (a = i()) == null ? void 0 : a.entities) == null ? void 0 : o[t]) == null ? void 0 : s.device_id;
    return e ? "/config/devices/device/" + e : null;
  }, Ko = (t, e) => {
    const a = ne(t), o = yt(t);
    return '<button class="tfRoomReading hcDown" type="button" ' + (a ? 'data-path="' + I(a) + '"' : 'data-more="' + I(t) + '"') + ' title="' + I(o) + ' is unavailable" aria-label="' + I(o + " is unavailable. " + (a ? "Open its device page" : "More info")) + '"><span class="tfRoomBig">' + Qc + "</span>" + (e ? '<span class="tfRoomSub">' + I(e) + "</span>" : "") + "</button>";
  }, Cr = (t) => [.../* @__PURE__ */ new Set([...t.readings, ...t.solar, ...t.openings, ...t.actions, ...t.plugs])].filter((e) => k[e]), rn = (t) => {
    var e;
    return ((e = wt.areaMain) != null && e[t.id] && k[wt.areaMain[t.id]] ? wt.areaMain[t.id] : null) || t.readings.find((a) => $t(a).device_class === "temperature") || [...t.readings, ...t.solar, ...t.openings, ...t.actions, ...t.plugs].find((a) => k[a]) || null;
  }, Ar = (t, e) => {
    const a = yt(e);
    return a.toLowerCase().startsWith(t.name.toLowerCase() + " ") ? jt(a.slice(t.name.length + 1)) : a;
  };
  function Ci(t) {
    const e = k[t], a = $t(t), o = t.split(".")[0], s = Number(e.state);
    if (e.state === "unavailable") return { text: "", down: !0 };
    if (o === "sensor" && Number.isFinite(s)) {
      if (a.device_class === "temperature") return { text: It(s) };
      const c = a.unit_of_measurement || "";
      return c === "%" ? { text: Math.round(s) + "%" } : { text: $e(s, Number.isInteger(s) ? 0 : 1), unit: c };
    }
    if (o === "climate" && (a.current_temperature ?? a.temperature) != null) return { text: It(a.current_temperature ?? a.temperature) };
    if (o === "light") return { text: e.state !== "on" ? "Off" : Go(t) ? ho(e) + "%" : "On" };
    if (o === "cover") {
      const c = Aa(t);
      return { text: c <= 0 ? "Closed" : c >= 100 ? "Open" : c + "%" };
    }
    return o === "humidifier" ? { text: e.state === "on" ? a.humidity + "%" : "Off" } : o === "media_player" ? { text: e.state === "playing" ? "Playing" : e.state === "paused" ? "Paused" : jt(e.state) } : { text: Ae(t) };
  }
  const Vn = (t, e, a) => {
    const o = a.find((f) => f.key === "temp"), s = a.find((f) => f.key === "hum"), c = $t(e), p = k[e].state === "off";
    return e.startsWith("climate.") ? [Ar(t, e), p ? "Off" : jt(c.hvac_action || k[e].state) + (c.temperature != null ? " · " + It(c.temperature) : ""), s && s.value].filter(Boolean).join(" · ") : [!(o && o.id === e) && Ar(t, e), o && o.id !== e && o.value, s && s.id !== e && s.value + (o ? "" : " humidity")].filter(Boolean).join(" · ");
  };
  function Ta(t) {
    const e = t.id === ae, a = on(t), o = rn(t), s = o && Ci(o), c = [...ve(t, a, qt), ...a.filter((p) => p.kind !== "control" && p.kind !== "reading")].slice(0, 4);
    return '<article class="hcAreaPanel tfAreaPanel' + (e ? " active" : "") + '" data-area="' + I(t.id) + '" tabindex="0" aria-expanded="' + e + '" aria-label="' + I(t.name) + '"><div class="panelExpanded"' + (e ? "" : " inert") + ">" + Ms(t, null, ' data-cols="2" data-rows="' + Lr("areas") + '"') + '</div><div class="panelCollapsed tfACollapsed"><div class="tfACTop">' + xs(t, a, !0) + '<span class="tfACName">' + I(t.name) + '</span></div><span class="tfACMain">' + (s ? s.down ? Qc : I(s.text + (s.unit ? " " + s.unit : "")) : "") + '</span><span class="tfACTiles" aria-hidden="true">' + c.map((p) => '<span class="tfACTile"><span class="tfIcon' + (p.kind === "alert" ? " alert" : "") + '"' + (p.on && p.light ? ' data-light style="' + p.light + '"' : "") + ">" + p.icon + "</span></span>").join("") + "</span></div></article>";
  }
  let qa = [];
  const Ai = (t) => {
    const e = wt.areaOrder || [], a = (o) => {
      const s = e.indexOf(o.id);
      return s < 0 ? e.length + t.indexOf(o) : s;
    };
    return [...t].sort((o, s) => a(o) - a(s));
  }, jn = () => {
    var e;
    const t = new Set(((e = wt.dash) == null ? void 0 : e.areasOff) || []);
    return Ai(qa).filter((a) => !t.has(a.id));
  }, sf = fo([255, 162, 75]), lf = (t) => {
    const e = t.id === ae;
    return '<button class="tfIcon tfAreaPick' + (e ? " on" : "") + '" type="button" data-area-pick="' + I(t.id) + '"' + (e ? ' data-light style="' + sf + '"' : "") + ' aria-label="' + I(t.name) + '" aria-pressed="' + e + '"><span class="tfAreaGlyph"' + Se("area:" + t.id, t.icon || "mdi:texture-box", t.name) + "></span></button>";
  }, bl = (t) => {
    var o;
    const e = jn();
    e.some((s) => s.id === ae) || (ae = ((o = e[0]) == null ? void 0 : o.id) || null);
    const a = e.find((s) => s.id === ae);
    return '<div class="tfAreas" data-tf data-k="areas" style="order:' + t + '"><section class="hcAreaGallery tfAreaGallery" aria-label="Areas">' + e.map(Ta).join("") + '</section><div class="tfAreaPhone"><div class="tfAreaStage">' + (a ? Ms(a, null, ' data-cols="2" data-rows="' + Lr("areas") + '"') : "") + '</div><div class="tfAreaPicks" role="group" aria-label="Areas">' + e.map(lf).join("") + "</div></div></div>";
  }, Qa = (t) => t.startsWith("room:"), Li = (t) => qa.find((e) => "room:" + e.id === t);
  function Ms(t, e, a = "") {
    const o = on(t), s = rn(t), c = s && Ci(s), p = s ? Vn(t, s, o) : "", f = c ? c.text + (c.unit ? " " + c.unit : "") : "", d = (L) => {
      if (L.key.startsWith("id:")) return L.id;
      const J = qn(t, L.key);
      return J.length === 1 ? J[0] : "group:" + t.id + ":" + L.key;
    }, w = ve(t, o, Po(e)), S = (L) => L.on && L.light ? ' data-light style="' + L.light + '"' : "", M = (L) => '<button class="tfIcon' + (L.on ? " on" : "") + '" type="button" data-tone="' + L.tone + '"' + S(L) + ' data-acts="' + Jr(L.acts) + '" aria-label="' + I(L.aria) + '" aria-pressed="' + L.on + '">' + L.icon + "</button>", C = (L) => '<button class="tfIcon' + (L.on ? " on" : "") + '" type="button" data-tone="' + L.tone + '"' + S(L) + ' data-more="' + I(d(L)) + '" aria-label="' + I(t.name + " " + L.label.toLowerCase() + ", " + L.value + ". Open") + '">' + L.icon + "</button>", A = w.map(C), H = w.map((L) => '<div class="tfRoomDev' + (L.on ? " on" : "") + '" data-more="' + I(d(L)) + '">' + (L.acts ? M(L) : C(L)) + '<button class="tfName tfRoomDevName" type="button" data-more="' + I(d(L)) + '" aria-label="' + I(t.name + " " + L.label.toLowerCase() + ", " + L.value + ". Open") + '"><span class="activityRowName">' + I(L.label) + '</span><span class="activityRowMeta">' + I(L.value) + "</span></button></div>"), F = '<span class="tfAreaGlyph"' + Se("area:" + t.id, t.icon || "mdi:texture-box", t.name) + "></span>", P = '<button class="tfIcon tfIconOpen tfRoomIcon" type="button" data-go="' + I(t.id) + '" aria-label="Open ' + I(t.name) + '">' + F + "</button>";
    return '<div class="tfAction tfRoomTile"' + (e ? ' data-k="' + I(e) + '"' : "") + a + ' data-go="' + I(t.id) + '"><div class="tfActionHead">' + P + '<button class="tfName" type="button" data-go="' + I(t.id) + '" aria-label="Open ' + I(t.name) + '"><span class="activityRowName">' + I(t.name) + "</span>" + (f || p || c != null && c.down ? '<span class="activityRowMeta">' + (f || c != null && c.down ? '<span class="tfRoomInline">' + (c != null && c.down ? Qc : I(f)) + (p ? " · " : "") + "</span>" : "") + I(p) + "</span>" : "") + "</button></div>" + // the reading opens its more-info (the thermometer's, say); unavailable, the device's page
    (c != null && c.down ? Ko(s, p) : f ? '<button class="tfRoomReading" type="button" data-more="' + I(s) + '" aria-label="' + I(yt(s) + ", " + Ae(s) + ". More info") + '"><span class="tfRoomBig">' + I(f) + "</span>" + (p ? '<span class="tfRoomSub">' + I(p) + "</span>" : "") + "</button>" : "") + (A.length ? '<div class="tfRoomDevices">' + A.join("") + '</div><div class="tfRoomHeads">' + H.join("") + "</div>" : "") + "</div>";
  }
  const cf = () => [
    { key: "home", name: "Home", ids: Gt.homeVacuums },
    ...Gt.rooms.map((t) => ({ key: "room:" + t.id, name: t.name, room: t, ids: t.actions }))
  ], zn = (t, e, a) => t + " " + (t === 1 ? e : a), da = () => (wt.favourites ?? jr.favorite_entities ?? []).filter((t) => k[t]);
  function df() {
    if (!Tn) {
      const e = Object.entries(zr).sort((o, s) => s[1] - o[1]).map(([o]) => o), a = Gt.rooms.flatMap((o) => o.actions);
      Tn = [.../* @__PURE__ */ new Set([...os, ...e, ...a.filter((o) => mt(o).on), ...a])];
    }
    const t = da();
    return Tn.filter((e) => k[e] && k[e].state !== "unavailable" && !t.includes(e));
  }
  let ud = !1;
  const fd = 6;
  function md() {
    if (!ud || wt.favSeeded || !Gt.rooms.length || y) return;
    const t = (a) => Object.keys(k).find((o) => So(o) && a(o)), e = [t((a) => a.startsWith("climate.")), t((a) => a.startsWith("cover.") && /curtain/.test(a)), t((a) => a.startsWith("valve.")), Gt.security.locks[0]];
    wt = { ...wt, favourites: [.../* @__PURE__ */ new Set([...wt.favourites ?? jr.favorite_entities ?? [], ...e.filter(Boolean)])].slice(0, fd), favSeeded: !0 }, Sa();
  }
  const Gn = () => wt.suggest ?? !jr.hide_suggested_entities;
  function pf() {
    const t = new Set(y ? [] : wt.favHidden || []), e = da().filter((s) => !t.has(s)), a = Gn() ? df().filter((s) => !t.has(s) && Cl(s)) : [], o = Math.max(fd, e.length);
    return [...e, ...a].slice(0, y && !Hs() ? o : Math.min(Tb, o));
  }
  const hf = (t) => {
    const e = da().includes(t);
    return '<button class="tfStar" type="button" data-star="' + I(t) + '" aria-pressed="' + e + '" aria-label="Favourite: ' + I(yt(t)) + '">' + Ab(e) + "</button>";
  };
  function vl(t, { area: e = !1, star: a = !1, plain: o = !1, say: s = null, alert: c = !1 } = {}) {
    var H, F, P, L, J, rt;
    const p = o && ((J = (H = i()) == null ? void 0 : H.devices) == null ? void 0 : J[(L = (P = (F = i()) == null ? void 0 : F.entities) == null ? void 0 : P[t]) == null ? void 0 : L.device_id]), f = p && (p.name_by_user || p.name) || yt(t), d = t.split(".")[0], w = !o && si.includes(d) ? mt(t) : null, S = w ? w.on : ["on", "open", "playing"].includes((rt = k[t]) == null ? void 0 : rt.state), M = o ? null : w ? w.button : Yi.includes(d) ? { act: Rt(d, "toggle", t), label: "Turn " + yt(t) + (S ? " off" : " on") } : d === "scene" || d === "script" ? { act: Rt(d, "turn_on", t), label: "Run " + yt(t) } : null, C = (s ?? Ae(t)) + (e && Ce.get(t) ? " · " + Ce.get(t) : ""), A = (w == null ? void 0 : w.icon) || Ka(t);
    return '<div class="activityRow' + (M ? " tfPlug" : "") + (S ? " on" : "") + (a ? " tfPick" : "") + (c ? " alert" : "") + '" data-k="' + I((e ? "fav:" : "row:") + t) + '" data-tone="' + (d === "light" ? "light" : (w == null ? void 0 : w.tone) || "blue") + '"' + Mr(t) + ">" + (M && !a ? '<button class="tfIcon" type="button" data-act="' + M.act + '" aria-label="' + I(M.label) + '"' + Se(t, A) + "></button>" : '<div class="tfIcon" aria-hidden="true"' + Se(t, A) + "></div>") + '<button class="tfName" type="button" data-more="' + I(t) + '" aria-label="' + I(f + ", " + C + ". More info") + '"><span class="activityRowName">' + I(f) + '</span><span class="activityRowMeta">' + I(C) + "</span></button>" + (a ? hf(t) : "") + "</div>";
  }
  const Ti = () => {
    var t;
    return k[(t = wt.sources) == null ? void 0 : t.weather] ? wt.sources.weather : k["weather.forecast_home"] ? "weather.forecast_home" : Object.keys(k).find((e) => e.startsWith("weather."));
  };
  function uf() {
    var a;
    const t = (o) => Object.keys(k).filter((s) => s.startsWith("binary_sensor.") && o.includes($t(s).device_class));
    return ((a = hi.alert_entities) != null && a.length ? hi.alert_entities : [...t(["moisture", "smoke", "gas"]).map((o) => ({ entity: o, severity: "alert" })), ...t(tl).map((o) => ({ entity: o, severity: "warning" }))]).filter((o) => k[o.entity]).map((o) => ({ ...o, on: ["on", "open", "unlocked", "triggered", "problem"].includes(k[o.entity].state) }));
  }
  function ff() {
    const t = Object.keys(Ui), e = /* @__PURE__ */ new Set(), a = [];
    (jr.shortcuts || []).forEach((c) => {
      if (c.type === "summary") {
        if (!t.includes(c.key) || e.has(c.key)) return;
        e.add(c.key);
      }
      a.push(c);
    }), t.forEach((c) => {
      e.has(c) || a.push({ type: "summary", key: c });
    });
    const o = wl().sumOrder || [], s = (c) => c.type === "summary" && o.includes(c.key) ? o.indexOf(c.key) : o.length;
    return o.length ? a.map((c, p) => [c, p]).sort((c, p) => s(c[0]) - s(p[0]) || c[1] - p[1]).map(([c]) => c) : a;
  }
  function mf() {
    var P;
    const t = ((P = i()) == null ? void 0 : P.entities) || {}, e = (L) => $t(L).device_class, a = Object.keys(k).filter((L) => L.startsWith("sensor.") && e(L) === "battery" || L.startsWith("binary_sensor.") && ["battery", "problem"].includes(e(L))), o = Gt.rooms.flatMap((L) => L.plants.map((J) => J.id));
    if (!a.length && !o.length) return null;
    const s = (L) => {
      var rt;
      const J = (rt = t[L]) == null ? void 0 : rt.device_id;
      return !!J && Object.keys(k).some((Q) => {
        var R;
        return Q.startsWith("binary_sensor.") && ((R = t[Q]) == null ? void 0 : R.device_id) === J && e(Q) === "battery_charging" && k[Q].state === "on";
      });
    }, c = (L) => L.startsWith("vacuum.") ? $t(L).battery_level <= 20 && k[L].state !== "docked" : L.startsWith("binary_sensor.") ? e(L) === "battery" && k[L].state === "on" : parseFloat(k[L].state) <= 20 && !s(L), p = [...a, ...Gt.vacuums].filter((L) => k[L] && c(L)), f = [...a.filter((L) => e(L) === "problem" && k[L].state === "on"), ...o.filter((L) => {
      var J;
      return ((J = k[L]) == null ? void 0 : J.state) === "problem";
    })], d = a.filter((L) => k[L].state === "unavailable"), w = [.../* @__PURE__ */ new Set([...p, ...f, ...d])], S = (L) => {
      const J = parseFloat(k[L].state);
      return e(L) === "battery" && Number.isFinite(J) ? J : 101;
    }, M = [...o, ...Gt.vacuums, ...[...a].sort((L, J) => S(L) - S(J))].filter((L) => k[L] && !w.includes(L)), C = /* @__PURE__ */ new Map();
    M.forEach((L) => {
      var rt;
      const J = ((rt = Gt.areaOf) == null ? void 0 : rt.call(Gt, L)) || "";
      C.set(J, [...C.get(J) || [], L]);
    });
    const A = (L) => {
      const J = Gt.rooms.findIndex((rt) => rt.id === L);
      return L === "" ? 1 / 0 : J < 0 ? Gt.rooms.length : J;
    }, H = [...C.keys()].sort((L, J) => A(L) - A(J)), F = (L) => {
      var J, rt, Q, R;
      return ((J = Gt.rooms.find((gt) => gt.id === L)) == null ? void 0 : J.name) || ((R = (Q = (rt = i()) == null ? void 0 : rt.areas) == null ? void 0 : Q[L]) == null ? void 0 : R.name) || L;
    };
    return {
      value: [p.length && zn(p.length, "low battery", "low batteries"), f.length && zn(f.length, "problem", "problems"), d.length && zn(d.length, "unavailable device", "unavailable devices")].filter(Boolean).join(", ") || "All good",
      plain: !0,
      groups: [{ name: "Needs attention", ids: w, alert: !0 }, ...H.map((L) => ({ name: L ? F(L) : H.length > 1 ? "Other devices" : "Devices", ids: C.get(L) }))].filter((L) => L.ids.length)
    };
  }
  const wl = () => y ? wt.home || {} : wt, yl = (t) => cu.includes(t) ? (wl().shownSums || []).includes(t) : !(wl().hiddenSums || []).includes(t);
  function gf(t, e, a) {
    const o = t.flatMap((C) => a(C, /^cover\./)), s = o.filter((C) => {
      var A;
      return ["open", "opening"].includes((A = k[C]) == null ? void 0 : A.state);
    }).length, c = Object.keys(k).filter((C) => C.startsWith("person.")), p = c.filter((C) => {
      var A;
      return ((A = k[C]) == null ? void 0 : A.state) === "home";
    }).length, f = Gt.security.openings.filter((C) => k[C]), d = f.filter((C) => k[C].state === "on").length, w = Object.keys(k).filter((C) => C.startsWith("binary_sensor.") && $t(C).device_class === "moisture"), S = w.filter((C) => k[C].state === "on").length, M = Gt.vacuums.filter((C) => k[C]);
    return {
      covers: o.length && { value: s ? s + " open" : "All closed", groups: e((C) => a(C, /^cover\./)) },
      people: c.length && { value: p ? p + " home" : "Nobody home", groups: [{ name: "People", ids: c }] },
      openings: f.length && { value: d ? d + " open" : "All closed", groups: [{ name: "Doors and windows", ids: f }] },
      leaks: w.length && { value: S ? zn(S, "leak", "leaks") : "All dry", groups: [{ name: "Leak sensors", ids: w }] },
      vacuum: M.length && { value: jt(k[M[0]].state), groups: [{ name: "Vacuum", ids: M }] }
    };
  }
  function ks(t = !1) {
    var Ht;
    const e = Gt.rooms, a = Gt.security, o = (pt, _t) => pt.actions.filter((zt) => _t.test(zt)), s = (pt) => e.map((_t) => ({ name: _t.name, ids: pt(_t) })).filter((_t) => _t.ids.length), c = e.flatMap((pt) => pt.lights), p = c.filter((pt) => {
      var _t;
      return ((_t = k[pt]) == null ? void 0 : _t.state) === "on";
    }).length, f = e.map((pt) => pt.readings.find((_t) => $t(_t).device_class === "temperature")).filter(Boolean).map((pt) => Number(k[pt].state)).filter(Number.isFinite), [d, w] = [$e(Math.min(...f)), $e(Math.max(...f))], S = e.flatMap((pt) => o(pt, /^media_player\./)), M = S.filter((pt) => {
      var _t;
      return ((_t = k[pt]) == null ? void 0 : _t.state) === "playing";
    }).length, C = uf(), A = C.filter((pt) => pt.severity === "warning" && pt.on).length, H = a.locks.filter((pt) => {
      var _t;
      return ["unlocked", "jammed", "open"].includes((_t = k[pt]) == null ? void 0 : _t.state);
    }).length, F = a.alarms.filter((pt) => {
      var _t;
      return ((_t = k[pt]) == null ? void 0 : _t.state) === "disarmed";
    }).length, P = A ? zn(A, "warning", "warnings") : null, L = H ? H + " unlocked" : F ? F + " disarmed" : P ? null : "All secure", J = mf(), rt = e.flatMap((pt) => pt.solar), Q = rt.find((pt) => pt.endsWith("_power")), R = {
      light: c.length && { value: p ? p + " on" : "All off", groups: s((pt) => pt.lights) },
      climate: f.length && { value: d === w ? d + "°" : d + " - " + w + "°", groups: s((pt) => [...pt.readings.filter((_t) => ["temperature", "humidity"].includes($t(_t).device_class)), ...o(pt, /^(climate|humidifier)\./)]) },
      security: (a.alarms.length || a.locks.length) && { value: [P, L].filter(Boolean).join(", "), groups: [{ name: "Alarm and locks", ids: [...a.alarms, ...a.locks] }, { name: "Doors and windows", ids: a.openings }].filter((pt) => pt.ids.length) },
      media_players: S.length && { value: M ? M + " playing" : "No media playing", groups: s((pt) => o(pt, /^media_player\./)) },
      maintenance: J,
      energy: Gt.grid && { value: Pn(Number(((Ht = k[Q]) == null ? void 0 : Ht.state) || 0) * 1e3 + Number(k[Gt.grid].state)) + " now", groups: [{ name: "Energy", ids: [...rt, Gt.grid] }] },
      ...gf(e, s, o)
    }, gt = [], Lt = C.filter((pt) => pt.severity !== "warning" && pt.on);
    return Lt.length && gt.push({ key: "alerts", name: "Alerts", icon: "mdi:alarm-plus", colour: "#f44336", value: zn(Lt.length, "active alert", "active alerts"), groups: [{ name: "Active", ids: Lt.map((pt) => pt.entity) }] }), ff().forEach((pt) => {
      pt.type !== "summary" ? gt.push({ key: "path:" + pt.path, name: pt.label || pt.path, icon: pt.icon || "mdi:link-variant", colour: "", value: "" }) : !pt.hidden && R[pt.key] && (t || yl(pt.key)) && gt.push({ key: pt.key, ...Ui[pt.key], ...R[pt.key] });
    }), gt;
  }
  const bf = (t) => '<div class="activityRow tap tfSum" role="button" tabindex="0" data-summary="' + I(t.key) + '" data-k="sum:' + I(t.key) + '" aria-label="' + I(t.name + (t.value ? ", " + t.value : "")) + '"' + (t.key === "alerts" ? ' style="--sum:' + t.colour + ';--sum-ink:#ffffff"' : t.key === "climate" ? ' style="' + ml() + '"' : t.colour && Ur(t.colour) ? ' style="' + Ur(t.colour).slice(1) + '"' : "") + ">" + (t.key === "climate" ? gl : "") + '<div class="tfIcon" aria-hidden="true"' + Se(t.id || "", t.icon, t.name) + '></div><div><div class="activityRowName">' + I(t.name) + "</div>" + (t.value ? '<div class="activityRowMeta">' + I(t.value) + "</div>" : "") + "</div></div>";
  function gd(t) {
    const e = da();
    wt = { ...wt, favourites: e.includes(t) ? e.filter((a) => a !== t) : [...e, t], favHidden: (wt.favHidden || []).filter((a) => a !== t) }, Sa(), Ee();
  }
  function bd(t) {
    document.querySelector("home-assistant") && (window.history.pushState(null, "", t), window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: !1 } })));
  }
  function vd(t, e) {
    if (t.startsWith("path:")) {
      bd(t.slice(5));
      return;
    }
    Ws("summary:" + t, e);
  }
  async function vf() {
    const t = (p) => Promise.resolve().then(() => U(p)).catch(() => null), [e, a, o, s] = await Promise.all([
      t({ type: "frontend/get_user_data", key: Jc }),
      t({ type: "frontend/get_system_data", key: "home" }),
      t({ type: "frontend/get_system_data", key: "security" }),
      t({ type: "usage_prediction/common_control" })
    ]), c = (e == null ? void 0 : e.value) || {};
    wt = { favourites: c.favourites ?? null, sources: c.sources, hiddenSums: c.hiddenSums, shownSums: c.shownSums, home: c.home, dash: c.dash, named: c.named, favHidden: c.favHidden, suggest: c.suggest, favSeeded: c.favSeeded, favsTitle: c.favsTitle, areaOrder: c.areaOrder, areaMain: c.areaMain, areaSlots: c.areaSlots }, jr = (a == null ? void 0 : a.value) || {}, hi = (o == null ? void 0 : o.value) || {}, os = Array.isArray(s == null ? void 0 : s.entities) ? s.entities : [], Tn = null, Object.keys(k).length && Ee(), wf(), ud = !0, md();
  }
  const wd = "HomeCore";
  async function wf() {
    var o, s, c;
    const t = location.pathname.split("/")[1], e = wt.named || [];
    if (!((s = (o = i()) == null ? void 0 : o.user) != null && s.is_admin) || !t || e.includes(t)) return;
    const a = () => {
      wt = { ...wt, named: [...e, t] }, Sa();
    };
    try {
      const p = (c = await U({ type: "lovelace/dashboards/list" })) == null ? void 0 : c.find((w) => w.url_path === t);
      if (!p || p.mode === "yaml") return;
      if (p.title === wd) {
        a();
        return;
      }
      const f = await U({ type: "lovelace/config", url_path: t }), d = ((f == null ? void 0 : f.views) || []).flatMap((w) => [...w.cards || [], ...(w.sections || []).flatMap((S) => S.cards || [])]);
      if (!d.length || !d.every((w) => (w == null ? void 0 : w.type) === "custom:homecore-card" && !w.page)) return;
      await U({ type: "lovelace/dashboards/update", dashboard_id: p.id, title: wd }), a();
    } catch {
    }
  }
  let Di = null, xl = 0, Ml = !1;
  const yd = (t) => {
    const e = t.split(".")[0], a = $t(t).device_class;
    return Lb.includes(e) && (e !== "binary_sensor" || tl.includes(a) || !!bu[a]);
  }, kl = (t) => t.startsWith("binary_sensor.") ? bu[$t(t).device_class] : null;
  async function yf() {
    var t;
    if (!(Ml || Date.now() - xl < 30 * 1e3)) {
      Ml = !0, xl = Date.now();
      try {
        const e = Object.keys(((t = i()) == null ? void 0 : t.states) || {}).filter(yd), a = e.length ? await U({ type: "logbook/get_events", start_time: new Date(Date.now() - 24 * 3600 * 1e3).toISOString(), end_time: (/* @__PURE__ */ new Date()).toISOString(), entity_ids: e }) : null;
        Di = Array.isArray(a) ? a.filter((o) => o.entity_id && o.state != null && o.when) : null;
      } catch {
        Di = null;
      }
      Ml = !1, Ee();
    }
  }
  function xf() {
    const t = /* @__PURE__ */ new Map(), e = /* @__PURE__ */ new Map(), a = (s) => {
      if (!k[s.entity_id] || !yd(s.entity_id) || !Cl(s.entity_id) || ["unavailable", "unknown"].includes(s.state)) return;
      if (kl(s.entity_id)) {
        const p = e.get(s.entity_id);
        s.state === "on" ? (!p || s.when > p.when + 1) && e.set(s.entity_id, { ...s, alarm: !0, cleared: null }) : p && !p.cleared && s.when > p.when && (p.cleared = s.when);
        return;
      }
      const c = t.get(s.entity_id);
      (!c || s.when > c.when + 1) && t.set(s.entity_id, s);
    };
    [...Di || []].sort((s, c) => s.when - c.when).forEach(a);
    const o = Di ? xl / 1e3 - 5 : 0;
    return Object.keys(k).forEach((s) => {
      var f;
      const c = k[s], p = c.last_changed ? Date.parse(c.last_changed) / 1e3 : 0;
      p > o && a({ entity_id: s, state: c.state, when: p, context_user_id: (f = c.context) == null ? void 0 : f.user_id });
    }), [...t.values(), ...e.values()].sort((s, c) => c.when - s.when).slice(0, Db);
  }
  function Mf(t) {
    var o;
    const e = t.context_user_id && Object.keys(k).find((s) => s.startsWith("person.") && $t(s).user_id === t.context_user_id);
    if (e) return yt(e);
    const a = (o = i()) == null ? void 0 : o.user;
    return a && t.context_user_id === a.id ? a.name : ["automation", "script"].includes(t.context_domain) || t.context_event_type === "automation_triggered" ? t.context_name || "Home Assistant" : "";
  }
  function kf(t) {
    const e = t.entity_id.split(".")[0], a = String(t.state);
    return e === "lock" ? { locked: "locked", unlocked: "unlocked", open: "opened", jammed: "jammed", locking: "locking", unlocking: "unlocking" }[a] || jt(a).toLowerCase() : e === "cover" || e === "valve" ? { open: "opened", closed: "closed", opening: "opening", closing: "closing" }[a] || jt(a).toLowerCase() : e === "binary_sensor" ? a === "on" ? "opened" : "closed" : e === "climate" ? a === "off" ? "turned off" : "set to " + jt(a).toLowerCase() : e === "media_player" ? { playing: "started playing", paused: "paused", idle: "stopped", off: "turned off", standby: "turned off", on: "turned on" }[a] || jt(a).toLowerCase() : e === "alarm_control_panel" ? (gu[a] || jt(a)).toLowerCase() : e === "vacuum" ? { cleaning: "started cleaning", docked: "docked", returning: "went home", paused: "paused", idle: "stopped" }[a] || jt(a).toLowerCase() : a === "on" ? "turned on" : a === "off" ? "turned off" : jt(a).toLowerCase();
  }
  function Sf(t) {
    const e = t.entity_id, a = t.alarm && kl(e), o = yt(e) + " " + (a ? a[0] : kf(t)), s = a ? Ca(t.when * 1e3) + (t.cleared ? " · " + a[1] + " since " + Ca(t.cleared * 1e3) : "") : [Mf(t), Ca(t.when * 1e3)].filter(Boolean).join(" · ");
    return '<div class="activityRow' + (a ? " alert" : "") + '"><div class="tfIcon' + (a ? " alert" : "") + '" aria-hidden="true"' + Se(e, Ka(e)) + '></div><button class="tfName" type="button" data-more="' + I(e) + '" data-at="' + Math.round(t.when * 1e3) + '" aria-label="' + I(o + ", " + s + ". More info") + '"><span class="activityRowName">' + I(o) + '</span><span class="activityRowMeta">' + I(s) + "</span></button></div>";
  }
  let go = null, xd = 0;
  const _f = [["electricity", "Electricity", 4.3, "kWh"], ["solar", "Solar", 2.3, "kWh"], ["gas", "Gas", 0.21, "m³"], ["water", "Water", 0.2, "m³"]];
  async function Md() {
    var e;
    if (Date.now() - xd < 5 * 60 * 1e3) return;
    xd = Date.now();
    const t = [];
    try {
      const a = ((e = await U({ type: "energy/get_prefs" })) == null ? void 0 : e.energy_sources) || [], o = (s) => a.filter((c) => c.type === s).flatMap((c) => s === "grid" ? (c.flow_from || []).map((p) => p.stat_energy_from) : [c.stat_energy_from]).filter(Boolean);
      for (const [s, c, p] of [["electricity", "Electricity", o("grid")], ["solar", "Solar", o("solar")], ["gas", "Gas", o("gas")], ["water", "Water", o("water")]]) {
        if (!p.length) continue;
        const f = await Promise.all(p.map((d) => Promise.resolve(U({ type: "recorder/statistic_during_period", statistic_id: d, calendar: { period: "day" }, types: ["change"] })).then((w) => Number(w == null ? void 0 : w.change) || 0, () => 0)));
        t.push({ key: s, name: c, id: p[0], ids: p, value: f.reduce((d, w) => d + w, 0), unit: $t(p[0]).unit_of_measurement || (s === "gas" || s === "water" ? "m³" : "kWh") });
      }
    } catch {
    }
    go = t, Ee();
  }
  let $n = null, kd = [];
  function Sl() {
    var c;
    const t = kd = go != null && go.length ? go : _f.map(([p, f, d, w]) => {
      if (p === "solar") {
        const M = Object.keys(k).find((C) => C.endsWith("_solar_today") && !C.includes("made_up_energy"));
        M && Number.isFinite(Number(k[M].state)) && (d = Number(k[M].state));
      }
      const S = "sensor.made_up_energy_" + p;
      return k[S] = { entity_id: S, state: String(d), last_changed: (/* @__PURE__ */ new Date()).toISOString(), attributes: { friendly_name: f + " today", unit_of_measurement: w, state_class: "total_increasing" } }, { key: p, name: f, id: S, value: d, unit: w };
    });
    Vr.clear(), t.some((p) => p.id === $n) || ($n = t[0].id);
    const e = t.map((p) => {
      const f = Number(p.value).toLocaleString(void 0, { maximumFractionDigits: p.value < 10 ? 2 : 1 }) + " " + p.unit, d = Eb[p.key], w = p.id === $n;
      return Vr.set(p.id, { name: p.name, text: f, icon: d }), '<div class="activityRow tap' + (w ? " picked" : "") + '" role="button" tabindex="0" data-energy-pick="' + I(p.id) + '" aria-pressed="' + w + '" aria-label="' + I(p.name + ", " + f) + '. Show its day in the graph"><div class="tfIcon" aria-hidden="true"' + Se("", d, p.name) + '></div><div><div class="activityRowName">' + I(p.name) + '</div><div class="activityRowMeta">' + I(f) + "</div></div></div>";
    }), a = t.find((p) => p.id === $n), o = (((c = le().opts.energy) == null ? void 0 : c.graph) || "above") === "below", s = '<div class="tfCardGraph tfDashGraph"><svg class="tfGraph" data-graph="' + I(a.id) + '" role="img" aria-label="' + I(a.name) + ', last 24 hours"></svg></div>';
    return Sr("dash:energy", 0, "Energy today", e, s, ks().some((p) => p.key === "energy") ? "summary:energy" : null, "tfDashCard tfDash-energy" + (o ? "" : " graphAbove"));
  }
  function Sd(t) {
    const e = N.querySelector(".tfDash-energy"), a = e == null ? void 0 : e.querySelector(".tfDashGraph svg");
    !a || t === $n || ($n = t, e.querySelectorAll("[data-energy-pick]").forEach((o) => {
      const s = o.dataset.energyPick === t;
      o.classList.toggle("picked", s), o.setAttribute("aria-pressed", String(s));
    }), a.dataset.graph = t, a.dataset.drawn = "", Oa.set("dash:energy", Sl()), gp(!0));
  }
  const _d = {
    electricity: [15, 12, 10, 10, 10, 12, 25, 45, 40, 30, 25, 30, 35, 30, 25, 25, 35, 60, 80, 70, 55, 45, 30, 20],
    gas: [2, 2, 2, 2, 3, 8, 18, 20, 12, 6, 4, 4, 4, 4, 4, 5, 8, 14, 16, 14, 10, 6, 3, 2],
    water: [0, 0, 0, 0, 0, 2, 12, 18, 8, 4, 3, 4, 6, 3, 2, 3, 4, 6, 10, 8, 5, 5, 3, 1]
  }, Cd = /* @__PURE__ */ new Map();
  async function Cf(t) {
    const e = /* @__PURE__ */ new Date(), a = new Date(e).setHours(0, 0, 0, 0), o = e.getHours(), s = e.getMinutes() / 60, c = Array.from({ length: 24 }, (f, d) => d <= o ? 0 : null);
    if (!t.ids) {
      const f = _d[t.key] || _d.electricity, d = f.map((S, M) => M < o ? S : M === o ? S * s : 0), w = d.reduce((S, M) => S + M, 0) || 1;
      return c.map((S, M) => S == null ? null : t.value * d[M] / w);
    }
    const p = Cd.get(t.id);
    if (p && p.day === a && Date.now() - p.at < 5 * 60 * 1e3) return p.hours;
    try {
      const f = await U({ type: "recorder/statistics_during_period", start_time: new Date(a).toISOString(), end_time: e.toISOString(), statistic_ids: t.ids, period: "hour", types: ["change"] });
      t.ids.forEach((S) => ((f == null ? void 0 : f[S]) || []).forEach((M) => {
        const C = typeof M.start == "number" ? M.start : Date.parse(M.start), A = new Date(C).getHours();
        C >= a && A < o && (c[A] += Number(M.change) || 0);
      }));
      const d = new Date(e).setMinutes(0, 0, 0), w = await Promise.all(t.ids.map((S) => Promise.resolve(U({ type: "recorder/statistic_during_period", statistic_id: S, fixed_period: { start_time: new Date(d).toISOString(), end_time: e.toISOString() }, types: ["change"] })).then((M) => Number(M == null ? void 0 : M.change) || 0, () => 0)));
      c[o] = w.reduce((S, M) => S + M, 0);
    } catch {
    }
    return Cd.set(t.id, { at: Date.now(), day: a, hours: c }), c;
  }
  async function Af(t, e) {
    const a = await Cf(e);
    if (!t.isConnected) return;
    const o = Math.max(120, t.clientWidth || 260), s = Math.max(60, t.clientHeight || 130), c = 18, p = s - 18, f = o / 24, d = f * 0.72, w = (/* @__PURE__ */ new Date()).getHours(), S = a.map((P) => P ?? 0), M = Math.max(0, ...S), C = (P) => p - (M > 0 ? P / M * (p - c) : 0), A = (P) => P.toLocaleString(void 0, { maximumFractionDigits: P < 10 ? 2 : 1 }) + " " + e.unit, H = (P) => String(P).padStart(2, "0") + ":00", F = M > 0 ? S.indexOf(M) : -1;
    t.setAttribute("viewBox", "0 0 " + o + " " + s), t.setAttribute("aria-label", e.name + " today by the hour: " + A(e.value) + (F >= 0 ? ", most " + A(M) + " at " + H(F) : "")), t.innerHTML = [c, (c + p) / 2, p].map((P) => '<line x1="0" x2="' + o + '" y1="' + P + '" y2="' + P + '" stroke="var(--line)" stroke-width="1"/>').join("") + a.map((P, L) => P > 0 ? '<rect x="' + (L * f + (f - d) / 2).toFixed(1) + '" y="' + C(P).toFixed(1) + '" width="' + d.toFixed(1) + '" height="' + (p - C(P)).toFixed(1) + '" rx="2" fill="' + (L === w ? "var(--primary)" : "var(--text)") + '"' + (L === w ? "" : ' fill-opacity=".5"') + "/>" : "").join("") + [0, 6, 12, 18].map((P) => '<text x="' + (P * f).toFixed(1) + '" y="' + (s - 3) + '">' + String(P).padStart(2, "0") + "</text>").join("") + (F >= 0 ? '<text x="0" y="11">Most: ' + I(A(M)) + " at " + H(F) + "</text>" : "");
  }
  function Lf(t) {
    var e;
    (e = window.matchMedia) != null && e.call(window, "(prefers-reduced-motion: reduce)").matches || t.querySelectorAll("rect").forEach((a, o) => a.animate([{ transform: "scaleY(0)" }, { transform: "scaleY(1)" }], { duration: 500, delay: o * 18, easing: "cubic-bezier(.2,.7,.3,1)", fill: "backwards" }));
  }
  function Ad(t) {
    var o;
    if ((o = window.matchMedia) != null && o.call(window, "(prefers-reduced-motion: reduce)").matches) return;
    const [e, a] = t.querySelectorAll("path");
    Iu(t, a, [e].filter(Boolean));
  }
  let Ss = null, _l = 0;
  const Cl = (t) => !t.startsWith("light.") || Bb.includes((Ce.get(t) || "").toLowerCase()), Al = () => Math.max(2, sn((N == null ? void 0 : N.clientWidth) || 0).n), Ld = (t) => {
    const e = mt(t);
    return e.sections.map((a, o) => a && (e.parts || [])[o]).filter(Boolean);
  }, Tf = (t) => Ld(t).slice(0, Lr(t) - 1);
  function Td(t) {
    const e = le().tiles;
    if (e) return e.filter((o) => k[o] || Li(o));
    if (!Ss) {
      const o = (s) => {
        var c;
        return (((c = k[s]) == null ? void 0 : c.state) === "on" ? 1e6 : 0) + (zr[s] || 0);
      };
      Ss = {
        lights: Gt.rooms.flatMap((s) => s.lights).filter((s) => {
          var c;
          return Cl(s) && ((c = k[s]) == null ? void 0 : c.state) !== "unavailable";
        }).sort((s, c) => o(c) - o(s) || yt(s).localeCompare(yt(c))),
        climates: Gt.rooms.flatMap((s) => s.actions.filter((c) => c.startsWith("climate.")))
      };
    }
    const a = Ss.climates.filter((o) => k[o]).slice(0, t > 3 ? 2 : 1);
    return [...Ss.lights.filter((o) => k[o]).slice(0, Math.max(0, t - a.length)), ...a];
  }
  const Ll = () => {
    var t;
    return ((t = wt.home) == null ? void 0 : t.welcome) ?? !0;
  }, Df = () => {
    var e, a;
    const t = (e = i()) == null ? void 0 : e.user;
    return (t == null ? void 0 : t.name) || ((a = Object.values(k).find((o) => {
      var s;
      return o.entity_id.startsWith("person.") && (t == null ? void 0 : t.id) && ((s = o.attributes) == null ? void 0 : s.user_id) === t.id;
    })) == null ? void 0 : a.attributes.friendly_name) || "";
  }, Dd = () => {
    var a, o;
    const t = /* @__PURE__ */ new Date(), e = ((o = (a = i()) == null ? void 0 : a.locale) == null ? void 0 : o.language) || void 0;
    return t.toLocaleTimeString(e, { hour: "2-digit", minute: "2-digit" }) + "  " + t.toLocaleDateString(e, { weekday: "long", day: "numeric", month: "long" });
  };
  setInterval(() => {
    N == null || N.querySelectorAll("[data-wx-clock]").forEach((t) => {
      const e = Dd();
      t.textContent !== e && (t.textContent = e);
    });
  }, 1e4);
  const Ef = {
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
  function Bf() {
    var p, f;
    const t = Ti(), e = t && k[t];
    if (!e) return "";
    const a = (p = e.attributes) == null ? void 0 : p.temperature, o = ((f = e.attributes) == null ? void 0 : f.temperature_unit) || "", s = Eu(e.state, !1, e.state === "clear-night", "homewx");
    return '<span class="hcHomeWx"><button class="hcHomeWxIcon" type="button" data-hc-home-wx aria-label="Open the Weather page" title="Weather"><span class="wbWx ' + ("wb" + s.k[0].toUpperCase() + s.k.slice(1) + (s.night ? " wbNight" : "")) + '" aria-hidden="true">' + s.svg + '</span></button><span class="hcHomeWxWords">' + I(Ef[e.state] || e.state) + "</span>" + (a != null ? '<span class="hcHomeWxTemp">' + I(Math.round(a) + o) + "</span>" : "") + "</span>";
  }
  function Ed() {
    const t = N == null ? void 0 : N.querySelector(".tfDashTitle"), e = N == null ? void 0 : N.querySelector(".tfDashBarRow > *");
    if (!y || !t || !e) return;
    t.style.setProperty("--sums-end", Math.max(0, Math.round(t.getBoundingClientRect().right - e.getBoundingClientRect().right)) + "px");
    const a = t.querySelector(".hcHomeClock");
    a && t.style.setProperty("--wx-above", Math.round(t.getBoundingClientRect().bottom - a.getBoundingClientRect().top + 8) + "px");
  }
  const Pf = () => {
    const t = (/* @__PURE__ */ new Date()).getHours(), e = Df();
    return (t >= 5 && t < 12 ? "Good morning" : t >= 12 && t < 18 ? "Good afternoon" : "Good evening") + (e ? ", " + e : "");
  }, Bd = (t, e, a, o) => (s) => '<section class="card tfCard tfDashCard ' + t + '" data-tf data-k="' + e + '" aria-label="' + a + '">' + (o ? '<div class="activityHeader">' + (e === "favs" ? '<button class="activityTitle tfTitleBtn" type="button" data-more="favourites" aria-label="Favourites. More info">' + a + "</button>" : '<div class="activityTitle">' + a + "</div>") + "</div>" : "") + '<div class="activityRows">' + s + "</div></section>";
  function Rf(t, e) {
    var p, f;
    t.dash = !0;
    const a = I(((f = (p = i()) == null ? void 0 : p.config) == null ? void 0 : f.location_name) || "Home");
    t.push({ key: "dash:title", html: '<h1 class="settingsTitle tfDashTitle" data-tf data-k="dash:title">' + ((y ? Ll() : le().welcome) ? '<span class="tfGreeting">' + I(Pf()) + "</span>" : "") + (y ? '<span class="hcTitleLine"><span>' + a + '</span><span class="hcHomeClock" data-wx-clock>' + I(Dd()) + "</span></span>" + Bf() : a) + "</h1>" }), e.length && t.push({ key: "sums", wrap: (d) => '<div class="tfDashBarRow" data-tf data-k="sums">' + Bd("tfDash-bar", "sums-bar", "Summaries", !1)(d).replace(" data-tf", "") + "</div>", tiles: e.map((d) => ({ key: "sum:" + d.key, html: bf(d) })) }), !y && jn().length && t.push({ key: "areas", html: bl(0) });
    const o = pf();
    if (o.length && t.push({ key: "favs", wrap: Bd("tfDash-favs", "favs", "Favourites", As()), tiles: o.map((d) => ({ key: "fav:" + d, html: vl(d, { area: !0 }) })) }), y)
      return Md(), Ud() && t.push({ key: "dash:energy", html: Sl() }), _l = Al(), Td(0).forEach((d) => t.push({
        key: "dash:tile:" + d,
        wrap: (w) => '<div class="tfDashTiles" data-tf data-k="dash:tile:' + I(d) + '">' + w + "</div>",
        tiles: [{ key: d, html: Ms(Li(d), d) }]
      })), t;
    const s = xf();
    t.push({ key: "dash:act", html: Sr("dash:act", 0, "Activity", s.length ? s.map(Sf) : ['<p class="tfDashNone">Nothing has changed in the last day.</p>'], "", null, "tfDashCard tfDash-act") }), t.push({ key: "dash:energy", html: Sl() });
    const c = Al();
    return _l = c, Td(c >= 3 ? c : c * 2).forEach((d) => t.push({
      key: "dash:tile:" + d,
      wrap: (w) => '<div class="tfDashTiles" data-tf data-k="dash:tile:' + I(d) + '">' + w + "</div>",
      tiles: [{ key: d, html: Qa(d) ? Ms(Li(d), d) : Wn(d, !1, Tf(d)) }]
    })), yf(), Md(), t;
  }
  const Ei = 252, Ze = 16, Hf = 200, Of = Math.round(Ei * 1.25), Nf = 56, to = Nf + Ze, If = 3, Pd = {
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
  }, Ff = ["wx", "favs", "act", "energy", "avg"], Rd = ["XS", "S", "M", "L", "XL"], Hd = Rd.length, Wf = ["Narrow", "Wide", "Really wide"], qf = { wx: 5, areas: 5, favs: 5, act: 5, energy: 4, avg: 4, aq: 4, pollen: 4, radar: 4, hourly: 4, sun: 4, moon: 4, uv: 4, humidity: 4, pressure: 4, wind: 4, visibility: 4 }, Od = (t) => !t.includes(".") || !k[t] || t.startsWith("light.") && V(t) ? Hd : Math.min(Hd, Ld(t).length + 1), Lr = (t) => {
    const e = le().opts[t] || {}, a = Od(t), o = Number(e.h) || (e.tall ? 5 : qf[t] || Nd);
    return Math.max(1, Math.min(a, o));
  }, Nd = 2, Vf = 90, jf = 56, eo = (t) => {
    var e;
    return Pd[t] || (t.startsWith("room:") ? ((e = qa.find((a) => "room:" + a.id === t)) == null ? void 0 : e.name) || "Area" : yt(t));
  }, zf = 128;
  let Da = !1, ie = null, ye = null, Tl = !1, nn = /* @__PURE__ */ new Map(), _s = 0, Tr = 0;
  const Xo = ["title", "sums"], Id = (t) => {
    const e = Math.max(1, Math.floor((t + Ze) / (Hf + Ze)));
    return { n: e, w: Math.max(1, Math.min(Of, Math.floor((t - (e - 1) * Ze) / e))) };
  }, bo = 8, Gf = 320, Fd = 32, $f = 246, sn = (t) => {
    const e = 2 * Math.max(1, Math.min(4, Math.floor((t + Fd) / (Gf + Fd))));
    return { n: e, w: Math.max(1, Math.min($f, Math.floor((t - (e - 1) * bo) / e))) };
  }, Cs = (t) => t >= 3 ? 4 : t, Dl = () => Ai(qa), Uf = () => {
    var e;
    const t = new Set(((e = wt.home) == null ? void 0 : e.areasOff) || []);
    return Dl().filter((a) => !t.has(a.id)).map((a) => "room:" + a.id);
  };
  function Yf() {
    const t = Uf();
    return {
      cells: {},
      spans: { favs: 2 },
      hidden: Object.keys(Pd).filter((e) => {
        var a, o;
        return !["title", ...((a = wt.home) == null ? void 0 : a.sums) === !1 ? [] : ["sums"], ...((o = wt.home) == null ? void 0 : o.favs) === !1 ? [] : ["favs"], ...Qf() ? ["wx"] : [], ...Ud() ? ["energy"] : []].includes(e);
      }),
      opts: { favs: { h: 5 }, ...Object.fromEntries(t.map((e) => [e, { h: 5 }])) },
      tiles: t,
      known: wr,
      areasOff: []
    };
  }
  const le = () => y ? Yf() : El(), El = () => {
    let t = { cells: {}, spans: {}, hidden: [], opts: {}, ...wt.dash || {} };
    t.sumsOff && (t = { ...t, hidden: [...t.hidden, "sums"] });
    const e = wr.filter((a) => !(t.known || []).includes(a) && !t.hidden.includes(a));
    return e.length ? { ...t, hidden: [...t.hidden, ...e] } : t;
  };
  function ln(t) {
    y || (wt = { ...wt, dash: { ...t, known: wr } }, Sa());
  }
  function cn() {
    const t = (e) => N.querySelector(e);
    return [
      ["title", t(".tfDashTitle"), "full"],
      ["sums", t(".tfDashBarRow"), "full"],
      ["wx", Do.wx, 2],
      ["areas", t(".tfAreas"), "areas"],
      ["favs", t(".tfDash-favs"), 2],
      ["act", t(".tfDash-act"), 2],
      ["energy", t(".tfDash-energy"), 2],
      ["avg", Do.avg, 2],
      ...wr.map((e) => [e, Do[e], pl[e] || 1]),
      ...[...N.querySelectorAll(".tfDashTiles > [data-k]")].map((e) => [e.dataset.k, e, 1, !0])
    ].filter(([, e]) => e == null ? void 0 : e.isConnected).map(([e, a, o, s = !1]) => ({ key: e, el: a, span: o, tile: s }));
  }
  const Wd = (t, e, a) => {
    var s;
    if (t.span === "full") return e;
    if (t.span === "areas") {
      const c = y ? Ze : bo, p = 2 * a + c;
      t.el.style.setProperty("--area-open", p + "px");
      const f = Math.ceil((p + Math.max(0, jn().length - 1) * (zf + Ze) + c) / (a + c));
      return Math.max(Math.min(e, 2), Math.min(f, e - (((s = le().cells.areas) == null ? void 0 : s.col) || 0)));
    }
    const o = le().spans[t.key] ?? t.span;
    return Math.min(e, y ? o : Cs(o));
  }, qd = (t) => Lr(t.key), Vd = window.matchMedia("(max-width: 620px)"), Zf = (t) => {
    const e = (t - 32 - 56) / 8, a = Math.ceil(jn().length / 8);
    return Math.max(1, Math.ceil((t * 982 / 1325 + 14 + a * e + (a - 1) * 8 + Ze) / to));
  };
  function jd(t, e, a = null) {
    const o = le().cells, s = t.every((f) => !o[f.key] || o[f.key].col + f.cols <= e), c = (f) => o[f.key] || { row: 1e9, col: 0 };
    return (() => {
      const f = /* @__PURE__ */ new Set(), d = /* @__PURE__ */ new Map(), w = (F, P, L, J) => {
        for (let rt = P; rt < P + J; rt++) for (let Q = F; Q < F + L; Q++) if (f.has(Q + "," + rt)) return !1;
        return !0;
      }, S = (F, P, L) => {
        for (let J = L; J < L + F.rows; J++) for (let rt = P; rt < P + F.cols; rt++) f.add(rt + "," + J);
        d.set(F.key, { col: P, row: L, cols: F.cols, rows: F.rows });
      }, M = (F, P, L) => {
        for (P = Math.max(0, Math.min(e - F.cols, P)), L = Math.max(0, L); !w(P, L, F.cols, F.rows); ) L++;
        S(F, P, L);
      }, C = (F) => {
        for (let P = 0; ; P++) for (let L = 0; L <= e - F.cols; L++) if (w(L, P, F.cols, F.rows)) {
          S(F, L, P);
          return;
        }
      };
      a && M(a, ie.col, ie.row);
      const A = t.filter((F) => F !== a), H = (F, P) => c(F).row - c(P).row || c(F).col - c(P).col;
      return s ? (A.filter((F) => o[F.key]).sort(H).forEach((F) => M(F, o[F.key].col, o[F.key].row)), A.filter((F) => !o[F.key]).forEach(C), d) : ([...A].sort(H).forEach(C), d);
    })();
  }
  function Kf(t, e) {
    const a = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Map(), s = (c, p, f) => {
      for (let d = p; d < p + f.rows; d++) for (let w = c; w < c + f.cols; w++) if (a.has(w + "," + d)) return !1;
      return !0;
    };
    return t.forEach((c) => {
      for (let p = 0; ; p++) {
        let f = 0;
        for (; f <= e - c.cols && !s(f, p, c); ) f++;
        if (!(f > e - c.cols)) {
          for (let d = p; d < p + c.rows; d++) for (let w = f; w < f + c.cols; w++) a.add(w + "," + d);
          o.set(c.key, { col: f, row: p, cols: c.cols, rows: c.rows });
          return;
        }
      }
    }), o;
  }
  function Bl() {
    const t = le(), e = new Set(t.hidden), a = cn().filter((p) => !Xo.includes(p.key));
    let o = nn;
    if (!o.size) {
      const p = t.pegs || 4, f = a.filter((d) => !e.has(d.key));
      f.forEach((d) => {
        d.cols = Wd(d, p, Ei), d.rows = qd(d) ?? Nd;
      }), o = jd(f, p);
    }
    const s = (p) => !e.has(p.key) && o.get(p.key) || { row: 1e9, col: 0 };
    a.sort((p, f) => s(p).row - s(f).row || s(p).col - s(f).col);
    const c = (t.phone || []).map((p) => a.find((f) => f.key === p && !e.has(p))).filter(Boolean);
    return [...c, ...a.filter((p) => !c.includes(p))];
  }
  const Xf = () => {
    const t = Bl();
    t.forEach((e, a) => e.el.style.setProperty("--o", String(3 + a))), Pl([...cn().filter((e) => Xo.includes(e.key)), ...t].map((e) => e.el));
  };
  function Pl(t) {
    if (ie) return;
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
  const Un = (t, e) => ln({ ...t, cells: e, pegs: sn(N.clientWidth).n });
  function Rl(t) {
    const e = N == null ? void 0 : N.querySelector('.tfAreas[data-k="areas"] .tfAreaGallery'), a = e == null ? void 0 : e.querySelector(".tfAreaPanel.active");
    if (!a || e.scrollWidth <= e.clientWidth) return;
    const o = e.getBoundingClientRect(), s = a.getBoundingClientRect(), c = s.right > o.right ? s.right - o.right : s.left < o.left ? s.left - o.left : 0;
    c && e.scrollBy({ left: c, behavior: t ? "smooth" : "auto" });
  }
  function Ke() {
    var Q;
    if (requestAnimationFrame(() => Rl(!1)), setTimeout(() => Rl(!1), 360), !m || !N) return;
    const t = N.clientWidth, e = t < 2 * Ei + Ze, a = u.classList.contains("tfDash");
    y && (Da = !1), u.classList.toggle("tfOverview", y);
    const o = e ? { n: 2, w: Math.floor((t - Ze) / 2) } : Id(t), s = e ? Ze : bo, { n: c, w: p } = e ? o : sn(t);
    Na.classList.add("tfPegs"), Na.style.setProperty("--peg-n", o.n), Na.style.setProperty("--peg-w", o.w + "px");
    const f = new Set(le().hidden);
    wr.forEach((R) => {
      var gt;
      return (gt = Do[R]) == null ? void 0 : gt.classList.toggle("tfNotAdded", f.has(R) && !(ie != null && ie.fromTray && ie.key === R));
    }), ls(), u.classList.toggle("tfBoard", a), u.classList.toggle("tfEditing", a && Da && !e);
    const d = l("dashEditNav");
    !a && Ro && ec(!1), d && y ? (d.hidden = !a, Ro || (d.classList.remove("active"), d.setAttribute("aria-pressed", "false"), d.setAttribute("aria-label", "Edit Home page"), d.title = "Edit", d.innerHTML = Qs)) : d && (d.hidden = !a || e, d.classList.toggle("active", Da), d.setAttribute("aria-pressed", String(Da)), d.setAttribute("aria-label", Da ? "Done editing" : "Edit custom dashboard"), d.title = Da ? "Done" : "Edit", d.innerHTML = Da ? uu : Qs);
    const w = a ? cn() : [];
    if ((!a || !y) && N.querySelectorAll(":scope > :is(.hcFloor,.hcFloorBox)").forEach((R) => R.remove()), !a) {
      N.style.height = "", N.querySelectorAll(".tfBoardItem").forEach((R) => {
        R.classList.remove("tfBoardItem", "tfBoardHidden"), R.style.left = R.style.top = R.style.width = R.style.height = "";
      }), (Q = N.querySelector(".tfDash-act > .activityRows")) == null || Q.style.removeProperty("max-height"), Il(!1), u.classList.contains("tfDash") && Xf(), We();
      return;
    }
    if (y) {
      am(w, t, e), Ed(), requestAnimationFrame(Ed);
      return;
    }
    N.style.setProperty("--peg-w", p + "px");
    const S = new Set(le().hidden), M = p + s;
    ie != null && ie.fromTray && S.delete(ie.key), w.forEach((R) => R.el.classList.toggle("tfBoardHidden", S.has(R.key)));
    const C = w.filter((R) => !S.has(R.key) && getComputedStyle(R.el).display !== "none");
    let A = 0;
    C.filter((R) => Xo.includes(R.key)).forEach((R) => {
      R.el.classList.add("tfBoardItem"), Object.assign(R.el.style, { width: t + "px", height: "", left: "0px", top: A + "px" });
      const gt = R.key === "sums" && R.el.querySelector(".tfDash-bar"), Lt = gt ? gt.querySelectorAll(".activityRow").length : 0;
      gt && (gt.style.maxWidth = "none");
      for (let Ht = 1; gt && Ht <= Lt && (gt.style.setProperty("--bar-cols", String(Math.ceil(Lt / Ht))), !(gt.offsetWidth <= t)); Ht++)
        ;
      gt && (gt.style.maxWidth = ""), A += R.el.offsetHeight + Ze;
    }), Tr = A;
    const H = C.filter((R) => !Xo.includes(R.key));
    H.forEach((R) => {
      R.cols = Wd(R, c, p), R.el.classList.add("tfBoardItem"), R.el.style.width = (R.cols === c ? t : R.cols * p + (R.cols - 1) * s) + "px", R.el.style.height = "", R.rows = qd(R) ?? Math.max(1, Math.ceil((R.el.offsetHeight + Ze - 6) / to)), R.key === "areas" && Vd.matches && (R.rows = Zf(parseFloat(R.el.style.width)));
    });
    const F = ie && H.find((R) => R.key === ie.key), P = e && Bl().map((R) => R.key), L = (R) => P.includes(R.key) ? P.indexOf(R.key) : -1, J = e ? Kf([...H].sort((R, gt) => L(R) - L(gt)), c) : jd(H, c, F);
    J.forEach((R) => Object.assign(R, { x: R.cols === c ? 0 : R.col * M, y: Tr + R.row * to, w: R.cols === c ? t : R.cols * p + (R.cols - 1) * s, h: R.rows * to - Ze })), H.forEach((R) => {
      var Lt, Ht;
      const gt = J.get(R.key);
      R.el.style.height = gt.h + "px", R.el.dataset.rows = e && R.key === "wx" ? 5 : Lr(R.key), R.key === "areas" && R.el.querySelectorAll(".tfAreaPanel .tfRoomTile, .tfAreaStage>.tfRoomTile").forEach((pt) => {
        pt.dataset.rows = R.el.dataset.rows;
      }), R.el.toggleAttribute("data-narrow", !e && gt.cols === 1 && c > 1), R.el.dataset.cols = gt.cols, (Qa(R.key) || R.key === "areas") && (R.el.dataset.show = ((Lt = le().opts[R.key]) == null ? void 0 : Lt.show) || "callout"), Qa(R.key) && (R.el.dataset.status = ((Ht = le().opts[R.key]) == null ? void 0 : Ht.status) || "off"), R.el.classList.contains("tfDac") && R.el.style.setProperty("--tf-dac-pad", gt.h - Vf + "px"), !(R === F && !ie.fromTray) && (R.el.style.left = gt.x + "px", R.el.style.top = gt.y + "px");
    }), e || (nn = J), Pl([...C.filter((R) => Xo.includes(R.key)), ...H.slice().sort((R, gt) => J.get(R.key).row - J.get(gt.key).row || J.get(R.key).col - J.get(gt.key).col)].map((R) => R.el)), [["favs", ".tfDash-favs"], ["act", ".tfDash-act"]].forEach(([R, gt]) => {
      const Lt = J.get(R), Ht = Lt && N.querySelector(gt), pt = Ht == null ? void 0 : Ht.querySelector(":scope > .activityRows"), _t = Ht == null ? void 0 : Ht.querySelector(":scope > .activityHeader");
      if (!pt || !_t) return;
      const zt = pt.getBoundingClientRect().top - Ht.getBoundingClientRect().top, Xt = Lt.rows === 1 ? Lt.h : Math.floor(Lt.h - zt - parseFloat(getComputedStyle(Ht).paddingBottom));
      pt.style.setProperty("--fill-gap", "8px"), pt.style.setProperty("--fill-row", jf + "px"), pt.style.maxHeight = Xt + "px";
    }), _s = Math.max(0, ...[...J.values()].map((R) => R.row + R.rows));
    let rt = Tr + _s * to - Ze;
    rt = Il(Da && !e, H, J, rt, c, p), N.style.height = rt + "px", requestAnimationFrame(() => u.classList.add("tfBoardReady")), w.forEach((R) => Nl.observe(R.el)), gp(), We();
  }
  const Jo = { row: 337, nameGap: 16, sumsGap: 16, full: 1336, floorTop: 12, floorHead: 24, floorGap: 16 }, zd = { s: { w: 252, h: 128, rows: 2 }, m: { w: 252, h: 200, rows: 3 }, l: { w: 252, h: 272, rows: 4 } }, Gd = () => {
    var t;
    return zd[(t = wt.home) == null ? void 0 : t.areaSize] ? wt.home.areaSize : "s";
  }, Hl = () => {
    var t;
    return ["rows", "columns", "bento"].includes((t = wt.home) == null ? void 0 : t.areaLayout) ? wt.home.areaLayout : "bento";
  }, $d = () => {
    var t;
    return ((t = wt.home) == null ? void 0 : t.cardsAs) === "rows" ? "rows" : "stacked";
  }, Jf = { byFloor: !0, bentoBoxes: !0, bentoMixed: !1, favsTitle: !1 }, As = () => y ? Qo("favsTitle") : wt.favsTitle !== !1, Qf = () => {
    var t;
    return !!((t = wt.home) != null && t.weather && Ti());
  }, Ud = () => {
    var t;
    return !!((t = wt.home) != null && t.energy && (go != null && go.length));
  }, Qo = (t) => {
    var e;
    return ((e = wt.home) == null ? void 0 : e[t]) ?? Jf[t];
  };
  function tm() {
    var s;
    const t = Object.values(((s = i()) == null ? void 0 : s.floors) || {}), e = new Set(t.map((c) => c.floor_id)), a = t.map((c) => ({ id: c.floor_id, name: c.name, rooms: qa.filter((p) => p.floor === c.floor_id) })), o = qa.filter((c) => !e.has(c.floor));
    return o.length && a.push({ id: "", name: t.length ? "Other areas" : "", rooms: o }), a;
  }
  const Yd = (t) => t.classList.toggle("hcMore", t.scrollHeight - t.scrollTop - t.clientHeight > 1);
  let Oe = null, Zd = [], Bi = /* @__PURE__ */ new Map();
  function Ol(t) {
    let e = N.querySelector(".hcHomeLand");
    if (!t) {
      e == null || e.remove();
      return;
    }
    e || (e = Object.assign(document.createElement("div"), { className: "tfBoardLand hcHomeLand" }), N.appendChild(e)), Object.assign(e.style, { left: t.x + "px", top: t.y + "px", width: t.w + "px", height: t.h + "px" });
  }
  function em(t) {
    if (!y || !Ro || t.button !== 0 || N.clientWidth < 2 * Ei + Ze) return;
    const e = t.target.closest(".tfBoardItem"), a = e && cn().find((f) => f.el === e);
    if (!a || Xo.includes(a.key) || Qa(a.key)) return;
    t.preventDefault();
    const o = N.getBoundingClientRect(), s = Bi.get(a.key);
    Oe = { key: a.key, el: e, on: !1, x0: t.clientX, y0: t.clientY, left: s.x, top: s.y, order: [...Zd] };
    const c = (f) => {
      const d = f.clientX - Oe.x0, w = f.clientY - Oe.y0;
      if (!Oe.on && Math.hypot(d, w) < 5) return;
      Oe.on || (Oe.on = !0, e.classList.add("tfDragging"), Ue() || e.animate([{ scale: "1" }, { scale: "1.05" }, { scale: "1.02" }], { duration: 260, easing: "cubic-bezier(.2,1.35,.4,1)" })), Object.assign(e.style, { left: Oe.left + d + "px", top: Oe.top + w + "px" });
      const S = f.clientX - o.left, M = f.clientY - o.top + N.scrollTop;
      let C = null, A = 1 / 0;
      if (Bi.forEach((L, J) => {
        if (J === a.key || !Oe.order.includes(J)) return;
        const rt = Math.hypot(S - (L.x + L.w / 2), M - (L.y + L.h / 2));
        rt < A && (A = rt, C = { key: J, b: L });
      }), !C) return;
      const H = Oe.order.filter((L) => L !== a.key), F = H.indexOf(C.key) + (S > C.b.x + C.b.w / 2 ? 1 : 0), P = [...H.slice(0, F), a.key, ...H.slice(F)];
      P.join() !== Oe.order.join() ? (Oe.order = P, Ke()) : Ol(Bi.get(a.key));
    }, p = () => {
      removeEventListener("pointermove", c), removeEventListener("pointerup", p), removeEventListener("pointercancel", p);
      const f = Oe;
      Oe = null, e.classList.remove("tfDragging"), f.on && wa({ order: f.order }), Ke(), f.on && !Ue() && setTimeout(() => Fc(e), 340);
    };
    addEventListener("pointermove", c), addEventListener("pointerup", p), addEventListener("pointercancel", p);
  }
  function am(t, e, a) {
    var Qp;
    const o = new Set(le().hidden);
    t.forEach((vt) => vt.el.classList.toggle("tfBoardHidden", o.has(vt.key)));
    const s = t.filter((vt) => !o.has(vt.key) && getComputedStyle(vt.el).display !== "none"), c = Ze, p = a ? { w: Math.floor((e - c) / 2) } : Id(e), f = Math.min(e, Jo.full);
    let d = 0;
    const w = Hs();
    u.classList.toggle("hcSumsFit", rp()), u.classList.toggle("hcFavStrip", w);
    const S = s.filter((vt) => Xo.includes(vt.key) || w && vt.key === "favs");
    S.sort((vt, Ft) => ["title", "sums", "favs"].indexOf(vt.key) - ["title", "sums", "favs"].indexOf(Ft.key)), S.forEach((vt) => {
      vt.el.classList.add("tfBoardItem"), vt.el.toggleAttribute("data-narrow", !1), Object.assign(vt.el.style, { width: (vt.key === "title" ? e : f) + "px", height: "", left: "0px", top: d + "px" });
      const Ft = vt.key !== "title" && (vt.el.querySelector(".tfDash-bar>.activityRows") || vt.key === "favs" && vt.el.querySelector(":scope>.activityRows")), qe = Ft ? Ft.children.length : 0;
      if (Ft && (Ft.classList.remove("hcBarRows"), !a && Ft.scrollWidth > Ft.clientWidth + 1))
        for (let Qt = 2; Qt <= qe && (Ft.classList.add("hcBarRows"), Ft.style.setProperty("--bar-cols", String(Math.ceil(qe / Qt))), !(Ft.scrollWidth <= Ft.clientWidth + 1)); Qt++)
          ;
      d += vt.el.offsetHeight + (vt.key === "title" ? Jo.nameGap : Jo.sumsGap);
    });
    const M = ["favs", "wx", "energy"], C = (Oe == null ? void 0 : Oe.order) || ((Qp = wt.home) == null ? void 0 : Qp.order), A = C ? [...C.filter((vt) => M.includes(vt)), ...M.filter((vt) => !C.includes(vt))] : M;
    Zd = A;
    const H = s.filter((vt) => M.includes(vt.key) && !(w && vt.key === "favs")).sort((vt, Ft) => A.indexOf(vt.key) - A.indexOf(Ft.key));
    Bi = /* @__PURE__ */ new Map();
    const F = (vt, Ft) => {
      if (Bi.set(vt.key, Ft), Object.assign(vt.el.style, { width: Ft.w + "px", height: Ft.h + "px" }), Oe != null && Oe.on && Oe.key === vt.key) {
        Ol(Ft);
        return;
      }
      Object.assign(vt.el.style, { left: Ft.x + "px", top: Ft.y + "px" });
    }, P = a ? e : 2 * p.w + c, L = Jo.row, J = $d() === "stacked" && !a && H.length > 0;
    let rt = 0, Q = 0, R = d;
    H.forEach((vt) => {
      vt.el.classList.add("tfBoardItem"), vt.el.dataset.rows = 5, vt.el.dataset.cols = 2, vt.el.toggleAttribute("data-narrow", !1), !J && rt && rt + P > e && (d += Q + c, rt = 0, Q = 0);
      let Ft = L;
      if ((a || vt.key === "favs") && (Object.assign(vt.el.style, { width: P + "px", height: "" }), Ft = vt.el.offsetHeight), J) {
        F(vt, { x: 0, y: R, w: P, h: Ft }), R += Ft + c;
        return;
      }
      F(vt, { x: rt, y: d, w: P, h: Ft }), rt += P + c, Q = Math.max(Q, Ft);
    }), H.length && !J && (d += Q + c);
    const gt = J ? P + c : 0, Lt = J ? e - P - c : e, Ht = a ? "l" : Gd(), pt = zd[Ht], _t = Hl(), zt = Qo("byFloor"), Xt = p.w, ue = pt.h, we = a ? 2 : Math.max(1, Math.floor((Lt + c) / (Xt + c))), Jt = new Map(s.filter((vt) => Qa(vt.key)).map((vt) => [vt.key, vt])), Xe = (zt ? tm() : [{ id: "", name: "", icon: "", rooms: qa }]).map((vt) => ({ ...vt, cards: vt.rooms.map((Ft) => Jt.get("room:" + Ft.id)).filter(Boolean) })).filter((vt) => vt.cards.length), ta = _t === "bento", ja = ta && Qo("bentoMixed"), Mo = ta && zt && Qo("bentoBoxes"), Br = _t === "columns" && zt && !a, Kt = 12, fe = (vt) => vt.name ? Jo.floorHead + Jo.floorGap : 0, ia = (vt, Ft, qe) => {
      const Qt = /* @__PURE__ */ new Set(), me = [];
      vt.cards.forEach((ee, No) => {
        const Pr = ja && No === 0 && Ft >= 2 && vt.cards.length > 1, sa = Pr ? 2 : 1, lr = Pr && !a ? 2 : 1;
        ee.el.classList.add("tfBoardItem"), ee.el.dataset.cols = sa, ee.el.toggleAttribute("data-narrow", !1), ee.el.dataset.show = tc(), ee.el.dataset.status = np();
        for (let vn = 0; ; vn++) {
          const wn = [...Array(Math.max(0, Ft - sa + 1)).keys()].find((ji) => [...Array(sa).keys()].every((ko) => [...Array(lr).keys()].every((Vs) => !Qt.has(vn + Vs + "," + (ji + ko)))));
          if (wn != null) {
            [...Array(sa).keys()].forEach((ji) => [...Array(lr).keys()].forEach((ko) => Qt.add(vn + ko + "," + (wn + ji)))), me.push({ it: ee, r: vn, c: wn, sc: sa, sr: lr });
            break;
          }
        }
      });
      const ge = Math.max(0, ...me.map((ee) => ee.r + ee.sr));
      ta && !a && me.forEach((ee) => {
        for (; ee.r + ee.sr < ge && !Qt.has(ee.r + ee.sr + "," + ee.c) && ee.sc === 1; )
          Qt.add(ee.r + ee.sr + "," + ee.c), ee.sr++;
      }), me.forEach((ee) => {
        ee.it.el.dataset.rows = Math.min(5, ee.sr * pt.rows), Object.assign(ee.it.el.style, { width: ee.sc * qe + (ee.sc - 1) * c + "px", height: ee.sr * ue + (ee.sr - 1) * c + "px" });
      });
      const te = [...Array(ge)].map(() => ue), Te = [];
      let za = fe(vt);
      return te.forEach((ee, No) => {
        Te[No] = za, za += ee + c;
      }), { h: za - (ge ? c : 0), places: me.map((ee) => ({ it: ee.it, x: ee.c * (qe + c), y: Te[ee.r], w: ee.sc * qe + (ee.sc - 1) * c, h: te.slice(ee.r, ee.r + ee.sr).reduce((No, Pr) => No + Pr, 0) + (ee.sr - 1) * c })) };
    }, pa = new Map([...N.querySelectorAll(":scope > .hcFloor")].map((vt) => [vt.dataset.floor, vt])), ir = new Map([...N.querySelectorAll(":scope > .hcFloorBox")].map((vt) => [vt.dataset.floor, vt])), sr = [], ha = (vt, Ft, qe, Qt) => {
      if (!vt.name) return;
      let me = pa.get(vt.id);
      pa.delete(vt.id), me || (me = Object.assign(document.createElement("div"), { className: "hcFloor" }), me.dataset.floor = vt.id, N.appendChild(me)), me.dataset.sig !== vt.name && (me.dataset.sig = vt.name, me.innerHTML = '<h2 class="hcFloorName">' + I(vt.name) + "</h2>"), Object.assign(me.style, { left: Ft + "px", top: qe + "px", width: Qt + "px" }), sr.push(me);
    }, x0 = (vt, Ft, qe, Qt, me) => {
      let ge = ir.get(vt.id);
      ir.delete(vt.id), ge || (ge = Object.assign(document.createElement("div"), { className: "hcFloorBox" }), ge.dataset.floor = vt.id, ge.setAttribute("aria-hidden", "true"), N.prepend(ge)), Object.assign(ge.style, { left: Ft + "px", top: qe + "px", width: Qt + "px", height: me + "px" });
    }, M0 = (vt) => parseFloat(getComputedStyle(vt.cards[0].el).paddingLeft) || 0, Lc = (vt, Ft, qe, Qt, me = 0) => {
      ha(vt, qe + me, Qt, (Ft.w ?? e) - me), Ft.places.forEach((ge) => F(ge.it, { x: qe + ge.x, y: Qt + ge.y, w: ge.w, h: ge.h }));
    };
    if (Xe.length && H.length && !J && (d += Jo.floorTop), Br) {
      let vt = 0, Ft = d;
      Xe.forEach((qe) => {
        const Qt = { ...ia(qe, 1, Xt), w: Xt };
        vt && vt + Xt > Lt && (d = Ft + c + Jo.floorTop, vt = 0), Lc(qe, Qt, gt + vt, d), Ft = Math.max(Ft, d + Qt.h), vt += Xt + c;
      }), d = Ft + c;
    } else if (Mo) {
      let vt = [{ x0: 0, x1: Lt, t: d }];
      const Ft = (Qt, me) => Math.max(...vt.filter((ge) => ge.x1 > Qt && ge.x0 < me).map((ge) => ge.t)), qe = (Qt, me, ge) => {
        const te = [];
        vt.forEach((Te) => {
          Te.x1 <= Qt || Te.x0 >= me ? te.push(Te) : (Te.x0 < Qt && te.push({ x0: Te.x0, x1: Qt, t: Te.t }), Te.x1 > me && te.push({ x0: me, x1: Te.x1, t: Te.t }));
        }), te.push({ x0: Qt, x1: me, t: ge }), vt = te.sort((Te, za) => Te.x0 - za.x0);
      };
      Xe.forEach((Qt) => {
        const me = Qt.cards.length + (ja && Qt.cards.length > 1 ? 3 : 0);
        let ge = a ? 2 : Math.min(we, Math.max(ja && Qt.cards.length > 1 ? 2 : 1, me <= 3 ? me : Math.ceil(me / 2)));
        for (; !a && ge > 1 && ge * Xt + (ge - 1) * c + 2 * Kt > Lt; ) ge--;
        let te = null;
        for (let sa = ge; sa >= (a ? ge : 1); sa--) {
          const lr = Math.min(Xt, Math.floor((Lt - 2 * Kt - (sa - 1) * c) / sa)), vn = { ...ia(Qt, sa, lr), w: sa * lr + (sa - 1) * c }, wn = vn.w + 2 * Kt, ji = vn.h + 2 * Kt;
          vt.map((ko) => ko.x0).filter((ko) => ko + wn <= Lt + 0.5).forEach((ko) => {
            const Vs = Ft(ko, ko + wn);
            (!te || Vs < te.t - 0.5) && (te = { cc: sa, inner: lr, bw: wn, h: ji, t: Vs, x: ko });
          });
        }
        if (!te) {
          const sa = Math.min(Xt, Lt - 2 * Kt), lr = ia(Qt, 1, sa);
          te = { cc: 1, inner: sa, bw: sa + 2 * Kt, h: lr.h + 2 * Kt, t: Ft(0, Lt), x: 0 };
        }
        const Te = { ...ia(Qt, te.cc, te.inner), w: te.cc * te.inner + (te.cc - 1) * c }, za = te.bw, ee = te.h, No = te.x, Pr = te.t;
        x0(Qt, gt + No, Pr, za, ee), Lc(Qt, Te, gt + No + Kt, Pr + Kt, M0(Qt)), qe(No, Math.min(Lt, No + za + c), Pr + ee + c);
      }), d = Math.max(...vt.map((Qt) => Qt.t));
    } else {
      const vt = (Ft) => {
        var ge;
        if (!((ge = wt.home) != null && ge.fitTogether) || a) return we;
        const qe = J ? R - c - d : null, Qt = (te) => {
          const Te = Ft.cards.length + (ja && Ft.cards.length > 1 && te >= 2 ? 3 : 0), za = Math.ceil(Te / te);
          return { holes: za * te - Te, rows: za, h: fe(Ft) + za * ue + (za - 1) * c, w: te * Xt + (te - 1) * c };
        }, me = (te) => te.holes === 0 || ta && te.holes === 1 && te.rows > 1;
        for (let te = 1; te <= we; te++) {
          const Te = Qt(te);
          if (me(Te) && Te.h <= (qe ?? Te.w)) return te;
        }
        for (let te = 1; te <= we; te++) {
          const Te = Qt(te);
          if (Te.h <= (qe ?? Te.w)) return te;
        }
        return we;
      };
      Xe.forEach((Ft, qe) => {
        qe && (d += Jo.floorTop);
        const Qt = ia(Ft, vt(Ft), Xt);
        Lc(Ft, { ...Qt, w: Lt }, gt, d), d += Qt.h + c;
      });
    }
    J && (d = Math.max(d, R)), pa.forEach((vt) => vt.remove()), ir.forEach((vt) => vt.remove()), Oe != null && Oe.on || Ol(null), N.style.height = Math.max(0, d - c) + "px", Pl([...S.map((vt) => vt.el), ...H.map((vt) => vt.el), ...sr, ...Xe.flatMap((vt) => vt.cards.map((Ft) => Ft.el))]), Il(!1), t.forEach((vt) => [...vt.el.children].forEach((Ft) => Ft.toggleAttribute("inert", Ro)));
    const Tc = N.querySelector(".tfDash-favs>.activityRows");
    Tc && (Tc.classList.toggle("hcFadeList", !w), Yd(Tc)), requestAnimationFrame(() => u.classList.add("tfBoardReady")), t.forEach((vt) => Nl.observe(vt.el)), We();
  }
  const Ls = () => {
    Tl || (Tl = !0, requestAnimationFrame(() => {
      Tl = !1, Ke();
    }));
  }, Nl = new ResizeObserver(() => {
    ie || Ls();
  });
  function om(t, e, a) {
    const o = a + bo, s = t * a + (t - 1) * bo, c = e * to - Ze, p = Ze / 2, f = bo / 2, d = o / Math.max(1, Math.round(o / (to / 4))), w = to / 4, S = 6;
    let M = "";
    for (let C = 0; C <= t; C++) for (let A = 0; A <= e; A++) {
      const H = C * o - f, F = A * to - p;
      M += "M" + (H - S) + " " + F + "H" + (H + S) + "M" + H + " " + (F - S) + "V" + (F + S);
    }
    return '<svg width="' + s + '" height="' + c + '" viewBox="0 0 ' + s + " " + c + '"><defs><pattern id="tfGridDots" patternUnits="userSpaceOnUse" x="' + -f + '" y="' + -p + '" width="' + d.toFixed(3) + '" height="' + w + '"><circle cx="0" cy="0" r="1.4"></circle><circle cx="' + d.toFixed(3) + '" cy="0" r="1.4"></circle><circle cx="0" cy="' + w + '" r="1.4"></circle><circle cx="' + d.toFixed(3) + '" cy="' + w + '" r="1.4"></circle></pattern></defs><rect class="tfGridDots" x="' + -f + '" y="' + -p + '" width="' + (s + bo) + '" height="' + (c + Ze) + '" fill="url(#tfGridDots)"></rect><path class="tfGridCross" d="' + M + '"></path></svg>';
  }
  function Il(t, e = [], a = /* @__PURE__ */ new Map(), o = 0, s = 1, c = Ei) {
    N.querySelectorAll(".tfEditChips").forEach((S) => {
      (!t || !S.closest(".tfBoardItem")) && S.remove();
    }), N.querySelectorAll(".tfFavHides").forEach((S) => S.remove()), N.querySelectorAll(".tfBoardItem").forEach((S) => [...S.children].forEach((M) => {
      M.classList.contains("tfEditChips") || M.toggleAttribute("inert", t);
    }));
    let p = N.querySelector(".tfBoardCells"), f = N.querySelector(".tfBoardLand");
    if (!t)
      return p == null || p.remove(), f == null || f.remove(), tr(), o;
    const d = _s + If;
    if (p || (p = Object.assign(document.createElement("div"), { className: "tfBoardCells" }), p.setAttribute("aria-hidden", "true"), N.prepend(p)), p.style.top = Tr + "px", p.dataset.size !== s + "x" + d + "x" + c && (p.dataset.size = s + "x" + d + "x" + c, p.innerHTML = om(s, d, c)), o = Math.max(o, Tr + d * to - Ze), e.forEach((S) => {
      const M = S.el;
      !M || M.querySelector(":scope > .tfEditChips") || M.insertAdjacentHTML("beforeend", '<div class="tfEditChips"><span class="tfEditGrip" aria-hidden="true">' + Zi + '</span><button class="tfEditChip" type="button" data-board-more="' + I(S.key) + '" aria-label="' + I(eo(S.key)) + ' options" aria-haspopup="menu">' + Sb + "</button></div>");
    }), ie && a.has(ie.key)) {
      f || (f = Object.assign(document.createElement("div"), { className: "tfBoardLand" }), N.appendChild(f));
      const S = a.get(ie.key);
      Object.assign(f.style, { left: S.x + "px", top: S.y + "px", width: S.w + "px", height: S.h + "px" });
    } else f == null || f.remove();
    const w = N.querySelector(".tfDash-favs.tfBoardItem:not(.tfBoardHidden)");
    if (w) {
      const S = w.getBoundingClientRect();
      w.insertAdjacentHTML("beforeend", '<div class="tfFavHides">' + [...w.querySelectorAll('[data-k^="fav:"]')].map((M) => {
        const C = M.getBoundingClientRect(), A = M.dataset.k.slice(4);
        return '<button class="tfFavHide" type="button" data-fav-hide="' + I(A) + '" aria-label="Hide ' + I(yt(A)) + ' from the dashboard" style="left:' + Math.round(C.right - S.left - 42) + "px;top:" + Math.round(C.top - S.top + (C.height - 32) / 2) + 'px">' + hu + "</button>";
      }).join("") + "</div>");
    }
    return o;
  }
  let Fl = "";
  function Wl(t) {
    Da = t, t || (ie = null, er = ar = !1, tr()), Ke(), t ? (Fl = JSON.stringify(wt), Zn(Zt, "Edit custom dashboard", null)) : Fl && JSON.stringify(wt) !== Fl && Ea("Changes saved");
  }
  function Pi(t, e) {
    var ce, Xe, ta, ja, Mo, Br;
    tr();
    const a = nn.get(t), { n: o } = sn(N.clientWidth), s = le(), c = s.spans[t] ?? (Qa(t) ? 1 : 2);
    if (!a) return;
    const p = a.cols >= o, f = (Kt, fe, ia) => '<button type="button" role="menuitem" data-board-act="' + Kt + '"' + (ia ? " disabled" : "") + ">" + fe + "</button>", d = Object.assign(document.createElement("div"), { className: "tfBoardMenu" });
    d.setAttribute("role", "menu"), d.setAttribute("aria-label", eo(t) + " options");
    const w = N.querySelector('.tfDashTiles > [data-k="' + CSS.escape(t) + '"]'), S = Od(t), M = Lr(t), C = '<div class="tfHeight" role="group" aria-label="Height"><span class="tfHeightLabel" aria-hidden="true">Height</span><div class="tfHeightTabs">' + Rd.map((Kt, fe) => '<button type="button" role="menuitemradio" aria-checked="' + (fe + 1 === M) + '" aria-label="' + Kt + ", " + (fe + 1) + (fe ? " rows" : " row") + '" data-board-act="h:' + (fe + 1) + '"' + (fe < S ? "" : " disabled") + ">" + Kt + "</button>").join("") + "</div></div>", A = Ff.includes(t) || Qa(t) ? '<div class="tfHeight tfWidth" role="group" aria-label="Width"><span class="tfHeightLabel" aria-hidden="true">Width</span><div class="tfHeightTabs">' + Wf.map((Kt, fe) => '<button type="button" role="menuitemradio" aria-checked="' + (fe + 1 === c) + '" aria-label="' + Kt + ", " + Cs(fe + 1) + (fe ? " columns" : " column") + '" data-board-act="w:' + (fe + 1) + '"' + (Cs(fe + 1) <= o ? "" : " disabled") + ">" + Kt + "</button>").join("") + "</div></div>" : "", H = t === "radar" ? '<div class="tfHeight tfSource" role="group" aria-label="Source"><span class="tfHeightLabel" aria-hidden="true">Source</span><div class="tfSourceList">' + hl().map(([Kt, fe]) => '<button type="button" role="menuitemradio" aria-checked="' + (Kt === gi()) + '" data-board-act="src:' + I(Kt) + '">' + I(fe) + "</button>").join("") + "</div></div>" : "", F = Qa(t) || t === "areas" && M > 1 ? ((ce = s.opts[t]) == null ? void 0 : ce.show) || "callout" : null, P = F ? '<div class="tfHeight tfWidth tfShow" role="group" aria-label="Show"><span class="tfHeightLabel" aria-hidden="true">Show</span><div class="tfHeightTabs">' + [["callout", "Callout"], ["devices", "Devices"]].map(([Kt, fe]) => '<button type="button" role="menuitemradio" aria-checked="' + (Kt === F) + '" data-board-act="show:' + Kt + '">' + fe + "</button>").join("") + "</div></div>" : "", L = F === "devices" && Qa(t) ? ((Xe = s.opts[t]) == null ? void 0 : Xe.status) || "off" : null, J = L ? '<div class="tfHeight tfWidth tfShow" role="group" aria-label="Status"><span class="tfHeightLabel" aria-hidden="true">Status</span><div class="tfHeightTabs">' + [["off", "Off"], ["on", "On"]].map(([Kt, fe]) => '<button type="button" role="menuitemradio" aria-checked="' + (Kt === L) + '" data-board-act="status:' + Kt + '">' + fe + "</button>").join("") + "</div></div>" : "", rt = F === "callout" && Qa(t) ? Li(t) : null, Q = rt && ((ta = wt.areaMain) == null ? void 0 : ta[rt.id]), R = rt ? '<div class="tfHeight tfWidth" role="group" aria-label="Callout"><span class="tfHeightLabel" aria-hidden="true">Callout</span><select class="settingsSelect tfCalloutPick" aria-label="' + I(rt.name) + ' callout" data-callout-area="' + I(rt.id) + '"><option value="">Automatic</option>' + Cr(rt).map((Kt) => '<option value="' + I(Kt) + '"' + (Kt === Q ? " selected" : "") + ">" + I(Ar(rt, Kt) + " · " + Ae(Kt)) + "</option>").join("") + "</select></div>" : "", gt = Qa(t) ? Li(t) : null, Lt = gt ? (() => {
      var ir;
      const Kt = on(gt), fe = Kt.filter((sr) => sr.kind === "control"), ia = ((ir = wt.areaSlots) == null ? void 0 : ir[gt.id]) || [], pa = (sr) => '<option value="">Automatic</option><option value="none"' + (sr === "none" ? " selected" : "") + ">None</option>" + fe.map((ha) => '<option value="' + I(ha.key) + '"' + (sr === ha.key ? " selected" : "") + ">" + I(ha.label + " · " + ha.value) + "</option>").join("") + Pt(gt).map((ha) => '<option value="id:' + I(ha) + '"' + (sr === "id:" + ha ? " selected" : "") + ">" + I(Ar(gt, ha) + " · " + Ae(ha)) + "</option>").join("");
      return '<div class="tfHeight tfWidth tfSlots" role="group" aria-label="Devices"><span class="tfHeightLabel" aria-hidden="true">Devices</span>' + [...Array(Po(t))].map((sr, ha) => '<label class="tfSlotRow"><span>Slot ' + (ha + 1) + '</span><select class="settingsSelect tfCalloutPick" aria-label="' + I(gt.name) + " slot " + (ha + 1) + '" data-slot-area="' + I(gt.id) + '" data-slot="' + ha + '">' + pa(ia[ha] || "") + "</select></label>").join("") + "</div>";
    })() : "";
    d.innerHTML = C + A + P + R + J + Lt + H + (t === "energy" ? f("graph", (((ja = s.opts.energy) == null ? void 0 : ja.graph) || "above") === "above" ? "Graph below" : "Graph above") : "") + f("left", "Move left", p || a.col === 0) + f("right", "Move right", p || a.col + a.cols >= o) + f("up", "Move up", a.row <= 0) + f("down", "Move down") + (w ? f("remove", "Remove") : f("hide", "Hide")), N.appendChild(d), d.querySelectorAll("[data-slot-area]").forEach((Kt) => Kt.addEventListener("change", () => {
      var ir;
      const fe = Kt.dataset.slotArea, ia = { ...wt.areaSlots || {} }, pa = [...ia[fe] || []];
      for (pa[Number(Kt.dataset.slot)] = Kt.value; pa.length && !pa[pa.length - 1]; ) pa.pop();
      pa.length ? ia[fe] = pa : delete ia[fe], wt = { ...wt, areaSlots: ia }, Sa(), Ee(), Ke(), Pi(t, e), (ir = ye == null ? void 0 : ye.menu.querySelector('[data-slot="' + Kt.dataset.slot + '"]')) == null || ir.focus();
    })), (Mo = d.querySelector("[data-callout-area]")) == null || Mo.addEventListener("change", (Kt) => {
      var pa;
      const fe = Kt.target, ia = { ...wt.areaMain || {} };
      fe.value ? ia[fe.dataset.calloutArea] = fe.value : delete ia[fe.dataset.calloutArea], wt = { ...wt, areaMain: ia }, Sa(), Ee(), Ke(), Pi(t, e), (pa = ye == null ? void 0 : ye.menu.querySelector("[data-callout-area]")) == null || pa.focus();
    });
    const Ht = N.getBoundingClientRect(), pt = Zt.classList.contains("open") && !vo, _t = d.offsetWidth, zt = 8, Xt = pt ? Math.min(N.clientWidth, Zt.getBoundingClientRect().left - Ht.left - zt) : N.clientWidth, ue = a.x + a.w + zt + _t <= Xt, we = a.x - zt - _t >= 0, Jt = ue ? a.x + a.w + zt : we ? a.x - zt - _t : Math.min(a.x + a.w - _t, Xt - _t);
    Object.assign(d.style, { left: Math.max(0, Jt) + "px", top: (ue || we ? a.y : a.y + a.h + zt) + "px" }), ye = { key: t, menu: d, opener: e }, (Br = d.querySelector("button:not([disabled])")) == null || Br.focus();
  }
  function tr(t) {
    if (!ye) return;
    const { menu: e, opener: a } = ye;
    ye = null, e.remove(), t && (a == null || a.focus());
  }
  const dn = () => Object.fromEntries([...nn].map(([t, e]) => [t, { col: e.col, row: e.row }]));
  function rm(t, e) {
    var w, S, M, C;
    if (e === "remove") {
      tr(), nm(t);
      return;
    }
    const a = wt, o = le(), s = dn(), c = s[t] || { col: 0, row: 0 };
    e.startsWith("w:") && (o.spans = { ...o.spans, [t]: e === "w:full" ? "full" : Number(e.slice(2)) }), e.startsWith("h:") && (o.opts = { ...o.opts, [t]: { ...o.opts[t] || {}, h: Number(e.slice(2)), tall: void 0 } }), e.startsWith("status:") && (o.opts = { ...o.opts, [t]: { ...o.opts[t] || {}, status: e.slice(7) } }), e.startsWith("show:") && (o.opts = { ...o.opts, [t]: { ...o.opts[t] || {}, show: e.slice(5) } }), e.startsWith("src:") && (o.opts = { ...o.opts, radar: { ...o.opts.radar || {}, source: e.slice(4) } }), e === "graph" && (o.opts = { ...o.opts, energy: { ...o.opts.energy || {}, graph: (((w = o.opts.energy) == null ? void 0 : w.graph) || "above") === "above" ? "below" : "above" } }), e === "left" && (s[t] = { ...c, col: c.col - 1 }), e === "right" && (s[t] = { ...c, col: c.col + 1 }), e === "up" && (s[t] = { ...c, row: c.row - 1 }), e === "down" && (s[t] = { ...c, row: c.row + 1 }), e === "hide" && (o.hidden = [.../* @__PURE__ */ new Set([...o.hidden, t])]), ["left", "right", "up", "down"].includes(e) && (ie = { key: t, col: s[t].col, row: s[t].row }), Un(o, s), ie && (Ke(), ie = null, Un(le(), dn()));
    const p = /^([hw]|show|status|src):/.test(e) || e === "graph", f = ye == null ? void 0 : ye.opener, d = p && !Ue() && (ye == null ? void 0 : ye.menu.querySelector('[data-board-act="' + CSS.escape(e) + '"]'));
    if (d) {
      const A = ye;
      d.parentElement.querySelectorAll("[aria-checked]").forEach((H) => H.setAttribute("aria-checked", String(H === d))), setTimeout(() => {
        var H;
        ye === A && (Pi(t, f), (H = ye == null ? void 0 : ye.menu.querySelector('[data-board-act="' + CSS.escape(e) + '"]')) == null || H.focus());
      }, Ve.tabs.dur);
    } else tr();
    e === "graph" && (Oa.delete("dash:energy"), Ee()), e.startsWith("src:") && ((S = Fe == null ? void 0 : Fe.get("radar")) == null || S.refresh(), Ie == null || Ie.refresh()), (e.startsWith("h:") && t.includes(".") || /^[hw]:/.test(e) && Qa(t)) && Ee(), Ke(), p && !d ? (Pi(t, f), (M = ye == null ? void 0 : ye.menu.querySelector('[data-board-act="' + CSS.escape(e) + '"]')) == null || M.focus()) : p || (e !== "hide" ? (C = N.querySelector('[data-board-more="' + CSS.escape(t) + '"]')) == null || C.focus() : Ea(eo(t) + " hidden", Rs(a)));
  }
  const Kd = (t) => {
    var e;
    return wr.includes(t) && !(((e = wt.dash) == null ? void 0 : e.cells) || {})[t] ? " added" : " put back";
  };
  function ql(t) {
    const e = le(), a = eo(t) + Kd(t);
    ln({ ...e, hidden: e.hidden.filter((o) => o !== t) }), Ke(), Ea(a);
  }
  const Ts = () => le().tiles || [...N.querySelectorAll(".tfDashTiles > [data-k]")].map((t) => t.dataset.k).filter((t) => !le().hidden.includes(t));
  function Xd(t, e) {
    const a = le();
    Un({ ...a, tiles: t, hidden: a.hidden.filter((o) => !o.includes(".")) }, e), Ee(), We();
  }
  const Jd = (t) => {
    Xd([...Ts().filter((e) => e !== t), t], dn()), Ea(eo(t) + " added"), cm(t);
  }, nm = (t) => {
    const e = wt, a = dn();
    delete a[t], Xd(Ts().filter((o) => o !== t), a), Ea(eo(t) + " removed", Rs(e));
  };
  let Vl = 0;
  function Ea(t, e = null, a = null) {
    var f;
    const o = l("toast");
    if (!o) return;
    if (q1(o, t), e) {
      const d = Object.assign(document.createElement("button"), { type: "button", className: "toastAction", textContent: "Undo" });
      d.addEventListener("click", () => {
        clearTimeout(Vl), o.classList.remove("show", "withAction"), e();
      }), o.appendChild(d);
    }
    const s = u.getBoundingClientRect(), c = (f = r.querySelector(".bottomNav")) == null ? void 0 : f.getBoundingClientRect(), p = Zt.classList.contains("open") && !vo ? Math.min(s.right, Zt.getBoundingClientRect().left) : s.right;
    o.style.left = (s.left + p) / 2 + "px", o.style.bottom = (c != null && c.height ? window.innerHeight - c.top + 12 : 26) + "px", o.classList.add("tfToast", "show"), o.classList.toggle("withAction", !!e), V1(o), clearTimeout(Vl), Vl = setTimeout(() => o.classList.remove("show", "withAction"), a ?? (e ? 5e3 : Ve.confirm.stay));
  }
  const im = 700, sm = 1e3, Ba = Object.assign(document.createElement("div"), { className: "tfTooltip", hidden: !0 });
  Ba.setAttribute("role", "tooltip"), Ba.setAttribute("aria-hidden", "true"), u.appendChild(Ba);
  let Ri = null, Hi = 0, pn = 0, Qd = -1 / 0;
  const jl = (t) => {
    if (t.nodeType !== 1) return !1;
    const e = getComputedStyle(t);
    return e.textOverflow === "ellipsis" && t.scrollWidth > t.clientWidth + 1 || e.webkitLineClamp !== "none" && t.scrollHeight > t.clientHeight + 1;
  }, lm = (t) => {
    for (let e = t; e && e !== u; e = e.parentElement) if (jl(e)) return e;
    return null;
  };
  function Ds(t, e) {
    clearTimeout(Hi), clearTimeout(pn);
    const a = () => {
      if (!t.isConnected) return;
      Ri = t, Ba.textContent = e, Ba.hidden = !1;
      const o = t.getBoundingClientRect(), s = Ba.getBoundingClientRect(), c = o.top - s.height - 8 >= 8 ? o.top - s.height - 8 : o.bottom + 8;
      Ba.style.left = Math.max(8, Math.min(window.innerWidth - s.width - 8, o.left + o.width / 2 - s.width / 2)) + "px", Ba.style.top = c + "px";
    };
    !Ba.hidden || performance.now() - Qd < sm ? a() : Hi = setTimeout(a, im);
  }
  function Es() {
    clearTimeout(Hi), clearTimeout(pn), Ba.hidden || (Qd = performance.now()), Ba.hidden = !0, Ri = null;
  }
  r.addEventListener("pointerover", (t) => {
    var o, s;
    if (t.pointerType === "touch") return;
    if (Ba.contains(t.target)) {
      clearTimeout(pn);
      return;
    }
    const e = (s = (o = t.target).closest) == null ? void 0 : s.call(o, ".tfAreaPick");
    if (e) {
      e !== Ri ? Ds(e, e.getAttribute("aria-label")) : clearTimeout(pn);
      return;
    }
    const a = lm(t.target);
    if (a && oe.names === "scroll" && a.matches(Bs)) {
      zl(a);
      return;
    }
    if (a) {
      a !== Ri ? Ds(a, a.textContent.trim()) : clearTimeout(pn);
      return;
    }
    clearTimeout(Hi), clearTimeout(pn), pn = setTimeout(Es, 120);
  }), r.addEventListener("focusin", (t) => {
    var o;
    const e = t.target;
    if (!((o = e.matches) != null && o.call(e, ":focus-visible"))) return;
    if (e.classList.contains("tfAreaPick")) {
      Ds(e, e.getAttribute("aria-label"));
      return;
    }
    let a = [e, ...e.querySelectorAll("*")].filter(jl);
    oe.names === "scroll" && (a.filter((s) => s.matches(Bs)).forEach(zl), a = a.filter((s) => !s.matches(Bs))), a.length && Ds(e, a.map((s) => s.textContent.trim()).join(" · "));
  }), r.addEventListener("focusout", (t) => {
    t.target === Ri && Es();
  }), r.addEventListener("keydown", (t) => {
    t.key === "Escape" && !Ba.hidden && (t.stopPropagation(), Es());
  }, !0), window.addEventListener("scroll", () => {
    (!Ba.hidden || Hi) && Es();
  }, { capture: !0, passive: !0 });
  const Bs = ".activityRowName,.activityRowMeta", Ps = /* @__PURE__ */ new WeakSet();
  function zl(t) {
    var a;
    if (oe.names !== "scroll" || Ps.has(t) || t.closest("[inert]") || (a = window.matchMedia) != null && a.call(window, "(prefers-reduced-motion: reduce)").matches) return;
    Ps.add(t);
    const e = () => Promise.all([t.closest(".hcAreaPanel"), t.closest(".panelExpanded")].filter(Boolean).flatMap((o) => o.getAnimations()).map((o) => o.finished.catch(() => {
    })));
    setTimeout(async () => {
      await e();
      const o = t.isConnected && !t.closest("[inert]") ? t.scrollWidth - t.clientWidth : 0;
      if (o < 2) {
        Ps.delete(t);
        return;
      }
      const s = o / 30 * 1e3, c = s + 1e3 + s;
      t.style.textOverflow = "clip";
      const p = t.animate([
        { textIndent: "0px", offset: 0, easing: "ease-in-out" },
        { textIndent: -o + "px", offset: s / c },
        { textIndent: -o + "px", offset: (1e3 + s) / c, easing: "ease-in-out" },
        { textIndent: "0px", offset: 1 }
      ], { duration: c });
      p.onfinish = p.oncancel = () => {
        t.style.textOverflow = "", Ps.delete(t);
      };
    }, 600);
  }
  const tp = new IntersectionObserver((t) => t.forEach((e) => {
    e.isIntersecting && !e.target.closest("[inert]") && (tp.unobserve(e.target), zl(e.target));
  }), { threshold: 1 });
  let Gl = !1;
  new MutationObserver(() => {
    Gl || oe.names !== "scroll" || (Gl = !0, setTimeout(() => {
      Gl = !1, r.querySelectorAll(Bs).forEach((t) => {
        !t.dataset.glided && jl(t) && (t.dataset.glided = "1", tp.observe(t));
      });
    }, 300));
  }).observe(r, { childList: !0, subtree: !0 });
  const Rs = (t) => () => {
    wt = t, Sa(), Ee(), Ke(), We();
  };
  function cm(t) {
    const e = () => N.querySelector('.tfDashTiles > [data-k="' + CSS.escape(t) + '"]');
    setTimeout(() => {
      var p;
      const a = e();
      if (!a) return;
      const o = (p = window.matchMedia) == null ? void 0 : p.call(window, "(prefers-reduced-motion: reduce)").matches, s = a.getBoundingClientRect();
      (s.top < 0 || s.bottom > window.innerHeight) && a.scrollIntoView({ behavior: o ? "auto" : "smooth", block: "center" });
      const c = (f) => "0 0 0 4px color-mix(in srgb,var(--primary) " + f + "%,transparent),0 0 24px color-mix(in srgb,var(--primary) " + f + "%,transparent)";
      a.animate([{ boxShadow: c(55) }, { boxShadow: c(0) }], { duration: 1500, easing: o ? "steps(1, end)" : "ease-out" });
    }, dm(t) ? 260 : 0);
  }
  function dm(t) {
    const e = nn.get(t);
    if (!e || !Zt.classList.contains("open") || vo) return !1;
    const { n: a, w: o } = sn(N.clientWidth), s = Zt.getBoundingClientRect().left - N.getBoundingClientRect().left, c = (d) => d * (o + bo) + e.cols * o + (e.cols - 1) * bo <= s;
    if (c(e.col)) return !1;
    const p = /* @__PURE__ */ new Set();
    nn.forEach((d, w) => {
      if (w !== t) for (let S = d.row; S < d.row + d.rows; S++) for (let M = d.col; M < d.col + d.cols; M++) p.add(M + "," + S);
    });
    const f = (d, w) => {
      for (let S = w; S < w + e.rows; S++) for (let M = d; M < d + e.cols; M++) if (p.has(M + "," + S)) return !1;
      return !0;
    };
    for (let d = 0; d <= _s; d++) for (let w = 0; w + e.cols <= a && c(w); w++)
      if (f(w, d))
        return Un(le(), { ...dn(), [t]: { col: w, row: d } }), Ke(), !0;
    return !1;
  }
  const ep = /^(light|switch|cover|climate|fan|lock|valve|media_player|humidifier|vacuum|scene|script|alarm_control_panel|water_heater|input_boolean)\./, ap = [["page", "Page"], ["cards", "Cards"], ["areas", "Areas"], ["favs", "Favourites"]];
  let Yn = "page";
  const pm = (t, e) => '<section class="hcRowsCard hcTrayList">' + t.map(([a, o]) => '<button class="hcRow hcConfigRow" type="button" ' + e + '="' + a + '"><span class="hcRowText"><span class="hcRowName">' + I(o) + '</span></span><span class="hcRowEnd">' + ad + "</span></button>").join("") + "</section>", Zn = (t, e, a, o) => {
    t.classList.toggle("hcTrayIn", !!a), t.querySelector(".tfTrayHead .activityTitle").textContent = a ? o : e, t.querySelector(".tfTrayInner").scrollTop = 0;
  }, hm = '<button class="back hcTrayBack" type="button" data-tray-back aria-label="Back">' + Zc + "</button>", um = (t) => t.matches('[data-tray="welcome"],[data-tray="phone"]') ? "page" : t.querySelector("[data-room-add]") ? "areas" : t.querySelector('[data-tray="favs"]') ? "favs" : "cards";
  function $l(t = !1) {
    const e = Zt.querySelector(".tfTrayInner"), a = Zt.querySelector(".hcTrayTabs"), o = a.querySelector(".rubberIndicator");
    let s = !0;
    e.querySelectorAll(":scope>.tfTraySection").forEach((p) => {
      p.hidden = um(p) !== Yn, p.classList.toggle("hcFirst", !p.hidden && s), p.hidden || (s = !1);
    }), a.querySelectorAll("[data-tray-tab]").forEach((p) => {
      const f = p.dataset.trayTab === Yn;
      p.classList.toggle("active", f), p.setAttribute("aria-selected", String(f));
    });
    const c = a.querySelector(".tab.active");
    c != null && c.offsetWidth && (o.style.transition = "none", t ? Ki(o, o.offsetLeft, o.offsetWidth, c.offsetLeft, c.offsetWidth) : (o.style.left = c.offsetLeft + "px", o.style.width = c.offsetWidth + "px"));
  }
  const Zt = Object.assign(document.createElement("aside"), { className: "tfEditTray" });
  Zt.setAttribute("aria-label", "Edit custom dashboard"), Zt.innerHTML = '<button class="tfTrayTuck" type="button" data-tray-tuck></button><div class="tfTrayInner"><div class="tfTrayHead"><div class="activityTitle">Edit custom dashboard</div><button class="pill" type="button" data-tray-done>Done</button></div><div class="tabs rubberTabs hcTrayTabs" role="tablist" aria-label="Edit custom dashboard"><div class="rubberIndicator" aria-hidden="true"></div>' + ap.map(([t, e], a) => '<button class="tab segBtn' + (a ? "" : " active") + '" type="button" role="tab" aria-selected="' + !a + '" data-tray-tab="' + t + '">' + e + "</button>").join("") + '</div><section class="tfTraySection" data-tray="welcome"></section><section class="tfTraySection" data-tray="cards"></section><section class="tfTraySection" data-tray="weather"></section><section class="tfTraySection"><div class="sectionLabel">Tiles</div><p class="tfTrayNote">Remove a tile from its ⋯.</p><button class="pill tfTrayAdd hcAddBtn" type="button" data-tile-add aria-expanded="false">' + Js + '<span>Add tile</span></button><div class="tfTrayPick" data-pick="tiles" hidden><input class="addInput" type="search" placeholder="Search devices" aria-label="Search devices" autocomplete="off" data-tile-search><ul class="tfTrayList" data-tray="tilepick"></ul></div></section><section class="tfTraySection"><div class="sectionLabel">Areas</div><p class="tfTrayNote">Which areas the Areas card shows. Drag to change their order, here and on Home.</p><button class="pill tfTrayAdd hcAddBtn" type="button" data-room-add aria-expanded="false">' + Js + '<span>Add area</span></button><ul class="tfTrayList" data-tray="roompick" hidden></ul><ul class="tfTrayList hcHeList" data-tray="areas"></ul></section><section class="tfTraySection" data-tray="phone"></section><section class="tfTraySection"><div class="sectionLabel">Favourites</div><ul class="tfTrayList" data-tray="favs"></ul><button class="pill tfTrayAdd hcAddBtn" type="button" data-fav-add aria-expanded="false">' + Js + '<span>Add favourite</span></button><div class="tfTrayPick" data-pick="favs" hidden><input class="addInput" type="search" placeholder="Search devices" aria-label="Search devices" autocomplete="off" data-fav-search><ul class="tfTrayList" data-tray="pick"></ul></div><div class="toggleRow tfTraySuggest" data-tray="favtitle"></div><div class="toggleRow tfTraySuggest" data-tray="suggest"></div></section></div>', u.appendChild(Zt);
  let vo = !1, er = !1, ar = !1, Oi = !1, va = null, or = !1;
  const Ul = {}, wo = (t, e) => {
    if (Ul[t] === e) return;
    Ul[t] = e;
    const a = Zt.querySelector('[data-tray="' + t + '"]');
    a.innerHTML = e, Za(a);
  }, Yl = (t, e) => '<span class="tfTrayName"><span class="activityRowName">' + I(yt(t)) + '</span><span class="activityRowMeta">' + I(e) + "</span></span>", fm = (t, e, a) => '<li class="tfTrayFav' + (e ? " off" : "") + '" data-tray-fav="' + I(t) + '"><span class="tfTrayGrip" aria-hidden="true">' + Zi + '</span><span class="tfIcon"' + Se(t, Ka(t)) + "></span>" + Yl(t, e ? "Hidden" + (Ce.get(t) ? " · " + Ce.get(t) : "") : Ce.get(t) || Ae(t)) + '<button class="tfTrayBtn" type="button" data-fav-eye="' + I(t) + '" aria-pressed="' + !e + '" aria-label="' + (e ? "Show " : "Hide ") + I(yt(t)) + ' on the dashboard">' + (e ? hu : _b) + "</button>" + (a ? '<button class="tfTrayBtn" type="button" data-fav-remove="' + I(t) + '" aria-label="Remove ' + I(yt(t)) + ' from favourites">' + td + "</button>" : "<span></span>") + "</li>";
  function Zl(t, e, a, o) {
    const s = t.trim().toLowerCase().split(/\s+/).filter(Boolean);
    return Object.keys(k).filter((p) => e(p) && !a.has(p) && k[p].state !== "unavailable").filter((p) => {
      const f = (yt(p) + " " + (Ce.get(p) || "") + " " + p).toLowerCase();
      return s.every((d) => f.includes(d));
    }).sort((p, f) => (Ce.get(p) || "~").localeCompare(Ce.get(f) || "~") || yt(p).localeCompare(yt(f))).slice(0, 40).map((p) => '<li><button class="tfTrayPickItem" type="button" ' + o + '="' + I(p) + '"><span class="tfIcon"' + Se(p, Ka(p)) + "></span>" + Yl(p, Ce.get(p) || "—") + "</button></li>").join("") || '<li class="tfTrayNote">Nothing matches.</li>';
  }
  const mm = "https://www.home-assistant.io/dashboards/", op = {
    welcome: ["Welcome message", "<p>Shows a <strong>greeting</strong> above your home's name: good morning, afternoon or evening, then your name.</p>"],
    weather: ["Weather", "<p>The forecast card: now, the next hours in a sentence and the week ahead. Its <strong>Now</strong> opens the Weather page.</p>"],
    energy: ["Energy today", "<p>What your home has used and made today, hour by hour, with <strong>Electricity</strong>, <strong>Solar</strong>, <strong>Gas</strong> and <strong>Water</strong> under it. From your Energy dashboard.</p>"],
    favs: ["Favourite entities", "<p>The devices you use most, at the top of Home.</p><ul><li><strong>Drag</strong> one to change the order</li><li>Press <strong>×</strong> to take it off</li></ul>"],
    suggest: ["Suggested entities", "<p>Fills Favourites with devices you often use, after your own. They change as you use your home.</p>"],
    sums: ["Summaries", "<p>Each summary sums up one kind of thing across your home, like <strong>Lights</strong>: how many are on.</p><ul><li>Switch one off to hide it</li><li><strong>Drag</strong> one to change the order</li></ul>"]
  }, Le = Object.assign(document.createElement("aside"), { className: "tfEditTray hcHomeTray" });
  Le.setAttribute("aria-label", "Edit Home page"), Le.toggleAttribute("inert", !0);
  let Ro = !1, ao = !1, Kl = "", Xl = null, Kn = "page";
  function Jl(t, e) {
    const a = Le.querySelector(".hcTrayTabs"), o = a == null ? void 0 : a.querySelector(".rubberIndicator"), s = a == null ? void 0 : a.querySelector(".tab.active");
    if (!(s != null && s.offsetWidth)) {
      requestAnimationFrame(() => {
        var c;
        return ((c = Le.querySelector(".hcTrayTabs .tab.active")) == null ? void 0 : c.offsetWidth) && Jl(t, e);
      });
      return;
    }
    o.style.transition = "none", t && e ? Ki(o, e.left, e.width, s.offsetLeft, s.offsetWidth) : (o.style.left = s.offsetLeft + "px", o.style.width = s.offsetWidth + "px");
  }
  const hn = (t) => '<button class="hcInfoBtn" type="button" data-info="' + t + '" aria-expanded="false" aria-label="About ' + I(op[t][0]) + '">' + ed + "</button>", Va = (t, e, a) => '<button class="switch' + (t ? " on" : "") + '" type="button" role="switch" aria-checked="' + t + '" aria-label="' + I(e) + '" ' + a + "></button>", Ql = (t) => '<button class="tfTrayBtn hcHeGrip" type="button" data-he-grip aria-label="Move ' + I(t) + '. Use the up and down arrows">' + Zi + "</button>", rp = () => {
    var t;
    return ((t = wt.home) == null ? void 0 : t.sumsWidth) === "fit";
  }, tc = () => {
    var t;
    return ((t = wt.home) == null ? void 0 : t.areaShow) || "callout";
  }, np = () => {
    var t;
    return ((t = wt.home) == null ? void 0 : t.areaStatus) || "off";
  }, Hs = () => {
    var t;
    return ((t = wt.home) == null ? void 0 : t.favsAs) === "strip";
  }, un = (t, e, a, o) => '<div class="hcHeLine hcHeChoiceLine"><span class="activityRowName">' + t + '</span><div class="themeChoice hcHeChoice" role="group" aria-label="' + I(t) + '">' + o.map(([s, c]) => '<button class="wxLayoutBtn" type="button" ' + e + '="' + s + '" aria-pressed="' + (a === s) + '">' + c + "</button>").join("") + "</div></div>", ip = () => ks(!0).filter((t) => Ui[t.key]).map((t) => t.key);
  function fn() {
    var d, w, S, M, C, A, H;
    if (!Ro) return;
    const t = da(), e = (F) => '<li class="hcHeRow" data-he-id="' + I(F) + '">' + Ql(yt(F)) + '<span class="tfIcon"' + Se(F, Ka(F)) + "></span>" + Yl(F, Ce.get(F) || Ae(F)) + '<button class="tfTrayBtn" type="button" data-he-remove="' + I(F) + '" aria-label="Take ' + I(yt(F)) + ' off Favourites">' + td + "</button></li>", a = (F) => {
      const P = Ui[F];
      return '<li class="hcHeRow hcHeSum" data-he-id="' + I(F) + '"' + (P.colour && Ur(P.colour) ? ' style="' + Ur(P.colour).slice(1) + '"' : "") + ">" + Ql(P.name) + '<span class="tfIcon"' + Se("", P.icon, P.name) + '></span><span class="activityRowName">' + I(P.name) + "</span>" + Va(yl(F), P.name, 'data-he-sum="' + I(F) + '"') + "</li>";
    }, o = ((d = Le.querySelector("[data-he-search]")) == null ? void 0 : d.value) || "", s = [["page", "Page"], ["favs", "Favourites"], ["sums", "Summaries"], ["areas", "Areas"]], c = new Set(((w = wt.home) == null ? void 0 : w.areasOff) || []), p = (F) => '<li class="hcHeRow" data-he-id="' + I(F.id) + '">' + Ql(F.name) + '<span class="tfIcon"><span class="tfAreaGlyph"' + Se("area:" + F.id, F.icon || "mdi:texture-box", F.name) + '></span></span><span class="activityRowName">' + I(F.name) + "</span>" + Va(!c.has(F.id), "Show " + F.name + " on Home", 'data-he-area="' + I(F.id) + '"') + "</li>", f = {
      page: '<div class="hcHeLine"><span class="activityRowName">Welcome message</span>' + hn("welcome") + Va(Ll(), "Welcome message", "data-he-welcome") + "</div>" + // the weather card and Energy today, where the house has them
      (Ti() ? '<div class="hcHeLine"><span class="activityRowName">Weather</span>' + hn("weather") + Va(!!((S = wt.home) != null && S.weather), "Weather", 'data-he-card="weather"') + "</div>" : "") + (go != null && go.length ? '<div class="hcHeLine"><span class="activityRowName">Energy today</span>' + hn("energy") + Va(!!((M = wt.home) != null && M.energy), "Energy today", 'data-he-card="energy"') + "</div>" : "") + un("Cards", "data-he-cards-as", $d(), [["stacked", "Stacked"], ["rows", "Rows"]]) + '<hr class="hcHeRule"><div class="hcHeLine"><span class="activityRowName">Group by floor</span>' + Va(Qo("byFloor"), "Group by floor", 'data-he-flag="byFloor"') + "</div>" + un("Layout", "data-he-area-layout", Hl(), [["rows", "Rows"], ["columns", "Columns"], ["bento", "Bento"]]) + (Hl() === "bento" ? '<div class="hcHeLine"><span class="activityRowName">Floors as boxes</span>' + Va(Qo("bentoBoxes"), "Floors as boxes", 'data-he-flag="bentoBoxes"') + '</div><div class="hcHeLine"><span class="activityRowName">Mixed sizes</span>' + Va(Qo("bentoMixed"), "Mixed sizes", 'data-he-flag="bentoMixed"') + "</div>" : "") + un("Area cards", "data-he-area-size", Gd(), [["s", "Small"], ["m", "Medium"], ["l", "Large"]]) + // the areas' callout (the big reading) or their devices' icons in its place, and then their reading as a status
      // under the name, as the custom dashboard's ⋯ has them (Matt, 8 Dec)
      un("Show", "data-he-area-show", tc(), [["callout", "Callout"], ["devices", "Devices"]]) + (tc() === "devices" ? un("Status", "data-he-area-status", np(), [["off", "Off"], ["on", "On"]]) : "") + // Fit together (Matt, 17 Nov): the areas as a neat block, not spread over every column that fits
      '<div class="hcHeLine"><span class="activityRowName">Fit together</span>' + Va(!!((C = wt.home) != null && C.fitTogether), "Fit together", "data-he-fit") + "</div>",
      favs: '<div class="hcHeLine"><span class="activityRowName">Show favourites</span>' + Va(((A = wt.home) == null ? void 0 : A.favs) !== !1, "Show favourites", 'data-he-card="favs"') + '</div><hr class="hcHeRule"><div class="hcHeLabel"><span class="activityRowName">Favourite entities</span>' + hn("favs") + "</div>" + un("Show as", "data-he-favs-as", Hs() ? "strip" : "card", [["card", "Card"], ["strip", "Strip"]]) + (Hs() ? "" : '<div class="hcHeLine"><span class="activityRowName">Title</span>' + Va(Qo("favsTitle"), "Title", 'data-he-flag="favsTitle"') + "</div>") + '<ul class="tfTrayList hcHeList" data-he-list="favs">' + (t.map(e).join("") || '<li class="tfTrayNote">No favourites yet.</li>') + '</ul><button class="pill tfTrayAdd hcAddBtn" type="button" data-he-add aria-expanded="' + ao + '">' + Js + '<span>Add favourite</span></button><div class="tfTrayPick" data-he-pick' + (ao ? "" : " hidden") + '><input class="addInput" type="search" placeholder="Search devices" aria-label="Search devices" autocomplete="off" data-he-search value="' + I(o) + '"><ul class="tfTrayList">' + (ao ? Zl(o, (F) => ep.test(F), new Set(t), "data-he-pick-id") : "") + '</ul></div><hr class="hcHeRule"><div class="hcHeLine"><span class="activityRowName">Suggested entities</span>' + hn("suggest") + Va(Gn(), "Suggested entities", "data-he-suggest") + "</div>",
      sums: '<div class="hcHeLine"><span class="activityRowName">Show summaries</span>' + hn("sums") + Va(((H = wt.home) == null ? void 0 : H.sums) !== !1, "Show summaries", 'data-he-card="sums"') + "</div>" + un("Width", "data-he-sums-width", rp() ? "fit" : "match", [["match", "Match the cards"], ["fit", "Fit the summaries"]]) + '<hr class="hcHeRule"><ul class="tfTrayList hcHeList" data-he-list="sums">' + ip().map(a).join("") + "</ul>",
      areas: '<p class="tfTrayNote">Which areas show on Home. Drag to change their order, here and on the custom dashboard.</p><ul class="tfTrayList hcHeList" data-he-list="areas">' + Dl().map(p).join("") + "</ul>"
    };
    Le.querySelector("[data-he-body]").innerHTML = // the note about the areas page first (Matt, 12 Nov: "to the top of the rollover"), as Home Assistant's dialog has it
    '<p class="tfTrayNote hcHeAreasNote">You can rearrange your floors and areas in the order that best represents your house on the <button type="button" class="hcHeLink" data-path="/config/areas/dashboard">areas page</button>.</p><div class="tabs rubberTabs hcTrayTabs" role="tablist" aria-label="Edit Home page"><div class="rubberIndicator" aria-hidden="true"></div>' + s.map(([F, P]) => '<button class="tab segBtn' + (F === Kn ? " active" : "") + '" type="button" role="tab" aria-selected="' + (F === Kn) + '" data-he-tab="' + F + '">' + P + "</button>").join("") + "</div>" + pm(s, "data-he-go") + '<div class="hcHeTabBody" role="tabpanel">' + f[Kn] + "</div>", Jl(!1), Za(Le);
  }
  const Xn = (t) => {
    wt = { ...wt, ...t }, Sa(), Ee(), fn();
  }, wa = (t) => Xn({ home: { ...wt.home || {}, ...t } });
  function ec(t) {
    mn(), Ro = t, ao = !1, Le.classList.toggle("open", t), Le.toggleAttribute("inert", !t), u.classList.toggle("hcHomeEditing", t), m && N && Ke();
    const e = l("dashEditNav"), a = Le.querySelector(".tfTrayHead");
    e && t && (Xl = e.parentElement, a.appendChild(e)), e && !t && Xl && Xl.appendChild(e), e && (e.classList.toggle("active", t), e.setAttribute("aria-pressed", String(t)), e.setAttribute("aria-label", t ? "Done editing Home" : "Edit Home page"), e.title = t ? "Done" : "Edit", e.innerHTML = t ? uu : Qs), t ? (Kl = JSON.stringify(wt), fn(), Zn(Le, "Edit Home page", null)) : Kl && JSON.stringify(wt) !== Kl && Ea("Changes saved");
  }
  Le.innerHTML = '<div class="tfTrayInner"><div class="tfTrayHead">' + hm + '<div class="activityTitle">Edit Home page</div></div><div class="hcHeBody" data-he-body></div></div>', u.appendChild(Le);
  let rr = null;
  const yo = Object.assign(document.createElement("div"), { className: "card hcInfoPop", hidden: !0 });
  yo.setAttribute("role", "dialog"), u.appendChild(yo);
  function mn() {
    rr && (rr.setAttribute("aria-expanded", "false"), rr = null, yo.hidden = !0);
  }
  function sp(t) {
    const e = rr;
    if (mn(), e === t) return;
    const [a, o] = op[t.dataset.info];
    yo.setAttribute("aria-label", a), yo.innerHTML = '<div class="hcInfoTitle">' + I(a) + '</div><div class="hcInfoText">' + o + '</div><a class="hcInfoMore" href="' + mm + '" target="_blank" rel="noopener">Learn more</a>', yo.hidden = !1, rr = t, t.setAttribute("aria-expanded", "true");
    const s = t.getBoundingClientRect(), c = yo.offsetWidth, p = yo.offsetHeight;
    yo.style.left = Math.max(8, Math.min(innerWidth - c - 8, s.left + s.width / 2 - c / 2)) + "px", yo.style.top = (s.bottom + 8 + p > innerHeight - 8 ? Math.max(8, s.top - 8 - p) : s.bottom + 8) + "px";
  }
  r.addEventListener("pointerdown", (t) => {
    rr && !t.composedPath().some((e) => e === yo || e === rr) && mn();
  }, !0), r.addEventListener("keydown", (t) => {
    var e;
    if (t.key === "Escape") {
      if (rr) {
        t.stopPropagation();
        const a = rr;
        mn(), a.focus();
        return;
      }
      if (ao) {
        t.stopPropagation(), ao = !1, fn();
        return;
      }
      Ro && (t.stopPropagation(), ec(!1), (e = l("dashEditNav")) == null || e.focus());
    }
  }, !0);
  const gm = (t) => t.dataset.heList === "favs" ? da() : t.dataset.heList === "areas" ? Dl().map((e) => e.id) : ip(), lp = (t, e) => t.dataset.heList === "favs" ? Xn({ favourites: e }) : t.dataset.heList === "areas" ? (Xn({ areaOrder: e }), Ke()) : wa({ sumOrder: e });
  Le.addEventListener("keydown", (t) => {
    var f;
    const e = t.target.closest("[data-he-grip]");
    if (!e || !["ArrowUp", "ArrowDown"].includes(t.key)) return;
    t.preventDefault();
    const a = e.closest("[data-he-id]"), o = a.parentElement, s = gm(o), c = s.indexOf(a.dataset.heId), p = c + (t.key === "ArrowUp" ? -1 : 1);
    p < 0 || p >= s.length || (s.splice(p, 0, s.splice(c, 1)[0]), lp(o, s), (f = Le.querySelector('[data-he-list="' + o.dataset.heList + '"] [data-he-id="' + CSS.escape(a.dataset.heId) + '"] [data-he-grip]')) == null || f.focus());
  }), Le.addEventListener("pointerdown", (t) => {
    const e = t.target.closest("[data-he-grip]");
    if (!e || t.button !== 0) return;
    const a = e.closest("[data-he-list]"), o = a.dataset.heList;
    nc(t, e.closest("[data-he-id]"), "heId", (s) => lp(a, s), (s) => Le.querySelector('[data-he-list="' + o + '"] [data-he-id="' + CSS.escape(s) + '"]'));
  }), Le.addEventListener("input", (t) => {
    if (t.target.matches("[data-he-search]")) {
      const e = t.target.selectionStart;
      fn();
      const a = Le.querySelector("[data-he-search]");
      a.focus(), a.setSelectionRange(e, e);
    }
  }), Le.addEventListener("click", (t) => {
    var J, rt, Q, R;
    const e = t.target, a = e.closest("[data-info]");
    if (a) {
      sp(a);
      return;
    }
    const o = e.closest("[data-he-go]");
    if (o) {
      Kn = o.dataset.heGo, ao = !1, mn(), fn(), Zn(Le, "Edit Home page", Kn, o.textContent);
      return;
    }
    if (e.closest("[data-tray-back]")) {
      mn(), Zn(Le, "Edit Home page", null);
      return;
    }
    const s = e.closest("[data-he-tab]");
    if (s) {
      const gt = Le.querySelector(".hcTrayTabs .rubberIndicator"), Lt = { left: gt.offsetLeft, width: gt.offsetWidth };
      Kn = s.dataset.heTab, ao = !1, mn(), fn(), Jl(!0, Lt), Le.querySelector(".tfTrayInner").scrollTop = 0;
      return;
    }
    if (e.closest("[data-he-welcome]")) {
      wa({ welcome: !Ll() });
      return;
    }
    const c = e.closest("[data-he-card]");
    if (c) {
      const gt = c.dataset.heCard, Lt = ["sums", "favs"].includes(gt) ? ((J = wt.home) == null ? void 0 : J[gt]) !== !1 : !!((rt = wt.home) != null && rt[gt]);
      wa({ [gt]: !Lt });
      return;
    }
    const p = e.closest("[data-he-favs-as]");
    if (p) {
      wa({ favsAs: p.dataset.heFavsAs });
      return;
    }
    const f = e.closest("[data-he-sums-width]");
    if (f) {
      wa({ sumsWidth: f.dataset.heSumsWidth });
      return;
    }
    const d = e.closest("[data-he-area-size]");
    if (d) {
      wa({ areaSize: d.dataset.heAreaSize });
      return;
    }
    const w = e.closest("[data-he-area-show]");
    if (w) {
      wa({ areaShow: w.dataset.heAreaShow });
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
      wa({ fitTogether: !((Q = wt.home) != null && Q.fitTogether) });
      return;
    }
    const C = e.closest("[data-he-cards-as]");
    if (C) {
      wa({ cardsAs: C.dataset.heCardsAs });
      return;
    }
    const A = e.closest("[data-he-flag]");
    if (A) {
      const gt = A.dataset.heFlag;
      wa({ [gt]: !Qo(gt) }), gt === "favsTitle" && oo();
      return;
    }
    if (e.closest("[data-he-suggest]")) {
      Xn({ suggest: !Gn() });
      return;
    }
    const H = e.closest("[data-he-area]");
    if (H) {
      const gt = new Set(((R = wt.home) == null ? void 0 : R.areasOff) || []), Lt = H.dataset.heArea;
      gt.has(Lt) ? gt.delete(Lt) : gt.add(Lt), wa({ areasOff: [...gt] });
      return;
    }
    const F = e.closest("[data-he-sum]");
    if (F) {
      const gt = F.dataset.heSum, Lt = !yl(gt), Ht = wt.home || {};
      wa(cu.includes(gt) ? { shownSums: Lt ? [...Ht.shownSums || [], gt] : (Ht.shownSums || []).filter((pt) => pt !== gt) } : { hiddenSums: Lt ? (Ht.hiddenSums || []).filter((pt) => pt !== gt) : [...Ht.hiddenSums || [], gt] });
      return;
    }
    const P = e.closest("[data-he-remove]");
    if (P) {
      Xn({ favourites: da().filter((gt) => gt !== P.dataset.heRemove) });
      return;
    }
    if (e.closest("[data-he-add]")) {
      ao = !ao, fn(), ao && Le.querySelector("[data-he-search]").focus({ preventScroll: !0 });
      return;
    }
    const L = e.closest("[data-he-pick-id]");
    L && (ao = !1, Le.querySelector("[data-he-search]").value = "", Xn({ favourites: [...da(), L.dataset.hePickId] }));
  });
  function We() {
    var S, M, C;
    const t = Da && u.classList.contains("tfBoard");
    if (Zt.classList.toggle("open", t), Zt.classList.toggle("tucked", t && vo), Zt.toggleAttribute("inert", !t), t || (or = !1), fp(), !t) return;
    const e = Zt.querySelector("[data-tray-tuck]");
    e.innerHTML = vo ? Zc : ad, e.setAttribute("aria-expanded", String(!vo)), e.setAttribute("aria-label", vo ? "Show the edit tray" : "Tuck the edit tray away");
    const a = le().hidden.filter((A) => !Xo.includes(A) && cn().some((H) => H.key === A)), o = (A, H) => '<button class="tfTrayCard" type="button" data-tray-card="' + I(A) + '" aria-label="' + I(eo(A)) + ": drag it onto the board, or press to " + H + '"><span class="tfTrayGrip" aria-hidden="true">' + Zi + "</span>" + I(eo(A)) + "</button>", s = a.filter((A) => !jo.includes(A)), c = jo.filter((A) => a.includes(A));
    wo("welcome", '<div class="hcHeLine"><span class="activityRowName">Welcome message</span>' + hn("welcome") + '<button class="switch' + (le().welcome ? " on" : "") + '" type="button" role="switch" aria-checked="' + !!le().welcome + '" aria-label="Welcome message" data-dash-welcome></button></div><div class="hcHeLine"><span class="activityRowName">Show summaries</span><button class="switch' + ((S = wt.dash) != null && S.sumsOff ? "" : " on") + '" type="button" role="switch" aria-checked="' + !((M = wt.dash) != null && M.sumsOff) + '" aria-label="Show summaries" data-dash-sums></button></div>'), requestAnimationFrame(() => $l(!1)), wo("cards", '<div class="sectionLabel">Hidden and new cards</div>' + (s.length ? '<div class="tfTrayCards">' + s.map((A) => o(A, "put it back")).join("") + "</div>" : '<p class="tfTrayNote">Cards you hide, and new ones, wait here.</p>')), wo("weather", '<div class="sectionLabel">Weather</div>' + (c.length ? `<p class="tfTrayNote">The Weather page's widgets. Drag one onto the board, or press to add it.</p><div class="tfTrayCards">` + c.map((A) => o(A, "add it")).join("") + "</div>" : '<p class="tfTrayNote">Every weather widget is on the board.</p>')), wo("phone", '<div class="sectionLabel">Phone</div><p class="tfTrayNote">' + (le().phone ? "Phones have an order of their own." : "Phones follow the board's order.") + '</p><button class="pill tfTrayAdd" type="button" data-phone-toggle aria-pressed="' + or + '">' + (or ? "Hide the phone" : "Show the phone") + "</button>");
    const p = new Set(wt.favHidden || []), f = da(), d = [...f, ...[...p].filter((A) => !f.includes(A) && k[A])];
    wo("favs", d.map((A) => fm(A, p.has(A), f.includes(A))).join("") || '<li class="tfTrayNote">No favourites yet.</li>'), Zt.querySelector('[data-pick="tiles"]').hidden = !ar, Zt.querySelector("[data-tile-add]").setAttribute("aria-expanded", String(ar)), ar && wo("tilepick", Zl(Zt.querySelector("[data-tile-search]").value, (A) => si.includes(A.split(".")[0]), new Set(Ts()), "data-tile-pick")), Zt.querySelector('[data-tray="roompick"]').hidden = !Oi, Zt.querySelector("[data-room-add]").setAttribute("aria-expanded", String(Oi));
    const w = new Set(((C = wt.dash) == null ? void 0 : C.areasOff) || []);
    if (wo("areas", Ai(qa).map((A) => '<li class="hcHeRow" data-area-id="' + I(A.id) + '"><button class="tfTrayBtn hcHeGrip" type="button" data-area-grip aria-label="Move ' + I(A.name) + '. Use the up and down arrows">' + Zi + '</button><span class="tfIcon"><span class="tfAreaGlyph"' + Se("area:" + A.id, A.icon || "mdi:texture-box", A.name) + '></span></span><span class="activityRowName">' + I(A.name) + '</span><button class="switch' + (w.has(A.id) ? "" : " on") + '" type="button" role="switch" aria-checked="' + !w.has(A.id) + '" aria-label="Show ' + I(A.name) + ' in the Areas card" data-area-on="' + I(A.id) + '"></button></li>').join("")), Oi) {
      const A = new Set(Ts());
      wo("roompick", Ai(qa).filter((H) => !A.has("room:" + H.id)).map((H) => '<li><button class="tfTrayPickItem" type="button" data-room-pick="' + I(H.id) + '"><span class="tfIcon"><span class="tfAreaGlyph"' + Se("area:" + H.id, H.icon || "mdi:texture-box", H.name) + '></span></span><span class="tfTrayName"><span class="activityRowName">' + I(H.name) + "</span></span></button></li>").join("") || '<li class="tfTrayNote">Every area is on the board.</li>');
    }
    Zt.querySelector('[data-pick="favs"]').hidden = !er, Zt.querySelector("[data-fav-add]").setAttribute("aria-expanded", String(er)), er && wo("pick", Zl(Zt.querySelector("[data-fav-search]").value, (A) => ep.test(A), new Set(da()), "data-fav-pick")), wo("favtitle", '<div><strong>Title</strong><div class="status">Favourites, at the top of the card.</div></div><button class="switch' + (As() ? " on" : "") + '" type="button" role="switch" aria-checked="' + As() + '" data-fav-title aria-label="Title"></button>'), wo("suggest", '<div><strong>Show suggestions</strong><div class="status">Fills the card after your favourites.</div></div><button class="switch' + (Gn() ? " on" : "") + '" type="button" role="switch" aria-checked="' + Gn() + '" data-fav-suggest aria-label="Show suggestions"></button>');
  }
  const gn = (t) => {
    wt = { ...wt, ...t }, Sa(), Ee(), We();
  };
  function cp(t, e) {
    const a = wt, o = new Set(wt.favHidden || []);
    e ? o.delete(t) : o.add(t), gn({ favHidden: [...o] }), e ? Ea(yt(t) + " put back") : Ea(yt(t) + " hidden", Rs(a));
  }
  const bm = (t) => {
    const e = wt;
    gn({ favourites: da().filter((a) => a !== t), favHidden: (wt.favHidden || []).filter((a) => a !== t) }), Ea(yt(t) + " removed from favourites", Rs(e));
  }, vm = (t) => {
    gn({ favourites: [...da().filter((e) => e !== t), t], favHidden: (wt.favHidden || []).filter((e) => e !== t) }), Ea(yt(t) + " added to favourites");
  };
  Zt.addEventListener("click", (t) => {
    var a, o, s;
    const e = t.target.closest("button");
    if (e) {
      if (e.hasAttribute("data-tray-tab")) {
        Yn = e.dataset.trayTab, $l(!0), Zt.querySelector(".tfTrayInner").scrollTop = 0;
        return;
      }
      if (e.hasAttribute("data-tray-go")) {
        Yn = e.dataset.trayGo, $l(!1), Zn(Zt, "Edit custom dashboard", Yn, ap.find(([c]) => c === Yn)[1]);
        return;
      }
      if (e.hasAttribute("data-tray-back")) {
        Zn(Zt, "Edit custom dashboard", null);
        return;
      }
      if (e.hasAttribute("data-tray-done")) Wl(!1);
      else if (e.hasAttribute("data-info")) sp(e);
      else if (e.hasAttribute("data-dash-sums"))
        ln({ ...El(), hidden: El().hidden.filter((c) => c !== "sums"), sumsOff: !((a = wt.dash) != null && a.sumsOff) }), Ee(), We();
      else if (e.hasAttribute("data-dash-welcome")) {
        const c = le();
        ln({ ...c, welcome: !c.welcome }), Ee(), We();
      } else if (e.hasAttribute("data-tray-tuck"))
        vo = !vo, We();
      else if (e.hasAttribute("data-phone-toggle"))
        or = !or, We(), or && ((o = Pa.querySelector("[data-phone-key]")) == null || o.focus({ preventScroll: !0 }));
      else if (e.dataset.trayCard)
        t.detail === 0 && (ql(e.dataset.trayCard), We());
      else if (e.dataset.favEye) cp(e.dataset.favEye, e.getAttribute("aria-pressed") !== "true");
      else if (e.dataset.favRemove) bm(e.dataset.favRemove);
      else if (e.hasAttribute("data-fav-add"))
        er = !er, We(), er && Zt.querySelector("[data-fav-search]").focus({ preventScroll: !0 });
      else if (e.dataset.favPick) vm(e.dataset.favPick);
      else if (e.hasAttribute("data-tile-add"))
        ar = !ar, We(), ar && Zt.querySelector("[data-tile-search]").focus({ preventScroll: !0 });
      else if (e.dataset.tilePick) Jd(e.dataset.tilePick);
      else if (e.hasAttribute("data-room-add"))
        Oi = !Oi, We();
      else if (e.dataset.roomPick) Jd("room:" + e.dataset.roomPick);
      else if (e.dataset.areaOn) {
        const c = new Set(((s = wt.dash) == null ? void 0 : s.areasOff) || []);
        c.has(e.dataset.areaOn) ? c.delete(e.dataset.areaOn) : c.add(e.dataset.areaOn), ln({ ...le(), areasOff: [...c] }), Ee(), We();
      } else e.hasAttribute("data-fav-suggest") ? gn({ suggest: !Gn() }) : e.hasAttribute("data-fav-title") && (gn({ favsTitle: !As() }), oo());
    }
  }), Zt.addEventListener("input", (t) => {
    t.target.matches("[data-fav-search],[data-tile-search]") && We();
  });
  const dp = (t) => {
    wt = { ...wt, areaOrder: t }, Sa(), Ee(), We();
  };
  Zt.addEventListener("keydown", (t) => {
    var p, f, d;
    const e = (f = (p = t.target).closest) == null ? void 0 : f.call(p, "[data-area-grip]");
    if (!e || !["ArrowUp", "ArrowDown"].includes(t.key)) return;
    t.preventDefault();
    const a = e.closest("[data-area-id]").dataset.areaId, o = Ai(qa).map((w) => w.id), s = o.indexOf(a), c = s + (t.key === "ArrowUp" ? -1 : 1);
    c < 0 || c >= o.length || (o.splice(c, 0, o.splice(s, 1)[0]), dp(o), (d = Zt.querySelector('[data-area-id="' + CSS.escape(a) + '"] [data-area-grip]')) == null || d.focus());
  }), Zt.addEventListener("pointerdown", (t) => {
    const e = t.target.closest("[data-area-grip]");
    !e || t.button !== 0 || nc(t, e.closest("[data-area-id]"), "areaId", dp, (a) => Zt.querySelector('[data-area-id="' + CSS.escape(a) + '"]'));
  });
  const nr = window.visualViewport, ac = () => {
    if (!nr) return;
    const t = Math.max(0, Math.round(window.innerHeight - nr.height - nr.offsetTop));
    Zt.style.bottom = t > 40 ? t + "px" : "";
  };
  nr == null || nr.addEventListener("resize", ac), nr == null || nr.addEventListener("scroll", ac), Zt.addEventListener("focusin", (t) => {
    var e, a;
    (a = (e = t.target).matches) != null && a.call(e, "input") && setTimeout(() => {
      ac(), t.target.scrollIntoView({ block: "center", behavior: "smooth" });
    }, 350);
  }), Zt.addEventListener("keydown", (t) => {
    var a, o;
    const e = !!((o = (a = t.target).closest) != null && o.call(a, '[data-pick="tiles"],[data-tile-add]'));
    t.key !== "Escape" || !(e ? ar : er) || (t.stopPropagation(), e ? ar = !1 : er = !1, We(), Zt.querySelector(e ? "[data-tile-add]" : "[data-fav-add]").focus({ preventScroll: !0 }));
  });
  function pp(t, e, a, o) {
    t.preventDefault();
    const s = t.clientX, c = t.clientY;
    let p = null, f = 0;
    const d = Object.assign(document.createElement("div"), { className: "tfFavDrop" }), w = (M) => {
      if (!p) {
        if (Math.hypot(M.clientX - s, M.clientY - c) < 4) return;
        p = e.cloneNode(!0), p.classList.add("tfTrayGhost"), p.style.width = e.offsetWidth + "px", u.appendChild(p);
      }
      p.style.transform = "translate(" + (M.clientX - 24) + "px," + (M.clientY - 24) + "px)";
      const C = !vo && M.clientX >= Zt.getBoundingClientRect().left;
      if (a === "card") {
        const F = N.getBoundingClientRect(), { w: P } = sn(N.clientWidth);
        ie = !C && M.clientX >= F.left && M.clientX <= F.right && M.clientY >= F.top + Tr ? { key: o, col: Math.max(0, Math.floor((M.clientX - F.left) / (P + bo))), row: Math.max(0, Math.floor((M.clientY - F.top - Tr) / to)), fromTray: !0 } : null, f || (f = requestAnimationFrame(() => {
          f = 0, Ke();
        }));
        return;
      }
      const A = N.querySelector(".tfDash-favs"), H = A == null ? void 0 : A.getBoundingClientRect();
      if (va = null, H && !C && M.clientX >= H.left && M.clientX <= H.right && M.clientY >= H.top && M.clientY <= H.bottom) {
        let F = 1 / 0;
        A.querySelectorAll('[data-k^="fav:"]').forEach((P, L) => {
          const J = P.getBoundingClientRect(), rt = Math.hypot(M.clientX - (J.left + J.width / 2), M.clientY - (J.top + J.height / 2));
          rt < F && (F = rt, va = { i: L, r: J, after: M.clientX > J.left + J.width / 2 });
        }), va || (va = { i: 0, r: null, after: !1 });
      }
      va != null && va.r ? (d.isConnected || u.appendChild(d), Object.assign(d.style, { left: (va.after ? va.r.right : va.r.left) - 2 + "px", top: va.r.top + 8 + "px", height: va.r.height - 16 + "px" })) : d.remove();
    }, S = () => {
      if (window.removeEventListener("pointermove", w), window.removeEventListener("pointerup", S), window.removeEventListener("pointercancel", S), cancelAnimationFrame(f), p == null || p.remove(), d.remove(), a === "card") {
        if (!p) ql(o);
        else if (ie != null && ie.fromTray) {
          Ke();
          const F = eo(o) + Kd(o), P = le(), L = dn();
          ie = null, Un({ ...P, hidden: P.hidden.filter((J) => J !== o) }, L), Ea(F);
        }
        ie = null, Ke(), Ee(), We();
        return;
      }
      if (!va) return;
      const M = new Set(wt.favHidden || []);
      M.delete(o);
      const C = da().filter((F) => F !== o), A = C.filter((F) => !M.has(F)), H = A[Math.min(va.i + (va.after ? 1 : 0), A.length)];
      C.splice(H ? C.indexOf(H) : C.length, 0, o), va = null, gn({ favourites: C, favHidden: [...M] }), Ea(yt(o) + " put back");
    };
    window.addEventListener("pointermove", w), window.addEventListener("pointerup", S), window.addEventListener("pointercancel", S);
  }
  const hp = {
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
  }, up = 128, wm = 272, ym = 0.8, xm = { wx: "mdi:weather-partly-cloudy", areas: "mdi:home", favs: "mdi:star", act: "mdi:history", energy: "mdi:lightning-bolt", avg: "mdi:chart-line", aq: "mdi:air-filter", pollen: "mdi:flower-pollen", radar: "mdi:radar" }, Pa = Object.assign(document.createElement("aside"), { className: "tfMiniPhone" });
  Pa.setAttribute("aria-label", "Phone order"), Pa.innerHTML = '<div class="tfPhoneHead"><div class="activityTitle">Phone</div><button class="tfTrayBtn" type="button" data-phone-close aria-label="Close the phone">' + td + '</button></div><p class="tfTrayNote" data-phone="note"></p><div class="tfPhoneScreen"><div class="tfPhoneList" data-phone="list"></div></div>', u.appendChild(Pa);
  let oc = "";
  function fp() {
    var f;
    const t = or && Da && u.classList.contains("tfBoard") && !vo;
    if (Pa.classList.toggle("open", t), Pa.toggleAttribute("inert", !t), !t) return;
    const e = Bl().filter((d) => !le().hidden.includes(d.key)), a = e.length, o = (d) => Math.round(d * ym * 10) / 10 + "px", s = (d, w) => {
      const S = d.el.classList.contains("tfDac"), M = d.tile ? S ? wm : up : hp[d.key] || up;
      return '<button class="tfPhoneBlock' + (d.tile ? " tile" : "") + '" type="button" data-phone-key="' + I(d.key) + '" style="min-height:' + o(M) + '" aria-label="' + I(eo(d.key) + ", " + (w + 1) + " of " + a + ". Drag, or use the arrow keys, to move it") + '"><span class="tfIcon"' + (d.tile ? Se(d.key, Ka(d.key)) : Se(d.key, xm[d.key])) + '></span><span class="tfPhoneName">' + I(eo(d.key)) + "</span></button>";
    }, c = '<div class="tfPhoneTitle">' + I(((f = N.querySelector(".tfDashTitle")) == null ? void 0 : f.textContent) || "") + '</div><div class="tfPhoneBlock fixed" style="min-height:' + o(hp.sums) + '"><span class="tfPhoneName">' + I(eo("sums")) + "</span></div>" + e.map(s).join("");
    if (Pa.querySelector('[data-phone="note"]').innerHTML = le().phone ? 'Phones use this order. <button class="tfLinkBtn" type="button" data-phone-reset>Follow the board</button>' : "Phones follow the board. Drag a card to give them an order of their own.", c === oc) return;
    oc = c;
    const p = Pa.querySelector('[data-phone="list"]');
    p.innerHTML = c, Za(p);
  }
  function mp(t, e) {
    var a;
    ln({ ...le(), phone: t }), We(), e && ((a = Pa.querySelector('[data-phone-key="' + CSS.escape(e) + '"]')) == null || a.focus({ preventScroll: !0 }));
  }
  const rc = () => [...Pa.querySelectorAll("[data-phone-key]")].map((t) => t.dataset.phoneKey);
  function Mm(t, e) {
    t.preventDefault();
    const a = e.parentElement, o = Pa.querySelector(".tfPhoneScreen"), s = rc().join();
    e.classList.add("moving");
    const c = (f) => {
      const d = o.getBoundingClientRect();
      f.clientY > d.bottom - 40 ? o.scrollTop += 12 : f.clientY < d.top + 40 && (o.scrollTop -= 12);
      const w = [...a.querySelectorAll("[data-phone-key]")].find((C) => {
        const A = C.getBoundingClientRect();
        return C !== e && f.clientX >= A.left && f.clientX <= A.right && f.clientY >= A.top && f.clientY <= A.bottom;
      });
      if (!w) return;
      const S = w.getBoundingClientRect(), M = w.classList.contains("tile") ? f.clientX < S.left + S.width / 2 : f.clientY < S.top + S.height / 2;
      a.insertBefore(e, M ? w : w.nextSibling);
    }, p = () => {
      window.removeEventListener("pointermove", c), window.removeEventListener("pointerup", p), window.removeEventListener("pointercancel", p), e.classList.remove("moving");
      const f = rc();
      oc = "", f.join() !== s ? mp(f) : fp();
    };
    window.addEventListener("pointermove", c), window.addEventListener("pointerup", p), window.addEventListener("pointercancel", p);
  }
  Pa.addEventListener("pointerdown", (t) => {
    const e = t.target.closest("[data-phone-key]");
    e && t.button <= 0 && Mm(t, e);
  }), Pa.addEventListener("click", (t) => {
    var a;
    const e = t.target.closest("button");
    if (e != null && e.hasAttribute("data-phone-close"))
      or = !1, We(), (a = Zt.querySelector("[data-phone-toggle]")) == null || a.focus({ preventScroll: !0 });
    else if (e != null && e.hasAttribute("data-phone-reset")) {
      const { phone: o, ...s } = le();
      ln(s), We();
    }
  }), Pa.addEventListener("keydown", (t) => {
    var p, f, d, w;
    if (t.key === "Escape") {
      t.stopPropagation(), or = !1, We(), (p = Zt.querySelector("[data-phone-toggle]")) == null || p.focus({ preventScroll: !0 });
      return;
    }
    const e = (w = (d = (f = t.target).closest) == null ? void 0 : d.call(f, "[data-phone-key]")) == null ? void 0 : w.dataset.phoneKey, a = { ArrowUp: -1, ArrowLeft: -1, ArrowDown: 1, ArrowRight: 1 }[t.key];
    if (!e || !a) return;
    t.preventDefault();
    const o = rc(), s = o.indexOf(e), c = s + a;
    c < 0 || c >= o.length || ([o[s], o[c]] = [o[c], o[s]], mp(o, e));
  });
  function nc(t, e, a, o, s) {
    t.preventDefault();
    const c = Ve.drag, p = Ue(), f = 1 + c.lift / 100, d = [...e.parentElement.children].filter((_t) => _t.dataset[a]), w = d.indexOf(e), S = d.map((_t) => _t.getBoundingClientRect()), M = d.length - 1, C = S[w].height + (d.length > 1 ? S[1].top - S[0].bottom : 0), A = (_t) => S[_t].top + S[_t].height / 2, H = t.clientY, F = S[0].top - S[w].top, P = S[M].top - S[w].top;
    let L = 0, J = 0, rt = 0, Q = 1, R = w, gt = 0;
    e.classList.add("hcListDragging"), d.forEach((_t) => {
      _t !== e && (_t.style.transition = p ? "none" : "transform " + c.gap + "ms " + je.land);
    });
    const Lt = () => {
      if (gt = requestAnimationFrame(Lt), p) {
        J = L, e.style.transform = "translateY(" + J + "px)";
        return;
      }
      rt = Ic(rt, L - J, c.pull / 100, c.keep / 100), J += rt, Q += (f - Q) * 0.25;
      const _t = Math.min(Math.abs(rt) / 48, 1);
      e.style.transform = "translateY(" + J.toFixed(2) + "px) scale(" + (Q * (1 - 0.063 * _t)).toFixed(4) + "," + (Q * (1 + 0.1 * _t)).toFixed(4) + ")";
    };
    gt = requestAnimationFrame(Lt);
    const Ht = (_t) => {
      L = Math.max(F, Math.min(P, _t.clientY - H));
      const zt = A(w) + L, Xt = d.filter((ue, we) => we !== w && A(we) < zt).length;
      Xt !== R && (R = Xt, d.forEach((ue, we) => {
        ue !== e && (ue.style.transform = w < R && we > w && we <= R ? "translateY(" + -C + "px)" : R < w && we >= R && we < w ? "translateY(" + C + "px)" : "");
      }));
    }, pt = () => {
      window.removeEventListener("pointermove", Ht), window.removeEventListener("pointerup", pt), window.removeEventListener("pointercancel", pt), cancelAnimationFrame(gt);
      const _t = e.getBoundingClientRect(), zt = e.dataset[a];
      d.forEach((Xe) => {
        Xe.style.transition = "none", Xe.style.transform = "";
      }), e.classList.remove("hcListDragging");
      const Xt = d.map((Xe) => Xe.dataset[a]);
      Xt.splice(R, 0, Xt.splice(w, 1)[0]), o(Xt);
      const ue = s(zt) || e;
      if (requestAnimationFrame(() => d.forEach((Xe) => {
        Xe.style.transition = "";
      })), p) return;
      const we = ue.getBoundingClientRect(), Jt = _t.top + _t.height / 2 - (we.top + we.height / 2);
      ue.classList.add("hcListLanding"), ue.animate([{ transform: "translateY(" + Jt + "px) scale(" + Q + ")", filter: "drop-shadow(0 10px 30px rgba(0,0,0,.35))" }, { transform: "none", filter: "drop-shadow(0 0 0 rgba(0,0,0,0))" }], { duration: c.slide, easing: je.land }).finished.then(() => {
        ue.classList.remove("hcListLanding"), Fc(ue);
      }, () => ue.classList.remove("hcListLanding"));
    };
    window.addEventListener("pointermove", Ht), window.addEventListener("pointerup", pt), window.addEventListener("pointercancel", pt);
  }
  function km(t, e) {
    nc(
      t,
      e,
      "trayFav",
      (a) => {
        const o = new Set(da());
        Ul.favs = null, gn({ favourites: a.filter((s) => o.has(s)) });
      },
      (a) => Zt.querySelector('[data-tray-fav="' + CSS.escape(a) + '"]')
    );
  }
  Zt.addEventListener("pointerdown", (t) => {
    if (t.button > 0) return;
    const e = t.target.closest("[data-tray-card]"), a = t.target.closest(".tfTrayFav");
    e ? pp(t, e, "card", e.dataset.trayCard) : a && t.target.closest(".tfTrayGrip") ? km(t, a) : a != null && a.classList.contains("off") && !t.target.closest("button") && pp(t, a, "fav", a.dataset.trayFav);
  });
  function Sm(t) {
    if (!Da || t.button !== 0 || t.target.closest("[data-board-more],.tfBoardMenu,.tfFavHides")) return;
    const e = t.target.closest(".tfBoardItem"), a = e && cn().find((Lt) => Lt.el === e);
    if (!a || Xo.includes(a.key)) return;
    const o = nn.get(a.key), { w: s } = sn(N.clientWidth);
    if (!o) return;
    t.preventDefault(), tr();
    const c = t.clientX, p = t.clientY;
    let f = !1, d = 0;
    const w = Ve.drag, S = Ue();
    let M = 0, C = 0, A = 0, H = 0, F = 0, P = 0, L = S || w.stick === 0, J = 0;
    const rt = (Lt, Ht, pt, _t) => {
      e.style.transform = "translate(" + A.toFixed(2) + "px," + H.toFixed(2) + "px) rotate(" + Lt.toFixed(2) + "deg) rotate(" + Ht + "rad) scale(" + pt.toFixed(4) + "," + _t.toFixed(4) + ") rotate(" + -Ht + "rad)";
    }, Q = () => {
      if (J = requestAnimationFrame(Q), S) {
        A = M, H = C, rt(0, 0, 1, 1);
        return;
      }
      if (!L) {
        const zt = Math.min(Math.hypot(M, C) / Math.max(1, w.stick), 1);
        A = M * 0.35, H = C * 0.35, rt(0, Math.atan2(C, M), 1 + 0.155 * zt, 1 - 0.1 * zt);
        return;
      }
      F = Ic(F, M - A, w.pull / 100, w.keep / 100), P = Ic(P, C - H, w.pull / 100, w.keep / 100), A += F, H += P;
      const Lt = Math.hypot(F, P), Ht = Math.min(Lt / 48, 1), pt = Math.max(-5, Math.min(w.tilt, F * 0.32)), _t = 1 + w.lift / 100;
      rt(pt, Math.atan2(P, F), _t * (1 + 0.1 * Ht), _t * (1 - 0.063 * Ht));
    }, R = (Lt) => {
      if (M = Lt.clientX - c, C = Lt.clientY - p, !f) {
        if (Math.hypot(M, C) < 4) return;
        f = !0, ie = { key: a.key, col: o.col, row: o.row }, e.classList.add("tfDragging", "mvDrag"), J = requestAnimationFrame(Q);
      }
      !L && Math.hypot(M, C) > w.stick && (L = !0, F = M * 0.085, P = C * 0.085), ie.col = Math.round((o.x + M) / (s + bo)), ie.row = Math.round((o.y + C - Tr) / to), d || (d = requestAnimationFrame(() => {
        d = 0, Ke();
      }));
    }, gt = () => {
      var Jt;
      if (window.removeEventListener("pointermove", R), window.removeEventListener("pointerup", gt), window.removeEventListener("pointercancel", gt), !f) return;
      const Lt = (ce) => {
        ce.preventDefault(), ce.stopImmediatePropagation();
      };
      window.addEventListener("click", Lt, { capture: !0, once: !0 }), setTimeout(() => window.removeEventListener("click", Lt, { capture: !0 }), 300), cancelAnimationFrame(d), cancelAnimationFrame(J);
      const Ht = e.getBoundingClientRect(), pt = a.key;
      e.style.transition = "none", Ke(), e.classList.remove("tfDragging", "mvDrag"), e.style.transform = "", ie = null, Un(le(), dn()), Ke(), Ee();
      const _t = (Jt = cn().find((ce) => ce.key === pt)) == null ? void 0 : Jt.el;
      if (requestAnimationFrame(() => {
        e.style.transition = "", _t && (_t.style.transition = "");
      }), !_t || S) return;
      _t.style.transition = "none";
      const zt = _t.getBoundingClientRect(), Xt = Ht.left + Ht.width / 2 - (zt.left + zt.width / 2), ue = Ht.top + Ht.height / 2 - (zt.top + zt.height / 2);
      _t.style.zIndex = "20", _t.animate([{ transform: "translate(" + Xt + "px," + ue + "px) scale(" + (1 + w.lift / 100) + ")" }, { transform: "none" }], { duration: w.slide, easing: je.land }).finished.then(() => {
        _t.style.zIndex = "", Fc(_t);
      }, () => {
        _t.style.zIndex = "";
      });
    };
    window.addEventListener("pointermove", R), window.addEventListener("pointerup", gt), window.addEventListener("pointercancel", gt);
  }
  function gp(t = !1) {
    const e = N == null ? void 0 : N.querySelector(".tfDashGraph svg[data-graph]");
    if (!(e != null && e.clientWidth)) return;
    const a = e.dataset.graph + "@" + e.clientWidth + "x" + e.clientHeight + "@" + Math.floor(Date.now() / 3e5);
    if (e.dataset.drawn === a) return;
    const o = !e.dataset.drawn;
    e.dataset.drawn = a;
    const s = kd.find((c) => c.id === e.dataset.graph);
    s ? Af(e, s).then(() => {
      (t || o) && Lf(e);
    }) : zp(e.dataset.graph, e).then(() => {
      t && Ad(e);
    });
  }
  function bp() {
    var d, w, S;
    Gt = rs.model(i(), { madeUp: !y }), md(), k = Gt.states, k[(d = wt.sources) == null ? void 0 : d.grid] && (Gt.grid = wt.sources.grid), k[(w = wt.sources) == null ? void 0 : w.alarm] && (Gt.security.alarms = [wt.sources.alarm]), qo.forEach((M, C) => {
      const A = k[C], H = (A == null ? void 0 : A.attributes) || {};
      if (!A || Date.now() - M.at > 2 * 60 * 1e3) {
        qo.delete(C);
        return;
      }
      M.pos != null && A.state !== "opening" && A.state !== "closing" && Math.abs(Aa(C) - M.pos) < 1 && delete M.pos, M.tilt != null && Math.abs((H.current_tilt_position ?? -1) - M.tilt) < 1 && delete M.tilt, M.pos == null && M.tilt == null && qo.delete(C);
    });
    const t = [];
    let e = 0;
    const a = cf();
    qa = a.filter((M) => M.room).map((M) => M.room), qa.some((M) => M.id === ae) || (ae = ((S = qa[0]) == null ? void 0 : S.id) || null);
    const o = _e === "weather" ? { key: "weather", name: "Weather" } : _e && a.find((M) => M.key === _e);
    if (o || (_e = null), u.classList.toggle("tfAreaOpen", !!o), u.classList.toggle("tfWeatherOpen", (o == null ? void 0 : o.key) === "weather"), u.classList.toggle("tfDash", !o), Ce = /* @__PURE__ */ new Map(), Gt.rooms.forEach((M) => [...M.actions, ...M.plugs, ...M.readings, ...M.openings, ...M.solar, ...M.plants.flatMap((C) => [C.id, ...C.readings])].forEach((C) => Ce.set(C, M.name))), !o) return Rf(t, ks());
    if (t.push({ key: "areahead", html: _m(o, ++e) }), o.key === "weather")
      return t.weather = ++e, t;
    const s = o.ids, c = o.room ? o.room.id : o.key, p = o.room;
    p != null && p.solar.length && t.push({ key: "energy:" + p.id, html: On(p, ++e) }), p && (p.readings.length || p.power != null) && t.push({ key: "readings:" + p.id, html: Mi(p, ++e) }), p == null || p.plants.forEach((M) => t.push({ key: "plant:" + M.id, html: Nn(M, ++e) }));
    const f = [...s, ...((p == null ? void 0 : p.plugs) || []).filter((M) => !s.includes(M))];
    return f.length && t.push({ key: "block:" + c, order: ++e, tiles: f.map((M) => ({ key: M, html: Wn(M) })) }), t;
  }
  const _m = (t, e) => '<div class="settingsHeader tfAreaHead" data-tf data-k="areahead" style="order:' + e + '"><button class="back" type="button" data-area-back aria-label="Back to the house">' + Zc + '</button><div class="settingsTitle">' + I(t.name) + "</div></div>";
  let vp = 0, wp = null;
  const yp = (t) => t === "weather" ? Do.wx : t.startsWith("room:") && N.querySelector('.tfRoomTile[data-k="' + CSS.escape(t) + '"]') || N.querySelector(".tfAreas");
  function ic(t) {
    var e, a;
    _e || (vp = Ii().scrollTop, wp = ((e = yp(t)) == null ? void 0 : e.getBoundingClientRect().top) ?? null), _e = t, t.startsWith("room:") && (ae = t.slice(5)), oo(), Ii().scrollTop = 0, (a = N.querySelector("[data-area-back]")) == null || a.focus({ preventScroll: !0 });
  }
  let Ni = null;
  function Cm(t, e) {
    if (Ni == null || Ni(), e == null) return;
    const a = Ii(), o = performance.now() + 1500, s = ["wheel", "touchstart", "pointerdown", "keydown"];
    let c = 0;
    const p = () => {
      cancelAnimationFrame(c), s.forEach((d) => window.removeEventListener(d, p, !0)), Ni = null;
    }, f = () => {
      const d = t();
      if (d != null && d.isConnected) {
        const w = d.getBoundingClientRect().top - e;
        Math.abs(w) > 0.5 && (a.scrollTop += w);
      }
      performance.now() < o ? c = requestAnimationFrame(f) : p();
    };
    s.forEach((d) => window.addEventListener(d, p, { capture: !0, passive: !0 })), Ni = p, f();
  }
  function sc() {
    var a;
    const t = _e;
    _e = null, oo(), Ii().scrollTop = vp, Cm(() => yp(t), wp);
    const e = t.startsWith("room:") ? N.querySelector('.tfRoomTile[data-k="' + CSS.escape(t) + '"]') || N.querySelector('.tfAreaPanel[data-area="' + CSS.escape(t.slice(5)) + '"]') : t === "weather" ? Do.wx.querySelector(".wbOpenPage") : N.querySelector('[data-k="sum:' + CSS.escape(t) + '"]');
    (a = (e == null ? void 0 : e.querySelector("[data-go]")) || e) == null || a.focus({ preventScroll: !0 });
  }
  const Am = (t) => t.wrap ? t.wrap(t.tiles.map((e) => e.html).join(""), t) : '<div class="tfBlock" data-tf data-k="' + I(t.key) + '" style="order:' + t.order + '"><div class="tfActions">' + t.tiles.map((e) => e.html).join("") + "</div></div>", xp = (t) => t.map((e) => e.key + (e.tiles ? "(" + e.tiles.map((a) => a.key).join(",") + ")" : "")).join(";");
  function Ii() {
    for (let t = u.parentElement || u.getRootNode().host; t; t = t.parentElement || t.getRootNode().host) {
      const e = getComputedStyle(t).overflowY;
      if ((e === "auto" || e === "scroll") && t.scrollHeight > t.clientHeight) return t;
    }
    return document.scrollingElement;
  }
  function Mp(t) {
    const e = Ii(), a = (f) => {
      const d = f.getBoundingClientRect();
      return d.height && d.bottom > 0 && d.top < window.innerHeight;
    }, o = [...N.children, ...N.querySelectorAll(".tfDashTiles > *")].find((f) => !f.matches(".tfDashTiles") && a(f)), s = o == null ? void 0 : o.dataset.k, c = o == null ? void 0 : o.getBoundingClientRect().top;
    t();
    const p = o != null && o.isConnected ? o : s && N.querySelector('[data-k="' + CSS.escape(s) + '"]');
    p != null && p.isConnected && c != null && (e.scrollTop += p.getBoundingClientRect().top - c);
  }
  function oo() {
    if (!m || !N) return;
    const t = bp(), e = (s) => {
      var c;
      return (((c = s.closest("[data-k]")) == null ? void 0 : c.dataset.k) || "") + "|" + s.dataset.iconFor + "|" + (s.dataset.iconName || "");
    }, a = /* @__PURE__ */ new Map();
    N.querySelectorAll("[data-tf] [data-icon-for]").forEach((s) => {
      s.firstElementChild && (a.get(e(s)) || a.set(e(s), []).get(e(s))).push(s.firstElementChild);
    }), N.querySelectorAll("[data-tf]").forEach((s) => s.remove()), Oa.clear();
    const o = document.createElement("div");
    o.innerHTML = t.map((s) => s.tiles ? Am(s) : s.html).join(""), t.forEach((s) => s.tiles ? s.tiles.forEach((c) => Oa.set(c.key, c.html)) : Oa.set(s.key, s.html)), fi = xp(t), o.querySelectorAll("[data-icon-for]").forEach((s) => {
      var p;
      const c = !s.firstElementChild && ((p = a.get(e(s))) == null ? void 0 : p.shift());
      c && s.appendChild(c);
    }), N.append(...o.children), is(t.weather), ss(), Nl.disconnect(), Ke(), Za(N), vc(N), Et(N), dt(), Gp(), ti(), Op(), Pp(), requestAnimationFrame(it);
  }
  const kp = (t) => {
    var a;
    const e = r.activeElement && t.contains(r.activeElement) ? r.activeElement : null;
    return e && { label: e.getAttribute("aria-label"), act: (a = e.dataset) == null ? void 0 : a.act };
  }, lc = (t, e) => {
    var a;
    e && ((a = e.label && t.querySelector('[aria-label="' + CSS.escape(e.label) + '"]') || e.act && t.querySelector('[data-act="' + CSS.escape(e.act) + '"]')) == null || a.focus({ preventScroll: !0 }));
  };
  function cc(t, e) {
    if (!t.querySelector(".tfDacPad"))
      return t.replaceWith(e), e;
    const a = t.matches(".tfDac") && t.querySelector(":scope > .tfDacPad"), o = e.querySelector(":scope > .tfDacPad");
    if (a)
      return (o == null ? void 0 : o.dataset.dac) !== a.dataset.dac ? (t.replaceWith(e), e) : (t.querySelector(":scope > .tfActionHead").replaceWith(e.querySelector(":scope > .tfActionHead")), t.classList.toggle("on", e.classList.contains("on")), ["data-light", "data-tone"].forEach((p) => e.hasAttribute(p) ? t.setAttribute(p, e.getAttribute(p)) : t.removeAttribute(p)), [...t.style].filter((p) => p.startsWith("--") && !p.startsWith("--tf-")).forEach((p) => t.style.removeProperty(p)), [...e.style].forEach((p) => t.style.setProperty(p, e.style.getPropertyValue(p))), t);
    const s = (p) => {
      var f;
      return ((f = p.dataset) == null ? void 0 : f.iconFor) !== void 0;
    };
    if (s(t) && s(e) && !e.children.length && t.dataset.iconFor === e.dataset.iconFor && t.dataset.iconName === e.dataset.iconName && t.firstElementChild)
      return [...t.attributes].forEach((p) => {
        e.hasAttribute(p.name) || t.removeAttribute(p.name);
      }), [...e.attributes].forEach((p) => {
        t.getAttribute(p.name) !== p.value && t.setAttribute(p.name, p.value);
      }), t;
    if (t.tagName !== e.tagName || t.children.length !== e.children.length)
      return t.replaceWith(e), e;
    [...t.attributes].forEach((p) => {
      e.hasAttribute(p.name) || t.removeAttribute(p.name);
    }), [...e.attributes].forEach((p) => t.setAttribute(p.name, p.value));
    const c = [...e.children];
    return [...t.children].forEach((p, f) => cc(p, c[f])), t;
  }
  function Sp(t, e) {
    const a = document.createElement("div");
    a.innerHTML = e;
    const o = kp(t), s = cc(t, a.firstElementChild);
    Za(s), vc(s), Et(s), lc(s, o);
  }
  function Ee() {
    !m || !N || ie || Mp(Lm);
  }
  function Lm() {
    if (To = !1, !N.querySelector("[data-tf]")) {
      oo();
      return;
    }
    const t = bp();
    if (xp(t) !== fi) {
      oo();
      return;
    }
    const e = (a) => Me().some((o) => {
      const s = o.slice(o.indexOf("|") + 1);
      return a === s || a.endsWith(":" + s);
    });
    t.forEach((a) => (a.tiles || [a]).forEach((o) => {
      if (Oa.get(o.key) === o.html) return;
      if (e(o.key) || o.key === "areas" && po) {
        To = !0;
        return;
      }
      const s = N.querySelector('[data-k="' + CSS.escape(o.key) + '"]');
      s && (Oa.set(o.key, o.html), Sp(s, o.html), o.key.startsWith("energy:") && Gp());
    })), ti(), Op(), Pp(), Ut(), dt(), Ie == null || Ie.update(), Fe == null || Fe.forEach((a) => a.update()), u.classList.contains("tfDash") && Ls(), requestAnimationFrame(it);
  }
  const Jn = {
    light: (t) => [["Brightness", t.brightness != null ? Math.round(t.brightness / 2.55) + "%" : null], ["Colour temperature", t.color_temp_kelvin ? Number(t.color_temp_kelvin).toLocaleString() + " K" : null], ["Colour mode", t.color_mode && jt(t.color_mode)]],
    climate: (t) => [["Current temperature", $e(t.current_temperature) + " °C"], ["Target", $e(t.temperature) + " °C"], ["Action", jt(t.hvac_action)]],
    cover: (t) => [["Position", t.current_position != null ? t.current_position + "% open" : null], ["Tilt", t.current_tilt_position != null ? t.current_tilt_position + "% open" : null]],
    humidifier: (t) => [["Current humidity", t.current_humidity + "%"], ["Target", t.humidity + "%"], ["Mode", jt(t.mode)]],
    media_player: (t) => [["Title", t.media_title], ["Artist", t.media_artist], ["Volume", t.volume_level != null ? Math.round(t.volume_level * 100) + "%" : null], ["Source", t.source]],
    vacuum: (t) => [["Battery", t.battery_level + "%"], ["Fan speed", jt(t.fan_speed)], ["Rooms", (t.rooms || []).join(", ") || null]],
    lock: (t) => [["Changed by", t.changed_by]],
    alarm_control_panel: (t) => [["Changed by", t.changed_by]],
    valve: (t) => [["Position", t.current_position != null ? t.current_position + "% open" : null]],
    fan: (t) => [["Speed", t.percentage != null ? t.percentage + "%" : null], ["Oscillating", t.oscillating != null ? t.oscillating ? "Yes" : "No" : null], ["Direction", t.direction && jt(t.direction)]],
    water_heater: (t) => [["Current temperature", t.current_temperature != null ? t.current_temperature + " °C" : null], ["Target", t.temperature != null ? t.temperature + " °C" : null], ["Mode", t.operation_mode && jt(t.operation_mode)], ["Away", t.away_mode && jt(t.away_mode)]],
    plant: (t) => [["Moisture", t.moisture + "%"], ["Light", Number(t.brightness).toLocaleString() + " lx"], ["Temperature", $e(t.temperature) + " °C"], ["Fertility", t.conductivity + " µS/cm"], ["Problems", t.problem === "none" ? "None" : jt(t.problem)]],
    weather: (t) => [["Temperature", t.temperature != null ? t.temperature + " " + (t.temperature_unit || "°C") : null], ["Humidity", t.humidity != null ? t.humidity + "%" : null], ["Wind", t.wind_speed != null ? t.wind_speed + " " + (t.wind_speed_unit || "km/h") : null], ["Pressure", t.pressure != null ? t.pressure + " " + (t.pressure_unit || "hPa") : null]]
  }, Tm = (t) => So(t) ? '<div class="tfMoreNote">Made up for this page</div>' : "";
  function Dm(t, e = {}, a = !1) {
    return '<div class="tfMoreList">' + t.map((o) => '<div class="tfMoreGroup"><div class="tfMoreGroupName">' + I(o.name) + '</div><div class="tfMoreTiles' + (a ? " single" : "") + '">' + o.ids.map((s) => vl(s, e)).join("") + "</div></div>").join("") + "</div>";
  }
  const At = document.createElement("div");
  At.className = "tfMoreBackdrop", At.hidden = !0, u.appendChild(At);
  const xo = document.createElement("div");
  xo.className = "tfMoreBackdrop tfMoreUnder", xo.hidden = !0, u.insertBefore(xo, At);
  const dc = (t, e) => {
    for (let a = t; a && a !== At; a = a.parentElement) {
      const o = getComputedStyle(a).overflowY;
      if ((o === "auto" || o === "scroll") && a.scrollHeight > a.clientHeight + 1 && (e < 0 ? a.scrollTop > 0 : a.scrollTop + a.clientHeight < a.scrollHeight - 1)) return !0;
    }
    return !1;
  };
  let Fi = null;
  At.addEventListener("touchstart", (t) => {
    Fi = { x: t.touches[0].clientX, y: t.touches[0].clientY };
  }, { passive: !0 }), At.addEventListener("touchmove", (t) => {
    var s, c;
    if (!Fi || t.touches.length > 1 || (c = (s = t.target).closest) != null && c.call(s, "input,textarea,select")) return;
    const e = t.touches[0], a = Fi.x - e.clientX, o = Fi.y - e.clientY;
    Fi = { x: e.clientX, y: e.clientY }, Math.abs(o) >= Math.abs(a) && !dc(t.target, o) && t.preventDefault();
  }, { passive: !1 }), At.addEventListener("wheel", (t) => {
    var e, a;
    Math.abs(t.deltaX) > Math.abs(t.deltaY) && ((a = (e = t.target).closest) != null && a.call(e, "[data-more-pages]")) || dc(t.target, t.deltaY) || t.preventDefault();
  }, { passive: !1 });
  const Em = () => window.innerWidth <= 620;
  let na = null;
  At.addEventListener("pointerdown", (t) => {
    const e = At.querySelector(".tfMorePair");
    !Em() || !e || !e.contains(t.target) || !t.isPrimary || At._closing || t.target.closest("input,textarea,select,.tfDacPad,[data-cover-art],.tfPhys,.tfMoreSide,[data-drag],[data-blocks],.tfLightSpace") || (na = { x: t.clientX, y: t.clientY, t: performance.now(), dy: 0, v: 0, pair: e, from: t.target, grab: t.target.matches(".tfMore") || !!t.target.closest(".tfMoreHead") });
  }, !0), At.addEventListener("pointermove", (t) => {
    if (!na || !t.isPrimary) return;
    const e = t.clientY - na.y, a = performance.now();
    if (!na.on) {
      if (Math.abs(t.clientX - na.x) > 8 || e < -8 || !na.grab && dc(na.from, -1)) {
        na = null;
        return;
      }
      if (e < 8) return;
      na.on = !0;
      try {
        At.setPointerCapture(t.pointerId);
      } catch {
      }
    }
    na.v = (e - na.dy) / Math.max(1, a - na.t), na.dy = e, na.t = a, na.pair.style.transform = "translateY(" + Math.max(0, e) + "px)";
  });
  const _p = (t) => {
    if (!na || !t.isPrimary) return;
    const e = na;
    if (na = null, !e.on) return;
    const a = (w) => {
      w.preventDefault(), w.stopImmediatePropagation();
    };
    window.addEventListener("click", a, { capture: !0, once: !0 }), setTimeout(() => window.removeEventListener("click", a, { capture: !0 }), 300);
    const o = t.type === "pointerup" && (e.dy > 120 || e.v > 0.5), s = "translateY(" + Math.max(0, e.dy) + "px)";
    if (e.pair.style.transform = "", !o || Ue()) {
      o ? _c() : e.pair.animate([{ transform: s }, { transform: "none" }], { duration: 320, easing: je.spring });
      return;
    }
    const c = ut;
    At._closing = !0, At.style.pointerEvents = "none", At.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 220, easing: je.exit, fill: "forwards" });
    const p = e.pair.animate([{ transform: s }, { transform: "translateY(calc(100% + 40px))" }], { duration: 220, easing: je.exit, fill: "forwards" });
    let f = !1;
    const d = () => {
      f || (f = !0, At._closing = !1, At.style.pointerEvents = "", At.getAnimations().forEach((w) => w.cancel()), e.pair.getAnimations().forEach((w) => w.cancel()), ut === c && _c());
    };
    p.finished.then(d, d), setTimeout(d, 300);
  };
  At.addEventListener("pointerup", _p), At.addEventListener("pointercancel", _p);
  function pc() {
    const t = At.querySelector(".tfMorePair"), e = At.querySelector(".tfMore");
    t == null || t.classList.toggle("over", window.innerWidth <= 620 || (window.innerWidth - e.offsetWidth) / 2 < 328);
  }
  window.addEventListener("resize", pc, { passive: !0 }), m && ui();
  let Ho = [];
  const Bm = (t) => t === "favourites" || t.startsWith("summary:") || t.startsWith("group:");
  function Pm(t) {
    const e = (P, L = "") => '<div class="tfMoreHead">' + (ut != null && ut.back ? '<button class="tfBack" type="button" data-more-back aria-label="Back">' + Qh + "</button>" : "") + '<div class="activityTitle" id="tfMoreTitle">' + I(P) + "</div>" + L + '<button class="tfBack" type="button" data-more-close aria-label="Close">' + Kc + "</button></div>", a = (P, L) => '<div class="tfMoreNow"><div class="tfMoreState">' + I(P) + "</div></div>", o = Dm;
    if (t === "favourites") {
      const P = da(), L = new Set(P), J = [{ name: "Starred", ids: P }, { name: "Home", ids: Gt.homeVacuums }, { name: "Security", ids: [...Gt.security.alarms, ...Gt.security.locks] }, ...Gt.rooms.map((rt) => ({ name: rt.name, ids: [...rt.actions, ...rt.plugs] }))].map((rt, Q) => Q ? { ...rt, ids: rt.ids.filter((R) => !L.has(R)) } : rt).filter((rt) => rt.ids.length);
      return [e("Favourites"), a(P.length ? P.length + " starred" : "None starred"), o(J, { star: !0 }, !0)];
    }
    const s = (P, { name: L = "", alert: J = !1, plain: rt = !1 } = {}) => {
      const Q = rt ? [] : P.filter((Lt) => si.includes(Lt.split(".")[0])), R = P.filter((Lt) => !Q.includes(Lt)), gt = (Lt) => Lt.startsWith("vacuum.") && $t(Lt).battery_level != null ? $t(Lt).battery_level + "%" : null;
      return '<div class="tfMoreGroup">' + (L ? '<div class="tfMoreGroupName">' + I(L) + "</div>" : "") + '<div class="tfMoreActions">' + Q.map((Lt) => Wn(Lt, !0)).join("") + R.map((Lt) => vl(Lt, { plain: rt, alert: J, say: rt ? gt(Lt) : null })).join("") + "</div></div>";
    };
    if (t.startsWith("summary:")) {
      const P = ks().find((Q) => Q.key === t.slice(8));
      if (!P) return null;
      const L = P.key === "light" ? (P.groups || []).flatMap((Q) => Q.ids) : [], J = L.some((Q) => {
        var R;
        return ((R = k[Q]) == null ? void 0 : R.state) === "on";
      }), rt = L.length ? '<button class="primary" type="button" data-acts="' + Jr(L.map((Q) => ["light", J ? "turn_off" : "turn_on", Q])) + '">' + (J ? "Turn all off" : "Turn all on") + "</button>" : "";
      return [e(P.name), '<div class="tfMoreNowRow">' + a(P.value) + rt + "</div>", ...(P.groups || []).map((Q) => s(Q.ids, { name: Q.name === P.name ? "" : Q.name, alert: Q.alert, plain: P.plain }))];
    }
    if (t.startsWith("group:")) {
      const [, P, L] = t.split(":"), J = Gt.rooms.find((R) => R.id === P), rt = J && on(J).find((R) => R.key === L);
      if (!rt) return null;
      const Q = rt.acts ? '<button class="primary" type="button" data-acts="' + Jr(rt.acts) + '">' + (rt.on ? "Turn all off" : "Turn all on") + "</button>" : "";
      return [e(J.name + " " + rt.label.toLowerCase()), '<div class="tfMoreNowRow">' + a(rt.value) + Q + "</div>", s(qn(J, L))];
    }
    const c = t.split(".")[0], p = k[t], f = si.includes(c) || Yi.includes(c) ? mt(t) : hc(t), d = t0(t), w = [...d ? d.pages.map((P) => ({ name: P.name, svg: P.svg, tabs: P.tabs, html: P.space + '<div class="tfMoreCtl"' + Mr(t).replace(" data-light", "") + ">" + P.rows.filter(Boolean).join("") + "</div>" })) : [{ name: "Control", svg: fa, ...Er(t) ? { tabs: Dp() } : {}, html: Nm(t) + (Er(t) ? Ns(t) : "") + (c === "plant" ? d0(t).join("") : "") + f.sections.filter(Boolean).join("") }], { name: "Info", svg: ed, html: i0(t) }];
    ut && ut.page == null && (ut.page = 0), ut && (ut.pages = w.length);
    const S = (ut == null ? void 0 : ut.page) || 0, M = (ut == null ? void 0 : ut.mode) || "", C = w.length - 1, A = !!(d != null && d.infoButton), H = w.flatMap((P, L) => (A && L === C ? [] : P.tabs || [{ name: P.name, svg: P.svg }]).map((J) => ({ ...J, page: L }))), F = (P) => P.page === S && (P.mode == null || P.mode === M);
    return [
      Hm(t, f),
      '<div class="tfMorePages' + (d ? " tfMorePop" : "") + (M && S === 0 ? " tfMoreHold" : "") + '" data-more-pages>' + w.map((P) => '<section class="tfMorePage" aria-label="' + P.name + '" data-mode="' + M + '">' + P.html + "</section>").join("") + "</div>",
      // the pages' icons in place of their dots (Matt, 12 Nov): Control's sliders and Info's (i); a light's Colour its palette first
      // a light's switch at the foot's left, opposite its (i) (Matt, 2 Dec); the head's icon still turns it on and off too
      (A ? '<div class="tfMoreFoot">' + (c === "light" ? '<button class="switch tfMoreFootSwitch' + ((p == null ? void 0 : p.state) === "on" ? " on" : "") + '" type="button" role="switch" aria-checked="' + ((p == null ? void 0 : p.state) === "on") + '" aria-label="' + I(yt(t)) + '" data-act="' + Rt("light", "toggle", t) + '"></button>' : '<span class="tfMoreFootGap"></span>') : "") + (H.length ? '<div class="tfMoreDots tfMorePageIcons" data-n="' + H.length + '" role="tablist" aria-label="' + (A ? "Views" : "Pages") + '"><div class="rubberIndicator" aria-hidden="true"></div>' + H.map((P) => '<button type="button" role="tab" aria-selected="' + F(P) + '" aria-label="' + P.name + '" title="' + P.name + '" data-more-page="' + P.page + '"' + (P.mode != null ? ' data-more-mode="' + P.mode + '"' : "") + (F(P) ? "" : ' tabindex="-1"') + ">" + P.svg + "</button>").join("") + "</div>" : "") + /* when the tabs don't fit the foot (a phone, four views): one button shows the view you're on, and a menu rises
         from it with each view's icon and name (Matt, 3 Dec: "a drop-up menu where you click on it and it would show
         the options"). CSS picks the pill or this by the foot's width */
      (H.length > 2 ? '<div class="tfMoreDrop" data-n="' + H.length + '"><button class="tfMoreDropBtn" type="button" aria-haspopup="listbox" aria-expanded="false" aria-label="' + (A ? "Views" : "Pages") + '"><span class="tfMoreDropNow">' + (H.find(F) || H[0]).svg + "</span>" + Cb + '</button><div class="tfMoreDropMenu" role="listbox" aria-label="' + (A ? "Views" : "Pages") + '">' + H.map((P) => '<button type="button" role="option" aria-selected="' + F(P) + '" data-more-page="' + P.page + '"' + (P.mode != null ? ' data-more-mode="' + P.mode + '"' : "") + ">" + P.svg + "<span>" + I(P.name) + "</span></button>").join("") + "</div></div>" : "") + (A ? '<button class="tfMoreInfoBtn" type="button" aria-label="Info" title="Info" aria-pressed="' + (S === C) + '" data-more-page="' + C + '" data-more-toggle>' + ed + "</button></div>" : "")
    ];
  }
  const Rm = (t, e) => {
    const a = t.split(".")[0], o = k[t], s = o.attributes;
    if (a === "light") return Ae(t);
    const c = a === "climate" ? jt(s.hvac_action || o.state) : a === "humidifier" ? jt(s.action || o.state) : a === "water_heater" ? jt(s.operation_mode || o.state) : a === "fan" && o.state === "on" && s.percentage != null ? s.percentage + "%" : (a === "valve" || a === "cover") && s.current_position != null && o.state !== "closed" ? s.current_position + "%" : Ae(t);
    return [e, c].filter(Boolean).join(" · ");
  };
  function Hm(t, e, a) {
    var p, f, d, w, S;
    const o = (p = Gt.areaOf) == null ? void 0 : p.call(Gt, t), s = o && (((f = Gt.rooms.find((M) => M.id === o)) == null ? void 0 : f.name) || ((S = (w = (d = i()) == null ? void 0 : d.areas) == null ? void 0 : w[o]) == null ? void 0 : S.name)) || "", c = e.button ? Fn(t, e) : '<div class="tfIcon"' + Se(t, e.icon) + "></div>";
    return '<div class="tfMoreHead tfMoreTileHead' + (e.on ? " on" : "") + '"' + (e.tone ? ' data-tone="' + e.tone + '"' : "") + Mr(t) + ">" + (ut != null && ut.back ? '<button class="tfBack" type="button" data-more-back aria-label="Back">' + Qh + "</button>" : "") + c + '<div class="tfName"><span class="activityRowName" id="tfMoreTitle">' + I(yt(t)) + '</span><span class="activityRowMeta">' + I(Rm(t, s)) + '</span></div><button class="tfBack" type="button" data-more-close aria-label="Close">' + Kc + "</button></div>";
  }
  const Om = ["lock", "alarm_control_panel", "switch", "input_boolean", "fan", "valve", "media_player", "automation", "script", "scene", "button"];
  function hc(t) {
    var s;
    const e = t.split(".")[0], a = ((s = k[t]) == null ? void 0 : s.state) === "on", o = Yi.includes(e) ? { act: Rt(e, "toggle", t), label: "Turn " + yt(t) + (a ? " off" : " on") } : e === "scene" || e === "script" ? { act: Rt(e, "turn_on", t), label: "Run " + yt(t) } : null;
    return { sections: [], on: a, button: o, icon: Ka(t) };
  }
  function Nm(t) {
    const e = t.split(".")[0];
    if (Om.includes(e) || e === "light" && !X(t)) {
      const s = si.includes(e) ? mt(t) : hc(t);
      return s != null && s.button ? '<div class="tfMoreSpace tfMoreSwitch' + (s.on ? " on" : "") + '"' + (s.tone ? ' data-tone="' + s.tone + '"' : "") + Mr(t) + ">" + Fn(t, s) + "</div>" : "";
    }
    if (e === "cover") return '<div class="tfMoreSpace tfMoreFill"><div data-cover-art="' + I(t) + '"></div></div>';
    if (e === "light" && X(t)) return '<div class="tfMoreSpace tfMoreFill"><div class="tfDacPad" data-dac="more:' + I(t) + '"></div></div>';
    const { big: a, lines: o } = n0(t);
    return '<div class="tfMoreSpace"><div class="tfMoreBig' + (Bt("pos", t) != null ? " live" : "") + '"><span class="tfMoreNum">' + I(a[0]) + "</span>" + (a[1] ? '<span class="tfMoreUnit">' + I(a[1]) + "</span>" : "") + '</div><div class="tfMoreFacts">' + o.map(([s, c]) => '<div class="tfMoreFact"><span>' + I(s) + "</span><span>" + I(c) + "</span></div>").join("") + "</div></div>";
  }
  const Im = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19,1L17.74,3.75L15,5L17.74,6.26L19,9L20.25,6.26L23,5L20.25,3.75M9,4L6.5,9.5L1,12L6.5,14.5L9,20L11.5,14.5L17,12L11.5,9.5M19,15L17.74,17.74L15,19L17.74,20.25L19,23L20.25,20.25L23,19L20.25,17.74"/></svg>', Fm = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.5,12A1.5,1.5 0 0,1 16,10.5A1.5,1.5 0 0,1 17.5,9A1.5,1.5 0 0,1 19,10.5A1.5,1.5 0 0,1 17.5,12M14.5,8A1.5,1.5 0 0,1 13,6.5A1.5,1.5 0 0,1 14.5,5A1.5,1.5 0 0,1 16,6.5A1.5,1.5 0 0,1 14.5,8M9.5,8A1.5,1.5 0 0,1 8,6.5A1.5,1.5 0 0,1 9.5,5A1.5,1.5 0 0,1 11,6.5A1.5,1.5 0 0,1 9.5,8M6.5,12A1.5,1.5 0 0,1 5,10.5A1.5,1.5 0 0,1 6.5,9A1.5,1.5 0 0,1 8,10.5A1.5,1.5 0 0,1 6.5,12M12,3A9,9 0 0,0 3,12A9,9 0 0,0 12,21A1.5,1.5 0 0,0 13.5,19.5C13.5,19.11 13.35,18.76 13.11,18.5C12.88,18.23 12.73,17.88 12.73,17.5A1.5,1.5 0 0,1 14.23,16H16A5,5 0 0,0 21,11C21,6.58 16.97,3 12,3Z"/></svg>', Wm = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="5" width="14" height="14" rx="4"/></svg>', qm = ["light", "climate", "fan", "humidifier", "water_heater", "alarm_control_panel", "cover", "lock", "valve", "switch", "input_boolean"], Oo = (t, e) => '<div class="tfMoreField"><div class="tfMoreLabel">' + I(t) + "</div>" + e + "</div>", ro = (t, e) => Fa("tfSeg", t, e), uc = (t, e, a, o, s, c) => '<div class="tfBar tfPopBar ' + t + '" role="slider" tabindex="0" aria-label="' + I(o) + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + Math.round(a) + '" aria-valuetext="' + I(s) + '" data-drag="' + I(t + "|" + e) + '"><i style="width:' + Math.max(0, Math.min(100, a)) + '%"><output class="tfBarVal">' + I(s) + "</output></i>" + (c ? '<span class="tfBarIcon"' + Se("", c, o) + "></span>" : "") + "</div>", Qn = (t, e) => '<div class="tfMoreSpace tfMoreSwitch' + (e.on ? " on" : "") + '"' + (e.tone ? ' data-tone="' + e.tone + '"' : "") + Mr(t) + ">" + Fn(t, e) + "</div>", fc = (t, e, a) => '<div class="tfMoreSpace"><div class="tfMoreBig"><span class="tfMoreNum">' + I(t) + "</span>" + (e ? '<span class="tfMoreUnit">' + I(e) + "</span>" : "") + '</div><div class="tfMoreFacts">' + a.filter(([, o]) => o != null && o !== "").map(([o, s]) => '<div class="tfMoreFact"><span>' + I(o) + "</span><span>" + I(s) + "</span></div>").join("") + "</div></div>", Cp = () => '<input class="tfMoreCode" type="password" inputmode="numeric" autocomplete="off" placeholder="Code" aria-label="Code" data-code value="' + I((ut == null ? void 0 : ut.code) || "") + '">', Os = (t, e, a, o, s) => ({ label: o, pressed: s, html: null, coded: [t, e, a].join("|") }), Ap = (t, e) => '<div class="tfSeg" role="group" aria-label="' + I(t) + '">' + e.map((a) => '<button type="button" data-coded="' + I(a.coded) + '" aria-pressed="' + !!a.pressed + '">' + I(a.label) + "</button>").join("") + "</div>", Lp = (t, e, a) => ro(yt(t), [{ label: "Off", act: Rt(e, "turn_off", t), pressed: !a }, { label: "On", act: Rt(e, "turn_on", t), pressed: a }]), Dr = /* @__PURE__ */ new Map(), Vm = [0, 33, 67, 100], jm = [{ label: "Off", a: 180 }, { label: "Low", a: 240 }, { label: "Medium", a: 300 }, { label: "High", a: 360 }];
  function Er(t, e = "phys") {
    if (!E || !k[t]) return null;
    const a = t.split(".")[0], o = k[t].attributes, s = W === "rocker" ? "rocker" : "toggle";
    return a === "light" ? e === "physon" ? s : $r(t).some((c) => c !== "onoff") ? "lightdial" : s : a === "climate" ? Number.isFinite(Number(o.temperature)) ? "dial" : null : a === "fan" ? o.percentage != null ? "rotary" : s : ["switch", "input_boolean", "lock", "automation", "siren"].includes(a) ? s : a === "cover" ? o.current_position == null ? s : null : a === "valve" ? "guarded" : a === "scene" || a === "script" || a === "button" ? "push" : null;
  }
  const Ns = (t, e = "phys") => '<div class="tfMoreSpace tfPhys" data-pv="' + e + '" data-phys="' + I(t) + '"></div>', mc = (t) => {
    const e = t.split(".")[0], a = k[t].state;
    return e === "lock" ? a === "locked" : e === "cover" ? a !== "closed" : a === "on";
  }, Tp = (t, e, a) => (t === "lock" ? Qe("lock", a ? "lock" : "unlock", e) : t === "cover" ? Qe("cover", a ? "open_cover" : "close_cover", e) : Qe(t, a ? "turn_on" : "turn_off", e)).catch(() => {
  }), zm = (t) => t === "lock" ? ["Locked", "Unlocked"] : t === "cover" ? ["Open", "Closed"] : ["On", "Off"], Gm = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21,16.5C21,16.88 20.79,17.21 20.47,17.38L12.57,21.82C12.41,21.94 12.21,22 12,22C11.79,22 11.59,21.94 11.43,21.82L3.53,17.38C3.21,17.21 3,16.88 3,16.5V7.5C3,7.12 3.21,6.79 3.53,6.62L11.43,2.18C11.59,2.06 11.79,2 12,2C12.21,2 12.41,2.06 12.57,2.18L20.47,6.62C20.79,6.79 21,7.12 21,7.5V16.5M12,4.15L6.04,7.5L12,10.85L17.96,7.5L12,4.15M5,15.91L11,19.29V12.58L5,9.21V15.91M19,15.91V9.21L13,12.58V19.29L19,15.91Z"/></svg>', Dp = (t) => [{ name: "Physical", svg: Gm, mode: "phys" }, ...t != null && t.length ? t : [{ name: "Control", svg: fa, mode: "" }]], $m = (t) => t <= 0 ? 0 : t <= 33 ? 1 : t <= 67 ? 2 : 3;
  function Wi(t, e) {
    const a = k[t], o = a.attributes, s = a.state === "on";
    return e === "fader" ? [s ? ho(a) / 100 : 0] : e === "dial" ? [Number(o.temperature), Number.isFinite(Number(o.current_temperature)) ? Number(o.current_temperature) : null] : e === "rotary" ? [s ? $m(Number(o.percentage) || 0) : 0] : e === "guarded" ? [a.state === "open" || a.state === "opening"] : [mc(t)];
  }
  function Um(t, e, a = "phys") {
    const o = document.createElement("div");
    o.className = "tfMoreSpace tfPhys";
    const s = t.split(".")[0], c = k[t].attributes, p = { id: t, kind: e, pv: a, el: o, quiet: 0, timers: {} }, f = (C, A = 260, H = "one") => {
      p.quiet = performance.now() + 2500, clearTimeout(p.timers[H]), p.timers[H] = setTimeout(C, A);
    }, d = { camera: _, fill: D === "fill", label: yt(t) };
    if (e === "push" && (p.ctl = new cb(o, { ...d, onChange: () => Qe(s, s === "button" ? "press" : "turn_on", t).catch(() => {
    }) })), e === "rocker" && (p.ctl = new Yc(o, { ...d, on: mc(t), onChange: (C) => f(() => Tp(s, t, C), 0) })), e === "toggle" && (p.ctl = new $h(o, { ...d, on: mc(t), labels: zm(s), onChange: (C) => f(() => Tp(s, t, C), 0) })), e === "lightdial") {
      const C = Rp(o, d, t, (A, H) => f(() => Zm(t, A, H).catch(() => {
      }), A === "bright" ? 260 : 300, A));
      p.ctls = C.ctls, p.sync = C.sync;
    }
    if (e === "fader" && (p.ctl = new db(o, { ...d, value: Wi(t, e)[0], onChange: (C) => f(() => (Math.round(C * 100) ? Qe("light", "turn_on", t, { brightness_pct: Math.round(C * 100) }) : Qe("light", "turn_off", t)).catch(() => {
    })) })), e === "dial") {
      const [C, A] = Wi(t, e), H = Number(c.min_temp), F = Number(c.max_temp);
      p.ctl = new Gh(o, { ...d, value: C, now: A ?? C, min: Number.isFinite(H) ? H : 7, max: Number.isFinite(F) ? F : 35, onChange: (P) => f(() => Qe("climate", "set_temperature", t, { temperature: P }).catch(() => {
      }), 450) });
    }
    e === "rotary" && (p.ctl = new pb(o, { ...d, positions: jm, index: Wi(t, e)[0], onChange: (C) => f(() => (C ? Qe("fan", "set_percentage", t, { percentage: Vm[C] }) : Qe("fan", "turn_off", t)).catch(() => {
    })) })), e === "guarded" && (p.ctl = new hb(o, { ...d, on: Wi(t, e)[0], onChange: (C) => f(() => Qe("valve", C ? "open_valve" : "close_valve", t).catch(() => {
    }), 0) })), p.ctls || (p.ctls = [p.ctl], p.sync = () => p.ctl.show(...Wi(t, e))), p.fit = () => p.ctls.forEach((C) => {
      const A = C.svg.parentElement.getBoundingClientRect();
      C.setBox(A.width, A.height);
    });
    const w = new ResizeObserver(p.fit);
    p.ctls.forEach((C) => w.observe(C.svg.parentElement)), p.ro = w;
    const S = "phys|" + t;
    o.addEventListener("pointerdown", () => {
      ba.add(S), Vt(S);
    });
    const M = () => {
      ba.has(S) && (ba.delete(S), To && Ee());
    };
    return o.addEventListener("pointerup", M), o.addEventListener("pointercancel", M), p;
  }
  function Ep(t) {
    t.querySelectorAll("[data-phys]").forEach((e) => {
      const a = e.dataset.phys, o = e.dataset.pv || "phys", s = Er(a, o), c = a + "|" + o;
      if (!s) {
        e.remove();
        return;
      }
      let p = Dr.get(c);
      (!p || p.kind !== s) && (p = Um(a, s, o), Dr.set(c, p)), p.el.dataset.pv = o, e.replaceWith(p.el), p.fit(), Bp(p);
    });
  }
  function Bp(t) {
    !k[t.id] || performance.now() < t.quiet || t.sync();
  }
  const Pp = () => {
    Dr.forEach((t, e) => {
      var a;
      t.el.isConnected ? Bp(t) : ((a = t.ro) == null || a.disconnect(), Dr.delete(e));
    });
  }, Ym = {
    bright: () => ({ min: 0, max: 100, step: 1, tick: 2, major: 25, now: 0, labelOf: (t) => t % 50 === 0 ? t + "%" : null, title: "Brightness" }),
    colour: () => ({ min: 0, max: 360, step: 5, tick: 10, major: 3, tint: (t) => "hsl(" + t + ",100%,55%)", labelOf: () => null, title: "Colour" }),
    warm: (t) => {
      const [e, a] = Eo(t);
      return { min: e, max: a, step: 50, tick: 100, major: 5, tint: Qm, labelOf: () => null, title: "Tone", reverse: !0 };
    }
    // white on the left to orange on the right // no numbers on it (Matt, 25 Nov): the colours say it
  };
  function Rp(t, e, a, o) {
    const s = a ? $r(a) : ["hs", "color_temp"], c = s.some((H) => _a.includes(H)), p = s.includes("color_temp"), f = (H) => {
      if (!a) return { bright: 64, colour: 30, warm: 3e3 }[H];
      const [F, , P, L] = Jm(a);
      return H === "bright" ? Math.round(F * 100) : H === "colour" ? P ?? 30 : L ?? Math.round(Eo(a).reduce((J, rt) => J + rt) / 2);
    };
    let d = c ? "colour" : p ? "warm" : null;
    const w = (H) => ({ ...Ym[H](a), value: f(H) }), S = document.createElement("div");
    S.className = "tfPhysLightDial", t.appendChild(S);
    const M = document.createElement("div");
    M.className = "tfPhysCell dial", S.appendChild(M);
    const C = new ub(M, {
      ...e,
      bright: w("bright"),
      second: d ? w(d) : null,
      onChange: (H, F) => o(H === "bright" ? "bright" : d, F)
    }), A = [C];
    if (c && p) {
      const H = document.createElement("div");
      H.className = "tfPhysCell mini", S.appendChild(H);
      const F = new Yc(H, {
        ...e,
        label: "Outer ring sets colour or tone",
        on: !0,
        labels: ["Colour", "Tone"],
        textSize: 9,
        bare: !0,
        onChange: (P) => {
          d = P ? "colour" : "warm", C.setSecond(w(d));
        }
      });
      A.push(F);
    }
    return { ctls: A, sync: () => {
      a && (C.show("bright", f("bright")), d && C.show("second", f(d)));
    } };
  }
  const Zm = (t, e, a) => {
    var o;
    return e === "bright" ? a ? Qe("light", "turn_on", t, { brightness_pct: a }) : Qe("light", "turn_off", t) : e === "colour" ? Qe("light", "turn_on", t, { hs_color: [a % 360, ((o = k[t].attributes.hs_color) == null ? void 0 : o[1]) || 100] }) : Qe("light", "turn_on", t, { color_temp_kelvin: a });
  }, Km = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="M12 2a10 10 0 1 1 0 20a10 10 0 0 1 0-20Zm0 3a7 7 0 1 0 0 14a7 7 0 0 0 0-14Zm-1 2h2v5h-2Z"/></svg>', Xm = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 15h12a3 3 0 0 1 0 6H6a3 3 0 0 1 0-6Zm5-11h2v10h-2Zm1-2a2.5 2.5 0 1 1 0 5a2.5 2.5 0 0 1 0-5Z"/></svg>', Jm = (t) => {
    const e = k[t], a = e.attributes, o = e.state === "on", s = a.hs_color ? Math.round(a.hs_color[0] / 5) * 5 : null, c = a.color_temp_kelvin ? Math.round(a.color_temp_kelvin / 50) * 50 : null;
    return [ho(e) / 100, o, s, c];
  }, Qm = (t) => {
    const e = t / 100, a = (p) => Math.max(0, Math.min(255, Math.round(p))), o = e <= 66 ? 255 : 329.698727446 * Math.pow(e - 60, -0.1332047592), s = e <= 66 ? 99.4708025861 * Math.log(e) - 161.1195681661 : 288.1221695283 * Math.pow(e - 60, -0.0755148492), c = e >= 66 ? 255 : e <= 19 ? 0 : 138.5177312231 * Math.log(e - 10) - 305.0447927307;
    return "rgb(" + a(o) + "," + a(s) + "," + a(c) + ")";
  };
  function t0(t) {
    const e = r0(t);
    if (e && Er(t) && t.startsWith("light.") && Er(t) === "lightdial") {
      const a = e.pages[0].tabs || [], o = (s) => a.find((c) => c.mode === s);
      e.pages[0].space += Ns(t, "phys") + Ns(t, "physon"), e.pages[0].tabs = [{ name: "Dial", svg: Km, mode: "phys" }, { name: "On and off", svg: Xm, mode: "physon" }, o("dac"), o("") || { name: "Sliders", svg: fa, mode: "" }, o("colour")].filter(Boolean);
    } else e && Er(t) && (e.pages[0].space += Ns(t), e.pages[0].tabs = Dp(e.pages[0].tabs));
    return e;
  }
  const e0 = [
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
  ], a0 = (t) => {
    var e;
    return ((e = e0.find(([a]) => a.test(t.toLowerCase()))) == null ? void 0 : e[1]) || "mdi:creation";
  };
  function o0(t) {
    var f;
    const e = $t(t), a = ((f = k[t]) == null ? void 0 : f.state) === "on", o = (e.effect_list || []).filter((d) => d && !/^(none|off)$/i.test(d)), s = Object.keys(k).filter((d) => d.startsWith("scene.") && ($t(d).entity_id || []).includes(t)).sort((d, w) => yt(d).localeCompare(yt(w)));
    if (!o.length && !s.length) return "";
    const c = (d, w, S, M, C) => '<button class="tfFx" type="button" aria-pressed="' + C + '" data-act="' + M + '"><span class="tfIcon"' + Se(S, w, d) + '></span><span class="tfFxName">' + I(d) + "</span></button>", p = (d, w) => '<div class="tfFxGroup"><div class="tfMoreGroupName">' + d + '</div><div class="tfFxGrid">' + w.join("") + "</div></div>";
    return '<div class="tfFxSpace">' + (o.length ? p("Effects", o.map((d) => c(d, a0(d), "", Rt("light", "turn_on", t, { effect: d }), a && e.effect === d))) : "") + (s.length ? p("Scenes", s.map((d) => c(yt(d), $t(d).icon || "mdi:palette", d, Rt("scene", "turn_on", d), !1))) : "") + "</div>";
  }
  function r0(t) {
    var c, p, f;
    const e = t.split(".")[0], a = k[t], o = a.attributes;
    if (!qm.includes(e)) return null;
    const s = si.includes(e) || Yi.includes(e) ? mt(t) : hc(t);
    if (e === "light") {
      const d = a.state === "on", w = $r(t), [S, M] = Eo(t), C = Bt("bright", t, d ? ho(a) : 0), A = Bt("ctf", t, d && o.color_mode === "color_temp" ? o.color_temp_kelvin : null), H = Bt("huev", t, d && _a.includes(o.color_mode) && o.hs_color ? o.hs_color[0] : null), F = w.includes("color_temp"), P = w.some((ta) => _a.includes(ta)), L = X(t), J = (ta, ja, Mo, Br) => '<div class="tfBar tfVBar ' + ta + '" data-axis="y" role="slider" tabindex="0" aria-orientation="vertical" aria-label="' + I(yt(t) + " " + ja.toLowerCase()) + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + Math.round(Mo) + '" data-drag="' + ta + "|" + I(t) + '">' + Br + "</div>", rt = (ta, ja, Mo = "") => '<div class="tfVCol' + Mo + '">' + ja + "</div>", Q = !d && Ja[t] != null ? '<span class="tfVWas" aria-hidden="true" style="bottom:' + Ja[t] + '%"></span>' : "", R = rt("Brightness", J("bright", "Brightness", C, '<i style="height:' + C + '%"></i>' + Q + '<span class="tfBarIcon"' + Se("", "mdi:white-balance-sunny", "Brightness") + "></span>"));
      d && Ia(t, o.color_mode === "color_temp" ? o.color_temp_kelvin : null, _a.includes(o.color_mode) && o.hs_color ? o.hs_color[0] : null);
      const gt = en[t] || {}, Lt = A ?? gt.k ?? Math.round((S + M) / 2), Ht = H ?? gt.h ?? 0, pt = Math.max(0, Math.min(1, (Lt - S) / Math.max(1, M - S))), _t = (ta, ja, Mo, Br, Kt) => '<div class="tfBar tfVBar tfWheel ' + ta + (Kt ? "" : " tfWheelOff") + '" style="--f:' + Math.round(Mo * 1e4) / 1e4 + ";--pick:" + Yo(ta, Mo) + ";background-image:" + _r(ta) + '" data-axis="y" role="slider" tabindex="0" aria-orientation="vertical" aria-label="' + I(yt(t) + " " + ja.toLowerCase()) + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + Math.round(Br) + '" data-drag="' + ta + "|" + I(t) + '"><b></b>' + // off, Warmth keeps the same thin line as Brightness, across its marker where it was last (Matt, 8 Dec)
      (!Kt && ta === "ctf" ? '<span class="tfVWas tfVWasWheel" aria-hidden="true"></span>' : "") + "</div>", zt = F ? rt("Warmth", _t("ctf", "Warmth", pt, pt * 100, d && A != null), " tfVWarm") : "", Xt = P ? rt("Colour", _t("huev", "Colour", Ht / 360, Ht / 3.6, d && H != null), " tfVColour") : "", ue = '<div class="tfVCols">' + R + (zt || Xt ? '<div class="tfVSwap">' + zt + Xt + "</div>" : "") + "</div>", we = L ? '<div class="tfLightPad"><div class="tfDacPad" data-dac="more:' + I(t) + '"></div></div>' : "", Jt = [P && { name: "Colour", svg: Fm, mode: "colour" }, L && { name: "Dual Axis Controller", svg: Wm, mode: "dac" }, { name: "Sliders", svg: fa, mode: "" }].filter(Boolean), ce = o0(t), Xe = { name: "Control", svg: fa, space: '<div class="tfMoreSpace tfLightSpace">' + ue + we + "</div>", rows: [], tabs: Jt.length > 1 || ce ? Jt : [] };
      return { infoButton: !0, pages: ce ? [Xe, { name: "Effects", svg: Im, space: ce, rows: [] }] : [Xe] };
    }
    if (e === "climate") {
      const d = o.target_temp_step || 0.5, w = Number(o.temperature), S = Number(o.target_temp_low), M = Number(o.target_temp_high), C = (P) => Rt("climate", "set_temperature", t, P), A = (P, L, J, rt, Q) => (L == null ? void 0 : L.length) && Oo(P, ro(P, L.map((R) => ({ label: jt(R), act: Rt("climate", rt, t, { [Q]: R }), pressed: (J === "state" ? a.state : o[J]) === R })))), H = Number.isFinite(S) && Number.isFinite(M) && Oo("Range", '<div class="tfMoreRange">' + La("Low", $e(S) + " °C", C({ target_temp_low: S - d, target_temp_high: M }), C({ target_temp_low: S + d, target_temp_high: M })) + La("High", $e(M) + " °C", C({ target_temp_low: S, target_temp_high: M - d }), C({ target_temp_low: S, target_temp_high: M + d })) + "</div>"), F = Number(o.humidity);
      return { pages: [{
        name: "Control",
        svg: fa,
        space: fc($e(o.current_temperature), "°C", [["Target", Number.isFinite(w) ? $e(w) + " °C" : null], ["Humidity", o.current_humidity != null ? o.current_humidity + "%" : null], ["Action", o.hvac_action && jt(o.hvac_action)]]),
        rows: [
          Number.isFinite(w) && La("Target temperature", $e(w) + " °C", C({ temperature: w - d }), C({ temperature: w + d })),
          H,
          A("Mode", o.hvac_modes, "state", "set_hvac_mode", "hvac_mode"),
          A("Fan", o.fan_modes, "fan_mode", "set_fan_mode", "fan_mode"),
          A("Swing", o.swing_modes, "swing_mode", "set_swing_mode", "swing_mode"),
          A("Preset", o.preset_modes, "preset_mode", "set_preset_mode", "preset_mode"),
          Number.isFinite(F) && o.min_humidity != null && Oo("Humidity", La("Target humidity", F + "%", Rt("climate", "set_humidity", t, { humidity: F - 1 }), Rt("climate", "set_humidity", t, { humidity: F + 1 })))
        ]
      }] };
    }
    if (e === "fan") {
      const d = a.state === "on", w = Bt("fan", t, d && Number(o.percentage) || 0), S = o.percentage != null;
      return { pages: [{ name: "Control", svg: fa, space: Qn(t, s), rows: S ? [
        uc("fan", t, w, yt(t) + " speed", w + "%", "mdi:fan"),
        o.oscillating != null && Oo("Oscillate", ro("Oscillate", [{ label: "Off", act: Rt("fan", "oscillate", t, { oscillating: !1 }), pressed: !o.oscillating }, { label: "On", act: Rt("fan", "oscillate", t, { oscillating: !0 }), pressed: !!o.oscillating }])),
        o.direction && Oo("Direction", ro("Direction", [["forward", "Forward"], ["reverse", "Reverse"]].map(([M, C]) => ({ label: C, act: Rt("fan", "set_direction", t, { direction: M }), pressed: o.direction === M })))),
        ((c = o.preset_modes) == null ? void 0 : c.length) && Oo("Preset", ro("Preset", o.preset_modes.map((M) => ({ label: jt(M), act: Rt("fan", "set_preset_mode", t, { preset_mode: M }), pressed: o.preset_mode === M }))))
      ] : [Lp(t, "fan", d)] }] };
    }
    if (e === "humidifier") {
      const d = Number(o.humidity);
      return { pages: [{ name: "Control", svg: fa, space: fc(String(o.current_humidity), "%", [["Target", Number.isFinite(d) ? d + "%" : null], ["Action", o.action && jt(o.action)]]), rows: [
        Number.isFinite(d) && La("Target humidity", d + "%", Rt("humidifier", "set_humidity", t, { humidity: d - 1 }), Rt("humidifier", "set_humidity", t, { humidity: d + 1 })),
        ((p = o.available_modes) == null ? void 0 : p.length) && Oo("Mode", ro("Mode", o.available_modes.map((w) => ({ label: jt(w), act: Rt("humidifier", "set_mode", t, { mode: w }), pressed: o.mode === w }))))
      ] }] };
    }
    if (e === "water_heater") {
      const d = Number(o.temperature), w = o.target_temp_step || 1;
      return { pages: [{ name: "Control", svg: fa, space: fc($e(o.current_temperature).replace(/\.0$/, ""), "°C", [["Target", Number.isFinite(d) ? String(d).replace(/\.0$/, "") + " °C" : null], ["Mode", jt(o.operation_mode || a.state)]]), rows: [
        Number.isFinite(d) && La("Target temperature", d + " °C", Rt("water_heater", "set_temperature", t, { temperature: d - w }), Rt("water_heater", "set_temperature", t, { temperature: d + w })),
        ((f = o.operation_list) == null ? void 0 : f.length) && Oo("Mode", ro("Mode", o.operation_list.map((S) => ({ label: jt(S), act: Rt("water_heater", "set_operation_mode", t, { operation_mode: S }), pressed: (o.operation_mode || a.state) === S })))),
        o.away_mode != null && Oo("Away", ro("Away", [{ label: "Off", act: Rt("water_heater", "set_away_mode", t, { away_mode: !1 }), pressed: o.away_mode !== "on" }, { label: "On", act: Rt("water_heater", "set_away_mode", t, { away_mode: !0 }), pressed: o.away_mode === "on" }]))
      ] }] };
    }
    if (e === "alarm_control_panel") {
      const d = [...mu, ["armed_vacation", "Vacation", "alarm_arm_vacation", 32]].filter(([, , , M]) => !M || ke(t, M)), w = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "clear", "0", "back"], S = '<div class="tfMoreSpace tfMoreKeypad">' + Cp() + '<div class="tfKeypad">' + w.map((M) => '<button type="button" data-key="' + M + '"' + (M === "back" ? ' aria-label="Delete"' : "") + ">" + (M === "clear" ? "Clear" : M === "back" ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22,3H7C6.31,3 5.77,3.35 5.41,3.88L0,12L5.41,20.11C5.77,20.64 6.31,21 7,21H22A2,2 0 0,0 24,19V5A2,2 0 0,0 22,3M22,19H7.07L2.4,12L7.06,5H22V19M10.41,17L14,13.41L17.59,17L19,15.59L15.41,12L19,8.41L17.59,7L14,10.59L10.41,7L9,8.41L12.59,12L9,15.59L10.41,17Z"/></svg>' : M) + "</button>").join("") + "</div></div>";
      return { pages: [{ name: "Control", svg: fa, space: S, rows: [Ap(yt(t), d.map(([M, C, A]) => Os("alarm_control_panel", A, t, C, a.state === M)))] }] };
    }
    if (e === "cover") {
      if (o.current_position == null) return { pages: [{ name: "Control", svg: fa, space: Qn(t, s), rows: [ro(yt(t), [{ label: "Open", act: Rt("cover", "open_cover", t), pressed: a.state !== "closed" }, { label: "Close", act: Rt("cover", "close_cover", t), pressed: a.state === "closed" }])] }] };
      const d = a.state === "opening" || a.state === "closing", w = Yr(t), S = Zr(t);
      return { pages: [{ name: "Control", svg: fa, space: '<div class="tfMoreSpace tfMoreArt"><div data-cover-art="' + I(t) + '"></div></div>', rows: [
        ke(t, Xc) && Zo(t, w),
        S != null && Oo("Tilt", uc("tiltp", t, Bt("tiltp", t, S), yt(t) + " tilt", Math.round(Bt("tiltp", t, S)) + "%")),
        ro(yt(t), [ke(t, nu) && { label: "Open", act: Rt("cover", "open_cover", t), disabled: w >= 100 && !d }, ke(t, su) && { label: "Stop", act: Rt("cover", "stop_cover", t) }, ke(t, iu) && { label: "Close", act: Rt("cover", "close_cover", t), disabled: w <= 0 && !d }])
      ] }] };
    }
    if (e === "lock")
      return { pages: [{ name: "Control", svg: fa, space: Qn(t, s), rows: [
        Cp(),
        Ap(yt(t), [Os("lock", "lock", t, "Lock", a.state === "locked"), Os("lock", "unlock", t, "Unlock", a.state === "unlocked"), ke(t, fu) && Os("lock", "open", t, "Open", a.state === "open")].filter(Boolean))
      ] }] };
    if (e === "valve") {
      const d = a.state === "open";
      if (o.current_position == null) return { pages: [{ name: "Control", svg: fa, space: Qn(t, s), rows: [ro(yt(t), [{ label: "Open", act: Rt("valve", "open_valve", t), pressed: d }, { label: "Close", act: Rt("valve", "close_valve", t), pressed: !d }])] }] };
      const w = Bt("valve", t, Number(o.current_position) || 0);
      return { pages: [{ name: "Control", svg: fa, space: Qn(t, s), rows: [
        uc("valve", t, w, yt(t) + " position", Math.round(w) + "%", "mdi:valve"),
        ro(yt(t), [{ label: "Open", act: Rt("valve", "open_valve", t) }, ke(t, 8) && { label: "Stop", act: Rt("valve", "stop_valve", t) }, { label: "Close", act: Rt("valve", "close_valve", t) }])
      ] }] };
    }
    return { pages: [{ name: "Control", svg: fa, space: Qn(t, s), rows: [Lp(t, e, a.state === "on")] }] };
  }
  function n0(t) {
    var S;
    const e = k[t], a = $t(t), o = t.split(".")[0], s = (((S = Jn[o]) == null ? void 0 : S.call(Jn, a)) || []).filter(([, M]) => M != null && M !== ""), c = (M) => {
      const C = s.findIndex(([A]) => A === M);
      return C < 0 ? null : s.splice(C, 1)[0][1];
    }, p = (M) => {
      const C = String(M).match(/^(-?[\d.,]+)\s*(.*)$/);
      return C ? [C[1], C[2]] : [String(M), ""];
    }, f = () => [jt(String(e.state).replace(/_/g, " ")), ""];
    let d;
    o === "light" ? (c("Brightness"), d = e.state === "on" && Go(t) ? [String(ho(e)), "%"] : f()) : o === "climate" ? d = p(c("Current temperature") || $e(a.current_temperature) + " °C") : o === "cover" ? (c("Position"), d = a.current_position != null ? [String(Aa(t)), "%"] : f()) : o === "humidifier" ? d = p(c("Current humidity") || e.state) : o === "vacuum" ? d = p(c("Battery") || e.state) : o === "plant" ? d = p(c("Moisture") || e.state) : ["media_player", "lock", "alarm_control_panel", "valve"].includes(o) ? d = f() : d = p(e.state + (a.unit_of_measurement ? " " + a.unit_of_measurement : ""));
    const w = s.length ? s.slice(0, 4) : [["State", Ae(t)]];
    return { big: d, lines: w };
  }
  function i0(t) {
    var w, S, M, C, A, H, F;
    const e = k[t], a = i(), o = (w = a == null ? void 0 : a.entities) == null ? void 0 : w[t], s = o != null && o.device_id ? (S = a == null ? void 0 : a.devices) == null ? void 0 : S[o.device_id] : null, c = '<div class="tfMoreGraph"><div class="tfMoreGroupName">Last 24 hours</div><svg class="tfGraph tfDay" data-day="' + I(t) + '" role="img" aria-label="' + I(yt(t)) + ', last 24 hours"></svg></div>', p = (M = Gt.areaOf) == null ? void 0 : M.call(Gt, t), f = p && (((C = Gt.rooms.find((P) => P.id === p)) == null ? void 0 : C.name) || ((H = (A = a == null ? void 0 : a.areas) == null ? void 0 : A[p]) == null ? void 0 : H.name)) || "", d = [
      ...((F = Jn[t.split(".")[0]]) == null ? void 0 : F.call(Jn, $t(t))) || [],
      ["Changed", e.last_changed && vi(Date.parse(e.last_changed))],
      ["Area", f],
      ["Device", s && (s.name_by_user || s.name)],
      ["Integration", (o == null ? void 0 : o.platform) && jt(o.platform.replace(/_/g, " "))],
      ["Entity", t]
    ].filter(([, P]) => P != null && P !== "");
    return c + '<div class="tfMoreRows">' + d.map(([P, L]) => '<div class="tfMoreRow"><span>' + I(P) + "</span><span>" + I(L) + "</span></div>").join("") + "</div>" + Tm(t) + (s ? '<button class="tfDetailsBtn tfMoreLink" type="button" data-path="/config/devices/device/' + I(o.device_id) + '"><span>Device page</span>' + ad + "</button>" : "");
  }
  const s0 = () => "";
  let gc = "";
  function bc(t) {
    var e;
    ut && (ut.details = t, ti(), (e = At.querySelector(t ? "[data-details-close]" : "[data-details]")) == null || e.focus({ preventScroll: !0 }));
  }
  const Is = (t) => {
    const e = k[t], a = Aa(t), o = Yr(t);
    return { kind: $c(e), name: yt(t), text: Ae(t), pos: a, target: Math.abs(o - a) > 0.5 ? o : null, moving: e.state === "opening" || e.state === "closing", tilt: Zr(t) ?? 100, canSet: ke(t, Xc) };
  };
  function vc(t) {
    t.querySelectorAll("[data-cover-art]").forEach((e) => {
      const a = e.dataset.coverArt, o = e.dataset.artKey || "more:" + a;
      let s = Ya.get(o);
      s || (s = tb({ onMove: (c) => qi(a, c), onSet: (c) => {
        qi(a, c), ai("pos", a);
      } }), s.coverId = a, Ya.set(o, s)), e.replaceWith(s.el), s.update(Is(a));
    });
  }
  const Hp = (t) => [...Ya.values()].filter((e) => e.coverId === t), wc = () => Ya.forEach((t) => {
    k[t.coverId] && t.update(Is(t.coverId));
  }), Op = () => {
    Ya.forEach((t, e) => {
      t.el.isConnected || (t.destroy(), Ya.delete(e));
    }), wc();
  };
  function ti() {
    var c, p;
    if (!ut || !(Bm(ut.id) || k[ut.id])) {
      At.hidden = !0;
      return;
    }
    if (Me().some((f) => f.endsWith("|" + ut.id))) {
      To = !0, wc();
      return;
    }
    const t = Pm(ut.id), e = At.querySelector(".tfMore");
    if (!t) {
      qs();
      return;
    }
    const a = kp(At), o = s0(ut.id), s = ut.frame ? ut.frame.wide : ut.id.startsWith("summary:") || ut.id.startsWith("group:");
    if (At.hidden || !e || t.length !== Ho.length || e.classList.contains("wide") !== s) {
      const f = kc ? ut.scroll || 0 : !At.hidden && e ? e.scrollTop : 0;
      if (At.innerHTML = '<div class="tfMorePair' + (At.hidden ? "" : " still") + '" role="dialog" aria-modal="true" aria-labelledby="tfMoreTitle"><section class="tfMore' + (s ? " wide" : "") + '"' + (ut.frame ? ' style="height:' + ut.frame.h + 'px"' : "") + ' tabindex="-1">' + t.join("") + "</section></div>", gc = o, At.classList.toggle("wide", s), At.hidden = !1, pc(), vc(At), Ep(At), Et(At), Za(At), At.querySelectorAll("[data-day]").forEach((d) => Vp(d.dataset.day, d, ut.at)), Fp(At), f && (At.querySelector(".tfMore").scrollTop = f), Np(), lc(At, a), !At.contains(r.activeElement)) {
        const d = At.querySelector("[data-more-close]");
        (c = d != null && d.offsetParent ? d : At.querySelector(".tfMore")) == null || c.focus({ preventScroll: !0 });
      }
    } else {
      if (t.forEach((f, d) => {
        var C, A;
        if (f === Ho[d] || f.includes("data-cover-art") || e.children[d].contains((A = (C = r.activeElement) == null ? void 0 : C.matches) != null && A.call(C, "input,select") ? r.activeElement : null)) return;
        if (Me().some((H) => e.children[d].querySelector('[data-drag="' + CSS.escape(H) + '"]'))) {
          To = !0;
          return;
        }
        const w = document.createElement("div");
        w.innerHTML = f;
        const S = [...e.children[d].querySelectorAll(".tfMoreCtl,.tfMorePage")].map((H) => H.scrollTop), M = cc(e.children[d], w.firstElementChild);
        M.querySelectorAll(".tfMoreCtl,.tfMorePage").forEach((H, F) => {
          S[F] && (H.scrollTop = S[F]);
        }), Za(M), Fp(M), Ep(M), Et(M);
      }), o !== gc) {
        const f = At.querySelector(".tfMoreSideBody");
        f && (f.innerHTML = o), gc = o;
      }
      e.querySelectorAll("[data-day]").forEach((f) => {
        f.innerHTML || Vp(f.dataset.day, f, ut.at);
      }), Np(), At.contains(r.activeElement) || lc(At, a);
    }
    (p = At.querySelector(".tfMorePair")) == null || p.classList.toggle("details", !!(ut.details && o)), Ho = t, wc();
  }
  function Np() {
    const t = At.querySelector("[data-more-pages]");
    !t || !ut || (t.scrollTo({ left: (ut.page || 0) * t.clientWidth, behavior: "instant" }), xc(), yc(t));
  }
  function yc(t) {
    const e = t.children[(ut == null ? void 0 : ut.page) || 0];
    e && (t.style.height = e.scrollHeight + "px");
  }
  function xc() {
    var c;
    const t = (ut == null ? void 0 : ut.page) || 0;
    At.querySelectorAll("[data-more-page]").forEach((p) => {
      const f = Number(p.dataset.morePage) === t && (p.dataset.moreMode == null || p.dataset.moreMode === (ut.mode || ""));
      if (p.hasAttribute("data-more-toggle")) {
        p.setAttribute("aria-pressed", String(f));
        return;
      }
      p.setAttribute("aria-selected", String(f)), p.tabIndex = f ? 0 : -1;
    }), (c = At.querySelector("[data-more-pages]")) == null || c.classList.toggle("tfMoreHold", !!ut.mode && t === 0);
    const e = At.querySelector(".tfMoreDrop"), a = e == null ? void 0 : e.querySelector('.tfMoreDropMenu [aria-selected="true"] svg');
    a && (e.querySelector(".tfMoreDropNow").innerHTML = a.outerHTML);
    const o = At.querySelector(".tfMorePageIcons>.rubberIndicator"), s = At.querySelector('.tfMorePageIcons>[aria-selected="true"]');
    o && (s != null && s.offsetWidth) ? (o.style.transition = "none", o.style.left ? Ki(o, o.offsetLeft, o.offsetWidth, s.offsetLeft, s.offsetWidth) : (o.style.left = s.offsetLeft + "px", o.style.width = s.offsetWidth + "px")) : o && (o.style.width = "0");
  }
  function l0(t, e) {
    var o, s;
    const a = At.querySelector("[data-more-pages]");
    !a || !ut || (ut.page = Math.max(0, Math.min((ut.pages || 2) - 1, t)), a.scrollTo({ left: ut.page * a.clientWidth, behavior: (o = window.matchMedia) != null && o.call(window, "(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" }), xc(), yc(a), e && ((s = At.querySelector('.tfMoreDots [aria-selected="true"]')) == null || s.focus({ preventScroll: !0 })));
  }
  function Fs(t, e, a) {
    ut && (e != null && e !== (ut.mode || "") && (ut.mode = e, At.querySelectorAll(".tfMorePage").forEach((o) => {
      o.dataset.mode = e;
    })), l0(t, a));
  }
  let ei = null;
  At.addEventListener("touchstart", (t) => {
    var a, o, s, c;
    const e = t.touches[0];
    ei = (o = (a = t.target).closest) != null && o.call(a, "[data-more-pages]") && !((c = (s = t.target).closest) != null && c.call(s, "[data-drag],[data-blocks],.tfDacPad,[data-cover-art],.tfPhys")) && t.touches.length === 1 ? { x: e.clientX, y: e.clientY } : null;
  }, { passive: !0 }), At.addEventListener("touchend", (t) => {
    if (!ei || !ut || (ut.page || 0) !== 0 || !At.querySelector("[data-more-mode]")) {
      ei = null;
      return;
    }
    const e = t.changedTouches[0], a = e.clientX - ei.x, o = e.clientY - ei.y;
    if (ei = null, Math.abs(a) < 40 || Math.abs(a) < Math.abs(o) * 1.5) return;
    const s = [...At.querySelectorAll(".tfMoreDots [data-more-mode]")].map((p) => p.dataset.moreMode), c = s.indexOf(ut.mode || "");
    a > 0 && c > 0 ? Fs(0, s[c - 1]) : a < 0 && ut.mode && c < s.length - 1 && Fs(0, s[c + 1]);
  }, { passive: !0 });
  let Ip = 0;
  At.addEventListener("scroll", (t) => {
    var a;
    const e = t.target;
    !((a = e.matches) != null && a.call(e, "[data-more-pages]")) || !ut || (clearTimeout(Ip), Ip = setTimeout(() => {
      if (!ut) return;
      const o = Math.round(e.scrollLeft / Math.max(1, e.clientWidth));
      o !== (ut.page || 0) && (ut.page = o, xc(), yc(e));
    }, 80));
  }, !0);
  function Mc(t) {
    var a;
    const e = At.querySelector(".tfMoreDrop");
    e && (e.classList.toggle("open", t), e.querySelector(".tfMoreDropBtn").setAttribute("aria-expanded", String(t)), t && ((a = e.querySelector('.tfMoreDropMenu [aria-selected="true"]')) == null || a.focus({ preventScroll: !0 })));
  }
  At.addEventListener("click", (t) => {
    var a, o;
    const e = (o = (a = t.target).closest) == null ? void 0 : o.call(a, ".tfMoreDropBtn");
    if (e) {
      t.stopPropagation(), Mc(!e.parentElement.classList.contains("open"));
      return;
    }
    Mc(!1);
  }, !0), At.addEventListener("input", (t) => {
    var e, a;
    (a = (e = t.target).matches) != null && a.call(e, "[data-code]") && ut && (ut.code = t.target.value);
  }), At.addEventListener("click", (t) => {
    const e = t.target.closest("[data-key]"), a = t.target.closest("[data-coded]");
    if (!ut || !(e || a)) return;
    const o = At.querySelector("[data-code]");
    if (e) {
      const d = e.dataset.key, w = ut.code || "";
      ut.code = d === "clear" ? "" : d === "back" ? w.slice(0, -1) : (w + d).slice(0, 12), o && (o.value = ut.code);
      return;
    }
    const [s, c, p] = a.dataset.coded.split("|"), f = ut.code;
    ut.code = "", o && (o.value = ""), Qe(s, c, p, f ? { code: f } : null).catch(() => {
    });
  }), setInterval(() => {
    ut && ti();
  }, 15 * 1e3);
  function Ws(t, e) {
    var s, c;
    const a = !!(ut && e && At.contains(e)), o = a && At.querySelector(".tfMore");
    if (a && (ut.scroll = o.scrollTop), a && !ut.under) {
      const p = At.querySelector(".tfMorePair"), f = { more: ut, parts: Ho, opener: e };
      p.classList.add("still"), p.style.transform = "", p.inert = !0, xo.innerHTML = "", xo.appendChild(p), xo.classList.toggle("wide", At.classList.contains("wide")), xo.hidden = !1, At.hidden = !0, At.innerHTML = "", ut = { id: t, opener: e, back: null, frame: null, under: f, at: Number((s = e == null ? void 0 : e.dataset) == null ? void 0 : s.at) || null, mode: Er(t) ? "phys" : "" }, Sc();
      return;
    }
    ut = { id: t, opener: a ? ut.opener : e, back: a ? ut : null, frame: a ? ut.frame || { wide: o.classList.contains("wide"), h: o.offsetHeight } : null, under: a ? ut.under : null, at: Number((c = e == null ? void 0 : e.dataset) == null ? void 0 : c.at) || null, mode: Er(t) ? "phys" : "" }, Sc();
  }
  let kc = !1;
  function Sc() {
    Ho = [], kc = !At.hidden, Ya.forEach((t, e) => {
      e !== ut.id && At.contains(t.el) && (t.destroy(), Ya.delete(e));
    }), ti(), kc = !1;
  }
  function qs() {
    if (!ut) return;
    const t = ut;
    F1(At, () => {
      ut === t && _c();
    });
  }
  function _c() {
    var o, s, c, p, f, d, w, S;
    const t = ut == null ? void 0 : ut.opener, e = ut == null ? void 0 : ut.under;
    ut = null, Ya.forEach((M, C) => {
      At.contains(M.el) && (M.destroy(), Ya.delete(C));
    }), B.forEach((M, C) => {
      /^more2?:/.test(C) && B.delete(C);
    }), At.hidden = !0, At.innerHTML = "";
    const a = { preventScroll: !0 };
    if (e) {
      const M = xo.firstElementChild;
      ut = e.more, Ho = e.parts, M && (M.inert = !1, At.appendChild(M)), At.classList.toggle("wide", xo.classList.contains("wide")), xo.hidden = !0, xo.innerHTML = "", At.hidden = !1;
      const C = At.querySelector(".tfMore");
      C && (C.scrollTop = ut.scroll || 0), ti(), (s = (o = e.opener) != null && o.isConnected ? e.opener : At.querySelector("[data-more-close]")) == null || s.focus(a);
      return;
    }
    t != null && t.isConnected ? t.focus(a) : (c = t == null ? void 0 : t.dataset) != null && c.more ? (p = N.querySelector('[data-more="' + CSS.escape(t.dataset.more) + '"]')) == null || p.focus(a) : (f = t == null ? void 0 : t.dataset) != null && f.summary ? (d = N.querySelector('[data-summary="' + CSS.escape(t.dataset.summary) + '"]')) == null || d.focus(a) : (w = t == null ? void 0 : t.hasAttribute) != null && w.call(t, "data-favs-edit") && ((S = N.querySelector("[data-favs-edit]")) == null || S.focus(a));
  }
  const c0 = { moisture: "moisture", light: "light", brightness: "light", temperature: "temperature", fertility: "fertility", conductivity: "fertility" };
  function d0(t) {
    const e = String($t(t).problem || ""), a = "sensor." + t.split(".")[1] + "_";
    return e === "none" ? [] : e.split(",").map((o) => o.trim().split(" ")).map(([o, s]) => {
      const c = c0[o], p = a + c;
      if (!c || !k[p] || !Sn[c]) return "";
      const f = $t(p).unit_of_measurement || "", [d, w] = Sn[c], S = s === "low";
      return '<div class="tfMoreGroup tfPlantProblem"><div class="tfMoreGroupName">' + I(yt(p)) + '</div><svg class="tfGraph tfPlantGraph" data-plant-graph="' + I(p) + '" data-guide="' + (S ? d : w) + '" data-guide-word="' + I("Wants " + (S ? "" : "up to ") + (S ? d : w).toLocaleString() + (f === "%" ? "%" : f ? " " + f : "") + (S ? " or more" : "")) + '" role="img" aria-label="' + I(yt(p)) + ', last 24 hours"></svg></div>';
    }).filter(Boolean);
  }
  const Fp = (t) => t.querySelectorAll("[data-plant-graph]").forEach((e) => zp(e.dataset.plantGraph, e, { guide: Number(e.dataset.guide), guideWord: e.dataset.guideWord }).then(() => Ad(e)));
  function Cc(t, e, a, o = {}) {
    const s = e.map((P) => P[1]).concat(o.guide != null ? [o.guide] : []), c = o.zero ? 0 : Math.min(...s), p = Math.max(...s), f = Math.max(120, t.clientWidth || 260), d = Math.max(60, t.clientHeight || 130), w = 8, S = d - 20, M = Date.now() - 24 * 3600 * 1e3, C = 24 * 3600 * 1e3, A = (P) => Math.max(0, Math.min(f, (P - M) / C * f)), H = (P) => p === c ? (w + S) / 2 : S - (P - c) / (p - c) * (S - w);
    let F = "M" + A(e[0][0]).toFixed(1) + " " + H(e[0][1]).toFixed(1);
    if (e.length > 2) F = Ou(e.map((P) => [A(P[0]), H(P[1])]));
    else for (let P = 1; P < e.length; P++) F += o.smooth ? "L" + A(e[P][0]).toFixed(1) + " " + H(e[P][1]).toFixed(1) : "H" + A(e[P][0]).toFixed(1) + "V" + H(e[P][1]).toFixed(1);
    t.setAttribute("viewBox", "0 0 " + f + " " + d), t.setAttribute("aria-label", a), t.innerHTML = Nu(f, w, S) + '<path d="' + F + "V" + S + "H" + A(e[0][0]).toFixed(1) + 'Z" fill="' + (o.colour || "var(--primary)") + '" fill-opacity=".14"/><path d="' + F + '" fill="none" stroke="' + (o.colour || "var(--primary)") + '" stroke-width="' + Ve.graphs.weight + '" stroke-linejoin="round" stroke-linecap="round"/><text x="0" y="' + (d - 4) + '">24 h ago</text><text x="' + f + '" y="' + (d - 4) + '" text-anchor="end">Now</text>' + (o.guide != null ? '<line class="tfGuide" x1="0" x2="' + f + '" y1="' + H(o.guide).toFixed(1) + '" y2="' + H(o.guide).toFixed(1) + '"/><text class="tfGuideWord" x="' + f + '" y="' + (H(o.guide) < 20 ? H(o.guide) + 14 : H(o.guide) - 5).toFixed(1) + '" text-anchor="end">' + I(o.guideWord || "") + "</text>" : "");
  }
  const Wp = { lock: ["unlocked", "open", "opening"], cover: ["open", "opening", "closing"], valve: ["open", "opening", "closing"], vacuum: ["cleaning", "returning"] }, p0 = (t, e) => {
    const a = t.split(".")[0];
    return Wp[a] ? Wp[a].includes(e) : a === "alarm_control_panel" || a === "climate" || a === "media_player" ? !["off", "standby", "disarmed", "unavailable", "unknown"].includes(e) : e === "on";
  }, h0 = (t) => {
    const e = t.split(".")[0], a = $t(t).device_class;
    return e === "binary_sensor" ? { moisture: "Wet", smoke: "Smoke", gas: "Gas", carbon_monoxide: "Carbon monoxide", safety: "Unsafe" }[a] || (tl.includes(a) ? "Open" : "On") : { lock: "Unlocked", cover: "Open", valve: "Open", vacuum: "Cleaning", alarm_control_panel: "Armed" }[e] || "On";
  }, qp = /* @__PURE__ */ new Map();
  let u0 = 0;
  async function f0(t) {
    var s;
    let e = qp.get(t);
    if (!e || Date.now() - e.at > 60 * 1e3) {
      let c = [];
      if (So(t) && Number.isFinite(Number((s = k[t]) == null ? void 0 : s.state))) c = jp(t).map(([p, f]) => [p, String(f)]);
      else try {
        const p = await U({ type: "history/history_during_period", start_time: new Date(Date.now() - 864e5).toISOString(), entity_ids: [t], minimal_response: !0, no_attributes: !0, significant_changes_only: !1 });
        c = ((p == null ? void 0 : p[t]) || []).map((f) => [f.lu != null ? f.lu * 1e3 : Date.parse(f.last_updated || f.last_changed), String(f.s ?? f.state)]).filter(([f]) => Number.isFinite(f));
      } catch {
      }
      c.length || (c = (Di || []).filter((p) => p.entity_id === t).map((p) => [p.when * 1e3, String(p.state)])), e = { at: Date.now(), pts: c }, qp.set(t, e);
    }
    const a = k[t], o = e.pts.slice().sort((c, p) => c[0] - p[0]);
    return a && (!o.length || o[o.length - 1][1] !== a.state) && o.push([Date.parse(a.last_changed) || Date.now(), a.state]), o;
  }
  async function Vp(t, e, a) {
    const o = await f0(t);
    if (!e.isConnected) return;
    const s = o.map(([rt, Q]) => [rt, Number(Q)]);
    if (o.length > 1 && s.every(([, rt]) => Number.isFinite(rt))) {
      Cc(e, s, yt(t) + ", last 24 hours");
      return;
    }
    const c = Date.now(), p = c - 864e5, f = Math.max(200, e.clientWidth || 360), d = 62, w = (rt) => Math.max(0, Math.min(f, (rt - p) / 864e5 * f)), S = [];
    let M = null;
    o.forEach(([rt, Q]) => {
      const R = p0(t, Q);
      R && M == null ? M = Math.max(rt, p) : !R && M != null && (S.push([M, Math.max(rt, p)]), M = null);
    }), M != null && S.push([M, c]);
    const C = kl(t) ? "var(--danger)" : t.startsWith("light.") ? "#ffaa00" : "var(--primary)", A = h0(t), H = "tfDayClip" + ++u0, F = S.map(([rt, Q]) => A + (Q >= c - 1e3 && rt <= p + 1e3 ? " all day" : Q >= c - 1e3 ? " since " + Ca(rt) : rt <= p + 1e3 ? " until " + Ca(Q) : " " + Ca(rt) + "–" + Ca(Q)));
    let P = "", L = -1 / 0;
    S.forEach(([rt], Q) => {
      const R = F[Q].length * 5.4, gt = Math.min(w(rt), f - R);
      gt < L + 8 || (P += '<text x="' + gt.toFixed(1) + '" y="10">' + I(F[Q]) + "</text>", L = gt + R);
    });
    let J = '<text x="' + f + '" y="' + (d - 2) + '" text-anchor="end">Now</text>';
    [0, 6, 12, 18].forEach((rt) => {
      let Q = new Date(c).setHours(rt, 0, 0, 0);
      Q > c && (Q -= 864e5), w(Q) > 8 && w(Q) < f - 34 && (J += '<text x="' + w(Q).toFixed(1) + '" y="' + (d - 2) + '" text-anchor="middle">' + String(rt).padStart(2, "0") + "</text>");
    }), e.setAttribute("viewBox", "0 0 " + f + " " + d), e.setAttribute("aria-label", yt(t) + ", last 24 hours: " + (F.length ? F.join(", ") : "no changes")), e.innerHTML = '<clipPath id="' + H + '"><rect x="0" y="18" width="' + f + '" height="26" rx="8"/></clipPath>' + P + '<rect x="0" y="18" width="' + f + '" height="26" rx="8" fill="var(--text)" fill-opacity=".1"/><g clip-path="url(#' + H + ')">' + S.map(([rt, Q]) => '<rect x="' + w(rt).toFixed(1) + '" y="18" width="' + Math.max(2, w(Q) - w(rt)).toFixed(1) + '" height="26" fill="' + C + '"/>').join("") + "</g>" + (a && a >= p ? '<line x1="' + w(a).toFixed(1) + '" x2="' + w(a).toFixed(1) + '" y1="13" y2="49" stroke="var(--text)" stroke-width="2" stroke-linecap="round"/>' : "") + J;
  }
  function jp(t) {
    var o;
    const e = Number((o = k[t]) == null ? void 0 : o.state), a = Date.now();
    if ($t(t).state_class === "total_increasing") {
      const s = (/* @__PURE__ */ new Date()).setHours(0, 0, 0, 0), c = Math.max(1, a - s);
      return [...Array(49)].map((p, f) => s + c * f / 48).map((p) => [p, Math.round(e * Math.pow((p - s) / c, 1.3) * 100) / 100]);
    }
    if (So(t) && t.endsWith("_moisture")) return [...Array(48)].map((s, c) => [a - (48 - c) * 30 * 60 * 1e3, Math.round((e + 22 * Math.pow(1 - c / 48, 1.2)) * 10) / 10]);
    if (So(t) && t.endsWith("_light")) {
      const s = (p) => {
        const f = new Date(p).getHours() + new Date(p).getMinutes() / 60;
        return Math.max(0, Math.sin((f - 6) / 14 * Math.PI));
      }, c = (p) => 0.8 + 0.2 * s(p);
      return [...Array(48)].map((p, f) => a - (48 - f) * 30 * 60 * 1e3).map((p) => [p, Math.round(e * c(p) / c(a))]);
    }
    return [...Array(48)].map((s, c) => [a - (48 - c) * 30 * 60 * 1e3, Math.round(e * (0.96 + 0.04 * Math.sin(c / 6)) * 10) / 10]);
  }
  async function zp(t, e, a = {}) {
    var H, F;
    let o = qr.get(t);
    if (t.endsWith("_solar_power")) o = { at: Date.now(), points: oh() };
    else if (So(t)) o = { at: Date.now(), points: jp(t) };
    else if (!o || Date.now() - o.at > 5 * 60 * 1e3) {
      try {
        const P = new Date(Date.now() - 864e5).toISOString(), L = await U({ type: "history/history_during_period", start_time: P, entity_ids: [t], minimal_response: !0, no_attributes: !0, significant_changes_only: !1 }), J = ((L == null ? void 0 : L[t]) || []).map((rt) => [rt.lu != null ? rt.lu * 1e3 : Date.parse(rt.last_updated || rt.last_changed), Number(rt.s ?? rt.state)]).filter(([rt, Q]) => Number.isFinite(rt) && Number.isFinite(Q));
        o = { at: Date.now(), points: J };
      } catch {
        o = { at: Date.now(), points: [] };
      }
      qr.set(t, o);
    }
    const s = e || N.querySelector('[data-graph="' + CSS.escape(t) + '"]');
    if (!s) return;
    const c = k[t], p = ((H = c == null ? void 0 : c.attributes) == null ? void 0 : H.unit_of_measurement) || "", f = o.points.slice(), d = Number(c == null ? void 0 : c.state);
    if (Number.isFinite(d) && !t.endsWith("_solar_power") && f.push([Date.now(), d]), f.length < 2) {
      s.setAttribute("aria-label", yt(t) + ": no history for the last 24 hours"), s.innerHTML = '<text x="0" y="16">No history for the last 24 hours</text>';
      return;
    }
    const w = f.map((P) => P[1]), S = Math.min(...w), M = Math.max(...w), C = (P) => P.toLocaleString(void 0, { maximumFractionDigits: Math.abs(P) >= 100 ? 0 : 1 }), A = ((F = c == null ? void 0 : c.attributes) == null ? void 0 : F.state_class) === "total_increasing";
    Cc(s, f, yt(t) + ", last 24 hours: " + (A ? "+" + C(w[w.length - 1] - w[0]) : S === M ? C(S) : C(S) + " to " + C(M)) + (p ? " " + p : ""), { smooth: t.endsWith("_solar_power"), zero: t.endsWith("_solar_power"), ...a });
  }
  function Gp() {
    const t = N == null ? void 0 : N.querySelector("[data-solar]");
    if (!t) return;
    const e = oh();
    Cc(t, e, "Solar, last 24 hours: up to " + $e(Math.max(...e.map((a) => a[1])), 1) + " kW", { smooth: !0, zero: !0, colour: "#ffaa00" });
  }
  function m0(t, e) {
    const a = e.entity_id, o = qo.get(a) || {}, s = { open_cover: 100, close_cover: 0, set_cover_position: e.position, toggle: Aa(a) > 0 ? 0 : 100 }[t], c = { open_cover_tilt: 100, close_cover_tilt: 0, set_cover_tilt_position: e.tilt_position }[t];
    s != null && (o.pos = s), c != null && (o.tilt = c), t === "stop_cover" && (delete o.pos, delete o.tilt), t === "stop_cover_tilt" && delete o.tilt, o.at = Date.now(), qo.set(a, o);
  }
  function $p(t, e, a) {
    var s;
    const o = a == null ? void 0 : a.entity_id;
    return t !== "light" || typeof o != "string" || !Ja[o] || !Go(o) || a.brightness_pct != null || a.brightness != null ? [e, a] : e !== "turn_on" && !(e === "toggle" && ((s = k[o]) == null ? void 0 : s.state) !== "on") ? [e, a] : ["turn_on", { ...a, brightness_pct: Ja[o] }];
  }
  function Qe(t, e, a, o) {
    let s = { entity_id: a, ...o || {} };
    return [e, s] = $p(t, e, s), t === "cover" && m0(e, s), zr[a] = (zr[a] || 0) + 1, Ge.set(du, JSON.stringify(zr)), rs.call(t, e, s) ? Promise.resolve() : Promise.resolve(K(t, e, s));
  }
  function Ac(t) {
    const [e, a, o, s] = t.split("|");
    Qe(e, a, o, s ? JSON.parse(s) : null).catch(() => {
    });
  }
  function qi(t, e) {
    $a.set("pos|" + t, e), Vt("pos|" + t), Oa.delete(t), Ho = Ho.map(() => ""), [N, At].forEach((o) => o.querySelectorAll('[data-blocks="' + CSS.escape(t) + '"]').forEach((s) => vs(s, e)));
    const a = N.querySelector('.tfAction[data-k="' + CSS.escape(t) + '"] .tfName .activityRowMeta');
    if (a && (a.textContent = Math.round(e) + "%"), (ut == null ? void 0 : ut.id) === t) {
      const o = At.querySelector(".tfMoreState"), s = At.querySelector(".tfMoreSub");
      o && (o.textContent = Math.round(e) + "%", o.classList.add("live")), s && (s.textContent = "Currently " + Aa(t) + "%");
    }
    Hp(t).forEach((o) => o.update(Is(t)));
  }
  const g0 = (t, e) => {
    const a = t.shiftKey ? 10 : 1, o = { ArrowUp: e + a, ArrowRight: e + a, ArrowDown: e - a, ArrowLeft: e - a, PageUp: e + 25, PageDown: e - 25, Home: 0, End: 100 }[t.key];
    return o == null ? null : Math.max(0, Math.min(100, Math.round(o)));
  };
  function b0(t, e) {
    var F;
    const a = t.dataset.blocks;
    (F = t.setPointerCapture) == null || F.call(t, e.pointerId), ba.add("pos|" + a), C("pos|" + a);
    const o = (P) => {
      const L = t.getBoundingClientRect();
      return Math.max(0, Math.min(100, (P.clientX - L.left) / L.width * 100));
    }, s = o(e), c = e.clientX;
    let p = !1, f = Yr(a), d = s, w = 0;
    const S = () => {
      f = Math.abs(d - f) < 0.2 ? d : f + (d - f) * 0.14, qi(a, f), w = requestAnimationFrame(S);
    }, M = () => {
      p || (p = !0, t.classList.add("fine"), w = requestAnimationFrame(S));
    }, C = setTimeout(M, 350), A = (P) => {
      d = o(P), Math.abs(P.clientX - c) > 6 && (clearTimeout(C), M());
    }, H = () => {
      clearTimeout(C), cancelAnimationFrame(w), t.removeEventListener("pointermove", A), t.removeEventListener("pointerup", H), t.removeEventListener("pointercancel", H), t.classList.remove("fine"), ba.delete("pos|" + a), qi(a, p ? Math.round(f) : (Math.min(3, Math.floor(s / 25)) + 1) * 25), ai("pos", a);
    };
    t.addEventListener("pointermove", A), t.addEventListener("pointerup", H), t.addEventListener("pointercancel", H);
  }
  function Up(t) {
    var e;
    ae = t.dataset.area, N.querySelectorAll(".tfAreaPanel").forEach((a) => {
      var s;
      const o = a === t;
      a.classList.toggle("active", o), a.setAttribute("aria-expanded", String(o)), (s = a.querySelector(".panelExpanded")) == null || s.toggleAttribute("inert", !o);
    }), Oa.set("areas", bl(((e = N.querySelector('[data-k="areas"]')) == null ? void 0 : e.style.order) || 1)), setTimeout(() => Rl(!0), 340);
  }
  function Yp(t) {
    const e = N.querySelector('.tfAreas[data-k="areas"]');
    if (!e || !t || t === ae) return;
    const a = e.querySelector(".tfAreaStage>.tfRoomTile"), o = a && !Ue() ? a.cloneNode(!0) : null, s = jn().map((w) => w.id), c = s.indexOf(t) > s.indexOf(ae) ? 1 : -1;
    ae = t;
    const p = bl(e.style.order || 1);
    Oa.set("areas", p), Sp(e, p);
    const f = N.querySelector('.tfAreas[data-k="areas"] .tfAreaStage'), d = f == null ? void 0 : f.querySelector(":scope>.tfRoomTile");
    !f || Ue() || (f.style.setProperty("--dir", c), o && (o.classList.add("tfAreaGoing"), o.inert = !0, o.setAttribute("aria-hidden", "true"), f.appendChild(o), setTimeout(() => o.remove(), 340), clearTimeout(po), po = setTimeout(() => {
      po = 0, To && Ee();
    }, 340)), d && (d.classList.add("tfAreaLand"), d.addEventListener("animationend", () => d.classList.remove("tfAreaLand"), { once: !0 })));
  }
  const v0 = 40;
  function w0(t) {
    var f, d;
    if (t.pointerType === "mouse" || !t.isPrimary || !((d = (f = t.target).closest) != null && d.call(f, ".tfAreaStage")) || !Vd.matches) return;
    const e = t.clientX, a = t.clientY, o = t.pointerId;
    let s = null;
    const c = (w) => {
      w.pointerId === o && !s && Math.hypot(w.clientX - e, w.clientY - a) >= es && (s = Math.abs(w.clientX - e) > Math.abs(w.clientY - a) ? "x" : "y");
    }, p = (w) => {
      if (w.pointerId !== o) return;
      removeEventListener("pointermove", c, !0), removeEventListener("pointerup", p, !0), removeEventListener("pointercancel", p, !0);
      const S = w.clientX - e;
      if (w.type !== "pointerup" || s !== "x" || Math.abs(S) < v0) return;
      const M = (H) => {
        H.stopPropagation(), H.preventDefault();
      };
      r.addEventListener("click", M, { capture: !0, once: !0 }), setTimeout(() => r.removeEventListener("click", M, !0), 400);
      const C = jn(), A = C[C.findIndex((H) => H.id === ae) + (S < 0 ? 1 : -1)];
      A && Yp(A.id);
    };
    addEventListener("pointermove", c, !0), addEventListener("pointerup", p, !0), addEventListener("pointercancel", p, !0);
  }
  const bn = {
    bright: { value: (t, e) => Math.round(e * 100), text: (t, e) => e ? e + "%" : "Off", send: (t, e) => e > 0 ? ["light", "turn_on", { brightness_pct: e }] : ["light", "turn_off", {}] },
    ct: { value: (t, e) => {
      const [a, o] = Eo(t);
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
        const [a, o] = Eo(t);
        return Math.round(a + an(e) * (o - a));
      },
      /* the wheel: 0 the warmest, 1 the coolest, 2 the warmest again */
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
  function y0(t, e, a, o, s, c) {
    const p = e + "|" + a;
    ba.add(p), Vt(p);
    const f = Number(t.style.getPropertyValue("--f")) || 0, d = -Math.log(0.9) / 16, w = performance.now(), S = Math.max(0, Math.log(Math.abs(o) / 0.02) / d);
    let M = !1, C = f;
    const A = () => {
      M || (M = !0, t._stopCoast = null, clearTimeout(F), ba.delete(p), ai(e, a));
    };
    t._stopCoast = () => {
      M = !0, clearTimeout(F), ba.delete(p), t._stopCoast = null;
    };
    const H = (P) => {
      if (M) return;
      const L = Math.min(S, P - w);
      C = c(f + o / d * (1 - Math.exp(-d * L)) / s), t.isConnected && Vi(t, e, a, C), L >= S || !t.isConnected ? A() : requestAnimationFrame(H);
    }, F = setTimeout(() => H(w + S), S + 50);
    requestAnimationFrame(H);
  }
  function Vi(t, e, a, o) {
    var w, S;
    const s = bn[e].value(a, o);
    $a.set(e + "|" + a, s), Vt(e + "|" + a);
    const c = Math.round(o * 100) + "%", p = t.querySelector("i");
    if (e === "tilt") {
      p.style.width = "calc((100% - 8px) * " + o + ")";
      const [M, C] = t.querySelectorAll("span");
      M.classList.toggle("lit", o > 0.08), C.classList.toggle("lit", o > 0.92), Oa.delete(a), Ho = Ho.map(() => ""), Hp(a).forEach((A) => A.update(Is(a)));
    } else if (t.classList.contains("tfWheel")) {
      t.style.setProperty("--f", String(Math.round(o * 1e4) / 1e4)), t.style.setProperty("--pick", Yo(e, o)), t.classList.remove("tfWheelOff"), t.setAttribute("aria-valuenow", String(Math.round((e === "ctf" ? an(o) : (o % 1 + 1) % 1) * 100)));
      const M = (w = t.closest(".tfMore")) == null ? void 0 : w.querySelector(".tfMoreState");
      M && (M.textContent = bn[e].text(a, s));
      return;
    } else if (t.dataset.axis === "y")
      if (p) p.style.height = c;
      else {
        let M = t.querySelector("b");
        M || (M = document.createElement("b"), t.appendChild(M)), M.style.top = Math.round((1 - o) * 1e3) / 10 + "%";
      }
    else if (p) p.style.width = c;
    else {
      let M = t.querySelector("b");
      M || (M = document.createElement("b"), t.appendChild(M)), M.style.left = c;
    }
    t.setAttribute("aria-valuenow", String(Math.round(o * 100)));
    const f = t.querySelector(".tfBarVal");
    f && (f.textContent = bn[e].text(a, s));
    const d = t.closest(".tfMore") ? t.closest(".tfMore").querySelector(".tfMoreState") : (S = t.closest(".tfAction")) == null ? void 0 : S.querySelector(".tfName .activityRowMeta");
    d && (d.textContent = bn[e].text(a, s));
  }
  function ai(t, e) {
    const a = t + "|" + e, o = $a.get(a), s = Ua.get(a), [c, p, f] = bn[t].send(e, o), d = () => setTimeout(() => {
      Ua.get(a) === s && $a.delete(a), Ee();
    }, 1500);
    Qe(c, p, e, f).then(d, d);
  }
  function Zp(t) {
    t.addEventListener("click", (e) => {
      var o;
      const a = e.target.closest("[data-act],[data-acts],[data-more],[data-more-close],[data-more-back],[data-details],[data-details-close],[data-go],[data-summary],[data-star],[data-favs-edit],[data-area-back],[data-board-more],[data-board-act],[data-board-show],[data-fav-hide],[data-energy-pick],[data-more-page],[data-path],[data-area-pick],.tfAreaPanel");
      if (ye && !e.target.closest(".tfBoardMenu,[data-board-more]") && tr(), !(!a || !t.contains(a) || a.disabled))
        if (a.dataset.boardMore)
          (ye == null ? void 0 : ye.key) === a.dataset.boardMore ? tr(!0) : Pi(a.dataset.boardMore, a);
        else if (a.dataset.boardAct) rm(ye.key, a.dataset.boardAct);
        else if (a.dataset.boardShow) ql(a.dataset.boardShow);
        else if (a.dataset.favHide) cp(a.dataset.favHide, !1);
        else if (a.dataset.energyPick) Sd(a.dataset.energyPick);
        else if (a.dataset.areaPick) Yp(a.dataset.areaPick);
        else if (a.dataset.act) Ac(a.dataset.act);
        else if (a.hasAttribute("data-details")) bc(!(ut != null && ut.details));
        else if (a.hasAttribute("data-details-close")) bc(!1);
        else if (a.dataset.summary) vd(a.dataset.summary, a);
        else if (a.dataset.star) gd(a.dataset.star);
        else if (a.hasAttribute("data-more-back")) {
          const s = ut.id;
          ut = ut.back, Sc(), (o = At.querySelector('.tfMore [data-more="' + CSS.escape(s) + '"]')) == null || o.focus({ preventScroll: !0 });
        } else a.hasAttribute("data-favs-edit") ? Ws("favourites", a) : a.dataset.acts ? JSON.parse(a.dataset.acts).forEach(([s, c, p, f]) => Qe(s, c, p, f).catch(() => {
        })) : a.dataset.more ? Ws(a.dataset.more, a) : a.hasAttribute("data-more-close") ? qs() : a.dataset.morePage ? Fs(a.hasAttribute("data-more-toggle") && ((ut == null ? void 0 : ut.page) || 0) === Number(a.dataset.morePage) ? 0 : Number(a.dataset.morePage), a.dataset.moreMode ?? null, !0) : a.dataset.path ? bd(a.dataset.path) : a.dataset.go ? ic("room:" + a.dataset.go) : a.hasAttribute("data-area-back") ? sc() : a.classList.contains("tfAreaPanel") && !a.classList.contains("active") && Up(a);
    }), t.addEventListener("keydown", (e) => {
      var o, s, c, p, f, d, w;
      const a = e.target;
      if ((o = a.dataset) != null && o.more && a.tagName !== "BUTTON" && (e.key === "Enter" || e.key === " ") && (e.preventDefault(), Ws(a.dataset.more, a)), (s = a.dataset) != null && s.energyPick && (e.key === "Enter" || e.key === " ") && (e.preventDefault(), Sd(a.dataset.energyPick)), (c = a.classList) != null && c.contains("tfAreaPanel") && (e.key === "Enter" || e.key === " ") && (e.preventDefault(), Up(a)), (p = a.dataset) != null && p.summary && (e.key === "Enter" || e.key === " ") && (e.preventDefault(), vd(a.dataset.summary, a)), e.key === "Escape" && ye && t === N) {
        e.preventDefault(), tr(!0);
        return;
      }
      if (e.key === "Escape" && Da && t === N) {
        e.preventDefault(), Wl(!1), (f = l("dashEditNav")) == null || f.focus();
        return;
      }
      if (e.key === "Escape" && _e && t === N && (e.preventDefault(), sc()), (d = a.dataset) != null && d.blocks) {
        const S = a.dataset.blocks, M = g0(e, Math.round(Yr(S)));
        if (M == null) return;
        e.preventDefault(), qi(S, M), clearTimeout(as.get(S)), as.set(S, setTimeout(() => ai("pos", S), 500));
        return;
      }
      if ((w = a.dataset) != null && w.drag && ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"].includes(e.key)) {
        e.preventDefault();
        const [S, M] = a.dataset.drag.split("|"), C = a.classList.contains("tfWheel") ? Number(a.style.getPropertyValue("--f")) || 0 : null, A = C == null ? Number(a.getAttribute("aria-valuenow")) / 100 : S === "ctf" ? an(C) : C, H = e.key === "ArrowLeft" || e.key === "ArrowDown" ? -0.05 : 0.05, F = e.key === "Home" ? 0 : e.key === "End" ? 1 : S === "huev" ? A + H : Math.max(0, Math.min(1, A + H));
        Vi(a, S, M, F), ai(S, M);
      }
    }), t.addEventListener("pointerdown", (e) => {
      var ue, we;
      const a = e.target.closest("[data-blocks]");
      if (a && e.button === 0) {
        e.preventDefault(), b0(a, e);
        return;
      }
      const o = e.target.closest("[data-drag]");
      if (!o || e.button > 0) return;
      const [s, c] = o.dataset.drag.split("|"), p = s === "bright" && !Go(c), f = e.pointerType !== "mouse";
      if (p && !f) {
        Ac(Rt("light", "toggle", c));
        return;
      }
      const d = o.classList.contains("tfWheel"), w = d;
      (ue = o._stopCoast) == null || ue.call(o);
      const S = (s === "bright" || d) && ((we = k[c]) == null ? void 0 : we.state) !== "on", M = s + "|" + c;
      ba.add(M), Vt(M);
      const C = s === "tilt" ? 4 : 0, A = o.dataset.axis === "y", H = () => A ? o.getBoundingClientRect().height * (d ? 2 : 1) : o.getBoundingClientRect().width - C * 2, F = (Jt) => w ? Jt : Math.max(0, Math.min(1, Jt));
      let P = e.clientY, L = performance.now(), J = 0;
      const rt = (Jt) => {
        const ce = o.getBoundingClientRect();
        return Math.max(0, Math.min(1, A ? 1 - (Jt.clientY - ce.top) / H() : (Jt.clientX - ce.left - C) / H()));
      };
      let Q = f ? "waiting" : S || d ? "pressed" : "dragging", R = 0;
      const gt = e.clientX, Lt = e.clientY, Ht = (Jt, ce) => Math.hypot(Jt.clientX - gt, Jt.clientY - Lt) > ce, pt = () => {
        try {
          o.setPointerCapture(e.pointerId);
        } catch {
        }
      };
      f || (e.preventDefault(), pt()), Q === "dragging" && Vi(o, s, c, rt(e));
      const _t = () => {
        var Jt, ce;
        Q = "sliding", Ln = o, o.classList.add("held"), pt(), (Jt = navigator.userActivation) != null && Jt.hasBeenActive && ((ce = navigator.vibrate) == null || ce.call(navigator, 8)), R = d ? Number(o.style.getPropertyValue("--f")) || 0 : S ? (Ja[c] ?? 100) / 100 : Number(o.getAttribute("aria-valuenow")) / 100;
      }, zt = (Jt) => {
        if (Q === "waiting" && Ht(Jt, es) ? !p && (A ? Math.abs(Jt.clientY - Lt) > Math.abs(Jt.clientX - gt) : Math.abs(Jt.clientX - gt) > Math.abs(Jt.clientY - Lt)) ? _t() : Q = "gone" : Q === "pressed" && Ht(Jt, 4) && (d ? _t() : Q = "dragging"), d) {
          const ce = performance.now();
          ce > L && (J = J * 0.4 + (P - Jt.clientY) / (ce - L) * 0.6), P = Jt.clientY, L = ce;
        }
        Q === "sliding" ? Vi(o, s, c, (d ? F : (ce) => Math.max(0, Math.min(1, ce)))(R + (A ? Lt - Jt.clientY : Jt.clientX - gt) / H())) : Q === "dragging" && Vi(o, s, c, rt(Jt));
      }, Xt = (Jt) => {
        ["pointermove", "pointerup", "pointercancel"].forEach((ce, Xe) => o.removeEventListener(ce, Xe ? Xt : zt)), o.classList.remove("held"), Ln === o && (Ln = null), ba.delete(M), Q === "sliding" && d && Math.abs(J) > 0.25 && performance.now() - L < 80 && !Ue() ? y0(o, s, c, J, H(), F) : Q === "sliding" || Q === "dragging" ? ai(s, c) : Jt.type === "pointerup" && p ? Ac(Rt("light", "toggle", c)) : Jt.type === "pointerup" && S && (Q === "waiting" || Q === "pressed") && Qe("light", "turn_on", c, d ? bn[s].send(c, bn[s].value(c, Number(o.style.getPropertyValue("--f")) || 0))[2] : void 0).catch(() => {
        }), To && Q !== "sliding" && Q !== "dragging" && Ee();
      };
      o.addEventListener("pointermove", zt), o.addEventListener("pointerup", Xt), o.addEventListener("pointercancel", Xt);
    }), t.addEventListener("touchmove", (e) => {
      Ln && e.cancelable && e.preventDefault();
    }, { passive: !1 });
  }
  return N && m && (vf(), Zp(N), N.addEventListener("pointerdown", w0), Zp(At), At.addEventListener("click", (t) => {
    t.target === At && qs();
  }), (Kp = r.getElementById("homeNav")) == null || Kp.addEventListener("click", () => {
    _e && sc();
  }), (Xp = r.querySelector(".bottomNav")) == null || Xp.insertAdjacentHTML("beforeend", '<button class="navBtn" id="dashEditNav" type="button" title="Edit" aria-label="Edit the dashboard" aria-pressed="false" hidden>' + Qs + "</button>"), (Jp = l("dashEditNav")) == null || Jp.addEventListener("click", () => y ? ec(!Ro) : Wl(!Da)), N.addEventListener("pointerdown", Sm), N.addEventListener("pointerdown", em), N.addEventListener("click", (t) => {
    y && Ro && t.target.closest(".tfBoardItem") && (t.preventDefault(), t.stopPropagation());
  }, !0), N.addEventListener("click", (t) => {
    t.target.closest("[data-hc-home-wx]") && !Ro && ic("weather");
  }), N.addEventListener("scroll", (t) => {
    var e;
    (e = t.target.classList) != null && e.contains("hcFadeList") && Yd(t.target);
  }, !0), new ResizeObserver(() => {
    u.classList.contains("tfDash") && Al() !== _l ? Ee() : Ls();
  }).observe(N), window.addEventListener("resize", Ls, { passive: !0 }), At.addEventListener("keydown", (t) => {
    var a, o, s;
    const e = At.querySelector(".tfMoreDrop.open");
    if (e && t.key === "Escape") {
      t.stopPropagation(), Mc(!1), e.querySelector(".tfMoreDropBtn").focus();
      return;
    }
    if (e && (t.key === "ArrowUp" || t.key === "ArrowDown")) {
      t.preventDefault();
      const c = [...e.querySelectorAll('[role="option"]')], p = c.indexOf(document.activeElement) >= 0 ? c.indexOf(document.activeElement) : c.indexOf(At.getRootNode().activeElement);
      (a = c[Math.max(0, Math.min(c.length - 1, p + (t.key === "ArrowDown" ? 1 : -1)))]) == null || a.focus();
      return;
    }
    if (t.key === "Escape")
      t.stopPropagation(), ut != null && ut.details ? bc(!1) : qs();
    else if ((t.key === "ArrowLeft" || t.key === "ArrowRight") && ((s = (o = t.target).closest) != null && s.call(o, ".tfMoreDots"))) {
      t.preventDefault();
      const c = [...At.querySelectorAll(".tfMoreDots [data-more-page]")], p = c.findIndex((d) => d.getAttribute("aria-selected") === "true"), f = c[Math.max(0, Math.min(c.length - 1, p + (t.key === "ArrowRight" ? 1 : -1)))];
      f && Fs(Number(f.dataset.morePage), f.dataset.moreMode ?? null, !0);
    }
  })), xt(), {
    update(t) {
      if (!m) return;
      const e = !Object.keys(k).length;
      k = { ...Object.fromEntries(Object.entries(k).filter(([o]) => So(o))), ...t || {} };
      for (const o in k) if (o.startsWith("light.") && k[o].state === "on") {
        Go(o) && tn(o, ho(k[o]));
        const s = k[o].attributes;
        Ia(o, s.color_mode === "color_temp" ? s.color_temp_kelvin : null, _a.includes(s.color_mode) && s.hs_color ? s.hs_color[0] : null);
      }
      e ? oo() : Ee();
    },
    // the bento's animation runs while it's mounted, so it goes while the card is away
    suspend() {
      Gr = !0, Ie == null || Ie.destroy(), Ie = null, Fe == null || Fe.forEach((t) => t.destroy()), Fe = null;
    },
    resume() {
      Gr = !1, !(!m || !(N != null && N.querySelector("[data-tf]"))) && (Na.isConnected && is(Na.style.order), ss());
    }
  };
}
const Rb = "0.26.0";
function Hb() {
  if (document.getElementById("homecore-fonts")) return;
  const r = document.createElement("link");
  r.id = "homecore-fonts", r.rel = "stylesheet", r.href = "https://fonts.googleapis.com/css2?family=Geist:wght@200;300;400;500;600;700&family=Inter:ital,wght@0,400;0,500;0,600;0,700;0,800;1,500&display=swap", document.head.appendChild(r);
}
class Ob extends HTMLElement {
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
    Hb();
    const n = this.shadowRoot || this.attachShadow({ mode: "open" });
    n.innerHTML = `<style>${_0}${C0}${A0}${L0}</style>${T0}`;
    const i = n.getElementById("app");
    i.style.opacity = "0", this._shell = B0(n, {
      setLight: (l) => this.classList.toggle("lightBody", l),
      fullscreenSupported: !!(this.requestFullscreen || this.webkitRequestFullscreen),
      toggleFullscreen: () => this._toggleFullscreen()
    }), this._lastStates = this._hass.states, this._test = Pb(n, { config: this._config, getHass: () => this._hass }), this._test.update(this._hass.states), O1(n, i), I1(n), this.isConnected || this._test.suspend(), i.style.transition = "opacity .2s ease", i.style.opacity = "";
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
customElements.get("homecore-card") || (customElements.define("homecore-card", Ob), window.customCards = window.customCards || [], window.customCards.push({
  type: "homecore-card",
  name: "HomeCore",
  description: "A test environment for the HomeCore design language.",
  preview: !1
}), console.info(`%c HOMECORE %c ${Rb} `, "background:#03a9f4;color:#090909;font-weight:700", ""));
