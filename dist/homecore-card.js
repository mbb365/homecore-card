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
  const h = (U) => o.getElementById(U), b = h("app");
  o.querySelectorAll("[data-icon]").forEach((U) => {
    U.innerHTML = Ym(U.dataset.icon);
  });
  const g = { home: h("homeView"), settings: h("settingsView") }, v = h("homeNav"), A = h("settingsNav");
  function T(U) {
    Object.entries(g).forEach(([K, z]) => z.classList.toggle("active", K === U)), v.classList.toggle("active", U === "home"), A.classList.toggle("active", U === "settings");
  }
  v.addEventListener("click", () => T("home")), A.addEventListener("click", () => T("settings")), h("settingsBack").addEventListener("click", () => T("home"));
  function _(U) {
    const K = U === "light";
    o.querySelectorAll(".themeBtn").forEach((z) => z.classList.toggle("active", z.dataset.theme === U)), b.classList.toggle("light", K), n(K);
  }
  _(Dp.get(Tp) === "light" ? "light" : "dark"), o.querySelectorAll(".themeBtn").forEach((U) => U.addEventListener("click", () => {
    _(U.dataset.theme), Dp.set(Tp, U.dataset.theme);
  }));
  const L = h("tvNav");
  r || (L.hidden = !0), L.addEventListener("click", () => l());
  let I;
  function k(U) {
    const K = h("toast");
    K && (K.textContent = U, K.classList.add("show"), clearTimeout(I), I = setTimeout(() => K.classList.remove("show"), 2600));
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
}, oi = { moisture: [40, 70], light: [1500, 6e4], temperature: [10, 32], fertility: [350, 2e3] }, De = "made_up_", no = (o) => {
  var n;
  return (n = String(o).split(".")[1]) == null ? void 0 : n.startsWith(De);
}, Qn = (o) => o.toLowerCase().replace(/[^a-z0-9]+/g, "_");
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
  const n = {}, r = {}, l = (z, N, tt, at) => {
    n[z] = { entity_id: z, state: tt, attributes: at, last_changed: new Date(Date.now() - 18e6).toISOString() }, r[z] = N;
  }, h = (z, N, tt) => {
    const at = n[z], ut = N ?? at.state;
    n[z] = { ...at, state: ut, attributes: { ...at.attributes, ...tt }, last_changed: ut === at.state ? at.last_changed : (/* @__PURE__ */ new Date()).toISOString() };
  }, b = (z, N, tt, at) => l("binary_sensor." + De + (z ? z + "_" : "") + Qn(N), z, at ? "on" : "off", { friendly_name: N, device_class: tt });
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
      const [tt, at] = N.fan;
      l("fan." + De + z + "_" + Qn(tt), z, "on", at != null ? { friendly_name: tt, percentage: at, percentage_step: 10, oscillating: !0, direction: "forward", supported_features: 55 } : { friendly_name: tt, supported_features: 48 });
    }
    if (N.waterHeater && l("water_heater." + De + z, z, "eco", { friendly_name: "Water heater", current_temperature: 55, temperature: 60, min_temp: 40, max_temp: 75, target_temp_step: 1, operation_mode: "eco", operation_list: ["off", "eco", "electric", "gas"], away_mode: "off" }), N.valvePos) {
      const [tt, at] = N.valvePos;
      l("valve." + De + z + "_" + Qn(tt), z, at == null || at ? "open" : "closed", { friendly_name: tt, device_class: "water", supported_features: 3 | (at == null ? 0 : 12), ...at == null ? {} : { current_position: at } });
    }
    if (N.garage && l("cover." + De + z + "_" + Qn(N.garage), z, "closed", { friendly_name: N.garage, device_class: "garage", supported_features: 3 }), N.cover) {
      const [tt, at, ut, Q] = N.cover;
      l("cover." + De + z + "_" + Qn(tt), z, ut ? "open" : "closed", { friendly_name: tt, device_class: at, current_position: ut, ...Q != null ? { current_tilt_position: Q } : {} });
    }
    if (N.humidifier && l("humidifier." + De + z, z, "on", { friendly_name: "Humidifier", device_class: "humidifier", humidity: 45, current_humidity: N.humidity, action: "humidifying", mode: "normal", available_modes: ["normal", "eco", "sleep", "boost"], min_humidity: 30, max_humidity: 70 }), N.solar && (l("sensor." + De + z + "_solar_power", z, "0", { friendly_name: "Solar now", device_class: "power", state_class: "measurement", unit_of_measurement: "kW" }), l("sensor." + De + z + "_solar_today", z, "0", { friendly_name: "Solar today", device_class: "energy", state_class: "total_increasing", unit_of_measurement: "kWh" })), N.valve && l("valve." + De + z + "_" + Qn(N.valve), z, "closed", { friendly_name: N.valve, device_class: "water" }), N.door && b(z, N.door, "door", N.doorOpen), N.window && b(z, N.window, "window", !1), N.motion && b(z, N.motion, "motion", !1), N.plant) {
      const [tt, at, ut, Q, W] = N.plant, j = De + Qn(tt), nt = (Dt, dt, M, Ft, Y) => l("sensor." + j + "_" + Dt, z, String(M), { friendly_name: dt, device_class: Y, state_class: "measurement", unit_of_measurement: Ft, plant_low: M < oi[Dt][0], plant_high: M > oi[Dt][1], icon: { moisture: "mdi:water", light: "mdi:white-balance-sunny", temperature: "mdi:thermometer", fertility: "mdi:emoticon-poop" }[Dt] });
      nt("moisture", "Moisture", at, "%", "moisture"), nt("light", "Light", ut, "lx", "illuminance"), nt("temperature", "Temperature", Q, "°C", "temperature"), nt("fertility", "Fertility", W, "µS/cm", "conductivity");
      const ht = Object.entries({ moisture: at, light: ut, temperature: Q, fertility: W }).filter(([Dt, dt]) => dt < oi[Dt][0] || dt > oi[Dt][1]).map(([Dt, dt]) => Dt + (dt < oi[Dt][0] ? " low" : " high"));
      l("plant." + j, z, ht.length ? "problem" : "ok", { friendly_name: tt, moisture: at, brightness: ut, temperature: Q, conductivity: W, problem: ht.join(", ") || "none" });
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
    const N = ++_ % 10 === 0, tt = (Q, W, j) => {
      h(Q, W, j), z = !0;
    };
    Object.entries(g).forEach(([Q, W]) => {
      const j = n[Q].attributes.current_position, nt = j < W ? Math.min(W, j + 10) : Math.max(W, j - 10);
      nt === W && delete g[Q], tt(Q, nt === W ? nt === 0 ? "closed" : "open" : W > j ? "opening" : "closing", { current_position: nt });
    }), Object.entries(v).forEach(([Q, W]) => {
      const j = n[Q].attributes.current_tilt_position, nt = j < W ? Math.min(W, j + 25) : Math.max(W, j - 25);
      nt === W && delete v[Q], tt(Q, null, { current_tilt_position: nt });
    }), Object.keys(n).filter((Q) => Q.startsWith("climate.")).forEach((Q) => {
      const W = n[Q], j = W.attributes, nt = j.current_temperature, ht = (W.state === "heat" || W.state === "auto") && nt < j.temperature - 0.05, Dt = (W.state === "cool" || W.state === "auto") && nt > j.temperature + 0.05, dt = W.state === "off" ? "off" : ht ? "heating" : Dt ? "cooling" : "idle", M = N ? Math.round((nt + (ht ? 0.1 : Dt ? -0.1 : 0)) * 10) / 10 : nt;
      (M !== nt || dt !== j.hvac_action) && tt(Q, null, { current_temperature: M, hvac_action: dt });
    }), Object.keys(n).filter((Q) => Q.startsWith("humidifier.")).forEach((Q) => {
      const W = n[Q], j = W.attributes, nt = j.current_humidity, ht = W.state === "on" && nt < j.humidity, Dt = ht && N ? nt + 1 : nt, dt = W.state !== "on" ? "off" : ht ? "humidifying" : "idle";
      if (Dt !== nt || dt !== j.action) {
        tt(Q, null, { current_humidity: Dt, action: dt });
        const M = "sensor." + De + r[Q] + "_humidity";
        n[M] && tt(M, String(Dt));
      }
    });
    const at = n["vacuum." + De + "robot"], ut = at.attributes;
    at.state === "cleaning" && N && tt(at.entity_id, null, { battery_level: Math.max(5, ut.battery_level - 1) }), at.state === "returning" && tt(at.entity_id, "docked", {}), at.state === "docked" && ut.battery_level < 100 && tt(at.entity_id, null, { battery_level: Math.min(100, ut.battery_level + 2) }), A && Date.now() - A.at > 5e3 && (tt("alarm_control_panel." + De + "house", "armed_" + A.mode, {}), A = null), z && o();
  }
  const I = setInterval(L, 1e3), k = setInterval(() => {
    T(), o();
  }, 60 * 1e3);
  function U(z, N, tt) {
    const at = tt == null ? void 0 : tt.entity_id;
    if (!n[at]) return !1;
    const ut = n[at], Q = ut.attributes, W = (j, nt) => h(at, j, nt);
    if (z === "climate" && (N === "set_temperature" && tt.temperature != null && W(null, { temperature: Math.max(Q.min_temp, Math.min(Q.max_temp, tt.temperature)) }), N === "set_hvac_mode" && W(tt.hvac_mode, tt.hvac_mode === "off" ? { hvac_action: "off" } : {}), N === "toggle" && W(ut.state === "off" ? "heat" : "off", ut.state === "off" ? {} : { hvac_action: "off" }), N === "set_temperature" && tt.target_temp_low != null && W(null, { target_temp_low: tt.target_temp_low, target_temp_high: tt.target_temp_high }), N === "set_fan_mode" && W(null, { fan_mode: tt.fan_mode }), N === "set_swing_mode" && W(null, { swing_mode: tt.swing_mode }), N === "set_preset_mode" && W(null, { preset_mode: tt.preset_mode }), N === "set_humidity" && W(null, { humidity: Math.max(Q.min_humidity, Math.min(Q.max_humidity, tt.humidity)) })), z === "fan" && (N === "set_percentage" && W(tt.percentage > 0 ? "on" : "off", { percentage: tt.percentage }), N === "oscillate" && W(null, { oscillating: tt.oscillating }), N === "set_direction" && W(null, { direction: tt.direction }), (N === "turn_on" || N === "turn_off" || N === "toggle") && W(N === "turn_on" || N === "toggle" && ut.state !== "on" ? "on" : "off")), z === "water_heater" && (N === "set_temperature" && W(null, { temperature: Math.max(Q.min_temp, Math.min(Q.max_temp, tt.temperature)) }), N === "set_operation_mode" && W(tt.operation_mode, { operation_mode: tt.operation_mode }), N === "set_away_mode" && W(null, { away_mode: tt.away_mode ? "on" : "off" }), N === "turn_on" || N === "turn_off" || N === "toggle")) {
      const j = N === "turn_on" || N === "toggle" && ut.state === "off";
      W(j ? "eco" : "off", { operation_mode: j ? "eco" : "off" });
    }
    if (z === "cover") {
      const j = N === "open_cover" ? 100 : N === "close_cover" ? 0 : N === "set_cover_position" ? tt.position : N === "toggle" ? Q.current_position > 0 ? 0 : 100 : null;
      N === "stop_cover" && (delete g[at], delete v[at], W(Q.current_position === 0 ? "closed" : "open")), j != null && Q.current_position == null ? W(j > 0 ? "open" : "closed") : j != null && j !== Q.current_position && (g[at] = j, W(j > Q.current_position ? "opening" : "closing"));
      const nt = N === "open_cover_tilt" ? 100 : N === "close_cover_tilt" ? 0 : N === "set_cover_tilt_position" ? tt.tilt_position : null;
      N === "stop_cover_tilt" && delete v[at], nt != null && Q.current_tilt_position != null && nt !== Q.current_tilt_position && (v[at] = nt);
    }
    if (z === "humidifier" && (N === "set_humidity" && W(null, { humidity: Math.max(Q.min_humidity, Math.min(Q.max_humidity, tt.humidity)) }), N === "set_mode" && W(null, { mode: tt.mode }), N === "turn_on" || N === "turn_off" || N === "toggle")) {
      const j = N === "turn_on" || N === "toggle" && ut.state !== "on";
      W(j ? "on" : "off", { action: j ? "idle" : "off" });
    }
    if (z === "vacuum" && (N === "start" && W("cleaning", { rooms: tt.rooms || Q.rooms }), N === "pause" && W("paused"), N === "return_to_base" && W("returning", { rooms: [] }), N === "locate" && W(null, { located: Date.now() }), N === "set_rooms" && W(null, { rooms: tt.rooms })), z === "valve") {
      const j = N === "open_valve" || N === "toggle" && ut.state !== "open";
      ["open_valve", "close_valve", "toggle"].includes(N) && W(j ? "open" : "closed", Q.current_position != null ? { current_position: j ? 100 : 0 } : {}), N === "set_valve_position" && W(tt.position > 0 ? "open" : "closed", { current_position: tt.position });
    }
    if (z === "alarm_control_panel") {
      N === "alarm_disarm" && (A = null, W("disarmed", { changed_by: "Matt" }));
      const j = { alarm_arm_home: "home", alarm_arm_away: "away", alarm_arm_night: "night", alarm_arm_vacation: "vacation" }[N];
      j && (A = { mode: j, at: Date.now() }, W("arming", { changed_by: "Matt" }));
    }
    return o(), !0;
  }
  function K(z, { madeUp: N = !0 } = {}) {
    const tt = N ? n : {}, at = (z == null ? void 0 : z.states) || {}, ut = (z == null ? void 0 : z.entities) || {}, Q = (z == null ? void 0 : z.devices) || {}, W = (ot) => {
      var yt;
      const O = ut[ot];
      return O && (O.area_id || O.device_id && ((yt = Q[O.device_id]) == null ? void 0 : yt.area_id)) || null;
    }, j = (ot) => {
      const O = ut[ot];
      return at[ot] && at[ot].state !== "unavailable" && !(O != null && O.hidden) && !(O != null && O.entity_category);
    }, nt = {};
    Object.keys(at).forEach((ot) => {
      const O = W(ot);
      O && j(ot) && (nt[O] || (nt[O] = [])).push(ot);
    });
    const ht = {};
    Object.keys(at).forEach((ot) => {
      var St;
      const O = W(ot), yt = ut[ot];
      O && ot.startsWith("sensor.") && at[ot].state === "unavailable" && ((St = at[ot].attributes) == null ? void 0 : St.device_class) === "temperature" && !(yt != null && yt.hidden) && !(yt != null && yt.entity_category) && (ht[O] || (ht[O] = [])).push(ot);
    });
    const Dt = { ...at, ...tt }, dt = (ot) => {
      var O, yt;
      return (yt = (O = Dt[ot]) == null ? void 0 : O.attributes) == null ? void 0 : yt.device_class;
    }, M = ["door", "window", "garage_door", "opening", "motion", "occupancy", "smoke", "gas"], Ft = Object.keys(at).filter((ot) => ot.startsWith("vacuum.") && j(ot)), Y = Object.values((z == null ? void 0 : z.areas) || {}).filter((ot) => !Km.has(ot.area_id)).map((ot) => {
      const O = ot.area_id, yt = nt[O] || [], St = (qt) => yt.filter((se) => se.startsWith(qt + ".")), Gt = (qt) => St("sensor").filter((se) => dt(se) === qt), oe = (qt) => Object.keys(tt).filter((se) => r[se] === O && qt(se)), je = (qt, se) => qt.length ? qt : oe(se), ga = Gt("temperature").length ? Gt("temperature") : (ht[O] || []).length ? ht[O] : oe((qt) => qt.endsWith(O + "_temperature")), nn = je(Gt("humidity"), (qt) => qt.endsWith(O + "_humidity")), Ba = Gt("power").filter((qt) => /^(W|kW)$/.test(Dt[qt].attributes.unit_of_measurement || "")), Co = St("binary_sensor").filter((qt) => dt(qt) === "moisture"), si = je(St("plant"), (qt) => qt.startsWith("plant.")).map((qt) => ({ id: qt, readings: oe((se) => se.startsWith("sensor." + qt.split(".")[1] + "_")) })), Pa = [...St("binary_sensor").filter((qt) => M.includes(dt(qt))), ...oe((qt) => qt.startsWith("binary_sensor."))];
      return {
        id: O,
        name: ot.name,
        icon: ot.icon,
        floor: ot.floor_id || null,
        readings: [...ga.slice(0, 1), ...nn.slice(0, 1), ...Co],
        power: Ba.length ? Ba.reduce((qt, se) => qt + Number(Dt[se].state) * (Dt[se].attributes.unit_of_measurement === "kW" ? 1e3 : 1), 0) : null,
        plugs: St("switch"),
        lights: St("light"),
        actions: [
          ...St("light"),
          ...je(St("climate"), (qt) => qt.startsWith("climate.")),
          ...je(St("cover"), (qt) => qt.startsWith("cover.")),
          ...je(St("humidifier"), (qt) => qt.startsWith("humidifier.")),
          ...je(St("valve"), (qt) => qt.startsWith("valve.")),
          ...St("media_player"),
          ...St("vacuum"),
          ...Ft.length ? [] : oe((qt) => qt.startsWith("vacuum.")),
          ...St("fan"),
          ...oe((qt) => qt.startsWith("fan.")),
          ...St("water_heater"),
          ...oe((qt) => qt.startsWith("water_heater."))
        ],
        solar: oe((qt) => qt.includes("_solar_")),
        plants: si,
        openings: Pa,
        alerts: [...Co, ...Pa].filter((qt) => {
          var se;
          return ((se = Dt[qt]) == null ? void 0 : se.state) === "on";
        })
      };
    }).filter((ot) => ot.readings.length || ot.plugs.length || ot.actions.length || ot.solar.length || ot.plants.length), rt = Object.keys(at).find((ot) => /^sensor\..*(p1_meter_power|grid_power)$/.test(ot) && at[ot].state !== "unavailable") || null, ct = (ot) => Object.keys(at).filter((O) => O.startsWith(ot + ".") && j(O)), bt = ct("alarm_control_panel"), gt = Ft.length ? Ft : N ? ["vacuum." + De + "robot"] : [];
    return {
      states: Dt,
      rooms: Y,
      grid: rt,
      // any device's room, hidden ones too (Maintenance's batteries are mostly diagnostic)
      areaOf: (ot) => tt[ot] ? r[ot] : W(ot),
      vacuums: gt,
      homeVacuums: gt.filter((ot) => !Y.some((O) => O.actions.includes(ot))),
      security: {
        alarms: bt.length ? bt : N ? ["alarm_control_panel." + De + "house"] : [],
        locks: ct("lock"),
        openings: [...Object.keys(tt).filter((ot) => ot.startsWith("binary_sensor.")), ...N ? ["sensor." + De + "doorbell"] : []]
      }
    };
  }
  return { model: K, call: U, stop() {
    clearInterval(I), clearInterval(k);
  } };
}
const Bp = (o) => +o.toFixed(2), Pp = (o) => o * Math.PI / 180, Br = (o, n, r, l) => [Bp(o + r * Math.cos(Pp(l))), Bp(n + r * Math.sin(Pp(l)))], Pi = (o, n, r, l, h) => {
  const [b, g] = Br(o, n, r, l), [v, A] = Br(o, n, r, h);
  return `M${b} ${g}A${r} ${r} 0 ${h - l > 180 ? 1 : 0} 1 ${v} ${A}`;
}, oa = (o, n, r, l, h, b = "") => `<rect x="${o}" y="${n}" width="${r}" height="${l}" rx="${h}"${b}/>`, Ea = (o, n, r, l = "") => `<circle cx="${o}" cy="${n}" r="${r}"${l}/>`, Ma = (o, n = "") => `<path d="${o}"${n}/>`, Es = (o, n = 2.5) => Ma(o, ` fill="none" stroke="currentColor" stroke-width="${n}" stroke-linecap="round" stroke-linejoin="round"`), ti = (o, n = 1.5) => Ma(o, ` stroke="currentColor" stroke-width="${n}" stroke-linejoin="round"`), ei = (o) => o.replace(/\/>$/, ' fill="#000" stroke="none"/>'), t0 = (o, n, r, l = 0) => Array.from({ length: o }, (h, b) => {
  const g = l + 360 / o * b, [v, A] = Br(12, 12, n, g), [T, _] = Br(12, 12, r, g);
  return Es(`M${v} ${A}L${T} ${_}`, 2.2);
}).join(""), e0 = "M12 10.4C10.2 8.6 9.7 5 11.6 3.3C13.6 1.6 17.4 2.6 17.3 5.6C17.2 7.6 15.2 9.6 13.6 10.6Z", a0 = [
  {
    id: "light",
    name: "Light",
    use: "lights, lamps",
    colour: "#ffc107",
    s: Ma("M8.6 15.6A7 7 0 1 1 15.4 15.6V16.6Q15.4 17.6 14.4 17.6H9.6Q8.6 17.6 8.6 16.6Z") + oa(9.4, 19.2, 5.2, 2.6, 1.3),
    c: Ma(Pi(12, 9.6, 3.6, 180, 270))
  },
  {
    id: "plug",
    name: "Plug",
    use: "switches, sockets",
    colour: "#ffc107",
    s: oa(3, 3, 18, 18, 6),
    c: ei(oa(8.2, 8.8, 2.2, 6.4, 1.1)) + ei(oa(13.6, 8.8, 2.2, 6.4, 1.1))
  },
  {
    id: "thermostat",
    name: "Thermostat",
    use: "climate, heating",
    colour: "#ff5722",
    s: Ea(12, 12, 9.6),
    c: Ma(Pi(12, 12, 6.2, 135, 405)) + Ma(`M12 12L${Br(12, 12, 3.4, 300).join(" ")}`)
  },
  {
    id: "temperature",
    name: "Temperature",
    use: "temperature sensors",
    colour: "#ff5722",
    s: oa(9.2, 2.4, 5.6, 14, 2.8) + Ea(12, 17.4, 4.4),
    c: Ma("M12 6.4V14")
  },
  {
    id: "humidity",
    name: "Humidity",
    use: "humidity, leaks, water",
    colour: "#2196f3",
    s: ti("M12 3.1C12 3.1 5.2 10.2 5.2 15A6.8 6.8 0 0 0 18.8 15C18.8 10.2 12 3.1 12 3.1Z", 1.2),
    c: Ma(Pi(12, 15, 3.6, 90, 180))
  },
  {
    id: "fan",
    name: "Fan",
    use: "fans, ventilation",
    colour: "#03a9f4",
    s: [0, 120, 240].map((o) => Ma(e0, ` transform="rotate(${o} 12 12)"`)).join("") + Ea(12, 12, 2.6),
    c: Ea(12, 12, 3.6)
  },
  {
    id: "blinds",
    name: "Blinds",
    use: "covers, shades, shutters",
    colour: "#9c27b0",
    s: oa(2.5, 2.5, 19, 3, 1.5) + [7, 11, 15, 19].map((o) => oa(4, o, 16, 2.5, 1.25)).join(""),
    c: ""
  },
  {
    id: "lock",
    name: "Lock",
    use: "locks",
    colour: "#4caf50",
    s: Es("M7.6 10.4V7.6A4.4 4.4 0 0 1 16.4 7.6V10.4") + oa(4, 10, 16, 11.6, 4.2),
    c: ei(Ea(12, 14.9, 1.7)) + Ma("M12 15.2V17.9", ' stroke-width="1.9"')
  },
  {
    id: "door",
    name: "Door",
    use: "doors, openings",
    colour: "#ff9800",
    s: oa(5, 2.4, 14, 19.2, 3.6),
    c: ei(Ea(15.2, 12.4, 1.5))
  },
  {
    id: "window",
    name: "Window",
    use: "windows, openings",
    colour: "#ff9800",
    s: oa(3, 3, 18, 18, 4.4),
    c: Ma("M12 3V21M3 12H21")
  },
  {
    id: "motion",
    name: "Motion",
    use: "motion, occupancy",
    colour: "#03a9f4",
    s: ti("M7.6 21.2V18.6A4.4 4.4 0 0 1 16.4 18.6V21.2Z", 1.2) + Es(Pi(12, 18.6, 8, 230, 310), 2.4) + Es(Pi(12, 18.6, 12.4, 240, 300), 2.4),
    c: ""
  },
  {
    id: "person",
    name: "Person",
    use: "people, presence",
    colour: "#03a9f4",
    s: Ea(12, 7.2, 4.2) + ti("M4.6 20.6A7.4 6.6 0 0 1 19.4 20.6V20.8H4.6Z", 1.4),
    c: ""
  },
  {
    id: "camera",
    name: "Camera",
    use: "cameras, doorbells",
    colour: "#607d8b",
    s: oa(2.6, 5.4, 13.4, 8.6, 3.4) + ti("M17.8 8.2L21.4 6.4V13L17.8 11.2Z", 1.4) + oa(7.2, 14.6, 2.4, 4.2, 1.2) + oa(3.4, 18.6, 10, 2.6, 1.3),
    c: ei(Ea(6.8, 9.7, 1.4))
  },
  {
    id: "speaker",
    name: "Speaker",
    use: "media players, music",
    colour: "#2196f3",
    s: oa(5, 2.4, 14, 19.2, 4.2),
    c: Ea(12, 14.6, 3.6) + ei(Ea(12, 7.4, 1.5))
  },
  {
    id: "tv",
    name: "TV",
    use: "TVs, displays",
    colour: "#2196f3",
    s: oa(2.4, 3.6, 19.2, 13.4, 3.4) + oa(7.6, 18.8, 8.8, 2.6, 1.3),
    c: Ma(Pi(18.2, 7.2, 2.4, 270, 360))
  },
  {
    id: "vacuum",
    name: "Vacuum",
    use: "robot vacuums",
    colour: "#4caf50",
    s: Ea(12, 12, 9.6),
    c: Ma("M5.6 8.6H18.4") + Ea(12, 14.4, 2.4)
  },
  {
    id: "energy",
    name: "Energy",
    use: "power, energy",
    colour: "#ffc107",
    s: ti("M13.8 2.8L5.6 13.4H11.2L10.2 21.2L18.4 10.6H12.8Z", 1.6),
    c: ""
  },
  {
    id: "sun",
    name: "Sun",
    use: "brightness, solar, weather",
    colour: "#ffc107",
    s: Ea(12, 12, 4.4) + t0(8, 7.4, 9.6),
    c: ""
  },
  {
    id: "alarm",
    name: "Alarm",
    use: "security, alarm panels",
    colour: "#607d8b",
    s: ti("M12 2.8L19.4 5.6V11C19.4 15.8 16.2 19.6 12 21.2C7.8 19.6 4.6 15.8 4.6 11V5.6Z", 1.4),
    c: Ma("M8.6 11.8L11 14.2L15.4 9.6")
  },
  {
    id: "home",
    name: "Home",
    use: "home, areas",
    colour: "#03a9f4",
    s: ti("M3.6 10.6L12 3.4L20.4 10.6V18.8A2.6 2.6 0 0 1 17.8 21.4H6.2A2.6 2.6 0 0 1 3.6 18.8Z", 1.4),
    c: ei(oa(9.8, 14.2, 4.4, 10, 2.2))
  }
];
let o0 = 0;
function n0(o, n = 24, r = `hc${++o0}`) {
  const l = o.c ? `<defs><mask id="${r}" maskUnits="userSpaceOnUse" x="-2" y="-2" width="28" height="28"><rect x="-2" y="-2" width="28" height="28" fill="#fff"/><g fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${o.c.replace(/currentColor/g, "#fff")}</g></mask></defs>` : "";
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="${n}" height="${n}" aria-hidden="true">${l}<g fill="currentColor"${o.c ? ` mask="url(#${r})"` : ""}>${o.s}</g>${o.t ? `<g fill="currentColor">${o.t}</g>` : ""}</svg>`;
}
const $a = {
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
}, Sr = (o) => o < 0 ? 0 : o > 1 ? 1 : o, Rc = (o) => {
  const n = String(o || "#000000").trim().replace("#", ""), r = n.length === 3 ? n.split("").map((l) => l + l).join("") : n;
  return [0, 2, 4].map((l) => parseInt(r.slice(l, l + 2), 16) || 0);
}, i0 = (o) => "#" + o.map((n) => Math.round(Math.max(0, Math.min(255, n))).toString(16).padStart(2, "0")).join(""), Rp = {}, za = (o, n, r) => {
  const l = o + n + r;
  return Rp[l] || (Rp[l] = i0(Rc(o).map((h, b) => h + (Rc(n)[b] - h) * r)));
}, Hp = {}, lc = (o) => Hp[o] || (Hp[o] = Rc(o));
function Uu(o, n) {
  const r = String(o || "");
  return (r === "sunny" || r === "clear-night" ? "clear" : r === "partlycloudy" ? "partly" : r === "fog" ? "fog" : r === "lightning" || r === "lightning-rainy" ? "storm" : r === "snowy" || r === "snowy-rainy" ? "snow" : r === "rainy" || r === "pouring" || r === "hail" ? "rain" : "cloudy") + "/" + (r === "clear-night" || n ? "night" : "day");
}
function r0(o) {
  const n = { clear: [o.skyClearDay, o.skyClearNight], cloudy: [o.skyCloudyDay, o.skyCloudyNight], rain: [o.skyRainDay, o.skyRainNight], snow: [o.skySnowDay, o.skySnowNight], fog: [o.skyFogDay, o.skyFogNight] };
  return n.partly = [za(n.clear[0], n.cloudy[0], 0.12), za(n.clear[1], n.cloudy[1], 0.12)], n.storm = [za(n.rain[0], "#000000", 0.22), za(n.rain[1], "#000000", 0.22)], n;
}
const Hc = [[61, 29, 4.4], [73, 16, 2.9], [79, 57, 3.3], [21, 77, 2.5], [13, 20, 2.3]], Oc = [[29.35, 60.65], [43.04, 60.65], [56.74, 60.65]], Nc = [[30, 64], [44, 61], [58, 64], [37, 74], [51, 74]];
function s0(o, n = $a) {
  const r = { ...$a, ...n }, l = r0(r), h = String(o).split("/"), b = l[h[0]] ? h[0] : "clear", g = h[1] === "night", v = l[b][g ? 1 : 0], A = {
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
], ai = (o, n) => (l0[(n & 7) * 8 + (o & 7)] + 0.5) / 64, c0 = 0, Yu = 1, Zu = 2, Ku = 3, Xu = 4, Mo = 5, Ns = 6, Ii = 7, Ju = 8, Op = (o, n) => n <= 0.6665 && ((o - 0.5) * (o - 0.5) + (n - 0.2877) * (n - 0.2877) <= 0.0824 || (o - 0.25) * (o - 0.25) + (n - 0.416) * (n - 0.416) <= 0.0625 || (o - 0.791) * (o - 0.791) + (n - 0.458) * (n - 0.458) <= 0.0437 || o >= 0.25 && o <= 0.791 && n >= 0.416), d0 = ["...##", "..##.", ".##..", "#####", "..##.", ".##..", ".#..."], p0 = [[7, 0], [0, 13], [5, 13], [2, 24], [11, 9], [6, 9], [9, 0]].map((o) => [o[0] * 13 / 11, o[1] * 28 / 24]), u0 = (o, n, r) => {
  let l = !1;
  for (let h = 0, b = o.length - 1; h < o.length; b = h++) {
    const g = o[h], v = o[b];
    g[1] > r != v[1] > r && n < (v[0] - g[0]) * (r - g[1]) / (v[1] - g[1]) + g[0] && (l = !l);
  }
  return l;
};
function h0(o, { size: n = 90, px: r = 2, oneBit: l = !1, colors: h = $a, ink: b = "#26221e", paper: g = "#fbf9f6", clock: v = 0, idle: A = !1 } = {}) {
  const T = { ...$a, ...h }, _ = Math.sin, L = Math.PI * 2, I = Math.max(6, Math.round(n / r)), k = I / 90, U = A ? Math.floor(v / 100) * 100 : 0, K = A ? _(L * U / 3600) : 0, z = A ? 1.8 * _(L * U / 6400) : 0, N = A ? 0.9 * _(L * U / 4100) : 0, tt = A ? 0.8 * _(L * U / 5200) : 0, at = U / 3400 % 1, ut = A && o.bolt.o > 0.5 && (at < 0.04 || at > 0.08 && at < 0.11), Q = new Array(I * I), W = new Uint8Array(I * I), j = (Y, rt, ct, bt, gt) => {
    ct == null || Y < 0 || rt < 0 || Y >= I || rt >= I || (bt >= 1 || bt > ai(Y + 5, rt + 3)) && (Q[rt * I + Y] = ct, W[rt * I + Y] = gt);
  }, nt = (Y, rt, ct, bt) => {
    for (let gt = Math.max(0, Math.floor(rt - ct) - 1); gt <= Math.min(I - 1, rt + ct + 1); gt++) for (let ot = Math.max(0, Math.floor(Y - ct) - 1); ot <= Math.min(I - 1, Y + ct + 1); ot++) bt(ot, gt, ot + 0.5 - Y, gt + 0.5 - rt);
  }, ht = o.skyStops || [o.sky], Dt = o.skyT || 0;
  for (let Y = 0; Y < I; Y++) {
    const rt = o.night ? Sr(1 - (Y + 0.5) / (I * 0.7)) * 0.85 : Sr(((Y + 0.5) / I - 0.35) / 0.65) * 0.85;
    for (let ct = 0; ct < I; ct++) {
      let bt = ht[0];
      if (ht.length > 1) {
        const gt = Dt * (ht.length - 1), ot = Math.min(ht.length - 2, Math.floor(gt));
        bt = gt - ot > ai(ct, Y) ? ht[ot + 1] : ht[ot];
      }
      rt > ai(ct + 2, Y + 5) && (bt = o.night ? za(bt, "#000000", 0.28) : za(bt, "#ffffff", 0.2)), Q[Y * I + ct] = ut ? za(bt, "#ffffff", 0.25) : bt;
    }
  }
  if (o.sun.o > 0.01) {
    const Y = o.sun.x * k, rt = o.sun.y * k, ct = Math.max(1, o.sun.r * k);
    if (A) {
      const bt = ct * (1.45 + 0.06 * K), gt = za(T.sun, "#ffffff", 0.55);
      if (nt(Y, rt, bt, (ot, O, yt, St) => {
        const Gt = Math.sqrt(yt * yt + St * St);
        Gt > ct && Gt < bt && j(ot, O, gt, 0.26 * (1 - (Gt - ct) / (bt - ct)) * o.sun.o, c0);
      }), o.sun.o > 0.5) {
        const ot = Math.floor(U / 500) % 2, O = Math.max(1, ct * 0.22);
        for (let yt = 0; yt < 8; yt++) if (yt % 2 === ot) for (let St = ct + 1.5; St < ct + 1.5 + O; St += 0.7) j(Math.floor(Y + Math.cos(yt * Math.PI / 4) * St), Math.floor(rt + Math.sin(yt * Math.PI / 4) * St), T.sun, o.sun.o, Ju);
      }
    }
    nt(Y, rt, ct, (bt, gt, ot, O) => {
      if (ot * ot + O * O > ct * ct) return;
      const yt = ((ot * 0.643 + O * 0.766) / ct + 1) / 2;
      j(bt, gt, Sr((yt - 0.62) / 0.38) > ai(bt, gt) ? T.sunEdge : T.sun, o.sun.o, Yu);
    });
  }
  if (Hc.forEach((Y, rt) => {
    const ct = o.stars[rt].o;
    if (ct < 0.01) return;
    const bt = Math.floor(Y[0] * k), gt = Math.floor(Y[1] * k), ot = A ? (Math.floor(U / 300) + rt * 3) % 6 : 0;
    if (ot === 5) return;
    const O = Math.round(Y[2] * k * (ot === 4 ? 0.3 : ot < 2 ? 1 : 0.6));
    j(bt, gt, T.star, ct, Ii);
    for (let yt = 1; yt <= O; yt++) {
      const St = yt === O && O > 1 ? za(T.star, o.sky, 0.5) : T.star;
      j(bt - yt, gt, St, ct, Ii), j(bt + yt, gt, St, ct, Ii), j(bt, gt - yt, St, ct, Ii), j(bt, gt + yt, St, ct, Ii);
    }
  }), o.moon.o > 0.01) {
    const Y = Math.max(1.5, o.moon.d * k * 0.37), rt = o.moon.x * k, ct = o.moon.y * k + (A && tt > 0.4 ? -1 : 0), bt = rt + 0.547 * Y, gt = ct - 0.503 * Y, ot = 0.82 * Y, O = za(T.moon, "#ffffff", 0.6);
    nt(rt, ct, Y, (yt, St, Gt, oe) => {
      if (Gt * Gt + oe * oe > Y * Y) return;
      const je = yt + 0.5 - bt, ga = St + 0.5 - gt;
      je * je + ga * ga <= ot * ot || j(yt, St, Sr((oe + Y) / (2 * Y) * 1.1 - 0.1) > ai(yt, St) ? T.moon : O, o.moon.o, Zu);
    });
  }
  const dt = Math.max(2, Math.round(15.65 * k)), M = Math.max(1, Math.round(5.87 * k * 0.5));
  Oc.forEach((Y, rt) => {
    const ct = o.rain[rt];
    let bt = ct.dy, gt = ct.o;
    if (gt < 0.01) return;
    if (A) {
      const yt = (U / 950 + rt / 3) % 1;
      bt += -5 + yt * 14, gt *= yt < 0.18 ? yt / 0.18 : yt > 0.72 ? (1 - yt) / 0.28 : 1;
    }
    const ot = (Y[0] + 3 + z) * k, O = (Y[1] + bt) * k;
    for (let yt = 0; yt < dt; yt++) for (let St = 0; St < M; St++) j(Math.floor(ot - 0.208 * yt) + St, Math.floor(O) + yt, T.rain, gt, Xu);
  });
  const Ft = Math.max(0, Math.round(7.34 * k / 2.6));
  if (Nc.forEach((Y, rt) => {
    const ct = o.snow[rt];
    let bt = ct.dy, gt = 0, ot = ct.o;
    if (ot < 0.01) return;
    if (A) {
      const St = (U / 3200 + rt / 5) % 1;
      bt += -6 + St * 14, gt = 1.5 * _(L * (St * 1.5 + rt / 5)), ot *= St < 0.2 ? St / 0.2 : St > 0.75 ? (1 - St) / 0.25 : 1;
    }
    const O = Math.floor((Y[0] + 3.67 + gt + z) * k), yt = Math.floor((Y[1] + 3.67 + bt) * k);
    j(O, yt, T.snow, ot, Mo);
    for (let St = 1; St <= Ft; St++)
      j(O - St, yt, T.snow, ot, Mo), j(O + St, yt, T.snow, ot, Mo), j(O, yt - St, T.snow, ot, Mo), j(O, yt + St, T.snow, ot, Mo), Ft > 1 && St < Ft && (j(O - St, yt - St, T.snow, ot, Mo), j(O + St, yt - St, T.snow, ot, Mo), j(O - St, yt + St, T.snow, ot, Mo), j(O + St, yt + St, T.snow, ot, Mo));
  }), o.bolt.o > 0.01)
    if (I >= 30) {
      const Y = 39 + z, rt = 50 + o.bolt.dy;
      for (let ct = Math.floor(rt * k); ct <= (rt + 28) * k; ct++) for (let bt = Math.floor(Y * k); bt <= (Y + 13) * k; bt++)
        u0(p0, (bt + 0.5) / k - Y, (ct + 0.5) / k - rt) && j(bt, ct, T.sun, o.bolt.o, Ns);
    } else {
      const Y = I / 18, rt = 7, ct = 10 + Math.round(o.bolt.dy * 0.2);
      d0.forEach((bt, gt) => bt.split("").forEach((ot, O) => {
        if (ot !== "#") return;
        const yt = Math.floor((rt + O) * Y), St = Math.floor((ct + gt) * Y);
        for (let Gt = St; Gt < Math.max(St + 1, Math.floor((ct + gt + 1) * Y)); Gt++) for (let oe = yt; oe < Math.max(yt + 1, Math.floor((rt + O + 1) * Y)); oe++) j(oe, Gt, T.sun, o.bolt.o, Ns);
      }));
    }
  if (o.cloud.o > 0.01) {
    const Y = Math.max(3, o.cloud.w * k), rt = Y * 0.6665, ct = (o.cloud.x + z) * k - Y / 2, bt = (o.cloud.y + N) * k - rt / 2, gt = za(T.cloudDay, T.cloudNight, Math.round(o.cloud.f * 4) / 4), ot = za(gt, "#000000", 0.16);
    for (let O = Math.max(0, Math.floor(bt) - 1); O <= Math.min(I - 1, bt + rt + 1); O++) for (let yt = Math.max(0, Math.floor(ct) - 1); yt <= Math.min(I - 1, ct + Y + 1); yt++) {
      const St = (yt + 0.5 - ct) / Y, Gt = (O + 0.5 - bt) / Y;
      Op(St, Gt) && j(yt, O, !Op(St, Gt + 1 / Y) || Sr((Gt - 0.42) / 0.25) * 0.8 > ai(yt, O) ? ot : gt, o.cloud.o, Ku);
    }
  }
  return f0(Q, W, I, I, { oneBit: l, ink: b, paper: g, snowInk: !o.night });
}
function f0(o, n, r, l, { oneBit: h, ink: b, paper: g, snowInk: v }) {
  const A = new Uint8ClampedArray(r * l * 4), T = lc(b), _ = lc(g);
  for (let L = 0; L < l; L++) for (let I = 0; I < r; I++) {
    const k = L * r + I, U = n[k];
    if (o[k] == null) continue;
    let K = lc(o[k]);
    if (h) {
      let z;
      U === Xu || U === Ju ? z = !0 : U === Mo ? z = v : U === Ii || U === Ns ? z = !1 : z = Math.round((0.2126 * K[0] + 0.7152 * K[1] + 0.0722 * K[2]) / 255 * 4) / 4 <= ai(I, L), (U === Yu || U === Zu || U === Ku || U === Ns) && (I > 0 && n[k - 1] !== U || I < r - 1 && n[k + 1] !== U || L > 0 && n[k - r] !== U || L < l - 1 && n[k + r] !== U) && (z = !0), K = z ? T : _;
    }
    A[k * 4] = K[0], A[k * 4 + 1] = K[1], A[k * 4 + 2] = K[2], A[k * 4 + 3] = 255;
  }
  return { w: r, h: l, data: A };
}
const tn = (o) => o < 0 ? 0 : o > 1 ? 1 : o, Ic = (o) => {
  const n = String(o || "#000000").trim().replace("#", ""), r = n.length === 3 ? n.split("").map((l) => l + l).join("") : n;
  return [0, 2, 4].map((l) => parseInt(r.slice(l, l + 2), 16) || 0);
}, m0 = (o) => "#" + o.map((n) => Math.round(Math.max(0, Math.min(255, n))).toString(16).padStart(2, "0")).join(""), Np = {}, Ga = (o, n, r) => {
  const l = o + n + r;
  return Np[l] || (Np[l] = m0(Ic(o).map((h, b) => h + (Ic(n)[b] - h) * r)));
}, Ip = {}, Bs = (o) => Ip[o] || (Ip[o] = Ic(o));
function g0(o) {
  const n = { clear: [o.skyClearDay, o.skyClearNight], cloudy: [o.skyCloudyDay, o.skyCloudyNight], rain: [o.skyRainDay, o.skyRainNight], snow: [o.skySnowDay, o.skySnowNight], fog: [o.skyFogDay, o.skyFogNight] };
  return n.partly = [Ga(n.clear[0], n.cloudy[0], 0.12), Ga(n.clear[1], n.cloudy[1], 0.12)], n.storm = [Ga(n.rain[0], "#000000", 0.22), Ga(n.rain[1], "#000000", 0.22)], n;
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
], Jo = (o, n) => (b0[(n & 7) * 8 + (o & 7)] + 0.5) / 64, Qu = 1, th = 2, eh = 3, ah = 4, Fi = 5, Is = 6, Fc = 7, oh = 8, Fp = (o, n) => n <= 0.6665 && ((o - 0.5) * (o - 0.5) + (n - 0.2877) * (n - 0.2877) <= 0.0824 || (o - 0.25) * (o - 0.25) + (n - 0.416) * (n - 0.416) <= 0.0625 || (o - 0.791) * (o - 0.791) + (n - 0.458) * (n - 0.458) <= 0.0437 || o >= 0.25 && o <= 0.791 && n >= 0.416), w0 = (o, n, r) => {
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
    const k = L * r + I, U = n[k];
    if (o[k] == null) continue;
    let K = Bs(o[k]);
    if (h) {
      let z;
      U === ah || U === oh ? z = !0 : U === Fi ? z = v : U === Fc || U === Is ? z = !1 : z = Math.round((0.2126 * K[0] + 0.7152 * K[1] + 0.0722 * K[2]) / 255 * 4) / 4 <= Jo(I, L), (U === Qu || U === th || U === eh || U === Is) && (I > 0 && n[k - 1] !== U || I < r - 1 && n[k + 1] !== U || L > 0 && n[k - r] !== U || L < l - 1 && n[k + r] !== U) && (z = !0), K = z ? T : _;
    }
    A[k * 4] = K[0], A[k * 4 + 1] = K[1], A[k * 4 + 2] = K[2], A[k * 4 + 3] = 255;
  }
  return { w: r, h: l, data: A };
}
const y0 = { clear: 0, partly: 0.35, cloudy: 0.85, fog: 0.9, rain: 1, storm: 1, snow: 0.9 }, x0 = (o) => Uu(o, !1).split("/")[0], cc = (o) => () => {
  o |= 0, o = o + 1831565813 | 0;
  let n = Math.imul(o ^ o >>> 15, 1 | o);
  return n = n + Math.imul(n ^ n >>> 7, 61 | n) ^ n, ((n ^ n >>> 14) >>> 0) / 4294967296;
}, k0 = "M41.0875 21.224C40.4398 17.9648 38.6815 15.0313 36.1125 12.9237C33.5435 10.816 30.3229 9.66488 27 9.66651C21.4608 9.66651 16.65 12.8098 14.2542 17.3907C11.4355 17.6995 8.83007 19.0382 6.93769 21.1499C5.0453 23.2616 3.99919 25.9976 4 28.8332C4 31.8832 5.2116 34.8082 7.36827 36.9649C9.52494 39.1216 12.45 40.3332 15.5 40.3332H40.4167C41.6752 40.3332 42.9213 40.0853 44.084 39.6037C45.2468 39.1221 46.3032 38.4162 47.1931 37.5263C48.083 36.6364 48.7889 35.5799 49.2705 34.4172C49.7521 33.2545 50 32.0083 50 30.7498C50 25.6898 46.0708 21.5882 41.0875 21.224Z", M0 = "M21.0459 6.11182C19.2847 8.44583 18.2402 11.3513 18.2402 14.5005C18.2405 22.199 24.4811 28.4398 32.1797 28.4399C34.9446 28.4399 37.5211 27.634 39.6885 26.2456C38.1734 34.0818 31.2788 40.0005 23 40.0005C13.6113 40.0005 6.00026 32.3891 6 23.0005C6 14.2725 12.5775 7.08102 21.0459 6.11182Z", S0 = "M0 -1L0.2687 -0.2687L1 0L0.2687 0.2687L0 1L-0.2687 0.2687L-1 0L-0.2687 -0.2687Z", _0 = "M7 0L0 13L5 13L2 24L11 9L6 9L9 0Z", C0 = [[7, 0], [0, 13], [5, 13], [2, 24], [11, 9], [6, 9], [9, 0]], A0 = [".##", "##.", ".#.", "#.."];
function nh(o, { width: n, height: r, colors: l, wave: h = 0.38, soft: b = 6, glow: g = 0.6, columns: v = 6 }) {
  const A = { ...$a, dawn: "#e5a77e", ...l }, T = g0(A), _ = n, L = r, I = _ / v, k = I / 2, U = Math.PI * 2, K = o.length ? o : [{ cond: "cloudy", night: !1 }], z = [...Array(v * 2)].map((ut, Q) => {
    const W = K[Math.min(Q, K.length - 1)], j = x0(W.cond), nt = Q % 2 === 1;
    return { cond: W.cond, k: j, night: nt, sky: T[j][nt ? 1 : 0], cover: y0[j] };
  }), N = (ut) => L * (0.5 - h * Math.cos(U * (ut / I - 0.25)));
  return { C: A, S: z, W: _, H: L, cw: I, sw: k, TAU: U, yb: N, side: (ut, Q, W) => {
    const j = (ut ? N(Q) - W : W - N(Q)) / Math.max(3, b * 1.4) + 0.5;
    return j <= 0 ? 0 : j >= 1 ? 1 : j;
  }, glowAt: (ut) => {
    const Q = ((ut / I - 0.25) % 1 + 1) % 1, W = Math.max(0, Math.min(v - 1, Math.round(ut / I - 0.25))), j = Math.max(0, Math.min(v - 1, Math.round(ut / I - 0.75))), nt = 1 - (z[2 * W].cover + z[2 * j + 1].cover) / 2, ht = Math.sin(Math.PI * Math.min(1, Math.max(0, N(ut) / L)));
    return { c: Q < 0.5 ? A.dusk : A.dawn, a: g * (0.2 + 0.8 * nt) * ht * ht };
  }, soft: b, tw: I * 0.3, sy: L / 90 };
}
function ih(o, { clock: n = 0, ambient: r = !1, seed: l = 1 }) {
  const { S: h, sw: b, side: g, C: v, TAU: A, sy: T, H: _ } = o, L = n, I = { stars: [], suns: [], moons: [], clouds: [], drops: [], flakes: [], fogs: [], bolts: [] };
  h.forEach((K, z) => {
    const N = cc(l * 977 + z * 131 + 7), tt = (z + 0.5) * b, at = K.night ? { clear: 9, partly: 5, cloudy: 2, fog: 0, rain: 0, storm: 0, snow: 1 }[K.k] : 0;
    for (let ut = 0; ut < at; ut++) {
      const Q = tt + (N() - 0.5) * b * 1.6, W = (6 + N() * 76) * T, j = N() < 0.35, nt = 1.8 + N() * 1.6, ht = g(!0, Q, W) * (j ? 0.95 : 0.7) * (r ? 0.6 + 0.4 * Math.sin(A * L / 2600 + ut * 1.7 + z) : 1);
      ht >= 0.03 && I.stars.push({ x: Q, y: W, big: j, size: nt, o: ht });
    }
    if (!K.night && (K.k === "clear" || K.k === "partly")) {
      const ut = tt + (N() - 0.5) * b * 0.3, Q = Math.min(15, b * 0.29);
      I.suns.push({ x: ut, y: 32 * T, rad: Q, halo: Q * 2.8 * (r ? 1 + 0.07 * Math.sin(A * L / 3600 + z) : 1) });
    }
    if (K.night && (K.k === "clear" || K.k === "partly")) {
      const ut = Math.min(0.78, b * 0.55 / 34), Q = tt - 23 * ut + (N() - 0.5) * b * 0.2;
      I.moons.push({ x: Q + 23 * ut, y: (4 + (r ? 0.8 * Math.sin(A * L / 5200 + z) : 0)) * T + 23 * ut, d: 46 * ut });
    }
  });
  const k = Math.max(56, Math.min(100, _ * 0.45)), U = Math.max(1, b / (k * 2.4));
  return h.forEach((K, z) => {
    const N = { clear: 0, partly: 1, cloudy: 3, fog: 0, rain: 3, storm: 3, snow: 2 }[K.k];
    if (!N) return;
    const tt = K.k === "partly" ? 1 : Math.round(N * U), at = cc(l * 577 + z * 71 + 3), ut = (z + 0.5) * b, Q = K.k === "rain" || K.k === "storm" || K.night ? v.cloudNight : v.cloudDay, W = K.night ? 0.82 : K.k === "storm" ? 0.75 : 1;
    for (let j = 0; j < tt; j++) {
      const nt = k / 46 * (K.k === "partly" ? 1 : 0.8 + at() * 0.4), ht = ut + (K.k === "partly" ? b * 0.12 : ((j + 0.5) / tt - 0.5) * b * 0.95 + (at() - 0.5) * b * 0.5 / tt), Dt = (K.k === "partly" ? 40 : 6 + at() * 26) * T, dt = r ? 2.5 * Math.sin(A * L / 9e3 + z * 1.3 + j * 2.1) : 0, M = r ? 0.9 * Math.sin(A * L / 6100 + z + j) : 0;
      I.clouds.push({ x: ht - 23 * nt + dt, y: Dt - 15.33 * nt + M, w: 46 * nt, h: 30.66 * nt, fill: Q, o: W * (tt > 1 && j === 0 ? 0.85 : 1) });
    }
  }), h.forEach((K, z) => {
    const N = cc(l * 313 + z * 29 + 11), tt = (z + 0.5) * b, at = K.cond === "pouring" ? 16 : K.cond === "rainy" || K.cond === "hail" ? 9 : K.cond === "lightning-rainy" ? 12 : K.cond === "snowy-rainy" ? 5 : 0;
    for (let Q = 0; Q < at; Q++) {
      let W = tt + (N() - 0.5) * b * 1.05, j = 44 + N() * 36, nt = 1;
      if (r) {
        const Dt = ((j - 44 + L * 0.04) % 36 + 36) % 36;
        W -= 0.21 * (Dt - (j - 44)), j = 44 + Dt, nt = Math.min(1, Dt / 6, (36 - Dt) / 6);
      }
      j *= T;
      const ht = g(K.night, W, j) * nt;
      ht >= 0.05 && I.drops.push({ x: W, y: j, o: ht });
    }
    const ut = K.cond === "snowy" ? 11 : K.cond === "snowy-rainy" ? 6 : 0;
    for (let Q = 0; Q < ut; Q++) {
      let W = tt + (N() - 0.5) * b * 1.05, j = 40 + N() * 44, nt = 1;
      if (r) {
        const Dt = ((j - 40 + L * 9e-3) % 44 + 44) % 44;
        j = 40 + Dt, W += 1.6 * Math.sin(A * L / 2800 + Q * 1.9 + z), nt = Math.min(1, Dt / 6, (44 - Dt) / 6);
      }
      j *= T;
      const ht = g(K.night, W, j) * nt;
      ht >= 0.05 && I.flakes.push({ x: W, y: j, o: ht });
    }
    if (K.k === "fog") {
      const Q = K.night ? "#c8ccd6" : "#ffffff", W = K.night ? 0.28 : 0.62, j = r ? 4 * Math.sin(A * L / 8e3 + z) : 0;
      for (let nt = 0; nt < 4; nt++) I.fogs.push({ x: tt - b * 0.75 + nt % 2 * b * 0.18 + (nt % 2 ? j : -j), y: (30 + nt * 13) * T, w: b * 1.3, c: Q, a: W });
    }
    if (K.k === "storm") {
      const Q = (L / 3400 + z * 0.37) % 1;
      I.bolts.push({ x: tt + (N() - 0.5) * b * 0.3 - 5, y: 36 * T, o: r && !(Q < 0.05 || Q > 0.09 && Q < 0.12) ? 0.8 : 1 });
    }
  }), I;
}
function L0(o, n, r, l, h, b, g, v) {
  const { S: A, C: T, cw: _, yb: L, glowAt: I, soft: k, tw: U, sy: K } = o, z = new Array(r * l), N = new Uint8Array(r * l), tt = new Uint8Array(r * l), at = (Y, rt, ct, bt, gt) => {
    ct == null || Y < 0 || rt < 0 || Y >= r || rt >= l || (bt >= 1 || bt > Jo(Y + 5, rt + 3)) && (z[rt * r + Y] = ct, N[rt * r + Y] = gt);
  }, ut = (Y, rt, ct, bt) => {
    for (let gt = Math.max(0, Math.floor(rt - ct) - 1); gt <= Math.min(l - 1, rt + ct + 1); gt++) for (let ot = Math.max(0, Math.floor(Y - ct) - 1); ot <= Math.min(r - 1, Y + ct + 1); ot++) bt(ot, gt, ot + 0.5 - Y, gt + 0.5 - rt);
  }, Q = (Y, rt, ct) => {
    for (let gt = 0; gt < Y.length - 1; gt++) {
      const ot = (gt + rt) * _;
      if (ct < ot - U / 2) return [Y[gt], Y[gt], 0];
      if (ct <= ot + U / 2) return [Y[gt], Y[gt + 1], (ct - ot + U / 2) / U];
    }
    const bt = Y[Y.length - 1];
    return [bt, bt, 0];
  }, W = A.filter((Y) => !Y.night).map((Y) => Y.sky), j = A.filter((Y) => Y.night).map((Y) => Y.sky), nt = k / b, ht = 16 * K / b;
  for (let Y = 0; Y < r; Y++) {
    const rt = (Y + 0.5) * h, ct = L(rt) / b, bt = Q(W, 0.75, rt), gt = Q(j, 1.25, rt), ot = I(rt);
    for (let O = 0; O < l; O++) {
      const yt = Jo(Y, O), St = O + 0.5 - ct, Gt = (nt > 0.01 ? tn(0.5 + St / nt) : St > 0 ? 1 : 0) > yt;
      let oe = Gt ? bt[2] > yt ? bt[1] : bt[0] : gt[2] > yt ? gt[1] : gt[0];
      (Gt ? tn(((O + 0.5) / l - 0.45) / 0.55) * 0.7 : tn(1 - (O + 0.5) / (l * 0.55)) * 0.7) > Jo(Y + 2, O + 5) && (oe = Gt ? Ga(oe, "#ffffff", 0.18) : Ga(oe, "#000000", 0.25)), Gt && St >= 0 && St < ht && ot.a * 1.3 * (1 - St / ht) > Jo(Y + 6, O + 1) && (oe = ot.c), z[O * r + Y] = oe, tt[O * r + Y] = Gt ? 0 : 1;
    }
  }
  const Dt = Ga(T.sun, "#ffffff", 0.55), dt = Ga(T.moon, "#ffffff", 0.6);
  n.stars.forEach((Y) => {
    const rt = Math.floor(Y.x / h), ct = Math.floor(Y.y / b);
    if (rt < 0 || ct < 0 || rt >= r || ct >= l || !tt[ct * r + rt] || Y.o < 0.15) return;
    const bt = Y.o > 0.45 ? T.star : Ga(T.star, z[ct * r + rt], 0.5), gt = Y.big && Y.o > 0.6 ? Math.floor(Y.size / h) : 0;
    at(rt, ct, bt, 1, Fc);
    for (let ot = 1; ot <= gt; ot++) [[rt - ot, ct], [rt + ot, ct], [rt, ct - ot], [rt, ct + ot]].forEach((O) => {
      O[0] >= 0 && O[1] >= 0 && O[0] < r && O[1] < l && tt[O[1] * r + O[0]] && at(O[0], O[1], bt, 1, Fc);
    });
  }), n.suns.forEach((Y) => {
    const rt = Math.max(1.5, Y.rad / h), ct = Y.x / h, bt = Y.y / b, gt = Y.halo / h * 0.85;
    if (ut(ct, bt, gt, (ot, O, yt, St) => {
      const Gt = Math.sqrt(yt * yt + St * St);
      Gt > rt && Gt < gt && !tt[O * r + ot] && at(ot, O, Dt, 0.3 * (1 - (Gt - rt) / (gt - rt)), 0);
    }), v) {
      const ot = Math.floor(g / 500) % 2, O = Math.max(1, rt * 0.3);
      for (let yt = 0; yt < 8; yt++) if (yt % 2 === ot) for (let St = rt + 1.2; St < rt + 1.2 + O; St += 0.7) at(Math.floor(ct + Math.cos(yt * Math.PI / 4) * St), Math.floor(bt + Math.sin(yt * Math.PI / 4) * St), T.sun, 1, oh);
    }
    ut(ct, bt, rt, (ot, O, yt, St) => {
      yt * yt + St * St <= rt * rt && at(ot, O, tn(((St / rt + 1) / 2 - 0.6) / 0.4) > Jo(ot, O) ? T.sunEdge : T.sun, 1, Qu);
    });
  }), n.moons.forEach((Y) => {
    const rt = Math.max(1.5, Y.d * 0.37 / h), ct = Y.x / h, bt = Y.y / b, gt = ct + 0.547 * rt, ot = bt - 0.503 * rt, O = 0.82 * rt;
    ut(ct, bt, rt, (yt, St, Gt, oe) => {
      if (Gt * Gt + oe * oe > rt * rt) return;
      const je = yt + 0.5 - gt, ga = St + 0.5 - ot;
      je * je + ga * ga > O * O && at(yt, St, tn((oe + rt) / (2 * rt) * 1.1 - 0.1) > Jo(yt, St) ? T.moon : dt, 1, th);
    });
  }), n.clouds.forEach((Y) => {
    const rt = Math.max(3, Y.w / h), ct = rt * 0.6665, bt = Y.x / h, gt = Y.y / b, ot = Ga(Y.fill, "#000000", 0.16);
    for (let O = Math.max(0, Math.floor(gt) - 1); O <= Math.min(l - 1, gt + ct + 1); O++) for (let yt = Math.max(0, Math.floor(bt) - 1); yt <= Math.min(r - 1, bt + rt + 1); yt++) {
      const St = (yt + 0.5 - bt) / rt, Gt = (O + 0.5 - gt) / rt;
      Fp(St, Gt) && at(yt, O, !Fp(St, Gt + 1 / rt) || tn((Gt - 0.42) / 0.25) * 0.8 > Jo(yt, O) ? ot : Y.fill, Y.o, eh);
    }
  }), n.fogs.forEach((Y) => {
    const rt = Math.floor(Y.y / b), ct = Math.max(rt, Math.floor((Y.y + 6 * K) / b) - 1), bt = Math.floor(Y.x / h), gt = Math.floor((Y.x + Y.w) / h);
    for (let ot = rt; ot <= ct; ot++) for (let O = bt; O <= gt; O++) {
      const yt = (O - bt) / Math.max(1, gt - bt);
      at(O, ot, Y.c, Y.a * (yt < 0.25 ? yt / 0.25 : yt > 0.75 ? (1 - yt) / 0.25 : 1), 0);
    }
  });
  const M = Math.max(2, Math.round(9 / b));
  n.drops.forEach((Y) => {
    const rt = Y.x / h, ct = Math.floor(Y.y / b);
    for (let bt = 0; bt < M; bt++) at(Math.floor(rt - 0.208 * bt * b / h), ct + bt, T.rain, Y.o, ah);
  });
  const Ft = Math.max(0, Math.round(4.4 / h / 2.6));
  return n.flakes.forEach((Y) => {
    const rt = Math.floor(Y.x / h), ct = Math.floor(Y.y / b);
    at(rt, ct, T.snow, Y.o, Fi);
    for (let bt = 1; bt <= Ft; bt++)
      at(rt - bt, ct, T.snow, Y.o, Fi), at(rt + bt, ct, T.snow, Y.o, Fi), at(rt, ct - bt, T.snow, Y.o, Fi), at(rt, ct + bt, T.snow, Y.o, Fi);
  }), n.bolts.forEach((Y) => {
    if (h <= 3.5)
      for (let rt = Math.floor(Y.y / b); rt <= (Y.y + 24) / b; rt++) for (let ct = Math.floor(Y.x / h); ct <= (Y.x + 11) / h; ct++)
        w0(C0, (ct + 0.5) * h - Y.x, (rt + 0.5) * b - Y.y) && at(ct, rt, T.sun, 1, Is);
    else {
      const rt = Math.round(Y.x / h), ct = Math.round(Y.y / b);
      A0.forEach((bt, gt) => bt.split("").forEach((ot, O) => {
        ot === "#" && at(rt + O, ct + gt, T.sun, 1, Is);
      }));
    }
  }), { col: z, ids: N };
}
function T0(o, n) {
  const r = n.px, l = Math.max(6, Math.round(n.width / r)), h = Math.max(6, Math.round(n.height / r)), b = n.width / l, g = n.height / h, v = n.ambient ? Math.floor((n.clock || 0) / 100) * 100 : 0, A = (k) => {
    const U = nh(k, n);
    return L0(U, ih(U, { clock: v, ambient: n.ambient, seed: n.seed }), l, h, b, g, v, n.ambient);
  }, T = A(o), _ = n.reveal == null ? 1 : tn(n.reveal);
  let L = T.col, I = T.ids;
  if (_ < 1) {
    const k = n.prev ? A(n.prev) : null, U = _ * (l + 12);
    L = new Array(l * h), I = new Uint8Array(l * h);
    for (let K = 0; K < l * h; K++) {
      const z = K % l, N = K / l | 0;
      (n.reduce ? _ : tn((U - z) / 12)) > Jo(z, N) ? (L[K] = T.col[K], I[K] = T.ids[K]) : k ? (L[K] = k.col[K], I[K] = k.ids[K]) : (L[K] = null, I[K] = 255);
    }
  }
  return v0(L, I, l, h, { oneBit: n.oneBit, ink: n.ink || "#26221e", paper: n.paper || "#fbf9f6", snowInk: !1 });
}
function D0(o, n, r) {
  const l = r.width, h = r.height, b = r.reveal == null ? 1 : tn(r.reveal), g = (I, k) => {
    const U = nh(k, r);
    E0(I, U, ih(U, r));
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
  const { W: l, H: h, S: b, C: g, cw: v, yb: A, glowAt: T, soft: _, tw: L, sy: I } = n, k = o.getTransform().a || 1, U = (M) => {
    o.shadowColor = M ? "rgba(28,18,8,.22)" : "transparent", o.shadowBlur = M ? 4 * k : 0, o.shadowOffsetY = M ? 1.5 * k : 0;
  }, K = (M, Ft) => {
    const Y = Bs(M);
    return "rgba(" + Y[0] + "," + Y[1] + "," + Y[2] + "," + Math.max(0, Math.min(1, Ft)).toFixed(3) + ")";
  }, z = (M, Ft) => {
    const Y = o.createLinearGradient(0, 0, l, 0);
    Y.addColorStop(0, M[0]);
    for (let rt = 0; rt < M.length - 1; rt++) {
      const ct = (rt + Ft) * v, bt = (ct - L / 2) / l, gt = (ct + L / 2) / l;
      bt > 0 && bt < 1 && Y.addColorStop(bt, M[rt]), gt > 0 && gt < 1 && Y.addColorStop(gt, M[rt + 1]);
    }
    return Y.addColorStop(1, M[M.length - 1]), Y;
  }, N = Math.max(24, Math.ceil(l / 4)), tt = (M, Ft) => {
    o.beginPath();
    for (let Y = 0; Y <= N; Y++) {
      const rt = l * Y / N, ct = M == null ? 0 : A(rt) + M;
      Y ? o.lineTo(rt, ct) : o.moveTo(rt, ct);
    }
    for (let Y = N; Y >= 0; Y--) {
      const rt = l * Y / N;
      o.lineTo(rt, A(rt) + Ft);
    }
    o.closePath(), o.fill();
  };
  o.save(), o.fillStyle = z(b.filter((M) => !M.night).map((M) => M.sky), 0.75), o.fillRect(0, 0, l, h);
  const at = o.createLinearGradient(0, 0, l, 0);
  for (let M = 0; M <= 64; M++) {
    const Ft = T(l * M / 64);
    at.addColorStop(M / 64, K(Ft.c, Math.min(1, Ft.a)));
  }
  o.fillStyle = at;
  for (let M = 0; M < 8; M++)
    o.globalAlpha = 1 - M / 8, tt(M * 2 * I, (M + 1) * 2 * I);
  o.fillStyle = z(b.filter((M) => M.night).map((M) => M.sky), 1.25);
  const ut = Math.max(0.5, _), Q = 6;
  o.globalAlpha = 1, tt(null, -ut);
  for (let M = 0; M < Q; M++)
    o.globalAlpha = 1 - (M + 0.5) / Q, tt(-ut + 2 * ut * M / Q, -ut + 2 * ut * (M + 1) / Q);
  o.globalAlpha = 1;
  const W = new Path2D(S0), j = new Path2D(M0), nt = new Path2D(k0), ht = new Path2D(_0);
  o.fillStyle = g.star, r.stars.forEach((M) => {
    o.globalAlpha = M.o, M.big ? (o.save(), o.translate(M.x, M.y), o.scale(M.size, M.size), o.fill(W), o.restore()) : (o.beginPath(), o.arc(M.x, M.y, 0.8, 0, Math.PI * 2), o.fill());
  }), o.globalAlpha = 1;
  const Dt = Ga(g.sun, "#ffffff", 0.55);
  r.suns.forEach((M) => {
    const Ft = o.createRadialGradient(M.x, M.y, 0, M.x, M.y, M.halo);
    Ft.addColorStop(0, K(Dt, 0.42)), Ft.addColorStop(0.7, K(Dt, 0)), o.fillStyle = Ft, o.beginPath(), o.arc(M.x, M.y, M.halo, 0, Math.PI * 2), o.fill();
    const Y = o.createLinearGradient(0, M.y - M.rad, 0, M.y + M.rad);
    Y.addColorStop(0.6, g.sun), Y.addColorStop(1, g.sunEdge), o.fillStyle = Y, U(!0), o.beginPath(), o.arc(M.x, M.y, M.rad, 0, Math.PI * 2), o.fill(), U(!1);
  });
  const dt = Ga(g.moon, "#ffffff", 0.6);
  r.moons.forEach((M) => {
    o.save(), o.translate(M.x - M.d / 2, M.y - M.d / 2), o.scale(M.d / 46, M.d / 46);
    const Ft = o.createLinearGradient(0, 6, 0, 40);
    Ft.addColorStop(0, dt), Ft.addColorStop(1, g.moon), o.fillStyle = Ft, U(!0), o.fill(j), U(!1), o.restore();
  }), r.clouds.forEach((M) => {
    o.save(), o.globalAlpha = M.o, o.translate(M.x, M.y), o.scale(M.w / 46, M.h / 30.66), o.translate(-4, -9.67), o.fillStyle = M.fill, U(!0), o.fill(nt), U(!1), o.restore();
  }), r.fogs.forEach((M) => {
    const Ft = o.createLinearGradient(M.x, 0, M.x + M.w, 0);
    Ft.addColorStop(0, K(M.c, 0)), Ft.addColorStop(0.25, K(M.c, M.a)), Ft.addColorStop(0.75, K(M.c, M.a)), Ft.addColorStop(1, K(M.c, 0)), o.fillStyle = Ft, o.fillRect(M.x, M.y, M.w, 6 * I);
  }), o.fillStyle = g.rain, r.drops.forEach((M) => {
    o.save(), o.globalAlpha = M.o, o.translate(M.x, M.y), o.rotate(12 * Math.PI / 180), o.fillRect(-1.5, 0, 3, 9), o.restore();
  }), o.fillStyle = g.snow, r.flakes.forEach((M) => {
    o.globalAlpha = M.o, o.beginPath(), o.arc(M.x, M.y, 2.2, 0, Math.PI * 2), o.fill();
  }), o.fillStyle = g.sun, r.bolts.forEach((M) => {
    o.save(), o.globalAlpha = M.o, o.translate(M.x, M.y), o.fill(ht), o.restore();
  }), o.restore();
}
const B0 = (o) => o === "sunny" ? "clear" : o === "clear-night" ? "night" : o === "partlycloudy" ? "partly" : ["rainy", "pouring", "lightning", "lightning-rainy", "hail"].includes(o) ? "rain" : ["snowy", "snowy-rainy"].includes(o) ? "snow" : "cloudy", Ri = { s: "M41.0875 21.224C40.4398 17.9648 38.6815 15.0313 36.1125 12.9237C33.5435 10.816 30.3229 9.66488 27 9.66651C21.4608 9.66651 16.65 12.8098 14.2542 17.3907C11.4355 17.6995 8.83007 19.0382 6.93769 21.1499C5.0453 23.2616 3.99919 25.9976 4 28.8332C4 31.8832 5.2116 34.8082 7.36827 36.9649C9.52494 39.1216 12.45 40.3332 15.5 40.3332H40.4167C41.6752 40.3332 42.9213 40.0853 44.084 39.6037C45.2468 39.1221 46.3032 38.4162 47.1931 37.5263C48.083 36.6364 48.7889 35.5799 49.2705 34.4172C49.7521 33.2545 50 32.0083 50 30.7498C50 25.6898 46.0708 21.5882 41.0875 21.224Z", sp: "M41.025 27.045C40.5181 24.4943 39.142 22.1985 37.1315 20.5491C35.121 18.8996 32.6005 17.9987 30 18C25.665 18 21.9 20.46 20.025 24.045C17.8191 24.2867 15.7801 25.3344 14.2991 26.987C12.8181 28.6396 11.9994 30.7809 12 33C12 35.3869 12.9482 37.6761 14.636 39.364C16.3239 41.0518 18.6131 42 21 42H40.5C41.4849 42 42.4602 41.806 43.3701 41.4291C44.2801 41.0522 45.1069 40.4997 45.8033 39.8033C46.4997 39.1069 47.0522 38.2801 47.4291 37.3701C47.806 36.4602 48 35.4849 48 34.5C48 30.54 44.925 27.33 41.025 27.045Z", lp: "M70.8016 48.008C69.9751 43.8493 67.7316 40.1062 64.4536 37.4168C61.1755 34.7275 57.0661 33.2587 52.8261 33.2607C45.7581 33.2607 39.6196 37.2716 36.5625 43.1167C32.9659 43.5108 29.6414 45.219 27.2267 47.9135C24.8121 50.608 23.4772 54.0991 23.4783 57.7173C23.4783 61.609 25.0243 65.3414 27.7761 68.0933C30.528 70.8452 34.2604 72.3912 38.1522 72.3912H69.9456C71.5515 72.3912 73.1416 72.0749 74.6252 71.4604C76.1088 70.8458 77.4568 69.9451 78.5923 68.8096C79.7278 67.6741 80.6286 66.3261 81.2431 64.8425C81.8576 63.3589 82.1739 61.7688 82.1739 60.1629C82.1739 53.7064 77.1603 48.4727 70.8016 48.008Z", lc: "M65.3723 37.5398C64.4356 32.8266 61.8929 28.5843 58.1778 25.5364C54.4627 22.4885 49.8054 20.8238 45 20.8262C36.9897 20.8262 30.0326 25.3718 26.5679 31.9963C22.4918 32.4429 18.724 34.3788 15.9874 37.4326C13.2508 40.4864 11.738 44.443 11.7391 48.5436C11.7391 52.9542 13.4913 57.1842 16.6101 60.3031C19.7289 63.4219 23.9589 65.174 28.3696 65.174H64.4022C66.2221 65.174 68.0243 64.8155 69.7057 64.1191C71.3871 63.4226 72.9149 62.4018 74.2018 61.1149C75.4887 59.828 76.5095 58.3002 77.2059 56.6188C77.9024 54.9374 78.2609 53.1353 78.2609 51.3153C78.2609 43.9979 72.5788 38.0664 65.3723 37.5398Z", lr: "M62.9755 28.4431C62.149 24.2844 59.9055 20.5412 56.6275 17.8519C53.3494 15.1626 49.24 13.6937 45 13.6958C37.9321 13.6958 31.7935 17.7067 28.7364 23.5518C25.1398 23.9459 21.8153 25.654 19.4006 28.3485C16.986 31.043 15.6511 34.5342 15.6522 38.1523C15.6522 42.0441 17.1982 45.7765 19.9501 48.5284C22.7019 51.2802 26.4343 52.8262 30.3261 52.8262H62.1196C63.7254 52.8262 65.3155 52.5099 66.7991 51.8954C68.2827 51.2809 69.6307 50.3802 70.7662 49.2447C71.9017 48.1092 72.8025 46.7611 73.417 45.2775C74.0315 43.7939 74.3478 42.2038 74.3478 40.598C74.3478 34.1415 69.3342 28.9078 62.9755 28.4431Z" }, vs = {
  s: ["M21.0459 6.11182C19.2847 8.44583 18.2402 11.3513 18.2402 14.5005C18.2405 22.199 24.4811 28.4398 32.1797 28.4399C34.9446 28.4399 37.5211 27.634 39.6885 26.2456C38.1734 34.0818 31.2788 40.0005 23 40.0005C13.6113 40.0005 6.00026 32.3891 6 23.0005C6 14.2725 12.5775 7.08102 21.0459 6.11182Z", 6.11, 40],
  l: ["M41.1747 11.959C37.7298 16.5251 35.6875 22.2086 35.6874 28.3691C35.6874 43.4321 47.8979 55.6435 62.9608 55.6436C68.3701 55.6436 73.411 54.0676 77.6512 51.3516C74.6865 66.6826 61.197 78.2607 44.9999 78.2607C26.6305 78.2607 11.7391 63.3694 11.7391 45C11.7392 27.9244 24.6071 13.8562 41.1747 11.959Z", 11.96, 78.26],
  sp: ["M16.6201 5.0791C15.3771 6.72655 14.6397 8.7772 14.6396 11C14.6396 16.4345 19.046 20.8398 24.4805 20.8398C26.4326 20.8398 28.2502 20.2686 29.7803 19.2881C28.7119 24.821 23.8449 29 18 29C11.3726 29 6 23.6274 6 17C6 10.8393 10.6426 5.76349 16.6201 5.0791Z", 5.08, 29],
  lp: ["M32.5175 9.93848C30.0859 13.1616 28.6435 17.1729 28.6434 21.5215C28.6434 32.1541 37.2628 40.7733 47.8954 40.7734C51.7136 40.7734 55.2724 39.6622 58.2655 37.7451C56.1724 48.5666 46.6506 56.7391 35.2177 56.7393C22.251 56.7393 11.7391 46.2274 11.7391 33.2607C11.7393 21.2073 20.8226 11.2776 32.5175 9.93848Z", 9.94, 56.74]
}, dc = (o, n) => '<path class="' + n + '" d="' + o + '"/>', P0 = (o, n) => ' style="animation-delay:-' + Math.round(o * 137 % n) + 'ms"', Va = (o, n, r, l) => {
  const h = r * 0.2687;
  return '<path class="wbTwinkle" fill="#fff"' + (l < 1 ? ' opacity="' + l + '"' : "") + P0(o, 2400) + ' d="M' + o + " " + (n - r) + "L" + (o + h) + " " + (n - h) + "L" + (o + r) + " " + n + "L" + (o + h) + " " + (n + h) + "L" + o + " " + (n + r) + "L" + (o - h) + " " + (n + h) + "L" + (o - r) + " " + n + "L" + (o - h) + " " + (n - h) + 'Z"/>';
}, qp = ([o, n, r], l) => '<path class="wbMoonPath" d="' + o + '" fill="url(#' + l + ')"/><defs><linearGradient id="' + l + '" x1="0" y1="' + n + '" x2="0" y2="' + r + '" gradientUnits="userSpaceOnUse"><stop stop-color="#FFF4C7"/><stop offset="1" stop-color="#F2C95E"/></linearGradient></defs>', R0 = (o, n) => n ? '<circle class="wbSunDisc" cx="45" cy="45" r="33.26" fill="url(#' + o + ')"/><defs><linearGradient id="' + o + '" x1="12" y1="8.5" x2="67" y2="73.5" gradientUnits="userSpaceOnUse"><stop offset=".653" stop-color="#FFE100"/><stop offset="1" stop-color="#F2C159"/></linearGradient></defs>' : '<circle class="wbSunDisc" cx="23" cy="23" r="17" fill="url(#' + o + ')"/><defs><linearGradient id="' + o + '" x1="23" y1="6" x2="23" y2="40" gradientUnits="userSpaceOnUse"><stop offset=".606" stop-color="#FFE100"/><stop offset="1" stop-color="#FFAA00"/></linearGradient></defs>', H0 = (o) => (o ? ["29.35", "43.04", "56.74"].map((n, r) => '<g class="wbDrop" style="animation-delay:-' + r * 317 + 'ms"><rect class="wbAccent" x="' + n + '" y="60.65" width="5.87" height="15.65" rx="2.93" transform="rotate(12 ' + n + ' 60.65)"/></g>') : [19, 26, 33].map((n, r) => '<g class="wbDrop" style="animation-delay:-' + r * 317 + 'ms"><rect class="wbAccent" width="3.03" height="9.41" rx="1.51" transform="matrix(0.9698 0.244 -0.1768 0.9843 ' + n + ' 38)"/></g>')).join(""), O0 = (o) => (o ? [[33.67, 67.67], [47.67, 64.67], [61.67, 67.67], [40.67, 77.67], [54.67, 77.67]] : [[21.2, 42.2], [29.2, 40.2], [37.2, 42.2], [25.2, 48.2], [33.2, 48.2]]).map(([n, r], l) => '<circle class="wbFlake" style="animation-delay:-' + l * 640 + 'ms" cx="' + n + '" cy="' + r + '" r="' + (o ? 3.67 : 2.2) + '" fill="#fff"/>').join("");
function N0(o, n, r, l) {
  const h = (b) => '<g filter="url(#' + l + '-sh)">' + b + "</g>";
  return o === "clear" ? n ? h(qp(r ? vs.l : vs.s, l)) + (r ? Va(70, 20, 5.83, 1) + Va(78.33, 41.67, 3.75, 0.8) + Va(60, 71.67, 3.33, 0.6) : Va(42, 12, 3.5, 1) + Va(47, 25, 2.25, 0.8) + Va(36, 43, 2, 0.6)) : h(R0(l, r)) : o === "partly" ? h(n ? qp(r ? vs.lp : vs.sp, l) : r ? '<circle class="wbSunDisc" cx="35.22" cy="33.26" r="23.48" fill="#FFE100"/>' : '<circle class="wbSunDisc" cx="18" cy="17" r="12" fill="#FFE100"/>') + h(dc(r ? Ri.lp : Ri.sp, n ? "wbCloudLight" : "wbBright")) + (n ? r ? Va(73.33, 16.67, 4.17, 0.9) : Va(44, 10, 2.5, 0.9) : "") : o === "cloudy" ? h(dc(r ? Ri.lc : Ri.s, n ? "wbCloudLight" : "wbBright")) + (n ? r ? Va(15, 15, 3.75, 0.8) + Va(76.67, 13.33, 2.92, 0.6) : Va(9, 9, 2.25, 0.8) + Va(46, 8, 1.75, 0.6) : "") : h(dc(r ? Ri.lr : Ri.s, "wbCloudLight")) + (o === "rain" ? H0(r) : O0(r));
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
], ys = (o, n) => (F0[n % 8 * 8 + o % 8] + 0.5) / 64, so = (o) => [parseInt(o.slice(1, 3), 16), parseInt(o.slice(3, 5), 16), parseInt(o.slice(5, 7), 16)], la = (o, n, r) => [Math.round(o[0] + (n[0] - o[0]) * r), Math.round(o[1] + (n[1] - o[1]) * r), Math.round(o[2] + (n[2] - o[2]) * r)], _r = (o) => o < 0 ? 0 : o > 1 ? 1 : o, Wp = (o, n) => {
  let r = o * 374761393 + n * 668265263 ^ 1540483477;
  return r = Math.imul(r ^ r >>> 13, 1274126177), ((r ^ r >>> 16) >>> 0) / 4294967296;
}, ni = [255, 255, 255], ha = so("#26221e"), Vp = so("#0288d1"), q0 = so("#01579b"), pc = so($a.cloudDay), uc = so($a.cloudNight), xs = so($a.dusk), hc = so($a.sunEdge), W0 = so($a.sun), V0 = 10, jp = 0.3, en = 56, sh = 21;
function j0(o) {
  const n = Array.from({ length: sh }, () => new Array(en).fill(void 0)), r = (g, v, A) => {
    n[v][g] = A;
  }, l = la(xs, ha, 0.35), h = la(ha, ni, 0.22);
  for (let g = 0; g <= 6; g++) {
    const v = g < 2 ? en - 2 : en - 1;
    for (let A = 6 - g; A <= v; A++) r(A, g, g < 2 ? l : g === 6 ? h : ha);
  }
  const b = [xs, hc, uc, so($a.skyRainDay), la(xs, ha, 0.2), la(o, ha, 0.35)];
  [2, 3, 2, 3, 3].forEach((g, v) => {
    const A = 9 + v * 6;
    for (let T = 0; T < g; T++) {
      const _ = b[(v * 2 + T * 3) % b.length];
      for (let L = A; L < A + 5; L++)
        r(L, 7 + T * 2, la(_, ha, 0.12)), r(L, 8 + T * 2, T === g - 1 ? la(_, ni, 0.3) : _);
      r(A + 5, 7 + T * 2, ha), r(A + 5, 8 + T * 2, ha);
    }
  });
  for (let g = 7; g <= 12; g++) r(5, g, ha);
  r(5, 13, hc);
  for (let g = 7; g <= 14; g++) for (let v = 42; v <= 51; v++) r(v, g, v === 51 ? uc : pc);
  for (let g = 43; g <= 50; g += 2)
    r(g, 12, ha), r(g, 9, la(ha, pc, 0.4));
  for (let g = 40; g <= 53; g++) r(g, 14, g === 40 || g === 53 ? uc : pc);
  for (let g = 15; g <= 18; g++) for (let v = 46; v <= 49; v++) r(v, g, g === 18 ? ha : g === 16 ? hc : xs);
  for (let g = 15; g <= 19; g++) r(44, g, ha);
  return r(44, 20, W0), n;
}
function z0(o, n, r, l) {
  const h = Math.max(1, Math.round(o)), b = Math.max(1, Math.round(n)), g = new Uint8ClampedArray(h * b * 4), v = so(l.skyClearDay), A = so(l.skyFogDay), T = j0(v), _ = Math.round(b * 0.55), L = _r(1 - Math.log(r / jp) / Math.log(V0 / jp)), I = la(v, A, L), k = (N) => _r((N - 0.1) / 0.9), U = _r((1 - Math.exp(-2 / r) - 0.2) / 0.8), K = Math.round(h / 2 - en / 2), z = _ + 3;
  for (let N = 0; N < b; N++) {
    const tt = z - 1 - N, at = N - z;
    for (let ut = 0; ut < h; ut++) {
      const Q = ut - K;
      let W, j;
      const nt = tt >= 0 && tt < sh && Q >= 0 && Q < en ? T[tt][Q] : void 0;
      if (nt)
        W = nt, j = U;
      else if (tt >= 0 && tt <= 1 && Q >= 4 - tt && Q <= 5 - tt)
        W = la(ni, Vp, 0.15), j = U;
      else if (N < _) {
        const dt = _r(((N + 0.5) / _ - 0.15) / 0.85) * 3, M = Math.min(3, Math.floor(dt + ys(ut + 2, N + 5)));
        W = la(I, ni, M * 0.1), j = L * 0.95;
      } else {
        const dt = (N - _ + 0.5) / (b - _), M = Math.min(1.5, 6e-3 / (dt * dt)), Ft = _r(dt * 1.4) * 3, Y = Math.min(3, Math.floor(Ft + ys(ut + 1, N + 6)));
        W = la(Vp, q0, Y / 3);
        const rt = 1 + Math.round(dt * 7), ct = Math.floor(ut / (rt * 3)), bt = 0.06 + 0.16 * dt, gt = ut % (rt * 3) < rt;
        gt && Wp(ct, N) < bt ? W = la(W, ni, 0.18 + 0.1 * (1 - dt)) : gt && dt > 0.5 && Wp(ct, N - 1) < bt && (W = la(W, ha, 0.12)), j = k(1 - Math.exp(-M / r)), at === 0 && Q >= 3 && Q <= 8 ? (W = la(W, ni, Q < 6 ? 0.8 : 0.45), j = U) : at >= 0 && at <= 2 && Q >= en && Q < en + 40 ? ((1 - (Q - en) / 40) * (at === 1 ? 0.9 : 0.5) > ys(ut, N + 3) && (W = la(W, ni, 0.5)), j = U) : at === 0 && Q >= 6 && Q < en && (W = la(W, ha, Q % 2 === 0 ? 0.35 : 0.2), j = U);
      }
      const ht = j > ys(ut, N) ? A : W, Dt = (N * h + ut) * 4;
      g[Dt] = ht[0], g[Dt + 1] = ht[1], g[Dt + 2] = ht[2], g[Dt + 3] = 255;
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
}, Ne = { standard: "cubic-bezier(.2,0,0,1)", land: "cubic-bezier(.34,1.46,.64,1)", spring: "cubic-bezier(.2,1.2,.4,1)", soft: "cubic-bezier(.4,0,.2,1)", exit: "cubic-bezier(.4,0,1,1)" }, $e = () => {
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
    var N, tt;
    const L = _.pointerType === "touch" || $e() ? null : (tt = (N = _.target).closest) == null ? void 0 : tt.call(N, fc);
    if (r && r !== L && l(r), r = L, !L || L.disabled) return;
    const I = Oe.pivot, k = L.getBoundingClientRect(), U = (_.clientX - k.left) / k.width, K = (_.clientY - k.top) / k.height, z = 1;
    L.classList.add("mvPv", "mvMoving", "mvLit"), L.style.setProperty("--pv-persp", I.persp / Ps(Math.max(L.offsetWidth, L.offsetHeight)) + "px"), L.style.setProperty("--ry", (z * (U - 0.5) * 2 * I.tilt * Ps(L.offsetWidth)).toFixed(3) + "deg"), L.style.setProperty("--rx", (z * -(K - 0.5) * 2 * I.tilt * Ps(L.offsetHeight)).toFixed(3) + "deg"), L.style.setProperty("--mx", (U * 100).toFixed(1) + "%"), L.style.setProperty("--my", (K * 100).toFixed(1) + "%"), L._down || L.style.setProperty("--sc", mc(L, I.lift));
  }, { passive: !0 }), o.addEventListener("pointerout", (_) => {
    r && !r.contains(_.relatedTarget) && (l(r), r = null);
  }), o.addEventListener("pointerdown", (_) => {
    var I, k;
    const L = $e() ? null : (k = (I = _.target).closest) == null ? void 0 : k.call(I, fc);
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
    const k = _.getBoundingClientRect(), U = k.width / 2, K = k.height / 2, z = L.clientX - k.left - U, N = L.clientY - k.top - K, tt = z ? U / Math.abs(z) : 1 / 0, at = N ? K / Math.abs(N) : 1 / 0, ut = Math.min(Math.max(1 / Math.min(tt, at), 0), 1);
    let Q = Math.atan2(N, z) * 180 / Math.PI + 90;
    Q < 0 && (Q += 360);
    const W = I ? 100 : ut * 100;
    _.style.setProperty("--edge-proximity", W.toFixed(3)), _.style.setProperty("--cursor-angle", Q.toFixed(3) + "deg"), _.classList.toggle("mvLitEdge", I || W >= Oe.outline.lightAt);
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
      I.addedNodes.forEach((U) => {
        U.nodeType === 1 && U.classList.contains("tfMoreBackdrop") && !U.hidden && zp(U);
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
  if ($e() || o._warp) return;
  const n = Oe.warp, r = n.amount / 100, l = o.firstElementChild;
  if (!l) return;
  const h = { squash: { scale: 1 + 0.35 * r + " " + (1 - 0.55 * r) }, pinch: { scale: String(1 - 0.5 * r) }, twist: { rotate: 140 * r + "deg", scale: String(1 - 0.35 * r) }, flip: { rotate: "y 90deg" } }[n.style], b = "blur(" + 2 * r + "px)", g = o.getRootNode(), v = lh(o), A = (k = v.dataset) == null ? void 0 : k.k, T = ch(o, v), _ = o.getAttribute("aria-pressed") + "|" + o.dataset.act;
  o._warp = 1;
  const L = l.animate([{ scale: "1", rotate: "none", filter: "blur(0px)" }, { ...h, filter: b }], { duration: n.win, easing: Ne.exit, fill: "forwards" }), I = performance.now();
  L.finished.then(() => {
    const U = () => {
      var ut, Q;
      const K = A ? v.isConnected ? v : (ut = g.querySelector) == null ? void 0 : ut.call(g, '[data-k="' + CSS.escape(A) + '"]') : v, z = K && dh(K, T);
      if (z === o && o.getAttribute("aria-pressed") + "|" + o.dataset.act === _ && performance.now() - I < 420) {
        requestAnimationFrame(U);
        return;
      }
      (((Q = z == null ? void 0 : z.matches) != null && Q.call(z, "button.tfIcon") ? z : o).firstElementChild || l).animate([{ ...h, filter: b }, { scale: "1", rotate: "none", filter: "blur(0px)" }], { duration: n.wout, easing: Ne[n.ease] }), L.cancel(), o._warp = 0;
    };
    U();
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
  if ($e() || !(n != null && n.getTotalLength)) return;
  const l = Oe.graphs, h = n.getTotalLength();
  n.animate([{ strokeDasharray: h, strokeDashoffset: h }, { strokeDasharray: h, strokeDashoffset: 0 }], { duration: l.draw, easing: Ne.standard }), [...r].forEach((b, g) => b.animate([{ opacity: 0 }, { opacity: 1 }], { duration: l.draw * 0.6, delay: l.draw * 0.3 + g * 12, easing: Ne.standard, fill: "backwards" }));
}
function Rs(o, n, r, l, h) {
  if (o.getAnimations().forEach((_) => _.cancel()), o.style.left = l + "px", o.style.width = h + "px", $e() || n === l && r === h) return;
  const b = Oe.tabs, g = b.stretch / 100, v = (_, L) => ({ left: _ + "px", width: L + "px" }), T = l > n ? v(n + (l - n) * (0.15 * (1 - g)), l + h - (n + (l - n) * (0.15 * (1 - g)))) : v(l, n + r - l - (n - l) * (0.15 * (1 - g)));
  o.animate([v(n, r), { offset: 0.5, ...T }, v(l, h)], { duration: b.dur, easing: Ne.standard });
}
function e1(o) {
  const n = ":is(.themeChoice,.wbSegments,.tfHeightTabs,.hcSeg,.tfSeg)", r = (h) => h.querySelector(':scope>[aria-pressed="true"],:scope>[aria-checked="true"],:scope>.active'), l = (h, b) => b ? [...h.children].indexOf(b) : -1;
  o.addEventListener("click", (h) => {
    var tt, at, ut;
    const b = (at = (tt = h.target).closest) == null ? void 0 : at.call(tt, n + ">button"), g = b == null ? void 0 : b.parentElement;
    if (!g || $e() || b.disabled) return;
    const v = r(g);
    if (!v || v === b) return;
    const A = l(g, v), T = g.getBoundingClientRect(), _ = v.getBoundingClientRect(), L = getComputedStyle(v).borderRadius, I = g.getRootNode(), k = lh(g), U = (ut = k.dataset) == null ? void 0 : ut.k, K = ch(g, k), z = performance.now(), N = () => {
      var M, Ft, Y;
      const Q = U && !k.isConnected ? (M = I.querySelector) == null ? void 0 : M.call(I, '[data-k="' + CSS.escape(U) + '"]') : k, W = Q && dh(Q, K), j = (Ft = W == null ? void 0 : W.matches) != null && Ft.call(W, n) ? r(W) : null;
      if (!j || l(W, j) === A) {
        performance.now() - z < 700 && requestAnimationFrame(N);
        return;
      }
      const nt = W.getBoundingClientRect(), ht = j.getBoundingClientRect(), Dt = getComputedStyle(j);
      (Y = W.querySelector(":scope>.mvSegInd")) == null || Y.remove();
      const dt = document.createElement("span");
      dt.className = "mvSegInd", dt.style.cssText = "top:" + (ht.top - nt.top - W.clientTop) + "px;height:" + ht.height + "px;border-radius:" + L + ";background:" + Dt.backgroundColor + ";box-shadow:" + Dt.boxShadow, getComputedStyle(W).position === "static" && (W.style.position = "relative"), W.prepend(dt), W.classList.add("mvSegMoving"), Rs(dt, _.left - T.left - W.clientLeft, _.width, ht.left - nt.left - W.clientLeft, ht.width), clearTimeout(W._seg), W._seg = setTimeout(() => {
        dt.remove(), W.classList.remove("mvSegMoving");
      }, Oe.tabs.dur + 20);
    };
    requestAnimationFrame(N);
  }, !0);
}
const fh = (o) => getComputedStyle(o).placeItems.startsWith("end");
function zp(o) {
  const n = o.firstElementChild;
  if ($e() || !n || n.classList.contains("still")) return;
  const r = Oe.dialog;
  o.animate([{ opacity: 0, backdropFilter: "blur(0px)" }, { opacity: 1, backdropFilter: "blur(" + r.blur + "px)" }], { duration: r.open, easing: Ne.standard }), n.style.animation = "none", n.animate(fh(o) ? [{ transform: "translateY(100%)" }, { transform: "none" }] : [{ opacity: 0, transform: "scale(" + r.from / 100 + ")" }, { opacity: 1, transform: "none" }], { duration: r.open, easing: Ne[r.ease] }), [...(n.classList.contains("tfMorePair") && n.querySelector(".tfMore") || n).children].forEach((h, b) => h.animate([{ opacity: 0 }, { opacity: 1 }], { duration: r.open * 0.6, delay: r.open * 0.35 + b * 40, easing: Ne.standard, fill: "backwards" }));
}
function a1(o, n) {
  const r = o == null ? void 0 : o.firstElementChild;
  if ($e() || !r || o.hidden || o._closing) {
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
  if ($e()) return;
  const n = Oe.confirm;
  o.animate([{ opacity: 0, translate: "0 18px" }, { opacity: 1, translate: "0 0" }], { duration: n.dur, easing: Ne.spring });
  const r = o.querySelector(".mvTick path");
  r && n.draw && r.animate([{ strokeDasharray: "1", strokeDashoffset: "1" }, { strokeDasharray: "1", strokeDashoffset: "0" }], { duration: 420, delay: n.dur * 0.5, easing: Ne.standard, fill: "backwards" });
}
const gc = (o, n, r, l, h = 1) => (o + n * r * h) * Math.pow(l, h);
function bc(o) {
  const n = Oe.drag.squash / 100;
  !o || $e() || !n || o.animate([{ transform: "scale(" + (1 + n * 0.4) + "," + (1 - n) + ")" }, { transform: "scale(" + (1 - n * 0.1) + "," + (1 + n * 0.24) + ")" }, { transform: "none" }], { duration: 340, easing: "ease-out" });
}
function Gp(o) {
  if (!o || $e()) return;
  const n = Oe.expand;
  [...o.children].slice(1).forEach((r, l) => r.animate([{ opacity: 0, transform: "translateY(6px)" }, { opacity: 1, transform: "none" }], { duration: 260, delay: n.delay + l * n.stagger, easing: "cubic-bezier(.2,0,0,1)", fill: "backwards" }));
}
const Ze = 6e4, ce = 36e5, Sa = 864e5, Dr = 1440, r1 = 6, s1 = 10 * Ze, $p = 3, l1 = 3, ks = { day: [6, 22], waking: [7, 23], all: [0, 24] }, c1 = [[-5, [91, 141, 239]], [5, [79, 195, 230]], [12, [95, 211, 160]], [18, [255, 211, 77]], [24, [255, 159, 67]], [30, [255, 91, 79]]], d1 = "M6.5 18.5h11a4 4 0 0 0 .4-7.98 5.5 5.5 0 0 0-10.6-1.1A4.5 4.5 0 0 0 6.5 18.5Z", Up = (o, n, r, l) => '<circle cx="' + o + '" cy="' + n + '" r="' + r + '"/><path d="' + [0, 45, 90, 135, 180, 225, 270, 315].map((h) => {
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
const wc = (o, n) => '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + p1(o, n) + "</svg>", u1 = /* @__PURE__ */ new Set(["rainy", "pouring", "lightning", "lightning-rainy", "hail", "snowy", "snowy-rainy"]), h1 = 30 * Ze, f1 = 7, m1 = 3, Zp = 1, g1 = Ze, b1 = 15 * Ze, w1 = 5, de = {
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
}, xt = {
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
}, qc = 7, Xo = 256, v1 = 3, Kp = 700, y1 = 1800, mh = 5 * Ze;
let Ms = null, Xp = 0, Cr = null;
function x1() {
  return Ms && Date.now() - Xp < mh ? Promise.resolve(Ms) : Cr || (Cr = fetch("https://api.rainviewer.com/public/weather-maps.json").then((o) => o.ok ? o.json() : Promise.reject(new Error(String(o.status)))).then((o) => {
    var l, h;
    const n = (((l = o.radar) == null ? void 0 : l.past) || []).slice(-6), r = (((h = o.radar) == null ? void 0 : h.nowcast) || []).slice(0, v1);
    return Ms = { host: o.host, frames: [...n.map((b) => ({ ...b, past: !0 })), ...r] }, Xp = Date.now(), Ms;
  }).finally(() => {
    Cr = null;
  }), Cr);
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
}, S1 = ["n", "nne", "ne", "ene", "e", "ese", "se", "sse", "s", "ssw", "sw", "wsw", "w", "wnw", "nw", "nnw"], _1 = Object.keys(xt.phases), C1 = { low: "var(--success-color, #43a047)", moderate: "var(--warning-color, #ffa600)", high: "var(--orange-color, #ff9800)", very_high: "var(--error-color, #db4437)", extreme: "var(--purple-color, #926bc7)" }, Jp = { good: "var(--success-color, #43a047)", fair: "var(--lime-color, #cddc39)", moderate: "var(--warning-color, #ffa600)", poor: "var(--orange-color, #ff9800)", very_poor: "var(--error-color, #db4437)", extremely_poor: "var(--purple-color, #926bc7)" }, gh = [["good", 15], ["fair", 25], ["moderate", 37.5], ["poor", 50], ["very_poor", 75], ["extremely_poor", 1 / 0]], Ss = 100, Qp = "µg/m³", A1 = "weather_alerts.air_quality_pollen", Fs = ["aqi", "pm25", "pm10", "nitrogen_dioxide", "ozone"], L1 = { "m/s": 1, "km/h": 1 / 3.6, mph: 0.44704, kn: 0.514444, "ft/s": 0.3048 }, T1 = [0.5, 1.6, 3.4, 5.5, 8, 10.8, 13.9, 17.2, 20.8, 24.5, 28.5, 32.7], D1 = { hPa: 1, mbar: 1, kPa: 10, inHg: 33.8639, mmHg: 1.33322 }, E1 = { daily: 1, hourly: 2 }, _t = (o) => String(o ?? "").replace(/[&<>"']/g, (n) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[n]), ra = (o, n) => o.replace(/\{(\w+)\}/g, (r, l) => n[l] ?? ""), Qo = (o) => '<svg class="wbIcon" viewBox="0 0 24 24" aria-hidden="true"><path d="' + o + '"/></svg>', tu = /* @__PURE__ */ new Map();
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
}, be = (o) => o != null && o !== "" && Number.isFinite(Number(o)), eu = /* @__PURE__ */ new Map(), au = /* @__PURE__ */ new Map(), vc = /* @__PURE__ */ new WeakMap(), P1 = (o) => {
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
function ee(o, n, r) {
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
const na = (o, n) => vh(jc(n), { hour: "numeric", minute: "2-digit", hourCycle: R1(n == null ? void 0 : n.locale) ? "h12" : "h23", timeZone: wh(n) }).format(o), ou = (o, n) => vh(jc(n), { weekday: "short", timeZone: wh(n) }).format(o), H1 = (o, n) => o.toLocaleDateString(jc(n), { weekday: "narrow" }), Me = (o, n) => be(n) ? ee(Math.round(Number(n)), o.locale) + "°" : "–", Cn = (o) => {
  const n = new Date(o);
  return n.setHours(0, 0, 0, 0), n;
}, Hi = (o, n) => o.getFullYear() === n.getFullYear() && o.getMonth() === n.getMonth() && o.getDate() === n.getDate(), fa = Math.PI / 180, O1 = 2440588, N1 = 2451545, qs = fa * 23.4397, I1 = 149598e3, F1 = -0.833 * fa, q1 = 0.133 * fa, nu = 5 * Ze, yh = (o) => o.getTime() / Sa - 0.5 + O1 - N1, xh = (o, n) => Math.atan2(Math.sin(o) * Math.cos(qs) - Math.tan(n) * Math.sin(qs), Math.cos(o)), kh = (o, n) => Math.asin(Math.sin(n) * Math.cos(qs) + Math.cos(n) * Math.sin(qs) * Math.sin(o)), W1 = (o, n) => fa * (280.16 + 360.9856235 * o) - n, V1 = (o, n, r) => Math.asin(Math.sin(n) * Math.sin(r) + Math.cos(n) * Math.cos(r) * Math.cos(o));
function Mh(o) {
  const n = fa * (357.5291 + 0.98560028 * o), r = fa * (1.9148 * Math.sin(n) + 0.02 * Math.sin(2 * n) + 3e-4 * Math.sin(3 * n)), l = n + r + fa * 102.9372 + Math.PI;
  return { ra: xh(l, 0), dec: kh(l, 0), dist: I1 };
}
function Sh(o) {
  const n = fa * (218.316 + 13.176396 * o), r = fa * (134.963 + 13.064993 * o), l = fa * (93.272 + 13.22935 * o), h = n + fa * 6.289 * Math.sin(r), b = fa * 5.128 * Math.sin(l);
  return { ra: xh(h, b), dec: kh(h, b), dist: 385001 - 20905 * Math.cos(r) };
}
const _h = (o, n, r, l) => {
  const h = yh(n), b = o(h);
  return V1(W1(h, fa * -l) - b.ra, fa * r, b.dec);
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
  const n = Cn(o);
  return [n, new Date(n.getTime() + Sa)];
}, z1 = (o, n, r) => Ch((l) => Ws(l, n, r), F1, ...Ah(o)), G1 = (o, n, r) => Ch((l) => j1(l, n, r), q1, ...Ah(o));
function yc(o) {
  const n = yh(o), r = Mh(n), l = Sh(n), h = Math.acos(Math.sin(r.dec) * Math.sin(l.dec) + Math.cos(r.dec) * Math.cos(l.dec) * Math.cos(r.ra - l.ra)), b = Math.atan2(r.dist * Math.sin(h), l.dist - r.dist * Math.cos(h)), g = Math.atan2(Math.cos(r.dec) * Math.sin(r.ra - l.ra), Math.sin(r.dec) * Math.cos(l.dec) - Math.cos(r.dec) * Math.sin(l.dec) * Math.cos(r.ra - l.ra));
  return { fraction: (1 + Math.cos(b)) / 2, phase: 0.5 + 0.5 * b * (g < 0 ? -1 : 1) / Math.PI };
}
const $1 = (o) => {
  const n = o * 28;
  return n < 0.5 || n > 27.5 ? "new_moon" : n < 6.5 ? "waxing_crescent" : n < 7.5 ? "first_quarter" : n < 13.5 ? "waxing_gibbous" : n < 14.5 ? "full_moon" : n < 20.5 ? "waning_gibbous" : n < 21.5 ? "last_quarter" : "waning_crescent";
}, qi = (o) => {
  const n = o == null ? void 0 : o.config;
  return n && be(n.latitude) && be(n.longitude) ? { lat: Number(n.latitude), lon: Number(n.longitude) } : null;
};
function Oi(o, n) {
  var T, _, L;
  const r = qi(o), l = r ? z1(n, r.lat, r.lon) : {}, h = (T = o == null ? void 0 : o.states) == null ? void 0 : T["sun.sun"], b = Cn(n).getTime(), g = (I) => {
    const k = I ? new Date(I) : null;
    return k && Number.isFinite(k.getTime()) && Cn(k).getTime() === b ? k : null;
  }, v = g((_ = h == null ? void 0 : h.attributes) == null ? void 0 : _.next_rising), A = g((L = h == null ? void 0 : h.attributes) == null ? void 0 : L.next_setting);
  return v && (l.rise = v), A && (l.set = A), l;
}
function U1(o) {
  var l;
  const n = (l = o == null ? void 0 : o.states) == null ? void 0 : l["sun.sun"];
  if ((n == null ? void 0 : n.state) === "below_horizon" || (n == null ? void 0 : n.state) === "above_horizon") return n.state === "below_horizon";
  const r = qi(o);
  return r ? Ws(/* @__PURE__ */ new Date(), r.lat, r.lon) < 0 : !1;
}
const ii = (o) => !!o && o.state !== "unavailable" && o.state !== "unknown", Wi = (o, n) => {
  var l;
  const r = (l = o.entities) == null ? void 0 : l[n];
  return !r || !r.hidden && !r.entity_category;
}, Fe = (o, n, r) => {
  var l, h;
  for (const b of n) {
    const g = (l = o.states) == null ? void 0 : l[b];
    if (!ii(g)) continue;
    const v = (h = g.attributes) == null ? void 0 : h[r];
    if (v != null && v !== "") return { stateObj: g, value: v };
  }
}, Y1 = (o, n) => n.map((r) => {
  var l;
  return (l = o.states) == null ? void 0 : l[r];
}).find(ii), Z1 = (o, n, r) => n.map((l) => {
  var h;
  return (h = o.states) == null ? void 0 : h[l];
}).find((l) => {
  var h;
  return ii(l) && (((h = l.attributes) == null ? void 0 : h.supported_features) == null || Number(l.attributes.supported_features) & E1[r]);
});
function _n(o, n, r) {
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
  return { number: ee(l, o.locale), unit: _n(o, n, r) };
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
  return M1[n.state] || (r && be(n.state) ? ee(n.state, o.locale) + " " + r : n.state);
}
function Mn(o, n) {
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
  return n.entity_id.startsWith("sensor.") && ((r = n.attributes) == null ? void 0 : r.device_class) === "precipitation" && ["total", "total_increasing"].includes(((l = n.attributes) == null ? void 0 : l.state_class) ?? "") && Wi(o, n.entity_id);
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
    return l.entity_id.startsWith("sensor.") && Fs.includes(((h = l.attributes) == null ? void 0 : h.device_class) ?? "") && Wi(o, l.entity_id) && Lh(o, n, l.entity_id);
  }).sort((l, h) => l.entity_id.localeCompare(h.entity_id)).forEach((l) => {
    r.has(l.attributes.device_class) || r.set(l.attributes.device_class, l.entity_id);
  }), Fs.map((l) => r.get(l)).filter(Boolean);
}
const Q1 = (o, n) => Object.values(o.states || {}).filter((r) => {
  var l, h;
  return r.entity_id.startsWith("sensor.") && Wi(o, r.entity_id) && Lh(o, n, r.entity_id) && (((h = (l = o.entities) == null ? void 0 : l[r.entity_id]) == null ? void 0 : h.translation_key) ?? r.entity_id).toLowerCase().includes("pollen");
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
}, ua = ({ icon: o, name: n, sub: r, visual: l, double: h, backdrop: b, cls: g, zone: v, callouts: A }) => '<div class="wbCard wbSquare' + (h ? " wbDouble" : "") + (b ? " wbHasBackdrop" : "") + (v != null ? " wbZoned" : "") + (g ? " " + g : "") + '">' + (b ? '<div class="wbBackdrop" aria-hidden="true">' + b + "</div>" : "") + '<div class="wbHead"><div class="wbChip wbPlain">' + bh(o) + '</div><div class="wbText"><span class="wbName">' + _t(n) + "</span>" + (r ? '<span class="wbSub">' + _t(r) + "</span>" : "") + "</div></div>" + (v != null ? '<div class="wbZone">' + v + "</div>" + (A != null && A.length ? '<div class="wbCallouts">' + A.slice(0, 3).map((T) => Array.isArray(T) ? '<span class="wbCallout"><span>' + _t(T[0]) + "</span><span>" + _t(T[1]) + "</span></span>" : '<span class="wbCallout wbAdvice"><span>' + _t(T) + "</span></span>").join("") + "</div>" : "") : '<div class="wbVisual">' + l + "</div>") + "</div>", Cs = (o) => '<div class="wbZoneM">' + o + "</div>", ja = (o, n) => '<div class="wbValue"><span class="wbNum">' + _t(o) + "</span>" + (n ? '<span class="wbUnitV">' + _t(n) + "</span>" : "") + "</div>";
function ag(o) {
  const n = o.max - o.min || 1, r = (v) => 100 - (Math.min(o.max, Math.max(o.min, v)) - o.min) / n * 100, l = (v) => v / Dr * 100 + "%", h = (v) => v.map((A) => A.t + "," + r(A.v)).join(" "), b = o.kind === "line" ? o.points : [];
  let g = '<div class="wbDayChart"><div class="wbDcSun">' + o.sun.map((v) => '<span class="wbDcSunMark" style="left:' + l(v.t) + '">' + Qo(v.rise ? de.sunsetUp : de.sunsetDown) + _t(v.label) + "</span>").join("") + "</div>";
  return g += '<div class="wbDcY">' + o.ticks.map((v) => '<span style="top:' + r(v) + '%">' + _t(o.format(v)) + "</span>").join("") + "</div>", g += '<div class="wbDcPlot"><svg viewBox="0 0 ' + Dr + ' 100" preserveAspectRatio="none">' + o.night.map(([v, A]) => '<rect class="wbDcNight" x="' + v + '" y="0" width="' + (A - v) + '" height="100"></rect>').join("") + o.ticks.map((v) => '<line class="wbDcGrid" x1="0" x2="' + Dr + '" y1="' + r(v) + '" y2="' + r(v) + '" vector-effect="non-scaling-stroke"></line>').join("") + o.sun.map((v) => '<line class="wbDcSunLine" x1="' + v.t + '" x2="' + v.t + '" y1="0" y2="100" vector-effect="non-scaling-stroke"></line>').join("") + (o.past && o.past.length > 1 ? '<polyline class="wbDcPast" points="' + h(o.past) + '" vector-effect="non-scaling-stroke"></polyline>' : "") + (b.length > 1 ? '<polygon class="wbDcArea" points="' + b[0].t + ",100 " + h(b) + " " + b[b.length - 1].t + ',100"></polygon><polyline class="wbDcLine" points="' + h(b) + '" vector-effect="non-scaling-stroke"></polyline>' : "") + (o.now ? '<line class="wbDcNow" x1="' + o.now.t + '" x2="' + o.now.t + '" y1="0" y2="100" vector-effect="non-scaling-stroke"></line>' : "") + "</svg>" + (o.kind === "bars" ? o.points.filter((v) => v.v > 0).map((v) => '<i class="wbDcBar" style="left:' + l(v.t + 12) + ";width:" + l(36) + ";height:" + (100 - r(v.v)) + '%"></i>').join("") : "") + (o.now && o.kind === "line" ? '<i class="wbDcDot" style="left:' + l(o.now.t) + ";top:" + r(o.now.v) + '%"></i>' : "") + (o.peak ? '<span class="wbDcPeak" style="left:' + l(o.peak.t) + ";top:" + r(o.peak.v) + '%">' + _t(o.peak.label) + "</span>" : "") + (o.note ? '<span class="wbDcNote">' + _t(o.note) + "</span>" : "") + "</div>", g += '<div class="wbDcX">' + o.hours.map((v) => '<span class="' + (v.minor ? "wbMinor" : "") + '" style="left:' + l(v.t) + '">' + _t(v.label) + "</span>").join("") + "</div></div>", g;
}
function du(o, n, r = 120, l = 300) {
  const g = o.map((N) => N.value), v = Math.min(...g), A = Math.max(...g), T = A - v || 1, _ = (N) => N / (o.length - 1) * l, L = (N) => 18 + (1 - (N - v) / T) * (r - 18 - 18), I = o.map((N, tt) => [_(tt), L(N.value)]), k = I.length > 2 ? ph(I) : "M" + I.map((N) => N[0].toFixed(1) + " " + N[1].toFixed(1)).join("L"), U = g.indexOf(A), K = g.indexOf(v), z = (N) => N === 0 ? "start" : N === o.length - 1 ? "end" : "middle";
  return '<svg class="wbChart" viewBox="0 0 ' + l + " " + r + '" aria-hidden="true">' + uh(l, 18, r - 18) + ('<path class="wbArea" d="' + k + "L" + l + " " + (r - 18) + "L0 " + (r - 18) + 'Z"></path>') + '<path class="wbLine" d="' + k + '" vector-effect="non-scaling-stroke"></path><text x="' + _(U) + '" y="' + (L(A) - 6) + '" text-anchor="' + z(U) + '">' + _t(n(A)) + '</text><text x="' + _(K) + '" y="' + (L(v) + 14) + '" text-anchor="' + z(K) + '">' + _t(n(v)) + '</text><text x="0" y="' + r + '" text-anchor="start">' + _t(o[0].label) + '</text><text x="' + l + '" y="' + r + '" text-anchor="end">' + _t(o[o.length - 1].label) + "</text></svg>";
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
  var Zr, Fn;
  const T = "wb" + ++sg + "-", _ = document.createElement("div");
  _.className = "wb", _.dataset.style = l;
  const L = document.createElement("div");
  L.className = "wbBento", _.appendChild(L), o.replaceChildren(_);
  const I = document.createElement("div");
  I.className = "wb wbPopup", I.dataset.style = l, I.hidden = !0;
  const k = ["aq_tile", "pollen_tile", "radar_tile"], U = ["current", "hourly", "sun", "pollen_tile", "moon", "uv_index", "aq_tile", "humidity", "pressure", "wind", "visibility", "radar_tile", "compared_to_average", "precipitation", "air_quality"].filter((c) => !b || b.includes(c)), K = { current: "wide", hourly: "wide", compared_to_average: "double" }, z = ["sun", "moon", "uv_index", "aq_tile", "pollen_tile", "humidity", "pressure", "wind"], N = {};
  U.forEach((c) => {
    const m = document.createElement("div");
    m.className = "wbItem", m.dataset.card = c, m.dataset.size = K[c] || "tile", m.hidden = !0, z.includes(c) && (m.dataset.xl = ""), L.appendChild(m), N[c] = { el: m, html: null };
  });
  let tt = !1, at = null, ut = 0, Q = -1, W = !1, j = null, nt = "";
  const ht = "homecore-next-view", Dt = (() => {
    try {
      return localStorage.getItem(ht);
    } catch {
      return null;
    }
  })(), dt = { graph: void 0, range: { preset: "day" }, picking: !1, openDay: void 0, opener: void 0, dayMode: "temperature", hourlyMode: "temperature", hourlyView: Dt === "bars" ? "bars" : "strip", aq: void 0 }, M = { todayHistory: void 0, rain: void 0, temperatureHistory: void 0, pressureHistory: void 0, aqHistory: void 0, categories: void 0, lastFetch: 0 };
  let Ft = /* @__PURE__ */ new Date(), Y = /* @__PURE__ */ new Date();
  const rt = {}, ct = {}, bt = {}, gt = (c) => {
    var m;
    return ((m = bt[c]) == null ? void 0 : m.forecast) ?? [];
  }, ot = (c, m) => {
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
  function yt(c, m, w) {
    var R;
    if (typeof ((R = c.connection) == null ? void 0 : R.subscribeMessage) != "function") return;
    const y = { entityId: w };
    try {
      y.unsub = Promise.resolve(c.connection.subscribeMessage((G) => {
        tt || ct[m] !== y || (G != null && G.forecast ? bt[m] = { entityId: w, forecast: G.forecast } : delete bt[m], cn());
      }, { type: "weather/subscribe_forecast", forecast_type: m, entity_id: w }));
    } catch (G) {
      y.unsub = Promise.reject(G);
    }
    y.unsub.catch(() => {
      ct[m] === y && delete ct[m];
    }), ct[m] = y;
  }
  function St(c, m) {
    var w;
    for (const y of ["daily", "hourly"]) {
      const R = Z1(c, m, y);
      ((w = ct[y]) == null ? void 0 : w.entityId) !== (R == null ? void 0 : R.entity_id) && (O(y), R && yt(c, y, R.entity_id));
    }
  }
  const Gt = (c, m, w, y = !1) => c.callWS({
    type: "history/history_during_period",
    start_time: w.toISOString(),
    end_time: (/* @__PURE__ */ new Date()).toISOString(),
    entity_ids: [m],
    minimal_response: y,
    no_attributes: y,
    significant_changes_only: !1
  });
  async function oe(c, m) {
    var Z, J, $;
    const w = Fe(c, m, "pressure");
    if (!w) return;
    const y = w.stateObj.entity_id, R = await Gt(c, y, new Date(Date.now() - 3 * ce)), G = ($ = (J = (Z = R == null ? void 0 : R[y]) == null ? void 0 : Z.find((et) => {
      var it;
      return typeof ((it = et.a) == null ? void 0 : it.pressure) == "number";
    })) == null ? void 0 : J.a) == null ? void 0 : $.pressure;
    M.pressureHistory = typeof G == "number" ? { entityId: y, value: G } : void 0;
  }
  async function je(c, m) {
    var J;
    const w = Fe(c, m, "temperature");
    if (!w) return;
    const y = w.stateObj.entity_id, R = Cn(/* @__PURE__ */ new Date()), G = await Gt(c, y, new Date(R.getTime() - f1 * Sa)), Z = /* @__PURE__ */ new Map();
    for (const $ of (G == null ? void 0 : G[y]) ?? []) {
      const et = (J = $.a) == null ? void 0 : J.temperature, it = new Date(($.lc ?? $.lu) * 1e3);
      if (typeof et != "number" || it >= R) continue;
      const vt = it.toDateString();
      Z.set(vt, Math.max(Z.get(vt) ?? -1 / 0, et));
    }
    M.temperatureHistory = { entityId: y, dailyHighs: [...Z.values()], days: [...Z.entries()].map(([$, et]) => ({ date: new Date($), high: et })) };
  }
  async function ga(c) {
    const m = xc(c);
    if (!m) return;
    const w = await c.callWS({ type: "recorder/statistic_during_period", statistic_id: m, rolling_window: { duration: { hours: 24 } } });
    M.rain = { entityId: m, change: (w == null ? void 0 : w.change) ?? void 0 };
  }
  function nn() {
    const c = n == null ? void 0 : n();
    if (!c || tt || typeof c.callWS != "function") return;
    const m = Pa(c);
    M.lastFetch = Date.now(), [oe(c, m), je(c, m), ga(c)].forEach((w) => w.then(() => cn(), () => {
    }));
  }
  async function Ba() {
    const c = n == null ? void 0 : n();
    if (!c) return;
    const m = Fe(c, Pa(c), "temperature");
    if (!m) return;
    const w = m.stateObj.entity_id, y = Cn(/* @__PURE__ */ new Date());
    try {
      const R = await Gt(c, w, y), G = (Z) => ((R == null ? void 0 : R[w]) ?? []).map((J) => {
        var $;
        return { time: J.lu * 1e3, value: ($ = J.a) == null ? void 0 : $[Z] };
      }).filter((J) => typeof J.value == "number");
      M.todayHistory = { day: y.toDateString(), fetched: Date.now(), temperature: G("temperature"), humidity: G("humidity") }, cn();
    } catch {
    }
  }
  async function Co(c) {
    const m = n == null ? void 0 : n();
    if (m)
      try {
        const w = await Gt(m, c, new Date(Date.now() - 24 * ce), !0), y = ((w == null ? void 0 : w[c]) ?? []).filter((G) => be(G.s)), R = Math.max(1, Math.ceil(y.length / 48));
        M.aqHistory = { entityId: c, points: y.filter((G, Z) => Z % R === 0).map((G) => ({ label: na(new Date(G.lu * 1e3), m), value: Number(G.s) })) }, cn();
      } catch {
      }
  }
  function si(c) {
    M.categories === void 0 && (M.categories = null, Promise.resolve().then(() => c.callWS({ type: "integration/descriptions" })).then((m) => {
      M.categories = X1(m);
    }, () => {
      M.categories = {};
    }).then(() => cn()));
  }
  function Pa(c) {
    var w;
    const m = Object.keys(c.states || {}).filter((y) => y.startsWith("weather.") && Wi(c, y)).sort();
    return r && ((w = c.states) != null && w[r]) ? [r, ...m.filter((y) => y !== r)] : m;
  }
  const qt = (c) => M.categories ? { air: J1(c, M.categories), pollen: Q1(c, M.categories) } : { air: [], pollen: [] };
  function se(c, m, w, y) {
    if (l === "line") return '<span class="wbWx wbS' + m + ' wbLineIcon" aria-hidden="true">' + wc(c, w || c === "clear-night") + "</span>";
    if (l === "smooth") {
      const R = rh(c, m === 90, w, T + "g-" + y);
      return '<span class="wbWx wbS' + m + " wb" + R.k[0].toUpperCase() + R.k.slice(1) + (R.night ? " wbNight" : "") + '" aria-hidden="true">' + R.svg + "</span>";
    }
    return '<span class="wbWx wbS' + m + '" aria-hidden="true"><canvas data-wb-wx="' + _t(Uu(c, w)) + '" data-size="' + m + '"></canvas></span>';
  }
  const Vi = () => gt("daily").filter((c) => c.templow != null).slice(0, r1);
  function Mt(c, m) {
    const w = new Date(m.datetime), y = /* @__PURE__ */ new Date();
    return Hi(w, y) ? xt.today : Hi(w, new Date(y.getTime() + Sa)) ? xt.tomorrow : ou(w, c);
  }
  const Dn = (c, m, w) => w === 0 ? Mt(c, m) : ou(new Date(m.datetime), c);
  function ji(c, m) {
    var it, vt, It, Rt;
    const w = Y1(c, m);
    if (!w) return "";
    const y = Vi(), R = dt.openDay !== void 0 ? y[dt.openDay] : void 0, G = Fe(c, m, "temperature"), Z = y[0], J = Z && Hi(new Date(Z.datetime), /* @__PURE__ */ new Date()), $ = ((vt = (it = c.config) == null ? void 0 : it.unit_system) == null ? void 0 : vt.temperature) || ((It = w.attributes) == null ? void 0 : It.temperature_unit) || "";
    let et = '<div class="wbCard wbWeather' + (R ? " wbIsOpen" : "") + '"><div class="wbClosed"' + (R ? " inert" : "") + '><div class="wbNow">' + (g ? '<button class="wbCurrent wbOpenPage" data-wb="open-page" data-wb-focus="open-page" aria-label="' + _t(xt.openPage) + '">' : '<div class="wbCurrent">') + se(w.state, 90, U1(c), "now") + '<div class="wbTempBlock">' + (G && be(G.value) ? '<div class="wbTemp"><span class="wbDeg">' + _t(ee(Math.round(Number(G.value)), c.locale)) + '</span><span class="wbUnit">' + _t($) + "</span></div>" : "") + '<div class="wbPlace">' + _t(((Rt = c.config) == null ? void 0 : Rt.location_name) ?? "") + "</div></div>" + (g ? "</button>" : "</div>") + '<div class="wbCondition"><div class="wbCondName">' + _t(Ko(c, w)) + "</div>" + (J && Z.templow != null ? '<div class="wbRange">' + _t(ra(xt.range, { high: Me(c, Z.temperature), low: Me(c, Z.templow) })) + "</div>" : "") + "</div></div>";
    if (et += Se(c) + Hr(c), y.length) {
      const Ct = J && G && be(G.value) ? Me(c, G.value) : "", zt = (Pt, ft, Wt) => Pt === 0 && Ct ? '<span class="wbAsDay">' + _t(ft) + '</span><span class="wbAsNow">' + _t(Wt) + "</span>" : _t(ft);
      et += '<div class="wbColumns" role="list">' + y.map((Pt, ft) => '<button class="wbColumn" role="listitem" data-wb="day" data-index="' + ft + '" data-wb-focus="col-' + ft + '"><span class="wbDay">' + zt(ft, Dn(c, Pt, ft), xt.now) + "</span>" + se(Pt.condition ?? "cloudy", 60, !1, "col" + ft) + '<span class="wbTemps"><span class="wbHi">' + zt(ft, Me(c, Pt.temperature), Ct) + '</span><span class="wbLo">' + _t(Me(c, Pt.templow)) + "</span></span></button>").join("") + "</div>", et += '<div class="wbHalves" role="list">' + y.map((Pt, ft) => '<button class="wbTile" role="listitem" data-wb="day" data-index="' + ft + '" data-wb-focus="half-' + ft + '">' + se(Pt.condition ?? "cloudy", 40, !1, "half" + ft) + '<span class="wbText"><span class="wbName">' + _t(Mt(c, Pt)) + '</span><span class="wbSub">' + _t(ra(xt.highLow, { high: Me(c, Pt.temperature), low: Me(c, Pt.templow) })) + "</span></span></button>").join("") + "</div>";
    }
    return et + "</div>" + (R ? lo(c, m, R) : "") + "</div>";
  }
  const Rr = {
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
  }, li = {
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
  function En(c) {
    const m = Date.now(), w = gt("hourly").filter((vt) => new Date(vt.datetime).getTime() > m - ce).slice(0, 13);
    if (w.length < 2) return "";
    const y = (vt) => na(new Date(vt.datetime), c), R = (vt) => Rr[vt.condition] || "", G = (vt) => li[vt.condition] || vt.condition;
    let Z = R(w[0]);
    if (!Z) return "";
    let J = w[0], $ = 0;
    for (const vt of w.slice(1))
      $ === 2 || G(vt) === G(J) || !R(vt) || (Z += ($ ? " and " : ", ") + R(vt) + " from " + y(vt), J = vt, $++);
    const et = Number(w[0].temperature), it = w.filter((vt) => be(vt.temperature));
    if (be(et) && it.length) {
      const vt = it.reduce((Rt, Ct) => Number(Ct.temperature) < Number(Rt.temperature) ? Ct : Rt), It = it.reduce((Rt, Ct) => Number(Ct.temperature) > Number(Rt.temperature) ? Ct : Rt);
      et - Number(vt.temperature) >= 3 ? Z += ", down to " + Me(c, vt.temperature) + " by " + y(vt) : Number(It.temperature) - et >= 3 && (Z += ", up to " + Me(c, It.temperature) + " by " + y(It));
    }
    return Z[0].toUpperCase() + Z.slice(1) + ".";
  }
  const Se = (c) => {
    const m = En(c);
    return m ? '<div class="wbSummary"><p class="wbSummaryText">' + _t(m) + "</p></div>" : "";
  };
  function Hr(c) {
    const [m, w] = ks[v == null ? void 0 : v()] || ks.day, y = Date.now(), R = gt("hourly").filter((G) => {
      const Z = new Date(G.datetime), J = Z.getHours();
      return Z.getTime() > y - ce / 2 && J >= m && J < w && be(G.temperature);
    }).slice(0, 4);
    return R.length ? '<div class="wbNextHours" role="list">' + R.map((G, Z) => '<div class="wbHour" role="listitem"><span class="wbHourTime">' + _t(na(new Date(G.datetime), c)) + "</span>" + se(G.condition ?? "cloudy", 40, G.is_daytime === !1, "hr" + Z) + '<span class="wbHourTemp">' + _t(Me(c, G.temperature)) + "</span></div>").join("") + "</div>" : "";
  }
  function Ra(c) {
    const m = c.getTime(), w = Date.now() - ce;
    return gt("hourly").filter((y) => {
      const R = new Date(y.datetime).getTime();
      return R >= m && R < m + Sa && R > w;
    });
  }
  function $t(c) {
    if (!c.length) return ["temperature"];
    const m = ["temperature"];
    return c.some((w) => w.precipitation != null || w.precipitation_probability != null) && m.push("precipitation"), c.some((w) => w.humidity != null) && m.push("humidity"), m;
  }
  function lo(c, m, w) {
    const y = Cn(new Date(w.datetime)), R = Ra(y), G = $t(R), Z = G.includes(dt.dayMode) ? dt.dayMode : "temperature", J = ($) => $ === "humidity" ? xt.humidity : xt.modes[$];
    return '<div class="wbOpen" data-wb-open="day"><div class="wbOpenHead">' + se(w.condition ?? "cloudy", 40, !1, "open") + '<div class="wbText"><span class="wbName">' + _t(Mt(c, w)) + '</span><span class="wbSub">' + _t(ra(xt.highLow, { high: Me(c, w.temperature), low: Me(c, w.templow) })) + '</span></div><button class="wbBack" title="' + _t(xt.back) + '" data-wb="close-day" data-wb-focus="back-day">' + Qo(de.back) + "</button></div>" + (G.length > 1 ? '<div class="wbDayTabs"><div class="wbSegments" role="group">' + G.map(($) => '<button aria-pressed="' + ($ === Z) + '" data-wb="day-mode" data-mode="' + $ + '" data-wb-focus="day-mode-' + $ + '">' + _t(J($)) + "</button>").join("") + "</div></div>" : "") + '<div class="wbGraph">' + ag(zi(c, m, y, R, Z)) + "</div></div>";
  }
  function zi(c, m, w, y, R) {
    var lr;
    const G = w.getTime(), Z = Date.now(), J = Hi(w, /* @__PURE__ */ new Date()), $ = (ae) => (ae - G) / Ze, et = (ae) => na(new Date(ae), c), it = (ae) => new Date(ae.datetime).getTime(), vt = [0, 3, 6, 9, 12, 15, 18, 21].map((ae) => ({ t: ae * 60, label: et(G + ae * ce), minor: ae % 6 !== 0 })), { rise: It, set: Rt } = Oi(c, w), Ct = [], zt = [];
    It && (Ct.push({ t: $(It.getTime()), label: et(It.getTime()), rise: !0 }), zt.push([0, $(It.getTime())])), Rt && (Ct.push({ t: $(Rt.getTime()), label: et(Rt.getTime()), rise: !1 }), zt.push([$(Rt.getTime()), Dr]));
    const Pt = qi(c);
    !It && !Rt && Pt && Ws(new Date(G + Sa / 2), Pt.lat, Pt.lon) < 0 && zt.push([0, Dr]);
    const ft = J ? $(Z) : void 0, Wt = { hours: vt, sun: Ct, night: zt };
    if (!y.length && !J) return { ...Wt, kind: "line", points: [], min: 0, max: 1, ticks: [], format: String, note: xt.noHourly };
    if (R === "precipitation") {
      const ae = y.some((va) => va.precipitation_probability != null), wa = y.map((va) => ({ t: $(it(va)), v: Number((ae ? va.precipitation_probability : va.precipitation) ?? 0) })), fn = _n(c, ot(c, "hourly"), "precipitation"), ki = Math.max(0, ...wa.map((va) => va.v)), qn = ae ? 100 : cu(0, Math.max(ki, 1), [0.5, 1, 2, 5, 10]).max, mn = (va) => ae ? ee(va, c.locale) + "%" : ee(va, c.locale, { maximumFractionDigits: 1 }) + " " + fn, Mi = wa.find((va) => va.v === ki);
      return {
        ...Wt,
        kind: "bars",
        points: wa,
        min: 0,
        max: qn,
        ticks: [0, qn / 2, qn],
        format: mn,
        now: ft !== void 0 ? { t: ft, v: 0 } : void 0,
        peak: Mi && ki > 0 ? { t: Mi.t + 30, v: Mi.v, label: mn(Mi.v) } : void 0,
        note: ki > 0 ? void 0 : xt.noRain
      };
    }
    const Vt = R === "humidity" ? "humidity" : "temperature", we = y.filter((ae) => ae[Vt] != null && (!J || it(ae) >= Z)).map((ae) => ({ t: $(it(ae)), v: Number(ae[Vt]) }));
    let Et, le = [];
    if (ft !== void 0) {
      const ae = Fe(c, m, Vt);
      ae && be(ae.value) && (Et = { t: ft, v: Number(ae.value) }, we.unshift(Et)), le = (((lr = M.todayHistory) == null ? void 0 : lr.day) === w.toDateString() ? M.todayHistory[Vt] : []).filter((fn) => fn.time <= Z).map((fn) => ({ t: Math.max(0, $(fn.time)), v: fn.value })), Et && le.length && le.push(Et);
    }
    const me = [...le, ...we];
    if (!me.length) return { ...Wt, kind: "line", points: [], min: 0, max: 1, ticks: [], format: String, note: xt.noHourly };
    const Qe = me.map((ae) => ae.v), Le = cu(Math.min(...Qe), Math.max(...Qe), Vt === "humidity" ? [5, 10, 20, 25] : [1, 2, 5, 10]);
    Vt === "humidity" && (Le.min = Math.max(0, Le.min), Le.max = Math.min(100, Le.max), Le.ticks = Le.ticks.filter((ae) => ae >= 0 && ae <= 100));
    const Kr = Vt === "humidity" ? (ae) => ee(ae, c.locale) + "%" : (ae) => Me(c, ae), xi = Vt === "temperature" ? me.reduce((ae, wa) => wa.v > ae.v ? wa : ae) : void 0;
    return { ...Wt, kind: "line", points: we, past: le, ...Le, format: Kr, now: Et, peak: xi ? { ...xi, label: Kr(xi.v) } : void 0 };
  }
  function Ut(c) {
    const m = ["temperature"];
    return c.some((w) => w.precipitation_probability != null || w.precipitation != null) && m.push("precipitation"), c.some((w) => w.wind_speed != null) && m.push("wind"), m;
  }
  function _a(c, m, w = $p) {
    var G, Z;
    const y = gt("daily"), R = [];
    for (let J = 0; J < w; J++) for (const $ of [!1, !0]) {
      const et = c.getTime() + (J * 24 + ($ ? 12 : 0)) * ce, it = et + 12 * ce, vt = {};
      m.forEach((Rt) => {
        const Ct = new Date(Rt.datetime).getTime();
        Rt.condition && Ct >= et && Ct < it && (vt[Rt.condition] = (vt[Rt.condition] ?? 0) + (u1.has(Rt.condition) ? 2 : 1));
      });
      let It = (G = Object.entries(vt).sort((Rt, Ct) => Ct[1] - Rt[1])[0]) == null ? void 0 : G[0];
      if (!It) {
        const Rt = new Date(et).toDateString();
        It = ((Z = y.find((Ct) => new Date(Ct.datetime).toDateString() === Rt)) == null ? void 0 : Z.condition) ?? "cloudy";
      }
      R.push({ cond: $ && It === "sunny" ? "clear-night" : It, night: $ });
    }
    return R;
  }
  function Or(c, m, w) {
    const y = ot(c, "hourly"), R = m.precipitation_probability != null ? ee(m.precipitation_probability, c.locale) + "%" : "", G = m.precipitation ? ee(m.precipitation, c.locale) + " " + _n(c, y, "precipitation") : "";
    switch (w) {
      case "precipitation":
        return R ? [R, G] : [G || "–", ""];
      case "wind":
        return m.wind_speed != null ? [ee(Math.round(m.wind_speed), c.locale), _n(c, y, "wind_speed")] : ["–", ""];
      default:
        return [Me(c, m.temperature), (m.precipitation_probability ?? 0) >= 20 ? R : ""];
    }
  }
  function Nr(c, m, w) {
    const [y, R] = ks[v == null ? void 0 : v()] || ks.day, G = [];
    for (let Z = 0; Z < 4 && G.length < 3; Z++) {
      const J = /* @__PURE__ */ new Date();
      J.setHours(0, 0, 0, 0), J.setDate(J.getDate() + Z);
      const $ = new Date(J);
      $.setHours(R, 0, 0, 0), J.setHours(y, 0, 0, 0), !($.getTime() <= w || !m.some((et) => {
        const it = new Date(et.datetime).getTime();
        return it >= J.getTime() && it <= $.getTime();
      })) && G.push({ a: J.getTime(), b: $.getTime(), label: Mt(c, { datetime: J.toISOString() }) });
    }
    return G;
  }
  function Ha(c, m, w, y, R, G) {
    const Z = (w.b - m.a) / ce, J = (ft) => ((ft - m.a) / ce).toFixed(3), $ = 80, et = 32, it = [];
    for (const ft = new Date(m.a - Sa); ft.getTime() < w.b + Sa; ft.setDate(ft.getDate() + 1)) {
      const { rise: Wt, set: Vt } = Oi(c, new Date(ft));
      Wt && Vt && it.push({ rise: Wt.getTime(), set: Vt.getTime() });
    }
    const vt = (ft, Wt) => $ - ($ - et) * Math.sin(Math.PI * (Wt - ft.rise) / (ft.set - ft.rise)), It = (ft) => !it.some((Wt) => ft >= Wt.rise && ft <= Wt.set);
    let Rt = "", Ct = "", zt = "";
    it.forEach((ft, Wt) => {
      const Vt = [];
      for (let Et = ft.rise; Et <= ft.set; Et += 15 * Ze) Vt.push(J(Et) + "," + vt(ft, Et).toFixed(2));
      Vt.push(J(ft.set) + "," + $), Rt += '<polyline class="wbLineArc" points="' + Vt.join(" ") + '"/>';
      const we = it[Wt + 1];
      we && (Rt += '<rect class="wbLineNight" x="' + J(ft.set) + '" y="0" width="' + ((we.rise - ft.set) / ce).toFixed(3) + '" height="100"/>'), [[ft.rise, "↑"], [ft.set, "↓"]].forEach(([Et, le]) => {
        Et < m.a || Et > w.b || (Ct += '<line class="wbLineEdge" x1="' + J(Et) + '" x2="' + J(Et) + '" y1="0" y2="100"/>', zt += '<span class="wbLineTime" style="left:' + G(Et) + '">' + le + " " + _t(na(new Date(Et), c)) + "</span>");
      });
    });
    const Pt = it.find((ft) => R >= ft.rise && R <= ft.set);
    return '<svg class="wbLineArt" viewBox="0 0 ' + Z + ' 100" preserveAspectRatio="none" aria-hidden="true">' + Rt + Ct + '<line class="wbLineHorizon" x1="0" x2="' + Z + '" y1="' + $ + '" y2="' + $ + '"/></svg>' + zt + (Pt ? '<span class="wbLineNow" style="left:' + G(R) + ";top:" + vt(Pt, R) + '%">' + wc("sunny", !1) + "</span>" : "") + y.filter((ft) => ft.entry && !ft.now).map((ft) => '<span class="wbLineGlyph' + ft.edge + '" style="left:' + G(ft.t) + '">' + wc(ft.entry.condition ?? "cloudy", It(ft.t)) + "</span>").join("");
  }
  function Ee(c, m) {
    delete rt.hourly;
    const w = dt.hourlyView === "bars" ? "bars" : "strip", y = '<div class="wbHeader"><h2 class="wbTitle">' + _t(w === "bars" ? xt.nextDays : xt.nextHours) + '</h2><div class="wbSegments wbViews" role="group" aria-label="' + _t(xt.showAs) + '">' + ["strip", "bars"].map((Et) => '<button aria-pressed="' + (Et === w) + '" data-wb="hourly-view" data-view="' + Et + '" data-wb-focus="hourly-view-' + Et + '">' + _t(xt.views[Et]) + "</button>").join("") + "</div></div>";
    if (w === "bars") return Bn(c, m, y);
    const R = gt("hourly"), G = Math.floor(Date.now() / Ze) * Ze, Z = R.filter((Et) => new Date(Et.datetime).getTime() > G - ce);
    if (!Z.length) return "";
    const J = Ut(Z), $ = J.includes(dt.hourlyMode) ? dt.hourlyMode : "temperature", et = Nr(c, R, G);
    if (!et.length) return "";
    const it = et[0], vt = et[et.length - 1], It = (it.b - it.a) / ce, Rt = (Et) => "calc(var(--wb-u) * " + ((Et - it.a) / ce).toFixed(3) + ")", Ct = new Date(it.a);
    Ct.setHours(6, 0, 0, 0), Ct.getTime() > it.a && Ct.setDate(Ct.getDate() - 1);
    const zt = Math.ceil((vt.b - Ct.getTime()) / Sa);
    l !== "line" && (rt.hourly = { segs: _a(Ct, R, zt), seed: Ct.getDate(), columns: zt });
    const Pt = (Et) => Et === it.a ? " wbFirst" : Et === vt.b ? " wbLast" : "", ft = [];
    for (let Et = it.a; Et < vt.b; ) {
      const le = new Date(Et);
      le.setHours(24, 0, 0, 0);
      const me = Math.min(le.getTime(), vt.b);
      ft.push({ a: Et, b: me, label: Mt(c, { datetime: new Date(Et).toISOString() }), page: et.find((Qe) => Qe.a >= Et && Qe.a < me) || et.find((Qe) => Qe.a < me && Qe.b > Et) }), Et = me;
    }
    const Wt = G > it.a && G < vt.b ? Math.floor((G - it.a) / (2 * ce)) * 2 : 0, Vt = [];
    for (let Et = it.a; Et <= vt.b; Et += ce) {
      const le = new Date(Et), me = Pt(Et);
      !me && le.getHours() % l1 || !me && (Math.abs(it.a - Et) < 2 * ce || Math.abs(vt.b - Et) < 2 * ce) || G >= it.a && Math.abs(Et - G) < 1.5 * ce && !me || Vt.push({ t: Et, edge: me, label: na(le, c), entry: Et >= G - ce ? R.find((Qe) => new Date(Qe.datetime).getTime() === Et) : void 0 });
    }
    G > it.a && G < it.b && Vt.push({ t: G, edge: G - it.a < ce ? " wbFirst" : it.b - G < ce ? " wbLast" : "", label: xt.now, entry: Z[0], now: !0 });
    const we = (Et, le) => '<span class="wbMark' + Et.edge + (Et.now ? " wbNowMark" : "") + '" style="left:' + Rt(Et.t) + '">' + le + "</span>";
    return '<div class="wbCard wbHc wbHourly">' + y + (J.length > 1 ? '<div class="wbTabs"><div class="wbSegments" role="group">' + J.map((Et) => '<button aria-pressed="' + (Et === $) + '" data-wb="hourly-mode" data-mode="' + Et + '" data-wb-focus="hourly-mode-' + Et + '">' + _t(xt.modes[Et]) + "</button>").join("") + "</div></div>" : "") + '<div class="wbStripScroll wbPaged" tabindex="0" aria-label="' + _t(xt.nextHours) + '" data-span="' + It + '" data-start="' + Wt + '"><div class="wbStrip" style="--wb-u:calc(100cqw / ' + It + ");width:calc(var(--wb-u) * " + (vt.b - it.a) / ce + ')">' + // a stop every two hours (Matt, 1 Nov): a swipe settles on one, a flick runs on past several
    [...Array(Math.floor((vt.b - it.a) / (2 * ce)) + 1)].map((Et, le) => '<i class="wbSnap" style="left:' + Rt(it.a + le * 2 * ce) + '"></i>').join("") + '<div class="wbDays">' + ft.map((Et, le) => {
      var me;
      return '<span class="wbDaySpan" style="width:calc(var(--wb-u) * ' + ((Et.b - Et.a) / ce).toFixed(3) + ')"><button class="wbDayName" data-wb="hours-day" data-hours="' + (le === 0 ? Wt : ((((me = Et.page) == null ? void 0 : me.a) ?? Et.a) - it.a) / ce) + '" data-wb-focus="hours-day-' + le + '">' + _t(Et.label) + "</button></span>";
    }).join("") + '</div><div class="wbRow wbTimes">' + Vt.map((Et) => we(Et, _t(Et.label))).join("") + "</div>" + (l === "line" ? '<div class="wbSky wbLineSky">' + Ha(c, it, vt, Vt, G, Rt) : '<div class="wbSky"><div class="wbSkyArt" style="left:' + Rt(Ct.getTime()) + ";width:calc(var(--wb-u) * " + zt * 24 + ')"><canvas data-wb-strip="hourly"' + (l === "smooth" ? "" : ' class="wbPixels"') + "></canvas></div>") + (G > it.a ? '<i class="wbPast" style="width:' + Rt(Math.min(G, vt.b)) + '"></i><i class="wbNowLine" style="left:' + Rt(G) + '"></i>' : "") + ft.slice(1).map((Et) => '<i class="wbMidnight" style="left:' + Rt(Et.a) + '"></i>').join("") + '</div><div class="wbRow wbValues">' + Vt.map((Et) => {
      if (!Et.entry) return "";
      const [le, me] = Or(c, Et.entry, $);
      return we(Et, '<span class="wbPrimaryV">' + _t(le) + '</span><span class="wbSecondary">' + _t(me) + "</span>");
    }).join("") + "</div></div></div></div>";
  }
  function Ir(c) {
    const m = c1, w = m.findIndex(([$]) => $ >= c);
    if (w <= 0) return "rgb(" + m[w < 0 ? m.length - 1 : 0][1].join(",") + ")";
    const [y, R] = m[w - 1], [G, Z] = m[w], J = (c - y) / (G - y);
    return "rgb(" + R.map(($, et) => Math.round($ + (Z[et] - $) * J)).join(",") + ")";
  }
  function Bn(c, m, w) {
    var Rt;
    const y = gt("daily").filter((Ct) => be(Ct.templow) && be(Ct.temperature)).slice(0, 7);
    if (!y.length) return "";
    const R = Math.min(...y.map((Ct) => Number(Ct.templow))), G = Math.max(...y.map((Ct) => Number(Ct.temperature))), Z = Math.max(1, G - R), J = (Ct) => Math.max(0, Math.min(100, (Ct - R) / Z * 100)).toFixed(2), $ = /F/.test(_n(c, ot(c, "daily"), "temperature")), et = (Ct) => $ ? (Ct - 32) / 1.8 : Ct, it = "linear-gradient(90deg," + [0, 0.25, 0.5, 0.75, 1].map((Ct) => Ir(et(R + Ct * Z)) + " " + Ct * 100 + "%").join(",") + ")", vt = (Rt = Fe(c, m, "temperature")) == null ? void 0 : Rt.value;
    return '<div class="wbCard wbHc wbHourly wbBars' + (Ut(gt("hourly").filter((Ct) => new Date(Ct.datetime).getTime() > Date.now() - ce)).length > 1 ? " wbTabbed" : "") + '">' + w + '<div class="wbDayBars" role="list">' + y.map((Ct, zt) => {
      const Pt = Mt(c, Ct), ft = Hi(new Date(Ct.datetime), /* @__PURE__ */ new Date()), Wt = Number(Ct.templow), Vt = Number(Ct.temperature);
      return '<div class="wbDayBar" role="listitem" aria-label="' + _t(ra(xt.rangeRow, { day: Pt, low: Me(c, Wt), high: Me(c, Vt) })) + '"><span class="wbRangeDay">' + _t(Pt) + "</span>" + se(Ct.condition, 40, !1, "r" + zt) + '<span class="wbRangeLo">' + _t(Me(c, Wt)) + '</span><span class="wbRangeTrack"><i class="wbRangeFill" style="background:' + it + ";clip-path:inset(0 " + (100 - J(Vt)) + "% 0 " + J(Wt) + '% round 4px)"></i>' + (ft && be(vt) ? '<i class="wbRangeNow" style="left:' + J(Number(vt)) + '%"></i>' : "") + '</span><span class="wbRangeHi">' + _t(Me(c, Vt)) + "</span></div>";
    }).join("") + "</div></div>";
  }
  const Gi = [[-120, "#0d1530"], [-60, "#1c2550"], [-15, "#c9707a"], [30, "#f2a46a"], [60, "#b49bc8"], [90, "#5aa5e6"]], $i = [[-90, "#5aa5e6"], [-60, "#a99bd0"], [-30, "#f0a54a"], [15, "#c45a5a"], [60, "#3a2a5c"], [120, "#0d1530"]], Ui = (c, m) => {
    if (m <= c[0][0]) return c[0][1];
    for (let w = 1; w < c.length; w++) if (m <= c[w][0]) {
      const [y, R] = c[w - 1], [G, Z] = c[w];
      return tg(R, Z, (m - y) / (G - y));
    }
    return c[c.length - 1][1];
  }, rn = (c, m, w) => {
    if (!m || !w) return Gi[5][1];
    const y = (c.getTime() - w.getTime()) / Ze;
    return y >= -90 ? Ui($i, y) : Ui(Gi, (c.getTime() - m.getTime()) / Ze);
  }, Vs = (c) => (c >= 60 ? Math.floor(c / 60) + "h " : "") + c % 60 + "m";
  function co(c) {
    const m = Ft, { rise: w, set: y } = Oi(c, m), R = w && y ? Math.round((y.getTime() - w.getTime()) / Ze) : 0, G = Math.floor(R / 60), Z = R % 60, J = (we) => we ? na(we, c) : "–", $ = new Date(m);
    $.setDate($.getDate() + 1);
    const et = Oi(c, $), it = et.rise && et.set ? Math.round((et.set.getTime() - et.rise.getTime()) / Ze) : 0, vt = new Date(m);
    vt.setDate(vt.getDate() - 1);
    const It = !!(w && y && m >= w && m <= y), Rt = !!(w && m < w), Ct = It ? w : Rt ? Oi(c, vt).set : y, zt = It ? y : Rt ? w : et.rise, Pt = Ct && zt ? Math.min(1, Math.max(0, (m.getTime() - Ct.getTime()) / (zt.getTime() - Ct.getTime()))) : 0, ft = zt ? Math.max(0, Math.round((zt.getTime() - m.getTime()) / Ze)) : 0, Wt = zt ? Vs(ft) : "–", Vt = It ? xt.untilSunset : xt.untilSunrise;
    return ua({
      icon: de.sunny,
      name: xt.sun,
      sub: R ? ra(xt.daylightShort, { hours: G, minutes: Z }) : void 0,
      cls: "wbSunTile",
      callouts: [[xt.callout.riseTomorrow, J(et.rise)], [xt.callout.setTomorrow, J(et.set)], ...it ? [[xt.callout.dayTomorrow, Math.floor(it / 60) + "h " + it % 60 + "m"]] : []],
      zone: '<div class="wbSunZone" style="background:' + rn(m, w, y) + '"><svg class="wbSunTrack" data-up="' + (It ? 1 : 0) + '" data-f="' + Pt.toFixed(4) + '" aria-hidden="true"></svg><div class="wbSunCount"><span class="wbSunLeft">' + _t(Wt) + '</span><span class="wbSunWord">' + _t(Vt) + '</span></div><span class="wbSunAt wbSunRise">' + _t(J(w)) + '</span><span class="wbSunAt wbSunSet">' + _t(J(y)) + "</span></div>" + // at M, the countdown alone (Matt, 10 Nov): M's zone has room for one line
      Cs(ja(Wt, ""))
    });
  }
  const Be = 22;
  function ci(c) {
    const m = Math.round(c.clientWidth), w = Math.round(c.clientHeight), y = Be, R = y / 2, G = m + "x" + w + ":" + c.dataset.f + ":" + c.dataset.up;
    if (m < y * 3 || w < y * 3 || c.dataset.drawn === G) return;
    c.dataset.drawn = G;
    const Z = "M" + R + " " + (w - y) + "V" + y + "A" + R + " " + R + " 0 0 1 " + y + " " + R + "H" + (m - y) + "A" + R + " " + R + " 0 0 1 " + (m - R) + " " + y + "V" + (w - y), J = "M" + (m - R) + " " + (w - y) + "A" + R + " " + R + " 0 0 1 " + (m - y) + " " + (w - R) + "H" + y + "A" + R + " " + R + " 0 0 1 " + R + " " + (w - y), $ = 16, et = 6, it = "M" + $ + " 0H" + (m - $) + "A" + $ + " " + $ + " 0 0 1 " + m + " " + $ + "V" + (w - $) + "A" + $ + " " + $ + " 0 0 1 " + (m - $) + " " + w + "H" + $ + "A" + $ + " " + $ + " 0 0 1 0 " + (w - $) + "V" + $ + "A" + $ + " " + $ + " 0 0 1 " + $ + " 0ZM" + (y + et) + " " + y + "A" + et + " " + et + " 0 0 0 " + y + " " + (y + et) + "V" + (w - y - et) + "A" + et + " " + et + " 0 0 0 " + (y + et) + " " + (w - y) + "H" + (m - y - et) + "A" + et + " " + et + " 0 0 0 " + (m - y) + " " + (w - y - et) + "V" + (y + et) + "A" + et + " " + et + " 0 0 0 " + (m - y - et) + " " + y + "Z", vt = c.dataset.up === "1", It = Number(c.dataset.f) || 0, Rt = "http://www.w3.org/2000/svg";
    c.setAttribute("viewBox", "0 0 " + m + " " + w);
    const Ct = document.createElementNS(Rt, "path");
    Ct.setAttribute("d", vt ? Z : J), c.replaceChildren(Ct);
    const zt = Ct.getTotalLength(), Pt = Ct.getPointAtLength(zt * It), ft = vt ? zt : 0;
    c.innerHTML = '<defs><mask id="' + T + 'sun-day"><path d="' + Z + '" fill="none" stroke="#fff" stroke-width="' + y * 2 + '"></path></mask><mask id="' + T + 'sun-done"><path d="' + Z + '" fill="none" stroke="#fff" stroke-width="' + y * 2 + '" stroke-dasharray="' + (vt ? (ft * It).toFixed(1) + " " + (ft + 1).toFixed(1) : "0 99999") + '"></path></mask></defs><path class="wbSunBand" fill-rule="evenodd" d="' + it + '"></path><path class="wbSunBand wbSunDay" fill-rule="evenodd" d="' + it + '" mask="url(#' + T + 'sun-day)"></path><path class="wbSunBand wbSunDone" fill-rule="evenodd" d="' + it + '" mask="url(#' + T + 'sun-done)"></path><circle class="wbSunDot' + (vt ? "" : " wbSunNight") + '" cx="' + Pt.x.toFixed(1) + '" cy="' + Pt.y.toFixed(1) + '" r="' + R + '"></circle>';
  }
  const Ao = typeof ResizeObserver == "function" ? new ResizeObserver((c) => c.forEach((m) => ci(m.target))) : null;
  function Yi() {
    Ao == null || Ao.disconnect(), _.querySelectorAll("svg.wbSunTrack").forEach((c) => {
      ci(c), Ao == null || Ao.observe(c);
    });
  }
  function js(c, m, w) {
    const y = (Z) => T + "moon-" + Z, R = c > 0.995 ? "" : '<path class="wbMoonNight" filter="url(#' + y("terminator") + ')" d="' + eg(61, 61, 57.9, c) + '"' + (m ? ' transform="translate(122 0) scale(-1 1)"' : "") + "></path>", G = (Z, J, $, et, it, vt) => '<filter id="' + y(Z) + '" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="' + J + '" numOctaves="' + $ + '" seed="' + et + '"></feTurbulence><feColorMatrix values="0.33 0.33 0.33 0 0 0.33 0.33 0.33 0 0 0.33 0.33 0.33 0 0 0 0 0 0 1"></feColorMatrix><feComponentTransfer>' + ["R", "G", "B"].map((It) => "<feFunc" + It + ' type="linear" slope="' + it + '" intercept="' + vt + '"></feFunc' + It + ">").join("") + "</feComponentTransfer></filter>";
    return '<svg class="wbMoonArt" width="122" height="122" viewBox="0 0 122 122" aria-hidden="true"><defs><radialGradient id="' + y("fill") + '" cx="0.42" cy="0.38" r="0.68"><stop offset="0" stop-color="#ECECE8"></stop><stop offset="0.7" stop-color="#D2D2CD"></stop><stop offset="1" stop-color="#ACACA7"></stop></radialGradient><clipPath id="' + y("clip") + '"><circle cx="61" cy="61" r="54.9"></circle></clipPath><filter id="' + y("soften") + '" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2.6"></feGaussianBlur></filter><filter id="' + y("glow") + '" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.2"></feGaussianBlur></filter><filter id="' + y("terminator") + '" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="1"></feGaussianBlur></filter>' + G("mottle", "0.045", 4, 3, 1.8, -0.4) + G("grain", "1.2", 2, 7, 2, -0.5) + '</defs><g clip-path="url(#' + y("clip") + ')"><circle cx="61" cy="61" r="54.9" fill="url(#' + y("fill") + ')"></circle><g' + (w ? ' transform="rotate(180 61 61)"' : "") + '><g class="wbMaria" filter="url(#' + y("soften") + ')">' + ng.map(([Z, J, $, et, it, vt]) => '<ellipse cx="' + Z + '" cy="' + J + '" rx="' + $ + '" ry="' + et + '" fill-opacity="' + vt + '" transform="rotate(' + it + " " + Z + " " + J + ')"></ellipse>').join("") + "</g>" + ig.map(([Z, J, $]) => '<circle class="wbCrater" cx="' + Z + '" cy="' + J + '" r="' + $ + '"></circle>').join("") + '<g class="wbRays" filter="url(#' + y("glow") + ')">' + rg.map(([Z, J]) => '<line x1="54.4" y1="95" x2="' + Z + '" y2="' + J + '"></line>').join("") + '</g><g class="wbBrightSpots" filter="url(#' + y("glow") + ')">' + pu.map(([Z, J, $]) => '<circle cx="' + Z + '" cy="' + J + '" r="' + $ * 2 + '"></circle>').join("") + "</g>" + pu.map(([Z, J, $]) => '<circle class="wbBrightCenter" cx="' + Z + '" cy="' + J + '" r="' + $ + '"></circle>').join("") + '</g><rect class="wbMottle" width="122" height="122" filter="url(#' + y("mottle") + ')"></rect><rect class="wbGrain" width="122" height="122" filter="url(#' + y("grain") + ')"></rect>' + R + '</g><circle cx="61" cy="61" r="54.9" fill="none" stroke="#B4B4B4" stroke-width="0.2"></circle></svg>';
  }
  function Fr(c) {
    const m = Y, w = qi(c), y = (w == null ? void 0 : w.lat) ?? 0, R = yc(m), G = lu(c), Z = G ? c.states[G] : void 0, J = ii(Z) && _1.includes(Z.state) ? Z.state : $1(R.phase), { rise: $, set: et } = w ? G1(m, w.lat, w.lon) : {}, it = R.phase > 0.5 != y < 0, vt = ee(Math.round(R.fraction * 100), c.locale) + "%", It = $ ?? et;
    return It && na(It, c), ua({
      icon: de.night,
      name: xt.moon,
      sub: xt.phases[J],
      callouts: [...$ ? [[xt.callout.moonrise, na($, c)]] : [], ...et ? [[xt.callout.moonset, na(et, c)]] : [], [xt.callout.lit, vt]],
      // at M, how much of it is lit (Matt, 10 Nov)
      zone: '<div class="wbMoonBox">' + js(R.fraction, it, y < 0) + "</div>" + Cs(ja(ee(Math.round(R.fraction * 100), c.locale), "%"))
    });
  }
  function Zt(c, m) {
    var Ct;
    const w = Fe(c, m, "wind_speed");
    if (!w || !be(w.value)) return "";
    const y = Fe(c, m, "wind_gust_speed"), R = Fe(c, m, "wind_bearing"), G = R && be(R.value) ? Number(R.value) : void 0, Z = K1(Number(w.value), (Ct = w.stateObj.attributes) == null ? void 0 : Ct.wind_speed_unit), J = Hs(c, w.stateObj, "wind_speed", w.value), $ = G !== void 0 ? xt.cardinal[S1[((G + 11.25) / 22.5 | 0) % 16]] : void 0, et = y ? iu(c, y.stateObj, "wind_gust_speed", y.value) : void 0, it = [$ ? ra(xt.windFrom, { direction: $ }) : void 0, Z !== void 0 ? Z + " " + xt.beaufort : void 0].filter(Boolean).join(" · ") || et, vt = (zt, Pt) => {
      const ft = (zt - 90) * Math.PI / 180;
      return [100 + Pt * Math.cos(ft), 100 + Pt * Math.sin(ft)];
    }, It = Array.from({ length: 36 }, (zt, Pt) => Pt * 10).map((zt) => {
      const Pt = zt % 90 === 0, [ft, Wt] = vt(zt, 97), [Vt, we] = vt(zt, Pt ? 83 : 89);
      return '<line class="wbTick' + (Pt ? " wbMajor" : "") + '" x1="' + ft + '" y1="' + Wt + '" x2="' + Vt + '" y2="' + we + '"></line>';
    }).join(""), Rt = [["n", 0], ["e", 90], ["s", 180], ["w", 270]].map(([zt, Pt]) => {
      const [ft, Wt] = vt(Pt, 64);
      return '<text class="wbLetter' + (zt === "n" ? " wbNorth" : "") + '" x="' + ft + '" y="' + Wt + '">' + _t(xt.cardinal[zt]) + "</text>";
    }).join("");
    return ua({ icon: de.windy, name: xt.wind, sub: it, cls: "wbWind", visual: '<svg viewBox="0 0 200 200" aria-hidden="true">' + It + Rt + (G !== void 0 ? '<path class="wbMarker" transform="rotate(' + G + ' 100 100)" d="M 100 24 L 91 5 L 109 5 Z"></path>' : "") + '<circle class="wbDisc" cx="100" cy="100" r="46"></circle><text class="wbSpeed" x="100" y="102">' + _t(J.number) + '</text><text class="wbSpeedUnit" x="100" y="124">' + _t(J.unit) + "</text></svg>" });
  }
  const kt = (c, m) => {
    if (c < 3) return xt.advice.fine;
    if (c < 8) return xt.advice.sunblock;
    const w = Date.now(), y = gt("hourly").find((R) => R.uv_index != null && new Date(R.datetime).getTime() > w && R.uv_index < 6);
    return y && new Date(y.datetime).toDateString() === (/* @__PURE__ */ new Date()).toDateString() ? ra(xt.advice.avoidUntil, { time: na(new Date(y.datetime), m) }) : xt.advice.avoidToday;
  };
  function ve(c, m) {
    const w = Fe(c, m, "uv_index");
    if (!w || !be(w.value)) return "";
    const y = Number(w.value), R = xt.uvLevel[ru(y)], G = /* @__PURE__ */ new Date();
    G.setHours(23, 59, 59, 999);
    const Z = gt("hourly").filter((it) => it.uv_index != null && new Date(it.datetime) > /* @__PURE__ */ new Date() && new Date(it.datetime) <= G).reduce((it, vt) => !it || vt.uv_index > it.uv ? { uv: vt.uv_index, time: new Date(vt.datetime) } : it, void 0), J = C1[ru(y)], $ = 216 * Math.min(1, Math.max(0.08, 0.4 + (y - 4.5) * (0.5 / 5.5))), et = '<svg class="wbUvArt" viewBox="0 0 216 198" preserveAspectRatio="xMinYMin slice" aria-hidden="true"><defs><radialGradient id="' + T + 'uv-sun" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="' + $.toFixed(1) + '"><stop offset="0" style="stop-color:color-mix(in srgb, ' + J + ' 28%, #fff6dd)"></stop><stop offset=".62" style="stop-color:color-mix(in srgb, ' + J + ' 62%, #fff6dd)"></stop><stop offset="1" style="stop-color:' + J + '"></stop></radialGradient></defs><circle class="wbUvSun" cx="0" cy="0" r="' + $.toFixed(1) + '" fill="url(#' + T + 'uv-sun)"></circle></svg><div class="wbUvBig"><span class="wbUvNum">' + _t(ee(Math.round(y), c.locale)) + '</span><span class="wbUvWord">' + _t(R) + "</span></div>" + Cs(ja(ee(Math.round(y), c.locale), ""));
    return ua({
      icon: de.sunnyAlert,
      name: xt.metrics.uv_index,
      sub: Z && Z.uv > y ? ra(xt.uvPeak, { level: R, uv_index: ee(Math.round(Z.uv), c.locale), time: na(Z.time, c) }) : R,
      zone: et,
      cls: "wbUv",
      callouts: [kt(y, c), [xt.callout.now, ee(Math.round(y), c.locale) + " · " + R], [xt.callout.peak, Z && Z.uv > y ? ee(Math.round(Z.uv), c.locale) + " at " + na(Z.time, c) : xt.callout.now]]
    });
  }
  function Yt(c) {
    const m = gt("daily")[0], w = M.temperatureHistory;
    if (!m || new Date(m.datetime).toDateString() !== (/* @__PURE__ */ new Date()).toDateString() || !be(m.temperature) || !w || w.dailyHighs.length < m1) return "";
    const y = Number(m.temperature), R = w.dailyHighs.reduce((Pt, ft) => Pt + ft, 0) / w.dailyHighs.length, G = Math.round(y - R) || 0, Z = G > 0 ? "above" : G < 0 ? "below" : "same", J = [...w.days, { date: /* @__PURE__ */ new Date(), high: y, today: !0 }], $ = J.map((Pt) => Pt.high).concat(R), et = Math.min(...$) - 1, it = Math.max(...$) + 1, vt = (Pt) => (1 - (Pt - et) / (it - et)) * 100, It = (Pt) => (Pt + 0.5) / J.length * 100, Rt = J.map((Pt, ft) => [It(ft), vt(Pt.high)]), Ct = Rt.map(([Pt, ft], Wt) => (Wt ? "L" : "M") + Pt.toFixed(2) + " " + ft.toFixed(2)).join(""), zt = '<div class="wbCompareBars wbTrend" aria-hidden="true"><div class="wbTrendPlot"><svg viewBox="0 0 100 100" preserveAspectRatio="none"><defs><linearGradient id="' + T + 'trend" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--primary)" stop-opacity=".28"></stop><stop offset="1" style="stop-color:var(--primary)" stop-opacity="0"></stop></linearGradient></defs><path class="wbTrendArea" d="' + Ct + "L" + Rt[Rt.length - 1][0].toFixed(2) + " 100L" + Rt[0][0].toFixed(2) + ' 100Z" fill="url(#' + T + 'trend)"></path><line class="wbAvgLine" x1="0" x2="100" y1="' + vt(R).toFixed(2) + '" y2="' + vt(R).toFixed(2) + '" vector-effect="non-scaling-stroke"></line><path class="wbTrendLine" d="' + Ct + '" vector-effect="non-scaling-stroke"></path></svg><span class="wbTrendAvg" style="top:' + vt(R).toFixed(2) + '%">' + _t(Me(c, R)) + "</span>" + J.map((Pt, ft) => {
      const Wt = Pt.today ? " wbToday" : "", Vt = "left:" + It(ft).toFixed(2) + "%;top:" + vt(Pt.high).toFixed(2) + "%";
      return '<i class="wbTrendDot' + Wt + '" style="' + Vt + '"></i><span class="wbAvgValue' + Wt + '" style="' + Vt + '">' + _t(Me(c, Pt.high)) + "</span>";
    }).join("") + '</div><div class="wbTrendDays">' + J.map((Pt, ft) => '<span class="wbAvgDay' + (Pt.today ? " wbToday" : "") + '" style="left:' + It(ft).toFixed(2) + '%">' + _t(H1(Pt.date, c)) + "</span>").join("") + "</div></div>";
    return ua({
      icon: de.chartLine,
      name: xt.metrics.compared_to_average,
      double: !0,
      sub: ra(xt.highsLastDays, { days: w.days.length }),
      visual: '<div class="wbCompare"><div class="wbCompareText"><div class="wbCompareNumber">' + (G > 0 ? "+" : "") + _t(Me(c, G)) + '</div><div class="wbCompareWords">' + _t(xt.average[Z]) + '</div><div class="wbCompareTemps">' + _t(ra(xt.todayVsAverage, { today: Me(c, y), average: Me(c, R) })) + "</div></div>" + zt + "</div>"
    });
  }
  function qe(c, m) {
    const w = Fe(c, m, "humidity");
    if (!w || !be(w.value)) return "";
    const y = Fe(c, m, "dew_point"), R = Math.max(0, Math.min(100, Number(w.value)));
    return ua({
      icon: de.waterPercent,
      name: xt.metrics.humidity,
      sub: y && be(y.value) ? ra(xt.dewPoint, { dew_point: Me(c, y.value) }) : void 0,
      backdrop: '<div class="wbWater" style="height:' + R + '%"><div class="wbMist"></div><div class="wbBody"></div><div class="wbHaze wbOne"></div><div class="wbHaze wbTwo"></div></div>',
      visual: '<div class="wbWaterValue">' + ja(ee(Math.round(Number(w.value)), c.locale), "%") + "</div>"
    });
  }
  function Ua(c, m) {
    var Pt, ft, Wt;
    const w = Fe(c, m, "pressure");
    if (!w || !be(w.value)) return "";
    const y = Number(w.value), R = (Pt = w.stateObj.attributes) == null ? void 0 : Pt.pressure_unit, G = su(y, R), Z = ((ft = M.pressureHistory) == null ? void 0 : ft.entityId) === w.stateObj.entity_id ? su(M.pressureHistory.value, R) : void 0;
    let J;
    if (G !== void 0 && Z !== void 0) {
      const Vt = G - Z;
      J = Vt >= Zp ? "rising" : Vt <= -Zp ? "falling" : "steady";
    }
    const $ = Hs(c, w.stateObj, "pressure", Math.round(y)), et = w.stateObj, it = (Vt) => R === "inHg" ? Math.round(Vt * 100) / 100 : Math.round(Vt), vt = (Vt) => iu(c, et, "pressure", it(Vt)), It = Z !== void 0 ? M.pressureHistory.value : void 0, Rt = It !== void 0 ? it(y - It) : void 0, Ct = (Wt = et.entity_id) != null && Wt.startsWith("weather.") ? gt("hourly").find((Vt) => be(Vt.pressure) && new Date(Vt.datetime).getTime() >= Date.now() + 3 * ce - 30 * Ze) : void 0, zt = [
      ...J ? [xt.advice[J]] : [],
      ...It !== void 0 ? [[xt.callout.hoursAgo, vt(It)], [xt.callout.change, (Rt > 0 ? "+" : Rt < 0 ? "−" : "") + vt(Math.abs(Rt))]] : [],
      ...Ct ? [[xt.callout.inHours, vt(Number(Ct.pressure))]] : []
    ];
    return ua({
      icon: de.gauge,
      name: xt.metrics.pressure,
      sub: J ? xt.pressure[J] : void 0,
      cls: "wbPressure",
      callouts: zt,
      zone: '<div class="wbTapeRow"><div class="wbTapeValue">' + ja($.number) + '<span class="wbTapeUnit">' + _t($.unit) + "</span></div>" + (G !== void 0 ? Pn(c, G) : "") + "</div>"
    });
  }
  function Pn(c, m) {
    const R = Math.floor(m) - 11;
    return '<svg class="wbTape" viewBox="0 0 76 200" preserveAspectRatio="xMaxYMid meet" aria-hidden="true">' + Array.from({ length: 24 }, (G, Z) => R + Z).map((G) => {
      const Z = 100 - (G - m) * 9;
      if (Z < 22 || Z > 178) return "";
      const J = G % 5 === 0;
      return '<g opacity="' + Math.max(0.15, 1 - Math.abs(Z - 100) / 100) + '"><line class="wbTapeTick" x1="' + (J ? 2 : 8) + '" x2="26" y1="' + Z + '" y2="' + Z + '"></line>' + (J ? '<text class="wbTapeLabel" x="33" y="' + Z + '">' + _t(ee(G, c.locale, { useGrouping: !1 })) + "</text>" : "") + "</g>";
    }).join("") + '<text class="wbTapeEnd" x="14" y="8">' + _t(xt.high) + '</text><text class="wbTapeEnd" x="14" y="192">' + _t(xt.low) + '</text><line class="wbTapeMarker" x1="0" x2="30" y1="100" y2="100"></line></svg>';
  }
  function zs(c) {
    var $, et;
    const m = xc(c), w = m ? c.states[m] : void 0;
    if (!w || (($ = M.rain) == null ? void 0 : $.entityId) !== m || !be(M.rain.change)) return "";
    const y = ((et = w.attributes) == null ? void 0 : et.unit_of_measurement) ?? "", R = ot(c, "hourly"), G = Date.now() + Sa, Z = gt("hourly").filter((it) => it.precipitation != null && new Date(it.datetime).getTime() <= G), J = Z.reduce((it, vt) => it + Number(vt.precipitation), 0);
    return ua({
      icon: de.rainy,
      name: xt.metrics.precipitation,
      sub: R && Z.length ? ra(xt.rainExpected, { amount: ee(J, c.locale, { maximumFractionDigits: 1 }) + " " + _n(c, R, "precipitation") }) : xt.rainLast24h,
      visual: ja(ee(M.rain.change, c.locale, { maximumFractionDigits: 1 }), y) + (Z.length > 1 ? og(Z.map((it) => ({ label: "", value: Number(it.precipitation) }))) : "")
    });
  }
  function Zi(c, m) {
    const w = Fe(c, m, "visibility");
    if (!w || !be(w.value)) return "";
    const y = Hs(c, w.stateObj, "visibility", w.value), R = Y0(Number(w.value), _n(c, w.stateObj, "visibility"));
    return ua({
      icon: de.eyeOutline,
      name: xt.metrics.visibility,
      sub: xt.visibilityLevel[Z0(R)],
      visual: '<div class="wbSea"><canvas class="wbSeaArt" data-wb-sea="' + R + '" aria-hidden="true"></canvas><div class="wbSeaFact">' + _t(qr(c, R)) + '</div><div class="wbSeaValue">' + ja(y.number, y.unit) + "</div></div>"
    });
  }
  function qr(c, m) {
    var G;
    const w = U0((G = c.config) == null ? void 0 : G.country, m);
    if (w) return ra(xt.visibilityLandmarks, { from: w.from, to: w.to });
    const y = m / w1 * 60;
    if (y < 60) {
      const Z = y < 5 ? Math.max(1, Math.round(y)) : 5 * Math.round(y / 5);
      if (Z < 60) return ra(xt.walkMinutes, { minutes: ee(Z, c.locale) });
    }
    const R = Math.max(1, Math.round(y / 30) / 2);
    return R < 8 ? ra(xt.walkHours, { hours: ee(R, c.locale) }) : xt.walkDay;
  }
  function Gs(c) {
    M.categories === void 0 && si(c);
    const m = qt(c), w = ($) => $.map((et) => c.states[et]).filter(ii), y = w(m.air), R = w(m.pollen);
    if (!y.length && !R.length) return "";
    const G = [...y, ...R], Z = ($) => R.includes($) ? de.flower : de.airFilter, J = G.find(($) => $.entity_id === dt.aq);
    return J ? $s(c, J, Z(J)) : '<div class="wbCard wbHc wbAq"><div class="wbHeader"><h2 class="wbTitle">' + _t(xt.airQuality) + '</h2></div><div class="wbAqTiles">' + G.map(($) => '<button class="wbTile" data-wb="aq-open" data-entity="' + _t($.entity_id) + '"><span class="wbChip">' + Qo(Z($)) + '</span><span class="wbText"><span class="wbName">' + _t(Mn(c, $)) + '</span><span class="wbSub">' + _t(Ko(c, $)) + "</span></span></button>").join("") + "</div></div>";
  }
  function $s(c, m, w) {
    var it, vt, It;
    const y = ((it = m.attributes) == null ? void 0 : it.unit_of_measurement) ?? "", R = ((vt = m.attributes) == null ? void 0 : vt.device_class) === "pm25" && y === Qp && be(m.state), G = Number(m.state), Z = R ? _s(G) : void 0, J = ((It = M.aqHistory) == null ? void 0 : It.entityId) === m.entity_id ? M.aqHistory.points : void 0, $ = (Rt) => Math.min(100, Math.max(0, Rt / Ss * 100));
    let et;
    if (J && J.length > 1) et = du(J, (Rt) => (ee(Rt, c.locale, { maximumFractionDigits: 1 }) + " " + y).trim());
    else if (Z) {
      let Rt = 0;
      const Ct = gh.map(([zt, Pt]) => {
        const ft = $(Math.min(Pt, Ss)), Wt = Jp[zt] + " " + Rt + "% " + ft + "%";
        return Rt = ft, Wt;
      });
      et = '<div class="wbScale" role="meter" aria-label="' + _t(xt.fineParticles) + '" aria-valuemin="0" aria-valuemax="' + Ss + '" aria-valuenow="' + G + '" style="background:linear-gradient(to right, ' + Ct.join(", ") + ')"><i style="left:' + $(G) + '%"></i></div><div class="wbGraphNote"><span>0</span><span>' + Ss + " " + Qp + "</span></div>";
    } else et = '<span class="wbGraphNote"><span>' + _t(Ko(c, m)) + "</span></span>";
    return '<div class="wbCard wbHc wbAq wbAqOpen"><div class="wbOpen"><div class="wbOpenHead"><span class="wbChip">' + Qo(w) + '</span><span class="wbText"><span class="wbName">' + _t(Mn(c, m)) + '</span><span class="wbSub">' + _t(Ko(c, m)) + (Z ? " · " + _t(xt.aqLevel[Z]) : "") + '</span></span><button class="wbBack" title="' + _t(xt.back) + '" data-wb="aq-close">' + Qo(de.back) + '</button></div><div class="wbGraph">' + et + "</div></div></div>";
  }
  const Lo = { good: "Good", fair: "Fair", moderate: "Moderate", poor: "Poor", very_poor: "Very poor", extremely_poor: "Extremely poor" }, Wr = (c) => c <= 50 ? "Good" : c <= 100 ? "Moderate" : c <= 150 ? "Unhealthy for some" : c <= 200 ? "Unhealthy" : c <= 300 ? "Very unhealthy" : "Hazardous";
  function To(c) {
    const m = /* @__PURE__ */ new Map();
    return Object.values(c.states || {}).filter((w) => {
      var y;
      return w.entity_id.startsWith("sensor.") && Fs.includes(((y = w.attributes) == null ? void 0 : y.device_class) ?? "") && ii(w) && Wi(c, w.entity_id);
    }).sort((w, y) => w.entity_id.localeCompare(y.entity_id)).forEach((w) => {
      m.has(w.attributes.device_class) || m.set(w.attributes.device_class, w);
    }), Fs.map((w) => m.get(w)).filter(Boolean);
  }
  const Do = (c) => Object.values(c.states || {}).filter((m) => {
    var w, y;
    return m.entity_id.startsWith("sensor.") && ii(m) && Wi(c, m.entity_id) && (((y = (w = c.entities) == null ? void 0 : w[m.entity_id]) == null ? void 0 : y.translation_key) ?? m.entity_id).toLowerCase().includes("pollen");
  }), di = ["none", "very_low", "low", "moderate", "high", "very_high"], Ya = (c) => be(c.state) ? Number(c.state) : di.indexOf(String(c.state).toLowerCase().replace(/ /g, "_")), pi = (c) => {
    const m = String(c).replace(/_/g, " ");
    return m[0].toUpperCase() + m.slice(1);
  }, Vr = (c, m, w) => {
    const y = w ? c === "aqi" ? m <= 50 ? "good" : m <= 100 ? "moderate" : "poor" : c === "pm25" ? _s(m) : null : null;
    return y === "good" || y === "fair" ? xt.advice.window : y === "moderate" || y === null ? xt.advice.fine : xt.advice.closed;
  }, Us = ["good", "fair", "moderate", "poor", "very_poor", "extremely_poor"], po = (c) => Us[c <= 50 ? 0 : c <= 100 ? 1 : c <= 150 ? 2 : c <= 200 ? 3 : c <= 300 ? 4 : 5], ui = "M43 43q1 8 0 10M77 42q1 8 -1 10", Eo = {
    good: [ui, "M34 69Q61 98 86 67"],
    fair: [ui, "M40 74Q61 89 81 72"],
    moderate: [ui, "M41 79Q60 76 80 81"],
    poor: [ui, "M41 85Q60 73 80 86"],
    very_poor: ["M36 38l13 5M84 37l-13 5M43 48q1 7 0 9M77 47q1 7 -1 9", "M37 90Q60 64 84 89"],
    extremely_poor: ["M37 41l12 11M49 41l-12 11M71 40l12 11M83 40l-12 11", "M36 84q6 -8 12 0t12 0t12 0t12 0"]
  }, Bo = (c) => '<svg class="wbAqFace" viewBox="0 0 120 120" aria-hidden="true"><path d="M60 9C89 8 112 32 110 61C109 90 87 112 58 111C30 110 9 88 10 59C11 31 33 10 63 12"></path><path class="wbAqEyes" d="' + Eo[c][0] + '"></path><path d="' + Eo[c][1] + '"></path></svg>';
  function sn(c) {
    const m = To(c), w = m[0];
    if (!w) return ua({ icon: de.airFilter, name: xt.airQuality, sub: xt.noAir, visual: ja("–", ""), cls: "wbBase" });
    const y = w.attributes.device_class, R = Number(w.state), G = be(w.state), Z = y === "aqi" && G ? Wr(R) : y === "pm25" && G ? Lo[_s(R)] : Ko(c, w), J = G ? ee(Math.round(R), c.locale) : String(w.state), $ = y === "aqi" ? "AQI" : w.attributes.unit_of_measurement || "", et = G && y === "aqi" ? po(R) : G && y === "pm25" ? _s(R) : null;
    return ua(et ? {
      icon: de.airFilter,
      name: xt.airQuality,
      sub: Z,
      cls: "wbAqSmile",
      zone: '<div class="wbAqFill" style="background:' + Jp[et] + '">' + Bo(et) + '<div class="wbAqBig"><span class="wbAqNum">' + _t(J) + "</span>" + ($ ? '<span class="wbAqUnit">' + _t($) + "</span>" : "") + "</div></div>" + Cs(ja(J, $)),
      callouts: [Vr(y, R, G), ...m.slice(1, 3).map((it) => [Mn(c, it), Ko(c, it)])]
    } : {
      icon: de.airFilter,
      name: xt.airQuality,
      sub: Z,
      cls: "wbBase",
      zone: ja(J, $),
      callouts: [Vr(y, R, G), ...m.slice(1, 3).map((it) => [Mn(c, it), Ko(c, it)])]
    });
  }
  const uo = [
    ["wbSeed", '<svg viewBox="0 0 22 30" aria-hidden="true"><path d="M11 28V11" fill="none" stroke="currentColor" stroke-width="1"></path><path d="M11 11L3 6M11 11L5 2.5M11 11L8.5 1M11 11L13.5 1M11 11L17 2.5M11 11L19 6" fill="none" stroke="currentColor" stroke-width=".8" stroke-linecap="round"></path><circle cx="11" cy="28.5" r="1.4" fill="currentColor"></circle></svg>'],
    ["wbGrain", '<svg viewBox="0 0 12 12" aria-hidden="true"><circle cx="6" cy="6" r="3.3" fill="currentColor"></circle><path d="M6 1.2v1.4M6 9.4v1.4M1.2 6h1.4M9.4 6h1.4M2.6 2.6l1 1M8.4 8.4l1 1M2.6 9.4l1-1M8.4 3.6l1-1" stroke="currentColor" stroke-width=".9" stroke-linecap="round"></path></svg>'],
    ["wbStem", '<svg viewBox="0 0 10 30" aria-hidden="true"><path d="M5 29Q3.6 18 5 8" fill="none" stroke="currentColor" stroke-width="1"></path><ellipse cx="5" cy="6" rx="2.3" ry="4.6" fill="currentColor"></ellipse></svg>']
  ], Ys = (c) => {
    const m = [1, 3, 5, 7, 10, 13][Math.max(0, Math.min(5, Number.isFinite(c) ? Math.round(c) : 0))];
    return '<div class="wbPollenAir" aria-hidden="true">' + Array.from({ length: m }, (w, y) => {
      const [R, G] = uo[y % 3], Z = 10 + y * 7 % 9, J = 2.6 + y * 5 % 4 * 0.4;
      return '<span class="wbFloat ' + R + '" style="top:' + (4 + y * 37 % 52) + "%;--x:" + (y * 29 % 90 + 4) + "%;--s:" + (0.8 + y * 13 % 5 / 10).toFixed(1) + ";animation-duration:" + Z + "s;animation-delay:-" + (y * 2.3 % Z).toFixed(1) + 's"><span class="wbPush"><span class="wbBob" style="animation-duration:' + J.toFixed(1) + "s;animation-delay:-" + (y * 0.7 % J).toFixed(1) + 's">' + G + "</span></span></span>";
    }).join("") + "</div>";
  };
  function Za(c) {
    const m = Do(c).sort((R, G) => Ya(G) - Ya(R));
    if (!m.length) return ua({ icon: de.flower, name: xt.pollen, sub: xt.noPollen, visual: ja("–", ""), cls: "wbBase" });
    const w = m[0], y = (R) => be(R.state) ? Ko(c, R) : pi(R.state);
    return ua({
      icon: de.flower,
      name: xt.pollen,
      sub: Mn(c, w) + " · " + y(w),
      cls: "wbBase wbPollen",
      zone: Ys(Ya(w)) + ja(y(w), ""),
      callouts: m.slice(0, 3).map((R) => [Mn(c, R), y(R)])
    });
  }
  function Rn(c) {
    var J;
    const m = Date.now(), w = gt("hourly").filter(($) => {
      const et = new Date($.datetime).getTime();
      return et > m - ce && et < m + 12 * ce;
    }), y = w.find(($) => ($.precipitation_probability ?? 0) >= 50 || ($.precipitation ?? 0) >= 0.2), R = y ? ra(xt.rainFrom, { time: na(new Date(Math.max(m, new Date(y.datetime).getTime())), c) }) : w.length ? xt.noRain12 : void 0, G = (A == null ? void 0 : A()) || "rainviewer";
    let Z;
    if (G.startsWith("camera:")) {
      const $ = c.states[G.slice(7)], et = $ && $.state !== "unavailable" && ((J = $.attributes) == null ? void 0 : J.entity_picture);
      Z = et ? '<div class="wbRadar wbRadarCam" aria-hidden="true"><img class="wbRadarImg" src="' + _t(et) + '" data-src="' + _t(et) + '" alt=""></div>' : '<div class="wbRadar" aria-hidden="true"><span class="wbRadarNote">' + _t(xt.cameraOff) + "</span></div>";
    } else {
      const $ = qi(c);
      Z = $ ? '<div class="wbRadar wbRadarMap" aria-hidden="true" data-lat="' + $.lat + '" data-lon="' + $.lon + '"><i class="wbRadarHome"></i></div>' : '<div class="wbRadar" aria-hidden="true"><i class="wbRadarRing"></i><i class="wbRadarHome"></i><span class="wbRadarNote">' + _t(xt.noLocation) + "</span></div>";
    }
    return ua({ icon: de.radar, name: xt.rainRadar, sub: R, cls: "wbBase wbRadarTile", visual: Z });
  }
  const Ki = {
    current: ji,
    hourly: Ee,
    sun: co,
    moon: Fr,
    wind: Zt,
    uv_index: ve,
    compared_to_average: Yt,
    humidity: qe,
    pressure: Ua,
    precipitation: zs,
    visibility: Zi,
    air_quality: Gs,
    aq_tile: sn,
    pollen_tile: Za,
    radar_tile: Rn
  }, Ie = [["day", "Last 24 hours", 1], ["week", "Last 7 days", 7], ["month", "Last 30 days", 30]], Po = (c, m) => {
    var w;
    return m.toLocaleDateString((w = c.locale) == null ? void 0 : w.language, { day: "numeric", month: "short" });
  }, Xi = (c) => {
    const m = new Date(c);
    return m.setMinutes(m.getMinutes() - m.getTimezoneOffset()), m.toISOString().slice(0, 10);
  }, hi = () => {
    const c = dt.range, m = Date.now();
    if (c.preset !== "custom") {
      const R = Ie.find(([G]) => G === c.preset)[2];
      return [m - R * Sa, m];
    }
    const w = Cn(/* @__PURE__ */ new Date(c.from + "T00:00")).getTime(), y = Math.min(m, Cn(/* @__PURE__ */ new Date(c.to + "T00:00")).getTime() + Sa);
    return [Math.min(w, y - ce), y];
  }, Zs = (c) => {
    const m = dt.range;
    if (m.preset !== "custom") return Ie.find(([R]) => R === m.preset)[1];
    const [w, y] = hi();
    return m.from === m.to ? Po(c, new Date(w)) : Po(c, new Date(w)) + " – " + Po(c, new Date(y - 1));
  }, Ji = () => dt.range.preset === "custom" ? dt.range.from + "_" + dt.range.to : dt.range.preset, Qi = (c, m) => m - c <= 2 * Sa, ho = (c, m, w, y) => Qi(w, y) ? na(m, c) : Po(c, m), fi = (c, m = 60) => {
    const w = Math.max(1, Math.ceil(c.length / m));
    return c.filter((y, R) => R % w === 0 || R === c.length - 1);
  }, tr = (c, m, w, y, R = !1) => c.callWS({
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
    const Z = G.stateObj.entity_id, J = await tr(m, Z, y, R);
    return fi(((J == null ? void 0 : J[Z]) ?? []).map(($) => {
      var vt;
      const et = ((vt = $.a) == null ? void 0 : vt[c]) ?? (be($.s) ? Number($.s) : void 0), it = ($.lu ?? $.lc) * 1e3;
      return typeof et == "number" && it >= y && it <= R ? { t: new Date(it), value: et } : null;
    }).filter(Boolean)).map(($) => ({ label: ho(m, $.t, y, R), value: $.value }));
  }, jr = (c, m) => async (w, y, R, G) => {
    const Z = c(w);
    if (!Z) return [];
    const J = Z.entity_id, $ = await tr(w, J, R, G, !0);
    return fi((($ == null ? void 0 : $[J]) ?? []).map((et) => {
      const it = m(et.s), vt = et.lu * 1e3;
      return it == null || !Number.isFinite(it) || vt < R || vt > G ? null : { t: new Date(vt), value: it };
    }).filter(Boolean)).map((et) => ({ label: ho(w, et.t, R, G), value: et.value }));
  }, zr = (c, m) => async (w, y, R, G) => {
    const Z = qi(w);
    if (!Z) return [];
    const J = [];
    if (Qi(R, G)) for (let $ = R; $ <= G; $ += ce / 2) J.push({ label: na(new Date($), w), value: c(new Date($), Z) });
    else for (let $ = G; $ >= R; $ -= Sa) {
      const et = new Date($), it = m(et, Z, w);
      it != null && J.unshift({ label: Po(w, et), value: it });
    }
    return fi(J);
  }, Ro = (c) => Do(c).sort((m, w) => Ya(w) - Ya(m))[0], Ho = (c, m, w) => {
    const y = Fe(c, m, w);
    return y ? _n(c, y.stateObj, w) : "";
  }, mi = {
    current: { name: () => xt.modes.temperature, icon: () => de.sunny, load: ln("temperature"), fmt: (c, m, w) => Me(c, w), now: (c, m) => {
      var w;
      return Me(c, (w = Fe(c, m, "temperature")) == null ? void 0 : w.value);
    } },
    sun: {
      name: () => xt.sun,
      icon: () => de.sunny,
      load: zr((c, m) => Math.round(Ws(c, m.lat, m.lon) / fa), (c, m, w) => {
        const y = Oi(w, c);
        return y.rise && y.set ? Math.round((y.set - y.rise) / ce * 10) / 10 : null;
      }),
      fmt: (c, m, w, y) => y ? ee(w, c.locale) + "°" : ee(w, c.locale) + " h",
      sub: (c) => c ? "How high the sun was" : "Hours of daylight a day"
    },
    moon: {
      name: () => xt.moon,
      icon: () => de.night,
      load: zr((c) => Math.round(yc(c).fraction * 100), (c) => Math.round(yc(c).fraction * 100)),
      fmt: (c, m, w) => ee(w, c.locale) + "%",
      sub: () => "How much of it was lit"
    },
    uv_index: { name: () => xt.metrics.uv_index, icon: () => de.sunnyAlert, load: ln("uv_index"), fmt: (c, m, w) => ee(Math.round(w * 10) / 10, c.locale), now: (c, m) => {
      const w = Fe(c, m, "uv_index");
      return w ? ee(Number(w.value), c.locale) : "";
    } },
    humidity: { name: () => xt.metrics.humidity, icon: () => de.waterPercent, load: ln("humidity"), fmt: (c, m, w) => ee(Math.round(w), c.locale) + "%", now: (c, m) => {
      const w = Fe(c, m, "humidity");
      return w ? ee(Math.round(Number(w.value)), c.locale) + "%" : "";
    } },
    pressure: { name: () => xt.metrics.pressure, icon: () => de.gauge, load: ln("pressure"), fmt: (c, m, w) => ee(Math.round(w), c.locale) + " " + Ho(c, m, "pressure"), now: (c, m) => {
      const w = Fe(c, m, "pressure");
      return w ? ee(Math.round(Number(w.value)), c.locale) + " " + Ho(c, m, "pressure") : "";
    } },
    wind: { name: () => xt.wind, icon: () => de.windy, load: ln("wind_speed"), fmt: (c, m, w) => ee(Math.round(w), c.locale) + " " + Ho(c, m, "wind_speed"), now: (c, m) => {
      const w = Fe(c, m, "wind_speed");
      return w ? ee(Math.round(Number(w.value)), c.locale) + " " + Ho(c, m, "wind_speed") : "";
    } },
    visibility: { name: () => xt.metrics.visibility, icon: () => de.eyeOutline, load: ln("visibility"), fmt: (c, m, w) => ee(Math.round(w * 10) / 10, c.locale) + " " + Ho(c, m, "visibility"), now: (c, m) => {
      const w = Fe(c, m, "visibility");
      return w ? ee(Number(w.value), c.locale) + " " + Ho(c, m, "visibility") : "";
    } },
    aq_tile: {
      name: (c) => To(c)[0] ? Mn(c, To(c)[0]) : xt.airQuality,
      icon: () => de.airFilter,
      load: jr((c) => To(c)[0], (c) => be(c) ? Number(c) : null),
      fmt: (c, m, w) => {
        var G, Z;
        const y = To(c)[0], R = (G = y == null ? void 0 : y.attributes) == null ? void 0 : G.device_class;
        return ee(Math.round(w * 10) / 10, c.locale) + (R === "aqi" ? " AQI" : (Z = y == null ? void 0 : y.attributes) != null && Z.unit_of_measurement ? " " + y.attributes.unit_of_measurement : "");
      },
      now: (c) => {
        const m = To(c)[0];
        return m ? Ko(c, m) : "";
      }
    },
    pollen_tile: {
      name: (c) => Ro(c) ? Mn(c, Ro(c)) : xt.pollen,
      icon: () => de.flower,
      load: jr(Ro, (c) => {
        const m = Ya({ state: c });
        return m < 0 ? null : m;
      }),
      fmt: (c, m, w) => pi(di[Math.round(w)] || ""),
      now: (c) => {
        const m = Ro(c);
        return m ? pi(m.state) : "";
      }
    }
  }, Oo = {};
  let ye = null;
  async function Oa(c) {
    const m = n == null ? void 0 : n();
    if (!m || !mi[c]) return;
    const w = c + "|" + Ji(), [y, R] = hi();
    if (Oo[w] && Date.now() - Oo[w].at < 5 * Ze) return;
    Oo[w] = { at: Date.now(), points: null };
    try {
      Oo[w].points = await mi[c].load(m, Pa(m), y, R);
    } catch {
      Oo[w].points = [];
    }
    We(!0), ye === c && dt.graph === c && (ye = null, Gp(I.querySelector(".wbGraphCard")));
    const G = dt.graph === c && I.querySelector(".wbGraph .wbChart");
    G && hh(G, G.querySelector(".wbLine"), G.querySelectorAll(".wbArea"));
  }
  function Ht(c, m) {
    const w = dt.range, y = Xi(Date.now()), [R, G] = hi(), Z = w.pickFrom || Xi(R), J = w.pickTo || Xi(G - 1);
    return '<div class="wbRangePick" role="dialog" aria-label="Choose date range"><div class="wbRangePresets">' + Ie.map(([$, et]) => '<button class="wbRangePreset" aria-pressed="' + (w.preset === $) + '" data-wb="graph-preset" data-range="' + $ + '" data-wb-focus="graph-preset-' + $ + '">' + _t(et) + "</button>").join("") + '</div><div class="wbRangeDates"><label><span>From</span><input type="date" data-range-from value="' + Z + '" max="' + y + '"></label><label><span>To</span><input type="date" data-range-to value="' + J + '" max="' + y + '"></label></div><button class="wbRangeApply" data-wb="graph-apply" data-wb-focus="graph-apply">Show these dates</button></div>';
  }
  function gi(c, m, w) {
    var vt;
    const y = mi[w], [R, G] = hi(), Z = Qi(R, G), J = (vt = Oo[w + "|" + Ji()]) == null ? void 0 : vt.points, $ = Math.max(120, Math.min(520, innerWidth - (innerWidth <= 620 ? 0 : 32)) - 2 * 18 - 32), it = J ? J.length > 1 ? du(J, (It) => y.fmt(c, m, It, Z), 220, $) : '<span class="wbGraphNote"><span>No history for these dates</span></span>' : '<span class="wbGraphNote"><span>Loading…</span></span>';
    return '<div class="wbPopupBox"><div class="wbCard wbSquare wbGraphCard" role="dialog" aria-modal="true" aria-label="' + _t(y.name(c)) + '"><div class="wbHead"><div class="wbChip wbPlain">' + bh(y.icon(c)) + '</div><div class="wbText"><span class="wbName">' + _t(y.name(c)) + '</span><span class="wbSub">' + _t(y.sub ? y.sub(Z) : y.now ? y.now(c, m) : "") + '</span></div><button class="wbBack" title="Close" data-wb="graph-close" data-wb-focus="graph-close">' + Qo(de.close) + '</button></div><button class="wbRangeBtn" aria-haspopup="dialog" aria-expanded="' + !!dt.picking + '" title="Choose date range" data-wb="graph-pick" data-wb-focus="graph-pick">' + Qo(de.calendar) + "<span>" + _t(Zs(c)) + "</span>" + Qo(de.chevronDown) + '</button><div class="wbGraph">' + it + "</div></div>" + (dt.picking ? Ht() : "") + "</div>";
  }
  function We(c) {
    var It, Rt, Ct, zt, Pt;
    const m = n == null ? void 0 : n();
    if (!m || tt) return;
    const w = Pa(m);
    St(m, w), M.lastFetch || nn();
    const y = qt(m), R = lu(m), G = xc(m), Z = [
      ...w.map((ft) => m.states[ft]),
      m.states["sun.sun"],
      R && m.states[R],
      G && m.states[G],
      ...y.air.map((ft) => m.states[ft]),
      ...y.pollen.map((ft) => m.states[ft]),
      ...U.some((ft) => k.includes(ft)) ? [...To(m), ...Do(m)] : [],
      m.locale,
      m.config,
      m.entities,
      Math.floor(Date.now() / Ze)
    ];
    if (!c && at && Z.length === at.length && Z.every((ft, Wt) => ft === at[Wt])) return;
    at = Z;
    const J = _.getRootNode(), $ = J.activeElement || document.activeElement;
    for (const ft of U) {
      const Wt = N[ft];
      let Vt = "";
      try {
        Vt = Ki[ft](m, w) || "";
      } catch {
        Vt = "";
      }
      if (Vt === Wt.html) continue;
      const we = $ && Wt.el.contains($) ? (It = $.dataset) == null ? void 0 : It.wbFocus : void 0, Et = Wt.el.querySelector(".wbStripScroll"), le = Et ? Et.scrollLeft : null;
      Wt.html = Vt, Wt.el.hidden = !Vt, Wt.el.innerHTML = Vt;
      const me = Wt.el.querySelector(".wbStripScroll");
      me && le != null ? me.scrollTo({ left: le }) : me != null && me.dataset.start && me.scrollTo({ left: Number(me.dataset.start) * me.clientWidth / Number(me.dataset.span) }), we && !j && ((Rt = Wt.el.querySelector('[data-wb-focus="' + we + '"]')) == null || Rt.focus());
    }
    let et = "";
    if (dt.graph)
      try {
        et = gi(m, w, dt.graph) || "";
      } catch {
        et = "";
      }
    if (et !== nt) {
      const ft = $ && I.contains($) ? (Ct = $.dataset) == null ? void 0 : Ct.wbFocus : void 0;
      nt = et, I.innerHTML = et, I.hidden = !et, et && !I.isConnected && (_.closest("#app") || _).appendChild(I), ft && !j && ((zt = I.querySelector('[data-wb-focus="' + ft + '"]')) == null || zt.focus({ preventScroll: !0 }));
    }
    Yi(), _.querySelectorAll(".wbRadarMap").forEach((ft) => {
      ft._tiles || ia(ft);
    }), j && ((Pt = _.querySelector('[data-wb-focus="' + j + '"]') || I.querySelector('[data-wb-focus="' + j + '"]')) == null || Pt.focus({ preventScroll: !0 }), j = null);
    let it = !1, vt = !1;
    for (const ft of U) {
      const Wt = N[ft], Vt = !Wt.el.hidden, we = K[ft] === "wide" || z.includes(ft), Et = U.indexOf(ft) >= U.indexOf("moon"), le = Vt && (Et && we && !it || !we && !vt);
      le && we && (it = !0), le && !we && (vt = !0), Wt.el.toggleAttribute("data-break", le);
    }
    On(performance.now());
  }
  function cn() {
    W || tt || (W = !0, queueMicrotask(() => {
      W = !1, We(!0);
    }));
  }
  function dn() {
    const c = getComputedStyle(_), m = (Z) => c.getPropertyValue(Z).trim(), w = {};
    [["skyClearDay", "--wx-clear"], ["skyClearNight", "--wx-night"], ["skyCloudyDay", "--wx-cloudy"], ["cloudDay", "--wx-cloud-bright"], ["cloudNight", "--wx-cloudy"], ["rain", "--primary"]].forEach(([Z, J]) => {
      m(J) && (w[Z] = m(J));
    });
    const y = m("--color-text-primary") || "#f1f1f1", R = m("--color-bg-card") || "#222222", G = !!_.closest(".light");
    return { colors: { ...$a, ...w }, ink: G ? y : R, paper: G ? R : y };
  }
  const er = (c, m) => {
    var w;
    c.width !== m.w && (c.width = m.w), c.height !== m.h && (c.height = m.h), (w = c.getContext("2d")) == null || w.putImageData(new ImageData(m.data, m.w, m.h), 0, 0);
  }, Hn = () => h && !B1();
  function Gr(c, m) {
    _.querySelectorAll("canvas[data-wb-strip]").forEach((w) => bi(w, rt[w.dataset.wbStrip], c, m));
  }
  function bi(c, m, w, y) {
    if (!m || !c.getClientRects().length) return;
    const R = c.clientWidth, G = c.clientHeight;
    if (!R || !G) return;
    const Z = { width: R, height: G, columns: m.columns || $p, colors: y.colors, clock: w, ambient: Hn(), seed: m.seed, soft: 1.5 };
    if (l === "smooth") {
      const J = Math.min(2, window.devicePixelRatio || 1), $ = Math.round(R * J), et = Math.round(G * J);
      c.width !== $ && (c.width = $), c.height !== et && (c.height = et);
      const it = c.getContext("2d");
      if (!it) return;
      it.setTransform(J, 0, 0, J, 0, 0), D0(it, m.segs, Z);
    } else er(c, T0(m.segs, { ...Z, px: 2, oneBit: l === "onebit", ink: y.ink, paper: y.paper }));
  }
  function On(c) {
    if (tt) return;
    const m = dn();
    if (l !== "smooth") {
      const w = Hn();
      _.querySelectorAll("canvas[data-wb-wx]").forEach((y) => {
        y.getClientRects().length && er(y, h0(s0(y.dataset.wbWx, m.colors), { size: Number(y.dataset.size) || 40, px: 2, oneBit: l === "onebit", colors: m.colors, ink: m.ink, paper: m.paper, clock: c, idle: w }));
      });
    }
    _.querySelectorAll("canvas[data-wb-sea]").forEach((w) => {
      const y = w.clientWidth, R = w.clientHeight, G = Number(w.dataset.wbSea), Z = y + "x" + R + ":" + G + ":" + m.colors.skyClearDay;
      !y || !R || !(G > 0) || w.dataset.painted === Z || (w.dataset.painted = Z, er(w, z0(y, R, G, m.colors)));
    }), Gr(c, m);
  }
  function fo(c) {
    if (ut = 0, !(tt || !Hn())) {
      if (!document.hidden)
        if (l === "smooth") Gr(c, dn());
        else {
          const m = Math.floor(c / 100);
          m !== Q && (Q = m, On(c));
        }
      ut = requestAnimationFrame(fo);
    }
  }
  function wi() {
    _.classList.toggle("wbMotion", Hn()), !ut && !tt && Hn() && (ut = requestAnimationFrame(fo));
  }
  function Nn(c) {
    var w, y, R, G, Z, J, $;
    if (c.target === I) {
      dt.graph = void 0, dt.picking = !1, We(!0);
      return;
    }
    const m = (y = (w = c.target).closest) == null ? void 0 : y.call(w, "[data-wb]");
    if (!m || !(_.contains(m) || I.contains(m))) {
      const et = (G = (R = c.target).closest) == null ? void 0 : G.call(R, ".wbItem"), it = et == null ? void 0 : et.dataset.card;
      if (!et || !_.contains(et) || !mi[it] || dt.graph === it || _.closest(".tfEditing") || it === "current" && g) return;
      dt.graph = it, dt.picking = !1, j = "graph-close", We(!0), (Z = Oo[it + "|" + Ji()]) != null && Z.points ? Gp(I.querySelector(".wbGraphCard")) : ye = it, Oa(it);
      return;
    }
    switch (m.dataset.wb) {
      case "day": {
        dt.openDay = Number(m.dataset.index), dt.opener = m.dataset.wbFocus, j = "back-day";
        const et = Vi()[dt.openDay], it = !M.todayHistory || M.todayHistory.day !== (/* @__PURE__ */ new Date()).toDateString() || Date.now() - M.todayHistory.fetched > s1;
        et && Hi(new Date(et.datetime), /* @__PURE__ */ new Date()) && it && Ba();
        break;
      }
      case "close-day":
        dt.openDay = void 0, j = dt.opener, dt.opener = void 0;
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
          localStorage.setItem(ht, dt.hourlyView);
        } catch {
        }
        break;
      case "hours-day": {
        const et = _.querySelector(".wbStripScroll");
        et && et.scrollTo({ left: Number(m.dataset.hours) * et.clientWidth / Number(et.dataset.span), behavior: "smooth" });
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
        dt.picking = !dt.picking, j = dt.picking ? "graph-preset-" + (dt.range.preset === "custom" ? "day" : dt.range.preset) : "graph-pick";
        break;
      case "graph-preset":
        dt.range = { preset: m.dataset.range }, dt.picking = !1, j = "graph-pick", We(!0), Oa(dt.graph);
        return;
      case "graph-apply": {
        let et = dt.range.pickFrom || ((J = _.querySelector("[data-range-from]")) == null ? void 0 : J.value), it = dt.range.pickTo || (($ = _.querySelector("[data-range-to]")) == null ? void 0 : $.value);
        if (!et || !it) return;
        et > it && ([et, it] = [it, et]), dt.range = { preset: "custom", from: et, to: it }, dt.picking = !1, j = "graph-pick", We(!0), Oa(dt.graph);
        return;
      }
      default:
        return;
    }
    We(!0);
  }
  function ba(c) {
    var m, w, y, R, G, Z;
    c.key === "Escape" && dt.openDay !== void 0 && ((w = (m = c.target).closest) != null && w.call(m, '[data-wb-open="day"]')) ? (dt.openDay = void 0, j = dt.opener, dt.opener = void 0, We(!0)) : c.key === "Escape" && dt.picking && ((R = (y = c.target).closest) != null && R.call(y, ".wbGraphCard")) ? (dt.picking = !1, j = "graph-pick", We(!0)) : c.key === "Escape" && dt.graph && ((Z = (G = c.target).closest) != null && Z.call(G, ".wbGraphCard")) && (dt.graph = void 0, We(!0));
  }
  let Xe = null;
  function ar(c) {
    var w, y;
    const m = (y = (w = c.target).closest) == null ? void 0 : y.call(w, ".wbStripScroll");
    !m || c.button !== 0 || (Xe = { startX: c.pageX, left: m.scrollLeft, moved: !1 }, m.classList.add("wbHeld"), window.addEventListener("mousemove", or), window.addEventListener("mouseup", nr, { once: !0 }));
  }
  function or(c) {
    const m = _.querySelector(".wbStripScroll");
    if (!Xe || !m) return;
    const w = c.pageX - Xe.startX;
    !Xe.moved && Math.abs(w) > 1 && (Xe.moved = !0, m.classList.add("wbDragging")), m.scrollLeft = Xe.left - w;
  }
  function nr() {
    Xe = null, window.removeEventListener("mousemove", or);
    const c = _.querySelector(".wbStripScroll");
    if (!c) return;
    c.classList.remove("wbDragging", "wbHeld");
    const m = [...c.querySelectorAll(".wbSnap")];
    if (m.length) {
      const w = m.reduce((y, R) => Math.abs(R.offsetLeft - c.scrollLeft) < Math.abs(y.offsetLeft - c.scrollLeft) ? R : y);
      c.scrollTo({ left: w.offsetLeft, behavior: "smooth" });
    }
  }
  const vi = (c) => {
    var w, y;
    const m = c.target;
    (w = m.matches) != null && w.call(m, "[data-range-from]") ? dt.range.pickFrom = m.value : (y = m.matches) != null && y.call(m, "[data-range-to]") && (dt.range.pickTo = m.value);
  };
  _.addEventListener("change", vi), _.addEventListener("click", Nn), _.addEventListener("keydown", ba), I.addEventListener("change", vi), I.addEventListener("click", Nn), I.addEventListener("keydown", ba), _.addEventListener("mousedown", ar);
  const $r = 64, Ks = 30;
  let Ca = null, Ka = 0;
  const pn = () => {
    Ka = 0, _.querySelectorAll(".wbPollen .wbPush").forEach((c) => {
      let m = 0, w = 0;
      if (Ca) {
        const y = c.parentElement.getBoundingClientRect(), R = y.left + y.width / 2 - Ca.x, G = y.top + y.height / 2 - Ca.y, Z = Math.hypot(R, G) || 1;
        if (Z < $r) {
          const J = (1 - Z / $r) * Ks;
          m = R / Z * J, w = G / Z * J;
        }
      }
      c.style.transform = m || w ? "translate(" + m.toFixed(1) + "px," + w.toFixed(1) + "px)" : "";
    }), Ca && (Ka = requestAnimationFrame(pn));
  }, Xa = (c) => {
    var w, y;
    if (!((y = (w = c.target).closest) == null ? void 0 : y.call(w, ".wbPollen")) || Je != null && Je.matches) {
      Ca && (Ca = null, Ka || (Ka = requestAnimationFrame(pn)));
      return;
    }
    Ca = { x: c.clientX, y: c.clientY }, Ka || (Ka = requestAnimationFrame(pn));
  }, Ur = () => {
    Ca = null, Ka || (Ka = requestAnimationFrame(pn));
  };
  _.addEventListener("pointermove", Xa), _.addEventListener("pointerleave", Ur);
  const Ja = typeof ResizeObserver == "function" ? new ResizeObserver(() => On(performance.now())) : null;
  Ja == null || Ja.observe(_);
  const un = typeof ResizeObserver == "function" ? new ResizeObserver((c) => c.forEach((m) => {
    const w = m.target;
    w._tiles && (w.clientWidth !== w._w || w.clientHeight !== w._h) && ia(w);
  })) : null;
  function ia(c) {
    var Z;
    const m = c.clientWidth, w = c.clientHeight;
    if (!m || !w || tt) return;
    const y = k1(Number(c.dataset.lat), Number(c.dataset.lon), m, w), R = !!((Z = _.closest("#app")) != null && Z.classList.contains("light")), G = (J) => ' style="left:' + J.left + "px;top:" + J.top + 'px"';
    c._tiles = y, c._w = m, c._h = w, c._frames = null, c._built = Date.now(), c.innerHTML = '<div class="wbRadarLayer wbRadarBase">' + y.map((J) => '<img src="https://' + "abcd"[(J.x + J.y) % 4] + ".basemaps.cartocdn.com/" + (R ? "light_all" : "dark_all") + "/" + qc + "/" + J.x + "/" + J.y + '.png"' + G(J) + ' alt="">').join("") + '</div><div class="wbRadarFrames"></div><i class="wbRadarHome"></i><span class="wbRadarTime"></span><span class="wbRadarCredit">© OpenStreetMap · CARTO · RainViewer</span>', un == null || un.observe(c), x1().then((J) => {
      !c.isConnected || tt || c._tiles !== y || (c.querySelector(".wbRadarFrames").innerHTML = J.frames.map(($, et) => '<div class="wbRadarLayer wbRadarRain" data-i="' + et + '" hidden>' + y.map((it) => '<img src="' + J.host + $.path + "/" + Xo + "/" + qc + "/" + it.x + "/" + it.y + '/2/1_1.png"' + G(it) + ' alt="">').join("") + "</div>").join(""), c._frames = J.frames, c._hold = 0, In(c, J.frames.findLastIndex(($) => $.past)));
    }).catch(() => {
      c.isConnected && (c.querySelector(".wbRadarTime").textContent = xt.radarOff);
    });
  }
  function In(c, m) {
    const w = c._frames;
    if (!(w != null && w.length)) return;
    c._i = m, c.querySelectorAll(".wbRadarRain").forEach((R) => {
      R.hidden = Number(R.dataset.i) !== m;
    });
    const y = w[m];
    c.querySelector(".wbRadarTime").textContent = na(new Date(y.time * 1e3), n == null ? void 0 : n()) + (y.past ? "" : " · " + xt.forecastTag);
  }
  function ir() {
    _.querySelectorAll(".wbRadarMap").forEach((c) => {
      if (!c._frames) return;
      if (Date.now() - c._built > mh) {
        ia(c);
        return;
      }
      if (Je != null && Je.matches) return;
      if (c._hold > 0) {
        c._hold -= Kp;
        return;
      }
      const m = c._frames.length - 1, w = c._frames.findLastIndex((R) => R.past), y = c._i >= m ? 0 : c._i + 1;
      In(c, y), (y === w || y === m) && (c._hold = y1);
    });
  }
  const yi = () => _.querySelectorAll(".wbRadarImg").forEach((c) => {
    const m = c.dataset.src;
    c.src = m + (m.includes("?") ? "&" : "?") + "hc=" + Date.now();
  }), hn = typeof MutationObserver == "function" ? new MutationObserver(() => _.querySelectorAll(".wbRadarMap").forEach((c) => {
    c._tiles && ia(c);
  })) : null, rr = _.closest("#app");
  rr && (hn == null || hn.observe(rr, { attributes: !0, attributeFilter: ["class"] }));
  const Je = (Zr = window.matchMedia) == null ? void 0 : Zr.call(window, "(prefers-reduced-motion: reduce)"), Yr = () => {
    wi(), On(performance.now());
  };
  (Fn = Je == null ? void 0 : Je.addEventListener) == null || Fn.call(Je, "change", Yr);
  const sr = [
    setInterval(() => {
      Ft = /* @__PURE__ */ new Date(), We(!0);
    }, g1),
    setInterval(() => {
      Y = /* @__PURE__ */ new Date(), We(!0);
    }, b1),
    setInterval(nn, h1),
    setInterval(ir, Kp),
    setInterval(yi, Ze)
  ];
  return We(!0), wi(), {
    update() {
      We(!1);
    },
    // a choice in Settings changed (Next hours' window)
    refresh() {
      We(!0);
    },
    setStyle(c) {
      !c || c === l || (l = c, _.dataset.style = l, I.dataset.style = l, We(!0), wi());
    },
    destroy() {
      var c;
      cancelAnimationFrame(Ka), _.removeEventListener("pointermove", Xa), _.removeEventListener("pointerleave", Ur), tt = !0, sr.forEach(clearInterval), ut && cancelAnimationFrame(ut), ut = 0, Ja == null || Ja.disconnect(), un == null || un.disconnect(), hn == null || hn.disconnect(), (c = Je == null ? void 0 : Je.removeEventListener) == null || c.call(Je, "change", Yr), nr(), _.removeEventListener("click", Nn), _.removeEventListener("change", vi), _.removeEventListener("keydown", ba), _.removeEventListener("mousedown", ar), I.removeEventListener("click", Nn), I.removeEventListener("change", vi), I.removeEventListener("keydown", ba), ["daily", "hourly"].forEach(O), _.remove(), I.remove();
    }
  };
}
const Pr = "#E1E1E1", hu = "#F7F4F0", kc = "#03a9f4", ie = 14, re = 172;
let lg = 0;
const _e = (o) => Math.round(o * 100) / 100, So = (o, n, r) => Math.max(n, Math.min(r, o)), an = (o, n, r, l, h, b) => '<rect x="' + _e(o) + '" y="' + _e(n) + '" width="' + _e(r) + '" height="' + _e(l) + '" fill="' + h + '"' + (b != null ? ' opacity="' + b + '"' : "") + "/>", Mc = (o) => o.map((n, r) => (r ? "L" : "M") + _e(n[0]) + " " + _e(n[1])).join("");
function Sc(o) {
  const n = (o == null ? void 0 : o.attributes) || {};
  return n.device_class === "curtain" ? "curtain" : n.device_class === "blind" || n.current_tilt_position != null ? "venetian" : "blind";
}
const Sn = [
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
  let r = Sn[0], l = Sn[Sn.length - 1];
  for (let v = 0; v < Sn.length - 1; v++) if (n >= Sn[v][0] && n <= Sn[v + 1][0]) {
    r = Sn[v], l = Sn[v + 1];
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
const [Dh, Eh, Bh] = dg(Pr), fu = Th(Dh, Eh, Math.max(6, Bh - 14)), pg = Th(Dh, Eh, Math.min(96, Bh + 16));
function ug(o, n, r, l, h) {
  const b = re / 2, g = re * 0.12, v = b - (b - g) * o, A = (U) => U ** 1.3, T = So(r, -1.5, 1.5), _ = (U) => -(Math.abs(T) * 4.6 * U ** 1.5) * Math.sign(T), L = o * 1.4, I = (U, K) => {
    const z = Math.min(4.8, Math.abs(r) * 2.6) * (K ? 1 : -1) * Math.sign(r || 1), N = K ? U + v : U, tt = K ? U : U + v, at = (ht) => N + _(ht) + z * Math.sin(ht * Math.PI * 1.2 + l) * A(ht) * 1.4 + L * Math.sin(ht * Math.PI * 2 + l * 0.6) * A(ht) * (K ? 1 : -1), ut = [[tt, ie]];
    for (let ht = 0; ht <= 12; ht++) ut.push([at(ht / 12), ie + re * ht / 12]);
    ut.push([tt, ie + re]);
    let Q = '<path d="' + Mc(ut) + 'Z" fill="' + Pr + '"/>';
    if (h) return Q;
    const W = 1.35 + ((K ? r > 0 : r < 0) ? 0.35 : 0), j = (ht) => {
      const Dt = ht / 7, dt = K ? 1 - Dt : Dt, M = (1 - dt) ** 1.3, Ft = U + v * Dt;
      return Array.from({ length: 13 }, (Y, rt) => {
        const ct = rt / 12;
        return [Ft + _(ct) * M + z * W * Math.sin(ct * Math.PI * 1.2 + l - dt * 3.2) * A(ct) * 1.4 * M + L * 1.6 * Math.sin(ct * Math.PI * 2 + l * 0.6 - dt * 2.5) * A(ct) * o * (0.4 + 0.6 * M), ie + re * ct];
      });
    }, nt = [1, 2, 3, 4, 5, 6].map(j);
    for (let ht = 0; ht < 6; ht += 2) Q += '<path d="' + Mc(nt[ht]) + Mc(nt[ht + 1].slice().reverse()).replace("M", "L") + 'Z" fill="#fff"/>';
    return Q;
  }, k = b - (b - g) * n;
  return { body: I(ie, !0) + I(ie + re - v, !1), rails: [{ x: ie + k - 4, y: ie, w: 4, h: re }, { x: ie + re - k, y: ie, w: 4, h: re }], head: 6.4 };
}
function hg(o, n, r) {
  const l = re * (1 - o);
  let h = "";
  if (l > 1 && (h += an(ie, ie, re, l, Pr), !r))
    for (let b = 1; b < 7; b += 2) h += an(ie + re * b / 7, ie, re / 7, l, "#fff");
  return { body: h, rails: [{ x: ie, y: ie + re * (1 - n) - 7, w: re, h: 11 }], head: 10.4 };
}
function fg(o, n, r, l) {
  const h = 9 - 7 * (r / 100), b = ie + re * (1 - o), g = Math.ceil(re / 10) + 1, v = ie + h / 2, A = (ie + re - h / 2 - v) / (g - 1), T = 0.8, _ = 0.6, L = Array.from({ length: g }, (U, K) => Math.max(v + K * _, Math.min(v + K * A, b - h / 2 - (g - 1 - K) * _))), I = L.slice(0, -1).map((U, K) => So((L[K + 1] - U - _) / (A - _), 0, 1));
  I.push(I[g - 2]);
  let k = "";
  return L.forEach((U, K) => {
    const z = T + (h - T) * I[K], N = Math.max(0.5, z / 2), tt = Math.max(0.4, z * 0.114);
    k += an(ie, U - N, re, Math.max(1, z), Pr), !l && z > 2.2 && (k += an(ie, U + N - tt, re, tt, fu) + an(ie, U - N, re, tt * 0.55, pg, 0.75));
  }), l || [0.22, 0.78].forEach((U) => {
    k += an(ie + re * U - 0.7, ie, 1.4, Math.max(0, L[g - 1] + 1 - ie), fu, 0.85);
  }), { body: k, rails: [{ x: ie, y: ie + re * (1 - n) - 8, w: re, h: 8 }], head: 8.8 };
}
const mu = (o, n, r, l, h, b, g) => o === "curtain" ? ug(n, r, h, b, g) : o === "venetian" ? fg(n, r, l, g) : hg(n, r, g);
function mg(o, n) {
  let r = "", l = "";
  return n.forEach((h) => {
    const b = h.w > h.h, g = So(b ? ie + re / 2 : h.x + h.w / 2, 17, 183), v = So(b ? h.y + h.h / 2 : ie + re / 2, 17, 183);
    r += b ? an(ie, So(h.y + h.h / 2, ie, ie + re) - 1, re, 2, kc) : an(So(h.x + h.w / 2, ie, ie + re) - 1, ie, 2, re, kc);
    const A = b ? "M" + _e(g - 4) + " " + _e(v - 3) + "l4 -3l4 3M" + _e(g - 4) + " " + _e(v + 3) + "l4 3l4 -3" : "M" + _e(g - 3) + " " + _e(v - 4) + "l-3 4l3 4M" + _e(g + 3) + " " + _e(v - 4) + "l3 4l-3 4";
    l += '<circle cx="' + _e(g) + '" cy="' + _e(v) + '" r="11" fill="' + kc + '" filter="url(#' + o + 's)"/><path d="' + A + '" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>';
  }), { lines: r, knobs: l };
}
function gg(o, n) {
  const r = /* @__PURE__ */ new Date(), l = cg(r.getHours() + r.getMinutes() / 60), h = 42 + 18 * Math.sin(l.t * 0.5), b = l.t >= 5 && l.t <= 20 ? 40 - 48 * Math.sin(Math.PI * (l.t - 5) / 15) : 80, g = mu(n.kind, n.pos / 100, n.bar / 100, n.tilt, n.vel, n.ph, !1), v = n.ghostAlpha > 4e-3 && n.ghost != null ? mu(n.kind, n.ghost / 100, n.ghost / 100, n.tilt, 0, 0, !0).body : "", A = n.grip > 4e-3 ? mg(o, g.rails) : null, T = (_) => an(ie, ie, re, re, _);
  return '<svg viewBox="0 0 200 200" aria-hidden="true" focusable="false"><defs><clipPath id="' + o + 'c"><rect x="14" y="14" width="172" height="172" rx="8"/></clipPath><linearGradient id="' + o + 'l" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + l.top + '"/><stop offset="1" stop-color="' + l.bot + '"/></linearGradient><radialGradient id="' + o + 'w" cx="' + _e(h) + '%" cy="' + _e(b) + '%" r="58%"><stop offset="0" stop-color="' + l.warm + '" stop-opacity="' + _e(l.op * 0.8) + '"/><stop offset="1" stop-color="' + l.warm + '" stop-opacity="0"/></radialGradient><radialGradient id="' + o + 'k" cx="' + _e(100 - h * 0.8) + '%" cy="' + _e(100 - b * 0.6) + '%" r="62%"><stop offset="0" stop-color="' + l.cool + '" stop-opacity="' + _e(l.op * 0.64) + '"/><stop offset="1" stop-color="' + l.cool + '" stop-opacity="0"/></radialGradient><filter id="' + o + 's" x="-5%" y="-50%" width="110%" height="300%"><feDropShadow dx="0" dy="1.2" stdDeviation="1.2" flood-color="#000" flood-opacity=".18"/></filter></defs><rect x="6" y="6" width="188" height="188" rx="16" fill="' + hu + '" stroke="#E3E3E3" stroke-width=".4"/><g clip-path="url(#' + o + 'c)">' + T("url(#" + o + "l)") + T("url(#" + o + "w)") + T("url(#" + o + "k)") + (v ? '<g opacity="' + _e(n.ghostAlpha) + '">' + v + "</g>" : "") + g.body + '<rect x="14" y="14" width="172" height="' + g.head + '" fill="' + Pr + '" filter="url(#' + o + 's)"/></g>' + (A ? '<g clip-path="url(#' + o + 'c)" opacity="' + _e(n.grip) + '">' + A.lines + "</g>" : "") + '<rect x="13.5" y="13.5" width="173" height="173" rx="8.5" fill="none" stroke="' + hu + '" stroke-width="3"/>' + (A ? '<g opacity="' + _e(n.grip) + '">' + A.knobs + "</g>" : "") + "</svg>";
}
function bg({ onMove: o, onSet: n }) {
  var Q;
  const r = "cv" + ++lg, l = document.createElement("div");
  l.className = "tfCoverArt";
  const h = (Q = window.matchMedia) == null ? void 0 : Q.call(window, "(pointer: coarse)").matches;
  let b = null;
  const g = { pos: 0, tilt: 0, vel: 0, ph: 0, grip: 0, ghost: 0, gpos: null, last: 0 };
  let v = 0, A = !1, T = !1, _ = null, L = 0, I = 0;
  const k = () => (b == null ? void 0 : b.kind) === "curtain" ? "x" : "y", U = () => _ || A || T || b.moving || b.target != null ? 1 : h ? performance.now() < I ? 1 : 0.4 : 0, K = () => {
    l.innerHTML = gg(r, { kind: b.kind, pos: g.pos, bar: b.target ?? g.pos, tilt: g.tilt, vel: g.vel, ph: g.ph, ghost: g.gpos, ghostAlpha: g.ghost, grip: g.grip });
  };
  function z(W) {
    v = 0;
    const j = g.last ? Math.min(0.064, (W - g.last) / 1e3) : 1 / 60, nt = j * 60;
    g.last = W;
    const ht = b.pos - g.pos, Dt = g.pos;
    g.pos += Math.sign(ht) * Math.min(Math.abs(ht), Math.max(10.5, Math.abs(ht) * 1.4) * j), Math.abs(b.pos - g.pos) < 0.03 && (g.pos = b.pos), g.vel = g.vel * 0.86 + (g.pos - Dt) / nt * 0.14, Math.abs(g.vel) < 0.015 && g.pos === b.pos && (g.vel = 0), (g.pos !== Dt || g.vel) && (g.ph += (0.06 + Math.abs(g.vel) * 0.03) * nt);
    const dt = b.tilt - g.tilt;
    g.tilt += Math.sign(dt) * Math.min(Math.abs(dt), Math.max(60, Math.abs(dt) * 4) * j);
    const M = U();
    g.grip += (M - g.grip) * Math.min(1, j * (M > g.grip ? 11 : 3.5)), Math.abs(M - g.grip) < 0.01 && (g.grip = M);
    const Ft = b.target != null && Math.abs(b.target - g.pos) > 0.5 ? 0.22 : 0;
    b.target != null && (g.gpos = b.target), g.ghost += (Ft - g.ghost) * Math.min(1, j * (Ft > g.ghost ? 16 : 3)), Math.abs(Ft - g.ghost) < 4e-3 && (g.ghost = Ft), K(), g.pos !== b.pos || g.vel || g.tilt !== b.tilt || g.grip !== M || g.ghost !== Ft ? v = requestAnimationFrame(z) : g.last = 0;
  }
  const N = () => {
    b && !v && (v = requestAnimationFrame(z));
  }, tt = setInterval(() => {
    b && !v && K();
  }, 60 * 1e3), at = (W) => {
    const j = l.getBoundingClientRect();
    return k() === "x" ? (W.clientX - j.left) / j.width : (W.clientY - j.top) / j.height;
  };
  l.addEventListener("pointerdown", (W) => {
    var ht;
    if (!(b != null && b.canSet) || W.button > 0) return;
    W.preventDefault(), (ht = l.setPointerCapture) == null || ht.call(l, W.pointerId);
    const j = b.target ?? b.pos, nt = l.getBoundingClientRect();
    _ = { p0: at(W), from: j, x0: W.clientX, value: null, side: null }, b.kind === "curtain" && j > 0 && (_.side = (W.clientX - nt.left) / nt.width < 0.5 ? "L" : "R"), N();
  }), l.addEventListener("pointermove", (W) => {
    if (!_) return;
    let j;
    if (b.kind === "curtain") {
      if (!_.side) {
        const ht = W.clientX - _.x0;
        if (Math.abs(ht) < 4) return;
        _.side = ht < 0 ? "L" : "R";
      }
      const nt = (re / 2 - re * 0.12) / 200;
      j = _.from + (_.side === "L" ? -1 : 1) * ((at(W) - _.p0) / nt) * 100;
    } else j = _.from - (at(W) - _.p0) / (re / 200) * 100;
    _.value = So(j, 0, 100), o(_.value);
  });
  const ut = () => {
    if (!_) return;
    const W = _.value;
    _ = null, W != null && n(Math.round(W)), N();
  };
  return l.addEventListener("pointerup", ut), l.addEventListener("pointercancel", ut), l.addEventListener("lostpointercapture", ut), l.addEventListener("pointerenter", () => {
    A = !0, N();
  }), l.addEventListener("pointerleave", () => {
    A = !1, N();
  }), l.addEventListener("focus", () => {
    T = l.matches(":focus-visible"), N();
  }), l.addEventListener("blur", () => {
    T = !1, N();
  }), l.addEventListener("keydown", (W) => {
    if (!(b != null && b.canSet)) return;
    const j = Math.round(b.target ?? b.pos), nt = W.shiftKey ? 10 : 1, ht = { ArrowUp: j + nt, ArrowRight: j + nt, ArrowDown: j - nt, ArrowLeft: j - nt, PageUp: j + 25, PageDown: j - 25, Home: 0, End: 100 }[W.key];
    if (ht == null) return;
    W.preventDefault();
    const Dt = So(ht, 0, 100);
    o(Dt), clearTimeout(L), L = setTimeout(() => n(Dt), 500);
  }), {
    el: l,
    update(W) {
      const j = !b;
      b = W, j && (g.pos = b.pos, g.tilt = b.tilt, I = performance.now() + 1500, h && setTimeout(N, 1600)), l.classList.toggle("x", k() === "x"), l.classList.toggle("y", k() === "y"), b.canSet ? (l.tabIndex = 0, l.setAttribute("role", "slider"), l.setAttribute("aria-valuemin", "0"), l.setAttribute("aria-valuemax", "100"), l.setAttribute("aria-valuenow", String(Math.round(b.target ?? b.pos))), l.setAttribute("aria-orientation", k() === "x" ? "horizontal" : "vertical")) : l.setAttribute("role", "img"), l.setAttribute("aria-label", b.name + (b.canSet ? " position" : "")), l.setAttribute("aria-valuetext", b.text), N();
    },
    destroy() {
      cancelAnimationFrame(v), v = 0, clearInterval(tt), clearTimeout(L), l.remove();
    }
  };
}
const ca = (o) => Math.round(o * 100) / 100, Ue = (o) => o * Math.PI / 180, An = (o, n, r) => o + (n - o) * r, _c = {
  iso: { yaw: 45, pitch: 35.26, label: "Isometric" },
  three: { yaw: 22, pitch: 50, label: "Three-quarter" },
  tilted: { yaw: 7, pitch: 66, label: "Tilted" },
  front: { yaw: 0, pitch: 60, label: "Front" },
  // straight on, angled up 30° from Flat so the front edges show it is 3D
  flat: { yaw: 0, pitch: 90, label: "Flat" }
  // dead straight on; only the shadows show depth
};
function gu(o, n, r, l = 45, h = 35.26) {
  const b = o * Math.sqrt(1.5), g = Math.cos(Ue(l)), v = Math.sin(Ue(l)), A = Math.cos(Ue(h)), T = Math.sin(Ue(h)), _ = 0.68, L = 0.12;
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
    p: ([I, k, U]) => {
      const K = I * g - k * v, z = I * v + k * g;
      return [n + K * b, r + (z * T - U * A) * b];
    },
    // screen point → world x, y on the plane at height z
    ground(I, k, U) {
      const K = (I - n) / b, z = ((k - r) / b + U * A) / T;
      return [K * g + z * v, -K * v + z * g];
    }
  };
}
const on = (o, n = !0) => "M" + o.map(([r, l]) => `${ca(r)} ${ca(l)}`).join("L") + (n ? "Z" : "");
function io(o, n, r, l = 7) {
  const h = [], b = [[o / 2 - r, n / 2 - r, 0], [-(o / 2 - r), n / 2 - r, 90], [-(o / 2 - r), -(n / 2 - r), 180], [o / 2 - r, -(n / 2 - r), 270]];
  for (const [g, v, A] of b)
    for (let T = 0; T <= l; T++) {
      const _ = Ue(A + 90 * T / l);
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
const _o = (o, n) => ({ ...o, verts: o.verts.map(n) }), Er = (o, n, r) => ([l, h, b]) => [l + o, h + n, b + r], Os = (o, n = 0, r = 0) => {
  const l = Math.cos(Ue(o)), h = Math.sin(Ue(o));
  return ([b, g, v]) => [n + (b - n) * l - (g - r) * h, r + (b - n) * h + (g - r) * l, v];
}, Wc = (o, n = 0, r = 0) => {
  const l = Math.cos(Ue(o)), h = Math.sin(Ue(o));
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
const ro = (o, n, r) => on(n.faces[r].idx.map((l) => o.p(n.verts[l])));
function Ae(o, n, r = "", l = "") {
  const h = n.verts.map(o.p), b = Ph(n, o.V);
  let g = "";
  n.faces.forEach((T, _) => {
    b[_] && (g += on(T.idx.map((L) => h[L])));
  });
  const v = /* @__PURE__ */ new Map();
  n.faces.forEach((T, _) => {
    for (let L = 0; L < T.idx.length; L++) {
      const I = T.idx[L], k = T.idx[(L + 1) % T.idx.length], U = I < k ? `${I}-${k}` : `${k}-${I}`;
      v.has(U) || v.set(U, { a: I, b: k, fs: [] }), v.get(U).fs.push(_);
    }
  });
  let A = "";
  for (const { a: T, b: _, fs: L } of v.values()) {
    const [I, k] = L, U = b[I], K = k === void 0 ? !1 : b[k], z = k !== void 0 && n.faces[I].smooth && n.faces[k].smooth;
    (U !== K || U && K && !z) && (A += `M${ca(h[T][0])} ${ca(h[T][1])}L${ca(h[_][0])} ${ca(h[_][1])}`);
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
function Ke(o, n, r, l, h = "") {
  const b = n.verts.filter((A) => A[2] >= r - 0.01).map(([A, T, _]) => o.p([A + (_ - r) * o.L[0], T + (_ - r) * o.L[1], r]));
  if (b.length < 3) return "";
  const g = on(yg(b));
  if (!h) return `<path class="shade" fill="url(#${l})" d="${g}"/>`;
  const v = `clip${++xg}`;
  return `<clipPath id="${v}"><path d="${h}"/></clipPath><path class="shade" fill="url(#${l})" clip-path="url(#${v})" d="${g}"/>`;
}
const Ln = (o, n, r = "edge", l = !0) => `<path class="${r}" d="${on(n.map(o.p), l)}"/>`, ma = (o, n, r, l = "edge") => {
  const [h, b] = o.p(n), [g, v] = o.p(r);
  return `<path class="${l}" d="M${ca(h)} ${ca(b)}L${ca(g)} ${ca(v)}"/>`;
};
function ri(o, n, r, l, { part: h = "", cls: b = "", w: g = 0 } = {}) {
  const [v, A] = o.p(n), T = o.k, _ = `matrix(${ca(T * o.cy)} ${ca(T * o.sy * o.sp)} ${ca(-T * o.sy)} ${ca(T * o.cy * o.sp)} ${ca(v)} ${ca(A)})`, L = g ? `<rect x="${-g / 2}" y="${-l * 0.9}" width="${g}" height="${l * 1.8}" fill="transparent"/>` : "";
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
class Tn {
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
    return g < 1e-3 ? T : gu(n, An(v, h / 2, g), An(A, b / 2 + this.lift * T.cp * T.k / 2, g), this.yaw.x, this.pitch.x);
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
    return [An(n, _, l), An(r, L, l)];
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
class Cg extends Tn {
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
    const r = this.v, l = 11 + this.h.x, [h, b] = this.size(68, 68), g = Math.min(h, b) / 68, v = Ce(io(h, b, 18 * g), 0, 8), A = Ce(Ve(25 * g), 8, 11), T = Ce(Ve(18.5 * g), 11, l), _ = Ve(12.5 * g).map(([I, k]) => [I, k, l]), L = Math.max(0, Math.min(1, this.glow.x));
    return Ke(r, v, 0, n) + Ae(r, v) + Ae(r, A, "cap") + Ke(r, T, 11, n, ro(r, A, 1)) + Ae(r, T, "cap") + Ln(r, _) + (L > 0.01 ? `<g style="opacity:${L.toFixed(3)}">${Ln(r, _, "accent")}</g>` : "");
  }
}
class Cc extends Tn {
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
    const r = this.v, l = this.t.x, h = !!this.opts.bare, [b, g] = h ? this.size(48, 72) : this.size(72, 96), v = h ? b / 48 : b / 72, A = h ? g / 72 : g / 96, T = Math.min(v, A), _ = h ? 0 : 6, L = _ + 3, I = An(3, 12, l), k = An(12, 3, l), U = (I + k) / 2 - 1.4, K = 31 * A, z = Ce(io(b, g, 16 * T), 0, 6), N = Ce(io(48 * v, 72 * A, 9 * T), _, L), tt = [[-K, L], [K, L], [K, L + k], [0, L + U], [-K, L + I]], at = Ce(tt, -20 * v, 20 * v, !1, (j, nt, ht) => [ht, j, nt]), ut = (j) => L + (j < 0 ? An(I, U, (j + K) / K) : An(U, k, j / K)) + 0.05, Q = Ve(4.2 * T, 36).map(([j, nt]) => [j, nt - K / 2, ut(nt - K / 2)]), W = [[0, K * 0.32], [0, K * 0.68]].map(([j, nt]) => [j, nt, ut(nt)]);
    return (h ? Ke(r, N, 0, n) : Ke(r, z, 0, n) + Ae(r, z)) + Ae(r, N, "paddle") + Ke(r, at, L, n, ro(r, N, 1)) + Ae(r, at, "paddle") + // words in place of O and I when it's given them (the light dial's Colour / White rocker, Matt 25 Nov): the
    // pressed half's word is the choice. labels[0] is On, at the front; labels[1] Off, at the back
    (this.opts.labels ? ri(r, [0, K / 2, ut(K / 2)], this.opts.labels[0], (this.opts.textSize || 6) * T, { part: "paddle", cls: this.on ? "sel" : "", w: 40 }) + ri(r, [0, -K / 2, ut(-K / 2)], this.opts.labels[1], (this.opts.textSize || 6) * T, { part: "paddle", cls: this.on ? "" : "sel", w: 40 }) : Ln(r, Q, this.on ? "edge mark" : "accent mark") + ma(r, W[0], W[1], this.on ? "accent mark" : "edge mark"));
  }
}
class Ag extends Tn {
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
    const L = Math.min(32 * b, h - 12), I = L / 32, k = Ce(io(h, l, 16 * v), 0, 6), U = _o(Ce(io(L, 16 * v, 5 * v), 6, T), Er(0, _, 0));
    let K = "";
    for (let tt = 0; tt <= 10; tt++) {
      const at = A - tt * (2 * A) / 10, ut = (tt % 5 === 0 ? 7 : 4) * b, Q = 9 * v;
      K += ma(r, [Q, at, 6], [Q + ut, at, 6]) + ma(r, [-Q, at, 6], [-Q - ut, at, 6]);
    }
    const z = io(6 * v, 2 * A + 6 * v, 3 * v).map(([tt, at]) => [tt, at, 6]), N = [[-3 * v, A + 3 * v, 6], [3 * v, A + 3 * v, 6], [3 * v, _, 6], [-3 * v, _, 6]];
    return Ke(r, k, 0, n) + Ae(r, k, "plate") + `<g class="deco">${K}${Ln(r, z)}<path class="level" d="${on(N.map(r.p))}"/></g>` + Ke(r, U, 6, n, ro(r, k, 1)) + Ae(r, U, "knob") + `<g class="deco">${ma(r, [-12 * I, _, T], [12 * I, _, T])}${ma(r, [-8 * I, _ - 3.5 * v, T], [8 * I, _ - 3.5 * v, T])}${ma(r, [-8 * I, _ + 3.5 * v, T], [8 * I, _ + 3.5 * v, T])}</g>`;
  }
}
class vu extends Tn {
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
    const r = this.v, l = 7 + this.kh.x, h = this.ang(this.val.x), [b, g] = this.size(92, 92), v = Math.min(b, g) / 92, A = v, T = v, _ = (Q, W, j) => [Q * Math.cos(W) * A, Q * Math.sin(W) * T, j], L = Ce(Ve(46 * v, 72), 0, 7), I = Ce(Ve(22 * v, 64), 7, l), k = Math.min(this.now ?? this.value, this.value), U = Math.max(this.now ?? this.value, this.value);
    let K = "";
    const z = Math.round((this.max - this.min) / this.tickStep), N = Math.max(1, Math.round(this.major / 2));
    for (let Q = 0; Q <= z; Q++) {
      const W = this.min + Q * this.tickStep, j = Ue(this.ang(W)), nt = Q % this.major === 0, ht = nt ? 36.5 : Q % N === 0 ? 34.5 : 33.2, Dt = !this.tint && this.now != null && W >= k && W <= U && this.value > this.now, dt = this.tint ? 'edge tint" style="stroke:' + this.tint(W) : Dt ? "accent" : "edge";
      K += ma(r, _(30, j, 7), _(this.tint ? 37 : ht, j, 7), dt);
      const M = nt ? this.labelOf(W) : null;
      M != null && M !== "" && (K += ri(r, _(41.5, j, 7), M, 4 * v));
    }
    let tt = "";
    for (let Q = 0; Q < 40; Q++) {
      const W = Ue(h + Q * 9), j = Math.cos(W), nt = Math.sin(W), ht = 22 * v;
      j * r.V[0] + nt * r.V[1] > 0.12 * Math.hypot(r.V[0], r.V[1]) && (tt += ma(r, [ht * j, ht * nt, 9], [ht * j, ht * nt, l - 2.2]));
    }
    this.title && (K += ri(r, _(37, Ue(90 - this.yaw.x), 7), this.title, 4.6 * v, { cls: "sel" }));
    const at = Ue(h), ut = Ve(18.5 * v, 64).map(([Q, W]) => [Q, W, l]);
    return Ke(r, L, 0, n) + Ae(r, L, "knob") + `<g class="deco">${K}</g>` + Ke(r, I, 7, n, ro(r, L, 1)) + Ae(r, I, "knob") + `<g class="deco">${tt}${Ln(r, ut)}` + (this.tint ? `<path class="swatch" style="fill:${this.tint(this.value)}" d="${on(Ve(8 * v, 40).map(([Q, W]) => r.p([Q, W, l])))}"/>` : "") + `${ma(r, [(this.tint ? 10 : 5) * v * Math.cos(at), (this.tint ? 10 : 5) * v * Math.sin(at), l], [15.5 * v * Math.cos(at), 15.5 * v * Math.sin(at), l], "edge pointer")}</g>`;
  }
}
class Lg extends Tn {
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
    const r = this.v, l = this.A.x - this.yaw.x, h = 12 + this.ph.x, [b, g] = this.size(92, 92), v = b / 92, A = g / 92, T = Math.min(v, A), _ = Ce(io(b, g, 20 * T), 0, 7), L = Ce(Ve(15 * T, 48), 7, 12), I = _o(Ce([[-12, -5], [16, -5], [24, 0], [16, 5], [-12, 5]].map(([U, K]) => [U * T, K * T]), 12, h, !1), Os(l));
    let k = "";
    return this.positions.forEach((U, K) => {
      const z = Ue(U.a - this.yaw.x), N = K === this.index, tt = Math.cos(z), at = Math.sin(z), ut = Ve(1.7 * T, 20).map(([Q, W]) => [Q + 26.5 * tt * v, W + 26.5 * at * A, 7]);
      k += N ? `<path class="dotfill" d="${on(ut.map(r.p))}"/>` : Ln(r, ut), k += ri(r, [37.5 * tt * v, 37.5 * at * A, 7], U.label, 5.6 * T, { part: `pos-${K}`, cls: N ? "sel" : "", w: 26 });
    }), Ke(r, _, 0, n) + Ae(r, _) + k + Ke(r, I, 7, n, ro(r, _, 1)) + Ae(r, L, "knob") + Ae(r, I, "knob") + `<g class="deco">${ma(r, Os(l)([6 * T, 0, h]), Os(l)([19 * T, 0, h]))}</g>`;
  }
}
class Tg extends Tn {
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
    const r = this.v, l = 6, h = l - 23, b = 6, [g, v] = this.size(86, 104), A = Math.min(g / 86, v / 104), T = ([W, j, nt]) => [W * A, j * A, 6 + (nt - 6) * A], _ = Ce(io(g, v, 18 * A), 0, 6), L = _o(Ce(Ve(8, 40), 6, 10), (W) => T(Er(0, l, 0)(W))), I = (W) => T(Er(0, l, 10)(Wc(this.phi.x)(W))), k = _o(Ce(Ve(2.2, 20), 0, 13.5), I), U = _o(Ce(Ve(3.8, 24), 12.5, 17.5), I), K = (W) => T(Wc(-this.lid.x, h, b)(W)), z = _o(Ce(io(40, 46, 7), 6, 30), (W) => K(Er(0, l, 0)(W))), N = Ph(z, r.V);
    let tt = "";
    if (N[1]) {
      let W = "";
      for (let nt = -84; nt <= 84; nt += 12) {
        const ht = [[nt - 40, l - 40], [nt - 34, l - 40], [nt + 46, l + 40], [nt + 40, l + 40]].map(([Dt, dt]) => r.p(K([Dt, dt, 30])));
        W += `<path class="level" d="${on(ht)}"/>`;
      }
      const j = `${this.id}s`;
      tt += `<clipPath id="${j}"><path d="${ro(r, z, 1)}"/></clipPath><g clip-path="url(#${j})">${W}</g>`;
    }
    N[0] && (tt += Ln(r, io(32, 38, 4).map(([W, j]) => K([W, j + l, 6]))));
    const at = `<g data-part="toggle">${Ae(r, L)}${Ae(r, k)}${Ae(r, U)}</g>`, ut = `<g data-part="cover">${Ae(r, z)}<g class="deco">${tt}</g></g>`, Q = this.lid.x > 45;
    return Ke(r, _, 0, n) + Ae(r, _) + Ke(r, z, 6, n, ro(r, _, 1)) + Ke(r, U, 6, n, ro(r, _, 1)) + (Q ? ut + at : at + ut);
  }
}
class yu extends Tn {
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
    const r = this.v, [l, h] = this.size(64, 84), b = Math.min(l / 64, h / 84), g = ([z, N, tt]) => [z * b, N * b, 6 + (tt - 6) * b], v = this.press.x * 1.2, A = Ce(io(l, h, 16 * b), 0, 6), T = _o(Ce(Ve(10, 6).map(([z, N]) => [z, N]), 6, 9 - v, !1), (z) => g(Os(30)(z))), _ = _o(Ce(Ve(6.5, 36), 9 - v, 12 - v), g), L = (z) => g(Er(0, 0, 12 - v)(Wc(this.phi.x)(z))), I = _o(Ce(Ve(2.3, 20), 0, 15), L), k = _o(Ce(Ve(4, 24), 14, 19), L), U = h / 2 - 13 * b, K = (z, N, tt) => ri(r, [0, N, 6], z, (this.opts.textSize || 6) * b, { part: "lever", cls: tt ? "sel" : "", w: 30 });
    return Ke(r, A, 0, n) + Ae(r, A) + K(this.labels[0], -U, this.on) + K(this.labels[1], U, !this.on) + Ke(r, k, 6, n, ro(r, A, 1)) + Ke(r, I, 6, n, ro(r, A, 1)) + `<g data-part="lever">${Ae(r, T)}${Ae(r, _)}${Ae(r, I)}${Ae(r, k)}</g>`;
  }
}
class Dg extends Tn {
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
    const r = this.v, l = 7 + this.kh.x, [h, b] = this.size(100, 100), g = Math.min(h, b) / 100, v = (nt, ht, Dt) => [nt * g * Math.cos(ht), nt * g * Math.sin(ht), Dt], A = Ce(Ve(50 * g, 80), 0, 7), T = Ce(Ve(19 * g, 64), 7, l), _ = this.rings.bright, L = this.rings.second, I = this.active === "bright";
    let k = "";
    const U = this.vals.bright.x, K = Math.round((_.max - _.min) / _.tick);
    for (let nt = 0; nt <= K; nt++) {
      const ht = _.min + nt * _.tick, Dt = Ue(this.angF(this.frac("bright", ht))), dt = nt % _.major === 0;
      k += ma(r, v(22, Dt, 7), v(dt ? 28.5 : 27, Dt, 7), ht <= U + 1e-6 && U > _.min ? "accent" : "edge");
    }
    let z = "";
    if (L) {
      const nt = Math.round((L.max - L.min) / L.tick);
      for (let Dt = 0; Dt <= nt; Dt++) {
        const dt = L.min + Dt * L.tick, M = Ue(this.angF(this.frac("second", dt)));
        Dt % L.major, z += ma(r, v(34, M, 7), v(47, M, 7), L.tint ? 'edge tint" style="stroke-width:' + (3.4 * Math.min(1.6, g)).toFixed(2) + ";stroke:" + L.tint(dt) : "edge");
      }
      const ht = Ue(this.angF(this.frac("second", this.vals.second.x)));
      z += ma(r, v(32, ht, 7), v(48.5, ht, 7), "edge pointer");
    }
    const N = (nt, ht) => ht ? nt : '<g class="dim">' + nt + "</g>", tt = ri(r, v(40, Ue(90 - this.yaw.x), 7), (I ? _ : L || _).title, 4.4 * g, { cls: "sel" });
    let at = "";
    const ut = this.angF(this.knobF.x);
    for (let nt = 0; nt < 40; nt++) {
      const ht = Ue(ut + nt * 9), Dt = Math.cos(ht), dt = Math.sin(ht), M = 19 * g;
      Dt * r.V[0] + dt * r.V[1] > 0.12 * Math.hypot(r.V[0], r.V[1]) && (at += ma(r, [M * Dt, M * dt, 9], [M * Dt, M * dt, l - 2.2]));
    }
    const Q = Ue(ut), W = Ve(15.5 * g, 64).map(([nt, ht]) => [nt, ht, l]), j = L != null && L.tint ? `<path class="swatch" style="fill:${L.tint(L.value)}" d="${on(Ve(6.5 * g, 40).map(([nt, ht]) => r.p([nt, ht, l])))}"/>` : "";
    return Ke(r, A, 0, n) + Ae(r, A, "knob") + `<g class="deco">${N(k, I)}${N(z, !I)}${tt}</g>` + Ke(r, T, 7, n, ro(r, A, 1)) + Ae(r, T, "knob") + `<g class="deco">${at}${Ln(r, W)}${j}${ma(r, [(j ? 8 : 4) * g * Math.cos(Q), (j ? 8 : 4) * g * Math.sin(Q), l], [13 * g * Math.cos(Q), 13 * g * Math.sin(Q), l], "edge pointer")}</g>`;
  }
}
const xu = "homecore-density", ku = "homecore-physical", Mu = "homecore-physical-view", Su = "homecore-physical-fit", _u = "homecore-physical-binary", Cu = "homecore-physical-preview-at", Ge = {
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
}, V = (o) => String(o ?? "").replace(/[&<>"']/g, (n) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[n]), Au = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5"/><path d="M12 19L5 12L12 5"/></svg>', Ac = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 18L9 12L15 6"/></svg>', Lc = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6L18 18"/><path d="M18 6L6 18"/></svg>', As = {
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
}, Ou = { curtain: ["mdi:curtains", "mdi:curtains-closed"], blind: ["mdi:roller-shade", "mdi:roller-shade-closed"], venetian: ["mdi:blinds-horizontal", "mdi:blinds-horizontal-closed"] }, Hg = { curtain: "curtains", blind: "blind", venetian: "blinds" }, Ar = {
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
}, Nu = ["covers", "people", "openings", "leaks", "vacuum"], Iu = "homecore_house", Fu = "homecore-house-used", Lr = ["switch", "fan", "input_boolean", "automation"], qu = "homecore-house-look", Og = [["look", "Look"], ["house", "House page"], ["weather", "Weather"]], Ng = [["popup", "Popup"], ["sheet", "Sheet"]], Ig = [["auto", "Automatic"], ["cut", "Cut short"], ["wrap", "Two lines"], ["scroll", "Scroll"]], Fg = [["day", "Daytime 06–22"], ["waking", "Waking 07–23"], ["all", "All day"]], qg = [["bitmap", "Pixel"], ["onebit", "1-bit"], ["smooth", "Smooth"], ["line", "Line"]], Tr = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7,19V17H9V19H7M11,19V17H13V19H11M15,19V17H17V19H15M7,15V13H9V15H7M11,15V13H13V15H11M15,15V13H17V15H15M7,11V9H9V11H7M11,11V9H13V11H11M15,11V9H17V11H15M7,7V5H9V7H7M11,7V5H13V7H11M15,7V5H17V7H15Z"/></svg>', Wg = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16,12A2,2 0 0,1 18,10A2,2 0 0,1 20,12A2,2 0 0,1 18,14A2,2 0 0,1 16,12M10,12A2,2 0 0,1 12,10A2,2 0 0,1 14,12A2,2 0 0,1 12,14A2,2 0 0,1 10,12M4,12A2,2 0 0,1 6,10A2,2 0 0,1 8,12A2,2 0 0,1 6,14A2,2 0 0,1 4,12Z"/></svg>', Vg = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12,9A3,3 0 0,0 9,12A3,3 0 0,0 12,15A3,3 0 0,0 15,12A3,3 0 0,0 12,9M12,17A5,5 0 0,1 7,12A5,5 0 0,1 12,7A5,5 0 0,1 17,12A5,5 0 0,1 12,17M12,4.5C7,4.5 2.73,7.61 1,12C2.73,16.39 7,19.5 12,19.5C17,19.5 21.27,16.39 23,12C21.27,7.61 17,4.5 12,4.5Z"/></svg>', Wu = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11.83,9L15,12.16C15,12.11 15,12.05 15,12A3,3 0 0,0 12,9C11.94,9 11.89,9 11.83,9M7.53,9.8L9.08,11.35C9.03,11.56 9,11.77 9,12A3,3 0 0,0 12,15C12.22,15 12.44,14.97 12.65,14.92L14.2,16.47C13.53,16.8 12.79,17 12,17A5,5 0 0,1 7,12C7,11.21 7.2,10.47 7.53,9.8M2,4.27L4.28,6.55L4.73,7C3.08,8.3 1.78,10 1,12C2.73,16.39 7,19.5 12,19.5C13.55,19.5 15.03,19.2 16.38,18.66L16.81,19.08L19.73,22L21,20.73L3.27,3M12,7A5,5 0 0,1 17,12C17,12.64 16.87,13.26 16.64,13.82L19.57,16.75C21.07,15.5 22.27,13.86 23,12C21.27,7.61 17,4.5 12,4.5C10.6,4.5 9.26,4.75 8,5.2L10.17,7.35C10.74,7.13 11.35,7 12,7Z"/></svg>', Dc = '<svg class="hcBang" viewBox="2 2 20 20" aria-hidden="true"><path d="M11,15H13V17H11V15M11,7H13V13H11V7M12,2C6.47,2 2,6.5 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20Z"/></svg>', Ec = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z"/></svg>', sa = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 13C6.14 13 4.59 14.28 4.14 16H2V18H4.14C4.59 19.72 6.14 21 8 21S11.41 19.72 11.86 18H22V16H11.86C11.41 14.28 9.86 13 8 13M8 19C6.9 19 6 18.1 6 17C6 15.9 6.9 15 8 15S10 15.9 10 17C10 18.1 9.1 19 8 19M19.86 6C19.41 4.28 17.86 3 16 3S12.59 4.28 12.14 6H2V8H12.14C12.59 9.72 14.14 11 16 11S19.41 9.72 19.86 8H22V6H19.86M16 9C14.9 9 14 8.1 14 7C14 5.9 14.9 5 16 5S18 5.9 18 7C18 8.1 17.1 9 16 9Z"/></svg>', Bc = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11,9H13V7H11M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M11,17H13V11H11V17Z"/></svg>', Ls = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z"/></svg>', Pc = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>', Rh = (o) => '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">' + o.map((n) => '<path d="' + n + '"/>').join("") + "</svg>", Ts = Rh(["M12 20H21", "M16.5 3.5C17.33 2.67 18.67 2.67 19.5 3.5C20.33 4.33 20.33 5.67 19.5 6.5L7 19L3 20L4 16L16.5 3.5Z"]), Vu = Rh(["M20 6L9 17L4 12"]), ko = (o, n = "") => '<span class="tfAreaGlyph" data-icon-for="' + V(o || "") + '"' + (n ? ' data-icon-name="' + V(n) + '"' : "") + "></span>", jg = (o) => '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8l2.8 6 6.6.6-5 4.4 1.5 6.5L12 17l-5.9 3.3 1.5-6.5-5-4.4 6.6-.6z" fill="' + (o ? "currentColor" : "none") + '" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>', ju = 1, zu = [["disarmed", "Off", "alarm_disarm", 0], ["armed_home", "Home", "alarm_arm_home", 1], ["armed_away", "Away", "alarm_arm_away", 2], ["armed_night", "Night", "alarm_arm_night", 4]], Gu = { disarmed: "Disarmed", armed_home: "Armed home", armed_away: "Armed away", armed_night: "Armed night", armed_vacation: "Armed vacation", arming: "Arming", pending: "Pending", triggered: "Triggered", disarming: "Disarming" }, Ds = ["door", "window", "garage_door", "opening"], $u = { moisture: ["detected water", "dry"], smoke: ["detected smoke", "clear"], gas: ["detected gas", "clear"], carbon_monoxide: ["detected carbon monoxide", "clear"], safety: ["became unsafe", "safe"] }, Ni = ["light", "climate", "cover", "humidifier", "media_player", "vacuum", "lock", "alarm_control_panel", "valve", "water_heater"], zg = ["light", "switch", "fan", "lock", "cover", "climate", "humidifier", "media_player", "alarm_control_panel", "vacuum", "valve", "binary_sensor"], Gg = 10, $g = 20, Ug = { electricity: "mdi:lightning-bolt", solar: "mdi:solar-power-variant", gas: "mdi:fire", water: "mdi:water" }, Yg = ["living room", "bedroom", "office"];
function Zg(o, { config: n, getHass: r }) {
  var kp, Mp, Sp;
  const l = (t) => o.getElementById(t), h = l("app"), b = n || {}, g = String(b.layout || "").toLowerCase().replace("_", "-") === "test-focus", v = String(b.page || "").toLowerCase() === "overview";
  let A = Ge.get(xu) === "1", T = Ge.get(ku) === "1", _ = Ge.get(Mu) || "front", L = Ge.get(Su) || "fill", I = Ge.get(_u) || "toggle", k = {};
  const U = (t) => {
    var e;
    return (e = r()) == null ? void 0 : e.callWS(t);
  }, K = (t, e, a) => U({ type: "call_service", domain: t, service: e, service_data: a }), z = o.querySelector("#appearancePane .toggleList");
  z && !l("densityToggle") && (z.insertAdjacentHTML(
    "afterbegin",
    '<div class="toggleRow"><div><strong>Show density</strong><div class="status">Each card’s height, and how many readings fit on the screen.</div></div><button class="switch" id="densityToggle" type="button" aria-label="Show density"></button></div>'
  ), l("densityToggle").addEventListener("click", () => {
    A = !A, Ge.set(xu, A ? "1" : "0"), dt();
  }));
  const N = [
    ["weather", "Weather", "The forecast under Home.", (t) => t.startsWith("weather.")],
    ["grid", "Energy", "Power from the grid, for Energy.", (t) => t.startsWith("sensor.") && Zt(t).device_class === "power" && /^(W|kW)$/.test(Zt(t).unit_of_measurement || "")],
    ["alarm", "Alarm", "The alarm in the Security popup.", (t) => t.startsWith("alarm_control_panel.")]
  ], tt = (t, e, a, i) => '<div class="themeChoice" id="' + t + '" role="group" aria-label="' + e + '">' + i.map(([s, d]) => '<button class="wxLayoutBtn" type="button" aria-pressed="false" ' + a + '="' + s + '">' + d + "</button>").join("") + "</div>", at = (t, e, a, i) => '<div class="toggleRow"' + (i ? ' id="' + i + '"' : "") + "><div><strong>" + t + "</strong>" + (e ? '<div class="status">' + e + "</div>" : "") + "</div>" + a + "</div>";
  function ut() {
    var st, Tt;
    if (!g || l("housePane")) return;
    const t = l("settingsView");
    t.querySelector(".settingsTitle").textContent = "HomeCore settings";
    const e = [["look", "Appearance"], ["lights", "Lights"], ["sources", "Sources"], ["sums", "Summaries"], ["phys", "Physical"]], a = (lt, pt) => '<div class="houseTab' + (lt === "look" ? " active" : "") + '" data-house-pane="' + lt + '"><section class="card">' + pt + "</section></div>";
    t.querySelector(".rubberTabs").insertAdjacentHTML("afterend", '<div class="settingsPane active" id="housePane"><div class="tabs rubberTabs houseTabs"><div class="rubberIndicator" aria-hidden="true"></div>' + e.map(([lt, pt]) => '<button class="tab segBtn' + (lt === "look" ? " active" : "") + '" type="button" data-house-tab="' + lt + '">' + pt + "</button>").join("") + "</div>" + // Appearance in groups (Matt, 8 Nov), each one's title inside its card as a card header (Matt, 9 Nov)
    a("look", Og.map(([lt, pt]) => '<div class="tfSetGroup"><div class="toggleList" data-look-group="' + lt + '"><div class="tfCardTitle">' + pt + "</div></div></div>").join("")) + // Lights as cards by default, with a Cards | Table choice (Matt, 9 Nov)
    a("lights", '<div class="tfLightView"><div class="themeChoice" role="group" aria-label="Show lights as"><button class="wxLayoutBtn" type="button" data-light-view="cards">Cards</button><button class="wxLayoutBtn" type="button" data-light-view="table">Table</button></div></div><p class="note tfTableNote">This is an example of a table. It is not how to control features in lights.</p><div class="metaTableWrap"><table class="metaTable tfLightTable"><thead><tr><th>Light</th><th>Room</th><th>Now</th><th class="metaSwitchCol">Favourite</th><th>Tile</th><th>Pad</th></tr></thead><tbody id="lightRows"></tbody></table></div><div class="tfLightCards" id="lightCards"></div>') + a("phys", '<div class="toggleList" data-phys-list></div>') + a("sources", '<div class="toggleList">' + N.map(([lt, pt, Bt]) => at(pt, Bt, '<select class="settingsSelect" data-source="' + lt + '" aria-label="' + pt + '"></select>')).join("") + "</div>") + a("sums", '<div class="toggleList">' + Object.entries(Ar).map(([lt, pt]) => at(pt.name, "", '<button class="switch" type="button" role="switch" data-sum-toggle="' + lt + '" aria-label="' + pt.name + ' summary"></button>')).join("") + "</div>") + "</div>");
    const i = (lt) => t.querySelector('[data-look-group="' + lt + '"]'), s = (lt) => lt == null ? void 0 : lt.closest(".toggleRow");
    [s(t.querySelector(".themeBtn"))].forEach((lt) => lt && i("look").appendChild(lt));
    const d = s(l("densityToggle"));
    d && (d.hidden = !0), [s(l("moreInfoChoice")), s(l("namesChoice"))].forEach((lt) => lt && i("house").appendChild(lt)), i("house").insertAdjacentHTML("beforeend", at("Lights", "How lights show on the house page.", tt("lightsChoice", "Lights", "data-lights", [["tile", "HomeCore tile"], ["dac", "Dual Axis Controller"]]), "lightsRow") + at("Pad", "What the Dual Axis Controller’s pad sets on its tile.", tt("dacPadChoice", "Pad", "data-dac-pad", [["temperature", "Temperature"], ["colour", "Colour"]]), "dacPadRow"));
    const p = t.querySelector("[data-phys-list]");
    p.insertAdjacentHTML("beforeend", at("Physical controls", "Buttons, rockers, faders, dials and switches you press, drawn in lines, in the more info space.", '<button class="switch" type="button" role="switch" id="physToggle" aria-label="Physical controls"></button>') + at("Angle", "Where the physical controls are seen from.", tt("physViewChoice", "Angle", "data-phys-view", [["iso", "Isometric"], ["three", "Three-quarter"], ["tilted", "Tilted"], ["front", "Front"], ["flat", "Flat"]]), "physViewRow") + at("Fit", "Keep each control’s drawn size, or stretch it to fill the space.", tt("physFitChoice", "Fit", "data-phys-fit", [["drawn", "As drawn"], ["fill", "Fill"]]), "physFitRow") + at("On and off", "How anything that is only on or off shows: switches, plugs, locks, simple lights and fans.", tt("physBinaryChoice", "On and off", "data-phys-binary", [["toggle", "Toggle"], ["rocker", "Rocker"]]), "physBinaryRow"));
    const f = () => {
      const lt = l("physToggle");
      lt.classList.toggle("on", T), lt.setAttribute("aria-checked", String(T)), l("physViewRow").hidden = l("physFitRow").hidden = l("physBinaryRow").hidden = !T, t.querySelectorAll("[data-phys-view]").forEach((pt) => pt.setAttribute("aria-pressed", String(pt.dataset.physView === _))), t.querySelectorAll("[data-phys-fit]").forEach((pt) => pt.setAttribute("aria-pressed", String(pt.dataset.physFit === L))), t.querySelectorAll("[data-phys-binary]").forEach((pt) => pt.setAttribute("aria-pressed", String(pt.dataset.physBinary === I)));
    };
    p.addEventListener("click", (lt) => {
      const pt = lt.target.closest("#physToggle,[data-phys-view],[data-phys-fit],[data-phys-binary]");
      pt && (pt.id === "physToggle" && (T = !T, Ge.set(ku, T ? "1" : "0"), vn.clear()), pt.dataset.physView && (_ = pt.dataset.physView, Ge.set(Mu, _), vn.forEach((Bt) => Bt.ctls.forEach((wt) => wt.setCamera(_)))), pt.dataset.physFit && (L = pt.dataset.physFit, Ge.set(Su, L), vn.forEach((Bt) => Bt.ctls.forEach((wt) => wt.setFill(L === "fill")))), pt.dataset.physBinary && (I = pt.dataset.physBinary, Ge.set(_u, I), vn.clear()), f(), (pt.id === "physToggle" || pt.dataset.physBinary) && qa(), S(pt.closest(".toggleRow")));
    }), f();
    let u = null;
    const x = () => {
      !u || u.hidden || (u.classList.remove("in"), setTimeout(() => {
        u.classList.contains("in") || (u.hidden = !0);
      }, 220));
    };
    function C(lt, pt) {
      const Bt = u.offsetWidth, wt = u.offsetHeight;
      u.style.left = Math.max(8, Math.min(window.innerWidth - Bt - 8, lt)) + "px", u.style.top = Math.max(8, Math.min(window.innerHeight - wt - 8, pt)) + "px", u.classList.add("placed");
    }
    function S(lt) {
      const pt = o.querySelector("#app");
      if (!pt) return;
      if (!u) {
        u = document.createElement("div"), u.className = "tfPhysPreview", u.hidden = !0, u.setAttribute("role", "dialog"), u.setAttribute("aria-label", "Physical controls preview"), u.innerHTML = '<div class="tfPhysPreviewHead" title="Drag to move"><span class="tfPhysGrip" aria-hidden="true"></span><span class="activityTitle">Preview</span><button class="tfBack" type="button" data-preview-close aria-label="Close preview">' + Lc + '</button></div><div class="tfPhysPreviewRow"></div><div class="tfPhysPreviewNote">Off: popups show their usual controls.</div>', pt.appendChild(u), u.querySelector("[data-preview-close]").addEventListener("click", x);
        const Ot = u.querySelector(".tfPhysPreviewHead");
        Ot.addEventListener("pointerdown", (jt) => {
          if (jt.button > 0 || jt.target.closest("button")) return;
          jt.preventDefault();
          const te = u.getBoundingClientRect(), ge = jt.clientX - te.left, xn = jt.clientY - te.top;
          try {
            Ot.setPointerCapture(jt.pointerId);
          } catch {
          }
          u.classList.add("dragging");
          const Go = (yo) => C(yo.clientX - ge, yo.clientY - xn), aa = () => {
            Ot.removeEventListener("pointermove", Go), Ot.removeEventListener("pointerup", aa), Ot.removeEventListener("pointercancel", aa), u.classList.remove("dragging");
            const yo = u.getBoundingClientRect();
            Ge.set(Cu, JSON.stringify([Math.round(yo.left), Math.round(yo.top)]));
          };
          Ot.addEventListener("pointermove", Go), Ot.addEventListener("pointerup", aa), Ot.addEventListener("pointercancel", aa);
        }), window.addEventListener("resize", () => {
          if (u.classList.contains("placed")) {
            const jt = u.getBoundingClientRect();
            C(jt.left, jt.top);
          }
        });
      }
      const Bt = (() => {
        try {
          return JSON.parse(Ge.get(Cu) || "null");
        } catch {
          return null;
        }
      })(), wt = u.querySelector(".tfPhysPreviewRow");
      if (u.dataset.binary !== I) {
        u.dataset.binary = I;
        const Ot = [[I === "rocker" ? "Rocker" : "Toggle", "Switch"], ["Fader", "Light"], ["Dial", "Thermostat"]];
        wt.innerHTML = Ot.map(([, ge]) => '<div class="tfPhysPreviewCell"><div class="tfMoreSpace tfPhys"></div><span>' + ge + "</span></div>").join("");
        const jt = wt.querySelectorAll(".tfPhys"), te = { camera: _, fill: L === "fill" };
        u.ctls = [
          I === "rocker" ? new Cc(jt[0], { ...te, on: !0, label: "Sample switch" }) : new yu(jt[0], { ...te, on: !0, label: "Sample switch" }),
          ...rp(jt[1], { ...te, label: "Sample light" }, null, () => {
          }).ctls,
          new vu(jt[2], { ...te, value: 21.5, now: 19.5, min: 10, max: 30, label: "Sample thermostat target" })
        ];
      } else u.ctls.forEach((Ot) => {
        Ot.setCamera(_), Ot.setFill(L === "fill");
      });
      u.classList.toggle("off", !T), u.hidden && (u.hidden = !1, Bt && C(Bt[0], Bt[1]), u.offsetWidth), u.classList.add("in"), (lt && !u.classList.contains("placed") ? lt.getBoundingClientRect().bottom - (u.getBoundingClientRect().top - 16) : 0) > 0 && lt.scrollIntoView({ block: "center", behavior: $e() ? "instant" : "smooth" });
    }
    ["#homeNav", "#settingsBack", "#tvNav"].forEach((lt) => {
      var pt;
      return (pt = o.querySelector(lt)) == null ? void 0 : pt.addEventListener("click", x);
    }), [s(l("hoursChoice")), s(l("wxStyleChoice"))].forEach((lt) => lt && i("weather").appendChild(lt)), i("weather").closest(".tfSetGroup").insertAdjacentHTML("afterend", '<div class="tfSetGroup"><div class="toggleList">' + at("Reset look", "Put every choice on this tab, and the Home page’s layout, back to how they start.", '<div class="themeChoice"><button class="wxLayoutBtn" type="button" data-look-reset>Reset</button></div>') + "</div></div>");
    const P = () => {
      var lt;
      return {
        theme: ((lt = t.querySelector(".themeBtn.active")) == null ? void 0 : lt.dataset.theme) || "dark",
        more: $t.more,
        names: $t.names,
        namesPicked: $t.namesPicked,
        hoursWindow: $t.hoursWindow,
        wxStyle: $t.wxStyle,
        lights: $t.lights,
        dacPad: $t.dacPad
      };
    }, B = (lt) => {
      const pt = (Bt) => {
        var wt;
        return (wt = t.querySelector(Bt)) == null ? void 0 : wt.click();
      };
      pt('.themeBtn[data-theme="' + lt.theme + '"]'), pt('[data-more-style="' + lt.more + '"]'), pt('[data-names-style="' + lt.names + '"]'), pt('[data-hours-window="' + lt.hoursWindow + '"]'), pt('[data-wx-style="' + lt.wxStyle + '"]'), pt('[data-lights="' + lt.lights + '"]'), pt('[data-dac-pad="' + lt.dacPad + '"]'), $t.namesPicked = lt.namesPicked, lo();
    };
    t.querySelector("[data-look-reset]").addEventListener("click", () => {
      const lt = P(), pt = { home: Mt.home, areaOrder: Mt.areaOrder };
      B({ theme: "dark", more: "popup", names: "scroll", namesPicked: !1, hoursWindow: "day", wxStyle: "bitmap", lights: "tile", dacPad: "temperature" }), wn({ home: void 0, areaOrder: void 0 }), ze(), Aa("Look reset", () => {
        B(lt), wn(pt), ze();
      });
    });
    const F = l("housePane"), E = F.querySelector(".houseTabs"), q = E.querySelector(".rubberIndicator"), D = "homecore-light-view", X = (lt) => {
      F.classList.toggle("tfLightCardsOn", lt === "cards"), F.querySelectorAll("[data-light-view]").forEach((pt) => pt.setAttribute("aria-pressed", String(pt.dataset.lightView === lt))), Ge.set(D, lt);
    };
    X(Ge.get(D) === "table" ? "table" : "cards"), F.querySelector(".tfLightView").addEventListener("click", (lt) => {
      const pt = lt.target.closest("[data-light-view]");
      pt && X(pt.dataset.lightView);
    }), new ResizeObserver(() => W()).observe(F), (Tt = (st = document.fonts) == null ? void 0 : st.ready) == null || Tt.then(() => W());
    const H = (lt) => {
      const pt = E.querySelector(".tab.active");
      q.style.transition = "none", lt ? Rs(q, q.offsetLeft, q.offsetWidth, pt.offsetLeft, pt.offsetWidth) : (q.style.left = pt.offsetLeft + "px", q.style.width = pt.offsetWidth + "px");
    };
    new ResizeObserver(() => H(!1)).observe(E), F.addEventListener("click", (lt) => {
      const pt = lt.target.closest("[data-house-tab]");
      if (pt) {
        E.querySelectorAll(".tab").forEach((Ot) => Ot.classList.toggle("active", Ot === pt)), F.querySelectorAll(".houseTab").forEach((Ot) => Ot.classList.toggle("active", Ot.dataset.housePane === pt.dataset.houseTab)), pt.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "smooth" }), H(!0), W();
        return;
      }
      const Bt = lt.target.closest("[data-light-fav]");
      if (Bt) {
        zc(Bt.dataset.lightFav);
        return;
      }
      const wt = lt.target.closest("[data-light-pick]");
      if (wt) {
        const [Ot, jt] = wt.dataset.lightPick.split("|"), te = { ...$t[Ot] };
        wt.dataset.v ? te[jt] = wt.dataset.v : delete te[jt], $t[Ot] = te, lo(), [...ia.keys()].filter((ge) => ge.endsWith(":" + jt)).forEach((ge) => ia.delete(ge)), qa();
        return;
      }
      const Lt = lt.target.closest("[data-lights],[data-dac-pad],[data-sum-toggle]");
      if (!(!Lt || Lt.disabled)) {
        if (Lt.dataset.lights && ($t.lights = Lt.dataset.lights), Lt.dataset.dacPad && ($t.dacPad = Lt.dataset.dacPad), (Lt.dataset.lights || Lt.dataset.dacPad) && (lo(), ia.clear()), Lt.dataset.sumToggle) {
          const Ot = Lt.dataset.sumToggle, jt = new Set(Mt.hiddenSums || []);
          jt.has(Ot) ? jt.delete(Ot) : jt.add(Ot), Mt = { ...Mt, hiddenSums: [...jt] }, Ra();
        }
        qa();
      }
    }), F.addEventListener("change", (lt) => {
      const pt = lt.target;
      pt.dataset.source && (Mt = { ...Mt, sources: { ...Mt.sources || {}, [pt.dataset.source]: pt.value || void 0 } }, Ra());
      const Bt = pt.dataset.lightStyle || pt.dataset.lightPad;
      if (Bt) {
        const wt = pt.dataset.lightStyle ? "lightStyles" : "lightPads", Lt = { ...$t[wt] };
        pt.value ? Lt[Bt] = pt.value : delete Lt[Bt], $t[wt] = Lt, lo(), [...ia.keys()].filter((Ot) => Ot.endsWith(":" + Bt)).forEach((Ot) => ia.delete(Ot));
      }
      qa();
    });
  }
  function Q() {
    var S, P;
    ir() && un();
    const t = l("housePane");
    if (!t) return;
    const e = !!customElements.get(Xa);
    t.querySelectorAll("[data-lights]").forEach((B) => B.setAttribute("aria-pressed", String(B.dataset.lights === $t.lights))), l("lightsRow").querySelector(".status").textContent = e || !ir() ? "How lights show on the house page." : Ja === "failed" ? "The Dual Axis Controller didn't load. Check the connection, or install it from HACS." : "Getting the Dual Axis Controller…", t.querySelectorAll("[data-dac-pad]").forEach((B) => B.setAttribute("aria-pressed", String(B.dataset.dacPad === $t.dacPad))), l("dacPadRow").hidden = !ir();
    for (const B of t.querySelectorAll("[data-source]")) {
      if (B === o.activeElement) continue;
      const [F] = N.find(([q]) => q === B.dataset.source), E = Object.keys(k).filter(N.find(([q]) => q === F)[3]).sort((q, D) => kt(q).localeCompare(kt(D)));
      B.dataset.sig !== E.join(",") && (B.innerHTML = '<option value="">Automatic</option>' + E.map((q) => '<option value="' + V(q) + '">' + V(kt(q)) + "</option>").join(""), B.dataset.sig = E.join(",")), B.value = E.includes((S = Mt.sources) == null ? void 0 : S[F]) ? Mt.sources[F] : "";
    }
    t.querySelectorAll("[data-sum-toggle]").forEach((B) => {
      const F = !(Mt.hiddenSums || []).includes(B.dataset.sumToggle);
      B.classList.toggle("on", F), B.setAttribute("aria-checked", String(F));
    });
    const a = l("lightRows"), i = l("lightCards"), s = o.activeElement, d = a != null && a.contains(s) || i != null && i.contains(s) ? s : null;
    if (!a || d != null && d.matches("select")) {
      W();
      return;
    }
    const p = new Set(Le()), f = (B, F, E, q) => '<option value="' + B + '"' + (B === E ? " selected" : "") + ">" + F + "</option>", u = Object.keys(k).filter((B) => B.startsWith("light.")).sort((B, F) => !Se.get(B) - !Se.get(F) || (Se.get(B) || "").localeCompare(Se.get(F) || "") || kt(B).localeCompare(kt(F))).map((B) => {
      const F = $t.lightStyles[B] || "", E = $t.lightPads[B] || "", q = p.has(B), D = V(kt(B));
      return "<tr><td><strong>" + D + "</strong></td><td>" + V(Se.get(B) || "—") + "</td><td>" + V(Ie(B)) + '</td><td class="metaSwitchCol"><button class="switch' + (q ? " on" : "") + '" type="button" role="switch" aria-checked="' + q + '" data-light-fav="' + V(B) + '" aria-label="' + D + ' is a favourite"></button></td><td><select class="settingsSelect" data-light-style="' + V(B) + '" aria-label="' + D + ' tile">' + f("", "Default", F) + f("tile", "HomeCore tile", F) + f("dac", "Dual Axis Controller", F) + '</select></td><td><select class="settingsSelect" data-light-pad="' + V(B) + '" aria-label="' + D + ' pad"' + (In(B) ? "" : " disabled") + ">" + f("", "Default", E) + f("temperature", "Temperature", E) + f("colour", "Colour", E) + "</select></td></tr>";
    }).join(""), x = (B, F, E, q, D) => '<div class="themeChoice" role="group" aria-label="' + E + '">' + q.map(([X, H]) => '<button class="wxLayoutBtn" type="button" aria-pressed="' + (X === D) + '" data-light-pick="' + B + "|" + V(F) + '" data-v="' + X + '">' + H + "</button>").join("") + "</div>", C = Object.keys(k).filter((B) => B.startsWith("light.")).sort((B, F) => !Se.get(B) - !Se.get(F) || (Se.get(B) || "").localeCompare(Se.get(F) || "") || kt(B).localeCompare(kt(F))).map((B) => {
      const F = p.has(B), E = V(kt(B)), q = [Se.get(B), Ie(B)].filter(Boolean).map(V).join(" · ");
      return '<div class="toggleList"><div class="toggleRow"><div><strong>' + E + '</strong><div class="status">' + q + "</div></div></div>" + at("Favourite", "", '<button class="switch' + (F ? " on" : "") + '" type="button" role="switch" aria-checked="' + F + '" data-light-fav="' + V(B) + '" aria-label="' + E + ' is a favourite"></button>') + at("Tile", "", x("lightStyles", B, E + " tile", [["", "Default"], ["tile", "HomeCore tile"], ["dac", "Dual Axis Controller"]], $t.lightStyles[B] || "")) + (In(B) ? at("Pad", "", x("lightPads", B, E + " pad", [["", "Default"], ["temperature", "Temperature"], ["colour", "Colour"]], $t.lightPads[B] || "")) : "") + "</div>";
    }).join("");
    a.dataset.html !== u && (a.innerHTML = u, a.dataset.html = u), i.dataset.html !== C && (i.innerHTML = C, i.dataset.html = C), d != null && d.dataset.lightFav && ((P = (i.contains(d) ? i : a).querySelector('[data-light-fav="' + CSS.escape(d.dataset.lightFav) + '"]')) == null || P.focus({ preventScroll: !0 })), W();
  }
  function W() {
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
            p.innerHTML = d.map((P, B) => '<option value="' + B + '"' + (P.disabled ? " disabled" : "") + ">" + V(P.textContent) + "</option>").join("");
            const S = d.findIndex((P) => P.getAttribute("aria-pressed") === "true" || P.classList.contains("active"));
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
  const j = document.createElement("div");
  j.className = "densityBadge", j.setAttribute("aria-live", "polite"), j.hidden = !0, h.appendChild(j);
  let nt = 0;
  function ht() {
    if (!A) return;
    const t = l("homeView"), e = (d) => d.offsetParent !== null && !d.closest("[hidden]");
    t.querySelectorAll(":scope .card, :scope .tfAction").forEach((d) => {
      e(d) && (d.dataset.h = Math.round(d.getBoundingClientRect().height) + " px");
    });
    const a = [...t.querySelectorAll(".activityRow, .tfAction, .wxNow")].filter(e), i = window.innerHeight, s = a.filter((d) => {
      const p = d.getBoundingClientRect();
      return p.height > 0 && p.top >= 0 && p.bottom <= i + 0.5;
    }).length;
    j.hidden = !t.classList.contains("active"), j.innerHTML = "<b>" + s + "</b><small>of " + a.length + " readings on screen</small>";
  }
  const Dt = () => {
    A && requestAnimationFrame(ht);
  };
  function dt() {
    var t;
    h.classList.toggle("showDensity", A), (t = l("densityToggle")) == null || t.classList.toggle("on", A), j.hidden = !A, clearInterval(nt), A && (nt = setInterval(ht, 1e3), ht());
  }
  window.addEventListener("scroll", Dt, { capture: !0, passive: !0 }), window.addEventListener("resize", Dt, { passive: !0 });
  const M = o.querySelector("#homeView .grid"), Ft = document.createElement("style");
  o.appendChild(Ft);
  const Y = new ResizeObserver(() => bt()), rt = /* @__PURE__ */ new Set(), ct = (t) => {
    const e = t.getBoundingClientRect().height;
    return Math.abs(e - t.offsetHeight) < 1 ? e : t.offsetHeight;
  };
  function bt() {
    const t = h.classList.contains("tfAreaOpen") && !h.classList.contains("tfWeatherOpen");
    if (M.classList.toggle("tfStack", t), rt.forEach((u) => {
      (!t || !u.isConnected) && (Y.unobserve(u), rt.delete(u));
    }), !t) {
      Ft.textContent = "";
      return;
    }
    const e = getComputedStyle(M), a = parseFloat(e.columnGap) || 0, i = e.gridTemplateColumns.split(" ").length, s = [...M.children].filter((u) => u.dataset.k && u.offsetParent);
    Ft.disabled = !0;
    const d = s.map((u) => {
      const x = getComputedStyle(u), C = /span (\d+)/.exec(x.gridColumnStart + " " + x.gridColumnEnd);
      return Math.min(i, C ? +C[1] : x.gridColumnEnd === "-1" ? i : 1);
    });
    Ft.disabled = !1;
    let p = 0;
    const f = s.map((u, x) => {
      rt.has(u) || (rt.add(u), Y.observe(u));
      const C = d[x];
      p + C > i && (p = 0);
      const S = p + 1;
      return p = (p + C) % i, '#homeView .grid.tfStack>[data-k="' + CSS.escape(u.dataset.k) + '"]{grid-column:' + S + " / span " + C + ";grid-row-end:span " + Math.max(1, Math.ceil(ct(u) + a)) + "}";
    }).join(`
`);
    Ft.textContent !== f && (Ft.textContent = f);
  }
  new MutationObserver(bt).observe(M, { childList: !0 }), new MutationObserver(bt).observe(h, { attributes: !0, attributeFilter: ["class"] });
  let gt = null, ot = null, O = null;
  const yt = /* @__PURE__ */ new Map(), St = /* @__PURE__ */ new Map(), Gt = /* @__PURE__ */ new Map(), oe = /* @__PURE__ */ new Set(), je = /* @__PURE__ */ new Map(), ga = (t) => je.set(t, (je.get(t) || 0) + 1), nn = () => [.../* @__PURE__ */ new Set([...Gt.keys(), ...oe])];
  let Ba = !1, Co = 0;
  const si = 6;
  let Pa = null;
  const qt = /* @__PURE__ */ new Map(), se = /* @__PURE__ */ new Map(), Vi = /* @__PURE__ */ new Map();
  let Mt = { favourites: null }, Dn = {}, ji = {}, Rr = [], li = null;
  const En = (() => {
    try {
      return JSON.parse(Ge.get(Fu)) || {};
    } catch {
      return {};
    }
  })();
  let Se = /* @__PURE__ */ new Map(), Hr = 0;
  function Ra() {
    clearTimeout(Hr), Hr = setTimeout(() => Promise.resolve(U({ type: "frontend/set_user_data", key: Iu, value: Mt })).catch(() => {
    }), 400);
  }
  const $t = (() => {
    let t = {};
    try {
      t = JSON.parse(Ge.get(qu)) || {};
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
  })(), lo = () => Ge.set(qu, JSON.stringify($t)), zi = () => {
    h.dataset.more = $t.more, h.dataset.names = $t.names, Vl();
  };
  g && z && !l("moreInfoChoice") && (l("densityToggle").closest(".toggleRow").insertAdjacentHTML(
    "afterend",
    '<div class="toggleRow"><div><strong>More info</strong><div class="status">How a device opens on the house page.</div></div><div class="themeChoice" id="moreInfoChoice" role="group" aria-label="More info">' + Ng.map(([t, e]) => '<button class="wxLayoutBtn" type="button" aria-pressed="' + ($t.more === t) + '" data-more-style="' + t + '">' + e + "</button>").join("") + "</div></div>"
  ), l("moreInfoChoice").addEventListener("click", (t) => {
    const e = t.target.closest("[data-more-style]");
    e && ($t.more = e.dataset.moreStyle, lo(), zi(), l("moreInfoChoice").querySelectorAll("[data-more-style]").forEach((a) => a.setAttribute("aria-pressed", String(a === e))));
  }), l("moreInfoChoice").closest(".toggleRow").insertAdjacentHTML(
    "afterend",
    '<div class="toggleRow"><div><strong>Long names</strong><div class="status">How a name or state too long for its space shows.</div></div><div class="themeChoice" id="namesChoice" role="group" aria-label="Long names">' + Ig.map(([t, e]) => '<button class="wxLayoutBtn" type="button" aria-pressed="' + ($t.names === t) + '" data-names-style="' + t + '">' + e + "</button>").join("") + "</div></div>"
  ), l("namesChoice").addEventListener("click", (t) => {
    const e = t.target.closest("[data-names-style]");
    e && ($t.names = e.dataset.namesStyle, $t.namesPicked = !0, lo(), zi(), l("namesChoice").querySelectorAll("[data-names-style]").forEach((a) => a.setAttribute("aria-pressed", String(a === e))));
  }), l("namesChoice").closest(".toggleRow").insertAdjacentHTML(
    "afterend",
    '<div class="toggleRow"><div><strong>Next hours</strong><div class="status">The hours each day shows on the Weather page.</div></div><div class="themeChoice" id="hoursChoice" role="group" aria-label="Next hours">' + Fg.map(([t, e]) => '<button class="wxLayoutBtn" type="button" aria-pressed="' + ($t.hoursWindow === t) + '" data-hours-window="' + t + '">' + e + "</button>").join("") + "</div></div>"
  ), l("hoursChoice").addEventListener("click", (t) => {
    const e = t.target.closest("[data-hours-window]");
    e && ($t.hoursWindow = e.dataset.hoursWindow, lo(), Ee == null || Ee.refresh(), l("hoursChoice").querySelectorAll("[data-hours-window]").forEach((a) => a.setAttribute("aria-pressed", String(a === e))));
  }), l("hoursChoice").closest(".toggleRow").insertAdjacentHTML(
    "afterend",
    '<div class="toggleRow"><div><strong>Weather art</strong><div class="status">How the weather and the sky are drawn.</div></div><div class="themeChoice" id="wxStyleChoice" role="group" aria-label="Weather art">' + qg.map(([t, e]) => '<button class="wxLayoutBtn" type="button" aria-pressed="' + ($t.wxStyle === t) + '" data-wx-style="' + t + '">' + e + "</button>").join("") + "</div></div>"
  ), l("wxStyleChoice").addEventListener("click", (t) => {
    const e = t.target.closest("[data-wx-style]");
    e && ($t.wxStyle = e.dataset.wxStyle, lo(), Ee == null || Ee.setStyle($t.wxStyle), Be == null || Be.forEach((a) => a.setStyle($t.wxStyle)), l("wxStyleChoice").querySelectorAll("[data-wx-style]").forEach((a) => a.setAttribute("aria-pressed", String(a === e))));
  })), ut();
  let Ut = { rooms: [], vacuums: [], homeVacuums: [], grid: null, security: { alarms: [], locks: [], openings: [] } };
  const _a = /* @__PURE__ */ new Map();
  let Or = "";
  const Nr = g ? Qm({ onChange: () => Re() }) : null;
  g && h.classList.add("house");
  const Ha = Object.assign(document.createElement("div"), { className: "tfBento" });
  let Ee = null, Ir = null, Bn = !1;
  function Gi(t) {
    const e = mn();
    if (h.classList.toggle("houseBento", !!e), Ee && (Ir !== e || t == null) && (Ee.destroy(), Ee = null), !e || t == null) {
      Ha.remove();
      return;
    }
    Ha.isConnected || M.append(Ha), Ha.style.order = t, !Ee && !Bn && (Ee = uu(Ha, { getHass: r, entityId: e, style: $t.wxStyle, hoursWindow: () => $t.hoursWindow, radarSource: Yi }), Ir = e);
  }
  const $i = [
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
  ], Ui = $i.map(([t]) => t), rn = ["aq", "pollen", "radar", "hourly", "sun", "moon", "uv", "humidity", "pressure", "wind", "visibility"], Vs = { hourly: 2 }, co = Object.fromEntries($i.map(([t]) => [t, Object.assign(document.createElement("div"), { className: "tfDashBento tfDash-" + t })]));
  let Be = null, ci = null;
  function Ao(t) {
    const e = mn();
    Be && ci !== e && (Be.forEach((a) => a.destroy()), Be = null), Object.values(co).forEach((a) => e ? !a.isConnected && M.append(a) : a.remove()), e && !Be && !Bn && (Be = /* @__PURE__ */ new Map(), ci = e), Fr();
  }
  const Yi = () => {
    var t;
    return ((t = pe().opts.radar) == null ? void 0 : t.source) || "rainviewer";
  }, js = () => [["rainviewer", "RainViewer"], ...Object.values(k).filter((t) => t.entity_id.startsWith("camera.")).sort((t, e) => kt(t.entity_id).localeCompare(kt(e.entity_id))).map((t) => ["camera:" + t.entity_id, kt(t.entity_id)])];
  function Fr() {
    if (!Be || Bn) return;
    const t = new Set(pe().hidden);
    $i.forEach(([e, a]) => {
      Be.has(e) || t.has(e) && !(ne != null && ne.fromTray && ne.key === e) || Be.set(e, uu(co[e], { getHass: r, entityId: ci, style: $t.wxStyle, cards: a, onOpen: e === "wx" ? () => Nl("weather") : void 0, radarSource: Yi }));
    });
  }
  const Zt = (t) => {
    var e;
    return ((e = k[t]) == null ? void 0 : e.attributes) || {};
  }, kt = (t) => Zt(t).friendly_name || t, ve = (t, e) => no(t) || (Number(Zt(t).supported_features) & e) === e, Yt = (t) => {
    const e = String(t ?? "").replace(/_/g, " ");
    return e.charAt(0).toUpperCase() + e.slice(1);
  }, qe = (t, e = 1) => Number(t).toLocaleString(void 0, { minimumFractionDigits: e, maximumFractionDigits: e }), Ua = (t) => (t == null ? void 0 : t.state) === "on" ? t.attributes.brightness != null ? Math.max(1, Math.round(t.attributes.brightness / 2.55)) : 100 : 0, Pn = (t) => Zt(t).supported_color_modes || [], zs = (t, e) => [5, 3, 1].map((a) => {
    const i = (a + t / 60) % 6;
    return 255 * (1 - e / 100 * Math.max(0, Math.min(i, 4 - i, 1)));
  }), Zi = (t) => (t /= 255, t <= 0.03928 ? t / 12.92 : Math.pow((t + 0.055) / 1.055, 2.4)), qr = (t) => 0.2126 * Zi(t[0]) + 0.7152 * Zi(t[1]) + 0.0722 * Zi(t[2]), Gs = (t, e) => {
    const a = qr(t), i = qr(e);
    return (Math.max(a, i) + 0.05) / (Math.min(a, i) + 0.05);
  }, $s = 0.55, Lo = ["hs", "xy", "rgb", "rgbw", "rgbww"], Wr = (t) => {
    const e = Zt(t), a = Lo.includes(e.color_mode);
    return (a && e.rgb_color ? e.rgb_color : a && e.hs_color ? zs(...e.hs_color) : [255, 170, 0]).map((i) => Math.round(Math.max(0, Math.min(255, i))));
  }, To = { heat: [255, 111, 34], cool: [33, 150, 243], heat_cool: [255, 193, 7], auto: [76, 175, 80], dry: [255, 152, 0], fan_only: [0, 188, 212] };
  function Do(t) {
    var i;
    const e = t.split(".")[0], a = (i = k[t]) == null ? void 0 : i.state;
    return !a || a === "unavailable" || a === "unknown" ? null : e === "light" ? a === "on" ? Wr(t) : null : e === "climate" ? To[a] || null : e === "cover" ? a !== "closed" ? [146, 107, 199] : null : e === "lock" ? a !== "locked" ? [244, 67, 54] : null : e === "media_player" ? ["playing", "paused", "on", "buffering"].includes(a) ? [3, 169, 244] : null : e === "humidifier" || e === "valve" ? ["on", "open", "opening", "closing"].includes(a) ? [33, 150, 243] : null : e === "vacuum" ? ["cleaning", "returning"].includes(a) ? [0, 150, 136] : null : e === "alarm_control_panel" ? a !== "disarmed" && a !== "triggered" ? [76, 175, 80] : null : e === "fan" ? a === "on" ? [0, 188, 212] : null : (e === "switch" || e === "input_boolean") && a === "on" ? [255, 193, 7] : null;
  }
  function di(t, e, a = !1) {
    const [i, s, d] = t.map((F) => F / 255), p = Math.max(i, s, d), f = Math.min(i, s, d), u = p - f, x = u ? (p === i ? (s - d) / u + (s < d ? 6 : 0) : p === s ? (d - i) / u + 2 : (i - s) / u + 4) * 60 : 0, C = (p + f) / 2, S = u ? u / (1 - Math.abs(2 * C - 1)) : 0, P = u < 0.1 ? Math.min(S, 0.25) : 1, B = (F) => {
      const E = (D) => (D + x / 30) % 12, q = P * Math.min(F, 1 - F);
      return [0, 8, 4].map((D) => Math.round(255 * (F - q * Math.max(-1, Math.min(E(D) - 3, 9 - E(D), 1)))));
    };
    for (let F = 0.5; a ? F < 0.96 : F > 0.04; F += a ? 0.01 : -0.01) {
      const E = B(F);
      if (Gs(E, e) >= 3) return "rgb(" + E.join(",") + ")";
    }
    return a ? "#ffffff" : "#26221e";
  }
  const Ya = (t) => {
    const e = [1, 3, 5].map((a) => parseInt(t.slice(a, a + 2), 16));
    return Math.max(...e) - Math.min(...e) < 26 ? "" : ";--sum-d:" + di(e, [58, 58, 58], !0) + ";--sum-l:" + di(e, [230, 230, 230]);
  }, pi = { d: ["#ffb894", "#d2b4ff", "#9dcbff"], l: ["#f0946a", "#b48ae6", "#6fa8e8"] }, Vr = () => [0, 1, 2].map((t) => "--g" + t + "-d:" + pi.d[t] + ";--g" + t + "-l:" + pi.l[t]).join(";"), Us = '<svg class="tfGradDefs" aria-hidden="true" focusable="false"><defs><linearGradient id="hcClimateGrad" x1="0" y1="0" x2="0" y2="1">' + [0.15, 0.5, 0.85].map((t, e) => '<stop offset="' + t + '" style="stop-color:var(--g' + e + ')"/>').join("") + "</linearGradient></defs></svg>", po = (t) => {
    const e = t.map((a) => Math.round(a + (255 - a) * $s));
    return "--light-soft:rgb(" + e.join(",") + ");--light-ink:" + di(t, e);
  }, ui = (t) => po(Wr(t)), Eo = (t) => {
    const e = Do(t);
    return e ? ' data-light style="' + po(e) + '"' : "";
  }, Bo = (t) => {
    const e = Pn(t);
    return e.length ? e.some((a) => a !== "onoff") : Zt(t).brightness != null;
  }, sn = (t) => [Zt(t).min_color_temp_kelvin || 2e3, Zt(t).max_color_temp_kelvin || 6500], uo = (t) => new Date(t).toLocaleTimeString(void 0, { hour: "2-digit", minute: "2-digit" });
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
  const Za = (t) => {
    var e;
    return Zt(t).current_position ?? (((e = k[t]) == null ? void 0 : e.state) === "closed" ? 0 : 100);
  }, Rn = (t) => {
    var e;
    return m("pos", t, ((e = qt.get(t)) == null ? void 0 : e.pos) ?? Za(t));
  }, Ki = (t) => {
    var e;
    return m("tilt", t, ((e = qt.get(t)) == null ? void 0 : e.tilt) ?? Zt(t).current_tilt_position);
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
      return (Bo(t) ? Ua(e) + "%" : "On") + (a.color_mode === "color_temp" && f ? " · " + Number(f).toLocaleString() + "k" : Lo.includes(a.color_mode) ? " · Colour" : "");
    }
    if (i === "climate") return (e.state === "off" ? "Off" : Yt(a.hvac_action || e.state)) + " · " + qe(a.current_temperature) + " °C now";
    if (i === "cover") {
      const f = Za(t), u = a.current_tilt_position;
      return e.state === "opening" || e.state === "closing" ? Yt(e.state) + " - " + f + "%" : (f <= 0 ? "Closed" : f >= 100 ? "Open" : "Partially open") + (u > 0 && u < 100 ? " · tilted" : "");
    }
    if (i === "humidifier") return e.state !== "on" ? "Off" : Yt(a.action || "on") + " · " + a.current_humidity + "% now";
    if (i === "vacuum") return Yt(e.state) + (e.state === "cleaning" && ((p = a.rooms) != null && p.length) ? " · " + a.rooms.join(", ") : "") + (a.battery_level != null ? " · " + a.battery_level + "%" : "");
    if (i === "media_player") return e.state === "playing" || e.state === "paused" ? (e.state === "paused" ? "Paused · " : "") + (a.media_title || "Playing") : Yt(e.state);
    if (i === "alarm_control_panel") return Gu[e.state] || Yt(e.state);
    if (i === "lock" || i === "valve") return Yt(e.state);
    if (i === "switch") return e.state === "on" ? "On" : "Off";
    if (i === "plant") return e.state === "ok" ? "Healthy" : Yt(a.problem);
    if (i === "binary_sensor")
      return a.device_class === "battery" ? e.state === "on" ? "Low" : "Normal" : a.device_class === "problem" ? e.state === "on" ? "Problem" : "OK" : a.device_class === "moisture" ? e.state === "on" ? "Wet" : "Dry" : Ds.includes(a.device_class) ? e.state === "on" ? "Open" : "Closed" : e.state === "on" ? "Detected" : "Clear";
    if (a.rang) return "Rang at " + uo(a.rang);
    const s = r();
    if (s != null && s.formatEntityState && !no(t))
      try {
        return s.formatEntityState(e);
      } catch {
      }
    const d = Number(e.state);
    if (e.state !== "" && Number.isFinite(d)) {
      const f = Math.abs(d) >= 100 ? 0 : Math.abs(d) >= 10 ? 1 : 2, u = a.unit_of_measurement ? a.unit_of_measurement === "%" ? "%" : " " + a.unit_of_measurement : "";
      return d.toLocaleString(void 0, { maximumFractionDigits: f }) + u + (a.plant_low ? " · Low" : a.plant_high ? " · High" : "");
    }
    return Yt(e.state);
  }
  const Po = (t) => t >= 1e3 ? qe(t / 1e3, 2) + " kW" : Math.round(t).toLocaleString() + " W", Xi = Object.fromEntries(a0.map((t) => [t.id, t])), hi = {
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
  }, Ji = (t, e) => {
    var a, i, s, d;
    return e ? hi[e] || null : !t || (a = t.attributes) != null && a.icon || (d = (s = (i = r()) == null ? void 0 : i.entities) == null ? void 0 : s[t.entity_id]) != null && d.icon ? null : Zs(t);
  };
  let Qi = 0;
  function ho(t) {
    var a, i;
    const e = r();
    t.querySelectorAll("[data-icon-for]").forEach((s) => {
      var u;
      const d = k[s.dataset.iconFor], p = s.dataset.iconName || "", f = Ji(d, p);
      if (f) {
        (s.dataset.hc !== f || !s.querySelector(":scope>svg.hcGlyph")) && (s.innerHTML = n0(Xi[f], 24, "hcg" + ++Qi).replace("<svg ", '<svg class="hcGlyph" '), s.dataset.hc = f);
        return;
      }
      if (s.dataset.hc && (delete s.dataset.hc, s.textContent = ""), customElements.get("ha-state-icon") && d && !p) {
        let x = s.firstElementChild;
        (!x || x.localName !== "ha-state-icon") && (s.textContent = "", x = document.createElement("ha-state-icon"), s.appendChild(x)), x.hass = e, x.stateObj = d;
      } else if (customElements.get("ha-icon")) {
        let x = s.firstElementChild;
        (!x || x.localName !== "ha-icon") && (s.textContent = "", x = document.createElement("ha-icon"), s.appendChild(x)), x.icon = p || ((u = d == null ? void 0 : d.attributes) == null ? void 0 : u.icon) || "mdi:circle-medium";
      } else s.textContent || (s.textContent = (s.dataset.letter || kt(s.dataset.iconFor) || "?").trim().charAt(0).toUpperCase());
    }), (a = t.querySelectorAll) == null || a.call(t, ".tfIcon").forEach(tr), (i = t.classList) != null && i.contains("tfIcon") && tr(t), mi();
  }
  const fi = /* @__PURE__ */ new Map();
  function tr(t) {
    var d, p, f;
    const e = (((d = t.closest("[data-k]")) == null ? void 0 : d.dataset.k) || "") + "|" + (t.dataset.iconFor || ((p = t.querySelector("[data-icon-for]")) == null ? void 0 : p.dataset.iconFor) || t.getAttribute("aria-label") || ""), a = getComputedStyle(t), i = { backgroundColor: a.backgroundColor, color: a.color }, s = fi.get(e);
    fi.set(e, i), !(!s || s.backgroundColor === i.backgroundColor && s.color === i.color || (f = window.matchMedia) != null && f.call(window, "(prefers-reduced-motion: reduce)").matches) && t.animate([s, i], { duration: Oe.warp.cdur, delay: Oe.warp.cdelay, easing: Ne[Oe.warp.ease], fill: "backwards" });
  }
  const ln = "[data-icon-for]>:is(ha-state-icon,ha-icon,svg.hcGlyph),.tfIcon>svg", jr = (t) => {
    const e = [t];
    for (; e.length; ) {
      const a = e.shift();
      if (a.localName === "svg") return a;
      a.shadowRoot && e.push(...a.shadowRoot.children), e.push(...a.children);
    }
    return null;
  };
  function zr(t) {
    var B, F, E, q, D, X, H;
    const e = t.localName === "svg" ? t : jr(t), a = e ? [...e.querySelectorAll("path,rect,circle,ellipse,polygon,polyline,line")].filter((st) => !st.closest("defs,mask")) : [];
    if (!a.length) return !e;
    const i = (B = t.closest(".tfIcon")) == null ? void 0 : B.offsetWidth;
    if (i === void 0) return !0;
    if (!i) return !1;
    const s = i + "|" + a.map((st) => st.getAttribute("d") || st.localName).join("|");
    if (t.dataset.fitted === s) return !0;
    let d = 1 / 0, p = 1 / 0, f = -1 / 0, u = -1 / 0;
    for (const st of a) {
      const Tt = st.getBBox(), lt = getComputedStyle(st), pt = lt.stroke !== "none" ? (parseFloat(lt.strokeWidth) || 0) / 2 : 0;
      if (!Tt.width && !Tt.height) continue;
      const Bt = (D = (q = (E = (F = st.transform) == null ? void 0 : F.baseVal) == null ? void 0 : E.consolidate) == null ? void 0 : q.call(E)) == null ? void 0 : D.matrix, wt = Bt ? (() => {
        const Lt = [[Tt.x, Tt.y], [Tt.x + Tt.width, Tt.y], [Tt.x, Tt.y + Tt.height], [Tt.x + Tt.width, Tt.y + Tt.height]].map(([te, ge]) => [Bt.a * te + Bt.c * ge + Bt.e, Bt.b * te + Bt.d * ge + Bt.f]), Ot = Lt.map((te) => te[0]), jt = Lt.map((te) => te[1]);
        return { x: Math.min(...Ot), y: Math.min(...jt), width: Math.max(...Ot) - Math.min(...Ot), height: Math.max(...jt) - Math.min(...jt) };
      })() : Tt;
      d = Math.min(d, wt.x - pt), p = Math.min(p, wt.y - pt), f = Math.max(f, wt.x + wt.width + pt), u = Math.max(u, wt.y + wt.height + pt);
    }
    if (!(f > d)) return !1;
    const x = (H = (X = e.viewBox) == null ? void 0 : X.baseVal) != null && H.width ? e.viewBox.baseVal : { x: 0, y: 0, width: 24, height: 24 }, C = i > 40 ? i * (26 / 40) : i - 14, S = C * x.width / Math.max(f - d, u - p), P = S / x.width;
    return t.localName === "svg" ? (t.style.width = S + "px", t.style.height = S + "px") : t.style.setProperty("--mdc-icon-size", S + "px"), e.style.translate = ((x.x + x.width / 2 - (d + f) / 2) * P).toFixed(2) + "px " + ((x.y + x.height / 2 - (p + u) / 2) * P).toFixed(2) + "px", t.dataset.fitted = s, !0;
  }
  let Ro = 0;
  function Ho(t = 0) {
    clearTimeout(Ro), [...o.querySelectorAll(ln)].filter((a) => !zr(a)).length && t < 5 && (Ro = setTimeout(() => Ho(t + 1), 300));
  }
  function mi() {
    clearTimeout(Ro), Ro = setTimeout(() => Ho(), 60);
  }
  const Oo = (t) => {
    var e, a, i;
    return t.startsWith("light.") && k[t] && !Zt(t).icon && !((i = (a = (e = r()) == null ? void 0 : e.entities) == null ? void 0 : a[t]) != null && i.icon) ? "mdi:lightbulb" : "";
  }, ye = (t, e, a) => (e = e || Oo(t), ' data-icon-for="' + V(t) + '"' + (e ? ' data-icon-name="' + V(e) + '"' : "") + (a ? ' data-letter="' + V(a) + '"' : "")), Oa = (t) => t.endsWith("_solar_power") ? "mdi:solar-power-variant" : Zt(t).rang ? "mdi:doorbell" : "", Ht = (t, e, a, i) => V([t, e, a, i ? JSON.stringify(i) : ""].join("|")), gi = (t) => V(JSON.stringify(t));
  function We(t) {
    const e = V(kt(t) + ", " + Ie(t));
    return '<div class="activityRow tap" role="button" tabindex="0" data-more="' + V(t) + '" aria-label="' + e + '. More info"><div class="tfIcon" aria-hidden="true"' + ye(t, Oa(t)) + '></div><div><div class="activityRowName">' + V(kt(t)) + '</div><div class="activityRowMeta">' + V(Ie(t)) + "</div></div></div>";
  }
  const cn = (t, e, a) => '<div class="activityRow" aria-label="' + V(t + ", " + e) + '"><div class="tfIcon" aria-hidden="true"' + ye("", a, t) + '></div><div><div class="activityRowName">' + V(t) + '</div><div class="activityRowMeta">' + V(e) + "</div></div></div>";
  function dn(t, e, a, i, s = "", d = null, p = "") {
    return '<section class="card tfCard' + (p ? " " + p : "") + '" data-tf data-k="' + V(t) + '" style="order:' + e + '" aria-label="' + V(a) + '"><div class="activityHeader">' + (d ? '<button class="activityTitle tfTitleBtn" type="button" data-more="' + V(d) + '" aria-label="' + V(a + (k[d] ? ", " + Ie(d) : "") + ". More info") + '">' + V(a) + "</button>" : '<div class="activityTitle">' + V(a) + "</div>") + '</div><div class="activityRows">' + i.join("") + "</div>" + s + "</section>";
  }
  function er(t, e) {
    const a = "readings:" + t.id, i = t.readings.map((s) => We(s));
    return t.power != null && i.push(cn("Power now", Po(t.power), "mdi:flash")), dn(a, e, "Readings", i);
  }
  function Hn(t, e) {
    var f;
    const a = "energy:" + t.id, [i, s] = [t.solar.find((u) => u.endsWith("_power")), t.solar.find((u) => u.endsWith("_today"))], d = [i, s].filter(Boolean).map((u) => We(u)), p = Number(((f = k[i]) == null ? void 0 : f.state) || 0) * 1e3;
    return Ut.grid && (d.push(We(Ut.grid)), d.push(cn("House use", Po(p + Number(k[Ut.grid].state)), "mdi:home-lightning-bolt"))), dn(a, e, "Energy", d, '<div class="tfCardGraph"><svg class="tfGraph" data-solar role="img" aria-label="Solar, last 24 hours"></svg></div>');
  }
  const Gr = (t, e) => dn("plant:" + t.id, e, kt(t.id), t.readings.map((a) => We(a)), "", t.id);
  function bi(t, e, a, i, s, d, p = null) {
    const f = a == null ? null : Math.max(0, Math.min(1, a)), u = f == null ? 0 : Math.round(f * 100);
    return '<div class="tfBar ' + t + '" role="slider" tabindex="0" aria-label="' + V(i) + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + u + '"' + (s ? ' aria-valuetext="' + V(s) + '"' : "") + ' data-drag="' + V(t + "|" + e) + '">' + (p != null ? '<span class="was" aria-hidden="true" style="left:' + p + '%"></span>' : "") + (d ? f == null ? "" : '<b style="left:' + u + '%"></b>' : '<i style="width:' + u + '%"></i>') + "</div>";
  }
  const On = "homecore-house-last-bright", fo = (() => {
    try {
      return JSON.parse(Ge.get(On)) || {};
    } catch {
      return {};
    }
  })();
  let wi = 0;
  const Nn = (t, e) => {
    !e || fo[t] === e || (fo[t] = e, clearTimeout(wi), wi = setTimeout(() => Ge.set(On, JSON.stringify(fo)), 500));
  }, ba = (t, e, a, i) => '<div class="tfStep" role="group" aria-label="' + V(t) + '"><button type="button" data-act="' + a + '" aria-label="Lower ' + V(t.toLowerCase()) + '">' + Lu.down + "</button><output>" + V(e) + '</output><button type="button" data-act="' + i + '" aria-label="Raise ' + V(t.toLowerCase()) + '">' + Lu.up + "</button></div>", Xe = (t, e, a) => '<div class="' + t + '" role="group" aria-label="' + V(e) + '">' + a.filter(Boolean).map((i) => '<button type="button" data-act="' + i.act + '"' + (i.pressed != null ? ' aria-pressed="' + i.pressed + '"' : "") + (i.disabled ? " disabled" : "") + (i.aria ? ' aria-label="' + V(i.aria) + '"' : "") + ">" + (i.html || V(i.label)) + "</button>").join("") + "</div>", ar = (t, e) => "width:" + Math.round(Math.max(0, Math.min(1, (t - e * 25) / 25)) * 1e3) / 10 + "%;opacity:" + (0.6 + 0.4 * e / 3).toFixed(2), or = (t) => "left:calc(4px + " + t / 100 + " * (100% - 8px))", nr = (t, e) => '<div class="tfBlocks" role="slider" tabindex="0" aria-label="' + V(kt(t)) + ' position" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + Math.round(e) + '" aria-valuetext="' + Math.round(e) + '% open" data-blocks="' + V(t) + '">' + [0, 1, 2, 3].map((a) => '<span><i style="' + ar(e, a) + '"></i><b' + (e >= (a + 1) * 25 - 12 ? ' class="lit"' : "") + ">" + (a + 1) * 25 + "<small>%</small></b></span>").join("") + '<output class="tfTip" aria-hidden="true" style="' + or(e) + '">' + Math.round(e) + "%</output></div>";
  function vi(t, e) {
    t.querySelectorAll(":scope>span").forEach((i, s) => {
      i.firstElementChild.setAttribute("style", ar(e, s)), i.lastElementChild.classList.toggle("lit", e >= (s + 1) * 25 - 12);
    });
    const a = t.querySelector(".tfTip");
    a.setAttribute("style", or(e)), a.textContent = Math.round(e) + "%", t.setAttribute("aria-valuenow", String(Math.round(e))), t.setAttribute("aria-valuetext", Math.round(e) + "% open");
  }
  const $r = (t, e) => '<div class="tfTilt" role="slider" tabindex="0" aria-label="' + V(kt(t)) + ' tilt" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + Math.round(e) + '" aria-valuetext="' + Math.round(e) + '% open" data-drag="tilt|' + V(t) + '"><i style="width:calc((100% - 8px) * ' + e / 100 + ')"></i><span' + (e > 8 ? ' class="lit"' : "") + ">Shut</span><span" + (e > 92 ? ' class="lit"' : "") + ">Open</span></div>", Ks = (t, e, a) => '<div class="tfSeg tfCoverBtns" role="group" aria-label="' + V(kt(t)) + '">' + [
    ve(t, Pu) && ["open", "Open", "open_cover", e >= 100 && !a],
    ve(t, Hu) && ["stop", "Stop", "stop_cover", !1],
    ve(t, Ru) && ["close", "Close", "close_cover", e <= 0 && !a]
  ].filter(Boolean).map(([i, s, d, p]) => '<button type="button" data-act="' + Ht("cover", d, t) + '" aria-label="' + s + '"' + (p ? " disabled" : "") + ">" + Rg[i] + "</button>").join("") + "</div>", Ca = (t, e) => '<button class="tfIcon' + (e.art ? " art" : "") + '" type="button" data-act="' + e.button.act + '" aria-label="' + V(e.button.label) + '"' + (e.art ? ' style="background-image:url(&quot;' + V(e.art) + '&quot;)"' : ye(t, e.icon)) + "></button>", Ka = (t) => '<button class="tfName" type="button" data-more="' + V(t) + '" aria-label="' + V(kt(t) + ", " + Ie(t) + ". More info") + '"><span class="activityRowName">' + V(kt(t)) + '</span><span class="activityRowMeta">' + V(Ie(t)) + "</span></button>";
  function pn(t, e = !1, a = null) {
    const i = w(t), s = t.startsWith("light.") && yi(t) && !(a && Wn(t) < 3), d = a || (e && t.startsWith("light.") ? ["bright"] : null), p = s ? ['<div class="tfDacPad" data-dac="' + (e ? "more:" : a ? "dash:" : "tile:") + V(t) + '"></div>'] : i.sections.map((f, u) => f && (!d || d.includes((i.parts || [])[u])) ? f : "").filter(Boolean);
    return '<div class="tfAction' + (s ? " tfDac" : "") + (i.on ? " on" : "") + (!s && !p.length ? " tfHeadOnly" : "") + '" data-k="' + V(t) + '"' + (i.tone ? ' data-tone="' + i.tone + '"' : "") + Eo(t) + '><div class="tfActionHead">' + Ca(t, i) + Ka(t) + "</div>" + p.join("") + "</div>";
  }
  const Xa = "dual-controller-v3", Ur = "https://cdn.jsdelivr.net/gh/mbb365/Dual-Axis-Controller-v4@v9.0.5/dist/dual-axis-controller-v4.js";
  let Ja = null;
  async function un() {
    if (Ja || customElements.get(Xa)) return;
    Ja = "loading";
    const t = await Promise.resolve().then(() => U({ type: "lovelace/resources" })).catch(() => null), e = Array.isArray(t) && t.some((i) => /dual-axis-controller/i.test(i.url || ""));
    if (await Promise.race([customElements.whenDefined(Xa), new Promise((i) => setTimeout(i, e ? 8e3 : 0))]), customElements.get(Xa)) return;
    const a = Object.assign(document.createElement("script"), { src: Ur });
    a.onerror = () => {
      Ja = "failed", Q();
    }, document.head.appendChild(a);
  }
  const ia = /* @__PURE__ */ new Map(), In = (t) => ($t.lightStyles[t] || $t.lights) === "dac", ir = () => $t.lights === "dac" || Object.values($t.lightStyles).includes("dac");
  function yi(t) {
    return In(t) && !!customElements.get(Xa);
  }
  const hn = (t) => $t.lightPads[t] || $t.dacPad, rr = () => {
    const t = r();
    return t && {
      ...t,
      themes: { ...t.themes || {}, darkMode: !h.classList.contains("light") },
      callService: (e, a, i, ...s) => t.callService(e, ...wp(e, a, i), ...s)
    };
  }, Je = "ha-card,.hc.hcTile{padding:0!important;border:0!important;border-radius:0!important;background:none!important;box-shadow:none!important}.hcTileHead{display:none!important}.hc--dark{--hc-text:var(--color-text-primary,#f1f1f1)}.halo.is-size-tile .halo__pad-shell{height:var(--tf-dac-pad,198px)!important;transition:height .25s cubic-bezier(.2,.7,.3,1)}.hc.hcTile{max-width:var(--tf-dac-max,280px)!important}", Yr = (t) => {
    !t.shadowRoot || t.shadowRoot.querySelector("style[data-tf]") || (t.shadowRoot.appendChild(Object.assign(document.createElement("style"), { textContent: Je })).dataset.tf = "");
  }, sr = /* @__PURE__ */ new Map(), Zr = new ResizeObserver((t) => t.forEach(({ target: e }) => {
    const a = e.parentElement;
    !a || !e.offsetHeight || (a.style.removeProperty("min-height"), sr.set(a.dataset.dac, a.offsetHeight));
  }));
  function Fn(t) {
    t.querySelectorAll("[data-dac]").forEach((e) => {
      const a = e.dataset.dac;
      let i = ia.get(a);
      if (!i) {
        const s = a.slice(a.indexOf(":") + 1);
        i = document.createElement(Xa), i.setConfig({ type: "custom:" + Xa, entity: s, pad: hn(s), tap_action: { action: "none" } }), ia.set(a, i);
      }
      i.hass = rr(), i.parentNode !== e && e.replaceChildren(i), !i.offsetHeight && sr.has(a) && (e.style.minHeight = sr.get(a) + "px"), Zr.observe(i), Yr(i);
    });
  }
  function c() {
    const t = rr();
    ia.forEach((e, a) => {
      e.isConnected ? e.hass = t : ia.delete(a);
    });
  }
  customElements.whenDefined(Xa).then(() => {
    g && (M != null && M.querySelector("[data-tf]")) && Yd(qa);
  });
  const m = (t, e, a) => Gt.has(t + "|" + e) ? Gt.get(t + "|" + e) : a;
  function w(t) {
    var d, p;
    const e = k[t], a = e.attributes, i = t.split(".")[0], s = (f, u) => ({ act: Ht(f, "toggle", t), label: u });
    if (i === "light") {
      const f = e.state === "on", u = Pn(t), [x, C] = sn(t), S = m("bright", t, Ua(e));
      f && Nn(t, Ua(e));
      const P = m("ct", t, f && a.color_mode === "color_temp" ? a.color_temp_kelvin : null), B = m("hue", t, f && Lo.includes(a.color_mode) && a.hs_color ? a.hs_color[0] : null);
      return { on: f, button: s("light", "Turn " + kt(t) + (f ? " off" : " on")), parts: ["bright", "ct", "hue"], sections: [
        Bo(t) && bi("bright", t, S / 100, kt(t) + " brightness", S + "%", !1, f ? null : fo[t] ?? null),
        u.includes("color_temp") && bi("ct", t, P == null ? null : (P - x) / (C - x), kt(t) + " warm to cool", P == null ? "" : Math.round(P) + " kelvin", !0),
        u.some((F) => Lo.includes(F)) && bi("hue", t, B == null ? null : B / 360, kt(t) + " colour", "", !0)
      ] };
    }
    if (i === "climate") {
      const f = a.target_temp_step || 0.5, u = Number(a.temperature);
      return { on: e.state !== "off", tone: e.state === "cool" || a.hvac_action === "cooling" ? "cool" : "heat", button: s("climate", "Turn " + kt(t) + (e.state === "off" ? " on" : " off")), parts: ["step", "modes"], sections: [
        Number.isFinite(u) && ba("Target temperature", qe(u) + " °C", Ht("climate", "set_temperature", t, { temperature: u - f }), Ht("climate", "set_temperature", t, { temperature: u + f })),
        Xe("tfSeg", "Mode", (a.hvac_modes || []).map((x) => ({ label: Yt(x), act: Ht("climate", "set_hvac_mode", t, { hvac_mode: x }), pressed: e.state === x })))
      ] };
    }
    if (i === "cover") {
      const f = e.state === "opening" || e.state === "closing", u = e.state === "closed", x = Rn(t), C = Ki(t);
      return { on: !u, tone: "blue", icon: Ou[Sc(e)][u ? 1 : 0], button: s("cover", (u ? "Open " : "Close ") + kt(t)), parts: ["blocks", "tilt", "buttons"], sections: [
        ve(t, Tc) && nr(t, x),
        C != null && $r(t, C),
        Ks(t, x, f)
      ] };
    }
    if (i === "humidifier") {
      const f = Number(a.humidity);
      return { on: e.state === "on", tone: "blue", icon: "mdi:air-humidifier", button: s("humidifier", "Turn " + kt(t) + (e.state === "on" ? " off" : " on")), parts: ["step", "modes"], sections: [
        Number.isFinite(f) && ba("Target humidity", f + "%", Ht("humidifier", "set_humidity", t, { humidity: f - 1 }), Ht("humidifier", "set_humidity", t, { humidity: f + 1 })),
        ((d = a.available_modes) == null ? void 0 : d.length) && Xe("tfSeg", "Mode", a.available_modes.map((u) => ({ label: Yt(u), act: Ht("humidifier", "set_mode", t, { mode: u }), pressed: a.mode === u })))
      ] };
    }
    if (i === "media_player") {
      const f = e.state === "playing", u = e.state === "off" || e.state === "standby", x = m("vol", t, a.volume_level), C = u ? { act: Ht("media_player", ve(t, Bg) ? "turn_on" : "toggle", t), label: "Turn " + kt(t) + " on" } : e.state === "playing" || e.state === "paused" ? { act: Ht("media_player", "media_play_pause", t), label: (f ? "Pause " : "Play ") + kt(t) } : { act: Ht("media_player", ve(t, Pg) ? "turn_off" : "toggle", t), label: "Turn " + kt(t) + " off" };
      return { on: !u, tone: "blue", art: !u && a.entity_picture ? a.entity_picture : null, button: C, parts: ["playback", "volume"], sections: u ? [] : [
        (ve(t, Du) || ve(t, Eu) || ve(t, Tu) || ve(t, Bu)) && Xe("tfSeg", "Playback", [
          { html: As.prev, aria: "Previous", act: Ht("media_player", "media_previous_track", t), disabled: !ve(t, Du) },
          { html: f ? As.pause : As.play, aria: f ? "Pause" : "Play", act: Ht("media_player", "media_play_pause", t), disabled: !(ve(t, Tu) || ve(t, Bu)) },
          { html: As.next, aria: "Next", act: Ht("media_player", "media_next_track", t), disabled: !ve(t, Eu) }
        ]),
        ve(t, Eg) && x != null && bi("vol", t, x, kt(t) + " volume", Math.round(x * 100) + "%")
      ] };
    }
    if (i === "vacuum") {
      const f = e.state === "cleaning", u = a.rooms || [], x = (S) => u.includes(S) ? u.filter((P) => P !== S) : u.concat(S), C = Ht("vacuum", f ? "pause" : "start", t, no(t) ? { rooms: u } : null);
      return { on: f || e.state === "returning", tone: "blue", button: { act: C, label: (f ? "Pause " : "Start ") + kt(t) }, parts: ["controls", "rooms"], sections: [
        Xe("tfSeg", kt(t), [
          { label: f ? "Pause" : "Start", act: C },
          { label: "Dock", act: Ht("vacuum", "return_to_base", t), disabled: e.state === "docked" },
          { label: "Locate", act: Ht("vacuum", "locate", t) }
        ]),
        no(t) && Xe("tfChips", "Rooms to clean", Ut.rooms.filter((S) => S.id !== "balcony").map((S) => ({ label: S.name, act: Ht("vacuum", "set_rooms", t, { rooms: x(S.name) }), pressed: u.includes(S.name) })))
      ] };
    }
    if (i === "lock") {
      const f = e.state === "locked";
      return { on: !f, tone: "heat", button: { act: Ht("lock", f ? "unlock" : "lock", t), label: (f ? "Unlock " : "Lock ") + kt(t) }, parts: ["controls"], sections: [
        Xe("tfSeg", kt(t), [
          { label: "Lock", act: Ht("lock", "lock", t), pressed: f },
          { label: "Unlock", act: Ht("lock", "unlock", t), pressed: e.state === "unlocked" },
          ve(t, ju) && { label: "Open", act: Ht("lock", "open", t), pressed: e.state === "open" }
        ])
      ] };
    }
    if (i === "alarm_control_panel") {
      const f = e.state === "disarmed";
      return { on: !f, tone: e.state === "triggered" ? "alarm" : "blue", button: { act: Ht("alarm_control_panel", f ? "alarm_arm_away" : "alarm_disarm", t), label: f ? "Arm " + kt(t) + ", away" : "Disarm " + kt(t) }, parts: ["controls"], sections: [
        Xe("tfSeg", kt(t), zu.filter(([, , , u]) => !u || ve(t, u)).map(([u, x, C]) => ({ label: x, act: Ht("alarm_control_panel", C, t), pressed: e.state === u })))
      ] };
    }
    if (i === "valve") {
      const f = e.state === "open";
      return { on: f, tone: "blue", icon: "mdi:sprinkler-variant", button: s("valve", (f ? "Close " : "Open ") + kt(t)), parts: ["controls"], sections: [
        Xe("tfSeg", kt(t), [
          { label: "Open", act: Ht("valve", "open_valve", t), pressed: f },
          { label: "Close", act: Ht("valve", "close_valve", t), pressed: !f }
        ])
      ] };
    }
    if (i === "water_heater") {
      const f = Number(a.temperature), u = a.target_temp_step || 1, x = e.state !== "off";
      return { on: x, tone: "heat", icon: "mdi:water-boiler", button: { act: Ht("water_heater", x ? "turn_off" : "turn_on", t), label: "Turn " + kt(t) + (x ? " off" : " on") }, parts: ["step", "modes"], sections: [
        Number.isFinite(f) && ba("Target temperature", f + " °C", Ht("water_heater", "set_temperature", t, { temperature: f - u }), Ht("water_heater", "set_temperature", t, { temperature: f + u })),
        ((p = a.operation_list) == null ? void 0 : p.length) && Xe("tfSeg", "Mode", a.operation_list.map((C) => ({ label: Yt(C), act: Ht("water_heater", "set_operation_mode", t, { operation_mode: C }), pressed: (a.operation_mode || e.state) === C })))
      ] };
    }
    if (Lr.includes(i)) {
      const f = e.state === "on";
      return { on: f, button: s(i, "Turn " + kt(t) + (f ? " off" : " on")), parts: [], sections: [] };
    }
    return { on: !1, button: { act: "", label: kt(t) }, sections: [] };
  }
  const y = (t) => (Number.isInteger(Number(t)) ? String(Number(t)) : qe(t)) + "°";
  function R(t) {
    var q;
    const e = (D) => t.readings.find((X) => Zt(X).device_class === D), a = e("temperature"), i = e("humidity"), s = (D) => {
      var X;
      return Number((X = k[D]) == null ? void 0 : X.state);
    }, d = (D) => t.actions.filter((X) => D.test(X)), p = t.lights.filter((D) => {
      var X;
      return ((X = k[D]) == null ? void 0 : X.state) === "on";
    }), f = d(/^cover\./), u = f.filter((D) => {
      var X;
      return ((X = k[D]) == null ? void 0 : X.state) !== "closed";
    }), x = [...new Set(f.map((D) => Sc(k[D])))], C = d(/^climate\./)[0], S = d(/^humidifier\./)[0], P = d(/^media_player\./), B = P.find((D) => {
      var X;
      return ((X = k[D]) == null ? void 0 : X.state) === "playing";
    }) || P.find((D) => {
      var X;
      return ((X = k[D]) == null ? void 0 : X.state) === "paused";
    }), F = t.plugs.filter((D) => {
      var X;
      return ((X = k[D]) == null ? void 0 : X.state) === "on";
    }), E = [];
    if (a && Number.isFinite(s(a)) && E.push({ key: "temp", id: a, kind: "reading", icon: ko(a), label: "Temperature", value: qe(s(a)) + "°" }), i && Number.isFinite(s(i)) && E.push({ key: "hum", id: i, kind: "reading", icon: ko(i), label: "Humidity", value: Math.round(s(i)) + "%" }), t.lights.length && E.push({
      key: "lights",
      kind: "control",
      tone: "light",
      icon: ko("", "mdi:lightbulb"),
      label: "Lights",
      value: p.length ? p.length + " of " + t.lights.length + " on" : "All off",
      short: p.length ? p.length + " on" : "Off",
      on: p.length > 0,
      light: p.length ? ui(p[0]) : "",
      acts: t.lights.map((D) => ["light", p.length ? "turn_off" : "turn_on", D]),
      aria: (p.length ? "Turn off" : "Turn on") + " the lights in " + t.name
    }), f.length) {
      const D = x.length === 1 ? Hg[x[0]] : "covers", X = Math.round(f.reduce((H, st) => H + Za(st), 0) / f.length);
      E.push({
        key: "covers",
        kind: "control",
        tone: "blue",
        light: u.length ? po([146, 107, 199]) : "",
        icon: ko("", ((q = Ou[x[0]]) == null ? void 0 : q[u.length ? 0 : 1]) || "mdi:window-shutter"),
        label: Yt(D),
        value: X <= 0 ? "Closed" : X >= 100 ? "Open" : X + "% open",
        short: X <= 0 ? "Closed" : X + "%",
        on: u.length > 0,
        acts: f.map((H) => ["cover", u.length ? "close_cover" : "open_cover", H]),
        aria: (u.length ? "Close the " : "Open the ") + D + " in " + t.name
      });
    }
    if (C) {
      const D = Zt(C), X = k[C].state === "off";
      E.push({
        key: "climate",
        kind: "control",
        tone: D.hvac_action === "cooling" ? "cool" : "heat",
        light: Do(C) ? po(Do(C)) : "",
        icon: ko(C),
        label: kt(C),
        value: X ? "Off" : Yt(D.hvac_action || k[C].state) + " · " + y(D.temperature),
        short: X ? "Off" : y(D.temperature),
        on: !X,
        acts: [["climate", "toggle", C]],
        aria: "Turn " + kt(C) + (X ? " on" : " off")
      });
    }
    if (S) {
      const D = k[S].state === "on";
      E.push({
        key: "humidifier",
        kind: "control",
        tone: "blue",
        light: D ? po([33, 150, 243]) : "",
        icon: ko("", "mdi:air-humidifier"),
        label: kt(S),
        value: D ? "On · " + Zt(S).humidity + "%" : "Off",
        short: D ? Zt(S).humidity + "%" : "Off",
        on: D,
        acts: [["humidifier", "toggle", S]],
        aria: "Turn " + kt(S) + (D ? " off" : " on")
      });
    }
    if (P.length) {
      const D = B || P[0], X = k[D], H = X.state === "playing";
      E.push({
        key: "media",
        kind: "control",
        tone: "blue",
        light: Do(D) ? po(Do(D)) : "",
        icon: ko(D),
        label: kt(D),
        value: Ie(D),
        short: H ? "Playing" : X.state === "paused" ? "Paused" : Yt(X.state),
        on: H,
        acts: [["media_player", X.state === "playing" || X.state === "paused" ? "media_play_pause" : "toggle", D]],
        aria: (H ? "Pause " : "Play ") + kt(D)
      });
    }
    return t.plugs.length && E.push({
      key: "plugs",
      kind: "control",
      tone: "blue",
      light: F.length ? po([255, 193, 7]) : "",
      icon: ko("", "mdi:power-plug"),
      label: "Plugs",
      value: F.length ? F.length + " of " + t.plugs.length + " on" : "All off",
      short: F.length ? F.length + " on" : "Off",
      on: F.length > 0,
      acts: t.plugs.map((D) => ["switch", F.length ? "turn_off" : "turn_on", D]),
      aria: (F.length ? "Turn off" : "Turn on") + " the plugs in " + t.name
    }), t.alerts.forEach((D) => E.push(Zt(D).device_class === "moisture" ? { key: "alert:" + D, kind: "alert", icon: ko(D), label: "Water leak" } : { key: "note:" + D, kind: "note", icon: ko(D), label: kt(D) + " " + Ie(D).toLowerCase() })), E;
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
  function Z(t, e, a = !1) {
    const i = e.find((f) => f.key === "lights"), s = !!(i != null && i.on), d = "", p = '<span class="tfAreaGlyph"' + ye("area:" + t.id, t.icon || "mdi:texture-box", t.name) + "></span>";
    return a || !i ? '<span class="tfIcon tfAreaIcon' + (s ? " on" : "") + '"' + d + ' aria-hidden="true">' + p + "</span>" : '<button class="tfIcon tfAreaIcon' + (s ? " on" : "") + '" type="button"' + d + ' data-acts="' + gi(i.acts) + '" aria-label="' + V(i.aria) + '" aria-pressed="' + s + '">' + p + "</button>";
  }
  const J = (t) => {
    var a, i, s;
    const e = (s = (i = (a = r()) == null ? void 0 : a.entities) == null ? void 0 : i[t]) == null ? void 0 : s.device_id;
    return e ? "/config/devices/device/" + e : null;
  }, $ = (t, e) => {
    const a = J(t), i = kt(t);
    return '<button class="tfRoomReading hcDown" type="button" ' + (a ? 'data-path="' + V(a) + '"' : 'data-more="' + V(t) + '"') + ' title="' + V(i) + ' is unavailable" aria-label="' + V(i + " is unavailable. " + (a ? "Open its device page" : "More info")) + '"><span class="tfRoomBig">' + Dc + "</span>" + (e ? '<span class="tfRoomSub">' + V(e) + "</span>" : "") + "</button>";
  }, et = (t) => t.readings.find((e) => Zt(e).device_class === "temperature") || [...t.readings, ...t.solar, ...t.openings, ...t.actions, ...t.plugs].find((e) => k[e]) || null, it = (t, e) => {
    const a = kt(e);
    return a.toLowerCase().startsWith(t.name.toLowerCase() + " ") ? Yt(a.slice(t.name.length + 1)) : a;
  };
  function vt(t) {
    const e = k[t], a = Zt(t), i = t.split(".")[0], s = Number(e.state);
    if (e.state === "unavailable") return { text: "", down: !0 };
    if (i === "sensor" && Number.isFinite(s)) {
      if (a.device_class === "temperature") return { text: y(s) };
      const d = a.unit_of_measurement || "";
      return d === "%" ? { text: Math.round(s) + "%" } : { text: qe(s, Number.isInteger(s) ? 0 : 1), unit: d };
    }
    if (i === "climate" && (a.current_temperature ?? a.temperature) != null) return { text: y(a.current_temperature ?? a.temperature) };
    if (i === "light") return { text: e.state !== "on" ? "Off" : Bo(t) ? Ua(e) + "%" : "On" };
    if (i === "cover") {
      const d = Za(t);
      return { text: d <= 0 ? "Closed" : d >= 100 ? "Open" : d + "%" };
    }
    return i === "humidifier" ? { text: e.state === "on" ? a.humidity + "%" : "Off" } : i === "media_player" ? { text: e.state === "playing" ? "Playing" : e.state === "paused" ? "Paused" : Yt(e.state) } : { text: Ie(t) };
  }
  const It = (t, e, a) => {
    const i = a.find((f) => f.key === "temp"), s = a.find((f) => f.key === "hum"), d = Zt(e), p = k[e].state === "off";
    return e.startsWith("climate.") ? [it(t, e), p ? "Off" : Yt(d.hvac_action || k[e].state) + (d.temperature != null ? " · " + y(d.temperature) : ""), s && s.value].filter(Boolean).join(" · ") : [!(i && i.id === e) && it(t, e), i && i.id !== e && i.value, s && s.id !== e && s.value + (i ? "" : " humidity")].filter(Boolean).join(" · ");
  };
  function Rt(t) {
    const e = t.id === gt, a = R(t), i = et(t), s = i && vt(i), d = [...a.filter((p) => p.kind === "control"), ...a.filter((p) => p.kind !== "control" && p.kind !== "reading")].slice(0, 4);
    return '<article class="hcAreaPanel tfAreaPanel' + (e ? " active" : "") + '" data-area="' + V(t.id) + '" tabindex="0" aria-expanded="' + e + '" aria-label="' + V(t.name) + '"><div class="panelExpanded"' + (e ? "" : " inert") + ">" + le(t, null, ' data-cols="2" data-rows="' + Wn("areas") + '"') + '</div><div class="panelCollapsed tfACollapsed"><div class="tfACTop">' + Z(t, a, !0) + '<span class="tfACName">' + V(t.name) + '</span></div><span class="tfACMain">' + (s ? s.down ? Dc : V(s.text + (s.unit ? " " + s.unit : "")) : "") + '</span><span class="tfACTiles" aria-hidden="true">' + d.map((p) => '<span class="tfACTile"><span class="tfIcon' + (p.kind === "alert" ? " alert" : "") + '"' + (p.on && p.light ? ' data-light style="' + p.light + '"' : "") + ">" + p.icon + "</span></span>").join("") + "</span></div></article>";
  }
  let Ct = [];
  const zt = (t) => {
    const e = Mt.areaOrder || [], a = (i) => {
      const s = e.indexOf(i.id);
      return s < 0 ? e.length + t.indexOf(i) : s;
    };
    return [...t].sort((i, s) => a(i) - a(s));
  }, Pt = () => {
    var e;
    const t = new Set(((e = Mt.dash) == null ? void 0 : e.areasOff) || []);
    return zt(Ct).filter((a) => !t.has(a.id));
  }, ft = po([255, 162, 75]), Wt = (t) => {
    const e = t.id === gt;
    return '<button class="tfIcon tfAreaPick' + (e ? " on" : "") + '" type="button" data-area-pick="' + V(t.id) + '"' + (e ? ' data-light style="' + ft + '"' : "") + ' aria-label="' + V(t.name) + '" aria-pressed="' + e + '"><span class="tfAreaGlyph"' + ye("area:" + t.id, t.icon || "mdi:texture-box", t.name) + "></span></button>";
  }, Vt = (t) => {
    var i;
    const e = Pt();
    e.some((s) => s.id === gt) || (gt = ((i = e[0]) == null ? void 0 : i.id) || null);
    const a = e.find((s) => s.id === gt);
    return '<div class="tfAreas" data-tf data-k="areas" style="order:' + t + '"><section class="hcAreaGallery tfAreaGallery" aria-label="Areas">' + e.map(Rt).join("") + '</section><div class="tfAreaPhone"><div class="tfAreaStage">' + (a ? le(a, null, ' data-cols="2" data-rows="' + Wn("areas") + '"') : "") + '</div><div class="tfAreaPicks" role="group" aria-label="Areas">' + e.map(Wt).join("") + "</div></div></div>";
  }, we = (t) => t.startsWith("room:"), Et = (t) => Ct.find((e) => "room:" + e.id === t);
  function le(t, e, a = "") {
    const i = R(t), s = et(t), d = s && vt(s), p = s ? It(t, s, i) : "", f = d ? d.text + (d.unit ? " " + d.unit : "") : "", u = (D) => {
      const X = G(t, D.key);
      return X.length === 1 ? X[0] : "group:" + t.id + ":" + D.key;
    }, x = i.filter((D) => D.kind === "control").slice(0, 4), C = (D) => D.on && D.light ? ' data-light style="' + D.light + '"' : "", S = (D) => '<button class="tfIcon' + (D.on ? " on" : "") + '" type="button" data-tone="' + D.tone + '"' + C(D) + ' data-acts="' + gi(D.acts) + '" aria-label="' + V(D.aria) + '" aria-pressed="' + D.on + '">' + D.icon + "</button>", P = (D) => '<button class="tfIcon' + (D.on ? " on" : "") + '" type="button" data-tone="' + D.tone + '"' + C(D) + ' data-more="' + V(u(D)) + '" aria-label="' + V(t.name + " " + D.label.toLowerCase() + ", " + D.value + ". Open") + '">' + D.icon + "</button>", B = x.map(P), F = x.map((D) => '<div class="tfRoomDev' + (D.on ? " on" : "") + '" data-more="' + V(u(D)) + '">' + (D.acts ? S(D) : P(D)) + '<button class="tfName tfRoomDevName" type="button" data-more="' + V(u(D)) + '" aria-label="' + V(t.name + " " + D.label.toLowerCase() + ", " + D.value + ". Open") + '"><span class="activityRowName">' + V(D.label) + '</span><span class="activityRowMeta">' + V(D.value) + "</span></button></div>"), E = '<span class="tfAreaGlyph"' + ye("area:" + t.id, t.icon || "mdi:texture-box", t.name) + "></span>", q = '<button class="tfIcon tfIconOpen tfRoomIcon" type="button" data-go="' + V(t.id) + '" aria-label="Open ' + V(t.name) + '">' + E + "</button>";
    return '<div class="tfAction tfRoomTile"' + (e ? ' data-k="' + V(e) + '"' : "") + a + ' data-go="' + V(t.id) + '"><div class="tfActionHead">' + q + '<button class="tfName" type="button" data-go="' + V(t.id) + '" aria-label="Open ' + V(t.name) + '"><span class="activityRowName">' + V(t.name) + "</span>" + (f || p || d != null && d.down ? '<span class="activityRowMeta">' + (f || d != null && d.down ? '<span class="tfRoomInline">' + (d != null && d.down ? Dc : V(f)) + (p ? " · " : "") + "</span>" : "") + V(p) + "</span>" : "") + "</button></div>" + // the reading opens its more-info (the thermometer's, say); unavailable, the device's page
    (d != null && d.down ? $(s, p) : f ? '<button class="tfRoomReading" type="button" data-more="' + V(s) + '" aria-label="' + V(kt(s) + ", " + Ie(s) + ". More info") + '"><span class="tfRoomBig">' + V(f) + "</span>" + (p ? '<span class="tfRoomSub">' + V(p) + "</span>" : "") + "</button>" : "") + (B.length ? '<div class="tfRoomDevices">' + B.join("") + '</div><div class="tfRoomHeads">' + F.join("") + "</div>" : "") + "</div>";
  }
  const me = () => [
    { key: "home", name: "Home", ids: Ut.homeVacuums },
    ...Ut.rooms.map((t) => ({ key: "room:" + t.id, name: t.name, room: t, ids: t.actions }))
  ], Qe = (t, e, a) => t + " " + (t === 1 ? e : a), Le = () => (Mt.favourites ?? Dn.favorite_entities ?? []).filter((t) => k[t]);
  function Kr() {
    if (!li) {
      const e = Object.entries(En).sort((i, s) => s[1] - i[1]).map(([i]) => i), a = Ut.rooms.flatMap((i) => i.actions);
      li = [.../* @__PURE__ */ new Set([...Rr, ...e, ...a.filter((i) => w(i).on), ...a])];
    }
    const t = Le();
    return li.filter((e) => k[e] && k[e].state !== "unavailable" && !t.includes(e));
  }
  let xi = !1;
  const lr = 6;
  function ae() {
    if (!xi || Mt.favSeeded || !Ut.rooms.length || v) return;
    const t = (a) => Object.keys(k).find((i) => no(i) && a(i)), e = [t((a) => a.startsWith("climate.")), t((a) => a.startsWith("cover.") && /curtain/.test(a)), t((a) => a.startsWith("valve.")), Ut.security.locks[0]];
    Mt = { ...Mt, favourites: [.../* @__PURE__ */ new Set([...Mt.favourites ?? Dn.favorite_entities ?? [], ...e.filter(Boolean)])].slice(0, lr), favSeeded: !0 }, Ra();
  }
  const wa = () => Mt.suggest ?? !Dn.hide_suggested_entities;
  function fn() {
    const t = new Set(v ? [] : Mt.favHidden || []), e = Le().filter((s) => !t.has(s)), a = wa() ? Kr().filter((s) => !t.has(s) && nl(s)) : [], i = Math.max(lr, e.length);
    return [...e, ...a].slice(0, v && !ls() ? i : Math.min(Gg, i));
  }
  const ki = (t) => {
    const e = Le().includes(t);
    return '<button class="tfStar" type="button" data-star="' + V(t) + '" aria-pressed="' + e + '" aria-label="Favourite: ' + V(kt(t)) + '">' + jg(e) + "</button>";
  };
  function qn(t, { area: e = !1, star: a = !1, plain: i = !1, say: s = null, alert: d = !1 } = {}) {
    var F, E, q, D, X, H;
    const p = i && ((X = (F = r()) == null ? void 0 : F.devices) == null ? void 0 : X[(D = (q = (E = r()) == null ? void 0 : E.entities) == null ? void 0 : q[t]) == null ? void 0 : D.device_id]), f = p && (p.name_by_user || p.name) || kt(t), u = t.split(".")[0], x = !i && Ni.includes(u) ? w(t) : null, C = x ? x.on : ["on", "open", "playing"].includes((H = k[t]) == null ? void 0 : H.state), S = i ? null : x ? x.button : Lr.includes(u) ? { act: Ht(u, "toggle", t), label: "Turn " + kt(t) + (C ? " off" : " on") } : u === "scene" || u === "script" ? { act: Ht(u, "turn_on", t), label: "Run " + kt(t) } : null, P = (s ?? Ie(t)) + (e && Se.get(t) ? " · " + Se.get(t) : ""), B = (x == null ? void 0 : x.icon) || Oa(t);
    return '<div class="activityRow' + (S ? " tfPlug" : "") + (C ? " on" : "") + (a ? " tfPick" : "") + (d ? " alert" : "") + '" data-k="' + V((e ? "fav:" : "row:") + t) + '" data-tone="' + (u === "light" ? "light" : (x == null ? void 0 : x.tone) || "blue") + '"' + Eo(t) + ">" + (S && !a ? '<button class="tfIcon" type="button" data-act="' + S.act + '" aria-label="' + V(S.label) + '"' + ye(t, B) + "></button>" : '<div class="tfIcon" aria-hidden="true"' + ye(t, B) + "></div>") + '<button class="tfName" type="button" data-more="' + V(t) + '" aria-label="' + V(f + ", " + P + ". More info") + '"><span class="activityRowName">' + V(f) + '</span><span class="activityRowMeta">' + V(P) + "</span></button>" + (a ? ki(t) : "") + "</div>";
  }
  const mn = () => {
    var t;
    return k[(t = Mt.sources) == null ? void 0 : t.weather] ? Mt.sources.weather : k["weather.forecast_home"] ? "weather.forecast_home" : Object.keys(k).find((e) => e.startsWith("weather."));
  };
  function Mi() {
    var a;
    const t = (i) => Object.keys(k).filter((s) => s.startsWith("binary_sensor.") && i.includes(Zt(s).device_class));
    return ((a = ji.alert_entities) != null && a.length ? ji.alert_entities : [...t(["moisture", "smoke", "gas"]).map((i) => ({ entity: i, severity: "alert" })), ...t(Ds).map((i) => ({ entity: i, severity: "warning" }))]).filter((i) => k[i.entity]).map((i) => ({ ...i, on: ["on", "open", "unlocked", "triggered", "problem"].includes(k[i.entity].state) }));
  }
  function va() {
    const t = Object.keys(Ar), e = /* @__PURE__ */ new Set(), a = [];
    (Dn.shortcuts || []).forEach((d) => {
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
    var q;
    const t = ((q = r()) == null ? void 0 : q.entities) || {}, e = (D) => Zt(D).device_class, a = Object.keys(k).filter((D) => D.startsWith("sensor.") && e(D) === "battery" || D.startsWith("binary_sensor.") && ["battery", "problem"].includes(e(D))), i = Ut.rooms.flatMap((D) => D.plants.map((X) => X.id));
    if (!a.length && !i.length) return null;
    const s = (D) => {
      var H;
      const X = (H = t[D]) == null ? void 0 : H.device_id;
      return !!X && Object.keys(k).some((st) => {
        var Tt;
        return st.startsWith("binary_sensor.") && ((Tt = t[st]) == null ? void 0 : Tt.device_id) === X && e(st) === "battery_charging" && k[st].state === "on";
      });
    }, d = (D) => D.startsWith("vacuum.") ? Zt(D).battery_level <= 20 && k[D].state !== "docked" : D.startsWith("binary_sensor.") ? e(D) === "battery" && k[D].state === "on" : parseFloat(k[D].state) <= 20 && !s(D), p = [...a, ...Ut.vacuums].filter((D) => k[D] && d(D)), f = [...a.filter((D) => e(D) === "problem" && k[D].state === "on"), ...i.filter((D) => {
      var X;
      return ((X = k[D]) == null ? void 0 : X.state) === "problem";
    })], u = a.filter((D) => k[D].state === "unavailable"), x = [.../* @__PURE__ */ new Set([...p, ...f, ...u])], C = (D) => {
      const X = parseFloat(k[D].state);
      return e(D) === "battery" && Number.isFinite(X) ? X : 101;
    }, S = [...i, ...Ut.vacuums, ...[...a].sort((D, X) => C(D) - C(X))].filter((D) => k[D] && !x.includes(D)), P = /* @__PURE__ */ new Map();
    S.forEach((D) => {
      var H;
      const X = ((H = Ut.areaOf) == null ? void 0 : H.call(Ut, D)) || "";
      P.set(X, [...P.get(X) || [], D]);
    });
    const B = (D) => {
      const X = Ut.rooms.findIndex((H) => H.id === D);
      return D === "" ? 1 / 0 : X < 0 ? Ut.rooms.length : X;
    }, F = [...P.keys()].sort((D, X) => B(D) - B(X)), E = (D) => {
      var X, H, st, Tt;
      return ((X = Ut.rooms.find((lt) => lt.id === D)) == null ? void 0 : X.name) || ((Tt = (st = (H = r()) == null ? void 0 : H.areas) == null ? void 0 : st[D]) == null ? void 0 : Tt.name) || D;
    };
    return {
      value: [p.length && Qe(p.length, "low battery", "low batteries"), f.length && Qe(f.length, "problem", "problems"), u.length && Qe(u.length, "unavailable device", "unavailable devices")].filter(Boolean).join(", ") || "All good",
      plain: !0,
      groups: [{ name: "Needs attention", ids: x, alert: !0 }, ...F.map((D) => ({ name: D ? E(D) : F.length > 1 ? "Other devices" : "Devices", ids: P.get(D) }))].filter((D) => D.ids.length)
    };
  }
  const Xs = () => v ? Mt.home || {} : Mt, Js = (t) => Nu.includes(t) ? (Xs().shownSums || []).includes(t) : !(Xs().hiddenSums || []).includes(t);
  function Oh(t, e, a) {
    const i = t.flatMap((P) => a(P, /^cover\./)), s = i.filter((P) => {
      var B;
      return ["open", "opening"].includes((B = k[P]) == null ? void 0 : B.state);
    }).length, d = Object.keys(k).filter((P) => P.startsWith("person.")), p = d.filter((P) => {
      var B;
      return ((B = k[P]) == null ? void 0 : B.state) === "home";
    }).length, f = Ut.security.openings.filter((P) => k[P]), u = f.filter((P) => k[P].state === "on").length, x = Object.keys(k).filter((P) => P.startsWith("binary_sensor.") && Zt(P).device_class === "moisture"), C = x.filter((P) => k[P].state === "on").length, S = Ut.vacuums.filter((P) => k[P]);
    return {
      covers: i.length && { value: s ? s + " open" : "All closed", groups: e((P) => a(P, /^cover\./)) },
      people: d.length && { value: p ? p + " home" : "Nobody home", groups: [{ name: "People", ids: d }] },
      openings: f.length && { value: u ? u + " open" : "All closed", groups: [{ name: "Doors and windows", ids: f }] },
      leaks: x.length && { value: C ? Qe(C, "leak", "leaks") : "All dry", groups: [{ name: "Leak sensors", ids: x }] },
      vacuum: S.length && { value: Yt(k[S[0]].state), groups: [{ name: "Vacuum", ids: S }] }
    };
  }
  function Xr(t = !1) {
    var Bt;
    const e = Ut.rooms, a = Ut.security, i = (wt, Lt) => wt.actions.filter((Ot) => Lt.test(Ot)), s = (wt) => e.map((Lt) => ({ name: Lt.name, ids: wt(Lt) })).filter((Lt) => Lt.ids.length), d = e.flatMap((wt) => wt.lights), p = d.filter((wt) => {
      var Lt;
      return ((Lt = k[wt]) == null ? void 0 : Lt.state) === "on";
    }).length, f = e.map((wt) => wt.readings.find((Lt) => Zt(Lt).device_class === "temperature")).filter(Boolean).map((wt) => Number(k[wt].state)).filter(Number.isFinite), [u, x] = [qe(Math.min(...f)), qe(Math.max(...f))], C = e.flatMap((wt) => i(wt, /^media_player\./)), S = C.filter((wt) => {
      var Lt;
      return ((Lt = k[wt]) == null ? void 0 : Lt.state) === "playing";
    }).length, P = Mi(), B = P.filter((wt) => wt.severity === "warning" && wt.on).length, F = a.locks.filter((wt) => {
      var Lt;
      return ["unlocked", "jammed", "open"].includes((Lt = k[wt]) == null ? void 0 : Lt.state);
    }).length, E = a.alarms.filter((wt) => {
      var Lt;
      return ((Lt = k[wt]) == null ? void 0 : Lt.state) === "disarmed";
    }).length, q = B ? Qe(B, "warning", "warnings") : null, D = F ? F + " unlocked" : E ? E + " disarmed" : q ? null : "All secure", X = Hh(), H = e.flatMap((wt) => wt.solar), st = H.find((wt) => wt.endsWith("_power")), Tt = {
      light: d.length && { value: p ? p + " on" : "All off", groups: s((wt) => wt.lights) },
      climate: f.length && { value: u === x ? u + "°" : u + " - " + x + "°", groups: s((wt) => [...wt.readings.filter((Lt) => ["temperature", "humidity"].includes(Zt(Lt).device_class)), ...i(wt, /^(climate|humidifier)\./)]) },
      security: (a.alarms.length || a.locks.length) && { value: [q, D].filter(Boolean).join(", "), groups: [{ name: "Alarm and locks", ids: [...a.alarms, ...a.locks] }, { name: "Doors and windows", ids: a.openings }].filter((wt) => wt.ids.length) },
      media_players: C.length && { value: S ? S + " playing" : "No media playing", groups: s((wt) => i(wt, /^media_player\./)) },
      maintenance: X,
      energy: Ut.grid && { value: Po(Number(((Bt = k[st]) == null ? void 0 : Bt.state) || 0) * 1e3 + Number(k[Ut.grid].state)) + " now", groups: [{ name: "Energy", ids: [...H, Ut.grid] }] },
      ...Oh(e, s, i)
    }, lt = [], pt = P.filter((wt) => wt.severity !== "warning" && wt.on);
    return pt.length && lt.push({ key: "alerts", name: "Alerts", icon: "mdi:alarm-plus", colour: "#f44336", value: Qe(pt.length, "active alert", "active alerts"), groups: [{ name: "Active", ids: pt.map((wt) => wt.entity) }] }), va().forEach((wt) => {
      wt.type !== "summary" ? lt.push({ key: "path:" + wt.path, name: wt.label || wt.path, icon: wt.icon || "mdi:link-variant", colour: "", value: "" }) : !wt.hidden && Tt[wt.key] && (t || Js(wt.key)) && lt.push({ key: wt.key, ...Ar[wt.key], ...Tt[wt.key] });
    }), lt;
  }
  const Nh = (t) => '<div class="activityRow tap tfSum" role="button" tabindex="0" data-summary="' + V(t.key) + '" data-k="sum:' + V(t.key) + '" aria-label="' + V(t.name + (t.value ? ", " + t.value : "")) + '"' + (t.key === "alerts" ? ' style="--sum:' + t.colour + ';--sum-ink:#ffffff"' : t.key === "climate" ? ' style="' + Vr() + '"' : t.colour && Ya(t.colour) ? ' style="' + Ya(t.colour).slice(1) + '"' : "") + ">" + (t.key === "climate" ? Us : "") + '<div class="tfIcon" aria-hidden="true"' + ye(t.id || "", t.icon, t.name) + '></div><div><div class="activityRowName">' + V(t.name) + "</div>" + (t.value ? '<div class="activityRowMeta">' + V(t.value) + "</div>" : "") + "</div></div>";
  function zc(t) {
    const e = Le();
    Mt = { ...Mt, favourites: e.includes(t) ? e.filter((a) => a !== t) : [...e, t], favHidden: (Mt.favHidden || []).filter((a) => a !== t) }, Ra(), Re();
  }
  function Gc(t) {
    document.querySelector("home-assistant") && (window.history.pushState(null, "", t), window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: !1 } })));
  }
  function $c(t, e) {
    if (t.startsWith("path:")) {
      Gc(t.slice(5));
      return;
    }
    hs("summary:" + t, e);
  }
  async function Ih() {
    const t = (p) => Promise.resolve().then(() => U(p)).catch(() => null), [e, a, i, s] = await Promise.all([
      t({ type: "frontend/get_user_data", key: Iu }),
      t({ type: "frontend/get_system_data", key: "home" }),
      t({ type: "frontend/get_system_data", key: "security" }),
      t({ type: "usage_prediction/common_control" })
    ]), d = (e == null ? void 0 : e.value) || {};
    Mt = { favourites: d.favourites ?? null, sources: d.sources, hiddenSums: d.hiddenSums, shownSums: d.shownSums, home: d.home, dash: d.dash, named: d.named, favHidden: d.favHidden, suggest: d.suggest, favSeeded: d.favSeeded, favsTitle: d.favsTitle, areaOrder: d.areaOrder }, Dn = (a == null ? void 0 : a.value) || {}, ji = (i == null ? void 0 : i.value) || {}, Rr = Array.isArray(s == null ? void 0 : s.entities) ? s.entities : [], li = null, Object.keys(k).length && Re(), Fh(), xi = !0, ae();
  }
  const Uc = "HomeCore";
  async function Fh() {
    var i, s, d;
    const t = location.pathname.split("/")[1], e = Mt.named || [];
    if (!((s = (i = r()) == null ? void 0 : i.user) != null && s.is_admin) || !t || e.includes(t)) return;
    const a = () => {
      Mt = { ...Mt, named: [...e, t] }, Ra();
    };
    try {
      const p = (d = await U({ type: "lovelace/dashboards/list" })) == null ? void 0 : d.find((x) => x.url_path === t);
      if (!p || p.mode === "yaml") return;
      if (p.title === Uc) {
        a();
        return;
      }
      const f = await U({ type: "lovelace/config", url_path: t }), u = ((f == null ? void 0 : f.views) || []).flatMap((x) => [...x.cards || [], ...(x.sections || []).flatMap((C) => C.cards || [])]);
      if (!u.length || !u.every((x) => (x == null ? void 0 : x.type) === "custom:homecore-card" && !x.page)) return;
      await U({ type: "lovelace/dashboards/update", dashboard_id: p.id, title: Uc }), a();
    } catch {
    }
  }
  let cr = null, Qs = 0, tl = !1;
  const Yc = (t) => {
    const e = t.split(".")[0], a = Zt(t).device_class;
    return zg.includes(e) && (e !== "binary_sensor" || Ds.includes(a) || !!$u[a]);
  }, el = (t) => t.startsWith("binary_sensor.") ? $u[Zt(t).device_class] : null;
  async function qh() {
    var t;
    if (!(tl || Date.now() - Qs < 30 * 1e3)) {
      tl = !0, Qs = Date.now();
      try {
        const e = Object.keys(((t = r()) == null ? void 0 : t.states) || {}).filter(Yc), a = e.length ? await U({ type: "logbook/get_events", start_time: new Date(Date.now() - 24 * 3600 * 1e3).toISOString(), end_time: (/* @__PURE__ */ new Date()).toISOString(), entity_ids: e }) : null;
        cr = Array.isArray(a) ? a.filter((i) => i.entity_id && i.state != null && i.when) : null;
      } catch {
        cr = null;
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
    [...cr || []].sort((s, d) => s.when - d.when).forEach(a);
    const i = cr ? Qs / 1e3 - 5 : 0;
    return Object.keys(k).forEach((s) => {
      var f;
      const d = k[s], p = d.last_changed ? Date.parse(d.last_changed) / 1e3 : 0;
      p > i && a({ entity_id: s, state: d.state, when: p, context_user_id: (f = d.context) == null ? void 0 : f.user_id });
    }), [...t.values(), ...e.values()].sort((s, d) => d.when - s.when).slice(0, $g);
  }
  function Vh(t) {
    var i;
    const e = t.context_user_id && Object.keys(k).find((s) => s.startsWith("person.") && Zt(s).user_id === t.context_user_id);
    if (e) return kt(e);
    const a = (i = r()) == null ? void 0 : i.user;
    return a && t.context_user_id === a.id ? a.name : ["automation", "script"].includes(t.context_domain) || t.context_event_type === "automation_triggered" ? t.context_name || "Home Assistant" : "";
  }
  function jh(t) {
    const e = t.entity_id.split(".")[0], a = String(t.state);
    return e === "lock" ? { locked: "locked", unlocked: "unlocked", open: "opened", jammed: "jammed", locking: "locking", unlocking: "unlocking" }[a] || Yt(a).toLowerCase() : e === "cover" || e === "valve" ? { open: "opened", closed: "closed", opening: "opening", closing: "closing" }[a] || Yt(a).toLowerCase() : e === "binary_sensor" ? a === "on" ? "opened" : "closed" : e === "climate" ? a === "off" ? "turned off" : "set to " + Yt(a).toLowerCase() : e === "media_player" ? { playing: "started playing", paused: "paused", idle: "stopped", off: "turned off", standby: "turned off", on: "turned on" }[a] || Yt(a).toLowerCase() : e === "alarm_control_panel" ? (Gu[a] || Yt(a)).toLowerCase() : e === "vacuum" ? { cleaning: "started cleaning", docked: "docked", returning: "went home", paused: "paused", idle: "stopped" }[a] || Yt(a).toLowerCase() : a === "on" ? "turned on" : a === "off" ? "turned off" : Yt(a).toLowerCase();
  }
  function zh(t) {
    const e = t.entity_id, a = t.alarm && el(e), i = kt(e) + " " + (a ? a[0] : jh(t)), s = a ? uo(t.when * 1e3) + (t.cleared ? " · " + a[1] + " since " + uo(t.cleared * 1e3) : "") : [Vh(t), uo(t.when * 1e3)].filter(Boolean).join(" · ");
    return '<div class="activityRow' + (a ? " alert" : "") + '"><div class="tfIcon' + (a ? " alert" : "") + '" aria-hidden="true"' + ye(e, Oa(e)) + '></div><button class="tfName" type="button" data-more="' + V(e) + '" data-at="' + Math.round(t.when * 1e3) + '" aria-label="' + V(i + ", " + s + ". More info") + '"><span class="activityRowName">' + V(i) + '</span><span class="activityRowMeta">' + V(s) + "</span></button></div>";
  }
  let Qa = null, Zc = 0;
  const Gh = [["electricity", "Electricity", 4.3, "kWh"], ["solar", "Solar", 2.3, "kWh"], ["gas", "Gas", 0.21, "m³"], ["water", "Water", 0.2, "m³"]];
  async function Kc() {
    var e;
    if (Date.now() - Zc < 5 * 60 * 1e3) return;
    Zc = Date.now();
    const t = [];
    try {
      const a = ((e = await U({ type: "energy/get_prefs" })) == null ? void 0 : e.energy_sources) || [], i = (s) => a.filter((d) => d.type === s).flatMap((d) => s === "grid" ? (d.flow_from || []).map((p) => p.stat_energy_from) : [d.stat_energy_from]).filter(Boolean);
      for (const [s, d, p] of [["electricity", "Electricity", i("grid")], ["solar", "Solar", i("solar")], ["gas", "Gas", i("gas")], ["water", "Water", i("water")]]) {
        if (!p.length) continue;
        const f = await Promise.all(p.map((u) => Promise.resolve(U({ type: "recorder/statistic_during_period", statistic_id: u, calendar: { period: "day" }, types: ["change"] })).then((x) => Number(x == null ? void 0 : x.change) || 0, () => 0)));
        t.push({ key: s, name: d, id: p[0], ids: p, value: f.reduce((u, x) => u + x, 0), unit: Zt(p[0]).unit_of_measurement || (s === "gas" || s === "water" ? "m³" : "kWh") });
      }
    } catch {
    }
    Qa = t, Re();
  }
  let Si = null, Xc = [];
  function al() {
    var d;
    const t = Xc = Qa != null && Qa.length ? Qa : Gh.map(([p, f, u, x]) => {
      if (p === "solar") {
        const S = Object.keys(k).find((P) => P.endsWith("_solar_today") && !P.includes("made_up_energy"));
        S && Number.isFinite(Number(k[S].state)) && (u = Number(k[S].state));
      }
      const C = "sensor.made_up_energy_" + p;
      return k[C] = { entity_id: C, state: String(u), last_changed: (/* @__PURE__ */ new Date()).toISOString(), attributes: { friendly_name: f + " today", unit_of_measurement: x, state_class: "total_increasing" } }, { key: p, name: f, id: C, value: u, unit: x };
    });
    St.clear(), t.some((p) => p.id === Si) || (Si = t[0].id);
    const e = t.map((p) => {
      const f = Number(p.value).toLocaleString(void 0, { maximumFractionDigits: p.value < 10 ? 2 : 1 }) + " " + p.unit, u = Ug[p.key], x = p.id === Si;
      return St.set(p.id, { name: p.name, text: f, icon: u }), '<div class="activityRow tap' + (x ? " picked" : "") + '" role="button" tabindex="0" data-energy-pick="' + V(p.id) + '" aria-pressed="' + x + '" aria-label="' + V(p.name + ", " + f) + '. Show its day in the graph"><div class="tfIcon" aria-hidden="true"' + ye("", u, p.name) + '></div><div><div class="activityRowName">' + V(p.name) + '</div><div class="activityRowMeta">' + V(f) + "</div></div></div>";
    }), a = t.find((p) => p.id === Si), i = (((d = pe().opts.energy) == null ? void 0 : d.graph) || "above") === "below", s = '<div class="tfCardGraph tfDashGraph"><svg class="tfGraph" data-graph="' + V(a.id) + '" role="img" aria-label="' + V(a.name) + ', last 24 hours"></svg></div>';
    return dn("dash:energy", 0, "Energy today", e, s, Xr().some((p) => p.key === "energy") ? "summary:energy" : null, "tfDashCard tfDash-energy" + (i ? "" : " graphAbove"));
  }
  function Jc(t) {
    const e = M.querySelector(".tfDash-energy"), a = e == null ? void 0 : e.querySelector(".tfDashGraph svg");
    !a || t === Si || (Si = t, e.querySelectorAll("[data-energy-pick]").forEach((i) => {
      const s = i.dataset.energyPick === t;
      i.classList.toggle("picked", s), i.setAttribute("aria-pressed", String(s));
    }), a.dataset.graph = t, a.dataset.drawn = "", _a.set("dash:energy", al()), Vd(!0));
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
      const f = await U({ type: "recorder/statistics_during_period", start_time: new Date(a).toISOString(), end_time: e.toISOString(), statistic_ids: t.ids, period: "hour", types: ["change"] });
      t.ids.forEach((C) => ((f == null ? void 0 : f[C]) || []).forEach((S) => {
        const P = typeof S.start == "number" ? S.start : Date.parse(S.start), B = new Date(P).getHours();
        P >= a && B < i && (d[B] += Number(S.change) || 0);
      }));
      const u = new Date(e).setMinutes(0, 0, 0), x = await Promise.all(t.ids.map((C) => Promise.resolve(U({ type: "recorder/statistic_during_period", statistic_id: C, fixed_period: { start_time: new Date(u).toISOString(), end_time: e.toISOString() }, types: ["change"] })).then((S) => Number(S == null ? void 0 : S.change) || 0, () => 0)));
      d[i] = x.reduce((C, S) => C + S, 0);
    } catch {
    }
    return td.set(t.id, { at: Date.now(), day: a, hours: d }), d;
  }
  async function Uh(t, e) {
    const a = await $h(e);
    if (!t.isConnected) return;
    const i = Math.max(120, t.clientWidth || 260), s = Math.max(60, t.clientHeight || 130), d = 18, p = s - 18, f = i / 24, u = f * 0.72, x = (/* @__PURE__ */ new Date()).getHours(), C = a.map((q) => q ?? 0), S = Math.max(0, ...C), P = (q) => p - (S > 0 ? q / S * (p - d) : 0), B = (q) => q.toLocaleString(void 0, { maximumFractionDigits: q < 10 ? 2 : 1 }) + " " + e.unit, F = (q) => String(q).padStart(2, "0") + ":00", E = S > 0 ? C.indexOf(S) : -1;
    t.setAttribute("viewBox", "0 0 " + i + " " + s), t.setAttribute("aria-label", e.name + " today by the hour: " + B(e.value) + (E >= 0 ? ", most " + B(S) + " at " + F(E) : "")), t.innerHTML = [d, (d + p) / 2, p].map((q) => '<line x1="0" x2="' + i + '" y1="' + q + '" y2="' + q + '" stroke="var(--line)" stroke-width="1"/>').join("") + a.map((q, D) => q > 0 ? '<rect x="' + (D * f + (f - u) / 2).toFixed(1) + '" y="' + P(q).toFixed(1) + '" width="' + u.toFixed(1) + '" height="' + (p - P(q)).toFixed(1) + '" rx="2" fill="' + (D === x ? "var(--primary)" : "var(--text)") + '"' + (D === x ? "" : ' fill-opacity=".5"') + "/>" : "").join("") + [0, 6, 12, 18].map((q) => '<text x="' + (q * f).toFixed(1) + '" y="' + (s - 3) + '">' + String(q).padStart(2, "0") + "</text>").join("") + (E >= 0 ? '<text x="0" y="11">Most: ' + V(B(S)) + " at " + F(E) + "</text>" : "");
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
  let Jr = null, ol = 0;
  const nl = (t) => !t.startsWith("light.") || Yg.includes((Se.get(t) || "").toLowerCase()), il = () => Math.max(2, bn((M == null ? void 0 : M.clientWidth) || 0).n), ad = (t) => {
    const e = w(t);
    return e.sections.map((a, i) => a && (e.parts || [])[i]).filter(Boolean);
  }, Zh = (t) => ad(t).slice(0, Wn(t) - 1);
  function od(t) {
    const e = pe().tiles;
    if (e) return e.filter((i) => k[i] || Et(i));
    if (!Jr) {
      const i = (s) => {
        var d;
        return (((d = k[s]) == null ? void 0 : d.state) === "on" ? 1e6 : 0) + (En[s] || 0);
      };
      Jr = {
        lights: Ut.rooms.flatMap((s) => s.lights).filter((s) => {
          var d;
          return nl(s) && ((d = k[s]) == null ? void 0 : d.state) !== "unavailable";
        }).sort((s, d) => i(d) - i(s) || kt(s).localeCompare(kt(d))),
        climates: Ut.rooms.flatMap((s) => s.actions.filter((d) => d.startsWith("climate.")))
      };
    }
    const a = Jr.climates.filter((i) => k[i]).slice(0, t > 3 ? 2 : 1);
    return [...Jr.lights.filter((i) => k[i]).slice(0, Math.max(0, t - a.length)), ...a];
  }
  const rl = () => {
    var t;
    return ((t = Mt.home) == null ? void 0 : t.welcome) ?? !0;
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
    return '<span class="hcHomeWx"><button class="hcHomeWxIcon" type="button" data-hc-home-wx aria-label="Open the Weather page" title="Weather"><span class="wbWx ' + ("wb" + s.k[0].toUpperCase() + s.k.slice(1) + (s.night ? " wbNight" : "")) + '" aria-hidden="true">' + s.svg + '</span></button><span class="hcHomeWxWords">' + V(Xh[e.state] || e.state) + "</span>" + (a != null ? '<span class="hcHomeWxTemp">' + V(Math.round(a) + i) + "</span>" : "") + "</span>";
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
    const a = V(((f = (p = r()) == null ? void 0 : p.config) == null ? void 0 : f.location_name) || "Home");
    t.push({ key: "dash:title", html: '<h1 class="settingsTitle tfDashTitle" data-tf data-k="dash:title">' + ((v ? rl() : pe().welcome) ? '<span class="tfGreeting">' + V(Qh()) + "</span>" : "") + (v ? '<span class="hcTitleLine"><span>' + a + '</span><span class="hcHomeClock" data-wx-clock>' + V(nd()) + "</span></span>" + Jh() : a) + "</h1>" }), e.length && t.push({ key: "sums", wrap: (u) => '<div class="tfDashBarRow" data-tf data-k="sums">' + rd("tfDash-bar", "sums-bar", "Summaries", !1)(u).replace(" data-tf", "") + "</div>", tiles: e.map((u) => ({ key: "sum:" + u.key, html: Nh(u) })) }), !v && Pt().length && t.push({ key: "areas", html: Vt(0) });
    const i = fn();
    if (i.length && t.push({ key: "favs", wrap: rd("tfDash-favs", "favs", "Favourites", ts()), tiles: i.map((u) => ({ key: "fav:" + u, html: qn(u, { area: !0 }) })) }), v)
      return Kc(), yd() && t.push({ key: "dash:energy", html: al() }), ol = il(), od(0).forEach((u) => t.push({
        key: "dash:tile:" + u,
        wrap: (x) => '<div class="tfDashTiles" data-tf data-k="dash:tile:' + V(u) + '">' + x + "</div>",
        tiles: [{ key: u, html: le(Et(u), u) }]
      })), t;
    const s = Wh();
    t.push({ key: "dash:act", html: dn("dash:act", 0, "Activity", s.length ? s.map(zh) : ['<p class="tfDashNone">Nothing has changed in the last day.</p>'], "", null, "tfDashCard tfDash-act") }), t.push({ key: "dash:energy", html: al() });
    const d = il();
    return ol = d, od(d >= 3 ? d : d * 2).forEach((u) => t.push({
      key: "dash:tile:" + u,
      wrap: (x) => '<div class="tfDashTiles" data-tf data-k="dash:tile:' + V(u) + '">' + x + "</div>",
      tiles: [{ key: u, html: we(u) ? le(Et(u), u) : pn(u, !1, Zh(u)) }]
    })), qh(), Kc(), t;
  }
  const dr = 252, fe = 16, ef = 200, af = Math.round(dr * 1.25), of = 60, Na = of + fe, nf = 3, sd = {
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
  }, rf = ["wx", "favs", "act", "energy", "avg"], ld = ["XS", "S", "M", "L", "XL"], cd = ld.length, sf = ["Narrow", "Wide", "Really wide"], lf = { wx: 5, areas: 5, favs: 5, act: 5, energy: 4, avg: 4, aq: 4, pollen: 4, radar: 4, hourly: 4, sun: 4, moon: 4, uv: 4, humidity: 4, pressure: 4, wind: 4, visibility: 4 }, dd = (t) => !t.includes(".") || !k[t] || t.startsWith("light.") && In(t) ? cd : Math.min(cd, ad(t).length + 1), Wn = (t) => {
    const e = pe().opts[t] || {}, a = dd(t), i = Number(e.h) || (e.tall ? 5 : lf[t] || pd);
    return Math.max(1, Math.min(a, i));
  }, pd = 2, cf = 90, ud = 60, Ia = (t) => {
    var e;
    return sd[t] || (t.startsWith("room:") ? ((e = Ct.find((a) => "room:" + a.id === t)) == null ? void 0 : e.name) || "Area" : kt(t));
  }, df = 128;
  let ya = !1, ne = null, da = null, sl = !1, Vn = /* @__PURE__ */ new Map(), Qr = 0, gn = 0;
  const No = ["title", "sums"], bn = (t) => {
    const e = Math.max(1, Math.floor((t + fe) / (ef + fe)));
    return { n: e, w: Math.max(1, Math.min(af, Math.floor((t - (e - 1) * fe) / e))) };
  }, ll = () => zt(Ct), pf = () => {
    var e;
    const t = new Set(((e = Mt.home) == null ? void 0 : e.areasOff) || []);
    return ll().filter((a) => !t.has(a.id)).map((a) => "room:" + a.id);
  };
  function uf() {
    const t = pf();
    return {
      cells: {},
      spans: { favs: 2 },
      hidden: Object.keys(sd).filter((e) => {
        var a, i;
        return !["title", ...((a = Mt.home) == null ? void 0 : a.sums) === !1 ? [] : ["sums"], ...((i = Mt.home) == null ? void 0 : i.favs) === !1 ? [] : ["favs"], ...bf() ? ["wx"] : [], ...yd() ? ["energy"] : []].includes(e);
      }),
      opts: { favs: { h: 5 }, ...Object.fromEntries(t.map((e) => [e, { h: 5 }])) },
      tiles: t,
      known: rn,
      areasOff: []
    };
  }
  const pe = () => v ? uf() : cl(), cl = () => {
    let t = { cells: {}, spans: {}, hidden: [], opts: {}, ...Mt.dash || {} };
    t.sumsOff && (t = { ...t, hidden: [...t.hidden, "sums"] });
    const e = rn.filter((a) => !(t.known || []).includes(a) && !t.hidden.includes(a));
    return e.length ? { ...t, hidden: [...t.hidden, ...e] } : t;
  };
  function jn(t) {
    v || (Mt = { ...Mt, dash: { ...t, known: rn } }, Ra());
  }
  function zn() {
    const t = (e) => M.querySelector(e);
    return [
      ["title", t(".tfDashTitle"), "full"],
      ["sums", t(".tfDashBarRow"), "full"],
      ["wx", co.wx, 2],
      ["areas", t(".tfAreas"), "areas"],
      ["favs", t(".tfDash-favs"), 2],
      ["act", t(".tfDash-act"), 2],
      ["energy", t(".tfDash-energy"), 2],
      ["avg", co.avg, 2],
      ...rn.map((e) => [e, co[e], Vs[e] || 1]),
      ...[...M.querySelectorAll(".tfDashTiles > [data-k]")].map((e) => [e.dataset.k, e, 1, !0])
    ].filter(([, e]) => e == null ? void 0 : e.isConnected).map(([e, a, i, s = !1]) => ({ key: e, el: a, span: i, tile: s }));
  }
  const hd = (t, e, a) => {
    var i;
    if (t.span === "full") return e;
    if (t.span === "areas") {
      const s = 2 * a + fe;
      t.el.style.setProperty("--area-open", s + "px");
      const d = Math.ceil((s + Math.max(0, Pt().length - 1) * (df + fe) + fe) / (a + fe));
      return Math.max(Math.min(e, 2), Math.min(d, e - (((i = pe().cells.areas) == null ? void 0 : i.col) || 0)));
    }
    return Math.min(e, pe().spans[t.key] ?? t.span);
  }, fd = (t) => Wn(t.key), md = window.matchMedia("(max-width: 620px)"), hf = (t) => {
    const e = (t - 32 - 56) / 8, a = Math.ceil(Pt().length / 8);
    return Math.max(1, Math.ceil((t * 982 / 1325 + 14 + a * e + (a - 1) * 8 + fe) / Na));
  };
  function gd(t, e, a = null) {
    const i = pe().cells, s = t.every((f) => !i[f.key] || i[f.key].col + f.cols <= e), d = (f) => i[f.key] || { row: 1e9, col: 0 };
    return (() => {
      const f = /* @__PURE__ */ new Set(), u = /* @__PURE__ */ new Map(), x = (E, q, D, X) => {
        for (let H = q; H < q + X; H++) for (let st = E; st < E + D; st++) if (f.has(st + "," + H)) return !1;
        return !0;
      }, C = (E, q, D) => {
        for (let X = D; X < D + E.rows; X++) for (let H = q; H < q + E.cols; H++) f.add(H + "," + X);
        u.set(E.key, { col: q, row: D, cols: E.cols, rows: E.rows });
      }, S = (E, q, D) => {
        for (q = Math.max(0, Math.min(e - E.cols, q)), D = Math.max(0, D); !x(q, D, E.cols, E.rows); ) D++;
        C(E, q, D);
      }, P = (E) => {
        for (let q = 0; ; q++) for (let D = 0; D <= e - E.cols; D++) if (x(D, q, E.cols, E.rows)) {
          C(E, D, q);
          return;
        }
      };
      a && S(a, ne.col, ne.row);
      const B = t.filter((E) => E !== a), F = (E, q) => d(E).row - d(q).row || d(E).col - d(q).col;
      return s ? (B.filter((E) => i[E.key]).sort(F).forEach((E) => S(E, i[E.key].col, i[E.key].row)), B.filter((E) => !i[E.key]).forEach(P), u) : ([...B].sort(F).forEach(P), u);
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
    const t = pe(), e = new Set(t.hidden), a = zn().filter((p) => !No.includes(p.key));
    let i = Vn;
    if (!i.size) {
      const p = t.pegs || 4, f = a.filter((u) => !e.has(u.key));
      f.forEach((u) => {
        u.cols = hd(u, p, dr), u.rows = fd(u) ?? pd;
      }), i = gd(f, p);
    }
    const s = (p) => !e.has(p.key) && i.get(p.key) || { row: 1e9, col: 0 };
    a.sort((p, f) => s(p).row - s(f).row || s(p).col - s(f).col);
    const d = (t.phone || []).map((p) => a.find((f) => f.key === p && !e.has(p))).filter(Boolean);
    return [...d, ...a.filter((p) => !d.includes(p))];
  }
  const mf = () => {
    const t = dl();
    t.forEach((e, a) => e.el.style.setProperty("--o", String(3 + a))), pl([...zn().filter((e) => No.includes(e.key)), ...t].map((e) => e.el));
  };
  function pl(t) {
    if (ne) return;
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
  const _i = (t, e) => jn({ ...t, cells: e, pegs: bn(M.clientWidth).n });
  function ul(t) {
    const e = M == null ? void 0 : M.querySelector('.tfAreas[data-k="areas"] .tfAreaGallery'), a = e == null ? void 0 : e.querySelector(".tfAreaPanel.active");
    if (!a || e.scrollWidth <= e.clientWidth) return;
    const i = e.getBoundingClientRect(), s = a.getBoundingClientRect(), d = s.right > i.right ? s.right - i.right : s.left < i.left ? s.left - i.left : 0;
    d && e.scrollBy({ left: d, behavior: t ? "smooth" : "auto" });
  }
  function ze() {
    var X;
    if (requestAnimationFrame(() => ul(!1)), setTimeout(() => ul(!1), 360), !g || !M) return;
    const t = M.clientWidth, e = t < 2 * dr + fe, a = h.classList.contains("tfDash");
    v && (ya = !1), h.classList.toggle("tfOverview", v);
    const { n: i, w: s } = e ? { n: 2, w: Math.floor((t - fe) / 2) } : bn(t);
    Ha.classList.add("tfPegs"), Ha.style.setProperty("--peg-n", i), Ha.style.setProperty("--peg-w", s + "px");
    const d = new Set(pe().hidden);
    rn.forEach((H) => {
      var st;
      return (st = co[H]) == null ? void 0 : st.classList.toggle("tfNotAdded", d.has(H) && !(ne != null && ne.fromTray && ne.key === H));
    }), Fr(), h.classList.toggle("tfBoard", a), h.classList.toggle("tfEditing", a && ya && !e);
    const p = l("dashEditNav");
    !a && bo && Bl(!1), p && v ? (p.hidden = !a, bo || (p.classList.remove("active"), p.setAttribute("aria-pressed", "false"), p.setAttribute("aria-label", "Edit Home page"), p.title = "Edit", p.innerHTML = Ts)) : p && (p.hidden = !a || e, p.classList.toggle("active", ya), p.setAttribute("aria-pressed", String(ya)), p.setAttribute("aria-label", ya ? "Done editing" : "Edit custom dashboard"), p.title = ya ? "Done" : "Edit", p.innerHTML = ya ? Vu : Ts);
    const f = a ? zn() : [];
    if ((!a || !v) && M.querySelectorAll(":scope > :is(.hcFloor,.hcFloorBox)").forEach((H) => H.remove()), !a) {
      M.style.height = "", M.querySelectorAll(".tfBoardItem").forEach((H) => {
        H.classList.remove("tfBoardItem", "tfBoardHidden"), H.style.left = H.style.top = H.style.width = H.style.height = "";
      }), (X = M.querySelector(".tfDash-act > .activityRows")) == null || X.style.removeProperty("max-height"), gl(!1), h.classList.contains("tfDash") && mf(), Pe();
      return;
    }
    if (v) {
      yf(f, t, e), id(), requestAnimationFrame(id);
      return;
    }
    M.style.setProperty("--peg-w", s + "px");
    const u = new Set(pe().hidden), x = s + fe;
    ne != null && ne.fromTray && u.delete(ne.key), f.forEach((H) => H.el.classList.toggle("tfBoardHidden", u.has(H.key)));
    const C = f.filter((H) => !u.has(H.key) && getComputedStyle(H.el).display !== "none");
    let S = 0;
    C.filter((H) => No.includes(H.key)).forEach((H) => {
      H.el.classList.add("tfBoardItem"), Object.assign(H.el.style, { width: t + "px", height: "", left: "0px", top: S + "px" });
      const st = H.key === "sums" && H.el.querySelector(".tfDash-bar"), Tt = st ? st.querySelectorAll(".activityRow").length : 0;
      st && (st.style.maxWidth = "none");
      for (let lt = 1; st && lt <= Tt && (st.style.setProperty("--bar-cols", String(Math.ceil(Tt / lt))), !(st.offsetWidth <= t)); lt++)
        ;
      st && (st.style.maxWidth = ""), S += H.el.offsetHeight + fe;
    }), gn = S;
    const P = C.filter((H) => !No.includes(H.key));
    P.forEach((H) => {
      H.cols = hd(H, i, s), H.el.classList.add("tfBoardItem"), H.el.style.width = (H.cols === i ? t : H.cols * s + (H.cols - 1) * fe) + "px", H.el.style.height = "", H.rows = fd(H) ?? Math.max(1, Math.ceil((H.el.offsetHeight + fe - 6) / Na)), H.key === "areas" && md.matches && (H.rows = hf(parseFloat(H.el.style.width)));
    });
    const B = ne && P.find((H) => H.key === ne.key), F = e && dl().map((H) => H.key), E = (H) => F.includes(H.key) ? F.indexOf(H.key) : -1, q = e ? ff([...P].sort((H, st) => E(H) - E(st)), i) : gd(P, i, B);
    q.forEach((H) => Object.assign(H, { x: H.cols === i ? 0 : H.col * x, y: gn + H.row * Na, w: H.cols === i ? t : H.cols * s + (H.cols - 1) * fe, h: H.rows * Na - fe })), P.forEach((H) => {
      const st = q.get(H.key);
      H.el.style.height = st.h + "px", H.el.dataset.rows = e && H.key === "wx" ? 5 : Wn(H.key), H.key === "areas" && H.el.querySelectorAll(".tfAreaPanel .tfRoomTile, .tfAreaStage>.tfRoomTile").forEach((Tt) => {
        Tt.dataset.rows = H.el.dataset.rows;
      }), H.el.toggleAttribute("data-narrow", !e && st.cols === 1 && i > 1), H.el.dataset.cols = st.cols, H.el.classList.contains("tfDac") && H.el.style.setProperty("--tf-dac-pad", st.h - cf + "px"), !(H === B && !ne.fromTray) && (H.el.style.left = st.x + "px", H.el.style.top = st.y + "px");
    }), e || (Vn = q), pl([...C.filter((H) => No.includes(H.key)), ...P.slice().sort((H, st) => q.get(H.key).row - q.get(st.key).row || q.get(H.key).col - q.get(st.key).col)].map((H) => H.el)), [["favs", ".tfDash-favs"], ["act", ".tfDash-act"]].forEach(([H, st]) => {
      const Tt = q.get(H), lt = Tt && M.querySelector(st), pt = lt == null ? void 0 : lt.querySelector(":scope > .activityRows"), Bt = lt == null ? void 0 : lt.querySelector(":scope > .activityHeader");
      if (!pt || !Bt) return;
      const wt = pt.getBoundingClientRect().top - lt.getBoundingClientRect().top, Lt = Tt.rows === 1 ? Tt.h : Math.floor(Tt.h - wt - parseFloat(getComputedStyle(lt).paddingBottom)), Ot = Math.max(1, Math.floor(Lt / ud));
      pt.style.setProperty("--fill-gap", (Ot > 1 ? (Lt - Ot * ud) / (Ot - 1) : 0).toFixed(2) + "px"), pt.style.maxHeight = Lt + "px";
    }), Qr = Math.max(0, ...[...q.values()].map((H) => H.row + H.rows));
    let D = gn + Qr * Na - fe;
    D = gl(ya && !e, P, q, D, i, s), M.style.height = D + "px", requestAnimationFrame(() => h.classList.add("tfBoardReady")), f.forEach((H) => ml.observe(H.el)), Vd(), Pe();
  }
  const Io = { row: 337, nameGap: 16, sumsGap: 16, full: 1336, floorTop: 12, floorHead: 24, floorGap: 16 }, bd = { s: { w: 252, h: 136, rows: 2 }, m: { w: 252, h: 212, rows: 3 }, l: { w: 252, h: 288, rows: 4 } }, wd = () => {
    var t;
    return bd[(t = Mt.home) == null ? void 0 : t.areaSize] ? Mt.home.areaSize : "s";
  }, hl = () => {
    var t;
    return ["rows", "columns", "bento"].includes((t = Mt.home) == null ? void 0 : t.areaLayout) ? Mt.home.areaLayout : "bento";
  }, vd = () => {
    var t;
    return ((t = Mt.home) == null ? void 0 : t.cardsAs) === "rows" ? "rows" : "stacked";
  }, gf = { byFloor: !0, bentoBoxes: !0, bentoMixed: !1, favsTitle: !1 }, ts = () => v ? Fo("favsTitle") : Mt.favsTitle !== !1, bf = () => {
    var t;
    return !!((t = Mt.home) != null && t.weather && mn());
  }, yd = () => {
    var t;
    return !!((t = Mt.home) != null && t.energy && (Qa != null && Qa.length));
  }, Fo = (t) => {
    var e;
    return ((e = Mt.home) == null ? void 0 : e[t]) ?? gf[t];
  };
  function wf() {
    var s;
    const t = Object.values(((s = r()) == null ? void 0 : s.floors) || {}), e = new Set(t.map((d) => d.floor_id)), a = t.map((d) => ({ id: d.floor_id, name: d.name, rooms: Ct.filter((p) => p.floor === d.floor_id) })), i = Ct.filter((d) => !e.has(d.floor));
    return i.length && a.push({ id: "", name: t.length ? "Other areas" : "", rooms: i }), a;
  }
  const xd = (t) => t.classList.toggle("hcMore", t.scrollHeight - t.scrollTop - t.clientHeight > 1);
  let Te = null, kd = [], pr = /* @__PURE__ */ new Map();
  function fl(t) {
    let e = M.querySelector(".hcHomeLand");
    if (!t) {
      e == null || e.remove();
      return;
    }
    e || (e = Object.assign(document.createElement("div"), { className: "tfBoardLand hcHomeLand" }), M.appendChild(e)), Object.assign(e.style, { left: t.x + "px", top: t.y + "px", width: t.w + "px", height: t.h + "px" });
  }
  function vf(t) {
    if (!v || !bo || t.button !== 0 || M.clientWidth < 2 * dr + fe) return;
    const e = t.target.closest(".tfBoardItem"), a = e && zn().find((f) => f.el === e);
    if (!a || No.includes(a.key) || we(a.key)) return;
    t.preventDefault();
    const i = M.getBoundingClientRect(), s = pr.get(a.key);
    Te = { key: a.key, el: e, on: !1, x0: t.clientX, y0: t.clientY, left: s.x, top: s.y, order: [...kd] };
    const d = (f) => {
      const u = f.clientX - Te.x0, x = f.clientY - Te.y0;
      if (!Te.on && Math.hypot(u, x) < 5) return;
      Te.on || (Te.on = !0, e.classList.add("tfDragging"), $e() || e.animate([{ scale: "1" }, { scale: "1.05" }, { scale: "1.02" }], { duration: 260, easing: "cubic-bezier(.2,1.35,.4,1)" })), Object.assign(e.style, { left: Te.left + u + "px", top: Te.top + x + "px" });
      const C = f.clientX - i.left, S = f.clientY - i.top + M.scrollTop;
      let P = null, B = 1 / 0;
      if (pr.forEach((D, X) => {
        if (X === a.key || !Te.order.includes(X)) return;
        const H = Math.hypot(C - (D.x + D.w / 2), S - (D.y + D.h / 2));
        H < B && (B = H, P = { key: X, b: D });
      }), !P) return;
      const F = Te.order.filter((D) => D !== a.key), E = F.indexOf(P.key) + (C > P.b.x + P.b.w / 2 ? 1 : 0), q = [...F.slice(0, E), a.key, ...F.slice(E)];
      q.join() !== Te.order.join() ? (Te.order = q, ze()) : fl(pr.get(a.key));
    }, p = () => {
      removeEventListener("pointermove", d), removeEventListener("pointerup", p), removeEventListener("pointercancel", p);
      const f = Te;
      Te = null, e.classList.remove("tfDragging"), f.on && Ta({ order: f.order }), ze(), f.on && !$e() && setTimeout(() => bc(e), 340);
    };
    addEventListener("pointermove", d), addEventListener("pointerup", p), addEventListener("pointercancel", p);
  }
  function yf(t, e, a) {
    var Ap;
    const i = new Set(pe().hidden);
    t.forEach((mt) => mt.el.classList.toggle("tfBoardHidden", i.has(mt.key)));
    const s = t.filter((mt) => !i.has(mt.key) && getComputedStyle(mt.el).display !== "none"), d = fe, p = a ? { w: Math.floor((e - d) / 2) } : bn(e), f = Math.min(e, Io.full);
    let u = 0;
    const x = ls();
    h.classList.toggle("hcSumsFit", Ed()), h.classList.toggle("hcFavStrip", x);
    const C = s.filter((mt) => No.includes(mt.key) || x && mt.key === "favs");
    C.sort((mt, Nt) => ["title", "sums", "favs"].indexOf(mt.key) - ["title", "sums", "favs"].indexOf(Nt.key)), C.forEach((mt) => {
      mt.el.classList.add("tfBoardItem"), mt.el.toggleAttribute("data-narrow", !1), Object.assign(mt.el.style, { width: (mt.key === "title" ? e : f) + "px", height: "", left: "0px", top: u + "px" });
      const Nt = mt.key !== "title" && (mt.el.querySelector(".tfDash-bar>.activityRows") || mt.key === "favs" && mt.el.querySelector(":scope>.activityRows")), He = Nt ? Nt.children.length : 0;
      if (Nt && (Nt.classList.remove("hcBarRows"), !a && Nt.scrollWidth > Nt.clientWidth + 1))
        for (let Xt = 2; Xt <= He && (Nt.classList.add("hcBarRows"), Nt.style.setProperty("--bar-cols", String(Math.ceil(He / Xt))), !(Nt.scrollWidth <= Nt.clientWidth + 1)); Xt++)
          ;
      u += mt.el.offsetHeight + (mt.key === "title" ? Io.nameGap : Io.sumsGap);
    });
    const S = ["favs", "wx", "energy"], P = (Te == null ? void 0 : Te.order) || ((Ap = Mt.home) == null ? void 0 : Ap.order), B = P ? [...P.filter((mt) => S.includes(mt)), ...S.filter((mt) => !P.includes(mt))] : S;
    kd = B;
    const F = s.filter((mt) => S.includes(mt.key) && !(x && mt.key === "favs")).sort((mt, Nt) => B.indexOf(mt.key) - B.indexOf(Nt.key));
    pr = /* @__PURE__ */ new Map();
    const E = (mt, Nt) => {
      if (pr.set(mt.key, Nt), Object.assign(mt.el.style, { width: Nt.w + "px", height: Nt.h + "px" }), Te != null && Te.on && Te.key === mt.key) {
        fl(Nt);
        return;
      }
      Object.assign(mt.el.style, { left: Nt.x + "px", top: Nt.y + "px" });
    }, q = a ? e : 2 * p.w + d, D = Io.row, X = vd() === "stacked" && !a && F.length > 0;
    let H = 0, st = 0, Tt = u;
    F.forEach((mt) => {
      mt.el.classList.add("tfBoardItem"), mt.el.dataset.rows = 5, mt.el.dataset.cols = 2, mt.el.toggleAttribute("data-narrow", !1), !X && H && H + q > e && (u += st + d, H = 0, st = 0);
      let Nt = D;
      if ((a || mt.key === "favs") && (Object.assign(mt.el.style, { width: q + "px", height: "" }), Nt = mt.el.offsetHeight), X) {
        E(mt, { x: 0, y: Tt, w: q, h: Nt }), Tt += Nt + d;
        return;
      }
      E(mt, { x: H, y: u, w: q, h: Nt }), H += q + d, st = Math.max(st, Nt);
    }), F.length && !X && (u += st + d);
    const lt = X ? q + d : 0, pt = X ? e - q - d : e, Bt = a ? "l" : wd(), wt = bd[Bt], Lt = hl(), Ot = Fo("byFloor"), jt = p.w, te = wt.h, ge = a ? 2 : Math.max(1, Math.floor((pt + d) / (jt + d))), xn = new Map(s.filter((mt) => we(mt.key)).map((mt) => [mt.key, mt])), aa = (Ot ? wf() : [{ id: "", name: "", icon: "", rooms: Ct }]).map((mt) => ({ ...mt, cards: mt.rooms.map((Nt) => xn.get("room:" + Nt.id)).filter(Boolean) })).filter((mt) => mt.cards.length), yo = Lt === "bento", bs = yo && Fo("bentoMixed"), Hm = yo && Ot && Fo("bentoBoxes"), Om = Lt === "columns" && Ot && !a, $o = 12, _p = (mt) => mt.name ? Io.floorHead + Io.floorGap : 0, kr = (mt, Nt, He) => {
      const Xt = /* @__PURE__ */ new Set(), ue = [];
      mt.cards.forEach((Qt, xo) => {
        const kn = bs && xo === 0 && Nt >= 2 && mt.cards.length > 1, ea = kn ? 2 : 1, Uo = kn && !a ? 2 : 1;
        Qt.el.classList.add("tfBoardItem"), Qt.el.dataset.cols = ea, Qt.el.toggleAttribute("data-narrow", !1);
        for (let Xn = 0; ; Xn++) {
          const Jn = [...Array(Math.max(0, Nt - ea + 1)).keys()].find((Mr) => [...Array(ea).keys()].every((oo) => [...Array(Uo).keys()].every((ws) => !Xt.has(Xn + ws + "," + (Mr + oo)))));
          if (Jn != null) {
            [...Array(ea).keys()].forEach((Mr) => [...Array(Uo).keys()].forEach((oo) => Xt.add(Xn + oo + "," + (Jn + Mr)))), ue.push({ it: Qt, r: Xn, c: Jn, sc: ea, sr: Uo });
            break;
          }
        }
      });
      const he = Math.max(0, ...ue.map((Qt) => Qt.r + Qt.sr));
      yo && !a && ue.forEach((Qt) => {
        for (; Qt.r + Qt.sr < he && !Xt.has(Qt.r + Qt.sr + "," + Qt.c) && Qt.sc === 1; )
          Xt.add(Qt.r + Qt.sr + "," + Qt.c), Qt.sr++;
      }), ue.forEach((Qt) => {
        Qt.it.el.dataset.rows = Math.min(5, Qt.sr * wt.rows), Object.assign(Qt.it.el.style, { width: Qt.sc * He + (Qt.sc - 1) * d + "px", height: Qt.sr * te + (Qt.sr - 1) * d + "px" });
      });
      const Jt = [...Array(he)].map(() => te), ke = [];
      let Da = _p(mt);
      return Jt.forEach((Qt, xo) => {
        ke[xo] = Da, Da += Qt + d;
      }), { h: Da - (he ? d : 0), places: ue.map((Qt) => ({ it: Qt.it, x: Qt.c * (He + d), y: ke[Qt.r], w: Qt.sc * He + (Qt.sc - 1) * d, h: Jt.slice(Qt.r, Qt.r + Qt.sr).reduce((xo, kn) => xo + kn, 0) + (Qt.sr - 1) * d })) };
    }, nc = new Map([...M.querySelectorAll(":scope > .hcFloor")].map((mt) => [mt.dataset.floor, mt])), ic = new Map([...M.querySelectorAll(":scope > .hcFloorBox")].map((mt) => [mt.dataset.floor, mt])), Cp = [], Nm = (mt, Nt, He, Xt) => {
      if (!mt.name) return;
      let ue = nc.get(mt.id);
      nc.delete(mt.id), ue || (ue = Object.assign(document.createElement("div"), { className: "hcFloor" }), ue.dataset.floor = mt.id, M.appendChild(ue)), ue.dataset.sig !== mt.name && (ue.dataset.sig = mt.name, ue.innerHTML = '<h2 class="hcFloorName">' + V(mt.name) + "</h2>"), Object.assign(ue.style, { left: Nt + "px", top: He + "px", width: Xt + "px" }), Cp.push(ue);
    }, Im = (mt, Nt, He, Xt, ue) => {
      let he = ic.get(mt.id);
      ic.delete(mt.id), he || (he = Object.assign(document.createElement("div"), { className: "hcFloorBox" }), he.dataset.floor = mt.id, he.setAttribute("aria-hidden", "true"), M.prepend(he)), Object.assign(he.style, { left: Nt + "px", top: He + "px", width: Xt + "px", height: ue + "px" });
    }, Fm = (mt) => parseFloat(getComputedStyle(mt.cards[0].el).paddingLeft) || 0, rc = (mt, Nt, He, Xt, ue = 0) => {
      Nm(mt, He + ue, Xt, (Nt.w ?? e) - ue), Nt.places.forEach((he) => E(he.it, { x: He + he.x, y: Xt + he.y, w: he.w, h: he.h }));
    };
    if (aa.length && F.length && !X && (u += Io.floorTop), Om) {
      let mt = 0, Nt = u;
      aa.forEach((He) => {
        const Xt = { ...kr(He, 1, jt), w: jt };
        mt && mt + jt > pt && (u = Nt + d + Io.floorTop, mt = 0), rc(He, Xt, lt + mt, u), Nt = Math.max(Nt, u + Xt.h), mt += jt + d;
      }), u = Nt + d;
    } else if (Hm) {
      let mt = [{ x0: 0, x1: pt, t: u }];
      const Nt = (Xt, ue) => Math.max(...mt.filter((he) => he.x1 > Xt && he.x0 < ue).map((he) => he.t)), He = (Xt, ue, he) => {
        const Jt = [];
        mt.forEach((ke) => {
          ke.x1 <= Xt || ke.x0 >= ue ? Jt.push(ke) : (ke.x0 < Xt && Jt.push({ x0: ke.x0, x1: Xt, t: ke.t }), ke.x1 > ue && Jt.push({ x0: ue, x1: ke.x1, t: ke.t }));
        }), Jt.push({ x0: Xt, x1: ue, t: he }), mt = Jt.sort((ke, Da) => ke.x0 - Da.x0);
      };
      aa.forEach((Xt) => {
        const ue = Xt.cards.length + (bs && Xt.cards.length > 1 ? 3 : 0);
        let he = a ? 2 : Math.min(ge, Math.max(bs && Xt.cards.length > 1 ? 2 : 1, ue <= 3 ? ue : Math.ceil(ue / 2)));
        for (; !a && he > 1 && he * jt + (he - 1) * d + 2 * $o > pt; ) he--;
        let Jt = null;
        for (let ea = he; ea >= (a ? he : 1); ea--) {
          const Uo = Math.min(jt, Math.floor((pt - 2 * $o - (ea - 1) * d) / ea)), Xn = { ...kr(Xt, ea, Uo), w: ea * Uo + (ea - 1) * d }, Jn = Xn.w + 2 * $o, Mr = Xn.h + 2 * $o;
          mt.map((oo) => oo.x0).filter((oo) => oo + Jn <= pt + 0.5).forEach((oo) => {
            const ws = Nt(oo, oo + Jn);
            (!Jt || ws < Jt.t - 0.5) && (Jt = { cc: ea, inner: Uo, bw: Jn, h: Mr, t: ws, x: oo });
          });
        }
        if (!Jt) {
          const ea = Math.min(jt, pt - 2 * $o), Uo = kr(Xt, 1, ea);
          Jt = { cc: 1, inner: ea, bw: ea + 2 * $o, h: Uo.h + 2 * $o, t: Nt(0, pt), x: 0 };
        }
        const ke = { ...kr(Xt, Jt.cc, Jt.inner), w: Jt.cc * Jt.inner + (Jt.cc - 1) * d }, Da = Jt.bw, Qt = Jt.h, xo = Jt.x, kn = Jt.t;
        Im(Xt, lt + xo, kn, Da, Qt), rc(Xt, ke, lt + xo + $o, kn + $o, Fm(Xt)), He(xo, Math.min(pt, xo + Da + d), kn + Qt + d);
      }), u = Math.max(...mt.map((Xt) => Xt.t));
    } else {
      const mt = (Nt) => {
        var he;
        if (!((he = Mt.home) != null && he.fitTogether) || a) return ge;
        const He = X ? Tt - d - u : null, Xt = (Jt) => {
          const ke = Nt.cards.length + (bs && Nt.cards.length > 1 && Jt >= 2 ? 3 : 0), Da = Math.ceil(ke / Jt);
          return { holes: Da * Jt - ke, rows: Da, h: _p(Nt) + Da * te + (Da - 1) * d, w: Jt * jt + (Jt - 1) * d };
        }, ue = (Jt) => Jt.holes === 0 || yo && Jt.holes === 1 && Jt.rows > 1;
        for (let Jt = 1; Jt <= ge; Jt++) {
          const ke = Xt(Jt);
          if (ue(ke) && ke.h <= (He ?? ke.w)) return Jt;
        }
        for (let Jt = 1; Jt <= ge; Jt++) {
          const ke = Xt(Jt);
          if (ke.h <= (He ?? ke.w)) return Jt;
        }
        return ge;
      };
      aa.forEach((Nt, He) => {
        He && (u += Io.floorTop);
        const Xt = kr(Nt, mt(Nt), jt);
        rc(Nt, { ...Xt, w: pt }, lt, u), u += Xt.h + d;
      });
    }
    X && (u = Math.max(u, Tt)), nc.forEach((mt) => mt.remove()), ic.forEach((mt) => mt.remove()), Te != null && Te.on || fl(null), M.style.height = Math.max(0, u - d) + "px", pl([...C.map((mt) => mt.el), ...F.map((mt) => mt.el), ...Cp, ...aa.flatMap((mt) => mt.cards.map((Nt) => Nt.el))]), gl(!1), t.forEach((mt) => [...mt.el.children].forEach((Nt) => Nt.toggleAttribute("inert", bo)));
    const sc = M.querySelector(".tfDash-favs>.activityRows");
    sc && (sc.classList.toggle("hcFadeList", !x), xd(sc)), requestAnimationFrame(() => h.classList.add("tfBoardReady")), t.forEach((mt) => ml.observe(mt.el)), Pe();
  }
  const es = () => {
    sl || (sl = !0, requestAnimationFrame(() => {
      sl = !1, ze();
    }));
  }, ml = new ResizeObserver(() => {
    ne || es();
  });
  function xf(t, e, a) {
    const i = a + fe, s = t * a + (t - 1) * fe, d = e * Na - fe, p = fe / 2, f = i / Math.max(1, Math.round(i / (Na / 4))), u = Na / 4, x = 6;
    let C = "";
    for (let S = 0; S <= t; S++) for (let P = 0; P <= e; P++) {
      const B = S * i - p, F = P * Na - p;
      C += "M" + (B - x) + " " + F + "H" + (B + x) + "M" + B + " " + (F - x) + "V" + (F + x);
    }
    return '<svg width="' + s + '" height="' + d + '" viewBox="0 0 ' + s + " " + d + '"><defs><pattern id="tfGridDots" patternUnits="userSpaceOnUse" x="' + -p + '" y="' + -p + '" width="' + f.toFixed(3) + '" height="' + u + '"><circle cx="0" cy="0" r="1.4"></circle><circle cx="' + f.toFixed(3) + '" cy="0" r="1.4"></circle><circle cx="0" cy="' + u + '" r="1.4"></circle><circle cx="' + f.toFixed(3) + '" cy="' + u + '" r="1.4"></circle></pattern></defs><rect class="tfGridDots" x="' + -p + '" y="' + -p + '" width="' + (s + fe) + '" height="' + (d + fe) + '" fill="url(#tfGridDots)"></rect><path class="tfGridCross" d="' + C + '"></path></svg>';
  }
  function gl(t, e = [], a = /* @__PURE__ */ new Map(), i = 0, s = 1, d = dr) {
    M.querySelectorAll(".tfEditChips").forEach((C) => {
      (!t || !C.closest(".tfBoardItem")) && C.remove();
    }), M.querySelectorAll(".tfFavHides").forEach((C) => C.remove()), M.querySelectorAll(".tfBoardItem").forEach((C) => [...C.children].forEach((S) => {
      S.classList.contains("tfEditChips") || S.toggleAttribute("inert", t);
    }));
    let p = M.querySelector(".tfBoardCells"), f = M.querySelector(".tfBoardLand");
    if (!t)
      return p == null || p.remove(), f == null || f.remove(), mo(), i;
    const u = Qr + nf;
    if (p || (p = Object.assign(document.createElement("div"), { className: "tfBoardCells" }), p.setAttribute("aria-hidden", "true"), M.prepend(p)), p.style.top = gn + "px", p.dataset.size !== s + "x" + u + "x" + d && (p.dataset.size = s + "x" + u + "x" + d, p.innerHTML = xf(s, u, d)), i = Math.max(i, gn + u * Na - fe), e.forEach((C) => {
      const S = C.el;
      !S || S.querySelector(":scope > .tfEditChips") || S.insertAdjacentHTML("beforeend", '<div class="tfEditChips"><span class="tfEditGrip" aria-hidden="true">' + Tr + '</span><button class="tfEditChip" type="button" data-board-more="' + V(C.key) + '" aria-label="' + V(Ia(C.key)) + ' options" aria-haspopup="menu">' + Wg + "</button></div>");
    }), ne && a.has(ne.key)) {
      f || (f = Object.assign(document.createElement("div"), { className: "tfBoardLand" }), M.appendChild(f));
      const C = a.get(ne.key);
      Object.assign(f.style, { left: C.x + "px", top: C.y + "px", width: C.w + "px", height: C.h + "px" });
    } else f == null || f.remove();
    const x = M.querySelector(".tfDash-favs.tfBoardItem:not(.tfBoardHidden)");
    if (x) {
      const C = x.getBoundingClientRect();
      x.insertAdjacentHTML("beforeend", '<div class="tfFavHides">' + [...x.querySelectorAll('[data-k^="fav:"]')].map((S) => {
        const P = S.getBoundingClientRect(), B = S.dataset.k.slice(4);
        return '<button class="tfFavHide" type="button" data-fav-hide="' + V(B) + '" aria-label="Hide ' + V(kt(B)) + ' from the dashboard" style="left:' + Math.round(P.right - C.left - 42) + "px;top:" + Math.round(P.top - C.top + (P.height - 32) / 2) + 'px">' + Wu + "</button>";
      }).join("") + "</div>");
    }
    return i;
  }
  let bl = "";
  function wl(t) {
    ya = t, t || (ne = null, qo = Wo = !1, mo()), ze(), t ? (bl = JSON.stringify(Mt), Ai(Kt, "Edit custom dashboard", null)) : bl && JSON.stringify(Mt) !== bl && Aa("Changes saved");
  }
  function kf(t, e) {
    var q, D;
    mo();
    const a = Vn.get(t), { n: i } = bn(M.clientWidth), s = pe(), d = s.spans[t] ?? (we(t) ? 1 : 2);
    if (!a) return;
    const p = a.cols >= i, f = (X, H, st) => '<button type="button" role="menuitem" data-board-act="' + X + '"' + (st ? " disabled" : "") + ">" + H + "</button>", u = Object.assign(document.createElement("div"), { className: "tfBoardMenu" });
    u.setAttribute("role", "menu"), u.setAttribute("aria-label", Ia(t) + " options");
    const x = M.querySelector('.tfDashTiles > [data-k="' + CSS.escape(t) + '"]'), C = dd(t), S = Wn(t), P = '<div class="tfHeight" role="group" aria-label="Height"><span class="tfHeightLabel" aria-hidden="true">Height</span><div class="tfHeightTabs">' + ld.map((X, H) => '<button type="button" role="menuitemradio" aria-checked="' + (H + 1 === S) + '" aria-label="' + X + ", " + (H + 1) + (H ? " rows" : " row") + '" data-board-act="h:' + (H + 1) + '"' + (H < C ? "" : " disabled") + ">" + X + "</button>").join("") + "</div></div>", B = rf.includes(t) || we(t) ? '<div class="tfHeight tfWidth" role="group" aria-label="Width"><span class="tfHeightLabel" aria-hidden="true">Width</span><div class="tfHeightTabs">' + sf.map((X, H) => '<button type="button" role="menuitemradio" aria-checked="' + (H + 1 === Math.min(d, i)) + '" aria-label="' + X + ", " + (H + 1) + (H ? " columns" : " column") + '" data-board-act="w:' + (H + 1) + '"' + (H < i ? "" : " disabled") + ">" + X + "</button>").join("") + "</div></div>" : "", F = t === "radar" ? '<div class="tfHeight tfSource" role="group" aria-label="Source"><span class="tfHeightLabel" aria-hidden="true">Source</span><div class="tfSourceList">' + js().map(([X, H]) => '<button type="button" role="menuitemradio" aria-checked="' + (X === Yi()) + '" data-board-act="src:' + V(X) + '">' + V(H) + "</button>").join("") + "</div></div>" : "";
    u.innerHTML = P + B + F + (t === "energy" ? f("graph", (((q = s.opts.energy) == null ? void 0 : q.graph) || "above") === "above" ? "Graph below" : "Graph above") : "") + f("left", "Move left", p || a.col === 0) + f("right", "Move right", p || a.col + a.cols >= i) + f("up", "Move up", a.row <= 0) + f("down", "Move down") + (x ? f("remove", "Remove") : f("hide", "Hide")), M.appendChild(u);
    const E = Math.min(a.x + a.w - u.offsetWidth, M.clientWidth - u.offsetWidth);
    Object.assign(u.style, { left: Math.max(0, E) + "px", top: a.y + 28 + "px" }), da = { key: t, menu: u, opener: e }, (D = u.querySelector("button:not([disabled])")) == null || D.focus();
  }
  function mo(t) {
    if (!da) return;
    const { menu: e, opener: a } = da;
    da = null, e.remove(), t && (a == null || a.focus());
  }
  const Gn = () => Object.fromEntries([...Vn].map(([t, e]) => [t, { col: e.col, row: e.row }]));
  function Mf(t, e) {
    var f, u, x;
    if (e === "remove") {
      mo(), Sf(t);
      return;
    }
    const a = Mt, i = pe(), s = Gn(), d = s[t] || { col: 0, row: 0 };
    e.startsWith("w:") && (i.spans = { ...i.spans, [t]: e === "w:full" ? "full" : Number(e.slice(2)) }), e.startsWith("h:") && (i.opts = { ...i.opts, [t]: { ...i.opts[t] || {}, h: Number(e.slice(2)), tall: void 0 } }), e.startsWith("src:") && (i.opts = { ...i.opts, radar: { ...i.opts.radar || {}, source: e.slice(4) } }), e === "graph" && (i.opts = { ...i.opts, energy: { ...i.opts.energy || {}, graph: (((f = i.opts.energy) == null ? void 0 : f.graph) || "above") === "above" ? "below" : "above" } }), e === "left" && (s[t] = { ...d, col: d.col - 1 }), e === "right" && (s[t] = { ...d, col: d.col + 1 }), e === "up" && (s[t] = { ...d, row: d.row - 1 }), e === "down" && (s[t] = { ...d, row: d.row + 1 }), e === "hide" && (i.hidden = [.../* @__PURE__ */ new Set([...i.hidden, t])]), ["left", "right", "up", "down"].includes(e) && (ne = { key: t, col: s[t].col, row: s[t].row }), _i(i, s), ne && (ze(), ne = null, _i(pe(), Gn()));
    const p = /^[hw]:/.test(e) && !$e() && (da == null ? void 0 : da.menu.querySelector('[data-board-act="' + CSS.escape(e) + '"]'));
    if (p) {
      const C = da;
      p.parentElement.querySelectorAll("[aria-checked]").forEach((S) => S.setAttribute("aria-checked", String(S === p))), setTimeout(() => {
        da === C && mo();
      }, Oe.tabs.dur);
    } else mo();
    e === "graph" && (_a.delete("dash:energy"), Re()), e.startsWith("src:") && ((u = Be == null ? void 0 : Be.get("radar")) == null || u.refresh(), Ee == null || Ee.refresh()), e.startsWith("h:") && t.includes(".") && Re(), ze(), e !== "hide" ? (x = M.querySelector('[data-board-more="' + CSS.escape(t) + '"]')) == null || x.focus() : Aa(Ia(t) + " hidden", ss(a));
  }
  const Md = (t) => {
    var e;
    return rn.includes(t) && !(((e = Mt.dash) == null ? void 0 : e.cells) || {})[t] ? " added" : " put back";
  };
  function vl(t) {
    const e = pe(), a = Ia(t) + Md(t);
    jn({ ...e, hidden: e.hidden.filter((i) => i !== t) }), ze(), Aa(a);
  }
  const as = () => pe().tiles || [...M.querySelectorAll(".tfDashTiles > [data-k]")].map((t) => t.dataset.k).filter((t) => !pe().hidden.includes(t));
  function Sd(t, e) {
    const a = pe();
    _i({ ...a, tiles: t, hidden: a.hidden.filter((i) => !i.includes(".")) }, e), Re(), Pe();
  }
  const _d = (t) => {
    Sd([...as().filter((e) => e !== t), t], Gn()), Aa(Ia(t) + " added"), Lf(t);
  }, Sf = (t) => {
    const e = Mt, a = Gn();
    delete a[t], Sd(as().filter((i) => i !== t), a), Aa(Ia(t) + " removed", ss(e));
  };
  let yl = 0;
  function Aa(t, e = null) {
    var p;
    const a = l("toast");
    if (!a) return;
    if (n1(a, t), e) {
      const f = Object.assign(document.createElement("button"), { type: "button", className: "toastAction", textContent: "Undo" });
      f.addEventListener("click", () => {
        clearTimeout(yl), a.classList.remove("show", "withAction"), e();
      }), a.appendChild(f);
    }
    const i = h.getBoundingClientRect(), s = (p = o.querySelector(".bottomNav")) == null ? void 0 : p.getBoundingClientRect(), d = Kt.classList.contains("open") && !go ? Math.min(i.right, Kt.getBoundingClientRect().left) : i.right;
    a.style.left = (i.left + d) / 2 + "px", a.style.bottom = (s != null && s.height ? window.innerHeight - s.top + 12 : 26) + "px", a.classList.add("tfToast", "show"), a.classList.toggle("withAction", !!e), i1(a), clearTimeout(yl), yl = setTimeout(() => a.classList.remove("show", "withAction"), e ? 5e3 : Oe.confirm.stay);
  }
  const _f = 700, Cf = 1e3, xa = Object.assign(document.createElement("div"), { className: "tfTooltip", hidden: !0 });
  xa.setAttribute("role", "tooltip"), xa.setAttribute("aria-hidden", "true"), h.appendChild(xa);
  let ur = null, hr = 0, $n = 0, Cd = -1 / 0;
  const xl = (t) => {
    if (t.nodeType !== 1) return !1;
    const e = getComputedStyle(t);
    return e.textOverflow === "ellipsis" && t.scrollWidth > t.clientWidth + 1 || e.webkitLineClamp !== "none" && t.scrollHeight > t.clientHeight + 1;
  }, Af = (t) => {
    for (let e = t; e && e !== h; e = e.parentElement) if (xl(e)) return e;
    return null;
  };
  function os(t, e) {
    clearTimeout(hr), clearTimeout($n);
    const a = () => {
      if (!t.isConnected) return;
      ur = t, xa.textContent = e, xa.hidden = !1;
      const i = t.getBoundingClientRect(), s = xa.getBoundingClientRect(), d = i.top - s.height - 8 >= 8 ? i.top - s.height - 8 : i.bottom + 8;
      xa.style.left = Math.max(8, Math.min(window.innerWidth - s.width - 8, i.left + i.width / 2 - s.width / 2)) + "px", xa.style.top = d + "px";
    };
    !xa.hidden || performance.now() - Cd < Cf ? a() : hr = setTimeout(a, _f);
  }
  function ns() {
    clearTimeout(hr), clearTimeout($n), xa.hidden || (Cd = performance.now()), xa.hidden = !0, ur = null;
  }
  o.addEventListener("pointerover", (t) => {
    var i, s;
    if (t.pointerType === "touch") return;
    if (xa.contains(t.target)) {
      clearTimeout($n);
      return;
    }
    const e = (s = (i = t.target).closest) == null ? void 0 : s.call(i, ".tfAreaPick");
    if (e) {
      e !== ur ? os(e, e.getAttribute("aria-label")) : clearTimeout($n);
      return;
    }
    const a = Af(t.target);
    if (a && $t.names === "scroll" && a.matches(is)) {
      kl(a);
      return;
    }
    if (a) {
      a !== ur ? os(a, a.textContent.trim()) : clearTimeout($n);
      return;
    }
    clearTimeout(hr), clearTimeout($n), $n = setTimeout(ns, 120);
  }), o.addEventListener("focusin", (t) => {
    var i;
    const e = t.target;
    if (!((i = e.matches) != null && i.call(e, ":focus-visible"))) return;
    if (e.classList.contains("tfAreaPick")) {
      os(e, e.getAttribute("aria-label"));
      return;
    }
    let a = [e, ...e.querySelectorAll("*")].filter(xl);
    $t.names === "scroll" && (a.filter((s) => s.matches(is)).forEach(kl), a = a.filter((s) => !s.matches(is))), a.length && os(e, a.map((s) => s.textContent.trim()).join(" · "));
  }), o.addEventListener("focusout", (t) => {
    t.target === ur && ns();
  }), o.addEventListener("keydown", (t) => {
    t.key === "Escape" && !xa.hidden && (t.stopPropagation(), ns());
  }, !0), window.addEventListener("scroll", () => {
    (!xa.hidden || hr) && ns();
  }, { capture: !0, passive: !0 });
  const is = ".activityRowName,.activityRowMeta", rs = /* @__PURE__ */ new WeakSet();
  function kl(t) {
    var a;
    if ($t.names !== "scroll" || rs.has(t) || t.closest("[inert]") || (a = window.matchMedia) != null && a.call(window, "(prefers-reduced-motion: reduce)").matches) return;
    rs.add(t);
    const e = () => Promise.all([t.closest(".hcAreaPanel"), t.closest(".panelExpanded")].filter(Boolean).flatMap((i) => i.getAnimations()).map((i) => i.finished.catch(() => {
    })));
    setTimeout(async () => {
      await e();
      const i = t.isConnected && !t.closest("[inert]") ? t.scrollWidth - t.clientWidth : 0;
      if (i < 2) {
        rs.delete(t);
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
        t.style.textOverflow = "", rs.delete(t);
      };
    }, 600);
  }
  const Ad = new IntersectionObserver((t) => t.forEach((e) => {
    e.isIntersecting && !e.target.closest("[inert]") && (Ad.unobserve(e.target), kl(e.target));
  }), { threshold: 1 });
  let Ml = !1;
  new MutationObserver(() => {
    Ml || $t.names !== "scroll" || (Ml = !0, setTimeout(() => {
      Ml = !1, o.querySelectorAll(is).forEach((t) => {
        !t.dataset.glided && xl(t) && (t.dataset.glided = "1", Ad.observe(t));
      });
    }, 300));
  }).observe(o, { childList: !0, subtree: !0 });
  const ss = (t) => () => {
    Mt = t, Ra(), Re(), ze(), Pe();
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
    const e = Vn.get(t);
    if (!e || !Kt.classList.contains("open") || go) return !1;
    const { n: a, w: i } = bn(M.clientWidth), s = Kt.getBoundingClientRect().left - M.getBoundingClientRect().left, d = (u) => u * (i + fe) + e.cols * i + (e.cols - 1) * fe <= s;
    if (d(e.col)) return !1;
    const p = /* @__PURE__ */ new Set();
    Vn.forEach((u, x) => {
      if (x !== t) for (let C = u.row; C < u.row + u.rows; C++) for (let S = u.col; S < u.col + u.cols; S++) p.add(S + "," + C);
    });
    const f = (u, x) => {
      for (let C = x; C < x + e.rows; C++) for (let S = u; S < u + e.cols; S++) if (p.has(S + "," + C)) return !1;
      return !0;
    };
    for (let u = 0; u <= Qr; u++) for (let x = 0; x + e.cols <= a && d(x); x++)
      if (f(x, u))
        return _i(pe(), { ...Gn(), [t]: { col: x, row: u } }), ze(), !0;
    return !1;
  }
  const Ld = /^(light|switch|cover|climate|fan|lock|valve|media_player|humidifier|vacuum|scene|script|alarm_control_panel|water_heater|input_boolean)\./, Td = [["page", "Page"], ["cards", "Cards"], ["areas", "Areas"], ["favs", "Favourites"]];
  let Ci = "page";
  const Df = (t, e) => '<section class="hcRowsCard hcTrayList">' + t.map(([a, i]) => '<button class="hcRow hcConfigRow" type="button" ' + e + '="' + a + '"><span class="hcRowText"><span class="hcRowName">' + V(i) + '</span></span><span class="hcRowEnd">' + Pc + "</span></button>").join("") + "</section>", Ai = (t, e, a, i) => {
    t.classList.toggle("hcTrayIn", !!a), t.querySelector(".tfTrayHead .activityTitle").textContent = a ? i : e, t.querySelector(".tfTrayInner").scrollTop = 0;
  }, Ef = '<button class="back hcTrayBack" type="button" data-tray-back aria-label="Back">' + Ac + "</button>", Bf = (t) => t.matches('[data-tray="welcome"],[data-tray="phone"]') ? "page" : t.querySelector("[data-room-add]") ? "areas" : t.querySelector('[data-tray="favs"]') ? "favs" : "cards";
  function Sl(t = !1) {
    const e = Kt.querySelector(".tfTrayInner"), a = Kt.querySelector(".hcTrayTabs"), i = a.querySelector(".rubberIndicator");
    let s = !0;
    e.querySelectorAll(":scope>.tfTraySection").forEach((p) => {
      p.hidden = Bf(p) !== Ci, p.classList.toggle("hcFirst", !p.hidden && s), p.hidden || (s = !1);
    }), a.querySelectorAll("[data-tray-tab]").forEach((p) => {
      const f = p.dataset.trayTab === Ci;
      p.classList.toggle("active", f), p.setAttribute("aria-selected", String(f));
    });
    const d = a.querySelector(".tab.active");
    d != null && d.offsetWidth && (i.style.transition = "none", t ? Rs(i, i.offsetLeft, i.offsetWidth, d.offsetLeft, d.offsetWidth) : (i.style.left = d.offsetLeft + "px", i.style.width = d.offsetWidth + "px"));
  }
  const Kt = Object.assign(document.createElement("aside"), { className: "tfEditTray" });
  Kt.setAttribute("aria-label", "Edit custom dashboard"), Kt.innerHTML = '<button class="tfTrayTuck" type="button" data-tray-tuck></button><div class="tfTrayInner"><div class="tfTrayHead"><div class="activityTitle">Edit custom dashboard</div><button class="pill" type="button" data-tray-done>Done</button></div><div class="tabs rubberTabs hcTrayTabs" role="tablist" aria-label="Edit custom dashboard"><div class="rubberIndicator" aria-hidden="true"></div>' + Td.map(([t, e], a) => '<button class="tab segBtn' + (a ? "" : " active") + '" type="button" role="tab" aria-selected="' + !a + '" data-tray-tab="' + t + '">' + e + "</button>").join("") + '</div><section class="tfTraySection" data-tray="welcome"></section><section class="tfTraySection" data-tray="cards"></section><section class="tfTraySection" data-tray="weather"></section><section class="tfTraySection"><div class="sectionLabel">Tiles</div><p class="tfTrayNote">Remove a tile from its ⋯.</p><button class="pill tfTrayAdd hcAddBtn" type="button" data-tile-add aria-expanded="false">' + Ls + '<span>Add tile</span></button><div class="tfTrayPick" data-pick="tiles" hidden><input class="addInput" type="search" placeholder="Search devices" aria-label="Search devices" autocomplete="off" data-tile-search><ul class="tfTrayList" data-tray="tilepick"></ul></div></section><section class="tfTraySection"><div class="sectionLabel">Areas</div><p class="tfTrayNote">Which areas the Areas card shows. Drag to change their order, here and on Home.</p><button class="pill tfTrayAdd hcAddBtn" type="button" data-room-add aria-expanded="false">' + Ls + '<span>Add area</span></button><ul class="tfTrayList" data-tray="roompick" hidden></ul><ul class="tfTrayList hcHeList" data-tray="areas"></ul></section><section class="tfTraySection" data-tray="phone"></section><section class="tfTraySection"><div class="sectionLabel">Favourites</div><ul class="tfTrayList" data-tray="favs"></ul><button class="pill tfTrayAdd hcAddBtn" type="button" data-fav-add aria-expanded="false">' + Ls + '<span>Add favourite</span></button><div class="tfTrayPick" data-pick="favs" hidden><input class="addInput" type="search" placeholder="Search devices" aria-label="Search devices" autocomplete="off" data-fav-search><ul class="tfTrayList" data-tray="pick"></ul></div><div class="toggleRow tfTraySuggest" data-tray="favtitle"></div><div class="toggleRow tfTraySuggest" data-tray="suggest"></div></section></div>', h.appendChild(Kt);
  let go = !1, qo = !1, Wo = !1, fr = !1, pa = null, Vo = !1;
  const _l = {}, to = (t, e) => {
    if (_l[t] === e) return;
    _l[t] = e;
    const a = Kt.querySelector('[data-tray="' + t + '"]');
    a.innerHTML = e, ho(a);
  }, Cl = (t, e) => '<span class="tfTrayName"><span class="activityRowName">' + V(kt(t)) + '</span><span class="activityRowMeta">' + V(e) + "</span></span>", Pf = (t, e, a) => '<li class="tfTrayFav' + (e ? " off" : "") + '" data-tray-fav="' + V(t) + '"><span class="tfTrayGrip" aria-hidden="true">' + Tr + '</span><span class="tfIcon"' + ye(t, Oa(t)) + "></span>" + Cl(t, e ? "Hidden" + (Se.get(t) ? " · " + Se.get(t) : "") : Se.get(t) || Ie(t)) + '<button class="tfTrayBtn" type="button" data-fav-eye="' + V(t) + '" aria-pressed="' + !e + '" aria-label="' + (e ? "Show " : "Hide ") + V(kt(t)) + ' on the dashboard">' + (e ? Wu : Vg) + "</button>" + (a ? '<button class="tfTrayBtn" type="button" data-fav-remove="' + V(t) + '" aria-label="Remove ' + V(kt(t)) + ' from favourites">' + Ec + "</button>" : "<span></span>") + "</li>";
  function Al(t, e, a, i) {
    const s = t.trim().toLowerCase().split(/\s+/).filter(Boolean);
    return Object.keys(k).filter((p) => e(p) && !a.has(p) && k[p].state !== "unavailable").filter((p) => {
      const f = (kt(p) + " " + (Se.get(p) || "") + " " + p).toLowerCase();
      return s.every((u) => f.includes(u));
    }).sort((p, f) => (Se.get(p) || "~").localeCompare(Se.get(f) || "~") || kt(p).localeCompare(kt(f))).slice(0, 40).map((p) => '<li><button class="tfTrayPickItem" type="button" ' + i + '="' + V(p) + '"><span class="tfIcon"' + ye(p, Oa(p)) + "></span>" + Cl(p, Se.get(p) || "—") + "</button></li>").join("") || '<li class="tfTrayNote">Nothing matches.</li>';
  }
  const Rf = "https://www.home-assistant.io/dashboards/", Dd = {
    welcome: ["Welcome message", "<p>Shows a <strong>greeting</strong> above your home's name: good morning, afternoon or evening, then your name.</p>"],
    weather: ["Weather", "<p>The forecast card: now, the next hours in a sentence and the week ahead. Its <strong>Now</strong> opens the Weather page.</p>"],
    energy: ["Energy today", "<p>What your home has used and made today, hour by hour, with <strong>Electricity</strong>, <strong>Solar</strong>, <strong>Gas</strong> and <strong>Water</strong> under it. From your Energy dashboard.</p>"],
    favs: ["Favourite entities", "<p>The devices you use most, at the top of Home.</p><ul><li><strong>Drag</strong> one to change the order</li><li>Press <strong>×</strong> to take it off</li></ul>"],
    suggest: ["Suggested entities", "<p>Fills Favourites with devices you often use, after your own. They change as you use your home.</p>"],
    sums: ["Summaries", "<p>Each summary sums up one kind of thing across your home, like <strong>Lights</strong>: how many are on.</p><ul><li>Switch one off to hide it</li><li><strong>Drag</strong> one to change the order</li></ul>"]
  }, xe = Object.assign(document.createElement("aside"), { className: "tfEditTray hcHomeTray" });
  xe.setAttribute("aria-label", "Edit Home page"), xe.toggleAttribute("inert", !0);
  let bo = !1, Fa = !1, Ll = "", Tl = null, Li = "page";
  function Dl(t, e) {
    const a = xe.querySelector(".hcTrayTabs"), i = a == null ? void 0 : a.querySelector(".rubberIndicator"), s = a == null ? void 0 : a.querySelector(".tab.active");
    if (!(s != null && s.offsetWidth)) {
      requestAnimationFrame(() => {
        var d;
        return ((d = xe.querySelector(".hcTrayTabs .tab.active")) == null ? void 0 : d.offsetWidth) && Dl(t, e);
      });
      return;
    }
    i.style.transition = "none", t && e ? Rs(i, e.left, e.width, s.offsetLeft, s.offsetWidth) : (i.style.left = s.offsetLeft + "px", i.style.width = s.offsetWidth + "px");
  }
  const Un = (t) => '<button class="hcInfoBtn" type="button" data-info="' + t + '" aria-expanded="false" aria-label="About ' + V(Dd[t][0]) + '">' + Bc + "</button>", La = (t, e, a) => '<button class="switch' + (t ? " on" : "") + '" type="button" role="switch" aria-checked="' + t + '" aria-label="' + V(e) + '" ' + a + "></button>", El = (t) => '<button class="tfTrayBtn hcHeGrip" type="button" data-he-grip aria-label="Move ' + V(t) + '. Use the up and down arrows">' + Tr + "</button>", Ed = () => {
    var t;
    return ((t = Mt.home) == null ? void 0 : t.sumsWidth) === "fit";
  }, ls = () => {
    var t;
    return ((t = Mt.home) == null ? void 0 : t.favsAs) === "strip";
  }, mr = (t, e, a, i) => '<div class="hcHeLine hcHeChoiceLine"><span class="activityRowName">' + t + '</span><div class="themeChoice hcHeChoice" role="group" aria-label="' + V(t) + '">' + i.map(([s, d]) => '<button class="wxLayoutBtn" type="button" ' + e + '="' + s + '" aria-pressed="' + (a === s) + '">' + d + "</button>").join("") + "</div></div>", Bd = () => Xr(!0).filter((t) => Ar[t.key]).map((t) => t.key);
  function Yn() {
    var u, x, C, S, P, B, F;
    if (!bo) return;
    const t = Le(), e = (E) => '<li class="hcHeRow" data-he-id="' + V(E) + '">' + El(kt(E)) + '<span class="tfIcon"' + ye(E, Oa(E)) + "></span>" + Cl(E, Se.get(E) || Ie(E)) + '<button class="tfTrayBtn" type="button" data-he-remove="' + V(E) + '" aria-label="Take ' + V(kt(E)) + ' off Favourites">' + Ec + "</button></li>", a = (E) => {
      const q = Ar[E];
      return '<li class="hcHeRow hcHeSum" data-he-id="' + V(E) + '"' + (q.colour && Ya(q.colour) ? ' style="' + Ya(q.colour).slice(1) + '"' : "") + ">" + El(q.name) + '<span class="tfIcon"' + ye("", q.icon, q.name) + '></span><span class="activityRowName">' + V(q.name) + "</span>" + La(Js(E), q.name, 'data-he-sum="' + V(E) + '"') + "</li>";
    }, i = ((u = xe.querySelector("[data-he-search]")) == null ? void 0 : u.value) || "", s = [["page", "Page"], ["favs", "Favourites"], ["sums", "Summaries"], ["areas", "Areas"]], d = new Set(((x = Mt.home) == null ? void 0 : x.areasOff) || []), p = (E) => '<li class="hcHeRow" data-he-id="' + V(E.id) + '">' + El(E.name) + '<span class="tfIcon"><span class="tfAreaGlyph"' + ye("area:" + E.id, E.icon || "mdi:texture-box", E.name) + '></span></span><span class="activityRowName">' + V(E.name) + "</span>" + La(!d.has(E.id), "Show " + E.name + " on Home", 'data-he-area="' + V(E.id) + '"') + "</li>", f = {
      page: '<div class="hcHeLine"><span class="activityRowName">Welcome message</span>' + Un("welcome") + La(rl(), "Welcome message", "data-he-welcome") + "</div>" + // the weather card and Energy today, where the house has them
      (mn() ? '<div class="hcHeLine"><span class="activityRowName">Weather</span>' + Un("weather") + La(!!((C = Mt.home) != null && C.weather), "Weather", 'data-he-card="weather"') + "</div>" : "") + (Qa != null && Qa.length ? '<div class="hcHeLine"><span class="activityRowName">Energy today</span>' + Un("energy") + La(!!((S = Mt.home) != null && S.energy), "Energy today", 'data-he-card="energy"') + "</div>" : "") + mr("Cards", "data-he-cards-as", vd(), [["stacked", "Stacked"], ["rows", "Rows"]]) + '<hr class="hcHeRule"><div class="hcHeLine"><span class="activityRowName">Group by floor</span>' + La(Fo("byFloor"), "Group by floor", 'data-he-flag="byFloor"') + "</div>" + mr("Layout", "data-he-area-layout", hl(), [["rows", "Rows"], ["columns", "Columns"], ["bento", "Bento"]]) + (hl() === "bento" ? '<div class="hcHeLine"><span class="activityRowName">Floors as boxes</span>' + La(Fo("bentoBoxes"), "Floors as boxes", 'data-he-flag="bentoBoxes"') + '</div><div class="hcHeLine"><span class="activityRowName">Mixed sizes</span>' + La(Fo("bentoMixed"), "Mixed sizes", 'data-he-flag="bentoMixed"') + "</div>" : "") + mr("Area cards", "data-he-area-size", wd(), [["s", "Small"], ["m", "Medium"], ["l", "Large"]]) + // Fit together (Matt, 17 Nov): the areas as a neat block, not spread over every column that fits
      '<div class="hcHeLine"><span class="activityRowName">Fit together</span>' + La(!!((P = Mt.home) != null && P.fitTogether), "Fit together", "data-he-fit") + "</div>",
      favs: '<div class="hcHeLine"><span class="activityRowName">Show favourites</span>' + La(((B = Mt.home) == null ? void 0 : B.favs) !== !1, "Show favourites", 'data-he-card="favs"') + '</div><hr class="hcHeRule"><div class="hcHeLabel"><span class="activityRowName">Favourite entities</span>' + Un("favs") + "</div>" + mr("Show as", "data-he-favs-as", ls() ? "strip" : "card", [["card", "Card"], ["strip", "Strip"]]) + (ls() ? "" : '<div class="hcHeLine"><span class="activityRowName">Title</span>' + La(Fo("favsTitle"), "Title", 'data-he-flag="favsTitle"') + "</div>") + '<ul class="tfTrayList hcHeList" data-he-list="favs">' + (t.map(e).join("") || '<li class="tfTrayNote">No favourites yet.</li>') + '</ul><button class="pill tfTrayAdd hcAddBtn" type="button" data-he-add aria-expanded="' + Fa + '">' + Ls + '<span>Add favourite</span></button><div class="tfTrayPick" data-he-pick' + (Fa ? "" : " hidden") + '><input class="addInput" type="search" placeholder="Search devices" aria-label="Search devices" autocomplete="off" data-he-search value="' + V(i) + '"><ul class="tfTrayList">' + (Fa ? Al(i, (E) => Ld.test(E), new Set(t), "data-he-pick-id") : "") + '</ul></div><hr class="hcHeRule"><div class="hcHeLine"><span class="activityRowName">Suggested entities</span>' + Un("suggest") + La(wa(), "Suggested entities", "data-he-suggest") + "</div>",
      sums: '<div class="hcHeLine"><span class="activityRowName">Show summaries</span>' + Un("sums") + La(((F = Mt.home) == null ? void 0 : F.sums) !== !1, "Show summaries", 'data-he-card="sums"') + "</div>" + mr("Width", "data-he-sums-width", Ed() ? "fit" : "match", [["match", "Match the cards"], ["fit", "Fit the summaries"]]) + '<hr class="hcHeRule"><ul class="tfTrayList hcHeList" data-he-list="sums">' + Bd().map(a).join("") + "</ul>",
      areas: '<p class="tfTrayNote">Which areas show on Home. Drag to change their order, here and on the custom dashboard.</p><ul class="tfTrayList hcHeList" data-he-list="areas">' + ll().map(p).join("") + "</ul>"
    };
    xe.querySelector("[data-he-body]").innerHTML = // the note about the areas page first (Matt, 12 Nov: "to the top of the rollover"), as Home Assistant's dialog has it
    '<p class="tfTrayNote hcHeAreasNote">You can rearrange your floors and areas in the order that best represents your house on the <button type="button" class="hcHeLink" data-path="/config/areas/dashboard">areas page</button>.</p><div class="tabs rubberTabs hcTrayTabs" role="tablist" aria-label="Edit Home page"><div class="rubberIndicator" aria-hidden="true"></div>' + s.map(([E, q]) => '<button class="tab segBtn' + (E === Li ? " active" : "") + '" type="button" role="tab" aria-selected="' + (E === Li) + '" data-he-tab="' + E + '">' + q + "</button>").join("") + "</div>" + Df(s, "data-he-go") + '<div class="hcHeTabBody" role="tabpanel">' + f[Li] + "</div>", Dl(!1), ho(xe);
  }
  const wn = (t) => {
    Mt = { ...Mt, ...t }, Ra(), Re(), Yn();
  }, Ta = (t) => wn({ home: { ...Mt.home || {}, ...t } });
  function Bl(t) {
    Zn(), bo = t, Fa = !1, xe.classList.toggle("open", t), xe.toggleAttribute("inert", !t), h.classList.toggle("hcHomeEditing", t), g && M && ze();
    const e = l("dashEditNav"), a = xe.querySelector(".tfTrayHead");
    e && t && (Tl = e.parentElement, a.appendChild(e)), e && !t && Tl && Tl.appendChild(e), e && (e.classList.toggle("active", t), e.setAttribute("aria-pressed", String(t)), e.setAttribute("aria-label", t ? "Done editing Home" : "Edit Home page"), e.title = t ? "Done" : "Edit", e.innerHTML = t ? Vu : Ts), t ? (Ll = JSON.stringify(Mt), Yn(), Ai(xe, "Edit Home page", null)) : Ll && JSON.stringify(Mt) !== Ll && Aa("Changes saved");
  }
  xe.innerHTML = '<div class="tfTrayInner"><div class="tfTrayHead">' + Ef + '<div class="activityTitle">Edit Home page</div></div><div class="hcHeBody" data-he-body></div></div>', h.appendChild(xe);
  let jo = null;
  const eo = Object.assign(document.createElement("div"), { className: "card hcInfoPop", hidden: !0 });
  eo.setAttribute("role", "dialog"), h.appendChild(eo);
  function Zn() {
    jo && (jo.setAttribute("aria-expanded", "false"), jo = null, eo.hidden = !0);
  }
  function Pd(t) {
    const e = jo;
    if (Zn(), e === t) return;
    const [a, i] = Dd[t.dataset.info];
    eo.setAttribute("aria-label", a), eo.innerHTML = '<div class="hcInfoTitle">' + V(a) + '</div><div class="hcInfoText">' + i + '</div><a class="hcInfoMore" href="' + Rf + '" target="_blank" rel="noopener">Learn more</a>', eo.hidden = !1, jo = t, t.setAttribute("aria-expanded", "true");
    const s = t.getBoundingClientRect(), d = eo.offsetWidth, p = eo.offsetHeight;
    eo.style.left = Math.max(8, Math.min(innerWidth - d - 8, s.left + s.width / 2 - d / 2)) + "px", eo.style.top = (s.bottom + 8 + p > innerHeight - 8 ? Math.max(8, s.top - 8 - p) : s.bottom + 8) + "px";
  }
  o.addEventListener("pointerdown", (t) => {
    jo && !t.composedPath().some((e) => e === eo || e === jo) && Zn();
  }, !0), o.addEventListener("keydown", (t) => {
    var e;
    if (t.key === "Escape") {
      if (jo) {
        t.stopPropagation();
        const a = jo;
        Zn(), a.focus();
        return;
      }
      if (Fa) {
        t.stopPropagation(), Fa = !1, Yn();
        return;
      }
      bo && (t.stopPropagation(), Bl(!1), (e = l("dashEditNav")) == null || e.focus());
    }
  }, !0);
  const Hf = (t) => t.dataset.heList === "favs" ? Le() : t.dataset.heList === "areas" ? ll().map((e) => e.id) : Bd(), Rd = (t, e) => t.dataset.heList === "favs" ? wn({ favourites: e }) : t.dataset.heList === "areas" ? (wn({ areaOrder: e }), ze()) : Ta({ sumOrder: e });
  xe.addEventListener("keydown", (t) => {
    var f;
    const e = t.target.closest("[data-he-grip]");
    if (!e || !["ArrowUp", "ArrowDown"].includes(t.key)) return;
    t.preventDefault();
    const a = e.closest("[data-he-id]"), i = a.parentElement, s = Hf(i), d = s.indexOf(a.dataset.heId), p = d + (t.key === "ArrowUp" ? -1 : 1);
    p < 0 || p >= s.length || (s.splice(p, 0, s.splice(d, 1)[0]), Rd(i, s), (f = xe.querySelector('[data-he-list="' + i.dataset.heList + '"] [data-he-id="' + CSS.escape(a.dataset.heId) + '"] [data-he-grip]')) == null || f.focus());
  }), xe.addEventListener("pointerdown", (t) => {
    const e = t.target.closest("[data-he-grip]");
    if (!e || t.button !== 0) return;
    const a = e.closest("[data-he-list]"), i = a.dataset.heList;
    Ol(t, e.closest("[data-he-id]"), "heId", (s) => Rd(a, s), (s) => xe.querySelector('[data-he-list="' + i + '"] [data-he-id="' + CSS.escape(s) + '"]'));
  }), xe.addEventListener("input", (t) => {
    if (t.target.matches("[data-he-search]")) {
      const e = t.target.selectionStart;
      Yn();
      const a = xe.querySelector("[data-he-search]");
      a.focus(), a.setSelectionRange(e, e);
    }
  }), xe.addEventListener("click", (t) => {
    var q, D, X, H;
    const e = t.target, a = e.closest("[data-info]");
    if (a) {
      Pd(a);
      return;
    }
    const i = e.closest("[data-he-go]");
    if (i) {
      Li = i.dataset.heGo, Fa = !1, Zn(), Yn(), Ai(xe, "Edit Home page", Li, i.textContent);
      return;
    }
    if (e.closest("[data-tray-back]")) {
      Zn(), Ai(xe, "Edit Home page", null);
      return;
    }
    const s = e.closest("[data-he-tab]");
    if (s) {
      const st = xe.querySelector(".hcTrayTabs .rubberIndicator"), Tt = { left: st.offsetLeft, width: st.offsetWidth };
      Li = s.dataset.heTab, Fa = !1, Zn(), Yn(), Dl(!0, Tt), xe.querySelector(".tfTrayInner").scrollTop = 0;
      return;
    }
    if (e.closest("[data-he-welcome]")) {
      Ta({ welcome: !rl() });
      return;
    }
    const d = e.closest("[data-he-card]");
    if (d) {
      const st = d.dataset.heCard, Tt = ["sums", "favs"].includes(st) ? ((q = Mt.home) == null ? void 0 : q[st]) !== !1 : !!((D = Mt.home) != null && D[st]);
      Ta({ [st]: !Tt });
      return;
    }
    const p = e.closest("[data-he-favs-as]");
    if (p) {
      Ta({ favsAs: p.dataset.heFavsAs });
      return;
    }
    const f = e.closest("[data-he-sums-width]");
    if (f) {
      Ta({ sumsWidth: f.dataset.heSumsWidth });
      return;
    }
    const u = e.closest("[data-he-area-size]");
    if (u) {
      Ta({ areaSize: u.dataset.heAreaSize });
      return;
    }
    const x = e.closest("[data-he-area-layout]");
    if (x) {
      Ta({ areaLayout: x.dataset.heAreaLayout });
      return;
    }
    if (e.closest("[data-he-fit]")) {
      Ta({ fitTogether: !((X = Mt.home) != null && X.fitTogether) });
      return;
    }
    const C = e.closest("[data-he-cards-as]");
    if (C) {
      Ta({ cardsAs: C.dataset.heCardsAs });
      return;
    }
    const S = e.closest("[data-he-flag]");
    if (S) {
      const st = S.dataset.heFlag;
      Ta({ [st]: !Fo(st) }), st === "favsTitle" && qa();
      return;
    }
    if (e.closest("[data-he-suggest]")) {
      wn({ suggest: !wa() });
      return;
    }
    const P = e.closest("[data-he-area]");
    if (P) {
      const st = new Set(((H = Mt.home) == null ? void 0 : H.areasOff) || []), Tt = P.dataset.heArea;
      st.has(Tt) ? st.delete(Tt) : st.add(Tt), Ta({ areasOff: [...st] });
      return;
    }
    const B = e.closest("[data-he-sum]");
    if (B) {
      const st = B.dataset.heSum, Tt = !Js(st), lt = Mt.home || {};
      Ta(Nu.includes(st) ? { shownSums: Tt ? [...lt.shownSums || [], st] : (lt.shownSums || []).filter((pt) => pt !== st) } : { hiddenSums: Tt ? (lt.hiddenSums || []).filter((pt) => pt !== st) : [...lt.hiddenSums || [], st] });
      return;
    }
    const F = e.closest("[data-he-remove]");
    if (F) {
      wn({ favourites: Le().filter((st) => st !== F.dataset.heRemove) });
      return;
    }
    if (e.closest("[data-he-add]")) {
      Fa = !Fa, Yn(), Fa && xe.querySelector("[data-he-search]").focus({ preventScroll: !0 });
      return;
    }
    const E = e.closest("[data-he-pick-id]");
    E && (Fa = !1, xe.querySelector("[data-he-search]").value = "", wn({ favourites: [...Le(), E.dataset.hePickId] }));
  });
  function Pe() {
    var C, S, P;
    const t = ya && h.classList.contains("tfBoard");
    if (Kt.classList.toggle("open", t), Kt.classList.toggle("tucked", t && go), Kt.toggleAttribute("inert", !t), t || (Vo = !1), qd(), !t) return;
    const e = Kt.querySelector("[data-tray-tuck]");
    e.innerHTML = go ? Ac : Pc, e.setAttribute("aria-expanded", String(!go)), e.setAttribute("aria-label", go ? "Show the edit tray" : "Tuck the edit tray away");
    const a = pe().hidden.filter((B) => !No.includes(B) && zn().some((F) => F.key === B)), i = (B, F) => '<button class="tfTrayCard" type="button" data-tray-card="' + V(B) + '" aria-label="' + V(Ia(B)) + ": drag it onto the board, or press to " + F + '"><span class="tfTrayGrip" aria-hidden="true">' + Tr + "</span>" + V(Ia(B)) + "</button>", s = a.filter((B) => !Ui.includes(B)), d = Ui.filter((B) => a.includes(B));
    to("welcome", '<div class="hcHeLine"><span class="activityRowName">Welcome message</span>' + Un("welcome") + '<button class="switch' + (pe().welcome ? " on" : "") + '" type="button" role="switch" aria-checked="' + !!pe().welcome + '" aria-label="Welcome message" data-dash-welcome></button></div><div class="hcHeLine"><span class="activityRowName">Show summaries</span><button class="switch' + ((C = Mt.dash) != null && C.sumsOff ? "" : " on") + '" type="button" role="switch" aria-checked="' + !((S = Mt.dash) != null && S.sumsOff) + '" aria-label="Show summaries" data-dash-sums></button></div>'), requestAnimationFrame(() => Sl(!1)), to("cards", '<div class="sectionLabel">Hidden and new cards</div>' + (s.length ? '<div class="tfTrayCards">' + s.map((B) => i(B, "put it back")).join("") + "</div>" : '<p class="tfTrayNote">Cards you hide, and new ones, wait here.</p>')), to("weather", '<div class="sectionLabel">Weather</div>' + (d.length ? `<p class="tfTrayNote">The Weather page's widgets. Drag one onto the board, or press to add it.</p><div class="tfTrayCards">` + d.map((B) => i(B, "add it")).join("") + "</div>" : '<p class="tfTrayNote">Every weather widget is on the board.</p>')), to("phone", '<div class="sectionLabel">Phone</div><p class="tfTrayNote">' + (pe().phone ? "Phones have an order of their own." : "Phones follow the board's order.") + '</p><button class="pill tfTrayAdd" type="button" data-phone-toggle aria-pressed="' + Vo + '">' + (Vo ? "Hide the phone" : "Show the phone") + "</button>");
    const p = new Set(Mt.favHidden || []), f = Le(), u = [...f, ...[...p].filter((B) => !f.includes(B) && k[B])];
    to("favs", u.map((B) => Pf(B, p.has(B), f.includes(B))).join("") || '<li class="tfTrayNote">No favourites yet.</li>'), Kt.querySelector('[data-pick="tiles"]').hidden = !Wo, Kt.querySelector("[data-tile-add]").setAttribute("aria-expanded", String(Wo)), Wo && to("tilepick", Al(Kt.querySelector("[data-tile-search]").value, (B) => Ni.includes(B.split(".")[0]), new Set(as()), "data-tile-pick")), Kt.querySelector('[data-tray="roompick"]').hidden = !fr, Kt.querySelector("[data-room-add]").setAttribute("aria-expanded", String(fr));
    const x = new Set(((P = Mt.dash) == null ? void 0 : P.areasOff) || []);
    if (to("areas", zt(Ct).map((B) => '<li class="hcHeRow" data-area-id="' + V(B.id) + '"><button class="tfTrayBtn hcHeGrip" type="button" data-area-grip aria-label="Move ' + V(B.name) + '. Use the up and down arrows">' + Tr + '</button><span class="tfIcon"><span class="tfAreaGlyph"' + ye("area:" + B.id, B.icon || "mdi:texture-box", B.name) + '></span></span><span class="activityRowName">' + V(B.name) + '</span><button class="switch' + (x.has(B.id) ? "" : " on") + '" type="button" role="switch" aria-checked="' + !x.has(B.id) + '" aria-label="Show ' + V(B.name) + ' in the Areas card" data-area-on="' + V(B.id) + '"></button></li>').join("")), fr) {
      const B = new Set(as());
      to("roompick", zt(Ct).filter((F) => !B.has("room:" + F.id)).map((F) => '<li><button class="tfTrayPickItem" type="button" data-room-pick="' + V(F.id) + '"><span class="tfIcon"><span class="tfAreaGlyph"' + ye("area:" + F.id, F.icon || "mdi:texture-box", F.name) + '></span></span><span class="tfTrayName"><span class="activityRowName">' + V(F.name) + "</span></span></button></li>").join("") || '<li class="tfTrayNote">Every area is on the board.</li>');
    }
    Kt.querySelector('[data-pick="favs"]').hidden = !qo, Kt.querySelector("[data-fav-add]").setAttribute("aria-expanded", String(qo)), qo && to("pick", Al(Kt.querySelector("[data-fav-search]").value, (B) => Ld.test(B), new Set(Le()), "data-fav-pick")), to("favtitle", '<div><strong>Title</strong><div class="status">Favourites, at the top of the card.</div></div><button class="switch' + (ts() ? " on" : "") + '" type="button" role="switch" aria-checked="' + ts() + '" data-fav-title aria-label="Title"></button>'), to("suggest", '<div><strong>Show suggestions</strong><div class="status">Fills the card after your favourites.</div></div><button class="switch' + (wa() ? " on" : "") + '" type="button" role="switch" aria-checked="' + wa() + '" data-fav-suggest aria-label="Show suggestions"></button>');
  }
  const Kn = (t) => {
    Mt = { ...Mt, ...t }, Ra(), Re(), Pe();
  };
  function Hd(t, e) {
    const a = Mt, i = new Set(Mt.favHidden || []);
    e ? i.delete(t) : i.add(t), Kn({ favHidden: [...i] }), e ? Aa(kt(t) + " put back") : Aa(kt(t) + " hidden", ss(a));
  }
  const Of = (t) => {
    const e = Mt;
    Kn({ favourites: Le().filter((a) => a !== t), favHidden: (Mt.favHidden || []).filter((a) => a !== t) }), Aa(kt(t) + " removed from favourites", ss(e));
  }, Nf = (t) => {
    Kn({ favourites: [...Le().filter((e) => e !== t), t], favHidden: (Mt.favHidden || []).filter((e) => e !== t) }), Aa(kt(t) + " added to favourites");
  };
  Kt.addEventListener("click", (t) => {
    var a, i, s;
    const e = t.target.closest("button");
    if (e) {
      if (e.hasAttribute("data-tray-tab")) {
        Ci = e.dataset.trayTab, Sl(!0), Kt.querySelector(".tfTrayInner").scrollTop = 0;
        return;
      }
      if (e.hasAttribute("data-tray-go")) {
        Ci = e.dataset.trayGo, Sl(!1), Ai(Kt, "Edit custom dashboard", Ci, Td.find(([d]) => d === Ci)[1]);
        return;
      }
      if (e.hasAttribute("data-tray-back")) {
        Ai(Kt, "Edit custom dashboard", null);
        return;
      }
      if (e.hasAttribute("data-tray-done")) wl(!1);
      else if (e.hasAttribute("data-info")) Pd(e);
      else if (e.hasAttribute("data-dash-sums"))
        jn({ ...cl(), hidden: cl().hidden.filter((d) => d !== "sums"), sumsOff: !((a = Mt.dash) != null && a.sumsOff) }), Re(), Pe();
      else if (e.hasAttribute("data-dash-welcome")) {
        const d = pe();
        jn({ ...d, welcome: !d.welcome }), Re(), Pe();
      } else if (e.hasAttribute("data-tray-tuck"))
        go = !go, Pe();
      else if (e.hasAttribute("data-phone-toggle"))
        Vo = !Vo, Pe(), Vo && ((i = ka.querySelector("[data-phone-key]")) == null || i.focus({ preventScroll: !0 }));
      else if (e.dataset.trayCard)
        t.detail === 0 && (vl(e.dataset.trayCard), Pe());
      else if (e.dataset.favEye) Hd(e.dataset.favEye, e.getAttribute("aria-pressed") !== "true");
      else if (e.dataset.favRemove) Of(e.dataset.favRemove);
      else if (e.hasAttribute("data-fav-add"))
        qo = !qo, Pe(), qo && Kt.querySelector("[data-fav-search]").focus({ preventScroll: !0 });
      else if (e.dataset.favPick) Nf(e.dataset.favPick);
      else if (e.hasAttribute("data-tile-add"))
        Wo = !Wo, Pe(), Wo && Kt.querySelector("[data-tile-search]").focus({ preventScroll: !0 });
      else if (e.dataset.tilePick) _d(e.dataset.tilePick);
      else if (e.hasAttribute("data-room-add"))
        fr = !fr, Pe();
      else if (e.dataset.roomPick) _d("room:" + e.dataset.roomPick);
      else if (e.dataset.areaOn) {
        const d = new Set(((s = Mt.dash) == null ? void 0 : s.areasOff) || []);
        d.has(e.dataset.areaOn) ? d.delete(e.dataset.areaOn) : d.add(e.dataset.areaOn), jn({ ...pe(), areasOff: [...d] }), Re(), Pe();
      } else e.hasAttribute("data-fav-suggest") ? Kn({ suggest: !wa() }) : e.hasAttribute("data-fav-title") && (Kn({ favsTitle: !ts() }), qa());
    }
  }), Kt.addEventListener("input", (t) => {
    t.target.matches("[data-fav-search],[data-tile-search]") && Pe();
  });
  const Od = (t) => {
    Mt = { ...Mt, areaOrder: t }, Ra(), Re(), Pe();
  };
  Kt.addEventListener("keydown", (t) => {
    var p, f, u;
    const e = (f = (p = t.target).closest) == null ? void 0 : f.call(p, "[data-area-grip]");
    if (!e || !["ArrowUp", "ArrowDown"].includes(t.key)) return;
    t.preventDefault();
    const a = e.closest("[data-area-id]").dataset.areaId, i = zt(Ct).map((x) => x.id), s = i.indexOf(a), d = s + (t.key === "ArrowUp" ? -1 : 1);
    d < 0 || d >= i.length || (i.splice(d, 0, i.splice(s, 1)[0]), Od(i), (u = Kt.querySelector('[data-area-id="' + CSS.escape(a) + '"] [data-area-grip]')) == null || u.focus());
  }), Kt.addEventListener("pointerdown", (t) => {
    const e = t.target.closest("[data-area-grip]");
    !e || t.button !== 0 || Ol(t, e.closest("[data-area-id]"), "areaId", Od, (a) => Kt.querySelector('[data-area-id="' + CSS.escape(a) + '"]'));
  });
  const zo = window.visualViewport, Pl = () => {
    if (!zo) return;
    const t = Math.max(0, Math.round(window.innerHeight - zo.height - zo.offsetTop));
    Kt.style.bottom = t > 40 ? t + "px" : "";
  };
  zo == null || zo.addEventListener("resize", Pl), zo == null || zo.addEventListener("scroll", Pl), Kt.addEventListener("focusin", (t) => {
    var e, a;
    (a = (e = t.target).matches) != null && a.call(e, "input") && setTimeout(() => {
      Pl(), t.target.scrollIntoView({ block: "center", behavior: "smooth" });
    }, 350);
  }), Kt.addEventListener("keydown", (t) => {
    var a, i;
    const e = !!((i = (a = t.target).closest) != null && i.call(a, '[data-pick="tiles"],[data-tile-add]'));
    t.key !== "Escape" || !(e ? Wo : qo) || (t.stopPropagation(), e ? Wo = !1 : qo = !1, Pe(), Kt.querySelector(e ? "[data-tile-add]" : "[data-fav-add]").focus({ preventScroll: !0 }));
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
      const P = !go && S.clientX >= Kt.getBoundingClientRect().left;
      if (a === "card") {
        const E = M.getBoundingClientRect(), { w: q } = bn(M.clientWidth);
        ne = !P && S.clientX >= E.left && S.clientX <= E.right && S.clientY >= E.top + gn ? { key: i, col: Math.max(0, Math.floor((S.clientX - E.left) / (q + fe))), row: Math.max(0, Math.floor((S.clientY - E.top - gn) / Na)), fromTray: !0 } : null, f || (f = requestAnimationFrame(() => {
          f = 0, ze();
        }));
        return;
      }
      const B = M.querySelector(".tfDash-favs"), F = B == null ? void 0 : B.getBoundingClientRect();
      if (pa = null, F && !P && S.clientX >= F.left && S.clientX <= F.right && S.clientY >= F.top && S.clientY <= F.bottom) {
        let E = 1 / 0;
        B.querySelectorAll('[data-k^="fav:"]').forEach((q, D) => {
          const X = q.getBoundingClientRect(), H = Math.hypot(S.clientX - (X.left + X.width / 2), S.clientY - (X.top + X.height / 2));
          H < E && (E = H, pa = { i: D, r: X, after: S.clientX > X.left + X.width / 2 });
        }), pa || (pa = { i: 0, r: null, after: !1 });
      }
      pa != null && pa.r ? (u.isConnected || h.appendChild(u), Object.assign(u.style, { left: (pa.after ? pa.r.right : pa.r.left) - 2 + "px", top: pa.r.top + 8 + "px", height: pa.r.height - 16 + "px" })) : u.remove();
    }, C = () => {
      if (window.removeEventListener("pointermove", x), window.removeEventListener("pointerup", C), window.removeEventListener("pointercancel", C), cancelAnimationFrame(f), p == null || p.remove(), u.remove(), a === "card") {
        if (!p) vl(i);
        else if (ne != null && ne.fromTray) {
          ze();
          const E = Ia(i) + Md(i), q = pe(), D = Gn();
          ne = null, _i({ ...q, hidden: q.hidden.filter((X) => X !== i) }, D), Aa(E);
        }
        ne = null, ze(), Re(), Pe();
        return;
      }
      if (!pa) return;
      const S = new Set(Mt.favHidden || []);
      S.delete(i);
      const P = Le().filter((E) => E !== i), B = P.filter((E) => !S.has(E)), F = B[Math.min(pa.i + (pa.after ? 1 : 0), B.length)];
      P.splice(F ? P.indexOf(F) : P.length, 0, i), pa = null, Kn({ favourites: P, favHidden: [...S] }), Aa(kt(i) + " put back");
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
  }, Fd = 136, If = 288, Ff = 0.8, qf = { wx: "mdi:weather-partly-cloudy", areas: "mdi:home", favs: "mdi:star", act: "mdi:history", energy: "mdi:lightning-bolt", avg: "mdi:chart-line", aq: "mdi:air-filter", pollen: "mdi:flower-pollen", radar: "mdi:radar" }, ka = Object.assign(document.createElement("aside"), { className: "tfMiniPhone" });
  ka.setAttribute("aria-label", "Phone order"), ka.innerHTML = '<div class="tfPhoneHead"><div class="activityTitle">Phone</div><button class="tfTrayBtn" type="button" data-phone-close aria-label="Close the phone">' + Ec + '</button></div><p class="tfTrayNote" data-phone="note"></p><div class="tfPhoneScreen"><div class="tfPhoneList" data-phone="list"></div></div>', h.appendChild(ka);
  let Rl = "";
  function qd() {
    var f;
    const t = Vo && ya && h.classList.contains("tfBoard") && !go;
    if (ka.classList.toggle("open", t), ka.toggleAttribute("inert", !t), !t) return;
    const e = dl().filter((u) => !pe().hidden.includes(u.key)), a = e.length, i = (u) => Math.round(u * Ff * 10) / 10 + "px", s = (u, x) => {
      const C = u.el.classList.contains("tfDac"), S = u.tile ? C ? If : Fd : Id[u.key] || Fd;
      return '<button class="tfPhoneBlock' + (u.tile ? " tile" : "") + '" type="button" data-phone-key="' + V(u.key) + '" style="min-height:' + i(S) + '" aria-label="' + V(Ia(u.key) + ", " + (x + 1) + " of " + a + ". Drag, or use the arrow keys, to move it") + '"><span class="tfIcon"' + (u.tile ? ye(u.key, Oa(u.key)) : ye(u.key, qf[u.key])) + '></span><span class="tfPhoneName">' + V(Ia(u.key)) + "</span></button>";
    }, d = '<div class="tfPhoneTitle">' + V(((f = M.querySelector(".tfDashTitle")) == null ? void 0 : f.textContent) || "") + '</div><div class="tfPhoneBlock fixed" style="min-height:' + i(Id.sums) + '"><span class="tfPhoneName">' + V(Ia("sums")) + "</span></div>" + e.map(s).join("");
    if (ka.querySelector('[data-phone="note"]').innerHTML = pe().phone ? 'Phones use this order. <button class="tfLinkBtn" type="button" data-phone-reset>Follow the board</button>' : "Phones follow the board. Drag a card to give them an order of their own.", d === Rl) return;
    Rl = d;
    const p = ka.querySelector('[data-phone="list"]');
    p.innerHTML = d, ho(p);
  }
  function Wd(t, e) {
    var a;
    jn({ ...pe(), phone: t }), Pe(), e && ((a = ka.querySelector('[data-phone-key="' + CSS.escape(e) + '"]')) == null || a.focus({ preventScroll: !0 }));
  }
  const Hl = () => [...ka.querySelectorAll("[data-phone-key]")].map((t) => t.dataset.phoneKey);
  function Wf(t, e) {
    t.preventDefault();
    const a = e.parentElement, i = ka.querySelector(".tfPhoneScreen"), s = Hl().join();
    e.classList.add("moving");
    const d = (f) => {
      const u = i.getBoundingClientRect();
      f.clientY > u.bottom - 40 ? i.scrollTop += 12 : f.clientY < u.top + 40 && (i.scrollTop -= 12);
      const x = [...a.querySelectorAll("[data-phone-key]")].find((P) => {
        const B = P.getBoundingClientRect();
        return P !== e && f.clientX >= B.left && f.clientX <= B.right && f.clientY >= B.top && f.clientY <= B.bottom;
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
  ka.addEventListener("pointerdown", (t) => {
    const e = t.target.closest("[data-phone-key]");
    e && t.button <= 0 && Wf(t, e);
  }), ka.addEventListener("click", (t) => {
    var a;
    const e = t.target.closest("button");
    if (e != null && e.hasAttribute("data-phone-close"))
      Vo = !1, Pe(), (a = Kt.querySelector("[data-phone-toggle]")) == null || a.focus({ preventScroll: !0 });
    else if (e != null && e.hasAttribute("data-phone-reset")) {
      const { phone: i, ...s } = pe();
      jn(s), Pe();
    }
  }), ka.addEventListener("keydown", (t) => {
    var p, f, u, x;
    if (t.key === "Escape") {
      t.stopPropagation(), Vo = !1, Pe(), (p = Kt.querySelector("[data-phone-toggle]")) == null || p.focus({ preventScroll: !0 });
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
    const d = Oe.drag, p = $e(), f = 1 + d.lift / 100, u = [...e.parentElement.children].filter((Lt) => Lt.dataset[a]), x = u.indexOf(e), C = u.map((Lt) => Lt.getBoundingClientRect()), S = u.length - 1, P = C[x].height + (u.length > 1 ? C[1].top - C[0].bottom : 0), B = (Lt) => C[Lt].top + C[Lt].height / 2, F = t.clientY, E = C[0].top - C[x].top, q = C[S].top - C[x].top;
    let D = 0, X = 0, H = 0, st = 1, Tt = x, lt = 0;
    e.classList.add("hcListDragging"), u.forEach((Lt) => {
      Lt !== e && (Lt.style.transition = p ? "none" : "transform " + d.gap + "ms " + Ne.land);
    });
    const pt = () => {
      if (lt = requestAnimationFrame(pt), p) {
        X = D, e.style.transform = "translateY(" + X + "px)";
        return;
      }
      H = gc(H, D - X, d.pull / 100, d.keep / 100), X += H, st += (f - st) * 0.25;
      const Lt = Math.min(Math.abs(H) / 48, 1);
      e.style.transform = "translateY(" + X.toFixed(2) + "px) scale(" + (st * (1 - 0.063 * Lt)).toFixed(4) + "," + (st * (1 + 0.1 * Lt)).toFixed(4) + ")";
    };
    lt = requestAnimationFrame(pt);
    const Bt = (Lt) => {
      D = Math.max(E, Math.min(q, Lt.clientY - F));
      const Ot = B(x) + D, jt = u.filter((te, ge) => ge !== x && B(ge) < Ot).length;
      jt !== Tt && (Tt = jt, u.forEach((te, ge) => {
        te !== e && (te.style.transform = x < Tt && ge > x && ge <= Tt ? "translateY(" + -P + "px)" : Tt < x && ge >= Tt && ge < x ? "translateY(" + P + "px)" : "");
      }));
    }, wt = () => {
      window.removeEventListener("pointermove", Bt), window.removeEventListener("pointerup", wt), window.removeEventListener("pointercancel", wt), cancelAnimationFrame(lt);
      const Lt = e.getBoundingClientRect(), Ot = e.dataset[a];
      u.forEach((aa) => {
        aa.style.transition = "none", aa.style.transform = "";
      }), e.classList.remove("hcListDragging");
      const jt = u.map((aa) => aa.dataset[a]);
      jt.splice(Tt, 0, jt.splice(x, 1)[0]), i(jt);
      const te = s(Ot) || e;
      if (requestAnimationFrame(() => u.forEach((aa) => {
        aa.style.transition = "";
      })), p) return;
      const ge = te.getBoundingClientRect(), xn = Lt.top + Lt.height / 2 - (ge.top + ge.height / 2);
      te.classList.add("hcListLanding"), te.animate([{ transform: "translateY(" + xn + "px) scale(" + st + ")", filter: "drop-shadow(0 10px 30px rgba(0,0,0,.35))" }, { transform: "none", filter: "drop-shadow(0 0 0 rgba(0,0,0,0))" }], { duration: d.slide, easing: Ne.land }).finished.then(() => {
        te.classList.remove("hcListLanding"), bc(te);
      }, () => te.classList.remove("hcListLanding"));
    };
    window.addEventListener("pointermove", Bt), window.addEventListener("pointerup", wt), window.addEventListener("pointercancel", wt);
  }
  function Vf(t, e) {
    Ol(
      t,
      e,
      "trayFav",
      (a) => {
        const i = new Set(Le());
        _l.favs = null, Kn({ favourites: a.filter((s) => i.has(s)) });
      },
      (a) => Kt.querySelector('[data-tray-fav="' + CSS.escape(a) + '"]')
    );
  }
  Kt.addEventListener("pointerdown", (t) => {
    if (t.button > 0) return;
    const e = t.target.closest("[data-tray-card]"), a = t.target.closest(".tfTrayFav");
    e ? Nd(t, e, "card", e.dataset.trayCard) : a && t.target.closest(".tfTrayGrip") ? Vf(t, a) : a != null && a.classList.contains("off") && !t.target.closest("button") && Nd(t, a, "fav", a.dataset.trayFav);
  });
  function jf(t) {
    if (!ya || t.button !== 0 || t.target.closest("[data-board-more],.tfBoardMenu,.tfFavHides")) return;
    const e = t.target.closest(".tfBoardItem"), a = e && zn().find((pt) => pt.el === e);
    if (!a || No.includes(a.key)) return;
    const i = Vn.get(a.key), { w: s } = bn(M.clientWidth);
    if (!i) return;
    t.preventDefault(), mo();
    const d = t.clientX, p = t.clientY;
    let f = !1, u = 0;
    const x = Oe.drag, C = $e();
    let S = 0, P = 0, B = 0, F = 0, E = 0, q = 0, D = C || x.stick === 0, X = 0;
    const H = (pt, Bt, wt, Lt) => {
      e.style.transform = "translate(" + B.toFixed(2) + "px," + F.toFixed(2) + "px) rotate(" + pt.toFixed(2) + "deg) rotate(" + Bt + "rad) scale(" + wt.toFixed(4) + "," + Lt.toFixed(4) + ") rotate(" + -Bt + "rad)";
    }, st = () => {
      if (X = requestAnimationFrame(st), C) {
        B = S, F = P, H(0, 0, 1, 1);
        return;
      }
      if (!D) {
        const Ot = Math.min(Math.hypot(S, P) / Math.max(1, x.stick), 1);
        B = S * 0.35, F = P * 0.35, H(0, Math.atan2(P, S), 1 + 0.155 * Ot, 1 - 0.1 * Ot);
        return;
      }
      E = gc(E, S - B, x.pull / 100, x.keep / 100), q = gc(q, P - F, x.pull / 100, x.keep / 100), B += E, F += q;
      const pt = Math.hypot(E, q), Bt = Math.min(pt / 48, 1), wt = Math.max(-5, Math.min(x.tilt, E * 0.32)), Lt = 1 + x.lift / 100;
      H(wt, Math.atan2(q, E), Lt * (1 + 0.1 * Bt), Lt * (1 - 0.063 * Bt));
    }, Tt = (pt) => {
      if (S = pt.clientX - d, P = pt.clientY - p, !f) {
        if (Math.hypot(S, P) < 4) return;
        f = !0, ne = { key: a.key, col: i.col, row: i.row }, e.classList.add("tfDragging", "mvDrag"), X = requestAnimationFrame(st);
      }
      !D && Math.hypot(S, P) > x.stick && (D = !0, E = S * 0.085, q = P * 0.085), ne.col = Math.round((i.x + S) / (s + fe)), ne.row = Math.round((i.y + P - gn) / Na), u || (u = requestAnimationFrame(() => {
        u = 0, ze();
      }));
    }, lt = () => {
      var xn;
      if (window.removeEventListener("pointermove", Tt), window.removeEventListener("pointerup", lt), window.removeEventListener("pointercancel", lt), !f) return;
      const pt = (Go) => {
        Go.preventDefault(), Go.stopImmediatePropagation();
      };
      window.addEventListener("click", pt, { capture: !0, once: !0 }), setTimeout(() => window.removeEventListener("click", pt, { capture: !0 }), 300), cancelAnimationFrame(u), cancelAnimationFrame(X);
      const Bt = e.getBoundingClientRect(), wt = a.key;
      e.style.transition = "none", ze(), e.classList.remove("tfDragging", "mvDrag"), e.style.transform = "", ne = null, _i(pe(), Gn()), ze(), Re();
      const Lt = (xn = zn().find((Go) => Go.key === wt)) == null ? void 0 : xn.el;
      if (requestAnimationFrame(() => {
        e.style.transition = "", Lt && (Lt.style.transition = "");
      }), !Lt || C) return;
      Lt.style.transition = "none";
      const Ot = Lt.getBoundingClientRect(), jt = Bt.left + Bt.width / 2 - (Ot.left + Ot.width / 2), te = Bt.top + Bt.height / 2 - (Ot.top + Ot.height / 2);
      Lt.style.zIndex = "20", Lt.animate([{ transform: "translate(" + jt + "px," + te + "px) scale(" + (1 + x.lift / 100) + ")" }, { transform: "none" }], { duration: x.slide, easing: Ne.land }).finished.then(() => {
        Lt.style.zIndex = "", bc(Lt);
      }, () => {
        Lt.style.zIndex = "";
      });
    };
    window.addEventListener("pointermove", Tt), window.addEventListener("pointerup", lt), window.addEventListener("pointercancel", lt);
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
    Ut = Nr.model(r(), { madeUp: !v }), ae(), k = Ut.states, k[(u = Mt.sources) == null ? void 0 : u.grid] && (Ut.grid = Mt.sources.grid), k[(x = Mt.sources) == null ? void 0 : x.alarm] && (Ut.security.alarms = [Mt.sources.alarm]), qt.forEach((S, P) => {
      const B = k[P], F = (B == null ? void 0 : B.attributes) || {};
      if (!B || Date.now() - S.at > 2 * 60 * 1e3) {
        qt.delete(P);
        return;
      }
      S.pos != null && B.state !== "opening" && B.state !== "closing" && Math.abs(Za(P) - S.pos) < 1 && delete S.pos, S.tilt != null && Math.abs((F.current_tilt_position ?? -1) - S.tilt) < 1 && delete S.tilt, S.pos == null && S.tilt == null && qt.delete(P);
    });
    const t = [];
    let e = 0;
    const a = me();
    Ct = a.filter((S) => S.room).map((S) => S.room), Ct.some((S) => S.id === gt) || (gt = ((C = Ct[0]) == null ? void 0 : C.id) || null);
    const i = ot === "weather" ? { key: "weather", name: "Weather" } : ot && a.find((S) => S.key === ot);
    if (i || (ot = null), h.classList.toggle("tfAreaOpen", !!i), h.classList.toggle("tfWeatherOpen", (i == null ? void 0 : i.key) === "weather"), h.classList.toggle("tfDash", !i), Se = /* @__PURE__ */ new Map(), Ut.rooms.forEach((S) => [...S.actions, ...S.plugs, ...S.readings, ...S.openings, ...S.solar, ...S.plants.flatMap((P) => [P.id, ...P.readings])].forEach((P) => Se.set(P, S.name))), !i) return tf(t, Xr());
    if (t.push({ key: "areahead", html: zf(i, ++e) }), i.key === "weather")
      return t.weather = ++e, t;
    const s = i.ids, d = i.room ? i.room.id : i.key, p = i.room;
    p != null && p.solar.length && t.push({ key: "energy:" + p.id, html: Hn(p, ++e) }), p && (p.readings.length || p.power != null) && t.push({ key: "readings:" + p.id, html: er(p, ++e) }), p == null || p.plants.forEach((S) => t.push({ key: "plant:" + S.id, html: Gr(S, ++e) }));
    const f = [...s, ...((p == null ? void 0 : p.plugs) || []).filter((S) => !s.includes(S))];
    return f.length && t.push({ key: "block:" + d, order: ++e, tiles: f.map((S) => ({ key: S, html: pn(S) })) }), t;
  }
  const zf = (t, e) => '<div class="settingsHeader tfAreaHead" data-tf data-k="areahead" style="order:' + e + '"><button class="back" type="button" data-area-back aria-label="Back to the house">' + Ac + '</button><div class="settingsTitle">' + V(t.name) + "</div></div>";
  let zd = 0, Gd = null;
  const $d = (t) => t === "weather" ? co.wx : t.startsWith("room:") && M.querySelector('.tfRoomTile[data-k="' + CSS.escape(t) + '"]') || M.querySelector(".tfAreas");
  function Nl(t) {
    var e, a;
    ot || (zd = br().scrollTop, Gd = ((e = $d(t)) == null ? void 0 : e.getBoundingClientRect().top) ?? null), ot = t, t.startsWith("room:") && (gt = t.slice(5)), qa(), br().scrollTop = 0, (a = M.querySelector("[data-area-back]")) == null || a.focus({ preventScroll: !0 });
  }
  let gr = null;
  function Gf(t, e) {
    if (gr == null || gr(), e == null) return;
    const a = br(), i = performance.now() + 1500, s = ["wheel", "touchstart", "pointerdown", "keydown"];
    let d = 0;
    const p = () => {
      cancelAnimationFrame(d), s.forEach((u) => window.removeEventListener(u, p, !0)), gr = null;
    }, f = () => {
      const u = t();
      if (u != null && u.isConnected) {
        const x = u.getBoundingClientRect().top - e;
        Math.abs(x) > 0.5 && (a.scrollTop += x);
      }
      performance.now() < i ? d = requestAnimationFrame(f) : p();
    };
    s.forEach((u) => window.addEventListener(u, p, { capture: !0, passive: !0 })), gr = p, f();
  }
  function Il() {
    var a;
    const t = ot;
    ot = null, qa(), br().scrollTop = zd, Gf(() => $d(t), Gd);
    const e = t.startsWith("room:") ? M.querySelector('.tfRoomTile[data-k="' + CSS.escape(t) + '"]') || M.querySelector('.tfAreaPanel[data-area="' + CSS.escape(t.slice(5)) + '"]') : t === "weather" ? co.wx.querySelector(".wbOpenPage") : M.querySelector('[data-k="sum:' + CSS.escape(t) + '"]');
    (a = (e == null ? void 0 : e.querySelector("[data-go]")) || e) == null || a.focus({ preventScroll: !0 });
  }
  const $f = (t) => t.wrap ? t.wrap(t.tiles.map((e) => e.html).join(""), t) : '<div class="tfBlock" data-tf data-k="' + V(t.key) + '" style="order:' + t.order + '"><div class="tfActions">' + t.tiles.map((e) => e.html).join("") + "</div></div>", Ud = (t) => t.map((e) => e.key + (e.tiles ? "(" + e.tiles.map((a) => a.key).join(",") + ")" : "")).join(";");
  function br() {
    for (let t = h.parentElement || h.getRootNode().host; t; t = t.parentElement || t.getRootNode().host) {
      const e = getComputedStyle(t).overflowY;
      if ((e === "auto" || e === "scroll") && t.scrollHeight > t.clientHeight) return t;
    }
    return document.scrollingElement;
  }
  function Yd(t) {
    const e = br(), a = (f) => {
      const u = f.getBoundingClientRect();
      return u.height && u.bottom > 0 && u.top < window.innerHeight;
    }, i = [...M.children, ...M.querySelectorAll(".tfDashTiles > *")].find((f) => !f.matches(".tfDashTiles") && a(f)), s = i == null ? void 0 : i.dataset.k, d = i == null ? void 0 : i.getBoundingClientRect().top;
    t();
    const p = i != null && i.isConnected ? i : s && M.querySelector('[data-k="' + CSS.escape(s) + '"]');
    p != null && p.isConnected && d != null && (e.scrollTop += p.getBoundingClientRect().top - d);
  }
  function qa() {
    if (!g || !M) return;
    const t = jd(), e = (s) => {
      var d;
      return (((d = s.closest("[data-k]")) == null ? void 0 : d.dataset.k) || "") + "|" + s.dataset.iconFor + "|" + (s.dataset.iconName || "");
    }, a = /* @__PURE__ */ new Map();
    M.querySelectorAll("[data-tf] [data-icon-for]").forEach((s) => {
      s.firstElementChild && (a.get(e(s)) || a.set(e(s), []).get(e(s))).push(s.firstElementChild);
    }), M.querySelectorAll("[data-tf]").forEach((s) => s.remove()), _a.clear();
    const i = document.createElement("div");
    i.innerHTML = t.map((s) => s.tiles ? $f(s) : s.html).join(""), t.forEach((s) => s.tiles ? s.tiles.forEach((d) => _a.set(d.key, d.html)) : _a.set(s.key, s.html)), Or = Ud(t), i.querySelectorAll("[data-icon-for]").forEach((s) => {
      var p;
      const d = !s.firstElementChild && ((p = a.get(e(s))) == null ? void 0 : p.shift());
      d && s.appendChild(d);
    }), M.append(...i.children), Gi(t.weather), Ao(), ml.disconnect(), ze(), ho(M), Zl(M), Fn(M), Q(), bp(), Ei(), lp(), ip(), requestAnimationFrame(ht);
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
    ho(s), Zl(s), Fn(s), Fl(s, i);
  }
  function Re() {
    !g || !M || ne || Yd(Uf);
  }
  function Uf() {
    if (Ba = !1, !M.querySelector("[data-tf]")) {
      qa();
      return;
    }
    const t = jd();
    if (Ud(t) !== Or) {
      qa();
      return;
    }
    const e = (a) => nn().some((i) => {
      const s = i.slice(i.indexOf("|") + 1);
      return a === s || a.endsWith(":" + s);
    });
    t.forEach((a) => (a.tiles || [a]).forEach((i) => {
      if (_a.get(i.key) === i.html) return;
      if (e(i.key) || i.key === "areas" && Co) {
        Ba = !0;
        return;
      }
      const s = M.querySelector('[data-k="' + CSS.escape(i.key) + '"]');
      s && (_a.set(i.key, i.html), Kd(s, i.html), i.key.startsWith("energy:") && bp());
    })), Ei(), lp(), ip(), c(), Q(), Ee == null || Ee.update(), Be == null || Be.forEach((a) => a.update()), h.classList.contains("tfDash") && es(), requestAnimationFrame(ht);
  }
  const Ti = {
    light: (t) => [["Brightness", t.brightness != null ? Math.round(t.brightness / 2.55) + "%" : null], ["Colour temperature", t.color_temp_kelvin ? Number(t.color_temp_kelvin).toLocaleString() + " K" : null], ["Colour mode", t.color_mode && Yt(t.color_mode)]],
    climate: (t) => [["Current temperature", qe(t.current_temperature) + " °C"], ["Target", qe(t.temperature) + " °C"], ["Action", Yt(t.hvac_action)]],
    cover: (t) => [["Position", t.current_position != null ? t.current_position + "% open" : null], ["Tilt", t.current_tilt_position != null ? t.current_tilt_position + "% open" : null]],
    humidifier: (t) => [["Current humidity", t.current_humidity + "%"], ["Target", t.humidity + "%"], ["Mode", Yt(t.mode)]],
    media_player: (t) => [["Title", t.media_title], ["Artist", t.media_artist], ["Volume", t.volume_level != null ? Math.round(t.volume_level * 100) + "%" : null], ["Source", t.source]],
    vacuum: (t) => [["Battery", t.battery_level + "%"], ["Fan speed", Yt(t.fan_speed)], ["Rooms", (t.rooms || []).join(", ") || null]],
    lock: (t) => [["Changed by", t.changed_by]],
    alarm_control_panel: (t) => [["Changed by", t.changed_by]],
    valve: (t) => [["Position", t.current_position != null ? t.current_position + "% open" : null]],
    fan: (t) => [["Speed", t.percentage != null ? t.percentage + "%" : null], ["Oscillating", t.oscillating != null ? t.oscillating ? "Yes" : "No" : null], ["Direction", t.direction && Yt(t.direction)]],
    water_heater: (t) => [["Current temperature", t.current_temperature != null ? t.current_temperature + " °C" : null], ["Target", t.temperature != null ? t.temperature + " °C" : null], ["Mode", t.operation_mode && Yt(t.operation_mode)], ["Away", t.away_mode && Yt(t.away_mode)]],
    plant: (t) => [["Moisture", t.moisture + "%"], ["Light", Number(t.brightness).toLocaleString() + " lx"], ["Temperature", qe(t.temperature) + " °C"], ["Fertility", t.conductivity + " µS/cm"], ["Problems", t.problem === "none" ? "None" : Yt(t.problem)]],
    weather: (t) => [["Temperature", t.temperature != null ? t.temperature + " " + (t.temperature_unit || "°C") : null], ["Humidity", t.humidity != null ? t.humidity + "%" : null], ["Wind", t.wind_speed != null ? t.wind_speed + " " + (t.wind_speed_unit || "km/h") : null], ["Pressure", t.pressure != null ? t.pressure + " " + (t.pressure_unit || "hPa") : null]]
  }, Yf = (t) => no(t) ? '<div class="tfMoreNote">Made up for this page</div>' : "";
  function Zf(t, e = {}, a = !1) {
    return '<div class="tfMoreList">' + t.map((i) => '<div class="tfMoreGroup"><div class="tfMoreGroupName">' + V(i.name) + '</div><div class="tfMoreTiles' + (a ? " single" : "") + '">' + i.ids.map((s) => qn(s, e)).join("") + "</div></div>").join("") + "</div>";
  }
  const At = document.createElement("div");
  At.className = "tfMoreBackdrop", At.hidden = !0, h.appendChild(At);
  const ao = document.createElement("div");
  ao.className = "tfMoreBackdrop tfMoreUnder", ao.hidden = !0, h.insertBefore(ao, At);
  const Wl = (t, e) => {
    for (let a = t; a && a !== At; a = a.parentElement) {
      const i = getComputedStyle(a).overflowY;
      if ((i === "auto" || i === "scroll") && a.scrollHeight > a.clientHeight + 1 && (e < 0 ? a.scrollTop > 0 : a.scrollTop + a.clientHeight < a.scrollHeight - 1)) return !0;
    }
    return !1;
  };
  let wr = null;
  At.addEventListener("touchstart", (t) => {
    wr = { x: t.touches[0].clientX, y: t.touches[0].clientY };
  }, { passive: !0 }), At.addEventListener("touchmove", (t) => {
    var s, d;
    if (!wr || t.touches.length > 1 || (d = (s = t.target).closest) != null && d.call(s, "input,textarea,select")) return;
    const e = t.touches[0], a = wr.x - e.clientX, i = wr.y - e.clientY;
    wr = { x: e.clientX, y: e.clientY }, Math.abs(i) >= Math.abs(a) && !Wl(t.target, i) && t.preventDefault();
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
    if (e.pair.style.transform = "", !i || $e()) {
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
  window.addEventListener("resize", Vl, { passive: !0 }), g && zi();
  let wo = [];
  const Xf = (t) => t === "favourites" || t.startsWith("summary:") || t.startsWith("group:");
  function Jf(t) {
    const e = (E, q = "") => '<div class="tfMoreHead">' + (O != null && O.back ? '<button class="tfBack" type="button" data-more-back aria-label="Back">' + Au + "</button>" : "") + '<div class="activityTitle" id="tfMoreTitle">' + V(E) + "</div>" + q + '<button class="tfBack" type="button" data-more-close aria-label="Close">' + Lc + "</button></div>", a = (E, q) => '<div class="tfMoreNow"><div class="tfMoreState">' + V(E) + "</div></div>", i = Zf;
    if (t === "favourites") {
      const E = Le(), q = new Set(E), D = [{ name: "Starred", ids: E }, { name: "Home", ids: Ut.homeVacuums }, { name: "Security", ids: [...Ut.security.alarms, ...Ut.security.locks] }, ...Ut.rooms.map((X) => ({ name: X.name, ids: [...X.actions, ...X.plugs] }))].map((X, H) => H ? { ...X, ids: X.ids.filter((st) => !q.has(st)) } : X).filter((X) => X.ids.length);
      return [e("Favourites"), a(E.length ? E.length + " starred" : "None starred"), i(D, { star: !0 }, !0)];
    }
    const s = (E, { name: q = "", alert: D = !1, plain: X = !1 } = {}) => {
      const H = X ? [] : E.filter((lt) => Ni.includes(lt.split(".")[0])), st = E.filter((lt) => !H.includes(lt)), Tt = (lt) => lt.startsWith("vacuum.") && Zt(lt).battery_level != null ? Zt(lt).battery_level + "%" : null;
      return '<div class="tfMoreGroup">' + (q ? '<div class="tfMoreGroupName">' + V(q) + "</div>" : "") + '<div class="tfMoreActions">' + H.map((lt) => pn(lt, !0)).join("") + st.map((lt) => qn(lt, { plain: X, alert: D, say: X ? Tt(lt) : null })).join("") + "</div></div>";
    };
    if (t.startsWith("summary:")) {
      const E = Xr().find((H) => H.key === t.slice(8));
      if (!E) return null;
      const q = E.key === "light" ? (E.groups || []).flatMap((H) => H.ids) : [], D = q.some((H) => {
        var st;
        return ((st = k[H]) == null ? void 0 : st.state) === "on";
      }), X = q.length ? '<button class="primary" type="button" data-acts="' + gi(q.map((H) => ["light", D ? "turn_off" : "turn_on", H])) + '">' + (D ? "Turn all off" : "Turn all on") + "</button>" : "";
      return [e(E.name), '<div class="tfMoreNowRow">' + a(E.value) + X + "</div>", ...(E.groups || []).map((H) => s(H.ids, { name: H.name === E.name ? "" : H.name, alert: H.alert, plain: E.plain }))];
    }
    if (t.startsWith("group:")) {
      const [, E, q] = t.split(":"), D = Ut.rooms.find((st) => st.id === E), X = D && R(D).find((st) => st.key === q);
      if (!X) return null;
      const H = X.acts ? '<button class="primary" type="button" data-acts="' + gi(X.acts) + '">' + (X.on ? "Turn all off" : "Turn all on") + "</button>" : "";
      return [e(D.name + " " + X.label.toLowerCase()), '<div class="tfMoreNowRow">' + a(X.value) + H + "</div>", s(G(D, q))];
    }
    const d = t.split(".")[0];
    k[t];
    const p = Ni.includes(d) || Lr.includes(d) ? w(t) : jl(t), f = wm(t), u = [...f ? f.pages.map((E) => ({ name: E.name, svg: E.svg, tabs: E.tabs, html: E.space + '<div class="tfMoreCtl"' + Eo(t).replace(" data-light", "") + ">" + E.rows.filter(Boolean).join("") + "</div>" })) : [{ name: "Control", svg: sa, ...yn(t) ? { tabs: ap() } : {}, html: am(t) + (yn(t) ? ds(t) : "") + (d === "plant" ? _m(t).join("") : "") + p.sections.filter(Boolean).join("") }], { name: "Info", svg: Bc, html: xm(t) }];
    O && O.page == null && (O.page = 0), O && (O.pages = u.length);
    const x = (O == null ? void 0 : O.page) || 0, C = (O == null ? void 0 : O.mode) || "", S = u.length - 1, P = !!(f != null && f.infoButton), B = u.flatMap((E, q) => (P && q === S ? [] : E.tabs || [{ name: E.name, svg: E.svg }]).map((D) => ({ ...D, page: q }))), F = (E) => E.page === x && (E.mode == null || E.mode === C);
    return [
      tm(t, p),
      '<div class="tfMorePages' + (f ? " tfMorePop" : "") + (C && x === 0 ? " tfMoreHold" : "") + '" data-more-pages>' + u.map((E) => '<section class="tfMorePage" aria-label="' + E.name + '" data-mode="' + C + '">' + E.html + "</section>").join("") + "</div>",
      // the pages' icons in place of their dots (Matt, 12 Nov): Control's sliders and Info's (i); a light's Colour its palette first
      (P ? '<div class="tfMoreFoot"><span class="tfMoreFootGap"></span>' : "") + (B.length ? '<div class="tfMoreDots tfMorePageIcons" role="tablist" aria-label="' + (P ? "Views" : "Pages") + '">' + B.map((E) => '<button type="button" role="tab" aria-selected="' + F(E) + '" aria-label="' + E.name + '" title="' + E.name + '" data-more-page="' + E.page + '"' + (E.mode != null ? ' data-more-mode="' + E.mode + '"' : "") + (F(E) ? "" : ' tabindex="-1"') + ">" + E.svg + "</button>").join("") + "</div>" : "") + (P ? '<button class="tfMoreInfoBtn" type="button" aria-label="Info" title="Info" aria-pressed="' + (x === S) + '" data-more-page="' + S + '" data-more-toggle>' + Bc + "</button></div>" : "")
    ];
  }
  const Qf = (t, e) => {
    const a = t.split(".")[0], i = k[t], s = i.attributes;
    if (a === "light") return Ie(t);
    const d = a === "climate" ? Yt(s.hvac_action || i.state) : a === "humidifier" ? Yt(s.action || i.state) : a === "water_heater" ? Yt(s.operation_mode || i.state) : a === "fan" && i.state === "on" && s.percentage != null ? s.percentage + "%" : (a === "valve" || a === "cover") && s.current_position != null && i.state !== "closed" ? s.current_position + "%" : Ie(t);
    return [e, d].filter(Boolean).join(" · ");
  };
  function tm(t, e, a) {
    var p, f, u, x, C;
    const i = (p = Ut.areaOf) == null ? void 0 : p.call(Ut, t), s = i && (((f = Ut.rooms.find((S) => S.id === i)) == null ? void 0 : f.name) || ((C = (x = (u = r()) == null ? void 0 : u.areas) == null ? void 0 : x[i]) == null ? void 0 : C.name)) || "", d = e.button ? Ca(t, e) : '<div class="tfIcon"' + ye(t, e.icon) + "></div>";
    return '<div class="tfMoreHead tfMoreTileHead' + (e.on ? " on" : "") + '"' + (e.tone ? ' data-tone="' + e.tone + '"' : "") + Eo(t) + ">" + (O != null && O.back ? '<button class="tfBack" type="button" data-more-back aria-label="Back">' + Au + "</button>" : "") + d + '<div class="tfName"><span class="activityRowName" id="tfMoreTitle">' + V(kt(t)) + '</span><span class="activityRowMeta">' + V(Qf(t, s)) + '</span></div><button class="tfBack" type="button" data-more-close aria-label="Close">' + Lc + "</button></div>";
  }
  const em = ["lock", "alarm_control_panel", "switch", "input_boolean", "fan", "valve", "media_player", "automation", "script", "scene", "button"];
  function jl(t) {
    var s;
    const e = t.split(".")[0], a = ((s = k[t]) == null ? void 0 : s.state) === "on", i = Lr.includes(e) ? { act: Ht(e, "toggle", t), label: "Turn " + kt(t) + (a ? " off" : " on") } : e === "scene" || e === "script" ? { act: Ht(e, "turn_on", t), label: "Run " + kt(t) } : null;
    return { sections: [], on: a, button: i, icon: Oa(t) };
  }
  function am(t) {
    const e = t.split(".")[0];
    if (em.includes(e) || e === "light" && !yi(t)) {
      const s = Ni.includes(e) ? w(t) : jl(t);
      return s != null && s.button ? '<div class="tfMoreSpace tfMoreSwitch' + (s.on ? " on" : "") + '"' + (s.tone ? ' data-tone="' + s.tone + '"' : "") + Eo(t) + ">" + Ca(t, s) + "</div>" : "";
    }
    if (e === "cover") return '<div class="tfMoreSpace tfMoreFill"><div data-cover-art="' + V(t) + '"></div></div>';
    if (e === "light" && yi(t)) return '<div class="tfMoreSpace tfMoreFill"><div class="tfDacPad" data-dac="more:' + V(t) + '"></div></div>';
    const { big: a, lines: i } = ym(t);
    return '<div class="tfMoreSpace"><div class="tfMoreBig' + (m("pos", t) != null ? " live" : "") + '"><span class="tfMoreNum">' + V(a[0]) + "</span>" + (a[1] ? '<span class="tfMoreUnit">' + V(a[1]) + "</span>" : "") + '</div><div class="tfMoreFacts">' + i.map(([s, d]) => '<div class="tfMoreFact"><span>' + V(s) + "</span><span>" + V(d) + "</span></div>").join("") + "</div></div>";
  }
  const om = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.5,12A1.5,1.5 0 0,1 16,10.5A1.5,1.5 0 0,1 17.5,9A1.5,1.5 0 0,1 19,10.5A1.5,1.5 0 0,1 17.5,12M14.5,8A1.5,1.5 0 0,1 13,6.5A1.5,1.5 0 0,1 14.5,5A1.5,1.5 0 0,1 16,6.5A1.5,1.5 0 0,1 14.5,8M9.5,8A1.5,1.5 0 0,1 8,6.5A1.5,1.5 0 0,1 9.5,5A1.5,1.5 0 0,1 11,6.5A1.5,1.5 0 0,1 9.5,8M6.5,12A1.5,1.5 0 0,1 5,10.5A1.5,1.5 0 0,1 6.5,9A1.5,1.5 0 0,1 8,10.5A1.5,1.5 0 0,1 6.5,12M12,3A9,9 0 0,0 3,12A9,9 0 0,0 12,21A1.5,1.5 0 0,0 13.5,19.5C13.5,19.11 13.35,18.76 13.11,18.5C12.88,18.23 12.73,17.88 12.73,17.5A1.5,1.5 0 0,1 14.23,16H16A5,5 0 0,0 21,11C21,6.58 16.97,3 12,3Z"/></svg>', nm = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="5" width="14" height="14" rx="4"/></svg>', im = ["light", "climate", "fan", "humidifier", "water_heater", "alarm_control_panel", "cover", "lock", "valve", "switch", "input_boolean"], vo = (t, e) => '<div class="tfMoreField"><div class="tfMoreLabel">' + V(t) + "</div>" + e + "</div>", Wa = (t, e) => Xe("tfSeg", t, e), zl = (t, e, a, i, s, d) => '<div class="tfBar tfPopBar ' + t + '" role="slider" tabindex="0" aria-label="' + V(i) + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + Math.round(a) + '" aria-valuetext="' + V(s) + '" data-drag="' + V(t + "|" + e) + '"><i style="width:' + Math.max(0, Math.min(100, a)) + '%"><output class="tfBarVal">' + V(s) + "</output></i>" + (d ? '<span class="tfBarIcon"' + ye("", d, i) + "></span>" : "") + "</div>", Di = (t, e) => '<div class="tfMoreSpace tfMoreSwitch' + (e.on ? " on" : "") + '"' + (e.tone ? ' data-tone="' + e.tone + '"' : "") + Eo(t) + ">" + Ca(t, e) + "</div>", Gl = (t, e, a) => '<div class="tfMoreSpace"><div class="tfMoreBig"><span class="tfMoreNum">' + V(t) + "</span>" + (e ? '<span class="tfMoreUnit">' + V(e) + "</span>" : "") + '</div><div class="tfMoreFacts">' + a.filter(([, i]) => i != null && i !== "").map(([i, s]) => '<div class="tfMoreFact"><span>' + V(i) + "</span><span>" + V(s) + "</span></div>").join("") + "</div></div>", Jd = () => '<input class="tfMoreCode" type="password" inputmode="numeric" autocomplete="off" placeholder="Code" aria-label="Code" data-code value="' + V((O == null ? void 0 : O.code) || "") + '">', cs = (t, e, a, i, s) => ({ label: i, pressed: s, html: null, coded: [t, e, a].join("|") }), Qd = (t, e) => '<div class="tfSeg" role="group" aria-label="' + V(t) + '">' + e.map((a) => '<button type="button" data-coded="' + V(a.coded) + '" aria-pressed="' + !!a.pressed + '">' + V(a.label) + "</button>").join("") + "</div>", tp = (t, e, a) => Wa(kt(t), [{ label: "Off", act: Ht(e, "turn_off", t), pressed: !a }, { label: "On", act: Ht(e, "turn_on", t), pressed: a }]), vn = /* @__PURE__ */ new Map(), rm = [0, 33, 67, 100], sm = [{ label: "Off", a: 180 }, { label: "Low", a: 240 }, { label: "Medium", a: 300 }, { label: "High", a: 360 }];
  function yn(t, e = "phys") {
    if (!T || !k[t]) return null;
    const a = t.split(".")[0], i = k[t].attributes, s = I === "rocker" ? "rocker" : "toggle";
    return a === "light" ? e === "physon" ? s : Pn(t).some((d) => d !== "onoff") ? "lightdial" : s : a === "climate" ? Number.isFinite(Number(i.temperature)) ? "dial" : null : a === "fan" ? i.percentage != null ? "rotary" : s : ["switch", "input_boolean", "lock", "automation", "siren"].includes(a) ? s : a === "cover" ? i.current_position == null ? s : null : a === "valve" ? "guarded" : a === "scene" || a === "script" || a === "button" ? "push" : null;
  }
  const ds = (t, e = "phys") => '<div class="tfMoreSpace tfPhys" data-pv="' + e + '" data-phys="' + V(t) + '"></div>', $l = (t) => {
    const e = t.split(".")[0], a = k[t].state;
    return e === "lock" ? a === "locked" : e === "cover" ? a !== "closed" : a === "on";
  }, ep = (t, e, a) => (t === "lock" ? Ye("lock", a ? "lock" : "unlock", e) : t === "cover" ? Ye("cover", a ? "open_cover" : "close_cover", e) : Ye(t, a ? "turn_on" : "turn_off", e)).catch(() => {
  }), lm = (t) => t === "lock" ? ["Locked", "Unlocked"] : t === "cover" ? ["Open", "Closed"] : ["On", "Off"], cm = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21,16.5C21,16.88 20.79,17.21 20.47,17.38L12.57,21.82C12.41,21.94 12.21,22 12,22C11.79,22 11.59,21.94 11.43,21.82L3.53,17.38C3.21,17.21 3,16.88 3,16.5V7.5C3,7.12 3.21,6.79 3.53,6.62L11.43,2.18C11.59,2.06 11.79,2 12,2C12.21,2 12.41,2.06 12.57,2.18L20.47,6.62C20.79,6.79 21,7.12 21,7.5V16.5M12,4.15L6.04,7.5L12,10.85L17.96,7.5L12,4.15M5,15.91L11,19.29V12.58L5,9.21V15.91M19,15.91V9.21L13,12.58V19.29L19,15.91Z"/></svg>', ap = (t) => [{ name: "Physical", svg: cm, mode: "phys" }, ...t != null && t.length ? t : [{ name: "Control", svg: sa, mode: "" }]], dm = (t) => t <= 0 ? 0 : t <= 33 ? 1 : t <= 67 ? 2 : 3;
  function vr(t, e) {
    const a = k[t], i = a.attributes, s = a.state === "on";
    return e === "fader" ? [s ? Ua(a) / 100 : 0] : e === "dial" ? [Number(i.temperature), Number.isFinite(Number(i.current_temperature)) ? Number(i.current_temperature) : null] : e === "rotary" ? [s ? dm(Number(i.percentage) || 0) : 0] : e === "guarded" ? [a.state === "open" || a.state === "opening"] : [$l(t)];
  }
  function pm(t, e, a = "phys") {
    const i = document.createElement("div");
    i.className = "tfMoreSpace tfPhys";
    const s = t.split(".")[0], d = k[t].attributes, p = { id: t, kind: e, pv: a, el: i, quiet: 0, timers: {} }, f = (P, B = 260, F = "one") => {
      p.quiet = performance.now() + 2500, clearTimeout(p.timers[F]), p.timers[F] = setTimeout(P, B);
    }, u = { camera: _, fill: L === "fill", label: kt(t) };
    if (e === "push" && (p.ctl = new Cg(i, { ...u, onChange: () => Ye(s, s === "button" ? "press" : "turn_on", t).catch(() => {
    }) })), e === "rocker" && (p.ctl = new Cc(i, { ...u, on: $l(t), onChange: (P) => f(() => ep(s, t, P), 0) })), e === "toggle" && (p.ctl = new yu(i, { ...u, on: $l(t), labels: lm(s), onChange: (P) => f(() => ep(s, t, P), 0) })), e === "lightdial") {
      const P = rp(i, u, t, (B, F) => f(() => hm(t, B, F).catch(() => {
      }), B === "bright" ? 260 : 300, B));
      p.ctls = P.ctls, p.sync = P.sync;
    }
    if (e === "fader" && (p.ctl = new Ag(i, { ...u, value: vr(t, e)[0], onChange: (P) => f(() => (Math.round(P * 100) ? Ye("light", "turn_on", t, { brightness_pct: Math.round(P * 100) }) : Ye("light", "turn_off", t)).catch(() => {
    })) })), e === "dial") {
      const [P, B] = vr(t, e), F = Number(d.min_temp), E = Number(d.max_temp);
      p.ctl = new vu(i, { ...u, value: P, now: B ?? P, min: Number.isFinite(F) ? F : 7, max: Number.isFinite(E) ? E : 35, onChange: (q) => f(() => Ye("climate", "set_temperature", t, { temperature: q }).catch(() => {
      }), 450) });
    }
    e === "rotary" && (p.ctl = new Lg(i, { ...u, positions: sm, index: vr(t, e)[0], onChange: (P) => f(() => (P ? Ye("fan", "set_percentage", t, { percentage: rm[P] }) : Ye("fan", "turn_off", t)).catch(() => {
    })) })), e === "guarded" && (p.ctl = new Tg(i, { ...u, on: vr(t, e)[0], onChange: (P) => f(() => Ye("valve", P ? "open_valve" : "close_valve", t).catch(() => {
    }), 0) })), p.ctls || (p.ctls = [p.ctl], p.sync = () => p.ctl.show(...vr(t, e))), p.fit = () => p.ctls.forEach((P) => {
      const B = P.svg.parentElement.getBoundingClientRect();
      P.setBox(B.width, B.height);
    });
    const x = new ResizeObserver(p.fit);
    p.ctls.forEach((P) => x.observe(P.svg.parentElement)), p.ro = x;
    const C = "phys|" + t;
    i.addEventListener("pointerdown", () => {
      oe.add(C), ga(C);
    });
    const S = () => {
      oe.has(C) && (oe.delete(C), Ba && Re());
    };
    return i.addEventListener("pointerup", S), i.addEventListener("pointercancel", S), p;
  }
  function op(t) {
    t.querySelectorAll("[data-phys]").forEach((e) => {
      const a = e.dataset.phys, i = e.dataset.pv || "phys", s = yn(a, i), d = a + "|" + i;
      if (!s) {
        e.remove();
        return;
      }
      let p = vn.get(d);
      (!p || p.kind !== s) && (p = pm(a, s, i), vn.set(d, p)), p.el.dataset.pv = i, e.replaceWith(p.el), p.fit(), np(p);
    });
  }
  function np(t) {
    !k[t.id] || performance.now() < t.quiet || t.sync();
  }
  const ip = () => {
    vn.forEach((t, e) => {
      var a;
      t.el.isConnected ? np(t) : ((a = t.ro) == null || a.disconnect(), vn.delete(e));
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
    const s = a ? Pn(a) : ["hs", "color_temp"], d = s.some((F) => Lo.includes(F)), p = s.includes("color_temp"), f = (F) => {
      if (!a) return { bright: 64, colour: 30, warm: 3e3 }[F];
      const [E, , q, D] = gm(a);
      return F === "bright" ? Math.round(E * 100) : F === "colour" ? q ?? 30 : D ?? Math.round(sn(a).reduce((X, H) => X + H) / 2);
    };
    let u = d ? "colour" : p ? "warm" : null;
    const x = (F) => ({ ...um[F](a), value: f(F) }), C = document.createElement("div");
    C.className = "tfPhysLightDial", t.appendChild(C);
    const S = document.createElement("div");
    S.className = "tfPhysCell dial", C.appendChild(S);
    const P = new Dg(S, {
      ...e,
      bright: x("bright"),
      second: u ? x(u) : null,
      onChange: (F, E) => i(F === "bright" ? "bright" : u, E)
    }), B = [P];
    if (d && p) {
      const F = document.createElement("div");
      F.className = "tfPhysCell mini", C.appendChild(F);
      const E = new Cc(F, {
        ...e,
        label: "Outer ring sets colour or tone",
        on: !0,
        labels: ["Colour", "Tone"],
        textSize: 9,
        bare: !0,
        onChange: (q) => {
          u = q ? "colour" : "warm", P.setSecond(x(u));
        }
      });
      B.push(E);
    }
    return { ctls: B, sync: () => {
      a && (P.show("bright", f("bright")), u && P.show("second", f(u)));
    } };
  }
  const hm = (t, e, a) => {
    var i;
    return e === "bright" ? a ? Ye("light", "turn_on", t, { brightness_pct: a }) : Ye("light", "turn_off", t) : e === "colour" ? Ye("light", "turn_on", t, { hs_color: [a % 360, ((i = k[t].attributes.hs_color) == null ? void 0 : i[1]) || 100] }) : Ye("light", "turn_on", t, { color_temp_kelvin: a });
  }, fm = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="M12 2a10 10 0 1 1 0 20a10 10 0 0 1 0-20Zm0 3a7 7 0 1 0 0 14a7 7 0 0 0 0-14Zm-1 2h2v5h-2Z"/></svg>', mm = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 15h12a3 3 0 0 1 0 6H6a3 3 0 0 1 0-6Zm5-11h2v10h-2Zm1-2a2.5 2.5 0 1 1 0 5a2.5 2.5 0 0 1 0-5Z"/></svg>', gm = (t) => {
    const e = k[t], a = e.attributes, i = e.state === "on", s = a.hs_color ? Math.round(a.hs_color[0] / 5) * 5 : null, d = a.color_temp_kelvin ? Math.round(a.color_temp_kelvin / 50) * 50 : null;
    return [Ua(e) / 100, i, s, d];
  }, bm = (t) => {
    const e = t / 100, a = (p) => Math.max(0, Math.min(255, Math.round(p))), i = e <= 66 ? 255 : 329.698727446 * Math.pow(e - 60, -0.1332047592), s = e <= 66 ? 99.4708025861 * Math.log(e) - 161.1195681661 : 288.1221695283 * Math.pow(e - 60, -0.0755148492), d = e >= 66 ? 255 : e <= 19 ? 0 : 138.5177312231 * Math.log(e - 10) - 305.0447927307;
    return "rgb(" + a(i) + "," + a(s) + "," + a(d) + ")";
  };
  function wm(t) {
    const e = vm(t);
    if (e && yn(t) && t.startsWith("light.") && yn(t) === "lightdial") {
      const a = e.pages[0].tabs || [], i = (s) => a.find((d) => d.mode === s);
      e.pages[0].space += ds(t, "phys") + ds(t, "physon"), e.pages[0].tabs = [{ name: "Dial", svg: fm, mode: "phys" }, { name: "On and off", svg: mm, mode: "physon" }, i("dac"), i("") || { name: "Sliders", svg: sa, mode: "" }, i("colour")].filter(Boolean);
    } else e && yn(t) && (e.pages[0].space += ds(t), e.pages[0].tabs = ap(e.pages[0].tabs));
    return e;
  }
  function vm(t) {
    var d, p, f;
    const e = t.split(".")[0], a = k[t], i = a.attributes;
    if (!im.includes(e)) return null;
    const s = Ni.includes(e) || Lr.includes(e) ? w(t) : jl(t);
    if (e === "light") {
      const u = a.state === "on", x = Pn(t), [C, S] = sn(t), P = m("bright", t, u ? Ua(a) : 0), B = m("ctf", t, u && i.color_mode === "color_temp" ? i.color_temp_kelvin : null), F = m("huev", t, u && Lo.includes(i.color_mode) && i.hs_color ? i.hs_color[0] : null), E = x.includes("color_temp"), q = x.some((Ot) => Lo.includes(Ot)), D = yi(t), X = (Ot, jt, te, ge) => '<div class="tfBar tfVBar ' + Ot + '" data-axis="y" role="slider" tabindex="0" aria-orientation="vertical" aria-label="' + V(kt(t) + " " + jt.toLowerCase()) + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + Math.round(te) + '" data-drag="' + Ot + "|" + V(t) + '">' + ge + "</div>", H = (Ot, jt, te = "") => '<div class="tfVCol' + te + '">' + jt + "</div>", st = H("Brightness", X("bright", "Brightness", P, '<i style="height:' + P + '%"></i><span class="tfBarIcon"' + ye("", "mdi:white-balance-sunny", "Brightness") + "></span>")), Tt = B == null ? null : (S - B) / (S - C), lt = E ? H("Warmth", X("ctf", "Warmth", Tt == null ? 0 : Tt * 100, Tt == null ? "" : '<b style="top:' + Math.round((1 - Tt) * 1e3) / 10 + '%"></b>'), " tfVWarm") : "", pt = q ? H("Colour", X("huev", "Colour", F == null ? 0 : (1 - F / 360) * 100, F == null ? "" : '<b style="top:' + Math.round(F / 360 * 1e3) / 10 + '%"></b>'), " tfVColour") : "", Bt = '<div class="tfVCols">' + st + (lt || pt ? '<div class="tfVSwap">' + lt + pt + "</div>" : "") + "</div>", wt = D ? '<div class="tfLightPad"><div class="tfDacPad" data-dac="more:' + V(t) + '"></div></div>' : "", Lt = [q && { name: "Colour", svg: om, mode: "colour" }, D && { name: "Dual Axis Controller", svg: nm, mode: "dac" }, { name: "Sliders", svg: sa, mode: "" }].filter(Boolean);
      return { infoButton: !0, pages: [{ name: "Control", svg: sa, space: '<div class="tfMoreSpace tfLightSpace">' + Bt + wt + "</div>", rows: [], tabs: Lt.length > 1 ? Lt : [] }] };
    }
    if (e === "climate") {
      const u = i.target_temp_step || 0.5, x = Number(i.temperature), C = Number(i.target_temp_low), S = Number(i.target_temp_high), P = (q) => Ht("climate", "set_temperature", t, q), B = (q, D, X, H, st) => (D == null ? void 0 : D.length) && vo(q, Wa(q, D.map((Tt) => ({ label: Yt(Tt), act: Ht("climate", H, t, { [st]: Tt }), pressed: (X === "state" ? a.state : i[X]) === Tt })))), F = Number.isFinite(C) && Number.isFinite(S) && vo("Range", '<div class="tfMoreRange">' + ba("Low", qe(C) + " °C", P({ target_temp_low: C - u, target_temp_high: S }), P({ target_temp_low: C + u, target_temp_high: S })) + ba("High", qe(S) + " °C", P({ target_temp_low: C, target_temp_high: S - u }), P({ target_temp_low: C, target_temp_high: S + u })) + "</div>"), E = Number(i.humidity);
      return { pages: [{
        name: "Control",
        svg: sa,
        space: Gl(qe(i.current_temperature), "°C", [["Target", Number.isFinite(x) ? qe(x) + " °C" : null], ["Humidity", i.current_humidity != null ? i.current_humidity + "%" : null], ["Action", i.hvac_action && Yt(i.hvac_action)]]),
        rows: [
          Number.isFinite(x) && ba("Target temperature", qe(x) + " °C", P({ temperature: x - u }), P({ temperature: x + u })),
          F,
          B("Mode", i.hvac_modes, "state", "set_hvac_mode", "hvac_mode"),
          B("Fan", i.fan_modes, "fan_mode", "set_fan_mode", "fan_mode"),
          B("Swing", i.swing_modes, "swing_mode", "set_swing_mode", "swing_mode"),
          B("Preset", i.preset_modes, "preset_mode", "set_preset_mode", "preset_mode"),
          Number.isFinite(E) && i.min_humidity != null && vo("Humidity", ba("Target humidity", E + "%", Ht("climate", "set_humidity", t, { humidity: E - 1 }), Ht("climate", "set_humidity", t, { humidity: E + 1 })))
        ]
      }] };
    }
    if (e === "fan") {
      const u = a.state === "on", x = m("fan", t, u && Number(i.percentage) || 0), C = i.percentage != null;
      return { pages: [{ name: "Control", svg: sa, space: Di(t, s), rows: C ? [
        zl("fan", t, x, kt(t) + " speed", x + "%", "mdi:fan"),
        i.oscillating != null && vo("Oscillate", Wa("Oscillate", [{ label: "Off", act: Ht("fan", "oscillate", t, { oscillating: !1 }), pressed: !i.oscillating }, { label: "On", act: Ht("fan", "oscillate", t, { oscillating: !0 }), pressed: !!i.oscillating }])),
        i.direction && vo("Direction", Wa("Direction", [["forward", "Forward"], ["reverse", "Reverse"]].map(([S, P]) => ({ label: P, act: Ht("fan", "set_direction", t, { direction: S }), pressed: i.direction === S })))),
        ((d = i.preset_modes) == null ? void 0 : d.length) && vo("Preset", Wa("Preset", i.preset_modes.map((S) => ({ label: Yt(S), act: Ht("fan", "set_preset_mode", t, { preset_mode: S }), pressed: i.preset_mode === S }))))
      ] : [tp(t, "fan", u)] }] };
    }
    if (e === "humidifier") {
      const u = Number(i.humidity);
      return { pages: [{ name: "Control", svg: sa, space: Gl(String(i.current_humidity), "%", [["Target", Number.isFinite(u) ? u + "%" : null], ["Action", i.action && Yt(i.action)]]), rows: [
        Number.isFinite(u) && ba("Target humidity", u + "%", Ht("humidifier", "set_humidity", t, { humidity: u - 1 }), Ht("humidifier", "set_humidity", t, { humidity: u + 1 })),
        ((p = i.available_modes) == null ? void 0 : p.length) && vo("Mode", Wa("Mode", i.available_modes.map((x) => ({ label: Yt(x), act: Ht("humidifier", "set_mode", t, { mode: x }), pressed: i.mode === x }))))
      ] }] };
    }
    if (e === "water_heater") {
      const u = Number(i.temperature), x = i.target_temp_step || 1;
      return { pages: [{ name: "Control", svg: sa, space: Gl(qe(i.current_temperature).replace(/\.0$/, ""), "°C", [["Target", Number.isFinite(u) ? String(u).replace(/\.0$/, "") + " °C" : null], ["Mode", Yt(i.operation_mode || a.state)]]), rows: [
        Number.isFinite(u) && ba("Target temperature", u + " °C", Ht("water_heater", "set_temperature", t, { temperature: u - x }), Ht("water_heater", "set_temperature", t, { temperature: u + x })),
        ((f = i.operation_list) == null ? void 0 : f.length) && vo("Mode", Wa("Mode", i.operation_list.map((C) => ({ label: Yt(C), act: Ht("water_heater", "set_operation_mode", t, { operation_mode: C }), pressed: (i.operation_mode || a.state) === C })))),
        i.away_mode != null && vo("Away", Wa("Away", [{ label: "Off", act: Ht("water_heater", "set_away_mode", t, { away_mode: !1 }), pressed: i.away_mode !== "on" }, { label: "On", act: Ht("water_heater", "set_away_mode", t, { away_mode: !0 }), pressed: i.away_mode === "on" }]))
      ] }] };
    }
    if (e === "alarm_control_panel") {
      const u = [...zu, ["armed_vacation", "Vacation", "alarm_arm_vacation", 32]].filter(([, , , S]) => !S || ve(t, S)), x = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "clear", "0", "back"], C = '<div class="tfMoreSpace tfMoreKeypad">' + Jd() + '<div class="tfKeypad">' + x.map((S) => '<button type="button" data-key="' + S + '"' + (S === "back" ? ' aria-label="Delete"' : "") + ">" + (S === "clear" ? "Clear" : S === "back" ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22,3H7C6.31,3 5.77,3.35 5.41,3.88L0,12L5.41,20.11C5.77,20.64 6.31,21 7,21H22A2,2 0 0,0 24,19V5A2,2 0 0,0 22,3M22,19H7.07L2.4,12L7.06,5H22V19M10.41,17L14,13.41L17.59,17L19,15.59L15.41,12L19,8.41L17.59,7L14,10.59L10.41,7L9,8.41L12.59,12L9,15.59L10.41,17Z"/></svg>' : S) + "</button>").join("") + "</div></div>";
      return { pages: [{ name: "Control", svg: sa, space: C, rows: [Qd(kt(t), u.map(([S, P, B]) => cs("alarm_control_panel", B, t, P, a.state === S)))] }] };
    }
    if (e === "cover") {
      if (i.current_position == null) return { pages: [{ name: "Control", svg: sa, space: Di(t, s), rows: [Wa(kt(t), [{ label: "Open", act: Ht("cover", "open_cover", t), pressed: a.state !== "closed" }, { label: "Close", act: Ht("cover", "close_cover", t), pressed: a.state === "closed" }])] }] };
      const u = a.state === "opening" || a.state === "closing", x = Rn(t), C = Ki(t);
      return { pages: [{ name: "Control", svg: sa, space: '<div class="tfMoreSpace tfMoreArt"><div data-cover-art="' + V(t) + '"></div></div>', rows: [
        ve(t, Tc) && nr(t, x),
        C != null && vo("Tilt", zl("tiltp", t, m("tiltp", t, C), kt(t) + " tilt", Math.round(m("tiltp", t, C)) + "%")),
        Wa(kt(t), [ve(t, Pu) && { label: "Open", act: Ht("cover", "open_cover", t), disabled: x >= 100 && !u }, ve(t, Hu) && { label: "Stop", act: Ht("cover", "stop_cover", t) }, ve(t, Ru) && { label: "Close", act: Ht("cover", "close_cover", t), disabled: x <= 0 && !u }])
      ] }] };
    }
    if (e === "lock")
      return { pages: [{ name: "Control", svg: sa, space: Di(t, s), rows: [
        Jd(),
        Qd(kt(t), [cs("lock", "lock", t, "Lock", a.state === "locked"), cs("lock", "unlock", t, "Unlock", a.state === "unlocked"), ve(t, ju) && cs("lock", "open", t, "Open", a.state === "open")].filter(Boolean))
      ] }] };
    if (e === "valve") {
      const u = a.state === "open";
      if (i.current_position == null) return { pages: [{ name: "Control", svg: sa, space: Di(t, s), rows: [Wa(kt(t), [{ label: "Open", act: Ht("valve", "open_valve", t), pressed: u }, { label: "Close", act: Ht("valve", "close_valve", t), pressed: !u }])] }] };
      const x = m("valve", t, Number(i.current_position) || 0);
      return { pages: [{ name: "Control", svg: sa, space: Di(t, s), rows: [
        zl("valve", t, x, kt(t) + " position", Math.round(x) + "%", "mdi:valve"),
        Wa(kt(t), [{ label: "Open", act: Ht("valve", "open_valve", t) }, ve(t, 8) && { label: "Stop", act: Ht("valve", "stop_valve", t) }, { label: "Close", act: Ht("valve", "close_valve", t) }])
      ] }] };
    }
    return { pages: [{ name: "Control", svg: sa, space: Di(t, s), rows: [tp(t, e, a.state === "on")] }] };
  }
  function ym(t) {
    var C;
    const e = k[t], a = Zt(t), i = t.split(".")[0], s = (((C = Ti[i]) == null ? void 0 : C.call(Ti, a)) || []).filter(([, S]) => S != null && S !== ""), d = (S) => {
      const P = s.findIndex(([B]) => B === S);
      return P < 0 ? null : s.splice(P, 1)[0][1];
    }, p = (S) => {
      const P = String(S).match(/^(-?[\d.,]+)\s*(.*)$/);
      return P ? [P[1], P[2]] : [String(S), ""];
    }, f = () => [Yt(String(e.state).replace(/_/g, " ")), ""];
    let u;
    i === "light" ? (d("Brightness"), u = e.state === "on" && Bo(t) ? [String(Ua(e)), "%"] : f()) : i === "climate" ? u = p(d("Current temperature") || qe(a.current_temperature) + " °C") : i === "cover" ? (d("Position"), u = a.current_position != null ? [String(Za(t)), "%"] : f()) : i === "humidifier" ? u = p(d("Current humidity") || e.state) : i === "vacuum" ? u = p(d("Battery") || e.state) : i === "plant" ? u = p(d("Moisture") || e.state) : ["media_player", "lock", "alarm_control_panel", "valve"].includes(i) ? u = f() : u = p(e.state + (a.unit_of_measurement ? " " + a.unit_of_measurement : ""));
    const x = s.length ? s.slice(0, 4) : [["State", Ie(t)]];
    return { big: u, lines: x };
  }
  function xm(t) {
    var x, C, S, P, B, F, E;
    const e = k[t], a = r(), i = (x = a == null ? void 0 : a.entities) == null ? void 0 : x[t], s = i != null && i.device_id ? (C = a == null ? void 0 : a.devices) == null ? void 0 : C[i.device_id] : null, d = '<div class="tfMoreGraph"><div class="tfMoreGroupName">Last 24 hours</div><svg class="tfGraph tfDay" data-day="' + V(t) + '" role="img" aria-label="' + V(kt(t)) + ', last 24 hours"></svg></div>', p = (S = Ut.areaOf) == null ? void 0 : S.call(Ut, t), f = p && (((P = Ut.rooms.find((q) => q.id === p)) == null ? void 0 : P.name) || ((F = (B = a == null ? void 0 : a.areas) == null ? void 0 : B[p]) == null ? void 0 : F.name)) || "", u = [
      ...((E = Ti[t.split(".")[0]]) == null ? void 0 : E.call(Ti, Zt(t))) || [],
      ["Changed", e.last_changed && Ys(Date.parse(e.last_changed))],
      ["Area", f],
      ["Device", s && (s.name_by_user || s.name)],
      ["Integration", (i == null ? void 0 : i.platform) && Yt(i.platform.replace(/_/g, " "))],
      ["Entity", t]
    ].filter(([, q]) => q != null && q !== "");
    return d + '<div class="tfMoreRows">' + u.map(([q, D]) => '<div class="tfMoreRow"><span>' + V(q) + "</span><span>" + V(D) + "</span></div>").join("") + "</div>" + Yf(t) + (s ? '<button class="tfDetailsBtn tfMoreLink" type="button" data-path="/config/devices/device/' + V(i.device_id) + '"><span>Device page</span>' + Pc + "</button>" : "");
  }
  const km = () => "";
  let Ul = "";
  function Yl(t) {
    var e;
    O && (O.details = t, Ei(), (e = At.querySelector(t ? "[data-details-close]" : "[data-details]")) == null || e.focus({ preventScroll: !0 }));
  }
  const ps = (t) => {
    const e = k[t], a = Za(t), i = Rn(t);
    return { kind: Sc(e), name: kt(t), text: Ie(t), pos: a, target: Math.abs(i - a) > 0.5 ? i : null, moving: e.state === "opening" || e.state === "closing", tilt: Ki(t) ?? 100, canSet: ve(t, Tc) };
  };
  function Zl(t) {
    t.querySelectorAll("[data-cover-art]").forEach((e) => {
      const a = e.dataset.coverArt, i = e.dataset.artKey || "more:" + a;
      let s = se.get(i);
      s || (s = bg({ onMove: (d) => yr(a, d), onSet: (d) => {
        yr(a, d), xr("pos", a);
      } }), s.coverId = a, se.set(i, s)), e.replaceWith(s.el), s.update(ps(a));
    });
  }
  const sp = (t) => [...se.values()].filter((e) => e.coverId === t), Kl = () => se.forEach((t) => {
    k[t.coverId] && t.update(ps(t.coverId));
  }), lp = () => {
    se.forEach((t, e) => {
      t.el.isConnected || (t.destroy(), se.delete(e));
    }), Kl();
  };
  function Ei() {
    var d, p;
    if (!O || !(Xf(O.id) || k[O.id])) {
      At.hidden = !0;
      return;
    }
    if (nn().some((f) => f.endsWith("|" + O.id))) {
      Ba = !0, Kl();
      return;
    }
    const t = Jf(O.id), e = At.querySelector(".tfMore");
    if (!t) {
      fs();
      return;
    }
    const a = Zd(At), i = km(O.id), s = O.frame ? O.frame.wide : O.id.startsWith("summary:") || O.id.startsWith("group:");
    if (At.hidden || !e || t.length !== wo.length || e.classList.contains("wide") !== s) {
      const f = Ql ? O.scroll || 0 : !At.hidden && e ? e.scrollTop : 0;
      if (At.innerHTML = '<div class="tfMorePair' + (At.hidden ? "" : " still") + '" role="dialog" aria-modal="true" aria-labelledby="tfMoreTitle"><section class="tfMore' + (s ? " wide" : "") + '"' + (O.frame ? ' style="height:' + O.frame.h + 'px"' : "") + ' tabindex="-1">' + t.join("") + "</section></div>", Ul = i, At.classList.toggle("wide", s), At.hidden = !1, Vl(), Zl(At), op(At), Fn(At), ho(At), At.querySelectorAll("[data-day]").forEach((u) => fp(u.dataset.day, u, O.at)), pp(At), f && (At.querySelector(".tfMore").scrollTop = f), cp(), Fl(At, a), !At.contains(o.activeElement)) {
        const u = At.querySelector("[data-more-close]");
        (d = u != null && u.offsetParent ? u : At.querySelector(".tfMore")) == null || d.focus({ preventScroll: !0 });
      }
    } else {
      if (t.forEach((f, u) => {
        var P, B;
        if (f === wo[u] || f.includes("data-cover-art") || e.children[u].contains((B = (P = o.activeElement) == null ? void 0 : P.matches) != null && B.call(P, "input,select") ? o.activeElement : null)) return;
        if (nn().some((F) => e.children[u].querySelector('[data-drag="' + CSS.escape(F) + '"]'))) {
          Ba = !0;
          return;
        }
        const x = document.createElement("div");
        x.innerHTML = f;
        const C = [...e.children[u].querySelectorAll(".tfMoreCtl,.tfMorePage")].map((F) => F.scrollTop), S = ql(e.children[u], x.firstElementChild);
        S.querySelectorAll(".tfMoreCtl,.tfMorePage").forEach((F, E) => {
          C[E] && (F.scrollTop = C[E]);
        }), ho(S), pp(S), op(S), Fn(S);
      }), i !== Ul) {
        const f = At.querySelector(".tfMoreSideBody");
        f && (f.innerHTML = i), Ul = i;
      }
      e.querySelectorAll("[data-day]").forEach((f) => {
        f.innerHTML || fp(f.dataset.day, f, O.at);
      }), cp(), At.contains(o.activeElement) || Fl(At, a);
    }
    (p = At.querySelector(".tfMorePair")) == null || p.classList.toggle("details", !!(O.details && i)), wo = t, Kl();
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
  function us(t, e, a) {
    O && (e != null && e !== (O.mode || "") && (O.mode = e, At.querySelectorAll(".tfMorePage").forEach((i) => {
      i.dataset.mode = e;
    })), Mm(t, a));
  }
  let Bi = null;
  At.addEventListener("touchstart", (t) => {
    var a, i, s, d;
    const e = t.touches[0];
    Bi = (i = (a = t.target).closest) != null && i.call(a, "[data-more-pages]") && !((d = (s = t.target).closest) != null && d.call(s, "[data-drag],[data-blocks],.tfDacPad,[data-cover-art],.tfPhys")) && t.touches.length === 1 ? { x: e.clientX, y: e.clientY } : null;
  }, { passive: !0 }), At.addEventListener("touchend", (t) => {
    if (!Bi || !O || (O.page || 0) !== 0 || !At.querySelector("[data-more-mode]")) {
      Bi = null;
      return;
    }
    const e = t.changedTouches[0], a = e.clientX - Bi.x, i = e.clientY - Bi.y;
    if (Bi = null, Math.abs(a) < 40 || Math.abs(a) < Math.abs(i) * 1.5) return;
    const s = [...At.querySelectorAll(".tfMoreDots [data-more-mode]")].map((p) => p.dataset.moreMode), d = s.indexOf(O.mode || "");
    a > 0 && d > 0 ? us(0, s[d - 1]) : a < 0 && O.mode && d < s.length - 1 && us(0, s[d + 1]);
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
    O.code = "", i && (i.value = ""), Ye(s, d, p, f ? { code: f } : null).catch(() => {
    });
  }), setInterval(() => {
    O && Ei();
  }, 15 * 1e3);
  function hs(t, e) {
    var s, d;
    const a = !!(O && e && At.contains(e)), i = a && At.querySelector(".tfMore");
    if (a && (O.scroll = i.scrollTop), a && !O.under) {
      const p = At.querySelector(".tfMorePair"), f = { more: O, parts: wo, opener: e };
      p.classList.add("still"), p.style.transform = "", p.inert = !0, ao.innerHTML = "", ao.appendChild(p), ao.classList.toggle("wide", At.classList.contains("wide")), ao.hidden = !1, At.hidden = !0, At.innerHTML = "", O = { id: t, opener: e, back: null, frame: null, under: f, at: Number((s = e == null ? void 0 : e.dataset) == null ? void 0 : s.at) || null, mode: yn(t) ? "phys" : "" }, tc();
      return;
    }
    O = { id: t, opener: a ? O.opener : e, back: a ? O : null, frame: a ? O.frame || { wide: i.classList.contains("wide"), h: i.offsetHeight } : null, under: a ? O.under : null, at: Number((d = e == null ? void 0 : e.dataset) == null ? void 0 : d.at) || null, mode: yn(t) ? "phys" : "" }, tc();
  }
  let Ql = !1;
  function tc() {
    wo = [], Ql = !At.hidden, se.forEach((t, e) => {
      e !== O.id && At.contains(t.el) && (t.destroy(), se.delete(e));
    }), Ei(), Ql = !1;
  }
  function fs() {
    if (!O) return;
    const t = O;
    a1(At, () => {
      O === t && ec();
    });
  }
  function ec() {
    var i, s, d, p, f, u, x, C;
    const t = O == null ? void 0 : O.opener, e = O == null ? void 0 : O.under;
    O = null, se.forEach((S, P) => {
      At.contains(S.el) && (S.destroy(), se.delete(P));
    }), ia.forEach((S, P) => {
      /^more2?:/.test(P) && ia.delete(P);
    }), At.hidden = !0, At.innerHTML = "";
    const a = { preventScroll: !0 };
    if (e) {
      const S = ao.firstElementChild;
      O = e.more, wo = e.parts, S && (S.inert = !1, At.appendChild(S)), At.classList.toggle("wide", ao.classList.contains("wide")), ao.hidden = !0, ao.innerHTML = "", At.hidden = !1;
      const P = At.querySelector(".tfMore");
      P && (P.scrollTop = O.scroll || 0), Ei(), (s = (i = e.opener) != null && i.isConnected ? e.opener : At.querySelector("[data-more-close]")) == null || s.focus(a);
      return;
    }
    t != null && t.isConnected ? t.focus(a) : (d = t == null ? void 0 : t.dataset) != null && d.more ? (p = M.querySelector('[data-more="' + CSS.escape(t.dataset.more) + '"]')) == null || p.focus(a) : (f = t == null ? void 0 : t.dataset) != null && f.summary ? (u = M.querySelector('[data-summary="' + CSS.escape(t.dataset.summary) + '"]')) == null || u.focus(a) : (x = t == null ? void 0 : t.hasAttribute) != null && x.call(t, "data-favs-edit") && ((C = M.querySelector("[data-favs-edit]")) == null || C.focus(a));
  }
  const Sm = { moisture: "moisture", light: "light", brightness: "light", temperature: "temperature", fertility: "fertility", conductivity: "fertility" };
  function _m(t) {
    const e = String(Zt(t).problem || ""), a = "sensor." + t.split(".")[1] + "_";
    return e === "none" ? [] : e.split(",").map((i) => i.trim().split(" ")).map(([i, s]) => {
      const d = Sm[i], p = a + d;
      if (!d || !k[p] || !oi[d]) return "";
      const f = Zt(p).unit_of_measurement || "", [u, x] = oi[d], C = s === "low";
      return '<div class="tfMoreGroup tfPlantProblem"><div class="tfMoreGroupName">' + V(kt(p)) + '</div><svg class="tfGraph tfPlantGraph" data-plant-graph="' + V(p) + '" data-guide="' + (C ? u : x) + '" data-guide-word="' + V("Wants " + (C ? "" : "up to ") + (C ? u : x).toLocaleString() + (f === "%" ? "%" : f ? " " + f : "") + (C ? " or more" : "")) + '" role="img" aria-label="' + V(kt(p)) + ', last 24 hours"></svg></div>';
    }).filter(Boolean);
  }
  const pp = (t) => t.querySelectorAll("[data-plant-graph]").forEach((e) => gp(e.dataset.plantGraph, e, { guide: Number(e.dataset.guide), guideWord: e.dataset.guideWord }).then(() => ed(e)));
  function ac(t, e, a, i = {}) {
    const s = e.map((q) => q[1]).concat(i.guide != null ? [i.guide] : []), d = i.zero ? 0 : Math.min(...s), p = Math.max(...s), f = Math.max(120, t.clientWidth || 260), u = Math.max(60, t.clientHeight || 130), x = 8, C = u - 20, S = Date.now() - 24 * 3600 * 1e3, P = 24 * 3600 * 1e3, B = (q) => Math.max(0, Math.min(f, (q - S) / P * f)), F = (q) => p === d ? (x + C) / 2 : C - (q - d) / (p - d) * (C - x);
    let E = "M" + B(e[0][0]).toFixed(1) + " " + F(e[0][1]).toFixed(1);
    if (e.length > 2) E = ph(e.map((q) => [B(q[0]), F(q[1])]));
    else for (let q = 1; q < e.length; q++) E += i.smooth ? "L" + B(e[q][0]).toFixed(1) + " " + F(e[q][1]).toFixed(1) : "H" + B(e[q][0]).toFixed(1) + "V" + F(e[q][1]).toFixed(1);
    t.setAttribute("viewBox", "0 0 " + f + " " + u), t.setAttribute("aria-label", a), t.innerHTML = uh(f, x, C) + '<path d="' + E + "V" + C + "H" + B(e[0][0]).toFixed(1) + 'Z" fill="' + (i.colour || "var(--primary)") + '" fill-opacity=".14"/><path d="' + E + '" fill="none" stroke="' + (i.colour || "var(--primary)") + '" stroke-width="' + Oe.graphs.weight + '" stroke-linejoin="round" stroke-linecap="round"/><text x="0" y="' + (u - 4) + '">24 h ago</text><text x="' + f + '" y="' + (u - 4) + '" text-anchor="end">Now</text>' + (i.guide != null ? '<line class="tfGuide" x1="0" x2="' + f + '" y1="' + F(i.guide).toFixed(1) + '" y2="' + F(i.guide).toFixed(1) + '"/><text class="tfGuideWord" x="' + f + '" y="' + (F(i.guide) < 20 ? F(i.guide) + 14 : F(i.guide) - 5).toFixed(1) + '" text-anchor="end">' + V(i.guideWord || "") + "</text>" : "");
  }
  const up = { lock: ["unlocked", "open", "opening"], cover: ["open", "opening", "closing"], valve: ["open", "opening", "closing"], vacuum: ["cleaning", "returning"] }, Cm = (t, e) => {
    const a = t.split(".")[0];
    return up[a] ? up[a].includes(e) : a === "alarm_control_panel" || a === "climate" || a === "media_player" ? !["off", "standby", "disarmed", "unavailable", "unknown"].includes(e) : e === "on";
  }, Am = (t) => {
    const e = t.split(".")[0], a = Zt(t).device_class;
    return e === "binary_sensor" ? { moisture: "Wet", smoke: "Smoke", gas: "Gas", carbon_monoxide: "Carbon monoxide", safety: "Unsafe" }[a] || (Ds.includes(a) ? "Open" : "On") : { lock: "Unlocked", cover: "Open", valve: "Open", vacuum: "Cleaning", alarm_control_panel: "Armed" }[e] || "On";
  }, hp = /* @__PURE__ */ new Map();
  let Lm = 0;
  async function Tm(t) {
    var s;
    let e = hp.get(t);
    if (!e || Date.now() - e.at > 60 * 1e3) {
      let d = [];
      if (no(t) && Number.isFinite(Number((s = k[t]) == null ? void 0 : s.state))) d = mp(t).map(([p, f]) => [p, String(f)]);
      else try {
        const p = await U({ type: "history/history_during_period", start_time: new Date(Date.now() - 864e5).toISOString(), entity_ids: [t], minimal_response: !0, no_attributes: !0, significant_changes_only: !1 });
        d = ((p == null ? void 0 : p[t]) || []).map((f) => [f.lu != null ? f.lu * 1e3 : Date.parse(f.last_updated || f.last_changed), String(f.s ?? f.state)]).filter(([f]) => Number.isFinite(f));
      } catch {
      }
      d.length || (d = (cr || []).filter((p) => p.entity_id === t).map((p) => [p.when * 1e3, String(p.state)])), e = { at: Date.now(), pts: d }, hp.set(t, e);
    }
    const a = k[t], i = e.pts.slice().sort((d, p) => d[0] - p[0]);
    return a && (!i.length || i[i.length - 1][1] !== a.state) && i.push([Date.parse(a.last_changed) || Date.now(), a.state]), i;
  }
  async function fp(t, e, a) {
    const i = await Tm(t);
    if (!e.isConnected) return;
    const s = i.map(([H, st]) => [H, Number(st)]);
    if (i.length > 1 && s.every(([, H]) => Number.isFinite(H))) {
      ac(e, s, kt(t) + ", last 24 hours");
      return;
    }
    const d = Date.now(), p = d - 864e5, f = Math.max(200, e.clientWidth || 360), u = 62, x = (H) => Math.max(0, Math.min(f, (H - p) / 864e5 * f)), C = [];
    let S = null;
    i.forEach(([H, st]) => {
      const Tt = Cm(t, st);
      Tt && S == null ? S = Math.max(H, p) : !Tt && S != null && (C.push([S, Math.max(H, p)]), S = null);
    }), S != null && C.push([S, d]);
    const P = el(t) ? "var(--danger)" : t.startsWith("light.") ? "#ffaa00" : "var(--primary)", B = Am(t), F = "tfDayClip" + ++Lm, E = C.map(([H, st]) => B + (st >= d - 1e3 && H <= p + 1e3 ? " all day" : st >= d - 1e3 ? " since " + uo(H) : H <= p + 1e3 ? " until " + uo(st) : " " + uo(H) + "–" + uo(st)));
    let q = "", D = -1 / 0;
    C.forEach(([H], st) => {
      const Tt = E[st].length * 5.4, lt = Math.min(x(H), f - Tt);
      lt < D + 8 || (q += '<text x="' + lt.toFixed(1) + '" y="10">' + V(E[st]) + "</text>", D = lt + Tt);
    });
    let X = '<text x="' + f + '" y="' + (u - 2) + '" text-anchor="end">Now</text>';
    [0, 6, 12, 18].forEach((H) => {
      let st = new Date(d).setHours(H, 0, 0, 0);
      st > d && (st -= 864e5), x(st) > 8 && x(st) < f - 34 && (X += '<text x="' + x(st).toFixed(1) + '" y="' + (u - 2) + '" text-anchor="middle">' + String(H).padStart(2, "0") + "</text>");
    }), e.setAttribute("viewBox", "0 0 " + f + " " + u), e.setAttribute("aria-label", kt(t) + ", last 24 hours: " + (E.length ? E.join(", ") : "no changes")), e.innerHTML = '<clipPath id="' + F + '"><rect x="0" y="18" width="' + f + '" height="26" rx="8"/></clipPath>' + q + '<rect x="0" y="18" width="' + f + '" height="26" rx="8" fill="var(--text)" fill-opacity=".1"/><g clip-path="url(#' + F + ')">' + C.map(([H, st]) => '<rect x="' + x(H).toFixed(1) + '" y="18" width="' + Math.max(2, x(st) - x(H)).toFixed(1) + '" height="26" fill="' + P + '"/>').join("") + "</g>" + (a && a >= p ? '<line x1="' + x(a).toFixed(1) + '" x2="' + x(a).toFixed(1) + '" y1="13" y2="49" stroke="var(--text)" stroke-width="2" stroke-linecap="round"/>' : "") + X;
  }
  function mp(t) {
    var i;
    const e = Number((i = k[t]) == null ? void 0 : i.state), a = Date.now();
    if (Zt(t).state_class === "total_increasing") {
      const s = (/* @__PURE__ */ new Date()).setHours(0, 0, 0, 0), d = Math.max(1, a - s);
      return [...Array(49)].map((p, f) => s + d * f / 48).map((p) => [p, Math.round(e * Math.pow((p - s) / d, 1.3) * 100) / 100]);
    }
    if (no(t) && t.endsWith("_moisture")) return [...Array(48)].map((s, d) => [a - (48 - d) * 30 * 60 * 1e3, Math.round((e + 22 * Math.pow(1 - d / 48, 1.2)) * 10) / 10]);
    if (no(t) && t.endsWith("_light")) {
      const s = (p) => {
        const f = new Date(p).getHours() + new Date(p).getMinutes() / 60;
        return Math.max(0, Math.sin((f - 6) / 14 * Math.PI));
      }, d = (p) => 0.8 + 0.2 * s(p);
      return [...Array(48)].map((p, f) => a - (48 - f) * 30 * 60 * 1e3).map((p) => [p, Math.round(e * d(p) / d(a))]);
    }
    return [...Array(48)].map((s, d) => [a - (48 - d) * 30 * 60 * 1e3, Math.round(e * (0.96 + 0.04 * Math.sin(d / 6)) * 10) / 10]);
  }
  async function gp(t, e, a = {}) {
    var F, E;
    let i = yt.get(t);
    if (t.endsWith("_solar_power")) i = { at: Date.now(), points: Ep() };
    else if (no(t)) i = { at: Date.now(), points: mp(t) };
    else if (!i || Date.now() - i.at > 5 * 60 * 1e3) {
      try {
        const q = new Date(Date.now() - 864e5).toISOString(), D = await U({ type: "history/history_during_period", start_time: q, entity_ids: [t], minimal_response: !0, no_attributes: !0, significant_changes_only: !1 }), X = ((D == null ? void 0 : D[t]) || []).map((H) => [H.lu != null ? H.lu * 1e3 : Date.parse(H.last_updated || H.last_changed), Number(H.s ?? H.state)]).filter(([H, st]) => Number.isFinite(H) && Number.isFinite(st));
        i = { at: Date.now(), points: X };
      } catch {
        i = { at: Date.now(), points: [] };
      }
      yt.set(t, i);
    }
    const s = e || M.querySelector('[data-graph="' + CSS.escape(t) + '"]');
    if (!s) return;
    const d = k[t], p = ((F = d == null ? void 0 : d.attributes) == null ? void 0 : F.unit_of_measurement) || "", f = i.points.slice(), u = Number(d == null ? void 0 : d.state);
    if (Number.isFinite(u) && !t.endsWith("_solar_power") && f.push([Date.now(), u]), f.length < 2) {
      s.setAttribute("aria-label", kt(t) + ": no history for the last 24 hours"), s.innerHTML = '<text x="0" y="16">No history for the last 24 hours</text>';
      return;
    }
    const x = f.map((q) => q[1]), C = Math.min(...x), S = Math.max(...x), P = (q) => q.toLocaleString(void 0, { maximumFractionDigits: Math.abs(q) >= 100 ? 0 : 1 }), B = ((E = d == null ? void 0 : d.attributes) == null ? void 0 : E.state_class) === "total_increasing";
    ac(s, f, kt(t) + ", last 24 hours: " + (B ? "+" + P(x[x.length - 1] - x[0]) : C === S ? P(C) : P(C) + " to " + P(S)) + (p ? " " + p : ""), { smooth: t.endsWith("_solar_power"), zero: t.endsWith("_solar_power"), ...a });
  }
  function bp() {
    const t = M == null ? void 0 : M.querySelector("[data-solar]");
    if (!t) return;
    const e = Ep();
    ac(t, e, "Solar, last 24 hours: up to " + qe(Math.max(...e.map((a) => a[1])), 1) + " kW", { smooth: !0, zero: !0, colour: "#ffaa00" });
  }
  function Dm(t, e) {
    const a = e.entity_id, i = qt.get(a) || {}, s = { open_cover: 100, close_cover: 0, set_cover_position: e.position, toggle: Za(a) > 0 ? 0 : 100 }[t], d = { open_cover_tilt: 100, close_cover_tilt: 0, set_cover_tilt_position: e.tilt_position }[t];
    s != null && (i.pos = s), d != null && (i.tilt = d), t === "stop_cover" && (delete i.pos, delete i.tilt), t === "stop_cover_tilt" && delete i.tilt, i.at = Date.now(), qt.set(a, i);
  }
  function wp(t, e, a) {
    var s;
    const i = a == null ? void 0 : a.entity_id;
    return t !== "light" || typeof i != "string" || !fo[i] || !Bo(i) || a.brightness_pct != null || a.brightness != null ? [e, a] : e !== "turn_on" && !(e === "toggle" && ((s = k[i]) == null ? void 0 : s.state) !== "on") ? [e, a] : ["turn_on", { ...a, brightness_pct: fo[i] }];
  }
  function Ye(t, e, a, i) {
    let s = { entity_id: a, ...i || {} };
    return [e, s] = wp(t, e, s), t === "cover" && Dm(e, s), En[a] = (En[a] || 0) + 1, Ge.set(Fu, JSON.stringify(En)), Nr.call(t, e, s) ? Promise.resolve() : Promise.resolve(K(t, e, s));
  }
  function oc(t) {
    const [e, a, i, s] = t.split("|");
    Ye(e, a, i, s ? JSON.parse(s) : null).catch(() => {
    });
  }
  function yr(t, e) {
    Gt.set("pos|" + t, e), ga("pos|" + t), _a.delete(t), wo = wo.map(() => ""), [M, At].forEach((i) => i.querySelectorAll('[data-blocks="' + CSS.escape(t) + '"]').forEach((s) => vi(s, e)));
    const a = M.querySelector('.tfAction[data-k="' + CSS.escape(t) + '"] .tfName .activityRowMeta');
    if (a && (a.textContent = Math.round(e) + "%"), (O == null ? void 0 : O.id) === t) {
      const i = At.querySelector(".tfMoreState"), s = At.querySelector(".tfMoreSub");
      i && (i.textContent = Math.round(e) + "%", i.classList.add("live")), s && (s.textContent = "Currently " + Za(t) + "%");
    }
    sp(t).forEach((i) => i.update(ps(t)));
  }
  const Em = (t, e) => {
    const a = t.shiftKey ? 10 : 1, i = { ArrowUp: e + a, ArrowRight: e + a, ArrowDown: e - a, ArrowLeft: e - a, PageUp: e + 25, PageDown: e - 25, Home: 0, End: 100 }[t.key];
    return i == null ? null : Math.max(0, Math.min(100, Math.round(i)));
  };
  function Bm(t, e) {
    var E;
    const a = t.dataset.blocks;
    (E = t.setPointerCapture) == null || E.call(t, e.pointerId), oe.add("pos|" + a), P("pos|" + a);
    const i = (q) => {
      const D = t.getBoundingClientRect();
      return Math.max(0, Math.min(100, (q.clientX - D.left) / D.width * 100));
    }, s = i(e), d = e.clientX;
    let p = !1, f = Rn(a), u = s, x = 0;
    const C = () => {
      f = Math.abs(u - f) < 0.2 ? u : f + (u - f) * 0.14, yr(a, f), x = requestAnimationFrame(C);
    }, S = () => {
      p || (p = !0, t.classList.add("fine"), x = requestAnimationFrame(C));
    }, P = setTimeout(S, 350), B = (q) => {
      u = i(q), Math.abs(q.clientX - d) > 6 && (clearTimeout(P), S());
    }, F = () => {
      clearTimeout(P), cancelAnimationFrame(x), t.removeEventListener("pointermove", B), t.removeEventListener("pointerup", F), t.removeEventListener("pointercancel", F), t.classList.remove("fine"), oe.delete("pos|" + a), yr(a, p ? Math.round(f) : (Math.min(3, Math.floor(s / 25)) + 1) * 25), xr("pos", a);
    };
    t.addEventListener("pointermove", B), t.addEventListener("pointerup", F), t.addEventListener("pointercancel", F);
  }
  function vp(t) {
    var e;
    gt = t.dataset.area, M.querySelectorAll(".tfAreaPanel").forEach((a) => {
      var s;
      const i = a === t;
      a.classList.toggle("active", i), a.setAttribute("aria-expanded", String(i)), (s = a.querySelector(".panelExpanded")) == null || s.toggleAttribute("inert", !i);
    }), _a.set("areas", Vt(((e = M.querySelector('[data-k="areas"]')) == null ? void 0 : e.style.order) || 1)), setTimeout(() => ul(!0), 340);
  }
  function yp(t) {
    const e = M.querySelector('.tfAreas[data-k="areas"]');
    if (!e || !t || t === gt) return;
    const a = e.querySelector(".tfAreaStage>.tfRoomTile"), i = a && !$e() ? a.cloneNode(!0) : null, s = Pt().map((x) => x.id), d = s.indexOf(t) > s.indexOf(gt) ? 1 : -1;
    gt = t;
    const p = Vt(e.style.order || 1);
    _a.set("areas", p), Kd(e, p);
    const f = M.querySelector('.tfAreas[data-k="areas"] .tfAreaStage'), u = f == null ? void 0 : f.querySelector(":scope>.tfRoomTile");
    !f || $e() || (f.style.setProperty("--dir", d), i && (i.classList.add("tfAreaGoing"), i.inert = !0, i.setAttribute("aria-hidden", "true"), f.appendChild(i), setTimeout(() => i.remove(), 340), clearTimeout(Co), Co = setTimeout(() => {
      Co = 0, Ba && Re();
    }, 340)), u && (u.classList.add("tfAreaLand"), u.addEventListener("animationend", () => u.classList.remove("tfAreaLand"), { once: !0 })));
  }
  const Pm = 40;
  function Rm(t) {
    var f, u;
    if (t.pointerType === "mouse" || !t.isPrimary || !((u = (f = t.target).closest) != null && u.call(f, ".tfAreaStage")) || !md.matches) return;
    const e = t.clientX, a = t.clientY, i = t.pointerId;
    let s = null;
    const d = (x) => {
      x.pointerId === i && !s && Math.hypot(x.clientX - e, x.clientY - a) >= si && (s = Math.abs(x.clientX - e) > Math.abs(x.clientY - a) ? "x" : "y");
    }, p = (x) => {
      if (x.pointerId !== i) return;
      removeEventListener("pointermove", d, !0), removeEventListener("pointerup", p, !0), removeEventListener("pointercancel", p, !0);
      const C = x.clientX - e;
      if (x.type !== "pointerup" || s !== "x" || Math.abs(C) < Pm) return;
      const S = (F) => {
        F.stopPropagation(), F.preventDefault();
      };
      o.addEventListener("click", S, { capture: !0, once: !0 }), setTimeout(() => o.removeEventListener("click", S, !0), 400);
      const P = Pt(), B = P[P.findIndex((F) => F.id === gt) + (C < 0 ? 1 : -1)];
      B && yp(B.id);
    };
    addEventListener("pointermove", d, !0), addEventListener("pointerup", p, !0), addEventListener("pointercancel", p, !0);
  }
  const ms = {
    bright: { value: (t, e) => Math.round(e * 100), text: (t, e) => e ? e + "%" : "Off", send: (t, e) => e > 0 ? ["light", "turn_on", { brightness_pct: e }] : ["light", "turn_off", {}] },
    ct: { value: (t, e) => {
      const [a, i] = sn(t);
      return Math.round(a + e * (i - a));
    }, text: (t, e) => e.toLocaleString() + "k", send: (t, e) => ["light", "turn_on", { color_temp_kelvin: e }] },
    hue: { value: (t, e) => Math.round(e * 360), text: () => "Colour", send: (t, e) => {
      var a;
      return ["light", "turn_on", { hs_color: [e, Math.max(60, ((a = Zt(t).hs_color) == null ? void 0 : a[1]) || 100)] }];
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
      const a = Zt(t).percentage_step || 1;
      return Math.round(e * 100 / a) * a;
    }, text: (t, e) => Math.round(e) + "%", send: (t, e) => ["fan", "set_percentage", { percentage: Math.round(e) }] },
    valve: { value: (t, e) => Math.round(e * 100), text: (t, e) => e + "%", send: (t, e) => ["valve", "set_valve_position", { position: e }] },
    tiltp: { value: (t, e) => Math.round(e * 100), text: (t, e) => e + "%", send: (t, e) => ["cover", "set_cover_tilt_position", { tilt_position: e }] },
    // the light popup's vertical colour (17 Nov): red at the top, through the spectrum, to red at the bottom
    huev: { value: (t, e) => Math.round((1 - e) * 360), text: () => "Colour", send: (t, e) => {
      var a;
      return ["light", "turn_on", { hs_color: [e, Math.max(60, ((a = Zt(t).hs_color) == null ? void 0 : a[1]) || 100)] }];
    } }
  };
  function gs(t, e, a, i) {
    var x;
    const s = ms[e].value(a, i);
    Gt.set(e + "|" + a, s), ga(e + "|" + a);
    const d = Math.round(i * 100) + "%", p = t.querySelector("i");
    if (e === "tilt") {
      p.style.width = "calc((100% - 8px) * " + i + ")";
      const [C, S] = t.querySelectorAll("span");
      C.classList.toggle("lit", i > 0.08), S.classList.toggle("lit", i > 0.92), _a.delete(a), wo = wo.map(() => ""), sp(a).forEach((P) => P.update(ps(a)));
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
    f && (f.textContent = ms[e].text(a, s));
    const u = t.closest(".tfMore") ? t.closest(".tfMore").querySelector(".tfMoreState") : (x = t.closest(".tfAction")) == null ? void 0 : x.querySelector(".tfName .activityRowMeta");
    u && (u.textContent = ms[e].text(a, s));
  }
  function xr(t, e) {
    const a = t + "|" + e, i = Gt.get(a), s = je.get(a), [d, p, f] = ms[t].send(e, i), u = () => setTimeout(() => {
      je.get(a) === s && Gt.delete(a), Re();
    }, 1500);
    Ye(d, p, e, f).then(u, u);
  }
  function xp(t) {
    t.addEventListener("click", (e) => {
      var i;
      const a = e.target.closest("[data-act],[data-acts],[data-more],[data-more-close],[data-more-back],[data-details],[data-details-close],[data-go],[data-summary],[data-star],[data-favs-edit],[data-area-back],[data-board-more],[data-board-act],[data-board-show],[data-fav-hide],[data-energy-pick],[data-more-page],[data-path],[data-area-pick],.tfAreaPanel");
      if (da && !e.target.closest(".tfBoardMenu,[data-board-more]") && mo(), !(!a || !t.contains(a) || a.disabled))
        if (a.dataset.boardMore)
          (da == null ? void 0 : da.key) === a.dataset.boardMore ? mo(!0) : kf(a.dataset.boardMore, a);
        else if (a.dataset.boardAct) Mf(da.key, a.dataset.boardAct);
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
        } else a.hasAttribute("data-favs-edit") ? hs("favourites", a) : a.dataset.acts ? JSON.parse(a.dataset.acts).forEach(([s, d, p, f]) => Ye(s, d, p, f).catch(() => {
        })) : a.dataset.more ? hs(a.dataset.more, a) : a.hasAttribute("data-more-close") ? fs() : a.dataset.morePage ? us(a.hasAttribute("data-more-toggle") && ((O == null ? void 0 : O.page) || 0) === Number(a.dataset.morePage) ? 0 : Number(a.dataset.morePage), a.dataset.moreMode ?? null, !0) : a.dataset.path ? Gc(a.dataset.path) : a.dataset.go ? Nl("room:" + a.dataset.go) : a.hasAttribute("data-area-back") ? Il() : a.classList.contains("tfAreaPanel") && !a.classList.contains("active") && vp(a);
    }), t.addEventListener("keydown", (e) => {
      var i, s, d, p, f, u, x;
      const a = e.target;
      if ((i = a.dataset) != null && i.more && a.tagName !== "BUTTON" && (e.key === "Enter" || e.key === " ") && (e.preventDefault(), hs(a.dataset.more, a)), (s = a.dataset) != null && s.energyPick && (e.key === "Enter" || e.key === " ") && (e.preventDefault(), Jc(a.dataset.energyPick)), (d = a.classList) != null && d.contains("tfAreaPanel") && (e.key === "Enter" || e.key === " ") && (e.preventDefault(), vp(a)), (p = a.dataset) != null && p.summary && (e.key === "Enter" || e.key === " ") && (e.preventDefault(), $c(a.dataset.summary, a)), e.key === "Escape" && da && t === M) {
        e.preventDefault(), mo(!0);
        return;
      }
      if (e.key === "Escape" && ya && t === M) {
        e.preventDefault(), wl(!1), (f = l("dashEditNav")) == null || f.focus();
        return;
      }
      if (e.key === "Escape" && ot && t === M && (e.preventDefault(), Il()), (u = a.dataset) != null && u.blocks) {
        const C = a.dataset.blocks, S = Em(e, Math.round(Rn(C)));
        if (S == null) return;
        e.preventDefault(), yr(C, S), clearTimeout(Vi.get(C)), Vi.set(C, setTimeout(() => xr("pos", C), 500));
        return;
      }
      if ((x = a.dataset) != null && x.drag && ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"].includes(e.key)) {
        e.preventDefault();
        const [C, S] = a.dataset.drag.split("|"), P = Number(a.getAttribute("aria-valuenow")) / 100, B = e.key === "Home" ? 0 : e.key === "End" ? 1 : Math.max(0, Math.min(1, P + (e.key === "ArrowLeft" || e.key === "ArrowDown" ? -0.05 : 0.05)));
        gs(a, C, S, B), xr(C, S);
      }
    }), t.addEventListener("pointerdown", (e) => {
      var pt;
      const a = e.target.closest("[data-blocks]");
      if (a && e.button === 0) {
        e.preventDefault(), Bm(a, e);
        return;
      }
      const i = e.target.closest("[data-drag]");
      if (!i || e.button > 0) return;
      const [s, d] = i.dataset.drag.split("|"), p = s === "bright" && !Bo(d), f = e.pointerType !== "mouse";
      if (p && !f) {
        oc(Ht("light", "toggle", d));
        return;
      }
      const u = s === "bright" && ((pt = k[d]) == null ? void 0 : pt.state) !== "on", x = s + "|" + d;
      oe.add(x), ga(x);
      const C = s === "tilt" ? 4 : 0, S = i.dataset.axis === "y", P = () => S ? i.getBoundingClientRect().height : i.getBoundingClientRect().width - C * 2, B = (Bt) => {
        const wt = i.getBoundingClientRect();
        return Math.max(0, Math.min(1, S ? 1 - (Bt.clientY - wt.top) / P() : (Bt.clientX - wt.left - C) / P()));
      };
      let F = f ? "waiting" : u ? "pressed" : "dragging", E = 0;
      const q = e.clientX, D = e.clientY, X = (Bt, wt) => Math.hypot(Bt.clientX - q, Bt.clientY - D) > wt, H = () => {
        try {
          i.setPointerCapture(e.pointerId);
        } catch {
        }
      };
      f || (e.preventDefault(), H()), F === "dragging" && gs(i, s, d, B(e));
      const st = () => {
        var Bt, wt;
        F = "sliding", Pa = i, i.classList.add("held"), H(), (Bt = navigator.userActivation) != null && Bt.hasBeenActive && ((wt = navigator.vibrate) == null || wt.call(navigator, 8)), E = u ? (fo[d] ?? 100) / 100 : Number(i.getAttribute("aria-valuenow")) / 100;
      }, Tt = (Bt) => {
        F === "waiting" && X(Bt, si) ? !p && (S ? Math.abs(Bt.clientY - D) > Math.abs(Bt.clientX - q) : Math.abs(Bt.clientX - q) > Math.abs(Bt.clientY - D)) ? st() : F = "gone" : F === "pressed" && X(Bt, 4) && (F = "dragging"), F === "sliding" ? gs(i, s, d, Math.max(0, Math.min(1, E + (S ? D - Bt.clientY : Bt.clientX - q) / P()))) : F === "dragging" && gs(i, s, d, B(Bt));
      }, lt = (Bt) => {
        ["pointermove", "pointerup", "pointercancel"].forEach((wt, Lt) => i.removeEventListener(wt, Lt ? lt : Tt)), i.classList.remove("held"), Pa === i && (Pa = null), oe.delete(x), F === "sliding" || F === "dragging" ? xr(s, d) : Bt.type === "pointerup" && p ? oc(Ht("light", "toggle", d)) : Bt.type === "pointerup" && u && (F === "waiting" || F === "pressed") && Ye("light", "turn_on", d).catch(() => {
        }), Ba && F !== "sliding" && F !== "dragging" && Re();
      };
      i.addEventListener("pointermove", Tt), i.addEventListener("pointerup", lt), i.addEventListener("pointercancel", lt);
    }), t.addEventListener("touchmove", (e) => {
      Pa && e.cancelable && e.preventDefault();
    }, { passive: !1 });
  }
  return M && g && (Ih(), xp(M), M.addEventListener("pointerdown", Rm), xp(At), At.addEventListener("click", (t) => {
    t.target === At && fs();
  }), (kp = o.getElementById("homeNav")) == null || kp.addEventListener("click", () => {
    ot && Il();
  }), (Mp = o.querySelector(".bottomNav")) == null || Mp.insertAdjacentHTML("beforeend", '<button class="navBtn" id="dashEditNav" type="button" title="Edit" aria-label="Edit the dashboard" aria-pressed="false" hidden>' + Ts + "</button>"), (Sp = l("dashEditNav")) == null || Sp.addEventListener("click", () => v ? Bl(!bo) : wl(!ya)), M.addEventListener("pointerdown", jf), M.addEventListener("pointerdown", vf), M.addEventListener("click", (t) => {
    v && bo && t.target.closest(".tfBoardItem") && (t.preventDefault(), t.stopPropagation());
  }, !0), M.addEventListener("click", (t) => {
    t.target.closest("[data-hc-home-wx]") && !bo && Nl("weather");
  }), M.addEventListener("scroll", (t) => {
    var e;
    (e = t.target.classList) != null && e.contains("hcFadeList") && xd(t.target);
  }, !0), new ResizeObserver(() => {
    h.classList.contains("tfDash") && il() !== ol ? Re() : es();
  }).observe(M), window.addEventListener("resize", es, { passive: !0 }), At.addEventListener("keydown", (t) => {
    var e, a;
    if (t.key === "Escape")
      t.stopPropagation(), O != null && O.details ? Yl(!1) : fs();
    else if ((t.key === "ArrowLeft" || t.key === "ArrowRight") && ((a = (e = t.target).closest) != null && a.call(e, ".tfMoreDots"))) {
      t.preventDefault();
      const i = [...At.querySelectorAll(".tfMoreDots [data-more-page]")], s = i.findIndex((p) => p.getAttribute("aria-selected") === "true"), d = i[Math.max(0, Math.min(i.length - 1, s + (t.key === "ArrowRight" ? 1 : -1)))];
      d && us(Number(d.dataset.morePage), d.dataset.moreMode ?? null, !0);
    }
  })), dt(), {
    update(t) {
      if (!g) return;
      const e = !Object.keys(k).length;
      k = { ...Object.fromEntries(Object.entries(k).filter(([i]) => no(i))), ...t || {} };
      for (const i in k) i.startsWith("light.") && k[i].state === "on" && Bo(i) && Nn(i, Ua(k[i]));
      e ? qa() : Re();
    },
    // the bento's animation runs while it's mounted, so it goes while the card is away
    suspend() {
      Bn = !0, Ee == null || Ee.destroy(), Ee = null, Be == null || Be.forEach((t) => t.destroy()), Be = null;
    },
    resume() {
      Bn = !1, !(!g || !(M != null && M.querySelector("[data-tf]"))) && (Ha.isConnected && Gi(Ha.style.order), Ao());
    }
  };
}
const Kg = "0.21.2";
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
