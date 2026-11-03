class t extends window.DCLogic {
  constructor(...t) {
    super(...t),
      (this.state = { sh: "", bp: "l", hc: 0, cat: -1, seen: 0, cta: !1 }),
      (this.setRoot = (t) => {
        this.root = t;
      }),
      (this.onScroll = this.onScroll.bind(this)),
      (this.frame = this.frame.bind(this)),
      (this.hc = 0);
    const e = (t) =>
      !("undefined" == typeof window || !window.matchMedia || !window.matchMedia(t).matches);
    (this.reduce = e("(prefers-reduced-motion: reduce)")),
      (this.hoverCapable = e("(hover: hover) and (pointer: fine)")),
      (this.measure = () => {
        const t = this.root ? this.root.offsetWidth : 1440,
          e = t ? (t < 480 ? "xs" : t < 768 ? "s" : t < 1100 ? "m" : "l") : "l";
        e !== this.state.bp && this.setState({ bp: e }),
          (this.dirty = !0),
          this.frame();
      }),
      (this.sessEnter = ["A", "B", "C"].map((t) => () => {
        this.hoverCapable && this.setState({ sh: t });
      })),
      (this.sessOff = () => this.setState({ sh: "" })),
      (this.catPick = [0, 1, 2, 3, 4, 5].map(
        (t) => () => this.setState((e) => ({ cat: t, hc: 0, seen: e.seen | (1 << t) })),
      )),
      (this.catEnter = [1, 2, 3, 4, 5, 6].map((t) => () => {
        this.hoverCapable && this.setState({ hc: t });
      })),
      (this.catOff = () => this.state.hc && this.setState({ hc: 0 })),
      (this.ctaOn = () => this.setState({ cta: !0 })),
      (this.ctaOff = () => this.setState({ cta: !1 }));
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
  shouldComponentUpdate(t, e) {
    if (e !== this.state) for (const a in e) if (e[a] !== this.state[a]) return !0;
    for (const a in t) if (t[a] !== this.props[a]) return !0;
    return !1;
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
          (this.dirty = !0), this.onScroll();
        });
  }
  componentDidUpdate(t) {
    this.collect(),
      (this.dirty = !0),
      this.live && this.onScroll();
  }
  componentWillUnmount() {
    this.sp && this.sp.removeEventListener("scroll", this.onScroll),
      cancelAnimationFrame(this.raf),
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
    (this.offs = this.blocks.map((a) => {
      const i = a.getBoundingClientRect();
      return [(i.top - e) / t.scale, i.height / t.scale, a.getAttribute("data-sp")];
    })),
      this.blocks.forEach((t, e) => {
        if ("t" === this.offs[e][2]) {
          const a = Math.round(this.offs[e][1]) + "px";
          t.__h !== a && ((t.__h = a), t.style.setProperty("--h", a));
        }
      }),
      (this.dirty = !1);
  }
  frame() {
    if (((this.pending = !1), !this.live || !this.root)) return;
    const t = this.view(),
      e = t.vh;
    (!this.dirty && this.offs && this.offs.length === this.blocks.length) || this.recache(t);
    const a = (this.root.getBoundingClientRect().top - t.vt) / t.scale;
    (!this.vhSet || Math.abs(this.vhSet - e) > 160 || this.vwSet !== window.innerWidth) &&
      ((this.vhSet = e),
      (this.vwSet = window.innerWidth),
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
      const l = this.c01((0.98 * e - o) / (0.3 * e)).toFixed(3);
      if ((i.__e !== l && ((i.__e = l), i.style.setProperty("--e", l)), "t" === r)) {
        const t = this.c01((0.55 * e - o) / Math.max(1, n)).toFixed(3);
        i.__t !== t && ((i.__t = t), i.style.setProperty("--t", t));
      }
    }
  }
  renderVals() {
    const t = this.state,
      a = t.bp,
      i = "xs" === a,
      s = "s" === a,
      o = "m" === a,
      n = "l" === a,
      r = Number(this.props.gutter) || 0,
      l = !0 === this.props.dock || "true" === this.props.dock,
      cq = [
        ["Web security", "Find and exploit flaws in web applications: injection, broken access control, misconfigured servers."],
        ["Cryptography", "Break weak ciphers and misused encryption to recover what was meant to stay secret."],
        ["Network security", "Read packet captures and probe exposed services to see what a network gives away."],
        ["Reverse engineering", "Take compiled programs apart to learn what they really do, and how to make them do otherwise."],
        ["Digital forensics", "Recover evidence from disk images, memory dumps and files that were meant to be deleted."],
        ["OSINT", "Trace people, places and events using nothing but information that is already public."],
      ],
      cur = t.hc ? t.hc - 1 : t.cat,
      seenN = [0, 1, 2, 3, 4, 5].filter((a) => t.seen & (1 << a)).length,
      p = cq.map((e, a) => {
        const on = cur === a,
          sel = t.cat === a,
          got = !!(t.seen & (1 << a));
        return {
          n: "0" + (a + 1),
          label: e[0],
          pick: this.catPick[a],
          enter: this.catEnter[a],
          current: sel ? "true" : "false",
          sr: got ? ", explored" : "",
          color: on ? "#9CCFEA" : "#ECEFF3",
          numColor: on ? "#9CCFEA" : got ? "#ECEFF3" : "#8B95A3",
          rule: on ? "#9CCFEA" : "rgba(236,239,243,0.12)",
          mark: got && !on ? 1 : 0,
        };
      }),
      F = {
        L1: [88, 0, 282, 331], L2: [344, 211, 244, 286], L3: [194, 299, 278, 177],
        L4: [533, 209, 311, 378], L5: [203, 459, 465, 214], L6: [378, 563, 509, 300],
        R1: [1406, 15, 312, 324], R2: [1186, 31, 249, 465], R3: [1305, 300, 390, 169],
        R4: [927, 176, 316, 411], R5: [1105, 457, 486, 233], R6: [887, 563, 403, 284],
        CT: [711, 69, 337, 521], CB: [721, 595, 370, 292],
      },
      box = (id, x0, w) => {
        const f = F[id];
        return {
          src: "url('/assets/f-" + id + ".webp')",
          l: (((f[0] - x0) / w) * 100).toFixed(2) + "%",
          tp: ((f[1] / 887) * 100).toFixed(2) + "%",
          w: ((f[2] / w) * 100).toFixed(2) + "%",
          h: ((f[3] / 887) * 100).toFixed(2) + "%",
        };
      },
      HATCH = "repeating-linear-gradient(135deg, #4A5463 0 1.5px, rgba(74,84,99,0) 1.5px 7px)",
      CEN = { L1: [261, 175], L2: [459, 351], L3: [358, 390], L4: [671, 466], L5: [497, 532], L6: [690, 631] },
      CW = 1312,
      wingL = ["L1", "L2", "L3", "L4", "L5", "L6"].map((id, a) => {
        const g = box(id, 88, CW),
          on = cur === a,
          got = !!(t.seen & (1 << a));
        return Object.assign(g, {
          n: "0" + (a + 1),
          bg: on ? "#9CCFEA" : got ? "#ECEFF3" : HATCH,
          d: (0.1 + 0.07 * a).toFixed(2),
          cx: (((CEN[id][0] - 88) / CW) * 100).toFixed(2) + "%",
          cy: ((CEN[id][1] / 887) * 100).toFixed(2) + "%",
          tag: on || got ? 1 : 0,
        });
      }),
      cleared = 6 === seenN,
      bodyL = ["CT", "CB"].map((id) =>
        Object.assign(box(id, 88, CW), { bg: cleared ? "#9CCFEA" : HATCH }),
      ),
      ghostR = ["R1", "R2", "R3", "R4", "R5", "R6"].map((id) => box(id, 88, CW)),
      miniL = wingL.map((f, a) => Object.assign(box("L" + (a + 1), 88, 1003), { bg: f.bg })),
      miniB = bodyL.map((b, a) => Object.assign(box(a ? "CB" : "CT", 88, 1003), { bg: b.bg })),
      HX = 380,
      HW = 1338,
      HK = [
        ["R4", 2, 800, 12],
        ["R6", 0, 970, -14],
        ["R2", 4, 1140, 16],
        ["R5", 1, 1310, -10],
        ["R3", 3, 1480, 18],
        ["R1", 5, 1650, -12],
      ],
      hkParts = HK.map((e) => {
        const f = F[e[0]],
          cx = f[0] + f[2] / 2,
          cy = f[1] + f[3] / 2;
        return Object.assign(box(e[0], HX, HW), {
          k0: (0.3 + 0.06 * e[1]).toFixed(2),
          dx: (((e[2] - cx) / HW) * 100).toFixed(2),
          dy: (((800 - cy) / HW) * 100).toFixed(2),
          rot: e[3],
        });
      }),
      hkBody = ["CT", "CB"].map((id) => box(id, HX, HW)),
      ghostL = ["L1", "L2", "L3", "L4", "L5", "L6"].map((id) => box(id, HX, HW)),
      stepOp = (lo, hi) =>
        this.reduce || !this.anim()
          ? "1"
          : "calc(0.7 + 0.3 * clamp(0, min((var(--p, 1) - " + lo + ") * 8, (" + hi + " - var(--p, 1)) * 8), 1))",
      cdet = cur < 0 ? null : cq[cur],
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
        };
      }),
      f = (t, e, a, i) => ({
        name: t,
        h: a,
        cols: i,
        open: 1 === e ? "Open for 2027" : e + " places open",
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
        ["Format", "National-level cybersecurity conclave", 1],
        ["Organiser", "Digital Defence Club (DDC), CBIT", 1],
        ["Venue", "Chaitanya Bharathi Institute of Technology, Hyderabad", 1],
        ["Competitions", "Capture The Flag · Hackathon", 1],
        ["Dates & duration", "To be announced", 0],
        ["Registration", "Opens soon", 0],
        ["Eligibility, teams & prizes", "Announced with the rules", 0],
      ].map((t, e, a) => ({
        k: t[0],
        v: t[1],
        status: t[2] ? "confirmed" : "to be announced",
        color: t[2] ? "#ECEFF3" : "#8B95A3",
        dot: t[2] ? "#9CCFEA" : "#0A0B0E",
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
      catOff: this.catOff,
      wingL: wingL,
      bodyL: bodyL,
      ghostR: ghostR,
      miniL: miniL,
      miniB: miniB,
      ghostL: ghostL,
      hkParts: hkParts,
      hkBody: hkBody,
      ctf: {
        wide: n || o,
        narrow: !(n || o),
        grid: n || o ? "minmax(0, 0.8fr) minmax(0, 1.2fr)" : "minmax(0, 1fr)",
        areas: n || o ? "'word state' 'list art'" : "'word' 'state' 'list'",
        listCols: n || o || i ? "minmax(0, 1fr)" : "repeat(2, minmax(0, 1fr))",
        artW: n || o ? "calc(100% + var(--padr) - " + r + "px)" : "calc(100% + var(--padr) + var(--padx))",
        artL: n || o ? "0" : "calc(-1 * var(--padx))",
        rowPad: i ? 13 : 16,
        nameSize: i ? 17 : s ? 18 : 20,
        count: seenN,
        has: !!cdet,
        none: !cdet,
        cur: cdet ? cdet[0] : "",
        curText: cdet ? cdet[1] : "",
        cleared: cleared,
        prompt: "Open a category to see what it asks of you. Each one you open fills its feather.",
      },
      hkv: {
        s1: stepOp(-1, 0.32),
        s2: stepOp(0.28, 0.74),
        s3: stepOp(0.7, 2),
        dir: n || o ? "row" : "column",
        align: "center",
        padT: (i || s ? 76 : 96) + "px",
        mt: n || o ? "calc(var(--vh, 820px) * -0.2)" : "clamp(8px, 2cqi, 32px)",
        artW: n || o ? "min(100%, 720px)" : "min(100%, calc(var(--vh, 700px) * 0.36 * 1.508))",
        artFlex: n || o ? "1.25 1 0" : "0 0 auto",
        txtFlex: n || o ? "1 1 0" : "0 0 auto",
        stepSize: i ? "28px" : s ? "32px" : "clamp(32px, 3.6cqi, 52px)",
        descSize: i ? 15 : 17,
        gap: i ? "18px" : s ? "24px" : "clamp(40px, 6cqi, 104px)",
      },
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
              ? "32px minmax(0, 1fr) minmax(0, 1.4fr)"
              : "40px minmax(0, 1.4fr) minmax(0, 1.6fr)",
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
      rg: {
        gap: i ? 24 : 30,
        f: i ? 50 : s ? 70 : 108,
        f2: i ? 40 : s ? 55 : 76,
        cols: n || o ? "minmax(0, 1fr) minmax(0, 1fr)" : "minmax(0, 1fr)",
        birdOrder: n || o ? 2 : 0,
        birdW: n || o ? "min(100%, 560px)" : "min(100%, 360px)",
      },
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
      tiers: m,
      hackLetters: x,
      themes: C,
      ctaOn: this.ctaOn,
      ctaOff: this.ctaOff,
      cta: { bg: t.cta ? "#FFFFFF" : "#ECEFF3", x: t.cta ? 5 : 0 },
    };
  }
}
window.__CLS.Sections = t;
