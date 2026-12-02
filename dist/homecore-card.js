var Km = Object.defineProperty;
var Xm = (o, n, i) => n in o ? Km(o, n, { enumerable: !0, configurable: !0, writable: !0, value: i }) : o[n] = i;
var Ep = (o, n, i) => Xm(o, typeof n != "symbol" ? n + "" : n, i);
const Jm = ':host{display:flex;flex-direction:column;min-height:calc(100dvh - var(--header-height,0px));position:relative;background:#050505;color-scheme:dark;--color-bg-ground:#090909;--color-bg-card:#222222;--color-bg-tile:#2b2b2b;--color-fill-bright:#f1f1f1;--color-text-primary:#d9d9d9;--color-text-muted:#969696;--color-text-on-bright:#090909;--color-line:rgba(255,255,255,.14);--color-border-focus:#03a9f4;--color-accent-primary:#03a9f4;--color-text-on-accent:#090909;--color-bg-danger:#311313;--color-bg-danger-fill:#d53d3d;--color-border-danger:#8c2e2e;--color-text-danger:#ff7777;--color-text-on-danger:#ffffff;--color-state-hover:rgba(255,255,255,.08);--color-bg-chip:#090909;--color-fill-selected:#f1f1f1;--color-text-on-selected:#090909;--color-bg-segment-selected:#2b2b2b;--wx-clear:#03a9f4;--wx-cloudy:#d8d6d6;--wx-night:#1d2b4f;--wx-cloud-bright:#f1f1f1;--color-state-pressed:rgba(255,255,255,.14);--color-state-hover-on-bright:rgba(0,0,0,.06);--color-state-pressed-on-bright:rgba(0,0,0,.12);--scrim:rgba(0,0,0,.66);--lift:rgba(0,0,0,.5)}*{box-sizing:border-box}#app{color:var(--text);font-family:Inter,system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,sans-serif;transition:background .25s ease,color .25s ease;-webkit-font-smoothing:antialiased}[hidden]{display:none!important}button,input{font:inherit}#app{flex:1;display:flex;flex-direction:column;width:100%;margin:0;padding:0;background:var(--bg);text-align:left}#app{--bg:var(--color-bg-ground);--page:var(--color-bg-ground);--card:var(--color-bg-card);--card2:var(--color-bg-card);--modal:var(--color-bg-card);--timer:var(--color-bg-ground);--tile:var(--color-bg-tile);--tile-2:var(--color-bg-tile);--row:var(--color-bg-tile);--row-rest:var(--color-bg-tile);--raised:var(--color-bg-tile);--chip:var(--color-bg-tile);--segment:var(--color-bg-tile);--seg-on:var(--color-bg-segment-selected);--scroll-thumb:var(--color-bg-tile);--control:var(--color-bg-ground);--control-2:var(--color-bg-ground);--sunken:var(--color-bg-ground);--input:var(--color-bg-ground);--track:var(--color-bg-ground);--icon-bg:var(--color-bg-chip);--seg-bg:var(--color-bg-ground);--switch-off:var(--color-bg-ground);--stage:var(--color-bg-ground);--text:var(--color-text-primary);--soft:var(--color-text-primary);--muted:var(--color-text-muted);--border-hover:var(--color-text-muted);--knob-off:var(--color-text-muted);--today-ring:var(--color-text-muted);--line:var(--color-line);--lineb:var(--color-line);--field-line:var(--color-line);--divider:var(--color-line);--bright:var(--color-fill-bright);--slider-fill:var(--color-fill-bright);--segment-fill:var(--color-fill-bright);--timer-fill:var(--color-fill-bright);--on-bright:var(--color-text-on-bright);--hover:var(--color-state-hover);--wash-2:var(--color-state-hover);--danger:var(--color-text-danger);--danger-bg:var(--color-bg-danger);--danger-line:var(--color-border-danger);--danger-fill:var(--color-bg-danger-fill);--on-danger-fill:var(--color-text-on-danger);--primary:var(--color-accent-primary)}.shell{flex:1;display:flex;flex-direction:column;position:relative;width:100%;background:var(--page);border-radius:0;overflow:visible;transition:background .28s ease}#app.paused .shell{background:var(--primary)}#app.light.paused .shell{background:color-mix(in srgb,var(--primary) 55%,var(--color-bg-card))}#app.light{--color-bg-ground:#eeebe8;--color-bg-card:#fbf9f6;--color-bg-tile:#f3efea;--color-fill-bright:#26221e;--color-text-primary:#26221e;--color-text-muted:#6a625a;--color-text-on-bright:#fbf9f6;--color-text-on-accent:#26221e;--color-line:rgba(38,34,30,.12);--color-bg-danger:#f5dede;--color-border-danger:#e3a0a0;--color-text-danger:#b42a2a;--color-state-hover:rgba(38,34,30,.06);--color-state-pressed:rgba(38,34,30,.12);--color-bg-chip:#fbf9f6;--color-fill-selected:#26221e;--color-text-on-selected:#fbf9f6;--color-bg-segment-selected:#fbf9f6;--color-accent-primary:#0288d1;--color-border-focus:#0288d1;--scrim:rgba(38,34,30,.32);--lift:rgba(38,34,30,.16)}.view{display:none;width:100%;max-width:1184px;margin:0 auto;padding:22px 22px 76.8px}.view.active{display:block;flex:1 0 auto}.card,.panel,.tile{position:relative;background:var(--card);border-radius:36px;padding:22px;border-top:.32px solid var(--line);border-left:.32px solid var(--line);border-right:.32px solid var(--line);border-bottom:.16px solid var(--lineb)}.grid{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:16px}.pill,.primary,.navBtn,.tab,.back{cursor:pointer}.pill{min-height:0;padding:3.2px 0;border:0;border-radius:0;background:transparent;color:var(--text);text-decoration-line:underline;text-decoration-thickness:.8px;text-underline-offset:3.2px}.tab,.back{border-radius:799.2px;min-height:41.6px;padding:0 16px;background:var(--control);border:.32px solid var(--line);color:var(--text)}.primary{border-radius:799.2px;min-height:41.6px;padding:0 16px;border:0;background:var(--bright);color:var(--on-bright)}.hcAreaGallery{grid-column:span 12;display:flex;gap:16px;height:288px;overflow:hidden}.hcAreaPanel{position:relative;height:288px;flex:1 1 72px;min-width:70.4px;background:var(--card);border-radius:28.8px;padding:22.4px;border-top:.32px solid var(--line);border-left:.32px solid var(--line);border-right:.32px solid var(--line);border-bottom:.16px solid var(--lineb);overflow:hidden;box-sizing:border-box;transition:flex .32s ease;cursor:pointer}.hcAreaPanel.active{flex:7 1 0;min-width:0;cursor:default}.hcAreaPanel{--edge-proximity:0;--cursor-angle:45deg;--edge-sensitivity:36;--color-sensitivity:56;--cone-spread:25;--fill-opacity:.18;--glow-color-60:hsl(199deg 97% 68% / 60%);--glow-color-40:hsl(199deg 97% 68% / 40%);--glow-color-30:hsl(199deg 97% 68% / 30%);--glow-color-20:hsl(199deg 97% 68% / 20%);--glow-color-10:hsl(199deg 97% 68% / 10%);--gradient-one:radial-gradient(at 80% 55%,#c084fc 0px,transparent 50%);--gradient-two:radial-gradient(at 69% 34%,#f472b6 0px,transparent 50%);--gradient-three:radial-gradient(at 8% 6%,#38bdf8 0px,transparent 50%);--gradient-four:radial-gradient(at 41% 38%,#c084fc 0px,transparent 50%);--gradient-five:radial-gradient(at 86% 85%,#f472b6 0px,transparent 50%);--gradient-six:radial-gradient(at 82% 18%,#38bdf8 0px,transparent 50%);--gradient-seven:radial-gradient(at 51% 4%,#f472b6 0px,transparent 50%);isolation:isolate}.hcAreaPanel:before,.hcAreaPanel:after{content:"";position:absolute;top:0;right:0;bottom:0;left:0;border-radius:inherit;pointer-events:none;transition:opacity .18s ease-out}.hcAreaPanel:before{z-index:2;border:.8px solid transparent;background:linear-gradient(var(--card) 0 100%) padding-box,linear-gradient(#fff0 0,#fff0) border-box,var(--gradient-one) border-box,var(--gradient-two) border-box,var(--gradient-three) border-box,var(--gradient-four) border-box,var(--gradient-five) border-box,var(--gradient-six) border-box,var(--gradient-seven) border-box;opacity:clamp(0,calc(.72 * (var(--edge-proximity) - var(--color-sensitivity)) / (100 - var(--color-sensitivity))),.72);-webkit-mask-image:conic-gradient(from var(--cursor-angle) at center,black calc(var(--cone-spread) * 1%),transparent calc((var(--cone-spread) + 15) * 1%),transparent calc((100 - var(--cone-spread) - 15) * 1%),black calc((100 - var(--cone-spread)) * 1%));mask-image:conic-gradient(from var(--cursor-angle) at center,black calc(var(--cone-spread) * 1%),transparent calc((var(--cone-spread) + 15) * 1%),transparent calc((100 - var(--cone-spread) - 15) * 1%),black calc((100 - var(--cone-spread)) * 1%))}.hcAreaPanel:after{z-index:1;border:.8px solid transparent;background:var(--gradient-one) padding-box,var(--gradient-two) padding-box,var(--gradient-three) padding-box,var(--gradient-four) padding-box,var(--gradient-five) padding-box,var(--gradient-six) padding-box,var(--gradient-seven) padding-box;opacity:clamp(0,calc(var(--fill-opacity) * (var(--edge-proximity) - var(--color-sensitivity)) / (100 - var(--color-sensitivity))),.18);mix-blend-mode:soft-light;-webkit-mask-image:conic-gradient(from var(--cursor-angle) at center,transparent 5%,black 15%,black 85%,transparent 95%);mask-image:conic-gradient(from var(--cursor-angle) at center,transparent 5%,black 15%,black 85%,transparent 95%)}#app.light .hcAreaPanel{--glow-color-40:hsl(199deg 97% 48% / 40%);--glow-color-30:hsl(199deg 97% 48% / 30%);--glow-color-20:hsl(199deg 97% 48% / 20%);--glow-color-10:hsl(199deg 97% 48% / 10%)}.hcAreaPanel:not(.active) .panelExpanded{opacity:0;filter:blur(8px);pointer-events:none}.hcAreaPanel:not(.active) .panelCollapsed{opacity:1;filter:blur(0)}.hcAreaPanel.active .panelExpanded{opacity:1;filter:blur(0);pointer-events:auto}.hcAreaPanel.active .panelCollapsed{opacity:0;filter:blur(6.4px);pointer-events:none}.panelExpanded{position:relative;z-index:4;width:100%;height:100%;min-width:0;box-sizing:border-box;display:flex;flex-direction:column;justify-content:space-between;transition:opacity .22s ease,filter .22s ease}.panelCollapsed{position:absolute;top:0;right:0;bottom:0;left:0;z-index:4;display:flex;align-items:center;justify-content:center;opacity:0;filter:blur(6.4px);transition:opacity .22s ease,filter .22s ease}.hcAreaPanelTop{display:flex;justify-content:space-between;align-items:flex-start;gap:22.4px;width:100%;min-width:0;box-sizing:border-box}@media (max-width:900px){.hcAreaGallery{overflow-x:auto;scroll-snap-type:x mandatory;padding-bottom:3.2px}.hcAreaPanel,.hcAreaPanel.active{height:288px;flex:0 0 min(68.8vw,544px);min-width:min(68.8vw,544px);scroll-snap-align:start}.panelCollapsed{display:none}.hcAreaPanel:not(.active) .panelExpanded{opacity:1;filter:none;pointer-events:auto}}.activityHeader{display:flex;align-items:center;gap:var(--inset);margin-bottom:var(--inset)}.icon{width:var(--glyph-size);height:var(--glyph-size);flex:none;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}.icon *{vector-effect:non-scaling-stroke}.activityRows{display:grid;gap:9.6px}.activityRow{display:grid;grid-template-columns:43.2px minmax(0,1fr);align-items:center;gap:11.2px;background:var(--tile-2);border-radius:24px;padding:12px 14px}.activityRowMeta{color:var(--soft);margin-top:2.4px}.toast{position:absolute;right:20.8px;top:20.8px;z-index:60;background:var(--bright);color:var(--on-bright);border-radius:799.2px;padding:8.8px 12.8px;opacity:0;transform:translateY(-6.4px);pointer-events:none;transition:opacity .18s ease,transform .18s ease}.toast.show{opacity:1;transform:none}.sectionLabel{margin:0 0 8px 22.4px}.settingsHeader{display:flex;align-items:center;gap:12.8px;margin-bottom:24px}.back{width:46.4px;padding:0;font-size:24px}.tabs.rubberTabs{position:relative;display:inline-flex;gap:0;padding:3.2px;margin-bottom:17.6px;border-radius:12.8px;background:var(--control);border:.32px solid var(--line);overflow:hidden}.rubberIndicator{position:absolute;top:3.2px;left:3.2px;height:calc(100% - 6.4px);width:0;border-radius:12.8px;background:var(--bright);transition:left .34s cubic-bezier(.2,1.35,.4,1),width .34s cubic-bezier(.2,1.35,.4,1),transform .18s ease;transform-origin:center;z-index:0}.tabs.rubberTabs .tab{position:relative;z-index:1;min-height:41.6px;padding:0 16px;border:0;background:transparent;color:var(--text)}.tabs.rubberTabs .tab.active{color:var(--on-bright)}.settingsPane{display:none}.settingsPane.active{display:block}.toggleList{display:grid;gap:9.6px}.toggleRow{display:flex;justify-content:space-between;align-items:center;gap:14.4px;background:var(--raised);border-radius:22.4px;padding:14.4px 16px}.status{color:var(--muted);margin-top:3.2px}.note{color:var(--muted);line-height:1.5;max-width:688px}.switch{position:relative;width:50px;height:28px;padding:0;border-radius:var(--r-inner);background:var(--line);border:.4px solid var(--line);opacity:1;flex:0 0 auto;cursor:pointer;transition:background .18s ease,opacity .18s ease}.switch:after{content:"";position:absolute;width:24px;height:24px;top:50%;left:1.6px;border-radius:12px 4px 4px 12px;background:var(--text);transform:translateY(-50%);transition:left .18s ease,border-radius .18s ease,background .18s ease}.switch.on{background:var(--color-accent-primary);opacity:1}.switch.on:after{left:calc(100% - 25.6px);border-radius:4px 12px 12px 4px;background:var(--color-text-on-accent)}.themeChoice{display:flex;gap:9.6px;flex-wrap:wrap;align-items:center;margin:0}.themeBtn{min-height:32px;padding:0 11.2px;border:.32px solid var(--field-line);background:var(--control-2);color:var(--text);cursor:pointer}.themeBtn.active{background:var(--bright);color:var(--on-bright);border-color:var(--bright)}.wxLayoutBtn{min-height:32px;padding:0 11.2px;border:.32px solid var(--field-line);background:var(--control-2);color:var(--text);cursor:pointer}.wxLayoutBtn[aria-pressed=true]{background:var(--bright);color:var(--on-bright);border-color:var(--bright)}.settingsSelect{min-width:96px;min-height:32px;padding:0 27.2px 0 12px;border-radius:var(--r-inner);border:.32px solid var(--field-line);background:var(--control-2);color:var(--text);font:inherit}.bottomNav{position:sticky;bottom:22.4px;display:flex;gap:22.4px;z-index:100;width:max-content;margin:-65.6px 0 0 22.4px}.navBtn{width:43.2px;height:43.2px;padding:0;border-radius:16px;background:var(--control);border:.32px solid var(--line);color:var(--text)}.navBtn.active{background:var(--color-fill-selected);color:var(--color-text-on-selected)}@media (max-width:900px){.grid{grid-template-columns:1fr}}@media (max-width:620px){#app{padding:0}.shell{border-radius:0}.view{padding:14.4px 14.4px 75.2px}}.card,.panel,.tile{border-radius:var(--r-card)}:host(:fullscreen){overflow:auto;width:100vw;height:100vh}#app :focus{outline:none}#app :focus-visible{outline:2.4px solid var(--primary);outline-offset:2.4px}#app .hcAreaPanel:focus-visible{outline-offset:-2.4px}@media (max-width:620px){.bottomNav{margin-left:14.4px}}.grid>*{min-width:0}.activityRowMeta{color:var(--text);margin-top:1.6px;font-variant-numeric:tabular-nums}:host{--primary:#03A9F4;--font:Inter,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;--font-tile:Geist,var(--font);--w-regular:400;--w-medium:500;--w-semibold:600;--w-bold:700;--w-heavy:800;--t-display:52px;--t-title:22px;--t-card-title:18px;--t-value:16px;--t-section:18px;--t-strong:14px;--t-body:12px;--t-caption:12px;--lh-display:1.05;--lh-title:1;--t-wx-temp:64px;--t-wx-range:24px;--t-tile-title:14px;--lh-tile-title:20px;--t-tile-detail:16px;--lh-tile-detail:20px;--inset:10px;--r-card:34px;--r-tile:24px;--r-inner:16px;--r-fine:12px;--tile-min:60px;--chip-size:40px;--glyph-size:34px;--gutter:22px;--grid-gap:16px}@media (max-width:620px){:host{--t-display:46px;--t-title:20px;--t-value:20px;--t-section:16px;--t-strong:15px;--t-body:14px;--t-caption:11px;--lh-display:.92;--lh-title:1.05}}#app{font-family:var(--font);font-size:var(--t-body);font-weight:var(--w-regular);line-height:1.4}#app button,#app input,#app select,#app textarea{font-family:inherit}:where(#app) strong,:where(#app) b{font-weight:var(--w-bold)}.settingsTitle{font-size:var(--t-display);font-weight:var(--w-heavy);line-height:var(--lh-display);letter-spacing:-.055em}.activityTitle{font-size:var(--t-card-title);font-weight:var(--w-medium);font-style:italic;line-height:1.1;letter-spacing:-.02em;text-box:trim-both cap alphabetic}.activityRowMeta{font-size:var(--t-value);font-weight:var(--w-regular);line-height:1.15;letter-spacing:-.02em}.sectionLabel{font-size:var(--t-section);font-weight:var(--w-regular);line-height:1.2;letter-spacing:-.01em}.activityRowName,.timeLabel{font-family:var(--font-tile);font-size:var(--t-tile-title);font-weight:var(--w-semibold);line-height:var(--lh-tile-title);letter-spacing:0}.toggleRow strong,.primary,.tab,.themeBtn,.wxLayoutBtn,.toast{font-size:var(--t-strong);font-weight:var(--w-semibold);line-height:1.25;letter-spacing:-.01em}.status,.note,.settingsSelect,.pill{font-size:var(--t-body);font-weight:var(--w-regular);line-height:1.4;letter-spacing:0}.metaTable th,#app code{font-size:var(--t-caption);font-weight:var(--w-regular);line-height:1.35;letter-spacing:0}.hcAreaGallery,.hcAreaPanel{height:340px}@media (max-width:900px){.hcAreaPanel,.hcAreaPanel.active{height:320px}}@media (max-width:900px){.hcAreaGallery{height:auto}.hcAreaPanel,.hcAreaPanel.active{height:auto;min-height:320px}}@media (max-width:620px){.view{padding-left:0;padding-right:0}.settingsHeader{margin-left:16px;margin-right:16px}.tabs.rubberTabs,.sectionLabel{margin-left:16px}.grid{gap:8px}.sectionLabel{margin-bottom:8px}.hcAreaGallery{gap:8px}.hcAreaPanel,.hcAreaPanel.active{flex:0 0 100%;min-width:100%}.card,.hcAreaPanel{padding:16px}.activityRows{gap:8px}.activityRow{padding:10px 12px}}.tabs.rubberTabs .tab{white-space:nowrap}@media (max-width:620px){.tabs.rubberTabs{display:flex;width:max-content;max-width:calc(100% - 32px);overflow-x:auto;scrollbar-width:none}.tabs.rubberTabs::-webkit-scrollbar{display:none}.tabs.rubberTabs .tab{flex:0 0 auto}}.toast{position:fixed;z-index:400;display:flex;align-items:center;gap:12.8px}.toast.withAction{pointer-events:auto}.toastAction{border:0;padding:0;background:none;color:inherit;font:inherit;text-decoration:underline;text-underline-offset:3px;cursor:pointer}.metaTableWrap{overflow-x:auto}.metaTable{width:100%;border-collapse:collapse}.metaTable th{text-align:left;color:var(--muted);padding:12px 16px;border-bottom:.32px solid var(--divider);text-transform:uppercase;letter-spacing:.1em}.metaTable td{padding:12px 16px;border-top:.32px solid var(--divider);vertical-align:middle;color:var(--soft)}.metaTable tbody tr:first-child td{border-top:0}.metaTable :is(th,td):first-child{padding-left:4px}.metaTable :is(th,td):last-child{padding-right:4px}.metaTable .metaSwitchCol{width:1%;white-space:nowrap;text-align:right}.metaTable .metaSwitchCol .switch{display:inline-block;vertical-align:middle}.sheet{position:absolute;left:0;right:0;bottom:0;z-index:31;display:grid;gap:14px;max-height:88%;overflow-y:auto;overscroll-behavior:contain;padding:10px 16px calc(22px + env(safe-area-inset-bottom,0px));border-radius:var(--r-card) var(--r-card) 0 0;background:var(--modal);box-shadow:0 -.5px 0 var(--divider),0 -18px 40px var(--lift);transform:translateY(105%);visibility:hidden;transition:transform .42s cubic-bezier(.2,.9,.25,1.06),visibility 0s linear .42s}.sheet.open{transform:none;visibility:visible;transition:transform .42s cubic-bezier(.2,.9,.25,1.06)}@media (prefers-reduced-motion: reduce){.sheet{transition:none}}.card,.panel,.hcAreaPanel.active{padding:var(--inset)}.hcAreaPanel{border-radius:var(--r-tile);padding:var(--inset)}.hcAreaPanel.active,.activityRow{border-radius:var(--r-tile)}.activityRow{min-height:var(--tile-min);padding:var(--inset);gap:var(--inset)}.activityRow{grid-template-columns:var(--chip-size) minmax(0,1fr)}.activityRows{gap:12px}.activityRowMeta{color:var(--text)}.activityRowMeta{margin-top:0}.navBtn,.back{display:grid;place-items:center;width:var(--chip-size);height:var(--chip-size);min-height:0;padding:0;border-radius:var(--r-inner)}.segBtn{min-height:38px;padding:0 20px;border:0;border-radius:var(--r-fine);background:transparent;color:var(--text);cursor:pointer}.segBtn:hover{background:var(--hover)}.tabs.rubberTabs{padding:4px;gap:4px;border:0;border-radius:var(--r-inner);background:var(--seg-bg)}.rubberIndicator{top:4px;left:4px;height:calc(100% - 8px);border-radius:var(--r-fine);background:var(--seg-on)}.tabs.rubberTabs .tab{min-height:38px;padding:0 20px}.tabs.rubberTabs .tab.active{color:var(--text)}#app.light .rubberIndicator{box-shadow:0 1px 3px var(--lift)}@media (max-width:620px){:host{--gutter:0px;--grid-gap:8px}}#app{--group-bg:var(--card)}.sheet{--group-bg:var(--tile)}.view{padding-left:var(--gutter);padding-right:var(--gutter)}.grid{gap:var(--grid-gap)}#settingsView .toggleList{display:grid;gap:0;border-radius:var(--r-tile);background:var(--group-bg);overflow:hidden}#settingsView .toggleRow{position:relative;display:flex;align-items:center;justify-content:space-between;gap:16px;min-height:56px;padding:12px 16px;border-radius:0;background:transparent}#settingsView .status{color:var(--muted);margin-top:0;font-variant-numeric:tabular-nums}#settingsView .card{display:grid;gap:12px;padding:0;border:0;border-radius:0;background:none}#settingsView .card+.card{margin-top:36px}#settingsView .note{margin:0 4px 4px}#settingsView .toggleRow>div:first-child{display:grid;gap:2px;min-width:0}@keyframes wxBreathe{50%{transform:scale(1.03)}}@keyframes wxBob{50%{transform:translateY(-1px)}}@keyframes wxDrift{0%,to{transform:translate(-1.5px)}50%{transform:translate(1.5px)}}@keyframes wxFall{0%{transform:translateY(-5px);opacity:0}18%,72%{opacity:1}to{transform:translateY(9px);opacity:0}}@keyframes wxSnow{0%{transform:translateY(-6px);opacity:0}20%,75%{opacity:1}to{transform:translate(1.5px,8px);opacity:0}}@keyframes wxTwinkle{50%{opacity:.35}}.segBtn{transition:background .15s ease,transform .18s cubic-bezier(.34,1.46,.64,1),box-shadow .15s ease,color .15s ease}.segBtn:hover{background:transparent}@media (hover:hover){.segBtn:hover{background:var(--color-state-hover)}}.tabs.rubberTabs .tab.active:hover{background:transparent}.segBtn:active{background:var(--color-state-pressed);transform:scale(.97)}.segBtn:focus-visible{outline:none;box-shadow:inset 0 0 0 2px var(--color-border-focus)}.segBtn:disabled{opacity:.4;cursor:default}', Qm = `#app{--hc-on-accent:#f4f3f3;--hc-open-edge:rgba(255,255,255,.1);--hc-hair:inset 0 0 0 .2px var(--line),inset 0 -.2px 0 var(--line);--hc-hair-all:inset 0 0 0 .4px var(--line)}#app.light{--hc-open-edge:#e3e3e3}#homeView .card{padding:var(--inset);border-radius:var(--r-card);box-shadow:var(--hc-hair)}#homeView .card:has(>.activityHeader){padding-top:14px;box-shadow:var(--hc-hair-all)}#homeView .activityHeader{height:28px;padding:0 18px;gap:22px;margin-bottom:10px}#homeView .activityHeader .activityIcon{display:none}:is(#homeView,.tfMoreBackdrop,.tfEditTray,.tfMiniPhone) .activityTitle{font:500 18px/1.2 var(--font-tile);font-style:normal;letter-spacing:-.01em;text-box:none}#homeView .card .activityRows{gap:0}#homeView .card .jointRows{padding:0;background:transparent}#homeView .card .activityRow{min-height:var(--tile-min);padding:var(--inset);gap:12px;border-radius:var(--r-tile);grid-template-columns:var(--chip-size) minmax(0,1fr);background:transparent}#homeView .activityRowName{font:600 14px/20px var(--font-tile)}#homeView .activityRowMeta{font:400 16px/1.15 var(--font);margin:0}#homeView .card .activityRow.tap{cursor:pointer}#homeView .card .activityRow:is(.tap,:has(.tfName)){transition:background .15s ease,box-shadow .15s ease}#homeView .card .activityRow:is(.tap,:has(.tfName)):hover{background:var(--tile);box-shadow:inset 0 0 0 .2px var(--line),inset 0 -.4px 0 var(--line)}#homeView .wxWide{gap:16px}#homeView .wxCondition{display:flex;flex-direction:column;justify-content:space-between;gap:10px;padding:10px 16px;border-radius:28px}#homeView .wxCondName{font:400 18px/1.2 var(--font)}@media (max-width:620px){#homeView .wxDeg{font-size:46px}#homeView .wxRange{font-size:20px}}.tfLabel{grid-column:1/-1}.tfCard{grid-column:span 6;align-self:start;display:flex;flex-direction:column}.tfIcon{display:grid;place-items:center;width:var(--chip-size);height:var(--chip-size);border-radius:var(--r-inner);flex:none;--mdc-icon-size:var(--glyph-size)}#app.house{--hc-icon:#3a3a3a;--hc-icon-ink:var(--text)}#app.house.light{--hc-icon:#e6e6e6;--hc-icon-ink:var(--title)}@media (max-width:620px){#app.house{--grid-gap:16px}#app.house .settingsTitle{font-size:32px}#app.house :is(.tfAreaHead,#settingsView>.settingsHeader) .back{margin-block:calc((32px * .92 - 40px) / 2)}#app.house :is(.tfAreaHead,#settingsView>.settingsHeader) .back svg{width:24px;height:24px}}@container wb-bento (width < 652px){#app.house .wbBento{gap:var(--grid-gap)}#app.house .wbItem[data-size=tile]{width:calc((100% - var(--grid-gap)) / 2)}}#app.house #homeView{overflow-anchor:none}.tfCard .activityRow .tfIcon{background:var(--hc-icon);color:var(--hc-icon-ink)}.tfCard .activityRow{display:grid;align-items:center}.tfBack{display:grid;place-items:center;width:34px;height:34px;padding:0;border:0;background:transparent;color:var(--text);cursor:pointer}.tfBack .icon{width:34px;height:34px}.tfGraph{display:block;width:100%;flex:1;min-height:80px}.tfGraph text{fill:var(--muted);font:400 11px var(--font)}.tfAction{display:flex;flex-direction:column;gap:14px;padding:18px;border-radius:28px;background:var(--card);box-shadow:var(--hc-hair)}.tfActionHead{display:flex;align-items:center;gap:12px;min-width:0}.tfAction>.tfActionHead{margin-bottom:auto}.tfActionHead>:is(div,.tfName){min-width:0}.tfAction .tfIcon{border:0;padding:0;background:var(--hc-icon);color:var(--hc-icon-ink);cursor:pointer}.tfAction.on[data-light] .tfIcon{background:var(--light-soft);color:var(--light-ink)}.tfBar{position:relative;height:46px;border-radius:16px;background:var(--tile);overflow:hidden;cursor:pointer;touch-action:pan-y;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}:is(.tfBar,.tfTilt).held{outline:2px solid var(--primary);outline-offset:-2px}.tfBar i{position:absolute;inset:0 auto 0 0;background:linear-gradient(90deg,#ffc247,#fa0)}.tfBar .was{position:absolute;top:12px;bottom:12px;width:2px;margin-left:-1px;border-radius:1px;background:var(--text);opacity:.22}.tfBar:focus-visible{outline:2px solid var(--primary);outline-offset:2px}.tfBlock{grid-column:span 6;align-self:start;display:grid;align-content:start;min-width:0;container-type:inline-size}.tfActions{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}.tfAction{grid-column:span 2}@container (max-width:289px){.tfActions{grid-template-columns:1fr}.tfAction{grid-column:auto}}.tfBar:after{content:"";position:absolute;top:0;right:0;bottom:0;left:0;border-radius:inherit;box-shadow:var(--hc-hair-all);pointer-events:none}.tfAction :is(.activityRowName,.activityRowMeta){white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#app.house #settingsView :is(.rubberTabs:not(.houseTabs),.settingsPane:not(#housePane)){display:none}#app.house #housePane{display:block}#housePane .houseTab{display:none}#housePane .houseTab.active{display:block}#housePane .toggleRow:has(>.switch){flex-direction:row-reverse;justify-content:flex-end}#housePane .toggleRow:has(>.switch)>div:first-child{flex:1}#housePane .toggleRow:has(>.themeChoice,>.settingsSelect){flex-direction:column;align-items:stretch;gap:12px}#housePane .toggleRow>.settingsSelect{width:100%}#housePane .themeChoice[hidden]{display:none}#housePane .houseTab>.card:has(>.tfSetGroup){gap:24px}#housePane .tfSetGroup{display:grid;gap:8px}#housePane .tfSetGroup>.sectionLabel{margin:0 16px}#housePane{container:housepane/inline-size}#housePane .tfLightCards{display:none}@container housepane (width < 720px){#housePane .houseTab .metaTableWrap{display:none}#housePane .tfLightCards{display:grid;gap:8px}}#housePane .wxLayoutBtn:disabled{opacity:.4;cursor:default}.tfTableNote{margin:0 0 12px;padding:10px 14px;border-radius:var(--r-inner);background:color-mix(in srgb,var(--primary) 14%,transparent);color:var(--text)}.tfLightTable td{white-space:nowrap}.tfLightTable td strong{font:600 14px/20px var(--font-tile)}.tfLightTable .settingsSelect{min-width:150px}.tfLightTable .settingsSelect:disabled{opacity:.4}.tfDacPad{min-width:0}.tfDacPad>dual-controller-v3{display:block}.tfBento{grid-column:1/-1;min-width:0}.tfIcon.art{background-size:cover;background-position:center}.tfBar.ct{background:linear-gradient(90deg,#ff9e45,#ffd3a3 32%,#fff7ee 55%,#d7e7ff)}.tfBar.hue{background:linear-gradient(90deg,red,#ff0 17%,#0f0 33%,#0ff,#00f 67%,#f0f 83%,red)}.tfBar b{position:absolute;top:8px;bottom:8px;width:4px;margin-left:-2px;border-radius:2px;background:#fff;box-shadow:0 0 0 .5px #0006,0 1px 3px #00000040}.tfAction:not(.on) .tfBar:is(.ct,.hue){opacity:.45}.tfBar:is(.pos,.vol) i{background:var(--primary)}:is(.tfStep,.tfSeg,.tfBlocks,.tfTilt,.tfChips){font-family:var(--font-tile)}.tfStep{display:flex;align-items:center;height:46px;border-radius:16px;background:var(--tile);box-shadow:var(--hc-hair-all)}.tfStep button{flex:0 1 46px;min-width:32px;height:46px;min-height:0;padding:0;border:0;border-radius:16px;background:transparent;color:var(--text);cursor:pointer}.tfStep svg{display:block;width:22px;height:22px;margin:auto;fill:currentColor}.tfStep output{flex:1 0 auto;white-space:nowrap;text-align:center;font:500 20px/1.2 var(--font-tile);font-variant-numeric:tabular-nums}.tfSeg{display:flex;gap:4px;height:46px;padding:4px;border-radius:16px;background:var(--tile);box-shadow:var(--hc-hair-all)}.tfSeg button{flex:1;min-width:0;min-height:0;padding:0 6px;border:0;border-radius:12px;background:transparent;color:var(--muted);font:600 14px/20px var(--font-tile);cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tfSeg button[aria-pressed=true]{background:var(--bright);color:var(--on-bright)}.tfSeg button:not([aria-pressed]){color:var(--text)}.tfSeg button:disabled{opacity:.4;cursor:default}.tfSeg svg{display:block;width:22px;height:22px;margin:auto;fill:currentColor}#housePane .themeChoice,.tfBoardMenu .tfHeightTabs,.wb .wbSegments{gap:4px;padding:4px;border:0;border-radius:16px;background:var(--tile);box-shadow:var(--hc-hair-all)}#housePane .themeChoice{display:flex;flex-wrap:nowrap;width:100%}#housePane .themeChoice>button{flex:1 1 0;overflow:hidden;text-overflow:ellipsis}:is(#housePane .themeChoice :is(.wxLayoutBtn,.themeBtn),.tfBoardMenu .tfHeightTabs button,.wb .wbSegments button){height:38px;min-width:0;min-height:0;padding:0 12px;border:0;border-radius:12px!important;background:transparent;color:var(--muted);font:600 14px/20px var(--font-tile)!important;white-space:nowrap;cursor:pointer}:is(#housePane .themeChoice :is(.wxLayoutBtn,.themeBtn),.tfBoardMenu .tfHeightTabs button,.wb .wbSegments button):hover:not(:disabled):not([aria-pressed=true]):not([aria-checked=true]):not(.active){background:transparent;color:var(--text)}:is(#housePane .themeChoice :is(.wxLayoutBtn[aria-pressed=true],.themeBtn.active),.tfBoardMenu .tfHeightTabs button[aria-checked=true],.wb .wbSegments button[aria-pressed=true]){background:var(--bright);color:var(--on-bright)}.tfChips{display:flex;flex-wrap:wrap;gap:8px}.tfChips button{height:40px;min-height:0;padding:0 14px;border:0;border-radius:16px;background:var(--tile);color:var(--text);font:600 14px/20px var(--font-tile);cursor:pointer;box-shadow:var(--hc-hair-all)}.tfChips button[aria-pressed=true]{background:var(--bright);color:var(--on-bright)}.tfCard .tfPlug .tfIcon{border:0;padding:0;cursor:pointer}.tfCardGraph{height:120px;padding:0 var(--inset)}.tfCardGraph .tfGraph{height:100%}.tfAction.on[data-tone=alarm] .tfIcon{background:#e53935;color:#fff}.tfName{flex:1;display:block;min-width:0;min-height:0;padding:0;border:0;border-radius:0;background:none;color:inherit;font:inherit;text-align:left;cursor:pointer}.tfName>span{display:block}.tfTitleBtn{min-height:0;padding:0;border:0;border-radius:0;background:none;color:inherit;text-align:left;cursor:pointer}.tfAreas{grid-column:1/-1;min-width:0}.tfBlocks{position:relative;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:4px;height:46px;padding:4px;border-radius:16px;background:var(--tile);box-shadow:var(--hc-hair-all);cursor:pointer;touch-action:none;-webkit-user-select:none;user-select:none;container:blocks/inline-size}.tfBlocks>span{position:relative;display:grid;place-items:center;overflow:hidden;border-radius:4px;transition:background .12s}.tfBlocks>span:first-child{border-radius:12px 4px 4px 12px}.tfBlocks>span:nth-child(4){border-radius:4px 12px 12px 4px}.tfBlocks:not(.fine)>span:hover{background:color-mix(in srgb,var(--text) 7%,transparent)}.tfBlocks i{position:absolute;inset:0 auto 0 0;border-radius:inherit;background:var(--primary)}.tfBlocks b{position:relative;color:var(--text);font:600 14px/1 var(--font-tile);transition:opacity .15s}.tfBlocks b small{font:inherit}@container blocks (width < 164px){.tfBlocks b small{display:none}}.tfBlocks b.lit{color:#fff}.tfBlocks.fine b{opacity:0}.tfTip{position:absolute;bottom:calc(100% + 8px);z-index:2;transform:translate(-50%);padding:3px 8px;border-radius:7px;background:var(--text);color:var(--card);font:700 12px/16px var(--font-tile);white-space:nowrap;pointer-events:none;opacity:0;transition:opacity .12s}.tfBlocks.fine .tfTip{opacity:1}.tfTilt{position:relative;display:flex;align-items:center;justify-content:space-between;height:46px;border-radius:16px;background:var(--tile);box-shadow:var(--hc-hair-all);cursor:pointer;touch-action:pan-y;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}.tfTilt i{position:absolute;top:4px;bottom:4px;left:4px;border-radius:12px;background:var(--primary)}.tfTilt span{position:relative;padding:0 16px;color:var(--text);font:600 14px/1 var(--font-tile)}.tfTilt span.lit{color:#fff}:is(.tfBlocks,.tfTilt):focus-visible{outline:2px solid var(--primary);outline-offset:2px}.tfCoverBtns svg{fill:none}.tfCoverArt{align-self:center;width:min(294px,100%,max(150px,100vh - 520px));aspect-ratio:1;border-radius:24px;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent}.tfCoverArt.x{cursor:ew-resize}.tfCoverArt.y{cursor:ns-resize}.tfCoverArt:focus-visible{outline:none;box-shadow:0 0 0 3px var(--primary)}.tfCoverArt svg{display:block;width:100%;height:100%}.tfSide{grid-column:1/-1;align-self:start;min-width:0}.tfSideLabel{display:flex;align-items:baseline;justify-content:space-between;gap:16px;margin-right:22.4px}#homeView .tfSide.tfSums .card .activityRows{grid-template-columns:repeat(auto-fill,minmax(min(150px,calc(50% - 10px)),1fr))}#homeView .tfSide.tfFavs .card .activityRows{grid-template-columns:repeat(auto-fill,minmax(min(240px,calc(50% - 10px)),1fr))}#homeView .tfSum .tfIcon{background:var(--sum,var(--hc-icon));color:var(--sum-ink,var(--hc-icon-ink))}#app.house .tfSum{--sum-ink:var(--sum-d,var(--hc-icon-ink))}#app.house.light .tfSum{--sum-ink:var(--sum-l,var(--hc-icon-ink))}#app.house .tfSum[data-summary=climate]{--g0:var(--g0-d);--g1:var(--g1-d);--g2:var(--g2-d)}#app.house.light .tfSum[data-summary=climate]{--g0:var(--g0-l);--g1:var(--g1-l);--g2:var(--g2-l)}#app.house .tfSum[data-summary=climate] .tfIcon svg :is(path,circle,rect):not(mask *){fill:url(#hcClimateGrad)}.tfGradDefs{position:absolute;width:0;height:0;overflow:hidden;pointer-events:none}.tfSide :is(.activityRowName,.activityRowMeta){white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tfSide .activityRow>div{min-width:0}:is(.tfCard,.tfMoreList,.tfMoreActions) .tfPlug.on[data-light] .tfIcon{background:var(--light-soft);color:var(--light-ink)}:is(.tfCard,.tfMoreList,.tfMoreActions) .tfPlug.on[data-tone=alarm] .tfIcon{background:#e53935;color:#fff}.tfMoreList{display:flex;flex-direction:column;gap:14px}.tfMoreGroupName{margin:0 0 4px 10px;color:var(--muted);font:500 13px/18px var(--font)}.tfMoreTiles{display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}.tfMoreTiles.single{grid-template-columns:1fr}.tfMoreList .activityRow{display:grid;grid-template-columns:var(--chip-size) minmax(0,1fr);align-items:center;gap:12px;min-height:var(--tile-min);padding:var(--inset);border-radius:var(--r-tile);transition:background .15s ease}.tfMoreList .activityRow:hover{background:var(--tile)}.tfMoreList .activityRow .tfIcon{background:var(--hc-icon);color:var(--hc-icon-ink)}.tfMoreList .tfPlug .tfIcon{border:0;padding:0;cursor:pointer}.tfMoreList .tfPick{grid-template-columns:var(--chip-size) minmax(0,1fr) auto}.tfMoreList :is(.activityRowName,.activityRowMeta){white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tfStar{display:grid;place-items:center;width:34px;height:34px;min-height:0;padding:0;border:0;background:none;color:var(--muted);cursor:pointer}.tfStar[aria-pressed=true]{color:#fa0}.tfStar svg{width:24px;height:24px}.tfMoreHead .activityTitle{flex:1;min-width:0}.tfMoreBackdrop{position:fixed;top:0;right:0;bottom:0;left:0;z-index:180;display:grid;place-items:center;padding:16px;background:#00000073}.tfMoreBackdrop,.tfMore,.tfMoreSideInner,.tfMoreSideBody{overscroll-behavior:contain}.tfMoreBackdrop[hidden]{display:none}.tfMoreBackdrop.tfMoreUnder{z-index:179;pointer-events:none}.tfMore{flex:none;width:440px;max-width:100%;min-height:0;overflow:auto;display:flex;flex-direction:column;gap:14px;padding:20px;border-radius:var(--r-card);background:var(--card);box-shadow:var(--hc-hair-all)}.tfMoreHead{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:34px}.tfMoreState{font:500 28px/1.15 var(--font-tile);letter-spacing:-.01em}.tfMoreSub{margin-top:3px;color:var(--muted);font:500 13px/18px var(--font)}.tfMoreState.live{color:var(--primary)}.tfMoreRows{display:flex;flex-direction:column}.tfMoreRow{display:flex;justify-content:space-between;gap:16px;padding:10px 0;box-shadow:inset 0 -.4px 0 var(--line);font:400 14px/20px var(--font)}.tfMoreRow span:first-child{color:var(--muted)}.tfMoreNote{color:var(--muted);font:400 12px/16px var(--font)}@media (max-width:1199px) and (min-width:901px){.tfCard{grid-column:span 6}.tfBlock{grid-column:span 12}}@media (max-width:900px){.tfCard,.tfBlock{grid-column:auto}}.tfMoreTileHead .tfName{display:grid;flex:1;min-width:0;cursor:default}.tfMoreTileHead :is(.activityRowName,.activityRowMeta){white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tfMoreTileHead .tfIcon{border:0;padding:0;background:var(--hc-icon);color:var(--hc-icon-ink);cursor:pointer}.tfMoreTileHead div.tfIcon{cursor:default}.tfMoreTileHead.on[data-light] .tfIcon{background:var(--light-soft);color:var(--light-ink)}.tfMoreTileHead.on[data-tone=alarm] .tfIcon{background:#e53935;color:#fff}.tfMorePages{display:grid;grid-auto-flow:column;grid-auto-columns:100%;align-items:start;gap:20px;flex:none;overflow-x:auto;overflow-y:hidden;overscroll-behavior-x:contain;scroll-snap-type:x mandatory;scrollbar-width:none;transition:height .25s cubic-bezier(.2,.7,.3,1)}@media (prefers-reduced-motion:reduce){.tfMorePages{transition:none}}.tfMorePages::-webkit-scrollbar{display:none}.tfMorePage{display:flex;flex-direction:column;gap:14px;min-width:0;scroll-snap-align:start;scroll-snap-stop:always}.tfMoreSpace{flex:none;display:flex;flex-direction:column;justify-content:space-between;gap:12px;height:224px;padding:18px;border-radius:16px;background:var(--tile);overflow:hidden}.tfMoreSpace.tfMoreFill{justify-content:center;align-items:center;height:auto;padding:0;background:none;border-radius:0}.tfMoreSpace.tfMoreFill>.tfCoverArt{width:100%;height:auto;max-width:none;align-self:center}.tfMoreSpace.tfMoreFill>.tfDacPad{width:100%;height:100%}.tfMoreBig{display:flex;align-items:baseline;min-width:0;font:500 64px/1 var(--font-tile);letter-spacing:-.03em;white-space:nowrap}.tfMoreBig.live{color:var(--primary)}.tfMoreNum{overflow:hidden;text-overflow:ellipsis}.tfMoreUnit{margin-inline-start:6px;font-size:24px;letter-spacing:0}.tfMoreFacts{display:flex;flex:1;flex-direction:column;justify-content:space-evenly;min-height:0}.tfMoreFact{display:flex;justify-content:space-between;gap:16px;font:400 14px/20px var(--font)}.tfMoreFact span:first-child{color:var(--muted)}.tfMoreFact span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tfMoreGraph{display:flex;flex:none;flex-direction:column;gap:6px}.tfMoreGraph .tfMoreGroupName{margin:0}.tfMoreGraph .tfGraph.tfDay{width:100%}.tfMoreDots{display:flex;flex:none;justify-content:center;gap:4px;margin-top:-4px}.tfMoreDots button{display:grid;place-items:center;width:24px;height:24px;min-height:0;padding:0;border:0;background:none;cursor:pointer}.tfMoreDots button:before{content:"";width:8px;height:8px;border-radius:50%;background:var(--muted);opacity:.45;transition:opacity .15s ease,background .15s ease}.tfMoreDots button[aria-selected=true]:before{background:var(--text);opacity:1}.tfMoreDots.tfMorePageIcons{gap:3px;align-self:center;margin-top:0;padding:3px;border-radius:19px;background:var(--tile)}.tfMoreDots.tfMorePageIcons button{width:48px;height:32px;border-radius:16px;color:var(--muted);transition:background .15s ease,color .15s ease}.tfMoreDots.tfMorePageIcons button:before{display:none}.tfMoreDots.tfMorePageIcons button svg{width:20px;height:20px;fill:currentColor}.tfMoreDots.tfMorePageIcons button[aria-selected=true]{background:var(--text);color:var(--card)}.tfMoreDots.tfMorePageIcons button:not([aria-selected=true]):hover{color:var(--text)}#homeView .grid>.tfDashTiles>.tfAction.tfHeadOnly,#homeView .grid .tfAction.tfHeadOnly{align-self:start}.tfMoreLink{margin-top:auto}.tfMoreLink svg{transform:none!important}.tfMorePage .tfMoreRows{flex:none}#app.showDensity #homeView :is(.card,.tfAction){position:relative;outline:1px dashed color-mix(in srgb,var(--primary) 70%,transparent);outline-offset:-1px}#app.showDensity #homeView :is(.card,.tfAction):after{content:attr(data-h);position:absolute;top:6px;right:12px;z-index:5;padding:2px 8px;border-radius:99px;background:var(--primary);color:#fff;font:600 11px/16px var(--font);pointer-events:none}.densityBadge{position:fixed;left:50%;bottom:calc(16px + env(safe-area-inset-bottom,0px));z-index:80;transform:translate(-50%);display:flex;align-items:center;gap:10px;padding:8px 16px;border-radius:99px;background:var(--bright);color:var(--on-bright);font:600 13px/18px var(--font);box-shadow:0 6px 20px #00000040;pointer-events:none;white-space:nowrap}.densityBadge[hidden]{display:none}.densityBadge b{font-variant-numeric:tabular-nums}.densityBadge small{font-weight:400;opacity:.75}#homeView .card.tfCard{container-type:inline-size}#homeView .card.tfCard .activityRows{grid-template-columns:repeat(2,minmax(0,1fr));gap:0}@container (max-width:279px){#homeView .card .activityRows{grid-template-columns:1fr}}.tfMorePair{position:relative;display:flex;align-items:stretch;max-width:100%;max-height:calc(100vh - 32px);max-height:calc(100dvh - 32px)}#app[data-more=sheet] .tfMoreBackdrop{place-items:end center;padding:0}#app[data-more=sheet] .tfMorePair{max-height:85vh;animation:tfSheetIn .28s cubic-bezier(.2,.7,.3,1)}#app[data-more=sheet] .tfMorePair.still{animation:none}#app[data-more=sheet] .tfMore{width:min(640px,100vw)}#app[data-more=sheet] :is(.tfMore,.tfMoreSideInner){border-radius:var(--r-card) var(--r-card) 0 0}@keyframes tfSheetIn{0%{transform:translateY(100%)}}.tfDetailsBtn{display:flex;flex:none;align-items:center;justify-content:space-between;gap:12px;width:100%;height:46px;min-height:0;padding:0 12px 0 16px;border:0;border-radius:16px;background:var(--tile);color:var(--text);font:600 14px/20px var(--font-tile);cursor:pointer}.tfDetailsBtn svg{width:20px;height:20px;transition:transform .2s ease}.tfDetailsBtn[aria-expanded=true] svg{transform:rotate(180deg)}.tfMoreSide{position:absolute;top:0;bottom:0;left:100%;width:0;overflow:hidden;visibility:hidden;transition:width .28s cubic-bezier(.2,.7,.3,1),visibility 0s linear .28s}.tfMorePair.details .tfMoreSide{width:312px;visibility:visible;transition:width .28s cubic-bezier(.2,.7,.3,1)}.tfMoreSideInner{box-sizing:border-box;display:flex;flex-direction:column;gap:14px;width:300px;height:100%;margin-left:12px;padding:20px;overflow:auto;border-radius:var(--r-card);background:var(--card);box-shadow:var(--hc-hair-all)}.tfMoreSideInner .tfMoreHead{justify-content:flex-start}.tfMorePair.over .tfMoreSide{position:absolute;top:0;right:0;bottom:0;left:0;z-index:1;width:auto;transform:translate(24px);opacity:0;transition:transform .25s cubic-bezier(.2,.7,.3,1),opacity .2s ease,visibility 0s linear .25s}.tfMorePair.over.details .tfMoreSide{width:auto;transform:none;opacity:1;transition:transform .25s cubic-bezier(.2,.7,.3,1),opacity .2s ease}.tfMorePair.over .tfMoreSideInner{width:100%;margin:0}@media (max-width:620px){.tfMoreSideInner{border-radius:var(--r-card) var(--r-card) 0 0}}@media (prefers-reduced-motion:reduce){.tfMorePair,.tfMoreSide{animation:none!important;transition:none!important}}.tfAreaPanel .icon{width:22px;height:22px}#app .hcAreaPanel.tfAreaPanel{padding:0}#app .hcAreaPanel.tfAreaPanel.active{border-radius:28px}.tfAreaPanel .panelExpanded>.tfRoomTile{height:100%;box-sizing:border-box;background:none;box-shadow:none}#app.tfBoard .tfAreaPanel .tfRoomTile[data-rows="1"]{padding:10px}#app.tfBoard .tfAreas[data-rows="1"] .hcAreaPanel.tfAreaPanel.active{border-radius:24px}.tfAreaIcon{flex:none;border:0;padding:0;background:var(--hc-icon);color:var(--hc-icon-ink);--mdc-icon-size:22px}button.tfAreaIcon{cursor:pointer}.tfAreaGlyph{display:grid;place-items:center}.tfAreaHead{grid-column:1/-1;margin-bottom:0}#app.tfAreaOpen:not(.tfWeatherOpen) #homeView .grid>.tfBento{display:none}#app.tfWeatherOpen #homeView .grid>.tfBento .wbBento{margin:0;padding:0;justify-content:flex-start}#app.tfWeatherOpen .tfBento.tfPegs .wbBento{display:grid;grid-template-columns:repeat(var(--peg-n),var(--peg-w));grid-auto-rows:60px;grid-auto-flow:row dense;align-items:stretch;gap:16px;max-width:none}#app.tfWeatherOpen .tfBento.tfPegs .wbItem{width:auto;min-height:0;align-self:stretch;display:flex;flex-direction:column}#app.tfWeatherOpen .tfBento.tfPegs .wbItem>*{flex:1;min-height:0}#app.tfWeatherOpen .tfBento.tfPegs .wbItem[data-size=wide]{grid-column:span 2;grid-row:span 5}#app.tfWeatherOpen .tfBento.tfPegs .wbItem[data-size=double]{grid-column:span 2;grid-row:span 4}#app.tfWeatherOpen .tfBento.tfPegs .wbItem[data-size=tile]{grid-column:span 1;grid-row:span 4}#app.tfWeatherOpen .tfBento.tfPegs .wbCard.wbSquare{aspect-ratio:auto}#app.tfWeatherOpen .tfBento.tfPegs .wbWeather .wbNow{margin-bottom:auto}#app.tfWeatherOpen .tfBento.tfPegs :is(.wbStripScroll,.wbBars .wbDayBars,.wbBars.wbTabbed .wbDayBars){min-height:0}#app.tfBoard .tfAreas[data-rows="5"] .tfACMain{position:absolute;left:10px;right:10px;bottom:170.3px;max-width:none;text-align:center}#app.tfBoard .tfAreas[data-rows="4"] .tfACMain{position:absolute;left:10px;right:10px;bottom:164.1px;max-width:none;text-align:center}.tfACollapsed{flex-direction:column;justify-content:space-between;padding:18px 0 10px;container-type:inline-size}.tfACTop{display:flex;flex-direction:column;align-items:center;gap:6px;max-width:calc(100% - 20px)}.tfACMain{max-width:calc(100% - 20px);font:200 32px/1.2 var(--font-tile);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tfACName{max-width:100%;font:600 16px/17.5px var(--font);letter-spacing:-.1px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tfACTiles{display:grid;grid-template-columns:repeat(2,60px);min-height:60px}.tfACTiles:has(>:nth-child(3)){margin-top:-60px}.tfACTile{display:grid;place-items:center;width:60px;height:60px}.tfACTile .tfIcon{background:var(--hc-icon);color:var(--hc-icon-ink)}.tfACTile .tfIcon[data-light]{background:var(--light-soft);color:var(--light-ink)}.tfACTile .tfIcon.alert{background:#e53935;color:#fff}@container (max-width:119px){.tfACTiles{grid-template-columns:60px}.tfACTile:nth-child(n+3){display:none}.tfACTiles:has(>:nth-child(2)){margin-top:-60px}}.tfMore.wide{width:min(1040px,100vw - 32px);padding:40px;gap:28px;background:var(--bg)}#app[data-more=sheet] .tfMore.wide{width:min(1040px,100vw)}.tfMorePair.over .tfMore.wide+.tfMoreSide .tfMoreSideInner{gap:28px;padding:40px;background:var(--bg)}#app :is(.tfMore.wide>.tfMoreHead,.tfMorePair.over .tfMore.wide+.tfMoreSide .tfMoreHead){margin:-20px -20px 0 0}#app :is(.tfMore.wide>.tfMoreHead,.tfMorePair.over .tfMore.wide+.tfMoreSide .tfMoreHead) .activityTitle{font-size:24px}@media (max-width:620px){#app :is(.tfMore.wide>.tfMoreHead,.tfMorePair.over .tfMore.wide+.tfMoreSide .tfMoreHead){margin:0}}@media (min-width:621px){#app:not([data-more=sheet]) .tfMoreBackdrop.wide{place-items:start center}}.tfMoreNowRow{display:flex;align-items:center;justify-content:space-between;gap:16px}.tfMore.wide .tfMoreGroup{display:flex;flex-direction:column;gap:14px}.tfMore.wide .tfMoreGroupName{margin:0;color:var(--text);font:400 18px/1.2 var(--font);letter-spacing:-.01em}.tfMoreActions{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(260px,100%),1fr));gap:20px}.tfMoreActions .tfAction{grid-column:auto}.tfMoreBackdrop{grid-template-columns:minmax(0,1fr)}.tfMoreActions .tfAction{min-width:0}.tfMoreActions>.activityRow{align-self:start;display:grid;grid-auto-flow:column;grid-template-columns:auto minmax(0,1fr);align-items:center;align-content:start;gap:12px;min-width:0;padding:18px;border-radius:28px;background:var(--card);box-shadow:var(--hc-hair)}.tfMoreActions>.activityRow .tfIcon{background:var(--hc-icon);color:var(--hc-icon-ink)}.tfMoreActions>.tfPlug .tfIcon{border:0;padding:0;cursor:pointer}.tfMoreActions>.activityRow :is(.activityRowName,.activityRowMeta){display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tfMoreActions>.activityRow.alert .activityRowMeta{color:var(--danger)}@media (max-width:620px){.tfMore.wide,.tfMorePair.over .tfMore.wide+.tfMoreSide .tfMoreSideInner{width:100%;padding:20px 16px;gap:20px}}#app.tfDash #homeView{max-width:none;container:tfdash/inline-size}#app.tfDash #homeView .grid{display:flex;flex-wrap:wrap;align-items:flex-start;align-content:flex-start}#app.tfDash .tfDashTitle{order:1!important;flex:0 0 100%;margin:0}#app.tfDash .tfDashBarRow{order:2!important;flex:0 0 100%;display:flex;min-width:0}#app.tfDash .tfDash-wx{order:var(--o,3)!important}#app.tfDash .tfAreas{order:var(--o,4)!important}#app.tfDash .tfDash-favs{order:var(--o,5)!important}#app.tfDash .tfDash-act{order:var(--o,6)!important}#app.tfDash .tfDash-energy{order:var(--o,7)!important}#app.tfDash .tfDash-avg{order:var(--o,8)!important}#app.tfDash :is(.tfDash-aq,.tfDash-pollen,.tfDash-radar,.tfDash-hourly,.tfDash-sun,.tfDash-moon,.tfDash-uv,.tfDash-humidity,.tfDash-pressure,.tfDash-wind,.tfDash-visibility){order:var(--o,8)!important}#app.tfDash .tfDashTiles>*{order:var(--o,9)}#app.tfDash :is(.tfDash-wx,.tfDash-favs,.tfDash-act,.tfDash-energy,.tfDash-avg){flex:1 1 460px;max-width:520px;min-width:0}@container tfdash (width < 640px){#app.tfDash :is(.tfDash-wx,.tfDash-favs,.tfDash-act,.tfDash-energy,.tfDash-avg){flex-basis:100%;max-width:none}}#app .tfNotAdded{display:none!important}#app.tfDash .tfAreas{flex:none;width:min(var(--areas-w,1131px),100%)}@media (min-width:901px){#app.tfDash .tfAreaGallery{overflow-x:auto;scrollbar-width:none}#app.tfDash .tfAreaGallery::-webkit-scrollbar{display:none}#app.tfDash .tfAreaPanel.active{flex:0 0 var(--area-open,409px)}#app.tfDash .tfAreaPanel:not(.active){flex:1 0 128px}}.tfAreaPhone{display:none}@media (max-width:620px){#app .tfAreas .tfAreaGallery{display:none}#app .tfAreas .tfAreaPhone{display:flex;flex-direction:column;gap:14px}.tfAreaStage{position:relative;flex:none;aspect-ratio:1325/982;min-height:0;overflow:clip;touch-action:pan-y}.tfAreaStage>.tfRoomTile{height:100%;box-sizing:border-box;overflow:hidden}.tfAreaPicks{display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:8px;padding:0 16px}#app .tfAreaPick{width:100%;height:auto;aspect-ratio:1;border:0;padding:0;border-radius:40%;background:var(--hc-icon);color:var(--hc-icon-ink);cursor:pointer}#app .tfAreaPick.on[data-light]{background:var(--light-soft);color:var(--light-ink)}.tfAreaStage>.tfAreaGoing{position:absolute;top:0;right:0;bottom:0;left:0;pointer-events:none;animation:tfAreaOut .32s cubic-bezier(.2,.7,.3,1) forwards}.tfAreaStage>.tfAreaLand{animation:tfAreaIn .32s cubic-bezier(.2,.7,.3,1) backwards}}@keyframes tfAreaOut{to{translate:calc(var(--dir,1) * (-100% - 16px)) 0}}@keyframes tfAreaIn{0%{translate:calc(var(--dir,1) * (100% + 16px)) 0}}@media (prefers-reduced-motion:reduce){.tfAreaStage>*{animation:none!important}}#app.tfDash .tfDash-bar{flex:none;max-width:100%}#app.tfDash #homeView .card.tfDash-bar{container-type:normal}#homeView .card.tfDash-bar .activityRows{display:grid;grid-template-columns:repeat(var(--bar-cols,6),auto)}#homeView .card.tfDash-bar .activityRow{min-width:200px}#app.tfDash .tfDash-bar :is(.activityRowName,.activityRowMeta){overflow:visible;text-overflow:clip}@container tfdash (width < 640px){#app.tfDash .tfDash-bar{width:100%}#homeView .card.tfDash-bar .activityRows{display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}#homeView .card.tfDash-bar .activityRow{min-width:0}#app.tfDash .tfDash-bar :is(.activityRowName,.activityRowMeta){overflow:hidden;text-overflow:ellipsis}#app.tfDash .tfDashTitle{padding:0 16px;box-sizing:border-box}}#app.tfDash .tfDashCard:not(.tfDash-bar){container-type:inline-size}#homeView .card.tfDash-act .activityRows{grid-template-columns:minmax(0,1fr)}#homeView .card.tfDash-act>.activityRows{flex:none;margin-top:auto;max-height:300px;overflow-y:auto;overscroll-behavior:contain;scroll-snap-type:y mandatory;scroll-behavior:smooth;scrollbar-width:thin;scrollbar-color:color-mix(in srgb,var(--text) 25%,transparent) transparent}#homeView .card.tfDash-act>.activityRows>.activityRow{scroll-snap-align:start}#homeView .card.tfDash-energy .activityRows{grid-template-columns:repeat(2,minmax(0,1fr))}.tfDashCard :is(.activityRowName,.activityRowMeta){white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tfDashCard .activityRow>*{min-width:0}.tfDashNone{margin:0;padding:var(--inset) 18px;color:var(--muted)}.tfDashBento{display:flex;flex-direction:column;min-width:0}#app:not(.tfDash) .tfDashBento{display:none}.tfDashBento:not(:has(.wbItem:not([hidden]))){display:none}.tfDashBento .wb{flex:1;display:flex;flex-direction:column;min-width:0}.tfDashBento .wbBento{flex:1;max-width:none;margin:0;padding:0;display:flex;align-items:stretch}#app .tfDashBento .wbItem{width:100%;align-self:stretch;display:flex;flex-direction:column}#app.house .tfDashBento .wbItem[data-size]{width:100%}#app .tfDashBento .wbItem>.wbCard{flex:1;min-height:0}.tfDash-wx .wbCondition{display:none}#app.tfDash .tfDashTiles{display:contents}.tfDashTiles>:is(.tfAction,.tfDac){flex:none;align-self:stretch;width:calc((100% - var(--grid-gap,8px)) / 2);min-width:0;grid-column:auto}#app.tfBoard #homeView .grid{display:block;position:relative}#app.tfBoard .tfBoardItem{position:absolute;z-index:1;margin:0;max-width:none;min-height:0;box-sizing:border-box}#app.tfEditing.tfBoardReady .tfBoardItem{transition:left .25s cubic-bezier(.2,.7,.3,1),top .25s cubic-bezier(.2,.7,.3,1),height .25s cubic-bezier(.2,.7,.3,1)}#app.tfBoard .tfBoardHidden{display:none!important}#app.tfBoard .tfDashBento .wbWeather .wbNow{margin-bottom:auto}#app.tfBoard .tfDashBento .wbCard.wbSquare{aspect-ratio:auto}#app.tfBoard .tfAreas .hcAreaGallery,#app.tfBoard .tfAreas .hcAreaPanel{height:100%;min-height:0}.tfBoardCells{position:absolute;top:0;left:0;z-index:0;pointer-events:none;color:var(--text)}.tfBoardCells svg{display:block;overflow:visible}.tfBoardCells pattern circle{fill:currentColor;fill-opacity:.16}.tfBoardCells .tfGridCross{fill:none;stroke:currentColor;stroke-opacity:.45;stroke-width:1.5;stroke-linecap:round}#app.tfEditing .tfBoardItem:not(.tfDashTitle,.tfDashBarRow,.tfDashBento){outline:1.5px solid var(--primary);outline-offset:-1.5px;border-radius:var(--r-card)}#app.tfEditing .tfBoardItem:is(.tfAction,.tfDac){border-radius:28px}#app.tfEditing .tfAreas{border-radius:24px}#app.tfEditing .tfDashBento .wbCard{outline:1.5px solid var(--primary);outline-offset:-1.5px}#app.tfEditing .tfBoardItem:not(.tfDashTitle,.tfDashBarRow){cursor:grab;overflow:visible;-webkit-user-select:none;user-select:none;touch-action:none}.tfEditChips{position:absolute;inset:-8px -8px auto -8px;z-index:5;height:40px;display:flex;justify-content:flex-end;pointer-events:none}.tfEditGrip{position:absolute;top:-10px;left:50%;display:grid;place-items:center;width:80px;height:40px;border-radius:var(--r-inner);background:var(--text);color:var(--card);transform:translate(-50%);pointer-events:auto;cursor:grab}.tfEditGrip svg{width:24px;height:24px;fill:currentColor}.tfEditChip{display:grid;place-items:center;width:28px;height:28px;min-height:0;padding:0;border:0;border-radius:50%;background:var(--text);color:var(--card);pointer-events:auto;cursor:pointer}.tfEditChip svg{width:18px;height:18px;fill:currentColor}.tfEditChip:focus-visible{outline:2px solid var(--primary);outline-offset:2px}#app.tfEditing .tfBoardItem.tfDragging{z-index:20;transition:none!important;scale:1.02;cursor:grabbing;filter:drop-shadow(0 10px 30px rgba(0,0,0,.35))}.tfBoardLand{position:absolute;z-index:1;box-sizing:border-box;border:1.5px dashed var(--primary);border-radius:28px;background:color-mix(in srgb,var(--primary) 8%,transparent);pointer-events:none;transition:left .2s,top .2s,width .2s,height .2s}.tfBoardMenu{position:absolute;z-index:30;display:grid;gap:2px;min-width:200px;padding:6px;border-radius:var(--r-tile);background:var(--card);box-shadow:var(--hc-hair-all),0 10px 30px #00000059}.tfBoardMenu button{display:flex;align-items:center;min-height:40px;padding:0 12px;border:0;border-radius:var(--r-inner);background:transparent;color:var(--text);font:500 14px/20px var(--font);text-align:start;cursor:pointer}.tfBoardMenu button:hover:not(:disabled),.tfBoardMenu button:focus-visible{background:var(--tile);outline:none}.tfBoardMenu button:disabled{opacity:.4;cursor:default}.tfHeight{display:grid;gap:6px;padding:6px 6px 8px}.tfHeightLabel{padding:0 6px;color:var(--muted);font:500 12px/16px var(--font)}.tfHeightTabs{display:grid;grid-template-columns:repeat(5,1fr)}.tfBoardMenu .tfHeightTabs button{justify-content:center}.tfBoardMenu .tfHeightTabs button:disabled{opacity:.35}.tfWidth{padding-top:0}.tfWidth .tfHeightTabs{grid-template-columns:repeat(3,auto)}.tfSourceList{display:grid;gap:2px}.tfBoardMenu .tfSourceList button[aria-checked=true]{background:var(--bright);color:var(--on-bright)}.tfBoardMenu .tfSourceList button[aria-checked=true]:hover{background:var(--bright)}.tfBoardMenu .tfWidth .tfHeightTabs button{white-space:nowrap}#app.tfBoard .tfBoardItem:is(.tfDash-favs,.tfDash-act)>.activityRows{grid-auto-rows:60px;row-gap:var(--fill-gap,0px);margin-top:0}#app.tfBoard .tfBoardItem:is(.tfDash-favs,.tfDash-act)>.activityRows>.activityRow{min-height:0;height:60px;box-sizing:border-box}#app.tfBoard .tfBoardItem.tfDashCard[data-rows="1"]{padding:0;gap:0}#app.tfBoard .tfBoardItem.tfDashCard[data-rows="1"]>.activityHeader,#app.tfBoard .tfBoardItem.tfDashCard[data-rows="1"]>.tfDashGraph{display:none}#app.tfBoard .tfBoardItem.tfDashCard[data-rows="1"]>.activityRows{margin:0;flex:1}#app.tfBoard .tfBoardItem.tfAction[data-rows="1"]{padding:10px;border-radius:24px}.tfRoomTile{cursor:pointer}.tfRoomTile .tfRoomIcon{border:0;padding:0;background:var(--hc-icon);color:var(--hc-icon-ink)}.tfRoomTile button.tfRoomIcon{cursor:pointer}#app .tfRoomTile .tfIcon.tfIconOpen{border:0;padding:0;background-color:transparent!important;color:var(--hc-icon-ink);cursor:pointer}.tfRoomInline,.tfRoomSub{display:none}.tfRoomReading{display:flex;flex-direction:column;align-items:flex-start;align-self:flex-start;gap:4px;min-width:0;max-width:100%;padding:0;border:0;border-radius:8px;background:none;color:inherit;font:inherit;text-align:start;cursor:pointer}.tfRoomBig{overflow:hidden;color:var(--text);font:500 36.8px/36.8px var(--font-tile);letter-spacing:-.74px;white-space:nowrap;text-overflow:ellipsis}#app.tfBoard .tfRoomTile[data-rows="4"] .tfRoomBig{font-size:41.6px;line-height:41.6px;letter-spacing:-1.54px}#app.tfBoard .tfRoomTile[data-rows="5"] .tfRoomBig{font-size:51.2px;line-height:51.2px;letter-spacing:-1.54px}.tfRoomTile:not([data-rows="1"]) :is(.tfRoomDevices,.tfRoomHeads){margin-top:auto}.tfRoomTile>.tfActionHead{margin-bottom:0}.tfRoomSub{overflow:hidden;color:var(--muted);font:400 16px/19px var(--font);white-space:nowrap;text-overflow:ellipsis}.tfRoomDevices{display:flex;gap:12px}.tfRoomDevices .tfIcon{border:0;padding:0;background:var(--hc-icon);color:var(--hc-icon-ink);cursor:pointer}.tfRoomDevices .tfIcon.on[data-light]{background:var(--light-soft);color:var(--light-ink)}#app.tfBoard .tfRoomTile[data-rows="1"] .tfRoomInline{display:inline}#app.tfBoard .tfRoomTile[data-rows="1"] :is(.tfRoomReading,.tfRoomDevices),#app.tfBoard .tfRoomTile[data-rows="2"] .tfRoomDevices{display:none}#app.tfBoard .tfRoomTile:is([data-rows="4"],[data-rows="5"]) .tfActionHead .activityRowMeta{display:none}#app.tfBoard .tfRoomTile:is([data-rows="4"],[data-rows="5"]) .tfRoomSub{display:block}#app.tfBoard .tfRoomTile[data-cols="1"]:is([data-rows="3"],[data-rows="4"],[data-rows="5"]) .tfRoomDevices{display:flex;flex-wrap:wrap}.tfRoomHeads{display:none;gap:0;margin:auto -10px -10px}.tfRoomDev{position:relative;isolation:isolate;display:flex;align-items:center;gap:12px;min-width:0;height:60px;padding:10px;box-sizing:border-box;border-radius:20px;cursor:pointer}.tfRoomDev:before{content:"";position:absolute;z-index:-1;top:0;right:0;bottom:0;left:0;border-radius:inherit;pointer-events:none;transition:background .15s ease,box-shadow .15s ease}#app.tfBoard .tfRoomTile:not([data-cols="1"])[data-rows="2"]{gap:10px}@media (hover:hover){.tfRoomDev:hover:before{background:var(--tile);box-shadow:inset 0 0 0 .2px var(--line),inset 0 -.4px 0 var(--line)}}.tfRoomDevName{padding:0;border:0;background:none;color:inherit;font:inherit;text-align:start;cursor:pointer}.tfRoomDev .tfIcon{border:0;padding:0;background:var(--hc-icon);color:var(--hc-icon-ink);cursor:pointer}.tfRoomDev .tfIcon.on[data-light]{background:var(--light-soft);color:var(--light-ink)}.tfRoomDevName{display:flex;flex-direction:column;min-width:0}.tfRoomDevName>span{overflow:hidden;white-space:nowrap;text-overflow:ellipsis}#app.tfBoard .tfRoomTile[data-rows="1"]:not([data-cols="1"]){flex-direction:row;align-items:center;gap:12px}#app.tfBoard .tfRoomTile[data-rows="1"]:not([data-cols="1"])>.tfActionHead{flex:1;margin-bottom:0}#app.tfBoard .tfRoomTile[data-rows="1"]:not([data-cols="1"]) .tfRoomDevices{display:flex}#app.tfBoard .tfRoomTile:not([data-cols="1"]):not([data-rows="1"]) .tfRoomDevices{display:none}#app.tfBoard .tfRoomTile:not([data-cols="1"]):not([data-rows="1"]) .tfRoomHeads{display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}#app.tfBoard .tfRoomTile:not([data-cols="1"]):not([data-cols="2"]):not([data-rows="1"]) .tfRoomHeads{grid-template-columns:repeat(4,minmax(0,1fr))}#app.tfBoard .tfRoomTile[data-cols="2"][data-rows="2"] .tfRoomDev:nth-child(n+3){display:none}#app.tfBoard .tfRoomTile:not([data-cols="1"]):is([data-rows="2"],[data-cols="2"][data-rows="3"]):has(.tfRoomDevices) .tfRoomInline{display:inline}#app.tfBoard .tfRoomTile:not([data-cols="1"]):is([data-rows="2"],[data-cols="2"][data-rows="3"]):has(.tfRoomDevices) .tfRoomReading{display:none}#app.tfBoard .tfDashBento[data-rows="1"] .wbCard{padding:10px;border-radius:24px}#app.tfBoard .tfDashBento[data-rows="1"] .wbVisual{display:none}#app.tfBoard .tfDash-wx[data-rows="1"] .wbNow{margin:0}#app.tfBoard .tfDash-wx[data-rows="1"] .wbWx.wbS90{width:40px;height:40px;border-radius:12px}#app.tfBoard .tfDashBento[data-rows] :is(.wb,.wbBento,.wbItem){height:100%;min-height:0}#app.tfBoard .tfDashBento[data-rows] .wbCard{height:100%;min-height:0;box-sizing:border-box;aspect-ratio:auto}#app.tfBoard .tfDash-wx[data-rows="1"] .wbDeg{font-size:20px;letter-spacing:0;line-height:22px}#app.tfBoard .tfDash-wx[data-rows="1"] .wbPlace{font-size:13px;line-height:18px}#app.tfBoard .tfDash-wx[data-rows="1"] .wbTempBlock{gap:0}#app.tfBoard .tfDash-wx[data-rows="1"] .wbUnit{font-size:14px;line-height:22px}#app.tfBoard .tfDash-wx[data-rows="2"] .wbWx.wbS90{width:100px;height:100px;border-radius:31px}#app.tfBoard .tfDash-wx[data-rows="2"] .wbDeg{font-size:80px;line-height:80px}#app.tfBoard .tfDash-wx[data-rows="2"] .wbUnit{font-size:30px;line-height:38px}#app.tfBoard .tfDash-wx[data-rows="2"] .wbTempBlock{gap:0}#app.tfBoard .tfDash-wx[data-rows="2"]:not([data-narrow]) .wbWeather{flex-direction:row;align-items:center;gap:16px}#app.tfBoard .tfDash-wx[data-rows="2"]:not([data-narrow]) .wbNow{flex:none}#app.tfBoard .tfDash-wx[data-rows="2"]:not([data-narrow]) .wbNextHours{display:flex;flex:1 1 0}#app.tfBoard .tfDash-wx[data-rows="3"]:not([data-narrow]) .wbWeather{justify-content:center;padding-top:0;padding-bottom:0}#app.tfBoard .tfDash-wx[data-rows="3"]:not([data-narrow]) :is(.wbNow,.wbSummary){display:none}#app.tfBoard .tfDash-wx[data-rows="3"]:not([data-narrow]) .wbColumns{display:flex;flex:none;height:185px}#app.tfBoard .tfDash-wx[data-rows="3"]:not([data-narrow]) .wbAsDay{display:none}#app.tfBoard .tfDash-wx[data-rows="3"]:not([data-narrow]) .wbAsNow{display:inline}#app.tfBoard .tfDash-wx[data-narrow] .wbCard.wbWeather{gap:12px;padding:18px}#app.tfBoard .tfDash-wx[data-narrow]:not([data-rows="1"]) .wbWx.wbS90{width:64px;height:64px;border-radius:20px}#app.tfBoard .tfDash-wx[data-narrow]:not([data-rows="1"]) .wbDeg{font-size:46px;line-height:46px;letter-spacing:-.92px}#app.tfBoard .tfDash-wx[data-narrow]:not([data-rows="1"]) .wbUnit{font-size:20px;line-height:26px}#app.tfBoard .tfDash-wx[data-narrow]:not([data-rows="1"]) .wbTempBlock{gap:0}#app.tfBoard .tfDash-wx[data-narrow] .wbHalves{display:none}#app.tfBoard .tfDash-wx[data-narrow][data-rows="3"] .wbNextHours{display:flex;margin-top:auto}#app.tfBoard .tfDash-wx[data-narrow] .wbHour:nth-child(n+4){display:none}#app.tfBoard .tfDash-wx[data-narrow]:is([data-rows="4"],[data-rows="5"]) .wbColumns{display:flex;flex:none;height:auto;margin-top:auto}#app.tfBoard .tfDash-wx[data-narrow]:is([data-rows="4"],[data-rows="5"]) .wbColumn:nth-child(n+4){display:none}#app.tfBoard .tfDash-wx[data-narrow][data-rows="5"] .wbSummary{display:block}#app.tfBoard .tfDash-wx:not([data-narrow]):is([data-rows="4"],[data-rows="5"]) .wbHalves{display:none}#app.tfBoard .tfDash-wx:not([data-narrow]):is([data-rows="4"],[data-rows="5"]) .wbColumns{display:flex;margin-top:auto}#app.tfBoard .tfDash-wx:not([data-narrow])[data-rows="5"] .wbSummary{display:block}#app.tfBoard .tfDash-wx:is([data-rows="1"],[data-rows="2"],[data-rows="4"]) .wbSummary{display:none}#app.tfBoard .tfDash-wx:is([data-rows="1"],[data-rows="2"],[data-rows="3"]) :is(.wbColumns,.wbHalves){display:none}#app.tfBoard .tfDash-wx[data-rows="4"] .wbColumns{flex:1 1 0;height:auto;min-height:0;margin-top:0}#app.tfBoard .tfDash-wx:is([data-rows="4"],[data-narrow][data-rows="5"]) .wbColumn{justify-content:flex-start;gap:8px;padding:12px 0 16px}#app.tfBoard .tfDash-wx:is([data-rows="4"],[data-narrow][data-rows="5"]) .wbColumn .wbWx{width:40px;height:40px;border-radius:16px}#app.tfBoard .tfDash-wx:is([data-rows="4"],[data-narrow][data-rows="5"]) .wbTemps{gap:4px}#app.tfBoard .tfDash-wx[data-rows="4"] .wbHalves>:nth-child(n+5){display:none}#app.tfBoard .tfDash-energy[data-rows="2"] .tfDashGraph{display:none}#app.tfBoard .tfDash-energy:is([data-rows="1"],[data-rows="2"],[data-rows="3"]) .activityRows{grid-template-columns:none;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr)}#app.tfBoard .tfDash-energy[data-rows="3"] .tfDashGraph{min-height:0}#app.tfBoard .tfDashBento[data-rows="2"] .wbBaseRows{display:none}#app.tfBoard .tfDashBento[data-rows="2"] :is(.wbRadar,.wbCompareBars,.wbCompareWords,.wbCompareTemps){display:none}#app.tfBoard .tfDashBento[data-rows="3"] :is(.wbCompareWords,.wbCompareTemps){display:none}#app.tfBoard .tfAreas[data-rows="1"] .tfACTop{display:contents}#app.tfBoard .tfAreas[data-rows="1"] .tfACTiles{display:none}#app.tfBoard .tfAreas[data-rows="1"] .tfACollapsed{display:grid;grid-template-columns:40px minmax(0,1fr);column-gap:12px;align-content:center;padding:0}#app.tfBoard .tfAreas[data-rows="1"] .tfACollapsed .tfAreaIcon{grid-row:span 2}#app.tfBoard .tfAreas[data-rows="1"] :is(.tfACName,.tfACMain){margin:0;font-size:14px;line-height:18px;text-align:start;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#app.tfBoard .tfAreas[data-rows="2"] .tfACTiles{display:none}#app.tfBoard .tfAreas:is([data-rows="3"],[data-rows="4"]) .tfACTile:nth-child(n+3){display:none}#app.tfBoard .tfAreas:is([data-rows="3"],[data-rows="4"]) .tfACollapsed{justify-content:flex-start;gap:10px}#app.tfBoard .tfAreas:is([data-rows="3"],[data-rows="4"]) .tfACTiles{margin-top:auto}.tfEditTray{position:fixed;top:calc(var(--header-height,0px) + env(safe-area-inset-top,0px));right:0;bottom:0;z-index:160;display:flex;width:608px;max-width:calc(100vw - 56px);transform:translate(100%);transition:transform .25s cubic-bezier(.2,.7,.3,1);pointer-events:none}.tfEditTray.open{transform:none}.tfEditTray.open.tucked{transform:translate(100%)}.tfEditTray.open :is(.tfTrayInner,.tfTrayTuck){pointer-events:auto}.tfTrayTuck{position:absolute;top:20px;left:-52px;display:grid;place-items:center;width:var(--chip-size);height:var(--chip-size);min-height:0;padding:0;border:0;border-radius:var(--r-inner);background:var(--card);color:var(--text);box-shadow:var(--hc-hair-all);cursor:pointer;--mdc-icon-size:22px}.tfTrayTuck svg{width:22px;height:22px}.tfEditTray:not(.open) .tfTrayTuck{visibility:hidden}.tfTrayInner{flex:1;min-width:0;display:flex;flex-direction:column;gap:20px;overflow:auto;overscroll-behavior:contain;padding:20px;border-radius:var(--r-card) 0 0 var(--r-card);background:var(--card);box-shadow:var(--hc-hair-all),0 0 40px #0000004d}.tfTrayHead{display:flex;align-items:center;justify-content:space-between;gap:12px}.tfTraySection{display:flex;flex-direction:column;gap:8px}.tfTraySection .sectionLabel{margin:0}.tfTrayNote{margin:0;color:var(--muted);font:400 14px/1.3 var(--font)}.tfTrayCards{display:flex;flex-direction:column;gap:6px}.tfTrayCard{display:flex;align-items:center;gap:10px;min-height:var(--tile-min);padding:0 14px 0 10px;border:0;border-radius:var(--r-tile);background:var(--tile);color:var(--text);font:600 14px/20px var(--font-tile);text-align:start;cursor:grab;touch-action:none}.tfTrayList{display:flex;flex-direction:column;margin:0;padding:0;list-style:none}.tfTrayFav{display:grid;grid-template-columns:22px var(--chip-size) minmax(0,1fr) 36px 36px;align-items:center;gap:8px;min-height:var(--tile-min);padding:0 4px 0 6px;border-radius:var(--r-tile)}.tfTrayFav.off{cursor:grab;touch-action:none}.tfTrayFav.off :is(.tfIcon,.tfTrayName){opacity:.5}.tfTrayFav.moving{background:var(--tile)}.tfTrayGrip{display:grid;place-items:center;color:var(--muted);cursor:grab;touch-action:none}.tfTrayGrip svg{width:20px;height:20px;fill:currentColor}:is(.tfTrayFav,.tfTrayPickItem) .tfIcon{background:var(--hc-icon);color:var(--hc-icon-ink)}.tfTrayName{display:flex;flex-direction:column;min-width:0}.tfTrayName>*{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tfTrayBtn{display:grid;place-items:center;width:36px;height:36px;min-height:0;padding:0;border:0;border-radius:12px;background:none;color:var(--text);cursor:pointer}.tfTrayBtn svg{width:20px;height:20px;fill:currentColor}.tfTrayBtn:hover{background:var(--tile)}.tfTrayAdd{align-self:flex-start}.tfTrayPick{display:flex;flex-direction:column;gap:6px}.tfTrayPick[hidden]{display:none}.tfTrayPickItem{display:grid;grid-template-columns:var(--chip-size) minmax(0,1fr);align-items:center;gap:12px;width:100%;min-height:var(--tile-min);padding:0 10px;border:0;border-radius:var(--r-tile);background:none;color:var(--text);text-align:start;cursor:pointer}.tfTrayPickItem:hover{background:var(--tile)}.tfTraySuggest{margin-top:8px}.tfMiniPhone{position:fixed;top:calc(var(--header-height,0px) + env(safe-area-inset-top,0px) + 20px);bottom:20px;left:max(16px,calc(100vw - min(608px,100vw - 56px) - 380px));z-index:160;display:flex;flex-direction:column;gap:8px;width:324px;padding:12px;border-radius:44px;background:var(--card);box-shadow:var(--hc-hair-all),0 0 40px #0000004d;opacity:0;transform:translate(16px);transition:opacity .2s ease,transform .25s cubic-bezier(.2,.7,.3,1);pointer-events:none}.tfMiniPhone.open{opacity:1;transform:none;pointer-events:auto}.tfPhoneHead{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:8px 4px 0 12px}.tfMiniPhone>.tfTrayNote{padding:0 12px 4px}.tfLinkBtn{min-height:0;padding:0;border:0;background:none;color:var(--primary);font:inherit;text-decoration:underline;cursor:pointer}.tfPhoneScreen{flex:1;min-height:0;overflow:auto;overscroll-behavior:contain;scrollbar-width:thin;border-radius:34px;background:var(--bg);box-shadow:var(--hc-hair-all);padding:14px 0 24px}.tfPhoneList{display:flex;flex-wrap:wrap;gap:12.8px}.tfPhoneTitle{width:100%;padding:0 12.8px;color:var(--text);font:800 25.6px/1 var(--font);letter-spacing:-.055em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tfPhoneBlock{display:flex;align-items:flex-start;gap:10px;width:100%;min-height:0;padding:12px;border:0;border-radius:27px;background:var(--card);box-shadow:var(--hc-hair);color:var(--text);font:600 14px/20px var(--font-tile);text-align:start;cursor:grab;touch-action:none;-webkit-user-select:none;user-select:none}.tfPhoneBlock.tile{width:calc((100% - 12.8px)/2);border-radius:22.4px}.tfPhoneBlock.fixed{align-items:center;color:var(--muted);cursor:default}.tfPhoneBlock.moving{box-shadow:var(--hc-hair),0 0 0 2px var(--primary);cursor:grabbing}.tfPhoneBlock:focus-visible{outline:2px solid var(--primary);outline-offset:2px}.tfPhoneBlock .tfIcon{width:32px;height:32px;border-radius:13px;background:var(--hc-icon);color:var(--hc-icon-ink);--mdc-icon-size:22px}.tfPhoneName{min-width:0;padding-top:6px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}.tfTrayGhost{position:fixed;top:0;left:0;z-index:200;margin:0;pointer-events:none;opacity:.9;background:var(--tile);border-radius:var(--r-tile);box-shadow:0 8px 24px #00000059}.tfFavDrop{position:fixed;z-index:200;width:4px;border-radius:2px;background:var(--primary);pointer-events:none}.tfFavHides{position:absolute;top:0;right:0;bottom:0;left:0;z-index:4;pointer-events:none}.tfFavHide{position:absolute;display:grid;place-items:center;width:32px;height:32px;min-height:0;padding:0;border:0;border-radius:12px;background:var(--card);color:var(--text);box-shadow:var(--hc-hair-all);cursor:pointer;pointer-events:auto}.tfFavHide svg{width:18px;height:18px;fill:currentColor}.tfDash-energy .tfDashGraph{flex:1;min-height:80px;height:auto;margin:var(--inset) 0 0}.tfDash-energy.graphAbove>.activityHeader{order:-2}.tfDash-energy.graphAbove>.tfDashGraph{order:-1;margin:0 0 var(--inset)}#homeView .card.tfDash-energy .activityRow.picked{background:var(--tile);box-shadow:inset 0 0 0 .2px var(--line),inset 0 -.4px 0 var(--line)}.toast.tfToast{top:auto;right:auto;max-width:calc(100vw - 32px);transform:translate(-50%,6px)}.toast.tfToast.show{transform:translate(-50%)}.tfDash-act .activityRow.alert .activityRowName{color:var(--danger)}.activityRow .tfIcon.alert{background:#e53935;color:#fff}.tfGraph.tfDay{flex:none;height:62px;min-height:0}.tfGraph.tfDay text{font-size:10px}#housePane .rubberIndicator{background:var(--bright)}#housePane .tab.active{color:var(--on-bright)}#app.house .settingsSelect{border:1px solid var(--muted)}#app.house .addInput{display:block;width:100%;height:46px;min-height:0;box-sizing:border-box;margin:0;padding:0 10px;border:0;border-radius:var(--r-inner)!important;background:var(--tile);box-shadow:var(--hc-hair-all);color:var(--text);font:400 16px/18.4px Inter,system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,sans-serif;letter-spacing:-.32px;-webkit-appearance:none;-moz-appearance:none;appearance:none;outline:none}#app.house .addInput:hover{background:color-mix(in srgb,var(--text) 6%,var(--tile))}#app.house .addInput:focus-visible,#app.house .addInput:focus{background:var(--tile);box-shadow:inset 0 0 0 1.6px var(--primary)}#app.house .addInput::-webkit-search-decoration,#app.house .addInput::-webkit-search-cancel-button{-webkit-appearance:none;-moz-appearance:none;appearance:none}#app.house{--select-chev:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='M3.5 6l4.5 4.5L12.5 6' fill='none' stroke='%23d9d9d9' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")}#app.house.light{--select-chev:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='M3.5 6l4.5 4.5L12.5 6' fill='none' stroke='%2326221e' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")}#app.house select.settingsSelect{-webkit-appearance:none;-moz-appearance:none;appearance:none;padding:0 44px 0 16px;background-image:var(--select-chev);background-repeat:no-repeat;background-position:right 16px center;background-size:16px 16px}#app.house .addInput::placeholder{color:var(--muted);opacity:1}#app .activityRows :focus-visible{outline-offset:-2.4px}#app.house :is(button,a,input,select,[tabindex]){scroll-margin-bottom:96px}@media (max-width:620px){#app.house :is(.activityRowName,.activityRowMeta){white-space:normal;text-overflow:clip;overflow:visible;overflow-wrap:break-word;-webkit-hyphens:auto;hyphens:auto}}.tfTooltip{position:fixed;z-index:500;max-width:min(320px,calc(100vw - 16px));padding:6px 10px;border-radius:10px;background:var(--bright);color:var(--on-bright);font:500 14px/18px var(--font);overflow-wrap:break-word;box-shadow:0 4px 16px #00000040}.tfTooltip[hidden]{display:none}.tfDashGraph rect{transform-box:fill-box;transform-origin:50% 100%}#app.house:is([data-names=cut],[data-names=scroll]) :is(.activityRowName,.activityRowMeta){white-space:nowrap;overflow:hidden;text-overflow:ellipsis;overflow-wrap:normal}#app.house[data-names=wrap] :is(.activityRowName,.activityRowMeta){display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;white-space:normal;overflow:hidden;text-overflow:ellipsis;overflow-wrap:break-word;-webkit-hyphens:auto;hyphens:auto}#app.tfBoard .tfDash-favs>.activityRows{min-height:0;overflow-y:auto;scrollbar-width:thin}#app.house :is(.tfIcon,.tfAreaIcon,.tfRoomIcon){--chip-hi:.0375;background-image:linear-gradient(180deg,#ffffff08,#fff0)!important;box-shadow:inset 0 1px rgba(255,255,255,var(--chip-hi)),inset 0 -1px color-mix(in srgb,currentColor 3%,transparent),inset 0 -3px 6px color-mix(in srgb,currentColor 3.5%,transparent)}#app.house :is(.on[data-light] .tfIcon,.tfIcon.on[data-light],.tfACTile .tfIcon[data-light],.on[data-tone=alarm] .tfIcon,.tfIcon[data-light]){--chip-hi:.1375}#app.tfWeatherOpen .tfBento.tfPegs .wbItem[data-xl]{grid-row:span 5}#app.tfBoard .tfDashBento:not([data-rows="5"]) .wbItem[data-xl] .wbCallouts{display:none}#app.tfBoard .tfDashBento:is([data-rows="2"],[data-rows="3"]) .wbZone{flex:1;height:auto;background:none;box-shadow:none;padding:0;align-items:flex-start}#app.tfBoard .tfDashBento[data-rows="3"] .wbItem[data-xl] .wbCallouts{display:flex;margin-top:0}#app.tfBoard .tfDashBento[data-rows="1"] :is(.wbZone,.wbCallouts){display:none}#app .wbZoneM{display:none}:is(#app.tfBoard .tfDashBento:is([data-rows="2"],[data-rows="3"]),#app.tfWeatherOpen .tfBento.tfPhonePegs) .wbZone:has(>.wbZoneM){display:flex;align-items:flex-start;justify-content:flex-start}:is(#app.tfBoard .tfDashBento:is([data-rows="2"],[data-rows="3"]),#app.tfWeatherOpen .tfBento.tfPhonePegs) .wbZone:has(>.wbZoneM)>:not(.wbZoneM){display:none}:is(#app.tfBoard .tfDashBento:is([data-rows="2"],[data-rows="3"]),#app.tfWeatherOpen .tfBento.tfPhonePegs) .wbZoneM{display:flex}#app.tfWeatherOpen .tfBento.tfPegs .wbBento{grid-auto-flow:row}#app.tfWeatherOpen .tfBento.tfPegs .wbItem[data-break]{grid-column-start:1}#app.house.tfWeatherOpen #homeView{max-width:none}#app.house #settingsView .toggleList{border-radius:var(--r-card);padding-block:4px}#app.house #settingsView .toggleRow{padding-left:18px;padding-right:18px}#app.house #settingsView .toggleRow:not([hidden])~.toggleRow:before{left:18px}#app.house .view{margin-left:0}#app.house #settingsView .toggleList>.tfCardTitle{display:flex;align-items:center;min-height:28px;padding:14px 18px 2px;font:500 18px/1.2 var(--font-tile);letter-spacing:-.01em;color:var(--text)}.tfLightView{display:flex;padding:4px 0 14px}#housePane.tfLightCardsOn .houseTab .metaTableWrap,#housePane.tfLightCardsOn .houseTab .tfTableNote{display:none}#housePane.tfLightCardsOn .tfLightCards{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:8px}#housePane:not(.tfLightCardsOn) .tfLightCards{display:none}@container housepane (width < 720px){#housePane:not(.tfLightCardsOn) .houseTab .metaTableWrap{display:none}#housePane:not(.tfLightCardsOn) .tfLightCards{display:grid}}#app.house.light .tfSum{--sum-ink:var(--sum-d,var(--hc-icon-ink))}#app.house.light .tfSum[data-summary=climate]{--g0:var(--g0-d);--g1:var(--g1-d);--g2:var(--g2-d)}#app.house .tfTrayInner{gap:32px}#app.house .tfTraySection{gap:12px}#app.house{--font:Geist,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;font-family:var(--font)}#app.house #housePane .toggleRow>:is(.themeChoice,.settingsSelect){align-self:flex-start;width:auto;max-width:100%}#app.house #housePane .themeChoice{display:inline-flex}#app.house #housePane .themeChoice>button{flex:0 1 auto;min-width:0;padding:0 16px;overflow:hidden;text-overflow:ellipsis}#app.house #housePane .toggleRow{min-width:0}#app.house #housePane .toggleRow>.settingsSelect{min-width:200px}#app.house :is(.tfBoardMenu .tfHeightTabs,.wb .wbSegments){display:inline-flex;width:auto;align-self:flex-start}#app.house :is(.tfBoardMenu .tfHeightTabs,.wb .wbSegments) button{flex:0 0 auto;padding:0 16px}@media (max-width:620px){#app.house.tfDash:not(.tfEditing):not(.tfOverview) #homeView>.grid{display:flex!important;flex-wrap:wrap;align-items:flex-start;gap:var(--grid-gap);height:auto!important}#app.house.tfDash:not(.tfEditing):not(.tfOverview) #homeView>.grid .tfBoardItem{position:relative!important;left:auto!important;top:auto!important}#app.house.tfDash:not(.tfEditing):not(.tfOverview) #homeView>.grid>.tfBoardItem:not(.tfDash-favs){height:auto!important}#app.house.tfDash:not(.tfEditing) .tfDash-wx .wbSummary{flex:none;margin-top:0;container-type:normal}#app.house.tfDash:not(.tfEditing) .tfDash-wx .wbSummaryText{position:static}}#app.house :is(#housePane .themeChoice,.wb .wbSegments,.tfBoardMenu .tfHeightTabs){height:32px;padding:3px;gap:3px;box-sizing:border-box}#app.house :is(#housePane .themeChoice>button,.wb .wbSegments button,.tfBoardMenu .tfHeightTabs button){height:26px!important;padding:0 12px;border-radius:13px!important;font:600 12px/16px var(--font-tile)!important}.tfPlantProblem{flex:1 1 0;min-height:184px;flex-direction:column}.tfGraph.tfPlantGraph{flex:1 1 0;width:calc(100% - 20px);height:auto;min-height:160px;margin:0 10px}.tfGraph .tfGuide{stroke:var(--muted);stroke-width:1;stroke-dasharray:3 4;vector-effect:non-scaling-stroke}.tfGraph .tfGuideWord{font-size:11px}#app .tfMoreBackdrop :is(.tfMore,.tfMoreSideInner){box-shadow:inset 0 0 0 1px var(--line)}.tfDashTitle .tfGreeting{display:block;margin-bottom:6px;font:500 20px/1.2 var(--font-tile);letter-spacing:0;color:var(--muted)}#app.light{--title:#55504a}#app.light :is(.activityTitle,.hcCardTitle,.wbTitle,.activityRowName,.hcRowName,.wbName){color:var(--title)}#app.light .tfRoomTile .tfActionHead .activityRowName{color:var(--text)}#app.light .tfRoomBig{color:var(--title)}#app.tfOverview.tfDash #homeView .tfSum:not([data-summary=alerts]) .tfIcon{background:none}#app.tfOverview.tfDash #homeView .card.tfDash-bar{width:100%;max-width:none}#app.tfOverview.tfDash #homeView .card.tfDash-bar .activityRows{display:flex;justify-content:space-between}#app.tfOverview.tfDash #homeView .card.tfDash-bar .activityRow{flex:none}#app.tfOverview.tfDash #homeView .card.tfDash-bar .activityRows.hcBarRows{display:grid;grid-template-columns:repeat(var(--bar-cols,3),minmax(0,1fr))}#app.tfOverview.tfDash #homeView .card.tfDash-bar .activityRows.hcBarRows>.activityRow{min-width:0}@media (max-width:620px){#app.tfOverview.tfDash #homeView .card.tfDash-bar .activityRows{display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}}#app.tfOverview.tfDash #homeView .tfDash-favs{padding:10px;border-radius:var(--r-card)}#app.tfOverview.tfDash #homeView .tfDash-favs>.activityRows{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));grid-auto-rows:60px;row-gap:25px;max-height:100%;margin:0;overflow-y:auto;scrollbar-width:none}#app.tfOverview.tfDash #homeView .tfDash-favs>.activityRows::-webkit-scrollbar{display:none}.hcFadeList.hcMore{-webkit-mask-image:linear-gradient(to bottom,#000 calc(100% - 40px),transparent);mask-image:linear-gradient(to bottom,#000 calc(100% - 40px),transparent)}#app.tfOverview.tfDash #homeView .tfDash-favs>.activityRows>.activityRow{height:60px;min-height:0;padding:10px;box-sizing:border-box}#app.tfOverview.tfDash #homeView .tfDash-wx .wbCard.wbWeather{gap:0;padding:18px}#app.tfOverview.tfDash #homeView .tfDash-wx .wbCondition,#app.tfOverview.tfDash #homeView .tfDash-wx .wbNextHours,#app.tfOverview.tfDash #homeView .tfDash-wx .wbHalves{display:none!important}#app.tfOverview.tfDash #homeView .tfDash-wx .wbSummary{flex:none;height:auto;margin:18px 0 0;container:none}#app.tfOverview.tfDash #homeView .tfDash-wx .wbSummaryText{position:static;-webkit-line-clamp:1}#app.tfOverview.tfDash #homeView .tfDash-wx .wbColumns{display:flex!important;height:159px;margin-top:auto;border-radius:var(--r-tile)}#app.tfOverview.tfDash #homeView .tfDash-wx .wbColumn{padding:8px 0;background:none}#app.tfOverview.tfDash #homeView .tfDash-wx .wbColumn:hover{background:var(--tile)}#app.tfOverview.tfDash #homeView .tfDash-wx .wbColumn .wbWx.wbS60{width:60px;height:60px;border-radius:20px}#app.tfOverview.hcSumsFit.tfDash #homeView .card.tfDash-bar{width:max-content;max-width:100%}#app.tfOverview.hcSumsFit.tfDash #homeView .card.tfDash-bar .activityRows{justify-content:flex-start}#app.tfOverview.hcSumsFit.tfDash #homeView .card.tfDash-bar .activityRows.hcBarRows{grid-template-columns:repeat(var(--bar-cols,3),auto)}#app.tfOverview.hcFavStrip.tfDash #homeView .tfDash-favs{height:auto!important;padding:10px;container-type:normal}#app.tfOverview.hcFavStrip.tfDash #homeView .tfDash-favs>.activityRows{display:flex;justify-content:space-between;grid-auto-rows:auto;row-gap:0;max-height:none}#app.tfOverview.hcFavStrip.tfDash #homeView .tfDash-favs>.activityRows>.activityRow{flex:none;width:240px;height:60px}#app.tfOverview.hcFavStrip.tfDash #homeView .tfDash-favs>.activityRows.hcBarRows{display:grid;grid-template-columns:repeat(var(--bar-cols,3),minmax(0,1fr))}#app.tfOverview.hcFavStrip.tfDash #homeView .tfDash-favs>.activityRows.hcBarRows>.activityRow{width:auto;min-width:0}#app.tfOverview.hcFavStrip.hcSumsFit.tfDash #homeView .tfDash-favs{width:max-content!important;max-width:100%}#app.tfOverview.hcFavStrip.hcSumsFit.tfDash #homeView .tfDash-favs>.activityRows{justify-content:flex-start}#app.tfOverview.hcFavStrip.hcSumsFit.tfDash #homeView .tfDash-favs>.activityRows.hcBarRows{grid-template-columns:repeat(var(--bar-cols,3),240px)}@media (max-width:620px){#app.tfOverview.hcFavStrip.tfDash #homeView .tfDash-favs>.activityRows{display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}#app.tfOverview.hcFavStrip.tfDash #homeView .tfDash-favs>.activityRows>.activityRow{width:auto;min-width:0}}#app.tfOverview.tfBoard #homeView .hcFloor{position:absolute;z-index:1;display:flex;align-items:center;height:24px;margin:0;box-sizing:border-box}#app.tfOverview.tfBoard #homeView .hcFloorBox{position:absolute;z-index:0;border-radius:40px;background:color-mix(in srgb,var(--text) 5%,transparent);box-sizing:border-box;pointer-events:none}#app.tfOverview #homeView .hcFloorName{margin:0;font:500 16px/24px var(--font);color:var(--title,var(--text));white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#app.hcHomeEditing.tfOverview #homeView .tfBoardItem.tfRoomTile{cursor:default;outline:0}#app.hcHomeEditing.tfOverview #homeView .tfBoardItem:not(.tfDashTitle,.tfDashBarRow,.tfRoomTile){cursor:grab;-webkit-user-select:none;user-select:none;touch-action:none;outline:1.5px solid var(--primary);outline-offset:-1.5px}#app.hcHomeEditing.tfBoardReady #homeView .tfBoardItem{transition:left .34s cubic-bezier(.2,1.35,.4,1),top .34s cubic-bezier(.2,1.35,.4,1)}@media (prefers-reduced-motion:reduce){#app.hcHomeEditing.tfBoardReady #homeView .tfBoardItem{transition:none}}#app.hcHomeEditing #homeView .tfBoardItem.tfDragging{z-index:20;transition:none!important;scale:1.02;cursor:grabbing;filter:drop-shadow(0 10px 30px rgba(0,0,0,.35))}.tfEditTray .tfTrayInner{scrollbar-width:none}.tfEditTray .tfTrayInner::-webkit-scrollbar{display:none}.hcHeChoiceLine{flex-wrap:wrap;gap:8px 12px}.hcHeChoiceLine>.hcHeChoice{margin-left:auto}.hcHeChoice.themeChoice{display:inline-flex;flex-wrap:nowrap;height:32px;padding:3px;gap:3px;box-sizing:border-box;border-radius:16px;background:var(--control-2,var(--hc-icon))}#app .hcHeChoice>button{height:26px!important;min-height:0;padding:0 12px;border:0;border-radius:13px!important;background:none;color:var(--text);font:600 12px/16px var(--font-tile)!important;white-space:nowrap}#app .hcHeChoice>button[aria-pressed=true]{background:var(--card);color:var(--text);box-shadow:var(--hc-hair-all)}.hcHeBody{display:flex;flex-direction:column;gap:12px}.hcHeBody>.tfTrayNote{margin:0 0 8px}.hcHeLabel{display:flex;align-items:center;gap:4px}.hcHeLine{display:flex;align-items:center;gap:4px;min-height:44px}.hcHeLine>.activityRowName{min-width:0}.hcHeLine>.switch{margin-left:auto}.hcHeLink{display:inline;min-height:0;padding:0;border:0;background:none;font:inherit;color:var(--primary);text-decoration:underline;cursor:pointer}.hcHeList{display:flex;flex-direction:column;gap:2px;margin:0;padding:0;list-style:none}.hcHeRow{display:grid;grid-template-columns:36px var(--chip-size) minmax(0,1fr) auto;align-items:center;gap:10px;min-height:var(--tile-min);padding:0 4px;border-radius:var(--r-tile)}.hcHeRow .tfIcon{background:var(--hc-icon);color:var(--hc-icon-ink)}.hcHeRow.moving{background:var(--card);box-shadow:var(--hc-hair-all)}:is(.hcHeRow,.tfTrayFav):is(.hcListDragging,.hcListLanding){position:relative;z-index:5;background:var(--card)}:is(.hcHeRow,.tfTrayFav).hcListDragging{filter:drop-shadow(0 10px 30px rgba(0,0,0,.35));cursor:grabbing}.hcHeGrip{color:var(--muted);cursor:grab;touch-action:none}.hcHeSum .tfIcon{color:var(--sum-ink,var(--hc-icon-ink))}#app .hcHeRow.hcHeSum .tfIcon{background-color:transparent}#app.house .hcHeSum{--sum-ink:var(--sum-d,var(--hc-icon-ink))}#app.house.light .hcHeSum{--sum-ink:var(--sum-l,var(--hc-icon-ink))}.hcInfoBtn{display:grid;place-items:center;flex:none;width:28px;height:28px;min-height:0;padding:0;border:0;border-radius:var(--r-fine,12px);background:none;color:var(--muted);cursor:pointer}.hcInfoBtn svg{width:18px;height:18px;fill:currentColor}.hcInfoBtn:hover,.hcInfoBtn[aria-expanded=true]{background:var(--tile);color:var(--text)}.hcInfoPop{position:fixed;z-index:320;width:280px;max-width:calc(100vw - 16px);display:flex;flex-direction:column;gap:8px;padding:16px;border-radius:var(--r-inner);box-shadow:var(--hc-hair-all),0 8px 28px #0000002e}.hcInfoPop[hidden]{display:none}.hcInfoTitle{font:600 14px/20px var(--font-tile);color:var(--text)}.hcInfoText{font:400 14px/1.45 var(--font);color:var(--text)}.hcInfoText p{margin:0}.hcInfoText ul{margin:6px 0 0;padding-left:18px}.hcInfoMore{align-self:flex-start;font:600 14px/20px var(--font-tile);color:var(--primary);text-decoration:underline}#app .tfTrayAdd.hcAddBtn{display:inline-flex;align-items:center;gap:6px;height:32px;min-height:0;margin:10px 0 12px;padding:0 16px 0 12px;border:0;border-radius:16px!important;background:#03a9f4;color:#fff;font:600 14px/20px var(--font-tile);text-decoration:none!important}#app .tfTrayAdd.hcAddBtn svg{width:18px;height:18px;flex:none;fill:currentColor}#app .tfTrayAdd.hcAddBtn:hover{background:#0398dc}#app .tfTrayAdd.hcAddBtn[aria-expanded=true]{background:#0288d1}.tfEditTray:not(.hcHomeTray) .tfTraySection:not(.hcFirst){padding-top:20px;border-top:1px solid var(--line)}#app.house .tfEditTray:not(.hcHomeTray) .tfTrayInner{gap:20px}.hcHeRule{width:100%;height:0;margin:8px 0;border:0;border-top:1px solid var(--line)}.tfEditTray .hcTrayTabs{display:flex;align-self:stretch;margin:0 0 4px;flex:none}.tfEditTray .hcTrayTabs .tab{flex:1 1 0;min-height:36px;padding:0 10px;font:600 14px/20px var(--font-tile)}.tfEditTray .hcTrayTabs .rubberIndicator{background:var(--text)}.tfEditTray .hcTrayTabs .tab.active{color:var(--card)}.tfEditTray .tfTraySection[hidden]{display:none!important}.hcTrayList{display:grid;gap:0;padding:0}.hcTrayList .hcRow{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:12px;width:100%;min-height:60px;padding:10px 18px;border:0;border-radius:0;background:transparent;color:var(--text);font:600 14px/20px var(--font-tile);text-align:start;cursor:pointer;box-sizing:border-box}.hcTrayList .hcRow+.hcRow{box-shadow:inset 0 1px var(--line)}.hcTrayList .hcRowText{display:grid;min-width:0}.hcTrayList .hcRowName{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.hcTrayList .hcRowEnd{display:grid;place-items:center;width:24px;height:24px;color:var(--muted)}.hcTrayList .hcRowEnd svg{display:block;width:20px;height:20px}#app .tfEditTray :is(.hcTrayList,.hcTrayBack){display:none}@media (max-width:620px){#app .tfEditTray .hcTrayTabs{display:none}#app .tfEditTray:not(.hcTrayIn) .hcTrayList{display:grid;flex:none;padding:0}#app .tfEditTray .hcTrayList .hcConfigRow{grid-template-columns:minmax(0,1fr) auto;margin-inline:-10px;width:calc(100% + 20px)}#app .tfEditTray:not(.hcTrayIn) :is(.tfTraySection,.hcHeTabBody){display:none!important}#app .tfEditTray.hcTrayIn .hcHeAreasNote{display:none}#app .tfEditTray.hcTrayIn .hcTrayBack{display:inline-flex;flex:none;width:40px;height:40px;margin-block:-4px}#app .tfEditTray.hcTrayIn .tfTrayHead{justify-content:flex-start;gap:12.8px}#app .tfEditTray.hcTrayIn .tfTrayHead>:last-child:not(.activityTitle){margin-left:auto}}.hcHeTabBody{display:flex;flex-direction:column;gap:8px}.hcHomeTray .hcTrayTabs{margin:0 0 8px}#homeView .grid.tfStack{grid-auto-rows:1px;row-gap:0}#homeView .grid.tfStack>*{align-self:start}.tfTrayPop{position:fixed;z-index:260;right:calc(min(608px,100vw - 56px) + 12px);width:300px;max-width:calc(100vw - 80px);display:grid;gap:2px;padding:10px!important;background:var(--card);box-shadow:var(--hc-hair-all),0 10px 30px #00000059}.tfTrayPop[hidden]{display:none}.tfTrayPopTitle{padding:4px 8px 8px;font:500 18px/1.2 var(--font-tile);letter-spacing:-.01em;color:var(--text)}.tfTrayPopRow{display:flex;align-items:center;gap:12px;min-height:var(--tile-min);padding:0 8px}.tfTrayPopRow .tfIcon{background-color:var(--hc-icon)}.tfTrayPopName{flex:1;min-width:0;font:600 14px/20px var(--font-tile);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#app .tfMoreBackdrop:not(.wide) .tfMore{height:min(600px,85dvh)}#app .tfMoreBackdrop:not(.wide) .tfMorePages{flex:1 1 auto;min-height:0;height:auto!important;align-items:stretch}#app .tfMoreBackdrop:not(.wide) .tfMorePage{overflow-y:auto;overscroll-behavior:contain;scrollbar-width:none}#app .tfMoreBackdrop:not(.wide) .tfMorePage[aria-label=Control]>:first-child{margin-top:auto}#app .tfMoreBackdrop:not(.wide) .tfMoreSpace{flex:1 1 auto;height:auto;min-height:224px}#app .tfMoreBackdrop:not(.wide) .tfMoreSpace.tfMoreFill{min-height:0;container-type:size}#app .tfMoreBackdrop:not(.wide) .tfMoreSpace.tfMoreFill>.tfCoverArt{width:min(100%,100cqh);height:auto}.tfMorePage[aria-label=Control]>:not(.tfMoreSpace,.tfPlantProblem,.tfMoreLink)+:not(.tfMoreSpace,.tfPlantProblem,.tfMoreLink){margin-top:14px}.tfMoreSwitch{display:flex;align-items:center;justify-content:center;min-height:0;padding:0;border-radius:0;background:none}.tfMoreSwitch .tfIcon{width:min(240px,100%);height:min(240px,100%);aspect-ratio:1;min-height:0;border:0;padding:0;border-radius:40%;background:var(--hc-icon);color:var(--hc-icon-ink);cursor:pointer;--mdc-icon-size:204px}.tfMoreSwitch.on[data-light] .tfIcon{background:var(--light-soft);color:var(--light-ink)}.tfMoreSwitch.on[data-tone=alarm] .tfIcon{background:#e53935;color:#fff}@media (max-width:620px){#app .tfMoreBackdrop{place-items:end center;padding:0 16px max(16px,env(safe-area-inset-bottom,0px))}#app .tfMoreBackdrop .tfMorePair{width:100%;max-height:85dvh}#app .tfMoreBackdrop :is(.tfMore,.tfMoreSideInner){width:100%;border-radius:34px;box-shadow:inset 0 0 0 1px var(--line),0 10px 30px #00000047}#app .tfMoreBackdrop .tfMore{padding-top:10px;outline:none}#app .tfMoreBackdrop .tfMore:before{content:"";display:block;position:sticky;top:10px;z-index:2;flex:none;width:36px;height:5px;margin:0 auto;border-radius:3px;background:var(--line)}#app .tfMoreBackdrop .tfMore [data-more-close]{display:none}}#app .tfMoreBackdrop:not(.wide) .tfMore{height:min(604.4px,calc(100dvh - 32px))}#app .tfMoreBackdrop:not(.wide) .tfMorePages{transition:none}#app .tfMoreBackdrop:not(.wide) .tfMorePop>.tfMorePage:not([aria-label=Info]){display:flex;flex-direction:column;gap:14px;overflow:hidden}#app .tfMoreBackdrop:not(.wide) .tfMorePop>.tfMorePage>.tfMoreSpace{flex:1 0 224px;min-height:224px;margin-top:0}.tfMoreCtl{display:flex;flex-direction:column;gap:14px;flex:0 1 auto;min-height:0;overflow-y:auto;overscroll-behavior:contain;scrollbar-width:none}.tfMoreCtl::-webkit-scrollbar{display:none}.tfMoreCtl:empty{display:none}#app .tfMoreBackdrop:not(.wide) .tfMorePages{margin:-14px;padding:14px;gap:28px;scroll-padding-inline:14px}#app .tfMoreBackdrop:not(.wide) .tfMorePop>.tfMorePage:not([aria-label=Info]){overflow:visible;min-height:0}#app .tfMoreBackdrop:not(.wide) :is(.tfMorePages:not(.tfMorePop)>.tfMorePage,.tfMorePop>.tfMorePage[aria-label=Info]){margin:-14px;padding:14px}.tfMoreCtl{margin:-14px;padding:14px}.tfMoreSwap{display:grid}.tfMoreSwap>*{grid-area:1/1}#app .tfMoreSwap>.tfBar{transition:opacity .26s cubic-bezier(.2,0,0,1),translate .32s cubic-bezier(.34,1.2,.64,1),visibility .32s,box-shadow var(--ab-out) var(--ab-ease),transform var(--ab-out) var(--ab-ease)}.tfMorePage[data-mode=colour] .tfMoreSwap>:not(.hue){opacity:0;translate:28px 0;visibility:hidden;pointer-events:none}.tfMorePage:not([data-mode=colour]) .tfMoreSwap>.hue{opacity:0;translate:-28px 0;visibility:hidden;pointer-events:none}@media (prefers-reduced-motion:reduce){#app .tfMoreSwap>.tfBar{transition:none}}#app .tfMorePages.tfMoreHold{overflow-x:hidden}#app .tfMoreBackdrop:not(.wide) .tfMorePop>.tfMorePage>.tfMoreSpace.tfLightSpace{position:relative;flex:1 0 224px;display:flex;align-items:center;justify-content:center;padding:0;border-radius:0;background:none;overflow:visible}.tfVCols{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;width:calc((100% - 16px)*.7 + 16px);height:70%;transition:opacity .22s ease,visibility .22s}.tfVCols:has(>:only-child){width:calc((100% - 16px)*.35)}.tfVCols:has(>:only-child){grid-template-columns:minmax(0,1fr)}.tfVCol,.tfVSwap>*{display:flex;flex-direction:column;gap:8px;min-height:0}.tfVSwap{display:grid;min-height:0}.tfVSwap>*{grid-area:1/1}#app .tfVBar{flex:1;height:auto;min-height:0;border-radius:24px;touch-action:none;box-shadow:var(--hc-hair-all)}#app .tfVBar.bright{background:var(--tile)}#app .tfVBar.bright i{inset:auto 0 0 0;width:auto;background:linear-gradient(180deg,#ffc247,#fa0)}.tfVBar .tfBarIcon{position:absolute;left:14px;top:14px;width:22px;height:22px;color:var(--text);pointer-events:none;--mdc-icon-size:22px}.tfVBar .tfBarIcon>*{width:22px;height:22px}#app .tfVBar.ctf{background:linear-gradient(180deg,#fa0,#ffc247 25%,#fff7ee 55%,#d7e7ff)}#app .tfVBar.huev{background:linear-gradient(180deg,red,#ff0 17%,#0f0 33%,#0ff,#00f 67%,#f0f 83%,red)}#app .tfVBar b{left:50%;right:auto;bottom:auto;width:30px;height:4px;margin:-2px 0 0 -15px;border-radius:2px}#app .tfVSwap>*{transition:opacity .18s ease,visibility .18s}.tfMorePage[data-mode=colour] .tfVSwap>.tfVWarm{opacity:0;visibility:hidden;pointer-events:none}.tfMorePage:not([data-mode=colour]) .tfVSwap>.tfVColour{opacity:0;visibility:hidden;pointer-events:none}@keyframes tfVLand{0%{opacity:0;scale:.94}55%{opacity:1;scale:1.035}to{opacity:1;scale:1}}.tfMorePage[data-mode=colour] .tfVSwap>.tfVColour,.tfMorePage:not([data-mode=colour]):not([data-mode=dac]) .tfVSwap>.tfVWarm,.tfMorePage[data-mode=dac] .tfLightPad,.tfMorePage:not([data-mode=dac]) .tfVCols{animation:tfVLand .42s cubic-bezier(.34,1.46,.64,1) backwards}.tfVSwap>.tfVColour:only-child{opacity:1!important;translate:0 0!important;visibility:visible!important;pointer-events:auto!important}.tfLightPad{position:absolute;top:0;right:0;bottom:0;left:0;border-radius:24px;overflow:hidden;--tf-dac-pad:100cqh;--tf-dac-max:none;container-type:size;transition:opacity .22s ease,visibility .22s}.tfLightPad>.tfDacPad{width:100%;height:100%}.tfMorePage:not([data-mode=dac]) .tfLightPad,.tfMorePage[data-mode=dac] .tfVCols{opacity:0;visibility:hidden;pointer-events:none}@media (prefers-reduced-motion:reduce){#app .tfVSwap>*,.tfVCols,.tfLightPad{transition:none;animation:none!important}}.tfMoreFoot{display:flex;flex:none;align-items:center;justify-content:space-between;height:40px}.tfMoreFootGap{flex:none;width:40px}.tfMoreFoot .tfMoreDots{margin:0}#app .tfMoreInfoBtn{display:grid;place-items:center;flex:none;width:40px;height:40px;min-height:0;padding:0;border:0;border-radius:20px;background:none;color:var(--muted);cursor:pointer}.tfMoreInfoBtn svg{width:20px;height:20px;fill:currentColor}#app .tfMoreInfoBtn[aria-pressed=true]{background:var(--tile);color:var(--text)}.tfMoreCtl>*{flex:none}.tfMoreField{display:flex;flex-direction:column;gap:6px}.tfMoreLabel{color:var(--muted);font:400 14px/20px var(--font)}.tfMoreRange{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}@media (max-width:620px){.tfMoreRange{grid-template-columns:1fr;gap:14px}}.tfPopBar{box-shadow:var(--hc-hair-all)}.tfPopBar i{overflow:visible}.tfPopBar .tfBarVal{position:absolute;right:14px;top:50%;translate:0 -50%;color:#26221e;font:600 15px/20px var(--font-tile);font-variant-numeric:tabular-nums;white-space:nowrap;pointer-events:none}.tfPopBar .tfBarVal.mid{left:50%;right:auto;translate:-50% -50%;z-index:1}.tfPopBar .tfBarIcon{position:absolute;left:13px;top:12px;width:22px;height:22px;color:#26221e;pointer-events:none;--mdc-icon-size:22px}.tfPopBar .tfBarIcon>*{width:22px;height:22px}.tfPopBar.fan i{background:linear-gradient(90deg,#4dd4ec,#00b2d6)}.tfPopBar.valve i{background:linear-gradient(90deg,#4aa8ff,#1a7fe6)}.tfPopBar.tiltp i{background:linear-gradient(90deg,#c9a7ef,#8e5cd9)}.tfPopBar.ctf{background:linear-gradient(90deg,#d7e7ff,#fff7ee 45%,#ffc247 75%,#fa0)}.tfPopBar.hue{background:linear-gradient(90deg,red,#ff0 17%,#0f0 33%,#0ff,#00f 67%,#f0f 83%,red)}.tfMoreSwitch .tfIcon{width:min(224px,100%);height:min(224px,100%);--mdc-icon-size:190px}.tfMoreSwitch:not(.on) .tfIcon{box-shadow:var(--hc-hair-all);color:var(--text)}.tfMorePad{--tf-dac-pad:337px;--tf-dac-max:none}.tfAction.tfDac{--tf-dac-max:none}.tfMoreSpace.tfMoreArt{justify-content:center;align-items:center;padding:8px;container-type:size}.tfMoreArt>.tfCoverArt{width:min(100%,100cqh);height:auto;max-width:none}#app .tfMoreCode{width:100%;height:46px;padding:0 16px;border:0;border-radius:16px!important;background:var(--tile);color:var(--text);box-shadow:var(--hc-hair-all);font:400 16px/20px var(--font);box-sizing:border-box}#app .tfMoreCode::placeholder{color:var(--muted);opacity:1}#app .tfMoreCode:focus{outline:2px solid var(--primary);outline-offset:-1px}.tfMoreSpace.tfMoreKeypad{justify-content:flex-start;gap:8px;padding:12px}.tfMoreKeypad .tfMoreCode{flex:none;background:var(--card)}.tfKeypad{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.tfKeypad button{height:46px;min-height:0;padding:0;border:0;border-radius:12px;background:var(--card);color:var(--text);box-shadow:var(--hc-hair-all);font:500 18px/1 var(--font-tile);cursor:pointer}.tfKeypad button[data-key=clear]{color:var(--muted);font:400 14px/1 var(--font)}.tfKeypad svg{display:block;width:22px;height:22px;margin:auto;fill:currentColor}.tfKeypad button:active{scale:.96}@media (max-width:620px){.tfMorePop .tfSeg:has(>:nth-child(5)){flex-wrap:wrap;height:auto}.tfMorePop .tfSeg:has(>:nth-child(5)) button{flex:0 0 auto;height:38px;padding:0 14px}}[data-icon-for]>svg.hcGlyph{display:block;flex:none;width:var(--mdc-icon-size,24px);height:var(--mdc-icon-size,24px);overflow:visible}.tfMore,.tfMoreSideInner{--hc-pop-bg:var(--card);--hc-head-top:0px}.tfMore.wide,.tfMorePair.over .tfMore.wide+.tfMoreSide .tfMoreSideInner{--hc-pop-bg:var(--bg);--hc-head-top:-20px}@media (max-width:620px){#app .tfMoreBackdrop .tfMore{--hc-head-top:19px}#app .tfMoreBackdrop .tfMore.wide{--hc-head-top:25px}#app .tfMorePair.over .tfMore.wide+.tfMoreSide .tfMoreSideInner{--hc-head-top:0px}}:is(.tfMore,.tfMoreSideInner)>.tfMoreHead{position:sticky;top:var(--hc-head-top);z-index:1;flex:none;background:var(--hc-pop-bg)}:is(.tfMore,.tfMoreSideInner)>.tfMoreHead:before,:is(.tfMore,.tfMoreSideInner)>.tfMoreHead:after{content:"";position:absolute;left:0;right:0;pointer-events:none}:is(.tfMore,.tfMoreSideInner)>.tfMoreHead:before{bottom:100%;height:80px;background:var(--hc-pop-bg);box-shadow:-40px 0 0 var(--hc-pop-bg),40px 0 0 var(--hc-pop-bg)}:is(.tfMore,.tfMoreSideInner)>.tfMoreHead:after{top:100%;height:24px;background:linear-gradient(var(--hc-pop-bg),color-mix(in srgb,var(--hc-pop-bg) 0%,transparent));opacity:0}@keyframes hcHeadFade{to{opacity:1}}@supports (animation-timeline:scroll()){:is(.tfMore,.tfMoreSideInner)>.tfMoreHead:after{animation:hcHeadFade linear both;animation-timeline:scroll(nearest block);animation-range:0 24px}}@media (min-width:621px){#app .tfMoreBackdrop:not(.wide,.hcOops,.hcSearchPop) .tfMore{width:480px;height:min(660px,calc(100dvh - 32px))}}@media (max-width:620px){#app .tfMoreBackdrop:not(.wide,.hcOops,.hcSearchPop) .tfMore{height:85dvh}}#app .tfMoreBackdrop :is(.tfMore,.tfMoreSideInner){box-shadow:none;border:1px solid var(--line)}@media (max-width:620px){#app .tfMoreBackdrop :is(.tfMore,.tfMoreSideInner){box-shadow:0 10px 30px #00000047}}#app .tfMoreSpace.tfPhys{position:relative;padding:0;display:block;background:none;border-radius:0;--face:var(--card);--shade:var(--muted);--phys-accent:#d0ff00}#app.light .tfMoreSpace.tfPhys{--phys-accent:var(--text)}.tfPhys .iso{position:absolute;top:0;right:0;bottom:0;left:0;width:100%;height:100%;display:block;color:var(--text);touch-action:none;outline:none;-webkit-user-select:none;user-select:none}.tfPhys .iso:focus-visible{box-shadow:inset 0 0 0 2px var(--text);border-radius:16px}.tfPhys .iso .face{fill:var(--face);stroke:var(--face);stroke-width:.9;stroke-linejoin:round}.tfPhys .iso .edge,.tfPhys .iso .accent{fill:none;stroke:currentColor;stroke-width:1;stroke-linecap:round;stroke-linejoin:round}.tfPhys .iso .accent{stroke:var(--phys-accent);stroke-width:1.6}.tfPhys .iso .mark{stroke-width:1.6}.tfPhys .iso .pointer{stroke-width:2}.tfPhys .iso .hatch{stroke:var(--shade);stroke-width:.8}.tfPhys .iso .level,.tfPhys .iso .dotfill{fill:currentColor;stroke:currentColor;stroke-width:1}.tfPhys .iso .st{fill:currentColor;font-family:inherit;font-weight:500}.tfPhys .iso .st.sel{font-weight:600;fill:var(--phys-accent)}.tfPhys .iso [data-part]{cursor:pointer}.tfPhys .iso .deco{pointer-events:none}#app .tfMorePage[data-mode^=phys]>.tfMoreSpace:not(.tfPhys),#app .tfMorePage>.tfMoreSpace.tfPhys{display:none!important}#app .tfMorePage[data-mode=phys]>.tfMoreSpace.tfPhys[data-pv=phys],#app .tfMorePage[data-mode=physon]>.tfMoreSpace.tfPhys[data-pv=physon]{display:block!important}#app .tfPhysPreview{position:fixed;left:50%;bottom:96px;z-index:30;width:min(520px,calc(100vw - 32px));box-sizing:border-box;padding:10px;border-radius:34px;background:var(--card);border:.4px solid var(--line);box-shadow:0 18px 48px #00000059;transform:translate(-50%,16px);opacity:0;transition:opacity .2s ease,transform .26s cubic-bezier(.34,1.3,.64,1)}#app .tfPhysPreview.in{opacity:1;transform:translate(-50%)}#app .tfPhysPreview[hidden]{display:none}.tfPhysPreviewHead{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:4px 4px 10px 14px}.tfPhysPreviewRow{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;transition:opacity .2s ease,filter .2s ease}.tfPhysPreviewCell{display:flex;flex-direction:column;gap:6px;min-width:0}.tfPhysPreviewCell>span{font-size:12px;line-height:16px;color:var(--muted);text-align:center}#app .tfPhysPreview .tfMoreSpace.tfPhys{flex:none;height:auto;min-height:0;aspect-ratio:1/1;width:100%;border-radius:16px}.tfPhysPreviewNote{display:none;padding:10px 14px 4px;font-size:13px;line-height:18px;color:var(--muted)}#app .tfPhysPreview.off .tfPhysPreviewRow{opacity:.3;filter:grayscale(1);pointer-events:none}#app .tfPhysPreview.off .tfPhysPreviewNote{display:block}@media (prefers-reduced-motion:reduce){#app .tfPhysPreview{transition:none}}#app .tfPhysPreview.placed{bottom:auto;transform:translateY(16px)}#app .tfPhysPreview.placed.in{transform:none}#app .tfPhysPreview.dragging{transition:none;box-shadow:0 24px 60px #00000073}.tfPhysPreviewHead{cursor:grab;touch-action:none;-webkit-user-select:none;user-select:none}.tfPhysPreview.dragging .tfPhysPreviewHead{cursor:grabbing}.tfPhysPreviewHead .activityTitle{flex:1}.tfPhysGrip{width:10px;height:16px;flex:none;margin-left:-4px;background:radial-gradient(circle,var(--muted) 1.3px,transparent 1.6px) 0 0/5px 5.33px}.tfPhysGrid{position:absolute;top:0;right:0;bottom:0;left:0;display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr;gap:4px}.tfPhysGrid.two{grid-template-rows:1fr}.tfPhysCell{position:relative;min-width:0;min-height:0}.tfPhysCell.bright{grid-row:1/-1}.tfPhys .iso .tint{stroke-width:2.4}.tfPhys .iso .swatch{stroke:currentColor;stroke-width:1}.tfPhysLightDial{position:absolute;top:0;right:0;bottom:0;left:0}.tfPhysLightDial>.tfPhysCell.dial{position:absolute;top:0;right:0;bottom:0;left:0}.tfPhysLightDial>.tfPhysCell.mini{position:absolute;right:0;bottom:0;width:27%;aspect-ratio:1/1;min-width:84px}.tfPhys .iso .dim{opacity:.38}#app.tfOverview .tfDashTitle .hcTitleLine{display:flex;align-items:baseline;justify-content:space-between;gap:16px}#app.tfOverview .tfDashTitle .hcHomeClock{margin-inline-end:var(--sums-end,0px);font:300 20px/1.2 var(--font-tile);letter-spacing:0;white-space:pre;font-variant-numeric:tabular-nums;color:var(--text)}#app.tfOverview .tfDashTitle .hcHomeWx{position:absolute;right:var(--sums-end,0px);bottom:var(--wx-above,40px);display:flex;align-items:center;gap:12px;font:300 20px/24px var(--font-tile);letter-spacing:0;color:var(--text);white-space:nowrap}#app.tfOverview .tfDashTitle .hcHomeWxIcon{flex:none;display:block;width:40px;height:40px;border:0;padding:0;border-radius:12px;background:none;cursor:pointer}#app.tfOverview .tfDashTitle .hcHomeWxIcon .wbWx{width:40px;height:40px;border-radius:12px}#app.tfOverview .tfDashTitle .hcHomeWxIcon:focus-visible{outline:2px solid var(--primary);outline-offset:2px}#app.tfOverview .tfDashTitle .hcHomeWxTemp{font-variant-numeric:tabular-nums}@media (max-width:620px){#app .tfDashTitle :is(.hcHomeWx,.hcHomeClock){display:none!important}}.hcBang{display:inline-block;width:auto;height:.8em;fill:currentColor;vertical-align:baseline}.hcSecBack{position:fixed;top:0;right:0;bottom:0;left:0;z-index:300;display:grid;place-items:center;padding:16px;background:#00000073}.hcSecDialog{display:flex;flex-direction:column;max-height:calc(100dvh - 32px);background:var(--card);color:var(--text);box-shadow:0 20px 60px #0000004d;overflow:hidden}.hcLeCancel{min-height:41.6px;padding:0 18px;border:0;border-radius:999px;background:var(--tile);color:var(--text);font:600 14px/20px var(--font-tile);cursor:pointer}#app .hcSecDialog.hcSecConfirm{width:min(360px,100%);height:auto;gap:14px;padding:18px;border-radius:28px}#app .hcSecConfirm .hcSecConfirmBody{display:grid;gap:6px;padding:0}#app .hcSecConfirm .hcSecConfirmBody .activityTitle{font:500 18px/1.2 var(--font-tile);font-style:normal;letter-spacing:-.01em;text-box:none}#app .hcSecConfirm .hcSecConfirmBody p{margin:0;color:var(--muted);font:400 14px/20px var(--font)}#app .hcSecConfirm .hcLeFoot{display:grid;grid-template-columns:1fr 1fr;gap:10px;padding:0}#app .hcSecConfirm .hcLeFoot>button{width:100%;min-width:0;min-height:46px;border-radius:16px!important}#app .hcSecHold{position:relative;overflow:hidden;min-width:150px;min-height:41.6px;padding:0 18px;border:0;background:color-mix(in srgb,#d32f2f 16%,var(--card));color:#b71c1c;font:600 14px/20px var(--font-tile);cursor:pointer;user-select:none;-webkit-user-select:none;touch-action:none}.hcSecHoldFill{position:absolute;inset:0 auto 0 0;width:0;background:#d32f2f;pointer-events:none}.hcSecHoldLabel{position:relative;z-index:1}.hcSecHold.holding .hcSecHoldLabel{color:#fff}.tfFxSpace{display:grid;gap:16px;padding:2px 0 6px}.tfFxGroup .tfMoreGroupName{margin:0 0 8px 2px}.tfFxGrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(96px,1fr));gap:10px}.tfFx{display:flex;flex-direction:column;justify-content:space-between;align-items:flex-start;gap:8px;aspect-ratio:1;min-width:0;min-height:0;padding:12px;border:0;border-radius:var(--r-inner);background:var(--tile);color:var(--text);text-align:left;cursor:pointer;transition:background .15s ease,color .15s ease,transform .18s cubic-bezier(.34,1.46,.64,1)}.tfFx:active{transform:scale(.96)}.tfFx:focus-visible{outline:none;box-shadow:inset 0 0 0 2px var(--color-border-focus,var(--primary))}.tfFx .tfIcon{background:var(--hc-icon);color:var(--hc-icon-ink)}.tfFxName{display:-webkit-box;width:100%;overflow:hidden;font:600 13px/17px var(--font-tile);-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow-wrap:anywhere}.tfFx[aria-pressed=true]{background:var(--text);color:var(--card)}@media (prefers-reduced-motion:reduce){.tfFx{transition:none}.tfFx:active{transform:none}}.tfMoreDots.tfMorePageIcons{position:relative}.tfMorePageIcons>.rubberIndicator{top:3px;left:3px;height:calc(100% - 6px);border-radius:16px;background:var(--text);box-shadow:none}.tfMoreDots.tfMorePageIcons button{position:relative;z-index:1}.tfMoreDots.tfMorePageIcons button[aria-selected=true]{background:transparent}`, t0 = `.wb{container:wb-bento/inline-size;display:block;color:var(--text);font-family:var(--font);-webkit-font-smoothing:antialiased}.wbBento{box-sizing:content-box;display:flex;flex-wrap:wrap;align-items:flex-start;justify-content:center;gap:16px;max-width:1056px;margin:0 auto;padding:10px}.wbItem{container:wb-card/inline-size;min-width:0}.wbItem[hidden]{display:none!important}.wbItem[data-size=wide]{width:520px;align-self:stretch;display:flex;flex-direction:column}.wbItem[data-size=wide]>*{flex:1}.wbItem[data-size=wide]>.wbWeather{flex:none}.wbItem[data-size=tile]{width:252px}.wbItem[data-size=double]{width:520px}@container wb-bento (width < 652px){.wbBento{gap:10px;padding:10px}.wbItem:is([data-size=wide],[data-size=double]){width:100%}.wbItem[data-size=tile]{width:calc(50% - 5px)}}.wbCard{position:relative;display:block;box-sizing:border-box;border:0;border-radius:var(--r-card);background:var(--card);color:var(--text);font-family:var(--font);box-shadow:inset 0 0 0 .2px var(--line),inset 0 -.4px 0 var(--line);transition:all .3s ease-out}.wbCard.wbHc{display:flex;flex-direction:column;gap:10px;padding:14px var(--inset) var(--inset);box-shadow:var(--hc-hair-all)}.wbHeader{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:28px;padding:0 18px}.wbTitle{margin:0;font:500 18px/1.2 var(--font-tile);letter-spacing:-.18px;color:var(--text);white-space:nowrap}.wbIcon{display:block;flex:none;width:var(--wb-icon,24px);height:var(--wb-icon,24px);fill:currentColor;pointer-events:none}.wbTile{display:flex;align-items:center;gap:12px;min-width:0;min-height:var(--tile-min);box-sizing:border-box;padding:var(--inset);border:0;border-radius:var(--r-tile);background:transparent;color:inherit;font:inherit;text-align:start}.wb button.wbTile{border-radius:var(--r-tile)!important;cursor:pointer;transition:background-color .15s ease,box-shadow .15s ease}.wb button.wbTile:hover{background:var(--tile);box-shadow:inset 0 0 0 .2px var(--line),inset 0 -.4px 0 var(--line)}.wb button.wbTile:focus-visible{outline:2px solid var(--primary)!important;outline-offset:2px!important}.wbChip{flex:none;display:grid;place-items:center;width:var(--chip-size);height:var(--chip-size);border-radius:var(--r-inner);background:var(--primary);color:var(--hc-on-accent);--wb-icon:24px}.wbChip.wbPlain{background:var(--icon-bg);color:var(--text)}.wbText{display:flex;flex-direction:column;justify-content:center;flex:1;min-width:0;align-self:stretch;overflow:hidden;white-space:nowrap}.wbName{font:600 14px/20px var(--font-tile);overflow:hidden;text-overflow:ellipsis}.wbSub{font:400 16px/1.15 var(--font);letter-spacing:-.32px;overflow:hidden;text-overflow:ellipsis}.wbCard.wbSquare{display:flex;flex-direction:column;gap:14px;aspect-ratio:1;--wb-k:1;box-sizing:border-box;padding:18px;border-radius:28px;overflow:hidden}.wbHead{display:flex;align-items:flex-start;gap:12px;min-width:0}.wbSquare .wbChip{width:40px;height:40px;border-radius:16px}.wbSquare .wbName{font-size:14px;line-height:1.4}.wbSquare .wbSub{font-size:16px}.wbVisual{position:relative;flex:1;min-height:0;display:flex;flex-direction:column;justify-content:center;gap:10px}.wbCard.wbSquare.wbDouble{aspect-ratio:520/252;--wb-k:.4846;border-radius:34px}.wbVisual>svg{display:block;width:100%;height:100%;min-height:0}.wbVisual svg text{font-family:var(--font-tile)}.wbValue{display:flex;align-items:flex-start;gap:2px;white-space:nowrap}.wbValue .wbNum{font:500 clamp(30px,calc(17.5cqw * var(--wb-k,1)),44px)/1 var(--font-tile);letter-spacing:-.02em;font-variant-numeric:tabular-nums}.wbValue .wbUnitV{font:300 clamp(13px,calc(7.1cqw * var(--wb-k,1)),18px)/1.25 var(--font-tile);color:var(--muted)}.wbScaleNote{display:flex;justify-content:space-between;color:var(--muted);font:400 clamp(10px,calc(4.4cqw * var(--wb-k,1)),12px)/1.3 var(--font)}.wbCard.wbSquare.wbHasBackdrop{position:relative;isolation:isolate}.wbBackdrop{position:absolute;top:0;right:0;bottom:0;left:0;z-index:0;overflow:hidden;border-radius:inherit;pointer-events:none}.wbBackdrop~*{position:relative;z-index:1}.wbGraph{position:relative;display:flex;flex-direction:column;justify-content:center;height:120px;box-sizing:border-box;padding:12px 16px;border-radius:10px 10px 18px 18px;background:var(--tile);overflow:hidden;--wb-scale-edge:var(--tile)}.wbChart{display:block;width:100%;height:100%;overflow:visible}.wbChart .wbLine{fill:none;stroke:var(--primary);stroke-width:1;stroke-linecap:round;stroke-linejoin:round}.wbChart .wbArea{fill:var(--primary);fill-opacity:.14}.wbChart .mvGrid{stroke:var(--divider,rgba(127,127,127,.25));stroke-width:1;vector-effect:non-scaling-stroke}.wbChart .wbBar{fill:var(--muted);opacity:.45}.wbChart .wbBar.wbNowBar{fill:var(--primary);opacity:1}.wbChart .wbGuide{stroke:var(--muted);stroke-width:1;stroke-dasharray:2 4}.wbChart text{fill:var(--muted);font:400 11px var(--font)}.wbGraphNote{display:flex;justify-content:space-between;gap:8px;color:var(--muted);font:400 12px/1.4 var(--font)}.wbDayChart{flex:1;min-height:0;display:grid;grid-template-columns:38px minmax(0,1fr);grid-template-rows:24px minmax(0,1fr) 22px;grid-template-areas:". sun" "y plot" ". x";column-gap:8px;color:var(--muted);font:400 11px/14px var(--font);font-variant-numeric:tabular-nums}.wbDcSun,.wbDcX,.wbDcY,.wbDcPlot{position:relative;min-width:0}.wbDcSun{grid-area:sun}.wbDcY{grid-area:y}.wbDcPlot{grid-area:plot}.wbDcX{grid-area:x}.wbDcSunMark,.wbDcX span{position:absolute;bottom:0;transform:translate(-50%);white-space:nowrap}.wbDcSunMark{display:flex;align-items:center;gap:2px;bottom:4px;--wb-icon:14px}.wbDcSunMark .wbIcon{fill:#fea916}.wbDcX span{top:4px;bottom:auto}.wbDcY span{position:absolute;right:0;transform:translateY(-50%);white-space:nowrap}.wbDcPlot svg{position:absolute;top:0;right:0;bottom:0;left:0;width:100%;height:100%;overflow:visible}.wbDcNight{fill:var(--page);opacity:.6}.wbDcGrid{stroke:var(--line);stroke-width:1}.wbDcSunLine{stroke:#fea916;stroke-width:1;stroke-dasharray:2 4;opacity:.7}.wbDcNow{stroke:var(--text);stroke-width:1;opacity:.4}.wbDcLine,.wbDcPast{fill:none;stroke:var(--primary);stroke-width:2.5;stroke-linecap:round;stroke-linejoin:round}.wbDcPast{stroke:var(--muted);stroke-width:2}.wbDcArea{fill:var(--primary);opacity:.14}.wbDcBar{position:absolute;bottom:0;min-height:3px;border-radius:4px 4px 1px 1px;background:var(--primary)}.wbDcDot{position:absolute;width:10px;height:10px;margin:-5px 0 0 -5px;border-radius:50%;background:var(--primary);box-shadow:0 0 0 2px var(--card)}.wbDcPeak{position:absolute;transform:translate(-50%,calc(-100% - 6px));color:var(--text);font-weight:500;white-space:nowrap}.wbDcNote{position:absolute;top:0;right:0;bottom:0;left:0;display:grid;place-items:center;padding:0 8px;text-align:center;color:var(--muted);font:400 13px/1.4 var(--font)}.wbOpen{flex:1;display:flex;flex-direction:column;gap:10px;padding:var(--inset);border-radius:28px;background:var(--tile);box-shadow:inset 0 0 0 .4px var(--hc-open-edge)}.wbOpenHead{display:flex;align-items:center;gap:12px}.wbBack{flex:none;display:grid;place-items:center;width:34px;height:34px;padding:0;border:0;border-radius:var(--r-fine);background:transparent;color:var(--text);cursor:pointer;--wb-icon:24px}.wb button.wbBack{border-radius:var(--r-fine)!important}.wbBack:hover{background:var(--hover)}.wbOpen .wbGraph{flex:1;height:auto;min-height:152.2px;background:var(--card);--wb-scale-edge:var(--tile)}.wbSegments{display:inline-flex;gap:0;padding:4px;border-radius:var(--r-inner);background:var(--page)}.wbSegments button{padding:4px 12px;border:0;border-radius:var(--r-fine);background:transparent;color:var(--muted);font:600 14px/20px var(--font-tile);cursor:pointer}.wb .wbSegments button{border-radius:var(--r-fine)!important;font-family:var(--font-tile)!important}.wbSegments button[aria-pressed=true]{background:var(--tile);color:var(--text)}.wbWx{position:relative;display:block;flex:none;width:40px;height:40px;border-radius:var(--r-inner);background:var(--icon-bg);overflow:hidden}.wbWx>svg,.wbWx>canvas{display:block;width:100%;height:100%}.wbWx>canvas{image-rendering:pixelated}.wbWx.wbS60{width:60px;height:60px;border-radius:20px}.wbWx.wbS90{width:90px;height:90px;border-radius:28px}.wb[data-style=smooth] :is(.wbWx,.wbSky):after{content:"";position:absolute;top:0;right:0;bottom:0;left:0;z-index:1;border-radius:inherit;pointer-events:none;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n' color-interpolation-filters='sRGB'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='1.3 0 0 0 -.15 1.3 0 0 0 -.15 1.3 0 0 0 -.15 0 0 0 0 1'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");background-size:140px 140px;mix-blend-mode:overlay;opacity:.3}.wbBaseRows{display:flex;flex-direction:column;gap:4px;width:100%}.wbBaseRow{display:flex;justify-content:space-between;gap:12px;color:var(--muted);font:400 14px/20px var(--font)}.wbBaseRow>span:last-child{color:var(--text);white-space:nowrap}.wbBaseRow>span:first-child{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.wbRadar{position:relative;flex:1;align-self:stretch;min-height:80px;border-radius:var(--r-inner);overflow:hidden;background-color:var(--tile);background-image:linear-gradient(color-mix(in srgb,var(--text) 7%,transparent) 1px,transparent 1px),linear-gradient(90deg,color-mix(in srgb,var(--text) 7%,transparent) 1px,transparent 1px);background-size:24px 24px;background-position:center}.wbRadarRing{position:absolute;left:50%;top:50%;width:64%;aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;box-shadow:0 0 0 1px color-mix(in srgb,var(--text) 20%,transparent)}.wbRadarRing:after{content:"";position:absolute;top:25%;right:25%;bottom:25%;left:25%;border-radius:50%;box-shadow:0 0 0 1px color-mix(in srgb,var(--text) 14%,transparent)}.wbRadarHome{position:absolute;left:50%;top:50%;width:10px;height:10px;margin:-5px 0 0 -5px;border-radius:50%;background:var(--primary);box-shadow:0 0 0 3px var(--tile)}.wbRadarMap,.wbRadarCam{background-image:none}.wbRadarLayer{position:absolute;top:0;right:0;bottom:0;left:0;overflow:hidden}.wbRadarLayer img{position:absolute;width:256px;height:256px;max-width:none;pointer-events:none}.wbRadarLayer[hidden]{display:none}.wbRadarRain{opacity:.85}.wbRadarMap .wbRadarHome{z-index:2}.wbRadarTime,.wbRadarCredit{position:absolute;z-index:2;white-space:nowrap}.wbRadarTime{left:8px;bottom:6px;padding:1px 6px;border-radius:8px;background:color-mix(in srgb,var(--tile) 78%,transparent);color:var(--text);font:600 11px/16px var(--font-tile)}.wbRadarTime:empty{display:none}.wbRadarCredit{right:6px;top:4px;max-width:calc(100% - 12px);overflow:hidden;text-overflow:ellipsis;color:var(--muted);font:400 9px/12px var(--font)}.wbRadarNote{position:absolute;top:0;right:0;bottom:0;left:0;z-index:2;display:grid;place-items:center;padding:0 12px;text-align:center;color:var(--muted);font:400 13px/1.4 var(--font)}.wbRadarCam img{position:absolute;top:0;right:0;bottom:0;left:0;width:100%;height:100%;object-fit:cover}.wbWx.wbLineIcon{display:grid;place-items:center;background:var(--tile);color:var(--text)}.wbWx.wbLineIcon>svg{width:64%;height:64%}.wbWx.wbClear,.wbWx.wbPartly{background:var(--wx-clear)}.wbWx.wbCloudy{background:var(--wx-cloudy)}.wbWx.wbRain,.wbWx.wbSnow{background:#969696}.wbWx.wbNight{background:var(--wx-night)}.wbWx .wbBright{fill:var(--wx-cloud-bright)}.wbWx .wbCloudLight{fill:var(--wx-cloudy)}.wbWx .wbAccent{fill:var(--primary)}.wbWx :is(.wbSunDisc,.wbMoonPath,.wbBright,.wbCloudLight,.wbDrop,.wbFlake,.wbTwinkle){transform-box:fill-box;transform-origin:center}.wbMotion .wbWx .wbSunDisc{animation:wxBreathe 3.6s ease-in-out infinite}.wbMotion .wbWx .wbMoonPath{animation:wxBob 5.2s ease-in-out infinite}.wbMotion .wbWx :is(.wbBright,.wbCloudLight){animation:wxDrift 6.4s ease-in-out infinite}.wbMotion .wbWx .wbDrop{animation:wxFall .95s linear infinite}.wbMotion .wbWx .wbFlake{animation:wxSnow 3.2s linear infinite}.wbMotion .wbWx .wbTwinkle{animation:wxTwinkle 2.4s ease-in-out infinite}.wbCard.wbWeather{position:relative;display:flex;flex-direction:column;gap:12px;padding:18px}.wbClosed{display:contents}.wbWeather.wbIsOpen .wbClosed{visibility:hidden}.wbWeather .wbOpen{position:absolute;top:10px;right:10px;bottom:10px;left:10px;min-height:0}.wbWeather .wbOpen .wbGraph{min-height:0;padding:14px 16px 12px 12px}.wbDayTabs{display:flex}.wbNow{display:flex;align-items:flex-start;justify-content:space-between;gap:16px}.wbCurrent{display:flex;align-items:flex-start;gap:16px;min-width:0}.wb button.wbOpenPage{padding:0;border:0;border-radius:var(--r-tile)!important;background:none;color:inherit;font:inherit;text-align:start;cursor:pointer}.wb button.wbOpenPage:focus-visible{outline:2px solid var(--primary)!important;outline-offset:4px!important}.wbTempBlock{display:flex;flex-direction:column;gap:4px;min-width:0}.wbTemp{display:flex;align-items:flex-start;gap:2px;white-space:nowrap}.wbDeg{font:500 64px/1 var(--font-tile);letter-spacing:-1.28px}.wbUnit,.wbRange{font:300 24px/1.25 var(--font-tile);white-space:nowrap}.wbPlace{color:var(--muted);font:600 14px/20px var(--font-tile);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.wbCondition{flex:none;align-self:stretch;display:flex;flex-direction:column;justify-content:space-between;padding:10px 16px;border-radius:var(--r-tile);background:var(--tile)}.wbCondName{font:400 18px/1.2 var(--font);letter-spacing:-.18px;white-space:nowrap}.wbColumns{display:flex;height:185px;border-radius:28px;overflow:hidden}.wbColumn{flex:1 0 0;min-width:0;display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:16px 0;border:0;border-radius:var(--r-tile);background:var(--tile);color:var(--text);font:inherit;cursor:pointer}.wb button.wbColumn{border-radius:var(--r-tile)!important}.wbColumn:hover{background:var(--hover);box-shadow:inset 0 0 0 .4px var(--line)}.wb button.wbColumn:focus-visible{outline:2px solid var(--primary)!important;outline-offset:-2px!important}.wbDay{font:400 14px/1.4 var(--font);white-space:nowrap}.wbTemps{display:flex;flex-direction:column;align-items:center;gap:8px}.wbHi{font:400 18px/20px var(--font-tile)}.wbLo{color:var(--muted);font:400 18px/1.2 var(--font);letter-spacing:-.18px}.wbAsNow{display:none}.wbHalves{display:none;grid-template-columns:repeat(2,minmax(0,1fr))}.wbNextHours{display:none;justify-content:space-between;align-items:center;gap:8px;min-width:0}.wbHour{display:flex;flex-direction:column;align-items:center;gap:8px;min-width:0}.wbHourTime{color:var(--muted);font:400 14px/20px var(--font);white-space:nowrap}.wbHourTemp{font:400 18px/20px var(--font-tile);white-space:nowrap}.wbHour .wbWx.wbS40{width:40px;height:40px;border-radius:16px}.wbSummary{position:relative;flex:1 1 0;min-height:0;margin-top:-12px;container:wbsum/size}.wbSummaryText{position:absolute;top:12px;left:0;right:0;margin:0;color:var(--text);font:400 16px/22px var(--font);display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden}@container wbsum (height < 56px){.wbSummaryText{-webkit-line-clamp:1}}@container wbsum (height < 34px){.wbSummaryText{display:none}}@container wb-card (width < 480px){.wbColumn .wbWx.wbS60{width:48px;height:48px;border-radius:16px}}@container wb-card (width < 400px){.wbCard.wbWeather{gap:16px;padding:18px 18px 10px}.wbWeather .wbWx.wbS90{width:60px;height:60px;border-radius:20px}.wbDeg{font-size:46px;letter-spacing:-.92px}.wbRange{font-size:20px}.wbCondition{align-self:flex-start;gap:0;border-radius:28px}.wbColumn .wbWx.wbS60{width:40px;height:40px;border-radius:14px}.wbWeather .wbDcX .wbMinor{display:none}}@container wb-card (width < 280px){.wbHalves{grid-template-columns:1fr}}.wbCard.wbHourly{flex:1}.wbTabs{padding:0 18px}.wbStripScroll{flex:1;min-height:160px;display:flex;overflow-x:auto;overflow-y:hidden;scrollbar-width:none;border-radius:var(--r-tile);-webkit-user-select:none;user-select:none}.wbStripScroll::-webkit-scrollbar{display:none}.wbStripScroll.wbDragging{cursor:grabbing}.wbStrip{flex:none;display:flex;flex-direction:column;gap:8px;min-width:100%;box-sizing:border-box;padding:0 10px}.wbRow{position:relative;flex:none}.wbTimes{height:20px}.wbValues{height:44px}.wbMark{position:absolute;top:0;display:flex;flex-direction:column;align-items:center;transform:translate(-50%);white-space:nowrap}.wbMark.wbFirst{align-items:flex-start;transform:none}.wbTimes .wbMark{font:400 14px/20px var(--font);font-variant-numeric:tabular-nums}.wbTimes .wbMark.wbFirst{font:600 14px/20px var(--font-tile)}.wbSky{position:relative;flex:1;min-height:72px;border-radius:var(--r-inner);overflow:hidden}.wbStripScroll.wbPaged{container-type:inline-size;scroll-snap-type:x mandatory;overscroll-behavior-x:contain}.wbStripScroll.wbPaged.wbHeld{scroll-snap-type:none}.wbPaged .wbStrip{position:relative;min-width:0;padding:0}.wbSnap{position:absolute;top:0;width:1px;height:1px;scroll-snap-align:start;pointer-events:none}.wbMark.wbLast{align-items:flex-end;transform:translate(-100%)}.wbPaged .wbTimes .wbMark.wbFirst{font:400 14px/20px var(--font)}.wbPaged .wbTimes .wbMark.wbNowMark{font:600 14px/20px var(--font-tile)}.wbSky .wbPast{position:absolute;top:0;bottom:0;left:0;background:var(--card);opacity:.45;pointer-events:none}.wbSky .wbNowLine{position:absolute;top:0;bottom:0;width:2px;margin-left:-1px;background:var(--text);opacity:.55;pointer-events:none}.wbSky.wbLineSky{background:var(--tile);color:var(--text)}.wbLineArt{position:absolute;top:0;right:0;bottom:0;left:0;width:100%;height:100%;overflow:visible}.wbLineArt .wbLineArc{fill:none;stroke:var(--text);stroke-width:1.5;stroke-linejoin:round;vector-effect:non-scaling-stroke;opacity:.7}.wbLineArt .wbLineHorizon{stroke:var(--text);stroke-width:1;vector-effect:non-scaling-stroke;opacity:.35}.wbLineArt .wbLineNight{fill:var(--text);opacity:.07}.wbLineArt .wbLineEdge{stroke:var(--text);stroke-width:1;vector-effect:non-scaling-stroke;opacity:.3}.wbLineTime{position:absolute;top:calc(80% + 4px);transform:translate(-50%);color:var(--muted);font:400 11px/14px var(--font);font-variant-numeric:tabular-nums;white-space:nowrap;pointer-events:none}.wbLineNow{position:absolute;width:26px;height:26px;transform:translate(-50%,-50%);border-radius:50%;background:var(--tile);pointer-events:none}.wbLineNow>svg,.wbLineGlyph>svg{display:block;width:100%;height:100%}.wbLineGlyph{position:absolute;top:calc(50% - 14px);width:28px;height:28px;transform:translate(-50%);pointer-events:none}.wbLineGlyph.wbFirst{transform:none}.wbLineGlyph.wbLast{transform:translate(-100%)}.wbSky .wbMidnight{position:absolute;top:0;bottom:0;width:0;border-left:1.5px dashed var(--text);opacity:.5;pointer-events:none}.wbDays{position:absolute;top:36px;left:0;z-index:1;display:flex;pointer-events:none}.wbDaySpan{flex:none;min-width:0}.wbDayName{position:sticky;left:8px;margin-left:8px;height:26px;min-height:0;padding:0 10px;border:0;background:color-mix(in srgb,var(--card) 82%,transparent);color:var(--text);font:600 13px/26px var(--font-tile);white-space:nowrap;cursor:pointer;pointer-events:auto}.wb .wbDayName{border-radius:13px!important;font-family:var(--font-tile)!important}.wbViews button{padding:2px 10px;font-size:13px}.wbBars .wbDayBars{flex:1 1 0;min-height:160px;display:flex;flex-direction:column;padding:0 18px;overflow-y:auto;overscroll-behavior:contain;scrollbar-width:thin}.wbBars.wbTabbed .wbDayBars{min-height:206px}.wbDayBar{flex:1 0 auto;display:grid;grid-template-columns:minmax(56px,auto) 40px 36px minmax(0,1fr) 36px;align-items:center;column-gap:12px;min-height:48px;box-shadow:inset 0 -.4px 0 var(--line)}.wbDayBar:last-child{box-shadow:none}.wbRangeDay{color:var(--text);font:600 14px/20px var(--font-tile);white-space:nowrap}.wbRangeLo{color:var(--muted);text-align:right;font:400 16px/20px var(--font);font-variant-numeric:tabular-nums}.wbRangeHi{color:var(--text);text-align:right;font:400 16px/20px var(--font-tile);font-variant-numeric:tabular-nums}.wbRangeTrack{position:relative;height:6px;border-radius:3px;background:var(--tile)}.wbRangeFill{position:absolute;top:0;right:0;bottom:0;left:0;border-radius:3px}.wbRangeNow{position:absolute;top:50%;width:10px;height:10px;margin:-5px 0 0 -5px;border-radius:50%;background:#fff;box-shadow:0 0 0 2px var(--card)}.wbSkyArt{position:absolute;top:0;height:100%}.wbSkyArt>canvas{display:block;width:100%;height:100%}.wbSkyArt>canvas.wbPixels{image-rendering:pixelated}.wbPrimaryV{font:400 18px/20px var(--font-tile);font-variant-numeric:tabular-nums}.wbSecondary{min-height:20px;color:var(--muted);font:400 15px/20px var(--font)}@container wb-card (width < 480px){.wbHourly :is(.wbHeader,.wbTabs){padding:0 8px}.wbBars .wbDayBars{padding:0 8px;min-height:380px}.wbBars.wbTabbed .wbDayBars{min-height:426px}.wbDayBar{column-gap:8px}.wbStripScroll{min-height:380px}}.wbSunSky{flex:1;min-height:0;display:flex;border-radius:16px;overflow:hidden;transition:background 1s ease}.wbSunSky svg{display:block;width:100%;height:100%;overflow:visible}.wbSunPath{fill:none;stroke:var(--wb-sun-line);stroke-opacity:.4;stroke-width:28.3}.wbHorizon{stroke:var(--wb-sun-line);stroke-opacity:.3;stroke-width:1}.wbSunTime{fill:var(--wb-sun-line);font-size:13px;font-weight:600;text-anchor:middle}.wbSunTime.wbNoon{dominant-baseline:central}.wbSunTile .wbZone{display:block}.wbSunZone{position:absolute;top:0;right:0;bottom:0;left:0;color:#fff;transition:background 1s ease}.wbSunTrack{position:absolute;top:0;right:0;bottom:0;left:0;width:100%;height:100%;display:block}.wbSunBand{fill:#fff;fill-opacity:.1}.wbSunBand.wbSunDay{fill-opacity:.14}.wbSunBand.wbSunDone{fill-opacity:.85}.wbSunDot{fill:#ffd84a}.wbSunDot.wbSunNight{fill:#9aa3c7}.wbSunCount{position:absolute;top:22px;right:22px;bottom:22px;left:22px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;padding-bottom:14px}.wbSunLeft{font:500 clamp(28px,calc(16cqw * var(--wb-k,1)),36px)/1.1 var(--font-tile);letter-spacing:-.02em;font-variant-numeric:tabular-nums;white-space:nowrap}.wbSunWord{font:400 13px/18px var(--font);opacity:.85}.wbSunAt{position:absolute;bottom:32px;font:500 12px/16px var(--font);opacity:.85;font-variant-numeric:tabular-nums}.wbSunRise{left:32px}.wbSunSet{right:32px}.wbMoonBox{flex:1;min-height:0;display:flex;justify-content:center}.wbMoonArt{display:block;flex:none;width:auto;height:100%;max-width:100%}.wbMoonCaption{gap:8px}.wbMoonCaption span:first-child{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.wbMoonCaption span:last-child{flex:none}.wbMaria{fill:#7d7d78}.wbCrater{fill:#00000017}.wbRays{stroke:#fff;stroke-width:1.2;stroke-linecap:round;opacity:.16}.wbBrightSpots{fill:#fff;opacity:.25}.wbBrightCenter{fill:#f6f6f2;opacity:.75}.wbMottle{opacity:.3;mix-blend-mode:multiply}.wbGrain{opacity:.12;mix-blend-mode:multiply}.wbMoonNight{fill:#0a0a0ebf}.wbWind .wbVisual>svg{overflow:visible}.wbTick{stroke:var(--muted);stroke-width:2.5;stroke-linecap:round}.wbTick.wbMajor{stroke:var(--text);stroke-width:3}.wbLetter{fill:var(--muted);font-size:15px;font-weight:600;text-anchor:middle;dominant-baseline:central}.wbLetter.wbNorth{fill:var(--text)}.wbMarker{fill:var(--primary)}.wbDisc{fill:var(--text)}.wbSpeed{fill:var(--card);font-size:34px;font-weight:500;letter-spacing:-.5px;text-anchor:middle;dominant-baseline:central}.wbSpeedUnit{fill:var(--card);font-size:12px;font-weight:600;text-anchor:middle;dominant-baseline:central;opacity:.7}.wbWater{position:absolute;left:0;right:0;bottom:0;transition:height 1.2s ease}.wbWater .wbBody{position:absolute;top:0;right:0;bottom:0;left:0;background:linear-gradient(180deg,#b2e5fc2e,#81d4fa52,#4fc3f76b 70%,#03a9f48c);-webkit-mask-image:linear-gradient(180deg,transparent,#000 26px);mask-image:linear-gradient(180deg,transparent,#000 26px)}.wbWater .wbMist{position:absolute;left:-10%;right:-10%;bottom:calc(100% - 26px);height:60px;background:radial-gradient(ellipse at 50% 100%,#b2e5fc4d,#b2e5fc00 70%);filter:blur(8px)}.wbWater .wbHaze{position:absolute;width:80%;height:45%;border-radius:50%;background:radial-gradient(closest-side,#ffffff38,#fff0);filter:blur(10px);animation:wbDrift 16s ease-in-out infinite alternate}.wbWater .wbHaze.wbOne{left:-15%;top:8%}.wbWater .wbHaze.wbTwo{right:-20%;top:40%;animation-duration:21s;animation-direction:alternate-reverse}@keyframes wbDrift{0%{transform:translate(-12%)}to{transform:translate(18%)}}.wbWaterValue{flex:1;display:flex;align-items:flex-end}.wbSea{position:relative;flex:1;min-height:0;border-radius:16px;overflow:hidden;--wb-sea-inset:clamp(8.88px,calc(4.76cqw * var(--wb-k,1)),12px)}.wbSeaArt{position:absolute;top:0;right:0;bottom:0;left:0;display:block;width:100%;height:100%;image-rendering:pixelated}.wbSeaFact{position:absolute;top:clamp(7px,calc(3.97cqw * var(--wb-k,1)),10px);inset-inline:var(--wb-sea-inset);color:#26221e;font:600 clamp(9.44px,calc(5.47cqw * var(--wb-k,1)),13.78px)/1.23 var(--font-tile)}.wbSeaValue{position:absolute;bottom:var(--wb-sea-inset);inset-inline-start:var(--wb-sea-inset);color:#fff;text-shadow:0 0 2px rgba(0,0,0,.6),0 1px 3px rgba(0,0,0,.5)}.wbSeaValue .wbUnitV{color:inherit}.wbVu{display:block;width:100%;height:100%;min-height:0;overflow:visible}.wbVuZone{fill:none;stroke-width:12.3;stroke-linecap:butt}.wbVuTick{stroke:var(--muted);stroke-width:.95;stroke-linecap:round}.wbVuTick.wbMajor{stroke:var(--text);stroke-width:1.9}.wbVisual svg text.wbVuLabel{fill:var(--muted);font-family:"Alfarn",var(--font-tile);font-size:18.9px;font-weight:600;letter-spacing:.08em;text-anchor:middle;dominant-baseline:central}.wbVuNeedle{transform-box:view-box;transform-origin:100px 130px;transform:rotate(var(--wb-angle));animation:wbSwing 1.4s cubic-bezier(.3,1.6,.5,1);transition:transform 1s cubic-bezier(.3,1.6,.5,1)}.wbVuNeedle line{stroke:#e0574d;stroke-width:2;stroke-linecap:round}@keyframes wbSwing{0%{transform:rotate(-48deg)}}.wbVuHousing{fill:var(--tile)}.wbVuValue{fill:var(--text);font-size:30.2px;font-weight:600;text-anchor:middle;dominant-baseline:central}@media (prefers-reduced-motion:reduce){.wbWater .wbHaze,.wbVuNeedle{animation:none}}.wbTapeRow{flex:1;min-height:0;display:flex;align-items:stretch;gap:8px}.wbTapeValue{flex:1;display:flex;flex-direction:column;justify-content:center;min-width:0}.wbTapeUnit{color:var(--muted);font:300 clamp(13px,7.1cqw,18px)/1.25 var(--font-tile)}.wbTape{flex:none;width:40%;height:100%}.wbTapeTick{stroke:var(--text);stroke-width:2;stroke-linecap:round}.wbTapeLabel{fill:var(--text);font-size:15px;dominant-baseline:central}.wbTapeEnd{fill:var(--muted);font-size:14px;font-weight:600;text-anchor:middle;dominant-baseline:central}.wbTapeMarker{stroke:#e0574d;stroke-width:4;stroke-linecap:round}.wbCompare{flex:1;min-height:0;display:grid;grid-template-columns:minmax(0,1fr) calc(50% - 28px * var(--wb-k));grid-template-rows:minmax(0,1fr);gap:16px;align-items:stretch}.wbCompareText{display:flex;flex-direction:column;justify-content:flex-end;gap:4px;min-width:0}.wbCompareNumber{font:500 calc(26.4cqw * var(--wb-k)) / 1 var(--font-tile);letter-spacing:-.02em;white-space:nowrap}.wbCompareWords{color:var(--muted);font:300 clamp(14px,calc(7.1cqw * var(--wb-k)),18px) / 1.25 var(--font-tile)}.wbCompareTemps{margin-top:6px;font:400 clamp(12px,calc(5.6cqw * var(--wb-k)),14px) / 1.4 var(--font)}.wbTrend{position:relative;width:100%;height:100%;min-height:0}.wbTrendPlot{position:absolute;top:22px;right:0;bottom:24px;left:0}.wbTrendPlot svg{position:absolute;top:0;right:0;bottom:0;left:0;width:100%;height:100%;overflow:visible}.wbTrendLine{fill:none;stroke:var(--text);stroke-width:2;stroke-linejoin:round;stroke-linecap:round;opacity:.8}.wbTrendDot{position:absolute;width:7px;height:7px;margin:-3.5px 0 0 -3.5px;border-radius:50%;background:var(--card);box-shadow:0 0 0 2px var(--text)}.wbTrendDot.wbToday{width:11px;height:11px;margin:-5.5px 0 0 -5.5px;background:var(--primary);box-shadow:0 0 0 3px var(--card)}.wbAvgValue{position:absolute;transform:translate(-50%,calc(-100% - 8px));color:var(--muted);font:400 10px/1 var(--font-tile);white-space:nowrap}.wbAvgValue.wbToday{color:var(--text);font-size:12px;font-weight:600}.wbTrendAvg{position:absolute;right:0;transform:translateY(4px);color:var(--muted);font:400 10px/1 var(--font-tile)}.wbTrendDays{position:absolute;left:0;right:0;bottom:0;height:16px}.wbAvgDay{position:absolute;bottom:0;transform:translate(-50%);color:var(--muted);font:400 11px/16px var(--font-tile)}.wbAvgDay.wbToday{color:var(--text);font-weight:600}.wbAvgLine{stroke:var(--text);stroke-width:1;stroke-dasharray:3 4;opacity:.6}.wbCard.wbHc.wbAqOpen{padding:var(--inset);min-height:243px}.wbAqTiles{display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}@container wb-card (width < 280px){.wbAqTiles{grid-template-columns:1fr}}.wbAq .wbGraph{gap:10px}.wbScale{position:relative;height:4px;border-radius:9999px}.wbScale i{position:absolute;top:50%;box-sizing:content-box;width:10px;height:10px;border-radius:50%;background-color:var(--text);border:2px solid var(--wb-scale-edge);transform:translate(-50%,-50%)}.wbZoned{gap:14px}.wbZone{position:relative;flex:none;height:198px;display:flex;align-items:center;justify-content:center;border-radius:16px;overflow:hidden}.wbCallouts{display:none;flex-direction:column;gap:4px;margin-top:-6px}.wbCallout{display:flex;justify-content:space-between;gap:12px;color:var(--muted);font:400 14px/20px var(--font)}.wbCallout>span:first-child{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.wbCallout>span:last-child{flex:none;color:var(--text);white-space:nowrap}.wbZone>.wbSunSky{flex:1;align-self:stretch;border-radius:0}.wbZone>.wbMoonBox{flex:none;height:150px}.wbBase .wbZone{align-items:flex-end;justify-content:flex-start}.wbZone>.wbTapeRow{align-self:stretch;height:100%}.wbItem[data-xl] .wbCallouts{display:flex}.wbUv .wbZone{display:block}.wbUvArt{position:absolute;top:0;right:0;bottom:0;left:0;width:100%;height:100%;display:block}.wbUvBig{position:absolute;right:0;bottom:0;display:flex;flex-direction:column;align-items:flex-end}.wbUvNum{font:500 64px/.9 var(--font-tile);letter-spacing:-.03em;color:var(--text);font-variant-numeric:tabular-nums}.wbUvWord{margin-top:6px;font:400 14px/20px var(--font);color:var(--muted)}.wbAqSmile .wbZone{display:block}.wbAqFill{position:absolute;top:0;right:0;bottom:0;left:0;color:#fff}.wbAqFace{position:absolute;left:12px;top:12px;width:min(140px,calc(100% - 60px));height:auto;aspect-ratio:1;fill:none;stroke:currentColor;stroke-width:3.4;stroke-linecap:round;stroke-linejoin:round}.wbAqFace .wbAqEyes{stroke-width:5}.wbAqBig{position:absolute;right:14px;bottom:12px;display:flex;flex-direction:column;align-items:flex-end}.wbAqNum{font:500 56px/.9 var(--font-tile);letter-spacing:-.03em;font-variant-numeric:tabular-nums}.wbAqUnit{margin-top:4px;font:500 14px/20px var(--font)}.wbPollenAir{position:absolute;top:0;right:0;bottom:62px;left:0;overflow:hidden;pointer-events:none}.wbFloat{position:absolute;left:-12%;animation:wbFloat linear infinite}.wbBob{display:block;animation:wbBob ease-in-out infinite alternate}@keyframes wbFloat{0%{left:-12%}to{left:106%}}@keyframes wbBob{0%{transform:translateY(-6px) rotate(-14deg)}to{transform:translateY(8px) rotate(16deg)}}.wbFloat svg{display:block}.wbSeed svg{width:calc(20px * var(--s));height:calc(28px * var(--s))}.wbGrain svg{width:calc(10px * var(--s));height:calc(10px * var(--s))}.wbStem svg{width:calc(9px * var(--s));height:calc(26px * var(--s))}.wbSeed{color:var(--text);opacity:.7}.wbGrain{color:#e9c46a;opacity:.85}.wbStem{color:#a3b18a;opacity:.75}#app.light .wbGrain{color:#c99a1e}#app.light .wbStem{color:#7d8c5f}@media (prefers-reduced-motion:reduce){.wbFloat,.wbBob{animation:none}.wbFloat{left:var(--x)}}.wbPush{display:block;transition:transform .35s cubic-bezier(.2,.8,.3,1)}.wbCallout.wbAdvice>span:first-child{color:var(--text)}.wbCard.wbSquare.wbGraphCard{height:100%;min-height:0}.wbGraphCard .wbHead .wbBack{margin:-4px -6px 0 auto}.wbGraphCard .wbRangeBtn{align-self:flex-start;display:inline-flex;align-items:center;gap:6px;max-width:100%;height:32px;padding:0 8px 0 10px;border:0;border-radius:12px;background:var(--tile);box-shadow:var(--hc-hair-all);color:var(--text);font:600 12px/16px var(--font-tile);cursor:pointer}.wb button.wbRangeBtn{border-radius:12px!important}.wbRangeBtn>span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.wbRangeBtn .wbIcon{flex:none;width:16px;height:16px;fill:currentColor}.wbRangeBtn[aria-expanded=true]{background:var(--bright);color:var(--on-bright)}.wbItem:has(.wbRangePick){position:relative;z-index:30}.wbRangePick{position:absolute;top:116px;left:18px;z-index:30;display:flex;flex-direction:column;gap:12px;width:248px;box-sizing:border-box;padding:12px;border-radius:24px;background:var(--card);box-shadow:var(--hc-hair-all),0 18px 40px #00000059}.wbRangePick.wbPickRight{left:auto;right:18px}.wbRangePresets{display:flex;flex-direction:column;gap:2px}.wb .wbRangePreset{height:32px;padding:0 12px;border:0;border-radius:12px!important;background:transparent;color:var(--text);font:400 14px/20px var(--font);text-align:left;cursor:pointer}.wb .wbRangePreset:hover{background:var(--tile)}.wb .wbRangePreset[aria-pressed=true]{background:var(--bright);color:var(--on-bright);font-weight:600}.wbRangeDates{display:grid;grid-template-columns:1fr 1fr;gap:8px;padding-top:12px;box-shadow:inset 0 .4px 0 var(--line)}.wbRangeDates label{display:grid;gap:4px;min-width:0;color:var(--muted);font:400 12px/16px var(--font)}.wbRangeDates input{width:100%;min-width:0;height:32px;box-sizing:border-box;padding:0 6px;border:0;border-radius:12px;background:var(--tile);box-shadow:var(--hc-hair-all);color:var(--text);font:400 12px/16px var(--font);color-scheme:inherit}.wb .wbRangeApply{height:32px;padding:0 14px;border:0;border-radius:999px!important;background:var(--bright);color:var(--on-bright);font:600 12px/16px var(--font-tile);cursor:pointer}.wbGraphCard .wbGraph{flex:1;height:auto;min-height:0}.wb.wbPopup{position:fixed;top:0;right:0;bottom:0;left:0;z-index:180;display:grid;place-items:center;padding:16px;background:#00000073;overscroll-behavior:contain;container-type:normal}.wb.wbPopup[hidden]{display:none}.wbPopupBox{position:relative;width:520px;max-width:100%}.wbPopup .wbCard.wbSquare.wbGraphCard{height:auto;aspect-ratio:auto;box-shadow:var(--hc-hair-all)}.wbPopup .wbGraphCard .wbGraph{flex:none;height:auto}@media (max-width:620px){.wb.wbPopup{place-items:end stretch;padding:0}.wbPopupBox{width:100%}.wbPopup .wbCard.wbSquare.wbGraphCard{border-radius:28px 28px 0 0}}`, e0 = '#app .mvPv{position:relative;transform:perspective(var(--pv-persp)) rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg)) scale(var(--sc,1));transition:transform var(--pv-ret) var(--pv-ease)}#app .mvPv.mvMoving{transition:transform 70ms linear}#app .mvPv:after{content:"";position:absolute;top:0;right:0;bottom:0;left:0;border-radius:inherit;pointer-events:none;opacity:0;mix-blend-mode:soft-light;background:radial-gradient(circle at var(--mx,50%) var(--my,50%),rgba(255,255,255,var(--pv-shine)),transparent var(--pv-size));transition:opacity var(--pv-ret) ease}#app .mvPv.mvLit:after{opacity:1}#app .tfBar{--mv-c:var(--light-soft,var(--primary));transform-origin:center;transition:box-shadow var(--ab-out) var(--ab-ease),transform var(--ab-out) var(--ab-ease)}#app .tfBar.mvHover{box-shadow:0 0 var(--ab-blur) var(--ab-spread) color-mix(in srgb,var(--mv-c) var(--ab-str),transparent);transition-duration:var(--ab-in)}#app .tfBar.mvHold{box-shadow:0 0 var(--ab-blur2) var(--ab-spread2) color-mix(in srgb,var(--mv-c) var(--ab-str2),transparent);transform:var(--ab-grow);transition-duration:var(--ab-in)}#app :is(button.tfIcon,.tfBack,.tfEditChip,.tfTrayBtn,[data-wb=graph-close])>:is(svg,ha-icon,ha-state-icon,span){transition:scale var(--ih-dur) var(--ih-ease)}@media (hover:hover){#app :is(button.tfIcon,.tfBack,.tfEditChip,.tfTrayBtn,[data-wb=graph-close]):hover>:is(svg,ha-icon,ha-state-icon,span){scale:var(--ih-s)}#app :is(button.tfIcon,.tfBack,.tfEditChip,.tfTrayBtn,[data-wb=graph-close]):hover:before{opacity:1}}:where(#app button.tfIcon,#app .tfBack,#app .tfEditChip,#app .tfTrayBtn,#app [data-wb=graph-close]){position:relative}#app :is(button.tfIcon,.tfBack,.tfEditChip,.tfTrayBtn,[data-wb=graph-close]):before{content:"";position:absolute;top:0;right:0;bottom:0;left:0;border-radius:inherit;pointer-events:none;background:color-mix(in srgb,currentColor var(--ih-tint),transparent);opacity:0;transition:opacity var(--ih-dur) var(--ih-ease)}#app :is(button.tfIcon,.tfBack,.tfEditChip,.tfTrayBtn,[data-wb=graph-close]):active>:is(svg,ha-icon,ha-state-icon,span){scale:var(--ih-p)}#app .mvSegInd{position:absolute;z-index:0;pointer-events:none}#app .mvSegMoving>button{position:relative;z-index:1;background-color:transparent!important;box-shadow:none!important;transition:none!important}#app .tfMoreBackdrop{-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px)}#app .toast.tfToast{min-height:58px;box-sizing:border-box;padding:9px 18px 9px 9px;gap:14px;border-radius:29px;font-size:18px;line-height:1.2}#app .toast .mvTick{display:grid;place-items:center;flex:none;width:40px;height:40px;border-radius:var(--r-inner);background:var(--mv-ok);color:#fff}#app .toast .mvTick svg{width:26px;height:26px;fill:none;stroke:currentColor;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}#app .toast .mvToastText{font-weight:600}#app .toast .toastAction{font-size:16px;margin-left:2px}#app .mvGrid{stroke:var(--divider,rgba(127,127,127,.25));stroke-width:1;vector-effect:non-scaling-stroke}#app{--ol-l:68%;--mv-ok:#4cc38a}#app.light{--ol-l:48%;--mv-ok:#1f7a4d}#app .tfAreaPanel:has(>.mvEdge){isolation:isolate;position:relative}#app .tfRoomTile.tfBoardItem:has(>.mvEdge){isolation:isolate}#app .mvEdge,#app .mvEdgeFill{position:absolute;top:0;right:0;bottom:0;left:0;border-radius:inherit;pointer-events:none;transition:opacity var(--ol-in) ease-out}#app .mvEdgeFill{z-index:-1;background:hsl(var(--ol-h) 97% var(--ol-l));mix-blend-mode:soft-light;opacity:clamp(0,calc(var(--ol-fill) * (var(--edge-proximity,0) - var(--ol-csens)) / (100 - var(--ol-csens))),var(--ol-fill));-webkit-mask-image:conic-gradient(from var(--cursor-angle,45deg) at center,transparent 5%,black 15%,black 85%,transparent 95%);mask-image:conic-gradient(from var(--cursor-angle,45deg) at center,transparent 5%,black 15%,black 85%,transparent 95%)}#app .mvEdge{z-index:5}#app .mvEdge:before{content:"";position:absolute;top:0;right:0;bottom:0;left:0;border-radius:inherit;box-shadow:inset 0 0 0 .8px hsl(var(--ol-h) 97% var(--ol-l));opacity:clamp(0,calc(var(--ol-border) * (var(--edge-proximity,0) - var(--ol-csens)) / (100 - var(--ol-csens))),var(--ol-border));-webkit-mask-image:conic-gradient(from var(--cursor-angle,45deg) at center,black calc(var(--ol-cone) * 1%),transparent calc((var(--ol-cone) + 15) * 1%),transparent calc((100 - var(--ol-cone) - 15) * 1%),black calc((100 - var(--ol-cone)) * 1%));mask-image:conic-gradient(from var(--cursor-angle,45deg) at center,black calc(var(--ol-cone) * 1%),transparent calc((var(--ol-cone) + 15) * 1%),transparent calc((100 - var(--ol-cone) - 15) * 1%),black calc((100 - var(--ol-cone)) * 1%))}#app .mvEdge>i{position:absolute;top:-19.2px;right:-19.2px;bottom:-19.2px;left:-19.2px;border-radius:inherit;mix-blend-mode:plus-lighter;opacity:clamp(0,calc(var(--ol-glow) * (var(--edge-proximity,0) - var(--ol-esens)) / (100 - var(--ol-esens))),var(--ol-glow));-webkit-mask-image:conic-gradient(from var(--cursor-angle,45deg) at center,black 2.5%,transparent 10%,transparent 90%,black 97.5%);mask-image:conic-gradient(from var(--cursor-angle,45deg) at center,black 2.5%,transparent 10%,transparent 90%,black 97.5%)}#app .mvEdge>i:before{content:"";position:absolute;top:19.2px;right:19.2px;bottom:19.2px;left:19.2px;border-radius:inherit;--s:var(--ol-size);box-shadow:inset 0 0 0 .8px hsl(var(--ol-h) 97% var(--ol-l) / 60%),inset 0 0 calc(2.4px*var(--s)) 0 hsl(var(--ol-h) 97% var(--ol-l) / 40%),inset 0 0 calc(6.4px*var(--s)) 0 hsl(var(--ol-h) 97% var(--ol-l) / 30%),inset 0 0 calc(12.8px*var(--s)) 0 hsl(var(--ol-h) 97% var(--ol-l) / 20%),0 0 calc(2.4px*var(--s)) 0 hsl(var(--ol-h) 97% var(--ol-l) / 40%),0 0 calc(6.4px*var(--s)) 0 hsl(var(--ol-h) 97% var(--ol-l) / 30%),0 0 calc(12.8px*var(--s)) 0 hsl(var(--ol-h) 97% var(--ol-l) / 20%),0 0 calc(22.4px*var(--s)) calc(1.6px*var(--s)) hsl(var(--ol-h) 97% var(--ol-l) / 10%)}#app :not(.mvLitEdge)>:is(.mvEdge,.mvEdgeFill){opacity:0;transition:opacity var(--ol-out) ease-out}@media (prefers-reduced-motion:reduce){#app .mvPv{transform:none!important}#app .mvPv:after{display:none}#app .tfBar.mvHold{transform:none}#app :is(button.tfIcon,.tfBack,.tfEditChip,.tfTrayBtn,[data-wb=graph-close])>*{scale:none!important}}#app .tfBoardItem.mvDrag{scale:none}#app.tfEditing.tfBoardReady .tfBoardItem:not(.tfDragging){transition:left .42s cubic-bezier(.34,1.46,.64,1),top .42s cubic-bezier(.34,1.46,.64,1),height .42s cubic-bezier(.34,1.46,.64,1)}', a0 = `<main id="app"><div class="shell">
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
`, Bp = "homecore-theme", o0 = {
  home: '<path d="M3 10.5L12 3L21 10.5V21H3V10.5Z"/>',
  settings: '<path d="M21 4H14"/><path d="M10 4H3"/><path d="M21 12H12"/><path d="M8 12H3"/><path d="M21 20H16"/><path d="M12 20H3"/><path d="M14 2V6"/><path d="M8 10V14"/><path d="M16 18V22"/>',
  fullscreen: '<path d="M8 3H5C3.9 3 3 3.9 3 5V8"/><path d="M21 8V5C21 3.9 20.1 3 19 3H16"/><path d="M3 16V19C3 20.1 3.9 21 5 21H8"/><path d="M16 21H19C20.1 21 21 20.1 21 19V16"/>',
  back: '<path d="M15 18L9 12L15 6"/>'
}, n0 = (o) => '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">' + (o0[o] || "") + "</svg>", Pp = {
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
function r0(o, { setLight: n, fullscreenSupported: i, toggleFullscreen: l }) {
  const h = (Y) => o.getElementById(Y), b = h("app");
  o.querySelectorAll("[data-icon]").forEach((Y) => {
    Y.innerHTML = n0(Y.dataset.icon);
  });
  const m = { home: h("homeView"), settings: h("settingsView") }, v = h("homeNav"), A = h("settingsNav");
  function T(Y) {
    Object.entries(m).forEach(([J, j]) => j.classList.toggle("active", J === Y)), v.classList.toggle("active", Y === "home"), A.classList.toggle("active", Y === "settings");
  }
  v.addEventListener("click", () => T("home")), A.addEventListener("click", () => T("settings")), h("settingsBack").addEventListener("click", () => T("home"));
  function S(Y) {
    const J = Y === "light";
    o.querySelectorAll(".themeBtn").forEach((j) => j.classList.toggle("active", j.dataset.theme === Y)), b.classList.toggle("light", J), n(J);
  }
  S(Pp.get(Bp) === "light" ? "light" : "dark"), o.querySelectorAll(".themeBtn").forEach((Y) => Y.addEventListener("click", () => {
    S(Y.dataset.theme), Pp.set(Bp, Y.dataset.theme);
  }));
  const L = h("tvNav");
  i || (L.hidden = !0), L.addEventListener("click", () => l());
  let N;
  function k(Y) {
    const J = h("toast");
    J && (J.textContent = Y, J.classList.add("show"), clearTimeout(N), N = setTimeout(() => J.classList.remove("show"), 2600));
  }
  return { showView: T, toast: k };
}
const i0 = /* @__PURE__ */ new Set(["roaming", "test_area"]), s0 = {
  living_room: { climate: !0, cover: ["Curtains", "curtain", 62], temperature: 20.5, humidity: 44, motion: "Living room motion", plant: ["Monstera", 32, 4200, 21.4, 580] },
  kitchen: { temperature: 21.2, humidity: 48, door: "Back door", plant: ["Basil", 55, 900, 22.1, 910] },
  balcony: { solar: !0, door: "Balcony door", doorOpen: !0, valve: "Watering", valvePos: ["Garden valve", 40], plant: ["Tomatoes", 61, 18500, 14.2, 1240] },
  bedroom: { cover: ["Roller blind", "shade", 0], humidifier: !0, temperature: 18.9, humidity: 38, window: "Bedroom window", fan: ["Ceiling fan", 60] },
  office: { cover: ["Blinds", "blind", 60, 45], vacuum: !0, temperature: 21.8, humidity: 41, plant: ["Pothos", 47, 2600, 21.6, 640] },
  bathroom: { temperature: 22.4, humidity: 62, fan: ["Extractor fan"], waterHeater: !0, valvePos: ["Water valve", null] }
}, dr = { moisture: [40, 70], light: [1500, 6e4], temperature: [10, 32], fertility: [350, 2e3] }, Be = "made_up_", fo = (o) => {
  var n;
  return (n = String(o).split(".")[1]) == null ? void 0 : n.startsWith(Be);
}, ir = (o) => o.toLowerCase().replace(/[^a-z0-9]+/g, "_");
function Gc(o) {
  const n = o.getHours() + o.getMinutes() / 60, i = Math.max(0, Math.sin((n - 7) / 13 * Math.PI));
  return 2.4 * i * i;
}
function l0(o) {
  const n = new Date(o.getFullYear(), o.getMonth(), o.getDate());
  let i = 0;
  for (let l = +n; l < +o; l += 10 * 60 * 1e3) i += Gc(new Date(l)) / 6;
  return i;
}
function Rp(o = /* @__PURE__ */ new Date()) {
  const n = [];
  for (let i = 0; i <= 96; i++) {
    const l = +o - (96 - i) * 15 * 60 * 1e3;
    n.push([l, Gc(new Date(l))]);
  }
  return n;
}
function c0({ onChange: o }) {
  const n = {}, i = {}, l = (j, H, et, nt) => {
    n[j] = { entity_id: j, state: et, attributes: nt, last_changed: new Date(Date.now() - 18e6).toISOString() }, i[j] = H;
  }, h = (j, H, et) => {
    const nt = n[j], ht = H ?? nt.state;
    n[j] = { ...nt, state: ht, attributes: { ...nt.attributes, ...et }, last_changed: ht === nt.state ? nt.last_changed : (/* @__PURE__ */ new Date()).toISOString() };
  }, b = (j, H, et, nt) => l("binary_sensor." + Be + (j ? j + "_" : "") + ir(H), j, nt ? "on" : "off", { friendly_name: H, device_class: et });
  Object.entries(s0).forEach(([j, H]) => {
    if (H.temperature != null && l("sensor." + Be + j + "_temperature", j, String(H.temperature), { friendly_name: "Temperature", device_class: "temperature", state_class: "measurement", unit_of_measurement: "°C" }), H.humidity != null && l("sensor." + Be + j + "_humidity", j, String(H.humidity), { friendly_name: "Humidity", device_class: "humidity", state_class: "measurement", unit_of_measurement: "%" }), H.vacuum && l("vacuum." + Be + "robot", j, "docked", { friendly_name: "Robot vacuum", battery_level: 100, fan_speed: "standard", rooms: [] }), H.climate && l("climate." + Be + j, j, "heat", {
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
      const [et, nt] = H.fan;
      l("fan." + Be + j + "_" + ir(et), j, "on", nt != null ? { friendly_name: et, percentage: nt, percentage_step: 10, oscillating: !0, direction: "forward", supported_features: 55 } : { friendly_name: et, supported_features: 48 });
    }
    if (H.waterHeater && l("water_heater." + Be + j, j, "eco", { friendly_name: "Water heater", current_temperature: 55, temperature: 60, min_temp: 40, max_temp: 75, target_temp_step: 1, operation_mode: "eco", operation_list: ["off", "eco", "electric", "gas"], away_mode: "off" }), H.valvePos) {
      const [et, nt] = H.valvePos;
      l("valve." + Be + j + "_" + ir(et), j, nt == null || nt ? "open" : "closed", { friendly_name: et, device_class: "water", supported_features: 3 | (nt == null ? 0 : 12), ...nt == null ? {} : { current_position: nt } });
    }
    if (H.garage && l("cover." + Be + j + "_" + ir(H.garage), j, "closed", { friendly_name: H.garage, device_class: "garage", supported_features: 3 }), H.cover) {
      const [et, nt, ht, tt] = H.cover;
      l("cover." + Be + j + "_" + ir(et), j, ht ? "open" : "closed", { friendly_name: et, device_class: nt, current_position: ht, ...tt != null ? { current_tilt_position: tt } : {} });
    }
    if (H.humidifier && l("humidifier." + Be + j, j, "on", { friendly_name: "Humidifier", device_class: "humidifier", humidity: 45, current_humidity: H.humidity, action: "humidifying", mode: "normal", available_modes: ["normal", "eco", "sleep", "boost"], min_humidity: 30, max_humidity: 70 }), H.solar && (l("sensor." + Be + j + "_solar_power", j, "0", { friendly_name: "Solar now", device_class: "power", state_class: "measurement", unit_of_measurement: "kW" }), l("sensor." + Be + j + "_solar_today", j, "0", { friendly_name: "Solar today", device_class: "energy", state_class: "total_increasing", unit_of_measurement: "kWh" })), H.valve && l("valve." + Be + j + "_" + ir(H.valve), j, "closed", { friendly_name: H.valve, device_class: "water" }), H.door && b(j, H.door, "door", H.doorOpen), H.window && b(j, H.window, "window", !1), H.motion && b(j, H.motion, "motion", !1), H.plant) {
      const [et, nt, ht, tt, q] = H.plant, z = Be + ir(et), it = (Dt, dt, U, It, Z) => l("sensor." + z + "_" + Dt, j, String(U), { friendly_name: dt, device_class: Z, state_class: "measurement", unit_of_measurement: It, plant_low: U < dr[Dt][0], plant_high: U > dr[Dt][1], icon: { moisture: "mdi:water", light: "mdi:white-balance-sunny", temperature: "mdi:thermometer", fertility: "mdi:emoticon-poop" }[Dt] });
      it("moisture", "Moisture", nt, "%", "moisture"), it("light", "Light", ht, "lx", "illuminance"), it("temperature", "Temperature", tt, "°C", "temperature"), it("fertility", "Fertility", q, "µS/cm", "conductivity");
      const mt = Object.entries({ moisture: nt, light: ht, temperature: tt, fertility: q }).filter(([Dt, dt]) => dt < dr[Dt][0] || dt > dr[Dt][1]).map(([Dt, dt]) => Dt + (dt < dr[Dt][0] ? " low" : " high"));
      l("plant." + z, j, mt.length ? "problem" : "ok", { friendly_name: et, moisture: nt, brightness: ht, temperature: tt, conductivity: q, problem: mt.join(", ") || "none" });
    }
  }), l("alarm_control_panel." + Be + "house", null, "disarmed", { friendly_name: "Alarm", supported_features: 39, code_format: "number", code_arm_required: !1, changed_by: "Matt" }), b(null, "Front door", "door", !1), b(null, "Smoke alarm", "smoke", !1), l("sensor." + Be + "doorbell", null, "", { friendly_name: "Doorbell", device_class: "timestamp", rang: Date.now() - 47 * 60 * 1e3 });
  const m = {}, v = {};
  let A = null;
  function T() {
    const j = /* @__PURE__ */ new Date();
    Object.keys(n).forEach((H) => {
      H.endsWith("_solar_power") && (n[H] = { ...n[H], state: Gc(j).toFixed(2) }), H.endsWith("_solar_today") && (n[H] = { ...n[H], state: l0(j).toFixed(1) });
    });
  }
  T();
  let S = 0;
  function L() {
    let j = !1;
    const H = ++S % 10 === 0, et = (tt, q, z) => {
      h(tt, q, z), j = !0;
    };
    Object.entries(m).forEach(([tt, q]) => {
      const z = n[tt].attributes.current_position, it = z < q ? Math.min(q, z + 10) : Math.max(q, z - 10);
      it === q && delete m[tt], et(tt, it === q ? it === 0 ? "closed" : "open" : q > z ? "opening" : "closing", { current_position: it });
    }), Object.entries(v).forEach(([tt, q]) => {
      const z = n[tt].attributes.current_tilt_position, it = z < q ? Math.min(q, z + 25) : Math.max(q, z - 25);
      it === q && delete v[tt], et(tt, null, { current_tilt_position: it });
    }), Object.keys(n).filter((tt) => tt.startsWith("climate.")).forEach((tt) => {
      const q = n[tt], z = q.attributes, it = z.current_temperature, mt = (q.state === "heat" || q.state === "auto") && it < z.temperature - 0.05, Dt = (q.state === "cool" || q.state === "auto") && it > z.temperature + 0.05, dt = q.state === "off" ? "off" : mt ? "heating" : Dt ? "cooling" : "idle", U = H ? Math.round((it + (mt ? 0.1 : Dt ? -0.1 : 0)) * 10) / 10 : it;
      (U !== it || dt !== z.hvac_action) && et(tt, null, { current_temperature: U, hvac_action: dt });
    }), Object.keys(n).filter((tt) => tt.startsWith("humidifier.")).forEach((tt) => {
      const q = n[tt], z = q.attributes, it = z.current_humidity, mt = q.state === "on" && it < z.humidity, Dt = mt && H ? it + 1 : it, dt = q.state !== "on" ? "off" : mt ? "humidifying" : "idle";
      if (Dt !== it || dt !== z.action) {
        et(tt, null, { current_humidity: Dt, action: dt });
        const U = "sensor." + Be + i[tt] + "_humidity";
        n[U] && et(U, String(Dt));
      }
    });
    const nt = n["vacuum." + Be + "robot"], ht = nt.attributes;
    nt.state === "cleaning" && H && et(nt.entity_id, null, { battery_level: Math.max(5, ht.battery_level - 1) }), nt.state === "returning" && et(nt.entity_id, "docked", {}), nt.state === "docked" && ht.battery_level < 100 && et(nt.entity_id, null, { battery_level: Math.min(100, ht.battery_level + 2) }), A && Date.now() - A.at > 5e3 && (et("alarm_control_panel." + Be + "house", "armed_" + A.mode, {}), A = null), j && o();
  }
  const N = setInterval(L, 1e3), k = setInterval(() => {
    T(), o();
  }, 60 * 1e3);
  function Y(j, H, et) {
    const nt = et == null ? void 0 : et.entity_id;
    if (!n[nt]) return !1;
    const ht = n[nt], tt = ht.attributes, q = (z, it) => h(nt, z, it);
    if (j === "climate" && (H === "set_temperature" && et.temperature != null && q(null, { temperature: Math.max(tt.min_temp, Math.min(tt.max_temp, et.temperature)) }), H === "set_hvac_mode" && q(et.hvac_mode, et.hvac_mode === "off" ? { hvac_action: "off" } : {}), H === "toggle" && q(ht.state === "off" ? "heat" : "off", ht.state === "off" ? {} : { hvac_action: "off" }), H === "set_temperature" && et.target_temp_low != null && q(null, { target_temp_low: et.target_temp_low, target_temp_high: et.target_temp_high }), H === "set_fan_mode" && q(null, { fan_mode: et.fan_mode }), H === "set_swing_mode" && q(null, { swing_mode: et.swing_mode }), H === "set_preset_mode" && q(null, { preset_mode: et.preset_mode }), H === "set_humidity" && q(null, { humidity: Math.max(tt.min_humidity, Math.min(tt.max_humidity, et.humidity)) })), j === "fan" && (H === "set_percentage" && q(et.percentage > 0 ? "on" : "off", { percentage: et.percentage }), H === "oscillate" && q(null, { oscillating: et.oscillating }), H === "set_direction" && q(null, { direction: et.direction }), (H === "turn_on" || H === "turn_off" || H === "toggle") && q(H === "turn_on" || H === "toggle" && ht.state !== "on" ? "on" : "off")), j === "water_heater" && (H === "set_temperature" && q(null, { temperature: Math.max(tt.min_temp, Math.min(tt.max_temp, et.temperature)) }), H === "set_operation_mode" && q(et.operation_mode, { operation_mode: et.operation_mode }), H === "set_away_mode" && q(null, { away_mode: et.away_mode ? "on" : "off" }), H === "turn_on" || H === "turn_off" || H === "toggle")) {
      const z = H === "turn_on" || H === "toggle" && ht.state === "off";
      q(z ? "eco" : "off", { operation_mode: z ? "eco" : "off" });
    }
    if (j === "cover") {
      const z = H === "open_cover" ? 100 : H === "close_cover" ? 0 : H === "set_cover_position" ? et.position : H === "toggle" ? tt.current_position > 0 ? 0 : 100 : null;
      H === "stop_cover" && (delete m[nt], delete v[nt], q(tt.current_position === 0 ? "closed" : "open")), z != null && tt.current_position == null ? q(z > 0 ? "open" : "closed") : z != null && z !== tt.current_position && (m[nt] = z, q(z > tt.current_position ? "opening" : "closing"));
      const it = H === "open_cover_tilt" ? 100 : H === "close_cover_tilt" ? 0 : H === "set_cover_tilt_position" ? et.tilt_position : null;
      H === "stop_cover_tilt" && delete v[nt], it != null && tt.current_tilt_position != null && it !== tt.current_tilt_position && (v[nt] = it);
    }
    if (j === "humidifier" && (H === "set_humidity" && q(null, { humidity: Math.max(tt.min_humidity, Math.min(tt.max_humidity, et.humidity)) }), H === "set_mode" && q(null, { mode: et.mode }), H === "turn_on" || H === "turn_off" || H === "toggle")) {
      const z = H === "turn_on" || H === "toggle" && ht.state !== "on";
      q(z ? "on" : "off", { action: z ? "idle" : "off" });
    }
    if (j === "vacuum" && (H === "start" && q("cleaning", { rooms: et.rooms || tt.rooms }), H === "pause" && q("paused"), H === "return_to_base" && q("returning", { rooms: [] }), H === "locate" && q(null, { located: Date.now() }), H === "set_rooms" && q(null, { rooms: et.rooms })), j === "valve") {
      const z = H === "open_valve" || H === "toggle" && ht.state !== "open";
      ["open_valve", "close_valve", "toggle"].includes(H) && q(z ? "open" : "closed", tt.current_position != null ? { current_position: z ? 100 : 0 } : {}), H === "set_valve_position" && q(et.position > 0 ? "open" : "closed", { current_position: et.position });
    }
    if (j === "alarm_control_panel") {
      H === "alarm_disarm" && (A = null, q("disarmed", { changed_by: "Matt" }));
      const z = { alarm_arm_home: "home", alarm_arm_away: "away", alarm_arm_night: "night", alarm_arm_vacation: "vacation" }[H];
      z && (A = { mode: z, at: Date.now() }, q("arming", { changed_by: "Matt" }));
    }
    return o(), !0;
  }
  function J(j, { madeUp: H = !0 } = {}) {
    const et = H ? n : {}, nt = (j == null ? void 0 : j.states) || {}, ht = (j == null ? void 0 : j.entities) || {}, tt = (j == null ? void 0 : j.devices) || {}, q = (lt) => {
      var vt;
      const pt = ht[lt];
      return pt && (pt.area_id || pt.device_id && ((vt = tt[pt.device_id]) == null ? void 0 : vt.area_id)) || null;
    }, z = (lt) => {
      const pt = ht[lt];
      return nt[lt] && nt[lt].state !== "unavailable" && !(pt != null && pt.hidden) && !(pt != null && pt.entity_category);
    }, it = {};
    Object.keys(nt).forEach((lt) => {
      const pt = q(lt);
      pt && z(lt) && (it[pt] || (it[pt] = [])).push(lt);
    });
    const mt = {};
    Object.keys(nt).forEach((lt) => {
      var Mt;
      const pt = q(lt), vt = ht[lt];
      pt && lt.startsWith("sensor.") && nt[lt].state === "unavailable" && ((Mt = nt[lt].attributes) == null ? void 0 : Mt.device_class) === "temperature" && !(vt != null && vt.hidden) && !(vt != null && vt.entity_category) && (mt[pt] || (mt[pt] = [])).push(lt);
    });
    const Dt = { ...nt, ...et }, dt = (lt) => {
      var pt, vt;
      return (vt = (pt = Dt[lt]) == null ? void 0 : pt.attributes) == null ? void 0 : vt.device_class;
    }, U = ["door", "window", "garage_door", "opening", "motion", "occupancy", "smoke", "gas"], It = Object.keys(nt).filter((lt) => lt.startsWith("vacuum.") && z(lt)), Z = Object.values((j == null ? void 0 : j.areas) || {}).filter((lt) => !i0.has(lt.area_id)).map((lt) => {
      const pt = lt.area_id, vt = it[pt] || [], Mt = (Vt) => vt.filter((ve) => ve.startsWith(Vt + ".")), Ut = (Vt) => Mt("sensor").filter((ve) => dt(ve) === Vt), Xt = (Vt) => Object.keys(et).filter((ve) => i[ve] === pt && Vt(ve)), Me = (Vt, ve) => Vt.length ? Vt : Xt(ve), ut = Ut("temperature").length ? Ut("temperature") : (mt[pt] || []).length ? mt[pt] : Xt((Vt) => Vt.endsWith(pt + "_temperature")), An = Me(Ut("humidity"), (Vt) => Vt.endsWith(pt + "_humidity")), Ln = Ut("power").filter((Vt) => /^(W|kW)$/.test(Dt[Vt].attributes.unit_of_measurement || "")), Ba = Mt("binary_sensor").filter((Vt) => dt(Vt) === "moisture"), Pa = Me(Mt("plant"), (Vt) => Vt.startsWith("plant.")).map((Vt) => ({ id: Vt, readings: Xt((ve) => ve.startsWith("sensor." + Vt.split(".")[1] + "_")) })), Ra = [...Mt("binary_sensor").filter((Vt) => U.includes(dt(Vt))), ...Xt((Vt) => Vt.startsWith("binary_sensor."))];
      return {
        id: pt,
        name: lt.name,
        icon: lt.icon,
        floor: lt.floor_id || null,
        readings: [...ut.slice(0, 1), ...An.slice(0, 1), ...Ba],
        power: Ln.length ? Ln.reduce((Vt, ve) => Vt + Number(Dt[ve].state) * (Dt[ve].attributes.unit_of_measurement === "kW" ? 1e3 : 1), 0) : null,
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
          ...It.length ? [] : Xt((Vt) => Vt.startsWith("vacuum.")),
          ...Mt("fan"),
          ...Xt((Vt) => Vt.startsWith("fan.")),
          ...Mt("water_heater"),
          ...Xt((Vt) => Vt.startsWith("water_heater."))
        ],
        solar: Xt((Vt) => Vt.includes("_solar_")),
        plants: Pa,
        openings: Ra,
        alerts: [...Ba, ...Ra].filter((Vt) => {
          var ve;
          return ((ve = Dt[Vt]) == null ? void 0 : ve.state) === "on";
        })
      };
    }).filter((lt) => lt.readings.length || lt.plugs.length || lt.actions.length || lt.solar.length || lt.plants.length), st = Object.keys(nt).find((lt) => /^sensor\..*(p1_meter_power|grid_power)$/.test(lt) && nt[lt].state !== "unavailable") || null, ct = (lt) => Object.keys(nt).filter((pt) => pt.startsWith(lt + ".") && z(pt)), wt = ct("alarm_control_panel"), O = It.length ? It : H ? ["vacuum." + Be + "robot"] : [];
    return {
      states: Dt,
      rooms: Z,
      grid: st,
      // any device's room, hidden ones too (Maintenance's batteries are mostly diagnostic)
      areaOf: (lt) => et[lt] ? i[lt] : q(lt),
      vacuums: O,
      homeVacuums: O.filter((lt) => !Z.some((pt) => pt.actions.includes(lt))),
      security: {
        alarms: wt.length ? wt : H ? ["alarm_control_panel." + Be + "house"] : [],
        locks: ct("lock"),
        openings: [...Object.keys(et).filter((lt) => lt.startsWith("binary_sensor.")), ...H ? ["sensor." + Be + "doorbell"] : []]
      }
    };
  }
  return { model: J, call: Y, stop() {
    clearInterval(N), clearInterval(k);
  } };
}
const Hp = (o) => +o.toFixed(2), Op = (o) => o * Math.PI / 180, Pi = (o, n, i, l) => [Hp(o + i * Math.cos(Op(l))), Hp(n + i * Math.sin(Op(l)))], Ir = (o, n, i, l, h) => {
  const [b, m] = Pi(o, n, i, l), [v, A] = Pi(o, n, i, h);
  return `M${b} ${m}A${i} ${i} 0 ${h - l > 180 ? 1 : 0} 1 ${v} ${A}`;
}, aa = (o, n, i, l, h, b = "") => `<rect x="${o}" y="${n}" width="${i}" height="${l}" rx="${h}"${b}/>`, Ea = (o, n, i, l = "") => `<circle cx="${o}" cy="${n}" r="${i}"${l}/>`, Ma = (o, n = "") => `<path d="${o}"${n}/>`, Rs = (o, n = 2.5) => Ma(o, ` fill="none" stroke="currentColor" stroke-width="${n}" stroke-linecap="round" stroke-linejoin="round"`), sr = (o, n = 1.5) => Ma(o, ` stroke="currentColor" stroke-width="${n}" stroke-linejoin="round"`), lr = (o) => o.replace(/\/>$/, ' fill="#000" stroke="none"/>'), d0 = (o, n, i, l = 0) => Array.from({ length: o }, (h, b) => {
  const m = l + 360 / o * b, [v, A] = Pi(12, 12, n, m), [T, S] = Pi(12, 12, i, m);
  return Rs(`M${v} ${A}L${T} ${S}`, 2.2);
}).join(""), p0 = "M12 10.4C10.2 8.6 9.7 5 11.6 3.3C13.6 1.6 17.4 2.6 17.3 5.6C17.2 7.6 15.2 9.6 13.6 10.6Z", u0 = [
  {
    id: "light",
    name: "Light",
    use: "lights, lamps",
    colour: "#ffc107",
    s: Ma("M8.6 15.6A7 7 0 1 1 15.4 15.6V16.6Q15.4 17.6 14.4 17.6H9.6Q8.6 17.6 8.6 16.6Z") + aa(9.4, 19.2, 5.2, 2.6, 1.3),
    c: Ma(Ir(12, 9.6, 3.6, 180, 270))
  },
  {
    id: "plug",
    name: "Plug",
    use: "switches, sockets",
    colour: "#ffc107",
    s: aa(3, 3, 18, 18, 6),
    c: lr(aa(8.2, 8.8, 2.2, 6.4, 1.1)) + lr(aa(13.6, 8.8, 2.2, 6.4, 1.1))
  },
  {
    id: "thermostat",
    name: "Thermostat",
    use: "climate, heating",
    colour: "#ff5722",
    s: Ea(12, 12, 9.6),
    c: Ma(Ir(12, 12, 6.2, 135, 405)) + Ma(`M12 12L${Pi(12, 12, 3.4, 300).join(" ")}`)
  },
  {
    id: "temperature",
    name: "Temperature",
    use: "temperature sensors",
    colour: "#ff5722",
    s: aa(9.2, 2.4, 5.6, 14, 2.8) + Ea(12, 17.4, 4.4),
    c: Ma("M12 6.4V14")
  },
  {
    id: "humidity",
    name: "Humidity",
    use: "humidity, leaks, water",
    colour: "#2196f3",
    s: sr("M12 3.1C12 3.1 5.2 10.2 5.2 15A6.8 6.8 0 0 0 18.8 15C18.8 10.2 12 3.1 12 3.1Z", 1.2),
    c: Ma(Ir(12, 15, 3.6, 90, 180))
  },
  {
    id: "fan",
    name: "Fan",
    use: "fans, ventilation",
    colour: "#03a9f4",
    s: [0, 120, 240].map((o) => Ma(p0, ` transform="rotate(${o} 12 12)"`)).join("") + Ea(12, 12, 2.6),
    c: Ea(12, 12, 3.6)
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
    s: Rs("M7.6 10.4V7.6A4.4 4.4 0 0 1 16.4 7.6V10.4") + aa(4, 10, 16, 11.6, 4.2),
    c: lr(Ea(12, 14.9, 1.7)) + Ma("M12 15.2V17.9", ' stroke-width="1.9"')
  },
  {
    id: "door",
    name: "Door",
    use: "doors, openings",
    colour: "#ff9800",
    s: aa(5, 2.4, 14, 19.2, 3.6),
    c: lr(Ea(15.2, 12.4, 1.5))
  },
  {
    id: "window",
    name: "Window",
    use: "windows, openings",
    colour: "#ff9800",
    s: aa(3, 3, 18, 18, 4.4),
    c: Ma("M12 3V21M3 12H21")
  },
  {
    id: "motion",
    name: "Motion",
    use: "motion, occupancy",
    colour: "#03a9f4",
    s: sr("M7.6 21.2V18.6A4.4 4.4 0 0 1 16.4 18.6V21.2Z", 1.2) + Rs(Ir(12, 18.6, 8, 230, 310), 2.4) + Rs(Ir(12, 18.6, 12.4, 240, 300), 2.4),
    c: ""
  },
  {
    id: "person",
    name: "Person",
    use: "people, presence",
    colour: "#03a9f4",
    s: Ea(12, 7.2, 4.2) + sr("M4.6 20.6A7.4 6.6 0 0 1 19.4 20.6V20.8H4.6Z", 1.4),
    c: ""
  },
  {
    id: "camera",
    name: "Camera",
    use: "cameras, doorbells",
    colour: "#607d8b",
    s: aa(2.6, 5.4, 13.4, 8.6, 3.4) + sr("M17.8 8.2L21.4 6.4V13L17.8 11.2Z", 1.4) + aa(7.2, 14.6, 2.4, 4.2, 1.2) + aa(3.4, 18.6, 10, 2.6, 1.3),
    c: lr(Ea(6.8, 9.7, 1.4))
  },
  {
    id: "speaker",
    name: "Speaker",
    use: "media players, music",
    colour: "#2196f3",
    s: aa(5, 2.4, 14, 19.2, 4.2),
    c: Ea(12, 14.6, 3.6) + lr(Ea(12, 7.4, 1.5))
  },
  {
    id: "tv",
    name: "TV",
    use: "TVs, displays",
    colour: "#2196f3",
    s: aa(2.4, 3.6, 19.2, 13.4, 3.4) + aa(7.6, 18.8, 8.8, 2.6, 1.3),
    c: Ma(Ir(18.2, 7.2, 2.4, 270, 360))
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
    s: sr("M13.8 2.8L5.6 13.4H11.2L10.2 21.2L18.4 10.6H12.8Z", 1.6),
    c: ""
  },
  {
    id: "sun",
    name: "Sun",
    use: "brightness, solar, weather",
    colour: "#ffc107",
    s: Ea(12, 12, 4.4) + d0(8, 7.4, 9.6),
    c: ""
  },
  {
    id: "alarm",
    name: "Alarm",
    use: "security, alarm panels",
    colour: "#607d8b",
    s: sr("M12 2.8L19.4 5.6V11C19.4 15.8 16.2 19.6 12 21.2C7.8 19.6 4.6 15.8 4.6 11V5.6Z", 1.4),
    c: Ma("M8.6 11.8L11 14.2L15.4 9.6")
  },
  {
    id: "home",
    name: "Home",
    use: "home, areas",
    colour: "#03a9f4",
    s: sr("M3.6 10.6L12 3.4L20.4 10.6V18.8A2.6 2.6 0 0 1 17.8 21.4H6.2A2.6 2.6 0 0 1 3.6 18.8Z", 1.4),
    c: lr(aa(9.8, 14.2, 4.4, 10, 2.2))
  }
];
let h0 = 0;
function f0(o, n = 24, i = `hc${++h0}`) {
  const l = o.c ? `<defs><mask id="${i}" maskUnits="userSpaceOnUse" x="-2" y="-2" width="28" height="28"><rect x="-2" y="-2" width="28" height="28" fill="#fff"/><g fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${o.c.replace(/currentColor/g, "#fff")}</g></mask></defs>` : "";
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="${n}" height="${n}" aria-hidden="true">${l}<g fill="currentColor"${o.c ? ` mask="url(#${i})"` : ""}>${o.s}</g>${o.t ? `<g fill="currentColor">${o.t}</g>` : ""}</svg>`;
}
const Qa = {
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
}, Si = (o) => o < 0 ? 0 : o > 1 ? 1 : o, Nc = (o) => {
  const n = String(o || "#000000").trim().replace("#", ""), i = n.length === 3 ? n.split("").map((l) => l + l).join("") : n;
  return [0, 2, 4].map((l) => parseInt(i.slice(l, l + 2), 16) || 0);
}, m0 = (o) => "#" + o.map((n) => Math.round(Math.max(0, Math.min(255, n))).toString(16).padStart(2, "0")).join(""), Np = {}, Xa = (o, n, i) => {
  const l = o + n + i;
  return Np[l] || (Np[l] = m0(Nc(o).map((h, b) => h + (Nc(n)[b] - h) * i)));
}, Ip = {}, dc = (o) => Ip[o] || (Ip[o] = Nc(o));
function Zu(o, n) {
  const i = String(o || "");
  return (i === "sunny" || i === "clear-night" ? "clear" : i === "partlycloudy" ? "partly" : i === "fog" ? "fog" : i === "lightning" || i === "lightning-rainy" ? "storm" : i === "snowy" || i === "snowy-rainy" ? "snow" : i === "rainy" || i === "pouring" || i === "hail" ? "rain" : "cloudy") + "/" + (i === "clear-night" || n ? "night" : "day");
}
function g0(o) {
  const n = { clear: [o.skyClearDay, o.skyClearNight], cloudy: [o.skyCloudyDay, o.skyCloudyNight], rain: [o.skyRainDay, o.skyRainNight], snow: [o.skySnowDay, o.skySnowNight], fog: [o.skyFogDay, o.skyFogNight] };
  return n.partly = [Xa(n.clear[0], n.cloudy[0], 0.12), Xa(n.clear[1], n.cloudy[1], 0.12)], n.storm = [Xa(n.rain[0], "#000000", 0.22), Xa(n.rain[1], "#000000", 0.22)], n;
}
const Ic = [[61, 29, 4.4], [73, 16, 2.9], [79, 57, 3.3], [21, 77, 2.5], [13, 20, 2.3]], Fc = [[29.35, 60.65], [43.04, 60.65], [56.74, 60.65]], qc = [[30, 64], [44, 61], [58, 64], [37, 74], [51, 74]];
function b0(o, n = Qa) {
  const i = { ...Qa, ...n }, l = g0(i), h = String(o).split("/"), b = l[h[0]] ? h[0] : "clear", m = h[1] === "night", v = l[b][m ? 1 : 0], A = {
    night: m,
    clearness: b === "clear" ? 1 : b === "partly" ? 0.7 : 0.25,
    sky: v,
    skyStops: [v],
    skyT: 0,
    sun: { x: 45, y: m ? 134 : 45, r: 33.26, o: 0 },
    moon: { x: 45, y: m ? 45 : 134, d: 64, o: 0 },
    cloud: { x: 134, y: 52.83, w: 58.7, o: 0, f: m ? 1 : 0 },
    stars: Ic.map(() => ({ o: 0 })),
    rain: Fc.map(() => ({ o: 0, dy: -16 })),
    snow: qc.map(() => ({ o: 0, dy: -16 })),
    bolt: { o: 0, dy: -10 }
  }, T = (S) => Ic.map(() => ({ o: S }));
  return b === "clear" ? m ? (A.moon.o = 1, A.stars = T(1)) : A.sun.o = 1 : b === "partly" ? (A.cloud = { x: 52.83, y: 52.83, w: 58.7, o: 1, f: m ? 1 : 0 }, m ? (A.moon = { x: 34, y: 33, d: 48, o: 1 }, A.stars = T(0.7)) : A.sun = { x: 35.22, y: 33.26, r: 23.48, o: 1 }) : b === "cloudy" || b === "fog" ? (A.cloud = { x: 45, y: 42.99, w: 66.52, o: 1, f: m ? 1 : 0 }, m ? A.moon = { x: 40, y: 36, d: 40, o: 0 } : A.sun = { x: 40, y: 36, r: 20, o: 0 }) : (A.cloud = { x: 45, y: 33.26, w: 58.7, o: 1, f: 1 }, m ? A.moon = { x: 38, y: 28, d: 36, o: 0 } : A.sun = { x: 38, y: 28, r: 18, o: 0 }, b === "snow" ? A.snow = qc.map(() => ({ o: 1, dy: 0 })) : A.rain = Fc.map((S, L) => ({ o: b === "storm" && L === 1 ? 0 : 1, dy: 0 })), b === "storm" && (A.bolt = { o: 1, dy: 0 })), A;
}
const w0 = [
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
], cr = (o, n) => (w0[(n & 7) * 8 + (o & 7)] + 0.5) / 64, v0 = 0, Ku = 1, Xu = 2, Ju = 3, Qu = 4, Eo = 5, Fs = 6, jr = 7, th = 8, Fp = (o, n) => n <= 0.6665 && ((o - 0.5) * (o - 0.5) + (n - 0.2877) * (n - 0.2877) <= 0.0824 || (o - 0.25) * (o - 0.25) + (n - 0.416) * (n - 0.416) <= 0.0625 || (o - 0.791) * (o - 0.791) + (n - 0.458) * (n - 0.458) <= 0.0437 || o >= 0.25 && o <= 0.791 && n >= 0.416), y0 = ["...##", "..##.", ".##..", "#####", "..##.", ".##..", ".#..."], x0 = [[7, 0], [0, 13], [5, 13], [2, 24], [11, 9], [6, 9], [9, 0]].map((o) => [o[0] * 13 / 11, o[1] * 28 / 24]), k0 = (o, n, i) => {
  let l = !1;
  for (let h = 0, b = o.length - 1; h < o.length; b = h++) {
    const m = o[h], v = o[b];
    m[1] > i != v[1] > i && n < (v[0] - m[0]) * (i - m[1]) / (v[1] - m[1]) + m[0] && (l = !l);
  }
  return l;
};
function M0(o, { size: n = 90, px: i = 2, oneBit: l = !1, colors: h = Qa, ink: b = "#26221e", paper: m = "#fbf9f6", clock: v = 0, idle: A = !1 } = {}) {
  const T = { ...Qa, ...h }, S = Math.sin, L = Math.PI * 2, N = Math.max(6, Math.round(n / i)), k = N / 90, Y = A ? Math.floor(v / 100) * 100 : 0, J = A ? S(L * Y / 3600) : 0, j = A ? 1.8 * S(L * Y / 6400) : 0, H = A ? 0.9 * S(L * Y / 4100) : 0, et = A ? 0.8 * S(L * Y / 5200) : 0, nt = Y / 3400 % 1, ht = A && o.bolt.o > 0.5 && (nt < 0.04 || nt > 0.08 && nt < 0.11), tt = new Array(N * N), q = new Uint8Array(N * N), z = (Z, st, ct, wt, O) => {
    ct == null || Z < 0 || st < 0 || Z >= N || st >= N || (wt >= 1 || wt > cr(Z + 5, st + 3)) && (tt[st * N + Z] = ct, q[st * N + Z] = O);
  }, it = (Z, st, ct, wt) => {
    for (let O = Math.max(0, Math.floor(st - ct) - 1); O <= Math.min(N - 1, st + ct + 1); O++) for (let lt = Math.max(0, Math.floor(Z - ct) - 1); lt <= Math.min(N - 1, Z + ct + 1); lt++) wt(lt, O, lt + 0.5 - Z, O + 0.5 - st);
  }, mt = o.skyStops || [o.sky], Dt = o.skyT || 0;
  for (let Z = 0; Z < N; Z++) {
    const st = o.night ? Si(1 - (Z + 0.5) / (N * 0.7)) * 0.85 : Si(((Z + 0.5) / N - 0.35) / 0.65) * 0.85;
    for (let ct = 0; ct < N; ct++) {
      let wt = mt[0];
      if (mt.length > 1) {
        const O = Dt * (mt.length - 1), lt = Math.min(mt.length - 2, Math.floor(O));
        wt = O - lt > cr(ct, Z) ? mt[lt + 1] : mt[lt];
      }
      st > cr(ct + 2, Z + 5) && (wt = o.night ? Xa(wt, "#000000", 0.28) : Xa(wt, "#ffffff", 0.2)), tt[Z * N + ct] = ht ? Xa(wt, "#ffffff", 0.25) : wt;
    }
  }
  if (o.sun.o > 0.01) {
    const Z = o.sun.x * k, st = o.sun.y * k, ct = Math.max(1, o.sun.r * k);
    if (A) {
      const wt = ct * (1.45 + 0.06 * J), O = Xa(T.sun, "#ffffff", 0.55);
      if (it(Z, st, wt, (lt, pt, vt, Mt) => {
        const Ut = Math.sqrt(vt * vt + Mt * Mt);
        Ut > ct && Ut < wt && z(lt, pt, O, 0.26 * (1 - (Ut - ct) / (wt - ct)) * o.sun.o, v0);
      }), o.sun.o > 0.5) {
        const lt = Math.floor(Y / 500) % 2, pt = Math.max(1, ct * 0.22);
        for (let vt = 0; vt < 8; vt++) if (vt % 2 === lt) for (let Mt = ct + 1.5; Mt < ct + 1.5 + pt; Mt += 0.7) z(Math.floor(Z + Math.cos(vt * Math.PI / 4) * Mt), Math.floor(st + Math.sin(vt * Math.PI / 4) * Mt), T.sun, o.sun.o, th);
      }
    }
    it(Z, st, ct, (wt, O, lt, pt) => {
      if (lt * lt + pt * pt > ct * ct) return;
      const vt = ((lt * 0.643 + pt * 0.766) / ct + 1) / 2;
      z(wt, O, Si((vt - 0.62) / 0.38) > cr(wt, O) ? T.sunEdge : T.sun, o.sun.o, Ku);
    });
  }
  if (Ic.forEach((Z, st) => {
    const ct = o.stars[st].o;
    if (ct < 0.01) return;
    const wt = Math.floor(Z[0] * k), O = Math.floor(Z[1] * k), lt = A ? (Math.floor(Y / 300) + st * 3) % 6 : 0;
    if (lt === 5) return;
    const pt = Math.round(Z[2] * k * (lt === 4 ? 0.3 : lt < 2 ? 1 : 0.6));
    z(wt, O, T.star, ct, jr);
    for (let vt = 1; vt <= pt; vt++) {
      const Mt = vt === pt && pt > 1 ? Xa(T.star, o.sky, 0.5) : T.star;
      z(wt - vt, O, Mt, ct, jr), z(wt + vt, O, Mt, ct, jr), z(wt, O - vt, Mt, ct, jr), z(wt, O + vt, Mt, ct, jr);
    }
  }), o.moon.o > 0.01) {
    const Z = Math.max(1.5, o.moon.d * k * 0.37), st = o.moon.x * k, ct = o.moon.y * k + (A && et > 0.4 ? -1 : 0), wt = st + 0.547 * Z, O = ct - 0.503 * Z, lt = 0.82 * Z, pt = Xa(T.moon, "#ffffff", 0.6);
    it(st, ct, Z, (vt, Mt, Ut, Xt) => {
      if (Ut * Ut + Xt * Xt > Z * Z) return;
      const Me = vt + 0.5 - wt, ut = Mt + 0.5 - O;
      Me * Me + ut * ut <= lt * lt || z(vt, Mt, Si((Xt + Z) / (2 * Z) * 1.1 - 0.1) > cr(vt, Mt) ? T.moon : pt, o.moon.o, Xu);
    });
  }
  const dt = Math.max(2, Math.round(15.65 * k)), U = Math.max(1, Math.round(5.87 * k * 0.5));
  Fc.forEach((Z, st) => {
    const ct = o.rain[st];
    let wt = ct.dy, O = ct.o;
    if (O < 0.01) return;
    if (A) {
      const vt = (Y / 950 + st / 3) % 1;
      wt += -5 + vt * 14, O *= vt < 0.18 ? vt / 0.18 : vt > 0.72 ? (1 - vt) / 0.28 : 1;
    }
    const lt = (Z[0] + 3 + j) * k, pt = (Z[1] + wt) * k;
    for (let vt = 0; vt < dt; vt++) for (let Mt = 0; Mt < U; Mt++) z(Math.floor(lt - 0.208 * vt) + Mt, Math.floor(pt) + vt, T.rain, O, Qu);
  });
  const It = Math.max(0, Math.round(7.34 * k / 2.6));
  if (qc.forEach((Z, st) => {
    const ct = o.snow[st];
    let wt = ct.dy, O = 0, lt = ct.o;
    if (lt < 0.01) return;
    if (A) {
      const Mt = (Y / 3200 + st / 5) % 1;
      wt += -6 + Mt * 14, O = 1.5 * S(L * (Mt * 1.5 + st / 5)), lt *= Mt < 0.2 ? Mt / 0.2 : Mt > 0.75 ? (1 - Mt) / 0.25 : 1;
    }
    const pt = Math.floor((Z[0] + 3.67 + O + j) * k), vt = Math.floor((Z[1] + 3.67 + wt) * k);
    z(pt, vt, T.snow, lt, Eo);
    for (let Mt = 1; Mt <= It; Mt++)
      z(pt - Mt, vt, T.snow, lt, Eo), z(pt + Mt, vt, T.snow, lt, Eo), z(pt, vt - Mt, T.snow, lt, Eo), z(pt, vt + Mt, T.snow, lt, Eo), It > 1 && Mt < It && (z(pt - Mt, vt - Mt, T.snow, lt, Eo), z(pt + Mt, vt - Mt, T.snow, lt, Eo), z(pt - Mt, vt + Mt, T.snow, lt, Eo), z(pt + Mt, vt + Mt, T.snow, lt, Eo));
  }), o.bolt.o > 0.01)
    if (N >= 30) {
      const Z = 39 + j, st = 50 + o.bolt.dy;
      for (let ct = Math.floor(st * k); ct <= (st + 28) * k; ct++) for (let wt = Math.floor(Z * k); wt <= (Z + 13) * k; wt++)
        k0(x0, (wt + 0.5) / k - Z, (ct + 0.5) / k - st) && z(wt, ct, T.sun, o.bolt.o, Fs);
    } else {
      const Z = N / 18, st = 7, ct = 10 + Math.round(o.bolt.dy * 0.2);
      y0.forEach((wt, O) => wt.split("").forEach((lt, pt) => {
        if (lt !== "#") return;
        const vt = Math.floor((st + pt) * Z), Mt = Math.floor((ct + O) * Z);
        for (let Ut = Mt; Ut < Math.max(Mt + 1, Math.floor((ct + O + 1) * Z)); Ut++) for (let Xt = vt; Xt < Math.max(vt + 1, Math.floor((st + pt + 1) * Z)); Xt++) z(Xt, Ut, T.sun, o.bolt.o, Fs);
      }));
    }
  if (o.cloud.o > 0.01) {
    const Z = Math.max(3, o.cloud.w * k), st = Z * 0.6665, ct = (o.cloud.x + j) * k - Z / 2, wt = (o.cloud.y + H) * k - st / 2, O = Xa(T.cloudDay, T.cloudNight, Math.round(o.cloud.f * 4) / 4), lt = Xa(O, "#000000", 0.16);
    for (let pt = Math.max(0, Math.floor(wt) - 1); pt <= Math.min(N - 1, wt + st + 1); pt++) for (let vt = Math.max(0, Math.floor(ct) - 1); vt <= Math.min(N - 1, ct + Z + 1); vt++) {
      const Mt = (vt + 0.5 - ct) / Z, Ut = (pt + 0.5 - wt) / Z;
      Fp(Mt, Ut) && z(vt, pt, !Fp(Mt, Ut + 1 / Z) || Si((Ut - 0.42) / 0.25) * 0.8 > cr(vt, pt) ? lt : O, o.cloud.o, Ju);
    }
  }
  return S0(tt, q, N, N, { oneBit: l, ink: b, paper: m, snowInk: !o.night });
}
function S0(o, n, i, l, { oneBit: h, ink: b, paper: m, snowInk: v }) {
  const A = new Uint8ClampedArray(i * l * 4), T = dc(b), S = dc(m);
  for (let L = 0; L < l; L++) for (let N = 0; N < i; N++) {
    const k = L * i + N, Y = n[k];
    if (o[k] == null) continue;
    let J = dc(o[k]);
    if (h) {
      let j;
      Y === Qu || Y === th ? j = !0 : Y === Eo ? j = v : Y === jr || Y === Fs ? j = !1 : j = Math.round((0.2126 * J[0] + 0.7152 * J[1] + 0.0722 * J[2]) / 255 * 4) / 4 <= cr(N, L), (Y === Ku || Y === Xu || Y === Ju || Y === Fs) && (N > 0 && n[k - 1] !== Y || N < i - 1 && n[k + 1] !== Y || L > 0 && n[k - i] !== Y || L < l - 1 && n[k + i] !== Y) && (j = !0), J = j ? T : S;
    }
    A[k * 4] = J[0], A[k * 4 + 1] = J[1], A[k * 4 + 2] = J[2], A[k * 4 + 3] = 255;
  }
  return { w: i, h: l, data: A };
}
const an = (o) => o < 0 ? 0 : o > 1 ? 1 : o, Wc = (o) => {
  const n = String(o || "#000000").trim().replace("#", ""), i = n.length === 3 ? n.split("").map((l) => l + l).join("") : n;
  return [0, 2, 4].map((l) => parseInt(i.slice(l, l + 2), 16) || 0);
}, _0 = (o) => "#" + o.map((n) => Math.round(Math.max(0, Math.min(255, n))).toString(16).padStart(2, "0")).join(""), qp = {}, Ja = (o, n, i) => {
  const l = o + n + i;
  return qp[l] || (qp[l] = _0(Wc(o).map((h, b) => h + (Wc(n)[b] - h) * i)));
}, Wp = {}, Hs = (o) => Wp[o] || (Wp[o] = Wc(o));
function C0(o) {
  const n = { clear: [o.skyClearDay, o.skyClearNight], cloudy: [o.skyCloudyDay, o.skyCloudyNight], rain: [o.skyRainDay, o.skyRainNight], snow: [o.skySnowDay, o.skySnowNight], fog: [o.skyFogDay, o.skyFogNight] };
  return n.partly = [Ja(n.clear[0], n.cloudy[0], 0.12), Ja(n.clear[1], n.cloudy[1], 0.12)], n.storm = [Ja(n.rain[0], "#000000", 0.22), Ja(n.rain[1], "#000000", 0.22)], n;
}
const A0 = [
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
], tn = (o, n) => (A0[(n & 7) * 8 + (o & 7)] + 0.5) / 64, eh = 1, ah = 2, oh = 3, nh = 4, zr = 5, qs = 6, Vc = 7, rh = 8, Vp = (o, n) => n <= 0.6665 && ((o - 0.5) * (o - 0.5) + (n - 0.2877) * (n - 0.2877) <= 0.0824 || (o - 0.25) * (o - 0.25) + (n - 0.416) * (n - 0.416) <= 0.0625 || (o - 0.791) * (o - 0.791) + (n - 0.458) * (n - 0.458) <= 0.0437 || o >= 0.25 && o <= 0.791 && n >= 0.416), L0 = (o, n, i) => {
  let l = !1;
  for (let h = 0, b = o.length - 1; h < o.length; b = h++) {
    const m = o[h], v = o[b];
    m[1] > i != v[1] > i && n < (v[0] - m[0]) * (i - m[1]) / (v[1] - m[1]) + m[0] && (l = !l);
  }
  return l;
};
function T0(o, n, i, l, { oneBit: h, ink: b, paper: m, snowInk: v }) {
  const A = new Uint8ClampedArray(i * l * 4), T = Hs(b), S = Hs(m);
  for (let L = 0; L < l; L++) for (let N = 0; N < i; N++) {
    const k = L * i + N, Y = n[k];
    if (o[k] == null) continue;
    let J = Hs(o[k]);
    if (h) {
      let j;
      Y === nh || Y === rh ? j = !0 : Y === zr ? j = v : Y === Vc || Y === qs ? j = !1 : j = Math.round((0.2126 * J[0] + 0.7152 * J[1] + 0.0722 * J[2]) / 255 * 4) / 4 <= tn(N, L), (Y === eh || Y === ah || Y === oh || Y === qs) && (N > 0 && n[k - 1] !== Y || N < i - 1 && n[k + 1] !== Y || L > 0 && n[k - i] !== Y || L < l - 1 && n[k + i] !== Y) && (j = !0), J = j ? T : S;
    }
    A[k * 4] = J[0], A[k * 4 + 1] = J[1], A[k * 4 + 2] = J[2], A[k * 4 + 3] = 255;
  }
  return { w: i, h: l, data: A };
}
const D0 = { clear: 0, partly: 0.35, cloudy: 0.85, fog: 0.9, rain: 1, storm: 1, snow: 0.9 }, E0 = (o) => Zu(o, !1).split("/")[0], pc = (o) => () => {
  o |= 0, o = o + 1831565813 | 0;
  let n = Math.imul(o ^ o >>> 15, 1 | o);
  return n = n + Math.imul(n ^ n >>> 7, 61 | n) ^ n, ((n ^ n >>> 14) >>> 0) / 4294967296;
}, B0 = "M41.0875 21.224C40.4398 17.9648 38.6815 15.0313 36.1125 12.9237C33.5435 10.816 30.3229 9.66488 27 9.66651C21.4608 9.66651 16.65 12.8098 14.2542 17.3907C11.4355 17.6995 8.83007 19.0382 6.93769 21.1499C5.0453 23.2616 3.99919 25.9976 4 28.8332C4 31.8832 5.2116 34.8082 7.36827 36.9649C9.52494 39.1216 12.45 40.3332 15.5 40.3332H40.4167C41.6752 40.3332 42.9213 40.0853 44.084 39.6037C45.2468 39.1221 46.3032 38.4162 47.1931 37.5263C48.083 36.6364 48.7889 35.5799 49.2705 34.4172C49.7521 33.2545 50 32.0083 50 30.7498C50 25.6898 46.0708 21.5882 41.0875 21.224Z", P0 = "M21.0459 6.11182C19.2847 8.44583 18.2402 11.3513 18.2402 14.5005C18.2405 22.199 24.4811 28.4398 32.1797 28.4399C34.9446 28.4399 37.5211 27.634 39.6885 26.2456C38.1734 34.0818 31.2788 40.0005 23 40.0005C13.6113 40.0005 6.00026 32.3891 6 23.0005C6 14.2725 12.5775 7.08102 21.0459 6.11182Z", R0 = "M0 -1L0.2687 -0.2687L1 0L0.2687 0.2687L0 1L-0.2687 0.2687L-1 0L-0.2687 -0.2687Z", H0 = "M7 0L0 13L5 13L2 24L11 9L6 9L9 0Z", O0 = [[7, 0], [0, 13], [5, 13], [2, 24], [11, 9], [6, 9], [9, 0]], N0 = [".##", "##.", ".#.", "#.."];
function ih(o, { width: n, height: i, colors: l, wave: h = 0.38, soft: b = 6, glow: m = 0.6, columns: v = 6 }) {
  const A = { ...Qa, dawn: "#e5a77e", ...l }, T = C0(A), S = n, L = i, N = S / v, k = N / 2, Y = Math.PI * 2, J = o.length ? o : [{ cond: "cloudy", night: !1 }], j = [...Array(v * 2)].map((ht, tt) => {
    const q = J[Math.min(tt, J.length - 1)], z = E0(q.cond), it = tt % 2 === 1;
    return { cond: q.cond, k: z, night: it, sky: T[z][it ? 1 : 0], cover: D0[z] };
  }), H = (ht) => L * (0.5 - h * Math.cos(Y * (ht / N - 0.25)));
  return { C: A, S: j, W: S, H: L, cw: N, sw: k, TAU: Y, yb: H, side: (ht, tt, q) => {
    const z = (ht ? H(tt) - q : q - H(tt)) / Math.max(3, b * 1.4) + 0.5;
    return z <= 0 ? 0 : z >= 1 ? 1 : z;
  }, glowAt: (ht) => {
    const tt = ((ht / N - 0.25) % 1 + 1) % 1, q = Math.max(0, Math.min(v - 1, Math.round(ht / N - 0.25))), z = Math.max(0, Math.min(v - 1, Math.round(ht / N - 0.75))), it = 1 - (j[2 * q].cover + j[2 * z + 1].cover) / 2, mt = Math.sin(Math.PI * Math.min(1, Math.max(0, H(ht) / L)));
    return { c: tt < 0.5 ? A.dusk : A.dawn, a: m * (0.2 + 0.8 * it) * mt * mt };
  }, soft: b, tw: N * 0.3, sy: L / 90 };
}
function sh(o, { clock: n = 0, ambient: i = !1, seed: l = 1 }) {
  const { S: h, sw: b, side: m, C: v, TAU: A, sy: T, H: S } = o, L = n, N = { stars: [], suns: [], moons: [], clouds: [], drops: [], flakes: [], fogs: [], bolts: [] };
  h.forEach((J, j) => {
    const H = pc(l * 977 + j * 131 + 7), et = (j + 0.5) * b, nt = J.night ? { clear: 9, partly: 5, cloudy: 2, fog: 0, rain: 0, storm: 0, snow: 1 }[J.k] : 0;
    for (let ht = 0; ht < nt; ht++) {
      const tt = et + (H() - 0.5) * b * 1.6, q = (6 + H() * 76) * T, z = H() < 0.35, it = 1.8 + H() * 1.6, mt = m(!0, tt, q) * (z ? 0.95 : 0.7) * (i ? 0.6 + 0.4 * Math.sin(A * L / 2600 + ht * 1.7 + j) : 1);
      mt >= 0.03 && N.stars.push({ x: tt, y: q, big: z, size: it, o: mt });
    }
    if (!J.night && (J.k === "clear" || J.k === "partly")) {
      const ht = et + (H() - 0.5) * b * 0.3, tt = Math.min(15, b * 0.29);
      N.suns.push({ x: ht, y: 32 * T, rad: tt, halo: tt * 2.8 * (i ? 1 + 0.07 * Math.sin(A * L / 3600 + j) : 1) });
    }
    if (J.night && (J.k === "clear" || J.k === "partly")) {
      const ht = Math.min(0.78, b * 0.55 / 34), tt = et - 23 * ht + (H() - 0.5) * b * 0.2;
      N.moons.push({ x: tt + 23 * ht, y: (4 + (i ? 0.8 * Math.sin(A * L / 5200 + j) : 0)) * T + 23 * ht, d: 46 * ht });
    }
  });
  const k = Math.max(56, Math.min(100, S * 0.45)), Y = Math.max(1, b / (k * 2.4));
  return h.forEach((J, j) => {
    const H = { clear: 0, partly: 1, cloudy: 3, fog: 0, rain: 3, storm: 3, snow: 2 }[J.k];
    if (!H) return;
    const et = J.k === "partly" ? 1 : Math.round(H * Y), nt = pc(l * 577 + j * 71 + 3), ht = (j + 0.5) * b, tt = J.k === "rain" || J.k === "storm" || J.night ? v.cloudNight : v.cloudDay, q = J.night ? 0.82 : J.k === "storm" ? 0.75 : 1;
    for (let z = 0; z < et; z++) {
      const it = k / 46 * (J.k === "partly" ? 1 : 0.8 + nt() * 0.4), mt = ht + (J.k === "partly" ? b * 0.12 : ((z + 0.5) / et - 0.5) * b * 0.95 + (nt() - 0.5) * b * 0.5 / et), Dt = (J.k === "partly" ? 40 : 6 + nt() * 26) * T, dt = i ? 2.5 * Math.sin(A * L / 9e3 + j * 1.3 + z * 2.1) : 0, U = i ? 0.9 * Math.sin(A * L / 6100 + j + z) : 0;
      N.clouds.push({ x: mt - 23 * it + dt, y: Dt - 15.33 * it + U, w: 46 * it, h: 30.66 * it, fill: tt, o: q * (et > 1 && z === 0 ? 0.85 : 1) });
    }
  }), h.forEach((J, j) => {
    const H = pc(l * 313 + j * 29 + 11), et = (j + 0.5) * b, nt = J.cond === "pouring" ? 16 : J.cond === "rainy" || J.cond === "hail" ? 9 : J.cond === "lightning-rainy" ? 12 : J.cond === "snowy-rainy" ? 5 : 0;
    for (let tt = 0; tt < nt; tt++) {
      let q = et + (H() - 0.5) * b * 1.05, z = 44 + H() * 36, it = 1;
      if (i) {
        const Dt = ((z - 44 + L * 0.04) % 36 + 36) % 36;
        q -= 0.21 * (Dt - (z - 44)), z = 44 + Dt, it = Math.min(1, Dt / 6, (36 - Dt) / 6);
      }
      z *= T;
      const mt = m(J.night, q, z) * it;
      mt >= 0.05 && N.drops.push({ x: q, y: z, o: mt });
    }
    const ht = J.cond === "snowy" ? 11 : J.cond === "snowy-rainy" ? 6 : 0;
    for (let tt = 0; tt < ht; tt++) {
      let q = et + (H() - 0.5) * b * 1.05, z = 40 + H() * 44, it = 1;
      if (i) {
        const Dt = ((z - 40 + L * 9e-3) % 44 + 44) % 44;
        z = 40 + Dt, q += 1.6 * Math.sin(A * L / 2800 + tt * 1.9 + j), it = Math.min(1, Dt / 6, (44 - Dt) / 6);
      }
      z *= T;
      const mt = m(J.night, q, z) * it;
      mt >= 0.05 && N.flakes.push({ x: q, y: z, o: mt });
    }
    if (J.k === "fog") {
      const tt = J.night ? "#c8ccd6" : "#ffffff", q = J.night ? 0.28 : 0.62, z = i ? 4 * Math.sin(A * L / 8e3 + j) : 0;
      for (let it = 0; it < 4; it++) N.fogs.push({ x: et - b * 0.75 + it % 2 * b * 0.18 + (it % 2 ? z : -z), y: (30 + it * 13) * T, w: b * 1.3, c: tt, a: q });
    }
    if (J.k === "storm") {
      const tt = (L / 3400 + j * 0.37) % 1;
      N.bolts.push({ x: et + (H() - 0.5) * b * 0.3 - 5, y: 36 * T, o: i && !(tt < 0.05 || tt > 0.09 && tt < 0.12) ? 0.8 : 1 });
    }
  }), N;
}
function I0(o, n, i, l, h, b, m, v) {
  const { S: A, C: T, cw: S, yb: L, glowAt: N, soft: k, tw: Y, sy: J } = o, j = new Array(i * l), H = new Uint8Array(i * l), et = new Uint8Array(i * l), nt = (Z, st, ct, wt, O) => {
    ct == null || Z < 0 || st < 0 || Z >= i || st >= l || (wt >= 1 || wt > tn(Z + 5, st + 3)) && (j[st * i + Z] = ct, H[st * i + Z] = O);
  }, ht = (Z, st, ct, wt) => {
    for (let O = Math.max(0, Math.floor(st - ct) - 1); O <= Math.min(l - 1, st + ct + 1); O++) for (let lt = Math.max(0, Math.floor(Z - ct) - 1); lt <= Math.min(i - 1, Z + ct + 1); lt++) wt(lt, O, lt + 0.5 - Z, O + 0.5 - st);
  }, tt = (Z, st, ct) => {
    for (let O = 0; O < Z.length - 1; O++) {
      const lt = (O + st) * S;
      if (ct < lt - Y / 2) return [Z[O], Z[O], 0];
      if (ct <= lt + Y / 2) return [Z[O], Z[O + 1], (ct - lt + Y / 2) / Y];
    }
    const wt = Z[Z.length - 1];
    return [wt, wt, 0];
  }, q = A.filter((Z) => !Z.night).map((Z) => Z.sky), z = A.filter((Z) => Z.night).map((Z) => Z.sky), it = k / b, mt = 16 * J / b;
  for (let Z = 0; Z < i; Z++) {
    const st = (Z + 0.5) * h, ct = L(st) / b, wt = tt(q, 0.75, st), O = tt(z, 1.25, st), lt = N(st);
    for (let pt = 0; pt < l; pt++) {
      const vt = tn(Z, pt), Mt = pt + 0.5 - ct, Ut = (it > 0.01 ? an(0.5 + Mt / it) : Mt > 0 ? 1 : 0) > vt;
      let Xt = Ut ? wt[2] > vt ? wt[1] : wt[0] : O[2] > vt ? O[1] : O[0];
      (Ut ? an(((pt + 0.5) / l - 0.45) / 0.55) * 0.7 : an(1 - (pt + 0.5) / (l * 0.55)) * 0.7) > tn(Z + 2, pt + 5) && (Xt = Ut ? Ja(Xt, "#ffffff", 0.18) : Ja(Xt, "#000000", 0.25)), Ut && Mt >= 0 && Mt < mt && lt.a * 1.3 * (1 - Mt / mt) > tn(Z + 6, pt + 1) && (Xt = lt.c), j[pt * i + Z] = Xt, et[pt * i + Z] = Ut ? 0 : 1;
    }
  }
  const Dt = Ja(T.sun, "#ffffff", 0.55), dt = Ja(T.moon, "#ffffff", 0.6);
  n.stars.forEach((Z) => {
    const st = Math.floor(Z.x / h), ct = Math.floor(Z.y / b);
    if (st < 0 || ct < 0 || st >= i || ct >= l || !et[ct * i + st] || Z.o < 0.15) return;
    const wt = Z.o > 0.45 ? T.star : Ja(T.star, j[ct * i + st], 0.5), O = Z.big && Z.o > 0.6 ? Math.floor(Z.size / h) : 0;
    nt(st, ct, wt, 1, Vc);
    for (let lt = 1; lt <= O; lt++) [[st - lt, ct], [st + lt, ct], [st, ct - lt], [st, ct + lt]].forEach((pt) => {
      pt[0] >= 0 && pt[1] >= 0 && pt[0] < i && pt[1] < l && et[pt[1] * i + pt[0]] && nt(pt[0], pt[1], wt, 1, Vc);
    });
  }), n.suns.forEach((Z) => {
    const st = Math.max(1.5, Z.rad / h), ct = Z.x / h, wt = Z.y / b, O = Z.halo / h * 0.85;
    if (ht(ct, wt, O, (lt, pt, vt, Mt) => {
      const Ut = Math.sqrt(vt * vt + Mt * Mt);
      Ut > st && Ut < O && !et[pt * i + lt] && nt(lt, pt, Dt, 0.3 * (1 - (Ut - st) / (O - st)), 0);
    }), v) {
      const lt = Math.floor(m / 500) % 2, pt = Math.max(1, st * 0.3);
      for (let vt = 0; vt < 8; vt++) if (vt % 2 === lt) for (let Mt = st + 1.2; Mt < st + 1.2 + pt; Mt += 0.7) nt(Math.floor(ct + Math.cos(vt * Math.PI / 4) * Mt), Math.floor(wt + Math.sin(vt * Math.PI / 4) * Mt), T.sun, 1, rh);
    }
    ht(ct, wt, st, (lt, pt, vt, Mt) => {
      vt * vt + Mt * Mt <= st * st && nt(lt, pt, an(((Mt / st + 1) / 2 - 0.6) / 0.4) > tn(lt, pt) ? T.sunEdge : T.sun, 1, eh);
    });
  }), n.moons.forEach((Z) => {
    const st = Math.max(1.5, Z.d * 0.37 / h), ct = Z.x / h, wt = Z.y / b, O = ct + 0.547 * st, lt = wt - 0.503 * st, pt = 0.82 * st;
    ht(ct, wt, st, (vt, Mt, Ut, Xt) => {
      if (Ut * Ut + Xt * Xt > st * st) return;
      const Me = vt + 0.5 - O, ut = Mt + 0.5 - lt;
      Me * Me + ut * ut > pt * pt && nt(vt, Mt, an((Xt + st) / (2 * st) * 1.1 - 0.1) > tn(vt, Mt) ? T.moon : dt, 1, ah);
    });
  }), n.clouds.forEach((Z) => {
    const st = Math.max(3, Z.w / h), ct = st * 0.6665, wt = Z.x / h, O = Z.y / b, lt = Ja(Z.fill, "#000000", 0.16);
    for (let pt = Math.max(0, Math.floor(O) - 1); pt <= Math.min(l - 1, O + ct + 1); pt++) for (let vt = Math.max(0, Math.floor(wt) - 1); vt <= Math.min(i - 1, wt + st + 1); vt++) {
      const Mt = (vt + 0.5 - wt) / st, Ut = (pt + 0.5 - O) / st;
      Vp(Mt, Ut) && nt(vt, pt, !Vp(Mt, Ut + 1 / st) || an((Ut - 0.42) / 0.25) * 0.8 > tn(vt, pt) ? lt : Z.fill, Z.o, oh);
    }
  }), n.fogs.forEach((Z) => {
    const st = Math.floor(Z.y / b), ct = Math.max(st, Math.floor((Z.y + 6 * J) / b) - 1), wt = Math.floor(Z.x / h), O = Math.floor((Z.x + Z.w) / h);
    for (let lt = st; lt <= ct; lt++) for (let pt = wt; pt <= O; pt++) {
      const vt = (pt - wt) / Math.max(1, O - wt);
      nt(pt, lt, Z.c, Z.a * (vt < 0.25 ? vt / 0.25 : vt > 0.75 ? (1 - vt) / 0.25 : 1), 0);
    }
  });
  const U = Math.max(2, Math.round(9 / b));
  n.drops.forEach((Z) => {
    const st = Z.x / h, ct = Math.floor(Z.y / b);
    for (let wt = 0; wt < U; wt++) nt(Math.floor(st - 0.208 * wt * b / h), ct + wt, T.rain, Z.o, nh);
  });
  const It = Math.max(0, Math.round(4.4 / h / 2.6));
  return n.flakes.forEach((Z) => {
    const st = Math.floor(Z.x / h), ct = Math.floor(Z.y / b);
    nt(st, ct, T.snow, Z.o, zr);
    for (let wt = 1; wt <= It; wt++)
      nt(st - wt, ct, T.snow, Z.o, zr), nt(st + wt, ct, T.snow, Z.o, zr), nt(st, ct - wt, T.snow, Z.o, zr), nt(st, ct + wt, T.snow, Z.o, zr);
  }), n.bolts.forEach((Z) => {
    if (h <= 3.5)
      for (let st = Math.floor(Z.y / b); st <= (Z.y + 24) / b; st++) for (let ct = Math.floor(Z.x / h); ct <= (Z.x + 11) / h; ct++)
        L0(O0, (ct + 0.5) * h - Z.x, (st + 0.5) * b - Z.y) && nt(ct, st, T.sun, 1, qs);
    else {
      const st = Math.round(Z.x / h), ct = Math.round(Z.y / b);
      N0.forEach((wt, O) => wt.split("").forEach((lt, pt) => {
        lt === "#" && nt(st + pt, ct + O, T.sun, 1, qs);
      }));
    }
  }), { col: j, ids: H };
}
function F0(o, n) {
  const i = n.px, l = Math.max(6, Math.round(n.width / i)), h = Math.max(6, Math.round(n.height / i)), b = n.width / l, m = n.height / h, v = n.ambient ? Math.floor((n.clock || 0) / 100) * 100 : 0, A = (k) => {
    const Y = ih(k, n);
    return I0(Y, sh(Y, { clock: v, ambient: n.ambient, seed: n.seed }), l, h, b, m, v, n.ambient);
  }, T = A(o), S = n.reveal == null ? 1 : an(n.reveal);
  let L = T.col, N = T.ids;
  if (S < 1) {
    const k = n.prev ? A(n.prev) : null, Y = S * (l + 12);
    L = new Array(l * h), N = new Uint8Array(l * h);
    for (let J = 0; J < l * h; J++) {
      const j = J % l, H = J / l | 0;
      (n.reduce ? S : an((Y - j) / 12)) > tn(j, H) ? (L[J] = T.col[J], N[J] = T.ids[J]) : k ? (L[J] = k.col[J], N[J] = k.ids[J]) : (L[J] = null, N[J] = 255);
    }
  }
  return T0(L, N, l, h, { oneBit: n.oneBit, ink: n.ink || "#26221e", paper: n.paper || "#fbf9f6", snowInk: !1 });
}
function q0(o, n, i) {
  const l = i.width, h = i.height, b = i.reveal == null ? 1 : an(i.reveal), m = (N, k) => {
    const Y = ih(k, i);
    W0(N, Y, sh(Y, i));
  };
  if (o.clearRect(0, 0, l, h), b >= 1) {
    m(o, n);
    return;
  }
  if (i.prev && m(o, i.prev), i.reduce) {
    o.save(), o.globalAlpha = b, m(o, n), o.restore();
    return;
  }
  const v = o.canvas, A = v.__wxOff || (v.__wxOff = document.createElement("canvas"));
  (A.width !== v.width || A.height !== v.height) && (A.width = v.width, A.height = v.height);
  const T = A.getContext("2d");
  T.setTransform(o.getTransform()), T.clearRect(0, 0, l, h), m(T, n);
  const S = b * (l + 64) - 64, L = T.createLinearGradient(S, 0, S + 64, 0);
  L.addColorStop(0, "rgba(0,0,0,1)"), L.addColorStop(1, "rgba(0,0,0,0)"), T.globalCompositeOperation = "destination-in", T.fillStyle = L, T.fillRect(0, 0, l, h), T.globalCompositeOperation = "source-over", o.save(), o.setTransform(1, 0, 0, 1, 0, 0), o.drawImage(A, 0, 0), o.restore();
}
function W0(o, n, i) {
  const { W: l, H: h, S: b, C: m, cw: v, yb: A, glowAt: T, soft: S, tw: L, sy: N } = n, k = o.getTransform().a || 1, Y = (U) => {
    o.shadowColor = U ? "rgba(28,18,8,.22)" : "transparent", o.shadowBlur = U ? 4 * k : 0, o.shadowOffsetY = U ? 1.5 * k : 0;
  }, J = (U, It) => {
    const Z = Hs(U);
    return "rgba(" + Z[0] + "," + Z[1] + "," + Z[2] + "," + Math.max(0, Math.min(1, It)).toFixed(3) + ")";
  }, j = (U, It) => {
    const Z = o.createLinearGradient(0, 0, l, 0);
    Z.addColorStop(0, U[0]);
    for (let st = 0; st < U.length - 1; st++) {
      const ct = (st + It) * v, wt = (ct - L / 2) / l, O = (ct + L / 2) / l;
      wt > 0 && wt < 1 && Z.addColorStop(wt, U[st]), O > 0 && O < 1 && Z.addColorStop(O, U[st + 1]);
    }
    return Z.addColorStop(1, U[U.length - 1]), Z;
  }, H = Math.max(24, Math.ceil(l / 4)), et = (U, It) => {
    o.beginPath();
    for (let Z = 0; Z <= H; Z++) {
      const st = l * Z / H, ct = U == null ? 0 : A(st) + U;
      Z ? o.lineTo(st, ct) : o.moveTo(st, ct);
    }
    for (let Z = H; Z >= 0; Z--) {
      const st = l * Z / H;
      o.lineTo(st, A(st) + It);
    }
    o.closePath(), o.fill();
  };
  o.save(), o.fillStyle = j(b.filter((U) => !U.night).map((U) => U.sky), 0.75), o.fillRect(0, 0, l, h);
  const nt = o.createLinearGradient(0, 0, l, 0);
  for (let U = 0; U <= 64; U++) {
    const It = T(l * U / 64);
    nt.addColorStop(U / 64, J(It.c, Math.min(1, It.a)));
  }
  o.fillStyle = nt;
  for (let U = 0; U < 8; U++)
    o.globalAlpha = 1 - U / 8, et(U * 2 * N, (U + 1) * 2 * N);
  o.fillStyle = j(b.filter((U) => U.night).map((U) => U.sky), 1.25);
  const ht = Math.max(0.5, S), tt = 6;
  o.globalAlpha = 1, et(null, -ht);
  for (let U = 0; U < tt; U++)
    o.globalAlpha = 1 - (U + 0.5) / tt, et(-ht + 2 * ht * U / tt, -ht + 2 * ht * (U + 1) / tt);
  o.globalAlpha = 1;
  const q = new Path2D(R0), z = new Path2D(P0), it = new Path2D(B0), mt = new Path2D(H0);
  o.fillStyle = m.star, i.stars.forEach((U) => {
    o.globalAlpha = U.o, U.big ? (o.save(), o.translate(U.x, U.y), o.scale(U.size, U.size), o.fill(q), o.restore()) : (o.beginPath(), o.arc(U.x, U.y, 0.8, 0, Math.PI * 2), o.fill());
  }), o.globalAlpha = 1;
  const Dt = Ja(m.sun, "#ffffff", 0.55);
  i.suns.forEach((U) => {
    const It = o.createRadialGradient(U.x, U.y, 0, U.x, U.y, U.halo);
    It.addColorStop(0, J(Dt, 0.42)), It.addColorStop(0.7, J(Dt, 0)), o.fillStyle = It, o.beginPath(), o.arc(U.x, U.y, U.halo, 0, Math.PI * 2), o.fill();
    const Z = o.createLinearGradient(0, U.y - U.rad, 0, U.y + U.rad);
    Z.addColorStop(0.6, m.sun), Z.addColorStop(1, m.sunEdge), o.fillStyle = Z, Y(!0), o.beginPath(), o.arc(U.x, U.y, U.rad, 0, Math.PI * 2), o.fill(), Y(!1);
  });
  const dt = Ja(m.moon, "#ffffff", 0.6);
  i.moons.forEach((U) => {
    o.save(), o.translate(U.x - U.d / 2, U.y - U.d / 2), o.scale(U.d / 46, U.d / 46);
    const It = o.createLinearGradient(0, 6, 0, 40);
    It.addColorStop(0, dt), It.addColorStop(1, m.moon), o.fillStyle = It, Y(!0), o.fill(z), Y(!1), o.restore();
  }), i.clouds.forEach((U) => {
    o.save(), o.globalAlpha = U.o, o.translate(U.x, U.y), o.scale(U.w / 46, U.h / 30.66), o.translate(-4, -9.67), o.fillStyle = U.fill, Y(!0), o.fill(it), Y(!1), o.restore();
  }), i.fogs.forEach((U) => {
    const It = o.createLinearGradient(U.x, 0, U.x + U.w, 0);
    It.addColorStop(0, J(U.c, 0)), It.addColorStop(0.25, J(U.c, U.a)), It.addColorStop(0.75, J(U.c, U.a)), It.addColorStop(1, J(U.c, 0)), o.fillStyle = It, o.fillRect(U.x, U.y, U.w, 6 * N);
  }), o.fillStyle = m.rain, i.drops.forEach((U) => {
    o.save(), o.globalAlpha = U.o, o.translate(U.x, U.y), o.rotate(12 * Math.PI / 180), o.fillRect(-1.5, 0, 3, 9), o.restore();
  }), o.fillStyle = m.snow, i.flakes.forEach((U) => {
    o.globalAlpha = U.o, o.beginPath(), o.arc(U.x, U.y, 2.2, 0, Math.PI * 2), o.fill();
  }), o.fillStyle = m.sun, i.bolts.forEach((U) => {
    o.save(), o.globalAlpha = U.o, o.translate(U.x, U.y), o.fill(mt), o.restore();
  }), o.restore();
}
const V0 = (o) => o === "sunny" ? "clear" : o === "clear-night" ? "night" : o === "partlycloudy" ? "partly" : ["rainy", "pouring", "lightning", "lightning-rainy", "hail"].includes(o) ? "rain" : ["snowy", "snowy-rainy"].includes(o) ? "snow" : "cloudy", Fr = { s: "M41.0875 21.224C40.4398 17.9648 38.6815 15.0313 36.1125 12.9237C33.5435 10.816 30.3229 9.66488 27 9.66651C21.4608 9.66651 16.65 12.8098 14.2542 17.3907C11.4355 17.6995 8.83007 19.0382 6.93769 21.1499C5.0453 23.2616 3.99919 25.9976 4 28.8332C4 31.8832 5.2116 34.8082 7.36827 36.9649C9.52494 39.1216 12.45 40.3332 15.5 40.3332H40.4167C41.6752 40.3332 42.9213 40.0853 44.084 39.6037C45.2468 39.1221 46.3032 38.4162 47.1931 37.5263C48.083 36.6364 48.7889 35.5799 49.2705 34.4172C49.7521 33.2545 50 32.0083 50 30.7498C50 25.6898 46.0708 21.5882 41.0875 21.224Z", sp: "M41.025 27.045C40.5181 24.4943 39.142 22.1985 37.1315 20.5491C35.121 18.8996 32.6005 17.9987 30 18C25.665 18 21.9 20.46 20.025 24.045C17.8191 24.2867 15.7801 25.3344 14.2991 26.987C12.8181 28.6396 11.9994 30.7809 12 33C12 35.3869 12.9482 37.6761 14.636 39.364C16.3239 41.0518 18.6131 42 21 42H40.5C41.4849 42 42.4602 41.806 43.3701 41.4291C44.2801 41.0522 45.1069 40.4997 45.8033 39.8033C46.4997 39.1069 47.0522 38.2801 47.4291 37.3701C47.806 36.4602 48 35.4849 48 34.5C48 30.54 44.925 27.33 41.025 27.045Z", lp: "M70.8016 48.008C69.9751 43.8493 67.7316 40.1062 64.4536 37.4168C61.1755 34.7275 57.0661 33.2587 52.8261 33.2607C45.7581 33.2607 39.6196 37.2716 36.5625 43.1167C32.9659 43.5108 29.6414 45.219 27.2267 47.9135C24.8121 50.608 23.4772 54.0991 23.4783 57.7173C23.4783 61.609 25.0243 65.3414 27.7761 68.0933C30.528 70.8452 34.2604 72.3912 38.1522 72.3912H69.9456C71.5515 72.3912 73.1416 72.0749 74.6252 71.4604C76.1088 70.8458 77.4568 69.9451 78.5923 68.8096C79.7278 67.6741 80.6286 66.3261 81.2431 64.8425C81.8576 63.3589 82.1739 61.7688 82.1739 60.1629C82.1739 53.7064 77.1603 48.4727 70.8016 48.008Z", lc: "M65.3723 37.5398C64.4356 32.8266 61.8929 28.5843 58.1778 25.5364C54.4627 22.4885 49.8054 20.8238 45 20.8262C36.9897 20.8262 30.0326 25.3718 26.5679 31.9963C22.4918 32.4429 18.724 34.3788 15.9874 37.4326C13.2508 40.4864 11.738 44.443 11.7391 48.5436C11.7391 52.9542 13.4913 57.1842 16.6101 60.3031C19.7289 63.4219 23.9589 65.174 28.3696 65.174H64.4022C66.2221 65.174 68.0243 64.8155 69.7057 64.1191C71.3871 63.4226 72.9149 62.4018 74.2018 61.1149C75.4887 59.828 76.5095 58.3002 77.2059 56.6188C77.9024 54.9374 78.2609 53.1353 78.2609 51.3153C78.2609 43.9979 72.5788 38.0664 65.3723 37.5398Z", lr: "M62.9755 28.4431C62.149 24.2844 59.9055 20.5412 56.6275 17.8519C53.3494 15.1626 49.24 13.6937 45 13.6958C37.9321 13.6958 31.7935 17.7067 28.7364 23.5518C25.1398 23.9459 21.8153 25.654 19.4006 28.3485C16.986 31.043 15.6511 34.5342 15.6522 38.1523C15.6522 42.0441 17.1982 45.7765 19.9501 48.5284C22.7019 51.2802 26.4343 52.8262 30.3261 52.8262H62.1196C63.7254 52.8262 65.3155 52.5099 66.7991 51.8954C68.2827 51.2809 69.6307 50.3802 70.7662 49.2447C71.9017 48.1092 72.8025 46.7611 73.417 45.2775C74.0315 43.7939 74.3478 42.2038 74.3478 40.598C74.3478 34.1415 69.3342 28.9078 62.9755 28.4431Z" }, ks = {
  s: ["M21.0459 6.11182C19.2847 8.44583 18.2402 11.3513 18.2402 14.5005C18.2405 22.199 24.4811 28.4398 32.1797 28.4399C34.9446 28.4399 37.5211 27.634 39.6885 26.2456C38.1734 34.0818 31.2788 40.0005 23 40.0005C13.6113 40.0005 6.00026 32.3891 6 23.0005C6 14.2725 12.5775 7.08102 21.0459 6.11182Z", 6.11, 40],
  l: ["M41.1747 11.959C37.7298 16.5251 35.6875 22.2086 35.6874 28.3691C35.6874 43.4321 47.8979 55.6435 62.9608 55.6436C68.3701 55.6436 73.411 54.0676 77.6512 51.3516C74.6865 66.6826 61.197 78.2607 44.9999 78.2607C26.6305 78.2607 11.7391 63.3694 11.7391 45C11.7392 27.9244 24.6071 13.8562 41.1747 11.959Z", 11.96, 78.26],
  sp: ["M16.6201 5.0791C15.3771 6.72655 14.6397 8.7772 14.6396 11C14.6396 16.4345 19.046 20.8398 24.4805 20.8398C26.4326 20.8398 28.2502 20.2686 29.7803 19.2881C28.7119 24.821 23.8449 29 18 29C11.3726 29 6 23.6274 6 17C6 10.8393 10.6426 5.76349 16.6201 5.0791Z", 5.08, 29],
  lp: ["M32.5175 9.93848C30.0859 13.1616 28.6435 17.1729 28.6434 21.5215C28.6434 32.1541 37.2628 40.7733 47.8954 40.7734C51.7136 40.7734 55.2724 39.6622 58.2655 37.7451C56.1724 48.5666 46.6506 56.7391 35.2177 56.7393C22.251 56.7393 11.7391 46.2274 11.7391 33.2607C11.7393 21.2073 20.8226 11.2776 32.5175 9.93848Z", 9.94, 56.74]
}, uc = (o, n) => '<path class="' + n + '" d="' + o + '"/>', j0 = (o, n) => ' style="animation-delay:-' + Math.round(o * 137 % n) + 'ms"', Za = (o, n, i, l) => {
  const h = i * 0.2687;
  return '<path class="wbTwinkle" fill="#fff"' + (l < 1 ? ' opacity="' + l + '"' : "") + j0(o, 2400) + ' d="M' + o + " " + (n - i) + "L" + (o + h) + " " + (n - h) + "L" + (o + i) + " " + n + "L" + (o + h) + " " + (n + h) + "L" + o + " " + (n + i) + "L" + (o - h) + " " + (n + h) + "L" + (o - i) + " " + n + "L" + (o - h) + " " + (n - h) + 'Z"/>';
}, jp = ([o, n, i], l) => '<path class="wbMoonPath" d="' + o + '" fill="url(#' + l + ')"/><defs><linearGradient id="' + l + '" x1="0" y1="' + n + '" x2="0" y2="' + i + '" gradientUnits="userSpaceOnUse"><stop stop-color="#FFF4C7"/><stop offset="1" stop-color="#F2C95E"/></linearGradient></defs>', z0 = (o, n) => n ? '<circle class="wbSunDisc" cx="45" cy="45" r="33.26" fill="url(#' + o + ')"/><defs><linearGradient id="' + o + '" x1="12" y1="8.5" x2="67" y2="73.5" gradientUnits="userSpaceOnUse"><stop offset=".653" stop-color="#FFE100"/><stop offset="1" stop-color="#F2C159"/></linearGradient></defs>' : '<circle class="wbSunDisc" cx="23" cy="23" r="17" fill="url(#' + o + ')"/><defs><linearGradient id="' + o + '" x1="23" y1="6" x2="23" y2="40" gradientUnits="userSpaceOnUse"><stop offset=".606" stop-color="#FFE100"/><stop offset="1" stop-color="#FFAA00"/></linearGradient></defs>', G0 = (o) => (o ? ["29.35", "43.04", "56.74"].map((n, i) => '<g class="wbDrop" style="animation-delay:-' + i * 317 + 'ms"><rect class="wbAccent" x="' + n + '" y="60.65" width="5.87" height="15.65" rx="2.93" transform="rotate(12 ' + n + ' 60.65)"/></g>') : [19, 26, 33].map((n, i) => '<g class="wbDrop" style="animation-delay:-' + i * 317 + 'ms"><rect class="wbAccent" width="3.03" height="9.41" rx="1.51" transform="matrix(0.9698 0.244 -0.1768 0.9843 ' + n + ' 38)"/></g>')).join(""), $0 = (o) => (o ? [[33.67, 67.67], [47.67, 64.67], [61.67, 67.67], [40.67, 77.67], [54.67, 77.67]] : [[21.2, 42.2], [29.2, 40.2], [37.2, 42.2], [25.2, 48.2], [33.2, 48.2]]).map(([n, i], l) => '<circle class="wbFlake" style="animation-delay:-' + l * 640 + 'ms" cx="' + n + '" cy="' + i + '" r="' + (o ? 3.67 : 2.2) + '" fill="#fff"/>').join("");
function U0(o, n, i, l) {
  const h = (b) => '<g filter="url(#' + l + '-sh)">' + b + "</g>";
  return o === "clear" ? n ? h(jp(i ? ks.l : ks.s, l)) + (i ? Za(70, 20, 5.83, 1) + Za(78.33, 41.67, 3.75, 0.8) + Za(60, 71.67, 3.33, 0.6) : Za(42, 12, 3.5, 1) + Za(47, 25, 2.25, 0.8) + Za(36, 43, 2, 0.6)) : h(z0(l, i)) : o === "partly" ? h(n ? jp(i ? ks.lp : ks.sp, l) : i ? '<circle class="wbSunDisc" cx="35.22" cy="33.26" r="23.48" fill="#FFE100"/>' : '<circle class="wbSunDisc" cx="18" cy="17" r="12" fill="#FFE100"/>') + h(uc(i ? Fr.lp : Fr.sp, n ? "wbCloudLight" : "wbBright")) + (n ? i ? Za(73.33, 16.67, 4.17, 0.9) : Za(44, 10, 2.5, 0.9) : "") : o === "cloudy" ? h(uc(i ? Fr.lc : Fr.s, n ? "wbCloudLight" : "wbBright")) + (n ? i ? Za(15, 15, 3.75, 0.8) + Za(76.67, 13.33, 2.92, 0.6) : Za(9, 9, 2.25, 0.8) + Za(46, 8, 1.75, 0.6) : "") : h(uc(i ? Fr.lr : Fr.s, "wbCloudLight")) + (o === "rain" ? G0(i) : $0(i));
}
const Y0 = (o, n) => '<defs><filter id="' + o + '-sh" x="-25%" y="-25%" width="150%" height="160%"><feDropShadow dx="0" dy="' + (n ? 1.6 : 1) + '" stdDeviation="' + (n ? 1.8 : 1.1) + '" flood-color="#1c1208" flood-opacity=".22"/></filter></defs>';
function lh(o, n, i, l) {
  let h = V0(o);
  const b = h === "night" || !!i;
  h === "night" && (h = "clear");
  const m = n ? 90 : 54;
  return { k: h, night: b, svg: '<svg viewBox="0 0 ' + m + " " + m + '">' + Y0(l, n) + U0(h, b, n, l) + "</svg>" };
}
const Z0 = [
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
], Ms = (o, n) => (Z0[n % 8 * 8 + o % 8] + 0.5) / 64, bo = (o) => [parseInt(o.slice(1, 3), 16), parseInt(o.slice(3, 5), 16), parseInt(o.slice(5, 7), 16)], ia = (o, n, i) => [Math.round(o[0] + (n[0] - o[0]) * i), Math.round(o[1] + (n[1] - o[1]) * i), Math.round(o[2] + (n[2] - o[2]) * i)], _i = (o) => o < 0 ? 0 : o > 1 ? 1 : o, zp = (o, n) => {
  let i = o * 374761393 + n * 668265263 ^ 1540483477;
  return i = Math.imul(i ^ i >>> 13, 1274126177), ((i ^ i >>> 16) >>> 0) / 4294967296;
}, pr = [255, 255, 255], ua = bo("#26221e"), Gp = bo("#0288d1"), K0 = bo("#01579b"), hc = bo(Qa.cloudDay), fc = bo(Qa.cloudNight), Ss = bo(Qa.dusk), mc = bo(Qa.sunEdge), X0 = bo(Qa.sun), J0 = 10, $p = 0.3, on = 56, ch = 21;
function Q0(o) {
  const n = Array.from({ length: ch }, () => new Array(on).fill(void 0)), i = (m, v, A) => {
    n[v][m] = A;
  }, l = ia(Ss, ua, 0.35), h = ia(ua, pr, 0.22);
  for (let m = 0; m <= 6; m++) {
    const v = m < 2 ? on - 2 : on - 1;
    for (let A = 6 - m; A <= v; A++) i(A, m, m < 2 ? l : m === 6 ? h : ua);
  }
  const b = [Ss, mc, fc, bo(Qa.skyRainDay), ia(Ss, ua, 0.2), ia(o, ua, 0.35)];
  [2, 3, 2, 3, 3].forEach((m, v) => {
    const A = 9 + v * 6;
    for (let T = 0; T < m; T++) {
      const S = b[(v * 2 + T * 3) % b.length];
      for (let L = A; L < A + 5; L++)
        i(L, 7 + T * 2, ia(S, ua, 0.12)), i(L, 8 + T * 2, T === m - 1 ? ia(S, pr, 0.3) : S);
      i(A + 5, 7 + T * 2, ua), i(A + 5, 8 + T * 2, ua);
    }
  });
  for (let m = 7; m <= 12; m++) i(5, m, ua);
  i(5, 13, mc);
  for (let m = 7; m <= 14; m++) for (let v = 42; v <= 51; v++) i(v, m, v === 51 ? fc : hc);
  for (let m = 43; m <= 50; m += 2)
    i(m, 12, ua), i(m, 9, ia(ua, hc, 0.4));
  for (let m = 40; m <= 53; m++) i(m, 14, m === 40 || m === 53 ? fc : hc);
  for (let m = 15; m <= 18; m++) for (let v = 46; v <= 49; v++) i(v, m, m === 18 ? ua : m === 16 ? mc : Ss);
  for (let m = 15; m <= 19; m++) i(44, m, ua);
  return i(44, 20, X0), n;
}
function t1(o, n, i, l) {
  const h = Math.max(1, Math.round(o)), b = Math.max(1, Math.round(n)), m = new Uint8ClampedArray(h * b * 4), v = bo(l.skyClearDay), A = bo(l.skyFogDay), T = Q0(v), S = Math.round(b * 0.55), L = _i(1 - Math.log(i / $p) / Math.log(J0 / $p)), N = ia(v, A, L), k = (H) => _i((H - 0.1) / 0.9), Y = _i((1 - Math.exp(-2 / i) - 0.2) / 0.8), J = Math.round(h / 2 - on / 2), j = S + 3;
  for (let H = 0; H < b; H++) {
    const et = j - 1 - H, nt = H - j;
    for (let ht = 0; ht < h; ht++) {
      const tt = ht - J;
      let q, z;
      const it = et >= 0 && et < ch && tt >= 0 && tt < on ? T[et][tt] : void 0;
      if (it)
        q = it, z = Y;
      else if (et >= 0 && et <= 1 && tt >= 4 - et && tt <= 5 - et)
        q = ia(pr, Gp, 0.15), z = Y;
      else if (H < S) {
        const dt = _i(((H + 0.5) / S - 0.15) / 0.85) * 3, U = Math.min(3, Math.floor(dt + Ms(ht + 2, H + 5)));
        q = ia(N, pr, U * 0.1), z = L * 0.95;
      } else {
        const dt = (H - S + 0.5) / (b - S), U = Math.min(1.5, 6e-3 / (dt * dt)), It = _i(dt * 1.4) * 3, Z = Math.min(3, Math.floor(It + Ms(ht + 1, H + 6)));
        q = ia(Gp, K0, Z / 3);
        const st = 1 + Math.round(dt * 7), ct = Math.floor(ht / (st * 3)), wt = 0.06 + 0.16 * dt, O = ht % (st * 3) < st;
        O && zp(ct, H) < wt ? q = ia(q, pr, 0.18 + 0.1 * (1 - dt)) : O && dt > 0.5 && zp(ct, H - 1) < wt && (q = ia(q, ua, 0.12)), z = k(1 - Math.exp(-U / i)), nt === 0 && tt >= 3 && tt <= 8 ? (q = ia(q, pr, tt < 6 ? 0.8 : 0.45), z = Y) : nt >= 0 && nt <= 2 && tt >= on && tt < on + 40 ? ((1 - (tt - on) / 40) * (nt === 1 ? 0.9 : 0.5) > Ms(ht, H + 3) && (q = ia(q, pr, 0.5)), z = Y) : nt === 0 && tt >= 6 && tt < on && (q = ia(q, ua, tt % 2 === 0 ? 0.35 : 0.2), z = Y);
      }
      const mt = z > Ms(ht, H) ? A : q, Dt = (H * h + ht) * 4;
      m[Dt] = mt[0], m[Dt + 1] = mt[1], m[Dt + 2] = mt[2], m[Dt + 3] = 255;
    }
  }
  return { data: m, w: h, h: b };
}
const e1 = {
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
}, a1 = 1.6;
function o1(o, n) {
  const i = o ? e1[String(o).toUpperCase()] : void 0;
  if (!i || !(n > 0)) return;
  const l = (b) => Math.abs(Math.log(b[2] / n)), h = i.reduce((b, m) => l(m) < l(b) ? m : b);
  return l(h) <= Math.log(a1) ? { from: h[0], to: h[1], km: h[2] } : void 0;
}
const n1 = (o, n) => n === "mi" ? o * 1.609344 : n === "m" ? o / 1e3 : n === "ft" ? o * 3048e-7 : n === "yd" ? o * 9144e-7 : o, r1 = (o) => o < 1 ? "very_poor" : o < 4 ? "poor" : o < 10 ? "moderate" : o < 20 ? "good" : o < 40 ? "very_good" : "excellent", Fe = {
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
}, qe = { standard: "cubic-bezier(.2,0,0,1)", land: "cubic-bezier(.34,1.46,.64,1)", spring: "cubic-bezier(.2,1.2,.4,1)", soft: "cubic-bezier(.4,0,.2,1)", exit: "cubic-bezier(.4,0,1,1)" }, $e = () => {
  var o;
  return !!((o = window.matchMedia) != null && o.call(window, "(prefers-reduced-motion: reduce)").matches);
};
function i1() {
  const { pivot: o, slider: n, iconbtn: i, warp: l, outline: h } = Fe;
  return [
    ["--pv-persp", o.persp + "px"],
    ["--pv-shine", o.shine / 100],
    ["--pv-size", o.size + "%"],
    ["--pv-ret", o.ret + "ms"],
    ["--pv-ease", qe[o.ease]],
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
  ].map(([b, m]) => b + ":" + m).join(";");
}
const gc = ":is(button.primary,button.pill,.hcBtn,.wbRangeBtn,.activityRow.tap,.hcRow,a.hcRow)", s1 = "#homeView :is(.tfAreaPanel,.tfRoomTile.tfBoardItem)", l1 = 300, Os = (o) => Math.min(1, l1 / Math.max(1, o)), bc = (o, n) => 1 + (n / 100 - 1) * Os(o.offsetWidth);
function c1(o, n) {
  n.style.cssText += ";" + i1();
  let i = null;
  const l = (S) => {
    S.classList.remove("mvMoving", "mvLit"), S.style.setProperty("--rx", "0deg"), S.style.setProperty("--ry", "0deg"), S.style.setProperty("--sc", 1), S._down = !1;
  };
  o.addEventListener("pointermove", (S) => {
    var H, et;
    const L = S.pointerType === "touch" || $e() ? null : (et = (H = S.target).closest) == null ? void 0 : et.call(H, gc);
    if (i && i !== L && l(i), i = L, !L || L.disabled) return;
    const N = Fe.pivot, k = L.getBoundingClientRect(), Y = (S.clientX - k.left) / k.width, J = (S.clientY - k.top) / k.height, j = 1;
    L.classList.add("mvPv", "mvMoving", "mvLit"), L.style.setProperty("--pv-persp", N.persp / Os(Math.max(L.offsetWidth, L.offsetHeight)) + "px"), L.style.setProperty("--ry", (j * (Y - 0.5) * 2 * N.tilt * Os(L.offsetWidth)).toFixed(3) + "deg"), L.style.setProperty("--rx", (j * -(J - 0.5) * 2 * N.tilt * Os(L.offsetHeight)).toFixed(3) + "deg"), L.style.setProperty("--mx", (Y * 100).toFixed(1) + "%"), L.style.setProperty("--my", (J * 100).toFixed(1) + "%"), L._down || L.style.setProperty("--sc", bc(L, N.lift));
  }, { passive: !0 }), o.addEventListener("pointerout", (S) => {
    i && !i.contains(S.relatedTarget) && (l(i), i = null);
  }), o.addEventListener("pointerdown", (S) => {
    var N, k;
    const L = $e() ? null : (k = (N = S.target).closest) == null ? void 0 : k.call(N, gc);
    L && (L._down = !0, L.classList.add("mvPv"), L.classList.remove("mvMoving"), L.style.setProperty("--sc", bc(L, Fe.pivot.press)));
  }), o.addEventListener("pointerup", (S) => {
    var N, k;
    const L = (k = (N = S.target).closest) == null ? void 0 : k.call(N, gc);
    L && (L._down = !1, L.style.setProperty("--sc", S.pointerType === "touch" ? 1 : bc(L, Fe.pivot.lift)));
  });
  let h = null;
  o.addEventListener("pointerover", (S) => {
    var L, N, k;
    S.pointerType !== "touch" && ((k = (N = (L = S.target).closest) == null ? void 0 : N.call(L, ".tfBar")) == null || k.classList.add("mvHover"));
  }), o.addEventListener("pointerout", (S) => {
    var N, k;
    const L = (k = (N = S.target).closest) == null ? void 0 : k.call(N, ".tfBar");
    L && !L.contains(S.relatedTarget) && L !== h && L.classList.remove("mvHover");
  }), o.addEventListener("pointerdown", (S) => {
    var N, k;
    const L = (k = (N = S.target).closest) == null ? void 0 : k.call(N, ".tfBar");
    L && (h = L, L.classList.add("mvHold"));
  });
  const b = (S) => {
    if (!h) return;
    h.classList.remove("mvHold");
    const L = h.getBoundingClientRect();
    (S.pointerType === "touch" || S.clientX < L.left || S.clientX > L.right || S.clientY < L.top || S.clientY > L.bottom) && h.classList.remove("mvHover"), h = null;
  };
  window.addEventListener("pointerup", b, !0), window.addEventListener("pointercancel", b, !0), o.addEventListener("focusin", (S) => {
    var L, N;
    (N = (L = S.target).matches) != null && N.call(L, ".tfBar:focus-visible") && S.target.classList.add("mvHover");
  }), o.addEventListener("focusout", (S) => {
    var L;
    (L = S.target.classList) == null || L.remove("mvHover", "mvHold");
  }), o.addEventListener("keydown", (S) => {
    var N, k;
    const L = (k = (N = S.target).closest) == null ? void 0 : k.call(N, ".tfBar");
    !L || !["ArrowRight", "ArrowUp", "ArrowLeft", "ArrowDown", "PageUp", "PageDown", "Home", "End"].includes(S.key) || (L.classList.add("mvHold"), clearTimeout(L._k), L._k = setTimeout(() => L.classList.remove("mvHold"), 350));
  }), o.addEventListener("click", (S) => {
    var N, k;
    const L = (k = (N = S.target).closest) == null ? void 0 : k.call(N, "button.tfIcon[data-act]");
    L && d1(L);
  });
  let m = null;
  const v = (S, L, N) => {
    S.querySelector(":scope>.mvEdge") || S.insertAdjacentHTML("afterbegin", '<span class="mvEdgeFill" aria-hidden="true"></span><span class="mvEdge" aria-hidden="true"><i></i></span>');
    const k = S.getBoundingClientRect(), Y = k.width / 2, J = k.height / 2, j = L.clientX - k.left - Y, H = L.clientY - k.top - J, et = j ? Y / Math.abs(j) : 1 / 0, nt = H ? J / Math.abs(H) : 1 / 0, ht = Math.min(Math.max(1 / Math.min(et, nt), 0), 1);
    let tt = Math.atan2(H, j) * 180 / Math.PI + 90;
    tt < 0 && (tt += 360);
    const q = N ? 100 : ht * 100;
    S.style.setProperty("--edge-proximity", q.toFixed(3)), S.style.setProperty("--cursor-angle", tt.toFixed(3) + "deg"), S.classList.toggle("mvLitEdge", N || q >= Fe.outline.lightAt);
  }, A = (S) => {
    S.classList.remove("mvLitEdge"), S.style.setProperty("--edge-proximity", "0"), S._down = !1;
  }, T = (S) => {
    var N;
    const L = (N = S.closest) == null ? void 0 : N.call(S, s1);
    return L && !n.classList.contains("tfEditing") ? L : null;
  };
  o.addEventListener("pointermove", (S) => {
    if (S.pointerType === "touch") return;
    const L = T(S.target);
    m && m !== L && A(m), m = L, L && !L._down && v(L, S, !1);
  }, { passive: !0 }), o.addEventListener("pointerout", (S) => {
    m && !m.contains(S.relatedTarget) && (A(m), m = null);
  }), o.addEventListener("pointerdown", (S) => {
    const L = T(S.target);
    L && Fe.outline.press && (L._down = !0, v(L, S, !0));
  }), o.addEventListener("pointerup", (S) => {
    const L = T(S.target);
    L && (L._down = !1, S.pointerType === "touch" ? A(L) : v(L, S, !1));
  }), new MutationObserver((S) => {
    var L;
    for (const N of S) {
      const k = N.target;
      if (N.type === "attributes") {
        (L = k.classList) != null && L.contains("tfMoreBackdrop") && !k.hidden && N.oldValue !== null && Up(k);
        continue;
      }
      N.addedNodes.forEach((Y) => {
        Y.nodeType === 1 && Y.classList.contains("tfMoreBackdrop") && !Y.hidden && Up(Y);
      });
    }
  }).observe(n, { childList: !0, subtree: !0, attributes: !0, attributeFilter: ["hidden"], attributeOldValue: !0 });
}
const dh = (o) => o.closest("[data-k],.tfMore,.tfMorePair") || o.getRootNode();
function ph(o, n) {
  const i = [];
  for (let l = o; l && l !== n && l.parentNode; l = l.parentNode) i.unshift([...l.parentNode.children].indexOf(l));
  return i;
}
const uh = (o, n) => n.reduce((i, l) => i == null ? void 0 : i.children[l], o);
function d1(o) {
  var k;
  if ($e() || o._warp) return;
  const n = Fe.warp, i = n.amount / 100, l = o.firstElementChild;
  if (!l) return;
  const h = { squash: { scale: 1 + 0.35 * i + " " + (1 - 0.55 * i) }, pinch: { scale: String(1 - 0.5 * i) }, twist: { rotate: 140 * i + "deg", scale: String(1 - 0.35 * i) }, flip: { rotate: "y 90deg" } }[n.style], b = "blur(" + 2 * i + "px)", m = o.getRootNode(), v = dh(o), A = (k = v.dataset) == null ? void 0 : k.k, T = ph(o, v), S = o.getAttribute("aria-pressed") + "|" + o.dataset.act;
  o._warp = 1;
  const L = l.animate([{ scale: "1", rotate: "none", filter: "blur(0px)" }, { ...h, filter: b }], { duration: n.win, easing: qe.exit, fill: "forwards" }), N = performance.now();
  L.finished.then(() => {
    const Y = () => {
      var ht, tt;
      const J = A ? v.isConnected ? v : (ht = m.querySelector) == null ? void 0 : ht.call(m, '[data-k="' + CSS.escape(A) + '"]') : v, j = J && uh(J, T);
      if (j === o && o.getAttribute("aria-pressed") + "|" + o.dataset.act === S && performance.now() - N < 420) {
        requestAnimationFrame(Y);
        return;
      }
      (((tt = j == null ? void 0 : j.matches) != null && tt.call(j, "button.tfIcon") ? j : o).firstElementChild || l).animate([{ ...h, filter: b }, { scale: "1", rotate: "none", filter: "blur(0px)" }], { duration: n.wout, easing: qe[n.ease] }), L.cancel(), o._warp = 0;
    };
    Y();
  });
}
const hh = (o) => {
  let n = "M" + o[0][0].toFixed(1) + " " + o[0][1].toFixed(1);
  for (let i = 0; i < o.length - 1; i++) {
    const l = o[i - 1] || o[i], h = o[i], b = o[i + 1], m = o[i + 2] || b, v = [h[0] + (b[0] - l[0]) / 6, h[1] + (b[1] - l[1]) / 6], A = [b[0] - (m[0] - h[0]) / 6, b[1] - (m[1] - h[1]) / 6];
    n += "C" + v.map((T) => T.toFixed(1)).join(" ") + " " + A.map((T) => T.toFixed(1)).join(" ") + " " + b.map((T) => T.toFixed(1)).join(" ");
  }
  return n;
}, fh = (o, n, i, l = "mvGrid") => [0, 1, 2].map((h) => {
  const b = (n + (i - n) * h / 2).toFixed(1);
  return '<line class="' + l + '" x1="0" x2="' + o + '" y1="' + b + '" y2="' + b + '"/>';
}).join("");
function mh(o, n = o.querySelector(".mvLine"), i = o.querySelectorAll(".mvArea,.mvDot")) {
  if ($e() || !(n != null && n.getTotalLength)) return;
  const l = Fe.graphs, h = n.getTotalLength();
  n.animate([{ strokeDasharray: h, strokeDashoffset: h }, { strokeDasharray: h, strokeDashoffset: 0 }], { duration: l.draw, easing: qe.standard }), [...i].forEach((b, m) => b.animate([{ opacity: 0 }, { opacity: 1 }], { duration: l.draw * 0.6, delay: l.draw * 0.3 + m * 12, easing: qe.standard, fill: "backwards" }));
}
function Di(o, n, i, l, h) {
  if (o.getAnimations().forEach((S) => S.cancel()), o.style.left = l + "px", o.style.width = h + "px", $e() || n === l && i === h) return;
  const b = Fe.tabs, m = b.stretch / 100, v = (S, L) => ({ left: S + "px", width: L + "px" }), T = l > n ? v(n + (l - n) * (0.15 * (1 - m)), l + h - (n + (l - n) * (0.15 * (1 - m)))) : v(l, n + i - l - (n - l) * (0.15 * (1 - m)));
  o.animate([v(n, i), { offset: 0.5, ...T }, v(l, h)], { duration: b.dur, easing: qe.standard });
}
function p1(o) {
  const n = ":is(.themeChoice,.wbSegments,.tfHeightTabs,.hcSeg,.tfSeg)", i = (h) => h.querySelector(':scope>[aria-pressed="true"],:scope>[aria-checked="true"],:scope>.active'), l = (h, b) => b ? [...h.children].indexOf(b) : -1;
  o.addEventListener("click", (h) => {
    var et, nt, ht;
    const b = (nt = (et = h.target).closest) == null ? void 0 : nt.call(et, n + ">button"), m = b == null ? void 0 : b.parentElement;
    if (!m || $e() || b.disabled) return;
    const v = i(m);
    if (!v || v === b) return;
    const A = l(m, v), T = m.getBoundingClientRect(), S = v.getBoundingClientRect(), L = getComputedStyle(v).borderRadius, N = m.getRootNode(), k = dh(m), Y = (ht = k.dataset) == null ? void 0 : ht.k, J = ph(m, k), j = performance.now(), H = () => {
      var U, It, Z;
      const tt = Y && !k.isConnected ? (U = N.querySelector) == null ? void 0 : U.call(N, '[data-k="' + CSS.escape(Y) + '"]') : k, q = tt && uh(tt, J), z = (It = q == null ? void 0 : q.matches) != null && It.call(q, n) ? i(q) : null;
      if (!z || l(q, z) === A) {
        performance.now() - j < 700 && requestAnimationFrame(H);
        return;
      }
      const it = q.getBoundingClientRect(), mt = z.getBoundingClientRect(), Dt = getComputedStyle(z);
      (Z = q.querySelector(":scope>.mvSegInd")) == null || Z.remove();
      const dt = document.createElement("span");
      dt.className = "mvSegInd", dt.style.cssText = "top:" + (mt.top - it.top - q.clientTop) + "px;height:" + mt.height + "px;border-radius:" + L + ";background:" + Dt.backgroundColor + ";box-shadow:" + Dt.boxShadow, getComputedStyle(q).position === "static" && (q.style.position = "relative"), q.prepend(dt), q.classList.add("mvSegMoving"), Di(dt, S.left - T.left - q.clientLeft, S.width, mt.left - it.left - q.clientLeft, mt.width), clearTimeout(q._seg), q._seg = setTimeout(() => {
        dt.remove(), q.classList.remove("mvSegMoving");
      }, Fe.tabs.dur + 20);
    };
    requestAnimationFrame(H);
  }, !0);
}
const gh = (o) => getComputedStyle(o).placeItems.startsWith("end");
function Up(o) {
  const n = o.firstElementChild;
  if ($e() || !n || n.classList.contains("still")) return;
  const i = Fe.dialog;
  o.animate([{ opacity: 0, backdropFilter: "blur(0px)" }, { opacity: 1, backdropFilter: "blur(" + i.blur + "px)" }], { duration: i.open, easing: qe.standard }), n.style.animation = "none", n.animate(gh(o) ? [{ transform: "translateY(100%)" }, { transform: "none" }] : [{ opacity: 0, transform: "scale(" + i.from / 100 + ")" }, { opacity: 1, transform: "none" }], { duration: i.open, easing: qe[i.ease] }), [...(n.classList.contains("tfMorePair") && n.querySelector(".tfMore") || n).children].forEach((h, b) => h.animate([{ opacity: 0 }, { opacity: 1 }], { duration: i.open * 0.6, delay: i.open * 0.35 + b * 40, easing: qe.standard, fill: "backwards" }));
}
function u1(o, n) {
  const i = o == null ? void 0 : o.firstElementChild;
  if ($e() || !i || o.hidden || o._closing) {
    n();
    return;
  }
  const l = Fe.dialog;
  o._closing = !0, o.style.pointerEvents = "none", o.animate([{ opacity: 1, backdropFilter: "blur(" + l.blur + "px)" }, { opacity: 0, backdropFilter: "blur(0px)" }], { duration: l.close, easing: qe.exit, fill: "forwards" });
  const h = i.animate(gh(o) ? [{ transform: "none" }, { transform: "translateY(100%)" }] : [{ opacity: 1, transform: "none" }, { opacity: 0, transform: "scale(" + l.from / 100 + ")" }], { duration: l.close, easing: qe.exit, fill: "forwards" });
  let b = !1;
  const m = () => {
    b || (b = !0, o._closing = !1, o.style.pointerEvents = "", o.getAnimations().forEach((v) => v.cancel()), i.getAnimations().forEach((v) => v.cancel()), n());
  };
  h.finished.then(m, m), setTimeout(m, l.close + 80);
}
const h1 = '<span class="mvTick" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M20 6L9 17L4 12" pathLength="1"/></svg></span>';
function f1(o, n) {
  o.replaceChildren(), o.insertAdjacentHTML("afterbegin", h1), o.appendChild(Object.assign(document.createElement("span"), { className: "mvToastText", textContent: n }));
}
function m1(o) {
  if ($e()) return;
  const n = Fe.confirm;
  o.animate([{ opacity: 0, translate: "0 18px" }, { opacity: 1, translate: "0 0" }], { duration: n.dur, easing: qe.spring });
  const i = o.querySelector(".mvTick path");
  i && n.draw && i.animate([{ strokeDasharray: "1", strokeDashoffset: "1" }, { strokeDasharray: "1", strokeDashoffset: "0" }], { duration: 420, delay: n.dur * 0.5, easing: qe.standard, fill: "backwards" });
}
const wc = (o, n, i, l, h = 1) => (o + n * i * h) * Math.pow(l, h);
function vc(o) {
  const n = Fe.drag.squash / 100;
  !o || $e() || !n || o.animate([{ transform: "scale(" + (1 + n * 0.4) + "," + (1 - n) + ")" }, { transform: "scale(" + (1 - n * 0.1) + "," + (1 + n * 0.24) + ")" }, { transform: "none" }], { duration: 340, easing: "ease-out" });
}
function Yp(o) {
  if (!o || $e()) return;
  const n = Fe.expand;
  [...o.children].slice(1).forEach((i, l) => i.animate([{ opacity: 0, transform: "translateY(6px)" }, { opacity: 1, transform: "none" }], { duration: 260, delay: n.delay + l * n.stagger, easing: "cubic-bezier(.2,0,0,1)", fill: "backwards" }));
}
const Ke = 6e4, ce = 36e5, Sa = 864e5, Ei = 1440, g1 = 6, b1 = 10 * Ke, Zp = 3, w1 = 3, _s = { day: [6, 22], waking: [7, 23], all: [0, 24] }, v1 = [[-5, [91, 141, 239]], [5, [79, 195, 230]], [12, [95, 211, 160]], [18, [255, 211, 77]], [24, [255, 159, 67]], [30, [255, 91, 79]]], y1 = "M6.5 18.5h11a4 4 0 0 0 .4-7.98 5.5 5.5 0 0 0-10.6-1.1A4.5 4.5 0 0 0 6.5 18.5Z", Kp = (o, n, i, l) => '<circle cx="' + o + '" cy="' + n + '" r="' + i + '"/><path d="' + [0, 45, 90, 135, 180, 225, 270, 315].map((h) => {
  const b = Math.cos(h * Math.PI / 180), m = Math.sin(h * Math.PI / 180), v = i + 2, A = i + 2 + l;
  return "M" + (o + b * v).toFixed(2) + " " + (n + m * v).toFixed(2) + "L" + (o + b * A).toFixed(2) + " " + (n + m * A).toFixed(2);
}).join("") + '"/>', Ko = (o) => '<path d="' + y1 + '"' + (o ? ' transform="' + o + '"' : "") + "/>", Xo = (o) => '<path d="' + o + '"/>', Xp = '<path d="M19.5 14.5A7.5 7.5 0 1 1 9.5 4.5a6 6 0 0 0 10 10Z"/>';
function x1(o, n) {
  const i = "translate(0,-3)";
  switch (o) {
    case "sunny":
      return n ? Xp : Kp(12, 12, 4, 2.5);
    case "clear-night":
      return Xp;
    case "partlycloudy":
      return (n ? '<path d="M11.5 9.5A4.5 4.5 0 1 1 6 4a3.6 3.6 0 0 0 5.5 5.5Z"/>' : Kp(7.5, 7.5, 2.6, 1.4)) + Ko("translate(3.6,3) scale(.85)");
    case "cloudy":
      return Ko();
    case "fog":
      return Xo("M4 8.5h16M3 12.5h18M5 16.5h14");
    case "rainy":
      return Ko(i) + Xo("M8.5 18.5 7.5 21M12.5 18.5l-1 2.5M16.5 18.5l-1 2.5");
    case "pouring":
      return Ko(i) + Xo("M7.5 18.5 6 22M11 18.5 9.5 22M14.5 18.5 13 22M18 18.5 16.5 22");
    case "snowy":
      return Ko(i) + Xo("M8 20h.01M12 21.5h.01M16 20h.01");
    case "snowy-rainy":
      return Ko(i) + Xo("M8.5 18.5 7.5 21M12 21h.01M16.5 18.5l-1 2.5");
    case "hail":
      return Ko(i) + '<circle cx="8" cy="20.5" r="1"/><circle cx="12" cy="21.5" r="1"/><circle cx="16" cy="20.5" r="1"/>';
    case "lightning":
      return Ko(i) + Xo("M12.5 16 10.5 19.5h3l-2 3");
    case "lightning-rainy":
      return Ko(i) + Xo("M12.5 16 10.5 19.5h3l-2 3M7.5 18.5l-1 2.5M17.5 18.5l-1 2.5");
    case "windy":
    case "windy-variant":
      return Xo("M3 8.5h10.5a2.5 2.5 0 1 0-2.5-2.5M3 12h15.5a2.5 2.5 0 1 1-2.5 2.5M3 15.5h8");
    default:
      return '<circle cx="12" cy="12" r="8"/>' + Xo("M12 8v5M12 16h.01");
  }
}
const yc = (o, n) => '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + x1(o, n) + "</svg>", k1 = /* @__PURE__ */ new Set(["rainy", "pouring", "lightning", "lightning-rainy", "hail", "snowy", "snowy-rainy"]), M1 = 30 * Ke, S1 = 7, _1 = 3, Jp = 1, C1 = Ke, A1 = 15 * Ke, L1 = 5, de = {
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
}, jc = 7, Qo = 256, T1 = 3, Qp = 700, D1 = 1800, bh = 5 * Ke;
let Cs = null, tu = 0, Ci = null;
function E1() {
  return Cs && Date.now() - tu < bh ? Promise.resolve(Cs) : Ci || (Ci = fetch("https://api.rainviewer.com/public/weather-maps.json").then((o) => o.ok ? o.json() : Promise.reject(new Error(String(o.status)))).then((o) => {
    var l, h;
    const n = (((l = o.radar) == null ? void 0 : l.past) || []).slice(-6), i = (((h = o.radar) == null ? void 0 : h.nowcast) || []).slice(0, T1);
    return Cs = { host: o.host, frames: [...n.map((b) => ({ ...b, past: !0 })), ...i] }, tu = Date.now(), Cs;
  }).finally(() => {
    Ci = null;
  }), Ci);
}
function B1(o, n, i, l) {
  const h = jc, b = 2 ** h, m = o * Math.PI / 180, v = (n + 180) / 360 * b * Qo, A = (1 - Math.log(Math.tan(m) + 1 / Math.cos(m)) / Math.PI) / 2 * b * Qo, T = v - i / 2, S = A - l / 2, L = [];
  for (let N = Math.floor(T / Qo); N <= Math.floor((T + i - 1) / Qo); N++) for (let k = Math.floor(S / Qo); k <= Math.floor((S + l - 1) / Qo); k++)
    k < 0 || k >= b || L.push({ x: (N % b + b) % b, y: k, left: N * Qo - T, top: k * Qo - S });
  return L;
}
const P1 = {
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
}, R1 = ["n", "nne", "ne", "ene", "e", "ese", "se", "sse", "s", "ssw", "sw", "wsw", "w", "wnw", "nw", "nnw"], H1 = Object.keys(kt.phases), O1 = { low: "var(--success-color, #43a047)", moderate: "var(--warning-color, #ffa600)", high: "var(--orange-color, #ff9800)", very_high: "var(--error-color, #db4437)", extreme: "var(--purple-color, #926bc7)" }, eu = { good: "var(--success-color, #43a047)", fair: "var(--lime-color, #cddc39)", moderate: "var(--warning-color, #ffa600)", poor: "var(--orange-color, #ff9800)", very_poor: "var(--error-color, #db4437)", extremely_poor: "var(--purple-color, #926bc7)" }, wh = [["good", 15], ["fair", 25], ["moderate", 37.5], ["poor", 50], ["very_poor", 75], ["extremely_poor", 1 / 0]], As = 100, au = "µg/m³", N1 = "weather_alerts.air_quality_pollen", Ws = ["aqi", "pm25", "pm10", "nitrogen_dioxide", "ozone"], I1 = { "m/s": 1, "km/h": 1 / 3.6, mph: 0.44704, kn: 0.514444, "ft/s": 0.3048 }, F1 = [0.5, 1.6, 3.4, 5.5, 8, 10.8, 13.9, 17.2, 20.8, 24.5, 28.5, 32.7], q1 = { hPa: 1, mbar: 1, kPa: 10, inHg: 33.8639, mmHg: 1.33322 }, W1 = { daily: 1, hourly: 2 }, Ct = (o) => String(o ?? "").replace(/[&<>"']/g, (n) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[n]), na = (o, n) => o.replace(/\{(\w+)\}/g, (i, l) => n[l] ?? ""), en = (o) => '<svg class="wbIcon" viewBox="0 0 24 24" aria-hidden="true"><path d="' + o + '"/></svg>', ou = /* @__PURE__ */ new Map();
function vh(o) {
  let n = ou.get(o);
  if (n === void 0) {
    const i = "http://www.w3.org/2000/svg", l = document.createElementNS(i, "svg"), h = document.createElementNS(i, "path");
    l.setAttribute("viewBox", "0 0 24 24"), l.style.cssText = "position:absolute;width:24px;height:24px;visibility:hidden;pointer-events:none", h.setAttribute("d", o), l.append(h), document.body.append(l);
    const b = h.getBBox();
    l.remove();
    const m = Math.max(b.width, b.height), v = m ? 26 * 24 / m : 0, A = v / 24;
    n = m ? "width:" + v.toFixed(2) + "px;height:" + v.toFixed(2) + "px;translate:" + ((12 - b.x - b.width / 2) * A).toFixed(2) + "px " + ((12 - b.y - b.height / 2) * A).toFixed(2) + "px" : "", ou.set(o, n);
  }
  return n ? '<svg class="wbIcon" viewBox="0 0 24 24" aria-hidden="true" style="' + n + '"><path d="' + o + '"/></svg>' : en(o);
}
const V1 = () => {
  var o;
  return !!((o = window.matchMedia) != null && o.call(window, "(prefers-reduced-motion: reduce)").matches);
}, be = (o) => o != null && o !== "" && Number.isFinite(Number(o)), nu = /* @__PURE__ */ new Map(), ru = /* @__PURE__ */ new Map(), xc = /* @__PURE__ */ new WeakMap(), j1 = (o) => {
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
function ee(o, n, i) {
  const l = Number(o);
  if (Number.isNaN(l)) return String(o);
  const h = (n == null ? void 0 : n.number_format) === "none", b = { maximumFractionDigits: 2, ...i, ...h ? { useGrouping: !1 } : {} }, m = h ? "en-US" : j1(n), v = JSON.stringify([m, b]);
  let A = nu.get(v);
  if (!A) {
    try {
      A = new Intl.NumberFormat(m, b);
    } catch {
      A = new Intl.NumberFormat(void 0, b);
    }
    nu.set(v, A);
  }
  return A.format(l);
}
const $c = (o) => {
  var n;
  return ((n = o == null ? void 0 : o.locale) == null ? void 0 : n.language) || (o == null ? void 0 : o.language) || void 0;
};
function z1(o) {
  if (!o) return (/* @__PURE__ */ new Date("January 1, 2023 22:00:00")).toLocaleString().includes("10");
  if (xc.has(o)) return xc.get(o);
  const n = o.time_format, i = n === "language" || n === "system" || !n ? (/* @__PURE__ */ new Date("January 1, 2023 22:00:00")).toLocaleString(n === "language" ? o.language : void 0).includes("10") : n === "12";
  return xc.set(o, i), i;
}
const yh = (o) => {
  var n, i;
  return ((n = o == null ? void 0 : o.locale) == null ? void 0 : n.time_zone) === "server" && ((i = o == null ? void 0 : o.config) != null && i.time_zone) ? o.config.time_zone : void 0;
};
function xh(o, n) {
  const i = JSON.stringify([o, n]);
  let l = ru.get(i);
  if (!l) {
    try {
      l = new Intl.DateTimeFormat(o, n);
    } catch {
      l = new Intl.DateTimeFormat(void 0, { ...n, timeZone: void 0 });
    }
    ru.set(i, l);
  }
  return l;
}
const oa = (o, n) => xh($c(n), { hour: "numeric", minute: "2-digit", hourCycle: z1(n == null ? void 0 : n.locale) ? "h12" : "h23", timeZone: yh(n) }).format(o), iu = (o, n) => xh($c(n), { weekday: "short", timeZone: yh(n) }).format(o), G1 = (o, n) => o.toLocaleDateString($c(n), { weekday: "narrow" }), Ae = (o, n) => be(n) ? ee(Math.round(Number(n)), o.locale) + "°" : "–", Mn = (o) => {
  const n = new Date(o);
  return n.setHours(0, 0, 0, 0), n;
}, qr = (o, n) => o.getFullYear() === n.getFullYear() && o.getMonth() === n.getMonth() && o.getDate() === n.getDate(), ha = Math.PI / 180, $1 = 2440588, U1 = 2451545, Vs = ha * 23.4397, Y1 = 149598e3, Z1 = -0.833 * ha, K1 = 0.133 * ha, su = 5 * Ke, kh = (o) => o.getTime() / Sa - 0.5 + $1 - U1, Mh = (o, n) => Math.atan2(Math.sin(o) * Math.cos(Vs) - Math.tan(n) * Math.sin(Vs), Math.cos(o)), Sh = (o, n) => Math.asin(Math.sin(n) * Math.cos(Vs) + Math.cos(n) * Math.sin(Vs) * Math.sin(o)), X1 = (o, n) => ha * (280.16 + 360.9856235 * o) - n, J1 = (o, n, i) => Math.asin(Math.sin(n) * Math.sin(i) + Math.cos(n) * Math.cos(i) * Math.cos(o));
function _h(o) {
  const n = ha * (357.5291 + 0.98560028 * o), i = ha * (1.9148 * Math.sin(n) + 0.02 * Math.sin(2 * n) + 3e-4 * Math.sin(3 * n)), l = n + i + ha * 102.9372 + Math.PI;
  return { ra: Mh(l, 0), dec: Sh(l, 0), dist: Y1 };
}
function Ch(o) {
  const n = ha * (218.316 + 13.176396 * o), i = ha * (134.963 + 13.064993 * o), l = ha * (93.272 + 13.22935 * o), h = n + ha * 6.289 * Math.sin(i), b = ha * 5.128 * Math.sin(l);
  return { ra: Mh(h, b), dec: Sh(h, b), dist: 385001 - 20905 * Math.cos(i) };
}
const Ah = (o, n, i, l) => {
  const h = kh(n), b = o(h);
  return J1(X1(h, ha * -l) - b.ra, ha * i, b.dec);
}, js = (o, n, i) => Ah(_h, o, n, i), Q1 = (o, n, i) => Ah(Ch, o, n, i);
function Lh(o, n, i, l) {
  const h = {};
  let b = i.getTime(), m = o(i) - n;
  for (let v = b + su; v <= l.getTime(); v += su) {
    const A = o(new Date(v)) - n;
    if (m < 0 != A < 0) {
      const T = new Date(b + (v - b) * m / (m - A));
      A > 0 ? h.rise ?? (h.rise = T) : h.set ?? (h.set = T);
    }
    b = v, m = A;
  }
  return h;
}
const Th = (o) => {
  const n = Mn(o);
  return [n, new Date(n.getTime() + Sa)];
}, tg = (o, n, i) => Lh((l) => js(l, n, i), Z1, ...Th(o)), eg = (o, n, i) => Lh((l) => Q1(l, n, i), K1, ...Th(o));
function kc(o) {
  const n = kh(o), i = _h(n), l = Ch(n), h = Math.acos(Math.sin(i.dec) * Math.sin(l.dec) + Math.cos(i.dec) * Math.cos(l.dec) * Math.cos(i.ra - l.ra)), b = Math.atan2(i.dist * Math.sin(h), l.dist - i.dist * Math.cos(h)), m = Math.atan2(Math.cos(i.dec) * Math.sin(i.ra - l.ra), Math.sin(i.dec) * Math.cos(l.dec) - Math.cos(i.dec) * Math.sin(l.dec) * Math.cos(i.ra - l.ra));
  return { fraction: (1 + Math.cos(b)) / 2, phase: 0.5 + 0.5 * b * (m < 0 ? -1 : 1) / Math.PI };
}
const ag = (o) => {
  const n = o * 28;
  return n < 0.5 || n > 27.5 ? "new_moon" : n < 6.5 ? "waxing_crescent" : n < 7.5 ? "first_quarter" : n < 13.5 ? "waxing_gibbous" : n < 14.5 ? "full_moon" : n < 20.5 ? "waning_gibbous" : n < 21.5 ? "last_quarter" : "waning_crescent";
}, Gr = (o) => {
  const n = o == null ? void 0 : o.config;
  return n && be(n.latitude) && be(n.longitude) ? { lat: Number(n.latitude), lon: Number(n.longitude) } : null;
};
function Wr(o, n) {
  var T, S, L;
  const i = Gr(o), l = i ? tg(n, i.lat, i.lon) : {}, h = (T = o == null ? void 0 : o.states) == null ? void 0 : T["sun.sun"], b = Mn(n).getTime(), m = (N) => {
    const k = N ? new Date(N) : null;
    return k && Number.isFinite(k.getTime()) && Mn(k).getTime() === b ? k : null;
  }, v = m((S = h == null ? void 0 : h.attributes) == null ? void 0 : S.next_rising), A = m((L = h == null ? void 0 : h.attributes) == null ? void 0 : L.next_setting);
  return v && (l.rise = v), A && (l.set = A), l;
}
function og(o) {
  var l;
  const n = (l = o == null ? void 0 : o.states) == null ? void 0 : l["sun.sun"];
  if ((n == null ? void 0 : n.state) === "below_horizon" || (n == null ? void 0 : n.state) === "above_horizon") return n.state === "below_horizon";
  const i = Gr(o);
  return i ? js(/* @__PURE__ */ new Date(), i.lat, i.lon) < 0 : !1;
}
const ur = (o) => !!o && o.state !== "unavailable" && o.state !== "unknown", $r = (o, n) => {
  var l;
  const i = (l = o.entities) == null ? void 0 : l[n];
  return !i || !i.hidden && !i.entity_category;
}, Ve = (o, n, i) => {
  var l, h;
  for (const b of n) {
    const m = (l = o.states) == null ? void 0 : l[b];
    if (!ur(m)) continue;
    const v = (h = m.attributes) == null ? void 0 : h[i];
    if (v != null && v !== "") return { stateObj: m, value: v };
  }
}, ng = (o, n) => n.map((i) => {
  var l;
  return (l = o.states) == null ? void 0 : l[i];
}).find(ur), rg = (o, n, i) => n.map((l) => {
  var h;
  return (h = o.states) == null ? void 0 : h[l];
}).find((l) => {
  var h;
  return ur(l) && (((h = l.attributes) == null ? void 0 : h.supported_features) == null || Number(l.attributes.supported_features) & W1[i]);
});
function kn(o, n, i) {
  var b, m, v, A;
  const l = ((m = (b = o.config) == null ? void 0 : b.unit_system) == null ? void 0 : m.length) || "", h = (n == null ? void 0 : n.attributes) || {};
  switch (i) {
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
function Ns(o, n, i, l) {
  try {
    if (typeof o.formatEntityAttributeValueToParts == "function") {
      const [h, ...b] = o.formatEntityAttributeValueToParts(n, i, l).map((m) => m.value);
      return { number: h, unit: b.join("").trim() };
    }
  } catch {
  }
  return { number: ee(l, o.locale), unit: kn(o, n, i) };
}
function lu(o, n, i, l) {
  try {
    if (typeof o.formatEntityAttributeValue == "function") return o.formatEntityAttributeValue(n, i, l);
  } catch {
  }
  const h = Ns(o, n, i, l);
  return (h.number + " " + h.unit).trim();
}
function Jo(o, n) {
  var l;
  try {
    if (typeof o.formatEntityState == "function") return o.formatEntityState(n);
  } catch {
  }
  const i = (l = n.attributes) == null ? void 0 : l.unit_of_measurement;
  return P1[n.state] || (i && be(n.state) ? ee(n.state, o.locale) + " " + i : n.state);
}
function yn(o, n) {
  var i;
  try {
    if (typeof o.formatEntityName == "function") return o.formatEntityName(n, { type: "entity" });
  } catch {
  }
  return ((i = n.attributes) == null ? void 0 : i.friendly_name) || n.entity_id;
}
const cu = (o) => o < 3 ? "low" : o < 6 ? "moderate" : o < 8 ? "high" : o < 11 ? "very_high" : "extreme", Ls = (o) => wh.find(([, n]) => o <= n)[0];
function ig(o, n) {
  if (n === "Beaufort") return Math.round(o);
  const i = n ? I1[n] : void 0;
  if (i === void 0) return;
  const l = F1.findIndex((h) => o * i < h);
  return l === -1 ? 12 : l;
}
const du = (o, n) => {
  const i = n ? q1[n] : void 0;
  return i === void 0 ? void 0 : o * i;
}, pu = (o) => Object.keys(o.states || {}).find((n) => {
  var i, l;
  return n.startsWith("sensor.") && ((l = (i = o.entities) == null ? void 0 : i[n]) == null ? void 0 : l.platform) === "moon";
}), Mc = (o) => Object.values(o.states || {}).filter((n) => {
  var i, l;
  return n.entity_id.startsWith("sensor.") && ((i = n.attributes) == null ? void 0 : i.device_class) === "precipitation" && ["total", "total_increasing"].includes(((l = n.attributes) == null ? void 0 : l.state_class) ?? "") && $r(o, n.entity_id);
}).map((n) => n.entity_id).sort()[0];
function sg(o) {
  var i;
  const n = {};
  for (const [l, h] of Object.entries(((i = o == null ? void 0 : o.core) == null ? void 0 : i.integration) ?? {})) {
    if (h && "integration_type" in h) {
      n[l] = h.categories;
      continue;
    }
    for (const [b, m] of Object.entries((h == null ? void 0 : h.integrations) ?? {})) n[b] = m == null ? void 0 : m.categories;
  }
  return n;
}
const Dh = (o, n, i) => {
  var h, b, m;
  const l = (b = (h = o.entities) == null ? void 0 : h[i]) == null ? void 0 : b.platform;
  return !!l && !!((m = n[l]) != null && m.includes(N1));
};
function lg(o, n) {
  const i = /* @__PURE__ */ new Map();
  return Object.values(o.states || {}).filter((l) => {
    var h;
    return l.entity_id.startsWith("sensor.") && Ws.includes(((h = l.attributes) == null ? void 0 : h.device_class) ?? "") && $r(o, l.entity_id) && Dh(o, n, l.entity_id);
  }).sort((l, h) => l.entity_id.localeCompare(h.entity_id)).forEach((l) => {
    i.has(l.attributes.device_class) || i.set(l.attributes.device_class, l.entity_id);
  }), Ws.map((l) => i.get(l)).filter(Boolean);
}
const cg = (o, n) => Object.values(o.states || {}).filter((i) => {
  var l, h;
  return i.entity_id.startsWith("sensor.") && $r(o, i.entity_id) && Dh(o, n, i.entity_id) && (((h = (l = o.entities) == null ? void 0 : l[i.entity_id]) == null ? void 0 : h.translation_key) ?? i.entity_id).toLowerCase().includes("pollen");
}).map((i) => i.entity_id).sort();
function uu(o, n, i) {
  const l = Math.max(n - o, 1e-6), h = i[i.length - 1], b = i.find((T) => l / T <= 4) ?? h * Math.ceil(l / (4 * h)), m = Math.floor(o / b) * b;
  let v = Math.ceil(n / b) * b;
  v === m && (v = m + b);
  const A = [];
  for (let T = m; T <= v + b / 1e3; T += b) A.push(T);
  return { min: m, max: v, ticks: A };
}
const dg = (o, n, i) => {
  const l = (m) => [1, 3, 5].map((v) => parseInt(m.slice(v, v + 2), 16)), h = l(o), b = l(n);
  return "rgb(" + h.map((m, v) => Math.round(m + (b[v] - m) * i)).join(", ") + ")";
}, pg = (o, n, i, l) => {
  const h = i * Math.abs(1 - 2 * l), b = l < 0.5 ? 0 : 1;
  return "M " + o + " " + (n - i) + " A " + i + " " + i + " 0 0 0 " + o + " " + (n + i) + " A " + h + " " + i + " 0 0 " + b + " " + o + " " + (n - i) + " Z";
}, pa = ({ icon: o, name: n, sub: i, visual: l, double: h, backdrop: b, cls: m, zone: v, callouts: A }) => '<div class="wbCard wbSquare' + (h ? " wbDouble" : "") + (b ? " wbHasBackdrop" : "") + (v != null ? " wbZoned" : "") + (m ? " " + m : "") + '">' + (b ? '<div class="wbBackdrop" aria-hidden="true">' + b + "</div>" : "") + '<div class="wbHead"><div class="wbChip wbPlain">' + vh(o) + '</div><div class="wbText"><span class="wbName">' + Ct(n) + "</span>" + (i ? '<span class="wbSub">' + Ct(i) + "</span>" : "") + "</div></div>" + (v != null ? '<div class="wbZone">' + v + "</div>" + (A != null && A.length ? '<div class="wbCallouts">' + A.slice(0, 3).map((T) => Array.isArray(T) ? '<span class="wbCallout"><span>' + Ct(T[0]) + "</span><span>" + Ct(T[1]) + "</span></span>" : '<span class="wbCallout wbAdvice"><span>' + Ct(T) + "</span></span>").join("") + "</div>" : "") : '<div class="wbVisual">' + l + "</div>") + "</div>", Ts = (o) => '<div class="wbZoneM">' + o + "</div>", Ka = (o, n) => '<div class="wbValue"><span class="wbNum">' + Ct(o) + "</span>" + (n ? '<span class="wbUnitV">' + Ct(n) + "</span>" : "") + "</div>";
function ug(o) {
  const n = o.max - o.min || 1, i = (v) => 100 - (Math.min(o.max, Math.max(o.min, v)) - o.min) / n * 100, l = (v) => v / Ei * 100 + "%", h = (v) => v.map((A) => A.t + "," + i(A.v)).join(" "), b = o.kind === "line" ? o.points : [];
  let m = '<div class="wbDayChart"><div class="wbDcSun">' + o.sun.map((v) => '<span class="wbDcSunMark" style="left:' + l(v.t) + '">' + en(v.rise ? de.sunsetUp : de.sunsetDown) + Ct(v.label) + "</span>").join("") + "</div>";
  return m += '<div class="wbDcY">' + o.ticks.map((v) => '<span style="top:' + i(v) + '%">' + Ct(o.format(v)) + "</span>").join("") + "</div>", m += '<div class="wbDcPlot"><svg viewBox="0 0 ' + Ei + ' 100" preserveAspectRatio="none">' + o.night.map(([v, A]) => '<rect class="wbDcNight" x="' + v + '" y="0" width="' + (A - v) + '" height="100"></rect>').join("") + o.ticks.map((v) => '<line class="wbDcGrid" x1="0" x2="' + Ei + '" y1="' + i(v) + '" y2="' + i(v) + '" vector-effect="non-scaling-stroke"></line>').join("") + o.sun.map((v) => '<line class="wbDcSunLine" x1="' + v.t + '" x2="' + v.t + '" y1="0" y2="100" vector-effect="non-scaling-stroke"></line>').join("") + (o.past && o.past.length > 1 ? '<polyline class="wbDcPast" points="' + h(o.past) + '" vector-effect="non-scaling-stroke"></polyline>' : "") + (b.length > 1 ? '<polygon class="wbDcArea" points="' + b[0].t + ",100 " + h(b) + " " + b[b.length - 1].t + ',100"></polygon><polyline class="wbDcLine" points="' + h(b) + '" vector-effect="non-scaling-stroke"></polyline>' : "") + (o.now ? '<line class="wbDcNow" x1="' + o.now.t + '" x2="' + o.now.t + '" y1="0" y2="100" vector-effect="non-scaling-stroke"></line>' : "") + "</svg>" + (o.kind === "bars" ? o.points.filter((v) => v.v > 0).map((v) => '<i class="wbDcBar" style="left:' + l(v.t + 12) + ";width:" + l(36) + ";height:" + (100 - i(v.v)) + '%"></i>').join("") : "") + (o.now && o.kind === "line" ? '<i class="wbDcDot" style="left:' + l(o.now.t) + ";top:" + i(o.now.v) + '%"></i>' : "") + (o.peak ? '<span class="wbDcPeak" style="left:' + l(o.peak.t) + ";top:" + i(o.peak.v) + '%">' + Ct(o.peak.label) + "</span>" : "") + (o.note ? '<span class="wbDcNote">' + Ct(o.note) + "</span>" : "") + "</div>", m += '<div class="wbDcX">' + o.hours.map((v) => '<span class="' + (v.minor ? "wbMinor" : "") + '" style="left:' + l(v.t) + '">' + Ct(v.label) + "</span>").join("") + "</div></div>", m;
}
function hu(o, n, i = 120, l = 300) {
  const m = o.map((H) => H.value), v = Math.min(...m), A = Math.max(...m), T = A - v || 1, S = (H) => H / (o.length - 1) * l, L = (H) => 18 + (1 - (H - v) / T) * (i - 18 - 18), N = o.map((H, et) => [S(et), L(H.value)]), k = N.length > 2 ? hh(N) : "M" + N.map((H) => H[0].toFixed(1) + " " + H[1].toFixed(1)).join("L"), Y = m.indexOf(A), J = m.indexOf(v), j = (H) => H === 0 ? "start" : H === o.length - 1 ? "end" : "middle";
  return '<svg class="wbChart" viewBox="0 0 ' + l + " " + i + '" aria-hidden="true">' + fh(l, 18, i - 18) + ('<path class="wbArea" d="' + k + "L" + l + " " + (i - 18) + "L0 " + (i - 18) + 'Z"></path>') + '<path class="wbLine" d="' + k + '" vector-effect="non-scaling-stroke"></path><text x="' + S(Y) + '" y="' + (L(A) - 6) + '" text-anchor="' + j(Y) + '">' + Ct(n(A)) + '</text><text x="' + S(J) + '" y="' + (L(v) + 14) + '" text-anchor="' + j(J) + '">' + Ct(n(v)) + '</text><text x="0" y="' + i + '" text-anchor="start">' + Ct(o[0].label) + '</text><text x="' + l + '" y="' + i + '" text-anchor="end">' + Ct(o[o.length - 1].label) + "</text></svg>";
}
function hg(o, n) {
  const b = o.map((L) => L.value).concat([]), m = Math.min(...b) - 2, v = Math.max(...b) + 1, A = v - m || 1, T = 300 / o.length, S = (L) => (1 - (L - m) / A) * 104;
  return '<svg class="wbChart" viewBox="0 0 300 120" aria-hidden="true">' + o.map((L, N) => '<rect class="wbBar' + (L.now ? " wbNowBar" : "") + '" x="' + (N * T + T * 0.2) + '" y="' + S(L.value) + '" width="' + T * 0.6 + '" height="' + (104 - S(L.value)) + '" rx="6"></rect><text x="' + (N * T + T / 2) + '" y="120" text-anchor="middle">' + Ct(L.label) + "</text>").join("") + "</svg>";
}
const fg = [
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
], mg = [[60, 92, 2.2], [72, 98, 1.6], [48, 100, 1.5], [85, 88, 1.8], [38, 92, 1.3], [66, 84, 1.2], [95, 80, 1.3], [25, 40, 1.4], [82, 30, 1.3], [55, 108, 1.2]], fu = [[54.4, 95, 1.8], [44.5, 56.6, 1.5], [33.5, 56.6, 1.1], [23.7, 40.1, 1.1]], gg = [[30, 62], [48, 48], [72, 60], [96, 82], [86, 112], [30, 108], [16, 86]];
let bg = 0;
function mu(o, { getHass: n, entityId: i, style: l = "bitmap", motion: h = !0, cards: b, onOpen: m, hoursWindow: v, radarSource: A } = {}) {
  var zn, Ji;
  const T = "wb" + ++bg + "-", S = document.createElement("div");
  S.className = "wb", S.dataset.style = l;
  const L = document.createElement("div");
  L.className = "wbBento", S.appendChild(L), o.replaceChildren(S);
  const N = document.createElement("div");
  N.className = "wb wbPopup", N.dataset.style = l, N.hidden = !0;
  const k = ["aq_tile", "pollen_tile", "radar_tile"], Y = ["current", "hourly", "sun", "pollen_tile", "moon", "uv_index", "aq_tile", "humidity", "pressure", "wind", "visibility", "radar_tile", "compared_to_average", "precipitation", "air_quality"].filter((d) => !b || b.includes(d)), J = { current: "wide", hourly: "wide", compared_to_average: "double" }, j = ["sun", "moon", "uv_index", "aq_tile", "pollen_tile", "humidity", "pressure", "wind"], H = {};
  Y.forEach((d) => {
    const g = document.createElement("div");
    g.className = "wbItem", g.dataset.card = d, g.dataset.size = J[d] || "tile", g.hidden = !0, j.includes(d) && (g.dataset.xl = ""), L.appendChild(g), H[d] = { el: g, html: null };
  });
  let et = !1, nt = null, ht = 0, tt = -1, q = !1, z = null, it = "";
  const mt = "homecore-next-view", Dt = (() => {
    try {
      return localStorage.getItem(mt);
    } catch {
      return null;
    }
  })(), dt = { graph: void 0, range: { preset: "day" }, picking: !1, openDay: void 0, opener: void 0, dayMode: "temperature", hourlyMode: "temperature", hourlyView: Dt === "bars" ? "bars" : "strip", aq: void 0 }, U = { todayHistory: void 0, rain: void 0, temperatureHistory: void 0, pressureHistory: void 0, aqHistory: void 0, categories: void 0, lastFetch: 0 };
  let It = /* @__PURE__ */ new Date(), Z = /* @__PURE__ */ new Date();
  const st = {}, ct = {}, wt = {}, O = (d) => {
    var g;
    return ((g = wt[d]) == null ? void 0 : g.forecast) ?? [];
  }, lt = (d, g) => {
    var w;
    return wt[g] ? (w = d.states) == null ? void 0 : w[wt[g].entityId] : void 0;
  };
  function pt(d) {
    const g = ct[d];
    g && (g.unsub.then((w) => {
      typeof w == "function" && w();
    }).catch(() => {
    }), delete ct[d]), wt[d] && delete wt[d];
  }
  function vt(d, g, w) {
    var P;
    if (typeof ((P = d.connection) == null ? void 0 : P.subscribeMessage) != "function") return;
    const x = { entityId: w };
    try {
      x.unsub = Promise.resolve(d.connection.subscribeMessage((V) => {
        et || ct[g] !== x || (V != null && V.forecast ? wt[g] = { entityId: w, forecast: V.forecast } : delete wt[g], In());
      }, { type: "weather/subscribe_forecast", forecast_type: g, entity_id: w }));
    } catch (V) {
      x.unsub = Promise.reject(V);
    }
    x.unsub.catch(() => {
      ct[g] === x && delete ct[g];
    }), ct[g] = x;
  }
  function Mt(d, g) {
    var w;
    for (const x of ["daily", "hourly"]) {
      const P = rg(d, g, x);
      ((w = ct[x]) == null ? void 0 : w.entityId) !== (P == null ? void 0 : P.entity_id) && (pt(x), P && vt(d, x, P.entity_id));
    }
  }
  const Ut = (d, g, w, x = !1) => d.callWS({
    type: "history/history_during_period",
    start_time: w.toISOString(),
    end_time: (/* @__PURE__ */ new Date()).toISOString(),
    entity_ids: [g],
    minimal_response: x,
    no_attributes: x,
    significant_changes_only: !1
  });
  async function Xt(d, g) {
    var K, X, G;
    const w = Ve(d, g, "pressure");
    if (!w) return;
    const x = w.stateObj.entity_id, P = await Ut(d, x, new Date(Date.now() - 3 * ce)), V = (G = (X = (K = P == null ? void 0 : P[x]) == null ? void 0 : K.find((at) => {
      var rt;
      return typeof ((rt = at.a) == null ? void 0 : rt.pressure) == "number";
    })) == null ? void 0 : X.a) == null ? void 0 : G.pressure;
    U.pressureHistory = typeof V == "number" ? { entityId: x, value: V } : void 0;
  }
  async function Me(d, g) {
    var X;
    const w = Ve(d, g, "temperature");
    if (!w) return;
    const x = w.stateObj.entity_id, P = Mn(/* @__PURE__ */ new Date()), V = await Ut(d, x, new Date(P.getTime() - S1 * Sa)), K = /* @__PURE__ */ new Map();
    for (const G of (V == null ? void 0 : V[x]) ?? []) {
      const at = (X = G.a) == null ? void 0 : X.temperature, rt = new Date((G.lc ?? G.lu) * 1e3);
      if (typeof at != "number" || rt >= P) continue;
      const xt = rt.toDateString();
      K.set(xt, Math.max(K.get(xt) ?? -1 / 0, at));
    }
    U.temperatureHistory = { entityId: x, dailyHighs: [...K.values()], days: [...K.entries()].map(([G, at]) => ({ date: new Date(G), high: at })) };
  }
  async function ut(d) {
    const g = Mc(d);
    if (!g) return;
    const w = await d.callWS({ type: "recorder/statistic_during_period", statistic_id: g, rolling_window: { duration: { hours: 24 } } });
    U.rain = { entityId: g, change: (w == null ? void 0 : w.change) ?? void 0 };
  }
  function An() {
    const d = n == null ? void 0 : n();
    if (!d || et || typeof d.callWS != "function") return;
    const g = Ra(d);
    U.lastFetch = Date.now(), [Xt(d, g), Me(d, g), ut(d)].forEach((w) => w.then(() => In(), () => {
    }));
  }
  async function Ln() {
    const d = n == null ? void 0 : n();
    if (!d) return;
    const g = Ve(d, Ra(d), "temperature");
    if (!g) return;
    const w = g.stateObj.entity_id, x = Mn(/* @__PURE__ */ new Date());
    try {
      const P = await Ut(d, w, x), V = (K) => ((P == null ? void 0 : P[w]) ?? []).map((X) => {
        var G;
        return { time: X.lu * 1e3, value: (G = X.a) == null ? void 0 : G[K] };
      }).filter((X) => typeof X.value == "number");
      U.todayHistory = { day: x.toDateString(), fetched: Date.now(), temperature: V("temperature"), humidity: V("humidity") }, In();
    } catch {
    }
  }
  async function Ba(d) {
    const g = n == null ? void 0 : n();
    if (g)
      try {
        const w = await Ut(g, d, new Date(Date.now() - 24 * ce), !0), x = ((w == null ? void 0 : w[d]) ?? []).filter((V) => be(V.s)), P = Math.max(1, Math.ceil(x.length / 48));
        U.aqHistory = { entityId: d, points: x.filter((V, K) => K % P === 0).map((V) => ({ label: oa(new Date(V.lu * 1e3), g), value: Number(V.s) })) }, In();
      } catch {
      }
  }
  function Pa(d) {
    U.categories === void 0 && (U.categories = null, Promise.resolve().then(() => d.callWS({ type: "integration/descriptions" })).then((g) => {
      U.categories = sg(g);
    }, () => {
      U.categories = {};
    }).then(() => In()));
  }
  function Ra(d) {
    var w;
    const g = Object.keys(d.states || {}).filter((x) => x.startsWith("weather.") && $r(d, x)).sort();
    return i && ((w = d.states) != null && w[i]) ? [i, ...g.filter((x) => x !== i)] : g;
  }
  const Vt = (d) => U.categories ? { air: lg(d, U.categories), pollen: cg(d, U.categories) } : { air: [], pollen: [] };
  function ve(d, g, w, x) {
    if (l === "line") return '<span class="wbWx wbS' + g + ' wbLineIcon" aria-hidden="true">' + yc(d, w || d === "clear-night") + "</span>";
    if (l === "smooth") {
      const P = lh(d, g === 90, w, T + "g-" + x);
      return '<span class="wbWx wbS' + g + " wb" + P.k[0].toUpperCase() + P.k.slice(1) + (P.night ? " wbNight" : "") + '" aria-hidden="true">' + P.svg + "</span>";
    }
    return '<span class="wbWx wbS' + g + '" aria-hidden="true"><canvas data-wb-wx="' + Ct(Zu(d, w)) + '" data-size="' + g + '"></canvas></span>';
  }
  const wo = () => O("daily").filter((d) => d.templow != null).slice(0, g1);
  function to(d, g) {
    const w = new Date(g.datetime), x = /* @__PURE__ */ new Date();
    return qr(w, x) ? kt.today : qr(w, new Date(x.getTime() + Sa)) ? kt.tomorrow : iu(w, d);
  }
  const Hi = (d, g, w) => w === 0 ? to(d, g) : iu(new Date(g.datetime), d);
  function fr(d, g) {
    var rt, xt, Ft, Ht;
    const w = ng(d, g);
    if (!w) return "";
    const x = wo(), P = dt.openDay !== void 0 ? x[dt.openDay] : void 0, V = Ve(d, g, "temperature"), K = x[0], X = K && qr(new Date(K.datetime), /* @__PURE__ */ new Date()), G = ((xt = (rt = d.config) == null ? void 0 : rt.unit_system) == null ? void 0 : xt.temperature) || ((Ft = w.attributes) == null ? void 0 : Ft.temperature_unit) || "";
    let at = '<div class="wbCard wbWeather' + (P ? " wbIsOpen" : "") + '"><div class="wbClosed"' + (P ? " inert" : "") + '><div class="wbNow">' + (m ? '<button class="wbCurrent wbOpenPage" data-wb="open-page" data-wb-focus="open-page" aria-label="' + Ct(kt.openPage) + '">' : '<div class="wbCurrent">') + ve(w.state, 90, og(d), "now") + '<div class="wbTempBlock">' + (V && be(V.value) ? '<div class="wbTemp"><span class="wbDeg">' + Ct(ee(Math.round(Number(V.value)), d.locale)) + '</span><span class="wbUnit">' + Ct(G) + "</span></div>" : "") + '<div class="wbPlace">' + Ct(((Ht = d.config) == null ? void 0 : Ht.location_name) ?? "") + "</div></div>" + (m ? "</button>" : "</div>") + '<div class="wbCondition"><div class="wbCondName">' + Ct(Jo(d, w)) + "</div>" + (X && K.templow != null ? '<div class="wbRange">' + Ct(na(kt.range, { high: Ae(d, K.temperature), low: Ae(d, K.templow) })) + "</div>" : "") + "</div></div>";
    if (at += St(d) + Tn(d), x.length) {
      const Et = X && V && be(V.value) ? Ae(d, V.value) : "", $t = (Pt, gt, qt) => Pt === 0 && Et ? '<span class="wbAsDay">' + Ct(gt) + '</span><span class="wbAsNow">' + Ct(qt) + "</span>" : Ct(gt);
      at += '<div class="wbColumns" role="list">' + x.map((Pt, gt) => '<button class="wbColumn" role="listitem" data-wb="day" data-index="' + gt + '" data-wb-focus="col-' + gt + '"><span class="wbDay">' + $t(gt, Hi(d, Pt, gt), kt.now) + "</span>" + ve(Pt.condition ?? "cloudy", 60, !1, "col" + gt) + '<span class="wbTemps"><span class="wbHi">' + $t(gt, Ae(d, Pt.temperature), Et) + '</span><span class="wbLo">' + Ct(Ae(d, Pt.templow)) + "</span></span></button>").join("") + "</div>", at += '<div class="wbHalves" role="list">' + x.map((Pt, gt) => '<button class="wbTile" role="listitem" data-wb="day" data-index="' + gt + '" data-wb-focus="half-' + gt + '">' + ve(Pt.condition ?? "cloudy", 40, !1, "half" + gt) + '<span class="wbText"><span class="wbName">' + Ct(to(d, Pt)) + '</span><span class="wbSub">' + Ct(na(kt.highLow, { high: Ae(d, Pt.temperature), low: Ae(d, Pt.templow) })) + "</span></span></button>").join("") + "</div>";
    }
    return at + "</div>" + (P ? mr(d, g, P) : "") + "</div>";
  }
  const Ro = {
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
  }, Ha = {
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
  function Oi(d) {
    const g = Date.now(), w = O("hourly").filter((xt) => new Date(xt.datetime).getTime() > g - ce).slice(0, 13);
    if (w.length < 2) return "";
    const x = (xt) => oa(new Date(xt.datetime), d), P = (xt) => Ro[xt.condition] || "", V = (xt) => Ha[xt.condition] || xt.condition;
    let K = P(w[0]);
    if (!K) return "";
    let X = w[0], G = 0;
    for (const xt of w.slice(1))
      G === 2 || V(xt) === V(X) || !P(xt) || (K += (G ? " and " : ", ") + P(xt) + " from " + x(xt), X = xt, G++);
    const at = Number(w[0].temperature), rt = w.filter((xt) => be(xt.temperature));
    if (be(at) && rt.length) {
      const xt = rt.reduce((Ht, Et) => Number(Et.temperature) < Number(Ht.temperature) ? Et : Ht), Ft = rt.reduce((Ht, Et) => Number(Et.temperature) > Number(Ht.temperature) ? Et : Ht);
      at - Number(xt.temperature) >= 3 ? K += ", down to " + Ae(d, xt.temperature) + " by " + x(xt) : Number(Ft.temperature) - at >= 3 && (K += ", up to " + Ae(d, Ft.temperature) + " by " + x(Ft));
    }
    return K[0].toUpperCase() + K.slice(1) + ".";
  }
  const St = (d) => {
    const g = Oi(d);
    return g ? '<div class="wbSummary"><p class="wbSummaryText">' + Ct(g) + "</p></div>" : "";
  };
  function Tn(d) {
    const [g, w] = _s[v == null ? void 0 : v()] || _s.day, x = Date.now(), P = O("hourly").filter((V) => {
      const K = new Date(V.datetime), X = K.getHours();
      return K.getTime() > x - ce / 2 && X >= g && X < w && be(V.temperature);
    }).slice(0, 4);
    return P.length ? '<div class="wbNextHours" role="list">' + P.map((V, K) => '<div class="wbHour" role="listitem"><span class="wbHourTime">' + Ct(oa(new Date(V.datetime), d)) + "</span>" + ve(V.condition ?? "cloudy", 40, V.is_daytime === !1, "hr" + K) + '<span class="wbHourTemp">' + Ct(Ae(d, V.temperature)) + "</span></div>").join("") + "</div>" : "";
  }
  function Ur(d) {
    const g = d.getTime(), w = Date.now() - ce;
    return O("hourly").filter((x) => {
      const P = new Date(x.datetime).getTime();
      return P >= g && P < g + Sa && P > w;
    });
  }
  function Ni(d) {
    if (!d.length) return ["temperature"];
    const g = ["temperature"];
    return d.some((w) => w.precipitation != null || w.precipitation_probability != null) && g.push("precipitation"), d.some((w) => w.humidity != null) && g.push("humidity"), g;
  }
  function mr(d, g, w) {
    const x = Mn(new Date(w.datetime)), P = Ur(x), V = Ni(P), K = V.includes(dt.dayMode) ? dt.dayMode : "temperature", X = (G) => G === "humidity" ? kt.humidity : kt.modes[G];
    return '<div class="wbOpen" data-wb-open="day"><div class="wbOpenHead">' + ve(w.condition ?? "cloudy", 40, !1, "open") + '<div class="wbText"><span class="wbName">' + Ct(to(d, w)) + '</span><span class="wbSub">' + Ct(na(kt.highLow, { high: Ae(d, w.temperature), low: Ae(d, w.templow) })) + '</span></div><button class="wbBack" title="' + Ct(kt.back) + '" data-wb="close-day" data-wb-focus="back-day">' + en(de.back) + "</button></div>" + (V.length > 1 ? '<div class="wbDayTabs"><div class="wbSegments" role="group">' + V.map((G) => '<button aria-pressed="' + (G === K) + '" data-wb="day-mode" data-mode="' + G + '" data-wb-focus="day-mode-' + G + '">' + Ct(X(G)) + "</button>").join("") + "</div></div>" : "") + '<div class="wbGraph">' + ug(Dn(d, g, x, P, K)) + "</div></div>";
  }
  function Dn(d, g, w, x, P) {
    var $n;
    const V = w.getTime(), K = Date.now(), X = qr(w, /* @__PURE__ */ new Date()), G = (ae) => (ae - V) / Ke, at = (ae) => oa(new Date(ae), d), rt = (ae) => new Date(ae.datetime).getTime(), xt = [0, 3, 6, 9, 12, 15, 18, 21].map((ae) => ({ t: ae * 60, label: at(V + ae * ce), minor: ae % 6 !== 0 })), { rise: Ft, set: Ht } = Wr(d, w), Et = [], $t = [];
    Ft && (Et.push({ t: G(Ft.getTime()), label: at(Ft.getTime()), rise: !0 }), $t.push([0, G(Ft.getTime())])), Ht && (Et.push({ t: G(Ht.getTime()), label: at(Ht.getTime()), rise: !1 }), $t.push([G(Ht.getTime()), Ei]));
    const Pt = Gr(d);
    !Ft && !Ht && Pt && js(new Date(V + Sa / 2), Pt.lat, Pt.lon) < 0 && $t.push([0, Ei]);
    const gt = X ? G(K) : void 0, qt = { hours: xt, sun: Et, night: $t };
    if (!x.length && !X) return { ...qt, kind: "line", points: [], min: 0, max: 1, ticks: [], format: String, note: kt.noHourly };
    if (P === "precipitation") {
      const ae = x.some((Ye) => Ye.precipitation_probability != null), ba = x.map((Ye) => ({ t: G(rt(Ye)), v: Number((ae ? Ye.precipitation_probability : Ye.precipitation) ?? 0) })), He = kn(d, lt(d, "hourly"), "precipitation"), Cr = Math.max(0, ...ba.map((Ye) => Ye.v)), Ar = ae ? 100 : uu(0, Math.max(Cr, 1), [0.5, 1, 2, 5, 10]).max, si = (Ye) => ae ? ee(Ye, d.locale) + "%" : ee(Ye, d.locale, { maximumFractionDigits: 1 }) + " " + He, Un = ba.find((Ye) => Ye.v === Cr);
      return {
        ...qt,
        kind: "bars",
        points: ba,
        min: 0,
        max: Ar,
        ticks: [0, Ar / 2, Ar],
        format: si,
        now: gt !== void 0 ? { t: gt, v: 0 } : void 0,
        peak: Un && Cr > 0 ? { t: Un.t + 30, v: Un.v, label: si(Un.v) } : void 0,
        note: Cr > 0 ? void 0 : kt.noRain
      };
    }
    const Wt = P === "humidity" ? "humidity" : "temperature", re = x.filter((ae) => ae[Wt] != null && (!X || rt(ae) >= K)).map((ae) => ({ t: G(rt(ae)), v: Number(ae[Wt]) }));
    let Tt, ie = [];
    if (gt !== void 0) {
      const ae = Ve(d, g, Wt);
      ae && be(ae.value) && (Tt = { t: gt, v: Number(ae.value) }, re.unshift(Tt)), ie = ((($n = U.todayHistory) == null ? void 0 : $n.day) === w.toDateString() ? U.todayHistory[Wt] : []).filter((He) => He.time <= K).map((He) => ({ t: Math.max(0, G(He.time)), v: He.value })), Tt && ie.length && ie.push(Tt);
    }
    const ge = [...ie, ...re];
    if (!ge.length) return { ...qt, kind: "line", points: [], min: 0, max: 1, ticks: [], format: String, note: kt.noHourly };
    const Aa = ge.map((ae) => ae.v), so = uu(Math.min(...Aa), Math.max(...Aa), Wt === "humidity" ? [5, 10, 20, 25] : [1, 2, 5, 10]);
    Wt === "humidity" && (so.min = Math.max(0, so.min), so.max = Math.min(100, so.max), so.ticks = so.ticks.filter((ae) => ae >= 0 && ae <= 100));
    const fn = Wt === "humidity" ? (ae) => ee(ae, d.locale) + "%" : (ae) => Ae(d, ae), Gn = Wt === "temperature" ? ge.reduce((ae, ba) => ba.v > ae.v ? ba : ae) : void 0;
    return { ...qt, kind: "line", points: re, past: ie, ...so, format: fn, now: Tt, peak: Gn ? { ...Gn, label: fn(Gn.v) } : void 0 };
  }
  function Se(d) {
    const g = ["temperature"];
    return d.some((w) => w.precipitation_probability != null || w.precipitation != null) && g.push("precipitation"), d.some((w) => w.wind_speed != null) && g.push("wind"), g;
  }
  function gr(d, g, w = Zp) {
    var V, K;
    const x = O("daily"), P = [];
    for (let X = 0; X < w; X++) for (const G of [!1, !0]) {
      const at = d.getTime() + (X * 24 + (G ? 12 : 0)) * ce, rt = at + 12 * ce, xt = {};
      g.forEach((Ht) => {
        const Et = new Date(Ht.datetime).getTime();
        Ht.condition && Et >= at && Et < rt && (xt[Ht.condition] = (xt[Ht.condition] ?? 0) + (k1.has(Ht.condition) ? 2 : 1));
      });
      let Ft = (V = Object.entries(xt).sort((Ht, Et) => Et[1] - Ht[1])[0]) == null ? void 0 : V[0];
      if (!Ft) {
        const Ht = new Date(at).toDateString();
        Ft = ((K = x.find((Et) => new Date(Et.datetime).toDateString() === Ht)) == null ? void 0 : K.condition) ?? "cloudy";
      }
      P.push({ cond: G && Ft === "sunny" ? "clear-night" : Ft, night: G });
    }
    return P;
  }
  function Oa(d, g, w) {
    const x = lt(d, "hourly"), P = g.precipitation_probability != null ? ee(g.precipitation_probability, d.locale) + "%" : "", V = g.precipitation ? ee(g.precipitation, d.locale) + " " + kn(d, x, "precipitation") : "";
    switch (w) {
      case "precipitation":
        return P ? [P, V] : [V || "–", ""];
      case "wind":
        return g.wind_speed != null ? [ee(Math.round(g.wind_speed), d.locale), kn(d, x, "wind_speed")] : ["–", ""];
      default:
        return [Ae(d, g.temperature), (g.precipitation_probability ?? 0) >= 20 ? P : ""];
    }
  }
  function Jt(d, g, w) {
    const [x, P] = _s[v == null ? void 0 : v()] || _s.day, V = [];
    for (let K = 0; K < 4 && V.length < 3; K++) {
      const X = /* @__PURE__ */ new Date();
      X.setHours(0, 0, 0, 0), X.setDate(X.getDate() + K);
      const G = new Date(X);
      G.setHours(P, 0, 0, 0), X.setHours(x, 0, 0, 0), !(G.getTime() <= w || !g.some((at) => {
        const rt = new Date(at.datetime).getTime();
        return rt >= X.getTime() && rt <= G.getTime();
      })) && V.push({ a: X.getTime(), b: G.getTime(), label: to(d, { datetime: X.toISOString() }) });
    }
    return V;
  }
  function Ho(d, g, w, x, P, V) {
    const K = (w.b - g.a) / ce, X = (gt) => ((gt - g.a) / ce).toFixed(3), G = 80, at = 32, rt = [];
    for (const gt = new Date(g.a - Sa); gt.getTime() < w.b + Sa; gt.setDate(gt.getDate() + 1)) {
      const { rise: qt, set: Wt } = Wr(d, new Date(gt));
      qt && Wt && rt.push({ rise: qt.getTime(), set: Wt.getTime() });
    }
    const xt = (gt, qt) => G - (G - at) * Math.sin(Math.PI * (qt - gt.rise) / (gt.set - gt.rise)), Ft = (gt) => !rt.some((qt) => gt >= qt.rise && gt <= qt.set);
    let Ht = "", Et = "", $t = "";
    rt.forEach((gt, qt) => {
      const Wt = [];
      for (let Tt = gt.rise; Tt <= gt.set; Tt += 15 * Ke) Wt.push(X(Tt) + "," + xt(gt, Tt).toFixed(2));
      Wt.push(X(gt.set) + "," + G), Ht += '<polyline class="wbLineArc" points="' + Wt.join(" ") + '"/>';
      const re = rt[qt + 1];
      re && (Ht += '<rect class="wbLineNight" x="' + X(gt.set) + '" y="0" width="' + ((re.rise - gt.set) / ce).toFixed(3) + '" height="100"/>'), [[gt.rise, "↑"], [gt.set, "↓"]].forEach(([Tt, ie]) => {
        Tt < g.a || Tt > w.b || (Et += '<line class="wbLineEdge" x1="' + X(Tt) + '" x2="' + X(Tt) + '" y1="0" y2="100"/>', $t += '<span class="wbLineTime" style="left:' + V(Tt) + '">' + ie + " " + Ct(oa(new Date(Tt), d)) + "</span>");
      });
    });
    const Pt = rt.find((gt) => P >= gt.rise && P <= gt.set);
    return '<svg class="wbLineArt" viewBox="0 0 ' + K + ' 100" preserveAspectRatio="none" aria-hidden="true">' + Ht + Et + '<line class="wbLineHorizon" x1="0" x2="' + K + '" y1="' + G + '" y2="' + G + '"/></svg>' + $t + (Pt ? '<span class="wbLineNow" style="left:' + V(P) + ";top:" + xt(Pt, P) + '%">' + yc("sunny", !1) + "</span>" : "") + x.filter((gt) => gt.entry && !gt.now).map((gt) => '<span class="wbLineGlyph' + gt.edge + '" style="left:' + V(gt.t) + '">' + yc(gt.entry.condition ?? "cloudy", Ft(gt.t)) + "</span>").join("");
  }
  function Yr(d, g) {
    delete st.hourly;
    const w = dt.hourlyView === "bars" ? "bars" : "strip", x = '<div class="wbHeader"><h2 class="wbTitle">' + Ct(w === "bars" ? kt.nextDays : kt.nextHours) + '</h2><div class="wbSegments wbViews" role="group" aria-label="' + Ct(kt.showAs) + '">' + ["strip", "bars"].map((Tt) => '<button aria-pressed="' + (Tt === w) + '" data-wb="hourly-view" data-view="' + Tt + '" data-wb-focus="hourly-view-' + Tt + '">' + Ct(kt.views[Tt]) + "</button>").join("") + "</div></div>";
    if (w === "bars") return _a(d, g, x);
    const P = O("hourly"), V = Math.floor(Date.now() / Ke) * Ke, K = P.filter((Tt) => new Date(Tt.datetime).getTime() > V - ce);
    if (!K.length) return "";
    const X = Se(K), G = X.includes(dt.hourlyMode) ? dt.hourlyMode : "temperature", at = Jt(d, P, V);
    if (!at.length) return "";
    const rt = at[0], xt = at[at.length - 1], Ft = (rt.b - rt.a) / ce, Ht = (Tt) => "calc(var(--wb-u) * " + ((Tt - rt.a) / ce).toFixed(3) + ")", Et = new Date(rt.a);
    Et.setHours(6, 0, 0, 0), Et.getTime() > rt.a && Et.setDate(Et.getDate() - 1);
    const $t = Math.ceil((xt.b - Et.getTime()) / Sa);
    l !== "line" && (st.hourly = { segs: gr(Et, P, $t), seed: Et.getDate(), columns: $t });
    const Pt = (Tt) => Tt === rt.a ? " wbFirst" : Tt === xt.b ? " wbLast" : "", gt = [];
    for (let Tt = rt.a; Tt < xt.b; ) {
      const ie = new Date(Tt);
      ie.setHours(24, 0, 0, 0);
      const ge = Math.min(ie.getTime(), xt.b);
      gt.push({ a: Tt, b: ge, label: to(d, { datetime: new Date(Tt).toISOString() }), page: at.find((Aa) => Aa.a >= Tt && Aa.a < ge) || at.find((Aa) => Aa.a < ge && Aa.b > Tt) }), Tt = ge;
    }
    const qt = V > rt.a && V < xt.b ? Math.floor((V - rt.a) / (2 * ce)) * 2 : 0, Wt = [];
    for (let Tt = rt.a; Tt <= xt.b; Tt += ce) {
      const ie = new Date(Tt), ge = Pt(Tt);
      !ge && ie.getHours() % w1 || !ge && (Math.abs(rt.a - Tt) < 2 * ce || Math.abs(xt.b - Tt) < 2 * ce) || V >= rt.a && Math.abs(Tt - V) < 1.5 * ce && !ge || Wt.push({ t: Tt, edge: ge, label: oa(ie, d), entry: Tt >= V - ce ? P.find((Aa) => new Date(Aa.datetime).getTime() === Tt) : void 0 });
    }
    V > rt.a && V < rt.b && Wt.push({ t: V, edge: V - rt.a < ce ? " wbFirst" : rt.b - V < ce ? " wbLast" : "", label: kt.now, entry: K[0], now: !0 });
    const re = (Tt, ie) => '<span class="wbMark' + Tt.edge + (Tt.now ? " wbNowMark" : "") + '" style="left:' + Ht(Tt.t) + '">' + ie + "</span>";
    return '<div class="wbCard wbHc wbHourly">' + x + (X.length > 1 ? '<div class="wbTabs"><div class="wbSegments" role="group">' + X.map((Tt) => '<button aria-pressed="' + (Tt === G) + '" data-wb="hourly-mode" data-mode="' + Tt + '" data-wb-focus="hourly-mode-' + Tt + '">' + Ct(kt.modes[Tt]) + "</button>").join("") + "</div></div>" : "") + '<div class="wbStripScroll wbPaged" tabindex="0" aria-label="' + Ct(kt.nextHours) + '" data-span="' + Ft + '" data-start="' + qt + '"><div class="wbStrip" style="--wb-u:calc(100cqw / ' + Ft + ");width:calc(var(--wb-u) * " + (xt.b - rt.a) / ce + ')">' + // a stop every two hours (Matt, 1 Nov): a swipe settles on one, a flick runs on past several
    [...Array(Math.floor((xt.b - rt.a) / (2 * ce)) + 1)].map((Tt, ie) => '<i class="wbSnap" style="left:' + Ht(rt.a + ie * 2 * ce) + '"></i>').join("") + '<div class="wbDays">' + gt.map((Tt, ie) => {
      var ge;
      return '<span class="wbDaySpan" style="width:calc(var(--wb-u) * ' + ((Tt.b - Tt.a) / ce).toFixed(3) + ')"><button class="wbDayName" data-wb="hours-day" data-hours="' + (ie === 0 ? qt : ((((ge = Tt.page) == null ? void 0 : ge.a) ?? Tt.a) - rt.a) / ce) + '" data-wb-focus="hours-day-' + ie + '">' + Ct(Tt.label) + "</button></span>";
    }).join("") + '</div><div class="wbRow wbTimes">' + Wt.map((Tt) => re(Tt, Ct(Tt.label))).join("") + "</div>" + (l === "line" ? '<div class="wbSky wbLineSky">' + Ho(d, rt, xt, Wt, V, Ht) : '<div class="wbSky"><div class="wbSkyArt" style="left:' + Ht(Et.getTime()) + ";width:calc(var(--wb-u) * " + $t * 24 + ')"><canvas data-wb-strip="hourly"' + (l === "smooth" ? "" : ' class="wbPixels"') + "></canvas></div>") + (V > rt.a ? '<i class="wbPast" style="width:' + Ht(Math.min(V, xt.b)) + '"></i><i class="wbNowLine" style="left:' + Ht(V) + '"></i>' : "") + gt.slice(1).map((Tt) => '<i class="wbMidnight" style="left:' + Ht(Tt.a) + '"></i>').join("") + '</div><div class="wbRow wbValues">' + Wt.map((Tt) => {
      if (!Tt.entry) return "";
      const [ie, ge] = Oa(d, Tt.entry, G);
      return re(Tt, '<span class="wbPrimaryV">' + Ct(ie) + '</span><span class="wbSecondary">' + Ct(ge) + "</span>");
    }).join("") + "</div></div></div></div>";
  }
  function zt(d) {
    const g = v1, w = g.findIndex(([G]) => G >= d);
    if (w <= 0) return "rgb(" + g[w < 0 ? g.length - 1 : 0][1].join(",") + ")";
    const [x, P] = g[w - 1], [V, K] = g[w], X = (d - x) / (V - x);
    return "rgb(" + P.map((G, at) => Math.round(G + (K[at] - G) * X)).join(",") + ")";
  }
  function _a(d, g, w) {
    var Ht;
    const x = O("daily").filter((Et) => be(Et.templow) && be(Et.temperature)).slice(0, 7);
    if (!x.length) return "";
    const P = Math.min(...x.map((Et) => Number(Et.templow))), V = Math.max(...x.map((Et) => Number(Et.temperature))), K = Math.max(1, V - P), X = (Et) => Math.max(0, Math.min(100, (Et - P) / K * 100)).toFixed(2), G = /F/.test(kn(d, lt(d, "daily"), "temperature")), at = (Et) => G ? (Et - 32) / 1.8 : Et, rt = "linear-gradient(90deg," + [0, 0.25, 0.5, 0.75, 1].map((Et) => zt(at(P + Et * K)) + " " + Et * 100 + "%").join(",") + ")", xt = (Ht = Ve(d, g, "temperature")) == null ? void 0 : Ht.value;
    return '<div class="wbCard wbHc wbHourly wbBars' + (Se(O("hourly").filter((Et) => new Date(Et.datetime).getTime() > Date.now() - ce)).length > 1 ? " wbTabbed" : "") + '">' + w + '<div class="wbDayBars" role="list">' + x.map((Et, $t) => {
      const Pt = to(d, Et), gt = qr(new Date(Et.datetime), /* @__PURE__ */ new Date()), qt = Number(Et.templow), Wt = Number(Et.temperature);
      return '<div class="wbDayBar" role="listitem" aria-label="' + Ct(na(kt.rangeRow, { day: Pt, low: Ae(d, qt), high: Ae(d, Wt) })) + '"><span class="wbRangeDay">' + Ct(Pt) + "</span>" + ve(Et.condition, 40, !1, "r" + $t) + '<span class="wbRangeLo">' + Ct(Ae(d, qt)) + '</span><span class="wbRangeTrack"><i class="wbRangeFill" style="background:' + rt + ";clip-path:inset(0 " + (100 - X(Wt)) + "% 0 " + X(qt) + '% round 4px)"></i>' + (gt && be(xt) ? '<i class="wbRangeNow" style="left:' + X(Number(xt)) + '%"></i>' : "") + '</span><span class="wbRangeHi">' + Ct(Ae(d, Wt)) + "</span></div>";
    }).join("") + "</div></div>";
  }
  const Zr = [[-120, "#0d1530"], [-60, "#1c2550"], [-15, "#c9707a"], [30, "#f2a46a"], [60, "#b49bc8"], [90, "#5aa5e6"]], Ii = [[-90, "#5aa5e6"], [-60, "#a99bd0"], [-30, "#f0a54a"], [15, "#c45a5a"], [60, "#3a2a5c"], [120, "#0d1530"]], Ca = (d, g) => {
    if (g <= d[0][0]) return d[0][1];
    for (let w = 1; w < d.length; w++) if (g <= d[w][0]) {
      const [x, P] = d[w - 1], [V, K] = d[w];
      return dg(P, K, (g - x) / (V - x));
    }
    return d[d.length - 1][1];
  }, Pe = (d, g, w) => {
    if (!g || !w) return Zr[5][1];
    const x = (d.getTime() - w.getTime()) / Ke;
    return x >= -90 ? Ca(Ii, x) : Ca(Zr, (d.getTime() - g.getTime()) / Ke);
  }, Fi = (d) => (d >= 60 ? Math.floor(d / 60) + "h " : "") + d % 60 + "m";
  function En(d) {
    const g = It, { rise: w, set: x } = Wr(d, g), P = w && x ? Math.round((x.getTime() - w.getTime()) / Ke) : 0, V = Math.floor(P / 60), K = P % 60, X = (re) => re ? oa(re, d) : "–", G = new Date(g);
    G.setDate(G.getDate() + 1);
    const at = Wr(d, G), rt = at.rise && at.set ? Math.round((at.set.getTime() - at.rise.getTime()) / Ke) : 0, xt = new Date(g);
    xt.setDate(xt.getDate() - 1);
    const Ft = !!(w && x && g >= w && g <= x), Ht = !!(w && g < w), Et = Ft ? w : Ht ? Wr(d, xt).set : x, $t = Ft ? x : Ht ? w : at.rise, Pt = Et && $t ? Math.min(1, Math.max(0, (g.getTime() - Et.getTime()) / ($t.getTime() - Et.getTime()))) : 0, gt = $t ? Math.max(0, Math.round(($t.getTime() - g.getTime()) / Ke)) : 0, qt = $t ? Fi(gt) : "–", Wt = Ft ? kt.untilSunset : kt.untilSunrise;
    return pa({
      icon: de.sunny,
      name: kt.sun,
      sub: P ? na(kt.daylightShort, { hours: V, minutes: K }) : void 0,
      cls: "wbSunTile",
      callouts: [[kt.callout.riseTomorrow, X(at.rise)], [kt.callout.setTomorrow, X(at.set)], ...rt ? [[kt.callout.dayTomorrow, Math.floor(rt / 60) + "h " + rt % 60 + "m"]] : []],
      zone: '<div class="wbSunZone" style="background:' + Pe(g, w, x) + '"><svg class="wbSunTrack" data-up="' + (Ft ? 1 : 0) + '" data-f="' + Pt.toFixed(4) + '" aria-hidden="true"></svg><div class="wbSunCount"><span class="wbSunLeft">' + Ct(qt) + '</span><span class="wbSunWord">' + Ct(Wt) + '</span></div><span class="wbSunAt wbSunRise">' + Ct(X(w)) + '</span><span class="wbSunAt wbSunSet">' + Ct(X(x)) + "</span></div>" + // at M, the countdown alone (Matt, 10 Nov): M's zone has room for one line
      Ts(Ka(qt, ""))
    });
  }
  const qi = 22;
  function br(d) {
    const g = Math.round(d.clientWidth), w = Math.round(d.clientHeight), x = qi, P = x / 2, V = g + "x" + w + ":" + d.dataset.f + ":" + d.dataset.up;
    if (g < x * 3 || w < x * 3 || d.dataset.drawn === V) return;
    d.dataset.drawn = V;
    const K = "M" + P + " " + (w - x) + "V" + x + "A" + P + " " + P + " 0 0 1 " + x + " " + P + "H" + (g - x) + "A" + P + " " + P + " 0 0 1 " + (g - P) + " " + x + "V" + (w - x), X = "M" + (g - P) + " " + (w - x) + "A" + P + " " + P + " 0 0 1 " + (g - x) + " " + (w - P) + "H" + x + "A" + P + " " + P + " 0 0 1 " + P + " " + (w - x), G = 16, at = 6, rt = "M" + G + " 0H" + (g - G) + "A" + G + " " + G + " 0 0 1 " + g + " " + G + "V" + (w - G) + "A" + G + " " + G + " 0 0 1 " + (g - G) + " " + w + "H" + G + "A" + G + " " + G + " 0 0 1 0 " + (w - G) + "V" + G + "A" + G + " " + G + " 0 0 1 " + G + " 0ZM" + (x + at) + " " + x + "A" + at + " " + at + " 0 0 0 " + x + " " + (x + at) + "V" + (w - x - at) + "A" + at + " " + at + " 0 0 0 " + (x + at) + " " + (w - x) + "H" + (g - x - at) + "A" + at + " " + at + " 0 0 0 " + (g - x) + " " + (w - x - at) + "V" + (x + at) + "A" + at + " " + at + " 0 0 0 " + (g - x - at) + " " + x + "Z", xt = d.dataset.up === "1", Ft = Number(d.dataset.f) || 0, Ht = "http://www.w3.org/2000/svg";
    d.setAttribute("viewBox", "0 0 " + g + " " + w);
    const Et = document.createElementNS(Ht, "path");
    Et.setAttribute("d", xt ? K : X), d.replaceChildren(Et);
    const $t = Et.getTotalLength(), Pt = Et.getPointAtLength($t * Ft), gt = xt ? $t : 0;
    d.innerHTML = '<defs><mask id="' + T + 'sun-day"><path d="' + K + '" fill="none" stroke="#fff" stroke-width="' + x * 2 + '"></path></mask><mask id="' + T + 'sun-done"><path d="' + K + '" fill="none" stroke="#fff" stroke-width="' + x * 2 + '" stroke-dasharray="' + (xt ? (gt * Ft).toFixed(1) + " " + (gt + 1).toFixed(1) : "0 99999") + '"></path></mask></defs><path class="wbSunBand" fill-rule="evenodd" d="' + rt + '"></path><path class="wbSunBand wbSunDay" fill-rule="evenodd" d="' + rt + '" mask="url(#' + T + 'sun-day)"></path><path class="wbSunBand wbSunDone" fill-rule="evenodd" d="' + rt + '" mask="url(#' + T + 'sun-done)"></path><circle class="wbSunDot' + (xt ? "" : " wbSunNight") + '" cx="' + Pt.x.toFixed(1) + '" cy="' + Pt.y.toFixed(1) + '" r="' + P + '"></circle>';
  }
  const Oo = typeof ResizeObserver == "function" ? new ResizeObserver((d) => d.forEach((g) => br(g.target))) : null;
  function sn() {
    Oo == null || Oo.disconnect(), S.querySelectorAll("svg.wbSunTrack").forEach((d) => {
      br(d), Oo == null || Oo.observe(d);
    });
  }
  function zs(d, g, w) {
    const x = (K) => T + "moon-" + K, P = d > 0.995 ? "" : '<path class="wbMoonNight" filter="url(#' + x("terminator") + ')" d="' + pg(61, 61, 57.9, d) + '"' + (g ? ' transform="translate(122 0) scale(-1 1)"' : "") + "></path>", V = (K, X, G, at, rt, xt) => '<filter id="' + x(K) + '" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="' + X + '" numOctaves="' + G + '" seed="' + at + '"></feTurbulence><feColorMatrix values="0.33 0.33 0.33 0 0 0.33 0.33 0.33 0 0 0.33 0.33 0.33 0 0 0 0 0 0 1"></feColorMatrix><feComponentTransfer>' + ["R", "G", "B"].map((Ft) => "<feFunc" + Ft + ' type="linear" slope="' + rt + '" intercept="' + xt + '"></feFunc' + Ft + ">").join("") + "</feComponentTransfer></filter>";
    return '<svg class="wbMoonArt" width="122" height="122" viewBox="0 0 122 122" aria-hidden="true"><defs><radialGradient id="' + x("fill") + '" cx="0.42" cy="0.38" r="0.68"><stop offset="0" stop-color="#ECECE8"></stop><stop offset="0.7" stop-color="#D2D2CD"></stop><stop offset="1" stop-color="#ACACA7"></stop></radialGradient><clipPath id="' + x("clip") + '"><circle cx="61" cy="61" r="54.9"></circle></clipPath><filter id="' + x("soften") + '" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2.6"></feGaussianBlur></filter><filter id="' + x("glow") + '" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.2"></feGaussianBlur></filter><filter id="' + x("terminator") + '" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="1"></feGaussianBlur></filter>' + V("mottle", "0.045", 4, 3, 1.8, -0.4) + V("grain", "1.2", 2, 7, 2, -0.5) + '</defs><g clip-path="url(#' + x("clip") + ')"><circle cx="61" cy="61" r="54.9" fill="url(#' + x("fill") + ')"></circle><g' + (w ? ' transform="rotate(180 61 61)"' : "") + '><g class="wbMaria" filter="url(#' + x("soften") + ')">' + fg.map(([K, X, G, at, rt, xt]) => '<ellipse cx="' + K + '" cy="' + X + '" rx="' + G + '" ry="' + at + '" fill-opacity="' + xt + '" transform="rotate(' + rt + " " + K + " " + X + ')"></ellipse>').join("") + "</g>" + mg.map(([K, X, G]) => '<circle class="wbCrater" cx="' + K + '" cy="' + X + '" r="' + G + '"></circle>').join("") + '<g class="wbRays" filter="url(#' + x("glow") + ')">' + gg.map(([K, X]) => '<line x1="54.4" y1="95" x2="' + K + '" y2="' + X + '"></line>').join("") + '</g><g class="wbBrightSpots" filter="url(#' + x("glow") + ')">' + fu.map(([K, X, G]) => '<circle cx="' + K + '" cy="' + X + '" r="' + G * 2 + '"></circle>').join("") + "</g>" + fu.map(([K, X, G]) => '<circle class="wbBrightCenter" cx="' + K + '" cy="' + X + '" r="' + G + '"></circle>').join("") + '</g><rect class="wbMottle" width="122" height="122" filter="url(#' + x("mottle") + ')"></rect><rect class="wbGrain" width="122" height="122" filter="url(#' + x("grain") + ')"></rect>' + P + '</g><circle cx="61" cy="61" r="54.9" fill="none" stroke="#B4B4B4" stroke-width="0.2"></circle></svg>';
  }
  function vo(d) {
    const g = Z, w = Gr(d), x = (w == null ? void 0 : w.lat) ?? 0, P = kc(g), V = pu(d), K = V ? d.states[V] : void 0, X = ur(K) && H1.includes(K.state) ? K.state : ag(P.phase), { rise: G, set: at } = w ? eg(g, w.lat, w.lon) : {}, rt = P.phase > 0.5 != x < 0, xt = ee(Math.round(P.fraction * 100), d.locale) + "%", Ft = G ?? at;
    return Ft && oa(Ft, d), pa({
      icon: de.night,
      name: kt.moon,
      sub: kt.phases[X],
      callouts: [...G ? [[kt.callout.moonrise, oa(G, d)]] : [], ...at ? [[kt.callout.moonset, oa(at, d)]] : [], [kt.callout.lit, xt]],
      // at M, how much of it is lit (Matt, 10 Nov)
      zone: '<div class="wbMoonBox">' + zs(P.fraction, rt, x < 0) + "</div>" + Ts(Ka(ee(Math.round(P.fraction * 100), d.locale), "%"))
    });
  }
  function Re(d, g) {
    var Et;
    const w = Ve(d, g, "wind_speed");
    if (!w || !be(w.value)) return "";
    const x = Ve(d, g, "wind_gust_speed"), P = Ve(d, g, "wind_bearing"), V = P && be(P.value) ? Number(P.value) : void 0, K = ig(Number(w.value), (Et = w.stateObj.attributes) == null ? void 0 : Et.wind_speed_unit), X = Ns(d, w.stateObj, "wind_speed", w.value), G = V !== void 0 ? kt.cardinal[R1[((V + 11.25) / 22.5 | 0) % 16]] : void 0, at = x ? lu(d, x.stateObj, "wind_gust_speed", x.value) : void 0, rt = [G ? na(kt.windFrom, { direction: G }) : void 0, K !== void 0 ? K + " " + kt.beaufort : void 0].filter(Boolean).join(" · ") || at, xt = ($t, Pt) => {
      const gt = ($t - 90) * Math.PI / 180;
      return [100 + Pt * Math.cos(gt), 100 + Pt * Math.sin(gt)];
    }, Ft = Array.from({ length: 36 }, ($t, Pt) => Pt * 10).map(($t) => {
      const Pt = $t % 90 === 0, [gt, qt] = xt($t, 97), [Wt, re] = xt($t, Pt ? 83 : 89);
      return '<line class="wbTick' + (Pt ? " wbMajor" : "") + '" x1="' + gt + '" y1="' + qt + '" x2="' + Wt + '" y2="' + re + '"></line>';
    }).join(""), Ht = [["n", 0], ["e", 90], ["s", 180], ["w", 270]].map(([$t, Pt]) => {
      const [gt, qt] = xt(Pt, 64);
      return '<text class="wbLetter' + ($t === "n" ? " wbNorth" : "") + '" x="' + gt + '" y="' + qt + '">' + Ct(kt.cardinal[$t]) + "</text>";
    }).join("");
    return pa({ icon: de.windy, name: kt.wind, sub: rt, cls: "wbWind", visual: '<svg viewBox="0 0 200 200" aria-hidden="true">' + Ft + Ht + (V !== void 0 ? '<path class="wbMarker" transform="rotate(' + V + ' 100 100)" d="M 100 24 L 91 5 L 109 5 Z"></path>' : "") + '<circle class="wbDisc" cx="100" cy="100" r="46"></circle><text class="wbSpeed" x="100" y="102">' + Ct(X.number) + '</text><text class="wbSpeedUnit" x="100" y="124">' + Ct(X.unit) + "</text></svg>" });
  }
  const Kr = (d, g) => {
    if (d < 3) return kt.advice.fine;
    if (d < 8) return kt.advice.sunblock;
    const w = Date.now(), x = O("hourly").find((P) => P.uv_index != null && new Date(P.datetime).getTime() > w && P.uv_index < 6);
    return x && new Date(x.datetime).toDateString() === (/* @__PURE__ */ new Date()).toDateString() ? na(kt.advice.avoidUntil, { time: oa(new Date(x.datetime), g) }) : kt.advice.avoidToday;
  };
  function Wi(d, g) {
    const w = Ve(d, g, "uv_index");
    if (!w || !be(w.value)) return "";
    const x = Number(w.value), P = kt.uvLevel[cu(x)], V = /* @__PURE__ */ new Date();
    V.setHours(23, 59, 59, 999);
    const K = O("hourly").filter((rt) => rt.uv_index != null && new Date(rt.datetime) > /* @__PURE__ */ new Date() && new Date(rt.datetime) <= V).reduce((rt, xt) => !rt || xt.uv_index > rt.uv ? { uv: xt.uv_index, time: new Date(xt.datetime) } : rt, void 0), X = O1[cu(x)], G = 216 * Math.min(1, Math.max(0.08, 0.4 + (x - 4.5) * (0.5 / 5.5))), at = '<svg class="wbUvArt" viewBox="0 0 216 198" preserveAspectRatio="xMinYMin slice" aria-hidden="true"><defs><radialGradient id="' + T + 'uv-sun" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="' + G.toFixed(1) + '"><stop offset="0" style="stop-color:color-mix(in srgb, ' + X + ' 28%, #fff6dd)"></stop><stop offset=".62" style="stop-color:color-mix(in srgb, ' + X + ' 62%, #fff6dd)"></stop><stop offset="1" style="stop-color:' + X + '"></stop></radialGradient></defs><circle class="wbUvSun" cx="0" cy="0" r="' + G.toFixed(1) + '" fill="url(#' + T + 'uv-sun)"></circle></svg><div class="wbUvBig"><span class="wbUvNum">' + Ct(ee(Math.round(x), d.locale)) + '</span><span class="wbUvWord">' + Ct(P) + "</span></div>" + Ts(Ka(ee(Math.round(x), d.locale), ""));
    return pa({
      icon: de.sunnyAlert,
      name: kt.metrics.uv_index,
      sub: K && K.uv > x ? na(kt.uvPeak, { level: P, uv_index: ee(Math.round(K.uv), d.locale), time: oa(K.time, d) }) : P,
      zone: at,
      cls: "wbUv",
      callouts: [Kr(x, d), [kt.callout.now, ee(Math.round(x), d.locale) + " · " + P], [kt.callout.peak, K && K.uv > x ? ee(Math.round(K.uv), d.locale) + " at " + oa(K.time, d) : kt.callout.now]]
    });
  }
  function Xr(d) {
    const g = O("daily")[0], w = U.temperatureHistory;
    if (!g || new Date(g.datetime).toDateString() !== (/* @__PURE__ */ new Date()).toDateString() || !be(g.temperature) || !w || w.dailyHighs.length < _1) return "";
    const x = Number(g.temperature), P = w.dailyHighs.reduce((Pt, gt) => Pt + gt, 0) / w.dailyHighs.length, V = Math.round(x - P) || 0, K = V > 0 ? "above" : V < 0 ? "below" : "same", X = [...w.days, { date: /* @__PURE__ */ new Date(), high: x, today: !0 }], G = X.map((Pt) => Pt.high).concat(P), at = Math.min(...G) - 1, rt = Math.max(...G) + 1, xt = (Pt) => (1 - (Pt - at) / (rt - at)) * 100, Ft = (Pt) => (Pt + 0.5) / X.length * 100, Ht = X.map((Pt, gt) => [Ft(gt), xt(Pt.high)]), Et = Ht.map(([Pt, gt], qt) => (qt ? "L" : "M") + Pt.toFixed(2) + " " + gt.toFixed(2)).join(""), $t = '<div class="wbCompareBars wbTrend" aria-hidden="true"><div class="wbTrendPlot"><svg viewBox="0 0 100 100" preserveAspectRatio="none"><defs><linearGradient id="' + T + 'trend" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--primary)" stop-opacity=".28"></stop><stop offset="1" style="stop-color:var(--primary)" stop-opacity="0"></stop></linearGradient></defs><path class="wbTrendArea" d="' + Et + "L" + Ht[Ht.length - 1][0].toFixed(2) + " 100L" + Ht[0][0].toFixed(2) + ' 100Z" fill="url(#' + T + 'trend)"></path><line class="wbAvgLine" x1="0" x2="100" y1="' + xt(P).toFixed(2) + '" y2="' + xt(P).toFixed(2) + '" vector-effect="non-scaling-stroke"></line><path class="wbTrendLine" d="' + Et + '" vector-effect="non-scaling-stroke"></path></svg><span class="wbTrendAvg" style="top:' + xt(P).toFixed(2) + '%">' + Ct(Ae(d, P)) + "</span>" + X.map((Pt, gt) => {
      const qt = Pt.today ? " wbToday" : "", Wt = "left:" + Ft(gt).toFixed(2) + "%;top:" + xt(Pt.high).toFixed(2) + "%";
      return '<i class="wbTrendDot' + qt + '" style="' + Wt + '"></i><span class="wbAvgValue' + qt + '" style="' + Wt + '">' + Ct(Ae(d, Pt.high)) + "</span>";
    }).join("") + '</div><div class="wbTrendDays">' + X.map((Pt, gt) => '<span class="wbAvgDay' + (Pt.today ? " wbToday" : "") + '" style="left:' + Ft(gt).toFixed(2) + '%">' + Ct(G1(Pt.date, d)) + "</span>").join("") + "</div></div>";
    return pa({
      icon: de.chartLine,
      name: kt.metrics.compared_to_average,
      double: !0,
      sub: na(kt.highsLastDays, { days: w.days.length }),
      visual: '<div class="wbCompare"><div class="wbCompareText"><div class="wbCompareNumber">' + (V > 0 ? "+" : "") + Ct(Ae(d, V)) + '</div><div class="wbCompareWords">' + Ct(kt.average[K]) + '</div><div class="wbCompareTemps">' + Ct(na(kt.todayVsAverage, { today: Ae(d, x), average: Ae(d, P) })) + "</div></div>" + $t + "</div>"
    });
  }
  function Gs(d, g) {
    const w = Ve(d, g, "humidity");
    if (!w || !be(w.value)) return "";
    const x = Ve(d, g, "dew_point"), P = Math.max(0, Math.min(100, Number(w.value)));
    return pa({
      icon: de.waterPercent,
      name: kt.metrics.humidity,
      sub: x && be(x.value) ? na(kt.dewPoint, { dew_point: Ae(d, x.value) }) : void 0,
      backdrop: '<div class="wbWater" style="height:' + P + '%"><div class="wbMist"></div><div class="wbBody"></div><div class="wbHaze wbOne"></div><div class="wbHaze wbTwo"></div></div>',
      visual: '<div class="wbWaterValue">' + Ka(ee(Math.round(Number(w.value)), d.locale), "%") + "</div>"
    });
  }
  function Vi(d, g) {
    var Pt, gt, qt;
    const w = Ve(d, g, "pressure");
    if (!w || !be(w.value)) return "";
    const x = Number(w.value), P = (Pt = w.stateObj.attributes) == null ? void 0 : Pt.pressure_unit, V = du(x, P), K = ((gt = U.pressureHistory) == null ? void 0 : gt.entityId) === w.stateObj.entity_id ? du(U.pressureHistory.value, P) : void 0;
    let X;
    if (V !== void 0 && K !== void 0) {
      const Wt = V - K;
      X = Wt >= Jp ? "rising" : Wt <= -Jp ? "falling" : "steady";
    }
    const G = Ns(d, w.stateObj, "pressure", Math.round(x)), at = w.stateObj, rt = (Wt) => P === "inHg" ? Math.round(Wt * 100) / 100 : Math.round(Wt), xt = (Wt) => lu(d, at, "pressure", rt(Wt)), Ft = K !== void 0 ? U.pressureHistory.value : void 0, Ht = Ft !== void 0 ? rt(x - Ft) : void 0, Et = (qt = at.entity_id) != null && qt.startsWith("weather.") ? O("hourly").find((Wt) => be(Wt.pressure) && new Date(Wt.datetime).getTime() >= Date.now() + 3 * ce - 30 * Ke) : void 0, $t = [
      ...X ? [kt.advice[X]] : [],
      ...Ft !== void 0 ? [[kt.callout.hoursAgo, xt(Ft)], [kt.callout.change, (Ht > 0 ? "+" : Ht < 0 ? "−" : "") + xt(Math.abs(Ht))]] : [],
      ...Et ? [[kt.callout.inHours, xt(Number(Et.pressure))]] : []
    ];
    return pa({
      icon: de.gauge,
      name: kt.metrics.pressure,
      sub: X ? kt.pressure[X] : void 0,
      cls: "wbPressure",
      callouts: $t,
      zone: '<div class="wbTapeRow"><div class="wbTapeValue">' + Ka(G.number) + '<span class="wbTapeUnit">' + Ct(G.unit) + "</span></div>" + (V !== void 0 ? Gt(d, V) : "") + "</div>"
    });
  }
  function Gt(d, g) {
    const P = Math.floor(g) - 11;
    return '<svg class="wbTape" viewBox="0 0 76 200" preserveAspectRatio="xMaxYMid meet" aria-hidden="true">' + Array.from({ length: 24 }, (V, K) => P + K).map((V) => {
      const K = 100 - (V - g) * 9;
      if (K < 22 || K > 178) return "";
      const X = V % 5 === 0;
      return '<g opacity="' + Math.max(0.15, 1 - Math.abs(K - 100) / 100) + '"><line class="wbTapeTick" x1="' + (X ? 2 : 8) + '" x2="26" y1="' + K + '" y2="' + K + '"></line>' + (X ? '<text class="wbTapeLabel" x="33" y="' + K + '">' + Ct(ee(V, d.locale, { useGrouping: !1 })) + "</text>" : "") + "</g>";
    }).join("") + '<text class="wbTapeEnd" x="14" y="8">' + Ct(kt.high) + '</text><text class="wbTapeEnd" x="14" y="192">' + Ct(kt.low) + '</text><line class="wbTapeMarker" x1="0" x2="30" y1="100" y2="100"></line></svg>';
  }
  function yt(d) {
    var G, at;
    const g = Mc(d), w = g ? d.states[g] : void 0;
    if (!w || ((G = U.rain) == null ? void 0 : G.entityId) !== g || !be(U.rain.change)) return "";
    const x = ((at = w.attributes) == null ? void 0 : at.unit_of_measurement) ?? "", P = lt(d, "hourly"), V = Date.now() + Sa, K = O("hourly").filter((rt) => rt.precipitation != null && new Date(rt.datetime).getTime() <= V), X = K.reduce((rt, xt) => rt + Number(xt.precipitation), 0);
    return pa({
      icon: de.rainy,
      name: kt.metrics.precipitation,
      sub: P && K.length ? na(kt.rainExpected, { amount: ee(X, d.locale, { maximumFractionDigits: 1 }) + " " + kn(d, P, "precipitation") }) : kt.rainLast24h,
      visual: Ka(ee(U.rain.change, d.locale, { maximumFractionDigits: 1 }), x) + (K.length > 1 ? hg(K.map((rt) => ({ label: "", value: Number(rt.precipitation) }))) : "")
    });
  }
  function ye(d, g) {
    const w = Ve(d, g, "visibility");
    if (!w || !be(w.value)) return "";
    const x = Ns(d, w.stateObj, "visibility", w.value), P = n1(Number(w.value), kn(d, w.stateObj, "visibility"));
    return pa({
      icon: de.eyeOutline,
      name: kt.metrics.visibility,
      sub: kt.visibilityLevel[r1(P)],
      visual: '<div class="wbSea"><canvas class="wbSeaArt" data-wb-sea="' + P + '" aria-hidden="true"></canvas><div class="wbSeaFact">' + Ct(jt(d, P)) + '</div><div class="wbSeaValue">' + Ka(x.number, x.unit) + "</div></div>"
    });
  }
  function jt(d, g) {
    var V;
    const w = o1((V = d.config) == null ? void 0 : V.country, g);
    if (w) return na(kt.visibilityLandmarks, { from: w.from, to: w.to });
    const x = g / L1 * 60;
    if (x < 60) {
      const K = x < 5 ? Math.max(1, Math.round(x)) : 5 * Math.round(x / 5);
      if (K < 60) return na(kt.walkMinutes, { minutes: ee(K, d.locale) });
    }
    const P = Math.max(1, Math.round(x / 30) / 2);
    return P < 8 ? na(kt.walkHours, { hours: ee(P, d.locale) }) : kt.walkDay;
  }
  function je(d) {
    U.categories === void 0 && Pa(d);
    const g = Vt(d), w = (G) => G.map((at) => d.states[at]).filter(ur), x = w(g.air), P = w(g.pollen);
    if (!x.length && !P.length) return "";
    const V = [...x, ...P], K = (G) => P.includes(G) ? de.flower : de.airFilter, X = V.find((G) => G.entity_id === dt.aq);
    return X ? eo(d, X, K(X)) : '<div class="wbCard wbHc wbAq"><div class="wbHeader"><h2 class="wbTitle">' + Ct(kt.airQuality) + '</h2></div><div class="wbAqTiles">' + V.map((G) => '<button class="wbTile" data-wb="aq-open" data-entity="' + Ct(G.entity_id) + '"><span class="wbChip">' + en(K(G)) + '</span><span class="wbText"><span class="wbName">' + Ct(yn(d, G)) + '</span><span class="wbSub">' + Ct(Jo(d, G)) + "</span></span></button>").join("") + "</div></div>";
  }
  function eo(d, g, w) {
    var rt, xt, Ft;
    const x = ((rt = g.attributes) == null ? void 0 : rt.unit_of_measurement) ?? "", P = ((xt = g.attributes) == null ? void 0 : xt.device_class) === "pm25" && x === au && be(g.state), V = Number(g.state), K = P ? Ls(V) : void 0, X = ((Ft = U.aqHistory) == null ? void 0 : Ft.entityId) === g.entity_id ? U.aqHistory.points : void 0, G = (Ht) => Math.min(100, Math.max(0, Ht / As * 100));
    let at;
    if (X && X.length > 1) at = hu(X, (Ht) => (ee(Ht, d.locale, { maximumFractionDigits: 1 }) + " " + x).trim());
    else if (K) {
      let Ht = 0;
      const Et = wh.map(([$t, Pt]) => {
        const gt = G(Math.min(Pt, As)), qt = eu[$t] + " " + Ht + "% " + gt + "%";
        return Ht = gt, qt;
      });
      at = '<div class="wbScale" role="meter" aria-label="' + Ct(kt.fineParticles) + '" aria-valuemin="0" aria-valuemax="' + As + '" aria-valuenow="' + V + '" style="background:linear-gradient(to right, ' + Et.join(", ") + ')"><i style="left:' + G(V) + '%"></i></div><div class="wbGraphNote"><span>0</span><span>' + As + " " + au + "</span></div>";
    } else at = '<span class="wbGraphNote"><span>' + Ct(Jo(d, g)) + "</span></span>";
    return '<div class="wbCard wbHc wbAq wbAqOpen"><div class="wbOpen"><div class="wbOpenHead"><span class="wbChip">' + en(w) + '</span><span class="wbText"><span class="wbName">' + Ct(yn(d, g)) + '</span><span class="wbSub">' + Ct(Jo(d, g)) + (K ? " · " + Ct(kt.aqLevel[K]) : "") + '</span></span><button class="wbBack" title="' + Ct(kt.back) + '" data-wb="aq-close">' + en(de.back) + '</button></div><div class="wbGraph">' + at + "</div></div></div>";
  }
  const Bn = { good: "Good", fair: "Fair", moderate: "Moderate", poor: "Poor", very_poor: "Very poor", extremely_poor: "Extremely poor" }, $s = (d) => d <= 50 ? "Good" : d <= 100 ? "Moderate" : d <= 150 ? "Unhealthy for some" : d <= 200 ? "Unhealthy" : d <= 300 ? "Very unhealthy" : "Hazardous";
  function ao(d) {
    const g = /* @__PURE__ */ new Map();
    return Object.values(d.states || {}).filter((w) => {
      var x;
      return w.entity_id.startsWith("sensor.") && Ws.includes(((x = w.attributes) == null ? void 0 : x.device_class) ?? "") && ur(w) && $r(d, w.entity_id);
    }).sort((w, x) => w.entity_id.localeCompare(x.entity_id)).forEach((w) => {
      g.has(w.attributes.device_class) || g.set(w.attributes.device_class, w);
    }), Ws.map((w) => g.get(w)).filter(Boolean);
  }
  const wr = (d) => Object.values(d.states || {}).filter((g) => {
    var w, x;
    return g.entity_id.startsWith("sensor.") && ur(g) && $r(d, g.entity_id) && (((x = (w = d.entities) == null ? void 0 : w[g.entity_id]) == null ? void 0 : x.translation_key) ?? g.entity_id).toLowerCase().includes("pollen");
  }), ji = ["none", "very_low", "low", "moderate", "high", "very_high"], ln = (d) => be(d.state) ? Number(d.state) : ji.indexOf(String(d.state).toLowerCase().replace(/ /g, "_")), oo = (d) => {
    const g = String(d).replace(/_/g, " ");
    return g[0].toUpperCase() + g.slice(1);
  }, Jr = (d, g, w) => {
    const x = w ? d === "aqi" ? g <= 50 ? "good" : g <= 100 ? "moderate" : "poor" : d === "pm25" ? Ls(g) : null : null;
    return x === "good" || x === "fair" ? kt.advice.window : x === "moderate" || x === null ? kt.advice.fine : kt.advice.closed;
  }, Us = ["good", "fair", "moderate", "poor", "very_poor", "extremely_poor"], Pn = (d) => Us[d <= 50 ? 0 : d <= 100 ? 1 : d <= 150 ? 2 : d <= 200 ? 3 : d <= 300 ? 4 : 5], cn = "M43 43q1 8 0 10M77 42q1 8 -1 10", Rn = {
    good: [cn, "M34 69Q61 98 86 67"],
    fair: [cn, "M40 74Q61 89 81 72"],
    moderate: [cn, "M41 79Q60 76 80 81"],
    poor: [cn, "M41 85Q60 73 80 86"],
    very_poor: ["M36 38l13 5M84 37l-13 5M43 48q1 7 0 9M77 47q1 7 -1 9", "M37 90Q60 64 84 89"],
    extremely_poor: ["M37 41l12 11M49 41l-12 11M71 40l12 11M83 40l-12 11", "M36 84q6 -8 12 0t12 0t12 0t12 0"]
  }, zi = (d) => '<svg class="wbAqFace" viewBox="0 0 120 120" aria-hidden="true"><path d="M60 9C89 8 112 32 110 61C109 90 87 112 58 111C30 110 9 88 10 59C11 31 33 10 63 12"></path><path class="wbAqEyes" d="' + Rn[d][0] + '"></path><path d="' + Rn[d][1] + '"></path></svg>';
  function Ys(d) {
    const g = ao(d), w = g[0];
    if (!w) return pa({ icon: de.airFilter, name: kt.airQuality, sub: kt.noAir, visual: Ka("–", ""), cls: "wbBase" });
    const x = w.attributes.device_class, P = Number(w.state), V = be(w.state), K = x === "aqi" && V ? $s(P) : x === "pm25" && V ? Bn[Ls(P)] : Jo(d, w), X = V ? ee(Math.round(P), d.locale) : String(w.state), G = x === "aqi" ? "AQI" : w.attributes.unit_of_measurement || "", at = V && x === "aqi" ? Pn(P) : V && x === "pm25" ? Ls(P) : null;
    return pa(at ? {
      icon: de.airFilter,
      name: kt.airQuality,
      sub: K,
      cls: "wbAqSmile",
      zone: '<div class="wbAqFill" style="background:' + eu[at] + '">' + zi(at) + '<div class="wbAqBig"><span class="wbAqNum">' + Ct(X) + "</span>" + (G ? '<span class="wbAqUnit">' + Ct(G) + "</span>" : "") + "</div></div>" + Ts(Ka(X, G)),
      callouts: [Jr(x, P, V), ...g.slice(1, 3).map((rt) => [yn(d, rt), Jo(d, rt)])]
    } : {
      icon: de.airFilter,
      name: kt.airQuality,
      sub: K,
      cls: "wbBase",
      zone: Ka(X, G),
      callouts: [Jr(x, P, V), ...g.slice(1, 3).map((rt) => [yn(d, rt), Jo(d, rt)])]
    });
  }
  const Zs = [
    ["wbSeed", '<svg viewBox="0 0 22 30" aria-hidden="true"><path d="M11 28V11" fill="none" stroke="currentColor" stroke-width="1"></path><path d="M11 11L3 6M11 11L5 2.5M11 11L8.5 1M11 11L13.5 1M11 11L17 2.5M11 11L19 6" fill="none" stroke="currentColor" stroke-width=".8" stroke-linecap="round"></path><circle cx="11" cy="28.5" r="1.4" fill="currentColor"></circle></svg>'],
    ["wbGrain", '<svg viewBox="0 0 12 12" aria-hidden="true"><circle cx="6" cy="6" r="3.3" fill="currentColor"></circle><path d="M6 1.2v1.4M6 9.4v1.4M1.2 6h1.4M9.4 6h1.4M2.6 2.6l1 1M8.4 8.4l1 1M2.6 9.4l1-1M8.4 3.6l1-1" stroke="currentColor" stroke-width=".9" stroke-linecap="round"></path></svg>'],
    ["wbStem", '<svg viewBox="0 0 10 30" aria-hidden="true"><path d="M5 29Q3.6 18 5 8" fill="none" stroke="currentColor" stroke-width="1"></path><ellipse cx="5" cy="6" rx="2.3" ry="4.6" fill="currentColor"></ellipse></svg>']
  ], yo = (d) => {
    const g = [1, 3, 5, 7, 10, 13][Math.max(0, Math.min(5, Number.isFinite(d) ? Math.round(d) : 0))];
    return '<div class="wbPollenAir" aria-hidden="true">' + Array.from({ length: g }, (w, x) => {
      const [P, V] = Zs[x % 3], K = 10 + x * 7 % 9, X = 2.6 + x * 5 % 4 * 0.4;
      return '<span class="wbFloat ' + P + '" style="top:' + (4 + x * 37 % 52) + "%;--x:" + (x * 29 % 90 + 4) + "%;--s:" + (0.8 + x * 13 % 5 / 10).toFixed(1) + ";animation-duration:" + K + "s;animation-delay:-" + (x * 2.3 % K).toFixed(1) + 's"><span class="wbPush"><span class="wbBob" style="animation-duration:' + X.toFixed(1) + "s;animation-delay:-" + (x * 0.7 % X).toFixed(1) + 's">' + V + "</span></span></span>";
    }).join("") + "</div>";
  };
  function Ks(d) {
    const g = wr(d).sort((P, V) => ln(V) - ln(P));
    if (!g.length) return pa({ icon: de.flower, name: kt.pollen, sub: kt.noPollen, visual: Ka("–", ""), cls: "wbBase" });
    const w = g[0], x = (P) => be(P.state) ? Jo(d, P) : oo(P.state);
    return pa({
      icon: de.flower,
      name: kt.pollen,
      sub: yn(d, w) + " · " + x(w),
      cls: "wbBase wbPollen",
      zone: yo(ln(w)) + Ka(x(w), ""),
      callouts: g.slice(0, 3).map((P) => [yn(d, P), x(P)])
    });
  }
  function dn(d) {
    var X;
    const g = Date.now(), w = O("hourly").filter((G) => {
      const at = new Date(G.datetime).getTime();
      return at > g - ce && at < g + 12 * ce;
    }), x = w.find((G) => (G.precipitation_probability ?? 0) >= 50 || (G.precipitation ?? 0) >= 0.2), P = x ? na(kt.rainFrom, { time: oa(new Date(Math.max(g, new Date(x.datetime).getTime())), d) }) : w.length ? kt.noRain12 : void 0, V = (A == null ? void 0 : A()) || "rainviewer";
    let K;
    if (V.startsWith("camera:")) {
      const G = d.states[V.slice(7)], at = G && G.state !== "unavailable" && ((X = G.attributes) == null ? void 0 : X.entity_picture);
      K = at ? '<div class="wbRadar wbRadarCam" aria-hidden="true"><img class="wbRadarImg" src="' + Ct(at) + '" data-src="' + Ct(at) + '" alt=""></div>' : '<div class="wbRadar" aria-hidden="true"><span class="wbRadarNote">' + Ct(kt.cameraOff) + "</span></div>";
    } else {
      const G = Gr(d);
      K = G ? '<div class="wbRadar wbRadarMap" aria-hidden="true" data-lat="' + G.lat + '" data-lon="' + G.lon + '"><i class="wbRadarHome"></i></div>' : '<div class="wbRadar" aria-hidden="true"><i class="wbRadarRing"></i><i class="wbRadarHome"></i><span class="wbRadarNote">' + Ct(kt.noLocation) + "</span></div>";
    }
    return pa({ icon: de.radar, name: kt.rainRadar, sub: P, cls: "wbBase wbRadarTile", visual: K });
  }
  const No = {
    current: fr,
    hourly: Yr,
    sun: En,
    moon: vo,
    wind: Re,
    uv_index: Wi,
    compared_to_average: Xr,
    humidity: Gs,
    pressure: Vi,
    precipitation: yt,
    visibility: ye,
    air_quality: je,
    aq_tile: Ys,
    pollen_tile: Ks,
    radar_tile: dn
  }, xo = [["day", "Last 24 hours", 1], ["week", "Last 7 days", 7], ["month", "Last 30 days", 30]], ma = (d, g) => {
    var w;
    return g.toLocaleDateString((w = d.locale) == null ? void 0 : w.language, { day: "numeric", month: "short" });
  }, Qr = (d) => {
    const g = new Date(d);
    return g.setMinutes(g.getMinutes() - g.getTimezoneOffset()), g.toISOString().slice(0, 10);
  }, ga = () => {
    const d = dt.range, g = Date.now();
    if (d.preset !== "custom") {
      const P = xo.find(([V]) => V === d.preset)[2];
      return [g - P * Sa, g];
    }
    const w = Mn(/* @__PURE__ */ new Date(d.from + "T00:00")).getTime(), x = Math.min(g, Mn(/* @__PURE__ */ new Date(d.to + "T00:00")).getTime() + Sa);
    return [Math.min(w, x - ce), x];
  }, Hn = (d) => {
    const g = dt.range;
    if (g.preset !== "custom") return xo.find(([P]) => P === g.preset)[1];
    const [w, x] = ga();
    return g.from === g.to ? ma(d, new Date(w)) : ma(d, new Date(w)) + " – " + ma(d, new Date(x - 1));
  }, On = () => dt.range.preset === "custom" ? dt.range.from + "_" + dt.range.to : dt.range.preset, We = (d, g) => g - d <= 2 * Sa, vr = (d, g, w, x) => We(w, x) ? oa(g, d) : ma(d, g), ti = (d, g = 60) => {
    const w = Math.max(1, Math.ceil(d.length / g));
    return d.filter((x, P) => P % w === 0 || P === d.length - 1);
  }, Gi = (d, g, w, x, P = !1) => d.callWS({
    type: "history/history_during_period",
    start_time: new Date(w).toISOString(),
    end_time: new Date(x).toISOString(),
    entity_ids: [g],
    minimal_response: P,
    no_attributes: P,
    significant_changes_only: !1
  }), pn = (d) => async (g, w, x, P) => {
    const V = Ve(g, w, d);
    if (!V) return [];
    const K = V.stateObj.entity_id, X = await Gi(g, K, x, P);
    return ti(((X == null ? void 0 : X[K]) ?? []).map((G) => {
      var xt;
      const at = ((xt = G.a) == null ? void 0 : xt[d]) ?? (be(G.s) ? Number(G.s) : void 0), rt = (G.lu ?? G.lc) * 1e3;
      return typeof at == "number" && rt >= x && rt <= P ? { t: new Date(rt), value: at } : null;
    }).filter(Boolean)).map((G) => ({ label: vr(g, G.t, x, P), value: G.value }));
  }, $i = (d, g) => async (w, x, P, V) => {
    const K = d(w);
    if (!K) return [];
    const X = K.entity_id, G = await Gi(w, X, P, V, !0);
    return ti(((G == null ? void 0 : G[X]) ?? []).map((at) => {
      const rt = g(at.s), xt = at.lu * 1e3;
      return rt == null || !Number.isFinite(rt) || xt < P || xt > V ? null : { t: new Date(xt), value: rt };
    }).filter(Boolean)).map((at) => ({ label: vr(w, at.t, P, V), value: at.value }));
  }, Ui = (d, g) => async (w, x, P, V) => {
    const K = Gr(w);
    if (!K) return [];
    const X = [];
    if (We(P, V)) for (let G = P; G <= V; G += ce / 2) X.push({ label: oa(new Date(G), w), value: d(new Date(G), K) });
    else for (let G = V; G >= P; G -= Sa) {
      const at = new Date(G), rt = g(at, K, w);
      rt != null && X.unshift({ label: ma(w, at), value: rt });
    }
    return ti(X);
  }, Na = (d) => wr(d).sort((g, w) => ln(w) - ln(g))[0], Io = (d, g, w) => {
    const x = Ve(d, g, w);
    return x ? kn(d, x.stateObj, w) : "";
  }, Nn = {
    current: { name: () => kt.modes.temperature, icon: () => de.sunny, load: pn("temperature"), fmt: (d, g, w) => Ae(d, w), now: (d, g) => {
      var w;
      return Ae(d, (w = Ve(d, g, "temperature")) == null ? void 0 : w.value);
    } },
    sun: {
      name: () => kt.sun,
      icon: () => de.sunny,
      load: Ui((d, g) => Math.round(js(d, g.lat, g.lon) / ha), (d, g, w) => {
        const x = Wr(w, d);
        return x.rise && x.set ? Math.round((x.set - x.rise) / ce * 10) / 10 : null;
      }),
      fmt: (d, g, w, x) => x ? ee(w, d.locale) + "°" : ee(w, d.locale) + " h",
      sub: (d) => d ? "How high the sun was" : "Hours of daylight a day"
    },
    moon: {
      name: () => kt.moon,
      icon: () => de.night,
      load: Ui((d) => Math.round(kc(d).fraction * 100), (d) => Math.round(kc(d).fraction * 100)),
      fmt: (d, g, w) => ee(w, d.locale) + "%",
      sub: () => "How much of it was lit"
    },
    uv_index: { name: () => kt.metrics.uv_index, icon: () => de.sunnyAlert, load: pn("uv_index"), fmt: (d, g, w) => ee(Math.round(w * 10) / 10, d.locale), now: (d, g) => {
      const w = Ve(d, g, "uv_index");
      return w ? ee(Number(w.value), d.locale) : "";
    } },
    humidity: { name: () => kt.metrics.humidity, icon: () => de.waterPercent, load: pn("humidity"), fmt: (d, g, w) => ee(Math.round(w), d.locale) + "%", now: (d, g) => {
      const w = Ve(d, g, "humidity");
      return w ? ee(Math.round(Number(w.value)), d.locale) + "%" : "";
    } },
    pressure: { name: () => kt.metrics.pressure, icon: () => de.gauge, load: pn("pressure"), fmt: (d, g, w) => ee(Math.round(w), d.locale) + " " + Io(d, g, "pressure"), now: (d, g) => {
      const w = Ve(d, g, "pressure");
      return w ? ee(Math.round(Number(w.value)), d.locale) + " " + Io(d, g, "pressure") : "";
    } },
    wind: { name: () => kt.wind, icon: () => de.windy, load: pn("wind_speed"), fmt: (d, g, w) => ee(Math.round(w), d.locale) + " " + Io(d, g, "wind_speed"), now: (d, g) => {
      const w = Ve(d, g, "wind_speed");
      return w ? ee(Math.round(Number(w.value)), d.locale) + " " + Io(d, g, "wind_speed") : "";
    } },
    visibility: { name: () => kt.metrics.visibility, icon: () => de.eyeOutline, load: pn("visibility"), fmt: (d, g, w) => ee(Math.round(w * 10) / 10, d.locale) + " " + Io(d, g, "visibility"), now: (d, g) => {
      const w = Ve(d, g, "visibility");
      return w ? ee(Number(w.value), d.locale) + " " + Io(d, g, "visibility") : "";
    } },
    aq_tile: {
      name: (d) => ao(d)[0] ? yn(d, ao(d)[0]) : kt.airQuality,
      icon: () => de.airFilter,
      load: $i((d) => ao(d)[0], (d) => be(d) ? Number(d) : null),
      fmt: (d, g, w) => {
        var V, K;
        const x = ao(d)[0], P = (V = x == null ? void 0 : x.attributes) == null ? void 0 : V.device_class;
        return ee(Math.round(w * 10) / 10, d.locale) + (P === "aqi" ? " AQI" : (K = x == null ? void 0 : x.attributes) != null && K.unit_of_measurement ? " " + x.attributes.unit_of_measurement : "");
      },
      now: (d) => {
        const g = ao(d)[0];
        return g ? Jo(d, g) : "";
      }
    },
    pollen_tile: {
      name: (d) => Na(d) ? yn(d, Na(d)) : kt.pollen,
      icon: () => de.flower,
      load: $i(Na, (d) => {
        const g = ln({ state: d });
        return g < 0 ? null : g;
      }),
      fmt: (d, g, w) => oo(ji[Math.round(w)] || ""),
      now: (d) => {
        const g = Na(d);
        return g ? oo(g.state) : "";
      }
    }
  }, Fo = {};
  let ei = null;
  async function ai(d) {
    const g = n == null ? void 0 : n();
    if (!g || !Nn[d]) return;
    const w = d + "|" + On(), [x, P] = ga();
    if (Fo[w] && Date.now() - Fo[w].at < 5 * Ke) return;
    Fo[w] = { at: Date.now(), points: null };
    try {
      Fo[w].points = await Nn[d].load(g, Ra(g), x, P);
    } catch {
      Fo[w].points = [];
    }
    Je(!0), ei === d && dt.graph === d && (ei = null, Yp(N.querySelector(".wbGraphCard")));
    const V = dt.graph === d && N.querySelector(".wbGraph .wbChart");
    V && mh(V, V.querySelector(".wbLine"), V.querySelectorAll(".wbArea"));
  }
  function yr(d, g) {
    const w = dt.range, x = Qr(Date.now()), [P, V] = ga(), K = w.pickFrom || Qr(P), X = w.pickTo || Qr(V - 1);
    return '<div class="wbRangePick" role="dialog" aria-label="Choose date range"><div class="wbRangePresets">' + xo.map(([G, at]) => '<button class="wbRangePreset" aria-pressed="' + (w.preset === G) + '" data-wb="graph-preset" data-range="' + G + '" data-wb-focus="graph-preset-' + G + '">' + Ct(at) + "</button>").join("") + '</div><div class="wbRangeDates"><label><span>From</span><input type="date" data-range-from value="' + K + '" max="' + x + '"></label><label><span>To</span><input type="date" data-range-to value="' + X + '" max="' + x + '"></label></div><button class="wbRangeApply" data-wb="graph-apply" data-wb-focus="graph-apply">Show these dates</button></div>';
  }
  function Yi(d, g, w) {
    var xt;
    const x = Nn[w], [P, V] = ga(), K = We(P, V), X = (xt = Fo[w + "|" + On()]) == null ? void 0 : xt.points, G = Math.max(120, Math.min(520, innerWidth - (innerWidth <= 620 ? 0 : 32)) - 2 * 18 - 32), rt = X ? X.length > 1 ? hu(X, (Ft) => x.fmt(d, g, Ft, K), 220, G) : '<span class="wbGraphNote"><span>No history for these dates</span></span>' : '<span class="wbGraphNote"><span>Loading…</span></span>';
    return '<div class="wbPopupBox"><div class="wbCard wbSquare wbGraphCard" role="dialog" aria-modal="true" aria-label="' + Ct(x.name(d)) + '"><div class="wbHead"><div class="wbChip wbPlain">' + vh(x.icon(d)) + '</div><div class="wbText"><span class="wbName">' + Ct(x.name(d)) + '</span><span class="wbSub">' + Ct(x.sub ? x.sub(K) : x.now ? x.now(d, g) : "") + '</span></div><button class="wbBack" title="Close" data-wb="graph-close" data-wb-focus="graph-close">' + en(de.close) + '</button></div><button class="wbRangeBtn" aria-haspopup="dialog" aria-expanded="' + !!dt.picking + '" title="Choose date range" data-wb="graph-pick" data-wb-focus="graph-pick">' + en(de.calendar) + "<span>" + Ct(Hn(d)) + "</span>" + en(de.chevronDown) + '</button><div class="wbGraph">' + rt + "</div></div>" + (dt.picking ? yr() : "") + "</div>";
  }
  function Je(d) {
    var Ft, Ht, Et, $t, Pt;
    const g = n == null ? void 0 : n();
    if (!g || et) return;
    const w = Ra(g);
    Mt(g, w), U.lastFetch || An();
    const x = Vt(g), P = pu(g), V = Mc(g), K = [
      ...w.map((gt) => g.states[gt]),
      g.states["sun.sun"],
      P && g.states[P],
      V && g.states[V],
      ...x.air.map((gt) => g.states[gt]),
      ...x.pollen.map((gt) => g.states[gt]),
      ...Y.some((gt) => k.includes(gt)) ? [...ao(g), ...wr(g)] : [],
      g.locale,
      g.config,
      g.entities,
      Math.floor(Date.now() / Ke)
    ];
    if (!d && nt && K.length === nt.length && K.every((gt, qt) => gt === nt[qt])) return;
    nt = K;
    const X = S.getRootNode(), G = X.activeElement || document.activeElement;
    for (const gt of Y) {
      const qt = H[gt];
      let Wt = "";
      try {
        Wt = No[gt](g, w) || "";
      } catch {
        Wt = "";
      }
      if (Wt === qt.html) continue;
      const re = G && qt.el.contains(G) ? (Ft = G.dataset) == null ? void 0 : Ft.wbFocus : void 0, Tt = qt.el.querySelector(".wbStripScroll"), ie = Tt ? Tt.scrollLeft : null;
      qt.html = Wt, qt.el.hidden = !Wt, qt.el.innerHTML = Wt;
      const ge = qt.el.querySelector(".wbStripScroll");
      ge && ie != null ? ge.scrollTo({ left: ie }) : ge != null && ge.dataset.start && ge.scrollTo({ left: Number(ge.dataset.start) * ge.clientWidth / Number(ge.dataset.span) }), re && !z && ((Ht = qt.el.querySelector('[data-wb-focus="' + re + '"]')) == null || Ht.focus());
    }
    let at = "";
    if (dt.graph)
      try {
        at = Yi(g, w, dt.graph) || "";
      } catch {
        at = "";
      }
    if (at !== it) {
      const gt = G && N.contains(G) ? (Et = G.dataset) == null ? void 0 : Et.wbFocus : void 0;
      it = at, N.innerHTML = at, N.hidden = !at, at && !N.isConnected && (S.closest("#app") || S).appendChild(N), gt && !z && (($t = N.querySelector('[data-wb-focus="' + gt + '"]')) == null || $t.focus({ preventScroll: !0 }));
    }
    sn(), S.querySelectorAll(".wbRadarMap").forEach((gt) => {
      gt._tiles || Sr(gt);
    }), z && ((Pt = S.querySelector('[data-wb-focus="' + z + '"]') || N.querySelector('[data-wb-focus="' + z + '"]')) == null || Pt.focus({ preventScroll: !0 }), z = null);
    let rt = !1, xt = !1;
    for (const gt of Y) {
      const qt = H[gt], Wt = !qt.el.hidden, re = J[gt] === "wide" || j.includes(gt), Tt = Y.indexOf(gt) >= Y.indexOf("moon"), ie = Wt && (Tt && re && !rt || !re && !xt);
      ie && re && (rt = !0), ie && !re && (xt = !0), qt.el.toggleAttribute("data-break", ie);
    }
    qn(performance.now());
  }
  function In() {
    q || et || (q = !0, queueMicrotask(() => {
      q = !1, Je(!0);
    }));
  }
  function xe() {
    const d = getComputedStyle(S), g = (K) => d.getPropertyValue(K).trim(), w = {};
    [["skyClearDay", "--wx-clear"], ["skyClearNight", "--wx-night"], ["skyCloudyDay", "--wx-cloudy"], ["cloudDay", "--wx-cloud-bright"], ["cloudNight", "--wx-cloudy"], ["rain", "--primary"]].forEach(([K, X]) => {
      g(X) && (w[K] = g(X));
    });
    const x = g("--color-text-primary") || "#f1f1f1", P = g("--color-bg-card") || "#222222", V = !!S.closest(".light");
    return { colors: { ...Qa, ...w }, ink: V ? x : P, paper: V ? P : x };
  }
  const Ia = (d, g) => {
    var w;
    d.width !== g.w && (d.width = g.w), d.height !== g.h && (d.height = g.h), (w = d.getContext("2d")) == null || w.putImageData(new ImageData(g.data, g.w, g.h), 0, 0);
  }, Bt = () => h && !V1();
  function Fn(d, g) {
    S.querySelectorAll("canvas[data-wb-strip]").forEach((w) => xr(w, st[w.dataset.wbStrip], d, g));
  }
  function xr(d, g, w, x) {
    if (!g || !d.getClientRects().length) return;
    const P = d.clientWidth, V = d.clientHeight;
    if (!P || !V) return;
    const K = { width: P, height: V, columns: g.columns || Zp, colors: x.colors, clock: w, ambient: Bt(), seed: g.seed, soft: 1.5 };
    if (l === "smooth") {
      const X = Math.min(2, window.devicePixelRatio || 1), G = Math.round(P * X), at = Math.round(V * X);
      d.width !== G && (d.width = G), d.height !== at && (d.height = at);
      const rt = d.getContext("2d");
      if (!rt) return;
      rt.setTransform(X, 0, 0, X, 0, 0), q0(rt, g.segs, K);
    } else Ia(d, F0(g.segs, { ...K, px: 2, oneBit: l === "onebit", ink: x.ink, paper: x.paper }));
  }
  function qn(d) {
    if (et) return;
    const g = xe();
    if (l !== "smooth") {
      const w = Bt();
      S.querySelectorAll("canvas[data-wb-wx]").forEach((x) => {
        x.getClientRects().length && Ia(x, M0(b0(x.dataset.wbWx, g.colors), { size: Number(x.dataset.size) || 40, px: 2, oneBit: l === "onebit", colors: g.colors, ink: g.ink, paper: g.paper, clock: d, idle: w }));
      });
    }
    S.querySelectorAll("canvas[data-wb-sea]").forEach((w) => {
      const x = w.clientWidth, P = w.clientHeight, V = Number(w.dataset.wbSea), K = x + "x" + P + ":" + V + ":" + g.colors.skyClearDay;
      !x || !P || !(V > 0) || w.dataset.painted === K || (w.dataset.painted = K, Ia(w, t1(x, P, V, g.colors)));
    }), Fn(d, g);
  }
  function un(d) {
    if (ht = 0, !(et || !Bt())) {
      if (!document.hidden)
        if (l === "smooth") Fn(d, xe());
        else {
          const g = Math.floor(d / 100);
          g !== tt && (tt = g, qn(d));
        }
      ht = requestAnimationFrame(un);
    }
  }
  function oi() {
    S.classList.toggle("wbMotion", Bt()), !ht && !et && Bt() && (ht = requestAnimationFrame(un));
  }
  function kr(d) {
    var w, x, P, V, K, X, G;
    if (d.target === N) {
      dt.graph = void 0, dt.picking = !1, Je(!0);
      return;
    }
    const g = (x = (w = d.target).closest) == null ? void 0 : x.call(w, "[data-wb]");
    if (!g || !(S.contains(g) || N.contains(g))) {
      const at = (V = (P = d.target).closest) == null ? void 0 : V.call(P, ".wbItem"), rt = at == null ? void 0 : at.dataset.card;
      if (!at || !S.contains(at) || !Nn[rt] || dt.graph === rt || S.closest(".tfEditing") || rt === "current" && m) return;
      dt.graph = rt, dt.picking = !1, z = "graph-close", Je(!0), (K = Fo[rt + "|" + On()]) != null && K.points ? Yp(N.querySelector(".wbGraphCard")) : ei = rt, ai(rt);
      return;
    }
    switch (g.dataset.wb) {
      case "day": {
        dt.openDay = Number(g.dataset.index), dt.opener = g.dataset.wbFocus, z = "back-day";
        const at = wo()[dt.openDay], rt = !U.todayHistory || U.todayHistory.day !== (/* @__PURE__ */ new Date()).toDateString() || Date.now() - U.todayHistory.fetched > b1;
        at && qr(new Date(at.datetime), /* @__PURE__ */ new Date()) && rt && Ln();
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
        dt.aq = g.dataset.entity, Ba(dt.aq);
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
        dt.range = { preset: g.dataset.range }, dt.picking = !1, z = "graph-pick", Je(!0), ai(dt.graph);
        return;
      case "graph-apply": {
        let at = dt.range.pickFrom || ((X = S.querySelector("[data-range-from]")) == null ? void 0 : X.value), rt = dt.range.pickTo || ((G = S.querySelector("[data-range-to]")) == null ? void 0 : G.value);
        if (!at || !rt) return;
        at > rt && ([at, rt] = [rt, at]), dt.range = { preset: "custom", from: at, to: rt }, dt.picking = !1, z = "graph-pick", Je(!0), ai(dt.graph);
        return;
      }
      default:
        return;
    }
    Je(!0);
  }
  function Mr(d) {
    var g, w, x, P, V, K;
    d.key === "Escape" && dt.openDay !== void 0 && ((w = (g = d.target).closest) != null && w.call(g, '[data-wb-open="day"]')) ? (dt.openDay = void 0, z = dt.opener, dt.opener = void 0, Je(!0)) : d.key === "Escape" && dt.picking && ((P = (x = d.target).closest) != null && P.call(x, ".wbGraphCard")) ? (dt.picking = !1, z = "graph-pick", Je(!0)) : d.key === "Escape" && dt.graph && ((K = (V = d.target).closest) != null && K.call(V, ".wbGraphCard")) && (dt.graph = void 0, Je(!0));
  }
  let Fa = null;
  function ni(d) {
    var w, x;
    const g = (x = (w = d.target).closest) == null ? void 0 : x.call(w, ".wbStripScroll");
    !g || d.button !== 0 || (Fa = { startX: d.pageX, left: g.scrollLeft, moved: !1 }, g.classList.add("wbHeld"), window.addEventListener("mousemove", ko), window.addEventListener("mouseup", ri, { once: !0 }));
  }
  function ko(d) {
    const g = S.querySelector(".wbStripScroll");
    if (!Fa || !g) return;
    const w = d.pageX - Fa.startX;
    !Fa.moved && Math.abs(w) > 1 && (Fa.moved = !0, g.classList.add("wbDragging")), g.scrollLeft = Fa.left - w;
  }
  function ri() {
    Fa = null, window.removeEventListener("mousemove", ko);
    const d = S.querySelector(".wbStripScroll");
    if (!d) return;
    d.classList.remove("wbDragging", "wbHeld");
    const g = [...d.querySelectorAll(".wbSnap")];
    if (g.length) {
      const w = g.reduce((x, P) => Math.abs(P.offsetLeft - d.scrollLeft) < Math.abs(x.offsetLeft - d.scrollLeft) ? P : x);
      d.scrollTo({ left: w.offsetLeft, behavior: "smooth" });
    }
  }
  const Wn = (d) => {
    var w, x;
    const g = d.target;
    (w = g.matches) != null && w.call(g, "[data-range-from]") ? dt.range.pickFrom = g.value : (x = g.matches) != null && x.call(g, "[data-range-to]") && (dt.range.pickTo = g.value);
  };
  S.addEventListener("change", Wn), S.addEventListener("click", kr), S.addEventListener("keydown", Mr), N.addEventListener("change", Wn), N.addEventListener("click", kr), N.addEventListener("keydown", Mr), S.addEventListener("mousedown", ni);
  const qa = 64, Wa = 30;
  let no = null, Va = 0;
  const Vn = () => {
    Va = 0, S.querySelectorAll(".wbPollen .wbPush").forEach((d) => {
      let g = 0, w = 0;
      if (no) {
        const x = d.parentElement.getBoundingClientRect(), P = x.left + x.width / 2 - no.x, V = x.top + x.height / 2 - no.y, K = Math.hypot(P, V) || 1;
        if (K < qa) {
          const X = (1 - K / qa) * Wa;
          g = P / K * X, w = V / K * X;
        }
      }
      d.style.transform = g || w ? "translate(" + g.toFixed(1) + "px," + w.toFixed(1) + "px)" : "";
    }), no && (Va = requestAnimationFrame(Vn));
  }, Zi = (d) => {
    var w, x;
    if (!((x = (w = d.target).closest) == null ? void 0 : x.call(w, ".wbPollen")) || we != null && we.matches) {
      no && (no = null, Va || (Va = requestAnimationFrame(Vn)));
      return;
    }
    no = { x: d.clientX, y: d.clientY }, Va || (Va = requestAnimationFrame(Vn));
  }, Ki = () => {
    no = null, Va || (Va = requestAnimationFrame(Vn));
  };
  S.addEventListener("pointermove", Zi), S.addEventListener("pointerleave", Ki);
  const hn = typeof ResizeObserver == "function" ? new ResizeObserver(() => qn(performance.now())) : null;
  hn == null || hn.observe(S);
  const ro = typeof ResizeObserver == "function" ? new ResizeObserver((d) => d.forEach((g) => {
    const w = g.target;
    w._tiles && (w.clientWidth !== w._w || w.clientHeight !== w._h) && Sr(w);
  })) : null;
  function Sr(d) {
    var K;
    const g = d.clientWidth, w = d.clientHeight;
    if (!g || !w || et) return;
    const x = B1(Number(d.dataset.lat), Number(d.dataset.lon), g, w), P = !!((K = S.closest("#app")) != null && K.classList.contains("light")), V = (X) => ' style="left:' + X.left + "px;top:" + X.top + 'px"';
    d._tiles = x, d._w = g, d._h = w, d._frames = null, d._built = Date.now(), d.innerHTML = '<div class="wbRadarLayer wbRadarBase">' + x.map((X) => '<img src="https://' + "abcd"[(X.x + X.y) % 4] + ".basemaps.cartocdn.com/" + (P ? "light_all" : "dark_all") + "/" + jc + "/" + X.x + "/" + X.y + '.png"' + V(X) + ' alt="">').join("") + '</div><div class="wbRadarFrames"></div><i class="wbRadarHome"></i><span class="wbRadarTime"></span><span class="wbRadarCredit">© OpenStreetMap · CARTO · RainViewer</span>', ro == null || ro.observe(d), E1().then((X) => {
      !d.isConnected || et || d._tiles !== x || (d.querySelector(".wbRadarFrames").innerHTML = X.frames.map((G, at) => '<div class="wbRadarLayer wbRadarRain" data-i="' + at + '" hidden>' + x.map((rt) => '<img src="' + X.host + G.path + "/" + Qo + "/" + jc + "/" + rt.x + "/" + rt.y + '/2/1_1.png"' + V(rt) + ' alt="">').join("") + "</div>").join(""), d._frames = X.frames, d._hold = 0, _r(d, X.frames.findLastIndex((G) => G.past)));
    }).catch(() => {
      d.isConnected && (d.querySelector(".wbRadarTime").textContent = kt.radarOff);
    });
  }
  function _r(d, g) {
    const w = d._frames;
    if (!(w != null && w.length)) return;
    d._i = g, d.querySelectorAll(".wbRadarRain").forEach((P) => {
      P.hidden = Number(P.dataset.i) !== g;
    });
    const x = w[g];
    d.querySelector(".wbRadarTime").textContent = oa(new Date(x.time * 1e3), n == null ? void 0 : n()) + (x.past ? "" : " · " + kt.forecastTag);
  }
  function Mo() {
    S.querySelectorAll(".wbRadarMap").forEach((d) => {
      if (!d._frames) return;
      if (Date.now() - d._built > bh) {
        Sr(d);
        return;
      }
      if (we != null && we.matches) return;
      if (d._hold > 0) {
        d._hold -= Qp;
        return;
      }
      const g = d._frames.length - 1, w = d._frames.findLastIndex((P) => P.past), x = d._i >= g ? 0 : d._i + 1;
      _r(d, x), (x === w || x === g) && (d._hold = D1);
    });
  }
  const Xs = () => S.querySelectorAll(".wbRadarImg").forEach((d) => {
    const g = d.dataset.src;
    d.src = g + (g.includes("?") ? "&" : "?") + "hc=" + Date.now();
  }), io = typeof MutationObserver == "function" ? new MutationObserver(() => S.querySelectorAll(".wbRadarMap").forEach((d) => {
    d._tiles && Sr(d);
  })) : null, Xi = S.closest("#app");
  Xi && (io == null || io.observe(Xi, { attributes: !0, attributeFilter: ["class"] }));
  const we = (zn = window.matchMedia) == null ? void 0 : zn.call(window, "(prefers-reduced-motion: reduce)"), jn = () => {
    oi(), qn(performance.now());
  };
  (Ji = we == null ? void 0 : we.addEventListener) == null || Ji.call(we, "change", jn);
  const ii = [
    setInterval(() => {
      It = /* @__PURE__ */ new Date(), Je(!0);
    }, C1),
    setInterval(() => {
      Z = /* @__PURE__ */ new Date(), Je(!0);
    }, A1),
    setInterval(An, M1),
    setInterval(Mo, Qp),
    setInterval(Xs, Ke)
  ];
  return Je(!0), oi(), {
    update() {
      Je(!1);
    },
    // a choice in Settings changed (Next hours' window)
    refresh() {
      Je(!0);
    },
    setStyle(d) {
      !d || d === l || (l = d, S.dataset.style = l, N.dataset.style = l, Je(!0), oi());
    },
    destroy() {
      var d;
      cancelAnimationFrame(Va), S.removeEventListener("pointermove", Zi), S.removeEventListener("pointerleave", Ki), et = !0, ii.forEach(clearInterval), ht && cancelAnimationFrame(ht), ht = 0, hn == null || hn.disconnect(), ro == null || ro.disconnect(), io == null || io.disconnect(), (d = we == null ? void 0 : we.removeEventListener) == null || d.call(we, "change", jn), ri(), S.removeEventListener("click", kr), S.removeEventListener("change", Wn), S.removeEventListener("keydown", Mr), S.removeEventListener("mousedown", ni), N.removeEventListener("click", kr), N.removeEventListener("change", Wn), N.removeEventListener("keydown", Mr), ["daily", "hourly"].forEach(pt), S.remove(), N.remove();
    }
  };
}
const Ri = "#E1E1E1", gu = "#F7F4F0", Sc = "#03a9f4", ne = 14, se = 172;
let wg = 0;
const Le = (o) => Math.round(o * 100) / 100, Bo = (o, n, i) => Math.max(n, Math.min(i, o)), nn = (o, n, i, l, h, b) => '<rect x="' + Le(o) + '" y="' + Le(n) + '" width="' + Le(i) + '" height="' + Le(l) + '" fill="' + h + '"' + (b != null ? ' opacity="' + b + '"' : "") + "/>", _c = (o) => o.map((n, i) => (i ? "L" : "M") + Le(n[0]) + " " + Le(n[1])).join("");
function Cc(o) {
  const n = (o == null ? void 0 : o.attributes) || {};
  return n.device_class === "curtain" ? "curtain" : n.device_class === "blind" || n.current_tilt_position != null ? "venetian" : "blind";
}
const xn = [
  [2, ["#070B16", "#0E2447", "#1B3A6B", "#0A1733", 0.9]],
  [6.5, ["#0B0F1C", "#2E7FD6", "#F2743B", "#F1B6C8", 0.95]],
  [9.5, ["#8FC4EC", "#4DA3E8", "#F4FAFF", "#2F7FCF", 0.7]],
  [13, ["#9ED3F6", "#3F97E6", "#FFFFFF", "#2B86D9", 0.65]],
  [17, ["#9FC2E4", "#4A8ED4", "#FFD9B8", "#5E8FD6", 0.75]],
  [19, ["#4B5E86", "#3B86E0", "#FF6A3D", "#B07CE8", 0.95]],
  [21.5, ["#1A2140", "#1F3F7A", "#B4506E", "#3E59A6", 0.8]],
  [26, ["#070B16", "#0E2447", "#1B3A6B", "#0A1733", 0.9]]
];
function vg(o) {
  const n = o < 2 ? o + 24 : o;
  let i = xn[0], l = xn[xn.length - 1];
  for (let v = 0; v < xn.length - 1; v++) if (n >= xn[v][0] && n <= xn[v + 1][0]) {
    i = xn[v], l = xn[v + 1];
    break;
  }
  const h = (n - i[0]) / (l[0] - i[0]), b = h * h * (3 - 2 * h), m = (v, A) => {
    const T = parseInt(v.slice(1), 16), S = parseInt(A.slice(1), 16);
    return "#" + [16, 8, 0].map((L) => Math.round((T >> L & 255) + ((S >> L & 255) - (T >> L & 255)) * b).toString(16).padStart(2, "0")).join("");
  };
  return { top: m(i[1][0], l[1][0]), bot: m(i[1][1], l[1][1]), warm: m(i[1][2], l[1][2]), cool: m(i[1][3], l[1][3]), op: i[1][4] + (l[1][4] - i[1][4]) * b, t: n };
}
function yg(o) {
  const n = parseInt(o.slice(1), 16), i = (n >> 16 & 255) / 255, l = (n >> 8 & 255) / 255, h = (n & 255) / 255, b = Math.max(i, l, h), m = Math.min(i, l, h);
  let v = 0, A = 0;
  const T = (b + m) / 2;
  if (b !== m) {
    const S = b - m;
    A = T > 0.5 ? S / (2 - b - m) : S / (b + m), v = (b === i ? (l - h) / S + (l < h ? 6 : 0) : b === l ? (h - i) / S + 2 : (i - l) / S + 4) / 6;
  }
  return [v * 360, A * 100, T * 100];
}
function Eh(o, n, i) {
  n = Bo(n, 0, 100) / 100, i = Bo(i, 0, 100) / 100;
  const l = (m) => (m + o / 30) % 12, h = n * Math.min(i, 1 - i), b = (m) => i - h * Math.max(-1, Math.min(l(m) - 3, Math.min(9 - l(m), 1)));
  return "#" + [b(0), b(8), b(4)].map((m) => Math.round(m * 255).toString(16).padStart(2, "0")).join("");
}
const [Bh, Ph, Rh] = yg(Ri), bu = Eh(Bh, Ph, Math.max(6, Rh - 14)), xg = Eh(Bh, Ph, Math.min(96, Rh + 16));
function kg(o, n, i, l, h) {
  const b = se / 2, m = se * 0.12, v = b - (b - m) * o, A = (Y) => Y ** 1.3, T = Bo(i, -1.5, 1.5), S = (Y) => -(Math.abs(T) * 4.6 * Y ** 1.5) * Math.sign(T), L = o * 1.4, N = (Y, J) => {
    const j = Math.min(4.8, Math.abs(i) * 2.6) * (J ? 1 : -1) * Math.sign(i || 1), H = J ? Y + v : Y, et = J ? Y : Y + v, nt = (mt) => H + S(mt) + j * Math.sin(mt * Math.PI * 1.2 + l) * A(mt) * 1.4 + L * Math.sin(mt * Math.PI * 2 + l * 0.6) * A(mt) * (J ? 1 : -1), ht = [[et, ne]];
    for (let mt = 0; mt <= 12; mt++) ht.push([nt(mt / 12), ne + se * mt / 12]);
    ht.push([et, ne + se]);
    let tt = '<path d="' + _c(ht) + 'Z" fill="' + Ri + '"/>';
    if (h) return tt;
    const q = 1.35 + ((J ? i > 0 : i < 0) ? 0.35 : 0), z = (mt) => {
      const Dt = mt / 7, dt = J ? 1 - Dt : Dt, U = (1 - dt) ** 1.3, It = Y + v * Dt;
      return Array.from({ length: 13 }, (Z, st) => {
        const ct = st / 12;
        return [It + S(ct) * U + j * q * Math.sin(ct * Math.PI * 1.2 + l - dt * 3.2) * A(ct) * 1.4 * U + L * 1.6 * Math.sin(ct * Math.PI * 2 + l * 0.6 - dt * 2.5) * A(ct) * o * (0.4 + 0.6 * U), ne + se * ct];
      });
    }, it = [1, 2, 3, 4, 5, 6].map(z);
    for (let mt = 0; mt < 6; mt += 2) tt += '<path d="' + _c(it[mt]) + _c(it[mt + 1].slice().reverse()).replace("M", "L") + 'Z" fill="#fff"/>';
    return tt;
  }, k = b - (b - m) * n;
  return { body: N(ne, !0) + N(ne + se - v, !1), rails: [{ x: ne + k - 4, y: ne, w: 4, h: se }, { x: ne + se - k, y: ne, w: 4, h: se }], head: 6.4 };
}
function Mg(o, n, i) {
  const l = se * (1 - o);
  let h = "";
  if (l > 1 && (h += nn(ne, ne, se, l, Ri), !i))
    for (let b = 1; b < 7; b += 2) h += nn(ne + se * b / 7, ne, se / 7, l, "#fff");
  return { body: h, rails: [{ x: ne, y: ne + se * (1 - n) - 7, w: se, h: 11 }], head: 10.4 };
}
function Sg(o, n, i, l) {
  const h = 9 - 7 * (i / 100), b = ne + se * (1 - o), m = Math.ceil(se / 10) + 1, v = ne + h / 2, A = (ne + se - h / 2 - v) / (m - 1), T = 0.8, S = 0.6, L = Array.from({ length: m }, (Y, J) => Math.max(v + J * S, Math.min(v + J * A, b - h / 2 - (m - 1 - J) * S))), N = L.slice(0, -1).map((Y, J) => Bo((L[J + 1] - Y - S) / (A - S), 0, 1));
  N.push(N[m - 2]);
  let k = "";
  return L.forEach((Y, J) => {
    const j = T + (h - T) * N[J], H = Math.max(0.5, j / 2), et = Math.max(0.4, j * 0.114);
    k += nn(ne, Y - H, se, Math.max(1, j), Ri), !l && j > 2.2 && (k += nn(ne, Y + H - et, se, et, bu) + nn(ne, Y - H, se, et * 0.55, xg, 0.75));
  }), l || [0.22, 0.78].forEach((Y) => {
    k += nn(ne + se * Y - 0.7, ne, 1.4, Math.max(0, L[m - 1] + 1 - ne), bu, 0.85);
  }), { body: k, rails: [{ x: ne, y: ne + se * (1 - n) - 8, w: se, h: 8 }], head: 8.8 };
}
const wu = (o, n, i, l, h, b, m) => o === "curtain" ? kg(n, i, h, b, m) : o === "venetian" ? Sg(n, i, l, m) : Mg(n, i, m);
function _g(o, n) {
  let i = "", l = "";
  return n.forEach((h) => {
    const b = h.w > h.h, m = Bo(b ? ne + se / 2 : h.x + h.w / 2, 17, 183), v = Bo(b ? h.y + h.h / 2 : ne + se / 2, 17, 183);
    i += b ? nn(ne, Bo(h.y + h.h / 2, ne, ne + se) - 1, se, 2, Sc) : nn(Bo(h.x + h.w / 2, ne, ne + se) - 1, ne, 2, se, Sc);
    const A = b ? "M" + Le(m - 4) + " " + Le(v - 3) + "l4 -3l4 3M" + Le(m - 4) + " " + Le(v + 3) + "l4 3l4 -3" : "M" + Le(m - 3) + " " + Le(v - 4) + "l-3 4l3 4M" + Le(m + 3) + " " + Le(v - 4) + "l3 4l-3 4";
    l += '<circle cx="' + Le(m) + '" cy="' + Le(v) + '" r="11" fill="' + Sc + '" filter="url(#' + o + 's)"/><path d="' + A + '" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>';
  }), { lines: i, knobs: l };
}
function Cg(o, n) {
  const i = /* @__PURE__ */ new Date(), l = vg(i.getHours() + i.getMinutes() / 60), h = 42 + 18 * Math.sin(l.t * 0.5), b = l.t >= 5 && l.t <= 20 ? 40 - 48 * Math.sin(Math.PI * (l.t - 5) / 15) : 80, m = wu(n.kind, n.pos / 100, n.bar / 100, n.tilt, n.vel, n.ph, !1), v = n.ghostAlpha > 4e-3 && n.ghost != null ? wu(n.kind, n.ghost / 100, n.ghost / 100, n.tilt, 0, 0, !0).body : "", A = n.grip > 4e-3 ? _g(o, m.rails) : null, T = (S) => nn(ne, ne, se, se, S);
  return '<svg viewBox="0 0 200 200" aria-hidden="true" focusable="false"><defs><clipPath id="' + o + 'c"><rect x="14" y="14" width="172" height="172" rx="8"/></clipPath><linearGradient id="' + o + 'l" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + l.top + '"/><stop offset="1" stop-color="' + l.bot + '"/></linearGradient><radialGradient id="' + o + 'w" cx="' + Le(h) + '%" cy="' + Le(b) + '%" r="58%"><stop offset="0" stop-color="' + l.warm + '" stop-opacity="' + Le(l.op * 0.8) + '"/><stop offset="1" stop-color="' + l.warm + '" stop-opacity="0"/></radialGradient><radialGradient id="' + o + 'k" cx="' + Le(100 - h * 0.8) + '%" cy="' + Le(100 - b * 0.6) + '%" r="62%"><stop offset="0" stop-color="' + l.cool + '" stop-opacity="' + Le(l.op * 0.64) + '"/><stop offset="1" stop-color="' + l.cool + '" stop-opacity="0"/></radialGradient><filter id="' + o + 's" x="-5%" y="-50%" width="110%" height="300%"><feDropShadow dx="0" dy="1.2" stdDeviation="1.2" flood-color="#000" flood-opacity=".18"/></filter></defs><rect x="6" y="6" width="188" height="188" rx="16" fill="' + gu + '" stroke="#E3E3E3" stroke-width=".4"/><g clip-path="url(#' + o + 'c)">' + T("url(#" + o + "l)") + T("url(#" + o + "w)") + T("url(#" + o + "k)") + (v ? '<g opacity="' + Le(n.ghostAlpha) + '">' + v + "</g>" : "") + m.body + '<rect x="14" y="14" width="172" height="' + m.head + '" fill="' + Ri + '" filter="url(#' + o + 's)"/></g>' + (A ? '<g clip-path="url(#' + o + 'c)" opacity="' + Le(n.grip) + '">' + A.lines + "</g>" : "") + '<rect x="13.5" y="13.5" width="173" height="173" rx="8.5" fill="none" stroke="' + gu + '" stroke-width="3"/>' + (A ? '<g opacity="' + Le(n.grip) + '">' + A.knobs + "</g>" : "") + "</svg>";
}
function Ag({ onMove: o, onSet: n }) {
  var tt;
  const i = "cv" + ++wg, l = document.createElement("div");
  l.className = "tfCoverArt";
  const h = (tt = window.matchMedia) == null ? void 0 : tt.call(window, "(pointer: coarse)").matches;
  let b = null;
  const m = { pos: 0, tilt: 0, vel: 0, ph: 0, grip: 0, ghost: 0, gpos: null, last: 0 };
  let v = 0, A = !1, T = !1, S = null, L = 0, N = 0;
  const k = () => (b == null ? void 0 : b.kind) === "curtain" ? "x" : "y", Y = () => S || A || T || b.moving || b.target != null ? 1 : h ? performance.now() < N ? 1 : 0.4 : 0, J = () => {
    l.innerHTML = Cg(i, { kind: b.kind, pos: m.pos, bar: b.target ?? m.pos, tilt: m.tilt, vel: m.vel, ph: m.ph, ghost: m.gpos, ghostAlpha: m.ghost, grip: m.grip });
  };
  function j(q) {
    v = 0;
    const z = m.last ? Math.min(0.064, (q - m.last) / 1e3) : 1 / 60, it = z * 60;
    m.last = q;
    const mt = b.pos - m.pos, Dt = m.pos;
    m.pos += Math.sign(mt) * Math.min(Math.abs(mt), Math.max(10.5, Math.abs(mt) * 1.4) * z), Math.abs(b.pos - m.pos) < 0.03 && (m.pos = b.pos), m.vel = m.vel * 0.86 + (m.pos - Dt) / it * 0.14, Math.abs(m.vel) < 0.015 && m.pos === b.pos && (m.vel = 0), (m.pos !== Dt || m.vel) && (m.ph += (0.06 + Math.abs(m.vel) * 0.03) * it);
    const dt = b.tilt - m.tilt;
    m.tilt += Math.sign(dt) * Math.min(Math.abs(dt), Math.max(60, Math.abs(dt) * 4) * z);
    const U = Y();
    m.grip += (U - m.grip) * Math.min(1, z * (U > m.grip ? 11 : 3.5)), Math.abs(U - m.grip) < 0.01 && (m.grip = U);
    const It = b.target != null && Math.abs(b.target - m.pos) > 0.5 ? 0.22 : 0;
    b.target != null && (m.gpos = b.target), m.ghost += (It - m.ghost) * Math.min(1, z * (It > m.ghost ? 16 : 3)), Math.abs(It - m.ghost) < 4e-3 && (m.ghost = It), J(), m.pos !== b.pos || m.vel || m.tilt !== b.tilt || m.grip !== U || m.ghost !== It ? v = requestAnimationFrame(j) : m.last = 0;
  }
  const H = () => {
    b && !v && (v = requestAnimationFrame(j));
  }, et = setInterval(() => {
    b && !v && J();
  }, 60 * 1e3), nt = (q) => {
    const z = l.getBoundingClientRect();
    return k() === "x" ? (q.clientX - z.left) / z.width : (q.clientY - z.top) / z.height;
  };
  l.addEventListener("pointerdown", (q) => {
    var mt;
    if (!(b != null && b.canSet) || q.button > 0) return;
    q.preventDefault(), (mt = l.setPointerCapture) == null || mt.call(l, q.pointerId);
    const z = b.target ?? b.pos, it = l.getBoundingClientRect();
    S = { p0: nt(q), from: z, x0: q.clientX, value: null, side: null }, b.kind === "curtain" && z > 0 && (S.side = (q.clientX - it.left) / it.width < 0.5 ? "L" : "R"), H();
  }), l.addEventListener("pointermove", (q) => {
    if (!S) return;
    let z;
    if (b.kind === "curtain") {
      if (!S.side) {
        const mt = q.clientX - S.x0;
        if (Math.abs(mt) < 4) return;
        S.side = mt < 0 ? "L" : "R";
      }
      const it = (se / 2 - se * 0.12) / 200;
      z = S.from + (S.side === "L" ? -1 : 1) * ((nt(q) - S.p0) / it) * 100;
    } else z = S.from - (nt(q) - S.p0) / (se / 200) * 100;
    S.value = Bo(z, 0, 100), o(S.value);
  });
  const ht = () => {
    if (!S) return;
    const q = S.value;
    S = null, q != null && n(Math.round(q)), H();
  };
  return l.addEventListener("pointerup", ht), l.addEventListener("pointercancel", ht), l.addEventListener("lostpointercapture", ht), l.addEventListener("pointerenter", () => {
    A = !0, H();
  }), l.addEventListener("pointerleave", () => {
    A = !1, H();
  }), l.addEventListener("focus", () => {
    T = l.matches(":focus-visible"), H();
  }), l.addEventListener("blur", () => {
    T = !1, H();
  }), l.addEventListener("keydown", (q) => {
    if (!(b != null && b.canSet)) return;
    const z = Math.round(b.target ?? b.pos), it = q.shiftKey ? 10 : 1, mt = { ArrowUp: z + it, ArrowRight: z + it, ArrowDown: z - it, ArrowLeft: z - it, PageUp: z + 25, PageDown: z - 25, Home: 0, End: 100 }[q.key];
    if (mt == null) return;
    q.preventDefault();
    const Dt = Bo(mt, 0, 100);
    o(Dt), clearTimeout(L), L = setTimeout(() => n(Dt), 500);
  }), {
    el: l,
    update(q) {
      const z = !b;
      b = q, z && (m.pos = b.pos, m.tilt = b.tilt, N = performance.now() + 1500, h && setTimeout(H, 1600)), l.classList.toggle("x", k() === "x"), l.classList.toggle("y", k() === "y"), b.canSet ? (l.tabIndex = 0, l.setAttribute("role", "slider"), l.setAttribute("aria-valuemin", "0"), l.setAttribute("aria-valuemax", "100"), l.setAttribute("aria-valuenow", String(Math.round(b.target ?? b.pos))), l.setAttribute("aria-orientation", k() === "x" ? "horizontal" : "vertical")) : l.setAttribute("role", "img"), l.setAttribute("aria-label", b.name + (b.canSet ? " position" : "")), l.setAttribute("aria-valuetext", b.text), H();
    },
    destroy() {
      cancelAnimationFrame(v), v = 0, clearInterval(et), clearTimeout(L), l.remove();
    }
  };
}
const sa = (o) => Math.round(o * 100) / 100, Ue = (o) => o * Math.PI / 180, Sn = (o, n, i) => o + (n - o) * i, Ac = {
  iso: { yaw: 45, pitch: 35.26, label: "Isometric" },
  three: { yaw: 22, pitch: 50, label: "Three-quarter" },
  tilted: { yaw: 7, pitch: 66, label: "Tilted" },
  front: { yaw: 0, pitch: 60, label: "Front" },
  // straight on, angled up 30° from Flat so the front edges show it is 3D
  flat: { yaw: 0, pitch: 90, label: "Flat" }
  // dead straight on; only the shadows show depth
};
function vu(o, n, i, l = 45, h = 35.26) {
  const b = o * Math.sqrt(1.5), m = Math.cos(Ue(l)), v = Math.sin(Ue(l)), A = Math.cos(Ue(h)), T = Math.sin(Ue(h)), S = 0.68, L = 0.12;
  return {
    U: o,
    ox: n,
    oy: i,
    yaw: l,
    V: [v * A, m * A, T],
    L: [S * m + L * v, -S * v + L * m],
    k: b,
    cy: m,
    sy: v,
    sp: T,
    cp: A,
    p: ([N, k, Y]) => {
      const J = N * m - k * v, j = N * v + k * m;
      return [n + J * b, i + (j * T - Y * A) * b];
    },
    // screen point → world x, y on the plane at height z
    ground(N, k, Y) {
      const J = (N - n) / b, j = ((k - i) / b + Y * A) / T;
      return [J * m + j * v, -J * v + j * m];
    }
  };
}
const rn = (o, n = !0) => "M" + o.map(([i, l]) => `${sa(i)} ${sa(l)}`).join("L") + (n ? "Z" : "");
function mo(o, n, i, l = 7) {
  const h = [], b = [[o / 2 - i, n / 2 - i, 0], [-(o / 2 - i), n / 2 - i, 90], [-(o / 2 - i), -(n / 2 - i), 180], [o / 2 - i, -(n / 2 - i), 270]];
  for (const [m, v, A] of b)
    for (let T = 0; T <= l; T++) {
      const S = Ue(A + 90 * T / l);
      h.push([m + i * Math.cos(S), v + i * Math.sin(S)]);
    }
  return h;
}
const ze = (o, n = 56) => Array.from({ length: n }, (i, l) => [o * Math.cos(2 * Math.PI * l / n), o * Math.sin(2 * Math.PI * l / n)]);
function Te(o, n, i, l = !0, h = (b, m, v) => [b, m, v]) {
  const b = o.length, m = [...o.map(([A, T]) => h(A, T, n)), ...o.map(([A, T]) => h(A, T, i))], v = [
    { idx: o.map((A, T) => T), smooth: !1 },
    { idx: o.map((A, T) => b + T), smooth: !1 }
  ];
  for (let A = 0; A < b; A++) {
    const T = (A + 1) % b;
    v.push({ idx: [A, T, b + T, b + A], smooth: l });
  }
  return { verts: m, faces: v };
}
const Po = (o, n) => ({ ...o, verts: o.verts.map(n) }), Bi = (o, n, i) => ([l, h, b]) => [l + o, h + n, b + i], Is = (o, n = 0, i = 0) => {
  const l = Math.cos(Ue(o)), h = Math.sin(Ue(o));
  return ([b, m, v]) => [n + (b - n) * l - (m - i) * h, i + (b - n) * h + (m - i) * l, v];
}, zc = (o, n = 0, i = 0) => {
  const l = Math.cos(Ue(o)), h = Math.sin(Ue(o));
  return ([b, m, v]) => [b, n + (m - n) * l + (v - i) * h, i - (m - n) * h + (v - i) * l];
}, Lg = (o, n) => [o[0] - n[0], o[1] - n[1], o[2] - n[2]], yu = (o, n) => o[0] * n[0] + o[1] * n[1] + o[2] * n[2], xu = (o) => o.reduce((n, i) => [n[0] + i[0] / o.length, n[1] + i[1] / o.length, n[2] + i[2] / o.length], [0, 0, 0]);
function Tg(o) {
  const n = [0, 0, 0];
  for (let i = 0; i < o.length; i++) {
    const l = o[i], h = o[(i + 1) % o.length];
    n[0] += (l[1] - h[1]) * (l[2] + h[2]), n[1] += (l[2] - h[2]) * (l[0] + h[0]), n[2] += (l[0] - h[0]) * (l[1] + h[1]);
  }
  return n;
}
function Hh(o, n = [1, 1, 1]) {
  const i = xu(o.verts);
  return o.faces.map((l) => {
    const h = l.idx.map((m) => o.verts[m]);
    let b = Tg(h);
    return yu(b, Lg(xu(h), i)) < 0 && (b = [-b[0], -b[1], -b[2]]), yu(b, n) > 1e-6 * Math.hypot(...b);
  });
}
const go = (o, n, i) => rn(n.faces[i].idx.map((l) => o.p(n.verts[l])));
function De(o, n, i = "", l = "") {
  const h = n.verts.map(o.p), b = Hh(n, o.V);
  let m = "";
  n.faces.forEach((T, S) => {
    b[S] && (m += rn(T.idx.map((L) => h[L])));
  });
  const v = /* @__PURE__ */ new Map();
  n.faces.forEach((T, S) => {
    for (let L = 0; L < T.idx.length; L++) {
      const N = T.idx[L], k = T.idx[(L + 1) % T.idx.length], Y = N < k ? `${N}-${k}` : `${k}-${N}`;
      v.has(Y) || v.set(Y, { a: N, b: k, fs: [] }), v.get(Y).fs.push(S);
    }
  });
  let A = "";
  for (const { a: T, b: S, fs: L } of v.values()) {
    const [N, k] = L, Y = b[N], J = k === void 0 ? !1 : b[k], j = k !== void 0 && n.faces[N].smooth && n.faces[k].smooth;
    (Y !== J || Y && J && !j) && (A += `M${sa(h[T][0])} ${sa(h[T][1])}L${sa(h[S][0])} ${sa(h[S][1])}`);
  }
  return `<g${i ? ` data-part="${i}"` : ""}${l ? ` class="${l}"` : ""}><path class="face" d="${m}"/><path class="edge" d="${A}"/></g>`;
}
function Dg(o) {
  const n = [...o].sort((b, m) => b[0] - m[0] || b[1] - m[1]), i = (b, m, v) => (m[0] - b[0]) * (v[1] - b[1]) - (m[1] - b[1]) * (v[0] - b[0]), l = [], h = [];
  for (const b of n) {
    for (; l.length >= 2 && i(l[l.length - 2], l[l.length - 1], b) <= 0; ) l.pop();
    l.push(b);
  }
  for (const b of n.reverse()) {
    for (; h.length >= 2 && i(h[h.length - 2], h[h.length - 1], b) <= 0; ) h.pop();
    h.push(b);
  }
  return l.slice(0, -1).concat(h.slice(0, -1));
}
let Eg = 0;
function Xe(o, n, i, l, h = "") {
  const b = n.verts.filter((A) => A[2] >= i - 0.01).map(([A, T, S]) => o.p([A + (S - i) * o.L[0], T + (S - i) * o.L[1], i]));
  if (b.length < 3) return "";
  const m = rn(Dg(b));
  if (!h) return `<path class="shade" fill="url(#${l})" d="${m}"/>`;
  const v = `clip${++Eg}`;
  return `<clipPath id="${v}"><path d="${h}"/></clipPath><path class="shade" fill="url(#${l})" clip-path="url(#${v})" d="${m}"/>`;
}
const _n = (o, n, i = "edge", l = !0) => `<path class="${i}" d="${rn(n.map(o.p), l)}"/>`, fa = (o, n, i, l = "edge") => {
  const [h, b] = o.p(n), [m, v] = o.p(i);
  return `<path class="${l}" d="M${sa(h)} ${sa(b)}L${sa(m)} ${sa(v)}"/>`;
};
function hr(o, n, i, l, { part: h = "", cls: b = "", w: m = 0 } = {}) {
  const [v, A] = o.p(n), T = o.k, S = `matrix(${sa(T * o.cy)} ${sa(T * o.sy * o.sp)} ${sa(-T * o.sy)} ${sa(T * o.cy * o.sp)} ${sa(v)} ${sa(A)})`, L = m ? `<rect x="${-m / 2}" y="${-l * 0.9}" width="${m}" height="${l * 1.8}" fill="transparent"/>` : "";
  return `<g transform="${S}"${h ? ` data-part="${h}"` : ""}>${L}<text class="st ${b}" font-size="${l}" text-anchor="middle" dominant-baseline="central">${i}</text></g>`;
}
class Bg {
  constructor(n, i = 0.24, l = 0.62) {
    this.x = n, this.t = n, this.v = 0, this.k = i, this.d = l;
  }
  step() {
    return this.v = (this.v + (this.t - this.x) * this.k) * this.d, this.x += this.v, Math.abs(this.v) < 1e-3 && Math.abs(this.t - this.x) < 1e-3 ? (this.x = this.t, this.v = 0, !1) : !0;
  }
}
const Pg = "http://www.w3.org/2000/svg", Rg = matchMedia("(prefers-reduced-motion: reduce)");
let Hg = 0;
class Cn {
  constructor(n, i = {}) {
    Ep(this, "tick", () => {
      let n = !1;
      for (const i of this.springs) n = i.step() || n;
      this.paint(), this.raf = n ? requestAnimationFrame(this.tick) : 0;
    });
    this.id = `ctl${++Hg}`, this.opts = i, this.onChange = i.onChange || (() => {
    }), this.springs = [];
    const l = Ac[i.camera] || Ac.iso;
    this.yaw = this.spring(l.yaw, 0.12, 0.7), this.pitch = this.spring(l.pitch, 0.12, 0.7), this.fillAmt = this.spring(i.fill ? 1 : 0, 0.14, 0.7), this.lift = 20;
    const h = this.svg = document.createElementNS(Pg, "svg");
    this.box = [400, 400], h.setAttribute("viewBox", "0 0 400 400"), h.setAttribute("class", "iso"), h.tabIndex = 0, n.prepend(h), h.addEventListener("pointerdown", (m) => {
      var A, T, S, L;
      const v = (S = (T = (A = m.target).closest) == null ? void 0 : T.call(A, "[data-part]")) == null ? void 0 : S.dataset.part;
      if (v) {
        try {
          h.setPointerCapture(m.pointerId);
        } catch {
        }
        this.held = !0, (L = this.down) == null || L.call(this, v, this.pt(m), m), this.kick();
      }
    }), h.addEventListener("pointermove", (m) => {
      var v;
      this.held && ((v = this.drag) == null || v.call(this, this.pt(m)), this.kick());
    });
    const b = (m) => {
      var v;
      if (this.held) {
        this.held = !1;
        try {
          h.releasePointerCapture(m.pointerId);
        } catch {
        }
        (v = this.up) == null || v.call(this), this.kick();
      }
    };
    h.addEventListener("pointerup", b), h.addEventListener("pointercancel", b), h.addEventListener("keydown", (m) => {
      var v;
      (v = this.key) != null && v.call(this, m, !0) && (m.preventDefault(), this.kick());
    }), h.addEventListener("keyup", (m) => {
      var v;
      (v = this.key) != null && v.call(this, m, !1) && (m.preventDefault(), this.kick());
    });
  }
  pt(n) {
    const i = this.svg.getBoundingClientRect();
    return [(n.clientX - i.left) * this.box[0] / i.width, (n.clientY - i.top) * this.box[1] / i.height];
  }
  // the view is worked out from the camera springs each frame, so a camera change glides
  get v() {
    const [n, i, l] = this.base, [h, b] = this.box, m = this.fillAmt.x, v = i + (h - 400) / 2, A = l + (b - 400) / 2, T = vu(n, v, A, this.yaw.x, this.pitch.x);
    return m < 1e-3 ? T : vu(n, Sn(v, h / 2, m), Sn(A, b / 2 + this.lift * T.cp * T.k / 2, m), this.yaw.x, this.pitch.x);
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
    const h = this.v, b = h.cy, m = Math.abs(h.sy), v = b * b - m * m;
    if (v < 0.4) return [n, i];
    const A = (this.box[0] - 48) / h.k, T = ((this.box[1] - 48) / h.k - this.lift * h.cp) / h.sp, S = Math.max(n * 0.6, (A * b - T * m) / v), L = Math.max(i * 0.6, (T * b - A * m) / v);
    return [Sn(n, S, l), Sn(i, L, l)];
  }
  setCamera(n) {
    const i = Ac[n];
    i && (this.yaw.t = i.yaw, this.pitch.t = i.pitch, this.kick());
  }
  spring(n, i, l) {
    const h = new Bg(n, i, l);
    return this.springs.push(h), h;
  }
  kick() {
    if (Rg.matches) {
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
class Og extends Cn {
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
    const i = this.v, l = 11 + this.h.x, [h, b] = this.size(68, 68), m = Math.min(h, b) / 68, v = Te(mo(h, b, 18 * m), 0, 8), A = Te(ze(25 * m), 8, 11), T = Te(ze(18.5 * m), 11, l), S = ze(12.5 * m).map(([N, k]) => [N, k, l]), L = Math.max(0, Math.min(1, this.glow.x));
    return Xe(i, v, 0, n) + De(i, v) + De(i, A, "cap") + Xe(i, T, 11, n, go(i, A, 1)) + De(i, T, "cap") + _n(i, S) + (L > 0.01 ? `<g style="opacity:${L.toFixed(3)}">${_n(i, S, "accent")}</g>` : "");
  }
}
class Lc extends Cn {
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
    const i = this.v, l = this.t.x, h = !!this.opts.bare, [b, m] = h ? this.size(48, 72) : this.size(72, 96), v = h ? b / 48 : b / 72, A = h ? m / 72 : m / 96, T = Math.min(v, A), S = h ? 0 : 6, L = S + 3, N = Sn(3, 12, l), k = Sn(12, 3, l), Y = (N + k) / 2 - 1.4, J = 31 * A, j = Te(mo(b, m, 16 * T), 0, 6), H = Te(mo(48 * v, 72 * A, 9 * T), S, L), et = [[-J, L], [J, L], [J, L + k], [0, L + Y], [-J, L + N]], nt = Te(et, -20 * v, 20 * v, !1, (z, it, mt) => [mt, z, it]), ht = (z) => L + (z < 0 ? Sn(N, Y, (z + J) / J) : Sn(Y, k, z / J)) + 0.05, tt = ze(4.2 * T, 36).map(([z, it]) => [z, it - J / 2, ht(it - J / 2)]), q = [[0, J * 0.32], [0, J * 0.68]].map(([z, it]) => [z, it, ht(it)]);
    return (h ? Xe(i, H, 0, n) : Xe(i, j, 0, n) + De(i, j)) + De(i, H, "paddle") + Xe(i, nt, L, n, go(i, H, 1)) + De(i, nt, "paddle") + // words in place of O and I when it's given them (the light dial's Colour / White rocker, Matt 25 Nov): the
    // pressed half's word is the choice. labels[0] is On, at the front; labels[1] Off, at the back
    (this.opts.labels ? hr(i, [0, J / 2, ht(J / 2)], this.opts.labels[0], (this.opts.textSize || 6) * T, { part: "paddle", cls: this.on ? "sel" : "", w: 40 }) + hr(i, [0, -J / 2, ht(-J / 2)], this.opts.labels[1], (this.opts.textSize || 6) * T, { part: "paddle", cls: this.on ? "" : "sel", w: 40 }) : _n(i, tt, this.on ? "edge mark" : "accent mark") + fa(i, q[0], q[1], this.on ? "accent mark" : "edge mark"));
  }
}
class Ng extends Cn {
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
    const i = this.v, l = i.p([0, 0, 0]), h = i.p([0, 1, 0]), b = [h[0] - l[0], h[1] - l[1]], m = ((n[0] - this.grab.p[0]) * b[0] + (n[1] - this.grab.p[1]) * b[1]) / (b[0] ** 2 + b[1] ** 2);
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
    const i = this.v, l = this.size(44, 136)[1], h = 44, b = 1, m = l / 136, v = 1, A = 48 * m, T = 6 + this.kh.x, S = A - this.L.x * 2 * A;
    this.travel = 2 * A;
    const L = Math.min(32 * b, h - 12), N = L / 32, k = Te(mo(h, l, 16 * v), 0, 6), Y = Po(Te(mo(L, 16 * v, 5 * v), 6, T), Bi(0, S, 0));
    let J = "";
    for (let et = 0; et <= 10; et++) {
      const nt = A - et * (2 * A) / 10, ht = (et % 5 === 0 ? 7 : 4) * b, tt = 9 * v;
      J += fa(i, [tt, nt, 6], [tt + ht, nt, 6]) + fa(i, [-tt, nt, 6], [-tt - ht, nt, 6]);
    }
    const j = mo(6 * v, 2 * A + 6 * v, 3 * v).map(([et, nt]) => [et, nt, 6]), H = [[-3 * v, A + 3 * v, 6], [3 * v, A + 3 * v, 6], [3 * v, S, 6], [-3 * v, S, 6]];
    return Xe(i, k, 0, n) + De(i, k, "plate") + `<g class="deco">${J}${_n(i, j)}<path class="level" d="${rn(H.map(i.p))}"/></g>` + Xe(i, Y, 6, n, go(i, k, 1)) + De(i, Y, "knob") + `<g class="deco">${fa(i, [-12 * N, S, T], [12 * N, S, T])}${fa(i, [-8 * N, S - 3.5 * v, T], [8 * N, S - 3.5 * v, T])}${fa(i, [-8 * N, S + 3.5 * v, T], [8 * N, S + 3.5 * v, T])}</g>`;
  }
}
class ku extends Cn {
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
      labelOf: n.labelOf || ((h) => h),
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
    const i = this.v, l = 7 + this.kh.x, h = this.ang(this.val.x), [b, m] = this.size(92, 92), v = Math.min(b, m) / 92, A = v, T = v, S = (tt, q, z) => [tt * Math.cos(q) * A, tt * Math.sin(q) * T, z], L = Te(ze(46 * v, 72), 0, 7), N = Te(ze(22 * v, 64), 7, l), k = Math.min(this.now ?? this.value, this.value), Y = Math.max(this.now ?? this.value, this.value);
    let J = "";
    const j = Math.round((this.max - this.min) / this.tickStep), H = Math.max(1, Math.round(this.major / 2));
    for (let tt = 0; tt <= j; tt++) {
      const q = this.min + tt * this.tickStep, z = Ue(this.ang(q)), it = tt % this.major === 0, mt = it ? 36.5 : tt % H === 0 ? 34.5 : 33.2, Dt = !this.tint && this.now != null && q >= k && q <= Y && this.value > this.now, dt = this.tint ? 'edge tint" style="stroke:' + this.tint(q) : Dt ? "accent" : "edge";
      J += fa(i, S(30, z, 7), S(this.tint ? 37 : mt, z, 7), dt);
      const U = it ? this.labelOf(q) : null;
      U != null && U !== "" && (J += hr(i, S(41.5, z, 7), U, 4 * v));
    }
    let et = "";
    for (let tt = 0; tt < 40; tt++) {
      const q = Ue(h + tt * 9), z = Math.cos(q), it = Math.sin(q), mt = 22 * v;
      z * i.V[0] + it * i.V[1] > 0.12 * Math.hypot(i.V[0], i.V[1]) && (et += fa(i, [mt * z, mt * it, 9], [mt * z, mt * it, l - 2.2]));
    }
    this.title && (J += hr(i, S(37, Ue(90 - this.yaw.x), 7), this.title, 4.6 * v, { cls: "sel" }));
    const nt = Ue(h), ht = ze(18.5 * v, 64).map(([tt, q]) => [tt, q, l]);
    return Xe(i, L, 0, n) + De(i, L, "knob") + `<g class="deco">${J}</g>` + Xe(i, N, 7, n, go(i, L, 1)) + De(i, N, "knob") + `<g class="deco">${et}${_n(i, ht)}` + (this.tint ? `<path class="swatch" style="fill:${this.tint(this.value)}" d="${rn(ze(8 * v, 40).map(([tt, q]) => i.p([tt, q, l])))}"/>` : "") + `${fa(i, [(this.tint ? 10 : 5) * v * Math.cos(nt), (this.tint ? 10 : 5) * v * Math.sin(nt), l], [15.5 * v * Math.cos(nt), 15.5 * v * Math.sin(nt), l], "edge pointer")}</g>`;
  }
}
class Ig extends Cn {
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
    const h = this.positions[0].a, b = this.positions[this.positions.length - 1].a;
    this.A.t = Math.max(h - 8, Math.min(b + 8, this.A.t + l));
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
      const h = Math.max(0, Math.min(this.positions.length - 1, this.index + l));
      this.set(n.key === " " || n.key === "Enter" ? this.index + 1 : h), this.ph.t = 7;
    } else this.ph.t = 9;
    return !0;
  }
  show(n) {
    this.held || n === this.index || (this.index = n, this.A.t = this.positions[n].a, this.svg.setAttribute("aria-valuetext", this.positions[n].label), this.kick());
  }
  render(n) {
    const i = this.v, l = this.A.x - this.yaw.x, h = 12 + this.ph.x, [b, m] = this.size(92, 92), v = b / 92, A = m / 92, T = Math.min(v, A), S = Te(mo(b, m, 20 * T), 0, 7), L = Te(ze(15 * T, 48), 7, 12), N = Po(Te([[-12, -5], [16, -5], [24, 0], [16, 5], [-12, 5]].map(([Y, J]) => [Y * T, J * T]), 12, h, !1), Is(l));
    let k = "";
    return this.positions.forEach((Y, J) => {
      const j = Ue(Y.a - this.yaw.x), H = J === this.index, et = Math.cos(j), nt = Math.sin(j), ht = ze(1.7 * T, 20).map(([tt, q]) => [tt + 26.5 * et * v, q + 26.5 * nt * A, 7]);
      k += H ? `<path class="dotfill" d="${rn(ht.map(i.p))}"/>` : _n(i, ht), k += hr(i, [37.5 * et * v, 37.5 * nt * A, 7], Y.label, 5.6 * T, { part: `pos-${J}`, cls: H ? "sel" : "", w: 26 });
    }), Xe(i, S, 0, n) + De(i, S) + k + Xe(i, N, 7, n, go(i, S, 1)) + De(i, L, "knob") + De(i, N, "knob") + `<g class="deco">${fa(i, Is(l)([6 * T, 0, h]), Is(l)([19 * T, 0, h]))}</g>`;
  }
}
class Fg extends Cn {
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
    const i = this.v, l = 6, h = l - 23, b = 6, [m, v] = this.size(86, 104), A = Math.min(m / 86, v / 104), T = ([q, z, it]) => [q * A, z * A, 6 + (it - 6) * A], S = Te(mo(m, v, 18 * A), 0, 6), L = Po(Te(ze(8, 40), 6, 10), (q) => T(Bi(0, l, 0)(q))), N = (q) => T(Bi(0, l, 10)(zc(this.phi.x)(q))), k = Po(Te(ze(2.2, 20), 0, 13.5), N), Y = Po(Te(ze(3.8, 24), 12.5, 17.5), N), J = (q) => T(zc(-this.lid.x, h, b)(q)), j = Po(Te(mo(40, 46, 7), 6, 30), (q) => J(Bi(0, l, 0)(q))), H = Hh(j, i.V);
    let et = "";
    if (H[1]) {
      let q = "";
      for (let it = -84; it <= 84; it += 12) {
        const mt = [[it - 40, l - 40], [it - 34, l - 40], [it + 46, l + 40], [it + 40, l + 40]].map(([Dt, dt]) => i.p(J([Dt, dt, 30])));
        q += `<path class="level" d="${rn(mt)}"/>`;
      }
      const z = `${this.id}s`;
      et += `<clipPath id="${z}"><path d="${go(i, j, 1)}"/></clipPath><g clip-path="url(#${z})">${q}</g>`;
    }
    H[0] && (et += _n(i, mo(32, 38, 4).map(([q, z]) => J([q, z + l, 6]))));
    const nt = `<g data-part="toggle">${De(i, L)}${De(i, k)}${De(i, Y)}</g>`, ht = `<g data-part="cover">${De(i, j)}<g class="deco">${et}</g></g>`, tt = this.lid.x > 45;
    return Xe(i, S, 0, n) + De(i, S) + Xe(i, j, 6, n, go(i, S, 1)) + Xe(i, Y, 6, n, go(i, S, 1)) + (tt ? ht + nt : nt + ht);
  }
}
class Mu extends Cn {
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
    const i = this.v, [l, h] = this.size(64, 84), b = Math.min(l / 64, h / 84), m = ([j, H, et]) => [j * b, H * b, 6 + (et - 6) * b], v = this.press.x * 1.2, A = Te(mo(l, h, 16 * b), 0, 6), T = Po(Te(ze(10, 6).map(([j, H]) => [j, H]), 6, 9 - v, !1), (j) => m(Is(30)(j))), S = Po(Te(ze(6.5, 36), 9 - v, 12 - v), m), L = (j) => m(Bi(0, 0, 12 - v)(zc(this.phi.x)(j))), N = Po(Te(ze(2.3, 20), 0, 15), L), k = Po(Te(ze(4, 24), 14, 19), L), Y = h / 2 - 13 * b, J = (j, H, et) => hr(i, [0, H, 6], j, (this.opts.textSize || 6) * b, { part: "lever", cls: et ? "sel" : "", w: 30 });
    return Xe(i, A, 0, n) + De(i, A) + J(this.labels[0], -Y, this.on) + J(this.labels[1], Y, !this.on) + Xe(i, k, 6, n, go(i, A, 1)) + Xe(i, N, 6, n, go(i, A, 1)) + `<g data-part="lever">${De(i, T)}${De(i, S)}${De(i, N)}${De(i, k)}</g>`;
  }
}
class qg extends Cn {
  constructor(n, i) {
    var l;
    super(n, i), this.rings = { bright: { ...i.bright }, second: i.second ? { ...i.second } : null }, this.active = "bright", this.vals = { bright: this.spring(this.rings.bright.value, 0.35, 0.5), second: this.spring(((l = this.rings.second) == null ? void 0 : l.value) ?? 0, 0.35, 0.5) }, this.knobF = this.spring(this.frac("bright", this.rings.bright.value), 0.3, 0.55), this.kh = this.spring(15, 0.3, 0.55), this.base = [2.6, 200, 194], this.lift = 22, this.svg.setAttribute("role", "slider"), this.label(), this.paint();
  }
  // a ring can run backwards (reverse): Tone goes white to orange, left to right (Matt, 25 Nov)
  frac(n, i) {
    const l = this.rings[n], h = Math.max(0, Math.min(1, (i - l.min) / (l.max - l.min || 1)));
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
    let h = i - this.grab.last;
    h > 180 && (h -= 360), h < -180 && (h += 360), this.grab.last = i, this.grab.moved += Math.abs(h), this.grab.raw = Math.max(l.min, Math.min(l.max, this.grab.raw + (l.reverse ? -1 : 1) * (h / 270) * (l.max - l.min))), this.set(this.grab.raw);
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
    const h = this.rings[this.active];
    return i ? (this.set(h.value + (h.reverse ? -1 : 1) * l * h.step), this.kh.t = 12.5) : this.kh.t = 15, !0;
  }
  render(n) {
    const i = this.v, l = 7 + this.kh.x, [h, b] = this.size(100, 100), m = Math.min(h, b) / 100, v = (it, mt, Dt) => [it * m * Math.cos(mt), it * m * Math.sin(mt), Dt], A = Te(ze(50 * m, 80), 0, 7), T = Te(ze(19 * m, 64), 7, l), S = this.rings.bright, L = this.rings.second, N = this.active === "bright";
    let k = "";
    const Y = this.vals.bright.x, J = Math.round((S.max - S.min) / S.tick);
    for (let it = 0; it <= J; it++) {
      const mt = S.min + it * S.tick, Dt = Ue(this.angF(this.frac("bright", mt))), dt = it % S.major === 0;
      k += fa(i, v(22, Dt, 7), v(dt ? 28.5 : 27, Dt, 7), mt <= Y + 1e-6 && Y > S.min ? "accent" : "edge");
    }
    let j = "";
    if (L) {
      const it = Math.round((L.max - L.min) / L.tick);
      for (let Dt = 0; Dt <= it; Dt++) {
        const dt = L.min + Dt * L.tick, U = Ue(this.angF(this.frac("second", dt)));
        Dt % L.major, j += fa(i, v(34, U, 7), v(47, U, 7), L.tint ? 'edge tint" style="stroke-width:' + (3.4 * Math.min(1.6, m)).toFixed(2) + ";stroke:" + L.tint(dt) : "edge");
      }
      const mt = Ue(this.angF(this.frac("second", this.vals.second.x)));
      j += fa(i, v(32, mt, 7), v(48.5, mt, 7), "edge pointer");
    }
    const H = (it, mt) => mt ? it : '<g class="dim">' + it + "</g>", et = hr(i, v(40, Ue(90 - this.yaw.x), 7), (N ? S : L || S).title, 4.4 * m, { cls: "sel" });
    let nt = "";
    const ht = this.angF(this.knobF.x);
    for (let it = 0; it < 40; it++) {
      const mt = Ue(ht + it * 9), Dt = Math.cos(mt), dt = Math.sin(mt), U = 19 * m;
      Dt * i.V[0] + dt * i.V[1] > 0.12 * Math.hypot(i.V[0], i.V[1]) && (nt += fa(i, [U * Dt, U * dt, 9], [U * Dt, U * dt, l - 2.2]));
    }
    const tt = Ue(ht), q = ze(15.5 * m, 64).map(([it, mt]) => [it, mt, l]), z = L != null && L.tint ? `<path class="swatch" style="fill:${L.tint(L.value)}" d="${rn(ze(6.5 * m, 40).map(([it, mt]) => i.p([it, mt, l])))}"/>` : "";
    return Xe(i, A, 0, n) + De(i, A, "knob") + `<g class="deco">${H(k, N)}${H(j, !N)}${et}</g>` + Xe(i, T, 7, n, go(i, A, 1)) + De(i, T, "knob") + `<g class="deco">${nt}${_n(i, q)}${z}${fa(i, [(z ? 8 : 4) * m * Math.cos(tt), (z ? 8 : 4) * m * Math.sin(tt), l], [13 * m * Math.cos(tt), 13 * m * Math.sin(tt), l], "edge pointer")}</g>`;
  }
}
const Su = "homecore-density", _u = "homecore-physical", Cu = "homecore-physical-view", Au = "homecore-physical-fit", Lu = "homecore-physical-binary", Tu = "homecore-physical-preview-at", Ge = {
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
}, F = (o) => String(o ?? "").replace(/[&<>"']/g, (n) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[n]), Du = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5"/><path d="M12 19L5 12L12 5"/></svg>', Tc = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 18L9 12L15 6"/></svg>', Dc = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6L18 18"/><path d="M18 6L6 18"/></svg>', Ds = {
  prev: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6h2v12H6zM9.5 12L18 18V6z"/></svg>',
  next: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16 6h2v12h-2zM6 18l8.5-6L6 6z"/></svg>',
  play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>',
  pause: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 5h4v14H6zM14 5h4v14h-4z"/></svg>'
}, Eu = {
  down: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 11h14v2H5z"/></svg>',
  up: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5h2v6h6v2h-6v6h-2v-6H5v-2h6z"/></svg>'
}, Bu = 1, Wg = 4, Pu = 16, Ru = 32, Vg = 128, jg = 256, Hu = 16384, Ou = 1, Nu = 2, Ec = 4, Iu = 8, zg = {
  open: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 7l-5 5 5 5"/><path d="M16 7l5 5-5 5"/></svg>',
  stop: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="7" width="10" height="10" rx="2.5" fill="currentColor"/></svg>',
  close: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7l5 5-5 5"/><path d="M21 7l-5 5 5 5"/></svg>'
}, Fu = { curtain: ["mdi:curtains", "mdi:curtains-closed"], blind: ["mdi:roller-shade", "mdi:roller-shade-closed"], venetian: ["mdi:blinds-horizontal", "mdi:blinds-horizontal-closed"] }, Gg = { curtain: "curtains", blind: "blind", venetian: "blinds" }, Ai = {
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
}, qu = ["covers", "people", "openings", "leaks", "vacuum"], Bc = "homecore_house", Wu = "homecore-house-used", Li = ["switch", "fan", "input_boolean", "automation"], Vu = "homecore-house-look", $g = [["look", "Look"], ["house", "House page"], ["weather", "Weather"]], Ug = [["popup", "Popup"], ["sheet", "Sheet"]], Yg = [["auto", "Automatic"], ["cut", "Cut short"], ["wrap", "Two lines"], ["scroll", "Scroll"]], Zg = [["day", "Daytime 06–22"], ["waking", "Waking 07–23"], ["all", "All day"]], Kg = [["bitmap", "Pixel"], ["onebit", "1-bit"], ["smooth", "Smooth"], ["line", "Line"]], Ti = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7,19V17H9V19H7M11,19V17H13V19H11M15,19V17H17V19H15M7,15V13H9V15H7M11,15V13H13V15H11M15,15V13H17V15H15M7,11V9H9V11H7M11,11V9H13V11H11M15,11V9H17V11H15M7,7V5H9V7H7M11,7V5H13V7H11M15,7V5H17V7H15Z"/></svg>', Xg = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16,12A2,2 0 0,1 18,10A2,2 0 0,1 20,12A2,2 0 0,1 18,14A2,2 0 0,1 16,12M10,12A2,2 0 0,1 12,10A2,2 0 0,1 14,12A2,2 0 0,1 12,14A2,2 0 0,1 10,12M4,12A2,2 0 0,1 6,10A2,2 0 0,1 8,12A2,2 0 0,1 6,14A2,2 0 0,1 4,12Z"/></svg>', Jg = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12,9A3,3 0 0,0 9,12A3,3 0 0,0 12,15A3,3 0 0,0 15,12A3,3 0 0,0 12,9M12,17A5,5 0 0,1 7,12A5,5 0 0,1 12,7A5,5 0 0,1 17,12A5,5 0 0,1 12,17M12,4.5C7,4.5 2.73,7.61 1,12C2.73,16.39 7,19.5 12,19.5C17,19.5 21.27,16.39 23,12C21.27,7.61 17,4.5 12,4.5Z"/></svg>', ju = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11.83,9L15,12.16C15,12.11 15,12.05 15,12A3,3 0 0,0 12,9C11.94,9 11.89,9 11.83,9M7.53,9.8L9.08,11.35C9.03,11.56 9,11.77 9,12A3,3 0 0,0 12,15C12.22,15 12.44,14.97 12.65,14.92L14.2,16.47C13.53,16.8 12.79,17 12,17A5,5 0 0,1 7,12C7,11.21 7.2,10.47 7.53,9.8M2,4.27L4.28,6.55L4.73,7C3.08,8.3 1.78,10 1,12C2.73,16.39 7,19.5 12,19.5C13.55,19.5 15.03,19.2 16.38,18.66L16.81,19.08L19.73,22L21,20.73L3.27,3M12,7A5,5 0 0,1 17,12C17,12.64 16.87,13.26 16.64,13.82L19.57,16.75C21.07,15.5 22.27,13.86 23,12C21.27,7.61 17,4.5 12,4.5C10.6,4.5 9.26,4.75 8,5.2L10.17,7.35C10.74,7.13 11.35,7 12,7Z"/></svg>', Pc = '<svg class="hcBang" viewBox="2 2 20 20" aria-hidden="true"><path d="M11,15H13V17H11V15M11,7H13V13H11V7M12,2C6.47,2 2,6.5 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20Z"/></svg>', Rc = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z"/></svg>', ra = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 13C6.14 13 4.59 14.28 4.14 16H2V18H4.14C4.59 19.72 6.14 21 8 21S11.41 19.72 11.86 18H22V16H11.86C11.41 14.28 9.86 13 8 13M8 19C6.9 19 6 18.1 6 17C6 15.9 6.9 15 8 15S10 15.9 10 17C10 18.1 9.1 19 8 19M19.86 6C19.41 4.28 17.86 3 16 3S12.59 4.28 12.14 6H2V8H12.14C12.59 9.72 14.14 11 16 11S19.41 9.72 19.86 8H22V6H19.86M16 9C14.9 9 14 8.1 14 7C14 5.9 14.9 5 16 5S18 5.9 18 7C18 8.1 17.1 9 16 9Z"/></svg>', Hc = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11,9H13V7H11M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M11,17H13V11H11V17Z"/></svg>', Es = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z"/></svg>', Oc = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>', Oh = (o) => '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">' + o.map((n) => '<path d="' + n + '"/>').join("") + "</svg>", Bs = Oh(["M12 20H21", "M16.5 3.5C17.33 2.67 18.67 2.67 19.5 3.5C20.33 4.33 20.33 5.67 19.5 6.5L7 19L3 20L4 16L16.5 3.5Z"]), zu = Oh(["M20 6L9 17L4 12"]), Do = (o, n = "") => '<span class="tfAreaGlyph" data-icon-for="' + F(o || "") + '"' + (n ? ' data-icon-name="' + F(n) + '"' : "") + "></span>", Qg = (o) => '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8l2.8 6 6.6.6-5 4.4 1.5 6.5L12 17l-5.9 3.3 1.5-6.5-5-4.4 6.6-.6z" fill="' + (o ? "currentColor" : "none") + '" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>', Gu = 1, $u = [["disarmed", "Off", "alarm_disarm", 0], ["armed_home", "Home", "alarm_arm_home", 1], ["armed_away", "Away", "alarm_arm_away", 2], ["armed_night", "Night", "alarm_arm_night", 4]], Uu = { disarmed: "Disarmed", armed_home: "Armed home", armed_away: "Armed away", armed_night: "Armed night", armed_vacation: "Armed vacation", arming: "Arming", pending: "Pending", triggered: "Triggered", disarming: "Disarming" }, Ps = ["door", "window", "garage_door", "opening"], Yu = { moisture: ["detected water", "dry"], smoke: ["detected smoke", "clear"], gas: ["detected gas", "clear"], carbon_monoxide: ["detected carbon monoxide", "clear"], safety: ["became unsafe", "safe"] }, Vr = ["light", "climate", "cover", "humidifier", "media_player", "vacuum", "lock", "alarm_control_panel", "valve", "water_heater"], tb = ["light", "switch", "fan", "lock", "cover", "climate", "humidifier", "media_player", "alarm_control_panel", "vacuum", "valve", "binary_sensor"], eb = 10, ab = 20, ob = { electricity: "mdi:lightning-bolt", solar: "mdi:solar-power-variant", gas: "mdi:fire", water: "mdi:water" }, nb = ["living room", "bedroom", "office"];
function rb(o, { config: n, getHass: i }) {
  var _p, Cp, Ap;
  const l = (t) => o.getElementById(t), h = l("app"), b = n || {}, m = String(b.layout || "").toLowerCase().replace("_", "-") === "test-focus", v = String(b.page || "").toLowerCase() === "overview";
  let A = Ge.get(Su) === "1", T = Ge.get(_u) === "1", S = Ge.get(Cu) || "front", L = Ge.get(Au) || "fill", N = Ge.get(Lu) || "toggle", k = {};
  const Y = (t) => {
    var e;
    return (e = i()) == null ? void 0 : e.callWS(t);
  }, J = (t, e, a) => Y({ type: "call_service", domain: t, service: e, service_data: a }), j = o.querySelector("#appearancePane .toggleList");
  j && !l("densityToggle") && (j.insertAdjacentHTML(
    "afterbegin",
    '<div class="toggleRow"><div><strong>Show density</strong><div class="status">Each card’s height, and how many readings fit on the screen.</div></div><button class="switch" id="densityToggle" type="button" aria-label="Show density"></button></div>'
  ), l("densityToggle").addEventListener("click", () => {
    A = !A, Ge.set(Su, A ? "1" : "0"), wt();
  }));
  const H = [
    ["weather", "Weather", "The forecast under Home.", (t) => t.startsWith("weather.")],
    ["grid", "Energy", "Power from the grid, for Energy.", (t) => t.startsWith("sensor.") && Gt(t).device_class === "power" && /^(W|kW)$/.test(Gt(t).unit_of_measurement || "")],
    ["alarm", "Alarm", "The alarm in the Security popup.", (t) => t.startsWith("alarm_control_panel.")]
  ], et = (t, e, a, r) => '<div class="themeChoice" id="' + t + '" role="group" aria-label="' + e + '">' + r.map(([s, c]) => '<button class="wxLayoutBtn" type="button" aria-pressed="false" ' + a + '="' + s + '">' + c + "</button>").join("") + "</div>", nt = (t, e, a, r) => '<div class="toggleRow"' + (r ? ' id="' + r + '"' : "") + "><div><strong>" + t + "</strong>" + (e ? '<div class="status">' + e + "</div>" : "") + "</div>" + a + "</div>", ht = "homecore-card-reset-done", tt = "homecore-card-reset-copy", q = "homecore-card-reset-undone", z = (t) => /^homecore[-_]/.test(t) && !t.startsWith("homecore-dev:"), it = (t) => Promise.race([Promise.resolve(Y({ type: "frontend/set_user_data", key: Bc, value: t })), new Promise((e) => setTimeout(e, 3e3))]).catch(() => {
  });
  function mt(t) {
    var M;
    (M = h.querySelector(".hcResetBack")) == null || M.remove(), h.insertAdjacentHTML("beforeend", '<div class="hcSecBack hcResetBack"><div class="hcSecDialog hcSecConfirm" role="alertdialog" aria-modal="true" aria-labelledby="hcResetTitle" aria-describedby="hcResetText"><div class="hcSecConfirmBody"><div class="activityTitle" id="hcResetTitle">Are you sure?</div><p id="hcResetText">Home, the dashboard and these settings go back to how HomeCore was when it was installed.</p></div><div class="hcLeFoot"><button class="hcLeCancel" type="button" data-reset-cancel>Cancel</button><button class="hcSecHold" type="button" data-reset-hold><span class="hcSecHoldFill"></span><span class="hcSecHoldLabel">Hold to reset</span></button></div></div></div>');
    const e = h.querySelector(".hcResetBack"), a = e.querySelector("[data-reset-hold]"), r = a.querySelector(".hcSecHoldFill");
    let s = null, c = !1;
    const p = () => {
      var C;
      y(), o.removeEventListener("keydown", _, !0), e.remove(), (C = t == null ? void 0 : t.focus) == null || C.call(t, { preventScroll: !0 });
    }, f = async () => {
      if (!c) {
        c = !0, clearTimeout(gr);
        try {
          const C = Object.keys(localStorage).filter(z);
          sessionStorage.setItem(tt, JSON.stringify({ local: Object.fromEntries(C.map((E) => [E, localStorage.getItem(E)])), house: St })), C.forEach((E) => localStorage.removeItem(E)), sessionStorage.setItem(ht, "1");
        } catch {
        }
        await it({}), location.reload();
      }
    }, u = () => {
      if (s) return;
      const C = performance.now();
      a.classList.add("holding");
      const E = (I) => {
        s && (r.style.width = Math.min(1, (I - C) / 1200) * 100 + "%", s.frame = requestAnimationFrame(E));
      };
      s = { done: setTimeout(() => {
        r.style.width = "100%", f();
      }, 1200), frame: requestAnimationFrame(E) };
    };
    function y() {
      !s || c || (clearTimeout(s.done), cancelAnimationFrame(s.frame), s = null, a.classList.remove("holding"), r.style.width = "0%");
    }
    const _ = (C) => {
      C.key === "Escape" && (C.preventDefault(), C.stopPropagation(), p());
    };
    o.addEventListener("keydown", _, !0), a.addEventListener("pointerdown", (C) => {
      if (C.button === 0) {
        C.preventDefault();
        try {
          a.setPointerCapture(C.pointerId);
        } catch {
        }
        u();
      }
    }), a.addEventListener("pointerup", y), a.addEventListener("pointercancel", y), a.addEventListener("pointerleave", y), a.addEventListener("keydown", (C) => {
      (C.key === "Enter" || C.key === " ") && !C.repeat && (C.preventDefault(), u());
    }), a.addEventListener("keyup", (C) => {
      (C.key === "Enter" || C.key === " ") && y();
    }), e.addEventListener("click", (C) => {
      (C.target === e || C.target.closest("[data-reset-cancel]")) && p();
    }), a.focus({ preventScroll: !0 });
  }
  (() => {
    let t = null, e = !1;
    try {
      t = sessionStorage.getItem(ht), e = sessionStorage.getItem(q) === "1", sessionStorage.removeItem(ht), sessionStorage.removeItem(q);
    } catch {
    }
    if (!t) return;
    const a = async () => {
      let r;
      try {
        r = JSON.parse(sessionStorage.getItem(tt) || "null");
      } catch {
      }
      if (r) {
        clearTimeout(gr);
        try {
          Object.keys(localStorage).filter(z).forEach((s) => localStorage.removeItem(s)), Object.entries(r.local || {}).forEach(([s, c]) => {
            c != null && localStorage.setItem(s, c);
          }), sessionStorage.removeItem(tt), sessionStorage.setItem(ht, "1"), sessionStorage.setItem(q, "1");
        } catch {
          return;
        }
        await it(r.house || {}), location.reload();
      }
    };
    setTimeout(() => {
      var r;
      return (r = l("settingsNav")) == null ? void 0 : r.click();
    }, 0), setTimeout(() => e ? va("Reset undone") : va("HomeCore reset", a, 4e3), 800);
  })();
  function Dt() {
    var Q, R;
    if (!m || l("housePane")) return;
    const t = l("settingsView");
    t.querySelector(".settingsTitle").textContent = "HomeCore settings";
    const e = [["look", "Appearance"], ["lights", "Lights"], ["sources", "Sources"], ["sums", "Summaries"], ["phys", "Physical"]], a = ($, ot) => '<div class="houseTab' + ($ === "look" ? " active" : "") + '" data-house-pane="' + $ + '"><section class="card">' + ot + "</section></div>";
    t.querySelector(".rubberTabs").insertAdjacentHTML("afterend", '<div class="settingsPane active" id="housePane"><div class="tabs rubberTabs houseTabs"><div class="rubberIndicator" aria-hidden="true"></div>' + e.map(([$, ot]) => '<button class="tab segBtn' + ($ === "look" ? " active" : "") + '" type="button" data-house-tab="' + $ + '">' + ot + "</button>").join("") + "</div>" + // Appearance in groups (Matt, 8 Nov), each one's title inside its card as a card header (Matt, 9 Nov)
    a("look", $g.map(([$, ot]) => '<div class="tfSetGroup"><div class="toggleList" data-look-group="' + $ + '"><div class="tfCardTitle">' + ot + "</div></div></div>").join("")) + // Lights as cards by default, with a Cards | Table choice (Matt, 9 Nov)
    a("lights", '<div class="tfLightView"><div class="themeChoice" role="group" aria-label="Show lights as"><button class="wxLayoutBtn" type="button" data-light-view="cards">Cards</button><button class="wxLayoutBtn" type="button" data-light-view="table">Table</button></div></div><p class="note tfTableNote">This is an example of a table. It is not how to control features in lights.</p><div class="metaTableWrap"><table class="metaTable tfLightTable"><thead><tr><th>Light</th><th>Room</th><th>Now</th><th class="metaSwitchCol">Favourite</th><th>Tile</th><th>Pad</th></tr></thead><tbody id="lightRows"></tbody></table></div><div class="tfLightCards" id="lightCards"></div>') + a("phys", '<div class="toggleList" data-phys-list></div>') + a("sources", '<div class="toggleList">' + H.map(([$, ot, Lt]) => nt(ot, Lt, '<select class="settingsSelect" data-source="' + $ + '" aria-label="' + ot + '"></select>')).join("") + "</div>") + a("sums", '<div class="toggleList">' + Object.entries(Ai).map(([$, ot]) => nt(ot.name, "", '<button class="switch" type="button" role="switch" data-sum-toggle="' + $ + '" aria-label="' + ot.name + ' summary"></button>')).join("") + "</div>") + "</div>");
    const r = ($) => t.querySelector('[data-look-group="' + $ + '"]'), s = ($) => $ == null ? void 0 : $.closest(".toggleRow");
    [s(t.querySelector(".themeBtn"))].forEach(($) => $ && r("look").appendChild($));
    const c = s(l("densityToggle"));
    c && (c.hidden = !0), [s(l("moreInfoChoice")), s(l("namesChoice"))].forEach(($) => $ && r("house").appendChild($)), r("house").insertAdjacentHTML("beforeend", nt("Lights", "How lights show on the house page.", et("lightsChoice", "Lights", "data-lights", [["tile", "HomeCore tile"], ["dac", "Dual Axis Controller"]]), "lightsRow") + nt("Pad", "What the Dual Axis Controller’s pad sets on its tile.", et("dacPadChoice", "Pad", "data-dac-pad", [["temperature", "Temperature"], ["colour", "Colour"]]), "dacPadRow"));
    const p = t.querySelector("[data-phys-list]");
    p.insertAdjacentHTML("beforeend", nt("Physical controls", "Buttons, rockers, faders, dials and switches you press, drawn in lines, in the more info space.", '<button class="switch" type="button" role="switch" id="physToggle" aria-label="Physical controls"></button>') + nt("Angle", "Where the physical controls are seen from.", et("physViewChoice", "Angle", "data-phys-view", [["iso", "Isometric"], ["three", "Three-quarter"], ["tilted", "Tilted"], ["front", "Front"], ["flat", "Flat"]]), "physViewRow") + nt("Fit", "Keep each control’s drawn size, or stretch it to fill the space.", et("physFitChoice", "Fit", "data-phys-fit", [["drawn", "As drawn"], ["fill", "Fill"]]), "physFitRow") + nt("On and off", "How anything that is only on or off shows: switches, plugs, locks, simple lights and fans.", et("physBinaryChoice", "On and off", "data-phys-binary", [["toggle", "Toggle"], ["rocker", "Rocker"]]), "physBinaryRow"));
    const f = () => {
      const $ = l("physToggle");
      $.classList.toggle("on", T), $.setAttribute("aria-checked", String(T)), l("physViewRow").hidden = l("physFitRow").hidden = l("physBinaryRow").hidden = !T, t.querySelectorAll("[data-phys-view]").forEach((ot) => ot.setAttribute("aria-pressed", String(ot.dataset.physView === S))), t.querySelectorAll("[data-phys-fit]").forEach((ot) => ot.setAttribute("aria-pressed", String(ot.dataset.physFit === L))), t.querySelectorAll("[data-phys-binary]").forEach((ot) => ot.setAttribute("aria-pressed", String(ot.dataset.physBinary === N)));
    };
    p.addEventListener("click", ($) => {
      const ot = $.target.closest("#physToggle,[data-phys-view],[data-phys-fit],[data-phys-binary]");
      ot && (ot.id === "physToggle" && (T = !T, Ge.set(_u, T ? "1" : "0"), bn.clear()), ot.dataset.physView && (S = ot.dataset.physView, Ge.set(Cu, S), bn.forEach((Lt) => Lt.ctls.forEach((Ot) => Ot.setCamera(S)))), ot.dataset.physFit && (L = ot.dataset.physFit, Ge.set(Au, L), bn.forEach((Lt) => Lt.ctls.forEach((Ot) => Ot.setFill(L === "fill")))), ot.dataset.physBinary && (N = ot.dataset.physBinary, Ge.set(Lu, N), bn.clear()), f(), (ot.id === "physToggle" || ot.dataset.physBinary) && $a(), M(ot.closest(".toggleRow")));
    }), f();
    let u = null;
    const y = () => {
      !u || u.hidden || (u.classList.remove("in"), setTimeout(() => {
        u.classList.contains("in") || (u.hidden = !0);
      }, 220));
    };
    function _($, ot) {
      const Lt = u.offsetWidth, Ot = u.offsetHeight;
      u.style.left = Math.max(8, Math.min(window.innerWidth - Lt - 8, $)) + "px", u.style.top = Math.max(8, Math.min(window.innerHeight - Ot - 8, ot)) + "px", u.classList.add("placed");
    }
    function M($) {
      const ot = o.querySelector("#app");
      if (!ot) return;
      if (!u) {
        u = document.createElement("div"), u.className = "tfPhysPreview", u.hidden = !0, u.setAttribute("role", "dialog"), u.setAttribute("aria-label", "Physical controls preview"), u.innerHTML = '<div class="tfPhysPreviewHead" title="Drag to move"><span class="tfPhysGrip" aria-hidden="true"></span><span class="activityTitle">Preview</span><button class="tfBack" type="button" data-preview-close aria-label="Close preview">' + Dc + '</button></div><div class="tfPhysPreviewRow"></div><div class="tfPhysPreviewNote">Off: popups show their usual controls.</div>', ot.appendChild(u), u.querySelector("[data-preview-close]").addEventListener("click", y);
        const ft = u.querySelector(".tfPhysPreviewHead");
        ft.addEventListener("pointerdown", (_t) => {
          if (_t.button > 0 || _t.target.closest("button")) return;
          _t.preventDefault();
          const Qt = u.getBoundingClientRect(), le = _t.clientX - Qt.left, me = _t.clientY - Qt.top;
          try {
            ft.setPointerCapture(_t.pointerId);
          } catch {
          }
          u.classList.add("dragging");
          const ke = (ka) => _(ka.clientX - le, ka.clientY - me), da = () => {
            ft.removeEventListener("pointermove", ke), ft.removeEventListener("pointerup", da), ft.removeEventListener("pointercancel", da), u.classList.remove("dragging");
            const ka = u.getBoundingClientRect();
            Ge.set(Tu, JSON.stringify([Math.round(ka.left), Math.round(ka.top)]));
          };
          ft.addEventListener("pointermove", ke), ft.addEventListener("pointerup", da), ft.addEventListener("pointercancel", da);
        }), window.addEventListener("resize", () => {
          if (u.classList.contains("placed")) {
            const _t = u.getBoundingClientRect();
            _(_t.left, _t.top);
          }
        });
      }
      const Lt = (() => {
        try {
          return JSON.parse(Ge.get(Tu) || "null");
        } catch {
          return null;
        }
      })(), Ot = u.querySelector(".tfPhysPreviewRow");
      if (u.dataset.binary !== N) {
        u.dataset.binary = N;
        const ft = [[N === "rocker" ? "Rocker" : "Toggle", "Switch"], ["Fader", "Light"], ["Dial", "Thermostat"]];
        Ot.innerHTML = ft.map(([, le]) => '<div class="tfPhysPreviewCell"><div class="tfMoreSpace tfPhys"></div><span>' + le + "</span></div>").join("");
        const _t = Ot.querySelectorAll(".tfPhys"), Qt = { camera: S, fill: L === "fill" };
        u.ctls = [
          N === "rocker" ? new Lc(_t[0], { ...Qt, on: !0, label: "Sample switch" }) : new Mu(_t[0], { ...Qt, on: !0, label: "Sample switch" }),
          ...cp(_t[1], { ...Qt, label: "Sample light" }, null, () => {
          }).ctls,
          new ku(_t[2], { ...Qt, value: 21.5, now: 19.5, min: 10, max: 30, label: "Sample thermostat target" })
        ];
      } else u.ctls.forEach((ft) => {
        ft.setCamera(S), ft.setFill(L === "fill");
      });
      u.classList.toggle("off", !T), u.hidden && (u.hidden = !1, Lt && _(Lt[0], Lt[1]), u.offsetWidth), u.classList.add("in"), ($ && !u.classList.contains("placed") ? $.getBoundingClientRect().bottom - (u.getBoundingClientRect().top - 16) : 0) > 0 && $.scrollIntoView({ block: "center", behavior: $e() ? "instant" : "smooth" });
    }
    ["#homeNav", "#settingsBack", "#tvNav"].forEach(($) => {
      var ot;
      return (ot = o.querySelector($)) == null ? void 0 : ot.addEventListener("click", y);
    }), [s(l("hoursChoice")), s(l("wxStyleChoice"))].forEach(($) => $ && r("weather").appendChild($)), r("weather").closest(".tfSetGroup").insertAdjacentHTML("afterend", '<div class="tfSetGroup"><div class="toggleList"><div class="tfCardTitle">Reset</div>' + nt("Back to the start", "Home, the dashboard and these settings go back to how HomeCore was when it was installed.", '<button class="pill" type="button" data-card-reset>Reset</button>') + "</div></div>"), t.querySelector("[data-card-reset]").addEventListener("click", ($) => mt($.currentTarget));
    const C = l("housePane"), E = C.querySelector(".houseTabs"), I = E.querySelector(".rubberIndicator"), B = "homecore-light-view", W = ($) => {
      C.classList.toggle("tfLightCardsOn", $ === "cards"), C.querySelectorAll("[data-light-view]").forEach((ot) => ot.setAttribute("aria-pressed", String(ot.dataset.lightView === $))), Ge.set(B, $);
    };
    W(Ge.get(B) === "table" ? "table" : "cards"), C.querySelector(".tfLightView").addEventListener("click", ($) => {
      const ot = $.target.closest("[data-light-view]");
      ot && W(ot.dataset.lightView);
    }), new ResizeObserver(() => U()).observe(C), (R = (Q = document.fonts) == null ? void 0 : Q.ready) == null || R.then(() => U());
    const D = ($) => {
      const ot = E.querySelector(".tab.active");
      I.style.transition = "none", $ ? Di(I, I.offsetLeft, I.offsetWidth, ot.offsetLeft, ot.offsetWidth) : (I.style.left = ot.offsetLeft + "px", I.style.width = ot.offsetWidth + "px");
    };
    new ResizeObserver(() => D(!1)).observe(E), C.addEventListener("click", ($) => {
      const ot = $.target.closest("[data-house-tab]");
      if (ot) {
        E.querySelectorAll(".tab").forEach((ft) => ft.classList.toggle("active", ft === ot)), C.querySelectorAll(".houseTab").forEach((ft) => ft.classList.toggle("active", ft.dataset.housePane === ot.dataset.houseTab)), ot.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "smooth" }), D(!0), U();
        return;
      }
      const Lt = $.target.closest("[data-light-fav]");
      if (Lt) {
        Uc(Lt.dataset.lightFav);
        return;
      }
      const Ot = $.target.closest("[data-light-pick]");
      if (Ot) {
        const [ft, _t] = Ot.dataset.lightPick.split("|"), Qt = { ...Jt[ft] };
        Ot.dataset.v ? Qt[_t] = Ot.dataset.v : delete Qt[_t], Jt[ft] = Qt, Ho(), [...we.keys()].filter((le) => le.endsWith(":" + _t)).forEach((le) => we.delete(le)), $a();
        return;
      }
      const Rt = $.target.closest("[data-lights],[data-dac-pad],[data-sum-toggle]");
      if (!(!Rt || Rt.disabled)) {
        if (Rt.dataset.lights && (Jt.lights = Rt.dataset.lights), Rt.dataset.dacPad && (Jt.dacPad = Rt.dataset.dacPad), (Rt.dataset.lights || Rt.dataset.dacPad) && (Ho(), we.clear()), Rt.dataset.sumToggle) {
          const ft = Rt.dataset.sumToggle, _t = new Set(St.hiddenSums || []);
          _t.has(ft) ? _t.delete(ft) : _t.add(ft), St = { ...St, hiddenSums: [..._t] }, Oa();
        }
        $a();
      }
    }), C.addEventListener("change", ($) => {
      const ot = $.target;
      ot.dataset.source && (St = { ...St, sources: { ...St.sources || {}, [ot.dataset.source]: ot.value || void 0 } }, Oa());
      const Lt = ot.dataset.lightStyle || ot.dataset.lightPad;
      if (Lt) {
        const Ot = ot.dataset.lightStyle ? "lightStyles" : "lightPads", Rt = { ...Jt[Ot] };
        ot.value ? Rt[Lt] = ot.value : delete Rt[Lt], Jt[Ot] = Rt, Ho(), [...we.keys()].filter((ft) => ft.endsWith(":" + Lt)).forEach((ft) => we.delete(ft));
      }
      $a();
    });
  }
  function dt() {
    var M, C;
    ii() && Xi();
    const t = l("housePane");
    if (!t) return;
    const e = !!customElements.get(Mo);
    t.querySelectorAll("[data-lights]").forEach((E) => E.setAttribute("aria-pressed", String(E.dataset.lights === Jt.lights))), l("lightsRow").querySelector(".status").textContent = e || !ii() ? "How lights show on the house page." : io === "failed" ? "The Dual Axis Controller didn't load. Check the connection, or install it from HACS." : "Getting the Dual Axis Controller…", t.querySelectorAll("[data-dac-pad]").forEach((E) => E.setAttribute("aria-pressed", String(E.dataset.dacPad === Jt.dacPad))), l("dacPadRow").hidden = !ii();
    for (const E of t.querySelectorAll("[data-source]")) {
      if (E === o.activeElement) continue;
      const [I] = H.find(([W]) => W === E.dataset.source), B = Object.keys(k).filter(H.find(([W]) => W === I)[3]).sort((W, D) => yt(W).localeCompare(yt(D)));
      E.dataset.sig !== B.join(",") && (E.innerHTML = '<option value="">Automatic</option>' + B.map((W) => '<option value="' + F(W) + '">' + F(yt(W)) + "</option>").join(""), E.dataset.sig = B.join(",")), E.value = B.includes((M = St.sources) == null ? void 0 : M[I]) ? St.sources[I] : "";
    }
    t.querySelectorAll("[data-sum-toggle]").forEach((E) => {
      const I = !(St.hiddenSums || []).includes(E.dataset.sumToggle);
      E.classList.toggle("on", I), E.setAttribute("aria-checked", String(I));
    });
    const a = l("lightRows"), r = l("lightCards"), s = o.activeElement, c = a != null && a.contains(s) || r != null && r.contains(s) ? s : null;
    if (!a || c != null && c.matches("select")) {
      U();
      return;
    }
    const p = new Set(He()), f = (E, I, B, W) => '<option value="' + E + '"' + (E === B ? " selected" : "") + ">" + I + "</option>", u = Object.keys(k).filter((E) => E.startsWith("light.")).sort((E, I) => !Se.get(E) - !Se.get(I) || (Se.get(E) || "").localeCompare(Se.get(I) || "") || yt(E).localeCompare(yt(I))).map((E) => {
      const I = Jt.lightStyles[E] || "", B = Jt.lightPads[E] || "", W = p.has(E), D = F(yt(E));
      return "<tr><td><strong>" + D + "</strong></td><td>" + F(Se.get(E) || "—") + "</td><td>" + F(We(E)) + '</td><td class="metaSwitchCol"><button class="switch' + (W ? " on" : "") + '" type="button" role="switch" aria-checked="' + W + '" data-light-fav="' + F(E) + '" aria-label="' + D + ' is a favourite"></button></td><td><select class="settingsSelect" data-light-style="' + F(E) + '" aria-label="' + D + ' tile">' + f("", "Default", I) + f("tile", "HomeCore tile", I) + f("dac", "Dual Axis Controller", I) + '</select></td><td><select class="settingsSelect" data-light-pad="' + F(E) + '" aria-label="' + D + ' pad"' + (jn(E) ? "" : " disabled") + ">" + f("", "Default", B) + f("temperature", "Temperature", B) + f("colour", "Colour", B) + "</select></td></tr>";
    }).join(""), y = (E, I, B, W, D) => '<div class="themeChoice" role="group" aria-label="' + B + '">' + W.map(([Q, R]) => '<button class="wxLayoutBtn" type="button" aria-pressed="' + (Q === D) + '" data-light-pick="' + E + "|" + F(I) + '" data-v="' + Q + '">' + R + "</button>").join("") + "</div>", _ = Object.keys(k).filter((E) => E.startsWith("light.")).sort((E, I) => !Se.get(E) - !Se.get(I) || (Se.get(E) || "").localeCompare(Se.get(I) || "") || yt(E).localeCompare(yt(I))).map((E) => {
      const I = p.has(E), B = F(yt(E)), W = [Se.get(E), We(E)].filter(Boolean).map(F).join(" · ");
      return '<div class="toggleList"><div class="toggleRow"><div><strong>' + B + '</strong><div class="status">' + W + "</div></div></div>" + nt("Favourite", "", '<button class="switch' + (I ? " on" : "") + '" type="button" role="switch" aria-checked="' + I + '" data-light-fav="' + F(E) + '" aria-label="' + B + ' is a favourite"></button>') + nt("Tile", "", y("lightStyles", E, B + " tile", [["", "Default"], ["tile", "HomeCore tile"], ["dac", "Dual Axis Controller"]], Jt.lightStyles[E] || "")) + (jn(E) ? nt("Pad", "", y("lightPads", E, B + " pad", [["", "Default"], ["temperature", "Temperature"], ["colour", "Colour"]], Jt.lightPads[E] || "")) : "") + "</div>";
    }).join("");
    a.dataset.html !== u && (a.innerHTML = u, a.dataset.html = u), r.dataset.html !== _ && (r.innerHTML = _, r.dataset.html = _), c != null && c.dataset.lightFav && ((C = (r.contains(c) ? r : a).querySelector('[data-light-fav="' + CSS.escape(c.dataset.lightFav) + '"]')) == null || C.focus({ preventScroll: !0 })), U();
  }
  function U() {
    var e, a, r;
    const t = l("housePane");
    if (t)
      for (const s of t.querySelectorAll(".themeChoice")) {
        const c = [...s.querySelectorAll("button")];
        let p = (e = s.nextElementSibling) != null && e.classList.contains("tfChoiceList") ? s.nextElementSibling : null;
        if (!p) {
          p = document.createElement("select"), p.className = "settingsSelect tfChoiceList", p.setAttribute("aria-label", s.getAttribute("aria-label") || ((r = (a = s.closest(".toggleRow")) == null ? void 0 : a.querySelector("strong")) == null ? void 0 : r.textContent) || ""), p.addEventListener("change", () => {
            var M;
            return (M = c[Number(p.value)]) == null ? void 0 : M.click();
          }), s.after(p);
          const _ = () => {
            p.innerHTML = c.map((C, E) => '<option value="' + E + '"' + (C.disabled ? " disabled" : "") + ">" + F(C.textContent) + "</option>").join("");
            const M = c.findIndex((C) => C.getAttribute("aria-pressed") === "true" || C.classList.contains("active"));
            M >= 0 && (p.value = String(M));
          };
          new MutationObserver(_).observe(s, { subtree: !0, attributes: !0, attributeFilter: ["aria-pressed", "class", "disabled"] }), _();
        }
        const f = (_) => {
          s.hidden !== !_ && (s.hidden = !_), p.hidden !== _ && (p.hidden = _);
        };
        if (c.length > 3) {
          f(!1);
          continue;
        }
        if (!s.getClientRects().length && !p.getClientRects().length) {
          p.dataset.fit || f(!0);
          continue;
        }
        const u = s.hidden;
        s.hidden = !1;
        const y = c.every((_) => _.scrollWidth <= _.clientWidth + 1);
        s.hidden = u, f(y), p.dataset.fit = "1";
      }
  }
  const It = document.createElement("div");
  It.className = "densityBadge", It.setAttribute("aria-live", "polite"), It.hidden = !0, h.appendChild(It);
  let Z = 0;
  function st() {
    if (!A) return;
    const t = l("homeView"), e = (c) => c.offsetParent !== null && !c.closest("[hidden]");
    t.querySelectorAll(":scope .card, :scope .tfAction").forEach((c) => {
      e(c) && (c.dataset.h = Math.round(c.getBoundingClientRect().height) + " px");
    });
    const a = [...t.querySelectorAll(".activityRow, .tfAction, .wxNow")].filter(e), r = window.innerHeight, s = a.filter((c) => {
      const p = c.getBoundingClientRect();
      return p.height > 0 && p.top >= 0 && p.bottom <= r + 0.5;
    }).length;
    It.hidden = !t.classList.contains("active"), It.innerHTML = "<b>" + s + "</b><small>of " + a.length + " readings on screen</small>";
  }
  const ct = () => {
    A && requestAnimationFrame(st);
  };
  function wt() {
    var t;
    h.classList.toggle("showDensity", A), (t = l("densityToggle")) == null || t.classList.toggle("on", A), It.hidden = !A, clearInterval(Z), A && (Z = setInterval(st, 1e3), st());
  }
  window.addEventListener("scroll", ct, { capture: !0, passive: !0 }), window.addEventListener("resize", ct, { passive: !0 });
  const O = o.querySelector("#homeView .grid"), lt = document.createElement("style");
  o.appendChild(lt);
  const pt = new ResizeObserver(() => Ut()), vt = /* @__PURE__ */ new Set(), Mt = (t) => {
    const e = t.getBoundingClientRect().height;
    return Math.abs(e - t.offsetHeight) < 1 ? e : t.offsetHeight;
  };
  function Ut() {
    const t = h.classList.contains("tfAreaOpen") && !h.classList.contains("tfWeatherOpen");
    if (O.classList.toggle("tfStack", t), vt.forEach((u) => {
      (!t || !u.isConnected) && (pt.unobserve(u), vt.delete(u));
    }), !t) {
      lt.textContent = "";
      return;
    }
    const e = getComputedStyle(O), a = parseFloat(e.columnGap) || 0, r = e.gridTemplateColumns.split(" ").length, s = [...O.children].filter((u) => u.dataset.k && u.offsetParent);
    lt.disabled = !0;
    const c = s.map((u) => {
      const y = getComputedStyle(u), _ = /span (\d+)/.exec(y.gridColumnStart + " " + y.gridColumnEnd);
      return Math.min(r, _ ? +_[1] : y.gridColumnEnd === "-1" ? r : 1);
    });
    lt.disabled = !1;
    let p = 0;
    const f = s.map((u, y) => {
      vt.has(u) || (vt.add(u), pt.observe(u));
      const _ = c[y];
      p + _ > r && (p = 0);
      const M = p + 1;
      return p = (p + _) % r, '#homeView .grid.tfStack>[data-k="' + CSS.escape(u.dataset.k) + '"]{grid-column:' + M + " / span " + _ + ";grid-row-end:span " + Math.max(1, Math.ceil(Mt(u) + a)) + "}";
    }).join(`
`);
    lt.textContent !== f && (lt.textContent = f);
  }
  new MutationObserver(Ut).observe(O, { childList: !0 }), new MutationObserver(Ut).observe(h, { attributes: !0, attributeFilter: ["class"] });
  let Xt = null, Me = null, ut = null;
  const An = /* @__PURE__ */ new Map(), Ln = /* @__PURE__ */ new Map(), Ba = /* @__PURE__ */ new Map(), Pa = /* @__PURE__ */ new Set(), Ra = /* @__PURE__ */ new Map(), Vt = (t) => Ra.set(t, (Ra.get(t) || 0) + 1), ve = () => [.../* @__PURE__ */ new Set([...Ba.keys(), ...Pa])];
  let wo = !1, to = 0;
  const Hi = 6;
  let fr = null;
  const Ro = /* @__PURE__ */ new Map(), Ha = /* @__PURE__ */ new Map(), Oi = /* @__PURE__ */ new Map();
  let St = { favourites: null }, Tn = {}, Ur = {}, Ni = [], mr = null;
  const Dn = (() => {
    try {
      return JSON.parse(Ge.get(Wu)) || {};
    } catch {
      return {};
    }
  })();
  let Se = /* @__PURE__ */ new Map(), gr = 0;
  function Oa() {
    clearTimeout(gr), gr = setTimeout(() => Promise.resolve(Y({ type: "frontend/set_user_data", key: Bc, value: St })).catch(() => {
    }), 400);
  }
  const Jt = (() => {
    let t = {};
    try {
      t = JSON.parse(Ge.get(Vu)) || {};
    } catch {
    }
    const e = (a, r) => Object.fromEntries(Object.entries(a || {}).filter(([, s]) => r.includes(s)));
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
  })(), Ho = () => Ge.set(Vu, JSON.stringify(Jt)), Yr = () => {
    h.dataset.more = Jt.more, h.dataset.names = Jt.names, zl();
  };
  m && j && !l("moreInfoChoice") && (l("densityToggle").closest(".toggleRow").insertAdjacentHTML(
    "afterend",
    '<div class="toggleRow"><div><strong>More info</strong><div class="status">How a device opens on the house page.</div></div><div class="themeChoice" id="moreInfoChoice" role="group" aria-label="More info">' + Ug.map(([t, e]) => '<button class="wxLayoutBtn" type="button" aria-pressed="' + (Jt.more === t) + '" data-more-style="' + t + '">' + e + "</button>").join("") + "</div></div>"
  ), l("moreInfoChoice").addEventListener("click", (t) => {
    const e = t.target.closest("[data-more-style]");
    e && (Jt.more = e.dataset.moreStyle, Ho(), Yr(), l("moreInfoChoice").querySelectorAll("[data-more-style]").forEach((a) => a.setAttribute("aria-pressed", String(a === e))));
  }), l("moreInfoChoice").closest(".toggleRow").insertAdjacentHTML(
    "afterend",
    '<div class="toggleRow"><div><strong>Long names</strong><div class="status">How a name or state too long for its space shows.</div></div><div class="themeChoice" id="namesChoice" role="group" aria-label="Long names">' + Yg.map(([t, e]) => '<button class="wxLayoutBtn" type="button" aria-pressed="' + (Jt.names === t) + '" data-names-style="' + t + '">' + e + "</button>").join("") + "</div></div>"
  ), l("namesChoice").addEventListener("click", (t) => {
    const e = t.target.closest("[data-names-style]");
    e && (Jt.names = e.dataset.namesStyle, Jt.namesPicked = !0, Ho(), Yr(), l("namesChoice").querySelectorAll("[data-names-style]").forEach((a) => a.setAttribute("aria-pressed", String(a === e))));
  }), l("namesChoice").closest(".toggleRow").insertAdjacentHTML(
    "afterend",
    '<div class="toggleRow"><div><strong>Next hours</strong><div class="status">The hours each day shows on the Weather page.</div></div><div class="themeChoice" id="hoursChoice" role="group" aria-label="Next hours">' + Zg.map(([t, e]) => '<button class="wxLayoutBtn" type="button" aria-pressed="' + (Jt.hoursWindow === t) + '" data-hours-window="' + t + '">' + e + "</button>").join("") + "</div></div>"
  ), l("hoursChoice").addEventListener("click", (t) => {
    const e = t.target.closest("[data-hours-window]");
    e && (Jt.hoursWindow = e.dataset.hoursWindow, Ho(), Pe == null || Pe.refresh(), l("hoursChoice").querySelectorAll("[data-hours-window]").forEach((a) => a.setAttribute("aria-pressed", String(a === e))));
  }), l("hoursChoice").closest(".toggleRow").insertAdjacentHTML(
    "afterend",
    '<div class="toggleRow"><div><strong>Weather art</strong><div class="status">How the weather and the sky are drawn.</div></div><div class="themeChoice" id="wxStyleChoice" role="group" aria-label="Weather art">' + Kg.map(([t, e]) => '<button class="wxLayoutBtn" type="button" aria-pressed="' + (Jt.wxStyle === t) + '" data-wx-style="' + t + '">' + e + "</button>").join("") + "</div></div>"
  ), l("wxStyleChoice").addEventListener("click", (t) => {
    const e = t.target.closest("[data-wx-style]");
    e && (Jt.wxStyle = e.dataset.wxStyle, Ho(), Pe == null || Pe.setStyle(Jt.wxStyle), Re == null || Re.forEach((a) => a.setStyle(Jt.wxStyle)), l("wxStyleChoice").querySelectorAll("[data-wx-style]").forEach((a) => a.setAttribute("aria-pressed", String(a === e))));
  })), Dt();
  let zt = { rooms: [], vacuums: [], homeVacuums: [], grid: null, security: { alarms: [], locks: [], openings: [] } };
  const _a = /* @__PURE__ */ new Map();
  let Zr = "";
  const Ii = m ? c0({ onChange: () => Ne() }) : null;
  m && h.classList.add("house");
  const Ca = Object.assign(document.createElement("div"), { className: "tfBento" });
  let Pe = null, Fi = null, En = !1;
  function qi(t) {
    const e = li();
    if (h.classList.toggle("houseBento", !!e), Pe && (Fi !== e || t == null) && (Pe.destroy(), Pe = null), !e || t == null) {
      Ca.remove();
      return;
    }
    Ca.isConnected || O.append(Ca), Ca.style.order = t, !Pe && !En && (Pe = mu(Ca, { getHass: i, entityId: e, style: Jt.wxStyle, hoursWindow: () => Jt.hoursWindow, radarSource: Xr }), Fi = e);
  }
  const br = [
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
  ], Oo = br.map(([t]) => t), sn = ["aq", "pollen", "radar", "hourly", "sun", "moon", "uv", "humidity", "pressure", "wind", "visibility"], zs = { hourly: 2 }, vo = Object.fromEntries(br.map(([t]) => [t, Object.assign(document.createElement("div"), { className: "tfDashBento tfDash-" + t })]));
  let Re = null, Kr = null;
  function Wi(t) {
    const e = li();
    Re && Kr !== e && (Re.forEach((a) => a.destroy()), Re = null), Object.values(vo).forEach((a) => e ? !a.isConnected && O.append(a) : a.remove()), e && !Re && !En && (Re = /* @__PURE__ */ new Map(), Kr = e), Vi();
  }
  const Xr = () => {
    var t;
    return ((t = pe().opts.radar) == null ? void 0 : t.source) || "rainviewer";
  }, Gs = () => [["rainviewer", "RainViewer"], ...Object.values(k).filter((t) => t.entity_id.startsWith("camera.")).sort((t, e) => yt(t.entity_id).localeCompare(yt(e.entity_id))).map((t) => ["camera:" + t.entity_id, yt(t.entity_id)])];
  function Vi() {
    if (!Re || En) return;
    const t = new Set(pe().hidden);
    br.forEach(([e, a]) => {
      Re.has(e) || t.has(e) && !(oe != null && oe.fromTray && oe.key === e) || Re.set(e, mu(vo[e], { getHass: i, entityId: Kr, style: Jt.wxStyle, cards: a, onOpen: e === "wx" ? () => Fl("weather") : void 0, radarSource: Xr }));
    });
  }
  const Gt = (t) => {
    var e;
    return ((e = k[t]) == null ? void 0 : e.attributes) || {};
  }, yt = (t) => Gt(t).friendly_name || t, ye = (t, e) => fo(t) || (Number(Gt(t).supported_features) & e) === e, jt = (t) => {
    const e = String(t ?? "").replace(/_/g, " ");
    return e.charAt(0).toUpperCase() + e.slice(1);
  }, je = (t, e = 1) => Number(t).toLocaleString(void 0, { minimumFractionDigits: e, maximumFractionDigits: e }), eo = (t) => (t == null ? void 0 : t.state) === "on" ? t.attributes.brightness != null ? Math.max(1, Math.round(t.attributes.brightness / 2.55)) : 100 : 0, Bn = (t) => Gt(t).supported_color_modes || [], $s = (t, e) => [5, 3, 1].map((a) => {
    const r = (a + t / 60) % 6;
    return 255 * (1 - e / 100 * Math.max(0, Math.min(r, 4 - r, 1)));
  }), ao = (t) => (t /= 255, t <= 0.03928 ? t / 12.92 : Math.pow((t + 0.055) / 1.055, 2.4)), wr = (t) => 0.2126 * ao(t[0]) + 0.7152 * ao(t[1]) + 0.0722 * ao(t[2]), ji = (t, e) => {
    const a = wr(t), r = wr(e);
    return (Math.max(a, r) + 0.05) / (Math.min(a, r) + 0.05);
  }, ln = 0.55, oo = ["hs", "xy", "rgb", "rgbw", "rgbww"], Jr = (t) => {
    const e = Gt(t), a = oo.includes(e.color_mode);
    return (a && e.rgb_color ? e.rgb_color : a && e.hs_color ? $s(...e.hs_color) : [255, 170, 0]).map((r) => Math.round(Math.max(0, Math.min(255, r))));
  }, Us = { heat: [255, 111, 34], cool: [33, 150, 243], heat_cool: [255, 193, 7], auto: [76, 175, 80], dry: [255, 152, 0], fan_only: [0, 188, 212] };
  function Pn(t) {
    var r;
    const e = t.split(".")[0], a = (r = k[t]) == null ? void 0 : r.state;
    return !a || a === "unavailable" || a === "unknown" ? null : e === "light" ? a === "on" ? Jr(t) : null : e === "climate" ? Us[a] || null : e === "cover" ? a !== "closed" ? [146, 107, 199] : null : e === "lock" ? a !== "locked" ? [244, 67, 54] : null : e === "media_player" ? ["playing", "paused", "on", "buffering"].includes(a) ? [3, 169, 244] : null : e === "humidifier" || e === "valve" ? ["on", "open", "opening", "closing"].includes(a) ? [33, 150, 243] : null : e === "vacuum" ? ["cleaning", "returning"].includes(a) ? [0, 150, 136] : null : e === "alarm_control_panel" ? a !== "disarmed" && a !== "triggered" ? [76, 175, 80] : null : e === "fan" ? a === "on" ? [0, 188, 212] : null : (e === "switch" || e === "input_boolean") && a === "on" ? [255, 193, 7] : null;
  }
  function cn(t, e, a = !1) {
    const [r, s, c] = t.map((I) => I / 255), p = Math.max(r, s, c), f = Math.min(r, s, c), u = p - f, y = u ? (p === r ? (s - c) / u + (s < c ? 6 : 0) : p === s ? (c - r) / u + 2 : (r - s) / u + 4) * 60 : 0, _ = (p + f) / 2, M = u ? u / (1 - Math.abs(2 * _ - 1)) : 0, C = u < 0.1 ? Math.min(M, 0.25) : 1, E = (I) => {
      const B = (D) => (D + y / 30) % 12, W = C * Math.min(I, 1 - I);
      return [0, 8, 4].map((D) => Math.round(255 * (I - W * Math.max(-1, Math.min(B(D) - 3, 9 - B(D), 1)))));
    };
    for (let I = 0.5; a ? I < 0.96 : I > 0.04; I += a ? 0.01 : -0.01) {
      const B = E(I);
      if (ji(B, e) >= 3) return "rgb(" + B.join(",") + ")";
    }
    return a ? "#ffffff" : "#26221e";
  }
  const Rn = (t) => {
    const e = [1, 3, 5].map((a) => parseInt(t.slice(a, a + 2), 16));
    return Math.max(...e) - Math.min(...e) < 26 ? "" : ";--sum-d:" + cn(e, [58, 58, 58], !0) + ";--sum-l:" + cn(e, [230, 230, 230]);
  }, zi = { d: ["#ffb894", "#d2b4ff", "#9dcbff"], l: ["#f0946a", "#b48ae6", "#6fa8e8"] }, Ys = () => [0, 1, 2].map((t) => "--g" + t + "-d:" + zi.d[t] + ";--g" + t + "-l:" + zi.l[t]).join(";"), Zs = '<svg class="tfGradDefs" aria-hidden="true" focusable="false"><defs><linearGradient id="hcClimateGrad" x1="0" y1="0" x2="0" y2="1">' + [0.15, 0.5, 0.85].map((t, e) => '<stop offset="' + t + '" style="stop-color:var(--g' + e + ')"/>').join("") + "</linearGradient></defs></svg>", yo = (t) => {
    const e = t.map((a) => Math.round(a + (255 - a) * ln));
    return "--light-soft:rgb(" + e.join(",") + ");--light-ink:" + cn(t, e);
  }, Ks = (t) => yo(Jr(t)), dn = (t) => {
    const e = Pn(t);
    return e ? ' data-light style="' + yo(e) + '"' : "";
  }, No = (t) => {
    const e = Bn(t);
    return e.length ? e.some((a) => a !== "onoff") : Gt(t).brightness != null;
  }, xo = (t) => [Gt(t).min_color_temp_kelvin || 2e3, Gt(t).max_color_temp_kelvin || 6500], ma = (t) => new Date(t).toLocaleTimeString(void 0, { hour: "2-digit", minute: "2-digit" });
  function Qr(t) {
    const e = Math.max(1, Math.round((Date.now() - t) / 1e3));
    if (e < 10) return "Just now";
    if (e < 60) return e + " seconds ago";
    const a = Math.round(e / 60);
    if (a < 60) return a + (a === 1 ? " minute ago" : " minutes ago");
    const r = Math.round(a / 60);
    if (r < 24) return r + (r === 1 ? " hour ago" : " hours ago");
    const s = Math.round(r / 24);
    return s + (s === 1 ? " day ago" : " days ago");
  }
  const ga = (t) => {
    var e;
    return Gt(t).current_position ?? (((e = k[t]) == null ? void 0 : e.state) === "closed" ? 0 : 100);
  }, Hn = (t) => {
    var e;
    return X("pos", t, ((e = Ro.get(t)) == null ? void 0 : e.pos) ?? ga(t));
  }, On = (t) => {
    var e;
    return X("tilt", t, ((e = Ro.get(t)) == null ? void 0 : e.tilt) ?? Gt(t).current_tilt_position);
  };
  function We(t) {
    var p;
    const e = k[t];
    if (!e) return "Not found";
    if (e.state === "unavailable") return "Unavailable";
    const a = e.attributes, r = t.split(".")[0];
    if (r === "light") {
      if (e.state !== "on") return "Off";
      const f = a.color_temp_kelvin;
      return (No(t) ? eo(e) + "%" : "On") + (a.color_mode === "color_temp" && f ? " · " + Number(f).toLocaleString() + "k" : oo.includes(a.color_mode) ? " · Colour" : "");
    }
    if (r === "climate") return (e.state === "off" ? "Off" : jt(a.hvac_action || e.state)) + " · " + je(a.current_temperature) + " °C now";
    if (r === "cover") {
      const f = ga(t), u = a.current_tilt_position;
      return e.state === "opening" || e.state === "closing" ? jt(e.state) + " - " + f + "%" : (f <= 0 ? "Closed" : f >= 100 ? "Open" : "Partially open") + (u > 0 && u < 100 ? " · tilted" : "");
    }
    if (r === "humidifier") return e.state !== "on" ? "Off" : jt(a.action || "on") + " · " + a.current_humidity + "% now";
    if (r === "vacuum") return jt(e.state) + (e.state === "cleaning" && ((p = a.rooms) != null && p.length) ? " · " + a.rooms.join(", ") : "") + (a.battery_level != null ? " · " + a.battery_level + "%" : "");
    if (r === "media_player") return e.state === "playing" || e.state === "paused" ? (e.state === "paused" ? "Paused · " : "") + (a.media_title || "Playing") : jt(e.state);
    if (r === "alarm_control_panel") return Uu[e.state] || jt(e.state);
    if (r === "lock" || r === "valve") return jt(e.state);
    if (r === "switch") return e.state === "on" ? "On" : "Off";
    if (r === "plant") return e.state === "ok" ? "Healthy" : jt(a.problem);
    if (r === "binary_sensor")
      return a.device_class === "battery" ? e.state === "on" ? "Low" : "Normal" : a.device_class === "problem" ? e.state === "on" ? "Problem" : "OK" : a.device_class === "moisture" ? e.state === "on" ? "Wet" : "Dry" : Ps.includes(a.device_class) ? e.state === "on" ? "Open" : "Closed" : e.state === "on" ? "Detected" : "Clear";
    if (a.rang) return "Rang at " + ma(a.rang);
    const s = i();
    if (s != null && s.formatEntityState && !fo(t))
      try {
        return s.formatEntityState(e);
      } catch {
      }
    const c = Number(e.state);
    if (e.state !== "" && Number.isFinite(c)) {
      const f = Math.abs(c) >= 100 ? 0 : Math.abs(c) >= 10 ? 1 : 2, u = a.unit_of_measurement ? a.unit_of_measurement === "%" ? "%" : " " + a.unit_of_measurement : "";
      return c.toLocaleString(void 0, { maximumFractionDigits: f }) + u + (a.plant_low ? " · Low" : a.plant_high ? " · High" : "");
    }
    return jt(e.state);
  }
  const vr = (t) => t >= 1e3 ? je(t / 1e3, 2) + " kW" : Math.round(t).toLocaleString() + " W", ti = Object.fromEntries(u0.map((t) => [t.id, t])), Gi = {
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
  }, pn = (t) => {
    var r;
    const e = t.entity_id.split(".")[0], a = (r = t.attributes) == null ? void 0 : r.device_class;
    return e === "light" ? "light" : e === "switch" ? "plug" : e === "climate" ? "thermostat" : e === "fan" ? "fan" : e === "cover" ? ["door", "garage", "gate"].includes(a) ? "door" : a === "window" ? "window" : "blinds" : e === "lock" ? "lock" : e === "camera" ? "camera" : e === "media_player" ? a === "tv" ? "tv" : "speaker" : e === "vacuum" ? "vacuum" : e === "alarm_control_panel" ? "alarm" : e === "person" ? "person" : e === "sun" ? "sun" : e === "binary_sensor" ? { door: "door", garage_door: "door", opening: "door", window: "window", motion: "motion", occupancy: "motion", presence: "motion", moisture: "humidity" }[a] || null : e === "sensor" && { temperature: "temperature", humidity: "humidity", moisture: "humidity", power: "energy", energy: "energy", illuminance: "sun" }[a] || null;
  }, $i = (t, e) => {
    var a, r, s, c;
    return e ? Gi[e] || null : !t || (a = t.attributes) != null && a.icon || (c = (s = (r = i()) == null ? void 0 : r.entities) == null ? void 0 : s[t.entity_id]) != null && c.icon ? null : pn(t);
  };
  let Ui = 0;
  function Na(t) {
    var a, r;
    const e = i();
    t.querySelectorAll("[data-icon-for]").forEach((s) => {
      var u;
      const c = k[s.dataset.iconFor], p = s.dataset.iconName || "", f = $i(c, p);
      if (f) {
        (s.dataset.hc !== f || !s.querySelector(":scope>svg.hcGlyph")) && (s.innerHTML = f0(ti[f], 24, "hcg" + ++Ui).replace("<svg ", '<svg class="hcGlyph" '), s.dataset.hc = f);
        return;
      }
      if (s.dataset.hc && (delete s.dataset.hc, s.textContent = ""), customElements.get("ha-state-icon") && c && !p) {
        let y = s.firstElementChild;
        (!y || y.localName !== "ha-state-icon") && (s.textContent = "", y = document.createElement("ha-state-icon"), s.appendChild(y)), y.hass = e, y.stateObj = c;
      } else if (customElements.get("ha-icon")) {
        let y = s.firstElementChild;
        (!y || y.localName !== "ha-icon") && (s.textContent = "", y = document.createElement("ha-icon"), s.appendChild(y)), y.icon = p || ((u = c == null ? void 0 : c.attributes) == null ? void 0 : u.icon) || "mdi:circle-medium";
      } else s.textContent || (s.textContent = (s.dataset.letter || yt(s.dataset.iconFor) || "?").trim().charAt(0).toUpperCase());
    }), (a = t.querySelectorAll) == null || a.call(t, ".tfIcon").forEach(Nn), (r = t.classList) != null && r.contains("tfIcon") && Nn(t), Je();
  }
  const Io = /* @__PURE__ */ new Map();
  function Nn(t) {
    var c, p, f;
    const e = (((c = t.closest("[data-k]")) == null ? void 0 : c.dataset.k) || "") + "|" + (t.dataset.iconFor || ((p = t.querySelector("[data-icon-for]")) == null ? void 0 : p.dataset.iconFor) || t.getAttribute("aria-label") || ""), a = getComputedStyle(t), r = { backgroundColor: a.backgroundColor, color: a.color }, s = Io.get(e);
    Io.set(e, r), !(!s || s.backgroundColor === r.backgroundColor && s.color === r.color || (f = window.matchMedia) != null && f.call(window, "(prefers-reduced-motion: reduce)").matches) && t.animate([s, r], { duration: Fe.warp.cdur, delay: Fe.warp.cdelay, easing: qe[Fe.warp.ease], fill: "backwards" });
  }
  const Fo = "[data-icon-for]>:is(ha-state-icon,ha-icon,svg.hcGlyph),.tfIcon>svg", ei = (t) => {
    const e = [t];
    for (; e.length; ) {
      const a = e.shift();
      if (a.localName === "svg") return a;
      a.shadowRoot && e.push(...a.shadowRoot.children), e.push(...a.children);
    }
    return null;
  };
  function ai(t) {
    var E, I, B, W, D, Q, R;
    const e = t.localName === "svg" ? t : ei(t), a = e ? [...e.querySelectorAll("path,rect,circle,ellipse,polygon,polyline,line")].filter(($) => !$.closest("defs,mask")) : [];
    if (!a.length) return !e;
    const r = (E = t.closest(".tfIcon")) == null ? void 0 : E.offsetWidth;
    if (r === void 0) return !0;
    if (!r) return !1;
    const s = r + "|" + a.map(($) => $.getAttribute("d") || $.localName).join("|");
    if (t.dataset.fitted === s) return !0;
    let c = 1 / 0, p = 1 / 0, f = -1 / 0, u = -1 / 0;
    for (const $ of a) {
      const ot = $.getBBox(), Lt = getComputedStyle($), Ot = Lt.stroke !== "none" ? (parseFloat(Lt.strokeWidth) || 0) / 2 : 0;
      if (!ot.width && !ot.height) continue;
      const Rt = (D = (W = (B = (I = $.transform) == null ? void 0 : I.baseVal) == null ? void 0 : B.consolidate) == null ? void 0 : W.call(B)) == null ? void 0 : D.matrix, ft = Rt ? (() => {
        const _t = [[ot.x, ot.y], [ot.x + ot.width, ot.y], [ot.x, ot.y + ot.height], [ot.x + ot.width, ot.y + ot.height]].map(([me, ke]) => [Rt.a * me + Rt.c * ke + Rt.e, Rt.b * me + Rt.d * ke + Rt.f]), Qt = _t.map((me) => me[0]), le = _t.map((me) => me[1]);
        return { x: Math.min(...Qt), y: Math.min(...le), width: Math.max(...Qt) - Math.min(...Qt), height: Math.max(...le) - Math.min(...le) };
      })() : ot;
      c = Math.min(c, ft.x - Ot), p = Math.min(p, ft.y - Ot), f = Math.max(f, ft.x + ft.width + Ot), u = Math.max(u, ft.y + ft.height + Ot);
    }
    if (!(f > c)) return !1;
    const y = (R = (Q = e.viewBox) == null ? void 0 : Q.baseVal) != null && R.width ? e.viewBox.baseVal : { x: 0, y: 0, width: 24, height: 24 }, _ = r > 40 ? r * (26 / 40) : r - 14, M = _ * y.width / Math.max(f - c, u - p), C = M / y.width;
    return t.localName === "svg" ? (t.style.width = M + "px", t.style.height = M + "px") : t.style.setProperty("--mdc-icon-size", M + "px"), e.style.translate = ((y.x + y.width / 2 - (c + f) / 2) * C).toFixed(2) + "px " + ((y.y + y.height / 2 - (p + u) / 2) * C).toFixed(2) + "px", t.dataset.fitted = s, !0;
  }
  let yr = 0;
  function Yi(t = 0) {
    clearTimeout(yr), [...o.querySelectorAll(Fo)].filter((a) => !ai(a)).length && t < 5 && (yr = setTimeout(() => Yi(t + 1), 300));
  }
  function Je() {
    clearTimeout(yr), yr = setTimeout(() => Yi(), 60);
  }
  const In = (t) => {
    var e, a, r;
    return t.startsWith("light.") && k[t] && !Gt(t).icon && !((r = (a = (e = i()) == null ? void 0 : e.entities) == null ? void 0 : a[t]) != null && r.icon) ? "mdi:lightbulb" : "";
  }, xe = (t, e, a) => (e = e || In(t), ' data-icon-for="' + F(t) + '"' + (e ? ' data-icon-name="' + F(e) + '"' : "") + (a ? ' data-letter="' + F(a) + '"' : "")), Ia = (t) => t.endsWith("_solar_power") ? "mdi:solar-power-variant" : Gt(t).rang ? "mdi:doorbell" : "", Bt = (t, e, a, r) => F([t, e, a, r ? JSON.stringify(r) : ""].join("|")), Fn = (t) => F(JSON.stringify(t));
  function xr(t) {
    const e = F(yt(t) + ", " + We(t));
    return '<div class="activityRow tap" role="button" tabindex="0" data-more="' + F(t) + '" aria-label="' + e + '. More info"><div class="tfIcon" aria-hidden="true"' + xe(t, Ia(t)) + '></div><div><div class="activityRowName">' + F(yt(t)) + '</div><div class="activityRowMeta">' + F(We(t)) + "</div></div></div>";
  }
  const qn = (t, e, a) => '<div class="activityRow" aria-label="' + F(t + ", " + e) + '"><div class="tfIcon" aria-hidden="true"' + xe("", a, t) + '></div><div><div class="activityRowName">' + F(t) + '</div><div class="activityRowMeta">' + F(e) + "</div></div></div>";
  function un(t, e, a, r, s = "", c = null, p = "") {
    return '<section class="card tfCard' + (p ? " " + p : "") + '" data-tf data-k="' + F(t) + '" style="order:' + e + '" aria-label="' + F(a) + '"><div class="activityHeader">' + (c ? '<button class="activityTitle tfTitleBtn" type="button" data-more="' + F(c) + '" aria-label="' + F(a + (k[c] ? ", " + We(c) : "") + ". More info") + '">' + F(a) + "</button>" : '<div class="activityTitle">' + F(a) + "</div>") + '</div><div class="activityRows">' + r.join("") + "</div>" + s + "</section>";
  }
  function oi(t, e) {
    const a = "readings:" + t.id, r = t.readings.map((s) => xr(s));
    return t.power != null && r.push(qn("Power now", vr(t.power), "mdi:flash")), un(a, e, "Readings", r);
  }
  function kr(t, e) {
    var f;
    const a = "energy:" + t.id, [r, s] = [t.solar.find((u) => u.endsWith("_power")), t.solar.find((u) => u.endsWith("_today"))], c = [r, s].filter(Boolean).map((u) => xr(u)), p = Number(((f = k[r]) == null ? void 0 : f.state) || 0) * 1e3;
    return zt.grid && (c.push(xr(zt.grid)), c.push(qn("House use", vr(p + Number(k[zt.grid].state)), "mdi:home-lightning-bolt"))), un(a, e, "Energy", c, '<div class="tfCardGraph"><svg class="tfGraph" data-solar role="img" aria-label="Solar, last 24 hours"></svg></div>');
  }
  const Mr = (t, e) => un("plant:" + t.id, e, yt(t.id), t.readings.map((a) => xr(a)), "", t.id);
  function Fa(t, e, a, r, s, c, p = null) {
    const f = a == null ? null : Math.max(0, Math.min(1, a)), u = f == null ? 0 : Math.round(f * 100);
    return '<div class="tfBar ' + t + '" role="slider" tabindex="0" aria-label="' + F(r) + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + u + '"' + (s ? ' aria-valuetext="' + F(s) + '"' : "") + ' data-drag="' + F(t + "|" + e) + '">' + (p != null ? '<span class="was" aria-hidden="true" style="left:' + p + '%"></span>' : "") + (c ? f == null ? "" : '<b style="left:' + u + '%"></b>' : '<i style="width:' + u + '%"></i>') + "</div>";
  }
  const ni = "homecore-house-last-bright", ko = (() => {
    try {
      return JSON.parse(Ge.get(ni)) || {};
    } catch {
      return {};
    }
  })();
  let ri = 0;
  const Wn = (t, e) => {
    !e || ko[t] === e || (ko[t] = e, clearTimeout(ri), ri = setTimeout(() => Ge.set(ni, JSON.stringify(ko)), 500));
  }, qa = (t, e, a, r) => '<div class="tfStep" role="group" aria-label="' + F(t) + '"><button type="button" data-act="' + a + '" aria-label="Lower ' + F(t.toLowerCase()) + '">' + Eu.down + "</button><output>" + F(e) + '</output><button type="button" data-act="' + r + '" aria-label="Raise ' + F(t.toLowerCase()) + '">' + Eu.up + "</button></div>", Wa = (t, e, a) => '<div class="' + t + '" role="group" aria-label="' + F(e) + '">' + a.filter(Boolean).map((r) => '<button type="button" data-act="' + r.act + '"' + (r.pressed != null ? ' aria-pressed="' + r.pressed + '"' : "") + (r.disabled ? " disabled" : "") + (r.aria ? ' aria-label="' + F(r.aria) + '"' : "") + ">" + (r.html || F(r.label)) + "</button>").join("") + "</div>", no = (t, e) => "width:" + Math.round(Math.max(0, Math.min(1, (t - e * 25) / 25)) * 1e3) / 10 + "%;opacity:" + (0.6 + 0.4 * e / 3).toFixed(2), Va = (t) => "left:calc(4px + " + t / 100 + " * (100% - 8px))", Vn = (t, e) => '<div class="tfBlocks" role="slider" tabindex="0" aria-label="' + F(yt(t)) + ' position" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + Math.round(e) + '" aria-valuetext="' + Math.round(e) + '% open" data-blocks="' + F(t) + '">' + [0, 1, 2, 3].map((a) => '<span><i style="' + no(e, a) + '"></i><b' + (e >= (a + 1) * 25 - 12 ? ' class="lit"' : "") + ">" + (a + 1) * 25 + "<small>%</small></b></span>").join("") + '<output class="tfTip" aria-hidden="true" style="' + Va(e) + '">' + Math.round(e) + "%</output></div>";
  function Zi(t, e) {
    t.querySelectorAll(":scope>span").forEach((r, s) => {
      r.firstElementChild.setAttribute("style", no(e, s)), r.lastElementChild.classList.toggle("lit", e >= (s + 1) * 25 - 12);
    });
    const a = t.querySelector(".tfTip");
    a.setAttribute("style", Va(e)), a.textContent = Math.round(e) + "%", t.setAttribute("aria-valuenow", String(Math.round(e))), t.setAttribute("aria-valuetext", Math.round(e) + "% open");
  }
  const Ki = (t, e) => '<div class="tfTilt" role="slider" tabindex="0" aria-label="' + F(yt(t)) + ' tilt" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + Math.round(e) + '" aria-valuetext="' + Math.round(e) + '% open" data-drag="tilt|' + F(t) + '"><i style="width:calc((100% - 8px) * ' + e / 100 + ')"></i><span' + (e > 8 ? ' class="lit"' : "") + ">Shut</span><span" + (e > 92 ? ' class="lit"' : "") + ">Open</span></div>", hn = (t, e, a) => '<div class="tfSeg tfCoverBtns" role="group" aria-label="' + F(yt(t)) + '">' + [
    ye(t, Ou) && ["open", "Open", "open_cover", e >= 100 && !a],
    ye(t, Iu) && ["stop", "Stop", "stop_cover", !1],
    ye(t, Nu) && ["close", "Close", "close_cover", e <= 0 && !a]
  ].filter(Boolean).map(([r, s, c, p]) => '<button type="button" data-act="' + Bt("cover", c, t) + '" aria-label="' + s + '"' + (p ? " disabled" : "") + ">" + zg[r] + "</button>").join("") + "</div>", ro = (t, e) => '<button class="tfIcon' + (e.art ? " art" : "") + '" type="button" data-act="' + e.button.act + '" aria-label="' + F(e.button.label) + '"' + (e.art ? ' style="background-image:url(&quot;' + F(e.art) + '&quot;)"' : xe(t, e.icon)) + "></button>", Sr = (t) => '<button class="tfName" type="button" data-more="' + F(t) + '" aria-label="' + F(yt(t) + ", " + We(t) + ". More info") + '"><span class="activityRowName">' + F(yt(t)) + '</span><span class="activityRowMeta">' + F(We(t)) + "</span></button>";
  function _r(t, e = !1, a = null) {
    const r = G(t), s = t.startsWith("light.") && zn(t) && !(a && Yn(t) < 3), c = a || (e && t.startsWith("light.") ? ["bright"] : null), p = s ? ['<div class="tfDacPad" data-dac="' + (e ? "more:" : a ? "dash:" : "tile:") + F(t) + '"></div>'] : r.sections.map((f, u) => f && (!c || c.includes((r.parts || [])[u])) ? f : "").filter(Boolean);
    return '<div class="tfAction' + (s ? " tfDac" : "") + (r.on ? " on" : "") + (!s && !p.length ? " tfHeadOnly" : "") + '" data-k="' + F(t) + '"' + (r.tone ? ' data-tone="' + r.tone + '"' : "") + dn(t) + '><div class="tfActionHead">' + ro(t, r) + Sr(t) + "</div>" + p.join("") + "</div>";
  }
  const Mo = "dual-controller-v3", Xs = "https://cdn.jsdelivr.net/gh/mbb365/Dual-Axis-Controller-v4@v9.0.5/dist/dual-axis-controller-v4.js";
  let io = null;
  async function Xi() {
    if (io || customElements.get(Mo)) return;
    io = "loading";
    const t = await Promise.resolve().then(() => Y({ type: "lovelace/resources" })).catch(() => null), e = Array.isArray(t) && t.some((r) => /dual-axis-controller/i.test(r.url || ""));
    if (await Promise.race([customElements.whenDefined(Mo), new Promise((r) => setTimeout(r, e ? 8e3 : 0))]), customElements.get(Mo)) return;
    const a = Object.assign(document.createElement("script"), { src: Xs });
    a.onerror = () => {
      io = "failed", dt();
    }, document.head.appendChild(a);
  }
  const we = /* @__PURE__ */ new Map(), jn = (t) => (Jt.lightStyles[t] || Jt.lights) === "dac", ii = () => Jt.lights === "dac" || Object.values(Jt.lightStyles).includes("dac");
  function zn(t) {
    return jn(t) && !!customElements.get(Mo);
  }
  const Ji = (t) => Jt.lightPads[t] || Jt.dacPad, d = () => {
    const t = i();
    return t && {
      ...t,
      themes: { ...t.themes || {}, darkMode: !h.classList.contains("light") },
      callService: (e, a, r, ...s) => t.callService(e, ...xp(e, a, r), ...s)
    };
  }, g = "ha-card,.hc.hcTile{padding:0!important;border:0!important;border-radius:0!important;background:none!important;box-shadow:none!important}.hcTileHead{display:none!important}.hc--dark{--hc-text:var(--color-text-primary,#f1f1f1)}.halo.is-size-tile .halo__pad-shell{height:var(--tf-dac-pad,198px)!important;transition:height .25s cubic-bezier(.2,.7,.3,1)}.hc.hcTile{max-width:var(--tf-dac-max,280px)!important}", w = (t) => {
    !t.shadowRoot || t.shadowRoot.querySelector("style[data-tf]") || (t.shadowRoot.appendChild(Object.assign(document.createElement("style"), { textContent: g })).dataset.tf = "");
  }, x = /* @__PURE__ */ new Map(), P = new ResizeObserver((t) => t.forEach(({ target: e }) => {
    const a = e.parentElement;
    !a || !e.offsetHeight || (a.style.removeProperty("min-height"), x.set(a.dataset.dac, a.offsetHeight));
  }));
  function V(t) {
    t.querySelectorAll("[data-dac]").forEach((e) => {
      const a = e.dataset.dac;
      let r = we.get(a);
      if (!r) {
        const s = a.slice(a.indexOf(":") + 1);
        r = document.createElement(Mo), r.setConfig({ type: "custom:" + Mo, entity: s, pad: Ji(s), tap_action: { action: "none" } }), we.set(a, r);
      }
      r.hass = d(), r.parentNode !== e && e.replaceChildren(r), !r.offsetHeight && x.has(a) && (e.style.minHeight = x.get(a) + "px"), P.observe(r), w(r);
    });
  }
  function K() {
    const t = d();
    we.forEach((e, a) => {
      e.isConnected ? e.hass = t : we.delete(a);
    });
  }
  customElements.whenDefined(Mo).then(() => {
    m && (O != null && O.querySelector("[data-tf]")) && Xd($a);
  });
  const X = (t, e, a) => Ba.has(t + "|" + e) ? Ba.get(t + "|" + e) : a;
  function G(t) {
    var c, p;
    const e = k[t], a = e.attributes, r = t.split(".")[0], s = (f, u) => ({ act: Bt(f, "toggle", t), label: u });
    if (r === "light") {
      const f = e.state === "on", u = Bn(t), [y, _] = xo(t), M = X("bright", t, eo(e));
      f && Wn(t, eo(e));
      const C = X("ct", t, f && a.color_mode === "color_temp" ? a.color_temp_kelvin : null), E = X("hue", t, f && oo.includes(a.color_mode) && a.hs_color ? a.hs_color[0] : null);
      return { on: f, button: s("light", "Turn " + yt(t) + (f ? " off" : " on")), parts: ["bright", "ct", "hue"], sections: [
        No(t) && Fa("bright", t, M / 100, yt(t) + " brightness", M + "%", !1, f ? null : ko[t] ?? null),
        u.includes("color_temp") && Fa("ct", t, C == null ? null : (C - y) / (_ - y), yt(t) + " warm to cool", C == null ? "" : Math.round(C) + " kelvin", !0),
        u.some((I) => oo.includes(I)) && Fa("hue", t, E == null ? null : E / 360, yt(t) + " colour", "", !0)
      ] };
    }
    if (r === "climate") {
      const f = a.target_temp_step || 0.5, u = Number(a.temperature);
      return { on: e.state !== "off", tone: e.state === "cool" || a.hvac_action === "cooling" ? "cool" : "heat", button: s("climate", "Turn " + yt(t) + (e.state === "off" ? " on" : " off")), parts: ["step", "modes"], sections: [
        Number.isFinite(u) && qa("Target temperature", je(u) + " °C", Bt("climate", "set_temperature", t, { temperature: u - f }), Bt("climate", "set_temperature", t, { temperature: u + f })),
        Wa("tfSeg", "Mode", (a.hvac_modes || []).map((y) => ({ label: jt(y), act: Bt("climate", "set_hvac_mode", t, { hvac_mode: y }), pressed: e.state === y })))
      ] };
    }
    if (r === "cover") {
      const f = e.state === "opening" || e.state === "closing", u = e.state === "closed", y = Hn(t), _ = On(t);
      return { on: !u, tone: "blue", icon: Fu[Cc(e)][u ? 1 : 0], button: s("cover", (u ? "Open " : "Close ") + yt(t)), parts: ["blocks", "tilt", "buttons"], sections: [
        ye(t, Ec) && Vn(t, y),
        _ != null && Ki(t, _),
        hn(t, y, f)
      ] };
    }
    if (r === "humidifier") {
      const f = Number(a.humidity);
      return { on: e.state === "on", tone: "blue", icon: "mdi:air-humidifier", button: s("humidifier", "Turn " + yt(t) + (e.state === "on" ? " off" : " on")), parts: ["step", "modes"], sections: [
        Number.isFinite(f) && qa("Target humidity", f + "%", Bt("humidifier", "set_humidity", t, { humidity: f - 1 }), Bt("humidifier", "set_humidity", t, { humidity: f + 1 })),
        ((c = a.available_modes) == null ? void 0 : c.length) && Wa("tfSeg", "Mode", a.available_modes.map((u) => ({ label: jt(u), act: Bt("humidifier", "set_mode", t, { mode: u }), pressed: a.mode === u })))
      ] };
    }
    if (r === "media_player") {
      const f = e.state === "playing", u = e.state === "off" || e.state === "standby", y = X("vol", t, a.volume_level), _ = u ? { act: Bt("media_player", ye(t, Vg) ? "turn_on" : "toggle", t), label: "Turn " + yt(t) + " on" } : e.state === "playing" || e.state === "paused" ? { act: Bt("media_player", "media_play_pause", t), label: (f ? "Pause " : "Play ") + yt(t) } : { act: Bt("media_player", ye(t, jg) ? "turn_off" : "toggle", t), label: "Turn " + yt(t) + " off" };
      return { on: !u, tone: "blue", art: !u && a.entity_picture ? a.entity_picture : null, button: _, parts: ["playback", "volume"], sections: u ? [] : [
        (ye(t, Pu) || ye(t, Ru) || ye(t, Bu) || ye(t, Hu)) && Wa("tfSeg", "Playback", [
          { html: Ds.prev, aria: "Previous", act: Bt("media_player", "media_previous_track", t), disabled: !ye(t, Pu) },
          { html: f ? Ds.pause : Ds.play, aria: f ? "Pause" : "Play", act: Bt("media_player", "media_play_pause", t), disabled: !(ye(t, Bu) || ye(t, Hu)) },
          { html: Ds.next, aria: "Next", act: Bt("media_player", "media_next_track", t), disabled: !ye(t, Ru) }
        ]),
        ye(t, Wg) && y != null && Fa("vol", t, y, yt(t) + " volume", Math.round(y * 100) + "%")
      ] };
    }
    if (r === "vacuum") {
      const f = e.state === "cleaning", u = a.rooms || [], y = (M) => u.includes(M) ? u.filter((C) => C !== M) : u.concat(M), _ = Bt("vacuum", f ? "pause" : "start", t, fo(t) ? { rooms: u } : null);
      return { on: f || e.state === "returning", tone: "blue", button: { act: _, label: (f ? "Pause " : "Start ") + yt(t) }, parts: ["controls", "rooms"], sections: [
        Wa("tfSeg", yt(t), [
          { label: f ? "Pause" : "Start", act: _ },
          { label: "Dock", act: Bt("vacuum", "return_to_base", t), disabled: e.state === "docked" },
          { label: "Locate", act: Bt("vacuum", "locate", t) }
        ]),
        fo(t) && Wa("tfChips", "Rooms to clean", zt.rooms.filter((M) => M.id !== "balcony").map((M) => ({ label: M.name, act: Bt("vacuum", "set_rooms", t, { rooms: y(M.name) }), pressed: u.includes(M.name) })))
      ] };
    }
    if (r === "lock") {
      const f = e.state === "locked";
      return { on: !f, tone: "heat", button: { act: Bt("lock", f ? "unlock" : "lock", t), label: (f ? "Unlock " : "Lock ") + yt(t) }, parts: ["controls"], sections: [
        Wa("tfSeg", yt(t), [
          { label: "Lock", act: Bt("lock", "lock", t), pressed: f },
          { label: "Unlock", act: Bt("lock", "unlock", t), pressed: e.state === "unlocked" },
          ye(t, Gu) && { label: "Open", act: Bt("lock", "open", t), pressed: e.state === "open" }
        ])
      ] };
    }
    if (r === "alarm_control_panel") {
      const f = e.state === "disarmed";
      return { on: !f, tone: e.state === "triggered" ? "alarm" : "blue", button: { act: Bt("alarm_control_panel", f ? "alarm_arm_away" : "alarm_disarm", t), label: f ? "Arm " + yt(t) + ", away" : "Disarm " + yt(t) }, parts: ["controls"], sections: [
        Wa("tfSeg", yt(t), $u.filter(([, , , u]) => !u || ye(t, u)).map(([u, y, _]) => ({ label: y, act: Bt("alarm_control_panel", _, t), pressed: e.state === u })))
      ] };
    }
    if (r === "valve") {
      const f = e.state === "open";
      return { on: f, tone: "blue", icon: "mdi:sprinkler-variant", button: s("valve", (f ? "Close " : "Open ") + yt(t)), parts: ["controls"], sections: [
        Wa("tfSeg", yt(t), [
          { label: "Open", act: Bt("valve", "open_valve", t), pressed: f },
          { label: "Close", act: Bt("valve", "close_valve", t), pressed: !f }
        ])
      ] };
    }
    if (r === "water_heater") {
      const f = Number(a.temperature), u = a.target_temp_step || 1, y = e.state !== "off";
      return { on: y, tone: "heat", icon: "mdi:water-boiler", button: { act: Bt("water_heater", y ? "turn_off" : "turn_on", t), label: "Turn " + yt(t) + (y ? " off" : " on") }, parts: ["step", "modes"], sections: [
        Number.isFinite(f) && qa("Target temperature", f + " °C", Bt("water_heater", "set_temperature", t, { temperature: f - u }), Bt("water_heater", "set_temperature", t, { temperature: f + u })),
        ((p = a.operation_list) == null ? void 0 : p.length) && Wa("tfSeg", "Mode", a.operation_list.map((_) => ({ label: jt(_), act: Bt("water_heater", "set_operation_mode", t, { operation_mode: _ }), pressed: (a.operation_mode || e.state) === _ })))
      ] };
    }
    if (Li.includes(r)) {
      const f = e.state === "on";
      return { on: f, button: s(r, "Turn " + yt(t) + (f ? " off" : " on")), parts: [], sections: [] };
    }
    return { on: !1, button: { act: "", label: yt(t) }, sections: [] };
  }
  const at = (t) => (Number.isInteger(Number(t)) ? String(Number(t)) : je(t)) + "°";
  function rt(t) {
    var W;
    const e = (D) => t.readings.find((Q) => Gt(Q).device_class === D), a = e("temperature"), r = e("humidity"), s = (D) => {
      var Q;
      return Number((Q = k[D]) == null ? void 0 : Q.state);
    }, c = (D) => t.actions.filter((Q) => D.test(Q)), p = t.lights.filter((D) => {
      var Q;
      return ((Q = k[D]) == null ? void 0 : Q.state) === "on";
    }), f = c(/^cover\./), u = f.filter((D) => {
      var Q;
      return ((Q = k[D]) == null ? void 0 : Q.state) !== "closed";
    }), y = [...new Set(f.map((D) => Cc(k[D])))], _ = c(/^climate\./)[0], M = c(/^humidifier\./)[0], C = c(/^media_player\./), E = C.find((D) => {
      var Q;
      return ((Q = k[D]) == null ? void 0 : Q.state) === "playing";
    }) || C.find((D) => {
      var Q;
      return ((Q = k[D]) == null ? void 0 : Q.state) === "paused";
    }), I = t.plugs.filter((D) => {
      var Q;
      return ((Q = k[D]) == null ? void 0 : Q.state) === "on";
    }), B = [];
    if (a && Number.isFinite(s(a)) && B.push({ key: "temp", id: a, kind: "reading", icon: Do(a), label: "Temperature", value: je(s(a)) + "°" }), r && Number.isFinite(s(r)) && B.push({ key: "hum", id: r, kind: "reading", icon: Do(r), label: "Humidity", value: Math.round(s(r)) + "%" }), t.lights.length && B.push({
      key: "lights",
      kind: "control",
      tone: "light",
      icon: Do("", "mdi:lightbulb"),
      label: "Lights",
      value: p.length ? p.length + " of " + t.lights.length + " on" : "All off",
      short: p.length ? p.length + " on" : "Off",
      on: p.length > 0,
      light: p.length ? Ks(p[0]) : "",
      acts: t.lights.map((D) => ["light", p.length ? "turn_off" : "turn_on", D]),
      aria: (p.length ? "Turn off" : "Turn on") + " the lights in " + t.name
    }), f.length) {
      const D = y.length === 1 ? Gg[y[0]] : "covers", Q = Math.round(f.reduce((R, $) => R + ga($), 0) / f.length);
      B.push({
        key: "covers",
        kind: "control",
        tone: "blue",
        light: u.length ? yo([146, 107, 199]) : "",
        icon: Do("", ((W = Fu[y[0]]) == null ? void 0 : W[u.length ? 0 : 1]) || "mdi:window-shutter"),
        label: jt(D),
        value: Q <= 0 ? "Closed" : Q >= 100 ? "Open" : Q + "% open",
        short: Q <= 0 ? "Closed" : Q + "%",
        on: u.length > 0,
        acts: f.map((R) => ["cover", u.length ? "close_cover" : "open_cover", R]),
        aria: (u.length ? "Close the " : "Open the ") + D + " in " + t.name
      });
    }
    if (_) {
      const D = Gt(_), Q = k[_].state === "off";
      B.push({
        key: "climate",
        kind: "control",
        tone: D.hvac_action === "cooling" ? "cool" : "heat",
        light: Pn(_) ? yo(Pn(_)) : "",
        icon: Do(_),
        label: yt(_),
        value: Q ? "Off" : jt(D.hvac_action || k[_].state) + " · " + at(D.temperature),
        short: Q ? "Off" : at(D.temperature),
        on: !Q,
        acts: [["climate", "toggle", _]],
        aria: "Turn " + yt(_) + (Q ? " on" : " off")
      });
    }
    if (M) {
      const D = k[M].state === "on";
      B.push({
        key: "humidifier",
        kind: "control",
        tone: "blue",
        light: D ? yo([33, 150, 243]) : "",
        icon: Do("", "mdi:air-humidifier"),
        label: yt(M),
        value: D ? "On · " + Gt(M).humidity + "%" : "Off",
        short: D ? Gt(M).humidity + "%" : "Off",
        on: D,
        acts: [["humidifier", "toggle", M]],
        aria: "Turn " + yt(M) + (D ? " off" : " on")
      });
    }
    if (C.length) {
      const D = E || C[0], Q = k[D], R = Q.state === "playing";
      B.push({
        key: "media",
        kind: "control",
        tone: "blue",
        light: Pn(D) ? yo(Pn(D)) : "",
        icon: Do(D),
        label: yt(D),
        value: We(D),
        short: R ? "Playing" : Q.state === "paused" ? "Paused" : jt(Q.state),
        on: R,
        acts: [["media_player", Q.state === "playing" || Q.state === "paused" ? "media_play_pause" : "toggle", D]],
        aria: (R ? "Pause " : "Play ") + yt(D)
      });
    }
    return t.plugs.length && B.push({
      key: "plugs",
      kind: "control",
      tone: "blue",
      light: I.length ? yo([255, 193, 7]) : "",
      icon: Do("", "mdi:power-plug"),
      label: "Plugs",
      value: I.length ? I.length + " of " + t.plugs.length + " on" : "All off",
      short: I.length ? I.length + " on" : "Off",
      on: I.length > 0,
      acts: t.plugs.map((D) => ["switch", I.length ? "turn_off" : "turn_on", D]),
      aria: (I.length ? "Turn off" : "Turn on") + " the plugs in " + t.name
    }), t.alerts.forEach((D) => B.push(Gt(D).device_class === "moisture" ? { key: "alert:" + D, kind: "alert", icon: Do(D), label: "Water leak" } : { key: "note:" + D, kind: "note", icon: Do(D), label: yt(D) + " " + We(D).toLowerCase() })), B;
  }
  const xt = (t, e) => {
    const a = (r) => t.actions.filter((s) => r.test(s));
    return {
      lights: t.lights,
      covers: a(/^cover\./),
      climate: a(/^climate\./).slice(0, 1),
      humidifier: a(/^humidifier\./).slice(0, 1),
      plugs: t.plugs,
      media: (() => {
        const r = a(/^media_player\./);
        return [r.find((s) => {
          var c;
          return ((c = k[s]) == null ? void 0 : c.state) === "playing";
        }) || r.find((s) => {
          var c;
          return ((c = k[s]) == null ? void 0 : c.state) === "paused";
        }) || r[0]].filter(Boolean);
      })()
    }[e] || [];
  };
  function Ft(t, e, a = !1) {
    const r = e.find((f) => f.key === "lights"), s = !!(r != null && r.on), c = "", p = '<span class="tfAreaGlyph"' + xe("area:" + t.id, t.icon || "mdi:texture-box", t.name) + "></span>";
    return a || !r ? '<span class="tfIcon tfAreaIcon' + (s ? " on" : "") + '"' + c + ' aria-hidden="true">' + p + "</span>" : '<button class="tfIcon tfAreaIcon' + (s ? " on" : "") + '" type="button"' + c + ' data-acts="' + Fn(r.acts) + '" aria-label="' + F(r.aria) + '" aria-pressed="' + s + '">' + p + "</button>";
  }
  const Ht = (t) => {
    var a, r, s;
    const e = (s = (r = (a = i()) == null ? void 0 : a.entities) == null ? void 0 : r[t]) == null ? void 0 : s.device_id;
    return e ? "/config/devices/device/" + e : null;
  }, Et = (t, e) => {
    const a = Ht(t), r = yt(t);
    return '<button class="tfRoomReading hcDown" type="button" ' + (a ? 'data-path="' + F(a) + '"' : 'data-more="' + F(t) + '"') + ' title="' + F(r) + ' is unavailable" aria-label="' + F(r + " is unavailable. " + (a ? "Open its device page" : "More info")) + '"><span class="tfRoomBig">' + Pc + "</span>" + (e ? '<span class="tfRoomSub">' + F(e) + "</span>" : "") + "</button>";
  }, $t = (t) => t.readings.find((e) => Gt(e).device_class === "temperature") || [...t.readings, ...t.solar, ...t.openings, ...t.actions, ...t.plugs].find((e) => k[e]) || null, Pt = (t, e) => {
    const a = yt(e);
    return a.toLowerCase().startsWith(t.name.toLowerCase() + " ") ? jt(a.slice(t.name.length + 1)) : a;
  };
  function gt(t) {
    const e = k[t], a = Gt(t), r = t.split(".")[0], s = Number(e.state);
    if (e.state === "unavailable") return { text: "", down: !0 };
    if (r === "sensor" && Number.isFinite(s)) {
      if (a.device_class === "temperature") return { text: at(s) };
      const c = a.unit_of_measurement || "";
      return c === "%" ? { text: Math.round(s) + "%" } : { text: je(s, Number.isInteger(s) ? 0 : 1), unit: c };
    }
    if (r === "climate" && (a.current_temperature ?? a.temperature) != null) return { text: at(a.current_temperature ?? a.temperature) };
    if (r === "light") return { text: e.state !== "on" ? "Off" : No(t) ? eo(e) + "%" : "On" };
    if (r === "cover") {
      const c = ga(t);
      return { text: c <= 0 ? "Closed" : c >= 100 ? "Open" : c + "%" };
    }
    return r === "humidifier" ? { text: e.state === "on" ? a.humidity + "%" : "Off" } : r === "media_player" ? { text: e.state === "playing" ? "Playing" : e.state === "paused" ? "Paused" : jt(e.state) } : { text: We(t) };
  }
  const qt = (t, e, a) => {
    const r = a.find((f) => f.key === "temp"), s = a.find((f) => f.key === "hum"), c = Gt(e), p = k[e].state === "off";
    return e.startsWith("climate.") ? [Pt(t, e), p ? "Off" : jt(c.hvac_action || k[e].state) + (c.temperature != null ? " · " + at(c.temperature) : ""), s && s.value].filter(Boolean).join(" · ") : [!(r && r.id === e) && Pt(t, e), r && r.id !== e && r.value, s && s.id !== e && s.value + (r ? "" : " humidity")].filter(Boolean).join(" · ");
  };
  function Wt(t) {
    const e = t.id === Xt, a = rt(t), r = $t(t), s = r && gt(r), c = [...a.filter((p) => p.kind === "control"), ...a.filter((p) => p.kind !== "control" && p.kind !== "reading")].slice(0, 4);
    return '<article class="hcAreaPanel tfAreaPanel' + (e ? " active" : "") + '" data-area="' + F(t.id) + '" tabindex="0" aria-expanded="' + e + '" aria-label="' + F(t.name) + '"><div class="panelExpanded"' + (e ? "" : " inert") + ">" + $n(t, null, ' data-cols="2" data-rows="' + Yn("areas") + '"') + '</div><div class="panelCollapsed tfACollapsed"><div class="tfACTop">' + Ft(t, a, !0) + '<span class="tfACName">' + F(t.name) + '</span></div><span class="tfACMain">' + (s ? s.down ? Pc : F(s.text + (s.unit ? " " + s.unit : "")) : "") + '</span><span class="tfACTiles" aria-hidden="true">' + c.map((p) => '<span class="tfACTile"><span class="tfIcon' + (p.kind === "alert" ? " alert" : "") + '"' + (p.on && p.light ? ' data-light style="' + p.light + '"' : "") + ">" + p.icon + "</span></span>").join("") + "</span></div></article>";
  }
  let re = [];
  const Tt = (t) => {
    const e = St.areaOrder || [], a = (r) => {
      const s = e.indexOf(r.id);
      return s < 0 ? e.length + t.indexOf(r) : s;
    };
    return [...t].sort((r, s) => a(r) - a(s));
  }, ie = () => {
    var e;
    const t = new Set(((e = St.dash) == null ? void 0 : e.areasOff) || []);
    return Tt(re).filter((a) => !t.has(a.id));
  }, ge = yo([255, 162, 75]), Aa = (t) => {
    const e = t.id === Xt;
    return '<button class="tfIcon tfAreaPick' + (e ? " on" : "") + '" type="button" data-area-pick="' + F(t.id) + '"' + (e ? ' data-light style="' + ge + '"' : "") + ' aria-label="' + F(t.name) + '" aria-pressed="' + e + '"><span class="tfAreaGlyph"' + xe("area:" + t.id, t.icon || "mdi:texture-box", t.name) + "></span></button>";
  }, so = (t) => {
    var r;
    const e = ie();
    e.some((s) => s.id === Xt) || (Xt = ((r = e[0]) == null ? void 0 : r.id) || null);
    const a = e.find((s) => s.id === Xt);
    return '<div class="tfAreas" data-tf data-k="areas" style="order:' + t + '"><section class="hcAreaGallery tfAreaGallery" aria-label="Areas">' + e.map(Wt).join("") + '</section><div class="tfAreaPhone"><div class="tfAreaStage">' + (a ? $n(a, null, ' data-cols="2" data-rows="' + Yn("areas") + '"') : "") + '</div><div class="tfAreaPicks" role="group" aria-label="Areas">' + e.map(Aa).join("") + "</div></div></div>";
  }, fn = (t) => t.startsWith("room:"), Gn = (t) => re.find((e) => "room:" + e.id === t);
  function $n(t, e, a = "") {
    const r = rt(t), s = $t(t), c = s && gt(s), p = s ? qt(t, s, r) : "", f = c ? c.text + (c.unit ? " " + c.unit : "") : "", u = (D) => {
      const Q = xt(t, D.key);
      return Q.length === 1 ? Q[0] : "group:" + t.id + ":" + D.key;
    }, y = r.filter((D) => D.kind === "control").slice(0, 4), _ = (D) => D.on && D.light ? ' data-light style="' + D.light + '"' : "", M = (D) => '<button class="tfIcon' + (D.on ? " on" : "") + '" type="button" data-tone="' + D.tone + '"' + _(D) + ' data-acts="' + Fn(D.acts) + '" aria-label="' + F(D.aria) + '" aria-pressed="' + D.on + '">' + D.icon + "</button>", C = (D) => '<button class="tfIcon' + (D.on ? " on" : "") + '" type="button" data-tone="' + D.tone + '"' + _(D) + ' data-more="' + F(u(D)) + '" aria-label="' + F(t.name + " " + D.label.toLowerCase() + ", " + D.value + ". Open") + '">' + D.icon + "</button>", E = y.map(C), I = y.map((D) => '<div class="tfRoomDev' + (D.on ? " on" : "") + '" data-more="' + F(u(D)) + '">' + (D.acts ? M(D) : C(D)) + '<button class="tfName tfRoomDevName" type="button" data-more="' + F(u(D)) + '" aria-label="' + F(t.name + " " + D.label.toLowerCase() + ", " + D.value + ". Open") + '"><span class="activityRowName">' + F(D.label) + '</span><span class="activityRowMeta">' + F(D.value) + "</span></button></div>"), B = '<span class="tfAreaGlyph"' + xe("area:" + t.id, t.icon || "mdi:texture-box", t.name) + "></span>", W = '<button class="tfIcon tfIconOpen tfRoomIcon" type="button" data-go="' + F(t.id) + '" aria-label="Open ' + F(t.name) + '">' + B + "</button>";
    return '<div class="tfAction tfRoomTile"' + (e ? ' data-k="' + F(e) + '"' : "") + a + ' data-go="' + F(t.id) + '"><div class="tfActionHead">' + W + '<button class="tfName" type="button" data-go="' + F(t.id) + '" aria-label="Open ' + F(t.name) + '"><span class="activityRowName">' + F(t.name) + "</span>" + (f || p || c != null && c.down ? '<span class="activityRowMeta">' + (f || c != null && c.down ? '<span class="tfRoomInline">' + (c != null && c.down ? Pc : F(f)) + (p ? " · " : "") + "</span>" : "") + F(p) + "</span>" : "") + "</button></div>" + // the reading opens its more-info (the thermometer's, say); unavailable, the device's page
    (c != null && c.down ? Et(s, p) : f ? '<button class="tfRoomReading" type="button" data-more="' + F(s) + '" aria-label="' + F(yt(s) + ", " + We(s) + ". More info") + '"><span class="tfRoomBig">' + F(f) + "</span>" + (p ? '<span class="tfRoomSub">' + F(p) + "</span>" : "") + "</button>" : "") + (E.length ? '<div class="tfRoomDevices">' + E.join("") + '</div><div class="tfRoomHeads">' + I.join("") + "</div>" : "") + "</div>";
  }
  const ae = () => [
    { key: "home", name: "Home", ids: zt.homeVacuums },
    ...zt.rooms.map((t) => ({ key: "room:" + t.id, name: t.name, room: t, ids: t.actions }))
  ], ba = (t, e, a) => t + " " + (t === 1 ? e : a), He = () => (St.favourites ?? Tn.favorite_entities ?? []).filter((t) => k[t]);
  function Cr() {
    if (!mr) {
      const e = Object.entries(Dn).sort((r, s) => s[1] - r[1]).map(([r]) => r), a = zt.rooms.flatMap((r) => r.actions);
      mr = [.../* @__PURE__ */ new Set([...Ni, ...e, ...a.filter((r) => G(r).on), ...a])];
    }
    const t = He();
    return mr.filter((e) => k[e] && k[e].state !== "unavailable" && !t.includes(e));
  }
  let Ar = !1;
  const si = 6;
  function Un() {
    if (!Ar || St.favSeeded || !zt.rooms.length || v) return;
    const t = (a) => Object.keys(k).find((r) => fo(r) && a(r)), e = [t((a) => a.startsWith("climate.")), t((a) => a.startsWith("cover.") && /curtain/.test(a)), t((a) => a.startsWith("valve.")), zt.security.locks[0]];
    St = { ...St, favourites: [.../* @__PURE__ */ new Set([...St.favourites ?? Tn.favorite_entities ?? [], ...e.filter(Boolean)])].slice(0, si), favSeeded: !0 }, Oa();
  }
  const Ye = () => St.suggest ?? !Tn.hide_suggested_entities;
  function Nh() {
    const t = new Set(v ? [] : St.favHidden || []), e = He().filter((s) => !t.has(s)), a = Ye() ? Cr().filter((s) => !t.has(s) && il(s)) : [], r = Math.max(si, e.length);
    return [...e, ...a].slice(0, v && !ds() ? r : Math.min(eb, r));
  }
  const Ih = (t) => {
    const e = He().includes(t);
    return '<button class="tfStar" type="button" data-star="' + F(t) + '" aria-pressed="' + e + '" aria-label="Favourite: ' + F(yt(t)) + '">' + Qg(e) + "</button>";
  };
  function Js(t, { area: e = !1, star: a = !1, plain: r = !1, say: s = null, alert: c = !1 } = {}) {
    var I, B, W, D, Q, R;
    const p = r && ((Q = (I = i()) == null ? void 0 : I.devices) == null ? void 0 : Q[(D = (W = (B = i()) == null ? void 0 : B.entities) == null ? void 0 : W[t]) == null ? void 0 : D.device_id]), f = p && (p.name_by_user || p.name) || yt(t), u = t.split(".")[0], y = !r && Vr.includes(u) ? G(t) : null, _ = y ? y.on : ["on", "open", "playing"].includes((R = k[t]) == null ? void 0 : R.state), M = r ? null : y ? y.button : Li.includes(u) ? { act: Bt(u, "toggle", t), label: "Turn " + yt(t) + (_ ? " off" : " on") } : u === "scene" || u === "script" ? { act: Bt(u, "turn_on", t), label: "Run " + yt(t) } : null, C = (s ?? We(t)) + (e && Se.get(t) ? " · " + Se.get(t) : ""), E = (y == null ? void 0 : y.icon) || Ia(t);
    return '<div class="activityRow' + (M ? " tfPlug" : "") + (_ ? " on" : "") + (a ? " tfPick" : "") + (c ? " alert" : "") + '" data-k="' + F((e ? "fav:" : "row:") + t) + '" data-tone="' + (u === "light" ? "light" : (y == null ? void 0 : y.tone) || "blue") + '"' + dn(t) + ">" + (M && !a ? '<button class="tfIcon" type="button" data-act="' + M.act + '" aria-label="' + F(M.label) + '"' + xe(t, E) + "></button>" : '<div class="tfIcon" aria-hidden="true"' + xe(t, E) + "></div>") + '<button class="tfName" type="button" data-more="' + F(t) + '" aria-label="' + F(f + ", " + C + ". More info") + '"><span class="activityRowName">' + F(f) + '</span><span class="activityRowMeta">' + F(C) + "</span></button>" + (a ? Ih(t) : "") + "</div>";
  }
  const li = () => {
    var t;
    return k[(t = St.sources) == null ? void 0 : t.weather] ? St.sources.weather : k["weather.forecast_home"] ? "weather.forecast_home" : Object.keys(k).find((e) => e.startsWith("weather."));
  };
  function Fh() {
    var a;
    const t = (r) => Object.keys(k).filter((s) => s.startsWith("binary_sensor.") && r.includes(Gt(s).device_class));
    return ((a = Ur.alert_entities) != null && a.length ? Ur.alert_entities : [...t(["moisture", "smoke", "gas"]).map((r) => ({ entity: r, severity: "alert" })), ...t(Ps).map((r) => ({ entity: r, severity: "warning" }))]).filter((r) => k[r.entity]).map((r) => ({ ...r, on: ["on", "open", "unlocked", "triggered", "problem"].includes(k[r.entity].state) }));
  }
  function qh() {
    const t = Object.keys(Ai), e = /* @__PURE__ */ new Set(), a = [];
    (Tn.shortcuts || []).forEach((c) => {
      if (c.type === "summary") {
        if (!t.includes(c.key) || e.has(c.key)) return;
        e.add(c.key);
      }
      a.push(c);
    }), t.forEach((c) => {
      e.has(c) || a.push({ type: "summary", key: c });
    });
    const r = Qs().sumOrder || [], s = (c) => c.type === "summary" && r.includes(c.key) ? r.indexOf(c.key) : r.length;
    return r.length ? a.map((c, p) => [c, p]).sort((c, p) => s(c[0]) - s(p[0]) || c[1] - p[1]).map(([c]) => c) : a;
  }
  function Wh() {
    var W;
    const t = ((W = i()) == null ? void 0 : W.entities) || {}, e = (D) => Gt(D).device_class, a = Object.keys(k).filter((D) => D.startsWith("sensor.") && e(D) === "battery" || D.startsWith("binary_sensor.") && ["battery", "problem"].includes(e(D))), r = zt.rooms.flatMap((D) => D.plants.map((Q) => Q.id));
    if (!a.length && !r.length) return null;
    const s = (D) => {
      var R;
      const Q = (R = t[D]) == null ? void 0 : R.device_id;
      return !!Q && Object.keys(k).some(($) => {
        var ot;
        return $.startsWith("binary_sensor.") && ((ot = t[$]) == null ? void 0 : ot.device_id) === Q && e($) === "battery_charging" && k[$].state === "on";
      });
    }, c = (D) => D.startsWith("vacuum.") ? Gt(D).battery_level <= 20 && k[D].state !== "docked" : D.startsWith("binary_sensor.") ? e(D) === "battery" && k[D].state === "on" : parseFloat(k[D].state) <= 20 && !s(D), p = [...a, ...zt.vacuums].filter((D) => k[D] && c(D)), f = [...a.filter((D) => e(D) === "problem" && k[D].state === "on"), ...r.filter((D) => {
      var Q;
      return ((Q = k[D]) == null ? void 0 : Q.state) === "problem";
    })], u = a.filter((D) => k[D].state === "unavailable"), y = [.../* @__PURE__ */ new Set([...p, ...f, ...u])], _ = (D) => {
      const Q = parseFloat(k[D].state);
      return e(D) === "battery" && Number.isFinite(Q) ? Q : 101;
    }, M = [...r, ...zt.vacuums, ...[...a].sort((D, Q) => _(D) - _(Q))].filter((D) => k[D] && !y.includes(D)), C = /* @__PURE__ */ new Map();
    M.forEach((D) => {
      var R;
      const Q = ((R = zt.areaOf) == null ? void 0 : R.call(zt, D)) || "";
      C.set(Q, [...C.get(Q) || [], D]);
    });
    const E = (D) => {
      const Q = zt.rooms.findIndex((R) => R.id === D);
      return D === "" ? 1 / 0 : Q < 0 ? zt.rooms.length : Q;
    }, I = [...C.keys()].sort((D, Q) => E(D) - E(Q)), B = (D) => {
      var Q, R, $, ot;
      return ((Q = zt.rooms.find((Lt) => Lt.id === D)) == null ? void 0 : Q.name) || ((ot = ($ = (R = i()) == null ? void 0 : R.areas) == null ? void 0 : $[D]) == null ? void 0 : ot.name) || D;
    };
    return {
      value: [p.length && ba(p.length, "low battery", "low batteries"), f.length && ba(f.length, "problem", "problems"), u.length && ba(u.length, "unavailable device", "unavailable devices")].filter(Boolean).join(", ") || "All good",
      plain: !0,
      groups: [{ name: "Needs attention", ids: y, alert: !0 }, ...I.map((D) => ({ name: D ? B(D) : I.length > 1 ? "Other devices" : "Devices", ids: C.get(D) }))].filter((D) => D.ids.length)
    };
  }
  const Qs = () => v ? St.home || {} : St, tl = (t) => qu.includes(t) ? (Qs().shownSums || []).includes(t) : !(Qs().hiddenSums || []).includes(t);
  function Vh(t, e, a) {
    const r = t.flatMap((C) => a(C, /^cover\./)), s = r.filter((C) => {
      var E;
      return ["open", "opening"].includes((E = k[C]) == null ? void 0 : E.state);
    }).length, c = Object.keys(k).filter((C) => C.startsWith("person.")), p = c.filter((C) => {
      var E;
      return ((E = k[C]) == null ? void 0 : E.state) === "home";
    }).length, f = zt.security.openings.filter((C) => k[C]), u = f.filter((C) => k[C].state === "on").length, y = Object.keys(k).filter((C) => C.startsWith("binary_sensor.") && Gt(C).device_class === "moisture"), _ = y.filter((C) => k[C].state === "on").length, M = zt.vacuums.filter((C) => k[C]);
    return {
      covers: r.length && { value: s ? s + " open" : "All closed", groups: e((C) => a(C, /^cover\./)) },
      people: c.length && { value: p ? p + " home" : "Nobody home", groups: [{ name: "People", ids: c }] },
      openings: f.length && { value: u ? u + " open" : "All closed", groups: [{ name: "Doors and windows", ids: f }] },
      leaks: y.length && { value: _ ? ba(_, "leak", "leaks") : "All dry", groups: [{ name: "Leak sensors", ids: y }] },
      vacuum: M.length && { value: jt(k[M[0]].state), groups: [{ name: "Vacuum", ids: M }] }
    };
  }
  function Qi(t = !1) {
    var Rt;
    const e = zt.rooms, a = zt.security, r = (ft, _t) => ft.actions.filter((Qt) => _t.test(Qt)), s = (ft) => e.map((_t) => ({ name: _t.name, ids: ft(_t) })).filter((_t) => _t.ids.length), c = e.flatMap((ft) => ft.lights), p = c.filter((ft) => {
      var _t;
      return ((_t = k[ft]) == null ? void 0 : _t.state) === "on";
    }).length, f = e.map((ft) => ft.readings.find((_t) => Gt(_t).device_class === "temperature")).filter(Boolean).map((ft) => Number(k[ft].state)).filter(Number.isFinite), [u, y] = [je(Math.min(...f)), je(Math.max(...f))], _ = e.flatMap((ft) => r(ft, /^media_player\./)), M = _.filter((ft) => {
      var _t;
      return ((_t = k[ft]) == null ? void 0 : _t.state) === "playing";
    }).length, C = Fh(), E = C.filter((ft) => ft.severity === "warning" && ft.on).length, I = a.locks.filter((ft) => {
      var _t;
      return ["unlocked", "jammed", "open"].includes((_t = k[ft]) == null ? void 0 : _t.state);
    }).length, B = a.alarms.filter((ft) => {
      var _t;
      return ((_t = k[ft]) == null ? void 0 : _t.state) === "disarmed";
    }).length, W = E ? ba(E, "warning", "warnings") : null, D = I ? I + " unlocked" : B ? B + " disarmed" : W ? null : "All secure", Q = Wh(), R = e.flatMap((ft) => ft.solar), $ = R.find((ft) => ft.endsWith("_power")), ot = {
      light: c.length && { value: p ? p + " on" : "All off", groups: s((ft) => ft.lights) },
      climate: f.length && { value: u === y ? u + "°" : u + " - " + y + "°", groups: s((ft) => [...ft.readings.filter((_t) => ["temperature", "humidity"].includes(Gt(_t).device_class)), ...r(ft, /^(climate|humidifier)\./)]) },
      security: (a.alarms.length || a.locks.length) && { value: [W, D].filter(Boolean).join(", "), groups: [{ name: "Alarm and locks", ids: [...a.alarms, ...a.locks] }, { name: "Doors and windows", ids: a.openings }].filter((ft) => ft.ids.length) },
      media_players: _.length && { value: M ? M + " playing" : "No media playing", groups: s((ft) => r(ft, /^media_player\./)) },
      maintenance: Q,
      energy: zt.grid && { value: vr(Number(((Rt = k[$]) == null ? void 0 : Rt.state) || 0) * 1e3 + Number(k[zt.grid].state)) + " now", groups: [{ name: "Energy", ids: [...R, zt.grid] }] },
      ...Vh(e, s, r)
    }, Lt = [], Ot = C.filter((ft) => ft.severity !== "warning" && ft.on);
    return Ot.length && Lt.push({ key: "alerts", name: "Alerts", icon: "mdi:alarm-plus", colour: "#f44336", value: ba(Ot.length, "active alert", "active alerts"), groups: [{ name: "Active", ids: Ot.map((ft) => ft.entity) }] }), qh().forEach((ft) => {
      ft.type !== "summary" ? Lt.push({ key: "path:" + ft.path, name: ft.label || ft.path, icon: ft.icon || "mdi:link-variant", colour: "", value: "" }) : !ft.hidden && ot[ft.key] && (t || tl(ft.key)) && Lt.push({ key: ft.key, ...Ai[ft.key], ...ot[ft.key] });
    }), Lt;
  }
  const jh = (t) => '<div class="activityRow tap tfSum" role="button" tabindex="0" data-summary="' + F(t.key) + '" data-k="sum:' + F(t.key) + '" aria-label="' + F(t.name + (t.value ? ", " + t.value : "")) + '"' + (t.key === "alerts" ? ' style="--sum:' + t.colour + ';--sum-ink:#ffffff"' : t.key === "climate" ? ' style="' + Ys() + '"' : t.colour && Rn(t.colour) ? ' style="' + Rn(t.colour).slice(1) + '"' : "") + ">" + (t.key === "climate" ? Zs : "") + '<div class="tfIcon" aria-hidden="true"' + xe(t.id || "", t.icon, t.name) + '></div><div><div class="activityRowName">' + F(t.name) + "</div>" + (t.value ? '<div class="activityRowMeta">' + F(t.value) + "</div>" : "") + "</div></div>";
  function Uc(t) {
    const e = He();
    St = { ...St, favourites: e.includes(t) ? e.filter((a) => a !== t) : [...e, t], favHidden: (St.favHidden || []).filter((a) => a !== t) }, Oa(), Ne();
  }
  function Yc(t) {
    document.querySelector("home-assistant") && (window.history.pushState(null, "", t), window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: !1 } })));
  }
  function Zc(t, e) {
    if (t.startsWith("path:")) {
      Yc(t.slice(5));
      return;
    }
    ms("summary:" + t, e);
  }
  async function zh() {
    const t = (p) => Promise.resolve().then(() => Y(p)).catch(() => null), [e, a, r, s] = await Promise.all([
      t({ type: "frontend/get_user_data", key: Bc }),
      t({ type: "frontend/get_system_data", key: "home" }),
      t({ type: "frontend/get_system_data", key: "security" }),
      t({ type: "usage_prediction/common_control" })
    ]), c = (e == null ? void 0 : e.value) || {};
    St = { favourites: c.favourites ?? null, sources: c.sources, hiddenSums: c.hiddenSums, shownSums: c.shownSums, home: c.home, dash: c.dash, named: c.named, favHidden: c.favHidden, suggest: c.suggest, favSeeded: c.favSeeded, favsTitle: c.favsTitle, areaOrder: c.areaOrder }, Tn = (a == null ? void 0 : a.value) || {}, Ur = (r == null ? void 0 : r.value) || {}, Ni = Array.isArray(s == null ? void 0 : s.entities) ? s.entities : [], mr = null, Object.keys(k).length && Ne(), Gh(), Ar = !0, Un();
  }
  const Kc = "HomeCore";
  async function Gh() {
    var r, s, c;
    const t = location.pathname.split("/")[1], e = St.named || [];
    if (!((s = (r = i()) == null ? void 0 : r.user) != null && s.is_admin) || !t || e.includes(t)) return;
    const a = () => {
      St = { ...St, named: [...e, t] }, Oa();
    };
    try {
      const p = (c = await Y({ type: "lovelace/dashboards/list" })) == null ? void 0 : c.find((y) => y.url_path === t);
      if (!p || p.mode === "yaml") return;
      if (p.title === Kc) {
        a();
        return;
      }
      const f = await Y({ type: "lovelace/config", url_path: t }), u = ((f == null ? void 0 : f.views) || []).flatMap((y) => [...y.cards || [], ...(y.sections || []).flatMap((_) => _.cards || [])]);
      if (!u.length || !u.every((y) => (y == null ? void 0 : y.type) === "custom:homecore-card" && !y.page)) return;
      await Y({ type: "lovelace/dashboards/update", dashboard_id: p.id, title: Kc }), a();
    } catch {
    }
  }
  let ci = null, el = 0, al = !1;
  const Xc = (t) => {
    const e = t.split(".")[0], a = Gt(t).device_class;
    return tb.includes(e) && (e !== "binary_sensor" || Ps.includes(a) || !!Yu[a]);
  }, ol = (t) => t.startsWith("binary_sensor.") ? Yu[Gt(t).device_class] : null;
  async function $h() {
    var t;
    if (!(al || Date.now() - el < 30 * 1e3)) {
      al = !0, el = Date.now();
      try {
        const e = Object.keys(((t = i()) == null ? void 0 : t.states) || {}).filter(Xc), a = e.length ? await Y({ type: "logbook/get_events", start_time: new Date(Date.now() - 24 * 3600 * 1e3).toISOString(), end_time: (/* @__PURE__ */ new Date()).toISOString(), entity_ids: e }) : null;
        ci = Array.isArray(a) ? a.filter((r) => r.entity_id && r.state != null && r.when) : null;
      } catch {
        ci = null;
      }
      al = !1, Ne();
    }
  }
  function Uh() {
    const t = /* @__PURE__ */ new Map(), e = /* @__PURE__ */ new Map(), a = (s) => {
      if (!k[s.entity_id] || !Xc(s.entity_id) || !il(s.entity_id) || ["unavailable", "unknown"].includes(s.state)) return;
      if (ol(s.entity_id)) {
        const p = e.get(s.entity_id);
        s.state === "on" ? (!p || s.when > p.when + 1) && e.set(s.entity_id, { ...s, alarm: !0, cleared: null }) : p && !p.cleared && s.when > p.when && (p.cleared = s.when);
        return;
      }
      const c = t.get(s.entity_id);
      (!c || s.when > c.when + 1) && t.set(s.entity_id, s);
    };
    [...ci || []].sort((s, c) => s.when - c.when).forEach(a);
    const r = ci ? el / 1e3 - 5 : 0;
    return Object.keys(k).forEach((s) => {
      var f;
      const c = k[s], p = c.last_changed ? Date.parse(c.last_changed) / 1e3 : 0;
      p > r && a({ entity_id: s, state: c.state, when: p, context_user_id: (f = c.context) == null ? void 0 : f.user_id });
    }), [...t.values(), ...e.values()].sort((s, c) => c.when - s.when).slice(0, ab);
  }
  function Yh(t) {
    var r;
    const e = t.context_user_id && Object.keys(k).find((s) => s.startsWith("person.") && Gt(s).user_id === t.context_user_id);
    if (e) return yt(e);
    const a = (r = i()) == null ? void 0 : r.user;
    return a && t.context_user_id === a.id ? a.name : ["automation", "script"].includes(t.context_domain) || t.context_event_type === "automation_triggered" ? t.context_name || "Home Assistant" : "";
  }
  function Zh(t) {
    const e = t.entity_id.split(".")[0], a = String(t.state);
    return e === "lock" ? { locked: "locked", unlocked: "unlocked", open: "opened", jammed: "jammed", locking: "locking", unlocking: "unlocking" }[a] || jt(a).toLowerCase() : e === "cover" || e === "valve" ? { open: "opened", closed: "closed", opening: "opening", closing: "closing" }[a] || jt(a).toLowerCase() : e === "binary_sensor" ? a === "on" ? "opened" : "closed" : e === "climate" ? a === "off" ? "turned off" : "set to " + jt(a).toLowerCase() : e === "media_player" ? { playing: "started playing", paused: "paused", idle: "stopped", off: "turned off", standby: "turned off", on: "turned on" }[a] || jt(a).toLowerCase() : e === "alarm_control_panel" ? (Uu[a] || jt(a)).toLowerCase() : e === "vacuum" ? { cleaning: "started cleaning", docked: "docked", returning: "went home", paused: "paused", idle: "stopped" }[a] || jt(a).toLowerCase() : a === "on" ? "turned on" : a === "off" ? "turned off" : jt(a).toLowerCase();
  }
  function Kh(t) {
    const e = t.entity_id, a = t.alarm && ol(e), r = yt(e) + " " + (a ? a[0] : Zh(t)), s = a ? ma(t.when * 1e3) + (t.cleared ? " · " + a[1] + " since " + ma(t.cleared * 1e3) : "") : [Yh(t), ma(t.when * 1e3)].filter(Boolean).join(" · ");
    return '<div class="activityRow' + (a ? " alert" : "") + '"><div class="tfIcon' + (a ? " alert" : "") + '" aria-hidden="true"' + xe(e, Ia(e)) + '></div><button class="tfName" type="button" data-more="' + F(e) + '" data-at="' + Math.round(t.when * 1e3) + '" aria-label="' + F(r + ", " + s + ". More info") + '"><span class="activityRowName">' + F(r) + '</span><span class="activityRowMeta">' + F(s) + "</span></button></div>";
  }
  let lo = null, Jc = 0;
  const Xh = [["electricity", "Electricity", 4.3, "kWh"], ["solar", "Solar", 2.3, "kWh"], ["gas", "Gas", 0.21, "m³"], ["water", "Water", 0.2, "m³"]];
  async function Qc() {
    var e;
    if (Date.now() - Jc < 5 * 60 * 1e3) return;
    Jc = Date.now();
    const t = [];
    try {
      const a = ((e = await Y({ type: "energy/get_prefs" })) == null ? void 0 : e.energy_sources) || [], r = (s) => a.filter((c) => c.type === s).flatMap((c) => s === "grid" ? (c.flow_from || []).map((p) => p.stat_energy_from) : [c.stat_energy_from]).filter(Boolean);
      for (const [s, c, p] of [["electricity", "Electricity", r("grid")], ["solar", "Solar", r("solar")], ["gas", "Gas", r("gas")], ["water", "Water", r("water")]]) {
        if (!p.length) continue;
        const f = await Promise.all(p.map((u) => Promise.resolve(Y({ type: "recorder/statistic_during_period", statistic_id: u, calendar: { period: "day" }, types: ["change"] })).then((y) => Number(y == null ? void 0 : y.change) || 0, () => 0)));
        t.push({ key: s, name: c, id: p[0], ids: p, value: f.reduce((u, y) => u + y, 0), unit: Gt(p[0]).unit_of_measurement || (s === "gas" || s === "water" ? "m³" : "kWh") });
      }
    } catch {
    }
    lo = t, Ne();
  }
  let Lr = null, td = [];
  function nl() {
    var c;
    const t = td = lo != null && lo.length ? lo : Xh.map(([p, f, u, y]) => {
      if (p === "solar") {
        const M = Object.keys(k).find((C) => C.endsWith("_solar_today") && !C.includes("made_up_energy"));
        M && Number.isFinite(Number(k[M].state)) && (u = Number(k[M].state));
      }
      const _ = "sensor.made_up_energy_" + p;
      return k[_] = { entity_id: _, state: String(u), last_changed: (/* @__PURE__ */ new Date()).toISOString(), attributes: { friendly_name: f + " today", unit_of_measurement: y, state_class: "total_increasing" } }, { key: p, name: f, id: _, value: u, unit: y };
    });
    Ln.clear(), t.some((p) => p.id === Lr) || (Lr = t[0].id);
    const e = t.map((p) => {
      const f = Number(p.value).toLocaleString(void 0, { maximumFractionDigits: p.value < 10 ? 2 : 1 }) + " " + p.unit, u = ob[p.key], y = p.id === Lr;
      return Ln.set(p.id, { name: p.name, text: f, icon: u }), '<div class="activityRow tap' + (y ? " picked" : "") + '" role="button" tabindex="0" data-energy-pick="' + F(p.id) + '" aria-pressed="' + y + '" aria-label="' + F(p.name + ", " + f) + '. Show its day in the graph"><div class="tfIcon" aria-hidden="true"' + xe("", u, p.name) + '></div><div><div class="activityRowName">' + F(p.name) + '</div><div class="activityRowMeta">' + F(f) + "</div></div></div>";
    }), a = t.find((p) => p.id === Lr), r = (((c = pe().opts.energy) == null ? void 0 : c.graph) || "above") === "below", s = '<div class="tfCardGraph tfDashGraph"><svg class="tfGraph" data-graph="' + F(a.id) + '" role="img" aria-label="' + F(a.name) + ', last 24 hours"></svg></div>';
    return un("dash:energy", 0, "Energy today", e, s, Qi().some((p) => p.key === "energy") ? "summary:energy" : null, "tfDashCard tfDash-energy" + (r ? "" : " graphAbove"));
  }
  function ed(t) {
    const e = O.querySelector(".tfDash-energy"), a = e == null ? void 0 : e.querySelector(".tfDashGraph svg");
    !a || t === Lr || (Lr = t, e.querySelectorAll("[data-energy-pick]").forEach((r) => {
      const s = r.dataset.energyPick === t;
      r.classList.toggle("picked", s), r.setAttribute("aria-pressed", String(s));
    }), a.dataset.graph = t, a.dataset.drawn = "", _a.set("dash:energy", nl()), Gd(!0));
  }
  const ad = {
    electricity: [15, 12, 10, 10, 10, 12, 25, 45, 40, 30, 25, 30, 35, 30, 25, 25, 35, 60, 80, 70, 55, 45, 30, 20],
    gas: [2, 2, 2, 2, 3, 8, 18, 20, 12, 6, 4, 4, 4, 4, 4, 5, 8, 14, 16, 14, 10, 6, 3, 2],
    water: [0, 0, 0, 0, 0, 2, 12, 18, 8, 4, 3, 4, 6, 3, 2, 3, 4, 6, 10, 8, 5, 5, 3, 1]
  }, od = /* @__PURE__ */ new Map();
  async function Jh(t) {
    const e = /* @__PURE__ */ new Date(), a = new Date(e).setHours(0, 0, 0, 0), r = e.getHours(), s = e.getMinutes() / 60, c = Array.from({ length: 24 }, (f, u) => u <= r ? 0 : null);
    if (!t.ids) {
      const f = ad[t.key] || ad.electricity, u = f.map((_, M) => M < r ? _ : M === r ? _ * s : 0), y = u.reduce((_, M) => _ + M, 0) || 1;
      return c.map((_, M) => _ == null ? null : t.value * u[M] / y);
    }
    const p = od.get(t.id);
    if (p && p.day === a && Date.now() - p.at < 5 * 60 * 1e3) return p.hours;
    try {
      const f = await Y({ type: "recorder/statistics_during_period", start_time: new Date(a).toISOString(), end_time: e.toISOString(), statistic_ids: t.ids, period: "hour", types: ["change"] });
      t.ids.forEach((_) => ((f == null ? void 0 : f[_]) || []).forEach((M) => {
        const C = typeof M.start == "number" ? M.start : Date.parse(M.start), E = new Date(C).getHours();
        C >= a && E < r && (c[E] += Number(M.change) || 0);
      }));
      const u = new Date(e).setMinutes(0, 0, 0), y = await Promise.all(t.ids.map((_) => Promise.resolve(Y({ type: "recorder/statistic_during_period", statistic_id: _, fixed_period: { start_time: new Date(u).toISOString(), end_time: e.toISOString() }, types: ["change"] })).then((M) => Number(M == null ? void 0 : M.change) || 0, () => 0)));
      c[r] = y.reduce((_, M) => _ + M, 0);
    } catch {
    }
    return od.set(t.id, { at: Date.now(), day: a, hours: c }), c;
  }
  async function Qh(t, e) {
    const a = await Jh(e);
    if (!t.isConnected) return;
    const r = Math.max(120, t.clientWidth || 260), s = Math.max(60, t.clientHeight || 130), c = 18, p = s - 18, f = r / 24, u = f * 0.72, y = (/* @__PURE__ */ new Date()).getHours(), _ = a.map((W) => W ?? 0), M = Math.max(0, ..._), C = (W) => p - (M > 0 ? W / M * (p - c) : 0), E = (W) => W.toLocaleString(void 0, { maximumFractionDigits: W < 10 ? 2 : 1 }) + " " + e.unit, I = (W) => String(W).padStart(2, "0") + ":00", B = M > 0 ? _.indexOf(M) : -1;
    t.setAttribute("viewBox", "0 0 " + r + " " + s), t.setAttribute("aria-label", e.name + " today by the hour: " + E(e.value) + (B >= 0 ? ", most " + E(M) + " at " + I(B) : "")), t.innerHTML = [c, (c + p) / 2, p].map((W) => '<line x1="0" x2="' + r + '" y1="' + W + '" y2="' + W + '" stroke="var(--line)" stroke-width="1"/>').join("") + a.map((W, D) => W > 0 ? '<rect x="' + (D * f + (f - u) / 2).toFixed(1) + '" y="' + C(W).toFixed(1) + '" width="' + u.toFixed(1) + '" height="' + (p - C(W)).toFixed(1) + '" rx="2" fill="' + (D === y ? "var(--primary)" : "var(--text)") + '"' + (D === y ? "" : ' fill-opacity=".5"') + "/>" : "").join("") + [0, 6, 12, 18].map((W) => '<text x="' + (W * f).toFixed(1) + '" y="' + (s - 3) + '">' + String(W).padStart(2, "0") + "</text>").join("") + (B >= 0 ? '<text x="0" y="11">Most: ' + F(E(M)) + " at " + I(B) + "</text>" : "");
  }
  function tf(t) {
    var e;
    (e = window.matchMedia) != null && e.call(window, "(prefers-reduced-motion: reduce)").matches || t.querySelectorAll("rect").forEach((a, r) => a.animate([{ transform: "scaleY(0)" }, { transform: "scaleY(1)" }], { duration: 500, delay: r * 18, easing: "cubic-bezier(.2,.7,.3,1)", fill: "backwards" }));
  }
  function nd(t) {
    var r;
    if ((r = window.matchMedia) != null && r.call(window, "(prefers-reduced-motion: reduce)").matches) return;
    const [e, a] = t.querySelectorAll("path");
    mh(t, a, [e].filter(Boolean));
  }
  let ts = null, rl = 0;
  const il = (t) => !t.startsWith("light.") || nb.includes((Se.get(t) || "").toLowerCase()), sl = () => Math.max(2, gn((O == null ? void 0 : O.clientWidth) || 0).n), rd = (t) => {
    const e = G(t);
    return e.sections.map((a, r) => a && (e.parts || [])[r]).filter(Boolean);
  }, ef = (t) => rd(t).slice(0, Yn(t) - 1);
  function id(t) {
    const e = pe().tiles;
    if (e) return e.filter((r) => k[r] || Gn(r));
    if (!ts) {
      const r = (s) => {
        var c;
        return (((c = k[s]) == null ? void 0 : c.state) === "on" ? 1e6 : 0) + (Dn[s] || 0);
      };
      ts = {
        lights: zt.rooms.flatMap((s) => s.lights).filter((s) => {
          var c;
          return il(s) && ((c = k[s]) == null ? void 0 : c.state) !== "unavailable";
        }).sort((s, c) => r(c) - r(s) || yt(s).localeCompare(yt(c))),
        climates: zt.rooms.flatMap((s) => s.actions.filter((c) => c.startsWith("climate.")))
      };
    }
    const a = ts.climates.filter((r) => k[r]).slice(0, t > 3 ? 2 : 1);
    return [...ts.lights.filter((r) => k[r]).slice(0, Math.max(0, t - a.length)), ...a];
  }
  const ll = () => {
    var t;
    return ((t = St.home) == null ? void 0 : t.welcome) ?? !0;
  }, af = () => {
    var e, a;
    const t = (e = i()) == null ? void 0 : e.user;
    return (t == null ? void 0 : t.name) || ((a = Object.values(k).find((r) => {
      var s;
      return r.entity_id.startsWith("person.") && (t == null ? void 0 : t.id) && ((s = r.attributes) == null ? void 0 : s.user_id) === t.id;
    })) == null ? void 0 : a.attributes.friendly_name) || "";
  }, sd = () => {
    var a, r;
    const t = /* @__PURE__ */ new Date(), e = ((r = (a = i()) == null ? void 0 : a.locale) == null ? void 0 : r.language) || void 0;
    return t.toLocaleTimeString(e, { hour: "2-digit", minute: "2-digit" }) + "  " + t.toLocaleDateString(e, { weekday: "long", day: "numeric", month: "long" });
  };
  setInterval(() => {
    O == null || O.querySelectorAll("[data-wx-clock]").forEach((t) => {
      const e = sd();
      t.textContent !== e && (t.textContent = e);
    });
  }, 1e4);
  const of = {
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
  function nf() {
    var p, f;
    const t = li(), e = t && k[t];
    if (!e) return "";
    const a = (p = e.attributes) == null ? void 0 : p.temperature, r = ((f = e.attributes) == null ? void 0 : f.temperature_unit) || "", s = lh(e.state, !1, e.state === "clear-night", "homewx");
    return '<span class="hcHomeWx"><button class="hcHomeWxIcon" type="button" data-hc-home-wx aria-label="Open the Weather page" title="Weather"><span class="wbWx ' + ("wb" + s.k[0].toUpperCase() + s.k.slice(1) + (s.night ? " wbNight" : "")) + '" aria-hidden="true">' + s.svg + '</span></button><span class="hcHomeWxWords">' + F(of[e.state] || e.state) + "</span>" + (a != null ? '<span class="hcHomeWxTemp">' + F(Math.round(a) + r) + "</span>" : "") + "</span>";
  }
  function ld() {
    const t = O == null ? void 0 : O.querySelector(".tfDashTitle"), e = O == null ? void 0 : O.querySelector(".tfDashBarRow > *");
    if (!v || !t || !e) return;
    t.style.setProperty("--sums-end", Math.max(0, Math.round(t.getBoundingClientRect().right - e.getBoundingClientRect().right)) + "px");
    const a = t.querySelector(".hcHomeClock");
    a && t.style.setProperty("--wx-above", Math.round(t.getBoundingClientRect().bottom - a.getBoundingClientRect().top + 8) + "px");
  }
  const rf = () => {
    const t = (/* @__PURE__ */ new Date()).getHours(), e = af();
    return (t >= 5 && t < 12 ? "Good morning" : t >= 12 && t < 18 ? "Good afternoon" : "Good evening") + (e ? ", " + e : "");
  }, cd = (t, e, a, r) => (s) => '<section class="card tfCard tfDashCard ' + t + '" data-tf data-k="' + e + '" aria-label="' + a + '">' + (r ? '<div class="activityHeader">' + (e === "favs" ? '<button class="activityTitle tfTitleBtn" type="button" data-more="favourites" aria-label="Favourites. More info">' + a + "</button>" : '<div class="activityTitle">' + a + "</div>") + "</div>" : "") + '<div class="activityRows">' + s + "</div></section>";
  function sf(t, e) {
    var p, f;
    t.dash = !0;
    const a = F(((f = (p = i()) == null ? void 0 : p.config) == null ? void 0 : f.location_name) || "Home");
    t.push({ key: "dash:title", html: '<h1 class="settingsTitle tfDashTitle" data-tf data-k="dash:title">' + ((v ? ll() : pe().welcome) ? '<span class="tfGreeting">' + F(rf()) + "</span>" : "") + (v ? '<span class="hcTitleLine"><span>' + a + '</span><span class="hcHomeClock" data-wx-clock>' + F(sd()) + "</span></span>" + nf() : a) + "</h1>" }), e.length && t.push({ key: "sums", wrap: (u) => '<div class="tfDashBarRow" data-tf data-k="sums">' + cd("tfDash-bar", "sums-bar", "Summaries", !1)(u).replace(" data-tf", "") + "</div>", tiles: e.map((u) => ({ key: "sum:" + u.key, html: jh(u) })) }), !v && ie().length && t.push({ key: "areas", html: so(0) });
    const r = Nh();
    if (r.length && t.push({ key: "favs", wrap: cd("tfDash-favs", "favs", "Favourites", as()), tiles: r.map((u) => ({ key: "fav:" + u, html: Js(u, { area: !0 }) })) }), v)
      return Qc(), Md() && t.push({ key: "dash:energy", html: nl() }), rl = sl(), id(0).forEach((u) => t.push({
        key: "dash:tile:" + u,
        wrap: (y) => '<div class="tfDashTiles" data-tf data-k="dash:tile:' + F(u) + '">' + y + "</div>",
        tiles: [{ key: u, html: $n(Gn(u), u) }]
      })), t;
    const s = Uh();
    t.push({ key: "dash:act", html: un("dash:act", 0, "Activity", s.length ? s.map(Kh) : ['<p class="tfDashNone">Nothing has changed in the last day.</p>'], "", null, "tfDashCard tfDash-act") }), t.push({ key: "dash:energy", html: nl() });
    const c = sl();
    return rl = c, id(c >= 3 ? c : c * 2).forEach((u) => t.push({
      key: "dash:tile:" + u,
      wrap: (y) => '<div class="tfDashTiles" data-tf data-k="dash:tile:' + F(u) + '">' + y + "</div>",
      tiles: [{ key: u, html: fn(u) ? $n(Gn(u), u) : _r(u, !1, ef(u)) }]
    })), $h(), Qc(), t;
  }
  const di = 252, fe = 16, lf = 200, cf = Math.round(di * 1.25), df = 60, ja = df + fe, pf = 3, dd = {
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
  }, uf = ["wx", "favs", "act", "energy", "avg"], pd = ["XS", "S", "M", "L", "XL"], ud = pd.length, hf = ["Narrow", "Wide", "Really wide"], ff = { wx: 5, areas: 5, favs: 5, act: 5, energy: 4, avg: 4, aq: 4, pollen: 4, radar: 4, hourly: 4, sun: 4, moon: 4, uv: 4, humidity: 4, pressure: 4, wind: 4, visibility: 4 }, hd = (t) => !t.includes(".") || !k[t] || t.startsWith("light.") && jn(t) ? ud : Math.min(ud, rd(t).length + 1), Yn = (t) => {
    const e = pe().opts[t] || {}, a = hd(t), r = Number(e.h) || (e.tall ? 5 : ff[t] || fd);
    return Math.max(1, Math.min(a, r));
  }, fd = 2, mf = 90, md = 60, za = (t) => {
    var e;
    return dd[t] || (t.startsWith("room:") ? ((e = re.find((a) => "room:" + a.id === t)) == null ? void 0 : e.name) || "Area" : yt(t));
  }, gf = 128;
  let wa = !1, oe = null, la = null, cl = !1, Zn = /* @__PURE__ */ new Map(), es = 0, mn = 0;
  const qo = ["title", "sums"], gn = (t) => {
    const e = Math.max(1, Math.floor((t + fe) / (lf + fe)));
    return { n: e, w: Math.max(1, Math.min(cf, Math.floor((t - (e - 1) * fe) / e))) };
  }, dl = () => Tt(re), bf = () => {
    var e;
    const t = new Set(((e = St.home) == null ? void 0 : e.areasOff) || []);
    return dl().filter((a) => !t.has(a.id)).map((a) => "room:" + a.id);
  };
  function wf() {
    const t = bf();
    return {
      cells: {},
      spans: { favs: 2 },
      hidden: Object.keys(dd).filter((e) => {
        var a, r;
        return !["title", ...((a = St.home) == null ? void 0 : a.sums) === !1 ? [] : ["sums"], ...((r = St.home) == null ? void 0 : r.favs) === !1 ? [] : ["favs"], ...Mf() ? ["wx"] : [], ...Md() ? ["energy"] : []].includes(e);
      }),
      opts: { favs: { h: 5 }, ...Object.fromEntries(t.map((e) => [e, { h: 5 }])) },
      tiles: t,
      known: sn,
      areasOff: []
    };
  }
  const pe = () => v ? wf() : pl(), pl = () => {
    let t = { cells: {}, spans: {}, hidden: [], opts: {}, ...St.dash || {} };
    t.sumsOff && (t = { ...t, hidden: [...t.hidden, "sums"] });
    const e = sn.filter((a) => !(t.known || []).includes(a) && !t.hidden.includes(a));
    return e.length ? { ...t, hidden: [...t.hidden, ...e] } : t;
  };
  function Kn(t) {
    v || (St = { ...St, dash: { ...t, known: sn } }, Oa());
  }
  function Xn() {
    const t = (e) => O.querySelector(e);
    return [
      ["title", t(".tfDashTitle"), "full"],
      ["sums", t(".tfDashBarRow"), "full"],
      ["wx", vo.wx, 2],
      ["areas", t(".tfAreas"), "areas"],
      ["favs", t(".tfDash-favs"), 2],
      ["act", t(".tfDash-act"), 2],
      ["energy", t(".tfDash-energy"), 2],
      ["avg", vo.avg, 2],
      ...sn.map((e) => [e, vo[e], zs[e] || 1]),
      ...[...O.querySelectorAll(".tfDashTiles > [data-k]")].map((e) => [e.dataset.k, e, 1, !0])
    ].filter(([, e]) => e == null ? void 0 : e.isConnected).map(([e, a, r, s = !1]) => ({ key: e, el: a, span: r, tile: s }));
  }
  const gd = (t, e, a) => {
    var r;
    if (t.span === "full") return e;
    if (t.span === "areas") {
      const s = 2 * a + fe;
      t.el.style.setProperty("--area-open", s + "px");
      const c = Math.ceil((s + Math.max(0, ie().length - 1) * (gf + fe) + fe) / (a + fe));
      return Math.max(Math.min(e, 2), Math.min(c, e - (((r = pe().cells.areas) == null ? void 0 : r.col) || 0)));
    }
    return Math.min(e, pe().spans[t.key] ?? t.span);
  }, bd = (t) => Yn(t.key), wd = window.matchMedia("(max-width: 620px)"), vf = (t) => {
    const e = (t - 32 - 56) / 8, a = Math.ceil(ie().length / 8);
    return Math.max(1, Math.ceil((t * 982 / 1325 + 14 + a * e + (a - 1) * 8 + fe) / ja));
  };
  function vd(t, e, a = null) {
    const r = pe().cells, s = t.every((f) => !r[f.key] || r[f.key].col + f.cols <= e), c = (f) => r[f.key] || { row: 1e9, col: 0 };
    return (() => {
      const f = /* @__PURE__ */ new Set(), u = /* @__PURE__ */ new Map(), y = (B, W, D, Q) => {
        for (let R = W; R < W + Q; R++) for (let $ = B; $ < B + D; $++) if (f.has($ + "," + R)) return !1;
        return !0;
      }, _ = (B, W, D) => {
        for (let Q = D; Q < D + B.rows; Q++) for (let R = W; R < W + B.cols; R++) f.add(R + "," + Q);
        u.set(B.key, { col: W, row: D, cols: B.cols, rows: B.rows });
      }, M = (B, W, D) => {
        for (W = Math.max(0, Math.min(e - B.cols, W)), D = Math.max(0, D); !y(W, D, B.cols, B.rows); ) D++;
        _(B, W, D);
      }, C = (B) => {
        for (let W = 0; ; W++) for (let D = 0; D <= e - B.cols; D++) if (y(D, W, B.cols, B.rows)) {
          _(B, D, W);
          return;
        }
      };
      a && M(a, oe.col, oe.row);
      const E = t.filter((B) => B !== a), I = (B, W) => c(B).row - c(W).row || c(B).col - c(W).col;
      return s ? (E.filter((B) => r[B.key]).sort(I).forEach((B) => M(B, r[B.key].col, r[B.key].row)), E.filter((B) => !r[B.key]).forEach(C), u) : ([...E].sort(I).forEach(C), u);
    })();
  }
  function yf(t, e) {
    const a = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Map(), s = (c, p, f) => {
      for (let u = p; u < p + f.rows; u++) for (let y = c; y < c + f.cols; y++) if (a.has(y + "," + u)) return !1;
      return !0;
    };
    return t.forEach((c) => {
      for (let p = 0; ; p++) {
        let f = 0;
        for (; f <= e - c.cols && !s(f, p, c); ) f++;
        if (!(f > e - c.cols)) {
          for (let u = p; u < p + c.rows; u++) for (let y = f; y < f + c.cols; y++) a.add(y + "," + u);
          r.set(c.key, { col: f, row: p, cols: c.cols, rows: c.rows });
          return;
        }
      }
    }), r;
  }
  function ul() {
    const t = pe(), e = new Set(t.hidden), a = Xn().filter((p) => !qo.includes(p.key));
    let r = Zn;
    if (!r.size) {
      const p = t.pegs || 4, f = a.filter((u) => !e.has(u.key));
      f.forEach((u) => {
        u.cols = gd(u, p, di), u.rows = bd(u) ?? fd;
      }), r = vd(f, p);
    }
    const s = (p) => !e.has(p.key) && r.get(p.key) || { row: 1e9, col: 0 };
    a.sort((p, f) => s(p).row - s(f).row || s(p).col - s(f).col);
    const c = (t.phone || []).map((p) => a.find((f) => f.key === p && !e.has(p))).filter(Boolean);
    return [...c, ...a.filter((p) => !c.includes(p))];
  }
  const xf = () => {
    const t = ul();
    t.forEach((e, a) => e.el.style.setProperty("--o", String(3 + a))), hl([...Xn().filter((e) => qo.includes(e.key)), ...t].map((e) => e.el));
  };
  function hl(t) {
    if (oe) return;
    const e = o.activeElement;
    let a = null;
    for (const r of new Set(t.map((s) => {
      for (; s && s.parentElement !== O; ) s = s.parentElement;
      return s;
    }).filter(Boolean))) {
      const s = a ? a.nextSibling : O.querySelector(":scope > [data-tf]");
      if (r !== s)
        try {
          O.moveBefore ? O.moveBefore(r, s) : O.insertBefore(r, s);
        } catch {
          O.insertBefore(r, s);
        }
      a = r;
    }
    e && e !== o.activeElement && e.isConnected && e.focus({ preventScroll: !0 });
  }
  const Tr = (t, e) => Kn({ ...t, cells: e, pegs: gn(O.clientWidth).n });
  function fl(t) {
    const e = O == null ? void 0 : O.querySelector('.tfAreas[data-k="areas"] .tfAreaGallery'), a = e == null ? void 0 : e.querySelector(".tfAreaPanel.active");
    if (!a || e.scrollWidth <= e.clientWidth) return;
    const r = e.getBoundingClientRect(), s = a.getBoundingClientRect(), c = s.right > r.right ? s.right - r.right : s.left < r.left ? s.left - r.left : 0;
    c && e.scrollBy({ left: c, behavior: t ? "smooth" : "auto" });
  }
  function Qe() {
    var Q;
    if (requestAnimationFrame(() => fl(!1)), setTimeout(() => fl(!1), 360), !m || !O) return;
    const t = O.clientWidth, e = t < 2 * di + fe, a = h.classList.contains("tfDash");
    v && (wa = !1), h.classList.toggle("tfOverview", v);
    const { n: r, w: s } = e ? { n: 2, w: Math.floor((t - fe) / 2) } : gn(t);
    Ca.classList.add("tfPegs"), Ca.style.setProperty("--peg-n", r), Ca.style.setProperty("--peg-w", s + "px");
    const c = new Set(pe().hidden);
    sn.forEach((R) => {
      var $;
      return ($ = vo[R]) == null ? void 0 : $.classList.toggle("tfNotAdded", c.has(R) && !(oe != null && oe.fromTray && oe.key === R));
    }), Vi(), h.classList.toggle("tfBoard", a), h.classList.toggle("tfEditing", a && wa && !e);
    const p = l("dashEditNav");
    !a && Co && Rl(!1), p && v ? (p.hidden = !a, Co || (p.classList.remove("active"), p.setAttribute("aria-pressed", "false"), p.setAttribute("aria-label", "Edit Home page"), p.title = "Edit", p.innerHTML = Bs)) : p && (p.hidden = !a || e, p.classList.toggle("active", wa), p.setAttribute("aria-pressed", String(wa)), p.setAttribute("aria-label", wa ? "Done editing" : "Edit custom dashboard"), p.title = wa ? "Done" : "Edit", p.innerHTML = wa ? zu : Bs);
    const f = a ? Xn() : [];
    if ((!a || !v) && O.querySelectorAll(":scope > :is(.hcFloor,.hcFloorBox)").forEach((R) => R.remove()), !a) {
      O.style.height = "", O.querySelectorAll(".tfBoardItem").forEach((R) => {
        R.classList.remove("tfBoardItem", "tfBoardHidden"), R.style.left = R.style.top = R.style.width = R.style.height = "";
      }), (Q = O.querySelector(".tfDash-act > .activityRows")) == null || Q.style.removeProperty("max-height"), wl(!1), h.classList.contains("tfDash") && xf(), Oe();
      return;
    }
    if (v) {
      Cf(f, t, e), ld(), requestAnimationFrame(ld);
      return;
    }
    O.style.setProperty("--peg-w", s + "px");
    const u = new Set(pe().hidden), y = s + fe;
    oe != null && oe.fromTray && u.delete(oe.key), f.forEach((R) => R.el.classList.toggle("tfBoardHidden", u.has(R.key)));
    const _ = f.filter((R) => !u.has(R.key) && getComputedStyle(R.el).display !== "none");
    let M = 0;
    _.filter((R) => qo.includes(R.key)).forEach((R) => {
      R.el.classList.add("tfBoardItem"), Object.assign(R.el.style, { width: t + "px", height: "", left: "0px", top: M + "px" });
      const $ = R.key === "sums" && R.el.querySelector(".tfDash-bar"), ot = $ ? $.querySelectorAll(".activityRow").length : 0;
      $ && ($.style.maxWidth = "none");
      for (let Lt = 1; $ && Lt <= ot && ($.style.setProperty("--bar-cols", String(Math.ceil(ot / Lt))), !($.offsetWidth <= t)); Lt++)
        ;
      $ && ($.style.maxWidth = ""), M += R.el.offsetHeight + fe;
    }), mn = M;
    const C = _.filter((R) => !qo.includes(R.key));
    C.forEach((R) => {
      R.cols = gd(R, r, s), R.el.classList.add("tfBoardItem"), R.el.style.width = (R.cols === r ? t : R.cols * s + (R.cols - 1) * fe) + "px", R.el.style.height = "", R.rows = bd(R) ?? Math.max(1, Math.ceil((R.el.offsetHeight + fe - 6) / ja)), R.key === "areas" && wd.matches && (R.rows = vf(parseFloat(R.el.style.width)));
    });
    const E = oe && C.find((R) => R.key === oe.key), I = e && ul().map((R) => R.key), B = (R) => I.includes(R.key) ? I.indexOf(R.key) : -1, W = e ? yf([...C].sort((R, $) => B(R) - B($)), r) : vd(C, r, E);
    W.forEach((R) => Object.assign(R, { x: R.cols === r ? 0 : R.col * y, y: mn + R.row * ja, w: R.cols === r ? t : R.cols * s + (R.cols - 1) * fe, h: R.rows * ja - fe })), C.forEach((R) => {
      const $ = W.get(R.key);
      R.el.style.height = $.h + "px", R.el.dataset.rows = e && R.key === "wx" ? 5 : Yn(R.key), R.key === "areas" && R.el.querySelectorAll(".tfAreaPanel .tfRoomTile, .tfAreaStage>.tfRoomTile").forEach((ot) => {
        ot.dataset.rows = R.el.dataset.rows;
      }), R.el.toggleAttribute("data-narrow", !e && $.cols === 1 && r > 1), R.el.dataset.cols = $.cols, R.el.classList.contains("tfDac") && R.el.style.setProperty("--tf-dac-pad", $.h - mf + "px"), !(R === E && !oe.fromTray) && (R.el.style.left = $.x + "px", R.el.style.top = $.y + "px");
    }), e || (Zn = W), hl([..._.filter((R) => qo.includes(R.key)), ...C.slice().sort((R, $) => W.get(R.key).row - W.get($.key).row || W.get(R.key).col - W.get($.key).col)].map((R) => R.el)), [["favs", ".tfDash-favs"], ["act", ".tfDash-act"]].forEach(([R, $]) => {
      const ot = W.get(R), Lt = ot && O.querySelector($), Ot = Lt == null ? void 0 : Lt.querySelector(":scope > .activityRows"), Rt = Lt == null ? void 0 : Lt.querySelector(":scope > .activityHeader");
      if (!Ot || !Rt) return;
      const ft = Ot.getBoundingClientRect().top - Lt.getBoundingClientRect().top, _t = ot.rows === 1 ? ot.h : Math.floor(ot.h - ft - parseFloat(getComputedStyle(Lt).paddingBottom)), Qt = Math.max(1, Math.floor(_t / md));
      Ot.style.setProperty("--fill-gap", (Qt > 1 ? (_t - Qt * md) / (Qt - 1) : 0).toFixed(2) + "px"), Ot.style.maxHeight = _t + "px";
    }), es = Math.max(0, ...[...W.values()].map((R) => R.row + R.rows));
    let D = mn + es * ja - fe;
    D = wl(wa && !e, C, W, D, r, s), O.style.height = D + "px", requestAnimationFrame(() => h.classList.add("tfBoardReady")), f.forEach((R) => bl.observe(R.el)), Gd(), Oe();
  }
  const Wo = { row: 337, nameGap: 16, sumsGap: 16, full: 1336, floorTop: 12, floorHead: 24, floorGap: 16 }, yd = { s: { w: 252, h: 136, rows: 2 }, m: { w: 252, h: 212, rows: 3 }, l: { w: 252, h: 288, rows: 4 } }, xd = () => {
    var t;
    return yd[(t = St.home) == null ? void 0 : t.areaSize] ? St.home.areaSize : "s";
  }, ml = () => {
    var t;
    return ["rows", "columns", "bento"].includes((t = St.home) == null ? void 0 : t.areaLayout) ? St.home.areaLayout : "bento";
  }, kd = () => {
    var t;
    return ((t = St.home) == null ? void 0 : t.cardsAs) === "rows" ? "rows" : "stacked";
  }, kf = { byFloor: !0, bentoBoxes: !0, bentoMixed: !1, favsTitle: !1 }, as = () => v ? Vo("favsTitle") : St.favsTitle !== !1, Mf = () => {
    var t;
    return !!((t = St.home) != null && t.weather && li());
  }, Md = () => {
    var t;
    return !!((t = St.home) != null && t.energy && (lo != null && lo.length));
  }, Vo = (t) => {
    var e;
    return ((e = St.home) == null ? void 0 : e[t]) ?? kf[t];
  };
  function Sf() {
    var s;
    const t = Object.values(((s = i()) == null ? void 0 : s.floors) || {}), e = new Set(t.map((c) => c.floor_id)), a = t.map((c) => ({ id: c.floor_id, name: c.name, rooms: re.filter((p) => p.floor === c.floor_id) })), r = re.filter((c) => !e.has(c.floor));
    return r.length && a.push({ id: "", name: t.length ? "Other areas" : "", rooms: r }), a;
  }
  const Sd = (t) => t.classList.toggle("hcMore", t.scrollHeight - t.scrollTop - t.clientHeight > 1);
  let Ee = null, _d = [], pi = /* @__PURE__ */ new Map();
  function gl(t) {
    let e = O.querySelector(".hcHomeLand");
    if (!t) {
      e == null || e.remove();
      return;
    }
    e || (e = Object.assign(document.createElement("div"), { className: "tfBoardLand hcHomeLand" }), O.appendChild(e)), Object.assign(e.style, { left: t.x + "px", top: t.y + "px", width: t.w + "px", height: t.h + "px" });
  }
  function _f(t) {
    if (!v || !Co || t.button !== 0 || O.clientWidth < 2 * di + fe) return;
    const e = t.target.closest(".tfBoardItem"), a = e && Xn().find((f) => f.el === e);
    if (!a || qo.includes(a.key) || fn(a.key)) return;
    t.preventDefault();
    const r = O.getBoundingClientRect(), s = pi.get(a.key);
    Ee = { key: a.key, el: e, on: !1, x0: t.clientX, y0: t.clientY, left: s.x, top: s.y, order: [..._d] };
    const c = (f) => {
      const u = f.clientX - Ee.x0, y = f.clientY - Ee.y0;
      if (!Ee.on && Math.hypot(u, y) < 5) return;
      Ee.on || (Ee.on = !0, e.classList.add("tfDragging"), $e() || e.animate([{ scale: "1" }, { scale: "1.05" }, { scale: "1.02" }], { duration: 260, easing: "cubic-bezier(.2,1.35,.4,1)" })), Object.assign(e.style, { left: Ee.left + u + "px", top: Ee.top + y + "px" });
      const _ = f.clientX - r.left, M = f.clientY - r.top + O.scrollTop;
      let C = null, E = 1 / 0;
      if (pi.forEach((D, Q) => {
        if (Q === a.key || !Ee.order.includes(Q)) return;
        const R = Math.hypot(_ - (D.x + D.w / 2), M - (D.y + D.h / 2));
        R < E && (E = R, C = { key: Q, b: D });
      }), !C) return;
      const I = Ee.order.filter((D) => D !== a.key), B = I.indexOf(C.key) + (_ > C.b.x + C.b.w / 2 ? 1 : 0), W = [...I.slice(0, B), a.key, ...I.slice(B)];
      W.join() !== Ee.order.join() ? (Ee.order = W, Qe()) : gl(pi.get(a.key));
    }, p = () => {
      removeEventListener("pointermove", c), removeEventListener("pointerup", p), removeEventListener("pointercancel", p);
      const f = Ee;
      Ee = null, e.classList.remove("tfDragging"), f.on && Ta({ order: f.order }), Qe(), f.on && !$e() && setTimeout(() => vc(e), 340);
    };
    addEventListener("pointermove", c), addEventListener("pointerup", p), addEventListener("pointercancel", p);
  }
  function Cf(t, e, a) {
    var Dp;
    const r = new Set(pe().hidden);
    t.forEach((bt) => bt.el.classList.toggle("tfBoardHidden", r.has(bt.key)));
    const s = t.filter((bt) => !r.has(bt.key) && getComputedStyle(bt.el).display !== "none"), c = fe, p = a ? { w: Math.floor((e - c) / 2) } : gn(e), f = Math.min(e, Wo.full);
    let u = 0;
    const y = ds();
    h.classList.toggle("hcSumsFit", Rd()), h.classList.toggle("hcFavStrip", y);
    const _ = s.filter((bt) => qo.includes(bt.key) || y && bt.key === "favs");
    _.sort((bt, Nt) => ["title", "sums", "favs"].indexOf(bt.key) - ["title", "sums", "favs"].indexOf(Nt.key)), _.forEach((bt) => {
      bt.el.classList.add("tfBoardItem"), bt.el.toggleAttribute("data-narrow", !1), Object.assign(bt.el.style, { width: (bt.key === "title" ? e : f) + "px", height: "", left: "0px", top: u + "px" });
      const Nt = bt.key !== "title" && (bt.el.querySelector(".tfDash-bar>.activityRows") || bt.key === "favs" && bt.el.querySelector(":scope>.activityRows")), Ie = Nt ? Nt.children.length : 0;
      if (Nt && (Nt.classList.remove("hcBarRows"), !a && Nt.scrollWidth > Nt.clientWidth + 1))
        for (let Zt = 2; Zt <= Ie && (Nt.classList.add("hcBarRows"), Nt.style.setProperty("--bar-cols", String(Math.ceil(Ie / Zt))), !(Nt.scrollWidth <= Nt.clientWidth + 1)); Zt++)
          ;
      u += bt.el.offsetHeight + (bt.key === "title" ? Wo.nameGap : Wo.sumsGap);
    });
    const M = ["favs", "wx", "energy"], C = (Ee == null ? void 0 : Ee.order) || ((Dp = St.home) == null ? void 0 : Dp.order), E = C ? [...C.filter((bt) => M.includes(bt)), ...M.filter((bt) => !C.includes(bt))] : M;
    _d = E;
    const I = s.filter((bt) => M.includes(bt.key) && !(y && bt.key === "favs")).sort((bt, Nt) => E.indexOf(bt.key) - E.indexOf(Nt.key));
    pi = /* @__PURE__ */ new Map();
    const B = (bt, Nt) => {
      if (pi.set(bt.key, Nt), Object.assign(bt.el.style, { width: Nt.w + "px", height: Nt.h + "px" }), Ee != null && Ee.on && Ee.key === bt.key) {
        gl(Nt);
        return;
      }
      Object.assign(bt.el.style, { left: Nt.x + "px", top: Nt.y + "px" });
    }, W = a ? e : 2 * p.w + c, D = Wo.row, Q = kd() === "stacked" && !a && I.length > 0;
    let R = 0, $ = 0, ot = u;
    I.forEach((bt) => {
      bt.el.classList.add("tfBoardItem"), bt.el.dataset.rows = 5, bt.el.dataset.cols = 2, bt.el.toggleAttribute("data-narrow", !1), !Q && R && R + W > e && (u += $ + c, R = 0, $ = 0);
      let Nt = D;
      if ((a || bt.key === "favs") && (Object.assign(bt.el.style, { width: W + "px", height: "" }), Nt = bt.el.offsetHeight), Q) {
        B(bt, { x: 0, y: ot, w: W, h: Nt }), ot += Nt + c;
        return;
      }
      B(bt, { x: R, y: u, w: W, h: Nt }), R += W + c, $ = Math.max($, Nt);
    }), I.length && !Q && (u += $ + c);
    const Lt = Q ? W + c : 0, Ot = Q ? e - W - c : e, Rt = a ? "l" : xd(), ft = yd[Rt], _t = ml(), Qt = Vo("byFloor"), le = p.w, me = ft.h, ke = a ? 2 : Math.max(1, Math.floor((Ot + c) / (le + c))), da = new Map(s.filter((bt) => fn(bt.key)).map((bt) => [bt.key, bt])), Ya = (Qt ? Sf() : [{ id: "", name: "", icon: "", rooms: re }]).map((bt) => ({ ...bt, cards: bt.rooms.map((Nt) => da.get("room:" + Nt.id)).filter(Boolean) })).filter((bt) => bt.cards.length), vs = _t === "bento", ys = vs && Vo("bentoMixed"), Gm = vs && Qt && Vo("bentoBoxes"), $m = _t === "columns" && Qt && !a, Yo = 12, Lp = (bt) => bt.name ? Wo.floorHead + Wo.floorGap : 0, ki = (bt, Nt, Ie) => {
      const Zt = /* @__PURE__ */ new Set(), ue = [];
      bt.cards.forEach((te, To) => {
        const vn = ys && To === 0 && Nt >= 2 && bt.cards.length > 1, ea = vn ? 2 : 1, Zo = vn && !a ? 2 : 1;
        te.el.classList.add("tfBoardItem"), te.el.dataset.cols = ea, te.el.toggleAttribute("data-narrow", !1);
        for (let nr = 0; ; nr++) {
          const rr = [...Array(Math.max(0, Nt - ea + 1)).keys()].find((Mi) => [...Array(ea).keys()].every((ho) => [...Array(Zo).keys()].every((xs) => !Zt.has(nr + xs + "," + (Mi + ho)))));
          if (rr != null) {
            [...Array(ea).keys()].forEach((Mi) => [...Array(Zo).keys()].forEach((ho) => Zt.add(nr + ho + "," + (rr + Mi)))), ue.push({ it: te, r: nr, c: rr, sc: ea, sr: Zo });
            break;
          }
        }
      });
      const he = Math.max(0, ...ue.map((te) => te.r + te.sr));
      vs && !a && ue.forEach((te) => {
        for (; te.r + te.sr < he && !Zt.has(te.r + te.sr + "," + te.c) && te.sc === 1; )
          Zt.add(te.r + te.sr + "," + te.c), te.sr++;
      }), ue.forEach((te) => {
        te.it.el.dataset.rows = Math.min(5, te.sr * ft.rows), Object.assign(te.it.el.style, { width: te.sc * Ie + (te.sc - 1) * c + "px", height: te.sr * me + (te.sr - 1) * c + "px" });
      });
      const Kt = [...Array(he)].map(() => me), Ce = [];
      let Da = Lp(bt);
      return Kt.forEach((te, To) => {
        Ce[To] = Da, Da += te + c;
      }), { h: Da - (he ? c : 0), places: ue.map((te) => ({ it: te.it, x: te.c * (Ie + c), y: Ce[te.r], w: te.sc * Ie + (te.sc - 1) * c, h: Kt.slice(te.r, te.r + te.sr).reduce((To, vn) => To + vn, 0) + (te.sr - 1) * c })) };
    }, ic = new Map([...O.querySelectorAll(":scope > .hcFloor")].map((bt) => [bt.dataset.floor, bt])), sc = new Map([...O.querySelectorAll(":scope > .hcFloorBox")].map((bt) => [bt.dataset.floor, bt])), Tp = [], Um = (bt, Nt, Ie, Zt) => {
      if (!bt.name) return;
      let ue = ic.get(bt.id);
      ic.delete(bt.id), ue || (ue = Object.assign(document.createElement("div"), { className: "hcFloor" }), ue.dataset.floor = bt.id, O.appendChild(ue)), ue.dataset.sig !== bt.name && (ue.dataset.sig = bt.name, ue.innerHTML = '<h2 class="hcFloorName">' + F(bt.name) + "</h2>"), Object.assign(ue.style, { left: Nt + "px", top: Ie + "px", width: Zt + "px" }), Tp.push(ue);
    }, Ym = (bt, Nt, Ie, Zt, ue) => {
      let he = sc.get(bt.id);
      sc.delete(bt.id), he || (he = Object.assign(document.createElement("div"), { className: "hcFloorBox" }), he.dataset.floor = bt.id, he.setAttribute("aria-hidden", "true"), O.prepend(he)), Object.assign(he.style, { left: Nt + "px", top: Ie + "px", width: Zt + "px", height: ue + "px" });
    }, Zm = (bt) => parseFloat(getComputedStyle(bt.cards[0].el).paddingLeft) || 0, lc = (bt, Nt, Ie, Zt, ue = 0) => {
      Um(bt, Ie + ue, Zt, (Nt.w ?? e) - ue), Nt.places.forEach((he) => B(he.it, { x: Ie + he.x, y: Zt + he.y, w: he.w, h: he.h }));
    };
    if (Ya.length && I.length && !Q && (u += Wo.floorTop), $m) {
      let bt = 0, Nt = u;
      Ya.forEach((Ie) => {
        const Zt = { ...ki(Ie, 1, le), w: le };
        bt && bt + le > Ot && (u = Nt + c + Wo.floorTop, bt = 0), lc(Ie, Zt, Lt + bt, u), Nt = Math.max(Nt, u + Zt.h), bt += le + c;
      }), u = Nt + c;
    } else if (Gm) {
      let bt = [{ x0: 0, x1: Ot, t: u }];
      const Nt = (Zt, ue) => Math.max(...bt.filter((he) => he.x1 > Zt && he.x0 < ue).map((he) => he.t)), Ie = (Zt, ue, he) => {
        const Kt = [];
        bt.forEach((Ce) => {
          Ce.x1 <= Zt || Ce.x0 >= ue ? Kt.push(Ce) : (Ce.x0 < Zt && Kt.push({ x0: Ce.x0, x1: Zt, t: Ce.t }), Ce.x1 > ue && Kt.push({ x0: ue, x1: Ce.x1, t: Ce.t }));
        }), Kt.push({ x0: Zt, x1: ue, t: he }), bt = Kt.sort((Ce, Da) => Ce.x0 - Da.x0);
      };
      Ya.forEach((Zt) => {
        const ue = Zt.cards.length + (ys && Zt.cards.length > 1 ? 3 : 0);
        let he = a ? 2 : Math.min(ke, Math.max(ys && Zt.cards.length > 1 ? 2 : 1, ue <= 3 ? ue : Math.ceil(ue / 2)));
        for (; !a && he > 1 && he * le + (he - 1) * c + 2 * Yo > Ot; ) he--;
        let Kt = null;
        for (let ea = he; ea >= (a ? he : 1); ea--) {
          const Zo = Math.min(le, Math.floor((Ot - 2 * Yo - (ea - 1) * c) / ea)), nr = { ...ki(Zt, ea, Zo), w: ea * Zo + (ea - 1) * c }, rr = nr.w + 2 * Yo, Mi = nr.h + 2 * Yo;
          bt.map((ho) => ho.x0).filter((ho) => ho + rr <= Ot + 0.5).forEach((ho) => {
            const xs = Nt(ho, ho + rr);
            (!Kt || xs < Kt.t - 0.5) && (Kt = { cc: ea, inner: Zo, bw: rr, h: Mi, t: xs, x: ho });
          });
        }
        if (!Kt) {
          const ea = Math.min(le, Ot - 2 * Yo), Zo = ki(Zt, 1, ea);
          Kt = { cc: 1, inner: ea, bw: ea + 2 * Yo, h: Zo.h + 2 * Yo, t: Nt(0, Ot), x: 0 };
        }
        const Ce = { ...ki(Zt, Kt.cc, Kt.inner), w: Kt.cc * Kt.inner + (Kt.cc - 1) * c }, Da = Kt.bw, te = Kt.h, To = Kt.x, vn = Kt.t;
        Ym(Zt, Lt + To, vn, Da, te), lc(Zt, Ce, Lt + To + Yo, vn + Yo, Zm(Zt)), Ie(To, Math.min(Ot, To + Da + c), vn + te + c);
      }), u = Math.max(...bt.map((Zt) => Zt.t));
    } else {
      const bt = (Nt) => {
        var he;
        if (!((he = St.home) != null && he.fitTogether) || a) return ke;
        const Ie = Q ? ot - c - u : null, Zt = (Kt) => {
          const Ce = Nt.cards.length + (ys && Nt.cards.length > 1 && Kt >= 2 ? 3 : 0), Da = Math.ceil(Ce / Kt);
          return { holes: Da * Kt - Ce, rows: Da, h: Lp(Nt) + Da * me + (Da - 1) * c, w: Kt * le + (Kt - 1) * c };
        }, ue = (Kt) => Kt.holes === 0 || vs && Kt.holes === 1 && Kt.rows > 1;
        for (let Kt = 1; Kt <= ke; Kt++) {
          const Ce = Zt(Kt);
          if (ue(Ce) && Ce.h <= (Ie ?? Ce.w)) return Kt;
        }
        for (let Kt = 1; Kt <= ke; Kt++) {
          const Ce = Zt(Kt);
          if (Ce.h <= (Ie ?? Ce.w)) return Kt;
        }
        return ke;
      };
      Ya.forEach((Nt, Ie) => {
        Ie && (u += Wo.floorTop);
        const Zt = ki(Nt, bt(Nt), le);
        lc(Nt, { ...Zt, w: Ot }, Lt, u), u += Zt.h + c;
      });
    }
    Q && (u = Math.max(u, ot)), ic.forEach((bt) => bt.remove()), sc.forEach((bt) => bt.remove()), Ee != null && Ee.on || gl(null), O.style.height = Math.max(0, u - c) + "px", hl([..._.map((bt) => bt.el), ...I.map((bt) => bt.el), ...Tp, ...Ya.flatMap((bt) => bt.cards.map((Nt) => Nt.el))]), wl(!1), t.forEach((bt) => [...bt.el.children].forEach((Nt) => Nt.toggleAttribute("inert", Co)));
    const cc = O.querySelector(".tfDash-favs>.activityRows");
    cc && (cc.classList.toggle("hcFadeList", !y), Sd(cc)), requestAnimationFrame(() => h.classList.add("tfBoardReady")), t.forEach((bt) => bl.observe(bt.el)), Oe();
  }
  const os = () => {
    cl || (cl = !0, requestAnimationFrame(() => {
      cl = !1, Qe();
    }));
  }, bl = new ResizeObserver(() => {
    oe || os();
  });
  function Af(t, e, a) {
    const r = a + fe, s = t * a + (t - 1) * fe, c = e * ja - fe, p = fe / 2, f = r / Math.max(1, Math.round(r / (ja / 4))), u = ja / 4, y = 6;
    let _ = "";
    for (let M = 0; M <= t; M++) for (let C = 0; C <= e; C++) {
      const E = M * r - p, I = C * ja - p;
      _ += "M" + (E - y) + " " + I + "H" + (E + y) + "M" + E + " " + (I - y) + "V" + (I + y);
    }
    return '<svg width="' + s + '" height="' + c + '" viewBox="0 0 ' + s + " " + c + '"><defs><pattern id="tfGridDots" patternUnits="userSpaceOnUse" x="' + -p + '" y="' + -p + '" width="' + f.toFixed(3) + '" height="' + u + '"><circle cx="0" cy="0" r="1.4"></circle><circle cx="' + f.toFixed(3) + '" cy="0" r="1.4"></circle><circle cx="0" cy="' + u + '" r="1.4"></circle><circle cx="' + f.toFixed(3) + '" cy="' + u + '" r="1.4"></circle></pattern></defs><rect class="tfGridDots" x="' + -p + '" y="' + -p + '" width="' + (s + fe) + '" height="' + (c + fe) + '" fill="url(#tfGridDots)"></rect><path class="tfGridCross" d="' + _ + '"></path></svg>';
  }
  function wl(t, e = [], a = /* @__PURE__ */ new Map(), r = 0, s = 1, c = di) {
    O.querySelectorAll(".tfEditChips").forEach((_) => {
      (!t || !_.closest(".tfBoardItem")) && _.remove();
    }), O.querySelectorAll(".tfFavHides").forEach((_) => _.remove()), O.querySelectorAll(".tfBoardItem").forEach((_) => [..._.children].forEach((M) => {
      M.classList.contains("tfEditChips") || M.toggleAttribute("inert", t);
    }));
    let p = O.querySelector(".tfBoardCells"), f = O.querySelector(".tfBoardLand");
    if (!t)
      return p == null || p.remove(), f == null || f.remove(), So(), r;
    const u = es + pf;
    if (p || (p = Object.assign(document.createElement("div"), { className: "tfBoardCells" }), p.setAttribute("aria-hidden", "true"), O.prepend(p)), p.style.top = mn + "px", p.dataset.size !== s + "x" + u + "x" + c && (p.dataset.size = s + "x" + u + "x" + c, p.innerHTML = Af(s, u, c)), r = Math.max(r, mn + u * ja - fe), e.forEach((_) => {
      const M = _.el;
      !M || M.querySelector(":scope > .tfEditChips") || M.insertAdjacentHTML("beforeend", '<div class="tfEditChips"><span class="tfEditGrip" aria-hidden="true">' + Ti + '</span><button class="tfEditChip" type="button" data-board-more="' + F(_.key) + '" aria-label="' + F(za(_.key)) + ' options" aria-haspopup="menu">' + Xg + "</button></div>");
    }), oe && a.has(oe.key)) {
      f || (f = Object.assign(document.createElement("div"), { className: "tfBoardLand" }), O.appendChild(f));
      const _ = a.get(oe.key);
      Object.assign(f.style, { left: _.x + "px", top: _.y + "px", width: _.w + "px", height: _.h + "px" });
    } else f == null || f.remove();
    const y = O.querySelector(".tfDash-favs.tfBoardItem:not(.tfBoardHidden)");
    if (y) {
      const _ = y.getBoundingClientRect();
      y.insertAdjacentHTML("beforeend", '<div class="tfFavHides">' + [...y.querySelectorAll('[data-k^="fav:"]')].map((M) => {
        const C = M.getBoundingClientRect(), E = M.dataset.k.slice(4);
        return '<button class="tfFavHide" type="button" data-fav-hide="' + F(E) + '" aria-label="Hide ' + F(yt(E)) + ' from the dashboard" style="left:' + Math.round(C.right - _.left - 42) + "px;top:" + Math.round(C.top - _.top + (C.height - 32) / 2) + 'px">' + ju + "</button>";
      }).join("") + "</div>");
    }
    return r;
  }
  let vl = "";
  function yl(t) {
    wa = t, t || (oe = null, jo = zo = !1, So()), Qe(), t ? (vl = JSON.stringify(St), Er(Yt, "Edit custom dashboard", null)) : vl && JSON.stringify(St) !== vl && va("Changes saved");
  }
  function Lf(t, e) {
    var W, D;
    So();
    const a = Zn.get(t), { n: r } = gn(O.clientWidth), s = pe(), c = s.spans[t] ?? (fn(t) ? 1 : 2);
    if (!a) return;
    const p = a.cols >= r, f = (Q, R, $) => '<button type="button" role="menuitem" data-board-act="' + Q + '"' + ($ ? " disabled" : "") + ">" + R + "</button>", u = Object.assign(document.createElement("div"), { className: "tfBoardMenu" });
    u.setAttribute("role", "menu"), u.setAttribute("aria-label", za(t) + " options");
    const y = O.querySelector('.tfDashTiles > [data-k="' + CSS.escape(t) + '"]'), _ = hd(t), M = Yn(t), C = '<div class="tfHeight" role="group" aria-label="Height"><span class="tfHeightLabel" aria-hidden="true">Height</span><div class="tfHeightTabs">' + pd.map((Q, R) => '<button type="button" role="menuitemradio" aria-checked="' + (R + 1 === M) + '" aria-label="' + Q + ", " + (R + 1) + (R ? " rows" : " row") + '" data-board-act="h:' + (R + 1) + '"' + (R < _ ? "" : " disabled") + ">" + Q + "</button>").join("") + "</div></div>", E = uf.includes(t) || fn(t) ? '<div class="tfHeight tfWidth" role="group" aria-label="Width"><span class="tfHeightLabel" aria-hidden="true">Width</span><div class="tfHeightTabs">' + hf.map((Q, R) => '<button type="button" role="menuitemradio" aria-checked="' + (R + 1 === Math.min(c, r)) + '" aria-label="' + Q + ", " + (R + 1) + (R ? " columns" : " column") + '" data-board-act="w:' + (R + 1) + '"' + (R < r ? "" : " disabled") + ">" + Q + "</button>").join("") + "</div></div>" : "", I = t === "radar" ? '<div class="tfHeight tfSource" role="group" aria-label="Source"><span class="tfHeightLabel" aria-hidden="true">Source</span><div class="tfSourceList">' + Gs().map(([Q, R]) => '<button type="button" role="menuitemradio" aria-checked="' + (Q === Xr()) + '" data-board-act="src:' + F(Q) + '">' + F(R) + "</button>").join("") + "</div></div>" : "";
    u.innerHTML = C + E + I + (t === "energy" ? f("graph", (((W = s.opts.energy) == null ? void 0 : W.graph) || "above") === "above" ? "Graph below" : "Graph above") : "") + f("left", "Move left", p || a.col === 0) + f("right", "Move right", p || a.col + a.cols >= r) + f("up", "Move up", a.row <= 0) + f("down", "Move down") + (y ? f("remove", "Remove") : f("hide", "Hide")), O.appendChild(u);
    const B = Math.min(a.x + a.w - u.offsetWidth, O.clientWidth - u.offsetWidth);
    Object.assign(u.style, { left: Math.max(0, B) + "px", top: a.y + 28 + "px" }), la = { key: t, menu: u, opener: e }, (D = u.querySelector("button:not([disabled])")) == null || D.focus();
  }
  function So(t) {
    if (!la) return;
    const { menu: e, opener: a } = la;
    la = null, e.remove(), t && (a == null || a.focus());
  }
  const Jn = () => Object.fromEntries([...Zn].map(([t, e]) => [t, { col: e.col, row: e.row }]));
  function Tf(t, e) {
    var f, u, y;
    if (e === "remove") {
      So(), Df(t);
      return;
    }
    const a = St, r = pe(), s = Jn(), c = s[t] || { col: 0, row: 0 };
    e.startsWith("w:") && (r.spans = { ...r.spans, [t]: e === "w:full" ? "full" : Number(e.slice(2)) }), e.startsWith("h:") && (r.opts = { ...r.opts, [t]: { ...r.opts[t] || {}, h: Number(e.slice(2)), tall: void 0 } }), e.startsWith("src:") && (r.opts = { ...r.opts, radar: { ...r.opts.radar || {}, source: e.slice(4) } }), e === "graph" && (r.opts = { ...r.opts, energy: { ...r.opts.energy || {}, graph: (((f = r.opts.energy) == null ? void 0 : f.graph) || "above") === "above" ? "below" : "above" } }), e === "left" && (s[t] = { ...c, col: c.col - 1 }), e === "right" && (s[t] = { ...c, col: c.col + 1 }), e === "up" && (s[t] = { ...c, row: c.row - 1 }), e === "down" && (s[t] = { ...c, row: c.row + 1 }), e === "hide" && (r.hidden = [.../* @__PURE__ */ new Set([...r.hidden, t])]), ["left", "right", "up", "down"].includes(e) && (oe = { key: t, col: s[t].col, row: s[t].row }), Tr(r, s), oe && (Qe(), oe = null, Tr(pe(), Jn()));
    const p = /^[hw]:/.test(e) && !$e() && (la == null ? void 0 : la.menu.querySelector('[data-board-act="' + CSS.escape(e) + '"]'));
    if (p) {
      const _ = la;
      p.parentElement.querySelectorAll("[aria-checked]").forEach((M) => M.setAttribute("aria-checked", String(M === p))), setTimeout(() => {
        la === _ && So();
      }, Fe.tabs.dur);
    } else So();
    e === "graph" && (_a.delete("dash:energy"), Ne()), e.startsWith("src:") && ((u = Re == null ? void 0 : Re.get("radar")) == null || u.refresh(), Pe == null || Pe.refresh()), e.startsWith("h:") && t.includes(".") && Ne(), Qe(), e !== "hide" ? (y = O.querySelector('[data-board-more="' + CSS.escape(t) + '"]')) == null || y.focus() : va(za(t) + " hidden", cs(a));
  }
  const Cd = (t) => {
    var e;
    return sn.includes(t) && !(((e = St.dash) == null ? void 0 : e.cells) || {})[t] ? " added" : " put back";
  };
  function xl(t) {
    const e = pe(), a = za(t) + Cd(t);
    Kn({ ...e, hidden: e.hidden.filter((r) => r !== t) }), Qe(), va(a);
  }
  const ns = () => pe().tiles || [...O.querySelectorAll(".tfDashTiles > [data-k]")].map((t) => t.dataset.k).filter((t) => !pe().hidden.includes(t));
  function Ad(t, e) {
    const a = pe();
    Tr({ ...a, tiles: t, hidden: a.hidden.filter((r) => !r.includes(".")) }, e), Ne(), Oe();
  }
  const Ld = (t) => {
    Ad([...ns().filter((e) => e !== t), t], Jn()), va(za(t) + " added"), Rf(t);
  }, Df = (t) => {
    const e = St, a = Jn();
    delete a[t], Ad(ns().filter((r) => r !== t), a), va(za(t) + " removed", cs(e));
  };
  let kl = 0;
  function va(t, e = null, a = null) {
    var f;
    const r = l("toast");
    if (!r) return;
    if (f1(r, t), e) {
      const u = Object.assign(document.createElement("button"), { type: "button", className: "toastAction", textContent: "Undo" });
      u.addEventListener("click", () => {
        clearTimeout(kl), r.classList.remove("show", "withAction"), e();
      }), r.appendChild(u);
    }
    const s = h.getBoundingClientRect(), c = (f = o.querySelector(".bottomNav")) == null ? void 0 : f.getBoundingClientRect(), p = Yt.classList.contains("open") && !_o ? Math.min(s.right, Yt.getBoundingClientRect().left) : s.right;
    r.style.left = (s.left + p) / 2 + "px", r.style.bottom = (c != null && c.height ? window.innerHeight - c.top + 12 : 26) + "px", r.classList.add("tfToast", "show"), r.classList.toggle("withAction", !!e), m1(r), clearTimeout(kl), kl = setTimeout(() => r.classList.remove("show", "withAction"), a ?? (e ? 5e3 : Fe.confirm.stay));
  }
  const Ef = 700, Bf = 1e3, ya = Object.assign(document.createElement("div"), { className: "tfTooltip", hidden: !0 });
  ya.setAttribute("role", "tooltip"), ya.setAttribute("aria-hidden", "true"), h.appendChild(ya);
  let ui = null, hi = 0, Qn = 0, Td = -1 / 0;
  const Ml = (t) => {
    if (t.nodeType !== 1) return !1;
    const e = getComputedStyle(t);
    return e.textOverflow === "ellipsis" && t.scrollWidth > t.clientWidth + 1 || e.webkitLineClamp !== "none" && t.scrollHeight > t.clientHeight + 1;
  }, Pf = (t) => {
    for (let e = t; e && e !== h; e = e.parentElement) if (Ml(e)) return e;
    return null;
  };
  function rs(t, e) {
    clearTimeout(hi), clearTimeout(Qn);
    const a = () => {
      if (!t.isConnected) return;
      ui = t, ya.textContent = e, ya.hidden = !1;
      const r = t.getBoundingClientRect(), s = ya.getBoundingClientRect(), c = r.top - s.height - 8 >= 8 ? r.top - s.height - 8 : r.bottom + 8;
      ya.style.left = Math.max(8, Math.min(window.innerWidth - s.width - 8, r.left + r.width / 2 - s.width / 2)) + "px", ya.style.top = c + "px";
    };
    !ya.hidden || performance.now() - Td < Bf ? a() : hi = setTimeout(a, Ef);
  }
  function is() {
    clearTimeout(hi), clearTimeout(Qn), ya.hidden || (Td = performance.now()), ya.hidden = !0, ui = null;
  }
  o.addEventListener("pointerover", (t) => {
    var r, s;
    if (t.pointerType === "touch") return;
    if (ya.contains(t.target)) {
      clearTimeout(Qn);
      return;
    }
    const e = (s = (r = t.target).closest) == null ? void 0 : s.call(r, ".tfAreaPick");
    if (e) {
      e !== ui ? rs(e, e.getAttribute("aria-label")) : clearTimeout(Qn);
      return;
    }
    const a = Pf(t.target);
    if (a && Jt.names === "scroll" && a.matches(ss)) {
      Sl(a);
      return;
    }
    if (a) {
      a !== ui ? rs(a, a.textContent.trim()) : clearTimeout(Qn);
      return;
    }
    clearTimeout(hi), clearTimeout(Qn), Qn = setTimeout(is, 120);
  }), o.addEventListener("focusin", (t) => {
    var r;
    const e = t.target;
    if (!((r = e.matches) != null && r.call(e, ":focus-visible"))) return;
    if (e.classList.contains("tfAreaPick")) {
      rs(e, e.getAttribute("aria-label"));
      return;
    }
    let a = [e, ...e.querySelectorAll("*")].filter(Ml);
    Jt.names === "scroll" && (a.filter((s) => s.matches(ss)).forEach(Sl), a = a.filter((s) => !s.matches(ss))), a.length && rs(e, a.map((s) => s.textContent.trim()).join(" · "));
  }), o.addEventListener("focusout", (t) => {
    t.target === ui && is();
  }), o.addEventListener("keydown", (t) => {
    t.key === "Escape" && !ya.hidden && (t.stopPropagation(), is());
  }, !0), window.addEventListener("scroll", () => {
    (!ya.hidden || hi) && is();
  }, { capture: !0, passive: !0 });
  const ss = ".activityRowName,.activityRowMeta", ls = /* @__PURE__ */ new WeakSet();
  function Sl(t) {
    var a;
    if (Jt.names !== "scroll" || ls.has(t) || t.closest("[inert]") || (a = window.matchMedia) != null && a.call(window, "(prefers-reduced-motion: reduce)").matches) return;
    ls.add(t);
    const e = () => Promise.all([t.closest(".hcAreaPanel"), t.closest(".panelExpanded")].filter(Boolean).flatMap((r) => r.getAnimations()).map((r) => r.finished.catch(() => {
    })));
    setTimeout(async () => {
      await e();
      const r = t.isConnected && !t.closest("[inert]") ? t.scrollWidth - t.clientWidth : 0;
      if (r < 2) {
        ls.delete(t);
        return;
      }
      const s = r / 30 * 1e3, c = s + 1e3 + s;
      t.style.textOverflow = "clip";
      const p = t.animate([
        { textIndent: "0px", offset: 0, easing: "ease-in-out" },
        { textIndent: -r + "px", offset: s / c },
        { textIndent: -r + "px", offset: (1e3 + s) / c, easing: "ease-in-out" },
        { textIndent: "0px", offset: 1 }
      ], { duration: c });
      p.onfinish = p.oncancel = () => {
        t.style.textOverflow = "", ls.delete(t);
      };
    }, 600);
  }
  const Dd = new IntersectionObserver((t) => t.forEach((e) => {
    e.isIntersecting && !e.target.closest("[inert]") && (Dd.unobserve(e.target), Sl(e.target));
  }), { threshold: 1 });
  let _l = !1;
  new MutationObserver(() => {
    _l || Jt.names !== "scroll" || (_l = !0, setTimeout(() => {
      _l = !1, o.querySelectorAll(ss).forEach((t) => {
        !t.dataset.glided && Ml(t) && (t.dataset.glided = "1", Dd.observe(t));
      });
    }, 300));
  }).observe(o, { childList: !0, subtree: !0 });
  const cs = (t) => () => {
    St = t, Oa(), Ne(), Qe(), Oe();
  };
  function Rf(t) {
    const e = () => O.querySelector('.tfDashTiles > [data-k="' + CSS.escape(t) + '"]');
    setTimeout(() => {
      var p;
      const a = e();
      if (!a) return;
      const r = (p = window.matchMedia) == null ? void 0 : p.call(window, "(prefers-reduced-motion: reduce)").matches, s = a.getBoundingClientRect();
      (s.top < 0 || s.bottom > window.innerHeight) && a.scrollIntoView({ behavior: r ? "auto" : "smooth", block: "center" });
      const c = (f) => "0 0 0 4px color-mix(in srgb,var(--primary) " + f + "%,transparent),0 0 24px color-mix(in srgb,var(--primary) " + f + "%,transparent)";
      a.animate([{ boxShadow: c(55) }, { boxShadow: c(0) }], { duration: 1500, easing: r ? "steps(1, end)" : "ease-out" });
    }, Hf(t) ? 260 : 0);
  }
  function Hf(t) {
    const e = Zn.get(t);
    if (!e || !Yt.classList.contains("open") || _o) return !1;
    const { n: a, w: r } = gn(O.clientWidth), s = Yt.getBoundingClientRect().left - O.getBoundingClientRect().left, c = (u) => u * (r + fe) + e.cols * r + (e.cols - 1) * fe <= s;
    if (c(e.col)) return !1;
    const p = /* @__PURE__ */ new Set();
    Zn.forEach((u, y) => {
      if (y !== t) for (let _ = u.row; _ < u.row + u.rows; _++) for (let M = u.col; M < u.col + u.cols; M++) p.add(M + "," + _);
    });
    const f = (u, y) => {
      for (let _ = y; _ < y + e.rows; _++) for (let M = u; M < u + e.cols; M++) if (p.has(M + "," + _)) return !1;
      return !0;
    };
    for (let u = 0; u <= es; u++) for (let y = 0; y + e.cols <= a && c(y); y++)
      if (f(y, u))
        return Tr(pe(), { ...Jn(), [t]: { col: y, row: u } }), Qe(), !0;
    return !1;
  }
  const Ed = /^(light|switch|cover|climate|fan|lock|valve|media_player|humidifier|vacuum|scene|script|alarm_control_panel|water_heater|input_boolean)\./, Bd = [["page", "Page"], ["cards", "Cards"], ["areas", "Areas"], ["favs", "Favourites"]];
  let Dr = "page";
  const Of = (t, e) => '<section class="hcRowsCard hcTrayList">' + t.map(([a, r]) => '<button class="hcRow hcConfigRow" type="button" ' + e + '="' + a + '"><span class="hcRowText"><span class="hcRowName">' + F(r) + '</span></span><span class="hcRowEnd">' + Oc + "</span></button>").join("") + "</section>", Er = (t, e, a, r) => {
    t.classList.toggle("hcTrayIn", !!a), t.querySelector(".tfTrayHead .activityTitle").textContent = a ? r : e, t.querySelector(".tfTrayInner").scrollTop = 0;
  }, Nf = '<button class="back hcTrayBack" type="button" data-tray-back aria-label="Back">' + Tc + "</button>", If = (t) => t.matches('[data-tray="welcome"],[data-tray="phone"]') ? "page" : t.querySelector("[data-room-add]") ? "areas" : t.querySelector('[data-tray="favs"]') ? "favs" : "cards";
  function Cl(t = !1) {
    const e = Yt.querySelector(".tfTrayInner"), a = Yt.querySelector(".hcTrayTabs"), r = a.querySelector(".rubberIndicator");
    let s = !0;
    e.querySelectorAll(":scope>.tfTraySection").forEach((p) => {
      p.hidden = If(p) !== Dr, p.classList.toggle("hcFirst", !p.hidden && s), p.hidden || (s = !1);
    }), a.querySelectorAll("[data-tray-tab]").forEach((p) => {
      const f = p.dataset.trayTab === Dr;
      p.classList.toggle("active", f), p.setAttribute("aria-selected", String(f));
    });
    const c = a.querySelector(".tab.active");
    c != null && c.offsetWidth && (r.style.transition = "none", t ? Di(r, r.offsetLeft, r.offsetWidth, c.offsetLeft, c.offsetWidth) : (r.style.left = c.offsetLeft + "px", r.style.width = c.offsetWidth + "px"));
  }
  const Yt = Object.assign(document.createElement("aside"), { className: "tfEditTray" });
  Yt.setAttribute("aria-label", "Edit custom dashboard"), Yt.innerHTML = '<button class="tfTrayTuck" type="button" data-tray-tuck></button><div class="tfTrayInner"><div class="tfTrayHead"><div class="activityTitle">Edit custom dashboard</div><button class="pill" type="button" data-tray-done>Done</button></div><div class="tabs rubberTabs hcTrayTabs" role="tablist" aria-label="Edit custom dashboard"><div class="rubberIndicator" aria-hidden="true"></div>' + Bd.map(([t, e], a) => '<button class="tab segBtn' + (a ? "" : " active") + '" type="button" role="tab" aria-selected="' + !a + '" data-tray-tab="' + t + '">' + e + "</button>").join("") + '</div><section class="tfTraySection" data-tray="welcome"></section><section class="tfTraySection" data-tray="cards"></section><section class="tfTraySection" data-tray="weather"></section><section class="tfTraySection"><div class="sectionLabel">Tiles</div><p class="tfTrayNote">Remove a tile from its ⋯.</p><button class="pill tfTrayAdd hcAddBtn" type="button" data-tile-add aria-expanded="false">' + Es + '<span>Add tile</span></button><div class="tfTrayPick" data-pick="tiles" hidden><input class="addInput" type="search" placeholder="Search devices" aria-label="Search devices" autocomplete="off" data-tile-search><ul class="tfTrayList" data-tray="tilepick"></ul></div></section><section class="tfTraySection"><div class="sectionLabel">Areas</div><p class="tfTrayNote">Which areas the Areas card shows. Drag to change their order, here and on Home.</p><button class="pill tfTrayAdd hcAddBtn" type="button" data-room-add aria-expanded="false">' + Es + '<span>Add area</span></button><ul class="tfTrayList" data-tray="roompick" hidden></ul><ul class="tfTrayList hcHeList" data-tray="areas"></ul></section><section class="tfTraySection" data-tray="phone"></section><section class="tfTraySection"><div class="sectionLabel">Favourites</div><ul class="tfTrayList" data-tray="favs"></ul><button class="pill tfTrayAdd hcAddBtn" type="button" data-fav-add aria-expanded="false">' + Es + '<span>Add favourite</span></button><div class="tfTrayPick" data-pick="favs" hidden><input class="addInput" type="search" placeholder="Search devices" aria-label="Search devices" autocomplete="off" data-fav-search><ul class="tfTrayList" data-tray="pick"></ul></div><div class="toggleRow tfTraySuggest" data-tray="favtitle"></div><div class="toggleRow tfTraySuggest" data-tray="suggest"></div></section></div>', h.appendChild(Yt);
  let _o = !1, jo = !1, zo = !1, fi = !1, ca = null, Go = !1;
  const Al = {}, co = (t, e) => {
    if (Al[t] === e) return;
    Al[t] = e;
    const a = Yt.querySelector('[data-tray="' + t + '"]');
    a.innerHTML = e, Na(a);
  }, Ll = (t, e) => '<span class="tfTrayName"><span class="activityRowName">' + F(yt(t)) + '</span><span class="activityRowMeta">' + F(e) + "</span></span>", Ff = (t, e, a) => '<li class="tfTrayFav' + (e ? " off" : "") + '" data-tray-fav="' + F(t) + '"><span class="tfTrayGrip" aria-hidden="true">' + Ti + '</span><span class="tfIcon"' + xe(t, Ia(t)) + "></span>" + Ll(t, e ? "Hidden" + (Se.get(t) ? " · " + Se.get(t) : "") : Se.get(t) || We(t)) + '<button class="tfTrayBtn" type="button" data-fav-eye="' + F(t) + '" aria-pressed="' + !e + '" aria-label="' + (e ? "Show " : "Hide ") + F(yt(t)) + ' on the dashboard">' + (e ? ju : Jg) + "</button>" + (a ? '<button class="tfTrayBtn" type="button" data-fav-remove="' + F(t) + '" aria-label="Remove ' + F(yt(t)) + ' from favourites">' + Rc + "</button>" : "<span></span>") + "</li>";
  function Tl(t, e, a, r) {
    const s = t.trim().toLowerCase().split(/\s+/).filter(Boolean);
    return Object.keys(k).filter((p) => e(p) && !a.has(p) && k[p].state !== "unavailable").filter((p) => {
      const f = (yt(p) + " " + (Se.get(p) || "") + " " + p).toLowerCase();
      return s.every((u) => f.includes(u));
    }).sort((p, f) => (Se.get(p) || "~").localeCompare(Se.get(f) || "~") || yt(p).localeCompare(yt(f))).slice(0, 40).map((p) => '<li><button class="tfTrayPickItem" type="button" ' + r + '="' + F(p) + '"><span class="tfIcon"' + xe(p, Ia(p)) + "></span>" + Ll(p, Se.get(p) || "—") + "</button></li>").join("") || '<li class="tfTrayNote">Nothing matches.</li>';
  }
  const qf = "https://www.home-assistant.io/dashboards/", Pd = {
    welcome: ["Welcome message", "<p>Shows a <strong>greeting</strong> above your home's name: good morning, afternoon or evening, then your name.</p>"],
    weather: ["Weather", "<p>The forecast card: now, the next hours in a sentence and the week ahead. Its <strong>Now</strong> opens the Weather page.</p>"],
    energy: ["Energy today", "<p>What your home has used and made today, hour by hour, with <strong>Electricity</strong>, <strong>Solar</strong>, <strong>Gas</strong> and <strong>Water</strong> under it. From your Energy dashboard.</p>"],
    favs: ["Favourite entities", "<p>The devices you use most, at the top of Home.</p><ul><li><strong>Drag</strong> one to change the order</li><li>Press <strong>×</strong> to take it off</li></ul>"],
    suggest: ["Suggested entities", "<p>Fills Favourites with devices you often use, after your own. They change as you use your home.</p>"],
    sums: ["Summaries", "<p>Each summary sums up one kind of thing across your home, like <strong>Lights</strong>: how many are on.</p><ul><li>Switch one off to hide it</li><li><strong>Drag</strong> one to change the order</li></ul>"]
  }, _e = Object.assign(document.createElement("aside"), { className: "tfEditTray hcHomeTray" });
  _e.setAttribute("aria-label", "Edit Home page"), _e.toggleAttribute("inert", !0);
  let Co = !1, Ga = !1, Dl = "", El = null, Br = "page";
  function Bl(t, e) {
    const a = _e.querySelector(".hcTrayTabs"), r = a == null ? void 0 : a.querySelector(".rubberIndicator"), s = a == null ? void 0 : a.querySelector(".tab.active");
    if (!(s != null && s.offsetWidth)) {
      requestAnimationFrame(() => {
        var c;
        return ((c = _e.querySelector(".hcTrayTabs .tab.active")) == null ? void 0 : c.offsetWidth) && Bl(t, e);
      });
      return;
    }
    r.style.transition = "none", t && e ? Di(r, e.left, e.width, s.offsetLeft, s.offsetWidth) : (r.style.left = s.offsetLeft + "px", r.style.width = s.offsetWidth + "px");
  }
  const tr = (t) => '<button class="hcInfoBtn" type="button" data-info="' + t + '" aria-expanded="false" aria-label="About ' + F(Pd[t][0]) + '">' + Hc + "</button>", La = (t, e, a) => '<button class="switch' + (t ? " on" : "") + '" type="button" role="switch" aria-checked="' + t + '" aria-label="' + F(e) + '" ' + a + "></button>", Pl = (t) => '<button class="tfTrayBtn hcHeGrip" type="button" data-he-grip aria-label="Move ' + F(t) + '. Use the up and down arrows">' + Ti + "</button>", Rd = () => {
    var t;
    return ((t = St.home) == null ? void 0 : t.sumsWidth) === "fit";
  }, ds = () => {
    var t;
    return ((t = St.home) == null ? void 0 : t.favsAs) === "strip";
  }, mi = (t, e, a, r) => '<div class="hcHeLine hcHeChoiceLine"><span class="activityRowName">' + t + '</span><div class="themeChoice hcHeChoice" role="group" aria-label="' + F(t) + '">' + r.map(([s, c]) => '<button class="wxLayoutBtn" type="button" ' + e + '="' + s + '" aria-pressed="' + (a === s) + '">' + c + "</button>").join("") + "</div></div>", Hd = () => Qi(!0).filter((t) => Ai[t.key]).map((t) => t.key);
  function er() {
    var u, y, _, M, C, E, I;
    if (!Co) return;
    const t = He(), e = (B) => '<li class="hcHeRow" data-he-id="' + F(B) + '">' + Pl(yt(B)) + '<span class="tfIcon"' + xe(B, Ia(B)) + "></span>" + Ll(B, Se.get(B) || We(B)) + '<button class="tfTrayBtn" type="button" data-he-remove="' + F(B) + '" aria-label="Take ' + F(yt(B)) + ' off Favourites">' + Rc + "</button></li>", a = (B) => {
      const W = Ai[B];
      return '<li class="hcHeRow hcHeSum" data-he-id="' + F(B) + '"' + (W.colour && Rn(W.colour) ? ' style="' + Rn(W.colour).slice(1) + '"' : "") + ">" + Pl(W.name) + '<span class="tfIcon"' + xe("", W.icon, W.name) + '></span><span class="activityRowName">' + F(W.name) + "</span>" + La(tl(B), W.name, 'data-he-sum="' + F(B) + '"') + "</li>";
    }, r = ((u = _e.querySelector("[data-he-search]")) == null ? void 0 : u.value) || "", s = [["page", "Page"], ["favs", "Favourites"], ["sums", "Summaries"], ["areas", "Areas"]], c = new Set(((y = St.home) == null ? void 0 : y.areasOff) || []), p = (B) => '<li class="hcHeRow" data-he-id="' + F(B.id) + '">' + Pl(B.name) + '<span class="tfIcon"><span class="tfAreaGlyph"' + xe("area:" + B.id, B.icon || "mdi:texture-box", B.name) + '></span></span><span class="activityRowName">' + F(B.name) + "</span>" + La(!c.has(B.id), "Show " + B.name + " on Home", 'data-he-area="' + F(B.id) + '"') + "</li>", f = {
      page: '<div class="hcHeLine"><span class="activityRowName">Welcome message</span>' + tr("welcome") + La(ll(), "Welcome message", "data-he-welcome") + "</div>" + // the weather card and Energy today, where the house has them
      (li() ? '<div class="hcHeLine"><span class="activityRowName">Weather</span>' + tr("weather") + La(!!((_ = St.home) != null && _.weather), "Weather", 'data-he-card="weather"') + "</div>" : "") + (lo != null && lo.length ? '<div class="hcHeLine"><span class="activityRowName">Energy today</span>' + tr("energy") + La(!!((M = St.home) != null && M.energy), "Energy today", 'data-he-card="energy"') + "</div>" : "") + mi("Cards", "data-he-cards-as", kd(), [["stacked", "Stacked"], ["rows", "Rows"]]) + '<hr class="hcHeRule"><div class="hcHeLine"><span class="activityRowName">Group by floor</span>' + La(Vo("byFloor"), "Group by floor", 'data-he-flag="byFloor"') + "</div>" + mi("Layout", "data-he-area-layout", ml(), [["rows", "Rows"], ["columns", "Columns"], ["bento", "Bento"]]) + (ml() === "bento" ? '<div class="hcHeLine"><span class="activityRowName">Floors as boxes</span>' + La(Vo("bentoBoxes"), "Floors as boxes", 'data-he-flag="bentoBoxes"') + '</div><div class="hcHeLine"><span class="activityRowName">Mixed sizes</span>' + La(Vo("bentoMixed"), "Mixed sizes", 'data-he-flag="bentoMixed"') + "</div>" : "") + mi("Area cards", "data-he-area-size", xd(), [["s", "Small"], ["m", "Medium"], ["l", "Large"]]) + // Fit together (Matt, 17 Nov): the areas as a neat block, not spread over every column that fits
      '<div class="hcHeLine"><span class="activityRowName">Fit together</span>' + La(!!((C = St.home) != null && C.fitTogether), "Fit together", "data-he-fit") + "</div>",
      favs: '<div class="hcHeLine"><span class="activityRowName">Show favourites</span>' + La(((E = St.home) == null ? void 0 : E.favs) !== !1, "Show favourites", 'data-he-card="favs"') + '</div><hr class="hcHeRule"><div class="hcHeLabel"><span class="activityRowName">Favourite entities</span>' + tr("favs") + "</div>" + mi("Show as", "data-he-favs-as", ds() ? "strip" : "card", [["card", "Card"], ["strip", "Strip"]]) + (ds() ? "" : '<div class="hcHeLine"><span class="activityRowName">Title</span>' + La(Vo("favsTitle"), "Title", 'data-he-flag="favsTitle"') + "</div>") + '<ul class="tfTrayList hcHeList" data-he-list="favs">' + (t.map(e).join("") || '<li class="tfTrayNote">No favourites yet.</li>') + '</ul><button class="pill tfTrayAdd hcAddBtn" type="button" data-he-add aria-expanded="' + Ga + '">' + Es + '<span>Add favourite</span></button><div class="tfTrayPick" data-he-pick' + (Ga ? "" : " hidden") + '><input class="addInput" type="search" placeholder="Search devices" aria-label="Search devices" autocomplete="off" data-he-search value="' + F(r) + '"><ul class="tfTrayList">' + (Ga ? Tl(r, (B) => Ed.test(B), new Set(t), "data-he-pick-id") : "") + '</ul></div><hr class="hcHeRule"><div class="hcHeLine"><span class="activityRowName">Suggested entities</span>' + tr("suggest") + La(Ye(), "Suggested entities", "data-he-suggest") + "</div>",
      sums: '<div class="hcHeLine"><span class="activityRowName">Show summaries</span>' + tr("sums") + La(((I = St.home) == null ? void 0 : I.sums) !== !1, "Show summaries", 'data-he-card="sums"') + "</div>" + mi("Width", "data-he-sums-width", Rd() ? "fit" : "match", [["match", "Match the cards"], ["fit", "Fit the summaries"]]) + '<hr class="hcHeRule"><ul class="tfTrayList hcHeList" data-he-list="sums">' + Hd().map(a).join("") + "</ul>",
      areas: '<p class="tfTrayNote">Which areas show on Home. Drag to change their order, here and on the custom dashboard.</p><ul class="tfTrayList hcHeList" data-he-list="areas">' + dl().map(p).join("") + "</ul>"
    };
    _e.querySelector("[data-he-body]").innerHTML = // the note about the areas page first (Matt, 12 Nov: "to the top of the rollover"), as Home Assistant's dialog has it
    '<p class="tfTrayNote hcHeAreasNote">You can rearrange your floors and areas in the order that best represents your house on the <button type="button" class="hcHeLink" data-path="/config/areas/dashboard">areas page</button>.</p><div class="tabs rubberTabs hcTrayTabs" role="tablist" aria-label="Edit Home page"><div class="rubberIndicator" aria-hidden="true"></div>' + s.map(([B, W]) => '<button class="tab segBtn' + (B === Br ? " active" : "") + '" type="button" role="tab" aria-selected="' + (B === Br) + '" data-he-tab="' + B + '">' + W + "</button>").join("") + "</div>" + Of(s, "data-he-go") + '<div class="hcHeTabBody" role="tabpanel">' + f[Br] + "</div>", Bl(!1), Na(_e);
  }
  const Pr = (t) => {
    St = { ...St, ...t }, Oa(), Ne(), er();
  }, Ta = (t) => Pr({ home: { ...St.home || {}, ...t } });
  function Rl(t) {
    ar(), Co = t, Ga = !1, _e.classList.toggle("open", t), _e.toggleAttribute("inert", !t), h.classList.toggle("hcHomeEditing", t), m && O && Qe();
    const e = l("dashEditNav"), a = _e.querySelector(".tfTrayHead");
    e && t && (El = e.parentElement, a.appendChild(e)), e && !t && El && El.appendChild(e), e && (e.classList.toggle("active", t), e.setAttribute("aria-pressed", String(t)), e.setAttribute("aria-label", t ? "Done editing Home" : "Edit Home page"), e.title = t ? "Done" : "Edit", e.innerHTML = t ? zu : Bs), t ? (Dl = JSON.stringify(St), er(), Er(_e, "Edit Home page", null)) : Dl && JSON.stringify(St) !== Dl && va("Changes saved");
  }
  _e.innerHTML = '<div class="tfTrayInner"><div class="tfTrayHead">' + Nf + '<div class="activityTitle">Edit Home page</div></div><div class="hcHeBody" data-he-body></div></div>', h.appendChild(_e);
  let $o = null;
  const po = Object.assign(document.createElement("div"), { className: "card hcInfoPop", hidden: !0 });
  po.setAttribute("role", "dialog"), h.appendChild(po);
  function ar() {
    $o && ($o.setAttribute("aria-expanded", "false"), $o = null, po.hidden = !0);
  }
  function Od(t) {
    const e = $o;
    if (ar(), e === t) return;
    const [a, r] = Pd[t.dataset.info];
    po.setAttribute("aria-label", a), po.innerHTML = '<div class="hcInfoTitle">' + F(a) + '</div><div class="hcInfoText">' + r + '</div><a class="hcInfoMore" href="' + qf + '" target="_blank" rel="noopener">Learn more</a>', po.hidden = !1, $o = t, t.setAttribute("aria-expanded", "true");
    const s = t.getBoundingClientRect(), c = po.offsetWidth, p = po.offsetHeight;
    po.style.left = Math.max(8, Math.min(innerWidth - c - 8, s.left + s.width / 2 - c / 2)) + "px", po.style.top = (s.bottom + 8 + p > innerHeight - 8 ? Math.max(8, s.top - 8 - p) : s.bottom + 8) + "px";
  }
  o.addEventListener("pointerdown", (t) => {
    $o && !t.composedPath().some((e) => e === po || e === $o) && ar();
  }, !0), o.addEventListener("keydown", (t) => {
    var e;
    if (t.key === "Escape") {
      if ($o) {
        t.stopPropagation();
        const a = $o;
        ar(), a.focus();
        return;
      }
      if (Ga) {
        t.stopPropagation(), Ga = !1, er();
        return;
      }
      Co && (t.stopPropagation(), Rl(!1), (e = l("dashEditNav")) == null || e.focus());
    }
  }, !0);
  const Wf = (t) => t.dataset.heList === "favs" ? He() : t.dataset.heList === "areas" ? dl().map((e) => e.id) : Hd(), Nd = (t, e) => t.dataset.heList === "favs" ? Pr({ favourites: e }) : t.dataset.heList === "areas" ? (Pr({ areaOrder: e }), Qe()) : Ta({ sumOrder: e });
  _e.addEventListener("keydown", (t) => {
    var f;
    const e = t.target.closest("[data-he-grip]");
    if (!e || !["ArrowUp", "ArrowDown"].includes(t.key)) return;
    t.preventDefault();
    const a = e.closest("[data-he-id]"), r = a.parentElement, s = Wf(r), c = s.indexOf(a.dataset.heId), p = c + (t.key === "ArrowUp" ? -1 : 1);
    p < 0 || p >= s.length || (s.splice(p, 0, s.splice(c, 1)[0]), Nd(r, s), (f = _e.querySelector('[data-he-list="' + r.dataset.heList + '"] [data-he-id="' + CSS.escape(a.dataset.heId) + '"] [data-he-grip]')) == null || f.focus());
  }), _e.addEventListener("pointerdown", (t) => {
    const e = t.target.closest("[data-he-grip]");
    if (!e || t.button !== 0) return;
    const a = e.closest("[data-he-list]"), r = a.dataset.heList;
    Il(t, e.closest("[data-he-id]"), "heId", (s) => Nd(a, s), (s) => _e.querySelector('[data-he-list="' + r + '"] [data-he-id="' + CSS.escape(s) + '"]'));
  }), _e.addEventListener("input", (t) => {
    if (t.target.matches("[data-he-search]")) {
      const e = t.target.selectionStart;
      er();
      const a = _e.querySelector("[data-he-search]");
      a.focus(), a.setSelectionRange(e, e);
    }
  }), _e.addEventListener("click", (t) => {
    var W, D, Q, R;
    const e = t.target, a = e.closest("[data-info]");
    if (a) {
      Od(a);
      return;
    }
    const r = e.closest("[data-he-go]");
    if (r) {
      Br = r.dataset.heGo, Ga = !1, ar(), er(), Er(_e, "Edit Home page", Br, r.textContent);
      return;
    }
    if (e.closest("[data-tray-back]")) {
      ar(), Er(_e, "Edit Home page", null);
      return;
    }
    const s = e.closest("[data-he-tab]");
    if (s) {
      const $ = _e.querySelector(".hcTrayTabs .rubberIndicator"), ot = { left: $.offsetLeft, width: $.offsetWidth };
      Br = s.dataset.heTab, Ga = !1, ar(), er(), Bl(!0, ot), _e.querySelector(".tfTrayInner").scrollTop = 0;
      return;
    }
    if (e.closest("[data-he-welcome]")) {
      Ta({ welcome: !ll() });
      return;
    }
    const c = e.closest("[data-he-card]");
    if (c) {
      const $ = c.dataset.heCard, ot = ["sums", "favs"].includes($) ? ((W = St.home) == null ? void 0 : W[$]) !== !1 : !!((D = St.home) != null && D[$]);
      Ta({ [$]: !ot });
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
    const y = e.closest("[data-he-area-layout]");
    if (y) {
      Ta({ areaLayout: y.dataset.heAreaLayout });
      return;
    }
    if (e.closest("[data-he-fit]")) {
      Ta({ fitTogether: !((Q = St.home) != null && Q.fitTogether) });
      return;
    }
    const _ = e.closest("[data-he-cards-as]");
    if (_) {
      Ta({ cardsAs: _.dataset.heCardsAs });
      return;
    }
    const M = e.closest("[data-he-flag]");
    if (M) {
      const $ = M.dataset.heFlag;
      Ta({ [$]: !Vo($) }), $ === "favsTitle" && $a();
      return;
    }
    if (e.closest("[data-he-suggest]")) {
      Pr({ suggest: !Ye() });
      return;
    }
    const C = e.closest("[data-he-area]");
    if (C) {
      const $ = new Set(((R = St.home) == null ? void 0 : R.areasOff) || []), ot = C.dataset.heArea;
      $.has(ot) ? $.delete(ot) : $.add(ot), Ta({ areasOff: [...$] });
      return;
    }
    const E = e.closest("[data-he-sum]");
    if (E) {
      const $ = E.dataset.heSum, ot = !tl($), Lt = St.home || {};
      Ta(qu.includes($) ? { shownSums: ot ? [...Lt.shownSums || [], $] : (Lt.shownSums || []).filter((Ot) => Ot !== $) } : { hiddenSums: ot ? (Lt.hiddenSums || []).filter((Ot) => Ot !== $) : [...Lt.hiddenSums || [], $] });
      return;
    }
    const I = e.closest("[data-he-remove]");
    if (I) {
      Pr({ favourites: He().filter(($) => $ !== I.dataset.heRemove) });
      return;
    }
    if (e.closest("[data-he-add]")) {
      Ga = !Ga, er(), Ga && _e.querySelector("[data-he-search]").focus({ preventScroll: !0 });
      return;
    }
    const B = e.closest("[data-he-pick-id]");
    B && (Ga = !1, _e.querySelector("[data-he-search]").value = "", Pr({ favourites: [...He(), B.dataset.hePickId] }));
  });
  function Oe() {
    var _, M, C;
    const t = wa && h.classList.contains("tfBoard");
    if (Yt.classList.toggle("open", t), Yt.classList.toggle("tucked", t && _o), Yt.toggleAttribute("inert", !t), t || (Go = !1), jd(), !t) return;
    const e = Yt.querySelector("[data-tray-tuck]");
    e.innerHTML = _o ? Tc : Oc, e.setAttribute("aria-expanded", String(!_o)), e.setAttribute("aria-label", _o ? "Show the edit tray" : "Tuck the edit tray away");
    const a = pe().hidden.filter((E) => !qo.includes(E) && Xn().some((I) => I.key === E)), r = (E, I) => '<button class="tfTrayCard" type="button" data-tray-card="' + F(E) + '" aria-label="' + F(za(E)) + ": drag it onto the board, or press to " + I + '"><span class="tfTrayGrip" aria-hidden="true">' + Ti + "</span>" + F(za(E)) + "</button>", s = a.filter((E) => !Oo.includes(E)), c = Oo.filter((E) => a.includes(E));
    co("welcome", '<div class="hcHeLine"><span class="activityRowName">Welcome message</span>' + tr("welcome") + '<button class="switch' + (pe().welcome ? " on" : "") + '" type="button" role="switch" aria-checked="' + !!pe().welcome + '" aria-label="Welcome message" data-dash-welcome></button></div><div class="hcHeLine"><span class="activityRowName">Show summaries</span><button class="switch' + ((_ = St.dash) != null && _.sumsOff ? "" : " on") + '" type="button" role="switch" aria-checked="' + !((M = St.dash) != null && M.sumsOff) + '" aria-label="Show summaries" data-dash-sums></button></div>'), requestAnimationFrame(() => Cl(!1)), co("cards", '<div class="sectionLabel">Hidden and new cards</div>' + (s.length ? '<div class="tfTrayCards">' + s.map((E) => r(E, "put it back")).join("") + "</div>" : '<p class="tfTrayNote">Cards you hide, and new ones, wait here.</p>')), co("weather", '<div class="sectionLabel">Weather</div>' + (c.length ? `<p class="tfTrayNote">The Weather page's widgets. Drag one onto the board, or press to add it.</p><div class="tfTrayCards">` + c.map((E) => r(E, "add it")).join("") + "</div>" : '<p class="tfTrayNote">Every weather widget is on the board.</p>')), co("phone", '<div class="sectionLabel">Phone</div><p class="tfTrayNote">' + (pe().phone ? "Phones have an order of their own." : "Phones follow the board's order.") + '</p><button class="pill tfTrayAdd" type="button" data-phone-toggle aria-pressed="' + Go + '">' + (Go ? "Hide the phone" : "Show the phone") + "</button>");
    const p = new Set(St.favHidden || []), f = He(), u = [...f, ...[...p].filter((E) => !f.includes(E) && k[E])];
    co("favs", u.map((E) => Ff(E, p.has(E), f.includes(E))).join("") || '<li class="tfTrayNote">No favourites yet.</li>'), Yt.querySelector('[data-pick="tiles"]').hidden = !zo, Yt.querySelector("[data-tile-add]").setAttribute("aria-expanded", String(zo)), zo && co("tilepick", Tl(Yt.querySelector("[data-tile-search]").value, (E) => Vr.includes(E.split(".")[0]), new Set(ns()), "data-tile-pick")), Yt.querySelector('[data-tray="roompick"]').hidden = !fi, Yt.querySelector("[data-room-add]").setAttribute("aria-expanded", String(fi));
    const y = new Set(((C = St.dash) == null ? void 0 : C.areasOff) || []);
    if (co("areas", Tt(re).map((E) => '<li class="hcHeRow" data-area-id="' + F(E.id) + '"><button class="tfTrayBtn hcHeGrip" type="button" data-area-grip aria-label="Move ' + F(E.name) + '. Use the up and down arrows">' + Ti + '</button><span class="tfIcon"><span class="tfAreaGlyph"' + xe("area:" + E.id, E.icon || "mdi:texture-box", E.name) + '></span></span><span class="activityRowName">' + F(E.name) + '</span><button class="switch' + (y.has(E.id) ? "" : " on") + '" type="button" role="switch" aria-checked="' + !y.has(E.id) + '" aria-label="Show ' + F(E.name) + ' in the Areas card" data-area-on="' + F(E.id) + '"></button></li>').join("")), fi) {
      const E = new Set(ns());
      co("roompick", Tt(re).filter((I) => !E.has("room:" + I.id)).map((I) => '<li><button class="tfTrayPickItem" type="button" data-room-pick="' + F(I.id) + '"><span class="tfIcon"><span class="tfAreaGlyph"' + xe("area:" + I.id, I.icon || "mdi:texture-box", I.name) + '></span></span><span class="tfTrayName"><span class="activityRowName">' + F(I.name) + "</span></span></button></li>").join("") || '<li class="tfTrayNote">Every area is on the board.</li>');
    }
    Yt.querySelector('[data-pick="favs"]').hidden = !jo, Yt.querySelector("[data-fav-add]").setAttribute("aria-expanded", String(jo)), jo && co("pick", Tl(Yt.querySelector("[data-fav-search]").value, (E) => Ed.test(E), new Set(He()), "data-fav-pick")), co("favtitle", '<div><strong>Title</strong><div class="status">Favourites, at the top of the card.</div></div><button class="switch' + (as() ? " on" : "") + '" type="button" role="switch" aria-checked="' + as() + '" data-fav-title aria-label="Title"></button>'), co("suggest", '<div><strong>Show suggestions</strong><div class="status">Fills the card after your favourites.</div></div><button class="switch' + (Ye() ? " on" : "") + '" type="button" role="switch" aria-checked="' + Ye() + '" data-fav-suggest aria-label="Show suggestions"></button>');
  }
  const or = (t) => {
    St = { ...St, ...t }, Oa(), Ne(), Oe();
  };
  function Id(t, e) {
    const a = St, r = new Set(St.favHidden || []);
    e ? r.delete(t) : r.add(t), or({ favHidden: [...r] }), e ? va(yt(t) + " put back") : va(yt(t) + " hidden", cs(a));
  }
  const Vf = (t) => {
    const e = St;
    or({ favourites: He().filter((a) => a !== t), favHidden: (St.favHidden || []).filter((a) => a !== t) }), va(yt(t) + " removed from favourites", cs(e));
  }, jf = (t) => {
    or({ favourites: [...He().filter((e) => e !== t), t], favHidden: (St.favHidden || []).filter((e) => e !== t) }), va(yt(t) + " added to favourites");
  };
  Yt.addEventListener("click", (t) => {
    var a, r, s;
    const e = t.target.closest("button");
    if (e) {
      if (e.hasAttribute("data-tray-tab")) {
        Dr = e.dataset.trayTab, Cl(!0), Yt.querySelector(".tfTrayInner").scrollTop = 0;
        return;
      }
      if (e.hasAttribute("data-tray-go")) {
        Dr = e.dataset.trayGo, Cl(!1), Er(Yt, "Edit custom dashboard", Dr, Bd.find(([c]) => c === Dr)[1]);
        return;
      }
      if (e.hasAttribute("data-tray-back")) {
        Er(Yt, "Edit custom dashboard", null);
        return;
      }
      if (e.hasAttribute("data-tray-done")) yl(!1);
      else if (e.hasAttribute("data-info")) Od(e);
      else if (e.hasAttribute("data-dash-sums"))
        Kn({ ...pl(), hidden: pl().hidden.filter((c) => c !== "sums"), sumsOff: !((a = St.dash) != null && a.sumsOff) }), Ne(), Oe();
      else if (e.hasAttribute("data-dash-welcome")) {
        const c = pe();
        Kn({ ...c, welcome: !c.welcome }), Ne(), Oe();
      } else if (e.hasAttribute("data-tray-tuck"))
        _o = !_o, Oe();
      else if (e.hasAttribute("data-phone-toggle"))
        Go = !Go, Oe(), Go && ((r = xa.querySelector("[data-phone-key]")) == null || r.focus({ preventScroll: !0 }));
      else if (e.dataset.trayCard)
        t.detail === 0 && (xl(e.dataset.trayCard), Oe());
      else if (e.dataset.favEye) Id(e.dataset.favEye, e.getAttribute("aria-pressed") !== "true");
      else if (e.dataset.favRemove) Vf(e.dataset.favRemove);
      else if (e.hasAttribute("data-fav-add"))
        jo = !jo, Oe(), jo && Yt.querySelector("[data-fav-search]").focus({ preventScroll: !0 });
      else if (e.dataset.favPick) jf(e.dataset.favPick);
      else if (e.hasAttribute("data-tile-add"))
        zo = !zo, Oe(), zo && Yt.querySelector("[data-tile-search]").focus({ preventScroll: !0 });
      else if (e.dataset.tilePick) Ld(e.dataset.tilePick);
      else if (e.hasAttribute("data-room-add"))
        fi = !fi, Oe();
      else if (e.dataset.roomPick) Ld("room:" + e.dataset.roomPick);
      else if (e.dataset.areaOn) {
        const c = new Set(((s = St.dash) == null ? void 0 : s.areasOff) || []);
        c.has(e.dataset.areaOn) ? c.delete(e.dataset.areaOn) : c.add(e.dataset.areaOn), Kn({ ...pe(), areasOff: [...c] }), Ne(), Oe();
      } else e.hasAttribute("data-fav-suggest") ? or({ suggest: !Ye() }) : e.hasAttribute("data-fav-title") && (or({ favsTitle: !as() }), $a());
    }
  }), Yt.addEventListener("input", (t) => {
    t.target.matches("[data-fav-search],[data-tile-search]") && Oe();
  });
  const Fd = (t) => {
    St = { ...St, areaOrder: t }, Oa(), Ne(), Oe();
  };
  Yt.addEventListener("keydown", (t) => {
    var p, f, u;
    const e = (f = (p = t.target).closest) == null ? void 0 : f.call(p, "[data-area-grip]");
    if (!e || !["ArrowUp", "ArrowDown"].includes(t.key)) return;
    t.preventDefault();
    const a = e.closest("[data-area-id]").dataset.areaId, r = Tt(re).map((y) => y.id), s = r.indexOf(a), c = s + (t.key === "ArrowUp" ? -1 : 1);
    c < 0 || c >= r.length || (r.splice(c, 0, r.splice(s, 1)[0]), Fd(r), (u = Yt.querySelector('[data-area-id="' + CSS.escape(a) + '"] [data-area-grip]')) == null || u.focus());
  }), Yt.addEventListener("pointerdown", (t) => {
    const e = t.target.closest("[data-area-grip]");
    !e || t.button !== 0 || Il(t, e.closest("[data-area-id]"), "areaId", Fd, (a) => Yt.querySelector('[data-area-id="' + CSS.escape(a) + '"]'));
  });
  const Uo = window.visualViewport, Hl = () => {
    if (!Uo) return;
    const t = Math.max(0, Math.round(window.innerHeight - Uo.height - Uo.offsetTop));
    Yt.style.bottom = t > 40 ? t + "px" : "";
  };
  Uo == null || Uo.addEventListener("resize", Hl), Uo == null || Uo.addEventListener("scroll", Hl), Yt.addEventListener("focusin", (t) => {
    var e, a;
    (a = (e = t.target).matches) != null && a.call(e, "input") && setTimeout(() => {
      Hl(), t.target.scrollIntoView({ block: "center", behavior: "smooth" });
    }, 350);
  }), Yt.addEventListener("keydown", (t) => {
    var a, r;
    const e = !!((r = (a = t.target).closest) != null && r.call(a, '[data-pick="tiles"],[data-tile-add]'));
    t.key !== "Escape" || !(e ? zo : jo) || (t.stopPropagation(), e ? zo = !1 : jo = !1, Oe(), Yt.querySelector(e ? "[data-tile-add]" : "[data-fav-add]").focus({ preventScroll: !0 }));
  });
  function qd(t, e, a, r) {
    t.preventDefault();
    const s = t.clientX, c = t.clientY;
    let p = null, f = 0;
    const u = Object.assign(document.createElement("div"), { className: "tfFavDrop" }), y = (M) => {
      if (!p) {
        if (Math.hypot(M.clientX - s, M.clientY - c) < 4) return;
        p = e.cloneNode(!0), p.classList.add("tfTrayGhost"), p.style.width = e.offsetWidth + "px", h.appendChild(p);
      }
      p.style.transform = "translate(" + (M.clientX - 24) + "px," + (M.clientY - 24) + "px)";
      const C = !_o && M.clientX >= Yt.getBoundingClientRect().left;
      if (a === "card") {
        const B = O.getBoundingClientRect(), { w: W } = gn(O.clientWidth);
        oe = !C && M.clientX >= B.left && M.clientX <= B.right && M.clientY >= B.top + mn ? { key: r, col: Math.max(0, Math.floor((M.clientX - B.left) / (W + fe))), row: Math.max(0, Math.floor((M.clientY - B.top - mn) / ja)), fromTray: !0 } : null, f || (f = requestAnimationFrame(() => {
          f = 0, Qe();
        }));
        return;
      }
      const E = O.querySelector(".tfDash-favs"), I = E == null ? void 0 : E.getBoundingClientRect();
      if (ca = null, I && !C && M.clientX >= I.left && M.clientX <= I.right && M.clientY >= I.top && M.clientY <= I.bottom) {
        let B = 1 / 0;
        E.querySelectorAll('[data-k^="fav:"]').forEach((W, D) => {
          const Q = W.getBoundingClientRect(), R = Math.hypot(M.clientX - (Q.left + Q.width / 2), M.clientY - (Q.top + Q.height / 2));
          R < B && (B = R, ca = { i: D, r: Q, after: M.clientX > Q.left + Q.width / 2 });
        }), ca || (ca = { i: 0, r: null, after: !1 });
      }
      ca != null && ca.r ? (u.isConnected || h.appendChild(u), Object.assign(u.style, { left: (ca.after ? ca.r.right : ca.r.left) - 2 + "px", top: ca.r.top + 8 + "px", height: ca.r.height - 16 + "px" })) : u.remove();
    }, _ = () => {
      if (window.removeEventListener("pointermove", y), window.removeEventListener("pointerup", _), window.removeEventListener("pointercancel", _), cancelAnimationFrame(f), p == null || p.remove(), u.remove(), a === "card") {
        if (!p) xl(r);
        else if (oe != null && oe.fromTray) {
          Qe();
          const B = za(r) + Cd(r), W = pe(), D = Jn();
          oe = null, Tr({ ...W, hidden: W.hidden.filter((Q) => Q !== r) }, D), va(B);
        }
        oe = null, Qe(), Ne(), Oe();
        return;
      }
      if (!ca) return;
      const M = new Set(St.favHidden || []);
      M.delete(r);
      const C = He().filter((B) => B !== r), E = C.filter((B) => !M.has(B)), I = E[Math.min(ca.i + (ca.after ? 1 : 0), E.length)];
      C.splice(I ? C.indexOf(I) : C.length, 0, r), ca = null, or({ favourites: C, favHidden: [...M] }), va(yt(r) + " put back");
    };
    window.addEventListener("pointermove", y), window.addEventListener("pointerup", _), window.addEventListener("pointercancel", _);
  }
  const Wd = {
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
  }, Vd = 136, zf = 288, Gf = 0.8, $f = { wx: "mdi:weather-partly-cloudy", areas: "mdi:home", favs: "mdi:star", act: "mdi:history", energy: "mdi:lightning-bolt", avg: "mdi:chart-line", aq: "mdi:air-filter", pollen: "mdi:flower-pollen", radar: "mdi:radar" }, xa = Object.assign(document.createElement("aside"), { className: "tfMiniPhone" });
  xa.setAttribute("aria-label", "Phone order"), xa.innerHTML = '<div class="tfPhoneHead"><div class="activityTitle">Phone</div><button class="tfTrayBtn" type="button" data-phone-close aria-label="Close the phone">' + Rc + '</button></div><p class="tfTrayNote" data-phone="note"></p><div class="tfPhoneScreen"><div class="tfPhoneList" data-phone="list"></div></div>', h.appendChild(xa);
  let Ol = "";
  function jd() {
    var f;
    const t = Go && wa && h.classList.contains("tfBoard") && !_o;
    if (xa.classList.toggle("open", t), xa.toggleAttribute("inert", !t), !t) return;
    const e = ul().filter((u) => !pe().hidden.includes(u.key)), a = e.length, r = (u) => Math.round(u * Gf * 10) / 10 + "px", s = (u, y) => {
      const _ = u.el.classList.contains("tfDac"), M = u.tile ? _ ? zf : Vd : Wd[u.key] || Vd;
      return '<button class="tfPhoneBlock' + (u.tile ? " tile" : "") + '" type="button" data-phone-key="' + F(u.key) + '" style="min-height:' + r(M) + '" aria-label="' + F(za(u.key) + ", " + (y + 1) + " of " + a + ". Drag, or use the arrow keys, to move it") + '"><span class="tfIcon"' + (u.tile ? xe(u.key, Ia(u.key)) : xe(u.key, $f[u.key])) + '></span><span class="tfPhoneName">' + F(za(u.key)) + "</span></button>";
    }, c = '<div class="tfPhoneTitle">' + F(((f = O.querySelector(".tfDashTitle")) == null ? void 0 : f.textContent) || "") + '</div><div class="tfPhoneBlock fixed" style="min-height:' + r(Wd.sums) + '"><span class="tfPhoneName">' + F(za("sums")) + "</span></div>" + e.map(s).join("");
    if (xa.querySelector('[data-phone="note"]').innerHTML = pe().phone ? 'Phones use this order. <button class="tfLinkBtn" type="button" data-phone-reset>Follow the board</button>' : "Phones follow the board. Drag a card to give them an order of their own.", c === Ol) return;
    Ol = c;
    const p = xa.querySelector('[data-phone="list"]');
    p.innerHTML = c, Na(p);
  }
  function zd(t, e) {
    var a;
    Kn({ ...pe(), phone: t }), Oe(), e && ((a = xa.querySelector('[data-phone-key="' + CSS.escape(e) + '"]')) == null || a.focus({ preventScroll: !0 }));
  }
  const Nl = () => [...xa.querySelectorAll("[data-phone-key]")].map((t) => t.dataset.phoneKey);
  function Uf(t, e) {
    t.preventDefault();
    const a = e.parentElement, r = xa.querySelector(".tfPhoneScreen"), s = Nl().join();
    e.classList.add("moving");
    const c = (f) => {
      const u = r.getBoundingClientRect();
      f.clientY > u.bottom - 40 ? r.scrollTop += 12 : f.clientY < u.top + 40 && (r.scrollTop -= 12);
      const y = [...a.querySelectorAll("[data-phone-key]")].find((C) => {
        const E = C.getBoundingClientRect();
        return C !== e && f.clientX >= E.left && f.clientX <= E.right && f.clientY >= E.top && f.clientY <= E.bottom;
      });
      if (!y) return;
      const _ = y.getBoundingClientRect(), M = y.classList.contains("tile") ? f.clientX < _.left + _.width / 2 : f.clientY < _.top + _.height / 2;
      a.insertBefore(e, M ? y : y.nextSibling);
    }, p = () => {
      window.removeEventListener("pointermove", c), window.removeEventListener("pointerup", p), window.removeEventListener("pointercancel", p), e.classList.remove("moving");
      const f = Nl();
      Ol = "", f.join() !== s ? zd(f) : jd();
    };
    window.addEventListener("pointermove", c), window.addEventListener("pointerup", p), window.addEventListener("pointercancel", p);
  }
  xa.addEventListener("pointerdown", (t) => {
    const e = t.target.closest("[data-phone-key]");
    e && t.button <= 0 && Uf(t, e);
  }), xa.addEventListener("click", (t) => {
    var a;
    const e = t.target.closest("button");
    if (e != null && e.hasAttribute("data-phone-close"))
      Go = !1, Oe(), (a = Yt.querySelector("[data-phone-toggle]")) == null || a.focus({ preventScroll: !0 });
    else if (e != null && e.hasAttribute("data-phone-reset")) {
      const { phone: r, ...s } = pe();
      Kn(s), Oe();
    }
  }), xa.addEventListener("keydown", (t) => {
    var p, f, u, y;
    if (t.key === "Escape") {
      t.stopPropagation(), Go = !1, Oe(), (p = Yt.querySelector("[data-phone-toggle]")) == null || p.focus({ preventScroll: !0 });
      return;
    }
    const e = (y = (u = (f = t.target).closest) == null ? void 0 : u.call(f, "[data-phone-key]")) == null ? void 0 : y.dataset.phoneKey, a = { ArrowUp: -1, ArrowLeft: -1, ArrowDown: 1, ArrowRight: 1 }[t.key];
    if (!e || !a) return;
    t.preventDefault();
    const r = Nl(), s = r.indexOf(e), c = s + a;
    c < 0 || c >= r.length || ([r[s], r[c]] = [r[c], r[s]], zd(r, e));
  });
  function Il(t, e, a, r, s) {
    t.preventDefault();
    const c = Fe.drag, p = $e(), f = 1 + c.lift / 100, u = [...e.parentElement.children].filter((_t) => _t.dataset[a]), y = u.indexOf(e), _ = u.map((_t) => _t.getBoundingClientRect()), M = u.length - 1, C = _[y].height + (u.length > 1 ? _[1].top - _[0].bottom : 0), E = (_t) => _[_t].top + _[_t].height / 2, I = t.clientY, B = _[0].top - _[y].top, W = _[M].top - _[y].top;
    let D = 0, Q = 0, R = 0, $ = 1, ot = y, Lt = 0;
    e.classList.add("hcListDragging"), u.forEach((_t) => {
      _t !== e && (_t.style.transition = p ? "none" : "transform " + c.gap + "ms " + qe.land);
    });
    const Ot = () => {
      if (Lt = requestAnimationFrame(Ot), p) {
        Q = D, e.style.transform = "translateY(" + Q + "px)";
        return;
      }
      R = wc(R, D - Q, c.pull / 100, c.keep / 100), Q += R, $ += (f - $) * 0.25;
      const _t = Math.min(Math.abs(R) / 48, 1);
      e.style.transform = "translateY(" + Q.toFixed(2) + "px) scale(" + ($ * (1 - 0.063 * _t)).toFixed(4) + "," + ($ * (1 + 0.1 * _t)).toFixed(4) + ")";
    };
    Lt = requestAnimationFrame(Ot);
    const Rt = (_t) => {
      D = Math.max(B, Math.min(W, _t.clientY - I));
      const Qt = E(y) + D, le = u.filter((me, ke) => ke !== y && E(ke) < Qt).length;
      le !== ot && (ot = le, u.forEach((me, ke) => {
        me !== e && (me.style.transform = y < ot && ke > y && ke <= ot ? "translateY(" + -C + "px)" : ot < y && ke >= ot && ke < y ? "translateY(" + C + "px)" : "");
      }));
    }, ft = () => {
      window.removeEventListener("pointermove", Rt), window.removeEventListener("pointerup", ft), window.removeEventListener("pointercancel", ft), cancelAnimationFrame(Lt);
      const _t = e.getBoundingClientRect(), Qt = e.dataset[a];
      u.forEach((Ya) => {
        Ya.style.transition = "none", Ya.style.transform = "";
      }), e.classList.remove("hcListDragging");
      const le = u.map((Ya) => Ya.dataset[a]);
      le.splice(ot, 0, le.splice(y, 1)[0]), r(le);
      const me = s(Qt) || e;
      if (requestAnimationFrame(() => u.forEach((Ya) => {
        Ya.style.transition = "";
      })), p) return;
      const ke = me.getBoundingClientRect(), da = _t.top + _t.height / 2 - (ke.top + ke.height / 2);
      me.classList.add("hcListLanding"), me.animate([{ transform: "translateY(" + da + "px) scale(" + $ + ")", filter: "drop-shadow(0 10px 30px rgba(0,0,0,.35))" }, { transform: "none", filter: "drop-shadow(0 0 0 rgba(0,0,0,0))" }], { duration: c.slide, easing: qe.land }).finished.then(() => {
        me.classList.remove("hcListLanding"), vc(me);
      }, () => me.classList.remove("hcListLanding"));
    };
    window.addEventListener("pointermove", Rt), window.addEventListener("pointerup", ft), window.addEventListener("pointercancel", ft);
  }
  function Yf(t, e) {
    Il(
      t,
      e,
      "trayFav",
      (a) => {
        const r = new Set(He());
        Al.favs = null, or({ favourites: a.filter((s) => r.has(s)) });
      },
      (a) => Yt.querySelector('[data-tray-fav="' + CSS.escape(a) + '"]')
    );
  }
  Yt.addEventListener("pointerdown", (t) => {
    if (t.button > 0) return;
    const e = t.target.closest("[data-tray-card]"), a = t.target.closest(".tfTrayFav");
    e ? qd(t, e, "card", e.dataset.trayCard) : a && t.target.closest(".tfTrayGrip") ? Yf(t, a) : a != null && a.classList.contains("off") && !t.target.closest("button") && qd(t, a, "fav", a.dataset.trayFav);
  });
  function Zf(t) {
    if (!wa || t.button !== 0 || t.target.closest("[data-board-more],.tfBoardMenu,.tfFavHides")) return;
    const e = t.target.closest(".tfBoardItem"), a = e && Xn().find((Ot) => Ot.el === e);
    if (!a || qo.includes(a.key)) return;
    const r = Zn.get(a.key), { w: s } = gn(O.clientWidth);
    if (!r) return;
    t.preventDefault(), So();
    const c = t.clientX, p = t.clientY;
    let f = !1, u = 0;
    const y = Fe.drag, _ = $e();
    let M = 0, C = 0, E = 0, I = 0, B = 0, W = 0, D = _ || y.stick === 0, Q = 0;
    const R = (Ot, Rt, ft, _t) => {
      e.style.transform = "translate(" + E.toFixed(2) + "px," + I.toFixed(2) + "px) rotate(" + Ot.toFixed(2) + "deg) rotate(" + Rt + "rad) scale(" + ft.toFixed(4) + "," + _t.toFixed(4) + ") rotate(" + -Rt + "rad)";
    }, $ = () => {
      if (Q = requestAnimationFrame($), _) {
        E = M, I = C, R(0, 0, 1, 1);
        return;
      }
      if (!D) {
        const Qt = Math.min(Math.hypot(M, C) / Math.max(1, y.stick), 1);
        E = M * 0.35, I = C * 0.35, R(0, Math.atan2(C, M), 1 + 0.155 * Qt, 1 - 0.1 * Qt);
        return;
      }
      B = wc(B, M - E, y.pull / 100, y.keep / 100), W = wc(W, C - I, y.pull / 100, y.keep / 100), E += B, I += W;
      const Ot = Math.hypot(B, W), Rt = Math.min(Ot / 48, 1), ft = Math.max(-5, Math.min(y.tilt, B * 0.32)), _t = 1 + y.lift / 100;
      R(ft, Math.atan2(W, B), _t * (1 + 0.1 * Rt), _t * (1 - 0.063 * Rt));
    }, ot = (Ot) => {
      if (M = Ot.clientX - c, C = Ot.clientY - p, !f) {
        if (Math.hypot(M, C) < 4) return;
        f = !0, oe = { key: a.key, col: r.col, row: r.row }, e.classList.add("tfDragging", "mvDrag"), Q = requestAnimationFrame($);
      }
      !D && Math.hypot(M, C) > y.stick && (D = !0, B = M * 0.085, W = C * 0.085), oe.col = Math.round((r.x + M) / (s + fe)), oe.row = Math.round((r.y + C - mn) / ja), u || (u = requestAnimationFrame(() => {
        u = 0, Qe();
      }));
    }, Lt = () => {
      var da;
      if (window.removeEventListener("pointermove", ot), window.removeEventListener("pointerup", Lt), window.removeEventListener("pointercancel", Lt), !f) return;
      const Ot = (ka) => {
        ka.preventDefault(), ka.stopImmediatePropagation();
      };
      window.addEventListener("click", Ot, { capture: !0, once: !0 }), setTimeout(() => window.removeEventListener("click", Ot, { capture: !0 }), 300), cancelAnimationFrame(u), cancelAnimationFrame(Q);
      const Rt = e.getBoundingClientRect(), ft = a.key;
      e.style.transition = "none", Qe(), e.classList.remove("tfDragging", "mvDrag"), e.style.transform = "", oe = null, Tr(pe(), Jn()), Qe(), Ne();
      const _t = (da = Xn().find((ka) => ka.key === ft)) == null ? void 0 : da.el;
      if (requestAnimationFrame(() => {
        e.style.transition = "", _t && (_t.style.transition = "");
      }), !_t || _) return;
      _t.style.transition = "none";
      const Qt = _t.getBoundingClientRect(), le = Rt.left + Rt.width / 2 - (Qt.left + Qt.width / 2), me = Rt.top + Rt.height / 2 - (Qt.top + Qt.height / 2);
      _t.style.zIndex = "20", _t.animate([{ transform: "translate(" + le + "px," + me + "px) scale(" + (1 + y.lift / 100) + ")" }, { transform: "none" }], { duration: y.slide, easing: qe.land }).finished.then(() => {
        _t.style.zIndex = "", vc(_t);
      }, () => {
        _t.style.zIndex = "";
      });
    };
    window.addEventListener("pointermove", ot), window.addEventListener("pointerup", Lt), window.addEventListener("pointercancel", Lt);
  }
  function Gd(t = !1) {
    const e = O == null ? void 0 : O.querySelector(".tfDashGraph svg[data-graph]");
    if (!(e != null && e.clientWidth)) return;
    const a = e.dataset.graph + "@" + e.clientWidth + "x" + e.clientHeight + "@" + Math.floor(Date.now() / 3e5);
    if (e.dataset.drawn === a) return;
    const r = !e.dataset.drawn;
    e.dataset.drawn = a;
    const s = td.find((c) => c.id === e.dataset.graph);
    s ? Qh(e, s).then(() => {
      (t || r) && tf(e);
    }) : vp(e.dataset.graph, e).then(() => {
      t && nd(e);
    });
  }
  function $d() {
    var u, y, _;
    zt = Ii.model(i(), { madeUp: !v }), Un(), k = zt.states, k[(u = St.sources) == null ? void 0 : u.grid] && (zt.grid = St.sources.grid), k[(y = St.sources) == null ? void 0 : y.alarm] && (zt.security.alarms = [St.sources.alarm]), Ro.forEach((M, C) => {
      const E = k[C], I = (E == null ? void 0 : E.attributes) || {};
      if (!E || Date.now() - M.at > 2 * 60 * 1e3) {
        Ro.delete(C);
        return;
      }
      M.pos != null && E.state !== "opening" && E.state !== "closing" && Math.abs(ga(C) - M.pos) < 1 && delete M.pos, M.tilt != null && Math.abs((I.current_tilt_position ?? -1) - M.tilt) < 1 && delete M.tilt, M.pos == null && M.tilt == null && Ro.delete(C);
    });
    const t = [];
    let e = 0;
    const a = ae();
    re = a.filter((M) => M.room).map((M) => M.room), re.some((M) => M.id === Xt) || (Xt = ((_ = re[0]) == null ? void 0 : _.id) || null);
    const r = Me === "weather" ? { key: "weather", name: "Weather" } : Me && a.find((M) => M.key === Me);
    if (r || (Me = null), h.classList.toggle("tfAreaOpen", !!r), h.classList.toggle("tfWeatherOpen", (r == null ? void 0 : r.key) === "weather"), h.classList.toggle("tfDash", !r), Se = /* @__PURE__ */ new Map(), zt.rooms.forEach((M) => [...M.actions, ...M.plugs, ...M.readings, ...M.openings, ...M.solar, ...M.plants.flatMap((C) => [C.id, ...C.readings])].forEach((C) => Se.set(C, M.name))), !r) return sf(t, Qi());
    if (t.push({ key: "areahead", html: Kf(r, ++e) }), r.key === "weather")
      return t.weather = ++e, t;
    const s = r.ids, c = r.room ? r.room.id : r.key, p = r.room;
    p != null && p.solar.length && t.push({ key: "energy:" + p.id, html: kr(p, ++e) }), p && (p.readings.length || p.power != null) && t.push({ key: "readings:" + p.id, html: oi(p, ++e) }), p == null || p.plants.forEach((M) => t.push({ key: "plant:" + M.id, html: Mr(M, ++e) }));
    const f = [...s, ...((p == null ? void 0 : p.plugs) || []).filter((M) => !s.includes(M))];
    return f.length && t.push({ key: "block:" + c, order: ++e, tiles: f.map((M) => ({ key: M, html: _r(M) })) }), t;
  }
  const Kf = (t, e) => '<div class="settingsHeader tfAreaHead" data-tf data-k="areahead" style="order:' + e + '"><button class="back" type="button" data-area-back aria-label="Back to the house">' + Tc + '</button><div class="settingsTitle">' + F(t.name) + "</div></div>";
  let Ud = 0, Yd = null;
  const Zd = (t) => t === "weather" ? vo.wx : t.startsWith("room:") && O.querySelector('.tfRoomTile[data-k="' + CSS.escape(t) + '"]') || O.querySelector(".tfAreas");
  function Fl(t) {
    var e, a;
    Me || (Ud = bi().scrollTop, Yd = ((e = Zd(t)) == null ? void 0 : e.getBoundingClientRect().top) ?? null), Me = t, t.startsWith("room:") && (Xt = t.slice(5)), $a(), bi().scrollTop = 0, (a = O.querySelector("[data-area-back]")) == null || a.focus({ preventScroll: !0 });
  }
  let gi = null;
  function Xf(t, e) {
    if (gi == null || gi(), e == null) return;
    const a = bi(), r = performance.now() + 1500, s = ["wheel", "touchstart", "pointerdown", "keydown"];
    let c = 0;
    const p = () => {
      cancelAnimationFrame(c), s.forEach((u) => window.removeEventListener(u, p, !0)), gi = null;
    }, f = () => {
      const u = t();
      if (u != null && u.isConnected) {
        const y = u.getBoundingClientRect().top - e;
        Math.abs(y) > 0.5 && (a.scrollTop += y);
      }
      performance.now() < r ? c = requestAnimationFrame(f) : p();
    };
    s.forEach((u) => window.addEventListener(u, p, { capture: !0, passive: !0 })), gi = p, f();
  }
  function ql() {
    var a;
    const t = Me;
    Me = null, $a(), bi().scrollTop = Ud, Xf(() => Zd(t), Yd);
    const e = t.startsWith("room:") ? O.querySelector('.tfRoomTile[data-k="' + CSS.escape(t) + '"]') || O.querySelector('.tfAreaPanel[data-area="' + CSS.escape(t.slice(5)) + '"]') : t === "weather" ? vo.wx.querySelector(".wbOpenPage") : O.querySelector('[data-k="sum:' + CSS.escape(t) + '"]');
    (a = (e == null ? void 0 : e.querySelector("[data-go]")) || e) == null || a.focus({ preventScroll: !0 });
  }
  const Jf = (t) => t.wrap ? t.wrap(t.tiles.map((e) => e.html).join(""), t) : '<div class="tfBlock" data-tf data-k="' + F(t.key) + '" style="order:' + t.order + '"><div class="tfActions">' + t.tiles.map((e) => e.html).join("") + "</div></div>", Kd = (t) => t.map((e) => e.key + (e.tiles ? "(" + e.tiles.map((a) => a.key).join(",") + ")" : "")).join(";");
  function bi() {
    for (let t = h.parentElement || h.getRootNode().host; t; t = t.parentElement || t.getRootNode().host) {
      const e = getComputedStyle(t).overflowY;
      if ((e === "auto" || e === "scroll") && t.scrollHeight > t.clientHeight) return t;
    }
    return document.scrollingElement;
  }
  function Xd(t) {
    const e = bi(), a = (f) => {
      const u = f.getBoundingClientRect();
      return u.height && u.bottom > 0 && u.top < window.innerHeight;
    }, r = [...O.children, ...O.querySelectorAll(".tfDashTiles > *")].find((f) => !f.matches(".tfDashTiles") && a(f)), s = r == null ? void 0 : r.dataset.k, c = r == null ? void 0 : r.getBoundingClientRect().top;
    t();
    const p = r != null && r.isConnected ? r : s && O.querySelector('[data-k="' + CSS.escape(s) + '"]');
    p != null && p.isConnected && c != null && (e.scrollTop += p.getBoundingClientRect().top - c);
  }
  function $a() {
    if (!m || !O) return;
    const t = $d(), e = (s) => {
      var c;
      return (((c = s.closest("[data-k]")) == null ? void 0 : c.dataset.k) || "") + "|" + s.dataset.iconFor + "|" + (s.dataset.iconName || "");
    }, a = /* @__PURE__ */ new Map();
    O.querySelectorAll("[data-tf] [data-icon-for]").forEach((s) => {
      s.firstElementChild && (a.get(e(s)) || a.set(e(s), []).get(e(s))).push(s.firstElementChild);
    }), O.querySelectorAll("[data-tf]").forEach((s) => s.remove()), _a.clear();
    const r = document.createElement("div");
    r.innerHTML = t.map((s) => s.tiles ? Jf(s) : s.html).join(""), t.forEach((s) => s.tiles ? s.tiles.forEach((c) => _a.set(c.key, c.html)) : _a.set(s.key, s.html)), Zr = Kd(t), r.querySelectorAll("[data-icon-for]").forEach((s) => {
      var p;
      const c = !s.firstElementChild && ((p = a.get(e(s))) == null ? void 0 : p.shift());
      c && s.appendChild(c);
    }), O.append(...r.children), qi(t.weather), Wi(), bl.disconnect(), Qe(), Na(O), Xl(O), V(O), dt(), yp(), Or(), pp(), lp(), requestAnimationFrame(st);
  }
  const Jd = (t) => {
    var a;
    const e = o.activeElement && t.contains(o.activeElement) ? o.activeElement : null;
    return e && { label: e.getAttribute("aria-label"), act: (a = e.dataset) == null ? void 0 : a.act };
  }, Wl = (t, e) => {
    var a;
    e && ((a = e.label && t.querySelector('[aria-label="' + CSS.escape(e.label) + '"]') || e.act && t.querySelector('[data-act="' + CSS.escape(e.act) + '"]')) == null || a.focus({ preventScroll: !0 }));
  };
  function Vl(t, e) {
    if (!t.querySelector(".tfDacPad"))
      return t.replaceWith(e), e;
    const a = t.matches(".tfDac") && t.querySelector(":scope > .tfDacPad"), r = e.querySelector(":scope > .tfDacPad");
    if (a)
      return (r == null ? void 0 : r.dataset.dac) !== a.dataset.dac ? (t.replaceWith(e), e) : (t.querySelector(":scope > .tfActionHead").replaceWith(e.querySelector(":scope > .tfActionHead")), t.classList.toggle("on", e.classList.contains("on")), ["data-light", "data-tone"].forEach((p) => e.hasAttribute(p) ? t.setAttribute(p, e.getAttribute(p)) : t.removeAttribute(p)), [...t.style].filter((p) => p.startsWith("--") && !p.startsWith("--tf-")).forEach((p) => t.style.removeProperty(p)), [...e.style].forEach((p) => t.style.setProperty(p, e.style.getPropertyValue(p))), t);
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
    return [...t.children].forEach((p, f) => Vl(p, c[f])), t;
  }
  function Qd(t, e) {
    const a = document.createElement("div");
    a.innerHTML = e;
    const r = Jd(t), s = Vl(t, a.firstElementChild);
    Na(s), Xl(s), V(s), Wl(s, r);
  }
  function Ne() {
    !m || !O || oe || Xd(Qf);
  }
  function Qf() {
    if (wo = !1, !O.querySelector("[data-tf]")) {
      $a();
      return;
    }
    const t = $d();
    if (Kd(t) !== Zr) {
      $a();
      return;
    }
    const e = (a) => ve().some((r) => {
      const s = r.slice(r.indexOf("|") + 1);
      return a === s || a.endsWith(":" + s);
    });
    t.forEach((a) => (a.tiles || [a]).forEach((r) => {
      if (_a.get(r.key) === r.html) return;
      if (e(r.key) || r.key === "areas" && to) {
        wo = !0;
        return;
      }
      const s = O.querySelector('[data-k="' + CSS.escape(r.key) + '"]');
      s && (_a.set(r.key, r.html), Qd(s, r.html), r.key.startsWith("energy:") && yp());
    })), Or(), pp(), lp(), K(), dt(), Pe == null || Pe.update(), Re == null || Re.forEach((a) => a.update()), h.classList.contains("tfDash") && os(), requestAnimationFrame(st);
  }
  const Rr = {
    light: (t) => [["Brightness", t.brightness != null ? Math.round(t.brightness / 2.55) + "%" : null], ["Colour temperature", t.color_temp_kelvin ? Number(t.color_temp_kelvin).toLocaleString() + " K" : null], ["Colour mode", t.color_mode && jt(t.color_mode)]],
    climate: (t) => [["Current temperature", je(t.current_temperature) + " °C"], ["Target", je(t.temperature) + " °C"], ["Action", jt(t.hvac_action)]],
    cover: (t) => [["Position", t.current_position != null ? t.current_position + "% open" : null], ["Tilt", t.current_tilt_position != null ? t.current_tilt_position + "% open" : null]],
    humidifier: (t) => [["Current humidity", t.current_humidity + "%"], ["Target", t.humidity + "%"], ["Mode", jt(t.mode)]],
    media_player: (t) => [["Title", t.media_title], ["Artist", t.media_artist], ["Volume", t.volume_level != null ? Math.round(t.volume_level * 100) + "%" : null], ["Source", t.source]],
    vacuum: (t) => [["Battery", t.battery_level + "%"], ["Fan speed", jt(t.fan_speed)], ["Rooms", (t.rooms || []).join(", ") || null]],
    lock: (t) => [["Changed by", t.changed_by]],
    alarm_control_panel: (t) => [["Changed by", t.changed_by]],
    valve: (t) => [["Position", t.current_position != null ? t.current_position + "% open" : null]],
    fan: (t) => [["Speed", t.percentage != null ? t.percentage + "%" : null], ["Oscillating", t.oscillating != null ? t.oscillating ? "Yes" : "No" : null], ["Direction", t.direction && jt(t.direction)]],
    water_heater: (t) => [["Current temperature", t.current_temperature != null ? t.current_temperature + " °C" : null], ["Target", t.temperature != null ? t.temperature + " °C" : null], ["Mode", t.operation_mode && jt(t.operation_mode)], ["Away", t.away_mode && jt(t.away_mode)]],
    plant: (t) => [["Moisture", t.moisture + "%"], ["Light", Number(t.brightness).toLocaleString() + " lx"], ["Temperature", je(t.temperature) + " °C"], ["Fertility", t.conductivity + " µS/cm"], ["Problems", t.problem === "none" ? "None" : jt(t.problem)]],
    weather: (t) => [["Temperature", t.temperature != null ? t.temperature + " " + (t.temperature_unit || "°C") : null], ["Humidity", t.humidity != null ? t.humidity + "%" : null], ["Wind", t.wind_speed != null ? t.wind_speed + " " + (t.wind_speed_unit || "km/h") : null], ["Pressure", t.pressure != null ? t.pressure + " " + (t.pressure_unit || "hPa") : null]]
  }, tm = (t) => fo(t) ? '<div class="tfMoreNote">Made up for this page</div>' : "";
  function em(t, e = {}, a = !1) {
    return '<div class="tfMoreList">' + t.map((r) => '<div class="tfMoreGroup"><div class="tfMoreGroupName">' + F(r.name) + '</div><div class="tfMoreTiles' + (a ? " single" : "") + '">' + r.ids.map((s) => Js(s, e)).join("") + "</div></div>").join("") + "</div>";
  }
  const At = document.createElement("div");
  At.className = "tfMoreBackdrop", At.hidden = !0, h.appendChild(At);
  const uo = document.createElement("div");
  uo.className = "tfMoreBackdrop tfMoreUnder", uo.hidden = !0, h.insertBefore(uo, At);
  const jl = (t, e) => {
    for (let a = t; a && a !== At; a = a.parentElement) {
      const r = getComputedStyle(a).overflowY;
      if ((r === "auto" || r === "scroll") && a.scrollHeight > a.clientHeight + 1 && (e < 0 ? a.scrollTop > 0 : a.scrollTop + a.clientHeight < a.scrollHeight - 1)) return !0;
    }
    return !1;
  };
  let wi = null;
  At.addEventListener("touchstart", (t) => {
    wi = { x: t.touches[0].clientX, y: t.touches[0].clientY };
  }, { passive: !0 }), At.addEventListener("touchmove", (t) => {
    var s, c;
    if (!wi || t.touches.length > 1 || (c = (s = t.target).closest) != null && c.call(s, "input,textarea,select")) return;
    const e = t.touches[0], a = wi.x - e.clientX, r = wi.y - e.clientY;
    wi = { x: e.clientX, y: e.clientY }, Math.abs(r) >= Math.abs(a) && !jl(t.target, r) && t.preventDefault();
  }, { passive: !1 }), At.addEventListener("wheel", (t) => {
    var e, a;
    Math.abs(t.deltaX) > Math.abs(t.deltaY) && ((a = (e = t.target).closest) != null && a.call(e, "[data-more-pages]")) || jl(t.target, t.deltaY) || t.preventDefault();
  }, { passive: !1 });
  const am = () => window.innerWidth <= 620;
  let ta = null;
  At.addEventListener("pointerdown", (t) => {
    const e = At.querySelector(".tfMorePair");
    !am() || !e || !e.contains(t.target) || !t.isPrimary || At._closing || t.target.closest("input,textarea,select,.tfDacPad,[data-cover-art],.tfPhys,.tfMoreSide,[data-drag],[data-blocks]") || (ta = { x: t.clientX, y: t.clientY, t: performance.now(), dy: 0, v: 0, pair: e, from: t.target, grab: t.target.matches(".tfMore") || !!t.target.closest(".tfMoreHead") });
  }, !0), At.addEventListener("pointermove", (t) => {
    if (!ta || !t.isPrimary) return;
    const e = t.clientY - ta.y, a = performance.now();
    if (!ta.on) {
      if (Math.abs(t.clientX - ta.x) > 8 || e < -8 || !ta.grab && jl(ta.from, -1)) {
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
  const tp = (t) => {
    if (!ta || !t.isPrimary) return;
    const e = ta;
    if (ta = null, !e.on) return;
    const a = (y) => {
      y.preventDefault(), y.stopImmediatePropagation();
    };
    window.addEventListener("click", a, { capture: !0, once: !0 }), setTimeout(() => window.removeEventListener("click", a, { capture: !0 }), 300);
    const r = t.type === "pointerup" && (e.dy > 120 || e.v > 0.5), s = "translateY(" + Math.max(0, e.dy) + "px)";
    if (e.pair.style.transform = "", !r || $e()) {
      r ? oc() : e.pair.animate([{ transform: s }, { transform: "none" }], { duration: 320, easing: qe.spring });
      return;
    }
    const c = ut;
    At._closing = !0, At.style.pointerEvents = "none", At.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 220, easing: qe.exit, fill: "forwards" });
    const p = e.pair.animate([{ transform: s }, { transform: "translateY(calc(100% + 40px))" }], { duration: 220, easing: qe.exit, fill: "forwards" });
    let f = !1;
    const u = () => {
      f || (f = !0, At._closing = !1, At.style.pointerEvents = "", At.getAnimations().forEach((y) => y.cancel()), e.pair.getAnimations().forEach((y) => y.cancel()), ut === c && oc());
    };
    p.finished.then(u, u), setTimeout(u, 300);
  };
  At.addEventListener("pointerup", tp), At.addEventListener("pointercancel", tp);
  function zl() {
    const t = At.querySelector(".tfMorePair"), e = At.querySelector(".tfMore");
    t == null || t.classList.toggle("over", window.innerWidth <= 620 || (window.innerWidth - e.offsetWidth) / 2 < 328);
  }
  window.addEventListener("resize", zl, { passive: !0 }), m && Yr();
  let Ao = [];
  const om = (t) => t === "favourites" || t.startsWith("summary:") || t.startsWith("group:");
  function nm(t) {
    const e = (B, W = "") => '<div class="tfMoreHead">' + (ut != null && ut.back ? '<button class="tfBack" type="button" data-more-back aria-label="Back">' + Du + "</button>" : "") + '<div class="activityTitle" id="tfMoreTitle">' + F(B) + "</div>" + W + '<button class="tfBack" type="button" data-more-close aria-label="Close">' + Dc + "</button></div>", a = (B, W) => '<div class="tfMoreNow"><div class="tfMoreState">' + F(B) + "</div></div>", r = em;
    if (t === "favourites") {
      const B = He(), W = new Set(B), D = [{ name: "Starred", ids: B }, { name: "Home", ids: zt.homeVacuums }, { name: "Security", ids: [...zt.security.alarms, ...zt.security.locks] }, ...zt.rooms.map((Q) => ({ name: Q.name, ids: [...Q.actions, ...Q.plugs] }))].map((Q, R) => R ? { ...Q, ids: Q.ids.filter(($) => !W.has($)) } : Q).filter((Q) => Q.ids.length);
      return [e("Favourites"), a(B.length ? B.length + " starred" : "None starred"), r(D, { star: !0 }, !0)];
    }
    const s = (B, { name: W = "", alert: D = !1, plain: Q = !1 } = {}) => {
      const R = Q ? [] : B.filter((Lt) => Vr.includes(Lt.split(".")[0])), $ = B.filter((Lt) => !R.includes(Lt)), ot = (Lt) => Lt.startsWith("vacuum.") && Gt(Lt).battery_level != null ? Gt(Lt).battery_level + "%" : null;
      return '<div class="tfMoreGroup">' + (W ? '<div class="tfMoreGroupName">' + F(W) + "</div>" : "") + '<div class="tfMoreActions">' + R.map((Lt) => _r(Lt, !0)).join("") + $.map((Lt) => Js(Lt, { plain: Q, alert: D, say: Q ? ot(Lt) : null })).join("") + "</div></div>";
    };
    if (t.startsWith("summary:")) {
      const B = Qi().find((R) => R.key === t.slice(8));
      if (!B) return null;
      const W = B.key === "light" ? (B.groups || []).flatMap((R) => R.ids) : [], D = W.some((R) => {
        var $;
        return (($ = k[R]) == null ? void 0 : $.state) === "on";
      }), Q = W.length ? '<button class="primary" type="button" data-acts="' + Fn(W.map((R) => ["light", D ? "turn_off" : "turn_on", R])) + '">' + (D ? "Turn all off" : "Turn all on") + "</button>" : "";
      return [e(B.name), '<div class="tfMoreNowRow">' + a(B.value) + Q + "</div>", ...(B.groups || []).map((R) => s(R.ids, { name: R.name === B.name ? "" : R.name, alert: R.alert, plain: B.plain }))];
    }
    if (t.startsWith("group:")) {
      const [, B, W] = t.split(":"), D = zt.rooms.find(($) => $.id === B), Q = D && rt(D).find(($) => $.key === W);
      if (!Q) return null;
      const R = Q.acts ? '<button class="primary" type="button" data-acts="' + Fn(Q.acts) + '">' + (Q.on ? "Turn all off" : "Turn all on") + "</button>" : "";
      return [e(D.name + " " + Q.label.toLowerCase()), '<div class="tfMoreNowRow">' + a(Q.value) + R + "</div>", s(xt(D, W))];
    }
    const c = t.split(".")[0];
    k[t];
    const p = Vr.includes(c) || Li.includes(c) ? G(t) : Gl(t), f = _m(t), u = [...f ? f.pages.map((B) => ({ name: B.name, svg: B.svg, tabs: B.tabs, html: B.space + '<div class="tfMoreCtl"' + dn(t).replace(" data-light", "") + ">" + B.rows.filter(Boolean).join("") + "</div>" })) : [{ name: "Control", svg: ra, ...wn(t) ? { tabs: rp() } : {}, html: lm(t) + (wn(t) ? us(t) : "") + (c === "plant" ? Hm(t).join("") : "") + p.sections.filter(Boolean).join("") }], { name: "Info", svg: Hc, html: Em(t) }];
    ut && ut.page == null && (ut.page = 0), ut && (ut.pages = u.length);
    const y = (ut == null ? void 0 : ut.page) || 0, _ = (ut == null ? void 0 : ut.mode) || "", M = u.length - 1, C = !!(f != null && f.infoButton), E = u.flatMap((B, W) => (C && W === M ? [] : B.tabs || [{ name: B.name, svg: B.svg }]).map((D) => ({ ...D, page: W }))), I = (B) => B.page === y && (B.mode == null || B.mode === _);
    return [
      im(t, p),
      '<div class="tfMorePages' + (f ? " tfMorePop" : "") + (_ && y === 0 ? " tfMoreHold" : "") + '" data-more-pages>' + u.map((B) => '<section class="tfMorePage" aria-label="' + B.name + '" data-mode="' + _ + '">' + B.html + "</section>").join("") + "</div>",
      // the pages' icons in place of their dots (Matt, 12 Nov): Control's sliders and Info's (i); a light's Colour its palette first
      (C ? '<div class="tfMoreFoot"><span class="tfMoreFootGap"></span>' : "") + (E.length ? '<div class="tfMoreDots tfMorePageIcons" role="tablist" aria-label="' + (C ? "Views" : "Pages") + '"><div class="rubberIndicator" aria-hidden="true"></div>' + E.map((B) => '<button type="button" role="tab" aria-selected="' + I(B) + '" aria-label="' + B.name + '" title="' + B.name + '" data-more-page="' + B.page + '"' + (B.mode != null ? ' data-more-mode="' + B.mode + '"' : "") + (I(B) ? "" : ' tabindex="-1"') + ">" + B.svg + "</button>").join("") + "</div>" : "") + (C ? '<button class="tfMoreInfoBtn" type="button" aria-label="Info" title="Info" aria-pressed="' + (y === M) + '" data-more-page="' + M + '" data-more-toggle>' + Hc + "</button></div>" : "")
    ];
  }
  const rm = (t, e) => {
    const a = t.split(".")[0], r = k[t], s = r.attributes;
    if (a === "light") return We(t);
    const c = a === "climate" ? jt(s.hvac_action || r.state) : a === "humidifier" ? jt(s.action || r.state) : a === "water_heater" ? jt(s.operation_mode || r.state) : a === "fan" && r.state === "on" && s.percentage != null ? s.percentage + "%" : (a === "valve" || a === "cover") && s.current_position != null && r.state !== "closed" ? s.current_position + "%" : We(t);
    return [e, c].filter(Boolean).join(" · ");
  };
  function im(t, e, a) {
    var p, f, u, y, _;
    const r = (p = zt.areaOf) == null ? void 0 : p.call(zt, t), s = r && (((f = zt.rooms.find((M) => M.id === r)) == null ? void 0 : f.name) || ((_ = (y = (u = i()) == null ? void 0 : u.areas) == null ? void 0 : y[r]) == null ? void 0 : _.name)) || "", c = e.button ? ro(t, e) : '<div class="tfIcon"' + xe(t, e.icon) + "></div>";
    return '<div class="tfMoreHead tfMoreTileHead' + (e.on ? " on" : "") + '"' + (e.tone ? ' data-tone="' + e.tone + '"' : "") + dn(t) + ">" + (ut != null && ut.back ? '<button class="tfBack" type="button" data-more-back aria-label="Back">' + Du + "</button>" : "") + c + '<div class="tfName"><span class="activityRowName" id="tfMoreTitle">' + F(yt(t)) + '</span><span class="activityRowMeta">' + F(rm(t, s)) + '</span></div><button class="tfBack" type="button" data-more-close aria-label="Close">' + Dc + "</button></div>";
  }
  const sm = ["lock", "alarm_control_panel", "switch", "input_boolean", "fan", "valve", "media_player", "automation", "script", "scene", "button"];
  function Gl(t) {
    var s;
    const e = t.split(".")[0], a = ((s = k[t]) == null ? void 0 : s.state) === "on", r = Li.includes(e) ? { act: Bt(e, "toggle", t), label: "Turn " + yt(t) + (a ? " off" : " on") } : e === "scene" || e === "script" ? { act: Bt(e, "turn_on", t), label: "Run " + yt(t) } : null;
    return { sections: [], on: a, button: r, icon: Ia(t) };
  }
  function lm(t) {
    const e = t.split(".")[0];
    if (sm.includes(e) || e === "light" && !zn(t)) {
      const s = Vr.includes(e) ? G(t) : Gl(t);
      return s != null && s.button ? '<div class="tfMoreSpace tfMoreSwitch' + (s.on ? " on" : "") + '"' + (s.tone ? ' data-tone="' + s.tone + '"' : "") + dn(t) + ">" + ro(t, s) + "</div>" : "";
    }
    if (e === "cover") return '<div class="tfMoreSpace tfMoreFill"><div data-cover-art="' + F(t) + '"></div></div>';
    if (e === "light" && zn(t)) return '<div class="tfMoreSpace tfMoreFill"><div class="tfDacPad" data-dac="more:' + F(t) + '"></div></div>';
    const { big: a, lines: r } = Dm(t);
    return '<div class="tfMoreSpace"><div class="tfMoreBig' + (X("pos", t) != null ? " live" : "") + '"><span class="tfMoreNum">' + F(a[0]) + "</span>" + (a[1] ? '<span class="tfMoreUnit">' + F(a[1]) + "</span>" : "") + '</div><div class="tfMoreFacts">' + r.map(([s, c]) => '<div class="tfMoreFact"><span>' + F(s) + "</span><span>" + F(c) + "</span></div>").join("") + "</div></div>";
  }
  const cm = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19,1L17.74,3.75L15,5L17.74,6.26L19,9L20.25,6.26L23,5L20.25,3.75M9,4L6.5,9.5L1,12L6.5,14.5L9,20L11.5,14.5L17,12L11.5,9.5M19,15L17.74,17.74L15,19L17.74,20.25L19,23L20.25,20.25L23,19L20.25,17.74"/></svg>', dm = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.5,12A1.5,1.5 0 0,1 16,10.5A1.5,1.5 0 0,1 17.5,9A1.5,1.5 0 0,1 19,10.5A1.5,1.5 0 0,1 17.5,12M14.5,8A1.5,1.5 0 0,1 13,6.5A1.5,1.5 0 0,1 14.5,5A1.5,1.5 0 0,1 16,6.5A1.5,1.5 0 0,1 14.5,8M9.5,8A1.5,1.5 0 0,1 8,6.5A1.5,1.5 0 0,1 9.5,5A1.5,1.5 0 0,1 11,6.5A1.5,1.5 0 0,1 9.5,8M6.5,12A1.5,1.5 0 0,1 5,10.5A1.5,1.5 0 0,1 6.5,9A1.5,1.5 0 0,1 8,10.5A1.5,1.5 0 0,1 6.5,12M12,3A9,9 0 0,0 3,12A9,9 0 0,0 12,21A1.5,1.5 0 0,0 13.5,19.5C13.5,19.11 13.35,18.76 13.11,18.5C12.88,18.23 12.73,17.88 12.73,17.5A1.5,1.5 0 0,1 14.23,16H16A5,5 0 0,0 21,11C21,6.58 16.97,3 12,3Z"/></svg>', pm = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="5" width="14" height="14" rx="4"/></svg>', um = ["light", "climate", "fan", "humidifier", "water_heater", "alarm_control_panel", "cover", "lock", "valve", "switch", "input_boolean"], Lo = (t, e) => '<div class="tfMoreField"><div class="tfMoreLabel">' + F(t) + "</div>" + e + "</div>", Ua = (t, e) => Wa("tfSeg", t, e), $l = (t, e, a, r, s, c) => '<div class="tfBar tfPopBar ' + t + '" role="slider" tabindex="0" aria-label="' + F(r) + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + Math.round(a) + '" aria-valuetext="' + F(s) + '" data-drag="' + F(t + "|" + e) + '"><i style="width:' + Math.max(0, Math.min(100, a)) + '%"><output class="tfBarVal">' + F(s) + "</output></i>" + (c ? '<span class="tfBarIcon"' + xe("", c, r) + "></span>" : "") + "</div>", Hr = (t, e) => '<div class="tfMoreSpace tfMoreSwitch' + (e.on ? " on" : "") + '"' + (e.tone ? ' data-tone="' + e.tone + '"' : "") + dn(t) + ">" + ro(t, e) + "</div>", Ul = (t, e, a) => '<div class="tfMoreSpace"><div class="tfMoreBig"><span class="tfMoreNum">' + F(t) + "</span>" + (e ? '<span class="tfMoreUnit">' + F(e) + "</span>" : "") + '</div><div class="tfMoreFacts">' + a.filter(([, r]) => r != null && r !== "").map(([r, s]) => '<div class="tfMoreFact"><span>' + F(r) + "</span><span>" + F(s) + "</span></div>").join("") + "</div></div>", ep = () => '<input class="tfMoreCode" type="password" inputmode="numeric" autocomplete="off" placeholder="Code" aria-label="Code" data-code value="' + F((ut == null ? void 0 : ut.code) || "") + '">', ps = (t, e, a, r, s) => ({ label: r, pressed: s, html: null, coded: [t, e, a].join("|") }), ap = (t, e) => '<div class="tfSeg" role="group" aria-label="' + F(t) + '">' + e.map((a) => '<button type="button" data-coded="' + F(a.coded) + '" aria-pressed="' + !!a.pressed + '">' + F(a.label) + "</button>").join("") + "</div>", op = (t, e, a) => Ua(yt(t), [{ label: "Off", act: Bt(e, "turn_off", t), pressed: !a }, { label: "On", act: Bt(e, "turn_on", t), pressed: a }]), bn = /* @__PURE__ */ new Map(), hm = [0, 33, 67, 100], fm = [{ label: "Off", a: 180 }, { label: "Low", a: 240 }, { label: "Medium", a: 300 }, { label: "High", a: 360 }];
  function wn(t, e = "phys") {
    if (!T || !k[t]) return null;
    const a = t.split(".")[0], r = k[t].attributes, s = N === "rocker" ? "rocker" : "toggle";
    return a === "light" ? e === "physon" ? s : Bn(t).some((c) => c !== "onoff") ? "lightdial" : s : a === "climate" ? Number.isFinite(Number(r.temperature)) ? "dial" : null : a === "fan" ? r.percentage != null ? "rotary" : s : ["switch", "input_boolean", "lock", "automation", "siren"].includes(a) ? s : a === "cover" ? r.current_position == null ? s : null : a === "valve" ? "guarded" : a === "scene" || a === "script" || a === "button" ? "push" : null;
  }
  const us = (t, e = "phys") => '<div class="tfMoreSpace tfPhys" data-pv="' + e + '" data-phys="' + F(t) + '"></div>', Yl = (t) => {
    const e = t.split(".")[0], a = k[t].state;
    return e === "lock" ? a === "locked" : e === "cover" ? a !== "closed" : a === "on";
  }, np = (t, e, a) => (t === "lock" ? Ze("lock", a ? "lock" : "unlock", e) : t === "cover" ? Ze("cover", a ? "open_cover" : "close_cover", e) : Ze(t, a ? "turn_on" : "turn_off", e)).catch(() => {
  }), mm = (t) => t === "lock" ? ["Locked", "Unlocked"] : t === "cover" ? ["Open", "Closed"] : ["On", "Off"], gm = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21,16.5C21,16.88 20.79,17.21 20.47,17.38L12.57,21.82C12.41,21.94 12.21,22 12,22C11.79,22 11.59,21.94 11.43,21.82L3.53,17.38C3.21,17.21 3,16.88 3,16.5V7.5C3,7.12 3.21,6.79 3.53,6.62L11.43,2.18C11.59,2.06 11.79,2 12,2C12.21,2 12.41,2.06 12.57,2.18L20.47,6.62C20.79,6.79 21,7.12 21,7.5V16.5M12,4.15L6.04,7.5L12,10.85L17.96,7.5L12,4.15M5,15.91L11,19.29V12.58L5,9.21V15.91M19,15.91V9.21L13,12.58V19.29L19,15.91Z"/></svg>', rp = (t) => [{ name: "Physical", svg: gm, mode: "phys" }, ...t != null && t.length ? t : [{ name: "Control", svg: ra, mode: "" }]], bm = (t) => t <= 0 ? 0 : t <= 33 ? 1 : t <= 67 ? 2 : 3;
  function vi(t, e) {
    const a = k[t], r = a.attributes, s = a.state === "on";
    return e === "fader" ? [s ? eo(a) / 100 : 0] : e === "dial" ? [Number(r.temperature), Number.isFinite(Number(r.current_temperature)) ? Number(r.current_temperature) : null] : e === "rotary" ? [s ? bm(Number(r.percentage) || 0) : 0] : e === "guarded" ? [a.state === "open" || a.state === "opening"] : [Yl(t)];
  }
  function wm(t, e, a = "phys") {
    const r = document.createElement("div");
    r.className = "tfMoreSpace tfPhys";
    const s = t.split(".")[0], c = k[t].attributes, p = { id: t, kind: e, pv: a, el: r, quiet: 0, timers: {} }, f = (C, E = 260, I = "one") => {
      p.quiet = performance.now() + 2500, clearTimeout(p.timers[I]), p.timers[I] = setTimeout(C, E);
    }, u = { camera: S, fill: L === "fill", label: yt(t) };
    if (e === "push" && (p.ctl = new Og(r, { ...u, onChange: () => Ze(s, s === "button" ? "press" : "turn_on", t).catch(() => {
    }) })), e === "rocker" && (p.ctl = new Lc(r, { ...u, on: Yl(t), onChange: (C) => f(() => np(s, t, C), 0) })), e === "toggle" && (p.ctl = new Mu(r, { ...u, on: Yl(t), labels: mm(s), onChange: (C) => f(() => np(s, t, C), 0) })), e === "lightdial") {
      const C = cp(r, u, t, (E, I) => f(() => ym(t, E, I).catch(() => {
      }), E === "bright" ? 260 : 300, E));
      p.ctls = C.ctls, p.sync = C.sync;
    }
    if (e === "fader" && (p.ctl = new Ng(r, { ...u, value: vi(t, e)[0], onChange: (C) => f(() => (Math.round(C * 100) ? Ze("light", "turn_on", t, { brightness_pct: Math.round(C * 100) }) : Ze("light", "turn_off", t)).catch(() => {
    })) })), e === "dial") {
      const [C, E] = vi(t, e), I = Number(c.min_temp), B = Number(c.max_temp);
      p.ctl = new ku(r, { ...u, value: C, now: E ?? C, min: Number.isFinite(I) ? I : 7, max: Number.isFinite(B) ? B : 35, onChange: (W) => f(() => Ze("climate", "set_temperature", t, { temperature: W }).catch(() => {
      }), 450) });
    }
    e === "rotary" && (p.ctl = new Ig(r, { ...u, positions: fm, index: vi(t, e)[0], onChange: (C) => f(() => (C ? Ze("fan", "set_percentage", t, { percentage: hm[C] }) : Ze("fan", "turn_off", t)).catch(() => {
    })) })), e === "guarded" && (p.ctl = new Fg(r, { ...u, on: vi(t, e)[0], onChange: (C) => f(() => Ze("valve", C ? "open_valve" : "close_valve", t).catch(() => {
    }), 0) })), p.ctls || (p.ctls = [p.ctl], p.sync = () => p.ctl.show(...vi(t, e))), p.fit = () => p.ctls.forEach((C) => {
      const E = C.svg.parentElement.getBoundingClientRect();
      C.setBox(E.width, E.height);
    });
    const y = new ResizeObserver(p.fit);
    p.ctls.forEach((C) => y.observe(C.svg.parentElement)), p.ro = y;
    const _ = "phys|" + t;
    r.addEventListener("pointerdown", () => {
      Pa.add(_), Vt(_);
    });
    const M = () => {
      Pa.has(_) && (Pa.delete(_), wo && Ne());
    };
    return r.addEventListener("pointerup", M), r.addEventListener("pointercancel", M), p;
  }
  function ip(t) {
    t.querySelectorAll("[data-phys]").forEach((e) => {
      const a = e.dataset.phys, r = e.dataset.pv || "phys", s = wn(a, r), c = a + "|" + r;
      if (!s) {
        e.remove();
        return;
      }
      let p = bn.get(c);
      (!p || p.kind !== s) && (p = wm(a, s, r), bn.set(c, p)), p.el.dataset.pv = r, e.replaceWith(p.el), p.fit(), sp(p);
    });
  }
  function sp(t) {
    !k[t.id] || performance.now() < t.quiet || t.sync();
  }
  const lp = () => {
    bn.forEach((t, e) => {
      var a;
      t.el.isConnected ? sp(t) : ((a = t.ro) == null || a.disconnect(), bn.delete(e));
    });
  }, vm = {
    bright: () => ({ min: 0, max: 100, step: 1, tick: 2, major: 25, now: 0, labelOf: (t) => t % 50 === 0 ? t + "%" : null, title: "Brightness" }),
    colour: () => ({ min: 0, max: 360, step: 5, tick: 10, major: 3, tint: (t) => "hsl(" + t + ",100%,55%)", labelOf: () => null, title: "Colour" }),
    warm: (t) => {
      const [e, a] = xo(t);
      return { min: e, max: a, step: 50, tick: 100, major: 5, tint: Sm, labelOf: () => null, title: "Tone", reverse: !0 };
    }
    // white on the left to orange on the right // no numbers on it (Matt, 25 Nov): the colours say it
  };
  function cp(t, e, a, r) {
    const s = a ? Bn(a) : ["hs", "color_temp"], c = s.some((I) => oo.includes(I)), p = s.includes("color_temp"), f = (I) => {
      if (!a) return { bright: 64, colour: 30, warm: 3e3 }[I];
      const [B, , W, D] = Mm(a);
      return I === "bright" ? Math.round(B * 100) : I === "colour" ? W ?? 30 : D ?? Math.round(xo(a).reduce((Q, R) => Q + R) / 2);
    };
    let u = c ? "colour" : p ? "warm" : null;
    const y = (I) => ({ ...vm[I](a), value: f(I) }), _ = document.createElement("div");
    _.className = "tfPhysLightDial", t.appendChild(_);
    const M = document.createElement("div");
    M.className = "tfPhysCell dial", _.appendChild(M);
    const C = new qg(M, {
      ...e,
      bright: y("bright"),
      second: u ? y(u) : null,
      onChange: (I, B) => r(I === "bright" ? "bright" : u, B)
    }), E = [C];
    if (c && p) {
      const I = document.createElement("div");
      I.className = "tfPhysCell mini", _.appendChild(I);
      const B = new Lc(I, {
        ...e,
        label: "Outer ring sets colour or tone",
        on: !0,
        labels: ["Colour", "Tone"],
        textSize: 9,
        bare: !0,
        onChange: (W) => {
          u = W ? "colour" : "warm", C.setSecond(y(u));
        }
      });
      E.push(B);
    }
    return { ctls: E, sync: () => {
      a && (C.show("bright", f("bright")), u && C.show("second", f(u)));
    } };
  }
  const ym = (t, e, a) => {
    var r;
    return e === "bright" ? a ? Ze("light", "turn_on", t, { brightness_pct: a }) : Ze("light", "turn_off", t) : e === "colour" ? Ze("light", "turn_on", t, { hs_color: [a % 360, ((r = k[t].attributes.hs_color) == null ? void 0 : r[1]) || 100] }) : Ze("light", "turn_on", t, { color_temp_kelvin: a });
  }, xm = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="M12 2a10 10 0 1 1 0 20a10 10 0 0 1 0-20Zm0 3a7 7 0 1 0 0 14a7 7 0 0 0 0-14Zm-1 2h2v5h-2Z"/></svg>', km = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 15h12a3 3 0 0 1 0 6H6a3 3 0 0 1 0-6Zm5-11h2v10h-2Zm1-2a2.5 2.5 0 1 1 0 5a2.5 2.5 0 0 1 0-5Z"/></svg>', Mm = (t) => {
    const e = k[t], a = e.attributes, r = e.state === "on", s = a.hs_color ? Math.round(a.hs_color[0] / 5) * 5 : null, c = a.color_temp_kelvin ? Math.round(a.color_temp_kelvin / 50) * 50 : null;
    return [eo(e) / 100, r, s, c];
  }, Sm = (t) => {
    const e = t / 100, a = (p) => Math.max(0, Math.min(255, Math.round(p))), r = e <= 66 ? 255 : 329.698727446 * Math.pow(e - 60, -0.1332047592), s = e <= 66 ? 99.4708025861 * Math.log(e) - 161.1195681661 : 288.1221695283 * Math.pow(e - 60, -0.0755148492), c = e >= 66 ? 255 : e <= 19 ? 0 : 138.5177312231 * Math.log(e - 10) - 305.0447927307;
    return "rgb(" + a(r) + "," + a(s) + "," + a(c) + ")";
  };
  function _m(t) {
    const e = Tm(t);
    if (e && wn(t) && t.startsWith("light.") && wn(t) === "lightdial") {
      const a = e.pages[0].tabs || [], r = (s) => a.find((c) => c.mode === s);
      e.pages[0].space += us(t, "phys") + us(t, "physon"), e.pages[0].tabs = [{ name: "Dial", svg: xm, mode: "phys" }, { name: "On and off", svg: km, mode: "physon" }, r("dac"), r("") || { name: "Sliders", svg: ra, mode: "" }, r("colour")].filter(Boolean);
    } else e && wn(t) && (e.pages[0].space += us(t), e.pages[0].tabs = rp(e.pages[0].tabs));
    return e;
  }
  const Cm = [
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
  ], Am = (t) => {
    var e;
    return ((e = Cm.find(([a]) => a.test(t.toLowerCase()))) == null ? void 0 : e[1]) || "mdi:creation";
  };
  function Lm(t) {
    var f;
    const e = Gt(t), a = ((f = k[t]) == null ? void 0 : f.state) === "on", r = (e.effect_list || []).filter((u) => u && !/^(none|off)$/i.test(u)), s = Object.keys(k).filter((u) => u.startsWith("scene.") && (Gt(u).entity_id || []).includes(t)).sort((u, y) => yt(u).localeCompare(yt(y)));
    if (!r.length && !s.length) return "";
    const c = (u, y, _, M, C) => '<button class="tfFx" type="button" aria-pressed="' + C + '" data-act="' + M + '"><span class="tfIcon"' + xe(_, y, u) + '></span><span class="tfFxName">' + F(u) + "</span></button>", p = (u, y) => '<div class="tfFxGroup"><div class="tfMoreGroupName">' + u + '</div><div class="tfFxGrid">' + y.join("") + "</div></div>";
    return '<div class="tfFxSpace">' + (r.length ? p("Effects", r.map((u) => c(u, Am(u), "", Bt("light", "turn_on", t, { effect: u }), a && e.effect === u))) : "") + (s.length ? p("Scenes", s.map((u) => c(yt(u), Gt(u).icon || "mdi:palette", u, Bt("scene", "turn_on", u), !1))) : "") + "</div>";
  }
  function Tm(t) {
    var c, p, f;
    const e = t.split(".")[0], a = k[t], r = a.attributes;
    if (!um.includes(e)) return null;
    const s = Vr.includes(e) || Li.includes(e) ? G(t) : Gl(t);
    if (e === "light") {
      const u = a.state === "on", y = Bn(t), [_, M] = xo(t), C = X("bright", t, u ? eo(a) : 0), E = X("ctf", t, u && r.color_mode === "color_temp" ? r.color_temp_kelvin : null), I = X("huev", t, u && oo.includes(r.color_mode) && r.hs_color ? r.hs_color[0] : null), B = y.includes("color_temp"), W = y.some((me) => oo.includes(me)), D = zn(t), Q = (me, ke, da, ka) => '<div class="tfBar tfVBar ' + me + '" data-axis="y" role="slider" tabindex="0" aria-orientation="vertical" aria-label="' + F(yt(t) + " " + ke.toLowerCase()) + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + Math.round(da) + '" data-drag="' + me + "|" + F(t) + '">' + ka + "</div>", R = (me, ke, da = "") => '<div class="tfVCol' + da + '">' + ke + "</div>", $ = R("Brightness", Q("bright", "Brightness", C, '<i style="height:' + C + '%"></i><span class="tfBarIcon"' + xe("", "mdi:white-balance-sunny", "Brightness") + "></span>")), ot = E == null ? null : (M - E) / (M - _), Lt = B ? R("Warmth", Q("ctf", "Warmth", ot == null ? 0 : ot * 100, ot == null ? "" : '<b style="top:' + Math.round((1 - ot) * 1e3) / 10 + '%"></b>'), " tfVWarm") : "", Ot = W ? R("Colour", Q("huev", "Colour", I == null ? 0 : (1 - I / 360) * 100, I == null ? "" : '<b style="top:' + Math.round(I / 360 * 1e3) / 10 + '%"></b>'), " tfVColour") : "", Rt = '<div class="tfVCols">' + $ + (Lt || Ot ? '<div class="tfVSwap">' + Lt + Ot + "</div>" : "") + "</div>", ft = D ? '<div class="tfLightPad"><div class="tfDacPad" data-dac="more:' + F(t) + '"></div></div>' : "", _t = [W && { name: "Colour", svg: dm, mode: "colour" }, D && { name: "Dual Axis Controller", svg: pm, mode: "dac" }, { name: "Sliders", svg: ra, mode: "" }].filter(Boolean), Qt = Lm(t), le = { name: "Control", svg: ra, space: '<div class="tfMoreSpace tfLightSpace">' + Rt + ft + "</div>", rows: [], tabs: _t.length > 1 || Qt ? _t : [] };
      return { infoButton: !0, pages: Qt ? [le, { name: "Effects", svg: cm, space: Qt, rows: [] }] : [le] };
    }
    if (e === "climate") {
      const u = r.target_temp_step || 0.5, y = Number(r.temperature), _ = Number(r.target_temp_low), M = Number(r.target_temp_high), C = (W) => Bt("climate", "set_temperature", t, W), E = (W, D, Q, R, $) => (D == null ? void 0 : D.length) && Lo(W, Ua(W, D.map((ot) => ({ label: jt(ot), act: Bt("climate", R, t, { [$]: ot }), pressed: (Q === "state" ? a.state : r[Q]) === ot })))), I = Number.isFinite(_) && Number.isFinite(M) && Lo("Range", '<div class="tfMoreRange">' + qa("Low", je(_) + " °C", C({ target_temp_low: _ - u, target_temp_high: M }), C({ target_temp_low: _ + u, target_temp_high: M })) + qa("High", je(M) + " °C", C({ target_temp_low: _, target_temp_high: M - u }), C({ target_temp_low: _, target_temp_high: M + u })) + "</div>"), B = Number(r.humidity);
      return { pages: [{
        name: "Control",
        svg: ra,
        space: Ul(je(r.current_temperature), "°C", [["Target", Number.isFinite(y) ? je(y) + " °C" : null], ["Humidity", r.current_humidity != null ? r.current_humidity + "%" : null], ["Action", r.hvac_action && jt(r.hvac_action)]]),
        rows: [
          Number.isFinite(y) && qa("Target temperature", je(y) + " °C", C({ temperature: y - u }), C({ temperature: y + u })),
          I,
          E("Mode", r.hvac_modes, "state", "set_hvac_mode", "hvac_mode"),
          E("Fan", r.fan_modes, "fan_mode", "set_fan_mode", "fan_mode"),
          E("Swing", r.swing_modes, "swing_mode", "set_swing_mode", "swing_mode"),
          E("Preset", r.preset_modes, "preset_mode", "set_preset_mode", "preset_mode"),
          Number.isFinite(B) && r.min_humidity != null && Lo("Humidity", qa("Target humidity", B + "%", Bt("climate", "set_humidity", t, { humidity: B - 1 }), Bt("climate", "set_humidity", t, { humidity: B + 1 })))
        ]
      }] };
    }
    if (e === "fan") {
      const u = a.state === "on", y = X("fan", t, u && Number(r.percentage) || 0), _ = r.percentage != null;
      return { pages: [{ name: "Control", svg: ra, space: Hr(t, s), rows: _ ? [
        $l("fan", t, y, yt(t) + " speed", y + "%", "mdi:fan"),
        r.oscillating != null && Lo("Oscillate", Ua("Oscillate", [{ label: "Off", act: Bt("fan", "oscillate", t, { oscillating: !1 }), pressed: !r.oscillating }, { label: "On", act: Bt("fan", "oscillate", t, { oscillating: !0 }), pressed: !!r.oscillating }])),
        r.direction && Lo("Direction", Ua("Direction", [["forward", "Forward"], ["reverse", "Reverse"]].map(([M, C]) => ({ label: C, act: Bt("fan", "set_direction", t, { direction: M }), pressed: r.direction === M })))),
        ((c = r.preset_modes) == null ? void 0 : c.length) && Lo("Preset", Ua("Preset", r.preset_modes.map((M) => ({ label: jt(M), act: Bt("fan", "set_preset_mode", t, { preset_mode: M }), pressed: r.preset_mode === M }))))
      ] : [op(t, "fan", u)] }] };
    }
    if (e === "humidifier") {
      const u = Number(r.humidity);
      return { pages: [{ name: "Control", svg: ra, space: Ul(String(r.current_humidity), "%", [["Target", Number.isFinite(u) ? u + "%" : null], ["Action", r.action && jt(r.action)]]), rows: [
        Number.isFinite(u) && qa("Target humidity", u + "%", Bt("humidifier", "set_humidity", t, { humidity: u - 1 }), Bt("humidifier", "set_humidity", t, { humidity: u + 1 })),
        ((p = r.available_modes) == null ? void 0 : p.length) && Lo("Mode", Ua("Mode", r.available_modes.map((y) => ({ label: jt(y), act: Bt("humidifier", "set_mode", t, { mode: y }), pressed: r.mode === y }))))
      ] }] };
    }
    if (e === "water_heater") {
      const u = Number(r.temperature), y = r.target_temp_step || 1;
      return { pages: [{ name: "Control", svg: ra, space: Ul(je(r.current_temperature).replace(/\.0$/, ""), "°C", [["Target", Number.isFinite(u) ? String(u).replace(/\.0$/, "") + " °C" : null], ["Mode", jt(r.operation_mode || a.state)]]), rows: [
        Number.isFinite(u) && qa("Target temperature", u + " °C", Bt("water_heater", "set_temperature", t, { temperature: u - y }), Bt("water_heater", "set_temperature", t, { temperature: u + y })),
        ((f = r.operation_list) == null ? void 0 : f.length) && Lo("Mode", Ua("Mode", r.operation_list.map((_) => ({ label: jt(_), act: Bt("water_heater", "set_operation_mode", t, { operation_mode: _ }), pressed: (r.operation_mode || a.state) === _ })))),
        r.away_mode != null && Lo("Away", Ua("Away", [{ label: "Off", act: Bt("water_heater", "set_away_mode", t, { away_mode: !1 }), pressed: r.away_mode !== "on" }, { label: "On", act: Bt("water_heater", "set_away_mode", t, { away_mode: !0 }), pressed: r.away_mode === "on" }]))
      ] }] };
    }
    if (e === "alarm_control_panel") {
      const u = [...$u, ["armed_vacation", "Vacation", "alarm_arm_vacation", 32]].filter(([, , , M]) => !M || ye(t, M)), y = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "clear", "0", "back"], _ = '<div class="tfMoreSpace tfMoreKeypad">' + ep() + '<div class="tfKeypad">' + y.map((M) => '<button type="button" data-key="' + M + '"' + (M === "back" ? ' aria-label="Delete"' : "") + ">" + (M === "clear" ? "Clear" : M === "back" ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22,3H7C6.31,3 5.77,3.35 5.41,3.88L0,12L5.41,20.11C5.77,20.64 6.31,21 7,21H22A2,2 0 0,0 24,19V5A2,2 0 0,0 22,3M22,19H7.07L2.4,12L7.06,5H22V19M10.41,17L14,13.41L17.59,17L19,15.59L15.41,12L19,8.41L17.59,7L14,10.59L10.41,7L9,8.41L12.59,12L9,15.59L10.41,17Z"/></svg>' : M) + "</button>").join("") + "</div></div>";
      return { pages: [{ name: "Control", svg: ra, space: _, rows: [ap(yt(t), u.map(([M, C, E]) => ps("alarm_control_panel", E, t, C, a.state === M)))] }] };
    }
    if (e === "cover") {
      if (r.current_position == null) return { pages: [{ name: "Control", svg: ra, space: Hr(t, s), rows: [Ua(yt(t), [{ label: "Open", act: Bt("cover", "open_cover", t), pressed: a.state !== "closed" }, { label: "Close", act: Bt("cover", "close_cover", t), pressed: a.state === "closed" }])] }] };
      const u = a.state === "opening" || a.state === "closing", y = Hn(t), _ = On(t);
      return { pages: [{ name: "Control", svg: ra, space: '<div class="tfMoreSpace tfMoreArt"><div data-cover-art="' + F(t) + '"></div></div>', rows: [
        ye(t, Ec) && Vn(t, y),
        _ != null && Lo("Tilt", $l("tiltp", t, X("tiltp", t, _), yt(t) + " tilt", Math.round(X("tiltp", t, _)) + "%")),
        Ua(yt(t), [ye(t, Ou) && { label: "Open", act: Bt("cover", "open_cover", t), disabled: y >= 100 && !u }, ye(t, Iu) && { label: "Stop", act: Bt("cover", "stop_cover", t) }, ye(t, Nu) && { label: "Close", act: Bt("cover", "close_cover", t), disabled: y <= 0 && !u }])
      ] }] };
    }
    if (e === "lock")
      return { pages: [{ name: "Control", svg: ra, space: Hr(t, s), rows: [
        ep(),
        ap(yt(t), [ps("lock", "lock", t, "Lock", a.state === "locked"), ps("lock", "unlock", t, "Unlock", a.state === "unlocked"), ye(t, Gu) && ps("lock", "open", t, "Open", a.state === "open")].filter(Boolean))
      ] }] };
    if (e === "valve") {
      const u = a.state === "open";
      if (r.current_position == null) return { pages: [{ name: "Control", svg: ra, space: Hr(t, s), rows: [Ua(yt(t), [{ label: "Open", act: Bt("valve", "open_valve", t), pressed: u }, { label: "Close", act: Bt("valve", "close_valve", t), pressed: !u }])] }] };
      const y = X("valve", t, Number(r.current_position) || 0);
      return { pages: [{ name: "Control", svg: ra, space: Hr(t, s), rows: [
        $l("valve", t, y, yt(t) + " position", Math.round(y) + "%", "mdi:valve"),
        Ua(yt(t), [{ label: "Open", act: Bt("valve", "open_valve", t) }, ye(t, 8) && { label: "Stop", act: Bt("valve", "stop_valve", t) }, { label: "Close", act: Bt("valve", "close_valve", t) }])
      ] }] };
    }
    return { pages: [{ name: "Control", svg: ra, space: Hr(t, s), rows: [op(t, e, a.state === "on")] }] };
  }
  function Dm(t) {
    var _;
    const e = k[t], a = Gt(t), r = t.split(".")[0], s = (((_ = Rr[r]) == null ? void 0 : _.call(Rr, a)) || []).filter(([, M]) => M != null && M !== ""), c = (M) => {
      const C = s.findIndex(([E]) => E === M);
      return C < 0 ? null : s.splice(C, 1)[0][1];
    }, p = (M) => {
      const C = String(M).match(/^(-?[\d.,]+)\s*(.*)$/);
      return C ? [C[1], C[2]] : [String(M), ""];
    }, f = () => [jt(String(e.state).replace(/_/g, " ")), ""];
    let u;
    r === "light" ? (c("Brightness"), u = e.state === "on" && No(t) ? [String(eo(e)), "%"] : f()) : r === "climate" ? u = p(c("Current temperature") || je(a.current_temperature) + " °C") : r === "cover" ? (c("Position"), u = a.current_position != null ? [String(ga(t)), "%"] : f()) : r === "humidifier" ? u = p(c("Current humidity") || e.state) : r === "vacuum" ? u = p(c("Battery") || e.state) : r === "plant" ? u = p(c("Moisture") || e.state) : ["media_player", "lock", "alarm_control_panel", "valve"].includes(r) ? u = f() : u = p(e.state + (a.unit_of_measurement ? " " + a.unit_of_measurement : ""));
    const y = s.length ? s.slice(0, 4) : [["State", We(t)]];
    return { big: u, lines: y };
  }
  function Em(t) {
    var y, _, M, C, E, I, B;
    const e = k[t], a = i(), r = (y = a == null ? void 0 : a.entities) == null ? void 0 : y[t], s = r != null && r.device_id ? (_ = a == null ? void 0 : a.devices) == null ? void 0 : _[r.device_id] : null, c = '<div class="tfMoreGraph"><div class="tfMoreGroupName">Last 24 hours</div><svg class="tfGraph tfDay" data-day="' + F(t) + '" role="img" aria-label="' + F(yt(t)) + ', last 24 hours"></svg></div>', p = (M = zt.areaOf) == null ? void 0 : M.call(zt, t), f = p && (((C = zt.rooms.find((W) => W.id === p)) == null ? void 0 : C.name) || ((I = (E = a == null ? void 0 : a.areas) == null ? void 0 : E[p]) == null ? void 0 : I.name)) || "", u = [
      ...((B = Rr[t.split(".")[0]]) == null ? void 0 : B.call(Rr, Gt(t))) || [],
      ["Changed", e.last_changed && Qr(Date.parse(e.last_changed))],
      ["Area", f],
      ["Device", s && (s.name_by_user || s.name)],
      ["Integration", (r == null ? void 0 : r.platform) && jt(r.platform.replace(/_/g, " "))],
      ["Entity", t]
    ].filter(([, W]) => W != null && W !== "");
    return c + '<div class="tfMoreRows">' + u.map(([W, D]) => '<div class="tfMoreRow"><span>' + F(W) + "</span><span>" + F(D) + "</span></div>").join("") + "</div>" + tm(t) + (s ? '<button class="tfDetailsBtn tfMoreLink" type="button" data-path="/config/devices/device/' + F(r.device_id) + '"><span>Device page</span>' + Oc + "</button>" : "");
  }
  const Bm = () => "";
  let Zl = "";
  function Kl(t) {
    var e;
    ut && (ut.details = t, Or(), (e = At.querySelector(t ? "[data-details-close]" : "[data-details]")) == null || e.focus({ preventScroll: !0 }));
  }
  const hs = (t) => {
    const e = k[t], a = ga(t), r = Hn(t);
    return { kind: Cc(e), name: yt(t), text: We(t), pos: a, target: Math.abs(r - a) > 0.5 ? r : null, moving: e.state === "opening" || e.state === "closing", tilt: On(t) ?? 100, canSet: ye(t, Ec) };
  };
  function Xl(t) {
    t.querySelectorAll("[data-cover-art]").forEach((e) => {
      const a = e.dataset.coverArt, r = e.dataset.artKey || "more:" + a;
      let s = Ha.get(r);
      s || (s = Ag({ onMove: (c) => yi(a, c), onSet: (c) => {
        yi(a, c), xi("pos", a);
      } }), s.coverId = a, Ha.set(r, s)), e.replaceWith(s.el), s.update(hs(a));
    });
  }
  const dp = (t) => [...Ha.values()].filter((e) => e.coverId === t), Jl = () => Ha.forEach((t) => {
    k[t.coverId] && t.update(hs(t.coverId));
  }), pp = () => {
    Ha.forEach((t, e) => {
      t.el.isConnected || (t.destroy(), Ha.delete(e));
    }), Jl();
  };
  function Or() {
    var c, p;
    if (!ut || !(om(ut.id) || k[ut.id])) {
      At.hidden = !0;
      return;
    }
    if (ve().some((f) => f.endsWith("|" + ut.id))) {
      wo = !0, Jl();
      return;
    }
    const t = nm(ut.id), e = At.querySelector(".tfMore");
    if (!t) {
      gs();
      return;
    }
    const a = Jd(At), r = Bm(ut.id), s = ut.frame ? ut.frame.wide : ut.id.startsWith("summary:") || ut.id.startsWith("group:");
    if (At.hidden || !e || t.length !== Ao.length || e.classList.contains("wide") !== s) {
      const f = ec ? ut.scroll || 0 : !At.hidden && e ? e.scrollTop : 0;
      if (At.innerHTML = '<div class="tfMorePair' + (At.hidden ? "" : " still") + '" role="dialog" aria-modal="true" aria-labelledby="tfMoreTitle"><section class="tfMore' + (s ? " wide" : "") + '"' + (ut.frame ? ' style="height:' + ut.frame.h + 'px"' : "") + ' tabindex="-1">' + t.join("") + "</section></div>", Zl = r, At.classList.toggle("wide", s), At.hidden = !1, zl(), Xl(At), ip(At), V(At), Na(At), At.querySelectorAll("[data-day]").forEach((u) => bp(u.dataset.day, u, ut.at)), fp(At), f && (At.querySelector(".tfMore").scrollTop = f), up(), Wl(At, a), !At.contains(o.activeElement)) {
        const u = At.querySelector("[data-more-close]");
        (c = u != null && u.offsetParent ? u : At.querySelector(".tfMore")) == null || c.focus({ preventScroll: !0 });
      }
    } else {
      if (t.forEach((f, u) => {
        var C, E;
        if (f === Ao[u] || f.includes("data-cover-art") || e.children[u].contains((E = (C = o.activeElement) == null ? void 0 : C.matches) != null && E.call(C, "input,select") ? o.activeElement : null)) return;
        if (ve().some((I) => e.children[u].querySelector('[data-drag="' + CSS.escape(I) + '"]'))) {
          wo = !0;
          return;
        }
        const y = document.createElement("div");
        y.innerHTML = f;
        const _ = [...e.children[u].querySelectorAll(".tfMoreCtl,.tfMorePage")].map((I) => I.scrollTop), M = Vl(e.children[u], y.firstElementChild);
        M.querySelectorAll(".tfMoreCtl,.tfMorePage").forEach((I, B) => {
          _[B] && (I.scrollTop = _[B]);
        }), Na(M), fp(M), ip(M), V(M);
      }), r !== Zl) {
        const f = At.querySelector(".tfMoreSideBody");
        f && (f.innerHTML = r), Zl = r;
      }
      e.querySelectorAll("[data-day]").forEach((f) => {
        f.innerHTML || bp(f.dataset.day, f, ut.at);
      }), up(), At.contains(o.activeElement) || Wl(At, a);
    }
    (p = At.querySelector(".tfMorePair")) == null || p.classList.toggle("details", !!(ut.details && r)), Ao = t, Jl();
  }
  function up() {
    const t = At.querySelector("[data-more-pages]");
    !t || !ut || (t.scrollTo({ left: (ut.page || 0) * t.clientWidth, behavior: "instant" }), tc(), Ql(t));
  }
  function Ql(t) {
    const e = t.children[(ut == null ? void 0 : ut.page) || 0];
    e && (t.style.height = e.scrollHeight + "px");
  }
  function tc() {
    var r;
    const t = (ut == null ? void 0 : ut.page) || 0;
    At.querySelectorAll("[data-more-page]").forEach((s) => {
      const c = Number(s.dataset.morePage) === t && (s.dataset.moreMode == null || s.dataset.moreMode === (ut.mode || ""));
      if (s.hasAttribute("data-more-toggle")) {
        s.setAttribute("aria-pressed", String(c));
        return;
      }
      s.setAttribute("aria-selected", String(c)), s.tabIndex = c ? 0 : -1;
    }), (r = At.querySelector("[data-more-pages]")) == null || r.classList.toggle("tfMoreHold", !!ut.mode && t === 0);
    const e = At.querySelector(".tfMorePageIcons>.rubberIndicator"), a = At.querySelector('.tfMorePageIcons>[aria-selected="true"]');
    e && (a != null && a.offsetWidth) ? (e.style.transition = "none", e.style.left ? Di(e, e.offsetLeft, e.offsetWidth, a.offsetLeft, a.offsetWidth) : (e.style.left = a.offsetLeft + "px", e.style.width = a.offsetWidth + "px")) : e && (e.style.width = "0");
  }
  function Pm(t, e) {
    var r, s;
    const a = At.querySelector("[data-more-pages]");
    !a || !ut || (ut.page = Math.max(0, Math.min((ut.pages || 2) - 1, t)), a.scrollTo({ left: ut.page * a.clientWidth, behavior: (r = window.matchMedia) != null && r.call(window, "(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" }), tc(), Ql(a), e && ((s = At.querySelector('.tfMoreDots [aria-selected="true"]')) == null || s.focus({ preventScroll: !0 })));
  }
  function fs(t, e, a) {
    ut && (e != null && e !== (ut.mode || "") && (ut.mode = e, At.querySelectorAll(".tfMorePage").forEach((r) => {
      r.dataset.mode = e;
    })), Pm(t, a));
  }
  let Nr = null;
  At.addEventListener("touchstart", (t) => {
    var a, r, s, c;
    const e = t.touches[0];
    Nr = (r = (a = t.target).closest) != null && r.call(a, "[data-more-pages]") && !((c = (s = t.target).closest) != null && c.call(s, "[data-drag],[data-blocks],.tfDacPad,[data-cover-art],.tfPhys")) && t.touches.length === 1 ? { x: e.clientX, y: e.clientY } : null;
  }, { passive: !0 }), At.addEventListener("touchend", (t) => {
    if (!Nr || !ut || (ut.page || 0) !== 0 || !At.querySelector("[data-more-mode]")) {
      Nr = null;
      return;
    }
    const e = t.changedTouches[0], a = e.clientX - Nr.x, r = e.clientY - Nr.y;
    if (Nr = null, Math.abs(a) < 40 || Math.abs(a) < Math.abs(r) * 1.5) return;
    const s = [...At.querySelectorAll(".tfMoreDots [data-more-mode]")].map((p) => p.dataset.moreMode), c = s.indexOf(ut.mode || "");
    a > 0 && c > 0 ? fs(0, s[c - 1]) : a < 0 && ut.mode && c < s.length - 1 && fs(0, s[c + 1]);
  }, { passive: !0 });
  let hp = 0;
  At.addEventListener("scroll", (t) => {
    var a;
    const e = t.target;
    !((a = e.matches) != null && a.call(e, "[data-more-pages]")) || !ut || (clearTimeout(hp), hp = setTimeout(() => {
      if (!ut) return;
      const r = Math.round(e.scrollLeft / Math.max(1, e.clientWidth));
      r !== (ut.page || 0) && (ut.page = r, tc(), Ql(e));
    }, 80));
  }, !0), At.addEventListener("input", (t) => {
    var e, a;
    (a = (e = t.target).matches) != null && a.call(e, "[data-code]") && ut && (ut.code = t.target.value);
  }), At.addEventListener("click", (t) => {
    const e = t.target.closest("[data-key]"), a = t.target.closest("[data-coded]");
    if (!ut || !(e || a)) return;
    const r = At.querySelector("[data-code]");
    if (e) {
      const u = e.dataset.key, y = ut.code || "";
      ut.code = u === "clear" ? "" : u === "back" ? y.slice(0, -1) : (y + u).slice(0, 12), r && (r.value = ut.code);
      return;
    }
    const [s, c, p] = a.dataset.coded.split("|"), f = ut.code;
    ut.code = "", r && (r.value = ""), Ze(s, c, p, f ? { code: f } : null).catch(() => {
    });
  }), setInterval(() => {
    ut && Or();
  }, 15 * 1e3);
  function ms(t, e) {
    var s, c;
    const a = !!(ut && e && At.contains(e)), r = a && At.querySelector(".tfMore");
    if (a && (ut.scroll = r.scrollTop), a && !ut.under) {
      const p = At.querySelector(".tfMorePair"), f = { more: ut, parts: Ao, opener: e };
      p.classList.add("still"), p.style.transform = "", p.inert = !0, uo.innerHTML = "", uo.appendChild(p), uo.classList.toggle("wide", At.classList.contains("wide")), uo.hidden = !1, At.hidden = !0, At.innerHTML = "", ut = { id: t, opener: e, back: null, frame: null, under: f, at: Number((s = e == null ? void 0 : e.dataset) == null ? void 0 : s.at) || null, mode: wn(t) ? "phys" : "" }, ac();
      return;
    }
    ut = { id: t, opener: a ? ut.opener : e, back: a ? ut : null, frame: a ? ut.frame || { wide: r.classList.contains("wide"), h: r.offsetHeight } : null, under: a ? ut.under : null, at: Number((c = e == null ? void 0 : e.dataset) == null ? void 0 : c.at) || null, mode: wn(t) ? "phys" : "" }, ac();
  }
  let ec = !1;
  function ac() {
    Ao = [], ec = !At.hidden, Ha.forEach((t, e) => {
      e !== ut.id && At.contains(t.el) && (t.destroy(), Ha.delete(e));
    }), Or(), ec = !1;
  }
  function gs() {
    if (!ut) return;
    const t = ut;
    u1(At, () => {
      ut === t && oc();
    });
  }
  function oc() {
    var r, s, c, p, f, u, y, _;
    const t = ut == null ? void 0 : ut.opener, e = ut == null ? void 0 : ut.under;
    ut = null, Ha.forEach((M, C) => {
      At.contains(M.el) && (M.destroy(), Ha.delete(C));
    }), we.forEach((M, C) => {
      /^more2?:/.test(C) && we.delete(C);
    }), At.hidden = !0, At.innerHTML = "";
    const a = { preventScroll: !0 };
    if (e) {
      const M = uo.firstElementChild;
      ut = e.more, Ao = e.parts, M && (M.inert = !1, At.appendChild(M)), At.classList.toggle("wide", uo.classList.contains("wide")), uo.hidden = !0, uo.innerHTML = "", At.hidden = !1;
      const C = At.querySelector(".tfMore");
      C && (C.scrollTop = ut.scroll || 0), Or(), (s = (r = e.opener) != null && r.isConnected ? e.opener : At.querySelector("[data-more-close]")) == null || s.focus(a);
      return;
    }
    t != null && t.isConnected ? t.focus(a) : (c = t == null ? void 0 : t.dataset) != null && c.more ? (p = O.querySelector('[data-more="' + CSS.escape(t.dataset.more) + '"]')) == null || p.focus(a) : (f = t == null ? void 0 : t.dataset) != null && f.summary ? (u = O.querySelector('[data-summary="' + CSS.escape(t.dataset.summary) + '"]')) == null || u.focus(a) : (y = t == null ? void 0 : t.hasAttribute) != null && y.call(t, "data-favs-edit") && ((_ = O.querySelector("[data-favs-edit]")) == null || _.focus(a));
  }
  const Rm = { moisture: "moisture", light: "light", brightness: "light", temperature: "temperature", fertility: "fertility", conductivity: "fertility" };
  function Hm(t) {
    const e = String(Gt(t).problem || ""), a = "sensor." + t.split(".")[1] + "_";
    return e === "none" ? [] : e.split(",").map((r) => r.trim().split(" ")).map(([r, s]) => {
      const c = Rm[r], p = a + c;
      if (!c || !k[p] || !dr[c]) return "";
      const f = Gt(p).unit_of_measurement || "", [u, y] = dr[c], _ = s === "low";
      return '<div class="tfMoreGroup tfPlantProblem"><div class="tfMoreGroupName">' + F(yt(p)) + '</div><svg class="tfGraph tfPlantGraph" data-plant-graph="' + F(p) + '" data-guide="' + (_ ? u : y) + '" data-guide-word="' + F("Wants " + (_ ? "" : "up to ") + (_ ? u : y).toLocaleString() + (f === "%" ? "%" : f ? " " + f : "") + (_ ? " or more" : "")) + '" role="img" aria-label="' + F(yt(p)) + ', last 24 hours"></svg></div>';
    }).filter(Boolean);
  }
  const fp = (t) => t.querySelectorAll("[data-plant-graph]").forEach((e) => vp(e.dataset.plantGraph, e, { guide: Number(e.dataset.guide), guideWord: e.dataset.guideWord }).then(() => nd(e)));
  function nc(t, e, a, r = {}) {
    const s = e.map((W) => W[1]).concat(r.guide != null ? [r.guide] : []), c = r.zero ? 0 : Math.min(...s), p = Math.max(...s), f = Math.max(120, t.clientWidth || 260), u = Math.max(60, t.clientHeight || 130), y = 8, _ = u - 20, M = Date.now() - 24 * 3600 * 1e3, C = 24 * 3600 * 1e3, E = (W) => Math.max(0, Math.min(f, (W - M) / C * f)), I = (W) => p === c ? (y + _) / 2 : _ - (W - c) / (p - c) * (_ - y);
    let B = "M" + E(e[0][0]).toFixed(1) + " " + I(e[0][1]).toFixed(1);
    if (e.length > 2) B = hh(e.map((W) => [E(W[0]), I(W[1])]));
    else for (let W = 1; W < e.length; W++) B += r.smooth ? "L" + E(e[W][0]).toFixed(1) + " " + I(e[W][1]).toFixed(1) : "H" + E(e[W][0]).toFixed(1) + "V" + I(e[W][1]).toFixed(1);
    t.setAttribute("viewBox", "0 0 " + f + " " + u), t.setAttribute("aria-label", a), t.innerHTML = fh(f, y, _) + '<path d="' + B + "V" + _ + "H" + E(e[0][0]).toFixed(1) + 'Z" fill="' + (r.colour || "var(--primary)") + '" fill-opacity=".14"/><path d="' + B + '" fill="none" stroke="' + (r.colour || "var(--primary)") + '" stroke-width="' + Fe.graphs.weight + '" stroke-linejoin="round" stroke-linecap="round"/><text x="0" y="' + (u - 4) + '">24 h ago</text><text x="' + f + '" y="' + (u - 4) + '" text-anchor="end">Now</text>' + (r.guide != null ? '<line class="tfGuide" x1="0" x2="' + f + '" y1="' + I(r.guide).toFixed(1) + '" y2="' + I(r.guide).toFixed(1) + '"/><text class="tfGuideWord" x="' + f + '" y="' + (I(r.guide) < 20 ? I(r.guide) + 14 : I(r.guide) - 5).toFixed(1) + '" text-anchor="end">' + F(r.guideWord || "") + "</text>" : "");
  }
  const mp = { lock: ["unlocked", "open", "opening"], cover: ["open", "opening", "closing"], valve: ["open", "opening", "closing"], vacuum: ["cleaning", "returning"] }, Om = (t, e) => {
    const a = t.split(".")[0];
    return mp[a] ? mp[a].includes(e) : a === "alarm_control_panel" || a === "climate" || a === "media_player" ? !["off", "standby", "disarmed", "unavailable", "unknown"].includes(e) : e === "on";
  }, Nm = (t) => {
    const e = t.split(".")[0], a = Gt(t).device_class;
    return e === "binary_sensor" ? { moisture: "Wet", smoke: "Smoke", gas: "Gas", carbon_monoxide: "Carbon monoxide", safety: "Unsafe" }[a] || (Ps.includes(a) ? "Open" : "On") : { lock: "Unlocked", cover: "Open", valve: "Open", vacuum: "Cleaning", alarm_control_panel: "Armed" }[e] || "On";
  }, gp = /* @__PURE__ */ new Map();
  let Im = 0;
  async function Fm(t) {
    var s;
    let e = gp.get(t);
    if (!e || Date.now() - e.at > 60 * 1e3) {
      let c = [];
      if (fo(t) && Number.isFinite(Number((s = k[t]) == null ? void 0 : s.state))) c = wp(t).map(([p, f]) => [p, String(f)]);
      else try {
        const p = await Y({ type: "history/history_during_period", start_time: new Date(Date.now() - 864e5).toISOString(), entity_ids: [t], minimal_response: !0, no_attributes: !0, significant_changes_only: !1 });
        c = ((p == null ? void 0 : p[t]) || []).map((f) => [f.lu != null ? f.lu * 1e3 : Date.parse(f.last_updated || f.last_changed), String(f.s ?? f.state)]).filter(([f]) => Number.isFinite(f));
      } catch {
      }
      c.length || (c = (ci || []).filter((p) => p.entity_id === t).map((p) => [p.when * 1e3, String(p.state)])), e = { at: Date.now(), pts: c }, gp.set(t, e);
    }
    const a = k[t], r = e.pts.slice().sort((c, p) => c[0] - p[0]);
    return a && (!r.length || r[r.length - 1][1] !== a.state) && r.push([Date.parse(a.last_changed) || Date.now(), a.state]), r;
  }
  async function bp(t, e, a) {
    const r = await Fm(t);
    if (!e.isConnected) return;
    const s = r.map(([R, $]) => [R, Number($)]);
    if (r.length > 1 && s.every(([, R]) => Number.isFinite(R))) {
      nc(e, s, yt(t) + ", last 24 hours");
      return;
    }
    const c = Date.now(), p = c - 864e5, f = Math.max(200, e.clientWidth || 360), u = 62, y = (R) => Math.max(0, Math.min(f, (R - p) / 864e5 * f)), _ = [];
    let M = null;
    r.forEach(([R, $]) => {
      const ot = Om(t, $);
      ot && M == null ? M = Math.max(R, p) : !ot && M != null && (_.push([M, Math.max(R, p)]), M = null);
    }), M != null && _.push([M, c]);
    const C = ol(t) ? "var(--danger)" : t.startsWith("light.") ? "#ffaa00" : "var(--primary)", E = Nm(t), I = "tfDayClip" + ++Im, B = _.map(([R, $]) => E + ($ >= c - 1e3 && R <= p + 1e3 ? " all day" : $ >= c - 1e3 ? " since " + ma(R) : R <= p + 1e3 ? " until " + ma($) : " " + ma(R) + "–" + ma($)));
    let W = "", D = -1 / 0;
    _.forEach(([R], $) => {
      const ot = B[$].length * 5.4, Lt = Math.min(y(R), f - ot);
      Lt < D + 8 || (W += '<text x="' + Lt.toFixed(1) + '" y="10">' + F(B[$]) + "</text>", D = Lt + ot);
    });
    let Q = '<text x="' + f + '" y="' + (u - 2) + '" text-anchor="end">Now</text>';
    [0, 6, 12, 18].forEach((R) => {
      let $ = new Date(c).setHours(R, 0, 0, 0);
      $ > c && ($ -= 864e5), y($) > 8 && y($) < f - 34 && (Q += '<text x="' + y($).toFixed(1) + '" y="' + (u - 2) + '" text-anchor="middle">' + String(R).padStart(2, "0") + "</text>");
    }), e.setAttribute("viewBox", "0 0 " + f + " " + u), e.setAttribute("aria-label", yt(t) + ", last 24 hours: " + (B.length ? B.join(", ") : "no changes")), e.innerHTML = '<clipPath id="' + I + '"><rect x="0" y="18" width="' + f + '" height="26" rx="8"/></clipPath>' + W + '<rect x="0" y="18" width="' + f + '" height="26" rx="8" fill="var(--text)" fill-opacity=".1"/><g clip-path="url(#' + I + ')">' + _.map(([R, $]) => '<rect x="' + y(R).toFixed(1) + '" y="18" width="' + Math.max(2, y($) - y(R)).toFixed(1) + '" height="26" fill="' + C + '"/>').join("") + "</g>" + (a && a >= p ? '<line x1="' + y(a).toFixed(1) + '" x2="' + y(a).toFixed(1) + '" y1="13" y2="49" stroke="var(--text)" stroke-width="2" stroke-linecap="round"/>' : "") + Q;
  }
  function wp(t) {
    var r;
    const e = Number((r = k[t]) == null ? void 0 : r.state), a = Date.now();
    if (Gt(t).state_class === "total_increasing") {
      const s = (/* @__PURE__ */ new Date()).setHours(0, 0, 0, 0), c = Math.max(1, a - s);
      return [...Array(49)].map((p, f) => s + c * f / 48).map((p) => [p, Math.round(e * Math.pow((p - s) / c, 1.3) * 100) / 100]);
    }
    if (fo(t) && t.endsWith("_moisture")) return [...Array(48)].map((s, c) => [a - (48 - c) * 30 * 60 * 1e3, Math.round((e + 22 * Math.pow(1 - c / 48, 1.2)) * 10) / 10]);
    if (fo(t) && t.endsWith("_light")) {
      const s = (p) => {
        const f = new Date(p).getHours() + new Date(p).getMinutes() / 60;
        return Math.max(0, Math.sin((f - 6) / 14 * Math.PI));
      }, c = (p) => 0.8 + 0.2 * s(p);
      return [...Array(48)].map((p, f) => a - (48 - f) * 30 * 60 * 1e3).map((p) => [p, Math.round(e * c(p) / c(a))]);
    }
    return [...Array(48)].map((s, c) => [a - (48 - c) * 30 * 60 * 1e3, Math.round(e * (0.96 + 0.04 * Math.sin(c / 6)) * 10) / 10]);
  }
  async function vp(t, e, a = {}) {
    var I, B;
    let r = An.get(t);
    if (t.endsWith("_solar_power")) r = { at: Date.now(), points: Rp() };
    else if (fo(t)) r = { at: Date.now(), points: wp(t) };
    else if (!r || Date.now() - r.at > 5 * 60 * 1e3) {
      try {
        const W = new Date(Date.now() - 864e5).toISOString(), D = await Y({ type: "history/history_during_period", start_time: W, entity_ids: [t], minimal_response: !0, no_attributes: !0, significant_changes_only: !1 }), Q = ((D == null ? void 0 : D[t]) || []).map((R) => [R.lu != null ? R.lu * 1e3 : Date.parse(R.last_updated || R.last_changed), Number(R.s ?? R.state)]).filter(([R, $]) => Number.isFinite(R) && Number.isFinite($));
        r = { at: Date.now(), points: Q };
      } catch {
        r = { at: Date.now(), points: [] };
      }
      An.set(t, r);
    }
    const s = e || O.querySelector('[data-graph="' + CSS.escape(t) + '"]');
    if (!s) return;
    const c = k[t], p = ((I = c == null ? void 0 : c.attributes) == null ? void 0 : I.unit_of_measurement) || "", f = r.points.slice(), u = Number(c == null ? void 0 : c.state);
    if (Number.isFinite(u) && !t.endsWith("_solar_power") && f.push([Date.now(), u]), f.length < 2) {
      s.setAttribute("aria-label", yt(t) + ": no history for the last 24 hours"), s.innerHTML = '<text x="0" y="16">No history for the last 24 hours</text>';
      return;
    }
    const y = f.map((W) => W[1]), _ = Math.min(...y), M = Math.max(...y), C = (W) => W.toLocaleString(void 0, { maximumFractionDigits: Math.abs(W) >= 100 ? 0 : 1 }), E = ((B = c == null ? void 0 : c.attributes) == null ? void 0 : B.state_class) === "total_increasing";
    nc(s, f, yt(t) + ", last 24 hours: " + (E ? "+" + C(y[y.length - 1] - y[0]) : _ === M ? C(_) : C(_) + " to " + C(M)) + (p ? " " + p : ""), { smooth: t.endsWith("_solar_power"), zero: t.endsWith("_solar_power"), ...a });
  }
  function yp() {
    const t = O == null ? void 0 : O.querySelector("[data-solar]");
    if (!t) return;
    const e = Rp();
    nc(t, e, "Solar, last 24 hours: up to " + je(Math.max(...e.map((a) => a[1])), 1) + " kW", { smooth: !0, zero: !0, colour: "#ffaa00" });
  }
  function qm(t, e) {
    const a = e.entity_id, r = Ro.get(a) || {}, s = { open_cover: 100, close_cover: 0, set_cover_position: e.position, toggle: ga(a) > 0 ? 0 : 100 }[t], c = { open_cover_tilt: 100, close_cover_tilt: 0, set_cover_tilt_position: e.tilt_position }[t];
    s != null && (r.pos = s), c != null && (r.tilt = c), t === "stop_cover" && (delete r.pos, delete r.tilt), t === "stop_cover_tilt" && delete r.tilt, r.at = Date.now(), Ro.set(a, r);
  }
  function xp(t, e, a) {
    var s;
    const r = a == null ? void 0 : a.entity_id;
    return t !== "light" || typeof r != "string" || !ko[r] || !No(r) || a.brightness_pct != null || a.brightness != null ? [e, a] : e !== "turn_on" && !(e === "toggle" && ((s = k[r]) == null ? void 0 : s.state) !== "on") ? [e, a] : ["turn_on", { ...a, brightness_pct: ko[r] }];
  }
  function Ze(t, e, a, r) {
    let s = { entity_id: a, ...r || {} };
    return [e, s] = xp(t, e, s), t === "cover" && qm(e, s), Dn[a] = (Dn[a] || 0) + 1, Ge.set(Wu, JSON.stringify(Dn)), Ii.call(t, e, s) ? Promise.resolve() : Promise.resolve(J(t, e, s));
  }
  function rc(t) {
    const [e, a, r, s] = t.split("|");
    Ze(e, a, r, s ? JSON.parse(s) : null).catch(() => {
    });
  }
  function yi(t, e) {
    Ba.set("pos|" + t, e), Vt("pos|" + t), _a.delete(t), Ao = Ao.map(() => ""), [O, At].forEach((r) => r.querySelectorAll('[data-blocks="' + CSS.escape(t) + '"]').forEach((s) => Zi(s, e)));
    const a = O.querySelector('.tfAction[data-k="' + CSS.escape(t) + '"] .tfName .activityRowMeta');
    if (a && (a.textContent = Math.round(e) + "%"), (ut == null ? void 0 : ut.id) === t) {
      const r = At.querySelector(".tfMoreState"), s = At.querySelector(".tfMoreSub");
      r && (r.textContent = Math.round(e) + "%", r.classList.add("live")), s && (s.textContent = "Currently " + ga(t) + "%");
    }
    dp(t).forEach((r) => r.update(hs(t)));
  }
  const Wm = (t, e) => {
    const a = t.shiftKey ? 10 : 1, r = { ArrowUp: e + a, ArrowRight: e + a, ArrowDown: e - a, ArrowLeft: e - a, PageUp: e + 25, PageDown: e - 25, Home: 0, End: 100 }[t.key];
    return r == null ? null : Math.max(0, Math.min(100, Math.round(r)));
  };
  function Vm(t, e) {
    var B;
    const a = t.dataset.blocks;
    (B = t.setPointerCapture) == null || B.call(t, e.pointerId), Pa.add("pos|" + a), C("pos|" + a);
    const r = (W) => {
      const D = t.getBoundingClientRect();
      return Math.max(0, Math.min(100, (W.clientX - D.left) / D.width * 100));
    }, s = r(e), c = e.clientX;
    let p = !1, f = Hn(a), u = s, y = 0;
    const _ = () => {
      f = Math.abs(u - f) < 0.2 ? u : f + (u - f) * 0.14, yi(a, f), y = requestAnimationFrame(_);
    }, M = () => {
      p || (p = !0, t.classList.add("fine"), y = requestAnimationFrame(_));
    }, C = setTimeout(M, 350), E = (W) => {
      u = r(W), Math.abs(W.clientX - c) > 6 && (clearTimeout(C), M());
    }, I = () => {
      clearTimeout(C), cancelAnimationFrame(y), t.removeEventListener("pointermove", E), t.removeEventListener("pointerup", I), t.removeEventListener("pointercancel", I), t.classList.remove("fine"), Pa.delete("pos|" + a), yi(a, p ? Math.round(f) : (Math.min(3, Math.floor(s / 25)) + 1) * 25), xi("pos", a);
    };
    t.addEventListener("pointermove", E), t.addEventListener("pointerup", I), t.addEventListener("pointercancel", I);
  }
  function kp(t) {
    var e;
    Xt = t.dataset.area, O.querySelectorAll(".tfAreaPanel").forEach((a) => {
      var s;
      const r = a === t;
      a.classList.toggle("active", r), a.setAttribute("aria-expanded", String(r)), (s = a.querySelector(".panelExpanded")) == null || s.toggleAttribute("inert", !r);
    }), _a.set("areas", so(((e = O.querySelector('[data-k="areas"]')) == null ? void 0 : e.style.order) || 1)), setTimeout(() => fl(!0), 340);
  }
  function Mp(t) {
    const e = O.querySelector('.tfAreas[data-k="areas"]');
    if (!e || !t || t === Xt) return;
    const a = e.querySelector(".tfAreaStage>.tfRoomTile"), r = a && !$e() ? a.cloneNode(!0) : null, s = ie().map((y) => y.id), c = s.indexOf(t) > s.indexOf(Xt) ? 1 : -1;
    Xt = t;
    const p = so(e.style.order || 1);
    _a.set("areas", p), Qd(e, p);
    const f = O.querySelector('.tfAreas[data-k="areas"] .tfAreaStage'), u = f == null ? void 0 : f.querySelector(":scope>.tfRoomTile");
    !f || $e() || (f.style.setProperty("--dir", c), r && (r.classList.add("tfAreaGoing"), r.inert = !0, r.setAttribute("aria-hidden", "true"), f.appendChild(r), setTimeout(() => r.remove(), 340), clearTimeout(to), to = setTimeout(() => {
      to = 0, wo && Ne();
    }, 340)), u && (u.classList.add("tfAreaLand"), u.addEventListener("animationend", () => u.classList.remove("tfAreaLand"), { once: !0 })));
  }
  const jm = 40;
  function zm(t) {
    var f, u;
    if (t.pointerType === "mouse" || !t.isPrimary || !((u = (f = t.target).closest) != null && u.call(f, ".tfAreaStage")) || !wd.matches) return;
    const e = t.clientX, a = t.clientY, r = t.pointerId;
    let s = null;
    const c = (y) => {
      y.pointerId === r && !s && Math.hypot(y.clientX - e, y.clientY - a) >= Hi && (s = Math.abs(y.clientX - e) > Math.abs(y.clientY - a) ? "x" : "y");
    }, p = (y) => {
      if (y.pointerId !== r) return;
      removeEventListener("pointermove", c, !0), removeEventListener("pointerup", p, !0), removeEventListener("pointercancel", p, !0);
      const _ = y.clientX - e;
      if (y.type !== "pointerup" || s !== "x" || Math.abs(_) < jm) return;
      const M = (I) => {
        I.stopPropagation(), I.preventDefault();
      };
      o.addEventListener("click", M, { capture: !0, once: !0 }), setTimeout(() => o.removeEventListener("click", M, !0), 400);
      const C = ie(), E = C[C.findIndex((I) => I.id === Xt) + (_ < 0 ? 1 : -1)];
      E && Mp(E.id);
    };
    addEventListener("pointermove", c, !0), addEventListener("pointerup", p, !0), addEventListener("pointercancel", p, !0);
  }
  const bs = {
    bright: { value: (t, e) => Math.round(e * 100), text: (t, e) => e ? e + "%" : "Off", send: (t, e) => e > 0 ? ["light", "turn_on", { brightness_pct: e }] : ["light", "turn_off", {}] },
    ct: { value: (t, e) => {
      const [a, r] = xo(t);
      return Math.round(a + e * (r - a));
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
    ctf: { value: (t, e) => {
      const [a, r] = xo(t);
      return Math.round(r - e * (r - a));
    }, text: (t, e) => e.toLocaleString() + "k", send: (t, e) => ["light", "turn_on", { color_temp_kelvin: e }] },
    fan: { value: (t, e) => {
      const a = Gt(t).percentage_step || 1;
      return Math.round(e * 100 / a) * a;
    }, text: (t, e) => Math.round(e) + "%", send: (t, e) => ["fan", "set_percentage", { percentage: Math.round(e) }] },
    valve: { value: (t, e) => Math.round(e * 100), text: (t, e) => e + "%", send: (t, e) => ["valve", "set_valve_position", { position: e }] },
    tiltp: { value: (t, e) => Math.round(e * 100), text: (t, e) => e + "%", send: (t, e) => ["cover", "set_cover_tilt_position", { tilt_position: e }] },
    // the light popup's vertical colour (17 Nov): red at the top, through the spectrum, to red at the bottom
    huev: { value: (t, e) => Math.round((1 - e) * 360), text: () => "Colour", send: (t, e) => {
      var a;
      return ["light", "turn_on", { hs_color: [e, Math.max(60, ((a = Gt(t).hs_color) == null ? void 0 : a[1]) || 100)] }];
    } }
  };
  function ws(t, e, a, r) {
    var y;
    const s = bs[e].value(a, r);
    Ba.set(e + "|" + a, s), Vt(e + "|" + a);
    const c = Math.round(r * 100) + "%", p = t.querySelector("i");
    if (e === "tilt") {
      p.style.width = "calc((100% - 8px) * " + r + ")";
      const [_, M] = t.querySelectorAll("span");
      _.classList.toggle("lit", r > 0.08), M.classList.toggle("lit", r > 0.92), _a.delete(a), Ao = Ao.map(() => ""), dp(a).forEach((C) => C.update(hs(a)));
    } else if (t.dataset.axis === "y")
      if (p) p.style.height = c;
      else {
        let _ = t.querySelector("b");
        _ || (_ = document.createElement("b"), t.appendChild(_)), _.style.top = Math.round((1 - r) * 1e3) / 10 + "%";
      }
    else if (p) p.style.width = c;
    else {
      let _ = t.querySelector("b");
      _ || (_ = document.createElement("b"), t.appendChild(_)), _.style.left = c;
    }
    t.setAttribute("aria-valuenow", String(Math.round(r * 100)));
    const f = t.querySelector(".tfBarVal");
    f && (f.textContent = bs[e].text(a, s));
    const u = t.closest(".tfMore") ? t.closest(".tfMore").querySelector(".tfMoreState") : (y = t.closest(".tfAction")) == null ? void 0 : y.querySelector(".tfName .activityRowMeta");
    u && (u.textContent = bs[e].text(a, s));
  }
  function xi(t, e) {
    const a = t + "|" + e, r = Ba.get(a), s = Ra.get(a), [c, p, f] = bs[t].send(e, r), u = () => setTimeout(() => {
      Ra.get(a) === s && Ba.delete(a), Ne();
    }, 1500);
    Ze(c, p, e, f).then(u, u);
  }
  function Sp(t) {
    t.addEventListener("click", (e) => {
      var r;
      const a = e.target.closest("[data-act],[data-acts],[data-more],[data-more-close],[data-more-back],[data-details],[data-details-close],[data-go],[data-summary],[data-star],[data-favs-edit],[data-area-back],[data-board-more],[data-board-act],[data-board-show],[data-fav-hide],[data-energy-pick],[data-more-page],[data-path],[data-area-pick],.tfAreaPanel");
      if (la && !e.target.closest(".tfBoardMenu,[data-board-more]") && So(), !(!a || !t.contains(a) || a.disabled))
        if (a.dataset.boardMore)
          (la == null ? void 0 : la.key) === a.dataset.boardMore ? So(!0) : Lf(a.dataset.boardMore, a);
        else if (a.dataset.boardAct) Tf(la.key, a.dataset.boardAct);
        else if (a.dataset.boardShow) xl(a.dataset.boardShow);
        else if (a.dataset.favHide) Id(a.dataset.favHide, !1);
        else if (a.dataset.energyPick) ed(a.dataset.energyPick);
        else if (a.dataset.areaPick) Mp(a.dataset.areaPick);
        else if (a.dataset.act) rc(a.dataset.act);
        else if (a.hasAttribute("data-details")) Kl(!(ut != null && ut.details));
        else if (a.hasAttribute("data-details-close")) Kl(!1);
        else if (a.dataset.summary) Zc(a.dataset.summary, a);
        else if (a.dataset.star) Uc(a.dataset.star);
        else if (a.hasAttribute("data-more-back")) {
          const s = ut.id;
          ut = ut.back, ac(), (r = At.querySelector('.tfMore [data-more="' + CSS.escape(s) + '"]')) == null || r.focus({ preventScroll: !0 });
        } else a.hasAttribute("data-favs-edit") ? ms("favourites", a) : a.dataset.acts ? JSON.parse(a.dataset.acts).forEach(([s, c, p, f]) => Ze(s, c, p, f).catch(() => {
        })) : a.dataset.more ? ms(a.dataset.more, a) : a.hasAttribute("data-more-close") ? gs() : a.dataset.morePage ? fs(a.hasAttribute("data-more-toggle") && ((ut == null ? void 0 : ut.page) || 0) === Number(a.dataset.morePage) ? 0 : Number(a.dataset.morePage), a.dataset.moreMode ?? null, !0) : a.dataset.path ? Yc(a.dataset.path) : a.dataset.go ? Fl("room:" + a.dataset.go) : a.hasAttribute("data-area-back") ? ql() : a.classList.contains("tfAreaPanel") && !a.classList.contains("active") && kp(a);
    }), t.addEventListener("keydown", (e) => {
      var r, s, c, p, f, u, y;
      const a = e.target;
      if ((r = a.dataset) != null && r.more && a.tagName !== "BUTTON" && (e.key === "Enter" || e.key === " ") && (e.preventDefault(), ms(a.dataset.more, a)), (s = a.dataset) != null && s.energyPick && (e.key === "Enter" || e.key === " ") && (e.preventDefault(), ed(a.dataset.energyPick)), (c = a.classList) != null && c.contains("tfAreaPanel") && (e.key === "Enter" || e.key === " ") && (e.preventDefault(), kp(a)), (p = a.dataset) != null && p.summary && (e.key === "Enter" || e.key === " ") && (e.preventDefault(), Zc(a.dataset.summary, a)), e.key === "Escape" && la && t === O) {
        e.preventDefault(), So(!0);
        return;
      }
      if (e.key === "Escape" && wa && t === O) {
        e.preventDefault(), yl(!1), (f = l("dashEditNav")) == null || f.focus();
        return;
      }
      if (e.key === "Escape" && Me && t === O && (e.preventDefault(), ql()), (u = a.dataset) != null && u.blocks) {
        const _ = a.dataset.blocks, M = Wm(e, Math.round(Hn(_)));
        if (M == null) return;
        e.preventDefault(), yi(_, M), clearTimeout(Oi.get(_)), Oi.set(_, setTimeout(() => xi("pos", _), 500));
        return;
      }
      if ((y = a.dataset) != null && y.drag && ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"].includes(e.key)) {
        e.preventDefault();
        const [_, M] = a.dataset.drag.split("|"), C = Number(a.getAttribute("aria-valuenow")) / 100, E = e.key === "Home" ? 0 : e.key === "End" ? 1 : Math.max(0, Math.min(1, C + (e.key === "ArrowLeft" || e.key === "ArrowDown" ? -0.05 : 0.05)));
        ws(a, _, M, E), xi(_, M);
      }
    }), t.addEventListener("pointerdown", (e) => {
      var Ot;
      const a = e.target.closest("[data-blocks]");
      if (a && e.button === 0) {
        e.preventDefault(), Vm(a, e);
        return;
      }
      const r = e.target.closest("[data-drag]");
      if (!r || e.button > 0) return;
      const [s, c] = r.dataset.drag.split("|"), p = s === "bright" && !No(c), f = e.pointerType !== "mouse";
      if (p && !f) {
        rc(Bt("light", "toggle", c));
        return;
      }
      const u = s === "bright" && ((Ot = k[c]) == null ? void 0 : Ot.state) !== "on", y = s + "|" + c;
      Pa.add(y), Vt(y);
      const _ = s === "tilt" ? 4 : 0, M = r.dataset.axis === "y", C = () => M ? r.getBoundingClientRect().height : r.getBoundingClientRect().width - _ * 2, E = (Rt) => {
        const ft = r.getBoundingClientRect();
        return Math.max(0, Math.min(1, M ? 1 - (Rt.clientY - ft.top) / C() : (Rt.clientX - ft.left - _) / C()));
      };
      let I = f ? "waiting" : u ? "pressed" : "dragging", B = 0;
      const W = e.clientX, D = e.clientY, Q = (Rt, ft) => Math.hypot(Rt.clientX - W, Rt.clientY - D) > ft, R = () => {
        try {
          r.setPointerCapture(e.pointerId);
        } catch {
        }
      };
      f || (e.preventDefault(), R()), I === "dragging" && ws(r, s, c, E(e));
      const $ = () => {
        var Rt, ft;
        I = "sliding", fr = r, r.classList.add("held"), R(), (Rt = navigator.userActivation) != null && Rt.hasBeenActive && ((ft = navigator.vibrate) == null || ft.call(navigator, 8)), B = u ? (ko[c] ?? 100) / 100 : Number(r.getAttribute("aria-valuenow")) / 100;
      }, ot = (Rt) => {
        I === "waiting" && Q(Rt, Hi) ? !p && (M ? Math.abs(Rt.clientY - D) > Math.abs(Rt.clientX - W) : Math.abs(Rt.clientX - W) > Math.abs(Rt.clientY - D)) ? $() : I = "gone" : I === "pressed" && Q(Rt, 4) && (I = "dragging"), I === "sliding" ? ws(r, s, c, Math.max(0, Math.min(1, B + (M ? D - Rt.clientY : Rt.clientX - W) / C()))) : I === "dragging" && ws(r, s, c, E(Rt));
      }, Lt = (Rt) => {
        ["pointermove", "pointerup", "pointercancel"].forEach((ft, _t) => r.removeEventListener(ft, _t ? Lt : ot)), r.classList.remove("held"), fr === r && (fr = null), Pa.delete(y), I === "sliding" || I === "dragging" ? xi(s, c) : Rt.type === "pointerup" && p ? rc(Bt("light", "toggle", c)) : Rt.type === "pointerup" && u && (I === "waiting" || I === "pressed") && Ze("light", "turn_on", c).catch(() => {
        }), wo && I !== "sliding" && I !== "dragging" && Ne();
      };
      r.addEventListener("pointermove", ot), r.addEventListener("pointerup", Lt), r.addEventListener("pointercancel", Lt);
    }), t.addEventListener("touchmove", (e) => {
      fr && e.cancelable && e.preventDefault();
    }, { passive: !1 });
  }
  return O && m && (zh(), Sp(O), O.addEventListener("pointerdown", zm), Sp(At), At.addEventListener("click", (t) => {
    t.target === At && gs();
  }), (_p = o.getElementById("homeNav")) == null || _p.addEventListener("click", () => {
    Me && ql();
  }), (Cp = o.querySelector(".bottomNav")) == null || Cp.insertAdjacentHTML("beforeend", '<button class="navBtn" id="dashEditNav" type="button" title="Edit" aria-label="Edit the dashboard" aria-pressed="false" hidden>' + Bs + "</button>"), (Ap = l("dashEditNav")) == null || Ap.addEventListener("click", () => v ? Rl(!Co) : yl(!wa)), O.addEventListener("pointerdown", Zf), O.addEventListener("pointerdown", _f), O.addEventListener("click", (t) => {
    v && Co && t.target.closest(".tfBoardItem") && (t.preventDefault(), t.stopPropagation());
  }, !0), O.addEventListener("click", (t) => {
    t.target.closest("[data-hc-home-wx]") && !Co && Fl("weather");
  }), O.addEventListener("scroll", (t) => {
    var e;
    (e = t.target.classList) != null && e.contains("hcFadeList") && Sd(t.target);
  }, !0), new ResizeObserver(() => {
    h.classList.contains("tfDash") && sl() !== rl ? Ne() : os();
  }).observe(O), window.addEventListener("resize", os, { passive: !0 }), At.addEventListener("keydown", (t) => {
    var e, a;
    if (t.key === "Escape")
      t.stopPropagation(), ut != null && ut.details ? Kl(!1) : gs();
    else if ((t.key === "ArrowLeft" || t.key === "ArrowRight") && ((a = (e = t.target).closest) != null && a.call(e, ".tfMoreDots"))) {
      t.preventDefault();
      const r = [...At.querySelectorAll(".tfMoreDots [data-more-page]")], s = r.findIndex((p) => p.getAttribute("aria-selected") === "true"), c = r[Math.max(0, Math.min(r.length - 1, s + (t.key === "ArrowRight" ? 1 : -1)))];
      c && fs(Number(c.dataset.morePage), c.dataset.moreMode ?? null, !0);
    }
  })), wt(), {
    update(t) {
      if (!m) return;
      const e = !Object.keys(k).length;
      k = { ...Object.fromEntries(Object.entries(k).filter(([r]) => fo(r))), ...t || {} };
      for (const r in k) r.startsWith("light.") && k[r].state === "on" && No(r) && Wn(r, eo(k[r]));
      e ? $a() : Ne();
    },
    // the bento's animation runs while it's mounted, so it goes while the card is away
    suspend() {
      En = !0, Pe == null || Pe.destroy(), Pe = null, Re == null || Re.forEach((t) => t.destroy()), Re = null;
    },
    resume() {
      En = !1, !(!m || !(O != null && O.querySelector("[data-tf]"))) && (Ca.isConnected && qi(Ca.style.order), Wi());
    }
  };
}
const ib = "0.23.0";
function sb() {
  if (document.getElementById("homecore-fonts")) return;
  const o = document.createElement("link");
  o.id = "homecore-fonts", o.rel = "stylesheet", o.href = "https://fonts.googleapis.com/css2?family=Geist:wght@200;300;400;500;600;700&family=Inter:ital,wght@0,400;0,500;0,600;0,700;0,800;1,500&display=swap", document.head.appendChild(o);
}
class lb extends HTMLElement {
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
    sb();
    const n = this.shadowRoot || this.attachShadow({ mode: "open" });
    n.innerHTML = `<style>${Jm}${Qm}${t0}${e0}</style>${a0}`;
    const i = n.getElementById("app");
    i.style.opacity = "0", this._shell = r0(n, {
      setLight: (l) => this.classList.toggle("lightBody", l),
      fullscreenSupported: !!(this.requestFullscreen || this.webkitRequestFullscreen),
      toggleFullscreen: () => this._toggleFullscreen()
    }), this._lastStates = this._hass.states, this._test = rb(n, { config: this._config, getHass: () => this._hass }), this._test.update(this._hass.states), c1(n, i), p1(n), this.isConnected || this._test.suspend(), i.style.transition = "opacity .2s ease", i.style.opacity = "";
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
customElements.get("homecore-card") || (customElements.define("homecore-card", lb), window.customCards = window.customCards || [], window.customCards.push({
  type: "homecore-card",
  name: "HomeCore",
  description: "A test environment for the HomeCore design language.",
  preview: !1
}), console.info(`%c HOMECORE %c ${ib} `, "background:#03a9f4;color:#090909;font-weight:700", ""));
