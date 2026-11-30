var qm = Object.defineProperty;
var Wm = (o, n, r) => n in o ? qm(o, n, { enumerable: !0, configurable: !0, writable: !0, value: r }) : o[n] = r;
var Lp = (o, n, r) => Wm(o, typeof n != "symbol" ? n + "" : n, r);
const Vm = ':host{display:flex;flex-direction:column;min-height:calc(100dvh - var(--header-height,0px));position:relative;background:#050505;color-scheme:dark;--color-bg-ground:#090909;--color-bg-card:#222222;--color-bg-tile:#2b2b2b;--color-fill-bright:#f1f1f1;--color-text-primary:#d9d9d9;--color-text-muted:#969696;--color-text-on-bright:#090909;--color-line:rgba(255,255,255,.14);--color-border-focus:#03a9f4;--color-accent-primary:#03a9f4;--color-text-on-accent:#090909;--color-bg-danger:#311313;--color-bg-danger-fill:#d53d3d;--color-border-danger:#8c2e2e;--color-text-danger:#ff7777;--color-text-on-danger:#ffffff;--color-state-hover:rgba(255,255,255,.08);--color-bg-chip:#090909;--color-fill-selected:#f1f1f1;--color-text-on-selected:#090909;--color-bg-segment-selected:#2b2b2b;--wx-clear:#03a9f4;--wx-cloudy:#d8d6d6;--wx-night:#1d2b4f;--wx-cloud-bright:#f1f1f1;--color-state-pressed:rgba(255,255,255,.14);--color-state-hover-on-bright:rgba(0,0,0,.06);--color-state-pressed-on-bright:rgba(0,0,0,.12);--scrim:rgba(0,0,0,.66);--lift:rgba(0,0,0,.5)}*{box-sizing:border-box}#app{color:var(--text);font-family:Inter,system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,sans-serif;transition:background .25s ease,color .25s ease;-webkit-font-smoothing:antialiased}[hidden]{display:none!important}button,input{font:inherit}#app{flex:1;display:flex;flex-direction:column;width:100%;margin:0;padding:0;background:var(--bg);text-align:left}#app{--bg:var(--color-bg-ground);--page:var(--color-bg-ground);--card:var(--color-bg-card);--card2:var(--color-bg-card);--modal:var(--color-bg-card);--timer:var(--color-bg-ground);--tile:var(--color-bg-tile);--tile-2:var(--color-bg-tile);--row:var(--color-bg-tile);--row-rest:var(--color-bg-tile);--raised:var(--color-bg-tile);--chip:var(--color-bg-tile);--segment:var(--color-bg-tile);--seg-on:var(--color-bg-segment-selected);--scroll-thumb:var(--color-bg-tile);--control:var(--color-bg-ground);--control-2:var(--color-bg-ground);--sunken:var(--color-bg-ground);--input:var(--color-bg-ground);--track:var(--color-bg-ground);--icon-bg:var(--color-bg-chip);--seg-bg:var(--color-bg-ground);--switch-off:var(--color-bg-ground);--stage:var(--color-bg-ground);--text:var(--color-text-primary);--soft:var(--color-text-primary);--muted:var(--color-text-muted);--border-hover:var(--color-text-muted);--knob-off:var(--color-text-muted);--today-ring:var(--color-text-muted);--line:var(--color-line);--lineb:var(--color-line);--field-line:var(--color-line);--divider:var(--color-line);--bright:var(--color-fill-bright);--slider-fill:var(--color-fill-bright);--segment-fill:var(--color-fill-bright);--timer-fill:var(--color-fill-bright);--on-bright:var(--color-text-on-bright);--hover:var(--color-state-hover);--wash-2:var(--color-state-hover);--danger:var(--color-text-danger);--danger-bg:var(--color-bg-danger);--danger-line:var(--color-border-danger);--danger-fill:var(--color-bg-danger-fill);--on-danger-fill:var(--color-text-on-danger);--primary:var(--color-accent-primary)}.shell{flex:1;display:flex;flex-direction:column;position:relative;width:100%;background:var(--page);border-radius:0;overflow:visible;transition:background .28s ease}#app.paused .shell{background:var(--primary)}#app.light.paused .shell{background:color-mix(in srgb,var(--primary) 55%,var(--color-bg-card))}#app.light{--color-bg-ground:#eeebe8;--color-bg-card:#fbf9f6;--color-bg-tile:#f3efea;--color-fill-bright:#26221e;--color-text-primary:#26221e;--color-text-muted:#6a625a;--color-text-on-bright:#fbf9f6;--color-text-on-accent:#26221e;--color-line:rgba(38,34,30,.12);--color-bg-danger:#f5dede;--color-border-danger:#e3a0a0;--color-text-danger:#b42a2a;--color-state-hover:rgba(38,34,30,.06);--color-state-pressed:rgba(38,34,30,.12);--color-bg-chip:#fbf9f6;--color-fill-selected:#26221e;--color-text-on-selected:#fbf9f6;--color-bg-segment-selected:#fbf9f6;--color-accent-primary:#0288d1;--color-border-focus:#0288d1;--scrim:rgba(38,34,30,.32);--lift:rgba(38,34,30,.16)}.view{display:none;width:100%;max-width:1184px;margin:0 auto;padding:22px 22px 76.8px}.view.active{display:block;flex:1 0 auto}.card,.panel,.tile{position:relative;background:var(--card);border-radius:36px;padding:22px;border-top:.32px solid var(--line);border-left:.32px solid var(--line);border-right:.32px solid var(--line);border-bottom:.16px solid var(--lineb)}.grid{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:16px}.pill,.primary,.navBtn,.tab,.back{cursor:pointer}.pill{min-height:0;padding:3.2px 0;border:0;border-radius:0;background:transparent;color:var(--text);text-decoration-line:underline;text-decoration-thickness:.8px;text-underline-offset:3.2px}.tab,.back{border-radius:799.2px;min-height:41.6px;padding:0 16px;background:var(--control);border:.32px solid var(--line);color:var(--text)}.primary{border-radius:799.2px;min-height:41.6px;padding:0 16px;border:0;background:var(--bright);color:var(--on-bright)}.hcAreaGallery{grid-column:span 12;display:flex;gap:16px;height:288px;overflow:hidden}.hcAreaPanel{position:relative;height:288px;flex:1 1 72px;min-width:70.4px;background:var(--card);border-radius:28.8px;padding:22.4px;border-top:.32px solid var(--line);border-left:.32px solid var(--line);border-right:.32px solid var(--line);border-bottom:.16px solid var(--lineb);overflow:hidden;box-sizing:border-box;transition:flex .32s ease;cursor:pointer}.hcAreaPanel.active{flex:7 1 0;min-width:0;cursor:default}.hcAreaPanel{--edge-proximity:0;--cursor-angle:45deg;--edge-sensitivity:36;--color-sensitivity:56;--cone-spread:25;--fill-opacity:.18;--glow-color-60:hsl(199deg 97% 68% / 60%);--glow-color-40:hsl(199deg 97% 68% / 40%);--glow-color-30:hsl(199deg 97% 68% / 30%);--glow-color-20:hsl(199deg 97% 68% / 20%);--glow-color-10:hsl(199deg 97% 68% / 10%);--gradient-one:radial-gradient(at 80% 55%,#c084fc 0px,transparent 50%);--gradient-two:radial-gradient(at 69% 34%,#f472b6 0px,transparent 50%);--gradient-three:radial-gradient(at 8% 6%,#38bdf8 0px,transparent 50%);--gradient-four:radial-gradient(at 41% 38%,#c084fc 0px,transparent 50%);--gradient-five:radial-gradient(at 86% 85%,#f472b6 0px,transparent 50%);--gradient-six:radial-gradient(at 82% 18%,#38bdf8 0px,transparent 50%);--gradient-seven:radial-gradient(at 51% 4%,#f472b6 0px,transparent 50%);isolation:isolate}.hcAreaPanel:before,.hcAreaPanel:after{content:"";position:absolute;top:0;right:0;bottom:0;left:0;border-radius:inherit;pointer-events:none;transition:opacity .18s ease-out}.hcAreaPanel:before{z-index:2;border:.8px solid transparent;background:linear-gradient(var(--card) 0 100%) padding-box,linear-gradient(#fff0 0,#fff0) border-box,var(--gradient-one) border-box,var(--gradient-two) border-box,var(--gradient-three) border-box,var(--gradient-four) border-box,var(--gradient-five) border-box,var(--gradient-six) border-box,var(--gradient-seven) border-box;opacity:clamp(0,calc(.72 * (var(--edge-proximity) - var(--color-sensitivity)) / (100 - var(--color-sensitivity))),.72);-webkit-mask-image:conic-gradient(from var(--cursor-angle) at center,black calc(var(--cone-spread) * 1%),transparent calc((var(--cone-spread) + 15) * 1%),transparent calc((100 - var(--cone-spread) - 15) * 1%),black calc((100 - var(--cone-spread)) * 1%));mask-image:conic-gradient(from var(--cursor-angle) at center,black calc(var(--cone-spread) * 1%),transparent calc((var(--cone-spread) + 15) * 1%),transparent calc((100 - var(--cone-spread) - 15) * 1%),black calc((100 - var(--cone-spread)) * 1%))}.hcAreaPanel:after{z-index:1;border:.8px solid transparent;background:var(--gradient-one) padding-box,var(--gradient-two) padding-box,var(--gradient-three) padding-box,var(--gradient-four) padding-box,var(--gradient-five) padding-box,var(--gradient-six) padding-box,var(--gradient-seven) padding-box;opacity:clamp(0,calc(var(--fill-opacity) * (var(--edge-proximity) - var(--color-sensitivity)) / (100 - var(--color-sensitivity))),.18);mix-blend-mode:soft-light;-webkit-mask-image:conic-gradient(from var(--cursor-angle) at center,transparent 5%,black 15%,black 85%,transparent 95%);mask-image:conic-gradient(from var(--cursor-angle) at center,transparent 5%,black 15%,black 85%,transparent 95%)}#app.light .hcAreaPanel{--glow-color-40:hsl(199deg 97% 48% / 40%);--glow-color-30:hsl(199deg 97% 48% / 30%);--glow-color-20:hsl(199deg 97% 48% / 20%);--glow-color-10:hsl(199deg 97% 48% / 10%)}.hcAreaPanel:not(.active) .panelExpanded{opacity:0;filter:blur(8px);pointer-events:none}.hcAreaPanel:not(.active) .panelCollapsed{opacity:1;filter:blur(0)}.hcAreaPanel.active .panelExpanded{opacity:1;filter:blur(0);pointer-events:auto}.hcAreaPanel.active .panelCollapsed{opacity:0;filter:blur(6.4px);pointer-events:none}.panelExpanded{position:relative;z-index:4;width:100%;height:100%;min-width:0;box-sizing:border-box;display:flex;flex-direction:column;justify-content:space-between;transition:opacity .22s ease,filter .22s ease}.panelCollapsed{position:absolute;top:0;right:0;bottom:0;left:0;z-index:4;display:flex;align-items:center;justify-content:center;opacity:0;filter:blur(6.4px);transition:opacity .22s ease,filter .22s ease}.hcAreaPanelTop{display:flex;justify-content:space-between;align-items:flex-start;gap:22.4px;width:100%;min-width:0;box-sizing:border-box}@media (max-width:900px){.hcAreaGallery{overflow-x:auto;scroll-snap-type:x mandatory;padding-bottom:3.2px}.hcAreaPanel,.hcAreaPanel.active{height:288px;flex:0 0 min(68.8vw,544px);min-width:min(68.8vw,544px);scroll-snap-align:start}.panelCollapsed{display:none}.hcAreaPanel:not(.active) .panelExpanded{opacity:1;filter:none;pointer-events:auto}}.activityHeader{display:flex;align-items:center;gap:var(--inset);margin-bottom:var(--inset)}.icon{width:var(--glyph-size);height:var(--glyph-size);flex:none;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}.icon *{vector-effect:non-scaling-stroke}.activityRows{display:grid;gap:9.6px}.activityRow{display:grid;grid-template-columns:43.2px minmax(0,1fr);align-items:center;gap:11.2px;background:var(--tile-2);border-radius:24px;padding:12px 14px}.activityRowMeta{color:var(--soft);margin-top:2.4px}.toast{position:absolute;right:20.8px;top:20.8px;z-index:60;background:var(--bright);color:var(--on-bright);border-radius:799.2px;padding:8.8px 12.8px;opacity:0;transform:translateY(-6.4px);pointer-events:none;transition:opacity .18s ease,transform .18s ease}.toast.show{opacity:1;transform:none}.sectionLabel{margin:0 0 8px 22.4px}.settingsHeader{display:flex;align-items:center;gap:12.8px;margin-bottom:24px}.back{width:46.4px;padding:0;font-size:24px}.tabs.rubberTabs{position:relative;display:inline-flex;gap:0;padding:3.2px;margin-bottom:17.6px;border-radius:12.8px;background:var(--control);border:.32px solid var(--line);overflow:hidden}.rubberIndicator{position:absolute;top:3.2px;left:3.2px;height:calc(100% - 6.4px);width:0;border-radius:12.8px;background:var(--bright);transition:left .34s cubic-bezier(.2,1.35,.4,1),width .34s cubic-bezier(.2,1.35,.4,1),transform .18s ease;transform-origin:center;z-index:0}.tabs.rubberTabs .tab{position:relative;z-index:1;min-height:41.6px;padding:0 16px;border:0;background:transparent;color:var(--text)}.tabs.rubberTabs .tab.active{color:var(--on-bright)}.settingsPane{display:none}.settingsPane.active{display:block}.toggleList{display:grid;gap:9.6px}.toggleRow{display:flex;justify-content:space-between;align-items:center;gap:14.4px;background:var(--raised);border-radius:22.4px;padding:14.4px 16px}.status{color:var(--muted);margin-top:3.2px}.note{color:var(--muted);line-height:1.5;max-width:688px}.switch{position:relative;width:50px;height:28px;padding:0;border-radius:var(--r-inner);background:var(--line);border:.4px solid var(--line);opacity:1;flex:0 0 auto;cursor:pointer;transition:background .18s ease,opacity .18s ease}.switch:after{content:"";position:absolute;width:24px;height:24px;top:50%;left:1.6px;border-radius:12px 4px 4px 12px;background:var(--text);transform:translateY(-50%);transition:left .18s ease,border-radius .18s ease,background .18s ease}.switch.on{background:var(--color-accent-primary);opacity:1}.switch.on:after{left:calc(100% - 25.6px);border-radius:4px 12px 12px 4px;background:var(--color-text-on-accent)}.themeChoice{display:flex;gap:9.6px;flex-wrap:wrap;align-items:center;margin:0}.themeBtn{min-height:32px;padding:0 11.2px;border:.32px solid var(--field-line);background:var(--control-2);color:var(--text);cursor:pointer}.themeBtn.active{background:var(--bright);color:var(--on-bright);border-color:var(--bright)}.wxLayoutBtn{min-height:32px;padding:0 11.2px;border:.32px solid var(--field-line);background:var(--control-2);color:var(--text);cursor:pointer}.wxLayoutBtn[aria-pressed=true]{background:var(--bright);color:var(--on-bright);border-color:var(--bright)}.settingsSelect{min-width:96px;min-height:32px;padding:0 27.2px 0 12px;border-radius:var(--r-inner);border:.32px solid var(--field-line);background:var(--control-2);color:var(--text);font:inherit}.bottomNav{position:sticky;bottom:22.4px;display:flex;gap:22.4px;z-index:100;width:max-content;margin:-65.6px 0 0 22.4px}.navBtn{width:43.2px;height:43.2px;padding:0;border-radius:16px;background:var(--control);border:.32px solid var(--line);color:var(--text)}.navBtn.active{background:var(--color-fill-selected);color:var(--color-text-on-selected)}@media (max-width:900px){.grid{grid-template-columns:1fr}}@media (max-width:620px){#app{padding:0}.shell{border-radius:0}.view{padding:14.4px 14.4px 75.2px}}.card,.panel,.tile{border-radius:var(--r-card)}:host(:fullscreen){overflow:auto;width:100vw;height:100vh}#app :focus{outline:none}#app :focus-visible{outline:2.4px solid var(--primary);outline-offset:2.4px}#app .hcAreaPanel:focus-visible{outline-offset:-2.4px}@media (max-width:620px){.bottomNav{margin-left:14.4px}}.grid>*{min-width:0}.activityRowMeta{color:var(--text);margin-top:1.6px;font-variant-numeric:tabular-nums}:host{--primary:#03A9F4;--font:Inter,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;--font-tile:Geist,var(--font);--w-regular:400;--w-medium:500;--w-semibold:600;--w-bold:700;--w-heavy:800;--t-display:52px;--t-title:22px;--t-card-title:18px;--t-value:16px;--t-section:18px;--t-strong:14px;--t-body:12px;--t-caption:12px;--lh-display:1.05;--lh-title:1;--t-wx-temp:64px;--t-wx-range:24px;--t-tile-title:14px;--lh-tile-title:20px;--t-tile-detail:16px;--lh-tile-detail:20px;--inset:10px;--r-card:34px;--r-tile:24px;--r-inner:16px;--r-fine:12px;--tile-min:60px;--chip-size:40px;--glyph-size:34px;--gutter:22px;--grid-gap:16px}@media (max-width:620px){:host{--t-display:46px;--t-title:20px;--t-value:20px;--t-section:16px;--t-strong:15px;--t-body:14px;--t-caption:11px;--lh-display:.92;--lh-title:1.05}}#app{font-family:var(--font);font-size:var(--t-body);font-weight:var(--w-regular);line-height:1.4}#app button,#app input,#app select,#app textarea{font-family:inherit}:where(#app) strong,:where(#app) b{font-weight:var(--w-bold)}.settingsTitle{font-size:var(--t-display);font-weight:var(--w-heavy);line-height:var(--lh-display);letter-spacing:-.055em}.activityTitle{font-size:var(--t-card-title);font-weight:var(--w-medium);font-style:italic;line-height:1.1;letter-spacing:-.02em;text-box:trim-both cap alphabetic}.activityRowMeta{font-size:var(--t-value);font-weight:var(--w-regular);line-height:1.15;letter-spacing:-.02em}.sectionLabel{font-size:var(--t-section);font-weight:var(--w-regular);line-height:1.2;letter-spacing:-.01em}.activityRowName,.timeLabel{font-family:var(--font-tile);font-size:var(--t-tile-title);font-weight:var(--w-semibold);line-height:var(--lh-tile-title);letter-spacing:0}.toggleRow strong,.primary,.tab,.themeBtn,.wxLayoutBtn,.toast{font-size:var(--t-strong);font-weight:var(--w-semibold);line-height:1.25;letter-spacing:-.01em}.status,.note,.settingsSelect,.pill{font-size:var(--t-body);font-weight:var(--w-regular);line-height:1.4;letter-spacing:0}.metaTable th,#app code{font-size:var(--t-caption);font-weight:var(--w-regular);line-height:1.35;letter-spacing:0}.hcAreaGallery,.hcAreaPanel{height:340px}@media (max-width:900px){.hcAreaPanel,.hcAreaPanel.active{height:320px}}@media (max-width:900px){.hcAreaGallery{height:auto}.hcAreaPanel,.hcAreaPanel.active{height:auto;min-height:320px}}@media (max-width:620px){.view{padding-left:0;padding-right:0}.settingsHeader{margin-left:16px;margin-right:16px}.tabs.rubberTabs,.sectionLabel{margin-left:16px}.grid{gap:8px}.sectionLabel{margin-bottom:8px}.hcAreaGallery{gap:8px}.hcAreaPanel,.hcAreaPanel.active{flex:0 0 100%;min-width:100%}.card,.hcAreaPanel{padding:16px}.activityRows{gap:8px}.activityRow{padding:10px 12px}}.tabs.rubberTabs .tab{white-space:nowrap}@media (max-width:620px){.tabs.rubberTabs{display:flex;width:max-content;max-width:calc(100% - 32px);overflow-x:auto;scrollbar-width:none}.tabs.rubberTabs::-webkit-scrollbar{display:none}.tabs.rubberTabs .tab{flex:0 0 auto}}.toast{position:fixed;z-index:400;display:flex;align-items:center;gap:12.8px}.toast.withAction{pointer-events:auto}.toastAction{border:0;padding:0;background:none;color:inherit;font:inherit;text-decoration:underline;text-underline-offset:3px;cursor:pointer}.metaTableWrap{overflow-x:auto}.metaTable{width:100%;border-collapse:collapse}.metaTable th{text-align:left;color:var(--muted);padding:12px 16px;border-bottom:.32px solid var(--divider);text-transform:uppercase;letter-spacing:.1em}.metaTable td{padding:12px 16px;border-top:.32px solid var(--divider);vertical-align:middle;color:var(--soft)}.metaTable tbody tr:first-child td{border-top:0}.metaTable :is(th,td):first-child{padding-left:4px}.metaTable :is(th,td):last-child{padding-right:4px}.metaTable .metaSwitchCol{width:1%;white-space:nowrap;text-align:right}.metaTable .metaSwitchCol .switch{display:inline-block;vertical-align:middle}.sheet{position:absolute;left:0;right:0;bottom:0;z-index:31;display:grid;gap:14px;max-height:88%;overflow-y:auto;overscroll-behavior:contain;padding:10px 16px calc(22px + env(safe-area-inset-bottom,0px));border-radius:var(--r-card) var(--r-card) 0 0;background:var(--modal);box-shadow:0 -.5px 0 var(--divider),0 -18px 40px var(--lift);transform:translateY(105%);visibility:hidden;transition:transform .42s cubic-bezier(.2,.9,.25,1.06),visibility 0s linear .42s}.sheet.open{transform:none;visibility:visible;transition:transform .42s cubic-bezier(.2,.9,.25,1.06)}@media (prefers-reduced-motion: reduce){.sheet{transition:none}}.card,.panel,.hcAreaPanel.active{padding:var(--inset)}.hcAreaPanel{border-radius:var(--r-tile);padding:var(--inset)}.hcAreaPanel.active,.activityRow{border-radius:var(--r-tile)}.activityRow{min-height:var(--tile-min);padding:var(--inset);gap:var(--inset)}.activityRow{grid-template-columns:var(--chip-size) minmax(0,1fr)}.activityRows{gap:12px}.activityRowMeta{color:var(--text)}.activityRowMeta{margin-top:0}.navBtn,.back{display:grid;place-items:center;width:var(--chip-size);height:var(--chip-size);min-height:0;padding:0;border-radius:var(--r-inner)}.segBtn{min-height:38px;padding:0 20px;border:0;border-radius:var(--r-fine);background:transparent;color:var(--text);cursor:pointer}.segBtn:hover{background:var(--hover)}.tabs.rubberTabs{padding:4px;gap:4px;border:0;border-radius:var(--r-inner);background:var(--seg-bg)}.rubberIndicator{top:4px;left:4px;height:calc(100% - 8px);border-radius:var(--r-fine);background:var(--seg-on)}.tabs.rubberTabs .tab{min-height:38px;padding:0 20px}.tabs.rubberTabs .tab.active{color:var(--text)}#app.light .rubberIndicator{box-shadow:0 1px 3px var(--lift)}@media (max-width:620px){:host{--gutter:0px;--grid-gap:8px}}#app{--group-bg:var(--card)}.sheet{--group-bg:var(--tile)}.view{padding-left:var(--gutter);padding-right:var(--gutter)}.grid{gap:var(--grid-gap)}#settingsView .toggleList{display:grid;gap:0;border-radius:var(--r-tile);background:var(--group-bg);overflow:hidden}#settingsView .toggleRow{position:relative;display:flex;align-items:center;justify-content:space-between;gap:16px;min-height:56px;padding:12px 16px;border-radius:0;background:transparent}#settingsView .status{color:var(--muted);margin-top:0;font-variant-numeric:tabular-nums}#settingsView .card{display:grid;gap:12px;padding:0;border:0;border-radius:0;background:none}#settingsView .card+.card{margin-top:36px}#settingsView .note{margin:0 4px 4px}#settingsView .toggleRow>div:first-child{display:grid;gap:2px;min-width:0}@keyframes wxBreathe{50%{transform:scale(1.03)}}@keyframes wxBob{50%{transform:translateY(-1px)}}@keyframes wxDrift{0%,to{transform:translate(-1.5px)}50%{transform:translate(1.5px)}}@keyframes wxFall{0%{transform:translateY(-5px);opacity:0}18%,72%{opacity:1}to{transform:translateY(9px);opacity:0}}@keyframes wxSnow{0%{transform:translateY(-6px);opacity:0}20%,75%{opacity:1}to{transform:translate(1.5px,8px);opacity:0}}@keyframes wxTwinkle{50%{opacity:.35}}.segBtn{transition:background .15s ease,transform .18s cubic-bezier(.34,1.46,.64,1),box-shadow .15s ease,color .15s ease}.segBtn:hover{background:transparent}@media (hover:hover){.segBtn:hover{background:var(--color-state-hover)}}.tabs.rubberTabs .tab.active:hover{background:transparent}.segBtn:active{background:var(--color-state-pressed);transform:scale(.97)}.segBtn:focus-visible{outline:none;box-shadow:inset 0 0 0 2px var(--color-border-focus)}.segBtn:disabled{opacity:.4;cursor:default}', jm = `#app{--hc-on-accent:#f4f3f3;--hc-open-edge:rgba(255,255,255,.1);--hc-hair:inset 0 0 0 .2px var(--line),inset 0 -.2px 0 var(--line);--hc-hair-all:inset 0 0 0 .4px var(--line)}#app.light{--hc-open-edge:#e3e3e3}#homeView .card{padding:var(--inset);border-radius:var(--r-card);box-shadow:var(--hc-hair)}#homeView .card:has(>.activityHeader){padding-top:14px;box-shadow:var(--hc-hair-all)}#homeView .activityHeader{height:28px;padding:0 18px;gap:22px;margin-bottom:10px}#homeView .activityHeader .activityIcon{display:none}:is(#homeView,.tfMoreBackdrop,.tfEditTray,.tfMiniPhone) .activityTitle{font:500 18px/1.2 var(--font-tile);font-style:normal;letter-spacing:-.01em;text-box:none}#homeView .card .activityRows{gap:0}#homeView .card .jointRows{padding:0;background:transparent}#homeView .card .activityRow{min-height:var(--tile-min);padding:var(--inset);gap:12px;border-radius:var(--r-tile);grid-template-columns:var(--chip-size) minmax(0,1fr);background:transparent}#homeView .activityRowName{font:600 14px/20px var(--font-tile)}#homeView .activityRowMeta{font:400 16px/1.15 var(--font);margin:0}#homeView .card .activityRow.tap{cursor:pointer}#homeView .card .activityRow:is(.tap,:has(.tfName)){transition:background .15s ease,box-shadow .15s ease}#homeView .card .activityRow:is(.tap,:has(.tfName)):hover{background:var(--tile);box-shadow:inset 0 0 0 .2px var(--line),inset 0 -.4px 0 var(--line)}#homeView .wxWide{gap:16px}#homeView .wxCondition{display:flex;flex-direction:column;justify-content:space-between;gap:10px;padding:10px 16px;border-radius:28px}#homeView .wxCondName{font:400 18px/1.2 var(--font)}@media (max-width:620px){#homeView .wxDeg{font-size:46px}#homeView .wxRange{font-size:20px}}.tfLabel{grid-column:1/-1}.tfCard{grid-column:span 6;align-self:start;display:flex;flex-direction:column}.tfIcon{display:grid;place-items:center;width:var(--chip-size);height:var(--chip-size);border-radius:var(--r-inner);flex:none;--mdc-icon-size:var(--glyph-size)}#app.house{--hc-icon:#3a3a3a;--hc-icon-ink:var(--text)}#app.house.light{--hc-icon:#e6e6e6;--hc-icon-ink:var(--title)}@media (max-width:620px){#app.house{--grid-gap:16px}#app.house .settingsTitle{font-size:32px}#app.house :is(.tfAreaHead,#settingsView>.settingsHeader) .back{margin-block:calc((32px * .92 - 40px) / 2)}#app.house :is(.tfAreaHead,#settingsView>.settingsHeader) .back svg{width:24px;height:24px}}@container wb-bento (width < 652px){#app.house .wbBento{gap:var(--grid-gap)}#app.house .wbItem[data-size=tile]{width:calc((100% - var(--grid-gap)) / 2)}}#app.house #homeView{overflow-anchor:none}.tfCard .activityRow .tfIcon{background:var(--hc-icon);color:var(--hc-icon-ink)}.tfCard .activityRow{display:grid;align-items:center}.tfBack{display:grid;place-items:center;width:34px;height:34px;padding:0;border:0;background:transparent;color:var(--text);cursor:pointer}.tfBack .icon{width:34px;height:34px}.tfGraph{display:block;width:100%;flex:1;min-height:80px}.tfGraph text{fill:var(--muted);font:400 11px var(--font)}.tfAction{display:flex;flex-direction:column;gap:14px;padding:18px;border-radius:28px;background:var(--card);box-shadow:var(--hc-hair)}.tfActionHead{display:flex;align-items:center;gap:12px;min-width:0}.tfAction>.tfActionHead{margin-bottom:auto}.tfActionHead>:is(div,.tfName){min-width:0}.tfAction .tfIcon{border:0;padding:0;background:var(--hc-icon);color:var(--hc-icon-ink);cursor:pointer}.tfAction.on[data-light] .tfIcon{background:var(--light-soft);color:var(--light-ink)}.tfBar{position:relative;height:46px;border-radius:16px;background:var(--tile);overflow:hidden;cursor:pointer;touch-action:pan-y;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}:is(.tfBar,.tfTilt).held{outline:2px solid var(--primary);outline-offset:-2px}.tfBar i{position:absolute;inset:0 auto 0 0;background:linear-gradient(90deg,#ffc247,#fa0)}.tfBar .was{position:absolute;top:12px;bottom:12px;width:2px;margin-left:-1px;border-radius:1px;background:var(--text);opacity:.22}.tfBar:focus-visible{outline:2px solid var(--primary);outline-offset:2px}.tfBlock{grid-column:span 6;align-self:start;display:grid;align-content:start;min-width:0;container-type:inline-size}.tfActions{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}.tfAction{grid-column:span 2}@container (max-width:289px){.tfActions{grid-template-columns:1fr}.tfAction{grid-column:auto}}.tfBar:after{content:"";position:absolute;top:0;right:0;bottom:0;left:0;border-radius:inherit;box-shadow:var(--hc-hair-all);pointer-events:none}.tfAction :is(.activityRowName,.activityRowMeta){white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#app.house #settingsView :is(.rubberTabs:not(.houseTabs),.settingsPane:not(#housePane)){display:none}#app.house #housePane{display:block}#housePane .houseTab{display:none}#housePane .houseTab.active{display:block}#housePane .toggleRow:has(>.switch){flex-direction:row-reverse;justify-content:flex-end}#housePane .toggleRow:has(>.switch)>div:first-child{flex:1}#housePane .toggleRow:has(>.themeChoice,>.settingsSelect){flex-direction:column;align-items:stretch;gap:12px}#housePane .toggleRow>.settingsSelect{width:100%}#housePane .themeChoice[hidden]{display:none}#housePane .houseTab>.card:has(>.tfSetGroup){gap:24px}#housePane .tfSetGroup{display:grid;gap:8px}#housePane .tfSetGroup>.sectionLabel{margin:0 16px}#housePane{container:housepane/inline-size}#housePane .tfLightCards{display:none}@container housepane (width < 720px){#housePane .houseTab .metaTableWrap{display:none}#housePane .tfLightCards{display:grid;gap:8px}}#housePane .wxLayoutBtn:disabled{opacity:.4;cursor:default}.tfTableNote{margin:0 0 12px;padding:10px 14px;border-radius:var(--r-inner);background:color-mix(in srgb,var(--primary) 14%,transparent);color:var(--text)}.tfLightTable td{white-space:nowrap}.tfLightTable td strong{font:600 14px/20px var(--font-tile)}.tfLightTable .settingsSelect{min-width:150px}.tfLightTable .settingsSelect:disabled{opacity:.4}.tfDacPad{min-width:0}.tfDacPad>dual-controller-v3{display:block}.tfBento{grid-column:1/-1;min-width:0}.tfIcon.art{background-size:cover;background-position:center}.tfBar.ct{background:linear-gradient(90deg,#ff9e45,#ffd3a3 32%,#fff7ee 55%,#d7e7ff)}.tfBar.hue{background:linear-gradient(90deg,red,#ff0 17%,#0f0 33%,#0ff,#00f 67%,#f0f 83%,red)}.tfBar b{position:absolute;top:8px;bottom:8px;width:4px;margin-left:-2px;border-radius:2px;background:#fff;box-shadow:0 0 0 .5px #0006,0 1px 3px #00000040}.tfAction:not(.on) .tfBar:is(.ct,.hue){opacity:.45}.tfBar:is(.pos,.vol) i{background:var(--primary)}:is(.tfStep,.tfSeg,.tfBlocks,.tfTilt,.tfChips){font-family:var(--font-tile)}.tfStep{display:flex;align-items:center;height:46px;border-radius:16px;background:var(--tile);box-shadow:var(--hc-hair-all)}.tfStep button{flex:0 1 46px;min-width:32px;height:46px;min-height:0;padding:0;border:0;border-radius:16px;background:transparent;color:var(--text);cursor:pointer}.tfStep svg{display:block;width:22px;height:22px;margin:auto;fill:currentColor}.tfStep output{flex:1 0 auto;white-space:nowrap;text-align:center;font:500 20px/1.2 var(--font-tile);font-variant-numeric:tabular-nums}.tfSeg{display:flex;gap:4px;height:46px;padding:4px;border-radius:16px;background:var(--tile);box-shadow:var(--hc-hair-all)}.tfSeg button{flex:1;min-width:0;min-height:0;padding:0 6px;border:0;border-radius:12px;background:transparent;color:var(--muted);font:600 14px/20px var(--font-tile);cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tfSeg button[aria-pressed=true]{background:var(--bright);color:var(--on-bright)}.tfSeg button:not([aria-pressed]){color:var(--text)}.tfSeg button:disabled{opacity:.4;cursor:default}.tfSeg svg{display:block;width:22px;height:22px;margin:auto;fill:currentColor}#housePane .themeChoice,.tfBoardMenu .tfHeightTabs,.wb .wbSegments{gap:4px;padding:4px;border:0;border-radius:16px;background:var(--tile);box-shadow:var(--hc-hair-all)}#housePane .themeChoice{display:flex;flex-wrap:nowrap;width:100%}#housePane .themeChoice>button{flex:1 1 0;overflow:hidden;text-overflow:ellipsis}:is(#housePane .themeChoice :is(.wxLayoutBtn,.themeBtn),.tfBoardMenu .tfHeightTabs button,.wb .wbSegments button){height:38px;min-width:0;min-height:0;padding:0 12px;border:0;border-radius:12px!important;background:transparent;color:var(--muted);font:600 14px/20px var(--font-tile)!important;white-space:nowrap;cursor:pointer}:is(#housePane .themeChoice :is(.wxLayoutBtn,.themeBtn),.tfBoardMenu .tfHeightTabs button,.wb .wbSegments button):hover:not(:disabled):not([aria-pressed=true]):not([aria-checked=true]):not(.active){background:transparent;color:var(--text)}:is(#housePane .themeChoice :is(.wxLayoutBtn[aria-pressed=true],.themeBtn.active),.tfBoardMenu .tfHeightTabs button[aria-checked=true],.wb .wbSegments button[aria-pressed=true]){background:var(--bright);color:var(--on-bright)}.tfChips{display:flex;flex-wrap:wrap;gap:8px}.tfChips button{height:40px;min-height:0;padding:0 14px;border:0;border-radius:16px;background:var(--tile);color:var(--text);font:600 14px/20px var(--font-tile);cursor:pointer;box-shadow:var(--hc-hair-all)}.tfChips button[aria-pressed=true]{background:var(--bright);color:var(--on-bright)}.tfCard .tfPlug .tfIcon{border:0;padding:0;cursor:pointer}.tfCardGraph{height:120px;padding:0 var(--inset)}.tfCardGraph .tfGraph{height:100%}.tfAction.on[data-tone=alarm] .tfIcon{background:#e53935;color:#fff}.tfName{flex:1;display:block;min-width:0;min-height:0;padding:0;border:0;border-radius:0;background:none;color:inherit;font:inherit;text-align:left;cursor:pointer}.tfName>span{display:block}.tfTitleBtn{min-height:0;padding:0;border:0;border-radius:0;background:none;color:inherit;text-align:left;cursor:pointer}.tfAreas{grid-column:1/-1;min-width:0}.tfBlocks{position:relative;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:4px;height:46px;padding:4px;border-radius:16px;background:var(--tile);box-shadow:var(--hc-hair-all);cursor:pointer;touch-action:none;-webkit-user-select:none;user-select:none;container:blocks/inline-size}.tfBlocks>span{position:relative;display:grid;place-items:center;overflow:hidden;border-radius:4px;transition:background .12s}.tfBlocks>span:first-child{border-radius:12px 4px 4px 12px}.tfBlocks>span:nth-child(4){border-radius:4px 12px 12px 4px}.tfBlocks:not(.fine)>span:hover{background:color-mix(in srgb,var(--text) 7%,transparent)}.tfBlocks i{position:absolute;inset:0 auto 0 0;border-radius:inherit;background:var(--primary)}.tfBlocks b{position:relative;color:var(--text);font:600 14px/1 var(--font-tile);transition:opacity .15s}.tfBlocks b small{font:inherit}@container blocks (width < 164px){.tfBlocks b small{display:none}}.tfBlocks b.lit{color:#fff}.tfBlocks.fine b{opacity:0}.tfTip{position:absolute;bottom:calc(100% + 8px);z-index:2;transform:translate(-50%);padding:3px 8px;border-radius:7px;background:var(--text);color:var(--card);font:700 12px/16px var(--font-tile);white-space:nowrap;pointer-events:none;opacity:0;transition:opacity .12s}.tfBlocks.fine .tfTip{opacity:1}.tfTilt{position:relative;display:flex;align-items:center;justify-content:space-between;height:46px;border-radius:16px;background:var(--tile);box-shadow:var(--hc-hair-all);cursor:pointer;touch-action:pan-y;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}.tfTilt i{position:absolute;top:4px;bottom:4px;left:4px;border-radius:12px;background:var(--primary)}.tfTilt span{position:relative;padding:0 16px;color:var(--text);font:600 14px/1 var(--font-tile)}.tfTilt span.lit{color:#fff}:is(.tfBlocks,.tfTilt):focus-visible{outline:2px solid var(--primary);outline-offset:2px}.tfCoverBtns svg{fill:none}.tfCoverArt{align-self:center;width:min(294px,100%,max(150px,100vh - 520px));aspect-ratio:1;border-radius:24px;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent}.tfCoverArt.x{cursor:ew-resize}.tfCoverArt.y{cursor:ns-resize}.tfCoverArt:focus-visible{outline:none;box-shadow:0 0 0 3px var(--primary)}.tfCoverArt svg{display:block;width:100%;height:100%}.tfSide{grid-column:1/-1;align-self:start;min-width:0}.tfSideLabel{display:flex;align-items:baseline;justify-content:space-between;gap:16px;margin-right:22.4px}#homeView .tfSide.tfSums .card .activityRows{grid-template-columns:repeat(auto-fill,minmax(min(150px,calc(50% - 10px)),1fr))}#homeView .tfSide.tfFavs .card .activityRows{grid-template-columns:repeat(auto-fill,minmax(min(240px,calc(50% - 10px)),1fr))}#homeView .tfSum .tfIcon{background:var(--sum,var(--hc-icon));color:var(--sum-ink,var(--hc-icon-ink))}#app.house .tfSum{--sum-ink:var(--sum-d,var(--hc-icon-ink))}#app.house.light .tfSum{--sum-ink:var(--sum-l,var(--hc-icon-ink))}#app.house .tfSum[data-summary=climate]{--g0:var(--g0-d);--g1:var(--g1-d);--g2:var(--g2-d)}#app.house.light .tfSum[data-summary=climate]{--g0:var(--g0-l);--g1:var(--g1-l);--g2:var(--g2-l)}#app.house .tfSum[data-summary=climate] .tfIcon svg :is(path,circle,rect):not(mask *){fill:url(#hcClimateGrad)}.tfGradDefs{position:absolute;width:0;height:0;overflow:hidden;pointer-events:none}.tfSide :is(.activityRowName,.activityRowMeta){white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tfSide .activityRow>div{min-width:0}:is(.tfCard,.tfMoreList,.tfMoreActions) .tfPlug.on[data-light] .tfIcon{background:var(--light-soft);color:var(--light-ink)}:is(.tfCard,.tfMoreList,.tfMoreActions) .tfPlug.on[data-tone=alarm] .tfIcon{background:#e53935;color:#fff}.tfMoreList{display:flex;flex-direction:column;gap:14px}.tfMoreGroupName{margin:0 0 4px 10px;color:var(--muted);font:500 13px/18px var(--font)}.tfMoreTiles{display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}.tfMoreTiles.single{grid-template-columns:1fr}.tfMoreList .activityRow{display:grid;grid-template-columns:var(--chip-size) minmax(0,1fr);align-items:center;gap:12px;min-height:var(--tile-min);padding:var(--inset);border-radius:var(--r-tile);transition:background .15s ease}.tfMoreList .activityRow:hover{background:var(--tile)}.tfMoreList .activityRow .tfIcon{background:var(--hc-icon);color:var(--hc-icon-ink)}.tfMoreList .tfPlug .tfIcon{border:0;padding:0;cursor:pointer}.tfMoreList .tfPick{grid-template-columns:var(--chip-size) minmax(0,1fr) auto}.tfMoreList :is(.activityRowName,.activityRowMeta){white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tfStar{display:grid;place-items:center;width:34px;height:34px;min-height:0;padding:0;border:0;background:none;color:var(--muted);cursor:pointer}.tfStar[aria-pressed=true]{color:#fa0}.tfStar svg{width:24px;height:24px}.tfMoreHead .activityTitle{flex:1;min-width:0}.tfMoreBackdrop{position:fixed;top:0;right:0;bottom:0;left:0;z-index:180;display:grid;place-items:center;padding:16px;background:#00000073}.tfMoreBackdrop,.tfMore,.tfMoreSideInner,.tfMoreSideBody{overscroll-behavior:contain}.tfMoreBackdrop[hidden]{display:none}.tfMoreBackdrop.tfMoreUnder{z-index:179;pointer-events:none}.tfMore{flex:none;width:440px;max-width:100%;min-height:0;overflow:auto;display:flex;flex-direction:column;gap:14px;padding:20px;border-radius:var(--r-card);background:var(--card);box-shadow:var(--hc-hair-all)}.tfMoreHead{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:34px}.tfMoreState{font:500 28px/1.15 var(--font-tile);letter-spacing:-.01em}.tfMoreSub{margin-top:3px;color:var(--muted);font:500 13px/18px var(--font)}.tfMoreState.live{color:var(--primary)}.tfMoreRows{display:flex;flex-direction:column}.tfMoreRow{display:flex;justify-content:space-between;gap:16px;padding:10px 0;box-shadow:inset 0 -.4px 0 var(--line);font:400 14px/20px var(--font)}.tfMoreRow span:first-child{color:var(--muted)}.tfMoreNote{color:var(--muted);font:400 12px/16px var(--font)}@media (max-width:1199px) and (min-width:901px){.tfCard{grid-column:span 6}.tfBlock{grid-column:span 12}}@media (max-width:900px){.tfCard,.tfBlock{grid-column:auto}}.tfMoreTileHead .tfName{display:grid;flex:1;min-width:0;cursor:default}.tfMoreTileHead :is(.activityRowName,.activityRowMeta){white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tfMoreTileHead .tfIcon{border:0;padding:0;background:var(--hc-icon);color:var(--hc-icon-ink);cursor:pointer}.tfMoreTileHead div.tfIcon{cursor:default}.tfMoreTileHead.on[data-light] .tfIcon{background:var(--light-soft);color:var(--light-ink)}.tfMoreTileHead.on[data-tone=alarm] .tfIcon{background:#e53935;color:#fff}.tfMorePages{display:grid;grid-auto-flow:column;grid-auto-columns:100%;align-items:start;gap:20px;flex:none;overflow-x:auto;overflow-y:hidden;overscroll-behavior-x:contain;scroll-snap-type:x mandatory;scrollbar-width:none;transition:height .25s cubic-bezier(.2,.7,.3,1)}@media (prefers-reduced-motion:reduce){.tfMorePages{transition:none}}.tfMorePages::-webkit-scrollbar{display:none}.tfMorePage{display:flex;flex-direction:column;gap:14px;min-width:0;scroll-snap-align:start;scroll-snap-stop:always}.tfMoreSpace{flex:none;display:flex;flex-direction:column;justify-content:space-between;gap:12px;height:224px;padding:18px;border-radius:16px;background:var(--tile);overflow:hidden}.tfMoreSpace.tfMoreFill{justify-content:center;align-items:center;height:auto;padding:0;background:none;border-radius:0}.tfMoreSpace.tfMoreFill>.tfCoverArt{width:100%;height:auto;max-width:none;align-self:center}.tfMoreSpace.tfMoreFill>.tfDacPad{width:100%;height:100%}.tfMoreBig{display:flex;align-items:baseline;min-width:0;font:500 64px/1 var(--font-tile);letter-spacing:-.03em;white-space:nowrap}.tfMoreBig.live{color:var(--primary)}.tfMoreNum{overflow:hidden;text-overflow:ellipsis}.tfMoreUnit{margin-inline-start:6px;font-size:24px;letter-spacing:0}.tfMoreFacts{display:flex;flex:1;flex-direction:column;justify-content:space-evenly;min-height:0}.tfMoreFact{display:flex;justify-content:space-between;gap:16px;font:400 14px/20px var(--font)}.tfMoreFact span:first-child{color:var(--muted)}.tfMoreFact span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tfMoreGraph{display:flex;flex:none;flex-direction:column;gap:6px}.tfMoreGraph .tfMoreGroupName{margin:0}.tfMoreGraph .tfGraph.tfDay{width:100%}.tfMoreDots{display:flex;flex:none;justify-content:center;gap:4px;margin-top:-4px}.tfMoreDots button{display:grid;place-items:center;width:24px;height:24px;min-height:0;padding:0;border:0;background:none;cursor:pointer}.tfMoreDots button:before{content:"";width:8px;height:8px;border-radius:50%;background:var(--muted);opacity:.45;transition:opacity .15s ease,background .15s ease}.tfMoreDots button[aria-selected=true]:before{background:var(--text);opacity:1}.tfMoreDots.tfMorePageIcons{gap:3px;align-self:center;margin-top:0;padding:3px;border-radius:19px;background:var(--tile)}.tfMoreDots.tfMorePageIcons button{width:48px;height:32px;border-radius:16px;color:var(--muted);transition:background .15s ease,color .15s ease}.tfMoreDots.tfMorePageIcons button:before{display:none}.tfMoreDots.tfMorePageIcons button svg{width:20px;height:20px;fill:currentColor}.tfMoreDots.tfMorePageIcons button[aria-selected=true]{background:var(--text);color:var(--card)}.tfMoreDots.tfMorePageIcons button:not([aria-selected=true]):hover{color:var(--text)}#homeView .grid>.tfDashTiles>.tfAction.tfHeadOnly,#homeView .grid .tfAction.tfHeadOnly{align-self:start}.tfMoreLink{margin-top:auto}.tfMoreLink svg{transform:none!important}.tfMorePage .tfMoreRows{flex:none}#app.showDensity #homeView :is(.card,.tfAction){position:relative;outline:1px dashed color-mix(in srgb,var(--primary) 70%,transparent);outline-offset:-1px}#app.showDensity #homeView :is(.card,.tfAction):after{content:attr(data-h);position:absolute;top:6px;right:12px;z-index:5;padding:2px 8px;border-radius:99px;background:var(--primary);color:#fff;font:600 11px/16px var(--font);pointer-events:none}.densityBadge{position:fixed;left:50%;bottom:calc(16px + env(safe-area-inset-bottom,0px));z-index:80;transform:translate(-50%);display:flex;align-items:center;gap:10px;padding:8px 16px;border-radius:99px;background:var(--bright);color:var(--on-bright);font:600 13px/18px var(--font);box-shadow:0 6px 20px #00000040;pointer-events:none;white-space:nowrap}.densityBadge[hidden]{display:none}.densityBadge b{font-variant-numeric:tabular-nums}.densityBadge small{font-weight:400;opacity:.75}#homeView .card.tfCard{container-type:inline-size}#homeView .card.tfCard .activityRows{grid-template-columns:repeat(2,minmax(0,1fr));gap:0}@container (max-width:279px){#homeView .card .activityRows{grid-template-columns:1fr}}.tfMorePair{position:relative;display:flex;align-items:stretch;max-width:100%;max-height:calc(100vh - 32px);max-height:calc(100dvh - 32px)}#app[data-more=sheet] .tfMoreBackdrop{place-items:end center;padding:0}#app[data-more=sheet] .tfMorePair{max-height:85vh;animation:tfSheetIn .28s cubic-bezier(.2,.7,.3,1)}#app[data-more=sheet] .tfMorePair.still{animation:none}#app[data-more=sheet] .tfMore{width:min(640px,100vw)}#app[data-more=sheet] :is(.tfMore,.tfMoreSideInner){border-radius:var(--r-card) var(--r-card) 0 0}@keyframes tfSheetIn{0%{transform:translateY(100%)}}.tfDetailsBtn{display:flex;flex:none;align-items:center;justify-content:space-between;gap:12px;width:100%;height:46px;min-height:0;padding:0 12px 0 16px;border:0;border-radius:16px;background:var(--tile);color:var(--text);font:600 14px/20px var(--font-tile);cursor:pointer}.tfDetailsBtn svg{width:20px;height:20px;transition:transform .2s ease}.tfDetailsBtn[aria-expanded=true] svg{transform:rotate(180deg)}.tfMoreSide{position:absolute;top:0;bottom:0;left:100%;width:0;overflow:hidden;visibility:hidden;transition:width .28s cubic-bezier(.2,.7,.3,1),visibility 0s linear .28s}.tfMorePair.details .tfMoreSide{width:312px;visibility:visible;transition:width .28s cubic-bezier(.2,.7,.3,1)}.tfMoreSideInner{box-sizing:border-box;display:flex;flex-direction:column;gap:14px;width:300px;height:100%;margin-left:12px;padding:20px;overflow:auto;border-radius:var(--r-card);background:var(--card);box-shadow:var(--hc-hair-all)}.tfMoreSideInner .tfMoreHead{justify-content:flex-start}.tfMorePair.over .tfMoreSide{position:absolute;top:0;right:0;bottom:0;left:0;z-index:1;width:auto;transform:translate(24px);opacity:0;transition:transform .25s cubic-bezier(.2,.7,.3,1),opacity .2s ease,visibility 0s linear .25s}.tfMorePair.over.details .tfMoreSide{width:auto;transform:none;opacity:1;transition:transform .25s cubic-bezier(.2,.7,.3,1),opacity .2s ease}.tfMorePair.over .tfMoreSideInner{width:100%;margin:0}@media (max-width:620px){.tfMoreSideInner{border-radius:var(--r-card) var(--r-card) 0 0}}@media (prefers-reduced-motion:reduce){.tfMorePair,.tfMoreSide{animation:none!important;transition:none!important}}.tfAreaPanel .icon{width:22px;height:22px}#app .hcAreaPanel.tfAreaPanel{padding:0}#app .hcAreaPanel.tfAreaPanel.active{border-radius:28px}.tfAreaPanel .panelExpanded>.tfRoomTile{height:100%;box-sizing:border-box;background:none;box-shadow:none}#app.tfBoard .tfAreaPanel .tfRoomTile[data-rows="1"]{padding:10px}#app.tfBoard .tfAreas[data-rows="1"] .hcAreaPanel.tfAreaPanel.active{border-radius:24px}.tfAreaIcon{flex:none;border:0;padding:0;background:var(--hc-icon);color:var(--hc-icon-ink);--mdc-icon-size:22px}button.tfAreaIcon{cursor:pointer}.tfAreaGlyph{display:grid;place-items:center}.tfAreaHead{grid-column:1/-1;margin-bottom:0}#app.tfAreaOpen:not(.tfWeatherOpen) #homeView .grid>.tfBento{display:none}#app.tfWeatherOpen #homeView .grid>.tfBento .wbBento{margin:0;padding:0;justify-content:flex-start}#app.tfWeatherOpen .tfBento.tfPegs .wbBento{display:grid;grid-template-columns:repeat(var(--peg-n),var(--peg-w));grid-auto-rows:60px;grid-auto-flow:row dense;align-items:stretch;gap:16px;max-width:none}#app.tfWeatherOpen .tfBento.tfPegs .wbItem{width:auto;min-height:0;align-self:stretch;display:flex;flex-direction:column}#app.tfWeatherOpen .tfBento.tfPegs .wbItem>*{flex:1;min-height:0}#app.tfWeatherOpen .tfBento.tfPegs .wbItem[data-size=wide]{grid-column:span 2;grid-row:span 5}#app.tfWeatherOpen .tfBento.tfPegs .wbItem[data-size=double]{grid-column:span 2;grid-row:span 4}#app.tfWeatherOpen .tfBento.tfPegs .wbItem[data-size=tile]{grid-column:span 1;grid-row:span 4}#app.tfWeatherOpen .tfBento.tfPegs .wbCard.wbSquare{aspect-ratio:auto}#app.tfWeatherOpen .tfBento.tfPegs .wbWeather .wbNow{margin-bottom:auto}#app.tfWeatherOpen .tfBento.tfPegs :is(.wbStripScroll,.wbBars .wbDayBars,.wbBars.wbTabbed .wbDayBars){min-height:0}#app.tfBoard .tfAreas[data-rows="5"] .tfACMain{position:absolute;left:10px;right:10px;bottom:170.3px;max-width:none;text-align:center}#app.tfBoard .tfAreas[data-rows="4"] .tfACMain{position:absolute;left:10px;right:10px;bottom:164.1px;max-width:none;text-align:center}.tfACollapsed{flex-direction:column;justify-content:space-between;padding:18px 0 10px;container-type:inline-size}.tfACTop{display:flex;flex-direction:column;align-items:center;gap:6px;max-width:calc(100% - 20px)}.tfACMain{max-width:calc(100% - 20px);font:200 32px/1.2 var(--font-tile);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tfACName{max-width:100%;font:600 16px/17.5px var(--font);letter-spacing:-.1px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tfACTiles{display:grid;grid-template-columns:repeat(2,60px);min-height:60px}.tfACTiles:has(>:nth-child(3)){margin-top:-60px}.tfACTile{display:grid;place-items:center;width:60px;height:60px}.tfACTile .tfIcon{background:var(--hc-icon);color:var(--hc-icon-ink)}.tfACTile .tfIcon[data-light]{background:var(--light-soft);color:var(--light-ink)}.tfACTile .tfIcon.alert{background:#e53935;color:#fff}@container (max-width:119px){.tfACTiles{grid-template-columns:60px}.tfACTile:nth-child(n+3){display:none}.tfACTiles:has(>:nth-child(2)){margin-top:-60px}}.tfMore.wide{width:min(1040px,100vw - 32px);padding:40px;gap:28px;background:var(--bg)}#app[data-more=sheet] .tfMore.wide{width:min(1040px,100vw)}.tfMorePair.over .tfMore.wide+.tfMoreSide .tfMoreSideInner{gap:28px;padding:40px;background:var(--bg)}#app :is(.tfMore.wide>.tfMoreHead,.tfMorePair.over .tfMore.wide+.tfMoreSide .tfMoreHead){margin:-20px -20px 0 0}#app :is(.tfMore.wide>.tfMoreHead,.tfMorePair.over .tfMore.wide+.tfMoreSide .tfMoreHead) .activityTitle{font-size:24px}@media (max-width:620px){#app :is(.tfMore.wide>.tfMoreHead,.tfMorePair.over .tfMore.wide+.tfMoreSide .tfMoreHead){margin:0}}@media (min-width:621px){#app:not([data-more=sheet]) .tfMoreBackdrop.wide{place-items:start center}}.tfMoreNowRow{display:flex;align-items:center;justify-content:space-between;gap:16px}.tfMore.wide .tfMoreGroup{display:flex;flex-direction:column;gap:14px}.tfMore.wide .tfMoreGroupName{margin:0;color:var(--text);font:400 18px/1.2 var(--font);letter-spacing:-.01em}.tfMoreActions{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(260px,100%),1fr));gap:20px}.tfMoreActions .tfAction{grid-column:auto}.tfMoreBackdrop{grid-template-columns:minmax(0,1fr)}.tfMoreActions .tfAction{min-width:0}.tfMoreActions>.activityRow{align-self:start;display:grid;grid-auto-flow:column;grid-template-columns:auto minmax(0,1fr);align-items:center;align-content:start;gap:12px;min-width:0;padding:18px;border-radius:28px;background:var(--card);box-shadow:var(--hc-hair)}.tfMoreActions>.activityRow .tfIcon{background:var(--hc-icon);color:var(--hc-icon-ink)}.tfMoreActions>.tfPlug .tfIcon{border:0;padding:0;cursor:pointer}.tfMoreActions>.activityRow :is(.activityRowName,.activityRowMeta){display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tfMoreActions>.activityRow.alert .activityRowMeta{color:var(--danger)}@media (max-width:620px){.tfMore.wide,.tfMorePair.over .tfMore.wide+.tfMoreSide .tfMoreSideInner{width:100%;padding:20px 16px;gap:20px}}#app.tfDash #homeView{max-width:none;container:tfdash/inline-size}#app.tfDash #homeView .grid{display:flex;flex-wrap:wrap;align-items:flex-start;align-content:flex-start}#app.tfDash .tfDashTitle{order:1!important;flex:0 0 100%;margin:0}#app.tfDash .tfDashBarRow{order:2!important;flex:0 0 100%;display:flex;min-width:0}#app.tfDash .tfDash-wx{order:var(--o,3)!important}#app.tfDash .tfAreas{order:var(--o,4)!important}#app.tfDash .tfDash-favs{order:var(--o,5)!important}#app.tfDash .tfDash-act{order:var(--o,6)!important}#app.tfDash .tfDash-energy{order:var(--o,7)!important}#app.tfDash .tfDash-avg{order:var(--o,8)!important}#app.tfDash :is(.tfDash-aq,.tfDash-pollen,.tfDash-radar,.tfDash-hourly,.tfDash-sun,.tfDash-moon,.tfDash-uv,.tfDash-humidity,.tfDash-pressure,.tfDash-wind,.tfDash-visibility){order:var(--o,8)!important}#app.tfDash .tfDashTiles>*{order:var(--o,9)}#app.tfDash :is(.tfDash-wx,.tfDash-favs,.tfDash-act,.tfDash-energy,.tfDash-avg){flex:1 1 460px;max-width:520px;min-width:0}@container tfdash (width < 640px){#app.tfDash :is(.tfDash-wx,.tfDash-favs,.tfDash-act,.tfDash-energy,.tfDash-avg){flex-basis:100%;max-width:none}}#app .tfNotAdded{display:none!important}#app.tfDash .tfAreas{flex:none;width:min(var(--areas-w,1131px),100%)}@media (min-width:901px){#app.tfDash .tfAreaGallery{overflow-x:auto;scrollbar-width:none}#app.tfDash .tfAreaGallery::-webkit-scrollbar{display:none}#app.tfDash .tfAreaPanel.active{flex:0 0 var(--area-open,409px)}#app.tfDash .tfAreaPanel:not(.active){flex:1 0 128px}}.tfAreaPhone{display:none}@media (max-width:620px){#app .tfAreas .tfAreaGallery{display:none}#app .tfAreas .tfAreaPhone{display:flex;flex-direction:column;gap:14px}.tfAreaStage{position:relative;flex:none;aspect-ratio:1325/982;min-height:0;overflow:clip;touch-action:pan-y}.tfAreaStage>.tfRoomTile{height:100%;box-sizing:border-box;overflow:hidden}.tfAreaPicks{display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:8px;padding:0 16px}#app .tfAreaPick{width:100%;height:auto;aspect-ratio:1;border:0;padding:0;border-radius:40%;background:var(--hc-icon);color:var(--hc-icon-ink);cursor:pointer}#app .tfAreaPick.on[data-light]{background:var(--light-soft);color:var(--light-ink)}.tfAreaStage>.tfAreaGoing{position:absolute;top:0;right:0;bottom:0;left:0;pointer-events:none;animation:tfAreaOut .32s cubic-bezier(.2,.7,.3,1) forwards}.tfAreaStage>.tfAreaLand{animation:tfAreaIn .32s cubic-bezier(.2,.7,.3,1) backwards}}@keyframes tfAreaOut{to{translate:calc(var(--dir,1) * (-100% - 16px)) 0}}@keyframes tfAreaIn{0%{translate:calc(var(--dir,1) * (100% + 16px)) 0}}@media (prefers-reduced-motion:reduce){.tfAreaStage>*{animation:none!important}}#app.tfDash .tfDash-bar{flex:none;max-width:100%}#app.tfDash #homeView .card.tfDash-bar{container-type:normal}#homeView .card.tfDash-bar .activityRows{display:grid;grid-template-columns:repeat(var(--bar-cols,6),auto)}#homeView .card.tfDash-bar .activityRow{min-width:200px}#app.tfDash .tfDash-bar :is(.activityRowName,.activityRowMeta){overflow:visible;text-overflow:clip}@container tfdash (width < 640px){#app.tfDash .tfDash-bar{width:100%}#homeView .card.tfDash-bar .activityRows{display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}#homeView .card.tfDash-bar .activityRow{min-width:0}#app.tfDash .tfDash-bar :is(.activityRowName,.activityRowMeta){overflow:hidden;text-overflow:ellipsis}#app.tfDash .tfDashTitle{padding:0 16px;box-sizing:border-box}}#app.tfDash .tfDashCard:not(.tfDash-bar){container-type:inline-size}#homeView .card.tfDash-act .activityRows{grid-template-columns:minmax(0,1fr)}#homeView .card.tfDash-act>.activityRows{flex:none;margin-top:auto;max-height:300px;overflow-y:auto;overscroll-behavior:contain;scroll-snap-type:y mandatory;scroll-behavior:smooth;scrollbar-width:thin;scrollbar-color:color-mix(in srgb,var(--text) 25%,transparent) transparent}#homeView .card.tfDash-act>.activityRows>.activityRow{scroll-snap-align:start}#homeView .card.tfDash-energy .activityRows{grid-template-columns:repeat(2,minmax(0,1fr))}.tfDashCard :is(.activityRowName,.activityRowMeta){white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tfDashCard .activityRow>*{min-width:0}.tfDashNone{margin:0;padding:var(--inset) 18px;color:var(--muted)}.tfDashBento{display:flex;flex-direction:column;min-width:0}#app:not(.tfDash) .tfDashBento{display:none}.tfDashBento:not(:has(.wbItem:not([hidden]))){display:none}.tfDashBento .wb{flex:1;display:flex;flex-direction:column;min-width:0}.tfDashBento .wbBento{flex:1;max-width:none;margin:0;padding:0;display:flex;align-items:stretch}#app .tfDashBento .wbItem{width:100%;align-self:stretch;display:flex;flex-direction:column}#app.house .tfDashBento .wbItem[data-size]{width:100%}#app .tfDashBento .wbItem>.wbCard{flex:1;min-height:0}.tfDash-wx .wbCondition{display:none}#app.tfDash .tfDashTiles{display:contents}.tfDashTiles>:is(.tfAction,.tfDac){flex:none;align-self:stretch;width:calc((100% - var(--grid-gap,8px)) / 2);min-width:0;grid-column:auto}#app.tfBoard #homeView .grid{display:block;position:relative}#app.tfBoard .tfBoardItem{position:absolute;z-index:1;margin:0;max-width:none;min-height:0;box-sizing:border-box}#app.tfEditing.tfBoardReady .tfBoardItem{transition:left .25s cubic-bezier(.2,.7,.3,1),top .25s cubic-bezier(.2,.7,.3,1),height .25s cubic-bezier(.2,.7,.3,1)}#app.tfBoard .tfBoardHidden{display:none!important}#app.tfBoard .tfDashBento .wbWeather .wbNow{margin-bottom:auto}#app.tfBoard .tfDashBento .wbCard.wbSquare{aspect-ratio:auto}#app.tfBoard .tfAreas .hcAreaGallery,#app.tfBoard .tfAreas .hcAreaPanel{height:100%;min-height:0}.tfBoardCells{position:absolute;top:0;left:0;z-index:0;pointer-events:none;color:var(--text)}.tfBoardCells svg{display:block;overflow:visible}.tfBoardCells pattern circle{fill:currentColor;fill-opacity:.16}.tfBoardCells .tfGridCross{fill:none;stroke:currentColor;stroke-opacity:.45;stroke-width:1.5;stroke-linecap:round}#app.tfEditing .tfBoardItem:not(.tfDashTitle,.tfDashBarRow,.tfDashBento){outline:1.5px solid var(--primary);outline-offset:-1.5px;border-radius:var(--r-card)}#app.tfEditing .tfBoardItem:is(.tfAction,.tfDac){border-radius:28px}#app.tfEditing .tfAreas{border-radius:24px}#app.tfEditing .tfDashBento .wbCard{outline:1.5px solid var(--primary);outline-offset:-1.5px}#app.tfEditing .tfBoardItem:not(.tfDashTitle,.tfDashBarRow){cursor:grab;overflow:visible;-webkit-user-select:none;user-select:none;touch-action:none}.tfEditChips{position:absolute;inset:-8px -8px auto -8px;z-index:5;height:40px;display:flex;justify-content:flex-end;pointer-events:none}.tfEditGrip{position:absolute;top:-10px;left:50%;display:grid;place-items:center;width:80px;height:40px;border-radius:var(--r-inner);background:var(--text);color:var(--card);transform:translate(-50%);pointer-events:auto;cursor:grab}.tfEditGrip svg{width:24px;height:24px;fill:currentColor}.tfEditChip{display:grid;place-items:center;width:28px;height:28px;min-height:0;padding:0;border:0;border-radius:50%;background:var(--text);color:var(--card);pointer-events:auto;cursor:pointer}.tfEditChip svg{width:18px;height:18px;fill:currentColor}.tfEditChip:focus-visible{outline:2px solid var(--primary);outline-offset:2px}#app.tfEditing .tfBoardItem.tfDragging{z-index:20;transition:none!important;scale:1.02;cursor:grabbing;filter:drop-shadow(0 10px 30px rgba(0,0,0,.35))}.tfBoardLand{position:absolute;z-index:1;box-sizing:border-box;border:1.5px dashed var(--primary);border-radius:28px;background:color-mix(in srgb,var(--primary) 8%,transparent);pointer-events:none;transition:left .2s,top .2s,width .2s,height .2s}.tfBoardMenu{position:absolute;z-index:30;display:grid;gap:2px;min-width:200px;padding:6px;border-radius:var(--r-tile);background:var(--card);box-shadow:var(--hc-hair-all),0 10px 30px #00000059}.tfBoardMenu button{display:flex;align-items:center;min-height:40px;padding:0 12px;border:0;border-radius:var(--r-inner);background:transparent;color:var(--text);font:500 14px/20px var(--font);text-align:start;cursor:pointer}.tfBoardMenu button:hover:not(:disabled),.tfBoardMenu button:focus-visible{background:var(--tile);outline:none}.tfBoardMenu button:disabled{opacity:.4;cursor:default}.tfHeight{display:grid;gap:6px;padding:6px 6px 8px}.tfHeightLabel{padding:0 6px;color:var(--muted);font:500 12px/16px var(--font)}.tfHeightTabs{display:grid;grid-template-columns:repeat(5,1fr)}.tfBoardMenu .tfHeightTabs button{justify-content:center}.tfBoardMenu .tfHeightTabs button:disabled{opacity:.35}.tfWidth{padding-top:0}.tfWidth .tfHeightTabs{grid-template-columns:repeat(3,auto)}.tfSourceList{display:grid;gap:2px}.tfBoardMenu .tfSourceList button[aria-checked=true]{background:var(--bright);color:var(--on-bright)}.tfBoardMenu .tfSourceList button[aria-checked=true]:hover{background:var(--bright)}.tfBoardMenu .tfWidth .tfHeightTabs button{white-space:nowrap}#app.tfBoard .tfBoardItem:is(.tfDash-favs,.tfDash-act)>.activityRows{grid-auto-rows:60px;row-gap:var(--fill-gap,0px);margin-top:0}#app.tfBoard .tfBoardItem:is(.tfDash-favs,.tfDash-act)>.activityRows>.activityRow{min-height:0;height:60px;box-sizing:border-box}#app.tfBoard .tfBoardItem.tfDashCard[data-rows="1"]{padding:0;gap:0}#app.tfBoard .tfBoardItem.tfDashCard[data-rows="1"]>.activityHeader,#app.tfBoard .tfBoardItem.tfDashCard[data-rows="1"]>.tfDashGraph{display:none}#app.tfBoard .tfBoardItem.tfDashCard[data-rows="1"]>.activityRows{margin:0;flex:1}#app.tfBoard .tfBoardItem.tfAction[data-rows="1"]{padding:10px;border-radius:24px}.tfRoomTile{cursor:pointer}.tfRoomTile .tfRoomIcon{border:0;padding:0;background:var(--hc-icon);color:var(--hc-icon-ink)}.tfRoomTile button.tfRoomIcon{cursor:pointer}#app .tfRoomTile .tfIcon.tfIconOpen{border:0;padding:0;background-color:transparent!important;color:var(--hc-icon-ink);cursor:pointer}.tfRoomInline,.tfRoomSub{display:none}.tfRoomReading{display:flex;flex-direction:column;align-items:flex-start;align-self:flex-start;gap:4px;min-width:0;max-width:100%;padding:0;border:0;border-radius:8px;background:none;color:inherit;font:inherit;text-align:start;cursor:pointer}.tfRoomBig{overflow:hidden;color:var(--text);font:500 36.8px/36.8px var(--font-tile);letter-spacing:-.74px;white-space:nowrap;text-overflow:ellipsis}#app.tfBoard .tfRoomTile[data-rows="4"] .tfRoomBig{font-size:41.6px;line-height:41.6px;letter-spacing:-1.54px}#app.tfBoard .tfRoomTile[data-rows="5"] .tfRoomBig{font-size:51.2px;line-height:51.2px;letter-spacing:-1.54px}.tfRoomTile:not([data-rows="1"]) :is(.tfRoomDevices,.tfRoomHeads){margin-top:auto}.tfRoomTile>.tfActionHead{margin-bottom:0}.tfRoomSub{overflow:hidden;color:var(--muted);font:400 16px/19px var(--font);white-space:nowrap;text-overflow:ellipsis}.tfRoomDevices{display:flex;gap:12px}.tfRoomDevices .tfIcon{border:0;padding:0;background:var(--hc-icon);color:var(--hc-icon-ink);cursor:pointer}.tfRoomDevices .tfIcon.on[data-light]{background:var(--light-soft);color:var(--light-ink)}#app.tfBoard .tfRoomTile[data-rows="1"] .tfRoomInline{display:inline}#app.tfBoard .tfRoomTile[data-rows="1"] :is(.tfRoomReading,.tfRoomDevices),#app.tfBoard .tfRoomTile[data-rows="2"] .tfRoomDevices{display:none}#app.tfBoard .tfRoomTile:is([data-rows="4"],[data-rows="5"]) .tfActionHead .activityRowMeta{display:none}#app.tfBoard .tfRoomTile:is([data-rows="4"],[data-rows="5"]) .tfRoomSub{display:block}#app.tfBoard .tfRoomTile[data-cols="1"]:is([data-rows="3"],[data-rows="4"],[data-rows="5"]) .tfRoomDevices{display:flex;flex-wrap:wrap}.tfRoomHeads{display:none;gap:0;margin:auto -10px -10px}.tfRoomDev{position:relative;isolation:isolate;display:flex;align-items:center;gap:12px;min-width:0;height:60px;padding:10px;box-sizing:border-box;border-radius:20px;cursor:pointer}.tfRoomDev:before{content:"";position:absolute;z-index:-1;top:0;right:0;bottom:0;left:0;border-radius:inherit;pointer-events:none;transition:background .15s ease,box-shadow .15s ease}#app.tfBoard .tfRoomTile:not([data-cols="1"])[data-rows="2"]{gap:10px}@media (hover:hover){.tfRoomDev:hover:before{background:var(--tile);box-shadow:inset 0 0 0 .2px var(--line),inset 0 -.4px 0 var(--line)}}.tfRoomDevName{padding:0;border:0;background:none;color:inherit;font:inherit;text-align:start;cursor:pointer}.tfRoomDev .tfIcon{border:0;padding:0;background:var(--hc-icon);color:var(--hc-icon-ink);cursor:pointer}.tfRoomDev .tfIcon.on[data-light]{background:var(--light-soft);color:var(--light-ink)}.tfRoomDevName{display:flex;flex-direction:column;min-width:0}.tfRoomDevName>span{overflow:hidden;white-space:nowrap;text-overflow:ellipsis}#app.tfBoard .tfRoomTile[data-rows="1"]:not([data-cols="1"]){flex-direction:row;align-items:center;gap:12px}#app.tfBoard .tfRoomTile[data-rows="1"]:not([data-cols="1"])>.tfActionHead{flex:1;margin-bottom:0}#app.tfBoard .tfRoomTile[data-rows="1"]:not([data-cols="1"]) .tfRoomDevices{display:flex}#app.tfBoard .tfRoomTile:not([data-cols="1"]):not([data-rows="1"]) .tfRoomDevices{display:none}#app.tfBoard .tfRoomTile:not([data-cols="1"]):not([data-rows="1"]) .tfRoomHeads{display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}#app.tfBoard .tfRoomTile:not([data-cols="1"]):not([data-cols="2"]):not([data-rows="1"]) .tfRoomHeads{grid-template-columns:repeat(4,minmax(0,1fr))}#app.tfBoard .tfRoomTile[data-cols="2"][data-rows="2"] .tfRoomDev:nth-child(n+3){display:none}#app.tfBoard .tfRoomTile:not([data-cols="1"]):is([data-rows="2"],[data-cols="2"][data-rows="3"]):has(.tfRoomDevices) .tfRoomInline{display:inline}#app.tfBoard .tfRoomTile:not([data-cols="1"]):is([data-rows="2"],[data-cols="2"][data-rows="3"]):has(.tfRoomDevices) .tfRoomReading{display:none}#app.tfBoard .tfDashBento[data-rows="1"] .wbCard{padding:10px;border-radius:24px}#app.tfBoard .tfDashBento[data-rows="1"] .wbVisual{display:none}#app.tfBoard .tfDash-wx[data-rows="1"] .wbNow{margin:0}#app.tfBoard .tfDash-wx[data-rows="1"] .wbWx.wbS90{width:40px;height:40px;border-radius:12px}#app.tfBoard .tfDashBento[data-rows] :is(.wb,.wbBento,.wbItem){height:100%;min-height:0}#app.tfBoard .tfDashBento[data-rows] .wbCard{height:100%;min-height:0;box-sizing:border-box;aspect-ratio:auto}#app.tfBoard .tfDash-wx[data-rows="1"] .wbDeg{font-size:20px;letter-spacing:0;line-height:22px}#app.tfBoard .tfDash-wx[data-rows="1"] .wbPlace{font-size:13px;line-height:18px}#app.tfBoard .tfDash-wx[data-rows="1"] .wbTempBlock{gap:0}#app.tfBoard .tfDash-wx[data-rows="1"] .wbUnit{font-size:14px;line-height:22px}#app.tfBoard .tfDash-wx[data-rows="2"] .wbWx.wbS90{width:100px;height:100px;border-radius:31px}#app.tfBoard .tfDash-wx[data-rows="2"] .wbDeg{font-size:80px;line-height:80px}#app.tfBoard .tfDash-wx[data-rows="2"] .wbUnit{font-size:30px;line-height:38px}#app.tfBoard .tfDash-wx[data-rows="2"] .wbTempBlock{gap:0}#app.tfBoard .tfDash-wx[data-rows="2"]:not([data-narrow]) .wbWeather{flex-direction:row;align-items:center;gap:16px}#app.tfBoard .tfDash-wx[data-rows="2"]:not([data-narrow]) .wbNow{flex:none}#app.tfBoard .tfDash-wx[data-rows="2"]:not([data-narrow]) .wbNextHours{display:flex;flex:1 1 0}#app.tfBoard .tfDash-wx[data-rows="3"]:not([data-narrow]) .wbWeather{justify-content:center;padding-top:0;padding-bottom:0}#app.tfBoard .tfDash-wx[data-rows="3"]:not([data-narrow]) :is(.wbNow,.wbSummary){display:none}#app.tfBoard .tfDash-wx[data-rows="3"]:not([data-narrow]) .wbColumns{display:flex;flex:none;height:185px}#app.tfBoard .tfDash-wx[data-rows="3"]:not([data-narrow]) .wbAsDay{display:none}#app.tfBoard .tfDash-wx[data-rows="3"]:not([data-narrow]) .wbAsNow{display:inline}#app.tfBoard .tfDash-wx[data-narrow] .wbCard.wbWeather{gap:12px;padding:18px}#app.tfBoard .tfDash-wx[data-narrow]:not([data-rows="1"]) .wbWx.wbS90{width:64px;height:64px;border-radius:20px}#app.tfBoard .tfDash-wx[data-narrow]:not([data-rows="1"]) .wbDeg{font-size:46px;line-height:46px;letter-spacing:-.92px}#app.tfBoard .tfDash-wx[data-narrow]:not([data-rows="1"]) .wbUnit{font-size:20px;line-height:26px}#app.tfBoard .tfDash-wx[data-narrow]:not([data-rows="1"]) .wbTempBlock{gap:0}#app.tfBoard .tfDash-wx[data-narrow] .wbHalves{display:none}#app.tfBoard .tfDash-wx[data-narrow][data-rows="3"] .wbNextHours{display:flex;margin-top:auto}#app.tfBoard .tfDash-wx[data-narrow] .wbHour:nth-child(n+4){display:none}#app.tfBoard .tfDash-wx[data-narrow]:is([data-rows="4"],[data-rows="5"]) .wbColumns{display:flex;flex:none;height:auto;margin-top:auto}#app.tfBoard .tfDash-wx[data-narrow]:is([data-rows="4"],[data-rows="5"]) .wbColumn:nth-child(n+4){display:none}#app.tfBoard .tfDash-wx[data-narrow][data-rows="5"] .wbSummary{display:block}#app.tfBoard .tfDash-wx:not([data-narrow]):is([data-rows="4"],[data-rows="5"]) .wbHalves{display:none}#app.tfBoard .tfDash-wx:not([data-narrow]):is([data-rows="4"],[data-rows="5"]) .wbColumns{display:flex;margin-top:auto}#app.tfBoard .tfDash-wx:not([data-narrow])[data-rows="5"] .wbSummary{display:block}#app.tfBoard .tfDash-wx:is([data-rows="1"],[data-rows="2"],[data-rows="4"]) .wbSummary{display:none}#app.tfBoard .tfDash-wx:is([data-rows="1"],[data-rows="2"],[data-rows="3"]) :is(.wbColumns,.wbHalves){display:none}#app.tfBoard .tfDash-wx[data-rows="4"] .wbColumns{flex:1 1 0;height:auto;min-height:0;margin-top:0}#app.tfBoard .tfDash-wx:is([data-rows="4"],[data-narrow][data-rows="5"]) .wbColumn{justify-content:flex-start;gap:8px;padding:12px 0 16px}#app.tfBoard .tfDash-wx:is([data-rows="4"],[data-narrow][data-rows="5"]) .wbColumn .wbWx{width:40px;height:40px;border-radius:16px}#app.tfBoard .tfDash-wx:is([data-rows="4"],[data-narrow][data-rows="5"]) .wbTemps{gap:4px}#app.tfBoard .tfDash-wx[data-rows="4"] .wbHalves>:nth-child(n+5){display:none}#app.tfBoard .tfDash-energy[data-rows="2"] .tfDashGraph{display:none}#app.tfBoard .tfDash-energy:is([data-rows="1"],[data-rows="2"],[data-rows="3"]) .activityRows{grid-template-columns:none;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr)}#app.tfBoard .tfDash-energy[data-rows="3"] .tfDashGraph{min-height:0}#app.tfBoard .tfDashBento[data-rows="2"] .wbBaseRows{display:none}#app.tfBoard .tfDashBento[data-rows="2"] :is(.wbRadar,.wbCompareBars,.wbCompareWords,.wbCompareTemps){display:none}#app.tfBoard .tfDashBento[data-rows="3"] :is(.wbCompareWords,.wbCompareTemps){display:none}#app.tfBoard .tfAreas[data-rows="1"] .tfACTop{display:contents}#app.tfBoard .tfAreas[data-rows="1"] .tfACTiles{display:none}#app.tfBoard .tfAreas[data-rows="1"] .tfACollapsed{display:grid;grid-template-columns:40px minmax(0,1fr);column-gap:12px;align-content:center;padding:0}#app.tfBoard .tfAreas[data-rows="1"] .tfACollapsed .tfAreaIcon{grid-row:span 2}#app.tfBoard .tfAreas[data-rows="1"] :is(.tfACName,.tfACMain){margin:0;font-size:14px;line-height:18px;text-align:start;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#app.tfBoard .tfAreas[data-rows="2"] .tfACTiles{display:none}#app.tfBoard .tfAreas:is([data-rows="3"],[data-rows="4"]) .tfACTile:nth-child(n+3){display:none}#app.tfBoard .tfAreas:is([data-rows="3"],[data-rows="4"]) .tfACollapsed{justify-content:flex-start;gap:10px}#app.tfBoard .tfAreas:is([data-rows="3"],[data-rows="4"]) .tfACTiles{margin-top:auto}.tfEditTray{position:fixed;top:calc(var(--header-height,0px) + env(safe-area-inset-top,0px));right:0;bottom:0;z-index:160;display:flex;width:608px;max-width:calc(100vw - 56px);transform:translate(100%);transition:transform .25s cubic-bezier(.2,.7,.3,1);pointer-events:none}.tfEditTray.open{transform:none}.tfEditTray.open.tucked{transform:translate(100%)}.tfEditTray.open :is(.tfTrayInner,.tfTrayTuck){pointer-events:auto}.tfTrayTuck{position:absolute;top:20px;left:-52px;display:grid;place-items:center;width:var(--chip-size);height:var(--chip-size);min-height:0;padding:0;border:0;border-radius:var(--r-inner);background:var(--card);color:var(--text);box-shadow:var(--hc-hair-all);cursor:pointer;--mdc-icon-size:22px}.tfTrayTuck svg{width:22px;height:22px}.tfEditTray:not(.open) .tfTrayTuck{visibility:hidden}.tfTrayInner{flex:1;min-width:0;display:flex;flex-direction:column;gap:20px;overflow:auto;overscroll-behavior:contain;padding:20px;border-radius:var(--r-card) 0 0 var(--r-card);background:var(--card);box-shadow:var(--hc-hair-all),0 0 40px #0000004d}.tfTrayHead{display:flex;align-items:center;justify-content:space-between;gap:12px}.tfTraySection{display:flex;flex-direction:column;gap:8px}.tfTraySection .sectionLabel{margin:0}.tfTrayNote{margin:0;color:var(--muted);font:400 14px/1.3 var(--font)}.tfTrayCards{display:flex;flex-direction:column;gap:6px}.tfTrayCard{display:flex;align-items:center;gap:10px;min-height:var(--tile-min);padding:0 14px 0 10px;border:0;border-radius:var(--r-tile);background:var(--tile);color:var(--text);font:600 14px/20px var(--font-tile);text-align:start;cursor:grab;touch-action:none}.tfTrayList{display:flex;flex-direction:column;margin:0;padding:0;list-style:none}.tfTrayFav{display:grid;grid-template-columns:22px var(--chip-size) minmax(0,1fr) 36px 36px;align-items:center;gap:8px;min-height:var(--tile-min);padding:0 4px 0 6px;border-radius:var(--r-tile)}.tfTrayFav.off{cursor:grab;touch-action:none}.tfTrayFav.off :is(.tfIcon,.tfTrayName){opacity:.5}.tfTrayFav.moving{background:var(--tile)}.tfTrayGrip{display:grid;place-items:center;color:var(--muted);cursor:grab;touch-action:none}.tfTrayGrip svg{width:20px;height:20px;fill:currentColor}:is(.tfTrayFav,.tfTrayPickItem) .tfIcon{background:var(--hc-icon);color:var(--hc-icon-ink)}.tfTrayName{display:flex;flex-direction:column;min-width:0}.tfTrayName>*{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tfTrayBtn{display:grid;place-items:center;width:36px;height:36px;min-height:0;padding:0;border:0;border-radius:12px;background:none;color:var(--text);cursor:pointer}.tfTrayBtn svg{width:20px;height:20px;fill:currentColor}.tfTrayBtn:hover{background:var(--tile)}.tfTrayAdd{align-self:flex-start}.tfTrayPick{display:flex;flex-direction:column;gap:6px}.tfTrayPick[hidden]{display:none}.tfTrayPickItem{display:grid;grid-template-columns:var(--chip-size) minmax(0,1fr);align-items:center;gap:12px;width:100%;min-height:var(--tile-min);padding:0 10px;border:0;border-radius:var(--r-tile);background:none;color:var(--text);text-align:start;cursor:pointer}.tfTrayPickItem:hover{background:var(--tile)}.tfTraySuggest{margin-top:8px}.tfMiniPhone{position:fixed;top:calc(var(--header-height,0px) + env(safe-area-inset-top,0px) + 20px);bottom:20px;left:max(16px,calc(100vw - min(608px,100vw - 56px) - 380px));z-index:160;display:flex;flex-direction:column;gap:8px;width:324px;padding:12px;border-radius:44px;background:var(--card);box-shadow:var(--hc-hair-all),0 0 40px #0000004d;opacity:0;transform:translate(16px);transition:opacity .2s ease,transform .25s cubic-bezier(.2,.7,.3,1);pointer-events:none}.tfMiniPhone.open{opacity:1;transform:none;pointer-events:auto}.tfPhoneHead{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:8px 4px 0 12px}.tfMiniPhone>.tfTrayNote{padding:0 12px 4px}.tfLinkBtn{min-height:0;padding:0;border:0;background:none;color:var(--primary);font:inherit;text-decoration:underline;cursor:pointer}.tfPhoneScreen{flex:1;min-height:0;overflow:auto;overscroll-behavior:contain;scrollbar-width:thin;border-radius:34px;background:var(--bg);box-shadow:var(--hc-hair-all);padding:14px 0 24px}.tfPhoneList{display:flex;flex-wrap:wrap;gap:12.8px}.tfPhoneTitle{width:100%;padding:0 12.8px;color:var(--text);font:800 25.6px/1 var(--font);letter-spacing:-.055em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tfPhoneBlock{display:flex;align-items:flex-start;gap:10px;width:100%;min-height:0;padding:12px;border:0;border-radius:27px;background:var(--card);box-shadow:var(--hc-hair);color:var(--text);font:600 14px/20px var(--font-tile);text-align:start;cursor:grab;touch-action:none;-webkit-user-select:none;user-select:none}.tfPhoneBlock.tile{width:calc((100% - 12.8px)/2);border-radius:22.4px}.tfPhoneBlock.fixed{align-items:center;color:var(--muted);cursor:default}.tfPhoneBlock.moving{box-shadow:var(--hc-hair),0 0 0 2px var(--primary);cursor:grabbing}.tfPhoneBlock:focus-visible{outline:2px solid var(--primary);outline-offset:2px}.tfPhoneBlock .tfIcon{width:32px;height:32px;border-radius:13px;background:var(--hc-icon);color:var(--hc-icon-ink);--mdc-icon-size:22px}.tfPhoneName{min-width:0;padding-top:6px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}.tfTrayGhost{position:fixed;top:0;left:0;z-index:200;margin:0;pointer-events:none;opacity:.9;background:var(--tile);border-radius:var(--r-tile);box-shadow:0 8px 24px #00000059}.tfFavDrop{position:fixed;z-index:200;width:4px;border-radius:2px;background:var(--primary);pointer-events:none}.tfFavHides{position:absolute;top:0;right:0;bottom:0;left:0;z-index:4;pointer-events:none}.tfFavHide{position:absolute;display:grid;place-items:center;width:32px;height:32px;min-height:0;padding:0;border:0;border-radius:12px;background:var(--card);color:var(--text);box-shadow:var(--hc-hair-all);cursor:pointer;pointer-events:auto}.tfFavHide svg{width:18px;height:18px;fill:currentColor}.tfDash-energy .tfDashGraph{flex:1;min-height:80px;height:auto;margin:var(--inset) 0 0}.tfDash-energy.graphAbove>.activityHeader{order:-2}.tfDash-energy.graphAbove>.tfDashGraph{order:-1;margin:0 0 var(--inset)}#homeView .card.tfDash-energy .activityRow.picked{background:var(--tile);box-shadow:inset 0 0 0 .2px var(--line),inset 0 -.4px 0 var(--line)}.toast.tfToast{top:auto;right:auto;max-width:calc(100vw - 32px);transform:translate(-50%,6px)}.toast.tfToast.show{transform:translate(-50%)}.tfDash-act .activityRow.alert .activityRowName{color:var(--danger)}.activityRow .tfIcon.alert{background:#e53935;color:#fff}.tfGraph.tfDay{flex:none;height:62px;min-height:0}.tfGraph.tfDay text{font-size:10px}#housePane .rubberIndicator{background:var(--bright)}#housePane .tab.active{color:var(--on-bright)}#app.house .settingsSelect{border:1px solid var(--muted)}#app.house .addInput{display:block;width:100%;height:46px;min-height:0;box-sizing:border-box;margin:0;padding:0 10px;border:0;border-radius:var(--r-inner)!important;background:var(--tile);box-shadow:var(--hc-hair-all);color:var(--text);font:400 16px/18.4px Inter,system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,sans-serif;letter-spacing:-.32px;-webkit-appearance:none;-moz-appearance:none;appearance:none;outline:none}#app.house .addInput:hover{background:color-mix(in srgb,var(--text) 6%,var(--tile))}#app.house .addInput:focus-visible,#app.house .addInput:focus{background:var(--tile);box-shadow:inset 0 0 0 1.6px var(--primary)}#app.house .addInput::-webkit-search-decoration,#app.house .addInput::-webkit-search-cancel-button{-webkit-appearance:none;-moz-appearance:none;appearance:none}#app.house{--select-chev:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='M3.5 6l4.5 4.5L12.5 6' fill='none' stroke='%23d9d9d9' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")}#app.house.light{--select-chev:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='M3.5 6l4.5 4.5L12.5 6' fill='none' stroke='%2326221e' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")}#app.house select.settingsSelect{-webkit-appearance:none;-moz-appearance:none;appearance:none;padding:0 44px 0 16px;background-image:var(--select-chev);background-repeat:no-repeat;background-position:right 16px center;background-size:16px 16px}#app.house .addInput::placeholder{color:var(--muted);opacity:1}#app .activityRows :focus-visible{outline-offset:-2.4px}#app.house :is(button,a,input,select,[tabindex]){scroll-margin-bottom:96px}@media (max-width:620px){#app.house :is(.activityRowName,.activityRowMeta){white-space:normal;text-overflow:clip;overflow:visible;overflow-wrap:break-word;-webkit-hyphens:auto;hyphens:auto}}.tfTooltip{position:fixed;z-index:500;max-width:min(320px,calc(100vw - 16px));padding:6px 10px;border-radius:10px;background:var(--bright);color:var(--on-bright);font:500 14px/18px var(--font);overflow-wrap:break-word;box-shadow:0 4px 16px #00000040}.tfTooltip[hidden]{display:none}.tfDashGraph rect{transform-box:fill-box;transform-origin:50% 100%}#app.house:is([data-names=cut],[data-names=scroll]) :is(.activityRowName,.activityRowMeta){white-space:nowrap;overflow:hidden;text-overflow:ellipsis;overflow-wrap:normal}#app.house[data-names=wrap] :is(.activityRowName,.activityRowMeta){display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;white-space:normal;overflow:hidden;text-overflow:ellipsis;overflow-wrap:break-word;-webkit-hyphens:auto;hyphens:auto}#app.tfBoard .tfDash-favs>.activityRows{min-height:0;overflow-y:auto;scrollbar-width:thin}#app.house :is(.tfIcon,.tfAreaIcon,.tfRoomIcon){--chip-hi:.0375;background-image:linear-gradient(180deg,#ffffff08,#fff0)!important;box-shadow:inset 0 1px rgba(255,255,255,var(--chip-hi)),inset 0 -1px color-mix(in srgb,currentColor 3%,transparent),inset 0 -3px 6px color-mix(in srgb,currentColor 3.5%,transparent)}#app.house :is(.on[data-light] .tfIcon,.tfIcon.on[data-light],.tfACTile .tfIcon[data-light],.on[data-tone=alarm] .tfIcon,.tfIcon[data-light]){--chip-hi:.1375}#app.tfWeatherOpen .tfBento.tfPegs .wbItem[data-xl]{grid-row:span 5}#app.tfBoard .tfDashBento:not([data-rows="5"]) .wbItem[data-xl] .wbCallouts{display:none}#app.tfBoard .tfDashBento:is([data-rows="2"],[data-rows="3"]) .wbZone{flex:1;height:auto;background:none;box-shadow:none;padding:0;align-items:flex-start}#app.tfBoard .tfDashBento[data-rows="3"] .wbItem[data-xl] .wbCallouts{display:flex;margin-top:0}#app.tfBoard .tfDashBento[data-rows="1"] :is(.wbZone,.wbCallouts){display:none}#app .wbZoneM{display:none}:is(#app.tfBoard .tfDashBento:is([data-rows="2"],[data-rows="3"]),#app.tfWeatherOpen .tfBento.tfPhonePegs) .wbZone:has(>.wbZoneM){display:flex;align-items:flex-start;justify-content:flex-start}:is(#app.tfBoard .tfDashBento:is([data-rows="2"],[data-rows="3"]),#app.tfWeatherOpen .tfBento.tfPhonePegs) .wbZone:has(>.wbZoneM)>:not(.wbZoneM){display:none}:is(#app.tfBoard .tfDashBento:is([data-rows="2"],[data-rows="3"]),#app.tfWeatherOpen .tfBento.tfPhonePegs) .wbZoneM{display:flex}#app.tfWeatherOpen .tfBento.tfPegs .wbBento{grid-auto-flow:row}#app.tfWeatherOpen .tfBento.tfPegs .wbItem[data-break]{grid-column-start:1}#app.house.tfWeatherOpen #homeView{max-width:none}#app.house #settingsView .toggleList{border-radius:var(--r-card);padding-block:4px}#app.house #settingsView .toggleRow{padding-left:18px;padding-right:18px}#app.house #settingsView .toggleRow:not([hidden])~.toggleRow:before{left:18px}#app.house .view{margin-left:0}#app.house #settingsView .toggleList>.tfCardTitle{display:flex;align-items:center;min-height:28px;padding:14px 18px 2px;font:500 18px/1.2 var(--font-tile);letter-spacing:-.01em;color:var(--text)}.tfLightView{display:flex;padding:4px 0 14px}#housePane.tfLightCardsOn .houseTab .metaTableWrap,#housePane.tfLightCardsOn .houseTab .tfTableNote{display:none}#housePane.tfLightCardsOn .tfLightCards{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:8px}#housePane:not(.tfLightCardsOn) .tfLightCards{display:none}@container housepane (width < 720px){#housePane:not(.tfLightCardsOn) .houseTab .metaTableWrap{display:none}#housePane:not(.tfLightCardsOn) .tfLightCards{display:grid}}#app.house.light .tfSum{--sum-ink:var(--sum-d,var(--hc-icon-ink))}#app.house.light .tfSum[data-summary=climate]{--g0:var(--g0-d);--g1:var(--g1-d);--g2:var(--g2-d)}#app.house .tfTrayInner{gap:32px}#app.house .tfTraySection{gap:12px}#app.house{--font:Geist,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;font-family:var(--font)}#app.house #housePane .toggleRow>:is(.themeChoice,.settingsSelect){align-self:flex-start;width:auto;max-width:100%}#app.house #housePane .themeChoice{display:inline-flex}#app.house #housePane .themeChoice>button{flex:0 1 auto;min-width:0;padding:0 16px;overflow:hidden;text-overflow:ellipsis}#app.house #housePane .toggleRow{min-width:0}#app.house #housePane .toggleRow>.settingsSelect{min-width:200px}#app.house :is(.tfBoardMenu .tfHeightTabs,.wb .wbSegments){display:inline-flex;width:auto;align-self:flex-start}#app.house :is(.tfBoardMenu .tfHeightTabs,.wb .wbSegments) button{flex:0 0 auto;padding:0 16px}@media (max-width:620px){#app.house.tfDash:not(.tfEditing):not(.tfOverview) #homeView>.grid{display:flex!important;flex-wrap:wrap;align-items:flex-start;gap:var(--grid-gap);height:auto!important}#app.house.tfDash:not(.tfEditing):not(.tfOverview) #homeView>.grid .tfBoardItem{position:relative!important;left:auto!important;top:auto!important}#app.house.tfDash:not(.tfEditing):not(.tfOverview) #homeView>.grid>.tfBoardItem:not(.tfDash-favs){height:auto!important}#app.house.tfDash:not(.tfEditing) .tfDash-wx .wbSummary{flex:none;margin-top:0;container-type:normal}#app.house.tfDash:not(.tfEditing) .tfDash-wx .wbSummaryText{position:static}}#app.house :is(#housePane .themeChoice,.wb .wbSegments,.tfBoardMenu .tfHeightTabs){height:32px;padding:3px;gap:3px;box-sizing:border-box}#app.house :is(#housePane .themeChoice>button,.wb .wbSegments button,.tfBoardMenu .tfHeightTabs button){height:26px!important;padding:0 12px;border-radius:13px!important;font:600 12px/16px var(--font-tile)!important}.tfPlantProblem{flex:1 1 0;min-height:184px;flex-direction:column}.tfGraph.tfPlantGraph{flex:1 1 0;width:calc(100% - 20px);height:auto;min-height:160px;margin:0 10px}.tfGraph .tfGuide{stroke:var(--muted);stroke-width:1;stroke-dasharray:3 4;vector-effect:non-scaling-stroke}.tfGraph .tfGuideWord{font-size:11px}#app .tfMoreBackdrop :is(.tfMore,.tfMoreSideInner){box-shadow:inset 0 0 0 1px var(--line)}.tfDashTitle .tfGreeting{display:block;margin-bottom:6px;font:500 20px/1.2 var(--font-tile);letter-spacing:0;color:var(--muted)}#app.light{--title:#55504a}#app.light :is(.activityTitle,.hcCardTitle,.wbTitle,.activityRowName,.hcRowName,.wbName){color:var(--title)}#app.light .tfRoomTile .tfActionHead .activityRowName{color:var(--text)}#app.light .tfRoomBig{color:var(--title)}#app.tfOverview.tfDash #homeView .tfSum:not([data-summary=alerts]) .tfIcon{background:none}#app.tfOverview.tfDash #homeView .card.tfDash-bar{width:100%;max-width:none}#app.tfOverview.tfDash #homeView .card.tfDash-bar .activityRows{display:flex;justify-content:space-between}#app.tfOverview.tfDash #homeView .card.tfDash-bar .activityRow{flex:none}#app.tfOverview.tfDash #homeView .card.tfDash-bar .activityRows.hcBarRows{display:grid;grid-template-columns:repeat(var(--bar-cols,3),minmax(0,1fr))}#app.tfOverview.tfDash #homeView .card.tfDash-bar .activityRows.hcBarRows>.activityRow{min-width:0}@media (max-width:620px){#app.tfOverview.tfDash #homeView .card.tfDash-bar .activityRows{display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}}#app.tfOverview.tfDash #homeView .tfDash-favs{padding:10px;border-radius:var(--r-card)}#app.tfOverview.tfDash #homeView .tfDash-favs>.activityRows{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));grid-auto-rows:60px;row-gap:25px;max-height:100%;margin:0;overflow-y:auto;scrollbar-width:none}#app.tfOverview.tfDash #homeView .tfDash-favs>.activityRows::-webkit-scrollbar{display:none}.hcFadeList.hcMore{-webkit-mask-image:linear-gradient(to bottom,#000 calc(100% - 40px),transparent);mask-image:linear-gradient(to bottom,#000 calc(100% - 40px),transparent)}#app.tfOverview.tfDash #homeView .tfDash-favs>.activityRows>.activityRow{height:60px;min-height:0;padding:10px;box-sizing:border-box}#app.tfOverview.tfDash #homeView .tfDash-wx .wbCard.wbWeather{gap:0;padding:18px}#app.tfOverview.tfDash #homeView .tfDash-wx .wbCondition,#app.tfOverview.tfDash #homeView .tfDash-wx .wbNextHours,#app.tfOverview.tfDash #homeView .tfDash-wx .wbHalves{display:none!important}#app.tfOverview.tfDash #homeView .tfDash-wx .wbSummary{flex:none;height:auto;margin:18px 0 0;container:none}#app.tfOverview.tfDash #homeView .tfDash-wx .wbSummaryText{position:static;-webkit-line-clamp:1}#app.tfOverview.tfDash #homeView .tfDash-wx .wbColumns{display:flex!important;height:159px;margin-top:auto;border-radius:var(--r-tile)}#app.tfOverview.tfDash #homeView .tfDash-wx .wbColumn{padding:8px 0;background:none}#app.tfOverview.tfDash #homeView .tfDash-wx .wbColumn:hover{background:var(--tile)}#app.tfOverview.tfDash #homeView .tfDash-wx .wbColumn .wbWx.wbS60{width:60px;height:60px;border-radius:20px}#app.tfOverview.hcSumsFit.tfDash #homeView .card.tfDash-bar{width:max-content;max-width:100%}#app.tfOverview.hcSumsFit.tfDash #homeView .card.tfDash-bar .activityRows{justify-content:flex-start}#app.tfOverview.hcSumsFit.tfDash #homeView .card.tfDash-bar .activityRows.hcBarRows{grid-template-columns:repeat(var(--bar-cols,3),auto)}#app.tfOverview.hcFavStrip.tfDash #homeView .tfDash-favs{height:auto!important;padding:10px;container-type:normal}#app.tfOverview.hcFavStrip.tfDash #homeView .tfDash-favs>.activityRows{display:flex;justify-content:space-between;grid-auto-rows:auto;row-gap:0;max-height:none}#app.tfOverview.hcFavStrip.tfDash #homeView .tfDash-favs>.activityRows>.activityRow{flex:none;width:240px;height:60px}#app.tfOverview.hcFavStrip.tfDash #homeView .tfDash-favs>.activityRows.hcBarRows{display:grid;grid-template-columns:repeat(var(--bar-cols,3),minmax(0,1fr))}#app.tfOverview.hcFavStrip.tfDash #homeView .tfDash-favs>.activityRows.hcBarRows>.activityRow{width:auto;min-width:0}#app.tfOverview.hcFavStrip.hcSumsFit.tfDash #homeView .tfDash-favs{width:max-content!important;max-width:100%}#app.tfOverview.hcFavStrip.hcSumsFit.tfDash #homeView .tfDash-favs>.activityRows{justify-content:flex-start}#app.tfOverview.hcFavStrip.hcSumsFit.tfDash #homeView .tfDash-favs>.activityRows.hcBarRows{grid-template-columns:repeat(var(--bar-cols,3),240px)}@media (max-width:620px){#app.tfOverview.hcFavStrip.tfDash #homeView .tfDash-favs>.activityRows{display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}#app.tfOverview.hcFavStrip.tfDash #homeView .tfDash-favs>.activityRows>.activityRow{width:auto;min-width:0}}#app.tfOverview.tfBoard #homeView .hcFloor{position:absolute;z-index:1;display:flex;align-items:center;height:24px;margin:0;box-sizing:border-box}#app.tfOverview.tfBoard #homeView .hcFloorBox{position:absolute;z-index:0;border-radius:40px;background:color-mix(in srgb,var(--text) 5%,transparent);box-sizing:border-box;pointer-events:none}#app.tfOverview #homeView .hcFloorName{margin:0;font:500 16px/24px var(--font);color:var(--title,var(--text));white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#app.hcHomeEditing.tfOverview #homeView .tfBoardItem.tfRoomTile{cursor:default;outline:0}#app.hcHomeEditing.tfOverview #homeView .tfBoardItem:not(.tfDashTitle,.tfDashBarRow,.tfRoomTile){cursor:grab;-webkit-user-select:none;user-select:none;touch-action:none;outline:1.5px solid var(--primary);outline-offset:-1.5px}#app.hcHomeEditing.tfBoardReady #homeView .tfBoardItem{transition:left .34s cubic-bezier(.2,1.35,.4,1),top .34s cubic-bezier(.2,1.35,.4,1)}@media (prefers-reduced-motion:reduce){#app.hcHomeEditing.tfBoardReady #homeView .tfBoardItem{transition:none}}#app.hcHomeEditing #homeView .tfBoardItem.tfDragging{z-index:20;transition:none!important;scale:1.02;cursor:grabbing;filter:drop-shadow(0 10px 30px rgba(0,0,0,.35))}.tfEditTray .tfTrayInner{scrollbar-width:none}.tfEditTray .tfTrayInner::-webkit-scrollbar{display:none}.hcHeChoiceLine{flex-wrap:wrap;gap:8px 12px}.hcHeChoiceLine>.hcHeChoice{margin-left:auto}.hcHeChoice.themeChoice{display:inline-flex;flex-wrap:nowrap;height:32px;padding:3px;gap:3px;box-sizing:border-box;border-radius:16px;background:var(--control-2,var(--hc-icon))}#app .hcHeChoice>button{height:26px!important;min-height:0;padding:0 12px;border:0;border-radius:13px!important;background:none;color:var(--text);font:600 12px/16px var(--font-tile)!important;white-space:nowrap}#app .hcHeChoice>button[aria-pressed=true]{background:var(--card);color:var(--text);box-shadow:var(--hc-hair-all)}.hcHeBody{display:flex;flex-direction:column;gap:12px}.hcHeBody>.tfTrayNote{margin:0 0 8px}.hcHeLabel{display:flex;align-items:center;gap:4px}.hcHeLine{display:flex;align-items:center;gap:4px;min-height:44px}.hcHeLine>.activityRowName{min-width:0}.hcHeLine>.switch{margin-left:auto}.hcHeLink{display:inline;min-height:0;padding:0;border:0;background:none;font:inherit;color:var(--primary);text-decoration:underline;cursor:pointer}.hcHeList{display:flex;flex-direction:column;gap:2px;margin:0;padding:0;list-style:none}.hcHeRow{display:grid;grid-template-columns:36px var(--chip-size) minmax(0,1fr) auto;align-items:center;gap:10px;min-height:var(--tile-min);padding:0 4px;border-radius:var(--r-tile)}.hcHeRow .tfIcon{background:var(--hc-icon);color:var(--hc-icon-ink)}.hcHeRow.moving{background:var(--card);box-shadow:var(--hc-hair-all)}:is(.hcHeRow,.tfTrayFav):is(.hcListDragging,.hcListLanding){position:relative;z-index:5;background:var(--card)}:is(.hcHeRow,.tfTrayFav).hcListDragging{filter:drop-shadow(0 10px 30px rgba(0,0,0,.35));cursor:grabbing}.hcHeGrip{color:var(--muted);cursor:grab;touch-action:none}.hcHeSum .tfIcon{color:var(--sum-ink,var(--hc-icon-ink))}#app .hcHeRow.hcHeSum .tfIcon{background-color:transparent}#app.house .hcHeSum{--sum-ink:var(--sum-d,var(--hc-icon-ink))}#app.house.light .hcHeSum{--sum-ink:var(--sum-l,var(--hc-icon-ink))}.hcInfoBtn{display:grid;place-items:center;flex:none;width:28px;height:28px;min-height:0;padding:0;border:0;border-radius:var(--r-fine,12px);background:none;color:var(--muted);cursor:pointer}.hcInfoBtn svg{width:18px;height:18px;fill:currentColor}.hcInfoBtn:hover,.hcInfoBtn[aria-expanded=true]{background:var(--tile);color:var(--text)}.hcInfoPop{position:fixed;z-index:320;width:280px;max-width:calc(100vw - 16px);display:flex;flex-direction:column;gap:8px;padding:16px;border-radius:var(--r-inner);box-shadow:var(--hc-hair-all),0 8px 28px #0000002e}.hcInfoPop[hidden]{display:none}.hcInfoTitle{font:600 14px/20px var(--font-tile);color:var(--text)}.hcInfoText{font:400 14px/1.45 var(--font);color:var(--text)}.hcInfoText p{margin:0}.hcInfoText ul{margin:6px 0 0;padding-left:18px}.hcInfoMore{align-self:flex-start;font:600 14px/20px var(--font-tile);color:var(--primary);text-decoration:underline}#app .tfTrayAdd.hcAddBtn{display:inline-flex;align-items:center;gap:6px;height:32px;min-height:0;margin:10px 0 12px;padding:0 16px 0 12px;border:0;border-radius:16px!important;background:#03a9f4;color:#fff;font:600 14px/20px var(--font-tile);text-decoration:none!important}#app .tfTrayAdd.hcAddBtn svg{width:18px;height:18px;flex:none;fill:currentColor}#app .tfTrayAdd.hcAddBtn:hover{background:#0398dc}#app .tfTrayAdd.hcAddBtn[aria-expanded=true]{background:#0288d1}.tfEditTray:not(.hcHomeTray) .tfTraySection:not(.hcFirst){padding-top:20px;border-top:1px solid var(--line)}#app.house .tfEditTray:not(.hcHomeTray) .tfTrayInner{gap:20px}.hcHeRule{width:100%;height:0;margin:8px 0;border:0;border-top:1px solid var(--line)}.tfEditTray .hcTrayTabs{display:flex;align-self:stretch;margin:0 0 4px;flex:none}.tfEditTray .hcTrayTabs .tab{flex:1 1 0;min-height:36px;padding:0 10px;font:600 14px/20px var(--font-tile)}.tfEditTray .hcTrayTabs .rubberIndicator{background:var(--text)}.tfEditTray .hcTrayTabs .tab.active{color:var(--card)}.tfEditTray .tfTraySection[hidden]{display:none!important}.hcTrayList{display:grid;gap:0;padding:0}.hcTrayList .hcRow{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:12px;width:100%;min-height:60px;padding:10px 18px;border:0;border-radius:0;background:transparent;color:var(--text);font:600 14px/20px var(--font-tile);text-align:start;cursor:pointer;box-sizing:border-box}.hcTrayList .hcRow+.hcRow{box-shadow:inset 0 1px var(--line)}.hcTrayList .hcRowText{display:grid;min-width:0}.hcTrayList .hcRowName{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.hcTrayList .hcRowEnd{display:grid;place-items:center;width:24px;height:24px;color:var(--muted)}.hcTrayList .hcRowEnd svg{display:block;width:20px;height:20px}#app .tfEditTray :is(.hcTrayList,.hcTrayBack){display:none}@media (max-width:620px){#app .tfEditTray .hcTrayTabs{display:none}#app .tfEditTray:not(.hcTrayIn) .hcTrayList{display:grid;flex:none;padding:0}#app .tfEditTray .hcTrayList .hcConfigRow{grid-template-columns:minmax(0,1fr) auto;margin-inline:-10px;width:calc(100% + 20px)}#app .tfEditTray:not(.hcTrayIn) :is(.tfTraySection,.hcHeTabBody){display:none!important}#app .tfEditTray.hcTrayIn .hcHeAreasNote{display:none}#app .tfEditTray.hcTrayIn .hcTrayBack{display:inline-flex;flex:none;width:40px;height:40px;margin-block:-4px}#app .tfEditTray.hcTrayIn .tfTrayHead{justify-content:flex-start;gap:12.8px}#app .tfEditTray.hcTrayIn .tfTrayHead>:last-child:not(.activityTitle){margin-left:auto}}.hcHeTabBody{display:flex;flex-direction:column;gap:8px}.hcHomeTray .hcTrayTabs{margin:0 0 8px}#homeView .grid.tfStack{grid-auto-rows:1px;row-gap:0}#homeView .grid.tfStack>*{align-self:start}.tfTrayPop{position:fixed;z-index:260;right:calc(min(608px,100vw - 56px) + 12px);width:300px;max-width:calc(100vw - 80px);display:grid;gap:2px;padding:10px!important;background:var(--card);box-shadow:var(--hc-hair-all),0 10px 30px #00000059}.tfTrayPop[hidden]{display:none}.tfTrayPopTitle{padding:4px 8px 8px;font:500 18px/1.2 var(--font-tile);letter-spacing:-.01em;color:var(--text)}.tfTrayPopRow{display:flex;align-items:center;gap:12px;min-height:var(--tile-min);padding:0 8px}.tfTrayPopRow .tfIcon{background-color:var(--hc-icon)}.tfTrayPopName{flex:1;min-width:0;font:600 14px/20px var(--font-tile);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#app .tfMoreBackdrop:not(.wide) .tfMore{height:min(600px,85dvh)}#app .tfMoreBackdrop:not(.wide) .tfMorePages{flex:1 1 auto;min-height:0;height:auto!important;align-items:stretch}#app .tfMoreBackdrop:not(.wide) .tfMorePage{overflow-y:auto;overscroll-behavior:contain;scrollbar-width:none}#app .tfMoreBackdrop:not(.wide) .tfMorePage[aria-label=Control]>:first-child{margin-top:auto}#app .tfMoreBackdrop:not(.wide) .tfMoreSpace{flex:1 1 auto;height:auto;min-height:224px}#app .tfMoreBackdrop:not(.wide) .tfMoreSpace.tfMoreFill{min-height:0;container-type:size}#app .tfMoreBackdrop:not(.wide) .tfMoreSpace.tfMoreFill>.tfCoverArt{width:min(100%,100cqh);height:auto}.tfMorePage[aria-label=Control]>:not(.tfMoreSpace,.tfPlantProblem,.tfMoreLink)+:not(.tfMoreSpace,.tfPlantProblem,.tfMoreLink){margin-top:14px}.tfMoreSwitch{display:flex;align-items:center;justify-content:center;min-height:0;padding:0;border-radius:0;background:none}.tfMoreSwitch .tfIcon{width:min(240px,100%);height:min(240px,100%);aspect-ratio:1;min-height:0;border:0;padding:0;border-radius:40%;background:var(--hc-icon);color:var(--hc-icon-ink);cursor:pointer;--mdc-icon-size:204px}.tfMoreSwitch.on[data-light] .tfIcon{background:var(--light-soft);color:var(--light-ink)}.tfMoreSwitch.on[data-tone=alarm] .tfIcon{background:#e53935;color:#fff}@media (max-width:620px){#app .tfMoreBackdrop{place-items:end center;padding:0 16px max(16px,env(safe-area-inset-bottom,0px))}#app .tfMoreBackdrop .tfMorePair{width:100%;max-height:85dvh}#app .tfMoreBackdrop :is(.tfMore,.tfMoreSideInner){width:100%;border-radius:34px;box-shadow:inset 0 0 0 1px var(--line),0 10px 30px #00000047}#app .tfMoreBackdrop .tfMore{padding-top:10px;outline:none}#app .tfMoreBackdrop .tfMore:before{content:"";display:block;position:sticky;top:10px;z-index:2;flex:none;width:36px;height:5px;margin:0 auto;border-radius:3px;background:var(--line)}#app .tfMoreBackdrop .tfMore [data-more-close]{display:none}}#app .tfMoreBackdrop:not(.wide) .tfMore{height:min(604.4px,calc(100dvh - 32px))}#app .tfMoreBackdrop:not(.wide) .tfMorePages{transition:none}#app .tfMoreBackdrop:not(.wide) .tfMorePop>.tfMorePage:not([aria-label=Info]){display:flex;flex-direction:column;gap:14px;overflow:hidden}#app .tfMoreBackdrop:not(.wide) .tfMorePop>.tfMorePage>.tfMoreSpace{flex:1 0 224px;min-height:224px;margin-top:0}.tfMoreCtl{display:flex;flex-direction:column;gap:14px;flex:0 1 auto;min-height:0;overflow-y:auto;overscroll-behavior:contain;scrollbar-width:none}.tfMoreCtl::-webkit-scrollbar{display:none}.tfMoreCtl:empty{display:none}#app .tfMoreBackdrop:not(.wide) .tfMorePages{margin:-14px;padding:14px;gap:28px;scroll-padding-inline:14px}#app .tfMoreBackdrop:not(.wide) .tfMorePop>.tfMorePage:not([aria-label=Info]){overflow:visible;min-height:0}#app .tfMoreBackdrop:not(.wide) :is(.tfMorePages:not(.tfMorePop)>.tfMorePage,.tfMorePop>.tfMorePage[aria-label=Info]){margin:-14px;padding:14px}.tfMoreCtl{margin:-14px;padding:14px}.tfMoreSwap{display:grid}.tfMoreSwap>*{grid-area:1/1}#app .tfMoreSwap>.tfBar{transition:opacity .26s cubic-bezier(.2,0,0,1),translate .32s cubic-bezier(.34,1.2,.64,1),visibility .32s,box-shadow var(--ab-out) var(--ab-ease),transform var(--ab-out) var(--ab-ease)}.tfMorePage[data-mode=colour] .tfMoreSwap>:not(.hue){opacity:0;translate:28px 0;visibility:hidden;pointer-events:none}.tfMorePage:not([data-mode=colour]) .tfMoreSwap>.hue{opacity:0;translate:-28px 0;visibility:hidden;pointer-events:none}@media (prefers-reduced-motion:reduce){#app .tfMoreSwap>.tfBar{transition:none}}#app .tfMorePages.tfMoreHold{overflow-x:hidden}#app .tfMoreBackdrop:not(.wide) .tfMorePop>.tfMorePage>.tfMoreSpace.tfLightSpace{position:relative;flex:1 0 224px;display:flex;align-items:center;justify-content:center;padding:0;border-radius:0;background:none;overflow:visible}.tfVCols{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;width:calc((100% - 16px)*.7 + 16px);height:70%;transition:opacity .22s ease,visibility .22s}.tfVCols:has(>:only-child){width:calc((100% - 16px)*.35)}.tfVCols:has(>:only-child){grid-template-columns:minmax(0,1fr)}.tfVCol,.tfVSwap>*{display:flex;flex-direction:column;gap:8px;min-height:0}.tfVSwap{display:grid;min-height:0}.tfVSwap>*{grid-area:1/1}#app .tfVBar{flex:1;height:auto;min-height:0;border-radius:24px;touch-action:none;box-shadow:var(--hc-hair-all)}#app .tfVBar.bright{background:var(--tile)}#app .tfVBar.bright i{inset:auto 0 0 0;width:auto;background:linear-gradient(180deg,#ffc247,#fa0)}.tfVBar .tfBarIcon{position:absolute;left:14px;top:14px;width:22px;height:22px;color:var(--text);pointer-events:none;--mdc-icon-size:22px}.tfVBar .tfBarIcon>*{width:22px;height:22px}#app .tfVBar.ctf{background:linear-gradient(180deg,#fa0,#ffc247 25%,#fff7ee 55%,#d7e7ff)}#app .tfVBar.huev{background:linear-gradient(180deg,red,#ff0 17%,#0f0 33%,#0ff,#00f 67%,#f0f 83%,red)}#app .tfVBar b{left:50%;right:auto;bottom:auto;width:30px;height:4px;margin:-2px 0 0 -15px;border-radius:2px}#app .tfVSwap>*{transition:opacity .18s ease,visibility .18s}.tfMorePage[data-mode=colour] .tfVSwap>.tfVWarm{opacity:0;visibility:hidden;pointer-events:none}.tfMorePage:not([data-mode=colour]) .tfVSwap>.tfVColour{opacity:0;visibility:hidden;pointer-events:none}@keyframes tfVLand{0%{opacity:0;scale:.94}55%{opacity:1;scale:1.035}to{opacity:1;scale:1}}.tfMorePage[data-mode=colour] .tfVSwap>.tfVColour,.tfMorePage:not([data-mode=colour]):not([data-mode=dac]) .tfVSwap>.tfVWarm,.tfMorePage[data-mode=dac] .tfLightPad,.tfMorePage:not([data-mode=dac]) .tfVCols{animation:tfVLand .42s cubic-bezier(.34,1.46,.64,1) backwards}.tfVSwap>.tfVColour:only-child{opacity:1!important;translate:0 0!important;visibility:visible!important;pointer-events:auto!important}.tfLightPad{position:absolute;top:0;right:0;bottom:0;left:0;border-radius:24px;overflow:hidden;--tf-dac-pad:100cqh;--tf-dac-max:none;container-type:size;transition:opacity .22s ease,visibility .22s}.tfLightPad>.tfDacPad{width:100%;height:100%}.tfMorePage:not([data-mode=dac]) .tfLightPad,.tfMorePage[data-mode=dac] .tfVCols{opacity:0;visibility:hidden;pointer-events:none}@media (prefers-reduced-motion:reduce){#app .tfVSwap>*,.tfVCols,.tfLightPad{transition:none;animation:none!important}}.tfMoreFoot{display:flex;flex:none;align-items:center;justify-content:space-between;height:40px}.tfMoreFootGap{flex:none;width:40px}.tfMoreFoot .tfMoreDots{margin:0}#app .tfMoreInfoBtn{display:grid;place-items:center;flex:none;width:40px;height:40px;min-height:0;padding:0;border:0;border-radius:20px;background:none;color:var(--muted);cursor:pointer}.tfMoreInfoBtn svg{width:20px;height:20px;fill:currentColor}#app .tfMoreInfoBtn[aria-pressed=true]{background:var(--tile);color:var(--text)}.tfMoreCtl>*{flex:none}.tfMoreField{display:flex;flex-direction:column;gap:6px}.tfMoreLabel{color:var(--muted);font:400 14px/20px var(--font)}.tfMoreRange{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}@media (max-width:620px){.tfMoreRange{grid-template-columns:1fr;gap:14px}}.tfPopBar{box-shadow:var(--hc-hair-all)}.tfPopBar i{overflow:visible}.tfPopBar .tfBarVal{position:absolute;right:14px;top:50%;translate:0 -50%;color:#26221e;font:600 15px/20px var(--font-tile);font-variant-numeric:tabular-nums;white-space:nowrap;pointer-events:none}.tfPopBar .tfBarVal.mid{left:50%;right:auto;translate:-50% -50%;z-index:1}.tfPopBar .tfBarIcon{position:absolute;left:13px;top:12px;width:22px;height:22px;color:#26221e;pointer-events:none;--mdc-icon-size:22px}.tfPopBar .tfBarIcon>*{width:22px;height:22px}.tfPopBar.fan i{background:linear-gradient(90deg,#4dd4ec,#00b2d6)}.tfPopBar.valve i{background:linear-gradient(90deg,#4aa8ff,#1a7fe6)}.tfPopBar.tiltp i{background:linear-gradient(90deg,#c9a7ef,#8e5cd9)}.tfPopBar.ctf{background:linear-gradient(90deg,#d7e7ff,#fff7ee 45%,#ffc247 75%,#fa0)}.tfPopBar.hue{background:linear-gradient(90deg,red,#ff0 17%,#0f0 33%,#0ff,#00f 67%,#f0f 83%,red)}.tfMoreSwitch .tfIcon{width:min(224px,100%);height:min(224px,100%);--mdc-icon-size:190px}.tfMoreSwitch:not(.on) .tfIcon{box-shadow:var(--hc-hair-all);color:var(--text)}.tfMorePad{--tf-dac-pad:337px;--tf-dac-max:none}.tfAction.tfDac{--tf-dac-max:none}.tfMoreSpace.tfMoreArt{justify-content:center;align-items:center;padding:8px;container-type:size}.tfMoreArt>.tfCoverArt{width:min(100%,100cqh);height:auto;max-width:none}#app .tfMoreCode{width:100%;height:46px;padding:0 16px;border:0;border-radius:16px!important;background:var(--tile);color:var(--text);box-shadow:var(--hc-hair-all);font:400 16px/20px var(--font);box-sizing:border-box}#app .tfMoreCode::placeholder{color:var(--muted);opacity:1}#app .tfMoreCode:focus{outline:2px solid var(--primary);outline-offset:-1px}.tfMoreSpace.tfMoreKeypad{justify-content:flex-start;gap:8px;padding:12px}.tfMoreKeypad .tfMoreCode{flex:none;background:var(--card)}.tfKeypad{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.tfKeypad button{height:46px;min-height:0;padding:0;border:0;border-radius:12px;background:var(--card);color:var(--text);box-shadow:var(--hc-hair-all);font:500 18px/1 var(--font-tile);cursor:pointer}.tfKeypad button[data-key=clear]{color:var(--muted);font:400 14px/1 var(--font)}.tfKeypad svg{display:block;width:22px;height:22px;margin:auto;fill:currentColor}.tfKeypad button:active{scale:.96}@media (max-width:620px){.tfMorePop .tfSeg:has(>:nth-child(5)){flex-wrap:wrap;height:auto}.tfMorePop .tfSeg:has(>:nth-child(5)) button{flex:0 0 auto;height:38px;padding:0 14px}}[data-icon-for]>svg.hcGlyph{display:block;flex:none;width:var(--mdc-icon-size,24px);height:var(--mdc-icon-size,24px);overflow:visible}.tfMore,.tfMoreSideInner{--hc-pop-bg:var(--card);--hc-head-top:0px}.tfMore.wide,.tfMorePair.over .tfMore.wide+.tfMoreSide .tfMoreSideInner{--hc-pop-bg:var(--bg);--hc-head-top:-20px}@media (max-width:620px){#app .tfMoreBackdrop .tfMore{--hc-head-top:19px}#app .tfMoreBackdrop .tfMore.wide{--hc-head-top:25px}#app .tfMorePair.over .tfMore.wide+.tfMoreSide .tfMoreSideInner{--hc-head-top:0px}}:is(.tfMore,.tfMoreSideInner)>.tfMoreHead{position:sticky;top:var(--hc-head-top);z-index:1;flex:none;background:var(--hc-pop-bg)}:is(.tfMore,.tfMoreSideInner)>.tfMoreHead:before,:is(.tfMore,.tfMoreSideInner)>.tfMoreHead:after{content:"";position:absolute;left:0;right:0;pointer-events:none}:is(.tfMore,.tfMoreSideInner)>.tfMoreHead:before{bottom:100%;height:80px;background:var(--hc-pop-bg);box-shadow:-40px 0 0 var(--hc-pop-bg),40px 0 0 var(--hc-pop-bg)}:is(.tfMore,.tfMoreSideInner)>.tfMoreHead:after{top:100%;height:24px;background:linear-gradient(var(--hc-pop-bg),color-mix(in srgb,var(--hc-pop-bg) 0%,transparent));opacity:0}@keyframes hcHeadFade{to{opacity:1}}@supports (animation-timeline:scroll()){:is(.tfMore,.tfMoreSideInner)>.tfMoreHead:after{animation:hcHeadFade linear both;animation-timeline:scroll(nearest block);animation-range:0 24px}}@media (min-width:621px){#app .tfMoreBackdrop:not(.wide,.hcOops,.hcSearchPop) .tfMore{width:480px;height:min(660px,calc(100dvh - 32px))}}@media (max-width:620px){#app .tfMoreBackdrop:not(.wide,.hcOops,.hcSearchPop) .tfMore{height:85dvh}}#app .tfMoreBackdrop :is(.tfMore,.tfMoreSideInner){box-shadow:none;border:1px solid var(--line)}@media (max-width:620px){#app .tfMoreBackdrop :is(.tfMore,.tfMoreSideInner){box-shadow:0 10px 30px #00000047}}#app .tfMoreSpace.tfPhys{position:relative;padding:0;display:block;background:none;border-radius:0;--face:var(--card);--shade:var(--muted);--phys-accent:#d0ff00}#app.light .tfMoreSpace.tfPhys{--phys-accent:var(--text)}.tfPhys .iso{position:absolute;top:0;right:0;bottom:0;left:0;width:100%;height:100%;display:block;color:var(--text);touch-action:none;outline:none;-webkit-user-select:none;user-select:none}.tfPhys .iso:focus-visible{box-shadow:inset 0 0 0 2px var(--text);border-radius:16px}.tfPhys .iso .face{fill:var(--face);stroke:var(--face);stroke-width:.9;stroke-linejoin:round}.tfPhys .iso .edge,.tfPhys .iso .accent{fill:none;stroke:currentColor;stroke-width:1;stroke-linecap:round;stroke-linejoin:round}.tfPhys .iso .accent{stroke:var(--phys-accent);stroke-width:1.6}.tfPhys .iso .mark{stroke-width:1.6}.tfPhys .iso .pointer{stroke-width:2}.tfPhys .iso .hatch{stroke:var(--shade);stroke-width:.8}.tfPhys .iso .level,.tfPhys .iso .dotfill{fill:currentColor;stroke:currentColor;stroke-width:1}.tfPhys .iso .st{fill:currentColor;font-family:inherit;font-weight:500}.tfPhys .iso .st.sel{font-weight:600;fill:var(--phys-accent)}.tfPhys .iso [data-part]{cursor:pointer}.tfPhys .iso .deco{pointer-events:none}#app .tfMorePage[data-mode^=phys]>.tfMoreSpace:not(.tfPhys),#app .tfMorePage>.tfMoreSpace.tfPhys{display:none!important}#app .tfMorePage[data-mode=phys]>.tfMoreSpace.tfPhys[data-pv=phys],#app .tfMorePage[data-mode=physon]>.tfMoreSpace.tfPhys[data-pv=physon]{display:block!important}#app .tfPhysPreview{position:fixed;left:50%;bottom:96px;z-index:30;width:min(520px,calc(100vw - 32px));box-sizing:border-box;padding:10px;border-radius:34px;background:var(--card);border:.4px solid var(--line);box-shadow:0 18px 48px #00000059;transform:translate(-50%,16px);opacity:0;transition:opacity .2s ease,transform .26s cubic-bezier(.34,1.3,.64,1)}#app .tfPhysPreview.in{opacity:1;transform:translate(-50%)}#app .tfPhysPreview[hidden]{display:none}.tfPhysPreviewHead{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:4px 4px 10px 14px}.tfPhysPreviewRow{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;transition:opacity .2s ease,filter .2s ease}.tfPhysPreviewCell{display:flex;flex-direction:column;gap:6px;min-width:0}.tfPhysPreviewCell>span{font-size:12px;line-height:16px;color:var(--muted);text-align:center}#app .tfPhysPreview .tfMoreSpace.tfPhys{flex:none;height:auto;min-height:0;aspect-ratio:1/1;width:100%;border-radius:16px}.tfPhysPreviewNote{display:none;padding:10px 14px 4px;font-size:13px;line-height:18px;color:var(--muted)}#app .tfPhysPreview.off .tfPhysPreviewRow{opacity:.3;filter:grayscale(1);pointer-events:none}#app .tfPhysPreview.off .tfPhysPreviewNote{display:block}@media (prefers-reduced-motion:reduce){#app .tfPhysPreview{transition:none}}#app .tfPhysPreview.placed{bottom:auto;transform:translateY(16px)}#app .tfPhysPreview.placed.in{transform:none}#app .tfPhysPreview.dragging{transition:none;box-shadow:0 24px 60px #00000073}.tfPhysPreviewHead{cursor:grab;touch-action:none;-webkit-user-select:none;user-select:none}.tfPhysPreview.dragging .tfPhysPreviewHead{cursor:grabbing}.tfPhysPreviewHead .activityTitle{flex:1}.tfPhysGrip{width:10px;height:16px;flex:none;margin-left:-4px;background:radial-gradient(circle,var(--muted) 1.3px,transparent 1.6px) 0 0/5px 5.33px}.tfPhysGrid{position:absolute;top:0;right:0;bottom:0;left:0;display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr;gap:4px}.tfPhysGrid.two{grid-template-rows:1fr}.tfPhysCell{position:relative;min-width:0;min-height:0}.tfPhysCell.bright{grid-row:1/-1}.tfPhys .iso .tint{stroke-width:2.4}.tfPhys .iso .swatch{stroke:currentColor;stroke-width:1}.tfPhysLightDial{position:absolute;top:0;right:0;bottom:0;left:0}.tfPhysLightDial>.tfPhysCell.dial{position:absolute;top:0;right:0;bottom:0;left:0}.tfPhysLightDial>.tfPhysCell.mini{position:absolute;right:0;bottom:0;width:27%;aspect-ratio:1/1;min-width:84px}.tfPhys .iso .dim{opacity:.38}#app.tfOverview .tfDashTitle .hcTitleLine{display:flex;align-items:baseline;justify-content:space-between;gap:16px}#app.tfOverview .tfDashTitle .hcHomeClock{margin-inline-end:var(--sums-end,0px);font:300 20px/1.2 var(--font-tile);letter-spacing:0;white-space:pre;font-variant-numeric:tabular-nums;color:var(--text)}#app.tfOverview .tfDashTitle .hcHomeWx{position:absolute;right:var(--sums-end,0px);bottom:var(--wx-above,40px);display:flex;align-items:center;gap:12px;font:300 20px/24px var(--font-tile);letter-spacing:0;color:var(--text);white-space:nowrap}#app.tfOverview .tfDashTitle .hcHomeWxIcon{flex:none;display:block;width:40px;height:40px;border:0;padding:0;border-radius:12px;background:none;cursor:pointer}#app.tfOverview .tfDashTitle .hcHomeWxIcon .wbWx{width:40px;height:40px;border-radius:12px}#app.tfOverview .tfDashTitle .hcHomeWxIcon:focus-visible{outline:2px solid var(--primary);outline-offset:2px}#app.tfOverview .tfDashTitle .hcHomeWxTemp{font-variant-numeric:tabular-nums}@media (max-width:620px){#app .tfDashTitle :is(.hcHomeWx,.hcHomeClock){display:none!important}}.hcBang{display:inline-block;width:auto;height:.8em;fill:currentColor;vertical-align:baseline}`, zm = `.wb{container:wb-bento/inline-size;display:block;color:var(--text);font-family:var(--font);-webkit-font-smoothing:antialiased}.wbBento{box-sizing:content-box;display:flex;flex-wrap:wrap;align-items:flex-start;justify-content:center;gap:16px;max-width:1056px;margin:0 auto;padding:10px}.wbItem{container:wb-card/inline-size;min-width:0}.wbItem[hidden]{display:none!important}.wbItem[data-size=wide]{width:520px;align-self:stretch;display:flex;flex-direction:column}.wbItem[data-size=wide]>*{flex:1}.wbItem[data-size=wide]>.wbWeather{flex:none}.wbItem[data-size=tile]{width:252px}.wbItem[data-size=double]{width:520px}@container wb-bento (width < 652px){.wbBento{gap:10px;padding:10px}.wbItem:is([data-size=wide],[data-size=double]){width:100%}.wbItem[data-size=tile]{width:calc(50% - 5px)}}.wbCard{position:relative;display:block;box-sizing:border-box;border:0;border-radius:var(--r-card);background:var(--card);color:var(--text);font-family:var(--font);box-shadow:inset 0 0 0 .2px var(--line),inset 0 -.4px 0 var(--line);transition:all .3s ease-out}.wbCard.wbHc{display:flex;flex-direction:column;gap:10px;padding:14px var(--inset) var(--inset);box-shadow:var(--hc-hair-all)}.wbHeader{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:28px;padding:0 18px}.wbTitle{margin:0;font:500 18px/1.2 var(--font-tile);letter-spacing:-.18px;color:var(--text);white-space:nowrap}.wbIcon{display:block;flex:none;width:var(--wb-icon,24px);height:var(--wb-icon,24px);fill:currentColor;pointer-events:none}.wbTile{display:flex;align-items:center;gap:12px;min-width:0;min-height:var(--tile-min);box-sizing:border-box;padding:var(--inset);border:0;border-radius:var(--r-tile);background:transparent;color:inherit;font:inherit;text-align:start}.wb button.wbTile{border-radius:var(--r-tile)!important;cursor:pointer;transition:background-color .15s ease,box-shadow .15s ease}.wb button.wbTile:hover{background:var(--tile);box-shadow:inset 0 0 0 .2px var(--line),inset 0 -.4px 0 var(--line)}.wb button.wbTile:focus-visible{outline:2px solid var(--primary)!important;outline-offset:2px!important}.wbChip{flex:none;display:grid;place-items:center;width:var(--chip-size);height:var(--chip-size);border-radius:var(--r-inner);background:var(--primary);color:var(--hc-on-accent);--wb-icon:24px}.wbChip.wbPlain{background:var(--icon-bg);color:var(--text)}.wbText{display:flex;flex-direction:column;justify-content:center;flex:1;min-width:0;align-self:stretch;overflow:hidden;white-space:nowrap}.wbName{font:600 14px/20px var(--font-tile);overflow:hidden;text-overflow:ellipsis}.wbSub{font:400 16px/1.15 var(--font);letter-spacing:-.32px;overflow:hidden;text-overflow:ellipsis}.wbCard.wbSquare{display:flex;flex-direction:column;gap:14px;aspect-ratio:1;--wb-k:1;box-sizing:border-box;padding:18px;border-radius:28px;overflow:hidden}.wbHead{display:flex;align-items:flex-start;gap:12px;min-width:0}.wbSquare .wbChip{width:40px;height:40px;border-radius:16px}.wbSquare .wbName{font-size:14px;line-height:1.4}.wbSquare .wbSub{font-size:16px}.wbVisual{position:relative;flex:1;min-height:0;display:flex;flex-direction:column;justify-content:center;gap:10px}.wbCard.wbSquare.wbDouble{aspect-ratio:520/252;--wb-k:.4846;border-radius:34px}.wbVisual>svg{display:block;width:100%;height:100%;min-height:0}.wbVisual svg text{font-family:var(--font-tile)}.wbValue{display:flex;align-items:flex-start;gap:2px;white-space:nowrap}.wbValue .wbNum{font:500 clamp(30px,calc(17.5cqw * var(--wb-k,1)),44px)/1 var(--font-tile);letter-spacing:-.02em;font-variant-numeric:tabular-nums}.wbValue .wbUnitV{font:300 clamp(13px,calc(7.1cqw * var(--wb-k,1)),18px)/1.25 var(--font-tile);color:var(--muted)}.wbScaleNote{display:flex;justify-content:space-between;color:var(--muted);font:400 clamp(10px,calc(4.4cqw * var(--wb-k,1)),12px)/1.3 var(--font)}.wbCard.wbSquare.wbHasBackdrop{position:relative;isolation:isolate}.wbBackdrop{position:absolute;top:0;right:0;bottom:0;left:0;z-index:0;overflow:hidden;border-radius:inherit;pointer-events:none}.wbBackdrop~*{position:relative;z-index:1}.wbGraph{position:relative;display:flex;flex-direction:column;justify-content:center;height:120px;box-sizing:border-box;padding:12px 16px;border-radius:10px 10px 18px 18px;background:var(--tile);overflow:hidden;--wb-scale-edge:var(--tile)}.wbChart{display:block;width:100%;height:100%;overflow:visible}.wbChart .wbLine{fill:none;stroke:var(--primary);stroke-width:1;stroke-linecap:round;stroke-linejoin:round}.wbChart .wbArea{fill:var(--primary);fill-opacity:.14}.wbChart .mvGrid{stroke:var(--divider,rgba(127,127,127,.25));stroke-width:1;vector-effect:non-scaling-stroke}.wbChart .wbBar{fill:var(--muted);opacity:.45}.wbChart .wbBar.wbNowBar{fill:var(--primary);opacity:1}.wbChart .wbGuide{stroke:var(--muted);stroke-width:1;stroke-dasharray:2 4}.wbChart text{fill:var(--muted);font:400 11px var(--font)}.wbGraphNote{display:flex;justify-content:space-between;gap:8px;color:var(--muted);font:400 12px/1.4 var(--font)}.wbDayChart{flex:1;min-height:0;display:grid;grid-template-columns:38px minmax(0,1fr);grid-template-rows:24px minmax(0,1fr) 22px;grid-template-areas:". sun" "y plot" ". x";column-gap:8px;color:var(--muted);font:400 11px/14px var(--font);font-variant-numeric:tabular-nums}.wbDcSun,.wbDcX,.wbDcY,.wbDcPlot{position:relative;min-width:0}.wbDcSun{grid-area:sun}.wbDcY{grid-area:y}.wbDcPlot{grid-area:plot}.wbDcX{grid-area:x}.wbDcSunMark,.wbDcX span{position:absolute;bottom:0;transform:translate(-50%);white-space:nowrap}.wbDcSunMark{display:flex;align-items:center;gap:2px;bottom:4px;--wb-icon:14px}.wbDcSunMark .wbIcon{fill:#fea916}.wbDcX span{top:4px;bottom:auto}.wbDcY span{position:absolute;right:0;transform:translateY(-50%);white-space:nowrap}.wbDcPlot svg{position:absolute;top:0;right:0;bottom:0;left:0;width:100%;height:100%;overflow:visible}.wbDcNight{fill:var(--page);opacity:.6}.wbDcGrid{stroke:var(--line);stroke-width:1}.wbDcSunLine{stroke:#fea916;stroke-width:1;stroke-dasharray:2 4;opacity:.7}.wbDcNow{stroke:var(--text);stroke-width:1;opacity:.4}.wbDcLine,.wbDcPast{fill:none;stroke:var(--primary);stroke-width:2.5;stroke-linecap:round;stroke-linejoin:round}.wbDcPast{stroke:var(--muted);stroke-width:2}.wbDcArea{fill:var(--primary);opacity:.14}.wbDcBar{position:absolute;bottom:0;min-height:3px;border-radius:4px 4px 1px 1px;background:var(--primary)}.wbDcDot{position:absolute;width:10px;height:10px;margin:-5px 0 0 -5px;border-radius:50%;background:var(--primary);box-shadow:0 0 0 2px var(--card)}.wbDcPeak{position:absolute;transform:translate(-50%,calc(-100% - 6px));color:var(--text);font-weight:500;white-space:nowrap}.wbDcNote{position:absolute;top:0;right:0;bottom:0;left:0;display:grid;place-items:center;padding:0 8px;text-align:center;color:var(--muted);font:400 13px/1.4 var(--font)}.wbOpen{flex:1;display:flex;flex-direction:column;gap:10px;padding:var(--inset);border-radius:28px;background:var(--tile);box-shadow:inset 0 0 0 .4px var(--hc-open-edge)}.wbOpenHead{display:flex;align-items:center;gap:12px}.wbBack{flex:none;display:grid;place-items:center;width:34px;height:34px;padding:0;border:0;border-radius:var(--r-fine);background:transparent;color:var(--text);cursor:pointer;--wb-icon:24px}.wb button.wbBack{border-radius:var(--r-fine)!important}.wbBack:hover{background:var(--hover)}.wbOpen .wbGraph{flex:1;height:auto;min-height:152.2px;background:var(--card);--wb-scale-edge:var(--tile)}.wbSegments{display:inline-flex;gap:0;padding:4px;border-radius:var(--r-inner);background:var(--page)}.wbSegments button{padding:4px 12px;border:0;border-radius:var(--r-fine);background:transparent;color:var(--muted);font:600 14px/20px var(--font-tile);cursor:pointer}.wb .wbSegments button{border-radius:var(--r-fine)!important;font-family:var(--font-tile)!important}.wbSegments button[aria-pressed=true]{background:var(--tile);color:var(--text)}.wbWx{position:relative;display:block;flex:none;width:40px;height:40px;border-radius:var(--r-inner);background:var(--icon-bg);overflow:hidden}.wbWx>svg,.wbWx>canvas{display:block;width:100%;height:100%}.wbWx>canvas{image-rendering:pixelated}.wbWx.wbS60{width:60px;height:60px;border-radius:20px}.wbWx.wbS90{width:90px;height:90px;border-radius:28px}.wb[data-style=smooth] :is(.wbWx,.wbSky):after{content:"";position:absolute;top:0;right:0;bottom:0;left:0;z-index:1;border-radius:inherit;pointer-events:none;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n' color-interpolation-filters='sRGB'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='1.3 0 0 0 -.15 1.3 0 0 0 -.15 1.3 0 0 0 -.15 0 0 0 0 1'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");background-size:140px 140px;mix-blend-mode:overlay;opacity:.3}.wbBaseRows{display:flex;flex-direction:column;gap:4px;width:100%}.wbBaseRow{display:flex;justify-content:space-between;gap:12px;color:var(--muted);font:400 14px/20px var(--font)}.wbBaseRow>span:last-child{color:var(--text);white-space:nowrap}.wbBaseRow>span:first-child{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.wbRadar{position:relative;flex:1;align-self:stretch;min-height:80px;border-radius:var(--r-inner);overflow:hidden;background-color:var(--tile);background-image:linear-gradient(color-mix(in srgb,var(--text) 7%,transparent) 1px,transparent 1px),linear-gradient(90deg,color-mix(in srgb,var(--text) 7%,transparent) 1px,transparent 1px);background-size:24px 24px;background-position:center}.wbRadarRing{position:absolute;left:50%;top:50%;width:64%;aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;box-shadow:0 0 0 1px color-mix(in srgb,var(--text) 20%,transparent)}.wbRadarRing:after{content:"";position:absolute;top:25%;right:25%;bottom:25%;left:25%;border-radius:50%;box-shadow:0 0 0 1px color-mix(in srgb,var(--text) 14%,transparent)}.wbRadarHome{position:absolute;left:50%;top:50%;width:10px;height:10px;margin:-5px 0 0 -5px;border-radius:50%;background:var(--primary);box-shadow:0 0 0 3px var(--tile)}.wbRadarMap,.wbRadarCam{background-image:none}.wbRadarLayer{position:absolute;top:0;right:0;bottom:0;left:0;overflow:hidden}.wbRadarLayer img{position:absolute;width:256px;height:256px;max-width:none;pointer-events:none}.wbRadarLayer[hidden]{display:none}.wbRadarRain{opacity:.85}.wbRadarMap .wbRadarHome{z-index:2}.wbRadarTime,.wbRadarCredit{position:absolute;z-index:2;white-space:nowrap}.wbRadarTime{left:8px;bottom:6px;padding:1px 6px;border-radius:8px;background:color-mix(in srgb,var(--tile) 78%,transparent);color:var(--text);font:600 11px/16px var(--font-tile)}.wbRadarTime:empty{display:none}.wbRadarCredit{right:6px;top:4px;max-width:calc(100% - 12px);overflow:hidden;text-overflow:ellipsis;color:var(--muted);font:400 9px/12px var(--font)}.wbRadarNote{position:absolute;top:0;right:0;bottom:0;left:0;z-index:2;display:grid;place-items:center;padding:0 12px;text-align:center;color:var(--muted);font:400 13px/1.4 var(--font)}.wbRadarCam img{position:absolute;top:0;right:0;bottom:0;left:0;width:100%;height:100%;object-fit:cover}.wbWx.wbLineIcon{display:grid;place-items:center;background:var(--tile);color:var(--text)}.wbWx.wbLineIcon>svg{width:64%;height:64%}.wbWx.wbClear,.wbWx.wbPartly{background:var(--wx-clear)}.wbWx.wbCloudy{background:var(--wx-cloudy)}.wbWx.wbRain,.wbWx.wbSnow{background:#969696}.wbWx.wbNight{background:var(--wx-night)}.wbWx .wbBright{fill:var(--wx-cloud-bright)}.wbWx .wbCloudLight{fill:var(--wx-cloudy)}.wbWx .wbAccent{fill:var(--primary)}.wbWx :is(.wbSunDisc,.wbMoonPath,.wbBright,.wbCloudLight,.wbDrop,.wbFlake,.wbTwinkle){transform-box:fill-box;transform-origin:center}.wbMotion .wbWx .wbSunDisc{animation:wxBreathe 3.6s ease-in-out infinite}.wbMotion .wbWx .wbMoonPath{animation:wxBob 5.2s ease-in-out infinite}.wbMotion .wbWx :is(.wbBright,.wbCloudLight){animation:wxDrift 6.4s ease-in-out infinite}.wbMotion .wbWx .wbDrop{animation:wxFall .95s linear infinite}.wbMotion .wbWx .wbFlake{animation:wxSnow 3.2s linear infinite}.wbMotion .wbWx .wbTwinkle{animation:wxTwinkle 2.4s ease-in-out infinite}.wbCard.wbWeather{position:relative;display:flex;flex-direction:column;gap:12px;padding:18px}.wbClosed{display:contents}.wbWeather.wbIsOpen .wbClosed{visibility:hidden}.wbWeather .wbOpen{position:absolute;top:10px;right:10px;bottom:10px;left:10px;min-height:0}.wbWeather .wbOpen .wbGraph{min-height:0;padding:14px 16px 12px 12px}.wbDayTabs{display:flex}.wbNow{display:flex;align-items:flex-start;justify-content:space-between;gap:16px}.wbCurrent{display:flex;align-items:flex-start;gap:16px;min-width:0}.wb button.wbOpenPage{padding:0;border:0;border-radius:var(--r-tile)!important;background:none;color:inherit;font:inherit;text-align:start;cursor:pointer}.wb button.wbOpenPage:focus-visible{outline:2px solid var(--primary)!important;outline-offset:4px!important}.wbTempBlock{display:flex;flex-direction:column;gap:4px;min-width:0}.wbTemp{display:flex;align-items:flex-start;gap:2px;white-space:nowrap}.wbDeg{font:500 64px/1 var(--font-tile);letter-spacing:-1.28px}.wbUnit,.wbRange{font:300 24px/1.25 var(--font-tile);white-space:nowrap}.wbPlace{color:var(--muted);font:600 14px/20px var(--font-tile);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.wbCondition{flex:none;align-self:stretch;display:flex;flex-direction:column;justify-content:space-between;padding:10px 16px;border-radius:var(--r-tile);background:var(--tile)}.wbCondName{font:400 18px/1.2 var(--font);letter-spacing:-.18px;white-space:nowrap}.wbColumns{display:flex;height:185px;border-radius:28px;overflow:hidden}.wbColumn{flex:1 0 0;min-width:0;display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:16px 0;border:0;border-radius:var(--r-tile);background:var(--tile);color:var(--text);font:inherit;cursor:pointer}.wb button.wbColumn{border-radius:var(--r-tile)!important}.wbColumn:hover{background:var(--hover);box-shadow:inset 0 0 0 .4px var(--line)}.wb button.wbColumn:focus-visible{outline:2px solid var(--primary)!important;outline-offset:-2px!important}.wbDay{font:400 14px/1.4 var(--font);white-space:nowrap}.wbTemps{display:flex;flex-direction:column;align-items:center;gap:8px}.wbHi{font:400 18px/20px var(--font-tile)}.wbLo{color:var(--muted);font:400 18px/1.2 var(--font);letter-spacing:-.18px}.wbAsNow{display:none}.wbHalves{display:none;grid-template-columns:repeat(2,minmax(0,1fr))}.wbNextHours{display:none;justify-content:space-between;align-items:center;gap:8px;min-width:0}.wbHour{display:flex;flex-direction:column;align-items:center;gap:8px;min-width:0}.wbHourTime{color:var(--muted);font:400 14px/20px var(--font);white-space:nowrap}.wbHourTemp{font:400 18px/20px var(--font-tile);white-space:nowrap}.wbHour .wbWx.wbS40{width:40px;height:40px;border-radius:16px}.wbSummary{position:relative;flex:1 1 0;min-height:0;margin-top:-12px;container:wbsum/size}.wbSummaryText{position:absolute;top:12px;left:0;right:0;margin:0;color:var(--text);font:400 16px/22px var(--font);display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden}@container wbsum (height < 56px){.wbSummaryText{-webkit-line-clamp:1}}@container wbsum (height < 34px){.wbSummaryText{display:none}}@container wb-card (width < 480px){.wbColumn .wbWx.wbS60{width:48px;height:48px;border-radius:16px}}@container wb-card (width < 400px){.wbCard.wbWeather{gap:16px;padding:18px 18px 10px}.wbWeather .wbWx.wbS90{width:60px;height:60px;border-radius:20px}.wbDeg{font-size:46px;letter-spacing:-.92px}.wbRange{font-size:20px}.wbCondition{align-self:flex-start;gap:0;border-radius:28px}.wbColumn .wbWx.wbS60{width:40px;height:40px;border-radius:14px}.wbWeather .wbDcX .wbMinor{display:none}}@container wb-card (width < 280px){.wbHalves{grid-template-columns:1fr}}.wbCard.wbHourly{flex:1}.wbTabs{padding:0 18px}.wbStripScroll{flex:1;min-height:160px;display:flex;overflow-x:auto;overflow-y:hidden;scrollbar-width:none;border-radius:var(--r-tile);-webkit-user-select:none;user-select:none}.wbStripScroll::-webkit-scrollbar{display:none}.wbStripScroll.wbDragging{cursor:grabbing}.wbStrip{flex:none;display:flex;flex-direction:column;gap:8px;min-width:100%;box-sizing:border-box;padding:0 10px}.wbRow{position:relative;flex:none}.wbTimes{height:20px}.wbValues{height:44px}.wbMark{position:absolute;top:0;display:flex;flex-direction:column;align-items:center;transform:translate(-50%);white-space:nowrap}.wbMark.wbFirst{align-items:flex-start;transform:none}.wbTimes .wbMark{font:400 14px/20px var(--font);font-variant-numeric:tabular-nums}.wbTimes .wbMark.wbFirst{font:600 14px/20px var(--font-tile)}.wbSky{position:relative;flex:1;min-height:72px;border-radius:var(--r-inner);overflow:hidden}.wbStripScroll.wbPaged{container-type:inline-size;scroll-snap-type:x mandatory;overscroll-behavior-x:contain}.wbStripScroll.wbPaged.wbHeld{scroll-snap-type:none}.wbPaged .wbStrip{position:relative;min-width:0;padding:0}.wbSnap{position:absolute;top:0;width:1px;height:1px;scroll-snap-align:start;pointer-events:none}.wbMark.wbLast{align-items:flex-end;transform:translate(-100%)}.wbPaged .wbTimes .wbMark.wbFirst{font:400 14px/20px var(--font)}.wbPaged .wbTimes .wbMark.wbNowMark{font:600 14px/20px var(--font-tile)}.wbSky .wbPast{position:absolute;top:0;bottom:0;left:0;background:var(--card);opacity:.45;pointer-events:none}.wbSky .wbNowLine{position:absolute;top:0;bottom:0;width:2px;margin-left:-1px;background:var(--text);opacity:.55;pointer-events:none}.wbSky.wbLineSky{background:var(--tile);color:var(--text)}.wbLineArt{position:absolute;top:0;right:0;bottom:0;left:0;width:100%;height:100%;overflow:visible}.wbLineArt .wbLineArc{fill:none;stroke:var(--text);stroke-width:1.5;stroke-linejoin:round;vector-effect:non-scaling-stroke;opacity:.7}.wbLineArt .wbLineHorizon{stroke:var(--text);stroke-width:1;vector-effect:non-scaling-stroke;opacity:.35}.wbLineArt .wbLineNight{fill:var(--text);opacity:.07}.wbLineArt .wbLineEdge{stroke:var(--text);stroke-width:1;vector-effect:non-scaling-stroke;opacity:.3}.wbLineTime{position:absolute;top:calc(80% + 4px);transform:translate(-50%);color:var(--muted);font:400 11px/14px var(--font);font-variant-numeric:tabular-nums;white-space:nowrap;pointer-events:none}.wbLineNow{position:absolute;width:26px;height:26px;transform:translate(-50%,-50%);border-radius:50%;background:var(--tile);pointer-events:none}.wbLineNow>svg,.wbLineGlyph>svg{display:block;width:100%;height:100%}.wbLineGlyph{position:absolute;top:calc(50% - 14px);width:28px;height:28px;transform:translate(-50%);pointer-events:none}.wbLineGlyph.wbFirst{transform:none}.wbLineGlyph.wbLast{transform:translate(-100%)}.wbSky .wbMidnight{position:absolute;top:0;bottom:0;width:0;border-left:1.5px dashed var(--text);opacity:.5;pointer-events:none}.wbDays{position:absolute;top:36px;left:0;z-index:1;display:flex;pointer-events:none}.wbDaySpan{flex:none;min-width:0}.wbDayName{position:sticky;left:8px;margin-left:8px;height:26px;min-height:0;padding:0 10px;border:0;background:color-mix(in srgb,var(--card) 82%,transparent);color:var(--text);font:600 13px/26px var(--font-tile);white-space:nowrap;cursor:pointer;pointer-events:auto}.wb .wbDayName{border-radius:13px!important;font-family:var(--font-tile)!important}.wbViews button{padding:2px 10px;font-size:13px}.wbBars .wbDayBars{flex:1 1 0;min-height:160px;display:flex;flex-direction:column;padding:0 18px;overflow-y:auto;overscroll-behavior:contain;scrollbar-width:thin}.wbBars.wbTabbed .wbDayBars{min-height:206px}.wbDayBar{flex:1 0 auto;display:grid;grid-template-columns:minmax(56px,auto) 40px 36px minmax(0,1fr) 36px;align-items:center;column-gap:12px;min-height:48px;box-shadow:inset 0 -.4px 0 var(--line)}.wbDayBar:last-child{box-shadow:none}.wbRangeDay{color:var(--text);font:600 14px/20px var(--font-tile);white-space:nowrap}.wbRangeLo{color:var(--muted);text-align:right;font:400 16px/20px var(--font);font-variant-numeric:tabular-nums}.wbRangeHi{color:var(--text);text-align:right;font:400 16px/20px var(--font-tile);font-variant-numeric:tabular-nums}.wbRangeTrack{position:relative;height:6px;border-radius:3px;background:var(--tile)}.wbRangeFill{position:absolute;top:0;right:0;bottom:0;left:0;border-radius:3px}.wbRangeNow{position:absolute;top:50%;width:10px;height:10px;margin:-5px 0 0 -5px;border-radius:50%;background:#fff;box-shadow:0 0 0 2px var(--card)}.wbSkyArt{position:absolute;top:0;height:100%}.wbSkyArt>canvas{display:block;width:100%;height:100%}.wbSkyArt>canvas.wbPixels{image-rendering:pixelated}.wbPrimaryV{font:400 18px/20px var(--font-tile);font-variant-numeric:tabular-nums}.wbSecondary{min-height:20px;color:var(--muted);font:400 15px/20px var(--font)}@container wb-card (width < 480px){.wbHourly :is(.wbHeader,.wbTabs){padding:0 8px}.wbBars .wbDayBars{padding:0 8px;min-height:380px}.wbBars.wbTabbed .wbDayBars{min-height:426px}.wbDayBar{column-gap:8px}.wbStripScroll{min-height:380px}}.wbSunSky{flex:1;min-height:0;display:flex;border-radius:16px;overflow:hidden;transition:background 1s ease}.wbSunSky svg{display:block;width:100%;height:100%;overflow:visible}.wbSunPath{fill:none;stroke:var(--wb-sun-line);stroke-opacity:.4;stroke-width:28.3}.wbHorizon{stroke:var(--wb-sun-line);stroke-opacity:.3;stroke-width:1}.wbSunTime{fill:var(--wb-sun-line);font-size:13px;font-weight:600;text-anchor:middle}.wbSunTime.wbNoon{dominant-baseline:central}.wbSunTile .wbZone{display:block}.wbSunZone{position:absolute;top:0;right:0;bottom:0;left:0;color:#fff;transition:background 1s ease}.wbSunTrack{position:absolute;top:0;right:0;bottom:0;left:0;width:100%;height:100%;display:block}.wbSunBand{fill:#fff;fill-opacity:.1}.wbSunBand.wbSunDay{fill-opacity:.14}.wbSunBand.wbSunDone{fill-opacity:.85}.wbSunDot{fill:#ffd84a}.wbSunDot.wbSunNight{fill:#9aa3c7}.wbSunCount{position:absolute;top:22px;right:22px;bottom:22px;left:22px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;padding-bottom:14px}.wbSunLeft{font:500 clamp(28px,calc(16cqw * var(--wb-k,1)),36px)/1.1 var(--font-tile);letter-spacing:-.02em;font-variant-numeric:tabular-nums;white-space:nowrap}.wbSunWord{font:400 13px/18px var(--font);opacity:.85}.wbSunAt{position:absolute;bottom:32px;font:500 12px/16px var(--font);opacity:.85;font-variant-numeric:tabular-nums}.wbSunRise{left:32px}.wbSunSet{right:32px}.wbMoonBox{flex:1;min-height:0;display:flex;justify-content:center}.wbMoonArt{display:block;flex:none;width:auto;height:100%;max-width:100%}.wbMoonCaption{gap:8px}.wbMoonCaption span:first-child{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.wbMoonCaption span:last-child{flex:none}.wbMaria{fill:#7d7d78}.wbCrater{fill:#00000017}.wbRays{stroke:#fff;stroke-width:1.2;stroke-linecap:round;opacity:.16}.wbBrightSpots{fill:#fff;opacity:.25}.wbBrightCenter{fill:#f6f6f2;opacity:.75}.wbMottle{opacity:.3;mix-blend-mode:multiply}.wbGrain{opacity:.12;mix-blend-mode:multiply}.wbMoonNight{fill:#0a0a0ebf}.wbWind .wbVisual>svg{overflow:visible}.wbTick{stroke:var(--muted);stroke-width:2.5;stroke-linecap:round}.wbTick.wbMajor{stroke:var(--text);stroke-width:3}.wbLetter{fill:var(--muted);font-size:15px;font-weight:600;text-anchor:middle;dominant-baseline:central}.wbLetter.wbNorth{fill:var(--text)}.wbMarker{fill:var(--primary)}.wbDisc{fill:var(--text)}.wbSpeed{fill:var(--card);font-size:34px;font-weight:500;letter-spacing:-.5px;text-anchor:middle;dominant-baseline:central}.wbSpeedUnit{fill:var(--card);font-size:12px;font-weight:600;text-anchor:middle;dominant-baseline:central;opacity:.7}.wbWater{position:absolute;left:0;right:0;bottom:0;transition:height 1.2s ease}.wbWater .wbBody{position:absolute;top:0;right:0;bottom:0;left:0;background:linear-gradient(180deg,#b2e5fc2e,#81d4fa52,#4fc3f76b 70%,#03a9f48c);-webkit-mask-image:linear-gradient(180deg,transparent,#000 26px);mask-image:linear-gradient(180deg,transparent,#000 26px)}.wbWater .wbMist{position:absolute;left:-10%;right:-10%;bottom:calc(100% - 26px);height:60px;background:radial-gradient(ellipse at 50% 100%,#b2e5fc4d,#b2e5fc00 70%);filter:blur(8px)}.wbWater .wbHaze{position:absolute;width:80%;height:45%;border-radius:50%;background:radial-gradient(closest-side,#ffffff38,#fff0);filter:blur(10px);animation:wbDrift 16s ease-in-out infinite alternate}.wbWater .wbHaze.wbOne{left:-15%;top:8%}.wbWater .wbHaze.wbTwo{right:-20%;top:40%;animation-duration:21s;animation-direction:alternate-reverse}@keyframes wbDrift{0%{transform:translate(-12%)}to{transform:translate(18%)}}.wbWaterValue{flex:1;display:flex;align-items:flex-end}.wbSea{position:relative;flex:1;min-height:0;border-radius:16px;overflow:hidden;--wb-sea-inset:clamp(8.88px,calc(4.76cqw * var(--wb-k,1)),12px)}.wbSeaArt{position:absolute;top:0;right:0;bottom:0;left:0;display:block;width:100%;height:100%;image-rendering:pixelated}.wbSeaFact{position:absolute;top:clamp(7px,calc(3.97cqw * var(--wb-k,1)),10px);inset-inline:var(--wb-sea-inset);color:#26221e;font:600 clamp(9.44px,calc(5.47cqw * var(--wb-k,1)),13.78px)/1.23 var(--font-tile)}.wbSeaValue{position:absolute;bottom:var(--wb-sea-inset);inset-inline-start:var(--wb-sea-inset);color:#fff;text-shadow:0 0 2px rgba(0,0,0,.6),0 1px 3px rgba(0,0,0,.5)}.wbSeaValue .wbUnitV{color:inherit}.wbVu{display:block;width:100%;height:100%;min-height:0;overflow:visible}.wbVuZone{fill:none;stroke-width:12.3;stroke-linecap:butt}.wbVuTick{stroke:var(--muted);stroke-width:.95;stroke-linecap:round}.wbVuTick.wbMajor{stroke:var(--text);stroke-width:1.9}.wbVisual svg text.wbVuLabel{fill:var(--muted);font-family:"Alfarn",var(--font-tile);font-size:18.9px;font-weight:600;letter-spacing:.08em;text-anchor:middle;dominant-baseline:central}.wbVuNeedle{transform-box:view-box;transform-origin:100px 130px;transform:rotate(var(--wb-angle));animation:wbSwing 1.4s cubic-bezier(.3,1.6,.5,1);transition:transform 1s cubic-bezier(.3,1.6,.5,1)}.wbVuNeedle line{stroke:#e0574d;stroke-width:2;stroke-linecap:round}@keyframes wbSwing{0%{transform:rotate(-48deg)}}.wbVuHousing{fill:var(--tile)}.wbVuValue{fill:var(--text);font-size:30.2px;font-weight:600;text-anchor:middle;dominant-baseline:central}@media (prefers-reduced-motion:reduce){.wbWater .wbHaze,.wbVuNeedle{animation:none}}.wbTapeRow{flex:1;min-height:0;display:flex;align-items:stretch;gap:8px}.wbTapeValue{flex:1;display:flex;flex-direction:column;justify-content:center;min-width:0}.wbTapeUnit{color:var(--muted);font:300 clamp(13px,7.1cqw,18px)/1.25 var(--font-tile)}.wbTape{flex:none;width:40%;height:100%}.wbTapeTick{stroke:var(--text);stroke-width:2;stroke-linecap:round}.wbTapeLabel{fill:var(--text);font-size:15px;dominant-baseline:central}.wbTapeEnd{fill:var(--muted);font-size:14px;font-weight:600;text-anchor:middle;dominant-baseline:central}.wbTapeMarker{stroke:#e0574d;stroke-width:4;stroke-linecap:round}.wbCompare{flex:1;min-height:0;display:grid;grid-template-columns:minmax(0,1fr) calc(50% - 28px * var(--wb-k));grid-template-rows:minmax(0,1fr);gap:16px;align-items:stretch}.wbCompareText{display:flex;flex-direction:column;justify-content:flex-end;gap:4px;min-width:0}.wbCompareNumber{font:500 calc(26.4cqw * var(--wb-k)) / 1 var(--font-tile);letter-spacing:-.02em;white-space:nowrap}.wbCompareWords{color:var(--muted);font:300 clamp(14px,calc(7.1cqw * var(--wb-k)),18px) / 1.25 var(--font-tile)}.wbCompareTemps{margin-top:6px;font:400 clamp(12px,calc(5.6cqw * var(--wb-k)),14px) / 1.4 var(--font)}.wbTrend{position:relative;width:100%;height:100%;min-height:0}.wbTrendPlot{position:absolute;top:22px;right:0;bottom:24px;left:0}.wbTrendPlot svg{position:absolute;top:0;right:0;bottom:0;left:0;width:100%;height:100%;overflow:visible}.wbTrendLine{fill:none;stroke:var(--text);stroke-width:2;stroke-linejoin:round;stroke-linecap:round;opacity:.8}.wbTrendDot{position:absolute;width:7px;height:7px;margin:-3.5px 0 0 -3.5px;border-radius:50%;background:var(--card);box-shadow:0 0 0 2px var(--text)}.wbTrendDot.wbToday{width:11px;height:11px;margin:-5.5px 0 0 -5.5px;background:var(--primary);box-shadow:0 0 0 3px var(--card)}.wbAvgValue{position:absolute;transform:translate(-50%,calc(-100% - 8px));color:var(--muted);font:400 10px/1 var(--font-tile);white-space:nowrap}.wbAvgValue.wbToday{color:var(--text);font-size:12px;font-weight:600}.wbTrendAvg{position:absolute;right:0;transform:translateY(4px);color:var(--muted);font:400 10px/1 var(--font-tile)}.wbTrendDays{position:absolute;left:0;right:0;bottom:0;height:16px}.wbAvgDay{position:absolute;bottom:0;transform:translate(-50%);color:var(--muted);font:400 11px/16px var(--font-tile)}.wbAvgDay.wbToday{color:var(--text);font-weight:600}.wbAvgLine{stroke:var(--text);stroke-width:1;stroke-dasharray:3 4;opacity:.6}.wbCard.wbHc.wbAqOpen{padding:var(--inset);min-height:243px}.wbAqTiles{display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}@container wb-card (width < 280px){.wbAqTiles{grid-template-columns:1fr}}.wbAq .wbGraph{gap:10px}.wbScale{position:relative;height:4px;border-radius:9999px}.wbScale i{position:absolute;top:50%;box-sizing:content-box;width:10px;height:10px;border-radius:50%;background-color:var(--text);border:2px solid var(--wb-scale-edge);transform:translate(-50%,-50%)}.wbZoned{gap:14px}.wbZone{position:relative;flex:none;height:198px;display:flex;align-items:center;justify-content:center;border-radius:16px;overflow:hidden}.wbCallouts{display:none;flex-direction:column;gap:4px;margin-top:-6px}.wbCallout{display:flex;justify-content:space-between;gap:12px;color:var(--muted);font:400 14px/20px var(--font)}.wbCallout>span:first-child{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.wbCallout>span:last-child{flex:none;color:var(--text);white-space:nowrap}.wbZone>.wbSunSky{flex:1;align-self:stretch;border-radius:0}.wbZone>.wbMoonBox{flex:none;height:150px}.wbBase .wbZone{align-items:flex-end;justify-content:flex-start}.wbZone>.wbTapeRow{align-self:stretch;height:100%}.wbItem[data-xl] .wbCallouts{display:flex}.wbUv .wbZone{display:block}.wbUvArt{position:absolute;top:0;right:0;bottom:0;left:0;width:100%;height:100%;display:block}.wbUvBig{position:absolute;right:0;bottom:0;display:flex;flex-direction:column;align-items:flex-end}.wbUvNum{font:500 64px/.9 var(--font-tile);letter-spacing:-.03em;color:var(--text);font-variant-numeric:tabular-nums}.wbUvWord{margin-top:6px;font:400 14px/20px var(--font);color:var(--muted)}.wbAqSmile .wbZone{display:block}.wbAqFill{position:absolute;top:0;right:0;bottom:0;left:0;color:#fff}.wbAqFace{position:absolute;left:12px;top:12px;width:min(140px,calc(100% - 60px));height:auto;aspect-ratio:1;fill:none;stroke:currentColor;stroke-width:3.4;stroke-linecap:round;stroke-linejoin:round}.wbAqFace .wbAqEyes{stroke-width:5}.wbAqBig{position:absolute;right:14px;bottom:12px;display:flex;flex-direction:column;align-items:flex-end}.wbAqNum{font:500 56px/.9 var(--font-tile);letter-spacing:-.03em;font-variant-numeric:tabular-nums}.wbAqUnit{margin-top:4px;font:500 14px/20px var(--font)}.wbPollenAir{position:absolute;top:0;right:0;bottom:62px;left:0;overflow:hidden;pointer-events:none}.wbFloat{position:absolute;left:-12%;animation:wbFloat linear infinite}.wbBob{display:block;animation:wbBob ease-in-out infinite alternate}@keyframes wbFloat{0%{left:-12%}to{left:106%}}@keyframes wbBob{0%{transform:translateY(-6px) rotate(-14deg)}to{transform:translateY(8px) rotate(16deg)}}.wbFloat svg{display:block}.wbSeed svg{width:calc(20px * var(--s));height:calc(28px * var(--s))}.wbGrain svg{width:calc(10px * var(--s));height:calc(10px * var(--s))}.wbStem svg{width:calc(9px * var(--s));height:calc(26px * var(--s))}.wbSeed{color:var(--text);opacity:.7}.wbGrain{color:#e9c46a;opacity:.85}.wbStem{color:#a3b18a;opacity:.75}#app.light .wbGrain{color:#c99a1e}#app.light .wbStem{color:#7d8c5f}@media (prefers-reduced-motion:reduce){.wbFloat,.wbBob{animation:none}.wbFloat{left:var(--x)}}.wbPush{display:block;transition:transform .35s cubic-bezier(.2,.8,.3,1)}.wbCallout.wbAdvice>span:first-child{color:var(--text)}.wbCard.wbSquare.wbGraphCard{height:100%;min-height:0}.wbGraphCard .wbHead .wbBack{margin:-4px -6px 0 auto}.wbGraphCard .wbRangeBtn{align-self:flex-start;display:inline-flex;align-items:center;gap:6px;max-width:100%;height:32px;padding:0 8px 0 10px;border:0;border-radius:12px;background:var(--tile);box-shadow:var(--hc-hair-all);color:var(--text);font:600 12px/16px var(--font-tile);cursor:pointer}.wb button.wbRangeBtn{border-radius:12px!important}.wbRangeBtn>span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.wbRangeBtn .wbIcon{flex:none;width:16px;height:16px;fill:currentColor}.wbRangeBtn[aria-expanded=true]{background:var(--bright);color:var(--on-bright)}.wbItem:has(.wbRangePick){position:relative;z-index:30}.wbRangePick{position:absolute;top:116px;left:18px;z-index:30;display:flex;flex-direction:column;gap:12px;width:248px;box-sizing:border-box;padding:12px;border-radius:24px;background:var(--card);box-shadow:var(--hc-hair-all),0 18px 40px #00000059}.wbRangePick.wbPickRight{left:auto;right:18px}.wbRangePresets{display:flex;flex-direction:column;gap:2px}.wb .wbRangePreset{height:32px;padding:0 12px;border:0;border-radius:12px!important;background:transparent;color:var(--text);font:400 14px/20px var(--font);text-align:left;cursor:pointer}.wb .wbRangePreset:hover{background:var(--tile)}.wb .wbRangePreset[aria-pressed=true]{background:var(--bright);color:var(--on-bright);font-weight:600}.wbRangeDates{display:grid;grid-template-columns:1fr 1fr;gap:8px;padding-top:12px;box-shadow:inset 0 .4px 0 var(--line)}.wbRangeDates label{display:grid;gap:4px;min-width:0;color:var(--muted);font:400 12px/16px var(--font)}.wbRangeDates input{width:100%;min-width:0;height:32px;box-sizing:border-box;padding:0 6px;border:0;border-radius:12px;background:var(--tile);box-shadow:var(--hc-hair-all);color:var(--text);font:400 12px/16px var(--font);color-scheme:inherit}.wb .wbRangeApply{height:32px;padding:0 14px;border:0;border-radius:999px!important;background:var(--bright);color:var(--on-bright);font:600 12px/16px var(--font-tile);cursor:pointer}.wbGraphCard .wbGraph{flex:1;height:auto;min-height:0}.wb.wbPopup{position:fixed;top:0;right:0;bottom:0;left:0;z-index:180;display:grid;place-items:center;padding:16px;background:#00000073;overscroll-behavior:contain;container-type:normal}.wb.wbPopup[hidden]{display:none}.wbPopupBox{position:relative;width:520px;max-width:100%}.wbPopup .wbCard.wbSquare.wbGraphCard{height:auto;aspect-ratio:auto;box-shadow:var(--hc-hair-all)}.wbPopup .wbGraphCard .wbGraph{flex:none;height:auto}@media (max-width:620px){.wb.wbPopup{place-items:end stretch;padding:0}.wbPopupBox{width:100%}.wbPopup .wbCard.wbSquare.wbGraphCard{border-radius:28px 28px 0 0}}`, Gm = '#app .mvPv{position:relative;transform:perspective(var(--pv-persp)) rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg)) scale(var(--sc,1));transition:transform var(--pv-ret) var(--pv-ease)}#app .mvPv.mvMoving{transition:transform 70ms linear}#app .mvPv:after{content:"";position:absolute;top:0;right:0;bottom:0;left:0;border-radius:inherit;pointer-events:none;opacity:0;mix-blend-mode:soft-light;background:radial-gradient(circle at var(--mx,50%) var(--my,50%),rgba(255,255,255,var(--pv-shine)),transparent var(--pv-size));transition:opacity var(--pv-ret) ease}#app .mvPv.mvLit:after{opacity:1}#app .tfBar{--mv-c:var(--light-soft,var(--primary));transform-origin:center;transition:box-shadow var(--ab-out) var(--ab-ease),transform var(--ab-out) var(--ab-ease)}#app .tfBar.mvHover{box-shadow:0 0 var(--ab-blur) var(--ab-spread) color-mix(in srgb,var(--mv-c) var(--ab-str),transparent);transition-duration:var(--ab-in)}#app .tfBar.mvHold{box-shadow:0 0 var(--ab-blur2) var(--ab-spread2) color-mix(in srgb,var(--mv-c) var(--ab-str2),transparent);transform:var(--ab-grow);transition-duration:var(--ab-in)}#app :is(button.tfIcon,.tfBack,.tfEditChip,.tfTrayBtn,[data-wb=graph-close])>:is(svg,ha-icon,ha-state-icon,span){transition:scale var(--ih-dur) var(--ih-ease)}@media (hover:hover){#app :is(button.tfIcon,.tfBack,.tfEditChip,.tfTrayBtn,[data-wb=graph-close]):hover>:is(svg,ha-icon,ha-state-icon,span){scale:var(--ih-s)}#app :is(button.tfIcon,.tfBack,.tfEditChip,.tfTrayBtn,[data-wb=graph-close]):hover:before{opacity:1}}:where(#app button.tfIcon,#app .tfBack,#app .tfEditChip,#app .tfTrayBtn,#app [data-wb=graph-close]){position:relative}#app :is(button.tfIcon,.tfBack,.tfEditChip,.tfTrayBtn,[data-wb=graph-close]):before{content:"";position:absolute;top:0;right:0;bottom:0;left:0;border-radius:inherit;pointer-events:none;background:color-mix(in srgb,currentColor var(--ih-tint),transparent);opacity:0;transition:opacity var(--ih-dur) var(--ih-ease)}#app :is(button.tfIcon,.tfBack,.tfEditChip,.tfTrayBtn,[data-wb=graph-close]):active>:is(svg,ha-icon,ha-state-icon,span){scale:var(--ih-p)}#app .mvSegInd{position:absolute;z-index:0;pointer-events:none}#app .mvSegMoving>button{position:relative;z-index:1;background-color:transparent!important;box-shadow:none!important;transition:none!important}#app .tfMoreBackdrop{-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px)}#app .toast.tfToast{min-height:58px;box-sizing:border-box;padding:9px 18px 9px 9px;gap:14px;border-radius:29px;font-size:18px;line-height:1.2}#app .toast .mvTick{display:grid;place-items:center;flex:none;width:40px;height:40px;border-radius:var(--r-inner);background:var(--mv-ok);color:#fff}#app .toast .mvTick svg{width:26px;height:26px;fill:none;stroke:currentColor;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}#app .toast .mvToastText{font-weight:600}#app .toast .toastAction{font-size:16px;margin-left:2px}#app .mvGrid{stroke:var(--divider,rgba(127,127,127,.25));stroke-width:1;vector-effect:non-scaling-stroke}#app{--ol-l:68%;--mv-ok:#4cc38a}#app.light{--ol-l:48%;--mv-ok:#1f7a4d}#app .tfAreaPanel:has(>.mvEdge){isolation:isolate;position:relative}#app .tfRoomTile.tfBoardItem:has(>.mvEdge){isolation:isolate}#app .mvEdge,#app .mvEdgeFill{position:absolute;top:0;right:0;bottom:0;left:0;border-radius:inherit;pointer-events:none;transition:opacity var(--ol-in) ease-out}#app .mvEdgeFill{z-index:-1;background:hsl(var(--ol-h) 97% var(--ol-l));mix-blend-mode:soft-light;opacity:clamp(0,calc(var(--ol-fill) * (var(--edge-proximity,0) - var(--ol-csens)) / (100 - var(--ol-csens))),var(--ol-fill));-webkit-mask-image:conic-gradient(from var(--cursor-angle,45deg) at center,transparent 5%,black 15%,black 85%,transparent 95%);mask-image:conic-gradient(from var(--cursor-angle,45deg) at center,transparent 5%,black 15%,black 85%,transparent 95%)}#app .mvEdge{z-index:5}#app .mvEdge:before{content:"";position:absolute;top:0;right:0;bottom:0;left:0;border-radius:inherit;box-shadow:inset 0 0 0 .8px hsl(var(--ol-h) 97% var(--ol-l));opacity:clamp(0,calc(var(--ol-border) * (var(--edge-proximity,0) - var(--ol-csens)) / (100 - var(--ol-csens))),var(--ol-border));-webkit-mask-image:conic-gradient(from var(--cursor-angle,45deg) at center,black calc(var(--ol-cone) * 1%),transparent calc((var(--ol-cone) + 15) * 1%),transparent calc((100 - var(--ol-cone) - 15) * 1%),black calc((100 - var(--ol-cone)) * 1%));mask-image:conic-gradient(from var(--cursor-angle,45deg) at center,black calc(var(--ol-cone) * 1%),transparent calc((var(--ol-cone) + 15) * 1%),transparent calc((100 - var(--ol-cone) - 15) * 1%),black calc((100 - var(--ol-cone)) * 1%))}#app .mvEdge>i{position:absolute;top:-19.2px;right:-19.2px;bottom:-19.2px;left:-19.2px;border-radius:inherit;mix-blend-mode:plus-lighter;opacity:clamp(0,calc(var(--ol-glow) * (var(--edge-proximity,0) - var(--ol-esens)) / (100 - var(--ol-esens))),var(--ol-glow));-webkit-mask-image:conic-gradient(from var(--cursor-angle,45deg) at center,black 2.5%,transparent 10%,transparent 90%,black 97.5%);mask-image:conic-gradient(from var(--cursor-angle,45deg) at center,black 2.5%,transparent 10%,transparent 90%,black 97.5%)}#app .mvEdge>i:before{content:"";position:absolute;top:19.2px;right:19.2px;bottom:19.2px;left:19.2px;border-radius:inherit;--s:var(--ol-size);box-shadow:inset 0 0 0 .8px hsl(var(--ol-h) 97% var(--ol-l) / 60%),inset 0 0 calc(2.4px*var(--s)) 0 hsl(var(--ol-h) 97% var(--ol-l) / 40%),inset 0 0 calc(6.4px*var(--s)) 0 hsl(var(--ol-h) 97% var(--ol-l) / 30%),inset 0 0 calc(12.8px*var(--s)) 0 hsl(var(--ol-h) 97% var(--ol-l) / 20%),0 0 calc(2.4px*var(--s)) 0 hsl(var(--ol-h) 97% var(--ol-l) / 40%),0 0 calc(6.4px*var(--s)) 0 hsl(var(--ol-h) 97% var(--ol-l) / 30%),0 0 calc(12.8px*var(--s)) 0 hsl(var(--ol-h) 97% var(--ol-l) / 20%),0 0 calc(22.4px*var(--s)) calc(1.6px*var(--s)) hsl(var(--ol-h) 97% var(--ol-l) / 10%)}#app :not(.mvLitEdge)>:is(.mvEdge,.mvEdgeFill){opacity:0;transition:opacity var(--ol-out) ease-out}@media (prefers-reduced-motion:reduce){#app .mvPv{transform:none!important}#app .mvPv:after{display:none}#app .tfBar.mvHold{transform:none}#app :is(button.tfIcon,.tfBack,.tfEditChip,.tfTrayBtn,[data-wb=graph-close])>*{scale:none!important}}#app .tfBoardItem.mvDrag{scale:none}#app.tfEditing.tfBoardReady .tfBoardItem:not(.tfDragging){transition:left .42s cubic-bezier(.34,1.46,.64,1),top .42s cubic-bezier(.34,1.46,.64,1),height .42s cubic-bezier(.34,1.46,.64,1)}', $m = `<main id="app"><div class="shell">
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
`, Tp = "homecore-theme", Um = {
  home: '<path d="M3 10.5L12 3L21 10.5V21H3V10.5Z"/>',
  settings: '<path d="M21 4H14"/><path d="M10 4H3"/><path d="M21 12H12"/><path d="M8 12H3"/><path d="M21 20H16"/><path d="M12 20H3"/><path d="M14 2V6"/><path d="M8 10V14"/><path d="M16 18V22"/>',
  fullscreen: '<path d="M8 3H5C3.9 3 3 3.9 3 5V8"/><path d="M21 8V5C21 3.9 20.1 3 19 3H16"/><path d="M3 16V19C3 20.1 3.9 21 5 21H8"/><path d="M16 21H19C20.1 21 21 20.1 21 19V16"/>',
  back: '<path d="M15 18L9 12L15 6"/>'
}, Ym = (o) => '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">' + (Um[o] || "") + "</svg>", Dp = {
  get: (o) => {
    try {
      return localStorage.getItem(o);
    } catch {
      return null;
    }
  },
  set: (o, n) => {
    try {
      localStorage.setItem(o, n);
    } catch {
    }
  }
};
function Zm(o, { setLight: n, fullscreenSupported: r, toggleFullscreen: l }) {
  const h = (Y) => o.getElementById(Y), b = h("app");
  o.querySelectorAll("[data-icon]").forEach((Y) => {
    Y.innerHTML = Ym(Y.dataset.icon);
  });
  const g = { home: h("homeView"), settings: h("settingsView") }, v = h("homeNav"), A = h("settingsNav");
  function T(Y) {
    Object.entries(g).forEach(([X, z]) => z.classList.toggle("active", X === Y)), v.classList.toggle("active", Y === "home"), A.classList.toggle("active", Y === "settings");
  }
  v.addEventListener("click", () => T("home")), A.addEventListener("click", () => T("settings")), h("settingsBack").addEventListener("click", () => T("home"));
  function _(Y) {
    const X = Y === "light";
    o.querySelectorAll(".themeBtn").forEach((z) => z.classList.toggle("active", z.dataset.theme === Y)), b.classList.toggle("light", X), n(X);
  }
  _(Dp.get(Tp) === "light" ? "light" : "dark"), o.querySelectorAll(".themeBtn").forEach((Y) => Y.addEventListener("click", () => {
    _(Y.dataset.theme), Dp.set(Tp, Y.dataset.theme);
  }));
  const L = h("tvNav");
  r || (L.hidden = !0), L.addEventListener("click", () => l());
  let I;
  function k(Y) {
    const X = h("toast");
    X && (X.textContent = Y, X.classList.add("show"), clearTimeout(I), I = setTimeout(() => X.classList.remove("show"), 2600));
  }
  return { showView: T, toast: k };
}
const Km = /* @__PURE__ */ new Set(["roaming", "test_area"]), Xm = {
  living_room: { climate: !0, cover: ["Curtains", "curtain", 62], temperature: 20.5, humidity: 44, motion: "Living room motion", plant: ["Monstera", 32, 4200, 21.4, 580] },
  kitchen: { temperature: 21.2, humidity: 48, door: "Back door", plant: ["Basil", 55, 900, 22.1, 910] },
  balcony: { solar: !0, door: "Balcony door", doorOpen: !0, valve: "Watering", valvePos: ["Garden valve", 40], plant: ["Tomatoes", 61, 18500, 14.2, 1240] },
  bedroom: { cover: ["Roller blind", "shade", 0], humidifier: !0, temperature: 18.9, humidity: 38, window: "Bedroom window", fan: ["Ceiling fan", 60] },
  office: { cover: ["Blinds", "blind", 60, 45], vacuum: !0, temperature: 21.8, humidity: 41, plant: ["Pothos", 47, 2600, 21.6, 640] },
  bathroom: { temperature: 22.4, humidity: 62, fan: ["Extractor fan"], waterHeater: !0, valvePos: ["Water valve", null] }
}, ei = { moisture: [40, 70], light: [1500, 6e4], temperature: [10, 32], fertility: [350, 2e3] }, De = "made_up_", ro = (o) => {
  var n;
  return (n = String(o).split(".")[1]) == null ? void 0 : n.startsWith(De);
}, Xn = (o) => o.toLowerCase().replace(/[^a-z0-9]+/g, "_");
function Vc(o) {
  const n = o.getHours() + o.getMinutes() / 60, r = Math.max(0, Math.sin((n - 7) / 13 * Math.PI));
  return 2.4 * r * r;
}
function Jm(o) {
  const n = new Date(o.getFullYear(), o.getMonth(), o.getDate());
  let r = 0;
  for (let l = +n; l < +o; l += 10 * 60 * 1e3) r += Vc(new Date(l)) / 6;
  return r;
}
function Ep(o = /* @__PURE__ */ new Date()) {
  const n = [];
  for (let r = 0; r <= 96; r++) {
    const l = +o - (96 - r) * 15 * 60 * 1e3;
    n.push([l, Vc(new Date(l))]);
  }
  return n;
}
function Qm({ onChange: o }) {
  const n = {}, r = {}, l = (z, N, et, nt) => {
    n[z] = { entity_id: z, state: et, attributes: nt, last_changed: new Date(Date.now() - 18e6).toISOString() }, r[z] = N;
  }, h = (z, N, et) => {
    const nt = n[z], pt = N ?? nt.state;
    n[z] = { ...nt, state: pt, attributes: { ...nt.attributes, ...et }, last_changed: pt === nt.state ? nt.last_changed : (/* @__PURE__ */ new Date()).toISOString() };
  }, b = (z, N, et, nt) => l("binary_sensor." + De + (z ? z + "_" : "") + Xn(N), z, nt ? "on" : "off", { friendly_name: N, device_class: et });
  Object.entries(Xm).forEach(([z, N]) => {
    if (N.temperature != null && l("sensor." + De + z + "_temperature", z, String(N.temperature), { friendly_name: "Temperature", device_class: "temperature", state_class: "measurement", unit_of_measurement: "°C" }), N.humidity != null && l("sensor." + De + z + "_humidity", z, String(N.humidity), { friendly_name: "Humidity", device_class: "humidity", state_class: "measurement", unit_of_measurement: "%" }), N.vacuum && l("vacuum." + De + "robot", z, "docked", { friendly_name: "Robot vacuum", battery_level: 100, fan_speed: "standard", rooms: [] }), N.climate && l("climate." + De + z, z, "heat", {
      friendly_name: "Thermostat",
      hvac_modes: ["off", "heat", "cool", "auto"],
      hvac_action: "heating",
      current_temperature: N.temperature,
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
      current_humidity: N.humidity,
      humidity: 45,
      min_humidity: 30,
      max_humidity: 70
    }), N.fan) {
      const [et, nt] = N.fan;
      l("fan." + De + z + "_" + Xn(et), z, "on", nt != null ? { friendly_name: et, percentage: nt, percentage_step: 10, oscillating: !0, direction: "forward", supported_features: 55 } : { friendly_name: et, supported_features: 48 });
    }
    if (N.waterHeater && l("water_heater." + De + z, z, "eco", { friendly_name: "Water heater", current_temperature: 55, temperature: 60, min_temp: 40, max_temp: 75, target_temp_step: 1, operation_mode: "eco", operation_list: ["off", "eco", "electric", "gas"], away_mode: "off" }), N.valvePos) {
      const [et, nt] = N.valvePos;
      l("valve." + De + z + "_" + Xn(et), z, nt == null || nt ? "open" : "closed", { friendly_name: et, device_class: "water", supported_features: 3 | (nt == null ? 0 : 12), ...nt == null ? {} : { current_position: nt } });
    }
    if (N.garage && l("cover." + De + z + "_" + Xn(N.garage), z, "closed", { friendly_name: N.garage, device_class: "garage", supported_features: 3 }), N.cover) {
      const [et, nt, pt, tt] = N.cover;
      l("cover." + De + z + "_" + Xn(et), z, pt ? "open" : "closed", { friendly_name: et, device_class: nt, current_position: pt, ...tt != null ? { current_tilt_position: tt } : {} });
    }
    if (N.humidifier && l("humidifier." + De + z, z, "on", { friendly_name: "Humidifier", device_class: "humidifier", humidity: 45, current_humidity: N.humidity, action: "humidifying", mode: "normal", available_modes: ["normal", "eco", "sleep", "boost"], min_humidity: 30, max_humidity: 70 }), N.solar && (l("sensor." + De + z + "_solar_power", z, "0", { friendly_name: "Solar now", device_class: "power", state_class: "measurement", unit_of_measurement: "kW" }), l("sensor." + De + z + "_solar_today", z, "0", { friendly_name: "Solar today", device_class: "energy", state_class: "total_increasing", unit_of_measurement: "kWh" })), N.valve && l("valve." + De + z + "_" + Xn(N.valve), z, "closed", { friendly_name: N.valve, device_class: "water" }), N.door && b(z, N.door, "door", N.doorOpen), N.window && b(z, N.window, "window", !1), N.motion && b(z, N.motion, "motion", !1), N.plant) {
      const [et, nt, pt, tt, q] = N.plant, V = De + Xn(et), rt = (Tt, dt, M, It, Z) => l("sensor." + V + "_" + Tt, z, String(M), { friendly_name: dt, device_class: Z, state_class: "measurement", unit_of_measurement: It, plant_low: M < ei[Tt][0], plant_high: M > ei[Tt][1], icon: { moisture: "mdi:water", light: "mdi:white-balance-sunny", temperature: "mdi:thermometer", fertility: "mdi:emoticon-poop" }[Tt] });
      rt("moisture", "Moisture", nt, "%", "moisture"), rt("light", "Light", pt, "lx", "illuminance"), rt("temperature", "Temperature", tt, "°C", "temperature"), rt("fertility", "Fertility", q, "µS/cm", "conductivity");
      const ut = Object.entries({ moisture: nt, light: pt, temperature: tt, fertility: q }).filter(([Tt, dt]) => dt < ei[Tt][0] || dt > ei[Tt][1]).map(([Tt, dt]) => Tt + (dt < ei[Tt][0] ? " low" : " high"));
      l("plant." + V, z, ut.length ? "problem" : "ok", { friendly_name: et, moisture: nt, brightness: pt, temperature: tt, conductivity: q, problem: ut.join(", ") || "none" });
    }
  }), l("alarm_control_panel." + De + "house", null, "disarmed", { friendly_name: "Alarm", supported_features: 39, code_format: "number", code_arm_required: !1, changed_by: "Matt" }), b(null, "Front door", "door", !1), b(null, "Smoke alarm", "smoke", !1), l("sensor." + De + "doorbell", null, "", { friendly_name: "Doorbell", device_class: "timestamp", rang: Date.now() - 47 * 60 * 1e3 });
  const g = {}, v = {};
  let A = null;
  function T() {
    const z = /* @__PURE__ */ new Date();
    Object.keys(n).forEach((N) => {
      N.endsWith("_solar_power") && (n[N] = { ...n[N], state: Vc(z).toFixed(2) }), N.endsWith("_solar_today") && (n[N] = { ...n[N], state: Jm(z).toFixed(1) });
    });
  }
  T();
  let _ = 0;
  function L() {
    let z = !1;
    const N = ++_ % 10 === 0, et = (tt, q, V) => {
      h(tt, q, V), z = !0;
    };
    Object.entries(g).forEach(([tt, q]) => {
      const V = n[tt].attributes.current_position, rt = V < q ? Math.min(q, V + 10) : Math.max(q, V - 10);
      rt === q && delete g[tt], et(tt, rt === q ? rt === 0 ? "closed" : "open" : q > V ? "opening" : "closing", { current_position: rt });
    }), Object.entries(v).forEach(([tt, q]) => {
      const V = n[tt].attributes.current_tilt_position, rt = V < q ? Math.min(q, V + 25) : Math.max(q, V - 25);
      rt === q && delete v[tt], et(tt, null, { current_tilt_position: rt });
    }), Object.keys(n).filter((tt) => tt.startsWith("climate.")).forEach((tt) => {
      const q = n[tt], V = q.attributes, rt = V.current_temperature, ut = (q.state === "heat" || q.state === "auto") && rt < V.temperature - 0.05, Tt = (q.state === "cool" || q.state === "auto") && rt > V.temperature + 0.05, dt = q.state === "off" ? "off" : ut ? "heating" : Tt ? "cooling" : "idle", M = N ? Math.round((rt + (ut ? 0.1 : Tt ? -0.1 : 0)) * 10) / 10 : rt;
      (M !== rt || dt !== V.hvac_action) && et(tt, null, { current_temperature: M, hvac_action: dt });
    }), Object.keys(n).filter((tt) => tt.startsWith("humidifier.")).forEach((tt) => {
      const q = n[tt], V = q.attributes, rt = V.current_humidity, ut = q.state === "on" && rt < V.humidity, Tt = ut && N ? rt + 1 : rt, dt = q.state !== "on" ? "off" : ut ? "humidifying" : "idle";
      if (Tt !== rt || dt !== V.action) {
        et(tt, null, { current_humidity: Tt, action: dt });
        const M = "sensor." + De + r[tt] + "_humidity";
        n[M] && et(M, String(Tt));
      }
    });
    const nt = n["vacuum." + De + "robot"], pt = nt.attributes;
    nt.state === "cleaning" && N && et(nt.entity_id, null, { battery_level: Math.max(5, pt.battery_level - 1) }), nt.state === "returning" && et(nt.entity_id, "docked", {}), nt.state === "docked" && pt.battery_level < 100 && et(nt.entity_id, null, { battery_level: Math.min(100, pt.battery_level + 2) }), A && Date.now() - A.at > 5e3 && (et("alarm_control_panel." + De + "house", "armed_" + A.mode, {}), A = null), z && o();
  }
  const I = setInterval(L, 1e3), k = setInterval(() => {
    T(), o();
  }, 60 * 1e3);
  function Y(z, N, et) {
    const nt = et == null ? void 0 : et.entity_id;
    if (!n[nt]) return !1;
    const pt = n[nt], tt = pt.attributes, q = (V, rt) => h(nt, V, rt);
    if (z === "climate" && (N === "set_temperature" && et.temperature != null && q(null, { temperature: Math.max(tt.min_temp, Math.min(tt.max_temp, et.temperature)) }), N === "set_hvac_mode" && q(et.hvac_mode, et.hvac_mode === "off" ? { hvac_action: "off" } : {}), N === "toggle" && q(pt.state === "off" ? "heat" : "off", pt.state === "off" ? {} : { hvac_action: "off" }), N === "set_temperature" && et.target_temp_low != null && q(null, { target_temp_low: et.target_temp_low, target_temp_high: et.target_temp_high }), N === "set_fan_mode" && q(null, { fan_mode: et.fan_mode }), N === "set_swing_mode" && q(null, { swing_mode: et.swing_mode }), N === "set_preset_mode" && q(null, { preset_mode: et.preset_mode }), N === "set_humidity" && q(null, { humidity: Math.max(tt.min_humidity, Math.min(tt.max_humidity, et.humidity)) })), z === "fan" && (N === "set_percentage" && q(et.percentage > 0 ? "on" : "off", { percentage: et.percentage }), N === "oscillate" && q(null, { oscillating: et.oscillating }), N === "set_direction" && q(null, { direction: et.direction }), (N === "turn_on" || N === "turn_off" || N === "toggle") && q(N === "turn_on" || N === "toggle" && pt.state !== "on" ? "on" : "off")), z === "water_heater" && (N === "set_temperature" && q(null, { temperature: Math.max(tt.min_temp, Math.min(tt.max_temp, et.temperature)) }), N === "set_operation_mode" && q(et.operation_mode, { operation_mode: et.operation_mode }), N === "set_away_mode" && q(null, { away_mode: et.away_mode ? "on" : "off" }), N === "turn_on" || N === "turn_off" || N === "toggle")) {
      const V = N === "turn_on" || N === "toggle" && pt.state === "off";
      q(V ? "eco" : "off", { operation_mode: V ? "eco" : "off" });
    }
    if (z === "cover") {
      const V = N === "open_cover" ? 100 : N === "close_cover" ? 0 : N === "set_cover_position" ? et.position : N === "toggle" ? tt.current_position > 0 ? 0 : 100 : null;
      N === "stop_cover" && (delete g[nt], delete v[nt], q(tt.current_position === 0 ? "closed" : "open")), V != null && tt.current_position == null ? q(V > 0 ? "open" : "closed") : V != null && V !== tt.current_position && (g[nt] = V, q(V > tt.current_position ? "opening" : "closing"));
      const rt = N === "open_cover_tilt" ? 100 : N === "close_cover_tilt" ? 0 : N === "set_cover_tilt_position" ? et.tilt_position : null;
      N === "stop_cover_tilt" && delete v[nt], rt != null && tt.current_tilt_position != null && rt !== tt.current_tilt_position && (v[nt] = rt);
    }
    if (z === "humidifier" && (N === "set_humidity" && q(null, { humidity: Math.max(tt.min_humidity, Math.min(tt.max_humidity, et.humidity)) }), N === "set_mode" && q(null, { mode: et.mode }), N === "turn_on" || N === "turn_off" || N === "toggle")) {
      const V = N === "turn_on" || N === "toggle" && pt.state !== "on";
      q(V ? "on" : "off", { action: V ? "idle" : "off" });
    }
    if (z === "vacuum" && (N === "start" && q("cleaning", { rooms: et.rooms || tt.rooms }), N === "pause" && q("paused"), N === "return_to_base" && q("returning", { rooms: [] }), N === "locate" && q(null, { located: Date.now() }), N === "set_rooms" && q(null, { rooms: et.rooms })), z === "valve") {
      const V = N === "open_valve" || N === "toggle" && pt.state !== "open";
      ["open_valve", "close_valve", "toggle"].includes(N) && q(V ? "open" : "closed", tt.current_position != null ? { current_position: V ? 100 : 0 } : {}), N === "set_valve_position" && q(et.position > 0 ? "open" : "closed", { current_position: et.position });
    }
    if (z === "alarm_control_panel") {
      N === "alarm_disarm" && (A = null, q("disarmed", { changed_by: "Matt" }));
      const V = { alarm_arm_home: "home", alarm_arm_away: "away", alarm_arm_night: "night", alarm_arm_vacation: "vacation" }[N];
      V && (A = { mode: V, at: Date.now() }, q("arming", { changed_by: "Matt" }));
    }
    return o(), !0;
  }
  function X(z, { madeUp: N = !0 } = {}) {
    const et = N ? n : {}, nt = (z == null ? void 0 : z.states) || {}, pt = (z == null ? void 0 : z.entities) || {}, tt = (z == null ? void 0 : z.devices) || {}, q = (it) => {
      var vt;
      const O = pt[it];
      return O && (O.area_id || O.device_id && ((vt = tt[O.device_id]) == null ? void 0 : vt.area_id)) || null;
    }, V = (it) => {
      const O = pt[it];
      return nt[it] && nt[it].state !== "unavailable" && !(O != null && O.hidden) && !(O != null && O.entity_category);
    }, rt = {};
    Object.keys(nt).forEach((it) => {
      const O = q(it);
      O && V(it) && (rt[O] || (rt[O] = [])).push(it);
    });
    const ut = {};
    Object.keys(nt).forEach((it) => {
      var Mt;
      const O = q(it), vt = pt[it];
      O && it.startsWith("sensor.") && nt[it].state === "unavailable" && ((Mt = nt[it].attributes) == null ? void 0 : Mt.device_class) === "temperature" && !(vt != null && vt.hidden) && !(vt != null && vt.entity_category) && (ut[O] || (ut[O] = [])).push(it);
    });
    const Tt = { ...nt, ...et }, dt = (it) => {
      var O, vt;
      return (vt = (O = Tt[it]) == null ? void 0 : O.attributes) == null ? void 0 : vt.device_class;
    }, M = ["door", "window", "garage_door", "opening", "motion", "occupancy", "smoke", "gas"], It = Object.keys(nt).filter((it) => it.startsWith("vacuum.") && V(it)), Z = Object.values((z == null ? void 0 : z.areas) || {}).filter((it) => !Km.has(it.area_id)).map((it) => {
      const O = it.area_id, vt = rt[O] || [], Mt = (Ft) => vt.filter((re) => re.startsWith(Ft + ".")), jt = (Ft) => Mt("sensor").filter((re) => dt(re) === Ft), ee = (Ft) => Object.keys(et).filter((re) => r[re] === O && Ft(re)), je = (Ft, re) => Ft.length ? Ft : ee(re), ma = jt("temperature").length ? jt("temperature") : (ut[O] || []).length ? ut[O] : ee((Ft) => Ft.endsWith(O + "_temperature")), nn = je(jt("humidity"), (Ft) => Ft.endsWith(O + "_humidity")), Da = jt("power").filter((Ft) => /^(W|kW)$/.test(Tt[Ft].attributes.unit_of_measurement || "")), Co = Mt("binary_sensor").filter((Ft) => dt(Ft) === "moisture"), ii = je(Mt("plant"), (Ft) => Ft.startsWith("plant.")).map((Ft) => ({ id: Ft, readings: ee((re) => re.startsWith("sensor." + Ft.split(".")[1] + "_")) })), Ea = [...Mt("binary_sensor").filter((Ft) => M.includes(dt(Ft))), ...ee((Ft) => Ft.startsWith("binary_sensor."))];
      return {
        id: O,
        name: it.name,
        icon: it.icon,
        floor: it.floor_id || null,
        readings: [...ma.slice(0, 1), ...nn.slice(0, 1), ...Co],
        power: Da.length ? Da.reduce((Ft, re) => Ft + Number(Tt[re].state) * (Tt[re].attributes.unit_of_measurement === "kW" ? 1e3 : 1), 0) : null,
        plugs: Mt("switch"),
        lights: Mt("light"),
        actions: [
          ...Mt("light"),
          ...je(Mt("climate"), (Ft) => Ft.startsWith("climate.")),
          ...je(Mt("cover"), (Ft) => Ft.startsWith("cover.")),
          ...je(Mt("humidifier"), (Ft) => Ft.startsWith("humidifier.")),
          ...je(Mt("valve"), (Ft) => Ft.startsWith("valve.")),
          ...Mt("media_player"),
          ...Mt("vacuum"),
          ...It.length ? [] : ee((Ft) => Ft.startsWith("vacuum.")),
          ...Mt("fan"),
          ...ee((Ft) => Ft.startsWith("fan.")),
          ...Mt("water_heater"),
          ...ee((Ft) => Ft.startsWith("water_heater."))
        ],
        solar: ee((Ft) => Ft.includes("_solar_")),
        plants: ii,
        openings: Ea,
        alerts: [...Co, ...Ea].filter((Ft) => {
          var re;
          return ((re = Tt[Ft]) == null ? void 0 : re.state) === "on";
        })
      };
    }).filter((it) => it.readings.length || it.plugs.length || it.actions.length || it.solar.length || it.plants.length), lt = Object.keys(nt).find((it) => /^sensor\..*(p1_meter_power|grid_power)$/.test(it) && nt[it].state !== "unavailable") || null, ct = (it) => Object.keys(nt).filter((O) => O.startsWith(it + ".") && V(O)), bt = ct("alarm_control_panel"), gt = It.length ? It : N ? ["vacuum." + De + "robot"] : [];
    return {
      states: Tt,
      rooms: Z,
      grid: lt,
      // any device's room, hidden ones too (Maintenance's batteries are mostly diagnostic)
      areaOf: (it) => et[it] ? r[it] : q(it),
      vacuums: gt,
      homeVacuums: gt.filter((it) => !Z.some((O) => O.actions.includes(it))),
      security: {
        alarms: bt.length ? bt : N ? ["alarm_control_panel." + De + "house"] : [],
        locks: ct("lock"),
        openings: [...Object.keys(et).filter((it) => it.startsWith("binary_sensor.")), ...N ? ["sensor." + De + "doorbell"] : []]
      }
    };
  }
  return { model: X, call: Y, stop() {
    clearInterval(I), clearInterval(k);
  } };
}
const Bp = (o) => +o.toFixed(2), Pp = (o) => o * Math.PI / 180, Er = (o, n, r, l) => [Bp(o + r * Math.cos(Pp(l))), Bp(n + r * Math.sin(Pp(l)))], Bi = (o, n, r, l, h) => {
  const [b, g] = Er(o, n, r, l), [v, A] = Er(o, n, r, h);
  return `M${b} ${g}A${r} ${r} 0 ${h - l > 180 ? 1 : 0} 1 ${v} ${A}`;
}, aa = (o, n, r, l, h, b = "") => `<rect x="${o}" y="${n}" width="${r}" height="${l}" rx="${h}"${b}/>`, Ta = (o, n, r, l = "") => `<circle cx="${o}" cy="${n}" r="${r}"${l}/>`, ka = (o, n = "") => `<path d="${o}"${n}/>`, Es = (o, n = 2.5) => ka(o, ` fill="none" stroke="currentColor" stroke-width="${n}" stroke-linecap="round" stroke-linejoin="round"`), Jn = (o, n = 1.5) => ka(o, ` stroke="currentColor" stroke-width="${n}" stroke-linejoin="round"`), Qn = (o) => o.replace(/\/>$/, ' fill="#000" stroke="none"/>'), t0 = (o, n, r, l = 0) => Array.from({ length: o }, (h, b) => {
  const g = l + 360 / o * b, [v, A] = Er(12, 12, n, g), [T, _] = Er(12, 12, r, g);
  return Es(`M${v} ${A}L${T} ${_}`, 2.2);
}).join(""), e0 = "M12 10.4C10.2 8.6 9.7 5 11.6 3.3C13.6 1.6 17.4 2.6 17.3 5.6C17.2 7.6 15.2 9.6 13.6 10.6Z", a0 = [
  {
    id: "light",
    name: "Light",
    use: "lights, lamps",
    colour: "#ffc107",
    s: ka("M8.6 15.6A7 7 0 1 1 15.4 15.6V16.6Q15.4 17.6 14.4 17.6H9.6Q8.6 17.6 8.6 16.6Z") + aa(9.4, 19.2, 5.2, 2.6, 1.3),
    c: ka(Bi(12, 9.6, 3.6, 180, 270))
  },
  {
    id: "plug",
    name: "Plug",
    use: "switches, sockets",
    colour: "#ffc107",
    s: aa(3, 3, 18, 18, 6),
    c: Qn(aa(8.2, 8.8, 2.2, 6.4, 1.1)) + Qn(aa(13.6, 8.8, 2.2, 6.4, 1.1))
  },
  {
    id: "thermostat",
    name: "Thermostat",
    use: "climate, heating",
    colour: "#ff5722",
    s: Ta(12, 12, 9.6),
    c: ka(Bi(12, 12, 6.2, 135, 405)) + ka(`M12 12L${Er(12, 12, 3.4, 300).join(" ")}`)
  },
  {
    id: "temperature",
    name: "Temperature",
    use: "temperature sensors",
    colour: "#ff5722",
    s: aa(9.2, 2.4, 5.6, 14, 2.8) + Ta(12, 17.4, 4.4),
    c: ka("M12 6.4V14")
  },
  {
    id: "humidity",
    name: "Humidity",
    use: "humidity, leaks, water",
    colour: "#2196f3",
    s: Jn("M12 3.1C12 3.1 5.2 10.2 5.2 15A6.8 6.8 0 0 0 18.8 15C18.8 10.2 12 3.1 12 3.1Z", 1.2),
    c: ka(Bi(12, 15, 3.6, 90, 180))
  },
  {
    id: "fan",
    name: "Fan",
    use: "fans, ventilation",
    colour: "#03a9f4",
    s: [0, 120, 240].map((o) => ka(e0, ` transform="rotate(${o} 12 12)"`)).join("") + Ta(12, 12, 2.6),
    c: Ta(12, 12, 3.6)
  },
  {
    id: "blinds",
    name: "Blinds",
    use: "covers, shades, shutters",
    colour: "#9c27b0",
    s: aa(2.5, 2.5, 19, 3, 1.5) + [7, 11, 15, 19].map((o) => aa(4, o, 16, 2.5, 1.25)).join(""),
    c: ""
  },
  {
    id: "lock",
    name: "Lock",
    use: "locks",
    colour: "#4caf50",
    s: Es("M7.6 10.4V7.6A4.4 4.4 0 0 1 16.4 7.6V10.4") + aa(4, 10, 16, 11.6, 4.2),
    c: Qn(Ta(12, 14.9, 1.7)) + ka("M12 15.2V17.9", ' stroke-width="1.9"')
  },
  {
    id: "door",
    name: "Door",
    use: "doors, openings",
    colour: "#ff9800",
    s: aa(5, 2.4, 14, 19.2, 3.6),
    c: Qn(Ta(15.2, 12.4, 1.5))
  },
  {
    id: "window",
    name: "Window",
    use: "windows, openings",
    colour: "#ff9800",
    s: aa(3, 3, 18, 18, 4.4),
    c: ka("M12 3V21M3 12H21")
  },
  {
    id: "motion",
    name: "Motion",
    use: "motion, occupancy",
    colour: "#03a9f4",
    s: Jn("M7.6 21.2V18.6A4.4 4.4 0 0 1 16.4 18.6V21.2Z", 1.2) + Es(Bi(12, 18.6, 8, 230, 310), 2.4) + Es(Bi(12, 18.6, 12.4, 240, 300), 2.4),
    c: ""
  },
  {
    id: "person",
    name: "Person",
    use: "people, presence",
    colour: "#03a9f4",
    s: Ta(12, 7.2, 4.2) + Jn("M4.6 20.6A7.4 6.6 0 0 1 19.4 20.6V20.8H4.6Z", 1.4),
    c: ""
  },
  {
    id: "camera",
    name: "Camera",
    use: "cameras, doorbells",
    colour: "#607d8b",
    s: aa(2.6, 5.4, 13.4, 8.6, 3.4) + Jn("M17.8 8.2L21.4 6.4V13L17.8 11.2Z", 1.4) + aa(7.2, 14.6, 2.4, 4.2, 1.2) + aa(3.4, 18.6, 10, 2.6, 1.3),
    c: Qn(Ta(6.8, 9.7, 1.4))
  },
  {
    id: "speaker",
    name: "Speaker",
    use: "media players, music",
    colour: "#2196f3",
    s: aa(5, 2.4, 14, 19.2, 4.2),
    c: Ta(12, 14.6, 3.6) + Qn(Ta(12, 7.4, 1.5))
  },
  {
    id: "tv",
    name: "TV",
    use: "TVs, displays",
    colour: "#2196f3",
    s: aa(2.4, 3.6, 19.2, 13.4, 3.4) + aa(7.6, 18.8, 8.8, 2.6, 1.3),
    c: ka(Bi(18.2, 7.2, 2.4, 270, 360))
  },
  {
    id: "vacuum",
    name: "Vacuum",
    use: "robot vacuums",
    colour: "#4caf50",
    s: Ta(12, 12, 9.6),
    c: ka("M5.6 8.6H18.4") + Ta(12, 14.4, 2.4)
  },
  {
    id: "energy",
    name: "Energy",
    use: "power, energy",
    colour: "#ffc107",
    s: Jn("M13.8 2.8L5.6 13.4H11.2L10.2 21.2L18.4 10.6H12.8Z", 1.6),
    c: ""
  },
  {
    id: "sun",
    name: "Sun",
    use: "brightness, solar, weather",
    colour: "#ffc107",
    s: Ta(12, 12, 4.4) + t0(8, 7.4, 9.6),
    c: ""
  },
  {
    id: "alarm",
    name: "Alarm",
    use: "security, alarm panels",
    colour: "#607d8b",
    s: Jn("M12 2.8L19.4 5.6V11C19.4 15.8 16.2 19.6 12 21.2C7.8 19.6 4.6 15.8 4.6 11V5.6Z", 1.4),
    c: ka("M8.6 11.8L11 14.2L15.4 9.6")
  },
  {
    id: "home",
    name: "Home",
    use: "home, areas",
    colour: "#03a9f4",
    s: Jn("M3.6 10.6L12 3.4L20.4 10.6V18.8A2.6 2.6 0 0 1 17.8 21.4H6.2A2.6 2.6 0 0 1 3.6 18.8Z", 1.4),
    c: Qn(aa(9.8, 14.2, 4.4, 10, 2.2))
  }
];
let o0 = 0;
function n0(o, n = 24, r = `hc${++o0}`) {
  const l = o.c ? `<defs><mask id="${r}" maskUnits="userSpaceOnUse" x="-2" y="-2" width="28" height="28"><rect x="-2" y="-2" width="28" height="28" fill="#fff"/><g fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${o.c.replace(/currentColor/g, "#fff")}</g></mask></defs>` : "";
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="${n}" height="${n}" aria-hidden="true">${l}<g fill="currentColor"${o.c ? ` mask="url(#${r})"` : ""}>${o.s}</g>${o.t ? `<g fill="currentColor">${o.t}</g>` : ""}</svg>`;
}
const Ua = {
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
}, Mr = (o) => o < 0 ? 0 : o > 1 ? 1 : o, Rc = (o) => {
  const n = String(o || "#000000").trim().replace("#", ""), r = n.length === 3 ? n.split("").map((l) => l + l).join("") : n;
  return [0, 2, 4].map((l) => parseInt(r.slice(l, l + 2), 16) || 0);
}, i0 = (o) => "#" + o.map((n) => Math.round(Math.max(0, Math.min(255, n))).toString(16).padStart(2, "0")).join(""), Rp = {}, Ga = (o, n, r) => {
  const l = o + n + r;
  return Rp[l] || (Rp[l] = i0(Rc(o).map((h, b) => h + (Rc(n)[b] - h) * r)));
}, Hp = {}, lc = (o) => Hp[o] || (Hp[o] = Rc(o));
function Uu(o, n) {
  const r = String(o || "");
  return (r === "sunny" || r === "clear-night" ? "clear" : r === "partlycloudy" ? "partly" : r === "fog" ? "fog" : r === "lightning" || r === "lightning-rainy" ? "storm" : r === "snowy" || r === "snowy-rainy" ? "snow" : r === "rainy" || r === "pouring" || r === "hail" ? "rain" : "cloudy") + "/" + (r === "clear-night" || n ? "night" : "day");
}
function r0(o) {
  const n = { clear: [o.skyClearDay, o.skyClearNight], cloudy: [o.skyCloudyDay, o.skyCloudyNight], rain: [o.skyRainDay, o.skyRainNight], snow: [o.skySnowDay, o.skySnowNight], fog: [o.skyFogDay, o.skyFogNight] };
  return n.partly = [Ga(n.clear[0], n.cloudy[0], 0.12), Ga(n.clear[1], n.cloudy[1], 0.12)], n.storm = [Ga(n.rain[0], "#000000", 0.22), Ga(n.rain[1], "#000000", 0.22)], n;
}
const Hc = [[61, 29, 4.4], [73, 16, 2.9], [79, 57, 3.3], [21, 77, 2.5], [13, 20, 2.3]], Oc = [[29.35, 60.65], [43.04, 60.65], [56.74, 60.65]], Nc = [[30, 64], [44, 61], [58, 64], [37, 74], [51, 74]];
function s0(o, n = Ua) {
  const r = { ...Ua, ...n }, l = r0(r), h = String(o).split("/"), b = l[h[0]] ? h[0] : "clear", g = h[1] === "night", v = l[b][g ? 1 : 0], A = {
    night: g,
    clearness: b === "clear" ? 1 : b === "partly" ? 0.7 : 0.25,
    sky: v,
    skyStops: [v],
    skyT: 0,
    sun: { x: 45, y: g ? 134 : 45, r: 33.26, o: 0 },
    moon: { x: 45, y: g ? 45 : 134, d: 64, o: 0 },
    cloud: { x: 134, y: 52.83, w: 58.7, o: 0, f: g ? 1 : 0 },
    stars: Hc.map(() => ({ o: 0 })),
    rain: Oc.map(() => ({ o: 0, dy: -16 })),
    snow: Nc.map(() => ({ o: 0, dy: -16 })),
    bolt: { o: 0, dy: -10 }
  }, T = (_) => Hc.map(() => ({ o: _ }));
  return b === "clear" ? g ? (A.moon.o = 1, A.stars = T(1)) : A.sun.o = 1 : b === "partly" ? (A.cloud = { x: 52.83, y: 52.83, w: 58.7, o: 1, f: g ? 1 : 0 }, g ? (A.moon = { x: 34, y: 33, d: 48, o: 1 }, A.stars = T(0.7)) : A.sun = { x: 35.22, y: 33.26, r: 23.48, o: 1 }) : b === "cloudy" || b === "fog" ? (A.cloud = { x: 45, y: 42.99, w: 66.52, o: 1, f: g ? 1 : 0 }, g ? A.moon = { x: 40, y: 36, d: 40, o: 0 } : A.sun = { x: 40, y: 36, r: 20, o: 0 }) : (A.cloud = { x: 45, y: 33.26, w: 58.7, o: 1, f: 1 }, g ? A.moon = { x: 38, y: 28, d: 36, o: 0 } : A.sun = { x: 38, y: 28, r: 18, o: 0 }, b === "snow" ? A.snow = Nc.map(() => ({ o: 1, dy: 0 })) : A.rain = Oc.map((_, L) => ({ o: b === "storm" && L === 1 ? 0 : 1, dy: 0 })), b === "storm" && (A.bolt = { o: 1, dy: 0 })), A;
}
const l0 = [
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
], ti = (o, n) => (l0[(n & 7) * 8 + (o & 7)] + 0.5) / 64, c0 = 0, Yu = 1, Zu = 2, Ku = 3, Xu = 4, Mo = 5, Ns = 6, Ni = 7, Ju = 8, Op = (o, n) => n <= 0.6665 && ((o - 0.5) * (o - 0.5) + (n - 0.2877) * (n - 0.2877) <= 0.0824 || (o - 0.25) * (o - 0.25) + (n - 0.416) * (n - 0.416) <= 0.0625 || (o - 0.791) * (o - 0.791) + (n - 0.458) * (n - 0.458) <= 0.0437 || o >= 0.25 && o <= 0.791 && n >= 0.416), d0 = ["...##", "..##.", ".##..", "#####", "..##.", ".##..", ".#..."], p0 = [[7, 0], [0, 13], [5, 13], [2, 24], [11, 9], [6, 9], [9, 0]].map((o) => [o[0] * 13 / 11, o[1] * 28 / 24]), u0 = (o, n, r) => {
  let l = !1;
  for (let h = 0, b = o.length - 1; h < o.length; b = h++) {
    const g = o[h], v = o[b];
    g[1] > r != v[1] > r && n < (v[0] - g[0]) * (r - g[1]) / (v[1] - g[1]) + g[0] && (l = !l);
  }
  return l;
};
function h0(o, { size: n = 90, px: r = 2, oneBit: l = !1, colors: h = Ua, ink: b = "#26221e", paper: g = "#fbf9f6", clock: v = 0, idle: A = !1 } = {}) {
  const T = { ...Ua, ...h }, _ = Math.sin, L = Math.PI * 2, I = Math.max(6, Math.round(n / r)), k = I / 90, Y = A ? Math.floor(v / 100) * 100 : 0, X = A ? _(L * Y / 3600) : 0, z = A ? 1.8 * _(L * Y / 6400) : 0, N = A ? 0.9 * _(L * Y / 4100) : 0, et = A ? 0.8 * _(L * Y / 5200) : 0, nt = Y / 3400 % 1, pt = A && o.bolt.o > 0.5 && (nt < 0.04 || nt > 0.08 && nt < 0.11), tt = new Array(I * I), q = new Uint8Array(I * I), V = (Z, lt, ct, bt, gt) => {
    ct == null || Z < 0 || lt < 0 || Z >= I || lt >= I || (bt >= 1 || bt > ti(Z + 5, lt + 3)) && (tt[lt * I + Z] = ct, q[lt * I + Z] = gt);
  }, rt = (Z, lt, ct, bt) => {
    for (let gt = Math.max(0, Math.floor(lt - ct) - 1); gt <= Math.min(I - 1, lt + ct + 1); gt++) for (let it = Math.max(0, Math.floor(Z - ct) - 1); it <= Math.min(I - 1, Z + ct + 1); it++) bt(it, gt, it + 0.5 - Z, gt + 0.5 - lt);
  }, ut = o.skyStops || [o.sky], Tt = o.skyT || 0;
  for (let Z = 0; Z < I; Z++) {
    const lt = o.night ? Mr(1 - (Z + 0.5) / (I * 0.7)) * 0.85 : Mr(((Z + 0.5) / I - 0.35) / 0.65) * 0.85;
    for (let ct = 0; ct < I; ct++) {
      let bt = ut[0];
      if (ut.length > 1) {
        const gt = Tt * (ut.length - 1), it = Math.min(ut.length - 2, Math.floor(gt));
        bt = gt - it > ti(ct, Z) ? ut[it + 1] : ut[it];
      }
      lt > ti(ct + 2, Z + 5) && (bt = o.night ? Ga(bt, "#000000", 0.28) : Ga(bt, "#ffffff", 0.2)), tt[Z * I + ct] = pt ? Ga(bt, "#ffffff", 0.25) : bt;
    }
  }
  if (o.sun.o > 0.01) {
    const Z = o.sun.x * k, lt = o.sun.y * k, ct = Math.max(1, o.sun.r * k);
    if (A) {
      const bt = ct * (1.45 + 0.06 * X), gt = Ga(T.sun, "#ffffff", 0.55);
      if (rt(Z, lt, bt, (it, O, vt, Mt) => {
        const jt = Math.sqrt(vt * vt + Mt * Mt);
        jt > ct && jt < bt && V(it, O, gt, 0.26 * (1 - (jt - ct) / (bt - ct)) * o.sun.o, c0);
      }), o.sun.o > 0.5) {
        const it = Math.floor(Y / 500) % 2, O = Math.max(1, ct * 0.22);
        for (let vt = 0; vt < 8; vt++) if (vt % 2 === it) for (let Mt = ct + 1.5; Mt < ct + 1.5 + O; Mt += 0.7) V(Math.floor(Z + Math.cos(vt * Math.PI / 4) * Mt), Math.floor(lt + Math.sin(vt * Math.PI / 4) * Mt), T.sun, o.sun.o, Ju);
      }
    }
    rt(Z, lt, ct, (bt, gt, it, O) => {
      if (it * it + O * O > ct * ct) return;
      const vt = ((it * 0.643 + O * 0.766) / ct + 1) / 2;
      V(bt, gt, Mr((vt - 0.62) / 0.38) > ti(bt, gt) ? T.sunEdge : T.sun, o.sun.o, Yu);
    });
  }
  if (Hc.forEach((Z, lt) => {
    const ct = o.stars[lt].o;
    if (ct < 0.01) return;
    const bt = Math.floor(Z[0] * k), gt = Math.floor(Z[1] * k), it = A ? (Math.floor(Y / 300) + lt * 3) % 6 : 0;
    if (it === 5) return;
    const O = Math.round(Z[2] * k * (it === 4 ? 0.3 : it < 2 ? 1 : 0.6));
    V(bt, gt, T.star, ct, Ni);
    for (let vt = 1; vt <= O; vt++) {
      const Mt = vt === O && O > 1 ? Ga(T.star, o.sky, 0.5) : T.star;
      V(bt - vt, gt, Mt, ct, Ni), V(bt + vt, gt, Mt, ct, Ni), V(bt, gt - vt, Mt, ct, Ni), V(bt, gt + vt, Mt, ct, Ni);
    }
  }), o.moon.o > 0.01) {
    const Z = Math.max(1.5, o.moon.d * k * 0.37), lt = o.moon.x * k, ct = o.moon.y * k + (A && et > 0.4 ? -1 : 0), bt = lt + 0.547 * Z, gt = ct - 0.503 * Z, it = 0.82 * Z, O = Ga(T.moon, "#ffffff", 0.6);
    rt(lt, ct, Z, (vt, Mt, jt, ee) => {
      if (jt * jt + ee * ee > Z * Z) return;
      const je = vt + 0.5 - bt, ma = Mt + 0.5 - gt;
      je * je + ma * ma <= it * it || V(vt, Mt, Mr((ee + Z) / (2 * Z) * 1.1 - 0.1) > ti(vt, Mt) ? T.moon : O, o.moon.o, Zu);
    });
  }
  const dt = Math.max(2, Math.round(15.65 * k)), M = Math.max(1, Math.round(5.87 * k * 0.5));
  Oc.forEach((Z, lt) => {
    const ct = o.rain[lt];
    let bt = ct.dy, gt = ct.o;
    if (gt < 0.01) return;
    if (A) {
      const vt = (Y / 950 + lt / 3) % 1;
      bt += -5 + vt * 14, gt *= vt < 0.18 ? vt / 0.18 : vt > 0.72 ? (1 - vt) / 0.28 : 1;
    }
    const it = (Z[0] + 3 + z) * k, O = (Z[1] + bt) * k;
    for (let vt = 0; vt < dt; vt++) for (let Mt = 0; Mt < M; Mt++) V(Math.floor(it - 0.208 * vt) + Mt, Math.floor(O) + vt, T.rain, gt, Xu);
  });
  const It = Math.max(0, Math.round(7.34 * k / 2.6));
  if (Nc.forEach((Z, lt) => {
    const ct = o.snow[lt];
    let bt = ct.dy, gt = 0, it = ct.o;
    if (it < 0.01) return;
    if (A) {
      const Mt = (Y / 3200 + lt / 5) % 1;
      bt += -6 + Mt * 14, gt = 1.5 * _(L * (Mt * 1.5 + lt / 5)), it *= Mt < 0.2 ? Mt / 0.2 : Mt > 0.75 ? (1 - Mt) / 0.25 : 1;
    }
    const O = Math.floor((Z[0] + 3.67 + gt + z) * k), vt = Math.floor((Z[1] + 3.67 + bt) * k);
    V(O, vt, T.snow, it, Mo);
    for (let Mt = 1; Mt <= It; Mt++)
      V(O - Mt, vt, T.snow, it, Mo), V(O + Mt, vt, T.snow, it, Mo), V(O, vt - Mt, T.snow, it, Mo), V(O, vt + Mt, T.snow, it, Mo), It > 1 && Mt < It && (V(O - Mt, vt - Mt, T.snow, it, Mo), V(O + Mt, vt - Mt, T.snow, it, Mo), V(O - Mt, vt + Mt, T.snow, it, Mo), V(O + Mt, vt + Mt, T.snow, it, Mo));
  }), o.bolt.o > 0.01)
    if (I >= 30) {
      const Z = 39 + z, lt = 50 + o.bolt.dy;
      for (let ct = Math.floor(lt * k); ct <= (lt + 28) * k; ct++) for (let bt = Math.floor(Z * k); bt <= (Z + 13) * k; bt++)
        u0(p0, (bt + 0.5) / k - Z, (ct + 0.5) / k - lt) && V(bt, ct, T.sun, o.bolt.o, Ns);
    } else {
      const Z = I / 18, lt = 7, ct = 10 + Math.round(o.bolt.dy * 0.2);
      d0.forEach((bt, gt) => bt.split("").forEach((it, O) => {
        if (it !== "#") return;
        const vt = Math.floor((lt + O) * Z), Mt = Math.floor((ct + gt) * Z);
        for (let jt = Mt; jt < Math.max(Mt + 1, Math.floor((ct + gt + 1) * Z)); jt++) for (let ee = vt; ee < Math.max(vt + 1, Math.floor((lt + O + 1) * Z)); ee++) V(ee, jt, T.sun, o.bolt.o, Ns);
      }));
    }
  if (o.cloud.o > 0.01) {
    const Z = Math.max(3, o.cloud.w * k), lt = Z * 0.6665, ct = (o.cloud.x + z) * k - Z / 2, bt = (o.cloud.y + N) * k - lt / 2, gt = Ga(T.cloudDay, T.cloudNight, Math.round(o.cloud.f * 4) / 4), it = Ga(gt, "#000000", 0.16);
    for (let O = Math.max(0, Math.floor(bt) - 1); O <= Math.min(I - 1, bt + lt + 1); O++) for (let vt = Math.max(0, Math.floor(ct) - 1); vt <= Math.min(I - 1, ct + Z + 1); vt++) {
      const Mt = (vt + 0.5 - ct) / Z, jt = (O + 0.5 - bt) / Z;
      Op(Mt, jt) && V(vt, O, !Op(Mt, jt + 1 / Z) || Mr((jt - 0.42) / 0.25) * 0.8 > ti(vt, O) ? it : gt, o.cloud.o, Ku);
    }
  }
  return f0(tt, q, I, I, { oneBit: l, ink: b, paper: g, snowInk: !o.night });
}
function f0(o, n, r, l, { oneBit: h, ink: b, paper: g, snowInk: v }) {
  const A = new Uint8ClampedArray(r * l * 4), T = lc(b), _ = lc(g);
  for (let L = 0; L < l; L++) for (let I = 0; I < r; I++) {
    const k = L * r + I, Y = n[k];
    if (o[k] == null) continue;
    let X = lc(o[k]);
    if (h) {
      let z;
      Y === Xu || Y === Ju ? z = !0 : Y === Mo ? z = v : Y === Ni || Y === Ns ? z = !1 : z = Math.round((0.2126 * X[0] + 0.7152 * X[1] + 0.0722 * X[2]) / 255 * 4) / 4 <= ti(I, L), (Y === Yu || Y === Zu || Y === Ku || Y === Ns) && (I > 0 && n[k - 1] !== Y || I < r - 1 && n[k + 1] !== Y || L > 0 && n[k - r] !== Y || L < l - 1 && n[k + r] !== Y) && (z = !0), X = z ? T : _;
    }
    A[k * 4] = X[0], A[k * 4 + 1] = X[1], A[k * 4 + 2] = X[2], A[k * 4 + 3] = 255;
  }
  return { w: r, h: l, data: A };
}
const tn = (o) => o < 0 ? 0 : o > 1 ? 1 : o, Ic = (o) => {
  const n = String(o || "#000000").trim().replace("#", ""), r = n.length === 3 ? n.split("").map((l) => l + l).join("") : n;
  return [0, 2, 4].map((l) => parseInt(r.slice(l, l + 2), 16) || 0);
}, m0 = (o) => "#" + o.map((n) => Math.round(Math.max(0, Math.min(255, n))).toString(16).padStart(2, "0")).join(""), Np = {}, $a = (o, n, r) => {
  const l = o + n + r;
  return Np[l] || (Np[l] = m0(Ic(o).map((h, b) => h + (Ic(n)[b] - h) * r)));
}, Ip = {}, Bs = (o) => Ip[o] || (Ip[o] = Ic(o));
function g0(o) {
  const n = { clear: [o.skyClearDay, o.skyClearNight], cloudy: [o.skyCloudyDay, o.skyCloudyNight], rain: [o.skyRainDay, o.skyRainNight], snow: [o.skySnowDay, o.skySnowNight], fog: [o.skyFogDay, o.skyFogNight] };
  return n.partly = [$a(n.clear[0], n.cloudy[0], 0.12), $a(n.clear[1], n.cloudy[1], 0.12)], n.storm = [$a(n.rain[0], "#000000", 0.22), $a(n.rain[1], "#000000", 0.22)], n;
}
const b0 = [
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
], Jo = (o, n) => (b0[(n & 7) * 8 + (o & 7)] + 0.5) / 64, Qu = 1, th = 2, eh = 3, ah = 4, Ii = 5, Is = 6, Fc = 7, oh = 8, Fp = (o, n) => n <= 0.6665 && ((o - 0.5) * (o - 0.5) + (n - 0.2877) * (n - 0.2877) <= 0.0824 || (o - 0.25) * (o - 0.25) + (n - 0.416) * (n - 0.416) <= 0.0625 || (o - 0.791) * (o - 0.791) + (n - 0.458) * (n - 0.458) <= 0.0437 || o >= 0.25 && o <= 0.791 && n >= 0.416), w0 = (o, n, r) => {
  let l = !1;
  for (let h = 0, b = o.length - 1; h < o.length; b = h++) {
    const g = o[h], v = o[b];
    g[1] > r != v[1] > r && n < (v[0] - g[0]) * (r - g[1]) / (v[1] - g[1]) + g[0] && (l = !l);
  }
  return l;
};
function v0(o, n, r, l, { oneBit: h, ink: b, paper: g, snowInk: v }) {
  const A = new Uint8ClampedArray(r * l * 4), T = Bs(b), _ = Bs(g);
  for (let L = 0; L < l; L++) for (let I = 0; I < r; I++) {
    const k = L * r + I, Y = n[k];
    if (o[k] == null) continue;
    let X = Bs(o[k]);
    if (h) {
      let z;
      Y === ah || Y === oh ? z = !0 : Y === Ii ? z = v : Y === Fc || Y === Is ? z = !1 : z = Math.round((0.2126 * X[0] + 0.7152 * X[1] + 0.0722 * X[2]) / 255 * 4) / 4 <= Jo(I, L), (Y === Qu || Y === th || Y === eh || Y === Is) && (I > 0 && n[k - 1] !== Y || I < r - 1 && n[k + 1] !== Y || L > 0 && n[k - r] !== Y || L < l - 1 && n[k + r] !== Y) && (z = !0), X = z ? T : _;
    }
    A[k * 4] = X[0], A[k * 4 + 1] = X[1], A[k * 4 + 2] = X[2], A[k * 4 + 3] = 255;
  }
  return { w: r, h: l, data: A };
}
const y0 = { clear: 0, partly: 0.35, cloudy: 0.85, fog: 0.9, rain: 1, storm: 1, snow: 0.9 }, x0 = (o) => Uu(o, !1).split("/")[0], cc = (o) => () => {
  o |= 0, o = o + 1831565813 | 0;
  let n = Math.imul(o ^ o >>> 15, 1 | o);
  return n = n + Math.imul(n ^ n >>> 7, 61 | n) ^ n, ((n ^ n >>> 14) >>> 0) / 4294967296;
}, k0 = "M41.0875 21.224C40.4398 17.9648 38.6815 15.0313 36.1125 12.9237C33.5435 10.816 30.3229 9.66488 27 9.66651C21.4608 9.66651 16.65 12.8098 14.2542 17.3907C11.4355 17.6995 8.83007 19.0382 6.93769 21.1499C5.0453 23.2616 3.99919 25.9976 4 28.8332C4 31.8832 5.2116 34.8082 7.36827 36.9649C9.52494 39.1216 12.45 40.3332 15.5 40.3332H40.4167C41.6752 40.3332 42.9213 40.0853 44.084 39.6037C45.2468 39.1221 46.3032 38.4162 47.1931 37.5263C48.083 36.6364 48.7889 35.5799 49.2705 34.4172C49.7521 33.2545 50 32.0083 50 30.7498C50 25.6898 46.0708 21.5882 41.0875 21.224Z", M0 = "M21.0459 6.11182C19.2847 8.44583 18.2402 11.3513 18.2402 14.5005C18.2405 22.199 24.4811 28.4398 32.1797 28.4399C34.9446 28.4399 37.5211 27.634 39.6885 26.2456C38.1734 34.0818 31.2788 40.0005 23 40.0005C13.6113 40.0005 6.00026 32.3891 6 23.0005C6 14.2725 12.5775 7.08102 21.0459 6.11182Z", S0 = "M0 -1L0.2687 -0.2687L1 0L0.2687 0.2687L0 1L-0.2687 0.2687L-1 0L-0.2687 -0.2687Z", _0 = "M7 0L0 13L5 13L2 24L11 9L6 9L9 0Z", C0 = [[7, 0], [0, 13], [5, 13], [2, 24], [11, 9], [6, 9], [9, 0]], A0 = [".##", "##.", ".#.", "#.."];
function nh(o, { width: n, height: r, colors: l, wave: h = 0.38, soft: b = 6, glow: g = 0.6, columns: v = 6 }) {
  const A = { ...Ua, dawn: "#e5a77e", ...l }, T = g0(A), _ = n, L = r, I = _ / v, k = I / 2, Y = Math.PI * 2, X = o.length ? o : [{ cond: "cloudy", night: !1 }], z = [...Array(v * 2)].map((pt, tt) => {
    const q = X[Math.min(tt, X.length - 1)], V = x0(q.cond), rt = tt % 2 === 1;
    return { cond: q.cond, k: V, night: rt, sky: T[V][rt ? 1 : 0], cover: y0[V] };
  }), N = (pt) => L * (0.5 - h * Math.cos(Y * (pt / I - 0.25)));
  return { C: A, S: z, W: _, H: L, cw: I, sw: k, TAU: Y, yb: N, side: (pt, tt, q) => {
    const V = (pt ? N(tt) - q : q - N(tt)) / Math.max(3, b * 1.4) + 0.5;
    return V <= 0 ? 0 : V >= 1 ? 1 : V;
  }, glowAt: (pt) => {
    const tt = ((pt / I - 0.25) % 1 + 1) % 1, q = Math.max(0, Math.min(v - 1, Math.round(pt / I - 0.25))), V = Math.max(0, Math.min(v - 1, Math.round(pt / I - 0.75))), rt = 1 - (z[2 * q].cover + z[2 * V + 1].cover) / 2, ut = Math.sin(Math.PI * Math.min(1, Math.max(0, N(pt) / L)));
    return { c: tt < 0.5 ? A.dusk : A.dawn, a: g * (0.2 + 0.8 * rt) * ut * ut };
  }, soft: b, tw: I * 0.3, sy: L / 90 };
}
function ih(o, { clock: n = 0, ambient: r = !1, seed: l = 1 }) {
  const { S: h, sw: b, side: g, C: v, TAU: A, sy: T, H: _ } = o, L = n, I = { stars: [], suns: [], moons: [], clouds: [], drops: [], flakes: [], fogs: [], bolts: [] };
  h.forEach((X, z) => {
    const N = cc(l * 977 + z * 131 + 7), et = (z + 0.5) * b, nt = X.night ? { clear: 9, partly: 5, cloudy: 2, fog: 0, rain: 0, storm: 0, snow: 1 }[X.k] : 0;
    for (let pt = 0; pt < nt; pt++) {
      const tt = et + (N() - 0.5) * b * 1.6, q = (6 + N() * 76) * T, V = N() < 0.35, rt = 1.8 + N() * 1.6, ut = g(!0, tt, q) * (V ? 0.95 : 0.7) * (r ? 0.6 + 0.4 * Math.sin(A * L / 2600 + pt * 1.7 + z) : 1);
      ut >= 0.03 && I.stars.push({ x: tt, y: q, big: V, size: rt, o: ut });
    }
    if (!X.night && (X.k === "clear" || X.k === "partly")) {
      const pt = et + (N() - 0.5) * b * 0.3, tt = Math.min(15, b * 0.29);
      I.suns.push({ x: pt, y: 32 * T, rad: tt, halo: tt * 2.8 * (r ? 1 + 0.07 * Math.sin(A * L / 3600 + z) : 1) });
    }
    if (X.night && (X.k === "clear" || X.k === "partly")) {
      const pt = Math.min(0.78, b * 0.55 / 34), tt = et - 23 * pt + (N() - 0.5) * b * 0.2;
      I.moons.push({ x: tt + 23 * pt, y: (4 + (r ? 0.8 * Math.sin(A * L / 5200 + z) : 0)) * T + 23 * pt, d: 46 * pt });
    }
  });
  const k = Math.max(56, Math.min(100, _ * 0.45)), Y = Math.max(1, b / (k * 2.4));
  return h.forEach((X, z) => {
    const N = { clear: 0, partly: 1, cloudy: 3, fog: 0, rain: 3, storm: 3, snow: 2 }[X.k];
    if (!N) return;
    const et = X.k === "partly" ? 1 : Math.round(N * Y), nt = cc(l * 577 + z * 71 + 3), pt = (z + 0.5) * b, tt = X.k === "rain" || X.k === "storm" || X.night ? v.cloudNight : v.cloudDay, q = X.night ? 0.82 : X.k === "storm" ? 0.75 : 1;
    for (let V = 0; V < et; V++) {
      const rt = k / 46 * (X.k === "partly" ? 1 : 0.8 + nt() * 0.4), ut = pt + (X.k === "partly" ? b * 0.12 : ((V + 0.5) / et - 0.5) * b * 0.95 + (nt() - 0.5) * b * 0.5 / et), Tt = (X.k === "partly" ? 40 : 6 + nt() * 26) * T, dt = r ? 2.5 * Math.sin(A * L / 9e3 + z * 1.3 + V * 2.1) : 0, M = r ? 0.9 * Math.sin(A * L / 6100 + z + V) : 0;
      I.clouds.push({ x: ut - 23 * rt + dt, y: Tt - 15.33 * rt + M, w: 46 * rt, h: 30.66 * rt, fill: tt, o: q * (et > 1 && V === 0 ? 0.85 : 1) });
    }
  }), h.forEach((X, z) => {
    const N = cc(l * 313 + z * 29 + 11), et = (z + 0.5) * b, nt = X.cond === "pouring" ? 16 : X.cond === "rainy" || X.cond === "hail" ? 9 : X.cond === "lightning-rainy" ? 12 : X.cond === "snowy-rainy" ? 5 : 0;
    for (let tt = 0; tt < nt; tt++) {
      let q = et + (N() - 0.5) * b * 1.05, V = 44 + N() * 36, rt = 1;
      if (r) {
        const Tt = ((V - 44 + L * 0.04) % 36 + 36) % 36;
        q -= 0.21 * (Tt - (V - 44)), V = 44 + Tt, rt = Math.min(1, Tt / 6, (36 - Tt) / 6);
      }
      V *= T;
      const ut = g(X.night, q, V) * rt;
      ut >= 0.05 && I.drops.push({ x: q, y: V, o: ut });
    }
    const pt = X.cond === "snowy" ? 11 : X.cond === "snowy-rainy" ? 6 : 0;
    for (let tt = 0; tt < pt; tt++) {
      let q = et + (N() - 0.5) * b * 1.05, V = 40 + N() * 44, rt = 1;
      if (r) {
        const Tt = ((V - 40 + L * 9e-3) % 44 + 44) % 44;
        V = 40 + Tt, q += 1.6 * Math.sin(A * L / 2800 + tt * 1.9 + z), rt = Math.min(1, Tt / 6, (44 - Tt) / 6);
      }
      V *= T;
      const ut = g(X.night, q, V) * rt;
      ut >= 0.05 && I.flakes.push({ x: q, y: V, o: ut });
    }
    if (X.k === "fog") {
      const tt = X.night ? "#c8ccd6" : "#ffffff", q = X.night ? 0.28 : 0.62, V = r ? 4 * Math.sin(A * L / 8e3 + z) : 0;
      for (let rt = 0; rt < 4; rt++) I.fogs.push({ x: et - b * 0.75 + rt % 2 * b * 0.18 + (rt % 2 ? V : -V), y: (30 + rt * 13) * T, w: b * 1.3, c: tt, a: q });
    }
    if (X.k === "storm") {
      const tt = (L / 3400 + z * 0.37) % 1;
      I.bolts.push({ x: et + (N() - 0.5) * b * 0.3 - 5, y: 36 * T, o: r && !(tt < 0.05 || tt > 0.09 && tt < 0.12) ? 0.8 : 1 });
    }
  }), I;
}
function L0(o, n, r, l, h, b, g, v) {
  const { S: A, C: T, cw: _, yb: L, glowAt: I, soft: k, tw: Y, sy: X } = o, z = new Array(r * l), N = new Uint8Array(r * l), et = new Uint8Array(r * l), nt = (Z, lt, ct, bt, gt) => {
    ct == null || Z < 0 || lt < 0 || Z >= r || lt >= l || (bt >= 1 || bt > Jo(Z + 5, lt + 3)) && (z[lt * r + Z] = ct, N[lt * r + Z] = gt);
  }, pt = (Z, lt, ct, bt) => {
    for (let gt = Math.max(0, Math.floor(lt - ct) - 1); gt <= Math.min(l - 1, lt + ct + 1); gt++) for (let it = Math.max(0, Math.floor(Z - ct) - 1); it <= Math.min(r - 1, Z + ct + 1); it++) bt(it, gt, it + 0.5 - Z, gt + 0.5 - lt);
  }, tt = (Z, lt, ct) => {
    for (let gt = 0; gt < Z.length - 1; gt++) {
      const it = (gt + lt) * _;
      if (ct < it - Y / 2) return [Z[gt], Z[gt], 0];
      if (ct <= it + Y / 2) return [Z[gt], Z[gt + 1], (ct - it + Y / 2) / Y];
    }
    const bt = Z[Z.length - 1];
    return [bt, bt, 0];
  }, q = A.filter((Z) => !Z.night).map((Z) => Z.sky), V = A.filter((Z) => Z.night).map((Z) => Z.sky), rt = k / b, ut = 16 * X / b;
  for (let Z = 0; Z < r; Z++) {
    const lt = (Z + 0.5) * h, ct = L(lt) / b, bt = tt(q, 0.75, lt), gt = tt(V, 1.25, lt), it = I(lt);
    for (let O = 0; O < l; O++) {
      const vt = Jo(Z, O), Mt = O + 0.5 - ct, jt = (rt > 0.01 ? tn(0.5 + Mt / rt) : Mt > 0 ? 1 : 0) > vt;
      let ee = jt ? bt[2] > vt ? bt[1] : bt[0] : gt[2] > vt ? gt[1] : gt[0];
      (jt ? tn(((O + 0.5) / l - 0.45) / 0.55) * 0.7 : tn(1 - (O + 0.5) / (l * 0.55)) * 0.7) > Jo(Z + 2, O + 5) && (ee = jt ? $a(ee, "#ffffff", 0.18) : $a(ee, "#000000", 0.25)), jt && Mt >= 0 && Mt < ut && it.a * 1.3 * (1 - Mt / ut) > Jo(Z + 6, O + 1) && (ee = it.c), z[O * r + Z] = ee, et[O * r + Z] = jt ? 0 : 1;
    }
  }
  const Tt = $a(T.sun, "#ffffff", 0.55), dt = $a(T.moon, "#ffffff", 0.6);
  n.stars.forEach((Z) => {
    const lt = Math.floor(Z.x / h), ct = Math.floor(Z.y / b);
    if (lt < 0 || ct < 0 || lt >= r || ct >= l || !et[ct * r + lt] || Z.o < 0.15) return;
    const bt = Z.o > 0.45 ? T.star : $a(T.star, z[ct * r + lt], 0.5), gt = Z.big && Z.o > 0.6 ? Math.floor(Z.size / h) : 0;
    nt(lt, ct, bt, 1, Fc);
    for (let it = 1; it <= gt; it++) [[lt - it, ct], [lt + it, ct], [lt, ct - it], [lt, ct + it]].forEach((O) => {
      O[0] >= 0 && O[1] >= 0 && O[0] < r && O[1] < l && et[O[1] * r + O[0]] && nt(O[0], O[1], bt, 1, Fc);
    });
  }), n.suns.forEach((Z) => {
    const lt = Math.max(1.5, Z.rad / h), ct = Z.x / h, bt = Z.y / b, gt = Z.halo / h * 0.85;
    if (pt(ct, bt, gt, (it, O, vt, Mt) => {
      const jt = Math.sqrt(vt * vt + Mt * Mt);
      jt > lt && jt < gt && !et[O * r + it] && nt(it, O, Tt, 0.3 * (1 - (jt - lt) / (gt - lt)), 0);
    }), v) {
      const it = Math.floor(g / 500) % 2, O = Math.max(1, lt * 0.3);
      for (let vt = 0; vt < 8; vt++) if (vt % 2 === it) for (let Mt = lt + 1.2; Mt < lt + 1.2 + O; Mt += 0.7) nt(Math.floor(ct + Math.cos(vt * Math.PI / 4) * Mt), Math.floor(bt + Math.sin(vt * Math.PI / 4) * Mt), T.sun, 1, oh);
    }
    pt(ct, bt, lt, (it, O, vt, Mt) => {
      vt * vt + Mt * Mt <= lt * lt && nt(it, O, tn(((Mt / lt + 1) / 2 - 0.6) / 0.4) > Jo(it, O) ? T.sunEdge : T.sun, 1, Qu);
    });
  }), n.moons.forEach((Z) => {
    const lt = Math.max(1.5, Z.d * 0.37 / h), ct = Z.x / h, bt = Z.y / b, gt = ct + 0.547 * lt, it = bt - 0.503 * lt, O = 0.82 * lt;
    pt(ct, bt, lt, (vt, Mt, jt, ee) => {
      if (jt * jt + ee * ee > lt * lt) return;
      const je = vt + 0.5 - gt, ma = Mt + 0.5 - it;
      je * je + ma * ma > O * O && nt(vt, Mt, tn((ee + lt) / (2 * lt) * 1.1 - 0.1) > Jo(vt, Mt) ? T.moon : dt, 1, th);
    });
  }), n.clouds.forEach((Z) => {
    const lt = Math.max(3, Z.w / h), ct = lt * 0.6665, bt = Z.x / h, gt = Z.y / b, it = $a(Z.fill, "#000000", 0.16);
    for (let O = Math.max(0, Math.floor(gt) - 1); O <= Math.min(l - 1, gt + ct + 1); O++) for (let vt = Math.max(0, Math.floor(bt) - 1); vt <= Math.min(r - 1, bt + lt + 1); vt++) {
      const Mt = (vt + 0.5 - bt) / lt, jt = (O + 0.5 - gt) / lt;
      Fp(Mt, jt) && nt(vt, O, !Fp(Mt, jt + 1 / lt) || tn((jt - 0.42) / 0.25) * 0.8 > Jo(vt, O) ? it : Z.fill, Z.o, eh);
    }
  }), n.fogs.forEach((Z) => {
    const lt = Math.floor(Z.y / b), ct = Math.max(lt, Math.floor((Z.y + 6 * X) / b) - 1), bt = Math.floor(Z.x / h), gt = Math.floor((Z.x + Z.w) / h);
    for (let it = lt; it <= ct; it++) for (let O = bt; O <= gt; O++) {
      const vt = (O - bt) / Math.max(1, gt - bt);
      nt(O, it, Z.c, Z.a * (vt < 0.25 ? vt / 0.25 : vt > 0.75 ? (1 - vt) / 0.25 : 1), 0);
    }
  });
  const M = Math.max(2, Math.round(9 / b));
  n.drops.forEach((Z) => {
    const lt = Z.x / h, ct = Math.floor(Z.y / b);
    for (let bt = 0; bt < M; bt++) nt(Math.floor(lt - 0.208 * bt * b / h), ct + bt, T.rain, Z.o, ah);
  });
  const It = Math.max(0, Math.round(4.4 / h / 2.6));
  return n.flakes.forEach((Z) => {
    const lt = Math.floor(Z.x / h), ct = Math.floor(Z.y / b);
    nt(lt, ct, T.snow, Z.o, Ii);
    for (let bt = 1; bt <= It; bt++)
      nt(lt - bt, ct, T.snow, Z.o, Ii), nt(lt + bt, ct, T.snow, Z.o, Ii), nt(lt, ct - bt, T.snow, Z.o, Ii), nt(lt, ct + bt, T.snow, Z.o, Ii);
  }), n.bolts.forEach((Z) => {
    if (h <= 3.5)
      for (let lt = Math.floor(Z.y / b); lt <= (Z.y + 24) / b; lt++) for (let ct = Math.floor(Z.x / h); ct <= (Z.x + 11) / h; ct++)
        w0(C0, (ct + 0.5) * h - Z.x, (lt + 0.5) * b - Z.y) && nt(ct, lt, T.sun, 1, Is);
    else {
      const lt = Math.round(Z.x / h), ct = Math.round(Z.y / b);
      A0.forEach((bt, gt) => bt.split("").forEach((it, O) => {
        it === "#" && nt(lt + O, ct + gt, T.sun, 1, Is);
      }));
    }
  }), { col: z, ids: N };
}
function T0(o, n) {
  const r = n.px, l = Math.max(6, Math.round(n.width / r)), h = Math.max(6, Math.round(n.height / r)), b = n.width / l, g = n.height / h, v = n.ambient ? Math.floor((n.clock || 0) / 100) * 100 : 0, A = (k) => {
    const Y = nh(k, n);
    return L0(Y, ih(Y, { clock: v, ambient: n.ambient, seed: n.seed }), l, h, b, g, v, n.ambient);
  }, T = A(o), _ = n.reveal == null ? 1 : tn(n.reveal);
  let L = T.col, I = T.ids;
  if (_ < 1) {
    const k = n.prev ? A(n.prev) : null, Y = _ * (l + 12);
    L = new Array(l * h), I = new Uint8Array(l * h);
    for (let X = 0; X < l * h; X++) {
      const z = X % l, N = X / l | 0;
      (n.reduce ? _ : tn((Y - z) / 12)) > Jo(z, N) ? (L[X] = T.col[X], I[X] = T.ids[X]) : k ? (L[X] = k.col[X], I[X] = k.ids[X]) : (L[X] = null, I[X] = 255);
    }
  }
  return v0(L, I, l, h, { oneBit: n.oneBit, ink: n.ink || "#26221e", paper: n.paper || "#fbf9f6", snowInk: !1 });
}
function D0(o, n, r) {
  const l = r.width, h = r.height, b = r.reveal == null ? 1 : tn(r.reveal), g = (I, k) => {
    const Y = nh(k, r);
    E0(I, Y, ih(Y, r));
  };
  if (o.clearRect(0, 0, l, h), b >= 1) {
    g(o, n);
    return;
  }
  if (r.prev && g(o, r.prev), r.reduce) {
    o.save(), o.globalAlpha = b, g(o, n), o.restore();
    return;
  }
  const v = o.canvas, A = v.__wxOff || (v.__wxOff = document.createElement("canvas"));
  (A.width !== v.width || A.height !== v.height) && (A.width = v.width, A.height = v.height);
  const T = A.getContext("2d");
  T.setTransform(o.getTransform()), T.clearRect(0, 0, l, h), g(T, n);
  const _ = b * (l + 64) - 64, L = T.createLinearGradient(_, 0, _ + 64, 0);
  L.addColorStop(0, "rgba(0,0,0,1)"), L.addColorStop(1, "rgba(0,0,0,0)"), T.globalCompositeOperation = "destination-in", T.fillStyle = L, T.fillRect(0, 0, l, h), T.globalCompositeOperation = "source-over", o.save(), o.setTransform(1, 0, 0, 1, 0, 0), o.drawImage(A, 0, 0), o.restore();
}
function E0(o, n, r) {
  const { W: l, H: h, S: b, C: g, cw: v, yb: A, glowAt: T, soft: _, tw: L, sy: I } = n, k = o.getTransform().a || 1, Y = (M) => {
    o.shadowColor = M ? "rgba(28,18,8,.22)" : "transparent", o.shadowBlur = M ? 4 * k : 0, o.shadowOffsetY = M ? 1.5 * k : 0;
  }, X = (M, It) => {
    const Z = Bs(M);
    return "rgba(" + Z[0] + "," + Z[1] + "," + Z[2] + "," + Math.max(0, Math.min(1, It)).toFixed(3) + ")";
  }, z = (M, It) => {
    const Z = o.createLinearGradient(0, 0, l, 0);
    Z.addColorStop(0, M[0]);
    for (let lt = 0; lt < M.length - 1; lt++) {
      const ct = (lt + It) * v, bt = (ct - L / 2) / l, gt = (ct + L / 2) / l;
      bt > 0 && bt < 1 && Z.addColorStop(bt, M[lt]), gt > 0 && gt < 1 && Z.addColorStop(gt, M[lt + 1]);
    }
    return Z.addColorStop(1, M[M.length - 1]), Z;
  }, N = Math.max(24, Math.ceil(l / 4)), et = (M, It) => {
    o.beginPath();
    for (let Z = 0; Z <= N; Z++) {
      const lt = l * Z / N, ct = M == null ? 0 : A(lt) + M;
      Z ? o.lineTo(lt, ct) : o.moveTo(lt, ct);
    }
    for (let Z = N; Z >= 0; Z--) {
      const lt = l * Z / N;
      o.lineTo(lt, A(lt) + It);
    }
    o.closePath(), o.fill();
  };
  o.save(), o.fillStyle = z(b.filter((M) => !M.night).map((M) => M.sky), 0.75), o.fillRect(0, 0, l, h);
  const nt = o.createLinearGradient(0, 0, l, 0);
  for (let M = 0; M <= 64; M++) {
    const It = T(l * M / 64);
    nt.addColorStop(M / 64, X(It.c, Math.min(1, It.a)));
  }
  o.fillStyle = nt;
  for (let M = 0; M < 8; M++)
    o.globalAlpha = 1 - M / 8, et(M * 2 * I, (M + 1) * 2 * I);
  o.fillStyle = z(b.filter((M) => M.night).map((M) => M.sky), 1.25);
  const pt = Math.max(0.5, _), tt = 6;
  o.globalAlpha = 1, et(null, -pt);
  for (let M = 0; M < tt; M++)
    o.globalAlpha = 1 - (M + 0.5) / tt, et(-pt + 2 * pt * M / tt, -pt + 2 * pt * (M + 1) / tt);
  o.globalAlpha = 1;
  const q = new Path2D(S0), V = new Path2D(M0), rt = new Path2D(k0), ut = new Path2D(_0);
  o.fillStyle = g.star, r.stars.forEach((M) => {
    o.globalAlpha = M.o, M.big ? (o.save(), o.translate(M.x, M.y), o.scale(M.size, M.size), o.fill(q), o.restore()) : (o.beginPath(), o.arc(M.x, M.y, 0.8, 0, Math.PI * 2), o.fill());
  }), o.globalAlpha = 1;
  const Tt = $a(g.sun, "#ffffff", 0.55);
  r.suns.forEach((M) => {
    const It = o.createRadialGradient(M.x, M.y, 0, M.x, M.y, M.halo);
    It.addColorStop(0, X(Tt, 0.42)), It.addColorStop(0.7, X(Tt, 0)), o.fillStyle = It, o.beginPath(), o.arc(M.x, M.y, M.halo, 0, Math.PI * 2), o.fill();
    const Z = o.createLinearGradient(0, M.y - M.rad, 0, M.y + M.rad);
    Z.addColorStop(0.6, g.sun), Z.addColorStop(1, g.sunEdge), o.fillStyle = Z, Y(!0), o.beginPath(), o.arc(M.x, M.y, M.rad, 0, Math.PI * 2), o.fill(), Y(!1);
  });
  const dt = $a(g.moon, "#ffffff", 0.6);
  r.moons.forEach((M) => {
    o.save(), o.translate(M.x - M.d / 2, M.y - M.d / 2), o.scale(M.d / 46, M.d / 46);
    const It = o.createLinearGradient(0, 6, 0, 40);
    It.addColorStop(0, dt), It.addColorStop(1, g.moon), o.fillStyle = It, Y(!0), o.fill(V), Y(!1), o.restore();
  }), r.clouds.forEach((M) => {
    o.save(), o.globalAlpha = M.o, o.translate(M.x, M.y), o.scale(M.w / 46, M.h / 30.66), o.translate(-4, -9.67), o.fillStyle = M.fill, Y(!0), o.fill(rt), Y(!1), o.restore();
  }), r.fogs.forEach((M) => {
    const It = o.createLinearGradient(M.x, 0, M.x + M.w, 0);
    It.addColorStop(0, X(M.c, 0)), It.addColorStop(0.25, X(M.c, M.a)), It.addColorStop(0.75, X(M.c, M.a)), It.addColorStop(1, X(M.c, 0)), o.fillStyle = It, o.fillRect(M.x, M.y, M.w, 6 * I);
  }), o.fillStyle = g.rain, r.drops.forEach((M) => {
    o.save(), o.globalAlpha = M.o, o.translate(M.x, M.y), o.rotate(12 * Math.PI / 180), o.fillRect(-1.5, 0, 3, 9), o.restore();
  }), o.fillStyle = g.snow, r.flakes.forEach((M) => {
    o.globalAlpha = M.o, o.beginPath(), o.arc(M.x, M.y, 2.2, 0, Math.PI * 2), o.fill();
  }), o.fillStyle = g.sun, r.bolts.forEach((M) => {
    o.save(), o.globalAlpha = M.o, o.translate(M.x, M.y), o.fill(ut), o.restore();
  }), o.restore();
}
const B0 = (o) => o === "sunny" ? "clear" : o === "clear-night" ? "night" : o === "partlycloudy" ? "partly" : ["rainy", "pouring", "lightning", "lightning-rainy", "hail"].includes(o) ? "rain" : ["snowy", "snowy-rainy"].includes(o) ? "snow" : "cloudy", Pi = { s: "M41.0875 21.224C40.4398 17.9648 38.6815 15.0313 36.1125 12.9237C33.5435 10.816 30.3229 9.66488 27 9.66651C21.4608 9.66651 16.65 12.8098 14.2542 17.3907C11.4355 17.6995 8.83007 19.0382 6.93769 21.1499C5.0453 23.2616 3.99919 25.9976 4 28.8332C4 31.8832 5.2116 34.8082 7.36827 36.9649C9.52494 39.1216 12.45 40.3332 15.5 40.3332H40.4167C41.6752 40.3332 42.9213 40.0853 44.084 39.6037C45.2468 39.1221 46.3032 38.4162 47.1931 37.5263C48.083 36.6364 48.7889 35.5799 49.2705 34.4172C49.7521 33.2545 50 32.0083 50 30.7498C50 25.6898 46.0708 21.5882 41.0875 21.224Z", sp: "M41.025 27.045C40.5181 24.4943 39.142 22.1985 37.1315 20.5491C35.121 18.8996 32.6005 17.9987 30 18C25.665 18 21.9 20.46 20.025 24.045C17.8191 24.2867 15.7801 25.3344 14.2991 26.987C12.8181 28.6396 11.9994 30.7809 12 33C12 35.3869 12.9482 37.6761 14.636 39.364C16.3239 41.0518 18.6131 42 21 42H40.5C41.4849 42 42.4602 41.806 43.3701 41.4291C44.2801 41.0522 45.1069 40.4997 45.8033 39.8033C46.4997 39.1069 47.0522 38.2801 47.4291 37.3701C47.806 36.4602 48 35.4849 48 34.5C48 30.54 44.925 27.33 41.025 27.045Z", lp: "M70.8016 48.008C69.9751 43.8493 67.7316 40.1062 64.4536 37.4168C61.1755 34.7275 57.0661 33.2587 52.8261 33.2607C45.7581 33.2607 39.6196 37.2716 36.5625 43.1167C32.9659 43.5108 29.6414 45.219 27.2267 47.9135C24.8121 50.608 23.4772 54.0991 23.4783 57.7173C23.4783 61.609 25.0243 65.3414 27.7761 68.0933C30.528 70.8452 34.2604 72.3912 38.1522 72.3912H69.9456C71.5515 72.3912 73.1416 72.0749 74.6252 71.4604C76.1088 70.8458 77.4568 69.9451 78.5923 68.8096C79.7278 67.6741 80.6286 66.3261 81.2431 64.8425C81.8576 63.3589 82.1739 61.7688 82.1739 60.1629C82.1739 53.7064 77.1603 48.4727 70.8016 48.008Z", lc: "M65.3723 37.5398C64.4356 32.8266 61.8929 28.5843 58.1778 25.5364C54.4627 22.4885 49.8054 20.8238 45 20.8262C36.9897 20.8262 30.0326 25.3718 26.5679 31.9963C22.4918 32.4429 18.724 34.3788 15.9874 37.4326C13.2508 40.4864 11.738 44.443 11.7391 48.5436C11.7391 52.9542 13.4913 57.1842 16.6101 60.3031C19.7289 63.4219 23.9589 65.174 28.3696 65.174H64.4022C66.2221 65.174 68.0243 64.8155 69.7057 64.1191C71.3871 63.4226 72.9149 62.4018 74.2018 61.1149C75.4887 59.828 76.5095 58.3002 77.2059 56.6188C77.9024 54.9374 78.2609 53.1353 78.2609 51.3153C78.2609 43.9979 72.5788 38.0664 65.3723 37.5398Z", lr: "M62.9755 28.4431C62.149 24.2844 59.9055 20.5412 56.6275 17.8519C53.3494 15.1626 49.24 13.6937 45 13.6958C37.9321 13.6958 31.7935 17.7067 28.7364 23.5518C25.1398 23.9459 21.8153 25.654 19.4006 28.3485C16.986 31.043 15.6511 34.5342 15.6522 38.1523C15.6522 42.0441 17.1982 45.7765 19.9501 48.5284C22.7019 51.2802 26.4343 52.8262 30.3261 52.8262H62.1196C63.7254 52.8262 65.3155 52.5099 66.7991 51.8954C68.2827 51.2809 69.6307 50.3802 70.7662 49.2447C71.9017 48.1092 72.8025 46.7611 73.417 45.2775C74.0315 43.7939 74.3478 42.2038 74.3478 40.598C74.3478 34.1415 69.3342 28.9078 62.9755 28.4431Z" }, vs = {
  s: ["M21.0459 6.11182C19.2847 8.44583 18.2402 11.3513 18.2402 14.5005C18.2405 22.199 24.4811 28.4398 32.1797 28.4399C34.9446 28.4399 37.5211 27.634 39.6885 26.2456C38.1734 34.0818 31.2788 40.0005 23 40.0005C13.6113 40.0005 6.00026 32.3891 6 23.0005C6 14.2725 12.5775 7.08102 21.0459 6.11182Z", 6.11, 40],
  l: ["M41.1747 11.959C37.7298 16.5251 35.6875 22.2086 35.6874 28.3691C35.6874 43.4321 47.8979 55.6435 62.9608 55.6436C68.3701 55.6436 73.411 54.0676 77.6512 51.3516C74.6865 66.6826 61.197 78.2607 44.9999 78.2607C26.6305 78.2607 11.7391 63.3694 11.7391 45C11.7392 27.9244 24.6071 13.8562 41.1747 11.959Z", 11.96, 78.26],
  sp: ["M16.6201 5.0791C15.3771 6.72655 14.6397 8.7772 14.6396 11C14.6396 16.4345 19.046 20.8398 24.4805 20.8398C26.4326 20.8398 28.2502 20.2686 29.7803 19.2881C28.7119 24.821 23.8449 29 18 29C11.3726 29 6 23.6274 6 17C6 10.8393 10.6426 5.76349 16.6201 5.0791Z", 5.08, 29],
  lp: ["M32.5175 9.93848C30.0859 13.1616 28.6435 17.1729 28.6434 21.5215C28.6434 32.1541 37.2628 40.7733 47.8954 40.7734C51.7136 40.7734 55.2724 39.6622 58.2655 37.7451C56.1724 48.5666 46.6506 56.7391 35.2177 56.7393C22.251 56.7393 11.7391 46.2274 11.7391 33.2607C11.7393 21.2073 20.8226 11.2776 32.5175 9.93848Z", 9.94, 56.74]
}, dc = (o, n) => '<path class="' + n + '" d="' + o + '"/>', P0 = (o, n) => ' style="animation-delay:-' + Math.round(o * 137 % n) + 'ms"', ja = (o, n, r, l) => {
  const h = r * 0.2687;
  return '<path class="wbTwinkle" fill="#fff"' + (l < 1 ? ' opacity="' + l + '"' : "") + P0(o, 2400) + ' d="M' + o + " " + (n - r) + "L" + (o + h) + " " + (n - h) + "L" + (o + r) + " " + n + "L" + (o + h) + " " + (n + h) + "L" + o + " " + (n + r) + "L" + (o - h) + " " + (n + h) + "L" + (o - r) + " " + n + "L" + (o - h) + " " + (n - h) + 'Z"/>';
}, qp = ([o, n, r], l) => '<path class="wbMoonPath" d="' + o + '" fill="url(#' + l + ')"/><defs><linearGradient id="' + l + '" x1="0" y1="' + n + '" x2="0" y2="' + r + '" gradientUnits="userSpaceOnUse"><stop stop-color="#FFF4C7"/><stop offset="1" stop-color="#F2C95E"/></linearGradient></defs>', R0 = (o, n) => n ? '<circle class="wbSunDisc" cx="45" cy="45" r="33.26" fill="url(#' + o + ')"/><defs><linearGradient id="' + o + '" x1="12" y1="8.5" x2="67" y2="73.5" gradientUnits="userSpaceOnUse"><stop offset=".653" stop-color="#FFE100"/><stop offset="1" stop-color="#F2C159"/></linearGradient></defs>' : '<circle class="wbSunDisc" cx="23" cy="23" r="17" fill="url(#' + o + ')"/><defs><linearGradient id="' + o + '" x1="23" y1="6" x2="23" y2="40" gradientUnits="userSpaceOnUse"><stop offset=".606" stop-color="#FFE100"/><stop offset="1" stop-color="#FFAA00"/></linearGradient></defs>', H0 = (o) => (o ? ["29.35", "43.04", "56.74"].map((n, r) => '<g class="wbDrop" style="animation-delay:-' + r * 317 + 'ms"><rect class="wbAccent" x="' + n + '" y="60.65" width="5.87" height="15.65" rx="2.93" transform="rotate(12 ' + n + ' 60.65)"/></g>') : [19, 26, 33].map((n, r) => '<g class="wbDrop" style="animation-delay:-' + r * 317 + 'ms"><rect class="wbAccent" width="3.03" height="9.41" rx="1.51" transform="matrix(0.9698 0.244 -0.1768 0.9843 ' + n + ' 38)"/></g>')).join(""), O0 = (o) => (o ? [[33.67, 67.67], [47.67, 64.67], [61.67, 67.67], [40.67, 77.67], [54.67, 77.67]] : [[21.2, 42.2], [29.2, 40.2], [37.2, 42.2], [25.2, 48.2], [33.2, 48.2]]).map(([n, r], l) => '<circle class="wbFlake" style="animation-delay:-' + l * 640 + 'ms" cx="' + n + '" cy="' + r + '" r="' + (o ? 3.67 : 2.2) + '" fill="#fff"/>').join("");
function N0(o, n, r, l) {
  const h = (b) => '<g filter="url(#' + l + '-sh)">' + b + "</g>";
  return o === "clear" ? n ? h(qp(r ? vs.l : vs.s, l)) + (r ? ja(70, 20, 5.83, 1) + ja(78.33, 41.67, 3.75, 0.8) + ja(60, 71.67, 3.33, 0.6) : ja(42, 12, 3.5, 1) + ja(47, 25, 2.25, 0.8) + ja(36, 43, 2, 0.6)) : h(R0(l, r)) : o === "partly" ? h(n ? qp(r ? vs.lp : vs.sp, l) : r ? '<circle class="wbSunDisc" cx="35.22" cy="33.26" r="23.48" fill="#FFE100"/>' : '<circle class="wbSunDisc" cx="18" cy="17" r="12" fill="#FFE100"/>') + h(dc(r ? Pi.lp : Pi.sp, n ? "wbCloudLight" : "wbBright")) + (n ? r ? ja(73.33, 16.67, 4.17, 0.9) : ja(44, 10, 2.5, 0.9) : "") : o === "cloudy" ? h(dc(r ? Pi.lc : Pi.s, n ? "wbCloudLight" : "wbBright")) + (n ? r ? ja(15, 15, 3.75, 0.8) + ja(76.67, 13.33, 2.92, 0.6) : ja(9, 9, 2.25, 0.8) + ja(46, 8, 1.75, 0.6) : "") : h(dc(r ? Pi.lr : Pi.s, "wbCloudLight")) + (o === "rain" ? H0(r) : O0(r));
}
const I0 = (o, n) => '<defs><filter id="' + o + '-sh" x="-25%" y="-25%" width="150%" height="160%"><feDropShadow dx="0" dy="' + (n ? 1.6 : 1) + '" stdDeviation="' + (n ? 1.8 : 1.1) + '" flood-color="#1c1208" flood-opacity=".22"/></filter></defs>';
function rh(o, n, r, l) {
  let h = B0(o);
  const b = h === "night" || !!r;
  h === "night" && (h = "clear");
  const g = n ? 90 : 54;
  return { k: h, night: b, svg: '<svg viewBox="0 0 ' + g + " " + g + '">' + I0(l, n) + N0(h, b, n, l) + "</svg>" };
}
const F0 = [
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
], ys = (o, n) => (F0[n % 8 * 8 + o % 8] + 0.5) / 64, co = (o) => [parseInt(o.slice(1, 3), 16), parseInt(o.slice(3, 5), 16), parseInt(o.slice(5, 7), 16)], sa = (o, n, r) => [Math.round(o[0] + (n[0] - o[0]) * r), Math.round(o[1] + (n[1] - o[1]) * r), Math.round(o[2] + (n[2] - o[2]) * r)], Sr = (o) => o < 0 ? 0 : o > 1 ? 1 : o, Wp = (o, n) => {
  let r = o * 374761393 + n * 668265263 ^ 1540483477;
  return r = Math.imul(r ^ r >>> 13, 1274126177), ((r ^ r >>> 16) >>> 0) / 4294967296;
}, ai = [255, 255, 255], ua = co("#26221e"), Vp = co("#0288d1"), q0 = co("#01579b"), pc = co(Ua.cloudDay), uc = co(Ua.cloudNight), xs = co(Ua.dusk), hc = co(Ua.sunEdge), W0 = co(Ua.sun), V0 = 10, jp = 0.3, en = 56, sh = 21;
function j0(o) {
  const n = Array.from({ length: sh }, () => new Array(en).fill(void 0)), r = (g, v, A) => {
    n[v][g] = A;
  }, l = sa(xs, ua, 0.35), h = sa(ua, ai, 0.22);
  for (let g = 0; g <= 6; g++) {
    const v = g < 2 ? en - 2 : en - 1;
    for (let A = 6 - g; A <= v; A++) r(A, g, g < 2 ? l : g === 6 ? h : ua);
  }
  const b = [xs, hc, uc, co(Ua.skyRainDay), sa(xs, ua, 0.2), sa(o, ua, 0.35)];
  [2, 3, 2, 3, 3].forEach((g, v) => {
    const A = 9 + v * 6;
    for (let T = 0; T < g; T++) {
      const _ = b[(v * 2 + T * 3) % b.length];
      for (let L = A; L < A + 5; L++)
        r(L, 7 + T * 2, sa(_, ua, 0.12)), r(L, 8 + T * 2, T === g - 1 ? sa(_, ai, 0.3) : _);
      r(A + 5, 7 + T * 2, ua), r(A + 5, 8 + T * 2, ua);
    }
  });
  for (let g = 7; g <= 12; g++) r(5, g, ua);
  r(5, 13, hc);
  for (let g = 7; g <= 14; g++) for (let v = 42; v <= 51; v++) r(v, g, v === 51 ? uc : pc);
  for (let g = 43; g <= 50; g += 2)
    r(g, 12, ua), r(g, 9, sa(ua, pc, 0.4));
  for (let g = 40; g <= 53; g++) r(g, 14, g === 40 || g === 53 ? uc : pc);
  for (let g = 15; g <= 18; g++) for (let v = 46; v <= 49; v++) r(v, g, g === 18 ? ua : g === 16 ? hc : xs);
  for (let g = 15; g <= 19; g++) r(44, g, ua);
  return r(44, 20, W0), n;
}
function z0(o, n, r, l) {
  const h = Math.max(1, Math.round(o)), b = Math.max(1, Math.round(n)), g = new Uint8ClampedArray(h * b * 4), v = co(l.skyClearDay), A = co(l.skyFogDay), T = j0(v), _ = Math.round(b * 0.55), L = Sr(1 - Math.log(r / jp) / Math.log(V0 / jp)), I = sa(v, A, L), k = (N) => Sr((N - 0.1) / 0.9), Y = Sr((1 - Math.exp(-2 / r) - 0.2) / 0.8), X = Math.round(h / 2 - en / 2), z = _ + 3;
  for (let N = 0; N < b; N++) {
    const et = z - 1 - N, nt = N - z;
    for (let pt = 0; pt < h; pt++) {
      const tt = pt - X;
      let q, V;
      const rt = et >= 0 && et < sh && tt >= 0 && tt < en ? T[et][tt] : void 0;
      if (rt)
        q = rt, V = Y;
      else if (et >= 0 && et <= 1 && tt >= 4 - et && tt <= 5 - et)
        q = sa(ai, Vp, 0.15), V = Y;
      else if (N < _) {
        const dt = Sr(((N + 0.5) / _ - 0.15) / 0.85) * 3, M = Math.min(3, Math.floor(dt + ys(pt + 2, N + 5)));
        q = sa(I, ai, M * 0.1), V = L * 0.95;
      } else {
        const dt = (N - _ + 0.5) / (b - _), M = Math.min(1.5, 6e-3 / (dt * dt)), It = Sr(dt * 1.4) * 3, Z = Math.min(3, Math.floor(It + ys(pt + 1, N + 6)));
        q = sa(Vp, q0, Z / 3);
        const lt = 1 + Math.round(dt * 7), ct = Math.floor(pt / (lt * 3)), bt = 0.06 + 0.16 * dt, gt = pt % (lt * 3) < lt;
        gt && Wp(ct, N) < bt ? q = sa(q, ai, 0.18 + 0.1 * (1 - dt)) : gt && dt > 0.5 && Wp(ct, N - 1) < bt && (q = sa(q, ua, 0.12)), V = k(1 - Math.exp(-M / r)), nt === 0 && tt >= 3 && tt <= 8 ? (q = sa(q, ai, tt < 6 ? 0.8 : 0.45), V = Y) : nt >= 0 && nt <= 2 && tt >= en && tt < en + 40 ? ((1 - (tt - en) / 40) * (nt === 1 ? 0.9 : 0.5) > ys(pt, N + 3) && (q = sa(q, ai, 0.5)), V = Y) : nt === 0 && tt >= 6 && tt < en && (q = sa(q, ua, tt % 2 === 0 ? 0.35 : 0.2), V = Y);
      }
      const ut = V > ys(pt, N) ? A : q, Tt = (N * h + pt) * 4;
      g[Tt] = ut[0], g[Tt + 1] = ut[1], g[Tt + 2] = ut[2], g[Tt + 3] = 255;
    }
  }
  return { data: g, w: h, h: b };
}
const G0 = {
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
}, $0 = 1.6;
function U0(o, n) {
  const r = o ? G0[String(o).toUpperCase()] : void 0;
  if (!r || !(n > 0)) return;
  const l = (b) => Math.abs(Math.log(b[2] / n)), h = r.reduce((b, g) => l(g) < l(b) ? g : b);
  return l(h) <= Math.log($0) ? { from: h[0], to: h[1], km: h[2] } : void 0;
}
const Y0 = (o, n) => n === "mi" ? o * 1.609344 : n === "m" ? o / 1e3 : n === "ft" ? o * 3048e-7 : n === "yd" ? o * 9144e-7 : o, Z0 = (o) => o < 1 ? "very_poor" : o < 4 ? "poor" : o < 10 ? "moderate" : o < 20 ? "good" : o < 40 ? "very_good" : "excellent", Oe = {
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
}, Ne = { standard: "cubic-bezier(.2,0,0,1)", land: "cubic-bezier(.34,1.46,.64,1)", spring: "cubic-bezier(.2,1.2,.4,1)", soft: "cubic-bezier(.4,0,.2,1)", exit: "cubic-bezier(.4,0,1,1)" }, Ge = () => {
  var o;
  return !!((o = window.matchMedia) != null && o.call(window, "(prefers-reduced-motion: reduce)").matches);
};
function K0() {
  const { pivot: o, slider: n, iconbtn: r, warp: l, outline: h } = Oe;
  return [
    ["--pv-persp", o.persp + "px"],
    ["--pv-shine", o.shine / 100],
    ["--pv-size", o.size + "%"],
    ["--pv-ret", o.ret + "ms"],
    ["--pv-ease", Ne[o.ease]],
    ["--ab-blur", n.glow + "px"],
    ["--ab-spread", n.spread + "px"],
    ["--ab-str", n.strength + "%"],
    ["--ab-blur2", n.glow + n.hold + "px"],
    ["--ab-spread2", n.spread + n.hold / 4 + "px"],
    ["--ab-str2", n.holdStrength + "%"],
    ["--ab-grow", "scaleY(" + (1 + (n.grow / 100 - 1) * 3) + ")"],
    ["--ab-in", n.ein + "ms"],
    ["--ab-out", n.eout + "ms"],
    ["--ab-ease", Ne[n.ease]],
    ["--ih-s", r.scale / 100],
    ["--ih-p", r.press / 100],
    ["--ih-dur", r.dur + "ms"],
    ["--ih-ease", Ne[r.ease]],
    ["--ih-tint", "8%"],
    ["--wc-dur", l.cdur + "ms"],
    ["--wc-delay", l.cdelay + "ms"],
    ["--wc-ease", Ne[l.ease]],
    ["--ol-esens", h.glowFrom],
    ["--ol-csens", h.colourFrom],
    ["--ol-cone", h.cone],
    ["--ol-glow", h.glow / 100],
    ["--ol-border", h.border / 100],
    ["--ol-fill", h.fill / 100],
    ["--ol-size", h.size / 100],
    ["--ol-h", h.hue + "deg"],
    ["--ol-in", h.fin + "ms"],
    ["--ol-out", h.fout + "ms"]
  ].map(([b, g]) => b + ":" + g).join(";");
}
const fc = ":is(button.primary,button.pill,.hcBtn,.wbRangeBtn,.activityRow.tap,.hcRow,a.hcRow)", X0 = "#homeView :is(.tfAreaPanel,.tfRoomTile.tfBoardItem)", J0 = 300, Ps = (o) => Math.min(1, J0 / Math.max(1, o)), mc = (o, n) => 1 + (n / 100 - 1) * Ps(o.offsetWidth);
function Q0(o, n) {
  n.style.cssText += ";" + K0();
  let r = null;
  const l = (_) => {
    _.classList.remove("mvMoving", "mvLit"), _.style.setProperty("--rx", "0deg"), _.style.setProperty("--ry", "0deg"), _.style.setProperty("--sc", 1), _._down = !1;
  };
  o.addEventListener("pointermove", (_) => {
    var N, et;
    const L = _.pointerType === "touch" || Ge() ? null : (et = (N = _.target).closest) == null ? void 0 : et.call(N, fc);
    if (r && r !== L && l(r), r = L, !L || L.disabled) return;
    const I = Oe.pivot, k = L.getBoundingClientRect(), Y = (_.clientX - k.left) / k.width, X = (_.clientY - k.top) / k.height, z = 1;
    L.classList.add("mvPv", "mvMoving", "mvLit"), L.style.setProperty("--pv-persp", I.persp / Ps(Math.max(L.offsetWidth, L.offsetHeight)) + "px"), L.style.setProperty("--ry", (z * (Y - 0.5) * 2 * I.tilt * Ps(L.offsetWidth)).toFixed(3) + "deg"), L.style.setProperty("--rx", (z * -(X - 0.5) * 2 * I.tilt * Ps(L.offsetHeight)).toFixed(3) + "deg"), L.style.setProperty("--mx", (Y * 100).toFixed(1) + "%"), L.style.setProperty("--my", (X * 100).toFixed(1) + "%"), L._down || L.style.setProperty("--sc", mc(L, I.lift));
  }, { passive: !0 }), o.addEventListener("pointerout", (_) => {
    r && !r.contains(_.relatedTarget) && (l(r), r = null);
  }), o.addEventListener("pointerdown", (_) => {
    var I, k;
    const L = Ge() ? null : (k = (I = _.target).closest) == null ? void 0 : k.call(I, fc);
    L && (L._down = !0, L.classList.add("mvPv"), L.classList.remove("mvMoving"), L.style.setProperty("--sc", mc(L, Oe.pivot.press)));
  }), o.addEventListener("pointerup", (_) => {
    var I, k;
    const L = (k = (I = _.target).closest) == null ? void 0 : k.call(I, fc);
    L && (L._down = !1, L.style.setProperty("--sc", _.pointerType === "touch" ? 1 : mc(L, Oe.pivot.lift)));
  });
  let h = null;
  o.addEventListener("pointerover", (_) => {
    var L, I, k;
    _.pointerType !== "touch" && ((k = (I = (L = _.target).closest) == null ? void 0 : I.call(L, ".tfBar")) == null || k.classList.add("mvHover"));
  }), o.addEventListener("pointerout", (_) => {
    var I, k;
    const L = (k = (I = _.target).closest) == null ? void 0 : k.call(I, ".tfBar");
    L && !L.contains(_.relatedTarget) && L !== h && L.classList.remove("mvHover");
  }), o.addEventListener("pointerdown", (_) => {
    var I, k;
    const L = (k = (I = _.target).closest) == null ? void 0 : k.call(I, ".tfBar");
    L && (h = L, L.classList.add("mvHold"));
  });
  const b = (_) => {
    if (!h) return;
    h.classList.remove("mvHold");
    const L = h.getBoundingClientRect();
    (_.pointerType === "touch" || _.clientX < L.left || _.clientX > L.right || _.clientY < L.top || _.clientY > L.bottom) && h.classList.remove("mvHover"), h = null;
  };
  window.addEventListener("pointerup", b, !0), window.addEventListener("pointercancel", b, !0), o.addEventListener("focusin", (_) => {
    var L, I;
    (I = (L = _.target).matches) != null && I.call(L, ".tfBar:focus-visible") && _.target.classList.add("mvHover");
  }), o.addEventListener("focusout", (_) => {
    var L;
    (L = _.target.classList) == null || L.remove("mvHover", "mvHold");
  }), o.addEventListener("keydown", (_) => {
    var I, k;
    const L = (k = (I = _.target).closest) == null ? void 0 : k.call(I, ".tfBar");
    !L || !["ArrowRight", "ArrowUp", "ArrowLeft", "ArrowDown", "PageUp", "PageDown", "Home", "End"].includes(_.key) || (L.classList.add("mvHold"), clearTimeout(L._k), L._k = setTimeout(() => L.classList.remove("mvHold"), 350));
  }), o.addEventListener("click", (_) => {
    var I, k;
    const L = (k = (I = _.target).closest) == null ? void 0 : k.call(I, "button.tfIcon[data-act]");
    L && t1(L);
  });
  let g = null;
  const v = (_, L, I) => {
    _.querySelector(":scope>.mvEdge") || _.insertAdjacentHTML("afterbegin", '<span class="mvEdgeFill" aria-hidden="true"></span><span class="mvEdge" aria-hidden="true"><i></i></span>');
    const k = _.getBoundingClientRect(), Y = k.width / 2, X = k.height / 2, z = L.clientX - k.left - Y, N = L.clientY - k.top - X, et = z ? Y / Math.abs(z) : 1 / 0, nt = N ? X / Math.abs(N) : 1 / 0, pt = Math.min(Math.max(1 / Math.min(et, nt), 0), 1);
    let tt = Math.atan2(N, z) * 180 / Math.PI + 90;
    tt < 0 && (tt += 360);
    const q = I ? 100 : pt * 100;
    _.style.setProperty("--edge-proximity", q.toFixed(3)), _.style.setProperty("--cursor-angle", tt.toFixed(3) + "deg"), _.classList.toggle("mvLitEdge", I || q >= Oe.outline.lightAt);
  }, A = (_) => {
    _.classList.remove("mvLitEdge"), _.style.setProperty("--edge-proximity", "0"), _._down = !1;
  }, T = (_) => {
    var I;
    const L = (I = _.closest) == null ? void 0 : I.call(_, X0);
    return L && !n.classList.contains("tfEditing") ? L : null;
  };
  o.addEventListener("pointermove", (_) => {
    if (_.pointerType === "touch") return;
    const L = T(_.target);
    g && g !== L && A(g), g = L, L && !L._down && v(L, _, !1);
  }, { passive: !0 }), o.addEventListener("pointerout", (_) => {
    g && !g.contains(_.relatedTarget) && (A(g), g = null);
  }), o.addEventListener("pointerdown", (_) => {
    const L = T(_.target);
    L && Oe.outline.press && (L._down = !0, v(L, _, !0));
  }), o.addEventListener("pointerup", (_) => {
    const L = T(_.target);
    L && (L._down = !1, _.pointerType === "touch" ? A(L) : v(L, _, !1));
  }), new MutationObserver((_) => {
    var L;
    for (const I of _) {
      const k = I.target;
      if (I.type === "attributes") {
        (L = k.classList) != null && L.contains("tfMoreBackdrop") && !k.hidden && I.oldValue !== null && zp(k);
        continue;
      }
      I.addedNodes.forEach((Y) => {
        Y.nodeType === 1 && Y.classList.contains("tfMoreBackdrop") && !Y.hidden && zp(Y);
      });
    }
  }).observe(n, { childList: !0, subtree: !0, attributes: !0, attributeFilter: ["hidden"], attributeOldValue: !0 });
}
const lh = (o) => o.closest("[data-k],.tfMore,.tfMorePair") || o.getRootNode();
function ch(o, n) {
  const r = [];
  for (let l = o; l && l !== n && l.parentNode; l = l.parentNode) r.unshift([...l.parentNode.children].indexOf(l));
  return r;
}
const dh = (o, n) => n.reduce((r, l) => r == null ? void 0 : r.children[l], o);
function t1(o) {
  var k;
  if (Ge() || o._warp) return;
  const n = Oe.warp, r = n.amount / 100, l = o.firstElementChild;
  if (!l) return;
  const h = { squash: { scale: 1 + 0.35 * r + " " + (1 - 0.55 * r) }, pinch: { scale: String(1 - 0.5 * r) }, twist: { rotate: 140 * r + "deg", scale: String(1 - 0.35 * r) }, flip: { rotate: "y 90deg" } }[n.style], b = "blur(" + 2 * r + "px)", g = o.getRootNode(), v = lh(o), A = (k = v.dataset) == null ? void 0 : k.k, T = ch(o, v), _ = o.getAttribute("aria-pressed") + "|" + o.dataset.act;
  o._warp = 1;
  const L = l.animate([{ scale: "1", rotate: "none", filter: "blur(0px)" }, { ...h, filter: b }], { duration: n.win, easing: Ne.exit, fill: "forwards" }), I = performance.now();
  L.finished.then(() => {
    const Y = () => {
      var pt, tt;
      const X = A ? v.isConnected ? v : (pt = g.querySelector) == null ? void 0 : pt.call(g, '[data-k="' + CSS.escape(A) + '"]') : v, z = X && dh(X, T);
      if (z === o && o.getAttribute("aria-pressed") + "|" + o.dataset.act === _ && performance.now() - I < 420) {
        requestAnimationFrame(Y);
        return;
      }
      (((tt = z == null ? void 0 : z.matches) != null && tt.call(z, "button.tfIcon") ? z : o).firstElementChild || l).animate([{ ...h, filter: b }, { scale: "1", rotate: "none", filter: "blur(0px)" }], { duration: n.wout, easing: Ne[n.ease] }), L.cancel(), o._warp = 0;
    };
    Y();
  });
}
const ph = (o) => {
  let n = "M" + o[0][0].toFixed(1) + " " + o[0][1].toFixed(1);
  for (let r = 0; r < o.length - 1; r++) {
    const l = o[r - 1] || o[r], h = o[r], b = o[r + 1], g = o[r + 2] || b, v = [h[0] + (b[0] - l[0]) / 6, h[1] + (b[1] - l[1]) / 6], A = [b[0] - (g[0] - h[0]) / 6, b[1] - (g[1] - h[1]) / 6];
    n += "C" + v.map((T) => T.toFixed(1)).join(" ") + " " + A.map((T) => T.toFixed(1)).join(" ") + " " + b.map((T) => T.toFixed(1)).join(" ");
  }
  return n;
}, uh = (o, n, r, l = "mvGrid") => [0, 1, 2].map((h) => {
  const b = (n + (r - n) * h / 2).toFixed(1);
  return '<line class="' + l + '" x1="0" x2="' + o + '" y1="' + b + '" y2="' + b + '"/>';
}).join("");
function hh(o, n = o.querySelector(".mvLine"), r = o.querySelectorAll(".mvArea,.mvDot")) {
  if (Ge() || !(n != null && n.getTotalLength)) return;
  const l = Oe.graphs, h = n.getTotalLength();
  n.animate([{ strokeDasharray: h, strokeDashoffset: h }, { strokeDasharray: h, strokeDashoffset: 0 }], { duration: l.draw, easing: Ne.standard }), [...r].forEach((b, g) => b.animate([{ opacity: 0 }, { opacity: 1 }], { duration: l.draw * 0.6, delay: l.draw * 0.3 + g * 12, easing: Ne.standard, fill: "backwards" }));
}
function Rs(o, n, r, l, h) {
  if (o.getAnimations().forEach((_) => _.cancel()), o.style.left = l + "px", o.style.width = h + "px", Ge() || n === l && r === h) return;
  const b = Oe.tabs, g = b.stretch / 100, v = (_, L) => ({ left: _ + "px", width: L + "px" }), T = l > n ? v(n + (l - n) * (0.15 * (1 - g)), l + h - (n + (l - n) * (0.15 * (1 - g)))) : v(l, n + r - l - (n - l) * (0.15 * (1 - g)));
  o.animate([v(n, r), { offset: 0.5, ...T }, v(l, h)], { duration: b.dur, easing: Ne.standard });
}
function e1(o) {
  const n = ":is(.themeChoice,.wbSegments,.tfHeightTabs,.hcSeg,.tfSeg)", r = (h) => h.querySelector(':scope>[aria-pressed="true"],:scope>[aria-checked="true"],:scope>.active'), l = (h, b) => b ? [...h.children].indexOf(b) : -1;
  o.addEventListener("click", (h) => {
    var et, nt, pt;
    const b = (nt = (et = h.target).closest) == null ? void 0 : nt.call(et, n + ">button"), g = b == null ? void 0 : b.parentElement;
    if (!g || Ge() || b.disabled) return;
    const v = r(g);
    if (!v || v === b) return;
    const A = l(g, v), T = g.getBoundingClientRect(), _ = v.getBoundingClientRect(), L = getComputedStyle(v).borderRadius, I = g.getRootNode(), k = lh(g), Y = (pt = k.dataset) == null ? void 0 : pt.k, X = ch(g, k), z = performance.now(), N = () => {
      var M, It, Z;
      const tt = Y && !k.isConnected ? (M = I.querySelector) == null ? void 0 : M.call(I, '[data-k="' + CSS.escape(Y) + '"]') : k, q = tt && dh(tt, X), V = (It = q == null ? void 0 : q.matches) != null && It.call(q, n) ? r(q) : null;
      if (!V || l(q, V) === A) {
        performance.now() - z < 700 && requestAnimationFrame(N);
        return;
      }
      const rt = q.getBoundingClientRect(), ut = V.getBoundingClientRect(), Tt = getComputedStyle(V);
      (Z = q.querySelector(":scope>.mvSegInd")) == null || Z.remove();
      const dt = document.createElement("span");
      dt.className = "mvSegInd", dt.style.cssText = "top:" + (ut.top - rt.top - q.clientTop) + "px;height:" + ut.height + "px;border-radius:" + L + ";background:" + Tt.backgroundColor + ";box-shadow:" + Tt.boxShadow, getComputedStyle(q).position === "static" && (q.style.position = "relative"), q.prepend(dt), q.classList.add("mvSegMoving"), Rs(dt, _.left - T.left - q.clientLeft, _.width, ut.left - rt.left - q.clientLeft, ut.width), clearTimeout(q._seg), q._seg = setTimeout(() => {
        dt.remove(), q.classList.remove("mvSegMoving");
      }, Oe.tabs.dur + 20);
    };
    requestAnimationFrame(N);
  }, !0);
}
const fh = (o) => getComputedStyle(o).placeItems.startsWith("end");
function zp(o) {
  const n = o.firstElementChild;
  if (Ge() || !n || n.classList.contains("still")) return;
  const r = Oe.dialog;
  o.animate([{ opacity: 0, backdropFilter: "blur(0px)" }, { opacity: 1, backdropFilter: "blur(" + r.blur + "px)" }], { duration: r.open, easing: Ne.standard }), n.style.animation = "none", n.animate(fh(o) ? [{ transform: "translateY(100%)" }, { transform: "none" }] : [{ opacity: 0, transform: "scale(" + r.from / 100 + ")" }, { opacity: 1, transform: "none" }], { duration: r.open, easing: Ne[r.ease] }), [...(n.classList.contains("tfMorePair") && n.querySelector(".tfMore") || n).children].forEach((h, b) => h.animate([{ opacity: 0 }, { opacity: 1 }], { duration: r.open * 0.6, delay: r.open * 0.35 + b * 40, easing: Ne.standard, fill: "backwards" }));
}
function a1(o, n) {
  const r = o == null ? void 0 : o.firstElementChild;
  if (Ge() || !r || o.hidden || o._closing) {
    n();
    return;
  }
  const l = Oe.dialog;
  o._closing = !0, o.style.pointerEvents = "none", o.animate([{ opacity: 1, backdropFilter: "blur(" + l.blur + "px)" }, { opacity: 0, backdropFilter: "blur(0px)" }], { duration: l.close, easing: Ne.exit, fill: "forwards" });
  const h = r.animate(fh(o) ? [{ transform: "none" }, { transform: "translateY(100%)" }] : [{ opacity: 1, transform: "none" }, { opacity: 0, transform: "scale(" + l.from / 100 + ")" }], { duration: l.close, easing: Ne.exit, fill: "forwards" });
  let b = !1;
  const g = () => {
    b || (b = !0, o._closing = !1, o.style.pointerEvents = "", o.getAnimations().forEach((v) => v.cancel()), r.getAnimations().forEach((v) => v.cancel()), n());
  };
  h.finished.then(g, g), setTimeout(g, l.close + 80);
}
const o1 = '<span class="mvTick" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M20 6L9 17L4 12" pathLength="1"/></svg></span>';
function n1(o, n) {
  o.replaceChildren(), o.insertAdjacentHTML("afterbegin", o1), o.appendChild(Object.assign(document.createElement("span"), { className: "mvToastText", textContent: n }));
}
function i1(o) {
  if (Ge()) return;
  const n = Oe.confirm;
  o.animate([{ opacity: 0, translate: "0 18px" }, { opacity: 1, translate: "0 0" }], { duration: n.dur, easing: Ne.spring });
  const r = o.querySelector(".mvTick path");
  r && n.draw && r.animate([{ strokeDasharray: "1", strokeDashoffset: "1" }, { strokeDasharray: "1", strokeDashoffset: "0" }], { duration: 420, delay: n.dur * 0.5, easing: Ne.standard, fill: "backwards" });
}
const gc = (o, n, r, l, h = 1) => (o + n * r * h) * Math.pow(l, h);
function bc(o) {
  const n = Oe.drag.squash / 100;
  !o || Ge() || !n || o.animate([{ transform: "scale(" + (1 + n * 0.4) + "," + (1 - n) + ")" }, { transform: "scale(" + (1 - n * 0.1) + "," + (1 + n * 0.24) + ")" }, { transform: "none" }], { duration: 340, easing: "ease-out" });
}
function Gp(o) {
  if (!o || Ge()) return;
  const n = Oe.expand;
  [...o.children].slice(1).forEach((r, l) => r.animate([{ opacity: 0, transform: "translateY(6px)" }, { opacity: 1, transform: "none" }], { duration: 260, delay: n.delay + l * n.stagger, easing: "cubic-bezier(.2,0,0,1)", fill: "backwards" }));
}
const Ye = 6e4, le = 36e5, Ma = 864e5, Tr = 1440, r1 = 6, s1 = 10 * Ye, $p = 3, l1 = 3, ks = { day: [6, 22], waking: [7, 23], all: [0, 24] }, c1 = [[-5, [91, 141, 239]], [5, [79, 195, 230]], [12, [95, 211, 160]], [18, [255, 211, 77]], [24, [255, 159, 67]], [30, [255, 91, 79]]], d1 = "M6.5 18.5h11a4 4 0 0 0 .4-7.98 5.5 5.5 0 0 0-10.6-1.1A4.5 4.5 0 0 0 6.5 18.5Z", Up = (o, n, r, l) => '<circle cx="' + o + '" cy="' + n + '" r="' + r + '"/><path d="' + [0, 45, 90, 135, 180, 225, 270, 315].map((h) => {
  const b = Math.cos(h * Math.PI / 180), g = Math.sin(h * Math.PI / 180), v = r + 2, A = r + 2 + l;
  return "M" + (o + b * v).toFixed(2) + " " + (n + g * v).toFixed(2) + "L" + (o + b * A).toFixed(2) + " " + (n + g * A).toFixed(2);
}).join("") + '"/>', Yo = (o) => '<path d="' + d1 + '"' + (o ? ' transform="' + o + '"' : "") + "/>", Zo = (o) => '<path d="' + o + '"/>', Yp = '<path d="M19.5 14.5A7.5 7.5 0 1 1 9.5 4.5a6 6 0 0 0 10 10Z"/>';
function p1(o, n) {
  const r = "translate(0,-3)";
  switch (o) {
    case "sunny":
      return n ? Yp : Up(12, 12, 4, 2.5);
    case "clear-night":
      return Yp;
    case "partlycloudy":
      return (n ? '<path d="M11.5 9.5A4.5 4.5 0 1 1 6 4a3.6 3.6 0 0 0 5.5 5.5Z"/>' : Up(7.5, 7.5, 2.6, 1.4)) + Yo("translate(3.6,3) scale(.85)");
    case "cloudy":
      return Yo();
    case "fog":
      return Zo("M4 8.5h16M3 12.5h18M5 16.5h14");
    case "rainy":
      return Yo(r) + Zo("M8.5 18.5 7.5 21M12.5 18.5l-1 2.5M16.5 18.5l-1 2.5");
    case "pouring":
      return Yo(r) + Zo("M7.5 18.5 6 22M11 18.5 9.5 22M14.5 18.5 13 22M18 18.5 16.5 22");
    case "snowy":
      return Yo(r) + Zo("M8 20h.01M12 21.5h.01M16 20h.01");
    case "snowy-rainy":
      return Yo(r) + Zo("M8.5 18.5 7.5 21M12 21h.01M16.5 18.5l-1 2.5");
    case "hail":
      return Yo(r) + '<circle cx="8" cy="20.5" r="1"/><circle cx="12" cy="21.5" r="1"/><circle cx="16" cy="20.5" r="1"/>';
    case "lightning":
      return Yo(r) + Zo("M12.5 16 10.5 19.5h3l-2 3");
    case "lightning-rainy":
      return Yo(r) + Zo("M12.5 16 10.5 19.5h3l-2 3M7.5 18.5l-1 2.5M17.5 18.5l-1 2.5");
    case "windy":
    case "windy-variant":
      return Zo("M3 8.5h10.5a2.5 2.5 0 1 0-2.5-2.5M3 12h15.5a2.5 2.5 0 1 1-2.5 2.5M3 15.5h8");
    default:
      return '<circle cx="12" cy="12" r="8"/>' + Zo("M12 8v5M12 16h.01");
  }
}
const wc = (o, n) => '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + p1(o, n) + "</svg>", u1 = /* @__PURE__ */ new Set(["rainy", "pouring", "lightning", "lightning-rainy", "hail", "snowy", "snowy-rainy"]), h1 = 30 * Ye, f1 = 7, m1 = 3, Zp = 1, g1 = Ye, b1 = 15 * Ye, w1 = 5, ce = {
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
}, yt = {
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
}, qc = 7, Xo = 256, v1 = 3, Kp = 700, y1 = 1800, mh = 5 * Ye;
let Ms = null, Xp = 0, _r = null;
function x1() {
  return Ms && Date.now() - Xp < mh ? Promise.resolve(Ms) : _r || (_r = fetch("https://api.rainviewer.com/public/weather-maps.json").then((o) => o.ok ? o.json() : Promise.reject(new Error(String(o.status)))).then((o) => {
    var l, h;
    const n = (((l = o.radar) == null ? void 0 : l.past) || []).slice(-6), r = (((h = o.radar) == null ? void 0 : h.nowcast) || []).slice(0, v1);
    return Ms = { host: o.host, frames: [...n.map((b) => ({ ...b, past: !0 })), ...r] }, Xp = Date.now(), Ms;
  }).finally(() => {
    _r = null;
  }), _r);
}
function k1(o, n, r, l) {
  const h = qc, b = 2 ** h, g = o * Math.PI / 180, v = (n + 180) / 360 * b * Xo, A = (1 - Math.log(Math.tan(g) + 1 / Math.cos(g)) / Math.PI) / 2 * b * Xo, T = v - r / 2, _ = A - l / 2, L = [];
  for (let I = Math.floor(T / Xo); I <= Math.floor((T + r - 1) / Xo); I++) for (let k = Math.floor(_ / Xo); k <= Math.floor((_ + l - 1) / Xo); k++)
    k < 0 || k >= b || L.push({ x: (I % b + b) % b, y: k, left: I * Xo - T, top: k * Xo - _ });
  return L;
}
const M1 = {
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
}, S1 = ["n", "nne", "ne", "ene", "e", "ese", "se", "sse", "s", "ssw", "sw", "wsw", "w", "wnw", "nw", "nnw"], _1 = Object.keys(yt.phases), C1 = { low: "var(--success-color, #43a047)", moderate: "var(--warning-color, #ffa600)", high: "var(--orange-color, #ff9800)", very_high: "var(--error-color, #db4437)", extreme: "var(--purple-color, #926bc7)" }, Jp = { good: "var(--success-color, #43a047)", fair: "var(--lime-color, #cddc39)", moderate: "var(--warning-color, #ffa600)", poor: "var(--orange-color, #ff9800)", very_poor: "var(--error-color, #db4437)", extremely_poor: "var(--purple-color, #926bc7)" }, gh = [["good", 15], ["fair", 25], ["moderate", 37.5], ["poor", 50], ["very_poor", 75], ["extremely_poor", 1 / 0]], Ss = 100, Qp = "µg/m³", A1 = "weather_alerts.air_quality_pollen", Fs = ["aqi", "pm25", "pm10", "nitrogen_dioxide", "ozone"], L1 = { "m/s": 1, "km/h": 1 / 3.6, mph: 0.44704, kn: 0.514444, "ft/s": 0.3048 }, T1 = [0.5, 1.6, 3.4, 5.5, 8, 10.8, 13.9, 17.2, 20.8, 24.5, 28.5, 32.7], D1 = { hPa: 1, mbar: 1, kPa: 10, inHg: 33.8639, mmHg: 1.33322 }, E1 = { daily: 1, hourly: 2 }, _t = (o) => String(o ?? "").replace(/[&<>"']/g, (n) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[n]), ia = (o, n) => o.replace(/\{(\w+)\}/g, (r, l) => n[l] ?? ""), Qo = (o) => '<svg class="wbIcon" viewBox="0 0 24 24" aria-hidden="true"><path d="' + o + '"/></svg>', tu = /* @__PURE__ */ new Map();
function bh(o) {
  let n = tu.get(o);
  if (n === void 0) {
    const r = "http://www.w3.org/2000/svg", l = document.createElementNS(r, "svg"), h = document.createElementNS(r, "path");
    l.setAttribute("viewBox", "0 0 24 24"), l.style.cssText = "position:absolute;width:24px;height:24px;visibility:hidden;pointer-events:none", h.setAttribute("d", o), l.append(h), document.body.append(l);
    const b = h.getBBox();
    l.remove();
    const g = Math.max(b.width, b.height), v = g ? 26 * 24 / g : 0, A = v / 24;
    n = g ? "width:" + v.toFixed(2) + "px;height:" + v.toFixed(2) + "px;translate:" + ((12 - b.x - b.width / 2) * A).toFixed(2) + "px " + ((12 - b.y - b.height / 2) * A).toFixed(2) + "px" : "", tu.set(o, n);
  }
  return n ? '<svg class="wbIcon" viewBox="0 0 24 24" aria-hidden="true" style="' + n + '"><path d="' + o + '"/></svg>' : Qo(o);
}
const B1 = () => {
  var o;
  return !!((o = window.matchMedia) != null && o.call(window, "(prefers-reduced-motion: reduce)").matches);
}, me = (o) => o != null && o !== "" && Number.isFinite(Number(o)), eu = /* @__PURE__ */ new Map(), au = /* @__PURE__ */ new Map(), vc = /* @__PURE__ */ new WeakMap(), P1 = (o) => {
  switch (o == null ? void 0 : o.number_format) {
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
      return o == null ? void 0 : o.language;
  }
};
function Qt(o, n, r) {
  const l = Number(o);
  if (Number.isNaN(l)) return String(o);
  const h = (n == null ? void 0 : n.number_format) === "none", b = { maximumFractionDigits: 2, ...r, ...h ? { useGrouping: !1 } : {} }, g = h ? "en-US" : P1(n), v = JSON.stringify([g, b]);
  let A = eu.get(v);
  if (!A) {
    try {
      A = new Intl.NumberFormat(g, b);
    } catch {
      A = new Intl.NumberFormat(void 0, b);
    }
    eu.set(v, A);
  }
  return A.format(l);
}
const jc = (o) => {
  var n;
  return ((n = o == null ? void 0 : o.locale) == null ? void 0 : n.language) || (o == null ? void 0 : o.language) || void 0;
};
function R1(o) {
  if (!o) return (/* @__PURE__ */ new Date("January 1, 2023 22:00:00")).toLocaleString().includes("10");
  if (vc.has(o)) return vc.get(o);
  const n = o.time_format, r = n === "language" || n === "system" || !n ? (/* @__PURE__ */ new Date("January 1, 2023 22:00:00")).toLocaleString(n === "language" ? o.language : void 0).includes("10") : n === "12";
  return vc.set(o, r), r;
}
const wh = (o) => {
  var n, r;
  return ((n = o == null ? void 0 : o.locale) == null ? void 0 : n.time_zone) === "server" && ((r = o == null ? void 0 : o.config) != null && r.time_zone) ? o.config.time_zone : void 0;
};
function vh(o, n) {
  const r = JSON.stringify([o, n]);
  let l = au.get(r);
  if (!l) {
    try {
      l = new Intl.DateTimeFormat(o, n);
    } catch {
      l = new Intl.DateTimeFormat(void 0, { ...n, timeZone: void 0 });
    }
    au.set(r, l);
  }
  return l;
}
const oa = (o, n) => vh(jc(n), { hour: "numeric", minute: "2-digit", hourCycle: R1(n == null ? void 0 : n.locale) ? "h12" : "h23", timeZone: wh(n) }).format(o), ou = (o, n) => vh(jc(n), { weekday: "short", timeZone: wh(n) }).format(o), H1 = (o, n) => o.toLocaleDateString(jc(n), { weekday: "narrow" }), ke = (o, n) => me(n) ? Qt(Math.round(Number(n)), o.locale) + "°" : "–", Sn = (o) => {
  const n = new Date(o);
  return n.setHours(0, 0, 0, 0), n;
}, Ri = (o, n) => o.getFullYear() === n.getFullYear() && o.getMonth() === n.getMonth() && o.getDate() === n.getDate(), ha = Math.PI / 180, O1 = 2440588, N1 = 2451545, qs = ha * 23.4397, I1 = 149598e3, F1 = -0.833 * ha, q1 = 0.133 * ha, nu = 5 * Ye, yh = (o) => o.getTime() / Ma - 0.5 + O1 - N1, xh = (o, n) => Math.atan2(Math.sin(o) * Math.cos(qs) - Math.tan(n) * Math.sin(qs), Math.cos(o)), kh = (o, n) => Math.asin(Math.sin(n) * Math.cos(qs) + Math.cos(n) * Math.sin(qs) * Math.sin(o)), W1 = (o, n) => ha * (280.16 + 360.9856235 * o) - n, V1 = (o, n, r) => Math.asin(Math.sin(n) * Math.sin(r) + Math.cos(n) * Math.cos(r) * Math.cos(o));
function Mh(o) {
  const n = ha * (357.5291 + 0.98560028 * o), r = ha * (1.9148 * Math.sin(n) + 0.02 * Math.sin(2 * n) + 3e-4 * Math.sin(3 * n)), l = n + r + ha * 102.9372 + Math.PI;
  return { ra: xh(l, 0), dec: kh(l, 0), dist: I1 };
}
function Sh(o) {
  const n = ha * (218.316 + 13.176396 * o), r = ha * (134.963 + 13.064993 * o), l = ha * (93.272 + 13.22935 * o), h = n + ha * 6.289 * Math.sin(r), b = ha * 5.128 * Math.sin(l);
  return { ra: xh(h, b), dec: kh(h, b), dist: 385001 - 20905 * Math.cos(r) };
}
const _h = (o, n, r, l) => {
  const h = yh(n), b = o(h);
  return V1(W1(h, ha * -l) - b.ra, ha * r, b.dec);
}, Ws = (o, n, r) => _h(Mh, o, n, r), j1 = (o, n, r) => _h(Sh, o, n, r);
function Ch(o, n, r, l) {
  const h = {};
  let b = r.getTime(), g = o(r) - n;
  for (let v = b + nu; v <= l.getTime(); v += nu) {
    const A = o(new Date(v)) - n;
    if (g < 0 != A < 0) {
      const T = new Date(b + (v - b) * g / (g - A));
      A > 0 ? h.rise ?? (h.rise = T) : h.set ?? (h.set = T);
    }
    b = v, g = A;
  }
  return h;
}
const Ah = (o) => {
  const n = Sn(o);
  return [n, new Date(n.getTime() + Ma)];
}, z1 = (o, n, r) => Ch((l) => Ws(l, n, r), F1, ...Ah(o)), G1 = (o, n, r) => Ch((l) => j1(l, n, r), q1, ...Ah(o));
function yc(o) {
  const n = yh(o), r = Mh(n), l = Sh(n), h = Math.acos(Math.sin(r.dec) * Math.sin(l.dec) + Math.cos(r.dec) * Math.cos(l.dec) * Math.cos(r.ra - l.ra)), b = Math.atan2(r.dist * Math.sin(h), l.dist - r.dist * Math.cos(h)), g = Math.atan2(Math.cos(r.dec) * Math.sin(r.ra - l.ra), Math.sin(r.dec) * Math.cos(l.dec) - Math.cos(r.dec) * Math.sin(l.dec) * Math.cos(r.ra - l.ra));
  return { fraction: (1 + Math.cos(b)) / 2, phase: 0.5 + 0.5 * b * (g < 0 ? -1 : 1) / Math.PI };
}
const $1 = (o) => {
  const n = o * 28;
  return n < 0.5 || n > 27.5 ? "new_moon" : n < 6.5 ? "waxing_crescent" : n < 7.5 ? "first_quarter" : n < 13.5 ? "waxing_gibbous" : n < 14.5 ? "full_moon" : n < 20.5 ? "waning_gibbous" : n < 21.5 ? "last_quarter" : "waning_crescent";
}, Fi = (o) => {
  const n = o == null ? void 0 : o.config;
  return n && me(n.latitude) && me(n.longitude) ? { lat: Number(n.latitude), lon: Number(n.longitude) } : null;
};
function Hi(o, n) {
  var T, _, L;
  const r = Fi(o), l = r ? z1(n, r.lat, r.lon) : {}, h = (T = o == null ? void 0 : o.states) == null ? void 0 : T["sun.sun"], b = Sn(n).getTime(), g = (I) => {
    const k = I ? new Date(I) : null;
    return k && Number.isFinite(k.getTime()) && Sn(k).getTime() === b ? k : null;
  }, v = g((_ = h == null ? void 0 : h.attributes) == null ? void 0 : _.next_rising), A = g((L = h == null ? void 0 : h.attributes) == null ? void 0 : L.next_setting);
  return v && (l.rise = v), A && (l.set = A), l;
}
function U1(o) {
  var l;
  const n = (l = o == null ? void 0 : o.states) == null ? void 0 : l["sun.sun"];
  if ((n == null ? void 0 : n.state) === "below_horizon" || (n == null ? void 0 : n.state) === "above_horizon") return n.state === "below_horizon";
  const r = Fi(o);
  return r ? Ws(/* @__PURE__ */ new Date(), r.lat, r.lon) < 0 : !1;
}
const oi = (o) => !!o && o.state !== "unavailable" && o.state !== "unknown", qi = (o, n) => {
  var l;
  const r = (l = o.entities) == null ? void 0 : l[n];
  return !r || !r.hidden && !r.entity_category;
}, Fe = (o, n, r) => {
  var l, h;
  for (const b of n) {
    const g = (l = o.states) == null ? void 0 : l[b];
    if (!oi(g)) continue;
    const v = (h = g.attributes) == null ? void 0 : h[r];
    if (v != null && v !== "") return { stateObj: g, value: v };
  }
}, Y1 = (o, n) => n.map((r) => {
  var l;
  return (l = o.states) == null ? void 0 : l[r];
}).find(oi), Z1 = (o, n, r) => n.map((l) => {
  var h;
  return (h = o.states) == null ? void 0 : h[l];
}).find((l) => {
  var h;
  return oi(l) && (((h = l.attributes) == null ? void 0 : h.supported_features) == null || Number(l.attributes.supported_features) & E1[r]);
});
function Mn(o, n, r) {
  var b, g, v, A;
  const l = ((g = (b = o.config) == null ? void 0 : b.unit_system) == null ? void 0 : g.length) || "", h = (n == null ? void 0 : n.attributes) || {};
  switch (r) {
    case "precipitation":
      return h.precipitation_unit || (l === "km" ? "mm" : "in");
    case "pressure":
      return h.pressure_unit || (l === "km" ? "hPa" : "inHg");
    case "wind_speed":
    case "wind_gust_speed":
      return h.wind_speed_unit || l + "/h";
    case "visibility":
      return h.visibility_unit || l;
    default:
      return h.temperature_unit || ((A = (v = o.config) == null ? void 0 : v.unit_system) == null ? void 0 : A.temperature) || "";
  }
}
function Hs(o, n, r, l) {
  try {
    if (typeof o.formatEntityAttributeValueToParts == "function") {
      const [h, ...b] = o.formatEntityAttributeValueToParts(n, r, l).map((g) => g.value);
      return { number: h, unit: b.join("").trim() };
    }
  } catch {
  }
  return { number: Qt(l, o.locale), unit: Mn(o, n, r) };
}
function iu(o, n, r, l) {
  try {
    if (typeof o.formatEntityAttributeValue == "function") return o.formatEntityAttributeValue(n, r, l);
  } catch {
  }
  const h = Hs(o, n, r, l);
  return (h.number + " " + h.unit).trim();
}
function Ko(o, n) {
  var l;
  try {
    if (typeof o.formatEntityState == "function") return o.formatEntityState(n);
  } catch {
  }
  const r = (l = n.attributes) == null ? void 0 : l.unit_of_measurement;
  return M1[n.state] || (r && me(n.state) ? Qt(n.state, o.locale) + " " + r : n.state);
}
function xn(o, n) {
  var r;
  try {
    if (typeof o.formatEntityName == "function") return o.formatEntityName(n, { type: "entity" });
  } catch {
  }
  return ((r = n.attributes) == null ? void 0 : r.friendly_name) || n.entity_id;
}
const ru = (o) => o < 3 ? "low" : o < 6 ? "moderate" : o < 8 ? "high" : o < 11 ? "very_high" : "extreme", _s = (o) => gh.find(([, n]) => o <= n)[0];
function K1(o, n) {
  if (n === "Beaufort") return Math.round(o);
  const r = n ? L1[n] : void 0;
  if (r === void 0) return;
  const l = T1.findIndex((h) => o * r < h);
  return l === -1 ? 12 : l;
}
const su = (o, n) => {
  const r = n ? D1[n] : void 0;
  return r === void 0 ? void 0 : o * r;
}, lu = (o) => Object.keys(o.states || {}).find((n) => {
  var r, l;
  return n.startsWith("sensor.") && ((l = (r = o.entities) == null ? void 0 : r[n]) == null ? void 0 : l.platform) === "moon";
}), xc = (o) => Object.values(o.states || {}).filter((n) => {
  var r, l;
  return n.entity_id.startsWith("sensor.") && ((r = n.attributes) == null ? void 0 : r.device_class) === "precipitation" && ["total", "total_increasing"].includes(((l = n.attributes) == null ? void 0 : l.state_class) ?? "") && qi(o, n.entity_id);
}).map((n) => n.entity_id).sort()[0];
function X1(o) {
  var r;
  const n = {};
  for (const [l, h] of Object.entries(((r = o == null ? void 0 : o.core) == null ? void 0 : r.integration) ?? {})) {
    if (h && "integration_type" in h) {
      n[l] = h.categories;
      continue;
    }
    for (const [b, g] of Object.entries((h == null ? void 0 : h.integrations) ?? {})) n[b] = g == null ? void 0 : g.categories;
  }
  return n;
}
const Lh = (o, n, r) => {
  var h, b, g;
  const l = (b = (h = o.entities) == null ? void 0 : h[r]) == null ? void 0 : b.platform;
  return !!l && !!((g = n[l]) != null && g.includes(A1));
};
function J1(o, n) {
  const r = /* @__PURE__ */ new Map();
  return Object.values(o.states || {}).filter((l) => {
    var h;
    return l.entity_id.startsWith("sensor.") && Fs.includes(((h = l.attributes) == null ? void 0 : h.device_class) ?? "") && qi(o, l.entity_id) && Lh(o, n, l.entity_id);
  }).sort((l, h) => l.entity_id.localeCompare(h.entity_id)).forEach((l) => {
    r.has(l.attributes.device_class) || r.set(l.attributes.device_class, l.entity_id);
  }), Fs.map((l) => r.get(l)).filter(Boolean);
}
const Q1 = (o, n) => Object.values(o.states || {}).filter((r) => {
  var l, h;
  return r.entity_id.startsWith("sensor.") && qi(o, r.entity_id) && Lh(o, n, r.entity_id) && (((h = (l = o.entities) == null ? void 0 : l[r.entity_id]) == null ? void 0 : h.translation_key) ?? r.entity_id).toLowerCase().includes("pollen");
}).map((r) => r.entity_id).sort();
function cu(o, n, r) {
  const l = Math.max(n - o, 1e-6), h = r[r.length - 1], b = r.find((T) => l / T <= 4) ?? h * Math.ceil(l / (4 * h)), g = Math.floor(o / b) * b;
  let v = Math.ceil(n / b) * b;
  v === g && (v = g + b);
  const A = [];
  for (let T = g; T <= v + b / 1e3; T += b) A.push(T);
  return { min: g, max: v, ticks: A };
}
const tg = (o, n, r) => {
  const l = (g) => [1, 3, 5].map((v) => parseInt(g.slice(v, v + 2), 16)), h = l(o), b = l(n);
  return "rgb(" + h.map((g, v) => Math.round(g + (b[v] - g) * r)).join(", ") + ")";
}, eg = (o, n, r, l) => {
  const h = r * Math.abs(1 - 2 * l), b = l < 0.5 ? 0 : 1;
  return "M " + o + " " + (n - r) + " A " + r + " " + r + " 0 0 0 " + o + " " + (n + r) + " A " + h + " " + r + " 0 0 " + b + " " + o + " " + (n - r) + " Z";
}, pa = ({ icon: o, name: n, sub: r, visual: l, double: h, backdrop: b, cls: g, zone: v, callouts: A }) => '<div class="wbCard wbSquare' + (h ? " wbDouble" : "") + (b ? " wbHasBackdrop" : "") + (v != null ? " wbZoned" : "") + (g ? " " + g : "") + '">' + (b ? '<div class="wbBackdrop" aria-hidden="true">' + b + "</div>" : "") + '<div class="wbHead"><div class="wbChip wbPlain">' + bh(o) + '</div><div class="wbText"><span class="wbName">' + _t(n) + "</span>" + (r ? '<span class="wbSub">' + _t(r) + "</span>" : "") + "</div></div>" + (v != null ? '<div class="wbZone">' + v + "</div>" + (A != null && A.length ? '<div class="wbCallouts">' + A.slice(0, 3).map((T) => Array.isArray(T) ? '<span class="wbCallout"><span>' + _t(T[0]) + "</span><span>" + _t(T[1]) + "</span></span>" : '<span class="wbCallout wbAdvice"><span>' + _t(T) + "</span></span>").join("") + "</div>" : "") : '<div class="wbVisual">' + l + "</div>") + "</div>", Cs = (o) => '<div class="wbZoneM">' + o + "</div>", za = (o, n) => '<div class="wbValue"><span class="wbNum">' + _t(o) + "</span>" + (n ? '<span class="wbUnitV">' + _t(n) + "</span>" : "") + "</div>";
function ag(o) {
  const n = o.max - o.min || 1, r = (v) => 100 - (Math.min(o.max, Math.max(o.min, v)) - o.min) / n * 100, l = (v) => v / Tr * 100 + "%", h = (v) => v.map((A) => A.t + "," + r(A.v)).join(" "), b = o.kind === "line" ? o.points : [];
  let g = '<div class="wbDayChart"><div class="wbDcSun">' + o.sun.map((v) => '<span class="wbDcSunMark" style="left:' + l(v.t) + '">' + Qo(v.rise ? ce.sunsetUp : ce.sunsetDown) + _t(v.label) + "</span>").join("") + "</div>";
  return g += '<div class="wbDcY">' + o.ticks.map((v) => '<span style="top:' + r(v) + '%">' + _t(o.format(v)) + "</span>").join("") + "</div>", g += '<div class="wbDcPlot"><svg viewBox="0 0 ' + Tr + ' 100" preserveAspectRatio="none">' + o.night.map(([v, A]) => '<rect class="wbDcNight" x="' + v + '" y="0" width="' + (A - v) + '" height="100"></rect>').join("") + o.ticks.map((v) => '<line class="wbDcGrid" x1="0" x2="' + Tr + '" y1="' + r(v) + '" y2="' + r(v) + '" vector-effect="non-scaling-stroke"></line>').join("") + o.sun.map((v) => '<line class="wbDcSunLine" x1="' + v.t + '" x2="' + v.t + '" y1="0" y2="100" vector-effect="non-scaling-stroke"></line>').join("") + (o.past && o.past.length > 1 ? '<polyline class="wbDcPast" points="' + h(o.past) + '" vector-effect="non-scaling-stroke"></polyline>' : "") + (b.length > 1 ? '<polygon class="wbDcArea" points="' + b[0].t + ",100 " + h(b) + " " + b[b.length - 1].t + ',100"></polygon><polyline class="wbDcLine" points="' + h(b) + '" vector-effect="non-scaling-stroke"></polyline>' : "") + (o.now ? '<line class="wbDcNow" x1="' + o.now.t + '" x2="' + o.now.t + '" y1="0" y2="100" vector-effect="non-scaling-stroke"></line>' : "") + "</svg>" + (o.kind === "bars" ? o.points.filter((v) => v.v > 0).map((v) => '<i class="wbDcBar" style="left:' + l(v.t + 12) + ";width:" + l(36) + ";height:" + (100 - r(v.v)) + '%"></i>').join("") : "") + (o.now && o.kind === "line" ? '<i class="wbDcDot" style="left:' + l(o.now.t) + ";top:" + r(o.now.v) + '%"></i>' : "") + (o.peak ? '<span class="wbDcPeak" style="left:' + l(o.peak.t) + ";top:" + r(o.peak.v) + '%">' + _t(o.peak.label) + "</span>" : "") + (o.note ? '<span class="wbDcNote">' + _t(o.note) + "</span>" : "") + "</div>", g += '<div class="wbDcX">' + o.hours.map((v) => '<span class="' + (v.minor ? "wbMinor" : "") + '" style="left:' + l(v.t) + '">' + _t(v.label) + "</span>").join("") + "</div></div>", g;
}
function du(o, n, r = 120, l = 300) {
  const g = o.map((N) => N.value), v = Math.min(...g), A = Math.max(...g), T = A - v || 1, _ = (N) => N / (o.length - 1) * l, L = (N) => 18 + (1 - (N - v) / T) * (r - 18 - 18), I = o.map((N, et) => [_(et), L(N.value)]), k = I.length > 2 ? ph(I) : "M" + I.map((N) => N[0].toFixed(1) + " " + N[1].toFixed(1)).join("L"), Y = g.indexOf(A), X = g.indexOf(v), z = (N) => N === 0 ? "start" : N === o.length - 1 ? "end" : "middle";
  return '<svg class="wbChart" viewBox="0 0 ' + l + " " + r + '" aria-hidden="true">' + uh(l, 18, r - 18) + ('<path class="wbArea" d="' + k + "L" + l + " " + (r - 18) + "L0 " + (r - 18) + 'Z"></path>') + '<path class="wbLine" d="' + k + '" vector-effect="non-scaling-stroke"></path><text x="' + _(Y) + '" y="' + (L(A) - 6) + '" text-anchor="' + z(Y) + '">' + _t(n(A)) + '</text><text x="' + _(X) + '" y="' + (L(v) + 14) + '" text-anchor="' + z(X) + '">' + _t(n(v)) + '</text><text x="0" y="' + r + '" text-anchor="start">' + _t(o[0].label) + '</text><text x="' + l + '" y="' + r + '" text-anchor="end">' + _t(o[o.length - 1].label) + "</text></svg>";
}
function og(o, n) {
  const b = o.map((L) => L.value).concat([]), g = Math.min(...b) - 2, v = Math.max(...b) + 1, A = v - g || 1, T = 300 / o.length, _ = (L) => (1 - (L - g) / A) * 104;
  return '<svg class="wbChart" viewBox="0 0 300 120" aria-hidden="true">' + o.map((L, I) => '<rect class="wbBar' + (L.now ? " wbNowBar" : "") + '" x="' + (I * T + T * 0.2) + '" y="' + _(L.value) + '" width="' + T * 0.6 + '" height="' + (104 - _(L.value)) + '" rx="6"></rect><text x="' + (I * T + T / 2) + '" y="120" text-anchor="middle">' + _t(L.label) + "</text>").join("") + "</svg>";
}
const ng = [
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
], ig = [[60, 92, 2.2], [72, 98, 1.6], [48, 100, 1.5], [85, 88, 1.8], [38, 92, 1.3], [66, 84, 1.2], [95, 80, 1.3], [25, 40, 1.4], [82, 30, 1.3], [55, 108, 1.2]], pu = [[54.4, 95, 1.8], [44.5, 56.6, 1.5], [33.5, 56.6, 1.1], [23.7, 40.1, 1.1]], rg = [[30, 62], [48, 48], [72, 60], [96, 82], [86, 112], [30, 108], [16, 86]];
let sg = 0;
function uu(o, { getHass: n, entityId: r, style: l = "bitmap", motion: h = !0, cards: b, onOpen: g, hoursWindow: v, radarSource: A } = {}) {
  var Yr, Nn;
  const T = "wb" + ++sg + "-", _ = document.createElement("div");
  _.className = "wb", _.dataset.style = l;
  const L = document.createElement("div");
  L.className = "wbBento", _.appendChild(L), o.replaceChildren(_);
  const I = document.createElement("div");
  I.className = "wb wbPopup", I.dataset.style = l, I.hidden = !0;
  const k = ["aq_tile", "pollen_tile", "radar_tile"], Y = ["current", "hourly", "sun", "pollen_tile", "moon", "uv_index", "aq_tile", "humidity", "pressure", "wind", "visibility", "radar_tile", "compared_to_average", "precipitation", "air_quality"].filter((c) => !b || b.includes(c)), X = { current: "wide", hourly: "wide", compared_to_average: "double" }, z = ["sun", "moon", "uv_index", "aq_tile", "pollen_tile", "humidity", "pressure", "wind"], N = {};
  Y.forEach((c) => {
    const m = document.createElement("div");
    m.className = "wbItem", m.dataset.card = c, m.dataset.size = X[c] || "tile", m.hidden = !0, z.includes(c) && (m.dataset.xl = ""), L.appendChild(m), N[c] = { el: m, html: null };
  });
  let et = !1, nt = null, pt = 0, tt = -1, q = !1, V = null, rt = "";
  const ut = "homecore-next-view", Tt = (() => {
    try {
      return localStorage.getItem(ut);
    } catch {
      return null;
    }
  })(), dt = { graph: void 0, range: { preset: "day" }, picking: !1, openDay: void 0, opener: void 0, dayMode: "temperature", hourlyMode: "temperature", hourlyView: Tt === "bars" ? "bars" : "strip", aq: void 0 }, M = { todayHistory: void 0, rain: void 0, temperatureHistory: void 0, pressureHistory: void 0, aqHistory: void 0, categories: void 0, lastFetch: 0 };
  let It = /* @__PURE__ */ new Date(), Z = /* @__PURE__ */ new Date();
  const lt = {}, ct = {}, bt = {}, gt = (c) => {
    var m;
    return ((m = bt[c]) == null ? void 0 : m.forecast) ?? [];
  }, it = (c, m) => {
    var w;
    return bt[m] ? (w = c.states) == null ? void 0 : w[bt[m].entityId] : void 0;
  };
  function O(c) {
    const m = ct[c];
    m && (m.unsub.then((w) => {
      typeof w == "function" && w();
    }).catch(() => {
    }), delete ct[c]), bt[c] && delete bt[c];
  }
  function vt(c, m, w) {
    var R;
    if (typeof ((R = c.connection) == null ? void 0 : R.subscribeMessage) != "function") return;
    const y = { entityId: w };
    try {
      y.unsub = Promise.resolve(c.connection.subscribeMessage((G) => {
        et || ct[m] !== y || (G != null && G.forecast ? bt[m] = { entityId: w, forecast: G.forecast } : delete bt[m], cn());
      }, { type: "weather/subscribe_forecast", forecast_type: m, entity_id: w }));
    } catch (G) {
      y.unsub = Promise.reject(G);
    }
    y.unsub.catch(() => {
      ct[m] === y && delete ct[m];
    }), ct[m] = y;
  }
  function Mt(c, m) {
    var w;
    for (const y of ["daily", "hourly"]) {
      const R = Z1(c, m, y);
      ((w = ct[y]) == null ? void 0 : w.entityId) !== (R == null ? void 0 : R.entity_id) && (O(y), R && vt(c, y, R.entity_id));
    }
  }
  const jt = (c, m, w, y = !1) => c.callWS({
    type: "history/history_during_period",
    start_time: w.toISOString(),
    end_time: (/* @__PURE__ */ new Date()).toISOString(),
    entity_ids: [m],
    minimal_response: y,
    no_attributes: y,
    significant_changes_only: !1
  });
  async function ee(c, m) {
    var K, Q, $;
    const w = Fe(c, m, "pressure");
    if (!w) return;
    const y = w.stateObj.entity_id, R = await jt(c, y, new Date(Date.now() - 3 * le)), G = ($ = (Q = (K = R == null ? void 0 : R[y]) == null ? void 0 : K.find((at) => {
      var st;
      return typeof ((st = at.a) == null ? void 0 : st.pressure) == "number";
    })) == null ? void 0 : Q.a) == null ? void 0 : $.pressure;
    M.pressureHistory = typeof G == "number" ? { entityId: y, value: G } : void 0;
  }
  async function je(c, m) {
    var Q;
    const w = Fe(c, m, "temperature");
    if (!w) return;
    const y = w.stateObj.entity_id, R = Sn(/* @__PURE__ */ new Date()), G = await jt(c, y, new Date(R.getTime() - f1 * Ma)), K = /* @__PURE__ */ new Map();
    for (const $ of (G == null ? void 0 : G[y]) ?? []) {
      const at = (Q = $.a) == null ? void 0 : Q.temperature, st = new Date(($.lc ?? $.lu) * 1e3);
      if (typeof at != "number" || st >= R) continue;
      const wt = st.toDateString();
      K.set(wt, Math.max(K.get(wt) ?? -1 / 0, at));
    }
    M.temperatureHistory = { entityId: y, dailyHighs: [...K.values()], days: [...K.entries()].map(([$, at]) => ({ date: new Date($), high: at })) };
  }
  async function ma(c) {
    const m = xc(c);
    if (!m) return;
    const w = await c.callWS({ type: "recorder/statistic_during_period", statistic_id: m, rolling_window: { duration: { hours: 24 } } });
    M.rain = { entityId: m, change: (w == null ? void 0 : w.change) ?? void 0 };
  }
  function nn() {
    const c = n == null ? void 0 : n();
    if (!c || et || typeof c.callWS != "function") return;
    const m = Ea(c);
    M.lastFetch = Date.now(), [ee(c, m), je(c, m), ma(c)].forEach((w) => w.then(() => cn(), () => {
    }));
  }
  async function Da() {
    const c = n == null ? void 0 : n();
    if (!c) return;
    const m = Fe(c, Ea(c), "temperature");
    if (!m) return;
    const w = m.stateObj.entity_id, y = Sn(/* @__PURE__ */ new Date());
    try {
      const R = await jt(c, w, y), G = (K) => ((R == null ? void 0 : R[w]) ?? []).map((Q) => {
        var $;
        return { time: Q.lu * 1e3, value: ($ = Q.a) == null ? void 0 : $[K] };
      }).filter((Q) => typeof Q.value == "number");
      M.todayHistory = { day: y.toDateString(), fetched: Date.now(), temperature: G("temperature"), humidity: G("humidity") }, cn();
    } catch {
    }
  }
  async function Co(c) {
    const m = n == null ? void 0 : n();
    if (m)
      try {
        const w = await jt(m, c, new Date(Date.now() - 24 * le), !0), y = ((w == null ? void 0 : w[c]) ?? []).filter((G) => me(G.s)), R = Math.max(1, Math.ceil(y.length / 48));
        M.aqHistory = { entityId: c, points: y.filter((G, K) => K % R === 0).map((G) => ({ label: oa(new Date(G.lu * 1e3), m), value: Number(G.s) })) }, cn();
      } catch {
      }
  }
  function ii(c) {
    M.categories === void 0 && (M.categories = null, Promise.resolve().then(() => c.callWS({ type: "integration/descriptions" })).then((m) => {
      M.categories = X1(m);
    }, () => {
      M.categories = {};
    }).then(() => cn()));
  }
  function Ea(c) {
    var w;
    const m = Object.keys(c.states || {}).filter((y) => y.startsWith("weather.") && qi(c, y)).sort();
    return r && ((w = c.states) != null && w[r]) ? [r, ...m.filter((y) => y !== r)] : m;
  }
  const Ft = (c) => M.categories ? { air: J1(c, M.categories), pollen: Q1(c, M.categories) } : { air: [], pollen: [] };
  function re(c, m, w, y) {
    if (l === "line") return '<span class="wbWx wbS' + m + ' wbLineIcon" aria-hidden="true">' + wc(c, w || c === "clear-night") + "</span>";
    if (l === "smooth") {
      const R = rh(c, m === 90, w, T + "g-" + y);
      return '<span class="wbWx wbS' + m + " wb" + R.k[0].toUpperCase() + R.k.slice(1) + (R.night ? " wbNight" : "") + '" aria-hidden="true">' + R.svg + "</span>";
    }
    return '<span class="wbWx wbS' + m + '" aria-hidden="true"><canvas data-wb-wx="' + _t(Uu(c, w)) + '" data-size="' + m + '"></canvas></span>';
  }
  const Wi = () => gt("daily").filter((c) => c.templow != null).slice(0, r1);
  function kt(c, m) {
    const w = new Date(m.datetime), y = /* @__PURE__ */ new Date();
    return Ri(w, y) ? yt.today : Ri(w, new Date(y.getTime() + Ma)) ? yt.tomorrow : ou(w, c);
  }
  const Ln = (c, m, w) => w === 0 ? kt(c, m) : ou(new Date(m.datetime), c);
  function Vi(c, m) {
    var st, wt, Nt, Pt;
    const w = Y1(c, m);
    if (!w) return "";
    const y = Wi(), R = dt.openDay !== void 0 ? y[dt.openDay] : void 0, G = Fe(c, m, "temperature"), K = y[0], Q = K && Ri(new Date(K.datetime), /* @__PURE__ */ new Date()), $ = ((wt = (st = c.config) == null ? void 0 : st.unit_system) == null ? void 0 : wt.temperature) || ((Nt = w.attributes) == null ? void 0 : Nt.temperature_unit) || "";
    let at = '<div class="wbCard wbWeather' + (R ? " wbIsOpen" : "") + '"><div class="wbClosed"' + (R ? " inert" : "") + '><div class="wbNow">' + (g ? '<button class="wbCurrent wbOpenPage" data-wb="open-page" data-wb-focus="open-page" aria-label="' + _t(yt.openPage) + '">' : '<div class="wbCurrent">') + re(w.state, 90, U1(c), "now") + '<div class="wbTempBlock">' + (G && me(G.value) ? '<div class="wbTemp"><span class="wbDeg">' + _t(Qt(Math.round(Number(G.value)), c.locale)) + '</span><span class="wbUnit">' + _t($) + "</span></div>" : "") + '<div class="wbPlace">' + _t(((Pt = c.config) == null ? void 0 : Pt.location_name) ?? "") + "</div></div>" + (g ? "</button>" : "</div>") + '<div class="wbCondition"><div class="wbCondName">' + _t(Ko(c, w)) + "</div>" + (Q && K.templow != null ? '<div class="wbRange">' + _t(ia(yt.range, { high: ke(c, K.temperature), low: ke(c, K.templow) })) + "</div>" : "") + "</div></div>";
    if (at += Me(c) + Rr(c), y.length) {
      const Ct = Q && G && me(G.value) ? ke(c, G.value) : "", Vt = (Et, ft, qt) => Et === 0 && Ct ? '<span class="wbAsDay">' + _t(ft) + '</span><span class="wbAsNow">' + _t(qt) + "</span>" : _t(ft);
      at += '<div class="wbColumns" role="list">' + y.map((Et, ft) => '<button class="wbColumn" role="listitem" data-wb="day" data-index="' + ft + '" data-wb-focus="col-' + ft + '"><span class="wbDay">' + Vt(ft, Ln(c, Et, ft), yt.now) + "</span>" + re(Et.condition ?? "cloudy", 60, !1, "col" + ft) + '<span class="wbTemps"><span class="wbHi">' + Vt(ft, ke(c, Et.temperature), Ct) + '</span><span class="wbLo">' + _t(ke(c, Et.templow)) + "</span></span></button>").join("") + "</div>", at += '<div class="wbHalves" role="list">' + y.map((Et, ft) => '<button class="wbTile" role="listitem" data-wb="day" data-index="' + ft + '" data-wb-focus="half-' + ft + '">' + re(Et.condition ?? "cloudy", 40, !1, "half" + ft) + '<span class="wbText"><span class="wbName">' + _t(kt(c, Et)) + '</span><span class="wbSub">' + _t(ia(yt.highLow, { high: ke(c, Et.temperature), low: ke(c, Et.templow) })) + "</span></span></button>").join("") + "</div>";
    }
    return at + "</div>" + (R ? Ao(c, m, R) : "") + "</div>";
  }
  const Pr = {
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
  }, ri = {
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
  function Tn(c) {
    const m = Date.now(), w = gt("hourly").filter((wt) => new Date(wt.datetime).getTime() > m - le).slice(0, 13);
    if (w.length < 2) return "";
    const y = (wt) => oa(new Date(wt.datetime), c), R = (wt) => Pr[wt.condition] || "", G = (wt) => ri[wt.condition] || wt.condition;
    let K = R(w[0]);
    if (!K) return "";
    let Q = w[0], $ = 0;
    for (const wt of w.slice(1))
      $ === 2 || G(wt) === G(Q) || !R(wt) || (K += ($ ? " and " : ", ") + R(wt) + " from " + y(wt), Q = wt, $++);
    const at = Number(w[0].temperature), st = w.filter((wt) => me(wt.temperature));
    if (me(at) && st.length) {
      const wt = st.reduce((Pt, Ct) => Number(Ct.temperature) < Number(Pt.temperature) ? Ct : Pt), Nt = st.reduce((Pt, Ct) => Number(Ct.temperature) > Number(Pt.temperature) ? Ct : Pt);
      at - Number(wt.temperature) >= 3 ? K += ", down to " + ke(c, wt.temperature) + " by " + y(wt) : Number(Nt.temperature) - at >= 3 && (K += ", up to " + ke(c, Nt.temperature) + " by " + y(Nt));
    }
    return K[0].toUpperCase() + K.slice(1) + ".";
  }
  const Me = (c) => {
    const m = Tn(c);
    return m ? '<div class="wbSummary"><p class="wbSummaryText">' + _t(m) + "</p></div>" : "";
  };
  function Rr(c) {
    const [m, w] = ks[v == null ? void 0 : v()] || ks.day, y = Date.now(), R = gt("hourly").filter((G) => {
      const K = new Date(G.datetime), Q = K.getHours();
      return K.getTime() > y - le / 2 && Q >= m && Q < w && me(G.temperature);
    }).slice(0, 4);
    return R.length ? '<div class="wbNextHours" role="list">' + R.map((G, K) => '<div class="wbHour" role="listitem"><span class="wbHourTime">' + _t(oa(new Date(G.datetime), c)) + "</span>" + re(G.condition ?? "cloudy", 40, G.is_daytime === !1, "hr" + K) + '<span class="wbHourTemp">' + _t(ke(c, G.temperature)) + "</span></div>").join("") + "</div>" : "";
  }
  function Ba(c) {
    const m = c.getTime(), w = Date.now() - le;
    return gt("hourly").filter((y) => {
      const R = new Date(y.datetime).getTime();
      return R >= m && R < m + Ma && R > w;
    });
  }
  function Xt(c) {
    if (!c.length) return ["temperature"];
    const m = ["temperature"];
    return c.some((w) => w.precipitation != null || w.precipitation_probability != null) && m.push("precipitation"), c.some((w) => w.humidity != null) && m.push("humidity"), m;
  }
  function Ao(c, m, w) {
    const y = Sn(new Date(w.datetime)), R = Ba(y), G = Xt(R), K = G.includes(dt.dayMode) ? dt.dayMode : "temperature", Q = ($) => $ === "humidity" ? yt.humidity : yt.modes[$];
    return '<div class="wbOpen" data-wb-open="day"><div class="wbOpenHead">' + re(w.condition ?? "cloudy", 40, !1, "open") + '<div class="wbText"><span class="wbName">' + _t(kt(c, w)) + '</span><span class="wbSub">' + _t(ia(yt.highLow, { high: ke(c, w.temperature), low: ke(c, w.templow) })) + '</span></div><button class="wbBack" title="' + _t(yt.back) + '" data-wb="close-day" data-wb-focus="back-day">' + Qo(ce.back) + "</button></div>" + (G.length > 1 ? '<div class="wbDayTabs"><div class="wbSegments" role="group">' + G.map(($) => '<button aria-pressed="' + ($ === K) + '" data-wb="day-mode" data-mode="' + $ + '" data-wb-focus="day-mode-' + $ + '">' + _t(Q($)) + "</button>").join("") + "</div></div>" : "") + '<div class="wbGraph">' + ag(ji(c, m, y, R, K)) + "</div></div>";
  }
  function ji(c, m, w, y, R) {
    var sr;
    const G = w.getTime(), K = Date.now(), Q = Ri(w, /* @__PURE__ */ new Date()), $ = (te) => (te - G) / Ye, at = (te) => oa(new Date(te), c), st = (te) => new Date(te.datetime).getTime(), wt = [0, 3, 6, 9, 12, 15, 18, 21].map((te) => ({ t: te * 60, label: at(G + te * le), minor: te % 6 !== 0 })), { rise: Nt, set: Pt } = Hi(c, w), Ct = [], Vt = [];
    Nt && (Ct.push({ t: $(Nt.getTime()), label: at(Nt.getTime()), rise: !0 }), Vt.push([0, $(Nt.getTime())])), Pt && (Ct.push({ t: $(Pt.getTime()), label: at(Pt.getTime()), rise: !1 }), Vt.push([$(Pt.getTime()), Tr]));
    const Et = Fi(c);
    !Nt && !Pt && Et && Ws(new Date(G + Ma / 2), Et.lat, Et.lon) < 0 && Vt.push([0, Tr]);
    const ft = Q ? $(K) : void 0, qt = { hours: wt, sun: Ct, night: Vt };
    if (!y.length && !Q) return { ...qt, kind: "line", points: [], min: 0, max: 1, ticks: [], format: String, note: yt.noHourly };
    if (R === "precipitation") {
      const te = y.some((wa) => wa.precipitation_probability != null), ba = y.map((wa) => ({ t: $(st(wa)), v: Number((te ? wa.precipitation_probability : wa.precipitation) ?? 0) })), fn = Mn(c, it(c, "hourly"), "precipitation"), yi = Math.max(0, ...ba.map((wa) => wa.v)), In = te ? 100 : cu(0, Math.max(yi, 1), [0.5, 1, 2, 5, 10]).max, mn = (wa) => te ? Qt(wa, c.locale) + "%" : Qt(wa, c.locale, { maximumFractionDigits: 1 }) + " " + fn, xi = ba.find((wa) => wa.v === yi);
      return {
        ...qt,
        kind: "bars",
        points: ba,
        min: 0,
        max: In,
        ticks: [0, In / 2, In],
        format: mn,
        now: ft !== void 0 ? { t: ft, v: 0 } : void 0,
        peak: xi && yi > 0 ? { t: xi.t + 30, v: xi.v, label: mn(xi.v) } : void 0,
        note: yi > 0 ? void 0 : yt.noRain
      };
    }
    const Wt = R === "humidity" ? "humidity" : "temperature", be = y.filter((te) => te[Wt] != null && (!Q || st(te) >= K)).map((te) => ({ t: $(st(te)), v: Number(te[Wt]) }));
    let Dt, se = [];
    if (ft !== void 0) {
      const te = Fe(c, m, Wt);
      te && me(te.value) && (Dt = { t: ft, v: Number(te.value) }, be.unshift(Dt)), se = (((sr = M.todayHistory) == null ? void 0 : sr.day) === w.toDateString() ? M.todayHistory[Wt] : []).filter((fn) => fn.time <= K).map((fn) => ({ t: Math.max(0, $(fn.time)), v: fn.value })), Dt && se.length && se.push(Dt);
    }
    const fe = [...se, ...be];
    if (!fe.length) return { ...qt, kind: "line", points: [], min: 0, max: 1, ticks: [], format: String, note: yt.noHourly };
    const Je = fe.map((te) => te.v), Le = cu(Math.min(...Je), Math.max(...Je), Wt === "humidity" ? [5, 10, 20, 25] : [1, 2, 5, 10]);
    Wt === "humidity" && (Le.min = Math.max(0, Le.min), Le.max = Math.min(100, Le.max), Le.ticks = Le.ticks.filter((te) => te >= 0 && te <= 100));
    const Zr = Wt === "humidity" ? (te) => Qt(te, c.locale) + "%" : (te) => ke(c, te), vi = Wt === "temperature" ? fe.reduce((te, ba) => ba.v > te.v ? ba : te) : void 0;
    return { ...qt, kind: "line", points: be, past: se, ...Le, format: Zr, now: Dt, peak: vi ? { ...vi, label: Zr(vi.v) } : void 0 };
  }
  function zt(c) {
    const m = ["temperature"];
    return c.some((w) => w.precipitation_probability != null || w.precipitation != null) && m.push("precipitation"), c.some((w) => w.wind_speed != null) && m.push("wind"), m;
  }
  function Sa(c, m, w = $p) {
    var G, K;
    const y = gt("daily"), R = [];
    for (let Q = 0; Q < w; Q++) for (const $ of [!1, !0]) {
      const at = c.getTime() + (Q * 24 + ($ ? 12 : 0)) * le, st = at + 12 * le, wt = {};
      m.forEach((Pt) => {
        const Ct = new Date(Pt.datetime).getTime();
        Pt.condition && Ct >= at && Ct < st && (wt[Pt.condition] = (wt[Pt.condition] ?? 0) + (u1.has(Pt.condition) ? 2 : 1));
      });
      let Nt = (G = Object.entries(wt).sort((Pt, Ct) => Ct[1] - Pt[1])[0]) == null ? void 0 : G[0];
      if (!Nt) {
        const Pt = new Date(at).toDateString();
        Nt = ((K = y.find((Ct) => new Date(Ct.datetime).toDateString() === Pt)) == null ? void 0 : K.condition) ?? "cloudy";
      }
      R.push({ cond: $ && Nt === "sunny" ? "clear-night" : Nt, night: $ });
    }
    return R;
  }
  function Hr(c, m, w) {
    const y = it(c, "hourly"), R = m.precipitation_probability != null ? Qt(m.precipitation_probability, c.locale) + "%" : "", G = m.precipitation ? Qt(m.precipitation, c.locale) + " " + Mn(c, y, "precipitation") : "";
    switch (w) {
      case "precipitation":
        return R ? [R, G] : [G || "–", ""];
      case "wind":
        return m.wind_speed != null ? [Qt(Math.round(m.wind_speed), c.locale), Mn(c, y, "wind_speed")] : ["–", ""];
      default:
        return [ke(c, m.temperature), (m.precipitation_probability ?? 0) >= 20 ? R : ""];
    }
  }
  function Or(c, m, w) {
    const [y, R] = ks[v == null ? void 0 : v()] || ks.day, G = [];
    for (let K = 0; K < 4 && G.length < 3; K++) {
      const Q = /* @__PURE__ */ new Date();
      Q.setHours(0, 0, 0, 0), Q.setDate(Q.getDate() + K);
      const $ = new Date(Q);
      $.setHours(R, 0, 0, 0), Q.setHours(y, 0, 0, 0), !($.getTime() <= w || !m.some((at) => {
        const st = new Date(at.datetime).getTime();
        return st >= Q.getTime() && st <= $.getTime();
      })) && G.push({ a: Q.getTime(), b: $.getTime(), label: kt(c, { datetime: Q.toISOString() }) });
    }
    return G;
  }
  function Pa(c, m, w, y, R, G) {
    const K = (w.b - m.a) / le, Q = (ft) => ((ft - m.a) / le).toFixed(3), $ = 80, at = 32, st = [];
    for (const ft = new Date(m.a - Ma); ft.getTime() < w.b + Ma; ft.setDate(ft.getDate() + 1)) {
      const { rise: qt, set: Wt } = Hi(c, new Date(ft));
      qt && Wt && st.push({ rise: qt.getTime(), set: Wt.getTime() });
    }
    const wt = (ft, qt) => $ - ($ - at) * Math.sin(Math.PI * (qt - ft.rise) / (ft.set - ft.rise)), Nt = (ft) => !st.some((qt) => ft >= qt.rise && ft <= qt.set);
    let Pt = "", Ct = "", Vt = "";
    st.forEach((ft, qt) => {
      const Wt = [];
      for (let Dt = ft.rise; Dt <= ft.set; Dt += 15 * Ye) Wt.push(Q(Dt) + "," + wt(ft, Dt).toFixed(2));
      Wt.push(Q(ft.set) + "," + $), Pt += '<polyline class="wbLineArc" points="' + Wt.join(" ") + '"/>';
      const be = st[qt + 1];
      be && (Pt += '<rect class="wbLineNight" x="' + Q(ft.set) + '" y="0" width="' + ((be.rise - ft.set) / le).toFixed(3) + '" height="100"/>'), [[ft.rise, "↑"], [ft.set, "↓"]].forEach(([Dt, se]) => {
        Dt < m.a || Dt > w.b || (Ct += '<line class="wbLineEdge" x1="' + Q(Dt) + '" x2="' + Q(Dt) + '" y1="0" y2="100"/>', Vt += '<span class="wbLineTime" style="left:' + G(Dt) + '">' + se + " " + _t(oa(new Date(Dt), c)) + "</span>");
      });
    });
    const Et = st.find((ft) => R >= ft.rise && R <= ft.set);
    return '<svg class="wbLineArt" viewBox="0 0 ' + K + ' 100" preserveAspectRatio="none" aria-hidden="true">' + Pt + Ct + '<line class="wbLineHorizon" x1="0" x2="' + K + '" y1="' + $ + '" y2="' + $ + '"/></svg>' + Vt + (Et ? '<span class="wbLineNow" style="left:' + G(R) + ";top:" + wt(Et, R) + '%">' + wc("sunny", !1) + "</span>" : "") + y.filter((ft) => ft.entry && !ft.now).map((ft) => '<span class="wbLineGlyph' + ft.edge + '" style="left:' + G(ft.t) + '">' + wc(ft.entry.condition ?? "cloudy", Nt(ft.t)) + "</span>").join("");
  }
  function Ee(c, m) {
    delete lt.hourly;
    const w = dt.hourlyView === "bars" ? "bars" : "strip", y = '<div class="wbHeader"><h2 class="wbTitle">' + _t(w === "bars" ? yt.nextDays : yt.nextHours) + '</h2><div class="wbSegments wbViews" role="group" aria-label="' + _t(yt.showAs) + '">' + ["strip", "bars"].map((Dt) => '<button aria-pressed="' + (Dt === w) + '" data-wb="hourly-view" data-view="' + Dt + '" data-wb-focus="hourly-view-' + Dt + '">' + _t(yt.views[Dt]) + "</button>").join("") + "</div></div>";
    if (w === "bars") return Dn(c, m, y);
    const R = gt("hourly"), G = Math.floor(Date.now() / Ye) * Ye, K = R.filter((Dt) => new Date(Dt.datetime).getTime() > G - le);
    if (!K.length) return "";
    const Q = zt(K), $ = Q.includes(dt.hourlyMode) ? dt.hourlyMode : "temperature", at = Or(c, R, G);
    if (!at.length) return "";
    const st = at[0], wt = at[at.length - 1], Nt = (st.b - st.a) / le, Pt = (Dt) => "calc(var(--wb-u) * " + ((Dt - st.a) / le).toFixed(3) + ")", Ct = new Date(st.a);
    Ct.setHours(6, 0, 0, 0), Ct.getTime() > st.a && Ct.setDate(Ct.getDate() - 1);
    const Vt = Math.ceil((wt.b - Ct.getTime()) / Ma);
    l !== "line" && (lt.hourly = { segs: Sa(Ct, R, Vt), seed: Ct.getDate(), columns: Vt });
    const Et = (Dt) => Dt === st.a ? " wbFirst" : Dt === wt.b ? " wbLast" : "", ft = [];
    for (let Dt = st.a; Dt < wt.b; ) {
      const se = new Date(Dt);
      se.setHours(24, 0, 0, 0);
      const fe = Math.min(se.getTime(), wt.b);
      ft.push({ a: Dt, b: fe, label: kt(c, { datetime: new Date(Dt).toISOString() }), page: at.find((Je) => Je.a >= Dt && Je.a < fe) || at.find((Je) => Je.a < fe && Je.b > Dt) }), Dt = fe;
    }
    const qt = G > st.a && G < wt.b ? Math.floor((G - st.a) / (2 * le)) * 2 : 0, Wt = [];
    for (let Dt = st.a; Dt <= wt.b; Dt += le) {
      const se = new Date(Dt), fe = Et(Dt);
      !fe && se.getHours() % l1 || !fe && (Math.abs(st.a - Dt) < 2 * le || Math.abs(wt.b - Dt) < 2 * le) || G >= st.a && Math.abs(Dt - G) < 1.5 * le && !fe || Wt.push({ t: Dt, edge: fe, label: oa(se, c), entry: Dt >= G - le ? R.find((Je) => new Date(Je.datetime).getTime() === Dt) : void 0 });
    }
    G > st.a && G < st.b && Wt.push({ t: G, edge: G - st.a < le ? " wbFirst" : st.b - G < le ? " wbLast" : "", label: yt.now, entry: K[0], now: !0 });
    const be = (Dt, se) => '<span class="wbMark' + Dt.edge + (Dt.now ? " wbNowMark" : "") + '" style="left:' + Pt(Dt.t) + '">' + se + "</span>";
    return '<div class="wbCard wbHc wbHourly">' + y + (Q.length > 1 ? '<div class="wbTabs"><div class="wbSegments" role="group">' + Q.map((Dt) => '<button aria-pressed="' + (Dt === $) + '" data-wb="hourly-mode" data-mode="' + Dt + '" data-wb-focus="hourly-mode-' + Dt + '">' + _t(yt.modes[Dt]) + "</button>").join("") + "</div></div>" : "") + '<div class="wbStripScroll wbPaged" tabindex="0" aria-label="' + _t(yt.nextHours) + '" data-span="' + Nt + '" data-start="' + qt + '"><div class="wbStrip" style="--wb-u:calc(100cqw / ' + Nt + ");width:calc(var(--wb-u) * " + (wt.b - st.a) / le + ')">' + // a stop every two hours (Matt, 1 Nov): a swipe settles on one, a flick runs on past several
    [...Array(Math.floor((wt.b - st.a) / (2 * le)) + 1)].map((Dt, se) => '<i class="wbSnap" style="left:' + Pt(st.a + se * 2 * le) + '"></i>').join("") + '<div class="wbDays">' + ft.map((Dt, se) => {
      var fe;
      return '<span class="wbDaySpan" style="width:calc(var(--wb-u) * ' + ((Dt.b - Dt.a) / le).toFixed(3) + ')"><button class="wbDayName" data-wb="hours-day" data-hours="' + (se === 0 ? qt : ((((fe = Dt.page) == null ? void 0 : fe.a) ?? Dt.a) - st.a) / le) + '" data-wb-focus="hours-day-' + se + '">' + _t(Dt.label) + "</button></span>";
    }).join("") + '</div><div class="wbRow wbTimes">' + Wt.map((Dt) => be(Dt, _t(Dt.label))).join("") + "</div>" + (l === "line" ? '<div class="wbSky wbLineSky">' + Pa(c, st, wt, Wt, G, Pt) : '<div class="wbSky"><div class="wbSkyArt" style="left:' + Pt(Ct.getTime()) + ";width:calc(var(--wb-u) * " + Vt * 24 + ')"><canvas data-wb-strip="hourly"' + (l === "smooth" ? "" : ' class="wbPixels"') + "></canvas></div>") + (G > st.a ? '<i class="wbPast" style="width:' + Pt(Math.min(G, wt.b)) + '"></i><i class="wbNowLine" style="left:' + Pt(G) + '"></i>' : "") + ft.slice(1).map((Dt) => '<i class="wbMidnight" style="left:' + Pt(Dt.a) + '"></i>').join("") + '</div><div class="wbRow wbValues">' + Wt.map((Dt) => {
      if (!Dt.entry) return "";
      const [se, fe] = Hr(c, Dt.entry, $);
      return be(Dt, '<span class="wbPrimaryV">' + _t(se) + '</span><span class="wbSecondary">' + _t(fe) + "</span>");
    }).join("") + "</div></div></div></div>";
  }
  function Nr(c) {
    const m = c1, w = m.findIndex(([$]) => $ >= c);
    if (w <= 0) return "rgb(" + m[w < 0 ? m.length - 1 : 0][1].join(",") + ")";
    const [y, R] = m[w - 1], [G, K] = m[w], Q = (c - y) / (G - y);
    return "rgb(" + R.map(($, at) => Math.round($ + (K[at] - $) * Q)).join(",") + ")";
  }
  function Dn(c, m, w) {
    var Pt;
    const y = gt("daily").filter((Ct) => me(Ct.templow) && me(Ct.temperature)).slice(0, 7);
    if (!y.length) return "";
    const R = Math.min(...y.map((Ct) => Number(Ct.templow))), G = Math.max(...y.map((Ct) => Number(Ct.temperature))), K = Math.max(1, G - R), Q = (Ct) => Math.max(0, Math.min(100, (Ct - R) / K * 100)).toFixed(2), $ = /F/.test(Mn(c, it(c, "daily"), "temperature")), at = (Ct) => $ ? (Ct - 32) / 1.8 : Ct, st = "linear-gradient(90deg," + [0, 0.25, 0.5, 0.75, 1].map((Ct) => Nr(at(R + Ct * K)) + " " + Ct * 100 + "%").join(",") + ")", wt = (Pt = Fe(c, m, "temperature")) == null ? void 0 : Pt.value;
    return '<div class="wbCard wbHc wbHourly wbBars' + (zt(gt("hourly").filter((Ct) => new Date(Ct.datetime).getTime() > Date.now() - le)).length > 1 ? " wbTabbed" : "") + '">' + w + '<div class="wbDayBars" role="list">' + y.map((Ct, Vt) => {
      const Et = kt(c, Ct), ft = Ri(new Date(Ct.datetime), /* @__PURE__ */ new Date()), qt = Number(Ct.templow), Wt = Number(Ct.temperature);
      return '<div class="wbDayBar" role="listitem" aria-label="' + _t(ia(yt.rangeRow, { day: Et, low: ke(c, qt), high: ke(c, Wt) })) + '"><span class="wbRangeDay">' + _t(Et) + "</span>" + re(Ct.condition, 40, !1, "r" + Vt) + '<span class="wbRangeLo">' + _t(ke(c, qt)) + '</span><span class="wbRangeTrack"><i class="wbRangeFill" style="background:' + st + ";clip-path:inset(0 " + (100 - Q(Wt)) + "% 0 " + Q(qt) + '% round 4px)"></i>' + (ft && me(wt) ? '<i class="wbRangeNow" style="left:' + Q(Number(wt)) + '%"></i>' : "") + '</span><span class="wbRangeHi">' + _t(ke(c, Wt)) + "</span></div>";
    }).join("") + "</div></div>";
  }
  const zi = [[-120, "#0d1530"], [-60, "#1c2550"], [-15, "#c9707a"], [30, "#f2a46a"], [60, "#b49bc8"], [90, "#5aa5e6"]], Gi = [[-90, "#5aa5e6"], [-60, "#a99bd0"], [-30, "#f0a54a"], [15, "#c45a5a"], [60, "#3a2a5c"], [120, "#0d1530"]], $i = (c, m) => {
    if (m <= c[0][0]) return c[0][1];
    for (let w = 1; w < c.length; w++) if (m <= c[w][0]) {
      const [y, R] = c[w - 1], [G, K] = c[w];
      return tg(R, K, (m - y) / (G - y));
    }
    return c[c.length - 1][1];
  }, rn = (c, m, w) => {
    if (!m || !w) return zi[5][1];
    const y = (c.getTime() - w.getTime()) / Ye;
    return y >= -90 ? $i(Gi, y) : $i(zi, (c.getTime() - m.getTime()) / Ye);
  }, Vs = (c) => (c >= 60 ? Math.floor(c / 60) + "h " : "") + c % 60 + "m";
  function po(c) {
    const m = It, { rise: w, set: y } = Hi(c, m), R = w && y ? Math.round((y.getTime() - w.getTime()) / Ye) : 0, G = Math.floor(R / 60), K = R % 60, Q = (be) => be ? oa(be, c) : "–", $ = new Date(m);
    $.setDate($.getDate() + 1);
    const at = Hi(c, $), st = at.rise && at.set ? Math.round((at.set.getTime() - at.rise.getTime()) / Ye) : 0, wt = new Date(m);
    wt.setDate(wt.getDate() - 1);
    const Nt = !!(w && y && m >= w && m <= y), Pt = !!(w && m < w), Ct = Nt ? w : Pt ? Hi(c, wt).set : y, Vt = Nt ? y : Pt ? w : at.rise, Et = Ct && Vt ? Math.min(1, Math.max(0, (m.getTime() - Ct.getTime()) / (Vt.getTime() - Ct.getTime()))) : 0, ft = Vt ? Math.max(0, Math.round((Vt.getTime() - m.getTime()) / Ye)) : 0, qt = Vt ? Vs(ft) : "–", Wt = Nt ? yt.untilSunset : yt.untilSunrise;
    return pa({
      icon: ce.sunny,
      name: yt.sun,
      sub: R ? ia(yt.daylightShort, { hours: G, minutes: K }) : void 0,
      cls: "wbSunTile",
      callouts: [[yt.callout.riseTomorrow, Q(at.rise)], [yt.callout.setTomorrow, Q(at.set)], ...st ? [[yt.callout.dayTomorrow, Math.floor(st / 60) + "h " + st % 60 + "m"]] : []],
      zone: '<div class="wbSunZone" style="background:' + rn(m, w, y) + '"><svg class="wbSunTrack" data-up="' + (Nt ? 1 : 0) + '" data-f="' + Et.toFixed(4) + '" aria-hidden="true"></svg><div class="wbSunCount"><span class="wbSunLeft">' + _t(qt) + '</span><span class="wbSunWord">' + _t(Wt) + '</span></div><span class="wbSunAt wbSunRise">' + _t(Q(w)) + '</span><span class="wbSunAt wbSunSet">' + _t(Q(y)) + "</span></div>" + // at M, the countdown alone (Matt, 10 Nov): M's zone has room for one line
      Cs(za(qt, ""))
    });
  }
  const Be = 22;
  function si(c) {
    const m = Math.round(c.clientWidth), w = Math.round(c.clientHeight), y = Be, R = y / 2, G = m + "x" + w + ":" + c.dataset.f + ":" + c.dataset.up;
    if (m < y * 3 || w < y * 3 || c.dataset.drawn === G) return;
    c.dataset.drawn = G;
    const K = "M" + R + " " + (w - y) + "V" + y + "A" + R + " " + R + " 0 0 1 " + y + " " + R + "H" + (m - y) + "A" + R + " " + R + " 0 0 1 " + (m - R) + " " + y + "V" + (w - y), Q = "M" + (m - R) + " " + (w - y) + "A" + R + " " + R + " 0 0 1 " + (m - y) + " " + (w - R) + "H" + y + "A" + R + " " + R + " 0 0 1 " + R + " " + (w - y), $ = 16, at = 6, st = "M" + $ + " 0H" + (m - $) + "A" + $ + " " + $ + " 0 0 1 " + m + " " + $ + "V" + (w - $) + "A" + $ + " " + $ + " 0 0 1 " + (m - $) + " " + w + "H" + $ + "A" + $ + " " + $ + " 0 0 1 0 " + (w - $) + "V" + $ + "A" + $ + " " + $ + " 0 0 1 " + $ + " 0ZM" + (y + at) + " " + y + "A" + at + " " + at + " 0 0 0 " + y + " " + (y + at) + "V" + (w - y - at) + "A" + at + " " + at + " 0 0 0 " + (y + at) + " " + (w - y) + "H" + (m - y - at) + "A" + at + " " + at + " 0 0 0 " + (m - y) + " " + (w - y - at) + "V" + (y + at) + "A" + at + " " + at + " 0 0 0 " + (m - y - at) + " " + y + "Z", wt = c.dataset.up === "1", Nt = Number(c.dataset.f) || 0, Pt = "http://www.w3.org/2000/svg";
    c.setAttribute("viewBox", "0 0 " + m + " " + w);
    const Ct = document.createElementNS(Pt, "path");
    Ct.setAttribute("d", wt ? K : Q), c.replaceChildren(Ct);
    const Vt = Ct.getTotalLength(), Et = Ct.getPointAtLength(Vt * Nt), ft = wt ? Vt : 0;
    c.innerHTML = '<defs><mask id="' + T + 'sun-day"><path d="' + K + '" fill="none" stroke="#fff" stroke-width="' + y * 2 + '"></path></mask><mask id="' + T + 'sun-done"><path d="' + K + '" fill="none" stroke="#fff" stroke-width="' + y * 2 + '" stroke-dasharray="' + (wt ? (ft * Nt).toFixed(1) + " " + (ft + 1).toFixed(1) : "0 99999") + '"></path></mask></defs><path class="wbSunBand" fill-rule="evenodd" d="' + st + '"></path><path class="wbSunBand wbSunDay" fill-rule="evenodd" d="' + st + '" mask="url(#' + T + 'sun-day)"></path><path class="wbSunBand wbSunDone" fill-rule="evenodd" d="' + st + '" mask="url(#' + T + 'sun-done)"></path><circle class="wbSunDot' + (wt ? "" : " wbSunNight") + '" cx="' + Et.x.toFixed(1) + '" cy="' + Et.y.toFixed(1) + '" r="' + R + '"></circle>';
  }
  const Lo = typeof ResizeObserver == "function" ? new ResizeObserver((c) => c.forEach((m) => si(m.target))) : null;
  function Ui() {
    Lo == null || Lo.disconnect(), _.querySelectorAll("svg.wbSunTrack").forEach((c) => {
      si(c), Lo == null || Lo.observe(c);
    });
  }
  function js(c, m, w) {
    const y = (K) => T + "moon-" + K, R = c > 0.995 ? "" : '<path class="wbMoonNight" filter="url(#' + y("terminator") + ')" d="' + eg(61, 61, 57.9, c) + '"' + (m ? ' transform="translate(122 0) scale(-1 1)"' : "") + "></path>", G = (K, Q, $, at, st, wt) => '<filter id="' + y(K) + '" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="' + Q + '" numOctaves="' + $ + '" seed="' + at + '"></feTurbulence><feColorMatrix values="0.33 0.33 0.33 0 0 0.33 0.33 0.33 0 0 0.33 0.33 0.33 0 0 0 0 0 0 1"></feColorMatrix><feComponentTransfer>' + ["R", "G", "B"].map((Nt) => "<feFunc" + Nt + ' type="linear" slope="' + st + '" intercept="' + wt + '"></feFunc' + Nt + ">").join("") + "</feComponentTransfer></filter>";
    return '<svg class="wbMoonArt" width="122" height="122" viewBox="0 0 122 122" aria-hidden="true"><defs><radialGradient id="' + y("fill") + '" cx="0.42" cy="0.38" r="0.68"><stop offset="0" stop-color="#ECECE8"></stop><stop offset="0.7" stop-color="#D2D2CD"></stop><stop offset="1" stop-color="#ACACA7"></stop></radialGradient><clipPath id="' + y("clip") + '"><circle cx="61" cy="61" r="54.9"></circle></clipPath><filter id="' + y("soften") + '" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2.6"></feGaussianBlur></filter><filter id="' + y("glow") + '" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.2"></feGaussianBlur></filter><filter id="' + y("terminator") + '" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="1"></feGaussianBlur></filter>' + G("mottle", "0.045", 4, 3, 1.8, -0.4) + G("grain", "1.2", 2, 7, 2, -0.5) + '</defs><g clip-path="url(#' + y("clip") + ')"><circle cx="61" cy="61" r="54.9" fill="url(#' + y("fill") + ')"></circle><g' + (w ? ' transform="rotate(180 61 61)"' : "") + '><g class="wbMaria" filter="url(#' + y("soften") + ')">' + ng.map(([K, Q, $, at, st, wt]) => '<ellipse cx="' + K + '" cy="' + Q + '" rx="' + $ + '" ry="' + at + '" fill-opacity="' + wt + '" transform="rotate(' + st + " " + K + " " + Q + ')"></ellipse>').join("") + "</g>" + ig.map(([K, Q, $]) => '<circle class="wbCrater" cx="' + K + '" cy="' + Q + '" r="' + $ + '"></circle>').join("") + '<g class="wbRays" filter="url(#' + y("glow") + ')">' + rg.map(([K, Q]) => '<line x1="54.4" y1="95" x2="' + K + '" y2="' + Q + '"></line>').join("") + '</g><g class="wbBrightSpots" filter="url(#' + y("glow") + ')">' + pu.map(([K, Q, $]) => '<circle cx="' + K + '" cy="' + Q + '" r="' + $ * 2 + '"></circle>').join("") + "</g>" + pu.map(([K, Q, $]) => '<circle class="wbBrightCenter" cx="' + K + '" cy="' + Q + '" r="' + $ + '"></circle>').join("") + '</g><rect class="wbMottle" width="122" height="122" filter="url(#' + y("mottle") + ')"></rect><rect class="wbGrain" width="122" height="122" filter="url(#' + y("grain") + ')"></rect>' + R + '</g><circle cx="61" cy="61" r="54.9" fill="none" stroke="#B4B4B4" stroke-width="0.2"></circle></svg>';
  }
  function Ir(c) {
    const m = Z, w = Fi(c), y = (w == null ? void 0 : w.lat) ?? 0, R = yc(m), G = lu(c), K = G ? c.states[G] : void 0, Q = oi(K) && _1.includes(K.state) ? K.state : $1(R.phase), { rise: $, set: at } = w ? G1(m, w.lat, w.lon) : {}, st = R.phase > 0.5 != y < 0, wt = Qt(Math.round(R.fraction * 100), c.locale) + "%", Nt = $ ?? at;
    return Nt && oa(Nt, c), pa({
      icon: ce.night,
      name: yt.moon,
      sub: yt.phases[Q],
      callouts: [...$ ? [[yt.callout.moonrise, oa($, c)]] : [], ...at ? [[yt.callout.moonset, oa(at, c)]] : [], [yt.callout.lit, wt]],
      // at M, how much of it is lit (Matt, 10 Nov)
      zone: '<div class="wbMoonBox">' + js(R.fraction, st, y < 0) + "</div>" + Cs(za(Qt(Math.round(R.fraction * 100), c.locale), "%"))
    });
  }
  function $t(c, m) {
    var Ct;
    const w = Fe(c, m, "wind_speed");
    if (!w || !me(w.value)) return "";
    const y = Fe(c, m, "wind_gust_speed"), R = Fe(c, m, "wind_bearing"), G = R && me(R.value) ? Number(R.value) : void 0, K = K1(Number(w.value), (Ct = w.stateObj.attributes) == null ? void 0 : Ct.wind_speed_unit), Q = Hs(c, w.stateObj, "wind_speed", w.value), $ = G !== void 0 ? yt.cardinal[S1[((G + 11.25) / 22.5 | 0) % 16]] : void 0, at = y ? iu(c, y.stateObj, "wind_gust_speed", y.value) : void 0, st = [$ ? ia(yt.windFrom, { direction: $ }) : void 0, K !== void 0 ? K + " " + yt.beaufort : void 0].filter(Boolean).join(" · ") || at, wt = (Vt, Et) => {
      const ft = (Vt - 90) * Math.PI / 180;
      return [100 + Et * Math.cos(ft), 100 + Et * Math.sin(ft)];
    }, Nt = Array.from({ length: 36 }, (Vt, Et) => Et * 10).map((Vt) => {
      const Et = Vt % 90 === 0, [ft, qt] = wt(Vt, 97), [Wt, be] = wt(Vt, Et ? 83 : 89);
      return '<line class="wbTick' + (Et ? " wbMajor" : "") + '" x1="' + ft + '" y1="' + qt + '" x2="' + Wt + '" y2="' + be + '"></line>';
    }).join(""), Pt = [["n", 0], ["e", 90], ["s", 180], ["w", 270]].map(([Vt, Et]) => {
      const [ft, qt] = wt(Et, 64);
      return '<text class="wbLetter' + (Vt === "n" ? " wbNorth" : "") + '" x="' + ft + '" y="' + qt + '">' + _t(yt.cardinal[Vt]) + "</text>";
    }).join("");
    return pa({ icon: ce.windy, name: yt.wind, sub: st, cls: "wbWind", visual: '<svg viewBox="0 0 200 200" aria-hidden="true">' + Nt + Pt + (G !== void 0 ? '<path class="wbMarker" transform="rotate(' + G + ' 100 100)" d="M 100 24 L 91 5 L 109 5 Z"></path>' : "") + '<circle class="wbDisc" cx="100" cy="100" r="46"></circle><text class="wbSpeed" x="100" y="102">' + _t(Q.number) + '</text><text class="wbSpeedUnit" x="100" y="124">' + _t(Q.unit) + "</text></svg>" });
  }
  const xt = (c, m) => {
    if (c < 3) return yt.advice.fine;
    if (c < 8) return yt.advice.sunblock;
    const w = Date.now(), y = gt("hourly").find((R) => R.uv_index != null && new Date(R.datetime).getTime() > w && R.uv_index < 6);
    return y && new Date(y.datetime).toDateString() === (/* @__PURE__ */ new Date()).toDateString() ? ia(yt.advice.avoidUntil, { time: oa(new Date(y.datetime), m) }) : yt.advice.avoidToday;
  };
  function we(c, m) {
    const w = Fe(c, m, "uv_index");
    if (!w || !me(w.value)) return "";
    const y = Number(w.value), R = yt.uvLevel[ru(y)], G = /* @__PURE__ */ new Date();
    G.setHours(23, 59, 59, 999);
    const K = gt("hourly").filter((st) => st.uv_index != null && new Date(st.datetime) > /* @__PURE__ */ new Date() && new Date(st.datetime) <= G).reduce((st, wt) => !st || wt.uv_index > st.uv ? { uv: wt.uv_index, time: new Date(wt.datetime) } : st, void 0), Q = C1[ru(y)], $ = 216 * Math.min(1, Math.max(0.08, 0.4 + (y - 4.5) * (0.5 / 5.5))), at = '<svg class="wbUvArt" viewBox="0 0 216 198" preserveAspectRatio="xMinYMin slice" aria-hidden="true"><defs><radialGradient id="' + T + 'uv-sun" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="' + $.toFixed(1) + '"><stop offset="0" style="stop-color:color-mix(in srgb, ' + Q + ' 28%, #fff6dd)"></stop><stop offset=".62" style="stop-color:color-mix(in srgb, ' + Q + ' 62%, #fff6dd)"></stop><stop offset="1" style="stop-color:' + Q + '"></stop></radialGradient></defs><circle class="wbUvSun" cx="0" cy="0" r="' + $.toFixed(1) + '" fill="url(#' + T + 'uv-sun)"></circle></svg><div class="wbUvBig"><span class="wbUvNum">' + _t(Qt(Math.round(y), c.locale)) + '</span><span class="wbUvWord">' + _t(R) + "</span></div>" + Cs(za(Qt(Math.round(y), c.locale), ""));
    return pa({
      icon: ce.sunnyAlert,
      name: yt.metrics.uv_index,
      sub: K && K.uv > y ? ia(yt.uvPeak, { level: R, uv_index: Qt(Math.round(K.uv), c.locale), time: oa(K.time, c) }) : R,
      zone: at,
      cls: "wbUv",
      callouts: [xt(y, c), [yt.callout.now, Qt(Math.round(y), c.locale) + " · " + R], [yt.callout.peak, K && K.uv > y ? Qt(Math.round(K.uv), c.locale) + " at " + oa(K.time, c) : yt.callout.now]]
    });
  }
  function Gt(c) {
    const m = gt("daily")[0], w = M.temperatureHistory;
    if (!m || new Date(m.datetime).toDateString() !== (/* @__PURE__ */ new Date()).toDateString() || !me(m.temperature) || !w || w.dailyHighs.length < m1) return "";
    const y = Number(m.temperature), R = w.dailyHighs.reduce((Et, ft) => Et + ft, 0) / w.dailyHighs.length, G = Math.round(y - R) || 0, K = G > 0 ? "above" : G < 0 ? "below" : "same", Q = [...w.days, { date: /* @__PURE__ */ new Date(), high: y, today: !0 }], $ = Q.map((Et) => Et.high).concat(R), at = Math.min(...$) - 1, st = Math.max(...$) + 1, wt = (Et) => (1 - (Et - at) / (st - at)) * 100, Nt = (Et) => (Et + 0.5) / Q.length * 100, Pt = Q.map((Et, ft) => [Nt(ft), wt(Et.high)]), Ct = Pt.map(([Et, ft], qt) => (qt ? "L" : "M") + Et.toFixed(2) + " " + ft.toFixed(2)).join(""), Vt = '<div class="wbCompareBars wbTrend" aria-hidden="true"><div class="wbTrendPlot"><svg viewBox="0 0 100 100" preserveAspectRatio="none"><defs><linearGradient id="' + T + 'trend" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--primary)" stop-opacity=".28"></stop><stop offset="1" style="stop-color:var(--primary)" stop-opacity="0"></stop></linearGradient></defs><path class="wbTrendArea" d="' + Ct + "L" + Pt[Pt.length - 1][0].toFixed(2) + " 100L" + Pt[0][0].toFixed(2) + ' 100Z" fill="url(#' + T + 'trend)"></path><line class="wbAvgLine" x1="0" x2="100" y1="' + wt(R).toFixed(2) + '" y2="' + wt(R).toFixed(2) + '" vector-effect="non-scaling-stroke"></line><path class="wbTrendLine" d="' + Ct + '" vector-effect="non-scaling-stroke"></path></svg><span class="wbTrendAvg" style="top:' + wt(R).toFixed(2) + '%">' + _t(ke(c, R)) + "</span>" + Q.map((Et, ft) => {
      const qt = Et.today ? " wbToday" : "", Wt = "left:" + Nt(ft).toFixed(2) + "%;top:" + wt(Et.high).toFixed(2) + "%";
      return '<i class="wbTrendDot' + qt + '" style="' + Wt + '"></i><span class="wbAvgValue' + qt + '" style="' + Wt + '">' + _t(ke(c, Et.high)) + "</span>";
    }).join("") + '</div><div class="wbTrendDays">' + Q.map((Et, ft) => '<span class="wbAvgDay' + (Et.today ? " wbToday" : "") + '" style="left:' + Nt(ft).toFixed(2) + '%">' + _t(H1(Et.date, c)) + "</span>").join("") + "</div></div>";
    return pa({
      icon: ce.chartLine,
      name: yt.metrics.compared_to_average,
      double: !0,
      sub: ia(yt.highsLastDays, { days: w.days.length }),
      visual: '<div class="wbCompare"><div class="wbCompareText"><div class="wbCompareNumber">' + (G > 0 ? "+" : "") + _t(ke(c, G)) + '</div><div class="wbCompareWords">' + _t(yt.average[K]) + '</div><div class="wbCompareTemps">' + _t(ia(yt.todayVsAverage, { today: ke(c, y), average: ke(c, R) })) + "</div></div>" + Vt + "</div>"
    });
  }
  function qe(c, m) {
    const w = Fe(c, m, "humidity");
    if (!w || !me(w.value)) return "";
    const y = Fe(c, m, "dew_point"), R = Math.max(0, Math.min(100, Number(w.value)));
    return pa({
      icon: ce.waterPercent,
      name: yt.metrics.humidity,
      sub: y && me(y.value) ? ia(yt.dewPoint, { dew_point: ke(c, y.value) }) : void 0,
      backdrop: '<div class="wbWater" style="height:' + R + '%"><div class="wbMist"></div><div class="wbBody"></div><div class="wbHaze wbOne"></div><div class="wbHaze wbTwo"></div></div>',
      visual: '<div class="wbWaterValue">' + za(Qt(Math.round(Number(w.value)), c.locale), "%") + "</div>"
    });
  }
  function Ya(c, m) {
    var Et, ft, qt;
    const w = Fe(c, m, "pressure");
    if (!w || !me(w.value)) return "";
    const y = Number(w.value), R = (Et = w.stateObj.attributes) == null ? void 0 : Et.pressure_unit, G = su(y, R), K = ((ft = M.pressureHistory) == null ? void 0 : ft.entityId) === w.stateObj.entity_id ? su(M.pressureHistory.value, R) : void 0;
    let Q;
    if (G !== void 0 && K !== void 0) {
      const Wt = G - K;
      Q = Wt >= Zp ? "rising" : Wt <= -Zp ? "falling" : "steady";
    }
    const $ = Hs(c, w.stateObj, "pressure", Math.round(y)), at = w.stateObj, st = (Wt) => R === "inHg" ? Math.round(Wt * 100) / 100 : Math.round(Wt), wt = (Wt) => iu(c, at, "pressure", st(Wt)), Nt = K !== void 0 ? M.pressureHistory.value : void 0, Pt = Nt !== void 0 ? st(y - Nt) : void 0, Ct = (qt = at.entity_id) != null && qt.startsWith("weather.") ? gt("hourly").find((Wt) => me(Wt.pressure) && new Date(Wt.datetime).getTime() >= Date.now() + 3 * le - 30 * Ye) : void 0, Vt = [
      ...Q ? [yt.advice[Q]] : [],
      ...Nt !== void 0 ? [[yt.callout.hoursAgo, wt(Nt)], [yt.callout.change, (Pt > 0 ? "+" : Pt < 0 ? "−" : "") + wt(Math.abs(Pt))]] : [],
      ...Ct ? [[yt.callout.inHours, wt(Number(Ct.pressure))]] : []
    ];
    return pa({
      icon: ce.gauge,
      name: yt.metrics.pressure,
      sub: Q ? yt.pressure[Q] : void 0,
      cls: "wbPressure",
      callouts: Vt,
      zone: '<div class="wbTapeRow"><div class="wbTapeValue">' + za($.number) + '<span class="wbTapeUnit">' + _t($.unit) + "</span></div>" + (G !== void 0 ? En(c, G) : "") + "</div>"
    });
  }
  function En(c, m) {
    const R = Math.floor(m) - 11;
    return '<svg class="wbTape" viewBox="0 0 76 200" preserveAspectRatio="xMaxYMid meet" aria-hidden="true">' + Array.from({ length: 24 }, (G, K) => R + K).map((G) => {
      const K = 100 - (G - m) * 9;
      if (K < 22 || K > 178) return "";
      const Q = G % 5 === 0;
      return '<g opacity="' + Math.max(0.15, 1 - Math.abs(K - 100) / 100) + '"><line class="wbTapeTick" x1="' + (Q ? 2 : 8) + '" x2="26" y1="' + K + '" y2="' + K + '"></line>' + (Q ? '<text class="wbTapeLabel" x="33" y="' + K + '">' + _t(Qt(G, c.locale, { useGrouping: !1 })) + "</text>" : "") + "</g>";
    }).join("") + '<text class="wbTapeEnd" x="14" y="8">' + _t(yt.high) + '</text><text class="wbTapeEnd" x="14" y="192">' + _t(yt.low) + '</text><line class="wbTapeMarker" x1="0" x2="30" y1="100" y2="100"></line></svg>';
  }
  function zs(c) {
    var $, at;
    const m = xc(c), w = m ? c.states[m] : void 0;
    if (!w || (($ = M.rain) == null ? void 0 : $.entityId) !== m || !me(M.rain.change)) return "";
    const y = ((at = w.attributes) == null ? void 0 : at.unit_of_measurement) ?? "", R = it(c, "hourly"), G = Date.now() + Ma, K = gt("hourly").filter((st) => st.precipitation != null && new Date(st.datetime).getTime() <= G), Q = K.reduce((st, wt) => st + Number(wt.precipitation), 0);
    return pa({
      icon: ce.rainy,
      name: yt.metrics.precipitation,
      sub: R && K.length ? ia(yt.rainExpected, { amount: Qt(Q, c.locale, { maximumFractionDigits: 1 }) + " " + Mn(c, R, "precipitation") }) : yt.rainLast24h,
      visual: za(Qt(M.rain.change, c.locale, { maximumFractionDigits: 1 }), y) + (K.length > 1 ? og(K.map((st) => ({ label: "", value: Number(st.precipitation) }))) : "")
    });
  }
  function Yi(c, m) {
    const w = Fe(c, m, "visibility");
    if (!w || !me(w.value)) return "";
    const y = Hs(c, w.stateObj, "visibility", w.value), R = Y0(Number(w.value), Mn(c, w.stateObj, "visibility"));
    return pa({
      icon: ce.eyeOutline,
      name: yt.metrics.visibility,
      sub: yt.visibilityLevel[Z0(R)],
      visual: '<div class="wbSea"><canvas class="wbSeaArt" data-wb-sea="' + R + '" aria-hidden="true"></canvas><div class="wbSeaFact">' + _t(Fr(c, R)) + '</div><div class="wbSeaValue">' + za(y.number, y.unit) + "</div></div>"
    });
  }
  function Fr(c, m) {
    var G;
    const w = U0((G = c.config) == null ? void 0 : G.country, m);
    if (w) return ia(yt.visibilityLandmarks, { from: w.from, to: w.to });
    const y = m / w1 * 60;
    if (y < 60) {
      const K = y < 5 ? Math.max(1, Math.round(y)) : 5 * Math.round(y / 5);
      if (K < 60) return ia(yt.walkMinutes, { minutes: Qt(K, c.locale) });
    }
    const R = Math.max(1, Math.round(y / 30) / 2);
    return R < 8 ? ia(yt.walkHours, { hours: Qt(R, c.locale) }) : yt.walkDay;
  }
  function Gs(c) {
    M.categories === void 0 && ii(c);
    const m = Ft(c), w = ($) => $.map((at) => c.states[at]).filter(oi), y = w(m.air), R = w(m.pollen);
    if (!y.length && !R.length) return "";
    const G = [...y, ...R], K = ($) => R.includes($) ? ce.flower : ce.airFilter, Q = G.find(($) => $.entity_id === dt.aq);
    return Q ? $s(c, Q, K(Q)) : '<div class="wbCard wbHc wbAq"><div class="wbHeader"><h2 class="wbTitle">' + _t(yt.airQuality) + '</h2></div><div class="wbAqTiles">' + G.map(($) => '<button class="wbTile" data-wb="aq-open" data-entity="' + _t($.entity_id) + '"><span class="wbChip">' + Qo(K($)) + '</span><span class="wbText"><span class="wbName">' + _t(xn(c, $)) + '</span><span class="wbSub">' + _t(Ko(c, $)) + "</span></span></button>").join("") + "</div></div>";
  }
  function $s(c, m, w) {
    var st, wt, Nt;
    const y = ((st = m.attributes) == null ? void 0 : st.unit_of_measurement) ?? "", R = ((wt = m.attributes) == null ? void 0 : wt.device_class) === "pm25" && y === Qp && me(m.state), G = Number(m.state), K = R ? _s(G) : void 0, Q = ((Nt = M.aqHistory) == null ? void 0 : Nt.entityId) === m.entity_id ? M.aqHistory.points : void 0, $ = (Pt) => Math.min(100, Math.max(0, Pt / Ss * 100));
    let at;
    if (Q && Q.length > 1) at = du(Q, (Pt) => (Qt(Pt, c.locale, { maximumFractionDigits: 1 }) + " " + y).trim());
    else if (K) {
      let Pt = 0;
      const Ct = gh.map(([Vt, Et]) => {
        const ft = $(Math.min(Et, Ss)), qt = Jp[Vt] + " " + Pt + "% " + ft + "%";
        return Pt = ft, qt;
      });
      at = '<div class="wbScale" role="meter" aria-label="' + _t(yt.fineParticles) + '" aria-valuemin="0" aria-valuemax="' + Ss + '" aria-valuenow="' + G + '" style="background:linear-gradient(to right, ' + Ct.join(", ") + ')"><i style="left:' + $(G) + '%"></i></div><div class="wbGraphNote"><span>0</span><span>' + Ss + " " + Qp + "</span></div>";
    } else at = '<span class="wbGraphNote"><span>' + _t(Ko(c, m)) + "</span></span>";
    return '<div class="wbCard wbHc wbAq wbAqOpen"><div class="wbOpen"><div class="wbOpenHead"><span class="wbChip">' + Qo(w) + '</span><span class="wbText"><span class="wbName">' + _t(xn(c, m)) + '</span><span class="wbSub">' + _t(Ko(c, m)) + (K ? " · " + _t(yt.aqLevel[K]) : "") + '</span></span><button class="wbBack" title="' + _t(yt.back) + '" data-wb="aq-close">' + Qo(ce.back) + '</button></div><div class="wbGraph">' + at + "</div></div></div>";
  }
  const To = { good: "Good", fair: "Fair", moderate: "Moderate", poor: "Poor", very_poor: "Very poor", extremely_poor: "Extremely poor" }, qr = (c) => c <= 50 ? "Good" : c <= 100 ? "Moderate" : c <= 150 ? "Unhealthy for some" : c <= 200 ? "Unhealthy" : c <= 300 ? "Very unhealthy" : "Hazardous";
  function Do(c) {
    const m = /* @__PURE__ */ new Map();
    return Object.values(c.states || {}).filter((w) => {
      var y;
      return w.entity_id.startsWith("sensor.") && Fs.includes(((y = w.attributes) == null ? void 0 : y.device_class) ?? "") && oi(w) && qi(c, w.entity_id);
    }).sort((w, y) => w.entity_id.localeCompare(y.entity_id)).forEach((w) => {
      m.has(w.attributes.device_class) || m.set(w.attributes.device_class, w);
    }), Fs.map((w) => m.get(w)).filter(Boolean);
  }
  const Eo = (c) => Object.values(c.states || {}).filter((m) => {
    var w, y;
    return m.entity_id.startsWith("sensor.") && oi(m) && qi(c, m.entity_id) && (((y = (w = c.entities) == null ? void 0 : w[m.entity_id]) == null ? void 0 : y.translation_key) ?? m.entity_id).toLowerCase().includes("pollen");
  }), li = ["none", "very_low", "low", "moderate", "high", "very_high"], Za = (c) => me(c.state) ? Number(c.state) : li.indexOf(String(c.state).toLowerCase().replace(/ /g, "_")), ci = (c) => {
    const m = String(c).replace(/_/g, " ");
    return m[0].toUpperCase() + m.slice(1);
  }, Wr = (c, m, w) => {
    const y = w ? c === "aqi" ? m <= 50 ? "good" : m <= 100 ? "moderate" : "poor" : c === "pm25" ? _s(m) : null : null;
    return y === "good" || y === "fair" ? yt.advice.window : y === "moderate" || y === null ? yt.advice.fine : yt.advice.closed;
  }, Us = ["good", "fair", "moderate", "poor", "very_poor", "extremely_poor"], uo = (c) => Us[c <= 50 ? 0 : c <= 100 ? 1 : c <= 150 ? 2 : c <= 200 ? 3 : c <= 300 ? 4 : 5], di = "M43 43q1 8 0 10M77 42q1 8 -1 10", Bo = {
    good: [di, "M34 69Q61 98 86 67"],
    fair: [di, "M40 74Q61 89 81 72"],
    moderate: [di, "M41 79Q60 76 80 81"],
    poor: [di, "M41 85Q60 73 80 86"],
    very_poor: ["M36 38l13 5M84 37l-13 5M43 48q1 7 0 9M77 47q1 7 -1 9", "M37 90Q60 64 84 89"],
    extremely_poor: ["M37 41l12 11M49 41l-12 11M71 40l12 11M83 40l-12 11", "M36 84q6 -8 12 0t12 0t12 0t12 0"]
  }, Po = (c) => '<svg class="wbAqFace" viewBox="0 0 120 120" aria-hidden="true"><path d="M60 9C89 8 112 32 110 61C109 90 87 112 58 111C30 110 9 88 10 59C11 31 33 10 63 12"></path><path class="wbAqEyes" d="' + Bo[c][0] + '"></path><path d="' + Bo[c][1] + '"></path></svg>';
  function sn(c) {
    const m = Do(c), w = m[0];
    if (!w) return pa({ icon: ce.airFilter, name: yt.airQuality, sub: yt.noAir, visual: za("–", ""), cls: "wbBase" });
    const y = w.attributes.device_class, R = Number(w.state), G = me(w.state), K = y === "aqi" && G ? qr(R) : y === "pm25" && G ? To[_s(R)] : Ko(c, w), Q = G ? Qt(Math.round(R), c.locale) : String(w.state), $ = y === "aqi" ? "AQI" : w.attributes.unit_of_measurement || "", at = G && y === "aqi" ? uo(R) : G && y === "pm25" ? _s(R) : null;
    return pa(at ? {
      icon: ce.airFilter,
      name: yt.airQuality,
      sub: K,
      cls: "wbAqSmile",
      zone: '<div class="wbAqFill" style="background:' + Jp[at] + '">' + Po(at) + '<div class="wbAqBig"><span class="wbAqNum">' + _t(Q) + "</span>" + ($ ? '<span class="wbAqUnit">' + _t($) + "</span>" : "") + "</div></div>" + Cs(za(Q, $)),
      callouts: [Wr(y, R, G), ...m.slice(1, 3).map((st) => [xn(c, st), Ko(c, st)])]
    } : {
      icon: ce.airFilter,
      name: yt.airQuality,
      sub: K,
      cls: "wbBase",
      zone: za(Q, $),
      callouts: [Wr(y, R, G), ...m.slice(1, 3).map((st) => [xn(c, st), Ko(c, st)])]
    });
  }
  const ho = [
    ["wbSeed", '<svg viewBox="0 0 22 30" aria-hidden="true"><path d="M11 28V11" fill="none" stroke="currentColor" stroke-width="1"></path><path d="M11 11L3 6M11 11L5 2.5M11 11L8.5 1M11 11L13.5 1M11 11L17 2.5M11 11L19 6" fill="none" stroke="currentColor" stroke-width=".8" stroke-linecap="round"></path><circle cx="11" cy="28.5" r="1.4" fill="currentColor"></circle></svg>'],
    ["wbGrain", '<svg viewBox="0 0 12 12" aria-hidden="true"><circle cx="6" cy="6" r="3.3" fill="currentColor"></circle><path d="M6 1.2v1.4M6 9.4v1.4M1.2 6h1.4M9.4 6h1.4M2.6 2.6l1 1M8.4 8.4l1 1M2.6 9.4l1-1M8.4 3.6l1-1" stroke="currentColor" stroke-width=".9" stroke-linecap="round"></path></svg>'],
    ["wbStem", '<svg viewBox="0 0 10 30" aria-hidden="true"><path d="M5 29Q3.6 18 5 8" fill="none" stroke="currentColor" stroke-width="1"></path><ellipse cx="5" cy="6" rx="2.3" ry="4.6" fill="currentColor"></ellipse></svg>']
  ], Ys = (c) => {
    const m = [1, 3, 5, 7, 10, 13][Math.max(0, Math.min(5, Number.isFinite(c) ? Math.round(c) : 0))];
    return '<div class="wbPollenAir" aria-hidden="true">' + Array.from({ length: m }, (w, y) => {
      const [R, G] = ho[y % 3], K = 10 + y * 7 % 9, Q = 2.6 + y * 5 % 4 * 0.4;
      return '<span class="wbFloat ' + R + '" style="top:' + (4 + y * 37 % 52) + "%;--x:" + (y * 29 % 90 + 4) + "%;--s:" + (0.8 + y * 13 % 5 / 10).toFixed(1) + ";animation-duration:" + K + "s;animation-delay:-" + (y * 2.3 % K).toFixed(1) + 's"><span class="wbPush"><span class="wbBob" style="animation-duration:' + Q.toFixed(1) + "s;animation-delay:-" + (y * 0.7 % Q).toFixed(1) + 's">' + G + "</span></span></span>";
    }).join("") + "</div>";
  };
  function Ka(c) {
    const m = Eo(c).sort((R, G) => Za(G) - Za(R));
    if (!m.length) return pa({ icon: ce.flower, name: yt.pollen, sub: yt.noPollen, visual: za("–", ""), cls: "wbBase" });
    const w = m[0], y = (R) => me(R.state) ? Ko(c, R) : ci(R.state);
    return pa({
      icon: ce.flower,
      name: yt.pollen,
      sub: xn(c, w) + " · " + y(w),
      cls: "wbBase wbPollen",
      zone: Ys(Za(w)) + za(y(w), ""),
      callouts: m.slice(0, 3).map((R) => [xn(c, R), y(R)])
    });
  }
  function Bn(c) {
    var Q;
    const m = Date.now(), w = gt("hourly").filter(($) => {
      const at = new Date($.datetime).getTime();
      return at > m - le && at < m + 12 * le;
    }), y = w.find(($) => ($.precipitation_probability ?? 0) >= 50 || ($.precipitation ?? 0) >= 0.2), R = y ? ia(yt.rainFrom, { time: oa(new Date(Math.max(m, new Date(y.datetime).getTime())), c) }) : w.length ? yt.noRain12 : void 0, G = (A == null ? void 0 : A()) || "rainviewer";
    let K;
    if (G.startsWith("camera:")) {
      const $ = c.states[G.slice(7)], at = $ && $.state !== "unavailable" && ((Q = $.attributes) == null ? void 0 : Q.entity_picture);
      K = at ? '<div class="wbRadar wbRadarCam" aria-hidden="true"><img class="wbRadarImg" src="' + _t(at) + '" data-src="' + _t(at) + '" alt=""></div>' : '<div class="wbRadar" aria-hidden="true"><span class="wbRadarNote">' + _t(yt.cameraOff) + "</span></div>";
    } else {
      const $ = Fi(c);
      K = $ ? '<div class="wbRadar wbRadarMap" aria-hidden="true" data-lat="' + $.lat + '" data-lon="' + $.lon + '"><i class="wbRadarHome"></i></div>' : '<div class="wbRadar" aria-hidden="true"><i class="wbRadarRing"></i><i class="wbRadarHome"></i><span class="wbRadarNote">' + _t(yt.noLocation) + "</span></div>";
    }
    return pa({ icon: ce.radar, name: yt.rainRadar, sub: R, cls: "wbBase wbRadarTile", visual: K });
  }
  const Zi = {
    current: Vi,
    hourly: Ee,
    sun: po,
    moon: Ir,
    wind: $t,
    uv_index: we,
    compared_to_average: Gt,
    humidity: qe,
    pressure: Ya,
    precipitation: zs,
    visibility: Yi,
    air_quality: Gs,
    aq_tile: sn,
    pollen_tile: Ka,
    radar_tile: Bn
  }, Ie = [["day", "Last 24 hours", 1], ["week", "Last 7 days", 7], ["month", "Last 30 days", 30]], Ro = (c, m) => {
    var w;
    return m.toLocaleDateString((w = c.locale) == null ? void 0 : w.language, { day: "numeric", month: "short" });
  }, Ki = (c) => {
    const m = new Date(c);
    return m.setMinutes(m.getMinutes() - m.getTimezoneOffset()), m.toISOString().slice(0, 10);
  }, pi = () => {
    const c = dt.range, m = Date.now();
    if (c.preset !== "custom") {
      const R = Ie.find(([G]) => G === c.preset)[2];
      return [m - R * Ma, m];
    }
    const w = Sn(/* @__PURE__ */ new Date(c.from + "T00:00")).getTime(), y = Math.min(m, Sn(/* @__PURE__ */ new Date(c.to + "T00:00")).getTime() + Ma);
    return [Math.min(w, y - le), y];
  }, Zs = (c) => {
    const m = dt.range;
    if (m.preset !== "custom") return Ie.find(([R]) => R === m.preset)[1];
    const [w, y] = pi();
    return m.from === m.to ? Ro(c, new Date(w)) : Ro(c, new Date(w)) + " – " + Ro(c, new Date(y - 1));
  }, Xi = () => dt.range.preset === "custom" ? dt.range.from + "_" + dt.range.to : dt.range.preset, Ji = (c, m) => m - c <= 2 * Ma, fo = (c, m, w, y) => Ji(w, y) ? oa(m, c) : Ro(c, m), ui = (c, m = 60) => {
    const w = Math.max(1, Math.ceil(c.length / m));
    return c.filter((y, R) => R % w === 0 || R === c.length - 1);
  }, Qi = (c, m, w, y, R = !1) => c.callWS({
    type: "history/history_during_period",
    start_time: new Date(w).toISOString(),
    end_time: new Date(y).toISOString(),
    entity_ids: [m],
    minimal_response: R,
    no_attributes: R,
    significant_changes_only: !1
  }), ln = (c) => async (m, w, y, R) => {
    const G = Fe(m, w, c);
    if (!G) return [];
    const K = G.stateObj.entity_id, Q = await Qi(m, K, y, R);
    return ui(((Q == null ? void 0 : Q[K]) ?? []).map(($) => {
      var wt;
      const at = ((wt = $.a) == null ? void 0 : wt[c]) ?? (me($.s) ? Number($.s) : void 0), st = ($.lu ?? $.lc) * 1e3;
      return typeof at == "number" && st >= y && st <= R ? { t: new Date(st), value: at } : null;
    }).filter(Boolean)).map(($) => ({ label: fo(m, $.t, y, R), value: $.value }));
  }, Vr = (c, m) => async (w, y, R, G) => {
    const K = c(w);
    if (!K) return [];
    const Q = K.entity_id, $ = await Qi(w, Q, R, G, !0);
    return ui((($ == null ? void 0 : $[Q]) ?? []).map((at) => {
      const st = m(at.s), wt = at.lu * 1e3;
      return st == null || !Number.isFinite(st) || wt < R || wt > G ? null : { t: new Date(wt), value: st };
    }).filter(Boolean)).map((at) => ({ label: fo(w, at.t, R, G), value: at.value }));
  }, jr = (c, m) => async (w, y, R, G) => {
    const K = Fi(w);
    if (!K) return [];
    const Q = [];
    if (Ji(R, G)) for (let $ = R; $ <= G; $ += le / 2) Q.push({ label: oa(new Date($), w), value: c(new Date($), K) });
    else for (let $ = G; $ >= R; $ -= Ma) {
      const at = new Date($), st = m(at, K, w);
      st != null && Q.unshift({ label: Ro(w, at), value: st });
    }
    return ui(Q);
  }, Ho = (c) => Eo(c).sort((m, w) => Za(w) - Za(m))[0], Oo = (c, m, w) => {
    const y = Fe(c, m, w);
    return y ? Mn(c, y.stateObj, w) : "";
  }, hi = {
    current: { name: () => yt.modes.temperature, icon: () => ce.sunny, load: ln("temperature"), fmt: (c, m, w) => ke(c, w), now: (c, m) => {
      var w;
      return ke(c, (w = Fe(c, m, "temperature")) == null ? void 0 : w.value);
    } },
    sun: {
      name: () => yt.sun,
      icon: () => ce.sunny,
      load: jr((c, m) => Math.round(Ws(c, m.lat, m.lon) / ha), (c, m, w) => {
        const y = Hi(w, c);
        return y.rise && y.set ? Math.round((y.set - y.rise) / le * 10) / 10 : null;
      }),
      fmt: (c, m, w, y) => y ? Qt(w, c.locale) + "°" : Qt(w, c.locale) + " h",
      sub: (c) => c ? "How high the sun was" : "Hours of daylight a day"
    },
    moon: {
      name: () => yt.moon,
      icon: () => ce.night,
      load: jr((c) => Math.round(yc(c).fraction * 100), (c) => Math.round(yc(c).fraction * 100)),
      fmt: (c, m, w) => Qt(w, c.locale) + "%",
      sub: () => "How much of it was lit"
    },
    uv_index: { name: () => yt.metrics.uv_index, icon: () => ce.sunnyAlert, load: ln("uv_index"), fmt: (c, m, w) => Qt(Math.round(w * 10) / 10, c.locale), now: (c, m) => {
      const w = Fe(c, m, "uv_index");
      return w ? Qt(Number(w.value), c.locale) : "";
    } },
    humidity: { name: () => yt.metrics.humidity, icon: () => ce.waterPercent, load: ln("humidity"), fmt: (c, m, w) => Qt(Math.round(w), c.locale) + "%", now: (c, m) => {
      const w = Fe(c, m, "humidity");
      return w ? Qt(Math.round(Number(w.value)), c.locale) + "%" : "";
    } },
    pressure: { name: () => yt.metrics.pressure, icon: () => ce.gauge, load: ln("pressure"), fmt: (c, m, w) => Qt(Math.round(w), c.locale) + " " + Oo(c, m, "pressure"), now: (c, m) => {
      const w = Fe(c, m, "pressure");
      return w ? Qt(Math.round(Number(w.value)), c.locale) + " " + Oo(c, m, "pressure") : "";
    } },
    wind: { name: () => yt.wind, icon: () => ce.windy, load: ln("wind_speed"), fmt: (c, m, w) => Qt(Math.round(w), c.locale) + " " + Oo(c, m, "wind_speed"), now: (c, m) => {
      const w = Fe(c, m, "wind_speed");
      return w ? Qt(Math.round(Number(w.value)), c.locale) + " " + Oo(c, m, "wind_speed") : "";
    } },
    visibility: { name: () => yt.metrics.visibility, icon: () => ce.eyeOutline, load: ln("visibility"), fmt: (c, m, w) => Qt(Math.round(w * 10) / 10, c.locale) + " " + Oo(c, m, "visibility"), now: (c, m) => {
      const w = Fe(c, m, "visibility");
      return w ? Qt(Number(w.value), c.locale) + " " + Oo(c, m, "visibility") : "";
    } },
    aq_tile: {
      name: (c) => Do(c)[0] ? xn(c, Do(c)[0]) : yt.airQuality,
      icon: () => ce.airFilter,
      load: Vr((c) => Do(c)[0], (c) => me(c) ? Number(c) : null),
      fmt: (c, m, w) => {
        var G, K;
        const y = Do(c)[0], R = (G = y == null ? void 0 : y.attributes) == null ? void 0 : G.device_class;
        return Qt(Math.round(w * 10) / 10, c.locale) + (R === "aqi" ? " AQI" : (K = y == null ? void 0 : y.attributes) != null && K.unit_of_measurement ? " " + y.attributes.unit_of_measurement : "");
      },
      now: (c) => {
        const m = Do(c)[0];
        return m ? Ko(c, m) : "";
      }
    },
    pollen_tile: {
      name: (c) => Ho(c) ? xn(c, Ho(c)) : yt.pollen,
      icon: () => ce.flower,
      load: Vr(Ho, (c) => {
        const m = Za({ state: c });
        return m < 0 ? null : m;
      }),
      fmt: (c, m, w) => ci(li[Math.round(w)] || ""),
      now: (c) => {
        const m = Ho(c);
        return m ? ci(m.state) : "";
      }
    }
  }, No = {};
  let ve = null;
  async function Ra(c) {
    const m = n == null ? void 0 : n();
    if (!m || !hi[c]) return;
    const w = c + "|" + Xi(), [y, R] = pi();
    if (No[w] && Date.now() - No[w].at < 5 * Ye) return;
    No[w] = { at: Date.now(), points: null };
    try {
      No[w].points = await hi[c].load(m, Ea(m), y, R);
    } catch {
      No[w].points = [];
    }
    We(!0), ve === c && dt.graph === c && (ve = null, Gp(I.querySelector(".wbGraphCard")));
    const G = dt.graph === c && I.querySelector(".wbGraph .wbChart");
    G && hh(G, G.querySelector(".wbLine"), G.querySelectorAll(".wbArea"));
  }
  function Rt(c, m) {
    const w = dt.range, y = Ki(Date.now()), [R, G] = pi(), K = w.pickFrom || Ki(R), Q = w.pickTo || Ki(G - 1);
    return '<div class="wbRangePick" role="dialog" aria-label="Choose date range"><div class="wbRangePresets">' + Ie.map(([$, at]) => '<button class="wbRangePreset" aria-pressed="' + (w.preset === $) + '" data-wb="graph-preset" data-range="' + $ + '" data-wb-focus="graph-preset-' + $ + '">' + _t(at) + "</button>").join("") + '</div><div class="wbRangeDates"><label><span>From</span><input type="date" data-range-from value="' + K + '" max="' + y + '"></label><label><span>To</span><input type="date" data-range-to value="' + Q + '" max="' + y + '"></label></div><button class="wbRangeApply" data-wb="graph-apply" data-wb-focus="graph-apply">Show these dates</button></div>';
  }
  function fi(c, m, w) {
    var wt;
    const y = hi[w], [R, G] = pi(), K = Ji(R, G), Q = (wt = No[w + "|" + Xi()]) == null ? void 0 : wt.points, $ = Math.max(120, Math.min(520, innerWidth - (innerWidth <= 620 ? 0 : 32)) - 2 * 18 - 32), st = Q ? Q.length > 1 ? du(Q, (Nt) => y.fmt(c, m, Nt, K), 220, $) : '<span class="wbGraphNote"><span>No history for these dates</span></span>' : '<span class="wbGraphNote"><span>Loading…</span></span>';
    return '<div class="wbPopupBox"><div class="wbCard wbSquare wbGraphCard" role="dialog" aria-modal="true" aria-label="' + _t(y.name(c)) + '"><div class="wbHead"><div class="wbChip wbPlain">' + bh(y.icon(c)) + '</div><div class="wbText"><span class="wbName">' + _t(y.name(c)) + '</span><span class="wbSub">' + _t(y.sub ? y.sub(K) : y.now ? y.now(c, m) : "") + '</span></div><button class="wbBack" title="Close" data-wb="graph-close" data-wb-focus="graph-close">' + Qo(ce.close) + '</button></div><button class="wbRangeBtn" aria-haspopup="dialog" aria-expanded="' + !!dt.picking + '" title="Choose date range" data-wb="graph-pick" data-wb-focus="graph-pick">' + Qo(ce.calendar) + "<span>" + _t(Zs(c)) + "</span>" + Qo(ce.chevronDown) + '</button><div class="wbGraph">' + st + "</div></div>" + (dt.picking ? Rt() : "") + "</div>";
  }
  function We(c) {
    var Nt, Pt, Ct, Vt, Et;
    const m = n == null ? void 0 : n();
    if (!m || et) return;
    const w = Ea(m);
    Mt(m, w), M.lastFetch || nn();
    const y = Ft(m), R = lu(m), G = xc(m), K = [
      ...w.map((ft) => m.states[ft]),
      m.states["sun.sun"],
      R && m.states[R],
      G && m.states[G],
      ...y.air.map((ft) => m.states[ft]),
      ...y.pollen.map((ft) => m.states[ft]),
      ...Y.some((ft) => k.includes(ft)) ? [...Do(m), ...Eo(m)] : [],
      m.locale,
      m.config,
      m.entities,
      Math.floor(Date.now() / Ye)
    ];
    if (!c && nt && K.length === nt.length && K.every((ft, qt) => ft === nt[qt])) return;
    nt = K;
    const Q = _.getRootNode(), $ = Q.activeElement || document.activeElement;
    for (const ft of Y) {
      const qt = N[ft];
      let Wt = "";
      try {
        Wt = Zi[ft](m, w) || "";
      } catch {
        Wt = "";
      }
      if (Wt === qt.html) continue;
      const be = $ && qt.el.contains($) ? (Nt = $.dataset) == null ? void 0 : Nt.wbFocus : void 0, Dt = qt.el.querySelector(".wbStripScroll"), se = Dt ? Dt.scrollLeft : null;
      qt.html = Wt, qt.el.hidden = !Wt, qt.el.innerHTML = Wt;
      const fe = qt.el.querySelector(".wbStripScroll");
      fe && se != null ? fe.scrollTo({ left: se }) : fe != null && fe.dataset.start && fe.scrollTo({ left: Number(fe.dataset.start) * fe.clientWidth / Number(fe.dataset.span) }), be && !V && ((Pt = qt.el.querySelector('[data-wb-focus="' + be + '"]')) == null || Pt.focus());
    }
    let at = "";
    if (dt.graph)
      try {
        at = fi(m, w, dt.graph) || "";
      } catch {
        at = "";
      }
    if (at !== rt) {
      const ft = $ && I.contains($) ? (Ct = $.dataset) == null ? void 0 : Ct.wbFocus : void 0;
      rt = at, I.innerHTML = at, I.hidden = !at, at && !I.isConnected && (_.closest("#app") || _).appendChild(I), ft && !V && ((Vt = I.querySelector('[data-wb-focus="' + ft + '"]')) == null || Vt.focus({ preventScroll: !0 }));
    }
    Ui(), _.querySelectorAll(".wbRadarMap").forEach((ft) => {
      ft._tiles || na(ft);
    }), V && ((Et = _.querySelector('[data-wb-focus="' + V + '"]') || I.querySelector('[data-wb-focus="' + V + '"]')) == null || Et.focus({ preventScroll: !0 }), V = null);
    let st = !1, wt = !1;
    for (const ft of Y) {
      const qt = N[ft], Wt = !qt.el.hidden, be = X[ft] === "wide" || z.includes(ft), Dt = Y.indexOf(ft) >= Y.indexOf("moon"), se = Wt && (Dt && be && !st || !be && !wt);
      se && be && (st = !0), se && !be && (wt = !0), qt.el.toggleAttribute("data-break", se);
    }
    Rn(performance.now());
  }
  function cn() {
    q || et || (q = !0, queueMicrotask(() => {
      q = !1, We(!0);
    }));
  }
  function dn() {
    const c = getComputedStyle(_), m = (K) => c.getPropertyValue(K).trim(), w = {};
    [["skyClearDay", "--wx-clear"], ["skyClearNight", "--wx-night"], ["skyCloudyDay", "--wx-cloudy"], ["cloudDay", "--wx-cloud-bright"], ["cloudNight", "--wx-cloudy"], ["rain", "--primary"]].forEach(([K, Q]) => {
      m(Q) && (w[K] = m(Q));
    });
    const y = m("--color-text-primary") || "#f1f1f1", R = m("--color-bg-card") || "#222222", G = !!_.closest(".light");
    return { colors: { ...Ua, ...w }, ink: G ? y : R, paper: G ? R : y };
  }
  const tr = (c, m) => {
    var w;
    c.width !== m.w && (c.width = m.w), c.height !== m.h && (c.height = m.h), (w = c.getContext("2d")) == null || w.putImageData(new ImageData(m.data, m.w, m.h), 0, 0);
  }, Pn = () => h && !B1();
  function zr(c, m) {
    _.querySelectorAll("canvas[data-wb-strip]").forEach((w) => mi(w, lt[w.dataset.wbStrip], c, m));
  }
  function mi(c, m, w, y) {
    if (!m || !c.getClientRects().length) return;
    const R = c.clientWidth, G = c.clientHeight;
    if (!R || !G) return;
    const K = { width: R, height: G, columns: m.columns || $p, colors: y.colors, clock: w, ambient: Pn(), seed: m.seed, soft: 1.5 };
    if (l === "smooth") {
      const Q = Math.min(2, window.devicePixelRatio || 1), $ = Math.round(R * Q), at = Math.round(G * Q);
      c.width !== $ && (c.width = $), c.height !== at && (c.height = at);
      const st = c.getContext("2d");
      if (!st) return;
      st.setTransform(Q, 0, 0, Q, 0, 0), D0(st, m.segs, K);
    } else tr(c, T0(m.segs, { ...K, px: 2, oneBit: l === "onebit", ink: y.ink, paper: y.paper }));
  }
  function Rn(c) {
    if (et) return;
    const m = dn();
    if (l !== "smooth") {
      const w = Pn();
      _.querySelectorAll("canvas[data-wb-wx]").forEach((y) => {
        y.getClientRects().length && tr(y, h0(s0(y.dataset.wbWx, m.colors), { size: Number(y.dataset.size) || 40, px: 2, oneBit: l === "onebit", colors: m.colors, ink: m.ink, paper: m.paper, clock: c, idle: w }));
      });
    }
    _.querySelectorAll("canvas[data-wb-sea]").forEach((w) => {
      const y = w.clientWidth, R = w.clientHeight, G = Number(w.dataset.wbSea), K = y + "x" + R + ":" + G + ":" + m.colors.skyClearDay;
      !y || !R || !(G > 0) || w.dataset.painted === K || (w.dataset.painted = K, tr(w, z0(y, R, G, m.colors)));
    }), zr(c, m);
  }
  function mo(c) {
    if (pt = 0, !(et || !Pn())) {
      if (!document.hidden)
        if (l === "smooth") zr(c, dn());
        else {
          const m = Math.floor(c / 100);
          m !== tt && (tt = m, Rn(c));
        }
      pt = requestAnimationFrame(mo);
    }
  }
  function gi() {
    _.classList.toggle("wbMotion", Pn()), !pt && !et && Pn() && (pt = requestAnimationFrame(mo));
  }
  function Hn(c) {
    var w, y, R, G, K, Q, $;
    if (c.target === I) {
      dt.graph = void 0, dt.picking = !1, We(!0);
      return;
    }
    const m = (y = (w = c.target).closest) == null ? void 0 : y.call(w, "[data-wb]");
    if (!m || !(_.contains(m) || I.contains(m))) {
      const at = (G = (R = c.target).closest) == null ? void 0 : G.call(R, ".wbItem"), st = at == null ? void 0 : at.dataset.card;
      if (!at || !_.contains(at) || !hi[st] || dt.graph === st || _.closest(".tfEditing") || st === "current" && g) return;
      dt.graph = st, dt.picking = !1, V = "graph-close", We(!0), (K = No[st + "|" + Xi()]) != null && K.points ? Gp(I.querySelector(".wbGraphCard")) : ve = st, Ra(st);
      return;
    }
    switch (m.dataset.wb) {
      case "day": {
        dt.openDay = Number(m.dataset.index), dt.opener = m.dataset.wbFocus, V = "back-day";
        const at = Wi()[dt.openDay], st = !M.todayHistory || M.todayHistory.day !== (/* @__PURE__ */ new Date()).toDateString() || Date.now() - M.todayHistory.fetched > s1;
        at && Ri(new Date(at.datetime), /* @__PURE__ */ new Date()) && st && Da();
        break;
      }
      case "close-day":
        dt.openDay = void 0, V = dt.opener, dt.opener = void 0;
        break;
      case "open-page":
        g == null || g();
        return;
      case "day-mode":
        dt.dayMode = m.dataset.mode;
        break;
      case "hourly-mode":
        dt.hourlyMode = m.dataset.mode;
        break;
      case "hourly-view":
        dt.hourlyView = m.dataset.view;
        try {
          localStorage.setItem(ut, dt.hourlyView);
        } catch {
        }
        break;
      case "hours-day": {
        const at = _.querySelector(".wbStripScroll");
        at && at.scrollTo({ left: Number(m.dataset.hours) * at.clientWidth / Number(at.dataset.span), behavior: "smooth" });
        return;
      }
      case "aq-open":
        dt.aq = m.dataset.entity, Co(dt.aq);
        break;
      case "aq-close":
        dt.aq = void 0;
        break;
      case "graph-close":
        dt.graph = void 0, dt.picking = !1;
        break;
      case "graph-pick":
        dt.picking = !dt.picking, V = dt.picking ? "graph-preset-" + (dt.range.preset === "custom" ? "day" : dt.range.preset) : "graph-pick";
        break;
      case "graph-preset":
        dt.range = { preset: m.dataset.range }, dt.picking = !1, V = "graph-pick", We(!0), Ra(dt.graph);
        return;
      case "graph-apply": {
        let at = dt.range.pickFrom || ((Q = _.querySelector("[data-range-from]")) == null ? void 0 : Q.value), st = dt.range.pickTo || (($ = _.querySelector("[data-range-to]")) == null ? void 0 : $.value);
        if (!at || !st) return;
        at > st && ([at, st] = [st, at]), dt.range = { preset: "custom", from: at, to: st }, dt.picking = !1, V = "graph-pick", We(!0), Ra(dt.graph);
        return;
      }
      default:
        return;
    }
    We(!0);
  }
  function ga(c) {
    var m, w, y, R, G, K;
    c.key === "Escape" && dt.openDay !== void 0 && ((w = (m = c.target).closest) != null && w.call(m, '[data-wb-open="day"]')) ? (dt.openDay = void 0, V = dt.opener, dt.opener = void 0, We(!0)) : c.key === "Escape" && dt.picking && ((R = (y = c.target).closest) != null && R.call(y, ".wbGraphCard")) ? (dt.picking = !1, V = "graph-pick", We(!0)) : c.key === "Escape" && dt.graph && ((K = (G = c.target).closest) != null && K.call(G, ".wbGraphCard")) && (dt.graph = void 0, We(!0));
  }
  let Ke = null;
  function er(c) {
    var w, y;
    const m = (y = (w = c.target).closest) == null ? void 0 : y.call(w, ".wbStripScroll");
    !m || c.button !== 0 || (Ke = { startX: c.pageX, left: m.scrollLeft, moved: !1 }, m.classList.add("wbHeld"), window.addEventListener("mousemove", ar), window.addEventListener("mouseup", or, { once: !0 }));
  }
  function ar(c) {
    const m = _.querySelector(".wbStripScroll");
    if (!Ke || !m) return;
    const w = c.pageX - Ke.startX;
    !Ke.moved && Math.abs(w) > 1 && (Ke.moved = !0, m.classList.add("wbDragging")), m.scrollLeft = Ke.left - w;
  }
  function or() {
    Ke = null, window.removeEventListener("mousemove", ar);
    const c = _.querySelector(".wbStripScroll");
    if (!c) return;
    c.classList.remove("wbDragging", "wbHeld");
    const m = [...c.querySelectorAll(".wbSnap")];
    if (m.length) {
      const w = m.reduce((y, R) => Math.abs(R.offsetLeft - c.scrollLeft) < Math.abs(y.offsetLeft - c.scrollLeft) ? R : y);
      c.scrollTo({ left: w.offsetLeft, behavior: "smooth" });
    }
  }
  const bi = (c) => {
    var w, y;
    const m = c.target;
    (w = m.matches) != null && w.call(m, "[data-range-from]") ? dt.range.pickFrom = m.value : (y = m.matches) != null && y.call(m, "[data-range-to]") && (dt.range.pickTo = m.value);
  };
  _.addEventListener("change", bi), _.addEventListener("click", Hn), _.addEventListener("keydown", ga), I.addEventListener("change", bi), I.addEventListener("click", Hn), I.addEventListener("keydown", ga), _.addEventListener("mousedown", er);
  const Gr = 64, Ks = 30;
  let _a = null, Xa = 0;
  const pn = () => {
    Xa = 0, _.querySelectorAll(".wbPollen .wbPush").forEach((c) => {
      let m = 0, w = 0;
      if (_a) {
        const y = c.parentElement.getBoundingClientRect(), R = y.left + y.width / 2 - _a.x, G = y.top + y.height / 2 - _a.y, K = Math.hypot(R, G) || 1;
        if (K < Gr) {
          const Q = (1 - K / Gr) * Ks;
          m = R / K * Q, w = G / K * Q;
        }
      }
      c.style.transform = m || w ? "translate(" + m.toFixed(1) + "px," + w.toFixed(1) + "px)" : "";
    }), _a && (Xa = requestAnimationFrame(pn));
  }, Ja = (c) => {
    var w, y;
    if (!((y = (w = c.target).closest) == null ? void 0 : y.call(w, ".wbPollen")) || Xe != null && Xe.matches) {
      _a && (_a = null, Xa || (Xa = requestAnimationFrame(pn)));
      return;
    }
    _a = { x: c.clientX, y: c.clientY }, Xa || (Xa = requestAnimationFrame(pn));
  }, $r = () => {
    _a = null, Xa || (Xa = requestAnimationFrame(pn));
  };
  _.addEventListener("pointermove", Ja), _.addEventListener("pointerleave", $r);
  const Qa = typeof ResizeObserver == "function" ? new ResizeObserver(() => Rn(performance.now())) : null;
  Qa == null || Qa.observe(_);
  const un = typeof ResizeObserver == "function" ? new ResizeObserver((c) => c.forEach((m) => {
    const w = m.target;
    w._tiles && (w.clientWidth !== w._w || w.clientHeight !== w._h) && na(w);
  })) : null;
  function na(c) {
    var K;
    const m = c.clientWidth, w = c.clientHeight;
    if (!m || !w || et) return;
    const y = k1(Number(c.dataset.lat), Number(c.dataset.lon), m, w), R = !!((K = _.closest("#app")) != null && K.classList.contains("light")), G = (Q) => ' style="left:' + Q.left + "px;top:" + Q.top + 'px"';
    c._tiles = y, c._w = m, c._h = w, c._frames = null, c._built = Date.now(), c.innerHTML = '<div class="wbRadarLayer wbRadarBase">' + y.map((Q) => '<img src="https://' + "abcd"[(Q.x + Q.y) % 4] + ".basemaps.cartocdn.com/" + (R ? "light_all" : "dark_all") + "/" + qc + "/" + Q.x + "/" + Q.y + '.png"' + G(Q) + ' alt="">').join("") + '</div><div class="wbRadarFrames"></div><i class="wbRadarHome"></i><span class="wbRadarTime"></span><span class="wbRadarCredit">© OpenStreetMap · CARTO · RainViewer</span>', un == null || un.observe(c), x1().then((Q) => {
      !c.isConnected || et || c._tiles !== y || (c.querySelector(".wbRadarFrames").innerHTML = Q.frames.map(($, at) => '<div class="wbRadarLayer wbRadarRain" data-i="' + at + '" hidden>' + y.map((st) => '<img src="' + Q.host + $.path + "/" + Xo + "/" + qc + "/" + st.x + "/" + st.y + '/2/1_1.png"' + G(st) + ' alt="">').join("") + "</div>").join(""), c._frames = Q.frames, c._hold = 0, On(c, Q.frames.findLastIndex(($) => $.past)));
    }).catch(() => {
      c.isConnected && (c.querySelector(".wbRadarTime").textContent = yt.radarOff);
    });
  }
  function On(c, m) {
    const w = c._frames;
    if (!(w != null && w.length)) return;
    c._i = m, c.querySelectorAll(".wbRadarRain").forEach((R) => {
      R.hidden = Number(R.dataset.i) !== m;
    });
    const y = w[m];
    c.querySelector(".wbRadarTime").textContent = oa(new Date(y.time * 1e3), n == null ? void 0 : n()) + (y.past ? "" : " · " + yt.forecastTag);
  }
  function nr() {
    _.querySelectorAll(".wbRadarMap").forEach((c) => {
      if (!c._frames) return;
      if (Date.now() - c._built > mh) {
        na(c);
        return;
      }
      if (Xe != null && Xe.matches) return;
      if (c._hold > 0) {
        c._hold -= Kp;
        return;
      }
      const m = c._frames.length - 1, w = c._frames.findLastIndex((R) => R.past), y = c._i >= m ? 0 : c._i + 1;
      On(c, y), (y === w || y === m) && (c._hold = y1);
    });
  }
  const wi = () => _.querySelectorAll(".wbRadarImg").forEach((c) => {
    const m = c.dataset.src;
    c.src = m + (m.includes("?") ? "&" : "?") + "hc=" + Date.now();
  }), hn = typeof MutationObserver == "function" ? new MutationObserver(() => _.querySelectorAll(".wbRadarMap").forEach((c) => {
    c._tiles && na(c);
  })) : null, ir = _.closest("#app");
  ir && (hn == null || hn.observe(ir, { attributes: !0, attributeFilter: ["class"] }));
  const Xe = (Yr = window.matchMedia) == null ? void 0 : Yr.call(window, "(prefers-reduced-motion: reduce)"), Ur = () => {
    gi(), Rn(performance.now());
  };
  (Nn = Xe == null ? void 0 : Xe.addEventListener) == null || Nn.call(Xe, "change", Ur);
  const rr = [
    setInterval(() => {
      It = /* @__PURE__ */ new Date(), We(!0);
    }, g1),
    setInterval(() => {
      Z = /* @__PURE__ */ new Date(), We(!0);
    }, b1),
    setInterval(nn, h1),
    setInterval(nr, Kp),
    setInterval(wi, Ye)
  ];
  return We(!0), gi(), {
    update() {
      We(!1);
    },
    // a choice in Settings changed (Next hours' window)
    refresh() {
      We(!0);
    },
    setStyle(c) {
      !c || c === l || (l = c, _.dataset.style = l, I.dataset.style = l, We(!0), gi());
    },
    destroy() {
      var c;
      cancelAnimationFrame(Xa), _.removeEventListener("pointermove", Ja), _.removeEventListener("pointerleave", $r), et = !0, rr.forEach(clearInterval), pt && cancelAnimationFrame(pt), pt = 0, Qa == null || Qa.disconnect(), un == null || un.disconnect(), hn == null || hn.disconnect(), (c = Xe == null ? void 0 : Xe.removeEventListener) == null || c.call(Xe, "change", Ur), or(), _.removeEventListener("click", Hn), _.removeEventListener("change", bi), _.removeEventListener("keydown", ga), _.removeEventListener("mousedown", er), I.removeEventListener("click", Hn), I.removeEventListener("change", bi), I.removeEventListener("keydown", ga), ["daily", "hourly"].forEach(O), _.remove(), I.remove();
    }
  };
}
const Br = "#E1E1E1", hu = "#F7F4F0", kc = "#03a9f4", oe = 14, ie = 172;
let lg = 0;
const _e = (o) => Math.round(o * 100) / 100, So = (o, n, r) => Math.max(n, Math.min(r, o)), an = (o, n, r, l, h, b) => '<rect x="' + _e(o) + '" y="' + _e(n) + '" width="' + _e(r) + '" height="' + _e(l) + '" fill="' + h + '"' + (b != null ? ' opacity="' + b + '"' : "") + "/>", Mc = (o) => o.map((n, r) => (r ? "L" : "M") + _e(n[0]) + " " + _e(n[1])).join("");
function Sc(o) {
  const n = (o == null ? void 0 : o.attributes) || {};
  return n.device_class === "curtain" ? "curtain" : n.device_class === "blind" || n.current_tilt_position != null ? "venetian" : "blind";
}
const kn = [
  [2, ["#070B16", "#0E2447", "#1B3A6B", "#0A1733", 0.9]],
  [6.5, ["#0B0F1C", "#2E7FD6", "#F2743B", "#F1B6C8", 0.95]],
  [9.5, ["#8FC4EC", "#4DA3E8", "#F4FAFF", "#2F7FCF", 0.7]],
  [13, ["#9ED3F6", "#3F97E6", "#FFFFFF", "#2B86D9", 0.65]],
  [17, ["#9FC2E4", "#4A8ED4", "#FFD9B8", "#5E8FD6", 0.75]],
  [19, ["#4B5E86", "#3B86E0", "#FF6A3D", "#B07CE8", 0.95]],
  [21.5, ["#1A2140", "#1F3F7A", "#B4506E", "#3E59A6", 0.8]],
  [26, ["#070B16", "#0E2447", "#1B3A6B", "#0A1733", 0.9]]
];
function cg(o) {
  const n = o < 2 ? o + 24 : o;
  let r = kn[0], l = kn[kn.length - 1];
  for (let v = 0; v < kn.length - 1; v++) if (n >= kn[v][0] && n <= kn[v + 1][0]) {
    r = kn[v], l = kn[v + 1];
    break;
  }
  const h = (n - r[0]) / (l[0] - r[0]), b = h * h * (3 - 2 * h), g = (v, A) => {
    const T = parseInt(v.slice(1), 16), _ = parseInt(A.slice(1), 16);
    return "#" + [16, 8, 0].map((L) => Math.round((T >> L & 255) + ((_ >> L & 255) - (T >> L & 255)) * b).toString(16).padStart(2, "0")).join("");
  };
  return { top: g(r[1][0], l[1][0]), bot: g(r[1][1], l[1][1]), warm: g(r[1][2], l[1][2]), cool: g(r[1][3], l[1][3]), op: r[1][4] + (l[1][4] - r[1][4]) * b, t: n };
}
function dg(o) {
  const n = parseInt(o.slice(1), 16), r = (n >> 16 & 255) / 255, l = (n >> 8 & 255) / 255, h = (n & 255) / 255, b = Math.max(r, l, h), g = Math.min(r, l, h);
  let v = 0, A = 0;
  const T = (b + g) / 2;
  if (b !== g) {
    const _ = b - g;
    A = T > 0.5 ? _ / (2 - b - g) : _ / (b + g), v = (b === r ? (l - h) / _ + (l < h ? 6 : 0) : b === l ? (h - r) / _ + 2 : (r - l) / _ + 4) / 6;
  }
  return [v * 360, A * 100, T * 100];
}
function Th(o, n, r) {
  n = So(n, 0, 100) / 100, r = So(r, 0, 100) / 100;
  const l = (g) => (g + o / 30) % 12, h = n * Math.min(r, 1 - r), b = (g) => r - h * Math.max(-1, Math.min(l(g) - 3, Math.min(9 - l(g), 1)));
  return "#" + [b(0), b(8), b(4)].map((g) => Math.round(g * 255).toString(16).padStart(2, "0")).join("");
}
const [Dh, Eh, Bh] = dg(Br), fu = Th(Dh, Eh, Math.max(6, Bh - 14)), pg = Th(Dh, Eh, Math.min(96, Bh + 16));
function ug(o, n, r, l, h) {
  const b = ie / 2, g = ie * 0.12, v = b - (b - g) * o, A = (Y) => Y ** 1.3, T = So(r, -1.5, 1.5), _ = (Y) => -(Math.abs(T) * 4.6 * Y ** 1.5) * Math.sign(T), L = o * 1.4, I = (Y, X) => {
    const z = Math.min(4.8, Math.abs(r) * 2.6) * (X ? 1 : -1) * Math.sign(r || 1), N = X ? Y + v : Y, et = X ? Y : Y + v, nt = (ut) => N + _(ut) + z * Math.sin(ut * Math.PI * 1.2 + l) * A(ut) * 1.4 + L * Math.sin(ut * Math.PI * 2 + l * 0.6) * A(ut) * (X ? 1 : -1), pt = [[et, oe]];
    for (let ut = 0; ut <= 12; ut++) pt.push([nt(ut / 12), oe + ie * ut / 12]);
    pt.push([et, oe + ie]);
    let tt = '<path d="' + Mc(pt) + 'Z" fill="' + Br + '"/>';
    if (h) return tt;
    const q = 1.35 + ((X ? r > 0 : r < 0) ? 0.35 : 0), V = (ut) => {
      const Tt = ut / 7, dt = X ? 1 - Tt : Tt, M = (1 - dt) ** 1.3, It = Y + v * Tt;
      return Array.from({ length: 13 }, (Z, lt) => {
        const ct = lt / 12;
        return [It + _(ct) * M + z * q * Math.sin(ct * Math.PI * 1.2 + l - dt * 3.2) * A(ct) * 1.4 * M + L * 1.6 * Math.sin(ct * Math.PI * 2 + l * 0.6 - dt * 2.5) * A(ct) * o * (0.4 + 0.6 * M), oe + ie * ct];
      });
    }, rt = [1, 2, 3, 4, 5, 6].map(V);
    for (let ut = 0; ut < 6; ut += 2) tt += '<path d="' + Mc(rt[ut]) + Mc(rt[ut + 1].slice().reverse()).replace("M", "L") + 'Z" fill="#fff"/>';
    return tt;
  }, k = b - (b - g) * n;
  return { body: I(oe, !0) + I(oe + ie - v, !1), rails: [{ x: oe + k - 4, y: oe, w: 4, h: ie }, { x: oe + ie - k, y: oe, w: 4, h: ie }], head: 6.4 };
}
function hg(o, n, r) {
  const l = ie * (1 - o);
  let h = "";
  if (l > 1 && (h += an(oe, oe, ie, l, Br), !r))
    for (let b = 1; b < 7; b += 2) h += an(oe + ie * b / 7, oe, ie / 7, l, "#fff");
  return { body: h, rails: [{ x: oe, y: oe + ie * (1 - n) - 7, w: ie, h: 11 }], head: 10.4 };
}
function fg(o, n, r, l) {
  const h = 9 - 7 * (r / 100), b = oe + ie * (1 - o), g = Math.ceil(ie / 10) + 1, v = oe + h / 2, A = (oe + ie - h / 2 - v) / (g - 1), T = 0.8, _ = 0.6, L = Array.from({ length: g }, (Y, X) => Math.max(v + X * _, Math.min(v + X * A, b - h / 2 - (g - 1 - X) * _))), I = L.slice(0, -1).map((Y, X) => So((L[X + 1] - Y - _) / (A - _), 0, 1));
  I.push(I[g - 2]);
  let k = "";
  return L.forEach((Y, X) => {
    const z = T + (h - T) * I[X], N = Math.max(0.5, z / 2), et = Math.max(0.4, z * 0.114);
    k += an(oe, Y - N, ie, Math.max(1, z), Br), !l && z > 2.2 && (k += an(oe, Y + N - et, ie, et, fu) + an(oe, Y - N, ie, et * 0.55, pg, 0.75));
  }), l || [0.22, 0.78].forEach((Y) => {
    k += an(oe + ie * Y - 0.7, oe, 1.4, Math.max(0, L[g - 1] + 1 - oe), fu, 0.85);
  }), { body: k, rails: [{ x: oe, y: oe + ie * (1 - n) - 8, w: ie, h: 8 }], head: 8.8 };
}
const mu = (o, n, r, l, h, b, g) => o === "curtain" ? ug(n, r, h, b, g) : o === "venetian" ? fg(n, r, l, g) : hg(n, r, g);
function mg(o, n) {
  let r = "", l = "";
  return n.forEach((h) => {
    const b = h.w > h.h, g = So(b ? oe + ie / 2 : h.x + h.w / 2, 17, 183), v = So(b ? h.y + h.h / 2 : oe + ie / 2, 17, 183);
    r += b ? an(oe, So(h.y + h.h / 2, oe, oe + ie) - 1, ie, 2, kc) : an(So(h.x + h.w / 2, oe, oe + ie) - 1, oe, 2, ie, kc);
    const A = b ? "M" + _e(g - 4) + " " + _e(v - 3) + "l4 -3l4 3M" + _e(g - 4) + " " + _e(v + 3) + "l4 3l4 -3" : "M" + _e(g - 3) + " " + _e(v - 4) + "l-3 4l3 4M" + _e(g + 3) + " " + _e(v - 4) + "l3 4l-3 4";
    l += '<circle cx="' + _e(g) + '" cy="' + _e(v) + '" r="11" fill="' + kc + '" filter="url(#' + o + 's)"/><path d="' + A + '" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>';
  }), { lines: r, knobs: l };
}
function gg(o, n) {
  const r = /* @__PURE__ */ new Date(), l = cg(r.getHours() + r.getMinutes() / 60), h = 42 + 18 * Math.sin(l.t * 0.5), b = l.t >= 5 && l.t <= 20 ? 40 - 48 * Math.sin(Math.PI * (l.t - 5) / 15) : 80, g = mu(n.kind, n.pos / 100, n.bar / 100, n.tilt, n.vel, n.ph, !1), v = n.ghostAlpha > 4e-3 && n.ghost != null ? mu(n.kind, n.ghost / 100, n.ghost / 100, n.tilt, 0, 0, !0).body : "", A = n.grip > 4e-3 ? mg(o, g.rails) : null, T = (_) => an(oe, oe, ie, ie, _);
  return '<svg viewBox="0 0 200 200" aria-hidden="true" focusable="false"><defs><clipPath id="' + o + 'c"><rect x="14" y="14" width="172" height="172" rx="8"/></clipPath><linearGradient id="' + o + 'l" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + l.top + '"/><stop offset="1" stop-color="' + l.bot + '"/></linearGradient><radialGradient id="' + o + 'w" cx="' + _e(h) + '%" cy="' + _e(b) + '%" r="58%"><stop offset="0" stop-color="' + l.warm + '" stop-opacity="' + _e(l.op * 0.8) + '"/><stop offset="1" stop-color="' + l.warm + '" stop-opacity="0"/></radialGradient><radialGradient id="' + o + 'k" cx="' + _e(100 - h * 0.8) + '%" cy="' + _e(100 - b * 0.6) + '%" r="62%"><stop offset="0" stop-color="' + l.cool + '" stop-opacity="' + _e(l.op * 0.64) + '"/><stop offset="1" stop-color="' + l.cool + '" stop-opacity="0"/></radialGradient><filter id="' + o + 's" x="-5%" y="-50%" width="110%" height="300%"><feDropShadow dx="0" dy="1.2" stdDeviation="1.2" flood-color="#000" flood-opacity=".18"/></filter></defs><rect x="6" y="6" width="188" height="188" rx="16" fill="' + hu + '" stroke="#E3E3E3" stroke-width=".4"/><g clip-path="url(#' + o + 'c)">' + T("url(#" + o + "l)") + T("url(#" + o + "w)") + T("url(#" + o + "k)") + (v ? '<g opacity="' + _e(n.ghostAlpha) + '">' + v + "</g>" : "") + g.body + '<rect x="14" y="14" width="172" height="' + g.head + '" fill="' + Br + '" filter="url(#' + o + 's)"/></g>' + (A ? '<g clip-path="url(#' + o + 'c)" opacity="' + _e(n.grip) + '">' + A.lines + "</g>" : "") + '<rect x="13.5" y="13.5" width="173" height="173" rx="8.5" fill="none" stroke="' + hu + '" stroke-width="3"/>' + (A ? '<g opacity="' + _e(n.grip) + '">' + A.knobs + "</g>" : "") + "</svg>";
}
function bg({ onMove: o, onSet: n }) {
  var tt;
  const r = "cv" + ++lg, l = document.createElement("div");
  l.className = "tfCoverArt";
  const h = (tt = window.matchMedia) == null ? void 0 : tt.call(window, "(pointer: coarse)").matches;
  let b = null;
  const g = { pos: 0, tilt: 0, vel: 0, ph: 0, grip: 0, ghost: 0, gpos: null, last: 0 };
  let v = 0, A = !1, T = !1, _ = null, L = 0, I = 0;
  const k = () => (b == null ? void 0 : b.kind) === "curtain" ? "x" : "y", Y = () => _ || A || T || b.moving || b.target != null ? 1 : h ? performance.now() < I ? 1 : 0.4 : 0, X = () => {
    l.innerHTML = gg(r, { kind: b.kind, pos: g.pos, bar: b.target ?? g.pos, tilt: g.tilt, vel: g.vel, ph: g.ph, ghost: g.gpos, ghostAlpha: g.ghost, grip: g.grip });
  };
  function z(q) {
    v = 0;
    const V = g.last ? Math.min(0.064, (q - g.last) / 1e3) : 1 / 60, rt = V * 60;
    g.last = q;
    const ut = b.pos - g.pos, Tt = g.pos;
    g.pos += Math.sign(ut) * Math.min(Math.abs(ut), Math.max(10.5, Math.abs(ut) * 1.4) * V), Math.abs(b.pos - g.pos) < 0.03 && (g.pos = b.pos), g.vel = g.vel * 0.86 + (g.pos - Tt) / rt * 0.14, Math.abs(g.vel) < 0.015 && g.pos === b.pos && (g.vel = 0), (g.pos !== Tt || g.vel) && (g.ph += (0.06 + Math.abs(g.vel) * 0.03) * rt);
    const dt = b.tilt - g.tilt;
    g.tilt += Math.sign(dt) * Math.min(Math.abs(dt), Math.max(60, Math.abs(dt) * 4) * V);
    const M = Y();
    g.grip += (M - g.grip) * Math.min(1, V * (M > g.grip ? 11 : 3.5)), Math.abs(M - g.grip) < 0.01 && (g.grip = M);
    const It = b.target != null && Math.abs(b.target - g.pos) > 0.5 ? 0.22 : 0;
    b.target != null && (g.gpos = b.target), g.ghost += (It - g.ghost) * Math.min(1, V * (It > g.ghost ? 16 : 3)), Math.abs(It - g.ghost) < 4e-3 && (g.ghost = It), X(), g.pos !== b.pos || g.vel || g.tilt !== b.tilt || g.grip !== M || g.ghost !== It ? v = requestAnimationFrame(z) : g.last = 0;
  }
  const N = () => {
    b && !v && (v = requestAnimationFrame(z));
  }, et = setInterval(() => {
    b && !v && X();
  }, 60 * 1e3), nt = (q) => {
    const V = l.getBoundingClientRect();
    return k() === "x" ? (q.clientX - V.left) / V.width : (q.clientY - V.top) / V.height;
  };
  l.addEventListener("pointerdown", (q) => {
    var ut;
    if (!(b != null && b.canSet) || q.button > 0) return;
    q.preventDefault(), (ut = l.setPointerCapture) == null || ut.call(l, q.pointerId);
    const V = b.target ?? b.pos, rt = l.getBoundingClientRect();
    _ = { p0: nt(q), from: V, x0: q.clientX, value: null, side: null }, b.kind === "curtain" && V > 0 && (_.side = (q.clientX - rt.left) / rt.width < 0.5 ? "L" : "R"), N();
  }), l.addEventListener("pointermove", (q) => {
    if (!_) return;
    let V;
    if (b.kind === "curtain") {
      if (!_.side) {
        const ut = q.clientX - _.x0;
        if (Math.abs(ut) < 4) return;
        _.side = ut < 0 ? "L" : "R";
      }
      const rt = (ie / 2 - ie * 0.12) / 200;
      V = _.from + (_.side === "L" ? -1 : 1) * ((nt(q) - _.p0) / rt) * 100;
    } else V = _.from - (nt(q) - _.p0) / (ie / 200) * 100;
    _.value = So(V, 0, 100), o(_.value);
  });
  const pt = () => {
    if (!_) return;
    const q = _.value;
    _ = null, q != null && n(Math.round(q)), N();
  };
  return l.addEventListener("pointerup", pt), l.addEventListener("pointercancel", pt), l.addEventListener("lostpointercapture", pt), l.addEventListener("pointerenter", () => {
    A = !0, N();
  }), l.addEventListener("pointerleave", () => {
    A = !1, N();
  }), l.addEventListener("focus", () => {
    T = l.matches(":focus-visible"), N();
  }), l.addEventListener("blur", () => {
    T = !1, N();
  }), l.addEventListener("keydown", (q) => {
    if (!(b != null && b.canSet)) return;
    const V = Math.round(b.target ?? b.pos), rt = q.shiftKey ? 10 : 1, ut = { ArrowUp: V + rt, ArrowRight: V + rt, ArrowDown: V - rt, ArrowLeft: V - rt, PageUp: V + 25, PageDown: V - 25, Home: 0, End: 100 }[q.key];
    if (ut == null) return;
    q.preventDefault();
    const Tt = So(ut, 0, 100);
    o(Tt), clearTimeout(L), L = setTimeout(() => n(Tt), 500);
  }), {
    el: l,
    update(q) {
      const V = !b;
      b = q, V && (g.pos = b.pos, g.tilt = b.tilt, I = performance.now() + 1500, h && setTimeout(N, 1600)), l.classList.toggle("x", k() === "x"), l.classList.toggle("y", k() === "y"), b.canSet ? (l.tabIndex = 0, l.setAttribute("role", "slider"), l.setAttribute("aria-valuemin", "0"), l.setAttribute("aria-valuemax", "100"), l.setAttribute("aria-valuenow", String(Math.round(b.target ?? b.pos))), l.setAttribute("aria-orientation", k() === "x" ? "horizontal" : "vertical")) : l.setAttribute("role", "img"), l.setAttribute("aria-label", b.name + (b.canSet ? " position" : "")), l.setAttribute("aria-valuetext", b.text), N();
    },
    destroy() {
      cancelAnimationFrame(v), v = 0, clearInterval(et), clearTimeout(L), l.remove();
    }
  };
}
const la = (o) => Math.round(o * 100) / 100, $e = (o) => o * Math.PI / 180, _n = (o, n, r) => o + (n - o) * r, _c = {
  iso: { yaw: 45, pitch: 35.26, label: "Isometric" },
  three: { yaw: 22, pitch: 50, label: "Three-quarter" },
  tilted: { yaw: 7, pitch: 66, label: "Tilted" },
  front: { yaw: 0, pitch: 60, label: "Front" },
  // straight on, angled up 30° from Flat so the front edges show it is 3D
  flat: { yaw: 0, pitch: 90, label: "Flat" }
  // dead straight on; only the shadows show depth
};
function gu(o, n, r, l = 45, h = 35.26) {
  const b = o * Math.sqrt(1.5), g = Math.cos($e(l)), v = Math.sin($e(l)), A = Math.cos($e(h)), T = Math.sin($e(h)), _ = 0.68, L = 0.12;
  return {
    U: o,
    ox: n,
    oy: r,
    yaw: l,
    V: [v * A, g * A, T],
    L: [_ * g + L * v, -_ * v + L * g],
    k: b,
    cy: g,
    sy: v,
    sp: T,
    cp: A,
    p: ([I, k, Y]) => {
      const X = I * g - k * v, z = I * v + k * g;
      return [n + X * b, r + (z * T - Y * A) * b];
    },
    // screen point → world x, y on the plane at height z
    ground(I, k, Y) {
      const X = (I - n) / b, z = ((k - r) / b + Y * A) / T;
      return [X * g + z * v, -X * v + z * g];
    }
  };
}
const on = (o, n = !0) => "M" + o.map(([r, l]) => `${la(r)} ${la(l)}`).join("L") + (n ? "Z" : "");
function so(o, n, r, l = 7) {
  const h = [], b = [[o / 2 - r, n / 2 - r, 0], [-(o / 2 - r), n / 2 - r, 90], [-(o / 2 - r), -(n / 2 - r), 180], [o / 2 - r, -(n / 2 - r), 270]];
  for (const [g, v, A] of b)
    for (let T = 0; T <= l; T++) {
      const _ = $e(A + 90 * T / l);
      h.push([g + r * Math.cos(_), v + r * Math.sin(_)]);
    }
  return h;
}
const Ve = (o, n = 56) => Array.from({ length: n }, (r, l) => [o * Math.cos(2 * Math.PI * l / n), o * Math.sin(2 * Math.PI * l / n)]);
function Ce(o, n, r, l = !0, h = (b, g, v) => [b, g, v]) {
  const b = o.length, g = [...o.map(([A, T]) => h(A, T, n)), ...o.map(([A, T]) => h(A, T, r))], v = [
    { idx: o.map((A, T) => T), smooth: !1 },
    { idx: o.map((A, T) => b + T), smooth: !1 }
  ];
  for (let A = 0; A < b; A++) {
    const T = (A + 1) % b;
    v.push({ idx: [A, T, b + T, b + A], smooth: l });
  }
  return { verts: g, faces: v };
}
const _o = (o, n) => ({ ...o, verts: o.verts.map(n) }), Dr = (o, n, r) => ([l, h, b]) => [l + o, h + n, b + r], Os = (o, n = 0, r = 0) => {
  const l = Math.cos($e(o)), h = Math.sin($e(o));
  return ([b, g, v]) => [n + (b - n) * l - (g - r) * h, r + (b - n) * h + (g - r) * l, v];
}, Wc = (o, n = 0, r = 0) => {
  const l = Math.cos($e(o)), h = Math.sin($e(o));
  return ([b, g, v]) => [b, n + (g - n) * l + (v - r) * h, r - (g - n) * h + (v - r) * l];
}, wg = (o, n) => [o[0] - n[0], o[1] - n[1], o[2] - n[2]], bu = (o, n) => o[0] * n[0] + o[1] * n[1] + o[2] * n[2], wu = (o) => o.reduce((n, r) => [n[0] + r[0] / o.length, n[1] + r[1] / o.length, n[2] + r[2] / o.length], [0, 0, 0]);
function vg(o) {
  const n = [0, 0, 0];
  for (let r = 0; r < o.length; r++) {
    const l = o[r], h = o[(r + 1) % o.length];
    n[0] += (l[1] - h[1]) * (l[2] + h[2]), n[1] += (l[2] - h[2]) * (l[0] + h[0]), n[2] += (l[0] - h[0]) * (l[1] + h[1]);
  }
  return n;
}
function Ph(o, n = [1, 1, 1]) {
  const r = wu(o.verts);
  return o.faces.map((l) => {
    const h = l.idx.map((g) => o.verts[g]);
    let b = vg(h);
    return bu(b, wg(wu(h), r)) < 0 && (b = [-b[0], -b[1], -b[2]]), bu(b, n) > 1e-6 * Math.hypot(...b);
  });
}
const lo = (o, n, r) => on(n.faces[r].idx.map((l) => o.p(n.verts[l])));
function Ae(o, n, r = "", l = "") {
  const h = n.verts.map(o.p), b = Ph(n, o.V);
  let g = "";
  n.faces.forEach((T, _) => {
    b[_] && (g += on(T.idx.map((L) => h[L])));
  });
  const v = /* @__PURE__ */ new Map();
  n.faces.forEach((T, _) => {
    for (let L = 0; L < T.idx.length; L++) {
      const I = T.idx[L], k = T.idx[(L + 1) % T.idx.length], Y = I < k ? `${I}-${k}` : `${k}-${I}`;
      v.has(Y) || v.set(Y, { a: I, b: k, fs: [] }), v.get(Y).fs.push(_);
    }
  });
  let A = "";
  for (const { a: T, b: _, fs: L } of v.values()) {
    const [I, k] = L, Y = b[I], X = k === void 0 ? !1 : b[k], z = k !== void 0 && n.faces[I].smooth && n.faces[k].smooth;
    (Y !== X || Y && X && !z) && (A += `M${la(h[T][0])} ${la(h[T][1])}L${la(h[_][0])} ${la(h[_][1])}`);
  }
  return `<g${r ? ` data-part="${r}"` : ""}${l ? ` class="${l}"` : ""}><path class="face" d="${g}"/><path class="edge" d="${A}"/></g>`;
}
function yg(o) {
  const n = [...o].sort((b, g) => b[0] - g[0] || b[1] - g[1]), r = (b, g, v) => (g[0] - b[0]) * (v[1] - b[1]) - (g[1] - b[1]) * (v[0] - b[0]), l = [], h = [];
  for (const b of n) {
    for (; l.length >= 2 && r(l[l.length - 2], l[l.length - 1], b) <= 0; ) l.pop();
    l.push(b);
  }
  for (const b of n.reverse()) {
    for (; h.length >= 2 && r(h[h.length - 2], h[h.length - 1], b) <= 0; ) h.pop();
    h.push(b);
  }
  return l.slice(0, -1).concat(h.slice(0, -1));
}
let xg = 0;
function Ze(o, n, r, l, h = "") {
  const b = n.verts.filter((A) => A[2] >= r - 0.01).map(([A, T, _]) => o.p([A + (_ - r) * o.L[0], T + (_ - r) * o.L[1], r]));
  if (b.length < 3) return "";
  const g = on(yg(b));
  if (!h) return `<path class="shade" fill="url(#${l})" d="${g}"/>`;
  const v = `clip${++xg}`;
  return `<clipPath id="${v}"><path d="${h}"/></clipPath><path class="shade" fill="url(#${l})" clip-path="url(#${v})" d="${g}"/>`;
}
const Cn = (o, n, r = "edge", l = !0) => `<path class="${r}" d="${on(n.map(o.p), l)}"/>`, fa = (o, n, r, l = "edge") => {
  const [h, b] = o.p(n), [g, v] = o.p(r);
  return `<path class="${l}" d="M${la(h)} ${la(b)}L${la(g)} ${la(v)}"/>`;
};
function ni(o, n, r, l, { part: h = "", cls: b = "", w: g = 0 } = {}) {
  const [v, A] = o.p(n), T = o.k, _ = `matrix(${la(T * o.cy)} ${la(T * o.sy * o.sp)} ${la(-T * o.sy)} ${la(T * o.cy * o.sp)} ${la(v)} ${la(A)})`, L = g ? `<rect x="${-g / 2}" y="${-l * 0.9}" width="${g}" height="${l * 1.8}" fill="transparent"/>` : "";
  return `<g transform="${_}"${h ? ` data-part="${h}"` : ""}>${L}<text class="st ${b}" font-size="${l}" text-anchor="middle" dominant-baseline="central">${r}</text></g>`;
}
class kg {
  constructor(n, r = 0.24, l = 0.62) {
    this.x = n, this.t = n, this.v = 0, this.k = r, this.d = l;
  }
  step() {
    return this.v = (this.v + (this.t - this.x) * this.k) * this.d, this.x += this.v, Math.abs(this.v) < 1e-3 && Math.abs(this.t - this.x) < 1e-3 ? (this.x = this.t, this.v = 0, !1) : !0;
  }
}
const Mg = "http://www.w3.org/2000/svg", Sg = matchMedia("(prefers-reduced-motion: reduce)");
let _g = 0;
class An {
  constructor(n, r = {}) {
    Lp(this, "tick", () => {
      let n = !1;
      for (const r of this.springs) n = r.step() || n;
      this.paint(), this.raf = n ? requestAnimationFrame(this.tick) : 0;
    });
    this.id = `ctl${++_g}`, this.opts = r, this.onChange = r.onChange || (() => {
    }), this.springs = [];
    const l = _c[r.camera] || _c.iso;
    this.yaw = this.spring(l.yaw, 0.12, 0.7), this.pitch = this.spring(l.pitch, 0.12, 0.7), this.fillAmt = this.spring(r.fill ? 1 : 0, 0.14, 0.7), this.lift = 20;
    const h = this.svg = document.createElementNS(Mg, "svg");
    this.box = [400, 400], h.setAttribute("viewBox", "0 0 400 400"), h.setAttribute("class", "iso"), h.tabIndex = 0, n.prepend(h), h.addEventListener("pointerdown", (g) => {
      var A, T, _, L;
      const v = (_ = (T = (A = g.target).closest) == null ? void 0 : T.call(A, "[data-part]")) == null ? void 0 : _.dataset.part;
      if (v) {
        try {
          h.setPointerCapture(g.pointerId);
        } catch {
        }
        this.held = !0, (L = this.down) == null || L.call(this, v, this.pt(g), g), this.kick();
      }
    }), h.addEventListener("pointermove", (g) => {
      var v;
      this.held && ((v = this.drag) == null || v.call(this, this.pt(g)), this.kick());
    });
    const b = (g) => {
      var v;
      if (this.held) {
        this.held = !1;
        try {
          h.releasePointerCapture(g.pointerId);
        } catch {
        }
        (v = this.up) == null || v.call(this), this.kick();
      }
    };
    h.addEventListener("pointerup", b), h.addEventListener("pointercancel", b), h.addEventListener("keydown", (g) => {
      var v;
      (v = this.key) != null && v.call(this, g, !0) && (g.preventDefault(), this.kick());
    }), h.addEventListener("keyup", (g) => {
      var v;
      (v = this.key) != null && v.call(this, g, !1) && (g.preventDefault(), this.kick());
    });
  }
  pt(n) {
    const r = this.svg.getBoundingClientRect();
    return [(n.clientX - r.left) * this.box[0] / r.width, (n.clientY - r.top) * this.box[1] / r.height];
  }
  // the view is worked out from the camera springs each frame, so a camera change glides
  get v() {
    const [n, r, l] = this.base, [h, b] = this.box, g = this.fillAmt.x, v = r + (h - 400) / 2, A = l + (b - 400) / 2, T = gu(n, v, A, this.yaw.x, this.pitch.x);
    return g < 1e-3 ? T : gu(n, _n(v, h / 2, g), _n(A, b / 2 + this.lift * T.cp * T.k / 2, g), this.yaw.x, this.pitch.x);
  }
  // the cell it's drawn in (a light's fader is a tall column beside its dial): the short side stays 400 units
  setBox(n, r) {
    if (!(n > 0 && r > 0)) return;
    const l = n >= r ? [Math.round(400 * n / r), 400] : [400, Math.round(400 * r / n)];
    l[0] === this.box[0] && l[1] === this.box[1] || (this.box = l, this.svg.setAttribute("viewBox", "0 0 " + l[0] + " " + l[1]), this.paint());
  }
  setFill(n) {
    this.fillAmt.t = n ? 1 : 0, this.kick();
  }
  // Fill: the plate's width and depth so it fills 352 × 352 of the Space at this camera. Only works while the
  // control faces us (yaw under ~30°); at isometric the corners point at us, so it keeps its drawn size.
  size(n, r) {
    const l = this.fillAmt.x;
    if (l < 1e-3) return [n, r];
    const h = this.v, b = h.cy, g = Math.abs(h.sy), v = b * b - g * g;
    if (v < 0.4) return [n, r];
    const A = (this.box[0] - 48) / h.k, T = ((this.box[1] - 48) / h.k - this.lift * h.cp) / h.sp, _ = Math.max(n * 0.6, (A * b - T * g) / v), L = Math.max(r * 0.6, (T * b - A * g) / v);
    return [_n(n, _, l), _n(r, L, l)];
  }
  setCamera(n) {
    const r = _c[n];
    r && (this.yaw.t = r.yaw, this.pitch.t = r.pitch, this.kick());
  }
  spring(n, r, l) {
    const h = new kg(n, r, l);
    return this.springs.push(h), h;
  }
  kick() {
    if (Sg.matches) {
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
class Cg extends An {
  constructor(n, r) {
    super(n, r), this.base = [3.4, 200, 190], this.lift = 21, this.h = this.spring(10, 0.32, 0.55), this.glow = this.spring(0, 0.05, 0.8), this.svg.setAttribute("role", "button"), this.svg.setAttribute("aria-label", r.label), this.paint();
  }
  down(n) {
    n === "cap" && (this.pressing = !0, this.h.t = 2.5);
  }
  up() {
    this.pressing && (this.pressing = !1, this.h.t = 10, this.glow.x = 1, this.glow.t = 0, this.onChange());
  }
  key(n, r) {
    return n.key !== " " && n.key !== "Enter" ? !1 : (r && !this.pressing && this.down("cap"), r || this.up(), !0);
  }
  show() {
  }
  render(n) {
    const r = this.v, l = 11 + this.h.x, [h, b] = this.size(68, 68), g = Math.min(h, b) / 68, v = Ce(so(h, b, 18 * g), 0, 8), A = Ce(Ve(25 * g), 8, 11), T = Ce(Ve(18.5 * g), 11, l), _ = Ve(12.5 * g).map(([I, k]) => [I, k, l]), L = Math.max(0, Math.min(1, this.glow.x));
    return Ze(r, v, 0, n) + Ae(r, v) + Ae(r, A, "cap") + Ze(r, T, 11, n, lo(r, A, 1)) + Ae(r, T, "cap") + Cn(r, _) + (L > 0.01 ? `<g style="opacity:${L.toFixed(3)}">${Cn(r, _, "accent")}</g>` : "");
  }
}
class Cc extends An {
  constructor(n, r) {
    super(n, r), this.on = !!r.on, this.base = [2.75, 200, 186], this.lift = 21, this.t = this.spring(this.on ? 1 : 0, 0.3, 0.5), this.svg.setAttribute("role", "switch"), this.svg.setAttribute("aria-label", r.label), this.paint();
  }
  set(n) {
    this.on = n, this.t.t = n ? 1 : 0, this.svg.setAttribute("aria-checked", n), this.onChange(n);
  }
  down(n) {
    n === "paddle" && this.set(!this.on);
  }
  key(n, r) {
    return n.key !== " " && n.key !== "Enter" ? !1 : (r && !n.repeat && this.set(!this.on), !0);
  }
  // from the device: moves without sending anything back
  show(n) {
    this.held || (this.on = n, this.t.t = n ? 1 : 0, this.svg.setAttribute("aria-checked", n), this.kick());
  }
  render(n) {
    const r = this.v, l = this.t.x, h = !!this.opts.bare, [b, g] = h ? this.size(48, 72) : this.size(72, 96), v = h ? b / 48 : b / 72, A = h ? g / 72 : g / 96, T = Math.min(v, A), _ = h ? 0 : 6, L = _ + 3, I = _n(3, 12, l), k = _n(12, 3, l), Y = (I + k) / 2 - 1.4, X = 31 * A, z = Ce(so(b, g, 16 * T), 0, 6), N = Ce(so(48 * v, 72 * A, 9 * T), _, L), et = [[-X, L], [X, L], [X, L + k], [0, L + Y], [-X, L + I]], nt = Ce(et, -20 * v, 20 * v, !1, (V, rt, ut) => [ut, V, rt]), pt = (V) => L + (V < 0 ? _n(I, Y, (V + X) / X) : _n(Y, k, V / X)) + 0.05, tt = Ve(4.2 * T, 36).map(([V, rt]) => [V, rt - X / 2, pt(rt - X / 2)]), q = [[0, X * 0.32], [0, X * 0.68]].map(([V, rt]) => [V, rt, pt(rt)]);
    return (h ? Ze(r, N, 0, n) : Ze(r, z, 0, n) + Ae(r, z)) + Ae(r, N, "paddle") + Ze(r, nt, L, n, lo(r, N, 1)) + Ae(r, nt, "paddle") + // words in place of O and I when it's given them (the light dial's Colour / White rocker, Matt 25 Nov): the
    // pressed half's word is the choice. labels[0] is On, at the front; labels[1] Off, at the back
    (this.opts.labels ? ni(r, [0, X / 2, pt(X / 2)], this.opts.labels[0], (this.opts.textSize || 6) * T, { part: "paddle", cls: this.on ? "sel" : "", w: 40 }) + ni(r, [0, -X / 2, pt(-X / 2)], this.opts.labels[1], (this.opts.textSize || 6) * T, { part: "paddle", cls: this.on ? "" : "sel", w: 40 }) : Cn(r, tt, this.on ? "edge mark" : "accent mark") + fa(r, q[0], q[1], this.on ? "accent mark" : "edge mark"));
  }
}
class Ag extends An {
  constructor(n, r) {
    super(n, r), this.level = r.value ?? 0.6, this.base = [2.35, 200, 190], this.lift = 19, this.L = this.spring(this.level, 0.32, 0.6), this.kh = this.spring(13, 0.3, 0.55), this.svg.setAttribute("role", "slider"), this.svg.setAttribute("aria-label", r.label), this.paint();
  }
  set(n) {
    this.level = Math.max(0, Math.min(1, n)), this.L.t = this.level, this.svg.setAttribute("aria-valuenow", Math.round(this.level * 100)), this.onChange(this.level);
  }
  down(n, r) {
    this.grab = { p: r, level: this.level }, this.kh.t = 9.5;
  }
  drag(n) {
    if (!this.grab) return;
    const r = this.v, l = r.p([0, 0, 0]), h = r.p([0, 1, 0]), b = [h[0] - l[0], h[1] - l[1]], g = ((n[0] - this.grab.p[0]) * b[0] + (n[1] - this.grab.p[1]) * b[1]) / (b[0] ** 2 + b[1] ** 2);
    this.set(this.grab.level - g / (this.travel || 96));
  }
  up() {
    this.grab = null, this.kh.t = 13;
  }
  key(n, r) {
    const l = { ArrowUp: 0.05, ArrowRight: 0.05, ArrowDown: -0.05, ArrowLeft: -0.05 }[n.key];
    return l === void 0 ? !1 : (r ? (this.set(Math.round((this.level + l) * 20) / 20), this.kh.t = 10.5) : this.kh.t = 13, !0);
  }
  show(n) {
    this.held || (this.level = Math.max(0, Math.min(1, n)), this.L.t = this.level, this.svg.setAttribute("aria-valuenow", Math.round(this.level * 100)), this.kick());
  }
  render(n) {
    const r = this.v, l = this.size(44, 136)[1], h = 44, b = 1, g = l / 136, v = 1, A = 48 * g, T = 6 + this.kh.x, _ = A - this.L.x * 2 * A;
    this.travel = 2 * A;
    const L = Math.min(32 * b, h - 12), I = L / 32, k = Ce(so(h, l, 16 * v), 0, 6), Y = _o(Ce(so(L, 16 * v, 5 * v), 6, T), Dr(0, _, 0));
    let X = "";
    for (let et = 0; et <= 10; et++) {
      const nt = A - et * (2 * A) / 10, pt = (et % 5 === 0 ? 7 : 4) * b, tt = 9 * v;
      X += fa(r, [tt, nt, 6], [tt + pt, nt, 6]) + fa(r, [-tt, nt, 6], [-tt - pt, nt, 6]);
    }
    const z = so(6 * v, 2 * A + 6 * v, 3 * v).map(([et, nt]) => [et, nt, 6]), N = [[-3 * v, A + 3 * v, 6], [3 * v, A + 3 * v, 6], [3 * v, _, 6], [-3 * v, _, 6]];
    return Ze(r, k, 0, n) + Ae(r, k, "plate") + `<g class="deco">${X}${Cn(r, z)}<path class="level" d="${on(N.map(r.p))}"/></g>` + Ze(r, Y, 6, n, lo(r, k, 1)) + Ae(r, Y, "knob") + `<g class="deco">${fa(r, [-12 * I, _, T], [12 * I, _, T])}${fa(r, [-8 * I, _ - 3.5 * v, T], [8 * I, _ - 3.5 * v, T])}${fa(r, [-8 * I, _ + 3.5 * v, T], [8 * I, _ + 3.5 * v, T])}</g>`;
  }
}
class vu extends An {
  constructor(n, r) {
    super(n, r), this.min = r.min ?? 10, this.max = r.max ?? 30, this.now = "now" in r ? r.now : 19.5, this.value = r.value ?? 21.5, this.step = r.step ?? 0.5, this.tickStep = r.tick ?? 0.5, this.major = r.major ?? 10, this.tint = r.tint || null, this.labelOf = r.labelOf || ((l) => l), this.title = r.title || "", this.base = [2.85, 200, 194], this.lift = 22, this.val = this.spring(this.value, 0.35, 0.5), this.kh = this.spring(15, 0.3, 0.55), this.svg.setAttribute("role", "slider"), this.svg.setAttribute("aria-label", r.label), this.paint();
  }
  // the scale's angle as the viewer sees it: the gap always faces us, min on the left, max on the right
  ang(n) {
    return 135 + (n - this.min) / (this.max - this.min) * 270 - this.yaw.x;
  }
  set(n) {
    const r = Math.max(this.min, Math.min(this.max, Math.round(n / this.step) * this.step));
    r !== this.value && (this.value = r, this.onChange(r)), this.val.t = r, this.svg.setAttribute("aria-valuenow", r);
  }
  // what it sets, swapped in place: the knob turns from where it points now to where the new value sits
  setConfig(n, r) {
    const l = (this.val.x - this.min) / (this.max - this.min || 1);
    Object.assign(this, {
      min: n.min,
      max: n.max,
      step: n.step,
      tickStep: n.tick,
      major: n.major,
      tint: n.tint || null,
      labelOf: n.labelOf || ((h) => h),
      now: "now" in n ? n.now : null,
      title: n.title || ""
    }), this.val.x = this.min + Math.max(0, Math.min(1, l)) * (this.max - this.min), this.value = Math.max(this.min, Math.min(this.max, r)), this.val.t = this.value, this.svg.setAttribute("aria-label", n.label || this.opts.label), this.svg.setAttribute("aria-valuenow", this.value), this.kick();
  }
  angleAt(n) {
    const [r, l] = this.v.ground(n[0], n[1], 7 + this.kh.x);
    return Math.atan2(l, r) * 180 / Math.PI;
  }
  down(n, r) {
    this.grab = { last: this.angleAt(r), raw: this.value, moved: 0 }, this.kh.t = 11.5;
  }
  drag(n) {
    if (!this.grab) return;
    const r = this.angleAt(n);
    let l = r - this.grab.last;
    l > 180 && (l -= 360), l < -180 && (l += 360), this.grab.last = r, this.grab.moved += Math.abs(l), this.grab.raw = Math.max(this.min, Math.min(this.max, this.grab.raw + l / 270 * (this.max - this.min))), this.set(this.grab.raw);
  }
  up() {
    var r, l;
    const n = this.grab;
    this.grab = null, this.kh.t = 15, n && n.moved < 3 && ((l = (r = this.opts).onPress) == null || l.call(r));
  }
  key(n, r) {
    if ((n.key === "Enter" || n.key === " ") && this.opts.onPress)
      return r && !n.repeat && this.opts.onPress(), !0;
    const l = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1 }[n.key];
    return l === void 0 ? !1 : (r ? (this.set(this.value + l * this.step), this.kh.t = 12.5) : this.kh.t = 15, !0);
  }
  show(n, r) {
    this.held || (r != null && (this.now = r), n != null && (this.value = n, this.val.t = n, this.svg.setAttribute("aria-valuenow", n)), this.kick());
  }
  render(n) {
    const r = this.v, l = 7 + this.kh.x, h = this.ang(this.val.x), [b, g] = this.size(92, 92), v = Math.min(b, g) / 92, A = v, T = v, _ = (tt, q, V) => [tt * Math.cos(q) * A, tt * Math.sin(q) * T, V], L = Ce(Ve(46 * v, 72), 0, 7), I = Ce(Ve(22 * v, 64), 7, l), k = Math.min(this.now ?? this.value, this.value), Y = Math.max(this.now ?? this.value, this.value);
    let X = "";
    const z = Math.round((this.max - this.min) / this.tickStep), N = Math.max(1, Math.round(this.major / 2));
    for (let tt = 0; tt <= z; tt++) {
      const q = this.min + tt * this.tickStep, V = $e(this.ang(q)), rt = tt % this.major === 0, ut = rt ? 36.5 : tt % N === 0 ? 34.5 : 33.2, Tt = !this.tint && this.now != null && q >= k && q <= Y && this.value > this.now, dt = this.tint ? 'edge tint" style="stroke:' + this.tint(q) : Tt ? "accent" : "edge";
      X += fa(r, _(30, V, 7), _(this.tint ? 37 : ut, V, 7), dt);
      const M = rt ? this.labelOf(q) : null;
      M != null && M !== "" && (X += ni(r, _(41.5, V, 7), M, 4 * v));
    }
    let et = "";
    for (let tt = 0; tt < 40; tt++) {
      const q = $e(h + tt * 9), V = Math.cos(q), rt = Math.sin(q), ut = 22 * v;
      V * r.V[0] + rt * r.V[1] > 0.12 * Math.hypot(r.V[0], r.V[1]) && (et += fa(r, [ut * V, ut * rt, 9], [ut * V, ut * rt, l - 2.2]));
    }
    this.title && (X += ni(r, _(37, $e(90 - this.yaw.x), 7), this.title, 4.6 * v, { cls: "sel" }));
    const nt = $e(h), pt = Ve(18.5 * v, 64).map(([tt, q]) => [tt, q, l]);
    return Ze(r, L, 0, n) + Ae(r, L, "knob") + `<g class="deco">${X}</g>` + Ze(r, I, 7, n, lo(r, L, 1)) + Ae(r, I, "knob") + `<g class="deco">${et}${Cn(r, pt)}` + (this.tint ? `<path class="swatch" style="fill:${this.tint(this.value)}" d="${on(Ve(8 * v, 40).map(([tt, q]) => r.p([tt, q, l])))}"/>` : "") + `${fa(r, [(this.tint ? 10 : 5) * v * Math.cos(nt), (this.tint ? 10 : 5) * v * Math.sin(nt), l], [15.5 * v * Math.cos(nt), 15.5 * v * Math.sin(nt), l], "edge pointer")}</g>`;
  }
}
class Lg extends An {
  constructor(n, r) {
    super(n, r), this.positions = r.positions, this.index = r.index ?? 0, this.base = [2.45, 200, 196], this.lift = 21, this.A = this.spring(this.positions[this.index].a, 0.22, 0.6), this.ph = this.spring(9, 0.3, 0.55), this.svg.setAttribute("role", "slider"), this.svg.setAttribute("aria-label", r.label), this.paint();
  }
  set(n) {
    this.index = (n + this.positions.length) % this.positions.length, this.A.t = this.positions[this.index].a, this.svg.setAttribute("aria-valuetext", this.positions[this.index].label), this.onChange(this.index);
  }
  angleAt(n) {
    const [r, l] = this.v.ground(n[0], n[1], 12);
    return Math.atan2(l, r) * 180 / Math.PI + this.yaw.x;
  }
  down(n, r) {
    if (n.startsWith("pos-")) {
      this.set(+n.slice(4)), this.ph.t = 7, this.grab = null;
      return;
    }
    this.grab = { last: this.angleAt(r), moved: 0 }, this.ph.t = 6.5;
  }
  drag(n) {
    if (!this.grab) return;
    const r = this.angleAt(n);
    let l = r - this.grab.last;
    l > 180 && (l -= 360), l < -180 && (l += 360), this.grab.last = r, this.grab.moved += Math.abs(l);
    const h = this.positions[0].a, b = this.positions[this.positions.length - 1].a;
    this.A.t = Math.max(h - 8, Math.min(b + 8, this.A.t + l));
  }
  up() {
    if (this.ph.t = 9, !!this.grab) {
      if (this.grab.moved < 4) this.set(this.index + 1);
      else {
        let n = 0;
        this.positions.forEach((r, l) => {
          Math.abs(r.a - this.A.t) < Math.abs(this.positions[n].a - this.A.t) && (n = l);
        }), this.set(n);
      }
      this.grab = null;
    }
  }
  key(n, r) {
    const l = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1, " ": 1, Enter: 1 }[n.key];
    if (l === void 0) return !1;
    if (r) {
      const h = Math.max(0, Math.min(this.positions.length - 1, this.index + l));
      this.set(n.key === " " || n.key === "Enter" ? this.index + 1 : h), this.ph.t = 7;
    } else this.ph.t = 9;
    return !0;
  }
  show(n) {
    this.held || n === this.index || (this.index = n, this.A.t = this.positions[n].a, this.svg.setAttribute("aria-valuetext", this.positions[n].label), this.kick());
  }
  render(n) {
    const r = this.v, l = this.A.x - this.yaw.x, h = 12 + this.ph.x, [b, g] = this.size(92, 92), v = b / 92, A = g / 92, T = Math.min(v, A), _ = Ce(so(b, g, 20 * T), 0, 7), L = Ce(Ve(15 * T, 48), 7, 12), I = _o(Ce([[-12, -5], [16, -5], [24, 0], [16, 5], [-12, 5]].map(([Y, X]) => [Y * T, X * T]), 12, h, !1), Os(l));
    let k = "";
    return this.positions.forEach((Y, X) => {
      const z = $e(Y.a - this.yaw.x), N = X === this.index, et = Math.cos(z), nt = Math.sin(z), pt = Ve(1.7 * T, 20).map(([tt, q]) => [tt + 26.5 * et * v, q + 26.5 * nt * A, 7]);
      k += N ? `<path class="dotfill" d="${on(pt.map(r.p))}"/>` : Cn(r, pt), k += ni(r, [37.5 * et * v, 37.5 * nt * A, 7], Y.label, 5.6 * T, { part: `pos-${X}`, cls: N ? "sel" : "", w: 26 });
    }), Ze(r, _, 0, n) + Ae(r, _) + k + Ze(r, I, 7, n, lo(r, _, 1)) + Ae(r, L, "knob") + Ae(r, I, "knob") + `<g class="deco">${fa(r, Os(l)([6 * T, 0, h]), Os(l)([19 * T, 0, h]))}</g>`;
  }
}
class Tg extends An {
  constructor(n, r) {
    super(n, r), this.on = !!r.on, this.base = [2.4, 206, 214], this.lift = 30, this.phi = this.spring(this.on ? 24 : -24, 0.3, 0.5), this.lid = this.spring(0, 0.16, 0.66), this.svg.setAttribute("role", "switch"), this.svg.setAttribute("aria-label", r.label), this.paint();
  }
  get open() {
    return this.lid.t > 0;
  }
  setLid(n) {
    var r, l;
    this.lid.t = n ? 108 : 0, (l = (r = this.opts).onLid) == null || l.call(r, n);
  }
  flip() {
    this.on = !this.on, this.phi.t = this.on ? 24 : -24, this.svg.setAttribute("aria-checked", this.on), this.onChange(this.on);
  }
  down(n) {
    n === "cover" ? this.setLid(!this.open) : n === "toggle" && this.open && this.flip();
  }
  key(n, r) {
    return n.key === "Escape" ? (r && this.setLid(!1), !0) : n.key !== " " && n.key !== "Enter" ? !1 : (r && !n.repeat && (this.open ? this.flip() : this.setLid(!0)), !0);
  }
  show(n) {
    this.held || (this.on = n, this.phi.t = n ? 24 : -24, this.svg.setAttribute("aria-checked", n), this.kick());
  }
  render(n) {
    const r = this.v, l = 6, h = l - 23, b = 6, [g, v] = this.size(86, 104), A = Math.min(g / 86, v / 104), T = ([q, V, rt]) => [q * A, V * A, 6 + (rt - 6) * A], _ = Ce(so(g, v, 18 * A), 0, 6), L = _o(Ce(Ve(8, 40), 6, 10), (q) => T(Dr(0, l, 0)(q))), I = (q) => T(Dr(0, l, 10)(Wc(this.phi.x)(q))), k = _o(Ce(Ve(2.2, 20), 0, 13.5), I), Y = _o(Ce(Ve(3.8, 24), 12.5, 17.5), I), X = (q) => T(Wc(-this.lid.x, h, b)(q)), z = _o(Ce(so(40, 46, 7), 6, 30), (q) => X(Dr(0, l, 0)(q))), N = Ph(z, r.V);
    let et = "";
    if (N[1]) {
      let q = "";
      for (let rt = -84; rt <= 84; rt += 12) {
        const ut = [[rt - 40, l - 40], [rt - 34, l - 40], [rt + 46, l + 40], [rt + 40, l + 40]].map(([Tt, dt]) => r.p(X([Tt, dt, 30])));
        q += `<path class="level" d="${on(ut)}"/>`;
      }
      const V = `${this.id}s`;
      et += `<clipPath id="${V}"><path d="${lo(r, z, 1)}"/></clipPath><g clip-path="url(#${V})">${q}</g>`;
    }
    N[0] && (et += Cn(r, so(32, 38, 4).map(([q, V]) => X([q, V + l, 6]))));
    const nt = `<g data-part="toggle">${Ae(r, L)}${Ae(r, k)}${Ae(r, Y)}</g>`, pt = `<g data-part="cover">${Ae(r, z)}<g class="deco">${et}</g></g>`, tt = this.lid.x > 45;
    return Ze(r, _, 0, n) + Ae(r, _) + Ze(r, z, 6, n, lo(r, _, 1)) + Ze(r, Y, 6, n, lo(r, _, 1)) + (tt ? pt + nt : nt + pt);
  }
}
class yu extends An {
  constructor(n, r) {
    super(n, r), this.on = !!r.on, this.labels = r.labels || ["On", "Off"], this.base = [3.1, 200, 206], this.lift = 24, this.phi = this.spring(this.on ? -28 : 28, 0.3, 0.45), this.press = this.spring(0, 0.3, 0.55), this.svg.setAttribute("role", "switch"), this.svg.setAttribute("aria-label", r.label), this.svg.setAttribute("aria-checked", this.on), this.paint();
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
  key(n, r) {
    return n.key !== " " && n.key !== "Enter" ? !1 : (r && !n.repeat ? this.down("lever") : r || this.up(), !0);
  }
  render(n) {
    const r = this.v, [l, h] = this.size(64, 84), b = Math.min(l / 64, h / 84), g = ([z, N, et]) => [z * b, N * b, 6 + (et - 6) * b], v = this.press.x * 1.2, A = Ce(so(l, h, 16 * b), 0, 6), T = _o(Ce(Ve(10, 6).map(([z, N]) => [z, N]), 6, 9 - v, !1), (z) => g(Os(30)(z))), _ = _o(Ce(Ve(6.5, 36), 9 - v, 12 - v), g), L = (z) => g(Dr(0, 0, 12 - v)(Wc(this.phi.x)(z))), I = _o(Ce(Ve(2.3, 20), 0, 15), L), k = _o(Ce(Ve(4, 24), 14, 19), L), Y = h / 2 - 13 * b, X = (z, N, et) => ni(r, [0, N, 6], z, (this.opts.textSize || 6) * b, { part: "lever", cls: et ? "sel" : "", w: 30 });
    return Ze(r, A, 0, n) + Ae(r, A) + X(this.labels[0], -Y, this.on) + X(this.labels[1], Y, !this.on) + Ze(r, k, 6, n, lo(r, A, 1)) + Ze(r, I, 6, n, lo(r, A, 1)) + `<g data-part="lever">${Ae(r, T)}${Ae(r, _)}${Ae(r, I)}${Ae(r, k)}</g>`;
  }
}
class Dg extends An {
  constructor(n, r) {
    var l;
    super(n, r), this.rings = { bright: { ...r.bright }, second: r.second ? { ...r.second } : null }, this.active = "bright", this.vals = { bright: this.spring(this.rings.bright.value, 0.35, 0.5), second: this.spring(((l = this.rings.second) == null ? void 0 : l.value) ?? 0, 0.35, 0.5) }, this.knobF = this.spring(this.frac("bright", this.rings.bright.value), 0.3, 0.55), this.kh = this.spring(15, 0.3, 0.55), this.base = [2.6, 200, 194], this.lift = 22, this.svg.setAttribute("role", "slider"), this.label(), this.paint();
  }
  // a ring can run backwards (reverse): Tone goes white to orange, left to right (Matt, 25 Nov)
  frac(n, r) {
    const l = this.rings[n], h = Math.max(0, Math.min(1, (r - l.min) / (l.max - l.min || 1)));
    return l.reverse ? 1 - h : h;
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
    const r = this.rings[this.active], l = Math.max(r.min, Math.min(r.max, Math.round(n / r.step) * r.step));
    this.vals[this.active].t = l, this.knobF.t = this.frac(this.active, l), l !== r.value && (r.value = l, this.label(), this.onChange(this.active, l));
  }
  press() {
    var n, r;
    this.rings.second && (this.active = this.active === "bright" ? "second" : "bright", this.knobF.t = this.frac(this.active, this.rings[this.active].value), this.label(), (r = (n = this.opts).onPress) == null || r.call(n, this.active));
  }
  // the outer ring's kind changed (the Colour / White rocker): its scale and value swap in place
  setSecond(n) {
    this.rings.second = { ...n }, this.vals.second.x = this.vals.second.t = n.value, this.active === "second" && (this.knobF.t = this.frac("second", n.value)), this.label(), this.kick();
  }
  show(n, r) {
    this.held || !this.rings[n] || r == null || (this.rings[n].value = r, this.vals[n].t = r, n === this.active && (this.knobF.t = this.frac(n, r), this.label()), this.kick());
  }
  angleAt(n) {
    const [r, l] = this.v.ground(n[0], n[1], 7 + this.kh.x);
    return Math.atan2(l, r) * 180 / Math.PI;
  }
  down(n, r) {
    this.grab = { last: this.angleAt(r), raw: this.rings[this.active].value, moved: 0 }, this.kh.t = 11.5;
  }
  drag(n) {
    if (!this.grab) return;
    const r = this.angleAt(n), l = this.rings[this.active];
    let h = r - this.grab.last;
    h > 180 && (h -= 360), h < -180 && (h += 360), this.grab.last = r, this.grab.moved += Math.abs(h), this.grab.raw = Math.max(l.min, Math.min(l.max, this.grab.raw + (l.reverse ? -1 : 1) * (h / 270) * (l.max - l.min))), this.set(this.grab.raw);
  }
  up() {
    const n = this.grab;
    this.grab = null, this.kh.t = 15, n && n.moved < 3 && this.press();
  }
  key(n, r) {
    if (n.key === "Enter" || n.key === " ")
      return r && !n.repeat && this.press(), !0;
    const l = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1 }[n.key];
    if (l === void 0) return !1;
    const h = this.rings[this.active];
    return r ? (this.set(h.value + (h.reverse ? -1 : 1) * l * h.step), this.kh.t = 12.5) : this.kh.t = 15, !0;
  }
  render(n) {
    const r = this.v, l = 7 + this.kh.x, [h, b] = this.size(100, 100), g = Math.min(h, b) / 100, v = (rt, ut, Tt) => [rt * g * Math.cos(ut), rt * g * Math.sin(ut), Tt], A = Ce(Ve(50 * g, 80), 0, 7), T = Ce(Ve(19 * g, 64), 7, l), _ = this.rings.bright, L = this.rings.second, I = this.active === "bright";
    let k = "";
    const Y = this.vals.bright.x, X = Math.round((_.max - _.min) / _.tick);
    for (let rt = 0; rt <= X; rt++) {
      const ut = _.min + rt * _.tick, Tt = $e(this.angF(this.frac("bright", ut))), dt = rt % _.major === 0;
      k += fa(r, v(22, Tt, 7), v(dt ? 28.5 : 27, Tt, 7), ut <= Y + 1e-6 && Y > _.min ? "accent" : "edge");
    }
    let z = "";
    if (L) {
      const rt = Math.round((L.max - L.min) / L.tick);
      for (let Tt = 0; Tt <= rt; Tt++) {
        const dt = L.min + Tt * L.tick, M = $e(this.angF(this.frac("second", dt)));
        Tt % L.major, z += fa(r, v(34, M, 7), v(47, M, 7), L.tint ? 'edge tint" style="stroke-width:' + (3.4 * Math.min(1.6, g)).toFixed(2) + ";stroke:" + L.tint(dt) : "edge");
      }
      const ut = $e(this.angF(this.frac("second", this.vals.second.x)));
      z += fa(r, v(32, ut, 7), v(48.5, ut, 7), "edge pointer");
    }
    const N = (rt, ut) => ut ? rt : '<g class="dim">' + rt + "</g>", et = ni(r, v(40, $e(90 - this.yaw.x), 7), (I ? _ : L || _).title, 4.4 * g, { cls: "sel" });
    let nt = "";
    const pt = this.angF(this.knobF.x);
    for (let rt = 0; rt < 40; rt++) {
      const ut = $e(pt + rt * 9), Tt = Math.cos(ut), dt = Math.sin(ut), M = 19 * g;
      Tt * r.V[0] + dt * r.V[1] > 0.12 * Math.hypot(r.V[0], r.V[1]) && (nt += fa(r, [M * Tt, M * dt, 9], [M * Tt, M * dt, l - 2.2]));
    }
    const tt = $e(pt), q = Ve(15.5 * g, 64).map(([rt, ut]) => [rt, ut, l]), V = L != null && L.tint ? `<path class="swatch" style="fill:${L.tint(L.value)}" d="${on(Ve(6.5 * g, 40).map(([rt, ut]) => r.p([rt, ut, l])))}"/>` : "";
    return Ze(r, A, 0, n) + Ae(r, A, "knob") + `<g class="deco">${N(k, I)}${N(z, !I)}${et}</g>` + Ze(r, T, 7, n, lo(r, A, 1)) + Ae(r, T, "knob") + `<g class="deco">${nt}${Cn(r, q)}${V}${fa(r, [(V ? 8 : 4) * g * Math.cos(tt), (V ? 8 : 4) * g * Math.sin(tt), l], [13 * g * Math.cos(tt), 13 * g * Math.sin(tt), l], "edge pointer")}</g>`;
  }
}
const xu = "homecore-density", ku = "homecore-physical", Mu = "homecore-physical-view", Su = "homecore-physical-fit", _u = "homecore-physical-binary", Cu = "homecore-physical-preview-at", ze = {
  get(o) {
    try {
      return localStorage.getItem(o);
    } catch {
      return null;
    }
  },
  set(o, n) {
    try {
      localStorage.setItem(o, n);
    } catch {
    }
  }
}, W = (o) => String(o ?? "").replace(/[&<>"']/g, (n) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[n]), Au = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5"/><path d="M12 19L5 12L12 5"/></svg>', Ac = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 18L9 12L15 6"/></svg>', Lc = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6L18 18"/><path d="M18 6L6 18"/></svg>', As = {
  prev: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6h2v12H6zM9.5 12L18 18V6z"/></svg>',
  next: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16 6h2v12h-2zM6 18l8.5-6L6 6z"/></svg>',
  play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>',
  pause: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 5h4v14H6zM14 5h4v14h-4z"/></svg>'
}, Lu = {
  down: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 11h14v2H5z"/></svg>',
  up: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5h2v6h6v2h-6v6h-2v-6H5v-2h6z"/></svg>'
}, Tu = 1, Eg = 4, Du = 16, Eu = 32, Bg = 128, Pg = 256, Bu = 16384, Pu = 1, Ru = 2, Tc = 4, Hu = 8, Rg = {
  open: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 7l-5 5 5 5"/><path d="M16 7l5 5-5 5"/></svg>',
  stop: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="7" width="10" height="10" rx="2.5" fill="currentColor"/></svg>',
  close: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7l5 5-5 5"/><path d="M21 7l-5 5 5 5"/></svg>'
}, Ou = { curtain: ["mdi:curtains", "mdi:curtains-closed"], blind: ["mdi:roller-shade", "mdi:roller-shade-closed"], venetian: ["mdi:blinds-horizontal", "mdi:blinds-horizontal-closed"] }, Hg = { curtain: "curtains", blind: "blind", venetian: "blinds" }, Cr = {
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
}, Nu = ["covers", "people", "openings", "leaks", "vacuum"], Iu = "homecore_house", Fu = "homecore-house-used", Ar = ["switch", "fan", "input_boolean", "automation"], qu = "homecore-house-look", Og = [["look", "Look"], ["house", "House page"], ["weather", "Weather"]], Ng = [["popup", "Popup"], ["sheet", "Sheet"]], Ig = [["auto", "Automatic"], ["cut", "Cut short"], ["wrap", "Two lines"], ["scroll", "Scroll"]], Fg = [["day", "Daytime 06–22"], ["waking", "Waking 07–23"], ["all", "All day"]], qg = [["bitmap", "Pixel"], ["onebit", "1-bit"], ["smooth", "Smooth"], ["line", "Line"]], Lr = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7,19V17H9V19H7M11,19V17H13V19H11M15,19V17H17V19H15M7,15V13H9V15H7M11,15V13H13V15H11M15,15V13H17V15H15M7,11V9H9V11H7M11,11V9H13V11H11M15,11V9H17V11H15M7,7V5H9V7H7M11,7V5H13V7H11M15,7V5H17V7H15Z"/></svg>', Wg = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16,12A2,2 0 0,1 18,10A2,2 0 0,1 20,12A2,2 0 0,1 18,14A2,2 0 0,1 16,12M10,12A2,2 0 0,1 12,10A2,2 0 0,1 14,12A2,2 0 0,1 12,14A2,2 0 0,1 10,12M4,12A2,2 0 0,1 6,10A2,2 0 0,1 8,12A2,2 0 0,1 6,14A2,2 0 0,1 4,12Z"/></svg>', Vg = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12,9A3,3 0 0,0 9,12A3,3 0 0,0 12,15A3,3 0 0,0 15,12A3,3 0 0,0 12,9M12,17A5,5 0 0,1 7,12A5,5 0 0,1 12,7A5,5 0 0,1 17,12A5,5 0 0,1 12,17M12,4.5C7,4.5 2.73,7.61 1,12C2.73,16.39 7,19.5 12,19.5C17,19.5 21.27,16.39 23,12C21.27,7.61 17,4.5 12,4.5Z"/></svg>', Wu = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11.83,9L15,12.16C15,12.11 15,12.05 15,12A3,3 0 0,0 12,9C11.94,9 11.89,9 11.83,9M7.53,9.8L9.08,11.35C9.03,11.56 9,11.77 9,12A3,3 0 0,0 12,15C12.22,15 12.44,14.97 12.65,14.92L14.2,16.47C13.53,16.8 12.79,17 12,17A5,5 0 0,1 7,12C7,11.21 7.2,10.47 7.53,9.8M2,4.27L4.28,6.55L4.73,7C3.08,8.3 1.78,10 1,12C2.73,16.39 7,19.5 12,19.5C13.55,19.5 15.03,19.2 16.38,18.66L16.81,19.08L19.73,22L21,20.73L3.27,3M12,7A5,5 0 0,1 17,12C17,12.64 16.87,13.26 16.64,13.82L19.57,16.75C21.07,15.5 22.27,13.86 23,12C21.27,7.61 17,4.5 12,4.5C10.6,4.5 9.26,4.75 8,5.2L10.17,7.35C10.74,7.13 11.35,7 12,7Z"/></svg>', Dc = '<svg class="hcBang" viewBox="2 2 20 20" aria-hidden="true"><path d="M11,15H13V17H11V15M11,7H13V13H11V7M12,2C6.47,2 2,6.5 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20Z"/></svg>', Ec = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z"/></svg>', ra = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 13C6.14 13 4.59 14.28 4.14 16H2V18H4.14C4.59 19.72 6.14 21 8 21S11.41 19.72 11.86 18H22V16H11.86C11.41 14.28 9.86 13 8 13M8 19C6.9 19 6 18.1 6 17C6 15.9 6.9 15 8 15S10 15.9 10 17C10 18.1 9.1 19 8 19M19.86 6C19.41 4.28 17.86 3 16 3S12.59 4.28 12.14 6H2V8H12.14C12.59 9.72 14.14 11 16 11S19.41 9.72 19.86 8H22V6H19.86M16 9C14.9 9 14 8.1 14 7C14 5.9 14.9 5 16 5S18 5.9 18 7C18 8.1 17.1 9 16 9Z"/></svg>', Bc = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11,9H13V7H11M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M11,17H13V11H11V17Z"/></svg>', Ls = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z"/></svg>', Pc = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>', Rh = (o) => '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">' + o.map((n) => '<path d="' + n + '"/>').join("") + "</svg>", Ts = Rh(["M12 20H21", "M16.5 3.5C17.33 2.67 18.67 2.67 19.5 3.5C20.33 4.33 20.33 5.67 19.5 6.5L7 19L3 20L4 16L16.5 3.5Z"]), Vu = Rh(["M20 6L9 17L4 12"]), ko = (o, n = "") => '<span class="tfAreaGlyph" data-icon-for="' + W(o || "") + '"' + (n ? ' data-icon-name="' + W(n) + '"' : "") + "></span>", jg = (o) => '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8l2.8 6 6.6.6-5 4.4 1.5 6.5L12 17l-5.9 3.3 1.5-6.5-5-4.4 6.6-.6z" fill="' + (o ? "currentColor" : "none") + '" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>', ju = 1, zu = [["disarmed", "Off", "alarm_disarm", 0], ["armed_home", "Home", "alarm_arm_home", 1], ["armed_away", "Away", "alarm_arm_away", 2], ["armed_night", "Night", "alarm_arm_night", 4]], Gu = { disarmed: "Disarmed", armed_home: "Armed home", armed_away: "Armed away", armed_night: "Armed night", armed_vacation: "Armed vacation", arming: "Arming", pending: "Pending", triggered: "Triggered", disarming: "Disarming" }, Ds = ["door", "window", "garage_door", "opening"], $u = { moisture: ["detected water", "dry"], smoke: ["detected smoke", "clear"], gas: ["detected gas", "clear"], carbon_monoxide: ["detected carbon monoxide", "clear"], safety: ["became unsafe", "safe"] }, Oi = ["light", "climate", "cover", "humidifier", "media_player", "vacuum", "lock", "alarm_control_panel", "valve", "water_heater"], zg = ["light", "switch", "fan", "lock", "cover", "climate", "humidifier", "media_player", "alarm_control_panel", "vacuum", "valve", "binary_sensor"], Gg = 10, $g = 20, Ug = { electricity: "mdi:lightning-bolt", solar: "mdi:solar-power-variant", gas: "mdi:fire", water: "mdi:water" }, Yg = ["living room", "bedroom", "office"];
function Zg(o, { config: n, getHass: r }) {
  var kp, Mp, Sp;
  const l = (t) => o.getElementById(t), h = l("app"), b = n || {}, g = String(b.layout || "").toLowerCase().replace("_", "-") === "test-focus", v = String(b.page || "").toLowerCase() === "overview";
  let A = ze.get(xu) === "1", T = ze.get(ku) === "1", _ = ze.get(Mu) || "front", L = ze.get(Su) || "fill", I = ze.get(_u) || "toggle", k = {};
  const Y = (t) => {
    var e;
    return (e = r()) == null ? void 0 : e.callWS(t);
  }, X = (t, e, a) => Y({ type: "call_service", domain: t, service: e, service_data: a }), z = o.querySelector("#appearancePane .toggleList");
  z && !l("densityToggle") && (z.insertAdjacentHTML(
    "afterbegin",
    '<div class="toggleRow"><div><strong>Show density</strong><div class="status">Each card’s height, and how many readings fit on the screen.</div></div><button class="switch" id="densityToggle" type="button" aria-label="Show density"></button></div>'
  ), l("densityToggle").addEventListener("click", () => {
    A = !A, ze.set(xu, A ? "1" : "0"), dt();
  }));
  const N = [
    ["weather", "Weather", "The forecast under Home.", (t) => t.startsWith("weather.")],
    ["grid", "Energy", "Power from the grid, for Energy.", (t) => t.startsWith("sensor.") && $t(t).device_class === "power" && /^(W|kW)$/.test($t(t).unit_of_measurement || "")],
    ["alarm", "Alarm", "The alarm in the Security popup.", (t) => t.startsWith("alarm_control_panel.")]
  ], et = (t, e, a, i) => '<div class="themeChoice" id="' + t + '" role="group" aria-label="' + e + '">' + i.map(([s, d]) => '<button class="wxLayoutBtn" type="button" aria-pressed="false" ' + a + '="' + s + '">' + d + "</button>").join("") + "</div>", nt = (t, e, a, i) => '<div class="toggleRow"' + (i ? ' id="' + i + '"' : "") + "><div><strong>" + t + "</strong>" + (e ? '<div class="status">' + e + "</div>" : "") + "</div>" + a + "</div>";
  function pt() {
    var J, H;
    if (!g || l("housePane")) return;
    const t = l("settingsView");
    t.querySelector(".settingsTitle").textContent = "HomeCore settings";
    const e = [["look", "Appearance"], ["lights", "Lights"], ["sources", "Sources"], ["sums", "Summaries"], ["phys", "Physical"]], a = (U, ot) => '<div class="houseTab' + (U === "look" ? " active" : "") + '" data-house-pane="' + U + '"><section class="card">' + ot + "</section></div>";
    t.querySelector(".rubberTabs").insertAdjacentHTML("afterend", '<div class="settingsPane active" id="housePane"><div class="tabs rubberTabs houseTabs"><div class="rubberIndicator" aria-hidden="true"></div>' + e.map(([U, ot]) => '<button class="tab segBtn' + (U === "look" ? " active" : "") + '" type="button" data-house-tab="' + U + '">' + ot + "</button>").join("") + "</div>" + // Appearance in groups (Matt, 8 Nov), each one's title inside its card as a card header (Matt, 9 Nov)
    a("look", Og.map(([U, ot]) => '<div class="tfSetGroup"><div class="toggleList" data-look-group="' + U + '"><div class="tfCardTitle">' + ot + "</div></div></div>").join("")) + // Lights as cards by default, with a Cards | Table choice (Matt, 9 Nov)
    a("lights", '<div class="tfLightView"><div class="themeChoice" role="group" aria-label="Show lights as"><button class="wxLayoutBtn" type="button" data-light-view="cards">Cards</button><button class="wxLayoutBtn" type="button" data-light-view="table">Table</button></div></div><p class="note tfTableNote">This is an example of a table. It is not how to control features in lights.</p><div class="metaTableWrap"><table class="metaTable tfLightTable"><thead><tr><th>Light</th><th>Room</th><th>Now</th><th class="metaSwitchCol">Favourite</th><th>Tile</th><th>Pad</th></tr></thead><tbody id="lightRows"></tbody></table></div><div class="tfLightCards" id="lightCards"></div>') + a("phys", '<div class="toggleList" data-phys-list></div>') + a("sources", '<div class="toggleList">' + N.map(([U, ot, Lt]) => nt(ot, Lt, '<select class="settingsSelect" data-source="' + U + '" aria-label="' + ot + '"></select>')).join("") + "</div>") + a("sums", '<div class="toggleList">' + Object.entries(Cr).map(([U, ot]) => nt(ot.name, "", '<button class="switch" type="button" role="switch" data-sum-toggle="' + U + '" aria-label="' + ot.name + ' summary"></button>')).join("") + "</div>") + "</div>");
    const i = (U) => t.querySelector('[data-look-group="' + U + '"]'), s = (U) => U == null ? void 0 : U.closest(".toggleRow");
    [s(t.querySelector(".themeBtn"))].forEach((U) => U && i("look").appendChild(U));
    const d = s(l("densityToggle"));
    d && (d.hidden = !0), [s(l("moreInfoChoice")), s(l("namesChoice"))].forEach((U) => U && i("house").appendChild(U)), i("house").insertAdjacentHTML("beforeend", nt("Lights", "How lights show on the house page.", et("lightsChoice", "Lights", "data-lights", [["tile", "HomeCore tile"], ["dac", "Dual Axis Controller"]]), "lightsRow") + nt("Pad", "What the Dual Axis Controller’s pad sets on its tile.", et("dacPadChoice", "Pad", "data-dac-pad", [["temperature", "Temperature"], ["colour", "Colour"]]), "dacPadRow"));
    const p = t.querySelector("[data-phys-list]");
    p.insertAdjacentHTML("beforeend", nt("Physical controls", "Buttons, rockers, faders, dials and switches you press, drawn in lines, in the more info space.", '<button class="switch" type="button" role="switch" id="physToggle" aria-label="Physical controls"></button>') + nt("Angle", "Where the physical controls are seen from.", et("physViewChoice", "Angle", "data-phys-view", [["iso", "Isometric"], ["three", "Three-quarter"], ["tilted", "Tilted"], ["front", "Front"], ["flat", "Flat"]]), "physViewRow") + nt("Fit", "Keep each control’s drawn size, or stretch it to fill the space.", et("physFitChoice", "Fit", "data-phys-fit", [["drawn", "As drawn"], ["fill", "Fill"]]), "physFitRow") + nt("On and off", "How anything that is only on or off shows: switches, plugs, locks, simple lights and fans.", et("physBinaryChoice", "On and off", "data-phys-binary", [["toggle", "Toggle"], ["rocker", "Rocker"]]), "physBinaryRow"));
    const f = () => {
      const U = l("physToggle");
      U.classList.toggle("on", T), U.setAttribute("aria-checked", String(T)), l("physViewRow").hidden = l("physFitRow").hidden = l("physBinaryRow").hidden = !T, t.querySelectorAll("[data-phys-view]").forEach((ot) => ot.setAttribute("aria-pressed", String(ot.dataset.physView === _))), t.querySelectorAll("[data-phys-fit]").forEach((ot) => ot.setAttribute("aria-pressed", String(ot.dataset.physFit === L))), t.querySelectorAll("[data-phys-binary]").forEach((ot) => ot.setAttribute("aria-pressed", String(ot.dataset.physBinary === I)));
    };
    p.addEventListener("click", (U) => {
      const ot = U.target.closest("#physToggle,[data-phys-view],[data-phys-fit],[data-phys-binary]");
      ot && (ot.id === "physToggle" && (T = !T, ze.set(ku, T ? "1" : "0"), wn.clear()), ot.dataset.physView && (_ = ot.dataset.physView, ze.set(Mu, _), wn.forEach((Lt) => Lt.ctls.forEach((Ht) => Ht.setCamera(_)))), ot.dataset.physFit && (L = ot.dataset.physFit, ze.set(Su, L), wn.forEach((Lt) => Lt.ctls.forEach((Ht) => Ht.setFill(L === "fill")))), ot.dataset.physBinary && (I = ot.dataset.physBinary, ze.set(_u, I), wn.clear()), f(), (ot.id === "physToggle" || ot.dataset.physBinary) && Fa(), S(ot.closest(".toggleRow")));
    }), f();
    let u = null;
    const x = () => {
      !u || u.hidden || (u.classList.remove("in"), setTimeout(() => {
        u.classList.contains("in") || (u.hidden = !0);
      }, 220));
    };
    function C(U, ot) {
      const Lt = u.offsetWidth, Ht = u.offsetHeight;
      u.style.left = Math.max(8, Math.min(window.innerWidth - Lt - 8, U)) + "px", u.style.top = Math.max(8, Math.min(window.innerHeight - Ht - 8, ot)) + "px", u.classList.add("placed");
    }
    function S(U) {
      const ot = o.querySelector("#app");
      if (!ot) return;
      if (!u) {
        u = document.createElement("div"), u.className = "tfPhysPreview", u.hidden = !0, u.setAttribute("role", "dialog"), u.setAttribute("aria-label", "Physical controls preview"), u.innerHTML = '<div class="tfPhysPreviewHead" title="Drag to move"><span class="tfPhysGrip" aria-hidden="true"></span><span class="activityTitle">Preview</span><button class="tfBack" type="button" data-preview-close aria-label="Close preview">' + Lc + '</button></div><div class="tfPhysPreviewRow"></div><div class="tfPhysPreviewNote">Off: popups show their usual controls.</div>', ot.appendChild(u), u.querySelector("[data-preview-close]").addEventListener("click", x);
        const ht = u.querySelector(".tfPhysPreviewHead");
        ht.addEventListener("pointerdown", (St) => {
          if (St.button > 0 || St.target.closest("button")) return;
          St.preventDefault();
          const Yt = u.getBoundingClientRect(), ne = St.clientX - Yt.left, ge = St.clientY - Yt.top;
          try {
            ht.setPointerCapture(St.pointerId);
          } catch {
          }
          u.classList.add("dragging");
          const Se = (Wa) => C(Wa.clientX - ne, Wa.clientY - ge), no = () => {
            ht.removeEventListener("pointermove", Se), ht.removeEventListener("pointerup", no), ht.removeEventListener("pointercancel", no), u.classList.remove("dragging");
            const Wa = u.getBoundingClientRect();
            ze.set(Cu, JSON.stringify([Math.round(Wa.left), Math.round(Wa.top)]));
          };
          ht.addEventListener("pointermove", Se), ht.addEventListener("pointerup", no), ht.addEventListener("pointercancel", no);
        }), window.addEventListener("resize", () => {
          if (u.classList.contains("placed")) {
            const St = u.getBoundingClientRect();
            C(St.left, St.top);
          }
        });
      }
      const Lt = (() => {
        try {
          return JSON.parse(ze.get(Cu) || "null");
        } catch {
          return null;
        }
      })(), Ht = u.querySelector(".tfPhysPreviewRow");
      if (u.dataset.binary !== I) {
        u.dataset.binary = I;
        const ht = [[I === "rocker" ? "Rocker" : "Toggle", "Switch"], ["Fader", "Light"], ["Dial", "Thermostat"]];
        Ht.innerHTML = ht.map(([, ne]) => '<div class="tfPhysPreviewCell"><div class="tfMoreSpace tfPhys"></div><span>' + ne + "</span></div>").join("");
        const St = Ht.querySelectorAll(".tfPhys"), Yt = { camera: _, fill: L === "fill" };
        u.ctls = [
          I === "rocker" ? new Cc(St[0], { ...Yt, on: !0, label: "Sample switch" }) : new yu(St[0], { ...Yt, on: !0, label: "Sample switch" }),
          ...rp(St[1], { ...Yt, label: "Sample light" }, null, () => {
          }).ctls,
          new vu(St[2], { ...Yt, value: 21.5, now: 19.5, min: 10, max: 30, label: "Sample thermostat target" })
        ];
      } else u.ctls.forEach((ht) => {
        ht.setCamera(_), ht.setFill(L === "fill");
      });
      u.classList.toggle("off", !T), u.hidden && (u.hidden = !1, Lt && C(Lt[0], Lt[1]), u.offsetWidth), u.classList.add("in"), (U && !u.classList.contains("placed") ? U.getBoundingClientRect().bottom - (u.getBoundingClientRect().top - 16) : 0) > 0 && U.scrollIntoView({ block: "center", behavior: Ge() ? "instant" : "smooth" });
    }
    ["#homeNav", "#settingsBack", "#tvNav"].forEach((U) => {
      var ot;
      return (ot = o.querySelector(U)) == null ? void 0 : ot.addEventListener("click", x);
    }), [s(l("hoursChoice")), s(l("wxStyleChoice"))].forEach((U) => U && i("weather").appendChild(U));
    const E = l("housePane"), B = E.querySelector(".houseTabs"), F = B.querySelector(".rubberIndicator"), P = "homecore-light-view", j = (U) => {
      E.classList.toggle("tfLightCardsOn", U === "cards"), E.querySelectorAll("[data-light-view]").forEach((ot) => ot.setAttribute("aria-pressed", String(ot.dataset.lightView === U))), ze.set(P, U);
    };
    j(ze.get(P) === "table" ? "table" : "cards"), E.querySelector(".tfLightView").addEventListener("click", (U) => {
      const ot = U.target.closest("[data-light-view]");
      ot && j(ot.dataset.lightView);
    }), new ResizeObserver(() => q()).observe(E), (H = (J = document.fonts) == null ? void 0 : J.ready) == null || H.then(() => q());
    const D = (U) => {
      const ot = B.querySelector(".tab.active");
      F.style.transition = "none", U ? Rs(F, F.offsetLeft, F.offsetWidth, ot.offsetLeft, ot.offsetWidth) : (F.style.left = ot.offsetLeft + "px", F.style.width = ot.offsetWidth + "px");
    };
    new ResizeObserver(() => D(!1)).observe(B), E.addEventListener("click", (U) => {
      const ot = U.target.closest("[data-house-tab]");
      if (ot) {
        B.querySelectorAll(".tab").forEach((ht) => ht.classList.toggle("active", ht === ot)), E.querySelectorAll(".houseTab").forEach((ht) => ht.classList.toggle("active", ht.dataset.housePane === ot.dataset.houseTab)), ot.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "smooth" }), D(!0), q();
        return;
      }
      const Lt = U.target.closest("[data-light-fav]");
      if (Lt) {
        zc(Lt.dataset.lightFav);
        return;
      }
      const Ht = U.target.closest("[data-light-pick]");
      if (Ht) {
        const [ht, St] = Ht.dataset.lightPick.split("|"), Yt = { ...Xt[ht] };
        Ht.dataset.v ? Yt[St] = Ht.dataset.v : delete Yt[St], Xt[ht] = Yt, Ao(), [...na.keys()].filter((ne) => ne.endsWith(":" + St)).forEach((ne) => na.delete(ne)), Fa();
        return;
      }
      const Bt = U.target.closest("[data-lights],[data-dac-pad],[data-sum-toggle]");
      if (!(!Bt || Bt.disabled)) {
        if (Bt.dataset.lights && (Xt.lights = Bt.dataset.lights), Bt.dataset.dacPad && (Xt.dacPad = Bt.dataset.dacPad), (Bt.dataset.lights || Bt.dataset.dacPad) && (Ao(), na.clear()), Bt.dataset.sumToggle) {
          const ht = Bt.dataset.sumToggle, St = new Set(kt.hiddenSums || []);
          St.has(ht) ? St.delete(ht) : St.add(ht), kt = { ...kt, hiddenSums: [...St] }, Ba();
        }
        Fa();
      }
    }), E.addEventListener("change", (U) => {
      const ot = U.target;
      ot.dataset.source && (kt = { ...kt, sources: { ...kt.sources || {}, [ot.dataset.source]: ot.value || void 0 } }, Ba());
      const Lt = ot.dataset.lightStyle || ot.dataset.lightPad;
      if (Lt) {
        const Ht = ot.dataset.lightStyle ? "lightStyles" : "lightPads", Bt = { ...Xt[Ht] };
        ot.value ? Bt[Lt] = ot.value : delete Bt[Lt], Xt[Ht] = Bt, Ao(), [...na.keys()].filter((ht) => ht.endsWith(":" + Lt)).forEach((ht) => na.delete(ht));
      }
      Fa();
    });
  }
  function tt() {
    var S, E;
    nr() && un();
    const t = l("housePane");
    if (!t) return;
    const e = !!customElements.get(Ja);
    t.querySelectorAll("[data-lights]").forEach((B) => B.setAttribute("aria-pressed", String(B.dataset.lights === Xt.lights))), l("lightsRow").querySelector(".status").textContent = e || !nr() ? "How lights show on the house page." : Qa === "failed" ? "The Dual Axis Controller didn't load. Check the connection, or install it from HACS." : "Getting the Dual Axis Controller…", t.querySelectorAll("[data-dac-pad]").forEach((B) => B.setAttribute("aria-pressed", String(B.dataset.dacPad === Xt.dacPad))), l("dacPadRow").hidden = !nr();
    for (const B of t.querySelectorAll("[data-source]")) {
      if (B === o.activeElement) continue;
      const [F] = N.find(([j]) => j === B.dataset.source), P = Object.keys(k).filter(N.find(([j]) => j === F)[3]).sort((j, D) => xt(j).localeCompare(xt(D)));
      B.dataset.sig !== P.join(",") && (B.innerHTML = '<option value="">Automatic</option>' + P.map((j) => '<option value="' + W(j) + '">' + W(xt(j)) + "</option>").join(""), B.dataset.sig = P.join(",")), B.value = P.includes((S = kt.sources) == null ? void 0 : S[F]) ? kt.sources[F] : "";
    }
    t.querySelectorAll("[data-sum-toggle]").forEach((B) => {
      const F = !(kt.hiddenSums || []).includes(B.dataset.sumToggle);
      B.classList.toggle("on", F), B.setAttribute("aria-checked", String(F));
    });
    const a = l("lightRows"), i = l("lightCards"), s = o.activeElement, d = a != null && a.contains(s) || i != null && i.contains(s) ? s : null;
    if (!a || d != null && d.matches("select")) {
      q();
      return;
    }
    const p = new Set(Le()), f = (B, F, P, j) => '<option value="' + B + '"' + (B === P ? " selected" : "") + ">" + F + "</option>", u = Object.keys(k).filter((B) => B.startsWith("light.")).sort((B, F) => !Me.get(B) - !Me.get(F) || (Me.get(B) || "").localeCompare(Me.get(F) || "") || xt(B).localeCompare(xt(F))).map((B) => {
      const F = Xt.lightStyles[B] || "", P = Xt.lightPads[B] || "", j = p.has(B), D = W(xt(B));
      return "<tr><td><strong>" + D + "</strong></td><td>" + W(Me.get(B) || "—") + "</td><td>" + W(Ie(B)) + '</td><td class="metaSwitchCol"><button class="switch' + (j ? " on" : "") + '" type="button" role="switch" aria-checked="' + j + '" data-light-fav="' + W(B) + '" aria-label="' + D + ' is a favourite"></button></td><td><select class="settingsSelect" data-light-style="' + W(B) + '" aria-label="' + D + ' tile">' + f("", "Default", F) + f("tile", "HomeCore tile", F) + f("dac", "Dual Axis Controller", F) + '</select></td><td><select class="settingsSelect" data-light-pad="' + W(B) + '" aria-label="' + D + ' pad"' + (On(B) ? "" : " disabled") + ">" + f("", "Default", P) + f("temperature", "Temperature", P) + f("colour", "Colour", P) + "</select></td></tr>";
    }).join(""), x = (B, F, P, j, D) => '<div class="themeChoice" role="group" aria-label="' + P + '">' + j.map(([J, H]) => '<button class="wxLayoutBtn" type="button" aria-pressed="' + (J === D) + '" data-light-pick="' + B + "|" + W(F) + '" data-v="' + J + '">' + H + "</button>").join("") + "</div>", C = Object.keys(k).filter((B) => B.startsWith("light.")).sort((B, F) => !Me.get(B) - !Me.get(F) || (Me.get(B) || "").localeCompare(Me.get(F) || "") || xt(B).localeCompare(xt(F))).map((B) => {
      const F = p.has(B), P = W(xt(B)), j = [Me.get(B), Ie(B)].filter(Boolean).map(W).join(" · ");
      return '<div class="toggleList"><div class="toggleRow"><div><strong>' + P + '</strong><div class="status">' + j + "</div></div></div>" + nt("Favourite", "", '<button class="switch' + (F ? " on" : "") + '" type="button" role="switch" aria-checked="' + F + '" data-light-fav="' + W(B) + '" aria-label="' + P + ' is a favourite"></button>') + nt("Tile", "", x("lightStyles", B, P + " tile", [["", "Default"], ["tile", "HomeCore tile"], ["dac", "Dual Axis Controller"]], Xt.lightStyles[B] || "")) + (On(B) ? nt("Pad", "", x("lightPads", B, P + " pad", [["", "Default"], ["temperature", "Temperature"], ["colour", "Colour"]], Xt.lightPads[B] || "")) : "") + "</div>";
    }).join("");
    a.dataset.html !== u && (a.innerHTML = u, a.dataset.html = u), i.dataset.html !== C && (i.innerHTML = C, i.dataset.html = C), d != null && d.dataset.lightFav && ((E = (i.contains(d) ? i : a).querySelector('[data-light-fav="' + CSS.escape(d.dataset.lightFav) + '"]')) == null || E.focus({ preventScroll: !0 })), q();
  }
  function q() {
    var e, a, i;
    const t = l("housePane");
    if (t)
      for (const s of t.querySelectorAll(".themeChoice")) {
        const d = [...s.querySelectorAll("button")];
        let p = (e = s.nextElementSibling) != null && e.classList.contains("tfChoiceList") ? s.nextElementSibling : null;
        if (!p) {
          p = document.createElement("select"), p.className = "settingsSelect tfChoiceList", p.setAttribute("aria-label", s.getAttribute("aria-label") || ((i = (a = s.closest(".toggleRow")) == null ? void 0 : a.querySelector("strong")) == null ? void 0 : i.textContent) || ""), p.addEventListener("change", () => {
            var S;
            return (S = d[Number(p.value)]) == null ? void 0 : S.click();
          }), s.after(p);
          const C = () => {
            p.innerHTML = d.map((E, B) => '<option value="' + B + '"' + (E.disabled ? " disabled" : "") + ">" + W(E.textContent) + "</option>").join("");
            const S = d.findIndex((E) => E.getAttribute("aria-pressed") === "true" || E.classList.contains("active"));
            S >= 0 && (p.value = String(S));
          };
          new MutationObserver(C).observe(s, { subtree: !0, attributes: !0, attributeFilter: ["aria-pressed", "class", "disabled"] }), C();
        }
        const f = (C) => {
          s.hidden !== !C && (s.hidden = !C), p.hidden !== C && (p.hidden = C);
        };
        if (d.length > 3) {
          f(!1);
          continue;
        }
        if (!s.getClientRects().length && !p.getClientRects().length) {
          p.dataset.fit || f(!0);
          continue;
        }
        const u = s.hidden;
        s.hidden = !1;
        const x = d.every((C) => C.scrollWidth <= C.clientWidth + 1);
        s.hidden = u, f(x), p.dataset.fit = "1";
      }
  }
  const V = document.createElement("div");
  V.className = "densityBadge", V.setAttribute("aria-live", "polite"), V.hidden = !0, h.appendChild(V);
  let rt = 0;
  function ut() {
    if (!A) return;
    const t = l("homeView"), e = (d) => d.offsetParent !== null && !d.closest("[hidden]");
    t.querySelectorAll(":scope .card, :scope .tfAction").forEach((d) => {
      e(d) && (d.dataset.h = Math.round(d.getBoundingClientRect().height) + " px");
    });
    const a = [...t.querySelectorAll(".activityRow, .tfAction, .wxNow")].filter(e), i = window.innerHeight, s = a.filter((d) => {
      const p = d.getBoundingClientRect();
      return p.height > 0 && p.top >= 0 && p.bottom <= i + 0.5;
    }).length;
    V.hidden = !t.classList.contains("active"), V.innerHTML = "<b>" + s + "</b><small>of " + a.length + " readings on screen</small>";
  }
  const Tt = () => {
    A && requestAnimationFrame(ut);
  };
  function dt() {
    var t;
    h.classList.toggle("showDensity", A), (t = l("densityToggle")) == null || t.classList.toggle("on", A), V.hidden = !A, clearInterval(rt), A && (rt = setInterval(ut, 1e3), ut());
  }
  window.addEventListener("scroll", Tt, { capture: !0, passive: !0 }), window.addEventListener("resize", Tt, { passive: !0 });
  const M = o.querySelector("#homeView .grid"), It = document.createElement("style");
  o.appendChild(It);
  const Z = new ResizeObserver(() => bt()), lt = /* @__PURE__ */ new Set(), ct = (t) => {
    const e = t.getBoundingClientRect().height;
    return Math.abs(e - t.offsetHeight) < 1 ? e : t.offsetHeight;
  };
  function bt() {
    const t = h.classList.contains("tfAreaOpen") && !h.classList.contains("tfWeatherOpen");
    if (M.classList.toggle("tfStack", t), lt.forEach((u) => {
      (!t || !u.isConnected) && (Z.unobserve(u), lt.delete(u));
    }), !t) {
      It.textContent = "";
      return;
    }
    const e = getComputedStyle(M), a = parseFloat(e.columnGap) || 0, i = e.gridTemplateColumns.split(" ").length, s = [...M.children].filter((u) => u.dataset.k && u.offsetParent);
    It.disabled = !0;
    const d = s.map((u) => {
      const x = getComputedStyle(u), C = /span (\d+)/.exec(x.gridColumnStart + " " + x.gridColumnEnd);
      return Math.min(i, C ? +C[1] : x.gridColumnEnd === "-1" ? i : 1);
    });
    It.disabled = !1;
    let p = 0;
    const f = s.map((u, x) => {
      lt.has(u) || (lt.add(u), Z.observe(u));
      const C = d[x];
      p + C > i && (p = 0);
      const S = p + 1;
      return p = (p + C) % i, '#homeView .grid.tfStack>[data-k="' + CSS.escape(u.dataset.k) + '"]{grid-column:' + S + " / span " + C + ";grid-row-end:span " + Math.max(1, Math.ceil(ct(u) + a)) + "}";
    }).join(`
`);
    It.textContent !== f && (It.textContent = f);
  }
  new MutationObserver(bt).observe(M, { childList: !0 }), new MutationObserver(bt).observe(h, { attributes: !0, attributeFilter: ["class"] });
  let gt = null, it = null, O = null;
  const vt = /* @__PURE__ */ new Map(), Mt = /* @__PURE__ */ new Map(), jt = /* @__PURE__ */ new Map(), ee = /* @__PURE__ */ new Set(), je = /* @__PURE__ */ new Map(), ma = (t) => je.set(t, (je.get(t) || 0) + 1), nn = () => [.../* @__PURE__ */ new Set([...jt.keys(), ...ee])];
  let Da = !1, Co = 0;
  const ii = 6;
  let Ea = null;
  const Ft = /* @__PURE__ */ new Map(), re = /* @__PURE__ */ new Map(), Wi = /* @__PURE__ */ new Map();
  let kt = { favourites: null }, Ln = {}, Vi = {}, Pr = [], ri = null;
  const Tn = (() => {
    try {
      return JSON.parse(ze.get(Fu)) || {};
    } catch {
      return {};
    }
  })();
  let Me = /* @__PURE__ */ new Map(), Rr = 0;
  function Ba() {
    clearTimeout(Rr), Rr = setTimeout(() => Promise.resolve(Y({ type: "frontend/set_user_data", key: Iu, value: kt })).catch(() => {
    }), 400);
  }
  const Xt = (() => {
    let t = {};
    try {
      t = JSON.parse(ze.get(qu)) || {};
    } catch {
    }
    const e = (a, i) => Object.fromEntries(Object.entries(a || {}).filter(([, s]) => i.includes(s)));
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
  })(), Ao = () => ze.set(qu, JSON.stringify(Xt)), ji = () => {
    h.dataset.more = Xt.more, h.dataset.names = Xt.names, Vl();
  };
  g && z && !l("moreInfoChoice") && (l("densityToggle").closest(".toggleRow").insertAdjacentHTML(
    "afterend",
    '<div class="toggleRow"><div><strong>More info</strong><div class="status">How a device opens on the house page.</div></div><div class="themeChoice" id="moreInfoChoice" role="group" aria-label="More info">' + Ng.map(([t, e]) => '<button class="wxLayoutBtn" type="button" aria-pressed="' + (Xt.more === t) + '" data-more-style="' + t + '">' + e + "</button>").join("") + "</div></div>"
  ), l("moreInfoChoice").addEventListener("click", (t) => {
    const e = t.target.closest("[data-more-style]");
    e && (Xt.more = e.dataset.moreStyle, Ao(), ji(), l("moreInfoChoice").querySelectorAll("[data-more-style]").forEach((a) => a.setAttribute("aria-pressed", String(a === e))));
  }), l("moreInfoChoice").closest(".toggleRow").insertAdjacentHTML(
    "afterend",
    '<div class="toggleRow"><div><strong>Long names</strong><div class="status">How a name or state too long for its space shows.</div></div><div class="themeChoice" id="namesChoice" role="group" aria-label="Long names">' + Ig.map(([t, e]) => '<button class="wxLayoutBtn" type="button" aria-pressed="' + (Xt.names === t) + '" data-names-style="' + t + '">' + e + "</button>").join("") + "</div></div>"
  ), l("namesChoice").addEventListener("click", (t) => {
    const e = t.target.closest("[data-names-style]");
    e && (Xt.names = e.dataset.namesStyle, Xt.namesPicked = !0, Ao(), ji(), l("namesChoice").querySelectorAll("[data-names-style]").forEach((a) => a.setAttribute("aria-pressed", String(a === e))));
  }), l("namesChoice").closest(".toggleRow").insertAdjacentHTML(
    "afterend",
    '<div class="toggleRow"><div><strong>Next hours</strong><div class="status">The hours each day shows on the Weather page.</div></div><div class="themeChoice" id="hoursChoice" role="group" aria-label="Next hours">' + Fg.map(([t, e]) => '<button class="wxLayoutBtn" type="button" aria-pressed="' + (Xt.hoursWindow === t) + '" data-hours-window="' + t + '">' + e + "</button>").join("") + "</div></div>"
  ), l("hoursChoice").addEventListener("click", (t) => {
    const e = t.target.closest("[data-hours-window]");
    e && (Xt.hoursWindow = e.dataset.hoursWindow, Ao(), Ee == null || Ee.refresh(), l("hoursChoice").querySelectorAll("[data-hours-window]").forEach((a) => a.setAttribute("aria-pressed", String(a === e))));
  }), l("hoursChoice").closest(".toggleRow").insertAdjacentHTML(
    "afterend",
    '<div class="toggleRow"><div><strong>Weather art</strong><div class="status">How the weather and the sky are drawn.</div></div><div class="themeChoice" id="wxStyleChoice" role="group" aria-label="Weather art">' + qg.map(([t, e]) => '<button class="wxLayoutBtn" type="button" aria-pressed="' + (Xt.wxStyle === t) + '" data-wx-style="' + t + '">' + e + "</button>").join("") + "</div></div>"
  ), l("wxStyleChoice").addEventListener("click", (t) => {
    const e = t.target.closest("[data-wx-style]");
    e && (Xt.wxStyle = e.dataset.wxStyle, Ao(), Ee == null || Ee.setStyle(Xt.wxStyle), Be == null || Be.forEach((a) => a.setStyle(Xt.wxStyle)), l("wxStyleChoice").querySelectorAll("[data-wx-style]").forEach((a) => a.setAttribute("aria-pressed", String(a === e))));
  })), pt();
  let zt = { rooms: [], vacuums: [], homeVacuums: [], grid: null, security: { alarms: [], locks: [], openings: [] } };
  const Sa = /* @__PURE__ */ new Map();
  let Hr = "";
  const Or = g ? Qm({ onChange: () => Re() }) : null;
  g && h.classList.add("house");
  const Pa = Object.assign(document.createElement("div"), { className: "tfBento" });
  let Ee = null, Nr = null, Dn = !1;
  function zi(t) {
    const e = mn();
    if (h.classList.toggle("houseBento", !!e), Ee && (Nr !== e || t == null) && (Ee.destroy(), Ee = null), !e || t == null) {
      Pa.remove();
      return;
    }
    Pa.isConnected || M.append(Pa), Pa.style.order = t, !Ee && !Dn && (Ee = uu(Pa, { getHass: r, entityId: e, style: Xt.wxStyle, hoursWindow: () => Xt.hoursWindow, radarSource: Ui }), Nr = e);
  }
  const Gi = [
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
  ], $i = Gi.map(([t]) => t), rn = ["aq", "pollen", "radar", "hourly", "sun", "moon", "uv", "humidity", "pressure", "wind", "visibility"], Vs = { hourly: 2 }, po = Object.fromEntries(Gi.map(([t]) => [t, Object.assign(document.createElement("div"), { className: "tfDashBento tfDash-" + t })]));
  let Be = null, si = null;
  function Lo(t) {
    const e = mn();
    Be && si !== e && (Be.forEach((a) => a.destroy()), Be = null), Object.values(po).forEach((a) => e ? !a.isConnected && M.append(a) : a.remove()), e && !Be && !Dn && (Be = /* @__PURE__ */ new Map(), si = e), Ir();
  }
  const Ui = () => {
    var t;
    return ((t = de().opts.radar) == null ? void 0 : t.source) || "rainviewer";
  }, js = () => [["rainviewer", "RainViewer"], ...Object.values(k).filter((t) => t.entity_id.startsWith("camera.")).sort((t, e) => xt(t.entity_id).localeCompare(xt(e.entity_id))).map((t) => ["camera:" + t.entity_id, xt(t.entity_id)])];
  function Ir() {
    if (!Be || Dn) return;
    const t = new Set(de().hidden);
    Gi.forEach(([e, a]) => {
      Be.has(e) || t.has(e) && !(ae != null && ae.fromTray && ae.key === e) || Be.set(e, uu(po[e], { getHass: r, entityId: si, style: Xt.wxStyle, cards: a, onOpen: e === "wx" ? () => Nl("weather") : void 0, radarSource: Ui }));
    });
  }
  const $t = (t) => {
    var e;
    return ((e = k[t]) == null ? void 0 : e.attributes) || {};
  }, xt = (t) => $t(t).friendly_name || t, we = (t, e) => ro(t) || (Number($t(t).supported_features) & e) === e, Gt = (t) => {
    const e = String(t ?? "").replace(/_/g, " ");
    return e.charAt(0).toUpperCase() + e.slice(1);
  }, qe = (t, e = 1) => Number(t).toLocaleString(void 0, { minimumFractionDigits: e, maximumFractionDigits: e }), Ya = (t) => (t == null ? void 0 : t.state) === "on" ? t.attributes.brightness != null ? Math.max(1, Math.round(t.attributes.brightness / 2.55)) : 100 : 0, En = (t) => $t(t).supported_color_modes || [], zs = (t, e) => [5, 3, 1].map((a) => {
    const i = (a + t / 60) % 6;
    return 255 * (1 - e / 100 * Math.max(0, Math.min(i, 4 - i, 1)));
  }), Yi = (t) => (t /= 255, t <= 0.03928 ? t / 12.92 : Math.pow((t + 0.055) / 1.055, 2.4)), Fr = (t) => 0.2126 * Yi(t[0]) + 0.7152 * Yi(t[1]) + 0.0722 * Yi(t[2]), Gs = (t, e) => {
    const a = Fr(t), i = Fr(e);
    return (Math.max(a, i) + 0.05) / (Math.min(a, i) + 0.05);
  }, $s = 0.55, To = ["hs", "xy", "rgb", "rgbw", "rgbww"], qr = (t) => {
    const e = $t(t), a = To.includes(e.color_mode);
    return (a && e.rgb_color ? e.rgb_color : a && e.hs_color ? zs(...e.hs_color) : [255, 170, 0]).map((i) => Math.round(Math.max(0, Math.min(255, i))));
  }, Do = { heat: [255, 111, 34], cool: [33, 150, 243], heat_cool: [255, 193, 7], auto: [76, 175, 80], dry: [255, 152, 0], fan_only: [0, 188, 212] };
  function Eo(t) {
    var i;
    const e = t.split(".")[0], a = (i = k[t]) == null ? void 0 : i.state;
    return !a || a === "unavailable" || a === "unknown" ? null : e === "light" ? a === "on" ? qr(t) : null : e === "climate" ? Do[a] || null : e === "cover" ? a !== "closed" ? [146, 107, 199] : null : e === "lock" ? a !== "locked" ? [244, 67, 54] : null : e === "media_player" ? ["playing", "paused", "on", "buffering"].includes(a) ? [3, 169, 244] : null : e === "humidifier" || e === "valve" ? ["on", "open", "opening", "closing"].includes(a) ? [33, 150, 243] : null : e === "vacuum" ? ["cleaning", "returning"].includes(a) ? [0, 150, 136] : null : e === "alarm_control_panel" ? a !== "disarmed" && a !== "triggered" ? [76, 175, 80] : null : e === "fan" ? a === "on" ? [0, 188, 212] : null : (e === "switch" || e === "input_boolean") && a === "on" ? [255, 193, 7] : null;
  }
  function li(t, e, a = !1) {
    const [i, s, d] = t.map((F) => F / 255), p = Math.max(i, s, d), f = Math.min(i, s, d), u = p - f, x = u ? (p === i ? (s - d) / u + (s < d ? 6 : 0) : p === s ? (d - i) / u + 2 : (i - s) / u + 4) * 60 : 0, C = (p + f) / 2, S = u ? u / (1 - Math.abs(2 * C - 1)) : 0, E = u < 0.1 ? Math.min(S, 0.25) : 1, B = (F) => {
      const P = (D) => (D + x / 30) % 12, j = E * Math.min(F, 1 - F);
      return [0, 8, 4].map((D) => Math.round(255 * (F - j * Math.max(-1, Math.min(P(D) - 3, 9 - P(D), 1)))));
    };
    for (let F = 0.5; a ? F < 0.96 : F > 0.04; F += a ? 0.01 : -0.01) {
      const P = B(F);
      if (Gs(P, e) >= 3) return "rgb(" + P.join(",") + ")";
    }
    return a ? "#ffffff" : "#26221e";
  }
  const Za = (t) => {
    const e = [1, 3, 5].map((a) => parseInt(t.slice(a, a + 2), 16));
    return Math.max(...e) - Math.min(...e) < 26 ? "" : ";--sum-d:" + li(e, [58, 58, 58], !0) + ";--sum-l:" + li(e, [230, 230, 230]);
  }, ci = { d: ["#ffb894", "#d2b4ff", "#9dcbff"], l: ["#f0946a", "#b48ae6", "#6fa8e8"] }, Wr = () => [0, 1, 2].map((t) => "--g" + t + "-d:" + ci.d[t] + ";--g" + t + "-l:" + ci.l[t]).join(";"), Us = '<svg class="tfGradDefs" aria-hidden="true" focusable="false"><defs><linearGradient id="hcClimateGrad" x1="0" y1="0" x2="0" y2="1">' + [0.15, 0.5, 0.85].map((t, e) => '<stop offset="' + t + '" style="stop-color:var(--g' + e + ')"/>').join("") + "</linearGradient></defs></svg>", uo = (t) => {
    const e = t.map((a) => Math.round(a + (255 - a) * $s));
    return "--light-soft:rgb(" + e.join(",") + ");--light-ink:" + li(t, e);
  }, di = (t) => uo(qr(t)), Bo = (t) => {
    const e = Eo(t);
    return e ? ' data-light style="' + uo(e) + '"' : "";
  }, Po = (t) => {
    const e = En(t);
    return e.length ? e.some((a) => a !== "onoff") : $t(t).brightness != null;
  }, sn = (t) => [$t(t).min_color_temp_kelvin || 2e3, $t(t).max_color_temp_kelvin || 6500], ho = (t) => new Date(t).toLocaleTimeString(void 0, { hour: "2-digit", minute: "2-digit" });
  function Ys(t) {
    const e = Math.max(1, Math.round((Date.now() - t) / 1e3));
    if (e < 10) return "Just now";
    if (e < 60) return e + " seconds ago";
    const a = Math.round(e / 60);
    if (a < 60) return a + (a === 1 ? " minute ago" : " minutes ago");
    const i = Math.round(a / 60);
    if (i < 24) return i + (i === 1 ? " hour ago" : " hours ago");
    const s = Math.round(i / 24);
    return s + (s === 1 ? " day ago" : " days ago");
  }
  const Ka = (t) => {
    var e;
    return $t(t).current_position ?? (((e = k[t]) == null ? void 0 : e.state) === "closed" ? 0 : 100);
  }, Bn = (t) => {
    var e;
    return m("pos", t, ((e = Ft.get(t)) == null ? void 0 : e.pos) ?? Ka(t));
  }, Zi = (t) => {
    var e;
    return m("tilt", t, ((e = Ft.get(t)) == null ? void 0 : e.tilt) ?? $t(t).current_tilt_position);
  };
  function Ie(t) {
    var p;
    const e = k[t];
    if (!e) return "Not found";
    if (e.state === "unavailable") return "Unavailable";
    const a = e.attributes, i = t.split(".")[0];
    if (i === "light") {
      if (e.state !== "on") return "Off";
      const f = a.color_temp_kelvin;
      return (Po(t) ? Ya(e) + "%" : "On") + (a.color_mode === "color_temp" && f ? " · " + Number(f).toLocaleString() + "k" : To.includes(a.color_mode) ? " · Colour" : "");
    }
    if (i === "climate") return (e.state === "off" ? "Off" : Gt(a.hvac_action || e.state)) + " · " + qe(a.current_temperature) + " °C now";
    if (i === "cover") {
      const f = Ka(t), u = a.current_tilt_position;
      return e.state === "opening" || e.state === "closing" ? Gt(e.state) + " - " + f + "%" : (f <= 0 ? "Closed" : f >= 100 ? "Open" : "Partially open") + (u > 0 && u < 100 ? " · tilted" : "");
    }
    if (i === "humidifier") return e.state !== "on" ? "Off" : Gt(a.action || "on") + " · " + a.current_humidity + "% now";
    if (i === "vacuum") return Gt(e.state) + (e.state === "cleaning" && ((p = a.rooms) != null && p.length) ? " · " + a.rooms.join(", ") : "") + (a.battery_level != null ? " · " + a.battery_level + "%" : "");
    if (i === "media_player") return e.state === "playing" || e.state === "paused" ? (e.state === "paused" ? "Paused · " : "") + (a.media_title || "Playing") : Gt(e.state);
    if (i === "alarm_control_panel") return Gu[e.state] || Gt(e.state);
    if (i === "lock" || i === "valve") return Gt(e.state);
    if (i === "switch") return e.state === "on" ? "On" : "Off";
    if (i === "plant") return e.state === "ok" ? "Healthy" : Gt(a.problem);
    if (i === "binary_sensor")
      return a.device_class === "battery" ? e.state === "on" ? "Low" : "Normal" : a.device_class === "problem" ? e.state === "on" ? "Problem" : "OK" : a.device_class === "moisture" ? e.state === "on" ? "Wet" : "Dry" : Ds.includes(a.device_class) ? e.state === "on" ? "Open" : "Closed" : e.state === "on" ? "Detected" : "Clear";
    if (a.rang) return "Rang at " + ho(a.rang);
    const s = r();
    if (s != null && s.formatEntityState && !ro(t))
      try {
        return s.formatEntityState(e);
      } catch {
      }
    const d = Number(e.state);
    if (e.state !== "" && Number.isFinite(d)) {
      const f = Math.abs(d) >= 100 ? 0 : Math.abs(d) >= 10 ? 1 : 2, u = a.unit_of_measurement ? a.unit_of_measurement === "%" ? "%" : " " + a.unit_of_measurement : "";
      return d.toLocaleString(void 0, { maximumFractionDigits: f }) + u + (a.plant_low ? " · Low" : a.plant_high ? " · High" : "");
    }
    return Gt(e.state);
  }
  const Ro = (t) => t >= 1e3 ? qe(t / 1e3, 2) + " kW" : Math.round(t).toLocaleString() + " W", Ki = Object.fromEntries(a0.map((t) => [t.id, t])), pi = {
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
  }, Zs = (t) => {
    var i;
    const e = t.entity_id.split(".")[0], a = (i = t.attributes) == null ? void 0 : i.device_class;
    return e === "light" ? "light" : e === "switch" ? "plug" : e === "climate" ? "thermostat" : e === "fan" ? "fan" : e === "cover" ? ["door", "garage", "gate"].includes(a) ? "door" : a === "window" ? "window" : "blinds" : e === "lock" ? "lock" : e === "camera" ? "camera" : e === "media_player" ? a === "tv" ? "tv" : "speaker" : e === "vacuum" ? "vacuum" : e === "alarm_control_panel" ? "alarm" : e === "person" ? "person" : e === "sun" ? "sun" : e === "binary_sensor" ? { door: "door", garage_door: "door", opening: "door", window: "window", motion: "motion", occupancy: "motion", presence: "motion", moisture: "humidity" }[a] || null : e === "sensor" && { temperature: "temperature", humidity: "humidity", moisture: "humidity", power: "energy", energy: "energy", illuminance: "sun" }[a] || null;
  }, Xi = (t, e) => {
    var a, i, s, d;
    return e ? pi[e] || null : !t || (a = t.attributes) != null && a.icon || (d = (s = (i = r()) == null ? void 0 : i.entities) == null ? void 0 : s[t.entity_id]) != null && d.icon ? null : Zs(t);
  };
  let Ji = 0;
  function fo(t) {
    var a, i;
    const e = r();
    t.querySelectorAll("[data-icon-for]").forEach((s) => {
      var u;
      const d = k[s.dataset.iconFor], p = s.dataset.iconName || "", f = Xi(d, p);
      if (f) {
        (s.dataset.hc !== f || !s.querySelector(":scope>svg.hcGlyph")) && (s.innerHTML = n0(Ki[f], 24, "hcg" + ++Ji).replace("<svg ", '<svg class="hcGlyph" '), s.dataset.hc = f);
        return;
      }
      if (s.dataset.hc && (delete s.dataset.hc, s.textContent = ""), customElements.get("ha-state-icon") && d && !p) {
        let x = s.firstElementChild;
        (!x || x.localName !== "ha-state-icon") && (s.textContent = "", x = document.createElement("ha-state-icon"), s.appendChild(x)), x.hass = e, x.stateObj = d;
      } else if (customElements.get("ha-icon")) {
        let x = s.firstElementChild;
        (!x || x.localName !== "ha-icon") && (s.textContent = "", x = document.createElement("ha-icon"), s.appendChild(x)), x.icon = p || ((u = d == null ? void 0 : d.attributes) == null ? void 0 : u.icon) || "mdi:circle-medium";
      } else s.textContent || (s.textContent = (s.dataset.letter || xt(s.dataset.iconFor) || "?").trim().charAt(0).toUpperCase());
    }), (a = t.querySelectorAll) == null || a.call(t, ".tfIcon").forEach(Qi), (i = t.classList) != null && i.contains("tfIcon") && Qi(t), hi();
  }
  const ui = /* @__PURE__ */ new Map();
  function Qi(t) {
    var d, p, f;
    const e = (((d = t.closest("[data-k]")) == null ? void 0 : d.dataset.k) || "") + "|" + (t.dataset.iconFor || ((p = t.querySelector("[data-icon-for]")) == null ? void 0 : p.dataset.iconFor) || t.getAttribute("aria-label") || ""), a = getComputedStyle(t), i = { backgroundColor: a.backgroundColor, color: a.color }, s = ui.get(e);
    ui.set(e, i), !(!s || s.backgroundColor === i.backgroundColor && s.color === i.color || (f = window.matchMedia) != null && f.call(window, "(prefers-reduced-motion: reduce)").matches) && t.animate([s, i], { duration: Oe.warp.cdur, delay: Oe.warp.cdelay, easing: Ne[Oe.warp.ease], fill: "backwards" });
  }
  const ln = "[data-icon-for]>:is(ha-state-icon,ha-icon,svg.hcGlyph),.tfIcon>svg", Vr = (t) => {
    const e = [t];
    for (; e.length; ) {
      const a = e.shift();
      if (a.localName === "svg") return a;
      a.shadowRoot && e.push(...a.shadowRoot.children), e.push(...a.children);
    }
    return null;
  };
  function jr(t) {
    var B, F, P, j, D, J, H;
    const e = t.localName === "svg" ? t : Vr(t), a = e ? [...e.querySelectorAll("path,rect,circle,ellipse,polygon,polyline,line")].filter((U) => !U.closest("defs,mask")) : [];
    if (!a.length) return !e;
    const i = (B = t.closest(".tfIcon")) == null ? void 0 : B.offsetWidth;
    if (i === void 0) return !0;
    if (!i) return !1;
    const s = i + "|" + a.map((U) => U.getAttribute("d") || U.localName).join("|");
    if (t.dataset.fitted === s) return !0;
    let d = 1 / 0, p = 1 / 0, f = -1 / 0, u = -1 / 0;
    for (const U of a) {
      const ot = U.getBBox(), Lt = getComputedStyle(U), Ht = Lt.stroke !== "none" ? (parseFloat(Lt.strokeWidth) || 0) / 2 : 0;
      if (!ot.width && !ot.height) continue;
      const Bt = (D = (j = (P = (F = U.transform) == null ? void 0 : F.baseVal) == null ? void 0 : P.consolidate) == null ? void 0 : j.call(P)) == null ? void 0 : D.matrix, ht = Bt ? (() => {
        const St = [[ot.x, ot.y], [ot.x + ot.width, ot.y], [ot.x, ot.y + ot.height], [ot.x + ot.width, ot.y + ot.height]].map(([ge, Se]) => [Bt.a * ge + Bt.c * Se + Bt.e, Bt.b * ge + Bt.d * Se + Bt.f]), Yt = St.map((ge) => ge[0]), ne = St.map((ge) => ge[1]);
        return { x: Math.min(...Yt), y: Math.min(...ne), width: Math.max(...Yt) - Math.min(...Yt), height: Math.max(...ne) - Math.min(...ne) };
      })() : ot;
      d = Math.min(d, ht.x - Ht), p = Math.min(p, ht.y - Ht), f = Math.max(f, ht.x + ht.width + Ht), u = Math.max(u, ht.y + ht.height + Ht);
    }
    if (!(f > d)) return !1;
    const x = (H = (J = e.viewBox) == null ? void 0 : J.baseVal) != null && H.width ? e.viewBox.baseVal : { x: 0, y: 0, width: 24, height: 24 }, C = i > 40 ? i * (26 / 40) : i - 14, S = C * x.width / Math.max(f - d, u - p), E = S / x.width;
    return t.localName === "svg" ? (t.style.width = S + "px", t.style.height = S + "px") : t.style.setProperty("--mdc-icon-size", S + "px"), e.style.translate = ((x.x + x.width / 2 - (d + f) / 2) * E).toFixed(2) + "px " + ((x.y + x.height / 2 - (p + u) / 2) * E).toFixed(2) + "px", t.dataset.fitted = s, !0;
  }
  let Ho = 0;
  function Oo(t = 0) {
    clearTimeout(Ho), [...o.querySelectorAll(ln)].filter((a) => !jr(a)).length && t < 5 && (Ho = setTimeout(() => Oo(t + 1), 300));
  }
  function hi() {
    clearTimeout(Ho), Ho = setTimeout(() => Oo(), 60);
  }
  const No = (t) => {
    var e, a, i;
    return t.startsWith("light.") && k[t] && !$t(t).icon && !((i = (a = (e = r()) == null ? void 0 : e.entities) == null ? void 0 : a[t]) != null && i.icon) ? "mdi:lightbulb" : "";
  }, ve = (t, e, a) => (e = e || No(t), ' data-icon-for="' + W(t) + '"' + (e ? ' data-icon-name="' + W(e) + '"' : "") + (a ? ' data-letter="' + W(a) + '"' : "")), Ra = (t) => t.endsWith("_solar_power") ? "mdi:solar-power-variant" : $t(t).rang ? "mdi:doorbell" : "", Rt = (t, e, a, i) => W([t, e, a, i ? JSON.stringify(i) : ""].join("|")), fi = (t) => W(JSON.stringify(t));
  function We(t) {
    const e = W(xt(t) + ", " + Ie(t));
    return '<div class="activityRow tap" role="button" tabindex="0" data-more="' + W(t) + '" aria-label="' + e + '. More info"><div class="tfIcon" aria-hidden="true"' + ve(t, Ra(t)) + '></div><div><div class="activityRowName">' + W(xt(t)) + '</div><div class="activityRowMeta">' + W(Ie(t)) + "</div></div></div>";
  }
  const cn = (t, e, a) => '<div class="activityRow" aria-label="' + W(t + ", " + e) + '"><div class="tfIcon" aria-hidden="true"' + ve("", a, t) + '></div><div><div class="activityRowName">' + W(t) + '</div><div class="activityRowMeta">' + W(e) + "</div></div></div>";
  function dn(t, e, a, i, s = "", d = null, p = "") {
    return '<section class="card tfCard' + (p ? " " + p : "") + '" data-tf data-k="' + W(t) + '" style="order:' + e + '" aria-label="' + W(a) + '"><div class="activityHeader">' + (d ? '<button class="activityTitle tfTitleBtn" type="button" data-more="' + W(d) + '" aria-label="' + W(a + (k[d] ? ", " + Ie(d) : "") + ". More info") + '">' + W(a) + "</button>" : '<div class="activityTitle">' + W(a) + "</div>") + '</div><div class="activityRows">' + i.join("") + "</div>" + s + "</section>";
  }
  function tr(t, e) {
    const a = "readings:" + t.id, i = t.readings.map((s) => We(s));
    return t.power != null && i.push(cn("Power now", Ro(t.power), "mdi:flash")), dn(a, e, "Readings", i);
  }
  function Pn(t, e) {
    var f;
    const a = "energy:" + t.id, [i, s] = [t.solar.find((u) => u.endsWith("_power")), t.solar.find((u) => u.endsWith("_today"))], d = [i, s].filter(Boolean).map((u) => We(u)), p = Number(((f = k[i]) == null ? void 0 : f.state) || 0) * 1e3;
    return zt.grid && (d.push(We(zt.grid)), d.push(cn("House use", Ro(p + Number(k[zt.grid].state)), "mdi:home-lightning-bolt"))), dn(a, e, "Energy", d, '<div class="tfCardGraph"><svg class="tfGraph" data-solar role="img" aria-label="Solar, last 24 hours"></svg></div>');
  }
  const zr = (t, e) => dn("plant:" + t.id, e, xt(t.id), t.readings.map((a) => We(a)), "", t.id);
  function mi(t, e, a, i, s, d, p = null) {
    const f = a == null ? null : Math.max(0, Math.min(1, a)), u = f == null ? 0 : Math.round(f * 100);
    return '<div class="tfBar ' + t + '" role="slider" tabindex="0" aria-label="' + W(i) + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + u + '"' + (s ? ' aria-valuetext="' + W(s) + '"' : "") + ' data-drag="' + W(t + "|" + e) + '">' + (p != null ? '<span class="was" aria-hidden="true" style="left:' + p + '%"></span>' : "") + (d ? f == null ? "" : '<b style="left:' + u + '%"></b>' : '<i style="width:' + u + '%"></i>') + "</div>";
  }
  const Rn = "homecore-house-last-bright", mo = (() => {
    try {
      return JSON.parse(ze.get(Rn)) || {};
    } catch {
      return {};
    }
  })();
  let gi = 0;
  const Hn = (t, e) => {
    !e || mo[t] === e || (mo[t] = e, clearTimeout(gi), gi = setTimeout(() => ze.set(Rn, JSON.stringify(mo)), 500));
  }, ga = (t, e, a, i) => '<div class="tfStep" role="group" aria-label="' + W(t) + '"><button type="button" data-act="' + a + '" aria-label="Lower ' + W(t.toLowerCase()) + '">' + Lu.down + "</button><output>" + W(e) + '</output><button type="button" data-act="' + i + '" aria-label="Raise ' + W(t.toLowerCase()) + '">' + Lu.up + "</button></div>", Ke = (t, e, a) => '<div class="' + t + '" role="group" aria-label="' + W(e) + '">' + a.filter(Boolean).map((i) => '<button type="button" data-act="' + i.act + '"' + (i.pressed != null ? ' aria-pressed="' + i.pressed + '"' : "") + (i.disabled ? " disabled" : "") + (i.aria ? ' aria-label="' + W(i.aria) + '"' : "") + ">" + (i.html || W(i.label)) + "</button>").join("") + "</div>", er = (t, e) => "width:" + Math.round(Math.max(0, Math.min(1, (t - e * 25) / 25)) * 1e3) / 10 + "%;opacity:" + (0.6 + 0.4 * e / 3).toFixed(2), ar = (t) => "left:calc(4px + " + t / 100 + " * (100% - 8px))", or = (t, e) => '<div class="tfBlocks" role="slider" tabindex="0" aria-label="' + W(xt(t)) + ' position" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + Math.round(e) + '" aria-valuetext="' + Math.round(e) + '% open" data-blocks="' + W(t) + '">' + [0, 1, 2, 3].map((a) => '<span><i style="' + er(e, a) + '"></i><b' + (e >= (a + 1) * 25 - 12 ? ' class="lit"' : "") + ">" + (a + 1) * 25 + "<small>%</small></b></span>").join("") + '<output class="tfTip" aria-hidden="true" style="' + ar(e) + '">' + Math.round(e) + "%</output></div>";
  function bi(t, e) {
    t.querySelectorAll(":scope>span").forEach((i, s) => {
      i.firstElementChild.setAttribute("style", er(e, s)), i.lastElementChild.classList.toggle("lit", e >= (s + 1) * 25 - 12);
    });
    const a = t.querySelector(".tfTip");
    a.setAttribute("style", ar(e)), a.textContent = Math.round(e) + "%", t.setAttribute("aria-valuenow", String(Math.round(e))), t.setAttribute("aria-valuetext", Math.round(e) + "% open");
  }
  const Gr = (t, e) => '<div class="tfTilt" role="slider" tabindex="0" aria-label="' + W(xt(t)) + ' tilt" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + Math.round(e) + '" aria-valuetext="' + Math.round(e) + '% open" data-drag="tilt|' + W(t) + '"><i style="width:calc((100% - 8px) * ' + e / 100 + ')"></i><span' + (e > 8 ? ' class="lit"' : "") + ">Shut</span><span" + (e > 92 ? ' class="lit"' : "") + ">Open</span></div>", Ks = (t, e, a) => '<div class="tfSeg tfCoverBtns" role="group" aria-label="' + W(xt(t)) + '">' + [
    we(t, Pu) && ["open", "Open", "open_cover", e >= 100 && !a],
    we(t, Hu) && ["stop", "Stop", "stop_cover", !1],
    we(t, Ru) && ["close", "Close", "close_cover", e <= 0 && !a]
  ].filter(Boolean).map(([i, s, d, p]) => '<button type="button" data-act="' + Rt("cover", d, t) + '" aria-label="' + s + '"' + (p ? " disabled" : "") + ">" + Rg[i] + "</button>").join("") + "</div>", _a = (t, e) => '<button class="tfIcon' + (e.art ? " art" : "") + '" type="button" data-act="' + e.button.act + '" aria-label="' + W(e.button.label) + '"' + (e.art ? ' style="background-image:url(&quot;' + W(e.art) + '&quot;)"' : ve(t, e.icon)) + "></button>", Xa = (t) => '<button class="tfName" type="button" data-more="' + W(t) + '" aria-label="' + W(xt(t) + ", " + Ie(t) + ". More info") + '"><span class="activityRowName">' + W(xt(t)) + '</span><span class="activityRowMeta">' + W(Ie(t)) + "</span></button>";
  function pn(t, e = !1, a = null) {
    const i = w(t), s = t.startsWith("light.") && wi(t) && !(a && Fn(t) < 3), d = a || (e && t.startsWith("light.") ? ["bright"] : null), p = s ? ['<div class="tfDacPad" data-dac="' + (e ? "more:" : a ? "dash:" : "tile:") + W(t) + '"></div>'] : i.sections.map((f, u) => f && (!d || d.includes((i.parts || [])[u])) ? f : "").filter(Boolean);
    return '<div class="tfAction' + (s ? " tfDac" : "") + (i.on ? " on" : "") + (!s && !p.length ? " tfHeadOnly" : "") + '" data-k="' + W(t) + '"' + (i.tone ? ' data-tone="' + i.tone + '"' : "") + Bo(t) + '><div class="tfActionHead">' + _a(t, i) + Xa(t) + "</div>" + p.join("") + "</div>";
  }
  const Ja = "dual-controller-v3", $r = "https://cdn.jsdelivr.net/gh/mbb365/Dual-Axis-Controller-v4@v9.0.5/dist/dual-axis-controller-v4.js";
  let Qa = null;
  async function un() {
    if (Qa || customElements.get(Ja)) return;
    Qa = "loading";
    const t = await Promise.resolve().then(() => Y({ type: "lovelace/resources" })).catch(() => null), e = Array.isArray(t) && t.some((i) => /dual-axis-controller/i.test(i.url || ""));
    if (await Promise.race([customElements.whenDefined(Ja), new Promise((i) => setTimeout(i, e ? 8e3 : 0))]), customElements.get(Ja)) return;
    const a = Object.assign(document.createElement("script"), { src: $r });
    a.onerror = () => {
      Qa = "failed", tt();
    }, document.head.appendChild(a);
  }
  const na = /* @__PURE__ */ new Map(), On = (t) => (Xt.lightStyles[t] || Xt.lights) === "dac", nr = () => Xt.lights === "dac" || Object.values(Xt.lightStyles).includes("dac");
  function wi(t) {
    return On(t) && !!customElements.get(Ja);
  }
  const hn = (t) => Xt.lightPads[t] || Xt.dacPad, ir = () => {
    const t = r();
    return t && {
      ...t,
      themes: { ...t.themes || {}, darkMode: !h.classList.contains("light") },
      callService: (e, a, i, ...s) => t.callService(e, ...wp(e, a, i), ...s)
    };
  }, Xe = "ha-card,.hc.hcTile{padding:0!important;border:0!important;border-radius:0!important;background:none!important;box-shadow:none!important}.hcTileHead{display:none!important}.hc--dark{--hc-text:var(--color-text-primary,#f1f1f1)}.halo.is-size-tile .halo__pad-shell{height:var(--tf-dac-pad,198px)!important;transition:height .25s cubic-bezier(.2,.7,.3,1)}.hc.hcTile{max-width:var(--tf-dac-max,280px)!important}", Ur = (t) => {
    !t.shadowRoot || t.shadowRoot.querySelector("style[data-tf]") || (t.shadowRoot.appendChild(Object.assign(document.createElement("style"), { textContent: Xe })).dataset.tf = "");
  }, rr = /* @__PURE__ */ new Map(), Yr = new ResizeObserver((t) => t.forEach(({ target: e }) => {
    const a = e.parentElement;
    !a || !e.offsetHeight || (a.style.removeProperty("min-height"), rr.set(a.dataset.dac, a.offsetHeight));
  }));
  function Nn(t) {
    t.querySelectorAll("[data-dac]").forEach((e) => {
      const a = e.dataset.dac;
      let i = na.get(a);
      if (!i) {
        const s = a.slice(a.indexOf(":") + 1);
        i = document.createElement(Ja), i.setConfig({ type: "custom:" + Ja, entity: s, pad: hn(s), tap_action: { action: "none" } }), na.set(a, i);
      }
      i.hass = ir(), i.parentNode !== e && e.replaceChildren(i), !i.offsetHeight && rr.has(a) && (e.style.minHeight = rr.get(a) + "px"), Yr.observe(i), Ur(i);
    });
  }
  function c() {
    const t = ir();
    na.forEach((e, a) => {
      e.isConnected ? e.hass = t : na.delete(a);
    });
  }
  customElements.whenDefined(Ja).then(() => {
    g && (M != null && M.querySelector("[data-tf]")) && Yd(Fa);
  });
  const m = (t, e, a) => jt.has(t + "|" + e) ? jt.get(t + "|" + e) : a;
  function w(t) {
    var d, p;
    const e = k[t], a = e.attributes, i = t.split(".")[0], s = (f, u) => ({ act: Rt(f, "toggle", t), label: u });
    if (i === "light") {
      const f = e.state === "on", u = En(t), [x, C] = sn(t), S = m("bright", t, Ya(e));
      f && Hn(t, Ya(e));
      const E = m("ct", t, f && a.color_mode === "color_temp" ? a.color_temp_kelvin : null), B = m("hue", t, f && To.includes(a.color_mode) && a.hs_color ? a.hs_color[0] : null);
      return { on: f, button: s("light", "Turn " + xt(t) + (f ? " off" : " on")), parts: ["bright", "ct", "hue"], sections: [
        Po(t) && mi("bright", t, S / 100, xt(t) + " brightness", S + "%", !1, f ? null : mo[t] ?? null),
        u.includes("color_temp") && mi("ct", t, E == null ? null : (E - x) / (C - x), xt(t) + " warm to cool", E == null ? "" : Math.round(E) + " kelvin", !0),
        u.some((F) => To.includes(F)) && mi("hue", t, B == null ? null : B / 360, xt(t) + " colour", "", !0)
      ] };
    }
    if (i === "climate") {
      const f = a.target_temp_step || 0.5, u = Number(a.temperature);
      return { on: e.state !== "off", tone: e.state === "cool" || a.hvac_action === "cooling" ? "cool" : "heat", button: s("climate", "Turn " + xt(t) + (e.state === "off" ? " on" : " off")), parts: ["step", "modes"], sections: [
        Number.isFinite(u) && ga("Target temperature", qe(u) + " °C", Rt("climate", "set_temperature", t, { temperature: u - f }), Rt("climate", "set_temperature", t, { temperature: u + f })),
        Ke("tfSeg", "Mode", (a.hvac_modes || []).map((x) => ({ label: Gt(x), act: Rt("climate", "set_hvac_mode", t, { hvac_mode: x }), pressed: e.state === x })))
      ] };
    }
    if (i === "cover") {
      const f = e.state === "opening" || e.state === "closing", u = e.state === "closed", x = Bn(t), C = Zi(t);
      return { on: !u, tone: "blue", icon: Ou[Sc(e)][u ? 1 : 0], button: s("cover", (u ? "Open " : "Close ") + xt(t)), parts: ["blocks", "tilt", "buttons"], sections: [
        we(t, Tc) && or(t, x),
        C != null && Gr(t, C),
        Ks(t, x, f)
      ] };
    }
    if (i === "humidifier") {
      const f = Number(a.humidity);
      return { on: e.state === "on", tone: "blue", icon: "mdi:air-humidifier", button: s("humidifier", "Turn " + xt(t) + (e.state === "on" ? " off" : " on")), parts: ["step", "modes"], sections: [
        Number.isFinite(f) && ga("Target humidity", f + "%", Rt("humidifier", "set_humidity", t, { humidity: f - 1 }), Rt("humidifier", "set_humidity", t, { humidity: f + 1 })),
        ((d = a.available_modes) == null ? void 0 : d.length) && Ke("tfSeg", "Mode", a.available_modes.map((u) => ({ label: Gt(u), act: Rt("humidifier", "set_mode", t, { mode: u }), pressed: a.mode === u })))
      ] };
    }
    if (i === "media_player") {
      const f = e.state === "playing", u = e.state === "off" || e.state === "standby", x = m("vol", t, a.volume_level), C = u ? { act: Rt("media_player", we(t, Bg) ? "turn_on" : "toggle", t), label: "Turn " + xt(t) + " on" } : e.state === "playing" || e.state === "paused" ? { act: Rt("media_player", "media_play_pause", t), label: (f ? "Pause " : "Play ") + xt(t) } : { act: Rt("media_player", we(t, Pg) ? "turn_off" : "toggle", t), label: "Turn " + xt(t) + " off" };
      return { on: !u, tone: "blue", art: !u && a.entity_picture ? a.entity_picture : null, button: C, parts: ["playback", "volume"], sections: u ? [] : [
        (we(t, Du) || we(t, Eu) || we(t, Tu) || we(t, Bu)) && Ke("tfSeg", "Playback", [
          { html: As.prev, aria: "Previous", act: Rt("media_player", "media_previous_track", t), disabled: !we(t, Du) },
          { html: f ? As.pause : As.play, aria: f ? "Pause" : "Play", act: Rt("media_player", "media_play_pause", t), disabled: !(we(t, Tu) || we(t, Bu)) },
          { html: As.next, aria: "Next", act: Rt("media_player", "media_next_track", t), disabled: !we(t, Eu) }
        ]),
        we(t, Eg) && x != null && mi("vol", t, x, xt(t) + " volume", Math.round(x * 100) + "%")
      ] };
    }
    if (i === "vacuum") {
      const f = e.state === "cleaning", u = a.rooms || [], x = (S) => u.includes(S) ? u.filter((E) => E !== S) : u.concat(S), C = Rt("vacuum", f ? "pause" : "start", t, ro(t) ? { rooms: u } : null);
      return { on: f || e.state === "returning", tone: "blue", button: { act: C, label: (f ? "Pause " : "Start ") + xt(t) }, parts: ["controls", "rooms"], sections: [
        Ke("tfSeg", xt(t), [
          { label: f ? "Pause" : "Start", act: C },
          { label: "Dock", act: Rt("vacuum", "return_to_base", t), disabled: e.state === "docked" },
          { label: "Locate", act: Rt("vacuum", "locate", t) }
        ]),
        ro(t) && Ke("tfChips", "Rooms to clean", zt.rooms.filter((S) => S.id !== "balcony").map((S) => ({ label: S.name, act: Rt("vacuum", "set_rooms", t, { rooms: x(S.name) }), pressed: u.includes(S.name) })))
      ] };
    }
    if (i === "lock") {
      const f = e.state === "locked";
      return { on: !f, tone: "heat", button: { act: Rt("lock", f ? "unlock" : "lock", t), label: (f ? "Unlock " : "Lock ") + xt(t) }, parts: ["controls"], sections: [
        Ke("tfSeg", xt(t), [
          { label: "Lock", act: Rt("lock", "lock", t), pressed: f },
          { label: "Unlock", act: Rt("lock", "unlock", t), pressed: e.state === "unlocked" },
          we(t, ju) && { label: "Open", act: Rt("lock", "open", t), pressed: e.state === "open" }
        ])
      ] };
    }
    if (i === "alarm_control_panel") {
      const f = e.state === "disarmed";
      return { on: !f, tone: e.state === "triggered" ? "alarm" : "blue", button: { act: Rt("alarm_control_panel", f ? "alarm_arm_away" : "alarm_disarm", t), label: f ? "Arm " + xt(t) + ", away" : "Disarm " + xt(t) }, parts: ["controls"], sections: [
        Ke("tfSeg", xt(t), zu.filter(([, , , u]) => !u || we(t, u)).map(([u, x, C]) => ({ label: x, act: Rt("alarm_control_panel", C, t), pressed: e.state === u })))
      ] };
    }
    if (i === "valve") {
      const f = e.state === "open";
      return { on: f, tone: "blue", icon: "mdi:sprinkler-variant", button: s("valve", (f ? "Close " : "Open ") + xt(t)), parts: ["controls"], sections: [
        Ke("tfSeg", xt(t), [
          { label: "Open", act: Rt("valve", "open_valve", t), pressed: f },
          { label: "Close", act: Rt("valve", "close_valve", t), pressed: !f }
        ])
      ] };
    }
    if (i === "water_heater") {
      const f = Number(a.temperature), u = a.target_temp_step || 1, x = e.state !== "off";
      return { on: x, tone: "heat", icon: "mdi:water-boiler", button: { act: Rt("water_heater", x ? "turn_off" : "turn_on", t), label: "Turn " + xt(t) + (x ? " off" : " on") }, parts: ["step", "modes"], sections: [
        Number.isFinite(f) && ga("Target temperature", f + " °C", Rt("water_heater", "set_temperature", t, { temperature: f - u }), Rt("water_heater", "set_temperature", t, { temperature: f + u })),
        ((p = a.operation_list) == null ? void 0 : p.length) && Ke("tfSeg", "Mode", a.operation_list.map((C) => ({ label: Gt(C), act: Rt("water_heater", "set_operation_mode", t, { operation_mode: C }), pressed: (a.operation_mode || e.state) === C })))
      ] };
    }
    if (Ar.includes(i)) {
      const f = e.state === "on";
      return { on: f, button: s(i, "Turn " + xt(t) + (f ? " off" : " on")), parts: [], sections: [] };
    }
    return { on: !1, button: { act: "", label: xt(t) }, sections: [] };
  }
  const y = (t) => (Number.isInteger(Number(t)) ? String(Number(t)) : qe(t)) + "°";
  function R(t) {
    var j;
    const e = (D) => t.readings.find((J) => $t(J).device_class === D), a = e("temperature"), i = e("humidity"), s = (D) => {
      var J;
      return Number((J = k[D]) == null ? void 0 : J.state);
    }, d = (D) => t.actions.filter((J) => D.test(J)), p = t.lights.filter((D) => {
      var J;
      return ((J = k[D]) == null ? void 0 : J.state) === "on";
    }), f = d(/^cover\./), u = f.filter((D) => {
      var J;
      return ((J = k[D]) == null ? void 0 : J.state) !== "closed";
    }), x = [...new Set(f.map((D) => Sc(k[D])))], C = d(/^climate\./)[0], S = d(/^humidifier\./)[0], E = d(/^media_player\./), B = E.find((D) => {
      var J;
      return ((J = k[D]) == null ? void 0 : J.state) === "playing";
    }) || E.find((D) => {
      var J;
      return ((J = k[D]) == null ? void 0 : J.state) === "paused";
    }), F = t.plugs.filter((D) => {
      var J;
      return ((J = k[D]) == null ? void 0 : J.state) === "on";
    }), P = [];
    if (a && Number.isFinite(s(a)) && P.push({ key: "temp", id: a, kind: "reading", icon: ko(a), label: "Temperature", value: qe(s(a)) + "°" }), i && Number.isFinite(s(i)) && P.push({ key: "hum", id: i, kind: "reading", icon: ko(i), label: "Humidity", value: Math.round(s(i)) + "%" }), t.lights.length && P.push({
      key: "lights",
      kind: "control",
      tone: "light",
      icon: ko("", "mdi:lightbulb"),
      label: "Lights",
      value: p.length ? p.length + " of " + t.lights.length + " on" : "All off",
      short: p.length ? p.length + " on" : "Off",
      on: p.length > 0,
      light: p.length ? di(p[0]) : "",
      acts: t.lights.map((D) => ["light", p.length ? "turn_off" : "turn_on", D]),
      aria: (p.length ? "Turn off" : "Turn on") + " the lights in " + t.name
    }), f.length) {
      const D = x.length === 1 ? Hg[x[0]] : "covers", J = Math.round(f.reduce((H, U) => H + Ka(U), 0) / f.length);
      P.push({
        key: "covers",
        kind: "control",
        tone: "blue",
        light: u.length ? uo([146, 107, 199]) : "",
        icon: ko("", ((j = Ou[x[0]]) == null ? void 0 : j[u.length ? 0 : 1]) || "mdi:window-shutter"),
        label: Gt(D),
        value: J <= 0 ? "Closed" : J >= 100 ? "Open" : J + "% open",
        short: J <= 0 ? "Closed" : J + "%",
        on: u.length > 0,
        acts: f.map((H) => ["cover", u.length ? "close_cover" : "open_cover", H]),
        aria: (u.length ? "Close the " : "Open the ") + D + " in " + t.name
      });
    }
    if (C) {
      const D = $t(C), J = k[C].state === "off";
      P.push({
        key: "climate",
        kind: "control",
        tone: D.hvac_action === "cooling" ? "cool" : "heat",
        light: Eo(C) ? uo(Eo(C)) : "",
        icon: ko(C),
        label: xt(C),
        value: J ? "Off" : Gt(D.hvac_action || k[C].state) + " · " + y(D.temperature),
        short: J ? "Off" : y(D.temperature),
        on: !J,
        acts: [["climate", "toggle", C]],
        aria: "Turn " + xt(C) + (J ? " on" : " off")
      });
    }
    if (S) {
      const D = k[S].state === "on";
      P.push({
        key: "humidifier",
        kind: "control",
        tone: "blue",
        light: D ? uo([33, 150, 243]) : "",
        icon: ko("", "mdi:air-humidifier"),
        label: xt(S),
        value: D ? "On · " + $t(S).humidity + "%" : "Off",
        short: D ? $t(S).humidity + "%" : "Off",
        on: D,
        acts: [["humidifier", "toggle", S]],
        aria: "Turn " + xt(S) + (D ? " off" : " on")
      });
    }
    if (E.length) {
      const D = B || E[0], J = k[D], H = J.state === "playing";
      P.push({
        key: "media",
        kind: "control",
        tone: "blue",
        light: Eo(D) ? uo(Eo(D)) : "",
        icon: ko(D),
        label: xt(D),
        value: Ie(D),
        short: H ? "Playing" : J.state === "paused" ? "Paused" : Gt(J.state),
        on: H,
        acts: [["media_player", J.state === "playing" || J.state === "paused" ? "media_play_pause" : "toggle", D]],
        aria: (H ? "Pause " : "Play ") + xt(D)
      });
    }
    return t.plugs.length && P.push({
      key: "plugs",
      kind: "control",
      tone: "blue",
      light: F.length ? uo([255, 193, 7]) : "",
      icon: ko("", "mdi:power-plug"),
      label: "Plugs",
      value: F.length ? F.length + " of " + t.plugs.length + " on" : "All off",
      short: F.length ? F.length + " on" : "Off",
      on: F.length > 0,
      acts: t.plugs.map((D) => ["switch", F.length ? "turn_off" : "turn_on", D]),
      aria: (F.length ? "Turn off" : "Turn on") + " the plugs in " + t.name
    }), t.alerts.forEach((D) => P.push($t(D).device_class === "moisture" ? { key: "alert:" + D, kind: "alert", icon: ko(D), label: "Water leak" } : { key: "note:" + D, kind: "note", icon: ko(D), label: xt(D) + " " + Ie(D).toLowerCase() })), P;
  }
  const G = (t, e) => {
    const a = (i) => t.actions.filter((s) => i.test(s));
    return {
      lights: t.lights,
      covers: a(/^cover\./),
      climate: a(/^climate\./).slice(0, 1),
      humidifier: a(/^humidifier\./).slice(0, 1),
      plugs: t.plugs,
      media: (() => {
        const i = a(/^media_player\./);
        return [i.find((s) => {
          var d;
          return ((d = k[s]) == null ? void 0 : d.state) === "playing";
        }) || i.find((s) => {
          var d;
          return ((d = k[s]) == null ? void 0 : d.state) === "paused";
        }) || i[0]].filter(Boolean);
      })()
    }[e] || [];
  };
  function K(t, e, a = !1) {
    const i = e.find((f) => f.key === "lights"), s = !!(i != null && i.on), d = "", p = '<span class="tfAreaGlyph"' + ve("area:" + t.id, t.icon || "mdi:texture-box", t.name) + "></span>";
    return a || !i ? '<span class="tfIcon tfAreaIcon' + (s ? " on" : "") + '"' + d + ' aria-hidden="true">' + p + "</span>" : '<button class="tfIcon tfAreaIcon' + (s ? " on" : "") + '" type="button"' + d + ' data-acts="' + fi(i.acts) + '" aria-label="' + W(i.aria) + '" aria-pressed="' + s + '">' + p + "</button>";
  }
  const Q = (t) => {
    var a, i, s;
    const e = (s = (i = (a = r()) == null ? void 0 : a.entities) == null ? void 0 : i[t]) == null ? void 0 : s.device_id;
    return e ? "/config/devices/device/" + e : null;
  }, $ = (t, e) => {
    const a = Q(t), i = xt(t);
    return '<button class="tfRoomReading hcDown" type="button" ' + (a ? 'data-path="' + W(a) + '"' : 'data-more="' + W(t) + '"') + ' title="' + W(i) + ' is unavailable" aria-label="' + W(i + " is unavailable. " + (a ? "Open its device page" : "More info")) + '"><span class="tfRoomBig">' + Dc + "</span>" + (e ? '<span class="tfRoomSub">' + W(e) + "</span>" : "") + "</button>";
  }, at = (t) => t.readings.find((e) => $t(e).device_class === "temperature") || [...t.readings, ...t.solar, ...t.openings, ...t.actions, ...t.plugs].find((e) => k[e]) || null, st = (t, e) => {
    const a = xt(e);
    return a.toLowerCase().startsWith(t.name.toLowerCase() + " ") ? Gt(a.slice(t.name.length + 1)) : a;
  };
  function wt(t) {
    const e = k[t], a = $t(t), i = t.split(".")[0], s = Number(e.state);
    if (e.state === "unavailable") return { text: "", down: !0 };
    if (i === "sensor" && Number.isFinite(s)) {
      if (a.device_class === "temperature") return { text: y(s) };
      const d = a.unit_of_measurement || "";
      return d === "%" ? { text: Math.round(s) + "%" } : { text: qe(s, Number.isInteger(s) ? 0 : 1), unit: d };
    }
    if (i === "climate" && (a.current_temperature ?? a.temperature) != null) return { text: y(a.current_temperature ?? a.temperature) };
    if (i === "light") return { text: e.state !== "on" ? "Off" : Po(t) ? Ya(e) + "%" : "On" };
    if (i === "cover") {
      const d = Ka(t);
      return { text: d <= 0 ? "Closed" : d >= 100 ? "Open" : d + "%" };
    }
    return i === "humidifier" ? { text: e.state === "on" ? a.humidity + "%" : "Off" } : i === "media_player" ? { text: e.state === "playing" ? "Playing" : e.state === "paused" ? "Paused" : Gt(e.state) } : { text: Ie(t) };
  }
  const Nt = (t, e, a) => {
    const i = a.find((f) => f.key === "temp"), s = a.find((f) => f.key === "hum"), d = $t(e), p = k[e].state === "off";
    return e.startsWith("climate.") ? [st(t, e), p ? "Off" : Gt(d.hvac_action || k[e].state) + (d.temperature != null ? " · " + y(d.temperature) : ""), s && s.value].filter(Boolean).join(" · ") : [!(i && i.id === e) && st(t, e), i && i.id !== e && i.value, s && s.id !== e && s.value + (i ? "" : " humidity")].filter(Boolean).join(" · ");
  };
  function Pt(t) {
    const e = t.id === gt, a = R(t), i = at(t), s = i && wt(i), d = [...a.filter((p) => p.kind === "control"), ...a.filter((p) => p.kind !== "control" && p.kind !== "reading")].slice(0, 4);
    return '<article class="hcAreaPanel tfAreaPanel' + (e ? " active" : "") + '" data-area="' + W(t.id) + '" tabindex="0" aria-expanded="' + e + '" aria-label="' + W(t.name) + '"><div class="panelExpanded"' + (e ? "" : " inert") + ">" + se(t, null, ' data-cols="2" data-rows="' + Fn("areas") + '"') + '</div><div class="panelCollapsed tfACollapsed"><div class="tfACTop">' + K(t, a, !0) + '<span class="tfACName">' + W(t.name) + '</span></div><span class="tfACMain">' + (s ? s.down ? Dc : W(s.text + (s.unit ? " " + s.unit : "")) : "") + '</span><span class="tfACTiles" aria-hidden="true">' + d.map((p) => '<span class="tfACTile"><span class="tfIcon' + (p.kind === "alert" ? " alert" : "") + '"' + (p.on && p.light ? ' data-light style="' + p.light + '"' : "") + ">" + p.icon + "</span></span>").join("") + "</span></div></article>";
  }
  let Ct = [];
  const Vt = (t) => {
    const e = kt.areaOrder || [], a = (i) => {
      const s = e.indexOf(i.id);
      return s < 0 ? e.length + t.indexOf(i) : s;
    };
    return [...t].sort((i, s) => a(i) - a(s));
  }, Et = () => {
    var e;
    const t = new Set(((e = kt.dash) == null ? void 0 : e.areasOff) || []);
    return Vt(Ct).filter((a) => !t.has(a.id));
  }, ft = uo([255, 162, 75]), qt = (t) => {
    const e = t.id === gt;
    return '<button class="tfIcon tfAreaPick' + (e ? " on" : "") + '" type="button" data-area-pick="' + W(t.id) + '"' + (e ? ' data-light style="' + ft + '"' : "") + ' aria-label="' + W(t.name) + '" aria-pressed="' + e + '"><span class="tfAreaGlyph"' + ve("area:" + t.id, t.icon || "mdi:texture-box", t.name) + "></span></button>";
  }, Wt = (t) => {
    var i;
    const e = Et();
    e.some((s) => s.id === gt) || (gt = ((i = e[0]) == null ? void 0 : i.id) || null);
    const a = e.find((s) => s.id === gt);
    return '<div class="tfAreas" data-tf data-k="areas" style="order:' + t + '"><section class="hcAreaGallery tfAreaGallery" aria-label="Areas">' + e.map(Pt).join("") + '</section><div class="tfAreaPhone"><div class="tfAreaStage">' + (a ? se(a, null, ' data-cols="2" data-rows="' + Fn("areas") + '"') : "") + '</div><div class="tfAreaPicks" role="group" aria-label="Areas">' + e.map(qt).join("") + "</div></div></div>";
  }, be = (t) => t.startsWith("room:"), Dt = (t) => Ct.find((e) => "room:" + e.id === t);
  function se(t, e, a = "") {
    const i = R(t), s = at(t), d = s && wt(s), p = s ? Nt(t, s, i) : "", f = d ? d.text + (d.unit ? " " + d.unit : "") : "", u = (D) => {
      const J = G(t, D.key);
      return J.length === 1 ? J[0] : "group:" + t.id + ":" + D.key;
    }, x = i.filter((D) => D.kind === "control").slice(0, 4), C = (D) => D.on && D.light ? ' data-light style="' + D.light + '"' : "", S = (D) => '<button class="tfIcon' + (D.on ? " on" : "") + '" type="button" data-tone="' + D.tone + '"' + C(D) + ' data-acts="' + fi(D.acts) + '" aria-label="' + W(D.aria) + '" aria-pressed="' + D.on + '">' + D.icon + "</button>", E = (D) => '<button class="tfIcon' + (D.on ? " on" : "") + '" type="button" data-tone="' + D.tone + '"' + C(D) + ' data-more="' + W(u(D)) + '" aria-label="' + W(t.name + " " + D.label.toLowerCase() + ", " + D.value + ". Open") + '">' + D.icon + "</button>", B = x.map(E), F = x.map((D) => '<div class="tfRoomDev' + (D.on ? " on" : "") + '" data-more="' + W(u(D)) + '">' + (D.acts ? S(D) : E(D)) + '<button class="tfName tfRoomDevName" type="button" data-more="' + W(u(D)) + '" aria-label="' + W(t.name + " " + D.label.toLowerCase() + ", " + D.value + ". Open") + '"><span class="activityRowName">' + W(D.label) + '</span><span class="activityRowMeta">' + W(D.value) + "</span></button></div>"), P = '<span class="tfAreaGlyph"' + ve("area:" + t.id, t.icon || "mdi:texture-box", t.name) + "></span>", j = '<button class="tfIcon tfIconOpen tfRoomIcon" type="button" data-go="' + W(t.id) + '" aria-label="Open ' + W(t.name) + '">' + P + "</button>";
    return '<div class="tfAction tfRoomTile"' + (e ? ' data-k="' + W(e) + '"' : "") + a + ' data-go="' + W(t.id) + '"><div class="tfActionHead">' + j + '<button class="tfName" type="button" data-go="' + W(t.id) + '" aria-label="Open ' + W(t.name) + '"><span class="activityRowName">' + W(t.name) + "</span>" + (f || p || d != null && d.down ? '<span class="activityRowMeta">' + (f || d != null && d.down ? '<span class="tfRoomInline">' + (d != null && d.down ? Dc : W(f)) + (p ? " · " : "") + "</span>" : "") + W(p) + "</span>" : "") + "</button></div>" + // the reading opens its more-info (the thermometer's, say); unavailable, the device's page
    (d != null && d.down ? $(s, p) : f ? '<button class="tfRoomReading" type="button" data-more="' + W(s) + '" aria-label="' + W(xt(s) + ", " + Ie(s) + ". More info") + '"><span class="tfRoomBig">' + W(f) + "</span>" + (p ? '<span class="tfRoomSub">' + W(p) + "</span>" : "") + "</button>" : "") + (B.length ? '<div class="tfRoomDevices">' + B.join("") + '</div><div class="tfRoomHeads">' + F.join("") + "</div>" : "") + "</div>";
  }
  const fe = () => [
    { key: "home", name: "Home", ids: zt.homeVacuums },
    ...zt.rooms.map((t) => ({ key: "room:" + t.id, name: t.name, room: t, ids: t.actions }))
  ], Je = (t, e, a) => t + " " + (t === 1 ? e : a), Le = () => (kt.favourites ?? Ln.favorite_entities ?? []).filter((t) => k[t]);
  function Zr() {
    if (!ri) {
      const e = Object.entries(Tn).sort((i, s) => s[1] - i[1]).map(([i]) => i), a = zt.rooms.flatMap((i) => i.actions);
      ri = [.../* @__PURE__ */ new Set([...Pr, ...e, ...a.filter((i) => w(i).on), ...a])];
    }
    const t = Le();
    return ri.filter((e) => k[e] && k[e].state !== "unavailable" && !t.includes(e));
  }
  let vi = !1;
  const sr = 6;
  function te() {
    if (!vi || kt.favSeeded || !zt.rooms.length || v) return;
    const t = (a) => Object.keys(k).find((i) => ro(i) && a(i)), e = [t((a) => a.startsWith("climate.")), t((a) => a.startsWith("cover.") && /curtain/.test(a)), t((a) => a.startsWith("valve.")), zt.security.locks[0]];
    kt = { ...kt, favourites: [.../* @__PURE__ */ new Set([...kt.favourites ?? Ln.favorite_entities ?? [], ...e.filter(Boolean)])].slice(0, sr), favSeeded: !0 }, Ba();
  }
  const ba = () => kt.suggest ?? !Ln.hide_suggested_entities;
  function fn() {
    const t = new Set(v ? [] : kt.favHidden || []), e = Le().filter((s) => !t.has(s)), a = ba() ? Zr().filter((s) => !t.has(s) && nl(s)) : [], i = Math.max(sr, e.length);
    return [...e, ...a].slice(0, v && !ss() ? i : Math.min(Gg, i));
  }
  const yi = (t) => {
    const e = Le().includes(t);
    return '<button class="tfStar" type="button" data-star="' + W(t) + '" aria-pressed="' + e + '" aria-label="Favourite: ' + W(xt(t)) + '">' + jg(e) + "</button>";
  };
  function In(t, { area: e = !1, star: a = !1, plain: i = !1, say: s = null, alert: d = !1 } = {}) {
    var F, P, j, D, J, H;
    const p = i && ((J = (F = r()) == null ? void 0 : F.devices) == null ? void 0 : J[(D = (j = (P = r()) == null ? void 0 : P.entities) == null ? void 0 : j[t]) == null ? void 0 : D.device_id]), f = p && (p.name_by_user || p.name) || xt(t), u = t.split(".")[0], x = !i && Oi.includes(u) ? w(t) : null, C = x ? x.on : ["on", "open", "playing"].includes((H = k[t]) == null ? void 0 : H.state), S = i ? null : x ? x.button : Ar.includes(u) ? { act: Rt(u, "toggle", t), label: "Turn " + xt(t) + (C ? " off" : " on") } : u === "scene" || u === "script" ? { act: Rt(u, "turn_on", t), label: "Run " + xt(t) } : null, E = (s ?? Ie(t)) + (e && Me.get(t) ? " · " + Me.get(t) : ""), B = (x == null ? void 0 : x.icon) || Ra(t);
    return '<div class="activityRow' + (S ? " tfPlug" : "") + (C ? " on" : "") + (a ? " tfPick" : "") + (d ? " alert" : "") + '" data-k="' + W((e ? "fav:" : "row:") + t) + '" data-tone="' + (u === "light" ? "light" : (x == null ? void 0 : x.tone) || "blue") + '"' + Bo(t) + ">" + (S && !a ? '<button class="tfIcon" type="button" data-act="' + S.act + '" aria-label="' + W(S.label) + '"' + ve(t, B) + "></button>" : '<div class="tfIcon" aria-hidden="true"' + ve(t, B) + "></div>") + '<button class="tfName" type="button" data-more="' + W(t) + '" aria-label="' + W(f + ", " + E + ". More info") + '"><span class="activityRowName">' + W(f) + '</span><span class="activityRowMeta">' + W(E) + "</span></button>" + (a ? yi(t) : "") + "</div>";
  }
  const mn = () => {
    var t;
    return k[(t = kt.sources) == null ? void 0 : t.weather] ? kt.sources.weather : k["weather.forecast_home"] ? "weather.forecast_home" : Object.keys(k).find((e) => e.startsWith("weather."));
  };
  function xi() {
    var a;
    const t = (i) => Object.keys(k).filter((s) => s.startsWith("binary_sensor.") && i.includes($t(s).device_class));
    return ((a = Vi.alert_entities) != null && a.length ? Vi.alert_entities : [...t(["moisture", "smoke", "gas"]).map((i) => ({ entity: i, severity: "alert" })), ...t(Ds).map((i) => ({ entity: i, severity: "warning" }))]).filter((i) => k[i.entity]).map((i) => ({ ...i, on: ["on", "open", "unlocked", "triggered", "problem"].includes(k[i.entity].state) }));
  }
  function wa() {
    const t = Object.keys(Cr), e = /* @__PURE__ */ new Set(), a = [];
    (Ln.shortcuts || []).forEach((d) => {
      if (d.type === "summary") {
        if (!t.includes(d.key) || e.has(d.key)) return;
        e.add(d.key);
      }
      a.push(d);
    }), t.forEach((d) => {
      e.has(d) || a.push({ type: "summary", key: d });
    });
    const i = Xs().sumOrder || [], s = (d) => d.type === "summary" && i.includes(d.key) ? i.indexOf(d.key) : i.length;
    return i.length ? a.map((d, p) => [d, p]).sort((d, p) => s(d[0]) - s(p[0]) || d[1] - p[1]).map(([d]) => d) : a;
  }
  function Hh() {
    var j;
    const t = ((j = r()) == null ? void 0 : j.entities) || {}, e = (D) => $t(D).device_class, a = Object.keys(k).filter((D) => D.startsWith("sensor.") && e(D) === "battery" || D.startsWith("binary_sensor.") && ["battery", "problem"].includes(e(D))), i = zt.rooms.flatMap((D) => D.plants.map((J) => J.id));
    if (!a.length && !i.length) return null;
    const s = (D) => {
      var H;
      const J = (H = t[D]) == null ? void 0 : H.device_id;
      return !!J && Object.keys(k).some((U) => {
        var ot;
        return U.startsWith("binary_sensor.") && ((ot = t[U]) == null ? void 0 : ot.device_id) === J && e(U) === "battery_charging" && k[U].state === "on";
      });
    }, d = (D) => D.startsWith("vacuum.") ? $t(D).battery_level <= 20 && k[D].state !== "docked" : D.startsWith("binary_sensor.") ? e(D) === "battery" && k[D].state === "on" : parseFloat(k[D].state) <= 20 && !s(D), p = [...a, ...zt.vacuums].filter((D) => k[D] && d(D)), f = [...a.filter((D) => e(D) === "problem" && k[D].state === "on"), ...i.filter((D) => {
      var J;
      return ((J = k[D]) == null ? void 0 : J.state) === "problem";
    })], u = a.filter((D) => k[D].state === "unavailable"), x = [.../* @__PURE__ */ new Set([...p, ...f, ...u])], C = (D) => {
      const J = parseFloat(k[D].state);
      return e(D) === "battery" && Number.isFinite(J) ? J : 101;
    }, S = [...i, ...zt.vacuums, ...[...a].sort((D, J) => C(D) - C(J))].filter((D) => k[D] && !x.includes(D)), E = /* @__PURE__ */ new Map();
    S.forEach((D) => {
      var H;
      const J = ((H = zt.areaOf) == null ? void 0 : H.call(zt, D)) || "";
      E.set(J, [...E.get(J) || [], D]);
    });
    const B = (D) => {
      const J = zt.rooms.findIndex((H) => H.id === D);
      return D === "" ? 1 / 0 : J < 0 ? zt.rooms.length : J;
    }, F = [...E.keys()].sort((D, J) => B(D) - B(J)), P = (D) => {
      var J, H, U, ot;
      return ((J = zt.rooms.find((Lt) => Lt.id === D)) == null ? void 0 : J.name) || ((ot = (U = (H = r()) == null ? void 0 : H.areas) == null ? void 0 : U[D]) == null ? void 0 : ot.name) || D;
    };
    return {
      value: [p.length && Je(p.length, "low battery", "low batteries"), f.length && Je(f.length, "problem", "problems"), u.length && Je(u.length, "unavailable device", "unavailable devices")].filter(Boolean).join(", ") || "All good",
      plain: !0,
      groups: [{ name: "Needs attention", ids: x, alert: !0 }, ...F.map((D) => ({ name: D ? P(D) : F.length > 1 ? "Other devices" : "Devices", ids: E.get(D) }))].filter((D) => D.ids.length)
    };
  }
  const Xs = () => v ? kt.home || {} : kt, Js = (t) => Nu.includes(t) ? (Xs().shownSums || []).includes(t) : !(Xs().hiddenSums || []).includes(t);
  function Oh(t, e, a) {
    const i = t.flatMap((E) => a(E, /^cover\./)), s = i.filter((E) => {
      var B;
      return ["open", "opening"].includes((B = k[E]) == null ? void 0 : B.state);
    }).length, d = Object.keys(k).filter((E) => E.startsWith("person.")), p = d.filter((E) => {
      var B;
      return ((B = k[E]) == null ? void 0 : B.state) === "home";
    }).length, f = zt.security.openings.filter((E) => k[E]), u = f.filter((E) => k[E].state === "on").length, x = Object.keys(k).filter((E) => E.startsWith("binary_sensor.") && $t(E).device_class === "moisture"), C = x.filter((E) => k[E].state === "on").length, S = zt.vacuums.filter((E) => k[E]);
    return {
      covers: i.length && { value: s ? s + " open" : "All closed", groups: e((E) => a(E, /^cover\./)) },
      people: d.length && { value: p ? p + " home" : "Nobody home", groups: [{ name: "People", ids: d }] },
      openings: f.length && { value: u ? u + " open" : "All closed", groups: [{ name: "Doors and windows", ids: f }] },
      leaks: x.length && { value: C ? Je(C, "leak", "leaks") : "All dry", groups: [{ name: "Leak sensors", ids: x }] },
      vacuum: S.length && { value: Gt(k[S[0]].state), groups: [{ name: "Vacuum", ids: S }] }
    };
  }
  function Kr(t = !1) {
    var Bt;
    const e = zt.rooms, a = zt.security, i = (ht, St) => ht.actions.filter((Yt) => St.test(Yt)), s = (ht) => e.map((St) => ({ name: St.name, ids: ht(St) })).filter((St) => St.ids.length), d = e.flatMap((ht) => ht.lights), p = d.filter((ht) => {
      var St;
      return ((St = k[ht]) == null ? void 0 : St.state) === "on";
    }).length, f = e.map((ht) => ht.readings.find((St) => $t(St).device_class === "temperature")).filter(Boolean).map((ht) => Number(k[ht].state)).filter(Number.isFinite), [u, x] = [qe(Math.min(...f)), qe(Math.max(...f))], C = e.flatMap((ht) => i(ht, /^media_player\./)), S = C.filter((ht) => {
      var St;
      return ((St = k[ht]) == null ? void 0 : St.state) === "playing";
    }).length, E = xi(), B = E.filter((ht) => ht.severity === "warning" && ht.on).length, F = a.locks.filter((ht) => {
      var St;
      return ["unlocked", "jammed", "open"].includes((St = k[ht]) == null ? void 0 : St.state);
    }).length, P = a.alarms.filter((ht) => {
      var St;
      return ((St = k[ht]) == null ? void 0 : St.state) === "disarmed";
    }).length, j = B ? Je(B, "warning", "warnings") : null, D = F ? F + " unlocked" : P ? P + " disarmed" : j ? null : "All secure", J = Hh(), H = e.flatMap((ht) => ht.solar), U = H.find((ht) => ht.endsWith("_power")), ot = {
      light: d.length && { value: p ? p + " on" : "All off", groups: s((ht) => ht.lights) },
      climate: f.length && { value: u === x ? u + "°" : u + " - " + x + "°", groups: s((ht) => [...ht.readings.filter((St) => ["temperature", "humidity"].includes($t(St).device_class)), ...i(ht, /^(climate|humidifier)\./)]) },
      security: (a.alarms.length || a.locks.length) && { value: [j, D].filter(Boolean).join(", "), groups: [{ name: "Alarm and locks", ids: [...a.alarms, ...a.locks] }, { name: "Doors and windows", ids: a.openings }].filter((ht) => ht.ids.length) },
      media_players: C.length && { value: S ? S + " playing" : "No media playing", groups: s((ht) => i(ht, /^media_player\./)) },
      maintenance: J,
      energy: zt.grid && { value: Ro(Number(((Bt = k[U]) == null ? void 0 : Bt.state) || 0) * 1e3 + Number(k[zt.grid].state)) + " now", groups: [{ name: "Energy", ids: [...H, zt.grid] }] },
      ...Oh(e, s, i)
    }, Lt = [], Ht = E.filter((ht) => ht.severity !== "warning" && ht.on);
    return Ht.length && Lt.push({ key: "alerts", name: "Alerts", icon: "mdi:alarm-plus", colour: "#f44336", value: Je(Ht.length, "active alert", "active alerts"), groups: [{ name: "Active", ids: Ht.map((ht) => ht.entity) }] }), wa().forEach((ht) => {
      ht.type !== "summary" ? Lt.push({ key: "path:" + ht.path, name: ht.label || ht.path, icon: ht.icon || "mdi:link-variant", colour: "", value: "" }) : !ht.hidden && ot[ht.key] && (t || Js(ht.key)) && Lt.push({ key: ht.key, ...Cr[ht.key], ...ot[ht.key] });
    }), Lt;
  }
  const Nh = (t) => '<div class="activityRow tap tfSum" role="button" tabindex="0" data-summary="' + W(t.key) + '" data-k="sum:' + W(t.key) + '" aria-label="' + W(t.name + (t.value ? ", " + t.value : "")) + '"' + (t.key === "alerts" ? ' style="--sum:' + t.colour + ';--sum-ink:#ffffff"' : t.key === "climate" ? ' style="' + Wr() + '"' : t.colour && Za(t.colour) ? ' style="' + Za(t.colour).slice(1) + '"' : "") + ">" + (t.key === "climate" ? Us : "") + '<div class="tfIcon" aria-hidden="true"' + ve(t.id || "", t.icon, t.name) + '></div><div><div class="activityRowName">' + W(t.name) + "</div>" + (t.value ? '<div class="activityRowMeta">' + W(t.value) + "</div>" : "") + "</div></div>";
  function zc(t) {
    const e = Le();
    kt = { ...kt, favourites: e.includes(t) ? e.filter((a) => a !== t) : [...e, t], favHidden: (kt.favHidden || []).filter((a) => a !== t) }, Ba(), Re();
  }
  function Gc(t) {
    document.querySelector("home-assistant") && (window.history.pushState(null, "", t), window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: !1 } })));
  }
  function $c(t, e) {
    if (t.startsWith("path:")) {
      Gc(t.slice(5));
      return;
    }
    us("summary:" + t, e);
  }
  async function Ih() {
    const t = (p) => Promise.resolve().then(() => Y(p)).catch(() => null), [e, a, i, s] = await Promise.all([
      t({ type: "frontend/get_user_data", key: Iu }),
      t({ type: "frontend/get_system_data", key: "home" }),
      t({ type: "frontend/get_system_data", key: "security" }),
      t({ type: "usage_prediction/common_control" })
    ]), d = (e == null ? void 0 : e.value) || {};
    kt = { favourites: d.favourites ?? null, sources: d.sources, hiddenSums: d.hiddenSums, shownSums: d.shownSums, home: d.home, dash: d.dash, named: d.named, favHidden: d.favHidden, suggest: d.suggest, favSeeded: d.favSeeded, favsTitle: d.favsTitle, areaOrder: d.areaOrder }, Ln = (a == null ? void 0 : a.value) || {}, Vi = (i == null ? void 0 : i.value) || {}, Pr = Array.isArray(s == null ? void 0 : s.entities) ? s.entities : [], ri = null, Object.keys(k).length && Re(), Fh(), vi = !0, te();
  }
  const Uc = "HomeCore";
  async function Fh() {
    var i, s, d;
    const t = location.pathname.split("/")[1], e = kt.named || [];
    if (!((s = (i = r()) == null ? void 0 : i.user) != null && s.is_admin) || !t || e.includes(t)) return;
    const a = () => {
      kt = { ...kt, named: [...e, t] }, Ba();
    };
    try {
      const p = (d = await Y({ type: "lovelace/dashboards/list" })) == null ? void 0 : d.find((x) => x.url_path === t);
      if (!p || p.mode === "yaml") return;
      if (p.title === Uc) {
        a();
        return;
      }
      const f = await Y({ type: "lovelace/config", url_path: t }), u = ((f == null ? void 0 : f.views) || []).flatMap((x) => [...x.cards || [], ...(x.sections || []).flatMap((C) => C.cards || [])]);
      if (!u.length || !u.every((x) => (x == null ? void 0 : x.type) === "custom:homecore-card" && !x.page)) return;
      await Y({ type: "lovelace/dashboards/update", dashboard_id: p.id, title: Uc }), a();
    } catch {
    }
  }
  let lr = null, Qs = 0, tl = !1;
  const Yc = (t) => {
    const e = t.split(".")[0], a = $t(t).device_class;
    return zg.includes(e) && (e !== "binary_sensor" || Ds.includes(a) || !!$u[a]);
  }, el = (t) => t.startsWith("binary_sensor.") ? $u[$t(t).device_class] : null;
  async function qh() {
    var t;
    if (!(tl || Date.now() - Qs < 30 * 1e3)) {
      tl = !0, Qs = Date.now();
      try {
        const e = Object.keys(((t = r()) == null ? void 0 : t.states) || {}).filter(Yc), a = e.length ? await Y({ type: "logbook/get_events", start_time: new Date(Date.now() - 24 * 3600 * 1e3).toISOString(), end_time: (/* @__PURE__ */ new Date()).toISOString(), entity_ids: e }) : null;
        lr = Array.isArray(a) ? a.filter((i) => i.entity_id && i.state != null && i.when) : null;
      } catch {
        lr = null;
      }
      tl = !1, Re();
    }
  }
  function Wh() {
    const t = /* @__PURE__ */ new Map(), e = /* @__PURE__ */ new Map(), a = (s) => {
      if (!k[s.entity_id] || !Yc(s.entity_id) || !nl(s.entity_id) || ["unavailable", "unknown"].includes(s.state)) return;
      if (el(s.entity_id)) {
        const p = e.get(s.entity_id);
        s.state === "on" ? (!p || s.when > p.when + 1) && e.set(s.entity_id, { ...s, alarm: !0, cleared: null }) : p && !p.cleared && s.when > p.when && (p.cleared = s.when);
        return;
      }
      const d = t.get(s.entity_id);
      (!d || s.when > d.when + 1) && t.set(s.entity_id, s);
    };
    [...lr || []].sort((s, d) => s.when - d.when).forEach(a);
    const i = lr ? Qs / 1e3 - 5 : 0;
    return Object.keys(k).forEach((s) => {
      var f;
      const d = k[s], p = d.last_changed ? Date.parse(d.last_changed) / 1e3 : 0;
      p > i && a({ entity_id: s, state: d.state, when: p, context_user_id: (f = d.context) == null ? void 0 : f.user_id });
    }), [...t.values(), ...e.values()].sort((s, d) => d.when - s.when).slice(0, $g);
  }
  function Vh(t) {
    var i;
    const e = t.context_user_id && Object.keys(k).find((s) => s.startsWith("person.") && $t(s).user_id === t.context_user_id);
    if (e) return xt(e);
    const a = (i = r()) == null ? void 0 : i.user;
    return a && t.context_user_id === a.id ? a.name : ["automation", "script"].includes(t.context_domain) || t.context_event_type === "automation_triggered" ? t.context_name || "Home Assistant" : "";
  }
  function jh(t) {
    const e = t.entity_id.split(".")[0], a = String(t.state);
    return e === "lock" ? { locked: "locked", unlocked: "unlocked", open: "opened", jammed: "jammed", locking: "locking", unlocking: "unlocking" }[a] || Gt(a).toLowerCase() : e === "cover" || e === "valve" ? { open: "opened", closed: "closed", opening: "opening", closing: "closing" }[a] || Gt(a).toLowerCase() : e === "binary_sensor" ? a === "on" ? "opened" : "closed" : e === "climate" ? a === "off" ? "turned off" : "set to " + Gt(a).toLowerCase() : e === "media_player" ? { playing: "started playing", paused: "paused", idle: "stopped", off: "turned off", standby: "turned off", on: "turned on" }[a] || Gt(a).toLowerCase() : e === "alarm_control_panel" ? (Gu[a] || Gt(a)).toLowerCase() : e === "vacuum" ? { cleaning: "started cleaning", docked: "docked", returning: "went home", paused: "paused", idle: "stopped" }[a] || Gt(a).toLowerCase() : a === "on" ? "turned on" : a === "off" ? "turned off" : Gt(a).toLowerCase();
  }
  function zh(t) {
    const e = t.entity_id, a = t.alarm && el(e), i = xt(e) + " " + (a ? a[0] : jh(t)), s = a ? ho(t.when * 1e3) + (t.cleared ? " · " + a[1] + " since " + ho(t.cleared * 1e3) : "") : [Vh(t), ho(t.when * 1e3)].filter(Boolean).join(" · ");
    return '<div class="activityRow' + (a ? " alert" : "") + '"><div class="tfIcon' + (a ? " alert" : "") + '" aria-hidden="true"' + ve(e, Ra(e)) + '></div><button class="tfName" type="button" data-more="' + W(e) + '" data-at="' + Math.round(t.when * 1e3) + '" aria-label="' + W(i + ", " + s + ". More info") + '"><span class="activityRowName">' + W(i) + '</span><span class="activityRowMeta">' + W(s) + "</span></button></div>";
  }
  let to = null, Zc = 0;
  const Gh = [["electricity", "Electricity", 4.3, "kWh"], ["solar", "Solar", 2.3, "kWh"], ["gas", "Gas", 0.21, "m³"], ["water", "Water", 0.2, "m³"]];
  async function Kc() {
    var e;
    if (Date.now() - Zc < 5 * 60 * 1e3) return;
    Zc = Date.now();
    const t = [];
    try {
      const a = ((e = await Y({ type: "energy/get_prefs" })) == null ? void 0 : e.energy_sources) || [], i = (s) => a.filter((d) => d.type === s).flatMap((d) => s === "grid" ? (d.flow_from || []).map((p) => p.stat_energy_from) : [d.stat_energy_from]).filter(Boolean);
      for (const [s, d, p] of [["electricity", "Electricity", i("grid")], ["solar", "Solar", i("solar")], ["gas", "Gas", i("gas")], ["water", "Water", i("water")]]) {
        if (!p.length) continue;
        const f = await Promise.all(p.map((u) => Promise.resolve(Y({ type: "recorder/statistic_during_period", statistic_id: u, calendar: { period: "day" }, types: ["change"] })).then((x) => Number(x == null ? void 0 : x.change) || 0, () => 0)));
        t.push({ key: s, name: d, id: p[0], ids: p, value: f.reduce((u, x) => u + x, 0), unit: $t(p[0]).unit_of_measurement || (s === "gas" || s === "water" ? "m³" : "kWh") });
      }
    } catch {
    }
    to = t, Re();
  }
  let ki = null, Xc = [];
  function al() {
    var d;
    const t = Xc = to != null && to.length ? to : Gh.map(([p, f, u, x]) => {
      if (p === "solar") {
        const S = Object.keys(k).find((E) => E.endsWith("_solar_today") && !E.includes("made_up_energy"));
        S && Number.isFinite(Number(k[S].state)) && (u = Number(k[S].state));
      }
      const C = "sensor.made_up_energy_" + p;
      return k[C] = { entity_id: C, state: String(u), last_changed: (/* @__PURE__ */ new Date()).toISOString(), attributes: { friendly_name: f + " today", unit_of_measurement: x, state_class: "total_increasing" } }, { key: p, name: f, id: C, value: u, unit: x };
    });
    Mt.clear(), t.some((p) => p.id === ki) || (ki = t[0].id);
    const e = t.map((p) => {
      const f = Number(p.value).toLocaleString(void 0, { maximumFractionDigits: p.value < 10 ? 2 : 1 }) + " " + p.unit, u = Ug[p.key], x = p.id === ki;
      return Mt.set(p.id, { name: p.name, text: f, icon: u }), '<div class="activityRow tap' + (x ? " picked" : "") + '" role="button" tabindex="0" data-energy-pick="' + W(p.id) + '" aria-pressed="' + x + '" aria-label="' + W(p.name + ", " + f) + '. Show its day in the graph"><div class="tfIcon" aria-hidden="true"' + ve("", u, p.name) + '></div><div><div class="activityRowName">' + W(p.name) + '</div><div class="activityRowMeta">' + W(f) + "</div></div></div>";
    }), a = t.find((p) => p.id === ki), i = (((d = de().opts.energy) == null ? void 0 : d.graph) || "above") === "below", s = '<div class="tfCardGraph tfDashGraph"><svg class="tfGraph" data-graph="' + W(a.id) + '" role="img" aria-label="' + W(a.name) + ', last 24 hours"></svg></div>';
    return dn("dash:energy", 0, "Energy today", e, s, Kr().some((p) => p.key === "energy") ? "summary:energy" : null, "tfDashCard tfDash-energy" + (i ? "" : " graphAbove"));
  }
  function Jc(t) {
    const e = M.querySelector(".tfDash-energy"), a = e == null ? void 0 : e.querySelector(".tfDashGraph svg");
    !a || t === ki || (ki = t, e.querySelectorAll("[data-energy-pick]").forEach((i) => {
      const s = i.dataset.energyPick === t;
      i.classList.toggle("picked", s), i.setAttribute("aria-pressed", String(s));
    }), a.dataset.graph = t, a.dataset.drawn = "", Sa.set("dash:energy", al()), Vd(!0));
  }
  const Qc = {
    electricity: [15, 12, 10, 10, 10, 12, 25, 45, 40, 30, 25, 30, 35, 30, 25, 25, 35, 60, 80, 70, 55, 45, 30, 20],
    gas: [2, 2, 2, 2, 3, 8, 18, 20, 12, 6, 4, 4, 4, 4, 4, 5, 8, 14, 16, 14, 10, 6, 3, 2],
    water: [0, 0, 0, 0, 0, 2, 12, 18, 8, 4, 3, 4, 6, 3, 2, 3, 4, 6, 10, 8, 5, 5, 3, 1]
  }, td = /* @__PURE__ */ new Map();
  async function $h(t) {
    const e = /* @__PURE__ */ new Date(), a = new Date(e).setHours(0, 0, 0, 0), i = e.getHours(), s = e.getMinutes() / 60, d = Array.from({ length: 24 }, (f, u) => u <= i ? 0 : null);
    if (!t.ids) {
      const f = Qc[t.key] || Qc.electricity, u = f.map((C, S) => S < i ? C : S === i ? C * s : 0), x = u.reduce((C, S) => C + S, 0) || 1;
      return d.map((C, S) => C == null ? null : t.value * u[S] / x);
    }
    const p = td.get(t.id);
    if (p && p.day === a && Date.now() - p.at < 5 * 60 * 1e3) return p.hours;
    try {
      const f = await Y({ type: "recorder/statistics_during_period", start_time: new Date(a).toISOString(), end_time: e.toISOString(), statistic_ids: t.ids, period: "hour", types: ["change"] });
      t.ids.forEach((C) => ((f == null ? void 0 : f[C]) || []).forEach((S) => {
        const E = typeof S.start == "number" ? S.start : Date.parse(S.start), B = new Date(E).getHours();
        E >= a && B < i && (d[B] += Number(S.change) || 0);
      }));
      const u = new Date(e).setMinutes(0, 0, 0), x = await Promise.all(t.ids.map((C) => Promise.resolve(Y({ type: "recorder/statistic_during_period", statistic_id: C, fixed_period: { start_time: new Date(u).toISOString(), end_time: e.toISOString() }, types: ["change"] })).then((S) => Number(S == null ? void 0 : S.change) || 0, () => 0)));
      d[i] = x.reduce((C, S) => C + S, 0);
    } catch {
    }
    return td.set(t.id, { at: Date.now(), day: a, hours: d }), d;
  }
  async function Uh(t, e) {
    const a = await $h(e);
    if (!t.isConnected) return;
    const i = Math.max(120, t.clientWidth || 260), s = Math.max(60, t.clientHeight || 130), d = 18, p = s - 18, f = i / 24, u = f * 0.72, x = (/* @__PURE__ */ new Date()).getHours(), C = a.map((j) => j ?? 0), S = Math.max(0, ...C), E = (j) => p - (S > 0 ? j / S * (p - d) : 0), B = (j) => j.toLocaleString(void 0, { maximumFractionDigits: j < 10 ? 2 : 1 }) + " " + e.unit, F = (j) => String(j).padStart(2, "0") + ":00", P = S > 0 ? C.indexOf(S) : -1;
    t.setAttribute("viewBox", "0 0 " + i + " " + s), t.setAttribute("aria-label", e.name + " today by the hour: " + B(e.value) + (P >= 0 ? ", most " + B(S) + " at " + F(P) : "")), t.innerHTML = [d, (d + p) / 2, p].map((j) => '<line x1="0" x2="' + i + '" y1="' + j + '" y2="' + j + '" stroke="var(--line)" stroke-width="1"/>').join("") + a.map((j, D) => j > 0 ? '<rect x="' + (D * f + (f - u) / 2).toFixed(1) + '" y="' + E(j).toFixed(1) + '" width="' + u.toFixed(1) + '" height="' + (p - E(j)).toFixed(1) + '" rx="2" fill="' + (D === x ? "var(--primary)" : "var(--text)") + '"' + (D === x ? "" : ' fill-opacity=".5"') + "/>" : "").join("") + [0, 6, 12, 18].map((j) => '<text x="' + (j * f).toFixed(1) + '" y="' + (s - 3) + '">' + String(j).padStart(2, "0") + "</text>").join("") + (P >= 0 ? '<text x="0" y="11">Most: ' + W(B(S)) + " at " + F(P) + "</text>" : "");
  }
  function Yh(t) {
    var e;
    (e = window.matchMedia) != null && e.call(window, "(prefers-reduced-motion: reduce)").matches || t.querySelectorAll("rect").forEach((a, i) => a.animate([{ transform: "scaleY(0)" }, { transform: "scaleY(1)" }], { duration: 500, delay: i * 18, easing: "cubic-bezier(.2,.7,.3,1)", fill: "backwards" }));
  }
  function ed(t) {
    var i;
    if ((i = window.matchMedia) != null && i.call(window, "(prefers-reduced-motion: reduce)").matches) return;
    const [e, a] = t.querySelectorAll("path");
    hh(t, a, [e].filter(Boolean));
  }
  let Xr = null, ol = 0;
  const nl = (t) => !t.startsWith("light.") || Yg.includes((Me.get(t) || "").toLowerCase()), il = () => Math.max(2, bn((M == null ? void 0 : M.clientWidth) || 0).n), ad = (t) => {
    const e = w(t);
    return e.sections.map((a, i) => a && (e.parts || [])[i]).filter(Boolean);
  }, Zh = (t) => ad(t).slice(0, Fn(t) - 1);
  function od(t) {
    const e = de().tiles;
    if (e) return e.filter((i) => k[i] || Dt(i));
    if (!Xr) {
      const i = (s) => {
        var d;
        return (((d = k[s]) == null ? void 0 : d.state) === "on" ? 1e6 : 0) + (Tn[s] || 0);
      };
      Xr = {
        lights: zt.rooms.flatMap((s) => s.lights).filter((s) => {
          var d;
          return nl(s) && ((d = k[s]) == null ? void 0 : d.state) !== "unavailable";
        }).sort((s, d) => i(d) - i(s) || xt(s).localeCompare(xt(d))),
        climates: zt.rooms.flatMap((s) => s.actions.filter((d) => d.startsWith("climate.")))
      };
    }
    const a = Xr.climates.filter((i) => k[i]).slice(0, t > 3 ? 2 : 1);
    return [...Xr.lights.filter((i) => k[i]).slice(0, Math.max(0, t - a.length)), ...a];
  }
  const rl = () => {
    var t;
    return ((t = kt.home) == null ? void 0 : t.welcome) ?? !0;
  }, Kh = () => {
    var e, a;
    const t = (e = r()) == null ? void 0 : e.user;
    return (t == null ? void 0 : t.name) || ((a = Object.values(k).find((i) => {
      var s;
      return i.entity_id.startsWith("person.") && (t == null ? void 0 : t.id) && ((s = i.attributes) == null ? void 0 : s.user_id) === t.id;
    })) == null ? void 0 : a.attributes.friendly_name) || "";
  }, nd = () => {
    var a, i;
    const t = /* @__PURE__ */ new Date(), e = ((i = (a = r()) == null ? void 0 : a.locale) == null ? void 0 : i.language) || void 0;
    return t.toLocaleTimeString(e, { hour: "2-digit", minute: "2-digit" }) + "  " + t.toLocaleDateString(e, { weekday: "long", day: "numeric", month: "long" });
  };
  setInterval(() => {
    M == null || M.querySelectorAll("[data-wx-clock]").forEach((t) => {
      const e = nd();
      t.textContent !== e && (t.textContent = e);
    });
  }, 1e4);
  const Xh = {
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
  function Jh() {
    var p, f;
    const t = mn(), e = t && k[t];
    if (!e) return "";
    const a = (p = e.attributes) == null ? void 0 : p.temperature, i = ((f = e.attributes) == null ? void 0 : f.temperature_unit) || "", s = rh(e.state, !1, e.state === "clear-night", "homewx");
    return '<span class="hcHomeWx"><button class="hcHomeWxIcon" type="button" data-hc-home-wx aria-label="Open the Weather page" title="Weather"><span class="wbWx ' + ("wb" + s.k[0].toUpperCase() + s.k.slice(1) + (s.night ? " wbNight" : "")) + '" aria-hidden="true">' + s.svg + '</span></button><span class="hcHomeWxWords">' + W(Xh[e.state] || e.state) + "</span>" + (a != null ? '<span class="hcHomeWxTemp">' + W(Math.round(a) + i) + "</span>" : "") + "</span>";
  }
  function id() {
    const t = M == null ? void 0 : M.querySelector(".tfDashTitle"), e = M == null ? void 0 : M.querySelector(".tfDashBarRow > *");
    if (!v || !t || !e) return;
    t.style.setProperty("--sums-end", Math.max(0, Math.round(t.getBoundingClientRect().right - e.getBoundingClientRect().right)) + "px");
    const a = t.querySelector(".hcHomeClock");
    a && t.style.setProperty("--wx-above", Math.round(t.getBoundingClientRect().bottom - a.getBoundingClientRect().top + 8) + "px");
  }
  const Qh = () => {
    const t = (/* @__PURE__ */ new Date()).getHours(), e = Kh();
    return (t >= 5 && t < 12 ? "Good morning" : t >= 12 && t < 18 ? "Good afternoon" : "Good evening") + (e ? ", " + e : "");
  }, rd = (t, e, a, i) => (s) => '<section class="card tfCard tfDashCard ' + t + '" data-tf data-k="' + e + '" aria-label="' + a + '">' + (i ? '<div class="activityHeader">' + (e === "favs" ? '<button class="activityTitle tfTitleBtn" type="button" data-more="favourites" aria-label="Favourites. More info">' + a + "</button>" : '<div class="activityTitle">' + a + "</div>") + "</div>" : "") + '<div class="activityRows">' + s + "</div></section>";
  function tf(t, e) {
    var p, f;
    t.dash = !0;
    const a = W(((f = (p = r()) == null ? void 0 : p.config) == null ? void 0 : f.location_name) || "Home");
    t.push({ key: "dash:title", html: '<h1 class="settingsTitle tfDashTitle" data-tf data-k="dash:title">' + ((v ? rl() : de().welcome) ? '<span class="tfGreeting">' + W(Qh()) + "</span>" : "") + (v ? '<span class="hcTitleLine"><span>' + a + '</span><span class="hcHomeClock" data-wx-clock>' + W(nd()) + "</span></span>" + Jh() : a) + "</h1>" }), e.length && t.push({ key: "sums", wrap: (u) => '<div class="tfDashBarRow" data-tf data-k="sums">' + rd("tfDash-bar", "sums-bar", "Summaries", !1)(u).replace(" data-tf", "") + "</div>", tiles: e.map((u) => ({ key: "sum:" + u.key, html: Nh(u) })) }), !v && Et().length && t.push({ key: "areas", html: Wt(0) });
    const i = fn();
    if (i.length && t.push({ key: "favs", wrap: rd("tfDash-favs", "favs", "Favourites", Qr()), tiles: i.map((u) => ({ key: "fav:" + u, html: In(u, { area: !0 }) })) }), v)
      return Kc(), yd() && t.push({ key: "dash:energy", html: al() }), ol = il(), od(0).forEach((u) => t.push({
        key: "dash:tile:" + u,
        wrap: (x) => '<div class="tfDashTiles" data-tf data-k="dash:tile:' + W(u) + '">' + x + "</div>",
        tiles: [{ key: u, html: se(Dt(u), u) }]
      })), t;
    const s = Wh();
    t.push({ key: "dash:act", html: dn("dash:act", 0, "Activity", s.length ? s.map(zh) : ['<p class="tfDashNone">Nothing has changed in the last day.</p>'], "", null, "tfDashCard tfDash-act") }), t.push({ key: "dash:energy", html: al() });
    const d = il();
    return ol = d, od(d >= 3 ? d : d * 2).forEach((u) => t.push({
      key: "dash:tile:" + u,
      wrap: (x) => '<div class="tfDashTiles" data-tf data-k="dash:tile:' + W(u) + '">' + x + "</div>",
      tiles: [{ key: u, html: be(u) ? se(Dt(u), u) : pn(u, !1, Zh(u)) }]
    })), qh(), Kc(), t;
  }
  const cr = 252, he = 16, ef = 200, af = Math.round(cr * 1.25), of = 60, Ha = of + he, nf = 3, sd = {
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
  }, rf = ["wx", "favs", "act", "energy", "avg"], ld = ["XS", "S", "M", "L", "XL"], cd = ld.length, sf = ["Narrow", "Wide", "Really wide"], lf = { wx: 5, areas: 5, favs: 5, act: 5, energy: 4, avg: 4, aq: 4, pollen: 4, radar: 4, hourly: 4, sun: 4, moon: 4, uv: 4, humidity: 4, pressure: 4, wind: 4, visibility: 4 }, dd = (t) => !t.includes(".") || !k[t] || t.startsWith("light.") && On(t) ? cd : Math.min(cd, ad(t).length + 1), Fn = (t) => {
    const e = de().opts[t] || {}, a = dd(t), i = Number(e.h) || (e.tall ? 5 : lf[t] || pd);
    return Math.max(1, Math.min(a, i));
  }, pd = 2, cf = 90, ud = 60, Oa = (t) => {
    var e;
    return sd[t] || (t.startsWith("room:") ? ((e = Ct.find((a) => "room:" + a.id === t)) == null ? void 0 : e.name) || "Area" : xt(t));
  }, df = 128;
  let va = !1, ae = null, ca = null, sl = !1, qn = /* @__PURE__ */ new Map(), Jr = 0, gn = 0;
  const Io = ["title", "sums"], bn = (t) => {
    const e = Math.max(1, Math.floor((t + he) / (ef + he)));
    return { n: e, w: Math.max(1, Math.min(af, Math.floor((t - (e - 1) * he) / e))) };
  }, ll = () => Vt(Ct), pf = () => {
    var e;
    const t = new Set(((e = kt.home) == null ? void 0 : e.areasOff) || []);
    return ll().filter((a) => !t.has(a.id)).map((a) => "room:" + a.id);
  };
  function uf() {
    const t = pf();
    return {
      cells: {},
      spans: { favs: 2 },
      hidden: Object.keys(sd).filter((e) => {
        var a, i;
        return !["title", ...((a = kt.home) == null ? void 0 : a.sums) === !1 ? [] : ["sums"], ...((i = kt.home) == null ? void 0 : i.favs) === !1 ? [] : ["favs"], ...bf() ? ["wx"] : [], ...yd() ? ["energy"] : []].includes(e);
      }),
      opts: { favs: { h: 5 }, ...Object.fromEntries(t.map((e) => [e, { h: 5 }])) },
      tiles: t,
      known: rn,
      areasOff: []
    };
  }
  const de = () => v ? uf() : cl(), cl = () => {
    let t = { cells: {}, spans: {}, hidden: [], opts: {}, ...kt.dash || {} };
    t.sumsOff && (t = { ...t, hidden: [...t.hidden, "sums"] });
    const e = rn.filter((a) => !(t.known || []).includes(a) && !t.hidden.includes(a));
    return e.length ? { ...t, hidden: [...t.hidden, ...e] } : t;
  };
  function Wn(t) {
    v || (kt = { ...kt, dash: { ...t, known: rn } }, Ba());
  }
  function Vn() {
    const t = (e) => M.querySelector(e);
    return [
      ["title", t(".tfDashTitle"), "full"],
      ["sums", t(".tfDashBarRow"), "full"],
      ["wx", po.wx, 2],
      ["areas", t(".tfAreas"), "areas"],
      ["favs", t(".tfDash-favs"), 2],
      ["act", t(".tfDash-act"), 2],
      ["energy", t(".tfDash-energy"), 2],
      ["avg", po.avg, 2],
      ...rn.map((e) => [e, po[e], Vs[e] || 1]),
      ...[...M.querySelectorAll(".tfDashTiles > [data-k]")].map((e) => [e.dataset.k, e, 1, !0])
    ].filter(([, e]) => e == null ? void 0 : e.isConnected).map(([e, a, i, s = !1]) => ({ key: e, el: a, span: i, tile: s }));
  }
  const hd = (t, e, a) => {
    var i;
    if (t.span === "full") return e;
    if (t.span === "areas") {
      const s = 2 * a + he;
      t.el.style.setProperty("--area-open", s + "px");
      const d = Math.ceil((s + Math.max(0, Et().length - 1) * (df + he) + he) / (a + he));
      return Math.max(Math.min(e, 2), Math.min(d, e - (((i = de().cells.areas) == null ? void 0 : i.col) || 0)));
    }
    return Math.min(e, de().spans[t.key] ?? t.span);
  }, fd = (t) => Fn(t.key), md = window.matchMedia("(max-width: 620px)"), hf = (t) => {
    const e = (t - 32 - 56) / 8, a = Math.ceil(Et().length / 8);
    return Math.max(1, Math.ceil((t * 982 / 1325 + 14 + a * e + (a - 1) * 8 + he) / Ha));
  };
  function gd(t, e, a = null) {
    const i = de().cells, s = t.every((f) => !i[f.key] || i[f.key].col + f.cols <= e), d = (f) => i[f.key] || { row: 1e9, col: 0 };
    return (() => {
      const f = /* @__PURE__ */ new Set(), u = /* @__PURE__ */ new Map(), x = (P, j, D, J) => {
        for (let H = j; H < j + J; H++) for (let U = P; U < P + D; U++) if (f.has(U + "," + H)) return !1;
        return !0;
      }, C = (P, j, D) => {
        for (let J = D; J < D + P.rows; J++) for (let H = j; H < j + P.cols; H++) f.add(H + "," + J);
        u.set(P.key, { col: j, row: D, cols: P.cols, rows: P.rows });
      }, S = (P, j, D) => {
        for (j = Math.max(0, Math.min(e - P.cols, j)), D = Math.max(0, D); !x(j, D, P.cols, P.rows); ) D++;
        C(P, j, D);
      }, E = (P) => {
        for (let j = 0; ; j++) for (let D = 0; D <= e - P.cols; D++) if (x(D, j, P.cols, P.rows)) {
          C(P, D, j);
          return;
        }
      };
      a && S(a, ae.col, ae.row);
      const B = t.filter((P) => P !== a), F = (P, j) => d(P).row - d(j).row || d(P).col - d(j).col;
      return s ? (B.filter((P) => i[P.key]).sort(F).forEach((P) => S(P, i[P.key].col, i[P.key].row)), B.filter((P) => !i[P.key]).forEach(E), u) : ([...B].sort(F).forEach(E), u);
    })();
  }
  function ff(t, e) {
    const a = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map(), s = (d, p, f) => {
      for (let u = p; u < p + f.rows; u++) for (let x = d; x < d + f.cols; x++) if (a.has(x + "," + u)) return !1;
      return !0;
    };
    return t.forEach((d) => {
      for (let p = 0; ; p++) {
        let f = 0;
        for (; f <= e - d.cols && !s(f, p, d); ) f++;
        if (!(f > e - d.cols)) {
          for (let u = p; u < p + d.rows; u++) for (let x = f; x < f + d.cols; x++) a.add(x + "," + u);
          i.set(d.key, { col: f, row: p, cols: d.cols, rows: d.rows });
          return;
        }
      }
    }), i;
  }
  function dl() {
    const t = de(), e = new Set(t.hidden), a = Vn().filter((p) => !Io.includes(p.key));
    let i = qn;
    if (!i.size) {
      const p = t.pegs || 4, f = a.filter((u) => !e.has(u.key));
      f.forEach((u) => {
        u.cols = hd(u, p, cr), u.rows = fd(u) ?? pd;
      }), i = gd(f, p);
    }
    const s = (p) => !e.has(p.key) && i.get(p.key) || { row: 1e9, col: 0 };
    a.sort((p, f) => s(p).row - s(f).row || s(p).col - s(f).col);
    const d = (t.phone || []).map((p) => a.find((f) => f.key === p && !e.has(p))).filter(Boolean);
    return [...d, ...a.filter((p) => !d.includes(p))];
  }
  const mf = () => {
    const t = dl();
    t.forEach((e, a) => e.el.style.setProperty("--o", String(3 + a))), pl([...Vn().filter((e) => Io.includes(e.key)), ...t].map((e) => e.el));
  };
  function pl(t) {
    if (ae) return;
    const e = o.activeElement;
    let a = null;
    for (const i of new Set(t.map((s) => {
      for (; s && s.parentElement !== M; ) s = s.parentElement;
      return s;
    }).filter(Boolean))) {
      const s = a ? a.nextSibling : M.querySelector(":scope > [data-tf]");
      if (i !== s)
        try {
          M.moveBefore ? M.moveBefore(i, s) : M.insertBefore(i, s);
        } catch {
          M.insertBefore(i, s);
        }
      a = i;
    }
    e && e !== o.activeElement && e.isConnected && e.focus({ preventScroll: !0 });
  }
  const Mi = (t, e) => Wn({ ...t, cells: e, pegs: bn(M.clientWidth).n });
  function ul(t) {
    const e = M == null ? void 0 : M.querySelector('.tfAreas[data-k="areas"] .tfAreaGallery'), a = e == null ? void 0 : e.querySelector(".tfAreaPanel.active");
    if (!a || e.scrollWidth <= e.clientWidth) return;
    const i = e.getBoundingClientRect(), s = a.getBoundingClientRect(), d = s.right > i.right ? s.right - i.right : s.left < i.left ? s.left - i.left : 0;
    d && e.scrollBy({ left: d, behavior: t ? "smooth" : "auto" });
  }
  function Qe() {
    var J;
    if (requestAnimationFrame(() => ul(!1)), setTimeout(() => ul(!1), 360), !g || !M) return;
    const t = M.clientWidth, e = t < 2 * cr + he, a = h.classList.contains("tfDash");
    v && (va = !1), h.classList.toggle("tfOverview", v);
    const { n: i, w: s } = e ? { n: 2, w: Math.floor((t - he) / 2) } : bn(t);
    Pa.classList.add("tfPegs"), Pa.style.setProperty("--peg-n", i), Pa.style.setProperty("--peg-w", s + "px");
    const d = new Set(de().hidden);
    rn.forEach((H) => {
      var U;
      return (U = po[H]) == null ? void 0 : U.classList.toggle("tfNotAdded", d.has(H) && !(ae != null && ae.fromTray && ae.key === H));
    }), Ir(), h.classList.toggle("tfBoard", a), h.classList.toggle("tfEditing", a && va && !e);
    const p = l("dashEditNav");
    !a && wo && Bl(!1), p && v ? (p.hidden = !a, wo || (p.classList.remove("active"), p.setAttribute("aria-pressed", "false"), p.setAttribute("aria-label", "Edit Home page"), p.title = "Edit", p.innerHTML = Ts)) : p && (p.hidden = !a || e, p.classList.toggle("active", va), p.setAttribute("aria-pressed", String(va)), p.setAttribute("aria-label", va ? "Done editing" : "Edit custom dashboard"), p.title = va ? "Done" : "Edit", p.innerHTML = va ? Vu : Ts);
    const f = a ? Vn() : [];
    if ((!a || !v) && M.querySelectorAll(":scope > :is(.hcFloor,.hcFloorBox)").forEach((H) => H.remove()), !a) {
      M.style.height = "", M.querySelectorAll(".tfBoardItem").forEach((H) => {
        H.classList.remove("tfBoardItem", "tfBoardHidden"), H.style.left = H.style.top = H.style.width = H.style.height = "";
      }), (J = M.querySelector(".tfDash-act > .activityRows")) == null || J.style.removeProperty("max-height"), gl(!1), h.classList.contains("tfDash") && mf(), Pe();
      return;
    }
    if (v) {
      yf(f, t, e), id(), requestAnimationFrame(id);
      return;
    }
    M.style.setProperty("--peg-w", s + "px");
    const u = new Set(de().hidden), x = s + he;
    ae != null && ae.fromTray && u.delete(ae.key), f.forEach((H) => H.el.classList.toggle("tfBoardHidden", u.has(H.key)));
    const C = f.filter((H) => !u.has(H.key) && getComputedStyle(H.el).display !== "none");
    let S = 0;
    C.filter((H) => Io.includes(H.key)).forEach((H) => {
      H.el.classList.add("tfBoardItem"), Object.assign(H.el.style, { width: t + "px", height: "", left: "0px", top: S + "px" });
      const U = H.key === "sums" && H.el.querySelector(".tfDash-bar"), ot = U ? U.querySelectorAll(".activityRow").length : 0;
      U && (U.style.maxWidth = "none");
      for (let Lt = 1; U && Lt <= ot && (U.style.setProperty("--bar-cols", String(Math.ceil(ot / Lt))), !(U.offsetWidth <= t)); Lt++)
        ;
      U && (U.style.maxWidth = ""), S += H.el.offsetHeight + he;
    }), gn = S;
    const E = C.filter((H) => !Io.includes(H.key));
    E.forEach((H) => {
      H.cols = hd(H, i, s), H.el.classList.add("tfBoardItem"), H.el.style.width = (H.cols === i ? t : H.cols * s + (H.cols - 1) * he) + "px", H.el.style.height = "", H.rows = fd(H) ?? Math.max(1, Math.ceil((H.el.offsetHeight + he - 6) / Ha)), H.key === "areas" && md.matches && (H.rows = hf(parseFloat(H.el.style.width)));
    });
    const B = ae && E.find((H) => H.key === ae.key), F = e && dl().map((H) => H.key), P = (H) => F.includes(H.key) ? F.indexOf(H.key) : -1, j = e ? ff([...E].sort((H, U) => P(H) - P(U)), i) : gd(E, i, B);
    j.forEach((H) => Object.assign(H, { x: H.cols === i ? 0 : H.col * x, y: gn + H.row * Ha, w: H.cols === i ? t : H.cols * s + (H.cols - 1) * he, h: H.rows * Ha - he })), E.forEach((H) => {
      const U = j.get(H.key);
      H.el.style.height = U.h + "px", H.el.dataset.rows = e && H.key === "wx" ? 5 : Fn(H.key), H.key === "areas" && H.el.querySelectorAll(".tfAreaPanel .tfRoomTile, .tfAreaStage>.tfRoomTile").forEach((ot) => {
        ot.dataset.rows = H.el.dataset.rows;
      }), H.el.toggleAttribute("data-narrow", !e && U.cols === 1 && i > 1), H.el.dataset.cols = U.cols, H.el.classList.contains("tfDac") && H.el.style.setProperty("--tf-dac-pad", U.h - cf + "px"), !(H === B && !ae.fromTray) && (H.el.style.left = U.x + "px", H.el.style.top = U.y + "px");
    }), e || (qn = j), pl([...C.filter((H) => Io.includes(H.key)), ...E.slice().sort((H, U) => j.get(H.key).row - j.get(U.key).row || j.get(H.key).col - j.get(U.key).col)].map((H) => H.el)), [["favs", ".tfDash-favs"], ["act", ".tfDash-act"]].forEach(([H, U]) => {
      const ot = j.get(H), Lt = ot && M.querySelector(U), Ht = Lt == null ? void 0 : Lt.querySelector(":scope > .activityRows"), Bt = Lt == null ? void 0 : Lt.querySelector(":scope > .activityHeader");
      if (!Ht || !Bt) return;
      const ht = Ht.getBoundingClientRect().top - Lt.getBoundingClientRect().top, St = ot.rows === 1 ? ot.h : Math.floor(ot.h - ht - parseFloat(getComputedStyle(Lt).paddingBottom)), Yt = Math.max(1, Math.floor(St / ud));
      Ht.style.setProperty("--fill-gap", (Yt > 1 ? (St - Yt * ud) / (Yt - 1) : 0).toFixed(2) + "px"), Ht.style.maxHeight = St + "px";
    }), Jr = Math.max(0, ...[...j.values()].map((H) => H.row + H.rows));
    let D = gn + Jr * Ha - he;
    D = gl(va && !e, E, j, D, i, s), M.style.height = D + "px", requestAnimationFrame(() => h.classList.add("tfBoardReady")), f.forEach((H) => ml.observe(H.el)), Vd(), Pe();
  }
  const Fo = { row: 337, nameGap: 16, sumsGap: 16, full: 1336, floorTop: 12, floorHead: 24, floorGap: 16 }, bd = { s: { w: 252, h: 136, rows: 2 }, m: { w: 252, h: 212, rows: 3 }, l: { w: 252, h: 288, rows: 4 } }, wd = () => {
    var t;
    return bd[(t = kt.home) == null ? void 0 : t.areaSize] ? kt.home.areaSize : "s";
  }, hl = () => {
    var t;
    return ["rows", "columns", "bento"].includes((t = kt.home) == null ? void 0 : t.areaLayout) ? kt.home.areaLayout : "bento";
  }, vd = () => {
    var t;
    return ((t = kt.home) == null ? void 0 : t.cardsAs) === "rows" ? "rows" : "stacked";
  }, gf = { byFloor: !0, bentoBoxes: !0, bentoMixed: !1, favsTitle: !1 }, Qr = () => v ? qo("favsTitle") : kt.favsTitle !== !1, bf = () => {
    var t;
    return !!((t = kt.home) != null && t.weather && mn());
  }, yd = () => {
    var t;
    return !!((t = kt.home) != null && t.energy && (to != null && to.length));
  }, qo = (t) => {
    var e;
    return ((e = kt.home) == null ? void 0 : e[t]) ?? gf[t];
  };
  function wf() {
    var s;
    const t = Object.values(((s = r()) == null ? void 0 : s.floors) || {}), e = new Set(t.map((d) => d.floor_id)), a = t.map((d) => ({ id: d.floor_id, name: d.name, rooms: Ct.filter((p) => p.floor === d.floor_id) })), i = Ct.filter((d) => !e.has(d.floor));
    return i.length && a.push({ id: "", name: t.length ? "Other areas" : "", rooms: i }), a;
  }
  const xd = (t) => t.classList.toggle("hcMore", t.scrollHeight - t.scrollTop - t.clientHeight > 1);
  let Te = null, kd = [], dr = /* @__PURE__ */ new Map();
  function fl(t) {
    let e = M.querySelector(".hcHomeLand");
    if (!t) {
      e == null || e.remove();
      return;
    }
    e || (e = Object.assign(document.createElement("div"), { className: "tfBoardLand hcHomeLand" }), M.appendChild(e)), Object.assign(e.style, { left: t.x + "px", top: t.y + "px", width: t.w + "px", height: t.h + "px" });
  }
  function vf(t) {
    if (!v || !wo || t.button !== 0 || M.clientWidth < 2 * cr + he) return;
    const e = t.target.closest(".tfBoardItem"), a = e && Vn().find((f) => f.el === e);
    if (!a || Io.includes(a.key) || be(a.key)) return;
    t.preventDefault();
    const i = M.getBoundingClientRect(), s = dr.get(a.key);
    Te = { key: a.key, el: e, on: !1, x0: t.clientX, y0: t.clientY, left: s.x, top: s.y, order: [...kd] };
    const d = (f) => {
      const u = f.clientX - Te.x0, x = f.clientY - Te.y0;
      if (!Te.on && Math.hypot(u, x) < 5) return;
      Te.on || (Te.on = !0, e.classList.add("tfDragging"), Ge() || e.animate([{ scale: "1" }, { scale: "1.05" }, { scale: "1.02" }], { duration: 260, easing: "cubic-bezier(.2,1.35,.4,1)" })), Object.assign(e.style, { left: Te.left + u + "px", top: Te.top + x + "px" });
      const C = f.clientX - i.left, S = f.clientY - i.top + M.scrollTop;
      let E = null, B = 1 / 0;
      if (dr.forEach((D, J) => {
        if (J === a.key || !Te.order.includes(J)) return;
        const H = Math.hypot(C - (D.x + D.w / 2), S - (D.y + D.h / 2));
        H < B && (B = H, E = { key: J, b: D });
      }), !E) return;
      const F = Te.order.filter((D) => D !== a.key), P = F.indexOf(E.key) + (C > E.b.x + E.b.w / 2 ? 1 : 0), j = [...F.slice(0, P), a.key, ...F.slice(P)];
      j.join() !== Te.order.join() ? (Te.order = j, Qe()) : fl(dr.get(a.key));
    }, p = () => {
      removeEventListener("pointermove", d), removeEventListener("pointerup", p), removeEventListener("pointercancel", p);
      const f = Te;
      Te = null, e.classList.remove("tfDragging"), f.on && Aa({ order: f.order }), Qe(), f.on && !Ge() && setTimeout(() => bc(e), 340);
    };
    addEventListener("pointermove", d), addEventListener("pointerup", p), addEventListener("pointercancel", p);
  }
  function yf(t, e, a) {
    var Ap;
    const i = new Set(de().hidden);
    t.forEach((mt) => mt.el.classList.toggle("tfBoardHidden", i.has(mt.key)));
    const s = t.filter((mt) => !i.has(mt.key) && getComputedStyle(mt.el).display !== "none"), d = he, p = a ? { w: Math.floor((e - d) / 2) } : bn(e), f = Math.min(e, Fo.full);
    let u = 0;
    const x = ss();
    h.classList.toggle("hcSumsFit", Ed()), h.classList.toggle("hcFavStrip", x);
    const C = s.filter((mt) => Io.includes(mt.key) || x && mt.key === "favs");
    C.sort((mt, Ot) => ["title", "sums", "favs"].indexOf(mt.key) - ["title", "sums", "favs"].indexOf(Ot.key)), C.forEach((mt) => {
      mt.el.classList.add("tfBoardItem"), mt.el.toggleAttribute("data-narrow", !1), Object.assign(mt.el.style, { width: (mt.key === "title" ? e : f) + "px", height: "", left: "0px", top: u + "px" });
      const Ot = mt.key !== "title" && (mt.el.querySelector(".tfDash-bar>.activityRows") || mt.key === "favs" && mt.el.querySelector(":scope>.activityRows")), He = Ot ? Ot.children.length : 0;
      if (Ot && (Ot.classList.remove("hcBarRows"), !a && Ot.scrollWidth > Ot.clientWidth + 1))
        for (let Zt = 2; Zt <= He && (Ot.classList.add("hcBarRows"), Ot.style.setProperty("--bar-cols", String(Math.ceil(He / Zt))), !(Ot.scrollWidth <= Ot.clientWidth + 1)); Zt++)
          ;
      u += mt.el.offsetHeight + (mt.key === "title" ? Fo.nameGap : Fo.sumsGap);
    });
    const S = ["favs", "wx", "energy"], E = (Te == null ? void 0 : Te.order) || ((Ap = kt.home) == null ? void 0 : Ap.order), B = E ? [...E.filter((mt) => S.includes(mt)), ...S.filter((mt) => !E.includes(mt))] : S;
    kd = B;
    const F = s.filter((mt) => S.includes(mt.key) && !(x && mt.key === "favs")).sort((mt, Ot) => B.indexOf(mt.key) - B.indexOf(Ot.key));
    dr = /* @__PURE__ */ new Map();
    const P = (mt, Ot) => {
      if (dr.set(mt.key, Ot), Object.assign(mt.el.style, { width: Ot.w + "px", height: Ot.h + "px" }), Te != null && Te.on && Te.key === mt.key) {
        fl(Ot);
        return;
      }
      Object.assign(mt.el.style, { left: Ot.x + "px", top: Ot.y + "px" });
    }, j = a ? e : 2 * p.w + d, D = Fo.row, J = vd() === "stacked" && !a && F.length > 0;
    let H = 0, U = 0, ot = u;
    F.forEach((mt) => {
      mt.el.classList.add("tfBoardItem"), mt.el.dataset.rows = 5, mt.el.dataset.cols = 2, mt.el.toggleAttribute("data-narrow", !1), !J && H && H + j > e && (u += U + d, H = 0, U = 0);
      let Ot = D;
      if ((a || mt.key === "favs") && (Object.assign(mt.el.style, { width: j + "px", height: "" }), Ot = mt.el.offsetHeight), J) {
        P(mt, { x: 0, y: ot, w: j, h: Ot }), ot += Ot + d;
        return;
      }
      P(mt, { x: H, y: u, w: j, h: Ot }), H += j + d, U = Math.max(U, Ot);
    }), F.length && !J && (u += U + d);
    const Lt = J ? j + d : 0, Ht = J ? e - j - d : e, Bt = a ? "l" : wd(), ht = bd[Bt], St = hl(), Yt = qo("byFloor"), ne = p.w, ge = ht.h, Se = a ? 2 : Math.max(1, Math.floor((Ht + d) / (ne + d))), no = new Map(s.filter((mt) => be(mt.key)).map((mt) => [mt.key, mt])), Va = (Yt ? wf() : [{ id: "", name: "", icon: "", rooms: Ct }]).map((mt) => ({ ...mt, cards: mt.rooms.map((Ot) => no.get("room:" + Ot.id)).filter(Boolean) })).filter((mt) => mt.cards.length), gs = St === "bento", bs = gs && qo("bentoMixed"), Hm = gs && Yt && qo("bentoBoxes"), Om = St === "columns" && Yt && !a, $o = 12, _p = (mt) => mt.name ? Fo.floorHead + Fo.floorGap : 0, xr = (mt, Ot, He) => {
      const Zt = /* @__PURE__ */ new Set(), pe = [];
      mt.cards.forEach((Jt, xo) => {
        const yn = bs && xo === 0 && Ot >= 2 && mt.cards.length > 1, ea = yn ? 2 : 1, Uo = yn && !a ? 2 : 1;
        Jt.el.classList.add("tfBoardItem"), Jt.el.dataset.cols = ea, Jt.el.toggleAttribute("data-narrow", !1);
        for (let Zn = 0; ; Zn++) {
          const Kn = [...Array(Math.max(0, Ot - ea + 1)).keys()].find((kr) => [...Array(ea).keys()].every((io) => [...Array(Uo).keys()].every((ws) => !Zt.has(Zn + ws + "," + (kr + io)))));
          if (Kn != null) {
            [...Array(ea).keys()].forEach((kr) => [...Array(Uo).keys()].forEach((io) => Zt.add(Zn + io + "," + (Kn + kr)))), pe.push({ it: Jt, r: Zn, c: Kn, sc: ea, sr: Uo });
            break;
          }
        }
      });
      const ue = Math.max(0, ...pe.map((Jt) => Jt.r + Jt.sr));
      gs && !a && pe.forEach((Jt) => {
        for (; Jt.r + Jt.sr < ue && !Zt.has(Jt.r + Jt.sr + "," + Jt.c) && Jt.sc === 1; )
          Zt.add(Jt.r + Jt.sr + "," + Jt.c), Jt.sr++;
      }), pe.forEach((Jt) => {
        Jt.it.el.dataset.rows = Math.min(5, Jt.sr * ht.rows), Object.assign(Jt.it.el.style, { width: Jt.sc * He + (Jt.sc - 1) * d + "px", height: Jt.sr * ge + (Jt.sr - 1) * d + "px" });
      });
      const Kt = [...Array(ue)].map(() => ge), xe = [];
      let La = _p(mt);
      return Kt.forEach((Jt, xo) => {
        xe[xo] = La, La += Jt + d;
      }), { h: La - (ue ? d : 0), places: pe.map((Jt) => ({ it: Jt.it, x: Jt.c * (He + d), y: xe[Jt.r], w: Jt.sc * He + (Jt.sc - 1) * d, h: Kt.slice(Jt.r, Jt.r + Jt.sr).reduce((xo, yn) => xo + yn, 0) + (Jt.sr - 1) * d })) };
    }, nc = new Map([...M.querySelectorAll(":scope > .hcFloor")].map((mt) => [mt.dataset.floor, mt])), ic = new Map([...M.querySelectorAll(":scope > .hcFloorBox")].map((mt) => [mt.dataset.floor, mt])), Cp = [], Nm = (mt, Ot, He, Zt) => {
      if (!mt.name) return;
      let pe = nc.get(mt.id);
      nc.delete(mt.id), pe || (pe = Object.assign(document.createElement("div"), { className: "hcFloor" }), pe.dataset.floor = mt.id, M.appendChild(pe)), pe.dataset.sig !== mt.name && (pe.dataset.sig = mt.name, pe.innerHTML = '<h2 class="hcFloorName">' + W(mt.name) + "</h2>"), Object.assign(pe.style, { left: Ot + "px", top: He + "px", width: Zt + "px" }), Cp.push(pe);
    }, Im = (mt, Ot, He, Zt, pe) => {
      let ue = ic.get(mt.id);
      ic.delete(mt.id), ue || (ue = Object.assign(document.createElement("div"), { className: "hcFloorBox" }), ue.dataset.floor = mt.id, ue.setAttribute("aria-hidden", "true"), M.prepend(ue)), Object.assign(ue.style, { left: Ot + "px", top: He + "px", width: Zt + "px", height: pe + "px" });
    }, Fm = (mt) => parseFloat(getComputedStyle(mt.cards[0].el).paddingLeft) || 0, rc = (mt, Ot, He, Zt, pe = 0) => {
      Nm(mt, He + pe, Zt, (Ot.w ?? e) - pe), Ot.places.forEach((ue) => P(ue.it, { x: He + ue.x, y: Zt + ue.y, w: ue.w, h: ue.h }));
    };
    if (Va.length && F.length && !J && (u += Fo.floorTop), Om) {
      let mt = 0, Ot = u;
      Va.forEach((He) => {
        const Zt = { ...xr(He, 1, ne), w: ne };
        mt && mt + ne > Ht && (u = Ot + d + Fo.floorTop, mt = 0), rc(He, Zt, Lt + mt, u), Ot = Math.max(Ot, u + Zt.h), mt += ne + d;
      }), u = Ot + d;
    } else if (Hm) {
      let mt = [{ x0: 0, x1: Ht, t: u }];
      const Ot = (Zt, pe) => Math.max(...mt.filter((ue) => ue.x1 > Zt && ue.x0 < pe).map((ue) => ue.t)), He = (Zt, pe, ue) => {
        const Kt = [];
        mt.forEach((xe) => {
          xe.x1 <= Zt || xe.x0 >= pe ? Kt.push(xe) : (xe.x0 < Zt && Kt.push({ x0: xe.x0, x1: Zt, t: xe.t }), xe.x1 > pe && Kt.push({ x0: pe, x1: xe.x1, t: xe.t }));
        }), Kt.push({ x0: Zt, x1: pe, t: ue }), mt = Kt.sort((xe, La) => xe.x0 - La.x0);
      };
      Va.forEach((Zt) => {
        const pe = Zt.cards.length + (bs && Zt.cards.length > 1 ? 3 : 0);
        let ue = a ? 2 : Math.min(Se, Math.max(bs && Zt.cards.length > 1 ? 2 : 1, pe <= 3 ? pe : Math.ceil(pe / 2)));
        for (; !a && ue > 1 && ue * ne + (ue - 1) * d + 2 * $o > Ht; ) ue--;
        let Kt = null;
        for (let ea = ue; ea >= (a ? ue : 1); ea--) {
          const Uo = Math.min(ne, Math.floor((Ht - 2 * $o - (ea - 1) * d) / ea)), Zn = { ...xr(Zt, ea, Uo), w: ea * Uo + (ea - 1) * d }, Kn = Zn.w + 2 * $o, kr = Zn.h + 2 * $o;
          mt.map((io) => io.x0).filter((io) => io + Kn <= Ht + 0.5).forEach((io) => {
            const ws = Ot(io, io + Kn);
            (!Kt || ws < Kt.t - 0.5) && (Kt = { cc: ea, inner: Uo, bw: Kn, h: kr, t: ws, x: io });
          });
        }
        if (!Kt) {
          const ea = Math.min(ne, Ht - 2 * $o), Uo = xr(Zt, 1, ea);
          Kt = { cc: 1, inner: ea, bw: ea + 2 * $o, h: Uo.h + 2 * $o, t: Ot(0, Ht), x: 0 };
        }
        const xe = { ...xr(Zt, Kt.cc, Kt.inner), w: Kt.cc * Kt.inner + (Kt.cc - 1) * d }, La = Kt.bw, Jt = Kt.h, xo = Kt.x, yn = Kt.t;
        Im(Zt, Lt + xo, yn, La, Jt), rc(Zt, xe, Lt + xo + $o, yn + $o, Fm(Zt)), He(xo, Math.min(Ht, xo + La + d), yn + Jt + d);
      }), u = Math.max(...mt.map((Zt) => Zt.t));
    } else {
      const mt = (Ot) => {
        var ue;
        if (!((ue = kt.home) != null && ue.fitTogether) || a) return Se;
        const He = J ? ot - d - u : null, Zt = (Kt) => {
          const xe = Ot.cards.length + (bs && Ot.cards.length > 1 && Kt >= 2 ? 3 : 0), La = Math.ceil(xe / Kt);
          return { holes: La * Kt - xe, rows: La, h: _p(Ot) + La * ge + (La - 1) * d, w: Kt * ne + (Kt - 1) * d };
        }, pe = (Kt) => Kt.holes === 0 || gs && Kt.holes === 1 && Kt.rows > 1;
        for (let Kt = 1; Kt <= Se; Kt++) {
          const xe = Zt(Kt);
          if (pe(xe) && xe.h <= (He ?? xe.w)) return Kt;
        }
        for (let Kt = 1; Kt <= Se; Kt++) {
          const xe = Zt(Kt);
          if (xe.h <= (He ?? xe.w)) return Kt;
        }
        return Se;
      };
      Va.forEach((Ot, He) => {
        He && (u += Fo.floorTop);
        const Zt = xr(Ot, mt(Ot), ne);
        rc(Ot, { ...Zt, w: Ht }, Lt, u), u += Zt.h + d;
      });
    }
    J && (u = Math.max(u, ot)), nc.forEach((mt) => mt.remove()), ic.forEach((mt) => mt.remove()), Te != null && Te.on || fl(null), M.style.height = Math.max(0, u - d) + "px", pl([...C.map((mt) => mt.el), ...F.map((mt) => mt.el), ...Cp, ...Va.flatMap((mt) => mt.cards.map((Ot) => Ot.el))]), gl(!1), t.forEach((mt) => [...mt.el.children].forEach((Ot) => Ot.toggleAttribute("inert", wo)));
    const sc = M.querySelector(".tfDash-favs>.activityRows");
    sc && (sc.classList.toggle("hcFadeList", !x), xd(sc)), requestAnimationFrame(() => h.classList.add("tfBoardReady")), t.forEach((mt) => ml.observe(mt.el)), Pe();
  }
  const ts = () => {
    sl || (sl = !0, requestAnimationFrame(() => {
      sl = !1, Qe();
    }));
  }, ml = new ResizeObserver(() => {
    ae || ts();
  });
  function xf(t, e, a) {
    const i = a + he, s = t * a + (t - 1) * he, d = e * Ha - he, p = he / 2, f = i / Math.max(1, Math.round(i / (Ha / 4))), u = Ha / 4, x = 6;
    let C = "";
    for (let S = 0; S <= t; S++) for (let E = 0; E <= e; E++) {
      const B = S * i - p, F = E * Ha - p;
      C += "M" + (B - x) + " " + F + "H" + (B + x) + "M" + B + " " + (F - x) + "V" + (F + x);
    }
    return '<svg width="' + s + '" height="' + d + '" viewBox="0 0 ' + s + " " + d + '"><defs><pattern id="tfGridDots" patternUnits="userSpaceOnUse" x="' + -p + '" y="' + -p + '" width="' + f.toFixed(3) + '" height="' + u + '"><circle cx="0" cy="0" r="1.4"></circle><circle cx="' + f.toFixed(3) + '" cy="0" r="1.4"></circle><circle cx="0" cy="' + u + '" r="1.4"></circle><circle cx="' + f.toFixed(3) + '" cy="' + u + '" r="1.4"></circle></pattern></defs><rect class="tfGridDots" x="' + -p + '" y="' + -p + '" width="' + (s + he) + '" height="' + (d + he) + '" fill="url(#tfGridDots)"></rect><path class="tfGridCross" d="' + C + '"></path></svg>';
  }
  function gl(t, e = [], a = /* @__PURE__ */ new Map(), i = 0, s = 1, d = cr) {
    M.querySelectorAll(".tfEditChips").forEach((C) => {
      (!t || !C.closest(".tfBoardItem")) && C.remove();
    }), M.querySelectorAll(".tfFavHides").forEach((C) => C.remove()), M.querySelectorAll(".tfBoardItem").forEach((C) => [...C.children].forEach((S) => {
      S.classList.contains("tfEditChips") || S.toggleAttribute("inert", t);
    }));
    let p = M.querySelector(".tfBoardCells"), f = M.querySelector(".tfBoardLand");
    if (!t)
      return p == null || p.remove(), f == null || f.remove(), go(), i;
    const u = Jr + nf;
    if (p || (p = Object.assign(document.createElement("div"), { className: "tfBoardCells" }), p.setAttribute("aria-hidden", "true"), M.prepend(p)), p.style.top = gn + "px", p.dataset.size !== s + "x" + u + "x" + d && (p.dataset.size = s + "x" + u + "x" + d, p.innerHTML = xf(s, u, d)), i = Math.max(i, gn + u * Ha - he), e.forEach((C) => {
      const S = C.el;
      !S || S.querySelector(":scope > .tfEditChips") || S.insertAdjacentHTML("beforeend", '<div class="tfEditChips"><span class="tfEditGrip" aria-hidden="true">' + Lr + '</span><button class="tfEditChip" type="button" data-board-more="' + W(C.key) + '" aria-label="' + W(Oa(C.key)) + ' options" aria-haspopup="menu">' + Wg + "</button></div>");
    }), ae && a.has(ae.key)) {
      f || (f = Object.assign(document.createElement("div"), { className: "tfBoardLand" }), M.appendChild(f));
      const C = a.get(ae.key);
      Object.assign(f.style, { left: C.x + "px", top: C.y + "px", width: C.w + "px", height: C.h + "px" });
    } else f == null || f.remove();
    const x = M.querySelector(".tfDash-favs.tfBoardItem:not(.tfBoardHidden)");
    if (x) {
      const C = x.getBoundingClientRect();
      x.insertAdjacentHTML("beforeend", '<div class="tfFavHides">' + [...x.querySelectorAll('[data-k^="fav:"]')].map((S) => {
        const E = S.getBoundingClientRect(), B = S.dataset.k.slice(4);
        return '<button class="tfFavHide" type="button" data-fav-hide="' + W(B) + '" aria-label="Hide ' + W(xt(B)) + ' from the dashboard" style="left:' + Math.round(E.right - C.left - 42) + "px;top:" + Math.round(E.top - C.top + (E.height - 32) / 2) + 'px">' + Wu + "</button>";
      }).join("") + "</div>");
    }
    return i;
  }
  let bl = "";
  function wl(t) {
    va = t, t || (ae = null, Wo = Vo = !1, go()), Qe(), t ? (bl = JSON.stringify(kt), _i(Ut, "Edit custom dashboard", null)) : bl && JSON.stringify(kt) !== bl && Na("Changes saved");
  }
  function kf(t, e) {
    var j, D;
    go();
    const a = qn.get(t), { n: i } = bn(M.clientWidth), s = de(), d = s.spans[t] ?? (be(t) ? 1 : 2);
    if (!a) return;
    const p = a.cols >= i, f = (J, H, U) => '<button type="button" role="menuitem" data-board-act="' + J + '"' + (U ? " disabled" : "") + ">" + H + "</button>", u = Object.assign(document.createElement("div"), { className: "tfBoardMenu" });
    u.setAttribute("role", "menu"), u.setAttribute("aria-label", Oa(t) + " options");
    const x = M.querySelector('.tfDashTiles > [data-k="' + CSS.escape(t) + '"]'), C = dd(t), S = Fn(t), E = '<div class="tfHeight" role="group" aria-label="Height"><span class="tfHeightLabel" aria-hidden="true">Height</span><div class="tfHeightTabs">' + ld.map((J, H) => '<button type="button" role="menuitemradio" aria-checked="' + (H + 1 === S) + '" aria-label="' + J + ", " + (H + 1) + (H ? " rows" : " row") + '" data-board-act="h:' + (H + 1) + '"' + (H < C ? "" : " disabled") + ">" + J + "</button>").join("") + "</div></div>", B = rf.includes(t) || be(t) ? '<div class="tfHeight tfWidth" role="group" aria-label="Width"><span class="tfHeightLabel" aria-hidden="true">Width</span><div class="tfHeightTabs">' + sf.map((J, H) => '<button type="button" role="menuitemradio" aria-checked="' + (H + 1 === Math.min(d, i)) + '" aria-label="' + J + ", " + (H + 1) + (H ? " columns" : " column") + '" data-board-act="w:' + (H + 1) + '"' + (H < i ? "" : " disabled") + ">" + J + "</button>").join("") + "</div></div>" : "", F = t === "radar" ? '<div class="tfHeight tfSource" role="group" aria-label="Source"><span class="tfHeightLabel" aria-hidden="true">Source</span><div class="tfSourceList">' + js().map(([J, H]) => '<button type="button" role="menuitemradio" aria-checked="' + (J === Ui()) + '" data-board-act="src:' + W(J) + '">' + W(H) + "</button>").join("") + "</div></div>" : "";
    u.innerHTML = E + B + F + (t === "energy" ? f("graph", (((j = s.opts.energy) == null ? void 0 : j.graph) || "above") === "above" ? "Graph below" : "Graph above") : "") + f("left", "Move left", p || a.col === 0) + f("right", "Move right", p || a.col + a.cols >= i) + f("up", "Move up", a.row <= 0) + f("down", "Move down") + (x ? f("remove", "Remove") : f("hide", "Hide")), M.appendChild(u);
    const P = Math.min(a.x + a.w - u.offsetWidth, M.clientWidth - u.offsetWidth);
    Object.assign(u.style, { left: Math.max(0, P) + "px", top: a.y + 28 + "px" }), ca = { key: t, menu: u, opener: e }, (D = u.querySelector("button:not([disabled])")) == null || D.focus();
  }
  function go(t) {
    if (!ca) return;
    const { menu: e, opener: a } = ca;
    ca = null, e.remove(), t && (a == null || a.focus());
  }
  const jn = () => Object.fromEntries([...qn].map(([t, e]) => [t, { col: e.col, row: e.row }]));
  function Mf(t, e) {
    var f, u, x;
    if (e === "remove") {
      go(), Sf(t);
      return;
    }
    const a = kt, i = de(), s = jn(), d = s[t] || { col: 0, row: 0 };
    e.startsWith("w:") && (i.spans = { ...i.spans, [t]: e === "w:full" ? "full" : Number(e.slice(2)) }), e.startsWith("h:") && (i.opts = { ...i.opts, [t]: { ...i.opts[t] || {}, h: Number(e.slice(2)), tall: void 0 } }), e.startsWith("src:") && (i.opts = { ...i.opts, radar: { ...i.opts.radar || {}, source: e.slice(4) } }), e === "graph" && (i.opts = { ...i.opts, energy: { ...i.opts.energy || {}, graph: (((f = i.opts.energy) == null ? void 0 : f.graph) || "above") === "above" ? "below" : "above" } }), e === "left" && (s[t] = { ...d, col: d.col - 1 }), e === "right" && (s[t] = { ...d, col: d.col + 1 }), e === "up" && (s[t] = { ...d, row: d.row - 1 }), e === "down" && (s[t] = { ...d, row: d.row + 1 }), e === "hide" && (i.hidden = [.../* @__PURE__ */ new Set([...i.hidden, t])]), ["left", "right", "up", "down"].includes(e) && (ae = { key: t, col: s[t].col, row: s[t].row }), Mi(i, s), ae && (Qe(), ae = null, Mi(de(), jn()));
    const p = /^[hw]:/.test(e) && !Ge() && (ca == null ? void 0 : ca.menu.querySelector('[data-board-act="' + CSS.escape(e) + '"]'));
    if (p) {
      const C = ca;
      p.parentElement.querySelectorAll("[aria-checked]").forEach((S) => S.setAttribute("aria-checked", String(S === p))), setTimeout(() => {
        ca === C && go();
      }, Oe.tabs.dur);
    } else go();
    e === "graph" && (Sa.delete("dash:energy"), Re()), e.startsWith("src:") && ((u = Be == null ? void 0 : Be.get("radar")) == null || u.refresh(), Ee == null || Ee.refresh()), e.startsWith("h:") && t.includes(".") && Re(), Qe(), e !== "hide" ? (x = M.querySelector('[data-board-more="' + CSS.escape(t) + '"]')) == null || x.focus() : Na(Oa(t) + " hidden", rs(a));
  }
  const Md = (t) => {
    var e;
    return rn.includes(t) && !(((e = kt.dash) == null ? void 0 : e.cells) || {})[t] ? " added" : " put back";
  };
  function vl(t) {
    const e = de(), a = Oa(t) + Md(t);
    Wn({ ...e, hidden: e.hidden.filter((i) => i !== t) }), Qe(), Na(a);
  }
  const es = () => de().tiles || [...M.querySelectorAll(".tfDashTiles > [data-k]")].map((t) => t.dataset.k).filter((t) => !de().hidden.includes(t));
  function Sd(t, e) {
    const a = de();
    Mi({ ...a, tiles: t, hidden: a.hidden.filter((i) => !i.includes(".")) }, e), Re(), Pe();
  }
  const _d = (t) => {
    Sd([...es().filter((e) => e !== t), t], jn()), Na(Oa(t) + " added"), Lf(t);
  }, Sf = (t) => {
    const e = kt, a = jn();
    delete a[t], Sd(es().filter((i) => i !== t), a), Na(Oa(t) + " removed", rs(e));
  };
  let yl = 0;
  function Na(t, e = null) {
    var p;
    const a = l("toast");
    if (!a) return;
    if (n1(a, t), e) {
      const f = Object.assign(document.createElement("button"), { type: "button", className: "toastAction", textContent: "Undo" });
      f.addEventListener("click", () => {
        clearTimeout(yl), a.classList.remove("show", "withAction"), e();
      }), a.appendChild(f);
    }
    const i = h.getBoundingClientRect(), s = (p = o.querySelector(".bottomNav")) == null ? void 0 : p.getBoundingClientRect(), d = Ut.classList.contains("open") && !bo ? Math.min(i.right, Ut.getBoundingClientRect().left) : i.right;
    a.style.left = (i.left + d) / 2 + "px", a.style.bottom = (s != null && s.height ? window.innerHeight - s.top + 12 : 26) + "px", a.classList.add("tfToast", "show"), a.classList.toggle("withAction", !!e), i1(a), clearTimeout(yl), yl = setTimeout(() => a.classList.remove("show", "withAction"), e ? 5e3 : Oe.confirm.stay);
  }
  const _f = 700, Cf = 1e3, ya = Object.assign(document.createElement("div"), { className: "tfTooltip", hidden: !0 });
  ya.setAttribute("role", "tooltip"), ya.setAttribute("aria-hidden", "true"), h.appendChild(ya);
  let pr = null, ur = 0, zn = 0, Cd = -1 / 0;
  const xl = (t) => {
    if (t.nodeType !== 1) return !1;
    const e = getComputedStyle(t);
    return e.textOverflow === "ellipsis" && t.scrollWidth > t.clientWidth + 1 || e.webkitLineClamp !== "none" && t.scrollHeight > t.clientHeight + 1;
  }, Af = (t) => {
    for (let e = t; e && e !== h; e = e.parentElement) if (xl(e)) return e;
    return null;
  };
  function as(t, e) {
    clearTimeout(ur), clearTimeout(zn);
    const a = () => {
      if (!t.isConnected) return;
      pr = t, ya.textContent = e, ya.hidden = !1;
      const i = t.getBoundingClientRect(), s = ya.getBoundingClientRect(), d = i.top - s.height - 8 >= 8 ? i.top - s.height - 8 : i.bottom + 8;
      ya.style.left = Math.max(8, Math.min(window.innerWidth - s.width - 8, i.left + i.width / 2 - s.width / 2)) + "px", ya.style.top = d + "px";
    };
    !ya.hidden || performance.now() - Cd < Cf ? a() : ur = setTimeout(a, _f);
  }
  function os() {
    clearTimeout(ur), clearTimeout(zn), ya.hidden || (Cd = performance.now()), ya.hidden = !0, pr = null;
  }
  o.addEventListener("pointerover", (t) => {
    var i, s;
    if (t.pointerType === "touch") return;
    if (ya.contains(t.target)) {
      clearTimeout(zn);
      return;
    }
    const e = (s = (i = t.target).closest) == null ? void 0 : s.call(i, ".tfAreaPick");
    if (e) {
      e !== pr ? as(e, e.getAttribute("aria-label")) : clearTimeout(zn);
      return;
    }
    const a = Af(t.target);
    if (a && Xt.names === "scroll" && a.matches(ns)) {
      kl(a);
      return;
    }
    if (a) {
      a !== pr ? as(a, a.textContent.trim()) : clearTimeout(zn);
      return;
    }
    clearTimeout(ur), clearTimeout(zn), zn = setTimeout(os, 120);
  }), o.addEventListener("focusin", (t) => {
    var i;
    const e = t.target;
    if (!((i = e.matches) != null && i.call(e, ":focus-visible"))) return;
    if (e.classList.contains("tfAreaPick")) {
      as(e, e.getAttribute("aria-label"));
      return;
    }
    let a = [e, ...e.querySelectorAll("*")].filter(xl);
    Xt.names === "scroll" && (a.filter((s) => s.matches(ns)).forEach(kl), a = a.filter((s) => !s.matches(ns))), a.length && as(e, a.map((s) => s.textContent.trim()).join(" · "));
  }), o.addEventListener("focusout", (t) => {
    t.target === pr && os();
  }), o.addEventListener("keydown", (t) => {
    t.key === "Escape" && !ya.hidden && (t.stopPropagation(), os());
  }, !0), window.addEventListener("scroll", () => {
    (!ya.hidden || ur) && os();
  }, { capture: !0, passive: !0 });
  const ns = ".activityRowName,.activityRowMeta", is = /* @__PURE__ */ new WeakSet();
  function kl(t) {
    var a;
    if (Xt.names !== "scroll" || is.has(t) || t.closest("[inert]") || (a = window.matchMedia) != null && a.call(window, "(prefers-reduced-motion: reduce)").matches) return;
    is.add(t);
    const e = () => Promise.all([t.closest(".hcAreaPanel"), t.closest(".panelExpanded")].filter(Boolean).flatMap((i) => i.getAnimations()).map((i) => i.finished.catch(() => {
    })));
    setTimeout(async () => {
      await e();
      const i = t.isConnected && !t.closest("[inert]") ? t.scrollWidth - t.clientWidth : 0;
      if (i < 2) {
        is.delete(t);
        return;
      }
      const s = i / 30 * 1e3, d = s + 1e3 + s;
      t.style.textOverflow = "clip";
      const p = t.animate([
        { textIndent: "0px", offset: 0, easing: "ease-in-out" },
        { textIndent: -i + "px", offset: s / d },
        { textIndent: -i + "px", offset: (1e3 + s) / d, easing: "ease-in-out" },
        { textIndent: "0px", offset: 1 }
      ], { duration: d });
      p.onfinish = p.oncancel = () => {
        t.style.textOverflow = "", is.delete(t);
      };
    }, 600);
  }
  const Ad = new IntersectionObserver((t) => t.forEach((e) => {
    e.isIntersecting && !e.target.closest("[inert]") && (Ad.unobserve(e.target), kl(e.target));
  }), { threshold: 1 });
  let Ml = !1;
  new MutationObserver(() => {
    Ml || Xt.names !== "scroll" || (Ml = !0, setTimeout(() => {
      Ml = !1, o.querySelectorAll(ns).forEach((t) => {
        !t.dataset.glided && xl(t) && (t.dataset.glided = "1", Ad.observe(t));
      });
    }, 300));
  }).observe(o, { childList: !0, subtree: !0 });
  const rs = (t) => () => {
    kt = t, Ba(), Re(), Qe(), Pe();
  };
  function Lf(t) {
    const e = () => M.querySelector('.tfDashTiles > [data-k="' + CSS.escape(t) + '"]');
    setTimeout(() => {
      var p;
      const a = e();
      if (!a) return;
      const i = (p = window.matchMedia) == null ? void 0 : p.call(window, "(prefers-reduced-motion: reduce)").matches, s = a.getBoundingClientRect();
      (s.top < 0 || s.bottom > window.innerHeight) && a.scrollIntoView({ behavior: i ? "auto" : "smooth", block: "center" });
      const d = (f) => "0 0 0 4px color-mix(in srgb,var(--primary) " + f + "%,transparent),0 0 24px color-mix(in srgb,var(--primary) " + f + "%,transparent)";
      a.animate([{ boxShadow: d(55) }, { boxShadow: d(0) }], { duration: 1500, easing: i ? "steps(1, end)" : "ease-out" });
    }, Tf(t) ? 260 : 0);
  }
  function Tf(t) {
    const e = qn.get(t);
    if (!e || !Ut.classList.contains("open") || bo) return !1;
    const { n: a, w: i } = bn(M.clientWidth), s = Ut.getBoundingClientRect().left - M.getBoundingClientRect().left, d = (u) => u * (i + he) + e.cols * i + (e.cols - 1) * he <= s;
    if (d(e.col)) return !1;
    const p = /* @__PURE__ */ new Set();
    qn.forEach((u, x) => {
      if (x !== t) for (let C = u.row; C < u.row + u.rows; C++) for (let S = u.col; S < u.col + u.cols; S++) p.add(S + "," + C);
    });
    const f = (u, x) => {
      for (let C = x; C < x + e.rows; C++) for (let S = u; S < u + e.cols; S++) if (p.has(S + "," + C)) return !1;
      return !0;
    };
    for (let u = 0; u <= Jr; u++) for (let x = 0; x + e.cols <= a && d(x); x++)
      if (f(x, u))
        return Mi(de(), { ...jn(), [t]: { col: x, row: u } }), Qe(), !0;
    return !1;
  }
  const Ld = /^(light|switch|cover|climate|fan|lock|valve|media_player|humidifier|vacuum|scene|script|alarm_control_panel|water_heater|input_boolean)\./, Td = [["page", "Page"], ["cards", "Cards"], ["areas", "Areas"], ["favs", "Favourites"]];
  let Si = "page";
  const Df = (t, e) => '<section class="hcRowsCard hcTrayList">' + t.map(([a, i]) => '<button class="hcRow hcConfigRow" type="button" ' + e + '="' + a + '"><span class="hcRowText"><span class="hcRowName">' + W(i) + '</span></span><span class="hcRowEnd">' + Pc + "</span></button>").join("") + "</section>", _i = (t, e, a, i) => {
    t.classList.toggle("hcTrayIn", !!a), t.querySelector(".tfTrayHead .activityTitle").textContent = a ? i : e, t.querySelector(".tfTrayInner").scrollTop = 0;
  }, Ef = '<button class="back hcTrayBack" type="button" data-tray-back aria-label="Back">' + Ac + "</button>", Bf = (t) => t.matches('[data-tray="welcome"],[data-tray="phone"]') ? "page" : t.querySelector("[data-room-add]") ? "areas" : t.querySelector('[data-tray="favs"]') ? "favs" : "cards";
  function Sl(t = !1) {
    const e = Ut.querySelector(".tfTrayInner"), a = Ut.querySelector(".hcTrayTabs"), i = a.querySelector(".rubberIndicator");
    let s = !0;
    e.querySelectorAll(":scope>.tfTraySection").forEach((p) => {
      p.hidden = Bf(p) !== Si, p.classList.toggle("hcFirst", !p.hidden && s), p.hidden || (s = !1);
    }), a.querySelectorAll("[data-tray-tab]").forEach((p) => {
      const f = p.dataset.trayTab === Si;
      p.classList.toggle("active", f), p.setAttribute("aria-selected", String(f));
    });
    const d = a.querySelector(".tab.active");
    d != null && d.offsetWidth && (i.style.transition = "none", t ? Rs(i, i.offsetLeft, i.offsetWidth, d.offsetLeft, d.offsetWidth) : (i.style.left = d.offsetLeft + "px", i.style.width = d.offsetWidth + "px"));
  }
  const Ut = Object.assign(document.createElement("aside"), { className: "tfEditTray" });
  Ut.setAttribute("aria-label", "Edit custom dashboard"), Ut.innerHTML = '<button class="tfTrayTuck" type="button" data-tray-tuck></button><div class="tfTrayInner"><div class="tfTrayHead"><div class="activityTitle">Edit custom dashboard</div><button class="pill" type="button" data-tray-done>Done</button></div><div class="tabs rubberTabs hcTrayTabs" role="tablist" aria-label="Edit custom dashboard"><div class="rubberIndicator" aria-hidden="true"></div>' + Td.map(([t, e], a) => '<button class="tab segBtn' + (a ? "" : " active") + '" type="button" role="tab" aria-selected="' + !a + '" data-tray-tab="' + t + '">' + e + "</button>").join("") + '</div><section class="tfTraySection" data-tray="welcome"></section><section class="tfTraySection" data-tray="cards"></section><section class="tfTraySection" data-tray="weather"></section><section class="tfTraySection"><div class="sectionLabel">Tiles</div><p class="tfTrayNote">Remove a tile from its ⋯.</p><button class="pill tfTrayAdd hcAddBtn" type="button" data-tile-add aria-expanded="false">' + Ls + '<span>Add tile</span></button><div class="tfTrayPick" data-pick="tiles" hidden><input class="addInput" type="search" placeholder="Search devices" aria-label="Search devices" autocomplete="off" data-tile-search><ul class="tfTrayList" data-tray="tilepick"></ul></div></section><section class="tfTraySection"><div class="sectionLabel">Areas</div><p class="tfTrayNote">Which areas the Areas card shows. Drag to change their order, here and on Home.</p><button class="pill tfTrayAdd hcAddBtn" type="button" data-room-add aria-expanded="false">' + Ls + '<span>Add area</span></button><ul class="tfTrayList" data-tray="roompick" hidden></ul><ul class="tfTrayList hcHeList" data-tray="areas"></ul></section><section class="tfTraySection" data-tray="phone"></section><section class="tfTraySection"><div class="sectionLabel">Favourites</div><ul class="tfTrayList" data-tray="favs"></ul><button class="pill tfTrayAdd hcAddBtn" type="button" data-fav-add aria-expanded="false">' + Ls + '<span>Add favourite</span></button><div class="tfTrayPick" data-pick="favs" hidden><input class="addInput" type="search" placeholder="Search devices" aria-label="Search devices" autocomplete="off" data-fav-search><ul class="tfTrayList" data-tray="pick"></ul></div><div class="toggleRow tfTraySuggest" data-tray="favtitle"></div><div class="toggleRow tfTraySuggest" data-tray="suggest"></div></section></div>', h.appendChild(Ut);
  let bo = !1, Wo = !1, Vo = !1, hr = !1, da = null, jo = !1;
  const _l = {}, eo = (t, e) => {
    if (_l[t] === e) return;
    _l[t] = e;
    const a = Ut.querySelector('[data-tray="' + t + '"]');
    a.innerHTML = e, fo(a);
  }, Cl = (t, e) => '<span class="tfTrayName"><span class="activityRowName">' + W(xt(t)) + '</span><span class="activityRowMeta">' + W(e) + "</span></span>", Pf = (t, e, a) => '<li class="tfTrayFav' + (e ? " off" : "") + '" data-tray-fav="' + W(t) + '"><span class="tfTrayGrip" aria-hidden="true">' + Lr + '</span><span class="tfIcon"' + ve(t, Ra(t)) + "></span>" + Cl(t, e ? "Hidden" + (Me.get(t) ? " · " + Me.get(t) : "") : Me.get(t) || Ie(t)) + '<button class="tfTrayBtn" type="button" data-fav-eye="' + W(t) + '" aria-pressed="' + !e + '" aria-label="' + (e ? "Show " : "Hide ") + W(xt(t)) + ' on the dashboard">' + (e ? Wu : Vg) + "</button>" + (a ? '<button class="tfTrayBtn" type="button" data-fav-remove="' + W(t) + '" aria-label="Remove ' + W(xt(t)) + ' from favourites">' + Ec + "</button>" : "<span></span>") + "</li>";
  function Al(t, e, a, i) {
    const s = t.trim().toLowerCase().split(/\s+/).filter(Boolean);
    return Object.keys(k).filter((p) => e(p) && !a.has(p) && k[p].state !== "unavailable").filter((p) => {
      const f = (xt(p) + " " + (Me.get(p) || "") + " " + p).toLowerCase();
      return s.every((u) => f.includes(u));
    }).sort((p, f) => (Me.get(p) || "~").localeCompare(Me.get(f) || "~") || xt(p).localeCompare(xt(f))).slice(0, 40).map((p) => '<li><button class="tfTrayPickItem" type="button" ' + i + '="' + W(p) + '"><span class="tfIcon"' + ve(p, Ra(p)) + "></span>" + Cl(p, Me.get(p) || "—") + "</button></li>").join("") || '<li class="tfTrayNote">Nothing matches.</li>';
  }
  const Rf = "https://www.home-assistant.io/dashboards/", Dd = {
    welcome: ["Welcome message", "<p>Shows a <strong>greeting</strong> above your home's name: good morning, afternoon or evening, then your name.</p>"],
    weather: ["Weather", "<p>The forecast card: now, the next hours in a sentence and the week ahead. Its <strong>Now</strong> opens the Weather page.</p>"],
    energy: ["Energy today", "<p>What your home has used and made today, hour by hour, with <strong>Electricity</strong>, <strong>Solar</strong>, <strong>Gas</strong> and <strong>Water</strong> under it. From your Energy dashboard.</p>"],
    favs: ["Favourite entities", "<p>The devices you use most, at the top of Home.</p><ul><li><strong>Drag</strong> one to change the order</li><li>Press <strong>×</strong> to take it off</li></ul>"],
    suggest: ["Suggested entities", "<p>Fills Favourites with devices you often use, after your own. They change as you use your home.</p>"],
    sums: ["Summaries", "<p>Each summary sums up one kind of thing across your home, like <strong>Lights</strong>: how many are on.</p><ul><li>Switch one off to hide it</li><li><strong>Drag</strong> one to change the order</li></ul>"]
  }, ye = Object.assign(document.createElement("aside"), { className: "tfEditTray hcHomeTray" });
  ye.setAttribute("aria-label", "Edit Home page"), ye.toggleAttribute("inert", !0);
  let wo = !1, Ia = !1, Ll = "", Tl = null, Ci = "page";
  function Dl(t, e) {
    const a = ye.querySelector(".hcTrayTabs"), i = a == null ? void 0 : a.querySelector(".rubberIndicator"), s = a == null ? void 0 : a.querySelector(".tab.active");
    if (!(s != null && s.offsetWidth)) {
      requestAnimationFrame(() => {
        var d;
        return ((d = ye.querySelector(".hcTrayTabs .tab.active")) == null ? void 0 : d.offsetWidth) && Dl(t, e);
      });
      return;
    }
    i.style.transition = "none", t && e ? Rs(i, e.left, e.width, s.offsetLeft, s.offsetWidth) : (i.style.left = s.offsetLeft + "px", i.style.width = s.offsetWidth + "px");
  }
  const Gn = (t) => '<button class="hcInfoBtn" type="button" data-info="' + t + '" aria-expanded="false" aria-label="About ' + W(Dd[t][0]) + '">' + Bc + "</button>", Ca = (t, e, a) => '<button class="switch' + (t ? " on" : "") + '" type="button" role="switch" aria-checked="' + t + '" aria-label="' + W(e) + '" ' + a + "></button>", El = (t) => '<button class="tfTrayBtn hcHeGrip" type="button" data-he-grip aria-label="Move ' + W(t) + '. Use the up and down arrows">' + Lr + "</button>", Ed = () => {
    var t;
    return ((t = kt.home) == null ? void 0 : t.sumsWidth) === "fit";
  }, ss = () => {
    var t;
    return ((t = kt.home) == null ? void 0 : t.favsAs) === "strip";
  }, fr = (t, e, a, i) => '<div class="hcHeLine hcHeChoiceLine"><span class="activityRowName">' + t + '</span><div class="themeChoice hcHeChoice" role="group" aria-label="' + W(t) + '">' + i.map(([s, d]) => '<button class="wxLayoutBtn" type="button" ' + e + '="' + s + '" aria-pressed="' + (a === s) + '">' + d + "</button>").join("") + "</div></div>", Bd = () => Kr(!0).filter((t) => Cr[t.key]).map((t) => t.key);
  function $n() {
    var u, x, C, S, E, B, F;
    if (!wo) return;
    const t = Le(), e = (P) => '<li class="hcHeRow" data-he-id="' + W(P) + '">' + El(xt(P)) + '<span class="tfIcon"' + ve(P, Ra(P)) + "></span>" + Cl(P, Me.get(P) || Ie(P)) + '<button class="tfTrayBtn" type="button" data-he-remove="' + W(P) + '" aria-label="Take ' + W(xt(P)) + ' off Favourites">' + Ec + "</button></li>", a = (P) => {
      const j = Cr[P];
      return '<li class="hcHeRow hcHeSum" data-he-id="' + W(P) + '"' + (j.colour && Za(j.colour) ? ' style="' + Za(j.colour).slice(1) + '"' : "") + ">" + El(j.name) + '<span class="tfIcon"' + ve("", j.icon, j.name) + '></span><span class="activityRowName">' + W(j.name) + "</span>" + Ca(Js(P), j.name, 'data-he-sum="' + W(P) + '"') + "</li>";
    }, i = ((u = ye.querySelector("[data-he-search]")) == null ? void 0 : u.value) || "", s = [["page", "Page"], ["favs", "Favourites"], ["sums", "Summaries"], ["areas", "Areas"]], d = new Set(((x = kt.home) == null ? void 0 : x.areasOff) || []), p = (P) => '<li class="hcHeRow" data-he-id="' + W(P.id) + '">' + El(P.name) + '<span class="tfIcon"><span class="tfAreaGlyph"' + ve("area:" + P.id, P.icon || "mdi:texture-box", P.name) + '></span></span><span class="activityRowName">' + W(P.name) + "</span>" + Ca(!d.has(P.id), "Show " + P.name + " on Home", 'data-he-area="' + W(P.id) + '"') + "</li>", f = {
      page: '<div class="hcHeLine"><span class="activityRowName">Welcome message</span>' + Gn("welcome") + Ca(rl(), "Welcome message", "data-he-welcome") + "</div>" + // the weather card and Energy today, where the house has them
      (mn() ? '<div class="hcHeLine"><span class="activityRowName">Weather</span>' + Gn("weather") + Ca(!!((C = kt.home) != null && C.weather), "Weather", 'data-he-card="weather"') + "</div>" : "") + (to != null && to.length ? '<div class="hcHeLine"><span class="activityRowName">Energy today</span>' + Gn("energy") + Ca(!!((S = kt.home) != null && S.energy), "Energy today", 'data-he-card="energy"') + "</div>" : "") + fr("Cards", "data-he-cards-as", vd(), [["stacked", "Stacked"], ["rows", "Rows"]]) + '<hr class="hcHeRule"><div class="hcHeLine"><span class="activityRowName">Group by floor</span>' + Ca(qo("byFloor"), "Group by floor", 'data-he-flag="byFloor"') + "</div>" + fr("Layout", "data-he-area-layout", hl(), [["rows", "Rows"], ["columns", "Columns"], ["bento", "Bento"]]) + (hl() === "bento" ? '<div class="hcHeLine"><span class="activityRowName">Floors as boxes</span>' + Ca(qo("bentoBoxes"), "Floors as boxes", 'data-he-flag="bentoBoxes"') + '</div><div class="hcHeLine"><span class="activityRowName">Mixed sizes</span>' + Ca(qo("bentoMixed"), "Mixed sizes", 'data-he-flag="bentoMixed"') + "</div>" : "") + fr("Area cards", "data-he-area-size", wd(), [["s", "Small"], ["m", "Medium"], ["l", "Large"]]) + // Fit together (Matt, 17 Nov): the areas as a neat block, not spread over every column that fits
      '<div class="hcHeLine"><span class="activityRowName">Fit together</span>' + Ca(!!((E = kt.home) != null && E.fitTogether), "Fit together", "data-he-fit") + "</div>",
      favs: '<div class="hcHeLine"><span class="activityRowName">Show favourites</span>' + Ca(((B = kt.home) == null ? void 0 : B.favs) !== !1, "Show favourites", 'data-he-card="favs"') + '</div><hr class="hcHeRule"><div class="hcHeLabel"><span class="activityRowName">Favourite entities</span>' + Gn("favs") + "</div>" + fr("Show as", "data-he-favs-as", ss() ? "strip" : "card", [["card", "Card"], ["strip", "Strip"]]) + (ss() ? "" : '<div class="hcHeLine"><span class="activityRowName">Title</span>' + Ca(qo("favsTitle"), "Title", 'data-he-flag="favsTitle"') + "</div>") + '<ul class="tfTrayList hcHeList" data-he-list="favs">' + (t.map(e).join("") || '<li class="tfTrayNote">No favourites yet.</li>') + '</ul><button class="pill tfTrayAdd hcAddBtn" type="button" data-he-add aria-expanded="' + Ia + '">' + Ls + '<span>Add favourite</span></button><div class="tfTrayPick" data-he-pick' + (Ia ? "" : " hidden") + '><input class="addInput" type="search" placeholder="Search devices" aria-label="Search devices" autocomplete="off" data-he-search value="' + W(i) + '"><ul class="tfTrayList">' + (Ia ? Al(i, (P) => Ld.test(P), new Set(t), "data-he-pick-id") : "") + '</ul></div><hr class="hcHeRule"><div class="hcHeLine"><span class="activityRowName">Suggested entities</span>' + Gn("suggest") + Ca(ba(), "Suggested entities", "data-he-suggest") + "</div>",
      sums: '<div class="hcHeLine"><span class="activityRowName">Show summaries</span>' + Gn("sums") + Ca(((F = kt.home) == null ? void 0 : F.sums) !== !1, "Show summaries", 'data-he-card="sums"') + "</div>" + fr("Width", "data-he-sums-width", Ed() ? "fit" : "match", [["match", "Match the cards"], ["fit", "Fit the summaries"]]) + '<hr class="hcHeRule"><ul class="tfTrayList hcHeList" data-he-list="sums">' + Bd().map(a).join("") + "</ul>",
      areas: '<p class="tfTrayNote">Which areas show on Home. Drag to change their order, here and on the custom dashboard.</p><ul class="tfTrayList hcHeList" data-he-list="areas">' + ll().map(p).join("") + "</ul>"
    };
    ye.querySelector("[data-he-body]").innerHTML = // the note about the areas page first (Matt, 12 Nov: "to the top of the rollover"), as Home Assistant's dialog has it
    '<p class="tfTrayNote hcHeAreasNote">You can rearrange your floors and areas in the order that best represents your house on the <button type="button" class="hcHeLink" data-path="/config/areas/dashboard">areas page</button>.</p><div class="tabs rubberTabs hcTrayTabs" role="tablist" aria-label="Edit Home page"><div class="rubberIndicator" aria-hidden="true"></div>' + s.map(([P, j]) => '<button class="tab segBtn' + (P === Ci ? " active" : "") + '" type="button" role="tab" aria-selected="' + (P === Ci) + '" data-he-tab="' + P + '">' + j + "</button>").join("") + "</div>" + Df(s, "data-he-go") + '<div class="hcHeTabBody" role="tabpanel">' + f[Ci] + "</div>", Dl(!1), fo(ye);
  }
  const Ai = (t) => {
    kt = { ...kt, ...t }, Ba(), Re(), $n();
  }, Aa = (t) => Ai({ home: { ...kt.home || {}, ...t } });
  function Bl(t) {
    Un(), wo = t, Ia = !1, ye.classList.toggle("open", t), ye.toggleAttribute("inert", !t), h.classList.toggle("hcHomeEditing", t), g && M && Qe();
    const e = l("dashEditNav"), a = ye.querySelector(".tfTrayHead");
    e && t && (Tl = e.parentElement, a.appendChild(e)), e && !t && Tl && Tl.appendChild(e), e && (e.classList.toggle("active", t), e.setAttribute("aria-pressed", String(t)), e.setAttribute("aria-label", t ? "Done editing Home" : "Edit Home page"), e.title = t ? "Done" : "Edit", e.innerHTML = t ? Vu : Ts), t ? (Ll = JSON.stringify(kt), $n(), _i(ye, "Edit Home page", null)) : Ll && JSON.stringify(kt) !== Ll && Na("Changes saved");
  }
  ye.innerHTML = '<div class="tfTrayInner"><div class="tfTrayHead">' + Ef + '<div class="activityTitle">Edit Home page</div></div><div class="hcHeBody" data-he-body></div></div>', h.appendChild(ye);
  let zo = null;
  const ao = Object.assign(document.createElement("div"), { className: "card hcInfoPop", hidden: !0 });
  ao.setAttribute("role", "dialog"), h.appendChild(ao);
  function Un() {
    zo && (zo.setAttribute("aria-expanded", "false"), zo = null, ao.hidden = !0);
  }
  function Pd(t) {
    const e = zo;
    if (Un(), e === t) return;
    const [a, i] = Dd[t.dataset.info];
    ao.setAttribute("aria-label", a), ao.innerHTML = '<div class="hcInfoTitle">' + W(a) + '</div><div class="hcInfoText">' + i + '</div><a class="hcInfoMore" href="' + Rf + '" target="_blank" rel="noopener">Learn more</a>', ao.hidden = !1, zo = t, t.setAttribute("aria-expanded", "true");
    const s = t.getBoundingClientRect(), d = ao.offsetWidth, p = ao.offsetHeight;
    ao.style.left = Math.max(8, Math.min(innerWidth - d - 8, s.left + s.width / 2 - d / 2)) + "px", ao.style.top = (s.bottom + 8 + p > innerHeight - 8 ? Math.max(8, s.top - 8 - p) : s.bottom + 8) + "px";
  }
  o.addEventListener("pointerdown", (t) => {
    zo && !t.composedPath().some((e) => e === ao || e === zo) && Un();
  }, !0), o.addEventListener("keydown", (t) => {
    var e;
    if (t.key === "Escape") {
      if (zo) {
        t.stopPropagation();
        const a = zo;
        Un(), a.focus();
        return;
      }
      if (Ia) {
        t.stopPropagation(), Ia = !1, $n();
        return;
      }
      wo && (t.stopPropagation(), Bl(!1), (e = l("dashEditNav")) == null || e.focus());
    }
  }, !0);
  const Hf = (t) => t.dataset.heList === "favs" ? Le() : t.dataset.heList === "areas" ? ll().map((e) => e.id) : Bd(), Rd = (t, e) => t.dataset.heList === "favs" ? Ai({ favourites: e }) : t.dataset.heList === "areas" ? (Ai({ areaOrder: e }), Qe()) : Aa({ sumOrder: e });
  ye.addEventListener("keydown", (t) => {
    var f;
    const e = t.target.closest("[data-he-grip]");
    if (!e || !["ArrowUp", "ArrowDown"].includes(t.key)) return;
    t.preventDefault();
    const a = e.closest("[data-he-id]"), i = a.parentElement, s = Hf(i), d = s.indexOf(a.dataset.heId), p = d + (t.key === "ArrowUp" ? -1 : 1);
    p < 0 || p >= s.length || (s.splice(p, 0, s.splice(d, 1)[0]), Rd(i, s), (f = ye.querySelector('[data-he-list="' + i.dataset.heList + '"] [data-he-id="' + CSS.escape(a.dataset.heId) + '"] [data-he-grip]')) == null || f.focus());
  }), ye.addEventListener("pointerdown", (t) => {
    const e = t.target.closest("[data-he-grip]");
    if (!e || t.button !== 0) return;
    const a = e.closest("[data-he-list]"), i = a.dataset.heList;
    Ol(t, e.closest("[data-he-id]"), "heId", (s) => Rd(a, s), (s) => ye.querySelector('[data-he-list="' + i + '"] [data-he-id="' + CSS.escape(s) + '"]'));
  }), ye.addEventListener("input", (t) => {
    if (t.target.matches("[data-he-search]")) {
      const e = t.target.selectionStart;
      $n();
      const a = ye.querySelector("[data-he-search]");
      a.focus(), a.setSelectionRange(e, e);
    }
  }), ye.addEventListener("click", (t) => {
    var j, D, J, H;
    const e = t.target, a = e.closest("[data-info]");
    if (a) {
      Pd(a);
      return;
    }
    const i = e.closest("[data-he-go]");
    if (i) {
      Ci = i.dataset.heGo, Ia = !1, Un(), $n(), _i(ye, "Edit Home page", Ci, i.textContent);
      return;
    }
    if (e.closest("[data-tray-back]")) {
      Un(), _i(ye, "Edit Home page", null);
      return;
    }
    const s = e.closest("[data-he-tab]");
    if (s) {
      const U = ye.querySelector(".hcTrayTabs .rubberIndicator"), ot = { left: U.offsetLeft, width: U.offsetWidth };
      Ci = s.dataset.heTab, Ia = !1, Un(), $n(), Dl(!0, ot), ye.querySelector(".tfTrayInner").scrollTop = 0;
      return;
    }
    if (e.closest("[data-he-welcome]")) {
      Aa({ welcome: !rl() });
      return;
    }
    const d = e.closest("[data-he-card]");
    if (d) {
      const U = d.dataset.heCard, ot = ["sums", "favs"].includes(U) ? ((j = kt.home) == null ? void 0 : j[U]) !== !1 : !!((D = kt.home) != null && D[U]);
      Aa({ [U]: !ot });
      return;
    }
    const p = e.closest("[data-he-favs-as]");
    if (p) {
      Aa({ favsAs: p.dataset.heFavsAs });
      return;
    }
    const f = e.closest("[data-he-sums-width]");
    if (f) {
      Aa({ sumsWidth: f.dataset.heSumsWidth });
      return;
    }
    const u = e.closest("[data-he-area-size]");
    if (u) {
      Aa({ areaSize: u.dataset.heAreaSize });
      return;
    }
    const x = e.closest("[data-he-area-layout]");
    if (x) {
      Aa({ areaLayout: x.dataset.heAreaLayout });
      return;
    }
    if (e.closest("[data-he-fit]")) {
      Aa({ fitTogether: !((J = kt.home) != null && J.fitTogether) });
      return;
    }
    const C = e.closest("[data-he-cards-as]");
    if (C) {
      Aa({ cardsAs: C.dataset.heCardsAs });
      return;
    }
    const S = e.closest("[data-he-flag]");
    if (S) {
      const U = S.dataset.heFlag;
      Aa({ [U]: !qo(U) }), U === "favsTitle" && Fa();
      return;
    }
    if (e.closest("[data-he-suggest]")) {
      Ai({ suggest: !ba() });
      return;
    }
    const E = e.closest("[data-he-area]");
    if (E) {
      const U = new Set(((H = kt.home) == null ? void 0 : H.areasOff) || []), ot = E.dataset.heArea;
      U.has(ot) ? U.delete(ot) : U.add(ot), Aa({ areasOff: [...U] });
      return;
    }
    const B = e.closest("[data-he-sum]");
    if (B) {
      const U = B.dataset.heSum, ot = !Js(U), Lt = kt.home || {};
      Aa(Nu.includes(U) ? { shownSums: ot ? [...Lt.shownSums || [], U] : (Lt.shownSums || []).filter((Ht) => Ht !== U) } : { hiddenSums: ot ? (Lt.hiddenSums || []).filter((Ht) => Ht !== U) : [...Lt.hiddenSums || [], U] });
      return;
    }
    const F = e.closest("[data-he-remove]");
    if (F) {
      Ai({ favourites: Le().filter((U) => U !== F.dataset.heRemove) });
      return;
    }
    if (e.closest("[data-he-add]")) {
      Ia = !Ia, $n(), Ia && ye.querySelector("[data-he-search]").focus({ preventScroll: !0 });
      return;
    }
    const P = e.closest("[data-he-pick-id]");
    P && (Ia = !1, ye.querySelector("[data-he-search]").value = "", Ai({ favourites: [...Le(), P.dataset.hePickId] }));
  });
  function Pe() {
    var C, S, E;
    const t = va && h.classList.contains("tfBoard");
    if (Ut.classList.toggle("open", t), Ut.classList.toggle("tucked", t && bo), Ut.toggleAttribute("inert", !t), t || (jo = !1), qd(), !t) return;
    const e = Ut.querySelector("[data-tray-tuck]");
    e.innerHTML = bo ? Ac : Pc, e.setAttribute("aria-expanded", String(!bo)), e.setAttribute("aria-label", bo ? "Show the edit tray" : "Tuck the edit tray away");
    const a = de().hidden.filter((B) => !Io.includes(B) && Vn().some((F) => F.key === B)), i = (B, F) => '<button class="tfTrayCard" type="button" data-tray-card="' + W(B) + '" aria-label="' + W(Oa(B)) + ": drag it onto the board, or press to " + F + '"><span class="tfTrayGrip" aria-hidden="true">' + Lr + "</span>" + W(Oa(B)) + "</button>", s = a.filter((B) => !$i.includes(B)), d = $i.filter((B) => a.includes(B));
    eo("welcome", '<div class="hcHeLine"><span class="activityRowName">Welcome message</span>' + Gn("welcome") + '<button class="switch' + (de().welcome ? " on" : "") + '" type="button" role="switch" aria-checked="' + !!de().welcome + '" aria-label="Welcome message" data-dash-welcome></button></div><div class="hcHeLine"><span class="activityRowName">Show summaries</span><button class="switch' + ((C = kt.dash) != null && C.sumsOff ? "" : " on") + '" type="button" role="switch" aria-checked="' + !((S = kt.dash) != null && S.sumsOff) + '" aria-label="Show summaries" data-dash-sums></button></div>'), requestAnimationFrame(() => Sl(!1)), eo("cards", '<div class="sectionLabel">Hidden and new cards</div>' + (s.length ? '<div class="tfTrayCards">' + s.map((B) => i(B, "put it back")).join("") + "</div>" : '<p class="tfTrayNote">Cards you hide, and new ones, wait here.</p>')), eo("weather", '<div class="sectionLabel">Weather</div>' + (d.length ? `<p class="tfTrayNote">The Weather page's widgets. Drag one onto the board, or press to add it.</p><div class="tfTrayCards">` + d.map((B) => i(B, "add it")).join("") + "</div>" : '<p class="tfTrayNote">Every weather widget is on the board.</p>')), eo("phone", '<div class="sectionLabel">Phone</div><p class="tfTrayNote">' + (de().phone ? "Phones have an order of their own." : "Phones follow the board's order.") + '</p><button class="pill tfTrayAdd" type="button" data-phone-toggle aria-pressed="' + jo + '">' + (jo ? "Hide the phone" : "Show the phone") + "</button>");
    const p = new Set(kt.favHidden || []), f = Le(), u = [...f, ...[...p].filter((B) => !f.includes(B) && k[B])];
    eo("favs", u.map((B) => Pf(B, p.has(B), f.includes(B))).join("") || '<li class="tfTrayNote">No favourites yet.</li>'), Ut.querySelector('[data-pick="tiles"]').hidden = !Vo, Ut.querySelector("[data-tile-add]").setAttribute("aria-expanded", String(Vo)), Vo && eo("tilepick", Al(Ut.querySelector("[data-tile-search]").value, (B) => Oi.includes(B.split(".")[0]), new Set(es()), "data-tile-pick")), Ut.querySelector('[data-tray="roompick"]').hidden = !hr, Ut.querySelector("[data-room-add]").setAttribute("aria-expanded", String(hr));
    const x = new Set(((E = kt.dash) == null ? void 0 : E.areasOff) || []);
    if (eo("areas", Vt(Ct).map((B) => '<li class="hcHeRow" data-area-id="' + W(B.id) + '"><button class="tfTrayBtn hcHeGrip" type="button" data-area-grip aria-label="Move ' + W(B.name) + '. Use the up and down arrows">' + Lr + '</button><span class="tfIcon"><span class="tfAreaGlyph"' + ve("area:" + B.id, B.icon || "mdi:texture-box", B.name) + '></span></span><span class="activityRowName">' + W(B.name) + '</span><button class="switch' + (x.has(B.id) ? "" : " on") + '" type="button" role="switch" aria-checked="' + !x.has(B.id) + '" aria-label="Show ' + W(B.name) + ' in the Areas card" data-area-on="' + W(B.id) + '"></button></li>').join("")), hr) {
      const B = new Set(es());
      eo("roompick", Vt(Ct).filter((F) => !B.has("room:" + F.id)).map((F) => '<li><button class="tfTrayPickItem" type="button" data-room-pick="' + W(F.id) + '"><span class="tfIcon"><span class="tfAreaGlyph"' + ve("area:" + F.id, F.icon || "mdi:texture-box", F.name) + '></span></span><span class="tfTrayName"><span class="activityRowName">' + W(F.name) + "</span></span></button></li>").join("") || '<li class="tfTrayNote">Every area is on the board.</li>');
    }
    Ut.querySelector('[data-pick="favs"]').hidden = !Wo, Ut.querySelector("[data-fav-add]").setAttribute("aria-expanded", String(Wo)), Wo && eo("pick", Al(Ut.querySelector("[data-fav-search]").value, (B) => Ld.test(B), new Set(Le()), "data-fav-pick")), eo("favtitle", '<div><strong>Title</strong><div class="status">Favourites, at the top of the card.</div></div><button class="switch' + (Qr() ? " on" : "") + '" type="button" role="switch" aria-checked="' + Qr() + '" data-fav-title aria-label="Title"></button>'), eo("suggest", '<div><strong>Show suggestions</strong><div class="status">Fills the card after your favourites.</div></div><button class="switch' + (ba() ? " on" : "") + '" type="button" role="switch" aria-checked="' + ba() + '" data-fav-suggest aria-label="Show suggestions"></button>');
  }
  const Yn = (t) => {
    kt = { ...kt, ...t }, Ba(), Re(), Pe();
  };
  function Hd(t, e) {
    const a = kt, i = new Set(kt.favHidden || []);
    e ? i.delete(t) : i.add(t), Yn({ favHidden: [...i] }), e ? Na(xt(t) + " put back") : Na(xt(t) + " hidden", rs(a));
  }
  const Of = (t) => {
    const e = kt;
    Yn({ favourites: Le().filter((a) => a !== t), favHidden: (kt.favHidden || []).filter((a) => a !== t) }), Na(xt(t) + " removed from favourites", rs(e));
  }, Nf = (t) => {
    Yn({ favourites: [...Le().filter((e) => e !== t), t], favHidden: (kt.favHidden || []).filter((e) => e !== t) }), Na(xt(t) + " added to favourites");
  };
  Ut.addEventListener("click", (t) => {
    var a, i, s;
    const e = t.target.closest("button");
    if (e) {
      if (e.hasAttribute("data-tray-tab")) {
        Si = e.dataset.trayTab, Sl(!0), Ut.querySelector(".tfTrayInner").scrollTop = 0;
        return;
      }
      if (e.hasAttribute("data-tray-go")) {
        Si = e.dataset.trayGo, Sl(!1), _i(Ut, "Edit custom dashboard", Si, Td.find(([d]) => d === Si)[1]);
        return;
      }
      if (e.hasAttribute("data-tray-back")) {
        _i(Ut, "Edit custom dashboard", null);
        return;
      }
      if (e.hasAttribute("data-tray-done")) wl(!1);
      else if (e.hasAttribute("data-info")) Pd(e);
      else if (e.hasAttribute("data-dash-sums"))
        Wn({ ...cl(), hidden: cl().hidden.filter((d) => d !== "sums"), sumsOff: !((a = kt.dash) != null && a.sumsOff) }), Re(), Pe();
      else if (e.hasAttribute("data-dash-welcome")) {
        const d = de();
        Wn({ ...d, welcome: !d.welcome }), Re(), Pe();
      } else if (e.hasAttribute("data-tray-tuck"))
        bo = !bo, Pe();
      else if (e.hasAttribute("data-phone-toggle"))
        jo = !jo, Pe(), jo && ((i = xa.querySelector("[data-phone-key]")) == null || i.focus({ preventScroll: !0 }));
      else if (e.dataset.trayCard)
        t.detail === 0 && (vl(e.dataset.trayCard), Pe());
      else if (e.dataset.favEye) Hd(e.dataset.favEye, e.getAttribute("aria-pressed") !== "true");
      else if (e.dataset.favRemove) Of(e.dataset.favRemove);
      else if (e.hasAttribute("data-fav-add"))
        Wo = !Wo, Pe(), Wo && Ut.querySelector("[data-fav-search]").focus({ preventScroll: !0 });
      else if (e.dataset.favPick) Nf(e.dataset.favPick);
      else if (e.hasAttribute("data-tile-add"))
        Vo = !Vo, Pe(), Vo && Ut.querySelector("[data-tile-search]").focus({ preventScroll: !0 });
      else if (e.dataset.tilePick) _d(e.dataset.tilePick);
      else if (e.hasAttribute("data-room-add"))
        hr = !hr, Pe();
      else if (e.dataset.roomPick) _d("room:" + e.dataset.roomPick);
      else if (e.dataset.areaOn) {
        const d = new Set(((s = kt.dash) == null ? void 0 : s.areasOff) || []);
        d.has(e.dataset.areaOn) ? d.delete(e.dataset.areaOn) : d.add(e.dataset.areaOn), Wn({ ...de(), areasOff: [...d] }), Re(), Pe();
      } else e.hasAttribute("data-fav-suggest") ? Yn({ suggest: !ba() }) : e.hasAttribute("data-fav-title") && (Yn({ favsTitle: !Qr() }), Fa());
    }
  }), Ut.addEventListener("input", (t) => {
    t.target.matches("[data-fav-search],[data-tile-search]") && Pe();
  });
  const Od = (t) => {
    kt = { ...kt, areaOrder: t }, Ba(), Re(), Pe();
  };
  Ut.addEventListener("keydown", (t) => {
    var p, f, u;
    const e = (f = (p = t.target).closest) == null ? void 0 : f.call(p, "[data-area-grip]");
    if (!e || !["ArrowUp", "ArrowDown"].includes(t.key)) return;
    t.preventDefault();
    const a = e.closest("[data-area-id]").dataset.areaId, i = Vt(Ct).map((x) => x.id), s = i.indexOf(a), d = s + (t.key === "ArrowUp" ? -1 : 1);
    d < 0 || d >= i.length || (i.splice(d, 0, i.splice(s, 1)[0]), Od(i), (u = Ut.querySelector('[data-area-id="' + CSS.escape(a) + '"] [data-area-grip]')) == null || u.focus());
  }), Ut.addEventListener("pointerdown", (t) => {
    const e = t.target.closest("[data-area-grip]");
    !e || t.button !== 0 || Ol(t, e.closest("[data-area-id]"), "areaId", Od, (a) => Ut.querySelector('[data-area-id="' + CSS.escape(a) + '"]'));
  });
  const Go = window.visualViewport, Pl = () => {
    if (!Go) return;
    const t = Math.max(0, Math.round(window.innerHeight - Go.height - Go.offsetTop));
    Ut.style.bottom = t > 40 ? t + "px" : "";
  };
  Go == null || Go.addEventListener("resize", Pl), Go == null || Go.addEventListener("scroll", Pl), Ut.addEventListener("focusin", (t) => {
    var e, a;
    (a = (e = t.target).matches) != null && a.call(e, "input") && setTimeout(() => {
      Pl(), t.target.scrollIntoView({ block: "center", behavior: "smooth" });
    }, 350);
  }), Ut.addEventListener("keydown", (t) => {
    var a, i;
    const e = !!((i = (a = t.target).closest) != null && i.call(a, '[data-pick="tiles"],[data-tile-add]'));
    t.key !== "Escape" || !(e ? Vo : Wo) || (t.stopPropagation(), e ? Vo = !1 : Wo = !1, Pe(), Ut.querySelector(e ? "[data-tile-add]" : "[data-fav-add]").focus({ preventScroll: !0 }));
  });
  function Nd(t, e, a, i) {
    t.preventDefault();
    const s = t.clientX, d = t.clientY;
    let p = null, f = 0;
    const u = Object.assign(document.createElement("div"), { className: "tfFavDrop" }), x = (S) => {
      if (!p) {
        if (Math.hypot(S.clientX - s, S.clientY - d) < 4) return;
        p = e.cloneNode(!0), p.classList.add("tfTrayGhost"), p.style.width = e.offsetWidth + "px", h.appendChild(p);
      }
      p.style.transform = "translate(" + (S.clientX - 24) + "px," + (S.clientY - 24) + "px)";
      const E = !bo && S.clientX >= Ut.getBoundingClientRect().left;
      if (a === "card") {
        const P = M.getBoundingClientRect(), { w: j } = bn(M.clientWidth);
        ae = !E && S.clientX >= P.left && S.clientX <= P.right && S.clientY >= P.top + gn ? { key: i, col: Math.max(0, Math.floor((S.clientX - P.left) / (j + he))), row: Math.max(0, Math.floor((S.clientY - P.top - gn) / Ha)), fromTray: !0 } : null, f || (f = requestAnimationFrame(() => {
          f = 0, Qe();
        }));
        return;
      }
      const B = M.querySelector(".tfDash-favs"), F = B == null ? void 0 : B.getBoundingClientRect();
      if (da = null, F && !E && S.clientX >= F.left && S.clientX <= F.right && S.clientY >= F.top && S.clientY <= F.bottom) {
        let P = 1 / 0;
        B.querySelectorAll('[data-k^="fav:"]').forEach((j, D) => {
          const J = j.getBoundingClientRect(), H = Math.hypot(S.clientX - (J.left + J.width / 2), S.clientY - (J.top + J.height / 2));
          H < P && (P = H, da = { i: D, r: J, after: S.clientX > J.left + J.width / 2 });
        }), da || (da = { i: 0, r: null, after: !1 });
      }
      da != null && da.r ? (u.isConnected || h.appendChild(u), Object.assign(u.style, { left: (da.after ? da.r.right : da.r.left) - 2 + "px", top: da.r.top + 8 + "px", height: da.r.height - 16 + "px" })) : u.remove();
    }, C = () => {
      if (window.removeEventListener("pointermove", x), window.removeEventListener("pointerup", C), window.removeEventListener("pointercancel", C), cancelAnimationFrame(f), p == null || p.remove(), u.remove(), a === "card") {
        if (!p) vl(i);
        else if (ae != null && ae.fromTray) {
          Qe();
          const P = Oa(i) + Md(i), j = de(), D = jn();
          ae = null, Mi({ ...j, hidden: j.hidden.filter((J) => J !== i) }, D), Na(P);
        }
        ae = null, Qe(), Re(), Pe();
        return;
      }
      if (!da) return;
      const S = new Set(kt.favHidden || []);
      S.delete(i);
      const E = Le().filter((P) => P !== i), B = E.filter((P) => !S.has(P)), F = B[Math.min(da.i + (da.after ? 1 : 0), B.length)];
      E.splice(F ? E.indexOf(F) : E.length, 0, i), da = null, Yn({ favourites: E, favHidden: [...S] }), Na(xt(i) + " put back");
    };
    window.addEventListener("pointermove", x), window.addEventListener("pointerup", C), window.addEventListener("pointercancel", C);
  }
  const Id = {
    sums: 201,
    wx: 364,
    favs: 364,
    areas: 364,
    act: 364,
    energy: 288,
    avg: 288,
    aq: 288,
    pollen: 288,
    radar: 288,
    hourly: 288,
    sun: 288,
    moon: 288,
    uv: 288,
    humidity: 288,
    pressure: 288,
    wind: 288,
    visibility: 288
  }, Fd = 136, If = 288, Ff = 0.8, qf = { wx: "mdi:weather-partly-cloudy", areas: "mdi:home", favs: "mdi:star", act: "mdi:history", energy: "mdi:lightning-bolt", avg: "mdi:chart-line", aq: "mdi:air-filter", pollen: "mdi:flower-pollen", radar: "mdi:radar" }, xa = Object.assign(document.createElement("aside"), { className: "tfMiniPhone" });
  xa.setAttribute("aria-label", "Phone order"), xa.innerHTML = '<div class="tfPhoneHead"><div class="activityTitle">Phone</div><button class="tfTrayBtn" type="button" data-phone-close aria-label="Close the phone">' + Ec + '</button></div><p class="tfTrayNote" data-phone="note"></p><div class="tfPhoneScreen"><div class="tfPhoneList" data-phone="list"></div></div>', h.appendChild(xa);
  let Rl = "";
  function qd() {
    var f;
    const t = jo && va && h.classList.contains("tfBoard") && !bo;
    if (xa.classList.toggle("open", t), xa.toggleAttribute("inert", !t), !t) return;
    const e = dl().filter((u) => !de().hidden.includes(u.key)), a = e.length, i = (u) => Math.round(u * Ff * 10) / 10 + "px", s = (u, x) => {
      const C = u.el.classList.contains("tfDac"), S = u.tile ? C ? If : Fd : Id[u.key] || Fd;
      return '<button class="tfPhoneBlock' + (u.tile ? " tile" : "") + '" type="button" data-phone-key="' + W(u.key) + '" style="min-height:' + i(S) + '" aria-label="' + W(Oa(u.key) + ", " + (x + 1) + " of " + a + ". Drag, or use the arrow keys, to move it") + '"><span class="tfIcon"' + (u.tile ? ve(u.key, Ra(u.key)) : ve(u.key, qf[u.key])) + '></span><span class="tfPhoneName">' + W(Oa(u.key)) + "</span></button>";
    }, d = '<div class="tfPhoneTitle">' + W(((f = M.querySelector(".tfDashTitle")) == null ? void 0 : f.textContent) || "") + '</div><div class="tfPhoneBlock fixed" style="min-height:' + i(Id.sums) + '"><span class="tfPhoneName">' + W(Oa("sums")) + "</span></div>" + e.map(s).join("");
    if (xa.querySelector('[data-phone="note"]').innerHTML = de().phone ? 'Phones use this order. <button class="tfLinkBtn" type="button" data-phone-reset>Follow the board</button>' : "Phones follow the board. Drag a card to give them an order of their own.", d === Rl) return;
    Rl = d;
    const p = xa.querySelector('[data-phone="list"]');
    p.innerHTML = d, fo(p);
  }
  function Wd(t, e) {
    var a;
    Wn({ ...de(), phone: t }), Pe(), e && ((a = xa.querySelector('[data-phone-key="' + CSS.escape(e) + '"]')) == null || a.focus({ preventScroll: !0 }));
  }
  const Hl = () => [...xa.querySelectorAll("[data-phone-key]")].map((t) => t.dataset.phoneKey);
  function Wf(t, e) {
    t.preventDefault();
    const a = e.parentElement, i = xa.querySelector(".tfPhoneScreen"), s = Hl().join();
    e.classList.add("moving");
    const d = (f) => {
      const u = i.getBoundingClientRect();
      f.clientY > u.bottom - 40 ? i.scrollTop += 12 : f.clientY < u.top + 40 && (i.scrollTop -= 12);
      const x = [...a.querySelectorAll("[data-phone-key]")].find((E) => {
        const B = E.getBoundingClientRect();
        return E !== e && f.clientX >= B.left && f.clientX <= B.right && f.clientY >= B.top && f.clientY <= B.bottom;
      });
      if (!x) return;
      const C = x.getBoundingClientRect(), S = x.classList.contains("tile") ? f.clientX < C.left + C.width / 2 : f.clientY < C.top + C.height / 2;
      a.insertBefore(e, S ? x : x.nextSibling);
    }, p = () => {
      window.removeEventListener("pointermove", d), window.removeEventListener("pointerup", p), window.removeEventListener("pointercancel", p), e.classList.remove("moving");
      const f = Hl();
      Rl = "", f.join() !== s ? Wd(f) : qd();
    };
    window.addEventListener("pointermove", d), window.addEventListener("pointerup", p), window.addEventListener("pointercancel", p);
  }
  xa.addEventListener("pointerdown", (t) => {
    const e = t.target.closest("[data-phone-key]");
    e && t.button <= 0 && Wf(t, e);
  }), xa.addEventListener("click", (t) => {
    var a;
    const e = t.target.closest("button");
    if (e != null && e.hasAttribute("data-phone-close"))
      jo = !1, Pe(), (a = Ut.querySelector("[data-phone-toggle]")) == null || a.focus({ preventScroll: !0 });
    else if (e != null && e.hasAttribute("data-phone-reset")) {
      const { phone: i, ...s } = de();
      Wn(s), Pe();
    }
  }), xa.addEventListener("keydown", (t) => {
    var p, f, u, x;
    if (t.key === "Escape") {
      t.stopPropagation(), jo = !1, Pe(), (p = Ut.querySelector("[data-phone-toggle]")) == null || p.focus({ preventScroll: !0 });
      return;
    }
    const e = (x = (u = (f = t.target).closest) == null ? void 0 : u.call(f, "[data-phone-key]")) == null ? void 0 : x.dataset.phoneKey, a = { ArrowUp: -1, ArrowLeft: -1, ArrowDown: 1, ArrowRight: 1 }[t.key];
    if (!e || !a) return;
    t.preventDefault();
    const i = Hl(), s = i.indexOf(e), d = s + a;
    d < 0 || d >= i.length || ([i[s], i[d]] = [i[d], i[s]], Wd(i, e));
  });
  function Ol(t, e, a, i, s) {
    t.preventDefault();
    const d = Oe.drag, p = Ge(), f = 1 + d.lift / 100, u = [...e.parentElement.children].filter((St) => St.dataset[a]), x = u.indexOf(e), C = u.map((St) => St.getBoundingClientRect()), S = u.length - 1, E = C[x].height + (u.length > 1 ? C[1].top - C[0].bottom : 0), B = (St) => C[St].top + C[St].height / 2, F = t.clientY, P = C[0].top - C[x].top, j = C[S].top - C[x].top;
    let D = 0, J = 0, H = 0, U = 1, ot = x, Lt = 0;
    e.classList.add("hcListDragging"), u.forEach((St) => {
      St !== e && (St.style.transition = p ? "none" : "transform " + d.gap + "ms " + Ne.land);
    });
    const Ht = () => {
      if (Lt = requestAnimationFrame(Ht), p) {
        J = D, e.style.transform = "translateY(" + J + "px)";
        return;
      }
      H = gc(H, D - J, d.pull / 100, d.keep / 100), J += H, U += (f - U) * 0.25;
      const St = Math.min(Math.abs(H) / 48, 1);
      e.style.transform = "translateY(" + J.toFixed(2) + "px) scale(" + (U * (1 - 0.063 * St)).toFixed(4) + "," + (U * (1 + 0.1 * St)).toFixed(4) + ")";
    };
    Lt = requestAnimationFrame(Ht);
    const Bt = (St) => {
      D = Math.max(P, Math.min(j, St.clientY - F));
      const Yt = B(x) + D, ne = u.filter((ge, Se) => Se !== x && B(Se) < Yt).length;
      ne !== ot && (ot = ne, u.forEach((ge, Se) => {
        ge !== e && (ge.style.transform = x < ot && Se > x && Se <= ot ? "translateY(" + -E + "px)" : ot < x && Se >= ot && Se < x ? "translateY(" + E + "px)" : "");
      }));
    }, ht = () => {
      window.removeEventListener("pointermove", Bt), window.removeEventListener("pointerup", ht), window.removeEventListener("pointercancel", ht), cancelAnimationFrame(Lt);
      const St = e.getBoundingClientRect(), Yt = e.dataset[a];
      u.forEach((Va) => {
        Va.style.transition = "none", Va.style.transform = "";
      }), e.classList.remove("hcListDragging");
      const ne = u.map((Va) => Va.dataset[a]);
      ne.splice(ot, 0, ne.splice(x, 1)[0]), i(ne);
      const ge = s(Yt) || e;
      if (requestAnimationFrame(() => u.forEach((Va) => {
        Va.style.transition = "";
      })), p) return;
      const Se = ge.getBoundingClientRect(), no = St.top + St.height / 2 - (Se.top + Se.height / 2);
      ge.classList.add("hcListLanding"), ge.animate([{ transform: "translateY(" + no + "px) scale(" + U + ")", filter: "drop-shadow(0 10px 30px rgba(0,0,0,.35))" }, { transform: "none", filter: "drop-shadow(0 0 0 rgba(0,0,0,0))" }], { duration: d.slide, easing: Ne.land }).finished.then(() => {
        ge.classList.remove("hcListLanding"), bc(ge);
      }, () => ge.classList.remove("hcListLanding"));
    };
    window.addEventListener("pointermove", Bt), window.addEventListener("pointerup", ht), window.addEventListener("pointercancel", ht);
  }
  function Vf(t, e) {
    Ol(
      t,
      e,
      "trayFav",
      (a) => {
        const i = new Set(Le());
        _l.favs = null, Yn({ favourites: a.filter((s) => i.has(s)) });
      },
      (a) => Ut.querySelector('[data-tray-fav="' + CSS.escape(a) + '"]')
    );
  }
  Ut.addEventListener("pointerdown", (t) => {
    if (t.button > 0) return;
    const e = t.target.closest("[data-tray-card]"), a = t.target.closest(".tfTrayFav");
    e ? Nd(t, e, "card", e.dataset.trayCard) : a && t.target.closest(".tfTrayGrip") ? Vf(t, a) : a != null && a.classList.contains("off") && !t.target.closest("button") && Nd(t, a, "fav", a.dataset.trayFav);
  });
  function jf(t) {
    if (!va || t.button !== 0 || t.target.closest("[data-board-more],.tfBoardMenu,.tfFavHides")) return;
    const e = t.target.closest(".tfBoardItem"), a = e && Vn().find((Ht) => Ht.el === e);
    if (!a || Io.includes(a.key)) return;
    const i = qn.get(a.key), { w: s } = bn(M.clientWidth);
    if (!i) return;
    t.preventDefault(), go();
    const d = t.clientX, p = t.clientY;
    let f = !1, u = 0;
    const x = Oe.drag, C = Ge();
    let S = 0, E = 0, B = 0, F = 0, P = 0, j = 0, D = C || x.stick === 0, J = 0;
    const H = (Ht, Bt, ht, St) => {
      e.style.transform = "translate(" + B.toFixed(2) + "px," + F.toFixed(2) + "px) rotate(" + Ht.toFixed(2) + "deg) rotate(" + Bt + "rad) scale(" + ht.toFixed(4) + "," + St.toFixed(4) + ") rotate(" + -Bt + "rad)";
    }, U = () => {
      if (J = requestAnimationFrame(U), C) {
        B = S, F = E, H(0, 0, 1, 1);
        return;
      }
      if (!D) {
        const Yt = Math.min(Math.hypot(S, E) / Math.max(1, x.stick), 1);
        B = S * 0.35, F = E * 0.35, H(0, Math.atan2(E, S), 1 + 0.155 * Yt, 1 - 0.1 * Yt);
        return;
      }
      P = gc(P, S - B, x.pull / 100, x.keep / 100), j = gc(j, E - F, x.pull / 100, x.keep / 100), B += P, F += j;
      const Ht = Math.hypot(P, j), Bt = Math.min(Ht / 48, 1), ht = Math.max(-5, Math.min(x.tilt, P * 0.32)), St = 1 + x.lift / 100;
      H(ht, Math.atan2(j, P), St * (1 + 0.1 * Bt), St * (1 - 0.063 * Bt));
    }, ot = (Ht) => {
      if (S = Ht.clientX - d, E = Ht.clientY - p, !f) {
        if (Math.hypot(S, E) < 4) return;
        f = !0, ae = { key: a.key, col: i.col, row: i.row }, e.classList.add("tfDragging", "mvDrag"), J = requestAnimationFrame(U);
      }
      !D && Math.hypot(S, E) > x.stick && (D = !0, P = S * 0.085, j = E * 0.085), ae.col = Math.round((i.x + S) / (s + he)), ae.row = Math.round((i.y + E - gn) / Ha), u || (u = requestAnimationFrame(() => {
        u = 0, Qe();
      }));
    }, Lt = () => {
      var no;
      if (window.removeEventListener("pointermove", ot), window.removeEventListener("pointerup", Lt), window.removeEventListener("pointercancel", Lt), !f) return;
      const Ht = (Wa) => {
        Wa.preventDefault(), Wa.stopImmediatePropagation();
      };
      window.addEventListener("click", Ht, { capture: !0, once: !0 }), setTimeout(() => window.removeEventListener("click", Ht, { capture: !0 }), 300), cancelAnimationFrame(u), cancelAnimationFrame(J);
      const Bt = e.getBoundingClientRect(), ht = a.key;
      e.style.transition = "none", Qe(), e.classList.remove("tfDragging", "mvDrag"), e.style.transform = "", ae = null, Mi(de(), jn()), Qe(), Re();
      const St = (no = Vn().find((Wa) => Wa.key === ht)) == null ? void 0 : no.el;
      if (requestAnimationFrame(() => {
        e.style.transition = "", St && (St.style.transition = "");
      }), !St || C) return;
      St.style.transition = "none";
      const Yt = St.getBoundingClientRect(), ne = Bt.left + Bt.width / 2 - (Yt.left + Yt.width / 2), ge = Bt.top + Bt.height / 2 - (Yt.top + Yt.height / 2);
      St.style.zIndex = "20", St.animate([{ transform: "translate(" + ne + "px," + ge + "px) scale(" + (1 + x.lift / 100) + ")" }, { transform: "none" }], { duration: x.slide, easing: Ne.land }).finished.then(() => {
        St.style.zIndex = "", bc(St);
      }, () => {
        St.style.zIndex = "";
      });
    };
    window.addEventListener("pointermove", ot), window.addEventListener("pointerup", Lt), window.addEventListener("pointercancel", Lt);
  }
  function Vd(t = !1) {
    const e = M == null ? void 0 : M.querySelector(".tfDashGraph svg[data-graph]");
    if (!(e != null && e.clientWidth)) return;
    const a = e.dataset.graph + "@" + e.clientWidth + "x" + e.clientHeight + "@" + Math.floor(Date.now() / 3e5);
    if (e.dataset.drawn === a) return;
    const i = !e.dataset.drawn;
    e.dataset.drawn = a;
    const s = Xc.find((d) => d.id === e.dataset.graph);
    s ? Uh(e, s).then(() => {
      (t || i) && Yh(e);
    }) : gp(e.dataset.graph, e).then(() => {
      t && ed(e);
    });
  }
  function jd() {
    var u, x, C;
    zt = Or.model(r(), { madeUp: !v }), te(), k = zt.states, k[(u = kt.sources) == null ? void 0 : u.grid] && (zt.grid = kt.sources.grid), k[(x = kt.sources) == null ? void 0 : x.alarm] && (zt.security.alarms = [kt.sources.alarm]), Ft.forEach((S, E) => {
      const B = k[E], F = (B == null ? void 0 : B.attributes) || {};
      if (!B || Date.now() - S.at > 2 * 60 * 1e3) {
        Ft.delete(E);
        return;
      }
      S.pos != null && B.state !== "opening" && B.state !== "closing" && Math.abs(Ka(E) - S.pos) < 1 && delete S.pos, S.tilt != null && Math.abs((F.current_tilt_position ?? -1) - S.tilt) < 1 && delete S.tilt, S.pos == null && S.tilt == null && Ft.delete(E);
    });
    const t = [];
    let e = 0;
    const a = fe();
    Ct = a.filter((S) => S.room).map((S) => S.room), Ct.some((S) => S.id === gt) || (gt = ((C = Ct[0]) == null ? void 0 : C.id) || null);
    const i = it === "weather" ? { key: "weather", name: "Weather" } : it && a.find((S) => S.key === it);
    if (i || (it = null), h.classList.toggle("tfAreaOpen", !!i), h.classList.toggle("tfWeatherOpen", (i == null ? void 0 : i.key) === "weather"), h.classList.toggle("tfDash", !i), Me = /* @__PURE__ */ new Map(), zt.rooms.forEach((S) => [...S.actions, ...S.plugs, ...S.readings, ...S.openings, ...S.solar, ...S.plants.flatMap((E) => [E.id, ...E.readings])].forEach((E) => Me.set(E, S.name))), !i) return tf(t, Kr());
    if (t.push({ key: "areahead", html: zf(i, ++e) }), i.key === "weather")
      return t.weather = ++e, t;
    const s = i.ids, d = i.room ? i.room.id : i.key, p = i.room;
    p != null && p.solar.length && t.push({ key: "energy:" + p.id, html: Pn(p, ++e) }), p && (p.readings.length || p.power != null) && t.push({ key: "readings:" + p.id, html: tr(p, ++e) }), p == null || p.plants.forEach((S) => t.push({ key: "plant:" + S.id, html: zr(S, ++e) }));
    const f = [...s, ...((p == null ? void 0 : p.plugs) || []).filter((S) => !s.includes(S))];
    return f.length && t.push({ key: "block:" + d, order: ++e, tiles: f.map((S) => ({ key: S, html: pn(S) })) }), t;
  }
  const zf = (t, e) => '<div class="settingsHeader tfAreaHead" data-tf data-k="areahead" style="order:' + e + '"><button class="back" type="button" data-area-back aria-label="Back to the house">' + Ac + '</button><div class="settingsTitle">' + W(t.name) + "</div></div>";
  let zd = 0, Gd = null;
  const $d = (t) => t === "weather" ? po.wx : t.startsWith("room:") && M.querySelector('.tfRoomTile[data-k="' + CSS.escape(t) + '"]') || M.querySelector(".tfAreas");
  function Nl(t) {
    var e, a;
    it || (zd = gr().scrollTop, Gd = ((e = $d(t)) == null ? void 0 : e.getBoundingClientRect().top) ?? null), it = t, t.startsWith("room:") && (gt = t.slice(5)), Fa(), gr().scrollTop = 0, (a = M.querySelector("[data-area-back]")) == null || a.focus({ preventScroll: !0 });
  }
  let mr = null;
  function Gf(t, e) {
    if (mr == null || mr(), e == null) return;
    const a = gr(), i = performance.now() + 1500, s = ["wheel", "touchstart", "pointerdown", "keydown"];
    let d = 0;
    const p = () => {
      cancelAnimationFrame(d), s.forEach((u) => window.removeEventListener(u, p, !0)), mr = null;
    }, f = () => {
      const u = t();
      if (u != null && u.isConnected) {
        const x = u.getBoundingClientRect().top - e;
        Math.abs(x) > 0.5 && (a.scrollTop += x);
      }
      performance.now() < i ? d = requestAnimationFrame(f) : p();
    };
    s.forEach((u) => window.addEventListener(u, p, { capture: !0, passive: !0 })), mr = p, f();
  }
  function Il() {
    var a;
    const t = it;
    it = null, Fa(), gr().scrollTop = zd, Gf(() => $d(t), Gd);
    const e = t.startsWith("room:") ? M.querySelector('.tfRoomTile[data-k="' + CSS.escape(t) + '"]') || M.querySelector('.tfAreaPanel[data-area="' + CSS.escape(t.slice(5)) + '"]') : t === "weather" ? po.wx.querySelector(".wbOpenPage") : M.querySelector('[data-k="sum:' + CSS.escape(t) + '"]');
    (a = (e == null ? void 0 : e.querySelector("[data-go]")) || e) == null || a.focus({ preventScroll: !0 });
  }
  const $f = (t) => t.wrap ? t.wrap(t.tiles.map((e) => e.html).join(""), t) : '<div class="tfBlock" data-tf data-k="' + W(t.key) + '" style="order:' + t.order + '"><div class="tfActions">' + t.tiles.map((e) => e.html).join("") + "</div></div>", Ud = (t) => t.map((e) => e.key + (e.tiles ? "(" + e.tiles.map((a) => a.key).join(",") + ")" : "")).join(";");
  function gr() {
    for (let t = h.parentElement || h.getRootNode().host; t; t = t.parentElement || t.getRootNode().host) {
      const e = getComputedStyle(t).overflowY;
      if ((e === "auto" || e === "scroll") && t.scrollHeight > t.clientHeight) return t;
    }
    return document.scrollingElement;
  }
  function Yd(t) {
    const e = gr(), a = (f) => {
      const u = f.getBoundingClientRect();
      return u.height && u.bottom > 0 && u.top < window.innerHeight;
    }, i = [...M.children, ...M.querySelectorAll(".tfDashTiles > *")].find((f) => !f.matches(".tfDashTiles") && a(f)), s = i == null ? void 0 : i.dataset.k, d = i == null ? void 0 : i.getBoundingClientRect().top;
    t();
    const p = i != null && i.isConnected ? i : s && M.querySelector('[data-k="' + CSS.escape(s) + '"]');
    p != null && p.isConnected && d != null && (e.scrollTop += p.getBoundingClientRect().top - d);
  }
  function Fa() {
    if (!g || !M) return;
    const t = jd(), e = (s) => {
      var d;
      return (((d = s.closest("[data-k]")) == null ? void 0 : d.dataset.k) || "") + "|" + s.dataset.iconFor + "|" + (s.dataset.iconName || "");
    }, a = /* @__PURE__ */ new Map();
    M.querySelectorAll("[data-tf] [data-icon-for]").forEach((s) => {
      s.firstElementChild && (a.get(e(s)) || a.set(e(s), []).get(e(s))).push(s.firstElementChild);
    }), M.querySelectorAll("[data-tf]").forEach((s) => s.remove()), Sa.clear();
    const i = document.createElement("div");
    i.innerHTML = t.map((s) => s.tiles ? $f(s) : s.html).join(""), t.forEach((s) => s.tiles ? s.tiles.forEach((d) => Sa.set(d.key, d.html)) : Sa.set(s.key, s.html)), Hr = Ud(t), i.querySelectorAll("[data-icon-for]").forEach((s) => {
      var p;
      const d = !s.firstElementChild && ((p = a.get(e(s))) == null ? void 0 : p.shift());
      d && s.appendChild(d);
    }), M.append(...i.children), zi(t.weather), Lo(), ml.disconnect(), Qe(), fo(M), Zl(M), Nn(M), tt(), bp(), Di(), lp(), ip(), requestAnimationFrame(ut);
  }
  const Zd = (t) => {
    var a;
    const e = o.activeElement && t.contains(o.activeElement) ? o.activeElement : null;
    return e && { label: e.getAttribute("aria-label"), act: (a = e.dataset) == null ? void 0 : a.act };
  }, Fl = (t, e) => {
    var a;
    e && ((a = e.label && t.querySelector('[aria-label="' + CSS.escape(e.label) + '"]') || e.act && t.querySelector('[data-act="' + CSS.escape(e.act) + '"]')) == null || a.focus({ preventScroll: !0 }));
  };
  function ql(t, e) {
    if (!t.querySelector(".tfDacPad"))
      return t.replaceWith(e), e;
    const a = t.matches(".tfDac") && t.querySelector(":scope > .tfDacPad"), i = e.querySelector(":scope > .tfDacPad");
    if (a)
      return (i == null ? void 0 : i.dataset.dac) !== a.dataset.dac ? (t.replaceWith(e), e) : (t.querySelector(":scope > .tfActionHead").replaceWith(e.querySelector(":scope > .tfActionHead")), t.classList.toggle("on", e.classList.contains("on")), ["data-light", "data-tone"].forEach((p) => e.hasAttribute(p) ? t.setAttribute(p, e.getAttribute(p)) : t.removeAttribute(p)), [...t.style].filter((p) => p.startsWith("--") && !p.startsWith("--tf-")).forEach((p) => t.style.removeProperty(p)), [...e.style].forEach((p) => t.style.setProperty(p, e.style.getPropertyValue(p))), t);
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
    const d = [...e.children];
    return [...t.children].forEach((p, f) => ql(p, d[f])), t;
  }
  function Kd(t, e) {
    const a = document.createElement("div");
    a.innerHTML = e;
    const i = Zd(t), s = ql(t, a.firstElementChild);
    fo(s), Zl(s), Nn(s), Fl(s, i);
  }
  function Re() {
    !g || !M || ae || Yd(Uf);
  }
  function Uf() {
    if (Da = !1, !M.querySelector("[data-tf]")) {
      Fa();
      return;
    }
    const t = jd();
    if (Ud(t) !== Hr) {
      Fa();
      return;
    }
    const e = (a) => nn().some((i) => {
      const s = i.slice(i.indexOf("|") + 1);
      return a === s || a.endsWith(":" + s);
    });
    t.forEach((a) => (a.tiles || [a]).forEach((i) => {
      if (Sa.get(i.key) === i.html) return;
      if (e(i.key) || i.key === "areas" && Co) {
        Da = !0;
        return;
      }
      const s = M.querySelector('[data-k="' + CSS.escape(i.key) + '"]');
      s && (Sa.set(i.key, i.html), Kd(s, i.html), i.key.startsWith("energy:") && bp());
    })), Di(), lp(), ip(), c(), tt(), Ee == null || Ee.update(), Be == null || Be.forEach((a) => a.update()), h.classList.contains("tfDash") && ts(), requestAnimationFrame(ut);
  }
  const Li = {
    light: (t) => [["Brightness", t.brightness != null ? Math.round(t.brightness / 2.55) + "%" : null], ["Colour temperature", t.color_temp_kelvin ? Number(t.color_temp_kelvin).toLocaleString() + " K" : null], ["Colour mode", t.color_mode && Gt(t.color_mode)]],
    climate: (t) => [["Current temperature", qe(t.current_temperature) + " °C"], ["Target", qe(t.temperature) + " °C"], ["Action", Gt(t.hvac_action)]],
    cover: (t) => [["Position", t.current_position != null ? t.current_position + "% open" : null], ["Tilt", t.current_tilt_position != null ? t.current_tilt_position + "% open" : null]],
    humidifier: (t) => [["Current humidity", t.current_humidity + "%"], ["Target", t.humidity + "%"], ["Mode", Gt(t.mode)]],
    media_player: (t) => [["Title", t.media_title], ["Artist", t.media_artist], ["Volume", t.volume_level != null ? Math.round(t.volume_level * 100) + "%" : null], ["Source", t.source]],
    vacuum: (t) => [["Battery", t.battery_level + "%"], ["Fan speed", Gt(t.fan_speed)], ["Rooms", (t.rooms || []).join(", ") || null]],
    lock: (t) => [["Changed by", t.changed_by]],
    alarm_control_panel: (t) => [["Changed by", t.changed_by]],
    valve: (t) => [["Position", t.current_position != null ? t.current_position + "% open" : null]],
    fan: (t) => [["Speed", t.percentage != null ? t.percentage + "%" : null], ["Oscillating", t.oscillating != null ? t.oscillating ? "Yes" : "No" : null], ["Direction", t.direction && Gt(t.direction)]],
    water_heater: (t) => [["Current temperature", t.current_temperature != null ? t.current_temperature + " °C" : null], ["Target", t.temperature != null ? t.temperature + " °C" : null], ["Mode", t.operation_mode && Gt(t.operation_mode)], ["Away", t.away_mode && Gt(t.away_mode)]],
    plant: (t) => [["Moisture", t.moisture + "%"], ["Light", Number(t.brightness).toLocaleString() + " lx"], ["Temperature", qe(t.temperature) + " °C"], ["Fertility", t.conductivity + " µS/cm"], ["Problems", t.problem === "none" ? "None" : Gt(t.problem)]],
    weather: (t) => [["Temperature", t.temperature != null ? t.temperature + " " + (t.temperature_unit || "°C") : null], ["Humidity", t.humidity != null ? t.humidity + "%" : null], ["Wind", t.wind_speed != null ? t.wind_speed + " " + (t.wind_speed_unit || "km/h") : null], ["Pressure", t.pressure != null ? t.pressure + " " + (t.pressure_unit || "hPa") : null]]
  }, Yf = (t) => ro(t) ? '<div class="tfMoreNote">Made up for this page</div>' : "";
  function Zf(t, e = {}, a = !1) {
    return '<div class="tfMoreList">' + t.map((i) => '<div class="tfMoreGroup"><div class="tfMoreGroupName">' + W(i.name) + '</div><div class="tfMoreTiles' + (a ? " single" : "") + '">' + i.ids.map((s) => In(s, e)).join("") + "</div></div>").join("") + "</div>";
  }
  const At = document.createElement("div");
  At.className = "tfMoreBackdrop", At.hidden = !0, h.appendChild(At);
  const oo = document.createElement("div");
  oo.className = "tfMoreBackdrop tfMoreUnder", oo.hidden = !0, h.insertBefore(oo, At);
  const Wl = (t, e) => {
    for (let a = t; a && a !== At; a = a.parentElement) {
      const i = getComputedStyle(a).overflowY;
      if ((i === "auto" || i === "scroll") && a.scrollHeight > a.clientHeight + 1 && (e < 0 ? a.scrollTop > 0 : a.scrollTop + a.clientHeight < a.scrollHeight - 1)) return !0;
    }
    return !1;
  };
  let br = null;
  At.addEventListener("touchstart", (t) => {
    br = { x: t.touches[0].clientX, y: t.touches[0].clientY };
  }, { passive: !0 }), At.addEventListener("touchmove", (t) => {
    var s, d;
    if (!br || t.touches.length > 1 || (d = (s = t.target).closest) != null && d.call(s, "input,textarea,select")) return;
    const e = t.touches[0], a = br.x - e.clientX, i = br.y - e.clientY;
    br = { x: e.clientX, y: e.clientY }, Math.abs(i) >= Math.abs(a) && !Wl(t.target, i) && t.preventDefault();
  }, { passive: !1 }), At.addEventListener("wheel", (t) => {
    var e, a;
    Math.abs(t.deltaX) > Math.abs(t.deltaY) && ((a = (e = t.target).closest) != null && a.call(e, "[data-more-pages]")) || Wl(t.target, t.deltaY) || t.preventDefault();
  }, { passive: !1 });
  const Kf = () => window.innerWidth <= 620;
  let ta = null;
  At.addEventListener("pointerdown", (t) => {
    const e = At.querySelector(".tfMorePair");
    !Kf() || !e || !e.contains(t.target) || !t.isPrimary || At._closing || t.target.closest("input,textarea,select,.tfDacPad,[data-cover-art],.tfPhys,.tfMoreSide,[data-drag],[data-blocks]") || (ta = { x: t.clientX, y: t.clientY, t: performance.now(), dy: 0, v: 0, pair: e, from: t.target, grab: t.target.matches(".tfMore") || !!t.target.closest(".tfMoreHead") });
  }, !0), At.addEventListener("pointermove", (t) => {
    if (!ta || !t.isPrimary) return;
    const e = t.clientY - ta.y, a = performance.now();
    if (!ta.on) {
      if (Math.abs(t.clientX - ta.x) > 8 || e < -8 || !ta.grab && Wl(ta.from, -1)) {
        ta = null;
        return;
      }
      if (e < 8) return;
      ta.on = !0;
      try {
        At.setPointerCapture(t.pointerId);
      } catch {
      }
    }
    ta.v = (e - ta.dy) / Math.max(1, a - ta.t), ta.dy = e, ta.t = a, ta.pair.style.transform = "translateY(" + Math.max(0, e) + "px)";
  });
  const Xd = (t) => {
    if (!ta || !t.isPrimary) return;
    const e = ta;
    if (ta = null, !e.on) return;
    const a = (x) => {
      x.preventDefault(), x.stopImmediatePropagation();
    };
    window.addEventListener("click", a, { capture: !0, once: !0 }), setTimeout(() => window.removeEventListener("click", a, { capture: !0 }), 300);
    const i = t.type === "pointerup" && (e.dy > 120 || e.v > 0.5), s = "translateY(" + Math.max(0, e.dy) + "px)";
    if (e.pair.style.transform = "", !i || Ge()) {
      i ? ec() : e.pair.animate([{ transform: s }, { transform: "none" }], { duration: 320, easing: Ne.spring });
      return;
    }
    const d = O;
    At._closing = !0, At.style.pointerEvents = "none", At.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 220, easing: Ne.exit, fill: "forwards" });
    const p = e.pair.animate([{ transform: s }, { transform: "translateY(calc(100% + 40px))" }], { duration: 220, easing: Ne.exit, fill: "forwards" });
    let f = !1;
    const u = () => {
      f || (f = !0, At._closing = !1, At.style.pointerEvents = "", At.getAnimations().forEach((x) => x.cancel()), e.pair.getAnimations().forEach((x) => x.cancel()), O === d && ec());
    };
    p.finished.then(u, u), setTimeout(u, 300);
  };
  At.addEventListener("pointerup", Xd), At.addEventListener("pointercancel", Xd);
  function Vl() {
    const t = At.querySelector(".tfMorePair"), e = At.querySelector(".tfMore");
    t == null || t.classList.toggle("over", window.innerWidth <= 620 || (window.innerWidth - e.offsetWidth) / 2 < 328);
  }
  window.addEventListener("resize", Vl, { passive: !0 }), g && ji();
  let vo = [];
  const Xf = (t) => t === "favourites" || t.startsWith("summary:") || t.startsWith("group:");
  function Jf(t) {
    const e = (P, j = "") => '<div class="tfMoreHead">' + (O != null && O.back ? '<button class="tfBack" type="button" data-more-back aria-label="Back">' + Au + "</button>" : "") + '<div class="activityTitle" id="tfMoreTitle">' + W(P) + "</div>" + j + '<button class="tfBack" type="button" data-more-close aria-label="Close">' + Lc + "</button></div>", a = (P, j) => '<div class="tfMoreNow"><div class="tfMoreState">' + W(P) + "</div></div>", i = Zf;
    if (t === "favourites") {
      const P = Le(), j = new Set(P), D = [{ name: "Starred", ids: P }, { name: "Home", ids: zt.homeVacuums }, { name: "Security", ids: [...zt.security.alarms, ...zt.security.locks] }, ...zt.rooms.map((J) => ({ name: J.name, ids: [...J.actions, ...J.plugs] }))].map((J, H) => H ? { ...J, ids: J.ids.filter((U) => !j.has(U)) } : J).filter((J) => J.ids.length);
      return [e("Favourites"), a(P.length ? P.length + " starred" : "None starred"), i(D, { star: !0 }, !0)];
    }
    const s = (P, { name: j = "", alert: D = !1, plain: J = !1 } = {}) => {
      const H = J ? [] : P.filter((Lt) => Oi.includes(Lt.split(".")[0])), U = P.filter((Lt) => !H.includes(Lt)), ot = (Lt) => Lt.startsWith("vacuum.") && $t(Lt).battery_level != null ? $t(Lt).battery_level + "%" : null;
      return '<div class="tfMoreGroup">' + (j ? '<div class="tfMoreGroupName">' + W(j) + "</div>" : "") + '<div class="tfMoreActions">' + H.map((Lt) => pn(Lt, !0)).join("") + U.map((Lt) => In(Lt, { plain: J, alert: D, say: J ? ot(Lt) : null })).join("") + "</div></div>";
    };
    if (t.startsWith("summary:")) {
      const P = Kr().find((H) => H.key === t.slice(8));
      if (!P) return null;
      const j = P.key === "light" ? (P.groups || []).flatMap((H) => H.ids) : [], D = j.some((H) => {
        var U;
        return ((U = k[H]) == null ? void 0 : U.state) === "on";
      }), J = j.length ? '<button class="primary" type="button" data-acts="' + fi(j.map((H) => ["light", D ? "turn_off" : "turn_on", H])) + '">' + (D ? "Turn all off" : "Turn all on") + "</button>" : "";
      return [e(P.name), '<div class="tfMoreNowRow">' + a(P.value) + J + "</div>", ...(P.groups || []).map((H) => s(H.ids, { name: H.name === P.name ? "" : H.name, alert: H.alert, plain: P.plain }))];
    }
    if (t.startsWith("group:")) {
      const [, P, j] = t.split(":"), D = zt.rooms.find((U) => U.id === P), J = D && R(D).find((U) => U.key === j);
      if (!J) return null;
      const H = J.acts ? '<button class="primary" type="button" data-acts="' + fi(J.acts) + '">' + (J.on ? "Turn all off" : "Turn all on") + "</button>" : "";
      return [e(D.name + " " + J.label.toLowerCase()), '<div class="tfMoreNowRow">' + a(J.value) + H + "</div>", s(G(D, j))];
    }
    const d = t.split(".")[0];
    k[t];
    const p = Oi.includes(d) || Ar.includes(d) ? w(t) : jl(t), f = wm(t), u = [...f ? f.pages.map((P) => ({ name: P.name, svg: P.svg, tabs: P.tabs, html: P.space + '<div class="tfMoreCtl"' + Bo(t).replace(" data-light", "") + ">" + P.rows.filter(Boolean).join("") + "</div>" })) : [{ name: "Control", svg: ra, ...vn(t) ? { tabs: ap() } : {}, html: am(t) + (vn(t) ? cs(t) : "") + (d === "plant" ? _m(t).join("") : "") + p.sections.filter(Boolean).join("") }], { name: "Info", svg: Bc, html: xm(t) }];
    O && O.page == null && (O.page = 0), O && (O.pages = u.length);
    const x = (O == null ? void 0 : O.page) || 0, C = (O == null ? void 0 : O.mode) || "", S = u.length - 1, E = !!(f != null && f.infoButton), B = u.flatMap((P, j) => (E && j === S ? [] : P.tabs || [{ name: P.name, svg: P.svg }]).map((D) => ({ ...D, page: j }))), F = (P) => P.page === x && (P.mode == null || P.mode === C);
    return [
      tm(t, p),
      '<div class="tfMorePages' + (f ? " tfMorePop" : "") + (C && x === 0 ? " tfMoreHold" : "") + '" data-more-pages>' + u.map((P) => '<section class="tfMorePage" aria-label="' + P.name + '" data-mode="' + C + '">' + P.html + "</section>").join("") + "</div>",
      // the pages' icons in place of their dots (Matt, 12 Nov): Control's sliders and Info's (i); a light's Colour its palette first
      (E ? '<div class="tfMoreFoot"><span class="tfMoreFootGap"></span>' : "") + (B.length ? '<div class="tfMoreDots tfMorePageIcons" role="tablist" aria-label="' + (E ? "Views" : "Pages") + '">' + B.map((P) => '<button type="button" role="tab" aria-selected="' + F(P) + '" aria-label="' + P.name + '" title="' + P.name + '" data-more-page="' + P.page + '"' + (P.mode != null ? ' data-more-mode="' + P.mode + '"' : "") + (F(P) ? "" : ' tabindex="-1"') + ">" + P.svg + "</button>").join("") + "</div>" : "") + (E ? '<button class="tfMoreInfoBtn" type="button" aria-label="Info" title="Info" aria-pressed="' + (x === S) + '" data-more-page="' + S + '" data-more-toggle>' + Bc + "</button></div>" : "")
    ];
  }
  const Qf = (t, e) => {
    const a = t.split(".")[0], i = k[t], s = i.attributes;
    if (a === "light") return Ie(t);
    const d = a === "climate" ? Gt(s.hvac_action || i.state) : a === "humidifier" ? Gt(s.action || i.state) : a === "water_heater" ? Gt(s.operation_mode || i.state) : a === "fan" && i.state === "on" && s.percentage != null ? s.percentage + "%" : (a === "valve" || a === "cover") && s.current_position != null && i.state !== "closed" ? s.current_position + "%" : Ie(t);
    return [e, d].filter(Boolean).join(" · ");
  };
  function tm(t, e, a) {
    var p, f, u, x, C;
    const i = (p = zt.areaOf) == null ? void 0 : p.call(zt, t), s = i && (((f = zt.rooms.find((S) => S.id === i)) == null ? void 0 : f.name) || ((C = (x = (u = r()) == null ? void 0 : u.areas) == null ? void 0 : x[i]) == null ? void 0 : C.name)) || "", d = e.button ? _a(t, e) : '<div class="tfIcon"' + ve(t, e.icon) + "></div>";
    return '<div class="tfMoreHead tfMoreTileHead' + (e.on ? " on" : "") + '"' + (e.tone ? ' data-tone="' + e.tone + '"' : "") + Bo(t) + ">" + (O != null && O.back ? '<button class="tfBack" type="button" data-more-back aria-label="Back">' + Au + "</button>" : "") + d + '<div class="tfName"><span class="activityRowName" id="tfMoreTitle">' + W(xt(t)) + '</span><span class="activityRowMeta">' + W(Qf(t, s)) + '</span></div><button class="tfBack" type="button" data-more-close aria-label="Close">' + Lc + "</button></div>";
  }
  const em = ["lock", "alarm_control_panel", "switch", "input_boolean", "fan", "valve", "media_player", "automation", "script", "scene", "button"];
  function jl(t) {
    var s;
    const e = t.split(".")[0], a = ((s = k[t]) == null ? void 0 : s.state) === "on", i = Ar.includes(e) ? { act: Rt(e, "toggle", t), label: "Turn " + xt(t) + (a ? " off" : " on") } : e === "scene" || e === "script" ? { act: Rt(e, "turn_on", t), label: "Run " + xt(t) } : null;
    return { sections: [], on: a, button: i, icon: Ra(t) };
  }
  function am(t) {
    const e = t.split(".")[0];
    if (em.includes(e) || e === "light" && !wi(t)) {
      const s = Oi.includes(e) ? w(t) : jl(t);
      return s != null && s.button ? '<div class="tfMoreSpace tfMoreSwitch' + (s.on ? " on" : "") + '"' + (s.tone ? ' data-tone="' + s.tone + '"' : "") + Bo(t) + ">" + _a(t, s) + "</div>" : "";
    }
    if (e === "cover") return '<div class="tfMoreSpace tfMoreFill"><div data-cover-art="' + W(t) + '"></div></div>';
    if (e === "light" && wi(t)) return '<div class="tfMoreSpace tfMoreFill"><div class="tfDacPad" data-dac="more:' + W(t) + '"></div></div>';
    const { big: a, lines: i } = ym(t);
    return '<div class="tfMoreSpace"><div class="tfMoreBig' + (m("pos", t) != null ? " live" : "") + '"><span class="tfMoreNum">' + W(a[0]) + "</span>" + (a[1] ? '<span class="tfMoreUnit">' + W(a[1]) + "</span>" : "") + '</div><div class="tfMoreFacts">' + i.map(([s, d]) => '<div class="tfMoreFact"><span>' + W(s) + "</span><span>" + W(d) + "</span></div>").join("") + "</div></div>";
  }
  const om = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.5,12A1.5,1.5 0 0,1 16,10.5A1.5,1.5 0 0,1 17.5,9A1.5,1.5 0 0,1 19,10.5A1.5,1.5 0 0,1 17.5,12M14.5,8A1.5,1.5 0 0,1 13,6.5A1.5,1.5 0 0,1 14.5,5A1.5,1.5 0 0,1 16,6.5A1.5,1.5 0 0,1 14.5,8M9.5,8A1.5,1.5 0 0,1 8,6.5A1.5,1.5 0 0,1 9.5,5A1.5,1.5 0 0,1 11,6.5A1.5,1.5 0 0,1 9.5,8M6.5,12A1.5,1.5 0 0,1 5,10.5A1.5,1.5 0 0,1 6.5,9A1.5,1.5 0 0,1 8,10.5A1.5,1.5 0 0,1 6.5,12M12,3A9,9 0 0,0 3,12A9,9 0 0,0 12,21A1.5,1.5 0 0,0 13.5,19.5C13.5,19.11 13.35,18.76 13.11,18.5C12.88,18.23 12.73,17.88 12.73,17.5A1.5,1.5 0 0,1 14.23,16H16A5,5 0 0,0 21,11C21,6.58 16.97,3 12,3Z"/></svg>', nm = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="5" width="14" height="14" rx="4"/></svg>', im = ["light", "climate", "fan", "humidifier", "water_heater", "alarm_control_panel", "cover", "lock", "valve", "switch", "input_boolean"], yo = (t, e) => '<div class="tfMoreField"><div class="tfMoreLabel">' + W(t) + "</div>" + e + "</div>", qa = (t, e) => Ke("tfSeg", t, e), zl = (t, e, a, i, s, d) => '<div class="tfBar tfPopBar ' + t + '" role="slider" tabindex="0" aria-label="' + W(i) + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + Math.round(a) + '" aria-valuetext="' + W(s) + '" data-drag="' + W(t + "|" + e) + '"><i style="width:' + Math.max(0, Math.min(100, a)) + '%"><output class="tfBarVal">' + W(s) + "</output></i>" + (d ? '<span class="tfBarIcon"' + ve("", d, i) + "></span>" : "") + "</div>", Ti = (t, e) => '<div class="tfMoreSpace tfMoreSwitch' + (e.on ? " on" : "") + '"' + (e.tone ? ' data-tone="' + e.tone + '"' : "") + Bo(t) + ">" + _a(t, e) + "</div>", Gl = (t, e, a) => '<div class="tfMoreSpace"><div class="tfMoreBig"><span class="tfMoreNum">' + W(t) + "</span>" + (e ? '<span class="tfMoreUnit">' + W(e) + "</span>" : "") + '</div><div class="tfMoreFacts">' + a.filter(([, i]) => i != null && i !== "").map(([i, s]) => '<div class="tfMoreFact"><span>' + W(i) + "</span><span>" + W(s) + "</span></div>").join("") + "</div></div>", Jd = () => '<input class="tfMoreCode" type="password" inputmode="numeric" autocomplete="off" placeholder="Code" aria-label="Code" data-code value="' + W((O == null ? void 0 : O.code) || "") + '">', ls = (t, e, a, i, s) => ({ label: i, pressed: s, html: null, coded: [t, e, a].join("|") }), Qd = (t, e) => '<div class="tfSeg" role="group" aria-label="' + W(t) + '">' + e.map((a) => '<button type="button" data-coded="' + W(a.coded) + '" aria-pressed="' + !!a.pressed + '">' + W(a.label) + "</button>").join("") + "</div>", tp = (t, e, a) => qa(xt(t), [{ label: "Off", act: Rt(e, "turn_off", t), pressed: !a }, { label: "On", act: Rt(e, "turn_on", t), pressed: a }]), wn = /* @__PURE__ */ new Map(), rm = [0, 33, 67, 100], sm = [{ label: "Off", a: 180 }, { label: "Low", a: 240 }, { label: "Medium", a: 300 }, { label: "High", a: 360 }];
  function vn(t, e = "phys") {
    if (!T || !k[t]) return null;
    const a = t.split(".")[0], i = k[t].attributes, s = I === "rocker" ? "rocker" : "toggle";
    return a === "light" ? e === "physon" ? s : En(t).some((d) => d !== "onoff") ? "lightdial" : s : a === "climate" ? Number.isFinite(Number(i.temperature)) ? "dial" : null : a === "fan" ? i.percentage != null ? "rotary" : s : ["switch", "input_boolean", "lock", "automation", "siren"].includes(a) ? s : a === "cover" ? i.current_position == null ? s : null : a === "valve" ? "guarded" : a === "scene" || a === "script" || a === "button" ? "push" : null;
  }
  const cs = (t, e = "phys") => '<div class="tfMoreSpace tfPhys" data-pv="' + e + '" data-phys="' + W(t) + '"></div>', $l = (t) => {
    const e = t.split(".")[0], a = k[t].state;
    return e === "lock" ? a === "locked" : e === "cover" ? a !== "closed" : a === "on";
  }, ep = (t, e, a) => (t === "lock" ? Ue("lock", a ? "lock" : "unlock", e) : t === "cover" ? Ue("cover", a ? "open_cover" : "close_cover", e) : Ue(t, a ? "turn_on" : "turn_off", e)).catch(() => {
  }), lm = (t) => t === "lock" ? ["Locked", "Unlocked"] : t === "cover" ? ["Open", "Closed"] : ["On", "Off"], cm = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21,16.5C21,16.88 20.79,17.21 20.47,17.38L12.57,21.82C12.41,21.94 12.21,22 12,22C11.79,22 11.59,21.94 11.43,21.82L3.53,17.38C3.21,17.21 3,16.88 3,16.5V7.5C3,7.12 3.21,6.79 3.53,6.62L11.43,2.18C11.59,2.06 11.79,2 12,2C12.21,2 12.41,2.06 12.57,2.18L20.47,6.62C20.79,6.79 21,7.12 21,7.5V16.5M12,4.15L6.04,7.5L12,10.85L17.96,7.5L12,4.15M5,15.91L11,19.29V12.58L5,9.21V15.91M19,15.91V9.21L13,12.58V19.29L19,15.91Z"/></svg>', ap = (t) => [{ name: "Physical", svg: cm, mode: "phys" }, ...t != null && t.length ? t : [{ name: "Control", svg: ra, mode: "" }]], dm = (t) => t <= 0 ? 0 : t <= 33 ? 1 : t <= 67 ? 2 : 3;
  function wr(t, e) {
    const a = k[t], i = a.attributes, s = a.state === "on";
    return e === "fader" ? [s ? Ya(a) / 100 : 0] : e === "dial" ? [Number(i.temperature), Number.isFinite(Number(i.current_temperature)) ? Number(i.current_temperature) : null] : e === "rotary" ? [s ? dm(Number(i.percentage) || 0) : 0] : e === "guarded" ? [a.state === "open" || a.state === "opening"] : [$l(t)];
  }
  function pm(t, e, a = "phys") {
    const i = document.createElement("div");
    i.className = "tfMoreSpace tfPhys";
    const s = t.split(".")[0], d = k[t].attributes, p = { id: t, kind: e, pv: a, el: i, quiet: 0, timers: {} }, f = (E, B = 260, F = "one") => {
      p.quiet = performance.now() + 2500, clearTimeout(p.timers[F]), p.timers[F] = setTimeout(E, B);
    }, u = { camera: _, fill: L === "fill", label: xt(t) };
    if (e === "push" && (p.ctl = new Cg(i, { ...u, onChange: () => Ue(s, s === "button" ? "press" : "turn_on", t).catch(() => {
    }) })), e === "rocker" && (p.ctl = new Cc(i, { ...u, on: $l(t), onChange: (E) => f(() => ep(s, t, E), 0) })), e === "toggle" && (p.ctl = new yu(i, { ...u, on: $l(t), labels: lm(s), onChange: (E) => f(() => ep(s, t, E), 0) })), e === "lightdial") {
      const E = rp(i, u, t, (B, F) => f(() => hm(t, B, F).catch(() => {
      }), B === "bright" ? 260 : 300, B));
      p.ctls = E.ctls, p.sync = E.sync;
    }
    if (e === "fader" && (p.ctl = new Ag(i, { ...u, value: wr(t, e)[0], onChange: (E) => f(() => (Math.round(E * 100) ? Ue("light", "turn_on", t, { brightness_pct: Math.round(E * 100) }) : Ue("light", "turn_off", t)).catch(() => {
    })) })), e === "dial") {
      const [E, B] = wr(t, e), F = Number(d.min_temp), P = Number(d.max_temp);
      p.ctl = new vu(i, { ...u, value: E, now: B ?? E, min: Number.isFinite(F) ? F : 7, max: Number.isFinite(P) ? P : 35, onChange: (j) => f(() => Ue("climate", "set_temperature", t, { temperature: j }).catch(() => {
      }), 450) });
    }
    e === "rotary" && (p.ctl = new Lg(i, { ...u, positions: sm, index: wr(t, e)[0], onChange: (E) => f(() => (E ? Ue("fan", "set_percentage", t, { percentage: rm[E] }) : Ue("fan", "turn_off", t)).catch(() => {
    })) })), e === "guarded" && (p.ctl = new Tg(i, { ...u, on: wr(t, e)[0], onChange: (E) => f(() => Ue("valve", E ? "open_valve" : "close_valve", t).catch(() => {
    }), 0) })), p.ctls || (p.ctls = [p.ctl], p.sync = () => p.ctl.show(...wr(t, e))), p.fit = () => p.ctls.forEach((E) => {
      const B = E.svg.parentElement.getBoundingClientRect();
      E.setBox(B.width, B.height);
    });
    const x = new ResizeObserver(p.fit);
    p.ctls.forEach((E) => x.observe(E.svg.parentElement)), p.ro = x;
    const C = "phys|" + t;
    i.addEventListener("pointerdown", () => {
      ee.add(C), ma(C);
    });
    const S = () => {
      ee.has(C) && (ee.delete(C), Da && Re());
    };
    return i.addEventListener("pointerup", S), i.addEventListener("pointercancel", S), p;
  }
  function op(t) {
    t.querySelectorAll("[data-phys]").forEach((e) => {
      const a = e.dataset.phys, i = e.dataset.pv || "phys", s = vn(a, i), d = a + "|" + i;
      if (!s) {
        e.remove();
        return;
      }
      let p = wn.get(d);
      (!p || p.kind !== s) && (p = pm(a, s, i), wn.set(d, p)), p.el.dataset.pv = i, e.replaceWith(p.el), p.fit(), np(p);
    });
  }
  function np(t) {
    !k[t.id] || performance.now() < t.quiet || t.sync();
  }
  const ip = () => {
    wn.forEach((t, e) => {
      var a;
      t.el.isConnected ? np(t) : ((a = t.ro) == null || a.disconnect(), wn.delete(e));
    });
  }, um = {
    bright: () => ({ min: 0, max: 100, step: 1, tick: 2, major: 25, now: 0, labelOf: (t) => t % 50 === 0 ? t + "%" : null, title: "Brightness" }),
    colour: () => ({ min: 0, max: 360, step: 5, tick: 10, major: 3, tint: (t) => "hsl(" + t + ",100%,55%)", labelOf: () => null, title: "Colour" }),
    warm: (t) => {
      const [e, a] = sn(t);
      return { min: e, max: a, step: 50, tick: 100, major: 5, tint: bm, labelOf: () => null, title: "Tone", reverse: !0 };
    }
    // white on the left to orange on the right // no numbers on it (Matt, 25 Nov): the colours say it
  };
  function rp(t, e, a, i) {
    const s = a ? En(a) : ["hs", "color_temp"], d = s.some((F) => To.includes(F)), p = s.includes("color_temp"), f = (F) => {
      if (!a) return { bright: 64, colour: 30, warm: 3e3 }[F];
      const [P, , j, D] = gm(a);
      return F === "bright" ? Math.round(P * 100) : F === "colour" ? j ?? 30 : D ?? Math.round(sn(a).reduce((J, H) => J + H) / 2);
    };
    let u = d ? "colour" : p ? "warm" : null;
    const x = (F) => ({ ...um[F](a), value: f(F) }), C = document.createElement("div");
    C.className = "tfPhysLightDial", t.appendChild(C);
    const S = document.createElement("div");
    S.className = "tfPhysCell dial", C.appendChild(S);
    const E = new Dg(S, {
      ...e,
      bright: x("bright"),
      second: u ? x(u) : null,
      onChange: (F, P) => i(F === "bright" ? "bright" : u, P)
    }), B = [E];
    if (d && p) {
      const F = document.createElement("div");
      F.className = "tfPhysCell mini", C.appendChild(F);
      const P = new Cc(F, {
        ...e,
        label: "Outer ring sets colour or tone",
        on: !0,
        labels: ["Colour", "Tone"],
        textSize: 9,
        bare: !0,
        onChange: (j) => {
          u = j ? "colour" : "warm", E.setSecond(x(u));
        }
      });
      B.push(P);
    }
    return { ctls: B, sync: () => {
      a && (E.show("bright", f("bright")), u && E.show("second", f(u)));
    } };
  }
  const hm = (t, e, a) => {
    var i;
    return e === "bright" ? a ? Ue("light", "turn_on", t, { brightness_pct: a }) : Ue("light", "turn_off", t) : e === "colour" ? Ue("light", "turn_on", t, { hs_color: [a % 360, ((i = k[t].attributes.hs_color) == null ? void 0 : i[1]) || 100] }) : Ue("light", "turn_on", t, { color_temp_kelvin: a });
  }, fm = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="M12 2a10 10 0 1 1 0 20a10 10 0 0 1 0-20Zm0 3a7 7 0 1 0 0 14a7 7 0 0 0 0-14Zm-1 2h2v5h-2Z"/></svg>', mm = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 15h12a3 3 0 0 1 0 6H6a3 3 0 0 1 0-6Zm5-11h2v10h-2Zm1-2a2.5 2.5 0 1 1 0 5a2.5 2.5 0 0 1 0-5Z"/></svg>', gm = (t) => {
    const e = k[t], a = e.attributes, i = e.state === "on", s = a.hs_color ? Math.round(a.hs_color[0] / 5) * 5 : null, d = a.color_temp_kelvin ? Math.round(a.color_temp_kelvin / 50) * 50 : null;
    return [Ya(e) / 100, i, s, d];
  }, bm = (t) => {
    const e = t / 100, a = (p) => Math.max(0, Math.min(255, Math.round(p))), i = e <= 66 ? 255 : 329.698727446 * Math.pow(e - 60, -0.1332047592), s = e <= 66 ? 99.4708025861 * Math.log(e) - 161.1195681661 : 288.1221695283 * Math.pow(e - 60, -0.0755148492), d = e >= 66 ? 255 : e <= 19 ? 0 : 138.5177312231 * Math.log(e - 10) - 305.0447927307;
    return "rgb(" + a(i) + "," + a(s) + "," + a(d) + ")";
  };
  function wm(t) {
    const e = vm(t);
    if (e && vn(t) && t.startsWith("light.") && vn(t) === "lightdial") {
      const a = e.pages[0].tabs || [], i = (s) => a.find((d) => d.mode === s);
      e.pages[0].space += cs(t, "phys") + cs(t, "physon"), e.pages[0].tabs = [{ name: "Dial", svg: fm, mode: "phys" }, { name: "On and off", svg: mm, mode: "physon" }, i("dac"), i("") || { name: "Sliders", svg: ra, mode: "" }, i("colour")].filter(Boolean);
    } else e && vn(t) && (e.pages[0].space += cs(t), e.pages[0].tabs = ap(e.pages[0].tabs));
    return e;
  }
  function vm(t) {
    var d, p, f;
    const e = t.split(".")[0], a = k[t], i = a.attributes;
    if (!im.includes(e)) return null;
    const s = Oi.includes(e) || Ar.includes(e) ? w(t) : jl(t);
    if (e === "light") {
      const u = a.state === "on", x = En(t), [C, S] = sn(t), E = m("bright", t, u ? Ya(a) : 0), B = m("ctf", t, u && i.color_mode === "color_temp" ? i.color_temp_kelvin : null), F = m("huev", t, u && To.includes(i.color_mode) && i.hs_color ? i.hs_color[0] : null), P = x.includes("color_temp"), j = x.some((Yt) => To.includes(Yt)), D = wi(t), J = (Yt, ne, ge, Se) => '<div class="tfBar tfVBar ' + Yt + '" data-axis="y" role="slider" tabindex="0" aria-orientation="vertical" aria-label="' + W(xt(t) + " " + ne.toLowerCase()) + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + Math.round(ge) + '" data-drag="' + Yt + "|" + W(t) + '">' + Se + "</div>", H = (Yt, ne, ge = "") => '<div class="tfVCol' + ge + '">' + ne + "</div>", U = H("Brightness", J("bright", "Brightness", E, '<i style="height:' + E + '%"></i><span class="tfBarIcon"' + ve("", "mdi:white-balance-sunny", "Brightness") + "></span>")), ot = B == null ? null : (S - B) / (S - C), Lt = P ? H("Warmth", J("ctf", "Warmth", ot == null ? 0 : ot * 100, ot == null ? "" : '<b style="top:' + Math.round((1 - ot) * 1e3) / 10 + '%"></b>'), " tfVWarm") : "", Ht = j ? H("Colour", J("huev", "Colour", F == null ? 0 : (1 - F / 360) * 100, F == null ? "" : '<b style="top:' + Math.round(F / 360 * 1e3) / 10 + '%"></b>'), " tfVColour") : "", Bt = '<div class="tfVCols">' + U + (Lt || Ht ? '<div class="tfVSwap">' + Lt + Ht + "</div>" : "") + "</div>", ht = D ? '<div class="tfLightPad"><div class="tfDacPad" data-dac="more:' + W(t) + '"></div></div>' : "", St = [j && { name: "Colour", svg: om, mode: "colour" }, D && { name: "Dual Axis Controller", svg: nm, mode: "dac" }, { name: "Sliders", svg: ra, mode: "" }].filter(Boolean);
      return { infoButton: !0, pages: [{ name: "Control", svg: ra, space: '<div class="tfMoreSpace tfLightSpace">' + Bt + ht + "</div>", rows: [], tabs: St.length > 1 ? St : [] }] };
    }
    if (e === "climate") {
      const u = i.target_temp_step || 0.5, x = Number(i.temperature), C = Number(i.target_temp_low), S = Number(i.target_temp_high), E = (j) => Rt("climate", "set_temperature", t, j), B = (j, D, J, H, U) => (D == null ? void 0 : D.length) && yo(j, qa(j, D.map((ot) => ({ label: Gt(ot), act: Rt("climate", H, t, { [U]: ot }), pressed: (J === "state" ? a.state : i[J]) === ot })))), F = Number.isFinite(C) && Number.isFinite(S) && yo("Range", '<div class="tfMoreRange">' + ga("Low", qe(C) + " °C", E({ target_temp_low: C - u, target_temp_high: S }), E({ target_temp_low: C + u, target_temp_high: S })) + ga("High", qe(S) + " °C", E({ target_temp_low: C, target_temp_high: S - u }), E({ target_temp_low: C, target_temp_high: S + u })) + "</div>"), P = Number(i.humidity);
      return { pages: [{
        name: "Control",
        svg: ra,
        space: Gl(qe(i.current_temperature), "°C", [["Target", Number.isFinite(x) ? qe(x) + " °C" : null], ["Humidity", i.current_humidity != null ? i.current_humidity + "%" : null], ["Action", i.hvac_action && Gt(i.hvac_action)]]),
        rows: [
          Number.isFinite(x) && ga("Target temperature", qe(x) + " °C", E({ temperature: x - u }), E({ temperature: x + u })),
          F,
          B("Mode", i.hvac_modes, "state", "set_hvac_mode", "hvac_mode"),
          B("Fan", i.fan_modes, "fan_mode", "set_fan_mode", "fan_mode"),
          B("Swing", i.swing_modes, "swing_mode", "set_swing_mode", "swing_mode"),
          B("Preset", i.preset_modes, "preset_mode", "set_preset_mode", "preset_mode"),
          Number.isFinite(P) && i.min_humidity != null && yo("Humidity", ga("Target humidity", P + "%", Rt("climate", "set_humidity", t, { humidity: P - 1 }), Rt("climate", "set_humidity", t, { humidity: P + 1 })))
        ]
      }] };
    }
    if (e === "fan") {
      const u = a.state === "on", x = m("fan", t, u && Number(i.percentage) || 0), C = i.percentage != null;
      return { pages: [{ name: "Control", svg: ra, space: Ti(t, s), rows: C ? [
        zl("fan", t, x, xt(t) + " speed", x + "%", "mdi:fan"),
        i.oscillating != null && yo("Oscillate", qa("Oscillate", [{ label: "Off", act: Rt("fan", "oscillate", t, { oscillating: !1 }), pressed: !i.oscillating }, { label: "On", act: Rt("fan", "oscillate", t, { oscillating: !0 }), pressed: !!i.oscillating }])),
        i.direction && yo("Direction", qa("Direction", [["forward", "Forward"], ["reverse", "Reverse"]].map(([S, E]) => ({ label: E, act: Rt("fan", "set_direction", t, { direction: S }), pressed: i.direction === S })))),
        ((d = i.preset_modes) == null ? void 0 : d.length) && yo("Preset", qa("Preset", i.preset_modes.map((S) => ({ label: Gt(S), act: Rt("fan", "set_preset_mode", t, { preset_mode: S }), pressed: i.preset_mode === S }))))
      ] : [tp(t, "fan", u)] }] };
    }
    if (e === "humidifier") {
      const u = Number(i.humidity);
      return { pages: [{ name: "Control", svg: ra, space: Gl(String(i.current_humidity), "%", [["Target", Number.isFinite(u) ? u + "%" : null], ["Action", i.action && Gt(i.action)]]), rows: [
        Number.isFinite(u) && ga("Target humidity", u + "%", Rt("humidifier", "set_humidity", t, { humidity: u - 1 }), Rt("humidifier", "set_humidity", t, { humidity: u + 1 })),
        ((p = i.available_modes) == null ? void 0 : p.length) && yo("Mode", qa("Mode", i.available_modes.map((x) => ({ label: Gt(x), act: Rt("humidifier", "set_mode", t, { mode: x }), pressed: i.mode === x }))))
      ] }] };
    }
    if (e === "water_heater") {
      const u = Number(i.temperature), x = i.target_temp_step || 1;
      return { pages: [{ name: "Control", svg: ra, space: Gl(qe(i.current_temperature).replace(/\.0$/, ""), "°C", [["Target", Number.isFinite(u) ? String(u).replace(/\.0$/, "") + " °C" : null], ["Mode", Gt(i.operation_mode || a.state)]]), rows: [
        Number.isFinite(u) && ga("Target temperature", u + " °C", Rt("water_heater", "set_temperature", t, { temperature: u - x }), Rt("water_heater", "set_temperature", t, { temperature: u + x })),
        ((f = i.operation_list) == null ? void 0 : f.length) && yo("Mode", qa("Mode", i.operation_list.map((C) => ({ label: Gt(C), act: Rt("water_heater", "set_operation_mode", t, { operation_mode: C }), pressed: (i.operation_mode || a.state) === C })))),
        i.away_mode != null && yo("Away", qa("Away", [{ label: "Off", act: Rt("water_heater", "set_away_mode", t, { away_mode: !1 }), pressed: i.away_mode !== "on" }, { label: "On", act: Rt("water_heater", "set_away_mode", t, { away_mode: !0 }), pressed: i.away_mode === "on" }]))
      ] }] };
    }
    if (e === "alarm_control_panel") {
      const u = [...zu, ["armed_vacation", "Vacation", "alarm_arm_vacation", 32]].filter(([, , , S]) => !S || we(t, S)), x = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "clear", "0", "back"], C = '<div class="tfMoreSpace tfMoreKeypad">' + Jd() + '<div class="tfKeypad">' + x.map((S) => '<button type="button" data-key="' + S + '"' + (S === "back" ? ' aria-label="Delete"' : "") + ">" + (S === "clear" ? "Clear" : S === "back" ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22,3H7C6.31,3 5.77,3.35 5.41,3.88L0,12L5.41,20.11C5.77,20.64 6.31,21 7,21H22A2,2 0 0,0 24,19V5A2,2 0 0,0 22,3M22,19H7.07L2.4,12L7.06,5H22V19M10.41,17L14,13.41L17.59,17L19,15.59L15.41,12L19,8.41L17.59,7L14,10.59L10.41,7L9,8.41L12.59,12L9,15.59L10.41,17Z"/></svg>' : S) + "</button>").join("") + "</div></div>";
      return { pages: [{ name: "Control", svg: ra, space: C, rows: [Qd(xt(t), u.map(([S, E, B]) => ls("alarm_control_panel", B, t, E, a.state === S)))] }] };
    }
    if (e === "cover") {
      if (i.current_position == null) return { pages: [{ name: "Control", svg: ra, space: Ti(t, s), rows: [qa(xt(t), [{ label: "Open", act: Rt("cover", "open_cover", t), pressed: a.state !== "closed" }, { label: "Close", act: Rt("cover", "close_cover", t), pressed: a.state === "closed" }])] }] };
      const u = a.state === "opening" || a.state === "closing", x = Bn(t), C = Zi(t);
      return { pages: [{ name: "Control", svg: ra, space: '<div class="tfMoreSpace tfMoreArt"><div data-cover-art="' + W(t) + '"></div></div>', rows: [
        we(t, Tc) && or(t, x),
        C != null && yo("Tilt", zl("tiltp", t, m("tiltp", t, C), xt(t) + " tilt", Math.round(m("tiltp", t, C)) + "%")),
        qa(xt(t), [we(t, Pu) && { label: "Open", act: Rt("cover", "open_cover", t), disabled: x >= 100 && !u }, we(t, Hu) && { label: "Stop", act: Rt("cover", "stop_cover", t) }, we(t, Ru) && { label: "Close", act: Rt("cover", "close_cover", t), disabled: x <= 0 && !u }])
      ] }] };
    }
    if (e === "lock")
      return { pages: [{ name: "Control", svg: ra, space: Ti(t, s), rows: [
        Jd(),
        Qd(xt(t), [ls("lock", "lock", t, "Lock", a.state === "locked"), ls("lock", "unlock", t, "Unlock", a.state === "unlocked"), we(t, ju) && ls("lock", "open", t, "Open", a.state === "open")].filter(Boolean))
      ] }] };
    if (e === "valve") {
      const u = a.state === "open";
      if (i.current_position == null) return { pages: [{ name: "Control", svg: ra, space: Ti(t, s), rows: [qa(xt(t), [{ label: "Open", act: Rt("valve", "open_valve", t), pressed: u }, { label: "Close", act: Rt("valve", "close_valve", t), pressed: !u }])] }] };
      const x = m("valve", t, Number(i.current_position) || 0);
      return { pages: [{ name: "Control", svg: ra, space: Ti(t, s), rows: [
        zl("valve", t, x, xt(t) + " position", Math.round(x) + "%", "mdi:valve"),
        qa(xt(t), [{ label: "Open", act: Rt("valve", "open_valve", t) }, we(t, 8) && { label: "Stop", act: Rt("valve", "stop_valve", t) }, { label: "Close", act: Rt("valve", "close_valve", t) }])
      ] }] };
    }
    return { pages: [{ name: "Control", svg: ra, space: Ti(t, s), rows: [tp(t, e, a.state === "on")] }] };
  }
  function ym(t) {
    var C;
    const e = k[t], a = $t(t), i = t.split(".")[0], s = (((C = Li[i]) == null ? void 0 : C.call(Li, a)) || []).filter(([, S]) => S != null && S !== ""), d = (S) => {
      const E = s.findIndex(([B]) => B === S);
      return E < 0 ? null : s.splice(E, 1)[0][1];
    }, p = (S) => {
      const E = String(S).match(/^(-?[\d.,]+)\s*(.*)$/);
      return E ? [E[1], E[2]] : [String(S), ""];
    }, f = () => [Gt(String(e.state).replace(/_/g, " ")), ""];
    let u;
    i === "light" ? (d("Brightness"), u = e.state === "on" && Po(t) ? [String(Ya(e)), "%"] : f()) : i === "climate" ? u = p(d("Current temperature") || qe(a.current_temperature) + " °C") : i === "cover" ? (d("Position"), u = a.current_position != null ? [String(Ka(t)), "%"] : f()) : i === "humidifier" ? u = p(d("Current humidity") || e.state) : i === "vacuum" ? u = p(d("Battery") || e.state) : i === "plant" ? u = p(d("Moisture") || e.state) : ["media_player", "lock", "alarm_control_panel", "valve"].includes(i) ? u = f() : u = p(e.state + (a.unit_of_measurement ? " " + a.unit_of_measurement : ""));
    const x = s.length ? s.slice(0, 4) : [["State", Ie(t)]];
    return { big: u, lines: x };
  }
  function xm(t) {
    var x, C, S, E, B, F, P;
    const e = k[t], a = r(), i = (x = a == null ? void 0 : a.entities) == null ? void 0 : x[t], s = i != null && i.device_id ? (C = a == null ? void 0 : a.devices) == null ? void 0 : C[i.device_id] : null, d = '<div class="tfMoreGraph"><div class="tfMoreGroupName">Last 24 hours</div><svg class="tfGraph tfDay" data-day="' + W(t) + '" role="img" aria-label="' + W(xt(t)) + ', last 24 hours"></svg></div>', p = (S = zt.areaOf) == null ? void 0 : S.call(zt, t), f = p && (((E = zt.rooms.find((j) => j.id === p)) == null ? void 0 : E.name) || ((F = (B = a == null ? void 0 : a.areas) == null ? void 0 : B[p]) == null ? void 0 : F.name)) || "", u = [
      ...((P = Li[t.split(".")[0]]) == null ? void 0 : P.call(Li, $t(t))) || [],
      ["Changed", e.last_changed && Ys(Date.parse(e.last_changed))],
      ["Area", f],
      ["Device", s && (s.name_by_user || s.name)],
      ["Integration", (i == null ? void 0 : i.platform) && Gt(i.platform.replace(/_/g, " "))],
      ["Entity", t]
    ].filter(([, j]) => j != null && j !== "");
    return d + '<div class="tfMoreRows">' + u.map(([j, D]) => '<div class="tfMoreRow"><span>' + W(j) + "</span><span>" + W(D) + "</span></div>").join("") + "</div>" + Yf(t) + (s ? '<button class="tfDetailsBtn tfMoreLink" type="button" data-path="/config/devices/device/' + W(i.device_id) + '"><span>Device page</span>' + Pc + "</button>" : "");
  }
  const km = () => "";
  let Ul = "";
  function Yl(t) {
    var e;
    O && (O.details = t, Di(), (e = At.querySelector(t ? "[data-details-close]" : "[data-details]")) == null || e.focus({ preventScroll: !0 }));
  }
  const ds = (t) => {
    const e = k[t], a = Ka(t), i = Bn(t);
    return { kind: Sc(e), name: xt(t), text: Ie(t), pos: a, target: Math.abs(i - a) > 0.5 ? i : null, moving: e.state === "opening" || e.state === "closing", tilt: Zi(t) ?? 100, canSet: we(t, Tc) };
  };
  function Zl(t) {
    t.querySelectorAll("[data-cover-art]").forEach((e) => {
      const a = e.dataset.coverArt, i = e.dataset.artKey || "more:" + a;
      let s = re.get(i);
      s || (s = bg({ onMove: (d) => vr(a, d), onSet: (d) => {
        vr(a, d), yr("pos", a);
      } }), s.coverId = a, re.set(i, s)), e.replaceWith(s.el), s.update(ds(a));
    });
  }
  const sp = (t) => [...re.values()].filter((e) => e.coverId === t), Kl = () => re.forEach((t) => {
    k[t.coverId] && t.update(ds(t.coverId));
  }), lp = () => {
    re.forEach((t, e) => {
      t.el.isConnected || (t.destroy(), re.delete(e));
    }), Kl();
  };
  function Di() {
    var d, p;
    if (!O || !(Xf(O.id) || k[O.id])) {
      At.hidden = !0;
      return;
    }
    if (nn().some((f) => f.endsWith("|" + O.id))) {
      Da = !0, Kl();
      return;
    }
    const t = Jf(O.id), e = At.querySelector(".tfMore");
    if (!t) {
      hs();
      return;
    }
    const a = Zd(At), i = km(O.id), s = O.frame ? O.frame.wide : O.id.startsWith("summary:") || O.id.startsWith("group:");
    if (At.hidden || !e || t.length !== vo.length || e.classList.contains("wide") !== s) {
      const f = Ql ? O.scroll || 0 : !At.hidden && e ? e.scrollTop : 0;
      if (At.innerHTML = '<div class="tfMorePair' + (At.hidden ? "" : " still") + '" role="dialog" aria-modal="true" aria-labelledby="tfMoreTitle"><section class="tfMore' + (s ? " wide" : "") + '"' + (O.frame ? ' style="height:' + O.frame.h + 'px"' : "") + ' tabindex="-1">' + t.join("") + "</section></div>", Ul = i, At.classList.toggle("wide", s), At.hidden = !1, Vl(), Zl(At), op(At), Nn(At), fo(At), At.querySelectorAll("[data-day]").forEach((u) => fp(u.dataset.day, u, O.at)), pp(At), f && (At.querySelector(".tfMore").scrollTop = f), cp(), Fl(At, a), !At.contains(o.activeElement)) {
        const u = At.querySelector("[data-more-close]");
        (d = u != null && u.offsetParent ? u : At.querySelector(".tfMore")) == null || d.focus({ preventScroll: !0 });
      }
    } else {
      if (t.forEach((f, u) => {
        var E, B;
        if (f === vo[u] || f.includes("data-cover-art") || e.children[u].contains((B = (E = o.activeElement) == null ? void 0 : E.matches) != null && B.call(E, "input,select") ? o.activeElement : null)) return;
        if (nn().some((F) => e.children[u].querySelector('[data-drag="' + CSS.escape(F) + '"]'))) {
          Da = !0;
          return;
        }
        const x = document.createElement("div");
        x.innerHTML = f;
        const C = [...e.children[u].querySelectorAll(".tfMoreCtl,.tfMorePage")].map((F) => F.scrollTop), S = ql(e.children[u], x.firstElementChild);
        S.querySelectorAll(".tfMoreCtl,.tfMorePage").forEach((F, P) => {
          C[P] && (F.scrollTop = C[P]);
        }), fo(S), pp(S), op(S), Nn(S);
      }), i !== Ul) {
        const f = At.querySelector(".tfMoreSideBody");
        f && (f.innerHTML = i), Ul = i;
      }
      e.querySelectorAll("[data-day]").forEach((f) => {
        f.innerHTML || fp(f.dataset.day, f, O.at);
      }), cp(), At.contains(o.activeElement) || Fl(At, a);
    }
    (p = At.querySelector(".tfMorePair")) == null || p.classList.toggle("details", !!(O.details && i)), vo = t, Kl();
  }
  function cp() {
    const t = At.querySelector("[data-more-pages]");
    !t || !O || (t.scrollTo({ left: (O.page || 0) * t.clientWidth, behavior: "instant" }), Jl(), Xl(t));
  }
  function Xl(t) {
    const e = t.children[(O == null ? void 0 : O.page) || 0];
    e && (t.style.height = e.scrollHeight + "px");
  }
  function Jl() {
    var e;
    const t = (O == null ? void 0 : O.page) || 0;
    At.querySelectorAll("[data-more-page]").forEach((a) => {
      const i = Number(a.dataset.morePage) === t && (a.dataset.moreMode == null || a.dataset.moreMode === (O.mode || ""));
      if (a.hasAttribute("data-more-toggle")) {
        a.setAttribute("aria-pressed", String(i));
        return;
      }
      a.setAttribute("aria-selected", String(i)), a.tabIndex = i ? 0 : -1;
    }), (e = At.querySelector("[data-more-pages]")) == null || e.classList.toggle("tfMoreHold", !!O.mode && t === 0);
  }
  function Mm(t, e) {
    var i, s;
    const a = At.querySelector("[data-more-pages]");
    !a || !O || (O.page = Math.max(0, Math.min((O.pages || 2) - 1, t)), a.scrollTo({ left: O.page * a.clientWidth, behavior: (i = window.matchMedia) != null && i.call(window, "(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" }), Jl(), Xl(a), e && ((s = At.querySelector('.tfMoreDots [aria-selected="true"]')) == null || s.focus({ preventScroll: !0 })));
  }
  function ps(t, e, a) {
    O && (e != null && e !== (O.mode || "") && (O.mode = e, At.querySelectorAll(".tfMorePage").forEach((i) => {
      i.dataset.mode = e;
    })), Mm(t, a));
  }
  let Ei = null;
  At.addEventListener("touchstart", (t) => {
    var a, i, s, d;
    const e = t.touches[0];
    Ei = (i = (a = t.target).closest) != null && i.call(a, "[data-more-pages]") && !((d = (s = t.target).closest) != null && d.call(s, "[data-drag],[data-blocks],.tfDacPad,[data-cover-art],.tfPhys")) && t.touches.length === 1 ? { x: e.clientX, y: e.clientY } : null;
  }, { passive: !0 }), At.addEventListener("touchend", (t) => {
    if (!Ei || !O || (O.page || 0) !== 0 || !At.querySelector("[data-more-mode]")) {
      Ei = null;
      return;
    }
    const e = t.changedTouches[0], a = e.clientX - Ei.x, i = e.clientY - Ei.y;
    if (Ei = null, Math.abs(a) < 40 || Math.abs(a) < Math.abs(i) * 1.5) return;
    const s = [...At.querySelectorAll(".tfMoreDots [data-more-mode]")].map((p) => p.dataset.moreMode), d = s.indexOf(O.mode || "");
    a > 0 && d > 0 ? ps(0, s[d - 1]) : a < 0 && O.mode && d < s.length - 1 && ps(0, s[d + 1]);
  }, { passive: !0 });
  let dp = 0;
  At.addEventListener("scroll", (t) => {
    var a;
    const e = t.target;
    !((a = e.matches) != null && a.call(e, "[data-more-pages]")) || !O || (clearTimeout(dp), dp = setTimeout(() => {
      if (!O) return;
      const i = Math.round(e.scrollLeft / Math.max(1, e.clientWidth));
      i !== (O.page || 0) && (O.page = i, Jl(), Xl(e));
    }, 80));
  }, !0), At.addEventListener("input", (t) => {
    var e, a;
    (a = (e = t.target).matches) != null && a.call(e, "[data-code]") && O && (O.code = t.target.value);
  }), At.addEventListener("click", (t) => {
    const e = t.target.closest("[data-key]"), a = t.target.closest("[data-coded]");
    if (!O || !(e || a)) return;
    const i = At.querySelector("[data-code]");
    if (e) {
      const u = e.dataset.key, x = O.code || "";
      O.code = u === "clear" ? "" : u === "back" ? x.slice(0, -1) : (x + u).slice(0, 12), i && (i.value = O.code);
      return;
    }
    const [s, d, p] = a.dataset.coded.split("|"), f = O.code;
    O.code = "", i && (i.value = ""), Ue(s, d, p, f ? { code: f } : null).catch(() => {
    });
  }), setInterval(() => {
    O && Di();
  }, 15 * 1e3);
  function us(t, e) {
    var s, d;
    const a = !!(O && e && At.contains(e)), i = a && At.querySelector(".tfMore");
    if (a && (O.scroll = i.scrollTop), a && !O.under) {
      const p = At.querySelector(".tfMorePair"), f = { more: O, parts: vo, opener: e };
      p.classList.add("still"), p.style.transform = "", p.inert = !0, oo.innerHTML = "", oo.appendChild(p), oo.classList.toggle("wide", At.classList.contains("wide")), oo.hidden = !1, At.hidden = !0, At.innerHTML = "", O = { id: t, opener: e, back: null, frame: null, under: f, at: Number((s = e == null ? void 0 : e.dataset) == null ? void 0 : s.at) || null, mode: vn(t) ? "phys" : "" }, tc();
      return;
    }
    O = { id: t, opener: a ? O.opener : e, back: a ? O : null, frame: a ? O.frame || { wide: i.classList.contains("wide"), h: i.offsetHeight } : null, under: a ? O.under : null, at: Number((d = e == null ? void 0 : e.dataset) == null ? void 0 : d.at) || null, mode: vn(t) ? "phys" : "" }, tc();
  }
  let Ql = !1;
  function tc() {
    vo = [], Ql = !At.hidden, re.forEach((t, e) => {
      e !== O.id && At.contains(t.el) && (t.destroy(), re.delete(e));
    }), Di(), Ql = !1;
  }
  function hs() {
    if (!O) return;
    const t = O;
    a1(At, () => {
      O === t && ec();
    });
  }
  function ec() {
    var i, s, d, p, f, u, x, C;
    const t = O == null ? void 0 : O.opener, e = O == null ? void 0 : O.under;
    O = null, re.forEach((S, E) => {
      At.contains(S.el) && (S.destroy(), re.delete(E));
    }), na.forEach((S, E) => {
      /^more2?:/.test(E) && na.delete(E);
    }), At.hidden = !0, At.innerHTML = "";
    const a = { preventScroll: !0 };
    if (e) {
      const S = oo.firstElementChild;
      O = e.more, vo = e.parts, S && (S.inert = !1, At.appendChild(S)), At.classList.toggle("wide", oo.classList.contains("wide")), oo.hidden = !0, oo.innerHTML = "", At.hidden = !1;
      const E = At.querySelector(".tfMore");
      E && (E.scrollTop = O.scroll || 0), Di(), (s = (i = e.opener) != null && i.isConnected ? e.opener : At.querySelector("[data-more-close]")) == null || s.focus(a);
      return;
    }
    t != null && t.isConnected ? t.focus(a) : (d = t == null ? void 0 : t.dataset) != null && d.more ? (p = M.querySelector('[data-more="' + CSS.escape(t.dataset.more) + '"]')) == null || p.focus(a) : (f = t == null ? void 0 : t.dataset) != null && f.summary ? (u = M.querySelector('[data-summary="' + CSS.escape(t.dataset.summary) + '"]')) == null || u.focus(a) : (x = t == null ? void 0 : t.hasAttribute) != null && x.call(t, "data-favs-edit") && ((C = M.querySelector("[data-favs-edit]")) == null || C.focus(a));
  }
  const Sm = { moisture: "moisture", light: "light", brightness: "light", temperature: "temperature", fertility: "fertility", conductivity: "fertility" };
  function _m(t) {
    const e = String($t(t).problem || ""), a = "sensor." + t.split(".")[1] + "_";
    return e === "none" ? [] : e.split(",").map((i) => i.trim().split(" ")).map(([i, s]) => {
      const d = Sm[i], p = a + d;
      if (!d || !k[p] || !ei[d]) return "";
      const f = $t(p).unit_of_measurement || "", [u, x] = ei[d], C = s === "low";
      return '<div class="tfMoreGroup tfPlantProblem"><div class="tfMoreGroupName">' + W(xt(p)) + '</div><svg class="tfGraph tfPlantGraph" data-plant-graph="' + W(p) + '" data-guide="' + (C ? u : x) + '" data-guide-word="' + W("Wants " + (C ? "" : "up to ") + (C ? u : x).toLocaleString() + (f === "%" ? "%" : f ? " " + f : "") + (C ? " or more" : "")) + '" role="img" aria-label="' + W(xt(p)) + ', last 24 hours"></svg></div>';
    }).filter(Boolean);
  }
  const pp = (t) => t.querySelectorAll("[data-plant-graph]").forEach((e) => gp(e.dataset.plantGraph, e, { guide: Number(e.dataset.guide), guideWord: e.dataset.guideWord }).then(() => ed(e)));
  function ac(t, e, a, i = {}) {
    const s = e.map((j) => j[1]).concat(i.guide != null ? [i.guide] : []), d = i.zero ? 0 : Math.min(...s), p = Math.max(...s), f = Math.max(120, t.clientWidth || 260), u = Math.max(60, t.clientHeight || 130), x = 8, C = u - 20, S = Date.now() - 24 * 3600 * 1e3, E = 24 * 3600 * 1e3, B = (j) => Math.max(0, Math.min(f, (j - S) / E * f)), F = (j) => p === d ? (x + C) / 2 : C - (j - d) / (p - d) * (C - x);
    let P = "M" + B(e[0][0]).toFixed(1) + " " + F(e[0][1]).toFixed(1);
    if (e.length > 2) P = ph(e.map((j) => [B(j[0]), F(j[1])]));
    else for (let j = 1; j < e.length; j++) P += i.smooth ? "L" + B(e[j][0]).toFixed(1) + " " + F(e[j][1]).toFixed(1) : "H" + B(e[j][0]).toFixed(1) + "V" + F(e[j][1]).toFixed(1);
    t.setAttribute("viewBox", "0 0 " + f + " " + u), t.setAttribute("aria-label", a), t.innerHTML = uh(f, x, C) + '<path d="' + P + "V" + C + "H" + B(e[0][0]).toFixed(1) + 'Z" fill="' + (i.colour || "var(--primary)") + '" fill-opacity=".14"/><path d="' + P + '" fill="none" stroke="' + (i.colour || "var(--primary)") + '" stroke-width="' + Oe.graphs.weight + '" stroke-linejoin="round" stroke-linecap="round"/><text x="0" y="' + (u - 4) + '">24 h ago</text><text x="' + f + '" y="' + (u - 4) + '" text-anchor="end">Now</text>' + (i.guide != null ? '<line class="tfGuide" x1="0" x2="' + f + '" y1="' + F(i.guide).toFixed(1) + '" y2="' + F(i.guide).toFixed(1) + '"/><text class="tfGuideWord" x="' + f + '" y="' + (F(i.guide) < 20 ? F(i.guide) + 14 : F(i.guide) - 5).toFixed(1) + '" text-anchor="end">' + W(i.guideWord || "") + "</text>" : "");
  }
  const up = { lock: ["unlocked", "open", "opening"], cover: ["open", "opening", "closing"], valve: ["open", "opening", "closing"], vacuum: ["cleaning", "returning"] }, Cm = (t, e) => {
    const a = t.split(".")[0];
    return up[a] ? up[a].includes(e) : a === "alarm_control_panel" || a === "climate" || a === "media_player" ? !["off", "standby", "disarmed", "unavailable", "unknown"].includes(e) : e === "on";
  }, Am = (t) => {
    const e = t.split(".")[0], a = $t(t).device_class;
    return e === "binary_sensor" ? { moisture: "Wet", smoke: "Smoke", gas: "Gas", carbon_monoxide: "Carbon monoxide", safety: "Unsafe" }[a] || (Ds.includes(a) ? "Open" : "On") : { lock: "Unlocked", cover: "Open", valve: "Open", vacuum: "Cleaning", alarm_control_panel: "Armed" }[e] || "On";
  }, hp = /* @__PURE__ */ new Map();
  let Lm = 0;
  async function Tm(t) {
    var s;
    let e = hp.get(t);
    if (!e || Date.now() - e.at > 60 * 1e3) {
      let d = [];
      if (ro(t) && Number.isFinite(Number((s = k[t]) == null ? void 0 : s.state))) d = mp(t).map(([p, f]) => [p, String(f)]);
      else try {
        const p = await Y({ type: "history/history_during_period", start_time: new Date(Date.now() - 864e5).toISOString(), entity_ids: [t], minimal_response: !0, no_attributes: !0, significant_changes_only: !1 });
        d = ((p == null ? void 0 : p[t]) || []).map((f) => [f.lu != null ? f.lu * 1e3 : Date.parse(f.last_updated || f.last_changed), String(f.s ?? f.state)]).filter(([f]) => Number.isFinite(f));
      } catch {
      }
      d.length || (d = (lr || []).filter((p) => p.entity_id === t).map((p) => [p.when * 1e3, String(p.state)])), e = { at: Date.now(), pts: d }, hp.set(t, e);
    }
    const a = k[t], i = e.pts.slice().sort((d, p) => d[0] - p[0]);
    return a && (!i.length || i[i.length - 1][1] !== a.state) && i.push([Date.parse(a.last_changed) || Date.now(), a.state]), i;
  }
  async function fp(t, e, a) {
    const i = await Tm(t);
    if (!e.isConnected) return;
    const s = i.map(([H, U]) => [H, Number(U)]);
    if (i.length > 1 && s.every(([, H]) => Number.isFinite(H))) {
      ac(e, s, xt(t) + ", last 24 hours");
      return;
    }
    const d = Date.now(), p = d - 864e5, f = Math.max(200, e.clientWidth || 360), u = 62, x = (H) => Math.max(0, Math.min(f, (H - p) / 864e5 * f)), C = [];
    let S = null;
    i.forEach(([H, U]) => {
      const ot = Cm(t, U);
      ot && S == null ? S = Math.max(H, p) : !ot && S != null && (C.push([S, Math.max(H, p)]), S = null);
    }), S != null && C.push([S, d]);
    const E = el(t) ? "var(--danger)" : t.startsWith("light.") ? "#ffaa00" : "var(--primary)", B = Am(t), F = "tfDayClip" + ++Lm, P = C.map(([H, U]) => B + (U >= d - 1e3 && H <= p + 1e3 ? " all day" : U >= d - 1e3 ? " since " + ho(H) : H <= p + 1e3 ? " until " + ho(U) : " " + ho(H) + "–" + ho(U)));
    let j = "", D = -1 / 0;
    C.forEach(([H], U) => {
      const ot = P[U].length * 5.4, Lt = Math.min(x(H), f - ot);
      Lt < D + 8 || (j += '<text x="' + Lt.toFixed(1) + '" y="10">' + W(P[U]) + "</text>", D = Lt + ot);
    });
    let J = '<text x="' + f + '" y="' + (u - 2) + '" text-anchor="end">Now</text>';
    [0, 6, 12, 18].forEach((H) => {
      let U = new Date(d).setHours(H, 0, 0, 0);
      U > d && (U -= 864e5), x(U) > 8 && x(U) < f - 34 && (J += '<text x="' + x(U).toFixed(1) + '" y="' + (u - 2) + '" text-anchor="middle">' + String(H).padStart(2, "0") + "</text>");
    }), e.setAttribute("viewBox", "0 0 " + f + " " + u), e.setAttribute("aria-label", xt(t) + ", last 24 hours: " + (P.length ? P.join(", ") : "no changes")), e.innerHTML = '<clipPath id="' + F + '"><rect x="0" y="18" width="' + f + '" height="26" rx="8"/></clipPath>' + j + '<rect x="0" y="18" width="' + f + '" height="26" rx="8" fill="var(--text)" fill-opacity=".1"/><g clip-path="url(#' + F + ')">' + C.map(([H, U]) => '<rect x="' + x(H).toFixed(1) + '" y="18" width="' + Math.max(2, x(U) - x(H)).toFixed(1) + '" height="26" fill="' + E + '"/>').join("") + "</g>" + (a && a >= p ? '<line x1="' + x(a).toFixed(1) + '" x2="' + x(a).toFixed(1) + '" y1="13" y2="49" stroke="var(--text)" stroke-width="2" stroke-linecap="round"/>' : "") + J;
  }
  function mp(t) {
    var i;
    const e = Number((i = k[t]) == null ? void 0 : i.state), a = Date.now();
    if ($t(t).state_class === "total_increasing") {
      const s = (/* @__PURE__ */ new Date()).setHours(0, 0, 0, 0), d = Math.max(1, a - s);
      return [...Array(49)].map((p, f) => s + d * f / 48).map((p) => [p, Math.round(e * Math.pow((p - s) / d, 1.3) * 100) / 100]);
    }
    if (ro(t) && t.endsWith("_moisture")) return [...Array(48)].map((s, d) => [a - (48 - d) * 30 * 60 * 1e3, Math.round((e + 22 * Math.pow(1 - d / 48, 1.2)) * 10) / 10]);
    if (ro(t) && t.endsWith("_light")) {
      const s = (p) => {
        const f = new Date(p).getHours() + new Date(p).getMinutes() / 60;
        return Math.max(0, Math.sin((f - 6) / 14 * Math.PI));
      }, d = (p) => 0.8 + 0.2 * s(p);
      return [...Array(48)].map((p, f) => a - (48 - f) * 30 * 60 * 1e3).map((p) => [p, Math.round(e * d(p) / d(a))]);
    }
    return [...Array(48)].map((s, d) => [a - (48 - d) * 30 * 60 * 1e3, Math.round(e * (0.96 + 0.04 * Math.sin(d / 6)) * 10) / 10]);
  }
  async function gp(t, e, a = {}) {
    var F, P;
    let i = vt.get(t);
    if (t.endsWith("_solar_power")) i = { at: Date.now(), points: Ep() };
    else if (ro(t)) i = { at: Date.now(), points: mp(t) };
    else if (!i || Date.now() - i.at > 5 * 60 * 1e3) {
      try {
        const j = new Date(Date.now() - 864e5).toISOString(), D = await Y({ type: "history/history_during_period", start_time: j, entity_ids: [t], minimal_response: !0, no_attributes: !0, significant_changes_only: !1 }), J = ((D == null ? void 0 : D[t]) || []).map((H) => [H.lu != null ? H.lu * 1e3 : Date.parse(H.last_updated || H.last_changed), Number(H.s ?? H.state)]).filter(([H, U]) => Number.isFinite(H) && Number.isFinite(U));
        i = { at: Date.now(), points: J };
      } catch {
        i = { at: Date.now(), points: [] };
      }
      vt.set(t, i);
    }
    const s = e || M.querySelector('[data-graph="' + CSS.escape(t) + '"]');
    if (!s) return;
    const d = k[t], p = ((F = d == null ? void 0 : d.attributes) == null ? void 0 : F.unit_of_measurement) || "", f = i.points.slice(), u = Number(d == null ? void 0 : d.state);
    if (Number.isFinite(u) && !t.endsWith("_solar_power") && f.push([Date.now(), u]), f.length < 2) {
      s.setAttribute("aria-label", xt(t) + ": no history for the last 24 hours"), s.innerHTML = '<text x="0" y="16">No history for the last 24 hours</text>';
      return;
    }
    const x = f.map((j) => j[1]), C = Math.min(...x), S = Math.max(...x), E = (j) => j.toLocaleString(void 0, { maximumFractionDigits: Math.abs(j) >= 100 ? 0 : 1 }), B = ((P = d == null ? void 0 : d.attributes) == null ? void 0 : P.state_class) === "total_increasing";
    ac(s, f, xt(t) + ", last 24 hours: " + (B ? "+" + E(x[x.length - 1] - x[0]) : C === S ? E(C) : E(C) + " to " + E(S)) + (p ? " " + p : ""), { smooth: t.endsWith("_solar_power"), zero: t.endsWith("_solar_power"), ...a });
  }
  function bp() {
    const t = M == null ? void 0 : M.querySelector("[data-solar]");
    if (!t) return;
    const e = Ep();
    ac(t, e, "Solar, last 24 hours: up to " + qe(Math.max(...e.map((a) => a[1])), 1) + " kW", { smooth: !0, zero: !0, colour: "#ffaa00" });
  }
  function Dm(t, e) {
    const a = e.entity_id, i = Ft.get(a) || {}, s = { open_cover: 100, close_cover: 0, set_cover_position: e.position, toggle: Ka(a) > 0 ? 0 : 100 }[t], d = { open_cover_tilt: 100, close_cover_tilt: 0, set_cover_tilt_position: e.tilt_position }[t];
    s != null && (i.pos = s), d != null && (i.tilt = d), t === "stop_cover" && (delete i.pos, delete i.tilt), t === "stop_cover_tilt" && delete i.tilt, i.at = Date.now(), Ft.set(a, i);
  }
  function wp(t, e, a) {
    var s;
    const i = a == null ? void 0 : a.entity_id;
    return t !== "light" || typeof i != "string" || !mo[i] || !Po(i) || a.brightness_pct != null || a.brightness != null ? [e, a] : e !== "turn_on" && !(e === "toggle" && ((s = k[i]) == null ? void 0 : s.state) !== "on") ? [e, a] : ["turn_on", { ...a, brightness_pct: mo[i] }];
  }
  function Ue(t, e, a, i) {
    let s = { entity_id: a, ...i || {} };
    return [e, s] = wp(t, e, s), t === "cover" && Dm(e, s), Tn[a] = (Tn[a] || 0) + 1, ze.set(Fu, JSON.stringify(Tn)), Or.call(t, e, s) ? Promise.resolve() : Promise.resolve(X(t, e, s));
  }
  function oc(t) {
    const [e, a, i, s] = t.split("|");
    Ue(e, a, i, s ? JSON.parse(s) : null).catch(() => {
    });
  }
  function vr(t, e) {
    jt.set("pos|" + t, e), ma("pos|" + t), Sa.delete(t), vo = vo.map(() => ""), [M, At].forEach((i) => i.querySelectorAll('[data-blocks="' + CSS.escape(t) + '"]').forEach((s) => bi(s, e)));
    const a = M.querySelector('.tfAction[data-k="' + CSS.escape(t) + '"] .tfName .activityRowMeta');
    if (a && (a.textContent = Math.round(e) + "%"), (O == null ? void 0 : O.id) === t) {
      const i = At.querySelector(".tfMoreState"), s = At.querySelector(".tfMoreSub");
      i && (i.textContent = Math.round(e) + "%", i.classList.add("live")), s && (s.textContent = "Currently " + Ka(t) + "%");
    }
    sp(t).forEach((i) => i.update(ds(t)));
  }
  const Em = (t, e) => {
    const a = t.shiftKey ? 10 : 1, i = { ArrowUp: e + a, ArrowRight: e + a, ArrowDown: e - a, ArrowLeft: e - a, PageUp: e + 25, PageDown: e - 25, Home: 0, End: 100 }[t.key];
    return i == null ? null : Math.max(0, Math.min(100, Math.round(i)));
  };
  function Bm(t, e) {
    var P;
    const a = t.dataset.blocks;
    (P = t.setPointerCapture) == null || P.call(t, e.pointerId), ee.add("pos|" + a), E("pos|" + a);
    const i = (j) => {
      const D = t.getBoundingClientRect();
      return Math.max(0, Math.min(100, (j.clientX - D.left) / D.width * 100));
    }, s = i(e), d = e.clientX;
    let p = !1, f = Bn(a), u = s, x = 0;
    const C = () => {
      f = Math.abs(u - f) < 0.2 ? u : f + (u - f) * 0.14, vr(a, f), x = requestAnimationFrame(C);
    }, S = () => {
      p || (p = !0, t.classList.add("fine"), x = requestAnimationFrame(C));
    }, E = setTimeout(S, 350), B = (j) => {
      u = i(j), Math.abs(j.clientX - d) > 6 && (clearTimeout(E), S());
    }, F = () => {
      clearTimeout(E), cancelAnimationFrame(x), t.removeEventListener("pointermove", B), t.removeEventListener("pointerup", F), t.removeEventListener("pointercancel", F), t.classList.remove("fine"), ee.delete("pos|" + a), vr(a, p ? Math.round(f) : (Math.min(3, Math.floor(s / 25)) + 1) * 25), yr("pos", a);
    };
    t.addEventListener("pointermove", B), t.addEventListener("pointerup", F), t.addEventListener("pointercancel", F);
  }
  function vp(t) {
    var e;
    gt = t.dataset.area, M.querySelectorAll(".tfAreaPanel").forEach((a) => {
      var s;
      const i = a === t;
      a.classList.toggle("active", i), a.setAttribute("aria-expanded", String(i)), (s = a.querySelector(".panelExpanded")) == null || s.toggleAttribute("inert", !i);
    }), Sa.set("areas", Wt(((e = M.querySelector('[data-k="areas"]')) == null ? void 0 : e.style.order) || 1)), setTimeout(() => ul(!0), 340);
  }
  function yp(t) {
    const e = M.querySelector('.tfAreas[data-k="areas"]');
    if (!e || !t || t === gt) return;
    const a = e.querySelector(".tfAreaStage>.tfRoomTile"), i = a && !Ge() ? a.cloneNode(!0) : null, s = Et().map((x) => x.id), d = s.indexOf(t) > s.indexOf(gt) ? 1 : -1;
    gt = t;
    const p = Wt(e.style.order || 1);
    Sa.set("areas", p), Kd(e, p);
    const f = M.querySelector('.tfAreas[data-k="areas"] .tfAreaStage'), u = f == null ? void 0 : f.querySelector(":scope>.tfRoomTile");
    !f || Ge() || (f.style.setProperty("--dir", d), i && (i.classList.add("tfAreaGoing"), i.inert = !0, i.setAttribute("aria-hidden", "true"), f.appendChild(i), setTimeout(() => i.remove(), 340), clearTimeout(Co), Co = setTimeout(() => {
      Co = 0, Da && Re();
    }, 340)), u && (u.classList.add("tfAreaLand"), u.addEventListener("animationend", () => u.classList.remove("tfAreaLand"), { once: !0 })));
  }
  const Pm = 40;
  function Rm(t) {
    var f, u;
    if (t.pointerType === "mouse" || !t.isPrimary || !((u = (f = t.target).closest) != null && u.call(f, ".tfAreaStage")) || !md.matches) return;
    const e = t.clientX, a = t.clientY, i = t.pointerId;
    let s = null;
    const d = (x) => {
      x.pointerId === i && !s && Math.hypot(x.clientX - e, x.clientY - a) >= ii && (s = Math.abs(x.clientX - e) > Math.abs(x.clientY - a) ? "x" : "y");
    }, p = (x) => {
      if (x.pointerId !== i) return;
      removeEventListener("pointermove", d, !0), removeEventListener("pointerup", p, !0), removeEventListener("pointercancel", p, !0);
      const C = x.clientX - e;
      if (x.type !== "pointerup" || s !== "x" || Math.abs(C) < Pm) return;
      const S = (F) => {
        F.stopPropagation(), F.preventDefault();
      };
      o.addEventListener("click", S, { capture: !0, once: !0 }), setTimeout(() => o.removeEventListener("click", S, !0), 400);
      const E = Et(), B = E[E.findIndex((F) => F.id === gt) + (C < 0 ? 1 : -1)];
      B && yp(B.id);
    };
    addEventListener("pointermove", d, !0), addEventListener("pointerup", p, !0), addEventListener("pointercancel", p, !0);
  }
  const fs = {
    bright: { value: (t, e) => Math.round(e * 100), text: (t, e) => e ? e + "%" : "Off", send: (t, e) => e > 0 ? ["light", "turn_on", { brightness_pct: e }] : ["light", "turn_off", {}] },
    ct: { value: (t, e) => {
      const [a, i] = sn(t);
      return Math.round(a + e * (i - a));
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
    ctf: { value: (t, e) => {
      const [a, i] = sn(t);
      return Math.round(i - e * (i - a));
    }, text: (t, e) => e.toLocaleString() + "k", send: (t, e) => ["light", "turn_on", { color_temp_kelvin: e }] },
    fan: { value: (t, e) => {
      const a = $t(t).percentage_step || 1;
      return Math.round(e * 100 / a) * a;
    }, text: (t, e) => Math.round(e) + "%", send: (t, e) => ["fan", "set_percentage", { percentage: Math.round(e) }] },
    valve: { value: (t, e) => Math.round(e * 100), text: (t, e) => e + "%", send: (t, e) => ["valve", "set_valve_position", { position: e }] },
    tiltp: { value: (t, e) => Math.round(e * 100), text: (t, e) => e + "%", send: (t, e) => ["cover", "set_cover_tilt_position", { tilt_position: e }] },
    // the light popup's vertical colour (17 Nov): red at the top, through the spectrum, to red at the bottom
    huev: { value: (t, e) => Math.round((1 - e) * 360), text: () => "Colour", send: (t, e) => {
      var a;
      return ["light", "turn_on", { hs_color: [e, Math.max(60, ((a = $t(t).hs_color) == null ? void 0 : a[1]) || 100)] }];
    } }
  };
  function ms(t, e, a, i) {
    var x;
    const s = fs[e].value(a, i);
    jt.set(e + "|" + a, s), ma(e + "|" + a);
    const d = Math.round(i * 100) + "%", p = t.querySelector("i");
    if (e === "tilt") {
      p.style.width = "calc((100% - 8px) * " + i + ")";
      const [C, S] = t.querySelectorAll("span");
      C.classList.toggle("lit", i > 0.08), S.classList.toggle("lit", i > 0.92), Sa.delete(a), vo = vo.map(() => ""), sp(a).forEach((E) => E.update(ds(a)));
    } else if (t.dataset.axis === "y")
      if (p) p.style.height = d;
      else {
        let C = t.querySelector("b");
        C || (C = document.createElement("b"), t.appendChild(C)), C.style.top = Math.round((1 - i) * 1e3) / 10 + "%";
      }
    else if (p) p.style.width = d;
    else {
      let C = t.querySelector("b");
      C || (C = document.createElement("b"), t.appendChild(C)), C.style.left = d;
    }
    t.setAttribute("aria-valuenow", String(Math.round(i * 100)));
    const f = t.querySelector(".tfBarVal");
    f && (f.textContent = fs[e].text(a, s));
    const u = t.closest(".tfMore") ? t.closest(".tfMore").querySelector(".tfMoreState") : (x = t.closest(".tfAction")) == null ? void 0 : x.querySelector(".tfName .activityRowMeta");
    u && (u.textContent = fs[e].text(a, s));
  }
  function yr(t, e) {
    const a = t + "|" + e, i = jt.get(a), s = je.get(a), [d, p, f] = fs[t].send(e, i), u = () => setTimeout(() => {
      je.get(a) === s && jt.delete(a), Re();
    }, 1500);
    Ue(d, p, e, f).then(u, u);
  }
  function xp(t) {
    t.addEventListener("click", (e) => {
      var i;
      const a = e.target.closest("[data-act],[data-acts],[data-more],[data-more-close],[data-more-back],[data-details],[data-details-close],[data-go],[data-summary],[data-star],[data-favs-edit],[data-area-back],[data-board-more],[data-board-act],[data-board-show],[data-fav-hide],[data-energy-pick],[data-more-page],[data-path],[data-area-pick],.tfAreaPanel");
      if (ca && !e.target.closest(".tfBoardMenu,[data-board-more]") && go(), !(!a || !t.contains(a) || a.disabled))
        if (a.dataset.boardMore)
          (ca == null ? void 0 : ca.key) === a.dataset.boardMore ? go(!0) : kf(a.dataset.boardMore, a);
        else if (a.dataset.boardAct) Mf(ca.key, a.dataset.boardAct);
        else if (a.dataset.boardShow) vl(a.dataset.boardShow);
        else if (a.dataset.favHide) Hd(a.dataset.favHide, !1);
        else if (a.dataset.energyPick) Jc(a.dataset.energyPick);
        else if (a.dataset.areaPick) yp(a.dataset.areaPick);
        else if (a.dataset.act) oc(a.dataset.act);
        else if (a.hasAttribute("data-details")) Yl(!(O != null && O.details));
        else if (a.hasAttribute("data-details-close")) Yl(!1);
        else if (a.dataset.summary) $c(a.dataset.summary, a);
        else if (a.dataset.star) zc(a.dataset.star);
        else if (a.hasAttribute("data-more-back")) {
          const s = O.id;
          O = O.back, tc(), (i = At.querySelector('.tfMore [data-more="' + CSS.escape(s) + '"]')) == null || i.focus({ preventScroll: !0 });
        } else a.hasAttribute("data-favs-edit") ? us("favourites", a) : a.dataset.acts ? JSON.parse(a.dataset.acts).forEach(([s, d, p, f]) => Ue(s, d, p, f).catch(() => {
        })) : a.dataset.more ? us(a.dataset.more, a) : a.hasAttribute("data-more-close") ? hs() : a.dataset.morePage ? ps(a.hasAttribute("data-more-toggle") && ((O == null ? void 0 : O.page) || 0) === Number(a.dataset.morePage) ? 0 : Number(a.dataset.morePage), a.dataset.moreMode ?? null, !0) : a.dataset.path ? Gc(a.dataset.path) : a.dataset.go ? Nl("room:" + a.dataset.go) : a.hasAttribute("data-area-back") ? Il() : a.classList.contains("tfAreaPanel") && !a.classList.contains("active") && vp(a);
    }), t.addEventListener("keydown", (e) => {
      var i, s, d, p, f, u, x;
      const a = e.target;
      if ((i = a.dataset) != null && i.more && a.tagName !== "BUTTON" && (e.key === "Enter" || e.key === " ") && (e.preventDefault(), us(a.dataset.more, a)), (s = a.dataset) != null && s.energyPick && (e.key === "Enter" || e.key === " ") && (e.preventDefault(), Jc(a.dataset.energyPick)), (d = a.classList) != null && d.contains("tfAreaPanel") && (e.key === "Enter" || e.key === " ") && (e.preventDefault(), vp(a)), (p = a.dataset) != null && p.summary && (e.key === "Enter" || e.key === " ") && (e.preventDefault(), $c(a.dataset.summary, a)), e.key === "Escape" && ca && t === M) {
        e.preventDefault(), go(!0);
        return;
      }
      if (e.key === "Escape" && va && t === M) {
        e.preventDefault(), wl(!1), (f = l("dashEditNav")) == null || f.focus();
        return;
      }
      if (e.key === "Escape" && it && t === M && (e.preventDefault(), Il()), (u = a.dataset) != null && u.blocks) {
        const C = a.dataset.blocks, S = Em(e, Math.round(Bn(C)));
        if (S == null) return;
        e.preventDefault(), vr(C, S), clearTimeout(Wi.get(C)), Wi.set(C, setTimeout(() => yr("pos", C), 500));
        return;
      }
      if ((x = a.dataset) != null && x.drag && ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"].includes(e.key)) {
        e.preventDefault();
        const [C, S] = a.dataset.drag.split("|"), E = Number(a.getAttribute("aria-valuenow")) / 100, B = e.key === "Home" ? 0 : e.key === "End" ? 1 : Math.max(0, Math.min(1, E + (e.key === "ArrowLeft" || e.key === "ArrowDown" ? -0.05 : 0.05)));
        ms(a, C, S, B), yr(C, S);
      }
    }), t.addEventListener("pointerdown", (e) => {
      var Ht;
      const a = e.target.closest("[data-blocks]");
      if (a && e.button === 0) {
        e.preventDefault(), Bm(a, e);
        return;
      }
      const i = e.target.closest("[data-drag]");
      if (!i || e.button > 0) return;
      const [s, d] = i.dataset.drag.split("|"), p = s === "bright" && !Po(d), f = e.pointerType !== "mouse";
      if (p && !f) {
        oc(Rt("light", "toggle", d));
        return;
      }
      const u = s === "bright" && ((Ht = k[d]) == null ? void 0 : Ht.state) !== "on", x = s + "|" + d;
      ee.add(x), ma(x);
      const C = s === "tilt" ? 4 : 0, S = i.dataset.axis === "y", E = () => S ? i.getBoundingClientRect().height : i.getBoundingClientRect().width - C * 2, B = (Bt) => {
        const ht = i.getBoundingClientRect();
        return Math.max(0, Math.min(1, S ? 1 - (Bt.clientY - ht.top) / E() : (Bt.clientX - ht.left - C) / E()));
      };
      let F = f ? "waiting" : u ? "pressed" : "dragging", P = 0;
      const j = e.clientX, D = e.clientY, J = (Bt, ht) => Math.hypot(Bt.clientX - j, Bt.clientY - D) > ht, H = () => {
        try {
          i.setPointerCapture(e.pointerId);
        } catch {
        }
      };
      f || (e.preventDefault(), H()), F === "dragging" && ms(i, s, d, B(e));
      const U = () => {
        var Bt, ht;
        F = "sliding", Ea = i, i.classList.add("held"), H(), (Bt = navigator.userActivation) != null && Bt.hasBeenActive && ((ht = navigator.vibrate) == null || ht.call(navigator, 8)), P = u ? (mo[d] ?? 100) / 100 : Number(i.getAttribute("aria-valuenow")) / 100;
      }, ot = (Bt) => {
        F === "waiting" && J(Bt, ii) ? !p && (S ? Math.abs(Bt.clientY - D) > Math.abs(Bt.clientX - j) : Math.abs(Bt.clientX - j) > Math.abs(Bt.clientY - D)) ? U() : F = "gone" : F === "pressed" && J(Bt, 4) && (F = "dragging"), F === "sliding" ? ms(i, s, d, Math.max(0, Math.min(1, P + (S ? D - Bt.clientY : Bt.clientX - j) / E()))) : F === "dragging" && ms(i, s, d, B(Bt));
      }, Lt = (Bt) => {
        ["pointermove", "pointerup", "pointercancel"].forEach((ht, St) => i.removeEventListener(ht, St ? Lt : ot)), i.classList.remove("held"), Ea === i && (Ea = null), ee.delete(x), F === "sliding" || F === "dragging" ? yr(s, d) : Bt.type === "pointerup" && p ? oc(Rt("light", "toggle", d)) : Bt.type === "pointerup" && u && (F === "waiting" || F === "pressed") && Ue("light", "turn_on", d).catch(() => {
        }), Da && F !== "sliding" && F !== "dragging" && Re();
      };
      i.addEventListener("pointermove", ot), i.addEventListener("pointerup", Lt), i.addEventListener("pointercancel", Lt);
    }), t.addEventListener("touchmove", (e) => {
      Ea && e.cancelable && e.preventDefault();
    }, { passive: !1 });
  }
  return M && g && (Ih(), xp(M), M.addEventListener("pointerdown", Rm), xp(At), At.addEventListener("click", (t) => {
    t.target === At && hs();
  }), (kp = o.getElementById("homeNav")) == null || kp.addEventListener("click", () => {
    it && Il();
  }), (Mp = o.querySelector(".bottomNav")) == null || Mp.insertAdjacentHTML("beforeend", '<button class="navBtn" id="dashEditNav" type="button" title="Edit" aria-label="Edit the dashboard" aria-pressed="false" hidden>' + Ts + "</button>"), (Sp = l("dashEditNav")) == null || Sp.addEventListener("click", () => v ? Bl(!wo) : wl(!va)), M.addEventListener("pointerdown", jf), M.addEventListener("pointerdown", vf), M.addEventListener("click", (t) => {
    v && wo && t.target.closest(".tfBoardItem") && (t.preventDefault(), t.stopPropagation());
  }, !0), M.addEventListener("click", (t) => {
    t.target.closest("[data-hc-home-wx]") && !wo && Nl("weather");
  }), M.addEventListener("scroll", (t) => {
    var e;
    (e = t.target.classList) != null && e.contains("hcFadeList") && xd(t.target);
  }, !0), new ResizeObserver(() => {
    h.classList.contains("tfDash") && il() !== ol ? Re() : ts();
  }).observe(M), window.addEventListener("resize", ts, { passive: !0 }), At.addEventListener("keydown", (t) => {
    var e, a;
    if (t.key === "Escape")
      t.stopPropagation(), O != null && O.details ? Yl(!1) : hs();
    else if ((t.key === "ArrowLeft" || t.key === "ArrowRight") && ((a = (e = t.target).closest) != null && a.call(e, ".tfMoreDots"))) {
      t.preventDefault();
      const i = [...At.querySelectorAll(".tfMoreDots [data-more-page]")], s = i.findIndex((p) => p.getAttribute("aria-selected") === "true"), d = i[Math.max(0, Math.min(i.length - 1, s + (t.key === "ArrowRight" ? 1 : -1)))];
      d && ps(Number(d.dataset.morePage), d.dataset.moreMode ?? null, !0);
    }
  })), dt(), {
    update(t) {
      if (!g) return;
      const e = !Object.keys(k).length;
      k = { ...Object.fromEntries(Object.entries(k).filter(([i]) => ro(i))), ...t || {} };
      for (const i in k) i.startsWith("light.") && k[i].state === "on" && Po(i) && Hn(i, Ya(k[i]));
      e ? Fa() : Re();
    },
    // the bento's animation runs while it's mounted, so it goes while the card is away
    suspend() {
      Dn = !0, Ee == null || Ee.destroy(), Ee = null, Be == null || Be.forEach((t) => t.destroy()), Be = null;
    },
    resume() {
      Dn = !1, !(!g || !(M != null && M.querySelector("[data-tf]"))) && (Pa.isConnected && zi(Pa.style.order), Lo());
    }
  };
}
const Kg = "0.21.0";
function Xg() {
  if (document.getElementById("homecore-fonts")) return;
  const o = document.createElement("link");
  o.id = "homecore-fonts", o.rel = "stylesheet", o.href = "https://fonts.googleapis.com/css2?family=Geist:wght@200;300;400;500;600;700&family=Inter:ital,wght@0,400;0,500;0,600;0,700;0,800;1,500&display=swap", document.head.appendChild(o);
}
class Jg extends HTMLElement {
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
    const r = !this._hass;
    if (this._hass = n, r) {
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
    Xg();
    const n = this.shadowRoot || this.attachShadow({ mode: "open" });
    n.innerHTML = `<style>${Vm}${jm}${zm}${Gm}</style>${$m}`;
    const r = n.getElementById("app");
    r.style.opacity = "0", this._shell = Zm(n, {
      setLight: (l) => this.classList.toggle("lightBody", l),
      fullscreenSupported: !!(this.requestFullscreen || this.webkitRequestFullscreen),
      toggleFullscreen: () => this._toggleFullscreen()
    }), this._lastStates = this._hass.states, this._test = Zg(n, { config: this._config, getHass: () => this._hass }), this._test.update(this._hass.states), Q0(n, r), e1(n), this.isConnected || this._test.suspend(), r.style.transition = "opacity .2s ease", r.style.opacity = "";
  }
  _toggleFullscreen() {
    const n = document;
    if (n.fullscreenElement || n.webkitFullscreenElement) {
      (n.exitFullscreen || n.webkitExitFullscreen).call(n);
      return;
    }
    const r = this.requestFullscreen || this.webkitRequestFullscreen;
    Promise.resolve(r.call(this)).catch(
      () => {
        var l;
        return (l = this._shell) == null ? void 0 : l.toast("Full screen isn't available here");
      }
    );
  }
}
customElements.get("homecore-card") || (customElements.define("homecore-card", Jg), window.customCards = window.customCards || [], window.customCards.push({
  type: "homecore-card",
  name: "HomeCore",
  description: "A test environment for the HomeCore design language.",
  preview: !1
}), console.info(`%c HOMECORE %c ${Kg} `, "background:#03a9f4;color:#090909;font-weight:700", ""));
