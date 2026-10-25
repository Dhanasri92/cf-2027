(window.DCLogic = class extends React.Component {}),
  (window.__COMPS = {
    Main: {
      tpl: '<div ref="{{setRoot}}" onMouseMove="{{onMove}}" onMouseLeave="{{onLeave}}" style="position: relative; width: 100%; height: {{rootH}}; overflow-x: {{rootOx}}; overflow-y: {{rootOy}}; background: #060709; color: #ECEFF3; font-family: \'DM Sans\', \'Helvetica Neue\', Arial, sans-serif; -webkit-font-smoothing: antialiased; --m: {{mI}}; --pp: {{ppI}}; --cy: 0"><div ref="{{setScroller}}" onScroll="{{onScroll}}" tabIndex="-1" style="position: {{scPos}}; inset: {{scInset}}; overflow-x: {{scOx}}; overflow-y: {{scrollY}}; outline: none"><section id="top" aria-label="CyberFest 2027 introduction" style="position: relative; height: {{introH}}px"><div ref="{{setStage}}" style="position: sticky; top: 0; height: {{stageH}}px; overflow: hidden; contain: layout paint; --p: {{pI}}; --hl: {{hlI}}; --hr: {{hrI}}; --ex: 0; --ax: {{axI}}px; --ay: {{ayI}}px; --lift: {{L.lift}}px"><div aria-hidden="true" style="position: absolute; left: 0; top: 0; width: 1100px; height: 1100px; z-index: 0; pointer-events: none; background: radial-gradient(closest-side, rgba(140,190,225,0.08), rgba(6,7,9,0)); transform: translate3d(calc(var(--ax) - 550px), calc(var(--ay) - 550px), 0); will-change: transform"></div><canvas ref="{{setCanvas}}" aria-hidden="true" style="position: absolute; left: 0; top: 0; width: 100%; height: 100%; z-index: 1; pointer-events: none"></canvas><div aria-hidden="true" style="position: absolute; inset: 0; z-index: 2; pointer-events: none"><img ref="{{pr.L1}}" src="/assets/f-L1.webp" alt="" draggable="false" fetchpriority="high" style="position: absolute; left: 0; top: 0; width: {{P.L1.w}}px; height: {{P.L1.h}}px; transform: {{P.L1.tf}}; opacity: {{P.L1.o}}; will-change: transform, opacity"><img ref="{{pr.L2}}" src="/assets/f-L2.webp" alt="" draggable="false" fetchpriority="high" style="position: absolute; left: 0; top: 0; width: {{P.L2.w}}px; height: {{P.L2.h}}px; transform: {{P.L2.tf}}; opacity: {{P.L2.o}}; will-change: transform, opacity"><img ref="{{pr.L3}}" src="/assets/f-L3.webp" alt="" draggable="false" fetchpriority="high" style="position: absolute; left: 0; top: 0; width: {{P.L3.w}}px; height: {{P.L3.h}}px; transform: {{P.L3.tf}}; opacity: {{P.L3.o}}; will-change: transform, opacity"><img ref="{{pr.L4}}" src="/assets/f-L4.webp" alt="" draggable="false" fetchpriority="high" style="position: absolute; left: 0; top: 0; width: {{P.L4.w}}px; height: {{P.L4.h}}px; transform: {{P.L4.tf}}; opacity: {{P.L4.o}}; will-change: transform, opacity"><img ref="{{pr.L5}}" src="/assets/f-L5.webp" alt="" draggable="false" fetchpriority="high" style="position: absolute; left: 0; top: 0; width: {{P.L5.w}}px; height: {{P.L5.h}}px; transform: {{P.L5.tf}}; opacity: {{P.L5.o}}; will-change: transform, opacity"><img ref="{{pr.L6}}" src="/assets/f-L6.webp" alt="" draggable="false" fetchpriority="high" style="position: absolute; left: 0; top: 0; width: {{P.L6.w}}px; height: {{P.L6.h}}px; transform: {{P.L6.tf}}; opacity: {{P.L6.o}}; will-change: transform, opacity"><img ref="{{pr.R1}}" src="/assets/f-R1.webp" alt="" draggable="false" fetchpriority="high" style="position: absolute; left: 0; top: 0; width: {{P.R1.w}}px; height: {{P.R1.h}}px; transform: {{P.R1.tf}}; opacity: {{P.R1.o}}; will-change: transform, opacity"><img ref="{{pr.R2}}" src="/assets/f-R2.webp" alt="" draggable="false" fetchpriority="high" style="position: absolute; left: 0; top: 0; width: {{P.R2.w}}px; height: {{P.R2.h}}px; transform: {{P.R2.tf}}; opacity: {{P.R2.o}}; will-change: transform, opacity"><img ref="{{pr.R3}}" src="/assets/f-R3.webp" alt="" draggable="false" fetchpriority="high" style="position: absolute; left: 0; top: 0; width: {{P.R3.w}}px; height: {{P.R3.h}}px; transform: {{P.R3.tf}}; opacity: {{P.R3.o}}; will-change: transform, opacity"><img ref="{{pr.R4}}" src="/assets/f-R4.webp" alt="" draggable="false" fetchpriority="high" style="position: absolute; left: 0; top: 0; width: {{P.R4.w}}px; height: {{P.R4.h}}px; transform: {{P.R4.tf}}; opacity: {{P.R4.o}}; will-change: transform, opacity"><img ref="{{pr.R5}}" src="/assets/f-R5.webp" alt="" draggable="false" fetchpriority="high" style="position: absolute; left: 0; top: 0; width: {{P.R5.w}}px; height: {{P.R5.h}}px; transform: {{P.R5.tf}}; opacity: {{P.R5.o}}; will-change: transform, opacity"><img ref="{{pr.R6}}" src="/assets/f-R6.webp" alt="" draggable="false" fetchpriority="high" style="position: absolute; left: 0; top: 0; width: {{P.R6.w}}px; height: {{P.R6.h}}px; transform: {{P.R6.tf}}; opacity: {{P.R6.o}}; will-change: transform, opacity"><img ref="{{pr.CT}}" src="/assets/f-CT.webp" alt="" draggable="false" fetchpriority="high" style="position: absolute; left: 0; top: 0; width: {{P.CT.w}}px; height: {{P.CT.h}}px; transform: {{P.CT.tf}}; opacity: {{P.CT.o}}; will-change: transform, opacity"><img ref="{{pr.CB}}" src="/assets/f-CB.webp" alt="" draggable="false" fetchpriority="high" style="position: absolute; left: 0; top: 0; width: {{P.CB.w}}px; height: {{P.CB.h}}px; transform: {{P.CB.tf}}; opacity: {{P.CB.o}}; will-change: transform, opacity"></div><div style="position: absolute; left: {{L.pad}}px; top: {{L.metaTop}}px; z-index: 3; max-width: {{L.metaMax}}px; display: flex; flex-direction: column; gap: 10px; opacity: calc(1 - clamp(0, var(--p) * 14.286, 1)); transform: translateY(calc(clamp(0, var(--p) * 14.286, 1) * -24px))"><span style="font-size: {{L.meta1}}px; line-height: 1.35; font-weight: 500; color: #ECEFF3">National-level cybersecurity festival</span><span style="font-size: {{L.meta2}}px; line-height: 1.5; color: #A3ACB8; text-wrap: pretty">Hosted at CBIT, Hyderabad. Powered by the Digital Defence Club.</span></div><h1 aria-label="CyberFest 2027" style="position: absolute; left: {{L.wmLeft}}px; bottom: {{L.wmBottom}}px; z-index: 3; margin: 0; display: flex; font-family: \'Space Grotesk\', \'Helvetica Neue\', Arial, sans-serif; font-size: {{L.wm}}px; line-height: 0.82; font-weight: 700; letter-spacing: -0.045em; white-space: nowrap"><sc-for list="{{letters}}" as="l" hint-placeholder-count="9"><span aria-hidden="true" style="display: inline-block; opacity: calc(1 - clamp(0, (var(--p) - {{l.d}}) * 16.667, 1)); transform: translateY(calc(clamp(0, (var(--p) - {{l.d}}) * 16.667, 1) * var(--lift) * -1))">{{l.ch}}</span></sc-for></h1><div style="position: absolute; left: {{L.yrLeft}}; right: {{L.yrRight}}; bottom: {{L.yrBottom}}px; z-index: 3; display: flex; flex-direction: {{L.yrDir}}; align-items: {{L.yrAlign}}; gap: 14px; opacity: calc(1 - clamp(0, var(--p) * 14.286, 1))"><span style="font-family: \'Space Grotesk\', \'Helvetica Neue\', Arial, sans-serif; font-size: {{L.yr}}px; line-height: 0.82; font-weight: 600; letter-spacing: -0.04em; color: {{accent}}">2027</span><span style="font-family: \'IBM Plex Mono\', ui-monospace, Menlo, monospace; font-size: 13px; color: #A3ACB8; white-space: nowrap">Dates to be announced</span></div><div style="position: absolute; left: {{L.pad}}px; bottom: {{L.s2Bottom}}px; z-index: 3; max-width: {{L.s2Max}}px; display: flex; flex-direction: column; gap: 16px; opacity: clamp(0, min((var(--p) - 0.16) * 16.667, (0.36 - var(--p)) * 20), 1); transform: translateY(calc(clamp(0, 1 - (var(--p) - 0.16) * 16.667, 1) * 28px - clamp(0, (var(--p) - 0.31) * 20, 1) * 28px))"><span style="font-family: \'IBM Plex Mono\', ui-monospace, Menlo, monospace; font-size: 13px; color: {{accent}}">02 / Awakening</span><p style="margin: 0; font-family: \'Space Grotesk\', \'Helvetica Neue\', Arial, sans-serif; font-size: {{L.s2}}px; line-height: 1.08; font-weight: 500; letter-spacing: -0.03em; text-wrap: pretty">A festival for the people who take systems apart to make them stronger.</p></div><div style="position: absolute; left: {{L.s3Left}}px; bottom: {{L.s3Bottom}}px; z-index: 3; max-width: {{L.s3Max}}px; display: flex; flex-direction: column; gap: 16px; opacity: clamp(0, min((var(--p) - 0.41) * 16.667, (0.61 - var(--p)) * 20), 1); transform: translateY(calc(clamp(0, 1 - (var(--p) - 0.41) * 16.667, 1) * 28px - clamp(0, (var(--p) - 0.56) * 20, 1) * 28px))"><span style="font-family: \'IBM Plex Mono\', ui-monospace, Menlo, monospace; font-size: 13px; color: {{accent}}">03 / Flight</span><p style="margin: 0; font-family: \'Space Grotesk\', \'Helvetica Neue\', Arial, sans-serif; font-size: {{L.s3}}px; line-height: 1.02; font-weight: 600; letter-spacing: -0.035em">Through the noise,<br>toward two arenas.</p></div><div aria-hidden="true" style="position: absolute; z-index: 2; left: {{L.divL}}; top: {{L.divT}}; width: {{L.divW}}; height: {{L.divH}}; background: rgba(236,239,243,0.16); pointer-events: none; opacity: clamp(0, min((var(--p) - 0.66) * 16.667, (0.86 - var(--p)) * 20), 1)"></div><div style="position: absolute; inset: 0; z-index: 3; display: flex; flex-direction: {{L.arenaDir}}; pointer-events: {{s4pe}}; opacity: clamp(0, min((var(--p) - 0.66) * 16.667, (0.86 - var(--p)) * 20), 1)"><a href="#ctf" onClick="{{goCtf}}" onMouseEnter="{{hoverCtf}}" onMouseLeave="{{hoverOff}}" onFocus="{{hoverCtf}}" onBlur="{{hoverOff}}" tabIndex="{{s4tab}}" aria-label="CTF arena: Capture The Flag. Think. Break. Solve." style="position: relative; flex: 1 1 0; display: block; color: #ECEFF3; text-decoration: none; outline-offset: -6px"><div style="position: absolute; left: {{L.pad}}px; top: {{L.ctfTop}}px; display: flex; flex-direction: column; align-items: flex-start; gap: {{L.arGap}}px; opacity: calc(1 - var(--hr) * 0.62); transform: translate(calc(var(--hl) * {{L.arX}}px), calc(clamp(0, 1 - (var(--p) - 0.66) * 16.667, 1) * 28px - clamp(0, (var(--p) - 0.81) * 20, 1) * 28px))"><span style="font-family: \'IBM Plex Mono\', ui-monospace, Menlo, monospace; font-size: 13px; color: {{accent}}">Arena 01</span><span style="font-family: \'Space Grotesk\', \'Helvetica Neue\', Arial, sans-serif; font-size: {{L.ctf}}px; line-height: 0.8; font-weight: 700; letter-spacing: -0.055em; margin-left: -0.04em">CTF</span><span style="font-size: {{L.arSub}}px; line-height: 1.4; color: #A3ACB8">Capture The Flag</span><span style="display: {{L.verbsDisp}}; gap: 0.45em; font-family: \'Space Grotesk\', \'Helvetica Neue\', Arial, sans-serif; font-size: {{L.verbs}}px; font-weight: 500; letter-spacing: -0.025em"><span>Think.</span><span>Break.</span><span>Solve.</span></span><span style="display: inline-flex; align-items: center; gap: 12px; margin-top: 6px; padding-bottom: 8px; border-bottom: 1px solid {{ctf.line}}; font-size: 15px; font-weight: 500; color: {{ctf.link}}; transition: color .3s ease, border-color .3s ease">Enter the arena<svg width="18" height="10" viewBox="0 0 18 10" fill="none" aria-hidden="true" style="transform: translateX(calc(var(--hl) * 8px))"><path d="M0 5h16.5M12.5 1l4 4-4 4" stroke="currentColor" stroke-width="1.2"></path></svg></span></div></a><a href="#hackathon" onClick="{{goHack}}" onMouseEnter="{{hoverHack}}" onMouseLeave="{{hoverOff}}" onFocus="{{hoverHack}}" onBlur="{{hoverOff}}" tabIndex="{{s4tab}}" aria-label="Hackathon arena. Ideate. Build. Impact." style="position: relative; flex: 1 1 0; display: block; color: #ECEFF3; text-decoration: none; outline-offset: -6px"><div style="position: absolute; right: {{L.padR}}px; bottom: {{L.hackBottom}}px; display: flex; flex-direction: column; align-items: flex-end; gap: {{L.arGap}}px; text-align: right; opacity: calc(1 - var(--hl) * 0.62); transform: translate(calc(var(--hr) * {{L.arX}}px), calc(clamp(0, 1 - (var(--p) - 0.66) * 16.667, 1) * 28px - clamp(0, (var(--p) - 0.81) * 20, 1) * 28px))"><span style="font-family: \'IBM Plex Mono\', ui-monospace, Menlo, monospace; font-size: 13px; color: {{accent}}">Arena 02</span><span style="font-family: \'Space Grotesk\', \'Helvetica Neue\', Arial, sans-serif; font-size: {{L.hack}}px; line-height: 0.82; font-weight: 700; letter-spacing: -0.05em">HACKATHON</span><span style="display: {{L.verbsDisp}}; gap: 0.45em; font-family: \'Space Grotesk\', \'Helvetica Neue\', Arial, sans-serif; font-size: {{L.verbs}}px; font-weight: 500; letter-spacing: -0.025em"><span>Ideate.</span><span>Build.</span><span>Impact.</span></span><span style="display: inline-flex; align-items: center; gap: 12px; margin-top: 6px; padding-bottom: 8px; border-bottom: 1px solid {{hack.line}}; font-size: 15px; font-weight: 500; color: {{hack.link}}; transition: color .3s ease, border-color .3s ease">Enter the arena<svg width="18" height="10" viewBox="0 0 18 10" fill="none" aria-hidden="true" style="transform: translateX(calc(var(--hr) * 8px))"><path d="M0 5h16.5M12.5 1l4 4-4 4" stroke="currentColor" stroke-width="1.2"></path></svg></span></div></a></div><div style="position: absolute; left: 0; right: 0; top: {{L.s5Top}}; bottom: {{L.s5Bottom}}; z-index: 3; display: flex; flex-direction: column; align-items: center; gap: {{L.s5Gap}}px; padding: 0 {{L.pad}}px; text-align: center; pointer-events: {{s5pe}}; opacity: calc(clamp(0, (var(--p) - 0.9) * 16.667, 1) * (1 - clamp(0, var(--ex) * 1.6, 1))); transform: translateY(calc(clamp(0, 1 - (var(--p) - 0.9) * 16.667, 1) * 28px))"><span style="font-family: \'IBM Plex Mono\', ui-monospace, Menlo, monospace; font-size: 13px; color: {{accent}}">05 / Reunion</span><h2 style="margin: 0; font-family: \'Space Grotesk\', \'Helvetica Neue\', Arial, sans-serif; font-size: {{L.s5h}}px; line-height: 0.98; font-weight: 600; letter-spacing: -0.04em; text-wrap: balance">Two arenas. One festival.</h2><p style="margin: 0; font-size: {{L.s5p}}px; line-height: 1.5; color: #A3ACB8; text-wrap: balance">CyberFest 2027 at CBIT, Hyderabad. Dates to be announced.</p><div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 10px 14px; margin-top: 6px"><a href="#about" onClick="{{goAbout}}" onMouseEnter="{{ctaOn}}" onMouseLeave="{{ctaOff}}" tabIndex="{{s5tab}}" style="display: inline-flex; align-items: center; gap: {{cta.gap}}px; min-height: 50px; padding: 0 26px; border-radius: 999px; background: {{cta.bg}}; color: #060709; font-size: 16px; font-weight: 600; text-decoration: none; transition: gap .3s ease, background .3s ease">Explore the festival<svg width="10" height="14" viewBox="0 0 10 14" fill="none" aria-hidden="true"><path d="M5 0v12.5M1 8.5l4 4 4-4" stroke="currentColor" stroke-width="1.4"></path></svg></a><a href="#register" onClick="{{goRegister}}" tabIndex="{{s5tab}}" style="display: inline-flex; align-items: center; min-height: 50px; padding: 0 {{L.s5SecPad}}px; border-radius: 999px; border: {{L.s5SecBorder}}; color: #ECEFF3; font-size: 16px; font-weight: 500; text-decoration: none">Register interest</a></div></div></div></section><sc-if value="{{showSections}}" hint-placeholder-val="{{ true }}"><dc-import name="Sections" animate="true" gutter="{{gutter}}" dock="{{dockFlag}}" low="{{lowStr}}" hint-size="100%,13300px"></dc-import></sc-if></div><canvas ref="{{setAirCanvas}}" aria-hidden="true" style="position: {{fx}}; left: 0; top: 0; width: 100%; height: 100%; z-index: 5; pointer-events: none; display: {{airDisplay}}"></canvas><header style="position: {{fx}}; left: 0; right: 0; top: 0; z-index: 8; display: flex; align-items: center; justify-content: space-between; gap: 16px; padding: {{L.navPad}}; background: {{head.bg}}; border-bottom: 1px solid {{head.line}}; transition: background .35s ease, border-color .35s ease"><a href="#top" onClick="{{goTop}}" aria-label="CyberFest 2027, back to the start" style="display: flex; align-items: center; gap: {{L.brandGap}}px; min-height: 44px; color: #ECEFF3; text-decoration: none; flex-shrink: 0"><img src="/assets/emblem-480.webp" alt="" draggable="false" width="96" height="48" style="display: block; width: {{L.brandW}}px; height: auto"><span style="font-family: \'Space Grotesk\', \'Helvetica Neue\', Arial, sans-serif; font-size: {{L.brandSize}}px; font-weight: 600; letter-spacing: -0.02em; white-space: nowrap">CyberFest <span style="color: {{accent}}">2027</span></span></a><sc-if value="{{wideNav}}" hint-placeholder-val="{{ true }}"><nav aria-label="Sections" style="display: flex; align-items: center; gap: 2px"><sc-for list="{{navItems}}" as="n" hint-placeholder-count="8"><a href="{{n.href}}" onClick="{{n.go}}" onMouseEnter="{{n.enter}}" onMouseLeave="{{nhOff}}" aria-current="{{n.current}}" style="position: relative; display: inline-flex; align-items: center; min-height: 44px; padding: 0 11px; font-size: 15px; font-weight: 500; color: {{n.color}}; text-decoration: none; transition: color .25s ease">{{n.label}}<span aria-hidden="true" style="position: absolute; left: 11px; right: 11px; bottom: 8px; height: 1px; background: {{accent}}; transform-origin: left; transform: scaleX({{n.line}}); transition: transform .35s cubic-bezier(.2,.75,.15,1)"></span></a></sc-for><a href="#register" onClick="{{goRegister}}" onMouseEnter="{{nhRegister}}" onMouseLeave="{{nhOff}}" style="display: inline-flex; align-items: center; min-height: 44px; margin-left: 12px; padding: 0 22px; border-radius: 999px; border: 1px solid rgba(236,239,243,0.32); background: {{reg.bg}}; color: {{reg.color}}; font-size: 15px; font-weight: 600; text-decoration: none; transition: background .25s ease, color .25s ease">Register</a></nav></sc-if><sc-if value="{{headReg}}" hint-placeholder-val="{{ false }}"><a href="#register" onClick="{{goRegister}}" style="display: inline-flex; align-items: center; min-height: 44px; padding: 0 18px; border-radius: 999px; border: 1px solid rgba(236,239,243,0.32); color: #ECEFF3; font-size: 14px; font-weight: 600; text-decoration: none; white-space: nowrap">Register</a></sc-if></header><sc-if value="{{wideNav}}" hint-placeholder-val="{{ true }}"><nav ref="{{setRail}}" aria-label="Page navigation. Use the arrow keys to move between items." onKeyDown="{{railKey}}" style="position: {{fx}}; right: 24px; top: 50%; z-index: 7; transform: translateY(-50%); display: grid; justify-items: end; align-items: center"><div style="grid-area: 1 / 1; display: flex; flex-direction: column; align-items: flex-end; visibility: {{railIntroVis}}"><sc-for list="{{rail}}" as="r" hint-placeholder-count="5"><button type="button" onClick="{{r.go}}" tabIndex="{{r.tab}}" aria-label="{{r.aria}}" aria-current="{{r.current}}" style="display: flex; align-items: center; justify-content: flex-end; gap: 12px; min-height: 44px; min-width: 44px; padding: 0; border: 0; background: none; cursor: pointer; color: {{r.color}}; opacity: calc(1 - clamp(0, (var(--m) - {{r.d}}) * 1.818, 1)); transform: translateX(calc(clamp(0, (var(--m) - {{r.d}}) * 1.818, 1) * 18px)); transition: color .35s ease"><span style="font-size: 13px; font-weight: 500; opacity: {{r.lo}}; transition: opacity .35s ease">{{r.label}}</span><span style="font-family: \'IBM Plex Mono\', ui-monospace, Menlo, monospace; font-size: 12px">{{r.n}}</span><span style="display: block; width: 32px; height: 1px; background: currentColor; transform-origin: right; transform: scaleX({{r.w}}); transition: transform .45s cubic-bezier(.2,.75,.15,1)"></span></button></sc-for><button type="button" onClick="{{next}}" tabIndex="{{cue.tab}}" aria-label="Next scene" style="display: flex; flex-direction: column; align-items: flex-end; gap: 10px; margin-top: 18px; min-height: 44px; min-width: 44px; padding: 0; border: 0; background: none; cursor: pointer; color: #A3ACB8; font-size: 13px; font-weight: 500; opacity: calc(1 - clamp(0, var(--m) * 2, 1))"><span>{{cue.label}}</span><span style="position: relative; display: block; width: 1px; height: 56px; background: rgba(236,239,243,0.14); overflow: hidden"><span style="position: absolute; left: 0; top: 0; width: 1px; height: 18px; background: {{accent}}; transform: translateY(calc(var(--cy) * 1px))"></span></span></button></div><div style="grid-area: 1 / 1; display: flex; flex-direction: column; align-items: flex-end; visibility: {{railSecVis}}"><sc-for list="{{srail}}" as="r" hint-placeholder-count="9"><button type="button" onClick="{{r.go}}" onMouseEnter="{{r.enter}}" onMouseLeave="{{rhOff}}" onFocus="{{r.enter}}" onBlur="{{rhOff}}" tabIndex="{{r.tab}}" title="{{r.label}}" aria-label="{{r.aria}}" aria-current="{{r.current}}" style="display: flex; align-items: center; justify-content: flex-end; gap: 10px; min-height: 40px; min-width: 56px; padding: 0; border: 0; background: none; cursor: pointer; color: {{r.color}}; opacity: clamp(0, (var(--m) - {{r.d}}) * 2.222, 1); transform: translateX(calc(clamp(0, 1 - (var(--m) - {{r.d}}) * 2.222, 1) * 18px)); transition: color .3s ease"><span style="font-family: \'IBM Plex Mono\', ui-monospace, Menlo, monospace; font-size: 12px">{{r.n}}</span><span style="display: block; width: 28px; height: 1px; background: currentColor; transform-origin: right; transform: scaleX({{r.w}}); transition: transform .45s cubic-bezier(.2,.75,.15,1)"></span></button></sc-for><span aria-hidden="true" style="margin-top: 14px; margin-right: 2px; writing-mode: vertical-rl; transform: rotate(180deg); font-size: 12px; font-weight: 500; letter-spacing: 0.02em; color: {{accent}}; white-space: nowrap; opacity: clamp(0, (var(--m) - 0.6) * 2.5, 1)">{{railLabel}}</span></div></nav></sc-if><sc-if value="{{showDock}}" hint-placeholder-val="{{ false }}"><div style="position: {{fx}}; left: max(12px, env(safe-area-inset-left, 0px)); right: max(12px, env(safe-area-inset-right, 0px)); bottom: calc(12px + env(safe-area-inset-bottom, 0px)); z-index: 7; display: flex; align-items: center; gap: 8px; max-width: 520px; margin: 0 auto; min-height: 52px; box-sizing: border-box; padding: 4px 4px 4px 18px; border-radius: 999px; background: rgba(10,11,14,0.94); border: 1px solid rgba(236,239,243,0.12); overflow: hidden; transform: translateY({{dockY}}); transition: transform .4s cubic-bezier(.2,.75,.15,1)"><button type="button" onClick="{{next}}" aria-label="{{dock.aria}}" style="flex: 1 1 auto; min-width: 0; display: flex; align-items: center; gap: 12px; min-height: 44px; padding: 0; border: 0; background: none; color: #ECEFF3; text-align: left; cursor: pointer; font-family: \'DM Sans\', \'Helvetica Neue\', Arial, sans-serif"><span style="font-family: \'IBM Plex Mono\', ui-monospace, Menlo, monospace; font-size: 12px; color: {{accent}}; white-space: nowrap">{{dock.n}}</span><span style="font-size: 15px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{{dock.label}}</span><span aria-hidden="true" style="margin-left: auto; padding-right: 4px; color: #8B95A3">↓</span></button><button type="button" onClick="{{toggleMenu}}" aria-expanded="{{menuOpen}}" aria-haspopup="dialog" style="flex: 0 0 auto; min-height: 44px; padding: 0 16px; border-radius: 999px; border: 0; background: #ECEFF3; color: #060709; font-family: \'DM Sans\', \'Helvetica Neue\', Arial, sans-serif; font-size: 14px; font-weight: 600; cursor: pointer">Sections</button><span aria-hidden="true" style="position: absolute; left: 18px; right: 18px; bottom: 0; height: 2px; background: rgba(236,239,243,0.08)"><span style="display: block; height: 2px; width: 100%; background: {{accent}}; transform-origin: left; transform: scaleX(var(--pp))"></span></span></div></sc-if><sc-if value="{{menuOpen}}" hint-placeholder-val="{{ false }}"><div role="dialog" aria-modal="true" aria-label="Sections" onKeyDown="{{menuKey}}" style="position: {{fx}}; inset: 0; z-index: 10; display: flex; flex-direction: column; justify-content: space-between; gap: 20px; padding: calc(16px + env(safe-area-inset-top, 0px)) max(22px, env(safe-area-inset-right, 0px)) calc(24px + env(safe-area-inset-bottom, 0px)) max(22px, env(safe-area-inset-left, 0px)); background: #060709; overflow-y: auto"><div style="display: flex; align-items: center; justify-content: space-between; gap: 16px"><span style="font-family: \'Space Grotesk\', \'Helvetica Neue\', Arial, sans-serif; font-size: 18px; font-weight: 600; letter-spacing: -0.02em">CyberFest <span style="color: {{accent}}">2027</span></span><button type="button" ref="{{setMenuClose}}" onClick="{{toggleMenu}}" style="min-height: 44px; padding: 0 20px; border-radius: 999px; border: 1px solid rgba(236,239,243,0.32); background: transparent; color: #ECEFF3; font-family: \'DM Sans\', \'Helvetica Neue\', Arial, sans-serif; font-size: 15px; font-weight: 500; cursor: pointer">Close</button></div><nav aria-label="Sections" style="display: flex; flex-direction: column"><sc-for list="{{navItems}}" as="n" hint-placeholder-count="8"><a href="{{n.href}}" onClick="{{n.go}}" aria-current="{{n.current}}" style="display: flex; align-items: baseline; gap: 16px; min-height: 44px; padding: 6px 0; color: {{n.menuColor}}; text-decoration: none; border-bottom: 1px solid rgba(236,239,243,0.08)"><span style="font-family: \'IBM Plex Mono\', ui-monospace, Menlo, monospace; font-size: 12px; color: #8B95A3; min-width: 22px">{{n.num}}</span><span style="font-family: \'Space Grotesk\', \'Helvetica Neue\', Arial, sans-serif; font-size: {{L.menuSize}}px; line-height: 1.1; font-weight: 600; letter-spacing: -0.035em">{{n.label}}</span></a></sc-for></nav><a href="#register" onClick="{{goRegister}}" style="display: inline-flex; align-items: center; justify-content: center; min-height: 54px; border-radius: 999px; background: #ECEFF3; color: #060709; font-size: 16px; font-weight: 600; text-decoration: none">Register interest</a></div></sc-if></div>',
    },
    Sections: {
      tpl: '<div ref="{{setRoot}}" style="container-type: inline-size; position: relative; width: 100%; background: #060709; color: #ECEFF3; font-family: \'DM Sans\', \'Helvetica Neue\', Arial, sans-serif; -webkit-font-smoothing: antialiased; overflow-x: clip; --padx: clamp(20px, 6.5cqi, 96px); --padr: max(var(--padx), {{gut}}px)"><section id="about" aria-labelledby="about-h" style="position: relative; scroll-margin-top: 72px; padding: clamp(112px, 13cqi, 190px) var(--padr) clamp(88px, 10cqi, 150px) var(--padx)"><div style="max-width: 1240px; margin: 0 auto; display: flex; flex-direction: column; gap: clamp(56px, 8cqi, 120px)"><div data-sp="e" style="display: flex; flex-direction: column; gap: 24px"><span style="font-family: \'IBM Plex Mono\', ui-monospace, Menlo, monospace; font-size: 13px; color: #9CCFEA; opacity: clamp(0, var(--e, 1) * 4, 1)">01 — About CyberFest</span><h2 id="about-h" aria-label="A national-level festival for people who learn security by doing it." style="margin: 0; font-family: \'Space Grotesk\', \'Helvetica Neue\', Arial, sans-serif; font-size: clamp(36px, 7.6cqi, 118px); line-height: 0.96; font-weight: 600; letter-spacing: -0.05em"><span aria-hidden="true" style="display: block; overflow: hidden; padding-bottom: 0.08em; margin-bottom: -0.08em"><span style="display: block; transform: translateY(calc(clamp(0, 1 - (var(--e, 1) - 0.04) * 3.2, 1) * 110%))">A national-level</span></span><span aria-hidden="true" style="display: block; overflow: hidden; padding-bottom: 0.08em; margin-bottom: -0.08em"><span style="display: block; transform: translateY(calc(clamp(0, 1 - (var(--e, 1) - 0.1) * 3.2, 1) * 110%))">festival for people</span></span><span aria-hidden="true" style="display: block; overflow: hidden; padding-bottom: 0.08em; margin-bottom: -0.08em"><span style="display: block; transform: translateY(calc(clamp(0, 1 - (var(--e, 1) - 0.16) * 3.2, 1) * 110%))">who learn security</span></span><span aria-hidden="true" style="display: block; overflow: hidden; padding-bottom: 0.08em; margin-bottom: -0.08em"><span style="display: block; color: #9CCFEA; transform: translateY(calc(clamp(0, 1 - (var(--e, 1) - 0.22) * 3.2, 1) * 110%))">by doing it.</span></span></h2></div><div style="display: grid; grid-template-columns: {{ab.cols}}; gap: 48px clamp(24px, 5cqi, 88px); align-items: start"><div data-sp="e" aria-hidden="true" style="display: {{ab.feather}}; position: relative; min-height: 240px"><img loading="lazy" decoding="async" src="/assets/f-L1.webp" alt="" draggable="false" style="position: absolute; left: 6%; top: 0; width: clamp(120px, 13cqi, 190px); height: auto; opacity: clamp(0, var(--e, 1) * 1.6, 1); transform: translateY(calc((1 - var(--e, 1)) * 150px)) rotate(calc(-14deg - (1 - var(--e, 1)) * 34deg))"></div><div style="min-width: 0; display: flex; flex-direction: column; gap: 40px"><div data-sp="e" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(300px, 100%), 1fr)); gap: 24px 48px"><p style="margin: 0; font-size: {{ab.body}}px; line-height: 1.65; color: #B9C1CC; text-wrap: pretty; clip-path: inset(0 0 calc(clamp(0, 1 - (var(--e, 1) - 0.1) * 2.6, 1) * 100%) 0); transform: translateY(calc(clamp(0, 1 - (var(--e, 1) - 0.1) * 2.6, 1) * 16px))">CyberFest is the cybersecurity festival of the Digital Defence Club (DDC) at Chaitanya Bharathi Institute of Technology, Hyderabad. The 2027 edition brings students from across the country to one campus to compete, build and learn.</p><p style="margin: 0; font-size: {{ab.body}}px; line-height: 1.65; color: #B9C1CC; text-wrap: pretty; clip-path: inset(0 0 calc(clamp(0, 1 - (var(--e, 1) - 0.2) * 2.6, 1) * 100%) 0); transform: translateY(calc(clamp(0, 1 - (var(--e, 1) - 0.2) * 2.6, 1) * 16px))">At its centre are two competitions. In Capture The Flag, teams solve security challenges against the clock. In the Hackathon, they build working answers to security problems. Talks and workshops will run alongside; the 2027 line-up is still to be announced.</p></div><div data-sp="e" style="position: relative; display: flex; flex-wrap: wrap; align-items: center; gap: 16px 24px; padding-top: 28px"><span aria-hidden="true" style="position: absolute; left: 0; right: 0; top: 0; height: 1px; background: rgba(236,239,243,0.14); transform-origin: left; transform: scaleX(clamp(0, (var(--e, 1) - 0.05) * 2.5, 1))"></span><img loading="lazy" decoding="async" src="/assets/ddc-logo-128.webp" alt="Digital Defence Club logo" width="64" height="64" style="width: 64px; height: 64px; border-radius: 12px; display: block; opacity: clamp(0, (var(--e, 1) - 0.2) * 3, 1)"><div style="flex: 1 1 220px; min-width: 0; display: flex; flex-direction: column; gap: 4px; opacity: clamp(0, (var(--e, 1) - 0.25) * 3, 1); transform: translateY(calc(clamp(0, 1 - (var(--e, 1) - 0.25) * 3, 1) * 16px))"><span style="font-family: \'Space Grotesk\', \'Helvetica Neue\', Arial, sans-serif; font-size: 20px; font-weight: 600; letter-spacing: -0.02em">Powered by the Digital Defence Club</span><span style="font-size: 16px; line-height: 1.5; color: #A3ACB8">CBIT\'s cybersecurity club, and the organiser of CyberFest.</span></div><a href="https://in.linkedin.com/company/digital-defence-club" target="_blank" rel="noopener" style="display: inline-flex; align-items: center; gap: 8px; min-height: 44px; font-size: 16px; font-weight: 500; color: #ECEFF3; text-decoration: none; border-bottom: 1px solid rgba(236,239,243,0.3); opacity: clamp(0, (var(--e, 1) - 0.3) * 3, 1)">DDC on LinkedIn<span aria-hidden="true">↗</span></a></div></div></div><div data-sp="e" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(240px, 100%), 1fr)); gap: 0 clamp(24px, 4cqi, 64px)"><div style="position: relative; display: flex; flex-direction: column; gap: 14px; padding: 28px 0; overflow: hidden"><span aria-hidden="true" style="position: absolute; left: 0; right: 0; top: 0; height: 1px; background: rgba(236,239,243,0.18); transform-origin: left; transform: scaleX(clamp(0, (var(--e, 1) - 0.05) * 2.4, 1))"></span><span aria-label="02" style="display: inline-flex; font-family: \'Space Grotesk\', \'Helvetica Neue\', Arial, sans-serif; font-size: clamp(52px, 7cqi, 104px); line-height: 0.9; font-weight: 600; letter-spacing: -0.05em"><span aria-hidden="true">0</span><span aria-hidden="true" style="display: inline-block; height: 0.9em; overflow: hidden"><span style="display: flex; flex-direction: column; transform: translateY(calc(clamp(0, (var(--e, 1) - 0.15) * 1.7, 1) * -1.8em))"><span style="height: 0.9em">0</span><span style="height: 0.9em">1</span><span style="height: 0.9em">2</span></span></span></span><span style="font-size: 17px; line-height: 1.5; color: #B9C1CC; opacity: clamp(0, (var(--e, 1) - 0.3) * 3, 1)">Competition tracks: Capture The Flag and the Hackathon</span></div><div style="position: relative; display: flex; flex-direction: column; gap: 14px; padding: 28px 0; overflow: hidden"><span aria-hidden="true" style="position: absolute; left: 0; right: 0; top: 0; height: 1px; background: rgba(236,239,243,0.18); transform-origin: left; transform: scaleX(clamp(0, (var(--e, 1) - 0.12) * 2.4, 1))"></span><span style="font-family: \'Space Grotesk\', \'Helvetica Neue\', Arial, sans-serif; font-size: clamp(52px, 7cqi, 104px); line-height: 0.9; font-weight: 600; white-space: nowrap; letter-spacing: calc(-0.05em + clamp(0, 1 - (var(--e, 1) - 0.18) * 2.2, 1) * 0.3em); opacity: clamp(0, (var(--e, 1) - 0.1) * 3, 1)">National</span><span style="font-size: 17px; line-height: 1.5; color: #B9C1CC; opacity: clamp(0, (var(--e, 1) - 0.36) * 3, 1)">A national-level festival hosted at CBIT, Hyderabad</span></div><div style="position: relative; display: flex; flex-direction: column; gap: 14px; padding: 28px 0; overflow: hidden"><span aria-hidden="true" style="position: absolute; left: 0; right: 0; top: 0; height: 1px; background: rgba(236,239,243,0.18); transform-origin: left; transform: scaleX(clamp(0, (var(--e, 1) - 0.19) * 2.4, 1))"></span><span style="align-self: flex-start; font-family: \'Space Grotesk\', \'Helvetica Neue\', Arial, sans-serif; font-size: clamp(52px, 7cqi, 104px); line-height: 0.9; font-weight: 600; letter-spacing: -0.05em; color: #9CCFEA; clip-path: inset(-10% calc(clamp(0, 1 - (var(--e, 1) - 0.24) * 2.6, 1) * 100%) -10% 0)">TBA</span><span style="font-size: 17px; line-height: 1.5; color: #B9C1CC; opacity: clamp(0, (var(--e, 1) - 0.42) * 3, 1)">2027 dates, to be announced by the Digital Defence Club</span></div></div></div></section><section id="event" aria-labelledby="event-h" style="position: relative; scroll-margin-top: 72px; padding: clamp(96px, 11cqi, 160px) var(--padr) clamp(96px, 11cqi, 160px) var(--padx); background: #0A0B0E; border-top: 1px solid rgba(236,239,243,0.07)"><div style="max-width: 1240px; margin: 0 auto; display: grid; grid-template-columns: {{ev.grid}}; gap: {{ev.gap}}; align-items: start"><div data-sp="e" style="position: {{ev.stick}}; top: {{ev.top}}; min-width: 0; display: flex; flex-direction: column; gap: 22px"><span style="font-family: \'IBM Plex Mono\', ui-monospace, Menlo, monospace; font-size: 13px; color: #9CCFEA; opacity: clamp(0, var(--e, 1) * 4, 1)">02 — Event details</span><h2 id="event-h" aria-label="The essentials." style="margin: 0; font-family: \'Space Grotesk\', \'Helvetica Neue\', Arial, sans-serif; font-size: clamp(44px, 6.4cqi, 96px); line-height: 0.95; font-weight: 600; letter-spacing: -0.05em"><span aria-hidden="true" style="display: block; overflow: hidden; padding-bottom: 0.08em; margin-bottom: -0.08em"><span style="display: block; transform: translateY(calc(clamp(0, 1 - (var(--e, 1) - 0.04) * 3.2, 1) * 110%))">The</span></span><span aria-hidden="true" style="display: block; overflow: hidden; padding-bottom: 0.08em; margin-bottom: -0.08em"><span style="display: block; transform: translateY(calc(clamp(0, 1 - (var(--e, 1) - 0.1) * 3.2, 1) * 110%))">essentials.</span></span></h2><p style="margin: 0; max-width: 400px; font-size: 18px; line-height: 1.6; color: #B9C1CC; text-wrap: pretty; opacity: clamp(0, (var(--e, 1) - 0.25) * 3, 1)">What is confirmed for 2027, and what is still to come. Each fact lights up as you read down the line.</p></div><div style="min-width: 0; display: flex; flex-direction: column"><div data-sp="e" role="note" aria-label="Status key" style="display: flex; flex-wrap: wrap; align-items: center; gap: 10px 28px; padding: 0 0 18px {{ev.indent}}px; border-bottom: 1px solid rgba(236,239,243,0.12); font-size: 15px; color: #A3ACB8; opacity: clamp(0, var(--e, 1) * 3, 1)"><span style="font-family: \'IBM Plex Mono\', ui-monospace, Menlo, monospace; font-size: 12px; color: #8B95A3">Status</span><span style="display: inline-flex; align-items: center; gap: 10px"><span aria-hidden="true" style="width: 9px; height: 9px; border-radius: 50%; background: #9CCFEA"></span>Confirmed</span><span style="display: inline-flex; align-items: center; gap: 10px"><span aria-hidden="true" style="width: 9px; height: 9px; border-radius: 50%; border: 1px solid #9CCFEA; box-sizing: border-box"></span>To be announced</span></div><div data-sp="t" style="position: relative; padding-left: {{ev.indent}}px"><span aria-hidden="true" style="position: absolute; left: 4px; top: {{ev.lineT}}px; bottom: {{ev.lineB}}px; width: 1px; background: rgba(236,239,243,0.14)"></span><span aria-hidden="true" style="position: absolute; left: 4px; top: {{ev.lineT}}px; bottom: {{ev.lineB}}px; width: 1px; background: #9CCFEA; transform-origin: top; transform: scaleY(var(--t, 1))"></span><dl style="margin: 0"><sc-for list="{{evRows}}" as="r" hint-placeholder-count="10"><div data-sp="e" style="position: relative; display: grid; grid-template-columns: {{ev.cols}}; column-gap: 24px; row-gap: 4px; align-items: start; padding: 22px 0; border-bottom: {{r.border}}; opacity: calc(0.45 + 0.55 * clamp(0, (var(--e, 1) - 0.45) * 2.5, 1)); transform: translateX(calc(clamp(0, 1 - (var(--e, 1) - 0.45) * 2.5, 1) * 14px))"><span aria-hidden="true" style="position: absolute; left: -{{ev.indent}}px; top: {{ev.dotTop}}px; width: 9px; height: 9px; border-radius: 50%; border: 1px solid #9CCFEA; box-sizing: border-box; background: {{r.dot}}"></span><dt style="margin: 0; padding-top: {{ev.dtPad}}px; font-family: \'IBM Plex Mono\', ui-monospace, Menlo, monospace; font-size: 13px; line-height: 20px; color: #8B95A3">{{r.k}}</dt><dd style="margin: 0; min-width: 0; font-family: \'Space Grotesk\', \'Helvetica Neue\', Arial, sans-serif; font-size: {{ev.dd}}px; line-height: 1.2; font-weight: 500; letter-spacing: -0.025em; color: {{r.color}}; overflow-wrap: break-word; text-wrap: pretty">{{r.v}}<span style="position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%)"> ({{r.status}})</span></dd></div></sc-for></dl></div></div></div></section><section id="ctf" aria-labelledby="ctf-h" style="position: relative; scroll-margin-top: 72px; padding: clamp(104px, 12cqi, 176px) var(--padr) clamp(88px, 10cqi, 150px) var(--padx)"><div style="max-width: 1240px; margin: 0 auto; display: flex; flex-direction: column; gap: clamp(48px, 7cqi, 96px)"><div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 32px"><div data-sp="e" style="flex: 1 1 340px; min-width: 0; display: flex; flex-direction: column; gap: 18px"><span style="font-family: \'IBM Plex Mono\', ui-monospace, Menlo, monospace; font-size: 13px; color: #9CCFEA; opacity: clamp(0, var(--e, 1) * 4, 1)">03 — Arena 01</span><h2 id="ctf-h" aria-label="CTF — Capture The Flag" style="margin: 0 0 0 -0.04em; font-family: \'Space Grotesk\', \'Helvetica Neue\', Arial, sans-serif; font-size: clamp(112px, 24cqi, 340px); line-height: 0.8; font-weight: 700; letter-spacing: -0.065em; overflow: hidden; padding-bottom: 0.06em"><span aria-hidden="true" style="display: block; transform: translateY(calc(clamp(0, 1 - (var(--e, 1) - 0.05) * 2.8, 1) * 105%))">CTF</span></h2><span style="font-family: \'Space Grotesk\', \'Helvetica Neue\', Arial, sans-serif; font-size: clamp(22px, 2.4cqi, 32px); font-weight: 500; letter-spacing: -0.025em; opacity: clamp(0, (var(--e, 1) - 0.25) * 3, 1)">Capture The Flag</span><span style="display: flex; flex-wrap: wrap; gap: 0.5em; font-size: 18px; font-weight: 500; color: #9CCFEA; opacity: clamp(0, (var(--e, 1) - 0.35) * 3, 1)"><span>Think.</span><span>Break.</span><span>Solve.</span></span></div><div ref="{{setNet}}" data-sp="e" onMouseMove="{{netMove}}" onMouseLeave="{{netLeave}}" aria-hidden="true" style="position: relative; flex: 1 1 340px; min-width: 0; max-width: 560px; aspect-ratio: 6 / 5"><canvas ref="{{setNetCanvas}}" style="position: absolute; inset: 0; width: 100%; height: 100%; display: block"></canvas></div></div><div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(380px, 100%), 1fr)); gap: 48px clamp(24px, 6cqi, 104px)"><div data-sp="e" style="min-width: 0; display: flex; flex-direction: column; gap: 24px"><p style="margin: 0; font-family: \'Space Grotesk\', \'Helvetica Neue\', Arial, sans-serif; font-size: clamp(24px, 2.7cqi, 38px); line-height: 1.15; font-weight: 500; letter-spacing: -0.03em; text-wrap: pretty; clip-path: inset(0 0 calc(clamp(0, 1 - (var(--e, 1) - 0.05) * 2.4, 1) * 100%) 0)">Teams search deliberately vulnerable systems for hidden flags. Each flag captured is proof that a challenge has been solved.</p><p style="margin: 0; max-width: 540px; font-size: 18px; line-height: 1.65; color: #B9C1CC; text-wrap: pretty; opacity: clamp(0, (var(--e, 1) - 0.3) * 3, 1)">Challenges draw on the skills security practitioners use every day. The 2027 format, scoring and challenge set will be published before the competition opens.</p></div><div data-sp="e" style="min-width: 0; display: flex; flex-direction: column; gap: 18px"><div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px 12px; opacity: clamp(0, var(--e, 1) * 3, 1)"><h3 style="margin: 0; font-family: \'Space Grotesk\', \'Helvetica Neue\', Arial, sans-serif; font-size: 22px; font-weight: 600; letter-spacing: -0.02em">Focus areas</h3><span style="display: inline-flex; flex-wrap: wrap; align-items: center; gap: 8px 10px; font-size: 14px; color: #A3ACB8">Expected categories<span style="padding: 3px 10px; border-radius: 999px; border: 1px solid rgba(156,207,234,0.45); font-family: \'IBM Plex Mono\', ui-monospace, Menlo, monospace; font-size: 12px; color: #9CCFEA">To be confirmed</span></span></div><ol style="margin: 0; padding: 0; list-style: none; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(200px, 100%), 1fr)); column-gap: 32px; border-top: 1px solid rgba(236,239,243,0.14)"><sc-for list="{{cats}}" as="c" hint-placeholder-count="6"><li onMouseEnter="{{c.enter}}" onMouseLeave="{{netOff}}" style="display: flex; align-items: baseline; gap: 16px; min-height: 44px; box-sizing: border-box; padding: 16px 0; border-bottom: 1px solid rgba(236,239,243,0.08); cursor: default; opacity: clamp(0, (var(--e, 1) - {{c.d}}) * 4, 1); transform: translateY(calc(clamp(0, 1 - (var(--e, 1) - {{c.d}}) * 4, 1) * 14px))"><span style="font-family: \'IBM Plex Mono\', ui-monospace, Menlo, monospace; font-size: 13px; color: {{c.numColor}}">{{c.n}}</span><span style="font-size: 18px; font-weight: 500; color: {{c.color}}; transition: color .25s ease">{{c.label}}</span></li></sc-for></ol><span style="display: {{netHint}}; font-size: 14px; color: #8B95A3; opacity: clamp(0, (var(--e, 1) - 0.5) * 3, 1)">Point at a category to find it in the network.</span></div></div><div data-sp="e" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(200px, 100%), 1fr)); column-gap: 24px; border-top: 1px solid rgba(236,239,243,0.14); border-bottom: 1px solid rgba(236,239,243,0.14)"><div style="display: flex; flex-direction: column; gap: 8px; padding: 24px 0; opacity: clamp(0, (var(--e, 1) - 0.05) * 4, 1)"><span style="font-family: \'IBM Plex Mono\', ui-monospace, Menlo, monospace; font-size: 13px; color: #8B95A3">Team size</span><span style="font-family: \'Space Grotesk\', \'Helvetica Neue\', Arial, sans-serif; font-size: 22px; font-weight: 500; letter-spacing: -0.02em; color: #8B95A3">To be announced</span></div><div style="display: flex; flex-direction: column; gap: 8px; padding: 24px 0; opacity: clamp(0, (var(--e, 1) - 0.12) * 4, 1)"><span style="font-family: \'IBM Plex Mono\', ui-monospace, Menlo, monospace; font-size: 13px; color: #8B95A3">Format &amp; scoring</span><span style="font-family: \'Space Grotesk\', \'Helvetica Neue\', Arial, sans-serif; font-size: 22px; font-weight: 500; letter-spacing: -0.02em; color: #8B95A3">To be announced</span></div><div style="display: flex; flex-direction: column; gap: 8px; padding: 24px 0; opacity: clamp(0, (var(--e, 1) - 0.19) * 4, 1)"><span style="font-family: \'IBM Plex Mono\', ui-monospace, Menlo, monospace; font-size: 13px; color: #8B95A3">Eligibility</span><span style="font-family: \'Space Grotesk\', \'Helvetica Neue\', Arial, sans-serif; font-size: 22px; font-weight: 500; letter-spacing: -0.02em; color: #8B95A3">To be announced</span></div><div style="display: flex; flex-direction: column; gap: 12px; padding: 24px 0; opacity: clamp(0, (var(--e, 1) - 0.26) * 4, 1)"><span style="font-family: \'IBM Plex Mono\', ui-monospace, Menlo, monospace; font-size: 13px; color: #9CCFEA">CTF portal</span><span style="font-size: 16px; line-height: 1.5; color: #B9C1CC">Challenges and the live scoreboard will open here.</span><span style="display: inline-flex; align-items: center; justify-content: center; align-self: flex-start; min-height: 44px; padding: 0 20px; border-radius: 999px; border: 1px dashed rgba(156,207,234,0.55); font-size: 15px; font-weight: 500; color: #9CCFEA">Portal opens soon</span></div></div></div></section><section id="hackathon" aria-labelledby="hack-h" style="position: relative; scroll-margin-top: 72px; padding: clamp(104px, 12cqi, 176px) 0 clamp(72px, 8cqi, 120px); background: #0A0B0E; border-top: 1px solid rgba(236,239,243,0.07)"><div data-sp="e" style="max-width: 1240px; margin: 0 auto; padding: 0 var(--padr) 0 var(--padx); display: flex; flex-direction: column; align-items: flex-end; gap: 16px; text-align: right"><span style="font-family: \'IBM Plex Mono\', ui-monospace, Menlo, monospace; font-size: 13px; color: #9CCFEA; opacity: clamp(0, var(--e, 1) * 4, 1)">04 — Arena 02</span><h2 id="hack-h" aria-label="Hackathon" style="margin: 0; max-width: 100%; font-family: \'Space Grotesk\', \'Helvetica Neue\', Arial, sans-serif; font-size: clamp(40px, 12.4cqi, 178px); line-height: 0.8; font-weight: 700; letter-spacing: -0.06em; display: flex; overflow: hidden; padding-bottom: 0.06em"><sc-for list="{{hackLetters}}" as="h" hint-placeholder-count="9"><span aria-hidden="true" style="display: inline-block; transform: translateY(calc(clamp(0, 1 - (var(--e, 1) - {{h.d}}) * 3.4, 1) * 105%))">{{h.ch}}</span></sc-for></h2><span style="font-family: \'Space Grotesk\', \'Helvetica Neue\', Arial, sans-serif; font-size: clamp(20px, 2.2cqi, 30px); font-weight: 500; letter-spacing: -0.025em; color: #B9C1CC; text-wrap: balance; opacity: clamp(0, (var(--e, 1) - 0.35) * 3, 1)">Take a security problem from idea to working prototype.</span></div><div data-sp="p" style="position: relative; height: calc(var(--vh, 820px) * var(--pinf, 1)); margin-top: clamp(16px, 3cqi, 48px)"><div style="position: sticky; top: 0; height: var(--vh, 820px); box-sizing: border-box; padding: {{hk.padT}}px var(--padr) {{hk.padB}}px var(--padx); display: flex; align-items: center; overflow: hidden; --a: clamp(0, (var(--p, 1) - 0.06) * 2.6, 1); --b: clamp(0, (var(--p, 1) - 0.5) * 2.6, 1)"><div style="max-width: 1240px; width: 100%; margin: 0 auto; display: flex; flex-wrap: wrap; align-items: center; gap: {{hk.gap}}"><div style="flex: 1 1 300px; min-width: 0; display: flex; flex-direction: column; gap: 4px"><div style="display: flex; gap: 16px; padding: {{hk.phPad}}px 0; border-bottom: 1px solid rgba(236,239,243,0.1); opacity: calc(0.32 + 0.68 * clamp(0, min((var(--p, 1) + 1) * 8, (0.36 - var(--p, 1)) * 8), 1))"><span style="font-family: \'IBM Plex Mono\', ui-monospace, Menlo, monospace; font-size: 13px; color: #9CCFEA; padding-top: 6px">01</span><div style="display: flex; flex-direction: column; gap: 4px"><span style="font-family: \'Space Grotesk\', \'Helvetica Neue\', Arial, sans-serif; font-size: {{hk.ph}}; line-height: 1; font-weight: 600; letter-spacing: -0.04em">Ideate.</span><span style="display: {{hk.desc}}; font-size: 16px; line-height: 1.5; color: #B9C1CC">Frame a real security problem worth solving.</span></div></div><div style="display: flex; gap: 16px; padding: {{hk.phPad}}px 0; border-bottom: 1px solid rgba(236,239,243,0.1); opacity: calc(0.32 + 0.68 * clamp(0, min((var(--p, 1) - 0.3) * 8, (0.7 - var(--p, 1)) * 8), 1))"><span style="font-family: \'IBM Plex Mono\', ui-monospace, Menlo, monospace; font-size: 13px; color: #9CCFEA; padding-top: 6px">02</span><div style="display: flex; flex-direction: column; gap: 4px"><span style="font-family: \'Space Grotesk\', \'Helvetica Neue\', Arial, sans-serif; font-size: {{hk.ph}}; line-height: 1; font-weight: 600; letter-spacing: -0.04em">Build.</span><span style="display: {{hk.desc}}; font-size: 16px; line-height: 1.5; color: #B9C1CC">Turn the idea into a working prototype with your team.</span></div></div><div style="display: flex; gap: 16px; padding: {{hk.phPad}}px 0; border-bottom: 1px solid rgba(236,239,243,0.1); opacity: calc(0.32 + 0.68 * clamp(0, min((var(--p, 1) - 0.64) * 8, (2 - var(--p, 1)) * 8), 1))"><span style="font-family: \'IBM Plex Mono\', ui-monospace, Menlo, monospace; font-size: 13px; color: #9CCFEA; padding-top: 6px">03</span><div style="display: flex; flex-direction: column; gap: 4px"><span style="font-family: \'Space Grotesk\', \'Helvetica Neue\', Arial, sans-serif; font-size: {{hk.ph}}; line-height: 1; font-weight: 600; letter-spacing: -0.04em">Impact.</span><span style="display: {{hk.desc}}; font-size: 16px; line-height: 1.5; color: #B9C1CC">Present what changes because it exists.</span></div></div><div aria-hidden="true" style="position: relative; height: 2px; margin-top: 14px; background: rgba(236,239,243,0.1); overflow: hidden"><span style="position: absolute; left: 0; top: 0; height: 2px; width: 100%; background: #9CCFEA; transform-origin: left; transform: scaleX(var(--p, 1))"></span></div></div><div aria-hidden="true" style="flex: 1.3 1 300px; min-width: 0; display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); grid-template-rows: repeat(4, minmax(0, 1fr)); gap: calc({{hk.gapPx}}px - var(--b) * {{hk.gapShrink}}px); aspect-ratio: 3 / 2; max-width: {{hk.maxW}}px; --sc: {{hk.sc}}"><span style="grid-column: 1 / 3; grid-row: 1 / 3; border: 1px solid rgba(236,239,243,0.34); border-radius: calc((1 - var(--a)) * 50%); background: rgba(236,239,243, calc(var(--b) * 0.92)); transform: translate(calc((1 - var(--a)) * var(--sc) * -60px), calc((1 - var(--a)) * var(--sc) * -50px)) rotate(calc((1 - var(--a)) * -18deg)) scale(calc(0.7 + var(--a) * 0.3))"></span><span style="grid-column: 3 / 4; grid-row: 1 / 2; border: 1px solid rgba(236,239,243,0.34); border-radius: calc((1 - var(--a)) * 50%); background: rgba(236,239,243, calc(var(--b) * 0.3)); transform: translate(calc((1 - var(--a)) * var(--sc) * 20px), calc((1 - var(--a)) * var(--sc) * -90px)) rotate(calc((1 - var(--a)) * 24deg)) scale(calc(0.7 + var(--a) * 0.3))"></span><span style="grid-column: 4 / 7; grid-row: 1 / 2; border: 1px solid rgba(236,239,243,0.34); border-radius: calc((1 - var(--a)) * 50%); background: rgba(236,239,243, calc(var(--b) * 0.55)); transform: translate(calc((1 - var(--a)) * var(--sc) * 90px), calc((1 - var(--a)) * var(--sc) * -40px)) rotate(calc((1 - var(--a)) * 12deg)) scale(calc(0.7 + var(--a) * 0.3))"></span><span style="grid-column: 3 / 5; grid-row: 2 / 4; border: 1px solid rgba(156,207,234,0.7); border-radius: calc((1 - var(--a)) * 50%); background: rgba(156,207,234, calc(var(--b) * 0.92)); transform: translate(calc((1 - var(--a)) * var(--sc) * -20px), calc((1 - var(--a)) * var(--sc) * 30px)) rotate(calc((1 - var(--a)) * -30deg)) scale(calc(0.7 + var(--a) * 0.3))"></span><span style="grid-column: 5 / 7; grid-row: 2 / 3; border: 1px solid rgba(236,239,243,0.34); border-radius: calc((1 - var(--a)) * 50%); background: rgba(236,239,243, calc(var(--b) * 0.14)); transform: translate(calc((1 - var(--a)) * var(--sc) * 110px), calc((1 - var(--a)) * var(--sc) * 20px)) rotate(calc((1 - var(--a)) * 20deg)) scale(calc(0.7 + var(--a) * 0.3))"></span><span style="grid-column: 1 / 2; grid-row: 3 / 5; border: 1px solid rgba(236,239,243,0.34); border-radius: calc((1 - var(--a)) * 50%); background: rgba(236,239,243, calc(var(--b) * 0.7)); transform: translate(calc((1 - var(--a)) * var(--sc) * -100px), calc((1 - var(--a)) * var(--sc) * 40px)) rotate(calc((1 - var(--a)) * 16deg)) scale(calc(0.7 + var(--a) * 0.3))"></span><span style="grid-column: 2 / 3; grid-row: 3 / 4; border: 1px solid rgba(236,239,243,0.34); border-radius: calc((1 - var(--a)) * 50%); background: rgba(236,239,243, calc(var(--b) * 0.45)); transform: translate(calc((1 - var(--a)) * var(--sc) * -40px), calc((1 - var(--a)) * var(--sc) * 80px)) rotate(calc((1 - var(--a)) * -22deg)) scale(calc(0.7 + var(--a) * 0.3))"></span><span style="grid-column: 5 / 6; grid-row: 3 / 5; border: 1px solid rgba(236,239,243,0.34); border-radius: calc((1 - var(--a)) * 50%); background: rgba(236,239,243, calc(var(--b) * 0.2)); transform: translate(calc((1 - var(--a)) * var(--sc) * 60px), calc((1 - var(--a)) * var(--sc) * 90px)) rotate(calc((1 - var(--a)) * 28deg)) scale(calc(0.7 + var(--a) * 0.3))"></span><span style="grid-column: 6 / 7; grid-row: 3 / 5; border: 1px solid rgba(156,207,234,0.7); border-radius: calc((1 - var(--a)) * 50%); background: rgba(156,207,234, calc(var(--b) * 0.5)); transform: translate(calc((1 - var(--a)) * var(--sc) * 120px), calc((1 - var(--a)) * var(--sc) * 70px)) rotate(calc((1 - var(--a)) * -14deg)) scale(calc(0.7 + var(--a) * 0.3))"></span><span style="grid-column: 2 / 5; grid-row: 4 / 5; border: 1px solid rgba(236,239,243,0.34); border-radius: calc((1 - var(--a)) * 50%); background: rgba(236,239,243, calc(var(--b) * 0.8)); transform: translate(calc((1 - var(--a)) * var(--sc) * -10px), calc((1 - var(--a)) * var(--sc) * 110px)) rotate(calc((1 - var(--a)) * 10deg)) scale(calc(0.7 + var(--a) * 0.3))"></span></div></div></div></div><div style="max-width: 1240px; margin: 0 auto; padding: clamp(40px, 6cqi, 88px) var(--padr) 0 var(--padx); display: flex; flex-direction: column; gap: 48px"><div data-sp="e" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(360px, 100%), 1fr)); gap: 32px clamp(24px, 6cqi, 104px)"><p style="margin: 0; font-size: 18px; line-height: 1.65; color: #B9C1CC; text-wrap: pretty; opacity: clamp(0, var(--e, 1) * 3, 1)">The 2027 themes and problem statements have not been announced. They will be published here with the rules once confirmed. Earlier editions\' themes do not carry over.</p><dl style="margin: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(150px, 100%), 1fr)); column-gap: 24px; border-top: 1px solid rgba(236,239,243,0.14)"><div style="display: flex; flex-direction: column; gap: 6px; padding: 18px 0; border-bottom: 1px solid rgba(236,239,243,0.1); opacity: clamp(0, (var(--e, 1) - 0.05) * 4, 1)"><dt style="font-family: \'IBM Plex Mono\', ui-monospace, Menlo, monospace; font-size: 13px; color: #8B95A3">Team size</dt><dd style="margin: 0; font-size: 18px; font-weight: 500; color: #A3ACB8">To be announced</dd></div><div style="display: flex; flex-direction: column; gap: 6px; padding: 18px 0; border-bottom: 1px solid rgba(236,239,243,0.1); opacity: clamp(0, (var(--e, 1) - 0.1) * 4, 1)"><dt style="font-family: \'IBM Plex Mono\', ui-monospace, Menlo, monospace; font-size: 13px; color: #8B95A3">Duration</dt><dd style="margin: 0; font-size: 18px; font-weight: 500; color: #A3ACB8">To be announced</dd></div><div style="display: flex; flex-direction: column; gap: 6px; padding: 18px 0; border-bottom: 1px solid rgba(236,239,243,0.1); opacity: clamp(0, (var(--e, 1) - 0.15) * 4, 1)"><dt style="font-family: \'IBM Plex Mono\', ui-monospace, Menlo, monospace; font-size: 13px; color: #8B95A3">Submission &amp; judging</dt><dd style="margin: 0; font-size: 18px; font-weight: 500; color: #A3ACB8">To be announced</dd></div><div style="display: flex; flex-direction: column; gap: 6px; padding: 18px 0; border-bottom: 1px solid rgba(236,239,243,0.1); opacity: clamp(0, (var(--e, 1) - 0.2) * 4, 1)"><dt style="font-family: \'IBM Plex Mono\', ui-monospace, Menlo, monospace; font-size: 13px; color: #8B95A3">Prizes</dt><dd style="margin: 0; font-size: 18px; font-weight: 500; color: #A3ACB8">To be announced</dd></div></dl></div><div data-sp="e" style="display: flex; flex-direction: column; gap: 20px"><div style="display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 8px 12px; opacity: clamp(0, var(--e, 1) * 3, 1)"><h3 style="margin: 0; font-family: \'Space Grotesk\', \'Helvetica Neue\', Arial, sans-serif; font-size: 22px; font-weight: 600; letter-spacing: -0.02em">2027 themes</h3><span style="font-size: 15px; color: #A3ACB8">Released with the problem statements</span></div><div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(240px, 100%), 1fr)); gap: 14px"><sc-for list="{{themes}}" as="th" hint-placeholder-count="3"><div style="display: flex; flex-direction: column; justify-content: space-between; gap: {{th.gap}}px; min-height: {{th.h}}px; padding: 24px; border: 1px dashed rgba(236,239,243,0.2); clip-path: inset(0 calc(clamp(0, 1 - (var(--e, 1) - {{th.d}}) * 3, 1) * 100%) 0 0)"><span style="font-family: \'Space Grotesk\', \'Helvetica Neue\', Arial, sans-serif; font-size: {{th.size}}px; line-height: 0.85; font-weight: 600; letter-spacing: -0.05em; color: #39414C">{{th.n}}</span><span style="display: flex; align-items: center; justify-content: space-between; gap: 12px; font-size: 17px; font-weight: 500; color: #A3ACB8">Theme to be announced<span style="padding: 3px 10px; border-radius: 999px; border: 1px solid rgba(156,207,234,0.45); font-family: \'IBM Plex Mono\', ui-monospace, Menlo, monospace; font-size: 12px; color: #9CCFEA">TBA</span></span></div></sc-for></div></div></div></section><section id="sessions" aria-labelledby="sessions-h" style="position: relative; scroll-margin-top: 72px; padding: clamp(96px, 11cqi, 160px) var(--padr) clamp(96px, 11cqi, 160px) var(--padx); background: #ECEFF3; color: #0B0D10"><div style="max-width: 1240px; margin: 0 auto; display: flex; flex-direction: column; gap: clamp(44px, 6cqi, 88px)"><div data-sp="e" style="display: grid; grid-template-columns: {{ss.head}}; gap: 18px clamp(24px, 4cqi, 64px); align-items: start"><span style="padding-top: {{ss.labelPad}}px; font-family: \'IBM Plex Mono\', ui-monospace, Menlo, monospace; font-size: 13px; color: #2F5F7A; opacity: clamp(0, var(--e, 1) * 4, 1)">05 — Expert sessions</span><h2 id="sessions-h" aria-label="Talks, workshops and the people who judge." style="margin: 0; min-width: 0; font-family: \'Space Grotesk\', \'Helvetica Neue\', Arial, sans-serif; font-size: clamp(40px, 6.4cqi, 96px); line-height: 0.96; font-weight: 600; letter-spacing: -0.05em"><span aria-hidden="true" style="display: block; overflow: hidden; padding-bottom: 0.08em; margin-bottom: -0.08em"><span style="display: block; transform: translateY(calc(clamp(0, 1 - (var(--e, 1) - 0.04) * 3.2, 1) * 110%))">Talks, workshops</span></span><span aria-hidden="true" style="display: block; overflow: hidden; padding-bottom: 0.08em; margin-bottom: -0.08em"><span style="display: block; transform: translateY(calc(clamp(0, 1 - (var(--e, 1) - 0.1) * 3.2, 1) * 110%))">and the people</span></span><span aria-hidden="true" style="display: block; overflow: hidden; padding-bottom: 0.08em; margin-bottom: -0.08em"><span style="display: block; color: #2F5F7A; transform: translateY(calc(clamp(0, 1 - (var(--e, 1) - 0.16) * 3.2, 1) * 110%))">who judge.</span></span></h2></div><div style="display: flex; flex-direction: column; border-bottom: 1px solid rgba(11,13,16,0.2)"><sc-for list="{{sessions}}" as="s" hint-placeholder-count="3"><div data-sp="e" onMouseEnter="{{s.enter}}" onMouseLeave="{{sessOff}}" style="position: relative; display: grid; grid-template-columns: {{ss.row}}; gap: 10px clamp(20px, 4cqi, 56px); align-items: baseline; padding: 30px 0; transition: background-color .35s ease; background: {{s.bg}}"><span aria-hidden="true" style="position: absolute; left: 0; right: 0; top: 0; height: 1px; background: rgba(11,13,16,0.22); transform-origin: left; transform: scaleX(clamp(0, (var(--e, 1) - 0.1) * 2.6, 1))"></span><span style="display: {{ss.keyDisp}}; font-family: \'IBM Plex Mono\', ui-monospace, Menlo, monospace; font-size: 13px; color: #4A525D; opacity: clamp(0, (var(--e, 1) - 0.2) * 3, 1)">{{s.k}}</span><h3 style="margin: 0; min-width: 0; overflow: hidden; padding-bottom: 0.08em; font-family: \'Space Grotesk\', \'Helvetica Neue\', Arial, sans-serif; font-size: clamp(32px, 4cqi, 56px); line-height: 1; font-weight: 600; letter-spacing: -0.04em"><span style="display: block; transform: translate({{s.x}}px, calc(clamp(0, 1 - (var(--e, 1) - 0.18) * 3, 1) * 110%)); transition: transform .45s cubic-bezier(.2,.75,.15,1)">{{s.title}}</span></h3><p style="margin: 0; min-width: 0; font-size: 17px; line-height: 1.6; color: {{s.textColor}}; text-wrap: pretty; transition: color .35s ease; opacity: clamp(0, (var(--e, 1) - 0.3) * 3, 1)">{{s.text}}</p><span style="justify-self: {{ss.pillAlign}}; display: inline-flex; align-items: center; padding: 4px 12px; border-radius: 999px; border: 1px solid rgba(11,13,16,0.35); background: {{s.pillBg}}; color: {{s.pillColor}}; font-family: \'IBM Plex Mono\', ui-monospace, Menlo, monospace; font-size: 12px; transition: background-color .3s ease, color .3s ease; opacity: clamp(0, (var(--e, 1) - 0.35) * 3, 1)">TBA</span></div></sc-for></div><div data-sp="e" style="display: flex; flex-direction: column; gap: 22px"><div style="display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 8px 12px; opacity: clamp(0, var(--e, 1) * 3, 1)"><h3 style="margin: 0; font-family: \'Space Grotesk\', \'Helvetica Neue\', Arial, sans-serif; font-size: 22px; font-weight: 600; letter-spacing: -0.02em">Speakers &amp; judges</h3><span style="font-size: 15px; color: #3A414B">Profiles appear here as they are confirmed</span></div><div style="display: grid; grid-template-columns: {{ss.prof}}; gap: 24px 16px"><sc-for list="{{profiles}}" as="pr" hint-placeholder-count="5"><div onMouseEnter="{{pr.enter}}" onMouseLeave="{{profOff}}" style="display: flex; flex-direction: column; gap: 12px; min-width: 0"><svg viewBox="0 0 100 100" aria-hidden="true" style="display: block; width: 100%; max-width: 220px; height: auto; transform: scale({{pr.sc}}); transition: transform .5s cubic-bezier(.2,.75,.15,1)"><circle cx="50" cy="50" r="49" fill="{{pr.fill}}" stroke="none" style="transition: fill .4s ease"></circle><circle cx="50" cy="50" r="49" fill="none" stroke="rgba(11,13,16,0.42)" stroke-width="0.6" stroke-dasharray="308" style="stroke-dashoffset: calc(clamp(0, 1 - (var(--e, 1) - {{pr.d}}) * 2.4, 1) * 308); transform: rotate(-90deg); transform-origin: 50px 50px"></circle></svg><span style="font-size: 15px; font-weight: 500; opacity: clamp(0, (var(--e, 1) - {{pr.d}} - 0.2) * 3, 1)">{{pr.label}}</span></div></sc-for></div></div></div></section><section id="schedule" aria-labelledby="schedule-h" style="position: relative; scroll-margin-top: 72px; padding: clamp(104px, 12cqi, 176px) var(--padr) clamp(88px, 10cqi, 150px) var(--padx)"><div style="max-width: 1240px; margin: 0 auto; display: flex; flex-direction: column; gap: clamp(36px, 5cqi, 72px)"><div data-sp="e" style="display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 28px"><div style="min-width: 0; display: flex; flex-direction: column; gap: 16px"><span style="font-family: \'IBM Plex Mono\', ui-monospace, Menlo, monospace; font-size: 13px; color: #9CCFEA; opacity: clamp(0, var(--e, 1) * 4, 1)">06 — Event schedule</span><h2 id="schedule-h" style="margin: 0 0 0 -0.03em; font-family: \'Space Grotesk\', \'Helvetica Neue\', Arial, sans-serif; font-size: clamp(50px, 11cqi, 160px); line-height: 0.82; font-weight: 700; letter-spacing: -0.06em; overflow: hidden; padding-bottom: 0.06em"><span style="display: block; transform: translateY(calc(clamp(0, 1 - (var(--e, 1) - 0.05) * 3, 1) * 105%))">Schedule</span></h2></div><div style="display: flex; flex-direction: column; align-items: flex-start; gap: 12px; opacity: clamp(0, (var(--e, 1) - 0.2) * 3, 1)"><div role="tablist" aria-label="Festival days" style="display: flex; padding: 4px; border-radius: 999px; border: 1px solid rgba(236,239,243,0.18)"><button type="button" role="tab" aria-selected="{{day.one}}" onClick="{{pickDay1}}" style="min-height: 44px; padding: 0 22px; border: 0; border-radius: 999px; background: {{day.oneBg}}; color: {{day.oneColor}}; font-family: \'DM Sans\', \'Helvetica Neue\', Arial, sans-serif; font-size: 15px; font-weight: 600; cursor: pointer; transition: background-color .3s ease, color .3s ease">Day 01</button><button type="button" role="tab" aria-selected="{{day.two}}" onClick="{{pickDay2}}" style="min-height: 44px; padding: 0 22px; border: 0; border-radius: 999px; background: {{day.twoBg}}; color: {{day.twoColor}}; font-family: \'DM Sans\', \'Helvetica Neue\', Arial, sans-serif; font-size: 15px; font-weight: 600; cursor: pointer; transition: background-color .3s ease, color .3s ease">Day 02</button></div><span style="font-size: 15px; color: #A3ACB8">{{day.label}} · date to be announced</span></div></div><div data-sp="t" role="tabpanel" aria-label="{{day.label}} schedule" style="position: relative; padding-left: {{sch.indent}}px"><span aria-hidden="true" style="position: absolute; left: 6px; top: 0; bottom: 0; width: 1px; background: rgba(236,239,243,0.14)"></span><span aria-hidden="true" style="position: absolute; left: 6px; top: 0; bottom: 0; width: 1px; background: #9CCFEA; transform-origin: top; transform: scaleY(var(--t, 1))"></span><span aria-hidden="true" style="position: absolute; left: 0; top: 100%; width: 13px; height: 13px; margin-top: -6px; border-radius: 50%; background: #9CCFEA; box-shadow: 0 0 0 6px rgba(156,207,234,0.14); transform: translateY(calc((var(--t, 1) - 1) * var(--h, 0px))); will-change: transform"></span><sc-for list="{{slots}}" as="s" hint-placeholder-count="6"><div data-sp="e" style="position: relative; border-bottom: 1px solid rgba(236,239,243,0.1); opacity: calc(0.5 + 0.5 * clamp(0, (var(--e, 1) - 0.4) * 2.5, 1)); transform: translateX(calc(clamp(0, 1 - (var(--e, 1) - 0.4) * 2.5, 1) * 16px))"><span aria-hidden="true" style="position: absolute; left: calc({{sch.indent}}px * -1 + 2px); top: 34px; width: 9px; height: 9px; border-radius: 50%; border: 1px solid #9CCFEA; box-sizing: border-box; background: rgba(156,207,234, clamp(0, (var(--e, 1) - 0.82) * 6, 1))"></span><button type="button" onClick="{{s.toggle}}" aria-expanded="{{s.open}}" aria-controls="{{s.pid}}" style="width: 100%; display: grid; grid-template-columns: {{sch.cols}}; align-items: center; gap: {{sch.gap}}px; min-height: 76px; padding: 16px 0; border: 0; background: none; color: #ECEFF3; text-align: left; cursor: pointer; font-family: \'DM Sans\', \'Helvetica Neue\', Arial, sans-serif"><span style="display: flex; flex-direction: column; gap: 3px; min-width: 0"><span style="font-family: \'IBM Plex Mono\', ui-monospace, Menlo, monospace; font-size: 12px; color: #8B95A3">{{s.k}}</span><span style="font-family: \'IBM Plex Mono\', ui-monospace, Menlo, monospace; font-size: 16px; color: #A3ACB8">--:--</span></span><span style="min-width: 0; font-family: \'Space Grotesk\', \'Helvetica Neue\', Arial, sans-serif; font-size: {{sch.title}}px; font-weight: 500; letter-spacing: -0.025em; color: #B9C1CC">To be announced</span><span aria-hidden="true" style="display: inline-flex; align-items: center; justify-content: center; width: 36px; height: 36px; border-radius: 50%; border: 1px solid rgba(236,239,243,0.2); color: #ECEFF3; font-size: 18px; transform: rotate({{s.rot}}deg); transition: transform .45s cubic-bezier(.2,.75,.15,1)">+</span></button><div id="{{s.pid}}" aria-hidden="{{s.hid}}" style="display: grid; grid-template-rows: {{s.rows}}; transition: grid-template-rows .5s cubic-bezier(.2,.75,.15,1)"><div style="overflow: hidden; min-height: 0"><div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(150px, 100%), 1fr)); gap: 14px 28px; padding: 2px 0 24px {{sch.detailPad}}px"><div style="display: flex; flex-direction: column; gap: 4px"><span style="font-family: \'IBM Plex Mono\', ui-monospace, Menlo, monospace; font-size: 12px; color: #8B95A3">Time</span><span style="font-size: 16px; color: #B9C1CC">To be announced</span></div><div style="display: flex; flex-direction: column; gap: 4px"><span style="font-family: \'IBM Plex Mono\', ui-monospace, Menlo, monospace; font-size: 12px; color: #8B95A3">Location</span><span style="font-size: 16px; color: #B9C1CC">To be announced</span></div><div style="display: flex; flex-direction: column; gap: 4px"><span style="font-family: \'IBM Plex Mono\', ui-monospace, Menlo, monospace; font-size: 12px; color: #8B95A3">Track</span><span style="font-size: 16px; color: #B9C1CC">General · CTF · Hackathon</span></div><div style="display: flex; flex-direction: column; gap: 4px"><span style="font-family: \'IBM Plex Mono\', ui-monospace, Menlo, monospace; font-size: 12px; color: #8B95A3">Details</span><span style="font-size: 16px; color: #B9C1CC">Published with the 2027 schedule</span></div></div></div></div></div></sc-for></div><div data-sp="e" style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px 20px; opacity: clamp(0, var(--e, 1) * 3, 1)"><div style="display: flex; flex-wrap: wrap; gap: 10px 24px; font-size: 15px; color: #A3ACB8"><span style="display: inline-flex; align-items: center; gap: 10px"><span aria-hidden="true" style="width: 3px; height: 18px; background: #ECEFF3"></span>General</span><span style="display: inline-flex; align-items: center; gap: 10px"><span aria-hidden="true" style="width: 3px; height: 18px; background: #9CCFEA"></span>CTF</span><span style="display: inline-flex; align-items: center; gap: 10px"><span aria-hidden="true" style="width: 3px; height: 18px; background: #6E8FA6"></span>Hackathon</span><span style="display: inline-flex; align-items: center; gap: 10px"><span aria-hidden="true" style="width: 3px; height: 18px; border-left: 1px dashed #8B95A3"></span>Break</span></div><p style="margin: 0; font-size: 15px; color: #A3ACB8">The full 2027 schedule will be published here once dates are confirmed.</p></div></div></section><section id="venue" aria-labelledby="venue-h" style="position: relative; scroll-margin-top: 72px; padding: clamp(96px, 11cqi, 160px) var(--padr) clamp(96px, 11cqi, 160px) var(--padx); background: #0A0B0E; border-top: 1px solid rgba(236,239,243,0.07)"><div style="max-width: 1240px; margin: 0 auto; display: grid; grid-template-columns: {{vn.cols}}; gap: 48px clamp(24px, 6cqi, 104px); align-items: stretch"><div data-sp="e" style="min-width: 0; display: flex; flex-direction: column; justify-content: space-between; gap: 40px"><div style="display: flex; flex-direction: column; gap: 20px"><span style="font-family: \'IBM Plex Mono\', ui-monospace, Menlo, monospace; font-size: 13px; color: #9CCFEA; opacity: clamp(0, var(--e, 1) * 4, 1)">07 — Venue</span><h2 id="venue-h" aria-label="CBIT, Hyderabad" style="margin: 0; font-family: \'Space Grotesk\', \'Helvetica Neue\', Arial, sans-serif; font-size: clamp(46px, 7.4cqi, 112px); line-height: 0.92; font-weight: 600; letter-spacing: -0.055em"><span aria-hidden="true" style="display: block; overflow: hidden; padding-bottom: 0.08em; margin-bottom: -0.08em"><span style="display: block; transform: translateY(calc(clamp(0, 1 - (var(--e, 1) - 0.04) * 3.2, 1) * 110%))">CBIT,</span></span><span aria-hidden="true" style="display: block; overflow: hidden; padding-bottom: 0.08em; margin-bottom: -0.08em"><span style="display: block; transform: translateY(calc(clamp(0, 1 - (var(--e, 1) - 0.1) * 3.2, 1) * 110%))">Hyderabad</span></span></h2></div><address style="font-style: normal; display: flex; flex-direction: column; gap: 20px"><span style="font-family: \'Space Grotesk\', \'Helvetica Neue\', Arial, sans-serif; font-size: clamp(21px, 2.2cqi, 28px); line-height: 1.25; font-weight: 500; letter-spacing: -0.02em; clip-path: inset(0 0 calc(clamp(0, 1 - (var(--e, 1) - 0.25) * 3, 1) * 100%) 0)">Chaitanya Bharathi Institute of Technology</span><span style="font-size: 18px; line-height: 1.6; color: #B9C1CC; clip-path: inset(0 0 calc(clamp(0, 1 - (var(--e, 1) - 0.32) * 3, 1) * 100%) 0)">Gandipet, Hyderabad<br>Telangana 500075, India</span><div style="display: flex; flex-wrap: wrap; gap: 10px; opacity: clamp(0, (var(--e, 1) - 0.4) * 3, 1)"><a href="https://www.google.com/maps/search/?api=1&amp;query=Chaitanya+Bharathi+Institute+of+Technology+Hyderabad" target="_blank" rel="noopener" style="display: inline-flex; align-items: center; gap: 10px; min-height: 48px; padding: 0 22px; border-radius: 999px; background: #ECEFF3; color: #060709; font-size: 15px; font-weight: 600; text-decoration: none">Open in Google Maps<span aria-hidden="true">↗</span></a><a href="https://www.google.com/maps/dir/?api=1&amp;destination=Chaitanya+Bharathi+Institute+of+Technology+Hyderabad" target="_blank" rel="noopener" style="display: inline-flex; align-items: center; gap: 10px; min-height: 48px; padding: 0 22px; border-radius: 999px; border: 1px solid rgba(236,239,243,0.3); color: #ECEFF3; font-size: 15px; font-weight: 500; text-decoration: none">Get directions<span aria-hidden="true">↗</span></a></div><span style="display: inline-flex; align-items: center; gap: 12px; font-size: 15px; color: #A3ACB8; opacity: clamp(0, (var(--e, 1) - 0.48) * 3, 1)"><span aria-hidden="true" style="flex: 0 0 auto; width: 9px; height: 9px; border-radius: 50%; border: 1px solid #9CCFEA; box-sizing: border-box"></span>Halls and labs for each track to be announced</span></address></div><div data-sp="e" style="position: relative; min-width: 0; min-height: {{vn.plateH}}px; display: flex; flex-direction: column; justify-content: space-between; padding: clamp(20px, 3cqi, 40px); border: 1px solid rgba(236,239,243,0.12); background: #060709; overflow: hidden; clip-path: inset(calc(clamp(0, 1 - (var(--e, 1) - 0.05) * 2.2, 1) * 50%) 0 calc(clamp(0, 1 - (var(--e, 1) - 0.05) * 2.2, 1) * 50%) 0)"><span aria-hidden="true" style="position: absolute; left: 50%; top: 50%; width: 92%; aspect-ratio: 1; border-radius: 50%; border: 1px solid rgba(236,239,243,0.08); transform: translate(-50%, -50%) scale(calc(0.3 + var(--e, 1) * 0.7))"></span><span aria-hidden="true" style="position: absolute; left: 50%; top: 50%; width: 58%; aspect-ratio: 1; border-radius: 50%; border: 1px solid rgba(236,239,243,0.1); transform: translate(-50%, -50%) scale(calc(0.4 + var(--e, 1) * 0.6))"></span><span aria-hidden="true" style="position: absolute; left: 50%; top: 50%; width: 26%; aspect-ratio: 1; border-radius: 50%; border: 1px solid rgba(156,207,234,0.3); transform: translate(-50%, -50%) scale(calc(0.5 + var(--e, 1) * 0.5))"></span><div style="position: relative; display: flex; flex-wrap: wrap; justify-content: space-between; gap: 8px 16px; font-family: \'IBM Plex Mono\', ui-monospace, Menlo, monospace; font-size: 13px; color: #8B95A3"><span>Gandipet · Hyderabad</span><span>Telangana</span></div><div style="position: relative; display: flex; flex-direction: column; align-items: center; gap: 18px"><img loading="lazy" decoding="async" src="/assets/emblem-480.webp" alt="" aria-hidden="true" draggable="false" width="480" height="240" style="width: clamp(100px, 12cqi, 170px); height: auto; opacity: clamp(0, (var(--e, 1) - 0.3) * 3, 1); transform: translateY(calc((1 - var(--e, 1)) * 60px))"><span aria-hidden="true" style="width: 12px; height: 12px; border-radius: 50%; background: #9CCFEA; box-shadow: 0 0 0 10px rgba(156,207,234,0.12)"></span></div><div style="position: relative; display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 6px 20px"><span style="font-family: \'Space Grotesk\', \'Helvetica Neue\', Arial, sans-serif; font-size: clamp(28px, 3.6cqi, 52px); line-height: 1; font-weight: 600; letter-spacing: -0.045em; white-space: nowrap; clip-path: inset(-10% calc(clamp(0, 1 - (var(--e, 1) - 0.35) * 2.6, 1) * 100%) -10% 0)">17.392° N</span><span style="font-family: \'Space Grotesk\', \'Helvetica Neue\', Arial, sans-serif; font-size: clamp(28px, 3.6cqi, 52px); line-height: 1; font-weight: 600; letter-spacing: -0.045em; white-space: nowrap; color: #9CCFEA; clip-path: inset(-10% 0 -10% calc(clamp(0, 1 - (var(--e, 1) - 0.42) * 2.6, 1) * 100%))">78.317° E</span></div></div></div></section><section id="partners" aria-labelledby="partners-h" style="position: relative; scroll-margin-top: 72px; padding: clamp(104px, 12cqi, 176px) var(--padr) clamp(88px, 10cqi, 150px) var(--padx)"><div style="max-width: 1240px; margin: 0 auto; display: flex; flex-direction: column; gap: clamp(44px, 6cqi, 88px)"><div data-sp="e" style="display: grid; grid-template-columns: {{pt.head}}; gap: 24px clamp(24px, 4cqi, 64px); align-items: end"><div style="min-width: 0; display: flex; flex-direction: column; gap: 18px"><span style="font-family: \'IBM Plex Mono\', ui-monospace, Menlo, monospace; font-size: 13px; color: #9CCFEA; opacity: clamp(0, var(--e, 1) * 4, 1)">08 — Sponsors &amp; partners</span><h2 id="partners-h" aria-label="The 2027 partners are being confirmed." style="margin: 0; font-family: \'Space Grotesk\', \'Helvetica Neue\', Arial, sans-serif; font-size: clamp(38px, 6.2cqi, 92px); line-height: 0.96; font-weight: 600; letter-spacing: -0.05em"><span aria-hidden="true" style="display: block; overflow: hidden; padding-bottom: 0.08em; margin-bottom: -0.08em"><span style="display: block; transform: translateY(calc(clamp(0, 1 - (var(--e, 1) - 0.04) * 3.2, 1) * 110%))">The 2027 partners</span></span><span aria-hidden="true" style="display: block; overflow: hidden; padding-bottom: 0.08em; margin-bottom: -0.08em"><span style="display: block; transform: translateY(calc(clamp(0, 1 - (var(--e, 1) - 0.1) * 3.2, 1) * 110%))">are being confirmed.</span></span></h2></div><div style="min-width: 0; display: flex; flex-direction: column; gap: 16px; opacity: clamp(0, (var(--e, 1) - 0.25) * 3, 1)"><p style="margin: 0; font-size: 18px; line-height: 1.6; color: #B9C1CC; text-wrap: pretty">Support the people who will defend what comes next. Partnership opportunities for CyberFest 2027 are open.</p><a href="mailto:ddc@cbit.ac.in?subject=CyberFest%202027%20partnership" style="display: inline-flex; flex-wrap: wrap; align-items: center; align-self: flex-start; gap: 4px 10px; min-height: 48px; padding: 8px 22px; box-sizing: border-box; border-radius: 26px; border: 1px solid rgba(236,239,243,0.3); color: #ECEFF3; font-size: 15px; font-weight: 500; text-decoration: none"><span>Become a partner</span><span style="color: #A3ACB8">ddc@cbit.ac.in</span></a></div></div><div style="display: flex; flex-direction: column; border-bottom: 1px solid rgba(236,239,243,0.14)"><sc-for list="{{tiers}}" as="tr" hint-placeholder-count="4"><div data-sp="e" style="position: relative; display: grid; grid-template-columns: {{pt.tier}}; gap: 14px 32px; padding: 26px 0"><span aria-hidden="true" style="position: absolute; left: 0; right: 0; top: 0; height: 1px; background: rgba(236,239,243,0.14); transform-origin: left; transform: scaleX(clamp(0, (var(--e, 1) - 0.05) * 2.6, 1))"></span><span style="font-family: \'Space Grotesk\', \'Helvetica Neue\', Arial, sans-serif; font-size: 20px; font-weight: 600; letter-spacing: -0.02em; opacity: clamp(0, (var(--e, 1) - 0.1) * 3, 1)">{{tr.name}}</span><div style="min-width: 0; display: grid; grid-template-columns: repeat({{tr.cols}}, minmax(0, 1fr)); gap: 10px"><sc-for list="{{tr.slots}}" as="sl" hint-placeholder-count="2"><div style="display: flex; align-items: center; justify-content: center; gap: 10px; min-height: {{tr.h}}px; border: 1px dashed rgba(236,239,243,0.2); font-size: 15px; color: #8B95A3; opacity: clamp(0, (var(--e, 1) - {{sl.d}}) * 4, 1); transform: translateY(calc(clamp(0, 1 - (var(--e, 1) - {{sl.d}}) * 4, 1) * 16px))">{{sl.label}}</div></sc-for></div></div></sc-for></div></div></section><section id="register" aria-labelledby="register-h" style="position: relative; scroll-margin-top: 72px; padding: clamp(104px, 12cqi, 180px) var(--padr) clamp(104px, 12cqi, 180px) var(--padx); background: #0A0B0E; border-top: 1px solid rgba(236,239,243,0.07); overflow: hidden"><div data-sp="e" style="max-width: 1100px; margin: 0 auto; display: flex; flex-direction: column; align-items: center; gap: {{rg.gap}}px; text-align: center"><div role="img" aria-label="CyberFest emblem" style="position: relative; width: clamp(220px, 38cqi, 560px); aspect-ratio: 1774 / 887"><img loading="lazy" decoding="async" src="/assets/f-L1.webp" alt="" draggable="false" style="position: absolute; left: 4.96%; top: 0%; width: 15.9%; height: auto; opacity: clamp(0, (var(--e, 1) - 0.26) * 3, 1); transform: translate(calc(clamp(0, 1 - (var(--e, 1) - 0.26) * 2, 1) * -{{rg.f}}px), calc(clamp(0, 1 - (var(--e, 1) - 0.26) * 2, 1) * -43px)) rotate(calc(clamp(0, 1 - (var(--e, 1) - 0.26) * 2, 1) * -18deg))"><img loading="lazy" decoding="async" src="/assets/f-L2.webp" alt="" draggable="false" style="position: absolute; left: 19.39%; top: 23.79%; width: 13.75%; height: auto; opacity: clamp(0, (var(--e, 1) - 0.14) * 3, 1); transform: translate(calc(clamp(0, 1 - (var(--e, 1) - 0.14) * 2, 1) * -{{rg.f}}px), calc(clamp(0, 1 - (var(--e, 1) - 0.14) * 2, 1) * -23px)) rotate(calc(clamp(0, 1 - (var(--e, 1) - 0.14) * 2, 1) * -12deg))"><img loading="lazy" decoding="async" src="/assets/f-L3.webp" alt="" draggable="false" style="position: absolute; left: 10.94%; top: 33.71%; width: 15.67%; height: auto; opacity: clamp(0, (var(--e, 1) - 0.22) * 3, 1); transform: translate(calc(clamp(0, 1 - (var(--e, 1) - 0.22) * 2, 1) * -{{rg.f}}px), calc(clamp(0, 1 - (var(--e, 1) - 0.22) * 2, 1) * -11px)) rotate(calc(clamp(0, 1 - (var(--e, 1) - 0.22) * 2, 1) * -22deg))"><img loading="lazy" decoding="async" src="/assets/f-L4.webp" alt="" draggable="false" style="position: absolute; left: 30.05%; top: 23.56%; width: 17.53%; height: auto; opacity: clamp(0, (var(--e, 1) - 0.06) * 3, 1); transform: translate(calc(clamp(0, 1 - (var(--e, 1) - 0.06) * 2, 1) * -{{rg.f}}px), calc(clamp(0, 1 - (var(--e, 1) - 0.06) * 2, 1) * -24px)) rotate(calc(clamp(0, 1 - (var(--e, 1) - 0.06) * 2, 1) * -8deg))"><img loading="lazy" decoding="async" src="/assets/f-L5.webp" alt="" draggable="false" style="position: absolute; left: 11.44%; top: 51.75%; width: 26.21%; height: auto; opacity: clamp(0, (var(--e, 1) - 0.18) * 3, 1); transform: translate(calc(clamp(0, 1 - (var(--e, 1) - 0.18) * 2, 1) * -{{rg.f}}px), calc(clamp(0, 1 - (var(--e, 1) - 0.18) * 2, 1) * 29px)) rotate(calc(clamp(0, 1 - (var(--e, 1) - 0.18) * 2, 1) * -14deg))"><img loading="lazy" decoding="async" src="/assets/f-L6.webp" alt="" draggable="false" style="position: absolute; left: 21.31%; top: 63.47%; width: 28.69%; height: auto; opacity: clamp(0, (var(--e, 1) - 0.1) * 3, 1); transform: translate(calc(clamp(0, 1 - (var(--e, 1) - 0.1) * 2, 1) * -{{rg.f2}}px), calc(clamp(0, 1 - (var(--e, 1) - 0.1) * 2, 1) * 80px)) rotate(calc(clamp(0, 1 - (var(--e, 1) - 0.1) * 2, 1) * -6deg))"><img loading="lazy" decoding="async" src="/assets/f-R1.webp" alt="" draggable="false" style="position: absolute; left: 79.26%; top: 1.69%; width: 17.59%; height: auto; opacity: clamp(0, (var(--e, 1) - 0.28) * 3, 1); transform: translate(calc(clamp(0, 1 - (var(--e, 1) - 0.28) * 2, 1) * {{rg.f}}px), calc(clamp(0, 1 - (var(--e, 1) - 0.28) * 2, 1) * -41px)) rotate(calc(clamp(0, 1 - (var(--e, 1) - 0.28) * 2, 1) * 18deg))"><img loading="lazy" decoding="async" src="/assets/f-R2.webp" alt="" draggable="false" style="position: absolute; left: 66.85%; top: 3.49%; width: 14.04%; height: auto; opacity: clamp(0, (var(--e, 1) - 0.16) * 3, 1); transform: translate(calc(clamp(0, 1 - (var(--e, 1) - 0.16) * 2, 1) * {{rg.f}}px), calc(clamp(0, 1 - (var(--e, 1) - 0.16) * 2, 1) * -43px)) rotate(calc(clamp(0, 1 - (var(--e, 1) - 0.16) * 2, 1) * 12deg))"><img loading="lazy" decoding="async" src="/assets/f-R3.webp" alt="" draggable="false" style="position: absolute; left: 73.56%; top: 33.82%; width: 21.98%; height: auto; opacity: clamp(0, (var(--e, 1) - 0.24) * 3, 1); transform: translate(calc(clamp(0, 1 - (var(--e, 1) - 0.24) * 2, 1) * {{rg.f}}px), calc(clamp(0, 1 - (var(--e, 1) - 0.24) * 2, 1) * -11px)) rotate(calc(clamp(0, 1 - (var(--e, 1) - 0.24) * 2, 1) * 22deg))"><img loading="lazy" decoding="async" src="/assets/f-R4.webp" alt="" draggable="false" style="position: absolute; left: 52.25%; top: 19.84%; width: 17.81%; height: auto; opacity: clamp(0, (var(--e, 1) - 0.08) * 3, 1); transform: translate(calc(clamp(0, 1 - (var(--e, 1) - 0.08) * 2, 1) * {{rg.f}}px), calc(clamp(0, 1 - (var(--e, 1) - 0.08) * 2, 1) * -33px)) rotate(calc(clamp(0, 1 - (var(--e, 1) - 0.08) * 2, 1) * 8deg))"><img loading="lazy" decoding="async" src="/assets/f-R5.webp" alt="" draggable="false" style="position: absolute; left: 62.29%; top: 51.52%; width: 27.4%; height: auto; opacity: clamp(0, (var(--e, 1) - 0.2) * 3, 1); transform: translate(calc(clamp(0, 1 - (var(--e, 1) - 0.2) * 2, 1) * {{rg.f}}px), calc(clamp(0, 1 - (var(--e, 1) - 0.2) * 2, 1) * 30px)) rotate(calc(clamp(0, 1 - (var(--e, 1) - 0.2) * 2, 1) * 14deg))"><img loading="lazy" decoding="async" src="/assets/f-R6.webp" alt="" draggable="false" style="position: absolute; left: 50%; top: 63.47%; width: 22.72%; height: auto; opacity: clamp(0, (var(--e, 1) - 0.12) * 3, 1); transform: translate(calc(clamp(0, 1 - (var(--e, 1) - 0.12) * 2, 1) * {{rg.f2}}px), calc(clamp(0, 1 - (var(--e, 1) - 0.12) * 2, 1) * 87px)) rotate(calc(clamp(0, 1 - (var(--e, 1) - 0.12) * 2, 1) * 6deg))"><img loading="lazy" decoding="async" src="/assets/f-CT.webp" alt="" draggable="false" style="position: absolute; left: 40.08%; top: 7.78%; width: 19%; height: auto; opacity: clamp(0, var(--e, 1) * 3, 1); transform: translate(0px, calc(clamp(0, 1 - var(--e, 1) * 2, 1) * -90px))"><img loading="lazy" decoding="async" src="/assets/f-CB.webp" alt="" draggable="false" style="position: absolute; left: 40.64%; top: 67.08%; width: 20.86%; height: auto; opacity: clamp(0, (var(--e, 1) - 0.03) * 3, 1); transform: translate(calc(clamp(0, 1 - (var(--e, 1) - 0.03) * 2, 1) * 6px), calc(clamp(0, 1 - (var(--e, 1) - 0.03) * 2, 1) * 100px))"></div><span style="font-family: \'IBM Plex Mono\', ui-monospace, Menlo, monospace; font-size: 13px; color: #9CCFEA; opacity: clamp(0, (var(--e, 1) - 0.4) * 3, 1)">09 — Participate in CyberFest 2027</span><h2 id="register-h" aria-label="Registrations open soon." style="margin: 0; max-width: 100%; font-family: \'Space Grotesk\', \'Helvetica Neue\', Arial, sans-serif; font-size: clamp(34px, 9.4cqi, 140px); line-height: 0.92; font-weight: 700; letter-spacing: -0.06em"><span aria-hidden="true" style="display: block; overflow: hidden; padding-bottom: 0.08em; margin-bottom: -0.08em"><span style="display: block; transform: translateY(calc(clamp(0, 1 - (var(--e, 1) - 0.42) * 3.4, 1) * 110%))">Registrations</span></span><span aria-hidden="true" style="display: block; overflow: hidden; padding-bottom: 0.08em; margin-bottom: -0.08em"><span style="display: block; transform: translateY(calc(clamp(0, 1 - (var(--e, 1) - 0.48) * 3.4, 1) * 110%))">open soon.</span></span></h2><p style="margin: 0; max-width: 620px; font-size: {{ab.body}}px; line-height: 1.6; color: #B9C1CC; text-wrap: pretty; opacity: clamp(0, (var(--e, 1) - 0.55) * 3, 1)">Dates, eligibility and how to register for CyberFest 2027 will be announced by the Digital Defence Club. Register your interest now and follow DDC to hear when entries open.</p><div style="display: flex; flex-wrap: wrap; justify-content: center; gap: 12px; opacity: clamp(0, (var(--e, 1) - 0.6) * 3, 1)"><a href="mailto:ddc@cbit.ac.in?subject=CyberFest%202027%20%E2%80%94%20registration%20interest" onMouseEnter="{{ctaOn}}" onMouseLeave="{{ctaOff}}" style="display: inline-flex; align-items: center; gap: 12px; min-height: 54px; padding: 0 28px; border-radius: 999px; background: {{cta.bg}}; color: #060709; font-size: 17px; font-weight: 600; text-decoration: none; transition: background-color .3s ease">Register interest<svg width="18" height="10" viewBox="0 0 18 10" fill="none" aria-hidden="true" style="transform: translateX({{cta.x}}px); transition: transform .3s ease"><path d="M0 5h16.5M12.5 1l4 4-4 4" stroke="currentColor" stroke-width="1.4"></path></svg></a><a href="https://www.instagram.com/ddc_cbit/" target="_blank" rel="noopener" style="display: inline-flex; align-items: center; gap: 10px; min-height: 54px; padding: 0 26px; border-radius: 999px; border: 1px solid rgba(236,239,243,0.3); color: #ECEFF3; font-size: 17px; font-weight: 500; text-decoration: none">Follow DDC on Instagram<span aria-hidden="true">↗</span></a></div></div></section><footer id="contact" style="position: relative; scroll-margin-top: 72px; padding: clamp(64px, 8cqi, 112px) var(--padr) {{footPad}}px var(--padx); border-top: 1px solid rgba(236,239,243,0.08)"><div data-sp="e" style="max-width: 1240px; margin: 0 auto; display: flex; flex-direction: column; gap: 56px"><div style="display: grid; grid-template-columns: {{ft.cols}}; gap: 44px clamp(24px, 4cqi, 64px)"><div style="min-width: 0; display: flex; flex-direction: column; gap: 22px; opacity: clamp(0, var(--e, 1) * 3, 1)"><div style="display: flex; align-items: center; gap: 14px"><img loading="lazy" decoding="async" src="/assets/emblem-480.webp" alt="" aria-hidden="true" draggable="false" width="480" height="240" style="width: 72px; height: 36px; display: block"><span style="font-family: \'Space Grotesk\', \'Helvetica Neue\', Arial, sans-serif; font-size: clamp(28px, 3cqi, 36px); line-height: 1; font-weight: 600; letter-spacing: -0.045em">CyberFest <span style="color: #9CCFEA">2027</span></span></div><p style="margin: 0; max-width: 420px; font-size: 16px; line-height: 1.6; color: #B9C1CC">A national-level cybersecurity festival at CBIT, Hyderabad. Powered by the Digital Defence Club.</p><div style="display: flex; flex-wrap: wrap; align-items: center; gap: 14px"><img loading="lazy" decoding="async" src="/assets/ddc-logo-128.webp" alt="Digital Defence Club" width="56" height="56" style="width: 56px; height: 56px; border-radius: 10px; display: block"><span style="display: inline-flex; align-items: center; height: 56px; padding: 0 14px; border-radius: 10px; background: #F4F5F7"><img loading="lazy" decoding="async" src="/assets/cbit-logo-360.webp" alt="Chaitanya Bharathi Institute of Technology" width="360" height="107" style="height: 38px; width: auto; display: block"></span></div></div><nav aria-label="Footer" style="min-width: 0; display: grid; grid-template-columns: {{ft.links}}; column-gap: 20px; align-content: start; opacity: clamp(0, (var(--e, 1) - 0.1) * 3, 1)"><span style="grid-column: 1 / -1; font-family: \'IBM Plex Mono\', ui-monospace, Menlo, monospace; font-size: 13px; color: #8B95A3; margin-bottom: 6px">Explore</span><a href="#about" style="display: flex; align-items: center; min-height: 40px; font-size: 16px; color: #ECEFF3; text-decoration: none">About</a><a href="#event" style="display: flex; align-items: center; min-height: 40px; font-size: 16px; color: #ECEFF3; text-decoration: none">Event details</a><a href="#ctf" style="display: flex; align-items: center; min-height: 40px; font-size: 16px; color: #ECEFF3; text-decoration: none">CTF</a><a href="#hackathon" style="display: flex; align-items: center; min-height: 40px; font-size: 16px; color: #ECEFF3; text-decoration: none">Hackathon</a><a href="#sessions" style="display: flex; align-items: center; min-height: 40px; font-size: 16px; color: #ECEFF3; text-decoration: none">Expert sessions</a><a href="#schedule" style="display: flex; align-items: center; min-height: 40px; font-size: 16px; color: #ECEFF3; text-decoration: none">Schedule</a><a href="#venue" style="display: flex; align-items: center; min-height: 40px; font-size: 16px; color: #ECEFF3; text-decoration: none">Venue</a><a href="#partners" style="display: flex; align-items: center; min-height: 40px; font-size: 16px; color: #ECEFF3; text-decoration: none">Partners</a></nav><div style="min-width: 0; display: flex; flex-direction: column; gap: 12px; opacity: clamp(0, (var(--e, 1) - 0.2) * 3, 1)"><span style="font-family: \'IBM Plex Mono\', ui-monospace, Menlo, monospace; font-size: 13px; color: #8B95A3">Contact</span><a href="mailto:ddc@cbit.ac.in" style="display: inline-flex; align-items: center; min-height: 44px; font-family: \'Space Grotesk\', \'Helvetica Neue\', Arial, sans-serif; font-size: 22px; font-weight: 500; letter-spacing: -0.02em; color: #ECEFF3; text-decoration: none">ddc@cbit.ac.in</a><span style="font-size: 16px; line-height: 1.55; color: #B9C1CC">Digital Defence Club (DDC)<br>Chaitanya Bharathi Institute of Technology, Hyderabad</span><span style="display: inline-flex; align-items: flex-start; gap: 10px; font-size: 15px; line-height: 1.45; color: #A3ACB8"><span aria-hidden="true" style="flex: 0 0 auto; margin-top: 6px; width: 9px; height: 9px; border-radius: 50%; border: 1px solid #9CCFEA; box-sizing: border-box"></span>2027 coordinator contacts to be announced</span><div style="display: flex; flex-wrap: wrap; gap: 4px 20px; margin-top: 8px"><a href="https://in.linkedin.com/company/digital-defence-club" target="_blank" rel="noopener" style="display: inline-flex; align-items: center; gap: 8px; min-height: 44px; font-size: 16px; color: #ECEFF3; text-decoration: none">LinkedIn<span aria-hidden="true" style="color: #8B95A3">↗</span></a><a href="https://www.instagram.com/ddc_cbit/" target="_blank" rel="noopener" style="display: inline-flex; align-items: center; gap: 8px; min-height: 44px; font-size: 16px; color: #ECEFF3; text-decoration: none">Instagram<span aria-hidden="true" style="color: #8B95A3">↗</span></a></div></div></div><div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px 16px; padding-top: 22px; border-top: 1px solid rgba(236,239,243,0.1); font-size: 14px; color: #8B95A3"><span>CyberFest 2027 · Digital Defence Club, CBIT Hyderabad</span><a href="#top" style="display: inline-flex; align-items: center; gap: 8px; min-height: 44px; color: #B9C1CC; text-decoration: none">Back to the bird<span aria-hidden="true">↑</span></a></div></div></footer></div>',
    },
  }),
  (window.__PROPS = { pageScroll: !0 }),
  (window.__CLS = {}),
  (function () {
    class t extends window.DCLogic {
      constructor(...t) {
        super(...t);
        const e = this.props || t[0] || {},
          a = (Math.max(1, Math.min(5, Math.round(Number(e.scene) || 1))) - 1) / 4,
          i = "ctf" === e.hoverDemo || "hack" === e.hoverDemo ? e.hoverDemo : "",
          s = (t) =>
            !("undefined" == typeof window || !window.matchMedia || !window.matchMedia(t).matches);
        (this.reduce = s("(prefers-reduced-motion: reduce)")),
          (this.hoverCapable = s("(hover: hover) and (pointer: fine)"));
        const o = ("undefined" != typeof navigator && navigator) || {},
          n = o.connection || {};
        (this.lowHint =
          (o.hardwareConcurrency && o.hardwareConcurrency <= 4) ||
          (o.deviceMemory && o.deviceMemory <= 4) ||
          !!n.saveData),
          (this.state = {
            p: a,
            W: Number(e.frameW) || 1440,
            H: Number(e.frameH) || 900,
            menu: !1,
            nh: "",
            cta: !1,
            solid: !1,
            act: "",
            rh: "",
            intro: !0,
            dockHide: !1,
            scene: Math.round(4 * a),
            s4pe: a > 0.68 && a < 0.84,
            s5pe: a > 0.93,
            hov: i,
            low: !1,
          }),
          (this.p = a),
          (this.target = a),
          (this.ex = 0),
          (this.m = 0),
          (this.t = 1.6),
          (this.hl = "ctf" === i ? 1 : 0),
          (this.hr = "hack" === i ? 1 : 0),
          (this.mx = 0),
          (this.my = 0),
          (this.hoverT = i),
          (this.mxT = 0),
          (this.myT = 0),
          (this.pv = { x: 0, y: 0 }),
          (this.airScrollD = 0),
          (this.airSpawned = 0),
          this.setupPieces(),
          (this.tick = this.tick.bind(this)),
          (this.airLoop = this.airLoop.bind(this)),
          (this.scrollFrame = this.scrollFrame.bind(this)),
          (this.setRoot = (t) => {
            this.root = t;
          }),
          (this.setCanvas = (t) => {
            this.canvas = t;
          }),
          (this.setScroller = (t) => {
            this.scroller = t;
          }),
          (this.setStage = (t) => {
            this.stage = t;
          }),
          (this.setAirCanvas = (t) => {
            this.airCv = t;
          }),
          (this.setRail = (t) => {
            this.railEl = t;
          }),
          (this.setMenuClose = (t) => {
            (this.menuClose = t), t && t.focus && t.focus();
          }),
          (this.pieceEls = {}),
          (this.pr = {}),
          this.P.forEach((t) => {
            this.pr[t.id] = (e) => {
              this.pieceEls[t.id] = e;
            };
          });
        const r = (t) => {
          t && t.preventDefault && t.preventDefault();
        };
        (this.NAV = [
          ["about", "About"],
          ["event", "Event"],
          ["ctf", "CTF"],
          ["hackathon", "Hackathon"],
          ["sessions", "Sessions"],
          ["schedule", "Schedule"],
          ["venue", "Venue"],
          ["partners", "Partners"],
        ]),
          (this.SR = this.NAV.concat([["register", "Register"]])),
          (this.go = {}),
          (this.navEnter = {}),
          (this.srEnter = {}),
          this.SR.forEach((t) => {
            (this.go[t[0]] = (e) => {
              r(e), this.scrollToId(t[0]);
            }),
              (this.navEnter[t[0]] = () => this.setState({ nh: t[0] })),
              (this.srEnter[t[0]] = () => this.setState({ rh: t[0] }));
          }),
          (this.h = {
            onScroll: () => {
              this.sPending ||
                ((this.sPending = !0), (this.sRaf = requestAnimationFrame(this.scrollFrame)));
            },
            onMove: (t) => {
              if (!this.root || !this.hoverCapable) return;
              let e, a;
              const i = performance.now();
              if (this.isPage()) (e = t.clientX), (a = t.clientY);
              else {
                const i = this.root.getBoundingClientRect(),
                  s = i.width / (this.root.offsetWidth || i.width || 1);
                (e = (t.clientX - i.left) / s), (a = (t.clientY - i.top) / s);
              }
              if (this.lastPtr) {
                const t = 16.7 / Math.max(8, i - this.lastPtrT);
                this.pv = {
                  x: Math.max(-40, Math.min(40, (e - this.lastPtr.x) * t)),
                  y: Math.max(-40, Math.min(40, (a - this.lastPtr.y) * t)),
                };
              }
              (this.ptr = { x: e, y: a }),
                (this.lastPtr = { x: e, y: a }),
                (this.lastPtrT = i),
                (this.mxT = (e / (this.state.W || 1)) * 2 - 1),
                (this.myT = (a / (this.state.H || 1)) * 2 - 1);
            },
            onLeave: () => {
              (this.ptr = null), (this.lastPtr = null), (this.mxT = 0), (this.myT = 0);
            },
            goTop: (t) => {
              r(t), this.scrollTo(0);
            },
            goAbout: this.go.about,
            goRegister: this.go.register,
            goCtf: this.go.ctf,
            goHack: this.go.hackathon,
            next: () => this.next(),
            toggleMenu: () => this.setState({ menu: !this.state.menu }),
            menuKey: (t) => {
              "Escape" === t.key && this.setState({ menu: !1 });
            },
            nhRegister: () => this.setState({ nh: "register" }),
            nhOff: () => this.setState({ nh: "" }),
            rhOff: () => this.setState({ rh: "" }),
            ctaOn: () => this.setState({ cta: !0 }),
            ctaOff: () => this.setState({ cta: !1 }),
            hoverCtf: () => {
              (this.hoverT = "ctf"), this.setState({ hov: "ctf" });
            },
            hoverHack: () => {
              (this.hoverT = "hack"), this.setState({ hov: "hack" });
            },
            hoverOff: () => {
              (this.hoverT = ""), this.setState({ hov: "" });
            },
            railKey: (t) => {
              const e = t.key;
              if (!this.railEl || ["ArrowDown", "ArrowUp", "Home", "End"].indexOf(e) < 0) return;
              const a = Array.prototype.slice
                .call(this.railEl.querySelectorAll("button"))
                .filter((t) => -1 !== t.tabIndex);
              if (!a.length) return;
              let i = a.indexOf(document.activeElement);
              (i =
                "ArrowDown" === e
                  ? (i + 1) % a.length
                  : "ArrowUp" === e
                    ? (i - 1 + a.length) % a.length
                    : "Home" === e
                      ? 0
                      : a.length - 1),
                a[i].focus(),
                r(t);
            },
          }),
          (this.railGo = [0, 1, 2, 3, 4].map((t) => () => this.goScene(t)));
      }
      isStill() {
        const t = this.props.still;
        return !0 === t || "true" === t;
      }
      isPage() {
        const t = this.props.pageScroll;
        return !this.isStill() && (!0 === t || "true" === t);
      }
      getST() {
        return this.isPage()
          ? window.scrollY || document.documentElement.scrollTop || 0
          : this.scroller
            ? this.scroller.scrollTop
            : 0;
      }
      viewTop() {
        return this.isPage() ? 0 : this.scroller.getBoundingClientRect().top;
      }
      viewScale() {
        if (this.isPage()) return 1;
        const t = this.scroller.getBoundingClientRect();
        return t.height / (this.scroller.offsetHeight || t.height || 1);
      }
      dustOn() {
        const t = this.props.cursorDust;
        return !1 !== t && "false" !== t;
      }
      c01(t) {
        return t < 0 ? 0 : t > 1 ? 1 : t;
      }
      ease(t) {
        return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      }
      tier(t) {
        return t < 760 ? "m" : t < 1100 ? "t" : "d";
      }
      isLow() {
        const t = this.props.quality;
        return "light" === t || ("full" !== t && !(!this.low && !this.lowHint));
      }
      range() {
        return this.reduce || this.isStill() ? 0 : this.state.H * (this.state.W < 760 ? 3.2 : 4.2);
      }
      scrollTo(t) {
        if ((this.setState({ menu: !1 }), this.isStill())) return;
        const e = { top: Math.max(0, t), behavior: this.reduce ? "auto" : "smooth" };
        this.isPage() ? window.scrollTo(e) : this.scroller && this.scroller.scrollTo(e);
      }
      goScene(t, e) {
        if (this.isStill())
          return (this.target = t / 4), void this.setState({ p: t / 4, scene: t });
        this.reduce || (e && Math.round(4 * this.target) >= 4)
          ? this.scrollToId("about")
          : this.scrollTo((t / 4) * this.range());
      }
      next() {
        if (this.state.intro)
          return void this.goScene(Math.min(4, Math.round(4 * this.target) + 1), !0);
        let t = -1;
        this.SR.forEach((e, a) => {
          e[0] === this.state.act && (t = a);
        });
        const e = this.SR[Math.min(this.SR.length - 1, t + 1)];
        e && this.scrollToId(e[0]);
      }
      scrollToId(t) {
        const e = this.scroller;
        if (!e) return;
        const a = e.querySelector("#" + t);
        if (!a) return void this.setState({ menu: !1 });
        const i = a.getBoundingClientRect();
        this.scrollTo(
          (i.top - this.viewTop()) / this.viewScale() + this.getST() - ("register" === t ? 0 : 56),
        );
      }
      cacheSecs() {
        const t = this.scroller;
        if (!t) return;
        const e = this.viewTop(),
          a = this.viewScale(),
          i = this.getST();
        (this.secs = []),
          this.SR.forEach((s) => {
            const o = t.querySelector("#" + s[0]);
            o && this.secs.push({ id: s[0], top: (o.getBoundingClientRect().top - e) / a + i });
          }),
          (this.secT = performance.now());
      }
      scrollFrame() {
        this.sPending = !1;
        if (!this.scroller || this.isStill() || !this.root) return;
        const t = this.getST(),
          e = this.state.H,
          a = this.range(),
          i = null == this.lastSt ? 0 : t - this.lastSt;
        (this.lastSt = t),
          (this.airScrollD += i),
          (this.target = a > 0 ? this.c01(t / a) : 0),
          (this.ex = this.c01((t - a - 0.6 * e) / e));
        const s = this.c01((t - a - 0.45 * e) / (0.7 * e));
        (Math.abs(s - this.m) > 0.002 || (s !== this.m && (0 === s || 1 === s))) &&
          ((this.m = s), this.root.style.setProperty("--m", s.toFixed(3)));
        const o = {},
          n = this.state,
          r = s < 0.5,
          l = t > a + 1.15 * e;
        if ((l !== n.solid && (o.solid = l), r !== n.intro && (o.intro = r), n.W < 1100)) {
          let s = n.dockHide;
          r || t < a + 1.2 * e ? (s = !1) : i > 4 ? (s = !0) : i < -4 && (s = !1),
            s !== n.dockHide && (o.dockHide = s);
        }
        (!this.secs || !this.secs.length || performance.now() - (this.secT || 0) > 900) &&
          this.cacheSecs();
        let p = "";
        (this.secs || []).forEach((a) => {
          a.top <= t + 0.4 * e && (p = a.id);
        }),
          p !== n.act && (o.act = p);
        let c = -1;
        this.SR.forEach((t, e) => {
          t[0] === p && (c = e);
        });
        const d = r || c < 0 ? this.target : (c + 1) / this.SR.length;
        Math.abs(d - (this.ppV || 0)) > 0.002 &&
          ((this.ppV = d), this.root.style.setProperty("--pp", d.toFixed(3))),
          Object.keys(o).length && this.setState(o);
      }
      setupPieces() {
        const t = { L: [0, 0, 0], R: [0, 0, 0], C: [0, 0, 0] };
        (this.P = [
          ["L1", 88, 0, 282, 331, "L", -9, 0.4, 1.3],
          ["L2", 344, 211, 244, 286, "L", -6, 0.18, 1],
          ["L3", 194, 299, 278, 177, "L", -11, 0.32, 1.2],
          ["L4", 533, 209, 311, 378, "L", -4, 0.07, 0.8],
          ["L5", 203, 459, 465, 214, "L", -7, 0.25, 1.1],
          ["L6", 378, 563, 509, 300, "L", -3, 0.12, 0.9],
          ["R1", 1406, 15, 312, 324, "R", 9, 0.43, 1.3],
          ["R2", 1186, 31, 249, 465, "R", 6, 0.2, 1],
          ["R3", 1305, 300, 390, 169, "R", 11, 0.34, 1.2],
          ["R4", 927, 176, 316, 411, "R", 4, 0.09, 0.8],
          ["R5", 1105, 457, 486, 233, "R", 7, 0.27, 1.1],
          ["R6", 887, 563, 403, 284, "R", 3, 0.14, 0.9],
          ["CT", 711, 69, 337, 521, "C", 0, 0, 0.6],
          ["CB", 721, 595, 370, 292, "C", 0, 0.03, 0.6],
        ].map((e, a) => {
          const i = {
            id: e[0],
            x: e[1],
            y: e[2],
            w: e[3],
            h: e[4],
            side: e[5],
            srot: e[6],
            lag: e[7],
            depth: e[8],
            ph: 1.7 * a,
          };
          (i.ox = i.x + i.w / 2 - 887),
            (i.oy = i.y + i.h / 2 - 443.5),
            (i.dist = Math.hypot(i.ox, i.oy) || 1),
            (i.dx = i.ox / i.dist),
            (i.dy = i.oy / i.dist);
          const s = t[i.side];
          return (s[0] += i.ox), (s[1] += i.oy), (s[2] += 1), i;
        })),
          (this.cent = {}),
          Object.keys(t).forEach((e) => {
            const a = t[e];
            this.cent[e] = [a[0] / a[2], a[1] / a[2]];
          }),
          this.P.forEach((t) => {
            const e = this.cent[t.side],
              a = t.ox - e[0],
              i = t.oy - e[1];
            (t.cdist = Math.hypot(a, i) || 1), (t.cdx = a / t.cdist), (t.cdy = i / t.cdist);
          });
      }
      compactArena(t, e, a) {
        const i = Math.min(0.82, (0.36 * t) / (799 * a)),
          s = 799 * a * i,
          o = Math.max(84, Math.round(0.1 * e));
        return { sW: i, wL: s, ctfTop: o, ctfMidY: o + 0.5 * (0.5 * e - 12 - o) };
      }
      geo(t, e) {
        const a = t < 760,
          i = (a ? 0.94 * t : Math.min(0.6 * t, 1 * e)) / 1774;
        if (a) {
          const a = e < 700,
            s = this.compactArena(t, e, i);
          return {
            c: !0,
            W: t,
            H: e,
            k: i,
            G0: { x: 0.5 * t, y: (a ? 0.4 : 0.42) * e, s: 1 },
            G1: { x: 0.5 * t, y: 0.4 * e, s: 0.92 },
            G4: a ? { x: 0.5 * t, y: 0.23 * e, s: 0.74 } : { x: 0.5 * t, y: 0.31 * e, s: 0.92 },
            path: [
              [0.5, 0.4],
              [0, 0.78],
              [0.18, 0.12],
              [0.98, 0.16],
            ],
            sF: 0.62,
            A: {
              L: { x: t - 0.25 * s.wL, y: s.ctfMidY, s: s.sW, r: -6 },
              R: { x: 0.25 * s.wL, y: 0.62 * e, s: s.sW, r: 6 },
              C: { x: 0.5 * t, y: 0.5 * e, s: 0.4, r: 0 },
            },
          };
        }
        return {
          c: !1,
          W: t,
          H: e,
          k: i,
          G0: { x: 0.54 * t, y: 0.41 * e, s: 1 },
          G1: { x: 0.5 * t, y: 0.45 * e, s: 0.94 },
          G4: { x: 0.5 * t, y: 0.34 * e, s: 0.74 },
          path: [
            [0.5, 0.45],
            [0.2, 0.82],
            [0.3, 0.2],
            [1, 0.28],
          ],
          sF: 0.5,
          A: {
            L: { x: 0.24 * t, y: 0.72 * e, s: 0.8, r: -6 },
            R: { x: 0.76 * t, y: 0.3 * e, s: 0.8, r: 6 },
            C: { x: 0.5 * t, y: 0.5 * e, s: 0.5, r: 0 },
          },
        };
      }
      bez(t, e) {
        const a = (1 - e) * (1 - e) * (1 - e),
          i = 3 * (1 - e) * (1 - e) * e,
          s = 3 * (1 - e) * e * e,
          o = e * e * e;
        return [
          a * t[0][0] + i * t[1][0] + s * t[2][0] + o * t[3][0],
          a * t[0][1] + i * t[1][1] + s * t[2][1] + o * t[3][1],
        ];
      }
      bezD(t, e) {
        const a = 3 * (1 - e) * (1 - e),
          i = 6 * (1 - e) * e,
          s = 3 * e * e;
        return [
          a * (t[1][0] - t[0][0]) + i * (t[2][0] - t[1][0]) + s * (t[3][0] - t[2][0]),
          a * (t[1][1] - t[0][1]) + i * (t[2][1] - t[1][1]) + s * (t[3][1] - t[2][1]),
        ];
      }
      mix(t, e, a) {
        return {
          x: t.x + (e.x - t.x) * a,
          y: t.y + (e.y - t.y) * a,
          r: t.r + (e.r - t.r) * a,
          s: t.s + (e.s - t.s) * a,
          o: t.o + (e.o - t.o) * a,
        };
      }
      rest(t, e, a, i, s, o) {
        const n = e.k * a.s;
        let r = t.ox * n,
          l = t.oy * n;
        const p = ("L" === t.side ? 1 : "R" === t.side ? -1 : 0) * s * Math.sin(0.9 * o);
        if (p) {
          const t = (p * Math.PI) / 180,
            e = Math.cos(t),
            a = Math.sin(t),
            i = r * a + l * e;
          (r = r * e - l * a), (l = i);
        }
        const c = (t.dist * n * 0.2 + 12) * i;
        return {
          x: a.x + r + t.dx * c,
          y: a.y + l + t.dy * c + 4 * Math.sin(0.6 * o),
          r: t.srot * i + p,
          s: a.s,
          o: 1,
        };
      }
      fly(t, e, a, i) {
        const s = this.c01(a - t.lag),
          o = e.path,
          n = e.W,
          r = e.H,
          l = this.bez(o, s),
          p = this.bezD(o, s);
        let c = (180 * Math.atan2(p[1] * r, p[0] * n)) / Math.PI;
        c > 90 && (c -= 180), c < -90 && (c += 180);
        const d = 0.4 * Math.max(-28, Math.min(28, c)),
          h = (d * Math.PI) / 180,
          f = Math.cos(h),
          m = Math.sin(h),
          x = e.k * e.sF * 0.62,
          g = t.ox * x,
          y = t.oy * x,
          u = Math.hypot(p[0] * n, p[1] * r) || 1,
          v = (-p[1] * r) / u,
          b = (p[0] * n) / u,
          w = 10 * Math.sin(9 * s + t.ph) * Math.sin(Math.PI * s);
        return {
          x: l[0] * n + g * f - y * m + v * w,
          y: l[1] * r + g * m + y * f + b * w,
          r: d + 0.8 * t.srot + 2.5 * Math.sin(1.2 * i + t.ph),
          s: e.sF,
          o: 1,
        };
      }
      arena(t, e, a, i) {
        const s = e.A[t.side],
          o = e.k * s.s,
          n = this.cent[t.side],
          r = "L" === t.side ? a.hl : "R" === t.side ? a.hr : 0,
          l = "L" === t.side ? a.hr : "R" === t.side ? a.hl : 0,
          p = "L" === t.side ? 1 : "R" === t.side ? -1 : 0,
          c = ((s.r + p * Math.sin(0.9 * i) * 1.2) * Math.PI) / 180,
          d = Math.cos(c),
          h = Math.sin(c),
          f = (t.ox - n[0]) * o,
          m = (t.oy - n[1]) * o,
          x = 0.1 + 0.9 * r,
          g = (t.cdist * o * 0.26 + 8) * x,
          y =
            "C" === t.side
              ? 0.55 * (1 - 0.4 * Math.max(a.hl, a.hr))
              : (0.9 + 0.1 * r) * (1 - 0.72 * l);
        return {
          x: s.x + f * d - m * h + t.cdx * g,
          y: s.y + f * h + m * d + t.cdy * g + 3 * Math.sin(0.7 * i + t.ph),
          r: s.r + t.srot * x * 0.9,
          s: s.s,
          o: y,
        };
      }
      poses(t) {
        const e = this.geo(t.W, t.H),
          a = t.p,
          i = t.t,
          s = {},
          o = (t.ex || 0) * t.H * 0.34,
          n = 1 - 0.55 * (t.ex || 0);
        for (let r = 0; r < this.P.length; r++) {
          const l = this.P[r];
          let p;
          if (a <= 0.25) {
            const t = this.c01((a - 0.02) / 0.21),
              s = this.ease(this.c01((t - 0.5 * l.lag) / 0.78));
            p = this.mix(this.rest(l, e, e.G0, 0, 0.8, i), this.rest(l, e, e.G1, 1, 2.4, i), s);
          } else if (a <= 0.5) {
            const t = ((a - 0.25) / 0.25) * 0.82,
              s = this.ease(this.c01((t - l.lag) / 0.16));
            p = this.mix(this.rest(l, e, e.G1, 1, 2.4, i), this.fly(l, e, t, i), s);
          } else if (a <= 0.75) {
            const s = 0.82 + ((a - 0.5) / 0.25) * 0.7,
              o = this.ease(this.c01((a - 0.53 - 0.12 * l.lag) / 0.15));
            p = this.mix(this.fly(l, e, s, i), this.arena(l, e, t, i), o);
          } else {
            const s = this.ease(this.c01((a - 0.78 - 0.08 * l.lag) / 0.14));
            p = this.mix(this.arena(l, e, t, i), this.rest(l, e, e.G4, 0, 0.6, i), s);
          }
          (p.x += 14 * (t.mx || 0) * l.depth),
            (p.y += 9 * (t.my || 0) * l.depth + o),
            (p.o *= n),
            (s[l.id] = p);
        }
        return (s._g = e), s;
      }
      pieceTf(t, e, a) {
        const i = t.w * a,
          s = t.h * a;
        return (
          "translate3d(" +
          (e.x - i / 2).toFixed(1) +
          "px," +
          (e.y - s / 2).toFixed(1) +
          "px,0) rotate(" +
          e.r.toFixed(2) +
          "deg) scale(" +
          e.s.toFixed(4) +
          ")"
        );
      }
      writeFrame(t, e) {
        if (!e) return;
        const a = e._g.k;
        for (let t = 0; t < this.P.length; t++) {
          const i = this.P[t],
            s = this.pieceEls[i.id],
            o = e[i.id];
          s &&
            o &&
            ((s.style.transform = this.pieceTf(i, o, a)), (s.style.opacity = o.o.toFixed(3)));
        }
        const i = this.stage;
        i &&
          (i.style.setProperty("--p", t.p.toFixed(4)),
          i.style.setProperty("--hl", t.hl.toFixed(3)),
          i.style.setProperty("--hr", t.hr.toFixed(3)),
          i.style.setProperty("--ex", (t.ex || 0).toFixed(3)),
          e.CT &&
            (i.style.setProperty("--ax", e.CT.x.toFixed(0) + "px"),
            i.style.setProperty("--ay", e.CT.y.toFixed(0) + "px"))),
          this.root && this.root.style.setProperty("--cy", (((30 * t.t) % 74) - 18).toFixed(1));
      }
      rng() {
        return (
          (this.seed = (Math.imul(this.seed, 1664525) + 1013904223) >>> 0), this.seed / 4294967296
        );
      }
      dens() {
        const t = Number(this.props.dust);
        return isFinite(t) &&
          void 0 !== this.props.dust &&
          null !== this.props.dust &&
          "" !== this.props.dust
          ? Math.max(0, Math.min(2, t))
          : 1;
      }
      tierMul() {
        const t = this.tier(this.state.W);
        return ("d" === t ? 1 : "t" === t ? 0.7 : 0.45) * (this.isLow() ? 0.55 : 1);
      }
      iceRGB() {
        const t = String(this.props.accent || "#9CCFEA").replace("#", ""),
          e = parseInt(
            3 === t.length
              ? t
                  .split("")
                  .map((t) => t + t)
                  .join("")
              : t.slice(0, 6),
            16,
          );
        return isFinite(e)
          ? ((e >> 16) & 255) + "," + ((e >> 8) & 255) + "," + (255 & e)
          : "156,207,234";
      }
      initDust() {
        this.seed = 7;
        const t = Math.round(150 * this.dens() * this.tierMul());
        this.amb = [];
        for (let e = 0; e < t; e++)
          this.amb.push({
            x: this.rng(),
            y: this.rng(),
            z: 0.25 + 0.75 * this.rng(),
            sz: 0.35 + 1.05 * this.rng(),
            a: 0.1 + 0.38 * this.rng(),
            ice: this.rng() < 0.22,
            ph: 6.283 * this.rng(),
            ox: 0,
            oy: 0,
          });
        (this.trail = []), (this.prev = null), (this.trailCap = Math.round(1800 * this.tierMul()));
      }
      ambPos(t, e) {
        let a = (t.y - 0.55 * e.p * t.z) % 1;
        return (
          a < 0 && (a += 1),
          [
            t.x * e.W + 8 * Math.sin(0.15 * e.t + t.ph) * t.z + t.ox,
            a * e.H + 6 * Math.cos(0.11 * e.t + t.ph) * t.z + t.oy,
          ]
        );
      }
      stepDust(t, e, a) {
        this.amb || this.initDust();
        const i = e._g,
          s = this.prev,
          o = this.dens() * this.tierMul(),
          n = [],
          r = 60 * t;
        if (s)
          for (let t = 0; t < this.P.length; t++) {
            const l = this.P[t],
              p = e[l.id],
              c = s[l.id];
            if (!c) continue;
            const d = (p.x - c.x) / r,
              h = (p.y - c.y) / r,
              f = Math.hypot(d, h),
              m = Math.min(l.w, l.h) * i.k * p.s * 0.34;
            if (
              (f > 0.4 && n.push({ x: p.x, y: p.y, dx: d, dy: h, R: m }),
              f > 0.7 && o > 0 && (a.ex || 0) < 0.3 && this.trail.length < this.trailCap)
            ) {
              let t = Math.min(7, 0.22 * f * o);
              for (; t > 0 && !(t < 1 && this.rng() > t); ) {
                t -= 1;
                const e = 6.283 * this.rng(),
                  a = Math.sqrt(this.rng()) * m;
                this.trail.push({
                  x: p.x + Math.cos(e) * a,
                  y: p.y + Math.sin(e) * a,
                  vx: 0.05 * -d + 0.35 * (this.rng() - 0.5),
                  vy: 0.05 * -h + 0.35 * (this.rng() - 0.5),
                  life: 0,
                  max: 1.1 + 1.8 * this.rng(),
                  sz: 0.45 + 1.1 * this.rng(),
                  ice: this.rng() < 0.3,
                });
              }
            }
          }
        this.prev = e;
        const l = Math.pow(0.97, r);
        let p = 0;
        for (let e = 0; e < this.trail.length; e++) {
          const a = this.trail[e];
          (a.x += a.vx * r),
            (a.y += a.vy * r),
            (a.vx *= l),
            (a.vy *= l),
            (a.vy -= 0.004 * r),
            (a.life += t),
            a.life < a.max && (this.trail[p++] = a);
        }
        this.trail.length = p;
        const c = this.dustOn() ? this.ptr : null,
          d = Math.pow(0.965, r),
          h = this.pv || { x: 0, y: 0 },
          f = Math.min(1, Math.hypot(h.x, h.y) / 6);
        for (let t = 0; t < this.amb.length; t++) {
          const e = this.amb[t],
            i = this.ambPos(e, a);
          for (let t = 0; t < n.length; t++) {
            const a = n[t],
              s = i[0] - a.x,
              o = i[1] - a.y,
              l = 1.6 * a.R + 30;
            s * s + o * o < l * l && ((e.ox += 0.25 * a.dx * r), (e.oy += 0.25 * a.dy * r));
          }
          if (c) {
            const t = i[0] - c.x,
              a = i[1] - c.y,
              s = t * t + a * a;
            if (s < 19600 && s > 1e-4) {
              const i = Math.sqrt(s),
                o = 1 - i / 140,
                n = o * o * r;
              (e.ox += ((t / i) * (0.5 + 1.1 * f) + 0.16 * h.x) * n),
                (e.oy += ((a / i) * (0.5 + 1.1 * f) + 0.16 * h.y) * n);
            }
          }
          (e.ox *= d), (e.oy *= d);
        }
      }
      draw(t) {
        const e = this.canvas;
        if (!e || !e.getContext) return;
        const a = e.getContext("2d"),
          i = this.dpr || 1,
          s = this.iceRGB();
        a.setTransform(i, 0, 0, i, 0, 0), a.clearRect(0, 0, t.W, t.H);
        const o = "rgba(" + s + ",";
        for (let e = 0; e < this.amb.length; e++) {
          const i = this.amb[e],
            s = this.ambPos(i, t),
            n = i.sz * i.z + 0.2;
          (a.fillStyle = (i.ice ? o : "rgba(236,239,243,") + i.a + ")"),
            n < 0.9
              ? a.fillRect(s[0] - n, s[1] - n, 2 * n, 2 * n)
              : (a.beginPath(), a.arc(s[0], s[1], n, 0, 6.283), a.fill());
        }
        for (let t = 0; t < this.trail.length; t++) {
          const e = this.trail[t],
            i = 1 - e.life / e.max,
            s = 0.75 * Math.pow(i, 1.4),
            n = e.sz * (0.55 + 0.45 * i);
          (a.fillStyle = (e.ice ? o : "rgba(240,244,248,") + s.toFixed(3) + ")"),
            n < 0.9
              ? a.fillRect(e.x - n, e.y - n, 2 * n, 2 * n)
              : (a.beginPath(), a.arc(e.x, e.y, n, 0, 6.283), a.fill());
        }
      }
      initAir(t, e) {
        const a = this.tier(t);
        this.airInteractive = this.hoverCapable && t >= 760;
        let i = 29;
        this.airR = () => ((i = (Math.imul(i, 1664525) + 1013904223) >>> 0), i / 4294967296);
        const s = this.airR,
          o = Math.round(("d" === a ? 64 : "t" === a ? 40 : 18) * (this.isLow() ? 0.5 : 1));
        (this.air = []), (this.airSpawned = 0);
        for (let a = 0; a < o; a++)
          this.air.push({
            x: s() * t,
            y: s() * e,
            vx: 0,
            vy: 0,
            z: 0.3 + 0.7 * s(),
            sz: 0.35 + 0.85 * s(),
            a: (this.airInteractive ? 0.07 : 0.05) + 0.24 * s(),
            ice: s() < 0.3,
            ph: 6.283 * s(),
            life: -1,
            max: 0,
          });
      }
      airGain(t, e) {
        let a = 0.55;
        const i = this.birdC,
          s = this.ex || 0;
        if (i && s < 1) {
          const o = (t - i.x) * (t - i.x) + (e - i.y) * (e - i.y);
          a += 1.15 * Math.exp(-o / (2 * i.r * i.r)) * (1 - s);
        }
        return a;
      }
      airLoop(t) {
        this.airRaf = requestAnimationFrame(this.airLoop);
        const e = this.airInteractive ? 1 : 2;
        if (((this.airFrame = ((this.airFrame || 0) + 1) % e), this.airFrame)) return;
        const a = Math.min(0.06, Math.max(0.001, (t - (this.airLast || t)) / 1e3 || 0.016));
        (this.airLast = t), this.air && (this.airStep(a), this.airDraw());
      }
      airStep(t) {
        const e = this.state.W,
          a = this.state.H,
          i = 60 * t,
          s = performance.now() / 1e3,
          o = this.ptr,
          n = this.pv || { x: 0, y: 0 },
          r = Math.hypot(n.x, n.y),
          l = !(!o || !this.airInteractive),
          p = this.airScrollD || 0;
        this.airScrollD = 0;
        const c = l ? this.airGain(o.x, o.y) : 0.55;
        if (l && r > 1.5 && this.airSpawned < 70) {
          let t = Math.min(2, 0.03 * r * c);
          for (; t > 0 && this.airSpawned < 70 && !(t < 1 && this.airR() > t); ) {
            t -= 1;
            const e = 6.283 * this.airR(),
              a = 6 + 24 * this.airR() * c;
            this.air.push({
              x: o.x + Math.cos(e) * a,
              y: o.y + Math.sin(e) * a,
              vx: 0.04 * n.x + 0.25 * Math.cos(e),
              vy: 0.04 * n.y + 0.25 * Math.sin(e),
              z: 0.5 + 0.5 * this.airR(),
              sz: 0.3 + 0.6 * this.airR(),
              a: 0.22 + 0.26 * this.airR(),
              ice: this.airR() < 0.45,
              ph: 6.283 * this.airR(),
              life: 0,
              max: 1.3 + 1.4 * this.airR(),
            }),
              this.airSpawned++;
          }
        }
        const d = Math.pow(0.935, i),
          h = 130 * c,
          f = h * h,
          m = Math.min(1, r / 8);
        let x = 0;
        for (let r = 0; r < this.air.length; r++) {
          const g = this.air[r];
          if (l && m > 0.02) {
            const t = g.x - o.x,
              e = g.y - o.y,
              a = t * t + e * e;
            if (a < f && a > 1e-4) {
              const s = Math.sqrt(a),
                o = (1 - s / h) * (1 - s / h) * m * c * i;
              (g.vx += (0.026 * n.x + (t / s) * 0.26) * o),
                (g.vy += (0.026 * n.y + (e / s) * 0.26) * o);
            }
          }
          if (
            ((g.vx *= d),
            (g.vy *= d),
            (g.x += (g.vx + 0.07 * Math.sin(0.13 * s + g.ph) * g.z) * i),
            (g.y += (g.vy - 0.035 * g.z) * i - p * g.z * 0.22),
            g.life >= 0)
          ) {
            if (((g.life += t), g.life >= g.max)) {
              this.airSpawned--;
              continue;
            }
          } else
            g.x < -12 ? (g.x += e + 24) : g.x > e + 12 && (g.x -= e + 24),
              g.y < -12 ? (g.y += a + 24) : g.y > a + 12 && (g.y -= a + 24);
          this.air[x++] = g;
        }
        this.air.length = x;
        const g = Math.pow(0.82, i);
        this.pv = { x: n.x * g, y: n.y * g };
      }
      airDraw() {
        const t = this.airCv;
        if (!t || !t.getContext) return;
        const e = t.getContext("2d"),
          a = this.airDpr || 1,
          i = this.state.W,
          s = this.state.H,
          o = this.iceRGB(),
          n = performance.now() / 1e3;
        e.setTransform(a, 0, 0, a, 0, 0), e.clearRect(0, 0, i, s);
        for (let t = 0; t < this.air.length; t++) {
          const a = this.air[t];
          let i = a.a * (0.75 + 0.25 * Math.sin(0.8 * n + a.ph));
          if (a.life >= 0) {
            const t = a.life / a.max;
            i *= t < 0.15 ? t / 0.15 : Math.pow(1 - (t - 0.15) / 0.85, 1.5);
          }
          if (((i = Math.min(0.7, i * (1 + 0.2 * Math.hypot(a.vx, a.vy)))), i < 0.01)) continue;
          const s = a.sz * (0.6 + 0.4 * a.z);
          (e.fillStyle = a.ice
            ? "rgba(" + o + "," + i.toFixed(3) + ")"
            : "rgba(236,239,243," + i.toFixed(3) + ")"),
            s < 0.9
              ? e.fillRect(a.x - s, a.y - s, 2 * s, 2 * s)
              : (e.beginPath(), e.arc(a.x, a.y, s, 0, 6.283), e.fill());
        }
      }
      startAir() {
        this.isStill() ||
          this.reduce ||
          !this.dustOn() ||
          this.airRaf ||
          ((this.airLast = 0), (this.airRaf = requestAnimationFrame(this.airLoop)));
      }
      stopAir() {
        if (
          (cancelAnimationFrame(this.airRaf),
          (this.airRaf = 0),
          this.airCv && this.airCv.getContext)
        ) {
          const t = this.airCv.getContext("2d");
          t.setTransform(1, 0, 0, 1, 0, 0), t.clearRect(0, 0, this.airCv.width, this.airCv.height);
        }
      }
      sizeCanvases(t, e) {
        const a = Math.max(1, window.devicePixelRatio || 1),
          i = this.tier(t),
          s = this.isLow();
        (this.dpr = Math.min(a, s ? 1 : "d" === i ? 2 : 1.5)),
          (this.airDpr = Math.min(a, s ? 1 : "d" === i ? 1.5 : 1)),
          this.canvas &&
            ((this.canvas.width = Math.round(t * this.dpr)),
            (this.canvas.height = Math.round(e * this.dpr))),
          this.airCv &&
            ((this.airCv.width = Math.round(t * this.airDpr)),
            (this.airCv.height = Math.round(e * this.airDpr)));
      }
      measure() {
        const t = this.root;
        if (!t) return;
        let e = t.offsetWidth,
          a = t.offsetHeight;
        if (
          (this.isPage() &&
            ((e = document.documentElement.clientWidth || window.innerWidth),
            (a = window.innerHeight),
            !this.hoverCapable &&
              e === this.state.W &&
              this.measuredOnce &&
              Math.abs(a - this.state.H) < 160 &&
              (a = this.state.H),
            (this.measuredOnce = !0)),
          !e || !a)
        )
          return;
        const i = e !== this.state.W || a !== this.state.H,
          s = this.tier(e) !== this.tier(this.state.W) || !this.amb;
        i && ((this.state.W = e), (this.state.H = a), this.setState({ W: e, H: a })),
          this.sizeCanvases(e, a),
          (!s && this.air) || (this.initDust(), this.initAir(e, a)),
          (this.secs = null),
          this.isStill()
            ? this.simulate({
                p: this.state.p,
                t: 1.6,
                W: e,
                H: a,
                hl: this.hl,
                hr: this.hr,
                mx: 0,
                my: 0,
                ex: 0,
              })
            : (this.reduce && this.drawStatic(), this.scrollFrame());
      }
      drawStatic() {
        const t = {
          p: 0,
          t: 1.6,
          W: this.state.W,
          H: this.state.H,
          hl: 0,
          hr: 0,
          mx: 0,
          my: 0,
          ex: 0,
        };
        this.amb || this.initDust(), (this.trail = []), this.draw(t);
      }
      simulate(t) {
        this.initDust();
        const e = t.p,
          a = Math.max(0, e - 0.12);
        for (let i = 0; i <= 110; i++) {
          const s = i / 110,
            o = 1 - Math.pow(1 - s, 3),
            n = Object.assign({}, t, { p: a + (e - a) * o, t: t.t - (110 - i) / 60 });
          this.stepDust(1 / 60, this.poses(n), n);
        }
        this.draw(t);
      }
      becomeLow() {
        this.low ||
          "full" === this.props.quality ||
          ((this.low = !0),
          this.sizeCanvases(this.state.W, this.state.H),
          this.initDust(),
          this.initAir(this.state.W, this.state.H),
          this.setState({ low: !0 }));
      }
      tick(t) {
        this.raf = requestAnimationFrame(this.tick);
        const e = Math.min(0.05, Math.max(0.001, (t - (this.last || t)) / 1e3));
        this.last = t;
        const a = Math.abs(this.target - this.p) < 3e-4;
        if (this.ex >= 1 && this.exDrawn >= 1 && a) return;
        const i = 60 * e;
        this.lowChecked ||
          document.hidden ||
          ((this.fsum = (this.fsum || 0) + e),
          (this.fn = (this.fn || 0) + 1),
          this.fn >= 90 &&
            ((this.lowChecked = !0), this.fsum / this.fn > 1 / 42 && this.becomeLow())),
          (this.p += (this.target - this.p) * (1 - Math.pow(0.915, i))),
          Math.abs(this.target - this.p) < 3e-4 && (this.p = this.target);
        const s = 1 - Math.pow(0.88, i),
          o = 1 - Math.pow(0.94, i);
        (this.hl += (("ctf" === this.hoverT ? 1 : 0) - this.hl) * s),
          (this.hr += (("hack" === this.hoverT ? 1 : 0) - this.hr) * s),
          (this.mx += (this.mxT - this.mx) * o),
          (this.my += (this.myT - this.my) * o),
          (this.t += e);
        const n = {
            p: this.p,
            t: this.t,
            W: this.state.W,
            H: this.state.H,
            hl: this.hl,
            hr: this.hr,
            mx: this.mx,
            my: this.my,
            ex: this.ex,
          },
          r = this.poses(n);
        r.CT &&
          r.CB &&
          (this.birdC = {
            x: (r.CT.x + r.CB.x) / 2,
            y: (r.CT.y + r.CB.y) / 2,
            r: Math.max(80, 887 * r._g.k * r.CT.s * 0.6),
          }),
          (this.lastSt2 = n),
          (this.lastPs = r),
          (this.exDrawn = this.ex),
          this.writeFrame(n, r),
          this.stepDust(e, r, n),
          this.draw(n);
        const l = this.p,
          p = Math.round(4 * l),
          c = l > 0.68 && l < 0.84,
          d = l > 0.93 && this.ex < 0.5,
          h = this.state;
        (p === h.scene && c === h.s4pe && d === h.s5pe) ||
          this.setState({ scene: p, s4pe: c, s5pe: d });
      }
      componentDidMount() {
        this.isPage()
          ? ((this.onWinResize = () => this.measure()),
            window.addEventListener("resize", this.onWinResize),
            window.addEventListener("scroll", this.h.onScroll, { passive: !0 }))
          : this.root &&
            window.ResizeObserver &&
            ((this.ro = new ResizeObserver(() => this.measure())), this.ro.observe(this.root)),
          this.measure(),
          this.isStill() ||
            (this.reduce || ((this.raf = requestAnimationFrame(this.tick)), this.startAir()),
            (this.onVis = () => {
              (this.last = 0), (this.airLast = 0);
            }),
            document.addEventListener("visibilitychange", this.onVis));
      }
      componentDidUpdate(t, e) {
        if (
          (this.lastPs && !this.isStill() && this.writeFrame(this.lastSt2, this.lastPs),
          this.root &&
            !this.isStill() &&
            (this.root.style.setProperty("--m", this.m.toFixed(3)),
            null != this.ppV && this.root.style.setProperty("--pp", this.ppV.toFixed(3))),
          t && t.scene !== this.props.scene)
        ) {
          const t = (Math.max(1, Math.min(5, Math.round(Number(this.props.scene) || 1))) - 1) / 4;
          this.isStill()
            ? ((this.target = t),
              this.setState({ p: t, scene: Math.round(4 * t) }),
              this.simulate({
                p: t,
                t: 1.6,
                W: this.state.W,
                H: this.state.H,
                hl: this.hl,
                hr: this.hr,
                mx: 0,
                my: 0,
                ex: 0,
              }))
            : this.goScene(Math.round(4 * t));
        }
        !t ||
          (t.dust === this.props.dust && t.quality === this.props.quality) ||
          (this.sizeCanvases(this.state.W, this.state.H),
          this.initDust(),
          this.initAir(this.state.W, this.state.H)),
          t &&
            t.cursorDust !== this.props.cursorDust &&
            (this.dustOn() ? this.startAir() : this.stopAir()),
          t &&
            t.hoverDemo !== this.props.hoverDemo &&
            (this.hoverT =
              "ctf" === this.props.hoverDemo || "hack" === this.props.hoverDemo
                ? this.props.hoverDemo
                : ""),
          e && !e.menu && this.state.menu && this.menuClose && this.menuClose.focus();
      }
      componentWillUnmount() {
        cancelAnimationFrame(this.raf),
          cancelAnimationFrame(this.airRaf),
          cancelAnimationFrame(this.sRaf),
          this.ro && this.ro.disconnect(),
          this.onWinResize &&
            (window.removeEventListener("resize", this.onWinResize),
            window.removeEventListener("scroll", this.h.onScroll)),
          this.onVis && document.removeEventListener("visibilitychange", this.onVis);
      }
      layout(t, e) {
        const a = this.tier(t),
          i = "d" === a;
        if ("m" === a) {
          const i = (0.94 * t) / 1774,
            s = this.compactArena(t, e, i),
            o = e < 700,
            n = t < 360,
            r = e >= 740,
            l = 0.5 * e - 12 - s.ctfTop - 28 - 10 - 25 - 10 - 36 - 20 - (r ? 32 : 0),
            p = Math.max(64, Math.min(108, (t - 32 - 0.75 * s.wL) / 1.95, l / 0.8));
          return {
            tier: a,
            lift: 36,
            pad: 20,
            padR: 20,
            navPad:
              "calc(10px + env(safe-area-inset-top, 0px)) max(18px, env(safe-area-inset-right, 0px)) 10px max(18px, env(safe-area-inset-left, 0px))",
            brandW: n ? 40 : 46,
            brandSize: n ? 16 : 17,
            brandGap: n ? 9 : 11,
            metaTop: Math.max(84, Math.round(0.12 * e)),
            metaMax: t - 40,
            meta1: n ? 15 : 16,
            meta2: 14,
            wm: Math.round(0.15 * t),
            wmLeft: 16,
            wmBottom: Math.round(0.14 * e) + 58,
            yr: n ? 28 : 34,
            yrLeft: "20px",
            yrRight: "auto",
            yrBottom: Math.round(0.06 * e) + 64,
            yrDir: "row",
            yrAlign: "baseline",
            s2: n ? 25 : 28,
            s2Bottom: Math.round(0.08 * e) + 72,
            s2Max: t - 40,
            s3: n ? 30 : 34,
            s3Left: 20,
            s3Bottom: Math.round(0.08 * e) + 72,
            s3Max: t - 40,
            ctf: Math.round(p),
            ctfTop: s.ctfTop,
            hack: Math.round(Math.min(0.12 * t, 52)),
            hackBottom: Math.round(0.04 * e) + 76,
            verbs: 19,
            verbsDisp: r ? "flex" : "none",
            arSub: 16,
            arGap: 10,
            arX: 4,
            arenaDir: "column",
            divL: "20px",
            divT: "50%",
            divW: t - 40 + "px",
            divH: "1px",
            s5Top: "auto",
            s5Bottom: (o ? 76 : 92) + "px",
            s5Gap: o ? 12 : 16,
            s5h: o ? 32 : 38,
            s5p: 15,
            s5SecPad: 10,
            s5SecBorder: "0",
            menuSize: e < 640 ? 26 : 32,
          };
        }
        const s = i ? 120 : 56,
          o = Math.round(Math.min(0.125 * t, 0.2 * e)),
          n = "d" === a ? Math.round(0.58 * t) : 56;
        return {
          tier: a,
          lift: 70,
          pad: "d" === a ? 56 : 40,
          padR: s,
          navPad: "d" === a ? "18px 40px 18px 56px" : "16px 32px 16px 40px",
          brandW: 50,
          brandSize: 18,
          brandGap: 12,
          metaTop: Math.round(0.15 * e),
          metaMax: 340,
          meta1: 17,
          meta2: 15,
          wm: o,
          wmLeft: "d" === a ? 44 : 30,
          wmBottom: Math.round(0.065 * e) + ("t" === a ? 64 : 0),
          yr: Math.round(0.4 * o),
          yrLeft: "auto",
          yrRight: s + "px",
          yrBottom: Math.round(0.065 * e) + ("t" === a ? 64 : 0),
          yrDir: "column-reverse",
          yrAlign: "flex-end",
          s2: "d" === a ? 46 : 36,
          s2Bottom: Math.round(0.12 * e) + ("t" === a ? 56 : 0),
          s2Max: "d" === a ? 620 : Math.min(560, t - 80),
          s3: "d" === a ? 58 : 44,
          s3Left: n,
          s3Bottom: Math.round(0.12 * e) + ("t" === a ? 56 : 0),
          s3Max: Math.min(540, t - n - s),
          ctf: Math.round(Math.min(0.15 * t, 0.25 * e)),
          ctfTop: Math.round(0.14 * e),
          hack: Math.round(Math.min(0.075 * t, 0.125 * e, (0.5 * t - s - 10) / 5.7)),
          hackBottom: Math.round(0.1 * e) + ("t" === a ? 56 : 0),
          verbs: "d" === a ? 28 : 22,
          verbsDisp: "flex",
          arSub: 18,
          arGap: 14,
          arX: 10,
          arenaDir: "row",
          divL: "50%",
          divT: "14%",
          divW: "1px",
          divH: "72%",
          s5Top: Math.round(0.575 * e) + "px",
          s5Bottom: "auto",
          s5Gap: 20,
          s5h: "d" === a ? 72 : 56,
          s5p: 17,
          s5SecPad: 26,
          s5SecBorder: "1px solid rgba(236,239,243,0.32)",
          menuSize: 34,
        };
      }
      renderVals() {
        const t = this.state,
          e = t.W,
          a = t.H,
          i = this.isStill(),
          s = this.props.accent ?? "#9CCFEA",
          o = "d" === this.tier(e),
          n = i ? t.p : this.p,
          r = {
            p: n,
            t: this.t,
            W: e,
            H: a,
            hl: this.hl,
            hr: this.hr,
            mx: this.mx,
            my: this.my,
            ex: this.ex,
          },
          l =
            this.lastPs && !i && this.lastPs._g.W === e && this.lastPs._g.H === a
              ? this.lastPs
              : this.poses(r),
          p = l._g,
          c = {};
        this.P.forEach((t) => {
          const e = l[t.id];
          c[t.id] = {
            w: (t.w * p.k).toFixed(2),
            h: (t.h * p.k).toFixed(2),
            o: e.o.toFixed(3),
            tf: this.pieceTf(t, e, p.k),
          };
        });
        const d = this.layout(e, a),
          h = "CYBERFEST".split("").map((t, e) => ({ ch: t, d: (0.005 + 0.007 * e).toFixed(3) })),
          f = t.hov,
          m = i ? Math.round(4 * t.p) : t.scene,
          x = ["Arrival", "Awakening", "Flight", "Two arenas", "Reunion"],
          g = !!i || t.intro,
          y = x.map((t, e) => ({
            n: "0" + (e + 1),
            label: t,
            aria: "Intro scene " + (e + 1) + ": " + t,
            current: e === m ? "step" : "false",
            d: (0.07 * e).toFixed(2),
            color: e === m ? s : "#8B95A3",
            w: e === m ? 1 : 0.375,
            lo: e === m ? 1 : 0,
            go: this.railGo[e],
            tab: g ? 0 : -1,
          })),
          u = t.act,
          v = this.SR.map((e, a) => {
            const i = u === e[0],
              o = t.rh === e[0];
            return {
              n: "0" + (a + 1),
              label: e[1],
              aria: "Section " + (a + 1) + ": " + e[1],
              current: i ? "location" : "false",
              d: (0.25 + 0.045 * a).toFixed(3),
              go: this.go[e[0]],
              enter: this.srEnter[e[0]],
              color: i ? s : o ? "#ECEFF3" : "#8B95A3",
              w: i ? 1 : o ? 0.64 : 0.36,
              tab: g ? -1 : 0,
            };
          });
        let b = -1;
        this.SR.forEach((t, e) => {
          t[0] === u && (b = e);
        });
        const w = !g && b >= 0,
          C = this.NAV.map((e, a) => ({
            href: "#" + e[0],
            label: e[1],
            num: "0" + (a + 1),
            go: this.go[e[0]],
            enter: this.navEnter[e[0]],
            color: u === e[0] || t.nh === e[0] ? "#ECEFF3" : "#A3ACB8",
            menuColor: u === e[0] ? s : "#ECEFF3",
            line: u === e[0] ? 1 : 0,
            current: u === e[0] ? "location" : "false",
          })),
          k = t.solid || !!t.menu,
          M = this.range(),
          z = (t) => ({ link: t ? s : "#A3ACB8", line: t ? s : "rgba(236,239,243,0.22)" });
        return Object.assign({}, this.h, {
          setRoot: this.setRoot,
          setCanvas: this.setCanvas,
          setScroller: this.setScroller,
          setStage: this.setStage,
          setAirCanvas: this.setAirCanvas,
          setRail: this.setRail,
          setMenuClose: this.setMenuClose,
          pr: this.pr,
          rootH: this.isPage()
            ? "auto"
            : this.props.frameH
              ? Number(this.props.frameH) + "px"
              : "100dvh",
          rootOx: this.isPage() ? "clip" : "hidden",
          rootOy: this.isPage() ? "visible" : "hidden",
          scPos: this.isPage() ? "relative" : "absolute",
          scInset: this.isPage() ? "auto" : "0",
          scOx: this.isPage() ? "visible" : "hidden",
          fx: this.isPage() ? "fixed" : "absolute",
          scrollY: this.isPage() ? "visible" : i ? "hidden" : "auto",
          introH: Math.round(i || this.reduce ? a : M + 1.6 * a),
          stageH: a,
          pI: n.toFixed(4),
          hlI: this.hl.toFixed(3),
          hrI: this.hr.toFixed(3),
          axI: l.CT ? l.CT.x.toFixed(0) : e / 2,
          ayI: l.CT ? l.CT.y.toFixed(0) : a / 2,
          mI: i ? "0" : this.m.toFixed(3),
          ppI: (this.ppV || 0).toFixed(3),
          showSections: !i,
          gutter: o ? 120 : 0,
          dockFlag: o ? "false" : "true",
          lowStr: this.isLow() ? "true" : "false",
          airDisplay: i || this.reduce || !this.dustOn() ? "none" : "block",
          accent: s,
          wideNav: o,
          headReg: !o && e >= 360,
          showDock: !o,
          menuOpen: !!t.menu && !o,
          railIntroVis: g || this.m < 0.95 ? "visible" : "hidden",
          railSecVis: !g || this.m > 0.05 ? "visible" : "hidden",
          railLabel: w ? this.SR[b][1] : "",
          P: c,
          L: d,
          letters: h,
          s4pe: t.s4pe ? "auto" : "none",
          s4tab: t.s4pe ? 0 : -1,
          s5pe: t.s5pe ? "auto" : "none",
          s5tab: t.s5pe ? 0 : -1,
          ctf: z("ctf" === f),
          hack: z("hack" === f),
          rail: y,
          srail: v,
          navItems: C,
          cue: { label: 0 === m ? "Scroll" : 4 === m ? "Continue" : "Next", tab: g ? 0 : -1 },
          dock: {
            n: w ? "0" + (b + 1) + " / 09" : "0" + (m + 1) + " / 05",
            label: w ? this.SR[b][1] : x[m],
            aria: w ? "Next section" : "Next scene",
          },
          dockY: t.dockHide ? "calc(100% + 40px)" : "0px",
          head: {
            bg: k ? "rgba(6,7,9,0.94)" : "rgba(6,7,9,0)",
            line: k ? "rgba(236,239,243,0.1)" : "rgba(236,239,243,0)",
          },
          reg: {
            bg: "register" === t.nh || "register" === u ? "#ECEFF3" : "transparent",
            color: "register" === t.nh || "register" === u ? "#060709" : "#ECEFF3",
          },
          cta: { bg: t.cta ? "#FFFFFF" : "#ECEFF3", gap: t.cta ? 16 : 12 },
        });
      }
    }
    window.__CLS.Main = t;
  })(),
  (function () {
    class t extends window.DCLogic {
      constructor(...t) {
        super(...t),
          (this.state = { day: 1, open: -1, sh: "", ph: -1, bp: "l", hc: 0, cta: !1 }),
          (this.setRoot = (t) => {
            this.root = t;
          }),
          (this.setNet = (t) => {
            this.netEl = t;
          }),
          (this.setNetCanvas = (t) => {
            this.netCv = t;
          }),
          (this.onScroll = this.onScroll.bind(this)),
          (this.frame = this.frame.bind(this)),
          (this.netLoop = this.netLoop.bind(this)),
          (this.netE = 1),
          (this.netPtr = null),
          (this.netP = { x: 0, y: 0 }),
          (this.netHover = 0);
        const e = (t) =>
          !("undefined" == typeof window || !window.matchMedia || !window.matchMedia(t).matches);
        (this.reduce = e("(prefers-reduced-motion: reduce)")),
          (this.hoverCapable = e("(hover: hover) and (pointer: fine)")),
          (this.measure = () => {
            const t = this.root ? this.root.offsetWidth : 1440,
              e = t ? (t < 480 ? "xs" : t < 768 ? "s" : t < 1100 ? "m" : "l") : "l";
            e !== this.state.bp && this.setState({ bp: e }),
              (this.dirty = !0),
              this.sizeNet(),
              this.frame(),
              this.drawNet();
          }),
          (this.pickDay1 = () => this.setState({ day: 1, open: -1 })),
          (this.pickDay2 = () => this.setState({ day: 2, open: -1 })),
          (this.toggles = [0, 1, 2, 3, 4, 5].map(
            (t) => () => this.setState({ open: this.state.open === t ? -1 : t }),
          )),
          (this.sessEnter = ["A", "B", "C"].map((t) => () => {
            this.hoverCapable && this.setState({ sh: t });
          })),
          (this.sessOff = () => this.setState({ sh: "" })),
          (this.profEnter = [0, 1, 2, 3, 4].map((t) => () => {
            this.hoverCapable && this.setState({ ph: t });
          })),
          (this.profOff = () => this.setState({ ph: -1 })),
          (this.catEnter = [1, 2, 3, 4, 5, 6].map((t) => () => {
            (this.netHover = t), this.setState({ hc: t }), this.kickNet();
          })),
          (this.netOff = () => {
            (this.netHover = 0), this.setState({ hc: 0 }), this.kickNet();
          }),
          (this.netMove = (t) => {
            if (!this.netEl || !this.hoverCapable) return;
            const e = this.netEl.getBoundingClientRect(),
              a = e.width / (this.netEl.offsetWidth || e.width || 1);
            (this.netPtr = {
              x: (t.clientX - e.left) / a,
              y: (t.clientY - e.top) / a,
              w: this.netEl.offsetWidth,
              h: this.netEl.offsetHeight,
            }),
              this.kickNet();
          }),
          (this.netLeave = () => {
            (this.netPtr = null), this.kickNet();
          }),
          (this.ctaOn = () => this.setState({ cta: !0 })),
          (this.ctaOff = () => this.setState({ cta: !1 })),
          this.setupNet();
      }
      anim() {
        const t = this.props.animate;
        return !0 === t || "true" === t;
      }
      low() {
        const t = this.props.low;
        return !0 === t || "true" === t;
      }
      c01(t) {
        return t < 0 ? 0 : t > 1 ? 1 : t;
      }
      setupNet() {
        let t = 11;
        const e = () => ((t = (Math.imul(t, 1664525) + 1013904223) >>> 0), t / 4294967296);
        (this.nodes = [
          [0.52, 0.5, "flag"],
          [0.2, 0.24, "cat"],
          [0.55, 0.1, "cat"],
          [0.86, 0.3, "cat"],
          [0.82, 0.76, "cat"],
          [0.46, 0.9, "cat"],
          [0.13, 0.66, "cat"],
          [0.34, 0.15, "s"],
          [0.71, 0.17, "s"],
          [0.95, 0.53, "s"],
          [0.67, 0.63, "s"],
          [0.63, 0.88, "s"],
          [0.27, 0.83, "s"],
          [0.05, 0.43, "s"],
          [0.35, 0.4, "s"],
          [0.7, 0.4, "s"],
          [0.31, 0.62, "s"],
        ].map((t, a) => {
          const i = t[0] - 0.5,
            s = t[1] - 0.5,
            o = Math.hypot(i, s) || 0.3,
            n = Math.atan2(s, i) + 1.2 * (e() - 0.5);
          return {
            x: t[0],
            y: t[1],
            k: t[2],
            a: 0 === a ? 0.42 : 0.04 + 0.36 * e(),
            sx: Math.cos(n) * (80 + 160 * o),
            sy: Math.sin(n) * (80 + 160 * o),
            dep: 0.3 + 0.7 * e(),
            ph: 6.28 * e(),
            label: "cat" === t[2] ? "0" + a : "",
          };
        })),
          (this.edges = [
            [0, 1],
            [0, 2],
            [0, 3],
            [0, 4],
            [0, 5],
            [0, 6],
            [1, 2],
            [3, 4],
            [5, 6],
            [2, 3],
            [7, 1],
            [7, 2],
            [8, 2],
            [8, 3],
            [9, 3],
            [9, 4],
            [10, 4],
            [10, 0],
            [11, 5],
            [11, 4],
            [12, 6],
            [12, 5],
            [13, 6],
            [13, 1],
            [14, 1],
            [14, 0],
            [15, 3],
            [15, 0],
            [16, 6],
            [16, 0],
          ]);
      }
      sizeNet() {
        const t = this.netCv,
          e = this.netEl;
        if (!t || !e) return;
        const a = e.offsetWidth,
          i = e.offsetHeight;
        if (!a || !i) return;
        const s = Math.min(this.low() ? 1 : 1.5, window.devicePixelRatio || 1);
        (this.netW === a && this.netH === i && this.netDpr === s) ||
          ((t.width = Math.round(a * s)),
          (t.height = Math.round(i * s)),
          (this.netDpr = s),
          (this.netW = a),
          (this.netH = i));
      }
      kickNet() {
        this.netRaf || (this.netRaf = requestAnimationFrame(this.netLoop));
      }
      netLoop(t) {
        if (((this.netRaf = 0), this.low() && ((this.netSkip = !this.netSkip), this.netSkip)))
          return void (this.netRaf = requestAnimationFrame(this.netLoop));
        const e = this.netPtr ? (this.netPtr.x / (this.netPtr.w || 1)) * 2 - 1 : 0,
          a = this.netPtr ? (this.netPtr.y / (this.netPtr.h || 1)) * 2 - 1 : 0;
        (this.netP.x += 0.1 * (e - this.netP.x)),
          (this.netP.y += 0.1 * (a - this.netP.y)),
          this.drawNet();
        const i = Math.abs(e - this.netP.x) > 0.002 || Math.abs(a - this.netP.y) > 0.002;
        ((this.netVis && !this.reduce && (this.hoverCapable || this.netE < 1)) || i) &&
          (this.netRaf = requestAnimationFrame(this.netLoop));
      }
      drawNet() {
        const t = this.netCv;
        if (!t || !t.getContext || !this.netW) return;
        const e = t.getContext("2d"),
          a = this.netW,
          i = this.netH,
          s = this.netDpr || 1,
          o = this.netE,
          n = this.reduce || !this.hoverCapable ? 0 : performance.now() / 1e3;
        e.setTransform(s, 0, 0, s, 0, 0), e.clearRect(0, 0, a, i);
        const r = Math.min(1, a / 480),
          l = this.nodes.map((t) => {
            let e = this.c01((o - t.a) / 0.3);
            return (
              (e = 1 - Math.pow(1 - e, 3)),
              {
                x:
                  t.x * a * 0.86 +
                  0.07 * a +
                  t.sx * r * (1 - e) +
                  this.netP.x * t.dep * 12 +
                  1.6 * Math.sin(0.6 * n + t.ph),
                y:
                  t.y * i * 0.86 +
                  0.07 * i +
                  t.sy * r * (1 - e) +
                  this.netP.y * t.dep * 10 +
                  1.6 * Math.cos(0.5 * n + t.ph),
                v: e,
              }
            );
          });
        let p = this.netHover;
        if (!p && this.netPtr) {
          let t = 64;
          l.forEach((e, a) => {
            const i = Math.hypot(e.x - this.netPtr.x, e.y - this.netPtr.y);
            i < t && "cat" === this.nodes[a].k && ((t = i), (p = a));
          });
        }
        (e.lineWidth = 1),
          this.edges.forEach((t) => {
            const a = l[t[0]],
              i = l[t[1]],
              s = this.c01((Math.min(a.v, i.v) - 0.3) / 0.7);
            if (s <= 0) return;
            const o = p && (t[0] === p || t[1] === p);
            (e.strokeStyle = o
              ? "rgba(156,207,234,0.85)"
              : "rgba(236,239,243," + (0.1 + 0.1 * s).toFixed(3) + ")"),
              e.beginPath(),
              e.moveTo(a.x, a.y),
              e.lineTo(a.x + (i.x - a.x) * s, a.y + (i.y - a.y) * s),
              e.stroke();
          }),
          (e.font = "11px 'IBM Plex Mono', monospace"),
          l.forEach((t, a) => {
            const i = this.nodes[a];
            if (!(t.v <= 0.01)) {
              if (((e.globalAlpha = t.v), "flag" === i.k))
                (e.strokeStyle = "rgba(156,207,234,0.35)"),
                  e.beginPath(),
                  e.arc(t.x, t.y, 18, 0, 6.283),
                  e.stroke(),
                  (e.fillStyle = "#9CCFEA"),
                  e.beginPath(),
                  e.arc(t.x, t.y, 6.5, 0, 6.283),
                  e.fill(),
                  (e.textAlign = "center"),
                  e.fillText("FLAG", t.x, t.y + 36);
              else if ("cat" === i.k) {
                const s = p === a;
                (e.fillStyle = s ? "#9CCFEA" : "#060709"),
                  (e.strokeStyle = s ? "#9CCFEA" : "rgba(236,239,243,0.85)"),
                  e.beginPath(),
                  e.arc(t.x, t.y, s ? 6.5 : 5, 0, 6.283),
                  e.fill(),
                  e.stroke(),
                  (e.fillStyle = s ? "#9CCFEA" : "#A3ACB8"),
                  (e.textAlign = "left"),
                  e.fillText(i.label, t.x + 11, t.y - 9);
              } else (e.fillStyle = "rgba(236,239,243,0.55)"), e.fillRect(t.x - 2, t.y - 2, 4, 4);
              e.globalAlpha = 1;
            }
          });
      }
      componentDidMount() {
        if (
          (this.collect(),
          this.root &&
            window.ResizeObserver &&
            ((this.ro = new ResizeObserver(this.measure)), this.ro.observe(this.root)),
          this.anim() && !this.reduce)
        ) {
          let t = this.root && this.root.parentElement;
          for (
            ;
            t &&
            t !== document.body &&
            t !== document.documentElement &&
            !/(auto|scroll)/.test(window.getComputedStyle(t).overflowY);

          )
            t = t.parentElement;
          (this.sp = t && t !== document.body && t !== document.documentElement ? t : window),
            this.sp.addEventListener("scroll", this.onScroll, { passive: !0 }),
            (this.live = !0);
        }
        this.measure(),
          document.fonts &&
            document.fonts.ready &&
            document.fonts.ready.then(() => {
              (this.dirty = !0), this.onScroll(), this.drawNet();
            });
      }
      componentDidUpdate(t) {
        this.collect(),
          (this.dirty = !0),
          t && t.low !== this.props.low && ((this.netW = 0), this.sizeNet(), this.drawNet()),
          this.live && this.onScroll();
      }
      componentWillUnmount() {
        this.sp && this.sp.removeEventListener("scroll", this.onScroll),
          cancelAnimationFrame(this.raf),
          cancelAnimationFrame(this.netRaf),
          this.ro && this.ro.disconnect();
      }
      collect() {
        (this.blocks = this.root
          ? Array.prototype.slice.call(this.root.querySelectorAll("[data-sp]"))
          : []),
          (this.dirty = !0);
      }
      onScroll() {
        this.pending || ((this.pending = !0), (this.raf = requestAnimationFrame(this.frame)));
      }
      view() {
        const t = this.sp;
        let e = 0,
          a = window.innerHeight || 820,
          i = 1;
        if (t && t !== window) {
          const s = t.getBoundingClientRect();
          (a = t.clientHeight || a),
            (i = s.height / (t.offsetHeight || s.height || 1) || 1),
            (e = s.top);
        }
        return { vt: e, vh: a, scale: i };
      }
      recache(t) {
        const e = this.root.getBoundingClientRect().top;
        if (
          ((this.offs = this.blocks.map((a) => {
            const i = a.getBoundingClientRect();
            return [(i.top - e) / t.scale, i.height / t.scale, a.getAttribute("data-sp")];
          })),
          this.blocks.forEach((t, e) => {
            if ("t" === this.offs[e][2]) {
              const a = Math.round(this.offs[e][1]) + "px";
              t.__h !== a && ((t.__h = a), t.style.setProperty("--h", a));
            }
          }),
          this.netEl)
        ) {
          const a = this.netEl.getBoundingClientRect();
          this.netOff = [(a.top - e) / t.scale, a.height / t.scale];
        }
        this.dirty = !1;
      }
      frame() {
        if (((this.pending = !1), !this.live || !this.root)) return;
        const t = this.view(),
          e = t.vh;
        (!this.dirty && this.offs && this.offs.length === this.blocks.length) || this.recache(t);
        const a = (this.root.getBoundingClientRect().top - t.vt) / t.scale;
        this.vhSet !== e &&
          ((this.vhSet = e),
          this.root.style.setProperty("--vh", e + "px"),
          this.root.style.setProperty("--pinf", "2.4"),
          (this.dirty = !0));
        for (let t = 0; t < this.blocks.length; t++) {
          const i = this.blocks[t],
            s = this.offs[t],
            o = a + s[0],
            n = s[1],
            r = s[2];
          if ("p" === r) {
            const t = this.c01(-o / Math.max(1, n - e)).toFixed(3);
            i.__p !== t && ((i.__p = t), i.style.setProperty("--p", t));
            continue;
          }
          const l = this.c01((0.92 * e - o) / (0.45 * e)).toFixed(3);
          if ((i.__e !== l && ((i.__e = l), i.style.setProperty("--e", l)), "t" === r)) {
            const t = this.c01((0.55 * e - o) / Math.max(1, n)).toFixed(3);
            i.__t !== t && ((i.__t = t), i.style.setProperty("--t", t));
          }
        }
        if (this.netOff) {
          const t = a + this.netOff[0];
          this.netE = this.c01((0.92 * e - t) / (0.55 * e));
          const i = t < e && t + this.netOff[1] > 0;
          i && (!this.netVis || this.netE < 1) && this.kickNet(), (this.netVis = i);
        }
      }
      renderVals() {
        const t = this.state,
          e = 1 === t.day,
          a = t.bp,
          i = "xs" === a,
          s = "s" === a,
          o = "m" === a,
          n = "l" === a,
          r = Number(this.props.gutter) || 0,
          l = !0 === this.props.dock || "true" === this.props.dock,
          p = [
            "Web security",
            "Cryptography",
            "Network security",
            "Reverse engineering",
            "Digital forensics",
            "OSINT",
          ].map((e, a) => ({
            n: "0" + (a + 1),
            label: e,
            d: (0.08 + 0.05 * a).toFixed(2),
            enter: this.catEnter[a],
            color: t.hc === a + 1 ? "#9CCFEA" : "#ECEFF3",
            numColor: t.hc === a + 1 ? "#9CCFEA" : "#8B95A3",
          })),
          c = [
            [
              "A",
              "Panel talks",
              "Conversations with people working in security research, industry and academia. Speakers to be announced.",
            ],
            [
              "B",
              "Workshops",
              "Hands-on sessions planned alongside the competitions. Topics and facilitators to be announced.",
            ],
            [
              "C",
              "Judging",
              "Hackathon projects are evaluated by a judging panel. Panel members and criteria for 2027 to be announced.",
            ],
          ].map((e, a) => {
            const i = t.sh === e[0];
            return {
              k: e[0],
              title: e[1],
              text: e[2],
              enter: this.sessEnter[a],
              bg: i ? "rgba(11,13,16,0.045)" : "rgba(11,13,16,0)",
              x: i ? 14 : 0,
              textColor: i ? "#0B0D10" : "#3A414B",
              pillBg: i ? "#0B0D10" : "transparent",
              pillColor: i ? "#ECEFF3" : "#0B0D10",
            };
          }),
          d = [0, 1, 2, 3, 4].map((e) => ({
            d: (0.05 + 0.07 * e).toFixed(2),
            enter: this.profEnter[e],
            fill: t.ph === e ? "rgba(11,13,16,0.07)" : "rgba(11,13,16,0)",
            sc: t.ph === e ? 1.03 : 1,
            label: t.ph === e ? "Profile coming soon" : "To be announced",
          })),
          h = [0, 1, 2, 3, 4, 5].map((a) => ({
            k: (e ? "D1" : "D2") + " · M0" + (a + 1),
            pid: "sched-d" + t.day + "-m" + (a + 1),
            toggle: this.toggles[a],
            open: t.open === a ? "true" : "false",
            hid: t.open === a ? "false" : "true",
            rows: t.open === a ? "1fr" : "0fr",
            rot: t.open === a ? 45 : 0,
          })),
          f = (t, e, a, i) => ({
            name: t,
            h: a,
            cols: i,
            slots: Array.from({ length: e }, (t, a) => ({
              d: (0.12 + 0.07 * a).toFixed(2),
              label: 1 === e ? "Open for 2027" : "Open",
            })),
          }),
          m = [
            f("Title partner", 1, i ? 120 : 170, 1),
            f("Gold partners", 2, i ? 96 : 136, i ? 1 : 2),
            f("Silver partners", 3, i ? 84 : 112, i ? 2 : 3),
            f("Community partners", 4, i ? 76 : 96, i || s ? 2 : 4),
          ],
          x = "HACKATHON".split("").map((t, e) => ({ ch: t, d: (0.04 + 0.025 * e).toFixed(3) })),
          g = [
            ["Event", "CyberFest 2027", 1],
            ["Format", "National-level cybersecurity festival", 1],
            ["Organiser", "Digital Defence Club (DDC), CBIT", 1],
            ["Venue", "Chaitanya Bharathi Institute of Technology, Hyderabad", 1],
            ["Competitions", "Capture The Flag · Hackathon", 1],
            ["Dates", "To be announced", 0],
            ["Duration", "To be announced", 0],
            ["Registration", "Opens soon — details to be announced", 0],
            ["Eligibility & teams", "To be announced", 0],
            ["Prizes", "To be announced", 0],
          ].map((t, e, a) => ({
            k: t[0],
            v: t[1],
            status: t[2] ? "confirmed" : "to be announced",
            color: t[2] ? "#ECEFF3" : "#8B95A3",
            dot: t[2] ? "rgba(156,207,234, clamp(0, (var(--e, 1) - 0.7) * 4, 1))" : "#0A0B0E",
            border: e === a.length - 1 ? "0" : "1px solid rgba(236,239,243,0.08)",
          })),
          y = n ? 28 : o ? 26 : s ? 22 : 21,
          u = 1.2 * y,
          v = i,
          b = v ? 32 : 22 + u / 2,
          w = {
            grid: n ? "minmax(260px, 0.85fr) minmax(0, 2fr)" : "minmax(0, 1fr)",
            gap: n ? "0 clamp(48px, 6cqi, 104px)" : "40px 0",
            stick: n ? "sticky" : "static",
            top: n ? "112px" : "auto",
            indent: i ? 30 : 36,
            cols: v ? "minmax(0, 1fr)" : n || o ? "150px minmax(0, 1fr)" : "118px minmax(0, 1fr)",
            dd: y,
            dtPad: v ? 0 : ((u - 20) / 2).toFixed(1),
            dotTop: (b - 4.5).toFixed(1),
            lineT: b.toFixed(1),
            lineB: (v ? 46 + u + 22 - b : b).toFixed(1),
          },
          C = ["T1", "T2", "T3"].map((t, e) => ({
            n: t,
            d: (0.08 + 0.08 * e).toFixed(2),
            h: i ? 140 : 180,
            gap: i ? 24 : 36,
            size: i ? 48 : 64,
          }));
        return {
          setRoot: this.setRoot,
          setNet: this.setNet,
          setNetCanvas: this.setNetCanvas,
          netMove: this.netMove,
          netLeave: this.netLeave,
          netOff: this.netOff,
          netHint: this.hoverCapable ? "block" : "none",
          gut: r,
          footPad: 36 + (l ? 84 : 0),
          ab: {
            cols: n ? "minmax(160px, 1fr) minmax(0, 3fr)" : "minmax(0, 1fr)",
            feather: n ? "block" : "none",
            body: i ? 17 : 19,
          },
          ev: w,
          evRows: g,
          hk: {
            padT: i || s ? 76 : 96,
            padB: l ? 92 : 64,
            gap: i || s ? "24px" : "40px clamp(24px, 6cqi, 104px)",
            phPad: i ? 10 : 14,
            ph: i ? "26px" : s ? "30px" : "clamp(28px, 3.2cqi, 44px)",
            desc: i ? "none" : "block",
            gapPx: i ? 10 : 24,
            gapShrink: i ? 7 : 18,
            maxW: 660,
            sc: i ? 0.45 : s ? 0.6 : o ? 0.8 : 1,
          },
          ss: {
            head: i || s ? "minmax(0, 1fr)" : "minmax(160px, 1fr) minmax(0, 3fr)",
            labelPad: i || s ? 0 : 14,
            row:
              i || s
                ? "minmax(0, 1fr)"
                : o
                  ? "40px minmax(0, 1fr) minmax(0, 1.4fr) auto"
                  : "minmax(120px, 1fr) minmax(0, 1.6fr) minmax(0, 1.6fr) auto",
            keyDisp: i || s ? "none" : "block",
            pillAlign: i || s ? "start" : "end",
            prof: i
              ? "repeat(2, minmax(0, 1fr))"
              : s
                ? "repeat(3, minmax(0, 1fr))"
                : "repeat(5, minmax(0, 1fr))",
          },
          sch: {
            indent: i ? 28 : s ? 40 : 56,
            cols: i ? "78px minmax(0, 1fr) 36px" : "130px minmax(0, 1fr) 36px",
            gap: i ? 12 : 20,
            title: i ? 19 : s ? 22 : 26,
            detailPad: i ? 0 : 150,
          },
          vn: {
            cols: n ? "minmax(0, 1fr) minmax(0, 1fr)" : "minmax(0, 1fr)",
            plateH: i ? 360 : 440,
          },
          pt: {
            head: n || o ? "minmax(0, 3fr) minmax(0, 2fr)" : "minmax(0, 1fr)",
            tier: i || s ? "minmax(0, 1fr)" : "200px minmax(0, 1fr)",
          },
          rg: { gap: i ? 26 : 34, f: i ? 50 : s ? 70 : 108, f2: i ? 40 : s ? 55 : 76 },
          ft: {
            cols: n
              ? "minmax(0, 1.6fr) minmax(0, 1fr) minmax(0, 1.2fr)"
              : o
                ? "minmax(0, 1fr) minmax(0, 1fr)"
                : "minmax(0, 1fr)",
            links: i || s ? "repeat(2, minmax(0, 1fr))" : "minmax(0, 1fr)",
          },
          cats: p,
          sessions: c,
          sessOff: this.sessOff,
          profiles: d,
          profOff: this.profOff,
          slots: h,
          tiers: m,
          hackLetters: x,
          themes: C,
          pickDay1: this.pickDay1,
          pickDay2: this.pickDay2,
          ctaOn: this.ctaOn,
          ctaOff: this.ctaOff,
          cta: { bg: t.cta ? "#FFFFFF" : "#ECEFF3", x: t.cta ? 5 : 0 },
          day: {
            one: e ? "true" : "false",
            two: e ? "false" : "true",
            oneBg: e ? "#ECEFF3" : "transparent",
            oneColor: e ? "#060709" : "#B9C1CC",
            twoBg: e ? "transparent" : "#ECEFF3",
            twoColor: e ? "#B9C1CC" : "#060709",
            label: e ? "Day 01" : "Day 02",
          },
        };
      }
    }
    window.__CLS.Sections = t;
  })(),
  (function () {
    const t = React.createElement,
      e = {
        onclick: "onClick",
        onmouseenter: "onMouseEnter",
        onmouseleave: "onMouseLeave",
        onmousemove: "onMouseMove",
        onscroll: "onScroll",
        onfocus: "onFocus",
        onblur: "onBlur",
        onkeydown: "onKeyDown",
        ontouchstart: "onTouchStart",
        ontouchmove: "onTouchMove",
        ontouchend: "onTouchEnd",
        onwheel: "onWheel",
      },
      a = {
        class: "className",
        for: "htmlFor",
        tabindex: "tabIndex",
        fetchpriority: "fetchPriority",
        "stroke-width": "strokeWidth",
        "stroke-dasharray": "strokeDasharray",
        viewbox: "viewBox",
        crossorigin: "crossOrigin",
        draggable: "draggable",
        role: "role",
      },
      i = { img: 1, br: 1, input: 1, hr: 1, meta: 1, link: 1, path: 1, circle: 1 },
      s = {};
    function o(t, e) {
      if ("true" === (t = t.trim())) return !0;
      if ("false" === t) return !1;
      if (/^-?\d+(\.\d+)?$/.test(t)) return Number(t);
      let a = e;
      for (const e of t.split(".")) {
        if (null == a) return;
        a = a[e];
      }
      return a;
    }
    function n(t, e) {
      const a = /^\{\{([^}]+)\}\}$/.exec(t.trim());
      return a
        ? o(a[1], e)
        : t.replace(/\{\{([^}]+)\}\}/g, (t, a) => {
            const i = o(a, e);
            return null == i ? "" : String(i);
          });
    }
    function r(t) {
      const e = {};
      return (
        t.split(";").forEach((t) => {
          const a = t.indexOf(":");
          if (a < 0) return;
          let i = t.slice(0, a).trim();
          const s = t.slice(a + 1).trim();
          i &&
            (i.startsWith("--") ||
              (i = i
                .replace(/^-webkit-/, "Webkit-")
                .replace(/-([a-z])/g, (t, e) => e.toUpperCase())
                .replace(/^Webkit/, "Webkit")),
            (e[i] = s));
        }),
        e
      );
    }
    const l = {};
    function p(e) {
      if (l[e]) return l[e];
      const a = window.__CLS[e];
      return (
        (a.prototype.render = function () {
          const a = this.renderVals(),
            i = c(
              (function (t) {
                if (s[t]) return s[t];
                const e = new DOMParser().parseFromString(
                  "<body>" + window.__COMPS[t].tpl + "</body>",
                  "text/html",
                );
                return (s[t] = e.body);
              })(e),
              a,
            );
          return 1 === i.length ? i[0] : t(React.Fragment, null, ...i);
        }),
        (l[e] = a)
      );
    }
    function c(s, o) {
      const l = [];
      return (
        s.childNodes.forEach((s) => {
          const d = (function (s, o) {
            if (3 === s.nodeType) {
              const t = s.nodeValue;
              return t.trim() ? (t.indexOf("{{") >= 0 ? n(t, o) : t) : null;
            }
            if (1 !== s.nodeType) return null;
            const l = s.tagName.toLowerCase();
            if ("sc-for" === l) {
              const t = n(s.getAttribute("list"), o) || [],
                e = s.getAttribute("as"),
                a = [];
              return (
                t.forEach((t, i) => {
                  const n = Object.assign({}, o, { [e]: t, $index: i });
                  c(s, n).forEach((t, e) =>
                    a.push(t && t.$$typeof ? React.cloneElement(t, { key: i + "-" + e }) : t),
                  );
                }),
                a
              );
            }
            if ("sc-if" === l) return n(s.getAttribute("value"), o) ? c(s, o) : null;
            if ("dc-import" === l) {
              const e = {};
              for (const t of s.attributes)
                "name" === t.name ||
                  t.name.startsWith("hint-") ||
                  (e[t.name.replace(/-([a-z])/g, (t, e) => e.toUpperCase())] = n(t.value, o));
              return t(p(s.getAttribute("name")), e);
            }
            const d = {};
            for (const t of s.attributes) {
              let i = t.name;
              const s = n(t.value, o);
              i.startsWith("on") && e[i]
                ? "function" == typeof s && (d[e[i]] = s)
                : "style" !== i
                  ? "ref" !== i
                    ? ((i = a[i] || i), (d[i] = s))
                    : s && (d.ref = s)
                  : (d.style = r(String(s)));
            }
            const h = i[l] ? [] : c(s, o);
            return t(l, d, ...h);
          })(s, o);
          null != d && (Array.isArray(d) ? d.forEach((t) => l.push(t)) : l.push(d));
        }),
        l.map((t, e) =>
          t && "object" == typeof t && t.$$typeof && null == t.key
            ? React.cloneElement(t, { key: "k" + e })
            : t,
        )
      );
    }
    (window.__mount = function () {
      const e = p("Main");
      ReactDOM.createRoot(document.getElementById("app")).render(t(e, window.__PROPS || {}));
    }),
      window.__mount();
  })();
