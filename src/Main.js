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
      (this.setDock = (t) => {
        (this.dockEl = t), t && null != this.ppV && t.style.setProperty("--pp", this.ppV.toFixed(3));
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
        toggleMenu: (t) => {
          const e = !this.state.menu;
          e && t && t.currentTarget && (this.menuOpener = t.currentTarget),
            this.setState({ menu: e }, () => {
              e || !this.menuOpener || !this.menuOpener.focus || this.menuOpener.focus();
            });
        },
        menuKey: (t) => {
          if ("Escape" === t.key) return void this.h.toggleMenu();
          if ("Tab" !== t.key) return;
          const e = Array.prototype.slice
            .call(t.currentTarget.querySelectorAll("a[href], button"))
            .filter((t) => !t.disabled);
          if (!e.length) return;
          const a = e[0],
            i = e[e.length - 1];
          t.shiftKey && document.activeElement === a
            ? (t.preventDefault(), i.focus())
            : t.shiftKey || document.activeElement !== i || (t.preventDefault(), a.focus());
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
    return this.reduce || this.isStill() ? 0 : this.state.H * (this.state.W < 760 ? 1.8 : 4.2);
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
    ),
      a.hasAttribute("tabindex") || a.setAttribute("tabindex", "-1"),
      a.focus && a.focus({ preventScroll: !0 });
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
      ((this.ppV = d), this.dockEl && this.dockEl.style.setProperty("--pp", d.toFixed(3))),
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
      this.railEl && this.railEl.style.setProperty("--cy", (((30 * t.t) % 74) - 18).toFixed(1));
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
    if (
      !1 === this.heroVis &&
      this.ex >= 1 &&
      this.exDrawn >= 1 &&
      Math.abs(this.target - this.p) < 3e-4
    )
      return void (this.raf = 0);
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
        document.addEventListener("visibilitychange", this.onVis),
        this.watchHero());
  }
  watchHero() {
    // Pause the intro's frame loop and dust once the intro has scrolled out of view.
    const t = this.root && this.root.querySelector("#top");
    t &&
      window.IntersectionObserver &&
      ((this.io = new IntersectionObserver(
        (t) => {
          const e = t[t.length - 1].isIntersecting;
          e !== this.heroVis &&
            ((this.heroVis = e),
            e
              ? (this.raf ||
                  this.reduce ||
                  ((this.last = 0), (this.raf = requestAnimationFrame(this.tick))),
                this.startAir())
              : this.stopAir());
        },
        { rootMargin: "120px 0px" },
      )),
      this.io.observe(t));
  }
  componentDidUpdate(t, e) {
    if (
      (this.lastPs && !this.isStill() && this.writeFrame(this.lastSt2, this.lastPs),
      this.root &&
        !this.isStill() &&
        (this.root.style.setProperty("--m", this.m.toFixed(3)),
        null != this.ppV && this.dockEl && this.dockEl.style.setProperty("--pp", this.ppV.toFixed(3))),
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
      this.onVis && document.removeEventListener("visibilitychange", this.onVis),
      this.io && this.io.disconnect();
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
      setDock: this.setDock,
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
      gutter: 0,
      dockFlag: o ? "false" : "true",
      lowStr: this.isLow() ? "true" : "false",
      airDisplay: i || this.reduce || !this.dustOn() ? "none" : "block",
      accent: s,
      wideNav: o,
      headReg: !o && e >= 360,
      showDock: !o,
      menuOpen: !!t.menu && !o,
      railIntroVis: g || this.m < 0.95 ? "visible" : "hidden",
      railSecVis: "hidden",
      railSecDisp: "none",
      railLabel: w ? this.SR[b][1] : "",
      P: c,
      L: d,
      letters: h,
      s4pe: t.s4pe ? "auto" : "none",
      s4tab: t.s4pe ? 0 : -1,
      s4hid: t.s4pe ? "false" : "true",
      s5pe: t.s5pe ? "auto" : "none",
      s5tab: t.s5pe ? 0 : -1,
      s5hid: t.s5pe ? "false" : "true",
      ctf: z("ctf" === f),
      hack: z("hack" === f),
      rail: y,
      srail: v,
      navItems: C,
      cue: { label: 0 === m ? "Scroll" : 4 === m ? "Continue" : "Next", tab: g ? 0 : -1 },
      dock: {
        n: w ? "0" + (b + 1) + " / 09" : "0" + (m + 1) + " / 05",
        label: w ? this.SR[b][1] : x[m],
        aria: w
          ? "Next section: " + (this.SR[b + 1] || this.SR[b])[1]
          : "Next scene: " + (x[m + 1] || x[m]),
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
