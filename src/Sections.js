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
